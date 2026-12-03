export const id = 229;
export const ids = [229];
export const modules = {
  42335: (II, RI, sI) => {
    sI.d(RI, {
      c: () => eI,
      d: () => QI
    });
    var WI = sI(41668);
    const QI = {
        now: () => performance.now(),
        after: (II, RI) => {
          const sI = setTimeout(RI, II);
          return () => {
            clearTimeout(sI)
          }
        }
      },
      TI = WI.d / WI.k * 1e3 + 200;
    class eI {
      constructor(II, RI, sI) {
        this.send = II, this.isSuspended = RI, this.clock = sI, this.sentAt = [], this.GO = [], this.cancelFlush = null
      }
      push(II, RI) {
        const sI = (0, WI.l)(II, RI);
        null !== sI && (0 !== this.GO.length || this.isSuspended() || !this.canSend() ? this.GO.length >= 100 ? console.warn(`Dropping game message ${JSON.stringify(II)}: 100 are already waiting to be sent`) : (this.GO.push({
          message: sI,
          heldAt: this.clock.now()
        }), this.scheduleFlush()) : this.sendNow(sI))
      }
      clear() {
        this.GO.length = 0, null !== this.cancelFlush && (this.cancelFlush(), this.cancelFlush = null)
      }
      canSend() {
        return this.sentAt.length < WI.d || this.clock.now() - this.sentAt[0] >= TI
      }
      sendNow(II) {
        this.sentAt.push(this.clock.now()), this.sentAt.length > WI.d && this.sentAt.shift(), this.send(II)
      }
      dropIfExpired() {
        if (0 === this.GO.length || this.clock.now() - this.GO[0].heldAt <= WI.g) return;
        const II = this.GO.map((II => {
          let {
            message: RI
          } = II;
          return RI.DO
        }));
        this.GO.length = 0, console.warn(`Dropping ${II.length} game messages, the oldest held over ${WI.g} ms: ${JSON.stringify(II)}`)
      }
      scheduleFlush() {
        if (null !== this.cancelFlush) return;
        const II = this.isSuspended() ? 250 : this.sentAt[0] + TI - this.clock.now();
        this.cancelFlush = this.clock.after(II, (() => {
          for (this.cancelFlush = null, this.dropIfExpired(); this.GO.length > 0 && !this.isSuspended() && this.canSend();) {
            const II = this.GO[0];
            this.GO.shift(), this.sendNow(II.message)
          }
          this.GO.length > 0 && this.scheduleFlush()
        }))
      }
    }
  },
  41887: (II, RI, sI) => {
    sI.d(RI, {
      d: () => TI,
      g: () => QI
    });
    const WI = new Map;

    function QI(II, RI) {
      WI.set(II, RI)
    }

    function TI(II) {
      return II ? WI.get(II) : void 0
    }
  },
  43022: (II, RI, sI) => {
    sI.d(RI, {
      c: () => QI
    });
    var WI = sI(41397);

    function QI(II, RI, sI) {
      var QI, TI, eI, gI, MI, OI, lI;
      const AI = (0, WI.b)(II, RI, sI[0], sI[1], sI[2]),
        cI = AI ? null !== (QI = AI.textCell) && void 0 !== QI ? QI : AI.rect.anchor : sI,
        zI = RI(cI[0], cI[1], cI[2]);
      return {
        pos: [sI[0], sI[1], sI[2]],
        noticeboardSpan: AI && {
          width: AI.rect.width,
          height: AI.rect.height
        },
        text: null !== (TI = null === zI || void 0 === zI || null === (eI = zI.persisted) || void 0 === eI || null === (gI = eI.shared) || void 0 === gI ? void 0 : gI.text) && void 0 !== TI ? TI : "",
        textSize: null !== (MI = null === zI || void 0 === zI || null === (OI = zI.persisted) || void 0 === OI || null === (lI = OI.shared) || void 0 === lI ? void 0 : lI.textSize) && void 0 !== MI ? MI : null
      }
    }
  },
  41709: (II, RI, sI) => {
    function WI(II) {
      switch (II.kind) {
        case void 0:
        case "flatEmissive":
          return !1;
        case "chevronPath":
        case "furnaceFire":
          return !0
      }
    }
    sI.d(RI, {
      e: () => QI,
      i: () => TI,
      l: () => WI
    });
    const QI = 4,
      TI = 3
  },
  42390: (II, RI, sI) => {
    sI.d(RI, {
      d: () => QI,
      h: () => TI
    });
    var WI = sI(421);
    const QI = new Set(["bedwars", "bridgeBattle", "buildAFactory2", "carDash", "classic", "clutch", "containmentBreach", "cooking", "defusal", "frontline", "goalRush", "greenville", "hideseek", "luckyBedwars", "murderMystery", "ninetyNineNights", "oneBlock", "plots", "pvpCiv", "secretSanta", "shooting", "skyIslands", "skyblock", "snowballForts", "tsunami"]);
    class TI {
      constructor(II) {
        this.importGame = II, this.loads = new Map, this.loaded = new Map
      }
      load(II) {
        const RI = (0, WI.gc)(II);
        if (!QI.has(RI)) return Promise.resolve(void 0);
        let sI = this.loads.get(RI);
        return sI || (sI = this.importGame(RI).then((II => {
          const sI = II.default;
          if ("function" !== typeof sI) throw new Error(`${RI}'s client code has no default-exported factory`);
          return this.loaded.set(RI, sI), sI
        })).catch((II => {
          throw this.loads.delete(RI), II
        })), this.loads.set(RI, sI)), sI
      }
      loadedFactory(II) {
        const RI = (0, WI.gc)(II);
        if (!QI.has(RI)) return;
        const sI = this.loaded.get(RI);
        if (!sI) throw new Error(`${RI}'s client code started before it loaded`);
        return sI
      }
    }
  },
  42384: (II, RI, sI) => {
    function WI(II, RI) {
      return Object.values({
        ...II,
        ...RI
      }).filter((II => null !== II))
    }
    sI.d(RI, {
      e: () => WI
    })
  },
  43025: (II, RI, sI) => {
    sI.d(RI, {
      e: () => eI
    });
    var WI = sI(11395),
      QI = sI(36625),
      TI = sI(5214);

    function eI(II) {
      if (II === WI.d) return 0;
      const RI = (0, TI.d)(II);
      if (void 0 !== RI && RI <= QI.MAX_BLOCK_ID) return RI;
      const sI = (0, TI.d)(II.split("|")[0]);
      if (void 0 !== sI && sI <= QI.MAX_BLOCK_ID && (0, QI.rootMetaDescOf)(sI) === II) return sI;
      throw new Error(`Invalid block name. You sent ${II}. The only valid block names are 'Air' and those contained within the blockMetadata.ts file`)
    }
  },
  42448: (II, RI, sI) => {
    sI.d(RI, {
      e: () => QI
    });
    var WI = sI(30);
    class QI {
      constructor(II) {
        this.screen = II, this.hidesHud = !1
      }
      show(II, RI) {
        this.screen.setFade(II.colour, II.alpha), this.screen.setLetterbox(!0 === RI.letterbox, II.alpha < 1), this.setHudHidden(!0 === RI.hideHud)
      }
      clear() {
        this.screen.clear(), this.setHudHidden(!1)
      }
      setHudHidden(II) {
        this.hidesHud !== II && (this.hidesHud = II, WI.b.set({
          isUiHiddenByCamera: II
        }))
      }
    }
  },
  42440: (II, RI, sI) => {
    sI.d(RI, {
      b: () => TI,
      d: () => QI
    });
    var WI = sI(39836);

    function QI(II) {
      var RI;
      const sI = "default" === II.mode ? "movement" : null !== (RI = II.playerFacing) && void 0 !== RI ? RI : "movement";
      return "cursor" === sI ? {
        facing: sI,
        mouseTurns: null
      } : {
        facing: sI,
        mouseTurns: "default" !== II.mode && void 0 !== II.playerLook ? "look" : "view"
      }
    }

    function TI(II, RI, sI, QI, TI, eI) {
      return eI.jB = 0, eI.YB = 0, eI.pointedAt = void 0, void 0 !== QI ? TI ? (eI.pointedAt = QI, II) : (0, WI.t)(QI.heading) : TI ? (eI.jB = RI, eI.YB = sI, II) : (0, WI.t)(II + RI)
    }
  },
  42414: (II, RI, sI) => {
    sI.d(RI, {
      e: () => uI
    });
    var WI = sI(42423),
      QI = sI(39836),
      TI = sI(40126);

    function eI(II, RI, sI, WI) {
      if (!(WI > 0)) return RI;
      const QI = RI > II ? Math.min(RI, II + sI / WI) : Math.max(RI, II - sI / WI);
      return Math.abs(RI - QI) < 1e-9 ? RI : QI
    }
    class gI {
      constructor() {
        this.phase = null, this.outMs = 0, this.holdMs = 0, this.inMs = 0, this.uB = 0, this.sinceTurnMs = 1 / 0, this.clearMs = 1 / 0, this.waiting = null, this.screen = {
          colour: WI.g,
          alpha: 0
        }
      }
      getScreen() {
        return this.screen
      }
      fadeOut(II) {
        !this.isGoingOut() && this.sinceTurnMs < WI.l.minFadeTurnMs ? this.waiting = {
          turn: "out",
          transition: II
        } : (this.waiting = null, this.startOut(II))
      }
      fadeIn(II) {
        this.isGoingOut() ? this.sinceTurnMs < WI.l.minFadeTurnMs ? this.waiting = {
          turn: "in",
          minMs: II
        } : (this.waiting = null, this.startIn(II)) : this.waiting = null
      }
      advance(II) {
        const RI = this.waiting;
        if (null === RI) return this.step(II);
        const sI = WI.l.minFadeTurnMs - this.sinceTurnMs;
        if (sI > II) return this.step(II);
        const QI = this.step(sI);
        return this.waiting = null, "out" === RI.turn ? this.startOut(RI.transition) : this.startIn(RI.minMs), this.step(II - sI) || QI
      }
      isGoingOut() {
        return "out" === this.phase || "hold" === this.phase
      }
      startOut(II) {
        ("in" === this.phase || null === this.phase && this.clearMs < WI.l.minFadeTurnMs) && (this.sinceTurnMs = 0), this.phase = "out", 0 === this.screen.alpha && (this.screen.colour = II.colour), this.outMs = II.outMs, this.holdMs = II.holdMs, this.inMs = II.inMs
      }
      startIn(II) {
        this.isGoingOut() && (this.sinceTurnMs = 0), this.phase = "in", this.inMs = Math.max(II, this.inMs)
      }
      step(II) {
        const RI = this.screen;
        this.sinceTurnMs += II, null === this.phase && (this.clearMs += II);
        let sI = !1,
          QI = II;
        if ("out" === this.phase) {
          const WI = (1 - RI.alpha) * this.outMs;
          if (RI.alpha = eI(RI.alpha, 1, II, this.outMs), RI.alpha < 1) return !1;
          this.phase = "hold", this.uB = 0, QI = Math.max(0, II - WI), sI = !0
        }
        let TI = II;
        if ("hold" === this.phase) {
          this.uB += QI;
          const II = Math.min(this.uB - this.holdMs, this.sinceTurnMs - WI.l.minFadeTurnMs);
          if (II < 0 || sI) return sI;
          this.phase = "in", this.sinceTurnMs = II, TI = II
        }
        return "in" === this.phase && (RI.alpha = eI(RI.alpha, 0, TI, this.inMs), RI.alpha <= 0 && (this.phase = null, this.clearMs = 0)), sI
      }
    }
    var MI = sI(42398),
      OI = sI(42432),
      lI = sI(2399),
      AI = sI(39737);

    function cI(II, RI) {
      for (let sI = 0; sI < RI.length; sI++) RI[sI] = II[sI]
    }

    function zI(II, RI) {
      var sI;
      return null !== (sI = II.fov) && void 0 !== sI ? sI : RI.getDefaultFov()
    }

    function JI(II, RI, sI, WI, QI) {
      const TI = 2 / WI,
        eI = Math.exp(-TI * QI);
      for (let gI = 0; gI < II.length; gI++) {
        const WI = II[gI] - sI[gI],
          MI = (RI[gI] + TI * WI) * QI;
        II[gI] = sI[gI] + (WI + MI) * eI, RI[gI] = (RI[gI] - TI * MI) * eI
      }
    }
    class qI {
      constructor(II, RI, sI, WI) {
        var TI, eI, gI, MI, OI;
        this.settings = II, this.FA = RI, this.targets = sI, this.base = void 0, this.closestDistance = void 0, this.furthestDistance = void 0, this.goal = void 0, this.framedTargets = !1, this.smoothed = [0, 0, 0, 0, 0, 0], this.qX = [0, 0, 0, 0, 0, 0], this.started = !1, this.angles = {
          heading: 0,
          pitch: 0
        }, this.points = [], this.forward = [0, 0, 0], this.base = {
          heading: (0, QI.t)((0, lI.l)(null !== (TI = II.viewHeading) && void 0 !== TI ? TI : 0)),
          pitch: (0, QI.g)((0, lI.l)(null !== (eI = II.viewElevation) && void 0 !== eI ? eI : 45))
        }, this.closestDistance = null !== (gI = II.closestDistance) && void 0 !== gI ? gI : Math.min(6, null !== (MI = II.furthestDistance) && void 0 !== MI ? MI : 1 / 0), this.furthestDistance = null !== (OI = II.furthestDistance) && void 0 !== OI ? OI : Math.max(64, this.closestDistance);
        const AI = (0, QI.f)(this.base.heading, this.base.pitch, this.forward),
          cI = WI.position,
          zI = this.closestDistance;
        this.goal = [cI[0] + AI[0] * zI, cI[1] + AI[1] * zI, cI[2] + AI[2] * zI, zI, this.base.heading, this.base.pitch]
      }
      update(II, RI, sI) {
        var WI, TI;
        this.placeGoal(null !== (WI = this.settings.fov) && void 0 !== WI ? WI : this.FA.getBaseFov()), this.goal[4] = (0, QI.x)(this.smoothed[4], this.base.heading), this.goal[5] = this.base.pitch;
        const eI = null !== (TI = this.settings.smoothMs) && void 0 !== TI ? TI : 400;
        !this.started || eI < 1 ? (cI(this.goal, this.smoothed), this.qX.fill(0), this.started = !0) : JI(this.smoothed, this.qX, this.goal, eI, II), this.angles.heading = this.smoothed[4], this.angles.pitch = (0, QI.g)(this.smoothed[5]), RI.apply(this.angles, sI);
        const gI = (0, QI.f)(sI.heading, sI.pitch, this.forward);
        for (let QI = 0; QI < 3; QI++) sI.position[QI] = this.smoothed[QI] - gI[QI] * this.smoothed[3];
        sI.fov = zI(this.settings, this.FA)
      }
      continueFrom(II) {
        II instanceof qI && (cI(II.goal, this.goal), cI(II.smoothed, this.smoothed), cI(II.qX, this.qX), this.framedTargets = II.framedTargets, this.started = II.started)
      }
      reset() {
        this.qX.fill(0), this.started = !1
      }
      placeGoal(II) {
        var RI;
        let sI = 0;
        for (const lI of this.settings.targets) {
          const II = this.targets.currentAimPoint(lI);
          II && (0, MI.i)(II, this.pointAt(sI++))
        }
        if (sI > 0) this.framedTargets = !0;
        else if (!this.framedTargets) {
          const II = this.targets.aimPoint(this.FA.localPlayerId);
          II && (0, MI.i)(II, this.pointAt(sI++))
        }
        const WI = this.goal;
        if (0 === sI) return void(WI[3] = this.withinDistances(WI[3]));
        for (let MI = 0; MI < 3; MI++) {
          let II = 1 / 0,
            RI = -1 / 0;
          for (let WI = 0; WI < sI; WI++) II = Math.min(II, this.points[WI][MI]), RI = Math.max(RI, this.points[WI][MI]);
          WI[MI] = (II + RI) / 2
        }
        let QI = 0;
        for (let MI = 0; MI < sI; MI++) {
          const II = this.points[MI];
          QI = Math.max(QI, Math.hypot(II[0] - WI[0], II[1] - WI[1], II[2] - WI[2]))
        }
        const TI = Math.tan((0, lI.l)(II) / 2),
          eI = Math.atan(TI * (!0 === this.settings.letterbox ? AI.g : 1)),
          gI = Math.atan(TI * this.FA.getAspectRatio()),
          OI = (QI + (null !== (RI = this.settings.padding) && void 0 !== RI ? RI : 2)) / Math.sin(Math.min(eI, gI));
        WI[3] = this.withinDistances(OI)
      }
      withinDistances(II) {
        return Math.min(this.furthestDistance, Math.max(this.closestDistance, II))
      }
      pointAt(II) {
        return II === this.points.length && this.points.push([0, 0, 0]), this.points[II]
      }
    }
    class XI {
      constructor(II) {
        this.limits = II, this.yawOffset = 0, this.pitchOffset = 0, this.eX = 0, this.pointedAt = null
      }
      continueFrom(II) {
        this.limits && (this.yawOffset = II.yawOffset, this.pitchOffset = II.pitchOffset, this.eX = II.eX)
      }
      update(II, RI) {
        const sI = this.limits;
        if (!sI) return;
        const WI = Number.isFinite(RI.jB) ? RI.jB : 0,
          QI = Number.isFinite(RI.YB) ? RI.YB : 0;
        if (RI.pointedAt) this.eX = 0, this.pointedAt = {
          heading: RI.pointedAt.heading,
          pitch: RI.pointedAt.pitch
        };
        else if (0 !== WI || 0 !== QI) this.eX = 0, this.yawOffset += WI, this.pitchOffset += QI;
        else {
          const RI = Math.max(0, this.eX + II - 200) - Math.max(0, this.eX - 200);
          if (this.eX += II, void 0 !== sI.returnMs && RI > 0) {
            const II = sI.returnMs > 0 ? Math.exp(-3 * RI / sI.returnMs) : 0;
            this.yawOffset *= II, this.pitchOffset *= II
          }
        }
        this.clampOffsets(sI)
      }
      clampOffsets(II) {
        if (II.maxYaw >= 180) this.yawOffset = (0, QI.u)(0, this.yawOffset);
        else {
          const RI = (0, lI.l)(II.maxYaw);
          this.yawOffset = Math.max(-RI, Math.min(RI, this.yawOffset))
        }
        const RI = (0, lI.l)(II.maxPitch);
        this.pitchOffset = Math.max(-RI, Math.min(RI, this.pitchOffset))
      }
      apply(II, RI) {
        this.pointedAt && this.limits && (this.yawOffset = (0, QI.u)(II.heading, this.pointedAt.heading), this.pitchOffset = this.pointedAt.pitch - II.pitch, this.pointedAt = null, this.clampOffsets(this.limits));
        const sI = (0, QI.g)(II.pitch + this.pitchOffset);
        this.pitchOffset = sI - II.pitch, RI.heading = (0, QI.t)(II.heading + this.yawOffset), RI.pitch = sI
      }
      unapply(II, RI) {
        RI.heading = (0, QI.t)(II.heading - this.yawOffset), RI.pitch = (0, QI.g)(II.pitch - this.pitchOffset)
      }
    }
    const wI = 1e-6;

    function EI(II) {
      return Math.sqrt(II[0] * II[0] + II[1] * II[1] + II[2] * II[2])
    }

    function kI(II, RI, sI, WI, QI) {
      const TI = QI * QI,
        eI = TI * QI;
      return (2 * eI - 3 * TI + 1) * II + (eI - 2 * TI + QI) * RI + (-2 * eI + 3 * TI) * sI + (eI - TI) * WI
    }

    function bI(II, RI, sI, WI, QI) {
      const TI = QI * QI;
      return (6 * TI - 6 * QI) * II + (3 * TI - 4 * QI + 1) * RI + (-6 * TI + 6 * QI) * sI + (3 * TI - 2 * QI) * WI
    }

    function xI(II, RI) {
      const sI = RI[0] - II[0],
        WI = RI[1] - II[1],
        QI = RI[2] - II[2];
      return Math.sqrt(sI * sI + WI * WI + QI * QI)
    }

    function SI(II, RI, sI, WI, QI, TI) {
      for (let eI = 0; eI < 3; eI++) TI[eI] = QI ? II[eI] * WI : sI[eI] - RI[eI];
      return QI && function(II, RI) {
        const sI = EI(II);
        if (sI > RI) {
          const WI = RI / sI;
          II[0] *= WI, II[1] *= WI, II[2] *= WI
        }
      }(TI, 3 * xI(RI, sI)), TI
    }

    function HI(II, RI, sI, WI) {
      for (let QI = 0; QI < 3; QI++) WI[QI] = 6 * (RI[QI] - II[QI]) - 2 * sI[QI];
      if (EI(WI) < wI)
        for (let QI = 0; QI < 3; QI++) WI[QI] = RI[QI] - II[QI];
      return WI
    }

    function pI(II, RI) {
      return [2 * RI[0] - II[0], 2 * RI[1] - II[1], 2 * RI[2] - II[2]]
    }

    function vI(II, RI, sI, WI, QI, TI, eI) {
      if (!TI && !eI) return 0;
      const gI = TI ? II : 2 * RI - sI,
        MI = eI ? sI : 2 * RI - II,
        OI = TI ? WI : QI,
        lI = eI ? QI : WI,
        AI = (RI - gI) / OI,
        cI = (MI - RI) / lI;
      if (AI * cI <= 0) return 0;
      const zI = (MI - gI) / (OI + lI),
        JI = 3 * Math.min(Math.abs(AI), Math.abs(cI));
      return Math.max(-JI, Math.min(JI, zI))
    }

    function KI(II, RI, sI, WI, QI, TI, eI) {
      const {
        u: gI,
        segmentMs: MI
      } = II;
      if (!II.curved) return sI + (WI - sI) * gI;
      return kI(sI, vI(RI, sI, WI, II.beforeMs, MI, TI, !0) * MI, WI, vI(sI, WI, QI, MI, II.afterMs, !0, eI) * MI, gI)
    }

    function rI(II) {
      return Math.abs(II.pitch) >= QI.c
    }
    class dI {
      constructor(II, RI, sI, WI, QI) {
        this.nodes = II, this.prevNodes = sI, this.nextNodes = WI, this.tangents = void 0, this.derivative = [0, 0, 0], this.beforeAngles = {
          heading: 0,
          pitch: 0
        }, this.fromAngles = {
          heading: 0,
          pitch: 0
        }, this.toAngles = {
          heading: 0,
          pitch: 0
        }, this.afterAngles = {
          heading: 0,
          pitch: 0
        }, this.borrowedAngles = {
          heading: 0,
          pitch: 0
        }, this.tangents = II.map(((II, sI) => this.nodeTangent(RI, QI, sI)))
      }
      sample(II, RI, sI) {
        const {
          index: WI,
          toIndex: TI,
          segmentMs: eI,
          curved: gI
        } = II, MI = this.fromAngles, OI = this.toAngles, lI = this.nodeAngles(WI, sI.position, RI, MI), AI = this.nodeAngles(TI, sI.position, RI, OI);
        if (eI > 0 && "aim" !== lI && "aim" !== AI && this.liveTangent(II, MI)) return sI.heading = (0, QI.t)(MI.heading), void(sI.pitch = MI.pitch);
        if ("none" === lI && "none" === AI) return;
        !gI && eI > 0 && ("tangent" === lI && this.liveTangent(II, MI), "tangent" === AI && this.liveTangent(II, OI)), "none" === lI ? (0, QI.h)(OI, MI) : "none" === AI && (0, QI.h)(MI, OI);
        const cI = gI && II.beforeIndex >= 0 && "none" !== this.nodeAngles(II.beforeIndex, sI.position, RI, this.beforeAngles),
          zI = gI && II.afterIndex >= 0 && "none" !== this.nodeAngles(II.afterIndex, sI.position, RI, this.afterAngles),
          JI = (0, QI.x)(MI.heading, OI.heading),
          qI = KI(II, cI ? (0, QI.x)(MI.heading, this.beforeAngles.heading) : 0, MI.heading, JI, zI ? (0, QI.x)(JI, this.afterAngles.heading) : 0, cI, zI);
        sI.heading = (0, QI.t)(qI), sI.pitch = (0, QI.g)(KI(II, this.beforeAngles.pitch, MI.pitch, OI.pitch, this.afterAngles.pitch, cI, zI))
      }
      nodeAngles(II, RI, sI, WI) {
        const QI = this.rawNodeAngles(II, RI, sI, WI);
        return "none" !== QI && rI(WI) && !this.borrowHeading(this.prevNodes[II], RI, sI, WI) && this.borrowHeading(this.nextNodes[II], RI, sI, WI), QI
      }
      borrowHeading(II, RI, sI, WI) {
        const QI = this.borrowedAngles;
        return !(II < 0 || "none" === this.rawNodeAngles(II, RI, sI, QI) || rI(QI)) && (WI.heading = QI.heading, !0)
      }
      rawNodeAngles(II, RI, sI, WI) {
        const TI = this.nodes[II].keyframe;
        if (TI.lookDirection) return (0, QI.j)(TI.lookDirection, WI), "aim";
        if (void 0 !== TI.lookAt) {
          const II = sI(TI.lookAt);
          if (II) return (0, QI.r)(RI, II, WI), "aim"
        }
        const eI = this.tangents[II];
        return eI ? ((0, QI.h)(eI, WI), "tangent") : "none"
      }
      liveTangent(II, RI) {
        const sI = this.nodes[II.index].position,
          WI = this.nodes[II.toIndex].position,
          TI = this.derivative;
        for (let QI = 0; QI < 3; QI++) TI[QI] = bI(sI[QI], II.fromTangent[QI], WI[QI], II.toTangent[QI], II.u);
        return EI(TI) > 1e-9 ? ((0, QI.j)(TI, RI), !0) : !(xI(sI, WI) < wI) && ((0, QI.j)(HI(sI, WI, II.u < .5 ? II.toTangent : II.fromTangent, TI), RI), !0)
      }
      nodeTangent(II, RI, sI) {
        var WI;
        const TI = II[sI];
        if (EI(TI) > 1e-9) return (0, QI.j)(TI, {
          heading: 0,
          pitch: 0
        });
        const eI = null !== (WI = this.restDirectionTo(sI, sI + 1, II, RI)) && void 0 !== WI ? WI : this.restDirectionTo(sI, sI - 1, II, RI);
        return eI ? (0, QI.j)(eI, {
          heading: 0,
          pitch: 0
        }) : null
      }
      restDirectionTo(II, RI, sI, WI) {
        const QI = this.nodes[II],
          TI = this.nodes[RI];
        if (!TI || xI(QI.position, TI.position) < wI) return null;
        const [eI, gI] = RI > II ? [QI, TI] : [TI, QI], MI = SI(sI[RI], eI.position, gI.position, gI.timeMs - eI.timeMs, WI, [0, 0, 0]);
        return HI(eI.position, gI.position, MI, [0, 0, 0])
      }
    }

    function jI(II, RI) {
      const sI = II.lookDirection || RI.lookDirection ? function(II, RI) {
        if (!II || !RI) return II === RI;
        const sI = EI(II),
          WI = EI(RI);
        return Math.hypot(II[0] / sI - RI[0] / WI, II[1] / sI - RI[1] / WI, II[2] / sI - RI[2] / WI) < wI
      }(II.lookDirection, RI.lookDirection) : (WI = II.lookAt, QI = RI.lookAt, "object" !== typeof WI || "object" !== typeof QI ? WI === QI : xI(WI, QI) < wI);
      var WI, QI;
      return xI(II.position, RI.position) < wI && II.fov === RI.fov && sI
    }
    class nI {
      constructor(II, RI, sI) {
        if (this.smooth = RI, this.nodes = void 0, this.velocities = void 0, this.prevNodes = void 0, this.nextNodes = void 0, this.prevGaps = void 0, this.nextGaps = void 0, this.loopMs = void 0, this.aim = void 0, this.segment = {
            index: 0,
            toIndex: 0,
            u: 0,
            segmentMs: 0,
            curved: !1,
            beforeIndex: -1,
            afterIndex: -1,
            beforeMs: 0,
            afterMs: 0,
            fromTangent: [0, 0, 0],
            toTangent: [0, 0, 0]
          }, 0 === II.length) throw new Error("A camera path needs at least one keyframe");
        for (let TI = 1; TI < II.length; TI++)
          if (!(II[TI].timeMs > II[TI - 1].timeMs)) throw new Error("Camera path keyframe times must strictly increase");
        this.nodes = II.map((II => {
          var RI;
          return {
            timeMs: II.timeMs,
            position: [...II.position],
            keyframe: II,
            easing: (0, TI.t)(null !== (RI = II.easing) && void 0 !== RI ? RI : "linear")
          }
        }));
        const WI = this.nodes[0],
          QI = this.nodes[this.nodes.length - 1],
          eI = sI && this.nodes.length > 1;
        eI && !jI(WI.keyframe, QI.keyframe) && this.nodes.push({
          ...WI,
          timeMs: QI.timeMs + (QI.timeMs - WI.timeMs) / (this.nodes.length - 1)
        }), this.loopMs = eI ? this.nodes[this.nodes.length - 1].timeMs - WI.timeMs : 0, this.prevNodes = this.nodes.map(((II, RI) => this.neighbour(RI, -1))), this.nextNodes = this.nodes.map(((II, RI) => this.neighbour(RI, 1))), this.prevGaps = this.prevNodes.map(((II, RI) => II >= 0 ? this.gapMs(RI, -1) : 0)), this.nextGaps = this.nextNodes.map(((II, RI) => II >= 0 ? this.gapMs(RI, 1) : 0)), this.velocities = this.nodes.map(((II, RI) => {
          const sI = this.prevNodes[RI],
            WI = this.nextNodes[RI];
          return function(II, RI, sI, WI, QI, TI) {
            if (TI[0] = 0, TI[1] = 0, TI[2] = 0, !II && !sI) return TI;
            const eI = null !== II && void 0 !== II ? II : pI(null !== sI && void 0 !== sI ? sI : RI, RI),
              gI = null !== sI && void 0 !== sI ? sI : pI(null !== II && void 0 !== II ? II : RI, RI),
              MI = II ? WI : QI,
              OI = sI ? QI : WI,
              lI = xI(eI, RI),
              AI = xI(RI, gI);
            if (lI < wI || AI < wI) return TI;
            const cI = Math.sqrt(lI),
              zI = Math.sqrt(AI),
              JI = (cI + zI) / (MI + OI);
            for (let qI = 0; qI < 3; qI++) {
              const II = (RI[qI] - eI[qI]) / cI - (gI[qI] - eI[qI]) / (cI + zI) + (gI[qI] - RI[qI]) / zI;
              TI[qI] = II * JI
            }
            return TI
          }(sI >= 0 ? this.nodes[sI].position : null, II.position, WI >= 0 ? this.nodes[WI].position : null, this.prevGaps[RI], this.nextGaps[RI], [0, 0, 0])
        })), this.aim = new dI(this.nodes, this.velocities, this.prevNodes, this.nextNodes, RI)
      }
      sample(II, RI, sI, WI) {
        const QI = this.findSegment(this.pathTime(II));
        this.samplePosition(QI, WI.position), this.aim.sample(QI, RI, WI);
        const {
          beforeIndex: TI,
          afterIndex: eI
        } = QI;
        WI.fov = KI(QI, TI >= 0 ? this.fovAt(TI, sI) : 0, this.fovAt(QI.index, sI), this.fovAt(QI.toIndex, sI), eI >= 0 ? this.fovAt(eI, sI) : 0, TI >= 0, eI >= 0)
      }
      pathTime(II) {
        const RI = this.nodes[0].timeMs;
        if (this.loopMs <= 0 || II <= RI) return II;
        const sI = II - RI;
        return RI + sI - this.loopMs * Math.floor(sI / this.loopMs)
      }
      findSegment(II) {
        const RI = this.nodes,
          sI = this.segment;
        let WI = sI.index;
        for (II < RI[WI].timeMs && (WI = 0); WI < RI.length - 2 && RI[WI + 1].timeMs <= II;) WI++;
        const QI = Math.min(WI + 1, RI.length - 1),
          eI = RI[QI].timeMs - RI[WI].timeMs;
        return sI.index = WI, sI.toIndex = QI, sI.segmentMs = eI, sI.u = eI > 0 ? (0, TI.q)((II - RI[WI].timeMs) / eI, RI[WI].easing) : 1, sI.curved = this.smooth && eI > 0, sI.beforeIndex = this.prevNodes[WI], sI.afterIndex = this.nextNodes[QI], sI.beforeMs = this.prevGaps[WI], sI.afterMs = this.nextGaps[QI], sI
      }
      samplePosition(II, RI) {
        const {
          fromTangent: sI,
          toTangent: WI,
          curved: QI
        } = II, TI = this.nodes[II.index].position, eI = this.nodes[II.toIndex].position;
        SI(this.velocities[II.index], TI, eI, II.segmentMs, QI, sI), SI(this.velocities[II.toIndex], TI, eI, II.segmentMs, QI, WI);
        const gI = II.u;
        for (let MI = 0; MI < 3; MI++) RI[MI] = QI ? kI(TI[MI], sI[MI], eI[MI], WI[MI], gI) : TI[MI] + (eI[MI] - TI[MI]) * gI
      }
      fovAt(II, RI) {
        var sI;
        return null !== (sI = this.nodes[II].keyframe.fov) && void 0 !== sI ? sI : RI
      }
      neighbour(II, RI) {
        const sI = this.nodes.length - 1,
          WI = II + RI;
        return WI >= 0 && WI <= sI ? WI : this.loopMs <= 0 || sI < 2 ? -1 : WI < 0 ? sI - 1 : 1
      }
      gapMs(II, RI) {
        const sI = this.nodes.length - 1;
        if (1 === RI) {
          const RI = II === sI ? 0 : II;
          return this.nodes[RI + 1].timeMs - this.nodes[RI].timeMs
        }
        const WI = 0 === II ? sI : II;
        return this.nodes[WI].timeMs - this.nodes[WI - 1].timeMs
      }
    }

    function ZI(II, RI, sI) {
      return null !== sI && Number.isFinite(sI) ? (II.set(RI, sI), sI) : II.get(RI)
    }
    class LI {
      constructor(II) {
        this.FA = II, this.lastFeet = new Map, this.lastAimPoints = new Map, this.lastHeadings = new Map, this.lastPitches = new Map, this.lastLookHeadings = new Map, this.readFeet = void 0, this.readAimPoint = void 0, this.readFeet = RI => II.getEntityPosition(RI), this.readAimPoint = RI => II.getEntityAimPoint(RI)
      }
      aimPoint(II) {
        return "string" !== typeof II ? (0, MI.p)(II, 3) ? II : null : this.resolve(II, this.readAimPoint, this.lastAimPoints)
      }
      currentAimPoint(II) {
        const RI = "string" === typeof II ? this.FA.getEntityAimPoint(II) : II;
        return RI && (0, MI.p)(RI, 3) ? RI : null
      }
      feetPosition(II) {
        return this.resolve(II, this.readFeet, this.lastFeet)
      }
      heading(II) {
        const RI = ZI(this.lastHeadings, II, this.FA.getEntityHeading(II));
        return void 0 !== RI ? RI : II === this.FA.localPlayerId ? 0 : this.heading(this.FA.localPlayerId)
      }
      pitch(II) {
        var RI;
        return null !== (RI = ZI(this.lastPitches, II, this.FA.getEntityPitch(II))) && void 0 !== RI ? RI : 0
      }
      lookHeading(II) {
        var RI;
        return null !== (RI = ZI(this.lastLookHeadings, II, this.FA.getEntityLookHeading(II))) && void 0 !== RI ? RI : this.heading(II)
      }
      resolve(II, RI, sI) {
        const WI = RI(II);
        let QI = sI.get(II);
        return WI && (0, MI.p)(WI, 3) ? (QI || (QI = [0, 0, 0], sI.set(II, QI)), QI[0] = WI[0], QI[1] = WI[1], QI[2] = WI[2], QI) : QI || (II === this.FA.localPlayerId ? null : this.resolve(this.FA.localPlayerId, RI, sI))
      }
    }
    const CI = 20 * Math.PI / 180,
      FI = Math.cos(CI);
    class iI {
      constructor() {
        this.distance = -1, this.nearest = new Float64Array(8).fill(1 / 0), this.nearestDir = new Float64Array(24), this.slice = 0, this.sliceLeftMs = 50
      }
      update(II, RI, sI, WI) {
        this.advance(WI);
        const QI = this.slice;
        II < RI && (II < this.nearest[QI] || !this.holdsAlong(QI, sI)) && (this.nearest[QI] = II, this.nearestDir.set(sI, 3 * QI));
        let TI = Math.min(II, RI);
        for (let MI = 0; MI < 8; MI++) this.nearest[MI] < TI && this.holdsAlong(MI, sI) && (TI = this.nearest[MI]);
        const eI = this.distance,
          gI = eI < 0 || TI <= eI ? TI : TI + (eI - TI) * Math.exp(-WI / 150);
        return RI - gI < .001 ? (this.reset(), RI) : (this.distance = gI, gI)
      }
      reset() {
        this.distance = -1, this.clearHold()
      }
      VV(II) {
        this.distance = II.distance, this.nearest.set(II.nearest), this.nearestDir.set(II.nearestDir), this.slice = II.slice, this.sliceLeftMs = II.sliceLeftMs
      }
      clearHold() {
        this.nearest.fill(1 / 0), this.slice = 0, this.sliceLeftMs = 50
      }
      holdsAlong(II, RI) {
        const sI = 3 * II;
        return RI[0] * this.nearestDir[sI] + RI[1] * this.nearestDir[sI + 1] + RI[2] * this.nearestDir[sI + 2] >= FI
      }
      advance(II) {
        if (II >= 400) this.clearHold();
        else
          for (this.sliceLeftMs -= II; this.sliceLeftMs <= 0;) this.slice = (this.slice + 1) % 8, this.nearest[this.slice] = 1 / 0, this.sliceLeftMs += 50
      }
    }

    function mI(II) {
      return {
        heading: II.heading,
        pitch: II.pitch
      }
    }

    function VI(II, RI) {
      Number.isFinite(II.heading) && Number.isFinite(II.pitch) || (0, QI.h)(RI, II)
    }

    function DI(II, RI, sI, WI, TI) {
      if (RI) return void(0, QI.j)(RI, TI);
      const eI = WI.aimPoint(sI);
      eI && (0, QI.r)(II, eI, TI)
    }
    class BI {
      constructor(II, RI, sI, WI) {
        this.settings = II, this.FA = RI, this.targets = sI, this.base = void 0, this.base = mI(WI)
      }
      update(II, RI, sI) {
        var WI;
        const QI = this.settings;
        (0, MI.i)(QI.position, sI.position), DI(QI.position, QI.lookDirection, null !== (WI = QI.lookAt) && void 0 !== WI ? WI : this.FA.localPlayerId, this.targets, this.base), RI.apply(this.base, sI), sI.fov = zI(QI, this.FA)
      }
      continueFrom(II) {
        II instanceof BI && (0, QI.h)(II.base, this.base)
      }
      reset(II) {
        VI(this.base, II)
      }
    }
    class tI {
      constructor(II, RI, sI, WI) {
        this.settings = II, this.FA = RI, this.targets = sI, this.base = void 0, this.goal = void 0, this.lastFeet = [0, 0, 0], this.foundFeet = !1, this.smoothed = [0, 0, 0], this.qX = [0, 0, 0], this.started = !1, this.pull = new iI, this.toCamera = [0, 0, 0], this.aimOrigin = [0, 0, 0], this.eyeHeading = NaN, this.eyePitch = NaN, this.base = mI(WI), this.goal = [...WI.position]
      }
      update(II, RI, sI) {
        var WI, TI;
        const eI = this.settings,
          gI = null !== (WI = eI.target) && void 0 !== WI ? WI : this.FA.localPlayerId,
          OI = this.targets.feetPosition(gI),
          lI = "eye" === eI.anchor;
        let AI = !1;
        var cI;
        OI && (AI = this.foundFeet && xI(this.lastFeet, OI) > 32 + .1 * II, (0, MI.i)(OI, this.lastFeet), this.foundFeet = !0, this.placeGoal(null !== (cI = lI ? this.targets.aimPoint(gI) : null) && void 0 !== cI ? cI : OI, gI));
        const qI = null !== (TI = eI.smoothMs) && void 0 !== TI ? TI : 0;
        !this.started || qI < 1 || AI ? ((0, MI.i)(this.goal, this.smoothed), this.qX.fill(0), this.started = !0) : JI(this.smoothed, this.qX, this.goal, qI, II), AI && this.pull.reset(), (0, MI.i)(this.smoothed, sI.position);
        const XI = !0 === eI.avoidTerrain ? this.pullIn(gI, II, sI) : 1;
        let wI = this.goal;
        if ("target" === eI.offsetSpace) wI = sI.position;
        else if (XI < 1) {
          wI = this.aimOrigin;
          for (let II = 0; II < 3; II++) wI[II] = sI.position[II] + (this.goal[II] - this.smoothed[II]) * XI
        }
        if (lI && !eI.lookDirection && void 0 === eI.lookAt) {
          const RI = this.targets.lookHeading(gI),
            sI = this.targets.pitch(gI),
            WI = 1 - Math.exp(-II / 50),
            TI = (0, QI.t)(this.eyeHeading + (0, QI.u)(this.eyeHeading, RI) * WI),
            eI = this.eyePitch + (sI - this.eyePitch) * WI,
            MI = gI !== this.FA.localPlayerId && Number.isFinite(TI) && Number.isFinite(eI) && !AI;
          this.eyeHeading = MI ? TI : (0, QI.t)(RI), this.eyePitch = MI ? eI : sI, this.base.heading = this.eyeHeading, this.base.pitch = this.eyePitch
        } else {
          var EI;
          this.eyeHeading = NaN, this.eyePitch = NaN, DI(wI, eI.lookDirection, null !== (EI = eI.lookAt) && void 0 !== EI ? EI : gI, this.targets, this.base)
        }
        RI.apply(this.base, sI), sI.fov = zI(eI, this.FA)
      }
      continueFrom(II) {
        II instanceof tI && (0, WI.w)(II.settings.target, this.settings.target) && ((0, QI.h)(II.base, this.base), (0, MI.i)(II.goal, this.goal), (0, MI.i)(II.lastFeet, this.lastFeet), this.foundFeet = II.foundFeet, (0, MI.i)(II.smoothed, this.smoothed), (0, MI.i)(II.qX, this.qX), this.started = II.started, this.eyeHeading = II.eyeHeading, this.eyePitch = II.eyePitch, !0 === II.settings.avoidTerrain && this.pull.VV(II.pull))
      }
      reset(II) {
        VI(this.base, II), this.qX.fill(0), this.started = !1, this.pull.reset(), this.eyeHeading = NaN, this.eyePitch = NaN
      }
      pullIn(II, RI, sI) {
        const WI = this.targets.aimPoint(II),
          QI = sI.position,
          TI = WI ? xI(WI, QI) : NaN;
        if (!WI || !(TI > 0)) return this.pull.reset(), 1;
        const eI = this.toCamera;
        for (let MI = 0; MI < 3; MI++) eI[MI] = (QI[MI] - WI[MI]) / TI;
        const gI = this.pull.update(function(II, RI, sI, WI) {
          const QI = II.raycastTerrain(RI, sI, WI);
          return null !== QI && Number.isFinite(QI) ? Math.min(WI, Math.max(0, QI - .2)) : WI
        }(this.FA, WI, eI, TI), TI, eI, RI);
        if (gI >= TI) return 1;
        for (let MI = 0; MI < 3; MI++) QI[MI] = WI[MI] + eI[MI] * gI;
        return gI / TI
      }
      placeGoal(II, RI) {
        const sI = this.settings.offset;
        let WI = sI[0],
          QI = sI[2];
        if ("target" === this.settings.offsetSpace) {
          const II = this.targets.heading(RI),
            TI = Math.cos(II),
            eI = Math.sin(II);
          WI = sI[0] * TI + sI[2] * eI, QI = -sI[0] * eI + sI[2] * TI
        }
        this.goal[0] = II[0] + WI, this.goal[1] = II[1] + sI[1], this.goal[2] = II[2] + QI
      }
    }
    class fI {
      constructor(II, RI, sI, WI) {
        var QI, TI;
        this.settings = II, this.FA = RI, this.sampler = void 0, this.base = void 0, this.resolveTarget = void 0, this.elapsedMs = 0, this.sampler = II.keyframes.length > 0 ? new nI(II.keyframes, null === (QI = II.smooth) || void 0 === QI || QI, null !== (TI = II.loop) && void 0 !== TI && TI) : null, this.base = (0, MI.f)(WI, (0, MI.l)()), this.resolveTarget = II => sI.aimPoint(II)
      }
      update(II, RI, sI) {
        this.elapsedMs += II;
        const WI = zI(this.settings, this.FA);
        this.sampler ? this.sampler.sample(this.elapsedMs, this.resolveTarget, WI, this.base) : this.base.fov = WI, (0, MI.i)(this.base.position, sI.position), sI.fov = this.base.fov, RI.apply(this.base, sI)
      }
      continueFrom(II) {
        II instanceof fI && (0, WI.w)(II.settings.keyframes, this.settings.keyframes) && (this.elapsedMs = II.elapsedMs, (0, MI.f)(II.base, this.base))
      }
      reset(II) {
        VI(this.base, II), Number.isFinite(this.elapsedMs) || (this.elapsedMs = 0)
      }
    }

    function YI(II, RI) {
      return (0, WI.x)(II, RI)
    }
    class UI {
      constructor(II, RI, sI) {
        var WI;
        this.settings = II, this.FA = RI, this.pose = void 0, this.lastGoodPose = void 0, this.look = void 0, this.targets = void 0, this.mode = void 0, this.warnedNonFinite = !1;
        const QI = null !== sI && sI.settings.mode === II.mode,
          TI = QI ? sI.pose : RI.getDefaultPose();
        this.pose = (0, MI.f)(TI, (0, MI.l)()), this.lastGoodPose = (0, MI.f)(QI ? sI.lastGoodPose : TI, (0, MI.l)()), this.look = new XI(II.playerLook), this.targets = null !== (WI = null === sI || void 0 === sI ? void 0 : sI.targets) && void 0 !== WI ? WI : new LI(RI);
        const eI = (0, MI.f)(TI, (0, MI.l)());
        QI && sI.look.unapply(eI, eI), this.mode = function(II, RI, sI, WI) {
          switch (II.mode) {
            case "fixed":
              return new BI(II, RI, sI, WI);
            case "follow":
              return new tI(II, RI, sI, WI);
            case "path":
              return new fI(II, RI, sI, WI);
            case "frame":
              return new qI(II, RI, sI, WI)
          }
        }(II, RI, this.targets, eI), QI && (this.look.continueFrom(sI.look), this.mode.continueFrom(sI.mode))
      }
      update(II, RI) {
        return this.look.update(II, RI), this.mode.update(II, this.look, this.pose), (0, MI.m)(this.pose) ? (0, MI.f)(this.pose, this.lastGoodPose) : (this.warnedNonFinite || (console.warn("Scripted camera produced a non-finite pose; holding the last good one"), this.warnedNonFinite = !0), (0, MI.f)(this.lastGoodPose, this.pose), this.mode.reset((0, MI.m)(this.lastGoodPose) ? this.lastGoodPose : this.FA.getDefaultPose())), this.pose
      }
    }

    function GI(II) {
      return [0, 0, II[2], II[3]]
    }
    class uI {
      constructor(II) {
        this.FA = II, this.settings = {
          mode: "default"
        }, this.pending = null, this.fade = new gI, this.shot = null, this.blend = null, this.mixed = (0, MI.l)(), this.output = (0, MI.l)(), this.hasOutput = !1, this.loadingPositions = [], this.loadingSlots = Array.from({
          length: 3
        }, (() => [0, 0, 0]))
      }
      setSettings(II) {
        const RI = (0, OI.c)(II);
        if ((0, WI.w)(RI, this.pending ? this.pending.settings : this.settings)) return;
        const sI = YI(this.settings, RI);
        if (void 0 !== RI.transition && !sI) return this.pending = {
          settings: RI,
          shot: "default" === RI.mode ? null : new UI(RI, this.FA, null)
        }, void this.fade.fadeOut(RI.transition);
        const QI = null !== this.pending;
        this.pending = null, !QI && sI || this.fade.fadeIn(WI.l.minTransitionFadeMs), this.show(RI, !1)
      }
      show(II, RI) {
        var sI, QI;
        if ((0, WI.w)(II, this.settings)) return;
        const eI = !RI && YI(this.settings, II);
        this.settings = II;
        const gI = null !== this.blend && this.blend.elapsedMs > 0,
          OI = (0, MI.f)(this.hasOutput ? this.output : this.FA.getDefaultPose(), (0, MI.l)());
        if (this.shot = "default" === II.mode ? null : new UI(II, this.FA, RI ? null : this.shot), eI) return;
        const lI = RI || !this.shot && !this.hasOutput ? 0 : null !== (sI = II.blendInMs) && void 0 !== sI ? sI : 0;
        if (lI <= 0) return void(this.blend = null);
        const AI = (0, TI.t)(null !== (QI = II.blendEasing) && void 0 !== QI ? QI : "easeInOut");
        this.blend = {
          from: OI,
          fromScripted: this.hasOutput,
          headingDelta: NaN,
          elapsedMs: 0,
          durationMs: lI,
          easing: gI ? GI(AI) : AI
        }
      }
      getSettings() {
        return this.settings
      }
      getScreenFade() {
        return this.fade.getScreen()
      }
      getLoadingPositions() {
        return this.loadingPositions
      }
      isActive() {
        return null !== this.shot || null !== this.blend
      }
      update(II, RI) {
        const sI = Number.isFinite(II) && II > 0 ? II : 0;
        if (this.fade.advance(sI) && null !== this.pending) {
          const {
            settings: II
          } = this.pending;
          this.pending = null, this.show(II, !0)
        }
        this.loadingPositions.length = 0;
        const WI = this.pending;
        if (null !== WI && void 0 !== WI && WI.shot) {
          const II = "path" === WI.settings.mode ? 0 : sI;
          this.noteLoadingPosition(WI.shot.update(II, MI.c).position)
        }
        if (!this.isActive()) return this.hasOutput = !1, null;
        const eI = this.shot ? this.shot.update(sI, RI) : this.FA.getDefaultPose();
        this.shot && this.noteLoadingPosition(eI.position);
        const gI = this.blend;
        if (!gI) return this.writeOutput(eI);
        gI.elapsedMs += sI;
        const OI = Math.min(1, gI.elapsedMs / gI.durationMs);
        if (gI.headingDelta = Number.isFinite(gI.headingDelta) ? (0, QI.x)(gI.headingDelta, eI.heading - gI.from.heading) : (0, QI.u)(gI.from.heading, eI.heading), (0, MI.q)(gI.from, eI, gI.headingDelta, (0, TI.q)(OI, gI.easing), this.mixed), OI >= 1) {
          if (this.blend = null, !this.shot) return this.hasOutput = !1, null
        } else gI.fromScripted && this.noteLoadingPosition(gI.from.position);
        return this.writeOutput(this.mixed)
      }
      noteLoadingPosition(II) {
        if (II.every(Number.isFinite)) {
          const RI = this.loadingPositions;
          RI.push((0, MI.i)(II, this.loadingSlots[RI.length]))
        }
      }
      writeOutput(II) {
        const RI = this.output;
        (0, MI.m)(II) ? (0, MI.f)(II, RI) : this.hasOutput || (0, MI.f)(this.FA.getDefaultPose(), RI), RI.pitch = (0, QI.g)(RI.pitch);
        const sI = this.FA.getDefaultFov(),
          TI = Number.isFinite(sI) && sI > 0 && sI < 180,
          eI = TI ? Math.min(WI.l.minFov, sI) : WI.l.minFov,
          gI = TI ? Math.max(WI.l.maxFov, sI) : WI.l.maxFov;
        return RI.fov = Number.isFinite(RI.fov) ? Math.min(gI, Math.max(eI, RI.fov)) : gI, this.hasOutput = !0, RI
      }
    }
  },
  42398: (II, RI, sI) => {
    sI.d(RI, {
      c: () => QI,
      f: () => gI,
      i: () => eI,
      l: () => TI,
      m: () => OI,
      p: () => MI,
      q: () => lI
    });
    var WI = sI(39836);
    const QI = {
      jB: 0,
      YB: 0
    };

    function TI() {
      return {
        position: [0, 0, 0],
        heading: 0,
        pitch: 0,
        fov: 0
      }
    }

    function eI(II, RI) {
      return RI[0] = II[0], RI[1] = II[1], RI[2] = II[2], RI
    }

    function gI(II, RI) {
      return eI(II.position, RI.position), RI.heading = II.heading, RI.pitch = II.pitch, RI.fov = II.fov, RI
    }

    function MI(II, RI) {
      return Array.isArray(II) && II.length === RI && II.every(Number.isFinite)
    }

    function OI(II) {
      return MI(II.position, 3) && Number.isFinite(II.heading) && Number.isFinite(II.pitch) && Number.isFinite(II.fov)
    }

    function lI(II, RI, sI, QI, TI) {
      for (let WI = 0; WI < 3; WI++) TI.position[WI] = II.position[WI] + (RI.position[WI] - II.position[WI]) * QI;
      return TI.heading = (0, WI.t)(II.heading + sI * QI), TI.pitch = II.pitch + (RI.pitch - II.pitch) * QI, TI.fov = II.fov + (RI.fov - II.fov) * QI, TI
    }
  },
  42432: (II, RI, sI) => {
    sI.d(RI, {
      c: () => pI,
      f: () => zI
    });
    var WI = sI(42423),
      QI = sI(42398);
    const TI = WI.i,
      eI = WI.o,
      gI = WI.j;

    function MI(II, RI, sI, WI) {
      return Number.isFinite(II) ? Math.min(sI, Math.max(RI, II)) : WI
    }

    function OI(II, RI, sI) {
      return void 0 !== II && Number.isFinite(II) ? Math.min(sI, Math.max(RI, II)) : void 0
    }

    function lI(II) {
      const RI = WI.l.maxCoordinate;
      return [Math.min(RI, Math.max(-RI, II[0])), Math.min(RI, Math.max(-RI, II[1])), Math.min(RI, Math.max(-RI, II[2]))]
    }

    function AI(II) {
      return "string" === typeof II ? II : (0, QI.p)(II, 3) ? lI(II) : void 0
    }
    const cI = new RegExp(WI.s);

    function zI(II) {
      return "string" === typeof II && cI.test(II)
    }

    function JI(II) {
      const RI = [];
      if (!Array.isArray(II)) return RI;
      for (const sI of II.slice(0, WI.l.maxFrameTargets)) {
        const II = AI(sI);
        void 0 === II || "string" === typeof II && !zI(II) || RI.push(II)
      }
      return RI
    }

    function qI(II) {
      if (!(0, QI.p)(II, 3)) return;
      const RI = Math.max(Math.abs(II[0]), Math.abs(II[1]), Math.abs(II[2])),
        sI = Math.hypot(II[0] / RI, II[1] / RI, II[2] / RI);
      return 0 === RI || RI * sI < WI.l.minDirectionLength ? void 0 : [II[0] / RI / sI, II[1] / RI / sI, II[2] / RI / sI]
    }

    function XI(II) {
      if (void 0 !== II) return "string" === typeof II ? TI.includes(II) ? II : void 0 : (0, QI.p)(II, 4) ? [MI(II[0], 0, 1, 0), MI(II[1], WI.l.minEasingY, WI.l.maxEasingY, 0), MI(II[2], 0, 1, 1), MI(II[3], WI.l.minEasingY, WI.l.maxEasingY, 1)] : "linear"
    }

    function wI(II) {
      if (II) return {
        maxYaw: MI(II.maxYaw, 0, WI.l.maxPlayerLook, 0),
        maxPitch: MI(II.maxPitch, 0, WI.l.maxPlayerLook, 0),
        returnMs: OI(II.returnMs, 0, WI.l.maxReturnMs)
      }
    }
    const EI = new RegExp(WI.e);

    function kI(II) {
      var RI;
      if ("object" !== typeof II || null === II) return;
      const sI = WI.l.maxTransitionMs,
        QI = WI.l.minTransitionFadeMs;
      return {
        colour: "string" === typeof II.colour && EI.test(II.colour) ? II.colour : WI.g,
        outMs: MI(II.outMs, QI, sI, QI),
        holdMs: MI(null !== (RI = II.holdMs) && void 0 !== RI ? RI : 0, 0, sI, 0),
        inMs: MI(II.inMs, QI, sI, QI)
      }
    }

    function bI(II) {
      return !0 === II || void 0
    }

    function xI(II) {
      if ("object" !== typeof II || null === II) return !1;
      const RI = II.lookAt;
      return Number.isFinite(II.timeMs) && (0, QI.p)(II.position, 3) && (void 0 === RI || "string" === typeof RI || (0, QI.p)(RI, 3))
    }

    function SI(II) {
      return {
        ...II,
        timeMs: MI(II.timeMs, 0, WI.l.maxPathMs, 0),
        position: lI(II.position),
        lookAt: AI(II.lookAt),
        lookDirection: qI(II.lookDirection),
        fov: OI(II.fov, WI.l.minFov, WI.l.maxFov),
        easing: XI(II.easing)
      }
    }

    function HI(II) {
      const RI = [];
      if (!Array.isArray(II)) return RI;
      for (const sI of II.slice(0, WI.l.maxKeyframes)) {
        if (!xI(sI)) continue;
        const II = SI(sI);
        (0 === RI.length || II.timeMs > RI[RI.length - 1].timeMs) && RI.push(II)
      }
      return RI
    }

    function pI(II) {
      if ("object" !== typeof II || null === II) return {
        mode: "default"
      };
      const RI = {
          blendInMs: OI(II.blendInMs, 0, WI.l.maxBlendInMs),
          blendEasing: XI(II.blendEasing),
          transition: kI(II.transition),
          letterbox: bI(II.letterbox),
          hideHud: bI(II.hideHud)
        },
        sI = {
          mode: "default",
          ...RI
        };
      if ("default" === II.mode || "fixed" === II.mode && !(0, QI.p)(II.position, 3)) return sI;
      const TI = {
        ...RI,
        fov: OI(II.fov, WI.l.minFov, WI.l.maxFov),
        playerFacing: (cI = II.playerFacing, eI.includes(cI) ? cI : void 0),
        playerLook: wI(II.playerLook)
      };
      var cI, zI, EI;
      switch (II.mode) {
        case "fixed":
          return {
            ...II, ...TI, position: lI(II.position), lookAt: AI(II.lookAt), lookDirection: qI(II.lookDirection)
          };
        case "follow":
          return {
            ...II, ...TI, target: "string" === typeof II.target ? II.target : void 0, anchor: (EI = II.anchor, gI.includes(EI) ? EI : void 0), lookAt: AI(II.lookAt), offset: (zI = II.offset, Array.isArray(zI) ? [MI(zI[0], -WI.l.maxOffset, WI.l.maxOffset, 0), MI(zI[1], -WI.l.maxOffset, WI.l.maxOffset, 0), MI(zI[2], -WI.l.maxOffset, WI.l.maxOffset, 0)] : [0, 0, 0]), lookDirection: qI(II.lookDirection), smoothMs: OI(II.smoothMs, 0, WI.l.maxSmoothMs)
          };
        case "path":
          return {
            ...II, ...TI, keyframes: HI(II.keyframes)
          };
        case "frame":
          return {
            ...II, ...TI, targets: JI(II.targets), viewHeading: OI(II.viewHeading, -WI.l.maxFrameHeading, WI.l.maxFrameHeading), viewElevation: OI(II.viewElevation, 0, WI.l.maxFrameElevation), padding: OI(II.padding, 0, WI.l.maxFrameDistance), closestDistance: OI(II.closestDistance, 0, WI.l.maxFrameDistance), furthestDistance: OI(II.furthestDistance, 0, WI.l.maxFrameDistance), smoothMs: OI(II.smoothMs, 0, WI.l.maxSmoothMs)
          };
        default:
          return sI
      }
    }
  },
  42465: (II, RI, sI) => {
    sI.d(RI, {
      e: () => WI
    });
    const WI = {
      message: [{
        translationKey: "general:bunnyHoppingDisabled"
      }],
      timeoutLength: 2e3,
      type: "Error"
    }
  },
  42345: (II, RI, sI) => {
    function WI(II, RI) {
      return RI.set(II), RI
    }
    sI.d(RI, {
      b: () => WI
    })
  },
  42343: (II, RI, sI) => {
    sI.d(RI, {
      b: () => eI
    });
    var WI = sI(3895),
      QI = sI.n(WI);
    const TI = [1, 1, 1];

    function eI(II) {
      if (!II) return [...TI];
      try {
        const [RI, sI, WI] = QI()(II).rgb().array();
        return [RI / 255, sI / 255, WI / 255]
      } catch (RI) {
        return console.warn(`Invalid groundArrowPath colour "${II}":`, RI), [...TI]
      }
    }
  },
  42459: (II, RI, sI) => {
    sI.d(RI, {
      b: () => gI,
      c: () => OI,
      g: () => MI
    });
    var WI = sI(357),
      QI = sI(4649);
    const TI = /\/textures\/skyBoxes\/(space_blue|space_lightblue|space_red_2|space_white)\/(_[np][xyz]\.jpg)$/,
      eI = 512;

    function gI(II) {
      var RI;
      const sI = Math.min(screen.width, screen.height) * (null !== (RI = (0, WI.c)()) && void 0 !== RI ? RI : (0, QI.l)());
      return Math.max(window.innerHeight * (0, QI.l)(), sI) / (0, QI.m)(II)
    }

    function MI(II, RI, sI) {
      return RI / (2 * Math.tan(sI / 2)) > eI ? II : OI(II)
    }

    function OI(II) {
      return II.map((II => II.replace(TI, "/textures/skyBoxes/$1/1024/$2")))
    }
  },
  42191: (II, RI, sI) => {
    sI.d(RI, {
      b: () => eI,
      c: () => gI,
      d: () => MI
    });
    const WI = "waterEnter",
      QI = "waterDive",
      TI = "waterSwim",
      eI = "waterUnder",
      gI = [WI, QI, TI, eI];
    class MI {
      constructor(II) {
        this.host = II, this.primed = !1, this.bodyIn = !1, this.eyeIn = !1, this.outSinceMs = -1 / 0, this.lastSplashMs = -1 / 0, this.swum = 0, this.eyeOutSinceMs = -1 / 0, this.eyeInSinceMs = 1 / 0, this.looping = !1, this.loopQuietSinceMs = 1 / 0, this.prevHspeed = 0
      }
      nA(II) {
        const RI = II.eligible && II.bodyInWater,
          sI = II.eligible && II.eyeInWater;
        this.primed || (this.primed = !0, this.bodyIn = RI, this.outSinceMs = RI ? 1 / 0 : -1 / 0), RI !== this.bodyIn && (this.bodyIn = RI, RI ? this.enter(II) : this.outSinceMs = II.nowMs), RI && !II.onGround && II.hspeed >= 1 && II.Ge > 0 && (this.swum += II.Ge, this.swum >= 3 && (this.swum = 0, this.host.play(TI, .1, .9 + .2 * this.host.random()))), this.eye(sI, RI, II.nowMs), this.prevHspeed = Number.isFinite(II.hspeed) ? II.hspeed : 0
      }
      reset() {
        this.looping && (this.host.stopLoop(), this.looping = !1), this.eyeIn = !1, this.host.muffle(!1), this.primed = !1, this.bodyIn = !1, this.swum = 0, this.loopQuietSinceMs = 1 / 0, this.eyeOutSinceMs = -1 / 0, this.eyeInSinceMs = 1 / 0, this.prevHspeed = 0
      }
      enter(II) {
        const RI = II.nowMs - this.outSinceMs;
        if (this.outSinceMs = 1 / 0, RI >= 1e3 && (this.swum = 0), II.jumped || RI < 1e3 || II.nowMs - this.lastSplashMs < 1e3) return;
        const sI = Math.min(.5 * Math.max(II.hspeed, this.prevHspeed), 14),
          TI = Math.max(-Math.min(II.dD, II.prevVy), sI);
        if (!(TI >= 2)) return;
        this.lastSplashMs = II.nowMs;
        const eI = this.host.random();
        TI >= 15 ? this.host.play(QI, .35 + .25 * Math.min(1, (TI - 15) / 9), .92 + .08 * eI) : this.host.play(WI, .1 + (TI - 2) / 13 * .3, .95 + .15 * eI)
      }
      eye(II, RI, sI) {
        if (II) {
          if (this.eyeOutSinceMs = -1 / 0, !this.eyeIn) {
            if (this.eyeInSinceMs === 1 / 0 && (this.eyeInSinceMs = sI), !(sI - this.eyeInSinceMs >= 200)) return;
            this.eyeIn = !0, this.host.muffle(!0), this.looping || (this.host.startLoop(eI), this.looping = !0), this.host.fadeLoop(.35, 300), this.loopQuietSinceMs = 1 / 0
          }
        } else {
          if (this.eyeInSinceMs = 1 / 0, this.eyeIn) return this.eyeOutSinceMs === -1 / 0 && (this.eyeOutSinceMs = sI), void(sI - this.eyeOutSinceMs >= (RI ? 1e3 : 150) && (this.eyeIn = !1, this.host.muffle(!1), this.host.fadeLoop(0, 250), this.loopQuietSinceMs = sI));
          this.looping && sI - this.loopQuietSinceMs >= 3e3 && (this.host.stopLoop(), this.looping = !1, this.loopQuietSinceMs = 1 / 0)
        }
      }
    }
  },
  42328: (II, RI, sI) => {
    sI.d(RI, {
      c: () => QI
    });
    var WI = sI(237);

    function QI(II, RI, sI, QI, TI, eI, gI, MI, OI, lI, AI) {
      const cI = WI.i.kA,
        zI = TI - sI;
      let JI = zI * (eI - QI);
      lI.fill(0, 0, JI);
      for (let WI = Math.floor((MI - 1) / cI);
        (WI + 1) * cI > gI; WI--) {
        const qI = WI * cI;
        for (let XI = Math.floor(sI / cI); XI * cI < TI; XI++) {
          const wI = XI * cI,
            EI = Math.max(sI - wI, 0),
            kI = Math.min(TI - wI, cI);
          for (let TI = Math.floor(QI / cI); TI * cI < eI; TI++) {
            const bI = II(XI, WI, TI);
            if (!bI) continue;
            const xI = TI * cI,
              SI = Math.max(QI - xI, 0),
              HI = Math.min(eI - xI, cI),
              pI = bI.Nz,
              vI = bI.Pc,
              KI = vI.data;
            for (let II = Math.min(MI - 1 - qI, cI - 1); II >= Math.max(gI - qI, 0); II--) {
              const WI = pI[II],
                TI = WI === RI;
              if (TI || 0 !== OI[WI]) {
                for (let RI = EI; RI < kI; RI++)
                  for (let eI = SI; eI < HI; eI++) {
                    const gI = (xI + eI - QI) * zI + wI + RI - sI;
                    if (0 !== lI[gI]) continue;
                    const MI = TI ? KI[vI.index(RI, II, eI)] : WI;
                    0 !== OI[MI] && (lI[gI] = MI, AI[gI] = qI + II, JI--)
                  }
                if (0 === JI) return
              }
            }
          }
        }
      }
    }
  },
  36336: (II, RI, sI) => {
    sI.d(RI, {
      c: () => TI,
      e: () => gI,
      f: () => eI,
      j: () => QI,
      n: () => WI
    });
    const WI = {
        default: {
          type: "earth",
          vertexTint: [137, 207, 240]
        },
        gloomy: {
          type: "custom",
          nx: "/textures/skyBoxes/gloomy/_nx.jpg",
          ny: "/textures/skyBoxes/gloomy/_ny.jpg",
          nz: "/textures/skyBoxes/gloomy/_nz.jpg",
          px: "/textures/skyBoxes/gloomy/_px.jpg",
          py: "/textures/skyBoxes/gloomy/_py.jpg",
          pz: "/textures/skyBoxes/gloomy/_pz.jpg"
        },
        interstellar: {
          type: "custom",
          nx: "/textures/skyBoxes/interstellar/_nx.jpg",
          ny: "/textures/skyBoxes/interstellar/_ny.jpg",
          nz: "/textures/skyBoxes/interstellar/_nz.jpg",
          px: "/textures/skyBoxes/interstellar/_px.jpg",
          py: "/textures/skyBoxes/interstellar/_py.jpg",
          pz: "/textures/skyBoxes/interstellar/_pz.jpg"
        },
        space_blue: {
          type: "custom",
          nx: "/textures/skyBoxes/space_blue/_nx.jpg",
          ny: "/textures/skyBoxes/space_blue/_ny.jpg",
          nz: "/textures/skyBoxes/space_blue/_nz.jpg",
          px: "/textures/skyBoxes/space_blue/_px.jpg",
          py: "/textures/skyBoxes/space_blue/_py.jpg",
          pz: "/textures/skyBoxes/space_blue/_pz.jpg"
        },
        space_lightblue: {
          type: "custom",
          nx: "/textures/skyBoxes/space_lightblue/_nx.jpg",
          ny: "/textures/skyBoxes/space_lightblue/_ny.jpg",
          nz: "/textures/skyBoxes/space_lightblue/_nz.jpg",
          px: "/textures/skyBoxes/space_lightblue/_px.jpg",
          py: "/textures/skyBoxes/space_lightblue/_py.jpg",
          pz: "/textures/skyBoxes/space_lightblue/_pz.jpg"
        },
        space_red: {
          type: "custom",
          nx: "/textures/skyBoxes/space_red/_nx.jpg",
          ny: "/textures/skyBoxes/space_red/_ny.jpg",
          nz: "/textures/skyBoxes/space_red/_nz.jpg",
          px: "/textures/skyBoxes/space_red/_px.jpg",
          py: "/textures/skyBoxes/space_red/_py.jpg",
          pz: "/textures/skyBoxes/space_red/_pz.jpg"
        },
        underwater: {
          type: "custom",
          nx: "/textures/skyBoxes/underwater/water.jpg",
          ny: "/textures/skyBoxes/underwater/water.jpg",
          nz: "/textures/skyBoxes/underwater/water.jpg",
          px: "/textures/skyBoxes/underwater/water.jpg",
          py: "/textures/skyBoxes/underwater/water.jpg",
          pz: "/textures/skyBoxes/underwater/water.jpg"
        },
        starry: {
          type: "custom",
          nx: "/textures/skyBoxes/starry/_nx.jpg",
          ny: "/textures/skyBoxes/starry/_ny.jpg",
          nz: "/textures/skyBoxes/starry/_nz.jpg",
          px: "/textures/skyBoxes/starry/_px.jpg",
          py: "/textures/skyBoxes/starry/_py.jpg",
          pz: "/textures/skyBoxes/starry/_pz.jpg"
        },
        space_red_2: {
          type: "custom",
          nx: "/textures/skyBoxes/space_red_2/_nx.jpg",
          ny: "/textures/skyBoxes/space_red_2/_ny.jpg",
          nz: "/textures/skyBoxes/space_red_2/_nz.jpg",
          px: "/textures/skyBoxes/space_red_2/_px.jpg",
          py: "/textures/skyBoxes/space_red_2/_py.jpg",
          pz: "/textures/skyBoxes/space_red_2/_pz.jpg"
        },
        space_white: {
          type: "custom",
          nx: "/textures/skyBoxes/space_white/_nx.jpg",
          ny: "/textures/skyBoxes/space_white/_ny.jpg",
          nz: "/textures/skyBoxes/space_white/_nz.jpg",
          px: "/textures/skyBoxes/space_white/_px.jpg",
          py: "/textures/skyBoxes/space_white/_py.jpg",
          pz: "/textures/skyBoxes/space_white/_pz.jpg"
        }
      },
      QI = "/textures/dayNight/sun.png",
      TI = "/textures/dayNight/moon.png",
      eI = "/textures/dayNight/stars",
      gI = ["_px.png", "_py.png", "_pz.png", "_nx.png", "_ny.png", "_nz.png"]
  },
  41668: (II, RI, sI) => {
    sI.d(RI, {
      b: () => MI,
      d: () => TI,
      g: () => gI,
      k: () => eI,
      l: () => OI
    });
    const WI = 64,
      QI = 8e3,
      TI = 20,
      eI = 10,
      gI = 5e3,
      MI = gI + 3e3;

    function OI(II, RI) {
      const sI = JSON.stringify(RI);
      return 0 === II.length || II.length > WI || sI.length > QI ? (console.error(`Not sending game message ${JSON.stringify(II.slice(0,WI))}: its type must be 1-${WI} characters and its data's JSON at most ${QI} (${sI.length})`), null) : {
        DO: II,
        BO: sI
      }
    }
  },
  42474: (II, RI, sI) => {
    sI.d(RI, {
      b: () => TI,
      d: () => gI
    });
    var WI = sI(421),
      QI = sI(5964);
    const TI = new Set(QI.n),
      eI = new Map;

    function gI(II, RI) {
      let sI = eI.get(RI);
      void 0 === sI && (sI = new Map, eI.set(RI, sI));
      let QI = sI.get(II);
      return void 0 === QI && (QI = `${II}${(0,WI.x)(RI)}`, sI.set(II, QI)), QI
    }
  },
  42423: (II, RI, sI) => {
    sI.d(RI, {
      e: () => AI,
      g: () => cI,
      i: () => WI,
      j: () => QI,
      l: () => OI,
      o: () => TI,
      s: () => lI,
      w: () => MI,
      x: () => gI
    });
    const WI = ["linear", "easeIn", "easeOut", "easeInOut"],
      QI = ["feet", "eye"],
      TI = ["movement", "camera", "cursor"],
      eI = ["targets", "playerFacing", "blendInMs", "blendEasing", "transition", "letterbox", "hideHud"];

    function gI(II, RI) {
      return MI(II, RI, eI)
    }

    function MI(II, RI) {
      let sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      if (II === RI || Number.isNaN(II) && Number.isNaN(RI)) return !0;
      if ("object" !== typeof II || "object" !== typeof RI || null === II || null === RI || Array.isArray(II) !== Array.isArray(RI)) return !1;
      const WI = II,
        QI = RI;
      for (const TI of new Set([...Object.keys(WI), ...Object.keys(QI)]))
        if (!sI.includes(TI) && !MI(WI[TI], QI[TI])) return !1;
      return !0
    }
    const OI = {
        maxBlendInMs: 1e4,
        minFov: 10,
        maxFov: 120,
        maxOffset: 128,
        maxSmoothMs: 5e3,
        maxReturnMs: 1e4,
        maxTransitionMs: 5e3,
        minTransitionFadeMs: 200,
        minFadeTurnMs: 333,
        maxPlayerLook: 180,
        maxKeyframes: 64,
        maxPathMs: 6e5,
        maxFrameTargets: 64,
        maxFrameDistance: 128,
        maxFrameHeading: 360,
        maxFrameElevation: 90,
        maxCoordinate: 1e6,
        minDirectionLength: 1e-6,
        minEasingY: -1,
        maxEasingY: 2
      },
      lI = "^-[1-9][0-9]*$",
      AI = "^#[0-9a-fA-F]{6}$",
      cI = "#000000"
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);