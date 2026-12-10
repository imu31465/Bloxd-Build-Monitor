export const id = 118;
export const ids = [118];
export const modules = {
  43172: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => Es,
      f: () => ns
    });
    var us = Gs(42455);
    const ns = {
        now: () => performance.now(),
        after: (ss, ws) => {
          const Gs = setTimeout(ws, ss);
          return () => {
            clearTimeout(Gs)
          }
        }
      },
      cs = us.c / us.f * 1e3 + 200;
    class Es {
      constructor(ss, ws, Gs) {
        this.send = ss, this.isSuspended = ws, this.clock = Gs, this.sentAt = [], this.held = [], this.cancelFlush = null
      }
      push(ss, ws) {
        const Gs = (0, us.h)(ss, ws);
        null !== Gs && (0 !== this.held.length || this.isSuspended() || !this.canSend() ? this.held.length >= 100 ? console.warn(`Dropping game message ${JSON.stringify(ss)}: 100 are already waiting to be sent`) : (this.held.push({
          message: Gs,
          heldAt: this.clock.now()
        }), this.scheduleFlush()) : this.sendNow(Gs))
      }
      clear() {
        this.held.length = 0, null !== this.cancelFlush && (this.cancelFlush(), this.cancelFlush = null)
      }
      canSend() {
        return this.sentAt.length < us.c || this.clock.now() - this.sentAt[0] >= cs
      }
      sendNow(ss) {
        this.sentAt.push(this.clock.now()), this.sentAt.length > us.c && this.sentAt.shift(), this.send(ss)
      }
      dropIfExpired() {
        if (0 === this.held.length || this.clock.now() - this.held[0].heldAt <= us.d) return;
        const ss = this.held.map((ss => {
          let {
            message: ws
          } = ss;
          return ws.Kj
        }));
        this.held.length = 0, console.warn(`Dropping ${ss.length} game messages, the oldest held over ${us.d} ms: ${JSON.stringify(ss)}`)
      }
      scheduleFlush() {
        if (null !== this.cancelFlush) return;
        const ss = this.isSuspended() ? 250 : this.sentAt[0] + cs - this.clock.now();
        this.cancelFlush = this.clock.after(ss, (() => {
          for (this.cancelFlush = null, this.dropIfExpired(); this.held.length > 0 && !this.isSuspended() && this.canSend();) {
            const ss = this.held[0];
            this.held.shift(), this.sendNow(ss.message)
          }
          this.held.length > 0 && this.scheduleFlush()
        }))
      }
    }
  },
  42704: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => cs,
      f: () => ns
    });
    const us = new Map;

    function ns(ss, ws) {
      us.set(ss, ws)
    }

    function cs(ss) {
      return ss ? us.get(ss) : void 0
    }
  },
  43886: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => ns
    });
    var us = Gs(42188);

    function ns(ss, ws, Gs) {
      var ns, cs, Es, Ks, bs, os, Zs;
      const Us = (0, us.e)(ss, ws, Gs[0], Gs[1], Gs[2]),
        Ps = Us ? null !== (ns = Us.textCell) && void 0 !== ns ? ns : Us.rect.anchor : Gs,
        xs = ws(Ps[0], Ps[1], Ps[2]);
      return {
        pos: [Gs[0], Gs[1], Gs[2]],
        noticeboardSpan: Us && {
          width: Us.rect.width,
          height: Us.rect.height
        },
        text: null !== (cs = null === xs || void 0 === xs || null === (Es = xs.persisted) || void 0 === Es || null === (Ks = Es.shared) || void 0 === Ks ? void 0 : Ks.text) && void 0 !== cs ? cs : "",
        textSize: null !== (bs = null === xs || void 0 === xs || null === (os = xs.persisted) || void 0 === os || null === (Zs = os.shared) || void 0 === Zs ? void 0 : Zs.textSize) && void 0 !== bs ? bs : null
      }
    }
  },
  42493: (ss, ws, Gs) => {
    function us(ss) {
      switch (ss.kind) {
        case void 0:
        case "flatEmissive":
          return !1;
        case "chevronPath":
        case "furnaceFire":
          return !0
      }
    }
    Gs.d(ws, {
      e: () => ns,
      g: () => cs,
      k: () => us
    });
    const ns = 4,
      cs = 3
  },
  43230: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => ns,
      e: () => cs
    });
    var us = Gs(418);
    const ns = new Set(["bedwars", "bridgeBattle", "buildAFactory2", "carDash", "classic", "clutch", "containmentBreach", "cooking", "defusal", "frontline", "goalRush", "greenville", "hideseek", "luckyBedwars", "murderMystery", "ninetyNineNights", "oneBlock", "plots", "pvpCiv", "secretSanta", "shooting", "skyIslands", "skyblock", "snowballForts", "tsunami"]);
    class cs {
      constructor(ss) {
        this.importGame = ss, this.loads = new Map, this.loaded = new Map
      }
      load(ss) {
        const ws = (0, us.ac)(ss);
        if (!ns.has(ws)) return Promise.resolve(void 0);
        let Gs = this.loads.get(ws);
        return Gs || (Gs = this.importGame(ws).then((ss => {
          const Gs = ss.default;
          if ("function" !== typeof Gs) throw new Error(`${ws}'s client code has no default-exported factory`);
          return this.loaded.set(ws, Gs), Gs
        })).catch((ss => {
          throw this.loads.delete(ws), ss
        })), this.loads.set(ws, Gs)), Gs
      }
      loadedFactory(ss) {
        const ws = (0, us.ac)(ss);
        if (!ns.has(ws)) return;
        const Gs = this.loaded.get(ws);
        if (!Gs) throw new Error(`${ws}'s client code started before it loaded`);
        return Gs
      }
    }
  },
  43227: (ss, ws, Gs) => {
    function us(ss, ws) {
      return Object.values({
        ...ss,
        ...ws
      }).filter((ss => null !== ss))
    }
    Gs.d(ws, {
      e: () => us
    })
  },
  43889: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => Es
    });
    var us = Gs(11990),
      ns = Gs(37345),
      cs = Gs(5624);

    function Es(ss) {
      if (ss === us.e) return 0;
      const ws = (0, cs.c)(ss);
      if (void 0 !== ws && ws <= ns.MAX_BLOCK_ID) return ws;
      const Gs = (0, cs.c)(ss.split("|")[0]);
      if (void 0 !== Gs && Gs <= ns.MAX_BLOCK_ID && (0, ns.rootMetaDescOf)(Gs) === ss) return Gs;
      throw new Error(`Invalid block name. You sent ${ss}. The only valid block names are 'Air' and those contained within the blockMetadata.ts file`)
    }
  },
  43266: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => ns
    });
    var us = Gs(22);
    class ns {
      constructor(ss) {
        this.screen = ss, this.hidesHud = !1
      }
      show(ss, ws) {
        this.screen.setFade(ss.colour, ss.alpha), this.screen.setLetterbox(!0 === ws.letterbox, ss.alpha < 1), this.setHudHidden(!0 === ws.hideHud)
      }
      clear() {
        this.screen.clear(), this.setHudHidden(!1)
      }
      setHudHidden(ss) {
        this.hidesHud !== ss && (this.hidesHud = ss, us.e.set({
          isUiHiddenByCamera: ss
        }))
      }
    }
  },
  43261: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => cs,
      e: () => ns
    });
    var us = Gs(40691);

    function ns(ss) {
      var ws;
      const Gs = "default" === ss.mode ? "movement" : null !== (ws = ss.playerFacing) && void 0 !== ws ? ws : "movement";
      return "cursor" === Gs ? {
        facing: Gs,
        mouseTurns: null
      } : {
        facing: Gs,
        mouseTurns: "default" !== ss.mode && void 0 !== ss.playerLook ? "look" : "view"
      }
    }

    function cs(ss, ws, Gs, ns, cs, Es) {
      return Es.qL = 0, Es.lL = 0, Es.pointedAt = void 0, void 0 !== ns ? cs ? (Es.pointedAt = ns, ss) : (0, us.D)(ns.heading) : cs ? (Es.qL = ws, Es.lL = Gs, ss) : (0, us.D)(ss + ws)
    }
  },
  43249: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => Xs
    });
    var us = Gs(43252),
      ns = Gs(40691),
      cs = Gs(40977);

    function Es(ss, ws, Gs, us) {
      if (!(us > 0)) return ws;
      const ns = ws > ss ? Math.min(ws, ss + Gs / us) : Math.max(ws, ss - Gs / us);
      return Math.abs(ws - ns) < 1e-9 ? ws : ns
    }
    class Ks {
      constructor() {
        this.phase = null, this.outMs = 0, this.holdMs = 0, this.inMs = 0, this.pL = 0, this.sinceTurnMs = 1 / 0, this.clearMs = 1 / 0, this.waiting = null, this.screen = {
          colour: us.f,
          alpha: 0
        }
      }
      getScreen() {
        return this.screen
      }
      fadeOut(ss) {
        !this.isGoingOut() && this.sinceTurnMs < us.q.minFadeTurnMs ? this.waiting = {
          turn: "out",
          transition: ss
        } : (this.waiting = null, this.startOut(ss))
      }
      fadeIn(ss) {
        this.isGoingOut() ? this.sinceTurnMs < us.q.minFadeTurnMs ? this.waiting = {
          turn: "in",
          minMs: ss
        } : (this.waiting = null, this.startIn(ss)) : this.waiting = null
      }
      advance(ss) {
        const ws = this.waiting;
        if (null === ws) return this.step(ss);
        const Gs = us.q.minFadeTurnMs - this.sinceTurnMs;
        if (Gs > ss) return this.step(ss);
        const ns = this.step(Gs);
        return this.waiting = null, "out" === ws.turn ? this.startOut(ws.transition) : this.startIn(ws.minMs), this.step(ss - Gs) || ns
      }
      isGoingOut() {
        return "out" === this.phase || "hold" === this.phase
      }
      startOut(ss) {
        ("in" === this.phase || null === this.phase && this.clearMs < us.q.minFadeTurnMs) && (this.sinceTurnMs = 0), this.phase = "out", 0 === this.screen.alpha && (this.screen.colour = ss.colour), this.outMs = ss.outMs, this.holdMs = ss.holdMs, this.inMs = ss.inMs
      }
      startIn(ss) {
        this.isGoingOut() && (this.sinceTurnMs = 0), this.phase = "in", this.inMs = Math.max(ss, this.inMs)
      }
      step(ss) {
        const ws = this.screen;
        this.sinceTurnMs += ss, null === this.phase && (this.clearMs += ss);
        let Gs = !1,
          ns = ss;
        if ("out" === this.phase) {
          const us = (1 - ws.alpha) * this.outMs;
          if (ws.alpha = Es(ws.alpha, 1, ss, this.outMs), ws.alpha < 1) return !1;
          this.phase = "hold", this.pL = 0, ns = Math.max(0, ss - us), Gs = !0
        }
        let cs = ss;
        if ("hold" === this.phase) {
          this.pL += ns;
          const ss = Math.min(this.pL - this.holdMs, this.sinceTurnMs - us.q.minFadeTurnMs);
          if (ss < 0 || Gs) return Gs;
          this.phase = "in", this.sinceTurnMs = ss, cs = ss
        }
        return "in" === this.phase && (ws.alpha = Es(ws.alpha, 0, cs, this.inMs), ws.alpha <= 0 && (this.phase = null, this.clearMs = 0)), Gs
      }
    }
    var bs = Gs(43236),
      os = Gs(43255),
      Zs = Gs(40996),
      Us = Gs(2269),
      Ps = Gs(40510);

    function xs(ss, ws) {
      for (let Gs = 0; Gs < ws.length; Gs++) ws[Gs] = ss[Gs]
    }

    function qs(ss, ws) {
      var Gs;
      return null !== (Gs = ss.fov) && void 0 !== Gs ? Gs : ws.getDefaultFov()
    }

    function ks(ss, ws, Gs, us, ns) {
      const cs = 2 / us,
        Es = Math.exp(-cs * ns);
      for (let Ks = 0; Ks < ss.length; Ks++) {
        const us = ss[Ks] - Gs[Ks],
          bs = (ws[Ks] + cs * us) * ns;
        ss[Ks] = Gs[Ks] + (us + bs) * Es, ws[Ks] = (ws[Ks] - cs * bs) * Es
      }
    }
    class Qs {
      constructor(ss, ws, Gs, us) {
        var cs, Es, Ks, bs, os;
        this.settings = ss, this.Xo = ws, this.targets = Gs, this.base = void 0, this.closestDistance = void 0, this.furthestDistance = void 0, this.goal = void 0, this.framedTargets = !1, this.smoothed = [0, 0, 0, 0, 0, 0], this.Vq = [0, 0, 0, 0, 0, 0], this.started = !1, this.angles = {
          heading: 0,
          pitch: 0
        }, this.points = [], this.forward = [0, 0, 0], this.base = {
          heading: (0, ns.D)((0, Us.l)(null !== (cs = ss.viewHeading) && void 0 !== cs ? cs : 0)),
          pitch: (0, ns.n)((0, Us.l)(null !== (Es = ss.viewElevation) && void 0 !== Es ? Es : 45))
        }, this.closestDistance = null !== (Ks = ss.closestDistance) && void 0 !== Ks ? Ks : Math.min(6, null !== (bs = ss.furthestDistance) && void 0 !== bs ? bs : 1 / 0), this.furthestDistance = null !== (os = ss.furthestDistance) && void 0 !== os ? os : Math.max(64, this.closestDistance);
        const Zs = (0, ns.j)(this.base.heading, this.base.pitch, this.forward),
          Ps = us.position,
          xs = this.closestDistance;
        this.goal = [Ps[0] + Zs[0] * xs, Ps[1] + Zs[1] * xs, Ps[2] + Zs[2] * xs, xs, this.base.heading, this.base.pitch]
      }
      update(ss, ws, Gs) {
        var us, cs;
        this.placeGoal(null !== (us = this.settings.fov) && void 0 !== us ? us : this.Xo.getBaseFov()), this.goal[4] = (0, ns.L)(this.smoothed[4], this.base.heading), this.goal[5] = this.base.pitch;
        const Es = null !== (cs = this.settings.smoothMs) && void 0 !== cs ? cs : 400;
        !this.started || Es < 1 ? (xs(this.goal, this.smoothed), this.Vq.fill(0), this.started = !0) : ks(this.smoothed, this.Vq, this.goal, Es, ss), this.angles.heading = this.smoothed[4], this.angles.pitch = (0, ns.n)(this.smoothed[5]), ws.apply(this.angles, Gs);
        const Ks = (0, ns.j)(Gs.heading, Gs.pitch, this.forward);
        for (let ns = 0; ns < 3; ns++) Gs.position[ns] = this.smoothed[ns] - Ks[ns] * this.smoothed[3];
        Gs.fov = qs(this.settings, this.Xo)
      }
      continueFrom(ss) {
        ss instanceof Qs && (xs(ss.goal, this.goal), xs(ss.smoothed, this.smoothed), xs(ss.Vq, this.Vq), this.framedTargets = ss.framedTargets, this.started = ss.started)
      }
      reset() {
        this.Vq.fill(0), this.started = !1
      }
      placeGoal(ss) {
        var ws;
        let Gs = 0;
        for (const Zs of this.settings.targets) {
          const ss = this.targets.currentAimPoint(Zs);
          ss && (0, bs.g)(ss, this.pointAt(Gs++))
        }
        if (Gs > 0) this.framedTargets = !0;
        else if (!this.framedTargets) {
          const ss = this.targets.aimPoint(this.Xo.localPlayerId);
          ss && (0, bs.g)(ss, this.pointAt(Gs++))
        }
        const us = this.goal;
        if (0 === Gs) return void(us[3] = this.withinDistances(us[3]));
        for (let bs = 0; bs < 3; bs++) {
          let ss = 1 / 0,
            ws = -1 / 0;
          for (let us = 0; us < Gs; us++) ss = Math.min(ss, this.points[us][bs]), ws = Math.max(ws, this.points[us][bs]);
          us[bs] = (ss + ws) / 2
        }
        let ns = 0;
        for (let bs = 0; bs < Gs; bs++) {
          const ss = this.points[bs];
          ns = Math.max(ns, Math.hypot(ss[0] - us[0], ss[1] - us[1], ss[2] - us[2]))
        }
        const cs = Math.tan((0, Us.l)(ss) / 2),
          Es = Math.atan(cs * (!0 === this.settings.letterbox ? Ps.e : 1)),
          Ks = Math.atan(cs * this.Xo.getAspectRatio()),
          os = (ns + (null !== (ws = this.settings.padding) && void 0 !== ws ? ws : 2)) / Math.sin(Math.min(Es, Ks));
        us[3] = this.withinDistances(os)
      }
      withinDistances(ss) {
        return Math.min(this.furthestDistance, Math.max(this.closestDistance, ss))
      }
      pointAt(ss) {
        return ss === this.points.length && this.points.push([0, 0, 0]), this.points[ss]
      }
    }
    class Ms {
      constructor(ss) {
        this.limits = ss, this.yawOffset = 0, this.pitchOffset = 0, this.Iq = 0, this.pointedAt = null
      }
      continueFrom(ss) {
        this.limits && (this.yawOffset = ss.yawOffset, this.pitchOffset = ss.pitchOffset, this.Iq = ss.Iq)
      }
      update(ss, ws) {
        const Gs = this.limits;
        if (!Gs) return;
        const us = Number.isFinite(ws.qL) ? ws.qL : 0,
          ns = Number.isFinite(ws.lL) ? ws.lL : 0;
        if (ws.pointedAt) this.Iq = 0, this.pointedAt = {
          heading: ws.pointedAt.heading,
          pitch: ws.pointedAt.pitch
        };
        else if (0 !== us || 0 !== ns) this.Iq = 0, this.yawOffset += us, this.pitchOffset += ns;
        else {
          const ws = Math.max(0, this.Iq + ss - 200) - Math.max(0, this.Iq - 200);
          if (this.Iq += ss, void 0 !== Gs.returnMs && ws > 0) {
            const ss = Gs.returnMs > 0 ? Math.exp(-3 * ws / Gs.returnMs) : 0;
            this.yawOffset *= ss, this.pitchOffset *= ss
          }
        }
        this.clampOffsets(Gs)
      }
      clampOffsets(ss) {
        if (ss.maxYaw >= 180) this.yawOffset = (0, ns.H)(0, this.yawOffset);
        else {
          const ws = (0, Us.l)(ss.maxYaw);
          this.yawOffset = Math.max(-ws, Math.min(ws, this.yawOffset))
        }
        const ws = (0, Us.l)(ss.maxPitch);
        this.pitchOffset = Math.max(-ws, Math.min(ws, this.pitchOffset))
      }
      apply(ss, ws) {
        this.pointedAt && this.limits && (this.yawOffset = (0, ns.H)(ss.heading, this.pointedAt.heading), this.pitchOffset = this.pointedAt.pitch - ss.pitch, this.pointedAt = null, this.clampOffsets(this.limits));
        const Gs = (0, ns.n)(ss.pitch + this.pitchOffset);
        this.pitchOffset = Gs - ss.pitch, ws.heading = (0, ns.D)(ss.heading + this.yawOffset), ws.pitch = Gs
      }
      unapply(ss, ws) {
        ws.heading = (0, ns.D)(ss.heading - this.yawOffset), ws.pitch = (0, ns.n)(ss.pitch - this.pitchOffset)
      }
    }
    const ls = 1e-6;

    function Cs(ss) {
      return Math.sqrt(ss[0] * ss[0] + ss[1] * ss[1] + ss[2] * ss[2])
    }

    function ms(ss, ws, Gs, us, ns) {
      const cs = ns * ns,
        Es = cs * ns;
      return (2 * Es - 3 * cs + 1) * ss + (Es - 2 * cs + ns) * ws + (-2 * Es + 3 * cs) * Gs + (Es - cs) * us
    }

    function gs(ss, ws, Gs, us, ns) {
      const cs = ns * ns;
      return (6 * cs - 6 * ns) * ss + (3 * cs - 4 * ns + 1) * ws + (-6 * cs + 6 * ns) * Gs + (3 * cs - 2 * ns) * us
    }

    function rs(ss, ws) {
      const Gs = ws[0] - ss[0],
        us = ws[1] - ss[1],
        ns = ws[2] - ss[2];
      return Math.sqrt(Gs * Gs + us * us + ns * ns)
    }

    function Ds(ss, ws, Gs, us, ns, cs) {
      for (let Es = 0; Es < 3; Es++) cs[Es] = ns ? ss[Es] * us : Gs[Es] - ws[Es];
      return ns && function(ss, ws) {
        const Gs = Cs(ss);
        if (Gs > ws) {
          const us = ws / Gs;
          ss[0] *= us, ss[1] *= us, ss[2] *= us
        }
      }(cs, 3 * rs(ws, Gs)), cs
    }

    function ys(ss, ws, Gs, us) {
      for (let ns = 0; ns < 3; ns++) us[ns] = 6 * (ws[ns] - ss[ns]) - 2 * Gs[ns];
      if (Cs(us) < ls)
        for (let ns = 0; ns < 3; ns++) us[ns] = ws[ns] - ss[ns];
      return us
    }

    function Fs(ss, ws) {
      return [2 * ws[0] - ss[0], 2 * ws[1] - ss[1], 2 * ws[2] - ss[2]]
    }

    function zs(ss, ws, Gs, us, ns, cs, Es) {
      if (!cs && !Es) return 0;
      const Ks = cs ? ss : 2 * ws - Gs,
        bs = Es ? Gs : 2 * ws - ss,
        os = cs ? us : ns,
        Zs = Es ? ns : us,
        Us = (ws - Ks) / os,
        Ps = (bs - ws) / Zs;
      if (Us * Ps <= 0) return 0;
      const xs = (bs - Ks) / (os + Zs),
        qs = 3 * Math.min(Math.abs(Us), Math.abs(Ps));
      return Math.max(-qs, Math.min(qs, xs))
    }

    function Os(ss, ws, Gs, us, ns, cs, Es) {
      const {
        u: Ks,
        segmentMs: bs
      } = ss;
      if (!ss.curved) return Gs + (us - Gs) * Ks;
      return ms(Gs, zs(ws, Gs, us, ss.beforeMs, bs, cs, !0) * bs, us, zs(Gs, us, ns, bs, ss.afterMs, !0, Es) * bs, Ks)
    }

    function Is(ss) {
      return Math.abs(ss.pitch) >= ns.c
    }
    class es {
      constructor(ss, ws, Gs, us, ns) {
        this.nodes = ss, this.prevNodes = Gs, this.nextNodes = us, this.tangents = void 0, this.derivative = [0, 0, 0], this.beforeAngles = {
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
        }, this.tangents = ss.map(((ss, Gs) => this.nodeTangent(ws, ns, Gs)))
      }
      sample(ss, ws, Gs) {
        const {
          index: us,
          toIndex: cs,
          segmentMs: Es,
          curved: Ks
        } = ss, bs = this.fromAngles, os = this.toAngles, Zs = this.nodeAngles(us, Gs.position, ws, bs), Us = this.nodeAngles(cs, Gs.position, ws, os);
        if (Es > 0 && "aim" !== Zs && "aim" !== Us && this.liveTangent(ss, bs)) return Gs.heading = (0, ns.D)(bs.heading), void(Gs.pitch = bs.pitch);
        if ("none" === Zs && "none" === Us) return;
        !Ks && Es > 0 && ("tangent" === Zs && this.liveTangent(ss, bs), "tangent" === Us && this.liveTangent(ss, os)), "none" === Zs ? (0, ns.r)(os, bs) : "none" === Us && (0, ns.r)(bs, os);
        const Ps = Ks && ss.beforeIndex >= 0 && "none" !== this.nodeAngles(ss.beforeIndex, Gs.position, ws, this.beforeAngles),
          xs = Ks && ss.afterIndex >= 0 && "none" !== this.nodeAngles(ss.afterIndex, Gs.position, ws, this.afterAngles),
          qs = (0, ns.L)(bs.heading, os.heading),
          ks = Os(ss, Ps ? (0, ns.L)(bs.heading, this.beforeAngles.heading) : 0, bs.heading, qs, xs ? (0, ns.L)(qs, this.afterAngles.heading) : 0, Ps, xs);
        Gs.heading = (0, ns.D)(ks), Gs.pitch = (0, ns.n)(Os(ss, this.beforeAngles.pitch, bs.pitch, os.pitch, this.afterAngles.pitch, Ps, xs))
      }
      nodeAngles(ss, ws, Gs, us) {
        const ns = this.rawNodeAngles(ss, ws, Gs, us);
        return "none" !== ns && Is(us) && !this.borrowHeading(this.prevNodes[ss], ws, Gs, us) && this.borrowHeading(this.nextNodes[ss], ws, Gs, us), ns
      }
      borrowHeading(ss, ws, Gs, us) {
        const ns = this.borrowedAngles;
        return !(ss < 0 || "none" === this.rawNodeAngles(ss, ws, Gs, ns) || Is(ns)) && (us.heading = ns.heading, !0)
      }
      rawNodeAngles(ss, ws, Gs, us) {
        const cs = this.nodes[ss].keyframe;
        if (cs.lookDirection) return (0, ns.v)(cs.lookDirection, us), "aim";
        if (void 0 !== cs.lookAt) {
          const ss = Gs(cs.lookAt);
          if (ss) return (0, ns.C)(ws, ss, us), "aim"
        }
        const Es = this.tangents[ss];
        return Es ? ((0, ns.r)(Es, us), "tangent") : "none"
      }
      liveTangent(ss, ws) {
        const Gs = this.nodes[ss.index].position,
          us = this.nodes[ss.toIndex].position,
          cs = this.derivative;
        for (let ns = 0; ns < 3; ns++) cs[ns] = gs(Gs[ns], ss.fromTangent[ns], us[ns], ss.toTangent[ns], ss.u);
        return Cs(cs) > 1e-9 ? ((0, ns.v)(cs, ws), !0) : !(rs(Gs, us) < ls) && ((0, ns.v)(ys(Gs, us, ss.u < .5 ? ss.toTangent : ss.fromTangent, cs), ws), !0)
      }
      nodeTangent(ss, ws, Gs) {
        var us;
        const cs = ss[Gs];
        if (Cs(cs) > 1e-9) return (0, ns.v)(cs, {
          heading: 0,
          pitch: 0
        });
        const Es = null !== (us = this.restDirectionTo(Gs, Gs + 1, ss, ws)) && void 0 !== us ? us : this.restDirectionTo(Gs, Gs - 1, ss, ws);
        return Es ? (0, ns.v)(Es, {
          heading: 0,
          pitch: 0
        }) : null
      }
      restDirectionTo(ss, ws, Gs, us) {
        const ns = this.nodes[ss],
          cs = this.nodes[ws];
        if (!cs || rs(ns.position, cs.position) < ls) return null;
        const [Es, Ks] = ws > ss ? [ns, cs] : [cs, ns], bs = Ds(Gs[ws], Es.position, Ks.position, Ks.timeMs - Es.timeMs, us, [0, 0, 0]);
        return ys(Es.position, Ks.position, bs, [0, 0, 0])
      }
    }

    function Bs(ss, ws) {
      const Gs = ss.lookDirection || ws.lookDirection ? function(ss, ws) {
        if (!ss || !ws) return ss === ws;
        const Gs = Cs(ss),
          us = Cs(ws);
        return Math.hypot(ss[0] / Gs - ws[0] / us, ss[1] / Gs - ws[1] / us, ss[2] / Gs - ws[2] / us) < ls
      }(ss.lookDirection, ws.lookDirection) : (us = ss.lookAt, ns = ws.lookAt, "object" !== typeof us || "object" !== typeof ns ? us === ns : rs(us, ns) < ls);
      var us, ns;
      return rs(ss.position, ws.position) < ls && ss.fov === ws.fov && Gs
    }
    class Hs {
      constructor(ss, ws, Gs) {
        if (this.smooth = ws, this.nodes = void 0, this.velocities = void 0, this.prevNodes = void 0, this.nextNodes = void 0, this.prevGaps = void 0, this.nextGaps = void 0, this.loopMs = void 0, this.aim = void 0, this.segment = {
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
        for (let cs = 1; cs < ss.length; cs++)
          if (!(ss[cs].timeMs > ss[cs - 1].timeMs)) throw new Error("Camera path keyframe times must strictly increase");
        this.nodes = ss.map((ss => {
          var ws;
          return {
            timeMs: ss.timeMs,
            position: [...ss.position],
            keyframe: ss,
            easing: (0, cs.p)(null !== (ws = ss.easing) && void 0 !== ws ? ws : "linear")
          }
        }));
        const us = this.nodes[0],
          ns = this.nodes[this.nodes.length - 1],
          Es = Gs && this.nodes.length > 1;
        Es && !Bs(us.keyframe, ns.keyframe) && this.nodes.push({
          ...us,
          timeMs: ns.timeMs + (ns.timeMs - us.timeMs) / (this.nodes.length - 1)
        }), this.loopMs = Es ? this.nodes[this.nodes.length - 1].timeMs - us.timeMs : 0, this.prevNodes = this.nodes.map(((ss, ws) => this.neighbour(ws, -1))), this.nextNodes = this.nodes.map(((ss, ws) => this.neighbour(ws, 1))), this.prevGaps = this.prevNodes.map(((ss, ws) => ss >= 0 ? this.gapMs(ws, -1) : 0)), this.nextGaps = this.nextNodes.map(((ss, ws) => ss >= 0 ? this.gapMs(ws, 1) : 0)), this.velocities = this.nodes.map(((ss, ws) => {
          const Gs = this.prevNodes[ws],
            us = this.nextNodes[ws];
          return function(ss, ws, Gs, us, ns, cs) {
            if (cs[0] = 0, cs[1] = 0, cs[2] = 0, !ss && !Gs) return cs;
            const Es = null !== ss && void 0 !== ss ? ss : Fs(null !== Gs && void 0 !== Gs ? Gs : ws, ws),
              Ks = null !== Gs && void 0 !== Gs ? Gs : Fs(null !== ss && void 0 !== ss ? ss : ws, ws),
              bs = ss ? us : ns,
              os = Gs ? ns : us,
              Zs = rs(Es, ws),
              Us = rs(ws, Ks);
            if (Zs < ls || Us < ls) return cs;
            const Ps = Math.sqrt(Zs),
              xs = Math.sqrt(Us),
              qs = (Ps + xs) / (bs + os);
            for (let ks = 0; ks < 3; ks++) {
              const ss = (ws[ks] - Es[ks]) / Ps - (Ks[ks] - Es[ks]) / (Ps + xs) + (Ks[ks] - ws[ks]) / xs;
              cs[ks] = ss * qs
            }
            return cs
          }(Gs >= 0 ? this.nodes[Gs].position : null, ss.position, us >= 0 ? this.nodes[us].position : null, this.prevGaps[ws], this.nextGaps[ws], [0, 0, 0])
        })), this.aim = new es(this.nodes, this.velocities, this.prevNodes, this.nextNodes, ws)
      }
      sample(ss, ws, Gs, us) {
        const ns = this.findSegment(this.pathTime(ss));
        this.samplePosition(ns, us.position), this.aim.sample(ns, ws, us);
        const {
          beforeIndex: cs,
          afterIndex: Es
        } = ns;
        us.fov = Os(ns, cs >= 0 ? this.fovAt(cs, Gs) : 0, this.fovAt(ns.index, Gs), this.fovAt(ns.toIndex, Gs), Es >= 0 ? this.fovAt(Es, Gs) : 0, cs >= 0, Es >= 0)
      }
      pathTime(ss) {
        const ws = this.nodes[0].timeMs;
        if (this.loopMs <= 0 || ss <= ws) return ss;
        const Gs = ss - ws;
        return ws + Gs - this.loopMs * Math.floor(Gs / this.loopMs)
      }
      findSegment(ss) {
        const ws = this.nodes,
          Gs = this.segment;
        let us = Gs.index;
        for (ss < ws[us].timeMs && (us = 0); us < ws.length - 2 && ws[us + 1].timeMs <= ss;) us++;
        const ns = Math.min(us + 1, ws.length - 1),
          Es = ws[ns].timeMs - ws[us].timeMs;
        return Gs.index = us, Gs.toIndex = ns, Gs.segmentMs = Es, Gs.u = Es > 0 ? (0, cs.o)((ss - ws[us].timeMs) / Es, ws[us].easing) : 1, Gs.curved = this.smooth && Es > 0, Gs.beforeIndex = this.prevNodes[us], Gs.afterIndex = this.nextNodes[ns], Gs.beforeMs = this.prevGaps[us], Gs.afterMs = this.nextGaps[ns], Gs
      }
      samplePosition(ss, ws) {
        const {
          fromTangent: Gs,
          toTangent: us,
          curved: ns
        } = ss, cs = this.nodes[ss.index].position, Es = this.nodes[ss.toIndex].position;
        Ds(this.velocities[ss.index], cs, Es, ss.segmentMs, ns, Gs), Ds(this.velocities[ss.toIndex], cs, Es, ss.segmentMs, ns, us);
        const Ks = ss.u;
        for (let bs = 0; bs < 3; bs++) ws[bs] = ns ? ms(cs[bs], Gs[bs], Es[bs], us[bs], Ks) : cs[bs] + (Es[bs] - cs[bs]) * Ks
      }
      fovAt(ss, ws) {
        var Gs;
        return null !== (Gs = this.nodes[ss].keyframe.fov) && void 0 !== Gs ? Gs : ws
      }
      neighbour(ss, ws) {
        const Gs = this.nodes.length - 1,
          us = ss + ws;
        return us >= 0 && us <= Gs ? us : this.loopMs <= 0 || Gs < 2 ? -1 : us < 0 ? Gs - 1 : 1
      }
      gapMs(ss, ws) {
        const Gs = this.nodes.length - 1;
        if (1 === ws) {
          const ws = ss === Gs ? 0 : ss;
          return this.nodes[ws + 1].timeMs - this.nodes[ws].timeMs
        }
        const us = 0 === ss ? Gs : ss;
        return this.nodes[us].timeMs - this.nodes[us - 1].timeMs
      }
    }

    function Ts(ss, ws, Gs) {
      return null !== Gs && Number.isFinite(Gs) ? (ss.set(ws, Gs), Gs) : ss.get(ws)
    }
    class hs {
      constructor(ss) {
        this.Xo = ss, this.lastFeet = new Map, this.lastAimPoints = new Map, this.lastHeadings = new Map, this.lastPitches = new Map, this.lastLookHeadings = new Map, this.readFeet = void 0, this.readAimPoint = void 0, this.readFeet = ws => ss.getEntityPosition(ws), this.readAimPoint = ws => ss.getEntityAimPoint(ws)
      }
      aimPoint(ss) {
        return "string" !== typeof ss ? (0, bs.o)(ss, 3) ? ss : null : this.resolve(ss, this.readAimPoint, this.lastAimPoints)
      }
      currentAimPoint(ss) {
        const ws = "string" === typeof ss ? this.Xo.getEntityAimPoint(ss) : ss;
        return ws && (0, bs.o)(ws, 3) ? ws : null
      }
      feetPosition(ss) {
        return this.resolve(ss, this.readFeet, this.lastFeet)
      }
      heading(ss) {
        const ws = Ts(this.lastHeadings, ss, this.Xo.getEntityHeading(ss));
        return void 0 !== ws ? ws : ss === this.Xo.localPlayerId ? 0 : this.heading(this.Xo.localPlayerId)
      }
      pitch(ss) {
        var ws;
        return null !== (ws = Ts(this.lastPitches, ss, this.Xo.getEntityPitch(ss))) && void 0 !== ws ? ws : 0
      }
      lookHeading(ss) {
        var ws;
        return null !== (ws = Ts(this.lastLookHeadings, ss, this.Xo.getEntityLookHeading(ss))) && void 0 !== ws ? ws : this.heading(ss)
      }
      resolve(ss, ws, Gs) {
        const us = ws(ss);
        let ns = Gs.get(ss);
        return us && (0, bs.o)(us, 3) ? (ns || (ns = [0, 0, 0], Gs.set(ss, ns)), ns[0] = us[0], ns[1] = us[1], ns[2] = us[2], ns) : ns || (ss === this.Xo.localPlayerId ? null : this.resolve(this.Xo.localPlayerId, ws, Gs))
      }
    }
    const Ss = 20 * Math.PI / 180,
      ts = Math.cos(Ss);
    class Rs {
      constructor() {
        this.oU = -1, this.nearest = new Float64Array(8).fill(1 / 0), this.nearestDir = new Float64Array(24), this.slice = 0, this.sliceLeftMs = 50
      }
      update(ss, ws, Gs, us) {
        this.advance(us);
        const ns = this.slice;
        ss < ws && (ss < this.nearest[ns] || !this.holdsAlong(ns, Gs)) && (this.nearest[ns] = ss, this.nearestDir.set(Gs, 3 * ns));
        let cs = Math.min(ss, ws);
        for (let bs = 0; bs < 8; bs++) this.nearest[bs] < cs && this.holdsAlong(bs, Gs) && (cs = this.nearest[bs]);
        const Es = this.oU,
          Ks = Es < 0 || cs <= Es ? cs : cs + (Es - cs) * Math.exp(-us / 150);
        return ws - Ks < .001 ? (this.reset(), ws) : (this.oU = Ks, Ks)
      }
      reset() {
        this.oU = -1, this.clearHold()
      }
      iW(ss) {
        this.oU = ss.oU, this.nearest.set(ss.nearest), this.nearestDir.set(ss.nearestDir), this.slice = ss.slice, this.sliceLeftMs = ss.sliceLeftMs
      }
      clearHold() {
        this.nearest.fill(1 / 0), this.slice = 0, this.sliceLeftMs = 50
      }
      holdsAlong(ss, ws) {
        const Gs = 3 * ss;
        return ws[0] * this.nearestDir[Gs] + ws[1] * this.nearestDir[Gs + 1] + ws[2] * this.nearestDir[Gs + 2] >= ts
      }
      advance(ss) {
        if (ss >= 400) this.clearHold();
        else
          for (this.sliceLeftMs -= ss; this.sliceLeftMs <= 0;) this.slice = (this.slice + 1) % 8, this.nearest[this.slice] = 1 / 0, this.sliceLeftMs += 50
      }
    }

    function Ws(ss) {
      return {
        heading: ss.heading,
        pitch: ss.pitch
      }
    }

    function Vs(ss, ws) {
      Number.isFinite(ss.heading) && Number.isFinite(ss.pitch) || (0, ns.r)(ws, ss)
    }

    function Ls(ss, ws, Gs, us, cs) {
      if (ws) return void(0, ns.v)(ws, cs);
      const Es = us.aimPoint(Gs);
      Es && (0, ns.C)(ss, Es, cs)
    }
    class ps {
      constructor(ss, ws, Gs, us) {
        this.settings = ss, this.Xo = ws, this.targets = Gs, this.base = void 0, this.base = Ws(us)
      }
      update(ss, ws, Gs) {
        var us;
        const ns = this.settings;
        (0, bs.g)(ns.position, Gs.position), Ls(ns.position, ns.lookDirection, null !== (us = ns.lookAt) && void 0 !== us ? us : this.Xo.localPlayerId, this.targets, this.base), ws.apply(this.base, Gs), Gs.fov = qs(ns, this.Xo)
      }
      continueFrom(ss) {
        ss instanceof ps && (0, ns.r)(ss.base, this.base)
      }
      reset(ss) {
        Vs(this.base, ss)
      }
    }
    class vs {
      constructor(ss, ws, Gs, us) {
        this.settings = ss, this.Xo = ws, this.targets = Gs, this.base = void 0, this.goal = void 0, this.lastFeet = [0, 0, 0], this.foundFeet = !1, this.smoothed = [0, 0, 0], this.Vq = [0, 0, 0], this.started = !1, this.pull = new Rs, this.toCamera = [0, 0, 0], this.aimOrigin = [0, 0, 0], this.eyeHeading = NaN, this.eyePitch = NaN, this.drag = new Zs.d, this.dragged = {
          heading: 0,
          pitch: 0
        }, this.base = Ws(us), this.goal = [...us.position]
      }
      update(ss, ws, Gs, us) {
        var cs, Es;
        const Ks = this.settings,
          os = null !== (cs = Ks.target) && void 0 !== cs ? cs : this.Xo.localPlayerId,
          Zs = this.targets.feetPosition(os),
          Us = "eye" === Ks.anchor,
          Ps = Us && !Ks.lookDirection && void 0 === Ks.lookAt;
        this.drag.update(us);
        let xs = !1;
        var Qs, Ms;
        Zs && (xs = this.foundFeet && rs(this.lastFeet, Zs) > 32 + .1 * ss, (0, bs.g)(Zs, this.lastFeet), this.foundFeet = !0, this.placeGoal(null !== (Qs = Us ? this.targets.aimPoint(os) : null) && void 0 !== Qs ? Qs : Zs, os), Ps || this.drag.orbit(this.goal, null !== (Ms = this.targets.aimPoint(os)) && void 0 !== Ms ? Ms : Zs));
        const ls = null !== (Es = Ks.smoothMs) && void 0 !== Es ? Es : 0;
        !this.started || ls < 1 || xs ? ((0, bs.g)(this.goal, this.smoothed), this.Vq.fill(0), this.started = !0) : ks(this.smoothed, this.Vq, this.goal, ls, ss), xs && this.pull.reset(), (0, bs.g)(this.smoothed, Gs.position);
        const Cs = !0 === Ks.avoidTerrain ? this.pullIn(os, ss, Gs) : 1;
        let ms = this.goal;
        if ("target" === Ks.offsetSpace) ms = Gs.position;
        else if (Cs < 1) {
          ms = this.aimOrigin;
          for (let ss = 0; ss < 3; ss++) ms[ss] = Gs.position[ss] + (this.goal[ss] - this.smoothed[ss]) * Cs
        }
        if (Ps) {
          const ws = this.targets.lookHeading(os),
            Gs = this.targets.pitch(os),
            us = 1 - Math.exp(-ss / 50),
            cs = (0, ns.D)(this.eyeHeading + (0, ns.H)(this.eyeHeading, ws) * us),
            Es = this.eyePitch + (Gs - this.eyePitch) * us,
            Ks = os !== this.Xo.localPlayerId && Number.isFinite(cs) && Number.isFinite(Es) && !xs;
          this.eyeHeading = Ks ? cs : (0, ns.D)(ws), this.eyePitch = Ks ? Es : Gs, this.base.heading = this.eyeHeading, this.base.pitch = this.eyePitch
        } else {
          var gs;
          this.eyeHeading = NaN, this.eyePitch = NaN, Ls(ms, Ks.lookDirection, null !== (gs = Ks.lookAt) && void 0 !== gs ? gs : os, this.targets, this.base)
        }
        ws.apply(Ps && this.drag.turned ? this.drag.look(this.base, this.dragged) : this.base, Gs), Gs.fov = qs(Ks, this.Xo)
      }
      continueFrom(ss) {
        ss instanceof vs && (0, us.z)(ss.settings.target, this.settings.target) && ((0, ns.r)(ss.base, this.base), (0, bs.g)(ss.goal, this.goal), (0, bs.g)(ss.lastFeet, this.lastFeet), this.foundFeet = ss.foundFeet, (0, bs.g)(ss.smoothed, this.smoothed), (0, bs.g)(ss.Vq, this.Vq), this.started = ss.started, this.eyeHeading = ss.eyeHeading, this.eyePitch = ss.eyePitch, ss.settings.anchor === this.settings.anchor && this.drag.iW(ss.drag), !0 === ss.settings.avoidTerrain && this.pull.iW(ss.pull))
      }
      reset(ss) {
        Vs(this.base, ss), this.Vq.fill(0), this.started = !1, this.pull.reset(), this.eyeHeading = NaN, this.eyePitch = NaN
      }
      pullIn(ss, ws, Gs) {
        const us = this.targets.aimPoint(ss),
          ns = Gs.position,
          cs = us ? rs(us, ns) : NaN;
        if (!us || !(cs > 0)) return this.pull.reset(), 1;
        const Es = this.toCamera;
        for (let bs = 0; bs < 3; bs++) Es[bs] = (ns[bs] - us[bs]) / cs;
        const Ks = this.pull.update(function(ss, ws, Gs, us) {
          const ns = ss.raycastTerrain(ws, Gs, us);
          return null !== ns && Number.isFinite(ns) ? Math.min(us, Math.max(0, ns - .2)) : us
        }(this.Xo, us, Es, cs), cs, Es, ws);
        if (Ks >= cs) return 1;
        for (let bs = 0; bs < 3; bs++) ns[bs] = us[bs] + Es[bs] * Ks;
        return Ks / cs
      }
      placeGoal(ss, ws) {
        const Gs = this.settings.offset;
        let us = Gs[0],
          ns = Gs[2];
        if ("target" === this.settings.offsetSpace) {
          const ss = this.targets.heading(ws),
            cs = Math.cos(ss),
            Es = Math.sin(ss);
          us = Gs[0] * cs + Gs[2] * Es, ns = -Gs[0] * Es + Gs[2] * cs
        }
        this.goal[0] = ss[0] + us, this.goal[1] = ss[1] + Gs[1], this.goal[2] = ss[2] + ns
      }
    }
    class Ys {
      constructor(ss, ws, Gs, us) {
        var ns, cs;
        this.settings = ss, this.Xo = ws, this.sampler = void 0, this.base = void 0, this.resolveTarget = void 0, this.elapsedMs = 0, this.sampler = ss.keyframes.length > 0 ? new Hs(ss.keyframes, null === (ns = ss.smooth) || void 0 === ns || ns, null !== (cs = ss.loop) && void 0 !== cs && cs) : null, this.base = (0, bs.f)(us, (0, bs.i)()), this.resolveTarget = ss => Gs.aimPoint(ss)
      }
      update(ss, ws, Gs) {
        this.elapsedMs += ss;
        const us = qs(this.settings, this.Xo);
        this.sampler ? this.sampler.sample(this.elapsedMs, this.resolveTarget, us, this.base) : this.base.fov = us, (0, bs.g)(this.base.position, Gs.position), Gs.fov = this.base.fov, ws.apply(this.base, Gs)
      }
      continueFrom(ss) {
        ss instanceof Ys && (0, us.z)(ss.settings.keyframes, this.settings.keyframes) && (this.elapsedMs = ss.elapsedMs, (0, bs.f)(ss.base, this.base))
      }
      reset(ss) {
        Vs(this.base, ss), Number.isFinite(this.elapsedMs) || (this.elapsedMs = 0)
      }
    }

    function as(ss, ws) {
      return (0, us.D)(ss, ws)
    }
    class fs {
      constructor(ss, ws, Gs) {
        var us;
        this.settings = ss, this.Xo = ws, this.pose = void 0, this.lastGoodPose = void 0, this.look = void 0, this.targets = void 0, this.mode = void 0, this.warnedNonFinite = !1;
        const ns = null !== Gs && Gs.settings.mode === ss.mode,
          cs = ns ? Gs.pose : ws.getDefaultPose();
        this.pose = (0, bs.f)(cs, (0, bs.i)()), this.lastGoodPose = (0, bs.f)(ns ? Gs.lastGoodPose : cs, (0, bs.i)()), this.look = new Ms(ss.playerLook), this.targets = null !== (us = null === Gs || void 0 === Gs ? void 0 : Gs.targets) && void 0 !== us ? us : new hs(ws);
        const Es = (0, bs.f)(cs, (0, bs.i)());
        ns && Gs.look.unapply(Es, Es), this.mode = function(ss, ws, Gs, us) {
          switch (ss.mode) {
            case "fixed":
              return new ps(ss, ws, Gs, us);
            case "follow":
              return new vs(ss, ws, Gs, us);
            case "path":
              return new Ys(ss, ws, Gs, us);
            case "frame":
              return new Qs(ss, ws, Gs, us)
          }
        }(ss, ws, this.targets, Es), ns && (this.look.continueFrom(Gs.look), this.mode.continueFrom(Gs.mode))
      }
      update(ss, ws) {
        return this.look.update(ss, ws), this.mode.update(ss, this.look, this.pose, ws), (0, bs.l)(this.pose) ? (0, bs.f)(this.pose, this.lastGoodPose) : (this.warnedNonFinite || (console.warn("Scripted camera produced a non-finite pose; holding the last good one"), this.warnedNonFinite = !0), (0, bs.f)(this.lastGoodPose, this.pose), this.mode.reset((0, bs.l)(this.lastGoodPose) ? this.lastGoodPose : this.Xo.getDefaultPose())), this.pose
      }
    }

    function Ns(ss) {
      return [0, 0, ss[2], ss[3]]
    }
    class Xs {
      constructor(ss) {
        this.Xo = ss, this.settings = {
          mode: "default"
        }, this.pending = null, this.fade = new Ks, this.shot = null, this.blend = null, this.mixed = (0, bs.i)(), this.output = (0, bs.i)(), this.hasOutput = !1, this.loadingPositions = [], this.loadingSlots = Array.from({
          length: 3
        }, (() => [0, 0, 0]))
      }
      setSettings(ss) {
        const ws = (0, os.c)(ss);
        if ((0, us.z)(ws, this.pending ? this.pending.settings : this.settings)) return;
        const Gs = as(this.settings, ws);
        if (void 0 !== ws.transition && !Gs) return this.pending = {
          settings: ws,
          shot: "default" === ws.mode ? null : new fs(ws, this.Xo, null)
        }, void this.fade.fadeOut(ws.transition);
        const ns = null !== this.pending;
        this.pending = null, !ns && Gs || this.fade.fadeIn(us.q.minTransitionFadeMs), this.show(ws, !1)
      }
      show(ss, ws) {
        var Gs, ns;
        if ((0, us.z)(ss, this.settings)) return;
        const Es = !ws && as(this.settings, ss);
        this.settings = ss;
        const Ks = null !== this.blend && this.blend.elapsedMs > 0,
          os = (0, bs.f)(this.hasOutput ? this.output : this.Xo.getDefaultPose(), (0, bs.i)());
        if (this.shot = "default" === ss.mode ? null : new fs(ss, this.Xo, ws ? null : this.shot), Es) return;
        const Zs = ws || !this.shot && !this.hasOutput ? 0 : null !== (Gs = ss.blendInMs) && void 0 !== Gs ? Gs : 0;
        if (Zs <= 0) return void(this.blend = null);
        const Us = (0, cs.p)(null !== (ns = ss.blendEasing) && void 0 !== ns ? ns : "easeInOut");
        this.blend = {
          from: os,
          fromScripted: this.hasOutput,
          headingDelta: NaN,
          elapsedMs: 0,
          durationMs: Zs,
          easing: Ks ? Ns(Us) : Us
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
      update(ss, ws) {
        const Gs = Number.isFinite(ss) && ss > 0 ? ss : 0;
        if (this.fade.advance(Gs) && null !== this.pending) {
          const {
            settings: ss
          } = this.pending;
          this.pending = null, this.show(ss, !0)
        }
        this.loadingPositions.length = 0;
        const us = this.pending;
        if (null !== us && void 0 !== us && us.shot) {
          const ss = "path" === us.settings.mode ? 0 : Gs;
          this.noteLoadingPosition(us.shot.update(ss, bs.c).position)
        }
        if (!this.isActive()) return this.hasOutput = !1, null;
        const Es = this.shot ? this.shot.update(Gs, ws) : this.Xo.getDefaultPose();
        this.shot && this.noteLoadingPosition(Es.position);
        const Ks = this.blend;
        if (!Ks) return this.writeOutput(Es);
        Ks.elapsedMs += Gs;
        const os = Math.min(1, Ks.elapsedMs / Ks.durationMs);
        if (Ks.headingDelta = Number.isFinite(Ks.headingDelta) ? (0, ns.L)(Ks.headingDelta, Es.heading - Ks.from.heading) : (0, ns.H)(Ks.from.heading, Es.heading), (0, bs.p)(Ks.from, Es, Ks.headingDelta, (0, cs.o)(os, Ks.easing), this.mixed), os >= 1) {
          if (this.blend = null, !this.shot) return this.hasOutput = !1, null
        } else Ks.fromScripted && this.noteLoadingPosition(Ks.from.position);
        return this.writeOutput(this.mixed)
      }
      noteLoadingPosition(ss) {
        if (ss.every(Number.isFinite)) {
          const ws = this.loadingPositions;
          ws.push((0, bs.g)(ss, this.loadingSlots[ws.length]))
        }
      }
      writeOutput(ss) {
        const ws = this.output;
        (0, bs.l)(ss) ? (0, bs.f)(ss, ws) : this.hasOutput || (0, bs.f)(this.Xo.getDefaultPose(), ws), ws.pitch = (0, ns.n)(ws.pitch);
        const Gs = this.Xo.getDefaultFov(),
          cs = Number.isFinite(Gs) && Gs > 0 && Gs < 180,
          Es = cs ? Math.min(us.q.minFov, Gs) : us.q.minFov,
          Ks = cs ? Math.max(us.q.maxFov, Gs) : us.q.maxFov;
        return ws.fov = Number.isFinite(ws.fov) ? Math.min(Ks, Math.max(Es, ws.fov)) : Ks, this.hasOutput = !0, ws
      }
    }
  },
  43236: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => ns,
      f: () => Ks,
      g: () => Es,
      i: () => cs,
      l: () => os,
      o: () => bs,
      p: () => Zs
    });
    var us = Gs(40691);
    const ns = {
      qL: 0,
      lL: 0
    };

    function cs() {
      return {
        position: [0, 0, 0],
        heading: 0,
        pitch: 0,
        fov: 0
      }
    }

    function Es(ss, ws) {
      return ws[0] = ss[0], ws[1] = ss[1], ws[2] = ss[2], ws
    }

    function Ks(ss, ws) {
      return Es(ss.position, ws.position), ws.heading = ss.heading, ws.pitch = ss.pitch, ws.fov = ss.fov, ws
    }

    function bs(ss, ws) {
      return Array.isArray(ss) && ss.length === ws && ss.every(Number.isFinite)
    }

    function os(ss) {
      return bs(ss.position, 3) && Number.isFinite(ss.heading) && Number.isFinite(ss.pitch) && Number.isFinite(ss.fov)
    }

    function Zs(ss, ws, Gs, ns, cs) {
      for (let us = 0; us < 3; us++) cs.position[us] = ss.position[us] + (ws.position[us] - ss.position[us]) * ns;
      return cs.heading = (0, us.D)(ss.heading + Gs * ns), cs.pitch = ss.pitch + (ws.pitch - ss.pitch) * ns, cs.fov = ss.fov + (ws.fov - ss.fov) * ns, cs
    }
  },
  43255: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => ys,
      e: () => xs
    });
    var us = Gs(43252),
      ns = Gs(43236);
    const cs = us.j,
      Es = us.r,
      Ks = us.m;

    function bs(ss, ws, Gs, us) {
      return Number.isFinite(ss) ? Math.min(Gs, Math.max(ws, ss)) : us
    }

    function os(ss, ws, Gs) {
      return void 0 !== ss && Number.isFinite(ss) ? Math.min(Gs, Math.max(ws, ss)) : void 0
    }

    function Zs(ss) {
      const ws = us.q.maxCoordinate;
      return [Math.min(ws, Math.max(-ws, ss[0])), Math.min(ws, Math.max(-ws, ss[1])), Math.min(ws, Math.max(-ws, ss[2]))]
    }

    function Us(ss) {
      return "string" === typeof ss ? ss : (0, ns.o)(ss, 3) ? Zs(ss) : void 0
    }
    const Ps = new RegExp(us.v);

    function xs(ss) {
      return "string" === typeof ss && Ps.test(ss)
    }

    function qs(ss) {
      const ws = [];
      if (!Array.isArray(ss)) return ws;
      for (const Gs of ss.slice(0, us.q.maxFrameTargets)) {
        const ss = Us(Gs);
        void 0 === ss || "string" === typeof ss && !xs(ss) || ws.push(ss)
      }
      return ws
    }

    function ks(ss) {
      if (!(0, ns.o)(ss, 3)) return;
      const ws = Math.max(Math.abs(ss[0]), Math.abs(ss[1]), Math.abs(ss[2])),
        Gs = Math.hypot(ss[0] / ws, ss[1] / ws, ss[2] / ws);
      return 0 === ws || ws * Gs < us.q.minDirectionLength ? void 0 : [ss[0] / ws / Gs, ss[1] / ws / Gs, ss[2] / ws / Gs]
    }

    function Qs(ss) {
      if (void 0 !== ss) return "string" === typeof ss ? cs.includes(ss) ? ss : void 0 : (0, ns.o)(ss, 4) ? [bs(ss[0], 0, 1, 0), bs(ss[1], us.q.minEasingY, us.q.maxEasingY, 0), bs(ss[2], 0, 1, 1), bs(ss[3], us.q.minEasingY, us.q.maxEasingY, 1)] : "linear"
    }

    function Ms(ss) {
      if (ss) return {
        maxYaw: bs(ss.maxYaw, 0, us.q.maxPlayerLook, 0),
        maxPitch: bs(ss.maxPitch, 0, us.q.maxPlayerLook, 0),
        returnMs: os(ss.returnMs, 0, us.q.maxReturnMs)
      }
    }
    const ls = new RegExp(us.e);

    function Cs(ss) {
      var ws;
      if ("object" !== typeof ss || null === ss) return;
      const Gs = us.q.maxTransitionMs,
        ns = us.q.minTransitionFadeMs;
      return {
        colour: "string" === typeof ss.colour && ls.test(ss.colour) ? ss.colour : us.f,
        outMs: bs(ss.outMs, ns, Gs, ns),
        holdMs: bs(null !== (ws = ss.holdMs) && void 0 !== ws ? ws : 0, 0, Gs, 0),
        inMs: bs(ss.inMs, ns, Gs, ns)
      }
    }

    function ms(ss) {
      return !0 === ss || void 0
    }

    function gs(ss) {
      if ("object" !== typeof ss || null === ss) return !1;
      const ws = ss.lookAt;
      return Number.isFinite(ss.timeMs) && (0, ns.o)(ss.position, 3) && (void 0 === ws || "string" === typeof ws || (0, ns.o)(ws, 3))
    }

    function rs(ss) {
      return {
        ...ss,
        timeMs: bs(ss.timeMs, 0, us.q.maxPathMs, 0),
        position: Zs(ss.position),
        lookAt: Us(ss.lookAt),
        lookDirection: ks(ss.lookDirection),
        fov: os(ss.fov, us.q.minFov, us.q.maxFov),
        easing: Qs(ss.easing)
      }
    }

    function Ds(ss) {
      const ws = [];
      if (!Array.isArray(ss)) return ws;
      for (const Gs of ss.slice(0, us.q.maxKeyframes)) {
        if (!gs(Gs)) continue;
        const ss = rs(Gs);
        (0 === ws.length || ss.timeMs > ws[ws.length - 1].timeMs) && ws.push(ss)
      }
      return ws
    }

    function ys(ss) {
      if ("object" !== typeof ss || null === ss) return {
        mode: "default"
      };
      const ws = {
          blendInMs: os(ss.blendInMs, 0, us.q.maxBlendInMs),
          blendEasing: Qs(ss.blendEasing),
          transition: Cs(ss.transition),
          letterbox: ms(ss.letterbox),
          hideHud: ms(ss.hideHud)
        },
        Gs = {
          mode: "default",
          ...ws
        };
      if ("default" === ss.mode || "fixed" === ss.mode && !(0, ns.o)(ss.position, 3)) return Gs;
      const cs = {
        ...ws,
        fov: os(ss.fov, us.q.minFov, us.q.maxFov),
        playerFacing: (Ps = ss.playerFacing, Es.includes(Ps) ? Ps : void 0),
        playerLook: Ms(ss.playerLook)
      };
      var Ps, xs, ls;
      switch (ss.mode) {
        case "fixed":
          return {
            ...ss, ...cs, position: Zs(ss.position), lookAt: Us(ss.lookAt), lookDirection: ks(ss.lookDirection)
          };
        case "follow":
          return {
            ...ss, ...cs, target: "string" === typeof ss.target ? ss.target : void 0, anchor: (ls = ss.anchor, Ks.includes(ls) ? ls : void 0), lookAt: Us(ss.lookAt), offset: (xs = ss.offset, Array.isArray(xs) ? [bs(xs[0], -us.q.maxOffset, us.q.maxOffset, 0), bs(xs[1], -us.q.maxOffset, us.q.maxOffset, 0), bs(xs[2], -us.q.maxOffset, us.q.maxOffset, 0)] : [0, 0, 0]), lookDirection: ks(ss.lookDirection), smoothMs: os(ss.smoothMs, 0, us.q.maxSmoothMs)
          };
        case "path":
          return {
            ...ss, ...cs, keyframes: Ds(ss.keyframes)
          };
        case "frame":
          return {
            ...ss, ...cs, targets: qs(ss.targets), viewHeading: os(ss.viewHeading, -us.q.maxFrameHeading, us.q.maxFrameHeading), viewElevation: os(ss.viewElevation, 0, us.q.maxFrameElevation), padding: os(ss.padding, 0, us.q.maxFrameDistance), closestDistance: os(ss.closestDistance, 0, us.q.maxFrameDistance), furthestDistance: os(ss.furthestDistance, 0, us.q.maxFrameDistance), smoothMs: os(ss.smoothMs, 0, us.q.maxSmoothMs)
          };
        default:
          return Gs
      }
    }
  },
  43282: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => us
    });
    const us = {
      message: [{
        translationKey: "general:bunnyHoppingDisabled"
      }],
      timeoutLength: 2e3,
      type: "Error"
    }
  },
  43010: (ss, ws, Gs) => {
    function us(ss, ws) {
      return Number.isFinite(ss) ? ss : ws
    }
    Gs.d(ws, {
      b: () => us
    })
  },
  43190: (ss, ws, Gs) => {
    function us(ss, ws) {
      return ws.set(ss), ws
    }
    Gs.d(ws, {
      c: () => us
    })
  },
  43006: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => Es,
      g: () => Ks
    });
    var us = Gs(43010);
    const ns = "lavaEnter",
      cs = "lavaExit",
      Es = [ns, cs];
    class Ks {
      constructor(ss) {
        this.host = ss, this.primed = !1, this.bodyIn = !1, this.inSinceMs = 1 / 0, this.outSinceMs = -1 / 0, this.lastEnterMs = -1 / 0, this.exitPending = !1, this.lastJumpMs = -1 / 0, this.prevEligible = !1, this.prevVy = 0, this.prevHspeed = 0
      }
      get wantsEligible() {
        return this.bodyIn || this.exitPending
      }
      vo(ss) {
        const ws = ss.bodyInLava,
          Gs = this.prevVy,
          ns = this.prevHspeed;
        this.prevVy = (0, us.b)(ss.VV, 0), this.prevHspeed = (0, us.b)(ss.hspeed, 0);
        const Es = this.prevEligible;
        this.prevEligible = ss.eligible, this.primed || (this.primed = !0, this.bodyIn = ws, this.inSinceMs = ws ? ss.nowMs : 1 / 0, this.outSinceMs = ws ? 1 / 0 : -1 / 0, this.lastJumpMs = ss.nowMs), ss.jumped && (this.lastJumpMs = ss.nowMs), ws !== this.bodyIn && (this.bodyIn = ws, ws ? this.enter(ss, Gs, ns) : (this.outSinceMs = ss.nowMs, this.exitPending = ss.eligible && Es && !ss.jumped && ss.nowMs - this.inSinceMs >= 300, this.inSinceMs = 1 / 0)), this.exitPending && (!ss.eligible || ss.jumped ? this.exitPending = !1 : ss.nowMs - this.outSinceMs >= 700 && (this.exitPending = !1, this.host.play(cs, .22, .95 + .1 * this.host.random())))
      }
      reset() {
        this.primed = !1, this.bodyIn = !1, this.inSinceMs = 1 / 0, this.outSinceMs = -1 / 0, this.lastEnterMs = -1 / 0, this.exitPending = !1, this.lastJumpMs = -1 / 0, this.prevEligible = !1, this.prevVy = 0, this.prevHspeed = 0
      }
      enter(ss, ws, Gs) {
        const cs = ss.nowMs - this.outSinceMs;
        if (this.outSinceMs = 1 / 0, this.inSinceMs = ss.nowMs, this.exitPending = !1, !ss.eligible || !(ss.nowMs - this.lastJumpMs >= 1e3) || !(cs >= 1e3) || !(ss.nowMs - this.lastEnterMs >= 1e3)) return;
        this.lastEnterMs = ss.nowMs;
        const Es = Math.max(-Math.min((0, us.b)(ss.VV, ws), ws), .5 * Math.max((0, us.b)(ss.hspeed, Gs), Gs)),
          Ks = Math.min(1, Math.max(0, (0, us.b)(Es, 0) / 15));
        this.host.play(ns, .3 + (.55 - .3) * Ks, .95 + .1 * this.host.random())
      }
    }
  },
  43016: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => cs
    });
    var us = Gs(43006),
      ns = Gs(43018);
    const cs = [...us.e, ...ns.g]
  },
  43181: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => Es
    });
    var us = Gs(3961),
      ns = Gs.n(us);
    const cs = [1, 1, 1];

    function Es(ss) {
      if (!ss) return [...cs];
      try {
        const [ws, Gs, us] = ns()(ss).rgb().array();
        return [ws / 255, Gs / 255, us / 255]
      } catch (ws) {
        return console.warn(`Invalid groundArrowPath colour "${ss}":`, ws), [...cs]
      }
    }
  },
  43278: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => Ks,
      i: () => os,
      k: () => bs
    });
    var us = Gs(908),
      ns = Gs(5290);
    const cs = /\/textures\/skyBoxes\/(space_blue|space_lightblue|space_red_2|space_white)\/(_[np][xyz]\.jpg)$/,
      Es = 512;

    function Ks(ss) {
      var ws;
      const Gs = Math.min(screen.width, screen.height) * (null !== (ws = (0, us.e)()) && void 0 !== ws ? ws : (0, ns.l)());
      return Math.max(window.innerHeight * (0, ns.l)(), Gs) / (0, ns.n)(ss)
    }

    function bs(ss, ws, Gs) {
      return ws / (2 * Math.tan(Gs / 2)) > Es ? ss : os(ss)
    }

    function os(ss) {
      return ss.map((ss => ss.replace(cs, "/textures/skyBoxes/$1/1024/$2")))
    }
  },
  43018: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => Zs,
      g: () => Us,
      j: () => Ps
    });
    var us = Gs(43010);
    const ns = "waterEnter",
      cs = "waterDive",
      Es = "waterSwim",
      Ks = "waterUnder",
      bs = "waterMove",
      os = "waterBubble",
      Zs = [Ks, bs],
      Us = [ns, cs, Es, os, ...Zs];
    class Ps {
      constructor(ss) {
        this.host = ss, this.primed = !1, this.bodyIn = !1, this.eyeIn = !1, this.outSinceMs = -1 / 0, this.outY = 0, this.outPeak = -1 / 0, this.outLanded = !1, this.floorMs = -1 / 0, this.floorY = 0, this.lastSplashMs = -1 / 0, this.swum = 0, this.eyeOutSinceMs = -1 / 0, this.eyeInSinceMs = 1 / 0, this.looping = !1, this.loopQuietSinceMs = 1 / 0, this.speed = 0, this.speedMs = -1 / 0, this.moveLevel = 0, this.moveMs = -1 / 0, this.nextBubbleMs = 1 / 0, this.prevHspeed = 0
      }
      vo(ss) {
        const ws = ss.eligible && ss.bodyInWater,
          Gs = ss.eligible && ss.eyeInWater;
        this.primed || (this.primed = !0, this.bodyIn = ws, this.outSinceMs = ws ? 1 / 0 : -1 / 0, this.left(ss.y, !1)), ws !== this.bodyIn ? (this.bodyIn = ws, ws ? this.enter(ss) : (this.outSinceMs = ss.nowMs, this.left(ss.y, ss.onGround || ss.nowMs - this.floorMs <= 500 && ss.y - this.floorY <= 1.5))) : ws || (ss.jumped && this.left(ss.y, !1), ss.y > this.outPeak && (this.outPeak = ss.y), this.outLanded ||= ss.onGround), ws && ss.onGround && (this.floorMs = ss.nowMs, this.floorY = ss.y), ws && !ss.onGround && ss.hspeed >= 1 && ss.YE > 0 && (this.swum += ss.YE, this.swum >= 3 && (this.swum = 0, this.host.play(Es, .1, .9 + .2 * this.host.random()))), this.swimSpeed(ss, ws), this.eye(Gs, ws, ss.nowMs), this.prevHspeed = (0, us.b)(ss.hspeed, 0)
      }
      reset() {
        if (this.looping) {
          for (const ss of Zs) this.host.stopLoop(ss);
          this.looping = !1
        }
        this.eyeIn = !1, this.host.muffle(!1), this.primed = !1, this.bodyIn = !1, this.swum = 0, this.loopQuietSinceMs = 1 / 0, this.eyeOutSinceMs = -1 / 0, this.eyeInSinceMs = 1 / 0, this.outPeak = -1 / 0, this.outLanded = !1, this.floorMs = -1 / 0, this.speed = 0, this.speedMs = -1 / 0, this.moveLevel = 0, this.moveMs = -1 / 0, this.nextBubbleMs = 1 / 0, this.prevHspeed = 0
      }
      left(ss, ws) {
        this.outY = ss, this.outPeak = ss, this.outLanded = ws
      }
      enter(ss) {
        const ws = ss.nowMs - this.outSinceMs;
        this.outSinceMs = 1 / 0;
        const Gs = ws >= 1e3,
          us = this.outLanded || this.outPeak - this.outY >= 1;
        (Gs || us) && (this.swum = 0);
        const Es = ss.nowMs - this.lastSplashMs;
        if (ss.jumped || !Gs && !us || !(Es >= 500)) return;
        const Ks = -Math.min(ss.VV, ss.prevVy),
          bs = Gs ? Math.max(Ks, Math.min(.5 * Math.max(ss.hspeed, this.prevHspeed), 14)) : Ks;
        if (!(bs >= 2)) return;
        this.lastSplashMs = ss.nowMs;
        const os = Es >= 1e3 ? 1 : .5,
          Zs = this.host.random();
        bs >= 15 ? this.host.play(cs, os * (.35 + .25 * Math.min(1, (bs - 15) / 9)), .92 + .08 * Zs) : this.host.play(ns, os * (.1 + (bs - 2) / 13 * .3), .95 + .15 * Zs)
      }
      swimSpeed(ss, ws) {
        if (!ws && !this.eyeIn) return this.speed = 0, void(this.speedMs = ss.nowMs);
        const Gs = Math.max(ss.hspeed, .5 * Math.abs(ss.VV)),
          us = Math.max(0, Math.min(1, (ss.nowMs - this.speedMs) / 250));
        this.speed += ((Number.isFinite(Gs) ? Gs : 0) - this.speed) * (Number.isNaN(us) ? 1 : us), this.speedMs = ss.nowMs
      }
      swimLayer(ss) {
        const ws = Math.max(0, Math.min(1, (this.speed - 1) / 4.5)),
          Gs = .16 * ws * Math.sqrt(ws),
          us = Math.abs(Gs - this.moveLevel);
        !(us >= .02 || us > 0 && (Gs <= 0 || Gs >= .16)) || ss - this.moveMs < 300 || (this.moveLevel = Gs, this.moveMs = ss, this.host.fadeLoop(bs, Gs, 300))
      }
      eye(ss, ws, Gs) {
        if (ss) {
          if (this.eyeOutSinceMs = -1 / 0, !this.eyeIn) {
            if (this.eyeInSinceMs === 1 / 0 && (this.eyeInSinceMs = Gs), !(Gs - this.eyeInSinceMs >= 200)) return;
            if (this.eyeIn = !0, this.host.muffle(!0), !this.looping) {
              for (const ss of Zs) this.host.startLoop(ss);
              this.looping = !0
            }
            this.host.fadeLoop(Ks, .06, 300), this.loopQuietSinceMs = 1 / 0, this.moveMs = -1 / 0, this.nextBubbleMs = Gs + 1500 * (1 + this.host.random())
          }
          if (this.swimLayer(Gs), Gs >= this.nextBubbleMs) {
            this.nextBubbleMs = Gs + 3e3 * (1 + 2 * this.host.random());
            const ss = .08 * (.5 + .5 * this.host.random());
            this.host.play(os, ss, .75 + .6 * this.host.random())
          }
        } else {
          if (this.eyeInSinceMs = 1 / 0, this.eyeIn) return this.eyeOutSinceMs === -1 / 0 && (this.eyeOutSinceMs = Gs), Gs - this.eyeOutSinceMs >= (ws ? 1e3 : 150) ? (this.eyeIn = !1, this.host.muffle(!1), this.host.fadeLoop(Ks, 0, 250), this.moveLevel > 0 && (this.host.fadeLoop(bs, 0, 250), this.moveLevel = 0), void(this.loopQuietSinceMs = Gs)) : void this.swimLayer(Gs);
          if (this.looping && Gs - this.loopQuietSinceMs >= 3e3) {
            for (const ss of Zs) this.host.stopLoop(ss);
            this.looping = !1, this.loopQuietSinceMs = 1 / 0
          }
        }
      }
    }
  },
  7058: (ss, ws, Gs) => {
    Gs.d(ws, {
      B: () => Os,
      C: () => Is,
      G: () => ls,
      K: () => Es,
      N: () => Ks,
      P: () => Fs,
      d: () => ys,
      g: () => ms,
      j: () => Bs,
      k: () => es,
      m: () => Ms,
      q: () => rs,
      s: () => Cs,
      t: () => gs,
      x: () => zs
    });
    var us = Gs(7064);
    const ns = {
      lockPointer: () => !1,
      unlockPointer: () => {},
      leaveGame: () => {}
    };
    let cs = ns;

    function Es(ss) {
      cs = null !== ss && void 0 !== ss ? ss : ns
    }

    function Ks() {
      return cs
    }
    const bs = new Set,
      os = new Set;
    let Zs = -1;
    const Us = new Set,
      Ps = new Set;
    let xs = 0,
      qs = 0;
    const ks = new Set,
      Qs = new Set;

    function Ms(ss) {
      return bs.add(ss), () => {
        bs.delete(ss)
      }
    }

    function ls(ss, ws) {
      for (const us of bs) try {
        us(ss)
      } catch (Gs) {
        ws(Gs)
      }
    }

    function Cs(ss) {
      return os.add(ss), () => {
        os.delete(ss)
      }
    }

    function ms(ss, ws) {
      const Gs = Zs < 0 ? 0 : ss - Zs;
      Zs = ss;
      for (const ns of os) try {
        ns(Gs)
      } catch (us) {
        ws(us)
      }
    }

    function gs(ss) {
      return Us.add(ss), () => {
        Us.delete(ss)
      }
    }

    function rs(ss) {
      return Ps.add(ss), () => {
        Ps.delete(ss)
      }
    }
    let Ds = 0;

    function ys(ss) {
      Ds += ss
    }

    function Fs() {
      const ss = Ds;
      return Ds = 0, ss
    }

    function zs(ss) {
      return ks.add(ss), () => {
        ks.delete(ss)
      }
    }

    function Os(ss) {
      return Qs.add(ss), () => {
        Qs.delete(ss)
      }
    }

    function Is() {
      xs = 0, qs = 0, Zs = -1
    }

    function es(ss, ws) {
      if ("paced" === ss) return qs += ws, null;
      if ("drawn" !== ss && "skipped" !== ss) return null;
      const Gs = ws + qs;
      return qs = 0, Gs
    }

    function Bs(ss, ws, Gs, ns) {
      const cs = (0, us.l)(ws),
        Es = ss > 0 ? performance.now() : 0;
      for (let us = 0; us < ss; us++)
        for (const ss of ks) try {
          ss()
        } catch (Ks) {
          ns(Ks)
        }
      if (ss > 0 && ys(performance.now() - Es), null !== Gs) {
        for (const ss of Us) try {
          ss(Gs)
        } catch (Ks) {
          ns(Ks)
        }
        xs += Gs
      }
      if ("drawn" === ws) {
        const ss = xs;
        xs = 0;
        for (const ws of Ps) try {
          ws(ss)
        } catch (Ks) {
          ns(Ks)
        }
      }
      for (const us of Qs) try {
        us(ss, cs)
      } catch (Ks) {
        ns(Ks)
      }
    }
  },
  7083: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => bs,
      e: () => cs,
      i: () => Ks
    });
    var us = Gs(3853),
      ns = Gs(7089);

    function cs(ss) {
      let {
        action: ws,
        flags: Gs
      } = ss;
      return "mid-fire" === ws && 0 !== (Gs & us.e.AltLeftClick)
    }
    const Es = new Set;

    function Ks(ss) {
      return Es.add(ss), () => {
        Es.delete(ss)
      }
    }

    function bs(ss) {
      const ws = ns.b[255 & ss];
      if (void 0 === ws) return;
      const Gs = ss >>> 8 & 255,
        cs = {
          action: ws,
          down: 0 !== (Gs & us.e.Down),
          flags: Gs,
          press: ss >>> 16
        };
      for (const us of Es) us(cs)
    }
  },
  7089: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => ns,
      d: () => cs,
      f: () => Es,
      h: () => us,
      j: () => Ks
    });
    const us = {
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
      ns = ["forward", "backward", "left", "right", "sprint", "jump", "crouch", "primary-fire", "alt-fire", "SpecialAction1", "SpecialAction2", "ReloadGun", "DropItem", "mid-fire", "Zoom", "SwapCameraZoom", "OpenInventory", "OpenLobbyLeaderboard", "OpenShop", "OpenCharacterCustomization", "OpenSettings", "OpenInviteLink", "OpenTasksAndLeaderboard", "OpenCodeEditor", "OpenEmoteWheel", "HideUi", "ShowDebugOverlay", "HotBarSlot1", "HotBarSlot2", "HotBarSlot3", "HotBarSlot4", "HotBarSlot5", "HotBarSlot6", "HotBarSlot7", "HotBarSlot8", "HotBarSlot9", "HotBarSlot10", "toggleFreeCam", "freeCamForward", "freeCamBackward", "freeCamLeft", "freeCamRight", "freeCamUp", "freeCamDown", "recordGame", "recordClip", "replayViewerOpen", "replayPlayPause", "replaySkipBack", "replaySkipForward", "replayChangeCameraMode", "replayLoad", "replaySave", "replaySaveAs", "replayExit", "replaySpeedUp", "replaySpeedDown", "replayTimelineZoomIn", "replayTimelineZoomOut", "replayRecordKeyframe", "replayExportVideo", "AltHeld", "CtrlCrouch", "KeyYPressed", "KeyXPressed", "ToggleFullCoordinateOverlay", "TouchAction1", "TouchAction2", "TouchAction3", "TouchDig", "TouchHold", "TouchTap", "TouchInteract", "TouchBoost", "Custom0", "Custom1", "Custom2", "Custom3", "Custom4", "Custom5", "Custom6", "Custom7", "Custom8", "Custom9", "Custom10", "Custom11", "Custom12", "Custom13", "Custom14", "Custom15"],
      cs = {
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
      Es = {
        jump: [188],
        crouch: [189],
        SwapCameraZoom: [190],
        Zoom: [191],
        "primary-fire": [195],
        "alt-fire": [196]
      },
      Ks = [16]
  },
  7093: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => Ks,
      e: () => Es,
      f: () => os
    });
    var us = Gs(3853),
      ns = Gs(3858);
    const cs = new Set(["button", "checkbox", "color", "file", "image", "radio", "range", "reset", "submit"]);

    function Es(ss) {
      return ss instanceof HTMLElement && (!!(ss.isContentEditable || ss instanceof HTMLTextAreaElement || ss instanceof HTMLSelectElement) || ss instanceof HTMLInputElement && !cs.has(ss.type))
    }

    function Ks(ss) {
      let ws = null;
      const Gs = Gs => {
          const ns = Es(Gs);
          ns !== ws && (ws = ns, ss(us.l.UiCapture, us.D.Keyboard, 0, 0, ns ? us.D.Keyboard : 0))
        },
        ns = ss => {
          Gs(ss.target)
        },
        cs = ss => {
          Gs(ss.relatedTarget)
        },
        Ks = () => {
          Gs(document.activeElement)
        },
        bs = {
          capture: !0,
          passive: !0
        };
      return document.addEventListener("focusin", ns, bs), document.addEventListener("focusout", cs, bs), document.addEventListener("keydown", Ks, bs), Gs(document.activeElement), () => {
        document.removeEventListener("focusin", ns, bs), document.removeEventListener("focusout", cs, bs), document.removeEventListener("keydown", Ks, bs)
      }
    }
    const bs = new Map;

    function os(ss, ws) {
      var Gs;
      let us = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ui";
      bs.set(us, (null !== (Gs = bs.get(us)) && void 0 !== Gs ? Gs : 0) & ~ss | ws & ss);
      let cs = 0;
      for (const ns of bs.values()) cs |= ns;
      return (0, ns.I)(ss, cs & ss)
    }
  },
  43164: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => ns
    });
    var us = Gs(838);

    function ns(ss, ws, Gs, ns, cs, Es, Ks, bs, os, Zs, Us) {
      const Ps = us.i.zo,
        xs = cs - Gs;
      let qs = xs * (Es - ns);
      Zs.fill(0, 0, qs);
      for (let us = Math.floor((bs - 1) / Ps);
        (us + 1) * Ps > Ks; us--) {
        const ks = us * Ps;
        for (let Qs = Math.floor(Gs / Ps); Qs * Ps < cs; Qs++) {
          const Ms = Qs * Ps,
            ls = Math.max(Gs - Ms, 0),
            Cs = Math.min(cs - Ms, Ps);
          for (let cs = Math.floor(ns / Ps); cs * Ps < Es; cs++) {
            const ms = ss(Qs, us, cs);
            if (!ms) continue;
            const gs = cs * Ps,
              rs = Math.max(ns - gs, 0),
              Ds = Math.min(Es - gs, Ps),
              ys = ms.JP,
              Fs = ms.UU,
              zs = Fs.data;
            for (let ss = Math.min(bs - 1 - ks, Ps - 1); ss >= Math.max(Ks - ks, 0); ss--) {
              const us = ys[ss],
                cs = us === ws;
              if (cs || 0 !== os[us]) {
                for (let ws = ls; ws < Cs; ws++)
                  for (let Es = rs; Es < Ds; Es++) {
                    const Ks = (gs + Es - ns) * xs + Ms + ws - Gs;
                    if (0 !== Zs[Ks]) continue;
                    const bs = cs ? zs[Fs.index(ws, ss, Es)] : us;
                    0 !== os[bs] && (Zs[Ks] = bs, Us[Ks] = ks + ss, qs--)
                  }
                if (0 === qs) return
              }
            }
          }
        }
      }
    }
  },
  37001: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => cs,
      h: () => Ks,
      k: () => Es,
      n: () => ns,
      q: () => us
    });
    const us = {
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
      ns = "/textures/dayNight/sun.png",
      cs = "/textures/dayNight/moon.png",
      Es = "/textures/dayNight/stars",
      Ks = ["_px.png", "_py.png", "_pz.png", "_nx.png", "_ny.png", "_nz.png"]
  },
  42455: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => bs,
      c: () => cs,
      d: () => Ks,
      f: () => Es,
      h: () => os
    });
    const us = 64,
      ns = 8e3,
      cs = 20,
      Es = 10,
      Ks = 5e3,
      bs = Ks + 3e3;

    function os(ss, ws) {
      const Gs = JSON.stringify(ws);
      return 0 === ss.length || ss.length > us || Gs.length > ns ? (console.error(`Not sending game message ${JSON.stringify(ss.slice(0,us))}: its type must be 1-${us} characters and its data's JSON at most ${ns} (${Gs.length})`), null) : {
        Kj: ss,
        jj: Gs
      }
    }
  },
  43301: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => cs,
      g: () => Ks
    });
    var us = Gs(418),
      ns = Gs(6265);
    const cs = new Set(ns.o),
      Es = new Map;

    function Ks(ss, ws) {
      let Gs = Es.get(ws);
      void 0 === Gs && (Gs = new Map, Es.set(ws, Gs));
      let ns = Gs.get(ss);
      return void 0 === ns && (ns = `${ss}${(0,us.A)(ws)}`, Gs.set(ss, ns)), ns
    }
  },
  43252: (ss, ws, Gs) => {
    Gs.d(ws, {
      D: () => Ks,
      e: () => Us,
      f: () => Ps,
      j: () => us,
      m: () => ns,
      q: () => os,
      r: () => cs,
      v: () => Zs,
      z: () => bs
    });
    const us = ["linear", "easeIn", "easeOut", "easeInOut"],
      ns = ["feet", "eye"],
      cs = ["movement", "camera", "cursor"],
      Es = ["targets", "playerFacing", "blendInMs", "blendEasing", "transition", "letterbox", "hideHud"];

    function Ks(ss, ws) {
      return bs(ss, ws, Es)
    }

    function bs(ss, ws) {
      let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      if (ss === ws || Number.isNaN(ss) && Number.isNaN(ws)) return !0;
      if ("object" !== typeof ss || "object" !== typeof ws || null === ss || null === ws || Array.isArray(ss) !== Array.isArray(ws)) return !1;
      const us = ss,
        ns = ws;
      for (const cs of new Set([...Object.keys(us), ...Object.keys(ns)]))
        if (!Gs.includes(cs) && !bs(us[cs], ns[cs])) return !1;
      return !0
    }
    const os = {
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
      Zs = "^-[1-9][0-9]*$",
      Us = "^#[0-9a-fA-F]{6}$",
      Ps = "#000000"
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);