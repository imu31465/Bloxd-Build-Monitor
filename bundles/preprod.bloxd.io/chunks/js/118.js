export const id = 118;
export const ids = [118];
export const modules = {
  43467: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => bt,
      f: () => Rt
    });
    var Lt = ht(42693);
    const Rt = {
        now: () => performance.now(),
        after: (tt, pt) => {
          const ht = setTimeout(pt, tt);
          return () => {
            clearTimeout(ht)
          }
        }
      },
      At = Lt.d / Lt.i * 1e3 + 200;
    class bt {
      constructor(tt, pt, ht) {
        this.send = tt, this.isSuspended = pt, this.clock = ht, this.sentAt = [], this.held = [], this.cancelFlush = null
      }
      push(tt, pt) {
        const ht = (0, Lt.j)(tt, pt);
        null !== ht && (0 !== this.held.length || this.isSuspended() || !this.canSend() ? this.held.length >= 100 ? console.warn(`Dropping game message ${JSON.stringify(tt)}: 100 are already waiting to be sent`) : (this.held.push({
          message: ht,
          heldAt: this.clock.now()
        }), this.scheduleFlush()) : this.sendNow(ht))
      }
      clear() {
        this.held.length = 0, null !== this.cancelFlush && (this.cancelFlush(), this.cancelFlush = null)
      }
      canSend() {
        return this.sentAt.length < Lt.d || this.clock.now() - this.sentAt[0] >= At
      }
      sendNow(tt) {
        this.sentAt.push(this.clock.now()), this.sentAt.length > Lt.d && this.sentAt.shift(), this.send(tt)
      }
      dropIfExpired() {
        if (0 === this.held.length || this.clock.now() - this.held[0].heldAt <= Lt.h) return;
        const tt = this.held.map((tt => {
          let {
            message: pt
          } = tt;
          return pt.te
        }));
        this.held.length = 0, console.warn(`Dropping ${tt.length} game messages, the oldest held over ${Lt.h} ms: ${JSON.stringify(tt)}`)
      }
      scheduleFlush() {
        if (null !== this.cancelFlush) return;
        const tt = this.isSuspended() ? 250 : this.sentAt[0] + At - this.clock.now();
        this.cancelFlush = this.clock.after(tt, (() => {
          for (this.cancelFlush = null, this.dropIfExpired(); this.held.length > 0 && !this.isSuspended() && this.canSend();) {
            const tt = this.held[0];
            this.held.shift(), this.sendNow(tt.message)
          }
          this.held.length > 0 && this.scheduleFlush()
        }))
      }
    }
  },
  42943: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => At,
      e: () => Rt
    });
    const Lt = new Map;

    function Rt(tt, pt) {
      Lt.set(tt, pt)
    }

    function At(tt) {
      return tt ? Lt.get(tt) : void 0
    }
  },
  44194: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => Rt
    });
    var Lt = ht(42423);

    function Rt(tt, pt, ht) {
      var Rt, At, bt, Ut, Gt, et, kt;
      const mt = (0, Lt.d)(tt, pt, ht[0], ht[1], ht[2]),
        Tt = mt ? null !== (Rt = mt.textCell) && void 0 !== Rt ? Rt : mt.rect.anchor : ht,
        Ot = pt(Tt[0], Tt[1], Tt[2]);
      return {
        pos: [ht[0], ht[1], ht[2]],
        noticeboardSpan: mt && {
          width: mt.rect.width,
          height: mt.rect.height
        },
        text: null !== (At = null === Ot || void 0 === Ot || null === (bt = Ot.persisted) || void 0 === bt || null === (Ut = bt.shared) || void 0 === Ut ? void 0 : Ut.text) && void 0 !== At ? At : "",
        textSize: null !== (Gt = null === Ot || void 0 === Ot || null === (et = Ot.persisted) || void 0 === et || null === (kt = et.shared) || void 0 === kt ? void 0 : kt.textSize) && void 0 !== Gt ? Gt : null
      }
    }
  },
  42727: (tt, pt, ht) => {
    function Lt(tt) {
      switch (tt.kind) {
        case void 0:
        case "flatEmissive":
          return !1;
        case "chevronPath":
        case "furnaceFire":
          return !0
      }
    }
    ht.d(pt, {
      e: () => Rt,
      g: () => At,
      i: () => Lt
    });
    const Rt = 4,
      At = 3
  },
  43534: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => Rt,
      d: () => At
    });
    var Lt = ht(432);
    const Rt = new Set(["bedwars", "bridgeBattle", "buildAFactory2", "carDash", "classic", "clutch", "containmentBreach", "cooking", "defusal", "frontline", "goalRush", "greenville", "hideseek", "luckyBedwars", "murderMystery", "ninetyNineNights", "oneBlock", "plots", "pvpCiv", "secretSanta", "shooting", "skyIslands", "skyblock", "snowballForts", "tsunami"]);
    class At {
      constructor(tt) {
        this.importGame = tt, this.loads = new Map, this.loaded = new Map
      }
      load(tt) {
        const pt = (0, Lt.gc)(tt);
        if (!Rt.has(pt)) return Promise.resolve(void 0);
        let ht = this.loads.get(pt);
        return ht || (ht = this.importGame(pt).then((tt => {
          const ht = tt.default;
          if ("function" !== typeof ht) throw new Error(`${pt}'s client code has no default-exported factory`);
          return this.loaded.set(pt, ht), ht
        })).catch((tt => {
          throw this.loads.delete(pt), tt
        })), this.loads.set(pt, ht)), ht
      }
      loadedFactory(tt) {
        const pt = (0, Lt.gc)(tt);
        if (!Rt.has(pt)) return;
        const ht = this.loaded.get(pt);
        if (!ht) throw new Error(`${pt}'s client code started before it loaded`);
        return ht
      }
    }
  },
  43525: (tt, pt, ht) => {
    function Lt(tt, pt) {
      return Object.values({
        ...tt,
        ...pt
      }).filter((tt => null !== tt))
    }
    ht.d(pt, {
      b: () => Lt
    })
  },
  44200: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => bt
    });
    var Lt = ht(12051),
      Rt = ht(37457),
      At = ht(5678);

    function bt(tt) {
      if (tt === Lt.b) return 0;
      const pt = (0, At.c)(tt);
      if (void 0 !== pt && pt <= Rt.MAX_BLOCK_ID) return pt;
      const ht = (0, At.c)(tt.split("|")[0]);
      if (void 0 !== ht && ht <= Rt.MAX_BLOCK_ID && (0, Rt.rootMetaDescOf)(ht) === tt) return ht;
      throw new Error(`Invalid block name. You sent ${tt}. The only valid block names are 'Air' and those contained within the blockMetadata.ts file`)
    }
  },
  43580: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => Rt
    });
    var Lt = ht(22);
    class Rt {
      constructor(tt) {
        this.screen = tt, this.hidesHud = !1
      }
      show(tt, pt) {
        this.screen.setFade(tt.colour, tt.alpha), this.screen.setLetterbox(!0 === pt.letterbox, tt.alpha < 1), this.setHudHidden(!0 === pt.hideHud)
      }
      clear() {
        this.screen.clear(), this.setHudHidden(!1)
      }
      setHudHidden(tt) {
        this.hidesHud !== tt && (this.hidesHud = tt, Lt.b.set({
          isUiHiddenByCamera: tt
        }))
      }
    }
  },
  43571: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => At,
      i: () => Rt
    });
    var Lt = ht(40837);

    function Rt(tt) {
      var pt;
      const ht = "default" === tt.mode ? "movement" : null !== (pt = tt.playerFacing) && void 0 !== pt ? pt : "movement";
      return "cursor" === ht ? {
        facing: ht,
        mouseTurns: null
      } : {
        facing: ht,
        mouseTurns: "default" !== tt.mode && void 0 !== tt.playerLook ? "look" : "view"
      }
    }

    function At(tt, pt, ht, Rt, At, bt) {
      return bt.rV = 0, bt.KV = 0, bt.pointedAt = void 0, void 0 !== Rt ? At ? (bt.pointedAt = Rt, tt) : (0, Lt.y)(Rt.heading) : At ? (bt.rV = pt, bt.KV = ht, tt) : (0, Lt.y)(tt + pt)
    }
  },
  43553: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => ct
    });
    var Lt = ht(43562),
      Rt = ht(40837),
      At = ht(41112);

    function bt(tt, pt, ht, Lt) {
      if (!(Lt > 0)) return pt;
      const Rt = pt > tt ? Math.min(pt, tt + ht / Lt) : Math.max(pt, tt - ht / Lt);
      return Math.abs(pt - Rt) < 1e-9 ? pt : Rt
    }
    class Ut {
      constructor() {
        this.phase = null, this.outMs = 0, this.holdMs = 0, this.inMs = 0, this.QV = 0, this.sinceTurnMs = 1 / 0, this.clearMs = 1 / 0, this.waiting = null, this.screen = {
          colour: Lt.c,
          alpha: 0
        }
      }
      getScreen() {
        return this.screen
      }
      fadeOut(tt) {
        !this.isGoingOut() && this.sinceTurnMs < Lt.j.minFadeTurnMs ? this.waiting = {
          turn: "out",
          transition: tt
        } : (this.waiting = null, this.startOut(tt))
      }
      fadeIn(tt) {
        this.isGoingOut() ? this.sinceTurnMs < Lt.j.minFadeTurnMs ? this.waiting = {
          turn: "in",
          minMs: tt
        } : (this.waiting = null, this.startIn(tt)) : this.waiting = null
      }
      advance(tt) {
        const pt = this.waiting;
        if (null === pt) return this.step(tt);
        const ht = Lt.j.minFadeTurnMs - this.sinceTurnMs;
        if (ht > tt) return this.step(tt);
        const Rt = this.step(ht);
        return this.waiting = null, "out" === pt.turn ? this.startOut(pt.transition) : this.startIn(pt.minMs), this.step(tt - ht) || Rt
      }
      isGoingOut() {
        return "out" === this.phase || "hold" === this.phase
      }
      startOut(tt) {
        ("in" === this.phase || null === this.phase && this.clearMs < Lt.j.minFadeTurnMs) && (this.sinceTurnMs = 0), this.phase = "out", 0 === this.screen.alpha && (this.screen.colour = tt.colour), this.outMs = tt.outMs, this.holdMs = tt.holdMs, this.inMs = tt.inMs
      }
      startIn(tt) {
        this.isGoingOut() && (this.sinceTurnMs = 0), this.phase = "in", this.inMs = Math.max(tt, this.inMs)
      }
      step(tt) {
        const pt = this.screen;
        this.sinceTurnMs += tt, null === this.phase && (this.clearMs += tt);
        let ht = !1,
          Rt = tt;
        if ("out" === this.phase) {
          const Lt = (1 - pt.alpha) * this.outMs;
          if (pt.alpha = bt(pt.alpha, 1, tt, this.outMs), pt.alpha < 1) return !1;
          this.phase = "hold", this.QV = 0, Rt = Math.max(0, tt - Lt), ht = !0
        }
        let At = tt;
        if ("hold" === this.phase) {
          this.QV += Rt;
          const tt = Math.min(this.QV - this.holdMs, this.sinceTurnMs - Lt.j.minFadeTurnMs);
          if (tt < 0 || ht) return ht;
          this.phase = "in", this.sinceTurnMs = tt, At = tt
        }
        return "in" === this.phase && (pt.alpha = bt(pt.alpha, 0, At, this.inMs), pt.alpha <= 0 && (this.phase = null, this.clearMs = 0)), ht
      }
    }
    var Gt = ht(43547),
      et = ht(43566),
      kt = ht(41125),
      mt = ht(2345),
      Tt = ht(40636);

    function Ot(tt, pt) {
      for (let ht = 0; ht < pt.length; ht++) pt[ht] = tt[ht]
    }

    function rt(tt, pt) {
      var ht;
      return null !== (ht = tt.fov) && void 0 !== ht ? ht : pt.getDefaultFov()
    }

    function ft(tt, pt, ht, Lt, Rt) {
      const At = 2 / Lt,
        bt = Math.exp(-At * Rt);
      for (let Ut = 0; Ut < tt.length; Ut++) {
        const Lt = tt[Ut] - ht[Ut],
          Gt = (pt[Ut] + At * Lt) * Rt;
        tt[Ut] = ht[Ut] + (Lt + Gt) * bt, pt[Ut] = (pt[Ut] - At * Gt) * bt
      }
    }
    class Kt {
      constructor(tt, pt, ht, Lt) {
        var At, bt, Ut, Gt, et;
        this.settings = tt, this.Zm = pt, this.targets = ht, this.base = void 0, this.closestDistance = void 0, this.furthestDistance = void 0, this.goal = void 0, this.framedTargets = !1, this.smoothed = [0, 0, 0, 0, 0, 0], this.sK = [0, 0, 0, 0, 0, 0], this.started = !1, this.angles = {
          heading: 0,
          pitch: 0
        }, this.points = [], this.forward = [0, 0, 0], this.base = {
          heading: (0, Rt.y)((0, mt.f)(null !== (At = tt.viewHeading) && void 0 !== At ? At : 0)),
          pitch: (0, Rt.j)((0, mt.f)(null !== (bt = tt.viewElevation) && void 0 !== bt ? bt : 45))
        }, this.closestDistance = null !== (Ut = tt.closestDistance) && void 0 !== Ut ? Ut : Math.min(6, null !== (Gt = tt.furthestDistance) && void 0 !== Gt ? Gt : 1 / 0), this.furthestDistance = null !== (et = tt.furthestDistance) && void 0 !== et ? et : Math.max(64, this.closestDistance);
        const kt = (0, Rt.h)(this.base.heading, this.base.pitch, this.forward),
          Tt = Lt.position,
          Ot = this.closestDistance;
        this.goal = [Tt[0] + kt[0] * Ot, Tt[1] + kt[1] * Ot, Tt[2] + kt[2] * Ot, Ot, this.base.heading, this.base.pitch]
      }
      update(tt, pt, ht) {
        var Lt, At;
        this.placeGoal(null !== (Lt = this.settings.fov) && void 0 !== Lt ? Lt : this.Zm.getBaseFov()), this.goal[4] = (0, Rt.D)(this.smoothed[4], this.base.heading), this.goal[5] = this.base.pitch;
        const bt = null !== (At = this.settings.smoothMs) && void 0 !== At ? At : 400;
        !this.started || bt < 1 ? (Ot(this.goal, this.smoothed), this.sK.fill(0), this.started = !0) : ft(this.smoothed, this.sK, this.goal, bt, tt), this.angles.heading = this.smoothed[4], this.angles.pitch = (0, Rt.j)(this.smoothed[5]), pt.apply(this.angles, ht);
        const Ut = (0, Rt.h)(ht.heading, ht.pitch, this.forward);
        for (let Rt = 0; Rt < 3; Rt++) ht.position[Rt] = this.smoothed[Rt] - Ut[Rt] * this.smoothed[3];
        ht.fov = rt(this.settings, this.Zm)
      }
      continueFrom(tt) {
        tt instanceof Kt && (Ot(tt.goal, this.goal), Ot(tt.smoothed, this.smoothed), Ot(tt.sK, this.sK), this.framedTargets = tt.framedTargets, this.started = tt.started)
      }
      reset() {
        this.sK.fill(0), this.started = !1
      }
      placeGoal(tt) {
        var pt;
        let ht = 0;
        for (const kt of this.settings.targets) {
          const tt = this.targets.currentAimPoint(kt);
          tt && (0, Gt.e)(tt, this.pointAt(ht++))
        }
        if (ht > 0) this.framedTargets = !0;
        else if (!this.framedTargets) {
          const tt = this.targets.aimPoint(this.Zm.localPlayerId);
          tt && (0, Gt.e)(tt, this.pointAt(ht++))
        }
        const Lt = this.goal;
        if (0 === ht) return void(Lt[3] = this.withinDistances(Lt[3]));
        for (let Gt = 0; Gt < 3; Gt++) {
          let tt = 1 / 0,
            pt = -1 / 0;
          for (let Lt = 0; Lt < ht; Lt++) tt = Math.min(tt, this.points[Lt][Gt]), pt = Math.max(pt, this.points[Lt][Gt]);
          Lt[Gt] = (tt + pt) / 2
        }
        let Rt = 0;
        for (let Gt = 0; Gt < ht; Gt++) {
          const tt = this.points[Gt];
          Rt = Math.max(Rt, Math.hypot(tt[0] - Lt[0], tt[1] - Lt[1], tt[2] - Lt[2]))
        }
        const At = Math.tan((0, mt.f)(tt) / 2),
          bt = Math.atan(At * (!0 === this.settings.letterbox ? Tt.d : 1)),
          Ut = Math.atan(At * this.Zm.getAspectRatio()),
          et = (Rt + (null !== (pt = this.settings.padding) && void 0 !== pt ? pt : 2)) / Math.sin(Math.min(bt, Ut));
        Lt[3] = this.withinDistances(et)
      }
      withinDistances(tt) {
        return Math.min(this.furthestDistance, Math.max(this.closestDistance, tt))
      }
      pointAt(tt) {
        return tt === this.points.length && this.points.push([0, 0, 0]), this.points[tt]
      }
    }
    class it {
      constructor(tt) {
        this.limits = tt, this.yawOffset = 0, this.pitchOffset = 0, this.QK = 0, this.pointedAt = null
      }
      continueFrom(tt) {
        this.limits && (this.yawOffset = tt.yawOffset, this.pitchOffset = tt.pitchOffset, this.QK = tt.QK)
      }
      update(tt, pt) {
        const ht = this.limits;
        if (!ht) return;
        const Lt = Number.isFinite(pt.rV) ? pt.rV : 0,
          Rt = Number.isFinite(pt.KV) ? pt.KV : 0;
        if (pt.pointedAt) this.QK = 0, this.pointedAt = {
          heading: pt.pointedAt.heading,
          pitch: pt.pointedAt.pitch
        };
        else if (0 !== Lt || 0 !== Rt) this.QK = 0, this.yawOffset += Lt, this.pitchOffset += Rt;
        else {
          const pt = Math.max(0, this.QK + tt - 200) - Math.max(0, this.QK - 200);
          if (this.QK += tt, void 0 !== ht.returnMs && pt > 0) {
            const tt = ht.returnMs > 0 ? Math.exp(-3 * pt / ht.returnMs) : 0;
            this.yawOffset *= tt, this.pitchOffset *= tt
          }
        }
        this.clampOffsets(ht)
      }
      clampOffsets(tt) {
        if (tt.maxYaw >= 180) this.yawOffset = (0, Rt.C)(0, this.yawOffset);
        else {
          const pt = (0, mt.f)(tt.maxYaw);
          this.yawOffset = Math.max(-pt, Math.min(pt, this.yawOffset))
        }
        const pt = (0, mt.f)(tt.maxPitch);
        this.pitchOffset = Math.max(-pt, Math.min(pt, this.pitchOffset))
      }
      apply(tt, pt) {
        this.pointedAt && this.limits && (this.yawOffset = (0, Rt.C)(tt.heading, this.pointedAt.heading), this.pitchOffset = this.pointedAt.pitch - tt.pitch, this.pointedAt = null, this.clampOffsets(this.limits));
        const ht = (0, Rt.j)(tt.pitch + this.pitchOffset);
        this.pitchOffset = ht - tt.pitch, pt.heading = (0, Rt.y)(tt.heading + this.yawOffset), pt.pitch = ht
      }
      unapply(tt, pt) {
        pt.heading = (0, Rt.y)(tt.heading - this.yawOffset), pt.pitch = (0, Rt.j)(tt.pitch - this.pitchOffset)
      }
    }
    const qt = 1e-6;

    function ot(tt) {
      return Math.sqrt(tt[0] * tt[0] + tt[1] * tt[1] + tt[2] * tt[2])
    }

    function It(tt, pt, ht, Lt, Rt) {
      const At = Rt * Rt,
        bt = At * Rt;
      return (2 * bt - 3 * At + 1) * tt + (bt - 2 * At + Rt) * pt + (-2 * bt + 3 * At) * ht + (bt - At) * Lt
    }

    function Qt(tt, pt, ht, Lt, Rt) {
      const At = Rt * Rt;
      return (6 * At - 6 * Rt) * tt + (3 * At - 4 * Rt + 1) * pt + (-6 * At + 6 * Rt) * ht + (3 * At - 2 * Rt) * Lt
    }

    function Yt(tt, pt) {
      const ht = pt[0] - tt[0],
        Lt = pt[1] - tt[1],
        Rt = pt[2] - tt[2];
      return Math.sqrt(ht * ht + Lt * Lt + Rt * Rt)
    }

    function Bt(tt, pt, ht, Lt, Rt, At) {
      for (let bt = 0; bt < 3; bt++) At[bt] = Rt ? tt[bt] * Lt : ht[bt] - pt[bt];
      return Rt && function(tt, pt) {
        const ht = ot(tt);
        if (ht > pt) {
          const Lt = pt / ht;
          tt[0] *= Lt, tt[1] *= Lt, tt[2] *= Lt
        }
      }(At, 3 * Yt(pt, ht)), At
    }

    function Dt(tt, pt, ht, Lt) {
      for (let Rt = 0; Rt < 3; Rt++) Lt[Rt] = 6 * (pt[Rt] - tt[Rt]) - 2 * ht[Rt];
      if (ot(Lt) < qt)
        for (let Rt = 0; Rt < 3; Rt++) Lt[Rt] = pt[Rt] - tt[Rt];
      return Lt
    }

    function Mt(tt, pt) {
      return [2 * pt[0] - tt[0], 2 * pt[1] - tt[1], 2 * pt[2] - tt[2]]
    }

    function Ct(tt, pt, ht, Lt, Rt, At, bt) {
      if (!At && !bt) return 0;
      const Ut = At ? tt : 2 * pt - ht,
        Gt = bt ? ht : 2 * pt - tt,
        et = At ? Lt : Rt,
        kt = bt ? Rt : Lt,
        mt = (pt - Ut) / et,
        Tt = (Gt - pt) / kt;
      if (mt * Tt <= 0) return 0;
      const Ot = (Gt - Ut) / (et + kt),
        rt = 3 * Math.min(Math.abs(mt), Math.abs(Tt));
      return Math.max(-rt, Math.min(rt, Ot))
    }

    function jt(tt, pt, ht, Lt, Rt, At, bt) {
      const {
        u: Ut,
        segmentMs: Gt
      } = tt;
      if (!tt.curved) return ht + (Lt - ht) * Ut;
      return It(ht, Ct(pt, ht, Lt, tt.beforeMs, Gt, At, !0) * Gt, Lt, Ct(ht, Lt, Rt, Gt, tt.afterMs, !0, bt) * Gt, Ut)
    }

    function lt(tt) {
      return Math.abs(tt.pitch) >= Rt.c
    }
    class Xt {
      constructor(tt, pt, ht, Lt, Rt) {
        this.nodes = tt, this.prevNodes = ht, this.nextNodes = Lt, this.tangents = void 0, this.derivative = [0, 0, 0], this.beforeAngles = {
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
        }, this.tangents = tt.map(((tt, ht) => this.nodeTangent(pt, Rt, ht)))
      }
      sample(tt, pt, ht) {
        const {
          index: Lt,
          toIndex: At,
          segmentMs: bt,
          curved: Ut
        } = tt, Gt = this.fromAngles, et = this.toAngles, kt = this.nodeAngles(Lt, ht.position, pt, Gt), mt = this.nodeAngles(At, ht.position, pt, et);
        if (bt > 0 && "aim" !== kt && "aim" !== mt && this.liveTangent(tt, Gt)) return ht.heading = (0, Rt.y)(Gt.heading), void(ht.pitch = Gt.pitch);
        if ("none" === kt && "none" === mt) return;
        !Ut && bt > 0 && ("tangent" === kt && this.liveTangent(tt, Gt), "tangent" === mt && this.liveTangent(tt, et)), "none" === kt ? (0, Rt.m)(et, Gt) : "none" === mt && (0, Rt.m)(Gt, et);
        const Tt = Ut && tt.beforeIndex >= 0 && "none" !== this.nodeAngles(tt.beforeIndex, ht.position, pt, this.beforeAngles),
          Ot = Ut && tt.afterIndex >= 0 && "none" !== this.nodeAngles(tt.afterIndex, ht.position, pt, this.afterAngles),
          rt = (0, Rt.D)(Gt.heading, et.heading),
          ft = jt(tt, Tt ? (0, Rt.D)(Gt.heading, this.beforeAngles.heading) : 0, Gt.heading, rt, Ot ? (0, Rt.D)(rt, this.afterAngles.heading) : 0, Tt, Ot);
        ht.heading = (0, Rt.y)(ft), ht.pitch = (0, Rt.j)(jt(tt, this.beforeAngles.pitch, Gt.pitch, et.pitch, this.afterAngles.pitch, Tt, Ot))
      }
      nodeAngles(tt, pt, ht, Lt) {
        const Rt = this.rawNodeAngles(tt, pt, ht, Lt);
        return "none" !== Rt && lt(Lt) && !this.borrowHeading(this.prevNodes[tt], pt, ht, Lt) && this.borrowHeading(this.nextNodes[tt], pt, ht, Lt), Rt
      }
      borrowHeading(tt, pt, ht, Lt) {
        const Rt = this.borrowedAngles;
        return !(tt < 0 || "none" === this.rawNodeAngles(tt, pt, ht, Rt) || lt(Rt)) && (Lt.heading = Rt.heading, !0)
      }
      rawNodeAngles(tt, pt, ht, Lt) {
        const At = this.nodes[tt].keyframe;
        if (At.lookDirection) return (0, Rt.p)(At.lookDirection, Lt), "aim";
        if (void 0 !== At.lookAt) {
          const tt = ht(At.lookAt);
          if (tt) return (0, Rt.v)(pt, tt, Lt), "aim"
        }
        const bt = this.tangents[tt];
        return bt ? ((0, Rt.m)(bt, Lt), "tangent") : "none"
      }
      liveTangent(tt, pt) {
        const ht = this.nodes[tt.index].position,
          Lt = this.nodes[tt.toIndex].position,
          At = this.derivative;
        for (let Rt = 0; Rt < 3; Rt++) At[Rt] = Qt(ht[Rt], tt.fromTangent[Rt], Lt[Rt], tt.toTangent[Rt], tt.u);
        return ot(At) > 1e-9 ? ((0, Rt.p)(At, pt), !0) : !(Yt(ht, Lt) < qt) && ((0, Rt.p)(Dt(ht, Lt, tt.u < .5 ? tt.toTangent : tt.fromTangent, At), pt), !0)
      }
      nodeTangent(tt, pt, ht) {
        var Lt;
        const At = tt[ht];
        if (ot(At) > 1e-9) return (0, Rt.p)(At, {
          heading: 0,
          pitch: 0
        });
        const bt = null !== (Lt = this.restDirectionTo(ht, ht + 1, tt, pt)) && void 0 !== Lt ? Lt : this.restDirectionTo(ht, ht - 1, tt, pt);
        return bt ? (0, Rt.p)(bt, {
          heading: 0,
          pitch: 0
        }) : null
      }
      restDirectionTo(tt, pt, ht, Lt) {
        const Rt = this.nodes[tt],
          At = this.nodes[pt];
        if (!At || Yt(Rt.position, At.position) < qt) return null;
        const [bt, Ut] = pt > tt ? [Rt, At] : [At, Rt], Gt = Bt(ht[pt], bt.position, Ut.position, Ut.timeMs - bt.timeMs, Lt, [0, 0, 0]);
        return Dt(bt.position, Ut.position, Gt, [0, 0, 0])
      }
    }

    function st(tt, pt) {
      const ht = tt.lookDirection || pt.lookDirection ? function(tt, pt) {
        if (!tt || !pt) return tt === pt;
        const ht = ot(tt),
          Lt = ot(pt);
        return Math.hypot(tt[0] / ht - pt[0] / Lt, tt[1] / ht - pt[1] / Lt, tt[2] / ht - pt[2] / Lt) < qt
      }(tt.lookDirection, pt.lookDirection) : (Lt = tt.lookAt, Rt = pt.lookAt, "object" !== typeof Lt || "object" !== typeof Rt ? Lt === Rt : Yt(Lt, Rt) < qt);
      var Lt, Rt;
      return Yt(tt.position, pt.position) < qt && tt.fov === pt.fov && ht
    }
    class dt {
      constructor(tt, pt, ht) {
        if (this.smooth = pt, this.nodes = void 0, this.velocities = void 0, this.prevNodes = void 0, this.nextNodes = void 0, this.prevGaps = void 0, this.nextGaps = void 0, this.loopMs = void 0, this.aim = void 0, this.segment = {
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
          }, 0 === tt.length) throw new Error("A camera path needs at least one keyframe");
        for (let At = 1; At < tt.length; At++)
          if (!(tt[At].timeMs > tt[At - 1].timeMs)) throw new Error("Camera path keyframe times must strictly increase");
        this.nodes = tt.map((tt => {
          var pt;
          return {
            timeMs: tt.timeMs,
            position: [...tt.position],
            keyframe: tt,
            easing: (0, At.q)(null !== (pt = tt.easing) && void 0 !== pt ? pt : "linear")
          }
        }));
        const Lt = this.nodes[0],
          Rt = this.nodes[this.nodes.length - 1],
          bt = ht && this.nodes.length > 1;
        bt && !st(Lt.keyframe, Rt.keyframe) && this.nodes.push({
          ...Lt,
          timeMs: Rt.timeMs + (Rt.timeMs - Lt.timeMs) / (this.nodes.length - 1)
        }), this.loopMs = bt ? this.nodes[this.nodes.length - 1].timeMs - Lt.timeMs : 0, this.prevNodes = this.nodes.map(((tt, pt) => this.neighbour(pt, -1))), this.nextNodes = this.nodes.map(((tt, pt) => this.neighbour(pt, 1))), this.prevGaps = this.prevNodes.map(((tt, pt) => tt >= 0 ? this.gapMs(pt, -1) : 0)), this.nextGaps = this.nextNodes.map(((tt, pt) => tt >= 0 ? this.gapMs(pt, 1) : 0)), this.velocities = this.nodes.map(((tt, pt) => {
          const ht = this.prevNodes[pt],
            Lt = this.nextNodes[pt];
          return function(tt, pt, ht, Lt, Rt, At) {
            if (At[0] = 0, At[1] = 0, At[2] = 0, !tt && !ht) return At;
            const bt = null !== tt && void 0 !== tt ? tt : Mt(null !== ht && void 0 !== ht ? ht : pt, pt),
              Ut = null !== ht && void 0 !== ht ? ht : Mt(null !== tt && void 0 !== tt ? tt : pt, pt),
              Gt = tt ? Lt : Rt,
              et = ht ? Rt : Lt,
              kt = Yt(bt, pt),
              mt = Yt(pt, Ut);
            if (kt < qt || mt < qt) return At;
            const Tt = Math.sqrt(kt),
              Ot = Math.sqrt(mt),
              rt = (Tt + Ot) / (Gt + et);
            for (let ft = 0; ft < 3; ft++) {
              const tt = (pt[ft] - bt[ft]) / Tt - (Ut[ft] - bt[ft]) / (Tt + Ot) + (Ut[ft] - pt[ft]) / Ot;
              At[ft] = tt * rt
            }
            return At
          }(ht >= 0 ? this.nodes[ht].position : null, tt.position, Lt >= 0 ? this.nodes[Lt].position : null, this.prevGaps[pt], this.nextGaps[pt], [0, 0, 0])
        })), this.aim = new Xt(this.nodes, this.velocities, this.prevNodes, this.nextNodes, pt)
      }
      sample(tt, pt, ht, Lt) {
        const Rt = this.findSegment(this.pathTime(tt));
        this.samplePosition(Rt, Lt.position), this.aim.sample(Rt, pt, Lt);
        const {
          beforeIndex: At,
          afterIndex: bt
        } = Rt;
        Lt.fov = jt(Rt, At >= 0 ? this.fovAt(At, ht) : 0, this.fovAt(Rt.index, ht), this.fovAt(Rt.toIndex, ht), bt >= 0 ? this.fovAt(bt, ht) : 0, At >= 0, bt >= 0)
      }
      pathTime(tt) {
        const pt = this.nodes[0].timeMs;
        if (this.loopMs <= 0 || tt <= pt) return tt;
        const ht = tt - pt;
        return pt + ht - this.loopMs * Math.floor(ht / this.loopMs)
      }
      findSegment(tt) {
        const pt = this.nodes,
          ht = this.segment;
        let Lt = ht.index;
        for (tt < pt[Lt].timeMs && (Lt = 0); Lt < pt.length - 2 && pt[Lt + 1].timeMs <= tt;) Lt++;
        const Rt = Math.min(Lt + 1, pt.length - 1),
          bt = pt[Rt].timeMs - pt[Lt].timeMs;
        return ht.index = Lt, ht.toIndex = Rt, ht.segmentMs = bt, ht.u = bt > 0 ? (0, At.n)((tt - pt[Lt].timeMs) / bt, pt[Lt].easing) : 1, ht.curved = this.smooth && bt > 0, ht.beforeIndex = this.prevNodes[Lt], ht.afterIndex = this.nextNodes[Rt], ht.beforeMs = this.prevGaps[Lt], ht.afterMs = this.nextGaps[Rt], ht
      }
      samplePosition(tt, pt) {
        const {
          fromTangent: ht,
          toTangent: Lt,
          curved: Rt
        } = tt, At = this.nodes[tt.index].position, bt = this.nodes[tt.toIndex].position;
        Bt(this.velocities[tt.index], At, bt, tt.segmentMs, Rt, ht), Bt(this.velocities[tt.toIndex], At, bt, tt.segmentMs, Rt, Lt);
        const Ut = tt.u;
        for (let Gt = 0; Gt < 3; Gt++) pt[Gt] = Rt ? It(At[Gt], ht[Gt], bt[Gt], Lt[Gt], Ut) : At[Gt] + (bt[Gt] - At[Gt]) * Ut
      }
      fovAt(tt, pt) {
        var ht;
        return null !== (ht = this.nodes[tt].keyframe.fov) && void 0 !== ht ? ht : pt
      }
      neighbour(tt, pt) {
        const ht = this.nodes.length - 1,
          Lt = tt + pt;
        return Lt >= 0 && Lt <= ht ? Lt : this.loopMs <= 0 || ht < 2 ? -1 : Lt < 0 ? ht - 1 : 1
      }
      gapMs(tt, pt) {
        const ht = this.nodes.length - 1;
        if (1 === pt) {
          const pt = tt === ht ? 0 : tt;
          return this.nodes[pt + 1].timeMs - this.nodes[pt].timeMs
        }
        const Lt = 0 === tt ? ht : tt;
        return this.nodes[Lt].timeMs - this.nodes[Lt - 1].timeMs
      }
    }

    function Wt(tt, pt, ht) {
      return null !== ht && Number.isFinite(ht) ? (tt.set(pt, ht), ht) : tt.get(pt)
    }
    class ut {
      constructor(tt) {
        this.Zm = tt, this.lastFeet = new Map, this.lastAimPoints = new Map, this.lastHeadings = new Map, this.lastPitches = new Map, this.lastLookHeadings = new Map, this.readFeet = void 0, this.readAimPoint = void 0, this.readFeet = pt => tt.getEntityPosition(pt), this.readAimPoint = pt => tt.getEntityAimPoint(pt)
      }
      aimPoint(tt) {
        return "string" !== typeof tt ? (0, Gt.k)(tt, 3) ? tt : null : this.resolve(tt, this.readAimPoint, this.lastAimPoints)
      }
      currentAimPoint(tt) {
        const pt = "string" === typeof tt ? this.Zm.getEntityAimPoint(tt) : tt;
        return pt && (0, Gt.k)(pt, 3) ? pt : null
      }
      feetPosition(tt) {
        return this.resolve(tt, this.readFeet, this.lastFeet)
      }
      heading(tt) {
        const pt = Wt(this.lastHeadings, tt, this.Zm.getEntityHeading(tt));
        return void 0 !== pt ? pt : tt === this.Zm.localPlayerId ? 0 : this.heading(this.Zm.localPlayerId)
      }
      pitch(tt) {
        var pt;
        return null !== (pt = Wt(this.lastPitches, tt, this.Zm.getEntityPitch(tt))) && void 0 !== pt ? pt : 0
      }
      lookHeading(tt) {
        var pt;
        return null !== (pt = Wt(this.lastLookHeadings, tt, this.Zm.getEntityLookHeading(tt))) && void 0 !== pt ? pt : this.heading(tt)
      }
      resolve(tt, pt, ht) {
        const Lt = pt(tt);
        let Rt = ht.get(tt);
        return Lt && (0, Gt.k)(Lt, 3) ? (Rt || (Rt = [0, 0, 0], ht.set(tt, Rt)), Rt[0] = Lt[0], Rt[1] = Lt[1], Rt[2] = Lt[2], Rt) : Rt || (tt === this.Zm.localPlayerId ? null : this.resolve(this.Zm.localPlayerId, pt, ht))
      }
    }
    const Pt = 20 * Math.PI / 180,
      gt = Math.cos(Pt);
    class Ft {
      constructor() {
        this.LO = -1, this.nearest = new Float64Array(8).fill(1 / 0), this.nearestDir = new Float64Array(24), this.slice = 0, this.sliceLeftMs = 50
      }
      update(tt, pt, ht, Lt) {
        this.advance(Lt);
        const Rt = this.slice;
        tt < pt && (tt < this.nearest[Rt] || !this.holdsAlong(Rt, ht)) && (this.nearest[Rt] = tt, this.nearestDir.set(ht, 3 * Rt));
        let At = Math.min(tt, pt);
        for (let Gt = 0; Gt < 8; Gt++) this.nearest[Gt] < At && this.holdsAlong(Gt, ht) && (At = this.nearest[Gt]);
        const bt = this.LO,
          Ut = bt < 0 || At <= bt ? At : At + (bt - At) * Math.exp(-Lt / 150);
        return pt - Ut < .001 ? (this.reset(), pt) : (this.LO = Ut, Ut)
      }
      reset() {
        this.LO = -1, this.clearHold()
      }
      Jw(tt) {
        this.LO = tt.LO, this.nearest.set(tt.nearest), this.nearestDir.set(tt.nearestDir), this.slice = tt.slice, this.sliceLeftMs = tt.sliceLeftMs
      }
      clearHold() {
        this.nearest.fill(1 / 0), this.slice = 0, this.sliceLeftMs = 50
      }
      holdsAlong(tt, pt) {
        const ht = 3 * tt;
        return pt[0] * this.nearestDir[ht] + pt[1] * this.nearestDir[ht + 1] + pt[2] * this.nearestDir[ht + 2] >= gt
      }
      advance(tt) {
        if (tt >= 400) this.clearHold();
        else
          for (this.sliceLeftMs -= tt; this.sliceLeftMs <= 0;) this.slice = (this.slice + 1) % 8, this.nearest[this.slice] = 1 / 0, this.sliceLeftMs += 50
      }
    }

    function nt(tt) {
      return {
        heading: tt.heading,
        pitch: tt.pitch
      }
    }

    function vt(tt, pt) {
      Number.isFinite(tt.heading) && Number.isFinite(tt.pitch) || (0, Rt.m)(pt, tt)
    }

    function Zt(tt, pt, ht, Lt, At) {
      if (pt) return void(0, Rt.p)(pt, At);
      const bt = Lt.aimPoint(ht);
      bt && (0, Rt.v)(tt, bt, At)
    }
    class yt {
      constructor(tt, pt, ht, Lt) {
        this.settings = tt, this.Zm = pt, this.targets = ht, this.base = void 0, this.base = nt(Lt)
      }
      update(tt, pt, ht) {
        var Lt;
        const Rt = this.settings;
        (0, Gt.e)(Rt.position, ht.position), Zt(Rt.position, Rt.lookDirection, null !== (Lt = Rt.lookAt) && void 0 !== Lt ? Lt : this.Zm.localPlayerId, this.targets, this.base), pt.apply(this.base, ht), ht.fov = rt(Rt, this.Zm)
      }
      continueFrom(tt) {
        tt instanceof yt && (0, Rt.m)(tt.base, this.base)
      }
      reset(tt) {
        vt(this.base, tt)
      }
    }
    class Nt {
      constructor(tt, pt, ht, Lt) {
        this.settings = tt, this.Zm = pt, this.targets = ht, this.base = void 0, this.goal = void 0, this.lastFeet = [0, 0, 0], this.foundFeet = !1, this.smoothed = [0, 0, 0], this.sK = [0, 0, 0], this.started = !1, this.pull = new Ft, this.toCamera = [0, 0, 0], this.aimOrigin = [0, 0, 0], this.eyeHeading = NaN, this.eyePitch = NaN, this.drag = new kt.e, this.dragged = {
          heading: 0,
          pitch: 0
        }, this.base = nt(Lt), this.goal = [...Lt.position]
      }
      update(tt, pt, ht, Lt) {
        var At, bt;
        const Ut = this.settings,
          et = null !== (At = Ut.target) && void 0 !== At ? At : this.Zm.localPlayerId,
          kt = this.targets.feetPosition(et),
          mt = "eye" === Ut.anchor,
          Tt = mt && !Ut.lookDirection && void 0 === Ut.lookAt;
        this.drag.update(Lt);
        let Ot = !1;
        var Kt, it;
        kt && (Ot = this.foundFeet && Yt(this.lastFeet, kt) > 32 + .1 * tt, (0, Gt.e)(kt, this.lastFeet), this.foundFeet = !0, this.placeGoal(null !== (Kt = mt ? this.targets.aimPoint(et) : null) && void 0 !== Kt ? Kt : kt, et), Tt || this.drag.orbit(this.goal, null !== (it = this.targets.aimPoint(et)) && void 0 !== it ? it : kt));
        const qt = null !== (bt = Ut.smoothMs) && void 0 !== bt ? bt : 0;
        !this.started || qt < 1 || Ot ? ((0, Gt.e)(this.goal, this.smoothed), this.sK.fill(0), this.started = !0) : ft(this.smoothed, this.sK, this.goal, qt, tt), Ot && this.pull.reset(), (0, Gt.e)(this.smoothed, ht.position);
        const ot = !0 === Ut.avoidTerrain ? this.pullIn(et, tt, ht) : 1;
        let It = this.goal;
        if ("target" === Ut.offsetSpace) It = ht.position;
        else if (ot < 1) {
          It = this.aimOrigin;
          for (let tt = 0; tt < 3; tt++) It[tt] = ht.position[tt] + (this.goal[tt] - this.smoothed[tt]) * ot
        }
        if (Tt) {
          const pt = this.targets.lookHeading(et),
            ht = this.targets.pitch(et),
            Lt = 1 - Math.exp(-tt / 50),
            At = (0, Rt.y)(this.eyeHeading + (0, Rt.C)(this.eyeHeading, pt) * Lt),
            bt = this.eyePitch + (ht - this.eyePitch) * Lt,
            Ut = et !== this.Zm.localPlayerId && Number.isFinite(At) && Number.isFinite(bt) && !Ot;
          this.eyeHeading = Ut ? At : (0, Rt.y)(pt), this.eyePitch = Ut ? bt : ht, this.base.heading = this.eyeHeading, this.base.pitch = this.eyePitch
        } else {
          var Qt;
          this.eyeHeading = NaN, this.eyePitch = NaN, Zt(It, Ut.lookDirection, null !== (Qt = Ut.lookAt) && void 0 !== Qt ? Qt : et, this.targets, this.base)
        }
        pt.apply(Tt && this.drag.turned ? this.drag.look(this.base, this.dragged) : this.base, ht), ht.fov = rt(Ut, this.Zm)
      }
      continueFrom(tt) {
        tt instanceof Nt && (0, Lt.q)(tt.settings.target, this.settings.target) && ((0, Rt.m)(tt.base, this.base), (0, Gt.e)(tt.goal, this.goal), (0, Gt.e)(tt.lastFeet, this.lastFeet), this.foundFeet = tt.foundFeet, (0, Gt.e)(tt.smoothed, this.smoothed), (0, Gt.e)(tt.sK, this.sK), this.started = tt.started, this.eyeHeading = tt.eyeHeading, this.eyePitch = tt.eyePitch, tt.settings.anchor === this.settings.anchor && this.drag.Jw(tt.drag), !0 === tt.settings.avoidTerrain && this.pull.Jw(tt.pull))
      }
      reset(tt) {
        vt(this.base, tt), this.sK.fill(0), this.started = !1, this.pull.reset(), this.eyeHeading = NaN, this.eyePitch = NaN
      }
      pullIn(tt, pt, ht) {
        const Lt = this.targets.aimPoint(tt),
          Rt = ht.position,
          At = Lt ? Yt(Lt, Rt) : NaN;
        if (!Lt || !(At > 0)) return this.pull.reset(), 1;
        const bt = this.toCamera;
        for (let Gt = 0; Gt < 3; Gt++) bt[Gt] = (Rt[Gt] - Lt[Gt]) / At;
        const Ut = this.pull.update(function(tt, pt, ht, Lt) {
          const Rt = tt.raycastTerrain(pt, ht, Lt);
          return null !== Rt && Number.isFinite(Rt) ? Math.min(Lt, Math.max(0, Rt - .2)) : Lt
        }(this.Zm, Lt, bt, At), At, bt, pt);
        if (Ut >= At) return 1;
        for (let Gt = 0; Gt < 3; Gt++) Rt[Gt] = Lt[Gt] + bt[Gt] * Ut;
        return Ut / At
      }
      placeGoal(tt, pt) {
        const ht = this.settings.offset;
        let Lt = ht[0],
          Rt = ht[2];
        if ("target" === this.settings.offsetSpace) {
          const tt = this.targets.heading(pt),
            At = Math.cos(tt),
            bt = Math.sin(tt);
          Lt = ht[0] * At + ht[2] * bt, Rt = -ht[0] * bt + ht[2] * At
        }
        this.goal[0] = tt[0] + Lt, this.goal[1] = tt[1] + ht[1], this.goal[2] = tt[2] + Rt
      }
    }
    class wt {
      constructor(tt, pt, ht, Lt) {
        var Rt, At;
        this.settings = tt, this.Zm = pt, this.sampler = void 0, this.base = void 0, this.resolveTarget = void 0, this.elapsedMs = 0, this.sampler = tt.keyframes.length > 0 ? new dt(tt.keyframes, null === (Rt = tt.smooth) || void 0 === Rt || Rt, null !== (At = tt.loop) && void 0 !== At && At) : null, this.base = (0, Gt.c)(Lt, (0, Gt.i)()), this.resolveTarget = tt => ht.aimPoint(tt)
      }
      update(tt, pt, ht) {
        this.elapsedMs += tt;
        const Lt = rt(this.settings, this.Zm);
        this.sampler ? this.sampler.sample(this.elapsedMs, this.resolveTarget, Lt, this.base) : this.base.fov = Lt, (0, Gt.e)(this.base.position, ht.position), ht.fov = this.base.fov, pt.apply(this.base, ht)
      }
      continueFrom(tt) {
        tt instanceof wt && (0, Lt.q)(tt.settings.keyframes, this.settings.keyframes) && (this.elapsedMs = tt.elapsedMs, (0, Gt.c)(tt.base, this.base))
      }
      reset(tt) {
        vt(this.base, tt), Number.isFinite(this.elapsedMs) || (this.elapsedMs = 0)
      }
    }

    function xt(tt, pt) {
      return (0, Lt.u)(tt, pt)
    }
    class Ht {
      constructor(tt, pt, ht) {
        var Lt;
        this.settings = tt, this.Zm = pt, this.pose = void 0, this.lastGoodPose = void 0, this.look = void 0, this.targets = void 0, this.mode = void 0, this.warnedNonFinite = !1;
        const Rt = null !== ht && ht.settings.mode === tt.mode,
          At = Rt ? ht.pose : pt.getDefaultPose();
        this.pose = (0, Gt.c)(At, (0, Gt.i)()), this.lastGoodPose = (0, Gt.c)(Rt ? ht.lastGoodPose : At, (0, Gt.i)()), this.look = new it(tt.playerLook), this.targets = null !== (Lt = null === ht || void 0 === ht ? void 0 : ht.targets) && void 0 !== Lt ? Lt : new ut(pt);
        const bt = (0, Gt.c)(At, (0, Gt.i)());
        Rt && ht.look.unapply(bt, bt), this.mode = function(tt, pt, ht, Lt) {
          switch (tt.mode) {
            case "fixed":
              return new yt(tt, pt, ht, Lt);
            case "follow":
              return new Nt(tt, pt, ht, Lt);
            case "path":
              return new wt(tt, pt, ht, Lt);
            case "frame":
              return new Kt(tt, pt, ht, Lt)
          }
        }(tt, pt, this.targets, bt), Rt && (this.look.continueFrom(ht.look), this.mode.continueFrom(ht.mode))
      }
      update(tt, pt) {
        return this.look.update(tt, pt), this.mode.update(tt, this.look, this.pose, pt), (0, Gt.j)(this.pose) ? (0, Gt.c)(this.pose, this.lastGoodPose) : (this.warnedNonFinite || (console.warn("Scripted camera produced a non-finite pose; holding the last good one"), this.warnedNonFinite = !0), (0, Gt.c)(this.lastGoodPose, this.pose), this.mode.reset((0, Gt.j)(this.lastGoodPose) ? this.lastGoodPose : this.Zm.getDefaultPose())), this.pose
      }
    }

    function Vt(tt) {
      return [0, 0, tt[2], tt[3]]
    }
    class ct {
      constructor(tt) {
        this.Zm = tt, this.settings = {
          mode: "default"
        }, this.pending = null, this.fade = new Ut, this.shot = null, this.blend = null, this.mixed = (0, Gt.i)(), this.output = (0, Gt.i)(), this.hasOutput = !1, this.loadingPositions = [], this.loadingSlots = Array.from({
          length: 3
        }, (() => [0, 0, 0]))
      }
      setSettings(tt) {
        const pt = (0, et.b)(tt);
        if ((0, Lt.q)(pt, this.pending ? this.pending.settings : this.settings)) return;
        const ht = xt(this.settings, pt);
        if (void 0 !== pt.transition && !ht) return this.pending = {
          settings: pt,
          shot: "default" === pt.mode ? null : new Ht(pt, this.Zm, null)
        }, void this.fade.fadeOut(pt.transition);
        const Rt = null !== this.pending;
        this.pending = null, !Rt && ht || this.fade.fadeIn(Lt.j.minTransitionFadeMs), this.show(pt, !1)
      }
      show(tt, pt) {
        var ht, Rt;
        if ((0, Lt.q)(tt, this.settings)) return;
        const bt = !pt && xt(this.settings, tt);
        this.settings = tt;
        const Ut = null !== this.blend && this.blend.elapsedMs > 0,
          et = (0, Gt.c)(this.hasOutput ? this.output : this.Zm.getDefaultPose(), (0, Gt.i)());
        if (this.shot = "default" === tt.mode ? null : new Ht(tt, this.Zm, pt ? null : this.shot), bt) return;
        const kt = pt || !this.shot && !this.hasOutput ? 0 : null !== (ht = tt.blendInMs) && void 0 !== ht ? ht : 0;
        if (kt <= 0) return void(this.blend = null);
        const mt = (0, At.q)(null !== (Rt = tt.blendEasing) && void 0 !== Rt ? Rt : "easeInOut");
        this.blend = {
          from: et,
          fromScripted: this.hasOutput,
          headingDelta: NaN,
          elapsedMs: 0,
          durationMs: kt,
          easing: Ut ? Vt(mt) : mt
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
      update(tt, pt) {
        const ht = Number.isFinite(tt) && tt > 0 ? tt : 0;
        if (this.fade.advance(ht) && null !== this.pending) {
          const {
            settings: tt
          } = this.pending;
          this.pending = null, this.show(tt, !0)
        }
        this.loadingPositions.length = 0;
        const Lt = this.pending;
        if (null !== Lt && void 0 !== Lt && Lt.shot) {
          const tt = "path" === Lt.settings.mode ? 0 : ht;
          this.noteLoadingPosition(Lt.shot.update(tt, Gt.b).position)
        }
        if (!this.isActive()) return this.hasOutput = !1, null;
        const bt = this.shot ? this.shot.update(ht, pt) : this.Zm.getDefaultPose();
        this.shot && this.noteLoadingPosition(bt.position);
        const Ut = this.blend;
        if (!Ut) return this.writeOutput(bt);
        Ut.elapsedMs += ht;
        const et = Math.min(1, Ut.elapsedMs / Ut.durationMs);
        if (Ut.headingDelta = Number.isFinite(Ut.headingDelta) ? (0, Rt.D)(Ut.headingDelta, bt.heading - Ut.from.heading) : (0, Rt.C)(Ut.from.heading, bt.heading), (0, Gt.l)(Ut.from, bt, Ut.headingDelta, (0, At.n)(et, Ut.easing), this.mixed), et >= 1) {
          if (this.blend = null, !this.shot) return this.hasOutput = !1, null
        } else Ut.fromScripted && this.noteLoadingPosition(Ut.from.position);
        return this.writeOutput(this.mixed)
      }
      noteLoadingPosition(tt) {
        if (tt.every(Number.isFinite)) {
          const pt = this.loadingPositions;
          pt.push((0, Gt.e)(tt, this.loadingSlots[pt.length]))
        }
      }
      writeOutput(tt) {
        const pt = this.output;
        (0, Gt.j)(tt) ? (0, Gt.c)(tt, pt) : this.hasOutput || (0, Gt.c)(this.Zm.getDefaultPose(), pt), pt.pitch = (0, Rt.j)(pt.pitch);
        const ht = this.Zm.getDefaultFov(),
          At = Number.isFinite(ht) && ht > 0 && ht < 180,
          bt = At ? Math.min(Lt.j.minFov, ht) : Lt.j.minFov,
          Ut = At ? Math.max(Lt.j.maxFov, ht) : Lt.j.maxFov;
        return pt.fov = Number.isFinite(pt.fov) ? Math.min(Ut, Math.max(bt, pt.fov)) : Ut, this.hasOutput = !0, pt
      }
    }
  },
  43547: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => Rt,
      c: () => Ut,
      e: () => bt,
      i: () => At,
      j: () => et,
      k: () => Gt,
      l: () => kt
    });
    var Lt = ht(40837);
    const Rt = {
      rV: 0,
      KV: 0
    };

    function At() {
      return {
        position: [0, 0, 0],
        heading: 0,
        pitch: 0,
        fov: 0
      }
    }

    function bt(tt, pt) {
      return pt[0] = tt[0], pt[1] = tt[1], pt[2] = tt[2], pt
    }

    function Ut(tt, pt) {
      return bt(tt.position, pt.position), pt.heading = tt.heading, pt.pitch = tt.pitch, pt.fov = tt.fov, pt
    }

    function Gt(tt, pt) {
      return Array.isArray(tt) && tt.length === pt && tt.every(Number.isFinite)
    }

    function et(tt) {
      return Gt(tt.position, 3) && Number.isFinite(tt.heading) && Number.isFinite(tt.pitch) && Number.isFinite(tt.fov)
    }

    function kt(tt, pt, ht, Rt, At) {
      for (let Lt = 0; Lt < 3; Lt++) At.position[Lt] = tt.position[Lt] + (pt.position[Lt] - tt.position[Lt]) * Rt;
      return At.heading = (0, Lt.y)(tt.heading + ht * Rt), At.pitch = tt.pitch + (pt.pitch - tt.pitch) * Rt, At.fov = tt.fov + (pt.fov - tt.fov) * Rt, At
    }
  },
  43566: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => Dt,
      c: () => Ot
    });
    var Lt = ht(43562),
      Rt = ht(43547);
    const At = Lt.e,
      bt = Lt.k,
      Ut = Lt.g;

    function Gt(tt, pt, ht, Lt) {
      return Number.isFinite(tt) ? Math.min(ht, Math.max(pt, tt)) : Lt
    }

    function et(tt, pt, ht) {
      return void 0 !== tt && Number.isFinite(tt) ? Math.min(ht, Math.max(pt, tt)) : void 0
    }

    function kt(tt) {
      const pt = Lt.j.maxCoordinate;
      return [Math.min(pt, Math.max(-pt, tt[0])), Math.min(pt, Math.max(-pt, tt[1])), Math.min(pt, Math.max(-pt, tt[2]))]
    }

    function mt(tt) {
      return "string" === typeof tt ? tt : (0, Rt.k)(tt, 3) ? kt(tt) : void 0
    }
    const Tt = new RegExp(Lt.n);

    function Ot(tt) {
      return "string" === typeof tt && Tt.test(tt)
    }

    function rt(tt) {
      const pt = [];
      if (!Array.isArray(tt)) return pt;
      for (const ht of tt.slice(0, Lt.j.maxFrameTargets)) {
        const tt = mt(ht);
        void 0 === tt || "string" === typeof tt && !Ot(tt) || pt.push(tt)
      }
      return pt
    }

    function ft(tt) {
      if (!(0, Rt.k)(tt, 3)) return;
      const pt = Math.max(Math.abs(tt[0]), Math.abs(tt[1]), Math.abs(tt[2])),
        ht = Math.hypot(tt[0] / pt, tt[1] / pt, tt[2] / pt);
      return 0 === pt || pt * ht < Lt.j.minDirectionLength ? void 0 : [tt[0] / pt / ht, tt[1] / pt / ht, tt[2] / pt / ht]
    }

    function Kt(tt) {
      if (void 0 !== tt) return "string" === typeof tt ? At.includes(tt) ? tt : void 0 : (0, Rt.k)(tt, 4) ? [Gt(tt[0], 0, 1, 0), Gt(tt[1], Lt.j.minEasingY, Lt.j.maxEasingY, 0), Gt(tt[2], 0, 1, 1), Gt(tt[3], Lt.j.minEasingY, Lt.j.maxEasingY, 1)] : "linear"
    }

    function it(tt) {
      if (tt) return {
        maxYaw: Gt(tt.maxYaw, 0, Lt.j.maxPlayerLook, 0),
        maxPitch: Gt(tt.maxPitch, 0, Lt.j.maxPlayerLook, 0),
        returnMs: et(tt.returnMs, 0, Lt.j.maxReturnMs)
      }
    }
    const qt = new RegExp(Lt.b);

    function ot(tt) {
      var pt;
      if ("object" !== typeof tt || null === tt) return;
      const ht = Lt.j.maxTransitionMs,
        Rt = Lt.j.minTransitionFadeMs;
      return {
        colour: "string" === typeof tt.colour && qt.test(tt.colour) ? tt.colour : Lt.c,
        outMs: Gt(tt.outMs, Rt, ht, Rt),
        holdMs: Gt(null !== (pt = tt.holdMs) && void 0 !== pt ? pt : 0, 0, ht, 0),
        inMs: Gt(tt.inMs, Rt, ht, Rt)
      }
    }

    function It(tt) {
      return !0 === tt || void 0
    }

    function Qt(tt) {
      if ("object" !== typeof tt || null === tt) return !1;
      const pt = tt.lookAt;
      return Number.isFinite(tt.timeMs) && (0, Rt.k)(tt.position, 3) && (void 0 === pt || "string" === typeof pt || (0, Rt.k)(pt, 3))
    }

    function Yt(tt) {
      return {
        ...tt,
        timeMs: Gt(tt.timeMs, 0, Lt.j.maxPathMs, 0),
        position: kt(tt.position),
        lookAt: mt(tt.lookAt),
        lookDirection: ft(tt.lookDirection),
        fov: et(tt.fov, Lt.j.minFov, Lt.j.maxFov),
        easing: Kt(tt.easing)
      }
    }

    function Bt(tt) {
      const pt = [];
      if (!Array.isArray(tt)) return pt;
      for (const ht of tt.slice(0, Lt.j.maxKeyframes)) {
        if (!Qt(ht)) continue;
        const tt = Yt(ht);
        (0 === pt.length || tt.timeMs > pt[pt.length - 1].timeMs) && pt.push(tt)
      }
      return pt
    }

    function Dt(tt) {
      if ("object" !== typeof tt || null === tt) return {
        mode: "default"
      };
      const pt = {
          blendInMs: et(tt.blendInMs, 0, Lt.j.maxBlendInMs),
          blendEasing: Kt(tt.blendEasing),
          transition: ot(tt.transition),
          letterbox: It(tt.letterbox),
          hideHud: It(tt.hideHud)
        },
        ht = {
          mode: "default",
          ...pt
        };
      if ("default" === tt.mode || "fixed" === tt.mode && !(0, Rt.k)(tt.position, 3)) return ht;
      const At = {
        ...pt,
        fov: et(tt.fov, Lt.j.minFov, Lt.j.maxFov),
        playerFacing: (Tt = tt.playerFacing, bt.includes(Tt) ? Tt : void 0),
        playerLook: it(tt.playerLook)
      };
      var Tt, Ot, qt;
      switch (tt.mode) {
        case "fixed":
          return {
            ...tt, ...At, position: kt(tt.position), lookAt: mt(tt.lookAt), lookDirection: ft(tt.lookDirection)
          };
        case "follow":
          return {
            ...tt, ...At, target: "string" === typeof tt.target ? tt.target : void 0, anchor: (qt = tt.anchor, Ut.includes(qt) ? qt : void 0), lookAt: mt(tt.lookAt), offset: (Ot = tt.offset, Array.isArray(Ot) ? [Gt(Ot[0], -Lt.j.maxOffset, Lt.j.maxOffset, 0), Gt(Ot[1], -Lt.j.maxOffset, Lt.j.maxOffset, 0), Gt(Ot[2], -Lt.j.maxOffset, Lt.j.maxOffset, 0)] : [0, 0, 0]), lookDirection: ft(tt.lookDirection), smoothMs: et(tt.smoothMs, 0, Lt.j.maxSmoothMs)
          };
        case "path":
          return {
            ...tt, ...At, keyframes: Bt(tt.keyframes)
          };
        case "frame":
          return {
            ...tt, ...At, targets: rt(tt.targets), viewHeading: et(tt.viewHeading, -Lt.j.maxFrameHeading, Lt.j.maxFrameHeading), viewElevation: et(tt.viewElevation, 0, Lt.j.maxFrameElevation), padding: et(tt.padding, 0, Lt.j.maxFrameDistance), closestDistance: et(tt.closestDistance, 0, Lt.j.maxFrameDistance), furthestDistance: et(tt.furthestDistance, 0, Lt.j.maxFrameDistance), smoothMs: et(tt.smoothMs, 0, Lt.j.maxSmoothMs)
          };
        default:
          return ht
      }
    }
  },
  43600: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => Lt
    });
    const Lt = {
      message: [{
        translationKey: "general:bunnyHoppingDisabled"
      }],
      timeoutLength: 2e3,
      type: "Error"
    }
  },
  43293: (tt, pt, ht) => {
    function Lt(tt, pt) {
      return Number.isFinite(tt) ? tt : pt
    }
    ht.d(pt, {
      e: () => Lt
    })
  },
  43482: (tt, pt, ht) => {
    function Lt(tt, pt) {
      return pt.set(tt), pt
    }
    ht.d(pt, {
      b: () => Lt
    })
  },
  43284: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => bt,
      e: () => Ut
    });
    var Lt = ht(43293);
    const Rt = "lavaEnter",
      At = "lavaExit",
      bt = [Rt, At];
    class Ut {
      constructor(tt) {
        this.host = tt, this.primed = !1, this.bodyIn = !1, this.inSinceMs = 1 / 0, this.outSinceMs = -1 / 0, this.lastEnterMs = -1 / 0, this.exitPending = !1, this.lastJumpMs = -1 / 0, this.prevEligible = !1, this.prevVy = 0, this.prevHspeed = 0
      }
      get wantsEligible() {
        return this.bodyIn || this.exitPending
      }
      Pm(tt) {
        const pt = tt.bodyInLava,
          ht = this.prevVy,
          Rt = this.prevHspeed;
        this.prevVy = (0, Lt.e)(tt.uH, 0), this.prevHspeed = (0, Lt.e)(tt.hspeed, 0);
        const bt = this.prevEligible;
        this.prevEligible = tt.eligible, this.primed || (this.primed = !0, this.bodyIn = pt, this.inSinceMs = pt ? tt.nowMs : 1 / 0, this.outSinceMs = pt ? 1 / 0 : -1 / 0, this.lastJumpMs = tt.nowMs), tt.jumped && (this.lastJumpMs = tt.nowMs), pt !== this.bodyIn && (this.bodyIn = pt, pt ? this.enter(tt, ht, Rt) : (this.outSinceMs = tt.nowMs, this.exitPending = tt.eligible && bt && !tt.jumped && tt.nowMs - this.inSinceMs >= 300, this.inSinceMs = 1 / 0)), this.exitPending && (!tt.eligible || tt.jumped ? this.exitPending = !1 : tt.nowMs - this.outSinceMs >= 700 && (this.exitPending = !1, this.host.play(At, .22, .95 + .1 * this.host.random())))
      }
      reset() {
        this.primed = !1, this.bodyIn = !1, this.inSinceMs = 1 / 0, this.outSinceMs = -1 / 0, this.lastEnterMs = -1 / 0, this.exitPending = !1, this.lastJumpMs = -1 / 0, this.prevEligible = !1, this.prevVy = 0, this.prevHspeed = 0
      }
      enter(tt, pt, ht) {
        const At = tt.nowMs - this.outSinceMs;
        if (this.outSinceMs = 1 / 0, this.inSinceMs = tt.nowMs, this.exitPending = !1, !tt.eligible || !(tt.nowMs - this.lastJumpMs >= 1e3) || !(At >= 1e3) || !(tt.nowMs - this.lastEnterMs >= 1e3)) return;
        this.lastEnterMs = tt.nowMs;
        const bt = Math.max(-Math.min((0, Lt.e)(tt.uH, pt), pt), .5 * Math.max((0, Lt.e)(tt.hspeed, ht), ht)),
          Ut = Math.min(1, Math.max(0, (0, Lt.e)(bt, 0) / 15));
        this.host.play(Rt, .3 + (.55 - .3) * Ut, .95 + .1 * this.host.random())
      }
    }
  },
  43298: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => At
    });
    var Lt = ht(43284),
      Rt = ht(43302);
    const At = [...Lt.b, ...Rt.h]
  },
  43473: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => bt
    });
    var Lt = ht(4015),
      Rt = ht.n(Lt);
    const At = [1, 1, 1];

    function bt(tt) {
      if (!tt) return [...At];
      try {
        const [pt, ht, Lt] = Rt()(tt).rgb().array();
        return [pt / 255, ht / 255, Lt / 255]
      } catch (pt) {
        return console.warn(`Invalid groundArrowPath colour "${tt}":`, pt), [...At]
      }
    }
  },
  43593: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => Ut,
      e: () => et,
      h: () => Gt
    });
    var Lt = ht(938),
      Rt = ht(5336);
    const At = /\/textures\/skyBoxes\/(space_blue|space_lightblue|space_red_2|space_white)\/(_[np][xyz]\.jpg)$/,
      bt = 512;

    function Ut(tt) {
      var pt;
      const ht = Math.min(screen.width, screen.height) * (null !== (pt = (0, Lt.b)()) && void 0 !== pt ? pt : (0, Rt.n)());
      return Math.max(window.innerHeight * (0, Rt.n)(), ht) / (0, Rt.q)(tt)
    }

    function Gt(tt, pt, ht) {
      return pt / (2 * Math.tan(ht / 2)) > bt ? tt : et(tt)
    }

    function et(tt) {
      return tt.map((tt => tt.replace(At, "/textures/skyBoxes/$1/1024/$2")))
    }
  },
  43302: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => kt,
      h: () => mt,
      l: () => Tt
    });
    var Lt = ht(43293);
    const Rt = "waterEnter",
      At = "waterDive",
      bt = "waterSwim",
      Ut = "waterUnder",
      Gt = "waterMove",
      et = "waterBubble",
      kt = [Ut, Gt],
      mt = [Rt, At, bt, et, ...kt];
    class Tt {
      constructor(tt) {
        this.host = tt, this.primed = !1, this.bodyIn = !1, this.eyeIn = !1, this.outSinceMs = -1 / 0, this.outY = 0, this.outPeak = -1 / 0, this.outLanded = !1, this.floorMs = -1 / 0, this.floorY = 0, this.lastSplashMs = -1 / 0, this.swum = 0, this.eyeOutSinceMs = -1 / 0, this.eyeInSinceMs = 1 / 0, this.looping = !1, this.loopQuietSinceMs = 1 / 0, this.speed = 0, this.speedMs = -1 / 0, this.moveLevel = 0, this.moveMs = -1 / 0, this.nextBubbleMs = 1 / 0, this.prevHspeed = 0
      }
      Pm(tt) {
        const pt = tt.eligible && tt.bodyInWater,
          ht = tt.eligible && tt.eyeInWater;
        this.primed || (this.primed = !0, this.bodyIn = pt, this.outSinceMs = pt ? 1 / 0 : -1 / 0, this.left(tt.y, !1)), pt !== this.bodyIn ? (this.bodyIn = pt, pt ? this.enter(tt) : (this.outSinceMs = tt.nowMs, this.left(tt.y, tt.onGround || tt.nowMs - this.floorMs <= 500 && tt.y - this.floorY <= 1.5))) : pt || (tt.jumped && this.left(tt.y, !1), tt.y > this.outPeak && (this.outPeak = tt.y), this.outLanded ||= tt.onGround), pt && tt.onGround && (this.floorMs = tt.nowMs, this.floorY = tt.y), pt && !tt.onGround && tt.hspeed >= 1 && tt.ub > 0 && (this.swum += tt.ub, this.swum >= 3 && (this.swum = 0, this.host.play(bt, .1, .9 + .2 * this.host.random()))), this.swimSpeed(tt, pt), this.eye(ht, pt, tt.nowMs), this.prevHspeed = (0, Lt.e)(tt.hspeed, 0)
      }
      reset() {
        if (this.looping) {
          for (const tt of kt) this.host.stopLoop(tt);
          this.looping = !1
        }
        this.eyeIn = !1, this.host.muffle(!1), this.primed = !1, this.bodyIn = !1, this.swum = 0, this.loopQuietSinceMs = 1 / 0, this.eyeOutSinceMs = -1 / 0, this.eyeInSinceMs = 1 / 0, this.outPeak = -1 / 0, this.outLanded = !1, this.floorMs = -1 / 0, this.speed = 0, this.speedMs = -1 / 0, this.moveLevel = 0, this.moveMs = -1 / 0, this.nextBubbleMs = 1 / 0, this.prevHspeed = 0
      }
      left(tt, pt) {
        this.outY = tt, this.outPeak = tt, this.outLanded = pt
      }
      enter(tt) {
        const pt = tt.nowMs - this.outSinceMs;
        this.outSinceMs = 1 / 0;
        const ht = pt >= 1e3,
          Lt = this.outLanded || this.outPeak - this.outY >= 1;
        (ht || Lt) && (this.swum = 0);
        const bt = tt.nowMs - this.lastSplashMs;
        if (tt.jumped || !ht && !Lt || !(bt >= 500)) return;
        const Ut = -Math.min(tt.uH, tt.prevVy),
          Gt = ht ? Math.max(Ut, Math.min(.5 * Math.max(tt.hspeed, this.prevHspeed), 14)) : Ut;
        if (!(Gt >= 2)) return;
        this.lastSplashMs = tt.nowMs;
        const et = bt >= 1e3 ? 1 : .5,
          kt = this.host.random();
        Gt >= 15 ? this.host.play(At, et * (.35 + .25 * Math.min(1, (Gt - 15) / 9)), .92 + .08 * kt) : this.host.play(Rt, et * (.1 + (Gt - 2) / 13 * .3), .95 + .15 * kt)
      }
      swimSpeed(tt, pt) {
        if (!pt && !this.eyeIn) return this.speed = 0, void(this.speedMs = tt.nowMs);
        const ht = Math.max(tt.hspeed, .5 * Math.abs(tt.uH)),
          Lt = Math.max(0, Math.min(1, (tt.nowMs - this.speedMs) / 250));
        this.speed += ((Number.isFinite(ht) ? ht : 0) - this.speed) * (Number.isNaN(Lt) ? 1 : Lt), this.speedMs = tt.nowMs
      }
      swimLayer(tt) {
        const pt = Math.max(0, Math.min(1, (this.speed - 1) / 4.5)),
          ht = .16 * pt * Math.sqrt(pt),
          Lt = Math.abs(ht - this.moveLevel);
        !(Lt >= .02 || Lt > 0 && (ht <= 0 || ht >= .16)) || tt - this.moveMs < 300 || (this.moveLevel = ht, this.moveMs = tt, this.host.fadeLoop(Gt, ht, 300))
      }
      eye(tt, pt, ht) {
        if (tt) {
          if (this.eyeOutSinceMs = -1 / 0, !this.eyeIn) {
            if (this.eyeInSinceMs === 1 / 0 && (this.eyeInSinceMs = ht), !(ht - this.eyeInSinceMs >= 200)) return;
            if (this.eyeIn = !0, this.host.muffle(!0), !this.looping) {
              for (const tt of kt) this.host.startLoop(tt);
              this.looping = !0
            }
            this.host.fadeLoop(Ut, .06, 300), this.loopQuietSinceMs = 1 / 0, this.moveMs = -1 / 0, this.nextBubbleMs = ht + 1500 * (1 + this.host.random())
          }
          if (this.swimLayer(ht), ht >= this.nextBubbleMs) {
            this.nextBubbleMs = ht + 3e3 * (1 + 2 * this.host.random());
            const tt = .08 * (.5 + .5 * this.host.random());
            this.host.play(et, tt, .75 + .6 * this.host.random())
          }
        } else {
          if (this.eyeInSinceMs = 1 / 0, this.eyeIn) return this.eyeOutSinceMs === -1 / 0 && (this.eyeOutSinceMs = ht), ht - this.eyeOutSinceMs >= (pt ? 1e3 : 150) ? (this.eyeIn = !1, this.host.muffle(!1), this.host.fadeLoop(Ut, 0, 250), this.moveLevel > 0 && (this.host.fadeLoop(Gt, 0, 250), this.moveLevel = 0), void(this.loopQuietSinceMs = ht)) : void this.swimLayer(ht);
          if (this.looping && ht - this.loopQuietSinceMs >= 3e3) {
            for (const tt of kt) this.host.stopLoop(tt);
            this.looping = !1, this.loopQuietSinceMs = 1 / 0
          }
        }
      }
    }
  },
  7131: (tt, pt, ht) => {
    ht.d(pt, {
      B: () => jt,
      D: () => lt,
      F: () => qt,
      I: () => bt,
      K: () => Ut,
      L: () => Mt,
      c: () => Dt,
      g: () => It,
      i: () => st,
      l: () => Xt,
      o: () => it,
      q: () => Yt,
      u: () => ot,
      v: () => Qt,
      y: () => Ct
    });
    var Lt = ht(7136);
    const Rt = {
      lockPointer: () => !1,
      unlockPointer: () => {},
      leaveGame: () => {}
    };
    let At = Rt;

    function bt(tt) {
      At = null !== tt && void 0 !== tt ? tt : Rt
    }

    function Ut() {
      return At
    }
    const Gt = new Set,
      et = new Set;
    let kt = -1;
    const mt = new Set,
      Tt = new Set;
    let Ot = 0,
      rt = 0;
    const ft = new Set,
      Kt = new Set;

    function it(tt) {
      return Gt.add(tt), () => {
        Gt.delete(tt)
      }
    }

    function qt(tt, pt) {
      for (const Lt of Gt) try {
        Lt(tt)
      } catch (ht) {
        pt(ht)
      }
    }

    function ot(tt) {
      return et.add(tt), () => {
        et.delete(tt)
      }
    }

    function It(tt, pt) {
      const ht = kt < 0 ? 0 : tt - kt;
      kt = tt;
      for (const Rt of et) try {
        Rt(ht)
      } catch (Lt) {
        pt(Lt)
      }
    }

    function Qt(tt) {
      return mt.add(tt), () => {
        mt.delete(tt)
      }
    }

    function Yt(tt) {
      return Tt.add(tt), () => {
        Tt.delete(tt)
      }
    }
    let Bt = 0;

    function Dt(tt) {
      Bt += tt
    }

    function Mt() {
      const tt = Bt;
      return Bt = 0, tt
    }

    function Ct(tt) {
      return ft.add(tt), () => {
        ft.delete(tt)
      }
    }

    function jt(tt) {
      return Kt.add(tt), () => {
        Kt.delete(tt)
      }
    }

    function lt() {
      Ot = 0, rt = 0, kt = -1
    }

    function Xt(tt, pt) {
      if ("paced" === tt) return rt += pt, null;
      if ("drawn" !== tt && "skipped" !== tt) return null;
      const ht = pt + rt;
      return rt = 0, ht
    }

    function st(tt, pt, ht, Rt) {
      const At = (0, Lt.f)(pt),
        bt = tt > 0 ? performance.now() : 0;
      for (let Lt = 0; Lt < tt; Lt++)
        for (const tt of ft) try {
          tt()
        } catch (Ut) {
          Rt(Ut)
        }
      if (tt > 0 && Dt(performance.now() - bt), null !== ht) {
        for (const tt of mt) try {
          tt(ht)
        } catch (Ut) {
          Rt(Ut)
        }
        Ot += ht
      }
      if ("drawn" === pt) {
        const tt = Ot;
        Ot = 0;
        for (const pt of Tt) try {
          pt(tt)
        } catch (Ut) {
          Rt(Ut)
        }
      }
      for (const Lt of Kt) try {
        Lt(tt, At)
      } catch (Ut) {
        Rt(Ut)
      }
    }
  },
  7150: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => Gt,
      d: () => At,
      f: () => Ut
    });
    var Lt = ht(3914),
      Rt = ht(7153);

    function At(tt) {
      let {
        action: pt,
        flags: ht
      } = tt;
      return "mid-fire" === pt && 0 !== (ht & Lt.c.AltLeftClick)
    }
    const bt = new Set;

    function Ut(tt) {
      return bt.add(tt), () => {
        bt.delete(tt)
      }
    }

    function Gt(tt) {
      const pt = Rt.b[255 & tt];
      if (void 0 === pt) return;
      const ht = tt >>> 8 & 255,
        At = {
          action: pt,
          down: 0 !== (ht & Lt.c.Down),
          flags: ht,
          press: tt >>> 16
        };
      for (const Lt of bt) Lt(At)
    }
  },
  7153: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => Rt,
      c: () => At,
      d: () => bt,
      f: () => Lt,
      g: () => Ut
    });
    const Lt = {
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
      Rt = ["forward", "backward", "left", "right", "sprint", "jump", "crouch", "primary-fire", "alt-fire", "SpecialAction1", "SpecialAction2", "ReloadGun", "DropItem", "mid-fire", "Zoom", "SwapCameraZoom", "OpenInventory", "OpenLobbyLeaderboard", "OpenShop", "OpenCharacterCustomization", "OpenSettings", "OpenInviteLink", "OpenTasksAndLeaderboard", "OpenCodeEditor", "OpenEmoteWheel", "HideUi", "ShowDebugOverlay", "HotBarSlot1", "HotBarSlot2", "HotBarSlot3", "HotBarSlot4", "HotBarSlot5", "HotBarSlot6", "HotBarSlot7", "HotBarSlot8", "HotBarSlot9", "HotBarSlot10", "toggleFreeCam", "freeCamForward", "freeCamBackward", "freeCamLeft", "freeCamRight", "freeCamUp", "freeCamDown", "recordGame", "recordClip", "replayViewerOpen", "replayPlayPause", "replaySkipBack", "replaySkipForward", "replayChangeCameraMode", "replayLoad", "replaySave", "replaySaveAs", "replayExit", "replaySpeedUp", "replaySpeedDown", "replayTimelineZoomIn", "replayTimelineZoomOut", "replayRecordKeyframe", "replayExportVideo", "AltHeld", "CtrlCrouch", "KeyYPressed", "KeyXPressed", "ToggleFullCoordinateOverlay", "TouchAction1", "TouchAction2", "TouchAction3", "TouchDig", "TouchHold", "TouchTap", "TouchInteract", "TouchBoost", "Custom0", "Custom1", "Custom2", "Custom3", "Custom4", "Custom5", "Custom6", "Custom7", "Custom8", "Custom9", "Custom10", "Custom11", "Custom12", "Custom13", "Custom14", "Custom15"],
      At = {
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
      bt = {
        jump: [188],
        crouch: [189],
        SwapCameraZoom: [190],
        Zoom: [191],
        "primary-fire": [195],
        "alt-fire": [196]
      },
      Ut = [16]
  },
  7160: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => Ut,
      f: () => bt,
      h: () => et
    });
    var Lt = ht(3914),
      Rt = ht(3918);
    const At = new Set(["button", "checkbox", "color", "file", "image", "radio", "range", "reset", "submit"]);

    function bt(tt) {
      return tt instanceof HTMLElement && (!!(tt.isContentEditable || tt instanceof HTMLTextAreaElement || tt instanceof HTMLSelectElement) || tt instanceof HTMLInputElement && !At.has(tt.type))
    }

    function Ut(tt) {
      let pt = null;
      const ht = ht => {
          const Rt = bt(ht);
          Rt !== pt && (pt = Rt, tt(Lt.f.UiCapture, Lt.w.Keyboard, 0, 0, Rt ? Lt.w.Keyboard : 0))
        },
        Rt = tt => {
          ht(tt.target)
        },
        At = tt => {
          ht(tt.relatedTarget)
        },
        Ut = () => {
          ht(document.activeElement)
        },
        Gt = {
          capture: !0,
          passive: !0
        };
      return document.addEventListener("focusin", Rt, Gt), document.addEventListener("focusout", At, Gt), document.addEventListener("keydown", Ut, Gt), ht(document.activeElement), () => {
        document.removeEventListener("focusin", Rt, Gt), document.removeEventListener("focusout", At, Gt), document.removeEventListener("keydown", Ut, Gt)
      }
    }
    const Gt = new Map;

    function et(tt, pt) {
      var ht;
      let Lt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ui";
      Gt.set(Lt, (null !== (ht = Gt.get(Lt)) && void 0 !== ht ? ht : 0) & ~tt | pt & tt);
      let At = 0;
      for (const Rt of Gt.values()) At |= Rt;
      return (0, Rt.x)(tt, At & tt)
    }
  },
  43460: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => Rt
    });
    var Lt = ht(864);

    function Rt(tt, pt, ht, Rt, At, bt, Ut, Gt, et, kt, mt) {
      const Tt = Lt.e.Bm,
        Ot = At - ht;
      let rt = Ot * (bt - Rt);
      kt.fill(0, 0, rt);
      for (let Lt = Math.floor((Gt - 1) / Tt);
        (Lt + 1) * Tt > Ut; Lt--) {
        const ft = Lt * Tt;
        for (let Kt = Math.floor(ht / Tt); Kt * Tt < At; Kt++) {
          const it = Kt * Tt,
            qt = Math.max(ht - it, 0),
            ot = Math.min(At - it, Tt);
          for (let At = Math.floor(Rt / Tt); At * Tt < bt; At++) {
            const It = tt(Kt, Lt, At);
            if (!It) continue;
            const Qt = At * Tt,
              Yt = Math.max(Rt - Qt, 0),
              Bt = Math.min(bt - Qt, Tt),
              Dt = It.tr,
              Mt = It.bO,
              Ct = Mt.data;
            for (let tt = Math.min(Gt - 1 - ft, Tt - 1); tt >= Math.max(Ut - ft, 0); tt--) {
              const Lt = Dt[tt],
                At = Lt === pt;
              if (At || 0 !== et[Lt]) {
                for (let pt = qt; pt < ot; pt++)
                  for (let bt = Yt; bt < Bt; bt++) {
                    const Ut = (Qt + bt - Rt) * Ot + it + pt - ht;
                    if (0 !== kt[Ut]) continue;
                    const Gt = At ? Ct[Mt.index(pt, tt, bt)] : Lt;
                    0 !== et[Gt] && (kt[Ut] = Gt, mt[Ut] = ft + tt, rt--)
                  }
                if (0 === rt) return
              }
            }
          }
        }
      }
    }
  },
  37101: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => At,
      h: () => Ut,
      k: () => bt,
      l: () => Rt,
      n: () => Lt
    });
    const Lt = {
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
      Rt = "/textures/dayNight/sun.png",
      At = "/textures/dayNight/moon.png",
      bt = "/textures/dayNight/stars",
      Ut = ["_px.png", "_py.png", "_pz.png", "_nx.png", "_ny.png", "_nz.png"]
  },
  42693: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => Gt,
      d: () => At,
      h: () => Ut,
      i: () => bt,
      j: () => et
    });
    const Lt = 64,
      Rt = 8e3,
      At = 20,
      bt = 10,
      Ut = 5e3,
      Gt = Ut + 3e3;

    function et(tt, pt) {
      const ht = JSON.stringify(pt);
      return 0 === tt.length || tt.length > Lt || ht.length > Rt ? (console.error(`Not sending game message ${JSON.stringify(tt.slice(0,Lt))}: its type must be 1-${Lt} characters and its data's JSON at most ${Rt} (${ht.length})`), null) : {
        te: tt,
        pe: ht
      }
    }
  },
  43616: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => At,
      e: () => Ut
    });
    var Lt = ht(432),
      Rt = ht(6360);
    const At = new Set(Rt.p),
      bt = new Map;

    function Ut(tt, pt) {
      let ht = bt.get(pt);
      void 0 === ht && (ht = new Map, bt.set(pt, ht));
      let Rt = ht.get(tt);
      return void 0 === Rt && (Rt = `${tt}${(0,Lt.x)(pt)}`, ht.set(tt, Rt)), Rt
    }
  },
  43562: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => mt,
      c: () => Tt,
      e: () => Lt,
      g: () => Rt,
      j: () => et,
      k: () => At,
      n: () => kt,
      q: () => Gt,
      u: () => Ut
    });
    const Lt = ["linear", "easeIn", "easeOut", "easeInOut"],
      Rt = ["feet", "eye"],
      At = ["movement", "camera", "cursor"],
      bt = ["targets", "playerFacing", "blendInMs", "blendEasing", "transition", "letterbox", "hideHud"];

    function Ut(tt, pt) {
      return Gt(tt, pt, bt)
    }

    function Gt(tt, pt) {
      let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      if (tt === pt || Number.isNaN(tt) && Number.isNaN(pt)) return !0;
      if ("object" !== typeof tt || "object" !== typeof pt || null === tt || null === pt || Array.isArray(tt) !== Array.isArray(pt)) return !1;
      const Lt = tt,
        Rt = pt;
      for (const At of new Set([...Object.keys(Lt), ...Object.keys(Rt)]))
        if (!ht.includes(At) && !Gt(Lt[At], Rt[At])) return !1;
      return !0
    }
    const et = {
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
      kt = "^-[1-9][0-9]*$",
      mt = "^#[0-9a-fA-F]{6}$",
      Tt = "#000000"
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);