export const id = 229;
export const ids = [229];
export const modules = {
  42229: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => bs,
      h: () => as
    });
    var Ps = qs(41539);
    const as = {
        now: () => performance.now(),
        after: (ss, Ms) => {
          const qs = setTimeout(Ms, ss);
          return () => {
            clearTimeout(qs)
          }
        }
      },
      Ys = Ps.c / Ps.g * 1e3 + 200;
    class bs {
      constructor(ss, Ms, qs) {
        this.send = ss, this.isSuspended = Ms, this.clock = qs, this.sentAt = [], this.fb = [], this.cancelFlush = null
      }
      push(ss, Ms) {
        const qs = (0, Ps.k)(ss, Ms);
        null !== qs && (0 !== this.fb.length || this.isSuspended() || !this.canSend() ? this.fb.length >= 100 ? console.warn(`Dropping game message ${JSON.stringify(ss)}: 100 are already waiting to be sent`) : (this.fb.push({
          message: qs,
          heldAt: this.clock.now()
        }), this.scheduleFlush()) : this.sendNow(qs))
      }
      clear() {
        this.fb.length = 0, null !== this.cancelFlush && (this.cancelFlush(), this.cancelFlush = null)
      }
      canSend() {
        return this.sentAt.length < Ps.c || this.clock.now() - this.sentAt[0] >= Ys
      }
      sendNow(ss) {
        this.sentAt.push(this.clock.now()), this.sentAt.length > Ps.c && this.sentAt.shift(), this.send(ss)
      }
      dropIfExpired() {
        if (0 === this.fb.length || this.clock.now() - this.fb[0].heldAt <= Ps.f) return;
        const ss = this.fb.map((ss => {
          let {
            message: Ms
          } = ss;
          return Ms.Xv
        }));
        this.fb.length = 0, console.warn(`Dropping ${ss.length} game messages, the oldest held over ${Ps.f} ms: ${JSON.stringify(ss)}`)
      }
      scheduleFlush() {
        if (null !== this.cancelFlush) return;
        const ss = this.isSuspended() ? 250 : this.sentAt[0] + Ys - this.clock.now();
        this.cancelFlush = this.clock.after(ss, (() => {
          for (this.cancelFlush = null, this.dropIfExpired(); this.fb.length > 0 && !this.isSuspended() && this.canSend();) {
            const ss = this.fb[0];
            this.fb.shift(), this.sendNow(ss.message)
          }
          this.fb.length > 0 && this.scheduleFlush()
        }))
      }
    }
  },
  41770: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => Ys,
      h: () => as
    });
    const Ps = new Map;

    function as(ss, Ms) {
      Ps.set(ss, Ms)
    }

    function Ys(ss) {
      return ss ? Ps.get(ss) : void 0
    }
  },
  42906: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => as
    });
    var Ps = qs(41267);

    function as(ss, Ms, qs) {
      var as, Ys, bs, gs, vs, Fs, zs;
      const Xs = (0, Ps.b)(ss, Ms, qs[0], qs[1], qs[2]),
        ds = Xs ? null !== (as = Xs.textCell) && void 0 !== as ? as : Xs.rect.anchor : qs,
        os = Ms(ds[0], ds[1], ds[2]);
      return {
        pos: [qs[0], qs[1], qs[2]],
        noticeboardSpan: Xs && {
          width: Xs.rect.width,
          height: Xs.rect.height
        },
        text: null !== (Ys = null === os || void 0 === os || null === (bs = os.persisted) || void 0 === bs || null === (gs = bs.shared) || void 0 === gs ? void 0 : gs.text) && void 0 !== Ys ? Ys : "",
        textSize: null !== (vs = null === os || void 0 === os || null === (Fs = os.persisted) || void 0 === Fs || null === (zs = Fs.shared) || void 0 === zs ? void 0 : zs.textSize) && void 0 !== vs ? vs : null
      }
    }
  },
  41565: (ss, Ms, qs) => {
    function Ps(ss) {
      switch (ss.kind) {
        case void 0:
        case "flatEmissive":
          return !1;
        case "chevronPath":
        case "furnaceFire":
          return !0
      }
    }
    qs.d(Ms, {
      e: () => as,
      f: () => Ys,
      j: () => Ps
    });
    const as = 4,
      Ys = 3
  },
  42290: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => as,
      f: () => Ys
    });
    var Ps = qs(450);
    const as = new Set(["bedwars", "bridgeBattle", "buildAFactory2", "carDash", "classic", "clutch", "containmentBreach", "cooking", "defusal", "frontline", "goalRush", "greenville", "hideseek", "luckyBedwars", "murderMystery", "ninetyNineNights", "oneBlock", "plots", "pvpCiv", "secretSanta", "shooting", "skyIslands", "skyblock", "snowballForts", "tsunami"]);
    class Ys {
      constructor(ss) {
        this.importGame = ss, this.loads = new Map, this.loaded = new Map
      }
      load(ss) {
        const Ms = (0, Ps.mc)(ss);
        if (!as.has(Ms)) return Promise.resolve(void 0);
        let qs = this.loads.get(Ms);
        return qs || (qs = this.importGame(Ms).then((ss => {
          const qs = ss.default;
          if ("function" !== typeof qs) throw new Error(`${Ms}'s client code has no default-exported factory`);
          return this.loaded.set(Ms, qs), qs
        })).catch((ss => {
          throw this.loads.delete(Ms), ss
        })), this.loads.set(Ms, qs)), qs
      }
      loadedFactory(ss) {
        const Ms = (0, Ps.mc)(ss);
        if (!as.has(Ms)) return;
        const qs = this.loaded.get(Ms);
        if (!qs) throw new Error(`${Ms}'s client code started before it loaded`);
        return qs
      }
    }
  },
  42283: (ss, Ms, qs) => {
    function Ps(ss, Ms) {
      return Object.values({
        ...ss,
        ...Ms
      }).filter((ss => null !== ss))
    }
    qs.d(Ms, {
      d: () => Ps
    })
  },
  42913: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => bs
    });
    var Ps = qs(11390),
      as = qs(36453),
      Ys = qs(5124);

    function bs(ss) {
      if (ss === Ps.c) return 0;
      const Ms = (0, Ys.e)(ss);
      if (void 0 !== Ms && Ms <= as.MAX_BLOCK_ID) return Ms;
      const qs = (0, Ys.e)(ss.split("|")[0]);
      if (void 0 !== qs && qs <= as.MAX_BLOCK_ID && (0, as.rootMetaDescOf)(qs) === ss) return qs;
      throw new Error(`Invalid block name. You sent ${ss}. The only valid block names are 'Air' and those contained within the blockMetadata.ts file`)
    }
  },
  42339: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => as
    });
    var Ps = qs(25);
    class as {
      constructor(ss) {
        this.screen = ss, this.hidesHud = !1
      }
      show(ss, Ms) {
        this.screen.setFade(ss.colour, ss.alpha), this.screen.setLetterbox(!0 === Ms.letterbox, ss.alpha < 1), this.setHudHidden(!0 === Ms.hideHud)
      }
      clear() {
        this.screen.clear(), this.setHudHidden(!1)
      }
      setHudHidden(ss) {
        this.hidesHud !== ss && (this.hidesHud = ss, Ps.d.set({
          isUiHiddenByCamera: ss
        }))
      }
    }
  },
  42335: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => Ys,
      d: () => as
    });
    var Ps = qs(39661);

    function as(ss) {
      var Ms;
      const qs = "default" === ss.mode ? "movement" : null !== (Ms = ss.playerFacing) && void 0 !== Ms ? Ms : "movement";
      return "cursor" === qs ? {
        facing: qs,
        mouseTurns: null
      } : {
        facing: qs,
        mouseTurns: "default" !== ss.mode && void 0 !== ss.playerLook ? "look" : "view"
      }
    }

    function Ys(ss, Ms, qs, as, Ys, bs) {
      return bs.Sy = 0, bs.Iy = 0, bs.pointedAt = void 0, void 0 !== as ? Ys ? (bs.pointedAt = as, ss) : (0, Ps.z)(as.heading) : Ys ? (bs.Sy = Ms, bs.Iy = qs, ss) : (0, Ps.z)(ss + Ms)
    }
  },
  42314: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => us
    });
    var Ps = qs(42321),
      as = qs(39661),
      Ys = qs(39960);

    function bs(ss, Ms, qs, Ps) {
      if (!(Ps > 0)) return Ms;
      const as = Ms > ss ? Math.min(Ms, ss + qs / Ps) : Math.max(Ms, ss - qs / Ps);
      return Math.abs(Ms - as) < 1e-9 ? Ms : as
    }
    class gs {
      constructor() {
        this.phase = null, this.outMs = 0, this.holdMs = 0, this.inMs = 0, this.bC = 0, this.sinceTurnMs = 1 / 0, this.clearMs = 1 / 0, this.waiting = null, this.screen = {
          colour: Ps.g,
          alpha: 0
        }
      }
      getScreen() {
        return this.screen
      }
      fadeOut(ss) {
        !this.isGoingOut() && this.sinceTurnMs < Ps.l.minFadeTurnMs ? this.waiting = {
          turn: "out",
          transition: ss
        } : (this.waiting = null, this.startOut(ss))
      }
      fadeIn(ss) {
        this.isGoingOut() ? this.sinceTurnMs < Ps.l.minFadeTurnMs ? this.waiting = {
          turn: "in",
          minMs: ss
        } : (this.waiting = null, this.startIn(ss)) : this.waiting = null
      }
      advance(ss) {
        const Ms = this.waiting;
        if (null === Ms) return this.step(ss);
        const qs = Ps.l.minFadeTurnMs - this.sinceTurnMs;
        if (qs > ss) return this.step(ss);
        const as = this.step(qs);
        return this.waiting = null, "out" === Ms.turn ? this.startOut(Ms.transition) : this.startIn(Ms.minMs), this.step(ss - qs) || as
      }
      isGoingOut() {
        return "out" === this.phase || "hold" === this.phase
      }
      startOut(ss) {
        ("in" === this.phase || null === this.phase && this.clearMs < Ps.l.minFadeTurnMs) && (this.sinceTurnMs = 0), this.phase = "out", 0 === this.screen.alpha && (this.screen.colour = ss.colour), this.outMs = ss.outMs, this.holdMs = ss.holdMs, this.inMs = ss.inMs
      }
      startIn(ss) {
        this.isGoingOut() && (this.sinceTurnMs = 0), this.phase = "in", this.inMs = Math.max(ss, this.inMs)
      }
      step(ss) {
        const Ms = this.screen;
        this.sinceTurnMs += ss, null === this.phase && (this.clearMs += ss);
        let qs = !1,
          as = ss;
        if ("out" === this.phase) {
          const Ps = (1 - Ms.alpha) * this.outMs;
          if (Ms.alpha = bs(Ms.alpha, 1, ss, this.outMs), Ms.alpha < 1) return !1;
          this.phase = "hold", this.bC = 0, as = Math.max(0, ss - Ps), qs = !0
        }
        let Ys = ss;
        if ("hold" === this.phase) {
          this.bC += as;
          const ss = Math.min(this.bC - this.holdMs, this.sinceTurnMs - Ps.l.minFadeTurnMs);
          if (ss < 0 || qs) return qs;
          this.phase = "in", this.sinceTurnMs = ss, Ys = ss
        }
        return "in" === this.phase && (Ms.alpha = bs(Ms.alpha, 0, Ys, this.inMs), Ms.alpha <= 0 && (this.phase = null, this.clearMs = 0)), qs
      }
    }
    var vs = qs(42298),
      Fs = qs(42330),
      zs = qs(2326),
      Xs = qs(39548);

    function ds(ss, Ms) {
      for (let qs = 0; qs < Ms.length; qs++) Ms[qs] = ss[qs]
    }

    function os(ss, Ms) {
      var qs;
      return null !== (qs = ss.fov) && void 0 !== qs ? qs : Ms.getDefaultFov()
    }

    function Bs(ss, Ms, qs, Ps, as) {
      const Ys = 2 / Ps,
        bs = Math.exp(-Ys * as);
      for (let gs = 0; gs < ss.length; gs++) {
        const Ps = ss[gs] - qs[gs],
          vs = (Ms[gs] + Ys * Ps) * as;
        ss[gs] = qs[gs] + (Ps + vs) * bs, Ms[gs] = (Ms[gs] - Ys * vs) * bs
      }
    }
    class Os {
      constructor(ss, Ms, qs, Ps) {
        var Ys, bs, gs, vs, Fs;
        this.settings = ss, this.ZX = Ms, this.targets = qs, this.base = void 0, this.closestDistance = void 0, this.furthestDistance = void 0, this.goal = void 0, this.framedTargets = !1, this.smoothed = [0, 0, 0, 0, 0, 0], this.WJ = [0, 0, 0, 0, 0, 0], this.started = !1, this.angles = {
          heading: 0,
          pitch: 0
        }, this.points = [], this.forward = [0, 0, 0], this.base = {
          heading: (0, as.z)((0, zs.j)(null !== (Ys = ss.viewHeading) && void 0 !== Ys ? Ys : 0)),
          pitch: (0, as.i)((0, zs.j)(null !== (bs = ss.viewElevation) && void 0 !== bs ? bs : 45))
        }, this.closestDistance = null !== (gs = ss.closestDistance) && void 0 !== gs ? gs : Math.min(6, null !== (vs = ss.furthestDistance) && void 0 !== vs ? vs : 1 / 0), this.furthestDistance = null !== (Fs = ss.furthestDistance) && void 0 !== Fs ? Fs : Math.max(64, this.closestDistance);
        const Xs = (0, as.g)(this.base.heading, this.base.pitch, this.forward),
          ds = Ps.position,
          os = this.closestDistance;
        this.goal = [ds[0] + Xs[0] * os, ds[1] + Xs[1] * os, ds[2] + Xs[2] * os, os, this.base.heading, this.base.pitch]
      }
      update(ss, Ms, qs) {
        var Ps, Ys;
        this.placeGoal(null !== (Ps = this.settings.fov) && void 0 !== Ps ? Ps : this.ZX.getBaseFov()), this.goal[4] = (0, as.E)(this.smoothed[4], this.base.heading), this.goal[5] = this.base.pitch;
        const bs = null !== (Ys = this.settings.smoothMs) && void 0 !== Ys ? Ys : 400;
        !this.started || bs < 1 ? (ds(this.goal, this.smoothed), this.WJ.fill(0), this.started = !0) : Bs(this.smoothed, this.WJ, this.goal, bs, ss), this.angles.heading = this.smoothed[4], this.angles.pitch = (0, as.i)(this.smoothed[5]), Ms.apply(this.angles, qs);
        const gs = (0, as.g)(qs.heading, qs.pitch, this.forward);
        for (let as = 0; as < 3; as++) qs.position[as] = this.smoothed[as] - gs[as] * this.smoothed[3];
        qs.fov = os(this.settings, this.ZX)
      }
      continueFrom(ss) {
        ss instanceof Os && (ds(ss.goal, this.goal), ds(ss.smoothed, this.smoothed), ds(ss.WJ, this.WJ), this.framedTargets = ss.framedTargets, this.started = ss.started)
      }
      reset() {
        this.WJ.fill(0), this.started = !1
      }
      placeGoal(ss) {
        var Ms;
        let qs = 0;
        for (const zs of this.settings.targets) {
          const ss = this.targets.currentAimPoint(zs);
          ss && (0, vs.i)(ss, this.pointAt(qs++))
        }
        if (qs > 0) this.framedTargets = !0;
        else if (!this.framedTargets) {
          const ss = this.targets.aimPoint(this.ZX.localPlayerId);
          ss && (0, vs.i)(ss, this.pointAt(qs++))
        }
        const Ps = this.goal;
        if (0 === qs) return void(Ps[3] = this.withinDistances(Ps[3]));
        for (let vs = 0; vs < 3; vs++) {
          let ss = 1 / 0,
            Ms = -1 / 0;
          for (let Ps = 0; Ps < qs; Ps++) ss = Math.min(ss, this.points[Ps][vs]), Ms = Math.max(Ms, this.points[Ps][vs]);
          Ps[vs] = (ss + Ms) / 2
        }
        let as = 0;
        for (let vs = 0; vs < qs; vs++) {
          const ss = this.points[vs];
          as = Math.max(as, Math.hypot(ss[0] - Ps[0], ss[1] - Ps[1], ss[2] - Ps[2]))
        }
        const Ys = Math.tan((0, zs.j)(ss) / 2),
          bs = Math.atan(Ys * (!0 === this.settings.letterbox ? Xs.e : 1)),
          gs = Math.atan(Ys * this.ZX.getAspectRatio()),
          Fs = (as + (null !== (Ms = this.settings.padding) && void 0 !== Ms ? Ms : 2)) / Math.sin(Math.min(bs, gs));
        Ps[3] = this.withinDistances(Fs)
      }
      withinDistances(ss) {
        return Math.min(this.furthestDistance, Math.max(this.closestDistance, ss))
      }
      pointAt(ss) {
        return ss === this.points.length && this.points.push([0, 0, 0]), this.points[ss]
      }
    }
    class is {
      constructor(ss) {
        this.limits = ss, this.yawOffset = 0, this.pitchOffset = 0, this.OJ = 0, this.pointedAt = null
      }
      continueFrom(ss) {
        this.limits && (this.yawOffset = ss.yawOffset, this.pitchOffset = ss.pitchOffset, this.OJ = ss.OJ)
      }
      update(ss, Ms) {
        const qs = this.limits;
        if (!qs) return;
        const Ps = Number.isFinite(Ms.Sy) ? Ms.Sy : 0,
          as = Number.isFinite(Ms.Iy) ? Ms.Iy : 0;
        if (Ms.pointedAt) this.OJ = 0, this.pointedAt = {
          heading: Ms.pointedAt.heading,
          pitch: Ms.pointedAt.pitch
        };
        else if (0 !== Ps || 0 !== as) this.OJ = 0, this.yawOffset += Ps, this.pitchOffset += as;
        else {
          const Ms = Math.max(0, this.OJ + ss - 200) - Math.max(0, this.OJ - 200);
          if (this.OJ += ss, void 0 !== qs.returnMs && Ms > 0) {
            const ss = qs.returnMs > 0 ? Math.exp(-3 * Ms / qs.returnMs) : 0;
            this.yawOffset *= ss, this.pitchOffset *= ss
          }
        }
        this.clampOffsets(qs)
      }
      clampOffsets(ss) {
        if (ss.maxYaw >= 180) this.yawOffset = (0, as.C)(0, this.yawOffset);
        else {
          const Ms = (0, zs.j)(ss.maxYaw);
          this.yawOffset = Math.max(-Ms, Math.min(Ms, this.yawOffset))
        }
        const Ms = (0, zs.j)(ss.maxPitch);
        this.pitchOffset = Math.max(-Ms, Math.min(Ms, this.pitchOffset))
      }
      apply(ss, Ms) {
        this.pointedAt && this.limits && (this.yawOffset = (0, as.C)(ss.heading, this.pointedAt.heading), this.pitchOffset = this.pointedAt.pitch - ss.pitch, this.pointedAt = null, this.clampOffsets(this.limits));
        const qs = (0, as.i)(ss.pitch + this.pitchOffset);
        this.pitchOffset = qs - ss.pitch, Ms.heading = (0, as.z)(ss.heading + this.yawOffset), Ms.pitch = qs
      }
      unapply(ss, Ms) {
        Ms.heading = (0, as.z)(ss.heading - this.yawOffset), Ms.pitch = (0, as.i)(ss.pitch - this.pitchOffset)
      }
    }
    const Ds = 1e-6;

    function ts(ss) {
      return Math.sqrt(ss[0] * ss[0] + ss[1] * ss[1] + ss[2] * ss[2])
    }

    function Gs(ss, Ms, qs, Ps, as) {
      const Ys = as * as,
        bs = Ys * as;
      return (2 * bs - 3 * Ys + 1) * ss + (bs - 2 * Ys + as) * Ms + (-2 * bs + 3 * Ys) * qs + (bs - Ys) * Ps
    }

    function Zs(ss, Ms, qs, Ps, as) {
      const Ys = as * as;
      return (6 * Ys - 6 * as) * ss + (3 * Ys - 4 * as + 1) * Ms + (-6 * Ys + 6 * as) * qs + (3 * Ys - 2 * as) * Ps
    }

    function Us(ss, Ms) {
      const qs = Ms[0] - ss[0],
        Ps = Ms[1] - ss[1],
        as = Ms[2] - ss[2];
      return Math.sqrt(qs * qs + Ps * Ps + as * as)
    }

    function Qs(ss, Ms, qs, Ps, as, Ys) {
      for (let bs = 0; bs < 3; bs++) Ys[bs] = as ? ss[bs] * Ps : qs[bs] - Ms[bs];
      return as && function(ss, Ms) {
        const qs = ts(ss);
        if (qs > Ms) {
          const Ps = Ms / qs;
          ss[0] *= Ps, ss[1] *= Ps, ss[2] *= Ps
        }
      }(Ys, 3 * Us(Ms, qs)), Ys
    }

    function Ws(ss, Ms, qs, Ps) {
      for (let as = 0; as < 3; as++) Ps[as] = 6 * (Ms[as] - ss[as]) - 2 * qs[as];
      if (ts(Ps) < Ds)
        for (let as = 0; as < 3; as++) Ps[as] = Ms[as] - ss[as];
      return Ps
    }

    function Es(ss, Ms) {
      return [2 * Ms[0] - ss[0], 2 * Ms[1] - ss[1], 2 * Ms[2] - ss[2]]
    }

    function cs(ss, Ms, qs, Ps, as, Ys, bs) {
      if (!Ys && !bs) return 0;
      const gs = Ys ? ss : 2 * Ms - qs,
        vs = bs ? qs : 2 * Ms - ss,
        Fs = Ys ? Ps : as,
        zs = bs ? as : Ps,
        Xs = (Ms - gs) / Fs,
        ds = (vs - Ms) / zs;
      if (Xs * ds <= 0) return 0;
      const os = (vs - gs) / (Fs + zs),
        Bs = 3 * Math.min(Math.abs(Xs), Math.abs(ds));
      return Math.max(-Bs, Math.min(Bs, os))
    }

    function Ss(ss, Ms, qs, Ps, as, Ys, bs) {
      const {
        u: gs,
        segmentMs: vs
      } = ss;
      if (!ss.curved) return qs + (Ps - qs) * gs;
      return Gs(qs, cs(Ms, qs, Ps, ss.beforeMs, vs, Ys, !0) * vs, Ps, cs(qs, Ps, as, vs, ss.afterMs, !0, bs) * vs, gs)
    }

    function ps(ss) {
      return Math.abs(ss.pitch) >= as.c
    }
    class Hs {
      constructor(ss, Ms, qs, Ps, as) {
        this.nodes = ss, this.prevNodes = qs, this.nextNodes = Ps, this.tangents = void 0, this.derivative = [0, 0, 0], this.beforeAngles = {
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
        }, this.tangents = ss.map(((ss, qs) => this.nodeTangent(Ms, as, qs)))
      }
      sample(ss, Ms, qs) {
        const {
          index: Ps,
          toIndex: Ys,
          segmentMs: bs,
          curved: gs
        } = ss, vs = this.fromAngles, Fs = this.toAngles, zs = this.nodeAngles(Ps, qs.position, Ms, vs), Xs = this.nodeAngles(Ys, qs.position, Ms, Fs);
        if (bs > 0 && "aim" !== zs && "aim" !== Xs && this.liveTangent(ss, vs)) return qs.heading = (0, as.z)(vs.heading), void(qs.pitch = vs.pitch);
        if ("none" === zs && "none" === Xs) return;
        !gs && bs > 0 && ("tangent" === zs && this.liveTangent(ss, vs), "tangent" === Xs && this.liveTangent(ss, Fs)), "none" === zs ? (0, as.m)(Fs, vs) : "none" === Xs && (0, as.m)(vs, Fs);
        const ds = gs && ss.beforeIndex >= 0 && "none" !== this.nodeAngles(ss.beforeIndex, qs.position, Ms, this.beforeAngles),
          os = gs && ss.afterIndex >= 0 && "none" !== this.nodeAngles(ss.afterIndex, qs.position, Ms, this.afterAngles),
          Bs = (0, as.E)(vs.heading, Fs.heading),
          Os = Ss(ss, ds ? (0, as.E)(vs.heading, this.beforeAngles.heading) : 0, vs.heading, Bs, os ? (0, as.E)(Bs, this.afterAngles.heading) : 0, ds, os);
        qs.heading = (0, as.z)(Os), qs.pitch = (0, as.i)(Ss(ss, this.beforeAngles.pitch, vs.pitch, Fs.pitch, this.afterAngles.pitch, ds, os))
      }
      nodeAngles(ss, Ms, qs, Ps) {
        const as = this.rawNodeAngles(ss, Ms, qs, Ps);
        return "none" !== as && ps(Ps) && !this.borrowHeading(this.prevNodes[ss], Ms, qs, Ps) && this.borrowHeading(this.nextNodes[ss], Ms, qs, Ps), as
      }
      borrowHeading(ss, Ms, qs, Ps) {
        const as = this.borrowedAngles;
        return !(ss < 0 || "none" === this.rawNodeAngles(ss, Ms, qs, as) || ps(as)) && (Ps.heading = as.heading, !0)
      }
      rawNodeAngles(ss, Ms, qs, Ps) {
        const Ys = this.nodes[ss].keyframe;
        if (Ys.lookDirection) return (0, as.o)(Ys.lookDirection, Ps), "aim";
        if (void 0 !== Ys.lookAt) {
          const ss = qs(Ys.lookAt);
          if (ss) return (0, as.x)(Ms, ss, Ps), "aim"
        }
        const bs = this.tangents[ss];
        return bs ? ((0, as.m)(bs, Ps), "tangent") : "none"
      }
      liveTangent(ss, Ms) {
        const qs = this.nodes[ss.index].position,
          Ps = this.nodes[ss.toIndex].position,
          Ys = this.derivative;
        for (let as = 0; as < 3; as++) Ys[as] = Zs(qs[as], ss.fromTangent[as], Ps[as], ss.toTangent[as], ss.u);
        return ts(Ys) > 1e-9 ? ((0, as.o)(Ys, Ms), !0) : !(Us(qs, Ps) < Ds) && ((0, as.o)(Ws(qs, Ps, ss.u < .5 ? ss.toTangent : ss.fromTangent, Ys), Ms), !0)
      }
      nodeTangent(ss, Ms, qs) {
        var Ps;
        const Ys = ss[qs];
        if (ts(Ys) > 1e-9) return (0, as.o)(Ys, {
          heading: 0,
          pitch: 0
        });
        const bs = null !== (Ps = this.restDirectionTo(qs, qs + 1, ss, Ms)) && void 0 !== Ps ? Ps : this.restDirectionTo(qs, qs - 1, ss, Ms);
        return bs ? (0, as.o)(bs, {
          heading: 0,
          pitch: 0
        }) : null
      }
      restDirectionTo(ss, Ms, qs, Ps) {
        const as = this.nodes[ss],
          Ys = this.nodes[Ms];
        if (!Ys || Us(as.position, Ys.position) < Ds) return null;
        const [bs, gs] = Ms > ss ? [as, Ys] : [Ys, as], vs = Qs(qs[Ms], bs.position, gs.position, gs.timeMs - bs.timeMs, Ps, [0, 0, 0]);
        return Ws(bs.position, gs.position, vs, [0, 0, 0])
      }
    }

    function Ks(ss, Ms) {
      const qs = ss.lookDirection || Ms.lookDirection ? function(ss, Ms) {
        if (!ss || !Ms) return ss === Ms;
        const qs = ts(ss),
          Ps = ts(Ms);
        return Math.hypot(ss[0] / qs - Ms[0] / Ps, ss[1] / qs - Ms[1] / Ps, ss[2] / qs - Ms[2] / Ps) < Ds
      }(ss.lookDirection, Ms.lookDirection) : (Ps = ss.lookAt, as = Ms.lookAt, "object" !== typeof Ps || "object" !== typeof as ? Ps === as : Us(Ps, as) < Ds);
      var Ps, as;
      return Us(ss.position, Ms.position) < Ds && ss.fov === Ms.fov && qs
    }
    class ns {
      constructor(ss, Ms, qs) {
        if (this.smooth = Ms, this.nodes = void 0, this.velocities = void 0, this.prevNodes = void 0, this.nextNodes = void 0, this.prevGaps = void 0, this.nextGaps = void 0, this.loopMs = void 0, this.aim = void 0, this.segment = {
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
          }, 0 === ss.length) throw new Error("A camera path needs at least one keyframe");
        for (let Ys = 1; Ys < ss.length; Ys++)
          if (!(ss[Ys].timeMs > ss[Ys - 1].timeMs)) throw new Error("Camera path keyframe times must strictly increase");
        this.nodes = ss.map((ss => {
          var Ms;
          return {
            timeMs: ss.timeMs,
            position: [...ss.position],
            keyframe: ss,
            easing: (0, Ys.m)(null !== (Ms = ss.easing) && void 0 !== Ms ? Ms : "linear")
          }
        }));
        const Ps = this.nodes[0],
          as = this.nodes[this.nodes.length - 1],
          bs = qs && this.nodes.length > 1;
        bs && !Ks(Ps.keyframe, as.keyframe) && this.nodes.push({
          ...Ps,
          timeMs: as.timeMs + (as.timeMs - Ps.timeMs) / (this.nodes.length - 1)
        }), this.loopMs = bs ? this.nodes[this.nodes.length - 1].timeMs - Ps.timeMs : 0, this.prevNodes = this.nodes.map(((ss, Ms) => this.neighbour(Ms, -1))), this.nextNodes = this.nodes.map(((ss, Ms) => this.neighbour(Ms, 1))), this.prevGaps = this.prevNodes.map(((ss, Ms) => ss >= 0 ? this.gapMs(Ms, -1) : 0)), this.nextGaps = this.nextNodes.map(((ss, Ms) => ss >= 0 ? this.gapMs(Ms, 1) : 0)), this.velocities = this.nodes.map(((ss, Ms) => {
          const qs = this.prevNodes[Ms],
            Ps = this.nextNodes[Ms];
          return function(ss, Ms, qs, Ps, as, Ys) {
            if (Ys[0] = 0, Ys[1] = 0, Ys[2] = 0, !ss && !qs) return Ys;
            const bs = null !== ss && void 0 !== ss ? ss : Es(null !== qs && void 0 !== qs ? qs : Ms, Ms),
              gs = null !== qs && void 0 !== qs ? qs : Es(null !== ss && void 0 !== ss ? ss : Ms, Ms),
              vs = ss ? Ps : as,
              Fs = qs ? as : Ps,
              zs = Us(bs, Ms),
              Xs = Us(Ms, gs);
            if (zs < Ds || Xs < Ds) return Ys;
            const ds = Math.sqrt(zs),
              os = Math.sqrt(Xs),
              Bs = (ds + os) / (vs + Fs);
            for (let Os = 0; Os < 3; Os++) {
              const ss = (Ms[Os] - bs[Os]) / ds - (gs[Os] - bs[Os]) / (ds + os) + (gs[Os] - Ms[Os]) / os;
              Ys[Os] = ss * Bs
            }
            return Ys
          }(qs >= 0 ? this.nodes[qs].position : null, ss.position, Ps >= 0 ? this.nodes[Ps].position : null, this.prevGaps[Ms], this.nextGaps[Ms], [0, 0, 0])
        })), this.aim = new Hs(this.nodes, this.velocities, this.prevNodes, this.nextNodes, Ms)
      }
      sample(ss, Ms, qs, Ps) {
        const as = this.findSegment(this.pathTime(ss));
        this.samplePosition(as, Ps.position), this.aim.sample(as, Ms, Ps);
        const {
          beforeIndex: Ys,
          afterIndex: bs
        } = as;
        Ps.fov = Ss(as, Ys >= 0 ? this.fovAt(Ys, qs) : 0, this.fovAt(as.index, qs), this.fovAt(as.toIndex, qs), bs >= 0 ? this.fovAt(bs, qs) : 0, Ys >= 0, bs >= 0)
      }
      pathTime(ss) {
        const Ms = this.nodes[0].timeMs;
        if (this.loopMs <= 0 || ss <= Ms) return ss;
        const qs = ss - Ms;
        return Ms + qs - this.loopMs * Math.floor(qs / this.loopMs)
      }
      findSegment(ss) {
        const Ms = this.nodes,
          qs = this.segment;
        let Ps = qs.index;
        for (ss < Ms[Ps].timeMs && (Ps = 0); Ps < Ms.length - 2 && Ms[Ps + 1].timeMs <= ss;) Ps++;
        const as = Math.min(Ps + 1, Ms.length - 1),
          bs = Ms[as].timeMs - Ms[Ps].timeMs;
        return qs.index = Ps, qs.toIndex = as, qs.segmentMs = bs, qs.u = bs > 0 ? (0, Ys.l)((ss - Ms[Ps].timeMs) / bs, Ms[Ps].easing) : 1, qs.curved = this.smooth && bs > 0, qs.beforeIndex = this.prevNodes[Ps], qs.afterIndex = this.nextNodes[as], qs.beforeMs = this.prevGaps[Ps], qs.afterMs = this.nextGaps[as], qs
      }
      samplePosition(ss, Ms) {
        const {
          fromTangent: qs,
          toTangent: Ps,
          curved: as
        } = ss, Ys = this.nodes[ss.index].position, bs = this.nodes[ss.toIndex].position;
        Qs(this.velocities[ss.index], Ys, bs, ss.segmentMs, as, qs), Qs(this.velocities[ss.toIndex], Ys, bs, ss.segmentMs, as, Ps);
        const gs = ss.u;
        for (let vs = 0; vs < 3; vs++) Ms[vs] = as ? Gs(Ys[vs], qs[vs], bs[vs], Ps[vs], gs) : Ys[vs] + (bs[vs] - Ys[vs]) * gs
      }
      fovAt(ss, Ms) {
        var qs;
        return null !== (qs = this.nodes[ss].keyframe.fov) && void 0 !== qs ? qs : Ms
      }
      neighbour(ss, Ms) {
        const qs = this.nodes.length - 1,
          Ps = ss + Ms;
        return Ps >= 0 && Ps <= qs ? Ps : this.loopMs <= 0 || qs < 2 ? -1 : Ps < 0 ? qs - 1 : 1
      }
      gapMs(ss, Ms) {
        const qs = this.nodes.length - 1;
        if (1 === Ms) {
          const Ms = ss === qs ? 0 : ss;
          return this.nodes[Ms + 1].timeMs - this.nodes[Ms].timeMs
        }
        const Ps = 0 === ss ? qs : ss;
        return this.nodes[Ps].timeMs - this.nodes[Ps - 1].timeMs
      }
    }

    function Is(ss, Ms, qs) {
      return null !== qs && Number.isFinite(qs) ? (ss.set(Ms, qs), qs) : ss.get(Ms)
    }
    class ks {
      constructor(ss) {
        this.ZX = ss, this.lastFeet = new Map, this.lastAimPoints = new Map, this.lastHeadings = new Map, this.lastPitches = new Map, this.lastLookHeadings = new Map, this.readFeet = void 0, this.readAimPoint = void 0, this.readFeet = Ms => ss.getEntityPosition(Ms), this.readAimPoint = Ms => ss.getEntityAimPoint(Ms)
      }
      aimPoint(ss) {
        return "string" !== typeof ss ? (0, vs.o)(ss, 3) ? ss : null : this.resolve(ss, this.readAimPoint, this.lastAimPoints)
      }
      currentAimPoint(ss) {
        const Ms = "string" === typeof ss ? this.ZX.getEntityAimPoint(ss) : ss;
        return Ms && (0, vs.o)(Ms, 3) ? Ms : null
      }
      feetPosition(ss) {
        return this.resolve(ss, this.readFeet, this.lastFeet)
      }
      heading(ss) {
        const Ms = Is(this.lastHeadings, ss, this.ZX.getEntityHeading(ss));
        return void 0 !== Ms ? Ms : ss === this.ZX.localPlayerId ? 0 : this.heading(this.ZX.localPlayerId)
      }
      pitch(ss) {
        var Ms;
        return null !== (Ms = Is(this.lastPitches, ss, this.ZX.getEntityPitch(ss))) && void 0 !== Ms ? Ms : 0
      }
      lookHeading(ss) {
        var Ms;
        return null !== (Ms = Is(this.lastLookHeadings, ss, this.ZX.getEntityLookHeading(ss))) && void 0 !== Ms ? Ms : this.heading(ss)
      }
      resolve(ss, Ms, qs) {
        const Ps = Ms(ss);
        let as = qs.get(ss);
        return Ps && (0, vs.o)(Ps, 3) ? (as || (as = [0, 0, 0], qs.set(ss, as)), as[0] = Ps[0], as[1] = Ps[1], as[2] = Ps[2], as) : as || (ss === this.ZX.localPlayerId ? null : this.resolve(this.ZX.localPlayerId, Ms, qs))
      }
    }
    const xs = 20 * Math.PI / 180,
      Ls = Math.cos(xs);
    class Ts {
      constructor() {
        this.distance = -1, this.nearest = new Float64Array(8).fill(1 / 0), this.nearestDir = new Float64Array(24), this.slice = 0, this.sliceLeftMs = 50
      }
      update(ss, Ms, qs, Ps) {
        this.advance(Ps);
        const as = this.slice;
        ss < Ms && (ss < this.nearest[as] || !this.holdsAlong(as, qs)) && (this.nearest[as] = ss, this.nearestDir.set(qs, 3 * as));
        let Ys = Math.min(ss, Ms);
        for (let vs = 0; vs < 8; vs++) this.nearest[vs] < Ys && this.holdsAlong(vs, qs) && (Ys = this.nearest[vs]);
        const bs = this.distance,
          gs = bs < 0 || Ys <= bs ? Ys : Ys + (bs - Ys) * Math.exp(-Ps / 150);
        return Ms - gs < .001 ? (this.reset(), Ms) : (this.distance = gs, gs)
      }
      reset() {
        this.distance = -1, this.clearHold()
      }
      uL(ss) {
        this.distance = ss.distance, this.nearest.set(ss.nearest), this.nearestDir.set(ss.nearestDir), this.slice = ss.slice, this.sliceLeftMs = ss.sliceLeftMs
      }
      clearHold() {
        this.nearest.fill(1 / 0), this.slice = 0, this.sliceLeftMs = 50
      }
      holdsAlong(ss, Ms) {
        const qs = 3 * ss;
        return Ms[0] * this.nearestDir[qs] + Ms[1] * this.nearestDir[qs + 1] + Ms[2] * this.nearestDir[qs + 2] >= Ls
      }
      advance(ss) {
        if (ss >= 400) this.clearHold();
        else
          for (this.sliceLeftMs -= ss; this.sliceLeftMs <= 0;) this.slice = (this.slice + 1) % 8, this.nearest[this.slice] = 1 / 0, this.sliceLeftMs += 50
      }
    }

    function ls(ss) {
      return {
        heading: ss.heading,
        pitch: ss.pitch
      }
    }

    function As(ss, Ms) {
      Number.isFinite(ss.heading) && Number.isFinite(ss.pitch) || (0, as.m)(Ms, ss)
    }

    function fs(ss, Ms, qs, Ps, Ys) {
      if (Ms) return void(0, as.o)(Ms, Ys);
      const bs = Ps.aimPoint(qs);
      bs && (0, as.x)(ss, bs, Ys)
    }
    class Rs {
      constructor(ss, Ms, qs, Ps) {
        this.settings = ss, this.ZX = Ms, this.targets = qs, this.base = void 0, this.base = ls(Ps)
      }
      update(ss, Ms, qs) {
        var Ps;
        const as = this.settings;
        (0, vs.i)(as.position, qs.position), fs(as.position, as.lookDirection, null !== (Ps = as.lookAt) && void 0 !== Ps ? Ps : this.ZX.localPlayerId, this.targets, this.base), Ms.apply(this.base, qs), qs.fov = os(as, this.ZX)
      }
      continueFrom(ss) {
        ss instanceof Rs && (0, as.m)(ss.base, this.base)
      }
      reset(ss) {
        As(this.base, ss)
      }
    }
    class ys {
      constructor(ss, Ms, qs, Ps) {
        this.settings = ss, this.ZX = Ms, this.targets = qs, this.base = void 0, this.goal = void 0, this.lastFeet = [0, 0, 0], this.foundFeet = !1, this.smoothed = [0, 0, 0], this.WJ = [0, 0, 0], this.started = !1, this.pull = new Ts, this.toCamera = [0, 0, 0], this.aimOrigin = [0, 0, 0], this.eyeHeading = NaN, this.eyePitch = NaN, this.base = ls(Ps), this.goal = [...Ps.position]
      }
      update(ss, Ms, qs) {
        var Ps, Ys;
        const bs = this.settings,
          gs = null !== (Ps = bs.target) && void 0 !== Ps ? Ps : this.ZX.localPlayerId,
          Fs = this.targets.feetPosition(gs),
          zs = "eye" === bs.anchor;
        let Xs = !1;
        var ds;
        Fs && (Xs = this.foundFeet && Us(this.lastFeet, Fs) > 32 + .1 * ss, (0, vs.i)(Fs, this.lastFeet), this.foundFeet = !0, this.placeGoal(null !== (ds = zs ? this.targets.aimPoint(gs) : null) && void 0 !== ds ? ds : Fs, gs));
        const Os = null !== (Ys = bs.smoothMs) && void 0 !== Ys ? Ys : 0;
        !this.started || Os < 1 || Xs ? ((0, vs.i)(this.goal, this.smoothed), this.WJ.fill(0), this.started = !0) : Bs(this.smoothed, this.WJ, this.goal, Os, ss), Xs && this.pull.reset(), (0, vs.i)(this.smoothed, qs.position);
        const is = !0 === bs.avoidTerrain ? this.pullIn(gs, ss, qs) : 1;
        let Ds = this.goal;
        if ("target" === bs.offsetSpace) Ds = qs.position;
        else if (is < 1) {
          Ds = this.aimOrigin;
          for (let ss = 0; ss < 3; ss++) Ds[ss] = qs.position[ss] + (this.goal[ss] - this.smoothed[ss]) * is
        }
        if (zs && !bs.lookDirection && void 0 === bs.lookAt) {
          const Ms = this.targets.lookHeading(gs),
            qs = this.targets.pitch(gs),
            Ps = 1 - Math.exp(-ss / 50),
            Ys = (0, as.z)(this.eyeHeading + (0, as.C)(this.eyeHeading, Ms) * Ps),
            bs = this.eyePitch + (qs - this.eyePitch) * Ps,
            vs = gs !== this.ZX.localPlayerId && Number.isFinite(Ys) && Number.isFinite(bs) && !Xs;
          this.eyeHeading = vs ? Ys : (0, as.z)(Ms), this.eyePitch = vs ? bs : qs, this.base.heading = this.eyeHeading, this.base.pitch = this.eyePitch
        } else {
          var ts;
          this.eyeHeading = NaN, this.eyePitch = NaN, fs(Ds, bs.lookDirection, null !== (ts = bs.lookAt) && void 0 !== ts ? ts : gs, this.targets, this.base)
        }
        Ms.apply(this.base, qs), qs.fov = os(bs, this.ZX)
      }
      continueFrom(ss) {
        ss instanceof ys && (0, Ps.r)(ss.settings.target, this.settings.target) && ((0, as.m)(ss.base, this.base), (0, vs.i)(ss.goal, this.goal), (0, vs.i)(ss.lastFeet, this.lastFeet), this.foundFeet = ss.foundFeet, (0, vs.i)(ss.smoothed, this.smoothed), (0, vs.i)(ss.WJ, this.WJ), this.started = ss.started, this.eyeHeading = ss.eyeHeading, this.eyePitch = ss.eyePitch, !0 === ss.settings.avoidTerrain && this.pull.uL(ss.pull))
      }
      reset(ss) {
        As(this.base, ss), this.WJ.fill(0), this.started = !1, this.pull.reset(), this.eyeHeading = NaN, this.eyePitch = NaN
      }
      pullIn(ss, Ms, qs) {
        const Ps = this.targets.aimPoint(ss),
          as = qs.position,
          Ys = Ps ? Us(Ps, as) : NaN;
        if (!Ps || !(Ys > 0)) return this.pull.reset(), 1;
        const bs = this.toCamera;
        for (let vs = 0; vs < 3; vs++) bs[vs] = (as[vs] - Ps[vs]) / Ys;
        const gs = this.pull.update(function(ss, Ms, qs, Ps) {
          const as = ss.raycastTerrain(Ms, qs, Ps);
          return null !== as && Number.isFinite(as) ? Math.min(Ps, Math.max(0, as - .2)) : Ps
        }(this.ZX, Ps, bs, Ys), Ys, bs, Ms);
        if (gs >= Ys) return 1;
        for (let vs = 0; vs < 3; vs++) as[vs] = Ps[vs] + bs[vs] * gs;
        return gs / Ys
      }
      placeGoal(ss, Ms) {
        const qs = this.settings.offset;
        let Ps = qs[0],
          as = qs[2];
        if ("target" === this.settings.offsetSpace) {
          const ss = this.targets.heading(Ms),
            Ys = Math.cos(ss),
            bs = Math.sin(ss);
          Ps = qs[0] * Ys + qs[2] * bs, as = -qs[0] * bs + qs[2] * Ys
        }
        this.goal[0] = ss[0] + Ps, this.goal[1] = ss[1] + qs[1], this.goal[2] = ss[2] + as
      }
    }
    class Cs {
      constructor(ss, Ms, qs, Ps) {
        var as, Ys;
        this.settings = ss, this.ZX = Ms, this.sampler = void 0, this.base = void 0, this.resolveTarget = void 0, this.elapsedMs = 0, this.sampler = ss.keyframes.length > 0 ? new ns(ss.keyframes, null === (as = ss.smooth) || void 0 === as || as, null !== (Ys = ss.loop) && void 0 !== Ys && Ys) : null, this.base = (0, vs.f)(Ps, (0, vs.j)()), this.resolveTarget = ss => qs.aimPoint(ss)
      }
      update(ss, Ms, qs) {
        this.elapsedMs += ss;
        const Ps = os(this.settings, this.ZX);
        this.sampler ? this.sampler.sample(this.elapsedMs, this.resolveTarget, Ps, this.base) : this.base.fov = Ps, (0, vs.i)(this.base.position, qs.position), qs.fov = this.base.fov, Ms.apply(this.base, qs)
      }
      continueFrom(ss) {
        ss instanceof Cs && (0, Ps.r)(ss.settings.keyframes, this.settings.keyframes) && (this.elapsedMs = ss.elapsedMs, (0, vs.f)(ss.base, this.base))
      }
      reset(ss) {
        As(this.base, ss), Number.isFinite(this.elapsedMs) || (this.elapsedMs = 0)
      }
    }

    function es(ss, Ms) {
      return (0, Ps.v)(ss, Ms)
    }
    class hs {
      constructor(ss, Ms, qs) {
        var Ps;
        this.settings = ss, this.ZX = Ms, this.pose = void 0, this.lastGoodPose = void 0, this.look = void 0, this.targets = void 0, this.mode = void 0, this.warnedNonFinite = !1;
        const as = null !== qs && qs.settings.mode === ss.mode,
          Ys = as ? qs.pose : Ms.getDefaultPose();
        this.pose = (0, vs.f)(Ys, (0, vs.j)()), this.lastGoodPose = (0, vs.f)(as ? qs.lastGoodPose : Ys, (0, vs.j)()), this.look = new is(ss.playerLook), this.targets = null !== (Ps = null === qs || void 0 === qs ? void 0 : qs.targets) && void 0 !== Ps ? Ps : new ks(Ms);
        const bs = (0, vs.f)(Ys, (0, vs.j)());
        as && qs.look.unapply(bs, bs), this.mode = function(ss, Ms, qs, Ps) {
          switch (ss.mode) {
            case "fixed":
              return new Rs(ss, Ms, qs, Ps);
            case "follow":
              return new ys(ss, Ms, qs, Ps);
            case "path":
              return new Cs(ss, Ms, qs, Ps);
            case "frame":
              return new Os(ss, Ms, qs, Ps)
          }
        }(ss, Ms, this.targets, bs), as && (this.look.continueFrom(qs.look), this.mode.continueFrom(qs.mode))
      }
      update(ss, Ms) {
        return this.look.update(ss, Ms), this.mode.update(ss, this.look, this.pose), (0, vs.k)(this.pose) ? (0, vs.f)(this.pose, this.lastGoodPose) : (this.warnedNonFinite || (console.warn("Scripted camera produced a non-finite pose; holding the last good one"), this.warnedNonFinite = !0), (0, vs.f)(this.lastGoodPose, this.pose), this.mode.reset((0, vs.k)(this.lastGoodPose) ? this.lastGoodPose : this.ZX.getDefaultPose())), this.pose
      }
    }

    function Ns(ss) {
      return [0, 0, ss[2], ss[3]]
    }
    class us {
      constructor(ss) {
        this.ZX = ss, this.settings = {
          mode: "default"
        }, this.pending = null, this.fade = new gs, this.shot = null, this.blend = null, this.mixed = (0, vs.j)(), this.output = (0, vs.j)(), this.hasOutput = !1, this.loadingPositions = [], this.loadingSlots = Array.from({
          length: 3
        }, (() => [0, 0, 0]))
      }
      setSettings(ss) {
        const Ms = (0, Fs.c)(ss);
        if ((0, Ps.r)(Ms, this.pending ? this.pending.settings : this.settings)) return;
        const qs = es(this.settings, Ms);
        if (void 0 !== Ms.transition && !qs) return this.pending = {
          settings: Ms,
          shot: "default" === Ms.mode ? null : new hs(Ms, this.ZX, null)
        }, void this.fade.fadeOut(Ms.transition);
        const as = null !== this.pending;
        this.pending = null, !as && qs || this.fade.fadeIn(Ps.l.minTransitionFadeMs), this.show(Ms, !1)
      }
      show(ss, Ms) {
        var qs, as;
        if ((0, Ps.r)(ss, this.settings)) return;
        const bs = !Ms && es(this.settings, ss);
        this.settings = ss;
        const gs = null !== this.blend && this.blend.elapsedMs > 0,
          Fs = (0, vs.f)(this.hasOutput ? this.output : this.ZX.getDefaultPose(), (0, vs.j)());
        if (this.shot = "default" === ss.mode ? null : new hs(ss, this.ZX, Ms ? null : this.shot), bs) return;
        const zs = Ms || !this.shot && !this.hasOutput ? 0 : null !== (qs = ss.blendInMs) && void 0 !== qs ? qs : 0;
        if (zs <= 0) return void(this.blend = null);
        const Xs = (0, Ys.m)(null !== (as = ss.blendEasing) && void 0 !== as ? as : "easeInOut");
        this.blend = {
          from: Fs,
          fromScripted: this.hasOutput,
          headingDelta: NaN,
          elapsedMs: 0,
          durationMs: zs,
          easing: gs ? Ns(Xs) : Xs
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
      update(ss, Ms) {
        const qs = Number.isFinite(ss) && ss > 0 ? ss : 0;
        if (this.fade.advance(qs) && null !== this.pending) {
          const {
            settings: ss
          } = this.pending;
          this.pending = null, this.show(ss, !0)
        }
        this.loadingPositions.length = 0;
        const Ps = this.pending;
        if (null !== Ps && void 0 !== Ps && Ps.shot) {
          const ss = "path" === Ps.settings.mode ? 0 : qs;
          this.noteLoadingPosition(Ps.shot.update(ss, vs.b).position)
        }
        if (!this.isActive()) return this.hasOutput = !1, null;
        const bs = this.shot ? this.shot.update(qs, Ms) : this.ZX.getDefaultPose();
        this.shot && this.noteLoadingPosition(bs.position);
        const gs = this.blend;
        if (!gs) return this.writeOutput(bs);
        gs.elapsedMs += qs;
        const Fs = Math.min(1, gs.elapsedMs / gs.durationMs);
        if (gs.headingDelta = Number.isFinite(gs.headingDelta) ? (0, as.E)(gs.headingDelta, bs.heading - gs.from.heading) : (0, as.C)(gs.from.heading, bs.heading), (0, vs.s)(gs.from, bs, gs.headingDelta, (0, Ys.l)(Fs, gs.easing), this.mixed), Fs >= 1) {
          if (this.blend = null, !this.shot) return this.hasOutput = !1, null
        } else gs.fromScripted && this.noteLoadingPosition(gs.from.position);
        return this.writeOutput(this.mixed)
      }
      noteLoadingPosition(ss) {
        if (ss.every(Number.isFinite)) {
          const Ms = this.loadingPositions;
          Ms.push((0, vs.i)(ss, this.loadingSlots[Ms.length]))
        }
      }
      writeOutput(ss) {
        const Ms = this.output;
        (0, vs.k)(ss) ? (0, vs.f)(ss, Ms) : this.hasOutput || (0, vs.f)(this.ZX.getDefaultPose(), Ms), Ms.pitch = (0, as.i)(Ms.pitch);
        const qs = this.ZX.getDefaultFov(),
          Ys = Number.isFinite(qs) && qs > 0 && qs < 180,
          bs = Ys ? Math.min(Ps.l.minFov, qs) : Ps.l.minFov,
          gs = Ys ? Math.max(Ps.l.maxFov, qs) : Ps.l.maxFov;
        return Ms.fov = Number.isFinite(Ms.fov) ? Math.min(gs, Math.max(bs, Ms.fov)) : gs, this.hasOutput = !0, Ms
      }
    }
  },
  42298: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => as,
      f: () => gs,
      i: () => bs,
      j: () => Ys,
      k: () => Fs,
      o: () => vs,
      s: () => zs
    });
    var Ps = qs(39661);
    const as = {
      Sy: 0,
      Iy: 0
    };

    function Ys() {
      return {
        position: [0, 0, 0],
        heading: 0,
        pitch: 0,
        fov: 0
      }
    }

    function bs(ss, Ms) {
      return Ms[0] = ss[0], Ms[1] = ss[1], Ms[2] = ss[2], Ms
    }

    function gs(ss, Ms) {
      return bs(ss.position, Ms.position), Ms.heading = ss.heading, Ms.pitch = ss.pitch, Ms.fov = ss.fov, Ms
    }

    function vs(ss, Ms) {
      return Array.isArray(ss) && ss.length === Ms && ss.every(Number.isFinite)
    }

    function Fs(ss) {
      return vs(ss.position, 3) && Number.isFinite(ss.heading) && Number.isFinite(ss.pitch) && Number.isFinite(ss.fov)
    }

    function zs(ss, Ms, qs, as, Ys) {
      for (let Ps = 0; Ps < 3; Ps++) Ys.position[Ps] = ss.position[Ps] + (Ms.position[Ps] - ss.position[Ps]) * as;
      return Ys.heading = (0, Ps.z)(ss.heading + qs * as), Ys.pitch = ss.pitch + (Ms.pitch - ss.pitch) * as, Ys.fov = ss.fov + (Ms.fov - ss.fov) * as, Ys
    }
  },
  42330: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => Es,
      f: () => os
    });
    var Ps = qs(42321),
      as = qs(42298);
    const Ys = Ps.h,
      bs = Ps.n,
      gs = Ps.i;

    function vs(ss, Ms, qs, Ps) {
      return Number.isFinite(ss) ? Math.min(qs, Math.max(Ms, ss)) : Ps
    }

    function Fs(ss, Ms, qs) {
      return void 0 !== ss && Number.isFinite(ss) ? Math.min(qs, Math.max(Ms, ss)) : void 0
    }

    function zs(ss) {
      const Ms = Ps.l.maxCoordinate;
      return [Math.min(Ms, Math.max(-Ms, ss[0])), Math.min(Ms, Math.max(-Ms, ss[1])), Math.min(Ms, Math.max(-Ms, ss[2]))]
    }

    function Xs(ss) {
      return "string" === typeof ss ? ss : (0, as.o)(ss, 3) ? zs(ss) : void 0
    }
    const ds = new RegExp(Ps.p);

    function os(ss) {
      return "string" === typeof ss && ds.test(ss)
    }

    function Bs(ss) {
      const Ms = [];
      if (!Array.isArray(ss)) return Ms;
      for (const qs of ss.slice(0, Ps.l.maxFrameTargets)) {
        const ss = Xs(qs);
        void 0 === ss || "string" === typeof ss && !os(ss) || Ms.push(ss)
      }
      return Ms
    }

    function Os(ss) {
      if (!(0, as.o)(ss, 3)) return;
      const Ms = Math.max(Math.abs(ss[0]), Math.abs(ss[1]), Math.abs(ss[2])),
        qs = Math.hypot(ss[0] / Ms, ss[1] / Ms, ss[2] / Ms);
      return 0 === Ms || Ms * qs < Ps.l.minDirectionLength ? void 0 : [ss[0] / Ms / qs, ss[1] / Ms / qs, ss[2] / Ms / qs]
    }

    function is(ss) {
      if (void 0 !== ss) return "string" === typeof ss ? Ys.includes(ss) ? ss : void 0 : (0, as.o)(ss, 4) ? [vs(ss[0], 0, 1, 0), vs(ss[1], Ps.l.minEasingY, Ps.l.maxEasingY, 0), vs(ss[2], 0, 1, 1), vs(ss[3], Ps.l.minEasingY, Ps.l.maxEasingY, 1)] : "linear"
    }

    function Ds(ss) {
      if (ss) return {
        maxYaw: vs(ss.maxYaw, 0, Ps.l.maxPlayerLook, 0),
        maxPitch: vs(ss.maxPitch, 0, Ps.l.maxPlayerLook, 0),
        returnMs: Fs(ss.returnMs, 0, Ps.l.maxReturnMs)
      }
    }
    const ts = new RegExp(Ps.e);

    function Gs(ss) {
      var Ms;
      if ("object" !== typeof ss || null === ss) return;
      const qs = Ps.l.maxTransitionMs,
        as = Ps.l.minTransitionFadeMs;
      return {
        colour: "string" === typeof ss.colour && ts.test(ss.colour) ? ss.colour : Ps.g,
        outMs: vs(ss.outMs, as, qs, as),
        holdMs: vs(null !== (Ms = ss.holdMs) && void 0 !== Ms ? Ms : 0, 0, qs, 0),
        inMs: vs(ss.inMs, as, qs, as)
      }
    }

    function Zs(ss) {
      return !0 === ss || void 0
    }

    function Us(ss) {
      if ("object" !== typeof ss || null === ss) return !1;
      const Ms = ss.lookAt;
      return Number.isFinite(ss.timeMs) && (0, as.o)(ss.position, 3) && (void 0 === Ms || "string" === typeof Ms || (0, as.o)(Ms, 3))
    }

    function Qs(ss) {
      return {
        ...ss,
        timeMs: vs(ss.timeMs, 0, Ps.l.maxPathMs, 0),
        position: zs(ss.position),
        lookAt: Xs(ss.lookAt),
        lookDirection: Os(ss.lookDirection),
        fov: Fs(ss.fov, Ps.l.minFov, Ps.l.maxFov),
        easing: is(ss.easing)
      }
    }

    function Ws(ss) {
      const Ms = [];
      if (!Array.isArray(ss)) return Ms;
      for (const qs of ss.slice(0, Ps.l.maxKeyframes)) {
        if (!Us(qs)) continue;
        const ss = Qs(qs);
        (0 === Ms.length || ss.timeMs > Ms[Ms.length - 1].timeMs) && Ms.push(ss)
      }
      return Ms
    }

    function Es(ss) {
      if ("object" !== typeof ss || null === ss) return {
        mode: "default"
      };
      const Ms = {
          blendInMs: Fs(ss.blendInMs, 0, Ps.l.maxBlendInMs),
          blendEasing: is(ss.blendEasing),
          transition: Gs(ss.transition),
          letterbox: Zs(ss.letterbox),
          hideHud: Zs(ss.hideHud)
        },
        qs = {
          mode: "default",
          ...Ms
        };
      if ("default" === ss.mode || "fixed" === ss.mode && !(0, as.o)(ss.position, 3)) return qs;
      const Ys = {
        ...Ms,
        fov: Fs(ss.fov, Ps.l.minFov, Ps.l.maxFov),
        playerFacing: (ds = ss.playerFacing, bs.includes(ds) ? ds : void 0),
        playerLook: Ds(ss.playerLook)
      };
      var ds, os, ts;
      switch (ss.mode) {
        case "fixed":
          return {
            ...ss, ...Ys, position: zs(ss.position), lookAt: Xs(ss.lookAt), lookDirection: Os(ss.lookDirection)
          };
        case "follow":
          return {
            ...ss, ...Ys, target: "string" === typeof ss.target ? ss.target : void 0, anchor: (ts = ss.anchor, gs.includes(ts) ? ts : void 0), lookAt: Xs(ss.lookAt), offset: (os = ss.offset, Array.isArray(os) ? [vs(os[0], -Ps.l.maxOffset, Ps.l.maxOffset, 0), vs(os[1], -Ps.l.maxOffset, Ps.l.maxOffset, 0), vs(os[2], -Ps.l.maxOffset, Ps.l.maxOffset, 0)] : [0, 0, 0]), lookDirection: Os(ss.lookDirection), smoothMs: Fs(ss.smoothMs, 0, Ps.l.maxSmoothMs)
          };
        case "path":
          return {
            ...ss, ...Ys, keyframes: Ws(ss.keyframes)
          };
        case "frame":
          return {
            ...ss, ...Ys, targets: Bs(ss.targets), viewHeading: Fs(ss.viewHeading, -Ps.l.maxFrameHeading, Ps.l.maxFrameHeading), viewElevation: Fs(ss.viewElevation, 0, Ps.l.maxFrameElevation), padding: Fs(ss.padding, 0, Ps.l.maxFrameDistance), closestDistance: Fs(ss.closestDistance, 0, Ps.l.maxFrameDistance), furthestDistance: Fs(ss.furthestDistance, 0, Ps.l.maxFrameDistance), smoothMs: Fs(ss.smoothMs, 0, Ps.l.maxSmoothMs)
          };
        default:
          return qs
      }
    }
  },
  42352: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => Ps
    });
    const Ps = {
      message: [{
        translationKey: "general:bunnyHoppingDisabled"
      }],
      timeoutLength: 2e3,
      type: "Error"
    }
  },
  42234: (ss, Ms, qs) => {
    function Ps(ss, Ms) {
      return Ms.set(ss), Ms
    }
    qs.d(Ms, {
      c: () => Ps
    })
  },
  42232: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => bs
    });
    var Ps = qs(3877),
      as = qs.n(Ps);
    const Ys = [1, 1, 1];

    function bs(ss) {
      if (!ss) return [...Ys];
      try {
        const [Ms, qs, Ps] = as()(ss).rgb().array();
        return [Ms / 255, qs / 255, Ps / 255]
      } catch (Ms) {
        return console.warn(`Invalid groundArrowPath colour "${ss}":`, Ms), [...Ys]
      }
    }
  },
  42348: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => gs,
      f: () => Fs,
      j: () => vs
    });
    var Ps = qs(982),
      as = qs(4592);
    const Ys = /\/textures\/skyBoxes\/(space_blue|space_lightblue|space_red_2|space_white)\/(_[np][xyz]\.jpg)$/,
      bs = 512;

    function gs(ss) {
      var Ms;
      const qs = Math.min(screen.width, screen.height) * (null !== (Ms = (0, Ps.d)()) && void 0 !== Ms ? Ms : (0, as.o)());
      return Math.max(window.innerHeight * (0, as.o)(), qs) / (0, as.q)(ss)
    }

    function vs(ss, Ms, qs) {
      return Ms / (2 * Math.tan(qs / 2)) > bs ? ss : Fs(ss)
    }

    function Fs(ss) {
      return ss.map((ss => ss.replace(Ys, "/textures/skyBoxes/$1/1024/$2")))
    }
  },
  42061: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => Fs,
      g: () => zs,
      k: () => Xs
    });
    const Ps = "waterEnter",
      as = "waterDive",
      Ys = "waterSwim",
      bs = "waterUnder",
      gs = "waterMove",
      vs = "waterBubble",
      Fs = [bs, gs],
      zs = [Ps, as, Ys, vs, ...Fs];
    class Xs {
      constructor(ss) {
        this.host = ss, this.primed = !1, this.bodyIn = !1, this.eyeIn = !1, this.outSinceMs = -1 / 0, this.outY = 0, this.outPeak = -1 / 0, this.outLanded = !1, this.floorMs = -1 / 0, this.floorY = 0, this.lastSplashMs = -1 / 0, this.swum = 0, this.eyeOutSinceMs = -1 / 0, this.eyeInSinceMs = 1 / 0, this.looping = !1, this.loopQuietSinceMs = 1 / 0, this.speed = 0, this.speedMs = -1 / 0, this.moveLevel = 0, this.moveMs = -1 / 0, this.nextBubbleMs = 1 / 0, this.prevHspeed = 0
      }
      iX(ss) {
        const Ms = ss.eligible && ss.bodyInWater,
          qs = ss.eligible && ss.eyeInWater;
        this.primed || (this.primed = !0, this.bodyIn = Ms, this.outSinceMs = Ms ? 1 / 0 : -1 / 0, this.left(ss.y, !1)), Ms !== this.bodyIn ? (this.bodyIn = Ms, Ms ? this.enter(ss) : (this.outSinceMs = ss.nowMs, this.left(ss.y, ss.onGround || ss.nowMs - this.floorMs <= 500 && ss.y - this.floorY <= 1.5))) : Ms || (ss.jumped && this.left(ss.y, !1), ss.y > this.outPeak && (this.outPeak = ss.y), this.outLanded ||= ss.onGround), Ms && ss.onGround && (this.floorMs = ss.nowMs, this.floorY = ss.y), Ms && !ss.onGround && ss.hspeed >= 1 && ss.Qz > 0 && (this.swum += ss.Qz, this.swum >= 3 && (this.swum = 0, this.host.play(Ys, .1, .9 + .2 * this.host.random()))), this.swimSpeed(ss, Ms), this.eye(qs, Ms, ss.nowMs), this.prevHspeed = Number.isFinite(ss.hspeed) ? ss.hspeed : 0
      }
      reset() {
        if (this.looping) {
          for (const ss of Fs) this.host.stopLoop(ss);
          this.looping = !1
        }
        this.eyeIn = !1, this.host.muffle(!1), this.primed = !1, this.bodyIn = !1, this.swum = 0, this.loopQuietSinceMs = 1 / 0, this.eyeOutSinceMs = -1 / 0, this.eyeInSinceMs = 1 / 0, this.outPeak = -1 / 0, this.outLanded = !1, this.floorMs = -1 / 0, this.speed = 0, this.speedMs = -1 / 0, this.moveLevel = 0, this.moveMs = -1 / 0, this.nextBubbleMs = 1 / 0, this.prevHspeed = 0
      }
      left(ss, Ms) {
        this.outY = ss, this.outPeak = ss, this.outLanded = Ms
      }
      enter(ss) {
        const Ms = ss.nowMs - this.outSinceMs;
        this.outSinceMs = 1 / 0;
        const qs = Ms >= 1e3,
          Ys = this.outLanded || this.outPeak - this.outY >= 1;
        (qs || Ys) && (this.swum = 0);
        const bs = ss.nowMs - this.lastSplashMs;
        if (ss.jumped || !qs && !Ys || !(bs >= 500)) return;
        const gs = -Math.min(ss.yR, ss.prevVy),
          vs = qs ? Math.max(gs, Math.min(.5 * Math.max(ss.hspeed, this.prevHspeed), 14)) : gs;
        if (!(vs >= 2)) return;
        this.lastSplashMs = ss.nowMs;
        const Fs = bs >= 1e3 ? 1 : .5,
          zs = this.host.random();
        vs >= 15 ? this.host.play(as, Fs * (.35 + .25 * Math.min(1, (vs - 15) / 9)), .92 + .08 * zs) : this.host.play(Ps, Fs * (.1 + (vs - 2) / 13 * .3), .95 + .15 * zs)
      }
      swimSpeed(ss, Ms) {
        if (!Ms && !this.eyeIn) return this.speed = 0, void(this.speedMs = ss.nowMs);
        const qs = Math.max(ss.hspeed, .5 * Math.abs(ss.yR)),
          Ps = Math.max(0, Math.min(1, (ss.nowMs - this.speedMs) / 250));
        this.speed += ((Number.isFinite(qs) ? qs : 0) - this.speed) * (Number.isNaN(Ps) ? 1 : Ps), this.speedMs = ss.nowMs
      }
      swimLayer(ss) {
        const Ms = Math.max(0, Math.min(1, (this.speed - 1) / 4.5)),
          qs = .16 * Ms * Math.sqrt(Ms),
          Ps = Math.abs(qs - this.moveLevel);
        !(Ps >= .02 || Ps > 0 && (qs <= 0 || qs >= .16)) || ss - this.moveMs < 300 || (this.moveLevel = qs, this.moveMs = ss, this.host.fadeLoop(gs, qs, 300))
      }
      eye(ss, Ms, qs) {
        if (ss) {
          if (this.eyeOutSinceMs = -1 / 0, !this.eyeIn) {
            if (this.eyeInSinceMs === 1 / 0 && (this.eyeInSinceMs = qs), !(qs - this.eyeInSinceMs >= 200)) return;
            if (this.eyeIn = !0, this.host.muffle(!0), !this.looping) {
              for (const ss of Fs) this.host.startLoop(ss);
              this.looping = !0
            }
            this.host.fadeLoop(bs, .06, 300), this.loopQuietSinceMs = 1 / 0, this.moveMs = -1 / 0, this.nextBubbleMs = qs + 1500 * (1 + this.host.random())
          }
          if (this.swimLayer(qs), qs >= this.nextBubbleMs) {
            this.nextBubbleMs = qs + 3e3 * (1 + 2 * this.host.random());
            const ss = .08 * (.5 + .5 * this.host.random());
            this.host.play(vs, ss, .75 + .6 * this.host.random())
          }
        } else {
          if (this.eyeInSinceMs = 1 / 0, this.eyeIn) return this.eyeOutSinceMs === -1 / 0 && (this.eyeOutSinceMs = qs), qs - this.eyeOutSinceMs >= (Ms ? 1e3 : 150) ? (this.eyeIn = !1, this.host.muffle(!1), this.host.fadeLoop(bs, 0, 250), this.moveLevel > 0 && (this.host.fadeLoop(gs, 0, 250), this.moveLevel = 0), void(this.loopQuietSinceMs = qs)) : void this.swimLayer(qs);
          if (this.looping && qs - this.loopQuietSinceMs >= 3e3) {
            for (const ss of Fs) this.host.stopLoop(ss);
            this.looping = !1, this.loopQuietSinceMs = 1 / 0
          }
        }
      }
    }
  },
  42222: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => as
    });
    var Ps = qs(902);

    function as(ss, Ms, qs, as, Ys, bs, gs, vs, Fs, zs, Xs) {
      const ds = Ps.f.bX,
        os = Ys - qs;
      let Bs = os * (bs - as);
      zs.fill(0, 0, Bs);
      for (let Ps = Math.floor((vs - 1) / ds);
        (Ps + 1) * ds > gs; Ps--) {
        const Os = Ps * ds;
        for (let is = Math.floor(qs / ds); is * ds < Ys; is++) {
          const Ds = is * ds,
            ts = Math.max(qs - Ds, 0),
            Gs = Math.min(Ys - Ds, ds);
          for (let Ys = Math.floor(as / ds); Ys * ds < bs; Ys++) {
            const Zs = ss(is, Ps, Ys);
            if (!Zs) continue;
            const Us = Ys * ds,
              Qs = Math.max(as - Us, 0),
              Ws = Math.min(bs - Us, ds),
              Es = Zs.PB,
              cs = Zs.Vd,
              Ss = cs.data;
            for (let ss = Math.min(vs - 1 - Os, ds - 1); ss >= Math.max(gs - Os, 0); ss--) {
              const Ps = Es[ss],
                Ys = Ps === Ms;
              if (Ys || 0 !== Fs[Ps]) {
                for (let Ms = ts; Ms < Gs; Ms++)
                  for (let bs = Qs; bs < Ws; bs++) {
                    const gs = (Us + bs - as) * os + Ds + Ms - qs;
                    if (0 !== zs[gs]) continue;
                    const vs = Ys ? Ss[cs.index(Ms, ss, bs)] : Ps;
                    0 !== Fs[vs] && (zs[gs] = vs, Xs[gs] = Os + ss, Bs--)
                  }
                if (0 === Bs) return
              }
            }
          }
        }
      }
    }
  },
  36179: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => Ys,
      g: () => gs,
      j: () => bs,
      k: () => as,
      o: () => Ps
    });
    const Ps = {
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
      as = "/textures/dayNight/sun.png",
      Ys = "/textures/dayNight/moon.png",
      bs = "/textures/dayNight/stars",
      gs = ["_px.png", "_py.png", "_pz.png", "_nx.png", "_ny.png", "_nz.png"]
  },
  41539: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => vs,
      c: () => Ys,
      f: () => gs,
      g: () => bs,
      k: () => Fs
    });
    const Ps = 64,
      as = 8e3,
      Ys = 20,
      bs = 10,
      gs = 5e3,
      vs = gs + 3e3;

    function Fs(ss, Ms) {
      const qs = JSON.stringify(Ms);
      return 0 === ss.length || ss.length > Ps || qs.length > as ? (console.error(`Not sending game message ${JSON.stringify(ss.slice(0,Ps))}: its type must be 1-${Ps} characters and its data's JSON at most ${as} (${qs.length})`), null) : {
        Xv: ss,
        dv: qs
      }
    }
  },
  42365: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => Ys,
      d: () => gs
    });
    var Ps = qs(450),
      as = qs(5807);
    const Ys = new Set(as.j),
      bs = new Map;

    function gs(ss, Ms) {
      let qs = bs.get(Ms);
      void 0 === qs && (qs = new Map, bs.set(Ms, qs));
      let as = qs.get(ss);
      return void 0 === as && (as = `${ss}${(0,Ps.x)(Ms)}`, qs.set(ss, as)), as
    }
  },
  42321: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => Xs,
      g: () => ds,
      h: () => Ps,
      i: () => as,
      l: () => Fs,
      n: () => Ys,
      p: () => zs,
      r: () => vs,
      v: () => gs
    });
    const Ps = ["linear", "easeIn", "easeOut", "easeInOut"],
      as = ["feet", "eye"],
      Ys = ["movement", "camera", "cursor"],
      bs = ["targets", "playerFacing", "blendInMs", "blendEasing", "transition", "letterbox", "hideHud"];

    function gs(ss, Ms) {
      return vs(ss, Ms, bs)
    }

    function vs(ss, Ms) {
      let qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      if (ss === Ms || Number.isNaN(ss) && Number.isNaN(Ms)) return !0;
      if ("object" !== typeof ss || "object" !== typeof Ms || null === ss || null === Ms || Array.isArray(ss) !== Array.isArray(Ms)) return !1;
      const Ps = ss,
        as = Ms;
      for (const Ys of new Set([...Object.keys(Ps), ...Object.keys(as)]))
        if (!qs.includes(Ys) && !vs(Ps[Ys], as[Ys])) return !1;
      return !0
    }
    const Fs = {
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
      zs = "^-[1-9][0-9]*$",
      Xs = "^#[0-9a-fA-F]{6}$",
      ds = "#000000"
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);