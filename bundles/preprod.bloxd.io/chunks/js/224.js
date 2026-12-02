export const id = 224;
export const ids = [224];
export const modules = {
  42072: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => IV,
      d: () => pV
    });
    var tV = PV(41418);
    const pV = {
        now: () => performance.now(),
        after: (VV, XV) => {
          const PV = setTimeout(XV, VV);
          return () => {
            clearTimeout(PV)
          }
        }
      },
      fV = tV.c / tV.g * 1e3 + 200;
    class IV {
      constructor(VV, XV, PV) {
        this.send = VV, this.isSuspended = XV, this.clock = PV, this.sentAt = [], this.Zg = [], this.cancelFlush = null
      }
      push(VV, XV) {
        const PV = (0, tV.k)(VV, XV);
        null !== PV && (0 !== this.Zg.length || this.isSuspended() || !this.canSend() ? this.Zg.length >= 100 ? console.warn(`Dropping game message ${JSON.stringify(VV)}: 100 are already waiting to be sent`) : (this.Zg.push({
          message: PV,
          heldAt: this.clock.now()
        }), this.scheduleFlush()) : this.sendNow(PV))
      }
      clear() {
        this.Zg.length = 0, null !== this.cancelFlush && (this.cancelFlush(), this.cancelFlush = null)
      }
      canSend() {
        return this.sentAt.length < tV.c || this.clock.now() - this.sentAt[0] >= fV
      }
      sendNow(VV) {
        this.sentAt.push(this.clock.now()), this.sentAt.length > tV.c && this.sentAt.shift(), this.send(VV)
      }
      dropIfExpired() {
        if (0 === this.Zg.length || this.clock.now() - this.Zg[0].heldAt <= tV.f) return;
        const VV = this.Zg.map((VV => {
          let {
            message: XV
          } = VV;
          return XV.QI
        }));
        this.Zg.length = 0, console.warn(`Dropping ${VV.length} game messages, the oldest held over ${tV.f} ms: ${JSON.stringify(VV)}`)
      }
      scheduleFlush() {
        if (null !== this.cancelFlush) return;
        const VV = this.isSuspended() ? 250 : this.sentAt[0] + fV - this.clock.now();
        this.cancelFlush = this.clock.after(VV, (() => {
          for (this.cancelFlush = null, this.dropIfExpired(); this.Zg.length > 0 && !this.isSuspended() && this.canSend();) {
            const VV = this.Zg[0];
            this.Zg.shift(), this.sendNow(VV.message)
          }
          this.Zg.length > 0 && this.scheduleFlush()
        }))
      }
    }
  },
  41651: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => fV,
      f: () => pV
    });
    const tV = new Map;

    function pV(VV, XV) {
      tV.set(VV, XV)
    }

    function fV(VV) {
      return VV ? tV.get(VV) : void 0
    }
  },
  42737: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => pV
    });
    var tV = PV(41108);

    function pV(VV, XV, PV) {
      var pV, fV, IV, SV, gV, jV, ZV;
      const cV = (0, tV.d)(VV, XV, PV[0], PV[1], PV[2]),
        bV = cV ? null !== (pV = cV.textCell) && void 0 !== pV ? pV : cV.rect.anchor : PV,
        kV = XV(bV[0], bV[1], bV[2]);
      return {
        pos: [PV[0], PV[1], PV[2]],
        noticeboardSpan: cV && {
          width: cV.rect.width,
          height: cV.rect.height
        },
        text: null !== (fV = null === kV || void 0 === kV || null === (IV = kV.persisted) || void 0 === IV || null === (SV = IV.shared) || void 0 === SV ? void 0 : SV.text) && void 0 !== fV ? fV : "",
        textSize: null !== (gV = null === kV || void 0 === kV || null === (jV = kV.persisted) || void 0 === jV || null === (ZV = jV.shared) || void 0 === ZV ? void 0 : ZV.textSize) && void 0 !== gV ? gV : null
      }
    }
  },
  41454: (VV, XV, PV) => {
    function tV(VV) {
      switch (VV.kind) {
        case void 0:
        case "flatEmissive":
          return !1;
        case "chevronPath":
        case "furnaceFire":
          return !0
      }
    }
    PV.d(XV, {
      e: () => pV,
      i: () => fV,
      m: () => tV
    });
    const pV = 4,
      fV = 3
  },
  42133: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => pV,
      d: () => fV
    });
    var tV = PV(411);
    const pV = new Set(["bedwars", "bridgeBattle", "buildAFactory2", "classic", "clutch", "containmentBreach", "cooking", "defusal", "frontline", "goalRush", "greenville", "hideseek", "luckyBedwars", "murderMystery", "ninetyNineNights", "oneBlock", "plots", "pvpCiv", "secretSanta", "shooting", "skyIslands", "skyblock", "snowballForts", "tsunami"]);
    class fV {
      constructor(VV) {
        this.importGame = VV, this.loads = new Map, this.loaded = new Map
      }
      load(VV) {
        const XV = (0, tV.bc)(VV);
        if (!pV.has(XV)) return Promise.resolve(void 0);
        let PV = this.loads.get(XV);
        return PV || (PV = this.importGame(XV).then((VV => {
          const PV = VV.default;
          if ("function" !== typeof PV) throw new Error(`${XV}'s client code has no default-exported factory`);
          return this.loaded.set(XV, PV), PV
        })).catch((VV => {
          throw this.loads.delete(XV), VV
        })), this.loads.set(XV, PV)), PV
      }
      loadedFactory(VV) {
        const XV = (0, tV.bc)(VV);
        if (!pV.has(XV)) return;
        const PV = this.loaded.get(XV);
        if (!PV) throw new Error(`${XV}'s client code started before it loaded`);
        return PV
      }
    }
  },
  42128: (VV, XV, PV) => {
    function tV(VV, XV) {
      return Object.values({
        ...VV,
        ...XV
      }).filter((VV => null !== VV))
    }
    PV.d(XV, {
      d: () => tV
    })
  },
  42741: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => IV
    });
    var tV = PV(11134),
      pV = PV(36454),
      fV = PV(5095);

    function IV(VV) {
      if (VV === tV.c) return 0;
      const XV = (0, fV.d)(VV);
      if (void 0 !== XV && XV <= pV.MAX_BLOCK_ID) return XV;
      const PV = (0, fV.d)(VV.split("|")[0]);
      if (void 0 !== PV && PV <= pV.MAX_BLOCK_ID && (0, pV.rootMetaDescOf)(PV) === VV) return PV;
      throw new Error(`Invalid block name. You sent ${VV}. The only valid block names are 'Air' and those contained within the blockMetadata.ts file`)
    }
  },
  42175: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => pV
    });
    var tV = PV(24);
    class pV {
      constructor(VV) {
        this.screen = VV, this.hidesHud = !1
      }
      show(VV, XV) {
        this.screen.setFade(VV.colour, VV.alpha), this.screen.setLetterbox(!0 === XV.letterbox, VV.alpha < 1), this.setHudHidden(!0 === XV.hideHud)
      }
      clear() {
        this.screen.clear(), this.setHudHidden(!1)
      }
      setHudHidden(VV) {
        this.hidesHud !== VV && (this.hidesHud = VV, tV.b.set({
          isUiHiddenByCamera: VV
        }))
      }
    }
  },
  42172: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => fV,
      f: () => pV
    });
    var tV = PV(39586);

    function pV(VV) {
      var XV;
      const PV = "default" === VV.mode ? "movement" : null !== (XV = VV.playerFacing) && void 0 !== XV ? XV : "movement";
      return "cursor" === PV ? {
        facing: PV,
        mouseTurns: null
      } : {
        facing: PV,
        mouseTurns: "default" !== VV.mode && void 0 !== VV.playerLook ? "look" : "view"
      }
    }

    function fV(VV, XV, PV, pV, fV, IV) {
      return IV.iG = 0, IV.vG = 0, IV.pointedAt = void 0, void 0 !== pV ? fV ? (IV.pointedAt = pV, VV) : (0, tV.B)(pV.heading) : fV ? (IV.iG = XV, IV.vG = PV, VV) : (0, tV.B)(VV + XV)
    }
  },
  42156: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => RV
    });
    var tV = PV(42163),
      pV = PV(39586),
      fV = PV(39871);

    function IV(VV, XV, PV, tV) {
      if (!(tV > 0)) return XV;
      const pV = XV > VV ? Math.min(XV, VV + PV / tV) : Math.max(XV, VV - PV / tV);
      return Math.abs(XV - pV) < 1e-9 ? XV : pV
    }
    class SV {
      constructor() {
        this.phase = null, this.outMs = 0, this.holdMs = 0, this.inMs = 0, this.hG = 0, this.sinceTurnMs = 1 / 0, this.clearMs = 1 / 0, this.waiting = null, this.screen = {
          colour: tV.e,
          alpha: 0
        }
      }
      getScreen() {
        return this.screen
      }
      fadeOut(VV) {
        !this.isGoingOut() && this.sinceTurnMs < tV.j.minFadeTurnMs ? this.waiting = {
          turn: "out",
          transition: VV
        } : (this.waiting = null, this.startOut(VV))
      }
      fadeIn(VV) {
        this.isGoingOut() ? this.sinceTurnMs < tV.j.minFadeTurnMs ? this.waiting = {
          turn: "in",
          minMs: VV
        } : (this.waiting = null, this.startIn(VV)) : this.waiting = null
      }
      advance(VV) {
        const XV = this.waiting;
        if (null === XV) return this.step(VV);
        const PV = tV.j.minFadeTurnMs - this.sinceTurnMs;
        if (PV > VV) return this.step(VV);
        const pV = this.step(PV);
        return this.waiting = null, "out" === XV.turn ? this.startOut(XV.transition) : this.startIn(XV.minMs), this.step(VV - PV) || pV
      }
      isGoingOut() {
        return "out" === this.phase || "hold" === this.phase
      }
      startOut(VV) {
        ("in" === this.phase || null === this.phase && this.clearMs < tV.j.minFadeTurnMs) && (this.sinceTurnMs = 0), this.phase = "out", 0 === this.screen.alpha && (this.screen.colour = VV.colour), this.outMs = VV.outMs, this.holdMs = VV.holdMs, this.inMs = VV.inMs
      }
      startIn(VV) {
        this.isGoingOut() && (this.sinceTurnMs = 0), this.phase = "in", this.inMs = Math.max(VV, this.inMs)
      }
      step(VV) {
        const XV = this.screen;
        this.sinceTurnMs += VV, null === this.phase && (this.clearMs += VV);
        let PV = !1,
          pV = VV;
        if ("out" === this.phase) {
          const tV = (1 - XV.alpha) * this.outMs;
          if (XV.alpha = IV(XV.alpha, 1, VV, this.outMs), XV.alpha < 1) return !1;
          this.phase = "hold", this.hG = 0, pV = Math.max(0, VV - tV), PV = !0
        }
        let fV = VV;
        if ("hold" === this.phase) {
          this.hG += pV;
          const VV = Math.min(this.hG - this.holdMs, this.sinceTurnMs - tV.j.minFadeTurnMs);
          if (VV < 0 || PV) return PV;
          this.phase = "in", this.sinceTurnMs = VV, fV = VV
        }
        return "in" === this.phase && (XV.alpha = IV(XV.alpha, 0, fV, this.inMs), XV.alpha <= 0 && (this.phase = null, this.clearMs = 0)), PV
      }
    }
    var gV = PV(42143),
      jV = PV(42167),
      ZV = PV(2263),
      cV = PV(39491);

    function bV(VV, XV) {
      for (let PV = 0; PV < XV.length; PV++) XV[PV] = VV[PV]
    }

    function kV(VV, XV) {
      var PV;
      return null !== (PV = VV.fov) && void 0 !== PV ? PV : XV.getDefaultFov()
    }

    function LV(VV, XV, PV, tV, pV) {
      const fV = 2 / tV,
        IV = Math.exp(-fV * pV);
      for (let SV = 0; SV < VV.length; SV++) {
        const tV = VV[SV] - PV[SV],
          gV = (XV[SV] + fV * tV) * pV;
        VV[SV] = PV[SV] + (tV + gV) * IV, XV[SV] = (XV[SV] - fV * gV) * IV
      }
    }
    class TV {
      constructor(VV, XV, PV, tV) {
        var fV, IV, SV, gV, jV;
        this.settings = VV, this.uc = XV, this.targets = PV, this.base = void 0, this.closestDistance = void 0, this.furthestDistance = void 0, this.goal = void 0, this.framedTargets = !1, this.smoothed = [0, 0, 0, 0, 0, 0], this.sw = [0, 0, 0, 0, 0, 0], this.started = !1, this.angles = {
          heading: 0,
          pitch: 0
        }, this.points = [], this.forward = [0, 0, 0], this.base = {
          heading: (0, pV.B)((0, ZV.k)(null !== (fV = VV.viewHeading) && void 0 !== fV ? fV : 0)),
          pitch: (0, pV.h)((0, ZV.k)(null !== (IV = VV.viewElevation) && void 0 !== IV ? IV : 45))
        }, this.closestDistance = null !== (SV = VV.closestDistance) && void 0 !== SV ? SV : Math.min(6, null !== (gV = VV.furthestDistance) && void 0 !== gV ? gV : 1 / 0), this.furthestDistance = null !== (jV = VV.furthestDistance) && void 0 !== jV ? jV : Math.max(64, this.closestDistance);
        const cV = (0, pV.d)(this.base.heading, this.base.pitch, this.forward),
          bV = tV.position,
          kV = this.closestDistance;
        this.goal = [bV[0] + cV[0] * kV, bV[1] + cV[1] * kV, bV[2] + cV[2] * kV, kV, this.base.heading, this.base.pitch]
      }
      update(VV, XV, PV) {
        var tV, fV;
        this.placeGoal(null !== (tV = this.settings.fov) && void 0 !== tV ? tV : this.uc.getBaseFov()), this.goal[4] = (0, pV.F)(this.smoothed[4], this.base.heading), this.goal[5] = this.base.pitch;
        const IV = null !== (fV = this.settings.smoothMs) && void 0 !== fV ? fV : 400;
        !this.started || IV < 1 ? (bV(this.goal, this.smoothed), this.sw.fill(0), this.started = !0) : LV(this.smoothed, this.sw, this.goal, IV, VV), this.angles.heading = this.smoothed[4], this.angles.pitch = (0, pV.h)(this.smoothed[5]), XV.apply(this.angles, PV);
        const SV = (0, pV.d)(PV.heading, PV.pitch, this.forward);
        for (let pV = 0; pV < 3; pV++) PV.position[pV] = this.smoothed[pV] - SV[pV] * this.smoothed[3];
        PV.fov = kV(this.settings, this.uc)
      }
      continueFrom(VV) {
        VV instanceof TV && (bV(VV.goal, this.goal), bV(VV.smoothed, this.smoothed), bV(VV.sw, this.sw), this.framedTargets = VV.framedTargets, this.started = VV.started)
      }
      reset() {
        this.sw.fill(0), this.started = !1
      }
      placeGoal(VV) {
        var XV;
        let PV = 0;
        for (const ZV of this.settings.targets) {
          const VV = this.targets.currentAimPoint(ZV);
          VV && (0, gV.h)(VV, this.pointAt(PV++))
        }
        if (PV > 0) this.framedTargets = !0;
        else if (!this.framedTargets) {
          const VV = this.targets.aimPoint(this.uc.localPlayerId);
          VV && (0, gV.h)(VV, this.pointAt(PV++))
        }
        const tV = this.goal;
        if (0 === PV) return void(tV[3] = this.withinDistances(tV[3]));
        for (let gV = 0; gV < 3; gV++) {
          let VV = 1 / 0,
            XV = -1 / 0;
          for (let tV = 0; tV < PV; tV++) VV = Math.min(VV, this.points[tV][gV]), XV = Math.max(XV, this.points[tV][gV]);
          tV[gV] = (VV + XV) / 2
        }
        let pV = 0;
        for (let gV = 0; gV < PV; gV++) {
          const VV = this.points[gV];
          pV = Math.max(pV, Math.hypot(VV[0] - tV[0], VV[1] - tV[1], VV[2] - tV[2]))
        }
        const fV = Math.tan((0, ZV.k)(VV) / 2),
          IV = Math.atan(fV * (!0 === this.settings.letterbox ? cV.c : 1)),
          SV = Math.atan(fV * this.uc.getAspectRatio()),
          jV = (pV + (null !== (XV = this.settings.padding) && void 0 !== XV ? XV : 2)) / Math.sin(Math.min(IV, SV));
        tV[3] = this.withinDistances(jV)
      }
      withinDistances(VV) {
        return Math.min(this.furthestDistance, Math.max(this.closestDistance, VV))
      }
      pointAt(VV) {
        return VV === this.points.length && this.points.push([0, 0, 0]), this.points[VV]
      }
    }
    class wV {
      constructor(VV) {
        this.limits = VV, this.yawOffset = 0, this.pitchOffset = 0, this.gw = 0, this.pointedAt = null
      }
      continueFrom(VV) {
        this.limits && (this.yawOffset = VV.yawOffset, this.pitchOffset = VV.pitchOffset, this.gw = VV.gw)
      }
      update(VV, XV) {
        const PV = this.limits;
        if (!PV) return;
        const tV = Number.isFinite(XV.iG) ? XV.iG : 0,
          pV = Number.isFinite(XV.vG) ? XV.vG : 0;
        if (XV.pointedAt) this.gw = 0, this.pointedAt = {
          heading: XV.pointedAt.heading,
          pitch: XV.pointedAt.pitch
        };
        else if (0 !== tV || 0 !== pV) this.gw = 0, this.yawOffset += tV, this.pitchOffset += pV;
        else {
          const XV = Math.max(0, this.gw + VV - 200) - Math.max(0, this.gw - 200);
          if (this.gw += VV, void 0 !== PV.returnMs && XV > 0) {
            const VV = PV.returnMs > 0 ? Math.exp(-3 * XV / PV.returnMs) : 0;
            this.yawOffset *= VV, this.pitchOffset *= VV
          }
        }
        this.clampOffsets(PV)
      }
      clampOffsets(VV) {
        if (VV.maxYaw >= 180) this.yawOffset = (0, pV.C)(0, this.yawOffset);
        else {
          const XV = (0, ZV.k)(VV.maxYaw);
          this.yawOffset = Math.max(-XV, Math.min(XV, this.yawOffset))
        }
        const XV = (0, ZV.k)(VV.maxPitch);
        this.pitchOffset = Math.max(-XV, Math.min(XV, this.pitchOffset))
      }
      apply(VV, XV) {
        this.pointedAt && this.limits && (this.yawOffset = (0, pV.C)(VV.heading, this.pointedAt.heading), this.pitchOffset = this.pointedAt.pitch - VV.pitch, this.pointedAt = null, this.clampOffsets(this.limits));
        const PV = (0, pV.h)(VV.pitch + this.pitchOffset);
        this.pitchOffset = PV - VV.pitch, XV.heading = (0, pV.B)(VV.heading + this.yawOffset), XV.pitch = PV
      }
      unapply(VV, XV) {
        XV.heading = (0, pV.B)(VV.heading - this.yawOffset), XV.pitch = (0, pV.h)(VV.pitch - this.pitchOffset)
      }
    }
    const nV = 1e-6;

    function eV(VV) {
      return Math.sqrt(VV[0] * VV[0] + VV[1] * VV[1] + VV[2] * VV[2])
    }

    function sV(VV, XV, PV, tV, pV) {
      const fV = pV * pV,
        IV = fV * pV;
      return (2 * IV - 3 * fV + 1) * VV + (IV - 2 * fV + pV) * XV + (-2 * IV + 3 * fV) * PV + (IV - fV) * tV
    }

    function YV(VV, XV, PV, tV, pV) {
      const fV = pV * pV;
      return (6 * fV - 6 * pV) * VV + (3 * fV - 4 * pV + 1) * XV + (-6 * fV + 6 * pV) * PV + (3 * fV - 2 * pV) * tV
    }

    function UV(VV, XV) {
      const PV = XV[0] - VV[0],
        tV = XV[1] - VV[1],
        pV = XV[2] - VV[2];
      return Math.sqrt(PV * PV + tV * tV + pV * pV)
    }

    function CV(VV, XV, PV, tV, pV, fV) {
      for (let IV = 0; IV < 3; IV++) fV[IV] = pV ? VV[IV] * tV : PV[IV] - XV[IV];
      return pV && function(VV, XV) {
        const PV = eV(VV);
        if (PV > XV) {
          const tV = XV / PV;
          VV[0] *= tV, VV[1] *= tV, VV[2] *= tV
        }
      }(fV, 3 * UV(XV, PV)), fV
    }

    function lV(VV, XV, PV, tV) {
      for (let pV = 0; pV < 3; pV++) tV[pV] = 6 * (XV[pV] - VV[pV]) - 2 * PV[pV];
      if (eV(tV) < nV)
        for (let pV = 0; pV < 3; pV++) tV[pV] = XV[pV] - VV[pV];
      return tV
    }

    function EV(VV, XV) {
      return [2 * XV[0] - VV[0], 2 * XV[1] - VV[1], 2 * XV[2] - VV[2]]
    }

    function OV(VV, XV, PV, tV, pV, fV, IV) {
      if (!fV && !IV) return 0;
      const SV = fV ? VV : 2 * XV - PV,
        gV = IV ? PV : 2 * XV - VV,
        jV = fV ? tV : pV,
        ZV = IV ? pV : tV,
        cV = (XV - SV) / jV,
        bV = (gV - XV) / ZV;
      if (cV * bV <= 0) return 0;
      const kV = (gV - SV) / (jV + ZV),
        LV = 3 * Math.min(Math.abs(cV), Math.abs(bV));
      return Math.max(-LV, Math.min(LV, kV))
    }

    function FV(VV, XV, PV, tV, pV, fV, IV) {
      const {
        u: SV,
        segmentMs: gV
      } = VV;
      if (!VV.curved) return PV + (tV - PV) * SV;
      return sV(PV, OV(XV, PV, tV, VV.beforeMs, gV, fV, !0) * gV, tV, OV(PV, tV, pV, gV, VV.afterMs, !0, IV) * gV, SV)
    }

    function KV(VV) {
      return Math.abs(VV.pitch) >= pV.b
    }
    class rV {
      constructor(VV, XV, PV, tV, pV) {
        this.nodes = VV, this.prevNodes = PV, this.nextNodes = tV, this.tangents = void 0, this.derivative = [0, 0, 0], this.beforeAngles = {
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
        }, this.tangents = VV.map(((VV, PV) => this.nodeTangent(XV, pV, PV)))
      }
      sample(VV, XV, PV) {
        const {
          index: tV,
          toIndex: fV,
          segmentMs: IV,
          curved: SV
        } = VV, gV = this.fromAngles, jV = this.toAngles, ZV = this.nodeAngles(tV, PV.position, XV, gV), cV = this.nodeAngles(fV, PV.position, XV, jV);
        if (IV > 0 && "aim" !== ZV && "aim" !== cV && this.liveTangent(VV, gV)) return PV.heading = (0, pV.B)(gV.heading), void(PV.pitch = gV.pitch);
        if ("none" === ZV && "none" === cV) return;
        !SV && IV > 0 && ("tangent" === ZV && this.liveTangent(VV, gV), "tangent" === cV && this.liveTangent(VV, jV)), "none" === ZV ? (0, pV.l)(jV, gV) : "none" === cV && (0, pV.l)(gV, jV);
        const bV = SV && VV.beforeIndex >= 0 && "none" !== this.nodeAngles(VV.beforeIndex, PV.position, XV, this.beforeAngles),
          kV = SV && VV.afterIndex >= 0 && "none" !== this.nodeAngles(VV.afterIndex, PV.position, XV, this.afterAngles),
          LV = (0, pV.F)(gV.heading, jV.heading),
          TV = FV(VV, bV ? (0, pV.F)(gV.heading, this.beforeAngles.heading) : 0, gV.heading, LV, kV ? (0, pV.F)(LV, this.afterAngles.heading) : 0, bV, kV);
        PV.heading = (0, pV.B)(TV), PV.pitch = (0, pV.h)(FV(VV, this.beforeAngles.pitch, gV.pitch, jV.pitch, this.afterAngles.pitch, bV, kV))
      }
      nodeAngles(VV, XV, PV, tV) {
        const pV = this.rawNodeAngles(VV, XV, PV, tV);
        return "none" !== pV && KV(tV) && !this.borrowHeading(this.prevNodes[VV], XV, PV, tV) && this.borrowHeading(this.nextNodes[VV], XV, PV, tV), pV
      }
      borrowHeading(VV, XV, PV, tV) {
        const pV = this.borrowedAngles;
        return !(VV < 0 || "none" === this.rawNodeAngles(VV, XV, PV, pV) || KV(pV)) && (tV.heading = pV.heading, !0)
      }
      rawNodeAngles(VV, XV, PV, tV) {
        const fV = this.nodes[VV].keyframe;
        if (fV.lookDirection) return (0, pV.n)(fV.lookDirection, tV), "aim";
        if (void 0 !== fV.lookAt) {
          const VV = PV(fV.lookAt);
          if (VV) return (0, pV.x)(XV, VV, tV), "aim"
        }
        const IV = this.tangents[VV];
        return IV ? ((0, pV.l)(IV, tV), "tangent") : "none"
      }
      liveTangent(VV, XV) {
        const PV = this.nodes[VV.index].position,
          tV = this.nodes[VV.toIndex].position,
          fV = this.derivative;
        for (let pV = 0; pV < 3; pV++) fV[pV] = YV(PV[pV], VV.fromTangent[pV], tV[pV], VV.toTangent[pV], VV.u);
        return eV(fV) > 1e-9 ? ((0, pV.n)(fV, XV), !0) : !(UV(PV, tV) < nV) && ((0, pV.n)(lV(PV, tV, VV.u < .5 ? VV.toTangent : VV.fromTangent, fV), XV), !0)
      }
      nodeTangent(VV, XV, PV) {
        var tV;
        const fV = VV[PV];
        if (eV(fV) > 1e-9) return (0, pV.n)(fV, {
          heading: 0,
          pitch: 0
        });
        const IV = null !== (tV = this.restDirectionTo(PV, PV + 1, VV, XV)) && void 0 !== tV ? tV : this.restDirectionTo(PV, PV - 1, VV, XV);
        return IV ? (0, pV.n)(IV, {
          heading: 0,
          pitch: 0
        }) : null
      }
      restDirectionTo(VV, XV, PV, tV) {
        const pV = this.nodes[VV],
          fV = this.nodes[XV];
        if (!fV || UV(pV.position, fV.position) < nV) return null;
        const [IV, SV] = XV > VV ? [pV, fV] : [fV, pV], gV = CV(PV[XV], IV.position, SV.position, SV.timeMs - IV.timeMs, tV, [0, 0, 0]);
        return lV(IV.position, SV.position, gV, [0, 0, 0])
      }
    }

    function WV(VV, XV) {
      const PV = VV.lookDirection || XV.lookDirection ? function(VV, XV) {
        if (!VV || !XV) return VV === XV;
        const PV = eV(VV),
          tV = eV(XV);
        return Math.hypot(VV[0] / PV - XV[0] / tV, VV[1] / PV - XV[1] / tV, VV[2] / PV - XV[2] / tV) < nV
      }(VV.lookDirection, XV.lookDirection) : (tV = VV.lookAt, pV = XV.lookAt, "object" !== typeof tV || "object" !== typeof pV ? tV === pV : UV(tV, pV) < nV);
      var tV, pV;
      return UV(VV.position, XV.position) < nV && VV.fov === XV.fov && PV
    }
    class dV {
      constructor(VV, XV, PV) {
        if (this.smooth = XV, this.nodes = void 0, this.velocities = void 0, this.prevNodes = void 0, this.nextNodes = void 0, this.prevGaps = void 0, this.nextGaps = void 0, this.loopMs = void 0, this.aim = void 0, this.segment = {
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
          }, 0 === VV.length) throw new Error("A camera path needs at least one keyframe");
        for (let fV = 1; fV < VV.length; fV++)
          if (!(VV[fV].timeMs > VV[fV - 1].timeMs)) throw new Error("Camera path keyframe times must strictly increase");
        this.nodes = VV.map((VV => {
          var XV;
          return {
            timeMs: VV.timeMs,
            position: [...VV.position],
            keyframe: VV,
            easing: (0, fV.q)(null !== (XV = VV.easing) && void 0 !== XV ? XV : "linear")
          }
        }));
        const tV = this.nodes[0],
          pV = this.nodes[this.nodes.length - 1],
          IV = PV && this.nodes.length > 1;
        IV && !WV(tV.keyframe, pV.keyframe) && this.nodes.push({
          ...tV,
          timeMs: pV.timeMs + (pV.timeMs - tV.timeMs) / (this.nodes.length - 1)
        }), this.loopMs = IV ? this.nodes[this.nodes.length - 1].timeMs - tV.timeMs : 0, this.prevNodes = this.nodes.map(((VV, XV) => this.neighbour(XV, -1))), this.nextNodes = this.nodes.map(((VV, XV) => this.neighbour(XV, 1))), this.prevGaps = this.prevNodes.map(((VV, XV) => VV >= 0 ? this.gapMs(XV, -1) : 0)), this.nextGaps = this.nextNodes.map(((VV, XV) => VV >= 0 ? this.gapMs(XV, 1) : 0)), this.velocities = this.nodes.map(((VV, XV) => {
          const PV = this.prevNodes[XV],
            tV = this.nextNodes[XV];
          return function(VV, XV, PV, tV, pV, fV) {
            if (fV[0] = 0, fV[1] = 0, fV[2] = 0, !VV && !PV) return fV;
            const IV = null !== VV && void 0 !== VV ? VV : EV(null !== PV && void 0 !== PV ? PV : XV, XV),
              SV = null !== PV && void 0 !== PV ? PV : EV(null !== VV && void 0 !== VV ? VV : XV, XV),
              gV = VV ? tV : pV,
              jV = PV ? pV : tV,
              ZV = UV(IV, XV),
              cV = UV(XV, SV);
            if (ZV < nV || cV < nV) return fV;
            const bV = Math.sqrt(ZV),
              kV = Math.sqrt(cV),
              LV = (bV + kV) / (gV + jV);
            for (let TV = 0; TV < 3; TV++) {
              const VV = (XV[TV] - IV[TV]) / bV - (SV[TV] - IV[TV]) / (bV + kV) + (SV[TV] - XV[TV]) / kV;
              fV[TV] = VV * LV
            }
            return fV
          }(PV >= 0 ? this.nodes[PV].position : null, VV.position, tV >= 0 ? this.nodes[tV].position : null, this.prevGaps[XV], this.nextGaps[XV], [0, 0, 0])
        })), this.aim = new rV(this.nodes, this.velocities, this.prevNodes, this.nextNodes, XV)
      }
      sample(VV, XV, PV, tV) {
        const pV = this.findSegment(this.pathTime(VV));
        this.samplePosition(pV, tV.position), this.aim.sample(pV, XV, tV);
        const {
          beforeIndex: fV,
          afterIndex: IV
        } = pV;
        tV.fov = FV(pV, fV >= 0 ? this.fovAt(fV, PV) : 0, this.fovAt(pV.index, PV), this.fovAt(pV.toIndex, PV), IV >= 0 ? this.fovAt(IV, PV) : 0, fV >= 0, IV >= 0)
      }
      pathTime(VV) {
        const XV = this.nodes[0].timeMs;
        if (this.loopMs <= 0 || VV <= XV) return VV;
        const PV = VV - XV;
        return XV + PV - this.loopMs * Math.floor(PV / this.loopMs)
      }
      findSegment(VV) {
        const XV = this.nodes,
          PV = this.segment;
        let tV = PV.index;
        for (VV < XV[tV].timeMs && (tV = 0); tV < XV.length - 2 && XV[tV + 1].timeMs <= VV;) tV++;
        const pV = Math.min(tV + 1, XV.length - 1),
          IV = XV[pV].timeMs - XV[tV].timeMs;
        return PV.index = tV, PV.toIndex = pV, PV.segmentMs = IV, PV.u = IV > 0 ? (0, fV.o)((VV - XV[tV].timeMs) / IV, XV[tV].easing) : 1, PV.curved = this.smooth && IV > 0, PV.beforeIndex = this.prevNodes[tV], PV.afterIndex = this.nextNodes[pV], PV.beforeMs = this.prevGaps[tV], PV.afterMs = this.nextGaps[pV], PV
      }
      samplePosition(VV, XV) {
        const {
          fromTangent: PV,
          toTangent: tV,
          curved: pV
        } = VV, fV = this.nodes[VV.index].position, IV = this.nodes[VV.toIndex].position;
        CV(this.velocities[VV.index], fV, IV, VV.segmentMs, pV, PV), CV(this.velocities[VV.toIndex], fV, IV, VV.segmentMs, pV, tV);
        const SV = VV.u;
        for (let gV = 0; gV < 3; gV++) XV[gV] = pV ? sV(fV[gV], PV[gV], IV[gV], tV[gV], SV) : fV[gV] + (IV[gV] - fV[gV]) * SV
      }
      fovAt(VV, XV) {
        var PV;
        return null !== (PV = this.nodes[VV].keyframe.fov) && void 0 !== PV ? PV : XV
      }
      neighbour(VV, XV) {
        const PV = this.nodes.length - 1,
          tV = VV + XV;
        return tV >= 0 && tV <= PV ? tV : this.loopMs <= 0 || PV < 2 ? -1 : tV < 0 ? PV - 1 : 1
      }
      gapMs(VV, XV) {
        const PV = this.nodes.length - 1;
        if (1 === XV) {
          const XV = VV === PV ? 0 : VV;
          return this.nodes[XV + 1].timeMs - this.nodes[XV].timeMs
        }
        const tV = 0 === VV ? PV : VV;
        return this.nodes[tV].timeMs - this.nodes[tV - 1].timeMs
      }
    }

    function aV(VV, XV, PV) {
      return null !== PV && Number.isFinite(PV) ? (VV.set(XV, PV), PV) : VV.get(XV)
    }
    class iV {
      constructor(VV) {
        this.uc = VV, this.lastFeet = new Map, this.lastAimPoints = new Map, this.lastHeadings = new Map, this.lastPitches = new Map, this.lastLookHeadings = new Map, this.readFeet = void 0, this.readAimPoint = void 0, this.readFeet = XV => VV.getEntityPosition(XV), this.readAimPoint = XV => VV.getEntityAimPoint(XV)
      }
      aimPoint(VV) {
        return "string" !== typeof VV ? (0, gV.q)(VV, 3) ? VV : null : this.resolve(VV, this.readAimPoint, this.lastAimPoints)
      }
      currentAimPoint(VV) {
        const XV = "string" === typeof VV ? this.uc.getEntityAimPoint(VV) : VV;
        return XV && (0, gV.q)(XV, 3) ? XV : null
      }
      feetPosition(VV) {
        return this.resolve(VV, this.readFeet, this.lastFeet)
      }
      heading(VV) {
        const XV = aV(this.lastHeadings, VV, this.uc.getEntityHeading(VV));
        return void 0 !== XV ? XV : VV === this.uc.localPlayerId ? 0 : this.heading(this.uc.localPlayerId)
      }
      pitch(VV) {
        var XV;
        return null !== (XV = aV(this.lastPitches, VV, this.uc.getEntityPitch(VV))) && void 0 !== XV ? XV : 0
      }
      lookHeading(VV) {
        var XV;
        return null !== (XV = aV(this.lastLookHeadings, VV, this.uc.getEntityLookHeading(VV))) && void 0 !== XV ? XV : this.heading(VV)
      }
      resolve(VV, XV, PV) {
        const tV = XV(VV);
        let pV = PV.get(VV);
        return tV && (0, gV.q)(tV, 3) ? (pV || (pV = [0, 0, 0], PV.set(VV, pV)), pV[0] = tV[0], pV[1] = tV[1], pV[2] = tV[2], pV) : pV || (VV === this.uc.localPlayerId ? null : this.resolve(this.uc.localPlayerId, XV, PV))
      }
    }
    const zV = 20 * Math.PI / 180,
      uV = Math.cos(zV);
    class vV {
      constructor() {
        this.distance = -1, this.nearest = new Float64Array(8).fill(1 / 0), this.nearestDir = new Float64Array(24), this.slice = 0, this.sliceLeftMs = 50
      }
      update(VV, XV, PV, tV) {
        this.advance(tV);
        const pV = this.slice;
        VV < XV && (VV < this.nearest[pV] || !this.holdsAlong(pV, PV)) && (this.nearest[pV] = VV, this.nearestDir.set(PV, 3 * pV));
        let fV = Math.min(VV, XV);
        for (let gV = 0; gV < 8; gV++) this.nearest[gV] < fV && this.holdsAlong(gV, PV) && (fV = this.nearest[gV]);
        const IV = this.distance,
          SV = IV < 0 || fV <= IV ? fV : fV + (IV - fV) * Math.exp(-tV / 150);
        return XV - SV < .001 ? (this.reset(), XV) : (this.distance = SV, SV)
      }
      reset() {
        this.distance = -1, this.clearHold()
      }
      oB(VV) {
        this.distance = VV.distance, this.nearest.set(VV.nearest), this.nearestDir.set(VV.nearestDir), this.slice = VV.slice, this.sliceLeftMs = VV.sliceLeftMs
      }
      clearHold() {
        this.nearest.fill(1 / 0), this.slice = 0, this.sliceLeftMs = 50
      }
      holdsAlong(VV, XV) {
        const PV = 3 * VV;
        return XV[0] * this.nearestDir[PV] + XV[1] * this.nearestDir[PV + 1] + XV[2] * this.nearestDir[PV + 2] >= uV
      }
      advance(VV) {
        if (VV >= 400) this.clearHold();
        else
          for (this.sliceLeftMs -= VV; this.sliceLeftMs <= 0;) this.slice = (this.slice + 1) % 8, this.nearest[this.slice] = 1 / 0, this.sliceLeftMs += 50
      }
    }

    function DV(VV) {
      return {
        heading: VV.heading,
        pitch: VV.pitch
      }
    }

    function BV(VV, XV) {
      Number.isFinite(VV.heading) && Number.isFinite(VV.pitch) || (0, pV.l)(XV, VV)
    }

    function QV(VV, XV, PV, tV, fV) {
      if (XV) return void(0, pV.n)(XV, fV);
      const IV = tV.aimPoint(PV);
      IV && (0, pV.x)(VV, IV, fV)
    }
    class oV {
      constructor(VV, XV, PV, tV) {
        this.settings = VV, this.uc = XV, this.targets = PV, this.base = void 0, this.base = DV(tV)
      }
      update(VV, XV, PV) {
        var tV;
        const pV = this.settings;
        (0, gV.h)(pV.position, PV.position), QV(pV.position, pV.lookDirection, null !== (tV = pV.lookAt) && void 0 !== tV ? tV : this.uc.localPlayerId, this.targets, this.base), XV.apply(this.base, PV), PV.fov = kV(pV, this.uc)
      }
      continueFrom(VV) {
        VV instanceof oV && (0, pV.l)(VV.base, this.base)
      }
      reset(VV) {
        BV(this.base, VV)
      }
    }
    class hV {
      constructor(VV, XV, PV, tV) {
        this.settings = VV, this.uc = XV, this.targets = PV, this.base = void 0, this.goal = void 0, this.lastFeet = [0, 0, 0], this.foundFeet = !1, this.smoothed = [0, 0, 0], this.sw = [0, 0, 0], this.started = !1, this.pull = new vV, this.toCamera = [0, 0, 0], this.aimOrigin = [0, 0, 0], this.eyeHeading = NaN, this.eyePitch = NaN, this.base = DV(tV), this.goal = [...tV.position]
      }
      update(VV, XV, PV) {
        var tV, fV;
        const IV = this.settings,
          SV = null !== (tV = IV.target) && void 0 !== tV ? tV : this.uc.localPlayerId,
          jV = this.targets.feetPosition(SV),
          ZV = "eye" === IV.anchor;
        let cV = !1;
        var bV;
        jV && (cV = this.foundFeet && UV(this.lastFeet, jV) > 32 + .1 * VV, (0, gV.h)(jV, this.lastFeet), this.foundFeet = !0, this.placeGoal(null !== (bV = ZV ? this.targets.aimPoint(SV) : null) && void 0 !== bV ? bV : jV, SV));
        const TV = null !== (fV = IV.smoothMs) && void 0 !== fV ? fV : 0;
        !this.started || TV < 1 || cV ? ((0, gV.h)(this.goal, this.smoothed), this.sw.fill(0), this.started = !0) : LV(this.smoothed, this.sw, this.goal, TV, VV), cV && this.pull.reset(), (0, gV.h)(this.smoothed, PV.position);
        const wV = !0 === IV.avoidTerrain ? this.pullIn(SV, VV, PV) : 1;
        let nV = this.goal;
        if ("target" === IV.offsetSpace) nV = PV.position;
        else if (wV < 1) {
          nV = this.aimOrigin;
          for (let VV = 0; VV < 3; VV++) nV[VV] = PV.position[VV] + (this.goal[VV] - this.smoothed[VV]) * wV
        }
        if (ZV && !IV.lookDirection && void 0 === IV.lookAt) {
          const XV = this.targets.lookHeading(SV),
            PV = this.targets.pitch(SV),
            tV = 1 - Math.exp(-VV / 50),
            fV = (0, pV.B)(this.eyeHeading + (0, pV.C)(this.eyeHeading, XV) * tV),
            IV = this.eyePitch + (PV - this.eyePitch) * tV,
            gV = SV !== this.uc.localPlayerId && Number.isFinite(fV) && Number.isFinite(IV) && !cV;
          this.eyeHeading = gV ? fV : (0, pV.B)(XV), this.eyePitch = gV ? IV : PV, this.base.heading = this.eyeHeading, this.base.pitch = this.eyePitch
        } else {
          var eV;
          this.eyeHeading = NaN, this.eyePitch = NaN, QV(nV, IV.lookDirection, null !== (eV = IV.lookAt) && void 0 !== eV ? eV : SV, this.targets, this.base)
        }
        XV.apply(this.base, PV), PV.fov = kV(IV, this.uc)
      }
      continueFrom(VV) {
        VV instanceof hV && (0, tV.q)(VV.settings.target, this.settings.target) && ((0, pV.l)(VV.base, this.base), (0, gV.h)(VV.goal, this.goal), (0, gV.h)(VV.lastFeet, this.lastFeet), this.foundFeet = VV.foundFeet, (0, gV.h)(VV.smoothed, this.smoothed), (0, gV.h)(VV.sw, this.sw), this.started = VV.started, this.eyeHeading = VV.eyeHeading, this.eyePitch = VV.eyePitch, !0 === VV.settings.avoidTerrain && this.pull.oB(VV.pull))
      }
      reset(VV) {
        BV(this.base, VV), this.sw.fill(0), this.started = !1, this.pull.reset(), this.eyeHeading = NaN, this.eyePitch = NaN
      }
      pullIn(VV, XV, PV) {
        const tV = this.targets.aimPoint(VV),
          pV = PV.position,
          fV = tV ? UV(tV, pV) : NaN;
        if (!tV || !(fV > 0)) return this.pull.reset(), 1;
        const IV = this.toCamera;
        for (let gV = 0; gV < 3; gV++) IV[gV] = (pV[gV] - tV[gV]) / fV;
        const SV = this.pull.update(function(VV, XV, PV, tV) {
          const pV = VV.raycastTerrain(XV, PV, tV);
          return null !== pV && Number.isFinite(pV) ? Math.min(tV, Math.max(0, pV - .2)) : tV
        }(this.uc, tV, IV, fV), fV, IV, XV);
        if (SV >= fV) return 1;
        for (let gV = 0; gV < 3; gV++) pV[gV] = tV[gV] + IV[gV] * SV;
        return SV / fV
      }
      placeGoal(VV, XV) {
        const PV = this.settings.offset;
        let tV = PV[0],
          pV = PV[2];
        if ("target" === this.settings.offsetSpace) {
          const VV = this.targets.heading(XV),
            fV = Math.cos(VV),
            IV = Math.sin(VV);
          tV = PV[0] * fV + PV[2] * IV, pV = -PV[0] * IV + PV[2] * fV
        }
        this.goal[0] = VV[0] + tV, this.goal[1] = VV[1] + PV[1], this.goal[2] = VV[2] + pV
      }
    }
    class qV {
      constructor(VV, XV, PV, tV) {
        var pV, fV;
        this.settings = VV, this.uc = XV, this.sampler = void 0, this.base = void 0, this.resolveTarget = void 0, this.elapsedMs = 0, this.sampler = VV.keyframes.length > 0 ? new dV(VV.keyframes, null === (pV = VV.smooth) || void 0 === pV || pV, null !== (fV = VV.loop) && void 0 !== fV && fV) : null, this.base = (0, gV.e)(tV, (0, gV.l)()), this.resolveTarget = VV => PV.aimPoint(VV)
      }
      update(VV, XV, PV) {
        this.elapsedMs += VV;
        const tV = kV(this.settings, this.uc);
        this.sampler ? this.sampler.sample(this.elapsedMs, this.resolveTarget, tV, this.base) : this.base.fov = tV, (0, gV.h)(this.base.position, PV.position), PV.fov = this.base.fov, XV.apply(this.base, PV)
      }
      continueFrom(VV) {
        VV instanceof qV && (0, tV.q)(VV.settings.keyframes, this.settings.keyframes) && (this.elapsedMs = VV.elapsedMs, (0, gV.e)(VV.base, this.base))
      }
      reset(VV) {
        BV(this.base, VV), Number.isFinite(this.elapsedMs) || (this.elapsedMs = 0)
      }
    }

    function GV(VV, XV) {
      return (0, tV.u)(VV, XV)
    }
    class JV {
      constructor(VV, XV, PV) {
        var tV;
        this.settings = VV, this.uc = XV, this.pose = void 0, this.lastGoodPose = void 0, this.look = void 0, this.targets = void 0, this.mode = void 0, this.warnedNonFinite = !1;
        const pV = null !== PV && PV.settings.mode === VV.mode,
          fV = pV ? PV.pose : XV.getDefaultPose();
        this.pose = (0, gV.e)(fV, (0, gV.l)()), this.lastGoodPose = (0, gV.e)(pV ? PV.lastGoodPose : fV, (0, gV.l)()), this.look = new wV(VV.playerLook), this.targets = null !== (tV = null === PV || void 0 === PV ? void 0 : PV.targets) && void 0 !== tV ? tV : new iV(XV);
        const IV = (0, gV.e)(fV, (0, gV.l)());
        pV && PV.look.unapply(IV, IV), this.mode = function(VV, XV, PV, tV) {
          switch (VV.mode) {
            case "fixed":
              return new oV(VV, XV, PV, tV);
            case "follow":
              return new hV(VV, XV, PV, tV);
            case "path":
              return new qV(VV, XV, PV, tV);
            case "frame":
              return new TV(VV, XV, PV, tV)
          }
        }(VV, XV, this.targets, IV), pV && (this.look.continueFrom(PV.look), this.mode.continueFrom(PV.mode))
      }
      update(VV, XV) {
        return this.look.update(VV, XV), this.mode.update(VV, this.look, this.pose), (0, gV.n)(this.pose) ? (0, gV.e)(this.pose, this.lastGoodPose) : (this.warnedNonFinite || (console.warn("Scripted camera produced a non-finite pose; holding the last good one"), this.warnedNonFinite = !0), (0, gV.e)(this.lastGoodPose, this.pose), this.mode.reset((0, gV.n)(this.lastGoodPose) ? this.lastGoodPose : this.uc.getDefaultPose())), this.pose
      }
    }

    function NV(VV) {
      return [0, 0, VV[2], VV[3]]
    }
    class RV {
      constructor(VV) {
        this.uc = VV, this.settings = {
          mode: "default"
        }, this.pending = null, this.fade = new SV, this.shot = null, this.blend = null, this.mixed = (0, gV.l)(), this.output = (0, gV.l)(), this.hasOutput = !1, this.loadingPositions = [], this.loadingSlots = Array.from({
          length: 3
        }, (() => [0, 0, 0]))
      }
      setSettings(VV) {
        const XV = (0, jV.c)(VV);
        if ((0, tV.q)(XV, this.pending ? this.pending.settings : this.settings)) return;
        const PV = GV(this.settings, XV);
        if (void 0 !== XV.transition && !PV) return this.pending = {
          settings: XV,
          shot: "default" === XV.mode ? null : new JV(XV, this.uc, null)
        }, void this.fade.fadeOut(XV.transition);
        const pV = null !== this.pending;
        this.pending = null, !pV && PV || this.fade.fadeIn(tV.j.minTransitionFadeMs), this.show(XV, !1)
      }
      show(VV, XV) {
        var PV, pV;
        if ((0, tV.q)(VV, this.settings)) return;
        const IV = !XV && GV(this.settings, VV);
        this.settings = VV;
        const SV = null !== this.blend && this.blend.elapsedMs > 0,
          jV = (0, gV.e)(this.hasOutput ? this.output : this.uc.getDefaultPose(), (0, gV.l)());
        if (this.shot = "default" === VV.mode ? null : new JV(VV, this.uc, XV ? null : this.shot), IV) return;
        const ZV = XV || !this.shot && !this.hasOutput ? 0 : null !== (PV = VV.blendInMs) && void 0 !== PV ? PV : 0;
        if (ZV <= 0) return void(this.blend = null);
        const cV = (0, fV.q)(null !== (pV = VV.blendEasing) && void 0 !== pV ? pV : "easeInOut");
        this.blend = {
          from: jV,
          fromScripted: this.hasOutput,
          headingDelta: NaN,
          elapsedMs: 0,
          durationMs: ZV,
          easing: SV ? NV(cV) : cV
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
      update(VV, XV) {
        const PV = Number.isFinite(VV) && VV > 0 ? VV : 0;
        if (this.fade.advance(PV) && null !== this.pending) {
          const {
            settings: VV
          } = this.pending;
          this.pending = null, this.show(VV, !0)
        }
        this.loadingPositions.length = 0;
        const tV = this.pending;
        if (null !== tV && void 0 !== tV && tV.shot) {
          const VV = "path" === tV.settings.mode ? 0 : PV;
          this.noteLoadingPosition(tV.shot.update(VV, gV.c).position)
        }
        if (!this.isActive()) return this.hasOutput = !1, null;
        const IV = this.shot ? this.shot.update(PV, XV) : this.uc.getDefaultPose();
        this.shot && this.noteLoadingPosition(IV.position);
        const SV = this.blend;
        if (!SV) return this.writeOutput(IV);
        SV.elapsedMs += PV;
        const jV = Math.min(1, SV.elapsedMs / SV.durationMs);
        if (SV.headingDelta = Number.isFinite(SV.headingDelta) ? (0, pV.F)(SV.headingDelta, IV.heading - SV.from.heading) : (0, pV.C)(SV.from.heading, IV.heading), (0, gV.t)(SV.from, IV, SV.headingDelta, (0, fV.o)(jV, SV.easing), this.mixed), jV >= 1) {
          if (this.blend = null, !this.shot) return this.hasOutput = !1, null
        } else SV.fromScripted && this.noteLoadingPosition(SV.from.position);
        return this.writeOutput(this.mixed)
      }
      noteLoadingPosition(VV) {
        if (VV.every(Number.isFinite)) {
          const XV = this.loadingPositions;
          XV.push((0, gV.h)(VV, this.loadingSlots[XV.length]))
        }
      }
      writeOutput(VV) {
        const XV = this.output;
        (0, gV.n)(VV) ? (0, gV.e)(VV, XV) : this.hasOutput || (0, gV.e)(this.uc.getDefaultPose(), XV), XV.pitch = (0, pV.h)(XV.pitch);
        const PV = this.uc.getDefaultFov(),
          fV = Number.isFinite(PV) && PV > 0 && PV < 180,
          IV = fV ? Math.min(tV.j.minFov, PV) : tV.j.minFov,
          SV = fV ? Math.max(tV.j.maxFov, PV) : tV.j.maxFov;
        return XV.fov = Number.isFinite(XV.fov) ? Math.min(SV, Math.max(IV, XV.fov)) : SV, this.hasOutput = !0, XV
      }
    }
  },
  42143: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => pV,
      e: () => SV,
      h: () => IV,
      l: () => fV,
      n: () => jV,
      q: () => gV,
      t: () => ZV
    });
    var tV = PV(39586);
    const pV = {
      iG: 0,
      vG: 0
    };

    function fV() {
      return {
        position: [0, 0, 0],
        heading: 0,
        pitch: 0,
        fov: 0
      }
    }

    function IV(VV, XV) {
      return XV[0] = VV[0], XV[1] = VV[1], XV[2] = VV[2], XV
    }

    function SV(VV, XV) {
      return IV(VV.position, XV.position), XV.heading = VV.heading, XV.pitch = VV.pitch, XV.fov = VV.fov, XV
    }

    function gV(VV, XV) {
      return Array.isArray(VV) && VV.length === XV && VV.every(Number.isFinite)
    }

    function jV(VV) {
      return gV(VV.position, 3) && Number.isFinite(VV.heading) && Number.isFinite(VV.pitch) && Number.isFinite(VV.fov)
    }

    function ZV(VV, XV, PV, pV, fV) {
      for (let tV = 0; tV < 3; tV++) fV.position[tV] = VV.position[tV] + (XV.position[tV] - VV.position[tV]) * pV;
      return fV.heading = (0, tV.B)(VV.heading + PV * pV), fV.pitch = VV.pitch + (XV.pitch - VV.pitch) * pV, fV.fov = VV.fov + (XV.fov - VV.fov) * pV, fV
    }
  },
  42167: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => EV,
      d: () => kV
    });
    var tV = PV(42163),
      pV = PV(42143);
    const fV = tV.f,
      IV = tV.k,
      SV = tV.i;

    function gV(VV, XV, PV, tV) {
      return Number.isFinite(VV) ? Math.min(PV, Math.max(XV, VV)) : tV
    }

    function jV(VV, XV, PV) {
      return void 0 !== VV && Number.isFinite(VV) ? Math.min(PV, Math.max(XV, VV)) : void 0
    }

    function ZV(VV) {
      const XV = tV.j.maxCoordinate;
      return [Math.min(XV, Math.max(-XV, VV[0])), Math.min(XV, Math.max(-XV, VV[1])), Math.min(XV, Math.max(-XV, VV[2]))]
    }

    function cV(VV) {
      return "string" === typeof VV ? VV : (0, pV.q)(VV, 3) ? ZV(VV) : void 0
    }
    const bV = new RegExp(tV.n);

    function kV(VV) {
      return "string" === typeof VV && bV.test(VV)
    }

    function LV(VV) {
      const XV = [];
      if (!Array.isArray(VV)) return XV;
      for (const PV of VV.slice(0, tV.j.maxFrameTargets)) {
        const VV = cV(PV);
        void 0 === VV || "string" === typeof VV && !kV(VV) || XV.push(VV)
      }
      return XV
    }

    function TV(VV) {
      if (!(0, pV.q)(VV, 3)) return;
      const XV = Math.max(Math.abs(VV[0]), Math.abs(VV[1]), Math.abs(VV[2])),
        PV = Math.hypot(VV[0] / XV, VV[1] / XV, VV[2] / XV);
      return 0 === XV || XV * PV < tV.j.minDirectionLength ? void 0 : [VV[0] / XV / PV, VV[1] / XV / PV, VV[2] / XV / PV]
    }

    function wV(VV) {
      if (void 0 !== VV) return "string" === typeof VV ? fV.includes(VV) ? VV : void 0 : (0, pV.q)(VV, 4) ? [gV(VV[0], 0, 1, 0), gV(VV[1], tV.j.minEasingY, tV.j.maxEasingY, 0), gV(VV[2], 0, 1, 1), gV(VV[3], tV.j.minEasingY, tV.j.maxEasingY, 1)] : "linear"
    }

    function nV(VV) {
      if (VV) return {
        maxYaw: gV(VV.maxYaw, 0, tV.j.maxPlayerLook, 0),
        maxPitch: gV(VV.maxPitch, 0, tV.j.maxPlayerLook, 0),
        returnMs: jV(VV.returnMs, 0, tV.j.maxReturnMs)
      }
    }
    const eV = new RegExp(tV.d);

    function sV(VV) {
      var XV;
      if ("object" !== typeof VV || null === VV) return;
      const PV = tV.j.maxTransitionMs,
        pV = tV.j.minTransitionFadeMs;
      return {
        colour: "string" === typeof VV.colour && eV.test(VV.colour) ? VV.colour : tV.e,
        outMs: gV(VV.outMs, pV, PV, pV),
        holdMs: gV(null !== (XV = VV.holdMs) && void 0 !== XV ? XV : 0, 0, PV, 0),
        inMs: gV(VV.inMs, pV, PV, pV)
      }
    }

    function YV(VV) {
      return !0 === VV || void 0
    }

    function UV(VV) {
      if ("object" !== typeof VV || null === VV) return !1;
      const XV = VV.lookAt;
      return Number.isFinite(VV.timeMs) && (0, pV.q)(VV.position, 3) && (void 0 === XV || "string" === typeof XV || (0, pV.q)(XV, 3))
    }

    function CV(VV) {
      return {
        ...VV,
        timeMs: gV(VV.timeMs, 0, tV.j.maxPathMs, 0),
        position: ZV(VV.position),
        lookAt: cV(VV.lookAt),
        lookDirection: TV(VV.lookDirection),
        fov: jV(VV.fov, tV.j.minFov, tV.j.maxFov),
        easing: wV(VV.easing)
      }
    }

    function lV(VV) {
      const XV = [];
      if (!Array.isArray(VV)) return XV;
      for (const PV of VV.slice(0, tV.j.maxKeyframes)) {
        if (!UV(PV)) continue;
        const VV = CV(PV);
        (0 === XV.length || VV.timeMs > XV[XV.length - 1].timeMs) && XV.push(VV)
      }
      return XV
    }

    function EV(VV) {
      if ("object" !== typeof VV || null === VV) return {
        mode: "default"
      };
      const XV = {
          blendInMs: jV(VV.blendInMs, 0, tV.j.maxBlendInMs),
          blendEasing: wV(VV.blendEasing),
          transition: sV(VV.transition),
          letterbox: YV(VV.letterbox),
          hideHud: YV(VV.hideHud)
        },
        PV = {
          mode: "default",
          ...XV
        };
      if ("default" === VV.mode || "fixed" === VV.mode && !(0, pV.q)(VV.position, 3)) return PV;
      const fV = {
        ...XV,
        fov: jV(VV.fov, tV.j.minFov, tV.j.maxFov),
        playerFacing: (bV = VV.playerFacing, IV.includes(bV) ? bV : void 0),
        playerLook: nV(VV.playerLook)
      };
      var bV, kV, eV;
      switch (VV.mode) {
        case "fixed":
          return {
            ...VV, ...fV, position: ZV(VV.position), lookAt: cV(VV.lookAt), lookDirection: TV(VV.lookDirection)
          };
        case "follow":
          return {
            ...VV, ...fV, target: "string" === typeof VV.target ? VV.target : void 0, anchor: (eV = VV.anchor, SV.includes(eV) ? eV : void 0), lookAt: cV(VV.lookAt), offset: (kV = VV.offset, Array.isArray(kV) ? [gV(kV[0], -tV.j.maxOffset, tV.j.maxOffset, 0), gV(kV[1], -tV.j.maxOffset, tV.j.maxOffset, 0), gV(kV[2], -tV.j.maxOffset, tV.j.maxOffset, 0)] : [0, 0, 0]), lookDirection: TV(VV.lookDirection), smoothMs: jV(VV.smoothMs, 0, tV.j.maxSmoothMs)
          };
        case "path":
          return {
            ...VV, ...fV, keyframes: lV(VV.keyframes)
          };
        case "frame":
          return {
            ...VV, ...fV, targets: LV(VV.targets), viewHeading: jV(VV.viewHeading, -tV.j.maxFrameHeading, tV.j.maxFrameHeading), viewElevation: jV(VV.viewElevation, 0, tV.j.maxFrameElevation), padding: jV(VV.padding, 0, tV.j.maxFrameDistance), closestDistance: jV(VV.closestDistance, 0, tV.j.maxFrameDistance), furthestDistance: jV(VV.furthestDistance, 0, tV.j.maxFrameDistance), smoothMs: jV(VV.smoothMs, 0, tV.j.maxSmoothMs)
          };
        default:
          return PV
      }
    }
  },
  42186: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => tV
    });
    const tV = {
      message: [{
        translationKey: "general:bunnyHoppingDisabled"
      }],
      timeoutLength: 2e3,
      type: "Error"
    }
  },
  42079: (VV, XV, PV) => {
    function tV(VV, XV) {
      return XV.set(VV), XV
    }
    PV.d(XV, {
      e: () => tV
    })
  },
  42074: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => IV
    });
    var tV = PV(3783),
      pV = PV.n(tV);
    const fV = [1, 1, 1];

    function IV(VV) {
      if (!VV) return [...fV];
      try {
        const [XV, PV, tV] = pV()(VV).rgb().array();
        return [XV / 255, PV / 255, tV / 255]
      } catch (XV) {
        return console.warn(`Invalid groundArrowPath colour "${VV}":`, XV), [...fV]
      }
    }
  },
  42178: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => SV,
      g: () => jV,
      h: () => gV
    });
    var tV = PV(336),
      pV = PV(4535);
    const fV = /\/textures\/skyBoxes\/(space_blue|space_lightblue|space_red_2|space_white)\/(_[np][xyz]\.jpg)$/,
      IV = 512;

    function SV(VV) {
      var XV;
      const PV = Math.min(screen.width, screen.height) * (null !== (XV = (0, tV.e)()) && void 0 !== XV ? XV : (0, pV.o)());
      return Math.max(window.innerHeight * (0, pV.o)(), PV) / (0, pV.s)(VV)
    }

    function gV(VV, XV, PV) {
      return XV / (2 * Math.tan(PV / 2)) > IV ? VV : jV(VV)
    }

    function jV(VV) {
      return VV.map((VV => VV.replace(fV, "/textures/skyBoxes/$1/1024/$2")))
    }
  },
  41920: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => IV,
      c: () => SV,
      f: () => gV
    });
    const tV = "waterEnter",
      pV = "waterDive",
      fV = "waterSwim",
      IV = "waterUnder",
      SV = [tV, pV, fV, IV];
    class gV {
      constructor(VV) {
        this.host = VV, this.primed = !1, this.bodyIn = !1, this.eyeIn = !1, this.outSinceMs = -1 / 0, this.lastSplashMs = -1 / 0, this.swum = 0, this.eyeOutSinceMs = -1 / 0, this.eyeInSinceMs = 1 / 0, this.looping = !1, this.loopQuietSinceMs = 1 / 0, this.prevHspeed = 0
      }
      rc(VV) {
        const XV = VV.eligible && VV.bodyInWater,
          PV = VV.eligible && VV.eyeInWater;
        this.primed || (this.primed = !0, this.bodyIn = XV, this.outSinceMs = XV ? 1 / 0 : -1 / 0), XV !== this.bodyIn && (this.bodyIn = XV, XV ? this.enter(VV) : this.outSinceMs = VV.nowMs), XV && !VV.onGround && VV.hspeed >= 1 && VV.FI > 0 && (this.swum += VV.FI, this.swum >= 3 && (this.swum = 0, this.host.play(fV, .1, .9 + .2 * this.host.random()))), this.eye(PV, XV, VV.nowMs), this.prevHspeed = Number.isFinite(VV.hspeed) ? VV.hspeed : 0
      }
      reset() {
        this.looping && (this.host.stopLoop(), this.looping = !1), this.eyeIn = !1, this.host.muffle(!1), this.primed = !1, this.bodyIn = !1, this.swum = 0, this.loopQuietSinceMs = 1 / 0, this.eyeOutSinceMs = -1 / 0, this.eyeInSinceMs = 1 / 0, this.prevHspeed = 0
      }
      enter(VV) {
        const XV = VV.nowMs - this.outSinceMs;
        if (this.outSinceMs = 1 / 0, XV >= 1e3 && (this.swum = 0), VV.jumped || XV < 1e3 || VV.nowMs - this.lastSplashMs < 1e3) return;
        const PV = Math.min(.5 * Math.max(VV.hspeed, this.prevHspeed), 14),
          fV = Math.max(-Math.min(VV.nG, VV.prevVy), PV);
        if (!(fV >= 2)) return;
        this.lastSplashMs = VV.nowMs;
        const IV = this.host.random();
        fV >= 15 ? this.host.play(pV, .35 + .25 * Math.min(1, (fV - 15) / 9), .92 + .08 * IV) : this.host.play(tV, .1 + (fV - 2) / 13 * .3, .95 + .15 * IV)
      }
      eye(VV, XV, PV) {
        if (VV) {
          if (this.eyeOutSinceMs = -1 / 0, !this.eyeIn) {
            if (this.eyeInSinceMs === 1 / 0 && (this.eyeInSinceMs = PV), !(PV - this.eyeInSinceMs >= 200)) return;
            this.eyeIn = !0, this.host.muffle(!0), this.looping || (this.host.startLoop(IV), this.looping = !0), this.host.fadeLoop(.35, 300), this.loopQuietSinceMs = 1 / 0
          }
        } else {
          if (this.eyeInSinceMs = 1 / 0, this.eyeIn) return this.eyeOutSinceMs === -1 / 0 && (this.eyeOutSinceMs = PV), void(PV - this.eyeOutSinceMs >= (XV ? 1e3 : 150) && (this.eyeIn = !1, this.host.muffle(!1), this.host.fadeLoop(0, 250), this.loopQuietSinceMs = PV));
          this.looping && PV - this.loopQuietSinceMs >= 3e3 && (this.host.stopLoop(), this.looping = !1, this.loopQuietSinceMs = 1 / 0)
        }
      }
    }
  },
  42065: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => pV
    });
    var tV = PV(219);

    function pV(VV, XV, PV, pV, fV, IV, SV, gV, jV, ZV, cV) {
      const bV = tV.e.wc,
        kV = fV - PV;
      let LV = kV * (IV - pV);
      ZV.fill(0, 0, LV);
      for (let tV = Math.floor((gV - 1) / bV);
        (tV + 1) * bV > SV; tV--) {
        const TV = tV * bV;
        for (let wV = Math.floor(PV / bV); wV * bV < fV; wV++) {
          const nV = wV * bV,
            eV = Math.max(PV - nV, 0),
            sV = Math.min(fV - nV, bV);
          for (let fV = Math.floor(pV / bV); fV * bV < IV; fV++) {
            const YV = VV(wV, tV, fV);
            if (!YV) continue;
            const UV = fV * bV,
              CV = Math.max(pV - UV, 0),
              lV = Math.min(IV - UV, bV),
              EV = YV.Hk,
              OV = YV.Hb,
              FV = OV.data;
            for (let VV = Math.min(gV - 1 - TV, bV - 1); VV >= Math.max(SV - TV, 0); VV--) {
              const tV = EV[VV],
                fV = tV === XV;
              if (fV || 0 !== jV[tV]) {
                for (let XV = eV; XV < sV; XV++)
                  for (let IV = CV; IV < lV; IV++) {
                    const SV = (UV + IV - pV) * kV + nV + XV - PV;
                    if (0 !== ZV[SV]) continue;
                    const gV = fV ? FV[OV.index(XV, VV, IV)] : tV;
                    0 !== jV[gV] && (ZV[SV] = gV, cV[SV] = TV + VV, LV--)
                  }
                if (0 === LV) return
              }
            }
          }
        }
      }
    }
  },
  36177: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => fV,
      e: () => SV,
      i: () => IV,
      j: () => pV,
      k: () => tV
    });
    const tV = {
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
      pV = "/textures/dayNight/sun.png",
      fV = "/textures/dayNight/moon.png",
      IV = "/textures/dayNight/stars",
      SV = ["_px.png", "_py.png", "_pz.png", "_nx.png", "_ny.png", "_nz.png"]
  },
  41418: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => gV,
      c: () => fV,
      f: () => SV,
      g: () => IV,
      k: () => jV
    });
    const tV = 64,
      pV = 8e3,
      fV = 20,
      IV = 10,
      SV = 5e3,
      gV = SV + 3e3;

    function jV(VV, XV) {
      const PV = JSON.stringify(XV);
      return 0 === VV.length || VV.length > tV || PV.length > pV ? (console.error(`Not sending game message ${JSON.stringify(VV.slice(0,tV))}: its type must be 1-${tV} characters and its data's JSON at most ${pV} (${PV.length})`), null) : {
        QI: VV,
        oI: PV
      }
    }
  },
  42163: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => cV,
      e: () => bV,
      f: () => tV,
      i: () => pV,
      j: () => jV,
      k: () => fV,
      n: () => ZV,
      q: () => gV,
      u: () => SV
    });
    const tV = ["linear", "easeIn", "easeOut", "easeInOut"],
      pV = ["feet", "eye"],
      fV = ["movement", "camera", "cursor"],
      IV = ["targets", "playerFacing", "blendInMs", "blendEasing", "transition", "letterbox", "hideHud"];

    function SV(VV, XV) {
      return gV(VV, XV, IV)
    }

    function gV(VV, XV) {
      let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      if (VV === XV || Number.isNaN(VV) && Number.isNaN(XV)) return !0;
      if ("object" !== typeof VV || "object" !== typeof XV || null === VV || null === XV || Array.isArray(VV) !== Array.isArray(XV)) return !1;
      const tV = VV,
        pV = XV;
      for (const fV of new Set([...Object.keys(tV), ...Object.keys(pV)]))
        if (!PV.includes(fV) && !gV(tV[fV], pV[fV])) return !1;
      return !0
    }
    const jV = {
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
      ZV = "^-[1-9][0-9]*$",
      cV = "^#[0-9a-fA-F]{6}$",
      bV = "#000000"
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);