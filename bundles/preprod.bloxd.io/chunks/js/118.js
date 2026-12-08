export const id = 118;
export const ids = [118];
export const modules = {
  43183: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => SP,
      g: () => fP
    });
    var AP = RP(42420);
    const fP = {
        now: () => performance.now(),
        after: (PP, JP) => {
          const RP = setTimeout(JP, PP);
          return () => {
            clearTimeout(RP)
          }
        }
      },
      sP = AP.e / AP.i * 1e3 + 200;
    class SP {
      constructor(PP, JP, RP) {
        this.send = PP, this.isSuspended = JP, this.clock = RP, this.sentAt = [], this.held = [], this.cancelFlush = null
      }
      push(PP, JP) {
        const RP = (0, AP.l)(PP, JP);
        null !== RP && (0 !== this.held.length || this.isSuspended() || !this.canSend() ? this.held.length >= 100 ? console.warn(`Dropping game message ${JSON.stringify(PP)}: 100 are already waiting to be sent`) : (this.held.push({
          message: RP,
          heldAt: this.clock.now()
        }), this.scheduleFlush()) : this.sendNow(RP))
      }
      clear() {
        this.held.length = 0, null !== this.cancelFlush && (this.cancelFlush(), this.cancelFlush = null)
      }
      canSend() {
        return this.sentAt.length < AP.e || this.clock.now() - this.sentAt[0] >= sP
      }
      sendNow(PP) {
        this.sentAt.push(this.clock.now()), this.sentAt.length > AP.e && this.sentAt.shift(), this.send(PP)
      }
      dropIfExpired() {
        if (0 === this.held.length || this.clock.now() - this.held[0].heldAt <= AP.g) return;
        const PP = this.held.map((PP => {
          let {
            message: JP
          } = PP;
          return JP.KI
        }));
        this.held.length = 0, console.warn(`Dropping ${PP.length} game messages, the oldest held over ${AP.g} ms: ${JSON.stringify(PP)}`)
      }
      scheduleFlush() {
        if (null !== this.cancelFlush) return;
        const PP = this.isSuspended() ? 250 : this.sentAt[0] + sP - this.clock.now();
        this.cancelFlush = this.clock.after(PP, (() => {
          for (this.cancelFlush = null, this.dropIfExpired(); this.held.length > 0 && !this.isSuspended() && this.canSend();) {
            const PP = this.held[0];
            this.held.shift(), this.sendNow(PP.message)
          }
          this.held.length > 0 && this.scheduleFlush()
        }))
      }
    }
  },
  42671: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => sP,
      e: () => fP
    });
    const AP = new Map;

    function fP(PP, JP) {
      AP.set(PP, JP)
    }

    function sP(PP) {
      return PP ? AP.get(PP) : void 0
    }
  },
  43897: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => fP
    });
    var AP = RP(42154);

    function fP(PP, JP, RP) {
      var fP, sP, SP, GP, lP, wP, IP;
      const gP = (0, AP.b)(PP, JP, RP[0], RP[1], RP[2]),
        jP = gP ? null !== (fP = gP.textCell) && void 0 !== fP ? fP : gP.rect.anchor : RP,
        vP = JP(jP[0], jP[1], jP[2]);
      return {
        pos: [RP[0], RP[1], RP[2]],
        noticeboardSpan: gP && {
          width: gP.rect.width,
          height: gP.rect.height
        },
        text: null !== (sP = null === vP || void 0 === vP || null === (SP = vP.persisted) || void 0 === SP || null === (GP = SP.shared) || void 0 === GP ? void 0 : GP.text) && void 0 !== sP ? sP : "",
        textSize: null !== (lP = null === vP || void 0 === vP || null === (wP = vP.persisted) || void 0 === wP || null === (IP = wP.shared) || void 0 === IP ? void 0 : IP.textSize) && void 0 !== lP ? lP : null
      }
    }
  },
  42446: (PP, JP, RP) => {
    function AP(PP) {
      switch (PP.kind) {
        case void 0:
        case "flatEmissive":
          return !1;
        case "chevronPath":
        case "furnaceFire":
          return !0
      }
    }
    RP.d(JP, {
      c: () => fP,
      f: () => sP,
      h: () => AP
    });
    const fP = 4,
      sP = 3
  },
  43246: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => fP,
      d: () => sP
    });
    var AP = RP(457);
    const fP = new Set(["bedwars", "bridgeBattle", "buildAFactory2", "carDash", "classic", "clutch", "containmentBreach", "cooking", "defusal", "frontline", "goalRush", "greenville", "hideseek", "luckyBedwars", "murderMystery", "ninetyNineNights", "oneBlock", "plots", "pvpCiv", "secretSanta", "shooting", "skyIslands", "skyblock", "snowballForts", "tsunami"]);
    class sP {
      constructor(PP) {
        this.importGame = PP, this.loads = new Map, this.loaded = new Map
      }
      load(PP) {
        const JP = (0, AP.ec)(PP);
        if (!fP.has(JP)) return Promise.resolve(void 0);
        let RP = this.loads.get(JP);
        return RP || (RP = this.importGame(JP).then((PP => {
          const RP = PP.default;
          if ("function" !== typeof RP) throw new Error(`${JP}'s client code has no default-exported factory`);
          return this.loaded.set(JP, RP), RP
        })).catch((PP => {
          throw this.loads.delete(JP), PP
        })), this.loads.set(JP, RP)), RP
      }
      loadedFactory(PP) {
        const JP = (0, AP.ec)(PP);
        if (!fP.has(JP)) return;
        const RP = this.loaded.get(JP);
        if (!RP) throw new Error(`${JP}'s client code started before it loaded`);
        return RP
      }
    }
  },
  43238: (PP, JP, RP) => {
    function AP(PP, JP) {
      return Object.values({
        ...PP,
        ...JP
      }).filter((PP => null !== PP))
    }
    RP.d(JP, {
      b: () => AP
    })
  },
  43904: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => SP
    });
    var AP = RP(11763),
      fP = RP(37124),
      sP = RP(5441);

    function SP(PP) {
      if (PP === AP.e) return 0;
      const JP = (0, sP.b)(PP);
      if (void 0 !== JP && JP <= fP.MAX_BLOCK_ID) return JP;
      const RP = (0, sP.b)(PP.split("|")[0]);
      if (void 0 !== RP && RP <= fP.MAX_BLOCK_ID && (0, fP.rootMetaDescOf)(RP) === PP) return RP;
      throw new Error(`Invalid block name. You sent ${PP}. The only valid block names are 'Air' and those contained within the blockMetadata.ts file`)
    }
  },
  43294: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => fP
    });
    var AP = RP(16);
    class fP {
      constructor(PP) {
        this.screen = PP, this.hidesHud = !1
      }
      show(PP, JP) {
        this.screen.setFade(PP.colour, PP.alpha), this.screen.setLetterbox(!0 === JP.letterbox, PP.alpha < 1), this.setHudHidden(!0 === JP.hideHud)
      }
      clear() {
        this.screen.clear(), this.setHudHidden(!1)
      }
      setHudHidden(PP) {
        this.hidesHud !== PP && (this.hidesHud = PP, AP.e.set({
          isUiHiddenByCamera: PP
        }))
      }
    }
  },
  43285: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => sP,
      f: () => fP
    });
    var AP = RP(40548);

    function fP(PP) {
      var JP;
      const RP = "default" === PP.mode ? "movement" : null !== (JP = PP.playerFacing) && void 0 !== JP ? JP : "movement";
      return "cursor" === RP ? {
        facing: RP,
        mouseTurns: null
      } : {
        facing: RP,
        mouseTurns: "default" !== PP.mode && void 0 !== PP.playerLook ? "look" : "view"
      }
    }

    function sP(PP, JP, RP, fP, sP, SP) {
      return SP.bK = 0, SP.PB = 0, SP.pointedAt = void 0, void 0 !== fP ? sP ? (SP.pointedAt = fP, PP) : (0, AP.t)(fP.heading) : sP ? (SP.bK = JP, SP.PB = RP, PP) : (0, AP.t)(PP + JP)
    }
  },
  43269: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => UP
    });
    var AP = RP(43274),
      fP = RP(40548),
      sP = RP(40857);

    function SP(PP, JP, RP, AP) {
      if (!(AP > 0)) return JP;
      const fP = JP > PP ? Math.min(JP, PP + RP / AP) : Math.max(JP, PP - RP / AP);
      return Math.abs(JP - fP) < 1e-9 ? JP : fP
    }
    class GP {
      constructor() {
        this.phase = null, this.outMs = 0, this.holdMs = 0, this.inMs = 0, this.jB = 0, this.sinceTurnMs = 1 / 0, this.clearMs = 1 / 0, this.waiting = null, this.screen = {
          colour: AP.c,
          alpha: 0
        }
      }
      getScreen() {
        return this.screen
      }
      fadeOut(PP) {
        !this.isGoingOut() && this.sinceTurnMs < AP.i.minFadeTurnMs ? this.waiting = {
          turn: "out",
          transition: PP
        } : (this.waiting = null, this.startOut(PP))
      }
      fadeIn(PP) {
        this.isGoingOut() ? this.sinceTurnMs < AP.i.minFadeTurnMs ? this.waiting = {
          turn: "in",
          minMs: PP
        } : (this.waiting = null, this.startIn(PP)) : this.waiting = null
      }
      advance(PP) {
        const JP = this.waiting;
        if (null === JP) return this.step(PP);
        const RP = AP.i.minFadeTurnMs - this.sinceTurnMs;
        if (RP > PP) return this.step(PP);
        const fP = this.step(RP);
        return this.waiting = null, "out" === JP.turn ? this.startOut(JP.transition) : this.startIn(JP.minMs), this.step(PP - RP) || fP
      }
      isGoingOut() {
        return "out" === this.phase || "hold" === this.phase
      }
      startOut(PP) {
        ("in" === this.phase || null === this.phase && this.clearMs < AP.i.minFadeTurnMs) && (this.sinceTurnMs = 0), this.phase = "out", 0 === this.screen.alpha && (this.screen.colour = PP.colour), this.outMs = PP.outMs, this.holdMs = PP.holdMs, this.inMs = PP.inMs
      }
      startIn(PP) {
        this.isGoingOut() && (this.sinceTurnMs = 0), this.phase = "in", this.inMs = Math.max(PP, this.inMs)
      }
      step(PP) {
        const JP = this.screen;
        this.sinceTurnMs += PP, null === this.phase && (this.clearMs += PP);
        let RP = !1,
          fP = PP;
        if ("out" === this.phase) {
          const AP = (1 - JP.alpha) * this.outMs;
          if (JP.alpha = SP(JP.alpha, 1, PP, this.outMs), JP.alpha < 1) return !1;
          this.phase = "hold", this.jB = 0, fP = Math.max(0, PP - AP), RP = !0
        }
        let sP = PP;
        if ("hold" === this.phase) {
          this.jB += fP;
          const PP = Math.min(this.jB - this.holdMs, this.sinceTurnMs - AP.i.minFadeTurnMs);
          if (PP < 0 || RP) return RP;
          this.phase = "in", this.sinceTurnMs = PP, sP = PP
        }
        return "in" === this.phase && (JP.alpha = SP(JP.alpha, 0, sP, this.inMs), JP.alpha <= 0 && (this.phase = null, this.clearMs = 0)), RP
      }
    }
    var lP = RP(43258),
      wP = RP(43282),
      IP = RP(40875),
      gP = RP(2356),
      jP = RP(40321);

    function vP(PP, JP) {
      for (let RP = 0; RP < JP.length; RP++) JP[RP] = PP[RP]
    }

    function yP(PP, JP) {
      var RP;
      return null !== (RP = PP.fov) && void 0 !== RP ? RP : JP.getDefaultFov()
    }

    function zP(PP, JP, RP, AP, fP) {
      const sP = 2 / AP,
        SP = Math.exp(-sP * fP);
      for (let GP = 0; GP < PP.length; GP++) {
        const AP = PP[GP] - RP[GP],
          lP = (JP[GP] + sP * AP) * fP;
        PP[GP] = RP[GP] + (AP + lP) * SP, JP[GP] = (JP[GP] - sP * lP) * SP
      }
    }
    class pP {
      constructor(PP, JP, RP, AP) {
        var sP, SP, GP, lP, wP;
        this.settings = PP, this.dg = JP, this.targets = RP, this.base = void 0, this.closestDistance = void 0, this.furthestDistance = void 0, this.goal = void 0, this.framedTargets = !1, this.smoothed = [0, 0, 0, 0, 0, 0], this.Yp = [0, 0, 0, 0, 0, 0], this.started = !1, this.angles = {
          heading: 0,
          pitch: 0
        }, this.points = [], this.forward = [0, 0, 0], this.base = {
          heading: (0, fP.t)((0, gP.l)(null !== (sP = PP.viewHeading) && void 0 !== sP ? sP : 0)),
          pitch: (0, fP.j)((0, gP.l)(null !== (SP = PP.viewElevation) && void 0 !== SP ? SP : 45))
        }, this.closestDistance = null !== (GP = PP.closestDistance) && void 0 !== GP ? GP : Math.min(6, null !== (lP = PP.furthestDistance) && void 0 !== lP ? lP : 1 / 0), this.furthestDistance = null !== (wP = PP.furthestDistance) && void 0 !== wP ? wP : Math.max(64, this.closestDistance);
        const IP = (0, fP.f)(this.base.heading, this.base.pitch, this.forward),
          jP = AP.position,
          vP = this.closestDistance;
        this.goal = [jP[0] + IP[0] * vP, jP[1] + IP[1] * vP, jP[2] + IP[2] * vP, vP, this.base.heading, this.base.pitch]
      }
      update(PP, JP, RP) {
        var AP, sP;
        this.placeGoal(null !== (AP = this.settings.fov) && void 0 !== AP ? AP : this.dg.getBaseFov()), this.goal[4] = (0, fP.y)(this.smoothed[4], this.base.heading), this.goal[5] = this.base.pitch;
        const SP = null !== (sP = this.settings.smoothMs) && void 0 !== sP ? sP : 400;
        !this.started || SP < 1 ? (vP(this.goal, this.smoothed), this.Yp.fill(0), this.started = !0) : zP(this.smoothed, this.Yp, this.goal, SP, PP), this.angles.heading = this.smoothed[4], this.angles.pitch = (0, fP.j)(this.smoothed[5]), JP.apply(this.angles, RP);
        const GP = (0, fP.f)(RP.heading, RP.pitch, this.forward);
        for (let fP = 0; fP < 3; fP++) RP.position[fP] = this.smoothed[fP] - GP[fP] * this.smoothed[3];
        RP.fov = yP(this.settings, this.dg)
      }
      continueFrom(PP) {
        PP instanceof pP && (vP(PP.goal, this.goal), vP(PP.smoothed, this.smoothed), vP(PP.Yp, this.Yp), this.framedTargets = PP.framedTargets, this.started = PP.started)
      }
      reset() {
        this.Yp.fill(0), this.started = !1
      }
      placeGoal(PP) {
        var JP;
        let RP = 0;
        for (const IP of this.settings.targets) {
          const PP = this.targets.currentAimPoint(IP);
          PP && (0, lP.k)(PP, this.pointAt(RP++))
        }
        if (RP > 0) this.framedTargets = !0;
        else if (!this.framedTargets) {
          const PP = this.targets.aimPoint(this.dg.localPlayerId);
          PP && (0, lP.k)(PP, this.pointAt(RP++))
        }
        const AP = this.goal;
        if (0 === RP) return void(AP[3] = this.withinDistances(AP[3]));
        for (let lP = 0; lP < 3; lP++) {
          let PP = 1 / 0,
            JP = -1 / 0;
          for (let AP = 0; AP < RP; AP++) PP = Math.min(PP, this.points[AP][lP]), JP = Math.max(JP, this.points[AP][lP]);
          AP[lP] = (PP + JP) / 2
        }
        let fP = 0;
        for (let lP = 0; lP < RP; lP++) {
          const PP = this.points[lP];
          fP = Math.max(fP, Math.hypot(PP[0] - AP[0], PP[1] - AP[1], PP[2] - AP[2]))
        }
        const sP = Math.tan((0, gP.l)(PP) / 2),
          SP = Math.atan(sP * (!0 === this.settings.letterbox ? jP.h : 1)),
          GP = Math.atan(sP * this.dg.getAspectRatio()),
          wP = (fP + (null !== (JP = this.settings.padding) && void 0 !== JP ? JP : 2)) / Math.sin(Math.min(SP, GP));
        AP[3] = this.withinDistances(wP)
      }
      withinDistances(PP) {
        return Math.min(this.furthestDistance, Math.max(this.closestDistance, PP))
      }
      pointAt(PP) {
        return PP === this.points.length && this.points.push([0, 0, 0]), this.points[PP]
      }
    }
    class xP {
      constructor(PP) {
        this.limits = PP, this.yawOffset = 0, this.pitchOffset = 0, this.xp = 0, this.pointedAt = null
      }
      continueFrom(PP) {
        this.limits && (this.yawOffset = PP.yawOffset, this.pitchOffset = PP.pitchOffset, this.xp = PP.xp)
      }
      update(PP, JP) {
        const RP = this.limits;
        if (!RP) return;
        const AP = Number.isFinite(JP.bK) ? JP.bK : 0,
          fP = Number.isFinite(JP.PB) ? JP.PB : 0;
        if (JP.pointedAt) this.xp = 0, this.pointedAt = {
          heading: JP.pointedAt.heading,
          pitch: JP.pointedAt.pitch
        };
        else if (0 !== AP || 0 !== fP) this.xp = 0, this.yawOffset += AP, this.pitchOffset += fP;
        else {
          const JP = Math.max(0, this.xp + PP - 200) - Math.max(0, this.xp - 200);
          if (this.xp += PP, void 0 !== RP.returnMs && JP > 0) {
            const PP = RP.returnMs > 0 ? Math.exp(-3 * JP / RP.returnMs) : 0;
            this.yawOffset *= PP, this.pitchOffset *= PP
          }
        }
        this.clampOffsets(RP)
      }
      clampOffsets(PP) {
        if (PP.maxYaw >= 180) this.yawOffset = (0, fP.u)(0, this.yawOffset);
        else {
          const JP = (0, gP.l)(PP.maxYaw);
          this.yawOffset = Math.max(-JP, Math.min(JP, this.yawOffset))
        }
        const JP = (0, gP.l)(PP.maxPitch);
        this.pitchOffset = Math.max(-JP, Math.min(JP, this.pitchOffset))
      }
      apply(PP, JP) {
        this.pointedAt && this.limits && (this.yawOffset = (0, fP.u)(PP.heading, this.pointedAt.heading), this.pitchOffset = this.pointedAt.pitch - PP.pitch, this.pointedAt = null, this.clampOffsets(this.limits));
        const RP = (0, fP.j)(PP.pitch + this.pitchOffset);
        this.pitchOffset = RP - PP.pitch, JP.heading = (0, fP.t)(PP.heading + this.yawOffset), JP.pitch = RP
      }
      unapply(PP, JP) {
        JP.heading = (0, fP.t)(PP.heading - this.yawOffset), JP.pitch = (0, fP.j)(PP.pitch - this.pitchOffset)
      }
    }
    const LP = 1e-6;

    function HP(PP) {
      return Math.sqrt(PP[0] * PP[0] + PP[1] * PP[1] + PP[2] * PP[2])
    }

    function ZP(PP, JP, RP, AP, fP) {
      const sP = fP * fP,
        SP = sP * fP;
      return (2 * SP - 3 * sP + 1) * PP + (SP - 2 * sP + fP) * JP + (-2 * SP + 3 * sP) * RP + (SP - sP) * AP
    }

    function nP(PP, JP, RP, AP, fP) {
      const sP = fP * fP;
      return (6 * sP - 6 * fP) * PP + (3 * sP - 4 * fP + 1) * JP + (-6 * sP + 6 * fP) * RP + (3 * sP - 2 * fP) * AP
    }

    function DP(PP, JP) {
      const RP = JP[0] - PP[0],
        AP = JP[1] - PP[1],
        fP = JP[2] - PP[2];
      return Math.sqrt(RP * RP + AP * AP + fP * fP)
    }

    function TP(PP, JP, RP, AP, fP, sP) {
      for (let SP = 0; SP < 3; SP++) sP[SP] = fP ? PP[SP] * AP : RP[SP] - JP[SP];
      return fP && function(PP, JP) {
        const RP = HP(PP);
        if (RP > JP) {
          const AP = JP / RP;
          PP[0] *= AP, PP[1] *= AP, PP[2] *= AP
        }
      }(sP, 3 * DP(JP, RP)), sP
    }

    function hP(PP, JP, RP, AP) {
      for (let fP = 0; fP < 3; fP++) AP[fP] = 6 * (JP[fP] - PP[fP]) - 2 * RP[fP];
      if (HP(AP) < LP)
        for (let fP = 0; fP < 3; fP++) AP[fP] = JP[fP] - PP[fP];
      return AP
    }

    function aP(PP, JP) {
      return [2 * JP[0] - PP[0], 2 * JP[1] - PP[1], 2 * JP[2] - PP[2]]
    }

    function YP(PP, JP, RP, AP, fP, sP, SP) {
      if (!sP && !SP) return 0;
      const GP = sP ? PP : 2 * JP - RP,
        lP = SP ? RP : 2 * JP - PP,
        wP = sP ? AP : fP,
        IP = SP ? fP : AP,
        gP = (JP - GP) / wP,
        jP = (lP - JP) / IP;
      if (gP * jP <= 0) return 0;
      const vP = (lP - GP) / (wP + IP),
        yP = 3 * Math.min(Math.abs(gP), Math.abs(jP));
      return Math.max(-yP, Math.min(yP, vP))
    }

    function iP(PP, JP, RP, AP, fP, sP, SP) {
      const {
        u: GP,
        segmentMs: lP
      } = PP;
      if (!PP.curved) return RP + (AP - RP) * GP;
      return ZP(RP, YP(JP, RP, AP, PP.beforeMs, lP, sP, !0) * lP, AP, YP(RP, AP, fP, lP, PP.afterMs, !0, SP) * lP, GP)
    }

    function WP(PP) {
      return Math.abs(PP.pitch) >= fP.c
    }
    class mP {
      constructor(PP, JP, RP, AP, fP) {
        this.nodes = PP, this.prevNodes = RP, this.nextNodes = AP, this.tangents = void 0, this.derivative = [0, 0, 0], this.beforeAngles = {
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
        }, this.tangents = PP.map(((PP, RP) => this.nodeTangent(JP, fP, RP)))
      }
      sample(PP, JP, RP) {
        const {
          index: AP,
          toIndex: sP,
          segmentMs: SP,
          curved: GP
        } = PP, lP = this.fromAngles, wP = this.toAngles, IP = this.nodeAngles(AP, RP.position, JP, lP), gP = this.nodeAngles(sP, RP.position, JP, wP);
        if (SP > 0 && "aim" !== IP && "aim" !== gP && this.liveTangent(PP, lP)) return RP.heading = (0, fP.t)(lP.heading), void(RP.pitch = lP.pitch);
        if ("none" === IP && "none" === gP) return;
        !GP && SP > 0 && ("tangent" === IP && this.liveTangent(PP, lP), "tangent" === gP && this.liveTangent(PP, wP)), "none" === IP ? (0, fP.k)(wP, lP) : "none" === gP && (0, fP.k)(lP, wP);
        const jP = GP && PP.beforeIndex >= 0 && "none" !== this.nodeAngles(PP.beforeIndex, RP.position, JP, this.beforeAngles),
          vP = GP && PP.afterIndex >= 0 && "none" !== this.nodeAngles(PP.afterIndex, RP.position, JP, this.afterAngles),
          yP = (0, fP.y)(lP.heading, wP.heading),
          zP = iP(PP, jP ? (0, fP.y)(lP.heading, this.beforeAngles.heading) : 0, lP.heading, yP, vP ? (0, fP.y)(yP, this.afterAngles.heading) : 0, jP, vP);
        RP.heading = (0, fP.t)(zP), RP.pitch = (0, fP.j)(iP(PP, this.beforeAngles.pitch, lP.pitch, wP.pitch, this.afterAngles.pitch, jP, vP))
      }
      nodeAngles(PP, JP, RP, AP) {
        const fP = this.rawNodeAngles(PP, JP, RP, AP);
        return "none" !== fP && WP(AP) && !this.borrowHeading(this.prevNodes[PP], JP, RP, AP) && this.borrowHeading(this.nextNodes[PP], JP, RP, AP), fP
      }
      borrowHeading(PP, JP, RP, AP) {
        const fP = this.borrowedAngles;
        return !(PP < 0 || "none" === this.rawNodeAngles(PP, JP, RP, fP) || WP(fP)) && (AP.heading = fP.heading, !0)
      }
      rawNodeAngles(PP, JP, RP, AP) {
        const sP = this.nodes[PP].keyframe;
        if (sP.lookDirection) return (0, fP.l)(sP.lookDirection, AP), "aim";
        if (void 0 !== sP.lookAt) {
          const PP = RP(sP.lookAt);
          if (PP) return (0, fP.r)(JP, PP, AP), "aim"
        }
        const SP = this.tangents[PP];
        return SP ? ((0, fP.k)(SP, AP), "tangent") : "none"
      }
      liveTangent(PP, JP) {
        const RP = this.nodes[PP.index].position,
          AP = this.nodes[PP.toIndex].position,
          sP = this.derivative;
        for (let fP = 0; fP < 3; fP++) sP[fP] = nP(RP[fP], PP.fromTangent[fP], AP[fP], PP.toTangent[fP], PP.u);
        return HP(sP) > 1e-9 ? ((0, fP.l)(sP, JP), !0) : !(DP(RP, AP) < LP) && ((0, fP.l)(hP(RP, AP, PP.u < .5 ? PP.toTangent : PP.fromTangent, sP), JP), !0)
      }
      nodeTangent(PP, JP, RP) {
        var AP;
        const sP = PP[RP];
        if (HP(sP) > 1e-9) return (0, fP.l)(sP, {
          heading: 0,
          pitch: 0
        });
        const SP = null !== (AP = this.restDirectionTo(RP, RP + 1, PP, JP)) && void 0 !== AP ? AP : this.restDirectionTo(RP, RP - 1, PP, JP);
        return SP ? (0, fP.l)(SP, {
          heading: 0,
          pitch: 0
        }) : null
      }
      restDirectionTo(PP, JP, RP, AP) {
        const fP = this.nodes[PP],
          sP = this.nodes[JP];
        if (!sP || DP(fP.position, sP.position) < LP) return null;
        const [SP, GP] = JP > PP ? [fP, sP] : [sP, fP], lP = TP(RP[JP], SP.position, GP.position, GP.timeMs - SP.timeMs, AP, [0, 0, 0]);
        return hP(SP.position, GP.position, lP, [0, 0, 0])
      }
    }

    function OP(PP, JP) {
      const RP = PP.lookDirection || JP.lookDirection ? function(PP, JP) {
        if (!PP || !JP) return PP === JP;
        const RP = HP(PP),
          AP = HP(JP);
        return Math.hypot(PP[0] / RP - JP[0] / AP, PP[1] / RP - JP[1] / AP, PP[2] / RP - JP[2] / AP) < LP
      }(PP.lookDirection, JP.lookDirection) : (AP = PP.lookAt, fP = JP.lookAt, "object" !== typeof AP || "object" !== typeof fP ? AP === fP : DP(AP, fP) < LP);
      var AP, fP;
      return DP(PP.position, JP.position) < LP && PP.fov === JP.fov && RP
    }
    class rP {
      constructor(PP, JP, RP) {
        if (this.smooth = JP, this.nodes = void 0, this.velocities = void 0, this.prevNodes = void 0, this.nextNodes = void 0, this.prevGaps = void 0, this.nextGaps = void 0, this.loopMs = void 0, this.aim = void 0, this.segment = {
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
          }, 0 === PP.length) throw new Error("A camera path needs at least one keyframe");
        for (let sP = 1; sP < PP.length; sP++)
          if (!(PP[sP].timeMs > PP[sP - 1].timeMs)) throw new Error("Camera path keyframe times must strictly increase");
        this.nodes = PP.map((PP => {
          var JP;
          return {
            timeMs: PP.timeMs,
            position: [...PP.position],
            keyframe: PP,
            easing: (0, sP.t)(null !== (JP = PP.easing) && void 0 !== JP ? JP : "linear")
          }
        }));
        const AP = this.nodes[0],
          fP = this.nodes[this.nodes.length - 1],
          SP = RP && this.nodes.length > 1;
        SP && !OP(AP.keyframe, fP.keyframe) && this.nodes.push({
          ...AP,
          timeMs: fP.timeMs + (fP.timeMs - AP.timeMs) / (this.nodes.length - 1)
        }), this.loopMs = SP ? this.nodes[this.nodes.length - 1].timeMs - AP.timeMs : 0, this.prevNodes = this.nodes.map(((PP, JP) => this.neighbour(JP, -1))), this.nextNodes = this.nodes.map(((PP, JP) => this.neighbour(JP, 1))), this.prevGaps = this.prevNodes.map(((PP, JP) => PP >= 0 ? this.gapMs(JP, -1) : 0)), this.nextGaps = this.nextNodes.map(((PP, JP) => PP >= 0 ? this.gapMs(JP, 1) : 0)), this.velocities = this.nodes.map(((PP, JP) => {
          const RP = this.prevNodes[JP],
            AP = this.nextNodes[JP];
          return function(PP, JP, RP, AP, fP, sP) {
            if (sP[0] = 0, sP[1] = 0, sP[2] = 0, !PP && !RP) return sP;
            const SP = null !== PP && void 0 !== PP ? PP : aP(null !== RP && void 0 !== RP ? RP : JP, JP),
              GP = null !== RP && void 0 !== RP ? RP : aP(null !== PP && void 0 !== PP ? PP : JP, JP),
              lP = PP ? AP : fP,
              wP = RP ? fP : AP,
              IP = DP(SP, JP),
              gP = DP(JP, GP);
            if (IP < LP || gP < LP) return sP;
            const jP = Math.sqrt(IP),
              vP = Math.sqrt(gP),
              yP = (jP + vP) / (lP + wP);
            for (let zP = 0; zP < 3; zP++) {
              const PP = (JP[zP] - SP[zP]) / jP - (GP[zP] - SP[zP]) / (jP + vP) + (GP[zP] - JP[zP]) / vP;
              sP[zP] = PP * yP
            }
            return sP
          }(RP >= 0 ? this.nodes[RP].position : null, PP.position, AP >= 0 ? this.nodes[AP].position : null, this.prevGaps[JP], this.nextGaps[JP], [0, 0, 0])
        })), this.aim = new mP(this.nodes, this.velocities, this.prevNodes, this.nextNodes, JP)
      }
      sample(PP, JP, RP, AP) {
        const fP = this.findSegment(this.pathTime(PP));
        this.samplePosition(fP, AP.position), this.aim.sample(fP, JP, AP);
        const {
          beforeIndex: sP,
          afterIndex: SP
        } = fP;
        AP.fov = iP(fP, sP >= 0 ? this.fovAt(sP, RP) : 0, this.fovAt(fP.index, RP), this.fovAt(fP.toIndex, RP), SP >= 0 ? this.fovAt(SP, RP) : 0, sP >= 0, SP >= 0)
      }
      pathTime(PP) {
        const JP = this.nodes[0].timeMs;
        if (this.loopMs <= 0 || PP <= JP) return PP;
        const RP = PP - JP;
        return JP + RP - this.loopMs * Math.floor(RP / this.loopMs)
      }
      findSegment(PP) {
        const JP = this.nodes,
          RP = this.segment;
        let AP = RP.index;
        for (PP < JP[AP].timeMs && (AP = 0); AP < JP.length - 2 && JP[AP + 1].timeMs <= PP;) AP++;
        const fP = Math.min(AP + 1, JP.length - 1),
          SP = JP[fP].timeMs - JP[AP].timeMs;
        return RP.index = AP, RP.toIndex = fP, RP.segmentMs = SP, RP.u = SP > 0 ? (0, sP.p)((PP - JP[AP].timeMs) / SP, JP[AP].easing) : 1, RP.curved = this.smooth && SP > 0, RP.beforeIndex = this.prevNodes[AP], RP.afterIndex = this.nextNodes[fP], RP.beforeMs = this.prevGaps[AP], RP.afterMs = this.nextGaps[fP], RP
      }
      samplePosition(PP, JP) {
        const {
          fromTangent: RP,
          toTangent: AP,
          curved: fP
        } = PP, sP = this.nodes[PP.index].position, SP = this.nodes[PP.toIndex].position;
        TP(this.velocities[PP.index], sP, SP, PP.segmentMs, fP, RP), TP(this.velocities[PP.toIndex], sP, SP, PP.segmentMs, fP, AP);
        const GP = PP.u;
        for (let lP = 0; lP < 3; lP++) JP[lP] = fP ? ZP(sP[lP], RP[lP], SP[lP], AP[lP], GP) : sP[lP] + (SP[lP] - sP[lP]) * GP
      }
      fovAt(PP, JP) {
        var RP;
        return null !== (RP = this.nodes[PP].keyframe.fov) && void 0 !== RP ? RP : JP
      }
      neighbour(PP, JP) {
        const RP = this.nodes.length - 1,
          AP = PP + JP;
        return AP >= 0 && AP <= RP ? AP : this.loopMs <= 0 || RP < 2 ? -1 : AP < 0 ? RP - 1 : 1
      }
      gapMs(PP, JP) {
        const RP = this.nodes.length - 1;
        if (1 === JP) {
          const JP = PP === RP ? 0 : PP;
          return this.nodes[JP + 1].timeMs - this.nodes[JP].timeMs
        }
        const AP = 0 === PP ? RP : PP;
        return this.nodes[AP].timeMs - this.nodes[AP - 1].timeMs
      }
    }

    function XP(PP, JP, RP) {
      return null !== RP && Number.isFinite(RP) ? (PP.set(JP, RP), RP) : PP.get(JP)
    }
    class oP {
      constructor(PP) {
        this.dg = PP, this.lastFeet = new Map, this.lastAimPoints = new Map, this.lastHeadings = new Map, this.lastPitches = new Map, this.lastLookHeadings = new Map, this.readFeet = void 0, this.readAimPoint = void 0, this.readFeet = JP => PP.getEntityPosition(JP), this.readAimPoint = JP => PP.getEntityAimPoint(JP)
      }
      aimPoint(PP) {
        return "string" !== typeof PP ? (0, lP.s)(PP, 3) ? PP : null : this.resolve(PP, this.readAimPoint, this.lastAimPoints)
      }
      currentAimPoint(PP) {
        const JP = "string" === typeof PP ? this.dg.getEntityAimPoint(PP) : PP;
        return JP && (0, lP.s)(JP, 3) ? JP : null
      }
      feetPosition(PP) {
        return this.resolve(PP, this.readFeet, this.lastFeet)
      }
      heading(PP) {
        const JP = XP(this.lastHeadings, PP, this.dg.getEntityHeading(PP));
        return void 0 !== JP ? JP : PP === this.dg.localPlayerId ? 0 : this.heading(this.dg.localPlayerId)
      }
      pitch(PP) {
        var JP;
        return null !== (JP = XP(this.lastPitches, PP, this.dg.getEntityPitch(PP))) && void 0 !== JP ? JP : 0
      }
      lookHeading(PP) {
        var JP;
        return null !== (JP = XP(this.lastLookHeadings, PP, this.dg.getEntityLookHeading(PP))) && void 0 !== JP ? JP : this.heading(PP)
      }
      resolve(PP, JP, RP) {
        const AP = JP(PP);
        let fP = RP.get(PP);
        return AP && (0, lP.s)(AP, 3) ? (fP || (fP = [0, 0, 0], RP.set(PP, fP)), fP[0] = AP[0], fP[1] = AP[1], fP[2] = AP[2], fP) : fP || (PP === this.dg.localPlayerId ? null : this.resolve(this.dg.localPlayerId, JP, RP))
      }
    }
    const NP = 20 * Math.PI / 180,
      cP = Math.cos(NP);
    class FP {
      constructor() {
        this.distance = -1, this.nearest = new Float64Array(8).fill(1 / 0), this.nearestDir = new Float64Array(24), this.slice = 0, this.sliceLeftMs = 50
      }
      update(PP, JP, RP, AP) {
        this.advance(AP);
        const fP = this.slice;
        PP < JP && (PP < this.nearest[fP] || !this.holdsAlong(fP, RP)) && (this.nearest[fP] = PP, this.nearestDir.set(RP, 3 * fP));
        let sP = Math.min(PP, JP);
        for (let lP = 0; lP < 8; lP++) this.nearest[lP] < sP && this.holdsAlong(lP, RP) && (sP = this.nearest[lP]);
        const SP = this.distance,
          GP = SP < 0 || sP <= SP ? sP : sP + (SP - sP) * Math.exp(-AP / 150);
        return JP - GP < .001 ? (this.reset(), JP) : (this.distance = GP, GP)
      }
      reset() {
        this.distance = -1, this.clearHold()
      }
      Wk(PP) {
        this.distance = PP.distance, this.nearest.set(PP.nearest), this.nearestDir.set(PP.nearestDir), this.slice = PP.slice, this.sliceLeftMs = PP.sliceLeftMs
      }
      clearHold() {
        this.nearest.fill(1 / 0), this.slice = 0, this.sliceLeftMs = 50
      }
      holdsAlong(PP, JP) {
        const RP = 3 * PP;
        return JP[0] * this.nearestDir[RP] + JP[1] * this.nearestDir[RP + 1] + JP[2] * this.nearestDir[RP + 2] >= cP
      }
      advance(PP) {
        if (PP >= 400) this.clearHold();
        else
          for (this.sliceLeftMs -= PP; this.sliceLeftMs <= 0;) this.slice = (this.slice + 1) % 8, this.nearest[this.slice] = 1 / 0, this.sliceLeftMs += 50
      }
    }

    function kP(PP) {
      return {
        heading: PP.heading,
        pitch: PP.pitch
      }
    }

    function qP(PP, JP) {
      Number.isFinite(PP.heading) && Number.isFinite(PP.pitch) || (0, fP.k)(JP, PP)
    }

    function eP(PP, JP, RP, AP, sP) {
      if (JP) return void(0, fP.l)(JP, sP);
      const SP = AP.aimPoint(RP);
      SP && (0, fP.r)(PP, SP, sP)
    }
    class dP {
      constructor(PP, JP, RP, AP) {
        this.settings = PP, this.dg = JP, this.targets = RP, this.base = void 0, this.base = kP(AP)
      }
      update(PP, JP, RP) {
        var AP;
        const fP = this.settings;
        (0, lP.k)(fP.position, RP.position), eP(fP.position, fP.lookDirection, null !== (AP = fP.lookAt) && void 0 !== AP ? AP : this.dg.localPlayerId, this.targets, this.base), JP.apply(this.base, RP), RP.fov = yP(fP, this.dg)
      }
      continueFrom(PP) {
        PP instanceof dP && (0, fP.k)(PP.base, this.base)
      }
      reset(PP) {
        qP(this.base, PP)
      }
    }
    class KP {
      constructor(PP, JP, RP, AP) {
        this.settings = PP, this.dg = JP, this.targets = RP, this.base = void 0, this.goal = void 0, this.lastFeet = [0, 0, 0], this.foundFeet = !1, this.smoothed = [0, 0, 0], this.Yp = [0, 0, 0], this.started = !1, this.pull = new FP, this.toCamera = [0, 0, 0], this.aimOrigin = [0, 0, 0], this.eyeHeading = NaN, this.eyePitch = NaN, this.drag = new IP.d, this.dragged = {
          heading: 0,
          pitch: 0
        }, this.base = kP(AP), this.goal = [...AP.position]
      }
      update(PP, JP, RP, AP) {
        var sP, SP;
        const GP = this.settings,
          wP = null !== (sP = GP.target) && void 0 !== sP ? sP : this.dg.localPlayerId,
          IP = this.targets.feetPosition(wP),
          gP = "eye" === GP.anchor,
          jP = gP && !GP.lookDirection && void 0 === GP.lookAt;
        this.drag.update(AP);
        let vP = !1;
        var pP, xP;
        IP && (vP = this.foundFeet && DP(this.lastFeet, IP) > 32 + .1 * PP, (0, lP.k)(IP, this.lastFeet), this.foundFeet = !0, this.placeGoal(null !== (pP = gP ? this.targets.aimPoint(wP) : null) && void 0 !== pP ? pP : IP, wP), jP || this.drag.orbit(this.goal, null !== (xP = this.targets.aimPoint(wP)) && void 0 !== xP ? xP : IP));
        const LP = null !== (SP = GP.smoothMs) && void 0 !== SP ? SP : 0;
        !this.started || LP < 1 || vP ? ((0, lP.k)(this.goal, this.smoothed), this.Yp.fill(0), this.started = !0) : zP(this.smoothed, this.Yp, this.goal, LP, PP), vP && this.pull.reset(), (0, lP.k)(this.smoothed, RP.position);
        const HP = !0 === GP.avoidTerrain ? this.pullIn(wP, PP, RP) : 1;
        let ZP = this.goal;
        if ("target" === GP.offsetSpace) ZP = RP.position;
        else if (HP < 1) {
          ZP = this.aimOrigin;
          for (let PP = 0; PP < 3; PP++) ZP[PP] = RP.position[PP] + (this.goal[PP] - this.smoothed[PP]) * HP
        }
        if (jP) {
          const JP = this.targets.lookHeading(wP),
            RP = this.targets.pitch(wP),
            AP = 1 - Math.exp(-PP / 50),
            sP = (0, fP.t)(this.eyeHeading + (0, fP.u)(this.eyeHeading, JP) * AP),
            SP = this.eyePitch + (RP - this.eyePitch) * AP,
            GP = wP !== this.dg.localPlayerId && Number.isFinite(sP) && Number.isFinite(SP) && !vP;
          this.eyeHeading = GP ? sP : (0, fP.t)(JP), this.eyePitch = GP ? SP : RP, this.base.heading = this.eyeHeading, this.base.pitch = this.eyePitch
        } else {
          var nP;
          this.eyeHeading = NaN, this.eyePitch = NaN, eP(ZP, GP.lookDirection, null !== (nP = GP.lookAt) && void 0 !== nP ? nP : wP, this.targets, this.base)
        }
        JP.apply(jP && this.drag.turned ? this.drag.look(this.base, this.dragged) : this.base, RP), RP.fov = yP(GP, this.dg)
      }
      continueFrom(PP) {
        PP instanceof KP && (0, AP.n)(PP.settings.target, this.settings.target) && ((0, fP.k)(PP.base, this.base), (0, lP.k)(PP.goal, this.goal), (0, lP.k)(PP.lastFeet, this.lastFeet), this.foundFeet = PP.foundFeet, (0, lP.k)(PP.smoothed, this.smoothed), (0, lP.k)(PP.Yp, this.Yp), this.started = PP.started, this.eyeHeading = PP.eyeHeading, this.eyePitch = PP.eyePitch, PP.settings.anchor === this.settings.anchor && this.drag.Wk(PP.drag), !0 === PP.settings.avoidTerrain && this.pull.Wk(PP.pull))
      }
      reset(PP) {
        qP(this.base, PP), this.Yp.fill(0), this.started = !1, this.pull.reset(), this.eyeHeading = NaN, this.eyePitch = NaN
      }
      pullIn(PP, JP, RP) {
        const AP = this.targets.aimPoint(PP),
          fP = RP.position,
          sP = AP ? DP(AP, fP) : NaN;
        if (!AP || !(sP > 0)) return this.pull.reset(), 1;
        const SP = this.toCamera;
        for (let lP = 0; lP < 3; lP++) SP[lP] = (fP[lP] - AP[lP]) / sP;
        const GP = this.pull.update(function(PP, JP, RP, AP) {
          const fP = PP.raycastTerrain(JP, RP, AP);
          return null !== fP && Number.isFinite(fP) ? Math.min(AP, Math.max(0, fP - .2)) : AP
        }(this.dg, AP, SP, sP), sP, SP, JP);
        if (GP >= sP) return 1;
        for (let lP = 0; lP < 3; lP++) fP[lP] = AP[lP] + SP[lP] * GP;
        return GP / sP
      }
      placeGoal(PP, JP) {
        const RP = this.settings.offset;
        let AP = RP[0],
          fP = RP[2];
        if ("target" === this.settings.offsetSpace) {
          const PP = this.targets.heading(JP),
            sP = Math.cos(PP),
            SP = Math.sin(PP);
          AP = RP[0] * sP + RP[2] * SP, fP = -RP[0] * SP + RP[2] * sP
        }
        this.goal[0] = PP[0] + AP, this.goal[1] = PP[1] + RP[1], this.goal[2] = PP[2] + fP
      }
    }
    class BP {
      constructor(PP, JP, RP, AP) {
        var fP, sP;
        this.settings = PP, this.dg = JP, this.sampler = void 0, this.base = void 0, this.resolveTarget = void 0, this.elapsedMs = 0, this.sampler = PP.keyframes.length > 0 ? new rP(PP.keyframes, null === (fP = PP.smooth) || void 0 === fP || fP, null !== (sP = PP.loop) && void 0 !== sP && sP) : null, this.base = (0, lP.i)(AP, (0, lP.n)()), this.resolveTarget = PP => RP.aimPoint(PP)
      }
      update(PP, JP, RP) {
        this.elapsedMs += PP;
        const AP = yP(this.settings, this.dg);
        this.sampler ? this.sampler.sample(this.elapsedMs, this.resolveTarget, AP, this.base) : this.base.fov = AP, (0, lP.k)(this.base.position, RP.position), RP.fov = this.base.fov, JP.apply(this.base, RP)
      }
      continueFrom(PP) {
        PP instanceof BP && (0, AP.n)(PP.settings.keyframes, this.settings.keyframes) && (this.elapsedMs = PP.elapsedMs, (0, lP.i)(PP.base, this.base))
      }
      reset(PP) {
        qP(this.base, PP), Number.isFinite(this.elapsedMs) || (this.elapsedMs = 0)
      }
    }

    function QP(PP, JP) {
      return (0, AP.q)(PP, JP)
    }
    class CP {
      constructor(PP, JP, RP) {
        var AP;
        this.settings = PP, this.dg = JP, this.pose = void 0, this.lastGoodPose = void 0, this.look = void 0, this.targets = void 0, this.mode = void 0, this.warnedNonFinite = !1;
        const fP = null !== RP && RP.settings.mode === PP.mode,
          sP = fP ? RP.pose : JP.getDefaultPose();
        this.pose = (0, lP.i)(sP, (0, lP.n)()), this.lastGoodPose = (0, lP.i)(fP ? RP.lastGoodPose : sP, (0, lP.n)()), this.look = new xP(PP.playerLook), this.targets = null !== (AP = null === RP || void 0 === RP ? void 0 : RP.targets) && void 0 !== AP ? AP : new oP(JP);
        const SP = (0, lP.i)(sP, (0, lP.n)());
        fP && RP.look.unapply(SP, SP), this.mode = function(PP, JP, RP, AP) {
          switch (PP.mode) {
            case "fixed":
              return new dP(PP, JP, RP, AP);
            case "follow":
              return new KP(PP, JP, RP, AP);
            case "path":
              return new BP(PP, JP, RP, AP);
            case "frame":
              return new pP(PP, JP, RP, AP)
          }
        }(PP, JP, this.targets, SP), fP && (this.look.continueFrom(RP.look), this.mode.continueFrom(RP.mode))
      }
      update(PP, JP) {
        return this.look.update(PP, JP), this.mode.update(PP, this.look, this.pose, JP), (0, lP.r)(this.pose) ? (0, lP.i)(this.pose, this.lastGoodPose) : (this.warnedNonFinite || (console.warn("Scripted camera produced a non-finite pose; holding the last good one"), this.warnedNonFinite = !0), (0, lP.i)(this.lastGoodPose, this.pose), this.mode.reset((0, lP.r)(this.lastGoodPose) ? this.lastGoodPose : this.dg.getDefaultPose())), this.pose
      }
    }

    function MP(PP) {
      return [0, 0, PP[2], PP[3]]
    }
    class UP {
      constructor(PP) {
        this.dg = PP, this.settings = {
          mode: "default"
        }, this.pending = null, this.fade = new GP, this.shot = null, this.blend = null, this.mixed = (0, lP.n)(), this.output = (0, lP.n)(), this.hasOutput = !1, this.loadingPositions = [], this.loadingSlots = Array.from({
          length: 3
        }, (() => [0, 0, 0]))
      }
      setSettings(PP) {
        const JP = (0, wP.d)(PP);
        if ((0, AP.n)(JP, this.pending ? this.pending.settings : this.settings)) return;
        const RP = QP(this.settings, JP);
        if (void 0 !== JP.transition && !RP) return this.pending = {
          settings: JP,
          shot: "default" === JP.mode ? null : new CP(JP, this.dg, null)
        }, void this.fade.fadeOut(JP.transition);
        const fP = null !== this.pending;
        this.pending = null, !fP && RP || this.fade.fadeIn(AP.i.minTransitionFadeMs), this.show(JP, !1)
      }
      show(PP, JP) {
        var RP, fP;
        if ((0, AP.n)(PP, this.settings)) return;
        const SP = !JP && QP(this.settings, PP);
        this.settings = PP;
        const GP = null !== this.blend && this.blend.elapsedMs > 0,
          wP = (0, lP.i)(this.hasOutput ? this.output : this.dg.getDefaultPose(), (0, lP.n)());
        if (this.shot = "default" === PP.mode ? null : new CP(PP, this.dg, JP ? null : this.shot), SP) return;
        const IP = JP || !this.shot && !this.hasOutput ? 0 : null !== (RP = PP.blendInMs) && void 0 !== RP ? RP : 0;
        if (IP <= 0) return void(this.blend = null);
        const gP = (0, sP.t)(null !== (fP = PP.blendEasing) && void 0 !== fP ? fP : "easeInOut");
        this.blend = {
          from: wP,
          fromScripted: this.hasOutput,
          headingDelta: NaN,
          elapsedMs: 0,
          durationMs: IP,
          easing: GP ? MP(gP) : gP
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
      update(PP, JP) {
        const RP = Number.isFinite(PP) && PP > 0 ? PP : 0;
        if (this.fade.advance(RP) && null !== this.pending) {
          const {
            settings: PP
          } = this.pending;
          this.pending = null, this.show(PP, !0)
        }
        this.loadingPositions.length = 0;
        const AP = this.pending;
        if (null !== AP && void 0 !== AP && AP.shot) {
          const PP = "path" === AP.settings.mode ? 0 : RP;
          this.noteLoadingPosition(AP.shot.update(PP, lP.e).position)
        }
        if (!this.isActive()) return this.hasOutput = !1, null;
        const SP = this.shot ? this.shot.update(RP, JP) : this.dg.getDefaultPose();
        this.shot && this.noteLoadingPosition(SP.position);
        const GP = this.blend;
        if (!GP) return this.writeOutput(SP);
        GP.elapsedMs += RP;
        const wP = Math.min(1, GP.elapsedMs / GP.durationMs);
        if (GP.headingDelta = Number.isFinite(GP.headingDelta) ? (0, fP.y)(GP.headingDelta, SP.heading - GP.from.heading) : (0, fP.u)(GP.from.heading, SP.heading), (0, lP.u)(GP.from, SP, GP.headingDelta, (0, sP.p)(wP, GP.easing), this.mixed), wP >= 1) {
          if (this.blend = null, !this.shot) return this.hasOutput = !1, null
        } else GP.fromScripted && this.noteLoadingPosition(GP.from.position);
        return this.writeOutput(this.mixed)
      }
      noteLoadingPosition(PP) {
        if (PP.every(Number.isFinite)) {
          const JP = this.loadingPositions;
          JP.push((0, lP.k)(PP, this.loadingSlots[JP.length]))
        }
      }
      writeOutput(PP) {
        const JP = this.output;
        (0, lP.r)(PP) ? (0, lP.i)(PP, JP) : this.hasOutput || (0, lP.i)(this.dg.getDefaultPose(), JP), JP.pitch = (0, fP.j)(JP.pitch);
        const RP = this.dg.getDefaultFov(),
          sP = Number.isFinite(RP) && RP > 0 && RP < 180,
          SP = sP ? Math.min(AP.i.minFov, RP) : AP.i.minFov,
          GP = sP ? Math.max(AP.i.maxFov, RP) : AP.i.maxFov;
        return JP.fov = Number.isFinite(JP.fov) ? Math.min(GP, Math.max(SP, JP.fov)) : GP, this.hasOutput = !0, JP
      }
    }
  },
  43258: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => fP,
      i: () => GP,
      k: () => SP,
      n: () => sP,
      r: () => wP,
      s: () => lP,
      u: () => IP
    });
    var AP = RP(40548);
    const fP = {
      bK: 0,
      PB: 0
    };

    function sP() {
      return {
        position: [0, 0, 0],
        heading: 0,
        pitch: 0,
        fov: 0
      }
    }

    function SP(PP, JP) {
      return JP[0] = PP[0], JP[1] = PP[1], JP[2] = PP[2], JP
    }

    function GP(PP, JP) {
      return SP(PP.position, JP.position), JP.heading = PP.heading, JP.pitch = PP.pitch, JP.fov = PP.fov, JP
    }

    function lP(PP, JP) {
      return Array.isArray(PP) && PP.length === JP && PP.every(Number.isFinite)
    }

    function wP(PP) {
      return lP(PP.position, 3) && Number.isFinite(PP.heading) && Number.isFinite(PP.pitch) && Number.isFinite(PP.fov)
    }

    function IP(PP, JP, RP, fP, sP) {
      for (let AP = 0; AP < 3; AP++) sP.position[AP] = PP.position[AP] + (JP.position[AP] - PP.position[AP]) * fP;
      return sP.heading = (0, AP.t)(PP.heading + RP * fP), sP.pitch = PP.pitch + (JP.pitch - PP.pitch) * fP, sP.fov = PP.fov + (JP.fov - PP.fov) * fP, sP
    }
  },
  43282: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => hP,
      f: () => vP
    });
    var AP = RP(43274),
      fP = RP(43258);
    const sP = AP.d,
      SP = AP.k,
      GP = AP.e;

    function lP(PP, JP, RP, AP) {
      return Number.isFinite(PP) ? Math.min(RP, Math.max(JP, PP)) : AP
    }

    function wP(PP, JP, RP) {
      return void 0 !== PP && Number.isFinite(PP) ? Math.min(RP, Math.max(JP, PP)) : void 0
    }

    function IP(PP) {
      const JP = AP.i.maxCoordinate;
      return [Math.min(JP, Math.max(-JP, PP[0])), Math.min(JP, Math.max(-JP, PP[1])), Math.min(JP, Math.max(-JP, PP[2]))]
    }

    function gP(PP) {
      return "string" === typeof PP ? PP : (0, fP.s)(PP, 3) ? IP(PP) : void 0
    }
    const jP = new RegExp(AP.l);

    function vP(PP) {
      return "string" === typeof PP && jP.test(PP)
    }

    function yP(PP) {
      const JP = [];
      if (!Array.isArray(PP)) return JP;
      for (const RP of PP.slice(0, AP.i.maxFrameTargets)) {
        const PP = gP(RP);
        void 0 === PP || "string" === typeof PP && !vP(PP) || JP.push(PP)
      }
      return JP
    }

    function zP(PP) {
      if (!(0, fP.s)(PP, 3)) return;
      const JP = Math.max(Math.abs(PP[0]), Math.abs(PP[1]), Math.abs(PP[2])),
        RP = Math.hypot(PP[0] / JP, PP[1] / JP, PP[2] / JP);
      return 0 === JP || JP * RP < AP.i.minDirectionLength ? void 0 : [PP[0] / JP / RP, PP[1] / JP / RP, PP[2] / JP / RP]
    }

    function pP(PP) {
      if (void 0 !== PP) return "string" === typeof PP ? sP.includes(PP) ? PP : void 0 : (0, fP.s)(PP, 4) ? [lP(PP[0], 0, 1, 0), lP(PP[1], AP.i.minEasingY, AP.i.maxEasingY, 0), lP(PP[2], 0, 1, 1), lP(PP[3], AP.i.minEasingY, AP.i.maxEasingY, 1)] : "linear"
    }

    function xP(PP) {
      if (PP) return {
        maxYaw: lP(PP.maxYaw, 0, AP.i.maxPlayerLook, 0),
        maxPitch: lP(PP.maxPitch, 0, AP.i.maxPlayerLook, 0),
        returnMs: wP(PP.returnMs, 0, AP.i.maxReturnMs)
      }
    }
    const LP = new RegExp(AP.b);

    function HP(PP) {
      var JP;
      if ("object" !== typeof PP || null === PP) return;
      const RP = AP.i.maxTransitionMs,
        fP = AP.i.minTransitionFadeMs;
      return {
        colour: "string" === typeof PP.colour && LP.test(PP.colour) ? PP.colour : AP.c,
        outMs: lP(PP.outMs, fP, RP, fP),
        holdMs: lP(null !== (JP = PP.holdMs) && void 0 !== JP ? JP : 0, 0, RP, 0),
        inMs: lP(PP.inMs, fP, RP, fP)
      }
    }

    function ZP(PP) {
      return !0 === PP || void 0
    }

    function nP(PP) {
      if ("object" !== typeof PP || null === PP) return !1;
      const JP = PP.lookAt;
      return Number.isFinite(PP.timeMs) && (0, fP.s)(PP.position, 3) && (void 0 === JP || "string" === typeof JP || (0, fP.s)(JP, 3))
    }

    function DP(PP) {
      return {
        ...PP,
        timeMs: lP(PP.timeMs, 0, AP.i.maxPathMs, 0),
        position: IP(PP.position),
        lookAt: gP(PP.lookAt),
        lookDirection: zP(PP.lookDirection),
        fov: wP(PP.fov, AP.i.minFov, AP.i.maxFov),
        easing: pP(PP.easing)
      }
    }

    function TP(PP) {
      const JP = [];
      if (!Array.isArray(PP)) return JP;
      for (const RP of PP.slice(0, AP.i.maxKeyframes)) {
        if (!nP(RP)) continue;
        const PP = DP(RP);
        (0 === JP.length || PP.timeMs > JP[JP.length - 1].timeMs) && JP.push(PP)
      }
      return JP
    }

    function hP(PP) {
      if ("object" !== typeof PP || null === PP) return {
        mode: "default"
      };
      const JP = {
          blendInMs: wP(PP.blendInMs, 0, AP.i.maxBlendInMs),
          blendEasing: pP(PP.blendEasing),
          transition: HP(PP.transition),
          letterbox: ZP(PP.letterbox),
          hideHud: ZP(PP.hideHud)
        },
        RP = {
          mode: "default",
          ...JP
        };
      if ("default" === PP.mode || "fixed" === PP.mode && !(0, fP.s)(PP.position, 3)) return RP;
      const sP = {
        ...JP,
        fov: wP(PP.fov, AP.i.minFov, AP.i.maxFov),
        playerFacing: (jP = PP.playerFacing, SP.includes(jP) ? jP : void 0),
        playerLook: xP(PP.playerLook)
      };
      var jP, vP, LP;
      switch (PP.mode) {
        case "fixed":
          return {
            ...PP, ...sP, position: IP(PP.position), lookAt: gP(PP.lookAt), lookDirection: zP(PP.lookDirection)
          };
        case "follow":
          return {
            ...PP, ...sP, target: "string" === typeof PP.target ? PP.target : void 0, anchor: (LP = PP.anchor, GP.includes(LP) ? LP : void 0), lookAt: gP(PP.lookAt), offset: (vP = PP.offset, Array.isArray(vP) ? [lP(vP[0], -AP.i.maxOffset, AP.i.maxOffset, 0), lP(vP[1], -AP.i.maxOffset, AP.i.maxOffset, 0), lP(vP[2], -AP.i.maxOffset, AP.i.maxOffset, 0)] : [0, 0, 0]), lookDirection: zP(PP.lookDirection), smoothMs: wP(PP.smoothMs, 0, AP.i.maxSmoothMs)
          };
        case "path":
          return {
            ...PP, ...sP, keyframes: TP(PP.keyframes)
          };
        case "frame":
          return {
            ...PP, ...sP, targets: yP(PP.targets), viewHeading: wP(PP.viewHeading, -AP.i.maxFrameHeading, AP.i.maxFrameHeading), viewElevation: wP(PP.viewElevation, 0, AP.i.maxFrameElevation), padding: wP(PP.padding, 0, AP.i.maxFrameDistance), closestDistance: wP(PP.closestDistance, 0, AP.i.maxFrameDistance), furthestDistance: wP(PP.furthestDistance, 0, AP.i.maxFrameDistance), smoothMs: wP(PP.smoothMs, 0, AP.i.maxSmoothMs)
          };
        default:
          return RP
      }
    }
  },
  43306: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => AP
    });
    const AP = {
      message: [{
        translationKey: "general:bunnyHoppingDisabled"
      }],
      timeoutLength: 2e3,
      type: "Error"
    }
  },
  43017: (PP, JP, RP) => {
    function AP(PP, JP) {
      return Number.isFinite(PP) ? PP : JP
    }
    RP.d(JP, {
      d: () => AP
    })
  },
  43198: (PP, JP, RP) => {
    function AP(PP, JP) {
      return JP.set(PP), JP
    }
    RP.d(JP, {
      b: () => AP
    })
  },
  43012: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => SP,
      g: () => GP
    });
    var AP = RP(43017);
    const fP = "lavaEnter",
      sP = "lavaExit",
      SP = [fP, sP];
    class GP {
      constructor(PP) {
        this.host = PP, this.primed = !1, this.bodyIn = !1, this.inSinceMs = 1 / 0, this.outSinceMs = -1 / 0, this.lastEnterMs = -1 / 0, this.exitPending = !1, this.lastJumpMs = -1 / 0, this.prevEligible = !1, this.prevVy = 0, this.prevHspeed = 0
      }
      get wantsEligible() {
        return this.bodyIn || this.exitPending
      }
      cg(PP) {
        const JP = PP.bodyInLava,
          RP = this.prevVy,
          fP = this.prevHspeed;
        this.prevVy = (0, AP.d)(PP.vy, 0), this.prevHspeed = (0, AP.d)(PP.hspeed, 0);
        const SP = this.prevEligible;
        this.prevEligible = PP.eligible, this.primed || (this.primed = !0, this.bodyIn = JP, this.inSinceMs = JP ? PP.nowMs : 1 / 0, this.outSinceMs = JP ? 1 / 0 : -1 / 0, this.lastJumpMs = PP.nowMs), PP.jumped && (this.lastJumpMs = PP.nowMs), JP !== this.bodyIn && (this.bodyIn = JP, JP ? this.enter(PP, RP, fP) : (this.outSinceMs = PP.nowMs, this.exitPending = PP.eligible && SP && !PP.jumped && PP.nowMs - this.inSinceMs >= 300, this.inSinceMs = 1 / 0)), this.exitPending && (!PP.eligible || PP.jumped ? this.exitPending = !1 : PP.nowMs - this.outSinceMs >= 700 && (this.exitPending = !1, this.host.play(sP, .22, .95 + .1 * this.host.random())))
      }
      reset() {
        this.primed = !1, this.bodyIn = !1, this.inSinceMs = 1 / 0, this.outSinceMs = -1 / 0, this.lastEnterMs = -1 / 0, this.exitPending = !1, this.lastJumpMs = -1 / 0, this.prevEligible = !1, this.prevVy = 0, this.prevHspeed = 0
      }
      enter(PP, JP, RP) {
        const sP = PP.nowMs - this.outSinceMs;
        if (this.outSinceMs = 1 / 0, this.inSinceMs = PP.nowMs, this.exitPending = !1, !PP.eligible || !(PP.nowMs - this.lastJumpMs >= 1e3) || !(sP >= 1e3) || !(PP.nowMs - this.lastEnterMs >= 1e3)) return;
        this.lastEnterMs = PP.nowMs;
        const SP = Math.max(-Math.min((0, AP.d)(PP.vy, JP), JP), .5 * Math.max((0, AP.d)(PP.hspeed, RP), RP)),
          GP = Math.min(1, Math.max(0, (0, AP.d)(SP, 0) / 15));
        this.host.play(fP, .3 + (.55 - .3) * GP, .95 + .1 * this.host.random())
      }
    }
  },
  43020: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => sP
    });
    var AP = RP(43012),
      fP = RP(43025);
    const sP = [...AP.e, ...fP.f]
  },
  43189: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => SP
    });
    var AP = RP(3941),
      fP = RP.n(AP);
    const sP = [1, 1, 1];

    function SP(PP) {
      if (!PP) return [...sP];
      try {
        const [JP, RP, AP] = fP()(PP).rgb().array();
        return [JP / 255, RP / 255, AP / 255]
      } catch (JP) {
        return console.warn(`Invalid groundArrowPath colour "${PP}":`, JP), [...sP]
      }
    }
  },
  43301: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => GP,
      g: () => wP,
      j: () => lP
    });
    var AP = RP(977),
      fP = RP(5123);
    const sP = /\/textures\/skyBoxes\/(space_blue|space_lightblue|space_red_2|space_white)\/(_[np][xyz]\.jpg)$/,
      SP = 512;

    function GP(PP) {
      var JP;
      const RP = Math.min(screen.width, screen.height) * (null !== (JP = (0, AP.b)()) && void 0 !== JP ? JP : (0, fP.n)());
      return Math.max(window.innerHeight * (0, fP.n)(), RP) / (0, fP.q)(PP)
    }

    function lP(PP, JP, RP) {
      return JP / (2 * Math.tan(RP / 2)) > SP ? PP : wP(PP)
    }

    function wP(PP) {
      return PP.map((PP => PP.replace(sP, "/textures/skyBoxes/$1/1024/$2")))
    }
  },
  43025: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => IP,
      f: () => gP,
      h: () => jP
    });
    var AP = RP(43017);
    const fP = "waterEnter",
      sP = "waterDive",
      SP = "waterSwim",
      GP = "waterUnder",
      lP = "waterMove",
      wP = "waterBubble",
      IP = [GP, lP],
      gP = [fP, sP, SP, wP, ...IP];
    class jP {
      constructor(PP) {
        this.host = PP, this.primed = !1, this.bodyIn = !1, this.eyeIn = !1, this.outSinceMs = -1 / 0, this.outY = 0, this.outPeak = -1 / 0, this.outLanded = !1, this.floorMs = -1 / 0, this.floorY = 0, this.lastSplashMs = -1 / 0, this.swum = 0, this.eyeOutSinceMs = -1 / 0, this.eyeInSinceMs = 1 / 0, this.looping = !1, this.loopQuietSinceMs = 1 / 0, this.speed = 0, this.speedMs = -1 / 0, this.moveLevel = 0, this.moveMs = -1 / 0, this.nextBubbleMs = 1 / 0, this.prevHspeed = 0
      }
      cg(PP) {
        const JP = PP.eligible && PP.bodyInWater,
          RP = PP.eligible && PP.eyeInWater;
        this.primed || (this.primed = !0, this.bodyIn = JP, this.outSinceMs = JP ? 1 / 0 : -1 / 0, this.left(PP.y, !1)), JP !== this.bodyIn ? (this.bodyIn = JP, JP ? this.enter(PP) : (this.outSinceMs = PP.nowMs, this.left(PP.y, PP.onGround || PP.nowMs - this.floorMs <= 500 && PP.y - this.floorY <= 1.5))) : JP || (PP.jumped && this.left(PP.y, !1), PP.y > this.outPeak && (this.outPeak = PP.y), this.outLanded ||= PP.onGround), JP && PP.onGround && (this.floorMs = PP.nowMs, this.floorY = PP.y), JP && !PP.onGround && PP.hspeed >= 1 && PP.qS > 0 && (this.swum += PP.qS, this.swum >= 3 && (this.swum = 0, this.host.play(SP, .1, .9 + .2 * this.host.random()))), this.swimSpeed(PP, JP), this.eye(RP, JP, PP.nowMs), this.prevHspeed = (0, AP.d)(PP.hspeed, 0)
      }
      reset() {
        if (this.looping) {
          for (const PP of IP) this.host.stopLoop(PP);
          this.looping = !1
        }
        this.eyeIn = !1, this.host.muffle(!1), this.primed = !1, this.bodyIn = !1, this.swum = 0, this.loopQuietSinceMs = 1 / 0, this.eyeOutSinceMs = -1 / 0, this.eyeInSinceMs = 1 / 0, this.outPeak = -1 / 0, this.outLanded = !1, this.floorMs = -1 / 0, this.speed = 0, this.speedMs = -1 / 0, this.moveLevel = 0, this.moveMs = -1 / 0, this.nextBubbleMs = 1 / 0, this.prevHspeed = 0
      }
      left(PP, JP) {
        this.outY = PP, this.outPeak = PP, this.outLanded = JP
      }
      enter(PP) {
        const JP = PP.nowMs - this.outSinceMs;
        this.outSinceMs = 1 / 0;
        const RP = JP >= 1e3,
          AP = this.outLanded || this.outPeak - this.outY >= 1;
        (RP || AP) && (this.swum = 0);
        const SP = PP.nowMs - this.lastSplashMs;
        if (PP.jumped || !RP && !AP || !(SP >= 500)) return;
        const GP = -Math.min(PP.vy, PP.prevVy),
          lP = RP ? Math.max(GP, Math.min(.5 * Math.max(PP.hspeed, this.prevHspeed), 14)) : GP;
        if (!(lP >= 2)) return;
        this.lastSplashMs = PP.nowMs;
        const wP = SP >= 1e3 ? 1 : .5,
          IP = this.host.random();
        lP >= 15 ? this.host.play(sP, wP * (.35 + .25 * Math.min(1, (lP - 15) / 9)), .92 + .08 * IP) : this.host.play(fP, wP * (.1 + (lP - 2) / 13 * .3), .95 + .15 * IP)
      }
      swimSpeed(PP, JP) {
        if (!JP && !this.eyeIn) return this.speed = 0, void(this.speedMs = PP.nowMs);
        const RP = Math.max(PP.hspeed, .5 * Math.abs(PP.vy)),
          AP = Math.max(0, Math.min(1, (PP.nowMs - this.speedMs) / 250));
        this.speed += ((Number.isFinite(RP) ? RP : 0) - this.speed) * (Number.isNaN(AP) ? 1 : AP), this.speedMs = PP.nowMs
      }
      swimLayer(PP) {
        const JP = Math.max(0, Math.min(1, (this.speed - 1) / 4.5)),
          RP = .16 * JP * Math.sqrt(JP),
          AP = Math.abs(RP - this.moveLevel);
        !(AP >= .02 || AP > 0 && (RP <= 0 || RP >= .16)) || PP - this.moveMs < 300 || (this.moveLevel = RP, this.moveMs = PP, this.host.fadeLoop(lP, RP, 300))
      }
      eye(PP, JP, RP) {
        if (PP) {
          if (this.eyeOutSinceMs = -1 / 0, !this.eyeIn) {
            if (this.eyeInSinceMs === 1 / 0 && (this.eyeInSinceMs = RP), !(RP - this.eyeInSinceMs >= 200)) return;
            if (this.eyeIn = !0, this.host.muffle(!0), !this.looping) {
              for (const PP of IP) this.host.startLoop(PP);
              this.looping = !0
            }
            this.host.fadeLoop(GP, .06, 300), this.loopQuietSinceMs = 1 / 0, this.moveMs = -1 / 0, this.nextBubbleMs = RP + 1500 * (1 + this.host.random())
          }
          if (this.swimLayer(RP), RP >= this.nextBubbleMs) {
            this.nextBubbleMs = RP + 3e3 * (1 + 2 * this.host.random());
            const PP = .08 * (.5 + .5 * this.host.random());
            this.host.play(wP, PP, .75 + .6 * this.host.random())
          }
        } else {
          if (this.eyeInSinceMs = 1 / 0, this.eyeIn) return this.eyeOutSinceMs === -1 / 0 && (this.eyeOutSinceMs = RP), RP - this.eyeOutSinceMs >= (JP ? 1e3 : 150) ? (this.eyeIn = !1, this.host.muffle(!1), this.host.fadeLoop(GP, 0, 250), this.moveLevel > 0 && (this.host.fadeLoop(lP, 0, 250), this.moveLevel = 0), void(this.loopQuietSinceMs = RP)) : void this.swimLayer(RP);
          if (this.looping && RP - this.loopQuietSinceMs >= 3e3) {
            for (const PP of IP) this.host.stopLoop(PP);
            this.looping = !1, this.loopQuietSinceMs = 1 / 0
          }
        }
      }
    }
  },
  6833: (PP, JP, RP) => {
    RP.d(JP, {
      C: () => WP,
      G: () => LP,
      H: () => SP,
      L: () => GP,
      M: () => aP,
      b: () => hP,
      c: () => ZP,
      g: () => OP,
      h: () => mP,
      i: () => xP,
      k: () => DP,
      n: () => HP,
      r: () => nP,
      u: () => YP,
      y: () => iP
    });
    var AP = RP(6837);
    const fP = {
      lockPointer: () => !1,
      unlockPointer: () => {},
      leaveGame: () => {}
    };
    let sP = fP;

    function SP(PP) {
      sP = null !== PP && void 0 !== PP ? PP : fP
    }

    function GP() {
      return sP
    }
    const lP = new Set,
      wP = new Set;
    let IP = -1;
    const gP = new Set,
      jP = new Set;
    let vP = 0,
      yP = 0;
    const zP = new Set,
      pP = new Set;

    function xP(PP) {
      return lP.add(PP), () => {
        lP.delete(PP)
      }
    }

    function LP(PP, JP) {
      for (const AP of lP) try {
        AP(PP)
      } catch (RP) {
        JP(RP)
      }
    }

    function HP(PP) {
      return wP.add(PP), () => {
        wP.delete(PP)
      }
    }

    function ZP(PP, JP) {
      const RP = IP < 0 ? 0 : PP - IP;
      IP = PP;
      for (const fP of wP) try {
        fP(RP)
      } catch (AP) {
        JP(AP)
      }
    }

    function nP(PP) {
      return gP.add(PP), () => {
        gP.delete(PP)
      }
    }

    function DP(PP) {
      return jP.add(PP), () => {
        jP.delete(PP)
      }
    }
    let TP = 0;

    function hP(PP) {
      TP += PP
    }

    function aP() {
      const PP = TP;
      return TP = 0, PP
    }

    function YP(PP) {
      return zP.add(PP), () => {
        zP.delete(PP)
      }
    }

    function iP(PP) {
      return pP.add(PP), () => {
        pP.delete(PP)
      }
    }

    function WP() {
      vP = 0, yP = 0, IP = -1
    }

    function mP(PP, JP) {
      if ("paced" === PP) return yP += JP, null;
      if ("drawn" !== PP && "skipped" !== PP) return null;
      const RP = JP + yP;
      return yP = 0, RP
    }

    function OP(PP, JP, RP, fP) {
      const sP = (0, AP.k)(JP),
        SP = PP > 0 ? performance.now() : 0;
      for (let AP = 0; AP < PP; AP++)
        for (const PP of zP) try {
          PP()
        } catch (GP) {
          fP(GP)
        }
      if (PP > 0 && hP(performance.now() - SP), null !== RP) {
        for (const PP of gP) try {
          PP(RP)
        } catch (GP) {
          fP(GP)
        }
        vP += RP
      }
      if ("drawn" === JP) {
        const PP = vP;
        vP = 0;
        for (const JP of jP) try {
          JP(PP)
        } catch (GP) {
          fP(GP)
        }
      }
      for (const AP of pP) try {
        AP(PP, sP)
      } catch (GP) {
        fP(GP)
      }
    }
  },
  6859: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => lP,
      f: () => sP,
      g: () => GP
    });
    var AP = RP(3827),
      fP = RP(6864);

    function sP(PP) {
      let {
        action: JP,
        flags: RP
      } = PP;
      return "mid-fire" === JP && 0 !== (RP & AP.b.AltLeftClick)
    }
    const SP = new Set;

    function GP(PP) {
      return SP.add(PP), () => {
        SP.delete(PP)
      }
    }

    function lP(PP) {
      const JP = fP.b[255 & PP];
      if (void 0 === JP) return;
      const RP = PP >>> 8 & 255,
        sP = {
          action: JP,
          down: 0 !== (RP & AP.b.Down),
          flags: RP,
          press: PP >>> 16
        };
      for (const AP of SP) AP(sP)
    }
  },
  6864: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => fP,
      c: () => sP,
      e: () => SP,
      i: () => AP,
      j: () => GP
    });
    const AP = {
        Mouse1: 1,
        Mouse2: 2,
        Mouse3: 3,
        "Alt+Left Click": 4,
        F2: 5,
        F4: 6,
        F5: 7,
        F8: 8,
        F9: 9,
        Digit0: 10,
        Digit1: 11,
        Digit2: 12,
        Digit3: 13,
        Digit4: 14,
        Digit5: 15,
        Digit6: 16,
        Digit7: 17,
        Digit8: 18,
        Digit9: 19,
        KeyQ: 20,
        KeyW: 21,
        KeyE: 22,
        KeyR: 23,
        KeyT: 24,
        KeyY: 25,
        KeyU: 26,
        KeyI: 27,
        KeyO: 28,
        KeyP: 29,
        KeyA: 30,
        KeyS: 31,
        KeyD: 32,
        KeyF: 33,
        KeyG: 34,
        KeyH: 35,
        KeyJ: 36,
        KeyK: 37,
        KeyL: 38,
        KeyZ: 39,
        KeyX: 40,
        KeyC: 41,
        KeyV: 42,
        KeyB: 43,
        KeyN: 44,
        KeyM: 45,
        ArrowUp: 46,
        ArrowLeft: 47,
        ArrowRight: 48,
        ArrowDown: 49,
        ShiftLeft: 50,
        ShiftRight: 51,
        ControlLeft: 52,
        ControlRight: 53,
        Minus: 54,
        Equal: 55,
        BracketLeft: 56,
        BracketRight: 57,
        Tab: 58,
        Space: 59,
        CapsLock: 60,
        Backslash: 61,
        IntlBackslash: 62,
        PageUp: 63,
        PageDown: 64,
        Backquote: 65,
        Comma: 66,
        IntlRo: 67,
        IntlYen: 68,
        Period: 69,
        Quote: 70,
        Semicolon: 71,
        Slash: 72,
        AltLeft: 73,
        AltRight: 74,
        Backspace: 75,
        ContextMenu: 76,
        Enter: 77,
        MetaLeft: 78,
        MetaRight: 79,
        Convert: 80,
        KanaMode: 81,
        Lang1: 82,
        Lang2: 83,
        Lang3: 84,
        Lang4: 85,
        Lang5: 86,
        NonConvert: 87,
        Delete: 88,
        End: 89,
        Help: 90,
        Home: 91,
        Insert: 92,
        NumLock: 93,
        Numpad0: 94,
        Numpad1: 95,
        Numpad2: 96,
        Numpad3: 97,
        Numpad4: 98,
        Numpad5: 99,
        Numpad6: 100,
        Numpad7: 101,
        Numpad8: 102,
        Numpad9: 103,
        NumpadAdd: 104,
        NumpadBackspace: 105,
        NumpadClear: 106,
        NumpadClearEntry: 107,
        NumpadComma: 108,
        NumpadDecimal: 109,
        NumpadDivide: 110,
        NumpadEnter: 111,
        NumpadEqual: 112,
        NumpadHash: 113,
        NumpadMemoryAdd: 114,
        NumpadMemoryClear: 115,
        NumpadMemoryRecall: 116,
        NumpadMemoryStore: 117,
        NumpadMemorySubtract: 118,
        NumpadMultiply: 119,
        NumpadParenLeft: 120,
        NumpadParenRight: 121,
        NumpadStar: 122,
        NumpadSubtract: 123,
        Escape: 124,
        F1: 125,
        F3: 126,
        F6: 127,
        F7: 128,
        F10: 129,
        F11: 130,
        F12: 131,
        F13: 132,
        F14: 133,
        F15: 134,
        F16: 135,
        F17: 136,
        F18: 137,
        F19: 138,
        F20: 139,
        F21: 140,
        F22: 141,
        F23: 142,
        F24: 143,
        Fn: 144,
        FnLock: 145,
        PrintScreen: 146,
        ScrollLock: 147,
        Pause: 148,
        BrowserBack: 149,
        BrowserFavorites: 150,
        BrowserForward: 151,
        BrowserHome: 152,
        BrowserRefresh: 153,
        BrowserSearch: 154,
        BrowserStop: 155,
        Eject: 156,
        LaunchApp1: 157,
        LaunchApp2: 158,
        LaunchMail: 159,
        MediaPlayPause: 160,
        MediaSelect: 161,
        MediaStop: 162,
        MediaTrackNext: 163,
        MediaTrackPrevious: 164,
        Power: 165,
        Sleep: 166,
        AudioVolumeDown: 167,
        AudioVolumeMute: 168,
        AudioVolumeUp: 169,
        WakeUp: 170,
        Hyper: 171,
        Super: 172,
        Turbo: 173,
        Abort: 174,
        Resume: 175,
        Suspend: 176,
        Again: 177,
        Copy: 178,
        Cut: 179,
        Find: 180,
        Open: 181,
        Paste: 182,
        Props: 183,
        Select: 184,
        Undo: 185,
        Hiragana: 186,
        Katakana: 187,
        TouchJump: 188,
        TouchCrouch: 189,
        TouchPov: 190,
        TouchZoom: 191,
        TouchAction1: 192,
        TouchAction2: 193,
        TouchAction3: 194,
        TouchAttack: 195,
        TouchUse: 196
      },
      fP = ["forward", "backward", "left", "right", "sprint", "jump", "crouch", "primary-fire", "alt-fire", "SpecialAction1", "SpecialAction2", "ReloadGun", "DropItem", "mid-fire", "Zoom", "SwapCameraZoom", "OpenInventory", "OpenLobbyLeaderboard", "OpenShop", "OpenCharacterCustomization", "OpenSettings", "OpenInviteLink", "OpenTasksAndLeaderboard", "OpenCodeEditor", "OpenEmoteWheel", "HideUi", "ShowDebugOverlay", "HotBarSlot1", "HotBarSlot2", "HotBarSlot3", "HotBarSlot4", "HotBarSlot5", "HotBarSlot6", "HotBarSlot7", "HotBarSlot8", "HotBarSlot9", "HotBarSlot10", "toggleFreeCam", "freeCamForward", "freeCamBackward", "freeCamLeft", "freeCamRight", "freeCamUp", "freeCamDown", "recordGame", "recordClip", "replayViewerOpen", "replayPlayPause", "replaySkipBack", "replaySkipForward", "replayChangeCameraMode", "replayLoad", "replaySave", "replaySaveAs", "replayExit", "replaySpeedUp", "replaySpeedDown", "replayTimelineZoomIn", "replayTimelineZoomOut", "replayRecordKeyframe", "replayExportVideo", "AltHeld", "CtrlCrouch", "KeyYPressed", "KeyXPressed", "ToggleFullCoordinateOverlay", "TouchAction1", "TouchAction2", "TouchAction3", "TouchDig", "TouchHold", "TouchTap", "TouchInteract", "TouchBoost", "Custom0", "Custom1", "Custom2", "Custom3", "Custom4", "Custom5", "Custom6", "Custom7", "Custom8", "Custom9", "Custom10", "Custom11", "Custom12", "Custom13", "Custom14", "Custom15"],
      sP = {
        forward: [21, 46],
        backward: [31, 49],
        left: [30, 47],
        right: [32, 48],
        sprint: [50, 51],
        jump: [59],
        crouch: [52, 41, 60, 61, 62, 53],
        "primary-fire": [1],
        "alt-fire": [3, 22],
        SpecialAction1: [23],
        SpecialAction2: [33],
        ReloadGun: [23],
        DropItem: [20],
        "mid-fire": [2, 4],
        Zoom: [42],
        SwapCameraZoom: [29, 7],
        OpenInventory: [58],
        OpenLobbyLeaderboard: [34],
        OpenShop: [43],
        OpenCharacterCustomization: [44],
        OpenSettings: [28],
        OpenInviteLink: [27],
        OpenTasksAndLeaderboard: [45],
        OpenCodeEditor: [8],
        OpenEmoteWheel: [39, 2],
        HideUi: [6],
        ShowDebugOverlay: [5],
        HotBarSlot1: [11],
        HotBarSlot2: [12],
        HotBarSlot3: [13],
        HotBarSlot4: [14],
        HotBarSlot5: [15],
        HotBarSlot6: [16],
        HotBarSlot7: [17],
        HotBarSlot8: [18],
        HotBarSlot9: [19],
        HotBarSlot10: [10],
        toggleFreeCam: [9],
        freeCamForward: [46],
        freeCamBackward: [49],
        freeCamLeft: [47],
        freeCamRight: [48],
        freeCamUp: [63],
        freeCamDown: [64],
        recordGame: [56],
        recordClip: [35],
        replayViewerOpen: [26],
        replayPlayPause: [42, 58],
        replaySkipBack: [20],
        replaySkipForward: [22],
        replayChangeCameraMode: [23],
        replayLoad: [38],
        replaySave: [37],
        replaySaveAs: [36],
        replayExit: [29],
        replaySpeedUp: [55],
        replaySpeedDown: [54],
        replayTimelineZoomIn: [10],
        replayTimelineZoomOut: [19],
        replayRecordKeyframe: [24],
        replayExportVideo: [40]
      },
      SP = {
        jump: [188],
        crouch: [189],
        SwapCameraZoom: [190],
        Zoom: [191],
        "primary-fire": [195],
        "alt-fire": [196]
      },
      GP = [16]
  },
  6872: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => GP,
      c: () => SP,
      f: () => wP
    });
    var AP = RP(3827),
      fP = RP(3833);
    const sP = new Set(["button", "checkbox", "color", "file", "image", "radio", "range", "reset", "submit"]);

    function SP(PP) {
      return PP instanceof HTMLElement && (!!(PP.isContentEditable || PP instanceof HTMLTextAreaElement || PP instanceof HTMLSelectElement) || PP instanceof HTMLInputElement && !sP.has(PP.type))
    }

    function GP(PP) {
      let JP = null;
      const RP = RP => {
          const fP = SP(RP);
          fP !== JP && (JP = fP, PP(AP.f.UiCapture, AP.q.Keyboard, 0, 0, fP ? AP.q.Keyboard : 0))
        },
        fP = PP => {
          RP(PP.target)
        },
        sP = PP => {
          RP(PP.relatedTarget)
        },
        GP = () => {
          RP(document.activeElement)
        },
        lP = {
          capture: !0,
          passive: !0
        };
      return document.addEventListener("focusin", fP, lP), document.addEventListener("focusout", sP, lP), document.addEventListener("keydown", GP, lP), RP(document.activeElement), () => {
        document.removeEventListener("focusin", fP, lP), document.removeEventListener("focusout", sP, lP), document.removeEventListener("keydown", GP, lP)
      }
    }
    const lP = new Map;

    function wP(PP, JP) {
      var RP;
      let AP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ui";
      lP.set(AP, (null !== (RP = lP.get(AP)) && void 0 !== RP ? RP : 0) & ~PP | JP & PP);
      let sP = 0;
      for (const fP of lP.values()) sP |= fP;
      return (0, fP.G)(PP, sP & PP)
    }
  },
  43179: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => fP
    });
    var AP = RP(898);

    function fP(PP, JP, RP, fP, sP, SP, GP, lP, wP, IP, gP) {
      const jP = AP.d.hg,
        vP = sP - RP;
      let yP = vP * (SP - fP);
      IP.fill(0, 0, yP);
      for (let AP = Math.floor((lP - 1) / jP);
        (AP + 1) * jP > GP; AP--) {
        const zP = AP * jP;
        for (let pP = Math.floor(RP / jP); pP * jP < sP; pP++) {
          const xP = pP * jP,
            LP = Math.max(RP - xP, 0),
            HP = Math.min(sP - xP, jP);
          for (let sP = Math.floor(fP / jP); sP * jP < SP; sP++) {
            const ZP = PP(pP, AP, sP);
            if (!ZP) continue;
            const nP = sP * jP,
              DP = Math.max(fP - nP, 0),
              TP = Math.min(SP - nP, jP),
              hP = ZP.Uv,
              aP = ZP.uj,
              YP = aP.data;
            for (let PP = Math.min(lP - 1 - zP, jP - 1); PP >= Math.max(GP - zP, 0); PP--) {
              const AP = hP[PP],
                sP = AP === JP;
              if (sP || 0 !== wP[AP]) {
                for (let JP = LP; JP < HP; JP++)
                  for (let SP = DP; SP < TP; SP++) {
                    const GP = (nP + SP - fP) * vP + xP + JP - RP;
                    if (0 !== IP[GP]) continue;
                    const lP = sP ? YP[aP.index(JP, PP, SP)] : AP;
                    0 !== wP[lP] && (IP[GP] = lP, gP[GP] = zP + PP, yP--)
                  }
                if (0 === yP) return
              }
            }
          }
        }
      }
    }
  },
  36833: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => sP,
      f: () => GP,
      h: () => SP,
      k: () => fP,
      m: () => AP
    });
    const AP = {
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
      fP = "/textures/dayNight/sun.png",
      sP = "/textures/dayNight/moon.png",
      SP = "/textures/dayNight/stars",
      GP = ["_px.png", "_py.png", "_pz.png", "_nx.png", "_ny.png", "_nz.png"]
  },
  42420: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => lP,
      e: () => sP,
      g: () => GP,
      i: () => SP,
      l: () => wP
    });
    const AP = 64,
      fP = 8e3,
      sP = 20,
      SP = 10,
      GP = 5e3,
      lP = GP + 3e3;

    function wP(PP, JP) {
      const RP = JSON.stringify(JP);
      return 0 === PP.length || PP.length > AP || RP.length > fP ? (console.error(`Not sending game message ${JSON.stringify(PP.slice(0,AP))}: its type must be 1-${AP} characters and its data's JSON at most ${fP} (${RP.length})`), null) : {
        KI: PP,
        BI: RP
      }
    }
  },
  43318: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => sP,
      d: () => GP
    });
    var AP = RP(457),
      fP = RP(6095);
    const sP = new Set(fP.q),
      SP = new Map;

    function GP(PP, JP) {
      let RP = SP.get(JP);
      void 0 === RP && (RP = new Map, SP.set(JP, RP));
      let fP = RP.get(PP);
      return void 0 === fP && (fP = `${PP}${(0,AP.y)(JP)}`, RP.set(PP, fP)), fP
    }
  },
  43274: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => gP,
      c: () => jP,
      d: () => AP,
      e: () => fP,
      i: () => wP,
      k: () => sP,
      l: () => IP,
      n: () => lP,
      q: () => GP
    });
    const AP = ["linear", "easeIn", "easeOut", "easeInOut"],
      fP = ["feet", "eye"],
      sP = ["movement", "camera", "cursor"],
      SP = ["targets", "playerFacing", "blendInMs", "blendEasing", "transition", "letterbox", "hideHud"];

    function GP(PP, JP) {
      return lP(PP, JP, SP)
    }

    function lP(PP, JP) {
      let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      if (PP === JP || Number.isNaN(PP) && Number.isNaN(JP)) return !0;
      if ("object" !== typeof PP || "object" !== typeof JP || null === PP || null === JP || Array.isArray(PP) !== Array.isArray(JP)) return !1;
      const AP = PP,
        fP = JP;
      for (const sP of new Set([...Object.keys(AP), ...Object.keys(fP)]))
        if (!RP.includes(sP) && !lP(AP[sP], fP[sP])) return !1;
      return !0
    }
    const wP = {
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
      IP = "^-[1-9][0-9]*$",
      gP = "^#[0-9a-fA-F]{6}$",
      jP = "#000000"
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);