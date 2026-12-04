export const id = 229;
export const ids = [229];
export const modules = {
  42138: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => uF,
      h: () => sF
    });
    var KF = IF(41499);
    const sF = {
        now: () => performance.now(),
        after: (FF, cF) => {
          const IF = setTimeout(cF, FF);
          return () => {
            clearTimeout(IF)
          }
        }
      },
      AF = KF.d / KF.i * 1e3 + 200;
    class uF {
      constructor(FF, cF, IF) {
        this.send = FF, this.isSuspended = cF, this.clock = IF, this.sentAt = [], this.nu = [], this.cancelFlush = null
      }
      push(FF, cF) {
        const IF = (0, KF.m)(FF, cF);
        null !== IF && (0 !== this.nu.length || this.isSuspended() || !this.canSend() ? this.nu.length >= 100 ? console.warn(`Dropping game message ${JSON.stringify(FF)}: 100 are already waiting to be sent`) : (this.nu.push({
          message: IF,
          heldAt: this.clock.now()
        }), this.scheduleFlush()) : this.sendNow(IF))
      }
      clear() {
        this.nu.length = 0, null !== this.cancelFlush && (this.cancelFlush(), this.cancelFlush = null)
      }
      canSend() {
        return this.sentAt.length < KF.d || this.clock.now() - this.sentAt[0] >= AF
      }
      sendNow(FF) {
        this.sentAt.push(this.clock.now()), this.sentAt.length > KF.d && this.sentAt.shift(), this.send(FF)
      }
      dropIfExpired() {
        if (0 === this.nu.length || this.clock.now() - this.nu[0].heldAt <= KF.g) return;
        const FF = this.nu.map((FF => {
          let {
            message: cF
          } = FF;
          return cF.Sb
        }));
        this.nu.length = 0, console.warn(`Dropping ${FF.length} game messages, the oldest held over ${KF.g} ms: ${JSON.stringify(FF)}`)
      }
      scheduleFlush() {
        if (null !== this.cancelFlush) return;
        const FF = this.isSuspended() ? 250 : this.sentAt[0] + AF - this.clock.now();
        this.cancelFlush = this.clock.after(FF, (() => {
          for (this.cancelFlush = null, this.dropIfExpired(); this.nu.length > 0 && !this.isSuspended() && this.canSend();) {
            const FF = this.nu[0];
            this.nu.shift(), this.sendNow(FF.message)
          }
          this.nu.length > 0 && this.scheduleFlush()
        }))
      }
    }
  },
  41699: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => AF,
      f: () => sF
    });
    const KF = new Map;

    function sF(FF, cF) {
      KF.set(FF, cF)
    }

    function AF(FF) {
      return FF ? KF.get(FF) : void 0
    }
  },
  42843: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => sF
    });
    var KF = IF(41211);

    function sF(FF, cF, IF) {
      var sF, AF, uF, iF, bF, oF, rF;
      const GF = (0, KF.d)(FF, cF, IF[0], IF[1], IF[2]),
        kF = GF ? null !== (sF = GF.textCell) && void 0 !== sF ? sF : GF.rect.anchor : IF,
        QF = cF(kF[0], kF[1], kF[2]);
      return {
        pos: [IF[0], IF[1], IF[2]],
        noticeboardSpan: GF && {
          width: GF.rect.width,
          height: GF.rect.height
        },
        text: null !== (AF = null === QF || void 0 === QF || null === (uF = QF.persisted) || void 0 === uF || null === (iF = uF.shared) || void 0 === iF ? void 0 : iF.text) && void 0 !== AF ? AF : "",
        textSize: null !== (bF = null === QF || void 0 === QF || null === (oF = QF.persisted) || void 0 === oF || null === (rF = oF.shared) || void 0 === rF ? void 0 : rF.textSize) && void 0 !== bF ? bF : null
      }
    }
  },
  41528: (FF, cF, IF) => {
    function KF(FF) {
      switch (FF.kind) {
        case void 0:
        case "flatEmissive":
          return !1;
        case "chevronPath":
        case "furnaceFire":
          return !0
      }
    }
    IF.d(cF, {
      c: () => sF,
      g: () => AF,
      h: () => KF
    });
    const sF = 4,
      AF = 3
  },
  42202: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => sF,
      f: () => AF
    });
    var KF = IF(450);
    const sF = new Set(["bedwars", "bridgeBattle", "buildAFactory2", "carDash", "classic", "clutch", "containmentBreach", "cooking", "defusal", "frontline", "goalRush", "greenville", "hideseek", "luckyBedwars", "murderMystery", "ninetyNineNights", "oneBlock", "plots", "pvpCiv", "secretSanta", "shooting", "skyIslands", "skyblock", "snowballForts", "tsunami"]);
    class AF {
      constructor(FF) {
        this.importGame = FF, this.loads = new Map, this.loaded = new Map
      }
      load(FF) {
        const cF = (0, KF.hc)(FF);
        if (!sF.has(cF)) return Promise.resolve(void 0);
        let IF = this.loads.get(cF);
        return IF || (IF = this.importGame(cF).then((FF => {
          const IF = FF.default;
          if ("function" !== typeof IF) throw new Error(`${cF}'s client code has no default-exported factory`);
          return this.loaded.set(cF, IF), IF
        })).catch((FF => {
          throw this.loads.delete(cF), FF
        })), this.loads.set(cF, IF)), IF
      }
      loadedFactory(FF) {
        const cF = (0, KF.hc)(FF);
        if (!sF.has(cF)) return;
        const IF = this.loaded.get(cF);
        if (!IF) throw new Error(`${cF}'s client code started before it loaded`);
        return IF
      }
    }
  },
  42195: (FF, cF, IF) => {
    function KF(FF, cF) {
      return Object.values({
        ...FF,
        ...cF
      }).filter((FF => null !== FF))
    }
    IF.d(cF, {
      e: () => KF
    })
  },
  42851: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => uF
    });
    var KF = IF(11400),
      sF = IF(36473),
      AF = IF(5076);

    function uF(FF) {
      if (FF === KF.d) return 0;
      const cF = (0, AF.e)(FF);
      if (void 0 !== cF && cF <= sF.MAX_BLOCK_ID) return cF;
      const IF = (0, AF.e)(FF.split("|")[0]);
      if (void 0 !== IF && IF <= sF.MAX_BLOCK_ID && (0, sF.rootMetaDescOf)(IF) === FF) return IF;
      throw new Error(`Invalid block name. You sent ${FF}. The only valid block names are 'Air' and those contained within the blockMetadata.ts file`)
    }
  },
  42255: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => sF
    });
    var KF = IF(26);
    class sF {
      constructor(FF) {
        this.screen = FF, this.hidesHud = !1
      }
      show(FF, cF) {
        this.screen.setFade(FF.colour, FF.alpha), this.screen.setLetterbox(!0 === cF.letterbox, FF.alpha < 1), this.setHudHidden(!0 === cF.hideHud)
      }
      clear() {
        this.screen.clear(), this.setHudHidden(!1)
      }
      setHudHidden(FF) {
        this.hidesHud !== FF && (this.hidesHud = FF, KF.c.set({
          isUiHiddenByCamera: FF
        }))
      }
    }
  },
  42251: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => AF,
      i: () => sF
    });
    var KF = IF(39724);

    function sF(FF) {
      var cF;
      const IF = "default" === FF.mode ? "movement" : null !== (cF = FF.playerFacing) && void 0 !== cF ? cF : "movement";
      return "cursor" === IF ? {
        facing: IF,
        mouseTurns: null
      } : {
        facing: IF,
        mouseTurns: "default" !== FF.mode && void 0 !== FF.playerLook ? "look" : "view"
      }
    }

    function AF(FF, cF, IF, sF, AF, uF) {
      return uF.Jm = 0, uF.Rm = 0, uF.pointedAt = void 0, void 0 !== sF ? AF ? (uF.pointedAt = sF, FF) : (0, KF.s)(sF.heading) : AF ? (uF.Jm = cF, uF.Rm = IF, FF) : (0, KF.s)(FF + cF)
    }
  },
  42226: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => jF
    });
    var KF = IF(42234),
      sF = IF(39724),
      AF = IF(39974);

    function uF(FF, cF, IF, KF) {
      if (!(KF > 0)) return cF;
      const sF = cF > FF ? Math.min(cF, FF + IF / KF) : Math.max(cF, FF - IF / KF);
      return Math.abs(cF - sF) < 1e-9 ? cF : sF
    }
    class iF {
      constructor() {
        this.phase = null, this.outMs = 0, this.holdMs = 0, this.inMs = 0, this.Tm = 0, this.sinceTurnMs = 1 / 0, this.clearMs = 1 / 0, this.waiting = null, this.screen = {
          colour: KF.d,
          alpha: 0
        }
      }
      getScreen() {
        return this.screen
      }
      fadeOut(FF) {
        !this.isGoingOut() && this.sinceTurnMs < KF.n.minFadeTurnMs ? this.waiting = {
          turn: "out",
          transition: FF
        } : (this.waiting = null, this.startOut(FF))
      }
      fadeIn(FF) {
        this.isGoingOut() ? this.sinceTurnMs < KF.n.minFadeTurnMs ? this.waiting = {
          turn: "in",
          minMs: FF
        } : (this.waiting = null, this.startIn(FF)) : this.waiting = null
      }
      advance(FF) {
        const cF = this.waiting;
        if (null === cF) return this.step(FF);
        const IF = KF.n.minFadeTurnMs - this.sinceTurnMs;
        if (IF > FF) return this.step(FF);
        const sF = this.step(IF);
        return this.waiting = null, "out" === cF.turn ? this.startOut(cF.transition) : this.startIn(cF.minMs), this.step(FF - IF) || sF
      }
      isGoingOut() {
        return "out" === this.phase || "hold" === this.phase
      }
      startOut(FF) {
        ("in" === this.phase || null === this.phase && this.clearMs < KF.n.minFadeTurnMs) && (this.sinceTurnMs = 0), this.phase = "out", 0 === this.screen.alpha && (this.screen.colour = FF.colour), this.outMs = FF.outMs, this.holdMs = FF.holdMs, this.inMs = FF.inMs
      }
      startIn(FF) {
        this.isGoingOut() && (this.sinceTurnMs = 0), this.phase = "in", this.inMs = Math.max(FF, this.inMs)
      }
      step(FF) {
        const cF = this.screen;
        this.sinceTurnMs += FF, null === this.phase && (this.clearMs += FF);
        let IF = !1,
          sF = FF;
        if ("out" === this.phase) {
          const KF = (1 - cF.alpha) * this.outMs;
          if (cF.alpha = uF(cF.alpha, 1, FF, this.outMs), cF.alpha < 1) return !1;
          this.phase = "hold", this.Tm = 0, sF = Math.max(0, FF - KF), IF = !0
        }
        let AF = FF;
        if ("hold" === this.phase) {
          this.Tm += sF;
          const FF = Math.min(this.Tm - this.holdMs, this.sinceTurnMs - KF.n.minFadeTurnMs);
          if (FF < 0 || IF) return IF;
          this.phase = "in", this.sinceTurnMs = FF, AF = FF
        }
        return "in" === this.phase && (cF.alpha = uF(cF.alpha, 0, AF, this.inMs), cF.alpha <= 0 && (this.phase = null, this.clearMs = 0)), IF
      }
    }
    var bF = IF(42214),
      oF = IF(42242),
      rF = IF(2240),
      GF = IF(39606);

    function kF(FF, cF) {
      for (let IF = 0; IF < cF.length; IF++) cF[IF] = FF[IF]
    }

    function QF(FF, cF) {
      var IF;
      return null !== (IF = FF.fov) && void 0 !== IF ? IF : cF.getDefaultFov()
    }

    function YF(FF, cF, IF, KF, sF) {
      const AF = 2 / KF,
        uF = Math.exp(-AF * sF);
      for (let iF = 0; iF < FF.length; iF++) {
        const KF = FF[iF] - IF[iF],
          bF = (cF[iF] + AF * KF) * sF;
        FF[iF] = IF[iF] + (KF + bF) * uF, cF[iF] = (cF[iF] - AF * bF) * uF
      }
    }
    class zF {
      constructor(FF, cF, IF, KF) {
        var AF, uF, iF, bF, oF;
        this.settings = FF, this.NG = cF, this.targets = IF, this.base = void 0, this.closestDistance = void 0, this.furthestDistance = void 0, this.goal = void 0, this.framedTargets = !1, this.smoothed = [0, 0, 0, 0, 0, 0], this.TB = [0, 0, 0, 0, 0, 0], this.started = !1, this.angles = {
          heading: 0,
          pitch: 0
        }, this.points = [], this.forward = [0, 0, 0], this.base = {
          heading: (0, sF.s)((0, rF.j)(null !== (AF = FF.viewHeading) && void 0 !== AF ? AF : 0)),
          pitch: (0, sF.f)((0, rF.j)(null !== (uF = FF.viewElevation) && void 0 !== uF ? uF : 45))
        }, this.closestDistance = null !== (iF = FF.closestDistance) && void 0 !== iF ? iF : Math.min(6, null !== (bF = FF.furthestDistance) && void 0 !== bF ? bF : 1 / 0), this.furthestDistance = null !== (oF = FF.furthestDistance) && void 0 !== oF ? oF : Math.max(64, this.closestDistance);
        const GF = (0, sF.d)(this.base.heading, this.base.pitch, this.forward),
          kF = KF.position,
          QF = this.closestDistance;
        this.goal = [kF[0] + GF[0] * QF, kF[1] + GF[1] * QF, kF[2] + GF[2] * QF, QF, this.base.heading, this.base.pitch]
      }
      update(FF, cF, IF) {
        var KF, AF;
        this.placeGoal(null !== (KF = this.settings.fov) && void 0 !== KF ? KF : this.NG.getBaseFov()), this.goal[4] = (0, sF.x)(this.smoothed[4], this.base.heading), this.goal[5] = this.base.pitch;
        const uF = null !== (AF = this.settings.smoothMs) && void 0 !== AF ? AF : 400;
        !this.started || uF < 1 ? (kF(this.goal, this.smoothed), this.TB.fill(0), this.started = !0) : YF(this.smoothed, this.TB, this.goal, uF, FF), this.angles.heading = this.smoothed[4], this.angles.pitch = (0, sF.f)(this.smoothed[5]), cF.apply(this.angles, IF);
        const iF = (0, sF.d)(IF.heading, IF.pitch, this.forward);
        for (let sF = 0; sF < 3; sF++) IF.position[sF] = this.smoothed[sF] - iF[sF] * this.smoothed[3];
        IF.fov = QF(this.settings, this.NG)
      }
      continueFrom(FF) {
        FF instanceof zF && (kF(FF.goal, this.goal), kF(FF.smoothed, this.smoothed), kF(FF.TB, this.TB), this.framedTargets = FF.framedTargets, this.started = FF.started)
      }
      reset() {
        this.TB.fill(0), this.started = !1
      }
      placeGoal(FF) {
        var cF;
        let IF = 0;
        for (const rF of this.settings.targets) {
          const FF = this.targets.currentAimPoint(rF);
          FF && (0, bF.g)(FF, this.pointAt(IF++))
        }
        if (IF > 0) this.framedTargets = !0;
        else if (!this.framedTargets) {
          const FF = this.targets.aimPoint(this.NG.localPlayerId);
          FF && (0, bF.g)(FF, this.pointAt(IF++))
        }
        const KF = this.goal;
        if (0 === IF) return void(KF[3] = this.withinDistances(KF[3]));
        for (let bF = 0; bF < 3; bF++) {
          let FF = 1 / 0,
            cF = -1 / 0;
          for (let KF = 0; KF < IF; KF++) FF = Math.min(FF, this.points[KF][bF]), cF = Math.max(cF, this.points[KF][bF]);
          KF[bF] = (FF + cF) / 2
        }
        let sF = 0;
        for (let bF = 0; bF < IF; bF++) {
          const FF = this.points[bF];
          sF = Math.max(sF, Math.hypot(FF[0] - KF[0], FF[1] - KF[1], FF[2] - KF[2]))
        }
        const AF = Math.tan((0, rF.j)(FF) / 2),
          uF = Math.atan(AF * (!0 === this.settings.letterbox ? GF.i : 1)),
          iF = Math.atan(AF * this.NG.getAspectRatio()),
          oF = (sF + (null !== (cF = this.settings.padding) && void 0 !== cF ? cF : 2)) / Math.sin(Math.min(uF, iF));
        KF[3] = this.withinDistances(oF)
      }
      withinDistances(FF) {
        return Math.min(this.furthestDistance, Math.max(this.closestDistance, FF))
      }
      pointAt(FF) {
        return FF === this.points.length && this.points.push([0, 0, 0]), this.points[FF]
      }
    }
    class BF {
      constructor(FF) {
        this.limits = FF, this.yawOffset = 0, this.pitchOffset = 0, this.fB = 0, this.pointedAt = null
      }
      continueFrom(FF) {
        this.limits && (this.yawOffset = FF.yawOffset, this.pitchOffset = FF.pitchOffset, this.fB = FF.fB)
      }
      update(FF, cF) {
        const IF = this.limits;
        if (!IF) return;
        const KF = Number.isFinite(cF.Jm) ? cF.Jm : 0,
          sF = Number.isFinite(cF.Rm) ? cF.Rm : 0;
        if (cF.pointedAt) this.fB = 0, this.pointedAt = {
          heading: cF.pointedAt.heading,
          pitch: cF.pointedAt.pitch
        };
        else if (0 !== KF || 0 !== sF) this.fB = 0, this.yawOffset += KF, this.pitchOffset += sF;
        else {
          const cF = Math.max(0, this.fB + FF - 200) - Math.max(0, this.fB - 200);
          if (this.fB += FF, void 0 !== IF.returnMs && cF > 0) {
            const FF = IF.returnMs > 0 ? Math.exp(-3 * cF / IF.returnMs) : 0;
            this.yawOffset *= FF, this.pitchOffset *= FF
          }
        }
        this.clampOffsets(IF)
      }
      clampOffsets(FF) {
        if (FF.maxYaw >= 180) this.yawOffset = (0, sF.u)(0, this.yawOffset);
        else {
          const cF = (0, rF.j)(FF.maxYaw);
          this.yawOffset = Math.max(-cF, Math.min(cF, this.yawOffset))
        }
        const cF = (0, rF.j)(FF.maxPitch);
        this.pitchOffset = Math.max(-cF, Math.min(cF, this.pitchOffset))
      }
      apply(FF, cF) {
        this.pointedAt && this.limits && (this.yawOffset = (0, sF.u)(FF.heading, this.pointedAt.heading), this.pitchOffset = this.pointedAt.pitch - FF.pitch, this.pointedAt = null, this.clampOffsets(this.limits));
        const IF = (0, sF.f)(FF.pitch + this.pitchOffset);
        this.pitchOffset = IF - FF.pitch, cF.heading = (0, sF.s)(FF.heading + this.yawOffset), cF.pitch = IF
      }
      unapply(FF, cF) {
        cF.heading = (0, sF.s)(FF.heading - this.yawOffset), cF.pitch = (0, sF.f)(FF.pitch - this.pitchOffset)
      }
    }
    const JF = 1e-6;

    function SF(FF) {
      return Math.sqrt(FF[0] * FF[0] + FF[1] * FF[1] + FF[2] * FF[2])
    }

    function VF(FF, cF, IF, KF, sF) {
      const AF = sF * sF,
        uF = AF * sF;
      return (2 * uF - 3 * AF + 1) * FF + (uF - 2 * AF + sF) * cF + (-2 * uF + 3 * AF) * IF + (uF - AF) * KF
    }

    function tF(FF, cF, IF, KF, sF) {
      const AF = sF * sF;
      return (6 * AF - 6 * sF) * FF + (3 * AF - 4 * sF + 1) * cF + (-6 * AF + 6 * sF) * IF + (3 * AF - 2 * sF) * KF
    }

    function RF(FF, cF) {
      const IF = cF[0] - FF[0],
        KF = cF[1] - FF[1],
        sF = cF[2] - FF[2];
      return Math.sqrt(IF * IF + KF * KF + sF * sF)
    }

    function pF(FF, cF, IF, KF, sF, AF) {
      for (let uF = 0; uF < 3; uF++) AF[uF] = sF ? FF[uF] * KF : IF[uF] - cF[uF];
      return sF && function(FF, cF) {
        const IF = SF(FF);
        if (IF > cF) {
          const KF = cF / IF;
          FF[0] *= KF, FF[1] *= KF, FF[2] *= KF
        }
      }(AF, 3 * RF(cF, IF)), AF
    }

    function fF(FF, cF, IF, KF) {
      for (let sF = 0; sF < 3; sF++) KF[sF] = 6 * (cF[sF] - FF[sF]) - 2 * IF[sF];
      if (SF(KF) < JF)
        for (let sF = 0; sF < 3; sF++) KF[sF] = cF[sF] - FF[sF];
      return KF
    }

    function MF(FF, cF) {
      return [2 * cF[0] - FF[0], 2 * cF[1] - FF[1], 2 * cF[2] - FF[2]]
    }

    function eF(FF, cF, IF, KF, sF, AF, uF) {
      if (!AF && !uF) return 0;
      const iF = AF ? FF : 2 * cF - IF,
        bF = uF ? IF : 2 * cF - FF,
        oF = AF ? KF : sF,
        rF = uF ? sF : KF,
        GF = (cF - iF) / oF,
        kF = (bF - cF) / rF;
      if (GF * kF <= 0) return 0;
      const QF = (bF - iF) / (oF + rF),
        YF = 3 * Math.min(Math.abs(GF), Math.abs(kF));
      return Math.max(-YF, Math.min(YF, QF))
    }

    function DF(FF, cF, IF, KF, sF, AF, uF) {
      const {
        u: iF,
        segmentMs: bF
      } = FF;
      if (!FF.curved) return IF + (KF - IF) * iF;
      return VF(IF, eF(cF, IF, KF, FF.beforeMs, bF, AF, !0) * bF, KF, eF(IF, KF, sF, bF, FF.afterMs, !0, uF) * bF, iF)
    }

    function LF(FF) {
      return Math.abs(FF.pitch) >= sF.b
    }
    class CF {
      constructor(FF, cF, IF, KF, sF) {
        this.nodes = FF, this.prevNodes = IF, this.nextNodes = KF, this.tangents = void 0, this.derivative = [0, 0, 0], this.beforeAngles = {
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
        }, this.tangents = FF.map(((FF, IF) => this.nodeTangent(cF, sF, IF)))
      }
      sample(FF, cF, IF) {
        const {
          index: KF,
          toIndex: AF,
          segmentMs: uF,
          curved: iF
        } = FF, bF = this.fromAngles, oF = this.toAngles, rF = this.nodeAngles(KF, IF.position, cF, bF), GF = this.nodeAngles(AF, IF.position, cF, oF);
        if (uF > 0 && "aim" !== rF && "aim" !== GF && this.liveTangent(FF, bF)) return IF.heading = (0, sF.s)(bF.heading), void(IF.pitch = bF.pitch);
        if ("none" === rF && "none" === GF) return;
        !iF && uF > 0 && ("tangent" === rF && this.liveTangent(FF, bF), "tangent" === GF && this.liveTangent(FF, oF)), "none" === rF ? (0, sF.i)(oF, bF) : "none" === GF && (0, sF.i)(bF, oF);
        const kF = iF && FF.beforeIndex >= 0 && "none" !== this.nodeAngles(FF.beforeIndex, IF.position, cF, this.beforeAngles),
          QF = iF && FF.afterIndex >= 0 && "none" !== this.nodeAngles(FF.afterIndex, IF.position, cF, this.afterAngles),
          YF = (0, sF.x)(bF.heading, oF.heading),
          zF = DF(FF, kF ? (0, sF.x)(bF.heading, this.beforeAngles.heading) : 0, bF.heading, YF, QF ? (0, sF.x)(YF, this.afterAngles.heading) : 0, kF, QF);
        IF.heading = (0, sF.s)(zF), IF.pitch = (0, sF.f)(DF(FF, this.beforeAngles.pitch, bF.pitch, oF.pitch, this.afterAngles.pitch, kF, QF))
      }
      nodeAngles(FF, cF, IF, KF) {
        const sF = this.rawNodeAngles(FF, cF, IF, KF);
        return "none" !== sF && LF(KF) && !this.borrowHeading(this.prevNodes[FF], cF, IF, KF) && this.borrowHeading(this.nextNodes[FF], cF, IF, KF), sF
      }
      borrowHeading(FF, cF, IF, KF) {
        const sF = this.borrowedAngles;
        return !(FF < 0 || "none" === this.rawNodeAngles(FF, cF, IF, sF) || LF(sF)) && (KF.heading = sF.heading, !0)
      }
      rawNodeAngles(FF, cF, IF, KF) {
        const AF = this.nodes[FF].keyframe;
        if (AF.lookDirection) return (0, sF.m)(AF.lookDirection, KF), "aim";
        if (void 0 !== AF.lookAt) {
          const FF = IF(AF.lookAt);
          if (FF) return (0, sF.r)(cF, FF, KF), "aim"
        }
        const uF = this.tangents[FF];
        return uF ? ((0, sF.i)(uF, KF), "tangent") : "none"
      }
      liveTangent(FF, cF) {
        const IF = this.nodes[FF.index].position,
          KF = this.nodes[FF.toIndex].position,
          AF = this.derivative;
        for (let sF = 0; sF < 3; sF++) AF[sF] = tF(IF[sF], FF.fromTangent[sF], KF[sF], FF.toTangent[sF], FF.u);
        return SF(AF) > 1e-9 ? ((0, sF.m)(AF, cF), !0) : !(RF(IF, KF) < JF) && ((0, sF.m)(fF(IF, KF, FF.u < .5 ? FF.toTangent : FF.fromTangent, AF), cF), !0)
      }
      nodeTangent(FF, cF, IF) {
        var KF;
        const AF = FF[IF];
        if (SF(AF) > 1e-9) return (0, sF.m)(AF, {
          heading: 0,
          pitch: 0
        });
        const uF = null !== (KF = this.restDirectionTo(IF, IF + 1, FF, cF)) && void 0 !== KF ? KF : this.restDirectionTo(IF, IF - 1, FF, cF);
        return uF ? (0, sF.m)(uF, {
          heading: 0,
          pitch: 0
        }) : null
      }
      restDirectionTo(FF, cF, IF, KF) {
        const sF = this.nodes[FF],
          AF = this.nodes[cF];
        if (!AF || RF(sF.position, AF.position) < JF) return null;
        const [uF, iF] = cF > FF ? [sF, AF] : [AF, sF], bF = pF(IF[cF], uF.position, iF.position, iF.timeMs - uF.timeMs, KF, [0, 0, 0]);
        return fF(uF.position, iF.position, bF, [0, 0, 0])
      }
    }

    function xF(FF, cF) {
      const IF = FF.lookDirection || cF.lookDirection ? function(FF, cF) {
        if (!FF || !cF) return FF === cF;
        const IF = SF(FF),
          KF = SF(cF);
        return Math.hypot(FF[0] / IF - cF[0] / KF, FF[1] / IF - cF[1] / KF, FF[2] / IF - cF[2] / KF) < JF
      }(FF.lookDirection, cF.lookDirection) : (KF = FF.lookAt, sF = cF.lookAt, "object" !== typeof KF || "object" !== typeof sF ? KF === sF : RF(KF, sF) < JF);
      var KF, sF;
      return RF(FF.position, cF.position) < JF && FF.fov === cF.fov && IF
    }
    class aF {
      constructor(FF, cF, IF) {
        if (this.smooth = cF, this.nodes = void 0, this.velocities = void 0, this.prevNodes = void 0, this.nextNodes = void 0, this.prevGaps = void 0, this.nextGaps = void 0, this.loopMs = void 0, this.aim = void 0, this.segment = {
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
          }, 0 === FF.length) throw new Error("A camera path needs at least one keyframe");
        for (let AF = 1; AF < FF.length; AF++)
          if (!(FF[AF].timeMs > FF[AF - 1].timeMs)) throw new Error("Camera path keyframe times must strictly increase");
        this.nodes = FF.map((FF => {
          var cF;
          return {
            timeMs: FF.timeMs,
            position: [...FF.position],
            keyframe: FF,
            easing: (0, AF.m)(null !== (cF = FF.easing) && void 0 !== cF ? cF : "linear")
          }
        }));
        const KF = this.nodes[0],
          sF = this.nodes[this.nodes.length - 1],
          uF = IF && this.nodes.length > 1;
        uF && !xF(KF.keyframe, sF.keyframe) && this.nodes.push({
          ...KF,
          timeMs: sF.timeMs + (sF.timeMs - KF.timeMs) / (this.nodes.length - 1)
        }), this.loopMs = uF ? this.nodes[this.nodes.length - 1].timeMs - KF.timeMs : 0, this.prevNodes = this.nodes.map(((FF, cF) => this.neighbour(cF, -1))), this.nextNodes = this.nodes.map(((FF, cF) => this.neighbour(cF, 1))), this.prevGaps = this.prevNodes.map(((FF, cF) => FF >= 0 ? this.gapMs(cF, -1) : 0)), this.nextGaps = this.nextNodes.map(((FF, cF) => FF >= 0 ? this.gapMs(cF, 1) : 0)), this.velocities = this.nodes.map(((FF, cF) => {
          const IF = this.prevNodes[cF],
            KF = this.nextNodes[cF];
          return function(FF, cF, IF, KF, sF, AF) {
            if (AF[0] = 0, AF[1] = 0, AF[2] = 0, !FF && !IF) return AF;
            const uF = null !== FF && void 0 !== FF ? FF : MF(null !== IF && void 0 !== IF ? IF : cF, cF),
              iF = null !== IF && void 0 !== IF ? IF : MF(null !== FF && void 0 !== FF ? FF : cF, cF),
              bF = FF ? KF : sF,
              oF = IF ? sF : KF,
              rF = RF(uF, cF),
              GF = RF(cF, iF);
            if (rF < JF || GF < JF) return AF;
            const kF = Math.sqrt(rF),
              QF = Math.sqrt(GF),
              YF = (kF + QF) / (bF + oF);
            for (let zF = 0; zF < 3; zF++) {
              const FF = (cF[zF] - uF[zF]) / kF - (iF[zF] - uF[zF]) / (kF + QF) + (iF[zF] - cF[zF]) / QF;
              AF[zF] = FF * YF
            }
            return AF
          }(IF >= 0 ? this.nodes[IF].position : null, FF.position, KF >= 0 ? this.nodes[KF].position : null, this.prevGaps[cF], this.nextGaps[cF], [0, 0, 0])
        })), this.aim = new CF(this.nodes, this.velocities, this.prevNodes, this.nextNodes, cF)
      }
      sample(FF, cF, IF, KF) {
        const sF = this.findSegment(this.pathTime(FF));
        this.samplePosition(sF, KF.position), this.aim.sample(sF, cF, KF);
        const {
          beforeIndex: AF,
          afterIndex: uF
        } = sF;
        KF.fov = DF(sF, AF >= 0 ? this.fovAt(AF, IF) : 0, this.fovAt(sF.index, IF), this.fovAt(sF.toIndex, IF), uF >= 0 ? this.fovAt(uF, IF) : 0, AF >= 0, uF >= 0)
      }
      pathTime(FF) {
        const cF = this.nodes[0].timeMs;
        if (this.loopMs <= 0 || FF <= cF) return FF;
        const IF = FF - cF;
        return cF + IF - this.loopMs * Math.floor(IF / this.loopMs)
      }
      findSegment(FF) {
        const cF = this.nodes,
          IF = this.segment;
        let KF = IF.index;
        for (FF < cF[KF].timeMs && (KF = 0); KF < cF.length - 2 && cF[KF + 1].timeMs <= FF;) KF++;
        const sF = Math.min(KF + 1, cF.length - 1),
          uF = cF[sF].timeMs - cF[KF].timeMs;
        return IF.index = KF, IF.toIndex = sF, IF.segmentMs = uF, IF.u = uF > 0 ? (0, AF.l)((FF - cF[KF].timeMs) / uF, cF[KF].easing) : 1, IF.curved = this.smooth && uF > 0, IF.beforeIndex = this.prevNodes[KF], IF.afterIndex = this.nextNodes[sF], IF.beforeMs = this.prevGaps[KF], IF.afterMs = this.nextGaps[sF], IF
      }
      samplePosition(FF, cF) {
        const {
          fromTangent: IF,
          toTangent: KF,
          curved: sF
        } = FF, AF = this.nodes[FF.index].position, uF = this.nodes[FF.toIndex].position;
        pF(this.velocities[FF.index], AF, uF, FF.segmentMs, sF, IF), pF(this.velocities[FF.toIndex], AF, uF, FF.segmentMs, sF, KF);
        const iF = FF.u;
        for (let bF = 0; bF < 3; bF++) cF[bF] = sF ? VF(AF[bF], IF[bF], uF[bF], KF[bF], iF) : AF[bF] + (uF[bF] - AF[bF]) * iF
      }
      fovAt(FF, cF) {
        var IF;
        return null !== (IF = this.nodes[FF].keyframe.fov) && void 0 !== IF ? IF : cF
      }
      neighbour(FF, cF) {
        const IF = this.nodes.length - 1,
          KF = FF + cF;
        return KF >= 0 && KF <= IF ? KF : this.loopMs <= 0 || IF < 2 ? -1 : KF < 0 ? IF - 1 : 1
      }
      gapMs(FF, cF) {
        const IF = this.nodes.length - 1;
        if (1 === cF) {
          const cF = FF === IF ? 0 : FF;
          return this.nodes[cF + 1].timeMs - this.nodes[cF].timeMs
        }
        const KF = 0 === FF ? IF : FF;
        return this.nodes[KF].timeMs - this.nodes[KF - 1].timeMs
      }
    }

    function qF(FF, cF, IF) {
      return null !== IF && Number.isFinite(IF) ? (FF.set(cF, IF), IF) : FF.get(cF)
    }
    class PF {
      constructor(FF) {
        this.NG = FF, this.lastFeet = new Map, this.lastAimPoints = new Map, this.lastHeadings = new Map, this.lastPitches = new Map, this.lastLookHeadings = new Map, this.readFeet = void 0, this.readAimPoint = void 0, this.readFeet = cF => FF.getEntityPosition(cF), this.readAimPoint = cF => FF.getEntityAimPoint(cF)
      }
      aimPoint(FF) {
        return "string" !== typeof FF ? (0, bF.p)(FF, 3) ? FF : null : this.resolve(FF, this.readAimPoint, this.lastAimPoints)
      }
      currentAimPoint(FF) {
        const cF = "string" === typeof FF ? this.NG.getEntityAimPoint(FF) : FF;
        return cF && (0, bF.p)(cF, 3) ? cF : null
      }
      feetPosition(FF) {
        return this.resolve(FF, this.readFeet, this.lastFeet)
      }
      heading(FF) {
        const cF = qF(this.lastHeadings, FF, this.NG.getEntityHeading(FF));
        return void 0 !== cF ? cF : FF === this.NG.localPlayerId ? 0 : this.heading(this.NG.localPlayerId)
      }
      pitch(FF) {
        var cF;
        return null !== (cF = qF(this.lastPitches, FF, this.NG.getEntityPitch(FF))) && void 0 !== cF ? cF : 0
      }
      lookHeading(FF) {
        var cF;
        return null !== (cF = qF(this.lastLookHeadings, FF, this.NG.getEntityLookHeading(FF))) && void 0 !== cF ? cF : this.heading(FF)
      }
      resolve(FF, cF, IF) {
        const KF = cF(FF);
        let sF = IF.get(FF);
        return KF && (0, bF.p)(KF, 3) ? (sF || (sF = [0, 0, 0], IF.set(FF, sF)), sF[0] = KF[0], sF[1] = KF[1], sF[2] = KF[2], sF) : sF || (FF === this.NG.localPlayerId ? null : this.resolve(this.NG.localPlayerId, cF, IF))
      }
    }
    const TF = 20 * Math.PI / 180,
      dF = Math.cos(TF);
    class XF {
      constructor() {
        this.distance = -1, this.nearest = new Float64Array(8).fill(1 / 0), this.nearestDir = new Float64Array(24), this.slice = 0, this.sliceLeftMs = 50
      }
      update(FF, cF, IF, KF) {
        this.advance(KF);
        const sF = this.slice;
        FF < cF && (FF < this.nearest[sF] || !this.holdsAlong(sF, IF)) && (this.nearest[sF] = FF, this.nearestDir.set(IF, 3 * sF));
        let AF = Math.min(FF, cF);
        for (let bF = 0; bF < 8; bF++) this.nearest[bF] < AF && this.holdsAlong(bF, IF) && (AF = this.nearest[bF]);
        const uF = this.distance,
          iF = uF < 0 || AF <= uF ? AF : AF + (uF - AF) * Math.exp(-KF / 150);
        return cF - iF < .001 ? (this.reset(), cF) : (this.distance = iF, iF)
      }
      reset() {
        this.distance = -1, this.clearHold()
      }
      vy(FF) {
        this.distance = FF.distance, this.nearest.set(FF.nearest), this.nearestDir.set(FF.nearestDir), this.slice = FF.slice, this.sliceLeftMs = FF.sliceLeftMs
      }
      clearHold() {
        this.nearest.fill(1 / 0), this.slice = 0, this.sliceLeftMs = 50
      }
      holdsAlong(FF, cF) {
        const IF = 3 * FF;
        return cF[0] * this.nearestDir[IF] + cF[1] * this.nearestDir[IF + 1] + cF[2] * this.nearestDir[IF + 2] >= dF
      }
      advance(FF) {
        if (FF >= 400) this.clearHold();
        else
          for (this.sliceLeftMs -= FF; this.sliceLeftMs <= 0;) this.slice = (this.slice + 1) % 8, this.nearest[this.slice] = 1 / 0, this.sliceLeftMs += 50
      }
    }

    function yF(FF) {
      return {
        heading: FF.heading,
        pitch: FF.pitch
      }
    }

    function lF(FF, cF) {
      Number.isFinite(FF.heading) && Number.isFinite(FF.pitch) || (0, sF.i)(cF, FF)
    }

    function HF(FF, cF, IF, KF, AF) {
      if (cF) return void(0, sF.m)(cF, AF);
      const uF = KF.aimPoint(IF);
      uF && (0, sF.r)(FF, uF, AF)
    }
    class OF {
      constructor(FF, cF, IF, KF) {
        this.settings = FF, this.NG = cF, this.targets = IF, this.base = void 0, this.base = yF(KF)
      }
      update(FF, cF, IF) {
        var KF;
        const sF = this.settings;
        (0, bF.g)(sF.position, IF.position), HF(sF.position, sF.lookDirection, null !== (KF = sF.lookAt) && void 0 !== KF ? KF : this.NG.localPlayerId, this.targets, this.base), cF.apply(this.base, IF), IF.fov = QF(sF, this.NG)
      }
      continueFrom(FF) {
        FF instanceof OF && (0, sF.i)(FF.base, this.base)
      }
      reset(FF) {
        lF(this.base, FF)
      }
    }
    class UF {
      constructor(FF, cF, IF, KF) {
        this.settings = FF, this.NG = cF, this.targets = IF, this.base = void 0, this.goal = void 0, this.lastFeet = [0, 0, 0], this.foundFeet = !1, this.smoothed = [0, 0, 0], this.TB = [0, 0, 0], this.started = !1, this.pull = new XF, this.toCamera = [0, 0, 0], this.aimOrigin = [0, 0, 0], this.eyeHeading = NaN, this.eyePitch = NaN, this.base = yF(KF), this.goal = [...KF.position]
      }
      update(FF, cF, IF) {
        var KF, AF;
        const uF = this.settings,
          iF = null !== (KF = uF.target) && void 0 !== KF ? KF : this.NG.localPlayerId,
          oF = this.targets.feetPosition(iF),
          rF = "eye" === uF.anchor;
        let GF = !1;
        var kF;
        oF && (GF = this.foundFeet && RF(this.lastFeet, oF) > 32 + .1 * FF, (0, bF.g)(oF, this.lastFeet), this.foundFeet = !0, this.placeGoal(null !== (kF = rF ? this.targets.aimPoint(iF) : null) && void 0 !== kF ? kF : oF, iF));
        const zF = null !== (AF = uF.smoothMs) && void 0 !== AF ? AF : 0;
        !this.started || zF < 1 || GF ? ((0, bF.g)(this.goal, this.smoothed), this.TB.fill(0), this.started = !0) : YF(this.smoothed, this.TB, this.goal, zF, FF), GF && this.pull.reset(), (0, bF.g)(this.smoothed, IF.position);
        const BF = !0 === uF.avoidTerrain ? this.pullIn(iF, FF, IF) : 1;
        let JF = this.goal;
        if ("target" === uF.offsetSpace) JF = IF.position;
        else if (BF < 1) {
          JF = this.aimOrigin;
          for (let FF = 0; FF < 3; FF++) JF[FF] = IF.position[FF] + (this.goal[FF] - this.smoothed[FF]) * BF
        }
        if (rF && !uF.lookDirection && void 0 === uF.lookAt) {
          const cF = this.targets.lookHeading(iF),
            IF = this.targets.pitch(iF),
            KF = 1 - Math.exp(-FF / 50),
            AF = (0, sF.s)(this.eyeHeading + (0, sF.u)(this.eyeHeading, cF) * KF),
            uF = this.eyePitch + (IF - this.eyePitch) * KF,
            bF = iF !== this.NG.localPlayerId && Number.isFinite(AF) && Number.isFinite(uF) && !GF;
          this.eyeHeading = bF ? AF : (0, sF.s)(cF), this.eyePitch = bF ? uF : IF, this.base.heading = this.eyeHeading, this.base.pitch = this.eyePitch
        } else {
          var SF;
          this.eyeHeading = NaN, this.eyePitch = NaN, HF(JF, uF.lookDirection, null !== (SF = uF.lookAt) && void 0 !== SF ? SF : iF, this.targets, this.base)
        }
        cF.apply(this.base, IF), IF.fov = QF(uF, this.NG)
      }
      continueFrom(FF) {
        FF instanceof UF && (0, KF.s)(FF.settings.target, this.settings.target) && ((0, sF.i)(FF.base, this.base), (0, bF.g)(FF.goal, this.goal), (0, bF.g)(FF.lastFeet, this.lastFeet), this.foundFeet = FF.foundFeet, (0, bF.g)(FF.smoothed, this.smoothed), (0, bF.g)(FF.TB, this.TB), this.started = FF.started, this.eyeHeading = FF.eyeHeading, this.eyePitch = FF.eyePitch, !0 === FF.settings.avoidTerrain && this.pull.vy(FF.pull))
      }
      reset(FF) {
        lF(this.base, FF), this.TB.fill(0), this.started = !1, this.pull.reset(), this.eyeHeading = NaN, this.eyePitch = NaN
      }
      pullIn(FF, cF, IF) {
        const KF = this.targets.aimPoint(FF),
          sF = IF.position,
          AF = KF ? RF(KF, sF) : NaN;
        if (!KF || !(AF > 0)) return this.pull.reset(), 1;
        const uF = this.toCamera;
        for (let bF = 0; bF < 3; bF++) uF[bF] = (sF[bF] - KF[bF]) / AF;
        const iF = this.pull.update(function(FF, cF, IF, KF) {
          const sF = FF.raycastTerrain(cF, IF, KF);
          return null !== sF && Number.isFinite(sF) ? Math.min(KF, Math.max(0, sF - .2)) : KF
        }(this.NG, KF, uF, AF), AF, uF, cF);
        if (iF >= AF) return 1;
        for (let bF = 0; bF < 3; bF++) sF[bF] = KF[bF] + uF[bF] * iF;
        return iF / AF
      }
      placeGoal(FF, cF) {
        const IF = this.settings.offset;
        let KF = IF[0],
          sF = IF[2];
        if ("target" === this.settings.offsetSpace) {
          const FF = this.targets.heading(cF),
            AF = Math.cos(FF),
            uF = Math.sin(FF);
          KF = IF[0] * AF + IF[2] * uF, sF = -IF[0] * uF + IF[2] * AF
        }
        this.goal[0] = FF[0] + KF, this.goal[1] = FF[1] + IF[1], this.goal[2] = FF[2] + sF
      }
    }
    class hF {
      constructor(FF, cF, IF, KF) {
        var sF, AF;
        this.settings = FF, this.NG = cF, this.sampler = void 0, this.base = void 0, this.resolveTarget = void 0, this.elapsedMs = 0, this.sampler = FF.keyframes.length > 0 ? new aF(FF.keyframes, null === (sF = FF.smooth) || void 0 === sF || sF, null !== (AF = FF.loop) && void 0 !== AF && AF) : null, this.base = (0, bF.f)(KF, (0, bF.i)()), this.resolveTarget = FF => IF.aimPoint(FF)
      }
      update(FF, cF, IF) {
        this.elapsedMs += FF;
        const KF = QF(this.settings, this.NG);
        this.sampler ? this.sampler.sample(this.elapsedMs, this.resolveTarget, KF, this.base) : this.base.fov = KF, (0, bF.g)(this.base.position, IF.position), IF.fov = this.base.fov, cF.apply(this.base, IF)
      }
      continueFrom(FF) {
        FF instanceof hF && (0, KF.s)(FF.settings.keyframes, this.settings.keyframes) && (this.elapsedMs = FF.elapsedMs, (0, bF.f)(FF.base, this.base))
      }
      reset(FF) {
        lF(this.base, FF), Number.isFinite(this.elapsedMs) || (this.elapsedMs = 0)
      }
    }

    function mF(FF, cF) {
      return (0, KF.v)(FF, cF)
    }
    class nF {
      constructor(FF, cF, IF) {
        var KF;
        this.settings = FF, this.NG = cF, this.pose = void 0, this.lastGoodPose = void 0, this.look = void 0, this.targets = void 0, this.mode = void 0, this.warnedNonFinite = !1;
        const sF = null !== IF && IF.settings.mode === FF.mode,
          AF = sF ? IF.pose : cF.getDefaultPose();
        this.pose = (0, bF.f)(AF, (0, bF.i)()), this.lastGoodPose = (0, bF.f)(sF ? IF.lastGoodPose : AF, (0, bF.i)()), this.look = new BF(FF.playerLook), this.targets = null !== (KF = null === IF || void 0 === IF ? void 0 : IF.targets) && void 0 !== KF ? KF : new PF(cF);
        const uF = (0, bF.f)(AF, (0, bF.i)());
        sF && IF.look.unapply(uF, uF), this.mode = function(FF, cF, IF, KF) {
          switch (FF.mode) {
            case "fixed":
              return new OF(FF, cF, IF, KF);
            case "follow":
              return new UF(FF, cF, IF, KF);
            case "path":
              return new hF(FF, cF, IF, KF);
            case "frame":
              return new zF(FF, cF, IF, KF)
          }
        }(FF, cF, this.targets, uF), sF && (this.look.continueFrom(IF.look), this.mode.continueFrom(IF.mode))
      }
      update(FF, cF) {
        return this.look.update(FF, cF), this.mode.update(FF, this.look, this.pose), (0, bF.m)(this.pose) ? (0, bF.f)(this.pose, this.lastGoodPose) : (this.warnedNonFinite || (console.warn("Scripted camera produced a non-finite pose; holding the last good one"), this.warnedNonFinite = !0), (0, bF.f)(this.lastGoodPose, this.pose), this.mode.reset((0, bF.m)(this.lastGoodPose) ? this.lastGoodPose : this.NG.getDefaultPose())), this.pose
      }
    }

    function ZF(FF) {
      return [0, 0, FF[2], FF[3]]
    }
    class jF {
      constructor(FF) {
        this.NG = FF, this.settings = {
          mode: "default"
        }, this.pending = null, this.fade = new iF, this.shot = null, this.blend = null, this.mixed = (0, bF.i)(), this.output = (0, bF.i)(), this.hasOutput = !1, this.loadingPositions = [], this.loadingSlots = Array.from({
          length: 3
        }, (() => [0, 0, 0]))
      }
      setSettings(FF) {
        const cF = (0, oF.b)(FF);
        if ((0, KF.s)(cF, this.pending ? this.pending.settings : this.settings)) return;
        const IF = mF(this.settings, cF);
        if (void 0 !== cF.transition && !IF) return this.pending = {
          settings: cF,
          shot: "default" === cF.mode ? null : new nF(cF, this.NG, null)
        }, void this.fade.fadeOut(cF.transition);
        const sF = null !== this.pending;
        this.pending = null, !sF && IF || this.fade.fadeIn(KF.n.minTransitionFadeMs), this.show(cF, !1)
      }
      show(FF, cF) {
        var IF, sF;
        if ((0, KF.s)(FF, this.settings)) return;
        const uF = !cF && mF(this.settings, FF);
        this.settings = FF;
        const iF = null !== this.blend && this.blend.elapsedMs > 0,
          oF = (0, bF.f)(this.hasOutput ? this.output : this.NG.getDefaultPose(), (0, bF.i)());
        if (this.shot = "default" === FF.mode ? null : new nF(FF, this.NG, cF ? null : this.shot), uF) return;
        const rF = cF || !this.shot && !this.hasOutput ? 0 : null !== (IF = FF.blendInMs) && void 0 !== IF ? IF : 0;
        if (rF <= 0) return void(this.blend = null);
        const GF = (0, AF.m)(null !== (sF = FF.blendEasing) && void 0 !== sF ? sF : "easeInOut");
        this.blend = {
          from: oF,
          fromScripted: this.hasOutput,
          headingDelta: NaN,
          elapsedMs: 0,
          durationMs: rF,
          easing: iF ? ZF(GF) : GF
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
      update(FF, cF) {
        const IF = Number.isFinite(FF) && FF > 0 ? FF : 0;
        if (this.fade.advance(IF) && null !== this.pending) {
          const {
            settings: FF
          } = this.pending;
          this.pending = null, this.show(FF, !0)
        }
        this.loadingPositions.length = 0;
        const KF = this.pending;
        if (null !== KF && void 0 !== KF && KF.shot) {
          const FF = "path" === KF.settings.mode ? 0 : IF;
          this.noteLoadingPosition(KF.shot.update(FF, bF.c).position)
        }
        if (!this.isActive()) return this.hasOutput = !1, null;
        const uF = this.shot ? this.shot.update(IF, cF) : this.NG.getDefaultPose();
        this.shot && this.noteLoadingPosition(uF.position);
        const iF = this.blend;
        if (!iF) return this.writeOutput(uF);
        iF.elapsedMs += IF;
        const oF = Math.min(1, iF.elapsedMs / iF.durationMs);
        if (iF.headingDelta = Number.isFinite(iF.headingDelta) ? (0, sF.x)(iF.headingDelta, uF.heading - iF.from.heading) : (0, sF.u)(iF.from.heading, uF.heading), (0, bF.q)(iF.from, uF, iF.headingDelta, (0, AF.l)(oF, iF.easing), this.mixed), oF >= 1) {
          if (this.blend = null, !this.shot) return this.hasOutput = !1, null
        } else iF.fromScripted && this.noteLoadingPosition(iF.from.position);
        return this.writeOutput(this.mixed)
      }
      noteLoadingPosition(FF) {
        if (FF.every(Number.isFinite)) {
          const cF = this.loadingPositions;
          cF.push((0, bF.g)(FF, this.loadingSlots[cF.length]))
        }
      }
      writeOutput(FF) {
        const cF = this.output;
        (0, bF.m)(FF) ? (0, bF.f)(FF, cF) : this.hasOutput || (0, bF.f)(this.NG.getDefaultPose(), cF), cF.pitch = (0, sF.f)(cF.pitch);
        const IF = this.NG.getDefaultFov(),
          AF = Number.isFinite(IF) && IF > 0 && IF < 180,
          uF = AF ? Math.min(KF.n.minFov, IF) : KF.n.minFov,
          iF = AF ? Math.max(KF.n.maxFov, IF) : KF.n.maxFov;
        return cF.fov = Number.isFinite(cF.fov) ? Math.min(iF, Math.max(uF, cF.fov)) : iF, this.hasOutput = !0, cF
      }
    }
  },
  42214: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => sF,
      f: () => iF,
      g: () => uF,
      i: () => AF,
      m: () => oF,
      p: () => bF,
      q: () => rF
    });
    var KF = IF(39724);
    const sF = {
      Jm: 0,
      Rm: 0
    };

    function AF() {
      return {
        position: [0, 0, 0],
        heading: 0,
        pitch: 0,
        fov: 0
      }
    }

    function uF(FF, cF) {
      return cF[0] = FF[0], cF[1] = FF[1], cF[2] = FF[2], cF
    }

    function iF(FF, cF) {
      return uF(FF.position, cF.position), cF.heading = FF.heading, cF.pitch = FF.pitch, cF.fov = FF.fov, cF
    }

    function bF(FF, cF) {
      return Array.isArray(FF) && FF.length === cF && FF.every(Number.isFinite)
    }

    function oF(FF) {
      return bF(FF.position, 3) && Number.isFinite(FF.heading) && Number.isFinite(FF.pitch) && Number.isFinite(FF.fov)
    }

    function rF(FF, cF, IF, sF, AF) {
      for (let KF = 0; KF < 3; KF++) AF.position[KF] = FF.position[KF] + (cF.position[KF] - FF.position[KF]) * sF;
      return AF.heading = (0, KF.s)(FF.heading + IF * sF), AF.pitch = FF.pitch + (cF.pitch - FF.pitch) * sF, AF.fov = FF.fov + (cF.fov - FF.fov) * sF, AF
    }
  },
  42242: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => MF,
      e: () => QF
    });
    var KF = IF(42234),
      sF = IF(42214);
    const AF = KF.h,
      uF = KF.o,
      iF = KF.j;

    function bF(FF, cF, IF, KF) {
      return Number.isFinite(FF) ? Math.min(IF, Math.max(cF, FF)) : KF
    }

    function oF(FF, cF, IF) {
      return void 0 !== FF && Number.isFinite(FF) ? Math.min(IF, Math.max(cF, FF)) : void 0
    }

    function rF(FF) {
      const cF = KF.n.maxCoordinate;
      return [Math.min(cF, Math.max(-cF, FF[0])), Math.min(cF, Math.max(-cF, FF[1])), Math.min(cF, Math.max(-cF, FF[2]))]
    }

    function GF(FF) {
      return "string" === typeof FF ? FF : (0, sF.p)(FF, 3) ? rF(FF) : void 0
    }
    const kF = new RegExp(KF.q);

    function QF(FF) {
      return "string" === typeof FF && kF.test(FF)
    }

    function YF(FF) {
      const cF = [];
      if (!Array.isArray(FF)) return cF;
      for (const IF of FF.slice(0, KF.n.maxFrameTargets)) {
        const FF = GF(IF);
        void 0 === FF || "string" === typeof FF && !QF(FF) || cF.push(FF)
      }
      return cF
    }

    function zF(FF) {
      if (!(0, sF.p)(FF, 3)) return;
      const cF = Math.max(Math.abs(FF[0]), Math.abs(FF[1]), Math.abs(FF[2])),
        IF = Math.hypot(FF[0] / cF, FF[1] / cF, FF[2] / cF);
      return 0 === cF || cF * IF < KF.n.minDirectionLength ? void 0 : [FF[0] / cF / IF, FF[1] / cF / IF, FF[2] / cF / IF]
    }

    function BF(FF) {
      if (void 0 !== FF) return "string" === typeof FF ? AF.includes(FF) ? FF : void 0 : (0, sF.p)(FF, 4) ? [bF(FF[0], 0, 1, 0), bF(FF[1], KF.n.minEasingY, KF.n.maxEasingY, 0), bF(FF[2], 0, 1, 1), bF(FF[3], KF.n.minEasingY, KF.n.maxEasingY, 1)] : "linear"
    }

    function JF(FF) {
      if (FF) return {
        maxYaw: bF(FF.maxYaw, 0, KF.n.maxPlayerLook, 0),
        maxPitch: bF(FF.maxPitch, 0, KF.n.maxPlayerLook, 0),
        returnMs: oF(FF.returnMs, 0, KF.n.maxReturnMs)
      }
    }
    const SF = new RegExp(KF.b);

    function VF(FF) {
      var cF;
      if ("object" !== typeof FF || null === FF) return;
      const IF = KF.n.maxTransitionMs,
        sF = KF.n.minTransitionFadeMs;
      return {
        colour: "string" === typeof FF.colour && SF.test(FF.colour) ? FF.colour : KF.d,
        outMs: bF(FF.outMs, sF, IF, sF),
        holdMs: bF(null !== (cF = FF.holdMs) && void 0 !== cF ? cF : 0, 0, IF, 0),
        inMs: bF(FF.inMs, sF, IF, sF)
      }
    }

    function tF(FF) {
      return !0 === FF || void 0
    }

    function RF(FF) {
      if ("object" !== typeof FF || null === FF) return !1;
      const cF = FF.lookAt;
      return Number.isFinite(FF.timeMs) && (0, sF.p)(FF.position, 3) && (void 0 === cF || "string" === typeof cF || (0, sF.p)(cF, 3))
    }

    function pF(FF) {
      return {
        ...FF,
        timeMs: bF(FF.timeMs, 0, KF.n.maxPathMs, 0),
        position: rF(FF.position),
        lookAt: GF(FF.lookAt),
        lookDirection: zF(FF.lookDirection),
        fov: oF(FF.fov, KF.n.minFov, KF.n.maxFov),
        easing: BF(FF.easing)
      }
    }

    function fF(FF) {
      const cF = [];
      if (!Array.isArray(FF)) return cF;
      for (const IF of FF.slice(0, KF.n.maxKeyframes)) {
        if (!RF(IF)) continue;
        const FF = pF(IF);
        (0 === cF.length || FF.timeMs > cF[cF.length - 1].timeMs) && cF.push(FF)
      }
      return cF
    }

    function MF(FF) {
      if ("object" !== typeof FF || null === FF) return {
        mode: "default"
      };
      const cF = {
          blendInMs: oF(FF.blendInMs, 0, KF.n.maxBlendInMs),
          blendEasing: BF(FF.blendEasing),
          transition: VF(FF.transition),
          letterbox: tF(FF.letterbox),
          hideHud: tF(FF.hideHud)
        },
        IF = {
          mode: "default",
          ...cF
        };
      if ("default" === FF.mode || "fixed" === FF.mode && !(0, sF.p)(FF.position, 3)) return IF;
      const AF = {
        ...cF,
        fov: oF(FF.fov, KF.n.minFov, KF.n.maxFov),
        playerFacing: (kF = FF.playerFacing, uF.includes(kF) ? kF : void 0),
        playerLook: JF(FF.playerLook)
      };
      var kF, QF, SF;
      switch (FF.mode) {
        case "fixed":
          return {
            ...FF, ...AF, position: rF(FF.position), lookAt: GF(FF.lookAt), lookDirection: zF(FF.lookDirection)
          };
        case "follow":
          return {
            ...FF, ...AF, target: "string" === typeof FF.target ? FF.target : void 0, anchor: (SF = FF.anchor, iF.includes(SF) ? SF : void 0), lookAt: GF(FF.lookAt), offset: (QF = FF.offset, Array.isArray(QF) ? [bF(QF[0], -KF.n.maxOffset, KF.n.maxOffset, 0), bF(QF[1], -KF.n.maxOffset, KF.n.maxOffset, 0), bF(QF[2], -KF.n.maxOffset, KF.n.maxOffset, 0)] : [0, 0, 0]), lookDirection: zF(FF.lookDirection), smoothMs: oF(FF.smoothMs, 0, KF.n.maxSmoothMs)
          };
        case "path":
          return {
            ...FF, ...AF, keyframes: fF(FF.keyframes)
          };
        case "frame":
          return {
            ...FF, ...AF, targets: YF(FF.targets), viewHeading: oF(FF.viewHeading, -KF.n.maxFrameHeading, KF.n.maxFrameHeading), viewElevation: oF(FF.viewElevation, 0, KF.n.maxFrameElevation), padding: oF(FF.padding, 0, KF.n.maxFrameDistance), closestDistance: oF(FF.closestDistance, 0, KF.n.maxFrameDistance), furthestDistance: oF(FF.furthestDistance, 0, KF.n.maxFrameDistance), smoothMs: oF(FF.smoothMs, 0, KF.n.maxSmoothMs)
          };
        default:
          return IF
      }
    }
  },
  42267: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => KF
    });
    const KF = {
      message: [{
        translationKey: "general:bunnyHoppingDisabled"
      }],
      timeoutLength: 2e3,
      type: "Error"
    }
  },
  42147: (FF, cF, IF) => {
    function KF(FF, cF) {
      return cF.set(FF), cF
    }
    IF.d(cF, {
      c: () => KF
    })
  },
  42144: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => uF
    });
    var KF = IF(3825),
      sF = IF.n(KF);
    const AF = [1, 1, 1];

    function uF(FF) {
      if (!FF) return [...AF];
      try {
        const [cF, IF, KF] = sF()(FF).rgb().array();
        return [cF / 255, IF / 255, KF / 255]
      } catch (cF) {
        return console.warn(`Invalid groundArrowPath colour "${FF}":`, cF), [...AF]
      }
    }
  },
  42264: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => iF,
      g: () => oF,
      i: () => bF
    });
    var KF = IF(954),
      sF = IF(4569);
    const AF = /\/textures\/skyBoxes\/(space_blue|space_lightblue|space_red_2|space_white)\/(_[np][xyz]\.jpg)$/,
      uF = 512;

    function iF(FF) {
      var cF;
      const IF = Math.min(screen.width, screen.height) * (null !== (cF = (0, KF.d)()) && void 0 !== cF ? cF : (0, sF.o)());
      return Math.max(window.innerHeight * (0, sF.o)(), IF) / (0, sF.s)(FF)
    }

    function bF(FF, cF, IF) {
      return cF / (2 * Math.tan(IF / 2)) > uF ? FF : oF(FF)
    }

    function oF(FF) {
      return FF.map((FF => FF.replace(AF, "/textures/skyBoxes/$1/1024/$2")))
    }
  },
  41983: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => oF,
      g: () => rF,
      j: () => GF
    });
    const KF = "waterEnter",
      sF = "waterDive",
      AF = "waterSwim",
      uF = "waterUnder",
      iF = "waterMove",
      bF = "waterBubble",
      oF = [uF, iF],
      rF = [KF, sF, AF, bF, ...oF];
    class GF {
      constructor(FF) {
        this.host = FF, this.primed = !1, this.bodyIn = !1, this.eyeIn = !1, this.outSinceMs = -1 / 0, this.outY = 0, this.outPeak = -1 / 0, this.outLanded = !1, this.floorMs = -1 / 0, this.floorY = 0, this.lastSplashMs = -1 / 0, this.swum = 0, this.eyeOutSinceMs = -1 / 0, this.eyeInSinceMs = 1 / 0, this.looping = !1, this.loopQuietSinceMs = 1 / 0, this.speed = 0, this.speedMs = -1 / 0, this.moveLevel = 0, this.moveMs = -1 / 0, this.nextBubbleMs = 1 / 0, this.prevHspeed = 0
      }
      mG(FF) {
        const cF = FF.eligible && FF.bodyInWater,
          IF = FF.eligible && FF.eyeInWater;
        this.primed || (this.primed = !0, this.bodyIn = cF, this.outSinceMs = cF ? 1 / 0 : -1 / 0, this.left(FF.y, !1)), cF !== this.bodyIn ? (this.bodyIn = cF, cF ? this.enter(FF) : (this.outSinceMs = FF.nowMs, this.left(FF.y, FF.onGround || FF.nowMs - this.floorMs <= 500 && FF.y - this.floorY <= 1.5))) : cF || (FF.jumped && this.left(FF.y, !1), FF.y > this.outPeak && (this.outPeak = FF.y), this.outLanded ||= FF.onGround), cF && FF.onGround && (this.floorMs = FF.nowMs, this.floorY = FF.y), cF && !FF.onGround && FF.hspeed >= 1 && FF.wr > 0 && (this.swum += FF.wr, this.swum >= 3 && (this.swum = 0, this.host.play(AF, .1, .9 + .2 * this.host.random()))), this.swimSpeed(FF, cF), this.eye(IF, cF, FF.nowMs), this.prevHspeed = Number.isFinite(FF.hspeed) ? FF.hspeed : 0
      }
      reset() {
        if (this.looping) {
          for (const FF of oF) this.host.stopLoop(FF);
          this.looping = !1
        }
        this.eyeIn = !1, this.host.muffle(!1), this.primed = !1, this.bodyIn = !1, this.swum = 0, this.loopQuietSinceMs = 1 / 0, this.eyeOutSinceMs = -1 / 0, this.eyeInSinceMs = 1 / 0, this.outPeak = -1 / 0, this.outLanded = !1, this.floorMs = -1 / 0, this.speed = 0, this.speedMs = -1 / 0, this.moveLevel = 0, this.moveMs = -1 / 0, this.nextBubbleMs = 1 / 0, this.prevHspeed = 0
      }
      left(FF, cF) {
        this.outY = FF, this.outPeak = FF, this.outLanded = cF
      }
      enter(FF) {
        const cF = FF.nowMs - this.outSinceMs;
        this.outSinceMs = 1 / 0;
        const IF = cF >= 1e3,
          AF = this.outLanded || this.outPeak - this.outY >= 1;
        (IF || AF) && (this.swum = 0);
        const uF = FF.nowMs - this.lastSplashMs;
        if (FF.jumped || !IF && !AF || !(uF >= 500)) return;
        const iF = -Math.min(FF.KU, FF.prevVy),
          bF = IF ? Math.max(iF, Math.min(.5 * Math.max(FF.hspeed, this.prevHspeed), 14)) : iF;
        if (!(bF >= 2)) return;
        this.lastSplashMs = FF.nowMs;
        const oF = uF >= 1e3 ? 1 : .5,
          rF = this.host.random();
        bF >= 15 ? this.host.play(sF, oF * (.35 + .25 * Math.min(1, (bF - 15) / 9)), .92 + .08 * rF) : this.host.play(KF, oF * (.1 + (bF - 2) / 13 * .3), .95 + .15 * rF)
      }
      swimSpeed(FF, cF) {
        if (!cF && !this.eyeIn) return this.speed = 0, void(this.speedMs = FF.nowMs);
        const IF = Math.max(FF.hspeed, .5 * Math.abs(FF.KU)),
          KF = Math.max(0, Math.min(1, (FF.nowMs - this.speedMs) / 250));
        this.speed += ((Number.isFinite(IF) ? IF : 0) - this.speed) * (Number.isNaN(KF) ? 1 : KF), this.speedMs = FF.nowMs
      }
      swimLayer(FF) {
        const cF = Math.max(0, Math.min(1, (this.speed - 1) / 4.5)),
          IF = .16 * cF * Math.sqrt(cF),
          KF = Math.abs(IF - this.moveLevel);
        !(KF >= .02 || KF > 0 && (IF <= 0 || IF >= .16)) || FF - this.moveMs < 300 || (this.moveLevel = IF, this.moveMs = FF, this.host.fadeLoop(iF, IF, 300))
      }
      eye(FF, cF, IF) {
        if (FF) {
          if (this.eyeOutSinceMs = -1 / 0, !this.eyeIn) {
            if (this.eyeInSinceMs === 1 / 0 && (this.eyeInSinceMs = IF), !(IF - this.eyeInSinceMs >= 200)) return;
            if (this.eyeIn = !0, this.host.muffle(!0), !this.looping) {
              for (const FF of oF) this.host.startLoop(FF);
              this.looping = !0
            }
            this.host.fadeLoop(uF, .06, 300), this.loopQuietSinceMs = 1 / 0, this.moveMs = -1 / 0, this.nextBubbleMs = IF + 1500 * (1 + this.host.random())
          }
          if (this.swimLayer(IF), IF >= this.nextBubbleMs) {
            this.nextBubbleMs = IF + 3e3 * (1 + 2 * this.host.random());
            const FF = .08 * (.5 + .5 * this.host.random());
            this.host.play(bF, FF, .75 + .6 * this.host.random())
          }
        } else {
          if (this.eyeInSinceMs = 1 / 0, this.eyeIn) return this.eyeOutSinceMs === -1 / 0 && (this.eyeOutSinceMs = IF), IF - this.eyeOutSinceMs >= (cF ? 1e3 : 150) ? (this.eyeIn = !1, this.host.muffle(!1), this.host.fadeLoop(uF, 0, 250), this.moveLevel > 0 && (this.host.fadeLoop(iF, 0, 250), this.moveLevel = 0), void(this.loopQuietSinceMs = IF)) : void this.swimLayer(IF);
          if (this.looping && IF - this.loopQuietSinceMs >= 3e3) {
            for (const FF of oF) this.host.stopLoop(FF);
            this.looping = !1, this.loopQuietSinceMs = 1 / 0
          }
        }
      }
    }
  },
  42136: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => sF
    });
    var KF = IF(879);

    function sF(FF, cF, IF, sF, AF, uF, iF, bF, oF, rF, GF) {
      const kF = KF.g.qG,
        QF = AF - IF;
      let YF = QF * (uF - sF);
      rF.fill(0, 0, YF);
      for (let KF = Math.floor((bF - 1) / kF);
        (KF + 1) * kF > iF; KF--) {
        const zF = KF * kF;
        for (let BF = Math.floor(IF / kF); BF * kF < AF; BF++) {
          const JF = BF * kF,
            SF = Math.max(IF - JF, 0),
            VF = Math.min(AF - JF, kF);
          for (let AF = Math.floor(sF / kF); AF * kF < uF; AF++) {
            const tF = FF(BF, KF, AF);
            if (!tF) continue;
            const RF = AF * kF,
              pF = Math.max(sF - RF, 0),
              fF = Math.min(uF - RF, kF),
              MF = tF.bY,
              eF = tF.YQ,
              DF = eF.data;
            for (let FF = Math.min(bF - 1 - zF, kF - 1); FF >= Math.max(iF - zF, 0); FF--) {
              const KF = MF[FF],
                AF = KF === cF;
              if (AF || 0 !== oF[KF]) {
                for (let cF = SF; cF < VF; cF++)
                  for (let uF = pF; uF < fF; uF++) {
                    const iF = (RF + uF - sF) * QF + JF + cF - IF;
                    if (0 !== rF[iF]) continue;
                    const bF = AF ? DF[eF.index(cF, FF, uF)] : KF;
                    0 !== oF[bF] && (rF[iF] = bF, GF[iF] = zF + FF, YF--)
                  }
                if (0 === YF) return
              }
            }
          }
        }
      }
    }
  },
  36175: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => AF,
      d: () => iF,
      g: () => uF,
      h: () => sF,
      i: () => KF
    });
    const KF = {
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
      sF = "/textures/dayNight/sun.png",
      AF = "/textures/dayNight/moon.png",
      uF = "/textures/dayNight/stars",
      iF = ["_px.png", "_py.png", "_pz.png", "_nx.png", "_ny.png", "_nz.png"]
  },
  41499: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => bF,
      d: () => AF,
      g: () => iF,
      i: () => uF,
      m: () => oF
    });
    const KF = 64,
      sF = 8e3,
      AF = 20,
      uF = 10,
      iF = 5e3,
      bF = iF + 3e3;

    function oF(FF, cF) {
      const IF = JSON.stringify(cF);
      return 0 === FF.length || FF.length > KF || IF.length > sF ? (console.error(`Not sending game message ${JSON.stringify(FF.slice(0,KF))}: its type must be 1-${KF} characters and its data's JSON at most ${sF} (${IF.length})`), null) : {
        Sb: FF,
        Vb: IF
      }
    }
  },
  42280: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => AF,
      f: () => iF
    });
    var KF = IF(450),
      sF = IF(5791);
    const AF = new Set(sF.q),
      uF = new Map;

    function iF(FF, cF) {
      let IF = uF.get(cF);
      void 0 === IF && (IF = new Map, uF.set(cF, IF));
      let sF = IF.get(FF);
      return void 0 === sF && (sF = `${FF}${(0,KF.E)(cF)}`, IF.set(FF, sF)), sF
    }
  },
  42234: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => GF,
      d: () => kF,
      h: () => KF,
      j: () => sF,
      n: () => oF,
      o: () => AF,
      q: () => rF,
      s: () => bF,
      v: () => iF
    });
    const KF = ["linear", "easeIn", "easeOut", "easeInOut"],
      sF = ["feet", "eye"],
      AF = ["movement", "camera", "cursor"],
      uF = ["targets", "playerFacing", "blendInMs", "blendEasing", "transition", "letterbox", "hideHud"];

    function iF(FF, cF) {
      return bF(FF, cF, uF)
    }

    function bF(FF, cF) {
      let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      if (FF === cF || Number.isNaN(FF) && Number.isNaN(cF)) return !0;
      if ("object" !== typeof FF || "object" !== typeof cF || null === FF || null === cF || Array.isArray(FF) !== Array.isArray(cF)) return !1;
      const KF = FF,
        sF = cF;
      for (const AF of new Set([...Object.keys(KF), ...Object.keys(sF)]))
        if (!IF.includes(AF) && !bF(KF[AF], sF[AF])) return !1;
      return !0
    }
    const oF = {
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
      rF = "^-[1-9][0-9]*$",
      GF = "^#[0-9a-fA-F]{6}$",
      kF = "#000000"
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);