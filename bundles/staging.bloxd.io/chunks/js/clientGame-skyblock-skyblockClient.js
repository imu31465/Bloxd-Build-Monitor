export const id = 34;
export const ids = [34, 72];
export const modules = {
  7847: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => Dk,
      e: () => bk
    });
    var rk = jk(1383),
      Yk = jk.n(rk),
      Qk = jk(76),
      wk = jk(1528),
      Tk = jk(7851),
      ck = jk(2571),
      yk = jk(4311),
      Uk = jk(7853),
      Ak = jk(1413);
    const Ck = new WeakMap;
    let Ek = 0;

    function Gk(kk) {
      let Rk = Ck.get(kk);
      return void 0 === Rk && (Rk = Ek++, Ck.set(kk, Rk)), Rk
    }

    function Lk(kk) {
      let {
        piece: Rk
      } = kk;
      return "space" === Rk.kind ? (0, Ak.jsx)(Ak.Fragment, {
        children: Rk.text
      }) : (0, Ak.jsx)("span", {
        className: "DialogueWord",
        style: {
          "--word-delay": `${Rk.delayMs}ms`
        },
        children: (0, Ak.jsx)(Tk.d, {
          text: "icon" === Rk.kind ? `[[${Rk.icon}]]` : Rk.text
        })
      })
    }

    function Dk(kk) {
      let {
        display: Rk
      } = kk;
      const {
        selectedLanguage: jk
      } = (0, wk.D)(), rk = (0, Qk.useMemo)((() => (0, Uk.d)((0, Uk.e)(Rk).plan.pieces)), [Rk, jk.code]);
      return (0, Ak.jsxs)("div", {
        className: Yk()("Dialogue", {
          DialogueAnimateIn: !1 !== Rk.animateIn
        }),
        children: [Rk.speakerName && (0, Ak.jsx)(ck.e, {
          text: Rk.speakerName,
          className: "DialogueSpeaker"
        }), (0, Ak.jsx)("p", {
          className: "DialogueLine",
          children: rk.map(((kk, Rk) => 1 === kk.length && "space" === kk[0].kind ? kk[0].text : (0, Ak.jsx)("span", {
            className: "DialogueGlue",
            children: kk.map(((kk, Rk) => (0, Ak.jsx)(Lk, {
              piece: kk
            }, Rk)))
          }, Rk)))
        })]
      })
    }
    const bk = (0, Qk.memo)((function() {
      const kk = (0, yk.i)("dialogue");
      return (0, Ak.jsx)("div", {
        className: "DialogueAnchor",
        "data-camera-keeper": "",
        role: "status",
        "aria-live": "polite",
        "aria-atomic": "true",
        children: kk && (0, Ak.jsx)(Dk, {
          display: kk
        }, Gk(kk))
      })
    }))
  },
  7851: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => Tk
    });
    var rk = jk(76),
      Yk = jk(460),
      Qk = jk(2757),
      wk = jk(1413);

    function Tk(kk) {
      let {
        text: Rk
      } = kk;
      const jk = [];
      let Tk = "";
      return (0, Yk.sc)(Rk).forEach(((kk, Rk) => {
        if ("string" === typeof kk || !(0, Qk.g)(kk.icon)) return void(Tk += "string" === typeof kk ? kk : kk.icon);
        const Yk = Math.max(0, Tk.trimEnd().search(/\S{1,12}$/));
        jk.push((0, wk.jsxs)(rk.Fragment, {
          children: [Tk.slice(0, Yk), (0, wk.jsxs)("span", {
            className: "InlineIconTextGlue",
            children: [Tk.slice(Yk), (0, wk.jsx)("span", {
              className: "InlineIconTextIcon",
              role: "img",
              "aria-label": kk.icon,
              children: (0, wk.jsx)(Qk.c, {
                itemName: kk.icon,
                amount: 0
              })
            })]
          })]
        }, Rk)), Tk = ""
      })), jk.push(Tk), (0, wk.jsx)(wk.Fragment, {
        children: jk
      })
    }
  },
  41923: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => Yk,
      e: () => Qk
    });
    const rk = new WeakMap;

    function Yk(kk, Rk) {
      return rk.set(kk, Rk), kk
    }

    function Qk(kk) {
      var Rk;
      return null !== (Rk = rk.get(kk)) && void 0 !== Rk ? Rk : null
    }
  },
  66511: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => rk
    });
    class rk {
      constructor(kk, Rk, jk) {
        this.EA = kk, this.beforeOpen = Rk, this.afterClose = jk, this.open = !1, this.dE = !1, this.snapshot = void 0, this.getSnapshot = () => this.snapshot, this.show = () => {
          this.isEnabled() && !this.dE && (this.open = !0, this.beforeOpen(this), this.emit())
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
      closePanel(kk) {
        this.open = !1, this.onClosed(), this.emit(), this.afterClose(kk)
      }
      onClosed() {}
      dispose() {
        this.open = !1, this.emit(), this.dE = !0
      }
      isEnabled() {
        return !0
      }
      emit() {
        this.dE || (this.snapshot = this.buildSnapshot(), this.EA(this.snapshot))
      }
    }
  },
  66194: (kk, Rk, jk) => {
    jk.r(Rk), jk.d(Rk, {
      SkyblockEntityFacing: () => Tk,
      needsSkyblockEntityFacing: () => wk
    });
    var rk = jk(774),
      Yk = jk(3992),
      Qk = jk(55196);

    function wk(kk, Rk) {
      if (kk.metaInfo === rk.b || "Iron Guardian" === kk.type || "Gold Guardian" === kk.type) return !0;
      if ("Pig" === kk.type) return "sitting" === kk.pose;
      if ("Person" !== kk.meshKind || void 0 === kk.meshOpts) return !1;
      let jk = null === Rk || void 0 === Rk ? void 0 : Rk.get(kk.meshOpts);
      if (void 0 === jk) {
        var Qk, wk;
        const rk = (0, Yk.i)(kk);
        jk = !1, "pig_napoleon" === (null === rk || void 0 === rk || null === (Qk = rk.opts.textures) || void 0 === Qk ? void 0 : Qk.head) ? jk = !0 : "npc_pig_head" === (null === rk || void 0 === rk || null === (wk = rk.opts.textures) || void 0 === wk ? void 0 : wk.head) && (jk = "sitting" === rk.opts.pose || "sitting"), Rk && (Rk.size >= 256 && Rk.clear(), Rk.set(kk.meshOpts, jk))
      }
      return "sitting" === jk ? "sitting" === kk.pose : jk
    }(0, Qk.g)("skyblock", ((kk, Rk) => {
      Rk.setFacingTolerance(wk(kk) ? 0 : null)
    }));
    class Tk {
      constructor(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.api = kk, this.alsoVisit = Rk, this.facing = new Set, this.nextFacing = new Set, this.meshFacingCache = new Map, this.visit = kk => {
          var Rk;
          const jk = this.api.getEntityInfo(kk);
          jk && (wk(jk, this.meshFacingCache) && (this.api.setFacingTolerance(kk, 0), this.nextFacing.add(kk)), null === (Rk = this.alsoVisit) || void 0 === Rk || Rk.call(this, kk, jk))
        }
      }
      vA() {
        const {
          api: kk
        } = this, Rk = this.nextFacing;
        kk.forEachEntity(this.visit);
        for (const jk of this.facing) Rk.has(jk) || kk.setFacingTolerance(jk, null);
        this.facing.clear(), this.nextFacing = this.facing, this.facing = Rk
      }
      dispose() {
        for (const kk of this.facing) this.api.setFacingTolerance(kk, null);
        this.facing.clear(), this.meshFacingCache.clear()
      }
    }
  },
  66785: (kk, Rk, jk) => {
    jk.r(Rk), jk.d(Rk, {
      default: () => xT
    });
    var rk = jk(46397);
    const Yk = "island";
    var Qk = jk(66778);

    function wk(kk, Rk, jk) {
      const rk = "local" === Rk,
        wk = kk.background,
        ck = Rk => wk ? (0, Qk.d)(Rk[0] - kk.mapOrigin[0], Rk[2] - kk.mapOrigin[2], wk.bounds) : [50, 50],
        yk = (kk.insideDungeon ? [] : kk.landmarks).map((kk => {
          var Rk, rk;
          return {
            id: kk.id,
            name: jk(kk.visited && kk.nameKey ? null !== (Rk = kk.mapLabelKey) && void 0 !== Rk ? Rk : kk.nameKey : "skyblockGame:mapUnknown"),
            icon: kk.visited && null !== (rk = kk.icon) && void 0 !== rk ? rk : "unknown",
            visited: kk.visited,
            current: !1,
            position: ck(kk.position),
            travelKind: "landmark",
            travelId: kk.id
          }
        })),
        Uk = kk.zones.map((Rk => {
          var rk;
          return {
            id: Rk.id,
            name: jk(Rk.visited && Rk.nameKey ? Rk.nameKey : "skyblockGame:mapUnknown"),
            icon: Rk.visited && null !== (rk = Rk.icon) && void 0 !== rk ? rk : "unknown",
            visited: Rk.visited,
            current: Rk.id === kk.zoneId,
            position: Rk.position,
            thumbnail: Rk.visited ? Rk.id : void 0,
            travelKind: "zone",
            travelId: Rk.id
          }
        })),
        Ak = kk.insideDungeon || !wk ? [] : kk.portals.map((kk => {
          var Rk;
          return {
            id: kk.id,
            name: jk(null !== (Rk = kk.nameKey) && void 0 !== Rk ? Rk : "skyblockGame:mapUnknown"),
            icon: kk.visited ? "dungeons" === kk.destination ? "portal_orange" : "portal" : "unknown",
            visited: kk.visited,
            current: !1,
            position: ck(kk.position),
            colour: kk.colour,
            travelKind: "zone",
            travelId: kk.destination
          }
        })),
        Ck = rk ? yk : Uk,
        Ek = Ck.filter((kk => kk.visited)).length,
        Gk = wk ? (wk.bounds.mapMaxX - wk.bounds.mapMinX) / (wk.bounds.mapMaxZ - wk.bounds.mapMinZ) : 2,
        Lk = wk ? JSON.stringify([wk.bounds, kk.mapOrigin]) : "";
      return {
        local: rk,
        points: Ck,
        portals: rk ? Ak : [],
        progress: Ck.length ? jk("skyblockGame:mapDiscovered", {
          current: String(Ek),
          total: String(Ck.length)
        }) : null,
        percent: Ck.length ? 100 * Ek / Ck.length : 0,
        canTravel: [...Ck, ...rk ? Ak : []].some((kk => kk.visited && !kk.current)),
        noLandmarks: rk && !kk.insideDungeon && 0 === yk.length,
        background: wk ? {
          imageKey: wk.imageKey,
          fallbackImageKey: kk.zoneId,
          geometryKey: Lk,
          label: jk(wk.labelKey),
          colour: wk.backgroundColour,
          ratio: Gk
        } : null,
        connections: Tk(kk.zones),
        minimap: wk ? {
          imageKey: wk.imageKey,
          fallbackImageKey: kk.zoneId,
          geometryKey: Lk,
          label: jk(wk.labelKey),
          colour: wk.backgroundColour,
          caption: jk(kk.zoneId === Yk ? "skyblockGame:zoneIsland" : wk.labelKey),
          width: (wk.bounds.mapMaxX - wk.bounds.mapMinX) / wk.minimapSpan * 100 + "%",
          height: (wk.bounds.mapMaxZ - wk.bounds.mapMinZ) / wk.minimapSpan * 100 + "%",
          markers: [...yk, ...Ak]
        } : null
      }
    }

    function Tk(kk) {
      const Rk = new Set;
      return kk.flatMap((jk => jk.connections.flatMap((rk => {
        const Yk = kk.find((kk => kk.id === rk)),
          Qk = [jk.id, rk].sort().join("|");
        return !Yk || Rk.has(Qk) ? [] : (Rk.add(Qk), [{
          id: `${jk.id}-${rk}`,
          start: jk.position,
          end: Yk.position,
          explored: jk.visited && Yk.visited
        }])
      }))))
    }
    var ck = jk(66511);
    class yk extends ck.b {}
    const Uk = "skyblockMapView";
    class Ak extends yk {
      constructor(kk, Rk, jk) {
        let Yk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {},
          Qk = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {},
          wk = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Date.now;
        super(kk, Yk, Qk), this.requestTravel = Rk, this.translate = jk, this.now = wk, this.entities = [], this.map = null, this.tab = "local", this.pending = null, this.nextRequestId = 0, this.feedbackKey = "", this.snapshot = {
          presentation: null,
          enabled: !1,
          open: !1,
          tab: "local",
          map: null,
          pending: !1,
          feedback: ""
        }, this.showLocal = () => {
          this.selectTab("local"), this.show()
        }, this.selectTab = kk => {
          this.tab = kk, this.feedbackKey = "", this.emit()
        }, this.travel = (kk, Rk) => {
          if (!this.map || this.pending || this.dE) return;
          const jk = ("zone" === kk ? this.map.zones : this.map.landmarks).find((kk => kk.id === Rk));
          if (jk) {
            if (this.map.insideDungeon) this.feedbackKey = "skyblockGame:mapDungeonTravelDisabled";
            else if ("fastTravelEnabled" in jk && !jk.fastTravelEnabled) this.feedbackKey = "skyblockGame:mapLandmarkTravelDisabled";
            else if (jk.visited)
              if ("zone" === kk && Rk === this.map.zoneId) this.feedbackKey = "skyblockGame:mapAlreadyHere";
              else {
                const jk = ++this.nextRequestId;
                this.pending = {
                  requestId: jk,
                  expiresAt: this.now() + rk.d
                }, this.feedbackKey = "skyblockGame:mapTravelling", this.requestTravel({
                  mapTravelKind: kk,
                  mapTravelTargetId: Rk,
                  mapTravelRequestId: jk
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
      setTranslator(kk) {
        this.translate = kk, this.emit()
      }
      xA(kk) {
        var Rk;
        if (!this.dE)
          if ("entities" !== kk.kind)
            if ("open" !== kk.kind) {
              var jk, rk;
              if ("snapshot" === kk.kind)(null === (jk = kk.snapshot) || void 0 === jk ? void 0 : jk.zoneId) !== (null === (rk = this.map) || void 0 === rk ? void 0 : rk.zoneId) && (this.pending = null, this.feedbackKey = ""), this.map = kk.snapshot, !this.map && this.open && this.close();
              else if ("travelQueued" === kk.kind) {
                var Yk;
                kk.requestId === (null === (Yk = this.pending) || void 0 === Yk ? void 0 : Yk.requestId) && (this.pending.expiresAt = 1 / 0, this.close())
              } else if (kk.requestId === (null === (Rk = this.pending) || void 0 === Rk ? void 0 : Rk.requestId)) {
                var Qk;
                this.pending = null, this.feedbackKey = null !== (Qk = kk.errorKey) && void 0 !== Qk ? Qk : "", null === kk.errorKey && this.close()
              }
              this.emit()
            } else this.show();
        else this.entities = kk.entities
      }
      vA() {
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
          presentation: this.map ? wk(this.map, this.tab, this.translate) : null,
          enabled: this.isEnabled(),
          open: this.open,
          tab: this.tab,
          map: this.map,
          pending: null !== this.pending,
          feedback: this.feedbackKey ? this.translate(this.feedbackKey) : ""
        }
      }
    }
    var Ck = jk(472);
    const Ek = 67.5 * Math.PI / 180;

    function Gk(kk, Rk) {
      const jk = Math.abs(kk);
      if (jk > Ek || Rk.trackHalfWidth <= 0) return null;
      const rk = Rk.trackHalfWidth,
        Yk = Rk.screenHalfWidth / (Rk.tanHalfFovX * Math.max(.5, Math.cos(Rk.pitch))),
        Qk = Math.min(Math.atan(.6 * rk / Yk), .75 * Ek),
        wk = Yk * Math.tan(Qk);
      let Tk;
      if (jk <= Qk) Tk = Yk * Math.tan(jk);
      else {
        const kk = Ek - Qk,
          Rk = Math.max(0, Yk * kk / (Math.cos(Qk) ** 2 * (rk - wk)) - 1),
          ck = (jk - Qk) / kk;
        Tk = wk + (rk - wk) * (1 + Rk) * ck / (1 + Rk * ck)
      }
      return 50 + Math.sign(kk) * Tk * 50 / rk
    }
    class Lk {
      constructor(kk, Rk) {
        this.map = kk, this.visited = Rk, this.id = void 0, this.enabled = !0, this.range = 96, this.limit = 40, this.id = Rk ? "landmarks" : "unknownLandmarks"
      }
      getPoints() {
        const kk = this.map.getSnapshot().map;
        return !kk || kk.insideDungeon ? [] : kk.landmarks.filter((kk => kk.visited === this.visited)).map((kk => {
          var Rk, jk;
          return {
            id: `landmark:${kk.id}`,
            position: kk.position,
            icon: null !== (Rk = kk.icon) && void 0 !== Rk ? Rk : "unknown",
            nameKey: null !== (jk = kk.nameKey) && void 0 !== jk ? jk : "skyblockGame:compassUnknown",
            kind: this.visited ? "landmark" : "unknown"
          }
        }))
      }
    }
    class Dk {
      constructor(kk, Rk, jk, rk) {
        this.map = kk, this.kind = Rk, this.position = jk, this.alive = rk, this.id = void 0, this.enabled = !0, this.range = void 0, this.limit = void 0, this.id = Rk, this.range = "enemy" === Rk ? 48 : 64, this.limit = 12
      }
      kS(kk) {
        if ("enemy" !== this.kind || this.alive(kk.zQ)) return this.position(kk.zQ)
      }
      getPoints() {
        const kk = [];
        for (const rk of this.map.getEntities()) {
          if (rk.kind !== this.kind || "enemy" === this.kind && !this.alive(rk.compassEntityId)) continue;
          const Yk = this.position(rk.compassEntityId);
          var Rk, jk;
          if (Yk) kk.push({
            id: `${this.kind}:${rk.compassEntityId}`,
            zQ: rk.compassEntityId,
            kind: this.kind,
            icon: null !== (Rk = rk.icon) && void 0 !== Rk ? Rk : rk.npcSkin ? `npc_${rk.npcSkin}` : this.kind,
            displayName: rk.displayName,
            position: Yk,
            nameKey: null !== (jk = rk.nameKey) && void 0 !== jk ? jk : "enemy" === this.kind ? "skyblockGame:compassEnemy" : "skyblockGame:compassNpc"
          })
        }
        return kk
      }
    }
    class bk {
      constructor(kk) {
        this.map = kk, this.id = "portals", this.enabled = !0, this.range = 96, this.limit = 12
      }
      getPoints() {
        const kk = this.map.getSnapshot().map;
        return !kk || kk.insideDungeon ? [] : kk.portals.map((kk => {
          var Rk;
          return {
            id: "portal:" + kk.id,
            kind: "portal",
            position: kk.position,
            nameKey: null !== (Rk = kk.nameKey) && void 0 !== Rk ? Rk : "skyblockGame:compassUnvisitedZone",
            icon: kk.visited ? "dungeons" === kk.destination ? "portal_orange" : "portal" : "unknown",
            colour: kk.colour
          }
        }))
      }
    }
    class Bk {
      constructor(kk) {
        this.target = kk, this.id = "quest", this.enabled = !0, this.range = 1 / 0, this.limit = 1
      }
      getPoints() {
        const kk = this.target();
        return kk ? [{
          id: "quest",
          kind: "quest",
          icon: "quest",
          position: kk.position,
          nameKey: kk.nameKey
        }] : []
      }
    }

    function Ik(kk, Rk, jk) {
      let rk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : kk.position;
      const Yk = rk[0] - Rk[0],
        Qk = rk[2] - Rk[2];
      return {
        ...kk,
        position: rk,
        offset: Ck.e.computeShortestRotation(jk, (0, Ck.Ib)([Yk, 0, Qk])),
        distance: Math.hypot(Yk, rk[1] - Rk[1], Qk)
      }
    }
    let dk;

    function lk(kk, Rk) {
      var jk;
      return (null === (jk = dk) || void 0 === jk ? void 0 : jk.locale) !== Rk && (dk = {
        locale: Rk,
        near: new Intl.NumberFormat(Rk, {
          minimumFractionDigits: 1,
          maximumFractionDigits: 1
        }),
        far: new Intl.NumberFormat(Rk, {
          minimumFractionDigits: 0,
          maximumFractionDigits: 0
        })
      }), (kk < 10 ? dk.near : dk.far).format(kk)
    }
    class Sk {
      constructor() {
        this.providers = new Map, this.candidates = [], this.refreshAt = 0
      }
      register(kk) {
        return this.providers.set(kk.id, kk), this.refreshAt = 0, () => {
          this.providers.get(kk.id) === kk && (this.providers.delete(kk.id), this.refreshAt = 0)
        }
      }
      frame(kk, Rk, jk) {
        if (jk >= this.refreshAt) {
          this.refreshAt = jk + 200, this.candidates = [];
          for (const Rk of this.providers.values()) {
            if (!Rk.enabled) continue;
            const jk = Rk.getPoints().map((Rk => {
              const jk = Rk.position;
              return {
                point: Rk,
                distance: Math.hypot(jk[0] - kk[0], jk[1] - kk[1], jk[2] - kk[2])
              }
            })).filter((kk => kk.distance <= Rk.range)).sort(((kk, Rk) => kk.distance - Rk.distance)).slice(0, Rk.limit);
            for (const {
                point: kk
              }
              of jk) this.candidates.push({
              provider: Rk,
              point: kk
            })
          }
        }
        const rk = [];
        for (const {
            point: Yk,
            provider: Qk
          }
          of this.candidates) {
          if (!Qk.enabled) continue;
          const jk = Qk.kS ? Qk.kS(Yk) : Yk.position;
          if (jk) {
            const Qk = Ik(Yk, kk, Rk, jk);
            Math.abs(Qk.offset) <= Ek && rk.push(Qk)
          }
        }
        return rk
      }
      dispose() {
        this.providers.clear(), this.candidates = []
      }
    }
    var qk = jk(4349),
      nk = jk(76);
    const Kk = [{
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
      ak = Kk.length;

    function pk(kk) {
      return kk >= ak ? 1 : kk + 1
    }
    const zk = "skyblockQuests",
      Fk = Object.freeze({
        easy: "skyblockGame:difficultyEasy",
        medium: "skyblockGame:difficultyMedium",
        hard: "skyblockGame:difficultyHard",
        insane: "skyblockGame:difficultyInsane"
      }),
      Hk = Object.freeze({
        easy: "#77b326",
        medium: "#eac03d",
        hard: "#df7622",
        insane: "#e74d4d"
      });

    function Zk(kk) {
      let Rk = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      const jk = Math.max(0, Math.floor(kk)),
        rk = Math.floor(jk % 1e3 / 100),
        Yk = Math.floor(jk / 1e3),
        Qk = Yk % 60,
        wk = Math.floor(Yk / 60),
        Tk = wk % 60,
        ck = Math.floor(wk / 60),
        yk = kk => kk < 10 ? `0${kk}` : String(kk),
        Uk = Rk ? `.${rk}` : "";
      return ck > 0 ? `${ck}:${yk(Tk)}:${yk(Qk)}${Uk}` : `${Tk}:${yk(Qk)}${Uk}`
    }
    const tk = "skyblockDevQuests",
      Xk = "none",
      xk = {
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
      Jk = "Compressed Messy Stone",
      Nk = {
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
      vk = ["Stone", "Diorite", "Andesite", "Granite"],
      fk = new Set(vk),
      ik = (Object.keys(Nk), {
        "Pure Coal Ore": "Coal Ore",
        "Pure Iron Ore": "Iron Ore",
        "Pure Gold Ore": "Gold Ore",
        "Pure Diamond Ore": "Diamond Ore",
        "Pure Moonstone Ore": "Moonstone Ore"
      });
    const Vk = ["Magmasteel Helmet", "Magmasteel Chestplate", "Magmasteel Gauntlets", "Magmasteel Leggings", "Magmasteel Boots"];

    function sk(kk, Rk) {
      const jk = Math.floor(5 * kk / (2 * Rk + 1));
      return Math.min(4, Math.max(0, jk))
    }
    var uk = jk(791);
    var Pk = jk(13113);
    var mk = jk(66156),
      hk = jk(4343),
      gk = jk(29),
      ek = jk(12790);
    const Wk = ["foraging", "combat", "mining", "farming", "fishing", "exploration"],
      Ok = 1e3;

    function Mk(kk) {
      return Math.max(0, kk)
    }

    function kR(kk) {
      return 1 + .01 * Mk(kk)
    }

    function RR(kk) {
      return 1 + .005 * Mk(kk)
    }

    function jR(kk) {
      return 1 + .005 * Mk(kk)
    }

    function rR(kk) {
      return .01 * Mk(kk)
    }

    function YR(kk) {
      return 150 / (150 + Mk(kk))
    }

    function QR(kk) {
      return 1 + .002 * Mk(kk)
    }

    function wR(kk) {
      return Math.round(10 * kk) / 10
    }

    function TR(kk, Rk) {
      switch (kk) {
        case "foraging":
          return {
            translationKey: "skyblockGame:foragingBenefit", percent: wR(100 * (RR(Rk) - 1))
          };
        case "combat":
          return {
            translationKey: "skyblockGame:combatBenefit", percent: wR(100 * (kR(Rk) - 1))
          };
        case "mining":
          return {
            translationKey: "skyblockGame:miningBenefit", percent: wR(100 * (jR(Rk) - 1))
          };
        case "farming":
          return {
            translationKey: "skyblockGame:farmingBenefit", percent: wR(100 * rR(Rk))
          };
        case "fishing":
          return {
            translationKey: "skyblockGame:fishingBenefit", percent: wR(100 * (1 - YR(Rk)))
          };
        case "exploration":
          return {
            translationKey: "skyblockGame:explorationBenefit", percent: wR(100 * (QR(Rk) - 1))
          }
      }
    }

    function cR(kk) {
      return "farming" === kk ? 200 : 100
    }

    function yR(kk, Rk) {
      if (!Number.isSafeInteger(kk) || kk < 0) throw new Error("Skill XP must be a non-negative safe integer");
      const jk = cR(Rk),
        rk = kk => function(kk, Rk) {
          return cR(kk) * Rk * (Rk + 1) / 2
        }(Rk, kk);
      let Yk = Math.min(Ok, Math.floor((Math.sqrt(8 * kk / jk + 1) - 1) / 2));
      return Yk < Ok && rk(Yk + 1) <= kk ? Yk++ : rk(Yk) > kk && Yk--, {
        totalXp: kk,
        level: Yk,
        xpIntoLevel: kk - rk(Yk),
        xpForNextLevel: Yk === Ok ? null : jk * (Yk + 1)
      }
    }
    const UR = new Set(["Apple Block", "Plum Block", "Coconut Block", "Pear Block", "Cherry Block", "Mango Block", "Banana Block"]);

    function AR(kk) {
      return UR.has(kk)
    }
    const CR = new Set(Ck.wb);

    function ER(kk) {
      return CR.has(kk)
    }
    new Set(["Watermelon", "Melon", "Wheat|FreshlyGrown", "Rice|FreshlyGrown", "Corn Plant|FreshlyGrown", "Chili Pepper Plant|FreshlyGrown", "Chili Pepper Plant|Lava|FreshlyGrown", "Tomato Plant|FreshlyGrown", "Tomato Plant|Top|FreshlyGrown", "Carrot Plant|FreshlyGrown", "Potato Plant|FreshlyGrown", "Sugar Cane Plant|FreshlyGrown", "Sugar Cane Plant|Top|FreshlyGrown", "Coffee Plant|FreshlyGrown", "Lettuce Plant|FreshlyGrown", "Cauliflower Plant|FreshlyGrown", "Parsnip Plant|FreshlyGrown", "Red Cabbage Plant|FreshlyGrown", "Beetroot Plant|FreshlyGrown"]);
    const GR = {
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
      LR = {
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
      DR = {
        ...LR,
        ...Object.fromEntries(Object.entries(ik).map((kk => {
          let [Rk, jk] = kk;
          return [Rk, 9 * LR[jk]]
        })))
      },
      bR = {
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
      BR = {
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
    const IR = {
        foraging: "Iron Axe",
        combat: "Iron Sword",
        mining: "Iron Pickaxe",
        farming: "Iron Hoe",
        fishing: "Rusty Rod",
        exploration: "Compass"
      },
      dR = {
        foraging: [80, 220, 100],
        combat: [240, 70, 70],
        mining: [60, 220, 240],
        farming: [245, 220, 60],
        fishing: [70, 120, 245],
        exploration: [255, 180, 70]
      };

    function lR(kk) {
      return `rgb(${dR[kk].join(", ")})`
    }

    function SR(kk, Rk, jk) {
      if (!jk) return kk(Rk);
      const rk = {};
      for (const [Yk, Qk] of Object.entries(jk)) rk[Yk] = "string" === typeof Qk ? Qk : kk(Qk.translationKey);
      return kk(Rk, rk)
    }
    class qR {
      constructor(kk, Rk) {
        this.now = kk, this.getJournal = Rk, this.pending = [], this.current = null, this.followUp = null, this.shownAt = 0, this.expiresAt = 0, this.token = 0, this.held = !1, this.onShown = () => {}
      }
      enqueue(kk) {
        const Rk = nR(kk);
        if (Rk) this.pending.push(kk);
        else {
          const Rk = this.pending.findIndex(nR);
          this.pending.splice(-1 === Rk ? this.pending.length : Rk, 0, kk)
        }
        return (null === this.current || null !== this.followUp && !Rk) && (this.advance(), !0)
      }
      setHeld(kk) {
        return this.held = kk, !kk && null === this.current && this.pending.length > 0 && (this.advance(), !0)
      }
      vA() {
        const kk = this.getJournal(),
          Rk = this.followUp;
        if (null !== this.current && this.now() >= this.expiresAt) return this.showFollowUp(null === Rk ? this.findFollowUp(this.current) : null), !0;
        if ("explore" === (null === Rk || void 0 === Rk ? void 0 : Rk.kind) && kk && kk.active.length > 0) return this.showFollowUp(this.findFollowUp(this.current)), !0;
        if ("step" === (null === Rk || void 0 === Rk ? void 0 : Rk.kind)) {
          const kk = this.findFollowUp(this.current);
          if ("step" !== (null === kk || void 0 === kk ? void 0 : kk.kind) || kk.questId !== Rk.questId || kk.step.id !== Rk.step.id) return this.showFollowUp(kk, this.expiresAt), !0
        }
        return !1
      }
      clear() {
        this.pending = [], this.current = null, this.followUp = null, this.expiresAt = 0
      }
      getView(kk, Rk, jk) {
        var rk, Yk, Qk, wk;
        if (null === this.current) return null;
        if ("skillLevel" === this.current.questCompletionKind) return this.getSkillLevelView(this.current, kk, jk);
        if ("landmark" === this.current.questCompletionKind) return this.getLandmarkView(this.current, kk);
        if ("npcNote" === this.current.questCompletionKind) return this.getNpcNoteView(this.current, kk, Rk);
        const {
          questCompletionKind: Tk,
          questCompletionNameKey: ck
        } = this.current, yk = "step" === this.current.questCompletionKind ? this.current.questCompletionNameParams : void 0, Uk = "quest" === this.current.questCompletionKind ? this.current.questCompletionCoins : 0, Ak = "step" === (null === (rk = this.followUp) || void 0 === rk ? void 0 : rk.kind) ? this.followUp : null, Ck = "explore" === (null === (Yk = this.followUp) || void 0 === Yk ? void 0 : Yk.kind);
        let Ek;
        return Ek = Ck ? kk("skyblockGame:questExploreTitle") : null !== Ak ? "quest" === Tk ? kk("skyblockGame:questNextQuestTitle", {
          quest: kk(Ak.questNameKey)
        }) : kk("skyblockGame:questNextStepTitle") : kk("started" === Tk ? "skyblockGame:questStartedTitle" : "quest" === Tk ? "skyblockGame:questCompletedTitle" : "skyblockGame:subquestCompletedTitle"), {
          token: this.token,
          kind: null === this.followUp ? Tk : "step",
          phase: null === this.followUp ? "completion" : "next",
          title: Ek,
          name: Ck ? Rk("skyblockGame:questExploreName") : null !== Ak ? SR(Rk, Ak.step.nameKey, Ak.step.nameParams) : SR(Rk, ck, yk),
          description: Ck ? Rk("skyblockGame:questExploreDescription") : null === Ak ? null : SR(Rk, Ak.step.descriptionKey, Ak.step.descriptionParams),
          reward: null === this.followUp && Uk > 0 ? Rk("skyblockGame:questCoinRewardSuffix", {
            amount: Uk.toLocaleString(jk)
          }) : null,
          iconItem: null !== (Qk = null === Ak || void 0 === Ak ? void 0 : Ak.step.questIconItem) && void 0 !== Qk ? Qk : null,
          accent: null,
          durationMs: this.expiresAt - this.shownAt,
          waypointNameKey: null !== Ak && (null === (wk = this.getJournal()) || void 0 === wk ? void 0 : wk.trackedQuestId) === Ak.questId ? Ak.step.nameKey : null
        }
      }
      getSkillLevelView(kk, Rk, jk) {
        let {
          skill: rk,
          beforeLevel: Yk,
          level: Qk
        } = kk;
        const wk = TR(rk, Yk),
          Tk = TR(rk, Qk);
        return {
          token: this.token,
          kind: "skillLevel",
          phase: "completion",
          title: Rk(`skyblockGame:${rk}`),
          name: Rk("skyblockGame:skillLevelUp", {
            to: Qk.toLocaleString(jk)
          }),
          description: wk.percent === Tk.percent ? null : Rk(`${Tk.translationKey}Change`, {
            before: wk.percent.toLocaleString(jk),
            after: Tk.percent.toLocaleString(jk)
          }),
          reward: null,
          iconItem: IR[rk],
          accent: lR(rk),
          durationMs: this.expiresAt - this.shownAt,
          waypointNameKey: null
        }
      }
      getLandmarkView(kk, Rk) {
        let {
          landmarkNameKey: jk
        } = kk;
        return {
          token: this.token,
          kind: "landmark",
          phase: "completion",
          title: Rk("skyblockGame:landmarkDiscovered"),
          name: Rk(jk),
          description: null,
          reward: null,
          iconItem: null,
          accent: null,
          durationMs: this.expiresAt - this.shownAt,
          waypointNameKey: null
        }
      }
      getNpcNoteView(kk, Rk, jk) {
        let {
          titleKey: rk,
          textKey: Yk,
          params: Qk = {},
          nameKeys: wk = {},
          iconItem: Tk = null
        } = kk;
        const ck = {
          ...Qk
        };
        for (const [yk, Uk] of Object.entries(wk)) ck[yk] = Rk(Uk);
        return {
          token: this.token,
          kind: "npcNote",
          phase: "completion",
          title: Rk(rk),
          name: jk(Yk, ck),
          description: null,
          reward: null,
          iconItem: Tk,
          accent: null,
          durationMs: this.expiresAt - this.shownAt,
          waypointNameKey: null
        }
      }
      durationMs() {
        var kk;
        if (null !== this.followUp) return 5600;
        switch (null === (kk = this.current) || void 0 === kk ? void 0 : kk.questCompletionKind) {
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
      showFollowUp(kk, Rk) {
        null === kk || this.held ? this.advance() : (this.followUp = kk, this.token++, this.shownAt = this.now(), this.expiresAt = null !== Rk && void 0 !== Rk ? Rk : this.shownAt + this.durationMs())
      }
      findFollowUp(kk) {
        var Rk;
        const jk = this.getJournal();
        if (!jk || this.hasPendingQuestPopup() || nR(kk)) return null;
        const rk = "started" === kk.questCompletionKind ? jk.active.some((Rk => Rk.id === kk.questCompletionQuestId)) : "quest" === kk.questCompletionKind ? jk.completed.some((Rk => Rk.id === kk.questCompletionQuestId)) : [...jk.active, ...jk.completed].some((Rk => Rk.id === kk.questCompletionQuestId && Rk.subquests.some((Rk => Rk.id === kk.questCompletionStepId && "completed" === Rk.status))));
        if (!rk) return null;
        if ("quest" === kk.questCompletionKind && 0 === jk.active.length && !this.hasPendingQuestPopup()) return {
          kind: "explore"
        };
        const Yk = jk.active.find((kk => kk.id === jk.trackedQuestId)),
          Qk = null !== (Rk = null === Yk || void 0 === Yk ? void 0 : Yk.subquests.find((kk => "ready" === kk.status))) && void 0 !== Rk ? Rk : null === Yk || void 0 === Yk ? void 0 : Yk.subquests.find((kk => "active" === kk.status));
        return Qk ? {
          kind: "step",
          questId: Yk.id,
          questNameKey: Yk.nameKey,
          step: Qk
        } : null
      }
      hasPendingQuestPopup() {
        return this.pending.some((kk => !nR(kk)))
      }
      advance() {
        var kk;
        this.current = this.held ? null : null !== (kk = this.pending.shift()) && void 0 !== kk ? kk : null, this.followUp = null, null !== this.current && (this.token++, this.shownAt = this.now(), this.expiresAt = this.shownAt + this.durationMs(), this.onShown(this.current.questCompletionKind))
      }
    }

    function nR(kk) {
      return KR(kk.questCompletionKind)
    }

    function KR(kk) {
      return "skillLevel" === kk || "landmark" === kk || "npcNote" === kk
    }
    var aR = jk(66563),
      pR = jk(66622),
      zR = jk(66356),
      FR = jk(4004);
    const HR = [{
      lobes: [3, 4],
      amount: [.04, .055]
    }, {
      lobes: [5, 6, 7],
      amount: [.025, .035]
    }];

    function ZR(kk) {
      const Rk = new FR.l(kk);
      return {
        radius: 45,
        squareness: 3,
        wobbles: HR.map((kk => {
          let {
            lobes: jk,
            amount: rk
          } = kk;
          return {
            lobes: jk[Math.floor(Rk.next() * jk.length)],
            amount: rk[0] + Rk.next() * (rk[1] - rk[0]),
            phase: 2 * Rk.next() * Math.PI
          }
        })),
        samples: 160
      }
    }

    function oR(kk) {
      let {
        radius: Rk,
        squareness: jk,
        wobbles: rk,
        samples: Yk
      } = kk;
      const Qk = [];
      for (let wk = 0; wk < Yk; wk++) {
        const kk = 2 * Math.PI * wk / Yk,
          Tk = Math.cos(kk),
          ck = Math.sin(kk),
          yk = Rk * (Math.abs(Tk) ** jk + Math.abs(ck) ** jk) ** (-1 / jk) * rk.reduce(((Rk, jk) => {
            let {
              lobes: rk,
              amount: Yk,
              phase: Qk
            } = jk;
            return Rk + Yk * Math.sin(rk * kk + Qk)
          }), 1);
        Qk.push(`${(50+yk*Tk).toFixed(2)} ${(50+yk*ck).toFixed(2)}`)
      }
      return `M${Qk.join("L")}Z`
    }
    var tR = jk(4824);
    const XR = ".InGameHeaderContainer, .TopRightElementsLeft > :not(.TopRightAlerts), .TopRightAlerts > *, .TopRightElementsRight > *, .MiddleTextTopContainer";
    class xR {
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
        }, this.stopLayout = null, this.stopWaypoint = null, this.stopWaypointOrigin = null, this.waypointOriginToken = null, this.waypointLaunch = null, this.markers = new Map, this.cardinals = [], this.frame = null, this.dE = !1, this.mountCompass = kk => {
          var Rk;
          if (null === (Rk = this.stopLayout) || void 0 === Rk || Rk.call(this), this.stopLayout = null, this.markers.clear(), this.cardinals = [], this.compass = null, !kk || this.dE) return;
          const jk = kk.querySelector(".SkyblockCompassTrack");
          this.compass = {
            root: kk,
            track: jk,
            label: kk.querySelector(".SkyblockCompassLabel")
          }, jk.replaceChildren();
          for (let Yk = 0; Yk < 4; Yk++) {
            const kk = document.createElement("span");
            kk.className = "SkyblockCompassCardinal", jk.appendChild(kk), this.cardinals.push(kk)
          }
          const rk = (0, zR.b)(XR, [kk], this.layout);
          this.stopLayout = () => {
            rk(), jk.replaceChildren()
          }, this.render(this.frame)
        }, this.mountTerrain = kk => {
          this.terrain = this.dE ? null : kk, this.render(this.frame)
        }, this.mountMinimapSearchArea = kk => {
          this.mountSearchArea("minimap", kk)
        }, this.mountMapSearchArea = kk => {
          this.mountSearchArea("map", kk)
        }, this.mountPlayer = kk => {
          this.player = this.dE ? null : kk, this.render(this.frame)
        }, this.mountWaypoint = kk => {
          var Rk, jk;
          if (null === (Rk = this.stopWaypoint) || void 0 === Rk || Rk.call(this), this.stopWaypoint = null, this.waypoint = null, this.markerIcon = null, !kk || this.dE) return;
          const rk = kk.querySelector(".SkyblockQuestWaypointMarker");
          rk.replaceChildren((0, pR.e)("quest")), this.markerIcon = "quest", this.waypoint = {
            root: kk,
            marker: rk,
            clip: kk.querySelector(".SkyblockQuestWaypointTextClip"),
            text: kk.querySelector(".SkyblockQuestWaypointText"),
            label: kk.querySelector(".SkyblockQuestWaypointLabel"),
            distance: kk.querySelector(".SkyblockQuestWaypointDistance"),
            hint: kk.querySelector(".SkyblockQuestWaypointHint")
          };
          const Yk = () => {
              this.waypointMarkerSize = {
                width: rk.offsetWidth,
                height: rk.offsetHeight
              }, this.waypointInset = {
                x: rk.offsetWidth / 2 + 8,
                top: rk.offsetHeight + 8,
                bottom: 8
              }
            },
            Qk = new ResizeObserver((() => {
              Yk(), this.render(this.frame)
            }));
          Qk.observe(rk, {
            box: "border-box"
          });
          const wk = () => {
            this.viewport = {
              width: window.innerWidth,
              height: window.innerHeight
            }
          };
          window.addEventListener("resize", wk), null === (jk = window.visualViewport) || void 0 === jk || jk.addEventListener("resize", wk), this.stopWaypoint = () => {
            var kk;
            Qk.disconnect(), window.removeEventListener("resize", wk), null === (kk = window.visualViewport) || void 0 === kk || kk.removeEventListener("resize", wk)
          }, wk(), Yk(), this.render(this.frame)
        }, this.mountWaypointOrigin = kk => {
          var Rk;
          if (null === (Rk = this.stopWaypointOrigin) || void 0 === Rk || Rk.call(this), this.stopWaypointOrigin = null, this.waypointLaunch = null, this.waypointOriginToken = kk && !this.dE ? Number(kk.dataset.notificationToken) : null, kk && !this.dE && !(0, tR.b)()) {
            const Rk = {
              nameKey: kk.dataset.waypointNameKey,
              x: 0,
              y: 0,
              startedAt: null
            };
            this.waypointLaunch = Rk;
            const jk = () => {
                const jk = kk.getBoundingClientRect();
                Rk.x = (jk.left + jk.width / 2) / window.innerWidth * 100, Rk.y = (jk.top + jk.height / 2) / window.innerHeight * 100
              },
              rk = new ResizeObserver(jk);
            rk.observe(kk.parentElement), rk.observe(kk), window.addEventListener("resize", jk), this.stopWaypointOrigin = () => {
              rk.disconnect(), window.removeEventListener("resize", jk)
            }, jk()
          }
          this.render(this.frame)
        }, this.layout = () => {
          if (!this.compass) return;
          const kk = this.compass.root,
            Rk = getComputedStyle(kk),
            jk = getComputedStyle(document.documentElement),
            rk = parseFloat(jk.fontSize),
            Yk = parseFloat(Rk.getPropertyValue("--compass-icon-size")) * rk,
            Qk = "1" === Rk.getPropertyValue("--compass-fit-top").trim(),
            wk = Qk ? 1 : 8,
            Tk = Array.from(document.querySelectorAll(XR), (kk => {
              var Rk;
              return (null !== (Rk = kk.querySelector(".MiddleTextTop")) && void 0 !== Rk ? Rk : kk).getBoundingClientRect()
            })).filter((kk => kk.width > 0 && kk.height > 0));
          let ck = (parseFloat(jk.getPropertyValue("--notchTop")) || 0) + wk,
            yk = "";
          if (Qk) {
            const Rk = window.innerWidth / 2,
              jk = kk.getBoundingClientRect().height,
              Qk = [ck, ...Tk.map((kk => Math.max(ck, kk.bottom + wk)))].sort(((kk, Rk) => kk - Rk));
            for (const kk of Qk) {
              let Qk = Rk - 8;
              for (const rk of Tk) rk.bottom + wk <= kk || rk.top >= kk + jk + wk || (Qk = Math.min(Qk, rk.right <= Rk ? Rk - rk.right - 8 : rk.left - Rk - 8));
              const Uk = 2 * Qk - Yk;
              if (Uk >= 16 * rk) {
                yk = `${Uk}px`, ck = kk;
                break
              }
            }
          }
          kk.style.maxWidth !== yk && (kk.style.maxWidth = yk);
          const Uk = kk.getBoundingClientRect(),
            Ak = this.compassSize.trackHalfWidth;
          if (Uk.width > 0) {
            const kk = this.compass.track.getBoundingClientRect();
            this.compassSize = {
              trackHalfWidth: kk.width / 2,
              screenHalfWidth: window.innerWidth / 2
            }, this.compassSpacing = 4 * Yk / kk.width
          }
          if (!yk)
            for (const Ck of Tk) Ck.right > Uk.left - 8 && Ck.left < Uk.right + 8 && (ck = Math.max(ck, Ck.bottom + wk));
          kk.style.top = `${ck}px`, this.compassSize.trackHalfWidth !== Ak && this.render(this.frame)
        }
      }
      mountSearchArea(kk, Rk) {
        this.searchAreas[kk] = this.dE ? null : Rk, this.render(this.frame)
      }
      render(kk) {
        if (this.dE) return;
        if (this.frame = kk, this.compass && (JR(this.compass.root, !kk), kk)) {
          const Rk = this.compassSize.trackHalfWidth / 50;
          kk.compass.cardinals.forEach(((kk, jk) => {
            const rk = this.cardinals[jk];
            rk.textContent !== kk.name && (rk.textContent = kk.name), JR(rk, kk.hidden), rk.style.translate = kk.left * Rk + "px"
          }));
          const jk = new Set;
          kk.compass.markers.forEach(((rk, Yk) => {
            var Qk;
            jk.add(rk.id);
            let wk = this.markers.get(rk.id);
            wk || (wk = document.createElement("span"), wk.className = "SkyblockCompassMarker", this.markers.set(rk.id, wk), this.compass.track.appendChild(wk)), wk.dataset.icon !== rk.icon && (wk.dataset.icon = rk.icon, wk.replaceChildren((0, pR.e)(rk.icon))), wk.style.color = null !== (Qk = rk.colour) && void 0 !== Qk ? Qk : "", wk.style.translate = rk.left * Rk + "px", wk.style.zIndex = String(kk.compass.markers.length - Yk), wk.title !== rk.name && (wk.title = rk.name)
          }));
          for (const [kk, rk] of this.markers) jk.has(kk) || (rk.remove(), this.markers.delete(kk));
          this.compass.label.textContent !== kk.compass.label && (this.compass.label.textContent = kk.compass.label)
        }
        this.terrain && (JR(this.terrain, !(null !== kk && void 0 !== kk && kk.minimap)), null !== kk && void 0 !== kk && kk.minimap && (this.terrain.style.transform = kk.minimap.transform, this.terrain.style.setProperty("--minimap-icon-rotation", kk.minimap.iconRotation)));
        const Rk = null === kk || void 0 === kk ? void 0 : kk.searchArea;
        for (const jk of [this.searchAreas.minimap, this.searchAreas.map])
          if (jk && (JR(jk, !Rk), Rk)) {
            if (this.searchAreaPath.seed !== Rk.shapeSeed && (this.searchAreaPath = {
                seed: Rk.shapeSeed,
                d: oR(ZR(Rk.shapeSeed))
              }), jk.dataset.shapeSeed !== Rk.shapeSeed) {
              jk.dataset.shapeSeed = Rk.shapeSeed;
              for (const kk of jk.querySelectorAll("path")) kk.setAttribute("d", this.searchAreaPath.d)
            }
            jk.style.left = `${Rk.left}%`, jk.style.top = `${Rk.top}%`, jk.style.width = `${Rk.width}%`, jk.style.height = `${Rk.height}%`
          } if (this.player && (JR(this.player, !(null !== kk && void 0 !== kk && kk.player) || kk.player.hidden), null !== kk && void 0 !== kk && kk.player && (this.player.style.left = `${kk.player.left}%`, this.player.style.top = `${kk.player.top}%`, this.player.style.setProperty("--map-player-rotation", kk.player.rotation))), this.waypoint) {
          const {
            root: Rk,
            marker: jk,
            clip: rk,
            text: Yk,
            label: Qk,
            distance: wk,
            hint: Tk
          } = this.waypoint, ck = !(null !== kk && void 0 !== kk && kk.waypoint) || null !== kk.waypoint.popupToken && kk.waypoint.popupToken !== this.waypointOriginToken;
          JR(Rk, ck);
          let yk = 1;
          const Uk = this.waypointLaunch;
          if (!ck && Uk && kk.waypoint.nameKey === Uk.nameKey) {
            const kk = performance.now();
            Uk.startedAt ??= kk, yk = Math.min(1, Math.max(0, (kk - Uk.startedAt - 450) / 1e3)), jk.style.opacity = String(Math.min(1, (kk - Uk.startedAt) / 150)), 1 === yk && (this.waypointLaunch = null)
          } else jk.style.opacity = "", Uk && null !== Uk.startedAt && (this.waypointLaunch = null);
          if (Rk.classList.toggle("Launching", yk < 1), null !== kk && void 0 !== kk && kk.waypoint) {
            const Rk = this.waypointInset,
              ck = "quest_talk" === kk.waypoint.markerIcon ? function(kk, Rk, jk) {
                if (!kk.text || null === kk.blockHeight || 0 === kk.nearness) return kk;
                const rk = kk.blockHeight / 100 * jk.height,
                  Yk = -kk.nearness * (NR * rk + Rk.width / 2),
                  Qk = kk.nearness * (vR * rk + Rk.height / 2);
                return {
                  ...kk,
                  text: {
                    x: kk.text.x + Yk / jk.width * 100,
                    y: kk.text.y + Qk / jk.height * 100
                  }
                }
              }(kk.waypoint, this.waypointMarkerSize, this.viewport) : kk.waypoint,
              Ak = (0, aR.b)(ck, Rk, this.viewport),
              Ck = yk * yk * (3 - 2 * yk),
              Ek = yk < 1 ? Uk.x + (Ak.x - Uk.x) * Ck : Ak.x,
              Gk = yk < 1 ? Uk.y + (Ak.y - Uk.y) * Ck : Ak.y;
            jk.style.translate = `${Ek}vw ${Gk}vh`, rk.style.clipPath = `inset(${Rk.top}px ${Rk.x}px ${Rk.bottom}px)`, JR(Yk, yk < 1 || !kk.waypoint.text), Yk.style.opacity = String(1 - kk.waypoint.nearness), kk.waypoint.text && (Yk.style.translate = `${kk.waypoint.text.x}vw ${kk.waypoint.text.y}vh`), Qk.textContent !== kk.waypoint.name && (Qk.textContent = kk.waypoint.name), this.markerIcon !== kk.waypoint.markerIcon && (this.markerIcon = kk.waypoint.markerIcon, jk.replaceChildren((0, pR.e)(this.markerIcon))), wk.textContent !== kk.waypoint.distance && (wk.textContent = kk.waypoint.distance), JR(Tk, null === kk.waypoint.hint), null !== kk.waypoint.hint && Tk.textContent !== kk.waypoint.hint && (Tk.textContent = kk.waypoint.hint)
          }
        }
      }
      dispose() {
        var kk, Rk;
        this.mountWaypointOrigin(null), this.render(null), null === (kk = this.stopLayout) || void 0 === kk || kk.call(this), this.stopLayout = null, null === (Rk = this.stopWaypoint) || void 0 === Rk || Rk.call(this), this.stopWaypoint = null, this.compass = null, this.terrain = null, this.searchAreas = {
          minimap: null,
          map: null
        }, this.player = null, this.waypoint = null, this.markers.clear(), this.cardinals = [], this.dE = !0
      }
    }

    function JR(kk, Rk) {
      kk.hidden !== Rk && (kk.hidden = Rk)
    }
    const NR = .55,
      vR = .6;
    var fR = jk(66774);
    const iR = {
      talk: "quest_talk",
      search: "quest_search"
    };
    class VR {
      constructor(kk, Rk, jk, rk) {
        this.map = kk, this.quests = Rk, this.compass = jk, this.display = new xR, this.translate = void 0, this.locale = "en-GB", this.metresFormat = new Intl.NumberFormat(this.locale), this.dE = !1, this.snapshot = null, this.texts = new Map, this.translate = rk
      }
      setTranslator(kk, Rk) {
        this.translate = kk, this.locale = Rk, this.metresFormat = new Intl.NumberFormat(Rk), this.texts.clear()
      }
      translateCached(kk, Rk) {
        const jk = void 0 === Rk ? kk : `${kk} ${Rk}`;
        let rk = this.texts.get(jk);
        return void 0 === rk && (this.texts.size >= 500 && this.texts.clear(), rk = this.translate(kk, void 0 === Rk ? void 0 : {
          distance: Rk
        }), this.texts.set(jk, rk)), rk
      }
      getSnapshot() {
        return this.snapshot
      }
      afterRender(kk, Rk, jk) {
        if (this.dE) return;
        if (!kk) return this.snapshot = null, void this.display.render(null);
        const rk = this.map.getSnapshot().map,
          Yk = jk.cameraHeading,
          wk = {
            ...this.display.compassSize,
            tanHalfFovX: jk.tanHalfFovX,
            pitch: jk.cameraPitch
          },
          Tk = [];
        if (rk)
          for (const Qk of this.compass.frame(kk, Yk, Rk)) {
            const kk = Gk(Qk.offset, wk);
            null !== kk && Tk.push({
              ...Qk,
              left: kk
            })
          }
        const ck = function(kk, Rk) {
            const jk = [],
              rk = kk => "quest" === kk.kind ? kk.distance - 1 : kk.distance,
              Yk = [...kk].sort(((kk, Rk) => rk(kk) - rk(Rk) || kk.id.localeCompare(Rk.id)));
            for (const Qk of Yk) {
              let kk = !1;
              if ("quest" !== Qk.kind)
                for (const rk of jk)
                  if (Math.abs(rk.left - Qk.left) < Rk) {
                    kk = !0;
                    break
                  } kk || jk.push(Qk)
            }
            return jk
          }(Tk, this.display.compassSpacing),
          yk = function(kk) {
            let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI / 36,
              jk = null;
            for (const rk of kk) Math.abs(rk.offset) <= Rk && (!jk || rk.distance < jk.distance || rk.distance === jk.distance && Math.abs(rk.offset) < Math.abs(jk.offset)) && (jk = rk);
            return jk
          }(ck),
          Uk = kk => {
            var Rk;
            return null !== (Rk = kk.displayName) && void 0 !== Rk ? Rk : this.translateCached(kk.nameKey)
          },
          Ak = {
            compass: {
              markers: ck.map((kk => ({
                id: kk.id,
                icon: kk.icon,
                colour: kk.colour,
                name: Uk(kk),
                left: kk.left
              }))),
              cardinals: fR.c.map((kk => {
                let {
                  name: Rk,
                  bearing: jk
                } = kk;
                const rk = Gk(Ck.e.computeShortestRotation(Yk, jk), wk);
                return {
                  name: Rk,
                  left: null !== rk && void 0 !== rk ? rk : 0,
                  hidden: null === rk
                }
              })),
              label: yk ? `${Uk(yk)} \xb7 ${this.translateCached("skyblockGame:waypointDistance",lk(yk.distance,this.locale))}` : ""
            },
            minimap: null,
            searchArea: null,
            player: null,
            waypoint: null
          };
        if (null !== rk && void 0 !== rk && rk.background) {
          const Rk = kk[0] - rk.mapOrigin[0],
            jk = kk[2] - rk.mapOrigin[2],
            {
              rotation: wk,
              transform: Tk
            } = (0, Qk.f)(Rk, jk, Yk, rk.background.bounds);
          Ak.minimap = {
            transform: Tk,
            iconRotation: -wk + "rad"
          };
          const [ck, yk] = (0, Qk.d)(Rk, jk, rk.background.bounds);
          Ak.player = {
            left: ck,
            top: yk,
            hidden: ck < 0 || yk < 0 || ck > 100 || yk > 100,
            rotation: -wk + "rad"
          }
        }
        const {
          waypoint: Ek
        } = this.quests.getSnapshot();
        if ("search" === (null === Ek || void 0 === Ek ? void 0 : Ek.questMarkerIcon) && null !== rk && void 0 !== rk && rk.background) {
          const {
            bounds: kk
          } = rk.background, [Rk, jk] = (0, Qk.d)(Ek.position[0] - rk.mapOrigin[0], Ek.position[2] - rk.mapOrigin[2], kk);
          Ak.searchArea = {
            left: Rk,
            top: jk,
            width: 6400 / (kk.mapMaxX - kk.mapMinX),
            height: 6400 / (kk.mapMaxZ - kk.mapMinZ),
            shapeSeed: Ek.nameKey
          }
        }
        const Lk = this.quests.getNotificationSnapshot(),
          Dk = "completion" === (null === Lk || void 0 === Lk ? void 0 : Lk.phase) && !KR(Lk.kind);
        if (Ek && !Dk) {
          const Rk = Math.hypot(...Ek.position.map(((Rk, jk) => Rk - kk[jk]))),
            rk = Math.round(Rk),
            Yk = "talk" === Ek.questMarkerIcon ? Math.min(1, Math.max(0, (10 - Rk) / 5)) : 0,
            Qk = jk.projectWorldPosToViewport(Ek.position),
            wk = Qk && jk.projectWorldPosToViewport([Ek.position[0], Ek.position[1] - 1, Ek.position[2]]);
          Ak.waypoint = {
            ...jk.projectWorldPosToScreenPos(Ek.position),
            text: Qk,
            nearness: Yk * Yk * (3 - 2 * Yk),
            blockHeight: Qk && wk ? wk.y - Qk.y : null,
            name: this.translateCached(Ek.nameKey),
            nameKey: Ek.nameKey,
            markerIcon: Ek.questMarkerIcon ? iR[Ek.questMarkerIcon] : "quest",
            popupToken: (null === Lk || void 0 === Lk ? void 0 : Lk.waypointNameKey) === Ek.nameKey ? Lk.token : null,
            distance: this.translateCached("skyblockGame:waypointDistance", this.metresFormat.format(rk)),
            hint: "search" === Ek.questMarkerIcon && Math.hypot(Ek.position[0] - kk[0], Ek.position[2] - kk[2]) <= 32 ? this.translateCached("skyblockGame:waypointSearchHint") : null
          }
        }
        this.snapshot = Ak, this.display.render(Ak)
      }
      dispose() {
        this.dE = !0, this.snapshot = null, this.display.dispose()
      }
    }
    const sR = "skyblockSkillsView";
    class uR extends yk {
      constructor(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now,
          jk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : kk => kk,
          rk = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "en-GB",
          Yk = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : kk => kk;
        super(kk, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {}, arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : () => {}), this.now = Rk, this.translate = jk, this.locale = rk, this.itemName = Yk, this.progress = null, this.selected = "foraging", this.pending = new Map, this.recent = null, this.nextLevelUpToken = 0, this.onLevelUp = () => {}, this.skillText = new Map, this.sourceText = new Map, this.numberFormat = void 0, this.snapshot = {
          enabled: !1,
          open: !1,
          skills: [],
          detail: null,
          overallLevel: null,
          hud: null
        }, this.select = kk => {
          this.selected = kk, this.emit()
        }, this.numberFormat = new Intl.NumberFormat(this.locale)
      }
      setTranslator(kk, Rk, jk) {
        this.translate = kk, Rk !== this.locale && (this.numberFormat = new Intl.NumberFormat(Rk)), this.locale = Rk, this.itemName = jk, this.skillText.clear(), this.sourceText.clear(), this.emit()
      }
      text(kk) {
        let Rk = this.skillText.get(kk);
        return Rk || (Rk = {
          label: this.translate(`skyblockGame:${kk}`),
          description: this.translate(`skyblockGame:${kk}Description`)
        }, this.skillText.set(kk, Rk)), Rk
      }
      sources(kk) {
        if ("mining" === kk || "fishing" === kk) return this.buildSources(kk);
        let Rk = this.sourceText.get(kk);
        return Rk || (Rk = this.buildSources(kk), this.sourceText.set(kk, Rk)), Rk
      }
      buildSources(kk) {
        const Rk = this.translate;
        return "exploration" === kk ? [Rk("skyblockGame:explorationZoneSource", {
          xp: this.number(100)
        }), Rk("skyblockGame:explorationLandmarkSource", {
          xp: this.number(50)
        })] : "foraging" === kk ? [Rk("skyblockGame:logSource", {
          xp: this.number(GR["Maple Log"])
        })] : "combat" === kk ? [Rk("skyblockGame:creatureKillSource"), Rk("skyblockGame:noEnvironmentalXp")] : "farming" === kk ? [Rk("skyblockGame:cropSource", {
          xp: this.number(bR["Wheat|FreshlyGrown"])
        }), Rk("skyblockGame:terrainFarmingSource", {
          xp: this.number(2)
        }), Rk("skyblockGame:noYoungCropXp")] : Object.entries("mining" === kk ? DR : BR).map((kk => {
          let [jk, rk] = kk;
          return Rk("skyblockGame:itemXpSource", {
            item: this.itemName(jk),
            xp: this.number(rk)
          })
        }))
      }
      number(kk) {
        return this.numberFormat.format(kk)
      }
      benefit(kk, Rk) {
        const jk = TR(kk, Rk);
        return this.translate(jk.translationKey, {
          bonus: this.number(jk.percent)
        })
      }
      xA(kk) {
        if (!this.dE) {
          if ("snapshot" === kk.kind) this.progress = kk.progress, this.pending.clear(), this.recent = null;
          else if ("award" === kk.kind && this.progress) {
            const {
              award: Rk
            } = kk;
            this.progress = {
              ...this.progress,
              [Rk.skill]: Rk.after
            };
            for (const [kk, rk] of this.pending) rk.skill === Rk.skill && this.pending.delete(kk);
            const jk = Rk.after.level > Rk.before.level;
            this.recordGain(Rk.skill, Rk.amount, jk ? ++this.nextLevelUpToken : null), jk && this.onLevelUp({
              questCompletionKind: "skillLevel",
              skill: Rk.skill,
              beforeLevel: Rk.before.level,
              level: Rk.after.level
            })
          } else {
            if ("rejectBlock" === kk.kind) return void this.rejectBlock(kk.position);
            if ("open" === kk.kind) return void this.show()
          }
          this.emit()
        }
      }
      predictBlock(kk, Rk, jk) {
        if (!this.progress || this.dE || jk) return;
        const rk = function(kk, Rk) {
          const jk = kk.split("|")[0];
          return "Air" === Rk || Rk === `Barkless ${kk}` ? Object.hasOwn(GR, jk) ? {
            skill: "foraging",
            amount: GR[jk]
          } : "Air" !== Rk ? null : Object.hasOwn(DR, kk) ? {
            skill: "mining",
            amount: DR[kk]
          } : AR(kk) ? {
            skill: "farming",
            amount: 10
          } : ER(kk) ? {
            skill: "foraging",
            amount: 2
          } : Object.hasOwn(bR, kk) ? {
            skill: "farming",
            amount: bR[kk]
          } : Object.hasOwn(Nk, kk) ? {
            skill: "farming",
            amount: 2
          } : null : null
        }(Rk, "Air");
        if (!rk) return;
        const Yk = kk.join(",");
        if (this.pending.has(Yk)) return;
        const Qk = this.predictedProgress(rk.skill).totalXp + rk.amount;
        Number.isSafeInteger(Qk) && (this.pending.set(Yk, {
          ...rk,
          expires: this.now() + 2e3
        }), this.recordGain(rk.skill, 0), this.emit())
      }
      rejectBlock(kk) {
        this.pending.delete(kk.join(",")) && this.emit()
      }
      vA() {
        if (this.dE) return;
        let kk = !1;
        for (const [Rk, jk] of this.pending) jk.expires <= this.now() && (this.pending.delete(Rk), kk = !0);
        this.recent && this.recent.expires <= this.now() && (this.recent = null, kk = !0), kk && this.emit()
      }
      dispose() {
        this.progress = null, this.pending.clear(), this.recent = null, super.dispose()
      }
      recordGain(kk, Rk) {
        var jk, rk;
        let Yk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        const Qk = (null === (jk = this.recent) || void 0 === jk ? void 0 : jk.skill) === kk && this.recent.expires > this.now() ? this.recent.confirmed : 0,
          wk = (null === (rk = this.recent) || void 0 === rk ? void 0 : rk.skill) === kk && this.recent.expires > this.now() ? this.recent.levelUpToken : null;
        this.recent = {
          skill: kk,
          confirmed: Qk + Rk,
          expires: this.now() + 3e3,
          levelUpToken: null !== Yk && void 0 !== Yk ? Yk : wk
        }
      }
      pendingXp(kk) {
        let Rk = 0;
        for (const jk of this.pending.values()) jk.skill === kk && (Rk += jk.amount);
        return Rk
      }
      predictedProgress(kk) {
        const Rk = this.progress[kk],
          jk = this.pendingXp(kk);
        return jk ? yR(Rk.totalXp + jk, kk) : Rk
      }
      isEnabled() {
        return null !== this.progress
      }
      buildSnapshot() {
        var kk, Rk, jk;
        const rk = this.progress ? Wk.map((kk => {
            const Rk = this.predictedProgress(kk);
            return {
              ...this.text(kk),
              icon: IR[kk],
              benefit: this.benefit(kk, Rk.level),
              sources: this.sources(kk),
              id: kk,
              selected: kk === this.selected,
              level: this.translate("skyblockGame:level", {
                level: this.number(Rk.level)
              }),
              xp: null === Rk.xpForNextLevel ? this.translate("skyblockGame:max") : this.translate("skyblockGame:xpProgress", {
                current: this.number(Rk.xpIntoLevel),
                target: this.number(Rk.xpForNextLevel)
              }),
              percent: null === Rk.xpForNextLevel ? 100 : Math.min(100, Rk.xpIntoLevel / Rk.xpForNextLevel * 100)
            }
          })) : [],
          Yk = rk.find((kk => {
            var Rk;
            return kk.id === (null === (Rk = this.recent) || void 0 === Rk ? void 0 : Rk.skill)
          })),
          Qk = this.recent ? this.recent.confirmed + this.pendingXp(this.recent.skill) : 0;
        return {
          enabled: this.isEnabled(),
          open: this.open,
          skills: rk,
          detail: null !== (kk = rk.find((kk => kk.selected))) && void 0 !== kk ? kk : null,
          overallLevel: this.progress ? Wk.reduce(((kk, Rk) => kk + this.predictedProgress(Rk).level), 0) : null,
          hud: Yk && Qk > 0 ? {
            skill: Yk,
            gain: this.translate("skyblockGame:xpGain", {
              xp: this.number(Qk)
            }),
            levelUpToken: null !== (Rk = null === (jk = this.recent) || void 0 === jk ? void 0 : jk.levelUpToken) && void 0 !== Rk ? Rk : null,
            colour: lR(Yk.id)
          } : null
        }
      }
    }
    const PR = Math.max(1600, 600, 950) + 400,
      mR = {
        "--quest-step-flash": "1600ms",
        "--quest-step-pop": "600ms",
        "--quest-step-unlock": "500ms",
        "--quest-step-unlock-delay": "450ms"
      },
      hR = "skyblockQuestsView",
      gR = "skyblockQuestNotificationView";
    class eR extends yk {
      constructor(kk, Rk, jk) {
        let Yk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {},
          Qk = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Date.now,
          wk = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : "en-GB",
          Tk = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : () => {};
        super(kk, Yk, arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : () => {}), this.requestTracking = Rk, this.translate = jk, this.now = Qk, this.locale = wk, this.publishNotification = Tk, this.notifications = void 0, this.notificationSnapshot = null, this.authoritative = null, this.receivedAt = 0, this.selected = null, this.completedExpanded = !1, this.trackReplyDeadline = null, this.compassTarget = null, this.waypoint = null, this.trackedSteps = null, this.trackedStepPulse = 0, this.trackedChange = null, this.onTrackedStepFinished = () => {}, this.onViewDialogue = null, this.translateWithIcons = null, this.snapshot = {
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
          var kk, Rk;
          this.selected = null !== (kk = null === (Rk = this.authoritative) || void 0 === Rk ? void 0 : Rk.trackedQuestId) && void 0 !== kk ? kk : null, this.show()
        }, this.select = kk => {
          this.selected = kk, this.emit()
        }, this.toggleCompleted = () => {
          this.completedExpanded = !this.completedExpanded, this.emit()
        }, this.trackSelected = () => {
          const kk = this.snapshot.detail;
          !this.dE && null !== kk && void 0 !== kk && kk.canTrack && (this.trackReplyDeadline = this.now() + rk.d, this.requestTracking(kk.id), this.emit())
        }, this.viewDialogue = () => {
          const kk = this.snapshot.detail;
          var Rk;
          kk && (null === (Rk = this.onViewDialogue) || void 0 === Rk || Rk.call(this, kk.id))
        }, this.notifications = new qR(Qk, (() => this.authoritative))
      }
      getTrackedQuestId() {
        var kk, Rk;
        return null !== (kk = null === (Rk = this.authoritative) || void 0 === Rk ? void 0 : Rk.trackedQuestId) && void 0 !== kk ? kk : null
      }
      notify(kk) {
        !this.dE && this.notifications.enqueue(kk) && this.emitNotification()
      }
      setNotificationsHeld(kk) {
        (this.notifications.setHeld(kk) || kk) && this.emitNotification()
      }
      vA() {
        var kk, Rk;
        if (this.dE) return;
        this.notifications.vA() && this.emitNotification();
        let jk = !1;
        null !== this.trackReplyDeadline && this.now() >= this.trackReplyDeadline && (this.trackReplyDeadline = null, jk = !0), this.trackedChange && this.now() >= this.trackedChange.expiresAt && (this.trackedChange = null, jk = !0);
        const rk = WR(this.authoritative);
        null !== rk && void 0 !== rk && null !== (kk = rk.questClock) && void 0 !== kk && kk.running && this.clockText(rk) !== (null === (Rk = this.snapshot.tracked) || void 0 === Rk ? void 0 : Rk.clock) && (jk = !0), jk && this.emit()
      }
      setTranslator(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.locale;
        this.translate = kk, this.locale = Rk, this.emitNotification(), this.emit()
      }
      xA(kk) {
        if (!this.dE)
          if ("completion" === kk.kind) this.notify(kk.questCompletion);
          else if ("landmark" === kk.kind) this.notify({
          questCompletionKind: "landmark",
          landmarkNameKey: kk.landmarkDiscoveredNameKey
        });
        else if ("npcNote" === kk.kind) {
          var Rk, jk, rk;
          this.notify({
            questCompletionKind: "npcNote",
            titleKey: kk.npcNoteTitleKey,
            textKey: kk.npcNoteTextKey,
            params: null !== (Rk = kk.npcNoteParams) && void 0 !== Rk ? Rk : {},
            nameKeys: null !== (jk = kk.npcNoteNameKeys) && void 0 !== jk ? jk : {},
            iconItem: null !== (rk = kk.npcNoteIconItem) && void 0 !== rk ? rk : null
          })
        } else if ("open" === kk.kind) this.show();
        else if ("guidance" === kk.kind) this.waypoint = kk.waypoint, this.compassTarget = kk.compassTarget, this.snapshot = {
          ...this.snapshot,
          waypoint: this.waypoint,
          compassTarget: this.compassTarget
        };
        else if ("snapshot" === kk.kind) {
          this.authoritative = kk.snapshot, this.notifications.vA() && this.emitNotification(), this.receivedAt = this.now(), this.trackReplyDeadline = null;
          const Rk = this.trackedStepPulse;
          this.updateTrackedStepPulse(kk.snapshot), this.emit(), this.trackedStepPulse > Rk && this.onTrackedStepFinished()
        }
      }
      dispose() {
        this.notifications.clear(), this.emitNotification(), this.authoritative = null, this.selected = null, this.completedExpanded = !1, this.trackReplyDeadline = null, this.waypoint = null, this.compassTarget = null, this.trackedSteps = null, this.trackedStepPulse = 0, this.trackedChange = null, super.dispose()
      }
      emitNotification() {
        this.dE || (this.notificationSnapshot = this.notifications.getView(this.translate, this.questTextTranslator(), this.locale), this.publishNotification(this.notificationSnapshot))
      }
      questTextTranslator() {
        var kk;
        return null !== (kk = this.translateWithIcons) && void 0 !== kk ? kk : this.translate
      }
      clockText(kk) {
        const Rk = kk.questClock;
        if (!Rk) return null;
        const jk = Rk.elapsedMs + (Rk.running ? this.now() - this.receivedAt : 0);
        return void 0 === Rk.countdownFromMs ? Zk(jk, !1) : Zk(1e3 * Math.ceil(Math.max(0, Rk.countdownFromMs - jk) / 1e3), !1)
      }
      updateTrackedStepPulse(kk) {
        var Rk, jk, rk;
        const Yk = WR(kk);
        if (!Yk) return this.trackedSteps = null, this.trackedStepPulse = 0, void(this.trackedChange = null);
        const Qk = kk => Yk.subquests.filter((Rk => kk(Rk.status))).map((kk => kk.id)),
          wk = Qk((kk => "completed" === kk || "skipped" === kk)),
          Tk = Qk((kk => "locked" !== kk)),
          ck = (null === (Rk = this.trackedSteps) || void 0 === Rk ? void 0 : Rk.questId) === Yk.id && Yk.progress >= this.trackedSteps.progress ? this.trackedSteps : null;
        if (ck) {
          const kk = wk.filter((kk => !ck.finished.has(kk))),
            Rk = Qk((kk => "active" === kk || "ready" === kk)).filter((kk => !ck.unlocked.has(kk)));
          kk.length > 0 && this.trackedStepPulse++, (kk.length > 0 || Rk.length > 0) && (this.trackedChange = {
            finished: new Set(kk),
            unlocked: new Set(Rk),
            expiresAt: this.now() + PR
          })
        } else {
          var yk;
          this.trackedStepPulse = (null === (yk = this.trackedSteps) || void 0 === yk ? void 0 : yk.questId) === Yk.id ? this.trackedStepPulse : 0, this.trackedChange = null
        }
        this.trackedSteps = {
          questId: Yk.id,
          progress: Yk.progress,
          finished: new Set([...null !== (jk = null === ck || void 0 === ck ? void 0 : ck.finished) && void 0 !== jk ? jk : [], ...wk]),
          unlocked: new Set([...null !== (rk = null === ck || void 0 === ck ? void 0 : ck.unlocked) && void 0 !== rk ? rk : [], ...Tk])
        }
      }
      entry(kk, Rk) {
        var jk, rk;
        const Yk = kk.id === (null === (jk = this.authoritative) || void 0 === jk ? void 0 : jk.trackedQuestId),
          Qk = null !== this.trackReplyDeadline,
          wk = this.questTextTranslator(),
          Tk = kk.subquests.map((Rk => {
            var jk, rk, Qk, Tk, ck, yk;
            const Uk = null !== (jk = Rk.handInNpcName) && void 0 !== jk ? jk : kk.giverName,
              Ak = this.translate("skyblockGame:progress", {
                current: Rk.progress.toLocaleString(this.locale),
                target: Rk.target.toLocaleString(this.locale)
              }),
              Ck = {
                active: null,
                locked: "skyblockGame:subquestLocked",
                ready: Uk ? "skyblockGame:subquestReady" : "skyblockGame:subquestReadyNoNpc",
                completed: "skyblockGame:completed",
                skipped: "skyblockGame:subquestSkipped"
              } [Rk.status],
              Ek = "active" === Rk.status || "ready" === Rk.status;
            return {
              id: Rk.id,
              name: SR(wk, Rk.nameKey, Rk.nameParams),
              description: SR(wk, Rk.descriptionKey, Rk.descriptionParams),
              progress: Ak,
              status: Rk.status,
              statusLabel: Ck ? this.translate(Ck, {
                npc: Uk
              }) : Ak,
              iconItem: Ek && null !== (rk = Rk.questIconItem) && void 0 !== rk ? rk : null,
              barPercent: "active" === Rk.status && Rk.showsProgressBar ? Math.min(100, 100 * Rk.progress / Rk.target) : null,
              justFinished: Yk && null !== (Qk = null === (Tk = this.trackedChange) || void 0 === Tk ? void 0 : Tk.finished.has(Rk.id)) && void 0 !== Qk && Qk,
              justUnlocked: Yk && null !== (ck = null === (yk = this.trackedChange) || void 0 === yk ? void 0 : yk.unlocked.has(Rk.id)) && void 0 !== ck && ck
            }
          }));
        return {
          id: kk.id,
          name: SR(wk, kk.nameKey, kk.nameParams),
          description: SR(wk, kk.descriptionKey, kk.descriptionParams),
          progress: Rk ? this.translate("skyblockGame:completed") : this.translate("skyblockGame:stepsProgress", {
            current: kk.progress.toLocaleString(this.locale),
            target: kk.target.toLocaleString(this.locale)
          }),
          completed: Rk,
          tracked: Yk,
          selected: kk.id === this.selected,
          canTrack: !Rk && !Yk && !Qk,
          trackLabel: this.translate(Yk ? "skyblockGame:trackingQuest" : Qk ? "skyblockGame:updating" : "skyblockGame:trackQuest"),
          canViewDialogue: null !== this.onViewDialogue && "dungeon_run" !== kk.id,
          subquests: Tk,
          focusStep: null !== (rk = Tk.find((kk => null !== kk.barPercent))) && void 0 !== rk ? rk : null,
          clock: this.clockText(kk)
        }
      }
      isEnabled() {
        return null !== this.authoritative
      }
      buildSnapshot() {
        var kk, Rk, jk, rk, Yk, Qk, wk, Tk, ck, yk;
        const Uk = [...null !== (kk = null === (Rk = this.authoritative) || void 0 === Rk ? void 0 : Rk.active) && void 0 !== kk ? kk : [], ...null !== (jk = null === (rk = this.authoritative) || void 0 === rk ? void 0 : rk.completed) && void 0 !== jk ? jk : []];
        var Ak, Ck, Ek, Gk;
        Uk.some((kk => kk.id === this.selected)) || (this.selected = null !== (Ak = null !== (Ck = null === (Ek = this.authoritative) || void 0 === Ek ? void 0 : Ek.trackedQuestId) && void 0 !== Ck ? Ck : null === (Gk = Uk[0]) || void 0 === Gk ? void 0 : Gk.id) && void 0 !== Ak ? Ak : null);
        const Lk = null !== (Yk = null === (Qk = this.authoritative) || void 0 === Qk ? void 0 : Qk.active.map((kk => this.entry(kk, !1)))) && void 0 !== Yk ? Yk : [];
        Lk.sort(((kk, Rk) => Number(Rk.tracked) - Number(kk.tracked)));
        const Dk = null !== (wk = null === (Tk = this.authoritative) || void 0 === Tk ? void 0 : Tk.completed.map((kk => this.entry(kk, !0)))) && void 0 !== wk ? wk : [];
        return {
          enabled: this.isEnabled(),
          open: this.open,
          active: Lk,
          completed: Dk,
          completedExpanded: this.completedExpanded,
          detail: null !== (ck = [...Lk, ...Dk].find((kk => kk.selected))) && void 0 !== ck ? ck : null,
          tracked: null !== (yk = Lk.find((kk => kk.tracked))) && void 0 !== yk ? yk : null,
          trackedStepPulse: this.trackedStepPulse,
          waypoint: this.waypoint,
          compassTarget: this.compassTarget
        }
      }
    }

    function WR(kk) {
      var Rk;
      return null !== (Rk = null === kk || void 0 === kk ? void 0 : kk.active.find((Rk => Rk.id === kk.trackedQuestId))) && void 0 !== Rk ? Rk : null
    }
    const OR = "skyblockDungeonsView";
    class MR extends yk {
      constructor(kk, Rk) {
        let jk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "en-GB",
          rk = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => {};
        super(kk, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {}, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {}), this.translate = Rk, this.locale = jk, this.requestEnter = rk, this.authoritative = null, this.selected = null, this.pickerDungeonId = null, this.pageIndex = 0, this.snapshot = {
          enabled: !1,
          open: !1,
          dungeons: [],
          detail: null,
          picker: null
        }, this.select = kk => {
          this.selected = kk, this.emit()
        }, this.previous = () => {
          this.turnTo(this.pageIndex - 1)
        }, this.next = () => {
          this.turnTo(this.pageIndex + 1)
        }, this.enter = () => {
          const kk = this.pickerEntry(),
            Rk = null === kk || void 0 === kk ? void 0 : kk.difficulties[this.pageIndex];
          void 0 !== Rk && null !== Rk.unlockedBoss && (this.close(), this.requestEnter(kk.id, Rk.difficulty))
        }
      }
      setTranslator(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.locale;
        this.translate = kk, this.locale = Rk, this.emit()
      }
      xA(kk) {
        var Rk, jk;
        if (!this.dE) return "open" === kk.kind ? (this.pickerDungeonId = null, void this.show()) : void("choose" !== kk.kind ? "snapshot" === kk.kind && (this.authoritative = kk.snapshot, this.pageIndex = Math.min(this.pageIndex, Math.max(0, (null !== (Rk = null === (jk = this.pickerEntry()) || void 0 === jk ? void 0 : jk.difficulties.length) && void 0 !== Rk ? Rk : 1) - 1)), null === kk.snapshot && this.open ? this.close() : this.emit()) : this.choose(kk.chooseDungeonId))
      }
      dispose() {
        this.authoritative = null, this.selected = null, this.pickerDungeonId = null, super.dispose()
      }
      onClosed() {
        this.pickerDungeonId = null
      }
      choose(kk) {
        var Rk;
        const jk = null === (Rk = this.authoritative) || void 0 === Rk ? void 0 : Rk.dungeons.find((Rk => Rk.id === kk));
        void 0 !== jk ? this.open && this.pickerDungeonId === kk || (this.pickerDungeonId = kk, this.pageIndex = Math.max(0, jk.difficulties.findLastIndex((kk => null !== kk.unlockedBoss))), this.showOrRefresh()) : console.warn(`Skyblock dungeons: asked to choose a boss in unknown dungeon ${kk}`)
      }
      turnTo(kk) {
        var Rk, jk;
        const rk = null !== (Rk = null === (jk = this.pickerEntry()) || void 0 === jk ? void 0 : jk.difficulties.length) && void 0 !== Rk ? Rk : 0;
        kk < 0 || kk >= rk || kk === this.pageIndex || (this.pageIndex = kk, this.emit())
      }
      pickerEntry() {
        var kk, Rk;
        return null !== (kk = null === (Rk = this.authoritative) || void 0 === Rk ? void 0 : Rk.dungeons.find((kk => kk.id === this.pickerDungeonId))) && void 0 !== kk ? kk : null
      }
      difficulty(kk) {
        const Rk = kk.completions > 0,
          jk = null === kk.bestMs ? null : Zk(kk.bestMs);
        return {
          difficulty: kk.difficulty,
          label: this.translate(Fk[kk.difficulty]),
          colour: Hk[kk.difficulty],
          beaten: Rk,
          bestTime: jk,
          completions: kk.completions,
          summary: Rk ? [null === jk ? null : this.translate("skyblockGame:dungeonBestTime", {
            time: jk
          }), this.translate("skyblockGame:dungeonCompletions", {
            completions: kk.completions.toLocaleString(this.locale)
          })].filter((kk => null !== kk)).join(" \xb7 ") : this.translate("skyblockGame:dungeonNotCompleted")
        }
      }
      entry(kk) {
        const Rk = kk.difficulties.map((kk => this.difficulty(kk))),
          jk = Rk.filter((kk => kk.beaten)).length;
        return {
          id: kk.id,
          name: this.translate(kk.nameKey),
          selected: kk.id === this.selected,
          beatenSummary: `${jk} / ${Rk.length}`,
          difficulties: Rk
        }
      }
      picker() {
        const kk = this.pickerEntry();
        if (null === kk || 0 === kk.difficulties.length) return null;
        const Rk = kk.difficulties.map(((Rk, jk) => {
          var rk, Yk, Qk, wk;
          const Tk = Rk.unlockedBoss,
            ck = null === Tk ? this.lockedHint(kk, jk) : null;
          return {
            ...this.difficulty(Rk),
            unlocked: null !== Tk,
            bossName: null === Tk ? null : this.translate(Tk.bossNameKey),
            bossMobType: null !== (rk = null === Tk || void 0 === Tk ? void 0 : Tk.bossMobType) && void 0 !== rk ? rk : null,
            bossMobVariation: null !== (Yk = null === Tk || void 0 === Tk ? void 0 : Tk.bossMobVariation) && void 0 !== Yk ? Yk : null,
            lockedHint: null !== (Qk = null === ck || void 0 === ck ? void 0 : ck.text) && void 0 !== Qk ? Qk : null,
            lockedHintHighlight: null !== (wk = null === ck || void 0 === ck ? void 0 : ck.highlight) && void 0 !== wk ? wk : null,
            current: jk === this.pageIndex
          }
        }));
        return {
          dungeonName: this.translate(kk.nameKey),
          pages: Rk,
          page: Rk[this.pageIndex],
          canPrevious: this.pageIndex > 0,
          canNext: this.pageIndex < Rk.length - 1
        }
      }
      lockedHint(kk, Rk) {
        var jk, rk, Yk;
        if (0 === Rk && "number" === typeof kk.combatLevelLock) {
          const Rk = this.translate("skyblockGame:dungeonBossLockedCombatLevel", {
            level: kk.combatLevelLock
          });
          return this.hintHighlighting("skyblockGame:dungeonBossLockedCombat", {}, "skill", {
            name: Rk,
            colour: lR("combat"),
            icon: IR.combat
          })
        }
        const Qk = null !== (jk = null === (rk = this.authoritative) || void 0 === rk ? void 0 : rk.dungeons) && void 0 !== jk ? jk : [],
          wk = Rk > 0 ? kk : null !== (Yk = Qk[Qk.indexOf(kk) - 1]) && void 0 !== Yk ? Yk : null,
          Tk = Rk > 0 ? kk.difficulties[Rk - 1] : null === wk || void 0 === wk ? void 0 : wk.difficulties[0];
        if (null === wk || void 0 === Tk) return null;
        const ck = this.translate(wk.nameKey);
        if (null === Tk.unlockedBoss) return wk === kk ? this.hintNamingDifficulty("skyblockGame:dungeonBossLockedUnseen", {}, Tk.difficulty) : this.hintNamingDifficulty("skyblockGame:dungeonBossLockedUnseenElsewhere", {
          dungeon: ck
        }, Tk.difficulty);
        const yk = this.translate(Tk.unlockedBoss.bossNameKey);
        return wk === kk ? this.hintNamingDifficulty("skyblockGame:dungeonBossLocked", {
          boss: yk
        }, Tk.difficulty) : {
          text: this.translate("skyblockGame:dungeonBossLockedElsewhere", {
            boss: yk,
            dungeon: ck
          }),
          highlight: null
        }
      }
      hintNamingDifficulty(kk, Rk, jk) {
        return this.hintHighlighting(kk, Rk, "difficulty", {
          name: this.translate(Fk[jk]),
          colour: Hk[jk],
          icon: null
        })
      }
      hintHighlighting(kk, Rk, jk, rk) {
        let {
          name: Yk,
          colour: Qk,
          icon: wk
        } = rk;
        const Tk = this.translate(kk, {
          ...Rk,
          [jk]: "\x01"
        }).split("\x01");
        return {
          text: this.translate(kk, {
            ...Rk,
            [jk]: Yk
          }),
          highlight: 2 === Tk.length ? {
            before: Tk[0],
            name: Yk,
            after: Tk[1],
            colour: Qk,
            icon: wk
          } : null
        }
      }
      isEnabled() {
        return null !== this.authoritative
      }
      buildSnapshot() {
        var kk, Rk, jk;
        const rk = null !== (kk = null === (Rk = this.authoritative) || void 0 === Rk ? void 0 : Rk.dungeons) && void 0 !== kk ? kk : [];
        var Yk, Qk;
        rk.some((kk => kk.id === this.selected)) || (this.selected = null !== (Yk = null === (Qk = rk[0]) || void 0 === Qk ? void 0 : Qk.id) && void 0 !== Yk ? Yk : null);
        const wk = rk.map((kk => this.entry(kk)));
        return {
          enabled: this.isEnabled(),
          open: this.open,
          dungeons: wk,
          detail: null !== (jk = wk.find((kk => kk.selected))) && void 0 !== jk ? jk : null,
          picker: null === this.pickerDungeonId ? null : this.picker()
        }
      }
    }
    const kj = ["mining", "farming", "foraging", "fishing", "combat"],
      Rj = [25, 50, 100, 200, 400, 750, 1250, 2e3, 3e3],
      jj = [20, 40, 80, 150, 300, 500, 800, 1200, 2e3];

    function rj() {
      for (var kk = arguments.length, Rk = new Array(kk), jk = 0; jk < kk; jk++) Rk[jk] = arguments[jk];
      return Rk.map(((kk, Rk) => ({
        amount: kk,
        coins: Rj[Rk],
        xp: jj[Rk]
      })))
    }
    const Yj = rj(100, 250, 500, 1e3, 2500, 5e3, 1e4, 25e3, 5e4),
      Qj = rj(50, 100, 250, 1e3, 2500, 5e3, 1e4, 25e3),
      wj = rj(50, 100, 250, 500, 1e3, 2500, 5e3),
      Tj = rj(25, 50, 100, 250, 500, 1e3),
      cj = rj(10, 25, 50, 100, 250, 500, 1e3),
      yj = rj(1, 5, 10, 25, 50);

    function Uj(kk, Rk) {
      return {
        id: kk,
        category: "fishing",
        item: Rk,
        drops: [Rk],
        tiers: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : cj
      }
    }
    const Aj = [{
        id: "coal",
        category: "mining",
        item: "Coal",
        blocks: {
          "Coal Ore": 1,
          "Pure Coal Ore": 9,
          "Block of Coal": 3
        },
        tiers: Qj
      }, {
        id: "iron",
        category: "mining",
        item: "Raw Iron",
        blocks: {
          "Iron Ore": 1,
          "Pure Iron Ore": 9
        },
        tiers: wj
      }, {
        id: "gold",
        category: "mining",
        item: "Raw Gold",
        blocks: {
          "Gold Ore": 1,
          "Pure Gold Ore": 9
        },
        tiers: wj
      }, {
        id: "diamond",
        category: "mining",
        item: "Diamond",
        blocks: {
          "Diamond Ore": 1,
          "Pure Diamond Ore": 9
        },
        tiers: Tj
      }, {
        id: "moonstone",
        category: "mining",
        item: "Moonstone",
        blocks: {
          "Moonstone Ore": 1,
          "Pure Moonstone Ore": 9
        },
        tiers: Tj
      }, {
        id: "stone",
        category: "mining",
        item: "Stone",
        blocks: {
          Stone: 1
        },
        tiers: Qj
      }, {
        id: "wheat",
        category: "farming",
        item: "Wheat",
        blocks: {
          "Wheat|FreshlyGrown": 1
        },
        tiers: Yj
      }, {
        id: "carrot",
        category: "farming",
        item: "Carrot",
        blocks: {
          "Carrot Plant|FreshlyGrown": 1
        },
        tiers: Yj
      }, {
        id: "potato",
        category: "farming",
        item: "Raw Potato",
        blocks: {
          "Potato Plant|FreshlyGrown": 1
        },
        tiers: Yj
      }, {
        id: "beetroot",
        category: "farming",
        item: "Beetroot",
        blocks: {
          "Beetroot Plant|FreshlyGrown": 1
        },
        tiers: wj
      }, {
        id: "melon",
        category: "farming",
        item: "Melon",
        blocks: {
          Melon: 1
        },
        tiers: Qj
      }, {
        id: "watermelon",
        category: "farming",
        item: "Watermelon",
        blocks: {
          Watermelon: 1
        },
        tiers: Qj
      }, {
        id: "maple_log",
        category: "foraging",
        item: "Maple Log",
        blocks: {
          "Maple Log": 1
        },
        tiers: Qj
      }, {
        id: "pear_log",
        category: "foraging",
        item: "Pear Log",
        blocks: {
          "Pear Log": 1
        },
        tiers: wj
      }, {
        id: "palm_log",
        category: "foraging",
        item: "Palm Log",
        blocks: {
          "Palm Log": 1
        },
        tiers: wj
      }, Uj("wheatfish", "Wheatfish"), Uj("darter", "Darter"), Uj("sunset_minnow", "Sunset Minnow"), Uj("root_flounder", "Root Flounder"), Uj("greenfin_loach", "Greenfin Loach"), Uj("red_strongfish", "Red Strongfish"), Uj("green_strongfish", "Green Strongfish"), Uj("boomerang_fish", "Boomerang Fish"), Uj("seahorse", "Seahorse"), Uj("spined_stickleback", "Spined Stickleback"), Uj("moon_strongfish", "Moon Strongfish"), Uj("boulder_bass", "Boulder Bass"), Uj("grass_snapper", "Grass Snapper"), Uj("crystal_wheatfish", "Crystalized Wheatfish", yj), Uj("moonstone_pupfish", "Moonstone Pupfish", yj), Uj("reedglass_minnow", "Reedglass Minnow"), Uj("mangrove_herring", "Mangrove Herring"), Uj("mudline_perch", "Mudline Perch"), Uj("coastal_mullet", "Coastal Mullet"), Uj("reef_sardine", "Reef Sardine"), Uj("root_perch", "Root Perch"), Uj("driftwood_catfish", "Driftwood Catfish"), Uj("aether_minnow", "Aether Minnow"), Uj("needlefish", "Tri-Pointed Needlefish"), Uj("threadfin_bream", "Threadfin Bream"), Uj("mudbelly_tilapia", "Mudbelly Tilapia"), Uj("rotslab_eel", "Rotslab Eel"), Uj("polarflash_electron", "Polarflash Electron"), Uj("mireback_carp", "Mireback Carp"), Uj("blackwater_bream", "Blackwater Bream"), Uj("stone_grouper", "Stone Grouper"), Uj("shadeback_ray", "Shadeback Ray"), Uj("glacial_silverfish", "Glacial Silverfish"), Uj("hatchetfish", "Hatchetfish"), Uj("moonlit_boomerang", "Moonlit Boomerang Fish"), Uj("murkborne_ray", "Murkborne Ray"), Uj("bamboo_catfish", "Bamboo Catfish"), Uj("mossback_arapaima", "Mossback Arapaima"), Uj("murk_stingray", "Murk Stingray"), Uj("channel_sawfish", "Channel Sawfish"), Uj("boned_sturgeon", "Boned Sturgeon"), Uj("oarfish", "Oarfish"), Uj("snakehead", "Snakehead", yj), Uj("eldertide_leviathan", "Eldertide Leviathan", yj), Uj("pithead", "Pithead"), Uj("electric_eel", "Electric Eel"), Uj("shadow_darter", "Shadow Darter"), Uj("abyss_carp", "Abyss Carp"), Uj("nomai_moray", "Nomai Moray"), Uj("silver_dragonfish", "Silver Dragonfish"), Uj("giant_moray", "Giant Moray"), Uj("coelacanth", "Coelacanth", yj), Uj("frost_herring", "Frost Herring"), Uj("permafrost_halibut", "Permafrost Halibut"), Uj("glacial_lanternfish", "Glacial Lanternfish"), Uj("frozen_grenadier", "Frozen Grenadier"), Uj("blackfin_icefish", "Blackfin Icefish"), Uj("moonfish", "Moonfish"), Uj("alpha_strongfish", "Alpha Moon Strongfish"), Uj("deep_lanternfish", "Deepwater Lanternfish", yj), Uj("pearlescent_moonfish", "Pearlescent Moonfish", yj), {
        id: "rotten_flesh",
        category: "combat",
        item: "Rotten Flesh",
        drops: ["Rotten Flesh"],
        tiers: Qj
      }, {
        id: "rotten_brain",
        category: "combat",
        item: "Rotten Brain",
        drops: ["Rotten Brain"],
        tiers: Tj
      }, {
        id: "iron_fragment",
        category: "combat",
        item: "Iron Fragment",
        drops: ["Iron Fragment"],
        tiers: Tj
      }],
      Cj = (new Map(Aj.map((kk => [kk.id, kk]))), new Map),
      Ej = new Map;
    for (const JT of Aj) {
      for (const [kk, Rk] of Object.entries(null !== (Gj = JT.blocks) && void 0 !== Gj ? Gj : {})) {
        var Gj;
        Cj.set(kk, {
          collection: JT,
          amount: Rk
        })
      }
      for (const kk of null !== (Lj = JT.drops) && void 0 !== Lj ? Lj : []) {
        var Lj;
        Ej.set(kk, JT)
      }
    }

    function Dj(kk, Rk) {
      let jk = 0;
      for (; jk < kk.tiers.length && Rk >= kk.tiers[jk].amount;) jk++;
      return jk
    }
    const bj = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX"];

    function Bj(kk) {
      return bj[kk - 1]
    }
    const Ij = "skyblockCollectionsView";
    class dj extends yk {
      constructor(kk, Rk) {
        let jk = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "en-GB",
          rk = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : kk => kk;
        super(kk, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {}, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {}), this.translate = Rk, this.locale = jk, this.itemName = rk, this.counts = null, this.category = "mining", this.selected = Aj[0].id, this.snapshot = {
          enabled: !1,
          open: !1,
          categories: [],
          collections: [],
          detail: null,
          tiersUnlocked: ""
        }, this.selectCategory = kk => {
          this.category = kk, this.selected = this.inCategory(kk)[0].id, this.emit()
        }, this.select = kk => {
          this.selected = kk, this.emit()
        }
      }
      setTranslator(kk, Rk, jk) {
        this.translate = kk, this.locale = Rk, this.itemName = jk, this.emit()
      }
      xA(kk) {
        if (!this.dE)
          if ("collOpen" !== kk.kind) {
            (kk.collFull || null === this.counts) && (this.counts = new Map);
            for (const [Rk, jk] of kk.collCounts) this.counts.set(Rk, jk);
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
        var kk;
        if (null === this.counts) return {
          enabled: !1,
          open: this.open,
          categories: [],
          collections: [],
          detail: null,
          tiersUnlocked: ""
        };
        const Rk = this.inCategory(this.category).map((kk => this.collectionView(kk))),
          jk = Aj.reduce(((kk, Rk) => kk + this.tierOf(Rk)), 0);
        return {
          enabled: !0,
          open: this.open,
          categories: kj.map((kk => this.categoryView(kk))),
          collections: Rk,
          detail: null !== (kk = Rk.find((kk => kk.selected))) && void 0 !== kk ? kk : null,
          tiersUnlocked: this.translate("skyblockGame:collectionTiersUnlocked", {
            count: this.number(jk)
          })
        }
      }
      categoryView(kk) {
        const Rk = this.inCategory(kk),
          jk = Rk.reduce(((kk, Rk) => kk + this.tierOf(Rk)), 0),
          rk = Rk.reduce(((kk, Rk) => kk + Rk.tiers.length), 0);
        return {
          id: kk,
          label: this.translate(`skyblockGame:${kk}`),
          icon: IR[kk],
          tiers: this.translate("skyblockGame:collectionProgress", {
            current: this.number(jk),
            target: this.number(rk)
          }),
          selected: kk === this.category
        }
      }
      collectionView(kk) {
        var Rk, jk;
        const rk = null !== (Rk = this.counts.get(kk.id)) && void 0 !== Rk ? Rk : 0,
          Yk = Dj(kk, rk),
          Qk = null !== (jk = kk.tiers[Yk]) && void 0 !== jk ? jk : null,
          wk = 0 === Yk ? 0 : kk.tiers[Yk - 1].amount;
        return {
          id: kk.id,
          name: this.itemName(kk.item),
          icon: kk.item,
          selected: kk.id === this.selected,
          locked: 0 === rk,
          count: this.translate("skyblockGame:collectionCount", {
            count: this.number(rk)
          }),
          tier: 0 === Yk ? this.translate("skyblockGame:collectionNoTier") : this.tierLabel(Yk),
          percent: null === Qk ? 100 : Math.min(100, (rk - wk) / (Qk.amount - wk) * 100),
          progress: null === Qk ? this.translate("skyblockGame:max") : this.translate("skyblockGame:collectionProgress", {
            current: this.number(rk),
            target: this.number(Qk.amount)
          }),
          nextReward: null === Qk ? null : this.reward(kk, Qk.coins, Qk.xp)
        }
      }
      reward(kk, Rk, jk) {
        return this.translate("skyblockGame:collectionReward", {
          coins: this.number(Rk),
          xp: this.number(jk),
          skill: this.translate(`skyblockGame:${kk.category}`)
        })
      }
      tierLabel(kk) {
        return this.translate("skyblockGame:collectionTier", {
          tier: Bj(kk)
        })
      }
      tierOf(kk) {
        var Rk;
        return Dj(kk, null !== (Rk = this.counts.get(kk.id)) && void 0 !== Rk ? Rk : 0)
      }
      inCategory(kk) {
        return Aj.filter((Rk => Rk.category === kk))
      }
      number(kk) {
        return kk.toLocaleString(this.locale)
      }
    }
    const lj = "skyblockPortalTransitView",
      Sj = "skyblockPortalArrival";
    class qj {
      constructor(kk, Rk) {
        let jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now;
        this.EA = kk, this.storage = Rk, this.now = jk, this.view = null, this.token = 0, this.hideTimer = null
      }
      getSnapshot() {
        return this.view
      }
      xA(kk) {
        const Rk = {
          zoneNameKey: kk.transitZoneNameKey,
          variation: kk.transitZoneVariation,
          colour: kk.transitColour,
          departedAt: this.now()
        };
        this.storage.setItem(Sj, Rk), this.show("departure", Rk.zoneNameKey, Rk.colour, kk.transitDurationMs, kk.transitDurationMs + 1500, (() => {
          this.storage.removeItem(Sj)
        }))
      }
      resumeArrival(kk) {
        const Rk = this.storage.getItem(Sj);
        this.storage.removeItem(Sj), null === Rk || Rk.variation !== kk || this.now() - Rk.departedAt > 3e4 || this.show("arrival", Rk.zoneNameKey, Rk.colour, 3200, 2e4)
      }
      finishArrival(kk) {
        var Rk;
        "arrival" === (null === (Rk = this.view) || void 0 === Rk ? void 0 : Rk.phase) && this.view.token === kk && (this.clearTimer(), this.view = null, this.EA(null))
      }
      dispose() {
        this.clearTimer()
      }
      show(kk, Rk, jk, rk, Yk, Qk) {
        this.clearTimer(), this.view = {
          token: ++this.token,
          phase: kk,
          zoneNameKey: Rk,
          colour: jk,
          durationMs: rk
        }, this.EA(this.view), this.hideTimer = setTimeout((() => {
          this.hideTimer = null, this.view = null, this.EA(null), null === Qk || void 0 === Qk || Qk()
        }), Yk)
      }
      clearTimer() {
        null !== this.hideTimer && (clearTimeout(this.hideTimer), this.hideTimer = null)
      }
    }
    const nj = "skyblockDailyRewardView",
      Kj = "skyblockDailyRewardCoin";
    class aj {
      constructor(kk, Rk, jk, rk) {
        let Yk = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {},
          Qk = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => {},
          wk = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : () => {},
          Tk = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : () => {},
          ck = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : performance.now.bind(performance);
        this.EA = kk, this.isBusy = Rk, this.holdQuestPopups = jk, this.onHeldCoinsChanged = rk, this.onCoinLanded = Yk, this.onStarted = Qk, this.onFinished = wk, this.onItemLanded = Tk, this.now = ck, this.held = [], this.queue = [], this.playing = null, this.token = 0
      }
      getSnapshot() {
        var kk, Rk;
        return null !== (kk = null === (Rk = this.playing) || void 0 === Rk ? void 0 : Rk.view) && void 0 !== kk ? kk : null
      }
      getHeldCoins() {
        var kk, Rk;
        let jk = 0;
        for (const rk of this.held) jk += rk.coins;
        return jk - (null !== (kk = null === (Rk = this.playing) || void 0 === Rk ? void 0 : Rk.released) && void 0 !== kk ? kk : 0)
      }
      xA(kk) {
        "dailyRewardClaimed" !== kk.kind ? (this.queue.push(kk), this.vA()) : this.held.push({
          coins: kk.dailyRewardCoins,
          receivedAt: this.now()
        })
      }
      vA() {
        const kk = this.now();
        if (null === this.playing) return this.releaseUnshown(kk), void this.startNext(kk);
        const Rk = this.playing,
          jk = kk - Rk.startedAt,
          rk = Rk.view.flyingCoins,
          Yk = function(kk, Rk) {
            let jk = 0;
            for (; jk < Rk && zj(jk, Rk) <= kk;) jk++;
            return jk
          }(jk, rk);
        if (Yk !== Rk.landed) {
          for (let kk = Yk - Rk.landed > 2 ? Yk - 1 : Rk.landed; kk < Yk; kk++) this.onCoinLanded(kk, rk);
          Rk.landed = Yk, Rk.released = Math.round(Rk.view.coins * Yk / rk), this.onHeldCoinsChanged()
        }
        for (; Rk.itemsLanded < Rk.view.items.length && 2e3 + 160 * Rk.itemsLanded + 630 <= jk;) this.onItemLanded(Rk.itemsLanded), Rk.itemsLanded++;
        jk >= Rk.view.durationMs && (this.finish(), this.startNext(kk))
      }
      dispose() {
        null !== this.playing && this.holdQuestPopups(!1), this.playing = null, this.queue = [], this.held = [], this.EA(null)
      }
      startNext(kk) {
        if (0 === this.queue.length || this.isBusy()) return;
        const Rk = this.queue.shift();
        this.token++;
        const jk = {
          token: this.token,
          day: Rk.dailyRewardDay,
          coins: Rk.dailyRewardCoins,
          items: Rk.dailyRewardItems,
          durationMs: 5e3,
          flyingCoins: Rk.dailyRewardDay === ak ? 24 : 14
        };
        this.playing = {
          view: jk,
          startedAt: kk,
          landed: 0,
          released: 0,
          itemsLanded: 0
        }, this.holdQuestPopups(!0), this.EA(jk), this.onStarted(jk)
      }
      finish() {
        this.held.shift(), this.playing = null, this.holdQuestPopups(!1), this.EA(null), this.onHeldCoinsChanged(), this.onFinished()
      }
      releaseUnshown(kk) {
        if (this.queue.length > 0 || 0 === this.held.length) return;
        const Rk = this.held.length;
        this.held = this.held.filter((Rk => kk - Rk.receivedAt < 6e4)), this.held.length !== Rk && this.onHeldCoinsChanged()
      }
    }

    function pj(kk, Rk) {
      return 450 + 715 * kk / (Rk - 1)
    }

    function zj(kk, Rk) {
      return pj(kk, Rk) + 650
    }
    const Fj = "skyblockMailboxView";
    class Hj {
      constructor(kk, Rk) {
        let jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {},
          rk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : performance.now.bind(performance);
        this.EA = kk, this.isBusy = Rk, this.onStarted = jk, this.now = rk, this.waiting = [], this.playing = null, this.token = 0, this.itemName = kk => kk
      }
      getSnapshot() {
        var kk, Rk;
        return null !== (kk = null === (Rk = this.playing) || void 0 === Rk ? void 0 : Rk.view) && void 0 !== kk ? kk : null
      }
      setItemName(kk) {
        this.itemName = kk
      }
      xA(kk) {
        this.waiting.push(...kk.mailLetters), this.vA()
      }
      vA() {
        const kk = this.now();
        null !== this.playing && kk - this.playing.startedAt >= this.playing.view.durationMs && (this.playing = null, this.EA(null)), null === this.playing && this.waiting.length > 0 && !this.isBusy() && this.start(kk)
      }
      dispose() {
        this.playing = null, this.waiting = [], this.EA(null)
      }
      start(kk) {
        const Rk = this.waiting.slice(0, 3);
        this.token++;
        const jk = {
          token: this.token,
          letters: Rk.map((kk => this.toView(kk))),
          more: this.waiting.length - Rk.length,
          durationMs: 4500 + 700 * Rk.length
        };
        this.waiting = [], this.playing = {
          view: jk,
          startedAt: kk
        }, this.EA(jk), this.onStarted(jk)
      }
      toView(kk) {
        return {
          coins: kk.mailCoins,
          items: kk.mailItems.map((kk => {
            var Rk;
            return {
              itemName: kk.mailItemName,
              amount: kk.mailItemAmount,
              label: null !== (Rk = kk.mailItemLabel) && void 0 !== Rk ? Rk : this.itemName(kk.mailItemName)
            }
          })),
          reasonKey: kk.mailReasonKey,
          reasonParams: kk.mailReasonParams
        }
      }
    }
    const Zj = "skyblockQuestGraphView",
      oj = "skyblockDevQuestJump";

    function tj(kk) {
      if (0 === kk.length) return "";
      const Rk = [`M ${kk[0].x} ${kk[0].y}`];
      for (let rk = 1; rk < kk.length - 1; rk++) {
        const jk = kk[rk + 1];
        Rk.push(`Q ${kk[rk].x} ${kk[rk].y} ${(kk[rk].x+jk.x)/2} ${(kk[rk].y+jk.y)/2}`)
      }
      const jk = kk[kk.length - 1];
      return Rk.push(`L ${jk.x} ${jk.y}`), Rk.join(" ")
    }

    function Xj(kk, Rk) {
      return kk < Rk ? `${kk}|${Rk}` : `${Rk}|${kk}`
    }
    class xj extends yk {
      constructor(kk, Rk) {
        let jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {},
          rk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {},
          Yk = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {},
          Qk = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => {},
          wk = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : {
            getItem: () => null,
            setItem: () => {},
            removeItem: () => {}
          },
          Tk = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : Date.now;
        super(kk, jk, rk), this.translate = Rk, this.requestJump = Yk, this.requestArrive = Qk, this.storage = wk, this.now = Tk, this.layout = null, this.hoveredId = null, this.graphCount = 0, this.snapshot = {
          enabled: !1,
          open: !1,
          width: 0,
          height: 0,
          nodes: [],
          edges: [],
          planning: !1
        }, this.hover = kk => {
          kk !== this.hoveredId && (this.hoveredId = kk, this.emit())
        }, this.jump = kk => {
          this.close(), this.requestJump(kk)
        }
      }
      xA(kk) {
        if (!this.dE)
          if ("graph" !== kk.kind) {
            if ("jumping" === kk.kind) {
              const Rk = {
                questId: kk.graphQuestId,
                variation: kk.graphVariation,
                completes: kk.graphCompletesOnArrival,
                departedAt: this.now()
              };
              this.storage.setItem(oj, Rk)
            }
          } else {
            const Rk = ++this.graphCount;
            jk.e(166).then((() => jk(9458))).then((jk => {
              let {
                default: rk
              } = jk;
              this.dE || Rk !== this.graphCount || (this.layout = function(kk, Rk, jk) {
                var rk, Yk;
                const Qk = new kk.graphlib.Graph;
                Qk.setGraph({
                  rankdir: "LR",
                  ranksep: 70,
                  nodesep: 14,
                  marginx: 24,
                  marginy: 24
                }), Qk.setDefaultEdgeLabel((() => ({})));
                const wk = new Set;
                for (const Uk of Rk) wk.add(Uk.graphQuestId), Qk.setNode(Uk.graphQuestId, {
                  width: 190,
                  height: 52
                });
                const Tk = jk.filter((kk => wk.has(kk.graphFromId) && wk.has(kk.graphToId) && kk.graphFromId !== kk.graphToId)),
                  ck = new Map;
                for (const Uk of [...Tk].sort(((kk, Rk) => Number("awaits" === kk.graphEdgeKind) - Number("awaits" === Rk.graphEdgeKind)))) {
                  const kk = Xj(Uk.graphFromId, Uk.graphToId);
                  ck.has(kk) || (ck.set(kk, Uk), Qk.setEdge(Uk.graphFromId, Uk.graphToId))
                }
                kk.layout(Qk);
                const yk = Qk.graph();
                return {
                  width: Math.ceil(null !== (rk = yk.width) && void 0 !== rk ? rk : 0),
                  height: Math.ceil(null !== (Yk = yk.height) && void 0 !== Yk ? Yk : 0),
                  nodes: Rk.map((kk => {
                    var Rk, jk;
                    const rk = Qk.node(kk.graphQuestId);
                    return {
                      node: kk,
                      left: (null !== (Rk = rk.x) && void 0 !== Rk ? Rk : 0) - 95,
                      top: (null !== (jk = rk.y) && void 0 !== jk ? jk : 0) - 26
                    }
                  })),
                  edges: Tk.map((kk => {
                    var Rk;
                    const jk = ck.get(Xj(kk.graphFromId, kk.graphToId)),
                      rk = null !== (Rk = Qk.edge(jk.graphFromId, jk.graphToId).points) && void 0 !== Rk ? Rk : [];
                    return {
                      edge: kk,
                      key: `${kk.graphFromId}|${kk.graphToId}|${kk.graphEdgeKind}`,
                      path: tj(jk.graphFromId === kk.graphFromId ? rk : [...rk].reverse())
                    }
                  })),
                  plans: new Map(Rk.map((kk => [kk.graphQuestId, new Set([kk.graphQuestId, ...kk.graphPlanIds])])))
                }
              }(rk, kk.graphNodes, kk.graphEdges), this.show())
            })).catch((kk => {
              console.error("The quest graph could not be laid out", kk)
            }))
          }
      }
      resumeJump(kk) {
        const Rk = this.storage.getItem(oj);
        this.storage.removeItem(oj), null === Rk || Rk.variation !== kk || this.now() - Rk.departedAt > 6e4 || this.requestArrive(Rk.questId, Rk.completes)
      }
      setTranslator(kk) {
        this.translate = kk, this.emit()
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
        var kk, Rk;
        return null !== (kk = null === this.hoveredId || null === (Rk = this.layout) || void 0 === Rk ? void 0 : Rk.plans.get(this.hoveredId)) && void 0 !== kk ? kk : new Set
      }
      buildSnapshot() {
        const kk = this.layout;
        if (null === kk) return {
          enabled: !1,
          open: this.open,
          width: 0,
          height: 0,
          nodes: [],
          edges: [],
          planning: !1
        };
        const Rk = this.getPlan();
        return {
          enabled: !0,
          open: this.open,
          width: kk.width,
          height: kk.height,
          nodes: kk.nodes.map((kk => {
            let {
              node: jk,
              left: rk,
              top: Yk
            } = kk;
            return {
              id: jk.graphQuestId,
              name: this.translate(jk.graphNameKey),
              detail: null === jk.graphGiverName ? jk.graphZoneId : `${jk.graphGiverName} \xb7 ${jk.graphZoneId}`,
              state: jk.graphState,
              left: rk,
              top: Yk,
              inPlan: Rk.has(jk.graphQuestId),
              hovered: jk.graphQuestId === this.hoveredId
            }
          })),
          edges: kk.edges.map((kk => {
            let {
              edge: jk,
              key: rk,
              path: Yk
            } = kk;
            return {
              key: rk,
              kind: jk.graphEdgeKind,
              path: Yk,
              inPlan: Rk.has(jk.graphFromId) && Rk.has(jk.graphToId)
            }
          })),
          planning: Rk.size > 0
        }
      }
    }
    var Jj = jk(9830);
    const Nj = 250,
      vj = 2150,
      fj = -2.8,
      ij = 2.2,
      Vj = -27,
      sj = {
        zeta: .34,
        period: .7,
        lead: .1,
        rush: .04
      },
      uj = {
        zeta: .45,
        period: .55,
        delay: .12,
        to: 1.25
      },
      Pj = Math.round(50 + 1e3 * (uj.delay + uj.period / 2)),
      mj = "\u16a0\u16a2\u16a6\u16a8\u16b1\u16b2\u16b7\u16b9\u16ba\u16be\u16c1\u16c3\u16c7\u16c8\u16c9\u16ca\u16cf\u16d2\u16d6\u16d7\u16da\u16dc\u16de\u16df",
      hj = Array.from({
        length: 26
      }, ((kk, Rk) => {
        const jk = 2.39996 * Rk,
          rk = .5 + .618034 * Rk % 1 * .23,
          Yk = Rk % 3 !== 2;
        return {
          rune: Yk ? mj[7 * Rk % 24] : "",
          style: {
            "--from-x": `calc(var(--sword-size) * ${(Math.cos(jk)*rk).toFixed(3)})`,
            "--from-y": `calc(var(--sword-size) * ${(Math.sin(jk)*rk).toFixed(3)})`,
            "--spin": 40 * (Rk % 5 - 2) + "deg",
            "--size": (Yk ? 1 + Rk % 4 * .2 : .3 + Rk % 2 * .15) + "rem",
            "--duration": `${(1.8+7*Rk%5*.35).toFixed(2)}s`,
            "--delay": `${(-.83*Rk%3).toFixed(2)}s`
          }
        }
      }));

    function gj(kk, Rk) {
      return Array.from({
        length: 30 + 3 * kk + (Rk ? 10 : 0)
      }, ((kk, Rk) => {
        const jk = Rk < 4,
          rk = jk ? "#fff" : Math.random() < .25 ? "#ff922b" : "#ffe08a",
          Yk = jk ? 7 + 3 * Math.random() : 3.5 + 5 * Math.random(),
          Qk = jk ? 2.2 : .6 + Math.random(),
          wk = jk ? .3 : Math.random() < .5 ? .16 : .24,
          Tk = jk ? 600 + 100 * Math.random() : 280 + 280 * Math.random();
        return {
          "--c": rk,
          "--angle": `${Math.round(220*(Math.random()-.5)+15)}deg`,
          "--distance": `${Yk.toFixed(2)}rem`,
          "--length": `${Qk.toFixed(2)}rem`,
          "--width": `${wk}rem`,
          "--duration": `${Math.round(Tk)}ms`,
          "--delay": `${Math.round(40*Math.random())}ms`,
          "--fall": `${(1+Math.random()).toFixed(2)}rem`
        }
      }))
    }

    function ej(kk) {
      let {
        zeta: Rk,
        period: jk
      } = kk;
      const rk = 2 * Math.PI / jk;
      return {
        w: rk,
        decay: Rk * rk / Math.sqrt(1 - Rk * Rk)
      }
    }
    let Wj = !1;

    function Oj() {
      if (Wj) return;
      Wj = !0;
      const kk = document.createElement("style");
      kk.textContent = function() {
        const kk = ej(sj),
          Rk = ej(uj),
          jk = Rk => Math.exp(-kk.decay * Rk) * Math.sin(kk.w * Rk),
          rk = jk(Math.atan(kk.w / kk.decay) / kk.w),
          Yk = .25,
          Qk = 2.15,
          wk = Math.round(215),
          Tk = [];
        for (let ck = 0; ck <= wk; ck++) {
          const kk = ck / wk * Qk;
          let yk = Math.sin(Math.min(kk, Yk) / Yk * Math.PI / 2) ** 2,
            Uk = 0,
            Ak = 1,
            Ck = 1 - .2 * yk,
            Ek = 1;
          if (kk >= Yk) {
            const wk = kk - Yk,
              Tk = Math.max(0, wk - .05);
            yk = Math.exp(-Tk / .05), Uk = jk(Tk + sj.lead * (1 - Math.exp(-Tk / sj.rush))) / rk;
            const ck = Tk - uj.delay,
              Gk = ck <= 0 ? 0 : 1 - Math.exp(-Rk.decay * ck) * (Math.cos(Rk.w * ck) + Rk.decay / Rk.w * Math.sin(Rk.w * ck)),
              Lk = Math.max(0, (kk - 1.77) / (Qk - 1.77));
            Ak = (1 + (uj.to - 1) * Gk) * (1 + .08 * Lk), Ck = 1.1 + 1.5 * Math.exp(-wk / .07) + .3 * Math.exp(-(((1e3 * wk - Pj) / 100) ** 2)) + .8 * Lk, Ek = 1 - Lk ** 1.5
          }
          const Gk = .15 * yk + fj * Uk,
            Lk = -.1 * yk + ij * Uk,
            Dk = 3 * yk + Vj * Uk;
          Tk.push(`${(ck/wk*100).toFixed(3)}% { opacity: ${Ek.toFixed(3)}; transform: translate(${Gk.toFixed(3)}rem, ${Lk.toFixed(3)}rem) rotate(${Dk.toFixed(2)}deg) scale(${Ak.toFixed(3)}); filter: brightness(${Ck.toFixed(2)}) drop-shadow(0 0 0.8rem color-mix(in srgb, var(--tier) 55%, transparent)); }`)
        }
        return `@keyframes SkyblockForgeSwordBurst { ${Tk.join(" ")} }`
      }(), document.head.append(kk)
    }
    const Mj = "skyblockForgeView",
      kr = {
        Blade: "skyblockGame:forgeSlotBlade",
        Guard: "skyblockGame:forgeSlotGuard",
        Handle: "skyblockGame:forgeSlotHandle"
      };
    class Rr extends yk {
      constructor(kk, Rk, jk, Yk, Qk) {
        super(kk, jk, Yk), this.translate = Rk, this.requestForge = Qk, this.snapshot = void 0, this.owned = {}, this.coal = 0, this.received = !1, this.awaitingReply = !1, this.replyTimeout = null, this.status = null, this.forging = null, this.forgeId = 0, this.arriving = null, this.selected = {
          Blade: null,
          Guard: null,
          Handle: null
        }, this.onForgeStarted = null, this.onPartSelected = null, this.onOpened = null, this.select = (kk, Rk) => {
          var jk, rk;
          null !== this.forging || (null !== (jk = this.owned[(0, Jj.j)(Rk, kk)]) && void 0 !== jk ? jk : 0) <= 0 || (this.selected[kk] = this.selected[kk] === Rk ? null : Rk, this.status = null, null === (rk = this.onPartSelected) || void 0 === rk || rk.call(this), this.emit())
        }, this.forge = kk => {
          var Rk, jk;
          const Yk = this.selectedParts();
          if (null === Yk || this.awaitingReply || null !== this.forging || !this.open) return;
          const Qk = (0, Jj.i)(Yk);
          if (null === Qk || Qk.coalCost > this.coal) return;
          const wk = this.preview(Qk),
            Tk = null !== (Rk = null === (jk = this.onForgeStarted) || void 0 === jk ? void 0 : jk.call(this, wk.tier, wk.named, kk)) && void 0 !== Rk ? Rk : () => {};
          if (this.dropArrival(), kk) {
            const kk = {
              id: ++this.forgeId,
              preview: wk,
              timers: [],
              stopSounds: Tk,
              landed: !1,
              reply: null
            };
            kk.timers.push(setTimeout((() => {
              kk.landed = !0, null !== kk.reply && (this.apply(kk.reply), kk.reply = null, this.emit())
            }), Nj), setTimeout((() => {
              this.finishForge(kk)
            }), vj)), this.forging = kk
          }
          this.awaitingReply = !0, this.replyTimeout = setTimeout((() => {
            this.replyTimeout = null, this.awaitingReply = !1, this.emit()
          }), rk.d), this.emit(), this.requestForge(Yk)
        }, this.snapshot = this.buildSnapshot()
      }
      xA(kk) {
        var Rk;
        if (this.received = !0, this.awaitingReply = !1, this.clearReplyTimeout(), "open" === kk.forgeMessageKind) return this.dropForge(), this.apply(kk), this.status = null, this.show(), void(null === (Rk = this.onOpened) || void 0 === Rk || Rk.call(this));
        const jk = this.forging;
        if (null !== jk && null !== kk.forgeRefusalKey) this.dropForge();
        else if (null !== jk && !jk.landed) return void(jk.reply = kk);
        this.apply(kk), this.emit()
      }
      apply(kk) {
        if (this.owned = kk.forgeOwnedParts, this.coal = kk.forgeCoalOwned, this.keepSelectionOwned("open" === kk.forgeMessageKind), null !== kk.forgeForgedSwordId) {
          var Rk;
          const jk = (0, Jj.i)(kk.forgeForgedSwordId);
          this.status = {
            tone: "forged",
            key: "skyblockGame:forgeForged",
            params: {
              sword: null !== (Rk = null === jk || void 0 === jk ? void 0 : jk.displayName) && void 0 !== Rk ? Rk : ""
            }
          }
        } else null !== kk.forgeRefusalKey && (this.status = {
          tone: "refused",
          key: kk.forgeRefusalKey,
          params: {}
        })
      }
      setTranslator(kk) {
        this.translate = kk, this.emit()
      }
      isEnabled() {
        return this.received
      }
      onClosed() {
        this.dropForge(), this.dropArrival(), this.status = null, this.awaitingReply = !1, this.clearReplyTimeout()
      }
      finishForge(kk) {
        var Rk;
        this.forging = null;
        const jk = this.selectedParts(),
          rk = setTimeout((() => {
            this.arriving = null, this.emit()
          }), 400);
        this.arriving = {
          id: kk.id,
          sameSword: null !== jk && (null === (Rk = (0, Jj.i)(jk)) || void 0 === Rk ? void 0 : Rk.displayName) === kk.preview.name,
          timer: rk
        }, this.emit()
      }
      dropForge() {
        const kk = this.forging;
        if (null !== kk) {
          this.forging = null;
          for (const Rk of kk.timers) clearTimeout(Rk);
          kk.stopSounds(), null !== kk.reply && this.apply(kk.reply)
        }
      }
      dropArrival() {
        null !== this.arriving && (clearTimeout(this.arriving.timer), this.arriving = null)
      }
      clearReplyTimeout() {
        null !== this.replyTimeout && (clearTimeout(this.replyTimeout), this.replyTimeout = null)
      }
      buildSnapshot() {
        var kk, Rk, jk;
        const rk = this.selectedParts(),
          Yk = null === rk ? null : (0, Jj.i)(rk),
          Qk = null !== (kk = null === (Rk = this.forging) || void 0 === Rk ? void 0 : Rk.preview) && void 0 !== kk ? kk : null === Yk ? null : this.preview(Yk);
        return {
          enabled: this.received,
          open: this.open,
          slots: Jj.h.map((kk => ({
            kind: kk,
            label: this.translate(kr[kk]),
            parts: this.partsFor(kk)
          }))),
          coalOwned: this.coal,
          preview: Qk,
          unformedSword: Jj.g[null !== (jk = this.selected.Blade) && void 0 !== jk ? jk : "Iron"].baseSword,
          anyParts: Object.values(this.owned).some((kk => kk > 0)),
          canForge: null !== Qk && !Qk.coalShort && !this.awaitingReply && null === this.forging,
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
      preview(kk) {
        return {
          name: kk.displayName,
          lore: kk.lore,
          baseSword: kk.baseSword,
          enchantmentTier: kk.enchantmentTier,
          tier: Number(kk.enchantmentTier.slice(-1)),
          named: kk.named,
          stats: this.stats(kk),
          effects: kk.effects,
          coalCost: kk.coalCost,
          coalShort: null === this.forging && kk.coalCost > this.coal
        }
      }
      partsFor(kk) {
        const Rk = [];
        for (const rk of Jj.f) {
          var jk;
          const Yk = (0, Jj.j)(rk, kk),
            Qk = null !== (jk = this.owned[Yk]) && void 0 !== jk ? jk : 0;
          Qk > 0 && Rk.push({
            material: rk,
            itemName: Yk,
            owned: Qk,
            selected: this.selected[kk] === rk,
            placeholder: !1
          })
        }
        if (0 === Rk.length) {
          const jk = Jj.f[0];
          Rk.push({
            material: jk,
            itemName: (0, Jj.j)(jk, kk),
            owned: 0,
            selected: !1,
            placeholder: !0
          })
        }
        return Rk
      }
      stats(kk) {
        const Rk = [{
          label: this.translate("skyblockGame:forgeStatPower"),
          value: `\xd7${kk.powerMultiplier.toFixed(2)}`,
          better: kk.powerMultiplier > 1
        }, {
          label: this.translate("skyblockGame:forgeStatDamage"),
          value: `\xd7${kk.damageMultiplier.toFixed(2)}`,
          better: kk.damageMultiplier > 1
        }, {
          label: this.translate("skyblockGame:forgeStatSpeed"),
          value: `\xd7${(1/kk.cooldownMultiplier).toFixed(2)}`,
          better: kk.cooldownMultiplier < 1
        }, {
          label: this.translate("skyblockGame:forgeStatKnockback"),
          value: `\xd7${kk.knockbackMultiplier.toFixed(2)}`,
          better: kk.knockbackMultiplier > 1
        }];
        return kk.reachBonus > 0 && Rk.push({
          label: this.translate("skyblockGame:forgeStatReach"),
          value: `+${kk.reachBonus.toFixed(1)}`,
          better: !0
        }), kk.damageReduction > 0 && Rk.push({
          label: this.translate("skyblockGame:forgeStatDefence"),
          value: `${Math.round(100*kk.damageReduction)}%`,
          better: !0
        }), Rk
      }
      selectedParts() {
        const {
          Blade: kk,
          Guard: Rk,
          Handle: jk
        } = this.selected;
        return null === kk || null === Rk || null === jk ? null : {
          blade: kk,
          guard: Rk,
          handle: jk
        }
      }
      keepSelectionOwned(kk) {
        for (const jk of Jj.h) {
          var Rk;
          const rk = this.selected[jk];
          if (null !== rk && (null !== (Rk = this.owned[(0, Jj.j)(rk, jk)]) && void 0 !== Rk ? Rk : 0) > 0) continue;
          if (!kk) {
            this.selected[jk] = null;
            continue
          }
          const Yk = [...Jj.f].reverse().find((kk => {
            var Rk;
            return (null !== (Rk = this.owned[(0, Jj.j)(kk, jk)]) && void 0 !== Rk ? Rk : 0) > 0
          }));
          this.selected[jk] = null !== Yk && void 0 !== Yk ? Yk : null
        }
      }
      dispose() {
        this.received = !1, this.dropForge(), this.dropArrival(), this.clearReplyTimeout(), super.dispose()
      }
    }
    const jr = "skyblockSmugglerView",
      rr = {
        "Red Firecracker Pebble": "skyblockGame:mortarStrike",
        "Purple Firecracker Pebble": "skyblockGame:interdimensionalStrike"
      };
    class Yr extends yk {
      constructor(kk, Rk, jk, Yk, Qk) {
        super(kk, jk, Yk), this.translate = Rk, this.requestBuy = Qk, this.snapshot = void 0, this.day = 0, this.deals = [], this.rivets = 0, this.crests = 0, this.soldOut = new Set, this.rotatesAtMs = 0, this.received = !1, this.awaitingReply = !1, this.replyTimeout = null, this.status = null, this.boughtSlot = null, this.boughtCount = 0, this.itemName = kk => kk, this.onBought = null, this.buy = kk => {
          const Rk = this.deals[kk];
          void 0 !== Rk && !this.awaitingReply && this.open && !this.soldOut.has(kk) && this.canAfford(Rk) && (this.awaitingReply = !0, this.replyTimeout = setTimeout((() => {
            this.replyTimeout = null, this.awaitingReply = !1, this.emit()
          }), rk.d), this.emit(), this.requestBuy(this.day, kk))
        }, this.snapshot = this.buildSnapshot()
      }
      xA(kk) {
        if (this.received = !0, this.day = kk.smugglerDay, this.deals = kk.smugglerDeals, this.rivets = kk.smugglerRivetsOwned, this.crests = kk.smugglerCrestsOwned, this.soldOut = new Set(kk.smugglerSoldOutSlots), this.rotatesAtMs = Date.now() + kk.smugglerRotatesInMs, this.awaitingReply = !1, this.clearReplyTimeout(), "open" === kk.smugglerMessageKind) return this.status = null, this.boughtSlot = null, void this.show();
        if (this.boughtSlot = kk.smugglerBoughtSlot, null !== kk.smugglerBoughtSlot) {
          var Rk, jk;
          const rk = this.deals[kk.smugglerBoughtSlot];
          this.status = {
            tone: "bought",
            key: "skyblockGame:smugglerBought",
            params: {
              item: void 0 === rk ? "" : this.dealName(rk),
              amount: String(null !== (Rk = null === rk || void 0 === rk ? void 0 : rk.smugglerDealAmount) && void 0 !== Rk ? Rk : 0)
            }
          }, this.boughtCount++, null === (jk = this.onBought) || void 0 === jk || jk.call(this)
        } else null !== kk.smugglerRefusalKey && (this.status = {
          tone: "refused",
          key: kk.smugglerRefusalKey,
          params: {}
        });
        this.emit()
      }
      setTranslator(kk, Rk, jk) {
        this.translate = kk, void 0 !== jk && (this.itemName = jk), this.emit()
      }
      isEnabled() {
        return this.received
      }
      onClosed() {
        this.status = null, this.boughtSlot = null, this.awaitingReply = !1, this.clearReplyTimeout(), this.boughtCount = 0
      }
      dealName(kk) {
        if (null !== kk.smugglerDealUniqueName) return kk.smugglerDealUniqueName;
        const Rk = rr[kk.smugglerDealItem];
        return void 0 === Rk ? this.itemName(kk.smugglerDealItem) : this.translate(Rk)
      }
      canAfford(kk) {
        return kk.smugglerDealRivets <= this.rivets && kk.smugglerDealCrests <= this.crests
      }
      clearReplyTimeout() {
        null !== this.replyTimeout && (clearTimeout(this.replyTimeout), this.replyTimeout = null)
      }
      buildSnapshot() {
        return {
          enabled: this.received,
          open: this.open,
          deals: this.deals.map(((kk, Rk) => ({
            slot: Rk,
            itemName: kk.smugglerDealItem,
            displayName: this.dealName(kk),
            enchantmentTier: kk.smugglerDealEnchantmentTier,
            amount: kk.smugglerDealAmount,
            rivets: kk.smugglerDealRivets,
            crests: kk.smugglerDealCrests,
            soldOut: this.soldOut.has(Rk),
            justBought: this.boughtSlot === Rk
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
    const Qr = "skyblockPassageView",
      wr = {
        new: "skyblockGame:passagePhaseNew",
        waxing: "skyblockGame:passagePhaseWaxing",
        full: "skyblockGame:passagePhaseFull",
        waning: "skyblockGame:passagePhaseWaning"
      };

    function Tr(kk, Rk) {
      return kk(wr[Rk])
    }

    function cr(kk, Rk, jk, rk) {
      const Yk = Math.ceil((jk - rk) / 864e5),
        Qk = Tr(kk, Rk);
      return Yk > 1 ? kk("skyblockGame:passageNextDays", {
        phase: Qk,
        days: String(Yk)
      }) : kk("skyblockGame:passageNextSoon", {
        phase: Qk
      })
    }
    class yr extends yk {
      constructor(kk, Rk, jk, rk) {
        let Yk = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Date.now;
        super(kk, jk, rk), this.translate = Rk, this.now = Yk, this.snapshot = void 0, this.message = null, this.receivedAtMs = 0, this.itemName = kk => kk, this.toggle = () => {
          this.open ? this.dismiss() : this.show()
        }, this.snapshot = this.buildSnapshot()
      }
      xA(kk) {
        this.message = kk, this.receivedAtMs = this.now(), this.emit()
      }
      setTranslator(kk, Rk, jk) {
        this.translate = kk, void 0 !== jk && (this.itemName = jk), this.emit()
      }
      isEnabled() {
        return null !== this.message
      }
      describe(kk) {
        return {
          itemName: kk.passageFish,
          displayName: this.itemName(kk.passageFish),
          where: this.translate("skyblockGame:passageInWater", {
            water: this.translate(kk.passageFishWaterKey)
          })
        }
      }
      buildSnapshot() {
        const kk = this.message;
        return null === kk ? {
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
          phase: kk.passagePhase,
          phaseName: Tr(this.translate, kk.passagePhase),
          visitors: kk.passageVisitors.map((kk => this.describe(kk))),
          resting: this.describe(kk.passageResting),
          nextPhase: kk.passageNextPhase,
          next: cr(this.translate, kk.passageNextPhase, kk.passageTurnsInMs, this.now() - this.receivedAtMs)
        }
      }
      dispose() {
        this.message = null, super.dispose()
      }
    }
    const Ur = "skyblockKeepersChairView";
    class Ar extends yk {
      constructor(kk, Rk, jk, Yk, Qk) {
        let wk = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Date.now;
        super(kk, jk, Yk), this.translate = Rk, this.requestAim = Qk, this.now = wk, this.snapshot = void 0, this.islands = [], this.favoured = null, this.received = !1, this.awaitingReply = !1, this.replyTimeout = null, this.status = null, this.aimedCount = 0, this.passage = null, this.passageReceivedAtMs = 0, this.atChair = !0, this.itemName = kk => kk, this.aim = kk => {
          !this.awaitingReply && this.open && this.atChair && kk !== this.favoured && (null === kk || this.islands.some((Rk => Rk.keepersChairIslandId === kk && Rk.keepersChairIslandRelit))) && (this.awaitingReply = !0, this.replyTimeout = setTimeout((() => {
            this.replyTimeout = null, this.awaitingReply = !1, this.emit()
          }), rk.d), this.emit(), this.requestAim(kk))
        }, this.snapshot = this.buildSnapshot()
      }
      xA(kk) {
        var Rk, jk;
        this.received = !0;
        const rk = this.favoured,
          Yk = this.atChair;
        var Qk;
        return this.islands = kk.keepersChairIslands, this.favoured = kk.keepersChairFavoured, this.passage = null !== (Rk = kk.keepersChairPassage) && void 0 !== Rk ? Rk : null, this.passageReceivedAtMs = this.now(), this.atChair = null === (jk = kk.keepersChairAtChair) || void 0 === jk || jk, "place" === kk.keepersChairMessageKind ? (!Yk && this.atChair && "refused" === (null === (Qk = this.status) || void 0 === Qk ? void 0 : Qk.tone) && (this.status = null), void this.emit()) : (this.awaitingReply = !1, this.clearReplyTimeout(), "open" === kk.keepersChairMessageKind ? (this.status = null, void this.show()) : void(this.open ? (null !== kk.keepersChairRefusalKey ? this.status = {
          tone: "refused",
          key: kk.keepersChairRefusalKey,
          island: null
        } : this.favoured !== rk && (this.status = null === this.favoured ? {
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
      receivePassage(kk) {
        this.received && (this.passage = kk, this.passageReceivedAtMs = this.now(), this.emit())
      }
      setTranslator(kk, Rk, jk) {
        this.translate = kk, void 0 !== jk && (this.itemName = jk), this.emit()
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
      islandName(kk) {
        const Rk = this.islands.find((Rk => Rk.keepersChairIslandId === kk));
        return void 0 === Rk ? kk : this.translate(Rk.keepersChairIslandNameKey)
      }
      buildSnapshot() {
        const kk = this.atChair ? this.status : {
            tone: "refused",
            key: "skyblockGame:keepersChairTooFar",
            island: null
          },
          Rk = this.passage;
        return {
          enabled: this.received,
          open: this.open,
          islands: this.islands.map((kk => {
            const Rk = kk.keepersChairFeaturedFish;
            return {
              id: kk.keepersChairIslandId,
              name: this.translate(kk.keepersChairIslandNameKey),
              relit: kk.keepersChairIslandRelit,
              featuredFish: null === Rk ? null : {
                itemName: Rk,
                displayName: this.itemName(Rk)
              },
              favoured: kk.keepersChairIslandId === this.favoured
            }
          })),
          aimed: null !== this.favoured,
          canAim: this.atChair && !this.awaitingReply,
          status: null === kk ? null : {
            tone: kk.tone,
            text: this.translate(kk.key, null === kk.island ? void 0 : {
              island: this.islandName(kk.island)
            })
          },
          aimedCount: this.aimedCount,
          almanac: null === Rk ? null : {
            phase: Rk.keepersChairPassagePhase,
            phaseName: Tr(this.translate, Rk.keepersChairPassagePhase),
            nextPhase: Rk.keepersChairPassageNextPhase,
            next: cr(this.translate, Rk.keepersChairPassageNextPhase, Rk.keepersChairPassageTurnsInMs, this.now() - this.passageReceivedAtMs)
          }
        }
      }
      dispose() {
        this.received = !1, this.passage = null, this.atChair = !0, this.clearReplyTimeout(), super.dispose()
      }
    }
    const Cr = "skyblockReachLogView",
      Er = ["skyblockGame:reachLogBronze", "skyblockGame:reachLogSilver", "skyblockGame:reachLogGold"],
      Gr = "Caught Fish",
      Lr = [1, 2, 4];

    function Dr(kk, Rk) {
      return kk.map((kk => ({
        ...kk,
        reachLogPageFish: kk.reachLogPageFish.map((kk => ({
          ...kk,
          reachLogFishFresh: Rk(kk)
        })))
      })))
    }
    class br extends yk {
      constructor(kk, Rk, jk, Yk, Qk) {
        super(kk, jk, Yk), this.translate = Rk, this.requestOpen = Qk, this.snapshot = void 0, this.pages = [], this.pagesCurrent = !1, this.serverFresh = 0, this.passagePhase = null, this.heldFresh = new Set, this.shown = !1, this.received = !1, this.selected = null, this.letGoShown = !1, this.awaitingReply = !1, this.replyTimeout = null, this.newsToken = 0, this.news = !1, this.pageViews = null, this.newsTimeout = null, this.itemName = kk => kk, this.ask = () => {
          !this.received || this.open || this.awaitingReply || (this.pagesCurrent && 0 === this.serverFresh ? this.showPages() : (this.awaitingReply = !0, this.replyTimeout = setTimeout((() => {
            this.replyTimeout = null, this.awaitingReply = !1, this.emit()
          }), rk.d), this.emit(), this.requestOpen()))
        }, this.selectPage = kk => {
          this.pages.some((Rk => Rk.reachLogIslandId === kk)) && (this.selected = kk, this.emit())
        }, this.snapshot = this.buildSnapshot()
      }
      xA(kk) {
        if (this.received = !0, "status" === kk.reachLogMessageKind) return !0 === kk.reachLogNews && this.markNews(), this.serverFresh = kk.reachLogFreshCount, this.pagesCurrent = !1, void this.emit();
        const Rk = this.awaitingReply;
        if (this.awaitingReply = !1, this.clearReplyTimeout(), "unavailable" !== kk.reachLogMessageKind)
          if (this.pageViews = null, this.pages = Dr(kk.reachLogPages, (kk => kk.reachLogFishFresh || this.heldFresh.has(kk.reachLogFishItem))), this.letGoShown = kk.reachLogLetGoRibbonShown, this.pagesCurrent = !0, this.serverFresh = 0, Rk) this.showPages();
          else {
            for (const kk of this.pages)
              for (const Rk of kk.reachLogPageFish) Rk.reachLogFishFresh && this.heldFresh.add(Rk.reachLogFishItem);
            this.emit()
          }
        else this.emit()
      }
      setTranslator(kk, Rk, jk) {
        this.translate = kk, this.pageViews = null, void 0 !== jk && (this.itemName = jk), this.emit()
      }
      isEnabled() {
        return this.received
      }
      onClosed() {
        this.shown && (this.shown = !1, this.pageViews = null, this.pages = Dr(this.pages, (() => !1)))
      }
      showPages() {
        this.heldFresh.clear(), this.selected = this.pickPage(), this.show(), this.shown = this.isOpen()
      }
      pickPage() {
        var kk, Rk, jk, rk;
        const Yk = this.pages.find((kk => kk.reachLogPageFish.some((kk => kk.reachLogFishFresh))));
        if (void 0 !== Yk) return Yk.reachLogIslandId;
        if (null !== this.selected && this.pages.some((kk => kk.reachLogIslandId === this.selected))) return this.selected;
        return null !== (kk = null !== (Rk = null === (jk = this.pages.filter((kk => kk.reachLogIslandAwake)).at(-1)) || void 0 === jk ? void 0 : jk.reachLogIslandId) && void 0 !== Rk ? Rk : null === (rk = this.pages[0]) || void 0 === rk ? void 0 : rk.reachLogIslandId) && void 0 !== kk ? kk : null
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
        return this.pages.map((kk => {
          var Rk;
          return {
            id: kk.reachLogIslandId,
            name: this.translate(kk.reachLogIslandNameKey),
            awake: kk.reachLogIslandAwake,
            gold: kk.reachLogPageGold,
            caught: kk.reachLogPageFish.filter((kk => kk.reachLogFishCaught && !kk.reachLogFishVisitor)).length,
            total: kk.reachLogPageFish.filter((kk => !kk.reachLogFishVisitor)).length,
            fish: kk.reachLogPageFish.map((kk => {
              const Rk = kk.reachLogFishBestKg;
              return {
                itemName: kk.reachLogFishItem,
                name: kk.reachLogFishCaught ? this.itemName(kk.reachLogFishItem) : this.translate("skyblockGame:reachLogUnknownFish"),
                caught: kk.reachLogFishCaught,
                chance: this.translate("skyblockGame:reachLogChance", {
                  count: Math.max(1, Math.round(1 / kk.reachLogFishChance))
                }),
                best: kk.reachLogFishCaught ? null === Rk ? this.translate("skyblockGame:reachLogNoSize") : this.translate("skyblockGame:reachLogBest", {
                  kg: Rk.toFixed(1)
                }) : this.translate("skyblockGame:reachLogNotCaught"),
                marks: kk.reachLogFishMarks,
                ribbons: Lr.map((Rk => 0 !== (kk.reachLogFishRibbons & Rk))),
                glimmer: 0 !== (8 & kk.reachLogFishRibbons),
                halo: 0 !== (32 & kk.reachLogFishRibbons),
                fresh: kk.reachLogFishFresh,
                visitor: kk.reachLogFishVisitor
              }
            })),
            returner: this.buildReturner(null !== (Rk = kk.reachLogPageReturner) && void 0 !== Rk ? Rk : null)
          }
        }))
      }
      buildReturner(kk) {
        return null === kk ? null : {
          itemName: kk.reachLogReturnerFishItem,
          line: this.translate(kk.reachLogReturnerLineKey, {
            name: this.translate(kk.reachLogReturnerNameKey),
            trinket: this.translate(kk.reachLogReturnerTrinketKey)
          }),
          back: kk.reachLogReturnerBack
        }
      }
      receivePassagePhase(kk) {
        null !== this.passagePhase && this.passagePhase !== kk && (this.pagesCurrent = !1), this.passagePhase = kk
      }
      dispose() {
        this.received = !1, this.pagesCurrent = !1, this.passagePhase = null, this.heldFresh.clear(), this.clearReplyTimeout(), this.clearNewsTimeout(), super.dispose()
      }
    }
    const Br = "skyblockLampLightView";
    class Ir {
      constructor(kk, Rk, jk) {
        this.EA = kk, this.translate = Rk, this.requestCommand = jk, this.snapshot = void 0, this.message = null, this.shop = null, this.situation = "open", this.pending = null, this.pendingOff = null, this.lastTag = 0, this.refusalKey = null, this.gainedCount = 0, this.lastGained = 0, this.atChair = !0, this.sparkle = null, this.locale = "en", this.dE = !1, this.getSnapshot = () => this.snapshot, this.setRelease = kk => {
          kk ? this.send("releaseCatches", "on") : null === this.pendingOff && (this.pendingOff = this.request("releaseCatches", "off", (() => {
            this.pendingOff = null
          })), this.emit())
        }, this.buy = kk => {
          this.send("buy", kk)
        }, this.socket = kk => {
          this.send("socket", null !== kk && void 0 !== kk ? kk : Xk)
        }, this.wearTint = kk => {
          this.send("tint", null !== kk && void 0 !== kk ? kk : Xk)
        }, this.setSituation = kk => {
          this.situation = kk, this.emit()
        }, this.snapshot = this.buildSnapshot()
      }
      xA(kk) {
        if (this.message = kk, null !== kk.lampLightShop && (this.shop = kk.lampLightShop), "open" === kk.lampLightKind && (this.refusalKey = null), "reply" === kk.lampLightKind) {
          var Rk, jk;
          const Qk = kk.lampLightReplyTag,
            wk = null !== Qk && Qk === (null === (Rk = this.pendingOff) || void 0 === Rk ? void 0 : Rk.tag);
          var rk, Yk;
          if (wk ? this.settleOff() : null !== Qk && Qk === (null === (jk = this.pending) || void 0 === jk ? void 0 : jk.tag) && this.settleReply(), this.refusalKey = kk.lampLightRefusalKey, null !== kk.lampLightBought && !wk) this.sparkle = {
            id: kk.lampLightBought,
            count: (null !== (rk = null === (Yk = this.sparkle) || void 0 === Yk ? void 0 : Yk.count) && void 0 !== rk ? rk : 0) + 1
          }
        }
        kk.lampLightReleasing || (this.settleOff(), this.gainedCount = 0), "released" === kk.lampLightKind && (this.lastGained = kk.lampLightGained, this.gainedCount++), this.emit()
      }
      setAtChair(kk) {
        kk !== this.atChair && (this.atChair = kk, kk && (this.refusalKey = null), this.emit())
      }
      setTranslator(kk, Rk) {
        this.translate = kk, this.locale = null !== Rk && void 0 !== Rk ? Rk : this.locale, this.emit()
      }
      onChairClosed() {
        this.refusalKey = null, this.emit()
      }
      dispose() {
        this.settleReply(), this.settleOff(), this.message = null, this.shop = null, this.emit(), this.dE = !0
      }
      send(kk, Rk) {
        var jk;
        null === this.pending && "ready" === (null === (jk = this.message) || void 0 === jk ? void 0 : jk.lampLightStatus) && this.atChair && (this.pending = this.request(kk, Rk, (() => {
          this.pending = null
        })), this.emit())
      }
      request(kk, Rk, jk) {
        const Yk = ++this.lastTag,
          Qk = setTimeout((() => {
            jk(), this.emit()
          }), rk.d);
        return this.requestCommand({
          lampLightVerb: kk,
          lampLightChoice: Rk,
          lampLightCommandTag: Yk
        }), {
          tag: Yk,
          timeout: Qk
        }
      }
      settleOff() {
        null !== this.pendingOff && (clearTimeout(this.pendingOff.timeout), this.pendingOff = null)
      }
      settleReply() {
        null !== this.pending && (clearTimeout(this.pending.timeout), this.pending = null)
      }
      emit() {
        this.dE || (this.snapshot = this.buildSnapshot(), this.EA(this.snapshot))
      }
      formatLight(kk) {
        return Math.floor(kk).toLocaleString(this.locale)
      }
      formatPercent(kk) {
        const Rk = 100 * kk;
        return Rk >= 10 ? Math.round(Rk).toLocaleString(this.locale) : Rk.toLocaleString(this.locale, {
          maximumFractionDigits: 1
        })
      }
      formatOdds(kk, Rk) {
        if ("bite" === kk) return this.translate("skyblockGame:lampLightBite", {
          seconds: (Rk.lampLightBiteMs / 1e3).toLocaleString(this.locale, {
            maximumFractionDigits: 1
          })
        });
        if ("rare" === kk) return this.translate("skyblockGame:lampLightRare", {
          percent: this.formatPercent(Rk.lampLightRareChance)
        });
        if ("notice" === kk) return null === Rk.lampLightNoticeChance ? null : this.translate("skyblockGame:lampLightNotice", {
          percent: this.formatPercent(Rk.lampLightNoticeChance)
        });
        const jk = "meter" === kk ? Rk.lampLightMeterCatches : Rk.lampLightBloomCatches;
        return null === jk ? null : this.translate("meter" === kk ? "skyblockGame:lampLightMeter" : "skyblockGame:lampLightBloomLasts", {
          catches: String(Math.round(jk))
        })
      }
      oddsLines(kk, Rk) {
        const jk = (kk, Rk) => {
            var jk;
            return null !== (jk = {
              bite: Rk.lampLightBiteMs,
              rare: Rk.lampLightRareChance,
              meter: Rk.lampLightMeterCatches,
              bloom: Rk.lampLightBloomCatches,
              notice: Rk.lampLightNoticeChance
            } [kk]) && void 0 !== jk ? jk : 0
          },
          rk = {
            bite: !0,
            rare: !1,
            meter: !0,
            bloom: !1,
            notice: !1
          },
          Yk = [];
        for (const Qk of ["bite", "rare", "meter", "bloom", "notice"]) {
          const wk = this.formatOdds(Qk, kk),
            Tk = this.formatOdds(Qk, Rk);
          if (null === wk || null === Tk || "bite" !== Qk && "rare" !== Qk && wk === Tk) continue;
          const ck = jk(Qk, Rk) - jk(Qk, kk),
            yk = rk[Qk] ? ck < 0 : ck > 0;
          Yk.push({
            label: Qk,
            before: wk,
            after: Tk,
            tone: wk === Tk ? "same" : yk ? "better" : "worse"
          })
        }
        return Yk
      }
      charmView(kk, Rk, jk) {
        const rk = kk.lampLightCharmId.charAt(0).toUpperCase() + kk.lampLightCharmId.slice(1),
          Yk = "bloom" === this.situation;
        return {
          id: kk.lampLightCharmId,
          name: this.translate(`skyblockGame:lampLightCharm${rk}`),
          effect: this.translate(`skyblockGame:lampLightCharm${rk}Effect`),
          cost: this.translate("skyblockGame:lampLightCost", {
            light: this.formatLight(kk.lampLightCharmCost)
          }),
          owned: kk.lampLightCharmOwned,
          affordable: jk >= kk.lampLightCharmCost,
          socketed: Rk.lampLightSocketed === kk.lampLightCharmId,
          lines: this.oddsLines(Yk ? Rk.lampLightBareBloom : Rk.lampLightBareOpen, Yk ? kk.lampLightCharmBloom : kk.lampLightCharmOpen)
        }
      }
      buildSnapshot() {
        var kk, Rk, jk, rk;
        const Yk = this.message,
          Qk = "ready" === (null === Yk || void 0 === Yk ? void 0 : Yk.lampLightStatus) ? this.shop : null,
          wk = null !== (kk = null === Yk || void 0 === Yk ? void 0 : Yk.lampLightBalance) && void 0 !== kk ? kk : 0,
          Tk = this.atChair,
          ck = "loading" === (null === Yk || void 0 === Yk ? void 0 : Yk.lampLightStatus) ? "skyblockGame:lampLightLoading" : "unreadable" === (null === Yk || void 0 === Yk ? void 0 : Yk.lampLightStatus) ? "skyblockGame:lampLightUnreadable" : null,
          yk = "ready" !== (null === Yk || void 0 === Yk ? void 0 : Yk.lampLightStatus) || Tk ? null !== (Rk = this.refusalKey) && void 0 !== Rk ? Rk : ck : "skyblockGame:lampLightTooFar";
        return {
          enabled: null !== Yk && "locked" !== Yk.lampLightStatus,
          status: null !== (jk = null === Yk || void 0 === Yk ? void 0 : Yk.lampLightStatus) && void 0 !== jk ? jk : "loading",
          balance: this.translate("skyblockGame:lampLightBalance", {
            light: this.formatLight(wk)
          }),
          releasing: null !== (rk = null === Yk || void 0 === Yk ? void 0 : Yk.lampLightReleasing) && void 0 !== rk && rk,
          gained: null === Yk || 0 === this.gainedCount ? null : {
            text: this.translate("skyblockGame:lampLightGained", {
              light: this.formatLight(this.lastGained)
            }),
            count: this.gainedCount
          },
          canCommand: "ready" === (null === Yk || void 0 === Yk ? void 0 : Yk.lampLightStatus) && Tk && null === this.pending,
          situation: this.situation,
          shop: null === Qk ? null : {
            oddsFor: this.translate("skyblockGame:lampLightOddsFor", {
              rod: Qk.lampLightOddsRod,
              island: this.translate(Qk.lampLightIslandNameKey)
            }),
            heldRod: null !== Qk.lampLightHeldRod,
            charms: Qk.lampLightCharms.map((kk => this.charmView(kk, Qk, wk))),
            tints: Qk.lampLightTints.map((kk => {
              const Rk = kk.lampLightTintId,
                [jk, rk, Yk] = kk.lampLightTintColour;
              return {
                id: Rk,
                name: this.translate(`skyblockGame:lampLightTint${Rk.charAt(0).toUpperCase()}${Rk.slice(1)}`),
                cost: this.translate("skyblockGame:lampLightCost", {
                  light: this.formatLight(kk.lampLightTintCost)
                }),
                owned: kk.lampLightTintOwned,
                affordable: wk >= kk.lampLightTintCost,
                wearing: Qk.lampLightTint === Rk,
                colour: `rgb(${jk}, ${rk}, ${Yk})`
              }
            })),
            wearingIslandColours: null === Qk.lampLightTint
          },
          notice: null === yk ? null : this.translate(yk),
          sparkle: this.sparkle
        }
      }
    }
    const dr = "skyblockMagmawardView";
    class lr {
      constructor(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.EA = kk, this.now = Rk, this.snapshot = null, this.pulseToken = 0, this.pulseAt = -1 / 0, this.flareToken = 0, this.flareAt = -1 / 0, this.setLitToken = 0, this.setLitAt = -1 / 0, this.wornTokens = Vk.map((() => 0)), this.wornAt = Vk.map((() => -1 / 0))
      }
      getSnapshot() {
        return this.snapshot
      }
      xA(kk) {
        var Rk, jk;
        const rk = Vk.map(((Rk, jk) => !0 === kk.magmawardPiecesWorn[jk]));
        if (!rk.includes(!0)) return this.snapshot = null, void this.EA(null);
        const Yk = this.now(),
          Qk = this.snapshot;
        null === Qk && (this.wornTokens.fill(0), this.wornAt.fill(-1 / 0), this.setLitAt = -1 / 0);
        const wk = kk.magmawardFuelCarried,
          Tk = !rk.includes(!1);
        let ck = null !== (Rk = null === Qk || void 0 === Qk ? void 0 : Qk.pulse) && void 0 !== Rk ? Rk : null,
          yk = null !== (jk = null === Qk || void 0 === Qk ? void 0 : Qk.flare) && void 0 !== jk ? jk : null;
        kk.magmawardFuelBurned ? (ck = "burn", yk = "burn", this.pulseToken++, this.flareToken++, this.pulseAt = Yk, this.flareAt = Yk) : null !== Qk && wk > Qk.fuel && (ck = "gain", this.pulseToken++, this.pulseAt = Yk), Tk && null !== Qk && !Qk.fullSet && (yk = "fullSet", this.flareToken++, this.setLitToken++, this.flareAt = Yk, this.setLitAt = Yk);
        const Uk = Vk.map(((kk, Rk) => (rk[Rk] && null !== Qk && !Qk.pieces[Rk].worn && (this.wornTokens[Rk]++, this.wornAt[Rk] = Yk), {
          itemName: kk,
          worn: rk[Rk],
          wornToken: this.wornTokens[Rk],
          justWorn: rk[Rk] && this.isPlaying(this.wornAt[Rk], Yk)
        })));
        this.snapshot = {
          pieces: Uk,
          wornCount: rk.filter(Boolean).length,
          fullSet: Tk,
          fuel: wk,
          fuelState: wk <= 0 ? "empty" : wk <= 3 ? "low" : "ok",
          pulse: this.isPlaying(this.pulseAt, Yk) ? ck : null,
          pulseToken: this.pulseToken,
          flare: this.isPlaying(this.flareAt, Yk) ? yk : null,
          flareToken: this.flareToken,
          setLit: Tk && this.isPlaying(this.setLitAt, Yk),
          setLitToken: this.setLitToken
        }, this.EA(this.snapshot)
      }
      dispose() {
        this.snapshot = null, this.EA(null)
      }
      isPlaying(kk, Rk) {
        return Rk - kk < 1200
      }
    }
    const Sr = "skyblockGlowtideView";
    class qr {
      constructor(kk) {
        this.EA = kk, this.bloom = null, this.snapshot = null, this.inRangeToken = 0, this.arrow = null, this.arrowTurn = NaN, this.mountArrow = kk => {
          this.arrow = kk, this.arrowTurn = NaN
        }
      }
      getSnapshot() {
        return this.snapshot
      }
      xA(kk) {
        this.bloom = kk.glowtideBloom, null === this.bloom && null !== this.snapshot && (this.snapshot = null, this.EA(null))
      }
      afterRender(kk, Rk) {
        const jk = this.bloom;
        if (null === jk || null === kk) return;
        const rk = jk.glowtideBloomX - kk[0],
          Yk = jk.glowtideBloomZ - kk[2],
          Qk = Math.hypot(rk, Yk),
          wk = this.snapshot,
          Tk = null !== wk && void 0 !== wk && wk.inRange ? 1 : 0,
          ck = Qk <= 12.5 + Tk && kk[1] - jk.glowtideBloomY <= 10 + Tk;
        !ck || null !== wk && void 0 !== wk && wk.inRange || this.inRangeToken++;
        const yk = {
          colour: jk.glowtideBloomColour,
          inRange: ck,
          distance: Math.round(Qk),
          inRangeToken: this.inRangeToken
        };
        (null === wk || yk.colour !== wk.colour || yk.inRange !== wk.inRange || !ck && yk.distance !== wk.distance) && (this.snapshot = yk, this.EA(yk));
        const Uk = Ck.e.computeShortestRotation(Rk, (0, Ck.Ib)([rk, 0, Yk]));
        null === this.arrow || Math.abs(Uk - this.arrowTurn) < .01 || (this.arrow.style.transform = `rotate(${Uk}rad)`, this.arrowTurn = Uk)
      }
      dispose() {
        this.bloom = null, this.arrow = null, this.snapshot = null, this.EA(null)
      }
    }
    const nr = "skyblockGlowMeterView";
    class Kr {
      constructor(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.EA = kk, this.now = Rk, this.snapshot = null, this.fullToken = 0, this.fullAt = -1 / 0, this.burstToken = 0, this.burstAt = -1 / 0, this.gainToken = 0, this.gainAt = -1 / 0
      }
      getSnapshot() {
        return this.snapshot
      }
      xA(kk) {
        const Rk = this.now(),
          {
            glowMeterFill: jk,
            glowMeterCapacity: rk
          } = kk,
          Yk = jk >= rk,
          Qk = this.snapshot;
        null !== Qk && (Yk && !Qk.full && (this.fullToken++, this.fullAt = Rk), Qk.full && !Yk ? (this.burstToken++, this.burstAt = Rk) : jk > Qk.fill && (this.gainToken++, this.gainAt = Rk)), this.snapshot = {
          fill: jk,
          capacity: rk,
          ratio: Math.min(1, Math.max(0, jk / rk)),
          full: Yk,
          rares: kk.glowMeterRares,
          ready: Yk && this.isPlaying(this.fullAt, Rk),
          fullToken: this.fullToken,
          burst: this.isPlaying(this.burstAt, Rk),
          burstToken: this.burstToken,
          gained: this.isPlaying(this.gainAt, Rk),
          gainToken: this.gainToken
        }, this.EA(this.snapshot)
      }
      dispose() {
        this.snapshot = null, this.EA(null)
      }
      isPlaying(kk, Rk) {
        return Rk - kk < 2e3
      }
    }
    const ar = "skyblockHushWaitView";
    class pr {
      constructor(kk) {
        this.EA = kk, this.snapshot = null, this.token = 0, this.timers = []
      }
      getSnapshot() {
        return this.snapshot
      }
      xA(kk) {
        let {
          hushWaitMs: Rk,
          hushWaitTotalMs: jk,
          hushWaitLines: rk
        } = kk;
        if (this.clearTimers(), this.token++, 0 === rk.length) return console.warn("Skyblock: a Hush wait message came without a line"), void this.show(null);
        if (Rk <= 0) return this.show({
          token: this.token,
          phase: "abandoned",
          waitMs: 3500,
          elapsedMs: 0,
          line: rk[0],
          lineIndex: 0
        }), void this.later(3500, (() => {
          this.show(null)
        }));
        const Yk = Math.max(null !== jk && void 0 !== jk ? jk : Rk, Rk),
          Qk = Yk - Rk,
          wk = kk => Yk * kk / rk.length,
          Tk = kk => {
            this.show({
              token: this.token,
              phase: "waiting",
              waitMs: Yk,
              elapsedMs: Qk,
              line: rk[kk],
              lineIndex: kk
            })
          };
        let ck = 0;
        for (; ck + 1 < rk.length && wk(ck + 1) <= Qk;) ck++;
        Tk(ck);
        for (let yk = ck + 1; yk < rk.length; yk++) this.later(wk(yk) - Qk, (() => {
          Tk(yk)
        }));
        this.later(Rk, (() => {
          this.show(null)
        }))
      }
      dispose() {
        this.clearTimers(), this.show(null)
      }
      show(kk) {
        this.snapshot = kk, this.EA(kk)
      }
      later(kk, Rk) {
        this.timers.push(setTimeout(Rk, kk))
      }
      clearTimers() {
        for (const kk of this.timers) clearTimeout(kk);
        this.timers = []
      }
    }
    const zr = "skyblockTideChartsView",
      Fr = 36e5,
      Hr = 864e5;

    function Zr(kk, Rk, jk) {
      const [rk, Yk, Qk, wk] = kk.tideChartArea, Tk = Math.floor(Rk), ck = Math.floor(jk);
      return Tk >= rk && Tk <= Qk && ck >= Yk && ck <= wk
    }

    function or(kk, Rk, jk) {
      const [rk, Yk, Qk, wk] = kk.tideChartWater;
      return function(kk, Rk, jk, rk, Yk, Qk) {
        const wk = 4 - sk(Math.floor(Yk) - (kk - jk), jk);
        return 5 * sk(Math.floor(Qk) - (Rk - rk), rk) + wk
      }(rk, Yk, Qk, wk, Rk, jk)
    }

    function tr(kk, Rk, jk) {
      const rk = kk.tideCharts;
      for (let Yk = 0; Yk < rk.length; Yk++)
        if (Zr(rk[Yk], Rk, jk)) return rk[Yk];
      return null
    }

    function Xr(kk, Rk, jk) {
      const rk = Math.max(0, Rk - jk);
      return rk > Hr ? kk("skyblockGame:tideChartsTurnDays", {
        days: String(Math.ceil(rk / Hr))
      }) : rk > Fr ? kk("skyblockGame:tideChartsTurnHours", {
        hours: String(Math.ceil(rk / Fr))
      }) : kk("skyblockGame:tideChartsTurnSoon")
    }
    class xr extends yk {
      constructor(kk, Rk, jk, rk) {
        let Yk = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Date.now;
        super(kk, jk, rk), this.translate = Rk, this.now = Yk, this.snapshot = void 0, this.message = null, this.receivedAtMs = 0, this.hereIsland = null, this.hereCell = -1, this.lastX = Number.NaN, this.lastZ = Number.NaN, this.picked = null, this.lastIsland = null, this.pulse = {
          island: "",
          cells: 0,
          token: 0,
          atMs: 0
        }, this.cast = null, this.castToken = 0, this.turnsCheckedAtMs = 0, this.toggle = () => {
          this.open ? this.dismiss() : (this.picked = null, this.show())
        }, this.lE = kk => {
          this.picked = kk, this.emit()
        }, this.snapshot = this.buildSnapshot()
      }
      xA(kk) {
        const Rk = this.message;
        if (null !== Rk)
          for (const rk of kk.tideCharts) {
            var jk;
            const kk = Rk.tideCharts.find((kk => kk.tideChartIsland === rk.tideChartIsland)),
              Yk = rk.tideChartLit & ~(null !== (jk = null === kk || void 0 === kk ? void 0 : kk.tideChartLit) && void 0 !== jk ? jk : 0);
            void 0 !== kk && 0 !== Yk && (this.pulse = {
              island: rk.tideChartIsland,
              cells: Yk,
              token: this.pulse.token + 1,
              atMs: this.now()
            })
          }
        this.message = kk, this.receivedAtMs = this.now(), this.locate(this.lastX, this.lastZ), this.emit()
      }
      locate(kk, Rk) {
        var jk;
        const rk = null === this.message || Number.isNaN(kk) ? null : tr(this.message, kk, Rk),
          Yk = null !== (jk = null === rk || void 0 === rk ? void 0 : rk.tideChartIsland) && void 0 !== jk ? jk : null,
          Qk = null === rk ? -1 : function(kk, Rk, jk) {
            const [rk, Yk, Qk, wk] = kk.tideChartWater;
            return function(kk, Rk, jk, rk, Yk, Qk, wk) {
              return ((Yk - kk) / (jk + wk)) ** 2 + ((Qk - Rk) / (rk + wk)) ** 2 <= 1
            }(rk, Yk, Qk, wk, Rk, jk, 2) ? or(kk, Rk, jk) : -1
          }(rk, kk, Rk);
        return (Yk !== this.hereIsland || Qk !== this.hereCell) && (this.hereIsland = Yk, this.hereCell = Qk, null !== Yk && (this.lastIsland = Yk), !0)
      }
      afterRender(kk) {
        if (null === this.message) return;
        this.lastX = null === kk ? Number.NaN : kk[0], this.lastZ = null === kk ? Number.NaN : kk[2];
        const Rk = this.locate(this.lastX, this.lastZ),
          jk = this.expirePulses();
        (Rk || jk || this.turnsChanged()) && this.emit()
      }
      turnsChanged() {
        const kk = this.now();
        return !(!this.open || kk - this.turnsCheckedAtMs < 3e4 || null === this.message) && (this.turnsCheckedAtMs = kk, Xr(this.translate, this.message.tideChartTurnsInMs, kk - this.receivedAtMs) !== this.snapshot.turnsText)
      }
      castLanded(kk, Rk) {
        const jk = null === this.message ? null : tr(this.message, kk, Rk);
        if (null === jk) return;
        const rk = or(jk, kk, Rk);
        0 === (jk.tideChartPreBlank & 1 << rk) && (this.cast = {
          island: jk.tideChartIsland,
          cell: rk,
          token: ++this.castToken,
          atMs: this.now()
        }, this.emit())
      }
      expirePulses() {
        const kk = this.now();
        let Rk = !1;
        return 0 !== this.pulse.cells && kk - this.pulse.atMs >= 1500 && (this.pulse = {
          ...this.pulse,
          cells: 0
        }, Rk = !0), null !== this.cast && kk - this.cast.atMs >= 1500 && (this.cast = null, Rk = !0), Rk
      }
      setTranslator(kk) {
        this.translate = kk, this.emit()
      }
      isEnabled() {
        return null !== this.message && this.message.tideCharts.length > 0
      }
      onClosed() {
        this.picked = null
      }
      findChart(kk, Rk) {
        var jk;
        return null !== (jk = kk.tideCharts.find((kk => kk.tideChartIsland === Rk))) && void 0 !== jk ? jk : null
      }
      describe(kk) {
        var Rk, jk, rk;
        const Yk = kk.tideChartIsland,
          Qk = [];
        for (let Ek = 0; Ek < 25; Ek++) {
          const Rk = 1 << Ek;
          0 !== (kk.tideChartLit & Rk) ? Qk.push("lit") : 0 !== (kk.tideChartClear & Rk) ? Qk.push("clear") : 0 !== (kk.tideChartPreBlank & Rk) ? Qk.push("shore") : Qk.push("water")
        }
        const wk = function(kk) {
            let Rk = 0;
            for (let jk = kk >>> 0; 0 !== jk; jk &= jk - 1) Rk++;
            return Rk
          }(kk.tideChartLit),
          Tk = kk.tideChartInkCount,
          ck = this.translate(kk.tideChartIslandNameKey),
          yk = this.translate("skyblockGame:tideChartsLit", {
            lit: String(wk),
            ink: String(Tk)
          }),
          Uk = null === kk.tideChartPictureNameKey ? null : this.translate(kk.tideChartPictureNameKey),
          Ak = this.hereIsland === Yk && -1 !== this.hereCell ? this.hereCell : null,
          Ck = [`${ck}: ${yk}.`];
        if (null !== Uk && Ck.push(this.translate("skyblockGame:tideChartsPictureRevealed", {
            picture: Uk
          })), null !== Ak) {
          const kk = Math.floor(Ak / 5) + 1,
            Rk = Ak % 5 + 1;
          Ck.push(this.translate("skyblockGame:tideChartsHereCell", {
            row: String(kk),
            column: String(Rk)
          }))
        }
        return {
          island: Yk,
          islandName: ck,
          cells: Qk,
          hereCell: Ak,
          lit: wk,
          ink: Tk,
          litText: yk,
          pictureName: Uk,
          gridLabel: Ck.join(" "),
          pulseCells: this.pulse.island === Yk ? this.pulse.cells : 0,
          pulseToken: this.pulse.token,
          castCell: (null === (Rk = this.cast) || void 0 === Rk ? void 0 : Rk.island) === Yk ? this.cast.cell : null,
          castToken: null !== (jk = null === (rk = this.cast) || void 0 === rk ? void 0 : rk.token) && void 0 !== jk ? jk : 0
        }
      }
      buildSnapshot() {
        var kk, Rk, jk;
        const rk = this.message;
        if (null === rk || 0 === rk.tideCharts.length) return {
          enabled: !1,
          open: !1,
          chip: null,
          card: null,
          turnsText: "",
          bookText: "",
          tabs: []
        };
        const Yk = this.findChart(rk, this.hereIsland),
          Qk = null !== (kk = null !== (Rk = null !== (jk = this.findChart(rk, this.open ? this.picked : null)) && void 0 !== jk ? jk : Yk) && void 0 !== Rk ? Rk : this.findChart(rk, this.lastIsland)) && void 0 !== kk ? kk : rk.tideCharts[0],
          wk = null === Yk ? null : this.describe(Yk);
        return this.turnsCheckedAtMs = this.now(), {
          enabled: !0,
          open: this.open,
          chip: wk,
          card: Qk === Yk ? wk : this.describe(Qk),
          turnsText: Xr(this.translate, rk.tideChartTurnsInMs, this.now() - this.receivedAtMs),
          bookText: this.translate("skyblockGame:tideChartsBook", {
            count: String(rk.tideChartBookCount)
          }),
          tabs: rk.tideCharts.map((kk => ({
            island: kk.tideChartIsland,
            name: this.translate(kk.tideChartIslandNameKey),
            selected: kk.tideChartIsland === Qk.tideChartIsland
          })))
        }
      }
      dispose() {
        this.message = null, this.hereIsland = null, this.hereCell = -1, this.cast = null, super.dispose()
      }
    }
    const Jr = "skyblockRegularsView",
      Nr = {
        goal: "skyblockGame:regularsGiftTint",
        given: "skyblockGame:regularsGiftTint",
        owed: "skyblockGame:regularsGiftTintOwed"
      },
      vr = {
        goal: "skyblockGame:regularsCharmGoal",
        given: "skyblockGame:regularsCharmGiven",
        owed: "skyblockGame:regularsCharmOwed"
      };

    function fr(kk, Rk) {
      return "given" === kk ? Rk.given : "owed" === kk ? Rk.owed : Rk.goal
    }
    class ir extends yk {
      constructor(kk, Rk, jk, rk) {
        super(kk, jk, rk), this.translate = Rk, this.snapshot = void 0, this.message = null, this.selected = "", this.openedFromReachLog = !1, this.itemName = kk => kk, this.openIsland = kk => {
          this.selected = kk, this.openedFromReachLog = !0, this.show()
        }, this.selectIsland = kk => {
          this.selected = kk, this.emit()
        }, this.snapshot = this.buildSnapshot()
      }
      xA(kk) {
        this.message = kk, this.emit()
      }
      isOverReachLog() {
        return this.open && this.openedFromReachLog
      }
      takeReturnToReachLog() {
        const kk = this.openedFromReachLog;
        return this.openedFromReachLog = !1, kk
      }
      setTranslator(kk, Rk, jk) {
        this.translate = kk, void 0 !== jk && (this.itemName = jk), this.emit()
      }
      isEnabled() {
        return null !== this.message
      }
      describeGift(kk, Rk, jk) {
        return {
          text: this.translate(fr(kk, Rk), jk),
          given: "given" === kk
        }
      }
      describeRegular(kk, Rk) {
        const jk = this.translate,
          rk = null !== kk.regularKg,
          Yk = kk.regularMeetings,
          Qk = rk ? 0 === Yk ? jk("skyblockGame:regularsNotMet") : 1 === Yk ? jk("skyblockGame:regularsMeetingsOne") : jk("skyblockGame:regularsMeetings", {
            count: Yk
          }) : "";
        return {
          id: kk.regularId,
          name: jk(kk.regularNameKey),
          line: jk(kk.regularLineKey),
          itemName: kk.regularFishItem,
          fishName: this.itemName(kk.regularFishItem),
          tagged: rk,
          size: null === kk.regularKg ? jk("skyblockGame:regularsNotTagged") : jk("skyblockGame:regularsSize", {
            kg: kk.regularKg.toFixed(1)
          }),
          meetings: Qk,
          chance: jk("skyblockGame:regularsChance", {
            count: kk.regularOneInCasts
          }),
          resting: kk.regularRestingToday,
          gifts: [{
            text: jk("skyblockGame:regularsGiftFlare"),
            given: Yk >= 3
          }, this.describeGift(kk.regularTintGift, Nr, {
            tint: jk(kk.regularTintNameKey)
          })],
          history: [...kk.regularHistory].reverse().map((kk => {
            const rk = kk.regularMeetingKg.toFixed(1),
              Yk = Rk - kk.regularMeetingDay;
            return Yk <= 0 ? jk("skyblockGame:regularsToday", {
              kg: rk
            }) : jk("skyblockGame:regularsDaysAgo", {
              days: Yk,
              kg: rk
            })
          }))
        }
      }
      describeIsland(kk, Rk) {
        return {
          id: kk.regularsIslandId,
          name: this.translate(kk.regularsIslandNameKey),
          charm: this.describeGift(kk.regularsCharmGift, vr, {
            charm: this.translate(kk.regularsCharmNameKey)
          }),
          regulars: kk.regularsList.map((kk => this.describeRegular(kk, Rk)))
        }
      }
      buildSnapshot() {
        var kk, Rk, jk, rk;
        const Yk = this.message;
        if (null === Yk) return {
          enabled: !1,
          open: !1,
          selected: "",
          islands: []
        };
        const Qk = Yk.regularsIslands.map((kk => this.describeIsland(kk, Yk.regularsToday))),
          wk = null !== (kk = null !== (Rk = null === (jk = Qk.find((kk => kk.id === this.selected))) || void 0 === jk ? void 0 : jk.id) && void 0 !== Rk ? Rk : null === (rk = Qk[0]) || void 0 === rk ? void 0 : rk.id) && void 0 !== kk ? kk : "";
        return {
          enabled: !0,
          open: this.open,
          selected: wk,
          islands: Qk
        }
      }
      dispose() {
        this.message = null, super.dispose()
      }
    }
    const Vr = "skyblockHiddenWatersView";
    class sr {
      constructor(kk) {
        this.EA = kk, this.snapshot = null
      }
      getSnapshot() {
        return this.snapshot
      }
      xA(kk) {
        this.snapshot = function(kk) {
          const [Rk, jk] = kk.hiddenWatersMapSize, rk = (kk, rk) => ({
            left: 1 - kk / Rk,
            top: rk / jk
          }), Yk = new Map;
          for (const [wk, Tk] of kk.hiddenWatersGlimpses) {
            var Qk;
            const kk = null !== (Qk = Yk.get(wk)) && void 0 !== Qk ? Qk : [];
            kk.push(Tk), Yk.set(wk, kk)
          }
          return {
            found: kk.hiddenWatersFound,
            total: kk.hiddenWatersTotal,
            aspect: jk / Rk,
            pins: kk.hiddenWatersPins.map((kk => {
              let [Rk, jk] = kk;
              return rk(Rk, jk)
            })),
            islands: kk.hiddenWatersIslands.map((kk => {
              let [Yk, Qk, wk, Tk] = kk;
              const {
                left: ck,
                top: yk
              } = rk(wk + 1, Qk);
              return {
                left: ck,
                top: yk,
                width: (wk + 1 - Yk) / Rk,
                height: (Tk + 1 - Qk) / jk
              }
            })),
            glimpses: Yk
          }
        }(kk), this.EA(this.snapshot)
      }
    }
    const ur = "skyblockDialogueView";
    class Pr extends yk {
      constructor(kk, Rk, jk, rk, Yk) {
        super(kk, jk, rk), this.translate = Rk, this.requestDialogue = Yk, this.snapshot = void 0, this.enabled = !1, this.scripts = [], this.speakers = new Map, this.received = !1, this.selection = {
          kind: "character",
          npcId: null
        }, this.showCharacters = () => {
          this.selection = {
            kind: "character",
            npcId: "character" === this.selection.kind ? this.selection.npcId : null
          }, this.requestDialogue(), this.show()
        }, this.showQuest = kk => {
          this.selection = {
            kind: "quest",
            questId: kk
          }, this.requestDialogue(), this.show()
        }, this.selectCharacter = kk => {
          this.selection = {
            kind: "character",
            npcId: kk
          }, this.emit()
        }, this.snapshot = this.buildSnapshot()
      }
      xA(kk) {
        this.received = !0, this.scripts = kk.questDialogueScripts, this.speakers = new Map(kk.questDialogueSpeakers.map((kk => [kk.dialogueSpeakerId, kk]))), this.emit()
      }
      setTranslator(kk) {
        this.translate = kk, this.emit()
      }
      isEnabled() {
        return this.enabled
      }
      buildSnapshot() {
        var kk;
        const Rk = {
          enabled: this.enabled,
          open: this.open,
          loading: !this.received,
          completedLabel: this.translate("skyblockDialogue:completed")
        };
        if (!this.open) return {
          ...Rk,
          characters: [],
          questFocus: null,
          conversations: []
        };
        const jk = this.selection;
        if ("quest" === jk.kind) {
          const kk = this.scripts.find((kk => kk.dialogueQuestId === jk.questId));
          return {
            ...Rk,
            characters: [],
            questFocus: jk.questId,
            conversations: kk ? [this.conversation(kk)] : []
          }
        }
        const rk = [];
        for (let Qk = this.scripts.length - 1; Qk >= 0; Qk--) {
          const kk = this.scripts[Qk].dialogueLines;
          for (let Rk = kk.length - 1; Rk >= 0; Rk--) rk.includes(kk[Rk].dialogueSpeakerId) || rk.push(kk[Rk].dialogueSpeakerId)
        }
        const Yk = null !== jk.npcId && rk.includes(jk.npcId) ? jk.npcId : null !== (kk = rk[0]) && void 0 !== kk ? kk : null;
        return {
          ...Rk,
          characters: rk.map((kk => {
            var Rk, jk;
            return {
              id: kk,
              styling: null !== (Rk = null === (jk = this.speakers.get(kk)) || void 0 === jk ? void 0 : jk.dialogueSpeakerStyling) && void 0 !== Rk ? Rk : kk,
              selected: kk === Yk
            }
          })),
          questFocus: null,
          conversations: this.scripts.filter((kk => kk.dialogueLines.some((kk => kk.dialogueSpeakerId === Yk)))).map((kk => this.conversation(kk))).reverse()
        }
      }
      conversation(kk) {
        let Rk = null;
        return {
          questId: kk.dialogueQuestId,
          questName: this.translate(kk.dialogueQuestNameKey),
          completed: kk.dialogueQuestCompleted,
          lines: kk.dialogueLines.map(((kk, jk) => {
            var rk;
            const Yk = kk.dialogueSpeakerId === Rk || null === (rk = this.speakers.get(kk.dialogueSpeakerId)) || void 0 === rk ? void 0 : rk.dialogueSpeakerStyling;
            return Rk = kk.dialogueSpeakerId, {
              key: jk,
              display: {
                line: {
                  translationKey: kk.dialogueLineKey,
                  params: this.params(kk.dialogueLineParams)
                },
                speakerName: Yk,
                animateIn: !1
              }
            }
          }))
        }
      }
      params(kk) {
        if (void 0 !== kk) return Object.fromEntries(Object.entries(kk).map((kk => {
          let [Rk, jk] = kk;
          return [Rk, "string" === typeof jk ? jk : this.translate(jk.translationKey)]
        })))
      }
    }
    var mr = jk(757),
      hr = jk(1593),
      gr = jk(117);
    const er = "skyblockAutographsView";

    function Wr(kk) {
      const Rk = mr.l[kk];
      return {
        label: Rk.chatTag.map((kk => kk.str)).join(""),
        icon: Rk.icon,
        colour: Rk.mainRGB
      }
    }
    class Or extends yk {
      constructor(kk) {
        let Rk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "en-GB";
        super(kk, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {}, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {}), this.locale = Rk, this.signatures = null, this.snapshot = {
          enabled: !1,
          open: !1,
          entries: [],
          total: 0,
          rankTotal: 0
        }
      }
      xA(kk) {
        this.signatures = kk.autographSignatures, kk.autographOpen ? this.show() : this.emit()
      }
      setTranslator(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.locale;
        this.locale = Rk, this.emit()
      }
      dispose() {
        this.signatures = null, super.dispose()
      }
      isEnabled() {
        return null !== this.signatures
      }
      buildSnapshot() {
        var kk;
        const Rk = null !== (kk = this.signatures) && void 0 !== kk ? kk : [],
          jk = new Intl.DateTimeFormat(this.locale, {
            dateStyle: "medium"
          }),
          rk = [...Rk].sort(((kk, Rk) => Number(null !== Rk.autographRank) - Number(null !== kk.autographRank) || Rk.autographSignedAtMs - kk.autographSignedAtMs)).map((kk => ({
            key: `${kk.autographSignedAtMs}|${kk.autographSignerName}`,
            name: (0, hr.d)(kk.autographSignerName, !gr.featureFlags.canSeeRealPlayerNames),
            rank: null === kk.autographRank ? null : Wr(kk.autographRank),
            signedOn: jk.format(kk.autographSignedAtMs)
          })));
        return {
          enabled: this.isEnabled(),
          open: this.open,
          entries: rk,
          total: rk.length,
          rankTotal: rk.filter((kk => null !== kk.rank)).length
        }
      }
    }
    const Mr = "skyblockHudView",
      kY = () => {},
      RY = {
        getItem: () => null,
        setItem: kY,
        removeItem: kY
      };
    class jY {
      constructor(kk) {
        let {
          translate: Rk,
          translateWithIcons: jk,
          setMenuOpen: rk = kY,
          dismissMenu: Yk = () => {
            rk(!1)
          },
          publishSkills: Qk = kY,
          publishQuests: wk = kY,
          publishQuestNotification: Tk = kY,
          publishDungeons: ck = kY,
          publishCollections: yk = kY,
          publishMap: Uk = kY,
          publishHud: Ck = kY,
          publishPortalTransit: Ek = kY,
          publishDailyReward: Gk = kY,
          publishMailbox: Lk = kY,
          publishQuestGraph: Dk = kY,
          publishForge: bk = kY,
          publishSmuggler: Bk = kY,
          publishKeepersChair: Ik = kY,
          publishReachLog: dk = kY,
          publishLampLight: lk = kY,
          publishMagmaward: qk = kY,
          publishGlowtide: nk = kY,
          publishGlowMeter: Kk = kY,
          publishHushWait: ak = kY,
          publishPassage: pk = kY,
          publishTideCharts: zk = kY,
          publishRegulars: Fk = kY,
          publishHiddenWaters: Hk = kY,
          publishDialogue: Zk = kY,
          publishAutographs: tk = kY,
          isLoadingScreenUp: Xk = () => !1,
          onDailyRewardCoinLanded: xk = kY,
          onDailyRewardStarted: Jk = kY,
          onDailyRewardFinished: Nk = kY,
          onDailyRewardItemLanded: vk = kY,
          onMailboxStarted: fk = kY,
          journeyStorage: ik = RY,
          requestTracking: Vk = kY,
          requestTravel: sk = kY,
          requestDungeonEnter: uk = kY,
          requestQuestJump: Pk = kY,
          requestQuestArrive: mk = kY,
          requestForge: hk = kY,
          requestSmuggle: gk = kY,
          requestKeepersChairAim: ek = kY,
          requestReachLogOpen: Wk = kY,
          requestLampLight: Ok = kY,
          requestDialogue: Mk = kY
        } = kk;
        this.navigation = void 0, this.map = void 0, this.compass = new Sk, this.skills = void 0, this.quests = void 0, this.dungeons = void 0, this.collections = void 0, this.questGraph = void 0, this.forge = void 0, this.smuggler = void 0, this.keepersChair = void 0, this.reachLog = void 0, this.lampLight = void 0, this.passage = void 0, this.tideCharts = void 0, this.regulars = void 0, this.hiddenWaters = void 0, this.autographs = void 0, this.portalTransit = void 0, this.dailyReward = void 0, this.mailbox = void 0, this.magmaward = void 0, this.glowtide = void 0, this.glowMeter = void 0, this.hushWait = void 0, this.dialogue = void 0, this.panels = void 0, this.setMenuOpen = void 0, this.hudSnapshot = null, this.openingPanel = null, this.publishHud = void 0, this.resolveItemName = kk => kk, this.close = () => {
          for (const kk of this.panels) kk.close()
        }, this.setMenuOpen = rk, this.publishHud = Ck, this.portalTransit = new qj(Ek, ik), this.magmaward = new lr(qk), this.glowtide = new qr(nk), this.glowMeter = new Kr(Kk), this.hushWait = new pr(ak), this.dailyReward = new aj(Gk, (() => Xk() || null !== this.portalTransit.getSnapshot() || null !== this.quests.getNotificationSnapshot() || null !== this.mailbox.getSnapshot()), (kk => {
          this.quests.setNotificationsHeld(kk)
        }), (() => {
          null !== this.hudSnapshot && this.publishHud(this.getHudSnapshot())
        }), xk, Jk, Nk, vk);
        const kR = kk => {
          this.panels.some((kk => kk.isOpen())) || (kk ? Yk() : this.setMenuOpen(!1))
        };
        this.skills = new uR(Qk, Date.now, (() => {
          this.beforePanelOpen(this.skills)
        }), Rk, void 0, void 0, kR), this.quests = new eR(wk, Vk, Rk, (() => {
          this.beforePanelOpen(this.quests)
        }), void 0, void 0, kR, Tk), this.dungeons = new MR(ck, Rk, (() => {
          this.beforePanelOpen(this.dungeons)
        }), void 0, kR, uk), this.collections = new dj(yk, Rk, (() => {
          this.beforePanelOpen(this.collections)
        }), kR), this.map = new Ak(Uk, sk, Rk, (() => {
          this.beforePanelOpen(this.map)
        }), kR), this.questGraph = new xj(Dk, Rk, (() => {
          this.beforePanelOpen(this.questGraph)
        }), kR, Pk, mk, ik), this.forge = new Rr(bk, Rk, (() => {
          this.beforePanelOpen(this.forge)
        }), kR, hk), this.smuggler = new Yr(Bk, Rk, (() => {
          this.beforePanelOpen(this.smuggler)
        }), kR, gk), this.lampLight = new Ir(lk, Rk, Ok), this.keepersChair = new Ar(Ik, Rk, (() => {
          this.beforePanelOpen(this.keepersChair)
        }), (kk => {
          this.lampLight.onChairClosed(), kR(kk)
        }), ek), this.reachLog = new br(dk, Rk, (() => {
          this.beforePanelOpen(this.reachLog)
        }), kR, Wk), this.passage = new yr(pk, Rk, (() => {
          this.beforePanelOpen(this.passage)
        }), kR), this.tideCharts = new xr(zk, Rk, (() => {
          this.beforePanelOpen(this.tideCharts)
        }), kR), this.regulars = new ir(Fk, Rk, (() => {
          this.beforePanelOpen(this.regulars)
        }), (kk => {
          this.regulars.takeReturnToReachLog() && !kk && null === this.openingPanel && this.reachLog.isOpen() && this.reachLog.close(), kR(kk)
        })), this.hiddenWaters = new sr(Hk), this.dialogue = new Pr(Zk, Rk, (() => {
          this.beforePanelOpen(this.dialogue)
        }), kR, Mk), this.autographs = new Or(tk, (() => {
          this.beforePanelOpen(this.autographs)
        }), kR), this.mailbox = new Hj(Lk, (() => Xk() || null !== this.portalTransit.getSnapshot() || null !== this.dailyReward.getSnapshot()), fk), this.quests.translateWithIcons = null !== jk && void 0 !== jk ? jk : null, this.skills.onLevelUp = kk => {
          this.quests.notify(kk)
        }, this.panels = [this.map, this.skills, this.quests, this.dungeons, this.collections, this.questGraph, this.forge, this.smuggler, this.keepersChair, this.reachLog, this.passage, this.tideCharts, this.regulars, this.dialogue, this.autographs], this.navigation = new VR(this.map, this.quests, this.compass, Rk)
      }
      getHudSnapshot() {
        const kk = this.hudSnapshot,
          Rk = this.dailyReward.getHeldCoins();
        return null === kk || Rk <= 0 || !("hudPurseCoins" in kk) ? kk : {
          ...kk,
          hudPurseCoins: Math.max(0, kk.hudPurseCoins - Rk)
        }
      }
      receiveHud(kk) {
        this.hudSnapshot = kk, this.publishHud(this.getHudSnapshot())
      }
      beforePanelOpen(kk) {
        this.setMenuOpen(!0);
        const Rk = kk === this.regulars && this.regulars.isOverReachLog();
        this.openingPanel = kk;
        for (const jk of this.panels) jk === kk || Rk && jk === this.reachLog || jk.close();
        this.openingPanel = null
      }
      setTranslator(kk, Rk, jk) {
        let rk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Rk => this.resolveItemName(Rk, kk);
        this.quests.translateWithIcons = null !== jk && void 0 !== jk ? jk : null, this.navigation.setTranslator(kk, Rk), this.lampLight.setTranslator(kk, Rk), this.mailbox.setItemName(rk);
        for (const Yk of this.panels) Yk.setTranslator(kk, Rk, rk)
      }
      dispose() {
        this.navigation.dispose(), this.compass.dispose(), this.portalTransit.dispose(), this.dailyReward.dispose(), this.mailbox.dispose(), this.magmaward.dispose(), this.glowtide.dispose(), this.glowMeter.dispose(), this.hushWait.dispose(), this.lampLight.dispose();
        for (const kk of this.panels) kk.dispose()
      }
    }
    var rY = jk(1383),
      YY = jk.n(rY),
      QY = jk(21),
      wY = jk(42236),
      TY = jk(6423),
      cY = jk(2757),
      yY = jk(2571),
      UY = jk(39137),
      AY = jk(1528),
      CY = jk(1963),
      EY = jk(1413);

    function GY(kk) {
      let {
        controller: Rk,
        minimap: jk,
        children: rk
      } = kk;
      const Yk = (0, CY.h)(Mr, Rk.getHudSnapshot()),
        [Qk, wk] = (0, nk.useState)(Rk.skills.getSnapshot().overallLevel);
      (0, CY.e)(sR, (kk => {
        wk(kk.overallLevel)
      }));
      const Tk = (0, nk.useRef)(null);
      (0, CY.e)(Kj, (kk => {
        ! function(kk, Rk) {
          if (null === kk || "function" !== typeof kk.animate) return;
          const jk = Rk ? 1.35 : 1.15;
          kk.animate([{
            transform: "scale(1)"
          }, {
            transform: `scale(${jk})`
          }, {
            transform: "scale(1)"
          }], {
            duration: Rk ? 320 : 160,
            easing: "ease-out"
          }), kk.classList.toggle("Receiving", !Rk), Rk && (kk.classList.remove("Shine"), kk.offsetWidth, kk.classList.add("Shine"))
        }(Tk.current, kk)
      }));
      const {
        t: ck
      } = (0, AY.D)(), {
        isTouchScreen: yk
      } = (0, QY.p)(["isTouchScreen"]), [Uk, Ak] = (0, nk.useState)(null);
      return (0, TY.p)(Uk, ".SkyblockRightHud"), null !== Yk || jk ? (0, EY.jsx)(wY.f, {
        placement: "topRight",
        children: (0, EY.jsxs)("div", {
          className: YY()("SkyblockRightHud", {
            TouchScreen: yk
          }),
          children: [jk, null !== Yk && (0, EY.jsxs)("div", {
            ref: Ak,
            className: "SkyblockRightHudCard",
            children: ["hudHelpText" in Yk ? (0, EY.jsx)("div", {
              className: "SkyblockHudHelp",
              children: Yk.hudHelpText
            }) : (0, EY.jsxs)(EY.Fragment, {
              children: [(0, EY.jsxs)("div", {
                className: "SkyblockHudStatus",
                children: [(0, EY.jsxs)("span", {
                  className: "SkyblockHudIdentity",
                  children: [(0, EY.jsx)("strong", {
                    style: {
                      color: Ck.B.cyanUiText
                    },
                    children: ck(Yk.hudZoneNameKey)
                  }), null !== Qk && (0, EY.jsx)("span", {
                    style: {
                      color: Ck.B.goldUiText
                    },
                    children: ck("skyblockGame:level", {
                      level: (0, UY.g)(Qk)
                    })
                  })]
                }), (0, EY.jsxs)("span", {
                  className: "SkyblockHudCoins",
                  ref: Tk,
                  children: [(0, EY.jsx)("span", {
                    "aria-hidden": "true",
                    children: (0, EY.jsx)(cY.c, {
                      itemName: "Gold Coin",
                      amount: 0
                    })
                  }), (0, UY.g)(Yk.hudPurseCoins)]
                })]
              }), Yk.hudClockText.length > 0 && (0, EY.jsx)("div", {
                className: "SkyblockHudClock",
                children: (0, EY.jsx)(yY.e, {
                  text: Yk.hudClockText
                })
              })]
            }), rk, "hudZoneNameKey" in Yk && (0, EY.jsx)("div", {
              className: "SkyblockHudAddress",
              children: "www.bloxd.io"
            })]
          })]
        })
      }) : null
    }
    var LY = jk(66619);

    function DY(kk) {
      let {
        controller: Rk
      } = kk;
      const {
        t: jk
      } = (0, AY.D)();
      return (0, EY.jsx)("div", {
        className: "SkyblockMapPlayer",
        ref: Rk.display.mountPlayer,
        title: jk("skyblockGame:mapYouAreHere"),
        children: (0, EY.jsx)(LY.e, {
          icon: "player"
        })
      })
    }
    const bY = jk(66789),
      BY = Object.fromEntries(bY.keys().map((kk => [kk.replace(/^\.\/(.*)\.png$/, "$1"), bY(kk)])));

    function IY(kk, Rk) {
      var jk;
      return null !== (jk = BY[kk]) && void 0 !== jk ? jk : BY[Rk]
    }

    function dY(kk) {
      let {
        imageKey: Rk,
        fallbackImageKey: jk,
        geometryKey: rk,
        alt: Yk,
        className: Qk
      } = kk;
      const [wk, Tk] = (0, nk.useState)((() => function(kk, Rk) {
        return [{
          id: 0,
          imageKey: kk,
          geometryKey: Rk,
          phase: "shown"
        }]
      }(Rk, rk))), ck = function(kk, Rk, jk) {
        const rk = kk[kk.length - 1];
        if (rk.imageKey === Rk && rk.geometryKey === jk) return kk;
        const Yk = {
          id: rk.id + 1,
          imageKey: Rk,
          geometryKey: jk,
          phase: "entering"
        };
        return rk.geometryKey === jk ? [{
          ...rk,
          phase: "leaving"
        }, Yk] : [Yk]
      }(wk, Rk, rk);
      return ck !== wk && Tk(ck), (0, EY.jsx)(EY.Fragment, {
        children: ck.map((kk => (0, EY.jsx)("img", {
          className: YY()("SkyblockMapTerrainImage", Qk, {
            Entering: "entering" === kk.phase,
            Leaving: "leaving" === kk.phase
          }),
          src: IY(kk.imageKey, jk),
          alt: "leaving" === kk.phase ? "" : Yk,
          onAnimationEnd: () => {
            Tk((Rk => function(kk, Rk) {
              return kk.flatMap((kk => kk.id !== Rk ? [kk] : "leaving" === kk.phase ? [] : [{
                ...kk,
                phase: "shown"
              }]))
            }(Rk, kk.id)))
          }
        }, kk.id)))
      })
    }
    var lY = jk(6988),
      SY = jk(1970);

    function qY(kk) {
      if ("Tab" !== kk.key) return;
      const Rk = Array.from(kk.currentTarget.querySelectorAll('[role="button"][tabindex="0"], button:not(:disabled)')),
        jk = Rk.indexOf(document.activeElement);
      var rk;
      if (kk.shiftKey && jk <= 0) kk.preventDefault(), null === (rk = Rk.at(-1)) || void 0 === rk || rk.focus();
      else if (!kk.shiftKey && (-1 === jk || jk === Rk.length - 1)) {
        var Yk;
        kk.preventDefault(), null === (Yk = Rk[0]) || void 0 === Yk || Yk.focus()
      }
    }

    function nY() {
      const kk = (0, nk.useRef)(null);
      return (0, nk.useCallback)((Rk => {
        var jk;
        Rk ? (kk.current = document.activeElement, Rk.focus()) : null === (jk = kk.current) || void 0 === jk || jk.focus()
      }), [])
    }

    function KY(kk) {
      let {
        percent: Rk,
        label: jk,
        levelUpToken: rk,
        colour: Yk
      } = kk;
      return (0, EY.jsxs)("div", {
        className: "SkillProgressBar",
        role: "progressbar",
        "aria-label": jk,
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": Rk,
        "aria-valuetext": jk,
        children: [(0, EY.jsx)("div", {
          className: "SkillProgressBarFill",
          style: {
            transform: `scaleX(${Rk/100})`
          }
        }), null !== rk && void 0 !== rk && (0, EY.jsx)("div", {
          className: "SkillProgressBarLevelUp",
          style: {
            "--skill-colour": Yk
          }
        }, rk)]
      })
    }

    function aY(kk) {
      let {
        mount: Rk
      } = kk;
      return (0, EY.jsx)("div", {
        className: "SkyblockSearchArea",
        ref: Rk,
        hidden: !0,
        children: (0, EY.jsxs)("svg", {
          viewBox: "0 0 100 100",
          preserveAspectRatio: "none",
          children: [(0, EY.jsx)("path", {
            className: "SkyblockSearchAreaShadow"
          }), (0, EY.jsx)("path", {
            className: "SkyblockSearchAreaDashes"
          })]
        })
      })
    }

    function pY(kk, Rk, jk, rk) {
      (0, nk.useLayoutEffect)((() => {
        const Yk = kk.current;
        if (!jk || null === Rk || void 0 === Rk || !Rk.local || !Yk) return;
        const Qk = Array.from(Yk.querySelectorAll(".SkyblockMapNode")),
          wk = [...Rk.points, ...Rk.portals],
          Tk = () => {
            const kk = Yk.clientWidth,
              jk = Yk.clientHeight,
              Tk = Qk.map(((Yk, Qk) => {
                const Tk = wk[Qk];
                return {
                  id: Tk.id,
                  portal: Qk >= Rk.points.length,
                  x: Tk.position[0] * kk / 100,
                  y: Tk.position[1] * jk / 100,
                  width: Yk.offsetWidth / rk,
                  height: Yk.offsetHeight / rk
                }
              })),
              ck = new Map(wk.map(((kk, Rk) => [kk.id, Qk[Rk]])));
            for (const Rk of function(kk, Rk, jk) {
                const rk = [],
                  Yk = [...kk].sort(((kk, Rk) => Number(Rk.portal) - Number(kk.portal) || kk.id.localeCompare(Rk.id)));
                for (const Qk of Yk) {
                  const kk = kk => Math.max(Qk.width / 2, Math.min(Rk - Qk.width / 2, kk)),
                    Yk = kk => Math.max(Qk.height / 2, Math.min(jk - Qk.height / 2, kk)),
                    wk = [kk(Qk.x)],
                    Tk = [Yk(Qk.y)];
                  for (const Rk of rk) wk.push(kk(Rk.x - (Rk.width + Qk.width) / 2 - 4), kk(Rk.x + (Rk.width + Qk.width) / 2 + 4)), Tk.push(Yk(Rk.y - (Rk.height + Qk.height) / 2 - 4), Yk(Rk.y + (Rk.height + Qk.height) / 2 + 4));
                  let ck = {
                      ...Qk,
                      x: wk[0],
                      y: Tk[0]
                    },
                    yk = 1 / 0,
                    Uk = 1 / 0;
                  for (const Rk of new Set(wk))
                    for (const kk of new Set(Tk)) {
                      let jk = 0;
                      for (const wk of rk) jk += Math.max(0, (Qk.width + wk.width) / 2 + 4 - Math.abs(Rk - wk.x)) * Math.max(0, (Qk.height + wk.height) / 2 + 4 - Math.abs(kk - wk.y));
                      const Yk = (Rk - Qk.x) ** 2 + (kk - Qk.y) ** 2;
                      (jk < yk || jk === yk && Yk < Uk) && (ck = {
                        ...Qk,
                        x: Rk,
                        y: kk
                      }, yk = jk, Uk = Yk)
                    }
                  rk.push(ck)
                }
                return rk
              }(Tk, kk, jk)) {
              const kk = ck.get(Rk.id);
              kk.style.left = `${Rk.x}px`, kk.style.top = `${Rk.y}px`
            }
          };
        Tk();
        const ck = new ResizeObserver(Tk);
        ck.observe(Yk);
        for (const kk of Qk) ck.observe(kk);
        return () => {
          ck.disconnect()
        }
      }), [kk, Rk, jk, rk])
    }
    var zY = jk(66602),
      FY = jk(66590);

    function HY(kk) {
      var Rk, jk, rk, Yk;
      let {
        controller: Qk,
        navigation: wk
      } = kk;
      const Tk = (0, CY.h)(Uk, Qk.getSnapshot()),
        {
          t: ck
        } = (0, AY.D)(),
        yk = nY(),
        Ak = Tk.presentation,
        Ck = (0, nk.useRef)(null),
        Ek = (0, nk.useRef)(null),
        Gk = Boolean(Tk.open && (null === Ak || void 0 === Ak ? void 0 : Ak.local) && Ak.background),
        Lk = (0, zY.b)(Ck, Gk, `${Tk.open}|${Tk.tab}|${null===Ak||void 0===Ak||null===(Rk=Ak.background)||void 0===Rk?void 0:Rk.geometryKey}`, null !== (jk = null === Ak || void 0 === Ak || null === (rk = Ak.background) || void 0 === rk ? void 0 : rk.ratio) && void 0 !== jk ? jk : 2);
      if (pY(Ek, Ak, Tk.open, Lk.view.zoom), !Ak || !Tk.open) return null;
      const Dk = Ak.local ? Ak.background : null,
        bk = {
          "--map-ratio": String(null !== (Yk = null === Dk || void 0 === Dk ? void 0 : Dk.ratio) && void 0 !== Yk ? Yk : 2),
          backgroundColor: null === Dk || void 0 === Dk ? void 0 : Dk.colour
        },
        Bk = {
          "--map-zoom": String(Lk.view.zoom),
          transform: `translate(${100*Lk.view.x}%, ${100*Lk.view.y}%) scale(${Lk.view.zoom})`
        };
      return (0, EY.jsx)(lY.e, {
        show: Tk.open,
        close: Qk.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, EY.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockMapPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockMapTitle",
          tabIndex: -1,
          ref: yk,
          onKeyDown: qY,
          children: [(0, EY.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, EY.jsxs)("div", {
              className: "SkyblockMapTitle",
              children: [(0, EY.jsx)("h2", {
                id: "skyblockMapTitle",
                children: ck("skyblockGame:map")
              }), Ak.minimap && (0, EY.jsx)("p", {
                children: Ak.minimap.caption
              })]
            }), (0, EY.jsx)("div", {
              className: "SkyblockMapTabs",
              "data-pad-tabs": "1",
              children: ["local", "world"].map((kk => (0, EY.jsx)("button", {
                type: "button",
                "data-pad-tab": !0,
                "data-pad-selected": kk === Tk.tab ? "true" : void 0,
                className: YY()({
                  Selected: kk === Tk.tab
                }),
                "aria-pressed": kk === Tk.tab,
                onClick: () => {
                  Qk.selectTab(kk)
                },
                children: ck("local" === kk ? "skyblockGame:mapLocal" : "skyblockGame:mapWorld")
              }, kk)))
            }), (0, EY.jsx)(SY.f, {
              padIgnore: !0,
              onClick: Qk.dismiss
            })]
          }), (0, EY.jsx)("div", {
            className: "SkyblockMapBody",
            "data-pad-tab-panel": !0,
            children: (0, EY.jsxs)("div", {
              ref: Ck,
              className: YY()("SkyblockMapCanvas", {
                Local: Ak.local,
                Overview: !Ak.local,
                Zoomed: Lk.view.zoom > 1
              }),
              style: bk,
              children: [(0, EY.jsx)("div", {
                className: "SkyblockMapZoomLayer",
                style: Gk ? Bk : void 0,
                children: (0, EY.jsxs)("div", {
                  className: "SkyblockMapArea",
                  ref: Ek,
                  children: [Dk && (0, EY.jsx)(dY, {
                    className: "SkyblockMapTerrain",
                    imageKey: Dk.imageKey,
                    fallbackImageKey: Dk.fallbackImageKey,
                    geometryKey: Dk.geometryKey,
                    alt: Dk.label
                  }), Ak.local && (0, EY.jsx)(aY, {
                    mount: wk.display.mountMapSearchArea
                  }), !Ak.local && (0, EY.jsx)("svg", {
                    className: "SkyblockMapConnections",
                    viewBox: "0 0 100 100",
                    preserveAspectRatio: "none",
                    "aria-hidden": "true",
                    children: Ak.connections.map((kk => (0, EY.jsx)("line", {
                      className: YY()({
                        Explored: kk.explored
                      }),
                      x1: kk.start[0],
                      y1: kk.start[1],
                      x2: kk.end[0],
                      y2: kk.end[1]
                    }, kk.id)))
                  }), Ak.points.map((kk => {
                    const Rk = !Ak.local && kk.thumbnail ? BY[kk.thumbnail] : void 0;
                    return (0, EY.jsxs)("div", {
                      className: YY()("SkyblockMapNode", {
                        Current: kk.current
                      }),
                      style: {
                        left: `${kk.position[0]}%`,
                        top: `${kk.position[1]}%`
                      },
                      children: [(0, EY.jsxs)(SY.d, {
                        className: YY()("SkyblockMapPin", {
                          Unknown: !kk.visited,
                          Current: kk.current
                        }),
                        disabled: Tk.pending,
                        onClick: () => {
                          Qk.travel(kk.travelKind, kk.travelId)
                        },
                        children: [Rk && (0, EY.jsx)("img", {
                          className: "SkyblockMapZoneThumbnail",
                          src: Rk,
                          alt: ""
                        }), !Rk && (0, EY.jsx)("span", {
                          className: "SkyblockMapPinSymbol",
                          "aria-hidden": "true",
                          children: (0, EY.jsx)(LY.e, {
                            icon: kk.icon
                          })
                        }), (0, EY.jsx)("span", {
                          className: "SkyblockMapPinName",
                          children: kk.name
                        })]
                      }), kk.current && (0, EY.jsx)("span", {
                        className: YY()("SkyblockMapHereBadge", {
                          Above: kk.position[1] > 50
                        }),
                        children: ck("skyblockGame:mapYouAreHere")
                      })]
                    }, kk.id)
                  })), Ak.portals.map((kk => (0, EY.jsx)("div", {
                    className: "SkyblockMapNode",
                    style: {
                      left: `clamp(3rem, ${kk.position[0]}%, calc(100% - 3rem))`,
                      top: `clamp(2rem, ${kk.position[1]}%, calc(100% - 2rem))`
                    },
                    children: (0, EY.jsxs)(SY.d, {
                      className: "SkyblockMapPin",
                      disabled: Tk.pending,
                      onClick: () => {
                        Qk.travel(kk.travelKind, kk.travelId)
                      },
                      children: [(0, EY.jsx)("span", {
                        className: "SkyblockMapPinSymbol",
                        style: {
                          color: kk.colour
                        },
                        "aria-hidden": "true",
                        children: (0, EY.jsx)(LY.e, {
                          icon: kk.icon
                        })
                      }), (0, EY.jsx)("span", {
                        className: "SkyblockMapPinName",
                        children: kk.name
                      })]
                    })
                  }, kk.id))), Ak.local && (0, EY.jsx)(DY, {
                    controller: wk
                  })]
                })
              }), Gk && (0, EY.jsx)(FY.d, {
                zoom: Lk,
                zoomInLabel: ck("skyblockGame:mapZoomIn"),
                zoomOutLabel: ck("skyblockGame:mapZoomOut")
              }), (0, EY.jsx)("div", {
                className: "SkyblockMapFeedback",
                role: "status",
                "aria-live": "polite",
                children: Tk.feedback
              })]
            })
          }), (0, EY.jsxs)("footer", {
            className: "SkyblockMapFooter",
            children: [Ak.progress && (0, EY.jsxs)("div", {
              className: "SkyblockMapProgress",
              children: [(0, EY.jsx)("span", {
                children: Ak.progress
              }), (0, EY.jsx)(KY, {
                percent: Ak.percent,
                label: Ak.progress
              })]
            }), Ak.noLandmarks && (0, EY.jsx)("span", {
              children: ck("skyblockGame:mapNoLandmarks")
            }), Ak.canTravel && (0, EY.jsx)("span", {
              className: "SkyblockMapHint",
              children: ck("skyblockGame:mapTravelHint")
            })]
          })]
        })
      })
    }

    function ZY(kk) {
      let {
        view: Rk,
        controller: jk,
        navigation: rk
      } = kk;
      const {
        t: Yk
      } = (0, AY.D)(), {
        isTouchScreen: Qk
      } = (0, QY.p)(["isTouchScreen"]);
      return (0, EY.jsxs)("aside", {
        className: "SkyblockMinimap",
        "aria-label": Yk("skyblockGame:mapLocal"),
        children: [Qk && (0, EY.jsx)(SY.d, {
          className: "SkyblockMinimapOpen",
          onClick: jk.showLocal,
          children: Yk("skyblockGame:map")
        }), (0, EY.jsxs)("div", {
          className: "SkyblockMinimapFrame",
          style: {
            backgroundColor: Rk.colour
          },
          children: [(0, EY.jsxs)("div", {
            className: "SkyblockMinimapTerrain",
            ref: rk.display.mountTerrain,
            style: {
              width: Rk.width,
              height: Rk.height
            },
            children: [(0, EY.jsx)(dY, {
              imageKey: Rk.imageKey,
              fallbackImageKey: Rk.fallbackImageKey,
              geometryKey: Rk.geometryKey,
              alt: Rk.label
            }), (0, EY.jsx)(aY, {
              mount: rk.display.mountMinimapSearchArea
            }), Rk.markers.map((kk => (0, EY.jsx)("span", {
              className: "SkyblockMinimapLandmark",
              style: {
                left: `${kk.position[0]}%`,
                top: `${kk.position[1]}%`,
                color: kk.colour
              },
              title: kk.name,
              children: (0, EY.jsx)(LY.e, {
                icon: kk.icon
              })
            }, kk.id)))]
          }), (0, EY.jsx)("div", {
            className: "SkyblockMinimapPlayer",
            title: Yk("skyblockGame:mapYouAreHere"),
            children: (0, EY.jsx)(LY.e, {
              icon: "player"
            })
          })]
        }), (0, EY.jsx)("div", {
          className: "SkyblockMinimapCaption",
          children: Rk.caption
        })]
      })
    }

    function oY(kk) {
      let {
        controller: Rk
      } = kk;
      return (0, EY.jsxs)("div", {
        className: "SkyblockCompass",
        ref: Rk.display.mountCompass,
        children: [(0, EY.jsx)("span", {
          className: "SkyblockCompassArrow",
          "aria-hidden": "true",
          children: "\u25bc"
        }), (0, EY.jsx)("div", {
          className: "SkyblockCompassTrack",
          "aria-hidden": "true"
        }), (0, EY.jsx)("div", {
          className: "SkyblockCompassLabel"
        })]
      })
    }

    function tY(kk) {
      let {
        controller: Rk,
        surface: jk
      } = kk;
      const {
        t: rk
      } = (0, AY.D)(), Yk = (0, CY.h)(sR, Rk.getSnapshot()), Qk = nY();
      return Yk.enabled ? (0, EY.jsxs)(EY.Fragment, {
        children: ["hud" === jk && (0, EY.jsx)(wY.f, {
          placement: "statBars",
          children: Yk.hud && (0, EY.jsxs)("div", {
            className: "SkyblockSkillsHudCompact",
            style: {
              "--skill-colour": Yk.hud.colour
            },
            children: [(0, EY.jsx)(KY, {
              percent: Yk.hud.skill.percent,
              label: Yk.hud.skill.xp,
              levelUpToken: Yk.hud.levelUpToken,
              colour: Yk.hud.colour
            }), (0, EY.jsxs)("div", {
              className: "SkyblockSkillsHudCompactText SmallTextBold",
              children: [(0, EY.jsxs)("span", {
                children: [Yk.hud.skill.label, " \xb7 ", Yk.hud.skill.level]
              }), (0, EY.jsx)("span", {
                children: Yk.hud.gain
              })]
            })]
          })
        }), "hud" === jk && (0, EY.jsx)(wY.f, {
          children: Yk.hud && (0, EY.jsxs)("div", {
            className: "SkyblockSkillsHud",
            children: [(0, EY.jsxs)("div", {
              className: "SkyblockSkillsHudHeading",
              children: [(0, EY.jsx)("strong", {
                children: Yk.hud.skill.label
              }), (0, EY.jsx)("span", {
                children: Yk.hud.gain
              })]
            }), (0, EY.jsx)(KY, {
              percent: Yk.hud.skill.percent,
              label: Yk.hud.skill.xp,
              levelUpToken: Yk.hud.levelUpToken,
              colour: Yk.hud.colour
            }), (0, EY.jsxs)("div", {
              className: "SkyblockSkillsHudProgress",
              children: [(0, EY.jsx)("span", {
                children: Yk.hud.skill.level
              }), (0, EY.jsx)("span", {
                children: Yk.hud.skill.xp
              })]
            })]
          })
        }), "menu" === jk && (0, EY.jsx)(lY.e, {
          show: Yk.open,
          close: Rk.dismiss,
          togglePointerLock: !1,
          className: "SkyblockSkillsOverlay",
          children: (0, EY.jsxs)("section", {
            className: "SkyblockSkillsPanel",
            role: "dialog",
            "aria-modal": "true",
            "aria-labelledby": "skyblockSkillsTitle",
            tabIndex: -1,
            ref: Qk,
            onKeyDown: qY,
            children: [(0, EY.jsxs)("header", {
              className: "SkyblockSkillsHeader",
              children: [(0, EY.jsxs)("div", {
                children: [(0, EY.jsx)("h2", {
                  id: "skyblockSkillsTitle",
                  children: rk("skyblockGame:skills")
                }), (0, EY.jsx)("p", {
                  children: rk("skyblockGame:skillsIntro")
                })]
              }), (0, EY.jsx)(SY.f, {
                padIgnore: !0,
                onClick: Rk.dismiss
              })]
            }), (0, EY.jsxs)("div", {
              className: "SkyblockSkillsBody",
              children: [(0, EY.jsx)("div", {
                className: "SkyblockSkillsList",
                "data-pad-select-on-focus": !0,
                children: Yk.skills.map((kk => (0, EY.jsxs)(SY.d, {
                  className: YY()("SkyblockSkillCard", {
                    Selected: kk.selected
                  }),
                  ariaPressed: kk.selected,
                  onClick: () => {
                    Rk.select(kk.id)
                  },
                  children: [(0, EY.jsx)("div", {
                    className: "SkyblockSkillIcon",
                    children: (0, EY.jsx)(cY.c, {
                      itemName: kk.icon,
                      amount: 0
                    })
                  }), (0, EY.jsxs)("div", {
                    className: "SkyblockSkillSummary",
                    children: [(0, EY.jsxs)("div", {
                      className: "SkyblockSkillTitle",
                      children: [(0, EY.jsx)("strong", {
                        children: kk.label
                      }), (0, EY.jsx)("span", {
                        children: kk.level
                      })]
                    }), (0, EY.jsx)(KY, {
                      percent: kk.percent,
                      label: `${kk.label}: ${kk.xp}`
                    }), (0, EY.jsx)("span", {
                      className: "SkyblockSkillXp",
                      children: kk.xp
                    })]
                  })]
                }, kk.id)))
              }), Yk.detail && (0, EY.jsxs)("div", {
                className: "SkyblockSkillDetail",
                children: [(0, EY.jsx)("div", {
                  className: "SkyblockSkillDetailIcon",
                  children: (0, EY.jsx)(cY.c, {
                    itemName: Yk.detail.icon,
                    amount: 0
                  })
                }), (0, EY.jsx)("h3", {
                  children: Yk.detail.label
                }), (0, EY.jsx)("strong", {
                  className: "SkyblockSkillDetailLevel",
                  children: Yk.detail.level
                }), (0, EY.jsx)("p", {
                  children: Yk.detail.description
                }), (0, EY.jsxs)("div", {
                  className: "SkyblockSkillBenefit",
                  children: [(0, EY.jsx)("strong", {
                    children: rk("skyblockGame:currentBenefit")
                  }), (0, EY.jsx)("span", {
                    children: Yk.detail.benefit
                  })]
                }), (0, EY.jsx)(KY, {
                  percent: Yk.detail.percent,
                  label: Yk.detail.xp
                }), (0, EY.jsx)("p", {
                  children: Yk.detail.xp
                }), (0, EY.jsx)("h4", {
                  children: rk("skyblockGame:earnXp")
                }), (0, EY.jsx)("ul", {
                  children: Yk.detail.sources.map((kk => (0, EY.jsx)("li", {
                    children: kk
                  }, kk)))
                })]
              })]
            })]
          })
        })]
      }) : null
    }
    var XY = jk(1842),
      xY = jk(7851),
      JY = jk(460);

    function NY(kk) {
      let {
        item: Rk
      } = kk;
      return (0, EY.jsx)("span", {
        className: "SkyblockQuestStepIcon",
        "aria-hidden": "true",
        children: (0, EY.jsx)(cY.c, {
          itemName: Rk,
          amount: 0
        })
      })
    }

    function vY(kk) {
      let {
        name: Rk,
        percent: jk,
        progress: rk
      } = kk;
      return (0, EY.jsxs)("span", {
        className: "SkyblockQuestStepBar",
        children: [(0, EY.jsx)(KY, {
          percent: jk,
          label: `${(0,JY.Eb)(Rk)}: ${rk}`
        }), (0, EY.jsx)("span", {
          className: "SkyblockQuestStepBarLabel",
          children: rk
        })]
      })
    }

    function fY(kk) {
      let {
        subquests: Rk,
        showDescriptions: jk = !1
      } = kk;
      return (0, EY.jsx)("ul", {
        className: "SkyblockQuestChecklist",
        children: Rk.map((kk => {
          const Rk = jk && "completed" === kk.status,
            rk = (0, EY.jsxs)("li", {
              className: YY()("SkyblockQuestStep", kk.status, {
                JustFinished: kk.justFinished,
                JustUnlocked: kk.justUnlocked
              }),
              tabIndex: Rk ? 0 : void 0,
              children: [null !== kk.iconItem && (0, EY.jsx)(NY, {
                item: kk.iconItem
              }), null === kk.iconItem && (0, EY.jsx)("span", {
                className: "SkyblockQuestStepMark",
                "aria-hidden": "true",
                children: "completed" === kk.status ? "\u2713" : "skipped" === kk.status ? "\u2212" : "\u25cb"
              }), (0, EY.jsxs)("span", {
                className: "SkyblockQuestStepBody",
                children: [(0, EY.jsx)("strong", {
                  children: (0, EY.jsx)(xY.d, {
                    text: kk.name
                  })
                }), jk && !Rk && (0, EY.jsx)("span", {
                  children: (0, EY.jsx)(xY.d, {
                    text: kk.description
                  })
                }), null !== kk.barPercent && (0, EY.jsx)(vY, {
                  name: kk.name,
                  percent: kk.barPercent,
                  progress: kk.progress
                }), null === kk.barPercent && !Rk && (0, EY.jsx)("span", {
                  className: "SkyblockQuestStepStatus",
                  children: kk.statusLabel
                })]
              })]
            }, kk.id);
          return Rk ? (0, EY.jsx)(XY.c, {
            delayShow: 200,
            tooltipInner: (0, EY.jsxs)("div", {
              className: "SkyblockQuestStepTooltip",
              children: [(0, EY.jsx)("span", {
                children: (0, EY.jsx)(xY.d, {
                  text: kk.description
                })
              }), (0, EY.jsx)("strong", {
                children: kk.statusLabel
              })]
            }),
            children: rk
          }, kk.id) : rk
        }))
      })
    }

    function iY(kk) {
      let {
        quest: Rk,
        select: jk
      } = kk;
      const {
        t: rk
      } = (0, AY.D)(), Yk = Rk.focusStep;
      return (0, EY.jsxs)(SY.d, {
        className: YY()("SkyblockQuestCard", {
          Selected: Rk.selected,
          Tracked: Rk.tracked
        }),
        onClick: () => {
          jk(Rk.id)
        },
        children: [(0, EY.jsxs)("div", {
          className: "SkyblockQuestCardTitle",
          children: [(0, EY.jsx)("strong", {
            children: (0, EY.jsx)(xY.d, {
              text: Rk.name
            })
          }), Rk.tracked && (0, EY.jsx)("span", {
            className: "SkyblockQuestTrackingBadge",
            children: rk("skyblockGame:currentQuest")
          })]
        }), Yk && (0, EY.jsxs)("div", {
          className: "SkyblockQuestCardStep",
          children: [null !== Yk.iconItem && (0, EY.jsx)(NY, {
            item: Yk.iconItem
          }), (0, EY.jsx)(vY, {
            name: Yk.name,
            percent: Yk.barPercent,
            progress: Yk.progress
          })]
        }), (0, EY.jsx)("span", {
          className: "SkyblockQuestProgress",
          children: Rk.progress
        })]
      })
    }

    function VY(kk) {
      let {
        controller: Rk,
        surface: jk
      } = kk;
      const rk = (0, CY.h)(hR, Rk.getSnapshot()),
        {
          t: Yk
        } = (0, AY.D)(),
        Qk = nY();
      return rk.enabled ? (0, EY.jsxs)(EY.Fragment, {
        children: ["hud" === jk && (0, EY.jsx)(EY.Fragment, {
          children: rk.tracked && (0, EY.jsx)("div", {
            className: "SkyblockQuestTracker",
            style: mR,
            children: (0, EY.jsxs)("div", {
              className: "SkyblockQuestTrackerBody",
              children: [rk.trackedStepPulse > 0 && (0, EY.jsx)("span", {
                className: "SkyblockQuestTrackerPulse",
                "aria-hidden": "true"
              }, rk.trackedStepPulse), (0, EY.jsx)("span", {
                className: "SkyblockQuestEyebrow",
                children: Yk("skyblockGame:currentQuest")
              }), (0, EY.jsxs)("span", {
                className: "SkyblockQuestTrackerTitle",
                children: [(0, EY.jsx)("strong", {
                  children: (0, EY.jsx)(xY.d, {
                    text: rk.tracked.name
                  })
                }), null !== rk.tracked.clock && (0, EY.jsx)("span", {
                  className: "SkyblockQuestClock",
                  children: rk.tracked.clock
                })]
              }), (0, EY.jsx)(fY, {
                subquests: rk.tracked.subquests
              })]
            })
          })
        }), "menu" === jk && (0, EY.jsx)(lY.e, {
          show: rk.open,
          close: Rk.dismiss,
          togglePointerLock: !1,
          className: "SkyblockSkillsOverlay",
          children: (0, EY.jsxs)("section", {
            className: "SkyblockSkillsPanel SkyblockQuestsPanel",
            role: "dialog",
            "aria-modal": "true",
            "aria-labelledby": "skyblockQuestsTitle",
            tabIndex: -1,
            ref: Qk,
            onKeyDown: qY,
            children: [(0, EY.jsxs)("header", {
              className: "SkyblockSkillsHeader",
              children: [(0, EY.jsx)("div", {
                children: (0, EY.jsx)("h2", {
                  id: "skyblockQuestsTitle",
                  children: Yk("skyblockGame:quests")
                })
              }), (0, EY.jsx)(SY.f, {
                padIgnore: !0,
                onClick: Rk.dismiss
              })]
            }), (0, EY.jsxs)("div", {
              className: "SkyblockSkillsBody SkyblockQuestsBody",
              children: [(0, EY.jsxs)("div", {
                className: "SkyblockQuestList",
                children: [(0, EY.jsx)("h3", {
                  children: Yk("skyblockGame:current")
                }), 0 === rk.active.length && (0, EY.jsx)("p", {
                  className: "SkyblockQuestEmpty",
                  children: Yk("skyblockGame:noActiveQuests")
                }), rk.active.map((kk => (0, EY.jsx)(iY, {
                  quest: kk,
                  select: Rk.select
                }, kk.id))), (0, EY.jsx)("h3", {
                  children: (0, EY.jsxs)("button", {
                    type: "button",
                    className: YY()("SkyblockQuestSectionToggle", {
                      Expanded: rk.completedExpanded
                    }),
                    "aria-expanded": rk.completedExpanded,
                    onClick: Rk.toggleCompleted,
                    children: [(0, EY.jsx)("span", {
                      className: "SkyblockQuestSectionCaret",
                      "aria-hidden": "true"
                    }), Yk("skyblockGame:completed"), (0, EY.jsx)("span", {
                      className: "SkyblockQuestSectionCount",
                      children: rk.completed.length
                    })]
                  })
                }), rk.completedExpanded && 0 === rk.completed.length && (0, EY.jsx)("p", {
                  className: "SkyblockQuestEmpty",
                  children: Yk("skyblockGame:noCompletedQuests")
                }), rk.completedExpanded && rk.completed.map((kk => (0, EY.jsx)(iY, {
                  quest: kk,
                  select: Rk.select
                }, kk.id)))]
              }), rk.detail && (0, EY.jsxs)("div", {
                className: "SkyblockQuestDetail",
                children: [rk.detail.completed && (0, EY.jsx)("span", {
                  className: "SkyblockQuestEyebrow",
                  children: Yk("skyblockGame:completedQuest")
                }), (0, EY.jsx)("h3", {
                  children: (0, EY.jsx)(xY.d, {
                    text: rk.detail.name
                  })
                }), (0, EY.jsx)("p", {
                  className: "SkyblockQuestDescription",
                  children: (0, EY.jsx)(xY.d, {
                    text: rk.detail.description
                  })
                }), (0, EY.jsxs)("p", {
                  className: "SkyblockQuestProgress",
                  children: [rk.detail.progress, null !== rk.detail.clock && (0, EY.jsx)("span", {
                    className: "SkyblockQuestClock",
                    children: rk.detail.clock
                  })]
                }), (0, EY.jsx)(fY, {
                  subquests: rk.detail.subquests,
                  showDescriptions: !0
                }), rk.detail.tracked && (0, EY.jsx)("p", {
                  className: "SkyblockQuestTrackingStatus",
                  children: rk.detail.trackLabel
                }), !rk.detail.completed && !rk.detail.tracked && (0, EY.jsx)(SY.j, {
                  onClick: Rk.trackSelected,
                  disabled: !rk.detail.canTrack,
                  children: rk.detail.trackLabel
                }), rk.detail.canViewDialogue && (0, EY.jsx)(SY.d, {
                  className: "SkyblockQuestViewDialogue",
                  onClick: Rk.viewDialogue,
                  children: Yk("skyblockDialogue:viewDialogue")
                })]
              })]
            })]
          })
        })]
      }) : null
    }
    var sY = jk(1867),
      uY = jk(4929);

    function PY(kk, Rk, jk, rk, Yk) {
      const Qk = kk => "linear" === Yk ? kk : {
          sQ: Yk,
          point: kk
        },
        wk = {};
      for (const [Tk, ck] of rk)
        for (const [Rk, jk] of Object.entries(kk(Tk, ck, Qk))) wk[Rk] ??= {
          timeline: []
        }, wk[Rk].timeline.push(jk);
      return {
        NQ: Rk,
        loop: jk,
        fQ: wk
      }
    }
    const mY = .547,
      hY = .022,
      gY = {
        drop: -.03,
        torso: -.28,
        nod: -.4,
        arms: -2.85,
        spread: .18
      },
      eY = {
        drop: .22,
        torso: .7,
        nod: -.25,
        legs: [-.35, .25],
        arms: -1.05,
        spread: .12
      };

    function WY(kk, Rk, jk) {
      const {
        drop: rk = 0,
        shift: Yk = 0,
        torso: Qk = 0,
        nod: wk = 0,
        tilt: Tk = 0,
        legs: ck = [0, 0],
        arms: yk = 0,
        spread: Uk = 0
      } = Rk, Ak = mY * Math.cos(Qk) - hY * Math.sin(Qk), Ck = mY * Math.sin(Qk) + hY * Math.cos(Qk), Ek = jk([0, -rk, Yk]);
      return {
        LowerBody: {
          timeFraction: kk,
          position: Ek,
          rotation: jk([0, 0, 0])
        },
        UpperBody: {
          timeFraction: kk,
          position: Ek,
          rotation: jk([Qk, 0, Tk])
        },
        HeadMesh: {
          timeFraction: kk,
          position: jk([0, Ak - mY - rk, Ck - hY + Yk]),
          rotation: jk([Qk + wk, 0, Tk])
        },
        LegLeftMesh: {
          timeFraction: kk,
          rotation: jk([ck[0], 0, 0])
        },
        LegRightMesh: {
          timeFraction: kk,
          rotation: jk([ck[1], 0, 0])
        },
        ArmLeftMesh: {
          timeFraction: kk,
          rotation: jk([yk, 0, Uk])
        },
        ArmRightMesh: {
          timeFraction: kk,
          rotation: jk([yk, 0, -Uk])
        }
      }
    }

    function OY(kk, Rk, jk) {
      return PY(WY, kk, Rk, jk, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "linear")
    }

    function MY(kk) {
      return "number" === typeof kk ? [kk, kk] : kk
    }

    function kQ(kk, Rk, jk) {
      const {
        rise: rk = 0,
        shift: Yk = 0,
        torso: Qk = 0,
        twist: wk = 0,
        tilt: Tk = 0,
        nod: ck = 0,
        cock: yk = 0,
        arms: Uk = 0,
        spread: Ak = 0
      } = Rk, [Ck, Ek] = MY(Uk), [Gk, Lk] = MY(Ak);
      return {
        TorsoNode: {
          timeFraction: kk,
          position: jk([0, rk, Yk]),
          rotation: jk([Qk, wk, Tk])
        },
        HeadMesh: {
          timeFraction: kk,
          rotation: jk([ck, 0, yk])
        },
        ArmLeftMesh: {
          timeFraction: kk,
          rotation: jk([Ck, 0, Gk])
        },
        ArmRightMesh: {
          timeFraction: kk,
          rotation: jk([Ek, 0, -Lk])
        }
      }
    }
    const RQ = [1.0625, -1, 0];

    function jQ(kk) {
      return "number" === typeof kk ? [kk, kk] : kk
    }

    function rQ(kk, Rk, jk) {
      const {
        drop: rk = 0,
        shift: Yk = 0,
        torso: Qk = 0,
        tilt: wk = 0,
        nod: Tk = 0,
        cock: ck = 0,
        legs: yk = [0, 0],
        arms: Uk = 0,
        spread: Ak = 0
      } = Rk, [Ck, Ek] = jQ(Uk), [Gk, Lk] = jQ(Ak), Dk = -Qk, bk = -wk, [Bk, Ik, dk] = function(kk, Rk) {
        const [jk, rk, Yk] = [-RQ[0], RQ[1], -RQ[2]], Qk = jk * Math.cos(Rk) - rk * Math.sin(Rk), wk = jk * Math.sin(Rk) + rk * Math.cos(Rk);
        return [Qk - jk, -(wk * Math.cos(kk) - Yk * Math.sin(kk) - rk), wk * Math.sin(kk) + Yk * Math.cos(kk) - Yk]
      }(Dk, bk), lk = jk([0, -rk, Yk]);
      return {
        TorsoNode: {
          timeFraction: kk,
          position: jk([Bk, Ik - rk, dk + Yk]),
          rotation: jk([Dk, 0, bk])
        },
        HeadMesh: {
          timeFraction: kk,
          rotation: jk([-Tk, 0, -ck])
        },
        ArmLeftMesh: {
          timeFraction: kk,
          rotation: jk([-Ck, 0, -Gk])
        },
        ArmRightMesh: {
          timeFraction: kk,
          rotation: jk([-Ek, 0, Lk])
        },
        LegLeftMesh: {
          timeFraction: kk,
          position: lk,
          rotation: jk([-yk[0], 0, 0])
        },
        LegRightMesh: {
          timeFraction: kk,
          position: lk,
          rotation: jk([-yk[1], 0, 0])
        }
      }
    }
    var YQ = jk(41929),
      QQ = jk(45576),
      wQ = jk(41923);

    function TQ(kk, Rk, jk) {
      var rk, Yk;
      const Qk = function() {
          let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
          return kk + ((arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0) - kk) * jk
        },
        [wk, Tk] = null !== (rk = kk.legs) && void 0 !== rk ? rk : [0, 0],
        [ck, yk] = null !== (Yk = Rk.legs) && void 0 !== Yk ? Yk : [0, 0];
      return {
        drop: Qk(kk.drop, Rk.drop),
        shift: Qk(kk.shift, Rk.shift),
        torso: Qk(kk.torso, Rk.torso),
        nod: Qk(kk.nod, Rk.nod),
        tilt: Qk(kk.tilt, Rk.tilt),
        legs: [Qk(wk, ck), Qk(Tk, yk)],
        arms: Qk(kk.arms, Rk.arms),
        spread: Qk(kk.spread, Rk.spread)
      }
    }
    const cQ = {
        drop: .1,
        torso: .22,
        nod: -.32,
        legs: [-.2, .18],
        arms: -.75,
        spread: .32
      },
      yQ = OY(4400, !0, [
        [0, cQ],
        [.16, {
          ...cQ,
          drop: .06,
          torso: .16,
          arms: -.85
        }],
        [.3, cQ],
        [.44, {
          ...cQ,
          drop: .06,
          torso: .16,
          arms: -.85
        }],
        [.56, TQ(cQ, gY, .7)],
        [.66, TQ(cQ, gY, .78)],
        [.74, TQ(cQ, eY, .65)],
        [.86, {
          ...cQ,
          drop: .14
        }],
        [1, cQ]
      ], "catmull-rom-spline"),
      UQ = {
        ...cQ,
        drop: .14,
        torso: .3,
        spread: .4
      },
      AQ = {
        rise: .15,
        torso: .15,
        nod: -.25,
        arms: -.6,
        spread: .35
      },
      CQ = {
        drop: .06,
        torso: .18,
        nod: -.25,
        legs: [-.12, .1],
        arms: -.45,
        spread: .45
      },
      EQ = {
        caveGolem: yQ,
        magmaGolem: OY(3600, !0, [
          [0, UQ],
          [.12, {
            ...UQ,
            tilt: .08,
            drop: .11
          }],
          [.26, {
            ...UQ,
            tilt: -.08
          }],
          [.4, {
            ...UQ,
            tilt: .06,
            drop: .11
          }],
          [.52, TQ(UQ, gY, .9)],
          [.62, TQ(UQ, eY, .8)],
          [.7, TQ(UQ, eY, .45)],
          [.78, TQ(UQ, eY, .85)],
          [.9, {
            ...UQ,
            drop: .17
          }],
          [1, UQ]
        ], "catmull-rom-spline"),
        frostWraith: function(kk, Rk, jk) {
          return PY(kQ, kk, Rk, jk, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "linear")
        }(4800, !0, [
          [0, AQ],
          [.14, {
            ...AQ,
            rise: .25,
            tilt: .06
          }],
          [.28, {
            ...AQ,
            rise: .12,
            tilt: -.04
          }],
          [.42, {
            ...AQ,
            rise: .24,
            tilt: .04
          }],
          [.54, {
            ...AQ,
            rise: .22,
            twist: .2,
            arms: [-.3, -1.6],
            spread: [.4, .05]
          }],
          [.64, {
            ...AQ,
            rise: .26,
            twist: .2,
            torso: .05,
            arms: [-.3, -1.9],
            spread: [.4, .05]
          }],
          [.72, {
            ...AQ,
            rise: .1,
            twist: .22,
            torso: .35,
            nod: -.1,
            arms: [-.25, -1.1],
            spread: [.4, -.05]
          }],
          [.86, {
            ...AQ,
            rise: .16,
            tilt: -.04
          }],
          [1, AQ]
        ], "catmull-rom-spline"),
        tikiTerror: function(kk, Rk, jk) {
          return PY(rQ, kk, Rk, jk, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "linear")
        }(4400, !0, [
          [0, CQ],
          [.16, {
            ...CQ,
            drop: .02,
            torso: .12,
            arms: -.55,
            spread: .52
          }],
          [.3, CQ],
          [.44, {
            ...CQ,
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
            ...CQ,
            drop: .1
          }],
          [1, CQ]
        ], "catmull-rom-spline")
      },
      GQ = {
        golem: "caveGolem",
        wraith: "frostWraith",
        tiki: "tikiTerror"
      },
      LQ = {
        "Cave Golem": "caveGolem",
        "Magma Golem": "magmaGolem"
      },
      DQ = Object.fromEntries(Object.entries(EQ).map((kk => {
        let [Rk, jk] = kk;
        return [Rk, (0, wQ.d)((0, YQ.f)(jk), Rk)]
      })));

    function bQ(kk) {
      const Rk = function(kk) {
        var Rk;
        const jk = (0, QQ.d)(kk).poseRig;
        return null !== (Rk = LQ[kk]) && void 0 !== Rk ? Rk : void 0 === jk ? null : GQ[jk]
      }(kk);
      return null === Rk ? null : DQ[Rk]
    }

    function BQ(kk) {
      return {
        "--difficulty-colour": kk
      }
    }
    const IQ = (0, nk.lazy)((() => (0, uY.e)(jk.e(301).then((() => jk(68712))), (kk => kk.MobPreview))));

    function dQ(kk) {
      var Rk, jk, rk;
      let {
        picker: Yk,
        controller: Qk
      } = kk;
      const {
        t: wk
      } = (0, AY.D)(), Tk = nY(), {
        page: ck
      } = Yk;
      return (0, EY.jsxs)("section", {
        className: "SkyblockSkillsPanel SkyblockBossPicker",
        role: "dialog",
        "aria-modal": "true",
        "aria-labelledby": "skyblockBossPickerTitle",
        tabIndex: -1,
        ref: Tk,
        onKeyDown: kk => {
          "ArrowLeft" === kk.key ? (kk.preventDefault(), kk.stopPropagation(), Qk.previous()) : "ArrowRight" === kk.key ? (kk.preventDefault(), kk.stopPropagation(), Qk.next()) : qY(kk)
        },
        style: BQ(ck.colour),
        children: [(0, EY.jsxs)("header", {
          className: "SkyblockSkillsHeader",
          children: [(0, EY.jsx)("h2", {
            id: "skyblockBossPickerTitle",
            children: Yk.dungeonName
          }), (0, EY.jsx)(SY.f, {
            padIgnore: !0,
            onClick: Qk.dismiss
          })]
        }), (0, EY.jsxs)("div", {
          className: "SkyblockBossPickerBody",
          children: [(0, EY.jsxs)("div", {
            className: "SkyblockBossPickerStage",
            children: [(0, EY.jsx)(SY.d, {
              className: "SkyblockBossPickerTurn Previous",
              disabled: !Yk.canPrevious,
              onClick: Qk.previous,
              children: (0, EY.jsx)("span", {
                className: "SkyblockBossPickerChevron",
                children: (0, EY.jsx)(sY.e, {
                  name: "angle-up"
                })
              })
            }), (0, EY.jsxs)("div", {
              className: YY()("SkyblockBossPickerBoss", {
                Locked: !ck.unlocked
              }),
              children: [null !== ck.bossMobType && (0, EY.jsx)(nk.Suspense, {
                fallback: (0, EY.jsx)("div", {
                  className: "SkyblockBossPickerModel"
                }),
                children: (0, EY.jsx)(IQ, {
                  className: "SkyblockBossPickerModel",
                  mobType: ck.bossMobType,
                  variation: ck.bossMobVariation,
                  animation: null !== (Rk = bQ(ck.bossMobType)) && void 0 !== Rk ? Rk : void 0
                })
              }), null === ck.bossMobType && (0, EY.jsx)("div", {
                className: "SkyblockBossPickerModel SkyblockBossPickerUnknown",
                "aria-hidden": "true",
                children: "?"
              })]
            }), (0, EY.jsx)(SY.d, {
              className: "SkyblockBossPickerTurn Next",
              disabled: !Yk.canNext,
              onClick: Qk.next,
              children: (0, EY.jsx)("span", {
                className: "SkyblockBossPickerChevron",
                children: (0, EY.jsx)(sY.e, {
                  name: "angle-up"
                })
              })
            })]
          }), (0, EY.jsxs)("div", {
            className: "SkyblockBossPickerCaption",
            children: [(0, EY.jsxs)("span", {
              className: "SkyblockBossPickerDifficulty",
              children: [ck.beaten && (0, EY.jsx)("span", {
                "aria-hidden": "true",
                children: "\u2713 "
              }), ck.label]
            }), (0, EY.jsx)("strong", {
              className: "SkyblockBossPickerName",
              children: null !== (jk = ck.bossName) && void 0 !== jk ? jk : "???"
            }), (0, EY.jsxs)("span", {
              className: YY()("SkyblockBossPickerRecord", {
                Locked: null !== ck.lockedHint
              }),
              children: [null !== ck.lockedHintHighlight && (0, EY.jsxs)(EY.Fragment, {
                children: [ck.lockedHintHighlight.before, (0, EY.jsxs)("span", {
                  className: "SkyblockDifficulty",
                  style: BQ(ck.lockedHintHighlight.colour),
                  children: [null !== ck.lockedHintHighlight.icon && (0, EY.jsx)("span", {
                    className: "SkyblockBossPickerHintIcon",
                    "aria-hidden": "true",
                    children: (0, EY.jsx)(cY.c, {
                      itemName: ck.lockedHintHighlight.icon,
                      amount: 0
                    })
                  }), ck.lockedHintHighlight.name]
                }), ck.lockedHintHighlight.after]
              }), null === ck.lockedHintHighlight && (null !== (rk = ck.lockedHint) && void 0 !== rk ? rk : ck.summary)]
            })]
          }), (0, EY.jsx)("div", {
            className: "SkyblockBossPickerDots",
            "aria-hidden": "true",
            children: Yk.pages.map((kk => (0, EY.jsx)("span", {
              className: YY()("SkyblockBossPickerDot", {
                Current: kk.current,
                Locked: !kk.unlocked
              }),
              style: BQ(kk.colour)
            }, kk.difficulty)))
          }), (0, EY.jsx)(SY.q, {
            className: "SkyblockBossPickerFight",
            disabled: !ck.unlocked,
            onClick: Qk.enter,
            children: wk("skyblockGame:dungeonFight")
          })]
        })]
      })
    }

    function lQ(kk) {
      let {
        dungeon: Rk,
        select: jk
      } = kk;
      return (0, EY.jsxs)(SY.d, {
        className: YY()("SkyblockDungeonCard", {
          Selected: Rk.selected
        }),
        onClick: () => {
          jk(Rk.id)
        },
        children: [(0, EY.jsxs)("div", {
          className: "SkyblockDungeonCardTitle",
          children: [(0, EY.jsx)("strong", {
            children: Rk.name
          }), (0, EY.jsx)("span", {
            children: Rk.beatenSummary
          })]
        }), (0, EY.jsx)("div", {
          className: "SkyblockDungeonChips",
          children: Rk.difficulties.map((kk => (0, EY.jsxs)("span", {
            className: YY()("SkyblockDungeonChip", "SkyblockDifficulty", {
              Beaten: kk.beaten
            }),
            style: BQ(kk.colour),
            title: kk.summary,
            children: [kk.beaten && (0, EY.jsx)("span", {
              "aria-hidden": "true",
              children: "\u2713 "
            }), kk.label]
          }, kk.difficulty)))
        })]
      })
    }

    function SQ(kk) {
      let {
        controller: Rk
      } = kk;
      const jk = (0, CY.h)(OR, Rk.getSnapshot()),
        {
          t: rk
        } = (0, AY.D)(),
        Yk = nY();
      return jk.enabled ? (0, EY.jsxs)(lY.e, {
        show: jk.open,
        close: Rk.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: [jk.picker && (0, EY.jsx)(dQ, {
          picker: jk.picker,
          controller: Rk
        }), !jk.picker && (0, EY.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockDungeonsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockDungeonsTitle",
          tabIndex: -1,
          ref: Yk,
          onKeyDown: qY,
          children: [(0, EY.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, EY.jsxs)("div", {
              children: [(0, EY.jsx)("h2", {
                id: "skyblockDungeonsTitle",
                children: rk("skyblockGame:dungeons")
              }), (0, EY.jsx)("p", {
                children: rk("skyblockGame:dungeonsIntro")
              })]
            }), (0, EY.jsx)(SY.f, {
              padIgnore: !0,
              onClick: Rk.dismiss
            })]
          }), (0, EY.jsxs)("div", {
            className: "SkyblockSkillsBody SkyblockDungeonsBody",
            children: [(0, EY.jsx)("div", {
              className: "SkyblockDungeonList",
              children: jk.dungeons.map((kk => (0, EY.jsx)(lQ, {
                dungeon: kk,
                select: Rk.select
              }, kk.id)))
            }), jk.detail && (0, EY.jsxs)("div", {
              className: "SkyblockDungeonDetail",
              children: [(0, EY.jsx)("h3", {
                children: jk.detail.name
              }), (0, EY.jsx)("ul", {
                className: "SkyblockDungeonRecords",
                children: jk.detail.difficulties.map((kk => (0, EY.jsxs)("li", {
                  className: YY()("SkyblockDungeonRecord", {
                    Beaten: kk.beaten
                  }),
                  children: [(0, EY.jsxs)("span", {
                    className: "SkyblockDungeonRecordName SkyblockDifficulty",
                    style: BQ(kk.colour),
                    children: [kk.beaten && (0, EY.jsx)("span", {
                      "aria-hidden": "true",
                      children: "\u2713 "
                    }), kk.label]
                  }), (0, EY.jsx)("span", {
                    className: "SkyblockDungeonRecordSummary",
                    children: kk.summary
                  })]
                }, kk.difficulty)))
              })]
            })]
          })]
        })]
      }) : null
    }

    function qQ(kk) {
      let {
        collection: Rk,
        select: jk
      } = kk;
      return (0, EY.jsxs)(SY.d, {
        className: YY()("SkyblockSkillCard", "SkyblockCollectionCard", {
          Selected: Rk.selected,
          Locked: Rk.locked
        }),
        ariaPressed: Rk.selected,
        onClick: () => {
          jk(Rk.id)
        },
        children: [(0, EY.jsx)("div", {
          className: "SkyblockSkillIcon",
          children: (0, EY.jsx)(cY.c, {
            itemName: Rk.icon,
            amount: 0
          })
        }), (0, EY.jsxs)("div", {
          className: "SkyblockSkillSummary",
          children: [(0, EY.jsxs)("div", {
            className: "SkyblockSkillTitle",
            children: [(0, EY.jsx)("strong", {
              children: Rk.name
            }), (0, EY.jsx)("span", {
              children: Rk.tier
            })]
          }), (0, EY.jsx)(KY, {
            percent: Rk.percent,
            label: `${Rk.name}: ${Rk.progress}`
          }), (0, EY.jsx)("span", {
            className: "SkyblockSkillXp",
            children: Rk.progress
          })]
        })]
      })
    }

    function nQ(kk) {
      let {
        collection: Rk
      } = kk;
      const {
        t: jk
      } = (0, AY.D)();
      return (0, EY.jsxs)("div", {
        className: "SkyblockSkillDetail SkyblockCollectionDetail",
        children: [(0, EY.jsx)("div", {
          className: "SkyblockSkillDetailIcon",
          children: (0, EY.jsx)(cY.c, {
            itemName: Rk.icon,
            amount: 0
          })
        }), (0, EY.jsx)("h3", {
          children: Rk.name
        }), (0, EY.jsx)("strong", {
          className: "SkyblockSkillDetailLevel",
          children: Rk.tier
        }), (0, EY.jsx)("p", {
          children: Rk.locked ? jk("skyblockGame:collectionLocked") : Rk.count
        }), null !== Rk.nextReward && (0, EY.jsxs)("div", {
          className: "SkyblockSkillBenefit",
          children: [(0, EY.jsx)("strong", {
            children: jk("skyblockGame:collectionNextReward")
          }), (0, EY.jsx)("span", {
            children: Rk.nextReward
          })]
        }), (0, EY.jsx)(KY, {
          percent: Rk.percent,
          label: Rk.progress
        }), (0, EY.jsx)("p", {
          children: Rk.progress
        })]
      })
    }

    function KQ(kk) {
      let {
        controller: Rk
      } = kk;
      const jk = (0, CY.h)(Ij, Rk.getSnapshot()),
        {
          t: rk
        } = (0, AY.D)(),
        Yk = nY();
      return jk.enabled ? (0, EY.jsx)(lY.e, {
        show: jk.open,
        close: Rk.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, EY.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockCollectionsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockCollectionsTitle",
          tabIndex: -1,
          ref: Yk,
          onKeyDown: qY,
          children: [(0, EY.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, EY.jsxs)("div", {
              children: [(0, EY.jsx)("h2", {
                id: "skyblockCollectionsTitle",
                children: rk("skyblockGame:collections")
              }), (0, EY.jsxs)("p", {
                children: [rk("skyblockGame:collectionsIntro"), " ", jk.tiersUnlocked]
              })]
            }), (0, EY.jsx)(SY.f, {
              padIgnore: !0,
              onClick: Rk.dismiss
            })]
          }), (0, EY.jsx)("div", {
            className: "SkyblockCollectionCategories",
            "data-pad-tabs": "1",
            children: jk.categories.map((kk => (0, EY.jsxs)(SY.d, {
              className: YY()("SkyblockCollectionCategory", {
                Selected: kk.selected
              }),
              ariaPressed: kk.selected,
              padTabSelected: kk.selected,
              onClick: () => {
                Rk.selectCategory(kk.id)
              },
              children: [(0, EY.jsx)("span", {
                className: "SkyblockCollectionCategoryIcon",
                children: (0, EY.jsx)(cY.c, {
                  itemName: kk.icon,
                  amount: 0
                })
              }), (0, EY.jsxs)("span", {
                className: "SkyblockCollectionCategoryText",
                children: [(0, EY.jsx)("strong", {
                  children: kk.label
                }), (0, EY.jsx)("span", {
                  children: kk.tiers
                })]
              })]
            }, kk.id)))
          }), (0, EY.jsxs)("div", {
            className: "SkyblockSkillsBody",
            "data-pad-tab-panel": !0,
            children: [(0, EY.jsx)("div", {
              className: "SkyblockSkillsList",
              "data-pad-select-on-focus": !0,
              children: jk.collections.map((kk => (0, EY.jsx)(qQ, {
                collection: kk,
                select: Rk.select
              }, kk.id)))
            }), jk.detail && (0, EY.jsx)(nQ, {
              collection: jk.detail
            })]
          })]
        })
      }) : null
    }
    const aQ = ["completed", "active", "available", "locked"],
      pQ = ["prerequisite", "acceptFirst", "sends", "awaits"];

    function zQ(kk) {
      let {
        controller: Rk
      } = kk;
      const jk = (0, CY.h)(Zj, Rk.getSnapshot()),
        {
          t: rk
        } = (0, AY.D)(),
        Yk = nY();
      return jk.enabled ? (0, EY.jsx)(lY.e, {
        show: jk.open,
        close: Rk.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, EY.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockQuestGraphPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockQuestGraphTitle",
          tabIndex: -1,
          ref: Yk,
          onKeyDown: qY,
          children: [(0, EY.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, EY.jsxs)("div", {
              children: [(0, EY.jsx)("h2", {
                id: "skyblockQuestGraphTitle",
                children: rk("skyblockDevQuests:title")
              }), (0, EY.jsx)("p", {
                children: rk("skyblockDevQuests:intro")
              })]
            }), (0, EY.jsx)(SY.f, {
              onClick: Rk.dismiss
            })]
          }), (0, EY.jsxs)("div", {
            className: "SkyblockQuestGraphLegend",
            children: [aQ.map((kk => (0, EY.jsx)("span", {
              className: YY()("SkyblockQuestGraphLegendState", kk),
              children: rk(`skyblockDevQuests:state_${kk}`)
            }, kk))), pQ.map((kk => (0, EY.jsxs)("span", {
              className: "SkyblockQuestGraphLegendEdge",
              children: [(0, EY.jsx)("svg", {
                width: "28",
                height: "8",
                "aria-hidden": "true",
                children: (0, EY.jsx)("line", {
                  className: YY()("SkyblockQuestGraphEdge", kk),
                  x1: "0",
                  y1: "4",
                  x2: "28",
                  y2: "4"
                })
              }), rk(`skyblockDevQuests:edge_${kk}`)]
            }, kk)))]
          }), (0, EY.jsx)("div", {
            className: "SkyblockQuestGraphScroll",
            children: (0, EY.jsxs)("div", {
              className: YY()("SkyblockQuestGraphCanvas", {
                Planning: jk.planning
              }),
              style: {
                width: jk.width,
                height: jk.height
              },
              children: [(0, EY.jsxs)("svg", {
                className: "SkyblockQuestGraphEdges",
                width: jk.width,
                height: jk.height,
                "aria-hidden": "true",
                children: [(0, EY.jsx)("defs", {
                  children: (0, EY.jsx)("marker", {
                    id: "skyblockQuestGraphArrow",
                    viewBox: "0 0 8 8",
                    refX: "7",
                    refY: "4",
                    markerWidth: "6",
                    markerHeight: "6",
                    orient: "auto-start-reverse",
                    children: (0, EY.jsx)("path", {
                      className: "SkyblockQuestGraphArrow",
                      d: "M 0 0 L 8 4 L 0 8 z"
                    })
                  })
                }), jk.edges.map((kk => (0, EY.jsx)("path", {
                  className: YY()("SkyblockQuestGraphEdge", kk.kind, {
                    InPlan: kk.inPlan
                  }),
                  d: kk.path,
                  markerEnd: "url(#skyblockQuestGraphArrow)"
                }, kk.key)))]
              }), jk.nodes.map((kk => (0, EY.jsxs)("button", {
                type: "button",
                className: YY()("SkyblockQuestGraphNode", kk.state, {
                  InPlan: kk.inPlan,
                  Hovered: kk.hovered
                }),
                style: {
                  left: kk.left,
                  top: kk.top,
                  width: 190,
                  height: 52
                },
                title: kk.id,
                onMouseEnter: () => {
                  Rk.hover(kk.id)
                },
                onMouseLeave: () => {
                  Rk.hover(null)
                },
                onFocus: () => {
                  Rk.hover(kk.id)
                },
                onBlur: () => {
                  Rk.hover(null)
                },
                onClick: () => {
                  Rk.jump(kk.id)
                },
                children: [(0, EY.jsx)("strong", {
                  children: kk.name
                }), (0, EY.jsx)("span", {
                  children: kk.detail
                })]
              }, kk.id)))]
            })
          })]
        })
      }) : null
    }
    const FQ = ["skyblockGame:forgeStatPower", "skyblockGame:forgeStatDamage", "skyblockGame:forgeStatSpeed", "skyblockGame:forgeStatKnockback"],
      HQ = {
        "--impact": "250ms",
        "--hold": "50ms",
        "--pop-at": `${Pj}ms`,
        "--forge-duration": "2150ms"
      },
      ZQ = Array.from({
        length: 18
      }, ((kk, Rk) => ({
        "--ember-left": `${(4+92*(.618034*Rk%1)).toFixed(1)}%`,
        "--ember-size": 3 + Rk % 3 * 2 + "px",
        "--ember-drift": 14 * (Rk % 5 - 2) + "px",
        "--ember-duration": `${(5.5+7*Rk%5*.9).toFixed(1)}s`,
        "--ember-delay": `${(-1.37*Rk%8).toFixed(2)}s`
      })));

    function oQ(kk) {
      if (kk.style.removeProperty("--part-size"), null === kk.parentElement || "wrap" === getComputedStyle(kk.parentElement).flexWrap) return;
      const Rk = [...kk.children],
        jk = getComputedStyle(kk),
        rk = parseFloat(jk.getPropertyValue("--part-size")) * parseFloat(getComputedStyle(document.documentElement).fontSize),
        Yk = (kk.clientHeight - parseFloat(jk.rowGap) * (Rk.length - 1)) / Rk.length,
        Qk = Rk.map((kk => {
          const Rk = getComputedStyle(kk),
            jk = kk.querySelector("h3"),
            Qk = kk.querySelector(".SkyblockForgeParts");
          if (null === jk || null === Qk) return rk;
          const wk = Yk - parseFloat(Rk.paddingTop) - parseFloat(Rk.paddingBottom) - jk.offsetHeight - parseFloat(getComputedStyle(jk).marginBottom),
            Tk = parseFloat(getComputedStyle(Qk).columnGap),
            ck = Qk.children.length;
          let yk = 0;
          for (let rk = 1; rk <= ck; rk++) {
            const kk = Math.ceil(ck / rk);
            yk = Math.max(yk, Math.min((Qk.clientWidth - Tk * (rk - 1)) / rk, (wk - Tk * (kk - 1)) / kk))
          }
          return yk
        }));
      kk.style.setProperty("--part-size", `${Math.floor(Math.max(rk,Math.min(...Qk)))}px`)
    }

    function tQ(kk) {
      var Rk, jk, rk, Yk, Qk;
      let {
        controller: wk
      } = kk;
      const Tk = (0, CY.h)(Mj, wk.getSnapshot()),
        {
          t: ck
        } = (0, AY.D)(),
        yk = nY(),
        Uk = function() {
          const kk = (0, nk.useRef)(null),
            Rk = (0, nk.useRef)(null);
          return (0, nk.useLayoutEffect)((() => {
            null !== kk.current && oQ(kk.current)
          })), (0, nk.useCallback)((jk => {
            var rk;
            null === (rk = Rk.current) || void 0 === rk || rk.disconnect(), Rk.current = null, kk.current = jk, null !== jk && (Rk.current = new ResizeObserver((() => {
              oQ(jk)
            })), Rk.current.observe(jk))
          }), [])
        }(),
        Ak = function(kk) {
          const Rk = (0, nk.useRef)(null);
          return (0, nk.useLayoutEffect)((() => {
            const kk = Rk.current;
            if (null !== kk) {
              kk.style.removeProperty("font-size");
              for (let Rk = 1.7; Rk > 1.1 && kk.scrollWidth > kk.clientWidth; Rk -= .1) kk.style.fontSize = Rk - .1 + "rem"
            }
          }), [kk]), (0, nk.useCallback)((kk => {
            Rk.current = kk
          }), [])
        }(null === (Rk = Tk.preview) || void 0 === Rk ? void 0 : Rk.name),
        Ek = (0, nk.useRef)(null),
        Gk = (0, nk.useRef)({}),
        Lk = Tk.forging,
        Dk = null !== (jk = null === Lk || void 0 === Lk ? void 0 : Lk.preview.tier) && void 0 !== jk ? jk : 0,
        bk = null !== (rk = null === Lk || void 0 === Lk ? void 0 : Lk.preview.named) && void 0 !== rk && rk,
        Bk = (0, nk.useMemo)((() => {
          return null === Lk ? null : {
            flames: (kk = Dk, Rk = bk, Array.from({
              length: 26 + 6 * kk + (Rk ? 20 : 0)
            }, ((kk, Rk) => {
              const jk = Rk < 6,
                rk = Math.random() * Math.PI * 2,
                Yk = jk ? 5 + 3 * Math.random() : 6 + Math.random() ** 1.3 * 8,
                Qk = Math.cos(rk) * Yk,
                wk = Math.sin(rk) * Yk - 2 - 3 * Math.random(),
                Tk = Math.random(),
                [ck, yk, Uk] = jk ? ["var(--ember-glow)", .8 + .2 * Math.random(), 1100 + 200 * Math.random()] : Tk < .15 ? ["#fff6c2", .3 + .2 * Math.random(), 350 + 150 * Math.random()] : Tk < .45 ? ["var(--tier)", .35 + .45 * Math.random(), 500 + 300 * Math.random()] : [Tk < .7 ? "var(--ember)" : "var(--ember-glow)", .35 + .5 * Math.random(), 500 + 300 * Math.random()];
              return {
                "--c": ck,
                "--x0": `${(.15*Qk).toFixed(2)}rem`,
                "--y0": `${(.15*wk).toFixed(2)}rem`,
                "--x": `${Qk.toFixed(2)}rem`,
                "--y": `${wk.toFixed(2)}rem`,
                "--spin": `${Math.round(360*(Math.random()-.5))}deg`,
                "--size": `${yk.toFixed(2)}rem`,
                "--duration": `${Math.round(Uk)}ms`,
                "--delay": `${Math.round(80*Math.random())}ms`
              }
            }))),
            sparks: gj(Dk, bk)
          };
          var kk, Rk
        }), [null === Lk || void 0 === Lk ? void 0 : Lk.id]);
      if (!Tk.enabled) return null;
      const Ik = Tk.preview,
        dk = Tk.arriving,
        lk = null !== dk && !dk.sameSword,
        Sk = null !== Ik && (0, EY.jsx)(cY.c, {
          itemName: Ik.baseSword,
          amount: 0,
          enchantmentTier: Ik.enchantmentTier
        });
      return (0, EY.jsx)(lY.e, {
        show: Tk.open,
        close: wk.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, EY.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockForgePanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockForgeTitle",
          tabIndex: -1,
          ref: yk,
          onKeyDown: qY,
          children: [(0, EY.jsx)("div", {
            className: "SkyblockForgeEmbers",
            "aria-hidden": "true",
            children: ZQ.map(((kk, Rk) => (0, EY.jsx)("span", {
              style: kk
            }, Rk)))
          }), (0, EY.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, EY.jsxs)("div", {
              children: [(0, EY.jsx)("h2", {
                id: "skyblockForgeTitle",
                children: ck("skyblockGame:forgeTitle")
              }), (0, EY.jsx)("p", {
                children: ck("skyblockGame:forgeIntro")
              })]
            }), (0, EY.jsx)(SY.f, {
              onClick: wk.dismiss
            })]
          }), (0, EY.jsxs)("div", {
            className: "SkyblockForgeBody",
            children: [(0, EY.jsx)("div", {
              ref: Uk,
              className: YY()("SkyblockForgeSlots", {
                Locked: null !== Lk
              }),
              children: Tk.slots.map((kk => (0, EY.jsxs)("div", {
                className: "SkyblockForgeSlot",
                children: [(0, EY.jsx)("h3", {
                  children: kk.label
                }), (0, EY.jsx)("div", {
                  className: "SkyblockForgeParts",
                  children: kk.parts.map((Rk => (0, EY.jsx)("button", {
                    type: "button",
                    className: YY()("SkyblockForgePart", {
                      Selected: Rk.selected,
                      Missing: Rk.placeholder
                    }),
                    disabled: Rk.placeholder,
                    title: Rk.placeholder ? ck("skyblockGame:forgePickParts") : Rk.itemName,
                    "aria-pressed": Rk.selected,
                    onClick: () => {
                      wk.select(kk.kind, Rk.material)
                    },
                    children: (0, EY.jsx)(cY.c, {
                      itemName: Rk.itemName,
                      amount: Rk.owned
                    })
                  }, Rk.material)))
                })]
              }, kk.kind)))
            }), (0, EY.jsxs)("div", {
              className: YY()("SkyblockForgeAnvil", {
                Named: null === Ik || void 0 === Ik ? void 0 : Ik.named
              }),
              style: {
                "--tier": null === Ik ? "transparent" : Ck.qb[Ik.enchantmentTier]
              },
              children: [(0, EY.jsxs)("div", {
                className: YY()("SkyblockForgeAltar", {
                  Forging: null !== Lk
                }),
                style: null === Lk ? void 0 : HQ,
                children: [(0, EY.jsxs)("div", {
                  className: YY()("SkyblockForgeMount", {
                    Arrive: null !== dk
                  }),
                  children: [null === Ik && (0, EY.jsx)("div", {
                    className: "SkyblockForgeSword Unformed",
                    children: (0, EY.jsx)(cY.c, {
                      itemName: Tk.unformedSword,
                      amount: 0
                    })
                  }), null !== Ik && (0, EY.jsx)("div", {
                    className: "SkyblockForgeGlow"
                  }), null !== Ik && null === Lk && (0, EY.jsx)("div", {
                    ref: Ek,
                    className: "SkyblockForgeFloat",
                    children: (0, EY.jsx)("div", {
                      className: "SkyblockForgeSword",
                      children: Sk
                    })
                  }), null !== Ik && (0, EY.jsx)("div", {
                    className: "SkyblockForgeAura",
                    "aria-hidden": "true",
                    children: hj.map(((kk, Rk) => (0, EY.jsx)("span", {
                      className: YY()({
                        Rune: "" !== kk.rune
                      }),
                      style: kk.style,
                      children: kk.rune
                    }, Rk)))
                  }), null !== Lk && null !== Bk && (0, EY.jsxs)(EY.Fragment, {
                    children: [(0, EY.jsx)("div", {
                      className: "SkyblockForgeFlash"
                    }), (0, EY.jsx)("div", {
                      className: "SkyblockForgeFlames",
                      children: Bk.flames.map(((kk, Rk) => (0, EY.jsx)("span", {
                        style: kk
                      }, Rk)))
                    }), (0, EY.jsx)("div", {
                      className: "SkyblockForgeSettle",
                      style: Gk.current,
                      children: (0, EY.jsx)("div", {
                        className: "SkyblockForgeSword",
                        children: Sk
                      })
                    }), (0, EY.jsx)("div", {
                      className: "SkyblockForgeHitFlash"
                    }), (0, EY.jsx)("div", {
                      className: "SkyblockForgeShock"
                    }), (Dk >= 4 || bk) && (0, EY.jsx)("div", {
                      className: "SkyblockForgeShock Echo"
                    }), (0, EY.jsx)("div", {
                      className: "SkyblockForgeSparks",
                      children: Bk.sparks.map(((kk, Rk) => (0, EY.jsx)("span", {
                        style: kk
                      }, Rk)))
                    }), (0, EY.jsx)("div", {
                      className: "SkyblockForgeSwing"
                    })]
                  })]
                }), (0, EY.jsx)("p", {
                  className: YY()("SkyblockForgeStatus", null === (Yk = Tk.status) || void 0 === Yk ? void 0 : Yk.tone),
                  children: null === (Qk = Tk.status) || void 0 === Qk ? void 0 : Qk.text
                })]
              }), null === Ik && (0, EY.jsx)("p", {
                className: YY()("SkyblockForgeName Waiting", {
                  ArriveText: lk
                }),
                children: ck(Tk.anyParts ? "skyblockGame:forgePickToPreview" : "skyblockGame:forgePickParts")
              }), null !== Ik && (0, EY.jsx)("h3", {
                ref: Ak,
                className: YY()("SkyblockForgeName", {
                  ArriveText: lk
                }),
                title: Ik.name,
                children: Ik.name
              }), (null === Ik || void 0 === Ik ? void 0 : Ik.named) && (0, EY.jsx)("span", {
                className: "SkyblockForgeSecret",
                children: ck("skyblockGame:forgeSecret")
              }), (0, EY.jsxs)(SY.q, {
                className: "SkyblockForgeButton",
                disabled: !Tk.canForge,
                title: null === Ik ? void 0 : ck("skyblockGame:forgeCoalOwned", {
                  owned: String(Tk.coalOwned)
                }),
                onClick: () => {
                  Gk.current = function(kk) {
                    const Rk = null === kk ? "none" : getComputedStyle(kk).transform,
                      jk = new DOMMatrixReadOnly("none" === Rk ? void 0 : Rk);
                    return {
                      "--settle-y": `${jk.f.toFixed(2)}px`,
                      "--settle-turn": `${(180*Math.atan2(jk.b,jk.a)/Math.PI).toFixed(2)}deg`
                    }
                  }(Ek.current), Oj(), wk.forge(!(0, tR.b)())
                },
                children: [ck("skyblockGame:forgeButton"), null !== Ik && (0, EY.jsxs)("span", {
                  className: YY()("SkyblockForgeCost", {
                    Short: Ik.coalShort
                  }),
                  children: [(0, EY.jsx)("span", {
                    className: "SkyblockForgeCoal",
                    children: (0, EY.jsx)(cY.c, {
                      itemName: Jj.b,
                      amount: 0
                    })
                  }), Ik.coalCost]
                })]
              })]
            }), (0, EY.jsxs)("div", {
              className: YY()("SkyblockForgeDetails", {
                Named: null === Ik || void 0 === Ik ? void 0 : Ik.named
              }),
              children: [(0, EY.jsx)("p", {
                className: YY()("SkyblockForgeLore", {
                  ArriveText: lk
                }),
                title: null === Ik || void 0 === Ik ? void 0 : Ik.lore,
                children: null === Ik || void 0 === Ik ? void 0 : Ik.lore
              }), (0, EY.jsxs)("dl", {
                className: YY()("SkyblockForgeStats", {
                  ArriveText: lk
                }),
                children: [null === Ik && FQ.map((kk => (0, EY.jsxs)("div", {
                  className: "SkyblockForgeStat Empty",
                  children: [(0, EY.jsx)("dt", {
                    children: ck(kk)
                  }), (0, EY.jsx)("dd", {
                    children: "\u2013"
                  })]
                }, kk))), null === Ik || void 0 === Ik ? void 0 : Ik.stats.map((kk => (0, EY.jsxs)("div", {
                  className: YY()("SkyblockForgeStat", {
                    Better: kk.better
                  }),
                  children: [(0, EY.jsx)("dt", {
                    children: kk.label
                  }), (0, EY.jsx)("dd", {
                    children: kk.value
                  })]
                }, kk.label)))]
              }), (0, EY.jsx)("ul", {
                className: YY()("SkyblockForgeEffects", {
                  ArriveText: lk
                }),
                children: null === Ik || void 0 === Ik ? void 0 : Ik.effects.map((kk => (0, EY.jsx)("li", {
                  children: kk
                }, kk)))
              })]
            })]
          })]
        })
      })
    }
    var XQ = jk(66649);

    function xQ(kk) {
      let {
        itemName: Rk,
        amount: jk,
        owned: rk
      } = kk;
      return (0, EY.jsxs)("span", {
        className: YY()("SmugglerPackPrice", {
          Short: jk > rk
        }),
        children: [(0, EY.jsx)("span", {
          className: "SmugglerPackPriceIcon",
          children: (0, EY.jsx)(cY.c, {
            itemName: Rk,
            amount: 0
          })
        }), (0, EY.jsx)("span", {
          children: (0, UY.g)(jk)
        })]
      })
    }

    function JQ(kk, Rk) {
      return Rk.justBought ? kk.justBought : Rk.soldOut ? kk.soldOut : kk.buy
    }

    function NQ(kk) {
      let {
        keys: Rk,
        deal: jk,
        pending: rk,
        boughtCount: Yk,
        onBuy: Qk
      } = kk;
      const {
        t: wk
      } = (0, AY.D)(), Tk = function(kk) {
        return kk.prices.every((kk => {
          let {
            amount: Rk,
            owned: jk
          } = kk;
          return Rk <= jk
        }))
      }(jk);
      return (0, EY.jsxs)("div", {
        className: YY()("SmugglerPackPocket", {
          Bought: jk.justBought,
          Unaffordable: !Tk,
          SoldOut: jk.soldOut && !jk.justBought
        }),
        children: [(0, EY.jsx)("span", {
          className: "SmugglerPackBuckle",
          "aria-hidden": "true"
        }), (0, EY.jsxs)("div", {
          className: "SmugglerPackGoods",
          children: [(0, EY.jsx)(cY.c, {
            itemName: jk.itemName,
            amount: 0,
            enchantmentTier: jk.enchantmentTier
          }), jk.amount > 1 && (0, EY.jsx)("span", {
            className: "SmugglerPackAmount",
            children: wk(Rk.amount, {
              amount: jk.amount
            })
          })]
        }), (0, EY.jsx)("h3", {
          children: jk.displayName
        }), (0, EY.jsxs)("div", {
          className: "SmugglerPackDeal",
          children: [(0, EY.jsx)("div", {
            className: "SmugglerPackPrices",
            children: jk.prices.map((kk => (0, EY.jsx)(xQ, {
              ...kk
            }, kk.itemName)))
          }), (0, EY.jsx)(SY.d, {
            className: "SmugglerPackBuy",
            disabled: jk.soldOut || !Tk || rk,
            onClick: () => {
              Qk(jk.slot)
            },
            children: wk(JQ(Rk, jk))
          })]
        })]
      }, jk.justBought ? Yk : 0)
    }

    function vQ(kk) {
      let {
        keys: Rk,
        open: jk,
        onDismiss: rk,
        wallet: Yk,
        deals: Qk,
        rotatesAtMs: wk,
        status: Tk,
        pending: ck,
        boughtCount: yk,
        onBuy: Uk,
        panelRef: Ak,
        onKeyDown: Ck
      } = kk;
      const {
        t: Ek
      } = (0, AY.D)(), Gk = (0, XQ.e)(Rk, wk, jk);
      return (0, EY.jsx)(lY.e, {
        show: jk,
        close: rk,
        togglePointerLock: !1,
        ignorePressesAsShown: !0,
        className: "SmugglerPackOverlay",
        children: (0, EY.jsxs)("section", {
          className: "SmugglerPackPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "smugglerPackTitle",
          tabIndex: -1,
          ref: Ak,
          onKeyDown: Ck,
          children: [(0, EY.jsx)("span", {
            className: "SmugglerPackStrap Left",
            "aria-hidden": "true"
          }), (0, EY.jsx)("span", {
            className: "SmugglerPackStrap Right",
            "aria-hidden": "true"
          }), (0, EY.jsxs)("header", {
            className: "SmugglerPackFlap",
            children: [(0, EY.jsxs)("div", {
              children: [(0, EY.jsx)("h2", {
                id: "smugglerPackTitle",
                children: Ek(Rk.title)
              }), (0, EY.jsx)("p", {
                children: Ek(Rk.intro)
              })]
            }), (0, EY.jsxs)("div", {
              className: "SmugglerPackFlapActions",
              children: [(0, EY.jsx)("div", {
                className: "SmugglerPackWallet",
                children: Yk.map((kk => {
                  let {
                    itemName: Rk,
                    amount: jk
                  } = kk;
                  return (0, EY.jsx)(xQ, {
                    itemName: Rk,
                    amount: jk,
                    owned: jk
                  }, Rk)
                }))
              }), (0, EY.jsx)(SY.f, {
                onClick: rk
              })]
            })]
          }), (0, EY.jsx)("div", {
            className: "SmugglerPackPockets",
            children: Qk.map((kk => (0, EY.jsx)(NQ, {
              keys: Rk,
              deal: kk,
              pending: ck,
              boughtCount: yk,
              onBuy: Uk
            }, kk.slot)))
          }), (0, EY.jsxs)("footer", {
            className: "SmugglerPackBedroll",
            children: [(0, EY.jsx)("span", {
              className: "SmugglerPackRotates",
              children: Gk
            }), null !== Tk && (0, EY.jsx)("span", {
              className: YY()("SmugglerPackStatus", Tk.tone),
              children: Tk.text
            })]
          })]
        })
      })
    }
    const fQ = "Doom Rivet",
      iQ = "Doom Crest",
      VQ = {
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

    function sQ(kk) {
      let {
        controller: Rk
      } = kk;
      const jk = (0, CY.h)(jr, Rk.getSnapshot()),
        rk = nY();
      return jk.enabled ? (0, EY.jsx)(vQ, {
        keys: VQ,
        open: jk.open,
        onDismiss: Rk.dismiss,
        wallet: [{
          itemName: fQ,
          amount: jk.rivetsOwned
        }, {
          itemName: iQ,
          amount: jk.crestsOwned
        }],
        deals: jk.deals.map((kk => ({
          ...kk,
          prices: [{
            itemName: fQ,
            amount: kk.rivets,
            owned: jk.rivetsOwned
          }, {
            itemName: iQ,
            amount: kk.crests,
            owned: jk.crestsOwned
          }].filter((kk => {
            let {
              amount: Rk
            } = kk;
            return Rk > 0
          }))
        }))),
        rotatesAtMs: jk.rotatesAtMs,
        status: jk.status,
        pending: jk.pending,
        boughtCount: jk.boughtCount,
        onBuy: Rk.buy,
        panelRef: rk,
        onKeyDown: qY
      }) : null
    }

    function uQ(kk) {
      let {
        phase: Rk,
        className: jk
      } = kk;
      return (0, EY.jsx)("span", {
        className: YY()("SkyblockMoon", `Moon-${Rk}`, jk),
        "aria-hidden": "true"
      })
    }

    function PQ(kk) {
      let {
        controller: Rk
      } = kk;
      const jk = (0, CY.h)(Qr, Rk.getSnapshot()),
        {
          t: rk
        } = (0, AY.D)();
      return jk.enabled ? (0, EY.jsx)(wY.f, {
        placement: "statBars",
        children: (0, EY.jsx)("button", {
          type: "button",
          tabIndex: -1,
          className: YY()("SkyblockPassageChip", jk.open && "Open"),
          "aria-label": rk("skyblockGame:passageChipLabel", {
            phase: jk.phaseName
          }),
          title: rk("skyblockGame:passageChipLabel", {
            phase: jk.phaseName
          }),
          onMouseDown: kk => {
            kk.preventDefault()
          },
          onClick: Rk.toggle,
          children: (0, EY.jsx)(uQ, {
            phase: jk.phase
          }, jk.phase)
        })
      }) : null
    }

    function mQ(kk) {
      let {
        fish: Rk
      } = kk;
      return (0, EY.jsxs)("li", {
        className: "SkyblockPassageFish",
        children: [(0, EY.jsx)("span", {
          className: "SkyblockPassageFishIcon",
          children: (0, EY.jsx)(cY.c, {
            itemName: Rk.itemName,
            amount: 0
          })
        }), (0, EY.jsxs)("span", {
          className: "SkyblockPassageFishText",
          children: [(0, EY.jsx)("span", {
            className: "SkyblockPassageFishName",
            children: Rk.displayName
          }), (0, EY.jsx)("span", {
            className: "SkyblockPassageFishWhere",
            children: Rk.where
          })]
        })]
      })
    }

    function hQ(kk) {
      let {
        controller: Rk
      } = kk;
      const jk = (0, CY.h)(Qr, Rk.getSnapshot()),
        {
          t: rk
        } = (0, AY.D)(),
        Yk = nY();
      return jk.enabled ? (0, EY.jsx)(lY.e, {
        show: jk.open,
        close: Rk.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, EY.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockPassagePanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockPassageTitle",
          tabIndex: -1,
          ref: Yk,
          onKeyDown: qY,
          children: [(0, EY.jsxs)("header", {
            className: "SkyblockPassageHeader",
            children: [(0, EY.jsx)(uQ, {
              phase: jk.phase,
              className: "SkyblockPassageHeaderMoon"
            }), (0, EY.jsxs)("div", {
              children: [(0, EY.jsx)("h2", {
                id: "skyblockPassageTitle",
                children: rk("skyblockGame:passageTitle")
              }), (0, EY.jsx)("p", {
                className: "SkyblockPassagePhase",
                children: jk.phaseName
              })]
            }), (0, EY.jsx)(SY.f, {
              padIgnore: !0,
              onClick: Rk.dismiss
            })]
          }), (0, EY.jsx)("p", {
            className: "SkyblockPassageIntro",
            children: rk("skyblockGame:passageIntro")
          }), (0, EY.jsxs)("div", {
            className: "SkyblockPassageBody",
            children: [(0, EY.jsxs)("section", {
              className: "SkyblockPassageColumn",
              children: [(0, EY.jsx)("h3", {
                children: rk("skyblockGame:passageVisiting")
              }), (0, EY.jsx)("ul", {
                className: "SkyblockPassageList",
                children: jk.visitors.map((kk => (0, EY.jsx)(mQ, {
                  fish: kk
                }, kk.itemName)))
              })]
            }), (0, EY.jsxs)("section", {
              className: "SkyblockPassageColumn",
              children: [null !== jk.resting && (0, EY.jsxs)(EY.Fragment, {
                children: [(0, EY.jsx)("h3", {
                  children: rk("skyblockGame:passageResting")
                }), (0, EY.jsx)("ul", {
                  className: "SkyblockPassageList Resting",
                  children: (0, EY.jsx)(mQ, {
                    fish: jk.resting
                  })
                })]
              }), (0, EY.jsxs)("p", {
                className: "SkyblockPassageNext",
                children: [(0, EY.jsx)(uQ, {
                  phase: jk.nextPhase
                }), (0, EY.jsx)("span", {
                  children: jk.next
                })]
              })]
            })]
          })]
        })
      }) : null
    }

    function gQ() {
      return (0, EY.jsx)("span", {
        className: "SkyblockLampLightSparkle",
        "aria-hidden": "true",
        children: [0, 1, 2, 3, 4, 5].map((kk => (0, EY.jsx)("i", {
          style: {
            "--sparkle-index": kk
          }
        }, kk)))
      })
    }

    function eQ(kk) {
      var Rk;
      let {
        charm: jk,
        view: rk,
        controller: Yk
      } = kk;
      const {
        t: Qk
      } = (0, AY.D)(), wk = rk.shop, Tk = (null === (Rk = rk.sparkle) || void 0 === Rk ? void 0 : Rk.id) === jk.id;
      return (0, EY.jsxs)("li", {
        className: YY()("SkyblockLampLightCharm", jk.owned && "Owned", jk.socketed && "Socketed"),
        children: [Tk && (0, EY.jsx)(gQ, {}, rk.sparkle.count), (0, EY.jsx)("h4", {
          children: jk.name
        }), (0, EY.jsx)("p", {
          className: "SkyblockLampLightEffect",
          children: jk.effect
        }), (0, EY.jsx)("ul", {
          className: "SkyblockLampLightOdds",
          children: jk.lines.map((kk => (0, EY.jsxs)("li", {
            className: YY()("SkyblockLampLightOddsLine", "better" === kk.tone ? "Better" : "worse" === kk.tone ? "Worse" : "Same"),
            children: [(0, EY.jsx)("span", {
              className: "Before",
              children: kk.before
            }), (0, EY.jsx)("span", {
              className: "Arrow",
              children: "\u2192"
            }), (0, EY.jsx)("span", {
              className: "After",
              children: kk.after
            })]
          }, kk.label)))
        }), (0, EY.jsx)("div", {
          className: "SkyblockLampLightCharmAction",
          children: jk.owned ? jk.socketed ? (0, EY.jsxs)(EY.Fragment, {
            children: [(0, EY.jsx)("span", {
              className: "SkyblockLampLightBadge",
              children: Qk("skyblockGame:lampLightSocketed")
            }), (0, EY.jsx)(SY._, {
              disabled: !rk.canCommand,
              ariaLabel: Qk("skyblockGame:lampLightRemoveLabel", {
                charm: jk.name
              }),
              onClick: () => {
                Yk.socket(null)
              },
              children: Qk("skyblockGame:lampLightRemove")
            })]
          }) : (0, EY.jsx)(SY.d, {
            disabled: !rk.canCommand || !wk.heldRod,
            ariaLabel: Qk("skyblockGame:lampLightSocketLabel", {
              charm: jk.name
            }),
            onClick: () => {
              Yk.socket(jk.id)
            },
            children: Qk("skyblockGame:lampLightSocket")
          }) : (0, EY.jsx)(SY.d, {
            disabled: !rk.canCommand || !jk.affordable,
            ariaLabel: Qk("skyblockGame:lampLightBuyLabel", {
              item: jk.name,
              cost: jk.cost
            }),
            onClick: () => {
              Yk.buy(jk.id)
            },
            children: jk.cost
          })
        })]
      })
    }

    function WQ(kk) {
      var Rk;
      let {
        tint: jk,
        view: rk,
        controller: Yk
      } = kk;
      const {
        t: Qk
      } = (0, AY.D)();
      return (0, EY.jsxs)("li", {
        className: YY()("SkyblockLampLightTint", jk.wearing && "Wearing"),
        style: {
          "--tint-colour": jk.colour
        },
        children: [(null === (Rk = rk.sparkle) || void 0 === Rk ? void 0 : Rk.id) === jk.id && (0, EY.jsx)(gQ, {}, rk.sparkle.count), (0, EY.jsx)("span", {
          className: "SkyblockLampLightSwatch",
          "aria-hidden": "true"
        }), (0, EY.jsx)("span", {
          className: "SkyblockLampLightTintName",
          children: jk.name
        }), jk.wearing ? (0, EY.jsx)("span", {
          className: "SkyblockLampLightBadge",
          children: Qk("skyblockGame:lampLightWearing")
        }) : (0, EY.jsx)(SY.d, {
          disabled: !rk.canCommand || !jk.owned && !jk.affordable,
          ariaLabel: jk.owned ? Qk("skyblockGame:lampLightWearLabel", {
            tint: jk.name
          }) : Qk("skyblockGame:lampLightBuyLabel", {
            item: jk.name,
            cost: jk.cost
          }),
          onClick: () => {
            jk.owned ? Yk.wearTint(jk.id) : Yk.buy(jk.id)
          },
          children: jk.owned ? Qk("skyblockGame:lampLightWear") : jk.cost
        })]
      })
    }

    function OQ(kk) {
      let {
        controller: Rk
      } = kk;
      const jk = (0, CY.h)(Br, Rk.getSnapshot()),
        {
          t: rk
        } = (0, AY.D)(),
        Yk = jk.shop;
      return (0, EY.jsxs)("div", {
        className: "SkyblockLampLightTab",
        children: [(0, EY.jsxs)("div", {
          className: "SkyblockLampLightTop",
          children: [(0, EY.jsx)("span", {
            className: "SkyblockLampLightBalance",
            children: jk.balance
          }), (0, EY.jsxs)("button", {
            type: "button",
            role: "switch",
            "aria-checked": jk.releasing,
            className: YY()("SkyblockLampLightSwitch", jk.releasing && "On"),
            disabled: jk.releasing ? "ready" !== jk.status : !jk.canCommand,
            onClick: () => {
              Rk.setRelease(!jk.releasing)
            },
            children: [(0, EY.jsx)("span", {
              className: "SkyblockLampLightSwitchTrack",
              "aria-hidden": "true",
              children: (0, EY.jsx)("span", {
                className: "SkyblockLampLightSwitchKnob"
              })
            }), rk("skyblockGame:lampLightRelease")]
          }), (0, EY.jsx)("span", {
            className: "SkyblockLampLightHint",
            children: rk("skyblockGame:lampLightReleaseHint")
          })]
        }), null !== jk.notice && (0, EY.jsx)("p", {
          className: "SkyblockLampLightNotice",
          role: "status",
          children: jk.notice
        }), null !== Yk && (0, EY.jsxs)(EY.Fragment, {
          children: [(0, EY.jsxs)("div", {
            className: "SkyblockLampLightSectionHead",
            children: [(0, EY.jsx)("h3", {
              children: rk("skyblockGame:lampLightCharms")
            }), (0, EY.jsx)("span", {
              className: "SkyblockLampLightOddsFor",
              children: Yk.oddsFor
            }), (0, EY.jsx)("div", {
              className: "SkyblockLampLightSituations",
              role: "group",
              children: ["open", "bloom"].map((kk => (0, EY.jsx)("button", {
                type: "button",
                "aria-pressed": jk.situation === kk,
                className: YY()("SkyblockLampLightSituation", jk.situation === kk && "Selected"),
                onClick: () => {
                  Rk.setSituation(kk)
                },
                children: rk("open" === kk ? "skyblockGame:lampLightOpenWater" : "skyblockGame:lampLightInBloom")
              }, kk)))
            })]
          }), !Yk.heldRod && (0, EY.jsx)("p", {
            className: "SkyblockLampLightHoldRod",
            children: rk("skyblockGame:lampLightHoldRod")
          }), (0, EY.jsx)("ul", {
            className: "SkyblockLampLightCharms",
            children: Yk.charms.map((kk => (0, EY.jsx)(eQ, {
              charm: kk,
              view: jk,
              controller: Rk
            }, kk.id)))
          }), (0, EY.jsx)("div", {
            className: "SkyblockLampLightSectionHead",
            children: (0, EY.jsx)("h3", {
              children: rk("skyblockGame:lampLightTints")
            })
          }), (0, EY.jsxs)("ul", {
            className: "SkyblockLampLightTints",
            children: [(0, EY.jsxs)("li", {
              className: YY()("SkyblockLampLightTint", "Islands", Yk.wearingIslandColours && "Wearing"),
              children: [(0, EY.jsx)("span", {
                className: "SkyblockLampLightSwatch",
                "aria-hidden": "true"
              }), (0, EY.jsx)("span", {
                className: "SkyblockLampLightTintName",
                children: rk("skyblockGame:lampLightIslandColours")
              }), Yk.wearingIslandColours ? (0, EY.jsx)("span", {
                className: "SkyblockLampLightBadge",
                children: rk("skyblockGame:lampLightWearing")
              }) : (0, EY.jsx)(SY.d, {
                disabled: !jk.canCommand,
                ariaLabel: rk("skyblockGame:lampLightWearLabel", {
                  tint: rk("skyblockGame:lampLightIslandColours")
                }),
                onClick: () => {
                  Rk.wearTint(null)
                },
                children: rk("skyblockGame:lampLightWear")
              })]
            }), Yk.tints.map((kk => (0, EY.jsx)(WQ, {
              tint: kk,
              view: jk,
              controller: Rk
            }, kk.id)))]
          })]
        })]
      })
    }

    function MQ(kk) {
      let {
        controller: Rk
      } = kk;
      const jk = (0, CY.h)(Br, Rk.getSnapshot()),
        {
          t: rk
        } = (0, AY.D)();
      return jk.releasing ? (0, EY.jsx)(wY.f, {
        children: (0, EY.jsxs)("button", {
          type: "button",
          className: "SkyblockLampLightPill",
          onClick: () => {
            Rk.setRelease(!1)
          },
          children: [(0, EY.jsx)("span", {
            className: "SkyblockLampLightPillOrb",
            "aria-hidden": "true"
          }), (0, EY.jsxs)("span", {
            className: "SkyblockLampLightPillText SmallTextBold",
            children: [rk("skyblockGame:lampLightReleasing"), " \xb7 ", jk.balance]
          }), (0, EY.jsx)("span", {
            className: "SkyblockLampLightPillStop SmallTextBold",
            children: rk("skyblockGame:lampLightKeepCatches")
          }), null !== jk.gained && (0, EY.jsx)("span", {
            className: "SkyblockLampLightPillGain SmallTextBold",
            "aria-hidden": "true",
            children: jk.gained.text
          }, jk.gained.count)]
        })
      }) : null
    }

    function kw(kk) {
      let {
        island: Rk,
        view: jk,
        aim: rk
      } = kk;
      const {
        t: Yk
      } = (0, AY.D)(), Qk = Rk.featuredFish;
      return (0, EY.jsxs)("li", {
        className: YY()("SkyblockKeepersChairIsland", `Island-${Rk.id}`, Rk.favoured && "Aimed", !Rk.relit && "Dark"),
        children: [(0, EY.jsx)("h3", {
          children: Rk.name
        }), Rk.relit && null !== Qk ? (0, EY.jsxs)("div", {
          className: "SkyblockKeepersChairNotice",
          children: [(0, EY.jsx)("span", {
            className: "SkyblockKeepersChairNoticeLabel",
            children: Yk("skyblockGame:keepersChairTideNotice")
          }), (0, EY.jsx)("span", {
            className: "SkyblockKeepersChairFish",
            children: (0, EY.jsx)(cY.c, {
              itemName: Qk.itemName,
              amount: 0
            })
          }), (0, EY.jsx)("span", {
            className: "SkyblockKeepersChairFishName",
            children: Qk.displayName
          })]
        }) : (0, EY.jsx)("div", {
          className: "SkyblockKeepersChairNotice",
          children: (0, EY.jsx)("span", {
            className: "SkyblockKeepersChairDarkLens",
            children: Yk("skyblockGame:keepersChairDark")
          })
        }), Rk.relit && (Rk.favoured ? (0, EY.jsx)("span", {
          className: "SkyblockKeepersChairAimedBadge",
          children: Yk("skyblockGame:keepersChairAimed")
        }) : (0, EY.jsx)(SY.d, {
          className: "SkyblockKeepersChairAim",
          disabled: !jk.canAim,
          ariaLabel: Yk("skyblockGame:keepersChairAimLabel", {
            island: Rk.name
          }),
          onClick: () => {
            rk(Rk.id)
          },
          children: Yk("skyblockGame:keepersChairAim")
        }))]
      }, Rk.favoured ? jk.aimedCount : 0)
    }

    function Rw(kk) {
      let {
        controller: Rk,
        lampLight: jk
      } = kk;
      const rk = (0, CY.h)(Ur, Rk.getSnapshot()),
        Yk = (0, CY.h)(Br, jk.getSnapshot()),
        [Qk, wk] = (0, nk.useState)("lamp"),
        {
          t: Tk
        } = (0, AY.D)(),
        ck = nY();
      if (!rk.enabled) return null;
      const yk = "light" === Qk && Yk.enabled;
      return (0, EY.jsx)(lY.e, {
        show: rk.open,
        close: Rk.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, EY.jsxs)("section", {
          className: YY()("SkyblockSkillsPanel", "SkyblockKeepersChairPanel", yk && "OnLampLight"),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockKeepersChairTitle",
          tabIndex: -1,
          ref: ck,
          onKeyDown: qY,
          children: [(0, EY.jsxs)("header", {
            className: "SkyblockKeepersChairHeader",
            children: [(0, EY.jsxs)("div", {
              children: [(0, EY.jsx)("h2", {
                id: "skyblockKeepersChairTitle",
                children: Tk("skyblockGame:keepersChairTitle")
              }), (0, EY.jsx)("p", {
                children: Tk(yk ? "skyblockGame:keeperWickLampLightWelcome" : "skyblockGame:keeperWickKeepersChairWelcome")
              })]
            }), (0, EY.jsx)(SY.f, {
              padIgnore: !0,
              ariaLabel: Tk("skyblockGame:keepersChairClose"),
              onClick: Rk.dismiss
            })]
          }), Yk.enabled && (0, EY.jsx)("div", {
            className: "SkyblockKeepersChairTabs",
            role: "tablist",
            "data-pad-tabs": "1",
            children: ["lamp", "light"].map((kk => (0, EY.jsxs)("button", {
              type: "button",
              role: "tab",
              "aria-selected": "light" === kk === yk,
              "data-pad-tab": !0,
              "data-pad-selected": "light" === kk === yk ? "true" : void 0,
              className: YY()("SkyblockKeepersChairTab", "light" === kk === yk && "Selected"),
              onClick: () => {
                wk(kk)
              },
              children: [Tk("lamp" === kk ? "skyblockGame:lampLightChairTab" : "skyblockGame:lampLightTab"), "light" === kk && (0, EY.jsx)("span", {
                className: "SkyblockKeepersChairTabBalance",
                children: Yk.balance
              })]
            }, kk)))
          }), (0, EY.jsx)("div", {
            className: "SkyblockKeepersChairTabPanel",
            "data-pad-tab-panel": !0,
            children: yk ? (0, EY.jsx)(OQ, {
              controller: jk
            }) : (0, EY.jsx)(jw, {
              view: rk,
              controller: Rk
            })
          })]
        })
      })
    }

    function jw(kk) {
      let {
        view: Rk,
        controller: jk
      } = kk;
      const {
        t: rk
      } = (0, AY.D)();
      return (0, EY.jsxs)(EY.Fragment, {
        children: [(0, EY.jsx)("ul", {
          className: "SkyblockKeepersChairIslands",
          children: Rk.islands.map((kk => (0, EY.jsx)(kw, {
            island: kk,
            view: Rk,
            aim: jk.aim
          }, kk.id)))
        }), null !== Rk.almanac && (0, EY.jsxs)("div", {
          className: "SkyblockKeepersChairAlmanac",
          children: [(0, EY.jsx)("span", {
            className: "SkyblockKeepersChairAlmanacLabel",
            children: rk("skyblockGame:passageTitle")
          }), (0, EY.jsxs)("span", {
            className: "SkyblockKeepersChairAlmanacWeek",
            children: [(0, EY.jsx)(uQ, {
              phase: Rk.almanac.phase
            }), Rk.almanac.phaseName]
          }), (0, EY.jsxs)("span", {
            className: "SkyblockKeepersChairAlmanacWeek Next",
            children: [(0, EY.jsx)(uQ, {
              phase: Rk.almanac.nextPhase
            }), Rk.almanac.next]
          })]
        }), (0, EY.jsxs)("footer", {
          className: "SkyblockKeepersChairFooter",
          children: [(0, EY.jsx)("span", {
            className: "SkyblockKeepersChairFavour",
            children: rk("skyblockGame:keepersChairFavour")
          }), Rk.aimed && (0, EY.jsx)(SY._, {
            className: "SkyblockKeepersChairRest",
            disabled: !Rk.canAim,
            onClick: () => {
              jk.aim(null)
            },
            children: rk("skyblockGame:keepersChairRest")
          })]
        }), null !== Rk.status && (0, EY.jsx)("p", {
          className: YY()("SkyblockKeepersChairStatus", "refused" === Rk.status.tone ? "Refused" : "Shines"),
          role: "status",
          children: Rk.status.text
        })]
      })
    }

    function rw(kk) {
      let {
        controller: Rk
      } = kk;
      const {
        t: jk
      } = (0, AY.D)(), rk = (0, CY.h)(Cr, Rk.getSnapshot());
      if (!rk.enabled) return null;
      const Yk = rk.freshCount > 0 ? jk("skyblockGame:reachLogOpenNews", {
        count: rk.freshCount
      }) : jk("skyblockGame:reachLogOpen");
      return (0, EY.jsx)(wY.f, {
        placement: "statBars",
        children: (0, EY.jsxs)("button", {
          type: "button",
          className: YY()("SkyblockReachLogButton", rk.freshCount > 0 && "HasNews", rk.pending && "Pending"),
          "aria-label": Yk,
          title: Yk,
          onClick: Rk.ask,
          children: [rk.news && (0, EY.jsx)("span", {
            className: "SkyblockReachLogPulse",
            "aria-hidden": "true"
          }, `pulse:${rk.newsToken}`), (0, EY.jsx)("span", {
            className: YY()("SkyblockReachLogIcon", rk.news && "Jump"),
            "aria-hidden": "true",
            children: (0, EY.jsx)(cY.c, {
              itemName: Gr,
              amount: 0
            })
          }, `icon:${rk.newsToken}`), rk.freshCount > 0 && (0, EY.jsx)("span", {
            className: "SkyblockReachLogBadge",
            children: rk.freshCount
          })]
        })
      })
    }

    function Yw(kk) {
      let {
        gift: Rk
      } = kk;
      return (0, EY.jsx)("li", {
        className: YY()("SkyblockRegularsGift", Rk.given && "Given"),
        children: Rk.text
      })
    }

    function Qw(kk) {
      let {
        regular: Rk
      } = kk;
      const {
        t: jk
      } = (0, AY.D)();
      return (0, EY.jsxs)("li", {
        className: YY()("SkyblockRegularsCard", Rk.tagged ? "Tagged" : "Untagged", Rk.resting && "Resting"),
        children: [(0, EY.jsxs)("div", {
          className: "SkyblockRegularsCardTop",
          children: [(0, EY.jsx)("span", {
            className: "SkyblockRegularsIcon",
            title: Rk.fishName,
            children: (0, EY.jsx)(cY.c, {
              itemName: Rk.itemName,
              amount: 0
            })
          }), (0, EY.jsxs)("div", {
            className: "SkyblockRegularsNames",
            children: [(0, EY.jsx)("h3", {
              children: Rk.name
            }), (0, EY.jsx)("span", {
              className: "SkyblockRegularsFish",
              children: Rk.fishName
            })]
          })]
        }), (0, EY.jsx)("p", {
          className: "SkyblockRegularsLine",
          children: Rk.line
        }), (0, EY.jsxs)("p", {
          className: "SkyblockRegularsStats",
          children: [(0, EY.jsx)("span", {
            className: "SkyblockRegularsSize",
            children: Rk.size
          }), Rk.tagged && (0, EY.jsx)("span", {
            className: "SkyblockRegularsMeetings",
            children: Rk.resting ? jk("skyblockGame:regularsResting") : Rk.meetings
          })]
        }), (0, EY.jsx)("p", {
          className: "SkyblockRegularsChance",
          children: Rk.chance
        }), (0, EY.jsx)("ul", {
          className: "SkyblockRegularsGifts",
          children: Rk.gifts.map((kk => (0, EY.jsx)(Yw, {
            gift: kk
          }, kk.text)))
        }), Rk.history.length > 0 && (0, EY.jsx)("ul", {
          className: "SkyblockRegularsHistory",
          children: Rk.history.map(((kk, Rk) => (0, EY.jsx)("li", {
            children: kk
          }, Rk)))
        })]
      })
    }

    function ww(kk) {
      let {
        controller: Rk,
        island: jk
      } = kk;
      const {
        t: rk
      } = (0, AY.D)(), Yk = (0, CY.h)(Jr, Rk.getSnapshot()), Qk = Yk.islands.find((kk => kk.id === jk));
      if (!Yk.enabled || void 0 === Qk) return null;
      const wk = rk("skyblockGame:regularsOpen");
      return (0, EY.jsxs)("button", {
        type: "button",
        className: "SkyblockRegularsStrip",
        "aria-label": wk,
        title: wk,
        onClick: () => {
          Rk.openIsland(jk)
        },
        children: [(0, EY.jsx)("span", {
          className: "SkyblockRegularsStripTitle",
          children: rk("skyblockGame:regularsTitle")
        }), Qk.regulars.map((kk => (0, EY.jsx)("span", {
          className: YY()("SkyblockRegularsStripIcon", kk.tagged && "Tagged"),
          title: kk.name,
          children: (0, EY.jsx)(cY.c, {
            itemName: kk.itemName,
            amount: 0
          })
        }, kk.id)))]
      })
    }

    function Tw(kk) {
      var Rk;
      let {
        controller: jk
      } = kk;
      const rk = (0, CY.h)(Jr, jk.getSnapshot()),
        {
          t: Yk
        } = (0, AY.D)(),
        Qk = nY();
      if (!rk.enabled) return null;
      const wk = null !== (Rk = rk.islands.find((kk => kk.id === rk.selected))) && void 0 !== Rk ? Rk : null;
      return (0, EY.jsx)(lY.e, {
        show: rk.open,
        close: jk.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, EY.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockReachLogPanel SkyblockRegularsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockRegularsTitle",
          tabIndex: -1,
          ref: Qk,
          onKeyDown: qY,
          children: [(0, EY.jsxs)("header", {
            className: "SkyblockReachLogHeader",
            children: [(0, EY.jsxs)("div", {
              children: [(0, EY.jsx)("h2", {
                id: "skyblockRegularsTitle",
                children: Yk("skyblockGame:regularsTitle")
              }), (0, EY.jsx)("p", {
                children: Yk("skyblockGame:pimRegularsLedgerWelcome")
              })]
            }), (0, EY.jsx)(SY.f, {
              padIgnore: !0,
              onClick: jk.dismiss
            })]
          }), (0, EY.jsx)("nav", {
            className: "SkyblockReachLogTabs",
            role: "tablist",
            "data-pad-tabs": "1",
            children: rk.islands.map((kk => {
              const Rk = kk.id === rk.selected;
              return (0, EY.jsx)("button", {
                type: "button",
                role: "tab",
                "aria-selected": Rk,
                "data-pad-tab": !0,
                "data-pad-selected": Rk ? "true" : void 0,
                className: YY()("SkyblockReachLogTab", `Island-${kk.id}`, Rk && "Selected", kk.charm.given && "GoldPage"),
                onClick: () => {
                  jk.selectIsland(kk.id)
                },
                children: (0, EY.jsx)("span", {
                  className: "SkyblockReachLogTabName",
                  children: kk.name
                })
              }, kk.id)
            }))
          }), (0, EY.jsxs)("div", {
            className: YY()("SkyblockRegularsPage", null !== wk && `Island-${wk.id}`),
            role: "tabpanel",
            "data-pad-tab-panel": !0,
            children: [(0, EY.jsx)("p", {
              className: "SkyblockRegularsHow",
              children: Yk("skyblockGame:regularsHow")
            }), null !== wk && (0, EY.jsx)("ul", {
              className: "SkyblockRegularsGrid",
              children: wk.regulars.map((kk => (0, EY.jsx)(Qw, {
                regular: kk
              }, kk.id)))
            })]
          }), null !== wk && (0, EY.jsx)("footer", {
            className: "SkyblockRegularsFooter",
            children: (0, EY.jsx)("span", {
              className: YY()("SkyblockRegularsCharm", wk.charm.given && "Given"),
              children: wk.charm.text
            })
          })]
        })
      })
    }
    const yw = [{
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
      Uw = Array.from({
        length: 6
      }, ((kk, Rk) => ({
        "--x": `${(88*(.618034*Rk%1)).toFixed(1)}%`,
        "--y": `${(10+37*Rk%70).toFixed(1)}%`,
        "--size": 7 + Rk % 3 * 3 + "rem",
        "--drift-x": 3 * (Rk % 3 - 1) + "rem",
        "--drift-y": 2 * (Rk % 2 === 0 ? -1 : 1) + "rem",
        "--duration": 14 + Rk % 4 * 3 + "s",
        "--delay": 2.5 * -Rk + "s"
      }))),
      Aw = Array.from({
        length: 14
      }, ((kk, Rk) => ({
        "--left": `${(3+94*((.618034*Rk+.3)%1)).toFixed(1)}%`,
        "--size": 4 + Rk % 4 * 2 + "px",
        "--sway": Rk % 3 * 3 + 3 + "px",
        "--duration": `${(8+7*Rk%6*1.1).toFixed(1)}s`,
        "--delay": `${(-1.73*Rk%12).toFixed(2)}s`
      }))),
      Cw = (0, nk.memo)((function(kk) {
        let {
          island: Rk
        } = kk;
        return (0, EY.jsxs)("div", {
          className: YY()("SkyblockReachLogDepths", null !== Rk && `Island-${Rk}`),
          "aria-hidden": "true",
          children: [yw.map(((kk, Rk) => (0, EY.jsx)("span", {
            className: "SkyblockReachLogShaft",
            style: kk
          }, `shaft${Rk}`))), Uw.map(((kk, Rk) => (0, EY.jsx)("span", {
            className: YY()("SkyblockReachLogMote", Rk % 2 === 1 && "Violet"),
            style: kk
          }, `mote${Rk}`))), Aw.map(((kk, Rk) => (0, EY.jsx)("span", {
            className: "SkyblockReachLogBubble",
            style: kk
          }, `bubble${Rk}`)))]
        })
      })),
      Ew = 100;

    function Gw(kk) {
      let {
        view: Rk
      } = kk;
      const {
        t: jk
      } = (0, AY.D)();
      if (null === Rk || 0 === Rk.total) return null;
      const rk = Ew * Rk.aspect,
        Yk = jk("skyblockGame:hiddenWatersCount", {
          found: Rk.found,
          total: Rk.total
        });
      return (0, EY.jsxs)("div", {
        className: "SkyblockHiddenWatersStrip",
        title: `${jk("skyblockGame:hiddenWatersTitle")}: ${Yk}`,
        children: [(0, EY.jsxs)("svg", {
          className: "SkyblockHiddenWatersOutline",
          viewBox: `0 0 100 ${rk}`,
          "aria-hidden": "true",
          children: [Rk.islands.map(((kk, Rk) => (0, EY.jsx)("ellipse", {
            className: "SkyblockHiddenWatersIsland",
            cx: (kk.left + kk.width / 2) * Ew,
            cy: (kk.top + kk.height / 2) * rk,
            rx: kk.width / 2 * Ew,
            ry: kk.height / 2 * rk
          }, Rk))), Rk.pins.map(((kk, Rk) => (0, EY.jsx)("circle", {
            className: "SkyblockHiddenWatersPin",
            cx: kk.left * Ew,
            cy: kk.top * rk,
            r: 13
          }, Rk)))]
        }), (0, EY.jsxs)("span", {
          className: "SkyblockHiddenWatersText",
          children: [(0, EY.jsx)("span", {
            className: "SkyblockHiddenWatersTitle",
            children: jk("skyblockGame:hiddenWatersTitle")
          }), (0, EY.jsx)("span", {
            className: Rk.found === Rk.total ? "SkyblockHiddenWatersCount AllFound" : "SkyblockHiddenWatersCount",
            children: Yk
          })]
        })]
      })
    }

    function Lw(kk) {
      let {
        view: Rk,
        island: jk
      } = kk;
      const {
        t: rk
      } = (0, AY.D)(), Yk = null === Rk || void 0 === Rk ? void 0 : Rk.glimpses.get(jk);
      return void 0 === Yk || 0 === Yk.length ? null : (0, EY.jsxs)("div", {
        className: "SkyblockHiddenWatersGlimpses",
        children: [(0, EY.jsx)("span", {
          className: "SkyblockHiddenWatersGlimpsesTitle",
          children: rk("skyblockGame:hiddenWatersGlimpsed")
        }), (0, EY.jsx)("span", {
          className: "SkyblockHiddenWatersGlimpsesRow",
          children: Yk.map((kk => (0, EY.jsx)("span", {
            className: "SkyblockHiddenWatersSilhouette",
            "aria-hidden": "true",
            children: (0, EY.jsx)(cY.c, {
              itemName: kk,
              amount: 0
            })
          }, kk)))
        })]
      })
    }
    const Dw = ["Bronze", "Silver", "Gold"],
      bw = [{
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
      Bw = bw.slice(0, 2);

    function Iw(kk) {
      return kk ? bw : Bw
    }

    function dw(kk) {
      let {
        fish: Rk,
        letGoShown: jk
      } = kk;
      const {
        t: rk
      } = (0, AY.D)();
      return (0, EY.jsxs)("span", {
        className: "SkyblockReachLogMarks",
        children: [Dw.map(((kk, jk) => {
          const Yk = jk < Rk.marks;
          return (0, EY.jsx)("span", {
            className: YY()("SkyblockReachLogPip", kk, Yk && "Earned", Yk && Rk.fresh && jk === Rk.marks - 1 && "Newest"),
            title: rk(Er[jk])
          }, kk)
        })), (0, EY.jsx)("span", {
          className: "SkyblockReachLogDivider"
        }), Iw(jk).map(((kk, jk) => (0, EY.jsx)("span", {
          className: YY()("SkyblockReachLogRibbon", kk.className, !0 === Rk.ribbons[jk] && "Earned"),
          title: rk(kk.titleKey)
        }, kk.className)))]
      })
    }

    function lw(kk) {
      let {
        letGoShown: Rk,
        haloShown: jk
      } = kk;
      const {
        t: rk
      } = (0, AY.D)();
      return (0, EY.jsxs)("span", {
        className: "SkyblockReachLogLegend",
        children: [(0, EY.jsxs)("span", {
          className: "SkyblockReachLogLegendItem",
          title: rk("skyblockGame:reachLogMarks"),
          children: [(0, EY.jsx)("span", {
            className: "SkyblockReachLogPip Gold Earned"
          }), rk("skyblockGame:reachLogLegendMarks")]
        }), Iw(Rk).map((kk => (0, EY.jsxs)("span", {
          className: "SkyblockReachLogLegendItem",
          title: rk(kk.titleKey),
          children: [(0, EY.jsx)("span", {
            className: YY()("SkyblockReachLogRibbon", kk.className, "Earned")
          }), rk(kk.legendKey)]
        }, kk.className))), (0, EY.jsxs)("span", {
          className: "SkyblockReachLogLegendItem",
          title: rk("skyblockGame:reachLogGlimmerTitle"),
          children: [(0, EY.jsx)("span", {
            className: "SkyblockReachLogGlimmer"
          }), rk("skyblockGame:reachLogLegendGlimmer")]
        }), jk && (0, EY.jsxs)("span", {
          className: "SkyblockReachLogLegendItem",
          title: rk("skyblockGame:reachLogHaloTitle"),
          children: [(0, EY.jsx)("span", {
            className: "SkyblockReachLogHalo"
          }), rk("skyblockGame:reachLogLegendHalo")]
        })]
      })
    }

    function Sw(kk) {
      let {
        returner: Rk
      } = kk;
      return (0, EY.jsxs)("div", {
        className: YY()("SkyblockReachLogReturner", Rk.back && "Back"),
        children: [(0, EY.jsx)("span", {
          className: "SkyblockReachLogReturnerIcon",
          "aria-hidden": "true",
          children: (0, EY.jsx)(cY.c, {
            itemName: Rk.itemName,
            amount: 0
          })
        }), (0, EY.jsx)("span", {
          className: "SkyblockReachLogReturnerLine",
          children: Rk.line
        })]
      })
    }

    function qw(kk) {
      let {
        fish: Rk,
        letGoShown: jk
      } = kk;
      const {
        t: rk
      } = (0, AY.D)();
      return (0, EY.jsxs)("li", {
        className: YY()("SkyblockReachLogCard", Rk.caught ? "Caught" : "Unknown", Rk.marks >= 3 && "GoldCard", Rk.fresh && "Fresh", Rk.visitor && "Visitor"),
        children: [Rk.visitor && (0, EY.jsx)("span", {
          className: "SkyblockReachLogVisitorTag",
          children: rk("skyblockGame:reachLogVisitor")
        }), Rk.fresh && Array.from({
          length: 4
        }, ((kk, Rk) => (0, EY.jsx)("span", {
          className: "SkyblockReachLogSparkle"
        }, Rk))), (0, EY.jsxs)("span", {
          className: "SkyblockReachLogFishIcon",
          "aria-hidden": "true",
          children: [Rk.halo && (0, EY.jsx)("span", {
            className: "SkyblockReachLogHalo",
            title: rk("skyblockGame:reachLogHaloTitle")
          }), (0, EY.jsx)(cY.c, {
            itemName: Rk.itemName,
            amount: 0
          }), Rk.glimmer && (0, EY.jsx)("span", {
            className: "SkyblockReachLogGlimmer",
            title: rk("skyblockGame:reachLogGlimmerTitle")
          })]
        }), (0, EY.jsx)("span", {
          className: "SkyblockReachLogFishName",
          children: Rk.name
        }), (0, EY.jsx)("span", {
          className: "SkyblockReachLogFishChance",
          children: Rk.chance
        }), (0, EY.jsx)("span", {
          className: "SkyblockReachLogFishBest",
          children: Rk.best
        }), (0, EY.jsx)(dw, {
          fish: Rk,
          letGoShown: jk
        })]
      })
    }

    function nw(kk) {
      let {
        page: Rk,
        letGoShown: jk,
        hiddenWaters: rk
      } = kk;
      const {
        t: Yk
      } = (0, AY.D)();
      return Rk.awake ? (0, EY.jsx)("ul", {
        className: "SkyblockReachLogGrid",
        children: Rk.fish.map((kk => (0, EY.jsx)(qw, {
          fish: kk,
          letGoShown: jk
        }, kk.itemName)))
      }) : (0, EY.jsxs)(EY.Fragment, {
        children: [(0, EY.jsx)("p", {
          className: "SkyblockReachLogAsleep",
          children: Yk("skyblockGame:reachLogAsleep")
        }), (0, EY.jsx)(Lw, {
          view: rk,
          island: Rk.id
        })]
      })
    }

    function Kw(kk) {
      var Rk, jk;
      let {
        controller: rk,
        regulars: Yk,
        hiddenWaters: Qk
      } = kk;
      const wk = (0, CY.h)(Cr, rk.getSnapshot()),
        Tk = function(kk) {
          return (0, CY.h)(Vr, kk.getSnapshot())
        }(Qk),
        ck = (0, CY.h)(Jr, Yk.getSnapshot()),
        {
          t: yk
        } = (0, AY.D)(),
        Uk = nY();
      if (!wk.enabled) return null;
      const Ak = null !== (Rk = wk.pages.find((kk => kk.id === wk.selected))) && void 0 !== Rk ? Rk : null;
      return (0, EY.jsx)(lY.e, {
        show: wk.open,
        close: rk.dismiss,
        togglePointerLock: !1,
        className: YY()("SkyblockSkillsOverlay", ck.open && "SkyblockReachLogUnderLedger"),
        children: (0, EY.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockReachLogPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockReachLogTitle",
          tabIndex: -1,
          ref: Uk,
          onKeyDown: qY,
          children: [(0, EY.jsx)(Cw, {
            island: null !== (jk = null === Ak || void 0 === Ak ? void 0 : Ak.id) && void 0 !== jk ? jk : null
          }), (0, EY.jsxs)("header", {
            className: "SkyblockReachLogHeader",
            children: [(0, EY.jsxs)("div", {
              children: [(0, EY.jsx)("h2", {
                id: "skyblockReachLogTitle",
                children: yk("skyblockGame:reachLogTitle")
              }), (0, EY.jsx)("p", {
                children: yk("skyblockGame:keeperWickReachLogWelcome")
              })]
            }), (0, EY.jsx)(Gw, {
              view: Tk
            }), (0, EY.jsx)(SY.f, {
              padIgnore: !0,
              onClick: rk.dismiss
            })]
          }), (0, EY.jsx)("nav", {
            className: "SkyblockReachLogTabs",
            role: "tablist",
            "data-pad-tabs": "1",
            children: wk.pages.map((kk => {
              const Rk = kk.id === wk.selected,
                jk = kk.fish.some((kk => kk.fresh));
              return (0, EY.jsxs)("button", {
                type: "button",
                role: "tab",
                "aria-selected": Rk,
                "data-pad-tab": !0,
                "data-pad-selected": Rk ? "true" : void 0,
                className: YY()("SkyblockReachLogTab", `Island-${kk.id}`, Rk && "Selected", !kk.awake && "Asleep", kk.gold && "GoldPage", jk && "HasNews"),
                onClick: () => {
                  rk.selectPage(kk.id)
                },
                children: [(0, EY.jsx)("span", {
                  className: "SkyblockReachLogTabName",
                  children: kk.name
                }), kk.awake && (0, EY.jsx)("span", {
                  className: "SkyblockReachLogTabCount",
                  children: yk("skyblockGame:reachLogCaughtCount", {
                    caught: kk.caught,
                    total: kk.total
                  })
                })]
              }, kk.id)
            }))
          }), (0, EY.jsxs)("div", {
            className: YY()("SkyblockReachLogPage", null !== Ak && `Island-${Ak.id}`),
            role: "tabpanel",
            "data-pad-tab-panel": !0,
            children: [null !== Ak && (0, EY.jsx)(nw, {
              page: Ak,
              letGoShown: wk.letGoShown,
              hiddenWaters: Tk
            }), !0 === (null === Ak || void 0 === Ak ? void 0 : Ak.awake) && null !== Ak.returner && (0, EY.jsx)(Sw, {
              returner: Ak.returner
            }), !0 === (null === Ak || void 0 === Ak ? void 0 : Ak.awake) && (0, EY.jsx)(ww, {
              controller: Yk,
              island: Ak.id
            })]
          }), (0, EY.jsx)("footer", {
            className: YY()("SkyblockReachLogFooter", null !== Ak && `Island-${Ak.id}`, !0 === (null === Ak || void 0 === Ak ? void 0 : Ak.gold) && "GoldPage"),
            children: !0 === (null === Ak || void 0 === Ak ? void 0 : Ak.gold) ? (0, EY.jsx)("span", {
              className: "SkyblockReachLogGoldLine",
              children: yk("skyblockGame:keeperWickReachLogPageGold")
            }) : (0, EY.jsxs)(EY.Fragment, {
              children: [(0, EY.jsx)(lw, {
                letGoShown: wk.letGoShown,
                haloShown: !0 === (null === Ak || void 0 === Ak ? void 0 : Ak.fish.some((kk => kk.halo)))
              }), (0, EY.jsx)("span", {
                className: "SkyblockReachLogReward",
                children: yk("skyblockGame:reachLogPageReward")
              })]
            })
          })]
        })
      })
    }
    var aw = jk(7847);

    function pw(kk) {
      let {
        conversation: Rk,
        completedLabel: jk
      } = kk;
      return (0, EY.jsxs)("article", {
        className: "SkyblockDialogueConversation",
        children: [(0, EY.jsxs)("header", {
          children: [(0, EY.jsx)("h3", {
            children: Rk.questName
          }), Rk.completed && (0, EY.jsx)("span", {
            className: "SkyblockDialogueCompleted",
            children: jk
          })]
        }), Rk.lines.map((kk => (0, EY.jsx)(aw.c, {
          display: kk.display
        }, kk.key)))]
      })
    }

    function zw(kk) {
      let {
        controller: Rk
      } = kk;
      const {
        t: jk
      } = (0, AY.D)(), rk = (0, CY.h)(ur, Rk.getSnapshot()), Yk = nY();
      if (!rk.enabled) return null;
      const Qk = !rk.loading && 0 === rk.conversations.length;
      return (0, EY.jsx)(lY.e, {
        show: rk.open,
        close: Rk.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, EY.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockDialoguePanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockDialogueTitle",
          tabIndex: -1,
          ref: Yk,
          onKeyDown: qY,
          children: [(0, EY.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, EY.jsxs)("div", {
              children: [(0, EY.jsx)("h2", {
                id: "skyblockDialogueTitle",
                children: jk("skyblockDialogue:title")
              }), (0, EY.jsx)("p", {
                children: jk("skyblockDialogue:intro")
              })]
            }), (0, EY.jsx)(SY.f, {
              padIgnore: !0,
              onClick: Rk.dismiss
            })]
          }), (0, EY.jsxs)("div", {
            className: YY()("SkyblockDialogueBody", {
              SingleColumn: null !== rk.questFocus || 0 === rk.characters.length
            }),
            children: [null === rk.questFocus && rk.characters.length > 0 && (0, EY.jsx)("nav", {
              className: "SkyblockDialogueCharacters",
              children: rk.characters.map((kk => (0, EY.jsx)(SY.d, {
                className: YY()("SkyblockDialogueCharacter", {
                  Selected: kk.selected
                }),
                onClick: () => {
                  Rk.selectCharacter(kk.id)
                },
                children: (0, EY.jsx)(yY.e, {
                  text: kk.styling
                })
              }, kk.id)))
            }), (0, EY.jsxs)("div", {
              className: "SkyblockDialogueConversations",
              children: [null !== rk.questFocus && (0, EY.jsx)(SY.d, {
                className: "SkyblockDialogueBack",
                onClick: Rk.showCharacters,
                children: jk("skyblockDialogue:allCharacters")
              }), rk.loading && (0, EY.jsx)("p", {
                className: "SkyblockDialogueEmpty",
                children: jk("skyblockDialogue:loading")
              }), Qk && (0, EY.jsx)("p", {
                className: "SkyblockDialogueEmpty",
                children: jk(null === rk.questFocus ? "skyblockDialogue:empty" : "skyblockDialogue:questEmpty")
              }), rk.conversations.map((kk => (0, EY.jsx)(pw, {
                conversation: kk,
                completedLabel: rk.completedLabel
              }, kk.questId)))]
            })]
          })]
        })
      })
    }

    function Fw(kk) {
      let {
        controller: Rk
      } = kk;
      const jk = (0, CY.h)(er, Rk.getSnapshot()),
        {
          t: rk
        } = (0, AY.D)(),
        Yk = nY();
      return jk.enabled ? (0, EY.jsx)(lY.e, {
        show: jk.open,
        close: Rk.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, EY.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockAutographsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockAutographsTitle",
          tabIndex: -1,
          ref: Yk,
          onKeyDown: qY,
          children: [(0, EY.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, EY.jsxs)("div", {
              children: [(0, EY.jsx)("h2", {
                id: "skyblockAutographsTitle",
                children: rk("skyblockGame:autographBook")
              }), (0, EY.jsx)("p", {
                children: rk("skyblockGame:autographBookIntro")
              })]
            }), (0, EY.jsx)(SY.f, {
              padIgnore: !0,
              onClick: Rk.dismiss
            })]
          }), (0, EY.jsxs)("div", {
            className: "SkyblockAutographsBody",
            children: [(0, EY.jsxs)("div", {
              className: "SkyblockAutographTotals",
              children: [(0, EY.jsxs)("div", {
                className: "SkyblockAutographTotal",
                children: [(0, EY.jsx)("strong", {
                  children: jk.total
                }), (0, EY.jsx)("span", {
                  children: rk("skyblockGame:autographTotal")
                })]
              }), (0, EY.jsxs)("div", {
                className: "SkyblockAutographTotal Ranked",
                children: [(0, EY.jsx)("strong", {
                  children: jk.rankTotal
                }), (0, EY.jsx)("span", {
                  children: rk("skyblockGame:autographRankTotal")
                })]
              })]
            }), 0 === jk.entries.length ? (0, EY.jsx)("p", {
              className: "SkyblockAutographsEmpty",
              children: rk("skyblockGame:autographBookEmpty")
            }) : (0, EY.jsx)("ul", {
              className: "SkyblockAutographList",
              children: jk.entries.map((kk => (0, EY.jsxs)("li", {
                className: YY()("SkyblockAutograph", {
                  Ranked: null !== kk.rank
                }),
                style: null === kk.rank ? void 0 : {
                  color: kk.rank.colour
                },
                children: [null !== kk.rank && (0, EY.jsx)(sY.e, {
                  className: "SkyblockAutographRankIcon",
                  name: kk.rank.icon,
                  kit: (0, sY.g)(kk.rank.icon)
                }), (0, EY.jsxs)("div", {
                  className: "SkyblockAutographText",
                  children: [(0, EY.jsx)("span", {
                    className: "SkyblockAutographName",
                    children: kk.name
                  }), (0, EY.jsxs)("span", {
                    className: "SkyblockAutographDetails",
                    children: [null !== kk.rank && (0, EY.jsx)("span", {
                      className: "SkyblockAutographRank",
                      children: kk.rank.label
                    }), (0, EY.jsx)("span", {
                      className: "SkyblockAutographDate",
                      children: kk.signedOn
                    })]
                  })]
                })]
              }, kk.key)))
            })]
          })]
        })
      }) : null
    }
    const Hw = (0, nk.memo)((function(kk) {
        let {
          controller: Rk
        } = kk;
        return (0, EY.jsxs)("div", {
          className: "SkyblockQuestWaypoint",
          ref: Rk.display.mountWaypoint,
          children: [(0, EY.jsx)("div", {
            className: "SkyblockQuestWaypointMarker"
          }), (0, EY.jsx)("div", {
            className: "SkyblockQuestWaypointTextClip",
            children: (0, EY.jsxs)("div", {
              className: "SkyblockQuestWaypointText",
              children: [(0, EY.jsx)("span", {
                className: "SkyblockQuestWaypointLabel"
              }), (0, EY.jsx)("span", {
                className: "SkyblockQuestWaypointDistance"
              }), (0, EY.jsx)("span", {
                className: "SkyblockQuestWaypointHint",
                hidden: !0
              })]
            })
          })]
        })
      })),
      Zw = {
        started: "!",
        quest: "\u2605",
        step: "\u2713",
        skillLevel: "\u25b2",
        landmark: "\u25c6",
        npcNote: "\u2709\ufe0e"
      };

    function ow(kk) {
      return "next" === kk.phase ? "\u2192" : Zw[kk.kind]
    }
    const tw = (0, nk.memo)((function(kk) {
      let {
        controller: Rk,
        display: jk
      } = kk;
      const rk = (0, CY.h)(gR, Rk.getNotificationSnapshot()),
        [Yk, Qk] = (0, nk.useState)(!1);
      return (0, CY.e)("qteStateUpdated", (kk => {
        Qk(kk.isActive)
      })), (0, EY.jsxs)("div", {
        className: "SkyblockQuestNotificationAnchor" + (Yk ? " UnderQte" : ""),
        role: "status",
        "aria-live": "polite",
        "aria-atomic": "true",
        children: [rk && (0, EY.jsxs)("div", {
          className: `SkyblockQuestNotification ${rk.kind} ${rk.phase}`,
          style: {
            "--quest-notification-duration": `${rk.durationMs}ms`,
            ...rk.accent && {
              "--quest-notification-accent": rk.accent
            }
          },
          children: [(0, EY.jsxs)("div", {
            className: "SkyblockQuestNotificationSymbols" + (rk.iconItem ? " WithIcon" : ""),
            "aria-hidden": "true",
            children: [(0, EY.jsx)("span", {
              className: "SkyblockQuestNotificationMark",
              children: ow(rk)
            }), rk.iconItem && (0, EY.jsx)("span", {
              className: "SkyblockQuestNotificationIcon",
              children: (0, EY.jsx)(cY.c, {
                itemName: rk.iconItem,
                amount: 0
              })
            })]
          }), (0, EY.jsxs)("div", {
            className: "SkyblockQuestNotificationText",
            children: [(0, EY.jsx)("span", {
              className: "SkyblockQuestNotificationTitle",
              children: rk.title
            }), (0, EY.jsx)("strong", {
              className: "SkyblockQuestNotificationName",
              children: (0, EY.jsx)(xY.d, {
                text: rk.name
              })
            }), rk.description && (0, EY.jsx)("span", {
              className: "SkyblockQuestNotificationDescription",
              children: (0, EY.jsx)(xY.d, {
                text: rk.description
              })
            }), rk.reward && (0, EY.jsx)("span", {
              className: "SkyblockQuestNotificationReward",
              children: (0, EY.jsx)(xY.d, {
                text: rk.reward
              })
            })]
          })]
        }, rk.token), (null === rk || void 0 === rk ? void 0 : rk.waypointNameKey) && (0, EY.jsx)("div", {
          className: "SkyblockQuestNotificationWaypointOrigin",
          "data-waypoint-name-key": rk.waypointNameKey,
          "data-notification-token": rk.token,
          ref: jk.mountWaypointOrigin,
          "aria-hidden": "true"
        }, `waypoint-${rk.token}`)]
      })
    }));

    function Xw(kk) {
      const Rk = parseInt(kk.replace("#", ""), 16);
      return `${Rk>>16&255}, ${Rk>>8&255}, ${255&Rk}`
    }
    const xw = (0, nk.memo)((function(kk) {
      let {
        controller: Rk
      } = kk;
      const {
        t: jk
      } = (0, AY.D)(), rk = (0, CY.h)(lj, Rk.getSnapshot());
      if (!rk) return null;
      const Yk = "arrival" === rk.phase;
      return (0, EY.jsxs)("div", {
        className: YY()("SkyblockPortalTransit", {
          Departure: !Yk,
          Arrival: Yk
        }),
        style: {
          "--portal-rgb": Xw(rk.colour),
          "--portal-duration": `${rk.durationMs}ms`
        },
        role: "status",
        "aria-live": "polite",
        children: [(0, EY.jsx)("div", {
          className: "SkyblockPortalTransitVeil",
          "aria-hidden": "true"
        }), (0, EY.jsx)("div", {
          className: "SkyblockPortalTransitRim",
          "aria-hidden": "true",
          onAnimationEnd: () => {
            Rk.finishArrival(rk.token)
          }
        }), (0, EY.jsxs)("div", {
          className: "SkyblockPortalTransitTitle",
          children: [(0, EY.jsx)("div", {
            className: "SkyblockPortalTransitBand",
            "aria-hidden": "true"
          }), !Yk && (0, EY.jsx)("span", {
            className: "SkyblockPortalTransitEyebrow",
            children: jk("skyblockGame:portalTransitHeading")
          }), (0, EY.jsx)("strong", {
            className: "SkyblockPortalTransitZone",
            children: jk(rk.zoneNameKey)
          })]
        })]
      }, rk.token)
    }));

    function Jw() {
      const kk = document.querySelector(".SkyblockHudCoins"),
        Rk = null === kk || void 0 === kk ? void 0 : kk.getBoundingClientRect();
      return Rk && Rk.width > 0 ? {
        x: Rk.left + Math.min(Rk.width, 24) / 2,
        y: Rk.top + Rk.height / 2
      } : {
        x: window.innerWidth - 48,
        y: 48
      }
    }

    function Nw(kk) {
      return {
        x: kk.left + kk.width / 2,
        y: kk.top + kk.height / 2
      }
    }

    function vw() {
      var kk;
      const Rk = null === (kk = document.querySelector(".HotBar")) || void 0 === kk ? void 0 : kk.getBoundingClientRect();
      return Rk && Rk.width > 0 ? Nw(Rk) : {
        x: window.innerWidth / 2,
        y: window.innerHeight - 40
      }
    }

    function fw(kk) {
      let {
        items: Rk,
        origins: jk,
        target: rk
      } = kk;
      return (0, EY.jsx)("div", {
        className: "SkyblockDailyRewardFlyingItems",
        children: Rk.map(((kk, Rk) => {
          const Yk = jk[Rk];
          return (0, EY.jsx)("span", {
            className: "SkyblockDailyRewardFlyingItem",
            style: {
              left: `${Yk.x}px`,
              top: `${Yk.y}px`,
              "--item-dx": rk.x - Yk.x + "px",
              "--item-dy": rk.y - Yk.y + "px",
              "--item-delay": 2e3 + 160 * Rk + "ms",
              "--item-flight": "700ms"
            },
            children: (0, EY.jsx)(cY.c, {
              itemName: kk.dailyRewardItemName,
              amount: 0
            })
          }, kk.dailyRewardItemName)
        }))
      })
    }

    function iw(kk, Rk) {
      const jk = -Math.PI / 2 + 1.25 * (kk / (Rk - 1) * 2 - 1),
        rk = 70 + kk % 3 * 22;
      return {
        x: Math.cos(jk) * rk,
        y: Math.sin(jk) * rk * .7
      }
    }

    function Vw(kk) {
      let {
        origin: Rk,
        target: jk,
        count: rk
      } = kk;
      const Yk = [];
      for (let Qk = 0; Qk < rk; Qk++) {
        const kk = iw(Qk, rk);
        Yk.push((0, EY.jsx)("span", {
          className: "SkyblockDailyRewardCoin",
          style: {
            left: `${Rk.x}px`,
            top: `${Rk.y}px`,
            "--coin-bx": `${kk.x}px`,
            "--coin-by": `${kk.y}px`,
            "--coin-dx": jk.x - Rk.x + "px",
            "--coin-dy": jk.y - Rk.y + "px",
            "--coin-delay": `${pj(Qk,rk)}ms`,
            "--coin-flight": "650ms"
          },
          children: (0, EY.jsx)(cY.c, {
            itemName: "Gold Coin",
            amount: 0
          })
        }, Qk))
      }
      return (0, EY.jsx)("div", {
        className: "SkyblockDailyRewardCoins",
        children: Yk
      })
    }

    function sw(kk) {
      let {
        day: Rk
      } = kk;
      const jk = Kk[Rk - 1];
      return (0, EY.jsxs)(EY.Fragment, {
        children: [(0, EY.jsxs)("span", {
          className: "SkyblockDailyRewardFooterReward",
          children: [(0, EY.jsx)(cY.c, {
            itemName: "Gold Coin",
            amount: 0
          }), (0, UY.g)(jk.dailyRewardCoins)]
        }), jk.dailyRewardItems.map((kk => (0, EY.jsxs)("span", {
          className: "SkyblockDailyRewardFooterReward",
          children: [(0, EY.jsx)(cY.c, {
            itemName: kk.dailyRewardItemName,
            amount: 0
          }), "\xd7", kk.dailyRewardItemAmount]
        }, kk.dailyRewardItemName)))]
      })
    }

    function uw(kk) {
      let {
        day: Rk
      } = kk;
      const jk = pk(Rk);
      return (0, EY.jsx)("ol", {
        className: "SkyblockDailyRewardStrip",
        children: Kk.map(((kk, rk) => {
          const Yk = rk + 1;
          return (0, EY.jsxs)("li", {
            className: YY()("SkyblockDailyRewardTile", {
              Claimed: Yk < Rk && Yk !== jk,
              Today: Yk === Rk,
              Tomorrow: Yk === jk,
              Jackpot: Yk === ak
            }),
            children: [(0, EY.jsx)("span", {
              className: "SkyblockDailyRewardTileDay",
              children: Yk
            }), (0, EY.jsxs)("span", {
              className: "SkyblockDailyRewardTileReward SkyblockDailyRewardTileCoins",
              children: [(0, EY.jsx)(cY.c, {
                itemName: "Gold Coin",
                amount: 0
              }), (0, UY.g)(kk.dailyRewardCoins)]
            }), kk.dailyRewardItems.map((kk => (0, EY.jsxs)("span", {
              className: "SkyblockDailyRewardTileReward",
              children: [(0, EY.jsx)(cY.c, {
                itemName: kk.dailyRewardItemName,
                amount: 0
              }), "\xd7", kk.dailyRewardItemAmount]
            }, kk.dailyRewardItemName)))]
          }, Yk)
        }))
      })
    }

    function Pw(kk) {
      let {
        view: Rk
      } = kk;
      const {
        t: jk
      } = (0, AY.D)(), rk = (0, nk.useRef)(null), Yk = (0, nk.useRef)(null), [Qk, wk] = (0, nk.useState)(null);
      (0, nk.useLayoutEffect)((() => {
        var kk;
        const Rk = null === (kk = rk.current) || void 0 === kk ? void 0 : kk.getBoundingClientRect();
        if (Rk) {
          var jk, Qk;
          const kk = Array.from(null !== (jk = null === (Qk = Yk.current) || void 0 === Qk ? void 0 : Qk.children) && void 0 !== jk ? jk : [], (kk => Nw(kk.getBoundingClientRect())));
          wk({
            origin: Nw(Rk),
            target: Jw(),
            itemOrigins: kk,
            itemTarget: vw()
          })
        }
      }), []);
      const Tk = pk(Rk.day),
        ck = function(kk, Rk) {
          const [jk, rk] = (0, nk.useState)((() => (0, tR.b)() ? kk : 0));
          return (0, nk.useEffect)((() => {
            if ((0, tR.b)()) return;
            const jk = performance.now();
            let Yk = 0;
            const Qk = wk => {
              const Tk = Math.min(Math.max((wk - jk) / Rk, 0), 1);
              rk(Math.round(kk * (1 - (1 - Tk) ** 3))), Tk < 1 && (Yk = requestAnimationFrame(Qk))
            };
            return Yk = requestAnimationFrame(Qk), () => {
              cancelAnimationFrame(Yk)
            }
          }), [kk, Rk]), jk
        }(Rk.coins, 450);
      return (0, EY.jsxs)("div", {
        className: YY()("SkyblockDailyReward", {
          Jackpot: Rk.day === ak
        }),
        style: {
          "--daily-duration": `${Rk.durationMs}ms`
        },
        role: "status",
        "aria-live": "polite",
        children: [(0, EY.jsx)("div", {
          className: "SkyblockDailyRewardGlow",
          "aria-hidden": "true"
        }), (0, EY.jsxs)("div", {
          className: "SkyblockDailyRewardCard",
          children: [(0, EY.jsxs)("div", {
            className: "SkyblockDailyRewardHeading",
            children: [(0, EY.jsx)("span", {
              className: "SkyblockDailyRewardTitle",
              children: jk("skyblockGame:dailyRewardTitle")
            }), (0, EY.jsx)("span", {
              className: "SkyblockDailyRewardDay",
              children: jk("skyblockGame:dailyRewardDay", {
                day: String(Rk.day)
              })
            })]
          }), (0, EY.jsxs)("div", {
            className: "SkyblockDailyRewardAmount",
            ref: rk,
            children: [(0, EY.jsx)(cY.c, {
              itemName: "Gold Coin",
              amount: 0
            }), (0, EY.jsxs)("span", {
              children: ["+", (0, UY.g)(ck)]
            })]
          }), Rk.items.length > 0 && (0, EY.jsx)("div", {
            className: "SkyblockDailyRewardItems",
            ref: Yk,
            children: Rk.items.map((kk => (0, EY.jsxs)("span", {
              className: "SkyblockDailyRewardItem",
              children: [(0, EY.jsx)(cY.c, {
                itemName: kk.dailyRewardItemName,
                amount: 0
              }), "\xd7", kk.dailyRewardItemAmount]
            }, kk.dailyRewardItemName)))
          }), (0, EY.jsx)(uw, {
            day: Rk.day
          }), (0, EY.jsxs)("div", {
            className: "SkyblockDailyRewardFooter",
            children: [jk("skyblockGame:dailyRewardComeBack"), (0, EY.jsx)(sw, {
              day: Tk
            })]
          })]
        }), null !== Qk && (0, EY.jsx)(Vw, {
          origin: Qk.origin,
          target: Qk.target,
          count: Rk.flyingCoins
        }), null !== Qk && Qk.itemOrigins.length === Rk.items.length && (0, EY.jsx)(fw, {
          items: Rk.items,
          origins: Qk.itemOrigins,
          target: Qk.itemTarget
        })]
      })
    }
    const mw = (0, nk.memo)((function(kk) {
        let {
          controller: Rk
        } = kk;
        const jk = (0, CY.h)(nj, Rk.getSnapshot());
        return jk ? (0, EY.jsx)(Pw, {
          view: jk
        }, jk.token) : null
      })),
      hw = "Gold Coin";

    function gw(kk) {
      return 650 + 220 * kk
    }

    function ew(kk) {
      return {
        "--letter-delay": `${gw(kk)}ms`,
        "--letter-land": `${gw(kk)+300}ms`
      }
    }

    function Ww(kk) {
      let {
        letterCount: Rk
      } = kk;
      return (0, EY.jsxs)("div", {
        className: "SkyblockMailboxArt",
        "aria-hidden": "true",
        children: [(0, EY.jsx)("img", {
          className: "SkyblockMailboxFrame",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAPUlEQVR4nGNgGBTgPxbMgKHoU7Y/Cr7hqI9VMVji8yqV//8veYHxPC0l7ApBEugYp/UgXBNljteN6BrIBwC4hzWhsgbVSgAAAABJRU5ErkJggg==",
          alt: ""
        }), (0, EY.jsx)("img", {
          className: "SkyblockMailboxFrame SkyblockMailboxFrameFlag",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAATElEQVR4nGNgIBP8h2L8iv5f8gJjQor/f16lAlOEU/H/T9n+YIUgGoRvOOpjVQyWACkE0SA8T0sJu0KQBDrGaT0I10SZ43UjugbyAQAsw0ABFINz6QAAAABJRU5ErkJggg==",
          alt: ""
        }), (0, EY.jsx)("img", {
          className: "SkyblockMailboxFrame SkyblockMailboxFrameOpen",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAW0lEQVR4nGNgIBP8h2L8iv5f8gJjQor/f16lAlOEjBlQFH3K9gcrBNEgHGyt9P//rwMYiv/fcNQHKwTRIPzh8SEwxlA4T0sJBYNMBJmM1XoQrokyx+tGdA3kAwD3jUzPjfodhAAAAABJRU5ErkJggg==",
          alt: ""
        }), Array.from({
          length: Rk
        }, ((kk, Rk) => (0, EY.jsx)("img", {
          className: "SkyblockMailboxFlyingLetter",
          style: ew(Rk),
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAP0lEQVR4nGNgoCX4jwOjgP//fx1AwZ+y/f/fcNTHUPz/w+NDKBikaJ6WEnaFa7qCwBhZA0ETcSkEKybGM9QDAOtbYxX7UuH5AAAAAElFTkSuQmCC",
          alt: ""
        }, Rk)))]
      })
    }

    function Ow(kk) {
      var Rk, jk, rk;
      let {
        letter: Yk,
        index: Qk
      } = kk;
      const {
        t: wk
      } = (0, AY.D)(), Tk = null !== (Rk = null === (jk = Yk.items[0]) || void 0 === jk ? void 0 : jk.itemName) && void 0 !== Rk ? Rk : hw;
      return (0, EY.jsxs)("li", {
        className: "SkyblockMailboxLetter",
        style: ew(Qk),
        children: [(0, EY.jsx)("div", {
          className: "SkyblockMailboxStamp",
          "aria-hidden": "true",
          children: (0, EY.jsx)(cY.c, {
            itemName: Tk,
            amount: 0
          })
        }), (0, EY.jsx)("div", {
          className: "SkyblockMailboxReason",
          children: wk(Yk.reasonKey, null !== (rk = Yk.reasonParams) && void 0 !== rk ? rk : void 0)
        }), (0, EY.jsxs)("div", {
          className: "SkyblockMailboxContents",
          children: [Yk.coins > 0 && (0, EY.jsxs)("span", {
            className: "SkyblockMailboxGift SkyblockMailboxCoins",
            children: [(0, EY.jsx)(cY.c, {
              itemName: hw,
              amount: 0
            }), "+", (0, UY.g)(Yk.coins)]
          }), Yk.items.map(((kk, Rk) => (0, EY.jsxs)("span", {
            className: "SkyblockMailboxGift",
            children: [(0, EY.jsx)(cY.c, {
              itemName: kk.itemName,
              amount: 0
            }), kk.label, " \xd7", kk.amount]
          }, Rk)))]
        })]
      })
    }

    function Mw(kk) {
      let {
        view: Rk
      } = kk;
      const {
        t: jk
      } = (0, AY.D)();
      return (0, EY.jsx)("div", {
        className: "SkyblockMailbox",
        style: {
          "--mail-duration": `${Rk.durationMs}ms`,
          "--flag-up": "300ms",
          "--door-open": "500ms",
          "--more-land": `${gw(Rk.letters.length)+300}ms`
        },
        role: "status",
        "aria-live": "polite",
        children: (0, EY.jsxs)("div", {
          className: "SkyblockMailboxCard",
          children: [(0, EY.jsxs)("div", {
            className: "SkyblockMailboxHeading",
            children: [(0, EY.jsx)(Ww, {
              letterCount: Rk.letters.length
            }), (0, EY.jsx)("span", {
              className: "SkyblockMailboxTitle",
              children: jk("skyblockGame:mailboxTitle")
            })]
          }), (0, EY.jsx)("ol", {
            className: "SkyblockMailboxLetters",
            children: Rk.letters.map(((kk, Rk) => (0, EY.jsx)(Ow, {
              letter: kk,
              index: Rk
            }, Rk)))
          }), Rk.more > 0 && (0, EY.jsx)("div", {
            className: "SkyblockMailboxMore",
            children: jk("skyblockGame:mailboxMore", {
              count: String(Rk.more)
            })
          })]
        })
      })
    }
    const kT = (0, nk.memo)((function(kk) {
      let {
        controller: Rk
      } = kk;
      const jk = (0, CY.h)(Fj, Rk.getSnapshot());
      return jk ? (0, EY.jsx)(Mw, {
        view: jk
      }, jk.token) : null
    }));

    function RT(kk) {
      let {
        controller: Rk
      } = kk;
      const {
        t: jk
      } = (0, AY.D)(), rk = (0, CY.h)(dr, Rk.getSnapshot());
      if (null === rk) return null;
      const Yk = rk.fullSet ? "empty" === rk.fuelState ? {
        text: jk("skyblockGame:magmawardHudNoFuel"),
        tone: "empty"
      } : null : {
        text: jk("skyblockGame:magmawardHudFullSet", {
          worn: String(rk.wornCount)
        }),
        tone: "partial"
      };
      return (0, EY.jsx)(wY.f, {
        placement: "statBars",
        children: (0, EY.jsxs)("div", {
          className: YY()("SkyblockMagmawardHud", `SkyblockMagmawardHud-${rk.fuelState}`, {
            "SkyblockMagmawardHud-partial": !rk.fullSet,
            "SkyblockMagmawardHud-armed": rk.fullSet && "empty" !== rk.fuelState
          }),
          children: [null !== rk.flare && (0, EY.jsx)("div", {
            className: `SkyblockMagmawardFlare SkyblockMagmawardFlare-${rk.flare}`
          }, `flare:${rk.flareToken}`), (0, EY.jsx)("div", {
            className: YY()("SkyblockMagmawardPieces", {
              SkyblockMagmawardPiecesComplete: rk.setLit
            }),
            children: rk.pieces.map(((kk, Rk) => (0, EY.jsx)("div", {
              className: YY()("SkyblockMagmawardPiece", {
                SkyblockMagmawardPieceWorn: kk.worn,
                SkyblockMagmawardPieceJustWorn: kk.justWorn
              }),
              children: (0, EY.jsx)(cY.c, {
                itemName: kk.itemName,
                amount: 0
              })
            }, `${Rk}:${kk.wornToken}`)))
          }, `pieces:${rk.setLitToken}`), (0, EY.jsxs)("div", {
            className: "SkyblockMagmawardFuel",
            children: [(0, EY.jsx)("div", {
              className: "SkyblockMagmawardLowGlow"
            }), (0, EY.jsxs)("div", {
              className: YY()("SkyblockMagmawardFuelCounter", rk.pulse && `SkyblockMagmawardFuelCounter-${rk.pulse}`),
              children: [(0, EY.jsx)("div", {
                className: "SkyblockMagmawardFuelIcon",
                children: (0, EY.jsx)(cY.c, {
                  itemName: "Magmaward Fuel",
                  amount: 0
                })
              }), (0, EY.jsx)("span", {
                className: "SkyblockMagmawardFuelCount SmallTextBold",
                children: rk.fuel
              })]
            }, `counter:${rk.pulseToken}`), "burn" === rk.pulse && (0, EY.jsx)("span", {
              className: "SkyblockMagmawardEmber SmallTextBold",
              children: "-1"
            }, `ember:${rk.pulseToken}`)]
          }), Yk && (0, EY.jsx)("div", {
            className: `SkyblockMagmawardCaption SkyblockMagmawardCaption-${Yk.tone} SmallTextBold`,
            children: Yk.text
          })]
        })
      })
    }

    function jT(kk) {
      let {
        controller: Rk
      } = kk;
      const {
        t: jk,
        selectedLanguage: rk
      } = (0, AY.D)(), Yk = (0, CY.h)(Sr, Rk.getSnapshot());
      return null === Yk ? null : (0, EY.jsx)(wY.f, {
        placement: "statBars",
        children: (0, EY.jsxs)("div", {
          className: YY()("SkyblockGlowtideChip", {
            SkyblockGlowtideChipInRange: Yk.inRange
          }),
          style: {
            "--glowtide-colour": Yk.colour
          },
          "aria-label": jk("skyblockGame:glowtideChipLabel"),
          children: [(0, EY.jsx)("div", {
            className: "SkyblockGlowtideChipOrb"
          }), Yk.inRange ? (0, EY.jsx)("span", {
            className: "SkyblockGlowtideChipCall SmallTextBold",
            children: jk("skyblockGame:glowtideChipInRange")
          }, `call:${Yk.inRangeToken}`) : (0, EY.jsxs)(EY.Fragment, {
            children: [(0, EY.jsx)("div", {
              ref: Rk.mountArrow,
              className: "SkyblockGlowtideChipArrow"
            }), (0, EY.jsx)("span", {
              className: "SkyblockGlowtideChipDistance SmallTextBold",
              children: jk("skyblockGame:waypointDistance", {
                distance: lk(Yk.distance, rk.code)
              })
            })]
          })]
        })
      })
    }

    function rT(kk) {
      let {
        controller: Rk
      } = kk;
      const {
        t: jk
      } = (0, AY.D)(), rk = (0, CY.h)(nr, Rk.getSnapshot());
      return null === rk ? null : (0, EY.jsx)(wY.f, {
        placement: "statBars",
        children: (0, EY.jsxs)("div", {
          className: YY()("SkyblockGlowMeter", {
            SkyblockGlowMeterFull: rk.full
          }),
          "aria-label": jk("skyblockGame:glowMeterLabel", {
            fill: String(rk.fill),
            capacity: String(rk.capacity)
          }),
          children: [rk.burst && (0, EY.jsx)("div", {
            className: "SkyblockGlowMeterBurst"
          }, `burst:${rk.burstToken}`), (0, EY.jsxs)("div", {
            className: "SkyblockGlowMeterVial",
            children: [(0, EY.jsx)("div", {
              className: "SkyblockGlowMeterLiquid",
              style: {
                transform: `scaleX(${rk.ratio})`
              }
            }), rk.gained && (0, EY.jsx)("div", {
              className: "SkyblockGlowMeterGlint"
            }, `gain:${rk.gainToken}`), rk.full && Array.from({
              length: 5
            }, ((kk, Rk) => (0, EY.jsx)("span", {
              className: "SkyblockGlowMeterSparkle"
            }, Rk)))]
          }), rk.full && rk.rares.map((kk => (0, EY.jsx)("div", {
            className: "SkyblockGlowMeterRare",
            children: (0, EY.jsx)(cY.c, {
              itemName: kk,
              amount: 0
            })
          }, kk))), rk.ready && (0, EY.jsx)("div", {
            className: "SkyblockGlowMeterReady SmallTextBold",
            children: (0, EY.jsx)("span", {
              children: jk("skyblockGame:glowMeterReady")
            })
          }, `ready:${rk.fullToken}`)]
        })
      })
    }

    function YT(kk) {
      let {
        controller: Rk
      } = kk;
      const {
        t: jk
      } = (0, AY.D)(), rk = (0, CY.h)(ar, Rk.getSnapshot());
      if (null === rk) return null;
      const Yk = "waiting" === rk.phase,
        Qk = {
          animationDuration: `${rk.waitMs}ms`,
          animationDelay: -rk.elapsedMs + "ms"
        },
        wk = Yk ? void 0 : {
          animationDuration: `${rk.waitMs}ms`
        };
      return (0, EY.jsxs)("div", {
        className: Yk ? "SkyblockHushWait" : "SkyblockHushWait SkyblockHushWaitAbandoned",
        children: [Yk && (0, EY.jsxs)("div", {
          className: "SkyblockHushWaitRing",
          children: [Array.from({
            length: 3
          }, ((kk, Rk) => (0, EY.jsx)("span", {
            className: "SkyblockHushWaitRipple"
          }, Rk))), (0, EY.jsx)("span", {
            className: "SkyblockHushWaitClosing",
            style: Qk
          }), (0, EY.jsxs)("svg", {
            className: "SkyblockHushWaitProgress",
            viewBox: "0 0 100 100",
            children: [(0, EY.jsx)("circle", {
              className: "SkyblockHushWaitTrack",
              cx: "50",
              cy: "50",
              r: 46
            }), (0, EY.jsx)("circle", {
              className: "SkyblockHushWaitArc",
              cx: "50",
              cy: "50",
              r: 46,
              pathLength: 100,
              style: Qk
            })]
          }), (0, EY.jsx)("span", {
            className: "SkyblockHushWaitMoon"
          })]
        }), (0, EY.jsx)("div", {
          className: "SkyblockHushWaitLine SmallTextBold",
          style: wk,
          children: jk(rk.line)
        }, rk.lineIndex)]
      }, rk.token)
    }

    function QT(kk) {
      let {
        chart: Rk,
        showHere: jk,
        className: rk
      } = kk;
      return (0, EY.jsx)("div", {
        className: YY()("SkyblockTideChartGrid", rk, null !== Rk.pictureName && "Complete"),
        "aria-hidden": "true",
        children: Rk.cells.map(((kk, rk) => {
          const Yk = 0 !== (Rk.pulseCells & 1 << rk),
            Qk = Rk.castCell === rk;
          return (0, EY.jsx)("span", {
            className: YY()("SkyblockTideChartCell", `Cell-${kk}`, Yk && "Pulse", Qk && "Cast", jk && Rk.hereCell === rk && "Here")
          }, `${rk}:${Yk?`p${Rk.pulseToken}`:""}:${Qk?`c${Rk.castToken}`:""}`)
        }))
      })
    }

    function wT(kk) {
      let {
        controller: Rk
      } = kk;
      const jk = (0, CY.h)(zr, Rk.getSnapshot()),
        {
          t: rk
        } = (0, AY.D)(),
        Yk = jk.chip;
      if (!jk.enabled || null === Yk) return null;
      const Qk = rk("skyblockGame:tideChartsChipLabel", {
        island: Yk.islandName,
        lit: String(Yk.lit),
        ink: String(Yk.ink)
      });
      return (0, EY.jsx)(wY.f, {
        placement: "statBars",
        children: (0, EY.jsxs)("button", {
          type: "button",
          tabIndex: -1,
          className: YY()("SkyblockTideChartsChip", jk.open && "Open", null !== Yk.pictureName && "Complete"),
          "aria-label": Qk,
          title: Qk,
          onMouseDown: kk => {
            kk.preventDefault()
          },
          onClick: Rk.toggle,
          children: [(0, EY.jsx)(QT, {
            chart: Yk,
            showHere: !1,
            className: "Mini"
          }), (0, EY.jsxs)("span", {
            className: "SkyblockTideChartsChipCount SmallTextBold",
            children: [Yk.lit, "/", Yk.ink]
          })]
        })
      })
    }

    function TT(kk) {
      let {
        controller: Rk
      } = kk;
      const jk = (0, CY.h)(zr, Rk.getSnapshot()),
        {
          t: rk
        } = (0, AY.D)(),
        Yk = nY(),
        Qk = jk.card;
      return jk.enabled && null !== Qk ? (0, EY.jsx)(lY.e, {
        show: jk.open,
        close: Rk.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, EY.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockTideChartsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockTideChartsTitle",
          tabIndex: -1,
          ref: Yk,
          onKeyDown: qY,
          children: [(0, EY.jsxs)("header", {
            className: "SkyblockTideChartsHeader",
            children: [(0, EY.jsxs)("div", {
              children: [(0, EY.jsx)("h2", {
                id: "skyblockTideChartsTitle",
                children: rk("skyblockGame:tideChartsTitle")
              }), (0, EY.jsx)("p", {
                className: "SkyblockTideChartsIntro",
                children: rk("skyblockGame:tideChartsIntro")
              })]
            }), (0, EY.jsx)(SY.f, {
              padIgnore: !0,
              ariaLabel: rk("skyblockGame:tideChartsClose"),
              onClick: Rk.dismiss
            })]
          }), jk.tabs.length > 1 && (0, EY.jsx)("div", {
            className: "SkyblockTideChartsTabs",
            role: "group",
            "aria-label": rk("skyblockGame:tideChartsIslands"),
            children: jk.tabs.map((kk => (0, EY.jsx)("button", {
              type: "button",
              className: YY()("SkyblockTideChartsTab", kk.selected && "Selected"),
              "aria-pressed": kk.selected,
              onClick: () => {
                Rk.lE(kk.island)
              },
              children: kk.name
            }, kk.island)))
          }), (0, EY.jsxs)("div", {
            className: "SkyblockTideChartsBody",
            children: [(0, EY.jsx)("div", {
              className: "SkyblockTideChartsMap",
              role: "img",
              "aria-label": Qk.gridLabel,
              children: (0, EY.jsx)(QT, {
                chart: Qk,
                showHere: !0,
                className: "Large"
              })
            }), (0, EY.jsxs)("div", {
              className: "SkyblockTideChartsInfo",
              children: [(0, EY.jsx)("h3", {
                children: Qk.islandName
              }), (0, EY.jsx)("p", {
                className: "SkyblockTideChartsLit",
                children: Qk.litText
              }), null === Qk.pictureName ? (0, EY.jsx)("p", {
                className: "SkyblockTideChartsPicture",
                children: rk("skyblockGame:tideChartsPictureHidden")
              }) : (0, EY.jsx)("p", {
                className: "SkyblockTideChartsPicture Revealed",
                children: rk("skyblockGame:tideChartsPictureRevealed", {
                  picture: Qk.pictureName
                })
              }, Qk.pictureName), (0, EY.jsxs)("ul", {
                className: "SkyblockTideChartsLegend",
                "aria-hidden": "true",
                children: [(0, EY.jsxs)("li", {
                  children: [(0, EY.jsx)("span", {
                    className: "SkyblockTideChartCell Cell-lit"
                  }), rk("skyblockGame:tideChartsLegendLit")]
                }), (0, EY.jsxs)("li", {
                  children: [(0, EY.jsx)("span", {
                    className: "SkyblockTideChartCell Cell-clear"
                  }), rk("skyblockGame:tideChartsLegendClear")]
                }), null !== Qk.hereCell && (0, EY.jsxs)("li", {
                  children: [(0, EY.jsx)("span", {
                    className: "SkyblockTideChartCell Cell-water Here"
                  }), rk("skyblockGame:tideChartsLegendHere")]
                })]
              }), (0, EY.jsxs)("p", {
                className: "SkyblockTideChartsFooter",
                children: [(0, EY.jsx)("span", {
                  children: jk.turnsText
                }), (0, EY.jsx)("span", {
                  children: jk.bookText
                })]
              })]
            })]
          })]
        })
      }) : null
    }
    var cT = jk(1386);

    function yT(kk) {
      var Rk;
      let {
        controller: jk
      } = kk;
      const {
        selectedLanguage: rk
      } = (0, AY.D)(), Yk = rk.code;
      (0, nk.useEffect)((() => {
        jk.setTranslator(((kk, Rk) => (0, AY.v)(Yk, kk, Rk)), Yk, ((kk, Rk) => (0, AY.r)(Yk, kk, Rk)))
      }), [jk, Yk]);
      const Qk = (0, CY.h)(Uk, jk.map.getSnapshot()),
        wk = null !== (0, cT.q)();
      return (0, EY.jsxs)(EY.Fragment, {
        children: [(0, EY.jsx)(tw, {
          controller: jk.quests,
          display: jk.navigation.display
        }), Qk.enabled && !wk && (0, EY.jsx)(oY, {
          controller: jk.navigation
        }), (0, EY.jsx)(GY, {
          controller: jk,
          minimap: Qk.enabled && (null === (Rk = Qk.presentation) || void 0 === Rk ? void 0 : Rk.minimap) && (0, EY.jsx)(ZY, {
            view: Qk.presentation.minimap,
            navigation: jk.navigation,
            controller: jk.map
          }),
          children: (0, EY.jsx)(VY, {
            controller: jk.quests,
            surface: "hud"
          })
        }), (0, EY.jsx)(Hw, {
          controller: jk.navigation
        }), (0, EY.jsx)(xw, {
          controller: jk.portalTransit
        }), (0, EY.jsx)(mw, {
          controller: jk.dailyReward
        }), (0, EY.jsx)(kT, {
          controller: jk.mailbox
        }), (0, EY.jsx)(RT, {
          controller: jk.magmaward
        }), (0, EY.jsx)(jT, {
          controller: jk.glowtide
        }), (0, EY.jsx)(PQ, {
          controller: jk.passage
        }), (0, EY.jsx)(wT, {
          controller: jk.tideCharts
        }), (0, EY.jsx)(rT, {
          controller: jk.glowMeter
        }), (0, EY.jsx)(rw, {
          controller: jk.reachLog
        }), (0, EY.jsx)(YT, {
          controller: jk.hushWait
        }), (0, EY.jsx)(MQ, {
          controller: jk.lampLight
        }), (0, EY.jsx)(tY, {
          controller: jk.skills,
          surface: "hud"
        })]
      })
    }

    function UT(kk) {
      let {
        controller: Rk
      } = kk;
      return (0, EY.jsxs)(EY.Fragment, {
        children: [(0, EY.jsx)(HY, {
          controller: Rk.map,
          navigation: Rk.navigation
        }), (0, EY.jsx)(tY, {
          controller: Rk.skills,
          surface: "menu"
        }), (0, EY.jsx)(VY, {
          controller: Rk.quests,
          surface: "menu"
        }), (0, EY.jsx)(SQ, {
          controller: Rk.dungeons
        }), (0, EY.jsx)(KQ, {
          controller: Rk.collections
        }), (0, EY.jsx)(zQ, {
          controller: Rk.questGraph
        }), (0, EY.jsx)(tQ, {
          controller: Rk.forge
        }), (0, EY.jsx)(sQ, {
          controller: Rk.smuggler
        }), (0, EY.jsx)(Rw, {
          controller: Rk.keepersChair,
          lampLight: Rk.lampLight
        }), (0, EY.jsx)(Kw, {
          controller: Rk.reachLog,
          regulars: Rk.regulars,
          hiddenWaters: Rk.hiddenWaters
        }), (0, EY.jsx)(Tw, {
          controller: Rk.regulars
        }), (0, EY.jsx)(hQ, {
          controller: Rk.passage
        }), (0, EY.jsx)(TT, {
          controller: Rk.tideCharts
        }), (0, EY.jsx)(zw, {
          controller: Rk.dialogue
        }), (0, EY.jsx)(Fw, {
          controller: Rk.autographs
        })]
      })
    }
    var AT = jk(13244);
    const CT = Nj + Pj;

    function ET(kk, Rk) {
      const jk = [{
        sound: "rpgKnifeSlice1",
        beat: Nj,
        lead: 260,
        volume: .5,
        rate: 1
      }, {
        sound: "sweep6",
        beat: Nj,
        lead: 140,
        volume: .35,
        rate: .85
      }, {
        sound: "rpgMetalPot1",
        beat: Nj,
        lead: 100,
        volume: 1,
        rate: .78 + .04 * Math.random()
      }, {
        sound: "hit1",
        beat: Nj,
        lead: 0,
        volume: .8,
        rate: .7
      }, {
        sound: "lowDrum1",
        beat: Nj,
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
        lE: !0,
        beat: 420,
        lead: 160,
        volume: .25,
        rate: 1.4,
        cutAfter: 500
      }, {
        sound: "fireBurn",
        beat: CT + 150,
        lead: 400,
        volume: .6,
        rate: 1.2
      }, {
        sound: "bigDrumSwish",
        lE: !0,
        beat: CT + 80,
        lead: 480,
        volume: .35,
        rate: 1,
        cutAfter: 1400
      }, {
        sound: "magicAccent2",
        beat: CT + 60,
        lead: 180,
        volume: .5 + .06 * kk,
        rate: .82 + .07 * kk
      }];
      return kk >= 4 && jk.push({
        sound: "exp_levelup",
        beat: CT + 120,
        lead: 60,
        volume: .35,
        rate: 1
      }), Rk && jk.push({
        sound: "trumpetFlare",
        beat: CT + 40,
        lead: 20,
        volume: .8,
        rate: 1
      }), jk.push({
        sound: "harp_pling",
        beat: vj,
        lead: 40,
        volume: .2,
        rate: 1.5
      }), jk
    }
    class GT {
      constructor(kk) {
        this.deps = kk, this.pending = new Map, this.localHook = null
      }
      hookWaiting(kk, Rk) {
        this.pending.delete(kk);
        const jk = this.deps.now();
        if (null === Rk) {
          var rk;
          if ((null === (rk = this.localHook) || void 0 === rk ? void 0 : rk.hookId) === kk) {
            const kk = jk >= this.localHook.biteAtMs - 300;
            this.localHook = null, this.deps.onLocalWaitEnded(kk)
          }
          return
        }
        const Yk = jk + Rk;
        this.settle(kk, Yk) || (this.pending.size >= 16 && this.pending.delete(this.pending.keys().next().value), this.pending.set(kk, {
          untilMs: jk + 1e3,
          biteAtMs: Yk
        }))
      }
      getLocalHook() {
        var kk, Rk;
        return null !== (kk = null === (Rk = this.localHook) || void 0 === Rk ? void 0 : Rk.hookId) && void 0 !== kk ? kk : null
      }
      afterRender() {
        if (0 === this.pending.size) return;
        const kk = this.deps.now();
        for (const [Rk, {
            untilMs: jk,
            biteAtMs: rk
          }] of this.pending)(this.settle(Rk, rk) || kk > jk) && this.pending.delete(Rk)
      }
      dispose() {
        this.pending.clear(), this.localHook = null
      }
      settle(kk, Rk) {
        const jk = this.deps.getLineOwner(kk);
        if (null === jk) return !1;
        if (!this.deps.isLocalPlayer(jk)) return !0;
        if (this.localHook = {
            hookId: kk,
            biteAtMs: Rk
          }, !this.deps.isHushWaiting()) {
          const [Rk, jk] = this.deps.getHookPosition(kk);
          this.deps.onCastLanded(Rk, jk)
        }
        return this.deps.onLocalHookSettled(), !0
      }
    }
    var LT = jk(3992);
    const DT = {
        0: [15],
        1: [40, 60, 40],
        2: [40, 60, 40, 60, 60],
        3: [30, 50, 30, 50, 90]
      },
      bT = {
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
    class BT {
      constructor(kk) {
        this.deps = kk, this.tell = null
      }
      receiveTell(kk) {
        let {
          biteTellTier: Rk
        } = kk;
        this.tell = {
          tier: Rk,
          atMs: this.deps.now(),
          burst: !1
        }, this.burstAtHook()
      }
      onLocalHookSettled() {
        null !== this.tell && this.deps.now() - this.tell.atMs <= 500 && this.burstAtHook()
      }
      onLocalWaitEnded(kk) {
        const Rk = this.tell;
        if (this.tell = null, !kk) return;
        const jk = null !== Rk && this.deps.now() - Rk.atMs <= 3e3 ? Rk.tier : 0;
        this.deps.vibrate(DT[jk])
      }
      burstAtHook() {
        const kk = this.tell,
          Rk = this.deps.getLocalHookPosition();
        null === kk || kk.burst || null === Rk || (kk.burst = !0, this.deps.playParticles(function(kk, Rk) {
          let [jk, rk, Yk] = Rk;
          const {
            count: Qk,
            rise: wk,
            colour: Tk
          } = bT[kk], [ck, yk, Uk] = Tk;
          return {
            texture: "glint",
            pos1: [jk - .3, rk, Yk - .3],
            pos2: [jk + .3, rk + .2, Yk + .3],
            dir1: [-.6, wk, -.6],
            dir2: [.6, 1.4 * wk, .6],
            minLifeTime: .5,
            maxLifeTime: .9,
            minEmitPower: 1,
            maxEmitPower: 1.6,
            minSize: .12,
            maxSize: .3,
            manualEmitCount: Qk,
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
              minColor: [ck, yk, Uk, 1],
              maxColor: [255, 255, 255, 1]
            }, {
              timeFraction: 1,
              minColor: [ck, yk, Uk, 0],
              maxColor: [ck, yk, Uk, 0]
            }],
            blendMode: LT.g.Add,
            hideDist: 48
          }
        }(kk.tier, Rk)))
      }
    }
    var IT = jk(1583),
      dT = jk(2613),
      lT = jk(39),
      ST = jk(66576),
      qT = jk(933);
    const nT = qT.e.yE * qT.e.playerEyeToHeightRatio;
    class KT {
      constructor(kk) {
        this.host = kk, this.lava = [], this.loop = null, this.nextUpdateAt = 0
      }
      get listsLava() {
        return this.lava.length > 0
      }
      xA(kk) {
        this.lava = kk, this.nextUpdateAt = 0
      }
      vA() {
        var kk;
        const Rk = this.host.now();
        if (Rk < this.nextUpdateAt) return;
        this.nextUpdateAt = Rk + 250;
        const jk = this.host.playerPosition(),
          rk = jk && this.findNearest([jk[0], jk[1] + nT, jk[2]]);
        if (!rk || rk.distance >= 40) return void this.stop();
        const Yk = .5 * Math.min(1, (40 - rk.distance) / 8);
        this.loop ? this.loop.setRelativeVolume(Yk) : this.loop = this.host.play("lavaFlow", Yk, rk.position, 40 + nT, 9, !0), null === (kk = this.loop) || void 0 === kk || kk.setPosition(rk.position)
      }
      dispose() {
        this.stop(), this.lava = []
      }
      stop() {
        var kk;
        null === (kk = this.loop) || void 0 === kk || kk.stop(), this.loop = null
      }
      findNearest(kk) {
        let Rk = -1,
          jk = 1 / 0;
        for (let rk = 0; rk < this.lava.length; rk += 3) {
          const Yk = this.lava[rk] - kk[0],
            Qk = this.lava[rk + 1] - kk[1],
            wk = this.lava[rk + 2] - kk[2],
            Tk = Yk * Yk + Qk * Qk + wk * wk;
          Tk < jk && (jk = Tk, Rk = rk)
        }
        return Rk < 0 ? null : {
          position: [this.lava[Rk], this.lava[Rk + 1], this.lava[Rk + 2]],
          distance: Math.sqrt(jk)
        }
      }
    }
    var aT = jk(2753),
      pT = jk(66194);
    const zT = {
      "Grey Portal": "Gray"
    };
    for (const JT of Ck.Sc) zT[`${JT} Portal`] = JT;
    const FT = Object.keys(zT),
      HT = Object.fromEntries(FT.map((kk => [kk, (0, Ck.M)(Ck.B[`${(0,Ck.Qd)(zT[kk])}Team`])])));
    Object.fromEntries(FT.map((kk => [kk, Ck.B[`${(0,Ck.Qd)(zT[kk])}UiText`]])));
    class ZT {
      constructor(kk, Rk) {
        this.presentation = kk, this.portal = Rk, this.unlocked = void 0
      }
      xA(kk) {
        const Rk = !1 === this.unlocked && kk;
        this.unlocked = kk, this.vA();
        const {
          min: jk,
          max: rk,
          unlockedBlock: Yk
        } = this.portal;
        if (Rk && this.presentation.hasChunk(...jk)) {
          const [kk, Rk, Qk] = HT[Yk];
          this.presentation.playParticles({
            pos1: [...jk],
            pos2: rk.map((kk => kk + 1)),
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
              minColor: [kk, Rk, Qk, 1],
              maxColor: [Math.min(255, kk + 55), Math.min(255, Rk + 55), Math.min(255, Qk + 90), 1]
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
      vA() {
        var kk;
        const Rk = this.unlocked ? this.portal.unlockedBlock : null !== (kk = this.portal.lockedBlock) && void 0 !== kk ? kk : "Light Gray Portal",
          {
            min: jk,
            max: rk
          } = this.portal;
        for (let Yk = jk[0]; Yk <= rk[0]; Yk++)
          for (let kk = jk[1]; kk <= rk[1]; kk++)
            for (let Qk = jk[2]; Qk <= rk[2]; Qk++) this.presentation.hasChunk(Yk, kk, Qk) && this.presentation.qB(Yk, kk, Qk) !== Rk && this.presentation.DC(Yk, kk, Qk, Rk)
      }
    }
    var oT = jk(1397),
      tT = jk(66634);
    jk(66626);
    const XT = {
        farming_1: {
          raises: kk => "NPC" === kk.type && "chef" === kk.variation,
          rise: .4
        },
        fishing_1: {
          raises: kk => "Draugr Warper" === kk.type,
          rise: .4
        }
      },
      xT = (kk, Rk, jk, rk) => {
        let {
          localPlayerId: Qk
        } = rk;
        const wk = new jY({
          translate: (kk, Rk) => (0, AY.v)(IT.i.get().getCurrentLanguageCode(), kk, Rk),
          translateWithIcons: (kk, Rk) => (0, AY.r)(IT.i.get().getCurrentLanguageCode(), kk, Rk),
          setMenuOpen: kk => {
            kk ? (0, hk.G)() : (0, hk.o)()
          },
          dismissMenu: hk.p,
          publishSkills: kk => {
            gk.l.EA(sR, kk, !0)
          },
          publishQuests: kk => {
            gk.l.EA(hR, kk, !0)
          },
          publishQuestNotification: kk => {
            gk.l.EA(gR, kk, !0)
          },
          publishDungeons: kk => {
            gk.l.EA(OR, kk, !0)
          },
          publishCollections: kk => {
            gk.l.EA(Ij, kk, !0)
          },
          publishMap: kk => {
            gk.l.EA(Uk, kk, !0)
          },
          publishHud: kk => {
            gk.l.EA(Mr, kk, !0)
          },
          publishPortalTransit: kk => {
            gk.l.EA(lj, kk, !0)
          },
          isLoadingScreenUp: () => QY.c.get("loadingOverlayVisible"),
          publishDailyReward: kk => {
            gk.l.EA(nj, kk, !0)
          },
          publishMailbox: kk => {
            gk.l.EA(Fj, kk, !0)
          },
          publishQuestGraph: kk => {
            gk.l.EA(Zj, kk, !0)
          },
          publishForge: kk => {
            gk.l.EA(Mj, kk, !0)
          },
          publishSmuggler: kk => {
            gk.l.EA(jr, kk, !0)
          },
          publishKeepersChair: kk => {
            gk.l.EA(Ur, kk, !0)
          },
          publishReachLog: kk => {
            gk.l.EA(Cr, kk, !0)
          },
          publishLampLight: kk => {
            gk.l.EA(Br, kk, !0)
          },
          publishMagmaward: kk => {
            gk.l.EA(dr, kk, !0)
          },
          publishGlowtide: kk => {
            gk.l.EA(Sr, kk, !0)
          },
          publishGlowMeter: kk => {
            gk.l.EA(nr, kk, !0)
          },
          publishHushWait: kk => {
            gk.l.EA(ar, kk, !0)
          },
          publishPassage: kk => {
            gk.l.EA(Qr, kk, !0)
          },
          publishTideCharts: kk => {
            gk.l.EA(zr, kk, !0)
          },
          publishRegulars: kk => {
            gk.l.EA(Jr, kk, !0)
          },
          publishHiddenWaters: kk => {
            gk.l.EA(Vr, kk, !0)
          },
          publishDialogue: kk => {
            gk.l.EA(ur, kk, !0)
          },
          publishAutographs: kk => {
            gk.l.EA(er, kk, !0)
          },
          onDailyRewardStarted: kk => {
            Hk.playSound(Qk, kk.day === ak ? "trumpetFlare" : "chestOpen", .8, 1)
          },
          onDailyRewardCoinLanded: (kk, Rk) => {
            Hk.playSound(Qk, "exp_collect", .35, 1 + .6 * kk / (Rk - 1)), gk.l.EA(Kj, kk === Rk - 1)
          },
          onDailyRewardItemLanded: kk => {
            Hk.playSound(Qk, "pickUp", .6, 1 + .15 * kk)
          },
          onMailboxStarted: () => {
            Hk.playSound(Qk, "rpgMetalClick", .6, 1), Hk.playSound(Qk, "rpgBookFlip1", .7, 1)
          },
          onDailyRewardFinished: () => {
            Hk.sendMessageToServer("skyblockDailyRewardDone", null)
          },
          journeyStorage: lT.m,
          requestTracking: kk => {
            Hk.sendMessageToServer("skyblockQuestTrack", {
              questTrackId: kk
            })
          },
          requestDungeonEnter: (kk, Rk) => {
            Hk.sendMessageToServer("skyblockDungeonEnter", {
              dungeonEnterId: kk,
              dungeonEnterDifficulty: Rk
            })
          },
          requestQuestJump: kk => {
            Hk.sendMessageToServer(tk, {
              devQuestsAction: "jump",
              devQuestsQuestId: kk
            })
          },
          requestQuestArrive: (kk, Rk) => {
            Hk.sendMessageToServer(tk, {
              devQuestsAction: "arrive",
              devQuestsQuestId: kk,
              devQuestsCompletes: Rk
            })
          },
          requestForge: kk => {
            let {
              blade: Rk,
              guard: jk,
              handle: rk
            } = kk;
            Hk.sendMessageToServer("skyblockForgeSword", {
              forgeBlade: Rk,
              forgeGuard: jk,
              forgeHandle: rk
            })
          },
          requestDialogue: () => {
            Hk.sendMessageToServer("skyblockQuestDialogue", null)
          },
          requestSmuggle: (kk, Rk) => {
            Hk.sendMessageToServer("skyblockSmugglerBuy", {
              smugglerDay: kk,
              smugglerSlot: Rk
            })
          },
          requestKeepersChairAim: kk => {
            Hk.sendMessageToServer("skyblockKeepersChairAim", {
              keepersChairAimIsland: kk
            })
          },
          requestReachLogOpen: () => {
            Hk.sendMessageToServer("skyblockReachLogOpen", null)
          },
          requestLampLight: kk => {
            Hk.sendMessageToServer("skyblockLampLightCommand", kk)
          },
          requestTravel: kk => {
            Hk.sendMessageToServer("skyblockMapTravel", kk)
          }
        });
        let Tk, ck, yk, Ak, Ek, Gk, Ik, dk, lk, Sk, Kk, pk, Fk, Hk, Zk = null;
        const Xk = XT[null !== jk && void 0 !== jk ? jk : ""],
          vk = (kk, Rk) => {
            null !== Xk && void 0 !== Xk && Xk.raises(Rk) && Hk.setNametagOffset(kk, Xk.rise)
          },
          Vk = new BT({
            getLocalHookPosition: () => {
              const kk = sk.getLocalHook();
              return null !== kk && Hk.checkValid(kk) ? Hk.kS(kk) : null
            },
            playParticles: kk => {
              Hk.playParticleEffect(kk)
            },
            vibrate: kk => {
              ek.d.play("fishBite", kk)
            },
            now: () => performance.now()
          }),
          sk = new GT({
            getLineOwner: kk => Hk.checkValid(kk) ? Hk.getLineOwner(kk) : null,
            isLocalPlayer: kk => Hk.isLocalPlayer(kk),
            getHookPosition: kk => {
              const [Rk, , jk] = Hk.kS(kk);
              return [Rk, jk]
            },
            isHushWaiting: () => {
              var kk;
              return "waiting" === (null === (kk = wk.hushWait.getSnapshot()) || void 0 === kk ? void 0 : kk.phase)
            },
            onCastLanded: (kk, Rk) => {
              wk.tideCharts.castLanded(kk, Rk)
            },
            onLocalHookSettled: () => {
              Vk.onLocalHookSettled()
            },
            onLocalWaitEnded: kk => {
              Vk.onLocalWaitEnded(kk)
            },
            now: () => performance.now()
          }),
          Wk = new KT({
            now: () => performance.now(),
            playerPosition: () => Hk.checkValid(Qk) ? Hk.kS(Qk) : null,
            play: (kk, Rk, jk, rk, Yk, wk) => Hk.playSound(Qk, kk, Rk, 1, {
              lk: jk,
              maxHearDist: rk,
              refDistance: Yk
            }, wk)
          }),
          Ok = new Map;
        let Mk;
        return {
          plugins: {
            lavaParticles: (0, mk.b)(Qk, (() => !Wk.listsLava))
          },
          onCreate: kk => {
            Hk = kk, Zk = new pT.SkyblockEntityFacing(kk, Xk ? vk : null), wk.portalTransit.resumeArrival(null !== jk && void 0 !== jk ? jk : null), (null !== jk && void 0 !== jk ? jk : Yk) === Yk && (Mk = gk.l.subscribe("appManagerUpdated|menuStack", (kk => {
              const Rk = (0, oT.x)(kk);
              "inventory" === (null === Rk || void 0 === Rk ? void 0 : Rk.menu) && "Workbench" === Rk.opt && "cross_to_hub" === wk.quests.getTrackedQuestId() && Hk.sendMessageToServer("skyblockWorkbenchOpened", null)
            })));
            for (const [rk, Yk] of Object.entries(null !== (Rk = xk[null !== jk && void 0 !== jk ? jk : ""]) && void 0 !== Rk ? Rk : {})) {
              var Rk;
              Ok.set(rk, new ZT({
                hasChunk: (Rk, jk, rk) => kk.isBlockInLoadedChunk(Rk, jk, rk),
                qB: (Rk, jk, rk) => kk.blockIdToBlockName(kk.getBlockId(Rk, jk, rk)),
                DC: (Rk, jk, rk, Yk) => {
                  kk.DC(Rk, jk, rk, Yk)
                },
                playParticles: Rk => {
                  kk.playParticleEffect(Rk)
                }
              }, Yk))
            }
            Fk = (0, aT.f)((kk => (0, pR.g)(kk) ? (0, pR.e)(kk) : null)), wk.resolveItemName = (Rk, jk) => {
              const rk = kk.getItemStat(Qk, Rk, "displayName");
              return rk && "object" === typeof rk && "translationKey" in rk ? jk(rk.translationKey, (0, AY.o)(rk.params, dT.e.shown)) : "string" === typeof rk ? jk(rk) : Rk
            }, wk.quests.notifications.onShown = kk => {
              "quest" === kk ? Hk.playSound(Qk, "magicAccent1", 1, 1) : "skillLevel" === kk ? Hk.playSound(Qk, "magicAccent1", 1, .6) : "landmark" === kk ? Hk.playSound(Qk, "trumpetFlare", 1, .6) : "npcNote" === kk ? Hk.playSound(Qk, "magicAccent2", .8, 1.1) : "started" === kk ? Hk.playSound(Qk, (0, AT.e)("bigDrumSwish"), 1, 1) : Hk.playSound(Qk, (0, AT.e)("rpgHandleSmallLeather"), 1, 1)
            }, wk.forge.onPartSelected = () => {
              Hk.playSound(Qk, "rpgMetalClick", .6, .9 + .2 * Math.random())
            }, wk.forge.onOpened = () => {
              ! function(kk) {
                kk.preloadSounds(ET(4, !0).map((kk => kk.sound)))
              }(kk)
            }, wk.forge.onForgeStarted = (Rk, jk, rk) => function(kk, Rk, jk, rk, Yk) {
              const Qk = [],
                wk = [],
                Tk = jk => {
                  const rk = kk.playSound(Rk, jk.lE ? (0, AT.e)(jk.sound) : jk.sound, jk.volume, jk.rate);
                  rk && (wk.push(rk), void 0 !== jk.cutAfter && Qk.push(setTimeout((() => {
                    rk.fade(rk.getVolume(), 0, 300)
                  }), jk.cutAfter)))
                };
              for (const ck of ET(jk, rk)) Yk ? Qk.push(setTimeout((() => {
                Tk(ck)
              }), Math.max(0, ck.beat - ck.lead / ck.rate))) : ck.beat !== Nj && "magicAccent2" !== ck.sound && "trumpetFlare" !== ck.sound || Tk(ck);
              return () => {
                for (const kk of Qk) clearTimeout(kk);
                for (const kk of wk) kk.fade(kk.getVolume(), 0, 120)
              }
            }(kk, Qk, Rk, jk, rk), wk.smuggler.onBought = () => {
              (0, ST.c)(Hk, Qk)
            }, wk.compass.register(new Lk(wk.map, !0)), wk.compass.register(new Lk(wk.map, !1)), wk.compass.register(new bk(wk.map)), wk.compass.register(new Bk((() => wk.quests.getSnapshot().compassTarget)));
            for (const jk of ["enemy", "npc"]) wk.compass.register(new Dk(wk.map, jk, (Rk => kk.checkValid(Rk) ? kk.kS(Rk) : void 0), (Rk => kk.isAlive(Rk))))
          },
          onAfterRender: (kk, Rk) => {
            const jk = Hk.checkValid(Qk) ? Hk.kS(Qk) : null;
            wk.navigation.afterRender(jk, performance.now(), Rk), wk.glowtide.afterRender(jk, Rk.cameraHeading), wk.tideCharts.afterRender(jk), sk.afterRender()
          },
          onClose: () => {
            var kk, Rk, jk, rk, Yk, Qk, Uk, Ck, Gk, Lk, Dk, bk, Bk, qk, nk;
            Mk && gk.l.unsubscribe(Mk), null === (kk = Fk) || void 0 === kk || kk(), Wk.dispose(), null === (Rk = Zk) || void 0 === Rk || Rk.dispose(), sk.dispose(), wk.dispose(), null === (jk = Tk) || void 0 === jk || jk(), null === (rk = ck) || void 0 === rk || rk(), null === (Yk = yk) || void 0 === Yk || Yk(), null === (Qk = Ak) || void 0 === Qk || Qk(), null === (Uk = Ek) || void 0 === Uk || Uk(), null === (Ck = Ik) || void 0 === Ck || Ck(), null === (Gk = undefined) || void 0 === Gk || Gk(), null === (Lk = dk) || void 0 === Lk || Lk(), null === (Dk = lk) || void 0 === Dk || Dk(), null === (bk = Sk) || void 0 === bk || bk(), null === (Bk = Kk) || void 0 === Bk || Bk(), null === (qk = undefined) || void 0 === qk || qk(), null === (nk = pk) || void 0 === nk || nk()
          },
          onPlayerChangeBlock: (kk, Rk, rk, Yk, Tk, ck) => {
            if (kk === Qk && "Air" === ck) {
              const kk = Hk.getClientOption(Qk, "creative");
              wk.skills.predictBlock([Rk, rk, Yk], Tk, kk);
              const ck = function(kk, Rk) {
                  if ("hub" === Rk || "farming_1" === Rk || "mining_1" === Rk) return !fk.has(kk) || "hub" !== Rk && "mining_1" !== Rk ? Object.hasOwn(Nk, kk) ? Nk[kk] : void 0 : Jk
                }(Tk, jk),
                yk = ("hub" === jk || "mining_1" === jk) && (Ck.qd.some((kk => kk === Tk)) || Object.hasOwn(ik, Tk) || "mining_1" === jk && "Block of Coal" === Tk);
              kk || void 0 === ck && !yk || Hk.DC(Rk, rk, Yk, null !== ck && void 0 !== ck ? ck : Jk)
            }
          },
          onPlayerAttackEntity: (kk, Rk) => {
            if (kk !== Qk || "Player" !== Hk.getEntityType(Rk)) return;
            const [jk, rk, Yk] = Hk.kS(Rk);
            Hk.burstParticlePreset("critical", [jk, rk + 1, Yk], 10)
          },
          onChangeBlockFail: kk => {
            for (const {
                Hk: Rk
              }
              of kk) wk.skills.rejectBlock(Rk)
          },
          onReceivedMessageFromServer: (kk, Rk) => {
            if ("skyblockGatedPortal" === kk) {
              var jk;
              const [kk, rk] = Rk;
              return void(null === (jk = Ok.get(kk)) || void 0 === jk || jk.xA(rk))
            }
            if ("skyblockDailyReward" === kk) return void wk.dailyReward.xA(Rk);
            if ("skyblockMailbox" === kk) return void wk.mailbox.xA(Rk);
            if ("skyblockPortalTransit" === kk) return void wk.portalTransit.xA(Rk);
            if ("skyblockLava" === kk) return void Wk.xA(Rk);
            if ("skyblockForge" === kk) return void wk.forge.xA(Rk);
            if ("skyblockMagmaward" === kk) return void wk.magmaward.xA(Rk);
            if ("skyblockGlowtide" === kk) return void wk.glowtide.xA(Rk);
            if ("skyblockGlowMeter" === kk) return void wk.glowMeter.xA(Rk);
            if ("skyblockHushWait" === kk) return void wk.hushWait.xA(Rk);
            if ("skyblockPassage" === kk) {
              const kk = Rk;
              return wk.passage.xA(kk), wk.reachLog.receivePassagePhase(kk.passagePhase), Sk ??= (0, qk.y)({
                id: "skyblockPassage",
                order: 5,
                labelKey: "skyblockGame:passageButton",
                icon: {
                  kind: "item",
                  name: "Moonfish"
                },
                panel: !0,
                onClick: wk.passage.show
              }), void wk.keepersChair.receivePassage({
                keepersChairPassagePhase: kk.passagePhase,
                keepersChairPassageNextPhase: kk.passageNextPhase,
                keepersChairPassageTurnsInMs: kk.passageTurnsInMs
              })
            }
            if ("skyblockTideCharts" === kk) {
              const kk = Rk;
              return wk.tideCharts.xA(kk), void(kk.tideCharts.length > 0 && (Kk ??= (0, qk.y)({
                id: "skyblockTideCharts",
                order: 8,
                labelKey: "skyblockGame:tideChartsTitle",
                icon: {
                  kind: "item",
                  name: "Chunk Map"
                },
                panel: !0,
                onClick: wk.tideCharts.show
              })))
            }
            if (kk === uk.B) {
              var rk;
              const {
                hookId: kk,
                waiting: jk
              } = Rk;
              return void sk.hookWaiting(kk, null !== (rk = null === jk || void 0 === jk ? void 0 : jk.remainingMs) && void 0 !== rk ? rk : null)
            }
            if ("skyblockBiteTell" === kk) return void Vk.receiveTell(Rk);
            if ("skyblockSmuggler" === kk) return void wk.smuggler.xA(Rk);
            if ("skyblockKeepersChair" === kk) return wk.keepersChair.xA(Rk), void wk.lampLight.setAtChair(wk.keepersChair.isAtChair());
            if ("skyblockLampLight" === kk) {
              const kk = Rk;
              var Yk;
              if (wk.lampLight.xA(kk), kk.lampLightReleasing) lk ??= (0, qk.y)({
                id: "skyblockLampLightKeepCatches",
                order: 7,
                labelKey: "skyblockGame:lampLightKeepCatches",
                icon: {
                  kind: "item",
                  name: "Bucket"
                },
                onClick: () => {
                  wk.lampLight.setRelease(!1)
                }
              });
              else null === (Yk = lk) || void 0 === Yk || Yk(), lk = void 0;
              return
            }
            if ("skyblockRegulars" === kk) return void wk.regulars.xA(Rk);
            if ("skyblockHiddenWaters" === kk) return void wk.hiddenWaters.xA(Rk);
            if ("skyblockReachLog" === kk) return wk.reachLog.xA(Rk), void(dk ??= (0, qk.y)({
              id: "skyblockReachLog",
              order: 6,
              labelKey: "skyblockGame:reachLogTitle",
              icon: {
                kind: "item",
                name: Gr
              },
              onClick: wk.reachLog.ask
            }));
            if ("skyblockBurrowDoor" === kk) {
              for (const [kk, jk, rk, Yk] of Rk) Hk.DC(kk, jk, rk, Yk);
              return
            }
            if ("skyblockHud" === kk) wk.receiveHud(Rk);
            else if ("skyblockMap" === kk) wk.map.xA(Rk);
            else if (kk === Pk.f) wk.skills.xA(Rk);
            else if (kk === zk && "dialogue" === Rk.kind) wk.dialogue.xA(Rk);
            else if (kk === zk) wk.quests.xA(Rk);
            else if ("skyblockDungeons" === kk) wk.dungeons.xA(Rk);
            else if ("sbCollections" === kk) wk.collections.xA(Rk);
            else if ("skyblockQuestGraph" === kk) wk.questGraph.xA(Rk);
            else {
              if ("skyblockAutographs" !== kk) return;
              wk.autographs.xA(Rk)
            }
            if (!ck && wk.map.getSnapshot().enabled) {
              const kk = (0, qk.y)({
                  id: "skyblockMap",
                  order: 3,
                  labelKey: "skyblockGame:map",
                  icon: {
                    kind: "item",
                    name: "Compass"
                  },
                  panel: !0,
                  onClick: wk.map.show
                }),
                Rk = (0, hk.Q)(wk.map.show);
              ck = () => {
                kk(), Rk()
              }
            }!yk && wk.skills.getSnapshot().enabled && (yk = (0, qk.y)({
              id: "skyblockSkills",
              order: 0,
              labelKey: "skyblockGame:skills",
              icon: {
                kind: "item",
                name: "Iron Sword"
              },
              panel: !0,
              onClick: wk.skills.show
            })), !Ik && wk.collections.getSnapshot().enabled && (Ik = (0, qk.y)({
              id: "skyblockCollections",
              order: 2.5,
              labelKey: "skyblockGame:collections",
              icon: {
                kind: "item",
                name: "Coal"
              },
              panel: !0,
              onClick: wk.collections.show
            })), !Ak && wk.quests.getSnapshot().enabled && (Ak = (0, qk.y)({
              id: "skyblockQuests",
              order: 1,
              labelKey: "skyblockGame:quests",
              icon: {
                kind: "item",
                name: "Book"
              },
              panel: !0,
              onClick: wk.quests.show
            })), !pk && wk.autographs.getSnapshot().enabled && (pk = (0, qk.y)({
              id: "skyblockAutographs",
              order: 5,
              labelKey: "skyblockGame:autographs",
              icon: {
                kind: "item",
                name: "Name Tag"
              },
              panel: !0,
              onClick: wk.autographs.show
            }));
            const Qk = wk.dungeons.getSnapshot().enabled;
            var Uk;
            (yk || Ak || Qk) && Gk !== Qk && (Gk = Qk, null === (Uk = Ek) || void 0 === Uk || Uk(), Ek = (0, qk.y)({
              id: "skyblockDungeons",
              order: 2,
              labelKey: "skyblockGame:dungeons",
              icon: {
                kind: "image",
                src: tT
              },
              disabled: !Qk,
              panel: !0,
              onClick: wk.dungeons.show
            }));
            Tk || (Tk = (0, hk.V)((0, nk.createElement)(yT, {
              controller: wk
            }), {
              content: (0, nk.createElement)(UT, {
                controller: wk
              }),
              onClose: wk.close
            }))
          },
          vA: () => {
            var kk;
            for (const Rk of Ok.values()) Rk.vA();
            Wk.vA(), null === (kk = Zk) || void 0 === kk || kk.vA(), wk.skills.vA(), wk.quests.vA(), wk.dailyReward.vA(), wk.mailbox.vA(), wk.map.vA()
          }
        }
      }
  },
  66774: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => Qk,
      g: () => Yk
    });
    var rk = jk(472);
    const Yk = (0, rk.Ib)([0, 0, -1]),
      Qk = [{
        name: "S",
        bearing: (0, rk.Ib)([0, 0, 1])
      }, {
        name: "E",
        bearing: (0, rk.Ib)([-1, 0, 0])
      }, {
        name: "N",
        bearing: Yk
      }, {
        name: "W",
        bearing: (0, rk.Ib)([1, 0, 0])
      }]
  },
  66356: (kk, Rk, jk) => {
    function rk(kk, Rk, jk) {
      const rk = new Set,
        Yk = new ResizeObserver(jk),
        Qk = () => {
          const Rk = new Set(document.querySelectorAll(kk));
          let Qk = !1;
          for (const kk of rk) Rk.has(kk) || (Yk.unobserve(kk), rk.delete(kk), Qk = !0);
          for (const kk of Rk) rk.has(kk) || (Yk.observe(kk), wk.observe(kk, {
            attributes: !0,
            attributeFilter: ["class", "style"]
          }), rk.add(kk));
          Qk && jk()
        },
        wk = new MutationObserver((Rk => {
          Rk.some((kk => "attributes" === kk.type)) && jk(), Rk.some((Rk => function(kk, Rk, jk) {
            if ("childList" !== kk.type) return !1;
            for (const rk of kk.addedNodes)
              if (rk instanceof Element && (rk.matches(Rk) || rk.querySelector(Rk))) return !0;
            for (const rk of kk.removedNodes)
              if (rk instanceof Element)
                for (const kk of jk)
                  if (rk.contains(kk)) return !0;
            return !1
          }(Rk, kk, rk))) && Qk()
        }));
      wk.observe(document.body, {
        childList: !0,
        subtree: !0
      });
      for (const Tk of Rk) Yk.observe(Tk);
      return window.addEventListener("resize", jk), Qk(), jk(), () => {
        Yk.disconnect(), wk.disconnect(), window.removeEventListener("resize", jk)
      }
    }
    jk.d(Rk, {
      b: () => rk
    })
  },
  66778: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => Yk,
      f: () => Qk
    });
    var rk = jk(66774);

    function Yk(kk, Rk, jk) {
      return [100 * (jk.mapMaxX - kk) / (jk.mapMaxX - jk.mapMinX), 100 * (Rk - jk.mapMinZ) / (jk.mapMaxZ - jk.mapMinZ)]
    }

    function Qk(kk, Rk, jk, Qk) {
      const [wk, Tk] = Yk(kk, Rk, Qk), ck = rk.g - jk;
      return {
        rotation: ck,
        transform: `rotate(${ck}rad) translate(-${wk}%, -${Tk}%)`
      }
    }
  },
  12790: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => Tk,
      d: () => ck
    });
    var rk = jk(21),
      Yk = jk(1802),
      Qk = jk(117);
    const wk = {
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

    function Tk() {
      return (0, Qk.isMobile)() && "function" === typeof navigator.vibrate
    }
    const ck = new class {
      constructor(kk) {
        this.deps = kk, this.lastAt = new Map, this.lastAnyAt = -1 / 0, this.playingUntil = -1 / 0, this.playingPriority = 0
      }
      play(kk, Rk) {
        var jk;
        if (!this.deps.enabled()) return;
        const rk = wk[kk],
          Yk = null !== Rk && void 0 !== Rk ? Rk : rk.pattern;
        if (null === Yk) return void console.warn("No vibration pattern for", kk);
        const Qk = this.deps.now();
        Qk - this.lastAnyAt < 40 && rk.priority < this.playingPriority || Qk - (null !== (jk = this.lastAt.get(kk)) && void 0 !== jk ? jk : -1 / 0) < rk.minGapMs || Qk < this.playingUntil && rk.priority < this.playingPriority || (this.lastAt.set(kk, Qk), this.lastAnyAt = Qk, this.playingUntil = Qk + Yk.reduce(((kk, Rk) => kk + Rk), 0), this.playingPriority = rk.priority, this.deps.vibrate(Yk))
      }
    }({
      vibrate: kk => {
        navigator.vibrate([...kk])
      },
      now: () => performance.now(),
      enabled: () => Tk() && rk.c.get("isTouchScreen") && rk.c.get("clientEscMenuOptions").vibration && !(0, Yk.i)()
    })
  },
  45576: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => Gk
    });
    var rk = jk(933),
      Yk = jk(45390);
    const Qk = 1.2,
      wk = {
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
        sU: .5,
        EYk: !1
      },
      Tk = {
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
        sU: .5,
        EYk: !1
      },
      ck = {
        physicsBodyDimensions: {
          width: rk.e.cE,
          height: rk.e.yE
        },
        hitBoxDimensions: {
          width: rk.e.cE + .4,
          height: rk.e.yE + .6
        },
        eyeHeight: rk.e.yE * rk.e.playerEyeToHeightRatio,
        rideHeight: rk.e.yE - .3,
        sU: .5,
        EYk: !1
      },
      yk = {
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
        sU: .5,
        EYk: !1
      },
      Uk = {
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
        sU: .5,
        EYk: !1
      },
      Ak = {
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
        sU: .5,
        EYk: !1
      },
      Ck = {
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
        sU: .5,
        EYk: !1
      },
      Ek = {
        Player: {
          defaultName: "Player",
          physicsBodyDimensions: {
            width: rk.e.cE,
            height: rk.e.yE
          },
          hitBoxDimensions: {
            width: rk.e.cE + .4,
            height: rk.e.yE + .6
          },
          eyeHeight: rk.e.yE * rk.e.playerEyeToHeightRatio,
          rideHeight: rk.e.yE - .1,
          sU: Yk.d.sU,
          EYk: !0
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
          sU: .5,
          EYk: !1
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
          sU: .5,
          EYk: !1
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
          sU: .5,
          EYk: !1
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
          sU: .5,
          EYk: !1
        },
        Camel: {
          modelScale: Qk,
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
          sU: .5,
          EYk: !1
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
          sU: .5,
          EYk: !1
        },
        "Cave Golem": wk,
        "Draugr Zombie": {
          ...ck,
          defaultPose: "zombie"
        },
        "Draugr Skeleton": ck,
        "Frost Golem": wk,
        "Frost Zombie": {
          ...ck,
          defaultPose: "zombie"
        },
        "Frost Skeleton": ck,
        "Draugr Knight": {
          physicsBodyDimensions: {
            width: rk.e.cE,
            height: rk.e.yE
          },
          hitBoxDimensions: {
            width: rk.e.cE + .4,
            height: 2.8
          },
          eyeHeight: 1.9,
          rideHeight: 1.8,
          sU: .5,
          EYk: !1
        },
        Wolf: yk,
        Bear: Uk,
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
          sU: .5,
          EYk: !1
        },
        Stag: Ak,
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
          sU: .5,
          EYk: !1
        },
        Gorilla: Ck,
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
          sU: .5,
          EYk: !1
        },
        "Draugr Huntress": ck,
        "Magma Golem": wk,
        "Spirit Golem": wk,
        "Spirit Wolf": yk,
        "Spirit Bear": Uk,
        "Spirit Stag": Ak,
        "Spirit Gorilla": Ck,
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
          sU: .5,
          EYk: !1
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
          sU: .5,
          EYk: !1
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
          sU: .5,
          EYk: !1
        },
        NPC: {
          physicsBodyDimensions: {
            width: rk.e.cE,
            height: rk.e.yE
          },
          hitBoxDimensions: {
            width: rk.e.cE + .4,
            height: rk.e.yE + .6
          },
          eyeHeight: rk.e.yE * rk.e.playerEyeToHeightRatio,
          rideHeight: rk.e.yE - .1,
          sU: .5,
          EYk: !1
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
          sU: .5,
          EYk: !1
        },
        "Bobino Musculino": {
          physicsBodyDimensions: {
            width: rk.e.cE,
            height: rk.e.yE
          },
          hitBoxDimensions: {
            width: rk.e.cE + .4,
            height: rk.e.yE + .6
          },
          eyeHeight: rk.e.yE * rk.e.playerEyeToHeightRatio,
          rideHeight: rk.e.yE - .1,
          sU: .5,
          EYk: !1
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
          sU: .5,
          EYk: !1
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
          sU: .5,
          EYk: !1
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
          sU: .5,
          EYk: !1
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
          sU: .5,
          EYk: !1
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
          sU: .5,
          EYk: !1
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
          sU: .5,
          EYk: !1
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
          sU: .5,
          EYk: !1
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
          sU: .5,
          EYk: !1
        },
        Zombie: {
          ...ck,
          defaultPose: "zombie"
        },
        Skeleton: ck,
        Mummy: {
          ...ck,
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
          sU: .5,
          EYk: !1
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
          sU: .5,
          EYk: !1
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
          sU: .5,
          EYk: !1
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
          sU: .5,
          EYk: !1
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
          sU: .5,
          EYk: !1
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
          sU: .5,
          EYk: !1
        },
        "Iron Guardian": Tk,
        "Gold Guardian": Tk,
        "Diamond Guardian": Tk,
        "Moonstone Guardian": Tk,
        "Iron Goofy Golem": Tk,
        "Gold Goofy Golem": Tk,
        "Diamond Goofy Golem": Tk,
        "Moonstone Goofy Golem": Tk,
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
          sU: .5,
          EYk: !1
        }
      };

    function Gk(kk) {
      return Ek[kk]
    }
  },
  9832: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => rk
    });
    const rk = {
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
  13113: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => Yk,
      f: () => rk
    });
    const rk = "skyblockSkills",
      Yk = "skills_test_gym"
  },
  66789: (kk, Rk, jk) => {
    var rk = {
      "./combat_1.png": 66794,
      "./dungeon_crumbling_crypt.png": 66798,
      "./dungeon_frozen_hollow.png": 66806,
      "./dungeon_wildwood_grove.png": 66812,
      "./dungeons.png": 66819,
      "./farming_1.png": 66826,
      "./fishing_1.png": 66834,
      "./hub.png": 66843,
      "./island.png": 66850,
      "./mining_1.png": 66856,
      "./mining_1_bridge.png": 66864,
      "./mining_1_gallery.png": 66869,
      "./mining_1_hollow.png": 66875,
      "./mining_1_village.png": 66880
    };

    function Yk(kk) {
      var Rk = Qk(kk);
      return jk(Rk)
    }

    function Qk(kk) {
      if (!jk.o(rk, kk)) {
        var Rk = new Error("Cannot find module '" + kk + "'");
        throw Rk.code = "MODULE_NOT_FOUND", Rk
      }
      return rk[kk]
    }
    Yk.keys = function() {
      return Object.keys(rk)
    }, Yk.resolve = Qk, kk.exports = Yk, Yk.id = 66789
  },
  66794: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/combat_1.72ac23641446e4f80923.png"
  },
  66798: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/dungeon_crumbling_crypt.39389aef74bd36e64180.png"
  },
  66806: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/dungeon_frozen_hollow.042bf06d2cfd2c68c7e6.png"
  },
  66812: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/dungeon_wildwood_grove.d5115bf7a4d3fc811ff4.png"
  },
  66819: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/dungeons.6836b40c30687755a545.png"
  },
  66826: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/farming_1.88c6a10630aed3ef8195.png"
  },
  66834: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/fishing_1.c63e97744abce5bb9af7.png"
  },
  66843: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/hub.2531ead8f8a327f34b1c.png"
  },
  66850: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/island.205bb9973a65f87b60a3.png"
  },
  66856: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/mining_1.98c7a7e3424532a89b98.png"
  },
  66864: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/mining_1_bridge.65d4e676030492359993.png"
  },
  66869: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/mining_1_gallery.f9f2baffc0a921cd9ffe.png"
  },
  66875: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/mining_1_hollow.82ed2e9c753519918230.png"
  },
  66880: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/mining_1_village.855cb5fdab046ca65e04.png"
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);