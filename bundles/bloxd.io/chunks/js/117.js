export const id = 117;
export const ids = [117];
export const modules = {
  42812: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => Sb,
      h: () => Vb
    });
    var Yb = Qb(42085);
    const Vb = {
        now: () => performance.now(),
        after: (bb, Lb) => {
          const Qb = setTimeout(Lb, bb);
          return () => {
            clearTimeout(Qb)
          }
        }
      },
      Hb = Yb.f / Yb.k * 1e3 + 200;
    class Sb {
      constructor(bb, Lb, Qb) {
        this.send = bb, this.isSuspended = Lb, this.clock = Qb, this.sentAt = [], this.zA = [], this.cancelFlush = null
      }
      push(bb, Lb) {
        const Qb = (0, Yb.l)(bb, Lb);
        null !== Qb && (0 !== this.zA.length || this.isSuspended() || !this.canSend() ? this.zA.length >= 100 ? console.warn(`Dropping game message ${JSON.stringify(bb)}: 100 are already waiting to be sent`) : (this.zA.push({
          message: Qb,
          heldAt: this.clock.now()
        }), this.scheduleFlush()) : this.sendNow(Qb))
      }
      clear() {
        this.zA.length = 0, null !== this.cancelFlush && (this.cancelFlush(), this.cancelFlush = null)
      }
      canSend() {
        return this.sentAt.length < Yb.f || this.clock.now() - this.sentAt[0] >= Hb
      }
      sendNow(bb) {
        this.sentAt.push(this.clock.now()), this.sentAt.length > Yb.f && this.sentAt.shift(), this.send(bb)
      }
      dropIfExpired() {
        if (0 === this.zA.length || this.clock.now() - this.zA[0].heldAt <= Yb.i) return;
        const bb = this.zA.map((bb => {
          let {
            message: Lb
          } = bb;
          return Lb.dA
        }));
        this.zA.length = 0, console.warn(`Dropping ${bb.length} game messages, the oldest held over ${Yb.i} ms: ${JSON.stringify(bb)}`)
      }
      scheduleFlush() {
        if (null !== this.cancelFlush) return;
        const bb = this.isSuspended() ? 250 : this.sentAt[0] + Hb - this.clock.now();
        this.cancelFlush = this.clock.after(bb, (() => {
          for (this.cancelFlush = null, this.dropIfExpired(); this.zA.length > 0 && !this.isSuspended() && this.canSend();) {
            const bb = this.zA[0];
            this.zA.shift(), this.sendNow(bb.message)
          }
          this.zA.length > 0 && this.scheduleFlush()
        }))
      }
    }
  },
  42343: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => Hb,
      f: () => Vb
    });
    const Yb = new Map;

    function Vb(bb, Lb) {
      Yb.set(bb, Lb)
    }

    function Hb(bb) {
      return bb ? Yb.get(bb) : void 0
    }
  },
  43513: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => Vb
    });
    var Yb = Qb(41807);

    function Vb(bb, Lb, Qb) {
      var Vb, Hb, Sb, rb, fb, mb, Ab;
      const Fb = (0, Yb.c)(bb, Lb, Qb[0], Qb[1], Qb[2]),
        wb = Fb ? null !== (Vb = Fb.textCell) && void 0 !== Vb ? Vb : Fb.rect.anchor : Qb,
        Xb = Lb(wb[0], wb[1], wb[2]);
      return {
        pos: [Qb[0], Qb[1], Qb[2]],
        noticeboardSpan: Fb && {
          width: Fb.rect.width,
          height: Fb.rect.height
        },
        text: null !== (Hb = null === Xb || void 0 === Xb || null === (Sb = Xb.persisted) || void 0 === Sb || null === (rb = Sb.shared) || void 0 === rb ? void 0 : rb.text) && void 0 !== Hb ? Hb : "",
        textSize: null !== (fb = null === Xb || void 0 === Xb || null === (mb = Xb.persisted) || void 0 === mb || null === (Ab = mb.shared) || void 0 === Ab ? void 0 : Ab.textSize) && void 0 !== fb ? fb : null
      }
    }
  },
  42123: (bb, Lb, Qb) => {
    function Yb(bb) {
      switch (bb.kind) {
        case void 0:
        case "flatEmissive":
          return !1;
        case "chevronPath":
        case "furnaceFire":
          return !0
      }
    }
    Qb.d(Lb, {
      e: () => Vb,
      i: () => Hb,
      l: () => Yb
    });
    const Vb = 4,
      Hb = 3
  },
  42859: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => Vb,
      h: () => Hb
    });
    var Yb = Qb(445);
    const Vb = new Set(["bedwars", "bridgeBattle", "buildAFactory2", "carDash", "classic", "clutch", "containmentBreach", "cooking", "defusal", "frontline", "goalRush", "greenville", "hideseek", "luckyBedwars", "murderMystery", "ninetyNineNights", "oneBlock", "plots", "pvpCiv", "secretSanta", "shooting", "skyIslands", "skyblock", "snowballForts", "tsunami"]);
    class Hb {
      constructor(bb) {
        this.importGame = bb, this.loads = new Map, this.loaded = new Map
      }
      load(bb) {
        const Lb = (0, Yb.dc)(bb);
        if (!Vb.has(Lb)) return Promise.resolve(void 0);
        let Qb = this.loads.get(Lb);
        return Qb || (Qb = this.importGame(Lb).then((bb => {
          const Qb = bb.default;
          if ("function" !== typeof Qb) throw new Error(`${Lb}'s client code has no default-exported factory`);
          return this.loaded.set(Lb, Qb), Qb
        })).catch((bb => {
          throw this.loads.delete(Lb), bb
        })), this.loads.set(Lb, Qb)), Qb
      }
      loadedFactory(bb) {
        const Lb = (0, Yb.dc)(bb);
        if (!Vb.has(Lb)) return;
        const Qb = this.loaded.get(Lb);
        if (!Qb) throw new Error(`${Lb}'s client code started before it loaded`);
        return Qb
      }
    }
  },
  42856: (bb, Lb, Qb) => {
    function Yb(bb, Lb) {
      return Object.values({
        ...bb,
        ...Lb
      }).filter((bb => null !== bb))
    }
    Qb.d(Lb, {
      e: () => Yb
    })
  },
  43518: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => Sb
    });
    var Yb = Qb(11602),
      Vb = Qb(36829),
      Hb = Qb(5354);

    function Sb(bb) {
      if (bb === Yb.e) return 0;
      const Lb = (0, Hb.c)(bb);
      if (void 0 !== Lb && Lb <= Vb.MAX_BLOCK_ID) return Lb;
      const Qb = (0, Hb.c)(bb.split("|")[0]);
      if (void 0 !== Qb && Qb <= Vb.MAX_BLOCK_ID && (0, Vb.rootMetaDescOf)(Qb) === bb) return Qb;
      throw new Error(`Invalid block name. You sent ${bb}. The only valid block names are 'Air' and those contained within the blockMetadata.ts file`)
    }
  },
  42892: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => Vb
    });
    var Yb = Qb(23);
    class Vb {
      constructor(bb) {
        this.screen = bb, this.hidesHud = !1
      }
      show(bb, Lb) {
        this.screen.setFade(bb.colour, bb.alpha), this.screen.setLetterbox(!0 === Lb.letterbox, bb.alpha < 1), this.setHudHidden(!0 === Lb.hideHud)
      }
      clear() {
        this.screen.clear(), this.setHudHidden(!1)
      }
      setHudHidden(bb) {
        this.hidesHud !== bb && (this.hidesHud = bb, Yb.c.set({
          isUiHiddenByCamera: bb
        }))
      }
    }
  },
  42889: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => Hb,
      e: () => Vb
    });
    var Yb = Qb(40235);

    function Vb(bb) {
      var Lb;
      const Qb = "default" === bb.mode ? "movement" : null !== (Lb = bb.playerFacing) && void 0 !== Lb ? Lb : "movement";
      return "cursor" === Qb ? {
        facing: Qb,
        mouseTurns: null
      } : {
        facing: Qb,
        mouseTurns: "default" !== bb.mode && void 0 !== bb.playerLook ? "look" : "view"
      }
    }

    function Hb(bb, Lb, Qb, Vb, Hb, Sb) {
      return Sb.Qv = 0, Sb.bR = 0, Sb.pointedAt = void 0, void 0 !== Vb ? Hb ? (Sb.pointedAt = Vb, bb) : (0, Yb.s)(Vb.heading) : Hb ? (Sb.Qv = Lb, Sb.bR = Qb, bb) : (0, Yb.s)(bb + Lb)
    }
  },
  42878: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => Ub
    });
    var Yb = Qb(42883),
      Vb = Qb(40235),
      Hb = Qb(40504);

    function Sb(bb, Lb, Qb, Yb) {
      if (!(Yb > 0)) return Lb;
      const Vb = Lb > bb ? Math.min(Lb, bb + Qb / Yb) : Math.max(Lb, bb - Qb / Yb);
      return Math.abs(Lb - Vb) < 1e-9 ? Lb : Vb
    }
    class rb {
      constructor() {
        this.phase = null, this.outMs = 0, this.holdMs = 0, this.inMs = 0, this.fR = 0, this.sinceTurnMs = 1 / 0, this.clearMs = 1 / 0, this.waiting = null, this.screen = {
          colour: Yb.f,
          alpha: 0
        }
      }
      getScreen() {
        return this.screen
      }
      fadeOut(bb) {
        !this.isGoingOut() && this.sinceTurnMs < Yb.m.minFadeTurnMs ? this.waiting = {
          turn: "out",
          transition: bb
        } : (this.waiting = null, this.startOut(bb))
      }
      fadeIn(bb) {
        this.isGoingOut() ? this.sinceTurnMs < Yb.m.minFadeTurnMs ? this.waiting = {
          turn: "in",
          minMs: bb
        } : (this.waiting = null, this.startIn(bb)) : this.waiting = null
      }
      advance(bb) {
        const Lb = this.waiting;
        if (null === Lb) return this.step(bb);
        const Qb = Yb.m.minFadeTurnMs - this.sinceTurnMs;
        if (Qb > bb) return this.step(bb);
        const Vb = this.step(Qb);
        return this.waiting = null, "out" === Lb.turn ? this.startOut(Lb.transition) : this.startIn(Lb.minMs), this.step(bb - Qb) || Vb
      }
      isGoingOut() {
        return "out" === this.phase || "hold" === this.phase
      }
      startOut(bb) {
        ("in" === this.phase || null === this.phase && this.clearMs < Yb.m.minFadeTurnMs) && (this.sinceTurnMs = 0), this.phase = "out", 0 === this.screen.alpha && (this.screen.colour = bb.colour), this.outMs = bb.outMs, this.holdMs = bb.holdMs, this.inMs = bb.inMs
      }
      startIn(bb) {
        this.isGoingOut() && (this.sinceTurnMs = 0), this.phase = "in", this.inMs = Math.max(bb, this.inMs)
      }
      step(bb) {
        const Lb = this.screen;
        this.sinceTurnMs += bb, null === this.phase && (this.clearMs += bb);
        let Qb = !1,
          Vb = bb;
        if ("out" === this.phase) {
          const Yb = (1 - Lb.alpha) * this.outMs;
          if (Lb.alpha = Sb(Lb.alpha, 1, bb, this.outMs), Lb.alpha < 1) return !1;
          this.phase = "hold", this.fR = 0, Vb = Math.max(0, bb - Yb), Qb = !0
        }
        let Hb = bb;
        if ("hold" === this.phase) {
          this.fR += Vb;
          const bb = Math.min(this.fR - this.holdMs, this.sinceTurnMs - Yb.m.minFadeTurnMs);
          if (bb < 0 || Qb) return Qb;
          this.phase = "in", this.sinceTurnMs = bb, Hb = bb
        }
        return "in" === this.phase && (Lb.alpha = Sb(Lb.alpha, 0, Hb, this.inMs), Lb.alpha <= 0 && (this.phase = null, this.clearMs = 0)), Qb
      }
    }
    var fb = Qb(42873),
      mb = Qb(42886),
      Ab = Qb(40518),
      Fb = Qb(2364),
      wb = Qb(40033);

    function Xb(bb, Lb) {
      for (let Qb = 0; Qb < Lb.length; Qb++) Lb[Qb] = bb[Qb]
    }

    function Gb(bb, Lb) {
      var Qb;
      return null !== (Qb = bb.fov) && void 0 !== Qb ? Qb : Lb.getDefaultFov()
    }

    function Tb(bb, Lb, Qb, Yb, Vb) {
      const Hb = 2 / Yb,
        Sb = Math.exp(-Hb * Vb);
      for (let rb = 0; rb < bb.length; rb++) {
        const Yb = bb[rb] - Qb[rb],
          fb = (Lb[rb] + Hb * Yb) * Vb;
        bb[rb] = Qb[rb] + (Yb + fb) * Sb, Lb[rb] = (Lb[rb] - Hb * fb) * Sb
      }
    }
    class kb {
      constructor(bb, Lb, Qb, Yb) {
        var Hb, Sb, rb, fb, mb;
        this.settings = bb, this.IF = Lb, this.targets = Qb, this.base = void 0, this.closestDistance = void 0, this.furthestDistance = void 0, this.goal = void 0, this.framedTargets = !1, this.smoothed = [0, 0, 0, 0, 0, 0], this.Xk = [0, 0, 0, 0, 0, 0], this.started = !1, this.angles = {
          heading: 0,
          pitch: 0
        }, this.points = [], this.forward = [0, 0, 0], this.base = {
          heading: (0, Vb.s)((0, Fb.i)(null !== (Hb = bb.viewHeading) && void 0 !== Hb ? Hb : 0)),
          pitch: (0, Vb.i)((0, Fb.i)(null !== (Sb = bb.viewElevation) && void 0 !== Sb ? Sb : 45))
        }, this.closestDistance = null !== (rb = bb.closestDistance) && void 0 !== rb ? rb : Math.min(6, null !== (fb = bb.furthestDistance) && void 0 !== fb ? fb : 1 / 0), this.furthestDistance = null !== (mb = bb.furthestDistance) && void 0 !== mb ? mb : Math.max(64, this.closestDistance);
        const Ab = (0, Vb.h)(this.base.heading, this.base.pitch, this.forward),
          wb = Yb.position,
          Xb = this.closestDistance;
        this.goal = [wb[0] + Ab[0] * Xb, wb[1] + Ab[1] * Xb, wb[2] + Ab[2] * Xb, Xb, this.base.heading, this.base.pitch]
      }
      update(bb, Lb, Qb) {
        var Yb, Hb;
        this.placeGoal(null !== (Yb = this.settings.fov) && void 0 !== Yb ? Yb : this.IF.getBaseFov()), this.goal[4] = (0, Vb.x)(this.smoothed[4], this.base.heading), this.goal[5] = this.base.pitch;
        const Sb = null !== (Hb = this.settings.smoothMs) && void 0 !== Hb ? Hb : 400;
        !this.started || Sb < 1 ? (Xb(this.goal, this.smoothed), this.Xk.fill(0), this.started = !0) : Tb(this.smoothed, this.Xk, this.goal, Sb, bb), this.angles.heading = this.smoothed[4], this.angles.pitch = (0, Vb.i)(this.smoothed[5]), Lb.apply(this.angles, Qb);
        const rb = (0, Vb.h)(Qb.heading, Qb.pitch, this.forward);
        for (let Vb = 0; Vb < 3; Vb++) Qb.position[Vb] = this.smoothed[Vb] - rb[Vb] * this.smoothed[3];
        Qb.fov = Gb(this.settings, this.IF)
      }
      continueFrom(bb) {
        bb instanceof kb && (Xb(bb.goal, this.goal), Xb(bb.smoothed, this.smoothed), Xb(bb.Xk, this.Xk), this.framedTargets = bb.framedTargets, this.started = bb.started)
      }
      reset() {
        this.Xk.fill(0), this.started = !1
      }
      placeGoal(bb) {
        var Lb;
        let Qb = 0;
        for (const Ab of this.settings.targets) {
          const bb = this.targets.currentAimPoint(Ab);
          bb && (0, fb.i)(bb, this.pointAt(Qb++))
        }
        if (Qb > 0) this.framedTargets = !0;
        else if (!this.framedTargets) {
          const bb = this.targets.aimPoint(this.IF.localPlayerId);
          bb && (0, fb.i)(bb, this.pointAt(Qb++))
        }
        const Yb = this.goal;
        if (0 === Qb) return void(Yb[3] = this.withinDistances(Yb[3]));
        for (let fb = 0; fb < 3; fb++) {
          let bb = 1 / 0,
            Lb = -1 / 0;
          for (let Yb = 0; Yb < Qb; Yb++) bb = Math.min(bb, this.points[Yb][fb]), Lb = Math.max(Lb, this.points[Yb][fb]);
          Yb[fb] = (bb + Lb) / 2
        }
        let Vb = 0;
        for (let fb = 0; fb < Qb; fb++) {
          const bb = this.points[fb];
          Vb = Math.max(Vb, Math.hypot(bb[0] - Yb[0], bb[1] - Yb[1], bb[2] - Yb[2]))
        }
        const Hb = Math.tan((0, Fb.i)(bb) / 2),
          Sb = Math.atan(Hb * (!0 === this.settings.letterbox ? wb.g : 1)),
          rb = Math.atan(Hb * this.IF.getAspectRatio()),
          mb = (Vb + (null !== (Lb = this.settings.padding) && void 0 !== Lb ? Lb : 2)) / Math.sin(Math.min(Sb, rb));
        Yb[3] = this.withinDistances(mb)
      }
      withinDistances(bb) {
        return Math.min(this.furthestDistance, Math.max(this.closestDistance, bb))
      }
      pointAt(bb) {
        return bb === this.points.length && this.points.push([0, 0, 0]), this.points[bb]
      }
    }
    class ib {
      constructor(bb) {
        this.limits = bb, this.yawOffset = 0, this.pitchOffset = 0, this.Vk = 0, this.pointedAt = null
      }
      continueFrom(bb) {
        this.limits && (this.yawOffset = bb.yawOffset, this.pitchOffset = bb.pitchOffset, this.Vk = bb.Vk)
      }
      update(bb, Lb) {
        const Qb = this.limits;
        if (!Qb) return;
        const Yb = Number.isFinite(Lb.Qv) ? Lb.Qv : 0,
          Vb = Number.isFinite(Lb.bR) ? Lb.bR : 0;
        if (Lb.pointedAt) this.Vk = 0, this.pointedAt = {
          heading: Lb.pointedAt.heading,
          pitch: Lb.pointedAt.pitch
        };
        else if (0 !== Yb || 0 !== Vb) this.Vk = 0, this.yawOffset += Yb, this.pitchOffset += Vb;
        else {
          const Lb = Math.max(0, this.Vk + bb - 200) - Math.max(0, this.Vk - 200);
          if (this.Vk += bb, void 0 !== Qb.returnMs && Lb > 0) {
            const bb = Qb.returnMs > 0 ? Math.exp(-3 * Lb / Qb.returnMs) : 0;
            this.yawOffset *= bb, this.pitchOffset *= bb
          }
        }
        this.clampOffsets(Qb)
      }
      clampOffsets(bb) {
        if (bb.maxYaw >= 180) this.yawOffset = (0, Vb.w)(0, this.yawOffset);
        else {
          const Lb = (0, Fb.i)(bb.maxYaw);
          this.yawOffset = Math.max(-Lb, Math.min(Lb, this.yawOffset))
        }
        const Lb = (0, Fb.i)(bb.maxPitch);
        this.pitchOffset = Math.max(-Lb, Math.min(Lb, this.pitchOffset))
      }
      apply(bb, Lb) {
        this.pointedAt && this.limits && (this.yawOffset = (0, Vb.w)(bb.heading, this.pointedAt.heading), this.pitchOffset = this.pointedAt.pitch - bb.pitch, this.pointedAt = null, this.clampOffsets(this.limits));
        const Qb = (0, Vb.i)(bb.pitch + this.pitchOffset);
        this.pitchOffset = Qb - bb.pitch, Lb.heading = (0, Vb.s)(bb.heading + this.yawOffset), Lb.pitch = Qb
      }
      unapply(bb, Lb) {
        Lb.heading = (0, Vb.s)(bb.heading - this.yawOffset), Lb.pitch = (0, Vb.i)(bb.pitch - this.pitchOffset)
      }
    }
    const ab = 1e-6;

    function lb(bb) {
      return Math.sqrt(bb[0] * bb[0] + bb[1] * bb[1] + bb[2] * bb[2])
    }

    function Nb(bb, Lb, Qb, Yb, Vb) {
      const Hb = Vb * Vb,
        Sb = Hb * Vb;
      return (2 * Sb - 3 * Hb + 1) * bb + (Sb - 2 * Hb + Vb) * Lb + (-2 * Sb + 3 * Hb) * Qb + (Sb - Hb) * Yb
    }

    function sb(bb, Lb, Qb, Yb, Vb) {
      const Hb = Vb * Vb;
      return (6 * Hb - 6 * Vb) * bb + (3 * Hb - 4 * Vb + 1) * Lb + (-6 * Hb + 6 * Vb) * Qb + (3 * Hb - 2 * Vb) * Yb
    }

    function xb(bb, Lb) {
      const Qb = Lb[0] - bb[0],
        Yb = Lb[1] - bb[1],
        Vb = Lb[2] - bb[2];
      return Math.sqrt(Qb * Qb + Yb * Yb + Vb * Vb)
    }

    function zb(bb, Lb, Qb, Yb, Vb, Hb) {
      for (let Sb = 0; Sb < 3; Sb++) Hb[Sb] = Vb ? bb[Sb] * Yb : Qb[Sb] - Lb[Sb];
      return Vb && function(bb, Lb) {
        const Qb = lb(bb);
        if (Qb > Lb) {
          const Yb = Lb / Qb;
          bb[0] *= Yb, bb[1] *= Yb, bb[2] *= Yb
        }
      }(Hb, 3 * xb(Lb, Qb)), Hb
    }

    function Pb(bb, Lb, Qb, Yb) {
      for (let Vb = 0; Vb < 3; Vb++) Yb[Vb] = 6 * (Lb[Vb] - bb[Vb]) - 2 * Qb[Vb];
      if (lb(Yb) < ab)
        for (let Vb = 0; Vb < 3; Vb++) Yb[Vb] = Lb[Vb] - bb[Vb];
      return Yb
    }

    function gb(bb, Lb) {
      return [2 * Lb[0] - bb[0], 2 * Lb[1] - bb[1], 2 * Lb[2] - bb[2]]
    }

    function Jb(bb, Lb, Qb, Yb, Vb, Hb, Sb) {
      if (!Hb && !Sb) return 0;
      const rb = Hb ? bb : 2 * Lb - Qb,
        fb = Sb ? Qb : 2 * Lb - bb,
        mb = Hb ? Yb : Vb,
        Ab = Sb ? Vb : Yb,
        Fb = (Lb - rb) / mb,
        wb = (fb - Lb) / Ab;
      if (Fb * wb <= 0) return 0;
      const Xb = (fb - rb) / (mb + Ab),
        Gb = 3 * Math.min(Math.abs(Fb), Math.abs(wb));
      return Math.max(-Gb, Math.min(Gb, Xb))
    }

    function eb(bb, Lb, Qb, Yb, Vb, Hb, Sb) {
      const {
        u: rb,
        segmentMs: fb
      } = bb;
      if (!bb.curved) return Qb + (Yb - Qb) * rb;
      return Nb(Qb, Jb(Lb, Qb, Yb, bb.beforeMs, fb, Hb, !0) * fb, Yb, Jb(Qb, Yb, Vb, fb, bb.afterMs, !0, Sb) * fb, rb)
    }

    function Kb(bb) {
      return Math.abs(bb.pitch) >= Vb.b
    }
    class pb {
      constructor(bb, Lb, Qb, Yb, Vb) {
        this.nodes = bb, this.prevNodes = Qb, this.nextNodes = Yb, this.tangents = void 0, this.derivative = [0, 0, 0], this.beforeAngles = {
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
        }, this.tangents = bb.map(((bb, Qb) => this.nodeTangent(Lb, Vb, Qb)))
      }
      sample(bb, Lb, Qb) {
        const {
          index: Yb,
          toIndex: Hb,
          segmentMs: Sb,
          curved: rb
        } = bb, fb = this.fromAngles, mb = this.toAngles, Ab = this.nodeAngles(Yb, Qb.position, Lb, fb), Fb = this.nodeAngles(Hb, Qb.position, Lb, mb);
        if (Sb > 0 && "aim" !== Ab && "aim" !== Fb && this.liveTangent(bb, fb)) return Qb.heading = (0, Vb.s)(fb.heading), void(Qb.pitch = fb.pitch);
        if ("none" === Ab && "none" === Fb) return;
        !rb && Sb > 0 && ("tangent" === Ab && this.liveTangent(bb, fb), "tangent" === Fb && this.liveTangent(bb, mb)), "none" === Ab ? (0, Vb.l)(mb, fb) : "none" === Fb && (0, Vb.l)(fb, mb);
        const wb = rb && bb.beforeIndex >= 0 && "none" !== this.nodeAngles(bb.beforeIndex, Qb.position, Lb, this.beforeAngles),
          Xb = rb && bb.afterIndex >= 0 && "none" !== this.nodeAngles(bb.afterIndex, Qb.position, Lb, this.afterAngles),
          Gb = (0, Vb.x)(fb.heading, mb.heading),
          Tb = eb(bb, wb ? (0, Vb.x)(fb.heading, this.beforeAngles.heading) : 0, fb.heading, Gb, Xb ? (0, Vb.x)(Gb, this.afterAngles.heading) : 0, wb, Xb);
        Qb.heading = (0, Vb.s)(Tb), Qb.pitch = (0, Vb.i)(eb(bb, this.beforeAngles.pitch, fb.pitch, mb.pitch, this.afterAngles.pitch, wb, Xb))
      }
      nodeAngles(bb, Lb, Qb, Yb) {
        const Vb = this.rawNodeAngles(bb, Lb, Qb, Yb);
        return "none" !== Vb && Kb(Yb) && !this.borrowHeading(this.prevNodes[bb], Lb, Qb, Yb) && this.borrowHeading(this.nextNodes[bb], Lb, Qb, Yb), Vb
      }
      borrowHeading(bb, Lb, Qb, Yb) {
        const Vb = this.borrowedAngles;
        return !(bb < 0 || "none" === this.rawNodeAngles(bb, Lb, Qb, Vb) || Kb(Vb)) && (Yb.heading = Vb.heading, !0)
      }
      rawNodeAngles(bb, Lb, Qb, Yb) {
        const Hb = this.nodes[bb].keyframe;
        if (Hb.lookDirection) return (0, Vb.n)(Hb.lookDirection, Yb), "aim";
        if (void 0 !== Hb.lookAt) {
          const bb = Qb(Hb.lookAt);
          if (bb) return (0, Vb.r)(Lb, bb, Yb), "aim"
        }
        const Sb = this.tangents[bb];
        return Sb ? ((0, Vb.l)(Sb, Yb), "tangent") : "none"
      }
      liveTangent(bb, Lb) {
        const Qb = this.nodes[bb.index].position,
          Yb = this.nodes[bb.toIndex].position,
          Hb = this.derivative;
        for (let Vb = 0; Vb < 3; Vb++) Hb[Vb] = sb(Qb[Vb], bb.fromTangent[Vb], Yb[Vb], bb.toTangent[Vb], bb.u);
        return lb(Hb) > 1e-9 ? ((0, Vb.n)(Hb, Lb), !0) : !(xb(Qb, Yb) < ab) && ((0, Vb.n)(Pb(Qb, Yb, bb.u < .5 ? bb.toTangent : bb.fromTangent, Hb), Lb), !0)
      }
      nodeTangent(bb, Lb, Qb) {
        var Yb;
        const Hb = bb[Qb];
        if (lb(Hb) > 1e-9) return (0, Vb.n)(Hb, {
          heading: 0,
          pitch: 0
        });
        const Sb = null !== (Yb = this.restDirectionTo(Qb, Qb + 1, bb, Lb)) && void 0 !== Yb ? Yb : this.restDirectionTo(Qb, Qb - 1, bb, Lb);
        return Sb ? (0, Vb.n)(Sb, {
          heading: 0,
          pitch: 0
        }) : null
      }
      restDirectionTo(bb, Lb, Qb, Yb) {
        const Vb = this.nodes[bb],
          Hb = this.nodes[Lb];
        if (!Hb || xb(Vb.position, Hb.position) < ab) return null;
        const [Sb, rb] = Lb > bb ? [Vb, Hb] : [Hb, Vb], fb = zb(Qb[Lb], Sb.position, rb.position, rb.timeMs - Sb.timeMs, Yb, [0, 0, 0]);
        return Pb(Sb.position, rb.position, fb, [0, 0, 0])
      }
    }

    function Mb(bb, Lb) {
      const Qb = bb.lookDirection || Lb.lookDirection ? function(bb, Lb) {
        if (!bb || !Lb) return bb === Lb;
        const Qb = lb(bb),
          Yb = lb(Lb);
        return Math.hypot(bb[0] / Qb - Lb[0] / Yb, bb[1] / Qb - Lb[1] / Yb, bb[2] / Qb - Lb[2] / Yb) < ab
      }(bb.lookDirection, Lb.lookDirection) : (Yb = bb.lookAt, Vb = Lb.lookAt, "object" !== typeof Yb || "object" !== typeof Vb ? Yb === Vb : xb(Yb, Vb) < ab);
      var Yb, Vb;
      return xb(bb.position, Lb.position) < ab && bb.fov === Lb.fov && Qb
    }
    class ob {
      constructor(bb, Lb, Qb) {
        if (this.smooth = Lb, this.nodes = void 0, this.velocities = void 0, this.prevNodes = void 0, this.nextNodes = void 0, this.prevGaps = void 0, this.nextGaps = void 0, this.loopMs = void 0, this.aim = void 0, this.segment = {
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
          }, 0 === bb.length) throw new Error("A camera path needs at least one keyframe");
        for (let Hb = 1; Hb < bb.length; Hb++)
          if (!(bb[Hb].timeMs > bb[Hb - 1].timeMs)) throw new Error("Camera path keyframe times must strictly increase");
        this.nodes = bb.map((bb => {
          var Lb;
          return {
            timeMs: bb.timeMs,
            position: [...bb.position],
            keyframe: bb,
            easing: (0, Hb.o)(null !== (Lb = bb.easing) && void 0 !== Lb ? Lb : "linear")
          }
        }));
        const Yb = this.nodes[0],
          Vb = this.nodes[this.nodes.length - 1],
          Sb = Qb && this.nodes.length > 1;
        Sb && !Mb(Yb.keyframe, Vb.keyframe) && this.nodes.push({
          ...Yb,
          timeMs: Vb.timeMs + (Vb.timeMs - Yb.timeMs) / (this.nodes.length - 1)
        }), this.loopMs = Sb ? this.nodes[this.nodes.length - 1].timeMs - Yb.timeMs : 0, this.prevNodes = this.nodes.map(((bb, Lb) => this.neighbour(Lb, -1))), this.nextNodes = this.nodes.map(((bb, Lb) => this.neighbour(Lb, 1))), this.prevGaps = this.prevNodes.map(((bb, Lb) => bb >= 0 ? this.gapMs(Lb, -1) : 0)), this.nextGaps = this.nextNodes.map(((bb, Lb) => bb >= 0 ? this.gapMs(Lb, 1) : 0)), this.velocities = this.nodes.map(((bb, Lb) => {
          const Qb = this.prevNodes[Lb],
            Yb = this.nextNodes[Lb];
          return function(bb, Lb, Qb, Yb, Vb, Hb) {
            if (Hb[0] = 0, Hb[1] = 0, Hb[2] = 0, !bb && !Qb) return Hb;
            const Sb = null !== bb && void 0 !== bb ? bb : gb(null !== Qb && void 0 !== Qb ? Qb : Lb, Lb),
              rb = null !== Qb && void 0 !== Qb ? Qb : gb(null !== bb && void 0 !== bb ? bb : Lb, Lb),
              fb = bb ? Yb : Vb,
              mb = Qb ? Vb : Yb,
              Ab = xb(Sb, Lb),
              Fb = xb(Lb, rb);
            if (Ab < ab || Fb < ab) return Hb;
            const wb = Math.sqrt(Ab),
              Xb = Math.sqrt(Fb),
              Gb = (wb + Xb) / (fb + mb);
            for (let Tb = 0; Tb < 3; Tb++) {
              const bb = (Lb[Tb] - Sb[Tb]) / wb - (rb[Tb] - Sb[Tb]) / (wb + Xb) + (rb[Tb] - Lb[Tb]) / Xb;
              Hb[Tb] = bb * Gb
            }
            return Hb
          }(Qb >= 0 ? this.nodes[Qb].position : null, bb.position, Yb >= 0 ? this.nodes[Yb].position : null, this.prevGaps[Lb], this.nextGaps[Lb], [0, 0, 0])
        })), this.aim = new pb(this.nodes, this.velocities, this.prevNodes, this.nextNodes, Lb)
      }
      sample(bb, Lb, Qb, Yb) {
        const Vb = this.findSegment(this.pathTime(bb));
        this.samplePosition(Vb, Yb.position), this.aim.sample(Vb, Lb, Yb);
        const {
          beforeIndex: Hb,
          afterIndex: Sb
        } = Vb;
        Yb.fov = eb(Vb, Hb >= 0 ? this.fovAt(Hb, Qb) : 0, this.fovAt(Vb.index, Qb), this.fovAt(Vb.toIndex, Qb), Sb >= 0 ? this.fovAt(Sb, Qb) : 0, Hb >= 0, Sb >= 0)
      }
      pathTime(bb) {
        const Lb = this.nodes[0].timeMs;
        if (this.loopMs <= 0 || bb <= Lb) return bb;
        const Qb = bb - Lb;
        return Lb + Qb - this.loopMs * Math.floor(Qb / this.loopMs)
      }
      findSegment(bb) {
        const Lb = this.nodes,
          Qb = this.segment;
        let Yb = Qb.index;
        for (bb < Lb[Yb].timeMs && (Yb = 0); Yb < Lb.length - 2 && Lb[Yb + 1].timeMs <= bb;) Yb++;
        const Vb = Math.min(Yb + 1, Lb.length - 1),
          Sb = Lb[Vb].timeMs - Lb[Yb].timeMs;
        return Qb.index = Yb, Qb.toIndex = Vb, Qb.segmentMs = Sb, Qb.u = Sb > 0 ? (0, Hb.n)((bb - Lb[Yb].timeMs) / Sb, Lb[Yb].easing) : 1, Qb.curved = this.smooth && Sb > 0, Qb.beforeIndex = this.prevNodes[Yb], Qb.afterIndex = this.nextNodes[Vb], Qb.beforeMs = this.prevGaps[Yb], Qb.afterMs = this.nextGaps[Vb], Qb
      }
      samplePosition(bb, Lb) {
        const {
          fromTangent: Qb,
          toTangent: Yb,
          curved: Vb
        } = bb, Hb = this.nodes[bb.index].position, Sb = this.nodes[bb.toIndex].position;
        zb(this.velocities[bb.index], Hb, Sb, bb.segmentMs, Vb, Qb), zb(this.velocities[bb.toIndex], Hb, Sb, bb.segmentMs, Vb, Yb);
        const rb = bb.u;
        for (let fb = 0; fb < 3; fb++) Lb[fb] = Vb ? Nb(Hb[fb], Qb[fb], Sb[fb], Yb[fb], rb) : Hb[fb] + (Sb[fb] - Hb[fb]) * rb
      }
      fovAt(bb, Lb) {
        var Qb;
        return null !== (Qb = this.nodes[bb].keyframe.fov) && void 0 !== Qb ? Qb : Lb
      }
      neighbour(bb, Lb) {
        const Qb = this.nodes.length - 1,
          Yb = bb + Lb;
        return Yb >= 0 && Yb <= Qb ? Yb : this.loopMs <= 0 || Qb < 2 ? -1 : Yb < 0 ? Qb - 1 : 1
      }
      gapMs(bb, Lb) {
        const Qb = this.nodes.length - 1;
        if (1 === Lb) {
          const Lb = bb === Qb ? 0 : bb;
          return this.nodes[Lb + 1].timeMs - this.nodes[Lb].timeMs
        }
        const Yb = 0 === bb ? Qb : bb;
        return this.nodes[Yb].timeMs - this.nodes[Yb - 1].timeMs
      }
    }

    function jb(bb, Lb, Qb) {
      return null !== Qb && Number.isFinite(Qb) ? (bb.set(Lb, Qb), Qb) : bb.get(Lb)
    }
    class Ib {
      constructor(bb) {
        this.IF = bb, this.lastFeet = new Map, this.lastAimPoints = new Map, this.lastHeadings = new Map, this.lastPitches = new Map, this.lastLookHeadings = new Map, this.readFeet = void 0, this.readAimPoint = void 0, this.readFeet = Lb => bb.getEntityPosition(Lb), this.readAimPoint = Lb => bb.getEntityAimPoint(Lb)
      }
      aimPoint(bb) {
        return "string" !== typeof bb ? (0, fb.q)(bb, 3) ? bb : null : this.resolve(bb, this.readAimPoint, this.lastAimPoints)
      }
      currentAimPoint(bb) {
        const Lb = "string" === typeof bb ? this.IF.getEntityAimPoint(bb) : bb;
        return Lb && (0, fb.q)(Lb, 3) ? Lb : null
      }
      feetPosition(bb) {
        return this.resolve(bb, this.readFeet, this.lastFeet)
      }
      heading(bb) {
        const Lb = jb(this.lastHeadings, bb, this.IF.getEntityHeading(bb));
        return void 0 !== Lb ? Lb : bb === this.IF.localPlayerId ? 0 : this.heading(this.IF.localPlayerId)
      }
      pitch(bb) {
        var Lb;
        return null !== (Lb = jb(this.lastPitches, bb, this.IF.getEntityPitch(bb))) && void 0 !== Lb ? Lb : 0
      }
      lookHeading(bb) {
        var Lb;
        return null !== (Lb = jb(this.lastLookHeadings, bb, this.IF.getEntityLookHeading(bb))) && void 0 !== Lb ? Lb : this.heading(bb)
      }
      resolve(bb, Lb, Qb) {
        const Yb = Lb(bb);
        let Vb = Qb.get(bb);
        return Yb && (0, fb.q)(Yb, 3) ? (Vb || (Vb = [0, 0, 0], Qb.set(bb, Vb)), Vb[0] = Yb[0], Vb[1] = Yb[1], Vb[2] = Yb[2], Vb) : Vb || (bb === this.IF.localPlayerId ? null : this.resolve(this.IF.localPlayerId, Lb, Qb))
      }
    }
    const Eb = 20 * Math.PI / 180,
      Ob = Math.cos(Eb);
    class Bb {
      constructor() {
        this.distance = -1, this.nearest = new Float64Array(8).fill(1 / 0), this.nearestDir = new Float64Array(24), this.slice = 0, this.sliceLeftMs = 50
      }
      update(bb, Lb, Qb, Yb) {
        this.advance(Yb);
        const Vb = this.slice;
        bb < Lb && (bb < this.nearest[Vb] || !this.holdsAlong(Vb, Qb)) && (this.nearest[Vb] = bb, this.nearestDir.set(Qb, 3 * Vb));
        let Hb = Math.min(bb, Lb);
        for (let fb = 0; fb < 8; fb++) this.nearest[fb] < Hb && this.holdsAlong(fb, Qb) && (Hb = this.nearest[fb]);
        const Sb = this.distance,
          rb = Sb < 0 || Hb <= Sb ? Hb : Hb + (Sb - Hb) * Math.exp(-Yb / 150);
        return Lb - rb < .001 ? (this.reset(), Lb) : (this.distance = rb, rb)
      }
      reset() {
        this.distance = -1, this.clearHold()
      }
      qD(bb) {
        this.distance = bb.distance, this.nearest.set(bb.nearest), this.nearestDir.set(bb.nearestDir), this.slice = bb.slice, this.sliceLeftMs = bb.sliceLeftMs
      }
      clearHold() {
        this.nearest.fill(1 / 0), this.slice = 0, this.sliceLeftMs = 50
      }
      holdsAlong(bb, Lb) {
        const Qb = 3 * bb;
        return Lb[0] * this.nearestDir[Qb] + Lb[1] * this.nearestDir[Qb + 1] + Lb[2] * this.nearestDir[Qb + 2] >= Ob
      }
      advance(bb) {
        if (bb >= 400) this.clearHold();
        else
          for (this.sliceLeftMs -= bb; this.sliceLeftMs <= 0;) this.slice = (this.slice + 1) % 8, this.nearest[this.slice] = 1 / 0, this.sliceLeftMs += 50
      }
    }

    function hb(bb) {
      return {
        heading: bb.heading,
        pitch: bb.pitch
      }
    }

    function tb(bb, Lb) {
      Number.isFinite(bb.heading) && Number.isFinite(bb.pitch) || (0, Vb.l)(Lb, bb)
    }

    function Cb(bb, Lb, Qb, Yb, Hb) {
      if (Lb) return void(0, Vb.n)(Lb, Hb);
      const Sb = Yb.aimPoint(Qb);
      Sb && (0, Vb.r)(bb, Sb, Hb)
    }
    class qb {
      constructor(bb, Lb, Qb, Yb) {
        this.settings = bb, this.IF = Lb, this.targets = Qb, this.base = void 0, this.base = hb(Yb)
      }
      update(bb, Lb, Qb) {
        var Yb;
        const Vb = this.settings;
        (0, fb.i)(Vb.position, Qb.position), Cb(Vb.position, Vb.lookDirection, null !== (Yb = Vb.lookAt) && void 0 !== Yb ? Yb : this.IF.localPlayerId, this.targets, this.base), Lb.apply(this.base, Qb), Qb.fov = Gb(Vb, this.IF)
      }
      continueFrom(bb) {
        bb instanceof qb && (0, Vb.l)(bb.base, this.base)
      }
      reset(bb) {
        tb(this.base, bb)
      }
    }
    class ub {
      constructor(bb, Lb, Qb, Yb) {
        this.settings = bb, this.IF = Lb, this.targets = Qb, this.base = void 0, this.goal = void 0, this.lastFeet = [0, 0, 0], this.foundFeet = !1, this.smoothed = [0, 0, 0], this.Xk = [0, 0, 0], this.started = !1, this.pull = new Bb, this.toCamera = [0, 0, 0], this.aimOrigin = [0, 0, 0], this.eyeHeading = NaN, this.eyePitch = NaN, this.drag = new Ab.c, this.dragged = {
          heading: 0,
          pitch: 0
        }, this.base = hb(Yb), this.goal = [...Yb.position]
      }
      update(bb, Lb, Qb, Yb) {
        var Hb, Sb;
        const rb = this.settings,
          mb = null !== (Hb = rb.target) && void 0 !== Hb ? Hb : this.IF.localPlayerId,
          Ab = this.targets.feetPosition(mb),
          Fb = "eye" === rb.anchor,
          wb = Fb && !rb.lookDirection && void 0 === rb.lookAt;
        this.drag.update(Yb);
        let Xb = !1;
        var kb, ib;
        Ab && (Xb = this.foundFeet && xb(this.lastFeet, Ab) > 32 + .1 * bb, (0, fb.i)(Ab, this.lastFeet), this.foundFeet = !0, this.placeGoal(null !== (kb = Fb ? this.targets.aimPoint(mb) : null) && void 0 !== kb ? kb : Ab, mb), wb || this.drag.orbit(this.goal, null !== (ib = this.targets.aimPoint(mb)) && void 0 !== ib ? ib : Ab));
        const ab = null !== (Sb = rb.smoothMs) && void 0 !== Sb ? Sb : 0;
        !this.started || ab < 1 || Xb ? ((0, fb.i)(this.goal, this.smoothed), this.Xk.fill(0), this.started = !0) : Tb(this.smoothed, this.Xk, this.goal, ab, bb), Xb && this.pull.reset(), (0, fb.i)(this.smoothed, Qb.position);
        const lb = !0 === rb.avoidTerrain ? this.pullIn(mb, bb, Qb) : 1;
        let Nb = this.goal;
        if ("target" === rb.offsetSpace) Nb = Qb.position;
        else if (lb < 1) {
          Nb = this.aimOrigin;
          for (let bb = 0; bb < 3; bb++) Nb[bb] = Qb.position[bb] + (this.goal[bb] - this.smoothed[bb]) * lb
        }
        if (wb) {
          const Lb = this.targets.lookHeading(mb),
            Qb = this.targets.pitch(mb),
            Yb = 1 - Math.exp(-bb / 50),
            Hb = (0, Vb.s)(this.eyeHeading + (0, Vb.w)(this.eyeHeading, Lb) * Yb),
            Sb = this.eyePitch + (Qb - this.eyePitch) * Yb,
            rb = mb !== this.IF.localPlayerId && Number.isFinite(Hb) && Number.isFinite(Sb) && !Xb;
          this.eyeHeading = rb ? Hb : (0, Vb.s)(Lb), this.eyePitch = rb ? Sb : Qb, this.base.heading = this.eyeHeading, this.base.pitch = this.eyePitch
        } else {
          var sb;
          this.eyeHeading = NaN, this.eyePitch = NaN, Cb(Nb, rb.lookDirection, null !== (sb = rb.lookAt) && void 0 !== sb ? sb : mb, this.targets, this.base)
        }
        Lb.apply(wb && this.drag.turned ? this.drag.look(this.base, this.dragged) : this.base, Qb), Qb.fov = Gb(rb, this.IF)
      }
      continueFrom(bb) {
        bb instanceof ub && (0, Yb.v)(bb.settings.target, this.settings.target) && ((0, Vb.l)(bb.base, this.base), (0, fb.i)(bb.goal, this.goal), (0, fb.i)(bb.lastFeet, this.lastFeet), this.foundFeet = bb.foundFeet, (0, fb.i)(bb.smoothed, this.smoothed), (0, fb.i)(bb.Xk, this.Xk), this.started = bb.started, this.eyeHeading = bb.eyeHeading, this.eyePitch = bb.eyePitch, bb.settings.anchor === this.settings.anchor && this.drag.qD(bb.drag), !0 === bb.settings.avoidTerrain && this.pull.qD(bb.pull))
      }
      reset(bb) {
        tb(this.base, bb), this.Xk.fill(0), this.started = !1, this.pull.reset(), this.eyeHeading = NaN, this.eyePitch = NaN
      }
      pullIn(bb, Lb, Qb) {
        const Yb = this.targets.aimPoint(bb),
          Vb = Qb.position,
          Hb = Yb ? xb(Yb, Vb) : NaN;
        if (!Yb || !(Hb > 0)) return this.pull.reset(), 1;
        const Sb = this.toCamera;
        for (let fb = 0; fb < 3; fb++) Sb[fb] = (Vb[fb] - Yb[fb]) / Hb;
        const rb = this.pull.update(function(bb, Lb, Qb, Yb) {
          const Vb = bb.raycastTerrain(Lb, Qb, Yb);
          return null !== Vb && Number.isFinite(Vb) ? Math.min(Yb, Math.max(0, Vb - .2)) : Yb
        }(this.IF, Yb, Sb, Hb), Hb, Sb, Lb);
        if (rb >= Hb) return 1;
        for (let fb = 0; fb < 3; fb++) Vb[fb] = Yb[fb] + Sb[fb] * rb;
        return rb / Hb
      }
      placeGoal(bb, Lb) {
        const Qb = this.settings.offset;
        let Yb = Qb[0],
          Vb = Qb[2];
        if ("target" === this.settings.offsetSpace) {
          const bb = this.targets.heading(Lb),
            Hb = Math.cos(bb),
            Sb = Math.sin(bb);
          Yb = Qb[0] * Hb + Qb[2] * Sb, Vb = -Qb[0] * Sb + Qb[2] * Hb
        }
        this.goal[0] = bb[0] + Yb, this.goal[1] = bb[1] + Qb[1], this.goal[2] = bb[2] + Vb
      }
    }
    class cb {
      constructor(bb, Lb, Qb, Yb) {
        var Vb, Hb;
        this.settings = bb, this.IF = Lb, this.sampler = void 0, this.base = void 0, this.resolveTarget = void 0, this.elapsedMs = 0, this.sampler = bb.keyframes.length > 0 ? new ob(bb.keyframes, null === (Vb = bb.smooth) || void 0 === Vb || Vb, null !== (Hb = bb.loop) && void 0 !== Hb && Hb) : null, this.base = (0, fb.e)(Yb, (0, fb.l)()), this.resolveTarget = bb => Qb.aimPoint(bb)
      }
      update(bb, Lb, Qb) {
        this.elapsedMs += bb;
        const Yb = Gb(this.settings, this.IF);
        this.sampler ? this.sampler.sample(this.elapsedMs, this.resolveTarget, Yb, this.base) : this.base.fov = Yb, (0, fb.i)(this.base.position, Qb.position), Qb.fov = this.base.fov, Lb.apply(this.base, Qb)
      }
      continueFrom(bb) {
        bb instanceof cb && (0, Yb.v)(bb.settings.keyframes, this.settings.keyframes) && (this.elapsedMs = bb.elapsedMs, (0, fb.e)(bb.base, this.base))
      }
      reset(bb) {
        tb(this.base, bb), Number.isFinite(this.elapsedMs) || (this.elapsedMs = 0)
      }
    }

    function yb(bb, Lb) {
      return (0, Yb.y)(bb, Lb)
    }
    class Wb {
      constructor(bb, Lb, Qb) {
        var Yb;
        this.settings = bb, this.IF = Lb, this.pose = void 0, this.lastGoodPose = void 0, this.look = void 0, this.targets = void 0, this.mode = void 0, this.warnedNonFinite = !1;
        const Vb = null !== Qb && Qb.settings.mode === bb.mode,
          Hb = Vb ? Qb.pose : Lb.getDefaultPose();
        this.pose = (0, fb.e)(Hb, (0, fb.l)()), this.lastGoodPose = (0, fb.e)(Vb ? Qb.lastGoodPose : Hb, (0, fb.l)()), this.look = new ib(bb.playerLook), this.targets = null !== (Yb = null === Qb || void 0 === Qb ? void 0 : Qb.targets) && void 0 !== Yb ? Yb : new Ib(Lb);
        const Sb = (0, fb.e)(Hb, (0, fb.l)());
        Vb && Qb.look.unapply(Sb, Sb), this.mode = function(bb, Lb, Qb, Yb) {
          switch (bb.mode) {
            case "fixed":
              return new qb(bb, Lb, Qb, Yb);
            case "follow":
              return new ub(bb, Lb, Qb, Yb);
            case "path":
              return new cb(bb, Lb, Qb, Yb);
            case "frame":
              return new kb(bb, Lb, Qb, Yb)
          }
        }(bb, Lb, this.targets, Sb), Vb && (this.look.continueFrom(Qb.look), this.mode.continueFrom(Qb.mode))
      }
      update(bb, Lb) {
        return this.look.update(bb, Lb), this.mode.update(bb, this.look, this.pose, Lb), (0, fb.m)(this.pose) ? (0, fb.e)(this.pose, this.lastGoodPose) : (this.warnedNonFinite || (console.warn("Scripted camera produced a non-finite pose; holding the last good one"), this.warnedNonFinite = !0), (0, fb.e)(this.lastGoodPose, this.pose), this.mode.reset((0, fb.m)(this.lastGoodPose) ? this.lastGoodPose : this.IF.getDefaultPose())), this.pose
      }
    }

    function Db(bb) {
      return [0, 0, bb[2], bb[3]]
    }
    class Ub {
      constructor(bb) {
        this.IF = bb, this.settings = {
          mode: "default"
        }, this.pending = null, this.fade = new rb, this.shot = null, this.blend = null, this.mixed = (0, fb.l)(), this.output = (0, fb.l)(), this.hasOutput = !1, this.loadingPositions = [], this.loadingSlots = Array.from({
          length: 3
        }, (() => [0, 0, 0]))
      }
      setSettings(bb) {
        const Lb = (0, mb.c)(bb);
        if ((0, Yb.v)(Lb, this.pending ? this.pending.settings : this.settings)) return;
        const Qb = yb(this.settings, Lb);
        if (void 0 !== Lb.transition && !Qb) return this.pending = {
          settings: Lb,
          shot: "default" === Lb.mode ? null : new Wb(Lb, this.IF, null)
        }, void this.fade.fadeOut(Lb.transition);
        const Vb = null !== this.pending;
        this.pending = null, !Vb && Qb || this.fade.fadeIn(Yb.m.minTransitionFadeMs), this.show(Lb, !1)
      }
      show(bb, Lb) {
        var Qb, Vb;
        if ((0, Yb.v)(bb, this.settings)) return;
        const Sb = !Lb && yb(this.settings, bb);
        this.settings = bb;
        const rb = null !== this.blend && this.blend.elapsedMs > 0,
          mb = (0, fb.e)(this.hasOutput ? this.output : this.IF.getDefaultPose(), (0, fb.l)());
        if (this.shot = "default" === bb.mode ? null : new Wb(bb, this.IF, Lb ? null : this.shot), Sb) return;
        const Ab = Lb || !this.shot && !this.hasOutput ? 0 : null !== (Qb = bb.blendInMs) && void 0 !== Qb ? Qb : 0;
        if (Ab <= 0) return void(this.blend = null);
        const Fb = (0, Hb.o)(null !== (Vb = bb.blendEasing) && void 0 !== Vb ? Vb : "easeInOut");
        this.blend = {
          from: mb,
          fromScripted: this.hasOutput,
          headingDelta: NaN,
          elapsedMs: 0,
          durationMs: Ab,
          easing: rb ? Db(Fb) : Fb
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
      update(bb, Lb) {
        const Qb = Number.isFinite(bb) && bb > 0 ? bb : 0;
        if (this.fade.advance(Qb) && null !== this.pending) {
          const {
            settings: bb
          } = this.pending;
          this.pending = null, this.show(bb, !0)
        }
        this.loadingPositions.length = 0;
        const Yb = this.pending;
        if (null !== Yb && void 0 !== Yb && Yb.shot) {
          const bb = "path" === Yb.settings.mode ? 0 : Qb;
          this.noteLoadingPosition(Yb.shot.update(bb, fb.b).position)
        }
        if (!this.isActive()) return this.hasOutput = !1, null;
        const Sb = this.shot ? this.shot.update(Qb, Lb) : this.IF.getDefaultPose();
        this.shot && this.noteLoadingPosition(Sb.position);
        const rb = this.blend;
        if (!rb) return this.writeOutput(Sb);
        rb.elapsedMs += Qb;
        const mb = Math.min(1, rb.elapsedMs / rb.durationMs);
        if (rb.headingDelta = Number.isFinite(rb.headingDelta) ? (0, Vb.x)(rb.headingDelta, Sb.heading - rb.from.heading) : (0, Vb.w)(rb.from.heading, Sb.heading), (0, fb.r)(rb.from, Sb, rb.headingDelta, (0, Hb.n)(mb, rb.easing), this.mixed), mb >= 1) {
          if (this.blend = null, !this.shot) return this.hasOutput = !1, null
        } else rb.fromScripted && this.noteLoadingPosition(rb.from.position);
        return this.writeOutput(this.mixed)
      }
      noteLoadingPosition(bb) {
        if (bb.every(Number.isFinite)) {
          const Lb = this.loadingPositions;
          Lb.push((0, fb.i)(bb, this.loadingSlots[Lb.length]))
        }
      }
      writeOutput(bb) {
        const Lb = this.output;
        (0, fb.m)(bb) ? (0, fb.e)(bb, Lb) : this.hasOutput || (0, fb.e)(this.IF.getDefaultPose(), Lb), Lb.pitch = (0, Vb.i)(Lb.pitch);
        const Qb = this.IF.getDefaultFov(),
          Hb = Number.isFinite(Qb) && Qb > 0 && Qb < 180,
          Sb = Hb ? Math.min(Yb.m.minFov, Qb) : Yb.m.minFov,
          rb = Hb ? Math.max(Yb.m.maxFov, Qb) : Yb.m.maxFov;
        return Lb.fov = Number.isFinite(Lb.fov) ? Math.min(rb, Math.max(Sb, Lb.fov)) : rb, this.hasOutput = !0, Lb
      }
    }
  },
  42873: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => Vb,
      e: () => rb,
      i: () => Sb,
      l: () => Hb,
      m: () => mb,
      q: () => fb,
      r: () => Ab
    });
    var Yb = Qb(40235);
    const Vb = {
      Qv: 0,
      bR: 0
    };

    function Hb() {
      return {
        position: [0, 0, 0],
        heading: 0,
        pitch: 0,
        fov: 0
      }
    }

    function Sb(bb, Lb) {
      return Lb[0] = bb[0], Lb[1] = bb[1], Lb[2] = bb[2], Lb
    }

    function rb(bb, Lb) {
      return Sb(bb.position, Lb.position), Lb.heading = bb.heading, Lb.pitch = bb.pitch, Lb.fov = bb.fov, Lb
    }

    function fb(bb, Lb) {
      return Array.isArray(bb) && bb.length === Lb && bb.every(Number.isFinite)
    }

    function mb(bb) {
      return fb(bb.position, 3) && Number.isFinite(bb.heading) && Number.isFinite(bb.pitch) && Number.isFinite(bb.fov)
    }

    function Ab(bb, Lb, Qb, Vb, Hb) {
      for (let Yb = 0; Yb < 3; Yb++) Hb.position[Yb] = bb.position[Yb] + (Lb.position[Yb] - bb.position[Yb]) * Vb;
      return Hb.heading = (0, Yb.s)(bb.heading + Qb * Vb), Hb.pitch = bb.pitch + (Lb.pitch - bb.pitch) * Vb, Hb.fov = bb.fov + (Lb.fov - bb.fov) * Vb, Hb
    }
  },
  42886: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => Pb,
      f: () => Xb
    });
    var Yb = Qb(42883),
      Vb = Qb(42873);
    const Hb = Yb.g,
      Sb = Yb.p,
      rb = Yb.i;

    function fb(bb, Lb, Qb, Yb) {
      return Number.isFinite(bb) ? Math.min(Qb, Math.max(Lb, bb)) : Yb
    }

    function mb(bb, Lb, Qb) {
      return void 0 !== bb && Number.isFinite(bb) ? Math.min(Qb, Math.max(Lb, bb)) : void 0
    }

    function Ab(bb) {
      const Lb = Yb.m.maxCoordinate;
      return [Math.min(Lb, Math.max(-Lb, bb[0])), Math.min(Lb, Math.max(-Lb, bb[1])), Math.min(Lb, Math.max(-Lb, bb[2]))]
    }

    function Fb(bb) {
      return "string" === typeof bb ? bb : (0, Vb.q)(bb, 3) ? Ab(bb) : void 0
    }
    const wb = new RegExp(Yb.s);

    function Xb(bb) {
      return "string" === typeof bb && wb.test(bb)
    }

    function Gb(bb) {
      const Lb = [];
      if (!Array.isArray(bb)) return Lb;
      for (const Qb of bb.slice(0, Yb.m.maxFrameTargets)) {
        const bb = Fb(Qb);
        void 0 === bb || "string" === typeof bb && !Xb(bb) || Lb.push(bb)
      }
      return Lb
    }

    function Tb(bb) {
      if (!(0, Vb.q)(bb, 3)) return;
      const Lb = Math.max(Math.abs(bb[0]), Math.abs(bb[1]), Math.abs(bb[2])),
        Qb = Math.hypot(bb[0] / Lb, bb[1] / Lb, bb[2] / Lb);
      return 0 === Lb || Lb * Qb < Yb.m.minDirectionLength ? void 0 : [bb[0] / Lb / Qb, bb[1] / Lb / Qb, bb[2] / Lb / Qb]
    }

    function kb(bb) {
      if (void 0 !== bb) return "string" === typeof bb ? Hb.includes(bb) ? bb : void 0 : (0, Vb.q)(bb, 4) ? [fb(bb[0], 0, 1, 0), fb(bb[1], Yb.m.minEasingY, Yb.m.maxEasingY, 0), fb(bb[2], 0, 1, 1), fb(bb[3], Yb.m.minEasingY, Yb.m.maxEasingY, 1)] : "linear"
    }

    function ib(bb) {
      if (bb) return {
        maxYaw: fb(bb.maxYaw, 0, Yb.m.maxPlayerLook, 0),
        maxPitch: fb(bb.maxPitch, 0, Yb.m.maxPlayerLook, 0),
        returnMs: mb(bb.returnMs, 0, Yb.m.maxReturnMs)
      }
    }
    const ab = new RegExp(Yb.d);

    function lb(bb) {
      var Lb;
      if ("object" !== typeof bb || null === bb) return;
      const Qb = Yb.m.maxTransitionMs,
        Vb = Yb.m.minTransitionFadeMs;
      return {
        colour: "string" === typeof bb.colour && ab.test(bb.colour) ? bb.colour : Yb.f,
        outMs: fb(bb.outMs, Vb, Qb, Vb),
        holdMs: fb(null !== (Lb = bb.holdMs) && void 0 !== Lb ? Lb : 0, 0, Qb, 0),
        inMs: fb(bb.inMs, Vb, Qb, Vb)
      }
    }

    function Nb(bb) {
      return !0 === bb || void 0
    }

    function sb(bb) {
      if ("object" !== typeof bb || null === bb) return !1;
      const Lb = bb.lookAt;
      return Number.isFinite(bb.timeMs) && (0, Vb.q)(bb.position, 3) && (void 0 === Lb || "string" === typeof Lb || (0, Vb.q)(Lb, 3))
    }

    function xb(bb) {
      return {
        ...bb,
        timeMs: fb(bb.timeMs, 0, Yb.m.maxPathMs, 0),
        position: Ab(bb.position),
        lookAt: Fb(bb.lookAt),
        lookDirection: Tb(bb.lookDirection),
        fov: mb(bb.fov, Yb.m.minFov, Yb.m.maxFov),
        easing: kb(bb.easing)
      }
    }

    function zb(bb) {
      const Lb = [];
      if (!Array.isArray(bb)) return Lb;
      for (const Qb of bb.slice(0, Yb.m.maxKeyframes)) {
        if (!sb(Qb)) continue;
        const bb = xb(Qb);
        (0 === Lb.length || bb.timeMs > Lb[Lb.length - 1].timeMs) && Lb.push(bb)
      }
      return Lb
    }

    function Pb(bb) {
      if ("object" !== typeof bb || null === bb) return {
        mode: "default"
      };
      const Lb = {
          blendInMs: mb(bb.blendInMs, 0, Yb.m.maxBlendInMs),
          blendEasing: kb(bb.blendEasing),
          transition: lb(bb.transition),
          letterbox: Nb(bb.letterbox),
          hideHud: Nb(bb.hideHud)
        },
        Qb = {
          mode: "default",
          ...Lb
        };
      if ("default" === bb.mode || "fixed" === bb.mode && !(0, Vb.q)(bb.position, 3)) return Qb;
      const Hb = {
        ...Lb,
        fov: mb(bb.fov, Yb.m.minFov, Yb.m.maxFov),
        playerFacing: (wb = bb.playerFacing, Sb.includes(wb) ? wb : void 0),
        playerLook: ib(bb.playerLook)
      };
      var wb, Xb, ab;
      switch (bb.mode) {
        case "fixed":
          return {
            ...bb, ...Hb, position: Ab(bb.position), lookAt: Fb(bb.lookAt), lookDirection: Tb(bb.lookDirection)
          };
        case "follow":
          return {
            ...bb, ...Hb, target: "string" === typeof bb.target ? bb.target : void 0, anchor: (ab = bb.anchor, rb.includes(ab) ? ab : void 0), lookAt: Fb(bb.lookAt), offset: (Xb = bb.offset, Array.isArray(Xb) ? [fb(Xb[0], -Yb.m.maxOffset, Yb.m.maxOffset, 0), fb(Xb[1], -Yb.m.maxOffset, Yb.m.maxOffset, 0), fb(Xb[2], -Yb.m.maxOffset, Yb.m.maxOffset, 0)] : [0, 0, 0]), lookDirection: Tb(bb.lookDirection), smoothMs: mb(bb.smoothMs, 0, Yb.m.maxSmoothMs)
          };
        case "path":
          return {
            ...bb, ...Hb, keyframes: zb(bb.keyframes)
          };
        case "frame":
          return {
            ...bb, ...Hb, targets: Gb(bb.targets), viewHeading: mb(bb.viewHeading, -Yb.m.maxFrameHeading, Yb.m.maxFrameHeading), viewElevation: mb(bb.viewElevation, 0, Yb.m.maxFrameElevation), padding: mb(bb.padding, 0, Yb.m.maxFrameDistance), closestDistance: mb(bb.closestDistance, 0, Yb.m.maxFrameDistance), furthestDistance: mb(bb.furthestDistance, 0, Yb.m.maxFrameDistance), smoothMs: mb(bb.smoothMs, 0, Yb.m.maxSmoothMs)
          };
        default:
          return Qb
      }
    }
  },
  42913: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => Yb
    });
    const Yb = {
      message: [{
        translationKey: "general:bunnyHoppingDisabled"
      }],
      timeoutLength: 2e3,
      type: "Error"
    }
  },
  42636: (bb, Lb, Qb) => {
    function Yb(bb, Lb) {
      return Number.isFinite(bb) ? bb : Lb
    }
    Qb.d(Lb, {
      b: () => Yb
    })
  },
  42826: (bb, Lb, Qb) => {
    function Yb(bb, Lb) {
      return Lb.set(bb), Lb
    }
    Qb.d(Lb, {
      e: () => Yb
    })
  },
  42633: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => Sb,
      c: () => rb
    });
    var Yb = Qb(42636);
    const Vb = "lavaEnter",
      Hb = "lavaExit",
      Sb = [Vb, Hb];
    class rb {
      constructor(bb) {
        this.host = bb, this.primed = !1, this.bodyIn = !1, this.inSinceMs = 1 / 0, this.outSinceMs = -1 / 0, this.lastEnterMs = -1 / 0, this.exitPending = !1, this.lastJumpMs = -1 / 0, this.prevEligible = !1, this.prevVy = 0, this.prevHspeed = 0
      }
      get wantsEligible() {
        return this.bodyIn || this.exitPending
      }
      pF(bb) {
        const Lb = bb.bodyInLava,
          Qb = this.prevVy,
          Vb = this.prevHspeed;
        this.prevVy = (0, Yb.b)(bb.bZ, 0), this.prevHspeed = (0, Yb.b)(bb.hspeed, 0);
        const Sb = this.prevEligible;
        this.prevEligible = bb.eligible, this.primed || (this.primed = !0, this.bodyIn = Lb, this.inSinceMs = Lb ? bb.nowMs : 1 / 0, this.outSinceMs = Lb ? 1 / 0 : -1 / 0, this.lastJumpMs = bb.nowMs), bb.jumped && (this.lastJumpMs = bb.nowMs), Lb !== this.bodyIn && (this.bodyIn = Lb, Lb ? this.enter(bb, Qb, Vb) : (this.outSinceMs = bb.nowMs, this.exitPending = bb.eligible && Sb && !bb.jumped && bb.nowMs - this.inSinceMs >= 300, this.inSinceMs = 1 / 0)), this.exitPending && (!bb.eligible || bb.jumped ? this.exitPending = !1 : bb.nowMs - this.outSinceMs >= 700 && (this.exitPending = !1, this.host.play(Hb, .22, .95 + .1 * this.host.random())))
      }
      reset() {
        this.primed = !1, this.bodyIn = !1, this.inSinceMs = 1 / 0, this.outSinceMs = -1 / 0, this.lastEnterMs = -1 / 0, this.exitPending = !1, this.lastJumpMs = -1 / 0, this.prevEligible = !1, this.prevVy = 0, this.prevHspeed = 0
      }
      enter(bb, Lb, Qb) {
        const Hb = bb.nowMs - this.outSinceMs;
        if (this.outSinceMs = 1 / 0, this.inSinceMs = bb.nowMs, this.exitPending = !1, !bb.eligible || !(bb.nowMs - this.lastJumpMs >= 1e3) || !(Hb >= 1e3) || !(bb.nowMs - this.lastEnterMs >= 1e3)) return;
        this.lastEnterMs = bb.nowMs;
        const Sb = Math.max(-Math.min((0, Yb.b)(bb.bZ, Lb), Lb), .5 * Math.max((0, Yb.b)(bb.hspeed, Qb), Qb)),
          rb = Math.min(1, Math.max(0, (0, Yb.b)(Sb, 0) / 15));
        this.host.play(Vb, .3 + (.55 - .3) * rb, .95 + .1 * this.host.random())
      }
    }
  },
  42643: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => Hb
    });
    var Yb = Qb(42633),
      Vb = Qb(42648);
    const Hb = [...Yb.b, ...Vb.f]
  },
  42821: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => Sb
    });
    var Yb = Qb(3897),
      Vb = Qb.n(Yb);
    const Hb = [1, 1, 1];

    function Sb(bb) {
      if (!bb) return [...Hb];
      try {
        const [Lb, Qb, Yb] = Vb()(bb).rgb().array();
        return [Lb / 255, Qb / 255, Yb / 255]
      } catch (Lb) {
        return console.warn(`Invalid groundArrowPath colour "${bb}":`, Lb), [...Hb]
      }
    }
  },
  42909: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => rb,
      f: () => mb,
      g: () => fb
    });
    var Yb = Qb(983),
      Vb = Qb(4991);
    const Hb = /\/textures\/skyBoxes\/(space_blue|space_lightblue|space_red_2|space_white)\/(_[np][xyz]\.jpg)$/,
      Sb = 512;

    function rb(bb) {
      var Lb;
      const Qb = Math.min(screen.width, screen.height) * (null !== (Lb = (0, Yb.c)()) && void 0 !== Lb ? Lb : (0, Vb.l)());
      return Math.max(window.innerHeight * (0, Vb.l)(), Qb) / (0, Vb.m)(bb)
    }

    function fb(bb, Lb, Qb) {
      return Lb / (2 * Math.tan(Qb / 2)) > Sb ? bb : mb(bb)
    }

    function mb(bb) {
      return bb.map((bb => bb.replace(Hb, "/textures/skyBoxes/$1/1024/$2")))
    }
  },
  42648: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => Ab,
      f: () => Fb,
      g: () => wb
    });
    var Yb = Qb(42636);
    const Vb = "waterEnter",
      Hb = "waterDive",
      Sb = "waterSwim",
      rb = "waterUnder",
      fb = "waterMove",
      mb = "waterBubble",
      Ab = [rb, fb],
      Fb = [Vb, Hb, Sb, mb, ...Ab];
    class wb {
      constructor(bb) {
        this.host = bb, this.primed = !1, this.bodyIn = !1, this.eyeIn = !1, this.outSinceMs = -1 / 0, this.outY = 0, this.outPeak = -1 / 0, this.outLanded = !1, this.floorMs = -1 / 0, this.floorY = 0, this.lastSplashMs = -1 / 0, this.swum = 0, this.eyeOutSinceMs = -1 / 0, this.eyeInSinceMs = 1 / 0, this.looping = !1, this.loopQuietSinceMs = 1 / 0, this.speed = 0, this.speedMs = -1 / 0, this.moveLevel = 0, this.moveMs = -1 / 0, this.nextBubbleMs = 1 / 0, this.prevHspeed = 0
      }
      pF(bb) {
        const Lb = bb.eligible && bb.bodyInWater,
          Qb = bb.eligible && bb.eyeInWater;
        this.primed || (this.primed = !0, this.bodyIn = Lb, this.outSinceMs = Lb ? 1 / 0 : -1 / 0, this.left(bb.y, !1)), Lb !== this.bodyIn ? (this.bodyIn = Lb, Lb ? this.enter(bb) : (this.outSinceMs = bb.nowMs, this.left(bb.y, bb.onGround || bb.nowMs - this.floorMs <= 500 && bb.y - this.floorY <= 1.5))) : Lb || (bb.jumped && this.left(bb.y, !1), bb.y > this.outPeak && (this.outPeak = bb.y), this.outLanded ||= bb.onGround), Lb && bb.onGround && (this.floorMs = bb.nowMs, this.floorY = bb.y), Lb && !bb.onGround && bb.hspeed >= 1 && bb.CS > 0 && (this.swum += bb.CS, this.swum >= 3 && (this.swum = 0, this.host.play(Sb, .1, .9 + .2 * this.host.random()))), this.swimSpeed(bb, Lb), this.eye(Qb, Lb, bb.nowMs), this.prevHspeed = (0, Yb.b)(bb.hspeed, 0)
      }
      reset() {
        if (this.looping) {
          for (const bb of Ab) this.host.stopLoop(bb);
          this.looping = !1
        }
        this.eyeIn = !1, this.host.muffle(!1), this.primed = !1, this.bodyIn = !1, this.swum = 0, this.loopQuietSinceMs = 1 / 0, this.eyeOutSinceMs = -1 / 0, this.eyeInSinceMs = 1 / 0, this.outPeak = -1 / 0, this.outLanded = !1, this.floorMs = -1 / 0, this.speed = 0, this.speedMs = -1 / 0, this.moveLevel = 0, this.moveMs = -1 / 0, this.nextBubbleMs = 1 / 0, this.prevHspeed = 0
      }
      left(bb, Lb) {
        this.outY = bb, this.outPeak = bb, this.outLanded = Lb
      }
      enter(bb) {
        const Lb = bb.nowMs - this.outSinceMs;
        this.outSinceMs = 1 / 0;
        const Qb = Lb >= 1e3,
          Yb = this.outLanded || this.outPeak - this.outY >= 1;
        (Qb || Yb) && (this.swum = 0);
        const Sb = bb.nowMs - this.lastSplashMs;
        if (bb.jumped || !Qb && !Yb || !(Sb >= 500)) return;
        const rb = -Math.min(bb.bZ, bb.prevVy),
          fb = Qb ? Math.max(rb, Math.min(.5 * Math.max(bb.hspeed, this.prevHspeed), 14)) : rb;
        if (!(fb >= 2)) return;
        this.lastSplashMs = bb.nowMs;
        const mb = Sb >= 1e3 ? 1 : .5,
          Ab = this.host.random();
        fb >= 15 ? this.host.play(Hb, mb * (.35 + .25 * Math.min(1, (fb - 15) / 9)), .92 + .08 * Ab) : this.host.play(Vb, mb * (.1 + (fb - 2) / 13 * .3), .95 + .15 * Ab)
      }
      swimSpeed(bb, Lb) {
        if (!Lb && !this.eyeIn) return this.speed = 0, void(this.speedMs = bb.nowMs);
        const Qb = Math.max(bb.hspeed, .5 * Math.abs(bb.bZ)),
          Yb = Math.max(0, Math.min(1, (bb.nowMs - this.speedMs) / 250));
        this.speed += ((Number.isFinite(Qb) ? Qb : 0) - this.speed) * (Number.isNaN(Yb) ? 1 : Yb), this.speedMs = bb.nowMs
      }
      swimLayer(bb) {
        const Lb = Math.max(0, Math.min(1, (this.speed - 1) / 4.5)),
          Qb = .16 * Lb * Math.sqrt(Lb),
          Yb = Math.abs(Qb - this.moveLevel);
        !(Yb >= .02 || Yb > 0 && (Qb <= 0 || Qb >= .16)) || bb - this.moveMs < 300 || (this.moveLevel = Qb, this.moveMs = bb, this.host.fadeLoop(fb, Qb, 300))
      }
      eye(bb, Lb, Qb) {
        if (bb) {
          if (this.eyeOutSinceMs = -1 / 0, !this.eyeIn) {
            if (this.eyeInSinceMs === 1 / 0 && (this.eyeInSinceMs = Qb), !(Qb - this.eyeInSinceMs >= 200)) return;
            if (this.eyeIn = !0, this.host.muffle(!0), !this.looping) {
              for (const bb of Ab) this.host.startLoop(bb);
              this.looping = !0
            }
            this.host.fadeLoop(rb, .06, 300), this.loopQuietSinceMs = 1 / 0, this.moveMs = -1 / 0, this.nextBubbleMs = Qb + 1500 * (1 + this.host.random())
          }
          if (this.swimLayer(Qb), Qb >= this.nextBubbleMs) {
            this.nextBubbleMs = Qb + 3e3 * (1 + 2 * this.host.random());
            const bb = .08 * (.5 + .5 * this.host.random());
            this.host.play(mb, bb, .75 + .6 * this.host.random())
          }
        } else {
          if (this.eyeInSinceMs = 1 / 0, this.eyeIn) return this.eyeOutSinceMs === -1 / 0 && (this.eyeOutSinceMs = Qb), Qb - this.eyeOutSinceMs >= (Lb ? 1e3 : 150) ? (this.eyeIn = !1, this.host.muffle(!1), this.host.fadeLoop(rb, 0, 250), this.moveLevel > 0 && (this.host.fadeLoop(fb, 0, 250), this.moveLevel = 0), void(this.loopQuietSinceMs = Qb)) : void this.swimLayer(Qb);
          if (this.looping && Qb - this.loopQuietSinceMs >= 3e3) {
            for (const bb of Ab) this.host.stopLoop(bb);
            this.looping = !1, this.loopQuietSinceMs = 1 / 0
          }
        }
      }
    }
  },
  6805: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      A: () => eb,
      B: () => Kb,
      E: () => ab,
      G: () => Sb,
      K: () => rb,
      N: () => gb,
      c: () => Pb,
      f: () => Nb,
      g: () => Mb,
      j: () => pb,
      k: () => ib,
      n: () => xb,
      o: () => lb,
      s: () => sb,
      w: () => Jb
    });
    var Yb = Qb(6811);
    const Vb = {
      lockPointer: () => !1,
      unlockPointer: () => {},
      leaveGame: () => {}
    };
    let Hb = Vb;

    function Sb(bb) {
      Hb = null !== bb && void 0 !== bb ? bb : Vb
    }

    function rb() {
      return Hb
    }
    const fb = new Set,
      mb = new Set;
    let Ab = -1;
    const Fb = new Set,
      wb = new Set;
    let Xb = 0,
      Gb = 0;
    const Tb = new Set,
      kb = new Set;

    function ib(bb) {
      return fb.add(bb), () => {
        fb.delete(bb)
      }
    }

    function ab(bb, Lb) {
      for (const Yb of fb) try {
        Yb(bb)
      } catch (Qb) {
        Lb(Qb)
      }
    }

    function lb(bb) {
      return mb.add(bb), () => {
        mb.delete(bb)
      }
    }

    function Nb(bb, Lb) {
      const Qb = Ab < 0 ? 0 : bb - Ab;
      Ab = bb;
      for (const Vb of mb) try {
        Vb(Qb)
      } catch (Yb) {
        Lb(Yb)
      }
    }

    function sb(bb) {
      return Fb.add(bb), () => {
        Fb.delete(bb)
      }
    }

    function xb(bb) {
      return wb.add(bb), () => {
        wb.delete(bb)
      }
    }
    let zb = 0;

    function Pb(bb) {
      zb += bb
    }

    function gb() {
      const bb = zb;
      return zb = 0, bb
    }

    function Jb(bb) {
      return Tb.add(bb), () => {
        Tb.delete(bb)
      }
    }

    function eb(bb) {
      return kb.add(bb), () => {
        kb.delete(bb)
      }
    }

    function Kb() {
      Xb = 0, Gb = 0, Ab = -1
    }

    function pb(bb, Lb) {
      if ("paced" === bb) return Gb += Lb, null;
      if ("drawn" !== bb && "skipped" !== bb) return null;
      const Qb = Lb + Gb;
      return Gb = 0, Qb
    }

    function Mb(bb, Lb, Qb, Vb) {
      const Hb = (0, Yb.j)(Lb),
        Sb = bb > 0 ? performance.now() : 0;
      for (let Yb = 0; Yb < bb; Yb++)
        for (const bb of Tb) try {
          bb()
        } catch (rb) {
          Vb(rb)
        }
      if (bb > 0 && Pb(performance.now() - Sb), null !== Qb) {
        for (const bb of Fb) try {
          bb(Qb)
        } catch (rb) {
          Vb(rb)
        }
        Xb += Qb
      }
      if ("drawn" === Lb) {
        const bb = Xb;
        Xb = 0;
        for (const Lb of wb) try {
          Lb(bb)
        } catch (rb) {
          Vb(rb)
        }
      }
      for (const Yb of kb) try {
        Yb(bb, Hb)
      } catch (rb) {
        Vb(rb)
      }
    }
  },
  6824: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => fb,
      i: () => Hb,
      k: () => rb
    });
    var Yb = Qb(3789),
      Vb = Qb(6830);

    function Hb(bb) {
      let {
        action: Lb,
        flags: Qb
      } = bb;
      return "mid-fire" === Lb && 0 !== (Qb & Yb.b.AltLeftClick)
    }
    const Sb = new Set;

    function rb(bb) {
      return Sb.add(bb), () => {
        Sb.delete(bb)
      }
    }

    function fb(bb) {
      const Lb = Vb.d[255 & bb];
      if (void 0 === Lb) return;
      const Qb = bb >>> 8 & 255,
        Hb = {
          action: Lb,
          down: 0 !== (Qb & Yb.b.Down),
          flags: Qb,
          press: bb >>> 16
        };
      for (const Yb of Sb) Yb(Hb)
    }
  },
  6830: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => Vb,
      h: () => Hb,
      i: () => Sb,
      k: () => Yb,
      n: () => rb
    });
    const Yb = {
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
      Vb = ["forward", "backward", "left", "right", "sprint", "jump", "crouch", "primary-fire", "alt-fire", "SpecialAction1", "SpecialAction2", "ReloadGun", "DropItem", "mid-fire", "Zoom", "SwapCameraZoom", "OpenInventory", "OpenLobbyLeaderboard", "OpenShop", "OpenCharacterCustomization", "OpenSettings", "OpenInviteLink", "OpenTasksAndLeaderboard", "OpenCodeEditor", "OpenEmoteWheel", "HideUi", "ShowDebugOverlay", "HotBarSlot1", "HotBarSlot2", "HotBarSlot3", "HotBarSlot4", "HotBarSlot5", "HotBarSlot6", "HotBarSlot7", "HotBarSlot8", "HotBarSlot9", "HotBarSlot10", "toggleFreeCam", "freeCamForward", "freeCamBackward", "freeCamLeft", "freeCamRight", "freeCamUp", "freeCamDown", "recordGame", "recordClip", "replayViewerOpen", "replayPlayPause", "replaySkipBack", "replaySkipForward", "replayChangeCameraMode", "replayLoad", "replaySave", "replaySaveAs", "replayExit", "replaySpeedUp", "replaySpeedDown", "replayTimelineZoomIn", "replayTimelineZoomOut", "replayRecordKeyframe", "replayExportVideo", "AltHeld", "CtrlCrouch", "KeyYPressed", "KeyXPressed", "ToggleFullCoordinateOverlay", "TouchAction1", "TouchAction2", "TouchAction3", "TouchDig", "TouchHold", "TouchTap", "TouchInteract", "TouchBoost", "Custom0", "Custom1", "Custom2", "Custom3", "Custom4", "Custom5", "Custom6", "Custom7", "Custom8", "Custom9", "Custom10", "Custom11", "Custom12", "Custom13", "Custom14", "Custom15"],
      Hb = {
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
      Sb = {
        jump: [188],
        crouch: [189],
        SwapCameraZoom: [190],
        Zoom: [191],
        "primary-fire": [195],
        "alt-fire": [196]
      },
      rb = [16]
  },
  6832: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => rb,
      e: () => Sb,
      i: () => mb
    });
    var Yb = Qb(3789),
      Vb = Qb(3796);
    const Hb = new Set(["button", "checkbox", "color", "file", "image", "radio", "range", "reset", "submit"]);

    function Sb(bb) {
      return bb instanceof HTMLElement && (!!(bb.isContentEditable || bb instanceof HTMLTextAreaElement || bb instanceof HTMLSelectElement) || bb instanceof HTMLInputElement && !Hb.has(bb.type))
    }

    function rb(bb) {
      let Lb = null;
      const Qb = Qb => {
          const Vb = Sb(Qb);
          Vb !== Lb && (Lb = Vb, bb(Yb.f.UiCapture, Yb.t.Keyboard, 0, 0, Vb ? Yb.t.Keyboard : 0))
        },
        Vb = bb => {
          Qb(bb.target)
        },
        Hb = bb => {
          Qb(bb.relatedTarget)
        },
        rb = () => {
          Qb(document.activeElement)
        },
        fb = {
          capture: !0,
          passive: !0
        };
      return document.addEventListener("focusin", Vb, fb), document.addEventListener("focusout", Hb, fb), document.addEventListener("keydown", rb, fb), Qb(document.activeElement), () => {
        document.removeEventListener("focusin", Vb, fb), document.removeEventListener("focusout", Hb, fb), document.removeEventListener("keydown", rb, fb)
      }
    }
    const fb = new Map;

    function mb(bb, Lb) {
      var Qb;
      let Yb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ui";
      fb.set(Yb, (null !== (Qb = fb.get(Yb)) && void 0 !== Qb ? Qb : 0) & ~bb | Lb & bb);
      let Hb = 0;
      for (const Vb of fb.values()) Hb |= Vb;
      return (0, Vb.x)(bb, Hb & bb)
    }
  },
  42808: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => Vb
    });
    var Yb = Qb(901);

    function Vb(bb, Lb, Qb, Vb, Hb, Sb, rb, fb, mb, Ab, Fb) {
      const wb = Yb.f.aF,
        Xb = Hb - Qb;
      let Gb = Xb * (Sb - Vb);
      Ab.fill(0, 0, Gb);
      for (let Yb = Math.floor((fb - 1) / wb);
        (Yb + 1) * wb > rb; Yb--) {
        const Tb = Yb * wb;
        for (let kb = Math.floor(Qb / wb); kb * wb < Hb; kb++) {
          const ib = kb * wb,
            ab = Math.max(Qb - ib, 0),
            lb = Math.min(Hb - ib, wb);
          for (let Hb = Math.floor(Vb / wb); Hb * wb < Sb; Hb++) {
            const Nb = bb(kb, Yb, Hb);
            if (!Nb) continue;
            const sb = Hb * wb,
              xb = Math.max(Vb - sb, 0),
              zb = Math.min(Sb - sb, wb),
              Pb = Nb.uX,
              gb = Nb.Uw,
              Jb = gb.data;
            for (let bb = Math.min(fb - 1 - Tb, wb - 1); bb >= Math.max(rb - Tb, 0); bb--) {
              const Yb = Pb[bb],
                Hb = Yb === Lb;
              if (Hb || 0 !== mb[Yb]) {
                for (let Lb = ab; Lb < lb; Lb++)
                  for (let Sb = xb; Sb < zb; Sb++) {
                    const rb = (sb + Sb - Vb) * Xb + ib + Lb - Qb;
                    if (0 !== Ab[rb]) continue;
                    const fb = Hb ? Jb[gb.index(Lb, bb, Sb)] : Yb;
                    0 !== mb[fb] && (Ab[rb] = fb, Fb[rb] = Tb + bb, Gb--)
                  }
                if (0 === Gb) return
              }
            }
          }
        }
      }
    }
  },
  36525: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => Hb,
      g: () => rb,
      h: () => Sb,
      j: () => Vb,
      n: () => Yb
    });
    const Yb = {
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
      Vb = "/textures/dayNight/sun.png",
      Hb = "/textures/dayNight/moon.png",
      Sb = "/textures/dayNight/stars",
      rb = ["_px.png", "_py.png", "_pz.png", "_nx.png", "_ny.png", "_nz.png"]
  },
  42085: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => fb,
      f: () => Hb,
      i: () => rb,
      k: () => Sb,
      l: () => mb
    });
    const Yb = 64,
      Vb = 8e3,
      Hb = 20,
      Sb = 10,
      rb = 5e3,
      fb = rb + 3e3;

    function mb(bb, Lb) {
      const Qb = JSON.stringify(Lb);
      return 0 === bb.length || bb.length > Yb || Qb.length > Vb ? (console.error(`Not sending game message ${JSON.stringify(bb.slice(0,Yb))}: its type must be 1-${Yb} characters and its data's JSON at most ${Vb} (${Qb.length})`), null) : {
        dA: bb,
        bF: Qb
      }
    }
  },
  42933: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => Hb,
      e: () => rb
    });
    var Yb = Qb(445),
      Vb = Qb(6028);
    const Hb = new Set(Vb.l),
      Sb = new Map;

    function rb(bb, Lb) {
      let Qb = Sb.get(Lb);
      void 0 === Qb && (Qb = new Map, Sb.set(Lb, Qb));
      let Vb = Qb.get(bb);
      return void 0 === Vb && (Vb = `${bb}${(0,Yb.w)(Lb)}`, Qb.set(bb, Vb)), Vb
    }
  },
  42883: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => Fb,
      f: () => wb,
      g: () => Yb,
      i: () => Vb,
      m: () => mb,
      p: () => Hb,
      s: () => Ab,
      v: () => fb,
      y: () => rb
    });
    const Yb = ["linear", "easeIn", "easeOut", "easeInOut"],
      Vb = ["feet", "eye"],
      Hb = ["movement", "camera", "cursor"],
      Sb = ["targets", "playerFacing", "blendInMs", "blendEasing", "transition", "letterbox", "hideHud"];

    function rb(bb, Lb) {
      return fb(bb, Lb, Sb)
    }

    function fb(bb, Lb) {
      let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      if (bb === Lb || Number.isNaN(bb) && Number.isNaN(Lb)) return !0;
      if ("object" !== typeof bb || "object" !== typeof Lb || null === bb || null === Lb || Array.isArray(bb) !== Array.isArray(Lb)) return !1;
      const Yb = bb,
        Vb = Lb;
      for (const Hb of new Set([...Object.keys(Yb), ...Object.keys(Vb)]))
        if (!Qb.includes(Hb) && !fb(Yb[Hb], Vb[Hb])) return !1;
      return !0
    }
    const mb = {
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
      Ab = "^-[1-9][0-9]*$",
      Fb = "^#[0-9a-fA-F]{6}$",
      wb = "#000000"
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);