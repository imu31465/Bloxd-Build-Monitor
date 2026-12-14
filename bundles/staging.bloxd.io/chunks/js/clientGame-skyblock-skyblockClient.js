export const id = 34;
export const ids = [34, 67];
export const modules = {
  41701: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => xY,
      g: () => eY,
      j: () => CY,
      n: () => GY,
      p: () => fY,
      t: () => DY,
      x: () => KY
    });
    var lY = bY(38365),
      HY = bY(4196),
      vY = bY(4204),
      qY = bY(11844),
      BY = bY(1897),
      VY = bY(41315),
      yY = bY(64),
      pY = bY(84),
      ZY = bY(1418);

    function fY() {
      var YY;
      return (0, BY.f)(HY.g, (0, HY.I)()), (0, ZY.jsx)(ZY.Fragment, {
        children: null === (YY = (0, HY.I)()) || void 0 === YY ? void 0 : YY.content
      })
    }

    function CY(YY) {
      var QY;
      let {
        show: bY
      } = YY;
      (0, BY.f)(HY.g, (0, HY.I)());
      const VY = null === (QY = (0, HY.I)()) || void 0 === QY ? void 0 : QY.menu;
      return (0, yY.useEffect)((() => {
        var YY;
        bY || (null === VY || void 0 === VY || null === (YY = VY.onClose) || void 0 === YY || YY.call(VY), (0, vY.l)())
      }), [bY, VY]), (0, yY.useEffect)((() => bY ? (0, qY.f)(vY.v, vY.e) : void 0), [bY]), (0, ZY.jsx)(lY.b, {
        showing: bY,
        globallyUniqueKey: "clientGameMenu",
        children: null === VY || void 0 === VY ? void 0 : VY.content
      })
    }
    const oY = new Map;

    function FY(YY) {
      let QY = oY.get(YY);
      return QY || (QY = new VY.e, oY.set(YY, QY)), QY
    }

    function xY(YY) {
      let {
        placement: QY = "bottom"
      } = YY;
      const bY = (0, yY.useRef)(null);
      return (0, yY.useLayoutEffect)((() => FY(QY).claim(bY.current)), [QY]), (0, ZY.jsx)("div", {
        ref: bY,
        id: `clientGameHud-${QY}`,
        style: {
          display: "contents"
        }
      })
    }

    function KY(YY) {
      return (0, VY.h)(FY(YY))
    }

    function eY(YY) {
      let {
        children: QY,
        placement: bY = "bottom"
      } = YY;
      const lY = KY(bY);
      return lY ? (0, pY.createPortal)(QY, lY) : null
    }
    const DY = new VY.e;

    function GY() {
      const YY = (0, VY.h)(DY);
      return (0, ZY.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === YY ? void 0 : {
          "--top-hud-floor": `${YY}px`
        },
        children: (0, ZY.jsx)(xY, {
          placement: "topCentre"
        })
      })
    }
  },
  7507: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => xY,
      d: () => KY
    });
    var lY = bY(1391),
      HY = bY.n(lY),
      vY = bY(64),
      qY = bY(1517),
      BY = bY(7515),
      VY = bY(2503),
      yY = bY(4158),
      pY = bY(7523),
      ZY = bY(1418);
    const fY = new WeakMap;
    let CY = 0;

    function oY(YY) {
      let QY = fY.get(YY);
      return void 0 === QY && (QY = CY++, fY.set(YY, QY)), QY
    }

    function FY(YY) {
      let {
        piece: QY
      } = YY;
      return "space" === QY.kind ? (0, ZY.jsx)(ZY.Fragment, {
        children: QY.text
      }) : (0, ZY.jsx)("span", {
        className: "DialogueWord",
        style: {
          "--word-delay": `${QY.delayMs}ms`
        },
        children: (0, ZY.jsx)(BY.b, {
          text: "icon" === QY.kind ? `[[${QY.icon}]]` : QY.text
        })
      })
    }

    function xY(YY) {
      let {
        display: QY
      } = YY;
      const {
        selectedLanguage: bY
      } = (0, qY.B)(), lY = (0, vY.useMemo)((() => (0, pY.d)((0, pY.g)(QY).plan.pieces)), [QY, bY.code]);
      return (0, ZY.jsxs)("div", {
        className: HY()("Dialogue", {
          DialogueAnimateIn: !1 !== QY.animateIn
        }),
        children: [QY.speakerName && (0, ZY.jsx)(VY.b, {
          text: QY.speakerName,
          className: "DialogueSpeaker"
        }), (0, ZY.jsx)("p", {
          className: "DialogueLine",
          children: lY.map(((YY, QY) => 1 === YY.length && "space" === YY[0].kind ? YY[0].text : (0, ZY.jsx)("span", {
            className: "DialogueGlue",
            children: YY.map(((YY, QY) => (0, ZY.jsx)(FY, {
              piece: YY
            }, QY)))
          }, QY)))
        })]
      })
    }
    const KY = (0, vY.memo)((function() {
      const YY = (0, yY.k)("dialogue");
      return (0, ZY.jsx)("div", {
        className: "DialogueAnchor",
        "data-camera-keeper": "",
        role: "status",
        "aria-live": "polite",
        "aria-atomic": "true",
        children: YY && (0, ZY.jsx)(xY, {
          display: YY
        }, oY(YY))
      })
    }))
  },
  7515: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => BY
    });
    var lY = bY(64),
      HY = bY(438),
      vY = bY(2676),
      qY = bY(1418);

    function BY(YY) {
      let {
        text: QY
      } = YY;
      const bY = [];
      let BY = "";
      return (0, HY.pc)(QY).forEach(((YY, QY) => {
        if ("string" === typeof YY || !(0, vY.f)(YY.icon)) return void(BY += "string" === typeof YY ? YY : YY.icon);
        const HY = Math.max(0, BY.trimEnd().search(/\S{1,12}$/));
        bY.push((0, qY.jsxs)(lY.Fragment, {
          children: [BY.slice(0, HY), (0, qY.jsxs)("span", {
            className: "InlineIconTextGlue",
            children: [BY.slice(HY), (0, qY.jsx)("span", {
              className: "InlineIconTextIcon",
              role: "img",
              "aria-label": YY.icon,
              children: (0, qY.jsx)(vY.d, {
                itemName: YY.icon,
                amount: 0
              })
            })]
          })]
        }, QY)), BY = ""
      })), bY.push(BY), (0, qY.jsx)(qY.Fragment, {
        children: bY
      })
    }
  },
  38365: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => vY
    });
    var lY = bY(6691),
      HY = bY(6673);

    function vY(YY) {
      let {
        children: QY,
        showing: bY,
        globallyUniqueKey: vY,
        alwaysMountChildren: qY = !1,
        doGameplayStartStopOnShow: BY = !0,
        keepsMovement: VY = !1
      } = YY;
      return (0, HY.d)(!0, bY, vY, VY), (0, lY.b)(BY, bY), bY || qY ? QY : null
    }
  },
  11844: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => vY,
      f: () => HY
    });
    let lY = null;
    const HY = function(YY) {
        const QY = {
          cycle: YY,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return lY = QY, () => {
          lY === QY && (lY = null)
        }
      },
      vY = () => {
        var YY;
        return null !== (YY = lY) && void 0 !== YY && YY.canCycle() ? lY.cycle : null
      }
  },
  41385: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => HY,
      d: () => vY
    });
    const lY = new WeakMap;

    function HY(YY, QY) {
      return lY.set(YY, QY), YY
    }

    function vY(YY) {
      var QY;
      return null !== (QY = lY.get(YY)) && void 0 !== QY ? QY : null
    }
  },
  65939: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => lY
    });
    class lY {
      constructor(YY, QY, bY) {
        this.Rp = YY, this.beforeOpen = QY, this.afterClose = bY, this.open = !1, this.Sf = !1, this.snapshot = void 0, this.getSnapshot = () => this.snapshot, this.show = () => {
          this.isEnabled() && !this.Sf && (this.open = !0, this.beforeOpen(this), this.emit())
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
      closePanel(YY) {
        this.open = !1, this.onClosed(), this.emit(), this.afterClose(YY)
      }
      onClosed() {}
      dispose() {
        this.open = !1, this.emit(), this.Sf = !0
      }
      isEnabled() {
        return !0
      }
      emit() {
        this.Sf || (this.snapshot = this.buildSnapshot(), this.Rp(this.snapshot))
      }
    }
  },
  65608: (YY, QY, bY) => {
    bY.r(QY), bY.d(QY, {
      SkyblockEntityFacing: () => BY,
      needsSkyblockEntityFacing: () => qY
    });
    var lY = bY(731),
      HY = bY(3848),
      vY = bY(54398);

    function qY(YY, QY) {
      if (YY.metaInfo === lY.e || "Iron Guardian" === YY.type || "Gold Guardian" === YY.type) return !0;
      if ("Pig" === YY.type) return "sitting" === YY.pose;
      if ("Person" !== YY.meshKind || void 0 === YY.meshOpts) return !1;
      let bY = null === QY || void 0 === QY ? void 0 : QY.get(YY.meshOpts);
      if (void 0 === bY) {
        var vY, qY;
        const lY = (0, HY.k)(YY);
        bY = !1, "pig_napoleon" === (null === lY || void 0 === lY || null === (vY = lY.opts.textures) || void 0 === vY ? void 0 : vY.head) ? bY = !0 : "npc_pig_head" === (null === lY || void 0 === lY || null === (qY = lY.opts.textures) || void 0 === qY ? void 0 : qY.head) && (bY = "sitting" === lY.opts.pose || "sitting"), QY && (QY.size >= 256 && QY.clear(), QY.set(YY.meshOpts, bY))
      }
      return "sitting" === bY ? "sitting" === YY.pose : bY
    }(0, vY.h)("skyblock", ((YY, QY) => {
      QY.setFacingTolerance(qY(YY) ? 0 : null)
    }));
    class BY {
      constructor(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.api = YY, this.alsoVisit = QY, this.facing = new Set, this.nextFacing = new Set, this.meshFacingCache = new Map, this.visit = YY => {
          var QY;
          const bY = this.api.getEntityInfo(YY);
          bY && (qY(bY, this.meshFacingCache) && (this.api.setFacingTolerance(YY, 0), this.nextFacing.add(YY)), null === (QY = this.alsoVisit) || void 0 === QY || QY.call(this, YY, bY))
        }
      }
      AZ() {
        const {
          api: YY
        } = this, QY = this.nextFacing;
        YY.forEachEntity(this.visit);
        for (const bY of this.facing) QY.has(bY) || YY.setFacingTolerance(bY, null);
        this.facing.clear(), this.nextFacing = this.facing, this.facing = QY
      }
      dispose() {
        for (const YY of this.facing) this.api.setFacingTolerance(YY, null);
        this.facing.clear(), this.meshFacingCache.clear()
      }
    }
  },
  66221: (YY, QY, bY) => {
    bY.r(QY), bY.d(QY, {
      default: () => iB
    });
    var lY = bY(45544);
    const HY = "island";
    var vY = bY(66211);

    function qY(YY, QY, bY) {
      const lY = "local" === QY,
        qY = YY.background,
        VY = QY => qY ? (0, vY.d)(QY[0] - YY.mapOrigin[0], QY[2] - YY.mapOrigin[2], qY.bounds) : [50, 50],
        yY = (YY.insideDungeon ? [] : YY.landmarks).map((YY => {
          var QY, lY;
          return {
            id: YY.id,
            name: bY(YY.visited && YY.nameKey ? null !== (QY = YY.mapLabelKey) && void 0 !== QY ? QY : YY.nameKey : "skyblockGame:mapUnknown"),
            icon: YY.visited && null !== (lY = YY.icon) && void 0 !== lY ? lY : "unknown",
            visited: YY.visited,
            current: !1,
            position: VY(YY.position),
            travelKind: "landmark",
            travelId: YY.id
          }
        })),
        pY = YY.zones.map((QY => {
          var lY;
          return {
            id: QY.id,
            name: bY(QY.visited && QY.nameKey ? QY.nameKey : "skyblockGame:mapUnknown"),
            icon: QY.visited && null !== (lY = QY.icon) && void 0 !== lY ? lY : "unknown",
            visited: QY.visited,
            current: QY.id === YY.zoneId,
            position: QY.position,
            thumbnail: QY.visited ? QY.id : void 0,
            travelKind: "zone",
            travelId: QY.id
          }
        })),
        ZY = YY.insideDungeon || !qY ? [] : YY.portals.map((YY => {
          var QY;
          return {
            id: YY.id,
            name: bY(null !== (QY = YY.nameKey) && void 0 !== QY ? QY : "skyblockGame:mapUnknown"),
            icon: YY.visited ? "dungeons" === YY.destination ? "portal_orange" : "portal" : "unknown",
            visited: YY.visited,
            current: !1,
            position: VY(YY.position),
            colour: YY.colour,
            travelKind: "zone",
            travelId: YY.destination
          }
        })),
        fY = lY ? yY : pY,
        CY = fY.filter((YY => YY.visited)).length,
        oY = qY ? (qY.bounds.mapMaxX - qY.bounds.mapMinX) / (qY.bounds.mapMaxZ - qY.bounds.mapMinZ) : 2,
        FY = qY ? JSON.stringify([qY.bounds, YY.mapOrigin]) : "";
      return {
        local: lY,
        points: fY,
        portals: lY ? ZY : [],
        progress: fY.length ? bY("skyblockGame:mapDiscovered", {
          current: String(CY),
          total: String(fY.length)
        }) : null,
        percent: fY.length ? 100 * CY / fY.length : 0,
        canTravel: [...fY, ...lY ? ZY : []].some((YY => YY.visited && !YY.current)),
        noLandmarks: lY && !YY.insideDungeon && 0 === yY.length,
        background: qY ? {
          imageKey: qY.imageKey,
          fallbackImageKey: YY.zoneId,
          geometryKey: FY,
          label: bY(qY.labelKey),
          colour: qY.backgroundColour,
          ratio: oY
        } : null,
        connections: BY(YY.zones),
        minimap: qY ? {
          imageKey: qY.imageKey,
          fallbackImageKey: YY.zoneId,
          geometryKey: FY,
          label: bY(qY.labelKey),
          colour: qY.backgroundColour,
          caption: bY(YY.zoneId === HY ? "skyblockGame:zoneIsland" : qY.labelKey),
          width: (qY.bounds.mapMaxX - qY.bounds.mapMinX) / qY.minimapSpan * 100 + "%",
          height: (qY.bounds.mapMaxZ - qY.bounds.mapMinZ) / qY.minimapSpan * 100 + "%",
          markers: [...yY, ...ZY]
        } : null
      }
    }

    function BY(YY) {
      const QY = new Set;
      return YY.flatMap((bY => bY.connections.flatMap((lY => {
        const HY = YY.find((YY => YY.id === lY)),
          vY = [bY.id, lY].sort().join("|");
        return !HY || QY.has(vY) ? [] : (QY.add(vY), [{
          id: `${bY.id}-${lY}`,
          start: bY.position,
          end: HY.position,
          explored: bY.visited && HY.visited
        }])
      }))))
    }
    var VY = bY(65939);
    class yY extends VY.d {}
    const pY = "skyblockMapView";
    class ZY extends yY {
      constructor(YY, QY, bY) {
        let HY = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {},
          vY = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {},
          qY = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Date.now;
        super(YY, HY, vY), this.requestTravel = QY, this.translate = bY, this.now = qY, this.entities = [], this.map = null, this.tab = "local", this.pending = null, this.nextRequestId = 0, this.feedbackKey = "", this.snapshot = {
          presentation: null,
          enabled: !1,
          open: !1,
          tab: "local",
          map: null,
          pending: !1,
          feedback: ""
        }, this.showLocal = () => {
          this.selectTab("local"), this.show()
        }, this.selectTab = YY => {
          this.tab = YY, this.feedbackKey = "", this.emit()
        }, this.travel = (YY, QY) => {
          if (!this.map || this.pending || this.Sf) return;
          const bY = ("zone" === YY ? this.map.zones : this.map.landmarks).find((YY => YY.id === QY));
          if (bY) {
            if (this.map.insideDungeon) this.feedbackKey = "skyblockGame:mapDungeonTravelDisabled";
            else if ("fastTravelEnabled" in bY && !bY.fastTravelEnabled) this.feedbackKey = "skyblockGame:mapLandmarkTravelDisabled";
            else if (bY.visited)
              if ("zone" === YY && QY === this.map.zoneId) this.feedbackKey = "skyblockGame:mapAlreadyHere";
              else {
                const bY = ++this.nextRequestId;
                this.pending = {
                  requestId: bY,
                  expiresAt: this.now() + lY.c
                }, this.feedbackKey = "skyblockGame:mapTravelling", this.requestTravel({
                  mapTravelKind: YY,
                  mapTravelTargetId: QY,
                  mapTravelRequestId: bY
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
      setTranslator(YY) {
        this.translate = YY, this.emit()
      }
      eZ(YY) {
        var QY;
        if (!this.Sf)
          if ("entities" !== YY.kind)
            if ("open" !== YY.kind) {
              var bY, lY;
              if ("snapshot" === YY.kind)(null === (bY = YY.snapshot) || void 0 === bY ? void 0 : bY.zoneId) !== (null === (lY = this.map) || void 0 === lY ? void 0 : lY.zoneId) && (this.pending = null, this.feedbackKey = ""), this.map = YY.snapshot, !this.map && this.open && this.close();
              else if ("travelQueued" === YY.kind) {
                var HY;
                YY.requestId === (null === (HY = this.pending) || void 0 === HY ? void 0 : HY.requestId) && (this.pending.expiresAt = 1 / 0, this.close())
              } else if (YY.requestId === (null === (QY = this.pending) || void 0 === QY ? void 0 : QY.requestId)) {
                var vY;
                this.pending = null, this.feedbackKey = null !== (vY = YY.errorKey) && void 0 !== vY ? vY : "", null === YY.errorKey && this.close()
              }
              this.emit()
            } else this.show();
        else this.entities = YY.entities
      }
      AZ() {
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
          presentation: this.map ? qY(this.map, this.tab, this.translate) : null,
          enabled: this.isEnabled(),
          open: this.open,
          tab: this.tab,
          map: this.map,
          pending: null !== this.pending,
          feedback: this.feedbackKey ? this.translate(this.feedbackKey) : ""
        }
      }
    }
    var fY = bY(446);
    const CY = 67.5 * Math.PI / 180;

    function oY(YY, QY) {
      const bY = Math.abs(YY);
      if (bY > CY || QY.trackHalfWidth <= 0) return null;
      const lY = QY.trackHalfWidth,
        HY = QY.screenHalfWidth / (QY.tanHalfFovX * Math.max(.5, Math.cos(QY.pitch))),
        vY = Math.min(Math.atan(.6 * lY / HY), .75 * CY),
        qY = HY * Math.tan(vY);
      let BY;
      if (bY <= vY) BY = HY * Math.tan(bY);
      else {
        const YY = CY - vY,
          QY = Math.max(0, HY * YY / (Math.cos(vY) ** 2 * (lY - qY)) - 1),
          VY = (bY - vY) / YY;
        BY = qY + (lY - qY) * (1 + QY) * VY / (1 + QY * VY)
      }
      return 50 + Math.sign(YY) * BY * 50 / lY
    }
    class FY {
      constructor(YY, QY) {
        this.map = YY, this.visited = QY, this.id = void 0, this.enabled = !0, this.range = 96, this.limit = 40, this.id = QY ? "landmarks" : "unknownLandmarks"
      }
      getPoints() {
        const YY = this.map.getSnapshot().map;
        return !YY || YY.insideDungeon ? [] : YY.landmarks.filter((YY => YY.visited === this.visited)).map((YY => {
          var QY, bY;
          return {
            id: `landmark:${YY.id}`,
            position: YY.position,
            icon: null !== (QY = YY.icon) && void 0 !== QY ? QY : "unknown",
            nameKey: null !== (bY = YY.nameKey) && void 0 !== bY ? bY : "skyblockGame:compassUnknown",
            kind: this.visited ? "landmark" : "unknown"
          }
        }))
      }
    }
    class xY {
      constructor(YY, QY, bY, lY) {
        this.map = YY, this.kind = QY, this.position = bY, this.alive = lY, this.id = void 0, this.enabled = !0, this.range = void 0, this.limit = void 0, this.id = QY, this.range = "enemy" === QY ? 48 : 64, this.limit = 12
      }
      PD(YY) {
        if ("enemy" !== this.kind || this.alive(YY.wv)) return this.position(YY.wv)
      }
      getPoints() {
        const YY = [];
        for (const lY of this.map.getEntities()) {
          if (lY.kind !== this.kind || "enemy" === this.kind && !this.alive(lY.compassEntityId)) continue;
          const HY = this.position(lY.compassEntityId);
          var QY, bY;
          if (HY) YY.push({
            id: `${this.kind}:${lY.compassEntityId}`,
            wv: lY.compassEntityId,
            kind: this.kind,
            icon: null !== (QY = lY.icon) && void 0 !== QY ? QY : lY.npcSkin ? `npc_${lY.npcSkin}` : this.kind,
            displayName: lY.displayName,
            position: HY,
            nameKey: null !== (bY = lY.nameKey) && void 0 !== bY ? bY : "enemy" === this.kind ? "skyblockGame:compassEnemy" : "skyblockGame:compassNpc"
          })
        }
        return YY
      }
    }
    class KY {
      constructor(YY) {
        this.map = YY, this.id = "portals", this.enabled = !0, this.range = 96, this.limit = 12
      }
      getPoints() {
        const YY = this.map.getSnapshot().map;
        return !YY || YY.insideDungeon ? [] : YY.portals.map((YY => {
          var QY;
          return {
            id: "portal:" + YY.id,
            kind: "portal",
            position: YY.position,
            nameKey: null !== (QY = YY.nameKey) && void 0 !== QY ? QY : "skyblockGame:compassUnvisitedZone",
            icon: YY.visited ? "dungeons" === YY.destination ? "portal_orange" : "portal" : "unknown",
            colour: YY.colour
          }
        }))
      }
    }
    class eY {
      constructor(YY) {
        this.target = YY, this.id = "quest", this.enabled = !0, this.range = 1 / 0, this.limit = 1
      }
      getPoints() {
        const YY = this.target();
        return YY ? [{
          id: "quest",
          kind: "quest",
          icon: "quest",
          position: YY.position,
          nameKey: YY.nameKey
        }] : []
      }
    }

    function DY(YY, QY, bY) {
      let lY = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : YY.position;
      const HY = lY[0] - QY[0],
        vY = lY[2] - QY[2];
      return {
        ...YY,
        position: lY,
        offset: fY.d.computeShortestRotation(bY, (0, fY.Fb)([HY, 0, vY])),
        distance: Math.hypot(HY, lY[1] - QY[1], vY)
      }
    }
    let GY;

    function AY(YY, QY) {
      var bY;
      return (null === (bY = GY) || void 0 === bY ? void 0 : bY.locale) !== QY && (GY = {
        locale: QY,
        near: new Intl.NumberFormat(QY, {
          minimumFractionDigits: 1,
          maximumFractionDigits: 1
        }),
        far: new Intl.NumberFormat(QY, {
          minimumFractionDigits: 0,
          maximumFractionDigits: 0
        })
      }), (YY < 10 ? GY.near : GY.far).format(YY)
    }
    class LY {
      constructor() {
        this.providers = new Map, this.candidates = [], this.refreshAt = 0
      }
      register(YY) {
        return this.providers.set(YY.id, YY), this.refreshAt = 0, () => {
          this.providers.get(YY.id) === YY && (this.providers.delete(YY.id), this.refreshAt = 0)
        }
      }
      frame(YY, QY, bY) {
        if (bY >= this.refreshAt) {
          this.refreshAt = bY + 200, this.candidates = [];
          for (const QY of this.providers.values()) {
            if (!QY.enabled) continue;
            const bY = QY.getPoints().map((QY => {
              const bY = QY.position;
              return {
                point: QY,
                distance: Math.hypot(bY[0] - YY[0], bY[1] - YY[1], bY[2] - YY[2])
              }
            })).filter((YY => YY.distance <= QY.range)).sort(((YY, QY) => YY.distance - QY.distance)).slice(0, QY.limit);
            for (const {
                point: YY
              }
              of bY) this.candidates.push({
              provider: QY,
              point: YY
            })
          }
        }
        const lY = [];
        for (const {
            point: HY,
            provider: vY
          }
          of this.candidates) {
          if (!vY.enabled) continue;
          const bY = vY.PD ? vY.PD(HY) : HY.position;
          if (bY) {
            const vY = DY(HY, YY, QY, bY);
            Math.abs(vY.offset) <= CY && lY.push(vY)
          }
        }
        return lY
      }
      dispose() {
        this.providers.clear(), this.candidates = []
      }
    }
    var mY = bY(4204),
      PY = bY(64);
    const rY = [{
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
      jY = rY.length;

    function cY(YY) {
      return YY >= jY ? 1 : YY + 1
    }
    const hY = "skyblockQuests",
      wY = Object.freeze({
        easy: "skyblockGame:difficultyEasy",
        medium: "skyblockGame:difficultyMedium",
        hard: "skyblockGame:difficultyHard",
        insane: "skyblockGame:difficultyInsane"
      }),
      dY = Object.freeze({
        easy: "#77b326",
        medium: "#eac03d",
        hard: "#df7622",
        insane: "#e74d4d"
      });

    function gY(YY) {
      let QY = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      const bY = Math.max(0, Math.floor(YY)),
        lY = Math.floor(bY % 1e3 / 100),
        HY = Math.floor(bY / 1e3),
        vY = HY % 60,
        qY = Math.floor(HY / 60),
        BY = qY % 60,
        VY = Math.floor(qY / 60),
        yY = YY => YY < 10 ? `0${YY}` : String(YY),
        pY = QY ? `.${lY}` : "";
      return VY > 0 ? `${VY}:${yY(BY)}:${yY(vY)}${pY}` : `${BY}:${yY(vY)}${pY}`
    }
    const zY = "skyblockDevQuests",
      iY = "none",
      uY = {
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
      OY = "Compressed Messy Stone",
      WY = {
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
      tY = ["Stone", "Diorite", "Andesite", "Granite"],
      EY = new Set(tY),
      UY = (Object.keys(WY), {
        "Pure Coal Ore": "Coal Ore",
        "Pure Iron Ore": "Iron Ore",
        "Pure Gold Ore": "Gold Ore",
        "Pure Diamond Ore": "Diamond Ore",
        "Pure Moonstone Ore": "Moonstone Ore"
      });
    const NY = ["Magmasteel Helmet", "Magmasteel Chestplate", "Magmasteel Gauntlets", "Magmasteel Leggings", "Magmasteel Boots"];

    function IY(YY, QY) {
      const bY = Math.floor(5 * YY / (2 * QY + 1));
      return Math.min(4, Math.max(0, bY))
    }
    var sY = bY(769);
    var nY = bY(41237);
    var MY = bY(65583),
      aY = bY(4196),
      XY = bY(18),
      TY = bY(12062);
    const RY = ["foraging", "combat", "mining", "farming", "fishing", "exploration"],
      SY = 1e3;

    function JY(YY) {
      return Math.max(0, YY)
    }

    function kY(YY) {
      return 1 + .01 * JY(YY)
    }

    function YQ(YY) {
      return 1 + .005 * JY(YY)
    }

    function QQ(YY) {
      return 1 + .005 * JY(YY)
    }

    function bQ(YY) {
      return .01 * JY(YY)
    }

    function lQ(YY) {
      return 150 / (150 + JY(YY))
    }

    function HQ(YY) {
      return 1 + .002 * JY(YY)
    }

    function vQ(YY) {
      return Math.round(10 * YY) / 10
    }

    function qQ(YY, QY) {
      switch (YY) {
        case "foraging":
          return {
            translationKey: "skyblockGame:foragingBenefit", percent: vQ(100 * (YQ(QY) - 1))
          };
        case "combat":
          return {
            translationKey: "skyblockGame:combatBenefit", percent: vQ(100 * (kY(QY) - 1))
          };
        case "mining":
          return {
            translationKey: "skyblockGame:miningBenefit", percent: vQ(100 * (QQ(QY) - 1))
          };
        case "farming":
          return {
            translationKey: "skyblockGame:farmingBenefit", percent: vQ(100 * bQ(QY))
          };
        case "fishing":
          return {
            translationKey: "skyblockGame:fishingBenefit", percent: vQ(100 * (1 - lQ(QY)))
          };
        case "exploration":
          return {
            translationKey: "skyblockGame:explorationBenefit", percent: vQ(100 * (HQ(QY) - 1))
          }
      }
    }

    function BQ(YY) {
      return "farming" === YY ? 200 : 100
    }

    function VQ(YY, QY) {
      if (!Number.isSafeInteger(YY) || YY < 0) throw new Error("Skill XP must be a non-negative safe integer");
      const bY = BQ(QY),
        lY = YY => function(YY, QY) {
          return BQ(YY) * QY * (QY + 1) / 2
        }(QY, YY);
      let HY = Math.min(SY, Math.floor((Math.sqrt(8 * YY / bY + 1) - 1) / 2));
      return HY < SY && lY(HY + 1) <= YY ? HY++ : lY(HY) > YY && HY--, {
        totalXp: YY,
        level: HY,
        xpIntoLevel: YY - lY(HY),
        xpForNextLevel: HY === SY ? null : bY * (HY + 1)
      }
    }
    const yQ = new Set(["Apple Block", "Plum Block", "Coconut Block", "Pear Block", "Cherry Block", "Mango Block", "Banana Block"]);

    function pQ(YY) {
      return yQ.has(YY)
    }
    const ZQ = new Set(fY.ub);

    function fQ(YY) {
      return ZQ.has(YY)
    }
    new Set(["Watermelon", "Melon", "Wheat|FreshlyGrown", "Rice|FreshlyGrown", "Corn Plant|FreshlyGrown", "Chili Pepper Plant|FreshlyGrown", "Chili Pepper Plant|Lava|FreshlyGrown", "Tomato Plant|FreshlyGrown", "Tomato Plant|Top|FreshlyGrown", "Carrot Plant|FreshlyGrown", "Potato Plant|FreshlyGrown", "Sugar Cane Plant|FreshlyGrown", "Sugar Cane Plant|Top|FreshlyGrown", "Coffee Plant|FreshlyGrown", "Lettuce Plant|FreshlyGrown", "Cauliflower Plant|FreshlyGrown", "Parsnip Plant|FreshlyGrown", "Red Cabbage Plant|FreshlyGrown", "Beetroot Plant|FreshlyGrown"]);
    const CQ = {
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
      oQ = {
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
      FQ = {
        ...oQ,
        ...Object.fromEntries(Object.entries(UY).map((YY => {
          let [QY, bY] = YY;
          return [QY, 9 * oQ[bY]]
        })))
      },
      xQ = {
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
      KQ = {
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
    const eQ = {
        foraging: "Iron Axe",
        combat: "Iron Sword",
        mining: "Iron Pickaxe",
        farming: "Iron Hoe",
        fishing: "Rusty Rod",
        exploration: "Compass"
      },
      DQ = {
        foraging: [80, 220, 100],
        combat: [240, 70, 70],
        mining: [60, 220, 240],
        farming: [245, 220, 60],
        fishing: [70, 120, 245],
        exploration: [255, 180, 70]
      };

    function GQ(YY) {
      return `rgb(${DQ[YY].join(", ")})`
    }

    function AQ(YY, QY, bY) {
      if (!bY) return YY(QY);
      const lY = {};
      for (const [HY, vY] of Object.entries(bY)) lY[HY] = "string" === typeof vY ? vY : YY(vY.translationKey);
      return YY(QY, lY)
    }
    class LQ {
      constructor(YY, QY) {
        this.now = YY, this.getJournal = QY, this.pending = [], this.current = null, this.followUp = null, this.shownAt = 0, this.expiresAt = 0, this.token = 0, this.held = !1, this.onShown = () => {}
      }
      enqueue(YY) {
        const QY = mQ(YY);
        if (QY) this.pending.push(YY);
        else {
          const QY = this.pending.findIndex(mQ);
          this.pending.splice(-1 === QY ? this.pending.length : QY, 0, YY)
        }
        return (null === this.current || null !== this.followUp && !QY) && (this.advance(), !0)
      }
      setHeld(YY) {
        return this.held = YY, !YY && null === this.current && this.pending.length > 0 && (this.advance(), !0)
      }
      AZ() {
        const YY = this.getJournal(),
          QY = this.followUp;
        if (null !== this.current && this.now() >= this.expiresAt) return this.showFollowUp(null === QY ? this.findFollowUp(this.current) : null), !0;
        if ("explore" === (null === QY || void 0 === QY ? void 0 : QY.kind) && YY && YY.active.length > 0) return this.showFollowUp(this.findFollowUp(this.current)), !0;
        if ("step" === (null === QY || void 0 === QY ? void 0 : QY.kind)) {
          const YY = this.findFollowUp(this.current);
          if ("step" !== (null === YY || void 0 === YY ? void 0 : YY.kind) || YY.questId !== QY.questId || YY.step.id !== QY.step.id) return this.showFollowUp(YY, this.expiresAt), !0
        }
        return !1
      }
      clear() {
        this.pending = [], this.current = null, this.followUp = null, this.expiresAt = 0
      }
      getView(YY, QY, bY) {
        var lY, HY, vY, qY;
        if (null === this.current) return null;
        if ("skillLevel" === this.current.questCompletionKind) return this.getSkillLevelView(this.current, YY, bY);
        if ("landmark" === this.current.questCompletionKind) return this.getLandmarkView(this.current, YY);
        if ("npcNote" === this.current.questCompletionKind) return this.getNpcNoteView(this.current, YY, QY);
        const {
          questCompletionKind: BY,
          questCompletionNameKey: VY
        } = this.current, yY = "step" === this.current.questCompletionKind ? this.current.questCompletionNameParams : void 0, pY = "quest" === this.current.questCompletionKind ? this.current.questCompletionCoins : 0, ZY = "step" === (null === (lY = this.followUp) || void 0 === lY ? void 0 : lY.kind) ? this.followUp : null, fY = "explore" === (null === (HY = this.followUp) || void 0 === HY ? void 0 : HY.kind);
        let CY;
        return CY = fY ? YY("skyblockGame:questExploreTitle") : null !== ZY ? "quest" === BY ? YY("skyblockGame:questNextQuestTitle", {
          quest: YY(ZY.questNameKey)
        }) : YY("skyblockGame:questNextStepTitle") : YY("started" === BY ? "skyblockGame:questStartedTitle" : "quest" === BY ? "skyblockGame:questCompletedTitle" : "skyblockGame:subquestCompletedTitle"), {
          token: this.token,
          kind: null === this.followUp ? BY : "step",
          phase: null === this.followUp ? "completion" : "next",
          title: CY,
          name: fY ? QY("skyblockGame:questExploreName") : null !== ZY ? AQ(QY, ZY.step.nameKey, ZY.step.nameParams) : AQ(QY, VY, yY),
          description: fY ? QY("skyblockGame:questExploreDescription") : null === ZY ? null : AQ(QY, ZY.step.descriptionKey, ZY.step.descriptionParams),
          reward: null === this.followUp && pY > 0 ? QY("skyblockGame:questCoinRewardSuffix", {
            amount: pY.toLocaleString(bY)
          }) : null,
          iconItem: null !== (vY = null === ZY || void 0 === ZY ? void 0 : ZY.step.questIconItem) && void 0 !== vY ? vY : null,
          accent: null,
          durationMs: this.expiresAt - this.shownAt,
          waypointNameKey: null !== ZY && (null === (qY = this.getJournal()) || void 0 === qY ? void 0 : qY.trackedQuestId) === ZY.questId ? ZY.step.nameKey : null
        }
      }
      getSkillLevelView(YY, QY, bY) {
        let {
          skill: lY,
          beforeLevel: HY,
          level: vY
        } = YY;
        const qY = qQ(lY, HY),
          BY = qQ(lY, vY);
        return {
          token: this.token,
          kind: "skillLevel",
          phase: "completion",
          title: QY(`skyblockGame:${lY}`),
          name: QY("skyblockGame:skillLevelUp", {
            to: vY.toLocaleString(bY)
          }),
          description: qY.percent === BY.percent ? null : QY(`${BY.translationKey}Change`, {
            before: qY.percent.toLocaleString(bY),
            after: BY.percent.toLocaleString(bY)
          }),
          reward: null,
          iconItem: eQ[lY],
          accent: GQ(lY),
          durationMs: this.expiresAt - this.shownAt,
          waypointNameKey: null
        }
      }
      getLandmarkView(YY, QY) {
        let {
          landmarkNameKey: bY
        } = YY;
        return {
          token: this.token,
          kind: "landmark",
          phase: "completion",
          title: QY("skyblockGame:landmarkDiscovered"),
          name: QY(bY),
          description: null,
          reward: null,
          iconItem: null,
          accent: null,
          durationMs: this.expiresAt - this.shownAt,
          waypointNameKey: null
        }
      }
      getNpcNoteView(YY, QY, bY) {
        let {
          titleKey: lY,
          textKey: HY,
          params: vY = {},
          nameKeys: qY = {},
          iconItem: BY = null
        } = YY;
        const VY = {
          ...vY
        };
        for (const [yY, pY] of Object.entries(qY)) VY[yY] = QY(pY);
        return {
          token: this.token,
          kind: "npcNote",
          phase: "completion",
          title: QY(lY),
          name: bY(HY, VY),
          description: null,
          reward: null,
          iconItem: BY,
          accent: null,
          durationMs: this.expiresAt - this.shownAt,
          waypointNameKey: null
        }
      }
      durationMs() {
        var YY;
        if (null !== this.followUp) return 5600;
        switch (null === (YY = this.current) || void 0 === YY ? void 0 : YY.questCompletionKind) {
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
      showFollowUp(YY, QY) {
        null === YY || this.held ? this.advance() : (this.followUp = YY, this.token++, this.shownAt = this.now(), this.expiresAt = null !== QY && void 0 !== QY ? QY : this.shownAt + this.durationMs())
      }
      findFollowUp(YY) {
        var QY;
        const bY = this.getJournal();
        if (!bY || this.hasPendingQuestPopup() || mQ(YY)) return null;
        const lY = "started" === YY.questCompletionKind ? bY.active.some((QY => QY.id === YY.questCompletionQuestId)) : "quest" === YY.questCompletionKind ? bY.completed.some((QY => QY.id === YY.questCompletionQuestId)) : [...bY.active, ...bY.completed].some((QY => QY.id === YY.questCompletionQuestId && QY.subquests.some((QY => QY.id === YY.questCompletionStepId && "completed" === QY.status))));
        if (!lY) return null;
        if ("quest" === YY.questCompletionKind && 0 === bY.active.length && !this.hasPendingQuestPopup()) return {
          kind: "explore"
        };
        const HY = bY.active.find((YY => YY.id === bY.trackedQuestId)),
          vY = null !== (QY = null === HY || void 0 === HY ? void 0 : HY.subquests.find((YY => "ready" === YY.status))) && void 0 !== QY ? QY : null === HY || void 0 === HY ? void 0 : HY.subquests.find((YY => "active" === YY.status));
        return vY ? {
          kind: "step",
          questId: HY.id,
          questNameKey: HY.nameKey,
          step: vY
        } : null
      }
      hasPendingQuestPopup() {
        return this.pending.some((YY => !mQ(YY)))
      }
      advance() {
        var YY;
        this.current = this.held ? null : null !== (YY = this.pending.shift()) && void 0 !== YY ? YY : null, this.followUp = null, null !== this.current && (this.token++, this.shownAt = this.now(), this.expiresAt = this.shownAt + this.durationMs(), this.onShown(this.current.questCompletionKind))
      }
    }

    function mQ(YY) {
      return PQ(YY.questCompletionKind)
    }

    function PQ(YY) {
      return "skillLevel" === YY || "landmark" === YY || "npcNote" === YY
    }
    var rQ = bY(65978),
      jQ = bY(66029),
      cQ = bY(65752),
      hQ = bY(3862);
    const wQ = [{
      lobes: [3, 4],
      amount: [.04, .055]
    }, {
      lobes: [5, 6, 7],
      amount: [.025, .035]
    }];

    function dQ(YY) {
      const QY = new hQ.k(YY);
      return {
        radius: 45,
        squareness: 3,
        wobbles: wQ.map((YY => {
          let {
            lobes: bY,
            amount: lY
          } = YY;
          return {
            lobes: bY[Math.floor(QY.next() * bY.length)],
            amount: lY[0] + QY.next() * (lY[1] - lY[0]),
            phase: 2 * QY.next() * Math.PI
          }
        })),
        samples: 160
      }
    }

    function gQ(YY) {
      let {
        radius: QY,
        squareness: bY,
        wobbles: lY,
        samples: HY
      } = YY;
      const vY = [];
      for (let qY = 0; qY < HY; qY++) {
        const YY = 2 * Math.PI * qY / HY,
          BY = Math.cos(YY),
          VY = Math.sin(YY),
          yY = QY * (Math.abs(BY) ** bY + Math.abs(VY) ** bY) ** (-1 / bY) * lY.reduce(((QY, bY) => {
            let {
              lobes: lY,
              amount: HY,
              phase: vY
            } = bY;
            return QY + HY * Math.sin(lY * YY + vY)
          }), 1);
        vY.push(`${(50+yY*BY).toFixed(2)} ${(50+yY*VY).toFixed(2)}`)
      }
      return `M${vY.join("L")}Z`
    }
    var zQ = bY(4630);
    const iQ = ".InGameHeaderContainer, .TopRightElementsLeft > :not(.TopRightAlerts), .TopRightAlerts > *, .TopRightElementsRight > *, .MiddleTextTopContainer";
    class uQ {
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
        }, this.stopLayout = null, this.stopWaypoint = null, this.stopWaypointOrigin = null, this.waypointOriginToken = null, this.waypointLaunch = null, this.markers = new Map, this.cardinals = [], this.frame = null, this.Sf = !1, this.mountCompass = YY => {
          var QY;
          if (null === (QY = this.stopLayout) || void 0 === QY || QY.call(this), this.stopLayout = null, this.markers.clear(), this.cardinals = [], this.compass = null, !YY || this.Sf) return;
          const bY = YY.querySelector(".SkyblockCompassTrack");
          this.compass = {
            root: YY,
            track: bY,
            label: YY.querySelector(".SkyblockCompassLabel")
          }, bY.replaceChildren();
          for (let HY = 0; HY < 4; HY++) {
            const YY = document.createElement("span");
            YY.className = "SkyblockCompassCardinal", bY.appendChild(YY), this.cardinals.push(YY)
          }
          const lY = (0, cQ.b)(iQ, [YY], this.layout);
          this.stopLayout = () => {
            lY(), bY.replaceChildren()
          }, this.render(this.frame)
        }, this.mountTerrain = YY => {
          this.terrain = this.Sf ? null : YY, this.render(this.frame)
        }, this.mountMinimapSearchArea = YY => {
          this.mountSearchArea("minimap", YY)
        }, this.mountMapSearchArea = YY => {
          this.mountSearchArea("map", YY)
        }, this.mountPlayer = YY => {
          this.player = this.Sf ? null : YY, this.render(this.frame)
        }, this.mountWaypoint = YY => {
          var QY, bY;
          if (null === (QY = this.stopWaypoint) || void 0 === QY || QY.call(this), this.stopWaypoint = null, this.waypoint = null, this.markerIcon = null, !YY || this.Sf) return;
          const lY = YY.querySelector(".SkyblockQuestWaypointMarker");
          lY.replaceChildren((0, jQ.d)("quest")), this.markerIcon = "quest", this.waypoint = {
            root: YY,
            marker: lY,
            clip: YY.querySelector(".SkyblockQuestWaypointTextClip"),
            text: YY.querySelector(".SkyblockQuestWaypointText"),
            label: YY.querySelector(".SkyblockQuestWaypointLabel"),
            distance: YY.querySelector(".SkyblockQuestWaypointDistance"),
            hint: YY.querySelector(".SkyblockQuestWaypointHint")
          };
          const HY = () => {
              this.waypointMarkerSize = {
                width: lY.offsetWidth,
                height: lY.offsetHeight
              }, this.waypointInset = {
                x: lY.offsetWidth / 2 + 8,
                top: lY.offsetHeight + 8,
                bottom: 8
              }
            },
            vY = new ResizeObserver((() => {
              HY(), this.render(this.frame)
            }));
          vY.observe(lY, {
            box: "border-box"
          });
          const qY = () => {
            this.viewport = {
              width: window.innerWidth,
              height: window.innerHeight
            }
          };
          window.addEventListener("resize", qY), null === (bY = window.visualViewport) || void 0 === bY || bY.addEventListener("resize", qY), this.stopWaypoint = () => {
            var YY;
            vY.disconnect(), window.removeEventListener("resize", qY), null === (YY = window.visualViewport) || void 0 === YY || YY.removeEventListener("resize", qY)
          }, qY(), HY(), this.render(this.frame)
        }, this.mountWaypointOrigin = YY => {
          var QY;
          if (null === (QY = this.stopWaypointOrigin) || void 0 === QY || QY.call(this), this.stopWaypointOrigin = null, this.waypointLaunch = null, this.waypointOriginToken = YY && !this.Sf ? Number(YY.dataset.notificationToken) : null, YY && !this.Sf && !(0, zQ.e)()) {
            const QY = {
              nameKey: YY.dataset.waypointNameKey,
              x: 0,
              y: 0,
              startedAt: null
            };
            this.waypointLaunch = QY;
            const bY = () => {
                const bY = YY.getBoundingClientRect();
                QY.x = (bY.left + bY.width / 2) / window.innerWidth * 100, QY.y = (bY.top + bY.height / 2) / window.innerHeight * 100
              },
              lY = new ResizeObserver(bY);
            lY.observe(YY.parentElement), lY.observe(YY), window.addEventListener("resize", bY), this.stopWaypointOrigin = () => {
              lY.disconnect(), window.removeEventListener("resize", bY)
            }, bY()
          }
          this.render(this.frame)
        }, this.layout = () => {
          if (!this.compass) return;
          const YY = this.compass.root,
            QY = getComputedStyle(YY),
            bY = getComputedStyle(document.documentElement),
            lY = parseFloat(bY.fontSize),
            HY = parseFloat(QY.getPropertyValue("--compass-icon-size")) * lY,
            vY = "1" === QY.getPropertyValue("--compass-fit-top").trim(),
            qY = vY ? 1 : 8,
            BY = Array.from(document.querySelectorAll(iQ), (YY => {
              var QY;
              return (null !== (QY = YY.querySelector(".MiddleTextTop")) && void 0 !== QY ? QY : YY).getBoundingClientRect()
            })).filter((YY => YY.width > 0 && YY.height > 0));
          let VY = (parseFloat(bY.getPropertyValue("--notchTop")) || 0) + qY,
            yY = "";
          if (vY) {
            const QY = window.innerWidth / 2,
              bY = YY.getBoundingClientRect().height,
              vY = [VY, ...BY.map((YY => Math.max(VY, YY.bottom + qY)))].sort(((YY, QY) => YY - QY));
            for (const YY of vY) {
              let vY = QY - 8;
              for (const lY of BY) lY.bottom + qY <= YY || lY.top >= YY + bY + qY || (vY = Math.min(vY, lY.right <= QY ? QY - lY.right - 8 : lY.left - QY - 8));
              const pY = 2 * vY - HY;
              if (pY >= 16 * lY) {
                yY = `${pY}px`, VY = YY;
                break
              }
            }
          }
          YY.style.maxWidth !== yY && (YY.style.maxWidth = yY);
          const pY = YY.getBoundingClientRect(),
            ZY = this.compassSize.trackHalfWidth;
          if (pY.width > 0) {
            const YY = this.compass.track.getBoundingClientRect();
            this.compassSize = {
              trackHalfWidth: YY.width / 2,
              screenHalfWidth: window.innerWidth / 2
            }, this.compassSpacing = 4 * HY / YY.width
          }
          if (!yY)
            for (const fY of BY) fY.right > pY.left - 8 && fY.left < pY.right + 8 && (VY = Math.max(VY, fY.bottom + qY));
          YY.style.top = `${VY}px`, this.compassSize.trackHalfWidth !== ZY && this.render(this.frame)
        }
      }
      mountSearchArea(YY, QY) {
        this.searchAreas[YY] = this.Sf ? null : QY, this.render(this.frame)
      }
      render(YY) {
        if (this.Sf) return;
        if (this.frame = YY, this.compass && (OQ(this.compass.root, !YY), YY)) {
          const QY = this.compassSize.trackHalfWidth / 50;
          YY.compass.cardinals.forEach(((YY, bY) => {
            const lY = this.cardinals[bY];
            lY.textContent !== YY.name && (lY.textContent = YY.name), OQ(lY, YY.hidden), lY.style.translate = YY.left * QY + "px"
          }));
          const bY = new Set;
          YY.compass.markers.forEach(((lY, HY) => {
            var vY;
            bY.add(lY.id);
            let qY = this.markers.get(lY.id);
            qY || (qY = document.createElement("span"), qY.className = "SkyblockCompassMarker", this.markers.set(lY.id, qY), this.compass.track.appendChild(qY)), qY.dataset.icon !== lY.icon && (qY.dataset.icon = lY.icon, qY.replaceChildren((0, jQ.d)(lY.icon))), qY.style.color = null !== (vY = lY.colour) && void 0 !== vY ? vY : "", qY.style.translate = lY.left * QY + "px", qY.style.zIndex = String(YY.compass.markers.length - HY), qY.title !== lY.name && (qY.title = lY.name)
          }));
          for (const [YY, lY] of this.markers) bY.has(YY) || (lY.remove(), this.markers.delete(YY));
          this.compass.label.textContent !== YY.compass.label && (this.compass.label.textContent = YY.compass.label)
        }
        this.terrain && (OQ(this.terrain, !(null !== YY && void 0 !== YY && YY.minimap)), null !== YY && void 0 !== YY && YY.minimap && (this.terrain.style.transform = YY.minimap.transform, this.terrain.style.setProperty("--minimap-icon-rotation", YY.minimap.iconRotation)));
        const QY = null === YY || void 0 === YY ? void 0 : YY.searchArea;
        for (const bY of [this.searchAreas.minimap, this.searchAreas.map])
          if (bY && (OQ(bY, !QY), QY)) {
            if (this.searchAreaPath.seed !== QY.shapeSeed && (this.searchAreaPath = {
                seed: QY.shapeSeed,
                d: gQ(dQ(QY.shapeSeed))
              }), bY.dataset.shapeSeed !== QY.shapeSeed) {
              bY.dataset.shapeSeed = QY.shapeSeed;
              for (const YY of bY.querySelectorAll("path")) YY.setAttribute("d", this.searchAreaPath.d)
            }
            bY.style.left = `${QY.left}%`, bY.style.top = `${QY.top}%`, bY.style.width = `${QY.width}%`, bY.style.height = `${QY.height}%`
          } if (this.player && (OQ(this.player, !(null !== YY && void 0 !== YY && YY.player) || YY.player.hidden), null !== YY && void 0 !== YY && YY.player && (this.player.style.left = `${YY.player.left}%`, this.player.style.top = `${YY.player.top}%`, this.player.style.setProperty("--map-player-rotation", YY.player.rotation))), this.waypoint) {
          const {
            root: QY,
            marker: bY,
            clip: lY,
            text: HY,
            label: vY,
            distance: qY,
            hint: BY
          } = this.waypoint, VY = !(null !== YY && void 0 !== YY && YY.waypoint) || null !== YY.waypoint.popupToken && YY.waypoint.popupToken !== this.waypointOriginToken;
          OQ(QY, VY);
          let yY = 1;
          const pY = this.waypointLaunch;
          if (!VY && pY && YY.waypoint.nameKey === pY.nameKey) {
            const YY = performance.now();
            pY.startedAt ??= YY, yY = Math.min(1, Math.max(0, (YY - pY.startedAt - 450) / 1e3)), bY.style.opacity = String(Math.min(1, (YY - pY.startedAt) / 150)), 1 === yY && (this.waypointLaunch = null)
          } else bY.style.opacity = "", pY && null !== pY.startedAt && (this.waypointLaunch = null);
          if (QY.classList.toggle("Launching", yY < 1), null !== YY && void 0 !== YY && YY.waypoint) {
            const QY = this.waypointInset,
              VY = "quest_talk" === YY.waypoint.markerIcon ? function(YY, QY, bY) {
                if (!YY.text || null === YY.blockHeight || 0 === YY.nearness) return YY;
                const lY = YY.blockHeight / 100 * bY.height,
                  HY = -YY.nearness * (WQ * lY + QY.width / 2),
                  vY = YY.nearness * (tQ * lY + QY.height / 2);
                return {
                  ...YY,
                  text: {
                    x: YY.text.x + HY / bY.width * 100,
                    y: YY.text.y + vY / bY.height * 100
                  }
                }
              }(YY.waypoint, this.waypointMarkerSize, this.viewport) : YY.waypoint,
              ZY = (0, rQ.e)(VY, QY, this.viewport),
              fY = yY * yY * (3 - 2 * yY),
              CY = yY < 1 ? pY.x + (ZY.x - pY.x) * fY : ZY.x,
              oY = yY < 1 ? pY.y + (ZY.y - pY.y) * fY : ZY.y;
            bY.style.translate = `${CY}vw ${oY}vh`, lY.style.clipPath = `inset(${QY.top}px ${QY.x}px ${QY.bottom}px)`, OQ(HY, yY < 1 || !YY.waypoint.text), HY.style.opacity = String(1 - YY.waypoint.nearness), YY.waypoint.text && (HY.style.translate = `${YY.waypoint.text.x}vw ${YY.waypoint.text.y}vh`), vY.textContent !== YY.waypoint.name && (vY.textContent = YY.waypoint.name), this.markerIcon !== YY.waypoint.markerIcon && (this.markerIcon = YY.waypoint.markerIcon, bY.replaceChildren((0, jQ.d)(this.markerIcon))), qY.textContent !== YY.waypoint.distance && (qY.textContent = YY.waypoint.distance), OQ(BY, null === YY.waypoint.hint), null !== YY.waypoint.hint && BY.textContent !== YY.waypoint.hint && (BY.textContent = YY.waypoint.hint)
          }
        }
      }
      dispose() {
        var YY, QY;
        this.mountWaypointOrigin(null), this.render(null), null === (YY = this.stopLayout) || void 0 === YY || YY.call(this), this.stopLayout = null, null === (QY = this.stopWaypoint) || void 0 === QY || QY.call(this), this.stopWaypoint = null, this.compass = null, this.terrain = null, this.searchAreas = {
          minimap: null,
          map: null
        }, this.player = null, this.waypoint = null, this.markers.clear(), this.cardinals = [], this.Sf = !0
      }
    }

    function OQ(YY, QY) {
      YY.hidden !== QY && (YY.hidden = QY)
    }
    const WQ = .55,
      tQ = .6;
    var EQ = bY(66204);
    const UQ = {
      talk: "quest_talk",
      search: "quest_search"
    };
    class NQ {
      constructor(YY, QY, bY, lY) {
        this.map = YY, this.quests = QY, this.compass = bY, this.display = new uQ, this.translate = void 0, this.locale = "en-GB", this.metresFormat = new Intl.NumberFormat(this.locale), this.Sf = !1, this.snapshot = null, this.texts = new Map, this.translate = lY
      }
      setTranslator(YY, QY) {
        this.translate = YY, this.locale = QY, this.metresFormat = new Intl.NumberFormat(QY), this.texts.clear()
      }
      translateCached(YY, QY) {
        const bY = void 0 === QY ? YY : `${YY} ${QY}`;
        let lY = this.texts.get(bY);
        return void 0 === lY && (this.texts.size >= 500 && this.texts.clear(), lY = this.translate(YY, void 0 === QY ? void 0 : {
          distance: QY
        }), this.texts.set(bY, lY)), lY
      }
      getSnapshot() {
        return this.snapshot
      }
      afterRender(YY, QY, bY) {
        if (this.Sf) return;
        if (!YY) return this.snapshot = null, void this.display.render(null);
        const lY = this.map.getSnapshot().map,
          HY = bY.cameraHeading,
          qY = {
            ...this.display.compassSize,
            tanHalfFovX: bY.tanHalfFovX,
            pitch: bY.cameraPitch
          },
          BY = [];
        if (lY)
          for (const vY of this.compass.frame(YY, HY, QY)) {
            const YY = oY(vY.offset, qY);
            null !== YY && BY.push({
              ...vY,
              left: YY
            })
          }
        const VY = function(YY, QY) {
            const bY = [],
              lY = YY => "quest" === YY.kind ? YY.distance - 1 : YY.distance,
              HY = [...YY].sort(((YY, QY) => lY(YY) - lY(QY) || YY.id.localeCompare(QY.id)));
            for (const vY of HY) {
              let YY = !1;
              if ("quest" !== vY.kind)
                for (const lY of bY)
                  if (Math.abs(lY.left - vY.left) < QY) {
                    YY = !0;
                    break
                  } YY || bY.push(vY)
            }
            return bY
          }(BY, this.display.compassSpacing),
          yY = function(YY) {
            let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI / 36,
              bY = null;
            for (const lY of YY) Math.abs(lY.offset) <= QY && (!bY || lY.distance < bY.distance || lY.distance === bY.distance && Math.abs(lY.offset) < Math.abs(bY.offset)) && (bY = lY);
            return bY
          }(VY),
          pY = YY => {
            var QY;
            return null !== (QY = YY.displayName) && void 0 !== QY ? QY : this.translateCached(YY.nameKey)
          },
          ZY = {
            compass: {
              markers: VY.map((YY => ({
                id: YY.id,
                icon: YY.icon,
                colour: YY.colour,
                name: pY(YY),
                left: YY.left
              }))),
              cardinals: EQ.e.map((YY => {
                let {
                  name: QY,
                  bearing: bY
                } = YY;
                const lY = oY(fY.d.computeShortestRotation(HY, bY), qY);
                return {
                  name: QY,
                  left: null !== lY && void 0 !== lY ? lY : 0,
                  hidden: null === lY
                }
              })),
              label: yY ? `${pY(yY)} \xb7 ${this.translateCached("skyblockGame:waypointDistance",AY(yY.distance,this.locale))}` : ""
            },
            minimap: null,
            searchArea: null,
            player: null,
            waypoint: null
          };
        if (null !== lY && void 0 !== lY && lY.background) {
          const QY = YY[0] - lY.mapOrigin[0],
            bY = YY[2] - lY.mapOrigin[2],
            {
              rotation: qY,
              transform: BY
            } = (0, vY.e)(QY, bY, HY, lY.background.bounds);
          ZY.minimap = {
            transform: BY,
            iconRotation: -qY + "rad"
          };
          const [VY, yY] = (0, vY.d)(QY, bY, lY.background.bounds);
          ZY.player = {
            left: VY,
            top: yY,
            hidden: VY < 0 || yY < 0 || VY > 100 || yY > 100,
            rotation: -qY + "rad"
          }
        }
        const {
          waypoint: CY
        } = this.quests.getSnapshot();
        if ("search" === (null === CY || void 0 === CY ? void 0 : CY.questMarkerIcon) && null !== lY && void 0 !== lY && lY.background) {
          const {
            bounds: YY
          } = lY.background, [QY, bY] = (0, vY.d)(CY.position[0] - lY.mapOrigin[0], CY.position[2] - lY.mapOrigin[2], YY);
          ZY.searchArea = {
            left: QY,
            top: bY,
            width: 6400 / (YY.mapMaxX - YY.mapMinX),
            height: 6400 / (YY.mapMaxZ - YY.mapMinZ),
            shapeSeed: CY.nameKey
          }
        }
        const FY = this.quests.getNotificationSnapshot(),
          xY = "completion" === (null === FY || void 0 === FY ? void 0 : FY.phase) && !PQ(FY.kind);
        if (CY && !xY) {
          const QY = Math.hypot(...CY.position.map(((QY, bY) => QY - YY[bY]))),
            lY = Math.round(QY),
            HY = "talk" === CY.questMarkerIcon ? Math.min(1, Math.max(0, (10 - QY) / 5)) : 0,
            vY = bY.projectWorldPosToViewport(CY.position),
            qY = vY && bY.projectWorldPosToViewport([CY.position[0], CY.position[1] - 1, CY.position[2]]);
          ZY.waypoint = {
            ...bY.projectWorldPosToScreenPos(CY.position),
            text: vY,
            nearness: HY * HY * (3 - 2 * HY),
            blockHeight: vY && qY ? qY.y - vY.y : null,
            name: this.translateCached(CY.nameKey),
            nameKey: CY.nameKey,
            markerIcon: CY.questMarkerIcon ? UQ[CY.questMarkerIcon] : "quest",
            popupToken: (null === FY || void 0 === FY ? void 0 : FY.waypointNameKey) === CY.nameKey ? FY.token : null,
            distance: this.translateCached("skyblockGame:waypointDistance", this.metresFormat.format(lY)),
            hint: "search" === CY.questMarkerIcon && Math.hypot(CY.position[0] - YY[0], CY.position[2] - YY[2]) <= 32 ? this.translateCached("skyblockGame:waypointSearchHint") : null
          }
        }
        this.snapshot = ZY, this.display.render(ZY)
      }
      dispose() {
        this.Sf = !0, this.snapshot = null, this.display.dispose()
      }
    }
    const IQ = "skyblockSkillsView";
    class sQ extends yY {
      constructor(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now,
          bY = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : YY => YY,
          lY = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "en-GB",
          HY = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : YY => YY;
        super(YY, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {}, arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : () => {}), this.now = QY, this.translate = bY, this.locale = lY, this.itemName = HY, this.progress = null, this.selected = "foraging", this.pending = new Map, this.recent = null, this.nextLevelUpToken = 0, this.onLevelUp = () => {}, this.skillText = new Map, this.sourceText = new Map, this.numberFormat = void 0, this.snapshot = {
          enabled: !1,
          open: !1,
          skills: [],
          detail: null,
          overallLevel: null,
          hud: null
        }, this.select = YY => {
          this.selected = YY, this.emit()
        }, this.numberFormat = new Intl.NumberFormat(this.locale)
      }
      setTranslator(YY, QY, bY) {
        this.translate = YY, QY !== this.locale && (this.numberFormat = new Intl.NumberFormat(QY)), this.locale = QY, this.itemName = bY, this.skillText.clear(), this.sourceText.clear(), this.emit()
      }
      text(YY) {
        let QY = this.skillText.get(YY);
        return QY || (QY = {
          label: this.translate(`skyblockGame:${YY}`),
          description: this.translate(`skyblockGame:${YY}Description`)
        }, this.skillText.set(YY, QY)), QY
      }
      sources(YY) {
        if ("mining" === YY || "fishing" === YY) return this.buildSources(YY);
        let QY = this.sourceText.get(YY);
        return QY || (QY = this.buildSources(YY), this.sourceText.set(YY, QY)), QY
      }
      buildSources(YY) {
        const QY = this.translate;
        return "exploration" === YY ? [QY("skyblockGame:explorationZoneSource", {
          xp: this.number(100)
        }), QY("skyblockGame:explorationLandmarkSource", {
          xp: this.number(50)
        })] : "foraging" === YY ? [QY("skyblockGame:logSource", {
          xp: this.number(CQ["Maple Log"])
        })] : "combat" === YY ? [QY("skyblockGame:creatureKillSource"), QY("skyblockGame:noEnvironmentalXp")] : "farming" === YY ? [QY("skyblockGame:cropSource", {
          xp: this.number(xQ["Wheat|FreshlyGrown"])
        }), QY("skyblockGame:terrainFarmingSource", {
          xp: this.number(2)
        }), QY("skyblockGame:noYoungCropXp")] : Object.entries("mining" === YY ? FQ : KQ).map((YY => {
          let [bY, lY] = YY;
          return QY("skyblockGame:itemXpSource", {
            item: this.itemName(bY),
            xp: this.number(lY)
          })
        }))
      }
      number(YY) {
        return this.numberFormat.format(YY)
      }
      benefit(YY, QY) {
        const bY = qQ(YY, QY);
        return this.translate(bY.translationKey, {
          bonus: this.number(bY.percent)
        })
      }
      eZ(YY) {
        if (!this.Sf) {
          if ("snapshot" === YY.kind) this.progress = YY.progress, this.pending.clear(), this.recent = null;
          else if ("award" === YY.kind && this.progress) {
            const {
              award: QY
            } = YY;
            this.progress = {
              ...this.progress,
              [QY.skill]: QY.after
            };
            for (const [YY, lY] of this.pending) lY.skill === QY.skill && this.pending.delete(YY);
            const bY = QY.after.level > QY.before.level;
            this.recordGain(QY.skill, QY.amount, bY ? ++this.nextLevelUpToken : null), bY && this.onLevelUp({
              questCompletionKind: "skillLevel",
              skill: QY.skill,
              beforeLevel: QY.before.level,
              level: QY.after.level
            })
          } else {
            if ("rejectBlock" === YY.kind) return void this.rejectBlock(YY.position);
            if ("open" === YY.kind) return void this.show()
          }
          this.emit()
        }
      }
      predictBlock(YY, QY, bY) {
        if (!this.progress || this.Sf || bY) return;
        const lY = function(YY, QY) {
          const bY = YY.split("|")[0];
          return "Air" === QY || QY === `Barkless ${YY}` ? Object.hasOwn(CQ, bY) ? {
            skill: "foraging",
            amount: CQ[bY]
          } : "Air" !== QY ? null : Object.hasOwn(FQ, YY) ? {
            skill: "mining",
            amount: FQ[YY]
          } : pQ(YY) ? {
            skill: "farming",
            amount: 10
          } : fQ(YY) ? {
            skill: "foraging",
            amount: 2
          } : Object.hasOwn(xQ, YY) ? {
            skill: "farming",
            amount: xQ[YY]
          } : Object.hasOwn(WY, YY) ? {
            skill: "farming",
            amount: 2
          } : null : null
        }(QY, "Air");
        if (!lY) return;
        const HY = YY.join(",");
        if (this.pending.has(HY)) return;
        const vY = this.predictedProgress(lY.skill).totalXp + lY.amount;
        Number.isSafeInteger(vY) && (this.pending.set(HY, {
          ...lY,
          expires: this.now() + 2e3
        }), this.recordGain(lY.skill, 0), this.emit())
      }
      rejectBlock(YY) {
        this.pending.delete(YY.join(",")) && this.emit()
      }
      AZ() {
        if (this.Sf) return;
        let YY = !1;
        for (const [QY, bY] of this.pending) bY.expires <= this.now() && (this.pending.delete(QY), YY = !0);
        this.recent && this.recent.expires <= this.now() && (this.recent = null, YY = !0), YY && this.emit()
      }
      dispose() {
        this.progress = null, this.pending.clear(), this.recent = null, super.dispose()
      }
      recordGain(YY, QY) {
        var bY, lY;
        let HY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        const vY = (null === (bY = this.recent) || void 0 === bY ? void 0 : bY.skill) === YY && this.recent.expires > this.now() ? this.recent.confirmed : 0,
          qY = (null === (lY = this.recent) || void 0 === lY ? void 0 : lY.skill) === YY && this.recent.expires > this.now() ? this.recent.levelUpToken : null;
        this.recent = {
          skill: YY,
          confirmed: vY + QY,
          expires: this.now() + 3e3,
          levelUpToken: null !== HY && void 0 !== HY ? HY : qY
        }
      }
      pendingXp(YY) {
        let QY = 0;
        for (const bY of this.pending.values()) bY.skill === YY && (QY += bY.amount);
        return QY
      }
      predictedProgress(YY) {
        const QY = this.progress[YY],
          bY = this.pendingXp(YY);
        return bY ? VQ(QY.totalXp + bY, YY) : QY
      }
      isEnabled() {
        return null !== this.progress
      }
      buildSnapshot() {
        var YY, QY, bY;
        const lY = this.progress ? RY.map((YY => {
            const QY = this.predictedProgress(YY);
            return {
              ...this.text(YY),
              icon: eQ[YY],
              benefit: this.benefit(YY, QY.level),
              sources: this.sources(YY),
              id: YY,
              selected: YY === this.selected,
              level: this.translate("skyblockGame:level", {
                level: this.number(QY.level)
              }),
              xp: null === QY.xpForNextLevel ? this.translate("skyblockGame:max") : this.translate("skyblockGame:xpProgress", {
                current: this.number(QY.xpIntoLevel),
                target: this.number(QY.xpForNextLevel)
              }),
              percent: null === QY.xpForNextLevel ? 100 : Math.min(100, QY.xpIntoLevel / QY.xpForNextLevel * 100)
            }
          })) : [],
          HY = lY.find((YY => {
            var QY;
            return YY.id === (null === (QY = this.recent) || void 0 === QY ? void 0 : QY.skill)
          })),
          vY = this.recent ? this.recent.confirmed + this.pendingXp(this.recent.skill) : 0;
        return {
          enabled: this.isEnabled(),
          open: this.open,
          skills: lY,
          detail: null !== (YY = lY.find((YY => YY.selected))) && void 0 !== YY ? YY : null,
          overallLevel: this.progress ? RY.reduce(((YY, QY) => YY + this.predictedProgress(QY).level), 0) : null,
          hud: HY && vY > 0 ? {
            skill: HY,
            gain: this.translate("skyblockGame:xpGain", {
              xp: this.number(vY)
            }),
            levelUpToken: null !== (QY = null === (bY = this.recent) || void 0 === bY ? void 0 : bY.levelUpToken) && void 0 !== QY ? QY : null,
            colour: GQ(HY.id)
          } : null
        }
      }
    }
    const nQ = Math.max(1600, 600, 950) + 400,
      MQ = {
        "--quest-step-flash": "1600ms",
        "--quest-step-pop": "600ms",
        "--quest-step-unlock": "500ms",
        "--quest-step-unlock-delay": "450ms"
      },
      aQ = "skyblockQuestsView",
      XQ = "skyblockQuestNotificationView";
    class TQ extends yY {
      constructor(YY, QY, bY) {
        let HY = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {},
          vY = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Date.now,
          qY = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : "en-GB",
          BY = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : () => {};
        super(YY, HY, arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : () => {}), this.requestTracking = QY, this.translate = bY, this.now = vY, this.locale = qY, this.publishNotification = BY, this.notifications = void 0, this.notificationSnapshot = null, this.authoritative = null, this.receivedAt = 0, this.selected = null, this.completedExpanded = !1, this.trackReplyDeadline = null, this.compassTarget = null, this.waypoint = null, this.trackedSteps = null, this.trackedStepPulse = 0, this.trackedChange = null, this.onTrackedStepFinished = () => {}, this.onViewDialogue = null, this.translateWithIcons = null, this.snapshot = {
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
          var YY, QY;
          this.selected = null !== (YY = null === (QY = this.authoritative) || void 0 === QY ? void 0 : QY.trackedQuestId) && void 0 !== YY ? YY : null, this.show()
        }, this.select = YY => {
          this.selected = YY, this.emit()
        }, this.toggleCompleted = () => {
          this.completedExpanded = !this.completedExpanded, this.emit()
        }, this.trackSelected = () => {
          const YY = this.snapshot.detail;
          !this.Sf && null !== YY && void 0 !== YY && YY.canTrack && (this.trackReplyDeadline = this.now() + lY.c, this.requestTracking(YY.id), this.emit())
        }, this.viewDialogue = () => {
          const YY = this.snapshot.detail;
          var QY;
          YY && (null === (QY = this.onViewDialogue) || void 0 === QY || QY.call(this, YY.id))
        }, this.notifications = new LQ(vY, (() => this.authoritative))
      }
      getTrackedQuestId() {
        var YY, QY;
        return null !== (YY = null === (QY = this.authoritative) || void 0 === QY ? void 0 : QY.trackedQuestId) && void 0 !== YY ? YY : null
      }
      notify(YY) {
        !this.Sf && this.notifications.enqueue(YY) && this.emitNotification()
      }
      setNotificationsHeld(YY) {
        (this.notifications.setHeld(YY) || YY) && this.emitNotification()
      }
      AZ() {
        var YY, QY;
        if (this.Sf) return;
        this.notifications.AZ() && this.emitNotification();
        let bY = !1;
        null !== this.trackReplyDeadline && this.now() >= this.trackReplyDeadline && (this.trackReplyDeadline = null, bY = !0), this.trackedChange && this.now() >= this.trackedChange.expiresAt && (this.trackedChange = null, bY = !0);
        const lY = RQ(this.authoritative);
        null !== lY && void 0 !== lY && null !== (YY = lY.questClock) && void 0 !== YY && YY.running && this.clockText(lY) !== (null === (QY = this.snapshot.tracked) || void 0 === QY ? void 0 : QY.clock) && (bY = !0), bY && this.emit()
      }
      setTranslator(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.locale;
        this.translate = YY, this.locale = QY, this.emitNotification(), this.emit()
      }
      eZ(YY) {
        if (!this.Sf)
          if ("completion" === YY.kind) this.notify(YY.questCompletion);
          else if ("landmark" === YY.kind) this.notify({
          questCompletionKind: "landmark",
          landmarkNameKey: YY.landmarkDiscoveredNameKey
        });
        else if ("npcNote" === YY.kind) {
          var QY, bY, lY;
          this.notify({
            questCompletionKind: "npcNote",
            titleKey: YY.npcNoteTitleKey,
            textKey: YY.npcNoteTextKey,
            params: null !== (QY = YY.npcNoteParams) && void 0 !== QY ? QY : {},
            nameKeys: null !== (bY = YY.npcNoteNameKeys) && void 0 !== bY ? bY : {},
            iconItem: null !== (lY = YY.npcNoteIconItem) && void 0 !== lY ? lY : null
          })
        } else if ("open" === YY.kind) this.show();
        else if ("guidance" === YY.kind) this.waypoint = YY.waypoint, this.compassTarget = YY.compassTarget, this.snapshot = {
          ...this.snapshot,
          waypoint: this.waypoint,
          compassTarget: this.compassTarget
        };
        else if ("snapshot" === YY.kind) {
          this.authoritative = YY.snapshot, this.notifications.AZ() && this.emitNotification(), this.receivedAt = this.now(), this.trackReplyDeadline = null;
          const QY = this.trackedStepPulse;
          this.updateTrackedStepPulse(YY.snapshot), this.emit(), this.trackedStepPulse > QY && this.onTrackedStepFinished()
        }
      }
      dispose() {
        this.notifications.clear(), this.emitNotification(), this.authoritative = null, this.selected = null, this.completedExpanded = !1, this.trackReplyDeadline = null, this.waypoint = null, this.compassTarget = null, this.trackedSteps = null, this.trackedStepPulse = 0, this.trackedChange = null, super.dispose()
      }
      emitNotification() {
        this.Sf || (this.notificationSnapshot = this.notifications.getView(this.translate, this.questTextTranslator(), this.locale), this.publishNotification(this.notificationSnapshot))
      }
      questTextTranslator() {
        var YY;
        return null !== (YY = this.translateWithIcons) && void 0 !== YY ? YY : this.translate
      }
      clockText(YY) {
        const QY = YY.questClock;
        if (!QY) return null;
        const bY = QY.elapsedMs + (QY.running ? this.now() - this.receivedAt : 0);
        return void 0 === QY.countdownFromMs ? gY(bY, !1) : gY(1e3 * Math.ceil(Math.max(0, QY.countdownFromMs - bY) / 1e3), !1)
      }
      updateTrackedStepPulse(YY) {
        var QY, bY, lY;
        const HY = RQ(YY);
        if (!HY) return this.trackedSteps = null, this.trackedStepPulse = 0, void(this.trackedChange = null);
        const vY = YY => HY.subquests.filter((QY => YY(QY.status))).map((YY => YY.id)),
          qY = vY((YY => "completed" === YY || "skipped" === YY)),
          BY = vY((YY => "locked" !== YY)),
          VY = (null === (QY = this.trackedSteps) || void 0 === QY ? void 0 : QY.questId) === HY.id && HY.progress >= this.trackedSteps.progress ? this.trackedSteps : null;
        if (VY) {
          const YY = qY.filter((YY => !VY.finished.has(YY))),
            QY = vY((YY => "active" === YY || "ready" === YY)).filter((YY => !VY.unlocked.has(YY)));
          YY.length > 0 && this.trackedStepPulse++, (YY.length > 0 || QY.length > 0) && (this.trackedChange = {
            finished: new Set(YY),
            unlocked: new Set(QY),
            expiresAt: this.now() + nQ
          })
        } else {
          var yY;
          this.trackedStepPulse = (null === (yY = this.trackedSteps) || void 0 === yY ? void 0 : yY.questId) === HY.id ? this.trackedStepPulse : 0, this.trackedChange = null
        }
        this.trackedSteps = {
          questId: HY.id,
          progress: HY.progress,
          finished: new Set([...null !== (bY = null === VY || void 0 === VY ? void 0 : VY.finished) && void 0 !== bY ? bY : [], ...qY]),
          unlocked: new Set([...null !== (lY = null === VY || void 0 === VY ? void 0 : VY.unlocked) && void 0 !== lY ? lY : [], ...BY])
        }
      }
      entry(YY, QY) {
        var bY, lY;
        const HY = YY.id === (null === (bY = this.authoritative) || void 0 === bY ? void 0 : bY.trackedQuestId),
          vY = null !== this.trackReplyDeadline,
          qY = this.questTextTranslator(),
          BY = YY.subquests.map((QY => {
            var bY, lY, vY, BY, VY, yY;
            const pY = null !== (bY = QY.handInNpcName) && void 0 !== bY ? bY : YY.giverName,
              ZY = this.translate("skyblockGame:progress", {
                current: QY.progress.toLocaleString(this.locale),
                target: QY.target.toLocaleString(this.locale)
              }),
              fY = {
                active: null,
                locked: "skyblockGame:subquestLocked",
                ready: pY ? "skyblockGame:subquestReady" : "skyblockGame:subquestReadyNoNpc",
                completed: "skyblockGame:completed",
                skipped: "skyblockGame:subquestSkipped"
              } [QY.status],
              CY = "active" === QY.status || "ready" === QY.status;
            return {
              id: QY.id,
              name: AQ(qY, QY.nameKey, QY.nameParams),
              description: AQ(qY, QY.descriptionKey, QY.descriptionParams),
              progress: ZY,
              status: QY.status,
              statusLabel: fY ? this.translate(fY, {
                npc: pY
              }) : ZY,
              iconItem: CY && null !== (lY = QY.questIconItem) && void 0 !== lY ? lY : null,
              barPercent: "active" === QY.status && QY.showsProgressBar ? Math.min(100, 100 * QY.progress / QY.target) : null,
              justFinished: HY && null !== (vY = null === (BY = this.trackedChange) || void 0 === BY ? void 0 : BY.finished.has(QY.id)) && void 0 !== vY && vY,
              justUnlocked: HY && null !== (VY = null === (yY = this.trackedChange) || void 0 === yY ? void 0 : yY.unlocked.has(QY.id)) && void 0 !== VY && VY
            }
          }));
        return {
          id: YY.id,
          name: AQ(qY, YY.nameKey, YY.nameParams),
          description: AQ(qY, YY.descriptionKey, YY.descriptionParams),
          progress: QY ? this.translate("skyblockGame:completed") : this.translate("skyblockGame:stepsProgress", {
            current: YY.progress.toLocaleString(this.locale),
            target: YY.target.toLocaleString(this.locale)
          }),
          completed: QY,
          tracked: HY,
          selected: YY.id === this.selected,
          canTrack: !QY && !HY && !vY,
          trackLabel: this.translate(HY ? "skyblockGame:trackingQuest" : vY ? "skyblockGame:updating" : "skyblockGame:trackQuest"),
          canViewDialogue: null !== this.onViewDialogue && "dungeon_run" !== YY.id,
          subquests: BY,
          focusStep: null !== (lY = BY.find((YY => null !== YY.barPercent))) && void 0 !== lY ? lY : null,
          clock: this.clockText(YY)
        }
      }
      isEnabled() {
        return null !== this.authoritative
      }
      buildSnapshot() {
        var YY, QY, bY, lY, HY, vY, qY, BY, VY, yY;
        const pY = [...null !== (YY = null === (QY = this.authoritative) || void 0 === QY ? void 0 : QY.active) && void 0 !== YY ? YY : [], ...null !== (bY = null === (lY = this.authoritative) || void 0 === lY ? void 0 : lY.completed) && void 0 !== bY ? bY : []];
        var ZY, fY, CY, oY;
        pY.some((YY => YY.id === this.selected)) || (this.selected = null !== (ZY = null !== (fY = null === (CY = this.authoritative) || void 0 === CY ? void 0 : CY.trackedQuestId) && void 0 !== fY ? fY : null === (oY = pY[0]) || void 0 === oY ? void 0 : oY.id) && void 0 !== ZY ? ZY : null);
        const FY = null !== (HY = null === (vY = this.authoritative) || void 0 === vY ? void 0 : vY.active.map((YY => this.entry(YY, !1)))) && void 0 !== HY ? HY : [];
        FY.sort(((YY, QY) => Number(QY.tracked) - Number(YY.tracked)));
        const xY = null !== (qY = null === (BY = this.authoritative) || void 0 === BY ? void 0 : BY.completed.map((YY => this.entry(YY, !0)))) && void 0 !== qY ? qY : [];
        return {
          enabled: this.isEnabled(),
          open: this.open,
          active: FY,
          completed: xY,
          completedExpanded: this.completedExpanded,
          detail: null !== (VY = [...FY, ...xY].find((YY => YY.selected))) && void 0 !== VY ? VY : null,
          tracked: null !== (yY = FY.find((YY => YY.tracked))) && void 0 !== yY ? yY : null,
          trackedStepPulse: this.trackedStepPulse,
          waypoint: this.waypoint,
          compassTarget: this.compassTarget
        }
      }
    }

    function RQ(YY) {
      var QY;
      return null !== (QY = null === YY || void 0 === YY ? void 0 : YY.active.find((QY => QY.id === YY.trackedQuestId))) && void 0 !== QY ? QY : null
    }
    const SQ = "skyblockDungeonsView";
    class JQ extends yY {
      constructor(YY, QY) {
        let bY = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "en-GB",
          lY = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => {};
        super(YY, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {}, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {}), this.translate = QY, this.locale = bY, this.requestEnter = lY, this.authoritative = null, this.selected = null, this.pickerDungeonId = null, this.pageIndex = 0, this.snapshot = {
          enabled: !1,
          open: !1,
          dungeons: [],
          detail: null,
          picker: null
        }, this.select = YY => {
          this.selected = YY, this.emit()
        }, this.previous = () => {
          this.turnTo(this.pageIndex - 1)
        }, this.next = () => {
          this.turnTo(this.pageIndex + 1)
        }, this.enter = () => {
          const YY = this.pickerEntry(),
            QY = null === YY || void 0 === YY ? void 0 : YY.difficulties[this.pageIndex];
          void 0 !== QY && null !== QY.unlockedBoss && (this.close(), this.requestEnter(YY.id, QY.difficulty))
        }
      }
      setTranslator(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.locale;
        this.translate = YY, this.locale = QY, this.emit()
      }
      eZ(YY) {
        var QY, bY;
        if (!this.Sf) return "open" === YY.kind ? (this.pickerDungeonId = null, void this.show()) : void("choose" !== YY.kind ? "snapshot" === YY.kind && (this.authoritative = YY.snapshot, this.pageIndex = Math.min(this.pageIndex, Math.max(0, (null !== (QY = null === (bY = this.pickerEntry()) || void 0 === bY ? void 0 : bY.difficulties.length) && void 0 !== QY ? QY : 1) - 1)), null === YY.snapshot && this.open ? this.close() : this.emit()) : this.choose(YY.chooseDungeonId))
      }
      dispose() {
        this.authoritative = null, this.selected = null, this.pickerDungeonId = null, super.dispose()
      }
      onClosed() {
        this.pickerDungeonId = null
      }
      choose(YY) {
        var QY;
        const bY = null === (QY = this.authoritative) || void 0 === QY ? void 0 : QY.dungeons.find((QY => QY.id === YY));
        void 0 !== bY ? this.open && this.pickerDungeonId === YY || (this.pickerDungeonId = YY, this.pageIndex = Math.max(0, bY.difficulties.findLastIndex((YY => null !== YY.unlockedBoss))), this.showOrRefresh()) : console.warn(`Skyblock dungeons: asked to choose a boss in unknown dungeon ${YY}`)
      }
      turnTo(YY) {
        var QY, bY;
        const lY = null !== (QY = null === (bY = this.pickerEntry()) || void 0 === bY ? void 0 : bY.difficulties.length) && void 0 !== QY ? QY : 0;
        YY < 0 || YY >= lY || YY === this.pageIndex || (this.pageIndex = YY, this.emit())
      }
      pickerEntry() {
        var YY, QY;
        return null !== (YY = null === (QY = this.authoritative) || void 0 === QY ? void 0 : QY.dungeons.find((YY => YY.id === this.pickerDungeonId))) && void 0 !== YY ? YY : null
      }
      difficulty(YY) {
        const QY = YY.completions > 0,
          bY = null === YY.bestMs ? null : gY(YY.bestMs);
        return {
          difficulty: YY.difficulty,
          label: this.translate(wY[YY.difficulty]),
          colour: dY[YY.difficulty],
          beaten: QY,
          bestTime: bY,
          completions: YY.completions,
          summary: QY ? [null === bY ? null : this.translate("skyblockGame:dungeonBestTime", {
            time: bY
          }), this.translate("skyblockGame:dungeonCompletions", {
            completions: YY.completions.toLocaleString(this.locale)
          })].filter((YY => null !== YY)).join(" \xb7 ") : this.translate("skyblockGame:dungeonNotCompleted")
        }
      }
      entry(YY) {
        const QY = YY.difficulties.map((YY => this.difficulty(YY))),
          bY = QY.filter((YY => YY.beaten)).length;
        return {
          id: YY.id,
          name: this.translate(YY.nameKey),
          selected: YY.id === this.selected,
          beatenSummary: `${bY} / ${QY.length}`,
          difficulties: QY
        }
      }
      picker() {
        const YY = this.pickerEntry();
        if (null === YY || 0 === YY.difficulties.length) return null;
        const QY = YY.difficulties.map(((QY, bY) => {
          var lY, HY, vY, qY;
          const BY = QY.unlockedBoss,
            VY = null === BY ? this.lockedHint(YY, bY) : null;
          return {
            ...this.difficulty(QY),
            unlocked: null !== BY,
            bossName: null === BY ? null : this.translate(BY.bossNameKey),
            bossMobType: null !== (lY = null === BY || void 0 === BY ? void 0 : BY.bossMobType) && void 0 !== lY ? lY : null,
            bossMobVariation: null !== (HY = null === BY || void 0 === BY ? void 0 : BY.bossMobVariation) && void 0 !== HY ? HY : null,
            lockedHint: null !== (vY = null === VY || void 0 === VY ? void 0 : VY.text) && void 0 !== vY ? vY : null,
            lockedHintHighlight: null !== (qY = null === VY || void 0 === VY ? void 0 : VY.highlight) && void 0 !== qY ? qY : null,
            current: bY === this.pageIndex
          }
        }));
        return {
          dungeonName: this.translate(YY.nameKey),
          pages: QY,
          page: QY[this.pageIndex],
          canPrevious: this.pageIndex > 0,
          canNext: this.pageIndex < QY.length - 1
        }
      }
      lockedHint(YY, QY) {
        var bY, lY, HY;
        if (0 === QY && "number" === typeof YY.combatLevelLock) {
          const QY = this.translate("skyblockGame:dungeonBossLockedCombatLevel", {
            level: YY.combatLevelLock
          });
          return this.hintHighlighting("skyblockGame:dungeonBossLockedCombat", {}, "skill", {
            name: QY,
            colour: GQ("combat"),
            icon: eQ.combat
          })
        }
        const vY = null !== (bY = null === (lY = this.authoritative) || void 0 === lY ? void 0 : lY.dungeons) && void 0 !== bY ? bY : [],
          qY = QY > 0 ? YY : null !== (HY = vY[vY.indexOf(YY) - 1]) && void 0 !== HY ? HY : null,
          BY = QY > 0 ? YY.difficulties[QY - 1] : null === qY || void 0 === qY ? void 0 : qY.difficulties[0];
        if (null === qY || void 0 === BY) return null;
        const VY = this.translate(qY.nameKey);
        if (null === BY.unlockedBoss) return qY === YY ? this.hintNamingDifficulty("skyblockGame:dungeonBossLockedUnseen", {}, BY.difficulty) : this.hintNamingDifficulty("skyblockGame:dungeonBossLockedUnseenElsewhere", {
          dungeon: VY
        }, BY.difficulty);
        const yY = this.translate(BY.unlockedBoss.bossNameKey);
        return qY === YY ? this.hintNamingDifficulty("skyblockGame:dungeonBossLocked", {
          boss: yY
        }, BY.difficulty) : {
          text: this.translate("skyblockGame:dungeonBossLockedElsewhere", {
            boss: yY,
            dungeon: VY
          }),
          highlight: null
        }
      }
      hintNamingDifficulty(YY, QY, bY) {
        return this.hintHighlighting(YY, QY, "difficulty", {
          name: this.translate(wY[bY]),
          colour: dY[bY],
          icon: null
        })
      }
      hintHighlighting(YY, QY, bY, lY) {
        let {
          name: HY,
          colour: vY,
          icon: qY
        } = lY;
        const BY = this.translate(YY, {
          ...QY,
          [bY]: "\x01"
        }).split("\x01");
        return {
          text: this.translate(YY, {
            ...QY,
            [bY]: HY
          }),
          highlight: 2 === BY.length ? {
            before: BY[0],
            name: HY,
            after: BY[1],
            colour: vY,
            icon: qY
          } : null
        }
      }
      isEnabled() {
        return null !== this.authoritative
      }
      buildSnapshot() {
        var YY, QY, bY;
        const lY = null !== (YY = null === (QY = this.authoritative) || void 0 === QY ? void 0 : QY.dungeons) && void 0 !== YY ? YY : [];
        var HY, vY;
        lY.some((YY => YY.id === this.selected)) || (this.selected = null !== (HY = null === (vY = lY[0]) || void 0 === vY ? void 0 : vY.id) && void 0 !== HY ? HY : null);
        const qY = lY.map((YY => this.entry(YY)));
        return {
          enabled: this.isEnabled(),
          open: this.open,
          dungeons: qY,
          detail: null !== (bY = qY.find((YY => YY.selected))) && void 0 !== bY ? bY : null,
          picker: null === this.pickerDungeonId ? null : this.picker()
        }
      }
    }
    const kQ = ["mining", "farming", "foraging", "fishing", "combat"],
      Yb = [25, 50, 100, 200, 400, 750, 1250, 2e3, 3e3],
      Qb = [20, 40, 80, 150, 300, 500, 800, 1200, 2e3];

    function bb() {
      for (var YY = arguments.length, QY = new Array(YY), bY = 0; bY < YY; bY++) QY[bY] = arguments[bY];
      return QY.map(((YY, QY) => ({
        amount: YY,
        coins: Yb[QY],
        xp: Qb[QY]
      })))
    }
    const lb = bb(100, 250, 500, 1e3, 2500, 5e3, 1e4, 25e3, 5e4),
      Hb = bb(50, 100, 250, 1e3, 2500, 5e3, 1e4, 25e3),
      vb = bb(50, 100, 250, 500, 1e3, 2500, 5e3),
      qb = bb(25, 50, 100, 250, 500, 1e3),
      Bb = bb(10, 25, 50, 100, 250, 500, 1e3),
      Vb = bb(1, 5, 10, 25, 50);

    function yb(YY, QY) {
      return {
        id: YY,
        category: "fishing",
        item: QY,
        drops: [QY],
        tiers: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Bb
      }
    }
    const pb = [{
        id: "coal",
        category: "mining",
        item: "Coal",
        blocks: {
          "Coal Ore": 1,
          "Pure Coal Ore": 9,
          "Block of Coal": 3
        },
        tiers: Hb
      }, {
        id: "iron",
        category: "mining",
        item: "Raw Iron",
        blocks: {
          "Iron Ore": 1,
          "Pure Iron Ore": 9
        },
        tiers: vb
      }, {
        id: "gold",
        category: "mining",
        item: "Raw Gold",
        blocks: {
          "Gold Ore": 1,
          "Pure Gold Ore": 9
        },
        tiers: vb
      }, {
        id: "diamond",
        category: "mining",
        item: "Diamond",
        blocks: {
          "Diamond Ore": 1,
          "Pure Diamond Ore": 9
        },
        tiers: qb
      }, {
        id: "moonstone",
        category: "mining",
        item: "Moonstone",
        blocks: {
          "Moonstone Ore": 1,
          "Pure Moonstone Ore": 9
        },
        tiers: qb
      }, {
        id: "stone",
        category: "mining",
        item: "Stone",
        blocks: {
          Stone: 1
        },
        tiers: Hb
      }, {
        id: "wheat",
        category: "farming",
        item: "Wheat",
        blocks: {
          "Wheat|FreshlyGrown": 1
        },
        tiers: lb
      }, {
        id: "carrot",
        category: "farming",
        item: "Carrot",
        blocks: {
          "Carrot Plant|FreshlyGrown": 1
        },
        tiers: lb
      }, {
        id: "potato",
        category: "farming",
        item: "Raw Potato",
        blocks: {
          "Potato Plant|FreshlyGrown": 1
        },
        tiers: lb
      }, {
        id: "beetroot",
        category: "farming",
        item: "Beetroot",
        blocks: {
          "Beetroot Plant|FreshlyGrown": 1
        },
        tiers: vb
      }, {
        id: "melon",
        category: "farming",
        item: "Melon",
        blocks: {
          Melon: 1
        },
        tiers: Hb
      }, {
        id: "watermelon",
        category: "farming",
        item: "Watermelon",
        blocks: {
          Watermelon: 1
        },
        tiers: Hb
      }, {
        id: "maple_log",
        category: "foraging",
        item: "Maple Log",
        blocks: {
          "Maple Log": 1
        },
        tiers: Hb
      }, {
        id: "pear_log",
        category: "foraging",
        item: "Pear Log",
        blocks: {
          "Pear Log": 1
        },
        tiers: vb
      }, {
        id: "palm_log",
        category: "foraging",
        item: "Palm Log",
        blocks: {
          "Palm Log": 1
        },
        tiers: vb
      }, yb("wheatfish", "Wheatfish"), yb("darter", "Darter"), yb("sunset_minnow", "Sunset Minnow"), yb("root_flounder", "Root Flounder"), yb("greenfin_loach", "Greenfin Loach"), yb("red_strongfish", "Red Strongfish"), yb("green_strongfish", "Green Strongfish"), yb("boomerang_fish", "Boomerang Fish"), yb("seahorse", "Seahorse"), yb("spined_stickleback", "Spined Stickleback"), yb("moon_strongfish", "Moon Strongfish"), yb("boulder_bass", "Boulder Bass"), yb("grass_snapper", "Grass Snapper"), yb("crystal_wheatfish", "Crystalized Wheatfish", Vb), yb("moonstone_pupfish", "Moonstone Pupfish", Vb), yb("reedglass_minnow", "Reedglass Minnow"), yb("mangrove_herring", "Mangrove Herring"), yb("mudline_perch", "Mudline Perch"), yb("coastal_mullet", "Coastal Mullet"), yb("reef_sardine", "Reef Sardine"), yb("root_perch", "Root Perch"), yb("driftwood_catfish", "Driftwood Catfish"), yb("aether_minnow", "Aether Minnow"), yb("needlefish", "Tri-Pointed Needlefish"), yb("threadfin_bream", "Threadfin Bream"), yb("mudbelly_tilapia", "Mudbelly Tilapia"), yb("rotslab_eel", "Rotslab Eel"), yb("polarflash_electron", "Polarflash Electron"), yb("mireback_carp", "Mireback Carp"), yb("blackwater_bream", "Blackwater Bream"), yb("stone_grouper", "Stone Grouper"), yb("shadeback_ray", "Shadeback Ray"), yb("glacial_silverfish", "Glacial Silverfish"), yb("hatchetfish", "Hatchetfish"), yb("moonlit_boomerang", "Moonlit Boomerang Fish"), yb("murkborne_ray", "Murkborne Ray"), yb("bamboo_catfish", "Bamboo Catfish"), yb("mossback_arapaima", "Mossback Arapaima"), yb("murk_stingray", "Murk Stingray"), yb("channel_sawfish", "Channel Sawfish"), yb("boned_sturgeon", "Boned Sturgeon"), yb("oarfish", "Oarfish"), yb("snakehead", "Snakehead", Vb), yb("eldertide_leviathan", "Eldertide Leviathan", Vb), yb("pithead", "Pithead"), yb("electric_eel", "Electric Eel"), yb("shadow_darter", "Shadow Darter"), yb("abyss_carp", "Abyss Carp"), yb("nomai_moray", "Nomai Moray"), yb("silver_dragonfish", "Silver Dragonfish"), yb("giant_moray", "Giant Moray"), yb("coelacanth", "Coelacanth", Vb), yb("frost_herring", "Frost Herring"), yb("permafrost_halibut", "Permafrost Halibut"), yb("glacial_lanternfish", "Glacial Lanternfish"), yb("frozen_grenadier", "Frozen Grenadier"), yb("blackfin_icefish", "Blackfin Icefish"), yb("moonfish", "Moonfish"), yb("alpha_strongfish", "Alpha Moon Strongfish"), yb("deep_lanternfish", "Deepwater Lanternfish", Vb), yb("pearlescent_moonfish", "Pearlescent Moonfish", Vb), {
        id: "rotten_flesh",
        category: "combat",
        item: "Rotten Flesh",
        drops: ["Rotten Flesh"],
        tiers: Hb
      }, {
        id: "rotten_brain",
        category: "combat",
        item: "Rotten Brain",
        drops: ["Rotten Brain"],
        tiers: qb
      }, {
        id: "iron_fragment",
        category: "combat",
        item: "Iron Fragment",
        drops: ["Iron Fragment"],
        tiers: qb
      }],
      Zb = (new Map(pb.map((YY => [YY.id, YY]))), new Map),
      fb = new Map;
    for (const uB of pb) {
      for (const [YY, QY] of Object.entries(null !== (Cb = uB.blocks) && void 0 !== Cb ? Cb : {})) {
        var Cb;
        Zb.set(YY, {
          collection: uB,
          amount: QY
        })
      }
      for (const YY of null !== (ob = uB.drops) && void 0 !== ob ? ob : []) {
        var ob;
        fb.set(YY, uB)
      }
    }

    function Fb(YY, QY) {
      let bY = 0;
      for (; bY < YY.tiers.length && QY >= YY.tiers[bY].amount;) bY++;
      return bY
    }
    const xb = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX"];

    function Kb(YY) {
      return xb[YY - 1]
    }
    const eb = "skyblockCollectionsView";
    class Db extends yY {
      constructor(YY, QY) {
        let bY = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "en-GB",
          lY = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : YY => YY;
        super(YY, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {}, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {}), this.translate = QY, this.locale = bY, this.itemName = lY, this.counts = null, this.category = "mining", this.selected = pb[0].id, this.snapshot = {
          enabled: !1,
          open: !1,
          categories: [],
          collections: [],
          detail: null,
          tiersUnlocked: ""
        }, this.selectCategory = YY => {
          this.category = YY, this.selected = this.inCategory(YY)[0].id, this.emit()
        }, this.select = YY => {
          this.selected = YY, this.emit()
        }
      }
      setTranslator(YY, QY, bY) {
        this.translate = YY, this.locale = QY, this.itemName = bY, this.emit()
      }
      eZ(YY) {
        if (!this.Sf)
          if ("collOpen" !== YY.kind) {
            (YY.collFull || null === this.counts) && (this.counts = new Map);
            for (const [QY, bY] of YY.collCounts) this.counts.set(QY, bY);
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
        var YY;
        if (null === this.counts) return {
          enabled: !1,
          open: this.open,
          categories: [],
          collections: [],
          detail: null,
          tiersUnlocked: ""
        };
        const QY = this.inCategory(this.category).map((YY => this.collectionView(YY))),
          bY = pb.reduce(((YY, QY) => YY + this.tierOf(QY)), 0);
        return {
          enabled: !0,
          open: this.open,
          categories: kQ.map((YY => this.categoryView(YY))),
          collections: QY,
          detail: null !== (YY = QY.find((YY => YY.selected))) && void 0 !== YY ? YY : null,
          tiersUnlocked: this.translate("skyblockGame:collectionTiersUnlocked", {
            count: this.number(bY)
          })
        }
      }
      categoryView(YY) {
        const QY = this.inCategory(YY),
          bY = QY.reduce(((YY, QY) => YY + this.tierOf(QY)), 0),
          lY = QY.reduce(((YY, QY) => YY + QY.tiers.length), 0);
        return {
          id: YY,
          label: this.translate(`skyblockGame:${YY}`),
          icon: eQ[YY],
          tiers: this.translate("skyblockGame:collectionProgress", {
            current: this.number(bY),
            target: this.number(lY)
          }),
          selected: YY === this.category
        }
      }
      collectionView(YY) {
        var QY, bY;
        const lY = null !== (QY = this.counts.get(YY.id)) && void 0 !== QY ? QY : 0,
          HY = Fb(YY, lY),
          vY = null !== (bY = YY.tiers[HY]) && void 0 !== bY ? bY : null,
          qY = 0 === HY ? 0 : YY.tiers[HY - 1].amount;
        return {
          id: YY.id,
          name: this.itemName(YY.item),
          icon: YY.item,
          selected: YY.id === this.selected,
          locked: 0 === lY,
          count: this.translate("skyblockGame:collectionCount", {
            count: this.number(lY)
          }),
          tier: 0 === HY ? this.translate("skyblockGame:collectionNoTier") : this.tierLabel(HY),
          percent: null === vY ? 100 : Math.min(100, (lY - qY) / (vY.amount - qY) * 100),
          progress: null === vY ? this.translate("skyblockGame:max") : this.translate("skyblockGame:collectionProgress", {
            current: this.number(lY),
            target: this.number(vY.amount)
          }),
          nextReward: null === vY ? null : this.reward(YY, vY.coins, vY.xp)
        }
      }
      reward(YY, QY, bY) {
        return this.translate("skyblockGame:collectionReward", {
          coins: this.number(QY),
          xp: this.number(bY),
          skill: this.translate(`skyblockGame:${YY.category}`)
        })
      }
      tierLabel(YY) {
        return this.translate("skyblockGame:collectionTier", {
          tier: Kb(YY)
        })
      }
      tierOf(YY) {
        var QY;
        return Fb(YY, null !== (QY = this.counts.get(YY.id)) && void 0 !== QY ? QY : 0)
      }
      inCategory(YY) {
        return pb.filter((QY => QY.category === YY))
      }
      number(YY) {
        return YY.toLocaleString(this.locale)
      }
    }
    const Gb = "skyblockPortalTransitView",
      Ab = "skyblockPortalArrival";
    class Lb {
      constructor(YY, QY) {
        let bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now;
        this.Rp = YY, this.storage = QY, this.now = bY, this.view = null, this.token = 0, this.hideTimer = null
      }
      getSnapshot() {
        return this.view
      }
      eZ(YY) {
        const QY = {
          zoneNameKey: YY.transitZoneNameKey,
          variation: YY.transitZoneVariation,
          colour: YY.transitColour,
          departedAt: this.now()
        };
        this.storage.setItem(Ab, QY), this.show("departure", QY.zoneNameKey, QY.colour, YY.transitDurationMs, YY.transitDurationMs + 1500, (() => {
          this.storage.removeItem(Ab)
        }))
      }
      resumeArrival(YY) {
        const QY = this.storage.getItem(Ab);
        this.storage.removeItem(Ab), null === QY || QY.variation !== YY || this.now() - QY.departedAt > 3e4 || this.show("arrival", QY.zoneNameKey, QY.colour, 3200, 2e4)
      }
      finishArrival(YY) {
        var QY;
        "arrival" === (null === (QY = this.view) || void 0 === QY ? void 0 : QY.phase) && this.view.token === YY && (this.clearTimer(), this.view = null, this.Rp(null))
      }
      dispose() {
        this.clearTimer()
      }
      show(YY, QY, bY, lY, HY, vY) {
        this.clearTimer(), this.view = {
          token: ++this.token,
          phase: YY,
          zoneNameKey: QY,
          colour: bY,
          durationMs: lY
        }, this.Rp(this.view), this.hideTimer = setTimeout((() => {
          this.hideTimer = null, this.view = null, this.Rp(null), null === vY || void 0 === vY || vY()
        }), HY)
      }
      clearTimer() {
        null !== this.hideTimer && (clearTimeout(this.hideTimer), this.hideTimer = null)
      }
    }
    const mb = "skyblockDailyRewardView",
      Pb = "skyblockDailyRewardCoin";
    class rb {
      constructor(YY, QY, bY, lY) {
        let HY = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {},
          vY = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => {},
          qY = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : () => {},
          BY = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : () => {},
          VY = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : performance.now.bind(performance);
        this.Rp = YY, this.isBusy = QY, this.holdQuestPopups = bY, this.onHeldCoinsChanged = lY, this.onCoinLanded = HY, this.onStarted = vY, this.onFinished = qY, this.onItemLanded = BY, this.now = VY, this.held = [], this.queue = [], this.playing = null, this.token = 0
      }
      getSnapshot() {
        var YY, QY;
        return null !== (YY = null === (QY = this.playing) || void 0 === QY ? void 0 : QY.view) && void 0 !== YY ? YY : null
      }
      getHeldCoins() {
        var YY, QY;
        let bY = 0;
        for (const lY of this.held) bY += lY.coins;
        return bY - (null !== (YY = null === (QY = this.playing) || void 0 === QY ? void 0 : QY.released) && void 0 !== YY ? YY : 0)
      }
      eZ(YY) {
        "dailyRewardClaimed" !== YY.kind ? (this.queue.push(YY), this.AZ()) : this.held.push({
          coins: YY.dailyRewardCoins,
          receivedAt: this.now()
        })
      }
      AZ() {
        const YY = this.now();
        if (null === this.playing) return this.releaseUnshown(YY), void this.startNext(YY);
        const QY = this.playing,
          bY = YY - QY.startedAt,
          lY = QY.view.flyingCoins,
          HY = function(YY, QY) {
            let bY = 0;
            for (; bY < QY && cb(bY, QY) <= YY;) bY++;
            return bY
          }(bY, lY);
        if (HY !== QY.landed) {
          for (let YY = HY - QY.landed > 2 ? HY - 1 : QY.landed; YY < HY; YY++) this.onCoinLanded(YY, lY);
          QY.landed = HY, QY.released = Math.round(QY.view.coins * HY / lY), this.onHeldCoinsChanged()
        }
        for (; QY.itemsLanded < QY.view.items.length && 2e3 + 160 * QY.itemsLanded + 630 <= bY;) this.onItemLanded(QY.itemsLanded), QY.itemsLanded++;
        bY >= QY.view.durationMs && (this.finish(), this.startNext(YY))
      }
      dispose() {
        null !== this.playing && this.holdQuestPopups(!1), this.playing = null, this.queue = [], this.held = [], this.Rp(null)
      }
      startNext(YY) {
        if (0 === this.queue.length || this.isBusy()) return;
        const QY = this.queue.shift();
        this.token++;
        const bY = {
          token: this.token,
          day: QY.dailyRewardDay,
          coins: QY.dailyRewardCoins,
          items: QY.dailyRewardItems,
          durationMs: 5e3,
          flyingCoins: QY.dailyRewardDay === jY ? 24 : 14
        };
        this.playing = {
          view: bY,
          startedAt: YY,
          landed: 0,
          released: 0,
          itemsLanded: 0
        }, this.holdQuestPopups(!0), this.Rp(bY), this.onStarted(bY)
      }
      finish() {
        this.held.shift(), this.playing = null, this.holdQuestPopups(!1), this.Rp(null), this.onHeldCoinsChanged(), this.onFinished()
      }
      releaseUnshown(YY) {
        if (this.queue.length > 0 || 0 === this.held.length) return;
        const QY = this.held.length;
        this.held = this.held.filter((QY => YY - QY.receivedAt < 6e4)), this.held.length !== QY && this.onHeldCoinsChanged()
      }
    }

    function jb(YY, QY) {
      return 450 + 715 * YY / (QY - 1)
    }

    function cb(YY, QY) {
      return jb(YY, QY) + 650
    }
    const hb = "skyblockMailboxView";
    class wb {
      constructor(YY, QY) {
        let bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {},
          lY = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : performance.now.bind(performance);
        this.Rp = YY, this.isBusy = QY, this.onStarted = bY, this.now = lY, this.waiting = [], this.playing = null, this.token = 0, this.itemName = YY => YY
      }
      getSnapshot() {
        var YY, QY;
        return null !== (YY = null === (QY = this.playing) || void 0 === QY ? void 0 : QY.view) && void 0 !== YY ? YY : null
      }
      setItemName(YY) {
        this.itemName = YY
      }
      eZ(YY) {
        this.waiting.push(...YY.mailLetters), this.AZ()
      }
      AZ() {
        const YY = this.now();
        null !== this.playing && YY - this.playing.startedAt >= this.playing.view.durationMs && (this.playing = null, this.Rp(null)), null === this.playing && this.waiting.length > 0 && !this.isBusy() && this.start(YY)
      }
      dispose() {
        this.playing = null, this.waiting = [], this.Rp(null)
      }
      start(YY) {
        const QY = this.waiting.slice(0, 3);
        this.token++;
        const bY = {
          token: this.token,
          letters: QY.map((YY => this.toView(YY))),
          more: this.waiting.length - QY.length,
          durationMs: 4500 + 700 * QY.length
        };
        this.waiting = [], this.playing = {
          view: bY,
          startedAt: YY
        }, this.Rp(bY), this.onStarted(bY)
      }
      toView(YY) {
        return {
          coins: YY.mailCoins,
          items: YY.mailItems.map((YY => {
            var QY;
            return {
              itemName: YY.mailItemName,
              amount: YY.mailItemAmount,
              label: null !== (QY = YY.mailItemLabel) && void 0 !== QY ? QY : this.itemName(YY.mailItemName)
            }
          })),
          reasonKey: YY.mailReasonKey,
          reasonParams: YY.mailReasonParams
        }
      }
    }
    const db = "skyblockQuestGraphView",
      gb = "skyblockDevQuestJump";

    function zb(YY) {
      if (0 === YY.length) return "";
      const QY = [`M ${YY[0].x} ${YY[0].y}`];
      for (let lY = 1; lY < YY.length - 1; lY++) {
        const bY = YY[lY + 1];
        QY.push(`Q ${YY[lY].x} ${YY[lY].y} ${(YY[lY].x+bY.x)/2} ${(YY[lY].y+bY.y)/2}`)
      }
      const bY = YY[YY.length - 1];
      return QY.push(`L ${bY.x} ${bY.y}`), QY.join(" ")
    }

    function ib(YY, QY) {
      return YY < QY ? `${YY}|${QY}` : `${QY}|${YY}`
    }
    class ub extends yY {
      constructor(YY, QY) {
        let bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {},
          lY = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {},
          HY = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {},
          vY = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => {},
          qY = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : {
            getItem: () => null,
            setItem: () => {},
            removeItem: () => {}
          },
          BY = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : Date.now;
        super(YY, bY, lY), this.translate = QY, this.requestJump = HY, this.requestArrive = vY, this.storage = qY, this.now = BY, this.layout = null, this.hoveredId = null, this.graphCount = 0, this.snapshot = {
          enabled: !1,
          open: !1,
          width: 0,
          height: 0,
          nodes: [],
          edges: [],
          planning: !1
        }, this.hover = YY => {
          YY !== this.hoveredId && (this.hoveredId = YY, this.emit())
        }, this.jump = YY => {
          this.close(), this.requestJump(YY)
        }
      }
      eZ(YY) {
        if (!this.Sf)
          if ("graph" !== YY.kind) {
            if ("jumping" === YY.kind) {
              const QY = {
                questId: YY.graphQuestId,
                variation: YY.graphVariation,
                completes: YY.graphCompletesOnArrival,
                departedAt: this.now()
              };
              this.storage.setItem(gb, QY)
            }
          } else {
            const QY = ++this.graphCount;
            bY.e(153).then((() => bY(9195))).then((bY => {
              let {
                default: lY
              } = bY;
              this.Sf || QY !== this.graphCount || (this.layout = function(YY, QY, bY) {
                var lY, HY;
                const vY = new YY.graphlib.Graph;
                vY.setGraph({
                  rankdir: "LR",
                  ranksep: 70,
                  nodesep: 14,
                  marginx: 24,
                  marginy: 24
                }), vY.setDefaultEdgeLabel((() => ({})));
                const qY = new Set;
                for (const pY of QY) qY.add(pY.graphQuestId), vY.setNode(pY.graphQuestId, {
                  width: 190,
                  height: 52
                });
                const BY = bY.filter((YY => qY.has(YY.graphFromId) && qY.has(YY.graphToId) && YY.graphFromId !== YY.graphToId)),
                  VY = new Map;
                for (const pY of [...BY].sort(((YY, QY) => Number("awaits" === YY.graphEdgeKind) - Number("awaits" === QY.graphEdgeKind)))) {
                  const YY = ib(pY.graphFromId, pY.graphToId);
                  VY.has(YY) || (VY.set(YY, pY), vY.setEdge(pY.graphFromId, pY.graphToId))
                }
                YY.layout(vY);
                const yY = vY.graph();
                return {
                  width: Math.ceil(null !== (lY = yY.width) && void 0 !== lY ? lY : 0),
                  height: Math.ceil(null !== (HY = yY.height) && void 0 !== HY ? HY : 0),
                  nodes: QY.map((YY => {
                    var QY, bY;
                    const lY = vY.node(YY.graphQuestId);
                    return {
                      node: YY,
                      left: (null !== (QY = lY.x) && void 0 !== QY ? QY : 0) - 95,
                      top: (null !== (bY = lY.y) && void 0 !== bY ? bY : 0) - 26
                    }
                  })),
                  edges: BY.map((YY => {
                    var QY;
                    const bY = VY.get(ib(YY.graphFromId, YY.graphToId)),
                      lY = null !== (QY = vY.edge(bY.graphFromId, bY.graphToId).points) && void 0 !== QY ? QY : [];
                    return {
                      edge: YY,
                      key: `${YY.graphFromId}|${YY.graphToId}|${YY.graphEdgeKind}`,
                      path: zb(bY.graphFromId === YY.graphFromId ? lY : [...lY].reverse())
                    }
                  })),
                  plans: new Map(QY.map((YY => [YY.graphQuestId, new Set([YY.graphQuestId, ...YY.graphPlanIds])])))
                }
              }(lY, YY.graphNodes, YY.graphEdges), this.show())
            })).catch((YY => {
              console.error("The quest graph could not be laid out", YY)
            }))
          }
      }
      resumeJump(YY) {
        const QY = this.storage.getItem(gb);
        this.storage.removeItem(gb), null === QY || QY.variation !== YY || this.now() - QY.departedAt > 6e4 || this.requestArrive(QY.questId, QY.completes)
      }
      setTranslator(YY) {
        this.translate = YY, this.emit()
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
        var YY, QY;
        return null !== (YY = null === this.hoveredId || null === (QY = this.layout) || void 0 === QY ? void 0 : QY.plans.get(this.hoveredId)) && void 0 !== YY ? YY : new Set
      }
      buildSnapshot() {
        const YY = this.layout;
        if (null === YY) return {
          enabled: !1,
          open: this.open,
          width: 0,
          height: 0,
          nodes: [],
          edges: [],
          planning: !1
        };
        const QY = this.getPlan();
        return {
          enabled: !0,
          open: this.open,
          width: YY.width,
          height: YY.height,
          nodes: YY.nodes.map((YY => {
            let {
              node: bY,
              left: lY,
              top: HY
            } = YY;
            return {
              id: bY.graphQuestId,
              name: this.translate(bY.graphNameKey),
              detail: null === bY.graphGiverName ? bY.graphZoneId : `${bY.graphGiverName} \xb7 ${bY.graphZoneId}`,
              state: bY.graphState,
              left: lY,
              top: HY,
              inPlan: QY.has(bY.graphQuestId),
              hovered: bY.graphQuestId === this.hoveredId
            }
          })),
          edges: YY.edges.map((YY => {
            let {
              edge: bY,
              key: lY,
              path: HY
            } = YY;
            return {
              key: lY,
              kind: bY.graphEdgeKind,
              path: HY,
              inPlan: QY.has(bY.graphFromId) && QY.has(bY.graphToId)
            }
          })),
          planning: QY.size > 0
        }
      }
    }
    var Ob = bY(42346);
    const Wb = 250,
      tb = 2150,
      Eb = -2.8,
      Ub = 2.2,
      Nb = -27,
      Ib = {
        zeta: .34,
        period: .7,
        lead: .1,
        rush: .04
      },
      sb = {
        zeta: .45,
        period: .55,
        delay: .12,
        to: 1.25
      },
      nb = Math.round(50 + 1e3 * (sb.delay + sb.period / 2)),
      Mb = "\u16a0\u16a2\u16a6\u16a8\u16b1\u16b2\u16b7\u16b9\u16ba\u16be\u16c1\u16c3\u16c7\u16c8\u16c9\u16ca\u16cf\u16d2\u16d6\u16d7\u16da\u16dc\u16de\u16df",
      ab = Array.from({
        length: 26
      }, ((YY, QY) => {
        const bY = 2.39996 * QY,
          lY = .5 + .618034 * QY % 1 * .23,
          HY = QY % 3 !== 2;
        return {
          rune: HY ? Mb[7 * QY % 24] : "",
          style: {
            "--from-x": `calc(var(--sword-size) * ${(Math.cos(bY)*lY).toFixed(3)})`,
            "--from-y": `calc(var(--sword-size) * ${(Math.sin(bY)*lY).toFixed(3)})`,
            "--spin": 40 * (QY % 5 - 2) + "deg",
            "--size": (HY ? 1 + QY % 4 * .2 : .3 + QY % 2 * .15) + "rem",
            "--duration": `${(1.8+7*QY%5*.35).toFixed(2)}s`,
            "--delay": `${(-.83*QY%3).toFixed(2)}s`
          }
        }
      }));

    function Xb(YY, QY) {
      return Array.from({
        length: 30 + 3 * YY + (QY ? 10 : 0)
      }, ((YY, QY) => {
        const bY = QY < 4,
          lY = bY ? "#fff" : Math.random() < .25 ? "#ff922b" : "#ffe08a",
          HY = bY ? 7 + 3 * Math.random() : 3.5 + 5 * Math.random(),
          vY = bY ? 2.2 : .6 + Math.random(),
          qY = bY ? .3 : Math.random() < .5 ? .16 : .24,
          BY = bY ? 600 + 100 * Math.random() : 280 + 280 * Math.random();
        return {
          "--c": lY,
          "--angle": `${Math.round(220*(Math.random()-.5)+15)}deg`,
          "--distance": `${HY.toFixed(2)}rem`,
          "--length": `${vY.toFixed(2)}rem`,
          "--width": `${qY}rem`,
          "--duration": `${Math.round(BY)}ms`,
          "--delay": `${Math.round(40*Math.random())}ms`,
          "--fall": `${(1+Math.random()).toFixed(2)}rem`
        }
      }))
    }

    function Tb(YY) {
      let {
        zeta: QY,
        period: bY
      } = YY;
      const lY = 2 * Math.PI / bY;
      return {
        w: lY,
        decay: QY * lY / Math.sqrt(1 - QY * QY)
      }
    }
    let Rb = !1;

    function Sb() {
      if (Rb) return;
      Rb = !0;
      const YY = document.createElement("style");
      YY.textContent = function() {
        const YY = Tb(Ib),
          QY = Tb(sb),
          bY = QY => Math.exp(-YY.decay * QY) * Math.sin(YY.w * QY),
          lY = bY(Math.atan(YY.w / YY.decay) / YY.w),
          HY = .25,
          vY = 2.15,
          qY = Math.round(215),
          BY = [];
        for (let VY = 0; VY <= qY; VY++) {
          const YY = VY / qY * vY;
          let yY = Math.sin(Math.min(YY, HY) / HY * Math.PI / 2) ** 2,
            pY = 0,
            ZY = 1,
            fY = 1 - .2 * yY,
            CY = 1;
          if (YY >= HY) {
            const qY = YY - HY,
              BY = Math.max(0, qY - .05);
            yY = Math.exp(-BY / .05), pY = bY(BY + Ib.lead * (1 - Math.exp(-BY / Ib.rush))) / lY;
            const VY = BY - sb.delay,
              oY = VY <= 0 ? 0 : 1 - Math.exp(-QY.decay * VY) * (Math.cos(QY.w * VY) + QY.decay / QY.w * Math.sin(QY.w * VY)),
              FY = Math.max(0, (YY - 1.77) / (vY - 1.77));
            ZY = (1 + (sb.to - 1) * oY) * (1 + .08 * FY), fY = 1.1 + 1.5 * Math.exp(-qY / .07) + .3 * Math.exp(-(((1e3 * qY - nb) / 100) ** 2)) + .8 * FY, CY = 1 - FY ** 1.5
          }
          const oY = .15 * yY + Eb * pY,
            FY = -.1 * yY + Ub * pY,
            xY = 3 * yY + Nb * pY;
          BY.push(`${(VY/qY*100).toFixed(3)}% { opacity: ${CY.toFixed(3)}; transform: translate(${oY.toFixed(3)}rem, ${FY.toFixed(3)}rem) rotate(${xY.toFixed(2)}deg) scale(${ZY.toFixed(3)}); filter: brightness(${fY.toFixed(2)}) drop-shadow(0 0 0.8rem color-mix(in srgb, var(--tier) 55%, transparent)); }`)
        }
        return `@keyframes SkyblockForgeSwordBurst { ${BY.join(" ")} }`
      }(), document.head.append(YY)
    }
    const Jb = "skyblockForgeView",
      kb = {
        Blade: "skyblockGame:forgeSlotBlade",
        Guard: "skyblockGame:forgeSlotGuard",
        Handle: "skyblockGame:forgeSlotHandle"
      };
    class Yl extends yY {
      constructor(YY, QY, bY, HY, vY) {
        super(YY, bY, HY), this.translate = QY, this.requestForge = vY, this.snapshot = void 0, this.owned = {}, this.coal = 0, this.received = !1, this.awaitingReply = !1, this.replyTimeout = null, this.status = null, this.forging = null, this.forgeId = 0, this.arriving = null, this.selected = {
          Blade: null,
          Guard: null,
          Handle: null
        }, this.onForgeStarted = null, this.onPartSelected = null, this.onOpened = null, this.select = (YY, QY) => {
          var bY, lY;
          null !== this.forging || (null !== (bY = this.owned[(0, Ob.o)(QY, YY)]) && void 0 !== bY ? bY : 0) <= 0 || (this.selected[YY] = this.selected[YY] === QY ? null : QY, this.status = null, null === (lY = this.onPartSelected) || void 0 === lY || lY.call(this), this.emit())
        }, this.forge = YY => {
          var QY, bY;
          const HY = this.selectedParts();
          if (null === HY || this.awaitingReply || null !== this.forging || !this.open) return;
          const vY = (0, Ob.m)(HY);
          if (null === vY || vY.coalCost > this.coal) return;
          const qY = this.preview(vY),
            BY = null !== (QY = null === (bY = this.onForgeStarted) || void 0 === bY ? void 0 : bY.call(this, qY.tier, qY.named, YY)) && void 0 !== QY ? QY : () => {};
          if (this.dropArrival(), YY) {
            const YY = {
              id: ++this.forgeId,
              preview: qY,
              timers: [],
              stopSounds: BY,
              landed: !1,
              reply: null
            };
            YY.timers.push(setTimeout((() => {
              YY.landed = !0, null !== YY.reply && (this.apply(YY.reply), YY.reply = null, this.emit())
            }), Wb), setTimeout((() => {
              this.finishForge(YY)
            }), tb)), this.forging = YY
          }
          this.awaitingReply = !0, this.replyTimeout = setTimeout((() => {
            this.replyTimeout = null, this.awaitingReply = !1, this.emit()
          }), lY.c), this.emit(), this.requestForge(HY)
        }, this.snapshot = this.buildSnapshot()
      }
      eZ(YY) {
        var QY;
        if (this.received = !0, this.awaitingReply = !1, this.clearReplyTimeout(), "open" === YY.forgeMessageKind) return this.dropForge(), this.apply(YY), this.status = null, this.show(), void(null === (QY = this.onOpened) || void 0 === QY || QY.call(this));
        const bY = this.forging;
        if (null !== bY && null !== YY.forgeRefusalKey) this.dropForge();
        else if (null !== bY && !bY.landed) return void(bY.reply = YY);
        this.apply(YY), this.emit()
      }
      apply(YY) {
        if (this.owned = YY.forgeOwnedParts, this.coal = YY.forgeCoalOwned, this.keepSelectionOwned("open" === YY.forgeMessageKind), null !== YY.forgeForgedSwordId) {
          var QY;
          const bY = (0, Ob.m)(YY.forgeForgedSwordId);
          this.status = {
            tone: "forged",
            key: "skyblockGame:forgeForged",
            params: {
              sword: null !== (QY = null === bY || void 0 === bY ? void 0 : bY.displayName) && void 0 !== QY ? QY : ""
            }
          }
        } else null !== YY.forgeRefusalKey && (this.status = {
          tone: "refused",
          key: YY.forgeRefusalKey,
          params: {}
        })
      }
      setTranslator(YY) {
        this.translate = YY, this.emit()
      }
      isEnabled() {
        return this.received
      }
      onClosed() {
        this.dropForge(), this.dropArrival(), this.status = null, this.awaitingReply = !1, this.clearReplyTimeout()
      }
      finishForge(YY) {
        var QY;
        this.forging = null;
        const bY = this.selectedParts(),
          lY = setTimeout((() => {
            this.arriving = null, this.emit()
          }), 400);
        this.arriving = {
          id: YY.id,
          sameSword: null !== bY && (null === (QY = (0, Ob.m)(bY)) || void 0 === QY ? void 0 : QY.displayName) === YY.preview.name,
          timer: lY
        }, this.emit()
      }
      dropForge() {
        const YY = this.forging;
        if (null !== YY) {
          this.forging = null;
          for (const QY of YY.timers) clearTimeout(QY);
          YY.stopSounds(), null !== YY.reply && this.apply(YY.reply)
        }
      }
      dropArrival() {
        null !== this.arriving && (clearTimeout(this.arriving.timer), this.arriving = null)
      }
      clearReplyTimeout() {
        null !== this.replyTimeout && (clearTimeout(this.replyTimeout), this.replyTimeout = null)
      }
      buildSnapshot() {
        var YY, QY, bY;
        const lY = this.selectedParts(),
          HY = null === lY ? null : (0, Ob.m)(lY),
          vY = null !== (YY = null === (QY = this.forging) || void 0 === QY ? void 0 : QY.preview) && void 0 !== YY ? YY : null === HY ? null : this.preview(HY);
        return {
          enabled: this.received,
          open: this.open,
          slots: Ob.j.map((YY => ({
            kind: YY,
            label: this.translate(kb[YY]),
            parts: this.partsFor(YY)
          }))),
          coalOwned: this.coal,
          preview: vY,
          unformedSword: Ob.h[null !== (bY = this.selected.Blade) && void 0 !== bY ? bY : "Iron"].baseSword,
          anyParts: Object.values(this.owned).some((YY => YY > 0)),
          canForge: null !== vY && !vY.coalShort && !this.awaitingReply && null === this.forging,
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
      preview(YY) {
        return {
          name: YY.displayName,
          lore: YY.lore,
          baseSword: YY.baseSword,
          enchantmentTier: YY.enchantmentTier,
          tier: Number(YY.enchantmentTier.slice(-1)),
          named: YY.named,
          stats: this.stats(YY),
          effects: YY.effects,
          coalCost: YY.coalCost,
          coalShort: null === this.forging && YY.coalCost > this.coal
        }
      }
      partsFor(YY) {
        const QY = [];
        for (const lY of Ob.d) {
          var bY;
          const HY = (0, Ob.o)(lY, YY),
            vY = null !== (bY = this.owned[HY]) && void 0 !== bY ? bY : 0;
          vY > 0 && QY.push({
            material: lY,
            itemName: HY,
            owned: vY,
            selected: this.selected[YY] === lY,
            placeholder: !1
          })
        }
        if (0 === QY.length) {
          const bY = Ob.d[0];
          QY.push({
            material: bY,
            itemName: (0, Ob.o)(bY, YY),
            owned: 0,
            selected: !1,
            placeholder: !0
          })
        }
        return QY
      }
      stats(YY) {
        const QY = [{
          label: this.translate("skyblockGame:forgeStatPower"),
          value: `\xd7${YY.powerMultiplier.toFixed(2)}`,
          better: YY.powerMultiplier > 1
        }, {
          label: this.translate("skyblockGame:forgeStatDamage"),
          value: `\xd7${YY.damageMultiplier.toFixed(2)}`,
          better: YY.damageMultiplier > 1
        }, {
          label: this.translate("skyblockGame:forgeStatSpeed"),
          value: `\xd7${(1/YY.cooldownMultiplier).toFixed(2)}`,
          better: YY.cooldownMultiplier < 1
        }, {
          label: this.translate("skyblockGame:forgeStatKnockback"),
          value: `\xd7${YY.knockbackMultiplier.toFixed(2)}`,
          better: YY.knockbackMultiplier > 1
        }];
        return YY.reachBonus > 0 && QY.push({
          label: this.translate("skyblockGame:forgeStatReach"),
          value: `+${YY.reachBonus.toFixed(1)}`,
          better: !0
        }), YY.damageReduction > 0 && QY.push({
          label: this.translate("skyblockGame:forgeStatDefence"),
          value: `${Math.round(100*YY.damageReduction)}%`,
          better: !0
        }), QY
      }
      selectedParts() {
        const {
          Blade: YY,
          Guard: QY,
          Handle: bY
        } = this.selected;
        return null === YY || null === QY || null === bY ? null : {
          blade: YY,
          guard: QY,
          handle: bY
        }
      }
      keepSelectionOwned(YY) {
        for (const bY of Ob.j) {
          var QY;
          const lY = this.selected[bY];
          if (null !== lY && (null !== (QY = this.owned[(0, Ob.o)(lY, bY)]) && void 0 !== QY ? QY : 0) > 0) continue;
          if (!YY) {
            this.selected[bY] = null;
            continue
          }
          const HY = [...Ob.d].reverse().find((YY => {
            var QY;
            return (null !== (QY = this.owned[(0, Ob.o)(YY, bY)]) && void 0 !== QY ? QY : 0) > 0
          }));
          this.selected[bY] = null !== HY && void 0 !== HY ? HY : null
        }
      }
      dispose() {
        this.received = !1, this.dropForge(), this.dropArrival(), this.clearReplyTimeout(), super.dispose()
      }
    }
    const Ql = "skyblockSmugglerView",
      bl = {
        "Red Firecracker Pebble": "skyblockGame:mortarStrike",
        "Purple Firecracker Pebble": "skyblockGame:interdimensionalStrike"
      };
    class ll extends yY {
      constructor(YY, QY, bY, HY, vY) {
        super(YY, bY, HY), this.translate = QY, this.requestBuy = vY, this.snapshot = void 0, this.day = 0, this.deals = [], this.rivets = 0, this.crests = 0, this.soldOut = new Set, this.rotatesAtMs = 0, this.received = !1, this.awaitingReply = !1, this.replyTimeout = null, this.status = null, this.boughtSlot = null, this.boughtCount = 0, this.itemName = YY => YY, this.onBought = null, this.buy = YY => {
          const QY = this.deals[YY];
          void 0 !== QY && !this.awaitingReply && this.open && !this.soldOut.has(YY) && this.canAfford(QY) && (this.awaitingReply = !0, this.replyTimeout = setTimeout((() => {
            this.replyTimeout = null, this.awaitingReply = !1, this.emit()
          }), lY.c), this.emit(), this.requestBuy(this.day, YY))
        }, this.snapshot = this.buildSnapshot()
      }
      eZ(YY) {
        if (this.received = !0, this.day = YY.smugglerDay, this.deals = YY.smugglerDeals, this.rivets = YY.smugglerRivetsOwned, this.crests = YY.smugglerCrestsOwned, this.soldOut = new Set(YY.smugglerSoldOutSlots), this.rotatesAtMs = Date.now() + YY.smugglerRotatesInMs, this.awaitingReply = !1, this.clearReplyTimeout(), "open" === YY.smugglerMessageKind) return this.status = null, this.boughtSlot = null, void this.show();
        if (this.boughtSlot = YY.smugglerBoughtSlot, null !== YY.smugglerBoughtSlot) {
          var QY, bY;
          const lY = this.deals[YY.smugglerBoughtSlot];
          this.status = {
            tone: "bought",
            key: "skyblockGame:smugglerBought",
            params: {
              item: void 0 === lY ? "" : this.dealName(lY),
              amount: String(null !== (QY = null === lY || void 0 === lY ? void 0 : lY.smugglerDealAmount) && void 0 !== QY ? QY : 0)
            }
          }, this.boughtCount++, null === (bY = this.onBought) || void 0 === bY || bY.call(this)
        } else null !== YY.smugglerRefusalKey && (this.status = {
          tone: "refused",
          key: YY.smugglerRefusalKey,
          params: {}
        });
        this.emit()
      }
      setTranslator(YY, QY, bY) {
        this.translate = YY, void 0 !== bY && (this.itemName = bY), this.emit()
      }
      isEnabled() {
        return this.received
      }
      onClosed() {
        this.status = null, this.boughtSlot = null, this.awaitingReply = !1, this.clearReplyTimeout(), this.boughtCount = 0
      }
      dealName(YY) {
        if (null !== YY.smugglerDealUniqueName) return YY.smugglerDealUniqueName;
        const QY = bl[YY.smugglerDealItem];
        return void 0 === QY ? this.itemName(YY.smugglerDealItem) : this.translate(QY)
      }
      canAfford(YY) {
        return YY.smugglerDealRivets <= this.rivets && YY.smugglerDealCrests <= this.crests
      }
      clearReplyTimeout() {
        null !== this.replyTimeout && (clearTimeout(this.replyTimeout), this.replyTimeout = null)
      }
      buildSnapshot() {
        return {
          enabled: this.received,
          open: this.open,
          deals: this.deals.map(((YY, QY) => ({
            slot: QY,
            itemName: YY.smugglerDealItem,
            displayName: this.dealName(YY),
            enchantmentTier: YY.smugglerDealEnchantmentTier,
            amount: YY.smugglerDealAmount,
            rivets: YY.smugglerDealRivets,
            crests: YY.smugglerDealCrests,
            soldOut: this.soldOut.has(QY),
            justBought: this.boughtSlot === QY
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
    const Hl = "skyblockPassageView",
      vl = {
        new: "skyblockGame:passagePhaseNew",
        waxing: "skyblockGame:passagePhaseWaxing",
        full: "skyblockGame:passagePhaseFull",
        waning: "skyblockGame:passagePhaseWaning"
      };

    function ql(YY, QY) {
      return YY(vl[QY])
    }

    function Bl(YY, QY, bY, lY) {
      const HY = Math.ceil((bY - lY) / 864e5),
        vY = ql(YY, QY);
      return HY > 1 ? YY("skyblockGame:passageNextDays", {
        phase: vY,
        days: String(HY)
      }) : YY("skyblockGame:passageNextSoon", {
        phase: vY
      })
    }
    class Vl extends yY {
      constructor(YY, QY, bY, lY) {
        let HY = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Date.now;
        super(YY, bY, lY), this.translate = QY, this.now = HY, this.snapshot = void 0, this.message = null, this.receivedAtMs = 0, this.itemName = YY => YY, this.toggle = () => {
          this.open ? this.dismiss() : this.show()
        }, this.snapshot = this.buildSnapshot()
      }
      eZ(YY) {
        this.message = YY, this.receivedAtMs = this.now(), this.emit()
      }
      setTranslator(YY, QY, bY) {
        this.translate = YY, void 0 !== bY && (this.itemName = bY), this.emit()
      }
      isEnabled() {
        return null !== this.message
      }
      describe(YY) {
        return {
          itemName: YY.passageFish,
          displayName: this.itemName(YY.passageFish),
          where: this.translate("skyblockGame:passageInWater", {
            water: this.translate(YY.passageFishWaterKey)
          })
        }
      }
      buildSnapshot() {
        const YY = this.message;
        return null === YY ? {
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
          phase: YY.passagePhase,
          phaseName: ql(this.translate, YY.passagePhase),
          visitors: YY.passageVisitors.map((YY => this.describe(YY))),
          resting: this.describe(YY.passageResting),
          nextPhase: YY.passageNextPhase,
          next: Bl(this.translate, YY.passageNextPhase, YY.passageTurnsInMs, this.now() - this.receivedAtMs)
        }
      }
      dispose() {
        this.message = null, super.dispose()
      }
    }
    const yl = "skyblockKeepersChairView";
    class pl extends yY {
      constructor(YY, QY, bY, HY, vY) {
        let qY = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Date.now;
        super(YY, bY, HY), this.translate = QY, this.requestAim = vY, this.now = qY, this.snapshot = void 0, this.islands = [], this.favoured = null, this.received = !1, this.awaitingReply = !1, this.replyTimeout = null, this.status = null, this.aimedCount = 0, this.passage = null, this.passageReceivedAtMs = 0, this.atChair = !0, this.itemName = YY => YY, this.aim = YY => {
          !this.awaitingReply && this.open && this.atChair && YY !== this.favoured && (null === YY || this.islands.some((QY => QY.keepersChairIslandId === YY && QY.keepersChairIslandRelit))) && (this.awaitingReply = !0, this.replyTimeout = setTimeout((() => {
            this.replyTimeout = null, this.awaitingReply = !1, this.emit()
          }), lY.c), this.emit(), this.requestAim(YY))
        }, this.snapshot = this.buildSnapshot()
      }
      eZ(YY) {
        var QY, bY;
        this.received = !0;
        const lY = this.favoured,
          HY = this.atChair;
        var vY;
        return this.islands = YY.keepersChairIslands, this.favoured = YY.keepersChairFavoured, this.passage = null !== (QY = YY.keepersChairPassage) && void 0 !== QY ? QY : null, this.passageReceivedAtMs = this.now(), this.atChair = null === (bY = YY.keepersChairAtChair) || void 0 === bY || bY, "place" === YY.keepersChairMessageKind ? (!HY && this.atChair && "refused" === (null === (vY = this.status) || void 0 === vY ? void 0 : vY.tone) && (this.status = null), void this.emit()) : (this.awaitingReply = !1, this.clearReplyTimeout(), "open" === YY.keepersChairMessageKind ? (this.status = null, void this.show()) : void(this.open ? (null !== YY.keepersChairRefusalKey ? this.status = {
          tone: "refused",
          key: YY.keepersChairRefusalKey,
          island: null
        } : this.favoured !== lY && (this.status = null === this.favoured ? {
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
      receivePassage(YY) {
        this.received && (this.passage = YY, this.passageReceivedAtMs = this.now(), this.emit())
      }
      setTranslator(YY, QY, bY) {
        this.translate = YY, void 0 !== bY && (this.itemName = bY), this.emit()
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
      islandName(YY) {
        const QY = this.islands.find((QY => QY.keepersChairIslandId === YY));
        return void 0 === QY ? YY : this.translate(QY.keepersChairIslandNameKey)
      }
      buildSnapshot() {
        const YY = this.atChair ? this.status : {
            tone: "refused",
            key: "skyblockGame:keepersChairTooFar",
            island: null
          },
          QY = this.passage;
        return {
          enabled: this.received,
          open: this.open,
          islands: this.islands.map((YY => {
            const QY = YY.keepersChairFeaturedFish;
            return {
              id: YY.keepersChairIslandId,
              name: this.translate(YY.keepersChairIslandNameKey),
              relit: YY.keepersChairIslandRelit,
              featuredFish: null === QY ? null : {
                itemName: QY,
                displayName: this.itemName(QY)
              },
              favoured: YY.keepersChairIslandId === this.favoured
            }
          })),
          aimed: null !== this.favoured,
          canAim: this.atChair && !this.awaitingReply,
          status: null === YY ? null : {
            tone: YY.tone,
            text: this.translate(YY.key, null === YY.island ? void 0 : {
              island: this.islandName(YY.island)
            })
          },
          aimedCount: this.aimedCount,
          almanac: null === QY ? null : {
            phase: QY.keepersChairPassagePhase,
            phaseName: ql(this.translate, QY.keepersChairPassagePhase),
            nextPhase: QY.keepersChairPassageNextPhase,
            next: Bl(this.translate, QY.keepersChairPassageNextPhase, QY.keepersChairPassageTurnsInMs, this.now() - this.passageReceivedAtMs)
          }
        }
      }
      dispose() {
        this.received = !1, this.passage = null, this.atChair = !0, this.clearReplyTimeout(), super.dispose()
      }
    }
    const Zl = "skyblockReachLogView",
      fl = ["skyblockGame:reachLogBronze", "skyblockGame:reachLogSilver", "skyblockGame:reachLogGold"],
      Cl = "Caught Fish",
      ol = [1, 2, 4];

    function Fl(YY, QY) {
      return YY.map((YY => ({
        ...YY,
        reachLogPageFish: YY.reachLogPageFish.map((YY => ({
          ...YY,
          reachLogFishFresh: QY(YY)
        })))
      })))
    }
    class xl extends yY {
      constructor(YY, QY, bY, HY, vY) {
        super(YY, bY, HY), this.translate = QY, this.requestOpen = vY, this.snapshot = void 0, this.pages = [], this.pagesCurrent = !1, this.serverFresh = 0, this.passagePhase = null, this.heldFresh = new Set, this.shown = !1, this.received = !1, this.selected = null, this.letGoShown = !1, this.awaitingReply = !1, this.replyTimeout = null, this.newsToken = 0, this.news = !1, this.pageViews = null, this.newsTimeout = null, this.itemName = YY => YY, this.ask = () => {
          !this.received || this.open || this.awaitingReply || (this.pagesCurrent && 0 === this.serverFresh ? this.showPages() : (this.awaitingReply = !0, this.replyTimeout = setTimeout((() => {
            this.replyTimeout = null, this.awaitingReply = !1, this.emit()
          }), lY.c), this.emit(), this.requestOpen()))
        }, this.selectPage = YY => {
          this.pages.some((QY => QY.reachLogIslandId === YY)) && (this.selected = YY, this.emit())
        }, this.snapshot = this.buildSnapshot()
      }
      eZ(YY) {
        if (this.received = !0, "status" === YY.reachLogMessageKind) return !0 === YY.reachLogNews && this.markNews(), this.serverFresh = YY.reachLogFreshCount, this.pagesCurrent = !1, void this.emit();
        const QY = this.awaitingReply;
        if (this.awaitingReply = !1, this.clearReplyTimeout(), "unavailable" !== YY.reachLogMessageKind)
          if (this.pageViews = null, this.pages = Fl(YY.reachLogPages, (YY => YY.reachLogFishFresh || this.heldFresh.has(YY.reachLogFishItem))), this.letGoShown = YY.reachLogLetGoRibbonShown, this.pagesCurrent = !0, this.serverFresh = 0, QY) this.showPages();
          else {
            for (const YY of this.pages)
              for (const QY of YY.reachLogPageFish) QY.reachLogFishFresh && this.heldFresh.add(QY.reachLogFishItem);
            this.emit()
          }
        else this.emit()
      }
      setTranslator(YY, QY, bY) {
        this.translate = YY, this.pageViews = null, void 0 !== bY && (this.itemName = bY), this.emit()
      }
      isEnabled() {
        return this.received
      }
      onClosed() {
        this.shown && (this.shown = !1, this.pageViews = null, this.pages = Fl(this.pages, (() => !1)))
      }
      showPages() {
        this.heldFresh.clear(), this.selected = this.pickPage(), this.show(), this.shown = this.isOpen()
      }
      pickPage() {
        var YY, QY, bY, lY;
        const HY = this.pages.find((YY => YY.reachLogPageFish.some((YY => YY.reachLogFishFresh))));
        if (void 0 !== HY) return HY.reachLogIslandId;
        if (null !== this.selected && this.pages.some((YY => YY.reachLogIslandId === this.selected))) return this.selected;
        return null !== (YY = null !== (QY = null === (bY = this.pages.filter((YY => YY.reachLogIslandAwake)).at(-1)) || void 0 === bY ? void 0 : bY.reachLogIslandId) && void 0 !== QY ? QY : null === (lY = this.pages[0]) || void 0 === lY ? void 0 : lY.reachLogIslandId) && void 0 !== YY ? YY : null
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
        return this.pages.map((YY => {
          var QY;
          return {
            id: YY.reachLogIslandId,
            name: this.translate(YY.reachLogIslandNameKey),
            awake: YY.reachLogIslandAwake,
            gold: YY.reachLogPageGold,
            caught: YY.reachLogPageFish.filter((YY => YY.reachLogFishCaught && !YY.reachLogFishVisitor)).length,
            total: YY.reachLogPageFish.filter((YY => !YY.reachLogFishVisitor)).length,
            fish: YY.reachLogPageFish.map((YY => {
              const QY = YY.reachLogFishBestKg;
              return {
                itemName: YY.reachLogFishItem,
                name: YY.reachLogFishCaught ? this.itemName(YY.reachLogFishItem) : this.translate("skyblockGame:reachLogUnknownFish"),
                caught: YY.reachLogFishCaught,
                chance: this.translate("skyblockGame:reachLogChance", {
                  count: Math.max(1, Math.round(1 / YY.reachLogFishChance))
                }),
                best: YY.reachLogFishCaught ? null === QY ? this.translate("skyblockGame:reachLogNoSize") : this.translate("skyblockGame:reachLogBest", {
                  kg: QY.toFixed(1)
                }) : this.translate("skyblockGame:reachLogNotCaught"),
                marks: YY.reachLogFishMarks,
                ribbons: ol.map((QY => 0 !== (YY.reachLogFishRibbons & QY))),
                glimmer: 0 !== (8 & YY.reachLogFishRibbons),
                halo: 0 !== (32 & YY.reachLogFishRibbons),
                fresh: YY.reachLogFishFresh,
                visitor: YY.reachLogFishVisitor
              }
            })),
            returner: this.buildReturner(null !== (QY = YY.reachLogPageReturner) && void 0 !== QY ? QY : null)
          }
        }))
      }
      buildReturner(YY) {
        return null === YY ? null : {
          itemName: YY.reachLogReturnerFishItem,
          line: this.translate(YY.reachLogReturnerLineKey, {
            name: this.translate(YY.reachLogReturnerNameKey),
            trinket: this.translate(YY.reachLogReturnerTrinketKey)
          }),
          back: YY.reachLogReturnerBack
        }
      }
      receivePassagePhase(YY) {
        null !== this.passagePhase && this.passagePhase !== YY && (this.pagesCurrent = !1), this.passagePhase = YY
      }
      dispose() {
        this.received = !1, this.pagesCurrent = !1, this.passagePhase = null, this.heldFresh.clear(), this.clearReplyTimeout(), this.clearNewsTimeout(), super.dispose()
      }
    }
    const Kl = "skyblockLampLightView";
    class el {
      constructor(YY, QY, bY) {
        this.Rp = YY, this.translate = QY, this.requestCommand = bY, this.snapshot = void 0, this.message = null, this.shop = null, this.situation = "open", this.pending = null, this.pendingOff = null, this.lastTag = 0, this.refusalKey = null, this.gainedCount = 0, this.lastGained = 0, this.atChair = !0, this.sparkle = null, this.locale = "en", this.Sf = !1, this.getSnapshot = () => this.snapshot, this.setRelease = YY => {
          YY ? this.send("releaseCatches", "on") : null === this.pendingOff && (this.pendingOff = this.request("releaseCatches", "off", (() => {
            this.pendingOff = null
          })), this.emit())
        }, this.buy = YY => {
          this.send("buy", YY)
        }, this.socket = YY => {
          this.send("socket", null !== YY && void 0 !== YY ? YY : iY)
        }, this.wearTint = YY => {
          this.send("tint", null !== YY && void 0 !== YY ? YY : iY)
        }, this.setSituation = YY => {
          this.situation = YY, this.emit()
        }, this.snapshot = this.buildSnapshot()
      }
      eZ(YY) {
        if (this.message = YY, null !== YY.lampLightShop && (this.shop = YY.lampLightShop), "open" === YY.lampLightKind && (this.refusalKey = null), "reply" === YY.lampLightKind) {
          var QY, bY;
          const vY = YY.lampLightReplyTag,
            qY = null !== vY && vY === (null === (QY = this.pendingOff) || void 0 === QY ? void 0 : QY.tag);
          var lY, HY;
          if (qY ? this.settleOff() : null !== vY && vY === (null === (bY = this.pending) || void 0 === bY ? void 0 : bY.tag) && this.settleReply(), this.refusalKey = YY.lampLightRefusalKey, null !== YY.lampLightBought && !qY) this.sparkle = {
            id: YY.lampLightBought,
            count: (null !== (lY = null === (HY = this.sparkle) || void 0 === HY ? void 0 : HY.count) && void 0 !== lY ? lY : 0) + 1
          }
        }
        YY.lampLightReleasing || (this.settleOff(), this.gainedCount = 0), "released" === YY.lampLightKind && (this.lastGained = YY.lampLightGained, this.gainedCount++), this.emit()
      }
      setAtChair(YY) {
        YY !== this.atChair && (this.atChair = YY, YY && (this.refusalKey = null), this.emit())
      }
      setTranslator(YY, QY) {
        this.translate = YY, this.locale = null !== QY && void 0 !== QY ? QY : this.locale, this.emit()
      }
      onChairClosed() {
        this.refusalKey = null, this.emit()
      }
      dispose() {
        this.settleReply(), this.settleOff(), this.message = null, this.shop = null, this.emit(), this.Sf = !0
      }
      send(YY, QY) {
        var bY;
        null === this.pending && "ready" === (null === (bY = this.message) || void 0 === bY ? void 0 : bY.lampLightStatus) && this.atChair && (this.pending = this.request(YY, QY, (() => {
          this.pending = null
        })), this.emit())
      }
      request(YY, QY, bY) {
        const HY = ++this.lastTag,
          vY = setTimeout((() => {
            bY(), this.emit()
          }), lY.c);
        return this.requestCommand({
          lampLightVerb: YY,
          lampLightChoice: QY,
          lampLightCommandTag: HY
        }), {
          tag: HY,
          timeout: vY
        }
      }
      settleOff() {
        null !== this.pendingOff && (clearTimeout(this.pendingOff.timeout), this.pendingOff = null)
      }
      settleReply() {
        null !== this.pending && (clearTimeout(this.pending.timeout), this.pending = null)
      }
      emit() {
        this.Sf || (this.snapshot = this.buildSnapshot(), this.Rp(this.snapshot))
      }
      formatLight(YY) {
        return Math.floor(YY).toLocaleString(this.locale)
      }
      formatPercent(YY) {
        const QY = 100 * YY;
        return QY >= 10 ? Math.round(QY).toLocaleString(this.locale) : QY.toLocaleString(this.locale, {
          maximumFractionDigits: 1
        })
      }
      formatOdds(YY, QY) {
        if ("bite" === YY) return this.translate("skyblockGame:lampLightBite", {
          seconds: (QY.lampLightBiteMs / 1e3).toLocaleString(this.locale, {
            maximumFractionDigits: 1
          })
        });
        if ("rare" === YY) return this.translate("skyblockGame:lampLightRare", {
          percent: this.formatPercent(QY.lampLightRareChance)
        });
        if ("notice" === YY) return null === QY.lampLightNoticeChance ? null : this.translate("skyblockGame:lampLightNotice", {
          percent: this.formatPercent(QY.lampLightNoticeChance)
        });
        const bY = "meter" === YY ? QY.lampLightMeterCatches : QY.lampLightBloomCatches;
        return null === bY ? null : this.translate("meter" === YY ? "skyblockGame:lampLightMeter" : "skyblockGame:lampLightBloomLasts", {
          catches: String(Math.round(bY))
        })
      }
      oddsLines(YY, QY) {
        const bY = (YY, QY) => {
            var bY;
            return null !== (bY = {
              bite: QY.lampLightBiteMs,
              rare: QY.lampLightRareChance,
              meter: QY.lampLightMeterCatches,
              bloom: QY.lampLightBloomCatches,
              notice: QY.lampLightNoticeChance
            } [YY]) && void 0 !== bY ? bY : 0
          },
          lY = {
            bite: !0,
            rare: !1,
            meter: !0,
            bloom: !1,
            notice: !1
          },
          HY = [];
        for (const vY of ["bite", "rare", "meter", "bloom", "notice"]) {
          const qY = this.formatOdds(vY, YY),
            BY = this.formatOdds(vY, QY);
          if (null === qY || null === BY || "bite" !== vY && "rare" !== vY && qY === BY) continue;
          const VY = bY(vY, QY) - bY(vY, YY),
            yY = lY[vY] ? VY < 0 : VY > 0;
          HY.push({
            label: vY,
            before: qY,
            after: BY,
            tone: qY === BY ? "same" : yY ? "better" : "worse"
          })
        }
        return HY
      }
      charmView(YY, QY, bY) {
        const lY = YY.lampLightCharmId.charAt(0).toUpperCase() + YY.lampLightCharmId.slice(1),
          HY = "bloom" === this.situation;
        return {
          id: YY.lampLightCharmId,
          name: this.translate(`skyblockGame:lampLightCharm${lY}`),
          effect: this.translate(`skyblockGame:lampLightCharm${lY}Effect`),
          cost: this.translate("skyblockGame:lampLightCost", {
            light: this.formatLight(YY.lampLightCharmCost)
          }),
          owned: YY.lampLightCharmOwned,
          affordable: bY >= YY.lampLightCharmCost,
          socketed: QY.lampLightSocketed === YY.lampLightCharmId,
          lines: this.oddsLines(HY ? QY.lampLightBareBloom : QY.lampLightBareOpen, HY ? YY.lampLightCharmBloom : YY.lampLightCharmOpen)
        }
      }
      buildSnapshot() {
        var YY, QY, bY, lY;
        const HY = this.message,
          vY = "ready" === (null === HY || void 0 === HY ? void 0 : HY.lampLightStatus) ? this.shop : null,
          qY = null !== (YY = null === HY || void 0 === HY ? void 0 : HY.lampLightBalance) && void 0 !== YY ? YY : 0,
          BY = this.atChair,
          VY = "loading" === (null === HY || void 0 === HY ? void 0 : HY.lampLightStatus) ? "skyblockGame:lampLightLoading" : "unreadable" === (null === HY || void 0 === HY ? void 0 : HY.lampLightStatus) ? "skyblockGame:lampLightUnreadable" : null,
          yY = "ready" !== (null === HY || void 0 === HY ? void 0 : HY.lampLightStatus) || BY ? null !== (QY = this.refusalKey) && void 0 !== QY ? QY : VY : "skyblockGame:lampLightTooFar";
        return {
          enabled: null !== HY && "locked" !== HY.lampLightStatus,
          status: null !== (bY = null === HY || void 0 === HY ? void 0 : HY.lampLightStatus) && void 0 !== bY ? bY : "loading",
          balance: this.translate("skyblockGame:lampLightBalance", {
            light: this.formatLight(qY)
          }),
          releasing: null !== (lY = null === HY || void 0 === HY ? void 0 : HY.lampLightReleasing) && void 0 !== lY && lY,
          gained: null === HY || 0 === this.gainedCount ? null : {
            text: this.translate("skyblockGame:lampLightGained", {
              light: this.formatLight(this.lastGained)
            }),
            count: this.gainedCount
          },
          canCommand: "ready" === (null === HY || void 0 === HY ? void 0 : HY.lampLightStatus) && BY && null === this.pending,
          situation: this.situation,
          shop: null === vY ? null : {
            oddsFor: this.translate("skyblockGame:lampLightOddsFor", {
              rod: vY.lampLightOddsRod,
              island: this.translate(vY.lampLightIslandNameKey)
            }),
            heldRod: null !== vY.lampLightHeldRod,
            charms: vY.lampLightCharms.map((YY => this.charmView(YY, vY, qY))),
            tints: vY.lampLightTints.map((YY => {
              const QY = YY.lampLightTintId,
                [bY, lY, HY] = YY.lampLightTintColour;
              return {
                id: QY,
                name: this.translate(`skyblockGame:lampLightTint${QY.charAt(0).toUpperCase()}${QY.slice(1)}`),
                cost: this.translate("skyblockGame:lampLightCost", {
                  light: this.formatLight(YY.lampLightTintCost)
                }),
                owned: YY.lampLightTintOwned,
                affordable: qY >= YY.lampLightTintCost,
                wearing: vY.lampLightTint === QY,
                colour: `rgb(${bY}, ${lY}, ${HY})`
              }
            })),
            wearingIslandColours: null === vY.lampLightTint
          },
          notice: null === yY ? null : this.translate(yY),
          sparkle: this.sparkle
        }
      }
    }
    const Dl = "skyblockMagmawardView";
    class Gl {
      constructor(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.Rp = YY, this.now = QY, this.snapshot = null, this.pulseToken = 0, this.pulseAt = -1 / 0, this.flareToken = 0, this.flareAt = -1 / 0, this.setLitToken = 0, this.setLitAt = -1 / 0, this.wornTokens = NY.map((() => 0)), this.wornAt = NY.map((() => -1 / 0))
      }
      getSnapshot() {
        return this.snapshot
      }
      eZ(YY) {
        var QY, bY;
        const lY = NY.map(((QY, bY) => !0 === YY.magmawardPiecesWorn[bY]));
        if (!lY.includes(!0)) return this.snapshot = null, void this.Rp(null);
        const HY = this.now(),
          vY = this.snapshot;
        null === vY && (this.wornTokens.fill(0), this.wornAt.fill(-1 / 0), this.setLitAt = -1 / 0);
        const qY = YY.magmawardFuelCarried,
          BY = !lY.includes(!1);
        let VY = null !== (QY = null === vY || void 0 === vY ? void 0 : vY.pulse) && void 0 !== QY ? QY : null,
          yY = null !== (bY = null === vY || void 0 === vY ? void 0 : vY.flare) && void 0 !== bY ? bY : null;
        YY.magmawardFuelBurned ? (VY = "burn", yY = "burn", this.pulseToken++, this.flareToken++, this.pulseAt = HY, this.flareAt = HY) : null !== vY && qY > vY.fuel && (VY = "gain", this.pulseToken++, this.pulseAt = HY), BY && null !== vY && !vY.fullSet && (yY = "fullSet", this.flareToken++, this.setLitToken++, this.flareAt = HY, this.setLitAt = HY);
        const pY = NY.map(((YY, QY) => (lY[QY] && null !== vY && !vY.pieces[QY].worn && (this.wornTokens[QY]++, this.wornAt[QY] = HY), {
          itemName: YY,
          worn: lY[QY],
          wornToken: this.wornTokens[QY],
          justWorn: lY[QY] && this.isPlaying(this.wornAt[QY], HY)
        })));
        this.snapshot = {
          pieces: pY,
          wornCount: lY.filter(Boolean).length,
          fullSet: BY,
          fuel: qY,
          fuelState: qY <= 0 ? "empty" : qY <= 3 ? "low" : "ok",
          pulse: this.isPlaying(this.pulseAt, HY) ? VY : null,
          pulseToken: this.pulseToken,
          flare: this.isPlaying(this.flareAt, HY) ? yY : null,
          flareToken: this.flareToken,
          setLit: BY && this.isPlaying(this.setLitAt, HY),
          setLitToken: this.setLitToken
        }, this.Rp(this.snapshot)
      }
      dispose() {
        this.snapshot = null, this.Rp(null)
      }
      isPlaying(YY, QY) {
        return QY - YY < 1200
      }
    }
    const Al = "skyblockGlowtideView";
    class Ll {
      constructor(YY) {
        this.Rp = YY, this.bloom = null, this.snapshot = null, this.inRangeToken = 0, this.arrow = null, this.arrowTurn = NaN, this.mountArrow = YY => {
          this.arrow = YY, this.arrowTurn = NaN
        }
      }
      getSnapshot() {
        return this.snapshot
      }
      eZ(YY) {
        this.bloom = YY.glowtideBloom, null === this.bloom && null !== this.snapshot && (this.snapshot = null, this.Rp(null))
      }
      afterRender(YY, QY) {
        const bY = this.bloom;
        if (null === bY || null === YY) return;
        const lY = bY.glowtideBloomX - YY[0],
          HY = bY.glowtideBloomZ - YY[2],
          vY = Math.hypot(lY, HY),
          qY = this.snapshot,
          BY = null !== qY && void 0 !== qY && qY.inRange ? 1 : 0,
          VY = vY <= 12.5 + BY && YY[1] - bY.glowtideBloomY <= 10 + BY;
        !VY || null !== qY && void 0 !== qY && qY.inRange || this.inRangeToken++;
        const yY = {
          colour: bY.glowtideBloomColour,
          inRange: VY,
          distance: Math.round(vY),
          inRangeToken: this.inRangeToken
        };
        (null === qY || yY.colour !== qY.colour || yY.inRange !== qY.inRange || !VY && yY.distance !== qY.distance) && (this.snapshot = yY, this.Rp(yY));
        const pY = fY.d.computeShortestRotation(QY, (0, fY.Fb)([lY, 0, HY]));
        null === this.arrow || Math.abs(pY - this.arrowTurn) < .01 || (this.arrow.style.transform = `rotate(${pY}rad)`, this.arrowTurn = pY)
      }
      dispose() {
        this.bloom = null, this.arrow = null, this.snapshot = null, this.Rp(null)
      }
    }
    const ml = "skyblockGlowMeterView";
    class Pl {
      constructor(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.Rp = YY, this.now = QY, this.snapshot = null, this.fullToken = 0, this.fullAt = -1 / 0, this.burstToken = 0, this.burstAt = -1 / 0, this.gainToken = 0, this.gainAt = -1 / 0
      }
      getSnapshot() {
        return this.snapshot
      }
      eZ(YY) {
        const QY = this.now(),
          {
            glowMeterFill: bY,
            glowMeterCapacity: lY
          } = YY,
          HY = bY >= lY,
          vY = this.snapshot;
        null !== vY && (HY && !vY.full && (this.fullToken++, this.fullAt = QY), vY.full && !HY ? (this.burstToken++, this.burstAt = QY) : bY > vY.fill && (this.gainToken++, this.gainAt = QY)), this.snapshot = {
          fill: bY,
          capacity: lY,
          ratio: Math.min(1, Math.max(0, bY / lY)),
          full: HY,
          rares: YY.glowMeterRares,
          ready: HY && this.isPlaying(this.fullAt, QY),
          fullToken: this.fullToken,
          burst: this.isPlaying(this.burstAt, QY),
          burstToken: this.burstToken,
          gained: this.isPlaying(this.gainAt, QY),
          gainToken: this.gainToken
        }, this.Rp(this.snapshot)
      }
      dispose() {
        this.snapshot = null, this.Rp(null)
      }
      isPlaying(YY, QY) {
        return QY - YY < 2e3
      }
    }
    const rl = "skyblockHushWaitView";
    class jl {
      constructor(YY) {
        this.Rp = YY, this.snapshot = null, this.token = 0, this.timers = []
      }
      getSnapshot() {
        return this.snapshot
      }
      eZ(YY) {
        let {
          hushWaitMs: QY,
          hushWaitTotalMs: bY,
          hushWaitLines: lY
        } = YY;
        if (this.clearTimers(), this.token++, 0 === lY.length) return console.warn("Skyblock: a Hush wait message came without a line"), void this.show(null);
        if (QY <= 0) return this.show({
          token: this.token,
          phase: "abandoned",
          waitMs: 3500,
          elapsedMs: 0,
          line: lY[0],
          lineIndex: 0
        }), void this.later(3500, (() => {
          this.show(null)
        }));
        const HY = Math.max(null !== bY && void 0 !== bY ? bY : QY, QY),
          vY = HY - QY,
          qY = YY => HY * YY / lY.length,
          BY = YY => {
            this.show({
              token: this.token,
              phase: "waiting",
              waitMs: HY,
              elapsedMs: vY,
              line: lY[YY],
              lineIndex: YY
            })
          };
        let VY = 0;
        for (; VY + 1 < lY.length && qY(VY + 1) <= vY;) VY++;
        BY(VY);
        for (let yY = VY + 1; yY < lY.length; yY++) this.later(qY(yY) - vY, (() => {
          BY(yY)
        }));
        this.later(QY, (() => {
          this.show(null)
        }))
      }
      dispose() {
        this.clearTimers(), this.show(null)
      }
      show(YY) {
        this.snapshot = YY, this.Rp(YY)
      }
      later(YY, QY) {
        this.timers.push(setTimeout(QY, YY))
      }
      clearTimers() {
        for (const YY of this.timers) clearTimeout(YY);
        this.timers = []
      }
    }
    const cl = "skyblockTideChartsView",
      hl = 36e5,
      wl = 864e5;

    function dl(YY, QY, bY) {
      const [lY, HY, vY, qY] = YY.tideChartArea, BY = Math.floor(QY), VY = Math.floor(bY);
      return BY >= lY && BY <= vY && VY >= HY && VY <= qY
    }

    function gl(YY, QY, bY) {
      const [lY, HY, vY, qY] = YY.tideChartWater;
      return function(YY, QY, bY, lY, HY, vY) {
        const qY = 4 - IY(Math.floor(HY) - (YY - bY), bY);
        return 5 * IY(Math.floor(vY) - (QY - lY), lY) + qY
      }(lY, HY, vY, qY, QY, bY)
    }

    function zl(YY, QY, bY) {
      const lY = YY.tideCharts;
      for (let HY = 0; HY < lY.length; HY++)
        if (dl(lY[HY], QY, bY)) return lY[HY];
      return null
    }

    function il(YY, QY, bY) {
      const lY = Math.max(0, QY - bY);
      return lY > wl ? YY("skyblockGame:tideChartsTurnDays", {
        days: String(Math.ceil(lY / wl))
      }) : lY > hl ? YY("skyblockGame:tideChartsTurnHours", {
        hours: String(Math.ceil(lY / hl))
      }) : YY("skyblockGame:tideChartsTurnSoon")
    }
    class ul extends yY {
      constructor(YY, QY, bY, lY) {
        let HY = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Date.now;
        super(YY, bY, lY), this.translate = QY, this.now = HY, this.snapshot = void 0, this.message = null, this.receivedAtMs = 0, this.hereIsland = null, this.hereCell = -1, this.lastX = Number.NaN, this.lastZ = Number.NaN, this.picked = null, this.lastIsland = null, this.pulse = {
          island: "",
          cells: 0,
          token: 0,
          atMs: 0
        }, this.cast = null, this.castToken = 0, this.turnsCheckedAtMs = 0, this.toggle = () => {
          this.open ? this.dismiss() : (this.picked = null, this.show())
        }, this.Jf = YY => {
          this.picked = YY, this.emit()
        }, this.snapshot = this.buildSnapshot()
      }
      eZ(YY) {
        const QY = this.message;
        if (null !== QY)
          for (const lY of YY.tideCharts) {
            var bY;
            const YY = QY.tideCharts.find((YY => YY.tideChartIsland === lY.tideChartIsland)),
              HY = lY.tideChartLit & ~(null !== (bY = null === YY || void 0 === YY ? void 0 : YY.tideChartLit) && void 0 !== bY ? bY : 0);
            void 0 !== YY && 0 !== HY && (this.pulse = {
              island: lY.tideChartIsland,
              cells: HY,
              token: this.pulse.token + 1,
              atMs: this.now()
            })
          }
        this.message = YY, this.receivedAtMs = this.now(), this.locate(this.lastX, this.lastZ), this.emit()
      }
      locate(YY, QY) {
        var bY;
        const lY = null === this.message || Number.isNaN(YY) ? null : zl(this.message, YY, QY),
          HY = null !== (bY = null === lY || void 0 === lY ? void 0 : lY.tideChartIsland) && void 0 !== bY ? bY : null,
          vY = null === lY ? -1 : function(YY, QY, bY) {
            const [lY, HY, vY, qY] = YY.tideChartWater;
            return function(YY, QY, bY, lY, HY, vY, qY) {
              return ((HY - YY) / (bY + qY)) ** 2 + ((vY - QY) / (lY + qY)) ** 2 <= 1
            }(lY, HY, vY, qY, QY, bY, 2) ? gl(YY, QY, bY) : -1
          }(lY, YY, QY);
        return (HY !== this.hereIsland || vY !== this.hereCell) && (this.hereIsland = HY, this.hereCell = vY, null !== HY && (this.lastIsland = HY), !0)
      }
      afterRender(YY) {
        if (null === this.message) return;
        this.lastX = null === YY ? Number.NaN : YY[0], this.lastZ = null === YY ? Number.NaN : YY[2];
        const QY = this.locate(this.lastX, this.lastZ),
          bY = this.expirePulses();
        (QY || bY || this.turnsChanged()) && this.emit()
      }
      turnsChanged() {
        const YY = this.now();
        return !(!this.open || YY - this.turnsCheckedAtMs < 3e4 || null === this.message) && (this.turnsCheckedAtMs = YY, il(this.translate, this.message.tideChartTurnsInMs, YY - this.receivedAtMs) !== this.snapshot.turnsText)
      }
      castLanded(YY, QY) {
        const bY = null === this.message ? null : zl(this.message, YY, QY);
        if (null === bY) return;
        const lY = gl(bY, YY, QY);
        0 === (bY.tideChartPreBlank & 1 << lY) && (this.cast = {
          island: bY.tideChartIsland,
          cell: lY,
          token: ++this.castToken,
          atMs: this.now()
        }, this.emit())
      }
      expirePulses() {
        const YY = this.now();
        let QY = !1;
        return 0 !== this.pulse.cells && YY - this.pulse.atMs >= 1500 && (this.pulse = {
          ...this.pulse,
          cells: 0
        }, QY = !0), null !== this.cast && YY - this.cast.atMs >= 1500 && (this.cast = null, QY = !0), QY
      }
      setTranslator(YY) {
        this.translate = YY, this.emit()
      }
      isEnabled() {
        return null !== this.message && this.message.tideCharts.length > 0
      }
      onClosed() {
        this.picked = null
      }
      findChart(YY, QY) {
        var bY;
        return null !== (bY = YY.tideCharts.find((YY => YY.tideChartIsland === QY))) && void 0 !== bY ? bY : null
      }
      describe(YY) {
        var QY, bY, lY;
        const HY = YY.tideChartIsland,
          vY = [];
        for (let CY = 0; CY < 25; CY++) {
          const QY = 1 << CY;
          0 !== (YY.tideChartLit & QY) ? vY.push("lit") : 0 !== (YY.tideChartClear & QY) ? vY.push("clear") : 0 !== (YY.tideChartPreBlank & QY) ? vY.push("shore") : vY.push("water")
        }
        const qY = function(YY) {
            let QY = 0;
            for (let bY = YY >>> 0; 0 !== bY; bY &= bY - 1) QY++;
            return QY
          }(YY.tideChartLit),
          BY = YY.tideChartInkCount,
          VY = this.translate(YY.tideChartIslandNameKey),
          yY = this.translate("skyblockGame:tideChartsLit", {
            lit: String(qY),
            ink: String(BY)
          }),
          pY = null === YY.tideChartPictureNameKey ? null : this.translate(YY.tideChartPictureNameKey),
          ZY = this.hereIsland === HY && -1 !== this.hereCell ? this.hereCell : null,
          fY = [`${VY}: ${yY}.`];
        if (null !== pY && fY.push(this.translate("skyblockGame:tideChartsPictureRevealed", {
            picture: pY
          })), null !== ZY) {
          const YY = Math.floor(ZY / 5) + 1,
            QY = ZY % 5 + 1;
          fY.push(this.translate("skyblockGame:tideChartsHereCell", {
            row: String(YY),
            column: String(QY)
          }))
        }
        return {
          island: HY,
          islandName: VY,
          cells: vY,
          hereCell: ZY,
          lit: qY,
          ink: BY,
          litText: yY,
          pictureName: pY,
          gridLabel: fY.join(" "),
          pulseCells: this.pulse.island === HY ? this.pulse.cells : 0,
          pulseToken: this.pulse.token,
          castCell: (null === (QY = this.cast) || void 0 === QY ? void 0 : QY.island) === HY ? this.cast.cell : null,
          castToken: null !== (bY = null === (lY = this.cast) || void 0 === lY ? void 0 : lY.token) && void 0 !== bY ? bY : 0
        }
      }
      buildSnapshot() {
        var YY, QY, bY;
        const lY = this.message;
        if (null === lY || 0 === lY.tideCharts.length) return {
          enabled: !1,
          open: !1,
          chip: null,
          card: null,
          turnsText: "",
          bookText: "",
          tabs: []
        };
        const HY = this.findChart(lY, this.hereIsland),
          vY = null !== (YY = null !== (QY = null !== (bY = this.findChart(lY, this.open ? this.picked : null)) && void 0 !== bY ? bY : HY) && void 0 !== QY ? QY : this.findChart(lY, this.lastIsland)) && void 0 !== YY ? YY : lY.tideCharts[0],
          qY = null === HY ? null : this.describe(HY);
        return this.turnsCheckedAtMs = this.now(), {
          enabled: !0,
          open: this.open,
          chip: qY,
          card: vY === HY ? qY : this.describe(vY),
          turnsText: il(this.translate, lY.tideChartTurnsInMs, this.now() - this.receivedAtMs),
          bookText: this.translate("skyblockGame:tideChartsBook", {
            count: String(lY.tideChartBookCount)
          }),
          tabs: lY.tideCharts.map((YY => ({
            island: YY.tideChartIsland,
            name: this.translate(YY.tideChartIslandNameKey),
            selected: YY.tideChartIsland === vY.tideChartIsland
          })))
        }
      }
      dispose() {
        this.message = null, this.hereIsland = null, this.hereCell = -1, this.cast = null, super.dispose()
      }
    }
    const Ol = "skyblockRegularsView",
      Wl = {
        goal: "skyblockGame:regularsGiftTint",
        given: "skyblockGame:regularsGiftTint",
        owed: "skyblockGame:regularsGiftTintOwed"
      },
      tl = {
        goal: "skyblockGame:regularsCharmGoal",
        given: "skyblockGame:regularsCharmGiven",
        owed: "skyblockGame:regularsCharmOwed"
      };

    function El(YY, QY) {
      return "given" === YY ? QY.given : "owed" === YY ? QY.owed : QY.goal
    }
    class Ul extends yY {
      constructor(YY, QY, bY, lY) {
        super(YY, bY, lY), this.translate = QY, this.snapshot = void 0, this.message = null, this.selected = "", this.openedFromReachLog = !1, this.itemName = YY => YY, this.openIsland = YY => {
          this.selected = YY, this.openedFromReachLog = !0, this.show()
        }, this.selectIsland = YY => {
          this.selected = YY, this.emit()
        }, this.snapshot = this.buildSnapshot()
      }
      eZ(YY) {
        this.message = YY, this.emit()
      }
      isOverReachLog() {
        return this.open && this.openedFromReachLog
      }
      takeReturnToReachLog() {
        const YY = this.openedFromReachLog;
        return this.openedFromReachLog = !1, YY
      }
      setTranslator(YY, QY, bY) {
        this.translate = YY, void 0 !== bY && (this.itemName = bY), this.emit()
      }
      isEnabled() {
        return null !== this.message
      }
      describeGift(YY, QY, bY) {
        return {
          text: this.translate(El(YY, QY), bY),
          given: "given" === YY
        }
      }
      describeRegular(YY, QY) {
        const bY = this.translate,
          lY = null !== YY.regularKg,
          HY = YY.regularMeetings,
          vY = lY ? 0 === HY ? bY("skyblockGame:regularsNotMet") : 1 === HY ? bY("skyblockGame:regularsMeetingsOne") : bY("skyblockGame:regularsMeetings", {
            count: HY
          }) : "";
        return {
          id: YY.regularId,
          name: bY(YY.regularNameKey),
          line: bY(YY.regularLineKey),
          itemName: YY.regularFishItem,
          fishName: this.itemName(YY.regularFishItem),
          tagged: lY,
          size: null === YY.regularKg ? bY("skyblockGame:regularsNotTagged") : bY("skyblockGame:regularsSize", {
            kg: YY.regularKg.toFixed(1)
          }),
          meetings: vY,
          chance: bY("skyblockGame:regularsChance", {
            count: YY.regularOneInCasts
          }),
          resting: YY.regularRestingToday,
          gifts: [{
            text: bY("skyblockGame:regularsGiftFlare"),
            given: HY >= 3
          }, this.describeGift(YY.regularTintGift, Wl, {
            tint: bY(YY.regularTintNameKey)
          })],
          history: [...YY.regularHistory].reverse().map((YY => {
            const lY = YY.regularMeetingKg.toFixed(1),
              HY = QY - YY.regularMeetingDay;
            return HY <= 0 ? bY("skyblockGame:regularsToday", {
              kg: lY
            }) : bY("skyblockGame:regularsDaysAgo", {
              days: HY,
              kg: lY
            })
          }))
        }
      }
      describeIsland(YY, QY) {
        return {
          id: YY.regularsIslandId,
          name: this.translate(YY.regularsIslandNameKey),
          charm: this.describeGift(YY.regularsCharmGift, tl, {
            charm: this.translate(YY.regularsCharmNameKey)
          }),
          regulars: YY.regularsList.map((YY => this.describeRegular(YY, QY)))
        }
      }
      buildSnapshot() {
        var YY, QY, bY, lY;
        const HY = this.message;
        if (null === HY) return {
          enabled: !1,
          open: !1,
          selected: "",
          islands: []
        };
        const vY = HY.regularsIslands.map((YY => this.describeIsland(YY, HY.regularsToday))),
          qY = null !== (YY = null !== (QY = null === (bY = vY.find((YY => YY.id === this.selected))) || void 0 === bY ? void 0 : bY.id) && void 0 !== QY ? QY : null === (lY = vY[0]) || void 0 === lY ? void 0 : lY.id) && void 0 !== YY ? YY : "";
        return {
          enabled: !0,
          open: this.open,
          selected: qY,
          islands: vY
        }
      }
      dispose() {
        this.message = null, super.dispose()
      }
    }
    const Nl = "skyblockHiddenWatersView";
    class Il {
      constructor(YY) {
        this.Rp = YY, this.snapshot = null
      }
      getSnapshot() {
        return this.snapshot
      }
      eZ(YY) {
        this.snapshot = function(YY) {
          const [QY, bY] = YY.hiddenWatersMapSize, lY = (YY, lY) => ({
            left: 1 - YY / QY,
            top: lY / bY
          }), HY = new Map;
          for (const [qY, BY] of YY.hiddenWatersGlimpses) {
            var vY;
            const YY = null !== (vY = HY.get(qY)) && void 0 !== vY ? vY : [];
            YY.push(BY), HY.set(qY, YY)
          }
          return {
            found: YY.hiddenWatersFound,
            total: YY.hiddenWatersTotal,
            aspect: bY / QY,
            pins: YY.hiddenWatersPins.map((YY => {
              let [QY, bY] = YY;
              return lY(QY, bY)
            })),
            islands: YY.hiddenWatersIslands.map((YY => {
              let [HY, vY, qY, BY] = YY;
              const {
                left: VY,
                top: yY
              } = lY(qY + 1, vY);
              return {
                left: VY,
                top: yY,
                width: (qY + 1 - HY) / QY,
                height: (BY + 1 - vY) / bY
              }
            })),
            glimpses: HY
          }
        }(YY), this.Rp(this.snapshot)
      }
    }
    const sl = "skyblockDialogueView";
    class nl extends yY {
      constructor(YY, QY, bY, lY, HY) {
        super(YY, bY, lY), this.translate = QY, this.requestDialogue = HY, this.snapshot = void 0, this.enabled = !1, this.scripts = [], this.speakers = new Map, this.received = !1, this.selection = {
          kind: "character",
          npcId: null
        }, this.showCharacters = () => {
          this.selection = {
            kind: "character",
            npcId: "character" === this.selection.kind ? this.selection.npcId : null
          }, this.requestDialogue(), this.show()
        }, this.showQuest = YY => {
          this.selection = {
            kind: "quest",
            questId: YY
          }, this.requestDialogue(), this.show()
        }, this.selectCharacter = YY => {
          this.selection = {
            kind: "character",
            npcId: YY
          }, this.emit()
        }, this.snapshot = this.buildSnapshot()
      }
      eZ(YY) {
        this.received = !0, this.scripts = YY.questDialogueScripts, this.speakers = new Map(YY.questDialogueSpeakers.map((YY => [YY.dialogueSpeakerId, YY]))), this.emit()
      }
      setTranslator(YY) {
        this.translate = YY, this.emit()
      }
      isEnabled() {
        return this.enabled
      }
      buildSnapshot() {
        var YY;
        const QY = {
          enabled: this.enabled,
          open: this.open,
          loading: !this.received,
          completedLabel: this.translate("skyblockDialogue:completed")
        };
        if (!this.open) return {
          ...QY,
          characters: [],
          questFocus: null,
          conversations: []
        };
        const bY = this.selection;
        if ("quest" === bY.kind) {
          const YY = this.scripts.find((YY => YY.dialogueQuestId === bY.questId));
          return {
            ...QY,
            characters: [],
            questFocus: bY.questId,
            conversations: YY ? [this.conversation(YY)] : []
          }
        }
        const lY = [];
        for (let vY = this.scripts.length - 1; vY >= 0; vY--) {
          const YY = this.scripts[vY].dialogueLines;
          for (let QY = YY.length - 1; QY >= 0; QY--) lY.includes(YY[QY].dialogueSpeakerId) || lY.push(YY[QY].dialogueSpeakerId)
        }
        const HY = null !== bY.npcId && lY.includes(bY.npcId) ? bY.npcId : null !== (YY = lY[0]) && void 0 !== YY ? YY : null;
        return {
          ...QY,
          characters: lY.map((YY => {
            var QY, bY;
            return {
              id: YY,
              styling: null !== (QY = null === (bY = this.speakers.get(YY)) || void 0 === bY ? void 0 : bY.dialogueSpeakerStyling) && void 0 !== QY ? QY : YY,
              selected: YY === HY
            }
          })),
          questFocus: null,
          conversations: this.scripts.filter((YY => YY.dialogueLines.some((YY => YY.dialogueSpeakerId === HY)))).map((YY => this.conversation(YY))).reverse()
        }
      }
      conversation(YY) {
        let QY = null;
        return {
          questId: YY.dialogueQuestId,
          questName: this.translate(YY.dialogueQuestNameKey),
          completed: YY.dialogueQuestCompleted,
          lines: YY.dialogueLines.map(((YY, bY) => {
            var lY;
            const HY = YY.dialogueSpeakerId === QY || null === (lY = this.speakers.get(YY.dialogueSpeakerId)) || void 0 === lY ? void 0 : lY.dialogueSpeakerStyling;
            return QY = YY.dialogueSpeakerId, {
              key: bY,
              display: {
                line: {
                  translationKey: YY.dialogueLineKey,
                  params: this.params(YY.dialogueLineParams)
                },
                speakerName: HY,
                animateIn: !1
              }
            }
          }))
        }
      }
      params(YY) {
        if (void 0 !== YY) return Object.fromEntries(Object.entries(YY).map((YY => {
          let [QY, bY] = YY;
          return [QY, "string" === typeof bY ? bY : this.translate(bY.translationKey)]
        })))
      }
    }
    var Ml = bY(717),
      al = bY(1577),
      Xl = bY(105);
    const Tl = "skyblockAutographsView";

    function Rl(YY) {
      const QY = Ml.m[YY];
      return {
        label: QY.chatTag.map((YY => YY.str)).join(""),
        icon: QY.icon,
        colour: QY.mainRGB
      }
    }
    class Sl extends yY {
      constructor(YY) {
        let QY = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "en-GB";
        super(YY, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {}, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {}), this.locale = QY, this.signatures = null, this.snapshot = {
          enabled: !1,
          open: !1,
          entries: [],
          total: 0,
          rankTotal: 0
        }
      }
      eZ(YY) {
        this.signatures = YY.autographSignatures, YY.autographOpen ? this.show() : this.emit()
      }
      setTranslator(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.locale;
        this.locale = QY, this.emit()
      }
      dispose() {
        this.signatures = null, super.dispose()
      }
      isEnabled() {
        return null !== this.signatures
      }
      buildSnapshot() {
        var YY;
        const QY = null !== (YY = this.signatures) && void 0 !== YY ? YY : [],
          bY = new Intl.DateTimeFormat(this.locale, {
            dateStyle: "medium"
          }),
          lY = [...QY].sort(((YY, QY) => Number(null !== QY.autographRank) - Number(null !== YY.autographRank) || QY.autographSignedAtMs - YY.autographSignedAtMs)).map((YY => ({
            key: `${YY.autographSignedAtMs}|${YY.autographSignerName}`,
            name: (0, al.b)(YY.autographSignerName, !Xl.featureFlags.canSeeRealPlayerNames),
            rank: null === YY.autographRank ? null : Rl(YY.autographRank),
            signedOn: bY.format(YY.autographSignedAtMs)
          })));
        return {
          enabled: this.isEnabled(),
          open: this.open,
          entries: lY,
          total: lY.length,
          rankTotal: lY.filter((YY => null !== YY.rank)).length
        }
      }
    }
    const Jl = "skyblockHudView",
      kl = () => {},
      YH = {
        getItem: () => null,
        setItem: kl,
        removeItem: kl
      };
    class QH {
      constructor(YY) {
        let {
          translate: QY,
          translateWithIcons: bY,
          setMenuOpen: lY = kl,
          dismissMenu: HY = () => {
            lY(!1)
          },
          publishSkills: vY = kl,
          publishQuests: qY = kl,
          publishQuestNotification: BY = kl,
          publishDungeons: VY = kl,
          publishCollections: yY = kl,
          publishMap: pY = kl,
          publishHud: fY = kl,
          publishPortalTransit: CY = kl,
          publishDailyReward: oY = kl,
          publishMailbox: FY = kl,
          publishQuestGraph: xY = kl,
          publishForge: KY = kl,
          publishSmuggler: eY = kl,
          publishKeepersChair: DY = kl,
          publishReachLog: GY = kl,
          publishLampLight: AY = kl,
          publishMagmaward: mY = kl,
          publishGlowtide: PY = kl,
          publishGlowMeter: rY = kl,
          publishHushWait: jY = kl,
          publishPassage: cY = kl,
          publishTideCharts: hY = kl,
          publishRegulars: wY = kl,
          publishHiddenWaters: dY = kl,
          publishDialogue: gY = kl,
          publishAutographs: zY = kl,
          isLoadingScreenUp: iY = () => !1,
          onDailyRewardCoinLanded: uY = kl,
          onDailyRewardStarted: OY = kl,
          onDailyRewardFinished: WY = kl,
          onDailyRewardItemLanded: tY = kl,
          onMailboxStarted: EY = kl,
          journeyStorage: UY = YH,
          requestTracking: NY = kl,
          requestTravel: IY = kl,
          requestDungeonEnter: sY = kl,
          requestQuestJump: nY = kl,
          requestQuestArrive: MY = kl,
          requestForge: aY = kl,
          requestSmuggle: XY = kl,
          requestKeepersChairAim: TY = kl,
          requestReachLogOpen: RY = kl,
          requestLampLight: SY = kl,
          requestDialogue: JY = kl
        } = YY;
        this.navigation = void 0, this.map = void 0, this.compass = new LY, this.skills = void 0, this.quests = void 0, this.dungeons = void 0, this.collections = void 0, this.questGraph = void 0, this.forge = void 0, this.smuggler = void 0, this.keepersChair = void 0, this.reachLog = void 0, this.lampLight = void 0, this.passage = void 0, this.tideCharts = void 0, this.regulars = void 0, this.hiddenWaters = void 0, this.autographs = void 0, this.portalTransit = void 0, this.dailyReward = void 0, this.mailbox = void 0, this.magmaward = void 0, this.glowtide = void 0, this.glowMeter = void 0, this.hushWait = void 0, this.dialogue = void 0, this.panels = void 0, this.setMenuOpen = void 0, this.hudSnapshot = null, this.openingPanel = null, this.publishHud = void 0, this.resolveItemName = YY => YY, this.close = () => {
          for (const YY of this.panels) YY.close()
        }, this.setMenuOpen = lY, this.publishHud = fY, this.portalTransit = new Lb(CY, UY), this.magmaward = new Gl(mY), this.glowtide = new Ll(PY), this.glowMeter = new Pl(rY), this.hushWait = new jl(jY), this.dailyReward = new rb(oY, (() => iY() || null !== this.portalTransit.getSnapshot() || null !== this.quests.getNotificationSnapshot() || null !== this.mailbox.getSnapshot()), (YY => {
          this.quests.setNotificationsHeld(YY)
        }), (() => {
          null !== this.hudSnapshot && this.publishHud(this.getHudSnapshot())
        }), uY, OY, WY, tY);
        const kY = YY => {
          this.panels.some((YY => YY.isOpen())) || (YY ? HY() : this.setMenuOpen(!1))
        };
        this.skills = new sQ(vY, Date.now, (() => {
          this.beforePanelOpen(this.skills)
        }), QY, void 0, void 0, kY), this.quests = new TQ(qY, NY, QY, (() => {
          this.beforePanelOpen(this.quests)
        }), void 0, void 0, kY, BY), this.dungeons = new JQ(VY, QY, (() => {
          this.beforePanelOpen(this.dungeons)
        }), void 0, kY, sY), this.collections = new Db(yY, QY, (() => {
          this.beforePanelOpen(this.collections)
        }), kY), this.map = new ZY(pY, IY, QY, (() => {
          this.beforePanelOpen(this.map)
        }), kY), this.questGraph = new ub(xY, QY, (() => {
          this.beforePanelOpen(this.questGraph)
        }), kY, nY, MY, UY), this.forge = new Yl(KY, QY, (() => {
          this.beforePanelOpen(this.forge)
        }), kY, aY), this.smuggler = new ll(eY, QY, (() => {
          this.beforePanelOpen(this.smuggler)
        }), kY, XY), this.lampLight = new el(AY, QY, SY), this.keepersChair = new pl(DY, QY, (() => {
          this.beforePanelOpen(this.keepersChair)
        }), (YY => {
          this.lampLight.onChairClosed(), kY(YY)
        }), TY), this.reachLog = new xl(GY, QY, (() => {
          this.beforePanelOpen(this.reachLog)
        }), kY, RY), this.passage = new Vl(cY, QY, (() => {
          this.beforePanelOpen(this.passage)
        }), kY), this.tideCharts = new ul(hY, QY, (() => {
          this.beforePanelOpen(this.tideCharts)
        }), kY), this.regulars = new Ul(wY, QY, (() => {
          this.beforePanelOpen(this.regulars)
        }), (YY => {
          this.regulars.takeReturnToReachLog() && !YY && null === this.openingPanel && this.reachLog.isOpen() && this.reachLog.close(), kY(YY)
        })), this.hiddenWaters = new Il(dY), this.dialogue = new nl(gY, QY, (() => {
          this.beforePanelOpen(this.dialogue)
        }), kY, JY), this.autographs = new Sl(zY, (() => {
          this.beforePanelOpen(this.autographs)
        }), kY), this.mailbox = new wb(FY, (() => iY() || null !== this.portalTransit.getSnapshot() || null !== this.dailyReward.getSnapshot()), EY), this.quests.translateWithIcons = null !== bY && void 0 !== bY ? bY : null, this.skills.onLevelUp = YY => {
          this.quests.notify(YY)
        }, this.panels = [this.map, this.skills, this.quests, this.dungeons, this.collections, this.questGraph, this.forge, this.smuggler, this.keepersChair, this.reachLog, this.passage, this.tideCharts, this.regulars, this.dialogue, this.autographs], this.navigation = new NQ(this.map, this.quests, this.compass, QY)
      }
      getHudSnapshot() {
        const YY = this.hudSnapshot,
          QY = this.dailyReward.getHeldCoins();
        return null === YY || QY <= 0 || !("hudPurseCoins" in YY) ? YY : {
          ...YY,
          hudPurseCoins: Math.max(0, YY.hudPurseCoins - QY)
        }
      }
      receiveHud(YY) {
        this.hudSnapshot = YY, this.publishHud(this.getHudSnapshot())
      }
      beforePanelOpen(YY) {
        this.setMenuOpen(!0);
        const QY = YY === this.regulars && this.regulars.isOverReachLog();
        this.openingPanel = YY;
        for (const bY of this.panels) bY === YY || QY && bY === this.reachLog || bY.close();
        this.openingPanel = null
      }
      setTranslator(YY, QY, bY) {
        let lY = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : QY => this.resolveItemName(QY, YY);
        this.quests.translateWithIcons = null !== bY && void 0 !== bY ? bY : null, this.navigation.setTranslator(YY, QY), this.lampLight.setTranslator(YY, QY), this.mailbox.setItemName(lY);
        for (const HY of this.panels) HY.setTranslator(YY, QY, lY)
      }
      dispose() {
        this.navigation.dispose(), this.compass.dispose(), this.portalTransit.dispose(), this.dailyReward.dispose(), this.mailbox.dispose(), this.magmaward.dispose(), this.glowtide.dispose(), this.glowMeter.dispose(), this.hushWait.dispose(), this.lampLight.dispose();
        for (const YY of this.panels) YY.dispose()
      }
    }
    var bH = bY(1391),
      lH = bY.n(bH),
      HH = bY(16),
      vH = bY(41701),
      qH = bY(6046),
      BH = bY(2676),
      VH = bY(2503),
      yH = bY(38443),
      pH = bY(1517),
      ZH = bY(1897),
      fH = bY(1418);

    function CH(YY) {
      let {
        controller: QY,
        minimap: bY,
        children: lY
      } = YY;
      const HY = (0, ZH.f)(Jl, QY.getHudSnapshot()),
        [vY, qY] = (0, PY.useState)(QY.skills.getSnapshot().overallLevel);
      (0, ZH.e)(IQ, (YY => {
        qY(YY.overallLevel)
      }));
      const BY = (0, PY.useRef)(null);
      (0, ZH.e)(Pb, (YY => {
        ! function(YY, QY) {
          if (null === YY || "function" !== typeof YY.animate) return;
          const bY = QY ? 1.35 : 1.15;
          YY.animate([{
            transform: "scale(1)"
          }, {
            transform: `scale(${bY})`
          }, {
            transform: "scale(1)"
          }], {
            duration: QY ? 320 : 160,
            easing: "ease-out"
          }), YY.classList.toggle("Receiving", !QY), QY && (YY.classList.remove("Shine"), YY.offsetWidth, YY.classList.add("Shine"))
        }(BY.current, YY)
      }));
      const {
        t: VY
      } = (0, pH.B)(), {
        isTouchScreen: yY
      } = (0, HH.o)(["isTouchScreen"]), [pY, ZY] = (0, PY.useState)(null);
      return (0, qH.o)(pY, ".SkyblockRightHud"), null !== HY || bY ? (0, fH.jsx)(vH.g, {
        placement: "topRight",
        children: (0, fH.jsxs)("div", {
          className: lH()("SkyblockRightHud", {
            TouchScreen: yY
          }),
          children: [bY, null !== HY && (0, fH.jsxs)("div", {
            ref: ZY,
            className: "SkyblockRightHudCard",
            children: ["hudHelpText" in HY ? (0, fH.jsx)("div", {
              className: "SkyblockHudHelp",
              children: HY.hudHelpText
            }) : (0, fH.jsxs)(fH.Fragment, {
              children: [(0, fH.jsxs)("div", {
                className: "SkyblockHudStatus",
                children: [(0, fH.jsxs)("span", {
                  className: "SkyblockHudIdentity",
                  children: [(0, fH.jsx)("strong", {
                    style: {
                      color: fY.C.cyanUiText
                    },
                    children: VY(HY.hudZoneNameKey)
                  }), null !== vY && (0, fH.jsx)("span", {
                    style: {
                      color: fY.C.goldUiText
                    },
                    children: VY("skyblockGame:level", {
                      level: (0, yH.g)(vY)
                    })
                  })]
                }), (0, fH.jsxs)("span", {
                  className: "SkyblockHudCoins",
                  ref: BY,
                  children: [(0, fH.jsx)("span", {
                    "aria-hidden": "true",
                    children: (0, fH.jsx)(BH.d, {
                      itemName: "Gold Coin",
                      amount: 0
                    })
                  }), (0, yH.g)(HY.hudPurseCoins)]
                })]
              }), HY.hudClockText.length > 0 && (0, fH.jsx)("div", {
                className: "SkyblockHudClock",
                children: (0, fH.jsx)(VH.b, {
                  text: HY.hudClockText
                })
              })]
            }), lY, "hudZoneNameKey" in HY && (0, fH.jsx)("div", {
              className: "SkyblockHudAddress",
              children: "www.bloxd.io"
            })]
          })]
        })
      }) : null
    }
    var oH = bY(66027);

    function FH(YY) {
      let {
        controller: QY
      } = YY;
      const {
        t: bY
      } = (0, pH.B)();
      return (0, fH.jsx)("div", {
        className: "SkyblockMapPlayer",
        ref: QY.display.mountPlayer,
        title: bY("skyblockGame:mapYouAreHere"),
        children: (0, fH.jsx)(oH.b, {
          icon: "player"
        })
      })
    }
    const xH = bY(66223),
      KH = Object.fromEntries(xH.keys().map((YY => [YY.replace(/^\.\/(.*)\.png$/, "$1"), xH(YY)])));

    function eH(YY, QY) {
      var bY;
      return null !== (bY = KH[YY]) && void 0 !== bY ? bY : KH[QY]
    }

    function DH(YY) {
      let {
        imageKey: QY,
        fallbackImageKey: bY,
        geometryKey: lY,
        alt: HY,
        className: vY
      } = YY;
      const [qY, BY] = (0, PY.useState)((() => function(YY, QY) {
        return [{
          id: 0,
          imageKey: YY,
          geometryKey: QY,
          phase: "shown"
        }]
      }(QY, lY))), VY = function(YY, QY, bY) {
        const lY = YY[YY.length - 1];
        if (lY.imageKey === QY && lY.geometryKey === bY) return YY;
        const HY = {
          id: lY.id + 1,
          imageKey: QY,
          geometryKey: bY,
          phase: "entering"
        };
        return lY.geometryKey === bY ? [{
          ...lY,
          phase: "leaving"
        }, HY] : [HY]
      }(qY, QY, lY);
      return VY !== qY && BY(VY), (0, fH.jsx)(fH.Fragment, {
        children: VY.map((YY => (0, fH.jsx)("img", {
          className: lH()("SkyblockMapTerrainImage", vY, {
            Entering: "entering" === YY.phase,
            Leaving: "leaving" === YY.phase
          }),
          src: eH(YY.imageKey, bY),
          alt: "leaving" === YY.phase ? "" : HY,
          onAnimationEnd: () => {
            BY((QY => function(YY, QY) {
              return YY.flatMap((YY => YY.id !== QY ? [YY] : "leaving" === YY.phase ? [] : [{
                ...YY,
                phase: "shown"
              }]))
            }(QY, YY.id)))
          }
        }, YY.id)))
      })
    }
    var GH = bY(6682),
      AH = bY(1900);

    function LH(YY) {
      if ("Tab" !== YY.key) return;
      const QY = Array.from(YY.currentTarget.querySelectorAll('[role="button"][tabindex="0"], button:not(:disabled)')),
        bY = QY.indexOf(document.activeElement);
      var lY;
      if (YY.shiftKey && bY <= 0) YY.preventDefault(), null === (lY = QY.at(-1)) || void 0 === lY || lY.focus();
      else if (!YY.shiftKey && (-1 === bY || bY === QY.length - 1)) {
        var HY;
        YY.preventDefault(), null === (HY = QY[0]) || void 0 === HY || HY.focus()
      }
    }

    function mH() {
      const YY = (0, PY.useRef)(null);
      return (0, PY.useCallback)((QY => {
        var bY;
        QY ? (YY.current = document.activeElement, QY.focus()) : null === (bY = YY.current) || void 0 === bY || bY.focus()
      }), [])
    }

    function PH(YY) {
      let {
        percent: QY,
        label: bY,
        levelUpToken: lY,
        colour: HY
      } = YY;
      return (0, fH.jsxs)("div", {
        className: "SkillProgressBar",
        role: "progressbar",
        "aria-label": bY,
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": QY,
        "aria-valuetext": bY,
        children: [(0, fH.jsx)("div", {
          className: "SkillProgressBarFill",
          style: {
            transform: `scaleX(${QY/100})`
          }
        }), null !== lY && void 0 !== lY && (0, fH.jsx)("div", {
          className: "SkillProgressBarLevelUp",
          style: {
            "--skill-colour": HY
          }
        }, lY)]
      })
    }

    function rH(YY) {
      let {
        mount: QY
      } = YY;
      return (0, fH.jsx)("div", {
        className: "SkyblockSearchArea",
        ref: QY,
        hidden: !0,
        children: (0, fH.jsxs)("svg", {
          viewBox: "0 0 100 100",
          preserveAspectRatio: "none",
          children: [(0, fH.jsx)("path", {
            className: "SkyblockSearchAreaShadow"
          }), (0, fH.jsx)("path", {
            className: "SkyblockSearchAreaDashes"
          })]
        })
      })
    }

    function jH(YY, QY, bY, lY) {
      (0, PY.useLayoutEffect)((() => {
        const HY = YY.current;
        if (!bY || null === QY || void 0 === QY || !QY.local || !HY) return;
        const vY = Array.from(HY.querySelectorAll(".SkyblockMapNode")),
          qY = [...QY.points, ...QY.portals],
          BY = () => {
            const YY = HY.clientWidth,
              bY = HY.clientHeight,
              BY = vY.map(((HY, vY) => {
                const BY = qY[vY];
                return {
                  id: BY.id,
                  portal: vY >= QY.points.length,
                  x: BY.position[0] * YY / 100,
                  y: BY.position[1] * bY / 100,
                  width: HY.offsetWidth / lY,
                  height: HY.offsetHeight / lY
                }
              })),
              VY = new Map(qY.map(((YY, QY) => [YY.id, vY[QY]])));
            for (const QY of function(YY, QY, bY) {
                const lY = [],
                  HY = [...YY].sort(((YY, QY) => Number(QY.portal) - Number(YY.portal) || YY.id.localeCompare(QY.id)));
                for (const vY of HY) {
                  const YY = YY => Math.max(vY.width / 2, Math.min(QY - vY.width / 2, YY)),
                    HY = YY => Math.max(vY.height / 2, Math.min(bY - vY.height / 2, YY)),
                    qY = [YY(vY.x)],
                    BY = [HY(vY.y)];
                  for (const QY of lY) qY.push(YY(QY.x - (QY.width + vY.width) / 2 - 4), YY(QY.x + (QY.width + vY.width) / 2 + 4)), BY.push(HY(QY.y - (QY.height + vY.height) / 2 - 4), HY(QY.y + (QY.height + vY.height) / 2 + 4));
                  let VY = {
                      ...vY,
                      x: qY[0],
                      y: BY[0]
                    },
                    yY = 1 / 0,
                    pY = 1 / 0;
                  for (const QY of new Set(qY))
                    for (const YY of new Set(BY)) {
                      let bY = 0;
                      for (const qY of lY) bY += Math.max(0, (vY.width + qY.width) / 2 + 4 - Math.abs(QY - qY.x)) * Math.max(0, (vY.height + qY.height) / 2 + 4 - Math.abs(YY - qY.y));
                      const HY = (QY - vY.x) ** 2 + (YY - vY.y) ** 2;
                      (bY < yY || bY === yY && HY < pY) && (VY = {
                        ...vY,
                        x: QY,
                        y: YY
                      }, yY = bY, pY = HY)
                    }
                  lY.push(VY)
                }
                return lY
              }(BY, YY, bY)) {
              const YY = VY.get(QY.id);
              YY.style.left = `${QY.x}px`, YY.style.top = `${QY.y}px`
            }
          };
        BY();
        const VY = new ResizeObserver(BY);
        VY.observe(HY);
        for (const YY of vY) VY.observe(YY);
        return () => {
          VY.disconnect()
        }
      }), [YY, QY, bY, lY])
    }
    var cH = bY(66019),
      hH = bY(66010);

    function wH(YY) {
      var QY, bY, lY, HY;
      let {
        controller: vY,
        navigation: qY
      } = YY;
      const BY = (0, ZH.f)(pY, vY.getSnapshot()),
        {
          t: VY
        } = (0, pH.B)(),
        yY = mH(),
        ZY = BY.presentation,
        fY = (0, PY.useRef)(null),
        CY = (0, PY.useRef)(null),
        oY = Boolean(BY.open && (null === ZY || void 0 === ZY ? void 0 : ZY.local) && ZY.background),
        FY = (0, cH.c)(fY, oY, `${BY.open}|${BY.tab}|${null===ZY||void 0===ZY||null===(QY=ZY.background)||void 0===QY?void 0:QY.geometryKey}`, null !== (bY = null === ZY || void 0 === ZY || null === (lY = ZY.background) || void 0 === lY ? void 0 : lY.ratio) && void 0 !== bY ? bY : 2);
      if (jH(CY, ZY, BY.open, FY.view.zoom), !ZY || !BY.open) return null;
      const xY = ZY.local ? ZY.background : null,
        KY = {
          "--map-ratio": String(null !== (HY = null === xY || void 0 === xY ? void 0 : xY.ratio) && void 0 !== HY ? HY : 2),
          backgroundColor: null === xY || void 0 === xY ? void 0 : xY.colour
        },
        eY = {
          "--map-zoom": String(FY.view.zoom),
          transform: `translate(${100*FY.view.x}%, ${100*FY.view.y}%) scale(${FY.view.zoom})`
        };
      return (0, fH.jsx)(GH.c, {
        show: BY.open,
        close: vY.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, fH.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockMapPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockMapTitle",
          tabIndex: -1,
          ref: yY,
          onKeyDown: LH,
          children: [(0, fH.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, fH.jsxs)("div", {
              className: "SkyblockMapTitle",
              children: [(0, fH.jsx)("h2", {
                id: "skyblockMapTitle",
                children: VY("skyblockGame:map")
              }), ZY.minimap && (0, fH.jsx)("p", {
                children: ZY.minimap.caption
              })]
            }), (0, fH.jsx)("div", {
              className: "SkyblockMapTabs",
              "data-pad-tabs": "1",
              children: ["local", "world"].map((YY => (0, fH.jsx)("button", {
                type: "button",
                "data-pad-tab": !0,
                "data-pad-selected": YY === BY.tab ? "true" : void 0,
                className: lH()({
                  Selected: YY === BY.tab
                }),
                "aria-pressed": YY === BY.tab,
                onClick: () => {
                  vY.selectTab(YY)
                },
                children: VY("local" === YY ? "skyblockGame:mapLocal" : "skyblockGame:mapWorld")
              }, YY)))
            }), (0, fH.jsx)(AH.j, {
              padIgnore: !0,
              onClick: vY.dismiss
            })]
          }), (0, fH.jsx)("div", {
            className: "SkyblockMapBody",
            children: (0, fH.jsxs)("div", {
              ref: fY,
              className: lH()("SkyblockMapCanvas", {
                Local: ZY.local,
                Overview: !ZY.local,
                Zoomed: FY.view.zoom > 1
              }),
              style: KY,
              children: [(0, fH.jsx)("div", {
                className: "SkyblockMapZoomLayer",
                style: oY ? eY : void 0,
                children: (0, fH.jsxs)("div", {
                  className: "SkyblockMapArea",
                  ref: CY,
                  children: [xY && (0, fH.jsx)(DH, {
                    className: "SkyblockMapTerrain",
                    imageKey: xY.imageKey,
                    fallbackImageKey: xY.fallbackImageKey,
                    geometryKey: xY.geometryKey,
                    alt: xY.label
                  }), ZY.local && (0, fH.jsx)(rH, {
                    mount: qY.display.mountMapSearchArea
                  }), !ZY.local && (0, fH.jsx)("svg", {
                    className: "SkyblockMapConnections",
                    viewBox: "0 0 100 100",
                    preserveAspectRatio: "none",
                    "aria-hidden": "true",
                    children: ZY.connections.map((YY => (0, fH.jsx)("line", {
                      className: lH()({
                        Explored: YY.explored
                      }),
                      x1: YY.start[0],
                      y1: YY.start[1],
                      x2: YY.end[0],
                      y2: YY.end[1]
                    }, YY.id)))
                  }), ZY.points.map((YY => {
                    const QY = !ZY.local && YY.thumbnail ? KH[YY.thumbnail] : void 0;
                    return (0, fH.jsxs)("div", {
                      className: lH()("SkyblockMapNode", {
                        Current: YY.current
                      }),
                      style: {
                        left: `${YY.position[0]}%`,
                        top: `${YY.position[1]}%`
                      },
                      children: [(0, fH.jsxs)(AH.e, {
                        className: lH()("SkyblockMapPin", {
                          Unknown: !YY.visited,
                          Current: YY.current
                        }),
                        disabled: BY.pending,
                        onClick: () => {
                          vY.travel(YY.travelKind, YY.travelId)
                        },
                        children: [QY && (0, fH.jsx)("img", {
                          className: "SkyblockMapZoneThumbnail",
                          src: QY,
                          alt: ""
                        }), !QY && (0, fH.jsx)("span", {
                          className: "SkyblockMapPinSymbol",
                          "aria-hidden": "true",
                          children: (0, fH.jsx)(oH.b, {
                            icon: YY.icon
                          })
                        }), (0, fH.jsx)("span", {
                          className: "SkyblockMapPinName",
                          children: YY.name
                        })]
                      }), YY.current && (0, fH.jsx)("span", {
                        className: lH()("SkyblockMapHereBadge", {
                          Above: YY.position[1] > 50
                        }),
                        children: VY("skyblockGame:mapYouAreHere")
                      })]
                    }, YY.id)
                  })), ZY.portals.map((YY => (0, fH.jsx)("div", {
                    className: "SkyblockMapNode",
                    style: {
                      left: `clamp(3rem, ${YY.position[0]}%, calc(100% - 3rem))`,
                      top: `clamp(2rem, ${YY.position[1]}%, calc(100% - 2rem))`
                    },
                    children: (0, fH.jsxs)(AH.e, {
                      className: "SkyblockMapPin",
                      disabled: BY.pending,
                      onClick: () => {
                        vY.travel(YY.travelKind, YY.travelId)
                      },
                      children: [(0, fH.jsx)("span", {
                        className: "SkyblockMapPinSymbol",
                        style: {
                          color: YY.colour
                        },
                        "aria-hidden": "true",
                        children: (0, fH.jsx)(oH.b, {
                          icon: YY.icon
                        })
                      }), (0, fH.jsx)("span", {
                        className: "SkyblockMapPinName",
                        children: YY.name
                      })]
                    })
                  }, YY.id))), ZY.local && (0, fH.jsx)(FH, {
                    controller: qY
                  })]
                })
              }), oY && (0, fH.jsx)(hH.e, {
                zoom: FY,
                zoomInLabel: VY("skyblockGame:mapZoomIn"),
                zoomOutLabel: VY("skyblockGame:mapZoomOut")
              }), (0, fH.jsx)("div", {
                className: "SkyblockMapFeedback",
                role: "status",
                "aria-live": "polite",
                children: BY.feedback
              })]
            })
          }), (0, fH.jsxs)("footer", {
            className: "SkyblockMapFooter",
            children: [ZY.progress && (0, fH.jsxs)("div", {
              className: "SkyblockMapProgress",
              children: [(0, fH.jsx)("span", {
                children: ZY.progress
              }), (0, fH.jsx)(PH, {
                percent: ZY.percent,
                label: ZY.progress
              })]
            }), ZY.noLandmarks && (0, fH.jsx)("span", {
              children: VY("skyblockGame:mapNoLandmarks")
            }), ZY.canTravel && (0, fH.jsx)("span", {
              className: "SkyblockMapHint",
              children: VY("skyblockGame:mapTravelHint")
            })]
          })]
        })
      })
    }

    function dH(YY) {
      let {
        view: QY,
        controller: bY,
        navigation: lY
      } = YY;
      const {
        t: HY
      } = (0, pH.B)(), {
        isTouchScreen: vY
      } = (0, HH.o)(["isTouchScreen"]);
      return (0, fH.jsxs)("aside", {
        className: "SkyblockMinimap",
        "aria-label": HY("skyblockGame:mapLocal"),
        children: [vY && (0, fH.jsx)(AH.e, {
          className: "SkyblockMinimapOpen",
          onClick: bY.showLocal,
          children: HY("skyblockGame:map")
        }), (0, fH.jsxs)("div", {
          className: "SkyblockMinimapFrame",
          style: {
            backgroundColor: QY.colour
          },
          children: [(0, fH.jsxs)("div", {
            className: "SkyblockMinimapTerrain",
            ref: lY.display.mountTerrain,
            style: {
              width: QY.width,
              height: QY.height
            },
            children: [(0, fH.jsx)(DH, {
              imageKey: QY.imageKey,
              fallbackImageKey: QY.fallbackImageKey,
              geometryKey: QY.geometryKey,
              alt: QY.label
            }), (0, fH.jsx)(rH, {
              mount: lY.display.mountMinimapSearchArea
            }), QY.markers.map((YY => (0, fH.jsx)("span", {
              className: "SkyblockMinimapLandmark",
              style: {
                left: `${YY.position[0]}%`,
                top: `${YY.position[1]}%`,
                color: YY.colour
              },
              title: YY.name,
              children: (0, fH.jsx)(oH.b, {
                icon: YY.icon
              })
            }, YY.id)))]
          }), (0, fH.jsx)("div", {
            className: "SkyblockMinimapPlayer",
            title: HY("skyblockGame:mapYouAreHere"),
            children: (0, fH.jsx)(oH.b, {
              icon: "player"
            })
          })]
        }), (0, fH.jsx)("div", {
          className: "SkyblockMinimapCaption",
          children: QY.caption
        })]
      })
    }

    function gH(YY) {
      let {
        controller: QY
      } = YY;
      return (0, fH.jsxs)("div", {
        className: "SkyblockCompass",
        ref: QY.display.mountCompass,
        children: [(0, fH.jsx)("span", {
          className: "SkyblockCompassArrow",
          "aria-hidden": "true",
          children: "\u25bc"
        }), (0, fH.jsx)("div", {
          className: "SkyblockCompassTrack",
          "aria-hidden": "true"
        }), (0, fH.jsx)("div", {
          className: "SkyblockCompassLabel"
        })]
      })
    }

    function zH(YY) {
      let {
        controller: QY,
        surface: bY
      } = YY;
      const {
        t: lY
      } = (0, pH.B)(), HY = (0, ZH.f)(IQ, QY.getSnapshot()), vY = mH();
      return HY.enabled ? (0, fH.jsxs)(fH.Fragment, {
        children: ["hud" === bY && (0, fH.jsx)(vH.g, {
          placement: "statBars",
          children: HY.hud && (0, fH.jsxs)("div", {
            className: "SkyblockSkillsHudCompact",
            style: {
              "--skill-colour": HY.hud.colour
            },
            children: [(0, fH.jsx)(PH, {
              percent: HY.hud.skill.percent,
              label: HY.hud.skill.xp,
              levelUpToken: HY.hud.levelUpToken,
              colour: HY.hud.colour
            }), (0, fH.jsxs)("div", {
              className: "SkyblockSkillsHudCompactText SmallTextBold",
              children: [(0, fH.jsxs)("span", {
                children: [HY.hud.skill.label, " \xb7 ", HY.hud.skill.level]
              }), (0, fH.jsx)("span", {
                children: HY.hud.gain
              })]
            })]
          })
        }), "hud" === bY && (0, fH.jsx)(vH.g, {
          children: HY.hud && (0, fH.jsxs)("div", {
            className: "SkyblockSkillsHud",
            children: [(0, fH.jsxs)("div", {
              className: "SkyblockSkillsHudHeading",
              children: [(0, fH.jsx)("strong", {
                children: HY.hud.skill.label
              }), (0, fH.jsx)("span", {
                children: HY.hud.gain
              })]
            }), (0, fH.jsx)(PH, {
              percent: HY.hud.skill.percent,
              label: HY.hud.skill.xp,
              levelUpToken: HY.hud.levelUpToken,
              colour: HY.hud.colour
            }), (0, fH.jsxs)("div", {
              className: "SkyblockSkillsHudProgress",
              children: [(0, fH.jsx)("span", {
                children: HY.hud.skill.level
              }), (0, fH.jsx)("span", {
                children: HY.hud.skill.xp
              })]
            })]
          })
        }), "menu" === bY && (0, fH.jsx)(GH.c, {
          show: HY.open,
          close: QY.dismiss,
          togglePointerLock: !1,
          className: "SkyblockSkillsOverlay",
          children: (0, fH.jsxs)("section", {
            className: "SkyblockSkillsPanel",
            role: "dialog",
            "aria-modal": "true",
            "aria-labelledby": "skyblockSkillsTitle",
            tabIndex: -1,
            ref: vY,
            onKeyDown: LH,
            children: [(0, fH.jsxs)("header", {
              className: "SkyblockSkillsHeader",
              children: [(0, fH.jsxs)("div", {
                children: [(0, fH.jsx)("h2", {
                  id: "skyblockSkillsTitle",
                  children: lY("skyblockGame:skills")
                }), (0, fH.jsx)("p", {
                  children: lY("skyblockGame:skillsIntro")
                })]
              }), (0, fH.jsx)(AH.j, {
                padIgnore: !0,
                onClick: QY.dismiss
              })]
            }), (0, fH.jsxs)("div", {
              className: "SkyblockSkillsBody",
              children: [(0, fH.jsx)("div", {
                className: "SkyblockSkillsList",
                "data-pad-select-on-focus": !0,
                children: HY.skills.map((YY => (0, fH.jsxs)(AH.e, {
                  className: lH()("SkyblockSkillCard", {
                    Selected: YY.selected
                  }),
                  ariaPressed: YY.selected,
                  onClick: () => {
                    QY.select(YY.id)
                  },
                  children: [(0, fH.jsx)("div", {
                    className: "SkyblockSkillIcon",
                    children: (0, fH.jsx)(BH.d, {
                      itemName: YY.icon,
                      amount: 0
                    })
                  }), (0, fH.jsxs)("div", {
                    className: "SkyblockSkillSummary",
                    children: [(0, fH.jsxs)("div", {
                      className: "SkyblockSkillTitle",
                      children: [(0, fH.jsx)("strong", {
                        children: YY.label
                      }), (0, fH.jsx)("span", {
                        children: YY.level
                      })]
                    }), (0, fH.jsx)(PH, {
                      percent: YY.percent,
                      label: `${YY.label}: ${YY.xp}`
                    }), (0, fH.jsx)("span", {
                      className: "SkyblockSkillXp",
                      children: YY.xp
                    })]
                  })]
                }, YY.id)))
              }), HY.detail && (0, fH.jsxs)("div", {
                className: "SkyblockSkillDetail",
                children: [(0, fH.jsx)("div", {
                  className: "SkyblockSkillDetailIcon",
                  children: (0, fH.jsx)(BH.d, {
                    itemName: HY.detail.icon,
                    amount: 0
                  })
                }), (0, fH.jsx)("h3", {
                  children: HY.detail.label
                }), (0, fH.jsx)("strong", {
                  className: "SkyblockSkillDetailLevel",
                  children: HY.detail.level
                }), (0, fH.jsx)("p", {
                  children: HY.detail.description
                }), (0, fH.jsxs)("div", {
                  className: "SkyblockSkillBenefit",
                  children: [(0, fH.jsx)("strong", {
                    children: lY("skyblockGame:currentBenefit")
                  }), (0, fH.jsx)("span", {
                    children: HY.detail.benefit
                  })]
                }), (0, fH.jsx)(PH, {
                  percent: HY.detail.percent,
                  label: HY.detail.xp
                }), (0, fH.jsx)("p", {
                  children: HY.detail.xp
                }), (0, fH.jsx)("h4", {
                  children: lY("skyblockGame:earnXp")
                }), (0, fH.jsx)("ul", {
                  children: HY.detail.sources.map((YY => (0, fH.jsx)("li", {
                    children: YY
                  }, YY)))
                })]
              })]
            })]
          })
        })]
      }) : null
    }
    var iH = bY(1792),
      uH = bY(7515),
      OH = bY(438);

    function WH(YY) {
      let {
        item: QY
      } = YY;
      return (0, fH.jsx)("span", {
        className: "SkyblockQuestStepIcon",
        "aria-hidden": "true",
        children: (0, fH.jsx)(BH.d, {
          itemName: QY,
          amount: 0
        })
      })
    }

    function tH(YY) {
      let {
        name: QY,
        percent: bY,
        progress: lY
      } = YY;
      return (0, fH.jsxs)("span", {
        className: "SkyblockQuestStepBar",
        children: [(0, fH.jsx)(PH, {
          percent: bY,
          label: `${(0,OH.Bb)(QY)}: ${lY}`
        }), (0, fH.jsx)("span", {
          className: "SkyblockQuestStepBarLabel",
          children: lY
        })]
      })
    }

    function EH(YY) {
      let {
        subquests: QY,
        showDescriptions: bY = !1
      } = YY;
      return (0, fH.jsx)("ul", {
        className: "SkyblockQuestChecklist",
        children: QY.map((YY => {
          const QY = bY && "completed" === YY.status,
            lY = (0, fH.jsxs)("li", {
              className: lH()("SkyblockQuestStep", YY.status, {
                JustFinished: YY.justFinished,
                JustUnlocked: YY.justUnlocked
              }),
              tabIndex: QY ? 0 : void 0,
              children: [null !== YY.iconItem && (0, fH.jsx)(WH, {
                item: YY.iconItem
              }), null === YY.iconItem && (0, fH.jsx)("span", {
                className: "SkyblockQuestStepMark",
                "aria-hidden": "true",
                children: "completed" === YY.status ? "\u2713" : "skipped" === YY.status ? "\u2212" : "\u25cb"
              }), (0, fH.jsxs)("span", {
                className: "SkyblockQuestStepBody",
                children: [(0, fH.jsx)("strong", {
                  children: (0, fH.jsx)(uH.b, {
                    text: YY.name
                  })
                }), bY && !QY && (0, fH.jsx)("span", {
                  children: (0, fH.jsx)(uH.b, {
                    text: YY.description
                  })
                }), null !== YY.barPercent && (0, fH.jsx)(tH, {
                  name: YY.name,
                  percent: YY.barPercent,
                  progress: YY.progress
                }), null === YY.barPercent && !QY && (0, fH.jsx)("span", {
                  className: "SkyblockQuestStepStatus",
                  children: YY.statusLabel
                })]
              })]
            }, YY.id);
          return QY ? (0, fH.jsx)(iH.g, {
            delayShow: 200,
            tooltipInner: (0, fH.jsxs)("div", {
              className: "SkyblockQuestStepTooltip",
              children: [(0, fH.jsx)("span", {
                children: (0, fH.jsx)(uH.b, {
                  text: YY.description
                })
              }), (0, fH.jsx)("strong", {
                children: YY.statusLabel
              })]
            }),
            children: lY
          }, YY.id) : lY
        }))
      })
    }

    function UH(YY) {
      let {
        quest: QY,
        select: bY
      } = YY;
      const {
        t: lY
      } = (0, pH.B)(), HY = QY.focusStep;
      return (0, fH.jsxs)(AH.e, {
        className: lH()("SkyblockQuestCard", {
          Selected: QY.selected,
          Tracked: QY.tracked
        }),
        onClick: () => {
          bY(QY.id)
        },
        children: [(0, fH.jsxs)("div", {
          className: "SkyblockQuestCardTitle",
          children: [(0, fH.jsx)("strong", {
            children: (0, fH.jsx)(uH.b, {
              text: QY.name
            })
          }), QY.tracked && (0, fH.jsx)("span", {
            className: "SkyblockQuestTrackingBadge",
            children: lY("skyblockGame:currentQuest")
          })]
        }), HY && (0, fH.jsxs)("div", {
          className: "SkyblockQuestCardStep",
          children: [null !== HY.iconItem && (0, fH.jsx)(WH, {
            item: HY.iconItem
          }), (0, fH.jsx)(tH, {
            name: HY.name,
            percent: HY.barPercent,
            progress: HY.progress
          })]
        }), (0, fH.jsx)("span", {
          className: "SkyblockQuestProgress",
          children: QY.progress
        })]
      })
    }

    function NH(YY) {
      let {
        controller: QY,
        surface: bY
      } = YY;
      const lY = (0, ZH.f)(aQ, QY.getSnapshot()),
        {
          t: HY
        } = (0, pH.B)(),
        vY = mH();
      return lY.enabled ? (0, fH.jsxs)(fH.Fragment, {
        children: ["hud" === bY && (0, fH.jsx)(fH.Fragment, {
          children: lY.tracked && (0, fH.jsx)("div", {
            className: "SkyblockQuestTracker",
            style: MQ,
            children: (0, fH.jsxs)("div", {
              className: "SkyblockQuestTrackerBody",
              children: [lY.trackedStepPulse > 0 && (0, fH.jsx)("span", {
                className: "SkyblockQuestTrackerPulse",
                "aria-hidden": "true"
              }, lY.trackedStepPulse), (0, fH.jsx)("span", {
                className: "SkyblockQuestEyebrow",
                children: HY("skyblockGame:currentQuest")
              }), (0, fH.jsxs)("span", {
                className: "SkyblockQuestTrackerTitle",
                children: [(0, fH.jsx)("strong", {
                  children: (0, fH.jsx)(uH.b, {
                    text: lY.tracked.name
                  })
                }), null !== lY.tracked.clock && (0, fH.jsx)("span", {
                  className: "SkyblockQuestClock",
                  children: lY.tracked.clock
                })]
              }), (0, fH.jsx)(EH, {
                subquests: lY.tracked.subquests
              })]
            })
          })
        }), "menu" === bY && (0, fH.jsx)(GH.c, {
          show: lY.open,
          close: QY.dismiss,
          togglePointerLock: !1,
          className: "SkyblockSkillsOverlay",
          children: (0, fH.jsxs)("section", {
            className: "SkyblockSkillsPanel SkyblockQuestsPanel",
            role: "dialog",
            "aria-modal": "true",
            "aria-labelledby": "skyblockQuestsTitle",
            tabIndex: -1,
            ref: vY,
            onKeyDown: LH,
            children: [(0, fH.jsxs)("header", {
              className: "SkyblockSkillsHeader",
              children: [(0, fH.jsx)("div", {
                children: (0, fH.jsx)("h2", {
                  id: "skyblockQuestsTitle",
                  children: HY("skyblockGame:quests")
                })
              }), (0, fH.jsx)(AH.j, {
                padIgnore: !0,
                onClick: QY.dismiss
              })]
            }), (0, fH.jsxs)("div", {
              className: "SkyblockSkillsBody SkyblockQuestsBody",
              children: [(0, fH.jsxs)("div", {
                className: "SkyblockQuestList",
                children: [(0, fH.jsx)("h3", {
                  children: HY("skyblockGame:current")
                }), 0 === lY.active.length && (0, fH.jsx)("p", {
                  className: "SkyblockQuestEmpty",
                  children: HY("skyblockGame:noActiveQuests")
                }), lY.active.map((YY => (0, fH.jsx)(UH, {
                  quest: YY,
                  select: QY.select
                }, YY.id))), (0, fH.jsx)("h3", {
                  children: (0, fH.jsxs)("button", {
                    type: "button",
                    className: lH()("SkyblockQuestSectionToggle", {
                      Expanded: lY.completedExpanded
                    }),
                    "aria-expanded": lY.completedExpanded,
                    onClick: QY.toggleCompleted,
                    children: [(0, fH.jsx)("span", {
                      className: "SkyblockQuestSectionCaret",
                      "aria-hidden": "true"
                    }), HY("skyblockGame:completed"), (0, fH.jsx)("span", {
                      className: "SkyblockQuestSectionCount",
                      children: lY.completed.length
                    })]
                  })
                }), lY.completedExpanded && 0 === lY.completed.length && (0, fH.jsx)("p", {
                  className: "SkyblockQuestEmpty",
                  children: HY("skyblockGame:noCompletedQuests")
                }), lY.completedExpanded && lY.completed.map((YY => (0, fH.jsx)(UH, {
                  quest: YY,
                  select: QY.select
                }, YY.id)))]
              }), lY.detail && (0, fH.jsxs)("div", {
                className: "SkyblockQuestDetail",
                children: [lY.detail.completed && (0, fH.jsx)("span", {
                  className: "SkyblockQuestEyebrow",
                  children: HY("skyblockGame:completedQuest")
                }), (0, fH.jsx)("h3", {
                  children: (0, fH.jsx)(uH.b, {
                    text: lY.detail.name
                  })
                }), (0, fH.jsx)("p", {
                  className: "SkyblockQuestDescription",
                  children: (0, fH.jsx)(uH.b, {
                    text: lY.detail.description
                  })
                }), (0, fH.jsxs)("p", {
                  className: "SkyblockQuestProgress",
                  children: [lY.detail.progress, null !== lY.detail.clock && (0, fH.jsx)("span", {
                    className: "SkyblockQuestClock",
                    children: lY.detail.clock
                  })]
                }), (0, fH.jsx)(EH, {
                  subquests: lY.detail.subquests,
                  showDescriptions: !0
                }), lY.detail.tracked && (0, fH.jsx)("p", {
                  className: "SkyblockQuestTrackingStatus",
                  children: lY.detail.trackLabel
                }), !lY.detail.completed && !lY.detail.tracked && (0, fH.jsx)(AH.n, {
                  onClick: QY.trackSelected,
                  disabled: !lY.detail.canTrack,
                  children: lY.detail.trackLabel
                }), lY.detail.canViewDialogue && (0, fH.jsx)(AH.e, {
                  className: "SkyblockQuestViewDialogue",
                  onClick: QY.viewDialogue,
                  children: HY("skyblockDialogue:viewDialogue")
                })]
              })]
            })]
          })
        })]
      }) : null
    }
    var IH = bY(1813),
      sH = bY(4723);

    function nH(YY, QY, bY, lY, HY) {
      const vY = YY => "linear" === HY ? YY : {
          Iv: HY,
          point: YY
        },
        qY = {};
      for (const [BY, VY] of lY)
        for (const [QY, bY] of Object.entries(YY(BY, VY, vY))) qY[QY] ??= {
          timeline: []
        }, qY[QY].timeline.push(bY);
      return {
        Wv: QY,
        loop: bY,
        Ev: qY
      }
    }
    const MH = .547,
      aH = .022,
      XH = {
        drop: -.03,
        torso: -.28,
        nod: -.4,
        arms: -2.85,
        spread: .18
      },
      TH = {
        drop: .22,
        torso: .7,
        nod: -.25,
        legs: [-.35, .25],
        arms: -1.05,
        spread: .12
      };

    function RH(YY, QY, bY) {
      const {
        drop: lY = 0,
        shift: HY = 0,
        torso: vY = 0,
        nod: qY = 0,
        tilt: BY = 0,
        legs: VY = [0, 0],
        arms: yY = 0,
        spread: pY = 0
      } = QY, ZY = MH * Math.cos(vY) - aH * Math.sin(vY), fY = MH * Math.sin(vY) + aH * Math.cos(vY), CY = bY([0, -lY, HY]);
      return {
        LowerBody: {
          timeFraction: YY,
          position: CY,
          rotation: bY([0, 0, 0])
        },
        UpperBody: {
          timeFraction: YY,
          position: CY,
          rotation: bY([vY, 0, BY])
        },
        HeadMesh: {
          timeFraction: YY,
          position: bY([0, ZY - MH - lY, fY - aH + HY]),
          rotation: bY([vY + qY, 0, BY])
        },
        LegLeftMesh: {
          timeFraction: YY,
          rotation: bY([VY[0], 0, 0])
        },
        LegRightMesh: {
          timeFraction: YY,
          rotation: bY([VY[1], 0, 0])
        },
        ArmLeftMesh: {
          timeFraction: YY,
          rotation: bY([yY, 0, pY])
        },
        ArmRightMesh: {
          timeFraction: YY,
          rotation: bY([yY, 0, -pY])
        }
      }
    }

    function SH(YY, QY, bY) {
      return nH(RH, YY, QY, bY, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "linear")
    }

    function JH(YY) {
      return "number" === typeof YY ? [YY, YY] : YY
    }

    function kH(YY, QY, bY) {
      const {
        rise: lY = 0,
        shift: HY = 0,
        torso: vY = 0,
        twist: qY = 0,
        tilt: BY = 0,
        nod: VY = 0,
        cock: yY = 0,
        arms: pY = 0,
        spread: ZY = 0
      } = QY, [fY, CY] = JH(pY), [oY, FY] = JH(ZY);
      return {
        TorsoNode: {
          timeFraction: YY,
          position: bY([0, lY, HY]),
          rotation: bY([vY, qY, BY])
        },
        HeadMesh: {
          timeFraction: YY,
          rotation: bY([VY, 0, yY])
        },
        ArmLeftMesh: {
          timeFraction: YY,
          rotation: bY([fY, 0, oY])
        },
        ArmRightMesh: {
          timeFraction: YY,
          rotation: bY([CY, 0, -FY])
        }
      }
    }
    const Yv = [1.0625, -1, 0];

    function Qv(YY) {
      return "number" === typeof YY ? [YY, YY] : YY
    }

    function bv(YY, QY, bY) {
      const {
        drop: lY = 0,
        shift: HY = 0,
        torso: vY = 0,
        tilt: qY = 0,
        nod: BY = 0,
        cock: VY = 0,
        legs: yY = [0, 0],
        arms: pY = 0,
        spread: ZY = 0
      } = QY, [fY, CY] = Qv(pY), [oY, FY] = Qv(ZY), xY = -vY, KY = -qY, [eY, DY, GY] = function(YY, QY) {
        const [bY, lY, HY] = [-Yv[0], Yv[1], -Yv[2]], vY = bY * Math.cos(QY) - lY * Math.sin(QY), qY = bY * Math.sin(QY) + lY * Math.cos(QY);
        return [vY - bY, -(qY * Math.cos(YY) - HY * Math.sin(YY) - lY), qY * Math.sin(YY) + HY * Math.cos(YY) - HY]
      }(xY, KY), AY = bY([0, -lY, HY]);
      return {
        TorsoNode: {
          timeFraction: YY,
          position: bY([eY, DY - lY, GY + HY]),
          rotation: bY([xY, 0, KY])
        },
        HeadMesh: {
          timeFraction: YY,
          rotation: bY([-BY, 0, -VY])
        },
        ArmLeftMesh: {
          timeFraction: YY,
          rotation: bY([-fY, 0, -oY])
        },
        ArmRightMesh: {
          timeFraction: YY,
          rotation: bY([-CY, 0, FY])
        },
        LegLeftMesh: {
          timeFraction: YY,
          position: AY,
          rotation: bY([-yY[0], 0, 0])
        },
        LegRightMesh: {
          timeFraction: YY,
          position: AY,
          rotation: bY([-yY[1], 0, 0])
        }
      }
    }
    var lv = bY(41388),
      Hv = bY(44706),
      vv = bY(41385);

    function qv(YY, QY, bY) {
      var lY, HY;
      const vY = function() {
          let YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
          return YY + ((arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0) - YY) * bY
        },
        [qY, BY] = null !== (lY = YY.legs) && void 0 !== lY ? lY : [0, 0],
        [VY, yY] = null !== (HY = QY.legs) && void 0 !== HY ? HY : [0, 0];
      return {
        drop: vY(YY.drop, QY.drop),
        shift: vY(YY.shift, QY.shift),
        torso: vY(YY.torso, QY.torso),
        nod: vY(YY.nod, QY.nod),
        tilt: vY(YY.tilt, QY.tilt),
        legs: [vY(qY, VY), vY(BY, yY)],
        arms: vY(YY.arms, QY.arms),
        spread: vY(YY.spread, QY.spread)
      }
    }
    const Bv = {
        drop: .1,
        torso: .22,
        nod: -.32,
        legs: [-.2, .18],
        arms: -.75,
        spread: .32
      },
      Vv = SH(4400, !0, [
        [0, Bv],
        [.16, {
          ...Bv,
          drop: .06,
          torso: .16,
          arms: -.85
        }],
        [.3, Bv],
        [.44, {
          ...Bv,
          drop: .06,
          torso: .16,
          arms: -.85
        }],
        [.56, qv(Bv, XH, .7)],
        [.66, qv(Bv, XH, .78)],
        [.74, qv(Bv, TH, .65)],
        [.86, {
          ...Bv,
          drop: .14
        }],
        [1, Bv]
      ], "catmull-rom-spline"),
      yv = {
        ...Bv,
        drop: .14,
        torso: .3,
        spread: .4
      },
      pv = {
        rise: .15,
        torso: .15,
        nod: -.25,
        arms: -.6,
        spread: .35
      },
      Zv = {
        drop: .06,
        torso: .18,
        nod: -.25,
        legs: [-.12, .1],
        arms: -.45,
        spread: .45
      },
      fv = {
        caveGolem: Vv,
        magmaGolem: SH(3600, !0, [
          [0, yv],
          [.12, {
            ...yv,
            tilt: .08,
            drop: .11
          }],
          [.26, {
            ...yv,
            tilt: -.08
          }],
          [.4, {
            ...yv,
            tilt: .06,
            drop: .11
          }],
          [.52, qv(yv, XH, .9)],
          [.62, qv(yv, TH, .8)],
          [.7, qv(yv, TH, .45)],
          [.78, qv(yv, TH, .85)],
          [.9, {
            ...yv,
            drop: .17
          }],
          [1, yv]
        ], "catmull-rom-spline"),
        frostWraith: function(YY, QY, bY) {
          return nH(kH, YY, QY, bY, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "linear")
        }(4800, !0, [
          [0, pv],
          [.14, {
            ...pv,
            rise: .25,
            tilt: .06
          }],
          [.28, {
            ...pv,
            rise: .12,
            tilt: -.04
          }],
          [.42, {
            ...pv,
            rise: .24,
            tilt: .04
          }],
          [.54, {
            ...pv,
            rise: .22,
            twist: .2,
            arms: [-.3, -1.6],
            spread: [.4, .05]
          }],
          [.64, {
            ...pv,
            rise: .26,
            twist: .2,
            torso: .05,
            arms: [-.3, -1.9],
            spread: [.4, .05]
          }],
          [.72, {
            ...pv,
            rise: .1,
            twist: .22,
            torso: .35,
            nod: -.1,
            arms: [-.25, -1.1],
            spread: [.4, -.05]
          }],
          [.86, {
            ...pv,
            rise: .16,
            tilt: -.04
          }],
          [1, pv]
        ], "catmull-rom-spline"),
        tikiTerror: function(YY, QY, bY) {
          return nH(bv, YY, QY, bY, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "linear")
        }(4400, !0, [
          [0, Zv],
          [.16, {
            ...Zv,
            drop: .02,
            torso: .12,
            arms: -.55,
            spread: .52
          }],
          [.3, Zv],
          [.44, {
            ...Zv,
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
            ...Zv,
            drop: .1
          }],
          [1, Zv]
        ], "catmull-rom-spline")
      },
      Cv = {
        golem: "caveGolem",
        wraith: "frostWraith",
        tiki: "tikiTerror"
      },
      ov = {
        "Cave Golem": "caveGolem",
        "Magma Golem": "magmaGolem"
      },
      Fv = Object.fromEntries(Object.entries(fv).map((YY => {
        let [QY, bY] = YY;
        return [QY, (0, vv.c)((0, lv.h)(bY), QY)]
      })));

    function xv(YY) {
      const QY = function(YY) {
        var QY;
        const bY = (0, Hv.c)(YY).poseRig;
        return null !== (QY = ov[YY]) && void 0 !== QY ? QY : void 0 === bY ? null : Cv[bY]
      }(YY);
      return null === QY ? null : Fv[QY]
    }

    function Kv(YY) {
      return {
        "--difficulty-colour": YY
      }
    }
    const ev = (0, PY.lazy)((() => (0, sH.d)(bY.e(276).then((() => bY(68278))), (YY => YY.MobPreview))));

    function Dv(YY) {
      var QY, bY, lY;
      let {
        picker: HY,
        controller: vY
      } = YY;
      const {
        t: qY
      } = (0, pH.B)(), BY = mH(), {
        page: VY
      } = HY;
      return (0, fH.jsxs)("section", {
        className: "SkyblockSkillsPanel SkyblockBossPicker",
        role: "dialog",
        "aria-modal": "true",
        "aria-labelledby": "skyblockBossPickerTitle",
        tabIndex: -1,
        ref: BY,
        onKeyDown: YY => {
          "ArrowLeft" === YY.key ? (YY.preventDefault(), YY.stopPropagation(), vY.previous()) : "ArrowRight" === YY.key ? (YY.preventDefault(), YY.stopPropagation(), vY.next()) : LH(YY)
        },
        style: Kv(VY.colour),
        children: [(0, fH.jsxs)("header", {
          className: "SkyblockSkillsHeader",
          children: [(0, fH.jsx)("h2", {
            id: "skyblockBossPickerTitle",
            children: HY.dungeonName
          }), (0, fH.jsx)(AH.j, {
            padIgnore: !0,
            onClick: vY.dismiss
          })]
        }), (0, fH.jsxs)("div", {
          className: "SkyblockBossPickerBody",
          children: [(0, fH.jsxs)("div", {
            className: "SkyblockBossPickerStage",
            children: [(0, fH.jsx)(AH.e, {
              className: "SkyblockBossPickerTurn Previous",
              disabled: !HY.canPrevious,
              onClick: vY.previous,
              children: (0, fH.jsx)("span", {
                className: "SkyblockBossPickerChevron",
                children: (0, fH.jsx)(IH.e, {
                  name: "angle-up"
                })
              })
            }), (0, fH.jsxs)("div", {
              className: lH()("SkyblockBossPickerBoss", {
                Locked: !VY.unlocked
              }),
              children: [null !== VY.bossMobType && (0, fH.jsx)(PY.Suspense, {
                fallback: (0, fH.jsx)("div", {
                  className: "SkyblockBossPickerModel"
                }),
                children: (0, fH.jsx)(ev, {
                  className: "SkyblockBossPickerModel",
                  mobType: VY.bossMobType,
                  variation: VY.bossMobVariation,
                  animation: null !== (QY = xv(VY.bossMobType)) && void 0 !== QY ? QY : void 0
                })
              }), null === VY.bossMobType && (0, fH.jsx)("div", {
                className: "SkyblockBossPickerModel SkyblockBossPickerUnknown",
                "aria-hidden": "true",
                children: "?"
              })]
            }), (0, fH.jsx)(AH.e, {
              className: "SkyblockBossPickerTurn Next",
              disabled: !HY.canNext,
              onClick: vY.next,
              children: (0, fH.jsx)("span", {
                className: "SkyblockBossPickerChevron",
                children: (0, fH.jsx)(IH.e, {
                  name: "angle-up"
                })
              })
            })]
          }), (0, fH.jsxs)("div", {
            className: "SkyblockBossPickerCaption",
            children: [(0, fH.jsxs)("span", {
              className: "SkyblockBossPickerDifficulty",
              children: [VY.beaten && (0, fH.jsx)("span", {
                "aria-hidden": "true",
                children: "\u2713 "
              }), VY.label]
            }), (0, fH.jsx)("strong", {
              className: "SkyblockBossPickerName",
              children: null !== (bY = VY.bossName) && void 0 !== bY ? bY : "???"
            }), (0, fH.jsxs)("span", {
              className: lH()("SkyblockBossPickerRecord", {
                Locked: null !== VY.lockedHint
              }),
              children: [null !== VY.lockedHintHighlight && (0, fH.jsxs)(fH.Fragment, {
                children: [VY.lockedHintHighlight.before, (0, fH.jsxs)("span", {
                  className: "SkyblockDifficulty",
                  style: Kv(VY.lockedHintHighlight.colour),
                  children: [null !== VY.lockedHintHighlight.icon && (0, fH.jsx)("span", {
                    className: "SkyblockBossPickerHintIcon",
                    "aria-hidden": "true",
                    children: (0, fH.jsx)(BH.d, {
                      itemName: VY.lockedHintHighlight.icon,
                      amount: 0
                    })
                  }), VY.lockedHintHighlight.name]
                }), VY.lockedHintHighlight.after]
              }), null === VY.lockedHintHighlight && (null !== (lY = VY.lockedHint) && void 0 !== lY ? lY : VY.summary)]
            })]
          }), (0, fH.jsx)("div", {
            className: "SkyblockBossPickerDots",
            "aria-hidden": "true",
            children: HY.pages.map((YY => (0, fH.jsx)("span", {
              className: lH()("SkyblockBossPickerDot", {
                Current: YY.current,
                Locked: !YY.unlocked
              }),
              style: Kv(YY.colour)
            }, YY.difficulty)))
          }), (0, fH.jsx)(AH.s, {
            className: "SkyblockBossPickerFight",
            disabled: !VY.unlocked,
            onClick: vY.enter,
            children: qY("skyblockGame:dungeonFight")
          })]
        })]
      })
    }

    function Gv(YY) {
      let {
        dungeon: QY,
        select: bY
      } = YY;
      return (0, fH.jsxs)(AH.e, {
        className: lH()("SkyblockDungeonCard", {
          Selected: QY.selected
        }),
        onClick: () => {
          bY(QY.id)
        },
        children: [(0, fH.jsxs)("div", {
          className: "SkyblockDungeonCardTitle",
          children: [(0, fH.jsx)("strong", {
            children: QY.name
          }), (0, fH.jsx)("span", {
            children: QY.beatenSummary
          })]
        }), (0, fH.jsx)("div", {
          className: "SkyblockDungeonChips",
          children: QY.difficulties.map((YY => (0, fH.jsxs)("span", {
            className: lH()("SkyblockDungeonChip", "SkyblockDifficulty", {
              Beaten: YY.beaten
            }),
            style: Kv(YY.colour),
            title: YY.summary,
            children: [YY.beaten && (0, fH.jsx)("span", {
              "aria-hidden": "true",
              children: "\u2713 "
            }), YY.label]
          }, YY.difficulty)))
        })]
      })
    }

    function Av(YY) {
      let {
        controller: QY
      } = YY;
      const bY = (0, ZH.f)(SQ, QY.getSnapshot()),
        {
          t: lY
        } = (0, pH.B)(),
        HY = mH();
      return bY.enabled ? (0, fH.jsxs)(GH.c, {
        show: bY.open,
        close: QY.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: [bY.picker && (0, fH.jsx)(Dv, {
          picker: bY.picker,
          controller: QY
        }), !bY.picker && (0, fH.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockDungeonsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockDungeonsTitle",
          tabIndex: -1,
          ref: HY,
          onKeyDown: LH,
          children: [(0, fH.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, fH.jsxs)("div", {
              children: [(0, fH.jsx)("h2", {
                id: "skyblockDungeonsTitle",
                children: lY("skyblockGame:dungeons")
              }), (0, fH.jsx)("p", {
                children: lY("skyblockGame:dungeonsIntro")
              })]
            }), (0, fH.jsx)(AH.j, {
              padIgnore: !0,
              onClick: QY.dismiss
            })]
          }), (0, fH.jsxs)("div", {
            className: "SkyblockSkillsBody SkyblockDungeonsBody",
            children: [(0, fH.jsx)("div", {
              className: "SkyblockDungeonList",
              children: bY.dungeons.map((YY => (0, fH.jsx)(Gv, {
                dungeon: YY,
                select: QY.select
              }, YY.id)))
            }), bY.detail && (0, fH.jsxs)("div", {
              className: "SkyblockDungeonDetail",
              children: [(0, fH.jsx)("h3", {
                children: bY.detail.name
              }), (0, fH.jsx)("ul", {
                className: "SkyblockDungeonRecords",
                children: bY.detail.difficulties.map((YY => (0, fH.jsxs)("li", {
                  className: lH()("SkyblockDungeonRecord", {
                    Beaten: YY.beaten
                  }),
                  children: [(0, fH.jsxs)("span", {
                    className: "SkyblockDungeonRecordName SkyblockDifficulty",
                    style: Kv(YY.colour),
                    children: [YY.beaten && (0, fH.jsx)("span", {
                      "aria-hidden": "true",
                      children: "\u2713 "
                    }), YY.label]
                  }), (0, fH.jsx)("span", {
                    className: "SkyblockDungeonRecordSummary",
                    children: YY.summary
                  })]
                }, YY.difficulty)))
              })]
            })]
          })]
        })]
      }) : null
    }

    function Lv(YY) {
      let {
        collection: QY,
        select: bY
      } = YY;
      return (0, fH.jsxs)(AH.e, {
        className: lH()("SkyblockSkillCard", "SkyblockCollectionCard", {
          Selected: QY.selected,
          Locked: QY.locked
        }),
        ariaPressed: QY.selected,
        onClick: () => {
          bY(QY.id)
        },
        children: [(0, fH.jsx)("div", {
          className: "SkyblockSkillIcon",
          children: (0, fH.jsx)(BH.d, {
            itemName: QY.icon,
            amount: 0
          })
        }), (0, fH.jsxs)("div", {
          className: "SkyblockSkillSummary",
          children: [(0, fH.jsxs)("div", {
            className: "SkyblockSkillTitle",
            children: [(0, fH.jsx)("strong", {
              children: QY.name
            }), (0, fH.jsx)("span", {
              children: QY.tier
            })]
          }), (0, fH.jsx)(PH, {
            percent: QY.percent,
            label: `${QY.name}: ${QY.progress}`
          }), (0, fH.jsx)("span", {
            className: "SkyblockSkillXp",
            children: QY.progress
          })]
        })]
      })
    }

    function mv(YY) {
      let {
        collection: QY
      } = YY;
      const {
        t: bY
      } = (0, pH.B)();
      return (0, fH.jsxs)("div", {
        className: "SkyblockSkillDetail SkyblockCollectionDetail",
        children: [(0, fH.jsx)("div", {
          className: "SkyblockSkillDetailIcon",
          children: (0, fH.jsx)(BH.d, {
            itemName: QY.icon,
            amount: 0
          })
        }), (0, fH.jsx)("h3", {
          children: QY.name
        }), (0, fH.jsx)("strong", {
          className: "SkyblockSkillDetailLevel",
          children: QY.tier
        }), (0, fH.jsx)("p", {
          children: QY.locked ? bY("skyblockGame:collectionLocked") : QY.count
        }), null !== QY.nextReward && (0, fH.jsxs)("div", {
          className: "SkyblockSkillBenefit",
          children: [(0, fH.jsx)("strong", {
            children: bY("skyblockGame:collectionNextReward")
          }), (0, fH.jsx)("span", {
            children: QY.nextReward
          })]
        }), (0, fH.jsx)(PH, {
          percent: QY.percent,
          label: QY.progress
        }), (0, fH.jsx)("p", {
          children: QY.progress
        })]
      })
    }

    function Pv(YY) {
      let {
        controller: QY
      } = YY;
      const bY = (0, ZH.f)(eb, QY.getSnapshot()),
        {
          t: lY
        } = (0, pH.B)(),
        HY = mH();
      return bY.enabled ? (0, fH.jsx)(GH.c, {
        show: bY.open,
        close: QY.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, fH.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockCollectionsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockCollectionsTitle",
          tabIndex: -1,
          ref: HY,
          onKeyDown: LH,
          children: [(0, fH.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, fH.jsxs)("div", {
              children: [(0, fH.jsx)("h2", {
                id: "skyblockCollectionsTitle",
                children: lY("skyblockGame:collections")
              }), (0, fH.jsxs)("p", {
                children: [lY("skyblockGame:collectionsIntro"), " ", bY.tiersUnlocked]
              })]
            }), (0, fH.jsx)(AH.j, {
              padIgnore: !0,
              onClick: QY.dismiss
            })]
          }), (0, fH.jsx)("div", {
            className: "SkyblockCollectionCategories",
            "data-pad-tabs": "1",
            children: bY.categories.map((YY => (0, fH.jsxs)(AH.e, {
              className: lH()("SkyblockCollectionCategory", {
                Selected: YY.selected
              }),
              ariaPressed: YY.selected,
              padTabSelected: YY.selected,
              onClick: () => {
                QY.selectCategory(YY.id)
              },
              children: [(0, fH.jsx)("span", {
                className: "SkyblockCollectionCategoryIcon",
                children: (0, fH.jsx)(BH.d, {
                  itemName: YY.icon,
                  amount: 0
                })
              }), (0, fH.jsxs)("span", {
                className: "SkyblockCollectionCategoryText",
                children: [(0, fH.jsx)("strong", {
                  children: YY.label
                }), (0, fH.jsx)("span", {
                  children: YY.tiers
                })]
              })]
            }, YY.id)))
          }), (0, fH.jsxs)("div", {
            className: "SkyblockSkillsBody",
            children: [(0, fH.jsx)("div", {
              className: "SkyblockSkillsList",
              "data-pad-select-on-focus": !0,
              children: bY.collections.map((YY => (0, fH.jsx)(Lv, {
                collection: YY,
                select: QY.select
              }, YY.id)))
            }), bY.detail && (0, fH.jsx)(mv, {
              collection: bY.detail
            })]
          })]
        })
      }) : null
    }
    const rv = ["completed", "active", "available", "locked"],
      jv = ["prerequisite", "acceptFirst", "sends", "awaits"];

    function cv(YY) {
      let {
        controller: QY
      } = YY;
      const bY = (0, ZH.f)(db, QY.getSnapshot()),
        {
          t: lY
        } = (0, pH.B)(),
        HY = mH();
      return bY.enabled ? (0, fH.jsx)(GH.c, {
        show: bY.open,
        close: QY.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, fH.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockQuestGraphPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockQuestGraphTitle",
          tabIndex: -1,
          ref: HY,
          onKeyDown: LH,
          children: [(0, fH.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, fH.jsxs)("div", {
              children: [(0, fH.jsx)("h2", {
                id: "skyblockQuestGraphTitle",
                children: lY("skyblockDevQuests:title")
              }), (0, fH.jsx)("p", {
                children: lY("skyblockDevQuests:intro")
              })]
            }), (0, fH.jsx)(AH.j, {
              onClick: QY.dismiss
            })]
          }), (0, fH.jsxs)("div", {
            className: "SkyblockQuestGraphLegend",
            children: [rv.map((YY => (0, fH.jsx)("span", {
              className: lH()("SkyblockQuestGraphLegendState", YY),
              children: lY(`skyblockDevQuests:state_${YY}`)
            }, YY))), jv.map((YY => (0, fH.jsxs)("span", {
              className: "SkyblockQuestGraphLegendEdge",
              children: [(0, fH.jsx)("svg", {
                width: "28",
                height: "8",
                "aria-hidden": "true",
                children: (0, fH.jsx)("line", {
                  className: lH()("SkyblockQuestGraphEdge", YY),
                  x1: "0",
                  y1: "4",
                  x2: "28",
                  y2: "4"
                })
              }), lY(`skyblockDevQuests:edge_${YY}`)]
            }, YY)))]
          }), (0, fH.jsx)("div", {
            className: "SkyblockQuestGraphScroll",
            children: (0, fH.jsxs)("div", {
              className: lH()("SkyblockQuestGraphCanvas", {
                Planning: bY.planning
              }),
              style: {
                width: bY.width,
                height: bY.height
              },
              children: [(0, fH.jsxs)("svg", {
                className: "SkyblockQuestGraphEdges",
                width: bY.width,
                height: bY.height,
                "aria-hidden": "true",
                children: [(0, fH.jsx)("defs", {
                  children: (0, fH.jsx)("marker", {
                    id: "skyblockQuestGraphArrow",
                    viewBox: "0 0 8 8",
                    refX: "7",
                    refY: "4",
                    markerWidth: "6",
                    markerHeight: "6",
                    orient: "auto-start-reverse",
                    children: (0, fH.jsx)("path", {
                      className: "SkyblockQuestGraphArrow",
                      d: "M 0 0 L 8 4 L 0 8 z"
                    })
                  })
                }), bY.edges.map((YY => (0, fH.jsx)("path", {
                  className: lH()("SkyblockQuestGraphEdge", YY.kind, {
                    InPlan: YY.inPlan
                  }),
                  d: YY.path,
                  markerEnd: "url(#skyblockQuestGraphArrow)"
                }, YY.key)))]
              }), bY.nodes.map((YY => (0, fH.jsxs)("button", {
                type: "button",
                className: lH()("SkyblockQuestGraphNode", YY.state, {
                  InPlan: YY.inPlan,
                  Hovered: YY.hovered
                }),
                style: {
                  left: YY.left,
                  top: YY.top,
                  width: 190,
                  height: 52
                },
                title: YY.id,
                onMouseEnter: () => {
                  QY.hover(YY.id)
                },
                onMouseLeave: () => {
                  QY.hover(null)
                },
                onFocus: () => {
                  QY.hover(YY.id)
                },
                onBlur: () => {
                  QY.hover(null)
                },
                onClick: () => {
                  QY.jump(YY.id)
                },
                children: [(0, fH.jsx)("strong", {
                  children: YY.name
                }), (0, fH.jsx)("span", {
                  children: YY.detail
                })]
              }, YY.id)))]
            })
          })]
        })
      }) : null
    }
    const hv = ["skyblockGame:forgeStatPower", "skyblockGame:forgeStatDamage", "skyblockGame:forgeStatSpeed", "skyblockGame:forgeStatKnockback"],
      wv = {
        "--impact": "250ms",
        "--hold": "50ms",
        "--pop-at": `${nb}ms`,
        "--forge-duration": "2150ms"
      },
      dv = Array.from({
        length: 18
      }, ((YY, QY) => ({
        "--ember-left": `${(4+92*(.618034*QY%1)).toFixed(1)}%`,
        "--ember-size": 3 + QY % 3 * 2 + "px",
        "--ember-drift": 14 * (QY % 5 - 2) + "px",
        "--ember-duration": `${(5.5+7*QY%5*.9).toFixed(1)}s`,
        "--ember-delay": `${(-1.37*QY%8).toFixed(2)}s`
      })));

    function gv(YY) {
      if (YY.style.removeProperty("--part-size"), null === YY.parentElement || "wrap" === getComputedStyle(YY.parentElement).flexWrap) return;
      const QY = [...YY.children],
        bY = getComputedStyle(YY),
        lY = parseFloat(bY.getPropertyValue("--part-size")) * parseFloat(getComputedStyle(document.documentElement).fontSize),
        HY = (YY.clientHeight - parseFloat(bY.rowGap) * (QY.length - 1)) / QY.length,
        vY = QY.map((YY => {
          const QY = getComputedStyle(YY),
            bY = YY.querySelector("h3"),
            vY = YY.querySelector(".SkyblockForgeParts");
          if (null === bY || null === vY) return lY;
          const qY = HY - parseFloat(QY.paddingTop) - parseFloat(QY.paddingBottom) - bY.offsetHeight - parseFloat(getComputedStyle(bY).marginBottom),
            BY = parseFloat(getComputedStyle(vY).columnGap),
            VY = vY.children.length;
          let yY = 0;
          for (let lY = 1; lY <= VY; lY++) {
            const YY = Math.ceil(VY / lY);
            yY = Math.max(yY, Math.min((vY.clientWidth - BY * (lY - 1)) / lY, (qY - BY * (YY - 1)) / YY))
          }
          return yY
        }));
      YY.style.setProperty("--part-size", `${Math.floor(Math.max(lY,Math.min(...vY)))}px`)
    }

    function zv(YY) {
      var QY, bY, lY, HY, vY;
      let {
        controller: qY
      } = YY;
      const BY = (0, ZH.f)(Jb, qY.getSnapshot()),
        {
          t: VY
        } = (0, pH.B)(),
        yY = mH(),
        pY = function() {
          const YY = (0, PY.useRef)(null),
            QY = (0, PY.useRef)(null);
          return (0, PY.useLayoutEffect)((() => {
            null !== YY.current && gv(YY.current)
          })), (0, PY.useCallback)((bY => {
            var lY;
            null === (lY = QY.current) || void 0 === lY || lY.disconnect(), QY.current = null, YY.current = bY, null !== bY && (QY.current = new ResizeObserver((() => {
              gv(bY)
            })), QY.current.observe(bY))
          }), [])
        }(),
        ZY = function(YY) {
          const QY = (0, PY.useRef)(null);
          return (0, PY.useLayoutEffect)((() => {
            const YY = QY.current;
            if (null !== YY) {
              YY.style.removeProperty("font-size");
              for (let QY = 1.7; QY > 1.1 && YY.scrollWidth > YY.clientWidth; QY -= .1) YY.style.fontSize = QY - .1 + "rem"
            }
          }), [YY]), (0, PY.useCallback)((YY => {
            QY.current = YY
          }), [])
        }(null === (QY = BY.preview) || void 0 === QY ? void 0 : QY.name),
        CY = (0, PY.useRef)(null),
        oY = (0, PY.useRef)({}),
        FY = BY.forging,
        xY = null !== (bY = null === FY || void 0 === FY ? void 0 : FY.preview.tier) && void 0 !== bY ? bY : 0,
        KY = null !== (lY = null === FY || void 0 === FY ? void 0 : FY.preview.named) && void 0 !== lY && lY,
        eY = (0, PY.useMemo)((() => {
          return null === FY ? null : {
            flames: (YY = xY, QY = KY, Array.from({
              length: 26 + 6 * YY + (QY ? 20 : 0)
            }, ((YY, QY) => {
              const bY = QY < 6,
                lY = Math.random() * Math.PI * 2,
                HY = bY ? 5 + 3 * Math.random() : 6 + Math.random() ** 1.3 * 8,
                vY = Math.cos(lY) * HY,
                qY = Math.sin(lY) * HY - 2 - 3 * Math.random(),
                BY = Math.random(),
                [VY, yY, pY] = bY ? ["var(--ember-glow)", .8 + .2 * Math.random(), 1100 + 200 * Math.random()] : BY < .15 ? ["#fff6c2", .3 + .2 * Math.random(), 350 + 150 * Math.random()] : BY < .45 ? ["var(--tier)", .35 + .45 * Math.random(), 500 + 300 * Math.random()] : [BY < .7 ? "var(--ember)" : "var(--ember-glow)", .35 + .5 * Math.random(), 500 + 300 * Math.random()];
              return {
                "--c": VY,
                "--x0": `${(.15*vY).toFixed(2)}rem`,
                "--y0": `${(.15*qY).toFixed(2)}rem`,
                "--x": `${vY.toFixed(2)}rem`,
                "--y": `${qY.toFixed(2)}rem`,
                "--spin": `${Math.round(360*(Math.random()-.5))}deg`,
                "--size": `${yY.toFixed(2)}rem`,
                "--duration": `${Math.round(pY)}ms`,
                "--delay": `${Math.round(80*Math.random())}ms`
              }
            }))),
            sparks: Xb(xY, KY)
          };
          var YY, QY
        }), [null === FY || void 0 === FY ? void 0 : FY.id]);
      if (!BY.enabled) return null;
      const DY = BY.preview,
        GY = BY.arriving,
        AY = null !== GY && !GY.sameSword,
        LY = null !== DY && (0, fH.jsx)(BH.d, {
          itemName: DY.baseSword,
          amount: 0,
          enchantmentTier: DY.enchantmentTier
        });
      return (0, fH.jsx)(GH.c, {
        show: BY.open,
        close: qY.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, fH.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockForgePanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockForgeTitle",
          tabIndex: -1,
          ref: yY,
          onKeyDown: LH,
          children: [(0, fH.jsx)("div", {
            className: "SkyblockForgeEmbers",
            "aria-hidden": "true",
            children: dv.map(((YY, QY) => (0, fH.jsx)("span", {
              style: YY
            }, QY)))
          }), (0, fH.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, fH.jsxs)("div", {
              children: [(0, fH.jsx)("h2", {
                id: "skyblockForgeTitle",
                children: VY("skyblockGame:forgeTitle")
              }), (0, fH.jsx)("p", {
                children: VY("skyblockGame:forgeIntro")
              })]
            }), (0, fH.jsx)(AH.j, {
              onClick: qY.dismiss
            })]
          }), (0, fH.jsxs)("div", {
            className: "SkyblockForgeBody",
            children: [(0, fH.jsx)("div", {
              ref: pY,
              className: lH()("SkyblockForgeSlots", {
                Locked: null !== FY
              }),
              children: BY.slots.map((YY => (0, fH.jsxs)("div", {
                className: "SkyblockForgeSlot",
                children: [(0, fH.jsx)("h3", {
                  children: YY.label
                }), (0, fH.jsx)("div", {
                  className: "SkyblockForgeParts",
                  children: YY.parts.map((QY => (0, fH.jsx)("button", {
                    type: "button",
                    className: lH()("SkyblockForgePart", {
                      Selected: QY.selected,
                      Missing: QY.placeholder
                    }),
                    disabled: QY.placeholder,
                    title: QY.placeholder ? VY("skyblockGame:forgePickParts") : QY.itemName,
                    "aria-pressed": QY.selected,
                    onClick: () => {
                      qY.select(YY.kind, QY.material)
                    },
                    children: (0, fH.jsx)(BH.d, {
                      itemName: QY.itemName,
                      amount: QY.owned
                    })
                  }, QY.material)))
                })]
              }, YY.kind)))
            }), (0, fH.jsxs)("div", {
              className: lH()("SkyblockForgeAnvil", {
                Named: null === DY || void 0 === DY ? void 0 : DY.named
              }),
              style: {
                "--tier": null === DY ? "transparent" : fY.mb[DY.enchantmentTier]
              },
              children: [(0, fH.jsxs)("div", {
                className: lH()("SkyblockForgeAltar", {
                  Forging: null !== FY
                }),
                style: null === FY ? void 0 : wv,
                children: [(0, fH.jsxs)("div", {
                  className: lH()("SkyblockForgeMount", {
                    Arrive: null !== GY
                  }),
                  children: [null === DY && (0, fH.jsx)("div", {
                    className: "SkyblockForgeSword Unformed",
                    children: (0, fH.jsx)(BH.d, {
                      itemName: BY.unformedSword,
                      amount: 0
                    })
                  }), null !== DY && (0, fH.jsx)("div", {
                    className: "SkyblockForgeGlow"
                  }), null !== DY && null === FY && (0, fH.jsx)("div", {
                    ref: CY,
                    className: "SkyblockForgeFloat",
                    children: (0, fH.jsx)("div", {
                      className: "SkyblockForgeSword",
                      children: LY
                    })
                  }), null !== DY && (0, fH.jsx)("div", {
                    className: "SkyblockForgeAura",
                    "aria-hidden": "true",
                    children: ab.map(((YY, QY) => (0, fH.jsx)("span", {
                      className: lH()({
                        Rune: "" !== YY.rune
                      }),
                      style: YY.style,
                      children: YY.rune
                    }, QY)))
                  }), null !== FY && null !== eY && (0, fH.jsxs)(fH.Fragment, {
                    children: [(0, fH.jsx)("div", {
                      className: "SkyblockForgeFlash"
                    }), (0, fH.jsx)("div", {
                      className: "SkyblockForgeFlames",
                      children: eY.flames.map(((YY, QY) => (0, fH.jsx)("span", {
                        style: YY
                      }, QY)))
                    }), (0, fH.jsx)("div", {
                      className: "SkyblockForgeSettle",
                      style: oY.current,
                      children: (0, fH.jsx)("div", {
                        className: "SkyblockForgeSword",
                        children: LY
                      })
                    }), (0, fH.jsx)("div", {
                      className: "SkyblockForgeHitFlash"
                    }), (0, fH.jsx)("div", {
                      className: "SkyblockForgeShock"
                    }), (xY >= 4 || KY) && (0, fH.jsx)("div", {
                      className: "SkyblockForgeShock Echo"
                    }), (0, fH.jsx)("div", {
                      className: "SkyblockForgeSparks",
                      children: eY.sparks.map(((YY, QY) => (0, fH.jsx)("span", {
                        style: YY
                      }, QY)))
                    }), (0, fH.jsx)("div", {
                      className: "SkyblockForgeSwing"
                    })]
                  })]
                }), (0, fH.jsx)("p", {
                  className: lH()("SkyblockForgeStatus", null === (HY = BY.status) || void 0 === HY ? void 0 : HY.tone),
                  children: null === (vY = BY.status) || void 0 === vY ? void 0 : vY.text
                })]
              }), null === DY && (0, fH.jsx)("p", {
                className: lH()("SkyblockForgeName Waiting", {
                  ArriveText: AY
                }),
                children: VY(BY.anyParts ? "skyblockGame:forgePickToPreview" : "skyblockGame:forgePickParts")
              }), null !== DY && (0, fH.jsx)("h3", {
                ref: ZY,
                className: lH()("SkyblockForgeName", {
                  ArriveText: AY
                }),
                title: DY.name,
                children: DY.name
              }), (null === DY || void 0 === DY ? void 0 : DY.named) && (0, fH.jsx)("span", {
                className: "SkyblockForgeSecret",
                children: VY("skyblockGame:forgeSecret")
              }), (0, fH.jsxs)(AH.s, {
                className: "SkyblockForgeButton",
                disabled: !BY.canForge,
                title: null === DY ? void 0 : VY("skyblockGame:forgeCoalOwned", {
                  owned: String(BY.coalOwned)
                }),
                onClick: () => {
                  oY.current = function(YY) {
                    const QY = null === YY ? "none" : getComputedStyle(YY).transform,
                      bY = new DOMMatrixReadOnly("none" === QY ? void 0 : QY);
                    return {
                      "--settle-y": `${bY.f.toFixed(2)}px`,
                      "--settle-turn": `${(180*Math.atan2(bY.b,bY.a)/Math.PI).toFixed(2)}deg`
                    }
                  }(CY.current), Sb(), qY.forge(!(0, zQ.e)())
                },
                children: [VY("skyblockGame:forgeButton"), null !== DY && (0, fH.jsxs)("span", {
                  className: lH()("SkyblockForgeCost", {
                    Short: DY.coalShort
                  }),
                  children: [(0, fH.jsx)("span", {
                    className: "SkyblockForgeCoal",
                    children: (0, fH.jsx)(BH.d, {
                      itemName: Ob.c,
                      amount: 0
                    })
                  }), DY.coalCost]
                })]
              })]
            }), (0, fH.jsxs)("div", {
              className: lH()("SkyblockForgeDetails", {
                Named: null === DY || void 0 === DY ? void 0 : DY.named
              }),
              children: [(0, fH.jsx)("p", {
                className: lH()("SkyblockForgeLore", {
                  ArriveText: AY
                }),
                title: null === DY || void 0 === DY ? void 0 : DY.lore,
                children: null === DY || void 0 === DY ? void 0 : DY.lore
              }), (0, fH.jsxs)("dl", {
                className: lH()("SkyblockForgeStats", {
                  ArriveText: AY
                }),
                children: [null === DY && hv.map((YY => (0, fH.jsxs)("div", {
                  className: "SkyblockForgeStat Empty",
                  children: [(0, fH.jsx)("dt", {
                    children: VY(YY)
                  }), (0, fH.jsx)("dd", {
                    children: "\u2013"
                  })]
                }, YY))), null === DY || void 0 === DY ? void 0 : DY.stats.map((YY => (0, fH.jsxs)("div", {
                  className: lH()("SkyblockForgeStat", {
                    Better: YY.better
                  }),
                  children: [(0, fH.jsx)("dt", {
                    children: YY.label
                  }), (0, fH.jsx)("dd", {
                    children: YY.value
                  })]
                }, YY.label)))]
              }), (0, fH.jsx)("ul", {
                className: lH()("SkyblockForgeEffects", {
                  ArriveText: AY
                }),
                children: null === DY || void 0 === DY ? void 0 : DY.effects.map((YY => (0, fH.jsx)("li", {
                  children: YY
                }, YY)))
              })]
            })]
          })]
        })
      })
    }
    var iv = bY(66059);

    function uv(YY) {
      let {
        itemName: QY,
        amount: bY,
        owned: lY
      } = YY;
      return (0, fH.jsxs)("span", {
        className: lH()("SmugglerPackPrice", {
          Short: bY > lY
        }),
        children: [(0, fH.jsx)("span", {
          className: "SmugglerPackPriceIcon",
          children: (0, fH.jsx)(BH.d, {
            itemName: QY,
            amount: 0
          })
        }), (0, fH.jsx)("span", {
          children: (0, yH.g)(bY)
        })]
      })
    }

    function Ov(YY, QY) {
      return QY.justBought ? YY.justBought : QY.soldOut ? YY.soldOut : YY.buy
    }

    function Wv(YY) {
      let {
        keys: QY,
        deal: bY,
        pending: lY,
        boughtCount: HY,
        onBuy: vY
      } = YY;
      const {
        t: qY
      } = (0, pH.B)(), BY = function(YY) {
        return YY.prices.every((YY => {
          let {
            amount: QY,
            owned: bY
          } = YY;
          return QY <= bY
        }))
      }(bY);
      return (0, fH.jsxs)("div", {
        className: lH()("SmugglerPackPocket", {
          Bought: bY.justBought,
          Unaffordable: !BY,
          SoldOut: bY.soldOut && !bY.justBought
        }),
        children: [(0, fH.jsx)("span", {
          className: "SmugglerPackBuckle",
          "aria-hidden": "true"
        }), (0, fH.jsxs)("div", {
          className: "SmugglerPackGoods",
          children: [(0, fH.jsx)(BH.d, {
            itemName: bY.itemName,
            amount: 0,
            enchantmentTier: bY.enchantmentTier
          }), bY.amount > 1 && (0, fH.jsx)("span", {
            className: "SmugglerPackAmount",
            children: qY(QY.amount, {
              amount: bY.amount
            })
          })]
        }), (0, fH.jsx)("h3", {
          children: bY.displayName
        }), (0, fH.jsxs)("div", {
          className: "SmugglerPackDeal",
          children: [(0, fH.jsx)("div", {
            className: "SmugglerPackPrices",
            children: bY.prices.map((YY => (0, fH.jsx)(uv, {
              ...YY
            }, YY.itemName)))
          }), (0, fH.jsx)(AH.e, {
            className: "SmugglerPackBuy",
            disabled: bY.soldOut || !BY || lY,
            onClick: () => {
              vY(bY.slot)
            },
            children: qY(Ov(QY, bY))
          })]
        })]
      }, bY.justBought ? HY : 0)
    }

    function tv(YY) {
      let {
        keys: QY,
        open: bY,
        onDismiss: lY,
        wallet: HY,
        deals: vY,
        rotatesAtMs: qY,
        status: BY,
        pending: VY,
        boughtCount: yY,
        onBuy: pY,
        panelRef: ZY,
        onKeyDown: fY
      } = YY;
      const {
        t: CY
      } = (0, pH.B)(), oY = (0, iv.c)(QY, qY, bY);
      return (0, fH.jsx)(GH.c, {
        show: bY,
        close: lY,
        togglePointerLock: !1,
        ignorePressesAsShown: !0,
        className: "SmugglerPackOverlay",
        children: (0, fH.jsxs)("section", {
          className: "SmugglerPackPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "smugglerPackTitle",
          tabIndex: -1,
          ref: ZY,
          onKeyDown: fY,
          children: [(0, fH.jsx)("span", {
            className: "SmugglerPackStrap Left",
            "aria-hidden": "true"
          }), (0, fH.jsx)("span", {
            className: "SmugglerPackStrap Right",
            "aria-hidden": "true"
          }), (0, fH.jsxs)("header", {
            className: "SmugglerPackFlap",
            children: [(0, fH.jsxs)("div", {
              children: [(0, fH.jsx)("h2", {
                id: "smugglerPackTitle",
                children: CY(QY.title)
              }), (0, fH.jsx)("p", {
                children: CY(QY.intro)
              })]
            }), (0, fH.jsxs)("div", {
              className: "SmugglerPackFlapActions",
              children: [(0, fH.jsx)("div", {
                className: "SmugglerPackWallet",
                children: HY.map((YY => {
                  let {
                    itemName: QY,
                    amount: bY
                  } = YY;
                  return (0, fH.jsx)(uv, {
                    itemName: QY,
                    amount: bY,
                    owned: bY
                  }, QY)
                }))
              }), (0, fH.jsx)(AH.j, {
                onClick: lY
              })]
            })]
          }), (0, fH.jsx)("div", {
            className: "SmugglerPackPockets",
            children: vY.map((YY => (0, fH.jsx)(Wv, {
              keys: QY,
              deal: YY,
              pending: VY,
              boughtCount: yY,
              onBuy: pY
            }, YY.slot)))
          }), (0, fH.jsxs)("footer", {
            className: "SmugglerPackBedroll",
            children: [(0, fH.jsx)("span", {
              className: "SmugglerPackRotates",
              children: oY
            }), null !== BY && (0, fH.jsx)("span", {
              className: lH()("SmugglerPackStatus", BY.tone),
              children: BY.text
            })]
          })]
        })
      })
    }
    const Ev = "Doom Rivet",
      Uv = "Doom Crest",
      Nv = {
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

    function Iv(YY) {
      let {
        controller: QY
      } = YY;
      const bY = (0, ZH.f)(Ql, QY.getSnapshot()),
        lY = mH();
      return bY.enabled ? (0, fH.jsx)(tv, {
        keys: Nv,
        open: bY.open,
        onDismiss: QY.dismiss,
        wallet: [{
          itemName: Ev,
          amount: bY.rivetsOwned
        }, {
          itemName: Uv,
          amount: bY.crestsOwned
        }],
        deals: bY.deals.map((YY => ({
          ...YY,
          prices: [{
            itemName: Ev,
            amount: YY.rivets,
            owned: bY.rivetsOwned
          }, {
            itemName: Uv,
            amount: YY.crests,
            owned: bY.crestsOwned
          }].filter((YY => {
            let {
              amount: QY
            } = YY;
            return QY > 0
          }))
        }))),
        rotatesAtMs: bY.rotatesAtMs,
        status: bY.status,
        pending: bY.pending,
        boughtCount: bY.boughtCount,
        onBuy: QY.buy,
        panelRef: lY,
        onKeyDown: LH
      }) : null
    }

    function sv(YY) {
      let {
        phase: QY,
        className: bY
      } = YY;
      return (0, fH.jsx)("span", {
        className: lH()("SkyblockMoon", `Moon-${QY}`, bY),
        "aria-hidden": "true"
      })
    }

    function nv(YY) {
      let {
        controller: QY
      } = YY;
      const bY = (0, ZH.f)(Hl, QY.getSnapshot()),
        {
          t: lY
        } = (0, pH.B)();
      return bY.enabled ? (0, fH.jsx)(vH.g, {
        placement: "statBars",
        children: (0, fH.jsx)("button", {
          type: "button",
          tabIndex: -1,
          className: lH()("SkyblockPassageChip", bY.open && "Open"),
          "aria-label": lY("skyblockGame:passageChipLabel", {
            phase: bY.phaseName
          }),
          title: lY("skyblockGame:passageChipLabel", {
            phase: bY.phaseName
          }),
          onMouseDown: YY => {
            YY.preventDefault()
          },
          onClick: QY.toggle,
          children: (0, fH.jsx)(sv, {
            phase: bY.phase
          }, bY.phase)
        })
      }) : null
    }

    function Mv(YY) {
      let {
        fish: QY
      } = YY;
      return (0, fH.jsxs)("li", {
        className: "SkyblockPassageFish",
        children: [(0, fH.jsx)("span", {
          className: "SkyblockPassageFishIcon",
          children: (0, fH.jsx)(BH.d, {
            itemName: QY.itemName,
            amount: 0
          })
        }), (0, fH.jsxs)("span", {
          className: "SkyblockPassageFishText",
          children: [(0, fH.jsx)("span", {
            className: "SkyblockPassageFishName",
            children: QY.displayName
          }), (0, fH.jsx)("span", {
            className: "SkyblockPassageFishWhere",
            children: QY.where
          })]
        })]
      })
    }

    function av(YY) {
      let {
        controller: QY
      } = YY;
      const bY = (0, ZH.f)(Hl, QY.getSnapshot()),
        {
          t: lY
        } = (0, pH.B)(),
        HY = mH();
      return bY.enabled ? (0, fH.jsx)(GH.c, {
        show: bY.open,
        close: QY.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, fH.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockPassagePanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockPassageTitle",
          tabIndex: -1,
          ref: HY,
          onKeyDown: LH,
          children: [(0, fH.jsxs)("header", {
            className: "SkyblockPassageHeader",
            children: [(0, fH.jsx)(sv, {
              phase: bY.phase,
              className: "SkyblockPassageHeaderMoon"
            }), (0, fH.jsxs)("div", {
              children: [(0, fH.jsx)("h2", {
                id: "skyblockPassageTitle",
                children: lY("skyblockGame:passageTitle")
              }), (0, fH.jsx)("p", {
                className: "SkyblockPassagePhase",
                children: bY.phaseName
              })]
            }), (0, fH.jsx)(AH.j, {
              padIgnore: !0,
              onClick: QY.dismiss
            })]
          }), (0, fH.jsx)("p", {
            className: "SkyblockPassageIntro",
            children: lY("skyblockGame:passageIntro")
          }), (0, fH.jsxs)("div", {
            className: "SkyblockPassageBody",
            children: [(0, fH.jsxs)("section", {
              className: "SkyblockPassageColumn",
              children: [(0, fH.jsx)("h3", {
                children: lY("skyblockGame:passageVisiting")
              }), (0, fH.jsx)("ul", {
                className: "SkyblockPassageList",
                children: bY.visitors.map((YY => (0, fH.jsx)(Mv, {
                  fish: YY
                }, YY.itemName)))
              })]
            }), (0, fH.jsxs)("section", {
              className: "SkyblockPassageColumn",
              children: [null !== bY.resting && (0, fH.jsxs)(fH.Fragment, {
                children: [(0, fH.jsx)("h3", {
                  children: lY("skyblockGame:passageResting")
                }), (0, fH.jsx)("ul", {
                  className: "SkyblockPassageList Resting",
                  children: (0, fH.jsx)(Mv, {
                    fish: bY.resting
                  })
                })]
              }), (0, fH.jsxs)("p", {
                className: "SkyblockPassageNext",
                children: [(0, fH.jsx)(sv, {
                  phase: bY.nextPhase
                }), (0, fH.jsx)("span", {
                  children: bY.next
                })]
              })]
            })]
          })]
        })
      }) : null
    }

    function Xv() {
      return (0, fH.jsx)("span", {
        className: "SkyblockLampLightSparkle",
        "aria-hidden": "true",
        children: [0, 1, 2, 3, 4, 5].map((YY => (0, fH.jsx)("i", {
          style: {
            "--sparkle-index": YY
          }
        }, YY)))
      })
    }

    function Tv(YY) {
      var QY;
      let {
        charm: bY,
        view: lY,
        controller: HY
      } = YY;
      const {
        t: vY
      } = (0, pH.B)(), qY = lY.shop, BY = (null === (QY = lY.sparkle) || void 0 === QY ? void 0 : QY.id) === bY.id;
      return (0, fH.jsxs)("li", {
        className: lH()("SkyblockLampLightCharm", bY.owned && "Owned", bY.socketed && "Socketed"),
        children: [BY && (0, fH.jsx)(Xv, {}, lY.sparkle.count), (0, fH.jsx)("h4", {
          children: bY.name
        }), (0, fH.jsx)("p", {
          className: "SkyblockLampLightEffect",
          children: bY.effect
        }), (0, fH.jsx)("ul", {
          className: "SkyblockLampLightOdds",
          children: bY.lines.map((YY => (0, fH.jsxs)("li", {
            className: lH()("SkyblockLampLightOddsLine", "better" === YY.tone ? "Better" : "worse" === YY.tone ? "Worse" : "Same"),
            children: [(0, fH.jsx)("span", {
              className: "Before",
              children: YY.before
            }), (0, fH.jsx)("span", {
              className: "Arrow",
              children: "\u2192"
            }), (0, fH.jsx)("span", {
              className: "After",
              children: YY.after
            })]
          }, YY.label)))
        }), (0, fH.jsx)("div", {
          className: "SkyblockLampLightCharmAction",
          children: bY.owned ? bY.socketed ? (0, fH.jsxs)(fH.Fragment, {
            children: [(0, fH.jsx)("span", {
              className: "SkyblockLampLightBadge",
              children: vY("skyblockGame:lampLightSocketed")
            }), (0, fH.jsx)(AH.Y, {
              disabled: !lY.canCommand,
              ariaLabel: vY("skyblockGame:lampLightRemoveLabel", {
                charm: bY.name
              }),
              onClick: () => {
                HY.socket(null)
              },
              children: vY("skyblockGame:lampLightRemove")
            })]
          }) : (0, fH.jsx)(AH.e, {
            disabled: !lY.canCommand || !qY.heldRod,
            ariaLabel: vY("skyblockGame:lampLightSocketLabel", {
              charm: bY.name
            }),
            onClick: () => {
              HY.socket(bY.id)
            },
            children: vY("skyblockGame:lampLightSocket")
          }) : (0, fH.jsx)(AH.e, {
            disabled: !lY.canCommand || !bY.affordable,
            ariaLabel: vY("skyblockGame:lampLightBuyLabel", {
              item: bY.name,
              cost: bY.cost
            }),
            onClick: () => {
              HY.buy(bY.id)
            },
            children: bY.cost
          })
        })]
      })
    }

    function Rv(YY) {
      var QY;
      let {
        tint: bY,
        view: lY,
        controller: HY
      } = YY;
      const {
        t: vY
      } = (0, pH.B)();
      return (0, fH.jsxs)("li", {
        className: lH()("SkyblockLampLightTint", bY.wearing && "Wearing"),
        style: {
          "--tint-colour": bY.colour
        },
        children: [(null === (QY = lY.sparkle) || void 0 === QY ? void 0 : QY.id) === bY.id && (0, fH.jsx)(Xv, {}, lY.sparkle.count), (0, fH.jsx)("span", {
          className: "SkyblockLampLightSwatch",
          "aria-hidden": "true"
        }), (0, fH.jsx)("span", {
          className: "SkyblockLampLightTintName",
          children: bY.name
        }), bY.wearing ? (0, fH.jsx)("span", {
          className: "SkyblockLampLightBadge",
          children: vY("skyblockGame:lampLightWearing")
        }) : (0, fH.jsx)(AH.e, {
          disabled: !lY.canCommand || !bY.owned && !bY.affordable,
          ariaLabel: bY.owned ? vY("skyblockGame:lampLightWearLabel", {
            tint: bY.name
          }) : vY("skyblockGame:lampLightBuyLabel", {
            item: bY.name,
            cost: bY.cost
          }),
          onClick: () => {
            bY.owned ? HY.wearTint(bY.id) : HY.buy(bY.id)
          },
          children: bY.owned ? vY("skyblockGame:lampLightWear") : bY.cost
        })]
      })
    }

    function Sv(YY) {
      let {
        controller: QY
      } = YY;
      const bY = (0, ZH.f)(Kl, QY.getSnapshot()),
        {
          t: lY
        } = (0, pH.B)(),
        HY = bY.shop;
      return (0, fH.jsxs)("div", {
        className: "SkyblockLampLightTab",
        children: [(0, fH.jsxs)("div", {
          className: "SkyblockLampLightTop",
          children: [(0, fH.jsx)("span", {
            className: "SkyblockLampLightBalance",
            children: bY.balance
          }), (0, fH.jsxs)("button", {
            type: "button",
            role: "switch",
            "aria-checked": bY.releasing,
            className: lH()("SkyblockLampLightSwitch", bY.releasing && "On"),
            disabled: bY.releasing ? "ready" !== bY.status : !bY.canCommand,
            onClick: () => {
              QY.setRelease(!bY.releasing)
            },
            children: [(0, fH.jsx)("span", {
              className: "SkyblockLampLightSwitchTrack",
              "aria-hidden": "true",
              children: (0, fH.jsx)("span", {
                className: "SkyblockLampLightSwitchKnob"
              })
            }), lY("skyblockGame:lampLightRelease")]
          }), (0, fH.jsx)("span", {
            className: "SkyblockLampLightHint",
            children: lY("skyblockGame:lampLightReleaseHint")
          })]
        }), null !== bY.notice && (0, fH.jsx)("p", {
          className: "SkyblockLampLightNotice",
          role: "status",
          children: bY.notice
        }), null !== HY && (0, fH.jsxs)(fH.Fragment, {
          children: [(0, fH.jsxs)("div", {
            className: "SkyblockLampLightSectionHead",
            children: [(0, fH.jsx)("h3", {
              children: lY("skyblockGame:lampLightCharms")
            }), (0, fH.jsx)("span", {
              className: "SkyblockLampLightOddsFor",
              children: HY.oddsFor
            }), (0, fH.jsx)("div", {
              className: "SkyblockLampLightSituations",
              role: "group",
              children: ["open", "bloom"].map((YY => (0, fH.jsx)("button", {
                type: "button",
                "aria-pressed": bY.situation === YY,
                className: lH()("SkyblockLampLightSituation", bY.situation === YY && "Selected"),
                onClick: () => {
                  QY.setSituation(YY)
                },
                children: lY("open" === YY ? "skyblockGame:lampLightOpenWater" : "skyblockGame:lampLightInBloom")
              }, YY)))
            })]
          }), !HY.heldRod && (0, fH.jsx)("p", {
            className: "SkyblockLampLightHoldRod",
            children: lY("skyblockGame:lampLightHoldRod")
          }), (0, fH.jsx)("ul", {
            className: "SkyblockLampLightCharms",
            children: HY.charms.map((YY => (0, fH.jsx)(Tv, {
              charm: YY,
              view: bY,
              controller: QY
            }, YY.id)))
          }), (0, fH.jsx)("div", {
            className: "SkyblockLampLightSectionHead",
            children: (0, fH.jsx)("h3", {
              children: lY("skyblockGame:lampLightTints")
            })
          }), (0, fH.jsxs)("ul", {
            className: "SkyblockLampLightTints",
            children: [(0, fH.jsxs)("li", {
              className: lH()("SkyblockLampLightTint", "Islands", HY.wearingIslandColours && "Wearing"),
              children: [(0, fH.jsx)("span", {
                className: "SkyblockLampLightSwatch",
                "aria-hidden": "true"
              }), (0, fH.jsx)("span", {
                className: "SkyblockLampLightTintName",
                children: lY("skyblockGame:lampLightIslandColours")
              }), HY.wearingIslandColours ? (0, fH.jsx)("span", {
                className: "SkyblockLampLightBadge",
                children: lY("skyblockGame:lampLightWearing")
              }) : (0, fH.jsx)(AH.e, {
                disabled: !bY.canCommand,
                ariaLabel: lY("skyblockGame:lampLightWearLabel", {
                  tint: lY("skyblockGame:lampLightIslandColours")
                }),
                onClick: () => {
                  QY.wearTint(null)
                },
                children: lY("skyblockGame:lampLightWear")
              })]
            }), HY.tints.map((YY => (0, fH.jsx)(Rv, {
              tint: YY,
              view: bY,
              controller: QY
            }, YY.id)))]
          })]
        })]
      })
    }

    function Jv(YY) {
      let {
        controller: QY
      } = YY;
      const bY = (0, ZH.f)(Kl, QY.getSnapshot()),
        {
          t: lY
        } = (0, pH.B)();
      return bY.releasing ? (0, fH.jsx)(vH.g, {
        children: (0, fH.jsxs)("button", {
          type: "button",
          className: "SkyblockLampLightPill",
          onClick: () => {
            QY.setRelease(!1)
          },
          children: [(0, fH.jsx)("span", {
            className: "SkyblockLampLightPillOrb",
            "aria-hidden": "true"
          }), (0, fH.jsxs)("span", {
            className: "SkyblockLampLightPillText SmallTextBold",
            children: [lY("skyblockGame:lampLightReleasing"), " \xb7 ", bY.balance]
          }), (0, fH.jsx)("span", {
            className: "SkyblockLampLightPillStop SmallTextBold",
            children: lY("skyblockGame:lampLightKeepCatches")
          }), null !== bY.gained && (0, fH.jsx)("span", {
            className: "SkyblockLampLightPillGain SmallTextBold",
            "aria-hidden": "true",
            children: bY.gained.text
          }, bY.gained.count)]
        })
      }) : null
    }

    function kv(YY) {
      let {
        island: QY,
        view: bY,
        aim: lY
      } = YY;
      const {
        t: HY
      } = (0, pH.B)(), vY = QY.featuredFish;
      return (0, fH.jsxs)("li", {
        className: lH()("SkyblockKeepersChairIsland", `Island-${QY.id}`, QY.favoured && "Aimed", !QY.relit && "Dark"),
        children: [(0, fH.jsx)("h3", {
          children: QY.name
        }), QY.relit && null !== vY ? (0, fH.jsxs)("div", {
          className: "SkyblockKeepersChairNotice",
          children: [(0, fH.jsx)("span", {
            className: "SkyblockKeepersChairNoticeLabel",
            children: HY("skyblockGame:keepersChairTideNotice")
          }), (0, fH.jsx)("span", {
            className: "SkyblockKeepersChairFish",
            children: (0, fH.jsx)(BH.d, {
              itemName: vY.itemName,
              amount: 0
            })
          }), (0, fH.jsx)("span", {
            className: "SkyblockKeepersChairFishName",
            children: vY.displayName
          })]
        }) : (0, fH.jsx)("div", {
          className: "SkyblockKeepersChairNotice",
          children: (0, fH.jsx)("span", {
            className: "SkyblockKeepersChairDarkLens",
            children: HY("skyblockGame:keepersChairDark")
          })
        }), QY.relit && (QY.favoured ? (0, fH.jsx)("span", {
          className: "SkyblockKeepersChairAimedBadge",
          children: HY("skyblockGame:keepersChairAimed")
        }) : (0, fH.jsx)(AH.e, {
          className: "SkyblockKeepersChairAim",
          disabled: !bY.canAim,
          ariaLabel: HY("skyblockGame:keepersChairAimLabel", {
            island: QY.name
          }),
          onClick: () => {
            lY(QY.id)
          },
          children: HY("skyblockGame:keepersChairAim")
        }))]
      }, QY.favoured ? bY.aimedCount : 0)
    }

    function Yq(YY) {
      let {
        controller: QY,
        lampLight: bY
      } = YY;
      const lY = (0, ZH.f)(yl, QY.getSnapshot()),
        HY = (0, ZH.f)(Kl, bY.getSnapshot()),
        [vY, qY] = (0, PY.useState)("lamp"),
        {
          t: BY
        } = (0, pH.B)(),
        VY = mH();
      if (!lY.enabled) return null;
      const yY = "light" === vY && HY.enabled;
      return (0, fH.jsx)(GH.c, {
        show: lY.open,
        close: QY.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, fH.jsxs)("section", {
          className: lH()("SkyblockSkillsPanel", "SkyblockKeepersChairPanel", yY && "OnLampLight"),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockKeepersChairTitle",
          tabIndex: -1,
          ref: VY,
          onKeyDown: LH,
          children: [(0, fH.jsxs)("header", {
            className: "SkyblockKeepersChairHeader",
            children: [(0, fH.jsxs)("div", {
              children: [(0, fH.jsx)("h2", {
                id: "skyblockKeepersChairTitle",
                children: BY("skyblockGame:keepersChairTitle")
              }), (0, fH.jsx)("p", {
                children: BY(yY ? "skyblockGame:keeperWickLampLightWelcome" : "skyblockGame:keeperWickKeepersChairWelcome")
              })]
            }), (0, fH.jsx)(AH.j, {
              padIgnore: !0,
              ariaLabel: BY("skyblockGame:keepersChairClose"),
              onClick: QY.dismiss
            })]
          }), HY.enabled && (0, fH.jsx)("div", {
            className: "SkyblockKeepersChairTabs",
            role: "tablist",
            "data-pad-tabs": "1",
            children: ["lamp", "light"].map((YY => (0, fH.jsxs)("button", {
              type: "button",
              role: "tab",
              "aria-selected": "light" === YY === yY,
              "data-pad-tab": !0,
              "data-pad-selected": "light" === YY === yY ? "true" : void 0,
              className: lH()("SkyblockKeepersChairTab", "light" === YY === yY && "Selected"),
              onClick: () => {
                qY(YY)
              },
              children: [BY("lamp" === YY ? "skyblockGame:lampLightChairTab" : "skyblockGame:lampLightTab"), "light" === YY && (0, fH.jsx)("span", {
                className: "SkyblockKeepersChairTabBalance",
                children: HY.balance
              })]
            }, YY)))
          }), yY ? (0, fH.jsx)(Sv, {
            controller: bY
          }) : (0, fH.jsx)(Qq, {
            view: lY,
            controller: QY
          })]
        })
      })
    }

    function Qq(YY) {
      let {
        view: QY,
        controller: bY
      } = YY;
      const {
        t: lY
      } = (0, pH.B)();
      return (0, fH.jsxs)(fH.Fragment, {
        children: [(0, fH.jsx)("ul", {
          className: "SkyblockKeepersChairIslands",
          children: QY.islands.map((YY => (0, fH.jsx)(kv, {
            island: YY,
            view: QY,
            aim: bY.aim
          }, YY.id)))
        }), null !== QY.almanac && (0, fH.jsxs)("div", {
          className: "SkyblockKeepersChairAlmanac",
          children: [(0, fH.jsx)("span", {
            className: "SkyblockKeepersChairAlmanacLabel",
            children: lY("skyblockGame:passageTitle")
          }), (0, fH.jsxs)("span", {
            className: "SkyblockKeepersChairAlmanacWeek",
            children: [(0, fH.jsx)(sv, {
              phase: QY.almanac.phase
            }), QY.almanac.phaseName]
          }), (0, fH.jsxs)("span", {
            className: "SkyblockKeepersChairAlmanacWeek Next",
            children: [(0, fH.jsx)(sv, {
              phase: QY.almanac.nextPhase
            }), QY.almanac.next]
          })]
        }), (0, fH.jsxs)("footer", {
          className: "SkyblockKeepersChairFooter",
          children: [(0, fH.jsx)("span", {
            className: "SkyblockKeepersChairFavour",
            children: lY("skyblockGame:keepersChairFavour")
          }), QY.aimed && (0, fH.jsx)(AH.Y, {
            className: "SkyblockKeepersChairRest",
            disabled: !QY.canAim,
            onClick: () => {
              bY.aim(null)
            },
            children: lY("skyblockGame:keepersChairRest")
          })]
        }), null !== QY.status && (0, fH.jsx)("p", {
          className: lH()("SkyblockKeepersChairStatus", "refused" === QY.status.tone ? "Refused" : "Shines"),
          role: "status",
          children: QY.status.text
        })]
      })
    }

    function bq(YY) {
      let {
        controller: QY
      } = YY;
      const {
        t: bY
      } = (0, pH.B)(), lY = (0, ZH.f)(Zl, QY.getSnapshot());
      if (!lY.enabled) return null;
      const HY = lY.freshCount > 0 ? bY("skyblockGame:reachLogOpenNews", {
        count: lY.freshCount
      }) : bY("skyblockGame:reachLogOpen");
      return (0, fH.jsx)(vH.g, {
        placement: "statBars",
        children: (0, fH.jsxs)("button", {
          type: "button",
          className: lH()("SkyblockReachLogButton", lY.freshCount > 0 && "HasNews", lY.pending && "Pending"),
          "aria-label": HY,
          title: HY,
          onClick: QY.ask,
          children: [lY.news && (0, fH.jsx)("span", {
            className: "SkyblockReachLogPulse",
            "aria-hidden": "true"
          }, `pulse:${lY.newsToken}`), (0, fH.jsx)("span", {
            className: lH()("SkyblockReachLogIcon", lY.news && "Jump"),
            "aria-hidden": "true",
            children: (0, fH.jsx)(BH.d, {
              itemName: Cl,
              amount: 0
            })
          }, `icon:${lY.newsToken}`), lY.freshCount > 0 && (0, fH.jsx)("span", {
            className: "SkyblockReachLogBadge",
            children: lY.freshCount
          })]
        })
      })
    }

    function lq(YY) {
      let {
        gift: QY
      } = YY;
      return (0, fH.jsx)("li", {
        className: lH()("SkyblockRegularsGift", QY.given && "Given"),
        children: QY.text
      })
    }

    function Hq(YY) {
      let {
        regular: QY
      } = YY;
      const {
        t: bY
      } = (0, pH.B)();
      return (0, fH.jsxs)("li", {
        className: lH()("SkyblockRegularsCard", QY.tagged ? "Tagged" : "Untagged", QY.resting && "Resting"),
        children: [(0, fH.jsxs)("div", {
          className: "SkyblockRegularsCardTop",
          children: [(0, fH.jsx)("span", {
            className: "SkyblockRegularsIcon",
            title: QY.fishName,
            children: (0, fH.jsx)(BH.d, {
              itemName: QY.itemName,
              amount: 0
            })
          }), (0, fH.jsxs)("div", {
            className: "SkyblockRegularsNames",
            children: [(0, fH.jsx)("h3", {
              children: QY.name
            }), (0, fH.jsx)("span", {
              className: "SkyblockRegularsFish",
              children: QY.fishName
            })]
          })]
        }), (0, fH.jsx)("p", {
          className: "SkyblockRegularsLine",
          children: QY.line
        }), (0, fH.jsxs)("p", {
          className: "SkyblockRegularsStats",
          children: [(0, fH.jsx)("span", {
            className: "SkyblockRegularsSize",
            children: QY.size
          }), QY.tagged && (0, fH.jsx)("span", {
            className: "SkyblockRegularsMeetings",
            children: QY.resting ? bY("skyblockGame:regularsResting") : QY.meetings
          })]
        }), (0, fH.jsx)("p", {
          className: "SkyblockRegularsChance",
          children: QY.chance
        }), (0, fH.jsx)("ul", {
          className: "SkyblockRegularsGifts",
          children: QY.gifts.map((YY => (0, fH.jsx)(lq, {
            gift: YY
          }, YY.text)))
        }), QY.history.length > 0 && (0, fH.jsx)("ul", {
          className: "SkyblockRegularsHistory",
          children: QY.history.map(((YY, QY) => (0, fH.jsx)("li", {
            children: YY
          }, QY)))
        })]
      })
    }

    function vq(YY) {
      let {
        controller: QY,
        island: bY
      } = YY;
      const {
        t: lY
      } = (0, pH.B)(), HY = (0, ZH.f)(Ol, QY.getSnapshot()), vY = HY.islands.find((YY => YY.id === bY));
      if (!HY.enabled || void 0 === vY) return null;
      const qY = lY("skyblockGame:regularsOpen");
      return (0, fH.jsxs)("button", {
        type: "button",
        className: "SkyblockRegularsStrip",
        "aria-label": qY,
        title: qY,
        onClick: () => {
          QY.openIsland(bY)
        },
        children: [(0, fH.jsx)("span", {
          className: "SkyblockRegularsStripTitle",
          children: lY("skyblockGame:regularsTitle")
        }), vY.regulars.map((YY => (0, fH.jsx)("span", {
          className: lH()("SkyblockRegularsStripIcon", YY.tagged && "Tagged"),
          title: YY.name,
          children: (0, fH.jsx)(BH.d, {
            itemName: YY.itemName,
            amount: 0
          })
        }, YY.id)))]
      })
    }

    function qq(YY) {
      var QY;
      let {
        controller: bY
      } = YY;
      const lY = (0, ZH.f)(Ol, bY.getSnapshot()),
        {
          t: HY
        } = (0, pH.B)(),
        vY = mH();
      if (!lY.enabled) return null;
      const qY = null !== (QY = lY.islands.find((YY => YY.id === lY.selected))) && void 0 !== QY ? QY : null;
      return (0, fH.jsx)(GH.c, {
        show: lY.open,
        close: bY.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, fH.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockReachLogPanel SkyblockRegularsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockRegularsTitle",
          tabIndex: -1,
          ref: vY,
          onKeyDown: LH,
          children: [(0, fH.jsxs)("header", {
            className: "SkyblockReachLogHeader",
            children: [(0, fH.jsxs)("div", {
              children: [(0, fH.jsx)("h2", {
                id: "skyblockRegularsTitle",
                children: HY("skyblockGame:regularsTitle")
              }), (0, fH.jsx)("p", {
                children: HY("skyblockGame:pimRegularsLedgerWelcome")
              })]
            }), (0, fH.jsx)(AH.j, {
              padIgnore: !0,
              onClick: bY.dismiss
            })]
          }), (0, fH.jsx)("nav", {
            className: "SkyblockReachLogTabs",
            role: "tablist",
            "data-pad-tabs": "1",
            children: lY.islands.map((YY => {
              const QY = YY.id === lY.selected;
              return (0, fH.jsx)("button", {
                type: "button",
                role: "tab",
                "aria-selected": QY,
                "data-pad-tab": !0,
                "data-pad-selected": QY ? "true" : void 0,
                className: lH()("SkyblockReachLogTab", `Island-${YY.id}`, QY && "Selected", YY.charm.given && "GoldPage"),
                onClick: () => {
                  bY.selectIsland(YY.id)
                },
                children: (0, fH.jsx)("span", {
                  className: "SkyblockReachLogTabName",
                  children: YY.name
                })
              }, YY.id)
            }))
          }), (0, fH.jsxs)("div", {
            className: lH()("SkyblockRegularsPage", null !== qY && `Island-${qY.id}`),
            role: "tabpanel",
            children: [(0, fH.jsx)("p", {
              className: "SkyblockRegularsHow",
              children: HY("skyblockGame:regularsHow")
            }), null !== qY && (0, fH.jsx)("ul", {
              className: "SkyblockRegularsGrid",
              children: qY.regulars.map((YY => (0, fH.jsx)(Hq, {
                regular: YY
              }, YY.id)))
            })]
          }), null !== qY && (0, fH.jsx)("footer", {
            className: "SkyblockRegularsFooter",
            children: (0, fH.jsx)("span", {
              className: lH()("SkyblockRegularsCharm", qY.charm.given && "Given"),
              children: qY.charm.text
            })
          })]
        })
      })
    }
    const Bq = [{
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
      Vq = Array.from({
        length: 6
      }, ((YY, QY) => ({
        "--x": `${(88*(.618034*QY%1)).toFixed(1)}%`,
        "--y": `${(10+37*QY%70).toFixed(1)}%`,
        "--size": 7 + QY % 3 * 3 + "rem",
        "--drift-x": 3 * (QY % 3 - 1) + "rem",
        "--drift-y": 2 * (QY % 2 === 0 ? -1 : 1) + "rem",
        "--duration": 14 + QY % 4 * 3 + "s",
        "--delay": 2.5 * -QY + "s"
      }))),
      yq = Array.from({
        length: 14
      }, ((YY, QY) => ({
        "--left": `${(3+94*((.618034*QY+.3)%1)).toFixed(1)}%`,
        "--size": 4 + QY % 4 * 2 + "px",
        "--sway": QY % 3 * 3 + 3 + "px",
        "--duration": `${(8+7*QY%6*1.1).toFixed(1)}s`,
        "--delay": `${(-1.73*QY%12).toFixed(2)}s`
      }))),
      pq = (0, PY.memo)((function(YY) {
        let {
          island: QY
        } = YY;
        return (0, fH.jsxs)("div", {
          className: lH()("SkyblockReachLogDepths", null !== QY && `Island-${QY}`),
          "aria-hidden": "true",
          children: [Bq.map(((YY, QY) => (0, fH.jsx)("span", {
            className: "SkyblockReachLogShaft",
            style: YY
          }, `shaft${QY}`))), Vq.map(((YY, QY) => (0, fH.jsx)("span", {
            className: lH()("SkyblockReachLogMote", QY % 2 === 1 && "Violet"),
            style: YY
          }, `mote${QY}`))), yq.map(((YY, QY) => (0, fH.jsx)("span", {
            className: "SkyblockReachLogBubble",
            style: YY
          }, `bubble${QY}`)))]
        })
      })),
      Zq = 100;

    function fq(YY) {
      let {
        view: QY
      } = YY;
      const {
        t: bY
      } = (0, pH.B)();
      if (null === QY || 0 === QY.total) return null;
      const lY = Zq * QY.aspect,
        HY = bY("skyblockGame:hiddenWatersCount", {
          found: QY.found,
          total: QY.total
        });
      return (0, fH.jsxs)("div", {
        className: "SkyblockHiddenWatersStrip",
        title: `${bY("skyblockGame:hiddenWatersTitle")}: ${HY}`,
        children: [(0, fH.jsxs)("svg", {
          className: "SkyblockHiddenWatersOutline",
          viewBox: `0 0 100 ${lY}`,
          "aria-hidden": "true",
          children: [QY.islands.map(((YY, QY) => (0, fH.jsx)("ellipse", {
            className: "SkyblockHiddenWatersIsland",
            cx: (YY.left + YY.width / 2) * Zq,
            cy: (YY.top + YY.height / 2) * lY,
            rx: YY.width / 2 * Zq,
            ry: YY.height / 2 * lY
          }, QY))), QY.pins.map(((YY, QY) => (0, fH.jsx)("circle", {
            className: "SkyblockHiddenWatersPin",
            cx: YY.left * Zq,
            cy: YY.top * lY,
            r: 13
          }, QY)))]
        }), (0, fH.jsxs)("span", {
          className: "SkyblockHiddenWatersText",
          children: [(0, fH.jsx)("span", {
            className: "SkyblockHiddenWatersTitle",
            children: bY("skyblockGame:hiddenWatersTitle")
          }), (0, fH.jsx)("span", {
            className: QY.found === QY.total ? "SkyblockHiddenWatersCount AllFound" : "SkyblockHiddenWatersCount",
            children: HY
          })]
        })]
      })
    }

    function Cq(YY) {
      let {
        view: QY,
        island: bY
      } = YY;
      const {
        t: lY
      } = (0, pH.B)(), HY = null === QY || void 0 === QY ? void 0 : QY.glimpses.get(bY);
      return void 0 === HY || 0 === HY.length ? null : (0, fH.jsxs)("div", {
        className: "SkyblockHiddenWatersGlimpses",
        children: [(0, fH.jsx)("span", {
          className: "SkyblockHiddenWatersGlimpsesTitle",
          children: lY("skyblockGame:hiddenWatersGlimpsed")
        }), (0, fH.jsx)("span", {
          className: "SkyblockHiddenWatersGlimpsesRow",
          children: HY.map((YY => (0, fH.jsx)("span", {
            className: "SkyblockHiddenWatersSilhouette",
            "aria-hidden": "true",
            children: (0, fH.jsx)(BH.d, {
              itemName: YY,
              amount: 0
            })
          }, YY)))
        })]
      })
    }
    const oq = ["Bronze", "Silver", "Gold"],
      Fq = [{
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
      xq = Fq.slice(0, 2);

    function Kq(YY) {
      return YY ? Fq : xq
    }

    function eq(YY) {
      let {
        fish: QY,
        letGoShown: bY
      } = YY;
      const {
        t: lY
      } = (0, pH.B)();
      return (0, fH.jsxs)("span", {
        className: "SkyblockReachLogMarks",
        children: [oq.map(((YY, bY) => {
          const HY = bY < QY.marks;
          return (0, fH.jsx)("span", {
            className: lH()("SkyblockReachLogPip", YY, HY && "Earned", HY && QY.fresh && bY === QY.marks - 1 && "Newest"),
            title: lY(fl[bY])
          }, YY)
        })), (0, fH.jsx)("span", {
          className: "SkyblockReachLogDivider"
        }), Kq(bY).map(((YY, bY) => (0, fH.jsx)("span", {
          className: lH()("SkyblockReachLogRibbon", YY.className, !0 === QY.ribbons[bY] && "Earned"),
          title: lY(YY.titleKey)
        }, YY.className)))]
      })
    }

    function Dq(YY) {
      let {
        letGoShown: QY,
        haloShown: bY
      } = YY;
      const {
        t: lY
      } = (0, pH.B)();
      return (0, fH.jsxs)("span", {
        className: "SkyblockReachLogLegend",
        children: [(0, fH.jsxs)("span", {
          className: "SkyblockReachLogLegendItem",
          title: lY("skyblockGame:reachLogMarks"),
          children: [(0, fH.jsx)("span", {
            className: "SkyblockReachLogPip Gold Earned"
          }), lY("skyblockGame:reachLogLegendMarks")]
        }), Kq(QY).map((YY => (0, fH.jsxs)("span", {
          className: "SkyblockReachLogLegendItem",
          title: lY(YY.titleKey),
          children: [(0, fH.jsx)("span", {
            className: lH()("SkyblockReachLogRibbon", YY.className, "Earned")
          }), lY(YY.legendKey)]
        }, YY.className))), (0, fH.jsxs)("span", {
          className: "SkyblockReachLogLegendItem",
          title: lY("skyblockGame:reachLogGlimmerTitle"),
          children: [(0, fH.jsx)("span", {
            className: "SkyblockReachLogGlimmer"
          }), lY("skyblockGame:reachLogLegendGlimmer")]
        }), bY && (0, fH.jsxs)("span", {
          className: "SkyblockReachLogLegendItem",
          title: lY("skyblockGame:reachLogHaloTitle"),
          children: [(0, fH.jsx)("span", {
            className: "SkyblockReachLogHalo"
          }), lY("skyblockGame:reachLogLegendHalo")]
        })]
      })
    }

    function Gq(YY) {
      let {
        returner: QY
      } = YY;
      return (0, fH.jsxs)("div", {
        className: lH()("SkyblockReachLogReturner", QY.back && "Back"),
        children: [(0, fH.jsx)("span", {
          className: "SkyblockReachLogReturnerIcon",
          "aria-hidden": "true",
          children: (0, fH.jsx)(BH.d, {
            itemName: QY.itemName,
            amount: 0
          })
        }), (0, fH.jsx)("span", {
          className: "SkyblockReachLogReturnerLine",
          children: QY.line
        })]
      })
    }

    function Aq(YY) {
      let {
        fish: QY,
        letGoShown: bY
      } = YY;
      const {
        t: lY
      } = (0, pH.B)();
      return (0, fH.jsxs)("li", {
        className: lH()("SkyblockReachLogCard", QY.caught ? "Caught" : "Unknown", QY.marks >= 3 && "GoldCard", QY.fresh && "Fresh", QY.visitor && "Visitor"),
        children: [QY.visitor && (0, fH.jsx)("span", {
          className: "SkyblockReachLogVisitorTag",
          children: lY("skyblockGame:reachLogVisitor")
        }), QY.fresh && Array.from({
          length: 4
        }, ((YY, QY) => (0, fH.jsx)("span", {
          className: "SkyblockReachLogSparkle"
        }, QY))), (0, fH.jsxs)("span", {
          className: "SkyblockReachLogFishIcon",
          "aria-hidden": "true",
          children: [QY.halo && (0, fH.jsx)("span", {
            className: "SkyblockReachLogHalo",
            title: lY("skyblockGame:reachLogHaloTitle")
          }), (0, fH.jsx)(BH.d, {
            itemName: QY.itemName,
            amount: 0
          }), QY.glimmer && (0, fH.jsx)("span", {
            className: "SkyblockReachLogGlimmer",
            title: lY("skyblockGame:reachLogGlimmerTitle")
          })]
        }), (0, fH.jsx)("span", {
          className: "SkyblockReachLogFishName",
          children: QY.name
        }), (0, fH.jsx)("span", {
          className: "SkyblockReachLogFishChance",
          children: QY.chance
        }), (0, fH.jsx)("span", {
          className: "SkyblockReachLogFishBest",
          children: QY.best
        }), (0, fH.jsx)(eq, {
          fish: QY,
          letGoShown: bY
        })]
      })
    }

    function Lq(YY) {
      let {
        page: QY,
        letGoShown: bY,
        hiddenWaters: lY
      } = YY;
      const {
        t: HY
      } = (0, pH.B)();
      return QY.awake ? (0, fH.jsx)("ul", {
        className: "SkyblockReachLogGrid",
        children: QY.fish.map((YY => (0, fH.jsx)(Aq, {
          fish: YY,
          letGoShown: bY
        }, YY.itemName)))
      }) : (0, fH.jsxs)(fH.Fragment, {
        children: [(0, fH.jsx)("p", {
          className: "SkyblockReachLogAsleep",
          children: HY("skyblockGame:reachLogAsleep")
        }), (0, fH.jsx)(Cq, {
          view: lY,
          island: QY.id
        })]
      })
    }

    function mq(YY) {
      var QY, bY;
      let {
        controller: lY,
        regulars: HY,
        hiddenWaters: vY
      } = YY;
      const qY = (0, ZH.f)(Zl, lY.getSnapshot()),
        BY = function(YY) {
          return (0, ZH.f)(Nl, YY.getSnapshot())
        }(vY),
        VY = (0, ZH.f)(Ol, HY.getSnapshot()),
        {
          t: yY
        } = (0, pH.B)(),
        pY = mH();
      if (!qY.enabled) return null;
      const ZY = null !== (QY = qY.pages.find((YY => YY.id === qY.selected))) && void 0 !== QY ? QY : null;
      return (0, fH.jsx)(GH.c, {
        show: qY.open,
        close: lY.dismiss,
        togglePointerLock: !1,
        className: lH()("SkyblockSkillsOverlay", VY.open && "SkyblockReachLogUnderLedger"),
        children: (0, fH.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockReachLogPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockReachLogTitle",
          tabIndex: -1,
          ref: pY,
          onKeyDown: LH,
          children: [(0, fH.jsx)(pq, {
            island: null !== (bY = null === ZY || void 0 === ZY ? void 0 : ZY.id) && void 0 !== bY ? bY : null
          }), (0, fH.jsxs)("header", {
            className: "SkyblockReachLogHeader",
            children: [(0, fH.jsxs)("div", {
              children: [(0, fH.jsx)("h2", {
                id: "skyblockReachLogTitle",
                children: yY("skyblockGame:reachLogTitle")
              }), (0, fH.jsx)("p", {
                children: yY("skyblockGame:keeperWickReachLogWelcome")
              })]
            }), (0, fH.jsx)(fq, {
              view: BY
            }), (0, fH.jsx)(AH.j, {
              padIgnore: !0,
              onClick: lY.dismiss
            })]
          }), (0, fH.jsx)("nav", {
            className: "SkyblockReachLogTabs",
            role: "tablist",
            "data-pad-tabs": "1",
            children: qY.pages.map((YY => {
              const QY = YY.id === qY.selected,
                bY = YY.fish.some((YY => YY.fresh));
              return (0, fH.jsxs)("button", {
                type: "button",
                role: "tab",
                "aria-selected": QY,
                "data-pad-tab": !0,
                "data-pad-selected": QY ? "true" : void 0,
                className: lH()("SkyblockReachLogTab", `Island-${YY.id}`, QY && "Selected", !YY.awake && "Asleep", YY.gold && "GoldPage", bY && "HasNews"),
                onClick: () => {
                  lY.selectPage(YY.id)
                },
                children: [(0, fH.jsx)("span", {
                  className: "SkyblockReachLogTabName",
                  children: YY.name
                }), YY.awake && (0, fH.jsx)("span", {
                  className: "SkyblockReachLogTabCount",
                  children: yY("skyblockGame:reachLogCaughtCount", {
                    caught: YY.caught,
                    total: YY.total
                  })
                })]
              }, YY.id)
            }))
          }), (0, fH.jsxs)("div", {
            className: lH()("SkyblockReachLogPage", null !== ZY && `Island-${ZY.id}`),
            role: "tabpanel",
            children: [null !== ZY && (0, fH.jsx)(Lq, {
              page: ZY,
              letGoShown: qY.letGoShown,
              hiddenWaters: BY
            }), !0 === (null === ZY || void 0 === ZY ? void 0 : ZY.awake) && null !== ZY.returner && (0, fH.jsx)(Gq, {
              returner: ZY.returner
            }), !0 === (null === ZY || void 0 === ZY ? void 0 : ZY.awake) && (0, fH.jsx)(vq, {
              controller: HY,
              island: ZY.id
            })]
          }), (0, fH.jsx)("footer", {
            className: lH()("SkyblockReachLogFooter", null !== ZY && `Island-${ZY.id}`, !0 === (null === ZY || void 0 === ZY ? void 0 : ZY.gold) && "GoldPage"),
            children: !0 === (null === ZY || void 0 === ZY ? void 0 : ZY.gold) ? (0, fH.jsx)("span", {
              className: "SkyblockReachLogGoldLine",
              children: yY("skyblockGame:keeperWickReachLogPageGold")
            }) : (0, fH.jsxs)(fH.Fragment, {
              children: [(0, fH.jsx)(Dq, {
                letGoShown: qY.letGoShown,
                haloShown: !0 === (null === ZY || void 0 === ZY ? void 0 : ZY.fish.some((YY => YY.halo)))
              }), (0, fH.jsx)("span", {
                className: "SkyblockReachLogReward",
                children: yY("skyblockGame:reachLogPageReward")
              })]
            })
          })]
        })
      })
    }
    var Pq = bY(7507);

    function rq(YY) {
      let {
        conversation: QY,
        completedLabel: bY
      } = YY;
      return (0, fH.jsxs)("article", {
        className: "SkyblockDialogueConversation",
        children: [(0, fH.jsxs)("header", {
          children: [(0, fH.jsx)("h3", {
            children: QY.questName
          }), QY.completed && (0, fH.jsx)("span", {
            className: "SkyblockDialogueCompleted",
            children: bY
          })]
        }), QY.lines.map((YY => (0, fH.jsx)(Pq.b, {
          display: YY.display
        }, YY.key)))]
      })
    }

    function jq(YY) {
      let {
        controller: QY
      } = YY;
      const {
        t: bY
      } = (0, pH.B)(), lY = (0, ZH.f)(sl, QY.getSnapshot()), HY = mH();
      if (!lY.enabled) return null;
      const vY = !lY.loading && 0 === lY.conversations.length;
      return (0, fH.jsx)(GH.c, {
        show: lY.open,
        close: QY.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, fH.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockDialoguePanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockDialogueTitle",
          tabIndex: -1,
          ref: HY,
          onKeyDown: LH,
          children: [(0, fH.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, fH.jsxs)("div", {
              children: [(0, fH.jsx)("h2", {
                id: "skyblockDialogueTitle",
                children: bY("skyblockDialogue:title")
              }), (0, fH.jsx)("p", {
                children: bY("skyblockDialogue:intro")
              })]
            }), (0, fH.jsx)(AH.j, {
              padIgnore: !0,
              onClick: QY.dismiss
            })]
          }), (0, fH.jsxs)("div", {
            className: lH()("SkyblockDialogueBody", {
              SingleColumn: null !== lY.questFocus || 0 === lY.characters.length
            }),
            children: [null === lY.questFocus && lY.characters.length > 0 && (0, fH.jsx)("nav", {
              className: "SkyblockDialogueCharacters",
              children: lY.characters.map((YY => (0, fH.jsx)(AH.e, {
                className: lH()("SkyblockDialogueCharacter", {
                  Selected: YY.selected
                }),
                onClick: () => {
                  QY.selectCharacter(YY.id)
                },
                children: (0, fH.jsx)(VH.b, {
                  text: YY.styling
                })
              }, YY.id)))
            }), (0, fH.jsxs)("div", {
              className: "SkyblockDialogueConversations",
              children: [null !== lY.questFocus && (0, fH.jsx)(AH.e, {
                className: "SkyblockDialogueBack",
                onClick: QY.showCharacters,
                children: bY("skyblockDialogue:allCharacters")
              }), lY.loading && (0, fH.jsx)("p", {
                className: "SkyblockDialogueEmpty",
                children: bY("skyblockDialogue:loading")
              }), vY && (0, fH.jsx)("p", {
                className: "SkyblockDialogueEmpty",
                children: bY(null === lY.questFocus ? "skyblockDialogue:empty" : "skyblockDialogue:questEmpty")
              }), lY.conversations.map((YY => (0, fH.jsx)(rq, {
                conversation: YY,
                completedLabel: lY.completedLabel
              }, YY.questId)))]
            })]
          })]
        })
      })
    }

    function cq(YY) {
      let {
        controller: QY
      } = YY;
      const bY = (0, ZH.f)(Tl, QY.getSnapshot()),
        {
          t: lY
        } = (0, pH.B)(),
        HY = mH();
      return bY.enabled ? (0, fH.jsx)(GH.c, {
        show: bY.open,
        close: QY.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, fH.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockAutographsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockAutographsTitle",
          tabIndex: -1,
          ref: HY,
          onKeyDown: LH,
          children: [(0, fH.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, fH.jsxs)("div", {
              children: [(0, fH.jsx)("h2", {
                id: "skyblockAutographsTitle",
                children: lY("skyblockGame:autographBook")
              }), (0, fH.jsx)("p", {
                children: lY("skyblockGame:autographBookIntro")
              })]
            }), (0, fH.jsx)(AH.j, {
              padIgnore: !0,
              onClick: QY.dismiss
            })]
          }), (0, fH.jsxs)("div", {
            className: "SkyblockAutographsBody",
            children: [(0, fH.jsxs)("div", {
              className: "SkyblockAutographTotals",
              children: [(0, fH.jsxs)("div", {
                className: "SkyblockAutographTotal",
                children: [(0, fH.jsx)("strong", {
                  children: bY.total
                }), (0, fH.jsx)("span", {
                  children: lY("skyblockGame:autographTotal")
                })]
              }), (0, fH.jsxs)("div", {
                className: "SkyblockAutographTotal Ranked",
                children: [(0, fH.jsx)("strong", {
                  children: bY.rankTotal
                }), (0, fH.jsx)("span", {
                  children: lY("skyblockGame:autographRankTotal")
                })]
              })]
            }), 0 === bY.entries.length ? (0, fH.jsx)("p", {
              className: "SkyblockAutographsEmpty",
              children: lY("skyblockGame:autographBookEmpty")
            }) : (0, fH.jsx)("ul", {
              className: "SkyblockAutographList",
              children: bY.entries.map((YY => (0, fH.jsxs)("li", {
                className: lH()("SkyblockAutograph", {
                  Ranked: null !== YY.rank
                }),
                style: null === YY.rank ? void 0 : {
                  color: YY.rank.colour
                },
                children: [null !== YY.rank && (0, fH.jsx)(IH.e, {
                  className: "SkyblockAutographRankIcon",
                  name: YY.rank.icon,
                  kit: (0, IH.i)(YY.rank.icon)
                }), (0, fH.jsxs)("div", {
                  className: "SkyblockAutographText",
                  children: [(0, fH.jsx)("span", {
                    className: "SkyblockAutographName",
                    children: YY.name
                  }), (0, fH.jsxs)("span", {
                    className: "SkyblockAutographDetails",
                    children: [null !== YY.rank && (0, fH.jsx)("span", {
                      className: "SkyblockAutographRank",
                      children: YY.rank.label
                    }), (0, fH.jsx)("span", {
                      className: "SkyblockAutographDate",
                      children: YY.signedOn
                    })]
                  })]
                })]
              }, YY.key)))
            })]
          })]
        })
      }) : null
    }
    const hq = (0, PY.memo)((function(YY) {
        let {
          controller: QY
        } = YY;
        return (0, fH.jsxs)("div", {
          className: "SkyblockQuestWaypoint",
          ref: QY.display.mountWaypoint,
          children: [(0, fH.jsx)("div", {
            className: "SkyblockQuestWaypointMarker"
          }), (0, fH.jsx)("div", {
            className: "SkyblockQuestWaypointTextClip",
            children: (0, fH.jsxs)("div", {
              className: "SkyblockQuestWaypointText",
              children: [(0, fH.jsx)("span", {
                className: "SkyblockQuestWaypointLabel"
              }), (0, fH.jsx)("span", {
                className: "SkyblockQuestWaypointDistance"
              }), (0, fH.jsx)("span", {
                className: "SkyblockQuestWaypointHint",
                hidden: !0
              })]
            })
          })]
        })
      })),
      wq = {
        started: "!",
        quest: "\u2605",
        step: "\u2713",
        skillLevel: "\u25b2",
        landmark: "\u25c6",
        npcNote: "\u2709\ufe0e"
      };

    function dq(YY) {
      return "next" === YY.phase ? "\u2192" : wq[YY.kind]
    }
    const gq = (0, PY.memo)((function(YY) {
      let {
        controller: QY,
        display: bY
      } = YY;
      const lY = (0, ZH.f)(XQ, QY.getNotificationSnapshot()),
        [HY, vY] = (0, PY.useState)(!1);
      return (0, ZH.e)("qteStateUpdated", (YY => {
        vY(YY.isActive)
      })), (0, fH.jsxs)("div", {
        className: "SkyblockQuestNotificationAnchor" + (HY ? " UnderQte" : ""),
        role: "status",
        "aria-live": "polite",
        "aria-atomic": "true",
        children: [lY && (0, fH.jsxs)("div", {
          className: `SkyblockQuestNotification ${lY.kind} ${lY.phase}`,
          style: {
            "--quest-notification-duration": `${lY.durationMs}ms`,
            ...lY.accent && {
              "--quest-notification-accent": lY.accent
            }
          },
          children: [(0, fH.jsxs)("div", {
            className: "SkyblockQuestNotificationSymbols" + (lY.iconItem ? " WithIcon" : ""),
            "aria-hidden": "true",
            children: [(0, fH.jsx)("span", {
              className: "SkyblockQuestNotificationMark",
              children: dq(lY)
            }), lY.iconItem && (0, fH.jsx)("span", {
              className: "SkyblockQuestNotificationIcon",
              children: (0, fH.jsx)(BH.d, {
                itemName: lY.iconItem,
                amount: 0
              })
            })]
          }), (0, fH.jsxs)("div", {
            className: "SkyblockQuestNotificationText",
            children: [(0, fH.jsx)("span", {
              className: "SkyblockQuestNotificationTitle",
              children: lY.title
            }), (0, fH.jsx)("strong", {
              className: "SkyblockQuestNotificationName",
              children: (0, fH.jsx)(uH.b, {
                text: lY.name
              })
            }), lY.description && (0, fH.jsx)("span", {
              className: "SkyblockQuestNotificationDescription",
              children: (0, fH.jsx)(uH.b, {
                text: lY.description
              })
            }), lY.reward && (0, fH.jsx)("span", {
              className: "SkyblockQuestNotificationReward",
              children: (0, fH.jsx)(uH.b, {
                text: lY.reward
              })
            })]
          })]
        }, lY.token), (null === lY || void 0 === lY ? void 0 : lY.waypointNameKey) && (0, fH.jsx)("div", {
          className: "SkyblockQuestNotificationWaypointOrigin",
          "data-waypoint-name-key": lY.waypointNameKey,
          "data-notification-token": lY.token,
          ref: bY.mountWaypointOrigin,
          "aria-hidden": "true"
        }, `waypoint-${lY.token}`)]
      })
    }));

    function zq(YY) {
      const QY = parseInt(YY.replace("#", ""), 16);
      return `${QY>>16&255}, ${QY>>8&255}, ${255&QY}`
    }
    const iq = (0, PY.memo)((function(YY) {
      let {
        controller: QY
      } = YY;
      const {
        t: bY
      } = (0, pH.B)(), lY = (0, ZH.f)(Gb, QY.getSnapshot());
      if (!lY) return null;
      const HY = "arrival" === lY.phase;
      return (0, fH.jsxs)("div", {
        className: lH()("SkyblockPortalTransit", {
          Departure: !HY,
          Arrival: HY
        }),
        style: {
          "--portal-rgb": zq(lY.colour),
          "--portal-duration": `${lY.durationMs}ms`
        },
        role: "status",
        "aria-live": "polite",
        children: [(0, fH.jsx)("div", {
          className: "SkyblockPortalTransitVeil",
          "aria-hidden": "true"
        }), (0, fH.jsx)("div", {
          className: "SkyblockPortalTransitRim",
          "aria-hidden": "true",
          onAnimationEnd: () => {
            QY.finishArrival(lY.token)
          }
        }), (0, fH.jsxs)("div", {
          className: "SkyblockPortalTransitTitle",
          children: [(0, fH.jsx)("div", {
            className: "SkyblockPortalTransitBand",
            "aria-hidden": "true"
          }), !HY && (0, fH.jsx)("span", {
            className: "SkyblockPortalTransitEyebrow",
            children: bY("skyblockGame:portalTransitHeading")
          }), (0, fH.jsx)("strong", {
            className: "SkyblockPortalTransitZone",
            children: bY(lY.zoneNameKey)
          })]
        })]
      }, lY.token)
    }));

    function uq() {
      const YY = document.querySelector(".SkyblockHudCoins"),
        QY = null === YY || void 0 === YY ? void 0 : YY.getBoundingClientRect();
      return QY && QY.width > 0 ? {
        x: QY.left + Math.min(QY.width, 24) / 2,
        y: QY.top + QY.height / 2
      } : {
        x: window.innerWidth - 48,
        y: 48
      }
    }

    function Oq(YY) {
      return {
        x: YY.left + YY.width / 2,
        y: YY.top + YY.height / 2
      }
    }

    function Wq() {
      var YY;
      const QY = null === (YY = document.querySelector(".HotBar")) || void 0 === YY ? void 0 : YY.getBoundingClientRect();
      return QY && QY.width > 0 ? Oq(QY) : {
        x: window.innerWidth / 2,
        y: window.innerHeight - 40
      }
    }

    function tq(YY) {
      let {
        items: QY,
        origins: bY,
        target: lY
      } = YY;
      return (0, fH.jsx)("div", {
        className: "SkyblockDailyRewardFlyingItems",
        children: QY.map(((YY, QY) => {
          const HY = bY[QY];
          return (0, fH.jsx)("span", {
            className: "SkyblockDailyRewardFlyingItem",
            style: {
              left: `${HY.x}px`,
              top: `${HY.y}px`,
              "--item-dx": lY.x - HY.x + "px",
              "--item-dy": lY.y - HY.y + "px",
              "--item-delay": 2e3 + 160 * QY + "ms",
              "--item-flight": "700ms"
            },
            children: (0, fH.jsx)(BH.d, {
              itemName: YY.dailyRewardItemName,
              amount: 0
            })
          }, YY.dailyRewardItemName)
        }))
      })
    }

    function Eq(YY, QY) {
      const bY = -Math.PI / 2 + 1.25 * (YY / (QY - 1) * 2 - 1),
        lY = 70 + YY % 3 * 22;
      return {
        x: Math.cos(bY) * lY,
        y: Math.sin(bY) * lY * .7
      }
    }

    function Uq(YY) {
      let {
        origin: QY,
        target: bY,
        count: lY
      } = YY;
      const HY = [];
      for (let vY = 0; vY < lY; vY++) {
        const YY = Eq(vY, lY);
        HY.push((0, fH.jsx)("span", {
          className: "SkyblockDailyRewardCoin",
          style: {
            left: `${QY.x}px`,
            top: `${QY.y}px`,
            "--coin-bx": `${YY.x}px`,
            "--coin-by": `${YY.y}px`,
            "--coin-dx": bY.x - QY.x + "px",
            "--coin-dy": bY.y - QY.y + "px",
            "--coin-delay": `${jb(vY,lY)}ms`,
            "--coin-flight": "650ms"
          },
          children: (0, fH.jsx)(BH.d, {
            itemName: "Gold Coin",
            amount: 0
          })
        }, vY))
      }
      return (0, fH.jsx)("div", {
        className: "SkyblockDailyRewardCoins",
        children: HY
      })
    }

    function Nq(YY) {
      let {
        day: QY
      } = YY;
      const bY = rY[QY - 1];
      return (0, fH.jsxs)(fH.Fragment, {
        children: [(0, fH.jsxs)("span", {
          className: "SkyblockDailyRewardFooterReward",
          children: [(0, fH.jsx)(BH.d, {
            itemName: "Gold Coin",
            amount: 0
          }), (0, yH.g)(bY.dailyRewardCoins)]
        }), bY.dailyRewardItems.map((YY => (0, fH.jsxs)("span", {
          className: "SkyblockDailyRewardFooterReward",
          children: [(0, fH.jsx)(BH.d, {
            itemName: YY.dailyRewardItemName,
            amount: 0
          }), "\xd7", YY.dailyRewardItemAmount]
        }, YY.dailyRewardItemName)))]
      })
    }

    function Iq(YY) {
      let {
        day: QY
      } = YY;
      const bY = cY(QY);
      return (0, fH.jsx)("ol", {
        className: "SkyblockDailyRewardStrip",
        children: rY.map(((YY, lY) => {
          const HY = lY + 1;
          return (0, fH.jsxs)("li", {
            className: lH()("SkyblockDailyRewardTile", {
              Claimed: HY < QY && HY !== bY,
              Today: HY === QY,
              Tomorrow: HY === bY,
              Jackpot: HY === jY
            }),
            children: [(0, fH.jsx)("span", {
              className: "SkyblockDailyRewardTileDay",
              children: HY
            }), (0, fH.jsxs)("span", {
              className: "SkyblockDailyRewardTileReward SkyblockDailyRewardTileCoins",
              children: [(0, fH.jsx)(BH.d, {
                itemName: "Gold Coin",
                amount: 0
              }), (0, yH.g)(YY.dailyRewardCoins)]
            }), YY.dailyRewardItems.map((YY => (0, fH.jsxs)("span", {
              className: "SkyblockDailyRewardTileReward",
              children: [(0, fH.jsx)(BH.d, {
                itemName: YY.dailyRewardItemName,
                amount: 0
              }), "\xd7", YY.dailyRewardItemAmount]
            }, YY.dailyRewardItemName)))]
          }, HY)
        }))
      })
    }

    function sq(YY) {
      let {
        view: QY
      } = YY;
      const {
        t: bY
      } = (0, pH.B)(), lY = (0, PY.useRef)(null), HY = (0, PY.useRef)(null), [vY, qY] = (0, PY.useState)(null);
      (0, PY.useLayoutEffect)((() => {
        var YY;
        const QY = null === (YY = lY.current) || void 0 === YY ? void 0 : YY.getBoundingClientRect();
        if (QY) {
          var bY, vY;
          const YY = Array.from(null !== (bY = null === (vY = HY.current) || void 0 === vY ? void 0 : vY.children) && void 0 !== bY ? bY : [], (YY => Oq(YY.getBoundingClientRect())));
          qY({
            origin: Oq(QY),
            target: uq(),
            itemOrigins: YY,
            itemTarget: Wq()
          })
        }
      }), []);
      const BY = cY(QY.day),
        VY = function(YY, QY) {
          const [bY, lY] = (0, PY.useState)((() => (0, zQ.e)() ? YY : 0));
          return (0, PY.useEffect)((() => {
            if ((0, zQ.e)()) return;
            const bY = performance.now();
            let HY = 0;
            const vY = qY => {
              const BY = Math.min(Math.max((qY - bY) / QY, 0), 1);
              lY(Math.round(YY * (1 - (1 - BY) ** 3))), BY < 1 && (HY = requestAnimationFrame(vY))
            };
            return HY = requestAnimationFrame(vY), () => {
              cancelAnimationFrame(HY)
            }
          }), [YY, QY]), bY
        }(QY.coins, 450);
      return (0, fH.jsxs)("div", {
        className: lH()("SkyblockDailyReward", {
          Jackpot: QY.day === jY
        }),
        style: {
          "--daily-duration": `${QY.durationMs}ms`
        },
        role: "status",
        "aria-live": "polite",
        children: [(0, fH.jsx)("div", {
          className: "SkyblockDailyRewardGlow",
          "aria-hidden": "true"
        }), (0, fH.jsxs)("div", {
          className: "SkyblockDailyRewardCard",
          children: [(0, fH.jsxs)("div", {
            className: "SkyblockDailyRewardHeading",
            children: [(0, fH.jsx)("span", {
              className: "SkyblockDailyRewardTitle",
              children: bY("skyblockGame:dailyRewardTitle")
            }), (0, fH.jsx)("span", {
              className: "SkyblockDailyRewardDay",
              children: bY("skyblockGame:dailyRewardDay", {
                day: String(QY.day)
              })
            })]
          }), (0, fH.jsxs)("div", {
            className: "SkyblockDailyRewardAmount",
            ref: lY,
            children: [(0, fH.jsx)(BH.d, {
              itemName: "Gold Coin",
              amount: 0
            }), (0, fH.jsxs)("span", {
              children: ["+", (0, yH.g)(VY)]
            })]
          }), QY.items.length > 0 && (0, fH.jsx)("div", {
            className: "SkyblockDailyRewardItems",
            ref: HY,
            children: QY.items.map((YY => (0, fH.jsxs)("span", {
              className: "SkyblockDailyRewardItem",
              children: [(0, fH.jsx)(BH.d, {
                itemName: YY.dailyRewardItemName,
                amount: 0
              }), "\xd7", YY.dailyRewardItemAmount]
            }, YY.dailyRewardItemName)))
          }), (0, fH.jsx)(Iq, {
            day: QY.day
          }), (0, fH.jsxs)("div", {
            className: "SkyblockDailyRewardFooter",
            children: [bY("skyblockGame:dailyRewardComeBack"), (0, fH.jsx)(Nq, {
              day: BY
            })]
          })]
        }), null !== vY && (0, fH.jsx)(Uq, {
          origin: vY.origin,
          target: vY.target,
          count: QY.flyingCoins
        }), null !== vY && vY.itemOrigins.length === QY.items.length && (0, fH.jsx)(tq, {
          items: QY.items,
          origins: vY.itemOrigins,
          target: vY.itemTarget
        })]
      })
    }
    const nq = (0, PY.memo)((function(YY) {
        let {
          controller: QY
        } = YY;
        const bY = (0, ZH.f)(mb, QY.getSnapshot());
        return bY ? (0, fH.jsx)(sq, {
          view: bY
        }, bY.token) : null
      })),
      Mq = "Gold Coin";

    function aq(YY) {
      return 650 + 220 * YY
    }

    function Xq(YY) {
      return {
        "--letter-delay": `${aq(YY)}ms`,
        "--letter-land": `${aq(YY)+300}ms`
      }
    }

    function Tq(YY) {
      let {
        letterCount: QY
      } = YY;
      return (0, fH.jsxs)("div", {
        className: "SkyblockMailboxArt",
        "aria-hidden": "true",
        children: [(0, fH.jsx)("img", {
          className: "SkyblockMailboxFrame",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAPUlEQVR4nGNgGBTgPxbMgKHoU7Y/Cr7hqI9VMVji8yqV//8veYHxPC0l7ApBEugYp/UgXBNljteN6BrIBwC4hzWhsgbVSgAAAABJRU5ErkJggg==",
          alt: ""
        }), (0, fH.jsx)("img", {
          className: "SkyblockMailboxFrame SkyblockMailboxFrameFlag",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAATElEQVR4nGNgIBP8h2L8iv5f8gJjQor/f16lAlOEU/H/T9n+YIUgGoRvOOpjVQyWACkE0SA8T0sJu0KQBDrGaT0I10SZ43UjugbyAQAsw0ABFINz6QAAAABJRU5ErkJggg==",
          alt: ""
        }), (0, fH.jsx)("img", {
          className: "SkyblockMailboxFrame SkyblockMailboxFrameOpen",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAW0lEQVR4nGNgIBP8h2L8iv5f8gJjQor/f16lAlOEjBlQFH3K9gcrBNEgHGyt9P//rwMYiv/fcNQHKwTRIPzh8SEwxlA4T0sJBYNMBJmM1XoQrokyx+tGdA3kAwD3jUzPjfodhAAAAABJRU5ErkJggg==",
          alt: ""
        }), Array.from({
          length: QY
        }, ((YY, QY) => (0, fH.jsx)("img", {
          className: "SkyblockMailboxFlyingLetter",
          style: Xq(QY),
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAP0lEQVR4nGNgoCX4jwOjgP//fx1AwZ+y/f/fcNTHUPz/w+NDKBikaJ6WEnaFa7qCwBhZA0ETcSkEKybGM9QDAOtbYxX7UuH5AAAAAElFTkSuQmCC",
          alt: ""
        }, QY)))]
      })
    }

    function Rq(YY) {
      var QY, bY, lY;
      let {
        letter: HY,
        index: vY
      } = YY;
      const {
        t: qY
      } = (0, pH.B)(), BY = null !== (QY = null === (bY = HY.items[0]) || void 0 === bY ? void 0 : bY.itemName) && void 0 !== QY ? QY : Mq;
      return (0, fH.jsxs)("li", {
        className: "SkyblockMailboxLetter",
        style: Xq(vY),
        children: [(0, fH.jsx)("div", {
          className: "SkyblockMailboxStamp",
          "aria-hidden": "true",
          children: (0, fH.jsx)(BH.d, {
            itemName: BY,
            amount: 0
          })
        }), (0, fH.jsx)("div", {
          className: "SkyblockMailboxReason",
          children: qY(HY.reasonKey, null !== (lY = HY.reasonParams) && void 0 !== lY ? lY : void 0)
        }), (0, fH.jsxs)("div", {
          className: "SkyblockMailboxContents",
          children: [HY.coins > 0 && (0, fH.jsxs)("span", {
            className: "SkyblockMailboxGift SkyblockMailboxCoins",
            children: [(0, fH.jsx)(BH.d, {
              itemName: Mq,
              amount: 0
            }), "+", (0, yH.g)(HY.coins)]
          }), HY.items.map(((YY, QY) => (0, fH.jsxs)("span", {
            className: "SkyblockMailboxGift",
            children: [(0, fH.jsx)(BH.d, {
              itemName: YY.itemName,
              amount: 0
            }), YY.label, " \xd7", YY.amount]
          }, QY)))]
        })]
      })
    }

    function Sq(YY) {
      let {
        view: QY
      } = YY;
      const {
        t: bY
      } = (0, pH.B)();
      return (0, fH.jsx)("div", {
        className: "SkyblockMailbox",
        style: {
          "--mail-duration": `${QY.durationMs}ms`,
          "--flag-up": "300ms",
          "--door-open": "500ms",
          "--more-land": `${aq(QY.letters.length)+300}ms`
        },
        role: "status",
        "aria-live": "polite",
        children: (0, fH.jsxs)("div", {
          className: "SkyblockMailboxCard",
          children: [(0, fH.jsxs)("div", {
            className: "SkyblockMailboxHeading",
            children: [(0, fH.jsx)(Tq, {
              letterCount: QY.letters.length
            }), (0, fH.jsx)("span", {
              className: "SkyblockMailboxTitle",
              children: bY("skyblockGame:mailboxTitle")
            })]
          }), (0, fH.jsx)("ol", {
            className: "SkyblockMailboxLetters",
            children: QY.letters.map(((YY, QY) => (0, fH.jsx)(Rq, {
              letter: YY,
              index: QY
            }, QY)))
          }), QY.more > 0 && (0, fH.jsx)("div", {
            className: "SkyblockMailboxMore",
            children: bY("skyblockGame:mailboxMore", {
              count: String(QY.more)
            })
          })]
        })
      })
    }
    const Jq = (0, PY.memo)((function(YY) {
      let {
        controller: QY
      } = YY;
      const bY = (0, ZH.f)(hb, QY.getSnapshot());
      return bY ? (0, fH.jsx)(Sq, {
        view: bY
      }, bY.token) : null
    }));

    function kq(YY) {
      let {
        controller: QY
      } = YY;
      const {
        t: bY
      } = (0, pH.B)(), lY = (0, ZH.f)(Dl, QY.getSnapshot());
      if (null === lY) return null;
      const HY = lY.fullSet ? "empty" === lY.fuelState ? {
        text: bY("skyblockGame:magmawardHudNoFuel"),
        tone: "empty"
      } : null : {
        text: bY("skyblockGame:magmawardHudFullSet", {
          worn: String(lY.wornCount)
        }),
        tone: "partial"
      };
      return (0, fH.jsx)(vH.g, {
        placement: "statBars",
        children: (0, fH.jsxs)("div", {
          className: lH()("SkyblockMagmawardHud", `SkyblockMagmawardHud-${lY.fuelState}`, {
            "SkyblockMagmawardHud-partial": !lY.fullSet,
            "SkyblockMagmawardHud-armed": lY.fullSet && "empty" !== lY.fuelState
          }),
          children: [null !== lY.flare && (0, fH.jsx)("div", {
            className: `SkyblockMagmawardFlare SkyblockMagmawardFlare-${lY.flare}`
          }, `flare:${lY.flareToken}`), (0, fH.jsx)("div", {
            className: lH()("SkyblockMagmawardPieces", {
              SkyblockMagmawardPiecesComplete: lY.setLit
            }),
            children: lY.pieces.map(((YY, QY) => (0, fH.jsx)("div", {
              className: lH()("SkyblockMagmawardPiece", {
                SkyblockMagmawardPieceWorn: YY.worn,
                SkyblockMagmawardPieceJustWorn: YY.justWorn
              }),
              children: (0, fH.jsx)(BH.d, {
                itemName: YY.itemName,
                amount: 0
              })
            }, `${QY}:${YY.wornToken}`)))
          }, `pieces:${lY.setLitToken}`), (0, fH.jsxs)("div", {
            className: "SkyblockMagmawardFuel",
            children: [(0, fH.jsx)("div", {
              className: "SkyblockMagmawardLowGlow"
            }), (0, fH.jsxs)("div", {
              className: lH()("SkyblockMagmawardFuelCounter", lY.pulse && `SkyblockMagmawardFuelCounter-${lY.pulse}`),
              children: [(0, fH.jsx)("div", {
                className: "SkyblockMagmawardFuelIcon",
                children: (0, fH.jsx)(BH.d, {
                  itemName: "Magmaward Fuel",
                  amount: 0
                })
              }), (0, fH.jsx)("span", {
                className: "SkyblockMagmawardFuelCount SmallTextBold",
                children: lY.fuel
              })]
            }, `counter:${lY.pulseToken}`), "burn" === lY.pulse && (0, fH.jsx)("span", {
              className: "SkyblockMagmawardEmber SmallTextBold",
              children: "-1"
            }, `ember:${lY.pulseToken}`)]
          }), HY && (0, fH.jsx)("div", {
            className: `SkyblockMagmawardCaption SkyblockMagmawardCaption-${HY.tone} SmallTextBold`,
            children: HY.text
          })]
        })
      })
    }

    function YB(YY) {
      let {
        controller: QY
      } = YY;
      const {
        t: bY,
        selectedLanguage: lY
      } = (0, pH.B)(), HY = (0, ZH.f)(Al, QY.getSnapshot());
      return null === HY ? null : (0, fH.jsx)(vH.g, {
        placement: "statBars",
        children: (0, fH.jsxs)("div", {
          className: lH()("SkyblockGlowtideChip", {
            SkyblockGlowtideChipInRange: HY.inRange
          }),
          style: {
            "--glowtide-colour": HY.colour
          },
          "aria-label": bY("skyblockGame:glowtideChipLabel"),
          children: [(0, fH.jsx)("div", {
            className: "SkyblockGlowtideChipOrb"
          }), HY.inRange ? (0, fH.jsx)("span", {
            className: "SkyblockGlowtideChipCall SmallTextBold",
            children: bY("skyblockGame:glowtideChipInRange")
          }, `call:${HY.inRangeToken}`) : (0, fH.jsxs)(fH.Fragment, {
            children: [(0, fH.jsx)("div", {
              ref: QY.mountArrow,
              className: "SkyblockGlowtideChipArrow"
            }), (0, fH.jsx)("span", {
              className: "SkyblockGlowtideChipDistance SmallTextBold",
              children: bY("skyblockGame:waypointDistance", {
                distance: AY(HY.distance, lY.code)
              })
            })]
          })]
        })
      })
    }

    function QB(YY) {
      let {
        controller: QY
      } = YY;
      const {
        t: bY
      } = (0, pH.B)(), lY = (0, ZH.f)(ml, QY.getSnapshot());
      return null === lY ? null : (0, fH.jsx)(vH.g, {
        placement: "statBars",
        children: (0, fH.jsxs)("div", {
          className: lH()("SkyblockGlowMeter", {
            SkyblockGlowMeterFull: lY.full
          }),
          "aria-label": bY("skyblockGame:glowMeterLabel", {
            fill: String(lY.fill),
            capacity: String(lY.capacity)
          }),
          children: [lY.burst && (0, fH.jsx)("div", {
            className: "SkyblockGlowMeterBurst"
          }, `burst:${lY.burstToken}`), (0, fH.jsxs)("div", {
            className: "SkyblockGlowMeterVial",
            children: [(0, fH.jsx)("div", {
              className: "SkyblockGlowMeterLiquid",
              style: {
                transform: `scaleX(${lY.ratio})`
              }
            }), lY.gained && (0, fH.jsx)("div", {
              className: "SkyblockGlowMeterGlint"
            }, `gain:${lY.gainToken}`), lY.full && Array.from({
              length: 5
            }, ((YY, QY) => (0, fH.jsx)("span", {
              className: "SkyblockGlowMeterSparkle"
            }, QY)))]
          }), lY.full && lY.rares.map((YY => (0, fH.jsx)("div", {
            className: "SkyblockGlowMeterRare",
            children: (0, fH.jsx)(BH.d, {
              itemName: YY,
              amount: 0
            })
          }, YY))), lY.ready && (0, fH.jsx)("div", {
            className: "SkyblockGlowMeterReady SmallTextBold",
            children: (0, fH.jsx)("span", {
              children: bY("skyblockGame:glowMeterReady")
            })
          }, `ready:${lY.fullToken}`)]
        })
      })
    }

    function bB(YY) {
      let {
        controller: QY
      } = YY;
      const {
        t: bY
      } = (0, pH.B)(), lY = (0, ZH.f)(rl, QY.getSnapshot());
      if (null === lY) return null;
      const HY = "waiting" === lY.phase,
        vY = {
          animationDuration: `${lY.waitMs}ms`,
          animationDelay: -lY.elapsedMs + "ms"
        },
        qY = HY ? void 0 : {
          animationDuration: `${lY.waitMs}ms`
        };
      return (0, fH.jsxs)("div", {
        className: HY ? "SkyblockHushWait" : "SkyblockHushWait SkyblockHushWaitAbandoned",
        children: [HY && (0, fH.jsxs)("div", {
          className: "SkyblockHushWaitRing",
          children: [Array.from({
            length: 3
          }, ((YY, QY) => (0, fH.jsx)("span", {
            className: "SkyblockHushWaitRipple"
          }, QY))), (0, fH.jsx)("span", {
            className: "SkyblockHushWaitClosing",
            style: vY
          }), (0, fH.jsxs)("svg", {
            className: "SkyblockHushWaitProgress",
            viewBox: "0 0 100 100",
            children: [(0, fH.jsx)("circle", {
              className: "SkyblockHushWaitTrack",
              cx: "50",
              cy: "50",
              r: 46
            }), (0, fH.jsx)("circle", {
              className: "SkyblockHushWaitArc",
              cx: "50",
              cy: "50",
              r: 46,
              pathLength: 100,
              style: vY
            })]
          }), (0, fH.jsx)("span", {
            className: "SkyblockHushWaitMoon"
          })]
        }), (0, fH.jsx)("div", {
          className: "SkyblockHushWaitLine SmallTextBold",
          style: qY,
          children: bY(lY.line)
        }, lY.lineIndex)]
      }, lY.token)
    }

    function lB(YY) {
      let {
        chart: QY,
        showHere: bY,
        className: lY
      } = YY;
      return (0, fH.jsx)("div", {
        className: lH()("SkyblockTideChartGrid", lY, null !== QY.pictureName && "Complete"),
        "aria-hidden": "true",
        children: QY.cells.map(((YY, lY) => {
          const HY = 0 !== (QY.pulseCells & 1 << lY),
            vY = QY.castCell === lY;
          return (0, fH.jsx)("span", {
            className: lH()("SkyblockTideChartCell", `Cell-${YY}`, HY && "Pulse", vY && "Cast", bY && QY.hereCell === lY && "Here")
          }, `${lY}:${HY?`p${QY.pulseToken}`:""}:${vY?`c${QY.castToken}`:""}`)
        }))
      })
    }

    function HB(YY) {
      let {
        controller: QY
      } = YY;
      const bY = (0, ZH.f)(cl, QY.getSnapshot()),
        {
          t: lY
        } = (0, pH.B)(),
        HY = bY.chip;
      if (!bY.enabled || null === HY) return null;
      const vY = lY("skyblockGame:tideChartsChipLabel", {
        island: HY.islandName,
        lit: String(HY.lit),
        ink: String(HY.ink)
      });
      return (0, fH.jsx)(vH.g, {
        placement: "statBars",
        children: (0, fH.jsxs)("button", {
          type: "button",
          tabIndex: -1,
          className: lH()("SkyblockTideChartsChip", bY.open && "Open", null !== HY.pictureName && "Complete"),
          "aria-label": vY,
          title: vY,
          onMouseDown: YY => {
            YY.preventDefault()
          },
          onClick: QY.toggle,
          children: [(0, fH.jsx)(lB, {
            chart: HY,
            showHere: !1,
            className: "Mini"
          }), (0, fH.jsxs)("span", {
            className: "SkyblockTideChartsChipCount SmallTextBold",
            children: [HY.lit, "/", HY.ink]
          })]
        })
      })
    }

    function vB(YY) {
      let {
        controller: QY
      } = YY;
      const bY = (0, ZH.f)(cl, QY.getSnapshot()),
        {
          t: lY
        } = (0, pH.B)(),
        HY = mH(),
        vY = bY.card;
      return bY.enabled && null !== vY ? (0, fH.jsx)(GH.c, {
        show: bY.open,
        close: QY.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, fH.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockTideChartsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockTideChartsTitle",
          tabIndex: -1,
          ref: HY,
          onKeyDown: LH,
          children: [(0, fH.jsxs)("header", {
            className: "SkyblockTideChartsHeader",
            children: [(0, fH.jsxs)("div", {
              children: [(0, fH.jsx)("h2", {
                id: "skyblockTideChartsTitle",
                children: lY("skyblockGame:tideChartsTitle")
              }), (0, fH.jsx)("p", {
                className: "SkyblockTideChartsIntro",
                children: lY("skyblockGame:tideChartsIntro")
              })]
            }), (0, fH.jsx)(AH.j, {
              padIgnore: !0,
              ariaLabel: lY("skyblockGame:tideChartsClose"),
              onClick: QY.dismiss
            })]
          }), bY.tabs.length > 1 && (0, fH.jsx)("div", {
            className: "SkyblockTideChartsTabs",
            role: "group",
            "aria-label": lY("skyblockGame:tideChartsIslands"),
            children: bY.tabs.map((YY => (0, fH.jsx)("button", {
              type: "button",
              className: lH()("SkyblockTideChartsTab", YY.selected && "Selected"),
              "aria-pressed": YY.selected,
              onClick: () => {
                QY.Jf(YY.island)
              },
              children: YY.name
            }, YY.island)))
          }), (0, fH.jsxs)("div", {
            className: "SkyblockTideChartsBody",
            children: [(0, fH.jsx)("div", {
              className: "SkyblockTideChartsMap",
              role: "img",
              "aria-label": vY.gridLabel,
              children: (0, fH.jsx)(lB, {
                chart: vY,
                showHere: !0,
                className: "Large"
              })
            }), (0, fH.jsxs)("div", {
              className: "SkyblockTideChartsInfo",
              children: [(0, fH.jsx)("h3", {
                children: vY.islandName
              }), (0, fH.jsx)("p", {
                className: "SkyblockTideChartsLit",
                children: vY.litText
              }), null === vY.pictureName ? (0, fH.jsx)("p", {
                className: "SkyblockTideChartsPicture",
                children: lY("skyblockGame:tideChartsPictureHidden")
              }) : (0, fH.jsx)("p", {
                className: "SkyblockTideChartsPicture Revealed",
                children: lY("skyblockGame:tideChartsPictureRevealed", {
                  picture: vY.pictureName
                })
              }, vY.pictureName), (0, fH.jsxs)("ul", {
                className: "SkyblockTideChartsLegend",
                "aria-hidden": "true",
                children: [(0, fH.jsxs)("li", {
                  children: [(0, fH.jsx)("span", {
                    className: "SkyblockTideChartCell Cell-lit"
                  }), lY("skyblockGame:tideChartsLegendLit")]
                }), (0, fH.jsxs)("li", {
                  children: [(0, fH.jsx)("span", {
                    className: "SkyblockTideChartCell Cell-clear"
                  }), lY("skyblockGame:tideChartsLegendClear")]
                }), null !== vY.hereCell && (0, fH.jsxs)("li", {
                  children: [(0, fH.jsx)("span", {
                    className: "SkyblockTideChartCell Cell-water Here"
                  }), lY("skyblockGame:tideChartsLegendHere")]
                })]
              }), (0, fH.jsxs)("p", {
                className: "SkyblockTideChartsFooter",
                children: [(0, fH.jsx)("span", {
                  children: bY.turnsText
                }), (0, fH.jsx)("span", {
                  children: bY.bookText
                })]
              })]
            })]
          })]
        })
      }) : null
    }
    var qB = bY(1393);

    function BB(YY) {
      var QY;
      let {
        controller: bY
      } = YY;
      const {
        selectedLanguage: lY
      } = (0, pH.B)(), HY = lY.code;
      (0, PY.useEffect)((() => {
        bY.setTranslator(((YY, QY) => (0, pH.w)(HY, YY, QY)), HY, ((YY, QY) => (0, pH.r)(HY, YY, QY)))
      }), [bY, HY]);
      const vY = (0, ZH.f)(pY, bY.map.getSnapshot()),
        qY = null !== (0, qB.m)();
      return (0, fH.jsxs)(fH.Fragment, {
        children: [(0, fH.jsx)(gq, {
          controller: bY.quests,
          display: bY.navigation.display
        }), vY.enabled && !qY && (0, fH.jsx)(gH, {
          controller: bY.navigation
        }), (0, fH.jsx)(CH, {
          controller: bY,
          minimap: vY.enabled && (null === (QY = vY.presentation) || void 0 === QY ? void 0 : QY.minimap) && (0, fH.jsx)(dH, {
            view: vY.presentation.minimap,
            navigation: bY.navigation,
            controller: bY.map
          }),
          children: (0, fH.jsx)(NH, {
            controller: bY.quests,
            surface: "hud"
          })
        }), (0, fH.jsx)(hq, {
          controller: bY.navigation
        }), (0, fH.jsx)(iq, {
          controller: bY.portalTransit
        }), (0, fH.jsx)(nq, {
          controller: bY.dailyReward
        }), (0, fH.jsx)(Jq, {
          controller: bY.mailbox
        }), (0, fH.jsx)(kq, {
          controller: bY.magmaward
        }), (0, fH.jsx)(YB, {
          controller: bY.glowtide
        }), (0, fH.jsx)(nv, {
          controller: bY.passage
        }), (0, fH.jsx)(HB, {
          controller: bY.tideCharts
        }), (0, fH.jsx)(QB, {
          controller: bY.glowMeter
        }), (0, fH.jsx)(bq, {
          controller: bY.reachLog
        }), (0, fH.jsx)(bB, {
          controller: bY.hushWait
        }), (0, fH.jsx)(Jv, {
          controller: bY.lampLight
        }), (0, fH.jsx)(zH, {
          controller: bY.skills,
          surface: "hud"
        })]
      })
    }

    function VB(YY) {
      let {
        controller: QY
      } = YY;
      return (0, fH.jsxs)(fH.Fragment, {
        children: [(0, fH.jsx)(wH, {
          controller: QY.map,
          navigation: QY.navigation
        }), (0, fH.jsx)(zH, {
          controller: QY.skills,
          surface: "menu"
        }), (0, fH.jsx)(NH, {
          controller: QY.quests,
          surface: "menu"
        }), (0, fH.jsx)(Av, {
          controller: QY.dungeons
        }), (0, fH.jsx)(Pv, {
          controller: QY.collections
        }), (0, fH.jsx)(cv, {
          controller: QY.questGraph
        }), (0, fH.jsx)(zv, {
          controller: QY.forge
        }), (0, fH.jsx)(Iv, {
          controller: QY.smuggler
        }), (0, fH.jsx)(Yq, {
          controller: QY.keepersChair,
          lampLight: QY.lampLight
        }), (0, fH.jsx)(mq, {
          controller: QY.reachLog,
          regulars: QY.regulars,
          hiddenWaters: QY.hiddenWaters
        }), (0, fH.jsx)(qq, {
          controller: QY.regulars
        }), (0, fH.jsx)(av, {
          controller: QY.passage
        }), (0, fH.jsx)(vB, {
          controller: QY.tideCharts
        }), (0, fH.jsx)(jq, {
          controller: QY.dialogue
        }), (0, fH.jsx)(cq, {
          controller: QY.autographs
        })]
      })
    }
    var yB = bY(12515);
    const pB = Wb + nb;

    function ZB(YY, QY) {
      const bY = [{
        sound: "rpgKnifeSlice1",
        beat: Wb,
        lead: 260,
        volume: .5,
        rate: 1
      }, {
        sound: "sweep6",
        beat: Wb,
        lead: 140,
        volume: .35,
        rate: .85
      }, {
        sound: "rpgMetalPot1",
        beat: Wb,
        lead: 100,
        volume: 1,
        rate: .78 + .04 * Math.random()
      }, {
        sound: "hit1",
        beat: Wb,
        lead: 0,
        volume: .8,
        rate: .7
      }, {
        sound: "lowDrum1",
        beat: Wb,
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
        Jf: !0,
        beat: 420,
        lead: 160,
        volume: .25,
        rate: 1.4,
        cutAfter: 500
      }, {
        sound: "fireBurn",
        beat: pB + 150,
        lead: 400,
        volume: .6,
        rate: 1.2
      }, {
        sound: "bigDrumSwish",
        Jf: !0,
        beat: pB + 80,
        lead: 480,
        volume: .35,
        rate: 1,
        cutAfter: 1400
      }, {
        sound: "magicAccent2",
        beat: pB + 60,
        lead: 180,
        volume: .5 + .06 * YY,
        rate: .82 + .07 * YY
      }];
      return YY >= 4 && bY.push({
        sound: "exp_levelup",
        beat: pB + 120,
        lead: 60,
        volume: .35,
        rate: 1
      }), QY && bY.push({
        sound: "trumpetFlare",
        beat: pB + 40,
        lead: 20,
        volume: .8,
        rate: 1
      }), bY.push({
        sound: "harp_pling",
        beat: tb,
        lead: 40,
        volume: .2,
        rate: 1.5
      }), bY
    }
    class fB {
      constructor(YY) {
        this.deps = YY, this.pending = new Map, this.localHook = null
      }
      hookWaiting(YY, QY) {
        this.pending.delete(YY);
        const bY = this.deps.now();
        if (null === QY) {
          var lY;
          if ((null === (lY = this.localHook) || void 0 === lY ? void 0 : lY.hookId) === YY) {
            const YY = bY >= this.localHook.biteAtMs - 300;
            this.localHook = null, this.deps.onLocalWaitEnded(YY)
          }
          return
        }
        const HY = bY + QY;
        this.settle(YY, HY) || (this.pending.size >= 16 && this.pending.delete(this.pending.keys().next().value), this.pending.set(YY, {
          untilMs: bY + 1e3,
          biteAtMs: HY
        }))
      }
      getLocalHook() {
        var YY, QY;
        return null !== (YY = null === (QY = this.localHook) || void 0 === QY ? void 0 : QY.hookId) && void 0 !== YY ? YY : null
      }
      afterRender() {
        if (0 === this.pending.size) return;
        const YY = this.deps.now();
        for (const [QY, {
            untilMs: bY,
            biteAtMs: lY
          }] of this.pending)(this.settle(QY, lY) || YY > bY) && this.pending.delete(QY)
      }
      dispose() {
        this.pending.clear(), this.localHook = null
      }
      settle(YY, QY) {
        const bY = this.deps.getLineOwner(YY);
        if (null === bY) return !1;
        if (!this.deps.isLocalPlayer(bY)) return !0;
        if (this.localHook = {
            hookId: YY,
            biteAtMs: QY
          }, !this.deps.isHushWaiting()) {
          const [QY, bY] = this.deps.getHookPosition(YY);
          this.deps.onCastLanded(QY, bY)
        }
        return this.deps.onLocalHookSettled(), !0
      }
    }
    var CB = bY(3848);
    const oB = {
        0: [15],
        1: [40, 60, 40],
        2: [40, 60, 40, 60, 60],
        3: [30, 50, 30, 50, 90]
      },
      FB = {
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
    class xB {
      constructor(YY) {
        this.deps = YY, this.tell = null
      }
      receiveTell(YY) {
        let {
          biteTellTier: QY
        } = YY;
        this.tell = {
          tier: QY,
          atMs: this.deps.now(),
          burst: !1
        }, this.burstAtHook()
      }
      onLocalHookSettled() {
        null !== this.tell && this.deps.now() - this.tell.atMs <= 500 && this.burstAtHook()
      }
      onLocalWaitEnded(YY) {
        const QY = this.tell;
        if (this.tell = null, !YY) return;
        const bY = null !== QY && this.deps.now() - QY.atMs <= 3e3 ? QY.tier : 0;
        this.deps.vibrate(oB[bY])
      }
      burstAtHook() {
        const YY = this.tell,
          QY = this.deps.getLocalHookPosition();
        null === YY || YY.burst || null === QY || (YY.burst = !0, this.deps.playParticles(function(YY, QY) {
          let [bY, lY, HY] = QY;
          const {
            count: vY,
            rise: qY,
            colour: BY
          } = FB[YY], [VY, yY, pY] = BY;
          return {
            texture: "glint",
            pos1: [bY - .3, lY, HY - .3],
            pos2: [bY + .3, lY + .2, HY + .3],
            dir1: [-.6, qY, -.6],
            dir2: [.6, 1.4 * qY, .6],
            minLifeTime: .5,
            maxLifeTime: .9,
            minEmitPower: 1,
            maxEmitPower: 1.6,
            minSize: .12,
            maxSize: .3,
            manualEmitCount: vY,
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
              minColor: [VY, yY, pY, 1],
              maxColor: [255, 255, 255, 1]
            }, {
              timeFraction: 1,
              minColor: [VY, yY, pY, 0],
              maxColor: [VY, yY, pY, 0]
            }],
            blendMode: CB.g.Add,
            hideDist: 48
          }
        }(YY.tier, QY)))
      }
    }
    var KB = bY(1561),
      eB = bY(2553),
      DB = bY(29),
      GB = bY(65995),
      AB = bY(912);
    const LB = AB.f.Mf * AB.f.playerEyeToHeightRatio;
    class mB {
      constructor(YY) {
        this.host = YY, this.lava = [], this.loop = null, this.nextUpdateAt = 0
      }
      get listsLava() {
        return this.lava.length > 0
      }
      eZ(YY) {
        this.lava = YY, this.nextUpdateAt = 0
      }
      AZ() {
        var YY;
        const QY = this.host.now();
        if (QY < this.nextUpdateAt) return;
        this.nextUpdateAt = QY + 250;
        const bY = this.host.playerPosition(),
          lY = bY && this.findNearest([bY[0], bY[1] + LB, bY[2]]);
        if (!lY || lY.distance >= 40) return void this.stop();
        const HY = .5 * Math.min(1, (40 - lY.distance) / 8);
        this.loop ? this.loop.setRelativeVolume(HY) : this.loop = this.host.play("lavaFlow", HY, lY.position, 40 + LB, 9, !0), null === (YY = this.loop) || void 0 === YY || YY.setPosition(lY.position)
      }
      dispose() {
        this.stop(), this.lava = []
      }
      stop() {
        var YY;
        null === (YY = this.loop) || void 0 === YY || YY.stop(), this.loop = null
      }
      findNearest(YY) {
        let QY = -1,
          bY = 1 / 0;
        for (let lY = 0; lY < this.lava.length; lY += 3) {
          const HY = this.lava[lY] - YY[0],
            vY = this.lava[lY + 1] - YY[1],
            qY = this.lava[lY + 2] - YY[2],
            BY = HY * HY + vY * vY + qY * qY;
          BY < bY && (bY = BY, QY = lY)
        }
        return QY < 0 ? null : {
          position: [this.lava[QY], this.lava[QY + 1], this.lava[QY + 2]],
          distance: Math.sqrt(bY)
        }
      }
    }
    var PB = bY(2670),
      rB = bY(65608);
    const jB = {
      "Grey Portal": "Gray"
    };
    for (const uB of fY.Pc) jB[`${uB} Portal`] = uB;
    const cB = Object.keys(jB),
      hB = Object.fromEntries(cB.map((YY => [YY, (0, fY.P)(fY.C[`${(0,fY.Ud)(jB[YY])}Team`])])));
    Object.fromEntries(cB.map((YY => [YY, fY.C[`${(0,fY.Ud)(jB[YY])}UiText`]])));
    class wB {
      constructor(YY, QY) {
        this.presentation = YY, this.portal = QY, this.unlocked = void 0
      }
      eZ(YY) {
        const QY = !1 === this.unlocked && YY;
        this.unlocked = YY, this.AZ();
        const {
          min: bY,
          max: lY,
          unlockedBlock: HY
        } = this.portal;
        if (QY && this.presentation.hasChunk(...bY)) {
          const [YY, QY, vY] = hB[HY];
          this.presentation.playParticles({
            pos1: [...bY],
            pos2: lY.map((YY => YY + 1)),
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
              minColor: [YY, QY, vY, 1],
              maxColor: [Math.min(255, YY + 55), Math.min(255, QY + 55), Math.min(255, vY + 90), 1]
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
      AZ() {
        var YY;
        const QY = this.unlocked ? this.portal.unlockedBlock : null !== (YY = this.portal.lockedBlock) && void 0 !== YY ? YY : "Light Gray Portal",
          {
            min: bY,
            max: lY
          } = this.portal;
        for (let HY = bY[0]; HY <= lY[0]; HY++)
          for (let YY = bY[1]; YY <= lY[1]; YY++)
            for (let vY = bY[2]; vY <= lY[2]; vY++) this.presentation.hasChunk(HY, YY, vY) && this.presentation.hK(HY, YY, vY) !== QY && this.presentation.kZ(HY, YY, vY, QY)
      }
    }
    var dB = bY(1406),
      gB = bY(66046);
    bY(66033);
    const zB = {
        farming_1: {
          raises: YY => "NPC" === YY.type && "chef" === YY.variation,
          rise: .4
        },
        fishing_1: {
          raises: YY => "Draugr Warper" === YY.type,
          rise: .4
        }
      },
      iB = (YY, QY, bY, lY) => {
        let {
          localPlayerId: vY
        } = lY;
        const qY = new QH({
          translate: (YY, QY) => (0, pH.w)(KB.g.get().getCurrentLanguageCode(), YY, QY),
          translateWithIcons: (YY, QY) => (0, pH.r)(KB.g.get().getCurrentLanguageCode(), YY, QY),
          setMenuOpen: YY => {
            YY ? (0, aY.J)() : (0, aY.r)()
          },
          dismissMenu: aY.t,
          publishSkills: YY => {
            XY.n.Rp(IQ, YY, !0)
          },
          publishQuests: YY => {
            XY.n.Rp(aQ, YY, !0)
          },
          publishQuestNotification: YY => {
            XY.n.Rp(XQ, YY, !0)
          },
          publishDungeons: YY => {
            XY.n.Rp(SQ, YY, !0)
          },
          publishCollections: YY => {
            XY.n.Rp(eb, YY, !0)
          },
          publishMap: YY => {
            XY.n.Rp(pY, YY, !0)
          },
          publishHud: YY => {
            XY.n.Rp(Jl, YY, !0)
          },
          publishPortalTransit: YY => {
            XY.n.Rp(Gb, YY, !0)
          },
          isLoadingScreenUp: () => HH.d.get("loadingOverlayVisible"),
          publishDailyReward: YY => {
            XY.n.Rp(mb, YY, !0)
          },
          publishMailbox: YY => {
            XY.n.Rp(hb, YY, !0)
          },
          publishQuestGraph: YY => {
            XY.n.Rp(db, YY, !0)
          },
          publishForge: YY => {
            XY.n.Rp(Jb, YY, !0)
          },
          publishSmuggler: YY => {
            XY.n.Rp(Ql, YY, !0)
          },
          publishKeepersChair: YY => {
            XY.n.Rp(yl, YY, !0)
          },
          publishReachLog: YY => {
            XY.n.Rp(Zl, YY, !0)
          },
          publishLampLight: YY => {
            XY.n.Rp(Kl, YY, !0)
          },
          publishMagmaward: YY => {
            XY.n.Rp(Dl, YY, !0)
          },
          publishGlowtide: YY => {
            XY.n.Rp(Al, YY, !0)
          },
          publishGlowMeter: YY => {
            XY.n.Rp(ml, YY, !0)
          },
          publishHushWait: YY => {
            XY.n.Rp(rl, YY, !0)
          },
          publishPassage: YY => {
            XY.n.Rp(Hl, YY, !0)
          },
          publishTideCharts: YY => {
            XY.n.Rp(cl, YY, !0)
          },
          publishRegulars: YY => {
            XY.n.Rp(Ol, YY, !0)
          },
          publishHiddenWaters: YY => {
            XY.n.Rp(Nl, YY, !0)
          },
          publishDialogue: YY => {
            XY.n.Rp(sl, YY, !0)
          },
          publishAutographs: YY => {
            XY.n.Rp(Tl, YY, !0)
          },
          onDailyRewardStarted: YY => {
            dY.playSound(vY, YY.day === jY ? "trumpetFlare" : "chestOpen", .8, 1)
          },
          onDailyRewardCoinLanded: (YY, QY) => {
            dY.playSound(vY, "exp_collect", .35, 1 + .6 * YY / (QY - 1)), XY.n.Rp(Pb, YY === QY - 1)
          },
          onDailyRewardItemLanded: YY => {
            dY.playSound(vY, "pickUp", .6, 1 + .15 * YY)
          },
          onMailboxStarted: () => {
            dY.playSound(vY, "rpgMetalClick", .6, 1), dY.playSound(vY, "rpgBookFlip1", .7, 1)
          },
          onDailyRewardFinished: () => {
            dY.sendMessageToServer("skyblockDailyRewardDone", null)
          },
          journeyStorage: DB.m,
          requestTracking: YY => {
            dY.sendMessageToServer("skyblockQuestTrack", {
              questTrackId: YY
            })
          },
          requestDungeonEnter: (YY, QY) => {
            dY.sendMessageToServer("skyblockDungeonEnter", {
              dungeonEnterId: YY,
              dungeonEnterDifficulty: QY
            })
          },
          requestQuestJump: YY => {
            dY.sendMessageToServer(zY, {
              devQuestsAction: "jump",
              devQuestsQuestId: YY
            })
          },
          requestQuestArrive: (YY, QY) => {
            dY.sendMessageToServer(zY, {
              devQuestsAction: "arrive",
              devQuestsQuestId: YY,
              devQuestsCompletes: QY
            })
          },
          requestForge: YY => {
            let {
              blade: QY,
              guard: bY,
              handle: lY
            } = YY;
            dY.sendMessageToServer("skyblockForgeSword", {
              forgeBlade: QY,
              forgeGuard: bY,
              forgeHandle: lY
            })
          },
          requestDialogue: () => {
            dY.sendMessageToServer("skyblockQuestDialogue", null)
          },
          requestSmuggle: (YY, QY) => {
            dY.sendMessageToServer("skyblockSmugglerBuy", {
              smugglerDay: YY,
              smugglerSlot: QY
            })
          },
          requestKeepersChairAim: YY => {
            dY.sendMessageToServer("skyblockKeepersChairAim", {
              keepersChairAimIsland: YY
            })
          },
          requestReachLogOpen: () => {
            dY.sendMessageToServer("skyblockReachLogOpen", null)
          },
          requestLampLight: YY => {
            dY.sendMessageToServer("skyblockLampLightCommand", YY)
          },
          requestTravel: YY => {
            dY.sendMessageToServer("skyblockMapTravel", YY)
          }
        });
        let BY, VY, yY, ZY, CY, oY, DY, GY, AY, LY, rY, cY, wY, dY, gY = null;
        const iY = zB[null !== bY && void 0 !== bY ? bY : ""],
          tY = (YY, QY) => {
            null !== iY && void 0 !== iY && iY.raises(QY) && dY.setNametagOffset(YY, iY.rise)
          },
          NY = new xB({
            getLocalHookPosition: () => {
              const YY = IY.getLocalHook();
              return null !== YY && dY.checkValid(YY) ? dY.PD(YY) : null
            },
            playParticles: YY => {
              dY.playParticleEffect(YY)
            },
            vibrate: YY => {
              TY.h.play("fishBite", YY)
            },
            now: () => performance.now()
          }),
          IY = new fB({
            getLineOwner: YY => dY.checkValid(YY) ? dY.getLineOwner(YY) : null,
            isLocalPlayer: YY => dY.isLocalPlayer(YY),
            getHookPosition: YY => {
              const [QY, , bY] = dY.PD(YY);
              return [QY, bY]
            },
            isHushWaiting: () => {
              var YY;
              return "waiting" === (null === (YY = qY.hushWait.getSnapshot()) || void 0 === YY ? void 0 : YY.phase)
            },
            onCastLanded: (YY, QY) => {
              qY.tideCharts.castLanded(YY, QY)
            },
            onLocalHookSettled: () => {
              NY.onLocalHookSettled()
            },
            onLocalWaitEnded: YY => {
              NY.onLocalWaitEnded(YY)
            },
            now: () => performance.now()
          }),
          RY = new mB({
            now: () => performance.now(),
            playerPosition: () => dY.checkValid(vY) ? dY.PD(vY) : null,
            play: (YY, QY, bY, lY, HY, qY) => dY.playSound(vY, YY, QY, 1, {
              WY: bY,
              maxHearDist: lY,
              refDistance: HY
            }, qY)
          }),
          SY = new Map;
        let JY;
        return {
          plugins: {
            lavaParticles: (0, MY.c)(vY, (() => !RY.listsLava))
          },
          onCreate: YY => {
            dY = YY, gY = new rB.SkyblockEntityFacing(YY, iY ? tY : null), qY.portalTransit.resumeArrival(null !== bY && void 0 !== bY ? bY : null), (null !== bY && void 0 !== bY ? bY : HY) === HY && (JY = XY.n.subscribe("appManagerUpdated|menuStack", (YY => {
              const QY = (0, dB.C)(YY);
              "inventory" === (null === QY || void 0 === QY ? void 0 : QY.menu) && "Workbench" === QY.opt && "cross_to_hub" === qY.quests.getTrackedQuestId() && dY.sendMessageToServer("skyblockWorkbenchOpened", null)
            })));
            for (const [lY, HY] of Object.entries(null !== (QY = uY[null !== bY && void 0 !== bY ? bY : ""]) && void 0 !== QY ? QY : {})) {
              var QY;
              SY.set(lY, new wB({
                hasChunk: (QY, bY, lY) => YY.isBlockInLoadedChunk(QY, bY, lY),
                hK: (QY, bY, lY) => YY.blockIdToBlockName(YY.getBlockId(QY, bY, lY)),
                kZ: (QY, bY, lY, HY) => {
                  YY.kZ(QY, bY, lY, HY)
                },
                playParticles: QY => {
                  YY.playParticleEffect(QY)
                }
              }, HY))
            }
            wY = (0, PB.d)((YY => (0, jQ.h)(YY) ? (0, jQ.d)(YY) : null)), qY.resolveItemName = (QY, bY) => {
              const lY = YY.getItemStat(vY, QY, "displayName");
              return lY && "object" === typeof lY && "translationKey" in lY ? bY(lY.translationKey, (0, pH.q)(lY.params, eB.d.shown)) : "string" === typeof lY ? bY(lY) : QY
            }, qY.quests.notifications.onShown = YY => {
              "quest" === YY ? dY.playSound(vY, "magicAccent1", 1, 1) : "skillLevel" === YY ? dY.playSound(vY, "magicAccent1", 1, .6) : "landmark" === YY ? dY.playSound(vY, "trumpetFlare", 1, .6) : "npcNote" === YY ? dY.playSound(vY, "magicAccent2", .8, 1.1) : "started" === YY ? dY.playSound(vY, (0, yB.f)("bigDrumSwish"), 1, 1) : dY.playSound(vY, (0, yB.f)("rpgHandleSmallLeather"), 1, 1)
            }, qY.forge.onPartSelected = () => {
              dY.playSound(vY, "rpgMetalClick", .6, .9 + .2 * Math.random())
            }, qY.forge.onOpened = () => {
              ! function(YY) {
                YY.preloadSounds(ZB(4, !0).map((YY => YY.sound)))
              }(YY)
            }, qY.forge.onForgeStarted = (QY, bY, lY) => function(YY, QY, bY, lY, HY) {
              const vY = [],
                qY = [],
                BY = bY => {
                  const lY = YY.playSound(QY, bY.Jf ? (0, yB.f)(bY.sound) : bY.sound, bY.volume, bY.rate);
                  lY && (qY.push(lY), void 0 !== bY.cutAfter && vY.push(setTimeout((() => {
                    lY.fade(lY.getVolume(), 0, 300)
                  }), bY.cutAfter)))
                };
              for (const VY of ZB(bY, lY)) HY ? vY.push(setTimeout((() => {
                BY(VY)
              }), Math.max(0, VY.beat - VY.lead / VY.rate))) : VY.beat !== Wb && "magicAccent2" !== VY.sound && "trumpetFlare" !== VY.sound || BY(VY);
              return () => {
                for (const YY of vY) clearTimeout(YY);
                for (const YY of qY) YY.fade(YY.getVolume(), 0, 120)
              }
            }(YY, vY, QY, bY, lY), qY.smuggler.onBought = () => {
              (0, GB.c)(dY, vY)
            }, qY.compass.register(new FY(qY.map, !0)), qY.compass.register(new FY(qY.map, !1)), qY.compass.register(new KY(qY.map)), qY.compass.register(new eY((() => qY.quests.getSnapshot().compassTarget)));
            for (const bY of ["enemy", "npc"]) qY.compass.register(new xY(qY.map, bY, (QY => YY.checkValid(QY) ? YY.PD(QY) : void 0), (QY => YY.isAlive(QY))))
          },
          onAfterRender: (YY, QY) => {
            const bY = dY.checkValid(vY) ? dY.PD(vY) : null;
            qY.navigation.afterRender(bY, performance.now(), QY), qY.glowtide.afterRender(bY, QY.cameraHeading), qY.tideCharts.afterRender(bY), IY.afterRender()
          },
          onClose: () => {
            var YY, QY, bY, lY, HY, vY, pY, fY, oY, FY, xY, KY, eY, mY, PY;
            JY && XY.n.unsubscribe(JY), null === (YY = wY) || void 0 === YY || YY(), RY.dispose(), null === (QY = gY) || void 0 === QY || QY.dispose(), IY.dispose(), qY.dispose(), null === (bY = BY) || void 0 === bY || bY(), null === (lY = VY) || void 0 === lY || lY(), null === (HY = yY) || void 0 === HY || HY(), null === (vY = ZY) || void 0 === vY || vY(), null === (pY = CY) || void 0 === pY || pY(), null === (fY = DY) || void 0 === fY || fY(), null === (oY = undefined) || void 0 === oY || oY(), null === (FY = GY) || void 0 === FY || FY(), null === (xY = AY) || void 0 === xY || xY(), null === (KY = LY) || void 0 === KY || KY(), null === (eY = rY) || void 0 === eY || eY(), null === (mY = undefined) || void 0 === mY || mY(), null === (PY = cY) || void 0 === PY || PY()
          },
          onPlayerChangeBlock: (YY, QY, lY, HY, BY, VY) => {
            if (YY === vY && "Air" === VY) {
              const YY = dY.getClientOption(vY, "creative");
              qY.skills.predictBlock([QY, lY, HY], BY, YY);
              const VY = function(YY, QY) {
                  if ("hub" === QY || "farming_1" === QY || "mining_1" === QY) return !EY.has(YY) || "hub" !== QY && "mining_1" !== QY ? Object.hasOwn(WY, YY) ? WY[YY] : void 0 : OY
                }(BY, bY),
                yY = ("hub" === bY || "mining_1" === bY) && (fY.md.some((YY => YY === BY)) || Object.hasOwn(UY, BY) || "mining_1" === bY && "Block of Coal" === BY);
              YY || void 0 === VY && !yY || dY.kZ(QY, lY, HY, null !== VY && void 0 !== VY ? VY : OY)
            }
          },
          onPlayerAttackEntity: (YY, QY) => {
            if (YY !== vY || "Player" !== dY.getEntityType(QY)) return;
            const [bY, lY, HY] = dY.PD(QY);
            dY.burstParticlePreset("critical", [bY, lY + 1, HY], 10)
          },
          onChangeBlockFail: YY => {
            for (const {
                bY: QY
              }
              of YY) qY.skills.rejectBlock(QY)
          },
          onReceivedMessageFromServer: (YY, QY) => {
            if ("skyblockGatedPortal" === YY) {
              var bY;
              const [YY, lY] = QY;
              return void(null === (bY = SY.get(YY)) || void 0 === bY || bY.eZ(lY))
            }
            if ("skyblockDailyReward" === YY) return void qY.dailyReward.eZ(QY);
            if ("skyblockMailbox" === YY) return void qY.mailbox.eZ(QY);
            if ("skyblockPortalTransit" === YY) return void qY.portalTransit.eZ(QY);
            if ("skyblockLava" === YY) return void RY.eZ(QY);
            if ("skyblockForge" === YY) return void qY.forge.eZ(QY);
            if ("skyblockMagmaward" === YY) return void qY.magmaward.eZ(QY);
            if ("skyblockGlowtide" === YY) return void qY.glowtide.eZ(QY);
            if ("skyblockGlowMeter" === YY) return void qY.glowMeter.eZ(QY);
            if ("skyblockHushWait" === YY) return void qY.hushWait.eZ(QY);
            if ("skyblockPassage" === YY) {
              const YY = QY;
              return qY.passage.eZ(YY), qY.reachLog.receivePassagePhase(YY.passagePhase), LY ??= (0, mY.t)({
                id: "skyblockPassage",
                order: 5,
                labelKey: "skyblockGame:passageButton",
                icon: {
                  kind: "item",
                  name: "Moonfish"
                },
                panel: !0,
                onClick: qY.passage.show
              }), void qY.keepersChair.receivePassage({
                keepersChairPassagePhase: YY.passagePhase,
                keepersChairPassageNextPhase: YY.passageNextPhase,
                keepersChairPassageTurnsInMs: YY.passageTurnsInMs
              })
            }
            if ("skyblockTideCharts" === YY) {
              const YY = QY;
              return qY.tideCharts.eZ(YY), void(YY.tideCharts.length > 0 && (rY ??= (0, mY.t)({
                id: "skyblockTideCharts",
                order: 8,
                labelKey: "skyblockGame:tideChartsTitle",
                icon: {
                  kind: "item",
                  name: "Chunk Map"
                },
                panel: !0,
                onClick: qY.tideCharts.show
              })))
            }
            if (YY === sY.s) {
              var lY;
              const {
                hookId: YY,
                waiting: bY
              } = QY;
              return void IY.hookWaiting(YY, null !== (lY = null === bY || void 0 === bY ? void 0 : bY.remainingMs) && void 0 !== lY ? lY : null)
            }
            if ("skyblockBiteTell" === YY) return void NY.receiveTell(QY);
            if ("skyblockSmuggler" === YY) return void qY.smuggler.eZ(QY);
            if ("skyblockKeepersChair" === YY) return qY.keepersChair.eZ(QY), void qY.lampLight.setAtChair(qY.keepersChair.isAtChair());
            if ("skyblockLampLight" === YY) {
              const YY = QY;
              var HY;
              if (qY.lampLight.eZ(YY), YY.lampLightReleasing) AY ??= (0, mY.t)({
                id: "skyblockLampLightKeepCatches",
                order: 7,
                labelKey: "skyblockGame:lampLightKeepCatches",
                icon: {
                  kind: "item",
                  name: "Bucket"
                },
                onClick: () => {
                  qY.lampLight.setRelease(!1)
                }
              });
              else null === (HY = AY) || void 0 === HY || HY(), AY = void 0;
              return
            }
            if ("skyblockRegulars" === YY) return void qY.regulars.eZ(QY);
            if ("skyblockHiddenWaters" === YY) return void qY.hiddenWaters.eZ(QY);
            if ("skyblockReachLog" === YY) return qY.reachLog.eZ(QY), void(GY ??= (0, mY.t)({
              id: "skyblockReachLog",
              order: 6,
              labelKey: "skyblockGame:reachLogTitle",
              icon: {
                kind: "item",
                name: Cl
              },
              onClick: qY.reachLog.ask
            }));
            if ("skyblockBurrowDoor" === YY) {
              for (const [YY, bY, lY, HY] of QY) dY.kZ(YY, bY, lY, HY);
              return
            }
            if ("skyblockHud" === YY) qY.receiveHud(QY);
            else if ("skyblockMap" === YY) qY.map.eZ(QY);
            else if (YY === nY.e) qY.skills.eZ(QY);
            else if (YY === hY && "dialogue" === QY.kind) qY.dialogue.eZ(QY);
            else if (YY === hY) qY.quests.eZ(QY);
            else if ("skyblockDungeons" === YY) qY.dungeons.eZ(QY);
            else if ("sbCollections" === YY) qY.collections.eZ(QY);
            else if ("skyblockQuestGraph" === YY) qY.questGraph.eZ(QY);
            else {
              if ("skyblockAutographs" !== YY) return;
              qY.autographs.eZ(QY)
            }
            if (!VY && qY.map.getSnapshot().enabled) {
              const YY = (0, mY.t)({
                  id: "skyblockMap",
                  order: 3,
                  labelKey: "skyblockGame:map",
                  icon: {
                    kind: "item",
                    name: "Compass"
                  },
                  panel: !0,
                  onClick: qY.map.show
                }),
                QY = (0, aY.Q)(qY.map.show);
              VY = () => {
                YY(), QY()
              }
            }!yY && qY.skills.getSnapshot().enabled && (yY = (0, mY.t)({
              id: "skyblockSkills",
              order: 0,
              labelKey: "skyblockGame:skills",
              icon: {
                kind: "item",
                name: "Iron Sword"
              },
              panel: !0,
              onClick: qY.skills.show
            })), !DY && qY.collections.getSnapshot().enabled && (DY = (0, mY.t)({
              id: "skyblockCollections",
              order: 2.5,
              labelKey: "skyblockGame:collections",
              icon: {
                kind: "item",
                name: "Coal"
              },
              panel: !0,
              onClick: qY.collections.show
            })), !ZY && qY.quests.getSnapshot().enabled && (ZY = (0, mY.t)({
              id: "skyblockQuests",
              order: 1,
              labelKey: "skyblockGame:quests",
              icon: {
                kind: "item",
                name: "Book"
              },
              panel: !0,
              onClick: qY.quests.show
            })), !cY && qY.autographs.getSnapshot().enabled && (cY = (0, mY.t)({
              id: "skyblockAutographs",
              order: 5,
              labelKey: "skyblockGame:autographs",
              icon: {
                kind: "item",
                name: "Name Tag"
              },
              panel: !0,
              onClick: qY.autographs.show
            }));
            const vY = qY.dungeons.getSnapshot().enabled;
            var pY;
            (yY || ZY || vY) && oY !== vY && (oY = vY, null === (pY = CY) || void 0 === pY || pY(), CY = (0, mY.t)({
              id: "skyblockDungeons",
              order: 2,
              labelKey: "skyblockGame:dungeons",
              icon: {
                kind: "image",
                src: gB
              },
              disabled: !vY,
              panel: !0,
              onClick: qY.dungeons.show
            }));
            BY || (BY = (0, aY.X)((0, PY.createElement)(BB, {
              controller: qY
            }), {
              content: (0, PY.createElement)(VB, {
                controller: qY
              }),
              onClose: qY.close
            }))
          },
          AZ: () => {
            var YY;
            for (const QY of SY.values()) QY.AZ();
            RY.AZ(), null === (YY = gY) || void 0 === YY || YY.AZ(), qY.skills.AZ(), qY.quests.AZ(), qY.dailyReward.AZ(), qY.mailbox.AZ(), qY.map.AZ()
          }
        }
      }
  },
  66204: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => vY,
      g: () => HY
    });
    var lY = bY(446);
    const HY = (0, lY.Fb)([0, 0, -1]),
      vY = [{
        name: "S",
        bearing: (0, lY.Fb)([0, 0, 1])
      }, {
        name: "E",
        bearing: (0, lY.Fb)([-1, 0, 0])
      }, {
        name: "N",
        bearing: HY
      }, {
        name: "W",
        bearing: (0, lY.Fb)([1, 0, 0])
      }]
  },
  65752: (YY, QY, bY) => {
    function lY(YY, QY, bY) {
      const lY = new Set,
        HY = new ResizeObserver(bY),
        vY = () => {
          const QY = new Set(document.querySelectorAll(YY));
          let vY = !1;
          for (const YY of lY) QY.has(YY) || (HY.unobserve(YY), lY.delete(YY), vY = !0);
          for (const YY of QY) lY.has(YY) || (HY.observe(YY), qY.observe(YY, {
            attributes: !0,
            attributeFilter: ["class", "style"]
          }), lY.add(YY));
          vY && bY()
        },
        qY = new MutationObserver((QY => {
          QY.some((YY => "attributes" === YY.type)) && bY(), QY.some((QY => function(YY, QY, bY) {
            if ("childList" !== YY.type) return !1;
            for (const lY of YY.addedNodes)
              if (lY instanceof Element && (lY.matches(QY) || lY.querySelector(QY))) return !0;
            for (const lY of YY.removedNodes)
              if (lY instanceof Element)
                for (const YY of bY)
                  if (lY.contains(YY)) return !0;
            return !1
          }(QY, YY, lY))) && vY()
        }));
      qY.observe(document.body, {
        childList: !0,
        subtree: !0
      });
      for (const BY of QY) HY.observe(BY);
      return window.addEventListener("resize", bY), vY(), bY(), () => {
        HY.disconnect(), qY.disconnect(), window.removeEventListener("resize", bY)
      }
    }
    bY.d(QY, {
      b: () => lY
    })
  },
  66211: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => HY,
      e: () => vY
    });
    var lY = bY(66204);

    function HY(YY, QY, bY) {
      return [100 * (bY.mapMaxX - YY) / (bY.mapMaxX - bY.mapMinX), 100 * (QY - bY.mapMinZ) / (bY.mapMaxZ - bY.mapMinZ)]
    }

    function vY(YY, QY, bY, vY) {
      const [qY, BY] = HY(YY, QY, vY), VY = lY.g - bY;
      return {
        rotation: VY,
        transform: `rotate(${VY}rad) translate(-${qY}%, -${BY}%)`
      }
    }
  },
  12062: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => BY,
      h: () => VY
    });
    var lY = bY(16),
      HY = bY(1765),
      vY = bY(105);
    const qY = {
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

    function BY() {
      return (0, vY.isMobile)() && "function" === typeof navigator.vibrate
    }
    const VY = new class {
      constructor(YY) {
        this.deps = YY, this.lastAt = new Map, this.lastAnyAt = -1 / 0, this.playingUntil = -1 / 0, this.playingPriority = 0
      }
      play(YY, QY) {
        var bY;
        if (!this.deps.enabled()) return;
        const lY = qY[YY],
          HY = null !== QY && void 0 !== QY ? QY : lY.pattern;
        if (null === HY) return void console.warn("No vibration pattern for", YY);
        const vY = this.deps.now();
        vY - this.lastAnyAt < 40 && lY.priority < this.playingPriority || vY - (null !== (bY = this.lastAt.get(YY)) && void 0 !== bY ? bY : -1 / 0) < lY.minGapMs || vY < this.playingUntil && lY.priority < this.playingPriority || (this.lastAt.set(YY, vY), this.lastAnyAt = vY, this.playingUntil = vY + HY.reduce(((YY, QY) => YY + QY), 0), this.playingPriority = lY.priority, this.deps.vibrate(HY))
      }
    }({
      vibrate: YY => {
        navigator.vibrate([...YY])
      },
      now: () => performance.now(),
      enabled: () => BY() && lY.d.get("isTouchScreen") && lY.d.get("clientEscMenuOptions").vibration && !(0, HY.g)()
    })
  },
  41315: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => HY,
      h: () => vY
    });
    var lY = bY(64);
    class HY {
      constructor() {
        this.value = null, this.listeners = new Set
      }
      set(YY) {
        if (YY !== this.value) {
          this.value = YY;
          for (const YY of this.listeners) YY()
        }
      }
      claim(YY) {
        return this.set(YY), () => {
          this.value === YY && this.set(null)
        }
      }
      get() {
        return this.value
      }
      subscribe(YY) {
        return this.listeners.add(YY), () => {
          this.listeners.delete(YY)
        }
      }
    }

    function vY(YY) {
      const [QY, bY] = (0, lY.useState)((() => YY.get()));
      return (0, lY.useEffect)((() => (bY(YY.get()), YY.subscribe((() => {
        bY(YY.get())
      })))), [YY]), QY
    }
  },
  44706: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => oY
    });
    var lY = bY(912),
      HY = bY(44506);
    const vY = 1.2,
      qY = {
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
        kB: .5,
        BHY: !1
      },
      BY = {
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
        kB: .5,
        BHY: !1
      },
      VY = {
        physicsBodyDimensions: {
          width: lY.f.nf,
          height: lY.f.Mf
        },
        hitBoxDimensions: {
          width: lY.f.nf + .4,
          height: lY.f.Mf + .6
        },
        eyeHeight: lY.f.Mf * lY.f.playerEyeToHeightRatio,
        rideHeight: lY.f.Mf - .3,
        kB: .5,
        BHY: !1
      },
      yY = {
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
        kB: .5,
        BHY: !1
      },
      pY = {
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
        kB: .5,
        BHY: !1
      },
      ZY = {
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
        kB: .5,
        BHY: !1
      },
      fY = {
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
        kB: .5,
        BHY: !1
      },
      CY = {
        Player: {
          defaultName: "Player",
          physicsBodyDimensions: {
            width: lY.f.nf,
            height: lY.f.Mf
          },
          hitBoxDimensions: {
            width: lY.f.nf + .4,
            height: lY.f.Mf + .6
          },
          eyeHeight: lY.f.Mf * lY.f.playerEyeToHeightRatio,
          rideHeight: lY.f.Mf - .1,
          kB: HY.d.kB,
          BHY: !0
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
          kB: .5,
          BHY: !1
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
          kB: .5,
          BHY: !1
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
          kB: .5,
          BHY: !1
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
          kB: .5,
          BHY: !1
        },
        Camel: {
          modelScale: vY,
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
          kB: .5,
          BHY: !1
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
          kB: .5,
          BHY: !1
        },
        "Cave Golem": qY,
        "Draugr Zombie": {
          ...VY,
          defaultPose: "zombie"
        },
        "Draugr Skeleton": VY,
        "Frost Golem": qY,
        "Frost Zombie": {
          ...VY,
          defaultPose: "zombie"
        },
        "Frost Skeleton": VY,
        "Draugr Knight": {
          physicsBodyDimensions: {
            width: lY.f.nf,
            height: lY.f.Mf
          },
          hitBoxDimensions: {
            width: lY.f.nf + .4,
            height: 2.8
          },
          eyeHeight: 1.9,
          rideHeight: 1.8,
          kB: .5,
          BHY: !1
        },
        Wolf: yY,
        Bear: pY,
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
          kB: .5,
          BHY: !1
        },
        Stag: ZY,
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
          kB: .5,
          BHY: !1
        },
        Gorilla: fY,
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
          kB: .5,
          BHY: !1
        },
        "Draugr Huntress": VY,
        "Magma Golem": qY,
        "Spirit Golem": qY,
        "Spirit Wolf": yY,
        "Spirit Bear": pY,
        "Spirit Stag": ZY,
        "Spirit Gorilla": fY,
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
          kB: .5,
          BHY: !1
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
          kB: .5,
          BHY: !1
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
          kB: .5,
          BHY: !1
        },
        NPC: {
          physicsBodyDimensions: {
            width: lY.f.nf,
            height: lY.f.Mf
          },
          hitBoxDimensions: {
            width: lY.f.nf + .4,
            height: lY.f.Mf + .6
          },
          eyeHeight: lY.f.Mf * lY.f.playerEyeToHeightRatio,
          rideHeight: lY.f.Mf - .1,
          kB: .5,
          BHY: !1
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
          kB: .5,
          BHY: !1
        },
        "Bobino Musculino": {
          physicsBodyDimensions: {
            width: lY.f.nf,
            height: lY.f.Mf
          },
          hitBoxDimensions: {
            width: lY.f.nf + .4,
            height: lY.f.Mf + .6
          },
          eyeHeight: lY.f.Mf * lY.f.playerEyeToHeightRatio,
          rideHeight: lY.f.Mf - .1,
          kB: .5,
          BHY: !1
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
          kB: .5,
          BHY: !1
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
          kB: .5,
          BHY: !1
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
          kB: .5,
          BHY: !1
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
          kB: .5,
          BHY: !1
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
          kB: .5,
          BHY: !1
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
          kB: .5,
          BHY: !1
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
          kB: .5,
          BHY: !1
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
          kB: .5,
          BHY: !1
        },
        Zombie: {
          ...VY,
          defaultPose: "zombie"
        },
        Skeleton: VY,
        Mummy: {
          ...VY,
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
          kB: .5,
          BHY: !1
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
          kB: .5,
          BHY: !1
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
          kB: .5,
          BHY: !1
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
          kB: .5,
          BHY: !1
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
          kB: .5,
          BHY: !1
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
          kB: .5,
          BHY: !1
        },
        "Iron Guardian": BY,
        "Gold Guardian": BY,
        "Diamond Guardian": BY,
        "Moonstone Guardian": BY,
        "Iron Goofy Golem": BY,
        "Gold Goofy Golem": BY,
        "Diamond Goofy Golem": BY,
        "Moonstone Goofy Golem": BY,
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
          kB: .5,
          BHY: !1
        }
      };

    function oY(YY) {
      return CY[YY]
    }
  },
  42349: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => lY
    });
    const lY = {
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
  41237: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => HY,
      e: () => lY
    });
    const lY = "skyblockSkills",
      HY = "skills_test_gym"
  },
  66223: (YY, QY, bY) => {
    var lY = {
      "./combat_1.png": 66229,
      "./dungeon_crumbling_crypt.png": 66236,
      "./dungeon_frozen_hollow.png": 66245,
      "./dungeon_wildwood_grove.png": 66250,
      "./dungeons.png": 66254,
      "./farming_1.png": 66263,
      "./fishing_1.png": 66269,
      "./hub.png": 66273,
      "./island.png": 66275,
      "./mining_1.png": 66278,
      "./mining_1_bridge.png": 66286,
      "./mining_1_gallery.png": 66295,
      "./mining_1_hollow.png": 66303,
      "./mining_1_village.png": 66312
    };

    function HY(YY) {
      var QY = vY(YY);
      return bY(QY)
    }

    function vY(YY) {
      if (!bY.o(lY, YY)) {
        var QY = new Error("Cannot find module '" + YY + "'");
        throw QY.code = "MODULE_NOT_FOUND", QY
      }
      return lY[YY]
    }
    HY.keys = function() {
      return Object.keys(lY)
    }, HY.resolve = vY, YY.exports = HY, HY.id = 66223
  },
  66229: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/combat_1.72ac23641446e4f80923.png"
  },
  66236: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/dungeon_crumbling_crypt.39389aef74bd36e64180.png"
  },
  66245: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/dungeon_frozen_hollow.042bf06d2cfd2c68c7e6.png"
  },
  66250: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/dungeon_wildwood_grove.d5115bf7a4d3fc811ff4.png"
  },
  66254: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/dungeons.6836b40c30687755a545.png"
  },
  66263: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/farming_1.88c6a10630aed3ef8195.png"
  },
  66269: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/fishing_1.c63e97744abce5bb9af7.png"
  },
  66273: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/hub.2531ead8f8a327f34b1c.png"
  },
  66275: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/island.205bb9973a65f87b60a3.png"
  },
  66278: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/mining_1.98c7a7e3424532a89b98.png"
  },
  66286: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/mining_1_bridge.65d4e676030492359993.png"
  },
  66295: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/mining_1_gallery.f9f2baffc0a921cd9ffe.png"
  },
  66303: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/mining_1_hollow.82ed2e9c753519918230.png"
  },
  66312: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/mining_1_village.855cb5fdab046ca65e04.png"
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);