export const id = 34;
export const ids = [34, 67];
export const modules = {
  40495: (ff, tf, If) => {
    If.d(tf, {
      e: () => Cf,
      i: () => Uf,
      j: () => uf,
      k: () => rf,
      o: () => zf,
      q: () => Jf,
      s: () => wf
    });
    var bf = If(37375),
      ef = If(3982),
      Lf = If(3984),
      nf = If(11211),
      Ef = If(1761),
      af = If(40070),
      df = If(77),
      sf = If(88),
      Df = If(1474);

    function zf() {
      var ff;
      return (0, Ef.f)(ef.h, (0, ef.D)()), (0, Df.jsx)(Df.Fragment, {
        children: null === (ff = (0, ef.D)()) || void 0 === ff ? void 0 : ff.content
      })
    }

    function uf(ff) {
      var tf;
      let {
        show: If
      } = ff;
      (0, Ef.f)(ef.h, (0, ef.D)());
      const af = null === (tf = (0, ef.D)()) || void 0 === tf ? void 0 : tf.menu;
      return (0, df.useEffect)((() => {
        var ff;
        If || (null === af || void 0 === af || null === (ff = af.onClose) || void 0 === ff || ff.call(af), (0, Lf.o)())
      }), [If, af]), (0, df.useEffect)((() => If ? (0, nf.e)(Lf.w, Lf.h) : void 0), [If]), (0, Df.jsx)(bf.c, {
        showing: If,
        globallyUniqueKey: "clientGameMenu",
        children: null === af || void 0 === af ? void 0 : af.content
      })
    }
    const Xf = new Map;

    function of(ff) {
      let tf = Xf.get(ff);
      return tf || (tf = new af.d, Xf.set(ff, tf)), tf
    }

    function Cf(ff) {
      let {
        placement: tf = "bottom"
      } = ff;
      const If = (0, df.useRef)(null);
      return (0, df.useLayoutEffect)((() => of(tf).claim(If.current)), [tf]), (0, Df.jsx)("div", {
        ref: If,
        id: `clientGameHud-${tf}`,
        style: {
          display: "contents"
        }
      })
    }

    function wf(ff) {
      return (0, af.g)(of(ff))
    }

    function Uf(ff) {
      let {
        children: tf,
        placement: If = "bottom"
      } = ff;
      const bf = wf(If);
      return bf ? (0, sf.createPortal)(tf, bf) : null
    }
    const Jf = new af.d;

    function rf() {
      const ff = (0, af.g)(Jf);
      return (0, Df.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === ff ? void 0 : {
          "--top-hud-floor": `${ff}px`
        },
        children: (0, Df.jsx)(Cf, {
          placement: "topCentre"
        })
      })
    }
  },
  6998: (ff, tf, If) => {
    If.d(tf, {
      d: () => Cf,
      h: () => wf
    });
    var bf = If(1293),
      ef = If.n(bf),
      Lf = If(77),
      nf = If(1379),
      Ef = If(7007),
      af = If(2373),
      df = If(3952),
      sf = If(7015),
      Df = If(1474);
    const zf = new WeakMap;
    let uf = 0;

    function Xf(ff) {
      let tf = zf.get(ff);
      return void 0 === tf && (tf = uf++, zf.set(ff, tf)), tf
    }

    function of(ff) {
      let {
        piece: tf
      } = ff;
      return "space" === tf.kind ? (0, Df.jsx)(Df.Fragment, {
        children: tf.text
      }) : (0, Df.jsx)("span", {
        className: "DialogueWord",
        style: {
          "--word-delay": `${tf.delayMs}ms`
        },
        children: (0, Df.jsx)(Ef.c, {
          text: "icon" === tf.kind ? `[[${tf.icon}]]` : tf.text
        })
      })
    }

    function Cf(ff) {
      let {
        display: tf
      } = ff;
      const {
        selectedLanguage: If
      } = (0, nf.B)(), bf = (0, Lf.useMemo)((() => (0, sf.e)((0, sf.f)(tf).plan.pieces)), [tf, If.code]);
      return (0, Df.jsxs)("div", {
        className: ef()("Dialogue", {
          DialogueAnimateIn: !1 !== tf.animateIn
        }),
        children: [tf.speakerName && (0, Df.jsx)(af.d, {
          text: tf.speakerName,
          className: "DialogueSpeaker"
        }), (0, Df.jsx)("p", {
          className: "DialogueLine",
          children: bf.map(((ff, tf) => 1 === ff.length && "space" === ff[0].kind ? ff[0].text : (0, Df.jsx)("span", {
            className: "DialogueGlue",
            children: ff.map(((ff, tf) => (0, Df.jsx)(of, {
              piece: ff
            }, tf)))
          }, tf)))
        })]
      })
    }
    const wf = (0, Lf.memo)((function() {
      const ff = (0, df.j)("dialogue");
      return (0, Df.jsx)("div", {
        className: "DialogueAnchor",
        "data-camera-keeper": "",
        role: "status",
        "aria-live": "polite",
        "aria-atomic": "true",
        children: ff && (0, Df.jsx)(Cf, {
          display: ff
        }, Xf(ff))
      })
    }))
  },
  7007: (ff, tf, If) => {
    If.d(tf, {
      c: () => Ef
    });
    var bf = If(77),
      ef = If(440),
      Lf = If(2535),
      nf = If(1474);

    function Ef(ff) {
      let {
        text: tf
      } = ff;
      const If = [];
      let Ef = "";
      return (0, ef.rc)(tf).forEach(((ff, tf) => {
        if ("string" === typeof ff || !(0, Lf.g)(ff.icon)) return void(Ef += "string" === typeof ff ? ff : ff.icon);
        const ef = Math.max(0, Ef.trimEnd().search(/\S{1,12}$/));
        If.push((0, nf.jsxs)(bf.Fragment, {
          children: [Ef.slice(0, ef), (0, nf.jsxs)("span", {
            className: "InlineIconTextGlue",
            children: [Ef.slice(ef), (0, nf.jsx)("span", {
              className: "InlineIconTextIcon",
              role: "img",
              "aria-label": ff.icon,
              children: (0, nf.jsx)(Lf.c, {
                itemName: ff.icon,
                amount: 0
              })
            })]
          })]
        }, tf)), Ef = ""
      })), If.push(Ef), (0, nf.jsx)(nf.Fragment, {
        children: If
      })
    }
  },
  37375: (ff, tf, If) => {
    If.d(tf, {
      c: () => Lf
    });
    var bf = If(6279),
      ef = If(6282);

    function Lf(ff) {
      let {
        children: tf,
        showing: If,
        globallyUniqueKey: Lf,
        alwaysMountChildren: nf = !1,
        doGameplayStartStopOnShow: Ef = !0,
        keepsMovement: af = !1
      } = ff;
      return (0, ef.d)(!0, If, Lf, af), (0, bf.b)(Ef, If), If || nf ? tf : null
    }
  },
  11211: (ff, tf, If) => {
    If.d(tf, {
      d: () => Lf,
      e: () => ef
    });
    let bf = null;
    const ef = function(ff) {
        const tf = {
          cycle: ff,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return bf = tf, () => {
          bf === tf && (bf = null)
        }
      },
      Lf = () => {
        var ff;
        return null !== (ff = bf) && void 0 !== ff && ff.canCycle() ? bf.cycle : null
      }
  },
  40223: (ff, tf, If) => {
    If.d(tf, {
      c: () => ef,
      e: () => Lf
    });
    const bf = new WeakMap;

    function ef(ff, tf) {
      return bf.set(ff, tf), ff
    }

    function Lf(ff) {
      var tf;
      return null !== (tf = bf.get(ff)) && void 0 !== tf ? tf : null
    }
  },
  64479: (ff, tf, If) => {
    If.d(tf, {
      c: () => bf
    });
    class bf {
      constructor(ff, tf, If) {
        this.Os = ff, this.beforeOpen = tf, this.afterClose = If, this.open = !1, this.Cz = !1, this.snapshot = void 0, this.getSnapshot = () => this.snapshot, this.show = () => {
          this.isEnabled() && !this.Cz && (this.open = !0, this.beforeOpen(this), this.emit())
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
      closePanel(ff) {
        this.open = !1, this.onClosed(), this.emit(), this.afterClose(ff)
      }
      onClosed() {}
      dispose() {
        this.open = !1, this.emit(), this.Cz = !0
      }
      isEnabled() {
        return !0
      }
      emit() {
        this.Cz || (this.snapshot = this.buildSnapshot(), this.Os(this.snapshot))
      }
    }
  },
  64142: (ff, tf, If) => {
    If.r(tf), If.d(tf, {
      SkyblockEntityFacing: () => Ef,
      needsSkyblockEntityFacing: () => nf
    });
    var bf = If(728),
      ef = If(3658),
      Lf = If(52839);

    function nf(ff, tf) {
      if (ff.metaInfo === bf.d || "Iron Guardian" === ff.type || "Gold Guardian" === ff.type) return !0;
      if ("Pig" === ff.type) return "sitting" === ff.pose;
      if ("Person" !== ff.meshKind || void 0 === ff.meshOpts) return !1;
      let If = null === tf || void 0 === tf ? void 0 : tf.get(ff.meshOpts);
      if (void 0 === If) {
        var Lf, nf;
        const bf = (0, ef.i)(ff);
        If = !1, "pig_napoleon" === (null === bf || void 0 === bf || null === (Lf = bf.opts.textures) || void 0 === Lf ? void 0 : Lf.head) ? If = !0 : "npc_pig_head" === (null === bf || void 0 === bf || null === (nf = bf.opts.textures) || void 0 === nf ? void 0 : nf.head) && (If = "sitting" === bf.opts.pose || "sitting"), tf && (tf.size >= 256 && tf.clear(), tf.set(ff.meshOpts, If))
      }
      return "sitting" === If ? "sitting" === ff.pose : If
    }(0, Lf.f)("skyblock", ((ff, tf) => {
      tf.setFacingTolerance(nf(ff) ? 0 : null)
    }));
    class Ef {
      constructor(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.api = ff, this.alsoVisit = tf, this.facing = new Set, this.nextFacing = new Set, this.meshFacingCache = new Map, this.visit = ff => {
          var tf;
          const If = this.api.getEntityInfo(ff);
          If && (nf(If, this.meshFacingCache) && (this.api.setFacingTolerance(ff, 0), this.nextFacing.add(ff)), null === (tf = this.alsoVisit) || void 0 === tf || tf.call(this, ff, If))
        }
      }
      tD() {
        const {
          api: ff
        } = this, tf = this.nextFacing;
        ff.forEachEntity(this.visit);
        for (const If of this.facing) tf.has(If) || ff.setFacingTolerance(If, null);
        this.facing.clear(), this.nextFacing = this.facing, this.facing = tf
      }
      dispose() {
        for (const ff of this.facing) this.api.setFacingTolerance(ff, null);
        this.facing.clear(), this.meshFacingCache.clear()
      }
    }
  },
  64745: (ff, tf, If) => {
    If.r(tf), If.d(tf, {
      default: () => mE
    });
    var bf = If(44205);
    const ef = "island";
    var Lf = If(64731);

    function nf(ff, tf, If) {
      const bf = "local" === tf,
        nf = ff.background,
        af = tf => nf ? (0, Lf.b)(tf[0] - ff.mapOrigin[0], tf[2] - ff.mapOrigin[2], nf.bounds) : [50, 50],
        df = (ff.insideDungeon ? [] : ff.landmarks).map((ff => {
          var tf, bf;
          return {
            id: ff.id,
            name: If(ff.visited && ff.nameKey ? null !== (tf = ff.mapLabelKey) && void 0 !== tf ? tf : ff.nameKey : "skyblockGame:mapUnknown"),
            icon: ff.visited && null !== (bf = ff.icon) && void 0 !== bf ? bf : "unknown",
            visited: ff.visited,
            current: !1,
            position: af(ff.position),
            travelKind: "landmark",
            travelId: ff.id
          }
        })),
        sf = ff.zones.map((tf => {
          var bf;
          return {
            id: tf.id,
            name: If(tf.visited && tf.nameKey ? tf.nameKey : "skyblockGame:mapUnknown"),
            icon: tf.visited && null !== (bf = tf.icon) && void 0 !== bf ? bf : "unknown",
            visited: tf.visited,
            current: tf.id === ff.zoneId,
            position: tf.position,
            thumbnail: tf.visited ? tf.id : void 0,
            travelKind: "zone",
            travelId: tf.id
          }
        })),
        Df = ff.insideDungeon || !nf ? [] : ff.portals.map((ff => {
          var tf;
          return {
            id: ff.id,
            name: If(null !== (tf = ff.nameKey) && void 0 !== tf ? tf : "skyblockGame:mapUnknown"),
            icon: ff.visited ? "dungeons" === ff.destination ? "portal_orange" : "portal" : "unknown",
            visited: ff.visited,
            current: !1,
            position: af(ff.position),
            colour: ff.colour,
            travelKind: "zone",
            travelId: ff.destination
          }
        })),
        zf = bf ? df : sf,
        uf = zf.filter((ff => ff.visited)).length,
        Xf = nf ? (nf.bounds.mapMaxX - nf.bounds.mapMinX) / (nf.bounds.mapMaxZ - nf.bounds.mapMinZ) : 2,
        of = nf ? JSON.stringify([nf.bounds, ff.mapOrigin]) : "";
      return {
        local: bf,
        points: zf,
        portals: bf ? Df : [],
        progress: zf.length ? If("skyblockGame:mapDiscovered", {
          current: String(uf),
          total: String(zf.length)
        }) : null,
        percent: zf.length ? 100 * uf / zf.length : 0,
        canTravel: [...zf, ...bf ? Df : []].some((ff => ff.visited && !ff.current)),
        noLandmarks: bf && !ff.insideDungeon && 0 === df.length,
        background: nf ? {
          imageKey: nf.imageKey,
          fallbackImageKey: ff.zoneId,
          geometryKey: of,
          label: If(nf.labelKey),
          colour: nf.backgroundColour,
          ratio: Xf
        } : null,
        connections: Ef(ff.zones),
        minimap: nf ? {
          imageKey: nf.imageKey,
          fallbackImageKey: ff.zoneId,
          geometryKey: of,
          label: If(nf.labelKey),
          colour: nf.backgroundColour,
          caption: If(ff.zoneId === ef ? "skyblockGame:zoneIsland" : nf.labelKey),
          width: (nf.bounds.mapMaxX - nf.bounds.mapMinX) / nf.minimapSpan * 100 + "%",
          height: (nf.bounds.mapMaxZ - nf.bounds.mapMinZ) / nf.minimapSpan * 100 + "%",
          markers: [...df, ...Df]
        } : null
      }
    }

    function Ef(ff) {
      const tf = new Set;
      return ff.flatMap((If => If.connections.flatMap((bf => {
        const ef = ff.find((ff => ff.id === bf)),
          Lf = [If.id, bf].sort().join("|");
        return !ef || tf.has(Lf) ? [] : (tf.add(Lf), [{
          id: `${If.id}-${bf}`,
          start: If.position,
          end: ef.position,
          explored: If.visited && ef.visited
        }])
      }))))
    }
    var af = If(64479);
    class df extends af.c {}
    const sf = "skyblockMapView";
    class Df extends df {
      constructor(ff, tf, If) {
        let ef = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {},
          Lf = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {},
          nf = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Date.now;
        super(ff, ef, Lf), this.requestTravel = tf, this.translate = If, this.now = nf, this.entities = [], this.map = null, this.tab = "local", this.pending = null, this.nextRequestId = 0, this.feedbackKey = "", this.snapshot = {
          presentation: null,
          enabled: !1,
          open: !1,
          tab: "local",
          map: null,
          pending: !1,
          feedback: ""
        }, this.showLocal = () => {
          this.selectTab("local"), this.show()
        }, this.selectTab = ff => {
          this.tab = ff, this.feedbackKey = "", this.emit()
        }, this.travel = (ff, tf) => {
          if (!this.map || this.pending || this.Cz) return;
          const If = ("zone" === ff ? this.map.zones : this.map.landmarks).find((ff => ff.id === tf));
          if (If) {
            if (this.map.insideDungeon) this.feedbackKey = "skyblockGame:mapDungeonTravelDisabled";
            else if ("fastTravelEnabled" in If && !If.fastTravelEnabled) this.feedbackKey = "skyblockGame:mapLandmarkTravelDisabled";
            else if (If.visited)
              if ("zone" === ff && tf === this.map.zoneId) this.feedbackKey = "skyblockGame:mapAlreadyHere";
              else {
                const If = ++this.nextRequestId;
                this.pending = {
                  requestId: If,
                  expiresAt: this.now() + bf.e
                }, this.feedbackKey = "skyblockGame:mapTravelling", this.requestTravel({
                  mapTravelKind: ff,
                  mapTravelTargetId: tf,
                  mapTravelRequestId: If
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
      setTranslator(ff) {
        this.translate = ff, this.emit()
      }
      Fs(ff) {
        var tf;
        if (!this.Cz)
          if ("entities" !== ff.kind)
            if ("open" !== ff.kind) {
              var If, bf;
              if ("snapshot" === ff.kind)(null === (If = ff.snapshot) || void 0 === If ? void 0 : If.zoneId) !== (null === (bf = this.map) || void 0 === bf ? void 0 : bf.zoneId) && (this.pending = null, this.feedbackKey = ""), this.map = ff.snapshot, !this.map && this.open && this.close();
              else if ("travelQueued" === ff.kind) {
                var ef;
                ff.requestId === (null === (ef = this.pending) || void 0 === ef ? void 0 : ef.requestId) && (this.pending.expiresAt = 1 / 0, this.close())
              } else if (ff.requestId === (null === (tf = this.pending) || void 0 === tf ? void 0 : tf.requestId)) {
                var Lf;
                this.pending = null, this.feedbackKey = null !== (Lf = ff.errorKey) && void 0 !== Lf ? Lf : "", null === ff.errorKey && this.close()
              }
              this.emit()
            } else this.show();
        else this.entities = ff.entities
      }
      tD() {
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
          presentation: this.map ? nf(this.map, this.tab, this.translate) : null,
          enabled: this.isEnabled(),
          open: this.open,
          tab: this.tab,
          map: this.map,
          pending: null !== this.pending,
          feedback: this.feedbackKey ? this.translate(this.feedbackKey) : ""
        }
      }
    }
    var zf = If(452);
    const uf = 67.5 * Math.PI / 180;

    function Xf(ff, tf) {
      const If = Math.abs(ff);
      if (If > uf || tf.trackHalfWidth <= 0) return null;
      const bf = tf.trackHalfWidth,
        ef = tf.screenHalfWidth / (tf.tanHalfFovX * Math.max(.5, Math.cos(tf.pitch))),
        Lf = Math.min(Math.atan(.6 * bf / ef), .75 * uf),
        nf = ef * Math.tan(Lf);
      let Ef;
      if (If <= Lf) Ef = ef * Math.tan(If);
      else {
        const ff = uf - Lf,
          tf = Math.max(0, ef * ff / (Math.cos(Lf) ** 2 * (bf - nf)) - 1),
          af = (If - Lf) / ff;
        Ef = nf + (bf - nf) * (1 + tf) * af / (1 + tf * af)
      }
      return 50 + Math.sign(ff) * Ef * 50 / bf
    }
    class of {
      constructor(ff, tf) {
        this.map = ff, this.visited = tf, this.id = void 0, this.enabled = !0, this.range = 96, this.limit = 40, this.id = tf ? "landmarks" : "unknownLandmarks"
      }
      getPoints() {
        const ff = this.map.getSnapshot().map;
        return !ff || ff.insideDungeon ? [] : ff.landmarks.filter((ff => ff.visited === this.visited)).map((ff => {
          var tf, If;
          return {
            id: `landmark:${ff.id}`,
            position: ff.position,
            icon: null !== (tf = ff.icon) && void 0 !== tf ? tf : "unknown",
            nameKey: null !== (If = ff.nameKey) && void 0 !== If ? If : "skyblockGame:compassUnknown",
            kind: this.visited ? "landmark" : "unknown"
          }
        }))
      }
    }
    class Cf {
      constructor(ff, tf, If, bf) {
        this.map = ff, this.kind = tf, this.position = If, this.alive = bf, this.id = void 0, this.enabled = !0, this.range = void 0, this.limit = void 0, this.id = tf, this.range = "enemy" === tf ? 48 : 64, this.limit = 12
      }
      PU(ff) {
        if ("enemy" !== this.kind || this.alive(ff.iL)) return this.position(ff.iL)
      }
      getPoints() {
        const ff = [];
        for (const bf of this.map.getEntities()) {
          if (bf.kind !== this.kind || "enemy" === this.kind && !this.alive(bf.compassEntityId)) continue;
          const ef = this.position(bf.compassEntityId);
          var tf, If;
          if (ef) ff.push({
            id: `${this.kind}:${bf.compassEntityId}`,
            iL: bf.compassEntityId,
            kind: this.kind,
            icon: null !== (tf = bf.icon) && void 0 !== tf ? tf : bf.npcSkin ? `npc_${bf.npcSkin}` : this.kind,
            displayName: bf.displayName,
            position: ef,
            nameKey: null !== (If = bf.nameKey) && void 0 !== If ? If : "enemy" === this.kind ? "skyblockGame:compassEnemy" : "skyblockGame:compassNpc"
          })
        }
        return ff
      }
    }
    class wf {
      constructor(ff) {
        this.map = ff, this.id = "portals", this.enabled = !0, this.range = 96, this.limit = 12
      }
      getPoints() {
        const ff = this.map.getSnapshot().map;
        return !ff || ff.insideDungeon ? [] : ff.portals.map((ff => {
          var tf;
          return {
            id: "portal:" + ff.id,
            kind: "portal",
            position: ff.position,
            nameKey: null !== (tf = ff.nameKey) && void 0 !== tf ? tf : "skyblockGame:compassUnvisitedZone",
            icon: ff.visited ? "dungeons" === ff.destination ? "portal_orange" : "portal" : "unknown",
            colour: ff.colour
          }
        }))
      }
    }
    class Uf {
      constructor(ff) {
        this.target = ff, this.id = "quest", this.enabled = !0, this.range = 1 / 0, this.limit = 1
      }
      getPoints() {
        const ff = this.target();
        return ff ? [{
          id: "quest",
          kind: "quest",
          icon: "quest",
          position: ff.position,
          nameKey: ff.nameKey
        }] : []
      }
    }

    function Jf(ff, tf, If) {
      let bf = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ff.position;
      const ef = bf[0] - tf[0],
        Lf = bf[2] - tf[2];
      return {
        ...ff,
        position: bf,
        offset: zf.d.computeShortestRotation(If, (0, zf.Eb)([ef, 0, Lf])),
        UD: Math.hypot(ef, bf[1] - tf[1], Lf)
      }
    }
    let rf;

    function Tf(ff, tf) {
      var If;
      return (null === (If = rf) || void 0 === If ? void 0 : If.locale) !== tf && (rf = {
        locale: tf,
        near: new Intl.NumberFormat(tf, {
          minimumFractionDigits: 1,
          maximumFractionDigits: 1
        }),
        far: new Intl.NumberFormat(tf, {
          minimumFractionDigits: 0,
          maximumFractionDigits: 0
        })
      }), (ff < 10 ? rf.near : rf.far).format(ff)
    }
    class Of {
      constructor() {
        this.providers = new Map, this.candidates = [], this.refreshAt = 0
      }
      register(ff) {
        return this.providers.set(ff.id, ff), this.refreshAt = 0, () => {
          this.providers.get(ff.id) === ff && (this.providers.delete(ff.id), this.refreshAt = 0)
        }
      }
      frame(ff, tf, If) {
        if (If >= this.refreshAt) {
          this.refreshAt = If + 200, this.candidates = [];
          for (const tf of this.providers.values()) {
            if (!tf.enabled) continue;
            const If = tf.getPoints().map((tf => {
              const If = tf.position;
              return {
                point: tf,
                UD: Math.hypot(If[0] - ff[0], If[1] - ff[1], If[2] - ff[2])
              }
            })).filter((ff => ff.UD <= tf.range)).sort(((ff, tf) => ff.UD - tf.UD)).slice(0, tf.limit);
            for (const {
                point: ff
              }
              of If) this.candidates.push({
              provider: tf,
              point: ff
            })
          }
        }
        const bf = [];
        for (const {
            point: ef,
            provider: Lf
          }
          of this.candidates) {
          if (!Lf.enabled) continue;
          const If = Lf.PU ? Lf.PU(ef) : ef.position;
          if (If) {
            const Lf = Jf(ef, ff, tf, If);
            Math.abs(Lf.offset) <= uf && bf.push(Lf)
          }
        }
        return bf
      }
      dispose() {
        this.providers.clear(), this.candidates = []
      }
    }
    var kf = If(3984),
      Kf = If(77);
    const lf = [{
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
      Bf = lf.length;

    function Qf(ff) {
      return ff >= Bf ? 1 : ff + 1
    }
    const Yf = "skyblockQuests",
      Af = Object.freeze({
        easy: "skyblockGame:difficultyEasy",
        medium: "skyblockGame:difficultyMedium",
        hard: "skyblockGame:difficultyHard",
        insane: "skyblockGame:difficultyInsane"
      }),
      Sf = Object.freeze({
        easy: "#77b326",
        medium: "#eac03d",
        hard: "#df7622",
        insane: "#e74d4d"
      });

    function Vf(ff) {
      let tf = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      const If = Math.max(0, Math.floor(ff)),
        bf = Math.floor(If % 1e3 / 100),
        ef = Math.floor(If / 1e3),
        Lf = ef % 60,
        nf = Math.floor(ef / 60),
        Ef = nf % 60,
        af = Math.floor(nf / 60),
        df = ff => ff < 10 ? `0${ff}` : String(ff),
        sf = tf ? `.${bf}` : "";
      return af > 0 ? `${af}:${df(Ef)}:${df(Lf)}${sf}` : `${Ef}:${df(Lf)}${sf}`
    }
    const jf = "skyblockDevQuests",
      Rf = "none",
      Pf = {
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
      yf = "Compressed Messy Stone",
      mf = {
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
      hf = ["Stone", "Diorite", "Andesite", "Granite"],
      vf = new Set(hf),
      Nf = (Object.keys(mf), {
        "Pure Coal Ore": "Coal Ore",
        "Pure Iron Ore": "Iron Ore",
        "Pure Gold Ore": "Gold Ore",
        "Pure Diamond Ore": "Diamond Ore",
        "Pure Moonstone Ore": "Moonstone Ore"
      });
    const Gf = ["Magmasteel Helmet", "Magmasteel Chestplate", "Magmasteel Gauntlets", "Magmasteel Leggings", "Magmasteel Boots"];

    function Zf(ff, tf) {
      const If = Math.floor(5 * ff / (2 * tf + 1));
      return Math.min(4, Math.max(0, If))
    }
    var xf = If(755);
    var Mf = If(39980);
    var Wf = If(64098),
      qf = If(3982),
      gf = If(28),
      pf = If(11398);
    const Ff = ["foraging", "combat", "mining", "farming", "fishing", "exploration"],
      Hf = 1e3;

    function ft(ff) {
      return Math.max(0, ff)
    }

    function tt(ff) {
      return 1 + .01 * ft(ff)
    }

    function It(ff) {
      return 1 + .005 * ft(ff)
    }

    function bt(ff) {
      return 1 + .005 * ft(ff)
    }

    function et(ff) {
      return .01 * ft(ff)
    }

    function Lt(ff) {
      return 150 / (150 + ft(ff))
    }

    function nt(ff) {
      return 1 + .002 * ft(ff)
    }

    function Et(ff) {
      return Math.round(10 * ff) / 10
    }

    function dt(ff, tf) {
      switch (ff) {
        case "foraging":
          return {
            translationKey: "skyblockGame:foragingBenefit", percent: Et(100 * (It(tf) - 1))
          };
        case "combat":
          return {
            translationKey: "skyblockGame:combatBenefit", percent: Et(100 * (tt(tf) - 1))
          };
        case "mining":
          return {
            translationKey: "skyblockGame:miningBenefit", percent: Et(100 * (bt(tf) - 1))
          };
        case "farming":
          return {
            translationKey: "skyblockGame:farmingBenefit", percent: Et(100 * et(tf))
          };
        case "fishing":
          return {
            translationKey: "skyblockGame:fishingBenefit", percent: Et(100 * (1 - Lt(tf)))
          };
        case "exploration":
          return {
            translationKey: "skyblockGame:explorationBenefit", percent: Et(100 * (nt(tf) - 1))
          }
      }
    }

    function ct(ff) {
      return "farming" === ff ? 200 : 100
    }

    function st(ff, tf) {
      if (!Number.isSafeInteger(ff) || ff < 0) throw new Error("Skill XP must be a non-negative safe integer");
      const If = ct(tf),
        bf = ff => function(ff, tf) {
          return ct(ff) * tf * (tf + 1) / 2
        }(tf, ff);
      let ef = Math.min(Hf, Math.floor((Math.sqrt(8 * ff / If + 1) - 1) / 2));
      return ef < Hf && bf(ef + 1) <= ff ? ef++ : bf(ef) > ff && ef--, {
        totalXp: ff,
        level: ef,
        xpIntoLevel: ff - bf(ef),
        xpForNextLevel: ef === Hf ? null : If * (ef + 1)
      }
    }
    const Dt = new Set(["Apple Block", "Plum Block", "Coconut Block", "Pear Block", "Cherry Block", "Mango Block", "Banana Block"]);

    function zt(ff) {
      return Dt.has(ff)
    }
    const ut = new Set(zf.tb);

    function Xt(ff) {
      return ut.has(ff)
    }
    new Set(["Watermelon", "Melon", "Wheat|FreshlyGrown", "Rice|FreshlyGrown", "Corn Plant|FreshlyGrown", "Chili Pepper Plant|FreshlyGrown", "Chili Pepper Plant|Lava|FreshlyGrown", "Tomato Plant|FreshlyGrown", "Tomato Plant|Top|FreshlyGrown", "Carrot Plant|FreshlyGrown", "Potato Plant|FreshlyGrown", "Sugar Cane Plant|FreshlyGrown", "Sugar Cane Plant|Top|FreshlyGrown", "Coffee Plant|FreshlyGrown", "Lettuce Plant|FreshlyGrown", "Cauliflower Plant|FreshlyGrown", "Parsnip Plant|FreshlyGrown", "Red Cabbage Plant|FreshlyGrown", "Beetroot Plant|FreshlyGrown"]);
    const ot = {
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
      Ct = {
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
      wt = {
        ...Ct,
        ...Object.fromEntries(Object.entries(Nf).map((ff => {
          let [tf, If] = ff;
          return [tf, 9 * Ct[If]]
        })))
      },
      Ut = {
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
      Jt = {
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
    const rt = {
        foraging: "Iron Axe",
        combat: "Iron Sword",
        mining: "Iron Pickaxe",
        farming: "Iron Hoe",
        fishing: "Rusty Rod",
        exploration: "Compass"
      },
      Tt = {
        foraging: [80, 220, 100],
        combat: [240, 70, 70],
        mining: [60, 220, 240],
        farming: [245, 220, 60],
        fishing: [70, 120, 245],
        exploration: [255, 180, 70]
      };

    function Ot(ff) {
      return `rgb(${Tt[ff].join(", ")})`
    }

    function kt(ff, tf, If) {
      if (!If) return ff(tf);
      const bf = {};
      for (const [ef, Lf] of Object.entries(If)) bf[ef] = "string" === typeof Lf ? Lf : ff(Lf.translationKey);
      return ff(tf, bf)
    }
    class Kt {
      constructor(ff, tf) {
        this.now = ff, this.getJournal = tf, this.pending = [], this.current = null, this.followUp = null, this.shownAt = 0, this.expiresAt = 0, this.token = 0, this.held = !1, this.onShown = () => {}
      }
      enqueue(ff) {
        const tf = lt(ff);
        if (tf) this.pending.push(ff);
        else {
          const tf = this.pending.findIndex(lt);
          this.pending.splice(-1 === tf ? this.pending.length : tf, 0, ff)
        }
        return (null === this.current || null !== this.followUp && !tf) && (this.advance(), !0)
      }
      setHeld(ff) {
        return this.held = ff, !ff && null === this.current && this.pending.length > 0 && (this.advance(), !0)
      }
      tD() {
        const ff = this.getJournal(),
          tf = this.followUp;
        if (null !== this.current && this.now() >= this.expiresAt) return this.showFollowUp(null === tf ? this.findFollowUp(this.current) : null), !0;
        if ("explore" === (null === tf || void 0 === tf ? void 0 : tf.kind) && ff && ff.active.length > 0) return this.showFollowUp(this.findFollowUp(this.current)), !0;
        if ("step" === (null === tf || void 0 === tf ? void 0 : tf.kind)) {
          const ff = this.findFollowUp(this.current);
          if ("step" !== (null === ff || void 0 === ff ? void 0 : ff.kind) || ff.questId !== tf.questId || ff.step.id !== tf.step.id) return this.showFollowUp(ff, this.expiresAt), !0
        }
        return !1
      }
      clear() {
        this.pending = [], this.current = null, this.followUp = null, this.expiresAt = 0
      }
      getView(ff, tf, If) {
        var bf, ef, Lf, nf;
        if (null === this.current) return null;
        if ("skillLevel" === this.current.questCompletionKind) return this.getSkillLevelView(this.current, ff, If);
        if ("landmark" === this.current.questCompletionKind) return this.getLandmarkView(this.current, ff);
        if ("npcNote" === this.current.questCompletionKind) return this.getNpcNoteView(this.current, ff, tf);
        const {
          questCompletionKind: Ef,
          questCompletionNameKey: af
        } = this.current, df = "step" === this.current.questCompletionKind ? this.current.questCompletionNameParams : void 0, sf = "quest" === this.current.questCompletionKind ? this.current.questCompletionCoins : 0, Df = "step" === (null === (bf = this.followUp) || void 0 === bf ? void 0 : bf.kind) ? this.followUp : null, zf = "explore" === (null === (ef = this.followUp) || void 0 === ef ? void 0 : ef.kind);
        let uf;
        return uf = zf ? ff("skyblockGame:questExploreTitle") : null !== Df ? "quest" === Ef ? ff("skyblockGame:questNextQuestTitle", {
          quest: ff(Df.questNameKey)
        }) : ff("skyblockGame:questNextStepTitle") : ff("started" === Ef ? "skyblockGame:questStartedTitle" : "quest" === Ef ? "skyblockGame:questCompletedTitle" : "skyblockGame:subquestCompletedTitle"), {
          token: this.token,
          kind: null === this.followUp ? Ef : "step",
          phase: null === this.followUp ? "completion" : "next",
          title: uf,
          name: zf ? tf("skyblockGame:questExploreName") : null !== Df ? kt(tf, Df.step.nameKey, Df.step.nameParams) : kt(tf, af, df),
          description: zf ? tf("skyblockGame:questExploreDescription") : null === Df ? null : kt(tf, Df.step.descriptionKey, Df.step.descriptionParams),
          reward: null === this.followUp && sf > 0 ? tf("skyblockGame:questCoinRewardSuffix", {
            amount: sf.toLocaleString(If)
          }) : null,
          iconItem: null !== (Lf = null === Df || void 0 === Df ? void 0 : Df.step.questIconItem) && void 0 !== Lf ? Lf : null,
          accent: null,
          durationMs: this.expiresAt - this.shownAt,
          waypointNameKey: null !== Df && (null === (nf = this.getJournal()) || void 0 === nf ? void 0 : nf.trackedQuestId) === Df.questId ? Df.step.nameKey : null
        }
      }
      getSkillLevelView(ff, tf, If) {
        let {
          skill: bf,
          beforeLevel: ef,
          level: Lf
        } = ff;
        const nf = dt(bf, ef),
          Ef = dt(bf, Lf);
        return {
          token: this.token,
          kind: "skillLevel",
          phase: "completion",
          title: tf(`skyblockGame:${bf}`),
          name: tf("skyblockGame:skillLevelUp", {
            to: Lf.toLocaleString(If)
          }),
          description: nf.percent === Ef.percent ? null : tf(`${Ef.translationKey}Change`, {
            before: nf.percent.toLocaleString(If),
            after: Ef.percent.toLocaleString(If)
          }),
          reward: null,
          iconItem: rt[bf],
          accent: Ot(bf),
          durationMs: this.expiresAt - this.shownAt,
          waypointNameKey: null
        }
      }
      getLandmarkView(ff, tf) {
        let {
          landmarkNameKey: If
        } = ff;
        return {
          token: this.token,
          kind: "landmark",
          phase: "completion",
          title: tf("skyblockGame:landmarkDiscovered"),
          name: tf(If),
          description: null,
          reward: null,
          iconItem: null,
          accent: null,
          durationMs: this.expiresAt - this.shownAt,
          waypointNameKey: null
        }
      }
      getNpcNoteView(ff, tf, If) {
        let {
          titleKey: bf,
          textKey: ef,
          params: Lf = {},
          nameKeys: nf = {},
          iconItem: Ef = null
        } = ff;
        const af = {
          ...Lf
        };
        for (const [df, sf] of Object.entries(nf)) af[df] = tf(sf);
        return {
          token: this.token,
          kind: "npcNote",
          phase: "completion",
          title: tf(bf),
          name: If(ef, af),
          description: null,
          reward: null,
          iconItem: Ef,
          accent: null,
          durationMs: this.expiresAt - this.shownAt,
          waypointNameKey: null
        }
      }
      durationMs() {
        var ff;
        if (null !== this.followUp) return 5600;
        switch (null === (ff = this.current) || void 0 === ff ? void 0 : ff.questCompletionKind) {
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
      showFollowUp(ff, tf) {
        null === ff || this.held ? this.advance() : (this.followUp = ff, this.token++, this.shownAt = this.now(), this.expiresAt = null !== tf && void 0 !== tf ? tf : this.shownAt + this.durationMs())
      }
      findFollowUp(ff) {
        var tf;
        const If = this.getJournal();
        if (!If || this.hasPendingQuestPopup() || lt(ff)) return null;
        const bf = "started" === ff.questCompletionKind ? If.active.some((tf => tf.id === ff.questCompletionQuestId)) : "quest" === ff.questCompletionKind ? If.completed.some((tf => tf.id === ff.questCompletionQuestId)) : [...If.active, ...If.completed].some((tf => tf.id === ff.questCompletionQuestId && tf.subquests.some((tf => tf.id === ff.questCompletionStepId && "completed" === tf.status))));
        if (!bf) return null;
        if ("quest" === ff.questCompletionKind && 0 === If.active.length && !this.hasPendingQuestPopup()) return {
          kind: "explore"
        };
        const ef = If.active.find((ff => ff.id === If.trackedQuestId)),
          Lf = null !== (tf = null === ef || void 0 === ef ? void 0 : ef.subquests.find((ff => "ready" === ff.status))) && void 0 !== tf ? tf : null === ef || void 0 === ef ? void 0 : ef.subquests.find((ff => "active" === ff.status));
        return Lf ? {
          kind: "step",
          questId: ef.id,
          questNameKey: ef.nameKey,
          step: Lf
        } : null
      }
      hasPendingQuestPopup() {
        return this.pending.some((ff => !lt(ff)))
      }
      advance() {
        var ff;
        this.current = this.held ? null : null !== (ff = this.pending.shift()) && void 0 !== ff ? ff : null, this.followUp = null, null !== this.current && (this.token++, this.shownAt = this.now(), this.expiresAt = this.shownAt + this.durationMs(), this.onShown(this.current.questCompletionKind))
      }
    }

    function lt(ff) {
      return Bt(ff.questCompletionKind)
    }

    function Bt(ff) {
      return "skillLevel" === ff || "landmark" === ff || "npcNote" === ff
    }
    var Qt = If(64530),
      Yt = If(64577),
      At = If(64311),
      St = If(3675);
    const Vt = [{
      lobes: [3, 4],
      amount: [.04, .055]
    }, {
      lobes: [5, 6, 7],
      amount: [.025, .035]
    }];

    function jt(ff) {
      const tf = new St.l(ff);
      return {
        radius: 45,
        squareness: 3,
        wobbles: Vt.map((ff => {
          let {
            lobes: If,
            amount: bf
          } = ff;
          return {
            lobes: If[Math.floor(tf.next() * If.length)],
            amount: bf[0] + tf.next() * (bf[1] - bf[0]),
            phase: 2 * tf.next() * Math.PI
          }
        })),
        samples: 160
      }
    }

    function Rt(ff) {
      let {
        radius: tf,
        squareness: If,
        wobbles: bf,
        samples: ef
      } = ff;
      const Lf = [];
      for (let nf = 0; nf < ef; nf++) {
        const ff = 2 * Math.PI * nf / ef,
          Ef = Math.cos(ff),
          af = Math.sin(ff),
          df = tf * (Math.abs(Ef) ** If + Math.abs(af) ** If) ** (-1 / If) * bf.reduce(((tf, If) => {
            let {
              lobes: bf,
              amount: ef,
              phase: Lf
            } = If;
            return tf + ef * Math.sin(bf * ff + Lf)
          }), 1);
        Lf.push(`${(50+df*Ef).toFixed(2)} ${(50+df*af).toFixed(2)}`)
      }
      return `M${Lf.join("L")}Z`
    }
    var Pt = If(4534);
    const yt = ".InGameHeaderContainer, .TopRightElementsLeft > :not(.TopRightAlerts), .TopRightAlerts > *, .TopRightElementsRight > *, .MiddleTextTopContainer";
    class mt {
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
        }, this.stopLayout = null, this.stopWaypoint = null, this.stopWaypointOrigin = null, this.waypointOriginToken = null, this.waypointLaunch = null, this.markers = new Map, this.cardinals = [], this.frame = null, this.Cz = !1, this.mountCompass = ff => {
          var tf;
          if (null === (tf = this.stopLayout) || void 0 === tf || tf.call(this), this.stopLayout = null, this.markers.clear(), this.cardinals = [], this.compass = null, !ff || this.Cz) return;
          const If = ff.querySelector(".SkyblockCompassTrack");
          this.compass = {
            root: ff,
            track: If,
            label: ff.querySelector(".SkyblockCompassLabel")
          }, If.replaceChildren();
          for (let ef = 0; ef < 4; ef++) {
            const ff = document.createElement("span");
            ff.className = "SkyblockCompassCardinal", If.appendChild(ff), this.cardinals.push(ff)
          }
          const bf = (0, At.b)(yt, [ff], this.layout);
          this.stopLayout = () => {
            bf(), If.replaceChildren()
          }, this.render(this.frame)
        }, this.mountTerrain = ff => {
          this.terrain = this.Cz ? null : ff, this.render(this.frame)
        }, this.mountMinimapSearchArea = ff => {
          this.mountSearchArea("minimap", ff)
        }, this.mountMapSearchArea = ff => {
          this.mountSearchArea("map", ff)
        }, this.mountPlayer = ff => {
          this.player = this.Cz ? null : ff, this.render(this.frame)
        }, this.mountWaypoint = ff => {
          var tf, If;
          if (null === (tf = this.stopWaypoint) || void 0 === tf || tf.call(this), this.stopWaypoint = null, this.waypoint = null, this.markerIcon = null, !ff || this.Cz) return;
          const bf = ff.querySelector(".SkyblockQuestWaypointMarker");
          bf.replaceChildren((0, Yt.c)("quest")), this.markerIcon = "quest", this.waypoint = {
            root: ff,
            marker: bf,
            clip: ff.querySelector(".SkyblockQuestWaypointTextClip"),
            text: ff.querySelector(".SkyblockQuestWaypointText"),
            label: ff.querySelector(".SkyblockQuestWaypointLabel"),
            UD: ff.querySelector(".SkyblockQuestWaypointDistance"),
            hint: ff.querySelector(".SkyblockQuestWaypointHint")
          };
          const ef = () => {
              this.waypointMarkerSize = {
                width: bf.offsetWidth,
                height: bf.offsetHeight
              }, this.waypointInset = {
                x: bf.offsetWidth / 2 + 8,
                top: bf.offsetHeight + 8,
                bottom: 8
              }
            },
            Lf = new ResizeObserver((() => {
              ef(), this.render(this.frame)
            }));
          Lf.observe(bf, {
            box: "border-box"
          });
          const nf = () => {
            this.viewport = {
              width: window.innerWidth,
              height: window.innerHeight
            }
          };
          window.addEventListener("resize", nf), null === (If = window.visualViewport) || void 0 === If || If.addEventListener("resize", nf), this.stopWaypoint = () => {
            var ff;
            Lf.disconnect(), window.removeEventListener("resize", nf), null === (ff = window.visualViewport) || void 0 === ff || ff.removeEventListener("resize", nf)
          }, nf(), ef(), this.render(this.frame)
        }, this.mountWaypointOrigin = ff => {
          var tf;
          if (null === (tf = this.stopWaypointOrigin) || void 0 === tf || tf.call(this), this.stopWaypointOrigin = null, this.waypointLaunch = null, this.waypointOriginToken = ff && !this.Cz ? Number(ff.dataset.notificationToken) : null, ff && !this.Cz && !(0, Pt.d)()) {
            const tf = {
              nameKey: ff.dataset.waypointNameKey,
              x: 0,
              y: 0,
              startedAt: null
            };
            this.waypointLaunch = tf;
            const If = () => {
                const If = ff.getBoundingClientRect();
                tf.x = (If.left + If.width / 2) / window.innerWidth * 100, tf.y = (If.top + If.height / 2) / window.innerHeight * 100
              },
              bf = new ResizeObserver(If);
            bf.observe(ff.parentElement), bf.observe(ff), window.addEventListener("resize", If), this.stopWaypointOrigin = () => {
              bf.disconnect(), window.removeEventListener("resize", If)
            }, If()
          }
          this.render(this.frame)
        }, this.layout = () => {
          if (!this.compass) return;
          const ff = this.compass.root,
            tf = getComputedStyle(ff),
            If = getComputedStyle(document.documentElement),
            bf = parseFloat(If.fontSize),
            ef = parseFloat(tf.getPropertyValue("--compass-icon-size")) * bf,
            Lf = "1" === tf.getPropertyValue("--compass-fit-top").trim(),
            nf = Lf ? 1 : 8,
            Ef = Array.from(document.querySelectorAll(yt), (ff => {
              var tf;
              return (null !== (tf = ff.querySelector(".MiddleTextTop")) && void 0 !== tf ? tf : ff).getBoundingClientRect()
            })).filter((ff => ff.width > 0 && ff.height > 0));
          let af = (parseFloat(If.getPropertyValue("--notchTop")) || 0) + nf,
            df = "";
          if (Lf) {
            const tf = window.innerWidth / 2,
              If = ff.getBoundingClientRect().height,
              Lf = [af, ...Ef.map((ff => Math.max(af, ff.bottom + nf)))].sort(((ff, tf) => ff - tf));
            for (const ff of Lf) {
              let Lf = tf - 8;
              for (const bf of Ef) bf.bottom + nf <= ff || bf.top >= ff + If + nf || (Lf = Math.min(Lf, bf.right <= tf ? tf - bf.right - 8 : bf.left - tf - 8));
              const sf = 2 * Lf - ef;
              if (sf >= 16 * bf) {
                df = `${sf}px`, af = ff;
                break
              }
            }
          }
          ff.style.maxWidth !== df && (ff.style.maxWidth = df);
          const sf = ff.getBoundingClientRect(),
            Df = this.compassSize.trackHalfWidth;
          if (sf.width > 0) {
            const ff = this.compass.track.getBoundingClientRect();
            this.compassSize = {
              trackHalfWidth: ff.width / 2,
              screenHalfWidth: window.innerWidth / 2
            }, this.compassSpacing = 4 * ef / ff.width
          }
          if (!df)
            for (const zf of Ef) zf.right > sf.left - 8 && zf.left < sf.right + 8 && (af = Math.max(af, zf.bottom + nf));
          ff.style.top = `${af}px`, this.compassSize.trackHalfWidth !== Df && this.render(this.frame)
        }
      }
      mountSearchArea(ff, tf) {
        this.searchAreas[ff] = this.Cz ? null : tf, this.render(this.frame)
      }
      render(ff) {
        if (this.Cz) return;
        if (this.frame = ff, this.compass && (ht(this.compass.root, !ff), ff)) {
          const tf = this.compassSize.trackHalfWidth / 50;
          ff.compass.cardinals.forEach(((ff, If) => {
            const bf = this.cardinals[If];
            bf.textContent !== ff.name && (bf.textContent = ff.name), ht(bf, ff.hidden), bf.style.translate = ff.left * tf + "px"
          }));
          const If = new Set;
          ff.compass.markers.forEach(((bf, ef) => {
            var Lf;
            If.add(bf.id);
            let nf = this.markers.get(bf.id);
            nf || (nf = document.createElement("span"), nf.className = "SkyblockCompassMarker", this.markers.set(bf.id, nf), this.compass.track.appendChild(nf)), nf.dataset.icon !== bf.icon && (nf.dataset.icon = bf.icon, nf.replaceChildren((0, Yt.c)(bf.icon))), nf.style.color = null !== (Lf = bf.colour) && void 0 !== Lf ? Lf : "", nf.style.translate = bf.left * tf + "px", nf.style.zIndex = String(ff.compass.markers.length - ef), nf.title !== bf.name && (nf.title = bf.name)
          }));
          for (const [ff, bf] of this.markers) If.has(ff) || (bf.remove(), this.markers.delete(ff));
          this.compass.label.textContent !== ff.compass.label && (this.compass.label.textContent = ff.compass.label)
        }
        this.terrain && (ht(this.terrain, !(null !== ff && void 0 !== ff && ff.minimap)), null !== ff && void 0 !== ff && ff.minimap && (this.terrain.style.transform = ff.minimap.transform, this.terrain.style.setProperty("--minimap-icon-rotation", ff.minimap.iconRotation)));
        const tf = null === ff || void 0 === ff ? void 0 : ff.searchArea;
        for (const If of [this.searchAreas.minimap, this.searchAreas.map])
          if (If && (ht(If, !tf), tf)) {
            if (this.searchAreaPath.seed !== tf.shapeSeed && (this.searchAreaPath = {
                seed: tf.shapeSeed,
                d: Rt(jt(tf.shapeSeed))
              }), If.dataset.shapeSeed !== tf.shapeSeed) {
              If.dataset.shapeSeed = tf.shapeSeed;
              for (const ff of If.querySelectorAll("path")) ff.setAttribute("d", this.searchAreaPath.d)
            }
            If.style.left = `${tf.left}%`, If.style.top = `${tf.top}%`, If.style.width = `${tf.width}%`, If.style.height = `${tf.height}%`
          } if (this.player && (ht(this.player, !(null !== ff && void 0 !== ff && ff.player) || ff.player.hidden), null !== ff && void 0 !== ff && ff.player && (this.player.style.left = `${ff.player.left}%`, this.player.style.top = `${ff.player.top}%`, this.player.style.setProperty("--map-player-rotation", ff.player.rotation))), this.waypoint) {
          const {
            root: tf,
            marker: If,
            clip: bf,
            text: ef,
            label: Lf,
            UD: nf,
            hint: Ef
          } = this.waypoint, af = !(null !== ff && void 0 !== ff && ff.waypoint) || null !== ff.waypoint.popupToken && ff.waypoint.popupToken !== this.waypointOriginToken;
          ht(tf, af);
          let df = 1;
          const sf = this.waypointLaunch;
          if (!af && sf && ff.waypoint.nameKey === sf.nameKey) {
            const ff = performance.now();
            sf.startedAt ??= ff, df = Math.min(1, Math.max(0, (ff - sf.startedAt - 450) / 1e3)), If.style.opacity = String(Math.min(1, (ff - sf.startedAt) / 150)), 1 === df && (this.waypointLaunch = null)
          } else If.style.opacity = "", sf && null !== sf.startedAt && (this.waypointLaunch = null);
          if (tf.classList.toggle("Launching", df < 1), null !== ff && void 0 !== ff && ff.waypoint) {
            const tf = this.waypointInset,
              af = "quest_talk" === ff.waypoint.markerIcon ? function(ff, tf, If) {
                if (!ff.text || null === ff.blockHeight || 0 === ff.nearness) return ff;
                const bf = ff.blockHeight / 100 * If.height,
                  ef = -ff.nearness * (vt * bf + tf.width / 2),
                  Lf = ff.nearness * (Nt * bf + tf.height / 2);
                return {
                  ...ff,
                  text: {
                    x: ff.text.x + ef / If.width * 100,
                    y: ff.text.y + Lf / If.height * 100
                  }
                }
              }(ff.waypoint, this.waypointMarkerSize, this.viewport) : ff.waypoint,
              Df = (0, Qt.c)(af, tf, this.viewport),
              zf = df * df * (3 - 2 * df),
              uf = df < 1 ? sf.x + (Df.x - sf.x) * zf : Df.x,
              Xf = df < 1 ? sf.y + (Df.y - sf.y) * zf : Df.y;
            If.style.translate = `${uf}vw ${Xf}vh`, bf.style.clipPath = `inset(${tf.top}px ${tf.x}px ${tf.bottom}px)`, ht(ef, df < 1 || !ff.waypoint.text), ef.style.opacity = String(1 - ff.waypoint.nearness), ff.waypoint.text && (ef.style.translate = `${ff.waypoint.text.x}vw ${ff.waypoint.text.y}vh`), Lf.textContent !== ff.waypoint.name && (Lf.textContent = ff.waypoint.name), this.markerIcon !== ff.waypoint.markerIcon && (this.markerIcon = ff.waypoint.markerIcon, If.replaceChildren((0, Yt.c)(this.markerIcon))), nf.textContent !== ff.waypoint.UD && (nf.textContent = ff.waypoint.UD), ht(Ef, null === ff.waypoint.hint), null !== ff.waypoint.hint && Ef.textContent !== ff.waypoint.hint && (Ef.textContent = ff.waypoint.hint)
          }
        }
      }
      dispose() {
        var ff, tf;
        this.mountWaypointOrigin(null), this.render(null), null === (ff = this.stopLayout) || void 0 === ff || ff.call(this), this.stopLayout = null, null === (tf = this.stopWaypoint) || void 0 === tf || tf.call(this), this.stopWaypoint = null, this.compass = null, this.terrain = null, this.searchAreas = {
          minimap: null,
          map: null
        }, this.player = null, this.waypoint = null, this.markers.clear(), this.cardinals = [], this.Cz = !0
      }
    }

    function ht(ff, tf) {
      ff.hidden !== tf && (ff.hidden = tf)
    }
    const vt = .55,
      Nt = .6;
    var Gt = If(64726);
    const Zt = {
      talk: "quest_talk",
      search: "quest_search"
    };
    class xt {
      constructor(ff, tf, If, bf) {
        this.map = ff, this.quests = tf, this.compass = If, this.display = new mt, this.translate = void 0, this.locale = "en-GB", this.metresFormat = new Intl.NumberFormat(this.locale), this.Cz = !1, this.snapshot = null, this.texts = new Map, this.translate = bf
      }
      setTranslator(ff, tf) {
        this.translate = ff, this.locale = tf, this.metresFormat = new Intl.NumberFormat(tf), this.texts.clear()
      }
      translateCached(ff, tf) {
        const If = void 0 === tf ? ff : `${ff} ${tf}`;
        let bf = this.texts.get(If);
        return void 0 === bf && (this.texts.size >= 500 && this.texts.clear(), bf = this.translate(ff, void 0 === tf ? void 0 : {
          UD: tf
        }), this.texts.set(If, bf)), bf
      }
      getSnapshot() {
        return this.snapshot
      }
      afterRender(ff, tf, If) {
        if (this.Cz) return;
        if (!ff) return this.snapshot = null, void this.display.render(null);
        const bf = this.map.getSnapshot().map,
          ef = If.cameraHeading,
          nf = {
            ...this.display.compassSize,
            tanHalfFovX: If.tanHalfFovX,
            pitch: If.cameraPitch
          },
          Ef = [];
        if (bf)
          for (const Lf of this.compass.frame(ff, ef, tf)) {
            const ff = Xf(Lf.offset, nf);
            null !== ff && Ef.push({
              ...Lf,
              left: ff
            })
          }
        const af = function(ff, tf) {
            const If = [],
              bf = ff => "quest" === ff.kind ? ff.UD - 1 : ff.UD,
              ef = [...ff].sort(((ff, tf) => bf(ff) - bf(tf) || ff.id.localeCompare(tf.id)));
            for (const Lf of ef) {
              let ff = !1;
              if ("quest" !== Lf.kind)
                for (const bf of If)
                  if (Math.abs(bf.left - Lf.left) < tf) {
                    ff = !0;
                    break
                  } ff || If.push(Lf)
            }
            return If
          }(Ef, this.display.compassSpacing),
          df = function(ff) {
            let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI / 36,
              If = null;
            for (const bf of ff) Math.abs(bf.offset) <= tf && (!If || bf.UD < If.UD || bf.UD === If.UD && Math.abs(bf.offset) < Math.abs(If.offset)) && (If = bf);
            return If
          }(af),
          sf = ff => {
            var tf;
            return null !== (tf = ff.displayName) && void 0 !== tf ? tf : this.translateCached(ff.nameKey)
          },
          Df = {
            compass: {
              markers: af.map((ff => ({
                id: ff.id,
                icon: ff.icon,
                colour: ff.colour,
                name: sf(ff),
                left: ff.left
              }))),
              cardinals: Gt.e.map((ff => {
                let {
                  name: tf,
                  bearing: If
                } = ff;
                const bf = Xf(zf.d.computeShortestRotation(ef, If), nf);
                return {
                  name: tf,
                  left: null !== bf && void 0 !== bf ? bf : 0,
                  hidden: null === bf
                }
              })),
              label: df ? `${sf(df)} \xb7 ${this.translateCached("skyblockGame:waypointDistance",Tf(df.UD,this.locale))}` : ""
            },
            minimap: null,
            searchArea: null,
            player: null,
            waypoint: null
          };
        if (null !== bf && void 0 !== bf && bf.background) {
          const tf = ff[0] - bf.mapOrigin[0],
            If = ff[2] - bf.mapOrigin[2],
            {
              rotation: nf,
              transform: Ef
            } = (0, Lf.d)(tf, If, ef, bf.background.bounds);
          Df.minimap = {
            transform: Ef,
            iconRotation: -nf + "rad"
          };
          const [af, df] = (0, Lf.b)(tf, If, bf.background.bounds);
          Df.player = {
            left: af,
            top: df,
            hidden: af < 0 || df < 0 || af > 100 || df > 100,
            rotation: -nf + "rad"
          }
        }
        const {
          waypoint: uf
        } = this.quests.getSnapshot();
        if ("search" === (null === uf || void 0 === uf ? void 0 : uf.questMarkerIcon) && null !== bf && void 0 !== bf && bf.background) {
          const {
            bounds: ff
          } = bf.background, [tf, If] = (0, Lf.b)(uf.position[0] - bf.mapOrigin[0], uf.position[2] - bf.mapOrigin[2], ff);
          Df.searchArea = {
            left: tf,
            top: If,
            width: 6400 / (ff.mapMaxX - ff.mapMinX),
            height: 6400 / (ff.mapMaxZ - ff.mapMinZ),
            shapeSeed: uf.nameKey
          }
        }
        const of = this.quests.getNotificationSnapshot(), Cf = "completion" === (null === of || void 0 === of ? void 0 : of.phase) && !Bt(of.kind);
        if (uf && !Cf) {
          const tf = Math.hypot(...uf.position.map(((tf, If) => tf - ff[If]))),
            bf = Math.round(tf),
            ef = "talk" === uf.questMarkerIcon ? Math.min(1, Math.max(0, (10 - tf) / 5)) : 0,
            Lf = If.projectWorldPosToViewport(uf.position),
            nf = Lf && If.projectWorldPosToViewport([uf.position[0], uf.position[1] - 1, uf.position[2]]);
          Df.waypoint = {
            ...If.projectWorldPosToScreenPos(uf.position),
            text: Lf,
            nearness: ef * ef * (3 - 2 * ef),
            blockHeight: Lf && nf ? nf.y - Lf.y : null,
            name: this.translateCached(uf.nameKey),
            nameKey: uf.nameKey,
            markerIcon: uf.questMarkerIcon ? Zt[uf.questMarkerIcon] : "quest",
            popupToken: (null === of || void 0 === of ? void 0 : of.waypointNameKey) === uf.nameKey ? of.token : null,
            UD: this.translateCached("skyblockGame:waypointDistance", this.metresFormat.format(bf)),
            hint: "search" === uf.questMarkerIcon && Math.hypot(uf.position[0] - ff[0], uf.position[2] - ff[2]) <= 32 ? this.translateCached("skyblockGame:waypointSearchHint") : null
          }
        }
        this.snapshot = Df, this.display.render(Df)
      }
      dispose() {
        this.Cz = !0, this.snapshot = null, this.display.dispose()
      }
    }
    const it = "skyblockSkillsView";
    class Mt extends df {
      constructor(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now,
          If = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ff => ff,
          bf = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "en-GB",
          ef = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : ff => ff;
        super(ff, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {}, arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : () => {}), this.now = tf, this.translate = If, this.locale = bf, this.itemName = ef, this.progress = null, this.selected = "foraging", this.pending = new Map, this.recent = null, this.nextLevelUpToken = 0, this.onLevelUp = () => {}, this.skillText = new Map, this.sourceText = new Map, this.numberFormat = void 0, this.snapshot = {
          enabled: !1,
          open: !1,
          skills: [],
          detail: null,
          overallLevel: null,
          hud: null
        }, this.select = ff => {
          this.selected = ff, this.emit()
        }, this.numberFormat = new Intl.NumberFormat(this.locale)
      }
      setTranslator(ff, tf, If) {
        this.translate = ff, tf !== this.locale && (this.numberFormat = new Intl.NumberFormat(tf)), this.locale = tf, this.itemName = If, this.skillText.clear(), this.sourceText.clear(), this.emit()
      }
      text(ff) {
        let tf = this.skillText.get(ff);
        return tf || (tf = {
          label: this.translate(`skyblockGame:${ff}`),
          description: this.translate(`skyblockGame:${ff}Description`)
        }, this.skillText.set(ff, tf)), tf
      }
      sources(ff) {
        if ("mining" === ff || "fishing" === ff) return this.buildSources(ff);
        let tf = this.sourceText.get(ff);
        return tf || (tf = this.buildSources(ff), this.sourceText.set(ff, tf)), tf
      }
      buildSources(ff) {
        const tf = this.translate;
        return "exploration" === ff ? [tf("skyblockGame:explorationZoneSource", {
          xp: this.number(100)
        }), tf("skyblockGame:explorationLandmarkSource", {
          xp: this.number(50)
        })] : "foraging" === ff ? [tf("skyblockGame:logSource", {
          xp: this.number(ot["Maple Log"])
        })] : "combat" === ff ? [tf("skyblockGame:creatureKillSource"), tf("skyblockGame:noEnvironmentalXp")] : "farming" === ff ? [tf("skyblockGame:cropSource", {
          xp: this.number(Ut["Wheat|FreshlyGrown"])
        }), tf("skyblockGame:terrainFarmingSource", {
          xp: this.number(2)
        }), tf("skyblockGame:noYoungCropXp")] : Object.entries("mining" === ff ? wt : Jt).map((ff => {
          let [If, bf] = ff;
          return tf("skyblockGame:itemXpSource", {
            item: this.itemName(If),
            xp: this.number(bf)
          })
        }))
      }
      number(ff) {
        return this.numberFormat.format(ff)
      }
      benefit(ff, tf) {
        const If = dt(ff, tf);
        return this.translate(If.translationKey, {
          bonus: this.number(If.percent)
        })
      }
      Fs(ff) {
        if (!this.Cz) {
          if ("snapshot" === ff.kind) this.progress = ff.progress, this.pending.clear(), this.recent = null;
          else if ("award" === ff.kind && this.progress) {
            const {
              award: tf
            } = ff;
            this.progress = {
              ...this.progress,
              [tf.skill]: tf.after
            };
            for (const [ff, bf] of this.pending) bf.skill === tf.skill && this.pending.delete(ff);
            const If = tf.after.level > tf.before.level;
            this.recordGain(tf.skill, tf.amount, If ? ++this.nextLevelUpToken : null), If && this.onLevelUp({
              questCompletionKind: "skillLevel",
              skill: tf.skill,
              beforeLevel: tf.before.level,
              level: tf.after.level
            })
          } else {
            if ("rejectBlock" === ff.kind) return void this.rejectBlock(ff.position);
            if ("open" === ff.kind) return void this.show()
          }
          this.emit()
        }
      }
      predictBlock(ff, tf, If) {
        if (!this.progress || this.Cz || If) return;
        const bf = function(ff, tf) {
          const If = ff.split("|")[0];
          return "Air" === tf || tf === `Barkless ${ff}` ? Object.hasOwn(ot, If) ? {
            skill: "foraging",
            amount: ot[If]
          } : "Air" !== tf ? null : Object.hasOwn(wt, ff) ? {
            skill: "mining",
            amount: wt[ff]
          } : zt(ff) ? {
            skill: "farming",
            amount: 10
          } : Xt(ff) ? {
            skill: "foraging",
            amount: 2
          } : Object.hasOwn(Ut, ff) ? {
            skill: "farming",
            amount: Ut[ff]
          } : Object.hasOwn(mf, ff) ? {
            skill: "farming",
            amount: 2
          } : null : null
        }(tf, "Air");
        if (!bf) return;
        const ef = ff.join(",");
        if (this.pending.has(ef)) return;
        const Lf = this.predictedProgress(bf.skill).totalXp + bf.amount;
        Number.isSafeInteger(Lf) && (this.pending.set(ef, {
          ...bf,
          expires: this.now() + 2e3
        }), this.recordGain(bf.skill, 0), this.emit())
      }
      rejectBlock(ff) {
        this.pending.delete(ff.join(",")) && this.emit()
      }
      tD() {
        if (this.Cz) return;
        let ff = !1;
        for (const [tf, If] of this.pending) If.expires <= this.now() && (this.pending.delete(tf), ff = !0);
        this.recent && this.recent.expires <= this.now() && (this.recent = null, ff = !0), ff && this.emit()
      }
      dispose() {
        this.progress = null, this.pending.clear(), this.recent = null, super.dispose()
      }
      recordGain(ff, tf) {
        var If, bf;
        let ef = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        const Lf = (null === (If = this.recent) || void 0 === If ? void 0 : If.skill) === ff && this.recent.expires > this.now() ? this.recent.confirmed : 0,
          nf = (null === (bf = this.recent) || void 0 === bf ? void 0 : bf.skill) === ff && this.recent.expires > this.now() ? this.recent.levelUpToken : null;
        this.recent = {
          skill: ff,
          confirmed: Lf + tf,
          expires: this.now() + 3e3,
          levelUpToken: null !== ef && void 0 !== ef ? ef : nf
        }
      }
      pendingXp(ff) {
        let tf = 0;
        for (const If of this.pending.values()) If.skill === ff && (tf += If.amount);
        return tf
      }
      predictedProgress(ff) {
        const tf = this.progress[ff],
          If = this.pendingXp(ff);
        return If ? st(tf.totalXp + If, ff) : tf
      }
      isEnabled() {
        return null !== this.progress
      }
      buildSnapshot() {
        var ff, tf, If;
        const bf = this.progress ? Ff.map((ff => {
            const tf = this.predictedProgress(ff);
            return {
              ...this.text(ff),
              icon: rt[ff],
              benefit: this.benefit(ff, tf.level),
              sources: this.sources(ff),
              id: ff,
              selected: ff === this.selected,
              level: this.translate("skyblockGame:level", {
                level: this.number(tf.level)
              }),
              xp: null === tf.xpForNextLevel ? this.translate("skyblockGame:max") : this.translate("skyblockGame:xpProgress", {
                current: this.number(tf.xpIntoLevel),
                target: this.number(tf.xpForNextLevel)
              }),
              percent: null === tf.xpForNextLevel ? 100 : Math.min(100, tf.xpIntoLevel / tf.xpForNextLevel * 100)
            }
          })) : [],
          ef = bf.find((ff => {
            var tf;
            return ff.id === (null === (tf = this.recent) || void 0 === tf ? void 0 : tf.skill)
          })),
          Lf = this.recent ? this.recent.confirmed + this.pendingXp(this.recent.skill) : 0;
        return {
          enabled: this.isEnabled(),
          open: this.open,
          skills: bf,
          detail: null !== (ff = bf.find((ff => ff.selected))) && void 0 !== ff ? ff : null,
          overallLevel: this.progress ? Ff.reduce(((ff, tf) => ff + this.predictedProgress(tf).level), 0) : null,
          hud: ef && Lf > 0 ? {
            skill: ef,
            gain: this.translate("skyblockGame:xpGain", {
              xp: this.number(Lf)
            }),
            levelUpToken: null !== (tf = null === (If = this.recent) || void 0 === If ? void 0 : If.levelUpToken) && void 0 !== tf ? tf : null,
            colour: Ot(ef.id)
          } : null
        }
      }
    }
    const Wt = Math.max(1600, 600, 950) + 400,
      qt = {
        "--quest-step-flash": "1600ms",
        "--quest-step-pop": "600ms",
        "--quest-step-unlock": "500ms",
        "--quest-step-unlock-delay": "450ms"
      },
      gt = "skyblockQuestsView",
      pt = "skyblockQuestNotificationView";
    class Ft extends df {
      constructor(ff, tf, If) {
        let ef = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {},
          Lf = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Date.now,
          nf = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : "en-GB",
          Ef = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : () => {};
        super(ff, ef, arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : () => {}), this.requestTracking = tf, this.translate = If, this.now = Lf, this.locale = nf, this.publishNotification = Ef, this.notifications = void 0, this.notificationSnapshot = null, this.authoritative = null, this.receivedAt = 0, this.selected = null, this.completedExpanded = !1, this.trackReplyDeadline = null, this.compassTarget = null, this.waypoint = null, this.trackedSteps = null, this.trackedStepPulse = 0, this.trackedChange = null, this.onTrackedStepFinished = () => {}, this.onViewDialogue = null, this.translateWithIcons = null, this.snapshot = {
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
          var ff, tf;
          this.selected = null !== (ff = null === (tf = this.authoritative) || void 0 === tf ? void 0 : tf.trackedQuestId) && void 0 !== ff ? ff : null, this.show()
        }, this.select = ff => {
          this.selected = ff, this.emit()
        }, this.toggleCompleted = () => {
          this.completedExpanded = !this.completedExpanded, this.emit()
        }, this.trackSelected = () => {
          const ff = this.snapshot.detail;
          !this.Cz && null !== ff && void 0 !== ff && ff.canTrack && (this.trackReplyDeadline = this.now() + bf.e, this.requestTracking(ff.id), this.emit())
        }, this.viewDialogue = () => {
          const ff = this.snapshot.detail;
          var tf;
          ff && (null === (tf = this.onViewDialogue) || void 0 === tf || tf.call(this, ff.id))
        }, this.notifications = new Kt(Lf, (() => this.authoritative))
      }
      getTrackedQuestId() {
        var ff, tf;
        return null !== (ff = null === (tf = this.authoritative) || void 0 === tf ? void 0 : tf.trackedQuestId) && void 0 !== ff ? ff : null
      }
      notify(ff) {
        !this.Cz && this.notifications.enqueue(ff) && this.emitNotification()
      }
      setNotificationsHeld(ff) {
        (this.notifications.setHeld(ff) || ff) && this.emitNotification()
      }
      tD() {
        var ff, tf;
        if (this.Cz) return;
        this.notifications.tD() && this.emitNotification();
        let If = !1;
        null !== this.trackReplyDeadline && this.now() >= this.trackReplyDeadline && (this.trackReplyDeadline = null, If = !0), this.trackedChange && this.now() >= this.trackedChange.expiresAt && (this.trackedChange = null, If = !0);
        const bf = Ht(this.authoritative);
        null !== bf && void 0 !== bf && null !== (ff = bf.questClock) && void 0 !== ff && ff.running && this.clockText(bf) !== (null === (tf = this.snapshot.tracked) || void 0 === tf ? void 0 : tf.clock) && (If = !0), If && this.emit()
      }
      setTranslator(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.locale;
        this.translate = ff, this.locale = tf, this.emitNotification(), this.emit()
      }
      Fs(ff) {
        if (!this.Cz)
          if ("completion" === ff.kind) this.notify(ff.questCompletion);
          else if ("landmark" === ff.kind) this.notify({
          questCompletionKind: "landmark",
          landmarkNameKey: ff.landmarkDiscoveredNameKey
        });
        else if ("npcNote" === ff.kind) {
          var tf, If, bf;
          this.notify({
            questCompletionKind: "npcNote",
            titleKey: ff.npcNoteTitleKey,
            textKey: ff.npcNoteTextKey,
            params: null !== (tf = ff.npcNoteParams) && void 0 !== tf ? tf : {},
            nameKeys: null !== (If = ff.npcNoteNameKeys) && void 0 !== If ? If : {},
            iconItem: null !== (bf = ff.npcNoteIconItem) && void 0 !== bf ? bf : null
          })
        } else if ("open" === ff.kind) this.show();
        else if ("guidance" === ff.kind) this.waypoint = ff.waypoint, this.compassTarget = ff.compassTarget, this.snapshot = {
          ...this.snapshot,
          waypoint: this.waypoint,
          compassTarget: this.compassTarget
        };
        else if ("snapshot" === ff.kind) {
          this.authoritative = ff.snapshot, this.notifications.tD() && this.emitNotification(), this.receivedAt = this.now(), this.trackReplyDeadline = null;
          const tf = this.trackedStepPulse;
          this.updateTrackedStepPulse(ff.snapshot), this.emit(), this.trackedStepPulse > tf && this.onTrackedStepFinished()
        }
      }
      dispose() {
        this.notifications.clear(), this.emitNotification(), this.authoritative = null, this.selected = null, this.completedExpanded = !1, this.trackReplyDeadline = null, this.waypoint = null, this.compassTarget = null, this.trackedSteps = null, this.trackedStepPulse = 0, this.trackedChange = null, super.dispose()
      }
      emitNotification() {
        this.Cz || (this.notificationSnapshot = this.notifications.getView(this.translate, this.questTextTranslator(), this.locale), this.publishNotification(this.notificationSnapshot))
      }
      questTextTranslator() {
        var ff;
        return null !== (ff = this.translateWithIcons) && void 0 !== ff ? ff : this.translate
      }
      clockText(ff) {
        const tf = ff.questClock;
        if (!tf) return null;
        const If = tf.elapsedMs + (tf.running ? this.now() - this.receivedAt : 0);
        return void 0 === tf.countdownFromMs ? Vf(If, !1) : Vf(1e3 * Math.ceil(Math.max(0, tf.countdownFromMs - If) / 1e3), !1)
      }
      updateTrackedStepPulse(ff) {
        var tf, If, bf;
        const ef = Ht(ff);
        if (!ef) return this.trackedSteps = null, this.trackedStepPulse = 0, void(this.trackedChange = null);
        const Lf = ff => ef.subquests.filter((tf => ff(tf.status))).map((ff => ff.id)),
          nf = Lf((ff => "completed" === ff || "skipped" === ff)),
          Ef = Lf((ff => "locked" !== ff)),
          af = (null === (tf = this.trackedSteps) || void 0 === tf ? void 0 : tf.questId) === ef.id && ef.progress >= this.trackedSteps.progress ? this.trackedSteps : null;
        if (af) {
          const ff = nf.filter((ff => !af.finished.has(ff))),
            tf = Lf((ff => "active" === ff || "ready" === ff)).filter((ff => !af.unlocked.has(ff)));
          ff.length > 0 && this.trackedStepPulse++, (ff.length > 0 || tf.length > 0) && (this.trackedChange = {
            finished: new Set(ff),
            unlocked: new Set(tf),
            expiresAt: this.now() + Wt
          })
        } else {
          var df;
          this.trackedStepPulse = (null === (df = this.trackedSteps) || void 0 === df ? void 0 : df.questId) === ef.id ? this.trackedStepPulse : 0, this.trackedChange = null
        }
        this.trackedSteps = {
          questId: ef.id,
          progress: ef.progress,
          finished: new Set([...null !== (If = null === af || void 0 === af ? void 0 : af.finished) && void 0 !== If ? If : [], ...nf]),
          unlocked: new Set([...null !== (bf = null === af || void 0 === af ? void 0 : af.unlocked) && void 0 !== bf ? bf : [], ...Ef])
        }
      }
      entry(ff, tf) {
        var If, bf;
        const ef = ff.id === (null === (If = this.authoritative) || void 0 === If ? void 0 : If.trackedQuestId),
          Lf = null !== this.trackReplyDeadline,
          nf = this.questTextTranslator(),
          Ef = ff.subquests.map((tf => {
            var If, bf, Lf, Ef, af, df;
            const sf = null !== (If = tf.handInNpcName) && void 0 !== If ? If : ff.giverName,
              Df = this.translate("skyblockGame:progress", {
                current: tf.progress.toLocaleString(this.locale),
                target: tf.target.toLocaleString(this.locale)
              }),
              zf = {
                active: null,
                locked: "skyblockGame:subquestLocked",
                ready: sf ? "skyblockGame:subquestReady" : "skyblockGame:subquestReadyNoNpc",
                completed: "skyblockGame:completed",
                skipped: "skyblockGame:subquestSkipped"
              } [tf.status],
              uf = "active" === tf.status || "ready" === tf.status;
            return {
              id: tf.id,
              name: kt(nf, tf.nameKey, tf.nameParams),
              description: kt(nf, tf.descriptionKey, tf.descriptionParams),
              progress: Df,
              status: tf.status,
              statusLabel: zf ? this.translate(zf, {
                npc: sf
              }) : Df,
              iconItem: uf && null !== (bf = tf.questIconItem) && void 0 !== bf ? bf : null,
              barPercent: "active" === tf.status && tf.showsProgressBar ? Math.min(100, 100 * tf.progress / tf.target) : null,
              justFinished: ef && null !== (Lf = null === (Ef = this.trackedChange) || void 0 === Ef ? void 0 : Ef.finished.has(tf.id)) && void 0 !== Lf && Lf,
              justUnlocked: ef && null !== (af = null === (df = this.trackedChange) || void 0 === df ? void 0 : df.unlocked.has(tf.id)) && void 0 !== af && af
            }
          }));
        return {
          id: ff.id,
          name: kt(nf, ff.nameKey, ff.nameParams),
          description: kt(nf, ff.descriptionKey, ff.descriptionParams),
          progress: tf ? this.translate("skyblockGame:completed") : this.translate("skyblockGame:stepsProgress", {
            current: ff.progress.toLocaleString(this.locale),
            target: ff.target.toLocaleString(this.locale)
          }),
          completed: tf,
          tracked: ef,
          selected: ff.id === this.selected,
          canTrack: !tf && !ef && !Lf,
          trackLabel: this.translate(ef ? "skyblockGame:trackingQuest" : Lf ? "skyblockGame:updating" : "skyblockGame:trackQuest"),
          canViewDialogue: null !== this.onViewDialogue && "dungeon_run" !== ff.id,
          subquests: Ef,
          focusStep: null !== (bf = Ef.find((ff => null !== ff.barPercent))) && void 0 !== bf ? bf : null,
          clock: this.clockText(ff)
        }
      }
      isEnabled() {
        return null !== this.authoritative
      }
      buildSnapshot() {
        var ff, tf, If, bf, ef, Lf, nf, Ef, af, df;
        const sf = [...null !== (ff = null === (tf = this.authoritative) || void 0 === tf ? void 0 : tf.active) && void 0 !== ff ? ff : [], ...null !== (If = null === (bf = this.authoritative) || void 0 === bf ? void 0 : bf.completed) && void 0 !== If ? If : []];
        var Df, zf, uf, Xf;
        sf.some((ff => ff.id === this.selected)) || (this.selected = null !== (Df = null !== (zf = null === (uf = this.authoritative) || void 0 === uf ? void 0 : uf.trackedQuestId) && void 0 !== zf ? zf : null === (Xf = sf[0]) || void 0 === Xf ? void 0 : Xf.id) && void 0 !== Df ? Df : null);
        const of = null !== (ef = null === (Lf = this.authoritative) || void 0 === Lf ? void 0 : Lf.active.map((ff => this.entry(ff, !1)))) && void 0 !== ef ? ef : [];
        of.sort(((ff, tf) => Number(tf.tracked) - Number(ff.tracked)));
        const Cf = null !== (nf = null === (Ef = this.authoritative) || void 0 === Ef ? void 0 : Ef.completed.map((ff => this.entry(ff, !0)))) && void 0 !== nf ? nf : [];
        return {
          enabled: this.isEnabled(),
          open: this.open,
          active: of,
          completed: Cf,
          completedExpanded: this.completedExpanded,
          detail: null !== (af = [...of, ...Cf].find((ff => ff.selected))) && void 0 !== af ? af : null,
          tracked: null !== (df = of.find((ff => ff.tracked))) && void 0 !== df ? df : null,
          trackedStepPulse: this.trackedStepPulse,
          waypoint: this.waypoint,
          compassTarget: this.compassTarget
        }
      }
    }

    function Ht(ff) {
      var tf;
      return null !== (tf = null === ff || void 0 === ff ? void 0 : ff.active.find((tf => tf.id === ff.trackedQuestId))) && void 0 !== tf ? tf : null
    }
    const fI = "skyblockDungeonsView";
    class tI extends df {
      constructor(ff, tf) {
        let If = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "en-GB",
          bf = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => {};
        super(ff, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {}, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {}), this.translate = tf, this.locale = If, this.requestEnter = bf, this.authoritative = null, this.selected = null, this.pickerDungeonId = null, this.pageIndex = 0, this.snapshot = {
          enabled: !1,
          open: !1,
          dungeons: [],
          detail: null,
          picker: null
        }, this.select = ff => {
          this.selected = ff, this.emit()
        }, this.previous = () => {
          this.turnTo(this.pageIndex - 1)
        }, this.next = () => {
          this.turnTo(this.pageIndex + 1)
        }, this.enter = () => {
          const ff = this.pickerEntry(),
            tf = null === ff || void 0 === ff ? void 0 : ff.difficulties[this.pageIndex];
          void 0 !== tf && null !== tf.unlockedBoss && (this.close(), this.requestEnter(ff.id, tf.difficulty))
        }
      }
      setTranslator(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.locale;
        this.translate = ff, this.locale = tf, this.emit()
      }
      Fs(ff) {
        var tf, If;
        if (!this.Cz) return "open" === ff.kind ? (this.pickerDungeonId = null, void this.show()) : void("choose" !== ff.kind ? "snapshot" === ff.kind && (this.authoritative = ff.snapshot, this.pageIndex = Math.min(this.pageIndex, Math.max(0, (null !== (tf = null === (If = this.pickerEntry()) || void 0 === If ? void 0 : If.difficulties.length) && void 0 !== tf ? tf : 1) - 1)), null === ff.snapshot && this.open ? this.close() : this.emit()) : this.choose(ff.chooseDungeonId))
      }
      dispose() {
        this.authoritative = null, this.selected = null, this.pickerDungeonId = null, super.dispose()
      }
      onClosed() {
        this.pickerDungeonId = null
      }
      choose(ff) {
        var tf;
        const If = null === (tf = this.authoritative) || void 0 === tf ? void 0 : tf.dungeons.find((tf => tf.id === ff));
        void 0 !== If ? this.open && this.pickerDungeonId === ff || (this.pickerDungeonId = ff, this.pageIndex = Math.max(0, If.difficulties.findLastIndex((ff => null !== ff.unlockedBoss))), this.showOrRefresh()) : console.warn(`Skyblock dungeons: asked to choose a boss in unknown dungeon ${ff}`)
      }
      turnTo(ff) {
        var tf, If;
        const bf = null !== (tf = null === (If = this.pickerEntry()) || void 0 === If ? void 0 : If.difficulties.length) && void 0 !== tf ? tf : 0;
        ff < 0 || ff >= bf || ff === this.pageIndex || (this.pageIndex = ff, this.emit())
      }
      pickerEntry() {
        var ff, tf;
        return null !== (ff = null === (tf = this.authoritative) || void 0 === tf ? void 0 : tf.dungeons.find((ff => ff.id === this.pickerDungeonId))) && void 0 !== ff ? ff : null
      }
      difficulty(ff) {
        const tf = ff.completions > 0,
          If = null === ff.bestMs ? null : Vf(ff.bestMs);
        return {
          difficulty: ff.difficulty,
          label: this.translate(Af[ff.difficulty]),
          colour: Sf[ff.difficulty],
          beaten: tf,
          bestTime: If,
          completions: ff.completions,
          summary: tf ? [null === If ? null : this.translate("skyblockGame:dungeonBestTime", {
            time: If
          }), this.translate("skyblockGame:dungeonCompletions", {
            completions: ff.completions.toLocaleString(this.locale)
          })].filter((ff => null !== ff)).join(" \xb7 ") : this.translate("skyblockGame:dungeonNotCompleted")
        }
      }
      entry(ff) {
        const tf = ff.difficulties.map((ff => this.difficulty(ff))),
          If = tf.filter((ff => ff.beaten)).length;
        return {
          id: ff.id,
          name: this.translate(ff.nameKey),
          selected: ff.id === this.selected,
          beatenSummary: `${If} / ${tf.length}`,
          difficulties: tf
        }
      }
      picker() {
        const ff = this.pickerEntry();
        if (null === ff || 0 === ff.difficulties.length) return null;
        const tf = ff.difficulties.map(((tf, If) => {
          var bf, ef, Lf, nf;
          const Ef = tf.unlockedBoss,
            af = null === Ef ? this.lockedHint(ff, If) : null;
          return {
            ...this.difficulty(tf),
            unlocked: null !== Ef,
            bossName: null === Ef ? null : this.translate(Ef.bossNameKey),
            bossMobType: null !== (bf = null === Ef || void 0 === Ef ? void 0 : Ef.bossMobType) && void 0 !== bf ? bf : null,
            bossMobVariation: null !== (ef = null === Ef || void 0 === Ef ? void 0 : Ef.bossMobVariation) && void 0 !== ef ? ef : null,
            lockedHint: null !== (Lf = null === af || void 0 === af ? void 0 : af.text) && void 0 !== Lf ? Lf : null,
            lockedHintHighlight: null !== (nf = null === af || void 0 === af ? void 0 : af.highlight) && void 0 !== nf ? nf : null,
            current: If === this.pageIndex
          }
        }));
        return {
          dungeonName: this.translate(ff.nameKey),
          pages: tf,
          page: tf[this.pageIndex],
          canPrevious: this.pageIndex > 0,
          canNext: this.pageIndex < tf.length - 1
        }
      }
      lockedHint(ff, tf) {
        var If, bf, ef;
        if (0 === tf && "number" === typeof ff.combatLevelLock) {
          const tf = this.translate("skyblockGame:dungeonBossLockedCombatLevel", {
            level: ff.combatLevelLock
          });
          return this.hintHighlighting("skyblockGame:dungeonBossLockedCombat", {}, "skill", {
            name: tf,
            colour: Ot("combat"),
            icon: rt.combat
          })
        }
        const Lf = null !== (If = null === (bf = this.authoritative) || void 0 === bf ? void 0 : bf.dungeons) && void 0 !== If ? If : [],
          nf = tf > 0 ? ff : null !== (ef = Lf[Lf.indexOf(ff) - 1]) && void 0 !== ef ? ef : null,
          Ef = tf > 0 ? ff.difficulties[tf - 1] : null === nf || void 0 === nf ? void 0 : nf.difficulties[0];
        if (null === nf || void 0 === Ef) return null;
        const af = this.translate(nf.nameKey);
        if (null === Ef.unlockedBoss) return nf === ff ? this.hintNamingDifficulty("skyblockGame:dungeonBossLockedUnseen", {}, Ef.difficulty) : this.hintNamingDifficulty("skyblockGame:dungeonBossLockedUnseenElsewhere", {
          dungeon: af
        }, Ef.difficulty);
        const df = this.translate(Ef.unlockedBoss.bossNameKey);
        return nf === ff ? this.hintNamingDifficulty("skyblockGame:dungeonBossLocked", {
          boss: df
        }, Ef.difficulty) : {
          text: this.translate("skyblockGame:dungeonBossLockedElsewhere", {
            boss: df,
            dungeon: af
          }),
          highlight: null
        }
      }
      hintNamingDifficulty(ff, tf, If) {
        return this.hintHighlighting(ff, tf, "difficulty", {
          name: this.translate(Af[If]),
          colour: Sf[If],
          icon: null
        })
      }
      hintHighlighting(ff, tf, If, bf) {
        let {
          name: ef,
          colour: Lf,
          icon: nf
        } = bf;
        const Ef = this.translate(ff, {
          ...tf,
          [If]: "\x01"
        }).split("\x01");
        return {
          text: this.translate(ff, {
            ...tf,
            [If]: ef
          }),
          highlight: 2 === Ef.length ? {
            before: Ef[0],
            name: ef,
            after: Ef[1],
            colour: Lf,
            icon: nf
          } : null
        }
      }
      isEnabled() {
        return null !== this.authoritative
      }
      buildSnapshot() {
        var ff, tf, If;
        const bf = null !== (ff = null === (tf = this.authoritative) || void 0 === tf ? void 0 : tf.dungeons) && void 0 !== ff ? ff : [];
        var ef, Lf;
        bf.some((ff => ff.id === this.selected)) || (this.selected = null !== (ef = null === (Lf = bf[0]) || void 0 === Lf ? void 0 : Lf.id) && void 0 !== ef ? ef : null);
        const nf = bf.map((ff => this.entry(ff)));
        return {
          enabled: this.isEnabled(),
          open: this.open,
          dungeons: nf,
          detail: null !== (If = nf.find((ff => ff.selected))) && void 0 !== If ? If : null,
          picker: null === this.pickerDungeonId ? null : this.picker()
        }
      }
    }
    const II = ["mining", "farming", "foraging", "fishing", "combat"],
      bI = [25, 50, 100, 200, 400, 750, 1250, 2e3, 3e3],
      eI = [20, 40, 80, 150, 300, 500, 800, 1200, 2e3];

    function LI() {
      for (var ff = arguments.length, tf = new Array(ff), If = 0; If < ff; If++) tf[If] = arguments[If];
      return tf.map(((ff, tf) => ({
        amount: ff,
        coins: bI[tf],
        xp: eI[tf]
      })))
    }
    const nI = LI(100, 250, 500, 1e3, 2500, 5e3, 1e4, 25e3, 5e4),
      EI = LI(50, 100, 250, 1e3, 2500, 5e3, 1e4, 25e3),
      aI = LI(50, 100, 250, 500, 1e3, 2500, 5e3),
      dI = LI(25, 50, 100, 250, 500, 1e3),
      cI = LI(10, 25, 50, 100, 250, 500, 1e3),
      sI = LI(1, 5, 10, 25, 50);

    function DI(ff, tf) {
      return {
        id: ff,
        category: "fishing",
        item: tf,
        drops: [tf],
        tiers: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : cI
      }
    }
    const zI = [{
        id: "coal",
        category: "mining",
        item: "Coal",
        blocks: {
          "Coal Ore": 1,
          "Pure Coal Ore": 9,
          "Block of Coal": 3
        },
        tiers: EI
      }, {
        id: "iron",
        category: "mining",
        item: "Raw Iron",
        blocks: {
          "Iron Ore": 1,
          "Pure Iron Ore": 9
        },
        tiers: aI
      }, {
        id: "gold",
        category: "mining",
        item: "Raw Gold",
        blocks: {
          "Gold Ore": 1,
          "Pure Gold Ore": 9
        },
        tiers: aI
      }, {
        id: "diamond",
        category: "mining",
        item: "Diamond",
        blocks: {
          "Diamond Ore": 1,
          "Pure Diamond Ore": 9
        },
        tiers: dI
      }, {
        id: "moonstone",
        category: "mining",
        item: "Moonstone",
        blocks: {
          "Moonstone Ore": 1,
          "Pure Moonstone Ore": 9
        },
        tiers: dI
      }, {
        id: "stone",
        category: "mining",
        item: "Stone",
        blocks: {
          Stone: 1
        },
        tiers: EI
      }, {
        id: "wheat",
        category: "farming",
        item: "Wheat",
        blocks: {
          "Wheat|FreshlyGrown": 1
        },
        tiers: nI
      }, {
        id: "carrot",
        category: "farming",
        item: "Carrot",
        blocks: {
          "Carrot Plant|FreshlyGrown": 1
        },
        tiers: nI
      }, {
        id: "potato",
        category: "farming",
        item: "Raw Potato",
        blocks: {
          "Potato Plant|FreshlyGrown": 1
        },
        tiers: nI
      }, {
        id: "beetroot",
        category: "farming",
        item: "Beetroot",
        blocks: {
          "Beetroot Plant|FreshlyGrown": 1
        },
        tiers: aI
      }, {
        id: "melon",
        category: "farming",
        item: "Melon",
        blocks: {
          Melon: 1
        },
        tiers: EI
      }, {
        id: "watermelon",
        category: "farming",
        item: "Watermelon",
        blocks: {
          Watermelon: 1
        },
        tiers: EI
      }, {
        id: "maple_log",
        category: "foraging",
        item: "Maple Log",
        blocks: {
          "Maple Log": 1
        },
        tiers: EI
      }, {
        id: "pear_log",
        category: "foraging",
        item: "Pear Log",
        blocks: {
          "Pear Log": 1
        },
        tiers: aI
      }, {
        id: "palm_log",
        category: "foraging",
        item: "Palm Log",
        blocks: {
          "Palm Log": 1
        },
        tiers: aI
      }, DI("wheatfish", "Wheatfish"), DI("darter", "Darter"), DI("sunset_minnow", "Sunset Minnow"), DI("root_flounder", "Root Flounder"), DI("greenfin_loach", "Greenfin Loach"), DI("red_strongfish", "Red Strongfish"), DI("green_strongfish", "Green Strongfish"), DI("boomerang_fish", "Boomerang Fish"), DI("seahorse", "Seahorse"), DI("spined_stickleback", "Spined Stickleback"), DI("moon_strongfish", "Moon Strongfish"), DI("boulder_bass", "Boulder Bass"), DI("grass_snapper", "Grass Snapper"), DI("crystal_wheatfish", "Crystalized Wheatfish", sI), DI("moonstone_pupfish", "Moonstone Pupfish", sI), DI("reedglass_minnow", "Reedglass Minnow"), DI("mangrove_herring", "Mangrove Herring"), DI("mudline_perch", "Mudline Perch"), DI("coastal_mullet", "Coastal Mullet"), DI("reef_sardine", "Reef Sardine"), DI("root_perch", "Root Perch"), DI("driftwood_catfish", "Driftwood Catfish"), DI("aether_minnow", "Aether Minnow"), DI("needlefish", "Tri-Pointed Needlefish"), DI("threadfin_bream", "Threadfin Bream"), DI("mudbelly_tilapia", "Mudbelly Tilapia"), DI("rotslab_eel", "Rotslab Eel"), DI("polarflash_electron", "Polarflash Electron"), DI("mireback_carp", "Mireback Carp"), DI("blackwater_bream", "Blackwater Bream"), DI("stone_grouper", "Stone Grouper"), DI("shadeback_ray", "Shadeback Ray"), DI("glacial_silverfish", "Glacial Silverfish"), DI("hatchetfish", "Hatchetfish"), DI("moonlit_boomerang", "Moonlit Boomerang Fish"), DI("murkborne_ray", "Murkborne Ray"), DI("bamboo_catfish", "Bamboo Catfish"), DI("mossback_arapaima", "Mossback Arapaima"), DI("murk_stingray", "Murk Stingray"), DI("channel_sawfish", "Channel Sawfish"), DI("boned_sturgeon", "Boned Sturgeon"), DI("oarfish", "Oarfish"), DI("snakehead", "Snakehead", sI), DI("eldertide_leviathan", "Eldertide Leviathan", sI), DI("pithead", "Pithead"), DI("electric_eel", "Electric Eel"), DI("shadow_darter", "Shadow Darter"), DI("abyss_carp", "Abyss Carp"), DI("nomai_moray", "Nomai Moray"), DI("silver_dragonfish", "Silver Dragonfish"), DI("giant_moray", "Giant Moray"), DI("coelacanth", "Coelacanth", sI), DI("frost_herring", "Frost Herring"), DI("permafrost_halibut", "Permafrost Halibut"), DI("glacial_lanternfish", "Glacial Lanternfish"), DI("frozen_grenadier", "Frozen Grenadier"), DI("blackfin_icefish", "Blackfin Icefish"), DI("moonfish", "Moonfish"), DI("alpha_strongfish", "Alpha Moon Strongfish"), DI("deep_lanternfish", "Deepwater Lanternfish", sI), DI("pearlescent_moonfish", "Pearlescent Moonfish", sI), {
        id: "rotten_flesh",
        category: "combat",
        item: "Rotten Flesh",
        drops: ["Rotten Flesh"],
        tiers: EI
      }, {
        id: "rotten_brain",
        category: "combat",
        item: "Rotten Brain",
        drops: ["Rotten Brain"],
        tiers: dI
      }, {
        id: "iron_fragment",
        category: "combat",
        item: "Iron Fragment",
        drops: ["Iron Fragment"],
        tiers: dI
      }],
      uI = (new Map(zI.map((ff => [ff.id, ff]))), new Map),
      XI = new Map;
    for (const hE of zI) {
      for (const [ff, tf] of Object.entries(null !== (oI = hE.blocks) && void 0 !== oI ? oI : {})) {
        var oI;
        uI.set(ff, {
          collection: hE,
          amount: tf
        })
      }
      for (const ff of null !== (CI = hE.drops) && void 0 !== CI ? CI : []) {
        var CI;
        XI.set(ff, hE)
      }
    }

    function wI(ff, tf) {
      let If = 0;
      for (; If < ff.tiers.length && tf >= ff.tiers[If].amount;) If++;
      return If
    }
    const UI = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX"];

    function JI(ff) {
      return UI[ff - 1]
    }
    const rI = "skyblockCollectionsView";
    class TI extends df {
      constructor(ff, tf) {
        let If = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "en-GB",
          bf = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : ff => ff;
        super(ff, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {}, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {}), this.translate = tf, this.locale = If, this.itemName = bf, this.counts = null, this.category = "mining", this.selected = zI[0].id, this.snapshot = {
          enabled: !1,
          open: !1,
          categories: [],
          collections: [],
          detail: null,
          tiersUnlocked: ""
        }, this.selectCategory = ff => {
          this.category = ff, this.selected = this.inCategory(ff)[0].id, this.emit()
        }, this.select = ff => {
          this.selected = ff, this.emit()
        }
      }
      setTranslator(ff, tf, If) {
        this.translate = ff, this.locale = tf, this.itemName = If, this.emit()
      }
      Fs(ff) {
        if (!this.Cz)
          if ("collOpen" !== ff.kind) {
            (ff.collFull || null === this.counts) && (this.counts = new Map);
            for (const [tf, If] of ff.collCounts) this.counts.set(tf, If);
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
        var ff;
        if (null === this.counts) return {
          enabled: !1,
          open: this.open,
          categories: [],
          collections: [],
          detail: null,
          tiersUnlocked: ""
        };
        const tf = this.inCategory(this.category).map((ff => this.collectionView(ff))),
          If = zI.reduce(((ff, tf) => ff + this.tierOf(tf)), 0);
        return {
          enabled: !0,
          open: this.open,
          categories: II.map((ff => this.categoryView(ff))),
          collections: tf,
          detail: null !== (ff = tf.find((ff => ff.selected))) && void 0 !== ff ? ff : null,
          tiersUnlocked: this.translate("skyblockGame:collectionTiersUnlocked", {
            count: this.number(If)
          })
        }
      }
      categoryView(ff) {
        const tf = this.inCategory(ff),
          If = tf.reduce(((ff, tf) => ff + this.tierOf(tf)), 0),
          bf = tf.reduce(((ff, tf) => ff + tf.tiers.length), 0);
        return {
          id: ff,
          label: this.translate(`skyblockGame:${ff}`),
          icon: rt[ff],
          tiers: this.translate("skyblockGame:collectionProgress", {
            current: this.number(If),
            target: this.number(bf)
          }),
          selected: ff === this.category
        }
      }
      collectionView(ff) {
        var tf, If;
        const bf = null !== (tf = this.counts.get(ff.id)) && void 0 !== tf ? tf : 0,
          ef = wI(ff, bf),
          Lf = null !== (If = ff.tiers[ef]) && void 0 !== If ? If : null,
          nf = 0 === ef ? 0 : ff.tiers[ef - 1].amount;
        return {
          id: ff.id,
          name: this.itemName(ff.item),
          icon: ff.item,
          selected: ff.id === this.selected,
          locked: 0 === bf,
          count: this.translate("skyblockGame:collectionCount", {
            count: this.number(bf)
          }),
          tier: 0 === ef ? this.translate("skyblockGame:collectionNoTier") : this.tierLabel(ef),
          percent: null === Lf ? 100 : Math.min(100, (bf - nf) / (Lf.amount - nf) * 100),
          progress: null === Lf ? this.translate("skyblockGame:max") : this.translate("skyblockGame:collectionProgress", {
            current: this.number(bf),
            target: this.number(Lf.amount)
          }),
          nextReward: null === Lf ? null : this.reward(ff, Lf.coins, Lf.xp)
        }
      }
      reward(ff, tf, If) {
        return this.translate("skyblockGame:collectionReward", {
          coins: this.number(tf),
          xp: this.number(If),
          skill: this.translate(`skyblockGame:${ff.category}`)
        })
      }
      tierLabel(ff) {
        return this.translate("skyblockGame:collectionTier", {
          tier: JI(ff)
        })
      }
      tierOf(ff) {
        var tf;
        return wI(ff, null !== (tf = this.counts.get(ff.id)) && void 0 !== tf ? tf : 0)
      }
      inCategory(ff) {
        return zI.filter((tf => tf.category === ff))
      }
      number(ff) {
        return ff.toLocaleString(this.locale)
      }
    }
    const OI = "skyblockPortalTransitView",
      kI = "skyblockPortalArrival";
    class KI {
      constructor(ff, tf) {
        let If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now;
        this.Os = ff, this.storage = tf, this.now = If, this.view = null, this.token = 0, this.hideTimer = null
      }
      getSnapshot() {
        return this.view
      }
      Fs(ff) {
        const tf = {
          zoneNameKey: ff.transitZoneNameKey,
          variation: ff.transitZoneVariation,
          colour: ff.transitColour,
          departedAt: this.now()
        };
        this.storage.setItem(kI, tf), this.show("departure", tf.zoneNameKey, tf.colour, ff.transitDurationMs, ff.transitDurationMs + 1500, (() => {
          this.storage.removeItem(kI)
        }))
      }
      resumeArrival(ff) {
        const tf = this.storage.getItem(kI);
        this.storage.removeItem(kI), null === tf || tf.variation !== ff || this.now() - tf.departedAt > 3e4 || this.show("arrival", tf.zoneNameKey, tf.colour, 3200, 2e4)
      }
      finishArrival(ff) {
        var tf;
        "arrival" === (null === (tf = this.view) || void 0 === tf ? void 0 : tf.phase) && this.view.token === ff && (this.clearTimer(), this.view = null, this.Os(null))
      }
      dispose() {
        this.clearTimer()
      }
      show(ff, tf, If, bf, ef, Lf) {
        this.clearTimer(), this.view = {
          token: ++this.token,
          phase: ff,
          zoneNameKey: tf,
          colour: If,
          durationMs: bf
        }, this.Os(this.view), this.hideTimer = setTimeout((() => {
          this.hideTimer = null, this.view = null, this.Os(null), null === Lf || void 0 === Lf || Lf()
        }), ef)
      }
      clearTimer() {
        null !== this.hideTimer && (clearTimeout(this.hideTimer), this.hideTimer = null)
      }
    }
    const lI = "skyblockDailyRewardView",
      BI = "skyblockDailyRewardCoin";
    class QI {
      constructor(ff, tf, If, bf) {
        let ef = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {},
          Lf = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => {},
          nf = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : () => {},
          Ef = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : () => {},
          af = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : performance.now.bind(performance);
        this.Os = ff, this.isBusy = tf, this.holdQuestPopups = If, this.onHeldCoinsChanged = bf, this.onCoinLanded = ef, this.onStarted = Lf, this.onFinished = nf, this.onItemLanded = Ef, this.now = af, this.held = [], this.queue = [], this.playing = null, this.token = 0
      }
      getSnapshot() {
        var ff, tf;
        return null !== (ff = null === (tf = this.playing) || void 0 === tf ? void 0 : tf.view) && void 0 !== ff ? ff : null
      }
      getHeldCoins() {
        var ff, tf;
        let If = 0;
        for (const bf of this.held) If += bf.coins;
        return If - (null !== (ff = null === (tf = this.playing) || void 0 === tf ? void 0 : tf.released) && void 0 !== ff ? ff : 0)
      }
      Fs(ff) {
        "dailyRewardClaimed" !== ff.kind ? (this.queue.push(ff), this.tD()) : this.held.push({
          coins: ff.dailyRewardCoins,
          receivedAt: this.now()
        })
      }
      tD() {
        const ff = this.now();
        if (null === this.playing) return this.releaseUnshown(ff), void this.startNext(ff);
        const tf = this.playing,
          If = ff - tf.startedAt,
          bf = tf.view.flyingCoins,
          ef = function(ff, tf) {
            let If = 0;
            for (; If < tf && AI(If, tf) <= ff;) If++;
            return If
          }(If, bf);
        if (ef !== tf.landed) {
          for (let ff = ef - tf.landed > 2 ? ef - 1 : tf.landed; ff < ef; ff++) this.onCoinLanded(ff, bf);
          tf.landed = ef, tf.released = Math.round(tf.view.coins * ef / bf), this.onHeldCoinsChanged()
        }
        for (; tf.itemsLanded < tf.view.items.length && 2e3 + 160 * tf.itemsLanded + 630 <= If;) this.onItemLanded(tf.itemsLanded), tf.itemsLanded++;
        If >= tf.view.durationMs && (this.finish(), this.startNext(ff))
      }
      dispose() {
        null !== this.playing && this.holdQuestPopups(!1), this.playing = null, this.queue = [], this.held = [], this.Os(null)
      }
      startNext(ff) {
        if (0 === this.queue.length || this.isBusy()) return;
        const tf = this.queue.shift();
        this.token++;
        const If = {
          token: this.token,
          day: tf.dailyRewardDay,
          coins: tf.dailyRewardCoins,
          items: tf.dailyRewardItems,
          durationMs: 5e3,
          flyingCoins: tf.dailyRewardDay === Bf ? 24 : 14
        };
        this.playing = {
          view: If,
          startedAt: ff,
          landed: 0,
          released: 0,
          itemsLanded: 0
        }, this.holdQuestPopups(!0), this.Os(If), this.onStarted(If)
      }
      finish() {
        this.held.shift(), this.playing = null, this.holdQuestPopups(!1), this.Os(null), this.onHeldCoinsChanged(), this.onFinished()
      }
      releaseUnshown(ff) {
        if (this.queue.length > 0 || 0 === this.held.length) return;
        const tf = this.held.length;
        this.held = this.held.filter((tf => ff - tf.receivedAt < 6e4)), this.held.length !== tf && this.onHeldCoinsChanged()
      }
    }

    function YI(ff, tf) {
      return 450 + 715 * ff / (tf - 1)
    }

    function AI(ff, tf) {
      return YI(ff, tf) + 650
    }
    const SI = "skyblockMailboxView";
    class VI {
      constructor(ff, tf) {
        let If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {},
          bf = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : performance.now.bind(performance);
        this.Os = ff, this.isBusy = tf, this.onStarted = If, this.now = bf, this.waiting = [], this.playing = null, this.token = 0, this.itemName = ff => ff
      }
      getSnapshot() {
        var ff, tf;
        return null !== (ff = null === (tf = this.playing) || void 0 === tf ? void 0 : tf.view) && void 0 !== ff ? ff : null
      }
      setItemName(ff) {
        this.itemName = ff
      }
      Fs(ff) {
        this.waiting.push(...ff.mailLetters), this.tD()
      }
      tD() {
        const ff = this.now();
        null !== this.playing && ff - this.playing.startedAt >= this.playing.view.durationMs && (this.playing = null, this.Os(null)), null === this.playing && this.waiting.length > 0 && !this.isBusy() && this.start(ff)
      }
      dispose() {
        this.playing = null, this.waiting = [], this.Os(null)
      }
      start(ff) {
        const tf = this.waiting.slice(0, 3);
        this.token++;
        const If = {
          token: this.token,
          letters: tf.map((ff => this.toView(ff))),
          more: this.waiting.length - tf.length,
          durationMs: 4500 + 700 * tf.length
        };
        this.waiting = [], this.playing = {
          view: If,
          startedAt: ff
        }, this.Os(If), this.onStarted(If)
      }
      toView(ff) {
        return {
          coins: ff.mailCoins,
          items: ff.mailItems.map((ff => {
            var tf;
            return {
              itemName: ff.mailItemName,
              amount: ff.mailItemAmount,
              label: null !== (tf = ff.mailItemLabel) && void 0 !== tf ? tf : this.itemName(ff.mailItemName)
            }
          })),
          reasonKey: ff.mailReasonKey,
          reasonParams: ff.mailReasonParams
        }
      }
    }
    const jI = "skyblockQuestGraphView",
      RI = "skyblockDevQuestJump";

    function PI(ff) {
      if (0 === ff.length) return "";
      const tf = [`M ${ff[0].x} ${ff[0].y}`];
      for (let bf = 1; bf < ff.length - 1; bf++) {
        const If = ff[bf + 1];
        tf.push(`Q ${ff[bf].x} ${ff[bf].y} ${(ff[bf].x+If.x)/2} ${(ff[bf].y+If.y)/2}`)
      }
      const If = ff[ff.length - 1];
      return tf.push(`L ${If.x} ${If.y}`), tf.join(" ")
    }

    function yI(ff, tf) {
      return ff < tf ? `${ff}|${tf}` : `${tf}|${ff}`
    }
    class mI extends df {
      constructor(ff, tf) {
        let If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {},
          bf = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {},
          ef = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {},
          Lf = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => {},
          nf = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : {
            getItem: () => null,
            setItem: () => {},
            removeItem: () => {}
          },
          Ef = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : Date.now;
        super(ff, If, bf), this.translate = tf, this.requestJump = ef, this.requestArrive = Lf, this.storage = nf, this.now = Ef, this.layout = null, this.hoveredId = null, this.graphCount = 0, this.snapshot = {
          enabled: !1,
          open: !1,
          width: 0,
          height: 0,
          nodes: [],
          edges: [],
          planning: !1
        }, this.hover = ff => {
          ff !== this.hoveredId && (this.hoveredId = ff, this.emit())
        }, this.jump = ff => {
          this.close(), this.requestJump(ff)
        }
      }
      Fs(ff) {
        if (!this.Cz)
          if ("graph" !== ff.kind) {
            if ("jumping" === ff.kind) {
              const tf = {
                questId: ff.graphQuestId,
                variation: ff.graphVariation,
                completes: ff.graphCompletesOnArrival,
                departedAt: this.now()
              };
              this.storage.setItem(RI, tf)
            }
          } else {
            const tf = ++this.graphCount;
            If.e(151).then((() => If(8548))).then((If => {
              let {
                default: bf
              } = If;
              this.Cz || tf !== this.graphCount || (this.layout = function(ff, tf, If) {
                var bf, ef;
                const Lf = new ff.graphlib.Graph;
                Lf.setGraph({
                  rankdir: "LR",
                  ranksep: 70,
                  nodesep: 14,
                  marginx: 24,
                  marginy: 24
                }), Lf.setDefaultEdgeLabel((() => ({})));
                const nf = new Set;
                for (const sf of tf) nf.add(sf.graphQuestId), Lf.setNode(sf.graphQuestId, {
                  width: 190,
                  height: 52
                });
                const Ef = If.filter((ff => nf.has(ff.graphFromId) && nf.has(ff.graphToId) && ff.graphFromId !== ff.graphToId)),
                  af = new Map;
                for (const sf of [...Ef].sort(((ff, tf) => Number("awaits" === ff.graphEdgeKind) - Number("awaits" === tf.graphEdgeKind)))) {
                  const ff = yI(sf.graphFromId, sf.graphToId);
                  af.has(ff) || (af.set(ff, sf), Lf.setEdge(sf.graphFromId, sf.graphToId))
                }
                ff.layout(Lf);
                const df = Lf.graph();
                return {
                  width: Math.ceil(null !== (bf = df.width) && void 0 !== bf ? bf : 0),
                  height: Math.ceil(null !== (ef = df.height) && void 0 !== ef ? ef : 0),
                  nodes: tf.map((ff => {
                    var tf, If;
                    const bf = Lf.node(ff.graphQuestId);
                    return {
                      node: ff,
                      left: (null !== (tf = bf.x) && void 0 !== tf ? tf : 0) - 95,
                      top: (null !== (If = bf.y) && void 0 !== If ? If : 0) - 26
                    }
                  })),
                  edges: Ef.map((ff => {
                    var tf;
                    const If = af.get(yI(ff.graphFromId, ff.graphToId)),
                      bf = null !== (tf = Lf.edge(If.graphFromId, If.graphToId).points) && void 0 !== tf ? tf : [];
                    return {
                      edge: ff,
                      key: `${ff.graphFromId}|${ff.graphToId}|${ff.graphEdgeKind}`,
                      path: PI(If.graphFromId === ff.graphFromId ? bf : [...bf].reverse())
                    }
                  })),
                  plans: new Map(tf.map((ff => [ff.graphQuestId, new Set([ff.graphQuestId, ...ff.graphPlanIds])])))
                }
              }(bf, ff.graphNodes, ff.graphEdges), this.show())
            })).catch((ff => {
              console.error("The quest graph could not be laid out", ff)
            }))
          }
      }
      resumeJump(ff) {
        const tf = this.storage.getItem(RI);
        this.storage.removeItem(RI), null === tf || tf.variation !== ff || this.now() - tf.departedAt > 6e4 || this.requestArrive(tf.questId, tf.completes)
      }
      setTranslator(ff) {
        this.translate = ff, this.emit()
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
        var ff, tf;
        return null !== (ff = null === this.hoveredId || null === (tf = this.layout) || void 0 === tf ? void 0 : tf.plans.get(this.hoveredId)) && void 0 !== ff ? ff : new Set
      }
      buildSnapshot() {
        const ff = this.layout;
        if (null === ff) return {
          enabled: !1,
          open: this.open,
          width: 0,
          height: 0,
          nodes: [],
          edges: [],
          planning: !1
        };
        const tf = this.getPlan();
        return {
          enabled: !0,
          open: this.open,
          width: ff.width,
          height: ff.height,
          nodes: ff.nodes.map((ff => {
            let {
              node: If,
              left: bf,
              top: ef
            } = ff;
            return {
              id: If.graphQuestId,
              name: this.translate(If.graphNameKey),
              detail: null === If.graphGiverName ? If.graphZoneId : `${If.graphGiverName} \xb7 ${If.graphZoneId}`,
              state: If.graphState,
              left: bf,
              top: ef,
              inPlan: tf.has(If.graphQuestId),
              hovered: If.graphQuestId === this.hoveredId
            }
          })),
          edges: ff.edges.map((ff => {
            let {
              edge: If,
              key: bf,
              path: ef
            } = ff;
            return {
              key: bf,
              kind: If.graphEdgeKind,
              path: ef,
              inPlan: tf.has(If.graphFromId) && tf.has(If.graphToId)
            }
          })),
          planning: tf.size > 0
        }
      }
    }
    var hI = If(41086);
    const vI = 250,
      NI = 2150,
      GI = -2.8,
      ZI = 2.2,
      xI = -27,
      iI = {
        zeta: .34,
        period: .7,
        lead: .1,
        rush: .04
      },
      MI = {
        zeta: .45,
        period: .55,
        delay: .12,
        to: 1.25
      },
      WI = Math.round(50 + 1e3 * (MI.delay + MI.period / 2)),
      qI = "\u16a0\u16a2\u16a6\u16a8\u16b1\u16b2\u16b7\u16b9\u16ba\u16be\u16c1\u16c3\u16c7\u16c8\u16c9\u16ca\u16cf\u16d2\u16d6\u16d7\u16da\u16dc\u16de\u16df",
      gI = Array.from({
        length: 26
      }, ((ff, tf) => {
        const If = 2.39996 * tf,
          bf = .5 + .618034 * tf % 1 * .23,
          ef = tf % 3 !== 2;
        return {
          rune: ef ? qI[7 * tf % 24] : "",
          style: {
            "--from-x": `calc(var(--sword-size) * ${(Math.cos(If)*bf).toFixed(3)})`,
            "--from-y": `calc(var(--sword-size) * ${(Math.sin(If)*bf).toFixed(3)})`,
            "--spin": 40 * (tf % 5 - 2) + "deg",
            "--size": (ef ? 1 + tf % 4 * .2 : .3 + tf % 2 * .15) + "rem",
            "--duration": `${(1.8+7*tf%5*.35).toFixed(2)}s`,
            "--delay": `${(-.83*tf%3).toFixed(2)}s`
          }
        }
      }));

    function pI(ff, tf) {
      return Array.from({
        length: 30 + 3 * ff + (tf ? 10 : 0)
      }, ((ff, tf) => {
        const If = tf < 4,
          bf = If ? "#fff" : Math.random() < .25 ? "#ff922b" : "#ffe08a",
          ef = If ? 7 + 3 * Math.random() : 3.5 + 5 * Math.random(),
          Lf = If ? 2.2 : .6 + Math.random(),
          nf = If ? .3 : Math.random() < .5 ? .16 : .24,
          Ef = If ? 600 + 100 * Math.random() : 280 + 280 * Math.random();
        return {
          "--c": bf,
          "--angle": `${Math.round(220*(Math.random()-.5)+15)}deg`,
          "--distance": `${ef.toFixed(2)}rem`,
          "--length": `${Lf.toFixed(2)}rem`,
          "--width": `${nf}rem`,
          "--duration": `${Math.round(Ef)}ms`,
          "--delay": `${Math.round(40*Math.random())}ms`,
          "--fall": `${(1+Math.random()).toFixed(2)}rem`
        }
      }))
    }

    function FI(ff) {
      let {
        zeta: tf,
        period: If
      } = ff;
      const bf = 2 * Math.PI / If;
      return {
        w: bf,
        decay: tf * bf / Math.sqrt(1 - tf * tf)
      }
    }
    let HI = !1;

    function fb() {
      if (HI) return;
      HI = !0;
      const ff = document.createElement("style");
      ff.textContent = function() {
        const ff = FI(iI),
          tf = FI(MI),
          If = tf => Math.exp(-ff.decay * tf) * Math.sin(ff.w * tf),
          bf = If(Math.atan(ff.w / ff.decay) / ff.w),
          ef = .25,
          Lf = 2.15,
          nf = Math.round(215),
          Ef = [];
        for (let af = 0; af <= nf; af++) {
          const ff = af / nf * Lf;
          let df = Math.sin(Math.min(ff, ef) / ef * Math.PI / 2) ** 2,
            sf = 0,
            Df = 1,
            zf = 1 - .2 * df,
            uf = 1;
          if (ff >= ef) {
            const nf = ff - ef,
              Ef = Math.max(0, nf - .05);
            df = Math.exp(-Ef / .05), sf = If(Ef + iI.lead * (1 - Math.exp(-Ef / iI.rush))) / bf;
            const af = Ef - MI.delay,
              Xf = af <= 0 ? 0 : 1 - Math.exp(-tf.decay * af) * (Math.cos(tf.w * af) + tf.decay / tf.w * Math.sin(tf.w * af)),
              of = Math.max(0, (ff - 1.77) / (Lf - 1.77));
            Df = (1 + (MI.to - 1) * Xf) * (1 + .08 * of), zf = 1.1 + 1.5 * Math.exp(-nf / .07) + .3 * Math.exp(-(((1e3 * nf - WI) / 100) ** 2)) + .8 * of, uf = 1 - of ** 1.5
          }
          const Xf = .15 * df + GI * sf,
            of = -.1 * df + ZI * sf,
            Cf = 3 * df + xI * sf;
          Ef.push(`${(af/nf*100).toFixed(3)}% { opacity: ${uf.toFixed(3)}; transform: translate(${Xf.toFixed(3)}rem, ${of.toFixed(3)}rem) rotate(${Cf.toFixed(2)}deg) scale(${Df.toFixed(3)}); filter: brightness(${zf.toFixed(2)}) drop-shadow(0 0 0.8rem color-mix(in srgb, var(--tier) 55%, transparent)); }`)
        }
        return `@keyframes SkyblockForgeSwordBurst { ${Ef.join(" ")} }`
      }(), document.head.append(ff)
    }
    const tb = "skyblockForgeView",
      Ib = {
        Blade: "skyblockGame:forgeSlotBlade",
        Guard: "skyblockGame:forgeSlotGuard",
        Handle: "skyblockGame:forgeSlotHandle"
      };
    class bb extends df {
      constructor(ff, tf, If, ef, Lf) {
        super(ff, If, ef), this.translate = tf, this.requestForge = Lf, this.snapshot = void 0, this.owned = {}, this.coal = 0, this.received = !1, this.awaitingReply = !1, this.replyTimeout = null, this.status = null, this.forging = null, this.forgeId = 0, this.arriving = null, this.selected = {
          Blade: null,
          Guard: null,
          Handle: null
        }, this.onForgeStarted = null, this.onPartSelected = null, this.onOpened = null, this.select = (ff, tf) => {
          var If, bf;
          null !== this.forging || (null !== (If = this.owned[(0, hI.p)(tf, ff)]) && void 0 !== If ? If : 0) <= 0 || (this.selected[ff] = this.selected[ff] === tf ? null : tf, this.status = null, null === (bf = this.onPartSelected) || void 0 === bf || bf.call(this), this.emit())
        }, this.forge = ff => {
          var tf, If;
          const ef = this.selectedParts();
          if (null === ef || this.awaitingReply || null !== this.forging || !this.open) return;
          const Lf = (0, hI.l)(ef);
          if (null === Lf || Lf.coalCost > this.coal) return;
          const nf = this.preview(Lf),
            Ef = null !== (tf = null === (If = this.onForgeStarted) || void 0 === If ? void 0 : If.call(this, nf.tier, nf.named, ff)) && void 0 !== tf ? tf : () => {};
          if (this.dropArrival(), ff) {
            const ff = {
              id: ++this.forgeId,
              preview: nf,
              timers: [],
              stopSounds: Ef,
              landed: !1,
              reply: null
            };
            ff.timers.push(setTimeout((() => {
              ff.landed = !0, null !== ff.reply && (this.apply(ff.reply), ff.reply = null, this.emit())
            }), vI), setTimeout((() => {
              this.finishForge(ff)
            }), NI)), this.forging = ff
          }
          this.awaitingReply = !0, this.replyTimeout = setTimeout((() => {
            this.replyTimeout = null, this.awaitingReply = !1, this.emit()
          }), bf.e), this.emit(), this.requestForge(ef)
        }, this.snapshot = this.buildSnapshot()
      }
      Fs(ff) {
        var tf;
        if (this.received = !0, this.awaitingReply = !1, this.clearReplyTimeout(), "open" === ff.forgeMessageKind) return this.dropForge(), this.apply(ff), this.status = null, this.show(), void(null === (tf = this.onOpened) || void 0 === tf || tf.call(this));
        const If = this.forging;
        if (null !== If && null !== ff.forgeRefusalKey) this.dropForge();
        else if (null !== If && !If.landed) return void(If.reply = ff);
        this.apply(ff), this.emit()
      }
      apply(ff) {
        if (this.owned = ff.forgeOwnedParts, this.coal = ff.forgeCoalOwned, this.keepSelectionOwned("open" === ff.forgeMessageKind), null !== ff.forgeForgedSwordId) {
          var tf;
          const If = (0, hI.l)(ff.forgeForgedSwordId);
          this.status = {
            tone: "forged",
            key: "skyblockGame:forgeForged",
            params: {
              sword: null !== (tf = null === If || void 0 === If ? void 0 : If.displayName) && void 0 !== tf ? tf : ""
            }
          }
        } else null !== ff.forgeRefusalKey && (this.status = {
          tone: "refused",
          key: ff.forgeRefusalKey,
          params: {}
        })
      }
      setTranslator(ff) {
        this.translate = ff, this.emit()
      }
      isEnabled() {
        return this.received
      }
      onClosed() {
        this.dropForge(), this.dropArrival(), this.status = null, this.awaitingReply = !1, this.clearReplyTimeout()
      }
      finishForge(ff) {
        var tf;
        this.forging = null;
        const If = this.selectedParts(),
          bf = setTimeout((() => {
            this.arriving = null, this.emit()
          }), 400);
        this.arriving = {
          id: ff.id,
          sameSword: null !== If && (null === (tf = (0, hI.l)(If)) || void 0 === tf ? void 0 : tf.displayName) === ff.preview.name,
          timer: bf
        }, this.emit()
      }
      dropForge() {
        const ff = this.forging;
        if (null !== ff) {
          this.forging = null;
          for (const tf of ff.timers) clearTimeout(tf);
          ff.stopSounds(), null !== ff.reply && this.apply(ff.reply)
        }
      }
      dropArrival() {
        null !== this.arriving && (clearTimeout(this.arriving.timer), this.arriving = null)
      }
      clearReplyTimeout() {
        null !== this.replyTimeout && (clearTimeout(this.replyTimeout), this.replyTimeout = null)
      }
      buildSnapshot() {
        var ff, tf, If;
        const bf = this.selectedParts(),
          ef = null === bf ? null : (0, hI.l)(bf),
          Lf = null !== (ff = null === (tf = this.forging) || void 0 === tf ? void 0 : tf.preview) && void 0 !== ff ? ff : null === ef ? null : this.preview(ef);
        return {
          enabled: this.received,
          open: this.open,
          slots: hI.k.map((ff => ({
            kind: ff,
            label: this.translate(Ib[ff]),
            parts: this.partsFor(ff)
          }))),
          coalOwned: this.coal,
          preview: Lf,
          unformedSword: hI.j[null !== (If = this.selected.Blade) && void 0 !== If ? If : "Iron"].baseSword,
          anyParts: Object.values(this.owned).some((ff => ff > 0)),
          canForge: null !== Lf && !Lf.coalShort && !this.awaitingReply && null === this.forging,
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
      preview(ff) {
        return {
          name: ff.displayName,
          lore: ff.lore,
          baseSword: ff.baseSword,
          enchantmentTier: ff.enchantmentTier,
          tier: Number(ff.enchantmentTier.slice(-1)),
          named: ff.named,
          stats: this.stats(ff),
          effects: ff.effects,
          coalCost: ff.coalCost,
          coalShort: null === this.forging && ff.coalCost > this.coal
        }
      }
      partsFor(ff) {
        const tf = [];
        for (const bf of hI.f) {
          var If;
          const ef = (0, hI.p)(bf, ff),
            Lf = null !== (If = this.owned[ef]) && void 0 !== If ? If : 0;
          Lf > 0 && tf.push({
            material: bf,
            itemName: ef,
            owned: Lf,
            selected: this.selected[ff] === bf,
            placeholder: !1
          })
        }
        if (0 === tf.length) {
          const If = hI.f[0];
          tf.push({
            material: If,
            itemName: (0, hI.p)(If, ff),
            owned: 0,
            selected: !1,
            placeholder: !0
          })
        }
        return tf
      }
      stats(ff) {
        const tf = [{
          label: this.translate("skyblockGame:forgeStatPower"),
          value: `\xd7${ff.powerMultiplier.toFixed(2)}`,
          better: ff.powerMultiplier > 1
        }, {
          label: this.translate("skyblockGame:forgeStatDamage"),
          value: `\xd7${ff.damageMultiplier.toFixed(2)}`,
          better: ff.damageMultiplier > 1
        }, {
          label: this.translate("skyblockGame:forgeStatSpeed"),
          value: `\xd7${(1/ff.cooldownMultiplier).toFixed(2)}`,
          better: ff.cooldownMultiplier < 1
        }, {
          label: this.translate("skyblockGame:forgeStatKnockback"),
          value: `\xd7${ff.knockbackMultiplier.toFixed(2)}`,
          better: ff.knockbackMultiplier > 1
        }];
        return ff.reachBonus > 0 && tf.push({
          label: this.translate("skyblockGame:forgeStatReach"),
          value: `+${ff.reachBonus.toFixed(1)}`,
          better: !0
        }), ff.damageReduction > 0 && tf.push({
          label: this.translate("skyblockGame:forgeStatDefence"),
          value: `${Math.round(100*ff.damageReduction)}%`,
          better: !0
        }), tf
      }
      selectedParts() {
        const {
          Blade: ff,
          Guard: tf,
          Handle: If
        } = this.selected;
        return null === ff || null === tf || null === If ? null : {
          blade: ff,
          guard: tf,
          handle: If
        }
      }
      keepSelectionOwned(ff) {
        for (const If of hI.k) {
          var tf;
          const bf = this.selected[If];
          if (null !== bf && (null !== (tf = this.owned[(0, hI.p)(bf, If)]) && void 0 !== tf ? tf : 0) > 0) continue;
          if (!ff) {
            this.selected[If] = null;
            continue
          }
          const ef = [...hI.f].reverse().find((ff => {
            var tf;
            return (null !== (tf = this.owned[(0, hI.p)(ff, If)]) && void 0 !== tf ? tf : 0) > 0
          }));
          this.selected[If] = null !== ef && void 0 !== ef ? ef : null
        }
      }
      dispose() {
        this.received = !1, this.dropForge(), this.dropArrival(), this.clearReplyTimeout(), super.dispose()
      }
    }
    const eb = "skyblockSmugglerView",
      Lb = {
        "Red Firecracker Pebble": "skyblockGame:mortarStrike",
        "Purple Firecracker Pebble": "skyblockGame:interdimensionalStrike"
      };
    class nb extends df {
      constructor(ff, tf, If, ef, Lf) {
        super(ff, If, ef), this.translate = tf, this.requestBuy = Lf, this.snapshot = void 0, this.day = 0, this.deals = [], this.rivets = 0, this.crests = 0, this.soldOut = new Set, this.rotatesAtMs = 0, this.received = !1, this.awaitingReply = !1, this.replyTimeout = null, this.status = null, this.boughtSlot = null, this.boughtCount = 0, this.itemName = ff => ff, this.onBought = null, this.buy = ff => {
          const tf = this.deals[ff];
          void 0 !== tf && !this.awaitingReply && this.open && !this.soldOut.has(ff) && this.canAfford(tf) && (this.awaitingReply = !0, this.replyTimeout = setTimeout((() => {
            this.replyTimeout = null, this.awaitingReply = !1, this.emit()
          }), bf.e), this.emit(), this.requestBuy(this.day, ff))
        }, this.snapshot = this.buildSnapshot()
      }
      Fs(ff) {
        if (this.received = !0, this.day = ff.smugglerDay, this.deals = ff.smugglerDeals, this.rivets = ff.smugglerRivetsOwned, this.crests = ff.smugglerCrestsOwned, this.soldOut = new Set(ff.smugglerSoldOutSlots), this.rotatesAtMs = Date.now() + ff.smugglerRotatesInMs, this.awaitingReply = !1, this.clearReplyTimeout(), "open" === ff.smugglerMessageKind) return this.status = null, this.boughtSlot = null, void this.show();
        if (this.boughtSlot = ff.smugglerBoughtSlot, null !== ff.smugglerBoughtSlot) {
          var tf, If;
          const bf = this.deals[ff.smugglerBoughtSlot];
          this.status = {
            tone: "bought",
            key: "skyblockGame:smugglerBought",
            params: {
              item: void 0 === bf ? "" : this.dealName(bf),
              amount: String(null !== (tf = null === bf || void 0 === bf ? void 0 : bf.smugglerDealAmount) && void 0 !== tf ? tf : 0)
            }
          }, this.boughtCount++, null === (If = this.onBought) || void 0 === If || If.call(this)
        } else null !== ff.smugglerRefusalKey && (this.status = {
          tone: "refused",
          key: ff.smugglerRefusalKey,
          params: {}
        });
        this.emit()
      }
      setTranslator(ff, tf, If) {
        this.translate = ff, void 0 !== If && (this.itemName = If), this.emit()
      }
      isEnabled() {
        return this.received
      }
      onClosed() {
        this.status = null, this.boughtSlot = null, this.awaitingReply = !1, this.clearReplyTimeout(), this.boughtCount = 0
      }
      dealName(ff) {
        if (null !== ff.smugglerDealUniqueName) return ff.smugglerDealUniqueName;
        const tf = Lb[ff.smugglerDealItem];
        return void 0 === tf ? this.itemName(ff.smugglerDealItem) : this.translate(tf)
      }
      canAfford(ff) {
        return ff.smugglerDealRivets <= this.rivets && ff.smugglerDealCrests <= this.crests
      }
      clearReplyTimeout() {
        null !== this.replyTimeout && (clearTimeout(this.replyTimeout), this.replyTimeout = null)
      }
      buildSnapshot() {
        return {
          enabled: this.received,
          open: this.open,
          deals: this.deals.map(((ff, tf) => ({
            slot: tf,
            itemName: ff.smugglerDealItem,
            displayName: this.dealName(ff),
            enchantmentTier: ff.smugglerDealEnchantmentTier,
            amount: ff.smugglerDealAmount,
            rivets: ff.smugglerDealRivets,
            crests: ff.smugglerDealCrests,
            soldOut: this.soldOut.has(tf),
            justBought: this.boughtSlot === tf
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
    const Eb = "skyblockPassageView",
      ab = {
        new: "skyblockGame:passagePhaseNew",
        waxing: "skyblockGame:passagePhaseWaxing",
        full: "skyblockGame:passagePhaseFull",
        waning: "skyblockGame:passagePhaseWaning"
      };

    function db(ff, tf) {
      return ff(ab[tf])
    }

    function cb(ff, tf, If, bf) {
      const ef = Math.ceil((If - bf) / 864e5),
        Lf = db(ff, tf);
      return ef > 1 ? ff("skyblockGame:passageNextDays", {
        phase: Lf,
        days: String(ef)
      }) : ff("skyblockGame:passageNextSoon", {
        phase: Lf
      })
    }
    class sb extends df {
      constructor(ff, tf, If, bf) {
        let ef = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Date.now;
        super(ff, If, bf), this.translate = tf, this.now = ef, this.snapshot = void 0, this.message = null, this.receivedAtMs = 0, this.itemName = ff => ff, this.toggle = () => {
          this.open ? this.dismiss() : this.show()
        }, this.snapshot = this.buildSnapshot()
      }
      Fs(ff) {
        this.message = ff, this.receivedAtMs = this.now(), this.emit()
      }
      setTranslator(ff, tf, If) {
        this.translate = ff, void 0 !== If && (this.itemName = If), this.emit()
      }
      isEnabled() {
        return null !== this.message
      }
      describe(ff) {
        return {
          itemName: ff.passageFish,
          displayName: this.itemName(ff.passageFish),
          where: this.translate("skyblockGame:passageInWater", {
            water: this.translate(ff.passageFishWaterKey)
          })
        }
      }
      buildSnapshot() {
        const ff = this.message;
        return null === ff ? {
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
          phase: ff.passagePhase,
          phaseName: db(this.translate, ff.passagePhase),
          visitors: ff.passageVisitors.map((ff => this.describe(ff))),
          resting: this.describe(ff.passageResting),
          nextPhase: ff.passageNextPhase,
          next: cb(this.translate, ff.passageNextPhase, ff.passageTurnsInMs, this.now() - this.receivedAtMs)
        }
      }
      dispose() {
        this.message = null, super.dispose()
      }
    }
    const Db = "skyblockKeepersChairView";
    class zb extends df {
      constructor(ff, tf, If, ef, Lf) {
        let nf = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Date.now;
        super(ff, If, ef), this.translate = tf, this.requestAim = Lf, this.now = nf, this.snapshot = void 0, this.islands = [], this.favoured = null, this.received = !1, this.awaitingReply = !1, this.replyTimeout = null, this.status = null, this.aimedCount = 0, this.passage = null, this.passageReceivedAtMs = 0, this.atChair = !0, this.itemName = ff => ff, this.aim = ff => {
          !this.awaitingReply && this.open && this.atChair && ff !== this.favoured && (null === ff || this.islands.some((tf => tf.keepersChairIslandId === ff && tf.keepersChairIslandRelit))) && (this.awaitingReply = !0, this.replyTimeout = setTimeout((() => {
            this.replyTimeout = null, this.awaitingReply = !1, this.emit()
          }), bf.e), this.emit(), this.requestAim(ff))
        }, this.snapshot = this.buildSnapshot()
      }
      Fs(ff) {
        var tf, If;
        this.received = !0;
        const bf = this.favoured,
          ef = this.atChair;
        var Lf;
        return this.islands = ff.keepersChairIslands, this.favoured = ff.keepersChairFavoured, this.passage = null !== (tf = ff.keepersChairPassage) && void 0 !== tf ? tf : null, this.passageReceivedAtMs = this.now(), this.atChair = null === (If = ff.keepersChairAtChair) || void 0 === If || If, "place" === ff.keepersChairMessageKind ? (!ef && this.atChair && "refused" === (null === (Lf = this.status) || void 0 === Lf ? void 0 : Lf.tone) && (this.status = null), void this.emit()) : (this.awaitingReply = !1, this.clearReplyTimeout(), "open" === ff.keepersChairMessageKind ? (this.status = null, void this.show()) : void(this.open ? (null !== ff.keepersChairRefusalKey ? this.status = {
          tone: "refused",
          key: ff.keepersChairRefusalKey,
          island: null
        } : this.favoured !== bf && (this.status = null === this.favoured ? {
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
      receivePassage(ff) {
        this.received && (this.passage = ff, this.passageReceivedAtMs = this.now(), this.emit())
      }
      setTranslator(ff, tf, If) {
        this.translate = ff, void 0 !== If && (this.itemName = If), this.emit()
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
      islandName(ff) {
        const tf = this.islands.find((tf => tf.keepersChairIslandId === ff));
        return void 0 === tf ? ff : this.translate(tf.keepersChairIslandNameKey)
      }
      buildSnapshot() {
        const ff = this.atChair ? this.status : {
            tone: "refused",
            key: "skyblockGame:keepersChairTooFar",
            island: null
          },
          tf = this.passage;
        return {
          enabled: this.received,
          open: this.open,
          islands: this.islands.map((ff => {
            const tf = ff.keepersChairFeaturedFish;
            return {
              id: ff.keepersChairIslandId,
              name: this.translate(ff.keepersChairIslandNameKey),
              relit: ff.keepersChairIslandRelit,
              featuredFish: null === tf ? null : {
                itemName: tf,
                displayName: this.itemName(tf)
              },
              favoured: ff.keepersChairIslandId === this.favoured
            }
          })),
          aimed: null !== this.favoured,
          canAim: this.atChair && !this.awaitingReply,
          status: null === ff ? null : {
            tone: ff.tone,
            text: this.translate(ff.key, null === ff.island ? void 0 : {
              island: this.islandName(ff.island)
            })
          },
          aimedCount: this.aimedCount,
          almanac: null === tf ? null : {
            phase: tf.keepersChairPassagePhase,
            phaseName: db(this.translate, tf.keepersChairPassagePhase),
            nextPhase: tf.keepersChairPassageNextPhase,
            next: cb(this.translate, tf.keepersChairPassageNextPhase, tf.keepersChairPassageTurnsInMs, this.now() - this.passageReceivedAtMs)
          }
        }
      }
      dispose() {
        this.received = !1, this.passage = null, this.atChair = !0, this.clearReplyTimeout(), super.dispose()
      }
    }
    const ub = "skyblockReachLogView",
      Xb = ["skyblockGame:reachLogBronze", "skyblockGame:reachLogSilver", "skyblockGame:reachLogGold"],
      ob = "Caught Fish",
      Cb = [1, 2, 4];

    function wb(ff, tf) {
      return ff.map((ff => ({
        ...ff,
        reachLogPageFish: ff.reachLogPageFish.map((ff => ({
          ...ff,
          reachLogFishFresh: tf(ff)
        })))
      })))
    }
    class Ub extends df {
      constructor(ff, tf, If, ef, Lf) {
        super(ff, If, ef), this.translate = tf, this.requestOpen = Lf, this.snapshot = void 0, this.pages = [], this.pagesCurrent = !1, this.serverFresh = 0, this.passagePhase = null, this.heldFresh = new Set, this.shown = !1, this.received = !1, this.selected = null, this.letGoShown = !1, this.awaitingReply = !1, this.replyTimeout = null, this.newsToken = 0, this.news = !1, this.pageViews = null, this.newsTimeout = null, this.itemName = ff => ff, this.ask = () => {
          !this.received || this.open || this.awaitingReply || (this.pagesCurrent && 0 === this.serverFresh ? this.showPages() : (this.awaitingReply = !0, this.replyTimeout = setTimeout((() => {
            this.replyTimeout = null, this.awaitingReply = !1, this.emit()
          }), bf.e), this.emit(), this.requestOpen()))
        }, this.selectPage = ff => {
          this.pages.some((tf => tf.reachLogIslandId === ff)) && (this.selected = ff, this.emit())
        }, this.snapshot = this.buildSnapshot()
      }
      Fs(ff) {
        if (this.received = !0, "status" === ff.reachLogMessageKind) return !0 === ff.reachLogNews && this.markNews(), this.serverFresh = ff.reachLogFreshCount, this.pagesCurrent = !1, void this.emit();
        const tf = this.awaitingReply;
        if (this.awaitingReply = !1, this.clearReplyTimeout(), "unavailable" !== ff.reachLogMessageKind)
          if (this.pageViews = null, this.pages = wb(ff.reachLogPages, (ff => ff.reachLogFishFresh || this.heldFresh.has(ff.reachLogFishItem))), this.letGoShown = ff.reachLogLetGoRibbonShown, this.pagesCurrent = !0, this.serverFresh = 0, tf) this.showPages();
          else {
            for (const ff of this.pages)
              for (const tf of ff.reachLogPageFish) tf.reachLogFishFresh && this.heldFresh.add(tf.reachLogFishItem);
            this.emit()
          }
        else this.emit()
      }
      setTranslator(ff, tf, If) {
        this.translate = ff, this.pageViews = null, void 0 !== If && (this.itemName = If), this.emit()
      }
      isEnabled() {
        return this.received
      }
      onClosed() {
        this.shown && (this.shown = !1, this.pageViews = null, this.pages = wb(this.pages, (() => !1)))
      }
      showPages() {
        this.heldFresh.clear(), this.selected = this.pickPage(), this.show(), this.shown = this.isOpen()
      }
      pickPage() {
        var ff, tf, If, bf;
        const ef = this.pages.find((ff => ff.reachLogPageFish.some((ff => ff.reachLogFishFresh))));
        if (void 0 !== ef) return ef.reachLogIslandId;
        if (null !== this.selected && this.pages.some((ff => ff.reachLogIslandId === this.selected))) return this.selected;
        return null !== (ff = null !== (tf = null === (If = this.pages.filter((ff => ff.reachLogIslandAwake)).at(-1)) || void 0 === If ? void 0 : If.reachLogIslandId) && void 0 !== tf ? tf : null === (bf = this.pages[0]) || void 0 === bf ? void 0 : bf.reachLogIslandId) && void 0 !== ff ? ff : null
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
        return this.pages.map((ff => {
          var tf;
          return {
            id: ff.reachLogIslandId,
            name: this.translate(ff.reachLogIslandNameKey),
            awake: ff.reachLogIslandAwake,
            gold: ff.reachLogPageGold,
            caught: ff.reachLogPageFish.filter((ff => ff.reachLogFishCaught && !ff.reachLogFishVisitor)).length,
            total: ff.reachLogPageFish.filter((ff => !ff.reachLogFishVisitor)).length,
            fish: ff.reachLogPageFish.map((ff => {
              const tf = ff.reachLogFishBestKg;
              return {
                itemName: ff.reachLogFishItem,
                name: ff.reachLogFishCaught ? this.itemName(ff.reachLogFishItem) : this.translate("skyblockGame:reachLogUnknownFish"),
                caught: ff.reachLogFishCaught,
                chance: this.translate("skyblockGame:reachLogChance", {
                  count: Math.max(1, Math.round(1 / ff.reachLogFishChance))
                }),
                best: ff.reachLogFishCaught ? null === tf ? this.translate("skyblockGame:reachLogNoSize") : this.translate("skyblockGame:reachLogBest", {
                  kg: tf.toFixed(1)
                }) : this.translate("skyblockGame:reachLogNotCaught"),
                marks: ff.reachLogFishMarks,
                ribbons: Cb.map((tf => 0 !== (ff.reachLogFishRibbons & tf))),
                glimmer: 0 !== (8 & ff.reachLogFishRibbons),
                halo: 0 !== (32 & ff.reachLogFishRibbons),
                fresh: ff.reachLogFishFresh,
                visitor: ff.reachLogFishVisitor
              }
            })),
            returner: this.buildReturner(null !== (tf = ff.reachLogPageReturner) && void 0 !== tf ? tf : null)
          }
        }))
      }
      buildReturner(ff) {
        return null === ff ? null : {
          itemName: ff.reachLogReturnerFishItem,
          line: this.translate(ff.reachLogReturnerLineKey, {
            name: this.translate(ff.reachLogReturnerNameKey),
            trinket: this.translate(ff.reachLogReturnerTrinketKey)
          }),
          back: ff.reachLogReturnerBack
        }
      }
      receivePassagePhase(ff) {
        null !== this.passagePhase && this.passagePhase !== ff && (this.pagesCurrent = !1), this.passagePhase = ff
      }
      dispose() {
        this.received = !1, this.pagesCurrent = !1, this.passagePhase = null, this.heldFresh.clear(), this.clearReplyTimeout(), this.clearNewsTimeout(), super.dispose()
      }
    }
    const Jb = "skyblockLampLightView";
    class rb {
      constructor(ff, tf, If) {
        this.Os = ff, this.translate = tf, this.requestCommand = If, this.snapshot = void 0, this.message = null, this.shop = null, this.situation = "open", this.pending = null, this.pendingOff = null, this.lastTag = 0, this.refusalKey = null, this.gainedCount = 0, this.lastGained = 0, this.atChair = !0, this.sparkle = null, this.locale = "en", this.Cz = !1, this.getSnapshot = () => this.snapshot, this.setRelease = ff => {
          ff ? this.send("releaseCatches", "on") : null === this.pendingOff && (this.pendingOff = this.request("releaseCatches", "off", (() => {
            this.pendingOff = null
          })), this.emit())
        }, this.buy = ff => {
          this.send("buy", ff)
        }, this.socket = ff => {
          this.send("socket", null !== ff && void 0 !== ff ? ff : Rf)
        }, this.wearTint = ff => {
          this.send("tint", null !== ff && void 0 !== ff ? ff : Rf)
        }, this.setSituation = ff => {
          this.situation = ff, this.emit()
        }, this.snapshot = this.buildSnapshot()
      }
      Fs(ff) {
        if (this.message = ff, null !== ff.lampLightShop && (this.shop = ff.lampLightShop), "open" === ff.lampLightKind && (this.refusalKey = null), "reply" === ff.lampLightKind) {
          var tf, If;
          const Lf = ff.lampLightReplyTag,
            nf = null !== Lf && Lf === (null === (tf = this.pendingOff) || void 0 === tf ? void 0 : tf.tag);
          var bf, ef;
          if (nf ? this.settleOff() : null !== Lf && Lf === (null === (If = this.pending) || void 0 === If ? void 0 : If.tag) && this.settleReply(), this.refusalKey = ff.lampLightRefusalKey, null !== ff.lampLightBought && !nf) this.sparkle = {
            id: ff.lampLightBought,
            count: (null !== (bf = null === (ef = this.sparkle) || void 0 === ef ? void 0 : ef.count) && void 0 !== bf ? bf : 0) + 1
          }
        }
        ff.lampLightReleasing || (this.settleOff(), this.gainedCount = 0), "released" === ff.lampLightKind && (this.lastGained = ff.lampLightGained, this.gainedCount++), this.emit()
      }
      setAtChair(ff) {
        ff !== this.atChair && (this.atChair = ff, ff && (this.refusalKey = null), this.emit())
      }
      setTranslator(ff, tf) {
        this.translate = ff, this.locale = null !== tf && void 0 !== tf ? tf : this.locale, this.emit()
      }
      onChairClosed() {
        this.refusalKey = null, this.emit()
      }
      dispose() {
        this.settleReply(), this.settleOff(), this.message = null, this.shop = null, this.emit(), this.Cz = !0
      }
      send(ff, tf) {
        var If;
        null === this.pending && "ready" === (null === (If = this.message) || void 0 === If ? void 0 : If.lampLightStatus) && this.atChair && (this.pending = this.request(ff, tf, (() => {
          this.pending = null
        })), this.emit())
      }
      request(ff, tf, If) {
        const ef = ++this.lastTag,
          Lf = setTimeout((() => {
            If(), this.emit()
          }), bf.e);
        return this.requestCommand({
          lampLightVerb: ff,
          lampLightChoice: tf,
          lampLightCommandTag: ef
        }), {
          tag: ef,
          timeout: Lf
        }
      }
      settleOff() {
        null !== this.pendingOff && (clearTimeout(this.pendingOff.timeout), this.pendingOff = null)
      }
      settleReply() {
        null !== this.pending && (clearTimeout(this.pending.timeout), this.pending = null)
      }
      emit() {
        this.Cz || (this.snapshot = this.buildSnapshot(), this.Os(this.snapshot))
      }
      formatLight(ff) {
        return Math.floor(ff).toLocaleString(this.locale)
      }
      formatPercent(ff) {
        const tf = 100 * ff;
        return tf >= 10 ? Math.round(tf).toLocaleString(this.locale) : tf.toLocaleString(this.locale, {
          maximumFractionDigits: 1
        })
      }
      formatOdds(ff, tf) {
        if ("bite" === ff) return this.translate("skyblockGame:lampLightBite", {
          seconds: (tf.lampLightBiteMs / 1e3).toLocaleString(this.locale, {
            maximumFractionDigits: 1
          })
        });
        if ("rare" === ff) return this.translate("skyblockGame:lampLightRare", {
          percent: this.formatPercent(tf.lampLightRareChance)
        });
        if ("notice" === ff) return null === tf.lampLightNoticeChance ? null : this.translate("skyblockGame:lampLightNotice", {
          percent: this.formatPercent(tf.lampLightNoticeChance)
        });
        const If = "meter" === ff ? tf.lampLightMeterCatches : tf.lampLightBloomCatches;
        return null === If ? null : this.translate("meter" === ff ? "skyblockGame:lampLightMeter" : "skyblockGame:lampLightBloomLasts", {
          catches: String(Math.round(If))
        })
      }
      oddsLines(ff, tf) {
        const If = (ff, tf) => {
            var If;
            return null !== (If = {
              bite: tf.lampLightBiteMs,
              rare: tf.lampLightRareChance,
              meter: tf.lampLightMeterCatches,
              bloom: tf.lampLightBloomCatches,
              notice: tf.lampLightNoticeChance
            } [ff]) && void 0 !== If ? If : 0
          },
          bf = {
            bite: !0,
            rare: !1,
            meter: !0,
            bloom: !1,
            notice: !1
          },
          ef = [];
        for (const Lf of ["bite", "rare", "meter", "bloom", "notice"]) {
          const nf = this.formatOdds(Lf, ff),
            Ef = this.formatOdds(Lf, tf);
          if (null === nf || null === Ef || "bite" !== Lf && "rare" !== Lf && nf === Ef) continue;
          const af = If(Lf, tf) - If(Lf, ff),
            df = bf[Lf] ? af < 0 : af > 0;
          ef.push({
            label: Lf,
            before: nf,
            after: Ef,
            tone: nf === Ef ? "same" : df ? "better" : "worse"
          })
        }
        return ef
      }
      charmView(ff, tf, If) {
        const bf = ff.lampLightCharmId.charAt(0).toUpperCase() + ff.lampLightCharmId.slice(1),
          ef = "bloom" === this.situation;
        return {
          id: ff.lampLightCharmId,
          name: this.translate(`skyblockGame:lampLightCharm${bf}`),
          effect: this.translate(`skyblockGame:lampLightCharm${bf}Effect`),
          cost: this.translate("skyblockGame:lampLightCost", {
            light: this.formatLight(ff.lampLightCharmCost)
          }),
          owned: ff.lampLightCharmOwned,
          affordable: If >= ff.lampLightCharmCost,
          socketed: tf.lampLightSocketed === ff.lampLightCharmId,
          lines: this.oddsLines(ef ? tf.lampLightBareBloom : tf.lampLightBareOpen, ef ? ff.lampLightCharmBloom : ff.lampLightCharmOpen)
        }
      }
      buildSnapshot() {
        var ff, tf, If, bf;
        const ef = this.message,
          Lf = "ready" === (null === ef || void 0 === ef ? void 0 : ef.lampLightStatus) ? this.shop : null,
          nf = null !== (ff = null === ef || void 0 === ef ? void 0 : ef.lampLightBalance) && void 0 !== ff ? ff : 0,
          Ef = this.atChair,
          af = "loading" === (null === ef || void 0 === ef ? void 0 : ef.lampLightStatus) ? "skyblockGame:lampLightLoading" : "unreadable" === (null === ef || void 0 === ef ? void 0 : ef.lampLightStatus) ? "skyblockGame:lampLightUnreadable" : null,
          df = "ready" !== (null === ef || void 0 === ef ? void 0 : ef.lampLightStatus) || Ef ? null !== (tf = this.refusalKey) && void 0 !== tf ? tf : af : "skyblockGame:lampLightTooFar";
        return {
          enabled: null !== ef && "locked" !== ef.lampLightStatus,
          status: null !== (If = null === ef || void 0 === ef ? void 0 : ef.lampLightStatus) && void 0 !== If ? If : "loading",
          balance: this.translate("skyblockGame:lampLightBalance", {
            light: this.formatLight(nf)
          }),
          releasing: null !== (bf = null === ef || void 0 === ef ? void 0 : ef.lampLightReleasing) && void 0 !== bf && bf,
          gained: null === ef || 0 === this.gainedCount ? null : {
            text: this.translate("skyblockGame:lampLightGained", {
              light: this.formatLight(this.lastGained)
            }),
            count: this.gainedCount
          },
          canCommand: "ready" === (null === ef || void 0 === ef ? void 0 : ef.lampLightStatus) && Ef && null === this.pending,
          situation: this.situation,
          shop: null === Lf ? null : {
            oddsFor: this.translate("skyblockGame:lampLightOddsFor", {
              rod: Lf.lampLightOddsRod,
              island: this.translate(Lf.lampLightIslandNameKey)
            }),
            heldRod: null !== Lf.lampLightHeldRod,
            charms: Lf.lampLightCharms.map((ff => this.charmView(ff, Lf, nf))),
            tints: Lf.lampLightTints.map((ff => {
              const tf = ff.lampLightTintId,
                [If, bf, ef] = ff.lampLightTintColour;
              return {
                id: tf,
                name: this.translate(`skyblockGame:lampLightTint${tf.charAt(0).toUpperCase()}${tf.slice(1)}`),
                cost: this.translate("skyblockGame:lampLightCost", {
                  light: this.formatLight(ff.lampLightTintCost)
                }),
                owned: ff.lampLightTintOwned,
                affordable: nf >= ff.lampLightTintCost,
                wearing: Lf.lampLightTint === tf,
                colour: `rgb(${If}, ${bf}, ${ef})`
              }
            })),
            wearingIslandColours: null === Lf.lampLightTint
          },
          notice: null === df ? null : this.translate(df),
          sparkle: this.sparkle
        }
      }
    }
    const Tb = "skyblockMagmawardView";
    class Ob {
      constructor(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.Os = ff, this.now = tf, this.snapshot = null, this.pulseToken = 0, this.pulseAt = -1 / 0, this.flareToken = 0, this.flareAt = -1 / 0, this.setLitToken = 0, this.setLitAt = -1 / 0, this.wornTokens = Gf.map((() => 0)), this.wornAt = Gf.map((() => -1 / 0))
      }
      getSnapshot() {
        return this.snapshot
      }
      Fs(ff) {
        var tf, If;
        const bf = Gf.map(((tf, If) => !0 === ff.magmawardPiecesWorn[If]));
        if (!bf.includes(!0)) return this.snapshot = null, void this.Os(null);
        const ef = this.now(),
          Lf = this.snapshot;
        null === Lf && (this.wornTokens.fill(0), this.wornAt.fill(-1 / 0), this.setLitAt = -1 / 0);
        const nf = ff.magmawardFuelCarried,
          Ef = !bf.includes(!1);
        let af = null !== (tf = null === Lf || void 0 === Lf ? void 0 : Lf.pulse) && void 0 !== tf ? tf : null,
          df = null !== (If = null === Lf || void 0 === Lf ? void 0 : Lf.flare) && void 0 !== If ? If : null;
        ff.magmawardFuelBurned ? (af = "burn", df = "burn", this.pulseToken++, this.flareToken++, this.pulseAt = ef, this.flareAt = ef) : null !== Lf && nf > Lf.fuel && (af = "gain", this.pulseToken++, this.pulseAt = ef), Ef && null !== Lf && !Lf.fullSet && (df = "fullSet", this.flareToken++, this.setLitToken++, this.flareAt = ef, this.setLitAt = ef);
        const sf = Gf.map(((ff, tf) => (bf[tf] && null !== Lf && !Lf.pieces[tf].worn && (this.wornTokens[tf]++, this.wornAt[tf] = ef), {
          itemName: ff,
          worn: bf[tf],
          wornToken: this.wornTokens[tf],
          justWorn: bf[tf] && this.isPlaying(this.wornAt[tf], ef)
        })));
        this.snapshot = {
          pieces: sf,
          wornCount: bf.filter(Boolean).length,
          fullSet: Ef,
          fuel: nf,
          fuelState: nf <= 0 ? "empty" : nf <= 3 ? "low" : "ok",
          pulse: this.isPlaying(this.pulseAt, ef) ? af : null,
          pulseToken: this.pulseToken,
          flare: this.isPlaying(this.flareAt, ef) ? df : null,
          flareToken: this.flareToken,
          setLit: Ef && this.isPlaying(this.setLitAt, ef),
          setLitToken: this.setLitToken
        }, this.Os(this.snapshot)
      }
      dispose() {
        this.snapshot = null, this.Os(null)
      }
      isPlaying(ff, tf) {
        return tf - ff < 1200
      }
    }
    const kb = "skyblockGlowtideView";
    class Kb {
      constructor(ff) {
        this.Os = ff, this.bloom = null, this.snapshot = null, this.inRangeToken = 0, this.arrow = null, this.arrowTurn = NaN, this.mountArrow = ff => {
          this.arrow = ff, this.arrowTurn = NaN
        }
      }
      getSnapshot() {
        return this.snapshot
      }
      Fs(ff) {
        this.bloom = ff.glowtideBloom, null === this.bloom && null !== this.snapshot && (this.snapshot = null, this.Os(null))
      }
      afterRender(ff, tf) {
        const If = this.bloom;
        if (null === If || null === ff) return;
        const bf = If.glowtideBloomX - ff[0],
          ef = If.glowtideBloomZ - ff[2],
          Lf = Math.hypot(bf, ef),
          nf = this.snapshot,
          Ef = null !== nf && void 0 !== nf && nf.inRange ? 1 : 0,
          af = Lf <= 12.5 + Ef && ff[1] - If.glowtideBloomY <= 10 + Ef;
        !af || null !== nf && void 0 !== nf && nf.inRange || this.inRangeToken++;
        const df = {
          colour: If.glowtideBloomColour,
          inRange: af,
          UD: Math.round(Lf),
          inRangeToken: this.inRangeToken
        };
        (null === nf || df.colour !== nf.colour || df.inRange !== nf.inRange || !af && df.UD !== nf.UD) && (this.snapshot = df, this.Os(df));
        const sf = zf.d.computeShortestRotation(tf, (0, zf.Eb)([bf, 0, ef]));
        null === this.arrow || Math.abs(sf - this.arrowTurn) < .01 || (this.arrow.style.transform = `rotate(${sf}rad)`, this.arrowTurn = sf)
      }
      dispose() {
        this.bloom = null, this.arrow = null, this.snapshot = null, this.Os(null)
      }
    }
    const lb = "skyblockGlowMeterView";
    class Bb {
      constructor(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.Os = ff, this.now = tf, this.snapshot = null, this.fullToken = 0, this.fullAt = -1 / 0, this.burstToken = 0, this.burstAt = -1 / 0, this.gainToken = 0, this.gainAt = -1 / 0
      }
      getSnapshot() {
        return this.snapshot
      }
      Fs(ff) {
        const tf = this.now(),
          {
            glowMeterFill: If,
            glowMeterCapacity: bf
          } = ff,
          ef = If >= bf,
          Lf = this.snapshot;
        null !== Lf && (ef && !Lf.full && (this.fullToken++, this.fullAt = tf), Lf.full && !ef ? (this.burstToken++, this.burstAt = tf) : If > Lf.fill && (this.gainToken++, this.gainAt = tf)), this.snapshot = {
          fill: If,
          capacity: bf,
          ratio: Math.min(1, Math.max(0, If / bf)),
          full: ef,
          rares: ff.glowMeterRares,
          ready: ef && this.isPlaying(this.fullAt, tf),
          fullToken: this.fullToken,
          burst: this.isPlaying(this.burstAt, tf),
          burstToken: this.burstToken,
          gained: this.isPlaying(this.gainAt, tf),
          gainToken: this.gainToken
        }, this.Os(this.snapshot)
      }
      dispose() {
        this.snapshot = null, this.Os(null)
      }
      isPlaying(ff, tf) {
        return tf - ff < 2e3
      }
    }
    const Qb = "skyblockHushWaitView";
    class Yb {
      constructor(ff) {
        this.Os = ff, this.snapshot = null, this.token = 0, this.timers = []
      }
      getSnapshot() {
        return this.snapshot
      }
      Fs(ff) {
        let {
          hushWaitMs: tf,
          hushWaitTotalMs: If,
          hushWaitLines: bf
        } = ff;
        if (this.clearTimers(), this.token++, 0 === bf.length) return console.warn("Skyblock: a Hush wait message came without a line"), void this.show(null);
        if (tf <= 0) return this.show({
          token: this.token,
          phase: "abandoned",
          waitMs: 3500,
          elapsedMs: 0,
          line: bf[0],
          lineIndex: 0
        }), void this.later(3500, (() => {
          this.show(null)
        }));
        const ef = Math.max(null !== If && void 0 !== If ? If : tf, tf),
          Lf = ef - tf,
          nf = ff => ef * ff / bf.length,
          Ef = ff => {
            this.show({
              token: this.token,
              phase: "waiting",
              waitMs: ef,
              elapsedMs: Lf,
              line: bf[ff],
              lineIndex: ff
            })
          };
        let af = 0;
        for (; af + 1 < bf.length && nf(af + 1) <= Lf;) af++;
        Ef(af);
        for (let df = af + 1; df < bf.length; df++) this.later(nf(df) - Lf, (() => {
          Ef(df)
        }));
        this.later(tf, (() => {
          this.show(null)
        }))
      }
      dispose() {
        this.clearTimers(), this.show(null)
      }
      show(ff) {
        this.snapshot = ff, this.Os(ff)
      }
      later(ff, tf) {
        this.timers.push(setTimeout(tf, ff))
      }
      clearTimers() {
        for (const ff of this.timers) clearTimeout(ff);
        this.timers = []
      }
    }
    const Ab = "skyblockTideChartsView",
      Sb = 36e5,
      Vb = 864e5;

    function jb(ff, tf, If) {
      const [bf, ef, Lf, nf] = ff.tideChartArea, Ef = Math.floor(tf), af = Math.floor(If);
      return Ef >= bf && Ef <= Lf && af >= ef && af <= nf
    }

    function Rb(ff, tf, If) {
      const [bf, ef, Lf, nf] = ff.tideChartWater;
      return function(ff, tf, If, bf, ef, Lf) {
        const nf = 4 - Zf(Math.floor(ef) - (ff - If), If);
        return 5 * Zf(Math.floor(Lf) - (tf - bf), bf) + nf
      }(bf, ef, Lf, nf, tf, If)
    }

    function Pb(ff, tf, If) {
      const bf = ff.tideCharts;
      for (let ef = 0; ef < bf.length; ef++)
        if (jb(bf[ef], tf, If)) return bf[ef];
      return null
    }

    function yb(ff, tf, If) {
      const bf = Math.max(0, tf - If);
      return bf > Vb ? ff("skyblockGame:tideChartsTurnDays", {
        days: String(Math.ceil(bf / Vb))
      }) : bf > Sb ? ff("skyblockGame:tideChartsTurnHours", {
        hours: String(Math.ceil(bf / Sb))
      }) : ff("skyblockGame:tideChartsTurnSoon")
    }
    class mb extends df {
      constructor(ff, tf, If, bf) {
        let ef = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Date.now;
        super(ff, If, bf), this.translate = tf, this.now = ef, this.snapshot = void 0, this.message = null, this.receivedAtMs = 0, this.hereIsland = null, this.hereCell = -1, this.lastX = Number.NaN, this.lastZ = Number.NaN, this.picked = null, this.lastIsland = null, this.pulse = {
          island: "",
          cells: 0,
          token: 0,
          atMs: 0
        }, this.cast = null, this.castToken = 0, this.turnsCheckedAtMs = 0, this.toggle = () => {
          this.open ? this.dismiss() : (this.picked = null, this.show())
        }, this.wz = ff => {
          this.picked = ff, this.emit()
        }, this.snapshot = this.buildSnapshot()
      }
      Fs(ff) {
        const tf = this.message;
        if (null !== tf)
          for (const bf of ff.tideCharts) {
            var If;
            const ff = tf.tideCharts.find((ff => ff.tideChartIsland === bf.tideChartIsland)),
              ef = bf.tideChartLit & ~(null !== (If = null === ff || void 0 === ff ? void 0 : ff.tideChartLit) && void 0 !== If ? If : 0);
            void 0 !== ff && 0 !== ef && (this.pulse = {
              island: bf.tideChartIsland,
              cells: ef,
              token: this.pulse.token + 1,
              atMs: this.now()
            })
          }
        this.message = ff, this.receivedAtMs = this.now(), this.locate(this.lastX, this.lastZ), this.emit()
      }
      locate(ff, tf) {
        var If;
        const bf = null === this.message || Number.isNaN(ff) ? null : Pb(this.message, ff, tf),
          ef = null !== (If = null === bf || void 0 === bf ? void 0 : bf.tideChartIsland) && void 0 !== If ? If : null,
          Lf = null === bf ? -1 : function(ff, tf, If) {
            const [bf, ef, Lf, nf] = ff.tideChartWater;
            return function(ff, tf, If, bf, ef, Lf, nf) {
              return ((ef - ff) / (If + nf)) ** 2 + ((Lf - tf) / (bf + nf)) ** 2 <= 1
            }(bf, ef, Lf, nf, tf, If, 2) ? Rb(ff, tf, If) : -1
          }(bf, ff, tf);
        return (ef !== this.hereIsland || Lf !== this.hereCell) && (this.hereIsland = ef, this.hereCell = Lf, null !== ef && (this.lastIsland = ef), !0)
      }
      afterRender(ff) {
        if (null === this.message) return;
        this.lastX = null === ff ? Number.NaN : ff[0], this.lastZ = null === ff ? Number.NaN : ff[2];
        const tf = this.locate(this.lastX, this.lastZ),
          If = this.expirePulses();
        (tf || If || this.turnsChanged()) && this.emit()
      }
      turnsChanged() {
        const ff = this.now();
        return !(!this.open || ff - this.turnsCheckedAtMs < 3e4 || null === this.message) && (this.turnsCheckedAtMs = ff, yb(this.translate, this.message.tideChartTurnsInMs, ff - this.receivedAtMs) !== this.snapshot.turnsText)
      }
      castLanded(ff, tf) {
        const If = null === this.message ? null : Pb(this.message, ff, tf);
        if (null === If) return;
        const bf = Rb(If, ff, tf);
        0 === (If.tideChartPreBlank & 1 << bf) && (this.cast = {
          island: If.tideChartIsland,
          cell: bf,
          token: ++this.castToken,
          atMs: this.now()
        }, this.emit())
      }
      expirePulses() {
        const ff = this.now();
        let tf = !1;
        return 0 !== this.pulse.cells && ff - this.pulse.atMs >= 1500 && (this.pulse = {
          ...this.pulse,
          cells: 0
        }, tf = !0), null !== this.cast && ff - this.cast.atMs >= 1500 && (this.cast = null, tf = !0), tf
      }
      setTranslator(ff) {
        this.translate = ff, this.emit()
      }
      isEnabled() {
        return null !== this.message && this.message.tideCharts.length > 0
      }
      onClosed() {
        this.picked = null
      }
      findChart(ff, tf) {
        var If;
        return null !== (If = ff.tideCharts.find((ff => ff.tideChartIsland === tf))) && void 0 !== If ? If : null
      }
      describe(ff) {
        var tf, If, bf;
        const ef = ff.tideChartIsland,
          Lf = [];
        for (let uf = 0; uf < 25; uf++) {
          const tf = 1 << uf;
          0 !== (ff.tideChartLit & tf) ? Lf.push("lit") : 0 !== (ff.tideChartClear & tf) ? Lf.push("clear") : 0 !== (ff.tideChartPreBlank & tf) ? Lf.push("shore") : Lf.push("water")
        }
        const nf = function(ff) {
            let tf = 0;
            for (let If = ff >>> 0; 0 !== If; If &= If - 1) tf++;
            return tf
          }(ff.tideChartLit),
          Ef = ff.tideChartInkCount,
          af = this.translate(ff.tideChartIslandNameKey),
          df = this.translate("skyblockGame:tideChartsLit", {
            lit: String(nf),
            ink: String(Ef)
          }),
          sf = null === ff.tideChartPictureNameKey ? null : this.translate(ff.tideChartPictureNameKey),
          Df = this.hereIsland === ef && -1 !== this.hereCell ? this.hereCell : null,
          zf = [`${af}: ${df}.`];
        if (null !== sf && zf.push(this.translate("skyblockGame:tideChartsPictureRevealed", {
            picture: sf
          })), null !== Df) {
          const ff = Math.floor(Df / 5) + 1,
            tf = Df % 5 + 1;
          zf.push(this.translate("skyblockGame:tideChartsHereCell", {
            row: String(ff),
            column: String(tf)
          }))
        }
        return {
          island: ef,
          islandName: af,
          cells: Lf,
          hereCell: Df,
          lit: nf,
          ink: Ef,
          litText: df,
          pictureName: sf,
          gridLabel: zf.join(" "),
          pulseCells: this.pulse.island === ef ? this.pulse.cells : 0,
          pulseToken: this.pulse.token,
          castCell: (null === (tf = this.cast) || void 0 === tf ? void 0 : tf.island) === ef ? this.cast.cell : null,
          castToken: null !== (If = null === (bf = this.cast) || void 0 === bf ? void 0 : bf.token) && void 0 !== If ? If : 0
        }
      }
      buildSnapshot() {
        var ff, tf, If;
        const bf = this.message;
        if (null === bf || 0 === bf.tideCharts.length) return {
          enabled: !1,
          open: !1,
          chip: null,
          card: null,
          turnsText: "",
          bookText: "",
          tabs: []
        };
        const ef = this.findChart(bf, this.hereIsland),
          Lf = null !== (ff = null !== (tf = null !== (If = this.findChart(bf, this.open ? this.picked : null)) && void 0 !== If ? If : ef) && void 0 !== tf ? tf : this.findChart(bf, this.lastIsland)) && void 0 !== ff ? ff : bf.tideCharts[0],
          nf = null === ef ? null : this.describe(ef);
        return this.turnsCheckedAtMs = this.now(), {
          enabled: !0,
          open: this.open,
          chip: nf,
          card: Lf === ef ? nf : this.describe(Lf),
          turnsText: yb(this.translate, bf.tideChartTurnsInMs, this.now() - this.receivedAtMs),
          bookText: this.translate("skyblockGame:tideChartsBook", {
            count: String(bf.tideChartBookCount)
          }),
          tabs: bf.tideCharts.map((ff => ({
            island: ff.tideChartIsland,
            name: this.translate(ff.tideChartIslandNameKey),
            selected: ff.tideChartIsland === Lf.tideChartIsland
          })))
        }
      }
      dispose() {
        this.message = null, this.hereIsland = null, this.hereCell = -1, this.cast = null, super.dispose()
      }
    }
    const hb = "skyblockRegularsView",
      vb = {
        goal: "skyblockGame:regularsGiftTint",
        given: "skyblockGame:regularsGiftTint",
        owed: "skyblockGame:regularsGiftTintOwed"
      },
      Nb = {
        goal: "skyblockGame:regularsCharmGoal",
        given: "skyblockGame:regularsCharmGiven",
        owed: "skyblockGame:regularsCharmOwed"
      };

    function Gb(ff, tf) {
      return "given" === ff ? tf.given : "owed" === ff ? tf.owed : tf.goal
    }
    class Zb extends df {
      constructor(ff, tf, If, bf) {
        super(ff, If, bf), this.translate = tf, this.snapshot = void 0, this.message = null, this.selected = "", this.openedFromReachLog = !1, this.itemName = ff => ff, this.openIsland = ff => {
          this.selected = ff, this.openedFromReachLog = !0, this.show()
        }, this.selectIsland = ff => {
          this.selected = ff, this.emit()
        }, this.snapshot = this.buildSnapshot()
      }
      Fs(ff) {
        this.message = ff, this.emit()
      }
      isOverReachLog() {
        return this.open && this.openedFromReachLog
      }
      takeReturnToReachLog() {
        const ff = this.openedFromReachLog;
        return this.openedFromReachLog = !1, ff
      }
      setTranslator(ff, tf, If) {
        this.translate = ff, void 0 !== If && (this.itemName = If), this.emit()
      }
      isEnabled() {
        return null !== this.message
      }
      describeGift(ff, tf, If) {
        return {
          text: this.translate(Gb(ff, tf), If),
          given: "given" === ff
        }
      }
      describeRegular(ff, tf) {
        const If = this.translate,
          bf = null !== ff.regularKg,
          ef = ff.regularMeetings,
          Lf = bf ? 0 === ef ? If("skyblockGame:regularsNotMet") : 1 === ef ? If("skyblockGame:regularsMeetingsOne") : If("skyblockGame:regularsMeetings", {
            count: ef
          }) : "";
        return {
          id: ff.regularId,
          name: If(ff.regularNameKey),
          line: If(ff.regularLineKey),
          itemName: ff.regularFishItem,
          fishName: this.itemName(ff.regularFishItem),
          tagged: bf,
          size: null === ff.regularKg ? If("skyblockGame:regularsNotTagged") : If("skyblockGame:regularsSize", {
            kg: ff.regularKg.toFixed(1)
          }),
          meetings: Lf,
          chance: If("skyblockGame:regularsChance", {
            count: ff.regularOneInCasts
          }),
          resting: ff.regularRestingToday,
          gifts: [{
            text: If("skyblockGame:regularsGiftFlare"),
            given: ef >= 3
          }, this.describeGift(ff.regularTintGift, vb, {
            tint: If(ff.regularTintNameKey)
          })],
          history: [...ff.regularHistory].reverse().map((ff => {
            const bf = ff.regularMeetingKg.toFixed(1),
              ef = tf - ff.regularMeetingDay;
            return ef <= 0 ? If("skyblockGame:regularsToday", {
              kg: bf
            }) : If("skyblockGame:regularsDaysAgo", {
              days: ef,
              kg: bf
            })
          }))
        }
      }
      describeIsland(ff, tf) {
        return {
          id: ff.regularsIslandId,
          name: this.translate(ff.regularsIslandNameKey),
          charm: this.describeGift(ff.regularsCharmGift, Nb, {
            charm: this.translate(ff.regularsCharmNameKey)
          }),
          regulars: ff.regularsList.map((ff => this.describeRegular(ff, tf)))
        }
      }
      buildSnapshot() {
        var ff, tf, If, bf;
        const ef = this.message;
        if (null === ef) return {
          enabled: !1,
          open: !1,
          selected: "",
          islands: []
        };
        const Lf = ef.regularsIslands.map((ff => this.describeIsland(ff, ef.regularsToday))),
          nf = null !== (ff = null !== (tf = null === (If = Lf.find((ff => ff.id === this.selected))) || void 0 === If ? void 0 : If.id) && void 0 !== tf ? tf : null === (bf = Lf[0]) || void 0 === bf ? void 0 : bf.id) && void 0 !== ff ? ff : "";
        return {
          enabled: !0,
          open: this.open,
          selected: nf,
          islands: Lf
        }
      }
      dispose() {
        this.message = null, super.dispose()
      }
    }
    const xb = "skyblockHiddenWatersView";
    class ib {
      constructor(ff) {
        this.Os = ff, this.snapshot = null
      }
      getSnapshot() {
        return this.snapshot
      }
      Fs(ff) {
        this.snapshot = function(ff) {
          const [tf, If] = ff.hiddenWatersMapSize, bf = (ff, bf) => ({
            left: 1 - ff / tf,
            top: bf / If
          }), ef = new Map;
          for (const [nf, Ef] of ff.hiddenWatersGlimpses) {
            var Lf;
            const ff = null !== (Lf = ef.get(nf)) && void 0 !== Lf ? Lf : [];
            ff.push(Ef), ef.set(nf, ff)
          }
          return {
            found: ff.hiddenWatersFound,
            total: ff.hiddenWatersTotal,
            aspect: If / tf,
            pins: ff.hiddenWatersPins.map((ff => {
              let [tf, If] = ff;
              return bf(tf, If)
            })),
            islands: ff.hiddenWatersIslands.map((ff => {
              let [ef, Lf, nf, Ef] = ff;
              const {
                left: af,
                top: df
              } = bf(nf + 1, Lf);
              return {
                left: af,
                top: df,
                width: (nf + 1 - ef) / tf,
                height: (Ef + 1 - Lf) / If
              }
            })),
            glimpses: ef
          }
        }(ff), this.Os(this.snapshot)
      }
    }
    const Mb = "skyblockDialogueView";
    class Wb extends df {
      constructor(ff, tf, If, bf, ef) {
        super(ff, If, bf), this.translate = tf, this.requestDialogue = ef, this.snapshot = void 0, this.enabled = !1, this.scripts = [], this.speakers = new Map, this.received = !1, this.selection = {
          kind: "character",
          npcId: null
        }, this.showCharacters = () => {
          this.selection = {
            kind: "character",
            npcId: "character" === this.selection.kind ? this.selection.npcId : null
          }, this.requestDialogue(), this.show()
        }, this.showQuest = ff => {
          this.selection = {
            kind: "quest",
            questId: ff
          }, this.requestDialogue(), this.show()
        }, this.selectCharacter = ff => {
          this.selection = {
            kind: "character",
            npcId: ff
          }, this.emit()
        }, this.snapshot = this.buildSnapshot()
      }
      Fs(ff) {
        this.received = !0, this.scripts = ff.questDialogueScripts, this.speakers = new Map(ff.questDialogueSpeakers.map((ff => [ff.dialogueSpeakerId, ff]))), this.emit()
      }
      setTranslator(ff) {
        this.translate = ff, this.emit()
      }
      isEnabled() {
        return this.enabled
      }
      buildSnapshot() {
        var ff;
        const tf = {
          enabled: this.enabled,
          open: this.open,
          loading: !this.received,
          completedLabel: this.translate("skyblockDialogue:completed")
        };
        if (!this.open) return {
          ...tf,
          characters: [],
          questFocus: null,
          conversations: []
        };
        const If = this.selection;
        if ("quest" === If.kind) {
          const ff = this.scripts.find((ff => ff.dialogueQuestId === If.questId));
          return {
            ...tf,
            characters: [],
            questFocus: If.questId,
            conversations: ff ? [this.conversation(ff)] : []
          }
        }
        const bf = [];
        for (let Lf = this.scripts.length - 1; Lf >= 0; Lf--) {
          const ff = this.scripts[Lf].dialogueLines;
          for (let tf = ff.length - 1; tf >= 0; tf--) bf.includes(ff[tf].dialogueSpeakerId) || bf.push(ff[tf].dialogueSpeakerId)
        }
        const ef = null !== If.npcId && bf.includes(If.npcId) ? If.npcId : null !== (ff = bf[0]) && void 0 !== ff ? ff : null;
        return {
          ...tf,
          characters: bf.map((ff => {
            var tf, If;
            return {
              id: ff,
              styling: null !== (tf = null === (If = this.speakers.get(ff)) || void 0 === If ? void 0 : If.dialogueSpeakerStyling) && void 0 !== tf ? tf : ff,
              selected: ff === ef
            }
          })),
          questFocus: null,
          conversations: this.scripts.filter((ff => ff.dialogueLines.some((ff => ff.dialogueSpeakerId === ef)))).map((ff => this.conversation(ff))).reverse()
        }
      }
      conversation(ff) {
        let tf = null;
        return {
          questId: ff.dialogueQuestId,
          questName: this.translate(ff.dialogueQuestNameKey),
          completed: ff.dialogueQuestCompleted,
          lines: ff.dialogueLines.map(((ff, If) => {
            var bf;
            const ef = ff.dialogueSpeakerId === tf || null === (bf = this.speakers.get(ff.dialogueSpeakerId)) || void 0 === bf ? void 0 : bf.dialogueSpeakerStyling;
            return tf = ff.dialogueSpeakerId, {
              key: If,
              display: {
                line: {
                  translationKey: ff.dialogueLineKey,
                  params: this.params(ff.dialogueLineParams)
                },
                speakerName: ef,
                animateIn: !1
              }
            }
          }))
        }
      }
      params(ff) {
        if (void 0 !== ff) return Object.fromEntries(Object.entries(ff).map((ff => {
          let [tf, If] = ff;
          return [tf, "string" === typeof If ? If : this.translate(If.translationKey)]
        })))
      }
    }
    var qb = If(716),
      gb = If(1447),
      pb = If(99);
    const Fb = "skyblockAutographsView";

    function Hb(ff) {
      const tf = qb.l[ff];
      return {
        label: tf.chatTag.map((ff => ff.str)).join(""),
        icon: tf.icon,
        colour: tf.mainRGB
      }
    }
    class fe extends df {
      constructor(ff) {
        let tf = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "en-GB";
        super(ff, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {}, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {}), this.locale = tf, this.signatures = null, this.snapshot = {
          enabled: !1,
          open: !1,
          entries: [],
          total: 0,
          rankTotal: 0
        }
      }
      Fs(ff) {
        this.signatures = ff.autographSignatures, ff.autographOpen ? this.show() : this.emit()
      }
      setTranslator(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.locale;
        this.locale = tf, this.emit()
      }
      dispose() {
        this.signatures = null, super.dispose()
      }
      isEnabled() {
        return null !== this.signatures
      }
      buildSnapshot() {
        var ff;
        const tf = null !== (ff = this.signatures) && void 0 !== ff ? ff : [],
          If = new Intl.DateTimeFormat(this.locale, {
            dateStyle: "medium"
          }),
          bf = [...tf].sort(((ff, tf) => Number(null !== tf.autographRank) - Number(null !== ff.autographRank) || tf.autographSignedAtMs - ff.autographSignedAtMs)).map((ff => ({
            key: `${ff.autographSignedAtMs}|${ff.autographSignerName}`,
            name: (0, gb.c)(ff.autographSignerName, !pb.featureFlags.canSeeRealPlayerNames),
            rank: null === ff.autographRank ? null : Hb(ff.autographRank),
            signedOn: If.format(ff.autographSignedAtMs)
          })));
        return {
          enabled: this.isEnabled(),
          open: this.open,
          entries: bf,
          total: bf.length,
          rankTotal: bf.filter((ff => null !== ff.rank)).length
        }
      }
    }
    const te = "skyblockHudView",
      Ie = () => {},
      be = {
        getItem: () => null,
        setItem: Ie,
        removeItem: Ie
      };
    class ee {
      constructor(ff) {
        let {
          translate: tf,
          translateWithIcons: If,
          setMenuOpen: bf = Ie,
          dismissMenu: ef = () => {
            bf(!1)
          },
          publishSkills: Lf = Ie,
          publishQuests: nf = Ie,
          publishQuestNotification: Ef = Ie,
          publishDungeons: af = Ie,
          publishCollections: df = Ie,
          publishMap: sf = Ie,
          publishHud: zf = Ie,
          publishPortalTransit: uf = Ie,
          publishDailyReward: Xf = Ie,
          publishMailbox: of = Ie,
          publishQuestGraph: Cf = Ie,
          publishForge: wf = Ie,
          publishSmuggler: Uf = Ie,
          publishKeepersChair: Jf = Ie,
          publishReachLog: rf = Ie,
          publishLampLight: Tf = Ie,
          publishMagmaward: kf = Ie,
          publishGlowtide: Kf = Ie,
          publishGlowMeter: lf = Ie,
          publishHushWait: Bf = Ie,
          publishPassage: Qf = Ie,
          publishTideCharts: Yf = Ie,
          publishRegulars: Af = Ie,
          publishHiddenWaters: Sf = Ie,
          publishDialogue: Vf = Ie,
          publishAutographs: jf = Ie,
          isLoadingScreenUp: Rf = () => !1,
          onDailyRewardCoinLanded: Pf = Ie,
          onDailyRewardStarted: yf = Ie,
          onDailyRewardFinished: mf = Ie,
          onDailyRewardItemLanded: hf = Ie,
          onMailboxStarted: vf = Ie,
          journeyStorage: Nf = be,
          requestTracking: Gf = Ie,
          requestTravel: Zf = Ie,
          requestDungeonEnter: xf = Ie,
          requestQuestJump: Mf = Ie,
          requestQuestArrive: Wf = Ie,
          requestForge: qf = Ie,
          requestSmuggle: gf = Ie,
          requestKeepersChairAim: pf = Ie,
          requestReachLogOpen: Ff = Ie,
          requestLampLight: Hf = Ie,
          requestDialogue: ft = Ie
        } = ff;
        this.navigation = void 0, this.map = void 0, this.compass = new Of, this.skills = void 0, this.quests = void 0, this.dungeons = void 0, this.collections = void 0, this.questGraph = void 0, this.forge = void 0, this.smuggler = void 0, this.keepersChair = void 0, this.reachLog = void 0, this.lampLight = void 0, this.passage = void 0, this.tideCharts = void 0, this.regulars = void 0, this.hiddenWaters = void 0, this.autographs = void 0, this.portalTransit = void 0, this.dailyReward = void 0, this.mailbox = void 0, this.magmaward = void 0, this.glowtide = void 0, this.glowMeter = void 0, this.hushWait = void 0, this.dialogue = void 0, this.panels = void 0, this.setMenuOpen = void 0, this.hudSnapshot = null, this.openingPanel = null, this.publishHud = void 0, this.resolveItemName = ff => ff, this.close = () => {
          for (const ff of this.panels) ff.close()
        }, this.setMenuOpen = bf, this.publishHud = zf, this.portalTransit = new KI(uf, Nf), this.magmaward = new Ob(kf), this.glowtide = new Kb(Kf), this.glowMeter = new Bb(lf), this.hushWait = new Yb(Bf), this.dailyReward = new QI(Xf, (() => Rf() || null !== this.portalTransit.getSnapshot() || null !== this.quests.getNotificationSnapshot() || null !== this.mailbox.getSnapshot()), (ff => {
          this.quests.setNotificationsHeld(ff)
        }), (() => {
          null !== this.hudSnapshot && this.publishHud(this.getHudSnapshot())
        }), Pf, yf, mf, hf);
        const tt = ff => {
          this.panels.some((ff => ff.isOpen())) || (ff ? ef() : this.setMenuOpen(!1))
        };
        this.skills = new Mt(Lf, Date.now, (() => {
          this.beforePanelOpen(this.skills)
        }), tf, void 0, void 0, tt), this.quests = new Ft(nf, Gf, tf, (() => {
          this.beforePanelOpen(this.quests)
        }), void 0, void 0, tt, Ef), this.dungeons = new tI(af, tf, (() => {
          this.beforePanelOpen(this.dungeons)
        }), void 0, tt, xf), this.collections = new TI(df, tf, (() => {
          this.beforePanelOpen(this.collections)
        }), tt), this.map = new Df(sf, Zf, tf, (() => {
          this.beforePanelOpen(this.map)
        }), tt), this.questGraph = new mI(Cf, tf, (() => {
          this.beforePanelOpen(this.questGraph)
        }), tt, Mf, Wf, Nf), this.forge = new bb(wf, tf, (() => {
          this.beforePanelOpen(this.forge)
        }), tt, qf), this.smuggler = new nb(Uf, tf, (() => {
          this.beforePanelOpen(this.smuggler)
        }), tt, gf), this.lampLight = new rb(Tf, tf, Hf), this.keepersChair = new zb(Jf, tf, (() => {
          this.beforePanelOpen(this.keepersChair)
        }), (ff => {
          this.lampLight.onChairClosed(), tt(ff)
        }), pf), this.reachLog = new Ub(rf, tf, (() => {
          this.beforePanelOpen(this.reachLog)
        }), tt, Ff), this.passage = new sb(Qf, tf, (() => {
          this.beforePanelOpen(this.passage)
        }), tt), this.tideCharts = new mb(Yf, tf, (() => {
          this.beforePanelOpen(this.tideCharts)
        }), tt), this.regulars = new Zb(Af, tf, (() => {
          this.beforePanelOpen(this.regulars)
        }), (ff => {
          this.regulars.takeReturnToReachLog() && !ff && null === this.openingPanel && this.reachLog.isOpen() && this.reachLog.close(), tt(ff)
        })), this.hiddenWaters = new ib(Sf), this.dialogue = new Wb(Vf, tf, (() => {
          this.beforePanelOpen(this.dialogue)
        }), tt, ft), this.autographs = new fe(jf, (() => {
          this.beforePanelOpen(this.autographs)
        }), tt), this.mailbox = new VI(of, (() => Rf() || null !== this.portalTransit.getSnapshot() || null !== this.dailyReward.getSnapshot()), vf), this.quests.translateWithIcons = null !== If && void 0 !== If ? If : null, this.skills.onLevelUp = ff => {
          this.quests.notify(ff)
        }, this.panels = [this.map, this.skills, this.quests, this.dungeons, this.collections, this.questGraph, this.forge, this.smuggler, this.keepersChair, this.reachLog, this.passage, this.tideCharts, this.regulars, this.dialogue, this.autographs], this.navigation = new xt(this.map, this.quests, this.compass, tf)
      }
      getHudSnapshot() {
        const ff = this.hudSnapshot,
          tf = this.dailyReward.getHeldCoins();
        return null === ff || tf <= 0 || !("hudPurseCoins" in ff) ? ff : {
          ...ff,
          hudPurseCoins: Math.max(0, ff.hudPurseCoins - tf)
        }
      }
      receiveHud(ff) {
        this.hudSnapshot = ff, this.publishHud(this.getHudSnapshot())
      }
      beforePanelOpen(ff) {
        this.setMenuOpen(!0);
        const tf = ff === this.regulars && this.regulars.isOverReachLog();
        this.openingPanel = ff;
        for (const If of this.panels) If === ff || tf && If === this.reachLog || If.close();
        this.openingPanel = null
      }
      setTranslator(ff, tf, If) {
        let bf = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : tf => this.resolveItemName(tf, ff);
        this.quests.translateWithIcons = null !== If && void 0 !== If ? If : null, this.navigation.setTranslator(ff, tf), this.lampLight.setTranslator(ff, tf), this.mailbox.setItemName(bf);
        for (const ef of this.panels) ef.setTranslator(ff, tf, bf)
      }
      dispose() {
        this.navigation.dispose(), this.compass.dispose(), this.portalTransit.dispose(), this.dailyReward.dispose(), this.mailbox.dispose(), this.magmaward.dispose(), this.glowtide.dispose(), this.glowMeter.dispose(), this.hushWait.dispose(), this.lampLight.dispose();
        for (const ff of this.panels) ff.dispose()
      }
    }
    var Le = If(1293),
      ne = If.n(Le),
      Ee = If(22),
      ae = If(40495),
      de = If(5711),
      ce = If(2535),
      se = If(2373),
      De = If(37455),
      ze = If(1379),
      ue = If(1761),
      Xe = If(1474);

    function oe(ff) {
      let {
        controller: tf,
        minimap: If,
        children: bf
      } = ff;
      const ef = (0, ue.f)(te, tf.getHudSnapshot()),
        [Lf, nf] = (0, Kf.useState)(tf.skills.getSnapshot().overallLevel);
      (0, ue.e)(it, (ff => {
        nf(ff.overallLevel)
      }));
      const Ef = (0, Kf.useRef)(null);
      (0, ue.e)(BI, (ff => {
        ! function(ff, tf) {
          if (null === ff || "function" !== typeof ff.animate) return;
          const If = tf ? 1.35 : 1.15;
          ff.animate([{
            transform: "scale(1)"
          }, {
            transform: `scale(${If})`
          }, {
            transform: "scale(1)"
          }], {
            duration: tf ? 320 : 160,
            easing: "ease-out"
          }), ff.classList.toggle("Receiving", !tf), tf && (ff.classList.remove("Shine"), ff.offsetWidth, ff.classList.add("Shine"))
        }(Ef.current, ff)
      }));
      const {
        t: af
      } = (0, ze.B)(), {
        isTouchScreen: df
      } = (0, Ee.m)(["isTouchScreen"]), [sf, Df] = (0, Kf.useState)(null);
      return (0, de.p)(sf, ".SkyblockRightHud"), null !== ef || If ? (0, Xe.jsx)(ae.i, {
        placement: "topRight",
        children: (0, Xe.jsxs)("div", {
          className: ne()("SkyblockRightHud", {
            TouchScreen: df
          }),
          children: [If, null !== ef && (0, Xe.jsxs)("div", {
            ref: Df,
            className: "SkyblockRightHudCard",
            children: ["hudHelpText" in ef ? (0, Xe.jsx)("div", {
              className: "SkyblockHudHelp",
              children: ef.hudHelpText
            }) : (0, Xe.jsxs)(Xe.Fragment, {
              children: [(0, Xe.jsxs)("div", {
                className: "SkyblockHudStatus",
                children: [(0, Xe.jsxs)("span", {
                  className: "SkyblockHudIdentity",
                  children: [(0, Xe.jsx)("strong", {
                    style: {
                      color: zf.z.cyanUiText
                    },
                    children: af(ef.hudZoneNameKey)
                  }), null !== Lf && (0, Xe.jsx)("span", {
                    style: {
                      color: zf.z.goldUiText
                    },
                    children: af("skyblockGame:level", {
                      level: (0, De.f)(Lf)
                    })
                  })]
                }), (0, Xe.jsxs)("span", {
                  className: "SkyblockHudCoins",
                  ref: Ef,
                  children: [(0, Xe.jsx)("span", {
                    "aria-hidden": "true",
                    children: (0, Xe.jsx)(ce.c, {
                      itemName: "Gold Coin",
                      amount: 0
                    })
                  }), (0, De.f)(ef.hudPurseCoins)]
                })]
              }), ef.hudClockText.length > 0 && (0, Xe.jsx)("div", {
                className: "SkyblockHudClock",
                children: (0, Xe.jsx)(se.d, {
                  text: ef.hudClockText
                })
              })]
            }), bf, "hudZoneNameKey" in ef && (0, Xe.jsx)("div", {
              className: "SkyblockHudAddress",
              children: "www.bloxd.io"
            })]
          })]
        })
      }) : null
    }
    var Ce = If(64570);

    function we(ff) {
      let {
        controller: tf
      } = ff;
      const {
        t: If
      } = (0, ze.B)();
      return (0, Xe.jsx)("div", {
        className: "SkyblockMapPlayer",
        ref: tf.display.mountPlayer,
        title: If("skyblockGame:mapYouAreHere"),
        children: (0, Xe.jsx)(Ce.d, {
          icon: "player"
        })
      })
    }
    const Ue = If(64750),
      Je = Object.fromEntries(Ue.keys().map((ff => [ff.replace(/^\.\/(.*)\.png$/, "$1"), Ue(ff)])));

    function re(ff, tf) {
      var If;
      return null !== (If = Je[ff]) && void 0 !== If ? If : Je[tf]
    }

    function Te(ff) {
      let {
        imageKey: tf,
        fallbackImageKey: If,
        geometryKey: bf,
        alt: ef,
        className: Lf
      } = ff;
      const [nf, Ef] = (0, Kf.useState)((() => function(ff, tf) {
        return [{
          id: 0,
          imageKey: ff,
          geometryKey: tf,
          phase: "shown"
        }]
      }(tf, bf))), af = function(ff, tf, If) {
        const bf = ff[ff.length - 1];
        if (bf.imageKey === tf && bf.geometryKey === If) return ff;
        const ef = {
          id: bf.id + 1,
          imageKey: tf,
          geometryKey: If,
          phase: "entering"
        };
        return bf.geometryKey === If ? [{
          ...bf,
          phase: "leaving"
        }, ef] : [ef]
      }(nf, tf, bf);
      return af !== nf && Ef(af), (0, Xe.jsx)(Xe.Fragment, {
        children: af.map((ff => (0, Xe.jsx)("img", {
          className: ne()("SkyblockMapTerrainImage", Lf, {
            Entering: "entering" === ff.phase,
            Leaving: "leaving" === ff.phase
          }),
          src: re(ff.imageKey, If),
          alt: "leaving" === ff.phase ? "" : ef,
          onAnimationEnd: () => {
            Ef((tf => function(ff, tf) {
              return ff.flatMap((ff => ff.id !== tf ? [ff] : "leaving" === ff.phase ? [] : [{
                ...ff,
                phase: "shown"
              }]))
            }(tf, ff.id)))
          }
        }, ff.id)))
      })
    }
    var Oe = If(6271),
      ke = If(1768);

    function Ke(ff) {
      if ("Tab" !== ff.key) return;
      const tf = Array.from(ff.currentTarget.querySelectorAll('[role="button"][tabindex="0"], button:not(:disabled)')),
        If = tf.indexOf(document.activeElement);
      var bf;
      if (ff.shiftKey && If <= 0) ff.preventDefault(), null === (bf = tf.at(-1)) || void 0 === bf || bf.focus();
      else if (!ff.shiftKey && (-1 === If || If === tf.length - 1)) {
        var ef;
        ff.preventDefault(), null === (ef = tf[0]) || void 0 === ef || ef.focus()
      }
    }

    function le() {
      const ff = (0, Kf.useRef)(null);
      return (0, Kf.useCallback)((tf => {
        var If;
        tf ? (ff.current = document.activeElement, tf.focus()) : null === (If = ff.current) || void 0 === If || If.focus()
      }), [])
    }

    function Be(ff) {
      let {
        percent: tf,
        label: If,
        levelUpToken: bf,
        colour: ef
      } = ff;
      return (0, Xe.jsxs)("div", {
        className: "SkillProgressBar",
        role: "progressbar",
        "aria-label": If,
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": tf,
        "aria-valuetext": If,
        children: [(0, Xe.jsx)("div", {
          className: "SkillProgressBarFill",
          style: {
            transform: `scaleX(${tf/100})`
          }
        }), null !== bf && void 0 !== bf && (0, Xe.jsx)("div", {
          className: "SkillProgressBarLevelUp",
          style: {
            "--skill-colour": ef
          }
        }, bf)]
      })
    }

    function Qe(ff) {
      let {
        mount: tf
      } = ff;
      return (0, Xe.jsx)("div", {
        className: "SkyblockSearchArea",
        ref: tf,
        hidden: !0,
        children: (0, Xe.jsxs)("svg", {
          viewBox: "0 0 100 100",
          preserveAspectRatio: "none",
          children: [(0, Xe.jsx)("path", {
            className: "SkyblockSearchAreaShadow"
          }), (0, Xe.jsx)("path", {
            className: "SkyblockSearchAreaDashes"
          })]
        })
      })
    }

    function Ye(ff, tf, If, bf) {
      (0, Kf.useLayoutEffect)((() => {
        const ef = ff.current;
        if (!If || null === tf || void 0 === tf || !tf.local || !ef) return;
        const Lf = Array.from(ef.querySelectorAll(".SkyblockMapNode")),
          nf = [...tf.points, ...tf.portals],
          Ef = () => {
            const ff = ef.clientWidth,
              If = ef.clientHeight,
              Ef = Lf.map(((ef, Lf) => {
                const Ef = nf[Lf];
                return {
                  id: Ef.id,
                  portal: Lf >= tf.points.length,
                  x: Ef.position[0] * ff / 100,
                  y: Ef.position[1] * If / 100,
                  width: ef.offsetWidth / bf,
                  height: ef.offsetHeight / bf
                }
              })),
              af = new Map(nf.map(((ff, tf) => [ff.id, Lf[tf]])));
            for (const tf of function(ff, tf, If) {
                const bf = [],
                  ef = [...ff].sort(((ff, tf) => Number(tf.portal) - Number(ff.portal) || ff.id.localeCompare(tf.id)));
                for (const Lf of ef) {
                  const ff = ff => Math.max(Lf.width / 2, Math.min(tf - Lf.width / 2, ff)),
                    ef = ff => Math.max(Lf.height / 2, Math.min(If - Lf.height / 2, ff)),
                    nf = [ff(Lf.x)],
                    Ef = [ef(Lf.y)];
                  for (const tf of bf) nf.push(ff(tf.x - (tf.width + Lf.width) / 2 - 4), ff(tf.x + (tf.width + Lf.width) / 2 + 4)), Ef.push(ef(tf.y - (tf.height + Lf.height) / 2 - 4), ef(tf.y + (tf.height + Lf.height) / 2 + 4));
                  let af = {
                      ...Lf,
                      x: nf[0],
                      y: Ef[0]
                    },
                    df = 1 / 0,
                    sf = 1 / 0;
                  for (const tf of new Set(nf))
                    for (const ff of new Set(Ef)) {
                      let If = 0;
                      for (const nf of bf) If += Math.max(0, (Lf.width + nf.width) / 2 + 4 - Math.abs(tf - nf.x)) * Math.max(0, (Lf.height + nf.height) / 2 + 4 - Math.abs(ff - nf.y));
                      const ef = (tf - Lf.x) ** 2 + (ff - Lf.y) ** 2;
                      (If < df || If === df && ef < sf) && (af = {
                        ...Lf,
                        x: tf,
                        y: ff
                      }, df = If, sf = ef)
                    }
                  bf.push(af)
                }
                return bf
              }(Ef, ff, If)) {
              const ff = af.get(tf.id);
              ff.style.left = `${tf.x}px`, ff.style.top = `${tf.y}px`
            }
          };
        Ef();
        const af = new ResizeObserver(Ef);
        af.observe(ef);
        for (const ff of Lf) af.observe(ff);
        return () => {
          af.disconnect()
        }
      }), [ff, tf, If, bf])
    }
    var Ae = If(64562),
      Se = If(64547);

    function Ve(ff) {
      var tf, If, bf, ef;
      let {
        controller: Lf,
        navigation: nf
      } = ff;
      const Ef = (0, ue.f)(sf, Lf.getSnapshot()),
        {
          t: af
        } = (0, ze.B)(),
        df = le(),
        Df = Ef.presentation,
        zf = (0, Kf.useRef)(null),
        uf = (0, Kf.useRef)(null),
        Xf = Boolean(Ef.open && (null === Df || void 0 === Df ? void 0 : Df.local) && Df.background),
        of = (0, Ae.b)(zf, Xf, `${Ef.open}|${Ef.tab}|${null===Df||void 0===Df||null===(tf=Df.background)||void 0===tf?void 0:tf.geometryKey}`, null !== (If = null === Df || void 0 === Df || null === (bf = Df.background) || void 0 === bf ? void 0 : bf.ratio) && void 0 !== If ? If : 2);
      if (Ye(uf, Df, Ef.open, of.view.zoom), !Df || !Ef.open) return null;
      const Cf = Df.local ? Df.background : null,
        wf = {
          "--map-ratio": String(null !== (ef = null === Cf || void 0 === Cf ? void 0 : Cf.ratio) && void 0 !== ef ? ef : 2),
          backgroundColor: null === Cf || void 0 === Cf ? void 0 : Cf.colour
        },
        Uf = {
          "--map-zoom": String(of.view.zoom),
          transform: `translate(${100*of.view.x}%, ${100*of.view.y}%) scale(${of.view.zoom})`
        };
      return (0, Xe.jsx)(Oe.e, {
        show: Ef.open,
        close: Lf.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, Xe.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockMapPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockMapTitle",
          tabIndex: -1,
          ref: df,
          onKeyDown: Ke,
          children: [(0, Xe.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, Xe.jsxs)("div", {
              className: "SkyblockMapTitle",
              children: [(0, Xe.jsx)("h2", {
                id: "skyblockMapTitle",
                children: af("skyblockGame:map")
              }), Df.minimap && (0, Xe.jsx)("p", {
                children: Df.minimap.caption
              })]
            }), (0, Xe.jsx)("div", {
              className: "SkyblockMapTabs",
              "data-pad-tabs": "1",
              children: ["local", "world"].map((ff => (0, Xe.jsx)("button", {
                type: "button",
                "data-pad-tab": !0,
                "data-pad-selected": ff === Ef.tab ? "true" : void 0,
                className: ne()({
                  Selected: ff === Ef.tab
                }),
                "aria-pressed": ff === Ef.tab,
                onClick: () => {
                  Lf.selectTab(ff)
                },
                children: af("local" === ff ? "skyblockGame:mapLocal" : "skyblockGame:mapWorld")
              }, ff)))
            }), (0, Xe.jsx)(ke.o, {
              padIgnore: !0,
              onClick: Lf.dismiss
            })]
          }), (0, Xe.jsx)("div", {
            className: "SkyblockMapBody",
            children: (0, Xe.jsxs)("div", {
              ref: zf,
              className: ne()("SkyblockMapCanvas", {
                Local: Df.local,
                Overview: !Df.local,
                Zoomed: of.view.zoom > 1
              }),
              style: wf,
              children: [(0, Xe.jsx)("div", {
                className: "SkyblockMapZoomLayer",
                style: Xf ? Uf : void 0,
                children: (0, Xe.jsxs)("div", {
                  className: "SkyblockMapArea",
                  ref: uf,
                  children: [Cf && (0, Xe.jsx)(Te, {
                    className: "SkyblockMapTerrain",
                    imageKey: Cf.imageKey,
                    fallbackImageKey: Cf.fallbackImageKey,
                    geometryKey: Cf.geometryKey,
                    alt: Cf.label
                  }), Df.local && (0, Xe.jsx)(Qe, {
                    mount: nf.display.mountMapSearchArea
                  }), !Df.local && (0, Xe.jsx)("svg", {
                    className: "SkyblockMapConnections",
                    viewBox: "0 0 100 100",
                    preserveAspectRatio: "none",
                    "aria-hidden": "true",
                    children: Df.connections.map((ff => (0, Xe.jsx)("line", {
                      className: ne()({
                        Explored: ff.explored
                      }),
                      x1: ff.start[0],
                      y1: ff.start[1],
                      x2: ff.end[0],
                      y2: ff.end[1]
                    }, ff.id)))
                  }), Df.points.map((ff => {
                    const tf = !Df.local && ff.thumbnail ? Je[ff.thumbnail] : void 0;
                    return (0, Xe.jsxs)("div", {
                      className: ne()("SkyblockMapNode", {
                        Current: ff.current
                      }),
                      style: {
                        left: `${ff.position[0]}%`,
                        top: `${ff.position[1]}%`
                      },
                      children: [(0, Xe.jsxs)(ke.i, {
                        className: ne()("SkyblockMapPin", {
                          Unknown: !ff.visited,
                          Current: ff.current
                        }),
                        disabled: Ef.pending,
                        onClick: () => {
                          Lf.travel(ff.travelKind, ff.travelId)
                        },
                        children: [tf && (0, Xe.jsx)("img", {
                          className: "SkyblockMapZoneThumbnail",
                          src: tf,
                          alt: ""
                        }), !tf && (0, Xe.jsx)("span", {
                          className: "SkyblockMapPinSymbol",
                          "aria-hidden": "true",
                          children: (0, Xe.jsx)(Ce.d, {
                            icon: ff.icon
                          })
                        }), (0, Xe.jsx)("span", {
                          className: "SkyblockMapPinName",
                          children: ff.name
                        })]
                      }), ff.current && (0, Xe.jsx)("span", {
                        className: ne()("SkyblockMapHereBadge", {
                          Above: ff.position[1] > 50
                        }),
                        children: af("skyblockGame:mapYouAreHere")
                      })]
                    }, ff.id)
                  })), Df.portals.map((ff => (0, Xe.jsx)("div", {
                    className: "SkyblockMapNode",
                    style: {
                      left: `clamp(3rem, ${ff.position[0]}%, calc(100% - 3rem))`,
                      top: `clamp(2rem, ${ff.position[1]}%, calc(100% - 2rem))`
                    },
                    children: (0, Xe.jsxs)(ke.i, {
                      className: "SkyblockMapPin",
                      disabled: Ef.pending,
                      onClick: () => {
                        Lf.travel(ff.travelKind, ff.travelId)
                      },
                      children: [(0, Xe.jsx)("span", {
                        className: "SkyblockMapPinSymbol",
                        style: {
                          color: ff.colour
                        },
                        "aria-hidden": "true",
                        children: (0, Xe.jsx)(Ce.d, {
                          icon: ff.icon
                        })
                      }), (0, Xe.jsx)("span", {
                        className: "SkyblockMapPinName",
                        children: ff.name
                      })]
                    })
                  }, ff.id))), Df.local && (0, Xe.jsx)(we, {
                    controller: nf
                  })]
                })
              }), Xf && (0, Xe.jsx)(Se.d, {
                zoom: of,
                zoomInLabel: af("skyblockGame:mapZoomIn"),
                zoomOutLabel: af("skyblockGame:mapZoomOut")
              }), (0, Xe.jsx)("div", {
                className: "SkyblockMapFeedback",
                role: "status",
                "aria-live": "polite",
                children: Ef.feedback
              })]
            })
          }), (0, Xe.jsxs)("footer", {
            className: "SkyblockMapFooter",
            children: [Df.progress && (0, Xe.jsxs)("div", {
              className: "SkyblockMapProgress",
              children: [(0, Xe.jsx)("span", {
                children: Df.progress
              }), (0, Xe.jsx)(Be, {
                percent: Df.percent,
                label: Df.progress
              })]
            }), Df.noLandmarks && (0, Xe.jsx)("span", {
              children: af("skyblockGame:mapNoLandmarks")
            }), Df.canTravel && (0, Xe.jsx)("span", {
              className: "SkyblockMapHint",
              children: af("skyblockGame:mapTravelHint")
            })]
          })]
        })
      })
    }

    function je(ff) {
      let {
        view: tf,
        controller: If,
        navigation: bf
      } = ff;
      const {
        t: ef
      } = (0, ze.B)(), {
        isTouchScreen: Lf
      } = (0, Ee.m)(["isTouchScreen"]);
      return (0, Xe.jsxs)("aside", {
        className: "SkyblockMinimap",
        "aria-label": ef("skyblockGame:mapLocal"),
        children: [Lf && (0, Xe.jsx)(ke.i, {
          className: "SkyblockMinimapOpen",
          onClick: If.showLocal,
          children: ef("skyblockGame:map")
        }), (0, Xe.jsxs)("div", {
          className: "SkyblockMinimapFrame",
          style: {
            backgroundColor: tf.colour
          },
          children: [(0, Xe.jsxs)("div", {
            className: "SkyblockMinimapTerrain",
            ref: bf.display.mountTerrain,
            style: {
              width: tf.width,
              height: tf.height
            },
            children: [(0, Xe.jsx)(Te, {
              imageKey: tf.imageKey,
              fallbackImageKey: tf.fallbackImageKey,
              geometryKey: tf.geometryKey,
              alt: tf.label
            }), (0, Xe.jsx)(Qe, {
              mount: bf.display.mountMinimapSearchArea
            }), tf.markers.map((ff => (0, Xe.jsx)("span", {
              className: "SkyblockMinimapLandmark",
              style: {
                left: `${ff.position[0]}%`,
                top: `${ff.position[1]}%`,
                color: ff.colour
              },
              title: ff.name,
              children: (0, Xe.jsx)(Ce.d, {
                icon: ff.icon
              })
            }, ff.id)))]
          }), (0, Xe.jsx)("div", {
            className: "SkyblockMinimapPlayer",
            title: ef("skyblockGame:mapYouAreHere"),
            children: (0, Xe.jsx)(Ce.d, {
              icon: "player"
            })
          })]
        }), (0, Xe.jsx)("div", {
          className: "SkyblockMinimapCaption",
          children: tf.caption
        })]
      })
    }

    function Re(ff) {
      let {
        controller: tf
      } = ff;
      return (0, Xe.jsxs)("div", {
        className: "SkyblockCompass",
        ref: tf.display.mountCompass,
        children: [(0, Xe.jsx)("span", {
          className: "SkyblockCompassArrow",
          "aria-hidden": "true",
          children: "\u25bc"
        }), (0, Xe.jsx)("div", {
          className: "SkyblockCompassTrack",
          "aria-hidden": "true"
        }), (0, Xe.jsx)("div", {
          className: "SkyblockCompassLabel"
        })]
      })
    }

    function Pe(ff) {
      let {
        controller: tf,
        surface: If
      } = ff;
      const {
        t: bf
      } = (0, ze.B)(), ef = (0, ue.f)(it, tf.getSnapshot()), Lf = le();
      return ef.enabled ? (0, Xe.jsxs)(Xe.Fragment, {
        children: ["hud" === If && (0, Xe.jsx)(ae.i, {
          placement: "statBars",
          children: ef.hud && (0, Xe.jsxs)("div", {
            className: "SkyblockSkillsHudCompact",
            style: {
              "--skill-colour": ef.hud.colour
            },
            children: [(0, Xe.jsx)(Be, {
              percent: ef.hud.skill.percent,
              label: ef.hud.skill.xp,
              levelUpToken: ef.hud.levelUpToken,
              colour: ef.hud.colour
            }), (0, Xe.jsxs)("div", {
              className: "SkyblockSkillsHudCompactText SmallTextBold",
              children: [(0, Xe.jsxs)("span", {
                children: [ef.hud.skill.label, " \xb7 ", ef.hud.skill.level]
              }), (0, Xe.jsx)("span", {
                children: ef.hud.gain
              })]
            })]
          })
        }), "hud" === If && (0, Xe.jsx)(ae.i, {
          children: ef.hud && (0, Xe.jsxs)("div", {
            className: "SkyblockSkillsHud",
            children: [(0, Xe.jsxs)("div", {
              className: "SkyblockSkillsHudHeading",
              children: [(0, Xe.jsx)("strong", {
                children: ef.hud.skill.label
              }), (0, Xe.jsx)("span", {
                children: ef.hud.gain
              })]
            }), (0, Xe.jsx)(Be, {
              percent: ef.hud.skill.percent,
              label: ef.hud.skill.xp,
              levelUpToken: ef.hud.levelUpToken,
              colour: ef.hud.colour
            }), (0, Xe.jsxs)("div", {
              className: "SkyblockSkillsHudProgress",
              children: [(0, Xe.jsx)("span", {
                children: ef.hud.skill.level
              }), (0, Xe.jsx)("span", {
                children: ef.hud.skill.xp
              })]
            })]
          })
        }), "menu" === If && (0, Xe.jsx)(Oe.e, {
          show: ef.open,
          close: tf.dismiss,
          togglePointerLock: !1,
          className: "SkyblockSkillsOverlay",
          children: (0, Xe.jsxs)("section", {
            className: "SkyblockSkillsPanel",
            role: "dialog",
            "aria-modal": "true",
            "aria-labelledby": "skyblockSkillsTitle",
            tabIndex: -1,
            ref: Lf,
            onKeyDown: Ke,
            children: [(0, Xe.jsxs)("header", {
              className: "SkyblockSkillsHeader",
              children: [(0, Xe.jsxs)("div", {
                children: [(0, Xe.jsx)("h2", {
                  id: "skyblockSkillsTitle",
                  children: bf("skyblockGame:skills")
                }), (0, Xe.jsx)("p", {
                  children: bf("skyblockGame:skillsIntro")
                })]
              }), (0, Xe.jsx)(ke.o, {
                padIgnore: !0,
                onClick: tf.dismiss
              })]
            }), (0, Xe.jsxs)("div", {
              className: "SkyblockSkillsBody",
              children: [(0, Xe.jsx)("div", {
                className: "SkyblockSkillsList",
                "data-pad-select-on-focus": !0,
                children: ef.skills.map((ff => (0, Xe.jsxs)(ke.i, {
                  className: ne()("SkyblockSkillCard", {
                    Selected: ff.selected
                  }),
                  ariaPressed: ff.selected,
                  onClick: () => {
                    tf.select(ff.id)
                  },
                  children: [(0, Xe.jsx)("div", {
                    className: "SkyblockSkillIcon",
                    children: (0, Xe.jsx)(ce.c, {
                      itemName: ff.icon,
                      amount: 0
                    })
                  }), (0, Xe.jsxs)("div", {
                    className: "SkyblockSkillSummary",
                    children: [(0, Xe.jsxs)("div", {
                      className: "SkyblockSkillTitle",
                      children: [(0, Xe.jsx)("strong", {
                        children: ff.label
                      }), (0, Xe.jsx)("span", {
                        children: ff.level
                      })]
                    }), (0, Xe.jsx)(Be, {
                      percent: ff.percent,
                      label: `${ff.label}: ${ff.xp}`
                    }), (0, Xe.jsx)("span", {
                      className: "SkyblockSkillXp",
                      children: ff.xp
                    })]
                  })]
                }, ff.id)))
              }), ef.detail && (0, Xe.jsxs)("div", {
                className: "SkyblockSkillDetail",
                children: [(0, Xe.jsx)("div", {
                  className: "SkyblockSkillDetailIcon",
                  children: (0, Xe.jsx)(ce.c, {
                    itemName: ef.detail.icon,
                    amount: 0
                  })
                }), (0, Xe.jsx)("h3", {
                  children: ef.detail.label
                }), (0, Xe.jsx)("strong", {
                  className: "SkyblockSkillDetailLevel",
                  children: ef.detail.level
                }), (0, Xe.jsx)("p", {
                  children: ef.detail.description
                }), (0, Xe.jsxs)("div", {
                  className: "SkyblockSkillBenefit",
                  children: [(0, Xe.jsx)("strong", {
                    children: bf("skyblockGame:currentBenefit")
                  }), (0, Xe.jsx)("span", {
                    children: ef.detail.benefit
                  })]
                }), (0, Xe.jsx)(Be, {
                  percent: ef.detail.percent,
                  label: ef.detail.xp
                }), (0, Xe.jsx)("p", {
                  children: ef.detail.xp
                }), (0, Xe.jsx)("h4", {
                  children: bf("skyblockGame:earnXp")
                }), (0, Xe.jsx)("ul", {
                  children: ef.detail.sources.map((ff => (0, Xe.jsx)("li", {
                    children: ff
                  }, ff)))
                })]
              })]
            })]
          })
        })]
      }) : null
    }
    var ye = If(1651),
      me = If(7007),
      he = If(440);

    function ve(ff) {
      let {
        item: tf
      } = ff;
      return (0, Xe.jsx)("span", {
        className: "SkyblockQuestStepIcon",
        "aria-hidden": "true",
        children: (0, Xe.jsx)(ce.c, {
          itemName: tf,
          amount: 0
        })
      })
    }

    function Ne(ff) {
      let {
        name: tf,
        percent: If,
        progress: bf
      } = ff;
      return (0, Xe.jsxs)("span", {
        className: "SkyblockQuestStepBar",
        children: [(0, Xe.jsx)(Be, {
          percent: If,
          label: `${(0,he.yb)(tf)}: ${bf}`
        }), (0, Xe.jsx)("span", {
          className: "SkyblockQuestStepBarLabel",
          children: bf
        })]
      })
    }

    function Ge(ff) {
      let {
        subquests: tf,
        showDescriptions: If = !1
      } = ff;
      return (0, Xe.jsx)("ul", {
        className: "SkyblockQuestChecklist",
        children: tf.map((ff => {
          const tf = If && "completed" === ff.status,
            bf = (0, Xe.jsxs)("li", {
              className: ne()("SkyblockQuestStep", ff.status, {
                JustFinished: ff.justFinished,
                JustUnlocked: ff.justUnlocked
              }),
              tabIndex: tf ? 0 : void 0,
              children: [null !== ff.iconItem && (0, Xe.jsx)(ve, {
                item: ff.iconItem
              }), null === ff.iconItem && (0, Xe.jsx)("span", {
                className: "SkyblockQuestStepMark",
                "aria-hidden": "true",
                children: "completed" === ff.status ? "\u2713" : "skipped" === ff.status ? "\u2212" : "\u25cb"
              }), (0, Xe.jsxs)("span", {
                className: "SkyblockQuestStepBody",
                children: [(0, Xe.jsx)("strong", {
                  children: (0, Xe.jsx)(me.c, {
                    text: ff.name
                  })
                }), If && !tf && (0, Xe.jsx)("span", {
                  children: (0, Xe.jsx)(me.c, {
                    text: ff.description
                  })
                }), null !== ff.barPercent && (0, Xe.jsx)(Ne, {
                  name: ff.name,
                  percent: ff.barPercent,
                  progress: ff.progress
                }), null === ff.barPercent && !tf && (0, Xe.jsx)("span", {
                  className: "SkyblockQuestStepStatus",
                  children: ff.statusLabel
                })]
              })]
            }, ff.id);
          return tf ? (0, Xe.jsx)(ye.c, {
            delayShow: 200,
            tooltipInner: (0, Xe.jsxs)("div", {
              className: "SkyblockQuestStepTooltip",
              children: [(0, Xe.jsx)("span", {
                children: (0, Xe.jsx)(me.c, {
                  text: ff.description
                })
              }), (0, Xe.jsx)("strong", {
                children: ff.statusLabel
              })]
            }),
            children: bf
          }, ff.id) : bf
        }))
      })
    }

    function Ze(ff) {
      let {
        quest: tf,
        select: If
      } = ff;
      const {
        t: bf
      } = (0, ze.B)(), ef = tf.focusStep;
      return (0, Xe.jsxs)(ke.i, {
        className: ne()("SkyblockQuestCard", {
          Selected: tf.selected,
          Tracked: tf.tracked
        }),
        onClick: () => {
          If(tf.id)
        },
        children: [(0, Xe.jsxs)("div", {
          className: "SkyblockQuestCardTitle",
          children: [(0, Xe.jsx)("strong", {
            children: (0, Xe.jsx)(me.c, {
              text: tf.name
            })
          }), tf.tracked && (0, Xe.jsx)("span", {
            className: "SkyblockQuestTrackingBadge",
            children: bf("skyblockGame:currentQuest")
          })]
        }), ef && (0, Xe.jsxs)("div", {
          className: "SkyblockQuestCardStep",
          children: [null !== ef.iconItem && (0, Xe.jsx)(ve, {
            item: ef.iconItem
          }), (0, Xe.jsx)(Ne, {
            name: ef.name,
            percent: ef.barPercent,
            progress: ef.progress
          })]
        }), (0, Xe.jsx)("span", {
          className: "SkyblockQuestProgress",
          children: tf.progress
        })]
      })
    }

    function xe(ff) {
      let {
        controller: tf,
        surface: If
      } = ff;
      const bf = (0, ue.f)(gt, tf.getSnapshot()),
        {
          t: ef
        } = (0, ze.B)(),
        Lf = le();
      return bf.enabled ? (0, Xe.jsxs)(Xe.Fragment, {
        children: ["hud" === If && (0, Xe.jsx)(Xe.Fragment, {
          children: bf.tracked && (0, Xe.jsx)("div", {
            className: "SkyblockQuestTracker",
            style: qt,
            children: (0, Xe.jsxs)("div", {
              className: "SkyblockQuestTrackerBody",
              children: [bf.trackedStepPulse > 0 && (0, Xe.jsx)("span", {
                className: "SkyblockQuestTrackerPulse",
                "aria-hidden": "true"
              }, bf.trackedStepPulse), (0, Xe.jsx)("span", {
                className: "SkyblockQuestEyebrow",
                children: ef("skyblockGame:currentQuest")
              }), (0, Xe.jsxs)("span", {
                className: "SkyblockQuestTrackerTitle",
                children: [(0, Xe.jsx)("strong", {
                  children: (0, Xe.jsx)(me.c, {
                    text: bf.tracked.name
                  })
                }), null !== bf.tracked.clock && (0, Xe.jsx)("span", {
                  className: "SkyblockQuestClock",
                  children: bf.tracked.clock
                })]
              }), (0, Xe.jsx)(Ge, {
                subquests: bf.tracked.subquests
              })]
            })
          })
        }), "menu" === If && (0, Xe.jsx)(Oe.e, {
          show: bf.open,
          close: tf.dismiss,
          togglePointerLock: !1,
          className: "SkyblockSkillsOverlay",
          children: (0, Xe.jsxs)("section", {
            className: "SkyblockSkillsPanel SkyblockQuestsPanel",
            role: "dialog",
            "aria-modal": "true",
            "aria-labelledby": "skyblockQuestsTitle",
            tabIndex: -1,
            ref: Lf,
            onKeyDown: Ke,
            children: [(0, Xe.jsxs)("header", {
              className: "SkyblockSkillsHeader",
              children: [(0, Xe.jsx)("div", {
                children: (0, Xe.jsx)("h2", {
                  id: "skyblockQuestsTitle",
                  children: ef("skyblockGame:quests")
                })
              }), (0, Xe.jsx)(ke.o, {
                padIgnore: !0,
                onClick: tf.dismiss
              })]
            }), (0, Xe.jsxs)("div", {
              className: "SkyblockSkillsBody SkyblockQuestsBody",
              children: [(0, Xe.jsxs)("div", {
                className: "SkyblockQuestList",
                children: [(0, Xe.jsx)("h3", {
                  children: ef("skyblockGame:current")
                }), 0 === bf.active.length && (0, Xe.jsx)("p", {
                  className: "SkyblockQuestEmpty",
                  children: ef("skyblockGame:noActiveQuests")
                }), bf.active.map((ff => (0, Xe.jsx)(Ze, {
                  quest: ff,
                  select: tf.select
                }, ff.id))), (0, Xe.jsx)("h3", {
                  children: (0, Xe.jsxs)("button", {
                    type: "button",
                    className: ne()("SkyblockQuestSectionToggle", {
                      Expanded: bf.completedExpanded
                    }),
                    "aria-expanded": bf.completedExpanded,
                    onClick: tf.toggleCompleted,
                    children: [(0, Xe.jsx)("span", {
                      className: "SkyblockQuestSectionCaret",
                      "aria-hidden": "true"
                    }), ef("skyblockGame:completed"), (0, Xe.jsx)("span", {
                      className: "SkyblockQuestSectionCount",
                      children: bf.completed.length
                    })]
                  })
                }), bf.completedExpanded && 0 === bf.completed.length && (0, Xe.jsx)("p", {
                  className: "SkyblockQuestEmpty",
                  children: ef("skyblockGame:noCompletedQuests")
                }), bf.completedExpanded && bf.completed.map((ff => (0, Xe.jsx)(Ze, {
                  quest: ff,
                  select: tf.select
                }, ff.id)))]
              }), bf.detail && (0, Xe.jsxs)("div", {
                className: "SkyblockQuestDetail",
                children: [bf.detail.completed && (0, Xe.jsx)("span", {
                  className: "SkyblockQuestEyebrow",
                  children: ef("skyblockGame:completedQuest")
                }), (0, Xe.jsx)("h3", {
                  children: (0, Xe.jsx)(me.c, {
                    text: bf.detail.name
                  })
                }), (0, Xe.jsx)("p", {
                  className: "SkyblockQuestDescription",
                  children: (0, Xe.jsx)(me.c, {
                    text: bf.detail.description
                  })
                }), (0, Xe.jsxs)("p", {
                  className: "SkyblockQuestProgress",
                  children: [bf.detail.progress, null !== bf.detail.clock && (0, Xe.jsx)("span", {
                    className: "SkyblockQuestClock",
                    children: bf.detail.clock
                  })]
                }), (0, Xe.jsx)(Ge, {
                  subquests: bf.detail.subquests,
                  showDescriptions: !0
                }), bf.detail.tracked && (0, Xe.jsx)("p", {
                  className: "SkyblockQuestTrackingStatus",
                  children: bf.detail.trackLabel
                }), !bf.detail.completed && !bf.detail.tracked && (0, Xe.jsx)(ke.q, {
                  onClick: tf.trackSelected,
                  disabled: !bf.detail.canTrack,
                  children: bf.detail.trackLabel
                }), bf.detail.canViewDialogue && (0, Xe.jsx)(ke.i, {
                  className: "SkyblockQuestViewDialogue",
                  onClick: tf.viewDialogue,
                  children: ef("skyblockDialogue:viewDialogue")
                })]
              })]
            })]
          })
        })]
      }) : null
    }
    var ie = If(1686),
      Me = If(4465);

    function We(ff, tf, If, bf, ef) {
      const Lf = ff => "linear" === ef ? ff : {
          nn: ef,
          point: ff
        },
        nf = {};
      for (const [Ef, af] of bf)
        for (const [tf, If] of Object.entries(ff(Ef, af, Lf))) nf[tf] ??= {
          timeline: []
        }, nf[tf].timeline.push(If);
      return {
        HL: tf,
        loop: If,
        tn: nf
      }
    }
    const qe = .547,
      ge = .022,
      pe = {
        drop: -.03,
        torso: -.28,
        nod: -.4,
        arms: -2.85,
        spread: .18
      },
      Fe = {
        drop: .22,
        torso: .7,
        nod: -.25,
        legs: [-.35, .25],
        arms: -1.05,
        spread: .12
      };

    function He(ff, tf, If) {
      const {
        drop: bf = 0,
        shift: ef = 0,
        torso: Lf = 0,
        nod: nf = 0,
        tilt: Ef = 0,
        legs: af = [0, 0],
        arms: df = 0,
        spread: sf = 0
      } = tf, Df = qe * Math.cos(Lf) - ge * Math.sin(Lf), zf = qe * Math.sin(Lf) + ge * Math.cos(Lf), uf = If([0, -bf, ef]);
      return {
        LowerBody: {
          timeFraction: ff,
          position: uf,
          rotation: If([0, 0, 0])
        },
        UpperBody: {
          timeFraction: ff,
          position: uf,
          rotation: If([Lf, 0, Ef])
        },
        HeadMesh: {
          timeFraction: ff,
          position: If([0, Df - qe - bf, zf - ge + ef]),
          rotation: If([Lf + nf, 0, Ef])
        },
        LegLeftMesh: {
          timeFraction: ff,
          rotation: If([af[0], 0, 0])
        },
        LegRightMesh: {
          timeFraction: ff,
          rotation: If([af[1], 0, 0])
        },
        ArmLeftMesh: {
          timeFraction: ff,
          rotation: If([df, 0, sf])
        },
        ArmRightMesh: {
          timeFraction: ff,
          rotation: If([df, 0, -sf])
        }
      }
    }

    function fL(ff, tf, If) {
      return We(He, ff, tf, If, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "linear")
    }

    function tL(ff) {
      return "number" === typeof ff ? [ff, ff] : ff
    }

    function IL(ff, tf, If) {
      const {
        rise: bf = 0,
        shift: ef = 0,
        torso: Lf = 0,
        twist: nf = 0,
        tilt: Ef = 0,
        nod: af = 0,
        cock: df = 0,
        arms: sf = 0,
        spread: Df = 0
      } = tf, [zf, uf] = tL(sf), [Xf, of] = tL(Df);
      return {
        TorsoNode: {
          timeFraction: ff,
          position: If([0, bf, ef]),
          rotation: If([Lf, nf, Ef])
        },
        HeadMesh: {
          timeFraction: ff,
          rotation: If([af, 0, df])
        },
        ArmLeftMesh: {
          timeFraction: ff,
          rotation: If([zf, 0, Xf])
        },
        ArmRightMesh: {
          timeFraction: ff,
          rotation: If([uf, 0, -of])
        }
      }
    }
    const bL = [1.0625, -1, 0];

    function eL(ff) {
      return "number" === typeof ff ? [ff, ff] : ff
    }

    function LL(ff, tf, If) {
      const {
        drop: bf = 0,
        shift: ef = 0,
        torso: Lf = 0,
        tilt: nf = 0,
        nod: Ef = 0,
        cock: af = 0,
        legs: df = [0, 0],
        arms: sf = 0,
        spread: Df = 0
      } = tf, [zf, uf] = eL(sf), [Xf, of] = eL(Df), Cf = -Lf, wf = -nf, [Uf, Jf, rf] = function(ff, tf) {
        const [If, bf, ef] = [-bL[0], bL[1], -bL[2]], Lf = If * Math.cos(tf) - bf * Math.sin(tf), nf = If * Math.sin(tf) + bf * Math.cos(tf);
        return [Lf - If, -(nf * Math.cos(ff) - ef * Math.sin(ff) - bf), nf * Math.sin(ff) + ef * Math.cos(ff) - ef]
      }(Cf, wf), Tf = If([0, -bf, ef]);
      return {
        TorsoNode: {
          timeFraction: ff,
          position: If([Uf, Jf - bf, rf + ef]),
          rotation: If([Cf, 0, wf])
        },
        HeadMesh: {
          timeFraction: ff,
          rotation: If([-Ef, 0, -af])
        },
        ArmLeftMesh: {
          timeFraction: ff,
          rotation: If([-zf, 0, -Xf])
        },
        ArmRightMesh: {
          timeFraction: ff,
          rotation: If([-uf, 0, of])
        },
        LegLeftMesh: {
          timeFraction: ff,
          position: Tf,
          rotation: If([-df[0], 0, 0])
        },
        LegRightMesh: {
          timeFraction: ff,
          position: Tf,
          rotation: If([-df[1], 0, 0])
        }
      }
    }
    var nL = If(40228),
      EL = If(43356),
      aL = If(40223);

    function dL(ff, tf, If) {
      var bf, ef;
      const Lf = function() {
          let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
          return ff + ((arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0) - ff) * If
        },
        [nf, Ef] = null !== (bf = ff.legs) && void 0 !== bf ? bf : [0, 0],
        [af, df] = null !== (ef = tf.legs) && void 0 !== ef ? ef : [0, 0];
      return {
        drop: Lf(ff.drop, tf.drop),
        shift: Lf(ff.shift, tf.shift),
        torso: Lf(ff.torso, tf.torso),
        nod: Lf(ff.nod, tf.nod),
        tilt: Lf(ff.tilt, tf.tilt),
        legs: [Lf(nf, af), Lf(Ef, df)],
        arms: Lf(ff.arms, tf.arms),
        spread: Lf(ff.spread, tf.spread)
      }
    }
    const cL = {
        drop: .1,
        torso: .22,
        nod: -.32,
        legs: [-.2, .18],
        arms: -.75,
        spread: .32
      },
      sL = fL(4400, !0, [
        [0, cL],
        [.16, {
          ...cL,
          drop: .06,
          torso: .16,
          arms: -.85
        }],
        [.3, cL],
        [.44, {
          ...cL,
          drop: .06,
          torso: .16,
          arms: -.85
        }],
        [.56, dL(cL, pe, .7)],
        [.66, dL(cL, pe, .78)],
        [.74, dL(cL, Fe, .65)],
        [.86, {
          ...cL,
          drop: .14
        }],
        [1, cL]
      ], "catmull-rom-spline"),
      DL = {
        ...cL,
        drop: .14,
        torso: .3,
        spread: .4
      },
      zL = {
        rise: .15,
        torso: .15,
        nod: -.25,
        arms: -.6,
        spread: .35
      },
      uL = {
        drop: .06,
        torso: .18,
        nod: -.25,
        legs: [-.12, .1],
        arms: -.45,
        spread: .45
      },
      XL = {
        caveGolem: sL,
        magmaGolem: fL(3600, !0, [
          [0, DL],
          [.12, {
            ...DL,
            tilt: .08,
            drop: .11
          }],
          [.26, {
            ...DL,
            tilt: -.08
          }],
          [.4, {
            ...DL,
            tilt: .06,
            drop: .11
          }],
          [.52, dL(DL, pe, .9)],
          [.62, dL(DL, Fe, .8)],
          [.7, dL(DL, Fe, .45)],
          [.78, dL(DL, Fe, .85)],
          [.9, {
            ...DL,
            drop: .17
          }],
          [1, DL]
        ], "catmull-rom-spline"),
        frostWraith: function(ff, tf, If) {
          return We(IL, ff, tf, If, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "linear")
        }(4800, !0, [
          [0, zL],
          [.14, {
            ...zL,
            rise: .25,
            tilt: .06
          }],
          [.28, {
            ...zL,
            rise: .12,
            tilt: -.04
          }],
          [.42, {
            ...zL,
            rise: .24,
            tilt: .04
          }],
          [.54, {
            ...zL,
            rise: .22,
            twist: .2,
            arms: [-.3, -1.6],
            spread: [.4, .05]
          }],
          [.64, {
            ...zL,
            rise: .26,
            twist: .2,
            torso: .05,
            arms: [-.3, -1.9],
            spread: [.4, .05]
          }],
          [.72, {
            ...zL,
            rise: .1,
            twist: .22,
            torso: .35,
            nod: -.1,
            arms: [-.25, -1.1],
            spread: [.4, -.05]
          }],
          [.86, {
            ...zL,
            rise: .16,
            tilt: -.04
          }],
          [1, zL]
        ], "catmull-rom-spline"),
        tikiTerror: function(ff, tf, If) {
          return We(LL, ff, tf, If, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "linear")
        }(4400, !0, [
          [0, uL],
          [.16, {
            ...uL,
            drop: .02,
            torso: .12,
            arms: -.55,
            spread: .52
          }],
          [.3, uL],
          [.44, {
            ...uL,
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
            ...uL,
            drop: .1
          }],
          [1, uL]
        ], "catmull-rom-spline")
      },
      oL = {
        golem: "caveGolem",
        wraith: "frostWraith",
        tiki: "tikiTerror"
      },
      CL = {
        "Cave Golem": "caveGolem",
        "Magma Golem": "magmaGolem"
      },
      wL = Object.fromEntries(Object.entries(XL).map((ff => {
        let [tf, If] = ff;
        return [tf, (0, aL.c)((0, nL.e)(If), tf)]
      })));

    function UL(ff) {
      const tf = function(ff) {
        var tf;
        const If = (0, EL.b)(ff).poseRig;
        return null !== (tf = CL[ff]) && void 0 !== tf ? tf : void 0 === If ? null : oL[If]
      }(ff);
      return null === tf ? null : wL[tf]
    }

    function JL(ff) {
      return {
        "--difficulty-colour": ff
      }
    }
    const rL = (0, Kf.lazy)((() => (0, Me.b)(If.e(256).then((() => If(66667))), (ff => ff.MobPreview))));

    function TL(ff) {
      var tf, If, bf;
      let {
        picker: ef,
        controller: Lf
      } = ff;
      const {
        t: nf
      } = (0, ze.B)(), Ef = le(), {
        page: af
      } = ef;
      return (0, Xe.jsxs)("section", {
        className: "SkyblockSkillsPanel SkyblockBossPicker",
        role: "dialog",
        "aria-modal": "true",
        "aria-labelledby": "skyblockBossPickerTitle",
        tabIndex: -1,
        ref: Ef,
        onKeyDown: ff => {
          "ArrowLeft" === ff.key ? (ff.preventDefault(), ff.stopPropagation(), Lf.previous()) : "ArrowRight" === ff.key ? (ff.preventDefault(), ff.stopPropagation(), Lf.next()) : Ke(ff)
        },
        style: JL(af.colour),
        children: [(0, Xe.jsxs)("header", {
          className: "SkyblockSkillsHeader",
          children: [(0, Xe.jsx)("h2", {
            id: "skyblockBossPickerTitle",
            children: ef.dungeonName
          }), (0, Xe.jsx)(ke.o, {
            padIgnore: !0,
            onClick: Lf.dismiss
          })]
        }), (0, Xe.jsxs)("div", {
          className: "SkyblockBossPickerBody",
          children: [(0, Xe.jsxs)("div", {
            className: "SkyblockBossPickerStage",
            children: [(0, Xe.jsx)(ke.i, {
              className: "SkyblockBossPickerTurn Previous",
              disabled: !ef.canPrevious,
              onClick: Lf.previous,
              children: (0, Xe.jsx)("span", {
                className: "SkyblockBossPickerChevron",
                children: (0, Xe.jsx)(ie.b, {
                  name: "angle-up"
                })
              })
            }), (0, Xe.jsxs)("div", {
              className: ne()("SkyblockBossPickerBoss", {
                Locked: !af.unlocked
              }),
              children: [null !== af.bossMobType && (0, Xe.jsx)(Kf.Suspense, {
                fallback: (0, Xe.jsx)("div", {
                  className: "SkyblockBossPickerModel"
                }),
                children: (0, Xe.jsx)(rL, {
                  className: "SkyblockBossPickerModel",
                  mobType: af.bossMobType,
                  variation: af.bossMobVariation,
                  animation: null !== (tf = UL(af.bossMobType)) && void 0 !== tf ? tf : void 0
                })
              }), null === af.bossMobType && (0, Xe.jsx)("div", {
                className: "SkyblockBossPickerModel SkyblockBossPickerUnknown",
                "aria-hidden": "true",
                children: "?"
              })]
            }), (0, Xe.jsx)(ke.i, {
              className: "SkyblockBossPickerTurn Next",
              disabled: !ef.canNext,
              onClick: Lf.next,
              children: (0, Xe.jsx)("span", {
                className: "SkyblockBossPickerChevron",
                children: (0, Xe.jsx)(ie.b, {
                  name: "angle-up"
                })
              })
            })]
          }), (0, Xe.jsxs)("div", {
            className: "SkyblockBossPickerCaption",
            children: [(0, Xe.jsxs)("span", {
              className: "SkyblockBossPickerDifficulty",
              children: [af.beaten && (0, Xe.jsx)("span", {
                "aria-hidden": "true",
                children: "\u2713 "
              }), af.label]
            }), (0, Xe.jsx)("strong", {
              className: "SkyblockBossPickerName",
              children: null !== (If = af.bossName) && void 0 !== If ? If : "???"
            }), (0, Xe.jsxs)("span", {
              className: ne()("SkyblockBossPickerRecord", {
                Locked: null !== af.lockedHint
              }),
              children: [null !== af.lockedHintHighlight && (0, Xe.jsxs)(Xe.Fragment, {
                children: [af.lockedHintHighlight.before, (0, Xe.jsxs)("span", {
                  className: "SkyblockDifficulty",
                  style: JL(af.lockedHintHighlight.colour),
                  children: [null !== af.lockedHintHighlight.icon && (0, Xe.jsx)("span", {
                    className: "SkyblockBossPickerHintIcon",
                    "aria-hidden": "true",
                    children: (0, Xe.jsx)(ce.c, {
                      itemName: af.lockedHintHighlight.icon,
                      amount: 0
                    })
                  }), af.lockedHintHighlight.name]
                }), af.lockedHintHighlight.after]
              }), null === af.lockedHintHighlight && (null !== (bf = af.lockedHint) && void 0 !== bf ? bf : af.summary)]
            })]
          }), (0, Xe.jsx)("div", {
            className: "SkyblockBossPickerDots",
            "aria-hidden": "true",
            children: ef.pages.map((ff => (0, Xe.jsx)("span", {
              className: ne()("SkyblockBossPickerDot", {
                Current: ff.current,
                Locked: !ff.unlocked
              }),
              style: JL(ff.colour)
            }, ff.difficulty)))
          }), (0, Xe.jsx)(ke.y, {
            className: "SkyblockBossPickerFight",
            disabled: !af.unlocked,
            onClick: Lf.enter,
            children: nf("skyblockGame:dungeonFight")
          })]
        })]
      })
    }

    function OL(ff) {
      let {
        dungeon: tf,
        select: If
      } = ff;
      return (0, Xe.jsxs)(ke.i, {
        className: ne()("SkyblockDungeonCard", {
          Selected: tf.selected
        }),
        onClick: () => {
          If(tf.id)
        },
        children: [(0, Xe.jsxs)("div", {
          className: "SkyblockDungeonCardTitle",
          children: [(0, Xe.jsx)("strong", {
            children: tf.name
          }), (0, Xe.jsx)("span", {
            children: tf.beatenSummary
          })]
        }), (0, Xe.jsx)("div", {
          className: "SkyblockDungeonChips",
          children: tf.difficulties.map((ff => (0, Xe.jsxs)("span", {
            className: ne()("SkyblockDungeonChip", "SkyblockDifficulty", {
              Beaten: ff.beaten
            }),
            style: JL(ff.colour),
            title: ff.summary,
            children: [ff.beaten && (0, Xe.jsx)("span", {
              "aria-hidden": "true",
              children: "\u2713 "
            }), ff.label]
          }, ff.difficulty)))
        })]
      })
    }

    function kL(ff) {
      let {
        controller: tf
      } = ff;
      const If = (0, ue.f)(fI, tf.getSnapshot()),
        {
          t: bf
        } = (0, ze.B)(),
        ef = le();
      return If.enabled ? (0, Xe.jsxs)(Oe.e, {
        show: If.open,
        close: tf.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: [If.picker && (0, Xe.jsx)(TL, {
          picker: If.picker,
          controller: tf
        }), !If.picker && (0, Xe.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockDungeonsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockDungeonsTitle",
          tabIndex: -1,
          ref: ef,
          onKeyDown: Ke,
          children: [(0, Xe.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, Xe.jsxs)("div", {
              children: [(0, Xe.jsx)("h2", {
                id: "skyblockDungeonsTitle",
                children: bf("skyblockGame:dungeons")
              }), (0, Xe.jsx)("p", {
                children: bf("skyblockGame:dungeonsIntro")
              })]
            }), (0, Xe.jsx)(ke.o, {
              padIgnore: !0,
              onClick: tf.dismiss
            })]
          }), (0, Xe.jsxs)("div", {
            className: "SkyblockSkillsBody SkyblockDungeonsBody",
            children: [(0, Xe.jsx)("div", {
              className: "SkyblockDungeonList",
              children: If.dungeons.map((ff => (0, Xe.jsx)(OL, {
                dungeon: ff,
                select: tf.select
              }, ff.id)))
            }), If.detail && (0, Xe.jsxs)("div", {
              className: "SkyblockDungeonDetail",
              children: [(0, Xe.jsx)("h3", {
                children: If.detail.name
              }), (0, Xe.jsx)("ul", {
                className: "SkyblockDungeonRecords",
                children: If.detail.difficulties.map((ff => (0, Xe.jsxs)("li", {
                  className: ne()("SkyblockDungeonRecord", {
                    Beaten: ff.beaten
                  }),
                  children: [(0, Xe.jsxs)("span", {
                    className: "SkyblockDungeonRecordName SkyblockDifficulty",
                    style: JL(ff.colour),
                    children: [ff.beaten && (0, Xe.jsx)("span", {
                      "aria-hidden": "true",
                      children: "\u2713 "
                    }), ff.label]
                  }), (0, Xe.jsx)("span", {
                    className: "SkyblockDungeonRecordSummary",
                    children: ff.summary
                  })]
                }, ff.difficulty)))
              })]
            })]
          })]
        })]
      }) : null
    }

    function KL(ff) {
      let {
        collection: tf,
        select: If
      } = ff;
      return (0, Xe.jsxs)(ke.i, {
        className: ne()("SkyblockSkillCard", "SkyblockCollectionCard", {
          Selected: tf.selected,
          Locked: tf.locked
        }),
        ariaPressed: tf.selected,
        onClick: () => {
          If(tf.id)
        },
        children: [(0, Xe.jsx)("div", {
          className: "SkyblockSkillIcon",
          children: (0, Xe.jsx)(ce.c, {
            itemName: tf.icon,
            amount: 0
          })
        }), (0, Xe.jsxs)("div", {
          className: "SkyblockSkillSummary",
          children: [(0, Xe.jsxs)("div", {
            className: "SkyblockSkillTitle",
            children: [(0, Xe.jsx)("strong", {
              children: tf.name
            }), (0, Xe.jsx)("span", {
              children: tf.tier
            })]
          }), (0, Xe.jsx)(Be, {
            percent: tf.percent,
            label: `${tf.name}: ${tf.progress}`
          }), (0, Xe.jsx)("span", {
            className: "SkyblockSkillXp",
            children: tf.progress
          })]
        })]
      })
    }

    function lL(ff) {
      let {
        collection: tf
      } = ff;
      const {
        t: If
      } = (0, ze.B)();
      return (0, Xe.jsxs)("div", {
        className: "SkyblockSkillDetail SkyblockCollectionDetail",
        children: [(0, Xe.jsx)("div", {
          className: "SkyblockSkillDetailIcon",
          children: (0, Xe.jsx)(ce.c, {
            itemName: tf.icon,
            amount: 0
          })
        }), (0, Xe.jsx)("h3", {
          children: tf.name
        }), (0, Xe.jsx)("strong", {
          className: "SkyblockSkillDetailLevel",
          children: tf.tier
        }), (0, Xe.jsx)("p", {
          children: tf.locked ? If("skyblockGame:collectionLocked") : tf.count
        }), null !== tf.nextReward && (0, Xe.jsxs)("div", {
          className: "SkyblockSkillBenefit",
          children: [(0, Xe.jsx)("strong", {
            children: If("skyblockGame:collectionNextReward")
          }), (0, Xe.jsx)("span", {
            children: tf.nextReward
          })]
        }), (0, Xe.jsx)(Be, {
          percent: tf.percent,
          label: tf.progress
        }), (0, Xe.jsx)("p", {
          children: tf.progress
        })]
      })
    }

    function BL(ff) {
      let {
        controller: tf
      } = ff;
      const If = (0, ue.f)(rI, tf.getSnapshot()),
        {
          t: bf
        } = (0, ze.B)(),
        ef = le();
      return If.enabled ? (0, Xe.jsx)(Oe.e, {
        show: If.open,
        close: tf.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, Xe.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockCollectionsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockCollectionsTitle",
          tabIndex: -1,
          ref: ef,
          onKeyDown: Ke,
          children: [(0, Xe.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, Xe.jsxs)("div", {
              children: [(0, Xe.jsx)("h2", {
                id: "skyblockCollectionsTitle",
                children: bf("skyblockGame:collections")
              }), (0, Xe.jsxs)("p", {
                children: [bf("skyblockGame:collectionsIntro"), " ", If.tiersUnlocked]
              })]
            }), (0, Xe.jsx)(ke.o, {
              padIgnore: !0,
              onClick: tf.dismiss
            })]
          }), (0, Xe.jsx)("div", {
            className: "SkyblockCollectionCategories",
            "data-pad-tabs": "1",
            children: If.categories.map((ff => (0, Xe.jsxs)(ke.i, {
              className: ne()("SkyblockCollectionCategory", {
                Selected: ff.selected
              }),
              ariaPressed: ff.selected,
              padTabSelected: ff.selected,
              onClick: () => {
                tf.selectCategory(ff.id)
              },
              children: [(0, Xe.jsx)("span", {
                className: "SkyblockCollectionCategoryIcon",
                children: (0, Xe.jsx)(ce.c, {
                  itemName: ff.icon,
                  amount: 0
                })
              }), (0, Xe.jsxs)("span", {
                className: "SkyblockCollectionCategoryText",
                children: [(0, Xe.jsx)("strong", {
                  children: ff.label
                }), (0, Xe.jsx)("span", {
                  children: ff.tiers
                })]
              })]
            }, ff.id)))
          }), (0, Xe.jsxs)("div", {
            className: "SkyblockSkillsBody",
            children: [(0, Xe.jsx)("div", {
              className: "SkyblockSkillsList",
              "data-pad-select-on-focus": !0,
              children: If.collections.map((ff => (0, Xe.jsx)(KL, {
                collection: ff,
                select: tf.select
              }, ff.id)))
            }), If.detail && (0, Xe.jsx)(lL, {
              collection: If.detail
            })]
          })]
        })
      }) : null
    }
    const QL = ["completed", "active", "available", "locked"],
      YL = ["prerequisite", "acceptFirst", "sends", "awaits"];

    function AL(ff) {
      let {
        controller: tf
      } = ff;
      const If = (0, ue.f)(jI, tf.getSnapshot()),
        {
          t: bf
        } = (0, ze.B)(),
        ef = le();
      return If.enabled ? (0, Xe.jsx)(Oe.e, {
        show: If.open,
        close: tf.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, Xe.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockQuestGraphPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockQuestGraphTitle",
          tabIndex: -1,
          ref: ef,
          onKeyDown: Ke,
          children: [(0, Xe.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, Xe.jsxs)("div", {
              children: [(0, Xe.jsx)("h2", {
                id: "skyblockQuestGraphTitle",
                children: bf("skyblockDevQuests:title")
              }), (0, Xe.jsx)("p", {
                children: bf("skyblockDevQuests:intro")
              })]
            }), (0, Xe.jsx)(ke.o, {
              onClick: tf.dismiss
            })]
          }), (0, Xe.jsxs)("div", {
            className: "SkyblockQuestGraphLegend",
            children: [QL.map((ff => (0, Xe.jsx)("span", {
              className: ne()("SkyblockQuestGraphLegendState", ff),
              children: bf(`skyblockDevQuests:state_${ff}`)
            }, ff))), YL.map((ff => (0, Xe.jsxs)("span", {
              className: "SkyblockQuestGraphLegendEdge",
              children: [(0, Xe.jsx)("svg", {
                width: "28",
                height: "8",
                "aria-hidden": "true",
                children: (0, Xe.jsx)("line", {
                  className: ne()("SkyblockQuestGraphEdge", ff),
                  x1: "0",
                  y1: "4",
                  x2: "28",
                  y2: "4"
                })
              }), bf(`skyblockDevQuests:edge_${ff}`)]
            }, ff)))]
          }), (0, Xe.jsx)("div", {
            className: "SkyblockQuestGraphScroll",
            children: (0, Xe.jsxs)("div", {
              className: ne()("SkyblockQuestGraphCanvas", {
                Planning: If.planning
              }),
              style: {
                width: If.width,
                height: If.height
              },
              children: [(0, Xe.jsxs)("svg", {
                className: "SkyblockQuestGraphEdges",
                width: If.width,
                height: If.height,
                "aria-hidden": "true",
                children: [(0, Xe.jsx)("defs", {
                  children: (0, Xe.jsx)("marker", {
                    id: "skyblockQuestGraphArrow",
                    viewBox: "0 0 8 8",
                    refX: "7",
                    refY: "4",
                    markerWidth: "6",
                    markerHeight: "6",
                    orient: "auto-start-reverse",
                    children: (0, Xe.jsx)("path", {
                      className: "SkyblockQuestGraphArrow",
                      d: "M 0 0 L 8 4 L 0 8 z"
                    })
                  })
                }), If.edges.map((ff => (0, Xe.jsx)("path", {
                  className: ne()("SkyblockQuestGraphEdge", ff.kind, {
                    InPlan: ff.inPlan
                  }),
                  d: ff.path,
                  markerEnd: "url(#skyblockQuestGraphArrow)"
                }, ff.key)))]
              }), If.nodes.map((ff => (0, Xe.jsxs)("button", {
                type: "button",
                className: ne()("SkyblockQuestGraphNode", ff.state, {
                  InPlan: ff.inPlan,
                  Hovered: ff.hovered
                }),
                style: {
                  left: ff.left,
                  top: ff.top,
                  width: 190,
                  height: 52
                },
                title: ff.id,
                onMouseEnter: () => {
                  tf.hover(ff.id)
                },
                onMouseLeave: () => {
                  tf.hover(null)
                },
                onFocus: () => {
                  tf.hover(ff.id)
                },
                onBlur: () => {
                  tf.hover(null)
                },
                onClick: () => {
                  tf.jump(ff.id)
                },
                children: [(0, Xe.jsx)("strong", {
                  children: ff.name
                }), (0, Xe.jsx)("span", {
                  children: ff.detail
                })]
              }, ff.id)))]
            })
          })]
        })
      }) : null
    }
    const SL = ["skyblockGame:forgeStatPower", "skyblockGame:forgeStatDamage", "skyblockGame:forgeStatSpeed", "skyblockGame:forgeStatKnockback"],
      VL = {
        "--impact": "250ms",
        "--hold": "50ms",
        "--pop-at": `${WI}ms`,
        "--forge-duration": "2150ms"
      },
      jL = Array.from({
        length: 18
      }, ((ff, tf) => ({
        "--ember-left": `${(4+92*(.618034*tf%1)).toFixed(1)}%`,
        "--ember-size": 3 + tf % 3 * 2 + "px",
        "--ember-drift": 14 * (tf % 5 - 2) + "px",
        "--ember-duration": `${(5.5+7*tf%5*.9).toFixed(1)}s`,
        "--ember-delay": `${(-1.37*tf%8).toFixed(2)}s`
      })));

    function RL(ff) {
      if (ff.style.removeProperty("--part-size"), null === ff.parentElement || "wrap" === getComputedStyle(ff.parentElement).flexWrap) return;
      const tf = [...ff.children],
        If = getComputedStyle(ff),
        bf = parseFloat(If.getPropertyValue("--part-size")) * parseFloat(getComputedStyle(document.documentElement).fontSize),
        ef = (ff.clientHeight - parseFloat(If.rowGap) * (tf.length - 1)) / tf.length,
        Lf = tf.map((ff => {
          const tf = getComputedStyle(ff),
            If = ff.querySelector("h3"),
            Lf = ff.querySelector(".SkyblockForgeParts");
          if (null === If || null === Lf) return bf;
          const nf = ef - parseFloat(tf.paddingTop) - parseFloat(tf.paddingBottom) - If.offsetHeight - parseFloat(getComputedStyle(If).marginBottom),
            Ef = parseFloat(getComputedStyle(Lf).columnGap),
            af = Lf.children.length;
          let df = 0;
          for (let bf = 1; bf <= af; bf++) {
            const ff = Math.ceil(af / bf);
            df = Math.max(df, Math.min((Lf.clientWidth - Ef * (bf - 1)) / bf, (nf - Ef * (ff - 1)) / ff))
          }
          return df
        }));
      ff.style.setProperty("--part-size", `${Math.floor(Math.max(bf,Math.min(...Lf)))}px`)
    }

    function PL(ff) {
      var tf, If, bf, ef, Lf;
      let {
        controller: nf
      } = ff;
      const Ef = (0, ue.f)(tb, nf.getSnapshot()),
        {
          t: af
        } = (0, ze.B)(),
        df = le(),
        sf = function() {
          const ff = (0, Kf.useRef)(null),
            tf = (0, Kf.useRef)(null);
          return (0, Kf.useLayoutEffect)((() => {
            null !== ff.current && RL(ff.current)
          })), (0, Kf.useCallback)((If => {
            var bf;
            null === (bf = tf.current) || void 0 === bf || bf.disconnect(), tf.current = null, ff.current = If, null !== If && (tf.current = new ResizeObserver((() => {
              RL(If)
            })), tf.current.observe(If))
          }), [])
        }(),
        Df = function(ff) {
          const tf = (0, Kf.useRef)(null);
          return (0, Kf.useLayoutEffect)((() => {
            const ff = tf.current;
            if (null !== ff) {
              ff.style.removeProperty("font-size");
              for (let tf = 1.7; tf > 1.1 && ff.scrollWidth > ff.clientWidth; tf -= .1) ff.style.fontSize = tf - .1 + "rem"
            }
          }), [ff]), (0, Kf.useCallback)((ff => {
            tf.current = ff
          }), [])
        }(null === (tf = Ef.preview) || void 0 === tf ? void 0 : tf.name),
        uf = (0, Kf.useRef)(null),
        Xf = (0, Kf.useRef)({}),
        of = Ef.forging,
        Cf = null !== (If = null === of || void 0 === of ? void 0 : of.preview.tier) && void 0 !== If ? If : 0,
        wf = null !== (bf = null === of || void 0 === of ? void 0 : of.preview.named) && void 0 !== bf && bf,
        Uf = (0, Kf.useMemo)((() => {
          return null === of ? null : {
            flames: (ff = Cf, tf = wf, Array.from({
              length: 26 + 6 * ff + (tf ? 20 : 0)
            }, ((ff, tf) => {
              const If = tf < 6,
                bf = Math.random() * Math.PI * 2,
                ef = If ? 5 + 3 * Math.random() : 6 + Math.random() ** 1.3 * 8,
                Lf = Math.cos(bf) * ef,
                nf = Math.sin(bf) * ef - 2 - 3 * Math.random(),
                Ef = Math.random(),
                [af, df, sf] = If ? ["var(--ember-glow)", .8 + .2 * Math.random(), 1100 + 200 * Math.random()] : Ef < .15 ? ["#fff6c2", .3 + .2 * Math.random(), 350 + 150 * Math.random()] : Ef < .45 ? ["var(--tier)", .35 + .45 * Math.random(), 500 + 300 * Math.random()] : [Ef < .7 ? "var(--ember)" : "var(--ember-glow)", .35 + .5 * Math.random(), 500 + 300 * Math.random()];
              return {
                "--c": af,
                "--x0": `${(.15*Lf).toFixed(2)}rem`,
                "--y0": `${(.15*nf).toFixed(2)}rem`,
                "--x": `${Lf.toFixed(2)}rem`,
                "--y": `${nf.toFixed(2)}rem`,
                "--spin": `${Math.round(360*(Math.random()-.5))}deg`,
                "--size": `${df.toFixed(2)}rem`,
                "--duration": `${Math.round(sf)}ms`,
                "--delay": `${Math.round(80*Math.random())}ms`
              }
            }))),
            sparks: pI(Cf, wf)
          };
          var ff, tf
        }), [null === of || void 0 === of ? void 0 : of.id]);
      if (!Ef.enabled) return null;
      const Jf = Ef.preview,
        rf = Ef.arriving,
        Tf = null !== rf && !rf.sameSword,
        Of = null !== Jf && (0, Xe.jsx)(ce.c, {
          itemName: Jf.baseSword,
          amount: 0,
          enchantmentTier: Jf.enchantmentTier
        });
      return (0, Xe.jsx)(Oe.e, {
        show: Ef.open,
        close: nf.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, Xe.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockForgePanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockForgeTitle",
          tabIndex: -1,
          ref: df,
          onKeyDown: Ke,
          children: [(0, Xe.jsx)("div", {
            className: "SkyblockForgeEmbers",
            "aria-hidden": "true",
            children: jL.map(((ff, tf) => (0, Xe.jsx)("span", {
              style: ff
            }, tf)))
          }), (0, Xe.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, Xe.jsxs)("div", {
              children: [(0, Xe.jsx)("h2", {
                id: "skyblockForgeTitle",
                children: af("skyblockGame:forgeTitle")
              }), (0, Xe.jsx)("p", {
                children: af("skyblockGame:forgeIntro")
              })]
            }), (0, Xe.jsx)(ke.o, {
              onClick: nf.dismiss
            })]
          }), (0, Xe.jsxs)("div", {
            className: "SkyblockForgeBody",
            children: [(0, Xe.jsx)("div", {
              ref: sf,
              className: ne()("SkyblockForgeSlots", {
                Locked: null !== of
              }),
              children: Ef.slots.map((ff => (0, Xe.jsxs)("div", {
                className: "SkyblockForgeSlot",
                children: [(0, Xe.jsx)("h3", {
                  children: ff.label
                }), (0, Xe.jsx)("div", {
                  className: "SkyblockForgeParts",
                  children: ff.parts.map((tf => (0, Xe.jsx)("button", {
                    type: "button",
                    className: ne()("SkyblockForgePart", {
                      Selected: tf.selected,
                      Missing: tf.placeholder
                    }),
                    disabled: tf.placeholder,
                    title: tf.placeholder ? af("skyblockGame:forgePickParts") : tf.itemName,
                    "aria-pressed": tf.selected,
                    onClick: () => {
                      nf.select(ff.kind, tf.material)
                    },
                    children: (0, Xe.jsx)(ce.c, {
                      itemName: tf.itemName,
                      amount: tf.owned
                    })
                  }, tf.material)))
                })]
              }, ff.kind)))
            }), (0, Xe.jsxs)("div", {
              className: ne()("SkyblockForgeAnvil", {
                Named: null === Jf || void 0 === Jf ? void 0 : Jf.named
              }),
              style: {
                "--tier": null === Jf ? "transparent" : zf.nb[Jf.enchantmentTier]
              },
              children: [(0, Xe.jsxs)("div", {
                className: ne()("SkyblockForgeAltar", {
                  Forging: null !== of
                }),
                style: null === of ? void 0 : VL,
                children: [(0, Xe.jsxs)("div", {
                  className: ne()("SkyblockForgeMount", {
                    Arrive: null !== rf
                  }),
                  children: [null === Jf && (0, Xe.jsx)("div", {
                    className: "SkyblockForgeSword Unformed",
                    children: (0, Xe.jsx)(ce.c, {
                      itemName: Ef.unformedSword,
                      amount: 0
                    })
                  }), null !== Jf && (0, Xe.jsx)("div", {
                    className: "SkyblockForgeGlow"
                  }), null !== Jf && null === of && (0, Xe.jsx)("div", {
                    ref: uf,
                    className: "SkyblockForgeFloat",
                    children: (0, Xe.jsx)("div", {
                      className: "SkyblockForgeSword",
                      children: Of
                    })
                  }), null !== Jf && (0, Xe.jsx)("div", {
                    className: "SkyblockForgeAura",
                    "aria-hidden": "true",
                    children: gI.map(((ff, tf) => (0, Xe.jsx)("span", {
                      className: ne()({
                        Rune: "" !== ff.rune
                      }),
                      style: ff.style,
                      children: ff.rune
                    }, tf)))
                  }), null !== of && null !== Uf && (0, Xe.jsxs)(Xe.Fragment, {
                    children: [(0, Xe.jsx)("div", {
                      className: "SkyblockForgeFlash"
                    }), (0, Xe.jsx)("div", {
                      className: "SkyblockForgeFlames",
                      children: Uf.flames.map(((ff, tf) => (0, Xe.jsx)("span", {
                        style: ff
                      }, tf)))
                    }), (0, Xe.jsx)("div", {
                      className: "SkyblockForgeSettle",
                      style: Xf.current,
                      children: (0, Xe.jsx)("div", {
                        className: "SkyblockForgeSword",
                        children: Of
                      })
                    }), (0, Xe.jsx)("div", {
                      className: "SkyblockForgeHitFlash"
                    }), (0, Xe.jsx)("div", {
                      className: "SkyblockForgeShock"
                    }), (Cf >= 4 || wf) && (0, Xe.jsx)("div", {
                      className: "SkyblockForgeShock Echo"
                    }), (0, Xe.jsx)("div", {
                      className: "SkyblockForgeSparks",
                      children: Uf.sparks.map(((ff, tf) => (0, Xe.jsx)("span", {
                        style: ff
                      }, tf)))
                    }), (0, Xe.jsx)("div", {
                      className: "SkyblockForgeSwing"
                    })]
                  })]
                }), (0, Xe.jsx)("p", {
                  className: ne()("SkyblockForgeStatus", null === (ef = Ef.status) || void 0 === ef ? void 0 : ef.tone),
                  children: null === (Lf = Ef.status) || void 0 === Lf ? void 0 : Lf.text
                })]
              }), null === Jf && (0, Xe.jsx)("p", {
                className: ne()("SkyblockForgeName Waiting", {
                  ArriveText: Tf
                }),
                children: af(Ef.anyParts ? "skyblockGame:forgePickToPreview" : "skyblockGame:forgePickParts")
              }), null !== Jf && (0, Xe.jsx)("h3", {
                ref: Df,
                className: ne()("SkyblockForgeName", {
                  ArriveText: Tf
                }),
                title: Jf.name,
                children: Jf.name
              }), (null === Jf || void 0 === Jf ? void 0 : Jf.named) && (0, Xe.jsx)("span", {
                className: "SkyblockForgeSecret",
                children: af("skyblockGame:forgeSecret")
              }), (0, Xe.jsxs)(ke.y, {
                className: "SkyblockForgeButton",
                disabled: !Ef.canForge,
                title: null === Jf ? void 0 : af("skyblockGame:forgeCoalOwned", {
                  owned: String(Ef.coalOwned)
                }),
                onClick: () => {
                  Xf.current = function(ff) {
                    const tf = null === ff ? "none" : getComputedStyle(ff).transform,
                      If = new DOMMatrixReadOnly("none" === tf ? void 0 : tf);
                    return {
                      "--settle-y": `${If.f.toFixed(2)}px`,
                      "--settle-turn": `${(180*Math.atan2(If.b,If.a)/Math.PI).toFixed(2)}deg`
                    }
                  }(uf.current), fb(), nf.forge(!(0, Pt.d)())
                },
                children: [af("skyblockGame:forgeButton"), null !== Jf && (0, Xe.jsxs)("span", {
                  className: ne()("SkyblockForgeCost", {
                    Short: Jf.coalShort
                  }),
                  children: [(0, Xe.jsx)("span", {
                    className: "SkyblockForgeCoal",
                    children: (0, Xe.jsx)(ce.c, {
                      itemName: hI.b,
                      amount: 0
                    })
                  }), Jf.coalCost]
                })]
              })]
            }), (0, Xe.jsxs)("div", {
              className: ne()("SkyblockForgeDetails", {
                Named: null === Jf || void 0 === Jf ? void 0 : Jf.named
              }),
              children: [(0, Xe.jsx)("p", {
                className: ne()("SkyblockForgeLore", {
                  ArriveText: Tf
                }),
                title: null === Jf || void 0 === Jf ? void 0 : Jf.lore,
                children: null === Jf || void 0 === Jf ? void 0 : Jf.lore
              }), (0, Xe.jsxs)("dl", {
                className: ne()("SkyblockForgeStats", {
                  ArriveText: Tf
                }),
                children: [null === Jf && SL.map((ff => (0, Xe.jsxs)("div", {
                  className: "SkyblockForgeStat Empty",
                  children: [(0, Xe.jsx)("dt", {
                    children: af(ff)
                  }), (0, Xe.jsx)("dd", {
                    children: "\u2013"
                  })]
                }, ff))), null === Jf || void 0 === Jf ? void 0 : Jf.stats.map((ff => (0, Xe.jsxs)("div", {
                  className: ne()("SkyblockForgeStat", {
                    Better: ff.better
                  }),
                  children: [(0, Xe.jsx)("dt", {
                    children: ff.label
                  }), (0, Xe.jsx)("dd", {
                    children: ff.value
                  })]
                }, ff.label)))]
              }), (0, Xe.jsx)("ul", {
                className: ne()("SkyblockForgeEffects", {
                  ArriveText: Tf
                }),
                children: null === Jf || void 0 === Jf ? void 0 : Jf.effects.map((ff => (0, Xe.jsx)("li", {
                  children: ff
                }, ff)))
              })]
            })]
          })]
        })
      })
    }
    var yL = If(64604);

    function mL(ff) {
      let {
        itemName: tf,
        amount: If,
        owned: bf
      } = ff;
      return (0, Xe.jsxs)("span", {
        className: ne()("SmugglerPackPrice", {
          Short: If > bf
        }),
        children: [(0, Xe.jsx)("span", {
          className: "SmugglerPackPriceIcon",
          children: (0, Xe.jsx)(ce.c, {
            itemName: tf,
            amount: 0
          })
        }), (0, Xe.jsx)("span", {
          children: (0, De.f)(If)
        })]
      })
    }

    function hL(ff, tf) {
      return tf.justBought ? ff.justBought : tf.soldOut ? ff.soldOut : ff.buy
    }

    function vL(ff) {
      let {
        keys: tf,
        deal: If,
        pending: bf,
        boughtCount: ef,
        onBuy: Lf
      } = ff;
      const {
        t: nf
      } = (0, ze.B)(), Ef = function(ff) {
        return ff.prices.every((ff => {
          let {
            amount: tf,
            owned: If
          } = ff;
          return tf <= If
        }))
      }(If);
      return (0, Xe.jsxs)("div", {
        className: ne()("SmugglerPackPocket", {
          Bought: If.justBought,
          Unaffordable: !Ef,
          SoldOut: If.soldOut && !If.justBought
        }),
        children: [(0, Xe.jsx)("span", {
          className: "SmugglerPackBuckle",
          "aria-hidden": "true"
        }), (0, Xe.jsxs)("div", {
          className: "SmugglerPackGoods",
          children: [(0, Xe.jsx)(ce.c, {
            itemName: If.itemName,
            amount: 0,
            enchantmentTier: If.enchantmentTier
          }), If.amount > 1 && (0, Xe.jsx)("span", {
            className: "SmugglerPackAmount",
            children: nf(tf.amount, {
              amount: If.amount
            })
          })]
        }), (0, Xe.jsx)("h3", {
          children: If.displayName
        }), (0, Xe.jsxs)("div", {
          className: "SmugglerPackDeal",
          children: [(0, Xe.jsx)("div", {
            className: "SmugglerPackPrices",
            children: If.prices.map((ff => (0, Xe.jsx)(mL, {
              ...ff
            }, ff.itemName)))
          }), (0, Xe.jsx)(ke.i, {
            className: "SmugglerPackBuy",
            disabled: If.soldOut || !Ef || bf,
            onClick: () => {
              Lf(If.slot)
            },
            children: nf(hL(tf, If))
          })]
        })]
      }, If.justBought ? ef : 0)
    }

    function NL(ff) {
      let {
        keys: tf,
        open: If,
        onDismiss: bf,
        wallet: ef,
        deals: Lf,
        rotatesAtMs: nf,
        status: Ef,
        pending: af,
        boughtCount: df,
        onBuy: sf,
        panelRef: Df,
        onKeyDown: zf
      } = ff;
      const {
        t: uf
      } = (0, ze.B)(), Xf = (0, yL.e)(tf, nf, If);
      return (0, Xe.jsx)(Oe.e, {
        show: If,
        close: bf,
        togglePointerLock: !1,
        ignorePressesAsShown: !0,
        className: "SmugglerPackOverlay",
        children: (0, Xe.jsxs)("section", {
          className: "SmugglerPackPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "smugglerPackTitle",
          tabIndex: -1,
          ref: Df,
          onKeyDown: zf,
          children: [(0, Xe.jsx)("span", {
            className: "SmugglerPackStrap Left",
            "aria-hidden": "true"
          }), (0, Xe.jsx)("span", {
            className: "SmugglerPackStrap Right",
            "aria-hidden": "true"
          }), (0, Xe.jsxs)("header", {
            className: "SmugglerPackFlap",
            children: [(0, Xe.jsxs)("div", {
              children: [(0, Xe.jsx)("h2", {
                id: "smugglerPackTitle",
                children: uf(tf.title)
              }), (0, Xe.jsx)("p", {
                children: uf(tf.intro)
              })]
            }), (0, Xe.jsxs)("div", {
              className: "SmugglerPackFlapActions",
              children: [(0, Xe.jsx)("div", {
                className: "SmugglerPackWallet",
                children: ef.map((ff => {
                  let {
                    itemName: tf,
                    amount: If
                  } = ff;
                  return (0, Xe.jsx)(mL, {
                    itemName: tf,
                    amount: If,
                    owned: If
                  }, tf)
                }))
              }), (0, Xe.jsx)(ke.o, {
                onClick: bf
              })]
            })]
          }), (0, Xe.jsx)("div", {
            className: "SmugglerPackPockets",
            children: Lf.map((ff => (0, Xe.jsx)(vL, {
              keys: tf,
              deal: ff,
              pending: af,
              boughtCount: df,
              onBuy: sf
            }, ff.slot)))
          }), (0, Xe.jsxs)("footer", {
            className: "SmugglerPackBedroll",
            children: [(0, Xe.jsx)("span", {
              className: "SmugglerPackRotates",
              children: Xf
            }), null !== Ef && (0, Xe.jsx)("span", {
              className: ne()("SmugglerPackStatus", Ef.tone),
              children: Ef.text
            })]
          })]
        })
      })
    }
    const GL = "Doom Rivet",
      ZL = "Doom Crest",
      xL = {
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

    function iL(ff) {
      let {
        controller: tf
      } = ff;
      const If = (0, ue.f)(eb, tf.getSnapshot()),
        bf = le();
      return If.enabled ? (0, Xe.jsx)(NL, {
        keys: xL,
        open: If.open,
        onDismiss: tf.dismiss,
        wallet: [{
          itemName: GL,
          amount: If.rivetsOwned
        }, {
          itemName: ZL,
          amount: If.crestsOwned
        }],
        deals: If.deals.map((ff => ({
          ...ff,
          prices: [{
            itemName: GL,
            amount: ff.rivets,
            owned: If.rivetsOwned
          }, {
            itemName: ZL,
            amount: ff.crests,
            owned: If.crestsOwned
          }].filter((ff => {
            let {
              amount: tf
            } = ff;
            return tf > 0
          }))
        }))),
        rotatesAtMs: If.rotatesAtMs,
        status: If.status,
        pending: If.pending,
        boughtCount: If.boughtCount,
        onBuy: tf.buy,
        panelRef: bf,
        onKeyDown: Ke
      }) : null
    }

    function ML(ff) {
      let {
        phase: tf,
        className: If
      } = ff;
      return (0, Xe.jsx)("span", {
        className: ne()("SkyblockMoon", `Moon-${tf}`, If),
        "aria-hidden": "true"
      })
    }

    function WL(ff) {
      let {
        controller: tf
      } = ff;
      const If = (0, ue.f)(Eb, tf.getSnapshot()),
        {
          t: bf
        } = (0, ze.B)();
      return If.enabled ? (0, Xe.jsx)(ae.i, {
        placement: "statBars",
        children: (0, Xe.jsx)("button", {
          type: "button",
          tabIndex: -1,
          className: ne()("SkyblockPassageChip", If.open && "Open"),
          "aria-label": bf("skyblockGame:passageChipLabel", {
            phase: If.phaseName
          }),
          title: bf("skyblockGame:passageChipLabel", {
            phase: If.phaseName
          }),
          onMouseDown: ff => {
            ff.preventDefault()
          },
          onClick: tf.toggle,
          children: (0, Xe.jsx)(ML, {
            phase: If.phase
          }, If.phase)
        })
      }) : null
    }

    function qL(ff) {
      let {
        fish: tf
      } = ff;
      return (0, Xe.jsxs)("li", {
        className: "SkyblockPassageFish",
        children: [(0, Xe.jsx)("span", {
          className: "SkyblockPassageFishIcon",
          children: (0, Xe.jsx)(ce.c, {
            itemName: tf.itemName,
            amount: 0
          })
        }), (0, Xe.jsxs)("span", {
          className: "SkyblockPassageFishText",
          children: [(0, Xe.jsx)("span", {
            className: "SkyblockPassageFishName",
            children: tf.displayName
          }), (0, Xe.jsx)("span", {
            className: "SkyblockPassageFishWhere",
            children: tf.where
          })]
        })]
      })
    }

    function gL(ff) {
      let {
        controller: tf
      } = ff;
      const If = (0, ue.f)(Eb, tf.getSnapshot()),
        {
          t: bf
        } = (0, ze.B)(),
        ef = le();
      return If.enabled ? (0, Xe.jsx)(Oe.e, {
        show: If.open,
        close: tf.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, Xe.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockPassagePanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockPassageTitle",
          tabIndex: -1,
          ref: ef,
          onKeyDown: Ke,
          children: [(0, Xe.jsxs)("header", {
            className: "SkyblockPassageHeader",
            children: [(0, Xe.jsx)(ML, {
              phase: If.phase,
              className: "SkyblockPassageHeaderMoon"
            }), (0, Xe.jsxs)("div", {
              children: [(0, Xe.jsx)("h2", {
                id: "skyblockPassageTitle",
                children: bf("skyblockGame:passageTitle")
              }), (0, Xe.jsx)("p", {
                className: "SkyblockPassagePhase",
                children: If.phaseName
              })]
            }), (0, Xe.jsx)(ke.o, {
              padIgnore: !0,
              onClick: tf.dismiss
            })]
          }), (0, Xe.jsx)("p", {
            className: "SkyblockPassageIntro",
            children: bf("skyblockGame:passageIntro")
          }), (0, Xe.jsxs)("div", {
            className: "SkyblockPassageBody",
            children: [(0, Xe.jsxs)("section", {
              className: "SkyblockPassageColumn",
              children: [(0, Xe.jsx)("h3", {
                children: bf("skyblockGame:passageVisiting")
              }), (0, Xe.jsx)("ul", {
                className: "SkyblockPassageList",
                children: If.visitors.map((ff => (0, Xe.jsx)(qL, {
                  fish: ff
                }, ff.itemName)))
              })]
            }), (0, Xe.jsxs)("section", {
              className: "SkyblockPassageColumn",
              children: [null !== If.resting && (0, Xe.jsxs)(Xe.Fragment, {
                children: [(0, Xe.jsx)("h3", {
                  children: bf("skyblockGame:passageResting")
                }), (0, Xe.jsx)("ul", {
                  className: "SkyblockPassageList Resting",
                  children: (0, Xe.jsx)(qL, {
                    fish: If.resting
                  })
                })]
              }), (0, Xe.jsxs)("p", {
                className: "SkyblockPassageNext",
                children: [(0, Xe.jsx)(ML, {
                  phase: If.nextPhase
                }), (0, Xe.jsx)("span", {
                  children: If.next
                })]
              })]
            })]
          })]
        })
      }) : null
    }

    function pL() {
      return (0, Xe.jsx)("span", {
        className: "SkyblockLampLightSparkle",
        "aria-hidden": "true",
        children: [0, 1, 2, 3, 4, 5].map((ff => (0, Xe.jsx)("i", {
          style: {
            "--sparkle-index": ff
          }
        }, ff)))
      })
    }

    function FL(ff) {
      var tf;
      let {
        charm: If,
        view: bf,
        controller: ef
      } = ff;
      const {
        t: Lf
      } = (0, ze.B)(), nf = bf.shop, Ef = (null === (tf = bf.sparkle) || void 0 === tf ? void 0 : tf.id) === If.id;
      return (0, Xe.jsxs)("li", {
        className: ne()("SkyblockLampLightCharm", If.owned && "Owned", If.socketed && "Socketed"),
        children: [Ef && (0, Xe.jsx)(pL, {}, bf.sparkle.count), (0, Xe.jsx)("h4", {
          children: If.name
        }), (0, Xe.jsx)("p", {
          className: "SkyblockLampLightEffect",
          children: If.effect
        }), (0, Xe.jsx)("ul", {
          className: "SkyblockLampLightOdds",
          children: If.lines.map((ff => (0, Xe.jsxs)("li", {
            className: ne()("SkyblockLampLightOddsLine", "better" === ff.tone ? "Better" : "worse" === ff.tone ? "Worse" : "Same"),
            children: [(0, Xe.jsx)("span", {
              className: "Before",
              children: ff.before
            }), (0, Xe.jsx)("span", {
              className: "Arrow",
              children: "\u2192"
            }), (0, Xe.jsx)("span", {
              className: "After",
              children: ff.after
            })]
          }, ff.label)))
        }), (0, Xe.jsx)("div", {
          className: "SkyblockLampLightCharmAction",
          children: If.owned ? If.socketed ? (0, Xe.jsxs)(Xe.Fragment, {
            children: [(0, Xe.jsx)("span", {
              className: "SkyblockLampLightBadge",
              children: Lf("skyblockGame:lampLightSocketed")
            }), (0, Xe.jsx)(ke.db, {
              disabled: !bf.canCommand,
              ariaLabel: Lf("skyblockGame:lampLightRemoveLabel", {
                charm: If.name
              }),
              onClick: () => {
                ef.socket(null)
              },
              children: Lf("skyblockGame:lampLightRemove")
            })]
          }) : (0, Xe.jsx)(ke.i, {
            disabled: !bf.canCommand || !nf.heldRod,
            ariaLabel: Lf("skyblockGame:lampLightSocketLabel", {
              charm: If.name
            }),
            onClick: () => {
              ef.socket(If.id)
            },
            children: Lf("skyblockGame:lampLightSocket")
          }) : (0, Xe.jsx)(ke.i, {
            disabled: !bf.canCommand || !If.affordable,
            ariaLabel: Lf("skyblockGame:lampLightBuyLabel", {
              item: If.name,
              cost: If.cost
            }),
            onClick: () => {
              ef.buy(If.id)
            },
            children: If.cost
          })
        })]
      })
    }

    function HL(ff) {
      var tf;
      let {
        tint: If,
        view: bf,
        controller: ef
      } = ff;
      const {
        t: Lf
      } = (0, ze.B)();
      return (0, Xe.jsxs)("li", {
        className: ne()("SkyblockLampLightTint", If.wearing && "Wearing"),
        style: {
          "--tint-colour": If.colour
        },
        children: [(null === (tf = bf.sparkle) || void 0 === tf ? void 0 : tf.id) === If.id && (0, Xe.jsx)(pL, {}, bf.sparkle.count), (0, Xe.jsx)("span", {
          className: "SkyblockLampLightSwatch",
          "aria-hidden": "true"
        }), (0, Xe.jsx)("span", {
          className: "SkyblockLampLightTintName",
          children: If.name
        }), If.wearing ? (0, Xe.jsx)("span", {
          className: "SkyblockLampLightBadge",
          children: Lf("skyblockGame:lampLightWearing")
        }) : (0, Xe.jsx)(ke.i, {
          disabled: !bf.canCommand || !If.owned && !If.affordable,
          ariaLabel: If.owned ? Lf("skyblockGame:lampLightWearLabel", {
            tint: If.name
          }) : Lf("skyblockGame:lampLightBuyLabel", {
            item: If.name,
            cost: If.cost
          }),
          onClick: () => {
            If.owned ? ef.wearTint(If.id) : ef.buy(If.id)
          },
          children: If.owned ? Lf("skyblockGame:lampLightWear") : If.cost
        })]
      })
    }

    function fn(ff) {
      let {
        controller: tf
      } = ff;
      const If = (0, ue.f)(Jb, tf.getSnapshot()),
        {
          t: bf
        } = (0, ze.B)(),
        ef = If.shop;
      return (0, Xe.jsxs)("div", {
        className: "SkyblockLampLightTab",
        children: [(0, Xe.jsxs)("div", {
          className: "SkyblockLampLightTop",
          children: [(0, Xe.jsx)("span", {
            className: "SkyblockLampLightBalance",
            children: If.balance
          }), (0, Xe.jsxs)("button", {
            type: "button",
            role: "switch",
            "aria-checked": If.releasing,
            className: ne()("SkyblockLampLightSwitch", If.releasing && "On"),
            disabled: If.releasing ? "ready" !== If.status : !If.canCommand,
            onClick: () => {
              tf.setRelease(!If.releasing)
            },
            children: [(0, Xe.jsx)("span", {
              className: "SkyblockLampLightSwitchTrack",
              "aria-hidden": "true",
              children: (0, Xe.jsx)("span", {
                className: "SkyblockLampLightSwitchKnob"
              })
            }), bf("skyblockGame:lampLightRelease")]
          }), (0, Xe.jsx)("span", {
            className: "SkyblockLampLightHint",
            children: bf("skyblockGame:lampLightReleaseHint")
          })]
        }), null !== If.notice && (0, Xe.jsx)("p", {
          className: "SkyblockLampLightNotice",
          role: "status",
          children: If.notice
        }), null !== ef && (0, Xe.jsxs)(Xe.Fragment, {
          children: [(0, Xe.jsxs)("div", {
            className: "SkyblockLampLightSectionHead",
            children: [(0, Xe.jsx)("h3", {
              children: bf("skyblockGame:lampLightCharms")
            }), (0, Xe.jsx)("span", {
              className: "SkyblockLampLightOddsFor",
              children: ef.oddsFor
            }), (0, Xe.jsx)("div", {
              className: "SkyblockLampLightSituations",
              role: "group",
              children: ["open", "bloom"].map((ff => (0, Xe.jsx)("button", {
                type: "button",
                "aria-pressed": If.situation === ff,
                className: ne()("SkyblockLampLightSituation", If.situation === ff && "Selected"),
                onClick: () => {
                  tf.setSituation(ff)
                },
                children: bf("open" === ff ? "skyblockGame:lampLightOpenWater" : "skyblockGame:lampLightInBloom")
              }, ff)))
            })]
          }), !ef.heldRod && (0, Xe.jsx)("p", {
            className: "SkyblockLampLightHoldRod",
            children: bf("skyblockGame:lampLightHoldRod")
          }), (0, Xe.jsx)("ul", {
            className: "SkyblockLampLightCharms",
            children: ef.charms.map((ff => (0, Xe.jsx)(FL, {
              charm: ff,
              view: If,
              controller: tf
            }, ff.id)))
          }), (0, Xe.jsx)("div", {
            className: "SkyblockLampLightSectionHead",
            children: (0, Xe.jsx)("h3", {
              children: bf("skyblockGame:lampLightTints")
            })
          }), (0, Xe.jsxs)("ul", {
            className: "SkyblockLampLightTints",
            children: [(0, Xe.jsxs)("li", {
              className: ne()("SkyblockLampLightTint", "Islands", ef.wearingIslandColours && "Wearing"),
              children: [(0, Xe.jsx)("span", {
                className: "SkyblockLampLightSwatch",
                "aria-hidden": "true"
              }), (0, Xe.jsx)("span", {
                className: "SkyblockLampLightTintName",
                children: bf("skyblockGame:lampLightIslandColours")
              }), ef.wearingIslandColours ? (0, Xe.jsx)("span", {
                className: "SkyblockLampLightBadge",
                children: bf("skyblockGame:lampLightWearing")
              }) : (0, Xe.jsx)(ke.i, {
                disabled: !If.canCommand,
                ariaLabel: bf("skyblockGame:lampLightWearLabel", {
                  tint: bf("skyblockGame:lampLightIslandColours")
                }),
                onClick: () => {
                  tf.wearTint(null)
                },
                children: bf("skyblockGame:lampLightWear")
              })]
            }), ef.tints.map((ff => (0, Xe.jsx)(HL, {
              tint: ff,
              view: If,
              controller: tf
            }, ff.id)))]
          })]
        })]
      })
    }

    function tn(ff) {
      let {
        controller: tf
      } = ff;
      const If = (0, ue.f)(Jb, tf.getSnapshot()),
        {
          t: bf
        } = (0, ze.B)();
      return If.releasing ? (0, Xe.jsx)(ae.i, {
        children: (0, Xe.jsxs)("button", {
          type: "button",
          className: "SkyblockLampLightPill",
          onClick: () => {
            tf.setRelease(!1)
          },
          children: [(0, Xe.jsx)("span", {
            className: "SkyblockLampLightPillOrb",
            "aria-hidden": "true"
          }), (0, Xe.jsxs)("span", {
            className: "SkyblockLampLightPillText SmallTextBold",
            children: [bf("skyblockGame:lampLightReleasing"), " \xb7 ", If.balance]
          }), (0, Xe.jsx)("span", {
            className: "SkyblockLampLightPillStop SmallTextBold",
            children: bf("skyblockGame:lampLightKeepCatches")
          }), null !== If.gained && (0, Xe.jsx)("span", {
            className: "SkyblockLampLightPillGain SmallTextBold",
            "aria-hidden": "true",
            children: If.gained.text
          }, If.gained.count)]
        })
      }) : null
    }

    function In(ff) {
      let {
        island: tf,
        view: If,
        aim: bf
      } = ff;
      const {
        t: ef
      } = (0, ze.B)(), Lf = tf.featuredFish;
      return (0, Xe.jsxs)("li", {
        className: ne()("SkyblockKeepersChairIsland", `Island-${tf.id}`, tf.favoured && "Aimed", !tf.relit && "Dark"),
        children: [(0, Xe.jsx)("h3", {
          children: tf.name
        }), tf.relit && null !== Lf ? (0, Xe.jsxs)("div", {
          className: "SkyblockKeepersChairNotice",
          children: [(0, Xe.jsx)("span", {
            className: "SkyblockKeepersChairNoticeLabel",
            children: ef("skyblockGame:keepersChairTideNotice")
          }), (0, Xe.jsx)("span", {
            className: "SkyblockKeepersChairFish",
            children: (0, Xe.jsx)(ce.c, {
              itemName: Lf.itemName,
              amount: 0
            })
          }), (0, Xe.jsx)("span", {
            className: "SkyblockKeepersChairFishName",
            children: Lf.displayName
          })]
        }) : (0, Xe.jsx)("div", {
          className: "SkyblockKeepersChairNotice",
          children: (0, Xe.jsx)("span", {
            className: "SkyblockKeepersChairDarkLens",
            children: ef("skyblockGame:keepersChairDark")
          })
        }), tf.relit && (tf.favoured ? (0, Xe.jsx)("span", {
          className: "SkyblockKeepersChairAimedBadge",
          children: ef("skyblockGame:keepersChairAimed")
        }) : (0, Xe.jsx)(ke.i, {
          className: "SkyblockKeepersChairAim",
          disabled: !If.canAim,
          ariaLabel: ef("skyblockGame:keepersChairAimLabel", {
            island: tf.name
          }),
          onClick: () => {
            bf(tf.id)
          },
          children: ef("skyblockGame:keepersChairAim")
        }))]
      }, tf.favoured ? If.aimedCount : 0)
    }

    function bn(ff) {
      let {
        controller: tf,
        lampLight: If
      } = ff;
      const bf = (0, ue.f)(Db, tf.getSnapshot()),
        ef = (0, ue.f)(Jb, If.getSnapshot()),
        [Lf, nf] = (0, Kf.useState)("lamp"),
        {
          t: Ef
        } = (0, ze.B)(),
        af = le();
      if (!bf.enabled) return null;
      const df = "light" === Lf && ef.enabled;
      return (0, Xe.jsx)(Oe.e, {
        show: bf.open,
        close: tf.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, Xe.jsxs)("section", {
          className: ne()("SkyblockSkillsPanel", "SkyblockKeepersChairPanel", df && "OnLampLight"),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockKeepersChairTitle",
          tabIndex: -1,
          ref: af,
          onKeyDown: Ke,
          children: [(0, Xe.jsxs)("header", {
            className: "SkyblockKeepersChairHeader",
            children: [(0, Xe.jsxs)("div", {
              children: [(0, Xe.jsx)("h2", {
                id: "skyblockKeepersChairTitle",
                children: Ef("skyblockGame:keepersChairTitle")
              }), (0, Xe.jsx)("p", {
                children: Ef(df ? "skyblockGame:keeperWickLampLightWelcome" : "skyblockGame:keeperWickKeepersChairWelcome")
              })]
            }), (0, Xe.jsx)(ke.o, {
              padIgnore: !0,
              ariaLabel: Ef("skyblockGame:keepersChairClose"),
              onClick: tf.dismiss
            })]
          }), ef.enabled && (0, Xe.jsx)("div", {
            className: "SkyblockKeepersChairTabs",
            role: "tablist",
            "data-pad-tabs": "1",
            children: ["lamp", "light"].map((ff => (0, Xe.jsxs)("button", {
              type: "button",
              role: "tab",
              "aria-selected": "light" === ff === df,
              "data-pad-tab": !0,
              "data-pad-selected": "light" === ff === df ? "true" : void 0,
              className: ne()("SkyblockKeepersChairTab", "light" === ff === df && "Selected"),
              onClick: () => {
                nf(ff)
              },
              children: [Ef("lamp" === ff ? "skyblockGame:lampLightChairTab" : "skyblockGame:lampLightTab"), "light" === ff && (0, Xe.jsx)("span", {
                className: "SkyblockKeepersChairTabBalance",
                children: ef.balance
              })]
            }, ff)))
          }), df ? (0, Xe.jsx)(fn, {
            controller: If
          }) : (0, Xe.jsx)(en, {
            view: bf,
            controller: tf
          })]
        })
      })
    }

    function en(ff) {
      let {
        view: tf,
        controller: If
      } = ff;
      const {
        t: bf
      } = (0, ze.B)();
      return (0, Xe.jsxs)(Xe.Fragment, {
        children: [(0, Xe.jsx)("ul", {
          className: "SkyblockKeepersChairIslands",
          children: tf.islands.map((ff => (0, Xe.jsx)(In, {
            island: ff,
            view: tf,
            aim: If.aim
          }, ff.id)))
        }), null !== tf.almanac && (0, Xe.jsxs)("div", {
          className: "SkyblockKeepersChairAlmanac",
          children: [(0, Xe.jsx)("span", {
            className: "SkyblockKeepersChairAlmanacLabel",
            children: bf("skyblockGame:passageTitle")
          }), (0, Xe.jsxs)("span", {
            className: "SkyblockKeepersChairAlmanacWeek",
            children: [(0, Xe.jsx)(ML, {
              phase: tf.almanac.phase
            }), tf.almanac.phaseName]
          }), (0, Xe.jsxs)("span", {
            className: "SkyblockKeepersChairAlmanacWeek Next",
            children: [(0, Xe.jsx)(ML, {
              phase: tf.almanac.nextPhase
            }), tf.almanac.next]
          })]
        }), (0, Xe.jsxs)("footer", {
          className: "SkyblockKeepersChairFooter",
          children: [(0, Xe.jsx)("span", {
            className: "SkyblockKeepersChairFavour",
            children: bf("skyblockGame:keepersChairFavour")
          }), tf.aimed && (0, Xe.jsx)(ke.db, {
            className: "SkyblockKeepersChairRest",
            disabled: !tf.canAim,
            onClick: () => {
              If.aim(null)
            },
            children: bf("skyblockGame:keepersChairRest")
          })]
        }), null !== tf.status && (0, Xe.jsx)("p", {
          className: ne()("SkyblockKeepersChairStatus", "refused" === tf.status.tone ? "Refused" : "Shines"),
          role: "status",
          children: tf.status.text
        })]
      })
    }

    function Ln(ff) {
      let {
        controller: tf
      } = ff;
      const {
        t: If
      } = (0, ze.B)(), bf = (0, ue.f)(ub, tf.getSnapshot());
      if (!bf.enabled) return null;
      const ef = bf.freshCount > 0 ? If("skyblockGame:reachLogOpenNews", {
        count: bf.freshCount
      }) : If("skyblockGame:reachLogOpen");
      return (0, Xe.jsx)(ae.i, {
        placement: "statBars",
        children: (0, Xe.jsxs)("button", {
          type: "button",
          className: ne()("SkyblockReachLogButton", bf.freshCount > 0 && "HasNews", bf.pending && "Pending"),
          "aria-label": ef,
          title: ef,
          onClick: tf.ask,
          children: [bf.news && (0, Xe.jsx)("span", {
            className: "SkyblockReachLogPulse",
            "aria-hidden": "true"
          }, `pulse:${bf.newsToken}`), (0, Xe.jsx)("span", {
            className: ne()("SkyblockReachLogIcon", bf.news && "Jump"),
            "aria-hidden": "true",
            children: (0, Xe.jsx)(ce.c, {
              itemName: ob,
              amount: 0
            })
          }, `icon:${bf.newsToken}`), bf.freshCount > 0 && (0, Xe.jsx)("span", {
            className: "SkyblockReachLogBadge",
            children: bf.freshCount
          })]
        })
      })
    }

    function nn(ff) {
      let {
        gift: tf
      } = ff;
      return (0, Xe.jsx)("li", {
        className: ne()("SkyblockRegularsGift", tf.given && "Given"),
        children: tf.text
      })
    }

    function En(ff) {
      let {
        regular: tf
      } = ff;
      const {
        t: If
      } = (0, ze.B)();
      return (0, Xe.jsxs)("li", {
        className: ne()("SkyblockRegularsCard", tf.tagged ? "Tagged" : "Untagged", tf.resting && "Resting"),
        children: [(0, Xe.jsxs)("div", {
          className: "SkyblockRegularsCardTop",
          children: [(0, Xe.jsx)("span", {
            className: "SkyblockRegularsIcon",
            title: tf.fishName,
            children: (0, Xe.jsx)(ce.c, {
              itemName: tf.itemName,
              amount: 0
            })
          }), (0, Xe.jsxs)("div", {
            className: "SkyblockRegularsNames",
            children: [(0, Xe.jsx)("h3", {
              children: tf.name
            }), (0, Xe.jsx)("span", {
              className: "SkyblockRegularsFish",
              children: tf.fishName
            })]
          })]
        }), (0, Xe.jsx)("p", {
          className: "SkyblockRegularsLine",
          children: tf.line
        }), (0, Xe.jsxs)("p", {
          className: "SkyblockRegularsStats",
          children: [(0, Xe.jsx)("span", {
            className: "SkyblockRegularsSize",
            children: tf.size
          }), tf.tagged && (0, Xe.jsx)("span", {
            className: "SkyblockRegularsMeetings",
            children: tf.resting ? If("skyblockGame:regularsResting") : tf.meetings
          })]
        }), (0, Xe.jsx)("p", {
          className: "SkyblockRegularsChance",
          children: tf.chance
        }), (0, Xe.jsx)("ul", {
          className: "SkyblockRegularsGifts",
          children: tf.gifts.map((ff => (0, Xe.jsx)(nn, {
            gift: ff
          }, ff.text)))
        }), tf.history.length > 0 && (0, Xe.jsx)("ul", {
          className: "SkyblockRegularsHistory",
          children: tf.history.map(((ff, tf) => (0, Xe.jsx)("li", {
            children: ff
          }, tf)))
        })]
      })
    }

    function an(ff) {
      let {
        controller: tf,
        island: If
      } = ff;
      const {
        t: bf
      } = (0, ze.B)(), ef = (0, ue.f)(hb, tf.getSnapshot()), Lf = ef.islands.find((ff => ff.id === If));
      if (!ef.enabled || void 0 === Lf) return null;
      const nf = bf("skyblockGame:regularsOpen");
      return (0, Xe.jsxs)("button", {
        type: "button",
        className: "SkyblockRegularsStrip",
        "aria-label": nf,
        title: nf,
        onClick: () => {
          tf.openIsland(If)
        },
        children: [(0, Xe.jsx)("span", {
          className: "SkyblockRegularsStripTitle",
          children: bf("skyblockGame:regularsTitle")
        }), Lf.regulars.map((ff => (0, Xe.jsx)("span", {
          className: ne()("SkyblockRegularsStripIcon", ff.tagged && "Tagged"),
          title: ff.name,
          children: (0, Xe.jsx)(ce.c, {
            itemName: ff.itemName,
            amount: 0
          })
        }, ff.id)))]
      })
    }

    function dn(ff) {
      var tf;
      let {
        controller: If
      } = ff;
      const bf = (0, ue.f)(hb, If.getSnapshot()),
        {
          t: ef
        } = (0, ze.B)(),
        Lf = le();
      if (!bf.enabled) return null;
      const nf = null !== (tf = bf.islands.find((ff => ff.id === bf.selected))) && void 0 !== tf ? tf : null;
      return (0, Xe.jsx)(Oe.e, {
        show: bf.open,
        close: If.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, Xe.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockReachLogPanel SkyblockRegularsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockRegularsTitle",
          tabIndex: -1,
          ref: Lf,
          onKeyDown: Ke,
          children: [(0, Xe.jsxs)("header", {
            className: "SkyblockReachLogHeader",
            children: [(0, Xe.jsxs)("div", {
              children: [(0, Xe.jsx)("h2", {
                id: "skyblockRegularsTitle",
                children: ef("skyblockGame:regularsTitle")
              }), (0, Xe.jsx)("p", {
                children: ef("skyblockGame:pimRegularsLedgerWelcome")
              })]
            }), (0, Xe.jsx)(ke.o, {
              padIgnore: !0,
              onClick: If.dismiss
            })]
          }), (0, Xe.jsx)("nav", {
            className: "SkyblockReachLogTabs",
            role: "tablist",
            "data-pad-tabs": "1",
            children: bf.islands.map((ff => {
              const tf = ff.id === bf.selected;
              return (0, Xe.jsx)("button", {
                type: "button",
                role: "tab",
                "aria-selected": tf,
                "data-pad-tab": !0,
                "data-pad-selected": tf ? "true" : void 0,
                className: ne()("SkyblockReachLogTab", `Island-${ff.id}`, tf && "Selected", ff.charm.given && "GoldPage"),
                onClick: () => {
                  If.selectIsland(ff.id)
                },
                children: (0, Xe.jsx)("span", {
                  className: "SkyblockReachLogTabName",
                  children: ff.name
                })
              }, ff.id)
            }))
          }), (0, Xe.jsxs)("div", {
            className: ne()("SkyblockRegularsPage", null !== nf && `Island-${nf.id}`),
            role: "tabpanel",
            children: [(0, Xe.jsx)("p", {
              className: "SkyblockRegularsHow",
              children: ef("skyblockGame:regularsHow")
            }), null !== nf && (0, Xe.jsx)("ul", {
              className: "SkyblockRegularsGrid",
              children: nf.regulars.map((ff => (0, Xe.jsx)(En, {
                regular: ff
              }, ff.id)))
            })]
          }), null !== nf && (0, Xe.jsx)("footer", {
            className: "SkyblockRegularsFooter",
            children: (0, Xe.jsx)("span", {
              className: ne()("SkyblockRegularsCharm", nf.charm.given && "Given"),
              children: nf.charm.text
            })
          })]
        })
      })
    }
    const cn = [{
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
      sn = Array.from({
        length: 6
      }, ((ff, tf) => ({
        "--x": `${(88*(.618034*tf%1)).toFixed(1)}%`,
        "--y": `${(10+37*tf%70).toFixed(1)}%`,
        "--size": 7 + tf % 3 * 3 + "rem",
        "--drift-x": 3 * (tf % 3 - 1) + "rem",
        "--drift-y": 2 * (tf % 2 === 0 ? -1 : 1) + "rem",
        "--duration": 14 + tf % 4 * 3 + "s",
        "--delay": 2.5 * -tf + "s"
      }))),
      Dn = Array.from({
        length: 14
      }, ((ff, tf) => ({
        "--left": `${(3+94*((.618034*tf+.3)%1)).toFixed(1)}%`,
        "--size": 4 + tf % 4 * 2 + "px",
        "--sway": tf % 3 * 3 + 3 + "px",
        "--duration": `${(8+7*tf%6*1.1).toFixed(1)}s`,
        "--delay": `${(-1.73*tf%12).toFixed(2)}s`
      }))),
      zn = (0, Kf.memo)((function(ff) {
        let {
          island: tf
        } = ff;
        return (0, Xe.jsxs)("div", {
          className: ne()("SkyblockReachLogDepths", null !== tf && `Island-${tf}`),
          "aria-hidden": "true",
          children: [cn.map(((ff, tf) => (0, Xe.jsx)("span", {
            className: "SkyblockReachLogShaft",
            style: ff
          }, `shaft${tf}`))), sn.map(((ff, tf) => (0, Xe.jsx)("span", {
            className: ne()("SkyblockReachLogMote", tf % 2 === 1 && "Violet"),
            style: ff
          }, `mote${tf}`))), Dn.map(((ff, tf) => (0, Xe.jsx)("span", {
            className: "SkyblockReachLogBubble",
            style: ff
          }, `bubble${tf}`)))]
        })
      })),
      un = 100;

    function Xn(ff) {
      let {
        view: tf
      } = ff;
      const {
        t: If
      } = (0, ze.B)();
      if (null === tf || 0 === tf.total) return null;
      const bf = un * tf.aspect,
        ef = If("skyblockGame:hiddenWatersCount", {
          found: tf.found,
          total: tf.total
        });
      return (0, Xe.jsxs)("div", {
        className: "SkyblockHiddenWatersStrip",
        title: `${If("skyblockGame:hiddenWatersTitle")}: ${ef}`,
        children: [(0, Xe.jsxs)("svg", {
          className: "SkyblockHiddenWatersOutline",
          viewBox: `0 0 100 ${bf}`,
          "aria-hidden": "true",
          children: [tf.islands.map(((ff, tf) => (0, Xe.jsx)("ellipse", {
            className: "SkyblockHiddenWatersIsland",
            cx: (ff.left + ff.width / 2) * un,
            cy: (ff.top + ff.height / 2) * bf,
            rx: ff.width / 2 * un,
            ry: ff.height / 2 * bf
          }, tf))), tf.pins.map(((ff, tf) => (0, Xe.jsx)("circle", {
            className: "SkyblockHiddenWatersPin",
            cx: ff.left * un,
            cy: ff.top * bf,
            r: 13
          }, tf)))]
        }), (0, Xe.jsxs)("span", {
          className: "SkyblockHiddenWatersText",
          children: [(0, Xe.jsx)("span", {
            className: "SkyblockHiddenWatersTitle",
            children: If("skyblockGame:hiddenWatersTitle")
          }), (0, Xe.jsx)("span", {
            className: tf.found === tf.total ? "SkyblockHiddenWatersCount AllFound" : "SkyblockHiddenWatersCount",
            children: ef
          })]
        })]
      })
    }

    function Cn(ff) {
      let {
        view: tf,
        island: If
      } = ff;
      const {
        t: bf
      } = (0, ze.B)(), ef = null === tf || void 0 === tf ? void 0 : tf.glimpses.get(If);
      return void 0 === ef || 0 === ef.length ? null : (0, Xe.jsxs)("div", {
        className: "SkyblockHiddenWatersGlimpses",
        children: [(0, Xe.jsx)("span", {
          className: "SkyblockHiddenWatersGlimpsesTitle",
          children: bf("skyblockGame:hiddenWatersGlimpsed")
        }), (0, Xe.jsx)("span", {
          className: "SkyblockHiddenWatersGlimpsesRow",
          children: ef.map((ff => (0, Xe.jsx)("span", {
            className: "SkyblockHiddenWatersSilhouette",
            "aria-hidden": "true",
            children: (0, Xe.jsx)(ce.c, {
              itemName: ff,
              amount: 0
            })
          }, ff)))
        })]
      })
    }
    const wn = ["Bronze", "Silver", "Gold"],
      Un = [{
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
      Jn = Un.slice(0, 2);

    function rn(ff) {
      return ff ? Un : Jn
    }

    function Tn(ff) {
      let {
        fish: tf,
        letGoShown: If
      } = ff;
      const {
        t: bf
      } = (0, ze.B)();
      return (0, Xe.jsxs)("span", {
        className: "SkyblockReachLogMarks",
        children: [wn.map(((ff, If) => {
          const ef = If < tf.marks;
          return (0, Xe.jsx)("span", {
            className: ne()("SkyblockReachLogPip", ff, ef && "Earned", ef && tf.fresh && If === tf.marks - 1 && "Newest"),
            title: bf(Xb[If])
          }, ff)
        })), (0, Xe.jsx)("span", {
          className: "SkyblockReachLogDivider"
        }), rn(If).map(((ff, If) => (0, Xe.jsx)("span", {
          className: ne()("SkyblockReachLogRibbon", ff.className, !0 === tf.ribbons[If] && "Earned"),
          title: bf(ff.titleKey)
        }, ff.className)))]
      })
    }

    function On(ff) {
      let {
        letGoShown: tf,
        haloShown: If
      } = ff;
      const {
        t: bf
      } = (0, ze.B)();
      return (0, Xe.jsxs)("span", {
        className: "SkyblockReachLogLegend",
        children: [(0, Xe.jsxs)("span", {
          className: "SkyblockReachLogLegendItem",
          title: bf("skyblockGame:reachLogMarks"),
          children: [(0, Xe.jsx)("span", {
            className: "SkyblockReachLogPip Gold Earned"
          }), bf("skyblockGame:reachLogLegendMarks")]
        }), rn(tf).map((ff => (0, Xe.jsxs)("span", {
          className: "SkyblockReachLogLegendItem",
          title: bf(ff.titleKey),
          children: [(0, Xe.jsx)("span", {
            className: ne()("SkyblockReachLogRibbon", ff.className, "Earned")
          }), bf(ff.legendKey)]
        }, ff.className))), (0, Xe.jsxs)("span", {
          className: "SkyblockReachLogLegendItem",
          title: bf("skyblockGame:reachLogGlimmerTitle"),
          children: [(0, Xe.jsx)("span", {
            className: "SkyblockReachLogGlimmer"
          }), bf("skyblockGame:reachLogLegendGlimmer")]
        }), If && (0, Xe.jsxs)("span", {
          className: "SkyblockReachLogLegendItem",
          title: bf("skyblockGame:reachLogHaloTitle"),
          children: [(0, Xe.jsx)("span", {
            className: "SkyblockReachLogHalo"
          }), bf("skyblockGame:reachLogLegendHalo")]
        })]
      })
    }

    function kn(ff) {
      let {
        returner: tf
      } = ff;
      return (0, Xe.jsxs)("div", {
        className: ne()("SkyblockReachLogReturner", tf.back && "Back"),
        children: [(0, Xe.jsx)("span", {
          className: "SkyblockReachLogReturnerIcon",
          "aria-hidden": "true",
          children: (0, Xe.jsx)(ce.c, {
            itemName: tf.itemName,
            amount: 0
          })
        }), (0, Xe.jsx)("span", {
          className: "SkyblockReachLogReturnerLine",
          children: tf.line
        })]
      })
    }

    function Kn(ff) {
      let {
        fish: tf,
        letGoShown: If
      } = ff;
      const {
        t: bf
      } = (0, ze.B)();
      return (0, Xe.jsxs)("li", {
        className: ne()("SkyblockReachLogCard", tf.caught ? "Caught" : "Unknown", tf.marks >= 3 && "GoldCard", tf.fresh && "Fresh", tf.visitor && "Visitor"),
        children: [tf.visitor && (0, Xe.jsx)("span", {
          className: "SkyblockReachLogVisitorTag",
          children: bf("skyblockGame:reachLogVisitor")
        }), tf.fresh && Array.from({
          length: 4
        }, ((ff, tf) => (0, Xe.jsx)("span", {
          className: "SkyblockReachLogSparkle"
        }, tf))), (0, Xe.jsxs)("span", {
          className: "SkyblockReachLogFishIcon",
          "aria-hidden": "true",
          children: [tf.halo && (0, Xe.jsx)("span", {
            className: "SkyblockReachLogHalo",
            title: bf("skyblockGame:reachLogHaloTitle")
          }), (0, Xe.jsx)(ce.c, {
            itemName: tf.itemName,
            amount: 0
          }), tf.glimmer && (0, Xe.jsx)("span", {
            className: "SkyblockReachLogGlimmer",
            title: bf("skyblockGame:reachLogGlimmerTitle")
          })]
        }), (0, Xe.jsx)("span", {
          className: "SkyblockReachLogFishName",
          children: tf.name
        }), (0, Xe.jsx)("span", {
          className: "SkyblockReachLogFishChance",
          children: tf.chance
        }), (0, Xe.jsx)("span", {
          className: "SkyblockReachLogFishBest",
          children: tf.best
        }), (0, Xe.jsx)(Tn, {
          fish: tf,
          letGoShown: If
        })]
      })
    }

    function Bn(ff) {
      let {
        page: tf,
        letGoShown: If,
        hiddenWaters: bf
      } = ff;
      const {
        t: ef
      } = (0, ze.B)();
      return tf.awake ? (0, Xe.jsx)("ul", {
        className: "SkyblockReachLogGrid",
        children: tf.fish.map((ff => (0, Xe.jsx)(Kn, {
          fish: ff,
          letGoShown: If
        }, ff.itemName)))
      }) : (0, Xe.jsxs)(Xe.Fragment, {
        children: [(0, Xe.jsx)("p", {
          className: "SkyblockReachLogAsleep",
          children: ef("skyblockGame:reachLogAsleep")
        }), (0, Xe.jsx)(Cn, {
          view: bf,
          island: tf.id
        })]
      })
    }

    function Qn(ff) {
      var tf, If;
      let {
        controller: bf,
        regulars: ef,
        hiddenWaters: Lf
      } = ff;
      const nf = (0, ue.f)(ub, bf.getSnapshot()),
        Ef = function(ff) {
          return (0, ue.f)(xb, ff.getSnapshot())
        }(Lf),
        af = (0, ue.f)(hb, ef.getSnapshot()),
        {
          t: df
        } = (0, ze.B)(),
        sf = le();
      if (!nf.enabled) return null;
      const Df = null !== (tf = nf.pages.find((ff => ff.id === nf.selected))) && void 0 !== tf ? tf : null;
      return (0, Xe.jsx)(Oe.e, {
        show: nf.open,
        close: bf.dismiss,
        togglePointerLock: !1,
        className: ne()("SkyblockSkillsOverlay", af.open && "SkyblockReachLogUnderLedger"),
        children: (0, Xe.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockReachLogPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockReachLogTitle",
          tabIndex: -1,
          ref: sf,
          onKeyDown: Ke,
          children: [(0, Xe.jsx)(zn, {
            island: null !== (If = null === Df || void 0 === Df ? void 0 : Df.id) && void 0 !== If ? If : null
          }), (0, Xe.jsxs)("header", {
            className: "SkyblockReachLogHeader",
            children: [(0, Xe.jsxs)("div", {
              children: [(0, Xe.jsx)("h2", {
                id: "skyblockReachLogTitle",
                children: df("skyblockGame:reachLogTitle")
              }), (0, Xe.jsx)("p", {
                children: df("skyblockGame:keeperWickReachLogWelcome")
              })]
            }), (0, Xe.jsx)(Xn, {
              view: Ef
            }), (0, Xe.jsx)(ke.o, {
              padIgnore: !0,
              onClick: bf.dismiss
            })]
          }), (0, Xe.jsx)("nav", {
            className: "SkyblockReachLogTabs",
            role: "tablist",
            "data-pad-tabs": "1",
            children: nf.pages.map((ff => {
              const tf = ff.id === nf.selected,
                If = ff.fish.some((ff => ff.fresh));
              return (0, Xe.jsxs)("button", {
                type: "button",
                role: "tab",
                "aria-selected": tf,
                "data-pad-tab": !0,
                "data-pad-selected": tf ? "true" : void 0,
                className: ne()("SkyblockReachLogTab", `Island-${ff.id}`, tf && "Selected", !ff.awake && "Asleep", ff.gold && "GoldPage", If && "HasNews"),
                onClick: () => {
                  bf.selectPage(ff.id)
                },
                children: [(0, Xe.jsx)("span", {
                  className: "SkyblockReachLogTabName",
                  children: ff.name
                }), ff.awake && (0, Xe.jsx)("span", {
                  className: "SkyblockReachLogTabCount",
                  children: df("skyblockGame:reachLogCaughtCount", {
                    caught: ff.caught,
                    total: ff.total
                  })
                })]
              }, ff.id)
            }))
          }), (0, Xe.jsxs)("div", {
            className: ne()("SkyblockReachLogPage", null !== Df && `Island-${Df.id}`),
            role: "tabpanel",
            children: [null !== Df && (0, Xe.jsx)(Bn, {
              page: Df,
              letGoShown: nf.letGoShown,
              hiddenWaters: Ef
            }), !0 === (null === Df || void 0 === Df ? void 0 : Df.awake) && null !== Df.returner && (0, Xe.jsx)(kn, {
              returner: Df.returner
            }), !0 === (null === Df || void 0 === Df ? void 0 : Df.awake) && (0, Xe.jsx)(an, {
              controller: ef,
              island: Df.id
            })]
          }), (0, Xe.jsx)("footer", {
            className: ne()("SkyblockReachLogFooter", null !== Df && `Island-${Df.id}`, !0 === (null === Df || void 0 === Df ? void 0 : Df.gold) && "GoldPage"),
            children: !0 === (null === Df || void 0 === Df ? void 0 : Df.gold) ? (0, Xe.jsx)("span", {
              className: "SkyblockReachLogGoldLine",
              children: df("skyblockGame:keeperWickReachLogPageGold")
            }) : (0, Xe.jsxs)(Xe.Fragment, {
              children: [(0, Xe.jsx)(On, {
                letGoShown: nf.letGoShown,
                haloShown: !0 === (null === Df || void 0 === Df ? void 0 : Df.fish.some((ff => ff.halo)))
              }), (0, Xe.jsx)("span", {
                className: "SkyblockReachLogReward",
                children: df("skyblockGame:reachLogPageReward")
              })]
            })
          })]
        })
      })
    }
    var Yn = If(6998);

    function An(ff) {
      let {
        conversation: tf,
        completedLabel: If
      } = ff;
      return (0, Xe.jsxs)("article", {
        className: "SkyblockDialogueConversation",
        children: [(0, Xe.jsxs)("header", {
          children: [(0, Xe.jsx)("h3", {
            children: tf.questName
          }), tf.completed && (0, Xe.jsx)("span", {
            className: "SkyblockDialogueCompleted",
            children: If
          })]
        }), tf.lines.map((ff => (0, Xe.jsx)(Yn.d, {
          display: ff.display
        }, ff.key)))]
      })
    }

    function Sn(ff) {
      let {
        controller: tf
      } = ff;
      const {
        t: If
      } = (0, ze.B)(), bf = (0, ue.f)(Mb, tf.getSnapshot()), ef = le();
      if (!bf.enabled) return null;
      const Lf = !bf.loading && 0 === bf.conversations.length;
      return (0, Xe.jsx)(Oe.e, {
        show: bf.open,
        close: tf.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, Xe.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockDialoguePanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockDialogueTitle",
          tabIndex: -1,
          ref: ef,
          onKeyDown: Ke,
          children: [(0, Xe.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, Xe.jsxs)("div", {
              children: [(0, Xe.jsx)("h2", {
                id: "skyblockDialogueTitle",
                children: If("skyblockDialogue:title")
              }), (0, Xe.jsx)("p", {
                children: If("skyblockDialogue:intro")
              })]
            }), (0, Xe.jsx)(ke.o, {
              padIgnore: !0,
              onClick: tf.dismiss
            })]
          }), (0, Xe.jsxs)("div", {
            className: ne()("SkyblockDialogueBody", {
              SingleColumn: null !== bf.questFocus || 0 === bf.characters.length
            }),
            children: [null === bf.questFocus && bf.characters.length > 0 && (0, Xe.jsx)("nav", {
              className: "SkyblockDialogueCharacters",
              children: bf.characters.map((ff => (0, Xe.jsx)(ke.i, {
                className: ne()("SkyblockDialogueCharacter", {
                  Selected: ff.selected
                }),
                onClick: () => {
                  tf.selectCharacter(ff.id)
                },
                children: (0, Xe.jsx)(se.d, {
                  text: ff.styling
                })
              }, ff.id)))
            }), (0, Xe.jsxs)("div", {
              className: "SkyblockDialogueConversations",
              children: [null !== bf.questFocus && (0, Xe.jsx)(ke.i, {
                className: "SkyblockDialogueBack",
                onClick: tf.showCharacters,
                children: If("skyblockDialogue:allCharacters")
              }), bf.loading && (0, Xe.jsx)("p", {
                className: "SkyblockDialogueEmpty",
                children: If("skyblockDialogue:loading")
              }), Lf && (0, Xe.jsx)("p", {
                className: "SkyblockDialogueEmpty",
                children: If(null === bf.questFocus ? "skyblockDialogue:empty" : "skyblockDialogue:questEmpty")
              }), bf.conversations.map((ff => (0, Xe.jsx)(An, {
                conversation: ff,
                completedLabel: bf.completedLabel
              }, ff.questId)))]
            })]
          })]
        })
      })
    }

    function Vn(ff) {
      let {
        controller: tf
      } = ff;
      const If = (0, ue.f)(Fb, tf.getSnapshot()),
        {
          t: bf
        } = (0, ze.B)(),
        ef = le();
      return If.enabled ? (0, Xe.jsx)(Oe.e, {
        show: If.open,
        close: tf.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, Xe.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockAutographsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockAutographsTitle",
          tabIndex: -1,
          ref: ef,
          onKeyDown: Ke,
          children: [(0, Xe.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, Xe.jsxs)("div", {
              children: [(0, Xe.jsx)("h2", {
                id: "skyblockAutographsTitle",
                children: bf("skyblockGame:autographBook")
              }), (0, Xe.jsx)("p", {
                children: bf("skyblockGame:autographBookIntro")
              })]
            }), (0, Xe.jsx)(ke.o, {
              padIgnore: !0,
              onClick: tf.dismiss
            })]
          }), (0, Xe.jsxs)("div", {
            className: "SkyblockAutographsBody",
            children: [(0, Xe.jsxs)("div", {
              className: "SkyblockAutographTotals",
              children: [(0, Xe.jsxs)("div", {
                className: "SkyblockAutographTotal",
                children: [(0, Xe.jsx)("strong", {
                  children: If.total
                }), (0, Xe.jsx)("span", {
                  children: bf("skyblockGame:autographTotal")
                })]
              }), (0, Xe.jsxs)("div", {
                className: "SkyblockAutographTotal Ranked",
                children: [(0, Xe.jsx)("strong", {
                  children: If.rankTotal
                }), (0, Xe.jsx)("span", {
                  children: bf("skyblockGame:autographRankTotal")
                })]
              })]
            }), 0 === If.entries.length ? (0, Xe.jsx)("p", {
              className: "SkyblockAutographsEmpty",
              children: bf("skyblockGame:autographBookEmpty")
            }) : (0, Xe.jsx)("ul", {
              className: "SkyblockAutographList",
              children: If.entries.map((ff => (0, Xe.jsxs)("li", {
                className: ne()("SkyblockAutograph", {
                  Ranked: null !== ff.rank
                }),
                style: null === ff.rank ? void 0 : {
                  color: ff.rank.colour
                },
                children: [null !== ff.rank && (0, Xe.jsx)(ie.b, {
                  className: "SkyblockAutographRankIcon",
                  name: ff.rank.icon,
                  kit: (0, ie.e)(ff.rank.icon)
                }), (0, Xe.jsxs)("div", {
                  className: "SkyblockAutographText",
                  children: [(0, Xe.jsx)("span", {
                    className: "SkyblockAutographName",
                    children: ff.name
                  }), (0, Xe.jsxs)("span", {
                    className: "SkyblockAutographDetails",
                    children: [null !== ff.rank && (0, Xe.jsx)("span", {
                      className: "SkyblockAutographRank",
                      children: ff.rank.label
                    }), (0, Xe.jsx)("span", {
                      className: "SkyblockAutographDate",
                      children: ff.signedOn
                    })]
                  })]
                })]
              }, ff.key)))
            })]
          })]
        })
      }) : null
    }
    const jn = (0, Kf.memo)((function(ff) {
        let {
          controller: tf
        } = ff;
        return (0, Xe.jsxs)("div", {
          className: "SkyblockQuestWaypoint",
          ref: tf.display.mountWaypoint,
          children: [(0, Xe.jsx)("div", {
            className: "SkyblockQuestWaypointMarker"
          }), (0, Xe.jsx)("div", {
            className: "SkyblockQuestWaypointTextClip",
            children: (0, Xe.jsxs)("div", {
              className: "SkyblockQuestWaypointText",
              children: [(0, Xe.jsx)("span", {
                className: "SkyblockQuestWaypointLabel"
              }), (0, Xe.jsx)("span", {
                className: "SkyblockQuestWaypointDistance"
              }), (0, Xe.jsx)("span", {
                className: "SkyblockQuestWaypointHint",
                hidden: !0
              })]
            })
          })]
        })
      })),
      Rn = {
        started: "!",
        quest: "\u2605",
        step: "\u2713",
        skillLevel: "\u25b2",
        landmark: "\u25c6",
        npcNote: "\u2709\ufe0e"
      };

    function Pn(ff) {
      return "next" === ff.phase ? "\u2192" : Rn[ff.kind]
    }
    const yn = (0, Kf.memo)((function(ff) {
      let {
        controller: tf,
        display: If
      } = ff;
      const bf = (0, ue.f)(pt, tf.getNotificationSnapshot()),
        [ef, Lf] = (0, Kf.useState)(!1);
      return (0, ue.e)("qteStateUpdated", (ff => {
        Lf(ff.isActive)
      })), (0, Xe.jsxs)("div", {
        className: "SkyblockQuestNotificationAnchor" + (ef ? " UnderQte" : ""),
        role: "status",
        "aria-live": "polite",
        "aria-atomic": "true",
        children: [bf && (0, Xe.jsxs)("div", {
          className: `SkyblockQuestNotification ${bf.kind} ${bf.phase}`,
          style: {
            "--quest-notification-duration": `${bf.durationMs}ms`,
            ...bf.accent && {
              "--quest-notification-accent": bf.accent
            }
          },
          children: [(0, Xe.jsxs)("div", {
            className: "SkyblockQuestNotificationSymbols" + (bf.iconItem ? " WithIcon" : ""),
            "aria-hidden": "true",
            children: [(0, Xe.jsx)("span", {
              className: "SkyblockQuestNotificationMark",
              children: Pn(bf)
            }), bf.iconItem && (0, Xe.jsx)("span", {
              className: "SkyblockQuestNotificationIcon",
              children: (0, Xe.jsx)(ce.c, {
                itemName: bf.iconItem,
                amount: 0
              })
            })]
          }), (0, Xe.jsxs)("div", {
            className: "SkyblockQuestNotificationText",
            children: [(0, Xe.jsx)("span", {
              className: "SkyblockQuestNotificationTitle",
              children: bf.title
            }), (0, Xe.jsx)("strong", {
              className: "SkyblockQuestNotificationName",
              children: (0, Xe.jsx)(me.c, {
                text: bf.name
              })
            }), bf.description && (0, Xe.jsx)("span", {
              className: "SkyblockQuestNotificationDescription",
              children: (0, Xe.jsx)(me.c, {
                text: bf.description
              })
            }), bf.reward && (0, Xe.jsx)("span", {
              className: "SkyblockQuestNotificationReward",
              children: (0, Xe.jsx)(me.c, {
                text: bf.reward
              })
            })]
          })]
        }, bf.token), (null === bf || void 0 === bf ? void 0 : bf.waypointNameKey) && (0, Xe.jsx)("div", {
          className: "SkyblockQuestNotificationWaypointOrigin",
          "data-waypoint-name-key": bf.waypointNameKey,
          "data-notification-token": bf.token,
          ref: If.mountWaypointOrigin,
          "aria-hidden": "true"
        }, `waypoint-${bf.token}`)]
      })
    }));

    function mn(ff) {
      const tf = parseInt(ff.replace("#", ""), 16);
      return `${tf>>16&255}, ${tf>>8&255}, ${255&tf}`
    }
    const hn = (0, Kf.memo)((function(ff) {
      let {
        controller: tf
      } = ff;
      const {
        t: If
      } = (0, ze.B)(), bf = (0, ue.f)(OI, tf.getSnapshot());
      if (!bf) return null;
      const ef = "arrival" === bf.phase;
      return (0, Xe.jsxs)("div", {
        className: ne()("SkyblockPortalTransit", {
          Departure: !ef,
          Arrival: ef
        }),
        style: {
          "--portal-rgb": mn(bf.colour),
          "--portal-duration": `${bf.durationMs}ms`
        },
        role: "status",
        "aria-live": "polite",
        children: [(0, Xe.jsx)("div", {
          className: "SkyblockPortalTransitVeil",
          "aria-hidden": "true"
        }), (0, Xe.jsx)("div", {
          className: "SkyblockPortalTransitRim",
          "aria-hidden": "true",
          onAnimationEnd: () => {
            tf.finishArrival(bf.token)
          }
        }), (0, Xe.jsxs)("div", {
          className: "SkyblockPortalTransitTitle",
          children: [(0, Xe.jsx)("div", {
            className: "SkyblockPortalTransitBand",
            "aria-hidden": "true"
          }), !ef && (0, Xe.jsx)("span", {
            className: "SkyblockPortalTransitEyebrow",
            children: If("skyblockGame:portalTransitHeading")
          }), (0, Xe.jsx)("strong", {
            className: "SkyblockPortalTransitZone",
            children: If(bf.zoneNameKey)
          })]
        })]
      }, bf.token)
    }));

    function vn() {
      const ff = document.querySelector(".SkyblockHudCoins"),
        tf = null === ff || void 0 === ff ? void 0 : ff.getBoundingClientRect();
      return tf && tf.width > 0 ? {
        x: tf.left + Math.min(tf.width, 24) / 2,
        y: tf.top + tf.height / 2
      } : {
        x: window.innerWidth - 48,
        y: 48
      }
    }

    function Nn(ff) {
      return {
        x: ff.left + ff.width / 2,
        y: ff.top + ff.height / 2
      }
    }

    function Gn() {
      var ff;
      const tf = null === (ff = document.querySelector(".HotBar")) || void 0 === ff ? void 0 : ff.getBoundingClientRect();
      return tf && tf.width > 0 ? Nn(tf) : {
        x: window.innerWidth / 2,
        y: window.innerHeight - 40
      }
    }

    function Zn(ff) {
      let {
        items: tf,
        origins: If,
        target: bf
      } = ff;
      return (0, Xe.jsx)("div", {
        className: "SkyblockDailyRewardFlyingItems",
        children: tf.map(((ff, tf) => {
          const ef = If[tf];
          return (0, Xe.jsx)("span", {
            className: "SkyblockDailyRewardFlyingItem",
            style: {
              left: `${ef.x}px`,
              top: `${ef.y}px`,
              "--item-dx": bf.x - ef.x + "px",
              "--item-dy": bf.y - ef.y + "px",
              "--item-delay": 2e3 + 160 * tf + "ms",
              "--item-flight": "700ms"
            },
            children: (0, Xe.jsx)(ce.c, {
              itemName: ff.dailyRewardItemName,
              amount: 0
            })
          }, ff.dailyRewardItemName)
        }))
      })
    }

    function xn(ff, tf) {
      const If = -Math.PI / 2 + 1.25 * (ff / (tf - 1) * 2 - 1),
        bf = 70 + ff % 3 * 22;
      return {
        x: Math.cos(If) * bf,
        y: Math.sin(If) * bf * .7
      }
    }

    function Mn(ff) {
      let {
        origin: tf,
        target: If,
        count: bf
      } = ff;
      const ef = [];
      for (let Lf = 0; Lf < bf; Lf++) {
        const ff = xn(Lf, bf);
        ef.push((0, Xe.jsx)("span", {
          className: "SkyblockDailyRewardCoin",
          style: {
            left: `${tf.x}px`,
            top: `${tf.y}px`,
            "--coin-bx": `${ff.x}px`,
            "--coin-by": `${ff.y}px`,
            "--coin-dx": If.x - tf.x + "px",
            "--coin-dy": If.y - tf.y + "px",
            "--coin-delay": `${YI(Lf,bf)}ms`,
            "--coin-flight": "650ms"
          },
          children: (0, Xe.jsx)(ce.c, {
            itemName: "Gold Coin",
            amount: 0
          })
        }, Lf))
      }
      return (0, Xe.jsx)("div", {
        className: "SkyblockDailyRewardCoins",
        children: ef
      })
    }

    function Wn(ff) {
      let {
        day: tf
      } = ff;
      const If = lf[tf - 1];
      return (0, Xe.jsxs)(Xe.Fragment, {
        children: [(0, Xe.jsxs)("span", {
          className: "SkyblockDailyRewardFooterReward",
          children: [(0, Xe.jsx)(ce.c, {
            itemName: "Gold Coin",
            amount: 0
          }), (0, De.f)(If.dailyRewardCoins)]
        }), If.dailyRewardItems.map((ff => (0, Xe.jsxs)("span", {
          className: "SkyblockDailyRewardFooterReward",
          children: [(0, Xe.jsx)(ce.c, {
            itemName: ff.dailyRewardItemName,
            amount: 0
          }), "\xd7", ff.dailyRewardItemAmount]
        }, ff.dailyRewardItemName)))]
      })
    }

    function qn(ff) {
      let {
        day: tf
      } = ff;
      const If = Qf(tf);
      return (0, Xe.jsx)("ol", {
        className: "SkyblockDailyRewardStrip",
        children: lf.map(((ff, bf) => {
          const ef = bf + 1;
          return (0, Xe.jsxs)("li", {
            className: ne()("SkyblockDailyRewardTile", {
              Claimed: ef < tf && ef !== If,
              Today: ef === tf,
              Tomorrow: ef === If,
              Jackpot: ef === Bf
            }),
            children: [(0, Xe.jsx)("span", {
              className: "SkyblockDailyRewardTileDay",
              children: ef
            }), (0, Xe.jsxs)("span", {
              className: "SkyblockDailyRewardTileReward SkyblockDailyRewardTileCoins",
              children: [(0, Xe.jsx)(ce.c, {
                itemName: "Gold Coin",
                amount: 0
              }), (0, De.f)(ff.dailyRewardCoins)]
            }), ff.dailyRewardItems.map((ff => (0, Xe.jsxs)("span", {
              className: "SkyblockDailyRewardTileReward",
              children: [(0, Xe.jsx)(ce.c, {
                itemName: ff.dailyRewardItemName,
                amount: 0
              }), "\xd7", ff.dailyRewardItemAmount]
            }, ff.dailyRewardItemName)))]
          }, ef)
        }))
      })
    }

    function gn(ff) {
      let {
        view: tf
      } = ff;
      const {
        t: If
      } = (0, ze.B)(), bf = (0, Kf.useRef)(null), ef = (0, Kf.useRef)(null), [Lf, nf] = (0, Kf.useState)(null);
      (0, Kf.useLayoutEffect)((() => {
        var ff;
        const tf = null === (ff = bf.current) || void 0 === ff ? void 0 : ff.getBoundingClientRect();
        if (tf) {
          var If, Lf;
          const ff = Array.from(null !== (If = null === (Lf = ef.current) || void 0 === Lf ? void 0 : Lf.children) && void 0 !== If ? If : [], (ff => Nn(ff.getBoundingClientRect())));
          nf({
            origin: Nn(tf),
            target: vn(),
            itemOrigins: ff,
            itemTarget: Gn()
          })
        }
      }), []);
      const Ef = Qf(tf.day),
        af = function(ff, tf) {
          const [If, bf] = (0, Kf.useState)((() => (0, Pt.d)() ? ff : 0));
          return (0, Kf.useEffect)((() => {
            if ((0, Pt.d)()) return;
            const If = performance.now();
            let ef = 0;
            const Lf = nf => {
              const Ef = Math.min(Math.max((nf - If) / tf, 0), 1);
              bf(Math.round(ff * (1 - (1 - Ef) ** 3))), Ef < 1 && (ef = requestAnimationFrame(Lf))
            };
            return ef = requestAnimationFrame(Lf), () => {
              cancelAnimationFrame(ef)
            }
          }), [ff, tf]), If
        }(tf.coins, 450);
      return (0, Xe.jsxs)("div", {
        className: ne()("SkyblockDailyReward", {
          Jackpot: tf.day === Bf
        }),
        style: {
          "--daily-duration": `${tf.durationMs}ms`
        },
        role: "status",
        "aria-live": "polite",
        children: [(0, Xe.jsx)("div", {
          className: "SkyblockDailyRewardGlow",
          "aria-hidden": "true"
        }), (0, Xe.jsxs)("div", {
          className: "SkyblockDailyRewardCard",
          children: [(0, Xe.jsxs)("div", {
            className: "SkyblockDailyRewardHeading",
            children: [(0, Xe.jsx)("span", {
              className: "SkyblockDailyRewardTitle",
              children: If("skyblockGame:dailyRewardTitle")
            }), (0, Xe.jsx)("span", {
              className: "SkyblockDailyRewardDay",
              children: If("skyblockGame:dailyRewardDay", {
                day: String(tf.day)
              })
            })]
          }), (0, Xe.jsxs)("div", {
            className: "SkyblockDailyRewardAmount",
            ref: bf,
            children: [(0, Xe.jsx)(ce.c, {
              itemName: "Gold Coin",
              amount: 0
            }), (0, Xe.jsxs)("span", {
              children: ["+", (0, De.f)(af)]
            })]
          }), tf.items.length > 0 && (0, Xe.jsx)("div", {
            className: "SkyblockDailyRewardItems",
            ref: ef,
            children: tf.items.map((ff => (0, Xe.jsxs)("span", {
              className: "SkyblockDailyRewardItem",
              children: [(0, Xe.jsx)(ce.c, {
                itemName: ff.dailyRewardItemName,
                amount: 0
              }), "\xd7", ff.dailyRewardItemAmount]
            }, ff.dailyRewardItemName)))
          }), (0, Xe.jsx)(qn, {
            day: tf.day
          }), (0, Xe.jsxs)("div", {
            className: "SkyblockDailyRewardFooter",
            children: [If("skyblockGame:dailyRewardComeBack"), (0, Xe.jsx)(Wn, {
              day: Ef
            })]
          })]
        }), null !== Lf && (0, Xe.jsx)(Mn, {
          origin: Lf.origin,
          target: Lf.target,
          count: tf.flyingCoins
        }), null !== Lf && Lf.itemOrigins.length === tf.items.length && (0, Xe.jsx)(Zn, {
          items: tf.items,
          origins: Lf.itemOrigins,
          target: Lf.itemTarget
        })]
      })
    }
    const pn = (0, Kf.memo)((function(ff) {
        let {
          controller: tf
        } = ff;
        const If = (0, ue.f)(lI, tf.getSnapshot());
        return If ? (0, Xe.jsx)(gn, {
          view: If
        }, If.token) : null
      })),
      Fn = "Gold Coin";

    function Hn(ff) {
      return 650 + 220 * ff
    }

    function fE(ff) {
      return {
        "--letter-delay": `${Hn(ff)}ms`,
        "--letter-land": `${Hn(ff)+300}ms`
      }
    }

    function tE(ff) {
      let {
        letterCount: tf
      } = ff;
      return (0, Xe.jsxs)("div", {
        className: "SkyblockMailboxArt",
        "aria-hidden": "true",
        children: [(0, Xe.jsx)("img", {
          className: "SkyblockMailboxFrame",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAPUlEQVR4nGNgGBTgPxbMgKHoU7Y/Cr7hqI9VMVji8yqV//8veYHxPC0l7ApBEugYp/UgXBNljteN6BrIBwC4hzWhsgbVSgAAAABJRU5ErkJggg==",
          alt: ""
        }), (0, Xe.jsx)("img", {
          className: "SkyblockMailboxFrame SkyblockMailboxFrameFlag",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAATElEQVR4nGNgIBP8h2L8iv5f8gJjQor/f16lAlOEU/H/T9n+YIUgGoRvOOpjVQyWACkE0SA8T0sJu0KQBDrGaT0I10SZ43UjugbyAQAsw0ABFINz6QAAAABJRU5ErkJggg==",
          alt: ""
        }), (0, Xe.jsx)("img", {
          className: "SkyblockMailboxFrame SkyblockMailboxFrameOpen",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAW0lEQVR4nGNgIBP8h2L8iv5f8gJjQor/f16lAlOEjBlQFH3K9gcrBNEgHGyt9P//rwMYiv/fcNQHKwTRIPzh8SEwxlA4T0sJBYNMBJmM1XoQrokyx+tGdA3kAwD3jUzPjfodhAAAAABJRU5ErkJggg==",
          alt: ""
        }), Array.from({
          length: tf
        }, ((ff, tf) => (0, Xe.jsx)("img", {
          className: "SkyblockMailboxFlyingLetter",
          style: fE(tf),
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAP0lEQVR4nGNgoCX4jwOjgP//fx1AwZ+y/f/fcNTHUPz/w+NDKBikaJ6WEnaFa7qCwBhZA0ETcSkEKybGM9QDAOtbYxX7UuH5AAAAAElFTkSuQmCC",
          alt: ""
        }, tf)))]
      })
    }

    function IE(ff) {
      var tf, If, bf;
      let {
        letter: ef,
        index: Lf
      } = ff;
      const {
        t: nf
      } = (0, ze.B)(), Ef = null !== (tf = null === (If = ef.items[0]) || void 0 === If ? void 0 : If.itemName) && void 0 !== tf ? tf : Fn;
      return (0, Xe.jsxs)("li", {
        className: "SkyblockMailboxLetter",
        style: fE(Lf),
        children: [(0, Xe.jsx)("div", {
          className: "SkyblockMailboxStamp",
          "aria-hidden": "true",
          children: (0, Xe.jsx)(ce.c, {
            itemName: Ef,
            amount: 0
          })
        }), (0, Xe.jsx)("div", {
          className: "SkyblockMailboxReason",
          children: nf(ef.reasonKey, null !== (bf = ef.reasonParams) && void 0 !== bf ? bf : void 0)
        }), (0, Xe.jsxs)("div", {
          className: "SkyblockMailboxContents",
          children: [ef.coins > 0 && (0, Xe.jsxs)("span", {
            className: "SkyblockMailboxGift SkyblockMailboxCoins",
            children: [(0, Xe.jsx)(ce.c, {
              itemName: Fn,
              amount: 0
            }), "+", (0, De.f)(ef.coins)]
          }), ef.items.map(((ff, tf) => (0, Xe.jsxs)("span", {
            className: "SkyblockMailboxGift",
            children: [(0, Xe.jsx)(ce.c, {
              itemName: ff.itemName,
              amount: 0
            }), ff.label, " \xd7", ff.amount]
          }, tf)))]
        })]
      })
    }

    function bE(ff) {
      let {
        view: tf
      } = ff;
      const {
        t: If
      } = (0, ze.B)();
      return (0, Xe.jsx)("div", {
        className: "SkyblockMailbox",
        style: {
          "--mail-duration": `${tf.durationMs}ms`,
          "--flag-up": "300ms",
          "--door-open": "500ms",
          "--more-land": `${Hn(tf.letters.length)+300}ms`
        },
        role: "status",
        "aria-live": "polite",
        children: (0, Xe.jsxs)("div", {
          className: "SkyblockMailboxCard",
          children: [(0, Xe.jsxs)("div", {
            className: "SkyblockMailboxHeading",
            children: [(0, Xe.jsx)(tE, {
              letterCount: tf.letters.length
            }), (0, Xe.jsx)("span", {
              className: "SkyblockMailboxTitle",
              children: If("skyblockGame:mailboxTitle")
            })]
          }), (0, Xe.jsx)("ol", {
            className: "SkyblockMailboxLetters",
            children: tf.letters.map(((ff, tf) => (0, Xe.jsx)(IE, {
              letter: ff,
              index: tf
            }, tf)))
          }), tf.more > 0 && (0, Xe.jsx)("div", {
            className: "SkyblockMailboxMore",
            children: If("skyblockGame:mailboxMore", {
              count: String(tf.more)
            })
          })]
        })
      })
    }
    const eE = (0, Kf.memo)((function(ff) {
      let {
        controller: tf
      } = ff;
      const If = (0, ue.f)(SI, tf.getSnapshot());
      return If ? (0, Xe.jsx)(bE, {
        view: If
      }, If.token) : null
    }));

    function LE(ff) {
      let {
        controller: tf
      } = ff;
      const {
        t: If
      } = (0, ze.B)(), bf = (0, ue.f)(Tb, tf.getSnapshot());
      if (null === bf) return null;
      const ef = bf.fullSet ? "empty" === bf.fuelState ? {
        text: If("skyblockGame:magmawardHudNoFuel"),
        tone: "empty"
      } : null : {
        text: If("skyblockGame:magmawardHudFullSet", {
          worn: String(bf.wornCount)
        }),
        tone: "partial"
      };
      return (0, Xe.jsx)(ae.i, {
        placement: "statBars",
        children: (0, Xe.jsxs)("div", {
          className: ne()("SkyblockMagmawardHud", `SkyblockMagmawardHud-${bf.fuelState}`, {
            "SkyblockMagmawardHud-partial": !bf.fullSet,
            "SkyblockMagmawardHud-armed": bf.fullSet && "empty" !== bf.fuelState
          }),
          children: [null !== bf.flare && (0, Xe.jsx)("div", {
            className: `SkyblockMagmawardFlare SkyblockMagmawardFlare-${bf.flare}`
          }, `flare:${bf.flareToken}`), (0, Xe.jsx)("div", {
            className: ne()("SkyblockMagmawardPieces", {
              SkyblockMagmawardPiecesComplete: bf.setLit
            }),
            children: bf.pieces.map(((ff, tf) => (0, Xe.jsx)("div", {
              className: ne()("SkyblockMagmawardPiece", {
                SkyblockMagmawardPieceWorn: ff.worn,
                SkyblockMagmawardPieceJustWorn: ff.justWorn
              }),
              children: (0, Xe.jsx)(ce.c, {
                itemName: ff.itemName,
                amount: 0
              })
            }, `${tf}:${ff.wornToken}`)))
          }, `pieces:${bf.setLitToken}`), (0, Xe.jsxs)("div", {
            className: "SkyblockMagmawardFuel",
            children: [(0, Xe.jsx)("div", {
              className: "SkyblockMagmawardLowGlow"
            }), (0, Xe.jsxs)("div", {
              className: ne()("SkyblockMagmawardFuelCounter", bf.pulse && `SkyblockMagmawardFuelCounter-${bf.pulse}`),
              children: [(0, Xe.jsx)("div", {
                className: "SkyblockMagmawardFuelIcon",
                children: (0, Xe.jsx)(ce.c, {
                  itemName: "Magmaward Fuel",
                  amount: 0
                })
              }), (0, Xe.jsx)("span", {
                className: "SkyblockMagmawardFuelCount SmallTextBold",
                children: bf.fuel
              })]
            }, `counter:${bf.pulseToken}`), "burn" === bf.pulse && (0, Xe.jsx)("span", {
              className: "SkyblockMagmawardEmber SmallTextBold",
              children: "-1"
            }, `ember:${bf.pulseToken}`)]
          }), ef && (0, Xe.jsx)("div", {
            className: `SkyblockMagmawardCaption SkyblockMagmawardCaption-${ef.tone} SmallTextBold`,
            children: ef.text
          })]
        })
      })
    }

    function nE(ff) {
      let {
        controller: tf
      } = ff;
      const {
        t: If,
        selectedLanguage: bf
      } = (0, ze.B)(), ef = (0, ue.f)(kb, tf.getSnapshot());
      return null === ef ? null : (0, Xe.jsx)(ae.i, {
        placement: "statBars",
        children: (0, Xe.jsxs)("div", {
          className: ne()("SkyblockGlowtideChip", {
            SkyblockGlowtideChipInRange: ef.inRange
          }),
          style: {
            "--glowtide-colour": ef.colour
          },
          "aria-label": If("skyblockGame:glowtideChipLabel"),
          children: [(0, Xe.jsx)("div", {
            className: "SkyblockGlowtideChipOrb"
          }), ef.inRange ? (0, Xe.jsx)("span", {
            className: "SkyblockGlowtideChipCall SmallTextBold",
            children: If("skyblockGame:glowtideChipInRange")
          }, `call:${ef.inRangeToken}`) : (0, Xe.jsxs)(Xe.Fragment, {
            children: [(0, Xe.jsx)("div", {
              ref: tf.mountArrow,
              className: "SkyblockGlowtideChipArrow"
            }), (0, Xe.jsx)("span", {
              className: "SkyblockGlowtideChipDistance SmallTextBold",
              children: If("skyblockGame:waypointDistance", {
                UD: Tf(ef.UD, bf.code)
              })
            })]
          })]
        })
      })
    }

    function EE(ff) {
      let {
        controller: tf
      } = ff;
      const {
        t: If
      } = (0, ze.B)(), bf = (0, ue.f)(lb, tf.getSnapshot());
      return null === bf ? null : (0, Xe.jsx)(ae.i, {
        placement: "statBars",
        children: (0, Xe.jsxs)("div", {
          className: ne()("SkyblockGlowMeter", {
            SkyblockGlowMeterFull: bf.full
          }),
          "aria-label": If("skyblockGame:glowMeterLabel", {
            fill: String(bf.fill),
            capacity: String(bf.capacity)
          }),
          children: [bf.burst && (0, Xe.jsx)("div", {
            className: "SkyblockGlowMeterBurst"
          }, `burst:${bf.burstToken}`), (0, Xe.jsxs)("div", {
            className: "SkyblockGlowMeterVial",
            children: [(0, Xe.jsx)("div", {
              className: "SkyblockGlowMeterLiquid",
              style: {
                transform: `scaleX(${bf.ratio})`
              }
            }), bf.gained && (0, Xe.jsx)("div", {
              className: "SkyblockGlowMeterGlint"
            }, `gain:${bf.gainToken}`), bf.full && Array.from({
              length: 5
            }, ((ff, tf) => (0, Xe.jsx)("span", {
              className: "SkyblockGlowMeterSparkle"
            }, tf)))]
          }), bf.full && bf.rares.map((ff => (0, Xe.jsx)("div", {
            className: "SkyblockGlowMeterRare",
            children: (0, Xe.jsx)(ce.c, {
              itemName: ff,
              amount: 0
            })
          }, ff))), bf.ready && (0, Xe.jsx)("div", {
            className: "SkyblockGlowMeterReady SmallTextBold",
            children: (0, Xe.jsx)("span", {
              children: If("skyblockGame:glowMeterReady")
            })
          }, `ready:${bf.fullToken}`)]
        })
      })
    }

    function aE(ff) {
      let {
        controller: tf
      } = ff;
      const {
        t: If
      } = (0, ze.B)(), bf = (0, ue.f)(Qb, tf.getSnapshot());
      if (null === bf) return null;
      const ef = "waiting" === bf.phase,
        Lf = {
          animationDuration: `${bf.waitMs}ms`,
          animationDelay: -bf.elapsedMs + "ms"
        },
        nf = ef ? void 0 : {
          animationDuration: `${bf.waitMs}ms`
        };
      return (0, Xe.jsxs)("div", {
        className: ef ? "SkyblockHushWait" : "SkyblockHushWait SkyblockHushWaitAbandoned",
        children: [ef && (0, Xe.jsxs)("div", {
          className: "SkyblockHushWaitRing",
          children: [Array.from({
            length: 3
          }, ((ff, tf) => (0, Xe.jsx)("span", {
            className: "SkyblockHushWaitRipple"
          }, tf))), (0, Xe.jsx)("span", {
            className: "SkyblockHushWaitClosing",
            style: Lf
          }), (0, Xe.jsxs)("svg", {
            className: "SkyblockHushWaitProgress",
            viewBox: "0 0 100 100",
            children: [(0, Xe.jsx)("circle", {
              className: "SkyblockHushWaitTrack",
              cx: "50",
              cy: "50",
              r: 46
            }), (0, Xe.jsx)("circle", {
              className: "SkyblockHushWaitArc",
              cx: "50",
              cy: "50",
              r: 46,
              pathLength: 100,
              style: Lf
            })]
          }), (0, Xe.jsx)("span", {
            className: "SkyblockHushWaitMoon"
          })]
        }), (0, Xe.jsx)("div", {
          className: "SkyblockHushWaitLine SmallTextBold",
          style: nf,
          children: If(bf.line)
        }, bf.lineIndex)]
      }, bf.token)
    }

    function dE(ff) {
      let {
        chart: tf,
        showHere: If,
        className: bf
      } = ff;
      return (0, Xe.jsx)("div", {
        className: ne()("SkyblockTideChartGrid", bf, null !== tf.pictureName && "Complete"),
        "aria-hidden": "true",
        children: tf.cells.map(((ff, bf) => {
          const ef = 0 !== (tf.pulseCells & 1 << bf),
            Lf = tf.castCell === bf;
          return (0, Xe.jsx)("span", {
            className: ne()("SkyblockTideChartCell", `Cell-${ff}`, ef && "Pulse", Lf && "Cast", If && tf.hereCell === bf && "Here")
          }, `${bf}:${ef?`p${tf.pulseToken}`:""}:${Lf?`c${tf.castToken}`:""}`)
        }))
      })
    }

    function cE(ff) {
      let {
        controller: tf
      } = ff;
      const If = (0, ue.f)(Ab, tf.getSnapshot()),
        {
          t: bf
        } = (0, ze.B)(),
        ef = If.chip;
      if (!If.enabled || null === ef) return null;
      const Lf = bf("skyblockGame:tideChartsChipLabel", {
        island: ef.islandName,
        lit: String(ef.lit),
        ink: String(ef.ink)
      });
      return (0, Xe.jsx)(ae.i, {
        placement: "statBars",
        children: (0, Xe.jsxs)("button", {
          type: "button",
          tabIndex: -1,
          className: ne()("SkyblockTideChartsChip", If.open && "Open", null !== ef.pictureName && "Complete"),
          "aria-label": Lf,
          title: Lf,
          onMouseDown: ff => {
            ff.preventDefault()
          },
          onClick: tf.toggle,
          children: [(0, Xe.jsx)(dE, {
            chart: ef,
            showHere: !1,
            className: "Mini"
          }), (0, Xe.jsxs)("span", {
            className: "SkyblockTideChartsChipCount SmallTextBold",
            children: [ef.lit, "/", ef.ink]
          })]
        })
      })
    }

    function sE(ff) {
      let {
        controller: tf
      } = ff;
      const If = (0, ue.f)(Ab, tf.getSnapshot()),
        {
          t: bf
        } = (0, ze.B)(),
        ef = le(),
        Lf = If.card;
      return If.enabled && null !== Lf ? (0, Xe.jsx)(Oe.e, {
        show: If.open,
        close: tf.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, Xe.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockTideChartsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockTideChartsTitle",
          tabIndex: -1,
          ref: ef,
          onKeyDown: Ke,
          children: [(0, Xe.jsxs)("header", {
            className: "SkyblockTideChartsHeader",
            children: [(0, Xe.jsxs)("div", {
              children: [(0, Xe.jsx)("h2", {
                id: "skyblockTideChartsTitle",
                children: bf("skyblockGame:tideChartsTitle")
              }), (0, Xe.jsx)("p", {
                className: "SkyblockTideChartsIntro",
                children: bf("skyblockGame:tideChartsIntro")
              })]
            }), (0, Xe.jsx)(ke.o, {
              padIgnore: !0,
              ariaLabel: bf("skyblockGame:tideChartsClose"),
              onClick: tf.dismiss
            })]
          }), If.tabs.length > 1 && (0, Xe.jsx)("div", {
            className: "SkyblockTideChartsTabs",
            role: "group",
            "aria-label": bf("skyblockGame:tideChartsIslands"),
            children: If.tabs.map((ff => (0, Xe.jsx)("button", {
              type: "button",
              className: ne()("SkyblockTideChartsTab", ff.selected && "Selected"),
              "aria-pressed": ff.selected,
              onClick: () => {
                tf.wz(ff.island)
              },
              children: ff.name
            }, ff.island)))
          }), (0, Xe.jsxs)("div", {
            className: "SkyblockTideChartsBody",
            children: [(0, Xe.jsx)("div", {
              className: "SkyblockTideChartsMap",
              role: "img",
              "aria-label": Lf.gridLabel,
              children: (0, Xe.jsx)(dE, {
                chart: Lf,
                showHere: !0,
                className: "Large"
              })
            }), (0, Xe.jsxs)("div", {
              className: "SkyblockTideChartsInfo",
              children: [(0, Xe.jsx)("h3", {
                children: Lf.islandName
              }), (0, Xe.jsx)("p", {
                className: "SkyblockTideChartsLit",
                children: Lf.litText
              }), null === Lf.pictureName ? (0, Xe.jsx)("p", {
                className: "SkyblockTideChartsPicture",
                children: bf("skyblockGame:tideChartsPictureHidden")
              }) : (0, Xe.jsx)("p", {
                className: "SkyblockTideChartsPicture Revealed",
                children: bf("skyblockGame:tideChartsPictureRevealed", {
                  picture: Lf.pictureName
                })
              }, Lf.pictureName), (0, Xe.jsxs)("ul", {
                className: "SkyblockTideChartsLegend",
                "aria-hidden": "true",
                children: [(0, Xe.jsxs)("li", {
                  children: [(0, Xe.jsx)("span", {
                    className: "SkyblockTideChartCell Cell-lit"
                  }), bf("skyblockGame:tideChartsLegendLit")]
                }), (0, Xe.jsxs)("li", {
                  children: [(0, Xe.jsx)("span", {
                    className: "SkyblockTideChartCell Cell-clear"
                  }), bf("skyblockGame:tideChartsLegendClear")]
                }), null !== Lf.hereCell && (0, Xe.jsxs)("li", {
                  children: [(0, Xe.jsx)("span", {
                    className: "SkyblockTideChartCell Cell-water Here"
                  }), bf("skyblockGame:tideChartsLegendHere")]
                })]
              }), (0, Xe.jsxs)("p", {
                className: "SkyblockTideChartsFooter",
                children: [(0, Xe.jsx)("span", {
                  children: If.turnsText
                }), (0, Xe.jsx)("span", {
                  children: If.bookText
                })]
              })]
            })]
          })]
        })
      }) : null
    }

    function DE(ff) {
      var tf;
      let {
        controller: If
      } = ff;
      const {
        selectedLanguage: bf
      } = (0, ze.B)(), ef = bf.code;
      (0, Kf.useEffect)((() => {
        If.setTranslator(((ff, tf) => (0, ze.w)(ef, ff, tf)), ef, ((ff, tf) => (0, ze.s)(ef, ff, tf)))
      }), [If, ef]);
      const Lf = (0, ue.f)(sf, If.map.getSnapshot()),
        {
          openInGameMenuName: nf
        } = (0, Ee.m)(["openInGameMenuName"]);
      return (0, Xe.jsxs)(Xe.Fragment, {
        children: [(0, Xe.jsx)(yn, {
          controller: If.quests,
          display: If.navigation.display
        }), Lf.enabled && !nf && (0, Xe.jsx)(Re, {
          controller: If.navigation
        }), (0, Xe.jsx)(oe, {
          controller: If,
          minimap: Lf.enabled && (null === (tf = Lf.presentation) || void 0 === tf ? void 0 : tf.minimap) && (0, Xe.jsx)(je, {
            view: Lf.presentation.minimap,
            navigation: If.navigation,
            controller: If.map
          }),
          children: (0, Xe.jsx)(xe, {
            controller: If.quests,
            surface: "hud"
          })
        }), (0, Xe.jsx)(jn, {
          controller: If.navigation
        }), (0, Xe.jsx)(hn, {
          controller: If.portalTransit
        }), (0, Xe.jsx)(pn, {
          controller: If.dailyReward
        }), (0, Xe.jsx)(eE, {
          controller: If.mailbox
        }), (0, Xe.jsx)(LE, {
          controller: If.magmaward
        }), (0, Xe.jsx)(nE, {
          controller: If.glowtide
        }), (0, Xe.jsx)(WL, {
          controller: If.passage
        }), (0, Xe.jsx)(cE, {
          controller: If.tideCharts
        }), (0, Xe.jsx)(EE, {
          controller: If.glowMeter
        }), (0, Xe.jsx)(Ln, {
          controller: If.reachLog
        }), (0, Xe.jsx)(aE, {
          controller: If.hushWait
        }), (0, Xe.jsx)(tn, {
          controller: If.lampLight
        }), (0, Xe.jsx)(Pe, {
          controller: If.skills,
          surface: "hud"
        })]
      })
    }

    function zE(ff) {
      let {
        controller: tf
      } = ff;
      return (0, Xe.jsxs)(Xe.Fragment, {
        children: [(0, Xe.jsx)(Ve, {
          controller: tf.map,
          navigation: tf.navigation
        }), (0, Xe.jsx)(Pe, {
          controller: tf.skills,
          surface: "menu"
        }), (0, Xe.jsx)(xe, {
          controller: tf.quests,
          surface: "menu"
        }), (0, Xe.jsx)(kL, {
          controller: tf.dungeons
        }), (0, Xe.jsx)(BL, {
          controller: tf.collections
        }), (0, Xe.jsx)(AL, {
          controller: tf.questGraph
        }), (0, Xe.jsx)(PL, {
          controller: tf.forge
        }), (0, Xe.jsx)(iL, {
          controller: tf.smuggler
        }), (0, Xe.jsx)(bn, {
          controller: tf.keepersChair,
          lampLight: tf.lampLight
        }), (0, Xe.jsx)(Qn, {
          controller: tf.reachLog,
          regulars: tf.regulars,
          hiddenWaters: tf.hiddenWaters
        }), (0, Xe.jsx)(dn, {
          controller: tf.regulars
        }), (0, Xe.jsx)(gL, {
          controller: tf.passage
        }), (0, Xe.jsx)(sE, {
          controller: tf.tideCharts
        }), (0, Xe.jsx)(Sn, {
          controller: tf.dialogue
        }), (0, Xe.jsx)(Vn, {
          controller: tf.autographs
        })]
      })
    }
    var uE = If(40113);
    const XE = vI + WI;

    function oE(ff, tf) {
      const If = [{
        sound: "rpgKnifeSlice1",
        beat: vI,
        lead: 260,
        volume: .5,
        rate: 1
      }, {
        sound: "sweep6",
        beat: vI,
        lead: 140,
        volume: .35,
        rate: .85
      }, {
        sound: "rpgMetalPot1",
        beat: vI,
        lead: 100,
        volume: 1,
        rate: .78 + .04 * Math.random()
      }, {
        sound: "hit1",
        beat: vI,
        lead: 0,
        volume: .8,
        rate: .7
      }, {
        sound: "lowDrum1",
        beat: vI,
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
        wz: !0,
        beat: 420,
        lead: 160,
        volume: .25,
        rate: 1.4,
        cutAfter: 500
      }, {
        sound: "fireBurn",
        beat: XE + 150,
        lead: 400,
        volume: .6,
        rate: 1.2
      }, {
        sound: "bigDrumSwish",
        wz: !0,
        beat: XE + 80,
        lead: 480,
        volume: .35,
        rate: 1,
        cutAfter: 1400
      }, {
        sound: "magicAccent2",
        beat: XE + 60,
        lead: 180,
        volume: .5 + .06 * ff,
        rate: .82 + .07 * ff
      }];
      return ff >= 4 && If.push({
        sound: "exp_levelup",
        beat: XE + 120,
        lead: 60,
        volume: .35,
        rate: 1
      }), tf && If.push({
        sound: "trumpetFlare",
        beat: XE + 40,
        lead: 20,
        volume: .8,
        rate: 1
      }), If.push({
        sound: "harp_pling",
        beat: NI,
        lead: 40,
        volume: .2,
        rate: 1.5
      }), If
    }
    class CE {
      constructor(ff) {
        this.deps = ff, this.pending = new Map, this.localHook = null
      }
      hookWaiting(ff, tf) {
        this.pending.delete(ff);
        const If = this.deps.now();
        if (null === tf) {
          var bf;
          if ((null === (bf = this.localHook) || void 0 === bf ? void 0 : bf.hookId) === ff) {
            const ff = If >= this.localHook.biteAtMs - 300;
            this.localHook = null, this.deps.onLocalWaitEnded(ff)
          }
          return
        }
        const ef = If + tf;
        this.settle(ff, ef) || (this.pending.size >= 16 && this.pending.delete(this.pending.keys().next().value), this.pending.set(ff, {
          untilMs: If + 1e3,
          biteAtMs: ef
        }))
      }
      getLocalHook() {
        var ff, tf;
        return null !== (ff = null === (tf = this.localHook) || void 0 === tf ? void 0 : tf.hookId) && void 0 !== ff ? ff : null
      }
      afterRender() {
        if (0 === this.pending.size) return;
        const ff = this.deps.now();
        for (const [tf, {
            untilMs: If,
            biteAtMs: bf
          }] of this.pending)(this.settle(tf, bf) || ff > If) && this.pending.delete(tf)
      }
      dispose() {
        this.pending.clear(), this.localHook = null
      }
      settle(ff, tf) {
        const If = this.deps.getLineOwner(ff);
        if (null === If) return !1;
        if (!this.deps.isLocalPlayer(If)) return !0;
        if (this.localHook = {
            hookId: ff,
            biteAtMs: tf
          }, !this.deps.isHushWaiting()) {
          const [tf, If] = this.deps.getHookPosition(ff);
          this.deps.onCastLanded(tf, If)
        }
        return this.deps.onLocalHookSettled(), !0
      }
    }
    var wE = If(3658);
    const UE = {
        0: [15],
        1: [40, 60, 40],
        2: [40, 60, 40, 60, 60],
        3: [30, 50, 30, 50, 90]
      },
      JE = {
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
    class rE {
      constructor(ff) {
        this.deps = ff, this.tell = null
      }
      receiveTell(ff) {
        let {
          biteTellTier: tf
        } = ff;
        this.tell = {
          tier: tf,
          atMs: this.deps.now(),
          burst: !1
        }, this.burstAtHook()
      }
      onLocalHookSettled() {
        null !== this.tell && this.deps.now() - this.tell.atMs <= 500 && this.burstAtHook()
      }
      onLocalWaitEnded(ff) {
        const tf = this.tell;
        if (this.tell = null, !ff) return;
        const If = null !== tf && this.deps.now() - tf.atMs <= 3e3 ? tf.tier : 0;
        this.deps.vibrate(UE[If])
      }
      burstAtHook() {
        const ff = this.tell,
          tf = this.deps.getLocalHookPosition();
        null === ff || ff.burst || null === tf || (ff.burst = !0, this.deps.playParticles(function(ff, tf) {
          let [If, bf, ef] = tf;
          const {
            count: Lf,
            rise: nf,
            colour: Ef
          } = JE[ff], [af, df, sf] = Ef;
          return {
            texture: "glint",
            pos1: [If - .3, bf, ef - .3],
            pos2: [If + .3, bf + .2, ef + .3],
            dir1: [-.6, nf, -.6],
            dir2: [.6, 1.4 * nf, .6],
            minLifeTime: .5,
            maxLifeTime: .9,
            minEmitPower: 1,
            maxEmitPower: 1.6,
            minSize: .12,
            maxSize: .3,
            manualEmitCount: Lf,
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
              minColor: [af, df, sf, 1],
              maxColor: [255, 255, 255, 1]
            }, {
              timeFraction: 1,
              minColor: [af, df, sf, 0],
              maxColor: [af, df, sf, 0]
            }],
            blendMode: wE.f.Add,
            hideDist: 48
          }
        }(ff.tier, tf)))
      }
    }
    var TE = If(1431),
      OE = If(2421),
      kE = If(36),
      KE = If(64543),
      lE = If(876);
    const BE = lE.d.Dz * lE.d.playerEyeToHeightRatio;
    class QE {
      constructor(ff) {
        this.host = ff, this.lava = [], this.loop = null, this.nextUpdateAt = 0
      }
      get listsLava() {
        return this.lava.length > 0
      }
      Fs(ff) {
        this.lava = ff, this.nextUpdateAt = 0
      }
      tD() {
        var ff;
        const tf = this.host.now();
        if (tf < this.nextUpdateAt) return;
        this.nextUpdateAt = tf + 250;
        const If = this.host.playerPosition(),
          bf = If && this.findNearest([If[0], If[1] + BE, If[2]]);
        if (!bf || bf.UD >= 40) return void this.stop();
        const ef = .5 * Math.min(1, (40 - bf.UD) / 8);
        this.loop ? this.loop.setRelativeVolume(ef) : this.loop = this.host.play("lavaFlow", ef, bf.position, 40 + BE, 9, !0), null === (ff = this.loop) || void 0 === ff || ff.setPosition(bf.position)
      }
      dispose() {
        this.stop(), this.lava = []
      }
      stop() {
        var ff;
        null === (ff = this.loop) || void 0 === ff || ff.stop(), this.loop = null
      }
      findNearest(ff) {
        let tf = -1,
          If = 1 / 0;
        for (let bf = 0; bf < this.lava.length; bf += 3) {
          const ef = this.lava[bf] - ff[0],
            Lf = this.lava[bf + 1] - ff[1],
            nf = this.lava[bf + 2] - ff[2],
            Ef = ef * ef + Lf * Lf + nf * nf;
          Ef < If && (If = Ef, tf = bf)
        }
        return tf < 0 ? null : {
          position: [this.lava[tf], this.lava[tf + 1], this.lava[tf + 2]],
          UD: Math.sqrt(If)
        }
      }
    }
    var YE = If(2528),
      AE = If(64142);
    const SE = {
      "Grey Portal": "Gray"
    };
    for (const hE of zf.Mc) SE[`${hE} Portal`] = hE;
    const VE = Object.keys(SE),
      jE = Object.fromEntries(VE.map((ff => [ff, (0, zf.Q)(zf.z[`${(0,zf.Md)(SE[ff])}Team`])])));
    Object.fromEntries(VE.map((ff => [ff, zf.z[`${(0,zf.Md)(SE[ff])}UiText`]])));
    class RE {
      constructor(ff, tf) {
        this.presentation = ff, this.portal = tf, this.unlocked = void 0
      }
      Fs(ff) {
        const tf = !1 === this.unlocked && ff;
        this.unlocked = ff, this.tD();
        const {
          min: If,
          max: bf,
          unlockedBlock: ef
        } = this.portal;
        if (tf && this.presentation.hasChunk(...If)) {
          const [ff, tf, Lf] = jE[ef];
          this.presentation.playParticles({
            pos1: [...If],
            pos2: bf.map((ff => ff + 1)),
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
              minColor: [ff, tf, Lf, 1],
              maxColor: [Math.min(255, ff + 55), Math.min(255, tf + 55), Math.min(255, Lf + 90), 1]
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
      tD() {
        var ff;
        const tf = this.unlocked ? this.portal.unlockedBlock : null !== (ff = this.portal.lockedBlock) && void 0 !== ff ? ff : "Light Gray Portal",
          {
            min: If,
            max: bf
          } = this.portal;
        for (let ef = If[0]; ef <= bf[0]; ef++)
          for (let ff = If[1]; ff <= bf[1]; ff++)
            for (let Lf = If[2]; Lf <= bf[2]; Lf++) this.presentation.hasChunk(ef, ff, Lf) && this.presentation.gC(ef, ff, Lf) !== tf && this.presentation.CD(ef, ff, Lf, tf)
      }
    }
    var PE = If(64589);
    If(64579);
    const yE = {
        farming_1: {
          raises: ff => "NPC" === ff.type && "chef" === ff.variation,
          rise: .4
        },
        fishing_1: {
          raises: ff => "Draugr Warper" === ff.type,
          rise: .4
        }
      },
      mE = (ff, tf, If, bf) => {
        let {
          localPlayerId: Lf
        } = bf;
        const nf = new ee({
          translate: (ff, tf) => (0, ze.w)(TE.f.get().getCurrentLanguageCode(), ff, tf),
          translateWithIcons: (ff, tf) => (0, ze.s)(TE.f.get().getCurrentLanguageCode(), ff, tf),
          setMenuOpen: ff => {
            ff ? (0, qf.F)() : (0, qf.o)()
          },
          dismissMenu: qf.r,
          publishSkills: ff => {
            gf.f.Os(it, ff, !0)
          },
          publishQuests: ff => {
            gf.f.Os(gt, ff, !0)
          },
          publishQuestNotification: ff => {
            gf.f.Os(pt, ff, !0)
          },
          publishDungeons: ff => {
            gf.f.Os(fI, ff, !0)
          },
          publishCollections: ff => {
            gf.f.Os(rI, ff, !0)
          },
          publishMap: ff => {
            gf.f.Os(sf, ff, !0)
          },
          publishHud: ff => {
            gf.f.Os(te, ff, !0)
          },
          publishPortalTransit: ff => {
            gf.f.Os(OI, ff, !0)
          },
          isLoadingScreenUp: () => Ee.c.get("loadingOverlayVisible"),
          publishDailyReward: ff => {
            gf.f.Os(lI, ff, !0)
          },
          publishMailbox: ff => {
            gf.f.Os(SI, ff, !0)
          },
          publishQuestGraph: ff => {
            gf.f.Os(jI, ff, !0)
          },
          publishForge: ff => {
            gf.f.Os(tb, ff, !0)
          },
          publishSmuggler: ff => {
            gf.f.Os(eb, ff, !0)
          },
          publishKeepersChair: ff => {
            gf.f.Os(Db, ff, !0)
          },
          publishReachLog: ff => {
            gf.f.Os(ub, ff, !0)
          },
          publishLampLight: ff => {
            gf.f.Os(Jb, ff, !0)
          },
          publishMagmaward: ff => {
            gf.f.Os(Tb, ff, !0)
          },
          publishGlowtide: ff => {
            gf.f.Os(kb, ff, !0)
          },
          publishGlowMeter: ff => {
            gf.f.Os(lb, ff, !0)
          },
          publishHushWait: ff => {
            gf.f.Os(Qb, ff, !0)
          },
          publishPassage: ff => {
            gf.f.Os(Eb, ff, !0)
          },
          publishTideCharts: ff => {
            gf.f.Os(Ab, ff, !0)
          },
          publishRegulars: ff => {
            gf.f.Os(hb, ff, !0)
          },
          publishHiddenWaters: ff => {
            gf.f.Os(xb, ff, !0)
          },
          publishDialogue: ff => {
            gf.f.Os(Mb, ff, !0)
          },
          publishAutographs: ff => {
            gf.f.Os(Fb, ff, !0)
          },
          onDailyRewardStarted: ff => {
            Sf.playSound(Lf, ff.day === Bf ? "trumpetFlare" : "chestOpen", .8, 1)
          },
          onDailyRewardCoinLanded: (ff, tf) => {
            Sf.playSound(Lf, "exp_collect", .35, 1 + .6 * ff / (tf - 1)), gf.f.Os(BI, ff === tf - 1)
          },
          onDailyRewardItemLanded: ff => {
            Sf.playSound(Lf, "pickUp", .6, 1 + .15 * ff)
          },
          onMailboxStarted: () => {
            Sf.playSound(Lf, "rpgMetalClick", .6, 1), Sf.playSound(Lf, "rpgBookFlip1", .7, 1)
          },
          onDailyRewardFinished: () => {
            Sf.sendMessageToServer("skyblockDailyRewardDone", null)
          },
          journeyStorage: kE.m,
          requestTracking: ff => {
            Sf.sendMessageToServer("skyblockQuestTrack", {
              questTrackId: ff
            })
          },
          requestDungeonEnter: (ff, tf) => {
            Sf.sendMessageToServer("skyblockDungeonEnter", {
              dungeonEnterId: ff,
              dungeonEnterDifficulty: tf
            })
          },
          requestQuestJump: ff => {
            Sf.sendMessageToServer(jf, {
              devQuestsAction: "jump",
              devQuestsQuestId: ff
            })
          },
          requestQuestArrive: (ff, tf) => {
            Sf.sendMessageToServer(jf, {
              devQuestsAction: "arrive",
              devQuestsQuestId: ff,
              devQuestsCompletes: tf
            })
          },
          requestForge: ff => {
            let {
              blade: tf,
              guard: If,
              handle: bf
            } = ff;
            Sf.sendMessageToServer("skyblockForgeSword", {
              forgeBlade: tf,
              forgeGuard: If,
              forgeHandle: bf
            })
          },
          requestDialogue: () => {
            Sf.sendMessageToServer("skyblockQuestDialogue", null)
          },
          requestSmuggle: (ff, tf) => {
            Sf.sendMessageToServer("skyblockSmugglerBuy", {
              smugglerDay: ff,
              smugglerSlot: tf
            })
          },
          requestKeepersChairAim: ff => {
            Sf.sendMessageToServer("skyblockKeepersChairAim", {
              keepersChairAimIsland: ff
            })
          },
          requestReachLogOpen: () => {
            Sf.sendMessageToServer("skyblockReachLogOpen", null)
          },
          requestLampLight: ff => {
            Sf.sendMessageToServer("skyblockLampLightCommand", ff)
          },
          requestTravel: ff => {
            Sf.sendMessageToServer("skyblockMapTravel", ff)
          }
        });
        let Ef, af, df, Df, uf, Xf, Jf, rf, Tf, Of, lf, Qf, Af, Sf, Vf = null;
        const Rf = yE[null !== If && void 0 !== If ? If : ""],
          hf = (ff, tf) => {
            null !== Rf && void 0 !== Rf && Rf.raises(tf) && Sf.setNametagOffset(ff, Rf.rise)
          },
          Gf = new rE({
            getLocalHookPosition: () => {
              const ff = Zf.getLocalHook();
              return null !== ff && Sf.checkValid(ff) ? Sf.PU(ff) : null
            },
            playParticles: ff => {
              Sf.playParticleEffect(ff)
            },
            vibrate: ff => {
              pf.e.play("fishBite", ff)
            },
            now: () => performance.now()
          }),
          Zf = new CE({
            getLineOwner: ff => Sf.checkValid(ff) ? Sf.getLineOwner(ff) : null,
            isLocalPlayer: ff => Sf.isLocalPlayer(ff),
            getHookPosition: ff => {
              const [tf, , If] = Sf.PU(ff);
              return [tf, If]
            },
            isHushWaiting: () => {
              var ff;
              return "waiting" === (null === (ff = nf.hushWait.getSnapshot()) || void 0 === ff ? void 0 : ff.phase)
            },
            onCastLanded: (ff, tf) => {
              nf.tideCharts.castLanded(ff, tf)
            },
            onLocalHookSettled: () => {
              Gf.onLocalHookSettled()
            },
            onLocalWaitEnded: ff => {
              Gf.onLocalWaitEnded(ff)
            },
            now: () => performance.now()
          }),
          Ff = new QE({
            now: () => performance.now(),
            playerPosition: () => Sf.checkValid(Lf) ? Sf.PU(Lf) : null,
            play: (ff, tf, If, bf, ef, nf) => Sf.playSound(Lf, ff, tf, 1, {
              cL: If,
              maxHearDist: bf,
              refDistance: ef
            }, nf)
          }),
          Hf = new Map;
        let ft;
        return {
          plugins: {
            lavaParticles: (0, Wf.d)(Lf, (() => !Ff.listsLava))
          },
          onCreate: ff => {
            Sf = ff, Vf = new AE.SkyblockEntityFacing(ff, Rf ? hf : null), nf.portalTransit.resumeArrival(null !== If && void 0 !== If ? If : null), (null !== If && void 0 !== If ? If : ef) === ef && (ft = gf.f.subscribe("toggleMenu", (ff => {
              "inventory|Workbench" === ff && "cross_to_hub" === nf.quests.getTrackedQuestId() && Sf.sendMessageToServer("skyblockWorkbenchOpened", null)
            })));
            for (const [bf, ef] of Object.entries(null !== (tf = Pf[null !== If && void 0 !== If ? If : ""]) && void 0 !== tf ? tf : {})) {
              var tf;
              Hf.set(bf, new RE({
                hasChunk: (tf, If, bf) => ff.isBlockInLoadedChunk(tf, If, bf),
                gC: (tf, If, bf) => ff.blockIdToBlockName(ff.getBlockId(tf, If, bf)),
                CD: (tf, If, bf, ef) => {
                  ff.CD(tf, If, bf, ef)
                },
                playParticles: tf => {
                  ff.playParticleEffect(tf)
                }
              }, ef))
            }
            Af = (0, YE.e)((ff => (0, Yt.g)(ff) ? (0, Yt.c)(ff) : null)), nf.resolveItemName = (tf, If) => {
              const bf = ff.getItemStat(Lf, tf, "displayName");
              return bf && "object" === typeof bf && "translationKey" in bf ? If(bf.translationKey, (0, ze.r)(bf.params, OE.c.shown)) : "string" === typeof bf ? If(bf) : tf
            }, nf.quests.notifications.onShown = ff => {
              "quest" === ff ? Sf.playSound(Lf, "magicAccent1", 1, 1) : "skillLevel" === ff ? Sf.playSound(Lf, "magicAccent1", 1, .6) : "landmark" === ff ? Sf.playSound(Lf, "trumpetFlare", 1, .6) : "npcNote" === ff ? Sf.playSound(Lf, "magicAccent2", .8, 1.1) : "started" === ff ? Sf.playSound(Lf, (0, uE.i)("bigDrumSwish"), 1, 1) : Sf.playSound(Lf, (0, uE.i)("rpgHandleSmallLeather"), 1, 1)
            }, nf.forge.onPartSelected = () => {
              Sf.playSound(Lf, "rpgMetalClick", .6, .9 + .2 * Math.random())
            }, nf.forge.onOpened = () => {
              ! function(ff) {
                ff.preloadSounds(oE(4, !0).map((ff => ff.sound)))
              }(ff)
            }, nf.forge.onForgeStarted = (tf, If, bf) => function(ff, tf, If, bf, ef) {
              const Lf = [],
                nf = [],
                Ef = If => {
                  const bf = ff.playSound(tf, If.wz ? (0, uE.i)(If.sound) : If.sound, If.volume, If.rate);
                  bf && (nf.push(bf), void 0 !== If.cutAfter && Lf.push(setTimeout((() => {
                    bf.fade(bf.getVolume(), 0, 300)
                  }), If.cutAfter)))
                };
              for (const af of oE(If, bf)) ef ? Lf.push(setTimeout((() => {
                Ef(af)
              }), Math.max(0, af.beat - af.lead / af.rate))) : af.beat !== vI && "magicAccent2" !== af.sound && "trumpetFlare" !== af.sound || Ef(af);
              return () => {
                for (const ff of Lf) clearTimeout(ff);
                for (const ff of nf) ff.fade(ff.getVolume(), 0, 120)
              }
            }(ff, Lf, tf, If, bf), nf.smuggler.onBought = () => {
              (0, KE.e)(Sf, Lf)
            }, nf.compass.register(new of(nf.map, !0)), nf.compass.register(new of(nf.map, !1)), nf.compass.register(new wf(nf.map)), nf.compass.register(new Uf((() => nf.quests.getSnapshot().compassTarget)));
            for (const If of ["enemy", "npc"]) nf.compass.register(new Cf(nf.map, If, (tf => ff.checkValid(tf) ? ff.PU(tf) : void 0), (tf => ff.isAlive(tf))))
          },
          onAfterRender: (ff, tf) => {
            const If = Sf.checkValid(Lf) ? Sf.PU(Lf) : null;
            nf.navigation.afterRender(If, performance.now(), tf), nf.glowtide.afterRender(If, tf.cameraHeading), nf.tideCharts.afterRender(If), Zf.afterRender()
          },
          onClose: () => {
            var ff, tf, If, bf, ef, Lf, sf, zf, Xf, of, Cf, wf, Uf, kf, Kf;
            ft && gf.f.unsubscribe(ft), null === (ff = Af) || void 0 === ff || ff(), Ff.dispose(), null === (tf = Vf) || void 0 === tf || tf.dispose(), Zf.dispose(), nf.dispose(), null === (If = Ef) || void 0 === If || If(), null === (bf = af) || void 0 === bf || bf(), null === (ef = df) || void 0 === ef || ef(), null === (Lf = Df) || void 0 === Lf || Lf(), null === (sf = uf) || void 0 === sf || sf(), null === (zf = Jf) || void 0 === zf || zf(), null === (Xf = undefined) || void 0 === Xf || Xf(), null === (of = rf) || void 0 === of || of(), null === (Cf = Tf) || void 0 === Cf || Cf(), null === (wf = Of) || void 0 === wf || wf(), null === (Uf = lf) || void 0 === Uf || Uf(), null === (kf = undefined) || void 0 === kf || kf(), null === (Kf = Qf) || void 0 === Kf || Kf()
          },
          onPlayerChangeBlock: (ff, tf, bf, ef, Ef, af) => {
            if (ff === Lf && "Air" === af) {
              const ff = Sf.getClientOption(Lf, "creative");
              nf.skills.predictBlock([tf, bf, ef], Ef, ff);
              const af = function(ff, tf) {
                  if ("hub" === tf || "farming_1" === tf || "mining_1" === tf) return !vf.has(ff) || "hub" !== tf && "mining_1" !== tf ? Object.hasOwn(mf, ff) ? mf[ff] : void 0 : yf
                }(Ef, If),
                df = ("hub" === If || "mining_1" === If) && (zf.dd.some((ff => ff === Ef)) || Object.hasOwn(Nf, Ef) || "mining_1" === If && "Block of Coal" === Ef);
              ff || void 0 === af && !df || Sf.CD(tf, bf, ef, null !== af && void 0 !== af ? af : yf)
            }
          },
          onPlayerAttackEntity: (ff, tf) => {
            if (ff !== Lf || "Player" !== Sf.getEntityType(tf)) return;
            const [If, bf, ef] = Sf.PU(tf);
            Sf.burstParticlePreset("critical", [If, bf + 1, ef], 10)
          },
          onChangeBlockFail: ff => {
            for (const {
                et: tf
              }
              of ff) nf.skills.rejectBlock(tf)
          },
          onReceivedMessageFromServer: (ff, tf) => {
            if ("skyblockGatedPortal" === ff) {
              var If;
              const [ff, bf] = tf;
              return void(null === (If = Hf.get(ff)) || void 0 === If || If.Fs(bf))
            }
            if ("skyblockDailyReward" === ff) return void nf.dailyReward.Fs(tf);
            if ("skyblockMailbox" === ff) return void nf.mailbox.Fs(tf);
            if ("skyblockPortalTransit" === ff) return void nf.portalTransit.Fs(tf);
            if ("skyblockLava" === ff) return void Ff.Fs(tf);
            if ("skyblockForge" === ff) return void nf.forge.Fs(tf);
            if ("skyblockMagmaward" === ff) return void nf.magmaward.Fs(tf);
            if ("skyblockGlowtide" === ff) return void nf.glowtide.Fs(tf);
            if ("skyblockGlowMeter" === ff) return void nf.glowMeter.Fs(tf);
            if ("skyblockHushWait" === ff) return void nf.hushWait.Fs(tf);
            if ("skyblockPassage" === ff) {
              const ff = tf;
              return nf.passage.Fs(ff), nf.reachLog.receivePassagePhase(ff.passagePhase), Of ??= (0, kf.v)({
                id: "skyblockPassage",
                order: 5,
                labelKey: "skyblockGame:passageButton",
                icon: {
                  kind: "item",
                  name: "Moonfish"
                },
                panel: !0,
                onClick: nf.passage.show
              }), void nf.keepersChair.receivePassage({
                keepersChairPassagePhase: ff.passagePhase,
                keepersChairPassageNextPhase: ff.passageNextPhase,
                keepersChairPassageTurnsInMs: ff.passageTurnsInMs
              })
            }
            if ("skyblockTideCharts" === ff) {
              const ff = tf;
              return nf.tideCharts.Fs(ff), void(ff.tideCharts.length > 0 && (lf ??= (0, kf.v)({
                id: "skyblockTideCharts",
                order: 8,
                labelKey: "skyblockGame:tideChartsTitle",
                icon: {
                  kind: "item",
                  name: "Chunk Map"
                },
                panel: !0,
                onClick: nf.tideCharts.show
              })))
            }
            if (ff === xf.x) {
              var bf;
              const {
                hookId: ff,
                waiting: If
              } = tf;
              return void Zf.hookWaiting(ff, null !== (bf = null === If || void 0 === If ? void 0 : If.remainingMs) && void 0 !== bf ? bf : null)
            }
            if ("skyblockBiteTell" === ff) return void Gf.receiveTell(tf);
            if ("skyblockSmuggler" === ff) return void nf.smuggler.Fs(tf);
            if ("skyblockKeepersChair" === ff) return nf.keepersChair.Fs(tf), void nf.lampLight.setAtChair(nf.keepersChair.isAtChair());
            if ("skyblockLampLight" === ff) {
              const ff = tf;
              var ef;
              if (nf.lampLight.Fs(ff), ff.lampLightReleasing) Tf ??= (0, kf.v)({
                id: "skyblockLampLightKeepCatches",
                order: 7,
                labelKey: "skyblockGame:lampLightKeepCatches",
                icon: {
                  kind: "item",
                  name: "Bucket"
                },
                onClick: () => {
                  nf.lampLight.setRelease(!1)
                }
              });
              else null === (ef = Tf) || void 0 === ef || ef(), Tf = void 0;
              return
            }
            if ("skyblockRegulars" === ff) return void nf.regulars.Fs(tf);
            if ("skyblockHiddenWaters" === ff) return void nf.hiddenWaters.Fs(tf);
            if ("skyblockReachLog" === ff) return nf.reachLog.Fs(tf), void(rf ??= (0, kf.v)({
              id: "skyblockReachLog",
              order: 6,
              labelKey: "skyblockGame:reachLogTitle",
              icon: {
                kind: "item",
                name: ob
              },
              onClick: nf.reachLog.ask
            }));
            if ("skyblockBurrowDoor" === ff) {
              for (const [ff, If, bf, ef] of tf) Sf.CD(ff, If, bf, ef);
              return
            }
            if ("skyblockHud" === ff) nf.receiveHud(tf);
            else if ("skyblockMap" === ff) nf.map.Fs(tf);
            else if (ff === Mf.e) nf.skills.Fs(tf);
            else if (ff === Yf && "dialogue" === tf.kind) nf.dialogue.Fs(tf);
            else if (ff === Yf) nf.quests.Fs(tf);
            else if ("skyblockDungeons" === ff) nf.dungeons.Fs(tf);
            else if ("sbCollections" === ff) nf.collections.Fs(tf);
            else if ("skyblockQuestGraph" === ff) nf.questGraph.Fs(tf);
            else {
              if ("skyblockAutographs" !== ff) return;
              nf.autographs.Fs(tf)
            }
            if (!af && nf.map.getSnapshot().enabled) {
              const ff = (0, kf.v)({
                  id: "skyblockMap",
                  order: 3,
                  labelKey: "skyblockGame:map",
                  icon: {
                    kind: "item",
                    name: "Compass"
                  },
                  panel: !0,
                  onClick: nf.map.show
                }),
                tf = (0, qf.M)(nf.map.show);
              af = () => {
                ff(), tf()
              }
            }!df && nf.skills.getSnapshot().enabled && (df = (0, kf.v)({
              id: "skyblockSkills",
              order: 0,
              labelKey: "skyblockGame:skills",
              icon: {
                kind: "item",
                name: "Iron Sword"
              },
              panel: !0,
              onClick: nf.skills.show
            })), !Jf && nf.collections.getSnapshot().enabled && (Jf = (0, kf.v)({
              id: "skyblockCollections",
              order: 2.5,
              labelKey: "skyblockGame:collections",
              icon: {
                kind: "item",
                name: "Coal"
              },
              panel: !0,
              onClick: nf.collections.show
            })), !Df && nf.quests.getSnapshot().enabled && (Df = (0, kf.v)({
              id: "skyblockQuests",
              order: 1,
              labelKey: "skyblockGame:quests",
              icon: {
                kind: "item",
                name: "Book"
              },
              panel: !0,
              onClick: nf.quests.show
            })), !Qf && nf.autographs.getSnapshot().enabled && (Qf = (0, kf.v)({
              id: "skyblockAutographs",
              order: 5,
              labelKey: "skyblockGame:autographs",
              icon: {
                kind: "item",
                name: "Name Tag"
              },
              panel: !0,
              onClick: nf.autographs.show
            }));
            const Lf = nf.dungeons.getSnapshot().enabled;
            var sf;
            (df || Df || Lf) && Xf !== Lf && (Xf = Lf, null === (sf = uf) || void 0 === sf || sf(), uf = (0, kf.v)({
              id: "skyblockDungeons",
              order: 2,
              labelKey: "skyblockGame:dungeons",
              icon: {
                kind: "image",
                src: PE
              },
              disabled: !Lf,
              panel: !0,
              onClick: nf.dungeons.show
            }));
            Ef || (Ef = (0, qf.R)((0, Kf.createElement)(DE, {
              controller: nf
            }), {
              content: (0, Kf.createElement)(zE, {
                controller: nf
              }),
              onClose: nf.close
            }))
          },
          tD: () => {
            var ff;
            for (const tf of Hf.values()) tf.tD();
            Ff.tD(), null === (ff = Vf) || void 0 === ff || ff.tD(), nf.skills.tD(), nf.quests.tD(), nf.dailyReward.tD(), nf.mailbox.tD(), nf.map.tD()
          }
        }
      }
  },
  64726: (ff, tf, If) => {
    If.d(tf, {
      e: () => Lf,
      g: () => ef
    });
    var bf = If(452);
    const ef = (0, bf.Eb)([0, 0, -1]),
      Lf = [{
        name: "S",
        bearing: (0, bf.Eb)([0, 0, 1])
      }, {
        name: "E",
        bearing: (0, bf.Eb)([-1, 0, 0])
      }, {
        name: "N",
        bearing: ef
      }, {
        name: "W",
        bearing: (0, bf.Eb)([1, 0, 0])
      }]
  },
  64311: (ff, tf, If) => {
    function bf(ff, tf, If) {
      const bf = new Set,
        ef = new ResizeObserver(If),
        Lf = () => {
          const tf = new Set(document.querySelectorAll(ff));
          let Lf = !1;
          for (const ff of bf) tf.has(ff) || (ef.unobserve(ff), bf.delete(ff), Lf = !0);
          for (const ff of tf) bf.has(ff) || (ef.observe(ff), nf.observe(ff, {
            attributes: !0,
            attributeFilter: ["class", "style"]
          }), bf.add(ff));
          Lf && If()
        },
        nf = new MutationObserver((tf => {
          tf.some((ff => "attributes" === ff.type)) && If(), tf.some((tf => function(ff, tf, If) {
            if ("childList" !== ff.type) return !1;
            for (const bf of ff.addedNodes)
              if (bf instanceof Element && (bf.matches(tf) || bf.querySelector(tf))) return !0;
            for (const bf of ff.removedNodes)
              if (bf instanceof Element)
                for (const ff of If)
                  if (bf.contains(ff)) return !0;
            return !1
          }(tf, ff, bf))) && Lf()
        }));
      nf.observe(document.body, {
        childList: !0,
        subtree: !0
      });
      for (const Ef of tf) ef.observe(Ef);
      return window.addEventListener("resize", If), Lf(), If(), () => {
        ef.disconnect(), nf.disconnect(), window.removeEventListener("resize", If)
      }
    }
    If.d(tf, {
      b: () => bf
    })
  },
  64731: (ff, tf, If) => {
    If.d(tf, {
      b: () => ef,
      d: () => Lf
    });
    var bf = If(64726);

    function ef(ff, tf, If) {
      return [100 * (If.mapMaxX - ff) / (If.mapMaxX - If.mapMinX), 100 * (tf - If.mapMinZ) / (If.mapMaxZ - If.mapMinZ)]
    }

    function Lf(ff, tf, If, Lf) {
      const [nf, Ef] = ef(ff, tf, Lf), af = bf.g - If;
      return {
        rotation: af,
        transform: `rotate(${af}rad) translate(-${nf}%, -${Ef}%)`
      }
    }
  },
  11398: (ff, tf, If) => {
    If.d(tf, {
      d: () => Ef,
      e: () => af
    });
    var bf = If(22),
      ef = If(1628),
      Lf = If(99);
    const nf = {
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

    function Ef() {
      return (0, Lf.isMobile)() && "function" === typeof navigator.vibrate
    }
    const af = new class {
      constructor(ff) {
        this.deps = ff, this.lastAt = new Map, this.lastAnyAt = -1 / 0, this.playingUntil = -1 / 0, this.playingPriority = 0
      }
      play(ff, tf) {
        var If;
        if (!this.deps.enabled()) return;
        const bf = nf[ff],
          ef = null !== tf && void 0 !== tf ? tf : bf.pattern;
        if (null === ef) return void console.warn("No vibration pattern for", ff);
        const Lf = this.deps.now();
        Lf - this.lastAnyAt < 40 && bf.priority < this.playingPriority || Lf - (null !== (If = this.lastAt.get(ff)) && void 0 !== If ? If : -1 / 0) < bf.minGapMs || Lf < this.playingUntil && bf.priority < this.playingPriority || (this.lastAt.set(ff, Lf), this.lastAnyAt = Lf, this.playingUntil = Lf + ef.reduce(((ff, tf) => ff + tf), 0), this.playingPriority = bf.priority, this.deps.vibrate(ef))
      }
    }({
      vibrate: ff => {
        navigator.vibrate([...ff])
      },
      now: () => performance.now(),
      enabled: () => Ef() && bf.c.get("isTouchScreen") && bf.c.get("clientEscMenuOptions").vibration && !(0, ef.g)()
    })
  },
  40070: (ff, tf, If) => {
    If.d(tf, {
      d: () => ef,
      g: () => Lf
    });
    var bf = If(77);
    class ef {
      constructor() {
        this.value = null, this.listeners = new Set
      }
      set(ff) {
        if (ff !== this.value) {
          this.value = ff;
          for (const ff of this.listeners) ff()
        }
      }
      claim(ff) {
        return this.set(ff), () => {
          this.value === ff && this.set(null)
        }
      }
      get() {
        return this.value
      }
      subscribe(ff) {
        return this.listeners.add(ff), () => {
          this.listeners.delete(ff)
        }
      }
    }

    function Lf(ff) {
      const [tf, If] = (0, bf.useState)((() => ff.get()));
      return (0, bf.useEffect)((() => (If(ff.get()), ff.subscribe((() => {
        If(ff.get())
      })))), [ff]), tf
    }
  },
  43356: (ff, tf, If) => {
    If.d(tf, {
      b: () => Xf
    });
    var bf = If(876),
      ef = If(43133);
    const Lf = 1.2,
      nf = {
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
        Cs: .5,
        HIf: !1
      },
      Ef = {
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
        Cs: .5,
        HIf: !1
      },
      af = {
        physicsBodyDimensions: {
          width: bf.d.sz,
          height: bf.d.Dz
        },
        hitBoxDimensions: {
          width: bf.d.sz + .4,
          height: bf.d.Dz + .6
        },
        eyeHeight: bf.d.Dz * bf.d.playerEyeToHeightRatio,
        rideHeight: bf.d.Dz - .3,
        Cs: .5,
        HIf: !1
      },
      df = {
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
        Cs: .5,
        HIf: !1
      },
      sf = {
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
        Cs: .5,
        HIf: !1
      },
      Df = {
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
        Cs: .5,
        HIf: !1
      },
      zf = {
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
        Cs: .5,
        HIf: !1
      },
      uf = {
        Player: {
          defaultName: "Player",
          physicsBodyDimensions: {
            width: bf.d.sz,
            height: bf.d.Dz
          },
          hitBoxDimensions: {
            width: bf.d.sz + .4,
            height: bf.d.Dz + .6
          },
          eyeHeight: bf.d.Dz * bf.d.playerEyeToHeightRatio,
          rideHeight: bf.d.Dz - .1,
          Cs: ef.e.Cs,
          HIf: !0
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
          Cs: .5,
          HIf: !1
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
          Cs: .5,
          HIf: !1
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
          Cs: .5,
          HIf: !1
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
          Cs: .5,
          HIf: !1
        },
        Camel: {
          modelScale: Lf,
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
          Cs: .5,
          HIf: !1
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
          Cs: .5,
          HIf: !1
        },
        "Cave Golem": nf,
        "Draugr Zombie": {
          ...af,
          defaultPose: "zombie"
        },
        "Draugr Skeleton": af,
        "Frost Golem": nf,
        "Frost Zombie": {
          ...af,
          defaultPose: "zombie"
        },
        "Frost Skeleton": af,
        "Draugr Knight": {
          physicsBodyDimensions: {
            width: bf.d.sz,
            height: bf.d.Dz
          },
          hitBoxDimensions: {
            width: bf.d.sz + .4,
            height: 2.8
          },
          eyeHeight: 1.9,
          rideHeight: 1.8,
          Cs: .5,
          HIf: !1
        },
        Wolf: df,
        Bear: sf,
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
          Cs: .5,
          HIf: !1
        },
        Stag: Df,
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
          Cs: .5,
          HIf: !1
        },
        Gorilla: zf,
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
          Cs: .5,
          HIf: !1
        },
        "Draugr Huntress": af,
        "Magma Golem": nf,
        "Spirit Golem": nf,
        "Spirit Wolf": df,
        "Spirit Bear": sf,
        "Spirit Stag": Df,
        "Spirit Gorilla": zf,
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
          Cs: .5,
          HIf: !1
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
          Cs: .5,
          HIf: !1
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
          Cs: .5,
          HIf: !1
        },
        NPC: {
          physicsBodyDimensions: {
            width: bf.d.sz,
            height: bf.d.Dz
          },
          hitBoxDimensions: {
            width: bf.d.sz + .4,
            height: bf.d.Dz + .6
          },
          eyeHeight: bf.d.Dz * bf.d.playerEyeToHeightRatio,
          rideHeight: bf.d.Dz - .1,
          Cs: .5,
          HIf: !1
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
          Cs: .5,
          HIf: !1
        },
        "Bobino Musculino": {
          physicsBodyDimensions: {
            width: bf.d.sz,
            height: bf.d.Dz
          },
          hitBoxDimensions: {
            width: bf.d.sz + .4,
            height: bf.d.Dz + .6
          },
          eyeHeight: bf.d.Dz * bf.d.playerEyeToHeightRatio,
          rideHeight: bf.d.Dz - .1,
          Cs: .5,
          HIf: !1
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
          Cs: .5,
          HIf: !1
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
          Cs: .5,
          HIf: !1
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
          Cs: .5,
          HIf: !1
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
          Cs: .5,
          HIf: !1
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
          Cs: .5,
          HIf: !1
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
          Cs: .5,
          HIf: !1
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
          Cs: .5,
          HIf: !1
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
          Cs: .5,
          HIf: !1
        },
        Zombie: {
          ...af,
          defaultPose: "zombie"
        },
        Skeleton: af,
        Mummy: {
          ...af,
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
          Cs: .5,
          HIf: !1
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
          Cs: .5,
          HIf: !1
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
          Cs: .5,
          HIf: !1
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
          Cs: .5,
          HIf: !1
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
          Cs: .5,
          HIf: !1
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
          Cs: .5,
          HIf: !1
        },
        "Iron Guardian": Ef,
        "Gold Guardian": Ef,
        "Diamond Guardian": Ef,
        "Moonstone Guardian": Ef,
        "Iron Goofy Golem": Ef,
        "Gold Goofy Golem": Ef,
        "Diamond Goofy Golem": Ef,
        "Moonstone Goofy Golem": Ef,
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
          Cs: .5,
          HIf: !1
        }
      };

    function Xf(ff) {
      return uf[ff]
    }
  },
  41094: (ff, tf, If) => {
    If.d(tf, {
      c: () => bf
    });
    const bf = {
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
  39980: (ff, tf, If) => {
    If.d(tf, {
      c: () => ef,
      e: () => bf
    });
    const bf = "skyblockSkills",
      ef = "skills_test_gym"
  },
  64750: (ff, tf, If) => {
    var bf = {
      "./combat_1.png": 64753,
      "./dungeon_crumbling_crypt.png": 64758,
      "./dungeon_frozen_hollow.png": 64766,
      "./dungeon_wildwood_grove.png": 64771,
      "./dungeons.png": 64778,
      "./farming_1.png": 64787,
      "./fishing_1.png": 64790,
      "./hub.png": 64792,
      "./island.png": 64801,
      "./mining_1.png": 64803,
      "./mining_1_bridge.png": 64811,
      "./mining_1_gallery.png": 64819,
      "./mining_1_hollow.png": 64825,
      "./mining_1_village.png": 64830
    };

    function ef(ff) {
      var tf = Lf(ff);
      return If(tf)
    }

    function Lf(ff) {
      if (!If.o(bf, ff)) {
        var tf = new Error("Cannot find module '" + ff + "'");
        throw tf.code = "MODULE_NOT_FOUND", tf
      }
      return bf[ff]
    }
    ef.keys = function() {
      return Object.keys(bf)
    }, ef.resolve = Lf, ff.exports = ef, ef.id = 64750
  },
  64753: (ff, tf, If) => {
    ff.exports = If.p + "static/media/combat_1.72ac23641446e4f80923.png"
  },
  64758: (ff, tf, If) => {
    ff.exports = If.p + "static/media/dungeon_crumbling_crypt.39389aef74bd36e64180.png"
  },
  64766: (ff, tf, If) => {
    ff.exports = If.p + "static/media/dungeon_frozen_hollow.042bf06d2cfd2c68c7e6.png"
  },
  64771: (ff, tf, If) => {
    ff.exports = If.p + "static/media/dungeon_wildwood_grove.d5115bf7a4d3fc811ff4.png"
  },
  64778: (ff, tf, If) => {
    ff.exports = If.p + "static/media/dungeons.6836b40c30687755a545.png"
  },
  64787: (ff, tf, If) => {
    ff.exports = If.p + "static/media/farming_1.88c6a10630aed3ef8195.png"
  },
  64790: (ff, tf, If) => {
    ff.exports = If.p + "static/media/fishing_1.c63e97744abce5bb9af7.png"
  },
  64792: (ff, tf, If) => {
    ff.exports = If.p + "static/media/hub.2531ead8f8a327f34b1c.png"
  },
  64801: (ff, tf, If) => {
    ff.exports = If.p + "static/media/island.205bb9973a65f87b60a3.png"
  },
  64803: (ff, tf, If) => {
    ff.exports = If.p + "static/media/mining_1.98c7a7e3424532a89b98.png"
  },
  64811: (ff, tf, If) => {
    ff.exports = If.p + "static/media/mining_1_bridge.65d4e676030492359993.png"
  },
  64819: (ff, tf, If) => {
    ff.exports = If.p + "static/media/mining_1_gallery.f9f2baffc0a921cd9ffe.png"
  },
  64825: (ff, tf, If) => {
    ff.exports = If.p + "static/media/mining_1_hollow.82ed2e9c753519918230.png"
  },
  64830: (ff, tf, If) => {
    ff.exports = If.p + "static/media/mining_1_village.855cb5fdab046ca65e04.png"
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);