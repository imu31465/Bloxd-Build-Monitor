export const id = 229;
export const ids = [229];
export const modules = {
  42480: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => pU,
      e: () => aU
    });
    var tU = FU(41801);
    const aU = {
        now: () => performance.now(),
        after: (UU, uU) => {
          const FU = setTimeout(uU, UU);
          return () => {
            clearTimeout(FU)
          }
        }
      },
      gU = tU.h / tU.m * 1e3 + 200;
    class pU {
      constructor(UU, uU, FU) {
        this.send = UU, this.isSuspended = uU, this.clock = FU, this.sentAt = [], this.ld = [], this.cancelFlush = null
      }
      push(UU, uU) {
        const FU = (0, tU.q)(UU, uU);
        null !== FU && (0 !== this.ld.length || this.isSuspended() || !this.canSend() ? this.ld.length >= 100 ? console.warn(`Dropping game message ${JSON.stringify(UU)}: 100 are already waiting to be sent`) : (this.ld.push({
          message: FU,
          heldAt: this.clock.now()
        }), this.scheduleFlush()) : this.sendNow(FU))
      }
      clear() {
        this.ld.length = 0, null !== this.cancelFlush && (this.cancelFlush(), this.cancelFlush = null)
      }
      canSend() {
        return this.sentAt.length < tU.h || this.clock.now() - this.sentAt[0] >= gU
      }
      sendNow(UU) {
        this.sentAt.push(this.clock.now()), this.sentAt.length > tU.h && this.sentAt.shift(), this.send(UU)
      }
      dropIfExpired() {
        if (0 === this.ld.length || this.clock.now() - this.ld[0].heldAt <= tU.j) return;
        const UU = this.ld.map((UU => {
          let {
            message: uU
          } = UU;
          return uU.kd
        }));
        this.ld.length = 0, console.warn(`Dropping ${UU.length} game messages, the oldest held over ${tU.j} ms: ${JSON.stringify(UU)}`)
      }
      scheduleFlush() {
        if (null !== this.cancelFlush) return;
        const UU = this.isSuspended() ? 250 : this.sentAt[0] + gU - this.clock.now();
        this.cancelFlush = this.clock.after(UU, (() => {
          for (this.cancelFlush = null, this.dropIfExpired(); this.ld.length > 0 && !this.isSuspended() && this.canSend();) {
            const UU = this.ld[0];
            this.ld.shift(), this.sendNow(UU.message)
          }
          this.ld.length > 0 && this.scheduleFlush()
        }))
      }
    }
  },
  42027: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => gU,
      e: () => aU
    });
    const tU = new Map;

    function aU(UU, uU) {
      tU.set(UU, uU)
    }

    function gU(UU) {
      return UU ? tU.get(UU) : void 0
    }
  },
  43195: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => aU
    });
    var tU = FU(41555);

    function aU(UU, uU, FU) {
      var aU, gU, pU, nU, NU, dU, AU;
      const oU = (0, tU.c)(UU, uU, FU[0], FU[1], FU[2]),
        WU = oU ? null !== (aU = oU.textCell) && void 0 !== aU ? aU : oU.rect.anchor : FU,
        KU = uU(WU[0], WU[1], WU[2]);
      return {
        pos: [FU[0], FU[1], FU[2]],
        noticeboardSpan: oU && {
          width: oU.rect.width,
          height: oU.rect.height
        },
        text: null !== (gU = null === KU || void 0 === KU || null === (pU = KU.persisted) || void 0 === pU || null === (nU = pU.shared) || void 0 === nU ? void 0 : nU.text) && void 0 !== gU ? gU : "",
        textSize: null !== (NU = null === KU || void 0 === KU || null === (dU = KU.persisted) || void 0 === dU || null === (AU = dU.shared) || void 0 === AU ? void 0 : AU.textSize) && void 0 !== NU ? NU : null
      }
    }
  },
  41845: (UU, uU, FU) => {
    function tU(UU) {
      switch (UU.kind) {
        case void 0:
        case "flatEmissive":
          return !1;
        case "chevronPath":
        case "furnaceFire":
          return !0
      }
    }
    FU.d(uU, {
      b: () => aU,
      c: () => gU,
      d: () => tU
    });
    const aU = 4,
      gU = 3
  },
  42548: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => aU,
      g: () => gU
    });
    var tU = FU(384);
    const aU = new Set(["bedwars", "bridgeBattle", "buildAFactory2", "carDash", "classic", "clutch", "containmentBreach", "cooking", "defusal", "frontline", "goalRush", "greenville", "hideseek", "luckyBedwars", "murderMystery", "ninetyNineNights", "oneBlock", "plots", "pvpCiv", "secretSanta", "shooting", "skyIslands", "skyblock", "snowballForts", "tsunami"]);
    class gU {
      constructor(UU) {
        this.importGame = UU, this.loads = new Map, this.loaded = new Map
      }
      load(UU) {
        const uU = (0, tU.Yb)(UU);
        if (!aU.has(uU)) return Promise.resolve(void 0);
        let FU = this.loads.get(uU);
        return FU || (FU = this.importGame(uU).then((UU => {
          const FU = UU.default;
          if ("function" !== typeof FU) throw new Error(`${uU}'s client code has no default-exported factory`);
          return this.loaded.set(uU, FU), FU
        })).catch((UU => {
          throw this.loads.delete(uU), UU
        })), this.loads.set(uU, FU)), FU
      }
      loadedFactory(UU) {
        const uU = (0, tU.Yb)(UU);
        if (!aU.has(uU)) return;
        const FU = this.loaded.get(uU);
        if (!FU) throw new Error(`${uU}'s client code started before it loaded`);
        return FU
      }
    }
  },
  42546: (UU, uU, FU) => {
    function tU(UU, uU) {
      return Object.values({
        ...UU,
        ...uU
      }).filter((UU => null !== UU))
    }
    FU.d(uU, {
      d: () => tU
    })
  },
  43201: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => pU
    });
    var tU = FU(11425),
      aU = FU(36762),
      gU = FU(5294);

    function pU(UU) {
      if (UU === tU.c) return 0;
      const uU = (0, gU.c)(UU);
      if (void 0 !== uU && uU <= aU.MAX_BLOCK_ID) return uU;
      const FU = (0, gU.c)(UU.split("|")[0]);
      if (void 0 !== FU && FU <= aU.MAX_BLOCK_ID && (0, aU.rootMetaDescOf)(FU) === UU) return FU;
      throw new Error(`Invalid block name. You sent ${UU}. The only valid block names are 'Air' and those contained within the blockMetadata.ts file`)
    }
  },
  42584: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => aU
    });
    var tU = FU(22);
    class aU {
      constructor(UU) {
        this.screen = UU, this.hidesHud = !1
      }
      show(UU, uU) {
        this.screen.setFade(UU.colour, UU.alpha), this.screen.setLetterbox(!0 === uU.letterbox, UU.alpha < 1), this.setHudHidden(!0 === uU.hideHud)
      }
      clear() {
        this.screen.clear(), this.setHudHidden(!1)
      }
      setHudHidden(UU) {
        this.hidesHud !== UU && (this.hidesHud = UU, tU.d.set({
          isUiHiddenByCamera: UU
        }))
      }
    }
  },
  42582: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => gU,
      e: () => aU
    });
    var tU = FU(40027);

    function aU(UU) {
      var uU;
      const FU = "default" === UU.mode ? "movement" : null !== (uU = UU.playerFacing) && void 0 !== uU ? uU : "movement";
      return "cursor" === FU ? {
        facing: FU,
        mouseTurns: null
      } : {
        facing: FU,
        mouseTurns: "default" !== UU.mode && void 0 !== UU.playerLook ? "look" : "view"
      }
    }

    function gU(UU, uU, FU, aU, gU, pU) {
      return pU.uH = 0, pU.nH = 0, pU.pointedAt = void 0, void 0 !== aU ? gU ? (pU.pointedAt = aU, UU) : (0, tU.t)(aU.heading) : gU ? (pU.uH = uU, pU.nH = FU, UU) : (0, tU.t)(UU + uU)
    }
  },
  42567: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => TU
    });
    var tU = FU(42574),
      aU = FU(40027),
      gU = FU(40286);

    function pU(UU, uU, FU, tU) {
      if (!(tU > 0)) return uU;
      const aU = uU > UU ? Math.min(uU, UU + FU / tU) : Math.max(uU, UU - FU / tU);
      return Math.abs(uU - aU) < 1e-9 ? uU : aU
    }
    class nU {
      constructor() {
        this.phase = null, this.outMs = 0, this.holdMs = 0, this.inMs = 0, this.ZH = 0, this.sinceTurnMs = 1 / 0, this.clearMs = 1 / 0, this.waiting = null, this.screen = {
          colour: tU.d,
          alpha: 0
        }
      }
      getScreen() {
        return this.screen
      }
      fadeOut(UU) {
        !this.isGoingOut() && this.sinceTurnMs < tU.n.minFadeTurnMs ? this.waiting = {
          turn: "out",
          transition: UU
        } : (this.waiting = null, this.startOut(UU))
      }
      fadeIn(UU) {
        this.isGoingOut() ? this.sinceTurnMs < tU.n.minFadeTurnMs ? this.waiting = {
          turn: "in",
          minMs: UU
        } : (this.waiting = null, this.startIn(UU)) : this.waiting = null
      }
      advance(UU) {
        const uU = this.waiting;
        if (null === uU) return this.step(UU);
        const FU = tU.n.minFadeTurnMs - this.sinceTurnMs;
        if (FU > UU) return this.step(UU);
        const aU = this.step(FU);
        return this.waiting = null, "out" === uU.turn ? this.startOut(uU.transition) : this.startIn(uU.minMs), this.step(UU - FU) || aU
      }
      isGoingOut() {
        return "out" === this.phase || "hold" === this.phase
      }
      startOut(UU) {
        ("in" === this.phase || null === this.phase && this.clearMs < tU.n.minFadeTurnMs) && (this.sinceTurnMs = 0), this.phase = "out", 0 === this.screen.alpha && (this.screen.colour = UU.colour), this.outMs = UU.outMs, this.holdMs = UU.holdMs, this.inMs = UU.inMs
      }
      startIn(UU) {
        this.isGoingOut() && (this.sinceTurnMs = 0), this.phase = "in", this.inMs = Math.max(UU, this.inMs)
      }
      step(UU) {
        const uU = this.screen;
        this.sinceTurnMs += UU, null === this.phase && (this.clearMs += UU);
        let FU = !1,
          aU = UU;
        if ("out" === this.phase) {
          const tU = (1 - uU.alpha) * this.outMs;
          if (uU.alpha = pU(uU.alpha, 1, UU, this.outMs), uU.alpha < 1) return !1;
          this.phase = "hold", this.ZH = 0, aU = Math.max(0, UU - tU), FU = !0
        }
        let gU = UU;
        if ("hold" === this.phase) {
          this.ZH += aU;
          const UU = Math.min(this.ZH - this.holdMs, this.sinceTurnMs - tU.n.minFadeTurnMs);
          if (UU < 0 || FU) return FU;
          this.phase = "in", this.sinceTurnMs = UU, gU = UU
        }
        return "in" === this.phase && (uU.alpha = pU(uU.alpha, 0, gU, this.inMs), uU.alpha <= 0 && (this.phase = null, this.clearMs = 0)), FU
      }
    }
    var NU = FU(42554),
      dU = FU(42579),
      AU = FU(2358),
      oU = FU(39921);

    function WU(UU, uU) {
      for (let FU = 0; FU < uU.length; FU++) uU[FU] = UU[FU]
    }

    function KU(UU, uU) {
      var FU;
      return null !== (FU = UU.fov) && void 0 !== FU ? FU : uU.getDefaultFov()
    }

    function xU(UU, uU, FU, tU, aU) {
      const gU = 2 / tU,
        pU = Math.exp(-gU * aU);
      for (let nU = 0; nU < UU.length; nU++) {
        const tU = UU[nU] - FU[nU],
          NU = (uU[nU] + gU * tU) * aU;
        UU[nU] = FU[nU] + (tU + NU) * pU, uU[nU] = (uU[nU] - gU * NU) * pU
      }
    }
    class LU {
      constructor(UU, uU, FU, tU) {
        var gU, pU, nU, NU, dU;
        this.settings = UU, this.fo = uU, this.targets = FU, this.base = void 0, this.closestDistance = void 0, this.furthestDistance = void 0, this.goal = void 0, this.framedTargets = !1, this.smoothed = [0, 0, 0, 0, 0, 0], this.Re = [0, 0, 0, 0, 0, 0], this.started = !1, this.angles = {
          heading: 0,
          pitch: 0
        }, this.points = [], this.forward = [0, 0, 0], this.base = {
          heading: (0, aU.t)((0, AU.p)(null !== (gU = UU.viewHeading) && void 0 !== gU ? gU : 0)),
          pitch: (0, aU.j)((0, AU.p)(null !== (pU = UU.viewElevation) && void 0 !== pU ? pU : 45))
        }, this.closestDistance = null !== (nU = UU.closestDistance) && void 0 !== nU ? nU : Math.min(6, null !== (NU = UU.furthestDistance) && void 0 !== NU ? NU : 1 / 0), this.furthestDistance = null !== (dU = UU.furthestDistance) && void 0 !== dU ? dU : Math.max(64, this.closestDistance);
        const oU = (0, aU.g)(this.base.heading, this.base.pitch, this.forward),
          WU = tU.position,
          KU = this.closestDistance;
        this.goal = [WU[0] + oU[0] * KU, WU[1] + oU[1] * KU, WU[2] + oU[2] * KU, KU, this.base.heading, this.base.pitch]
      }
      update(UU, uU, FU) {
        var tU, gU;
        this.placeGoal(null !== (tU = this.settings.fov) && void 0 !== tU ? tU : this.fo.getBaseFov()), this.goal[4] = (0, aU.x)(this.smoothed[4], this.base.heading), this.goal[5] = this.base.pitch;
        const pU = null !== (gU = this.settings.smoothMs) && void 0 !== gU ? gU : 400;
        !this.started || pU < 1 ? (WU(this.goal, this.smoothed), this.Re.fill(0), this.started = !0) : xU(this.smoothed, this.Re, this.goal, pU, UU), this.angles.heading = this.smoothed[4], this.angles.pitch = (0, aU.j)(this.smoothed[5]), uU.apply(this.angles, FU);
        const nU = (0, aU.g)(FU.heading, FU.pitch, this.forward);
        for (let aU = 0; aU < 3; aU++) FU.position[aU] = this.smoothed[aU] - nU[aU] * this.smoothed[3];
        FU.fov = KU(this.settings, this.fo)
      }
      continueFrom(UU) {
        UU instanceof LU && (WU(UU.goal, this.goal), WU(UU.smoothed, this.smoothed), WU(UU.Re, this.Re), this.framedTargets = UU.framedTargets, this.started = UU.started)
      }
      reset() {
        this.Re.fill(0), this.started = !1
      }
      placeGoal(UU) {
        var uU;
        let FU = 0;
        for (const AU of this.settings.targets) {
          const UU = this.targets.currentAimPoint(AU);
          UU && (0, NU.g)(UU, this.pointAt(FU++))
        }
        if (FU > 0) this.framedTargets = !0;
        else if (!this.framedTargets) {
          const UU = this.targets.aimPoint(this.fo.localPlayerId);
          UU && (0, NU.g)(UU, this.pointAt(FU++))
        }
        const tU = this.goal;
        if (0 === FU) return void(tU[3] = this.withinDistances(tU[3]));
        for (let NU = 0; NU < 3; NU++) {
          let UU = 1 / 0,
            uU = -1 / 0;
          for (let tU = 0; tU < FU; tU++) UU = Math.min(UU, this.points[tU][NU]), uU = Math.max(uU, this.points[tU][NU]);
          tU[NU] = (UU + uU) / 2
        }
        let aU = 0;
        for (let NU = 0; NU < FU; NU++) {
          const UU = this.points[NU];
          aU = Math.max(aU, Math.hypot(UU[0] - tU[0], UU[1] - tU[1], UU[2] - tU[2]))
        }
        const gU = Math.tan((0, AU.p)(UU) / 2),
          pU = Math.atan(gU * (!0 === this.settings.letterbox ? oU.h : 1)),
          nU = Math.atan(gU * this.fo.getAspectRatio()),
          dU = (aU + (null !== (uU = this.settings.padding) && void 0 !== uU ? uU : 2)) / Math.sin(Math.min(pU, nU));
        tU[3] = this.withinDistances(dU)
      }
      withinDistances(UU) {
        return Math.min(this.furthestDistance, Math.max(this.closestDistance, UU))
      }
      pointAt(UU) {
        return UU === this.points.length && this.points.push([0, 0, 0]), this.points[UU]
      }
    }
    class eU {
      constructor(UU) {
        this.limits = UU, this.yawOffset = 0, this.pitchOffset = 0, this.Je = 0, this.pointedAt = null
      }
      continueFrom(UU) {
        this.limits && (this.yawOffset = UU.yawOffset, this.pitchOffset = UU.pitchOffset, this.Je = UU.Je)
      }
      update(UU, uU) {
        const FU = this.limits;
        if (!FU) return;
        const tU = Number.isFinite(uU.uH) ? uU.uH : 0,
          aU = Number.isFinite(uU.nH) ? uU.nH : 0;
        if (uU.pointedAt) this.Je = 0, this.pointedAt = {
          heading: uU.pointedAt.heading,
          pitch: uU.pointedAt.pitch
        };
        else if (0 !== tU || 0 !== aU) this.Je = 0, this.yawOffset += tU, this.pitchOffset += aU;
        else {
          const uU = Math.max(0, this.Je + UU - 200) - Math.max(0, this.Je - 200);
          if (this.Je += UU, void 0 !== FU.returnMs && uU > 0) {
            const UU = FU.returnMs > 0 ? Math.exp(-3 * uU / FU.returnMs) : 0;
            this.yawOffset *= UU, this.pitchOffset *= UU
          }
        }
        this.clampOffsets(FU)
      }
      clampOffsets(UU) {
        if (UU.maxYaw >= 180) this.yawOffset = (0, aU.u)(0, this.yawOffset);
        else {
          const uU = (0, AU.p)(UU.maxYaw);
          this.yawOffset = Math.max(-uU, Math.min(uU, this.yawOffset))
        }
        const uU = (0, AU.p)(UU.maxPitch);
        this.pitchOffset = Math.max(-uU, Math.min(uU, this.pitchOffset))
      }
      apply(UU, uU) {
        this.pointedAt && this.limits && (this.yawOffset = (0, aU.u)(UU.heading, this.pointedAt.heading), this.pitchOffset = this.pointedAt.pitch - UU.pitch, this.pointedAt = null, this.clampOffsets(this.limits));
        const FU = (0, aU.j)(UU.pitch + this.pitchOffset);
        this.pitchOffset = FU - UU.pitch, uU.heading = (0, aU.t)(UU.heading + this.yawOffset), uU.pitch = FU
      }
      unapply(UU, uU) {
        uU.heading = (0, aU.t)(UU.heading - this.yawOffset), uU.pitch = (0, aU.j)(UU.pitch - this.pitchOffset)
      }
    }
    const bU = 1e-6;

    function qU(UU) {
      return Math.sqrt(UU[0] * UU[0] + UU[1] * UU[1] + UU[2] * UU[2])
    }

    function CU(UU, uU, FU, tU, aU) {
      const gU = aU * aU,
        pU = gU * aU;
      return (2 * pU - 3 * gU + 1) * UU + (pU - 2 * gU + aU) * uU + (-2 * pU + 3 * gU) * FU + (pU - gU) * tU
    }

    function vU(UU, uU, FU, tU, aU) {
      const gU = aU * aU;
      return (6 * gU - 6 * aU) * UU + (3 * gU - 4 * aU + 1) * uU + (-6 * gU + 6 * aU) * FU + (3 * gU - 2 * aU) * tU
    }

    function iU(UU, uU) {
      const FU = uU[0] - UU[0],
        tU = uU[1] - UU[1],
        aU = uU[2] - UU[2];
      return Math.sqrt(FU * FU + tU * tU + aU * aU)
    }

    function sU(UU, uU, FU, tU, aU, gU) {
      for (let pU = 0; pU < 3; pU++) gU[pU] = aU ? UU[pU] * tU : FU[pU] - uU[pU];
      return aU && function(UU, uU) {
        const FU = qU(UU);
        if (FU > uU) {
          const tU = uU / FU;
          UU[0] *= tU, UU[1] *= tU, UU[2] *= tU
        }
      }(gU, 3 * iU(uU, FU)), gU
    }

    function GU(UU, uU, FU, tU) {
      for (let aU = 0; aU < 3; aU++) tU[aU] = 6 * (uU[aU] - UU[aU]) - 2 * FU[aU];
      if (qU(tU) < bU)
        for (let aU = 0; aU < 3; aU++) tU[aU] = uU[aU] - UU[aU];
      return tU
    }

    function PU(UU, uU) {
      return [2 * uU[0] - UU[0], 2 * uU[1] - UU[1], 2 * uU[2] - UU[2]]
    }

    function hU(UU, uU, FU, tU, aU, gU, pU) {
      if (!gU && !pU) return 0;
      const nU = gU ? UU : 2 * uU - FU,
        NU = pU ? FU : 2 * uU - UU,
        dU = gU ? tU : aU,
        AU = pU ? aU : tU,
        oU = (uU - nU) / dU,
        WU = (NU - uU) / AU;
      if (oU * WU <= 0) return 0;
      const KU = (NU - nU) / (dU + AU),
        xU = 3 * Math.min(Math.abs(oU), Math.abs(WU));
      return Math.max(-xU, Math.min(xU, KU))
    }

    function EU(UU, uU, FU, tU, aU, gU, pU) {
      const {
        u: nU,
        segmentMs: NU
      } = UU;
      if (!UU.curved) return FU + (tU - FU) * nU;
      return CU(FU, hU(uU, FU, tU, UU.beforeMs, NU, gU, !0) * NU, tU, hU(FU, tU, aU, NU, UU.afterMs, !0, pU) * NU, nU)
    }

    function yU(UU) {
      return Math.abs(UU.pitch) >= aU.c
    }
    class cU {
      constructor(UU, uU, FU, tU, aU) {
        this.nodes = UU, this.prevNodes = FU, this.nextNodes = tU, this.tangents = void 0, this.derivative = [0, 0, 0], this.beforeAngles = {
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
        }, this.tangents = UU.map(((UU, FU) => this.nodeTangent(uU, aU, FU)))
      }
      sample(UU, uU, FU) {
        const {
          index: tU,
          toIndex: gU,
          segmentMs: pU,
          curved: nU
        } = UU, NU = this.fromAngles, dU = this.toAngles, AU = this.nodeAngles(tU, FU.position, uU, NU), oU = this.nodeAngles(gU, FU.position, uU, dU);
        if (pU > 0 && "aim" !== AU && "aim" !== oU && this.liveTangent(UU, NU)) return FU.heading = (0, aU.t)(NU.heading), void(FU.pitch = NU.pitch);
        if ("none" === AU && "none" === oU) return;
        !nU && pU > 0 && ("tangent" === AU && this.liveTangent(UU, NU), "tangent" === oU && this.liveTangent(UU, dU)), "none" === AU ? (0, aU.k)(dU, NU) : "none" === oU && (0, aU.k)(NU, dU);
        const WU = nU && UU.beforeIndex >= 0 && "none" !== this.nodeAngles(UU.beforeIndex, FU.position, uU, this.beforeAngles),
          KU = nU && UU.afterIndex >= 0 && "none" !== this.nodeAngles(UU.afterIndex, FU.position, uU, this.afterAngles),
          xU = (0, aU.x)(NU.heading, dU.heading),
          LU = EU(UU, WU ? (0, aU.x)(NU.heading, this.beforeAngles.heading) : 0, NU.heading, xU, KU ? (0, aU.x)(xU, this.afterAngles.heading) : 0, WU, KU);
        FU.heading = (0, aU.t)(LU), FU.pitch = (0, aU.j)(EU(UU, this.beforeAngles.pitch, NU.pitch, dU.pitch, this.afterAngles.pitch, WU, KU))
      }
      nodeAngles(UU, uU, FU, tU) {
        const aU = this.rawNodeAngles(UU, uU, FU, tU);
        return "none" !== aU && yU(tU) && !this.borrowHeading(this.prevNodes[UU], uU, FU, tU) && this.borrowHeading(this.nextNodes[UU], uU, FU, tU), aU
      }
      borrowHeading(UU, uU, FU, tU) {
        const aU = this.borrowedAngles;
        return !(UU < 0 || "none" === this.rawNodeAngles(UU, uU, FU, aU) || yU(aU)) && (tU.heading = aU.heading, !0)
      }
      rawNodeAngles(UU, uU, FU, tU) {
        const gU = this.nodes[UU].keyframe;
        if (gU.lookDirection) return (0, aU.l)(gU.lookDirection, tU), "aim";
        if (void 0 !== gU.lookAt) {
          const UU = FU(gU.lookAt);
          if (UU) return (0, aU.r)(uU, UU, tU), "aim"
        }
        const pU = this.tangents[UU];
        return pU ? ((0, aU.k)(pU, tU), "tangent") : "none"
      }
      liveTangent(UU, uU) {
        const FU = this.nodes[UU.index].position,
          tU = this.nodes[UU.toIndex].position,
          gU = this.derivative;
        for (let aU = 0; aU < 3; aU++) gU[aU] = vU(FU[aU], UU.fromTangent[aU], tU[aU], UU.toTangent[aU], UU.u);
        return qU(gU) > 1e-9 ? ((0, aU.l)(gU, uU), !0) : !(iU(FU, tU) < bU) && ((0, aU.l)(GU(FU, tU, UU.u < .5 ? UU.toTangent : UU.fromTangent, gU), uU), !0)
      }
      nodeTangent(UU, uU, FU) {
        var tU;
        const gU = UU[FU];
        if (qU(gU) > 1e-9) return (0, aU.l)(gU, {
          heading: 0,
          pitch: 0
        });
        const pU = null !== (tU = this.restDirectionTo(FU, FU + 1, UU, uU)) && void 0 !== tU ? tU : this.restDirectionTo(FU, FU - 1, UU, uU);
        return pU ? (0, aU.l)(pU, {
          heading: 0,
          pitch: 0
        }) : null
      }
      restDirectionTo(UU, uU, FU, tU) {
        const aU = this.nodes[UU],
          gU = this.nodes[uU];
        if (!gU || iU(aU.position, gU.position) < bU) return null;
        const [pU, nU] = uU > UU ? [aU, gU] : [gU, aU], NU = sU(FU[uU], pU.position, nU.position, nU.timeMs - pU.timeMs, tU, [0, 0, 0]);
        return GU(pU.position, nU.position, NU, [0, 0, 0])
      }
    }

    function zU(UU, uU) {
      const FU = UU.lookDirection || uU.lookDirection ? function(UU, uU) {
        if (!UU || !uU) return UU === uU;
        const FU = qU(UU),
          tU = qU(uU);
        return Math.hypot(UU[0] / FU - uU[0] / tU, UU[1] / FU - uU[1] / tU, UU[2] / FU - uU[2] / tU) < bU
      }(UU.lookDirection, uU.lookDirection) : (tU = UU.lookAt, aU = uU.lookAt, "object" !== typeof tU || "object" !== typeof aU ? tU === aU : iU(tU, aU) < bU);
      var tU, aU;
      return iU(UU.position, uU.position) < bU && UU.fov === uU.fov && FU
    }
    class JU {
      constructor(UU, uU, FU) {
        if (this.smooth = uU, this.nodes = void 0, this.velocities = void 0, this.prevNodes = void 0, this.nextNodes = void 0, this.prevGaps = void 0, this.nextGaps = void 0, this.loopMs = void 0, this.aim = void 0, this.segment = {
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
          }, 0 === UU.length) throw new Error("A camera path needs at least one keyframe");
        for (let gU = 1; gU < UU.length; gU++)
          if (!(UU[gU].timeMs > UU[gU - 1].timeMs)) throw new Error("Camera path keyframe times must strictly increase");
        this.nodes = UU.map((UU => {
          var uU;
          return {
            timeMs: UU.timeMs,
            position: [...UU.position],
            keyframe: UU,
            easing: (0, gU.p)(null !== (uU = UU.easing) && void 0 !== uU ? uU : "linear")
          }
        }));
        const tU = this.nodes[0],
          aU = this.nodes[this.nodes.length - 1],
          pU = FU && this.nodes.length > 1;
        pU && !zU(tU.keyframe, aU.keyframe) && this.nodes.push({
          ...tU,
          timeMs: aU.timeMs + (aU.timeMs - tU.timeMs) / (this.nodes.length - 1)
        }), this.loopMs = pU ? this.nodes[this.nodes.length - 1].timeMs - tU.timeMs : 0, this.prevNodes = this.nodes.map(((UU, uU) => this.neighbour(uU, -1))), this.nextNodes = this.nodes.map(((UU, uU) => this.neighbour(uU, 1))), this.prevGaps = this.prevNodes.map(((UU, uU) => UU >= 0 ? this.gapMs(uU, -1) : 0)), this.nextGaps = this.nextNodes.map(((UU, uU) => UU >= 0 ? this.gapMs(uU, 1) : 0)), this.velocities = this.nodes.map(((UU, uU) => {
          const FU = this.prevNodes[uU],
            tU = this.nextNodes[uU];
          return function(UU, uU, FU, tU, aU, gU) {
            if (gU[0] = 0, gU[1] = 0, gU[2] = 0, !UU && !FU) return gU;
            const pU = null !== UU && void 0 !== UU ? UU : PU(null !== FU && void 0 !== FU ? FU : uU, uU),
              nU = null !== FU && void 0 !== FU ? FU : PU(null !== UU && void 0 !== UU ? UU : uU, uU),
              NU = UU ? tU : aU,
              dU = FU ? aU : tU,
              AU = iU(pU, uU),
              oU = iU(uU, nU);
            if (AU < bU || oU < bU) return gU;
            const WU = Math.sqrt(AU),
              KU = Math.sqrt(oU),
              xU = (WU + KU) / (NU + dU);
            for (let LU = 0; LU < 3; LU++) {
              const UU = (uU[LU] - pU[LU]) / WU - (nU[LU] - pU[LU]) / (WU + KU) + (nU[LU] - uU[LU]) / KU;
              gU[LU] = UU * xU
            }
            return gU
          }(FU >= 0 ? this.nodes[FU].position : null, UU.position, tU >= 0 ? this.nodes[tU].position : null, this.prevGaps[uU], this.nextGaps[uU], [0, 0, 0])
        })), this.aim = new cU(this.nodes, this.velocities, this.prevNodes, this.nextNodes, uU)
      }
      sample(UU, uU, FU, tU) {
        const aU = this.findSegment(this.pathTime(UU));
        this.samplePosition(aU, tU.position), this.aim.sample(aU, uU, tU);
        const {
          beforeIndex: gU,
          afterIndex: pU
        } = aU;
        tU.fov = EU(aU, gU >= 0 ? this.fovAt(gU, FU) : 0, this.fovAt(aU.index, FU), this.fovAt(aU.toIndex, FU), pU >= 0 ? this.fovAt(pU, FU) : 0, gU >= 0, pU >= 0)
      }
      pathTime(UU) {
        const uU = this.nodes[0].timeMs;
        if (this.loopMs <= 0 || UU <= uU) return UU;
        const FU = UU - uU;
        return uU + FU - this.loopMs * Math.floor(FU / this.loopMs)
      }
      findSegment(UU) {
        const uU = this.nodes,
          FU = this.segment;
        let tU = FU.index;
        for (UU < uU[tU].timeMs && (tU = 0); tU < uU.length - 2 && uU[tU + 1].timeMs <= UU;) tU++;
        const aU = Math.min(tU + 1, uU.length - 1),
          pU = uU[aU].timeMs - uU[tU].timeMs;
        return FU.index = tU, FU.toIndex = aU, FU.segmentMs = pU, FU.u = pU > 0 ? (0, gU.l)((UU - uU[tU].timeMs) / pU, uU[tU].easing) : 1, FU.curved = this.smooth && pU > 0, FU.beforeIndex = this.prevNodes[tU], FU.afterIndex = this.nextNodes[aU], FU.beforeMs = this.prevGaps[tU], FU.afterMs = this.nextGaps[aU], FU
      }
      samplePosition(UU, uU) {
        const {
          fromTangent: FU,
          toTangent: tU,
          curved: aU
        } = UU, gU = this.nodes[UU.index].position, pU = this.nodes[UU.toIndex].position;
        sU(this.velocities[UU.index], gU, pU, UU.segmentMs, aU, FU), sU(this.velocities[UU.toIndex], gU, pU, UU.segmentMs, aU, tU);
        const nU = UU.u;
        for (let NU = 0; NU < 3; NU++) uU[NU] = aU ? CU(gU[NU], FU[NU], pU[NU], tU[NU], nU) : gU[NU] + (pU[NU] - gU[NU]) * nU
      }
      fovAt(UU, uU) {
        var FU;
        return null !== (FU = this.nodes[UU].keyframe.fov) && void 0 !== FU ? FU : uU
      }
      neighbour(UU, uU) {
        const FU = this.nodes.length - 1,
          tU = UU + uU;
        return tU >= 0 && tU <= FU ? tU : this.loopMs <= 0 || FU < 2 ? -1 : tU < 0 ? FU - 1 : 1
      }
      gapMs(UU, uU) {
        const FU = this.nodes.length - 1;
        if (1 === uU) {
          const uU = UU === FU ? 0 : UU;
          return this.nodes[uU + 1].timeMs - this.nodes[uU].timeMs
        }
        const tU = 0 === UU ? FU : UU;
        return this.nodes[tU].timeMs - this.nodes[tU - 1].timeMs
      }
    }

    function SU(UU, uU, FU) {
      return null !== FU && Number.isFinite(FU) ? (UU.set(uU, FU), FU) : UU.get(uU)
    }
    class ZU {
      constructor(UU) {
        this.fo = UU, this.lastFeet = new Map, this.lastAimPoints = new Map, this.lastHeadings = new Map, this.lastPitches = new Map, this.lastLookHeadings = new Map, this.readFeet = void 0, this.readAimPoint = void 0, this.readFeet = uU => UU.getEntityPosition(uU), this.readAimPoint = uU => UU.getEntityAimPoint(uU)
      }
      aimPoint(UU) {
        return "string" !== typeof UU ? (0, NU.s)(UU, 3) ? UU : null : this.resolve(UU, this.readAimPoint, this.lastAimPoints)
      }
      currentAimPoint(UU) {
        const uU = "string" === typeof UU ? this.fo.getEntityAimPoint(UU) : UU;
        return uU && (0, NU.s)(uU, 3) ? uU : null
      }
      feetPosition(UU) {
        return this.resolve(UU, this.readFeet, this.lastFeet)
      }
      heading(UU) {
        const uU = SU(this.lastHeadings, UU, this.fo.getEntityHeading(UU));
        return void 0 !== uU ? uU : UU === this.fo.localPlayerId ? 0 : this.heading(this.fo.localPlayerId)
      }
      pitch(UU) {
        var uU;
        return null !== (uU = SU(this.lastPitches, UU, this.fo.getEntityPitch(UU))) && void 0 !== uU ? uU : 0
      }
      lookHeading(UU) {
        var uU;
        return null !== (uU = SU(this.lastLookHeadings, UU, this.fo.getEntityLookHeading(UU))) && void 0 !== uU ? uU : this.heading(UU)
      }
      resolve(UU, uU, FU) {
        const tU = uU(UU);
        let aU = FU.get(UU);
        return tU && (0, NU.s)(tU, 3) ? (aU || (aU = [0, 0, 0], FU.set(UU, aU)), aU[0] = tU[0], aU[1] = tU[1], aU[2] = tU[2], aU) : aU || (UU === this.fo.localPlayerId ? null : this.resolve(this.fo.localPlayerId, uU, FU))
      }
    }
    const jU = 20 * Math.PI / 180,
      QU = Math.cos(jU);
    class rU {
      constructor() {
        this.distance = -1, this.nearest = new Float64Array(8).fill(1 / 0), this.nearestDir = new Float64Array(24), this.slice = 0, this.sliceLeftMs = 50
      }
      update(UU, uU, FU, tU) {
        this.advance(tU);
        const aU = this.slice;
        UU < uU && (UU < this.nearest[aU] || !this.holdsAlong(aU, FU)) && (this.nearest[aU] = UU, this.nearestDir.set(FU, 3 * aU));
        let gU = Math.min(UU, uU);
        for (let NU = 0; NU < 8; NU++) this.nearest[NU] < gU && this.holdsAlong(NU, FU) && (gU = this.nearest[NU]);
        const pU = this.distance,
          nU = pU < 0 || gU <= pU ? gU : gU + (pU - gU) * Math.exp(-tU / 150);
        return uU - nU < .001 ? (this.reset(), uU) : (this.distance = nU, nU)
      }
      reset() {
        this.distance = -1, this.clearHold()
      }
      XM(UU) {
        this.distance = UU.distance, this.nearest.set(UU.nearest), this.nearestDir.set(UU.nearestDir), this.slice = UU.slice, this.sliceLeftMs = UU.sliceLeftMs
      }
      clearHold() {
        this.nearest.fill(1 / 0), this.slice = 0, this.sliceLeftMs = 50
      }
      holdsAlong(UU, uU) {
        const FU = 3 * UU;
        return uU[0] * this.nearestDir[FU] + uU[1] * this.nearestDir[FU + 1] + uU[2] * this.nearestDir[FU + 2] >= QU
      }
      advance(UU) {
        if (UU >= 400) this.clearHold();
        else
          for (this.sliceLeftMs -= UU; this.sliceLeftMs <= 0;) this.slice = (this.slice + 1) % 8, this.nearest[this.slice] = 1 / 0, this.sliceLeftMs += 50
      }
    }

    function IU(UU) {
      return {
        heading: UU.heading,
        pitch: UU.pitch
      }
    }

    function kU(UU, uU) {
      Number.isFinite(UU.heading) && Number.isFinite(UU.pitch) || (0, aU.k)(uU, UU)
    }

    function BU(UU, uU, FU, tU, gU) {
      if (uU) return void(0, aU.l)(uU, gU);
      const pU = tU.aimPoint(FU);
      pU && (0, aU.r)(UU, pU, gU)
    }
    class MU {
      constructor(UU, uU, FU, tU) {
        this.settings = UU, this.fo = uU, this.targets = FU, this.base = void 0, this.base = IU(tU)
      }
      update(UU, uU, FU) {
        var tU;
        const aU = this.settings;
        (0, NU.g)(aU.position, FU.position), BU(aU.position, aU.lookDirection, null !== (tU = aU.lookAt) && void 0 !== tU ? tU : this.fo.localPlayerId, this.targets, this.base), uU.apply(this.base, FU), FU.fov = KU(aU, this.fo)
      }
      continueFrom(UU) {
        UU instanceof MU && (0, aU.k)(UU.base, this.base)
      }
      reset(UU) {
        kU(this.base, UU)
      }
    }
    class XU {
      constructor(UU, uU, FU, tU) {
        this.settings = UU, this.fo = uU, this.targets = FU, this.base = void 0, this.goal = void 0, this.lastFeet = [0, 0, 0], this.foundFeet = !1, this.smoothed = [0, 0, 0], this.Re = [0, 0, 0], this.started = !1, this.pull = new rU, this.toCamera = [0, 0, 0], this.aimOrigin = [0, 0, 0], this.eyeHeading = NaN, this.eyePitch = NaN, this.base = IU(tU), this.goal = [...tU.position]
      }
      update(UU, uU, FU) {
        var tU, gU;
        const pU = this.settings,
          nU = null !== (tU = pU.target) && void 0 !== tU ? tU : this.fo.localPlayerId,
          dU = this.targets.feetPosition(nU),
          AU = "eye" === pU.anchor;
        let oU = !1;
        var WU;
        dU && (oU = this.foundFeet && iU(this.lastFeet, dU) > 32 + .1 * UU, (0, NU.g)(dU, this.lastFeet), this.foundFeet = !0, this.placeGoal(null !== (WU = AU ? this.targets.aimPoint(nU) : null) && void 0 !== WU ? WU : dU, nU));
        const LU = null !== (gU = pU.smoothMs) && void 0 !== gU ? gU : 0;
        !this.started || LU < 1 || oU ? ((0, NU.g)(this.goal, this.smoothed), this.Re.fill(0), this.started = !0) : xU(this.smoothed, this.Re, this.goal, LU, UU), oU && this.pull.reset(), (0, NU.g)(this.smoothed, FU.position);
        const eU = !0 === pU.avoidTerrain ? this.pullIn(nU, UU, FU) : 1;
        let bU = this.goal;
        if ("target" === pU.offsetSpace) bU = FU.position;
        else if (eU < 1) {
          bU = this.aimOrigin;
          for (let UU = 0; UU < 3; UU++) bU[UU] = FU.position[UU] + (this.goal[UU] - this.smoothed[UU]) * eU
        }
        if (AU && !pU.lookDirection && void 0 === pU.lookAt) {
          const uU = this.targets.lookHeading(nU),
            FU = this.targets.pitch(nU),
            tU = 1 - Math.exp(-UU / 50),
            gU = (0, aU.t)(this.eyeHeading + (0, aU.u)(this.eyeHeading, uU) * tU),
            pU = this.eyePitch + (FU - this.eyePitch) * tU,
            NU = nU !== this.fo.localPlayerId && Number.isFinite(gU) && Number.isFinite(pU) && !oU;
          this.eyeHeading = NU ? gU : (0, aU.t)(uU), this.eyePitch = NU ? pU : FU, this.base.heading = this.eyeHeading, this.base.pitch = this.eyePitch
        } else {
          var qU;
          this.eyeHeading = NaN, this.eyePitch = NaN, BU(bU, pU.lookDirection, null !== (qU = pU.lookAt) && void 0 !== qU ? qU : nU, this.targets, this.base)
        }
        uU.apply(this.base, FU), FU.fov = KU(pU, this.fo)
      }
      continueFrom(UU) {
        UU instanceof XU && (0, tU.v)(UU.settings.target, this.settings.target) && ((0, aU.k)(UU.base, this.base), (0, NU.g)(UU.goal, this.goal), (0, NU.g)(UU.lastFeet, this.lastFeet), this.foundFeet = UU.foundFeet, (0, NU.g)(UU.smoothed, this.smoothed), (0, NU.g)(UU.Re, this.Re), this.started = UU.started, this.eyeHeading = UU.eyeHeading, this.eyePitch = UU.eyePitch, !0 === UU.settings.avoidTerrain && this.pull.XM(UU.pull))
      }
      reset(UU) {
        kU(this.base, UU), this.Re.fill(0), this.started = !1, this.pull.reset(), this.eyeHeading = NaN, this.eyePitch = NaN
      }
      pullIn(UU, uU, FU) {
        const tU = this.targets.aimPoint(UU),
          aU = FU.position,
          gU = tU ? iU(tU, aU) : NaN;
        if (!tU || !(gU > 0)) return this.pull.reset(), 1;
        const pU = this.toCamera;
        for (let NU = 0; NU < 3; NU++) pU[NU] = (aU[NU] - tU[NU]) / gU;
        const nU = this.pull.update(function(UU, uU, FU, tU) {
          const aU = UU.raycastTerrain(uU, FU, tU);
          return null !== aU && Number.isFinite(aU) ? Math.min(tU, Math.max(0, aU - .2)) : tU
        }(this.fo, tU, pU, gU), gU, pU, uU);
        if (nU >= gU) return 1;
        for (let NU = 0; NU < 3; NU++) aU[NU] = tU[NU] + pU[NU] * nU;
        return nU / gU
      }
      placeGoal(UU, uU) {
        const FU = this.settings.offset;
        let tU = FU[0],
          aU = FU[2];
        if ("target" === this.settings.offsetSpace) {
          const UU = this.targets.heading(uU),
            gU = Math.cos(UU),
            pU = Math.sin(UU);
          tU = FU[0] * gU + FU[2] * pU, aU = -FU[0] * pU + FU[2] * gU
        }
        this.goal[0] = UU[0] + tU, this.goal[1] = UU[1] + FU[1], this.goal[2] = UU[2] + aU
      }
    }
    class RU {
      constructor(UU, uU, FU, tU) {
        var aU, gU;
        this.settings = UU, this.fo = uU, this.sampler = void 0, this.base = void 0, this.resolveTarget = void 0, this.elapsedMs = 0, this.sampler = UU.keyframes.length > 0 ? new JU(UU.keyframes, null === (aU = UU.smooth) || void 0 === aU || aU, null !== (gU = UU.loop) && void 0 !== gU && gU) : null, this.base = (0, NU.c)(tU, (0, NU.k)()), this.resolveTarget = UU => FU.aimPoint(UU)
      }
      update(UU, uU, FU) {
        this.elapsedMs += UU;
        const tU = KU(this.settings, this.fo);
        this.sampler ? this.sampler.sample(this.elapsedMs, this.resolveTarget, tU, this.base) : this.base.fov = tU, (0, NU.g)(this.base.position, FU.position), FU.fov = this.base.fov, uU.apply(this.base, FU)
      }
      continueFrom(UU) {
        UU instanceof RU && (0, tU.v)(UU.settings.keyframes, this.settings.keyframes) && (this.elapsedMs = UU.elapsedMs, (0, NU.c)(UU.base, this.base))
      }
      reset(UU) {
        kU(this.base, UU), Number.isFinite(this.elapsedMs) || (this.elapsedMs = 0)
      }
    }

    function fU(UU, uU) {
      return (0, tU.w)(UU, uU)
    }
    class lU {
      constructor(UU, uU, FU) {
        var tU;
        this.settings = UU, this.fo = uU, this.pose = void 0, this.lastGoodPose = void 0, this.look = void 0, this.targets = void 0, this.mode = void 0, this.warnedNonFinite = !1;
        const aU = null !== FU && FU.settings.mode === UU.mode,
          gU = aU ? FU.pose : uU.getDefaultPose();
        this.pose = (0, NU.c)(gU, (0, NU.k)()), this.lastGoodPose = (0, NU.c)(aU ? FU.lastGoodPose : gU, (0, NU.k)()), this.look = new eU(UU.playerLook), this.targets = null !== (tU = null === FU || void 0 === FU ? void 0 : FU.targets) && void 0 !== tU ? tU : new ZU(uU);
        const pU = (0, NU.c)(gU, (0, NU.k)());
        aU && FU.look.unapply(pU, pU), this.mode = function(UU, uU, FU, tU) {
          switch (UU.mode) {
            case "fixed":
              return new MU(UU, uU, FU, tU);
            case "follow":
              return new XU(UU, uU, FU, tU);
            case "path":
              return new RU(UU, uU, FU, tU);
            case "frame":
              return new LU(UU, uU, FU, tU)
          }
        }(UU, uU, this.targets, pU), aU && (this.look.continueFrom(FU.look), this.mode.continueFrom(FU.mode))
      }
      update(UU, uU) {
        return this.look.update(UU, uU), this.mode.update(UU, this.look, this.pose), (0, NU.o)(this.pose) ? (0, NU.c)(this.pose, this.lastGoodPose) : (this.warnedNonFinite || (console.warn("Scripted camera produced a non-finite pose; holding the last good one"), this.warnedNonFinite = !0), (0, NU.c)(this.lastGoodPose, this.pose), this.mode.reset((0, NU.o)(this.lastGoodPose) ? this.lastGoodPose : this.fo.getDefaultPose())), this.pose
      }
    }

    function OU(UU) {
      return [0, 0, UU[2], UU[3]]
    }
    class TU {
      constructor(UU) {
        this.fo = UU, this.settings = {
          mode: "default"
        }, this.pending = null, this.fade = new nU, this.shot = null, this.blend = null, this.mixed = (0, NU.k)(), this.output = (0, NU.k)(), this.hasOutput = !1, this.loadingPositions = [], this.loadingSlots = Array.from({
          length: 3
        }, (() => [0, 0, 0]))
      }
      setSettings(UU) {
        const uU = (0, dU.b)(UU);
        if ((0, tU.v)(uU, this.pending ? this.pending.settings : this.settings)) return;
        const FU = fU(this.settings, uU);
        if (void 0 !== uU.transition && !FU) return this.pending = {
          settings: uU,
          shot: "default" === uU.mode ? null : new lU(uU, this.fo, null)
        }, void this.fade.fadeOut(uU.transition);
        const aU = null !== this.pending;
        this.pending = null, !aU && FU || this.fade.fadeIn(tU.n.minTransitionFadeMs), this.show(uU, !1)
      }
      show(UU, uU) {
        var FU, aU;
        if ((0, tU.v)(UU, this.settings)) return;
        const pU = !uU && fU(this.settings, UU);
        this.settings = UU;
        const nU = null !== this.blend && this.blend.elapsedMs > 0,
          dU = (0, NU.c)(this.hasOutput ? this.output : this.fo.getDefaultPose(), (0, NU.k)());
        if (this.shot = "default" === UU.mode ? null : new lU(UU, this.fo, uU ? null : this.shot), pU) return;
        const AU = uU || !this.shot && !this.hasOutput ? 0 : null !== (FU = UU.blendInMs) && void 0 !== FU ? FU : 0;
        if (AU <= 0) return void(this.blend = null);
        const oU = (0, gU.p)(null !== (aU = UU.blendEasing) && void 0 !== aU ? aU : "easeInOut");
        this.blend = {
          from: dU,
          fromScripted: this.hasOutput,
          headingDelta: NaN,
          elapsedMs: 0,
          durationMs: AU,
          easing: nU ? OU(oU) : oU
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
      update(UU, uU) {
        const FU = Number.isFinite(UU) && UU > 0 ? UU : 0;
        if (this.fade.advance(FU) && null !== this.pending) {
          const {
            settings: UU
          } = this.pending;
          this.pending = null, this.show(UU, !0)
        }
        this.loadingPositions.length = 0;
        const tU = this.pending;
        if (null !== tU && void 0 !== tU && tU.shot) {
          const UU = "path" === tU.settings.mode ? 0 : FU;
          this.noteLoadingPosition(tU.shot.update(UU, NU.b).position)
        }
        if (!this.isActive()) return this.hasOutput = !1, null;
        const pU = this.shot ? this.shot.update(FU, uU) : this.fo.getDefaultPose();
        this.shot && this.noteLoadingPosition(pU.position);
        const nU = this.blend;
        if (!nU) return this.writeOutput(pU);
        nU.elapsedMs += FU;
        const dU = Math.min(1, nU.elapsedMs / nU.durationMs);
        if (nU.headingDelta = Number.isFinite(nU.headingDelta) ? (0, aU.x)(nU.headingDelta, pU.heading - nU.from.heading) : (0, aU.u)(nU.from.heading, pU.heading), (0, NU.w)(nU.from, pU, nU.headingDelta, (0, gU.l)(dU, nU.easing), this.mixed), dU >= 1) {
          if (this.blend = null, !this.shot) return this.hasOutput = !1, null
        } else nU.fromScripted && this.noteLoadingPosition(nU.from.position);
        return this.writeOutput(this.mixed)
      }
      noteLoadingPosition(UU) {
        if (UU.every(Number.isFinite)) {
          const uU = this.loadingPositions;
          uU.push((0, NU.g)(UU, this.loadingSlots[uU.length]))
        }
      }
      writeOutput(UU) {
        const uU = this.output;
        (0, NU.o)(UU) ? (0, NU.c)(UU, uU) : this.hasOutput || (0, NU.c)(this.fo.getDefaultPose(), uU), uU.pitch = (0, aU.j)(uU.pitch);
        const FU = this.fo.getDefaultFov(),
          gU = Number.isFinite(FU) && FU > 0 && FU < 180,
          pU = gU ? Math.min(tU.n.minFov, FU) : tU.n.minFov,
          nU = gU ? Math.max(tU.n.maxFov, FU) : tU.n.maxFov;
        return uU.fov = Number.isFinite(uU.fov) ? Math.min(nU, Math.max(pU, uU.fov)) : nU, this.hasOutput = !0, uU
      }
    }
  },
  42554: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => aU,
      c: () => nU,
      g: () => pU,
      k: () => gU,
      o: () => dU,
      s: () => NU,
      w: () => AU
    });
    var tU = FU(40027);
    const aU = {
      uH: 0,
      nH: 0
    };

    function gU() {
      return {
        position: [0, 0, 0],
        heading: 0,
        pitch: 0,
        fov: 0
      }
    }

    function pU(UU, uU) {
      return uU[0] = UU[0], uU[1] = UU[1], uU[2] = UU[2], uU
    }

    function nU(UU, uU) {
      return pU(UU.position, uU.position), uU.heading = UU.heading, uU.pitch = UU.pitch, uU.fov = UU.fov, uU
    }

    function NU(UU, uU) {
      return Array.isArray(UU) && UU.length === uU && UU.every(Number.isFinite)
    }

    function dU(UU) {
      return NU(UU.position, 3) && Number.isFinite(UU.heading) && Number.isFinite(UU.pitch) && Number.isFinite(UU.fov)
    }

    function AU(UU, uU, FU, aU, gU) {
      for (let tU = 0; tU < 3; tU++) gU.position[tU] = UU.position[tU] + (uU.position[tU] - UU.position[tU]) * aU;
      return gU.heading = (0, tU.t)(UU.heading + FU * aU), gU.pitch = UU.pitch + (uU.pitch - UU.pitch) * aU, gU.fov = UU.fov + (uU.fov - UU.fov) * aU, gU
    }
  },
  42579: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => PU,
      e: () => KU
    });
    var tU = FU(42574),
      aU = FU(42554);
    const gU = tU.f,
      pU = tU.o,
      nU = tU.j;

    function NU(UU, uU, FU, tU) {
      return Number.isFinite(UU) ? Math.min(FU, Math.max(uU, UU)) : tU
    }

    function dU(UU, uU, FU) {
      return void 0 !== UU && Number.isFinite(UU) ? Math.min(FU, Math.max(uU, UU)) : void 0
    }

    function AU(UU) {
      const uU = tU.n.maxCoordinate;
      return [Math.min(uU, Math.max(-uU, UU[0])), Math.min(uU, Math.max(-uU, UU[1])), Math.min(uU, Math.max(-uU, UU[2]))]
    }

    function oU(UU) {
      return "string" === typeof UU ? UU : (0, aU.s)(UU, 3) ? AU(UU) : void 0
    }
    const WU = new RegExp(tU.s);

    function KU(UU) {
      return "string" === typeof UU && WU.test(UU)
    }

    function xU(UU) {
      const uU = [];
      if (!Array.isArray(UU)) return uU;
      for (const FU of UU.slice(0, tU.n.maxFrameTargets)) {
        const UU = oU(FU);
        void 0 === UU || "string" === typeof UU && !KU(UU) || uU.push(UU)
      }
      return uU
    }

    function LU(UU) {
      if (!(0, aU.s)(UU, 3)) return;
      const uU = Math.max(Math.abs(UU[0]), Math.abs(UU[1]), Math.abs(UU[2])),
        FU = Math.hypot(UU[0] / uU, UU[1] / uU, UU[2] / uU);
      return 0 === uU || uU * FU < tU.n.minDirectionLength ? void 0 : [UU[0] / uU / FU, UU[1] / uU / FU, UU[2] / uU / FU]
    }

    function eU(UU) {
      if (void 0 !== UU) return "string" === typeof UU ? gU.includes(UU) ? UU : void 0 : (0, aU.s)(UU, 4) ? [NU(UU[0], 0, 1, 0), NU(UU[1], tU.n.minEasingY, tU.n.maxEasingY, 0), NU(UU[2], 0, 1, 1), NU(UU[3], tU.n.minEasingY, tU.n.maxEasingY, 1)] : "linear"
    }

    function bU(UU) {
      if (UU) return {
        maxYaw: NU(UU.maxYaw, 0, tU.n.maxPlayerLook, 0),
        maxPitch: NU(UU.maxPitch, 0, tU.n.maxPlayerLook, 0),
        returnMs: dU(UU.returnMs, 0, tU.n.maxReturnMs)
      }
    }
    const qU = new RegExp(tU.c);

    function CU(UU) {
      var uU;
      if ("object" !== typeof UU || null === UU) return;
      const FU = tU.n.maxTransitionMs,
        aU = tU.n.minTransitionFadeMs;
      return {
        colour: "string" === typeof UU.colour && qU.test(UU.colour) ? UU.colour : tU.d,
        outMs: NU(UU.outMs, aU, FU, aU),
        holdMs: NU(null !== (uU = UU.holdMs) && void 0 !== uU ? uU : 0, 0, FU, 0),
        inMs: NU(UU.inMs, aU, FU, aU)
      }
    }

    function vU(UU) {
      return !0 === UU || void 0
    }

    function iU(UU) {
      if ("object" !== typeof UU || null === UU) return !1;
      const uU = UU.lookAt;
      return Number.isFinite(UU.timeMs) && (0, aU.s)(UU.position, 3) && (void 0 === uU || "string" === typeof uU || (0, aU.s)(uU, 3))
    }

    function sU(UU) {
      return {
        ...UU,
        timeMs: NU(UU.timeMs, 0, tU.n.maxPathMs, 0),
        position: AU(UU.position),
        lookAt: oU(UU.lookAt),
        lookDirection: LU(UU.lookDirection),
        fov: dU(UU.fov, tU.n.minFov, tU.n.maxFov),
        easing: eU(UU.easing)
      }
    }

    function GU(UU) {
      const uU = [];
      if (!Array.isArray(UU)) return uU;
      for (const FU of UU.slice(0, tU.n.maxKeyframes)) {
        if (!iU(FU)) continue;
        const UU = sU(FU);
        (0 === uU.length || UU.timeMs > uU[uU.length - 1].timeMs) && uU.push(UU)
      }
      return uU
    }

    function PU(UU) {
      if ("object" !== typeof UU || null === UU) return {
        mode: "default"
      };
      const uU = {
          blendInMs: dU(UU.blendInMs, 0, tU.n.maxBlendInMs),
          blendEasing: eU(UU.blendEasing),
          transition: CU(UU.transition),
          letterbox: vU(UU.letterbox),
          hideHud: vU(UU.hideHud)
        },
        FU = {
          mode: "default",
          ...uU
        };
      if ("default" === UU.mode || "fixed" === UU.mode && !(0, aU.s)(UU.position, 3)) return FU;
      const gU = {
        ...uU,
        fov: dU(UU.fov, tU.n.minFov, tU.n.maxFov),
        playerFacing: (WU = UU.playerFacing, pU.includes(WU) ? WU : void 0),
        playerLook: bU(UU.playerLook)
      };
      var WU, KU, qU;
      switch (UU.mode) {
        case "fixed":
          return {
            ...UU, ...gU, position: AU(UU.position), lookAt: oU(UU.lookAt), lookDirection: LU(UU.lookDirection)
          };
        case "follow":
          return {
            ...UU, ...gU, target: "string" === typeof UU.target ? UU.target : void 0, anchor: (qU = UU.anchor, nU.includes(qU) ? qU : void 0), lookAt: oU(UU.lookAt), offset: (KU = UU.offset, Array.isArray(KU) ? [NU(KU[0], -tU.n.maxOffset, tU.n.maxOffset, 0), NU(KU[1], -tU.n.maxOffset, tU.n.maxOffset, 0), NU(KU[2], -tU.n.maxOffset, tU.n.maxOffset, 0)] : [0, 0, 0]), lookDirection: LU(UU.lookDirection), smoothMs: dU(UU.smoothMs, 0, tU.n.maxSmoothMs)
          };
        case "path":
          return {
            ...UU, ...gU, keyframes: GU(UU.keyframes)
          };
        case "frame":
          return {
            ...UU, ...gU, targets: xU(UU.targets), viewHeading: dU(UU.viewHeading, -tU.n.maxFrameHeading, tU.n.maxFrameHeading), viewElevation: dU(UU.viewElevation, 0, tU.n.maxFrameElevation), padding: dU(UU.padding, 0, tU.n.maxFrameDistance), closestDistance: dU(UU.closestDistance, 0, tU.n.maxFrameDistance), furthestDistance: dU(UU.furthestDistance, 0, tU.n.maxFrameDistance), smoothMs: dU(UU.smoothMs, 0, tU.n.maxSmoothMs)
          };
        default:
          return FU
      }
    }
  },
  42604: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => tU
    });
    const tU = {
      message: [{
        translationKey: "general:bunnyHoppingDisabled"
      }],
      timeoutLength: 2e3,
      type: "Error"
    }
  },
  42493: (UU, uU, FU) => {
    function tU(UU, uU) {
      return uU.set(UU), uU
    }
    FU.d(uU, {
      c: () => tU
    })
  },
  42489: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => pU
    });
    var tU = FU(3946),
      aU = FU.n(tU);
    const gU = [1, 1, 1];

    function pU(UU) {
      if (!UU) return [...gU];
      try {
        const [uU, FU, tU] = aU()(UU).rgb().array();
        return [uU / 255, FU / 255, tU / 255]
      } catch (uU) {
        return console.warn(`Invalid groundArrowPath colour "${UU}":`, uU), [...gU]
      }
    }
  },
  42595: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => nU,
      h: () => dU,
      i: () => NU
    });
    var tU = FU(326),
      aU = FU(4742);
    const gU = /\/textures\/skyBoxes\/(space_blue|space_lightblue|space_red_2|space_white)\/(_[np][xyz]\.jpg)$/,
      pU = 512;

    function nU(UU) {
      var uU;
      const FU = Math.min(screen.width, screen.height) * (null !== (uU = (0, tU.d)()) && void 0 !== uU ? uU : (0, aU.r)());
      return Math.max(window.innerHeight * (0, aU.r)(), FU) / (0, aU.s)(UU)
    }

    function NU(UU, uU, FU) {
      return uU / (2 * Math.tan(FU / 2)) > pU ? UU : dU(UU)
    }

    function dU(UU) {
      return UU.map((UU => UU.replace(gU, "/textures/skyBoxes/$1/1024/$2")))
    }
  },
  42338: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => pU,
      f: () => nU,
      g: () => NU
    });
    const tU = "waterEnter",
      aU = "waterDive",
      gU = "waterSwim",
      pU = "waterUnder",
      nU = [tU, aU, gU, pU];
    class NU {
      constructor(UU) {
        this.host = UU, this.primed = !1, this.bodyIn = !1, this.eyeIn = !1, this.outSinceMs = -1 / 0, this.lastSplashMs = -1 / 0, this.swum = 0, this.eyeOutSinceMs = -1 / 0, this.eyeInSinceMs = 1 / 0, this.looping = !1, this.loopQuietSinceMs = 1 / 0, this.prevHspeed = 0
      }
      Bo(UU) {
        const uU = UU.eligible && UU.bodyInWater,
          FU = UU.eligible && UU.eyeInWater;
        this.primed || (this.primed = !0, this.bodyIn = uU, this.outSinceMs = uU ? 1 / 0 : -1 / 0), uU !== this.bodyIn && (this.bodyIn = uU, uU ? this.enter(UU) : this.outSinceMs = UU.nowMs), uU && !UU.onGround && UU.hspeed >= 1 && UU.Zp > 0 && (this.swum += UU.Zp, this.swum >= 3 && (this.swum = 0, this.host.play(gU, .1, .9 + .2 * this.host.random()))), this.eye(FU, uU, UU.nowMs), this.prevHspeed = Number.isFinite(UU.hspeed) ? UU.hspeed : 0
      }
      reset() {
        this.looping && (this.host.stopLoop(), this.looping = !1), this.eyeIn = !1, this.host.muffle(!1), this.primed = !1, this.bodyIn = !1, this.swum = 0, this.loopQuietSinceMs = 1 / 0, this.eyeOutSinceMs = -1 / 0, this.eyeInSinceMs = 1 / 0, this.prevHspeed = 0
      }
      enter(UU) {
        const uU = UU.nowMs - this.outSinceMs;
        if (this.outSinceMs = 1 / 0, uU >= 1e3 && (this.swum = 0), UU.jumped || uU < 1e3 || UU.nowMs - this.lastSplashMs < 1e3) return;
        const FU = Math.min(.5 * Math.max(UU.hspeed, this.prevHspeed), 14),
          gU = Math.max(-Math.min(UU.pT, UU.prevVy), FU);
        if (!(gU >= 2)) return;
        this.lastSplashMs = UU.nowMs;
        const pU = this.host.random();
        gU >= 15 ? this.host.play(aU, .35 + .25 * Math.min(1, (gU - 15) / 9), .92 + .08 * pU) : this.host.play(tU, .1 + (gU - 2) / 13 * .3, .95 + .15 * pU)
      }
      eye(UU, uU, FU) {
        if (UU) {
          if (this.eyeOutSinceMs = -1 / 0, !this.eyeIn) {
            if (this.eyeInSinceMs === 1 / 0 && (this.eyeInSinceMs = FU), !(FU - this.eyeInSinceMs >= 200)) return;
            this.eyeIn = !0, this.host.muffle(!0), this.looping || (this.host.startLoop(pU), this.looping = !0), this.host.fadeLoop(.35, 300), this.loopQuietSinceMs = 1 / 0
          }
        } else {
          if (this.eyeInSinceMs = 1 / 0, this.eyeIn) return this.eyeOutSinceMs === -1 / 0 && (this.eyeOutSinceMs = FU), void(FU - this.eyeOutSinceMs >= (uU ? 1e3 : 150) && (this.eyeIn = !1, this.host.muffle(!1), this.host.fadeLoop(0, 250), this.loopQuietSinceMs = FU));
          this.looping && FU - this.loopQuietSinceMs >= 3e3 && (this.host.stopLoop(), this.looping = !1, this.loopQuietSinceMs = 1 / 0)
        }
      }
    }
  },
  42473: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => aU
    });
    var tU = FU(221);

    function aU(UU, uU, FU, aU, gU, pU, nU, NU, dU, AU, oU) {
      const WU = tU.e.Eo,
        KU = gU - FU;
      let xU = KU * (pU - aU);
      AU.fill(0, 0, xU);
      for (let tU = Math.floor((NU - 1) / WU);
        (tU + 1) * WU > nU; tU--) {
        const LU = tU * WU;
        for (let eU = Math.floor(FU / WU); eU * WU < gU; eU++) {
          const bU = eU * WU,
            qU = Math.max(FU - bU, 0),
            CU = Math.min(gU - bU, WU);
          for (let gU = Math.floor(aU / WU); gU * WU < pU; gU++) {
            const vU = UU(eU, tU, gU);
            if (!vU) continue;
            const iU = gU * WU,
              sU = Math.max(aU - iU, 0),
              GU = Math.min(pU - iU, WU),
              PU = vU.gx,
              hU = vU.NK,
              EU = hU.data;
            for (let UU = Math.min(NU - 1 - LU, WU - 1); UU >= Math.max(nU - LU, 0); UU--) {
              const tU = PU[UU],
                gU = tU === uU;
              if (gU || 0 !== dU[tU]) {
                for (let uU = qU; uU < CU; uU++)
                  for (let pU = sU; pU < GU; pU++) {
                    const nU = (iU + pU - aU) * KU + bU + uU - FU;
                    if (0 !== AU[nU]) continue;
                    const NU = gU ? EU[hU.index(uU, UU, pU)] : tU;
                    0 !== dU[NU] && (AU[nU] = NU, oU[nU] = LU + UU, xU--)
                  }
                if (0 === xU) return
              }
            }
          }
        }
      }
    }
  },
  36477: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => gU,
      e: () => nU,
      g: () => pU,
      h: () => aU,
      i: () => tU
    });
    const tU = {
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
      aU = "/textures/dayNight/sun.png",
      gU = "/textures/dayNight/moon.png",
      pU = "/textures/dayNight/stars",
      nU = ["_px.png", "_py.png", "_pz.png", "_nx.png", "_ny.png", "_nz.png"]
  },
  41801: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => NU,
      h: () => gU,
      j: () => nU,
      m: () => pU,
      q: () => dU
    });
    const tU = 64,
      aU = 8e3,
      gU = 20,
      pU = 10,
      nU = 5e3,
      NU = nU + 3e3;

    function dU(UU, uU) {
      const FU = JSON.stringify(uU);
      return 0 === UU.length || UU.length > tU || FU.length > aU ? (console.error(`Not sending game message ${JSON.stringify(UU.slice(0,tU))}: its type must be 1-${tU} characters and its data's JSON at most ${aU} (${FU.length})`), null) : {
        kd: UU,
        Bd: FU
      }
    }
  },
  42625: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => gU,
      d: () => nU
    });
    var tU = FU(384),
      aU = FU(5978);
    const gU = new Set(aU.i),
      pU = new Map;

    function nU(UU, uU) {
      let FU = pU.get(uU);
      void 0 === FU && (FU = new Map, pU.set(uU, FU));
      let aU = FU.get(UU);
      return void 0 === aU && (aU = `${UU}${(0,tU.z)(uU)}`, FU.set(UU, aU)), aU
    }
  },
  42574: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => oU,
      d: () => WU,
      f: () => tU,
      j: () => aU,
      n: () => dU,
      o: () => gU,
      s: () => AU,
      v: () => NU,
      w: () => nU
    });
    const tU = ["linear", "easeIn", "easeOut", "easeInOut"],
      aU = ["feet", "eye"],
      gU = ["movement", "camera", "cursor"],
      pU = ["targets", "playerFacing", "blendInMs", "blendEasing", "transition", "letterbox", "hideHud"];

    function nU(UU, uU) {
      return NU(UU, uU, pU)
    }

    function NU(UU, uU) {
      let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      if (UU === uU || Number.isNaN(UU) && Number.isNaN(uU)) return !0;
      if ("object" !== typeof UU || "object" !== typeof uU || null === UU || null === uU || Array.isArray(UU) !== Array.isArray(uU)) return !1;
      const tU = UU,
        aU = uU;
      for (const gU of new Set([...Object.keys(tU), ...Object.keys(aU)]))
        if (!FU.includes(gU) && !NU(tU[gU], aU[gU])) return !1;
      return !0
    }
    const dU = {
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
      AU = "^-[1-9][0-9]*$",
      oU = "^#[0-9a-fA-F]{6}$",
      WU = "#000000"
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);