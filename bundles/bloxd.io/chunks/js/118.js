export const id = 118;
export const ids = [118];
export const modules = {
  43475: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => uN,
      e: () => ON
    });
    var tN = eN(42712);
    const ON = {
        now: () => performance.now(),
        after: (NN, nN) => {
          const eN = setTimeout(nN, NN);
          return () => {
            clearTimeout(eN)
          }
        }
      },
      VN = tN.e / tN.j * 1e3 + 200;
    class uN {
      constructor(NN, nN, eN) {
        this.send = NN, this.isSuspended = nN, this.clock = eN, this.sentAt = [], this.held = [], this.cancelFlush = null
      }
      push(NN, nN) {
        const eN = (0, tN.l)(NN, nN);
        null !== eN && (0 !== this.held.length || this.isSuspended() || !this.canSend() ? this.held.length >= 100 ? console.warn(`Dropping game message ${JSON.stringify(NN)}: 100 are already waiting to be sent`) : (this.held.push({
          message: eN,
          heldAt: this.clock.now()
        }), this.scheduleFlush()) : this.sendNow(eN))
      }
      clear() {
        this.held.length = 0, null !== this.cancelFlush && (this.cancelFlush(), this.cancelFlush = null)
      }
      canSend() {
        return this.sentAt.length < tN.e || this.clock.now() - this.sentAt[0] >= VN
      }
      sendNow(NN) {
        this.sentAt.push(this.clock.now()), this.sentAt.length > tN.e && this.sentAt.shift(), this.send(NN)
      }
      dropIfExpired() {
        if (0 === this.held.length || this.clock.now() - this.held[0].heldAt <= tN.i) return;
        const NN = this.held.map((NN => {
          let {
            message: nN
          } = NN;
          return nN.KF
        }));
        this.held.length = 0, console.warn(`Dropping ${NN.length} game messages, the oldest held over ${tN.i} ms: ${JSON.stringify(NN)}`)
      }
      scheduleFlush() {
        if (null !== this.cancelFlush) return;
        const NN = this.isSuspended() ? 250 : this.sentAt[0] + VN - this.clock.now();
        this.cancelFlush = this.clock.after(NN, (() => {
          for (this.cancelFlush = null, this.dropIfExpired(); this.held.length > 0 && !this.isSuspended() && this.canSend();) {
            const NN = this.held[0];
            this.held.shift(), this.sendNow(NN.message)
          }
          this.held.length > 0 && this.scheduleFlush()
        }))
      }
    }
  },
  42972: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => VN,
      e: () => ON
    });
    const tN = new Map;

    function ON(NN, nN) {
      tN.set(NN, nN)
    }

    function VN(NN) {
      return NN ? tN.get(NN) : void 0
    }
  },
  44172: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => ON
    });
    var tN = eN(42416);

    function ON(NN, nN, eN) {
      var ON, VN, uN, KN, HN, FN, fN;
      const rN = (0, tN.b)(NN, nN, eN[0], eN[1], eN[2]),
        dN = rN ? null !== (ON = rN.textCell) && void 0 !== ON ? ON : rN.rect.anchor : eN,
        LN = nN(dN[0], dN[1], dN[2]);
      return {
        pos: [eN[0], eN[1], eN[2]],
        noticeboardSpan: rN && {
          width: rN.rect.width,
          height: rN.rect.height
        },
        text: null !== (VN = null === LN || void 0 === LN || null === (uN = LN.persisted) || void 0 === uN || null === (KN = uN.shared) || void 0 === KN ? void 0 : KN.text) && void 0 !== VN ? VN : "",
        textSize: null !== (HN = null === LN || void 0 === LN || null === (FN = LN.persisted) || void 0 === FN || null === (fN = FN.shared) || void 0 === fN ? void 0 : fN.textSize) && void 0 !== HN ? HN : null
      }
    }
  },
  42738: (NN, nN, eN) => {
    function tN(NN) {
      switch (NN.kind) {
        case void 0:
        case "flatEmissive":
          return !1;
        case "chevronPath":
        case "furnaceFire":
          return !0
      }
    }
    eN.d(nN, {
      d: () => ON,
      g: () => VN,
      h: () => tN
    });
    const ON = 4,
      VN = 3
  },
  43524: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => ON,
      g: () => VN
    });
    var tN = eN(448);
    const ON = new Set(["bedwars", "bridgeBattle", "buildAFactory2", "carDash", "classic", "clutch", "containmentBreach", "cooking", "defusal", "frontline", "goalRush", "greenville", "hideseek", "luckyBedwars", "murderMystery", "ninetyNineNights", "oneBlock", "plots", "pvpCiv", "secretSanta", "shooting", "skyIslands", "skyblock", "snowballForts", "tsunami"]);
    class VN {
      constructor(NN) {
        this.importGame = NN, this.loads = new Map, this.loaded = new Map
      }
      load(NN) {
        const nN = (0, tN.sc)(NN);
        if (!ON.has(nN)) return Promise.resolve(void 0);
        let eN = this.loads.get(nN);
        return eN || (eN = this.importGame(nN).then((NN => {
          const eN = NN.default;
          if ("function" !== typeof eN) throw new Error(`${nN}'s client code has no default-exported factory`);
          return this.loaded.set(nN, eN), eN
        })).catch((NN => {
          throw this.loads.delete(nN), NN
        })), this.loads.set(nN, eN)), eN
      }
      loadedFactory(NN) {
        const nN = (0, tN.sc)(NN);
        if (!ON.has(nN)) return;
        const eN = this.loaded.get(nN);
        if (!eN) throw new Error(`${nN}'s client code started before it loaded`);
        return eN
      }
    }
  },
  43521: (NN, nN, eN) => {
    function tN(NN, nN) {
      return Object.values({
        ...NN,
        ...nN
      }).filter((NN => null !== NN))
    }
    eN.d(nN, {
      c: () => tN
    })
  },
  44180: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => uN
    });
    var tN = eN(12255),
      ON = eN(37438),
      VN = eN(5750);

    function uN(NN) {
      if (NN === tN.d) return 0;
      const nN = (0, VN.d)(NN);
      if (void 0 !== nN && nN <= ON.MAX_BLOCK_ID) return nN;
      const eN = (0, VN.d)(NN.split("|")[0]);
      if (void 0 !== eN && eN <= ON.MAX_BLOCK_ID && (0, ON.rootMetaDescOf)(eN) === NN) return eN;
      throw new Error(`Invalid block name. You sent ${NN}. The only valid block names are 'Air' and those contained within the blockMetadata.ts file`)
    }
  },
  43583: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => ON
    });
    var tN = eN(21);
    class ON {
      constructor(NN) {
        this.screen = NN, this.hidesHud = !1
      }
      show(NN, nN) {
        this.screen.setFade(NN.colour, NN.alpha), this.screen.setLetterbox(!0 === nN.letterbox, NN.alpha < 1), this.setHudHidden(!0 === nN.hideHud)
      }
      clear() {
        this.screen.clear(), this.setHudHidden(!1)
      }
      setHudHidden(NN) {
        this.hidesHud !== NN && (this.hidesHud = NN, tN.d.set({
          isUiHiddenByCamera: NN
        }))
      }
    }
  },
  43577: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => VN,
      g: () => ON
    });
    var tN = eN(40853);

    function ON(NN) {
      var nN;
      const eN = "default" === NN.mode ? "movement" : null !== (nN = NN.playerFacing) && void 0 !== nN ? nN : "movement";
      return "cursor" === eN ? {
        facing: eN,
        mouseTurns: null
      } : {
        facing: eN,
        mouseTurns: "default" !== NN.mode && void 0 !== NN.playerLook ? "look" : "view"
      }
    }

    function VN(NN, nN, eN, ON, VN, uN) {
      return uN.vx = 0, uN.Ix = 0, uN.pointedAt = void 0, void 0 !== ON ? VN ? (uN.pointedAt = ON, NN) : (0, tN.D)(ON.heading) : VN ? (uN.vx = nN, uN.Ix = eN, NN) : (0, tN.D)(NN + nN)
    }
  },
  43554: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => EN
    });
    var tN = eN(43562),
      ON = eN(40853),
      VN = eN(41138);

    function uN(NN, nN, eN, tN) {
      if (!(tN > 0)) return nN;
      const ON = nN > NN ? Math.min(nN, NN + eN / tN) : Math.max(nN, NN - eN / tN);
      return Math.abs(nN - ON) < 1e-9 ? nN : ON
    }
    class KN {
      constructor() {
        this.phase = null, this.outMs = 0, this.holdMs = 0, this.inMs = 0, this.uE = 0, this.sinceTurnMs = 1 / 0, this.clearMs = 1 / 0, this.waiting = null, this.screen = {
          colour: tN.e,
          alpha: 0
        }
      }
      getScreen() {
        return this.screen
      }
      fadeOut(NN) {
        !this.isGoingOut() && this.sinceTurnMs < tN.l.minFadeTurnMs ? this.waiting = {
          turn: "out",
          transition: NN
        } : (this.waiting = null, this.startOut(NN))
      }
      fadeIn(NN) {
        this.isGoingOut() ? this.sinceTurnMs < tN.l.minFadeTurnMs ? this.waiting = {
          turn: "in",
          minMs: NN
        } : (this.waiting = null, this.startIn(NN)) : this.waiting = null
      }
      advance(NN) {
        const nN = this.waiting;
        if (null === nN) return this.step(NN);
        const eN = tN.l.minFadeTurnMs - this.sinceTurnMs;
        if (eN > NN) return this.step(NN);
        const ON = this.step(eN);
        return this.waiting = null, "out" === nN.turn ? this.startOut(nN.transition) : this.startIn(nN.minMs), this.step(NN - eN) || ON
      }
      isGoingOut() {
        return "out" === this.phase || "hold" === this.phase
      }
      startOut(NN) {
        ("in" === this.phase || null === this.phase && this.clearMs < tN.l.minFadeTurnMs) && (this.sinceTurnMs = 0), this.phase = "out", 0 === this.screen.alpha && (this.screen.colour = NN.colour), this.outMs = NN.outMs, this.holdMs = NN.holdMs, this.inMs = NN.inMs
      }
      startIn(NN) {
        this.isGoingOut() && (this.sinceTurnMs = 0), this.phase = "in", this.inMs = Math.max(NN, this.inMs)
      }
      step(NN) {
        const nN = this.screen;
        this.sinceTurnMs += NN, null === this.phase && (this.clearMs += NN);
        let eN = !1,
          ON = NN;
        if ("out" === this.phase) {
          const tN = (1 - nN.alpha) * this.outMs;
          if (nN.alpha = uN(nN.alpha, 1, NN, this.outMs), nN.alpha < 1) return !1;
          this.phase = "hold", this.uE = 0, ON = Math.max(0, NN - tN), eN = !0
        }
        let VN = NN;
        if ("hold" === this.phase) {
          this.uE += ON;
          const NN = Math.min(this.uE - this.holdMs, this.sinceTurnMs - tN.l.minFadeTurnMs);
          if (NN < 0 || eN) return eN;
          this.phase = "in", this.sinceTurnMs = NN, VN = NN
        }
        return "in" === this.phase && (nN.alpha = uN(nN.alpha, 0, VN, this.inMs), nN.alpha <= 0 && (this.phase = null, this.clearMs = 0)), eN
      }
    }
    var HN = eN(43539),
      FN = eN(43569),
      fN = eN(41157),
      rN = eN(2378),
      dN = eN(40660);

    function LN(NN, nN) {
      for (let eN = 0; eN < nN.length; eN++) nN[eN] = NN[eN]
    }

    function BN(NN, nN) {
      var eN;
      return null !== (eN = NN.fov) && void 0 !== eN ? eN : nN.getDefaultFov()
    }

    function jN(NN, nN, eN, tN, ON) {
      const VN = 2 / tN,
        uN = Math.exp(-VN * ON);
      for (let KN = 0; KN < NN.length; KN++) {
        const tN = NN[KN] - eN[KN],
          HN = (nN[KN] + VN * tN) * ON;
        NN[KN] = eN[KN] + (tN + HN) * uN, nN[KN] = (nN[KN] - VN * HN) * uN
      }
    }
    class TN {
      constructor(NN, nN, eN, tN) {
        var VN, uN, KN, HN, FN;
        this.settings = NN, this.ar = nN, this.targets = eN, this.base = void 0, this.closestDistance = void 0, this.furthestDistance = void 0, this.goal = void 0, this.framedTargets = !1, this.smoothed = [0, 0, 0, 0, 0, 0], this.oT = [0, 0, 0, 0, 0, 0], this.started = !1, this.angles = {
          heading: 0,
          pitch: 0
        }, this.points = [], this.forward = [0, 0, 0], this.base = {
          heading: (0, ON.D)((0, rN.i)(null !== (VN = NN.viewHeading) && void 0 !== VN ? VN : 0)),
          pitch: (0, ON.m)((0, rN.i)(null !== (uN = NN.viewElevation) && void 0 !== uN ? uN : 45))
        }, this.closestDistance = null !== (KN = NN.closestDistance) && void 0 !== KN ? KN : Math.min(6, null !== (HN = NN.furthestDistance) && void 0 !== HN ? HN : 1 / 0), this.furthestDistance = null !== (FN = NN.furthestDistance) && void 0 !== FN ? FN : Math.max(64, this.closestDistance);
        const fN = (0, ON.i)(this.base.heading, this.base.pitch, this.forward),
          dN = tN.position,
          LN = this.closestDistance;
        this.goal = [dN[0] + fN[0] * LN, dN[1] + fN[1] * LN, dN[2] + fN[2] * LN, LN, this.base.heading, this.base.pitch]
      }
      update(NN, nN, eN) {
        var tN, VN;
        this.placeGoal(null !== (tN = this.settings.fov) && void 0 !== tN ? tN : this.ar.getBaseFov()), this.goal[4] = (0, ON.F)(this.smoothed[4], this.base.heading), this.goal[5] = this.base.pitch;
        const uN = null !== (VN = this.settings.smoothMs) && void 0 !== VN ? VN : 400;
        !this.started || uN < 1 ? (LN(this.goal, this.smoothed), this.oT.fill(0), this.started = !0) : jN(this.smoothed, this.oT, this.goal, uN, NN), this.angles.heading = this.smoothed[4], this.angles.pitch = (0, ON.m)(this.smoothed[5]), nN.apply(this.angles, eN);
        const KN = (0, ON.i)(eN.heading, eN.pitch, this.forward);
        for (let ON = 0; ON < 3; ON++) eN.position[ON] = this.smoothed[ON] - KN[ON] * this.smoothed[3];
        eN.fov = BN(this.settings, this.ar)
      }
      continueFrom(NN) {
        NN instanceof TN && (LN(NN.goal, this.goal), LN(NN.smoothed, this.smoothed), LN(NN.oT, this.oT), this.framedTargets = NN.framedTargets, this.started = NN.started)
      }
      reset() {
        this.oT.fill(0), this.started = !1
      }
      placeGoal(NN) {
        var nN;
        let eN = 0;
        for (const fN of this.settings.targets) {
          const NN = this.targets.currentAimPoint(fN);
          NN && (0, HN.h)(NN, this.pointAt(eN++))
        }
        if (eN > 0) this.framedTargets = !0;
        else if (!this.framedTargets) {
          const NN = this.targets.aimPoint(this.ar.localPlayerId);
          NN && (0, HN.h)(NN, this.pointAt(eN++))
        }
        const tN = this.goal;
        if (0 === eN) return void(tN[3] = this.withinDistances(tN[3]));
        for (let HN = 0; HN < 3; HN++) {
          let NN = 1 / 0,
            nN = -1 / 0;
          for (let tN = 0; tN < eN; tN++) NN = Math.min(NN, this.points[tN][HN]), nN = Math.max(nN, this.points[tN][HN]);
          tN[HN] = (NN + nN) / 2
        }
        let ON = 0;
        for (let HN = 0; HN < eN; HN++) {
          const NN = this.points[HN];
          ON = Math.max(ON, Math.hypot(NN[0] - tN[0], NN[1] - tN[1], NN[2] - tN[2]))
        }
        const VN = Math.tan((0, rN.i)(NN) / 2),
          uN = Math.atan(VN * (!0 === this.settings.letterbox ? dN.f : 1)),
          KN = Math.atan(VN * this.ar.getAspectRatio()),
          FN = (ON + (null !== (nN = this.settings.padding) && void 0 !== nN ? nN : 2)) / Math.sin(Math.min(uN, KN));
        tN[3] = this.withinDistances(FN)
      }
      withinDistances(NN) {
        return Math.min(this.furthestDistance, Math.max(this.closestDistance, NN))
      }
      pointAt(NN) {
        return NN === this.points.length && this.points.push([0, 0, 0]), this.points[NN]
      }
    }
    class hN {
      constructor(NN) {
        this.limits = NN, this.yawOffset = 0, this.pitchOffset = 0, this.gT = 0, this.pointedAt = null
      }
      continueFrom(NN) {
        this.limits && (this.yawOffset = NN.yawOffset, this.pitchOffset = NN.pitchOffset, this.gT = NN.gT)
      }
      update(NN, nN) {
        const eN = this.limits;
        if (!eN) return;
        const tN = Number.isFinite(nN.vx) ? nN.vx : 0,
          ON = Number.isFinite(nN.Ix) ? nN.Ix : 0;
        if (nN.pointedAt) this.gT = 0, this.pointedAt = {
          heading: nN.pointedAt.heading,
          pitch: nN.pointedAt.pitch
        };
        else if (0 !== tN || 0 !== ON) this.gT = 0, this.yawOffset += tN, this.pitchOffset += ON;
        else {
          const nN = Math.max(0, this.gT + NN - 200) - Math.max(0, this.gT - 200);
          if (this.gT += NN, void 0 !== eN.returnMs && nN > 0) {
            const NN = eN.returnMs > 0 ? Math.exp(-3 * nN / eN.returnMs) : 0;
            this.yawOffset *= NN, this.pitchOffset *= NN
          }
        }
        this.clampOffsets(eN)
      }
      clampOffsets(NN) {
        if (NN.maxYaw >= 180) this.yawOffset = (0, ON.E)(0, this.yawOffset);
        else {
          const nN = (0, rN.i)(NN.maxYaw);
          this.yawOffset = Math.max(-nN, Math.min(nN, this.yawOffset))
        }
        const nN = (0, rN.i)(NN.maxPitch);
        this.pitchOffset = Math.max(-nN, Math.min(nN, this.pitchOffset))
      }
      apply(NN, nN) {
        this.pointedAt && this.limits && (this.yawOffset = (0, ON.E)(NN.heading, this.pointedAt.heading), this.pitchOffset = this.pointedAt.pitch - NN.pitch, this.pointedAt = null, this.clampOffsets(this.limits));
        const eN = (0, ON.m)(NN.pitch + this.pitchOffset);
        this.pitchOffset = eN - NN.pitch, nN.heading = (0, ON.D)(NN.heading + this.yawOffset), nN.pitch = eN
      }
      unapply(NN, nN) {
        nN.heading = (0, ON.D)(NN.heading - this.yawOffset), nN.pitch = (0, ON.m)(NN.pitch - this.pitchOffset)
      }
    }
    const RN = 1e-6;

    function XN(NN) {
      return Math.sqrt(NN[0] * NN[0] + NN[1] * NN[1] + NN[2] * NN[2])
    }

    function YN(NN, nN, eN, tN, ON) {
      const VN = ON * ON,
        uN = VN * ON;
      return (2 * uN - 3 * VN + 1) * NN + (uN - 2 * VN + ON) * nN + (-2 * uN + 3 * VN) * eN + (uN - VN) * tN
    }

    function gN(NN, nN, eN, tN, ON) {
      const VN = ON * ON;
      return (6 * VN - 6 * ON) * NN + (3 * VN - 4 * ON + 1) * nN + (-6 * VN + 6 * ON) * eN + (3 * VN - 2 * ON) * tN
    }

    function JN(NN, nN) {
      const eN = nN[0] - NN[0],
        tN = nN[1] - NN[1],
        ON = nN[2] - NN[2];
      return Math.sqrt(eN * eN + tN * tN + ON * ON)
    }

    function iN(NN, nN, eN, tN, ON, VN) {
      for (let uN = 0; uN < 3; uN++) VN[uN] = ON ? NN[uN] * tN : eN[uN] - nN[uN];
      return ON && function(NN, nN) {
        const eN = XN(NN);
        if (eN > nN) {
          const tN = nN / eN;
          NN[0] *= tN, NN[1] *= tN, NN[2] *= tN
        }
      }(VN, 3 * JN(nN, eN)), VN
    }

    function wN(NN, nN, eN, tN) {
      for (let ON = 0; ON < 3; ON++) tN[ON] = 6 * (nN[ON] - NN[ON]) - 2 * eN[ON];
      if (XN(tN) < RN)
        for (let ON = 0; ON < 3; ON++) tN[ON] = nN[ON] - NN[ON];
      return tN
    }

    function ZN(NN, nN) {
      return [2 * nN[0] - NN[0], 2 * nN[1] - NN[1], 2 * nN[2] - NN[2]]
    }

    function bN(NN, nN, eN, tN, ON, VN, uN) {
      if (!VN && !uN) return 0;
      const KN = VN ? NN : 2 * nN - eN,
        HN = uN ? eN : 2 * nN - NN,
        FN = VN ? tN : ON,
        fN = uN ? ON : tN,
        rN = (nN - KN) / FN,
        dN = (HN - nN) / fN;
      if (rN * dN <= 0) return 0;
      const LN = (HN - KN) / (FN + fN),
        BN = 3 * Math.min(Math.abs(rN), Math.abs(dN));
      return Math.max(-BN, Math.min(BN, LN))
    }

    function GN(NN, nN, eN, tN, ON, VN, uN) {
      const {
        u: KN,
        segmentMs: HN
      } = NN;
      if (!NN.curved) return eN + (tN - eN) * KN;
      return YN(eN, bN(nN, eN, tN, NN.beforeMs, HN, VN, !0) * HN, tN, bN(eN, tN, ON, HN, NN.afterMs, !0, uN) * HN, KN)
    }

    function sN(NN) {
      return Math.abs(NN.pitch) >= ON.c
    }
    class cN {
      constructor(NN, nN, eN, tN, ON) {
        this.nodes = NN, this.prevNodes = eN, this.nextNodes = tN, this.tangents = void 0, this.derivative = [0, 0, 0], this.beforeAngles = {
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
        }, this.tangents = NN.map(((NN, eN) => this.nodeTangent(nN, ON, eN)))
      }
      sample(NN, nN, eN) {
        const {
          index: tN,
          toIndex: VN,
          segmentMs: uN,
          curved: KN
        } = NN, HN = this.fromAngles, FN = this.toAngles, fN = this.nodeAngles(tN, eN.position, nN, HN), rN = this.nodeAngles(VN, eN.position, nN, FN);
        if (uN > 0 && "aim" !== fN && "aim" !== rN && this.liveTangent(NN, HN)) return eN.heading = (0, ON.D)(HN.heading), void(eN.pitch = HN.pitch);
        if ("none" === fN && "none" === rN) return;
        !KN && uN > 0 && ("tangent" === fN && this.liveTangent(NN, HN), "tangent" === rN && this.liveTangent(NN, FN)), "none" === fN ? (0, ON.o)(FN, HN) : "none" === rN && (0, ON.o)(HN, FN);
        const dN = KN && NN.beforeIndex >= 0 && "none" !== this.nodeAngles(NN.beforeIndex, eN.position, nN, this.beforeAngles),
          LN = KN && NN.afterIndex >= 0 && "none" !== this.nodeAngles(NN.afterIndex, eN.position, nN, this.afterAngles),
          BN = (0, ON.F)(HN.heading, FN.heading),
          jN = GN(NN, dN ? (0, ON.F)(HN.heading, this.beforeAngles.heading) : 0, HN.heading, BN, LN ? (0, ON.F)(BN, this.afterAngles.heading) : 0, dN, LN);
        eN.heading = (0, ON.D)(jN), eN.pitch = (0, ON.m)(GN(NN, this.beforeAngles.pitch, HN.pitch, FN.pitch, this.afterAngles.pitch, dN, LN))
      }
      nodeAngles(NN, nN, eN, tN) {
        const ON = this.rawNodeAngles(NN, nN, eN, tN);
        return "none" !== ON && sN(tN) && !this.borrowHeading(this.prevNodes[NN], nN, eN, tN) && this.borrowHeading(this.nextNodes[NN], nN, eN, tN), ON
      }
      borrowHeading(NN, nN, eN, tN) {
        const ON = this.borrowedAngles;
        return !(NN < 0 || "none" === this.rawNodeAngles(NN, nN, eN, ON) || sN(ON)) && (tN.heading = ON.heading, !0)
      }
      rawNodeAngles(NN, nN, eN, tN) {
        const VN = this.nodes[NN].keyframe;
        if (VN.lookDirection) return (0, ON.s)(VN.lookDirection, tN), "aim";
        if (void 0 !== VN.lookAt) {
          const NN = eN(VN.lookAt);
          if (NN) return (0, ON.C)(nN, NN, tN), "aim"
        }
        const uN = this.tangents[NN];
        return uN ? ((0, ON.o)(uN, tN), "tangent") : "none"
      }
      liveTangent(NN, nN) {
        const eN = this.nodes[NN.index].position,
          tN = this.nodes[NN.toIndex].position,
          VN = this.derivative;
        for (let ON = 0; ON < 3; ON++) VN[ON] = gN(eN[ON], NN.fromTangent[ON], tN[ON], NN.toTangent[ON], NN.u);
        return XN(VN) > 1e-9 ? ((0, ON.s)(VN, nN), !0) : !(JN(eN, tN) < RN) && ((0, ON.s)(wN(eN, tN, NN.u < .5 ? NN.toTangent : NN.fromTangent, VN), nN), !0)
      }
      nodeTangent(NN, nN, eN) {
        var tN;
        const VN = NN[eN];
        if (XN(VN) > 1e-9) return (0, ON.s)(VN, {
          heading: 0,
          pitch: 0
        });
        const uN = null !== (tN = this.restDirectionTo(eN, eN + 1, NN, nN)) && void 0 !== tN ? tN : this.restDirectionTo(eN, eN - 1, NN, nN);
        return uN ? (0, ON.s)(uN, {
          heading: 0,
          pitch: 0
        }) : null
      }
      restDirectionTo(NN, nN, eN, tN) {
        const ON = this.nodes[NN],
          VN = this.nodes[nN];
        if (!VN || JN(ON.position, VN.position) < RN) return null;
        const [uN, KN] = nN > NN ? [ON, VN] : [VN, ON], HN = iN(eN[nN], uN.position, KN.position, KN.timeMs - uN.timeMs, tN, [0, 0, 0]);
        return wN(uN.position, KN.position, HN, [0, 0, 0])
      }
    }

    function oN(NN, nN) {
      const eN = NN.lookDirection || nN.lookDirection ? function(NN, nN) {
        if (!NN || !nN) return NN === nN;
        const eN = XN(NN),
          tN = XN(nN);
        return Math.hypot(NN[0] / eN - nN[0] / tN, NN[1] / eN - nN[1] / tN, NN[2] / eN - nN[2] / tN) < RN
      }(NN.lookDirection, nN.lookDirection) : (tN = NN.lookAt, ON = nN.lookAt, "object" !== typeof tN || "object" !== typeof ON ? tN === ON : JN(tN, ON) < RN);
      var tN, ON;
      return JN(NN.position, nN.position) < RN && NN.fov === nN.fov && eN
    }
    class yN {
      constructor(NN, nN, eN) {
        if (this.smooth = nN, this.nodes = void 0, this.velocities = void 0, this.prevNodes = void 0, this.nextNodes = void 0, this.prevGaps = void 0, this.nextGaps = void 0, this.loopMs = void 0, this.aim = void 0, this.segment = {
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
          }, 0 === NN.length) throw new Error("A camera path needs at least one keyframe");
        for (let VN = 1; VN < NN.length; VN++)
          if (!(NN[VN].timeMs > NN[VN - 1].timeMs)) throw new Error("Camera path keyframe times must strictly increase");
        this.nodes = NN.map((NN => {
          var nN;
          return {
            timeMs: NN.timeMs,
            position: [...NN.position],
            keyframe: NN,
            easing: (0, VN.s)(null !== (nN = NN.easing) && void 0 !== nN ? nN : "linear")
          }
        }));
        const tN = this.nodes[0],
          ON = this.nodes[this.nodes.length - 1],
          uN = eN && this.nodes.length > 1;
        uN && !oN(tN.keyframe, ON.keyframe) && this.nodes.push({
          ...tN,
          timeMs: ON.timeMs + (ON.timeMs - tN.timeMs) / (this.nodes.length - 1)
        }), this.loopMs = uN ? this.nodes[this.nodes.length - 1].timeMs - tN.timeMs : 0, this.prevNodes = this.nodes.map(((NN, nN) => this.neighbour(nN, -1))), this.nextNodes = this.nodes.map(((NN, nN) => this.neighbour(nN, 1))), this.prevGaps = this.prevNodes.map(((NN, nN) => NN >= 0 ? this.gapMs(nN, -1) : 0)), this.nextGaps = this.nextNodes.map(((NN, nN) => NN >= 0 ? this.gapMs(nN, 1) : 0)), this.velocities = this.nodes.map(((NN, nN) => {
          const eN = this.prevNodes[nN],
            tN = this.nextNodes[nN];
          return function(NN, nN, eN, tN, ON, VN) {
            if (VN[0] = 0, VN[1] = 0, VN[2] = 0, !NN && !eN) return VN;
            const uN = null !== NN && void 0 !== NN ? NN : ZN(null !== eN && void 0 !== eN ? eN : nN, nN),
              KN = null !== eN && void 0 !== eN ? eN : ZN(null !== NN && void 0 !== NN ? NN : nN, nN),
              HN = NN ? tN : ON,
              FN = eN ? ON : tN,
              fN = JN(uN, nN),
              rN = JN(nN, KN);
            if (fN < RN || rN < RN) return VN;
            const dN = Math.sqrt(fN),
              LN = Math.sqrt(rN),
              BN = (dN + LN) / (HN + FN);
            for (let jN = 0; jN < 3; jN++) {
              const NN = (nN[jN] - uN[jN]) / dN - (KN[jN] - uN[jN]) / (dN + LN) + (KN[jN] - nN[jN]) / LN;
              VN[jN] = NN * BN
            }
            return VN
          }(eN >= 0 ? this.nodes[eN].position : null, NN.position, tN >= 0 ? this.nodes[tN].position : null, this.prevGaps[nN], this.nextGaps[nN], [0, 0, 0])
        })), this.aim = new cN(this.nodes, this.velocities, this.prevNodes, this.nextNodes, nN)
      }
      sample(NN, nN, eN, tN) {
        const ON = this.findSegment(this.pathTime(NN));
        this.samplePosition(ON, tN.position), this.aim.sample(ON, nN, tN);
        const {
          beforeIndex: VN,
          afterIndex: uN
        } = ON;
        tN.fov = GN(ON, VN >= 0 ? this.fovAt(VN, eN) : 0, this.fovAt(ON.index, eN), this.fovAt(ON.toIndex, eN), uN >= 0 ? this.fovAt(uN, eN) : 0, VN >= 0, uN >= 0)
      }
      pathTime(NN) {
        const nN = this.nodes[0].timeMs;
        if (this.loopMs <= 0 || NN <= nN) return NN;
        const eN = NN - nN;
        return nN + eN - this.loopMs * Math.floor(eN / this.loopMs)
      }
      findSegment(NN) {
        const nN = this.nodes,
          eN = this.segment;
        let tN = eN.index;
        for (NN < nN[tN].timeMs && (tN = 0); tN < nN.length - 2 && nN[tN + 1].timeMs <= NN;) tN++;
        const ON = Math.min(tN + 1, nN.length - 1),
          uN = nN[ON].timeMs - nN[tN].timeMs;
        return eN.index = tN, eN.toIndex = ON, eN.segmentMs = uN, eN.u = uN > 0 ? (0, VN.q)((NN - nN[tN].timeMs) / uN, nN[tN].easing) : 1, eN.curved = this.smooth && uN > 0, eN.beforeIndex = this.prevNodes[tN], eN.afterIndex = this.nextNodes[ON], eN.beforeMs = this.prevGaps[tN], eN.afterMs = this.nextGaps[ON], eN
      }
      samplePosition(NN, nN) {
        const {
          fromTangent: eN,
          toTangent: tN,
          curved: ON
        } = NN, VN = this.nodes[NN.index].position, uN = this.nodes[NN.toIndex].position;
        iN(this.velocities[NN.index], VN, uN, NN.segmentMs, ON, eN), iN(this.velocities[NN.toIndex], VN, uN, NN.segmentMs, ON, tN);
        const KN = NN.u;
        for (let HN = 0; HN < 3; HN++) nN[HN] = ON ? YN(VN[HN], eN[HN], uN[HN], tN[HN], KN) : VN[HN] + (uN[HN] - VN[HN]) * KN
      }
      fovAt(NN, nN) {
        var eN;
        return null !== (eN = this.nodes[NN].keyframe.fov) && void 0 !== eN ? eN : nN
      }
      neighbour(NN, nN) {
        const eN = this.nodes.length - 1,
          tN = NN + nN;
        return tN >= 0 && tN <= eN ? tN : this.loopMs <= 0 || eN < 2 ? -1 : tN < 0 ? eN - 1 : 1
      }
      gapMs(NN, nN) {
        const eN = this.nodes.length - 1;
        if (1 === nN) {
          const nN = NN === eN ? 0 : NN;
          return this.nodes[nN + 1].timeMs - this.nodes[nN].timeMs
        }
        const tN = 0 === NN ? eN : NN;
        return this.nodes[tN].timeMs - this.nodes[tN - 1].timeMs
      }
    }

    function CN(NN, nN, eN) {
      return null !== eN && Number.isFinite(eN) ? (NN.set(nN, eN), eN) : NN.get(nN)
    }
    class MN {
      constructor(NN) {
        this.ar = NN, this.lastFeet = new Map, this.lastAimPoints = new Map, this.lastHeadings = new Map, this.lastPitches = new Map, this.lastLookHeadings = new Map, this.readFeet = void 0, this.readAimPoint = void 0, this.readFeet = nN => NN.getEntityPosition(nN), this.readAimPoint = nN => NN.getEntityAimPoint(nN)
      }
      aimPoint(NN) {
        return "string" !== typeof NN ? (0, HN.o)(NN, 3) ? NN : null : this.resolve(NN, this.readAimPoint, this.lastAimPoints)
      }
      currentAimPoint(NN) {
        const nN = "string" === typeof NN ? this.ar.getEntityAimPoint(NN) : NN;
        return nN && (0, HN.o)(nN, 3) ? nN : null
      }
      feetPosition(NN) {
        return this.resolve(NN, this.readFeet, this.lastFeet)
      }
      heading(NN) {
        const nN = CN(this.lastHeadings, NN, this.ar.getEntityHeading(NN));
        return void 0 !== nN ? nN : NN === this.ar.localPlayerId ? 0 : this.heading(this.ar.localPlayerId)
      }
      pitch(NN) {
        var nN;
        return null !== (nN = CN(this.lastPitches, NN, this.ar.getEntityPitch(NN))) && void 0 !== nN ? nN : 0
      }
      lookHeading(NN) {
        var nN;
        return null !== (nN = CN(this.lastLookHeadings, NN, this.ar.getEntityLookHeading(NN))) && void 0 !== nN ? nN : this.heading(NN)
      }
      resolve(NN, nN, eN) {
        const tN = nN(NN);
        let ON = eN.get(NN);
        return tN && (0, HN.o)(tN, 3) ? (ON || (ON = [0, 0, 0], eN.set(NN, ON)), ON[0] = tN[0], ON[1] = tN[1], ON[2] = tN[2], ON) : ON || (NN === this.ar.localPlayerId ? null : this.resolve(this.ar.localPlayerId, nN, eN))
      }
    }
    const DN = 20 * Math.PI / 180,
      pN = Math.cos(DN);
    class vN {
      constructor() {
        this.fL = -1, this.nearest = new Float64Array(8).fill(1 / 0), this.nearestDir = new Float64Array(24), this.slice = 0, this.sliceLeftMs = 50
      }
      update(NN, nN, eN, tN) {
        this.advance(tN);
        const ON = this.slice;
        NN < nN && (NN < this.nearest[ON] || !this.holdsAlong(ON, eN)) && (this.nearest[ON] = NN, this.nearestDir.set(eN, 3 * ON));
        let VN = Math.min(NN, nN);
        for (let HN = 0; HN < 8; HN++) this.nearest[HN] < VN && this.holdsAlong(HN, eN) && (VN = this.nearest[HN]);
        const uN = this.fL,
          KN = uN < 0 || VN <= uN ? VN : VN + (uN - VN) * Math.exp(-tN / 150);
        return nN - KN < .001 ? (this.reset(), nN) : (this.fL = KN, KN)
      }
      reset() {
        this.fL = -1, this.clearHold()
      }
      bS(NN) {
        this.fL = NN.fL, this.nearest.set(NN.nearest), this.nearestDir.set(NN.nearestDir), this.slice = NN.slice, this.sliceLeftMs = NN.sliceLeftMs
      }
      clearHold() {
        this.nearest.fill(1 / 0), this.slice = 0, this.sliceLeftMs = 50
      }
      holdsAlong(NN, nN) {
        const eN = 3 * NN;
        return nN[0] * this.nearestDir[eN] + nN[1] * this.nearestDir[eN + 1] + nN[2] * this.nearestDir[eN + 2] >= pN
      }
      advance(NN) {
        if (NN >= 400) this.clearHold();
        else
          for (this.sliceLeftMs -= NN; this.sliceLeftMs <= 0;) this.slice = (this.slice + 1) % 8, this.nearest[this.slice] = 1 / 0, this.sliceLeftMs += 50
      }
    }

    function IN(NN) {
      return {
        heading: NN.heading,
        pitch: NN.pitch
      }
    }

    function SN(NN, nN) {
      Number.isFinite(NN.heading) && Number.isFinite(NN.pitch) || (0, ON.o)(nN, NN)
    }

    function kN(NN, nN, eN, tN, VN) {
      if (nN) return void(0, ON.s)(nN, VN);
      const uN = tN.aimPoint(eN);
      uN && (0, ON.C)(NN, uN, VN)
    }
    class UN {
      constructor(NN, nN, eN, tN) {
        this.settings = NN, this.ar = nN, this.targets = eN, this.base = void 0, this.base = IN(tN)
      }
      update(NN, nN, eN) {
        var tN;
        const ON = this.settings;
        (0, HN.h)(ON.position, eN.position), kN(ON.position, ON.lookDirection, null !== (tN = ON.lookAt) && void 0 !== tN ? tN : this.ar.localPlayerId, this.targets, this.base), nN.apply(this.base, eN), eN.fov = BN(ON, this.ar)
      }
      continueFrom(NN) {
        NN instanceof UN && (0, ON.o)(NN.base, this.base)
      }
      reset(NN) {
        SN(this.base, NN)
      }
    }
    class QN {
      constructor(NN, nN, eN, tN) {
        this.settings = NN, this.ar = nN, this.targets = eN, this.base = void 0, this.goal = void 0, this.lastFeet = [0, 0, 0], this.foundFeet = !1, this.smoothed = [0, 0, 0], this.oT = [0, 0, 0], this.started = !1, this.pull = new vN, this.toCamera = [0, 0, 0], this.aimOrigin = [0, 0, 0], this.eyeHeading = NaN, this.eyePitch = NaN, this.drag = new fN.d, this.dragged = {
          heading: 0,
          pitch: 0
        }, this.base = IN(tN), this.goal = [...tN.position]
      }
      update(NN, nN, eN, tN) {
        var VN, uN;
        const KN = this.settings,
          FN = null !== (VN = KN.target) && void 0 !== VN ? VN : this.ar.localPlayerId,
          fN = this.targets.feetPosition(FN),
          rN = "eye" === KN.anchor,
          dN = rN && !KN.lookDirection && void 0 === KN.lookAt;
        this.drag.update(tN);
        let LN = !1;
        var TN, hN;
        fN && (LN = this.foundFeet && JN(this.lastFeet, fN) > 32 + .1 * NN, (0, HN.h)(fN, this.lastFeet), this.foundFeet = !0, this.placeGoal(null !== (TN = rN ? this.targets.aimPoint(FN) : null) && void 0 !== TN ? TN : fN, FN), dN || this.drag.orbit(this.goal, null !== (hN = this.targets.aimPoint(FN)) && void 0 !== hN ? hN : fN));
        const RN = null !== (uN = KN.smoothMs) && void 0 !== uN ? uN : 0;
        !this.started || RN < 1 || LN ? ((0, HN.h)(this.goal, this.smoothed), this.oT.fill(0), this.started = !0) : jN(this.smoothed, this.oT, this.goal, RN, NN), LN && this.pull.reset(), (0, HN.h)(this.smoothed, eN.position);
        const XN = !0 === KN.avoidTerrain ? this.pullIn(FN, NN, eN) : 1;
        let YN = this.goal;
        if ("target" === KN.offsetSpace) YN = eN.position;
        else if (XN < 1) {
          YN = this.aimOrigin;
          for (let NN = 0; NN < 3; NN++) YN[NN] = eN.position[NN] + (this.goal[NN] - this.smoothed[NN]) * XN
        }
        if (dN) {
          const nN = this.targets.lookHeading(FN),
            eN = this.targets.pitch(FN),
            tN = 1 - Math.exp(-NN / 50),
            VN = (0, ON.D)(this.eyeHeading + (0, ON.E)(this.eyeHeading, nN) * tN),
            uN = this.eyePitch + (eN - this.eyePitch) * tN,
            KN = FN !== this.ar.localPlayerId && Number.isFinite(VN) && Number.isFinite(uN) && !LN;
          this.eyeHeading = KN ? VN : (0, ON.D)(nN), this.eyePitch = KN ? uN : eN, this.base.heading = this.eyeHeading, this.base.pitch = this.eyePitch
        } else {
          var gN;
          this.eyeHeading = NaN, this.eyePitch = NaN, kN(YN, KN.lookDirection, null !== (gN = KN.lookAt) && void 0 !== gN ? gN : FN, this.targets, this.base)
        }
        nN.apply(dN && this.drag.turned ? this.drag.look(this.base, this.dragged) : this.base, eN), eN.fov = BN(KN, this.ar)
      }
      continueFrom(NN) {
        NN instanceof QN && (0, tN.u)(NN.settings.target, this.settings.target) && ((0, ON.o)(NN.base, this.base), (0, HN.h)(NN.goal, this.goal), (0, HN.h)(NN.lastFeet, this.lastFeet), this.foundFeet = NN.foundFeet, (0, HN.h)(NN.smoothed, this.smoothed), (0, HN.h)(NN.oT, this.oT), this.started = NN.started, this.eyeHeading = NN.eyeHeading, this.eyePitch = NN.eyePitch, NN.settings.anchor === this.settings.anchor && this.drag.bS(NN.drag), !0 === NN.settings.avoidTerrain && this.pull.bS(NN.pull))
      }
      reset(NN) {
        SN(this.base, NN), this.oT.fill(0), this.started = !1, this.pull.reset(), this.eyeHeading = NaN, this.eyePitch = NaN
      }
      pullIn(NN, nN, eN) {
        const tN = this.targets.aimPoint(NN),
          ON = eN.position,
          VN = tN ? JN(tN, ON) : NaN;
        if (!tN || !(VN > 0)) return this.pull.reset(), 1;
        const uN = this.toCamera;
        for (let HN = 0; HN < 3; HN++) uN[HN] = (ON[HN] - tN[HN]) / VN;
        const KN = this.pull.update(function(NN, nN, eN, tN) {
          const ON = NN.raycastTerrain(nN, eN, tN);
          return null !== ON && Number.isFinite(ON) ? Math.min(tN, Math.max(0, ON - .2)) : tN
        }(this.ar, tN, uN, VN), VN, uN, nN);
        if (KN >= VN) return 1;
        for (let HN = 0; HN < 3; HN++) ON[HN] = tN[HN] + uN[HN] * KN;
        return KN / VN
      }
      placeGoal(NN, nN) {
        const eN = this.settings.offset;
        let tN = eN[0],
          ON = eN[2];
        if ("target" === this.settings.offsetSpace) {
          const NN = this.targets.heading(nN),
            VN = Math.cos(NN),
            uN = Math.sin(NN);
          tN = eN[0] * VN + eN[2] * uN, ON = -eN[0] * uN + eN[2] * VN
        }
        this.goal[0] = NN[0] + tN, this.goal[1] = NN[1] + eN[1], this.goal[2] = NN[2] + ON
      }
    }
    class lN {
      constructor(NN, nN, eN, tN) {
        var ON, VN;
        this.settings = NN, this.ar = nN, this.sampler = void 0, this.base = void 0, this.resolveTarget = void 0, this.elapsedMs = 0, this.sampler = NN.keyframes.length > 0 ? new yN(NN.keyframes, null === (ON = NN.smooth) || void 0 === ON || ON, null !== (VN = NN.loop) && void 0 !== VN && VN) : null, this.base = (0, HN.d)(tN, (0, HN.i)()), this.resolveTarget = NN => eN.aimPoint(NN)
      }
      update(NN, nN, eN) {
        this.elapsedMs += NN;
        const tN = BN(this.settings, this.ar);
        this.sampler ? this.sampler.sample(this.elapsedMs, this.resolveTarget, tN, this.base) : this.base.fov = tN, (0, HN.h)(this.base.position, eN.position), eN.fov = this.base.fov, nN.apply(this.base, eN)
      }
      continueFrom(NN) {
        NN instanceof lN && (0, tN.u)(NN.settings.keyframes, this.settings.keyframes) && (this.elapsedMs = NN.elapsedMs, (0, HN.d)(NN.base, this.base))
      }
      reset(NN) {
        SN(this.base, NN), Number.isFinite(this.elapsedMs) || (this.elapsedMs = 0)
      }
    }

    function xN(NN, nN) {
      return (0, tN.w)(NN, nN)
    }
    class aN {
      constructor(NN, nN, eN) {
        var tN;
        this.settings = NN, this.ar = nN, this.pose = void 0, this.lastGoodPose = void 0, this.look = void 0, this.targets = void 0, this.mode = void 0, this.warnedNonFinite = !1;
        const ON = null !== eN && eN.settings.mode === NN.mode,
          VN = ON ? eN.pose : nN.getDefaultPose();
        this.pose = (0, HN.d)(VN, (0, HN.i)()), this.lastGoodPose = (0, HN.d)(ON ? eN.lastGoodPose : VN, (0, HN.i)()), this.look = new hN(NN.playerLook), this.targets = null !== (tN = null === eN || void 0 === eN ? void 0 : eN.targets) && void 0 !== tN ? tN : new MN(nN);
        const uN = (0, HN.d)(VN, (0, HN.i)());
        ON && eN.look.unapply(uN, uN), this.mode = function(NN, nN, eN, tN) {
          switch (NN.mode) {
            case "fixed":
              return new UN(NN, nN, eN, tN);
            case "follow":
              return new QN(NN, nN, eN, tN);
            case "path":
              return new lN(NN, nN, eN, tN);
            case "frame":
              return new TN(NN, nN, eN, tN)
          }
        }(NN, nN, this.targets, uN), ON && (this.look.continueFrom(eN.look), this.mode.continueFrom(eN.mode))
      }
      update(NN, nN) {
        return this.look.update(NN, nN), this.mode.update(NN, this.look, this.pose, nN), (0, HN.k)(this.pose) ? (0, HN.d)(this.pose, this.lastGoodPose) : (this.warnedNonFinite || (console.warn("Scripted camera produced a non-finite pose; holding the last good one"), this.warnedNonFinite = !0), (0, HN.d)(this.lastGoodPose, this.pose), this.mode.reset((0, HN.k)(this.lastGoodPose) ? this.lastGoodPose : this.ar.getDefaultPose())), this.pose
      }
    }

    function PN(NN) {
      return [0, 0, NN[2], NN[3]]
    }
    class EN {
      constructor(NN) {
        this.ar = NN, this.settings = {
          mode: "default"
        }, this.pending = null, this.fade = new KN, this.shot = null, this.blend = null, this.mixed = (0, HN.i)(), this.output = (0, HN.i)(), this.hasOutput = !1, this.loadingPositions = [], this.loadingSlots = Array.from({
          length: 3
        }, (() => [0, 0, 0]))
      }
      setSettings(NN) {
        const nN = (0, FN.e)(NN);
        if ((0, tN.u)(nN, this.pending ? this.pending.settings : this.settings)) return;
        const eN = xN(this.settings, nN);
        if (void 0 !== nN.transition && !eN) return this.pending = {
          settings: nN,
          shot: "default" === nN.mode ? null : new aN(nN, this.ar, null)
        }, void this.fade.fadeOut(nN.transition);
        const ON = null !== this.pending;
        this.pending = null, !ON && eN || this.fade.fadeIn(tN.l.minTransitionFadeMs), this.show(nN, !1)
      }
      show(NN, nN) {
        var eN, ON;
        if ((0, tN.u)(NN, this.settings)) return;
        const uN = !nN && xN(this.settings, NN);
        this.settings = NN;
        const KN = null !== this.blend && this.blend.elapsedMs > 0,
          FN = (0, HN.d)(this.hasOutput ? this.output : this.ar.getDefaultPose(), (0, HN.i)());
        if (this.shot = "default" === NN.mode ? null : new aN(NN, this.ar, nN ? null : this.shot), uN) return;
        const fN = nN || !this.shot && !this.hasOutput ? 0 : null !== (eN = NN.blendInMs) && void 0 !== eN ? eN : 0;
        if (fN <= 0) return void(this.blend = null);
        const rN = (0, VN.s)(null !== (ON = NN.blendEasing) && void 0 !== ON ? ON : "easeInOut");
        this.blend = {
          from: FN,
          fromScripted: this.hasOutput,
          headingDelta: NaN,
          elapsedMs: 0,
          durationMs: fN,
          easing: KN ? PN(rN) : rN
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
      update(NN, nN) {
        const eN = Number.isFinite(NN) && NN > 0 ? NN : 0;
        if (this.fade.advance(eN) && null !== this.pending) {
          const {
            settings: NN
          } = this.pending;
          this.pending = null, this.show(NN, !0)
        }
        this.loadingPositions.length = 0;
        const tN = this.pending;
        if (null !== tN && void 0 !== tN && tN.shot) {
          const NN = "path" === tN.settings.mode ? 0 : eN;
          this.noteLoadingPosition(tN.shot.update(NN, HN.b).position)
        }
        if (!this.isActive()) return this.hasOutput = !1, null;
        const uN = this.shot ? this.shot.update(eN, nN) : this.ar.getDefaultPose();
        this.shot && this.noteLoadingPosition(uN.position);
        const KN = this.blend;
        if (!KN) return this.writeOutput(uN);
        KN.elapsedMs += eN;
        const FN = Math.min(1, KN.elapsedMs / KN.durationMs);
        if (KN.headingDelta = Number.isFinite(KN.headingDelta) ? (0, ON.F)(KN.headingDelta, uN.heading - KN.from.heading) : (0, ON.E)(KN.from.heading, uN.heading), (0, HN.r)(KN.from, uN, KN.headingDelta, (0, VN.q)(FN, KN.easing), this.mixed), FN >= 1) {
          if (this.blend = null, !this.shot) return this.hasOutput = !1, null
        } else KN.fromScripted && this.noteLoadingPosition(KN.from.position);
        return this.writeOutput(this.mixed)
      }
      noteLoadingPosition(NN) {
        if (NN.every(Number.isFinite)) {
          const nN = this.loadingPositions;
          nN.push((0, HN.h)(NN, this.loadingSlots[nN.length]))
        }
      }
      writeOutput(NN) {
        const nN = this.output;
        (0, HN.k)(NN) ? (0, HN.d)(NN, nN) : this.hasOutput || (0, HN.d)(this.ar.getDefaultPose(), nN), nN.pitch = (0, ON.m)(nN.pitch);
        const eN = this.ar.getDefaultFov(),
          VN = Number.isFinite(eN) && eN > 0 && eN < 180,
          uN = VN ? Math.min(tN.l.minFov, eN) : tN.l.minFov,
          KN = VN ? Math.max(tN.l.maxFov, eN) : tN.l.maxFov;
        return nN.fov = Number.isFinite(nN.fov) ? Math.min(KN, Math.max(uN, nN.fov)) : KN, this.hasOutput = !0, nN
      }
    }
  },
  43539: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => ON,
      d: () => KN,
      h: () => uN,
      i: () => VN,
      k: () => FN,
      o: () => HN,
      r: () => fN
    });
    var tN = eN(40853);
    const ON = {
      vx: 0,
      Ix: 0
    };

    function VN() {
      return {
        position: [0, 0, 0],
        heading: 0,
        pitch: 0,
        fov: 0
      }
    }

    function uN(NN, nN) {
      return nN[0] = NN[0], nN[1] = NN[1], nN[2] = NN[2], nN
    }

    function KN(NN, nN) {
      return uN(NN.position, nN.position), nN.heading = NN.heading, nN.pitch = NN.pitch, nN.fov = NN.fov, nN
    }

    function HN(NN, nN) {
      return Array.isArray(NN) && NN.length === nN && NN.every(Number.isFinite)
    }

    function FN(NN) {
      return HN(NN.position, 3) && Number.isFinite(NN.heading) && Number.isFinite(NN.pitch) && Number.isFinite(NN.fov)
    }

    function fN(NN, nN, eN, ON, VN) {
      for (let tN = 0; tN < 3; tN++) VN.position[tN] = NN.position[tN] + (nN.position[tN] - NN.position[tN]) * ON;
      return VN.heading = (0, tN.D)(NN.heading + eN * ON), VN.pitch = NN.pitch + (nN.pitch - NN.pitch) * ON, VN.fov = NN.fov + (nN.fov - NN.fov) * ON, VN
    }
  },
  43569: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => wN,
      f: () => LN
    });
    var tN = eN(43562),
      ON = eN(43539);
    const VN = tN.f,
      uN = tN.m,
      KN = tN.j;

    function HN(NN, nN, eN, tN) {
      return Number.isFinite(NN) ? Math.min(eN, Math.max(nN, NN)) : tN
    }

    function FN(NN, nN, eN) {
      return void 0 !== NN && Number.isFinite(NN) ? Math.min(eN, Math.max(nN, NN)) : void 0
    }

    function fN(NN) {
      const nN = tN.l.maxCoordinate;
      return [Math.min(nN, Math.max(-nN, NN[0])), Math.min(nN, Math.max(-nN, NN[1])), Math.min(nN, Math.max(-nN, NN[2]))]
    }

    function rN(NN) {
      return "string" === typeof NN ? NN : (0, ON.o)(NN, 3) ? fN(NN) : void 0
    }
    const dN = new RegExp(tN.q);

    function LN(NN) {
      return "string" === typeof NN && dN.test(NN)
    }

    function BN(NN) {
      const nN = [];
      if (!Array.isArray(NN)) return nN;
      for (const eN of NN.slice(0, tN.l.maxFrameTargets)) {
        const NN = rN(eN);
        void 0 === NN || "string" === typeof NN && !LN(NN) || nN.push(NN)
      }
      return nN
    }

    function jN(NN) {
      if (!(0, ON.o)(NN, 3)) return;
      const nN = Math.max(Math.abs(NN[0]), Math.abs(NN[1]), Math.abs(NN[2])),
        eN = Math.hypot(NN[0] / nN, NN[1] / nN, NN[2] / nN);
      return 0 === nN || nN * eN < tN.l.minDirectionLength ? void 0 : [NN[0] / nN / eN, NN[1] / nN / eN, NN[2] / nN / eN]
    }

    function TN(NN) {
      if (void 0 !== NN) return "string" === typeof NN ? VN.includes(NN) ? NN : void 0 : (0, ON.o)(NN, 4) ? [HN(NN[0], 0, 1, 0), HN(NN[1], tN.l.minEasingY, tN.l.maxEasingY, 0), HN(NN[2], 0, 1, 1), HN(NN[3], tN.l.minEasingY, tN.l.maxEasingY, 1)] : "linear"
    }

    function hN(NN) {
      if (NN) return {
        maxYaw: HN(NN.maxYaw, 0, tN.l.maxPlayerLook, 0),
        maxPitch: HN(NN.maxPitch, 0, tN.l.maxPlayerLook, 0),
        returnMs: FN(NN.returnMs, 0, tN.l.maxReturnMs)
      }
    }
    const RN = new RegExp(tN.b);

    function XN(NN) {
      var nN;
      if ("object" !== typeof NN || null === NN) return;
      const eN = tN.l.maxTransitionMs,
        ON = tN.l.minTransitionFadeMs;
      return {
        colour: "string" === typeof NN.colour && RN.test(NN.colour) ? NN.colour : tN.e,
        outMs: HN(NN.outMs, ON, eN, ON),
        holdMs: HN(null !== (nN = NN.holdMs) && void 0 !== nN ? nN : 0, 0, eN, 0),
        inMs: HN(NN.inMs, ON, eN, ON)
      }
    }

    function YN(NN) {
      return !0 === NN || void 0
    }

    function gN(NN) {
      if ("object" !== typeof NN || null === NN) return !1;
      const nN = NN.lookAt;
      return Number.isFinite(NN.timeMs) && (0, ON.o)(NN.position, 3) && (void 0 === nN || "string" === typeof nN || (0, ON.o)(nN, 3))
    }

    function JN(NN) {
      return {
        ...NN,
        timeMs: HN(NN.timeMs, 0, tN.l.maxPathMs, 0),
        position: fN(NN.position),
        lookAt: rN(NN.lookAt),
        lookDirection: jN(NN.lookDirection),
        fov: FN(NN.fov, tN.l.minFov, tN.l.maxFov),
        easing: TN(NN.easing)
      }
    }

    function iN(NN) {
      const nN = [];
      if (!Array.isArray(NN)) return nN;
      for (const eN of NN.slice(0, tN.l.maxKeyframes)) {
        if (!gN(eN)) continue;
        const NN = JN(eN);
        (0 === nN.length || NN.timeMs > nN[nN.length - 1].timeMs) && nN.push(NN)
      }
      return nN
    }

    function wN(NN) {
      if ("object" !== typeof NN || null === NN) return {
        mode: "default"
      };
      const nN = {
          blendInMs: FN(NN.blendInMs, 0, tN.l.maxBlendInMs),
          blendEasing: TN(NN.blendEasing),
          transition: XN(NN.transition),
          letterbox: YN(NN.letterbox),
          hideHud: YN(NN.hideHud)
        },
        eN = {
          mode: "default",
          ...nN
        };
      if ("default" === NN.mode || "fixed" === NN.mode && !(0, ON.o)(NN.position, 3)) return eN;
      const VN = {
        ...nN,
        fov: FN(NN.fov, tN.l.minFov, tN.l.maxFov),
        playerFacing: (dN = NN.playerFacing, uN.includes(dN) ? dN : void 0),
        playerLook: hN(NN.playerLook)
      };
      var dN, LN, RN;
      switch (NN.mode) {
        case "fixed":
          return {
            ...NN, ...VN, position: fN(NN.position), lookAt: rN(NN.lookAt), lookDirection: jN(NN.lookDirection)
          };
        case "follow":
          return {
            ...NN, ...VN, target: "string" === typeof NN.target ? NN.target : void 0, anchor: (RN = NN.anchor, KN.includes(RN) ? RN : void 0), lookAt: rN(NN.lookAt), offset: (LN = NN.offset, Array.isArray(LN) ? [HN(LN[0], -tN.l.maxOffset, tN.l.maxOffset, 0), HN(LN[1], -tN.l.maxOffset, tN.l.maxOffset, 0), HN(LN[2], -tN.l.maxOffset, tN.l.maxOffset, 0)] : [0, 0, 0]), lookDirection: jN(NN.lookDirection), smoothMs: FN(NN.smoothMs, 0, tN.l.maxSmoothMs)
          };
        case "path":
          return {
            ...NN, ...VN, keyframes: iN(NN.keyframes)
          };
        case "frame":
          return {
            ...NN, ...VN, targets: BN(NN.targets), viewHeading: FN(NN.viewHeading, -tN.l.maxFrameHeading, tN.l.maxFrameHeading), viewElevation: FN(NN.viewElevation, 0, tN.l.maxFrameElevation), padding: FN(NN.padding, 0, tN.l.maxFrameDistance), closestDistance: FN(NN.closestDistance, 0, tN.l.maxFrameDistance), furthestDistance: FN(NN.furthestDistance, 0, tN.l.maxFrameDistance), smoothMs: FN(NN.smoothMs, 0, tN.l.maxSmoothMs)
          };
        default:
          return eN
      }
    }
  },
  43592: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => tN
    });
    const tN = {
      message: [{
        translationKey: "general:bunnyHoppingDisabled"
      }],
      timeoutLength: 2e3,
      type: "Error"
    }
  },
  43297: (NN, nN, eN) => {
    function tN(NN, nN) {
      return Number.isFinite(NN) ? NN : nN
    }
    eN.d(nN, {
      c: () => tN
    })
  },
  43483: (NN, nN, eN) => {
    function tN(NN, nN) {
      return nN.set(NN), nN
    }
    eN.d(nN, {
      e: () => tN
    })
  },
  43289: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => uN,
      h: () => KN
    });
    var tN = eN(43297);
    const ON = "lavaEnter",
      VN = "lavaExit",
      uN = [ON, VN];
    class KN {
      constructor(NN) {
        this.host = NN, this.primed = !1, this.bodyIn = !1, this.inSinceMs = 1 / 0, this.outSinceMs = -1 / 0, this.lastEnterMs = -1 / 0, this.exitPending = !1, this.lastJumpMs = -1 / 0, this.prevEligible = !1, this.prevVy = 0, this.prevHspeed = 0
      }
      get wantsEligible() {
        return this.bodyIn || this.exitPending
      }
      kr(NN) {
        const nN = NN.bodyInLava,
          eN = this.prevVy,
          ON = this.prevHspeed;
        this.prevVy = (0, tN.c)(NN.jU, 0), this.prevHspeed = (0, tN.c)(NN.hspeed, 0);
        const uN = this.prevEligible;
        this.prevEligible = NN.eligible, this.primed || (this.primed = !0, this.bodyIn = nN, this.inSinceMs = nN ? NN.nowMs : 1 / 0, this.outSinceMs = nN ? 1 / 0 : -1 / 0, this.lastJumpMs = NN.nowMs), NN.jumped && (this.lastJumpMs = NN.nowMs), nN !== this.bodyIn && (this.bodyIn = nN, nN ? this.enter(NN, eN, ON) : (this.outSinceMs = NN.nowMs, this.exitPending = NN.eligible && uN && !NN.jumped && NN.nowMs - this.inSinceMs >= 300, this.inSinceMs = 1 / 0)), this.exitPending && (!NN.eligible || NN.jumped ? this.exitPending = !1 : NN.nowMs - this.outSinceMs >= 700 && (this.exitPending = !1, this.host.play(VN, .22, .95 + .1 * this.host.random())))
      }
      reset() {
        this.primed = !1, this.bodyIn = !1, this.inSinceMs = 1 / 0, this.outSinceMs = -1 / 0, this.lastEnterMs = -1 / 0, this.exitPending = !1, this.lastJumpMs = -1 / 0, this.prevEligible = !1, this.prevVy = 0, this.prevHspeed = 0
      }
      enter(NN, nN, eN) {
        const VN = NN.nowMs - this.outSinceMs;
        if (this.outSinceMs = 1 / 0, this.inSinceMs = NN.nowMs, this.exitPending = !1, !NN.eligible || !(NN.nowMs - this.lastJumpMs >= 1e3) || !(VN >= 1e3) || !(NN.nowMs - this.lastEnterMs >= 1e3)) return;
        this.lastEnterMs = NN.nowMs;
        const uN = Math.max(-Math.min((0, tN.c)(NN.jU, nN), nN), .5 * Math.max((0, tN.c)(NN.hspeed, eN), eN)),
          KN = Math.min(1, Math.max(0, (0, tN.c)(uN, 0) / 15));
        this.host.play(ON, .3 + (.55 - .3) * KN, .95 + .1 * this.host.random())
      }
    }
  },
  43300: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => VN
    });
    var tN = eN(43289),
      ON = eN(43307);
    const VN = [...tN.d, ...ON.g]
  },
  43479: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => uN
    });
    var tN = eN(4079),
      ON = eN.n(tN);
    const VN = [1, 1, 1];

    function uN(NN) {
      if (!NN) return [...VN];
      try {
        const [nN, eN, tN] = ON()(NN).rgb().array();
        return [nN / 255, eN / 255, tN / 255]
      } catch (nN) {
        return console.warn(`Invalid groundArrowPath colour "${NN}":`, nN), [...VN]
      }
    }
  },
  43589: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => KN,
      g: () => FN,
      k: () => HN
    });
    var tN = eN(963),
      ON = eN(5421);
    const VN = /\/textures\/skyBoxes\/(space_blue|space_lightblue|space_red_2|space_white)\/(_[np][xyz]\.jpg)$/,
      uN = 512;

    function KN(NN) {
      var nN;
      const eN = Math.min(screen.width, screen.height) * (null !== (nN = (0, tN.d)()) && void 0 !== nN ? nN : (0, ON.o)());
      return Math.max(window.innerHeight * (0, ON.o)(), eN) / (0, ON.p)(NN)
    }

    function HN(NN, nN, eN) {
      return nN / (2 * Math.tan(eN / 2)) > uN ? NN : FN(NN)
    }

    function FN(NN) {
      return NN.map((NN => NN.replace(VN, "/textures/skyBoxes/$1/1024/$2")))
    }
  },
  43307: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => fN,
      g: () => rN,
      k: () => dN
    });
    var tN = eN(43297);
    const ON = "waterEnter",
      VN = "waterDive",
      uN = "waterSwim",
      KN = "waterUnder",
      HN = "waterMove",
      FN = "waterBubble",
      fN = [KN, HN],
      rN = [ON, VN, uN, FN, ...fN];
    class dN {
      constructor(NN) {
        this.host = NN, this.primed = !1, this.bodyIn = !1, this.eyeIn = !1, this.outSinceMs = -1 / 0, this.outY = 0, this.outPeak = -1 / 0, this.outLanded = !1, this.floorMs = -1 / 0, this.floorY = 0, this.lastSplashMs = -1 / 0, this.swum = 0, this.eyeOutSinceMs = -1 / 0, this.eyeInSinceMs = 1 / 0, this.looping = !1, this.loopQuietSinceMs = 1 / 0, this.speed = 0, this.speedMs = -1 / 0, this.moveLevel = 0, this.moveMs = -1 / 0, this.nextBubbleMs = 1 / 0, this.prevHspeed = 0
      }
      kr(NN) {
        const nN = NN.eligible && NN.bodyInWater,
          eN = NN.eligible && NN.eyeInWater;
        this.primed || (this.primed = !0, this.bodyIn = nN, this.outSinceMs = nN ? 1 / 0 : -1 / 0, this.left(NN.y, !1)), nN !== this.bodyIn ? (this.bodyIn = nN, nN ? this.enter(NN) : (this.outSinceMs = NN.nowMs, this.left(NN.y, NN.onGround || NN.nowMs - this.floorMs <= 500 && NN.y - this.floorY <= 1.5))) : nN || (NN.jumped && this.left(NN.y, !1), NN.y > this.outPeak && (this.outPeak = NN.y), this.outLanded ||= NN.onGround), nN && NN.onGround && (this.floorMs = NN.nowMs, this.floorY = NN.y), nN && !NN.onGround && NN.hspeed >= 1 && NN.Uu > 0 && (this.swum += NN.Uu, this.swum >= 3 && (this.swum = 0, this.host.play(uN, .1, .9 + .2 * this.host.random()))), this.swimSpeed(NN, nN), this.eye(eN, nN, NN.nowMs), this.prevHspeed = (0, tN.c)(NN.hspeed, 0)
      }
      reset() {
        if (this.looping) {
          for (const NN of fN) this.host.stopLoop(NN);
          this.looping = !1
        }
        this.eyeIn = !1, this.host.muffle(!1), this.primed = !1, this.bodyIn = !1, this.swum = 0, this.loopQuietSinceMs = 1 / 0, this.eyeOutSinceMs = -1 / 0, this.eyeInSinceMs = 1 / 0, this.outPeak = -1 / 0, this.outLanded = !1, this.floorMs = -1 / 0, this.speed = 0, this.speedMs = -1 / 0, this.moveLevel = 0, this.moveMs = -1 / 0, this.nextBubbleMs = 1 / 0, this.prevHspeed = 0
      }
      left(NN, nN) {
        this.outY = NN, this.outPeak = NN, this.outLanded = nN
      }
      enter(NN) {
        const nN = NN.nowMs - this.outSinceMs;
        this.outSinceMs = 1 / 0;
        const eN = nN >= 1e3,
          tN = this.outLanded || this.outPeak - this.outY >= 1;
        (eN || tN) && (this.swum = 0);
        const uN = NN.nowMs - this.lastSplashMs;
        if (NN.jumped || !eN && !tN || !(uN >= 500)) return;
        const KN = -Math.min(NN.jU, NN.prevVy),
          HN = eN ? Math.max(KN, Math.min(.5 * Math.max(NN.hspeed, this.prevHspeed), 14)) : KN;
        if (!(HN >= 2)) return;
        this.lastSplashMs = NN.nowMs;
        const FN = uN >= 1e3 ? 1 : .5,
          fN = this.host.random();
        HN >= 15 ? this.host.play(VN, FN * (.35 + .25 * Math.min(1, (HN - 15) / 9)), .92 + .08 * fN) : this.host.play(ON, FN * (.1 + (HN - 2) / 13 * .3), .95 + .15 * fN)
      }
      swimSpeed(NN, nN) {
        if (!nN && !this.eyeIn) return this.speed = 0, void(this.speedMs = NN.nowMs);
        const eN = Math.max(NN.hspeed, .5 * Math.abs(NN.jU)),
          tN = Math.max(0, Math.min(1, (NN.nowMs - this.speedMs) / 250));
        this.speed += ((Number.isFinite(eN) ? eN : 0) - this.speed) * (Number.isNaN(tN) ? 1 : tN), this.speedMs = NN.nowMs
      }
      swimLayer(NN) {
        const nN = Math.max(0, Math.min(1, (this.speed - 1) / 4.5)),
          eN = .16 * nN * Math.sqrt(nN),
          tN = Math.abs(eN - this.moveLevel);
        !(tN >= .02 || tN > 0 && (eN <= 0 || eN >= .16)) || NN - this.moveMs < 300 || (this.moveLevel = eN, this.moveMs = NN, this.host.fadeLoop(HN, eN, 300))
      }
      eye(NN, nN, eN) {
        if (NN) {
          if (this.eyeOutSinceMs = -1 / 0, !this.eyeIn) {
            if (this.eyeInSinceMs === 1 / 0 && (this.eyeInSinceMs = eN), !(eN - this.eyeInSinceMs >= 200)) return;
            if (this.eyeIn = !0, this.host.muffle(!0), !this.looping) {
              for (const NN of fN) this.host.startLoop(NN);
              this.looping = !0
            }
            this.host.fadeLoop(KN, .06, 300), this.loopQuietSinceMs = 1 / 0, this.moveMs = -1 / 0, this.nextBubbleMs = eN + 1500 * (1 + this.host.random())
          }
          if (this.swimLayer(eN), eN >= this.nextBubbleMs) {
            this.nextBubbleMs = eN + 3e3 * (1 + 2 * this.host.random());
            const NN = .08 * (.5 + .5 * this.host.random());
            this.host.play(FN, NN, .75 + .6 * this.host.random())
          }
        } else {
          if (this.eyeInSinceMs = 1 / 0, this.eyeIn) return this.eyeOutSinceMs === -1 / 0 && (this.eyeOutSinceMs = eN), eN - this.eyeOutSinceMs >= (nN ? 1e3 : 150) ? (this.eyeIn = !1, this.host.muffle(!1), this.host.fadeLoop(KN, 0, 250), this.moveLevel > 0 && (this.host.fadeLoop(HN, 0, 250), this.moveLevel = 0), void(this.loopQuietSinceMs = eN)) : void this.swimLayer(eN);
          if (this.looping && eN - this.loopQuietSinceMs >= 3e3) {
            for (const NN of fN) this.host.stopLoop(NN);
            this.looping = !1, this.loopQuietSinceMs = 1 / 0
          }
        }
      }
    }
  },
  7204: (NN, nN, eN) => {
    eN.d(nN, {
      A: () => sN,
      E: () => RN,
      H: () => uN,
      K: () => KN,
      O: () => ZN,
      b: () => wN,
      c: () => YN,
      f: () => oN,
      i: () => cN,
      j: () => hN,
      m: () => JN,
      o: () => XN,
      r: () => gN,
      u: () => bN,
      w: () => GN
    });
    var tN = eN(7210);
    const ON = {
      lockPointer: () => !1,
      unlockPointer: () => {},
      leaveGame: () => {}
    };
    let VN = ON;

    function uN(NN) {
      VN = null !== NN && void 0 !== NN ? NN : ON
    }

    function KN() {
      return VN
    }
    const HN = new Set,
      FN = new Set;
    let fN = -1;
    const rN = new Set,
      dN = new Set;
    let LN = 0,
      BN = 0;
    const jN = new Set,
      TN = new Set;

    function hN(NN) {
      return HN.add(NN), () => {
        HN.delete(NN)
      }
    }

    function RN(NN, nN) {
      for (const tN of HN) try {
        tN(NN)
      } catch (eN) {
        nN(eN)
      }
    }

    function XN(NN) {
      return FN.add(NN), () => {
        FN.delete(NN)
      }
    }

    function YN(NN, nN) {
      const eN = fN < 0 ? 0 : NN - fN;
      fN = NN;
      for (const ON of FN) try {
        ON(eN)
      } catch (tN) {
        nN(tN)
      }
    }

    function gN(NN) {
      return rN.add(NN), () => {
        rN.delete(NN)
      }
    }

    function JN(NN) {
      return dN.add(NN), () => {
        dN.delete(NN)
      }
    }
    let iN = 0;

    function wN(NN) {
      iN += NN
    }

    function ZN() {
      const NN = iN;
      return iN = 0, NN
    }

    function bN(NN) {
      return jN.add(NN), () => {
        jN.delete(NN)
      }
    }

    function GN(NN) {
      return TN.add(NN), () => {
        TN.delete(NN)
      }
    }

    function sN() {
      LN = 0, BN = 0, fN = -1
    }

    function cN(NN, nN) {
      if ("paced" === NN) return BN += nN, null;
      if ("drawn" !== NN && "skipped" !== NN) return null;
      const eN = nN + BN;
      return BN = 0, eN
    }

    function oN(NN, nN, eN, ON) {
      const VN = (0, tN.h)(nN),
        uN = NN > 0 ? performance.now() : 0;
      for (let tN = 0; tN < NN; tN++)
        for (const NN of jN) try {
          NN()
        } catch (KN) {
          ON(KN)
        }
      if (NN > 0 && wN(performance.now() - uN), null !== eN) {
        for (const NN of rN) try {
          NN(eN)
        } catch (KN) {
          ON(KN)
        }
        LN += eN
      }
      if ("drawn" === nN) {
        const NN = LN;
        LN = 0;
        for (const nN of dN) try {
          nN(NN)
        } catch (KN) {
          ON(KN)
        }
      }
      for (const tN of TN) try {
        tN(NN, VN)
      } catch (KN) {
        ON(KN)
      }
    }
  },
  7222: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => HN,
      f: () => VN,
      i: () => KN
    });
    var tN = eN(3970),
      ON = eN(7226);

    function VN(NN) {
      let {
        action: nN,
        flags: eN
      } = NN;
      return "mid-fire" === nN && 0 !== (eN & tN.e.AltLeftClick)
    }
    const uN = new Set;

    function KN(NN) {
      return uN.add(NN), () => {
        uN.delete(NN)
      }
    }

    function HN(NN) {
      const nN = ON.e[255 & NN];
      if (void 0 === nN) return;
      const eN = NN >>> 8 & 255,
        VN = {
          action: nN,
          down: 0 !== (eN & tN.e.Down),
          flags: eN,
          press: NN >>> 16
        };
      for (const tN of uN) tN(VN)
    }
  },
  7226: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => ON,
      h: () => VN,
      k: () => uN,
      m: () => tN,
      p: () => KN
    });
    const tN = {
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
      ON = ["forward", "backward", "left", "right", "sprint", "jump", "crouch", "primary-fire", "alt-fire", "SpecialAction1", "SpecialAction2", "ReloadGun", "DropItem", "mid-fire", "Zoom", "SwapCameraZoom", "OpenInventory", "OpenLobbyLeaderboard", "OpenShop", "OpenCharacterCustomization", "OpenSettings", "OpenInviteLink", "OpenTasksAndLeaderboard", "OpenCodeEditor", "OpenEmoteWheel", "HideUi", "ShowDebugOverlay", "HotBarSlot1", "HotBarSlot2", "HotBarSlot3", "HotBarSlot4", "HotBarSlot5", "HotBarSlot6", "HotBarSlot7", "HotBarSlot8", "HotBarSlot9", "HotBarSlot10", "toggleFreeCam", "freeCamForward", "freeCamBackward", "freeCamLeft", "freeCamRight", "freeCamUp", "freeCamDown", "recordGame", "recordClip", "replayViewerOpen", "replayPlayPause", "replaySkipBack", "replaySkipForward", "replayChangeCameraMode", "replayLoad", "replaySave", "replaySaveAs", "replayExit", "replaySpeedUp", "replaySpeedDown", "replayTimelineZoomIn", "replayTimelineZoomOut", "replayRecordKeyframe", "replayExportVideo", "AltHeld", "CtrlCrouch", "KeyYPressed", "KeyXPressed", "ToggleFullCoordinateOverlay", "TouchAction1", "TouchAction2", "TouchAction3", "TouchDig", "TouchHold", "TouchTap", "TouchInteract", "TouchBoost", "Custom0", "Custom1", "Custom2", "Custom3", "Custom4", "Custom5", "Custom6", "Custom7", "Custom8", "Custom9", "Custom10", "Custom11", "Custom12", "Custom13", "Custom14", "Custom15"],
      VN = {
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
      uN = {
        jump: [188],
        crouch: [189],
        SwapCameraZoom: [190],
        Zoom: [191],
        "primary-fire": [195],
        "alt-fire": [196]
      },
      KN = [16]
  },
  7235: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => KN,
      d: () => uN,
      h: () => FN
    });
    var tN = eN(3970),
      ON = eN(3976);
    const VN = new Set(["button", "checkbox", "color", "file", "image", "radio", "range", "reset", "submit"]);

    function uN(NN) {
      return NN instanceof HTMLElement && (!!(NN.isContentEditable || NN instanceof HTMLTextAreaElement || NN instanceof HTMLSelectElement) || NN instanceof HTMLInputElement && !VN.has(NN.type))
    }

    function KN(NN) {
      let nN = null;
      const eN = eN => {
          const ON = uN(eN);
          ON !== nN && (nN = ON, NN(tN.m.UiCapture, tN.v.Keyboard, 0, 0, ON ? tN.v.Keyboard : 0))
        },
        ON = NN => {
          eN(NN.target)
        },
        VN = NN => {
          eN(NN.relatedTarget)
        },
        KN = () => {
          eN(document.activeElement)
        },
        HN = {
          capture: !0,
          passive: !0
        };
      return document.addEventListener("focusin", ON, HN), document.addEventListener("focusout", VN, HN), document.addEventListener("keydown", KN, HN), eN(document.activeElement), () => {
        document.removeEventListener("focusin", ON, HN), document.removeEventListener("focusout", VN, HN), document.removeEventListener("keydown", KN, HN)
      }
    }
    const HN = new Map;

    function FN(NN, nN) {
      var eN;
      let tN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ui";
      HN.set(tN, (null !== (eN = HN.get(tN)) && void 0 !== eN ? eN : 0) & ~NN | nN & NN);
      let VN = 0;
      for (const ON of HN.values()) VN |= ON;
      return (0, ON.E)(NN, VN & NN)
    }
  },
  43467: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => ON
    });
    var tN = eN(888);

    function ON(NN, nN, eN, ON, VN, uN, KN, HN, FN, fN, rN) {
      const dN = tN.d.Gr,
        LN = VN - eN;
      let BN = LN * (uN - ON);
      fN.fill(0, 0, BN);
      for (let tN = Math.floor((HN - 1) / dN);
        (tN + 1) * dN > KN; tN--) {
        const jN = tN * dN;
        for (let TN = Math.floor(eN / dN); TN * dN < VN; TN++) {
          const hN = TN * dN,
            RN = Math.max(eN - hN, 0),
            XN = Math.min(VN - hN, dN);
          for (let VN = Math.floor(ON / dN); VN * dN < uN; VN++) {
            const YN = NN(TN, tN, VN);
            if (!YN) continue;
            const gN = VN * dN,
              JN = Math.max(ON - gN, 0),
              iN = Math.min(uN - gN, dN),
              wN = YN.HB,
              ZN = YN.dL,
              bN = ZN.data;
            for (let NN = Math.min(HN - 1 - jN, dN - 1); NN >= Math.max(KN - jN, 0); NN--) {
              const tN = wN[NN],
                VN = tN === nN;
              if (VN || 0 !== FN[tN]) {
                for (let nN = RN; nN < XN; nN++)
                  for (let uN = JN; uN < iN; uN++) {
                    const KN = (gN + uN - ON) * LN + hN + nN - eN;
                    if (0 !== fN[KN]) continue;
                    const HN = VN ? bN[ZN.index(nN, NN, uN)] : tN;
                    0 !== FN[HN] && (fN[KN] = HN, rN[KN] = jN + NN, BN--)
                  }
                if (0 === BN) return
              }
            }
          }
        }
      }
    }
  },
  37122: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => VN,
      h: () => KN,
      l: () => uN,
      n: () => ON,
      q: () => tN
    });
    const tN = {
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
      ON = "/textures/dayNight/sun.png",
      VN = "/textures/dayNight/moon.png",
      uN = "/textures/dayNight/stars",
      KN = ["_px.png", "_py.png", "_pz.png", "_nx.png", "_ny.png", "_nz.png"]
  },
  42712: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => HN,
      e: () => VN,
      i: () => KN,
      j: () => uN,
      l: () => FN
    });
    const tN = 64,
      ON = 8e3,
      VN = 20,
      uN = 10,
      KN = 5e3,
      HN = KN + 3e3;

    function FN(NN, nN) {
      const eN = JSON.stringify(nN);
      return 0 === NN.length || NN.length > tN || eN.length > ON ? (console.error(`Not sending game message ${JSON.stringify(NN.slice(0,tN))}: its type must be 1-${tN} characters and its data's JSON at most ${ON} (${eN.length})`), null) : {
        KF: NN,
        HF: eN
      }
    }
  },
  43602: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => VN,
      f: () => KN
    });
    var tN = eN(448),
      ON = eN(6421);
    const VN = new Set(ON.n),
      uN = new Map;

    function KN(NN, nN) {
      let eN = uN.get(nN);
      void 0 === eN && (eN = new Map, uN.set(nN, eN));
      let ON = eN.get(NN);
      return void 0 === ON && (ON = `${NN}${(0,tN.F)(nN)}`, eN.set(NN, ON)), ON
    }
  },
  43562: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => rN,
      e: () => dN,
      f: () => tN,
      j: () => ON,
      l: () => FN,
      m: () => VN,
      q: () => fN,
      u: () => HN,
      w: () => KN
    });
    const tN = ["linear", "easeIn", "easeOut", "easeInOut"],
      ON = ["feet", "eye"],
      VN = ["movement", "camera", "cursor"],
      uN = ["targets", "playerFacing", "blendInMs", "blendEasing", "transition", "letterbox", "hideHud"];

    function KN(NN, nN) {
      return HN(NN, nN, uN)
    }

    function HN(NN, nN) {
      let eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      if (NN === nN || Number.isNaN(NN) && Number.isNaN(nN)) return !0;
      if ("object" !== typeof NN || "object" !== typeof nN || null === NN || null === nN || Array.isArray(NN) !== Array.isArray(nN)) return !1;
      const tN = NN,
        ON = nN;
      for (const VN of new Set([...Object.keys(tN), ...Object.keys(ON)]))
        if (!eN.includes(VN) && !HN(tN[VN], ON[VN])) return !1;
      return !0
    }
    const FN = {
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
      fN = "^-[1-9][0-9]*$",
      rN = "^#[0-9a-fA-F]{6}$",
      dN = "#000000"
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);