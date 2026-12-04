export const id = 229;
export const ids = [229];
export const modules = {
  42440: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => Ys,
      e: () => Bs
    });
    var fs = xs(41751);
    const Bs = {
        now: () => performance.now(),
        after: (ss, ds) => {
          const xs = setTimeout(ds, ss);
          return () => {
            clearTimeout(xs)
          }
        }
      },
      Gs = fs.c / fs.g * 1e3 + 200;
    class Ys {
      constructor(ss, ds, xs) {
        this.send = ss, this.isSuspended = ds, this.clock = xs, this.sentAt = [], this.er = [], this.cancelFlush = null
      }
      push(ss, ds) {
        const xs = (0, fs.h)(ss, ds);
        null !== xs && (0 !== this.er.length || this.isSuspended() || !this.canSend() ? this.er.length >= 100 ? console.warn(`Dropping game message ${JSON.stringify(ss)}: 100 are already waiting to be sent`) : (this.er.push({
          message: xs,
          heldAt: this.clock.now()
        }), this.scheduleFlush()) : this.sendNow(xs))
      }
      clear() {
        this.er.length = 0, null !== this.cancelFlush && (this.cancelFlush(), this.cancelFlush = null)
      }
      canSend() {
        return this.sentAt.length < fs.c || this.clock.now() - this.sentAt[0] >= Gs
      }
      sendNow(ss) {
        this.sentAt.push(this.clock.now()), this.sentAt.length > fs.c && this.sentAt.shift(), this.send(ss)
      }
      dropIfExpired() {
        if (0 === this.er.length || this.clock.now() - this.er[0].heldAt <= fs.d) return;
        const ss = this.er.map((ss => {
          let {
            message: ds
          } = ss;
          return ds.yY
        }));
        this.er.length = 0, console.warn(`Dropping ${ss.length} game messages, the oldest held over ${fs.d} ms: ${JSON.stringify(ss)}`)
      }
      scheduleFlush() {
        if (null !== this.cancelFlush) return;
        const ss = this.isSuspended() ? 250 : this.sentAt[0] + Gs - this.clock.now();
        this.cancelFlush = this.clock.after(ss, (() => {
          for (this.cancelFlush = null, this.dropIfExpired(); this.er.length > 0 && !this.isSuspended() && this.canSend();) {
            const ss = this.er[0];
            this.er.shift(), this.sendNow(ss.message)
          }
          this.er.length > 0 && this.scheduleFlush()
        }))
      }
    }
  },
  41991: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => Gs,
      e: () => Bs
    });
    const fs = new Map;

    function Bs(ss, ds) {
      fs.set(ss, ds)
    }

    function Gs(ss) {
      return ss ? fs.get(ss) : void 0
    }
  },
  43138: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => Bs
    });
    var fs = xs(41465);

    function Bs(ss, ds, xs) {
      var Bs, Gs, Ys, Xs, rs, Es, qs;
      const Ns = (0, fs.c)(ss, ds, xs[0], xs[1], xs[2]),
        Ks = Ns ? null !== (Bs = Ns.textCell) && void 0 !== Bs ? Bs : Ns.rect.anchor : xs,
        ws = ds(Ks[0], Ks[1], Ks[2]);
      return {
        pos: [xs[0], xs[1], xs[2]],
        noticeboardSpan: Ns && {
          width: Ns.rect.width,
          height: Ns.rect.height
        },
        text: null !== (Gs = null === ws || void 0 === ws || null === (Ys = ws.persisted) || void 0 === Ys || null === (Xs = Ys.shared) || void 0 === Xs ? void 0 : Xs.text) && void 0 !== Gs ? Gs : "",
        textSize: null !== (rs = null === ws || void 0 === ws || null === (Es = ws.persisted) || void 0 === Es || null === (qs = Es.shared) || void 0 === qs ? void 0 : qs.textSize) && void 0 !== rs ? rs : null
      }
    }
  },
  41790: (ss, ds, xs) => {
    function fs(ss) {
      switch (ss.kind) {
        case void 0:
        case "flatEmissive":
          return !1;
        case "chevronPath":
        case "furnaceFire":
          return !0
      }
    }
    xs.d(ds, {
      c: () => Bs,
      g: () => Gs,
      h: () => fs
    });
    const Bs = 4,
      Gs = 3
  },
  42502: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => Bs,
      f: () => Gs
    });
    var fs = xs(456);
    const Bs = new Set(["bedwars", "bridgeBattle", "buildAFactory2", "carDash", "classic", "clutch", "containmentBreach", "cooking", "defusal", "frontline", "goalRush", "greenville", "hideseek", "luckyBedwars", "murderMystery", "ninetyNineNights", "oneBlock", "plots", "pvpCiv", "secretSanta", "shooting", "skyIslands", "skyblock", "snowballForts", "tsunami"]);
    class Gs {
      constructor(ss) {
        this.importGame = ss, this.loads = new Map, this.loaded = new Map
      }
      load(ss) {
        const ds = (0, fs.rc)(ss);
        if (!Bs.has(ds)) return Promise.resolve(void 0);
        let xs = this.loads.get(ds);
        return xs || (xs = this.importGame(ds).then((ss => {
          const xs = ss.default;
          if ("function" !== typeof xs) throw new Error(`${ds}'s client code has no default-exported factory`);
          return this.loaded.set(ds, xs), xs
        })).catch((ss => {
          throw this.loads.delete(ds), ss
        })), this.loads.set(ds, xs)), xs
      }
      loadedFactory(ss) {
        const ds = (0, fs.rc)(ss);
        if (!Bs.has(ds)) return;
        const xs = this.loaded.get(ds);
        if (!xs) throw new Error(`${ds}'s client code started before it loaded`);
        return xs
      }
    }
  },
  42493: (ss, ds, xs) => {
    function fs(ss, ds) {
      return Object.values({
        ...ss,
        ...ds
      }).filter((ss => null !== ss))
    }
    xs.d(ds, {
      c: () => fs
    })
  },
  43143: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => Ys
    });
    var fs = xs(11457),
      Bs = xs(36692),
      Gs = xs(5161);

    function Ys(ss) {
      if (ss === fs.d) return 0;
      const ds = (0, Gs.b)(ss);
      if (void 0 !== ds && ds <= Bs.MAX_BLOCK_ID) return ds;
      const xs = (0, Gs.b)(ss.split("|")[0]);
      if (void 0 !== xs && xs <= Bs.MAX_BLOCK_ID && (0, Bs.rootMetaDescOf)(xs) === ss) return xs;
      throw new Error(`Invalid block name. You sent ${ss}. The only valid block names are 'Air' and those contained within the blockMetadata.ts file`)
    }
  },
  42542: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => Bs
    });
    var fs = xs(16);
    class Bs {
      constructor(ss) {
        this.screen = ss, this.hidesHud = !1
      }
      show(ss, ds) {
        this.screen.setFade(ss.colour, ss.alpha), this.screen.setLetterbox(!0 === ds.letterbox, ss.alpha < 1), this.setHudHidden(!0 === ds.hideHud)
      }
      clear() {
        this.screen.clear(), this.setHudHidden(!1)
      }
      setHudHidden(ss) {
        this.hidesHud !== ss && (this.hidesHud = ss, fs.c.set({
          isUiHiddenByCamera: ss
        }))
      }
    }
  },
  42533: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => Gs,
      e: () => Bs
    });
    var fs = xs(39868);

    function Bs(ss) {
      var ds;
      const xs = "default" === ss.mode ? "movement" : null !== (ds = ss.playerFacing) && void 0 !== ds ? ds : "movement";
      return "cursor" === xs ? {
        facing: xs,
        mouseTurns: null
      } : {
        facing: xs,
        mouseTurns: "default" !== ss.mode && void 0 !== ss.playerLook ? "look" : "view"
      }
    }

    function Gs(ss, ds, xs, Bs, Gs, Ys) {
      return Ys.bD = 0, Ys.zD = 0, Ys.pointedAt = void 0, void 0 !== Bs ? Gs ? (Ys.pointedAt = Bs, ss) : (0, fs.r)(Bs.heading) : Gs ? (Ys.bD = ds, Ys.zD = xs, ss) : (0, fs.r)(ss + ds)
    }
  },
  42521: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => ns
    });
    var fs = xs(42528),
      Bs = xs(39868),
      Gs = xs(40159);

    function Ys(ss, ds, xs, fs) {
      if (!(fs > 0)) return ds;
      const Bs = ds > ss ? Math.min(ds, ss + xs / fs) : Math.max(ds, ss - xs / fs);
      return Math.abs(ds - Bs) < 1e-9 ? ds : Bs
    }
    class Xs {
      constructor() {
        this.phase = null, this.outMs = 0, this.holdMs = 0, this.inMs = 0, this.mD = 0, this.sinceTurnMs = 1 / 0, this.clearMs = 1 / 0, this.waiting = null, this.screen = {
          colour: fs.h,
          alpha: 0
        }
      }
      getScreen() {
        return this.screen
      }
      fadeOut(ss) {
        !this.isGoingOut() && this.sinceTurnMs < fs.o.minFadeTurnMs ? this.waiting = {
          turn: "out",
          transition: ss
        } : (this.waiting = null, this.startOut(ss))
      }
      fadeIn(ss) {
        this.isGoingOut() ? this.sinceTurnMs < fs.o.minFadeTurnMs ? this.waiting = {
          turn: "in",
          minMs: ss
        } : (this.waiting = null, this.startIn(ss)) : this.waiting = null
      }
      advance(ss) {
        const ds = this.waiting;
        if (null === ds) return this.step(ss);
        const xs = fs.o.minFadeTurnMs - this.sinceTurnMs;
        if (xs > ss) return this.step(ss);
        const Bs = this.step(xs);
        return this.waiting = null, "out" === ds.turn ? this.startOut(ds.transition) : this.startIn(ds.minMs), this.step(ss - xs) || Bs
      }
      isGoingOut() {
        return "out" === this.phase || "hold" === this.phase
      }
      startOut(ss) {
        ("in" === this.phase || null === this.phase && this.clearMs < fs.o.minFadeTurnMs) && (this.sinceTurnMs = 0), this.phase = "out", 0 === this.screen.alpha && (this.screen.colour = ss.colour), this.outMs = ss.outMs, this.holdMs = ss.holdMs, this.inMs = ss.inMs
      }
      startIn(ss) {
        this.isGoingOut() && (this.sinceTurnMs = 0), this.phase = "in", this.inMs = Math.max(ss, this.inMs)
      }
      step(ss) {
        const ds = this.screen;
        this.sinceTurnMs += ss, null === this.phase && (this.clearMs += ss);
        let xs = !1,
          Bs = ss;
        if ("out" === this.phase) {
          const fs = (1 - ds.alpha) * this.outMs;
          if (ds.alpha = Ys(ds.alpha, 1, ss, this.outMs), ds.alpha < 1) return !1;
          this.phase = "hold", this.mD = 0, Bs = Math.max(0, ss - fs), xs = !0
        }
        let Gs = ss;
        if ("hold" === this.phase) {
          this.mD += Bs;
          const ss = Math.min(this.mD - this.holdMs, this.sinceTurnMs - fs.o.minFadeTurnMs);
          if (ss < 0 || xs) return xs;
          this.phase = "in", this.sinceTurnMs = ss, Gs = ss
        }
        return "in" === this.phase && (ds.alpha = Ys(ds.alpha, 0, Gs, this.inMs), ds.alpha <= 0 && (this.phase = null, this.clearMs = 0)), xs
      }
    }
    var rs = xs(42507),
      Es = xs(42531),
      qs = xs(2304),
      Ns = xs(39772);

    function Ks(ss, ds) {
      for (let xs = 0; xs < ds.length; xs++) ds[xs] = ss[xs]
    }

    function ws(ss, ds) {
      var xs;
      return null !== (xs = ss.fov) && void 0 !== xs ? xs : ds.getDefaultFov()
    }

    function Ls(ss, ds, xs, fs, Bs) {
      const Gs = 2 / fs,
        Ys = Math.exp(-Gs * Bs);
      for (let Xs = 0; Xs < ss.length; Xs++) {
        const fs = ss[Xs] - xs[Xs],
          rs = (ds[Xs] + Gs * fs) * Bs;
        ss[Xs] = xs[Xs] + (fs + rs) * Ys, ds[Xs] = (ds[Xs] - Gs * rs) * Ys
      }
    }
    class Vs {
      constructor(ss, ds, xs, fs) {
        var Gs, Ys, Xs, rs, Es;
        this.settings = ss, this.mE = ds, this.targets = xs, this.base = void 0, this.closestDistance = void 0, this.furthestDistance = void 0, this.goal = void 0, this.framedTargets = !1, this.smoothed = [0, 0, 0, 0, 0, 0], this.RL = [0, 0, 0, 0, 0, 0], this.started = !1, this.angles = {
          heading: 0,
          pitch: 0
        }, this.points = [], this.forward = [0, 0, 0], this.base = {
          heading: (0, Bs.r)((0, qs.o)(null !== (Gs = ss.viewHeading) && void 0 !== Gs ? Gs : 0)),
          pitch: (0, Bs.f)((0, qs.o)(null !== (Ys = ss.viewElevation) && void 0 !== Ys ? Ys : 45))
        }, this.closestDistance = null !== (Xs = ss.closestDistance) && void 0 !== Xs ? Xs : Math.min(6, null !== (rs = ss.furthestDistance) && void 0 !== rs ? rs : 1 / 0), this.furthestDistance = null !== (Es = ss.furthestDistance) && void 0 !== Es ? Es : Math.max(64, this.closestDistance);
        const Ns = (0, Bs.d)(this.base.heading, this.base.pitch, this.forward),
          Ks = fs.position,
          ws = this.closestDistance;
        this.goal = [Ks[0] + Ns[0] * ws, Ks[1] + Ns[1] * ws, Ks[2] + Ns[2] * ws, ws, this.base.heading, this.base.pitch]
      }
      update(ss, ds, xs) {
        var fs, Gs;
        this.placeGoal(null !== (fs = this.settings.fov) && void 0 !== fs ? fs : this.mE.getBaseFov()), this.goal[4] = (0, Bs.v)(this.smoothed[4], this.base.heading), this.goal[5] = this.base.pitch;
        const Ys = null !== (Gs = this.settings.smoothMs) && void 0 !== Gs ? Gs : 400;
        !this.started || Ys < 1 ? (Ks(this.goal, this.smoothed), this.RL.fill(0), this.started = !0) : Ls(this.smoothed, this.RL, this.goal, Ys, ss), this.angles.heading = this.smoothed[4], this.angles.pitch = (0, Bs.f)(this.smoothed[5]), ds.apply(this.angles, xs);
        const Xs = (0, Bs.d)(xs.heading, xs.pitch, this.forward);
        for (let Bs = 0; Bs < 3; Bs++) xs.position[Bs] = this.smoothed[Bs] - Xs[Bs] * this.smoothed[3];
        xs.fov = ws(this.settings, this.mE)
      }
      continueFrom(ss) {
        ss instanceof Vs && (Ks(ss.goal, this.goal), Ks(ss.smoothed, this.smoothed), Ks(ss.RL, this.RL), this.framedTargets = ss.framedTargets, this.started = ss.started)
      }
      reset() {
        this.RL.fill(0), this.started = !1
      }
      placeGoal(ss) {
        var ds;
        let xs = 0;
        for (const qs of this.settings.targets) {
          const ss = this.targets.currentAimPoint(qs);
          ss && (0, rs.h)(ss, this.pointAt(xs++))
        }
        if (xs > 0) this.framedTargets = !0;
        else if (!this.framedTargets) {
          const ss = this.targets.aimPoint(this.mE.localPlayerId);
          ss && (0, rs.h)(ss, this.pointAt(xs++))
        }
        const fs = this.goal;
        if (0 === xs) return void(fs[3] = this.withinDistances(fs[3]));
        for (let rs = 0; rs < 3; rs++) {
          let ss = 1 / 0,
            ds = -1 / 0;
          for (let fs = 0; fs < xs; fs++) ss = Math.min(ss, this.points[fs][rs]), ds = Math.max(ds, this.points[fs][rs]);
          fs[rs] = (ss + ds) / 2
        }
        let Bs = 0;
        for (let rs = 0; rs < xs; rs++) {
          const ss = this.points[rs];
          Bs = Math.max(Bs, Math.hypot(ss[0] - fs[0], ss[1] - fs[1], ss[2] - fs[2]))
        }
        const Gs = Math.tan((0, qs.o)(ss) / 2),
          Ys = Math.atan(Gs * (!0 === this.settings.letterbox ? Ns.e : 1)),
          Xs = Math.atan(Gs * this.mE.getAspectRatio()),
          Es = (Bs + (null !== (ds = this.settings.padding) && void 0 !== ds ? ds : 2)) / Math.sin(Math.min(Ys, Xs));
        fs[3] = this.withinDistances(Es)
      }
      withinDistances(ss) {
        return Math.min(this.furthestDistance, Math.max(this.closestDistance, ss))
      }
      pointAt(ss) {
        return ss === this.points.length && this.points.push([0, 0, 0]), this.points[ss]
      }
    }
    class Fs {
      constructor(ss) {
        this.limits = ss, this.yawOffset = 0, this.pitchOffset = 0, this.LL = 0, this.pointedAt = null
      }
      continueFrom(ss) {
        this.limits && (this.yawOffset = ss.yawOffset, this.pitchOffset = ss.pitchOffset, this.LL = ss.LL)
      }
      update(ss, ds) {
        const xs = this.limits;
        if (!xs) return;
        const fs = Number.isFinite(ds.bD) ? ds.bD : 0,
          Bs = Number.isFinite(ds.zD) ? ds.zD : 0;
        if (ds.pointedAt) this.LL = 0, this.pointedAt = {
          heading: ds.pointedAt.heading,
          pitch: ds.pointedAt.pitch
        };
        else if (0 !== fs || 0 !== Bs) this.LL = 0, this.yawOffset += fs, this.pitchOffset += Bs;
        else {
          const ds = Math.max(0, this.LL + ss - 200) - Math.max(0, this.LL - 200);
          if (this.LL += ss, void 0 !== xs.returnMs && ds > 0) {
            const ss = xs.returnMs > 0 ? Math.exp(-3 * ds / xs.returnMs) : 0;
            this.yawOffset *= ss, this.pitchOffset *= ss
          }
        }
        this.clampOffsets(xs)
      }
      clampOffsets(ss) {
        if (ss.maxYaw >= 180) this.yawOffset = (0, Bs.u)(0, this.yawOffset);
        else {
          const ds = (0, qs.o)(ss.maxYaw);
          this.yawOffset = Math.max(-ds, Math.min(ds, this.yawOffset))
        }
        const ds = (0, qs.o)(ss.maxPitch);
        this.pitchOffset = Math.max(-ds, Math.min(ds, this.pitchOffset))
      }
      apply(ss, ds) {
        this.pointedAt && this.limits && (this.yawOffset = (0, Bs.u)(ss.heading, this.pointedAt.heading), this.pitchOffset = this.pointedAt.pitch - ss.pitch, this.pointedAt = null, this.clampOffsets(this.limits));
        const xs = (0, Bs.f)(ss.pitch + this.pitchOffset);
        this.pitchOffset = xs - ss.pitch, ds.heading = (0, Bs.r)(ss.heading + this.yawOffset), ds.pitch = xs
      }
      unapply(ss, ds) {
        ds.heading = (0, Bs.r)(ss.heading - this.yawOffset), ds.pitch = (0, Bs.f)(ss.pitch - this.pitchOffset)
      }
    }
    const is = 1e-6;

    function Os(ss) {
      return Math.sqrt(ss[0] * ss[0] + ss[1] * ss[1] + ss[2] * ss[2])
    }

    function ps(ss, ds, xs, fs, Bs) {
      const Gs = Bs * Bs,
        Ys = Gs * Bs;
      return (2 * Ys - 3 * Gs + 1) * ss + (Ys - 2 * Gs + Bs) * ds + (-2 * Ys + 3 * Gs) * xs + (Ys - Gs) * fs
    }

    function us(ss, ds, xs, fs, Bs) {
      const Gs = Bs * Bs;
      return (6 * Gs - 6 * Bs) * ss + (3 * Gs - 4 * Bs + 1) * ds + (-6 * Gs + 6 * Bs) * xs + (3 * Gs - 2 * Bs) * fs
    }

    function gs(ss, ds) {
      const xs = ds[0] - ss[0],
        fs = ds[1] - ss[1],
        Bs = ds[2] - ss[2];
      return Math.sqrt(xs * xs + fs * fs + Bs * Bs)
    }

    function es(ss, ds, xs, fs, Bs, Gs) {
      for (let Ys = 0; Ys < 3; Ys++) Gs[Ys] = Bs ? ss[Ys] * fs : xs[Ys] - ds[Ys];
      return Bs && function(ss, ds) {
        const xs = Os(ss);
        if (xs > ds) {
          const fs = ds / xs;
          ss[0] *= fs, ss[1] *= fs, ss[2] *= fs
        }
      }(Gs, 3 * gs(ds, xs)), Gs
    }

    function Rs(ss, ds, xs, fs) {
      for (let Bs = 0; Bs < 3; Bs++) fs[Bs] = 6 * (ds[Bs] - ss[Bs]) - 2 * xs[Bs];
      if (Os(fs) < is)
        for (let Bs = 0; Bs < 3; Bs++) fs[Bs] = ds[Bs] - ss[Bs];
      return fs
    }

    function Ss(ss, ds) {
      return [2 * ds[0] - ss[0], 2 * ds[1] - ss[1], 2 * ds[2] - ss[2]]
    }

    function bs(ss, ds, xs, fs, Bs, Gs, Ys) {
      if (!Gs && !Ys) return 0;
      const Xs = Gs ? ss : 2 * ds - xs,
        rs = Ys ? xs : 2 * ds - ss,
        Es = Gs ? fs : Bs,
        qs = Ys ? Bs : fs,
        Ns = (ds - Xs) / Es,
        Ks = (rs - ds) / qs;
      if (Ns * Ks <= 0) return 0;
      const ws = (rs - Xs) / (Es + qs),
        Ls = 3 * Math.min(Math.abs(Ns), Math.abs(Ks));
      return Math.max(-Ls, Math.min(Ls, ws))
    }

    function Ws(ss, ds, xs, fs, Bs, Gs, Ys) {
      const {
        u: Xs,
        segmentMs: rs
      } = ss;
      if (!ss.curved) return xs + (fs - xs) * Xs;
      return ps(xs, bs(ds, xs, fs, ss.beforeMs, rs, Gs, !0) * rs, fs, bs(xs, fs, Bs, rs, ss.afterMs, !0, Ys) * rs, Xs)
    }

    function cs(ss) {
      return Math.abs(ss.pitch) >= Bs.c
    }
    class Hs {
      constructor(ss, ds, xs, fs, Bs) {
        this.nodes = ss, this.prevNodes = xs, this.nextNodes = fs, this.tangents = void 0, this.derivative = [0, 0, 0], this.beforeAngles = {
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
        }, this.tangents = ss.map(((ss, xs) => this.nodeTangent(ds, Bs, xs)))
      }
      sample(ss, ds, xs) {
        const {
          index: fs,
          toIndex: Gs,
          segmentMs: Ys,
          curved: Xs
        } = ss, rs = this.fromAngles, Es = this.toAngles, qs = this.nodeAngles(fs, xs.position, ds, rs), Ns = this.nodeAngles(Gs, xs.position, ds, Es);
        if (Ys > 0 && "aim" !== qs && "aim" !== Ns && this.liveTangent(ss, rs)) return xs.heading = (0, Bs.r)(rs.heading), void(xs.pitch = rs.pitch);
        if ("none" === qs && "none" === Ns) return;
        !Xs && Ys > 0 && ("tangent" === qs && this.liveTangent(ss, rs), "tangent" === Ns && this.liveTangent(ss, Es)), "none" === qs ? (0, Bs.i)(Es, rs) : "none" === Ns && (0, Bs.i)(rs, Es);
        const Ks = Xs && ss.beforeIndex >= 0 && "none" !== this.nodeAngles(ss.beforeIndex, xs.position, ds, this.beforeAngles),
          ws = Xs && ss.afterIndex >= 0 && "none" !== this.nodeAngles(ss.afterIndex, xs.position, ds, this.afterAngles),
          Ls = (0, Bs.v)(rs.heading, Es.heading),
          Vs = Ws(ss, Ks ? (0, Bs.v)(rs.heading, this.beforeAngles.heading) : 0, rs.heading, Ls, ws ? (0, Bs.v)(Ls, this.afterAngles.heading) : 0, Ks, ws);
        xs.heading = (0, Bs.r)(Vs), xs.pitch = (0, Bs.f)(Ws(ss, this.beforeAngles.pitch, rs.pitch, Es.pitch, this.afterAngles.pitch, Ks, ws))
      }
      nodeAngles(ss, ds, xs, fs) {
        const Bs = this.rawNodeAngles(ss, ds, xs, fs);
        return "none" !== Bs && cs(fs) && !this.borrowHeading(this.prevNodes[ss], ds, xs, fs) && this.borrowHeading(this.nextNodes[ss], ds, xs, fs), Bs
      }
      borrowHeading(ss, ds, xs, fs) {
        const Bs = this.borrowedAngles;
        return !(ss < 0 || "none" === this.rawNodeAngles(ss, ds, xs, Bs) || cs(Bs)) && (fs.heading = Bs.heading, !0)
      }
      rawNodeAngles(ss, ds, xs, fs) {
        const Gs = this.nodes[ss].keyframe;
        if (Gs.lookDirection) return (0, Bs.j)(Gs.lookDirection, fs), "aim";
        if (void 0 !== Gs.lookAt) {
          const ss = xs(Gs.lookAt);
          if (ss) return (0, Bs.p)(ds, ss, fs), "aim"
        }
        const Ys = this.tangents[ss];
        return Ys ? ((0, Bs.i)(Ys, fs), "tangent") : "none"
      }
      liveTangent(ss, ds) {
        const xs = this.nodes[ss.index].position,
          fs = this.nodes[ss.toIndex].position,
          Gs = this.derivative;
        for (let Bs = 0; Bs < 3; Bs++) Gs[Bs] = us(xs[Bs], ss.fromTangent[Bs], fs[Bs], ss.toTangent[Bs], ss.u);
        return Os(Gs) > 1e-9 ? ((0, Bs.j)(Gs, ds), !0) : !(gs(xs, fs) < is) && ((0, Bs.j)(Rs(xs, fs, ss.u < .5 ? ss.toTangent : ss.fromTangent, Gs), ds), !0)
      }
      nodeTangent(ss, ds, xs) {
        var fs;
        const Gs = ss[xs];
        if (Os(Gs) > 1e-9) return (0, Bs.j)(Gs, {
          heading: 0,
          pitch: 0
        });
        const Ys = null !== (fs = this.restDirectionTo(xs, xs + 1, ss, ds)) && void 0 !== fs ? fs : this.restDirectionTo(xs, xs - 1, ss, ds);
        return Ys ? (0, Bs.j)(Ys, {
          heading: 0,
          pitch: 0
        }) : null
      }
      restDirectionTo(ss, ds, xs, fs) {
        const Bs = this.nodes[ss],
          Gs = this.nodes[ds];
        if (!Gs || gs(Bs.position, Gs.position) < is) return null;
        const [Ys, Xs] = ds > ss ? [Bs, Gs] : [Gs, Bs], rs = es(xs[ds], Ys.position, Xs.position, Xs.timeMs - Ys.timeMs, fs, [0, 0, 0]);
        return Rs(Ys.position, Xs.position, rs, [0, 0, 0])
      }
    }

    function vs(ss, ds) {
      const xs = ss.lookDirection || ds.lookDirection ? function(ss, ds) {
        if (!ss || !ds) return ss === ds;
        const xs = Os(ss),
          fs = Os(ds);
        return Math.hypot(ss[0] / xs - ds[0] / fs, ss[1] / xs - ds[1] / fs, ss[2] / xs - ds[2] / fs) < is
      }(ss.lookDirection, ds.lookDirection) : (fs = ss.lookAt, Bs = ds.lookAt, "object" !== typeof fs || "object" !== typeof Bs ? fs === Bs : gs(fs, Bs) < is);
      var fs, Bs;
      return gs(ss.position, ds.position) < is && ss.fov === ds.fov && xs
    }
    class Us {
      constructor(ss, ds, xs) {
        if (this.smooth = ds, this.nodes = void 0, this.velocities = void 0, this.prevNodes = void 0, this.nextNodes = void 0, this.prevGaps = void 0, this.nextGaps = void 0, this.loopMs = void 0, this.aim = void 0, this.segment = {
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
        for (let Gs = 1; Gs < ss.length; Gs++)
          if (!(ss[Gs].timeMs > ss[Gs - 1].timeMs)) throw new Error("Camera path keyframe times must strictly increase");
        this.nodes = ss.map((ss => {
          var ds;
          return {
            timeMs: ss.timeMs,
            position: [...ss.position],
            keyframe: ss,
            easing: (0, Gs.p)(null !== (ds = ss.easing) && void 0 !== ds ? ds : "linear")
          }
        }));
        const fs = this.nodes[0],
          Bs = this.nodes[this.nodes.length - 1],
          Ys = xs && this.nodes.length > 1;
        Ys && !vs(fs.keyframe, Bs.keyframe) && this.nodes.push({
          ...fs,
          timeMs: Bs.timeMs + (Bs.timeMs - fs.timeMs) / (this.nodes.length - 1)
        }), this.loopMs = Ys ? this.nodes[this.nodes.length - 1].timeMs - fs.timeMs : 0, this.prevNodes = this.nodes.map(((ss, ds) => this.neighbour(ds, -1))), this.nextNodes = this.nodes.map(((ss, ds) => this.neighbour(ds, 1))), this.prevGaps = this.prevNodes.map(((ss, ds) => ss >= 0 ? this.gapMs(ds, -1) : 0)), this.nextGaps = this.nextNodes.map(((ss, ds) => ss >= 0 ? this.gapMs(ds, 1) : 0)), this.velocities = this.nodes.map(((ss, ds) => {
          const xs = this.prevNodes[ds],
            fs = this.nextNodes[ds];
          return function(ss, ds, xs, fs, Bs, Gs) {
            if (Gs[0] = 0, Gs[1] = 0, Gs[2] = 0, !ss && !xs) return Gs;
            const Ys = null !== ss && void 0 !== ss ? ss : Ss(null !== xs && void 0 !== xs ? xs : ds, ds),
              Xs = null !== xs && void 0 !== xs ? xs : Ss(null !== ss && void 0 !== ss ? ss : ds, ds),
              rs = ss ? fs : Bs,
              Es = xs ? Bs : fs,
              qs = gs(Ys, ds),
              Ns = gs(ds, Xs);
            if (qs < is || Ns < is) return Gs;
            const Ks = Math.sqrt(qs),
              ws = Math.sqrt(Ns),
              Ls = (Ks + ws) / (rs + Es);
            for (let Vs = 0; Vs < 3; Vs++) {
              const ss = (ds[Vs] - Ys[Vs]) / Ks - (Xs[Vs] - Ys[Vs]) / (Ks + ws) + (Xs[Vs] - ds[Vs]) / ws;
              Gs[Vs] = ss * Ls
            }
            return Gs
          }(xs >= 0 ? this.nodes[xs].position : null, ss.position, fs >= 0 ? this.nodes[fs].position : null, this.prevGaps[ds], this.nextGaps[ds], [0, 0, 0])
        })), this.aim = new Hs(this.nodes, this.velocities, this.prevNodes, this.nextNodes, ds)
      }
      sample(ss, ds, xs, fs) {
        const Bs = this.findSegment(this.pathTime(ss));
        this.samplePosition(Bs, fs.position), this.aim.sample(Bs, ds, fs);
        const {
          beforeIndex: Gs,
          afterIndex: Ys
        } = Bs;
        fs.fov = Ws(Bs, Gs >= 0 ? this.fovAt(Gs, xs) : 0, this.fovAt(Bs.index, xs), this.fovAt(Bs.toIndex, xs), Ys >= 0 ? this.fovAt(Ys, xs) : 0, Gs >= 0, Ys >= 0)
      }
      pathTime(ss) {
        const ds = this.nodes[0].timeMs;
        if (this.loopMs <= 0 || ss <= ds) return ss;
        const xs = ss - ds;
        return ds + xs - this.loopMs * Math.floor(xs / this.loopMs)
      }
      findSegment(ss) {
        const ds = this.nodes,
          xs = this.segment;
        let fs = xs.index;
        for (ss < ds[fs].timeMs && (fs = 0); fs < ds.length - 2 && ds[fs + 1].timeMs <= ss;) fs++;
        const Bs = Math.min(fs + 1, ds.length - 1),
          Ys = ds[Bs].timeMs - ds[fs].timeMs;
        return xs.index = fs, xs.toIndex = Bs, xs.segmentMs = Ys, xs.u = Ys > 0 ? (0, Gs.n)((ss - ds[fs].timeMs) / Ys, ds[fs].easing) : 1, xs.curved = this.smooth && Ys > 0, xs.beforeIndex = this.prevNodes[fs], xs.afterIndex = this.nextNodes[Bs], xs.beforeMs = this.prevGaps[fs], xs.afterMs = this.nextGaps[Bs], xs
      }
      samplePosition(ss, ds) {
        const {
          fromTangent: xs,
          toTangent: fs,
          curved: Bs
        } = ss, Gs = this.nodes[ss.index].position, Ys = this.nodes[ss.toIndex].position;
        es(this.velocities[ss.index], Gs, Ys, ss.segmentMs, Bs, xs), es(this.velocities[ss.toIndex], Gs, Ys, ss.segmentMs, Bs, fs);
        const Xs = ss.u;
        for (let rs = 0; rs < 3; rs++) ds[rs] = Bs ? ps(Gs[rs], xs[rs], Ys[rs], fs[rs], Xs) : Gs[rs] + (Ys[rs] - Gs[rs]) * Xs
      }
      fovAt(ss, ds) {
        var xs;
        return null !== (xs = this.nodes[ss].keyframe.fov) && void 0 !== xs ? xs : ds
      }
      neighbour(ss, ds) {
        const xs = this.nodes.length - 1,
          fs = ss + ds;
        return fs >= 0 && fs <= xs ? fs : this.loopMs <= 0 || xs < 2 ? -1 : fs < 0 ? xs - 1 : 1
      }
      gapMs(ss, ds) {
        const xs = this.nodes.length - 1;
        if (1 === ds) {
          const ds = ss === xs ? 0 : ss;
          return this.nodes[ds + 1].timeMs - this.nodes[ds].timeMs
        }
        const fs = 0 === ss ? xs : ss;
        return this.nodes[fs].timeMs - this.nodes[fs - 1].timeMs
      }
    }

    function Ts(ss, ds, xs) {
      return null !== xs && Number.isFinite(xs) ? (ss.set(ds, xs), xs) : ss.get(ds)
    }
    class ys {
      constructor(ss) {
        this.mE = ss, this.lastFeet = new Map, this.lastAimPoints = new Map, this.lastHeadings = new Map, this.lastPitches = new Map, this.lastLookHeadings = new Map, this.readFeet = void 0, this.readAimPoint = void 0, this.readFeet = ds => ss.getEntityPosition(ds), this.readAimPoint = ds => ss.getEntityAimPoint(ds)
      }
      aimPoint(ss) {
        return "string" !== typeof ss ? (0, rs.l)(ss, 3) ? ss : null : this.resolve(ss, this.readAimPoint, this.lastAimPoints)
      }
      currentAimPoint(ss) {
        const ds = "string" === typeof ss ? this.mE.getEntityAimPoint(ss) : ss;
        return ds && (0, rs.l)(ds, 3) ? ds : null
      }
      feetPosition(ss) {
        return this.resolve(ss, this.readFeet, this.lastFeet)
      }
      heading(ss) {
        const ds = Ts(this.lastHeadings, ss, this.mE.getEntityHeading(ss));
        return void 0 !== ds ? ds : ss === this.mE.localPlayerId ? 0 : this.heading(this.mE.localPlayerId)
      }
      pitch(ss) {
        var ds;
        return null !== (ds = Ts(this.lastPitches, ss, this.mE.getEntityPitch(ss))) && void 0 !== ds ? ds : 0
      }
      lookHeading(ss) {
        var ds;
        return null !== (ds = Ts(this.lastLookHeadings, ss, this.mE.getEntityLookHeading(ss))) && void 0 !== ds ? ds : this.heading(ss)
      }
      resolve(ss, ds, xs) {
        const fs = ds(ss);
        let Bs = xs.get(ss);
        return fs && (0, rs.l)(fs, 3) ? (Bs || (Bs = [0, 0, 0], xs.set(ss, Bs)), Bs[0] = fs[0], Bs[1] = fs[1], Bs[2] = fs[2], Bs) : Bs || (ss === this.mE.localPlayerId ? null : this.resolve(this.mE.localPlayerId, ds, xs))
      }
    }
    const Zs = 20 * Math.PI / 180,
      Cs = Math.cos(Zs);
    class As {
      constructor() {
        this.distance = -1, this.nearest = new Float64Array(8).fill(1 / 0), this.nearestDir = new Float64Array(24), this.slice = 0, this.sliceLeftMs = 50
      }
      update(ss, ds, xs, fs) {
        this.advance(fs);
        const Bs = this.slice;
        ss < ds && (ss < this.nearest[Bs] || !this.holdsAlong(Bs, xs)) && (this.nearest[Bs] = ss, this.nearestDir.set(xs, 3 * Bs));
        let Gs = Math.min(ss, ds);
        for (let rs = 0; rs < 8; rs++) this.nearest[rs] < Gs && this.holdsAlong(rs, xs) && (Gs = this.nearest[rs]);
        const Ys = this.distance,
          Xs = Ys < 0 || Gs <= Ys ? Gs : Gs + (Ys - Gs) * Math.exp(-fs / 150);
        return ds - Xs < .001 ? (this.reset(), ds) : (this.distance = Xs, Xs)
      }
      reset() {
        this.distance = -1, this.clearHold()
      }
      Xk(ss) {
        this.distance = ss.distance, this.nearest.set(ss.nearest), this.nearestDir.set(ss.nearestDir), this.slice = ss.slice, this.sliceLeftMs = ss.sliceLeftMs
      }
      clearHold() {
        this.nearest.fill(1 / 0), this.slice = 0, this.sliceLeftMs = 50
      }
      holdsAlong(ss, ds) {
        const xs = 3 * ss;
        return ds[0] * this.nearestDir[xs] + ds[1] * this.nearestDir[xs + 1] + ds[2] * this.nearestDir[xs + 2] >= Cs
      }
      advance(ss) {
        if (ss >= 400) this.clearHold();
        else
          for (this.sliceLeftMs -= ss; this.sliceLeftMs <= 0;) this.slice = (this.slice + 1) % 8, this.nearest[this.slice] = 1 / 0, this.sliceLeftMs += 50
      }
    }

    function zs(ss) {
      return {
        heading: ss.heading,
        pitch: ss.pitch
      }
    }

    function as(ss, ds) {
      Number.isFinite(ss.heading) && Number.isFinite(ss.pitch) || (0, Bs.i)(ds, ss)
    }

    function ls(ss, ds, xs, fs, Gs) {
      if (ds) return void(0, Bs.j)(ds, Gs);
      const Ys = fs.aimPoint(xs);
      Ys && (0, Bs.p)(ss, Ys, Gs)
    }
    class os {
      constructor(ss, ds, xs, fs) {
        this.settings = ss, this.mE = ds, this.targets = xs, this.base = void 0, this.base = zs(fs)
      }
      update(ss, ds, xs) {
        var fs;
        const Bs = this.settings;
        (0, rs.h)(Bs.position, xs.position), ls(Bs.position, Bs.lookDirection, null !== (fs = Bs.lookAt) && void 0 !== fs ? fs : this.mE.localPlayerId, this.targets, this.base), ds.apply(this.base, xs), xs.fov = ws(Bs, this.mE)
      }
      continueFrom(ss) {
        ss instanceof os && (0, Bs.i)(ss.base, this.base)
      }
      reset(ss) {
        as(this.base, ss)
      }
    }
    class ms {
      constructor(ss, ds, xs, fs) {
        this.settings = ss, this.mE = ds, this.targets = xs, this.base = void 0, this.goal = void 0, this.lastFeet = [0, 0, 0], this.foundFeet = !1, this.smoothed = [0, 0, 0], this.RL = [0, 0, 0], this.started = !1, this.pull = new As, this.toCamera = [0, 0, 0], this.aimOrigin = [0, 0, 0], this.eyeHeading = NaN, this.eyePitch = NaN, this.base = zs(fs), this.goal = [...fs.position]
      }
      update(ss, ds, xs) {
        var fs, Gs;
        const Ys = this.settings,
          Xs = null !== (fs = Ys.target) && void 0 !== fs ? fs : this.mE.localPlayerId,
          Es = this.targets.feetPosition(Xs),
          qs = "eye" === Ys.anchor;
        let Ns = !1;
        var Ks;
        Es && (Ns = this.foundFeet && gs(this.lastFeet, Es) > 32 + .1 * ss, (0, rs.h)(Es, this.lastFeet), this.foundFeet = !0, this.placeGoal(null !== (Ks = qs ? this.targets.aimPoint(Xs) : null) && void 0 !== Ks ? Ks : Es, Xs));
        const Vs = null !== (Gs = Ys.smoothMs) && void 0 !== Gs ? Gs : 0;
        !this.started || Vs < 1 || Ns ? ((0, rs.h)(this.goal, this.smoothed), this.RL.fill(0), this.started = !0) : Ls(this.smoothed, this.RL, this.goal, Vs, ss), Ns && this.pull.reset(), (0, rs.h)(this.smoothed, xs.position);
        const Fs = !0 === Ys.avoidTerrain ? this.pullIn(Xs, ss, xs) : 1;
        let is = this.goal;
        if ("target" === Ys.offsetSpace) is = xs.position;
        else if (Fs < 1) {
          is = this.aimOrigin;
          for (let ss = 0; ss < 3; ss++) is[ss] = xs.position[ss] + (this.goal[ss] - this.smoothed[ss]) * Fs
        }
        if (qs && !Ys.lookDirection && void 0 === Ys.lookAt) {
          const ds = this.targets.lookHeading(Xs),
            xs = this.targets.pitch(Xs),
            fs = 1 - Math.exp(-ss / 50),
            Gs = (0, Bs.r)(this.eyeHeading + (0, Bs.u)(this.eyeHeading, ds) * fs),
            Ys = this.eyePitch + (xs - this.eyePitch) * fs,
            rs = Xs !== this.mE.localPlayerId && Number.isFinite(Gs) && Number.isFinite(Ys) && !Ns;
          this.eyeHeading = rs ? Gs : (0, Bs.r)(ds), this.eyePitch = rs ? Ys : xs, this.base.heading = this.eyeHeading, this.base.pitch = this.eyePitch
        } else {
          var Os;
          this.eyeHeading = NaN, this.eyePitch = NaN, ls(is, Ys.lookDirection, null !== (Os = Ys.lookAt) && void 0 !== Os ? Os : Xs, this.targets, this.base)
        }
        ds.apply(this.base, xs), xs.fov = ws(Ys, this.mE)
      }
      continueFrom(ss) {
        ss instanceof ms && (0, fs.w)(ss.settings.target, this.settings.target) && ((0, Bs.i)(ss.base, this.base), (0, rs.h)(ss.goal, this.goal), (0, rs.h)(ss.lastFeet, this.lastFeet), this.foundFeet = ss.foundFeet, (0, rs.h)(ss.smoothed, this.smoothed), (0, rs.h)(ss.RL, this.RL), this.started = ss.started, this.eyeHeading = ss.eyeHeading, this.eyePitch = ss.eyePitch, !0 === ss.settings.avoidTerrain && this.pull.Xk(ss.pull))
      }
      reset(ss) {
        as(this.base, ss), this.RL.fill(0), this.started = !1, this.pull.reset(), this.eyeHeading = NaN, this.eyePitch = NaN
      }
      pullIn(ss, ds, xs) {
        const fs = this.targets.aimPoint(ss),
          Bs = xs.position,
          Gs = fs ? gs(fs, Bs) : NaN;
        if (!fs || !(Gs > 0)) return this.pull.reset(), 1;
        const Ys = this.toCamera;
        for (let rs = 0; rs < 3; rs++) Ys[rs] = (Bs[rs] - fs[rs]) / Gs;
        const Xs = this.pull.update(function(ss, ds, xs, fs) {
          const Bs = ss.raycastTerrain(ds, xs, fs);
          return null !== Bs && Number.isFinite(Bs) ? Math.min(fs, Math.max(0, Bs - .2)) : fs
        }(this.mE, fs, Ys, Gs), Gs, Ys, ds);
        if (Xs >= Gs) return 1;
        for (let rs = 0; rs < 3; rs++) Bs[rs] = fs[rs] + Ys[rs] * Xs;
        return Xs / Gs
      }
      placeGoal(ss, ds) {
        const xs = this.settings.offset;
        let fs = xs[0],
          Bs = xs[2];
        if ("target" === this.settings.offsetSpace) {
          const ss = this.targets.heading(ds),
            Gs = Math.cos(ss),
            Ys = Math.sin(ss);
          fs = xs[0] * Gs + xs[2] * Ys, Bs = -xs[0] * Ys + xs[2] * Gs
        }
        this.goal[0] = ss[0] + fs, this.goal[1] = ss[1] + xs[1], this.goal[2] = ss[2] + Bs
      }
    }
    class Is {
      constructor(ss, ds, xs, fs) {
        var Bs, Gs;
        this.settings = ss, this.mE = ds, this.sampler = void 0, this.base = void 0, this.resolveTarget = void 0, this.elapsedMs = 0, this.sampler = ss.keyframes.length > 0 ? new Us(ss.keyframes, null === (Bs = ss.smooth) || void 0 === Bs || Bs, null !== (Gs = ss.loop) && void 0 !== Gs && Gs) : null, this.base = (0, rs.e)(fs, (0, rs.j)()), this.resolveTarget = ss => xs.aimPoint(ss)
      }
      update(ss, ds, xs) {
        this.elapsedMs += ss;
        const fs = ws(this.settings, this.mE);
        this.sampler ? this.sampler.sample(this.elapsedMs, this.resolveTarget, fs, this.base) : this.base.fov = fs, (0, rs.h)(this.base.position, xs.position), xs.fov = this.base.fov, ds.apply(this.base, xs)
      }
      continueFrom(ss) {
        ss instanceof Is && (0, fs.w)(ss.settings.keyframes, this.settings.keyframes) && (this.elapsedMs = ss.elapsedMs, (0, rs.e)(ss.base, this.base))
      }
      reset(ss) {
        as(this.base, ss), Number.isFinite(this.elapsedMs) || (this.elapsedMs = 0)
      }
    }

    function Qs(ss, ds) {
      return (0, fs.A)(ss, ds)
    }
    class ks {
      constructor(ss, ds, xs) {
        var fs;
        this.settings = ss, this.mE = ds, this.pose = void 0, this.lastGoodPose = void 0, this.look = void 0, this.targets = void 0, this.mode = void 0, this.warnedNonFinite = !1;
        const Bs = null !== xs && xs.settings.mode === ss.mode,
          Gs = Bs ? xs.pose : ds.getDefaultPose();
        this.pose = (0, rs.e)(Gs, (0, rs.j)()), this.lastGoodPose = (0, rs.e)(Bs ? xs.lastGoodPose : Gs, (0, rs.j)()), this.look = new Fs(ss.playerLook), this.targets = null !== (fs = null === xs || void 0 === xs ? void 0 : xs.targets) && void 0 !== fs ? fs : new ys(ds);
        const Ys = (0, rs.e)(Gs, (0, rs.j)());
        Bs && xs.look.unapply(Ys, Ys), this.mode = function(ss, ds, xs, fs) {
          switch (ss.mode) {
            case "fixed":
              return new os(ss, ds, xs, fs);
            case "follow":
              return new ms(ss, ds, xs, fs);
            case "path":
              return new Is(ss, ds, xs, fs);
            case "frame":
              return new Vs(ss, ds, xs, fs)
          }
        }(ss, ds, this.targets, Ys), Bs && (this.look.continueFrom(xs.look), this.mode.continueFrom(xs.mode))
      }
      update(ss, ds) {
        return this.look.update(ss, ds), this.mode.update(ss, this.look, this.pose), (0, rs.k)(this.pose) ? (0, rs.e)(this.pose, this.lastGoodPose) : (this.warnedNonFinite || (console.warn("Scripted camera produced a non-finite pose; holding the last good one"), this.warnedNonFinite = !0), (0, rs.e)(this.lastGoodPose, this.pose), this.mode.reset((0, rs.k)(this.lastGoodPose) ? this.lastGoodPose : this.mE.getDefaultPose())), this.pose
      }
    }

    function Ps(ss) {
      return [0, 0, ss[2], ss[3]]
    }
    class ns {
      constructor(ss) {
        this.mE = ss, this.settings = {
          mode: "default"
        }, this.pending = null, this.fade = new Xs, this.shot = null, this.blend = null, this.mixed = (0, rs.j)(), this.output = (0, rs.j)(), this.hasOutput = !1, this.loadingPositions = [], this.loadingSlots = Array.from({
          length: 3
        }, (() => [0, 0, 0]))
      }
      setSettings(ss) {
        const ds = (0, Es.d)(ss);
        if ((0, fs.w)(ds, this.pending ? this.pending.settings : this.settings)) return;
        const xs = Qs(this.settings, ds);
        if (void 0 !== ds.transition && !xs) return this.pending = {
          settings: ds,
          shot: "default" === ds.mode ? null : new ks(ds, this.mE, null)
        }, void this.fade.fadeOut(ds.transition);
        const Bs = null !== this.pending;
        this.pending = null, !Bs && xs || this.fade.fadeIn(fs.o.minTransitionFadeMs), this.show(ds, !1)
      }
      show(ss, ds) {
        var xs, Bs;
        if ((0, fs.w)(ss, this.settings)) return;
        const Ys = !ds && Qs(this.settings, ss);
        this.settings = ss;
        const Xs = null !== this.blend && this.blend.elapsedMs > 0,
          Es = (0, rs.e)(this.hasOutput ? this.output : this.mE.getDefaultPose(), (0, rs.j)());
        if (this.shot = "default" === ss.mode ? null : new ks(ss, this.mE, ds ? null : this.shot), Ys) return;
        const qs = ds || !this.shot && !this.hasOutput ? 0 : null !== (xs = ss.blendInMs) && void 0 !== xs ? xs : 0;
        if (qs <= 0) return void(this.blend = null);
        const Ns = (0, Gs.p)(null !== (Bs = ss.blendEasing) && void 0 !== Bs ? Bs : "easeInOut");
        this.blend = {
          from: Es,
          fromScripted: this.hasOutput,
          headingDelta: NaN,
          elapsedMs: 0,
          durationMs: qs,
          easing: Xs ? Ps(Ns) : Ns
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
      update(ss, ds) {
        const xs = Number.isFinite(ss) && ss > 0 ? ss : 0;
        if (this.fade.advance(xs) && null !== this.pending) {
          const {
            settings: ss
          } = this.pending;
          this.pending = null, this.show(ss, !0)
        }
        this.loadingPositions.length = 0;
        const fs = this.pending;
        if (null !== fs && void 0 !== fs && fs.shot) {
          const ss = "path" === fs.settings.mode ? 0 : xs;
          this.noteLoadingPosition(fs.shot.update(ss, rs.d).position)
        }
        if (!this.isActive()) return this.hasOutput = !1, null;
        const Ys = this.shot ? this.shot.update(xs, ds) : this.mE.getDefaultPose();
        this.shot && this.noteLoadingPosition(Ys.position);
        const Xs = this.blend;
        if (!Xs) return this.writeOutput(Ys);
        Xs.elapsedMs += xs;
        const Es = Math.min(1, Xs.elapsedMs / Xs.durationMs);
        if (Xs.headingDelta = Number.isFinite(Xs.headingDelta) ? (0, Bs.v)(Xs.headingDelta, Ys.heading - Xs.from.heading) : (0, Bs.u)(Xs.from.heading, Ys.heading), (0, rs.p)(Xs.from, Ys, Xs.headingDelta, (0, Gs.n)(Es, Xs.easing), this.mixed), Es >= 1) {
          if (this.blend = null, !this.shot) return this.hasOutput = !1, null
        } else Xs.fromScripted && this.noteLoadingPosition(Xs.from.position);
        return this.writeOutput(this.mixed)
      }
      noteLoadingPosition(ss) {
        if (ss.every(Number.isFinite)) {
          const ds = this.loadingPositions;
          ds.push((0, rs.h)(ss, this.loadingSlots[ds.length]))
        }
      }
      writeOutput(ss) {
        const ds = this.output;
        (0, rs.k)(ss) ? (0, rs.e)(ss, ds) : this.hasOutput || (0, rs.e)(this.mE.getDefaultPose(), ds), ds.pitch = (0, Bs.f)(ds.pitch);
        const xs = this.mE.getDefaultFov(),
          Gs = Number.isFinite(xs) && xs > 0 && xs < 180,
          Ys = Gs ? Math.min(fs.o.minFov, xs) : fs.o.minFov,
          Xs = Gs ? Math.max(fs.o.maxFov, xs) : fs.o.maxFov;
        return ds.fov = Number.isFinite(ds.fov) ? Math.min(Xs, Math.max(Ys, ds.fov)) : Xs, this.hasOutput = !0, ds
      }
    }
  },
  42507: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => Bs,
      e: () => Xs,
      h: () => Ys,
      j: () => Gs,
      k: () => Es,
      l: () => rs,
      p: () => qs
    });
    var fs = xs(39868);
    const Bs = {
      bD: 0,
      zD: 0
    };

    function Gs() {
      return {
        position: [0, 0, 0],
        heading: 0,
        pitch: 0,
        fov: 0
      }
    }

    function Ys(ss, ds) {
      return ds[0] = ss[0], ds[1] = ss[1], ds[2] = ss[2], ds
    }

    function Xs(ss, ds) {
      return Ys(ss.position, ds.position), ds.heading = ss.heading, ds.pitch = ss.pitch, ds.fov = ss.fov, ds
    }

    function rs(ss, ds) {
      return Array.isArray(ss) && ss.length === ds && ss.every(Number.isFinite)
    }

    function Es(ss) {
      return rs(ss.position, 3) && Number.isFinite(ss.heading) && Number.isFinite(ss.pitch) && Number.isFinite(ss.fov)
    }

    function qs(ss, ds, xs, Bs, Gs) {
      for (let fs = 0; fs < 3; fs++) Gs.position[fs] = ss.position[fs] + (ds.position[fs] - ss.position[fs]) * Bs;
      return Gs.heading = (0, fs.r)(ss.heading + xs * Bs), Gs.pitch = ss.pitch + (ds.pitch - ss.pitch) * Bs, Gs.fov = ss.fov + (ds.fov - ss.fov) * Bs, Gs
    }
  },
  42531: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => Ss,
      g: () => ws
    });
    var fs = xs(42528),
      Bs = xs(42507);
    const Gs = fs.i,
      Ys = fs.r,
      Xs = fs.l;

    function rs(ss, ds, xs, fs) {
      return Number.isFinite(ss) ? Math.min(xs, Math.max(ds, ss)) : fs
    }

    function Es(ss, ds, xs) {
      return void 0 !== ss && Number.isFinite(ss) ? Math.min(xs, Math.max(ds, ss)) : void 0
    }

    function qs(ss) {
      const ds = fs.o.maxCoordinate;
      return [Math.min(ds, Math.max(-ds, ss[0])), Math.min(ds, Math.max(-ds, ss[1])), Math.min(ds, Math.max(-ds, ss[2]))]
    }

    function Ns(ss) {
      return "string" === typeof ss ? ss : (0, Bs.l)(ss, 3) ? qs(ss) : void 0
    }
    const Ks = new RegExp(fs.t);

    function ws(ss) {
      return "string" === typeof ss && Ks.test(ss)
    }

    function Ls(ss) {
      const ds = [];
      if (!Array.isArray(ss)) return ds;
      for (const xs of ss.slice(0, fs.o.maxFrameTargets)) {
        const ss = Ns(xs);
        void 0 === ss || "string" === typeof ss && !ws(ss) || ds.push(ss)
      }
      return ds
    }

    function Vs(ss) {
      if (!(0, Bs.l)(ss, 3)) return;
      const ds = Math.max(Math.abs(ss[0]), Math.abs(ss[1]), Math.abs(ss[2])),
        xs = Math.hypot(ss[0] / ds, ss[1] / ds, ss[2] / ds);
      return 0 === ds || ds * xs < fs.o.minDirectionLength ? void 0 : [ss[0] / ds / xs, ss[1] / ds / xs, ss[2] / ds / xs]
    }

    function Fs(ss) {
      if (void 0 !== ss) return "string" === typeof ss ? Gs.includes(ss) ? ss : void 0 : (0, Bs.l)(ss, 4) ? [rs(ss[0], 0, 1, 0), rs(ss[1], fs.o.minEasingY, fs.o.maxEasingY, 0), rs(ss[2], 0, 1, 1), rs(ss[3], fs.o.minEasingY, fs.o.maxEasingY, 1)] : "linear"
    }

    function is(ss) {
      if (ss) return {
        maxYaw: rs(ss.maxYaw, 0, fs.o.maxPlayerLook, 0),
        maxPitch: rs(ss.maxPitch, 0, fs.o.maxPlayerLook, 0),
        returnMs: Es(ss.returnMs, 0, fs.o.maxReturnMs)
      }
    }
    const Os = new RegExp(fs.d);

    function ps(ss) {
      var ds;
      if ("object" !== typeof ss || null === ss) return;
      const xs = fs.o.maxTransitionMs,
        Bs = fs.o.minTransitionFadeMs;
      return {
        colour: "string" === typeof ss.colour && Os.test(ss.colour) ? ss.colour : fs.h,
        outMs: rs(ss.outMs, Bs, xs, Bs),
        holdMs: rs(null !== (ds = ss.holdMs) && void 0 !== ds ? ds : 0, 0, xs, 0),
        inMs: rs(ss.inMs, Bs, xs, Bs)
      }
    }

    function us(ss) {
      return !0 === ss || void 0
    }

    function gs(ss) {
      if ("object" !== typeof ss || null === ss) return !1;
      const ds = ss.lookAt;
      return Number.isFinite(ss.timeMs) && (0, Bs.l)(ss.position, 3) && (void 0 === ds || "string" === typeof ds || (0, Bs.l)(ds, 3))
    }

    function es(ss) {
      return {
        ...ss,
        timeMs: rs(ss.timeMs, 0, fs.o.maxPathMs, 0),
        position: qs(ss.position),
        lookAt: Ns(ss.lookAt),
        lookDirection: Vs(ss.lookDirection),
        fov: Es(ss.fov, fs.o.minFov, fs.o.maxFov),
        easing: Fs(ss.easing)
      }
    }

    function Rs(ss) {
      const ds = [];
      if (!Array.isArray(ss)) return ds;
      for (const xs of ss.slice(0, fs.o.maxKeyframes)) {
        if (!gs(xs)) continue;
        const ss = es(xs);
        (0 === ds.length || ss.timeMs > ds[ds.length - 1].timeMs) && ds.push(ss)
      }
      return ds
    }

    function Ss(ss) {
      if ("object" !== typeof ss || null === ss) return {
        mode: "default"
      };
      const ds = {
          blendInMs: Es(ss.blendInMs, 0, fs.o.maxBlendInMs),
          blendEasing: Fs(ss.blendEasing),
          transition: ps(ss.transition),
          letterbox: us(ss.letterbox),
          hideHud: us(ss.hideHud)
        },
        xs = {
          mode: "default",
          ...ds
        };
      if ("default" === ss.mode || "fixed" === ss.mode && !(0, Bs.l)(ss.position, 3)) return xs;
      const Gs = {
        ...ds,
        fov: Es(ss.fov, fs.o.minFov, fs.o.maxFov),
        playerFacing: (Ks = ss.playerFacing, Ys.includes(Ks) ? Ks : void 0),
        playerLook: is(ss.playerLook)
      };
      var Ks, ws, Os;
      switch (ss.mode) {
        case "fixed":
          return {
            ...ss, ...Gs, position: qs(ss.position), lookAt: Ns(ss.lookAt), lookDirection: Vs(ss.lookDirection)
          };
        case "follow":
          return {
            ...ss, ...Gs, target: "string" === typeof ss.target ? ss.target : void 0, anchor: (Os = ss.anchor, Xs.includes(Os) ? Os : void 0), lookAt: Ns(ss.lookAt), offset: (ws = ss.offset, Array.isArray(ws) ? [rs(ws[0], -fs.o.maxOffset, fs.o.maxOffset, 0), rs(ws[1], -fs.o.maxOffset, fs.o.maxOffset, 0), rs(ws[2], -fs.o.maxOffset, fs.o.maxOffset, 0)] : [0, 0, 0]), lookDirection: Vs(ss.lookDirection), smoothMs: Es(ss.smoothMs, 0, fs.o.maxSmoothMs)
          };
        case "path":
          return {
            ...ss, ...Gs, keyframes: Rs(ss.keyframes)
          };
        case "frame":
          return {
            ...ss, ...Gs, targets: Ls(ss.targets), viewHeading: Es(ss.viewHeading, -fs.o.maxFrameHeading, fs.o.maxFrameHeading), viewElevation: Es(ss.viewElevation, 0, fs.o.maxFrameElevation), padding: Es(ss.padding, 0, fs.o.maxFrameDistance), closestDistance: Es(ss.closestDistance, 0, fs.o.maxFrameDistance), furthestDistance: Es(ss.furthestDistance, 0, fs.o.maxFrameDistance), smoothMs: Es(ss.smoothMs, 0, fs.o.maxSmoothMs)
          };
        default:
          return xs
      }
    }
  },
  42557: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => fs
    });
    const fs = {
      message: [{
        translationKey: "general:bunnyHoppingDisabled"
      }],
      timeoutLength: 2e3,
      type: "Error"
    }
  },
  42446: (ss, ds, xs) => {
    function fs(ss, ds) {
      return ds.set(ss), ds
    }
    xs.d(ds, {
      e: () => fs
    })
  },
  42442: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => Ys
    });
    var fs = xs(3903),
      Bs = xs.n(fs);
    const Gs = [1, 1, 1];

    function Ys(ss) {
      if (!ss) return [...Gs];
      try {
        const [ds, xs, fs] = Bs()(ss).rgb().array();
        return [ds / 255, xs / 255, fs / 255]
      } catch (ds) {
        return console.warn(`Invalid groundArrowPath colour "${ss}":`, ds), [...Gs]
      }
    }
  },
  42550: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => Xs,
      h: () => Es,
      l: () => rs
    });
    var fs = xs(930),
      Bs = xs(4630);
    const Gs = /\/textures\/skyBoxes\/(space_blue|space_lightblue|space_red_2|space_white)\/(_[np][xyz]\.jpg)$/,
      Ys = 512;

    function Xs(ss) {
      var ds;
      const xs = Math.min(screen.width, screen.height) * (null !== (ds = (0, fs.e)()) && void 0 !== ds ? ds : (0, Bs.j)());
      return Math.max(window.innerHeight * (0, Bs.j)(), xs) / (0, Bs.k)(ss)
    }

    function rs(ss, ds, xs) {
      return ds / (2 * Math.tan(xs / 2)) > Ys ? ss : Es(ss)
    }

    function Es(ss) {
      return ss.map((ss => ss.replace(Gs, "/textures/skyBoxes/$1/1024/$2")))
    }
  },
  42284: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => Es,
      e: () => qs,
      g: () => Ns
    });
    const fs = "waterEnter",
      Bs = "waterDive",
      Gs = "waterSwim",
      Ys = "waterUnder",
      Xs = "waterMove",
      rs = "waterBubble",
      Es = [Ys, Xs],
      qs = [fs, Bs, Gs, rs, ...Es];
    class Ns {
      constructor(ss) {
        this.host = ss, this.primed = !1, this.bodyIn = !1, this.eyeIn = !1, this.outSinceMs = -1 / 0, this.outY = 0, this.outPeak = -1 / 0, this.outLanded = !1, this.floorMs = -1 / 0, this.floorY = 0, this.lastSplashMs = -1 / 0, this.swum = 0, this.eyeOutSinceMs = -1 / 0, this.eyeInSinceMs = 1 / 0, this.looping = !1, this.loopQuietSinceMs = 1 / 0, this.speed = 0, this.speedMs = -1 / 0, this.moveLevel = 0, this.moveMs = -1 / 0, this.nextBubbleMs = 1 / 0, this.prevHspeed = 0
      }
      zE(ss) {
        const ds = ss.eligible && ss.bodyInWater,
          xs = ss.eligible && ss.eyeInWater;
        this.primed || (this.primed = !0, this.bodyIn = ds, this.outSinceMs = ds ? 1 / 0 : -1 / 0, this.left(ss.y, !1)), ds !== this.bodyIn ? (this.bodyIn = ds, ds ? this.enter(ss) : (this.outSinceMs = ss.nowMs, this.left(ss.y, ss.onGround || ss.nowMs - this.floorMs <= 500 && ss.y - this.floorY <= 1.5))) : ds || (ss.jumped && this.left(ss.y, !1), ss.y > this.outPeak && (this.outPeak = ss.y), this.outLanded ||= ss.onGround), ds && ss.onGround && (this.floorMs = ss.nowMs, this.floorY = ss.y), ds && !ss.onGround && ss.hspeed >= 1 && ss.FX > 0 && (this.swum += ss.FX, this.swum >= 3 && (this.swum = 0, this.host.play(Gs, .1, .9 + .2 * this.host.random()))), this.swimSpeed(ss, ds), this.eye(xs, ds, ss.nowMs), this.prevHspeed = Number.isFinite(ss.hspeed) ? ss.hspeed : 0
      }
      reset() {
        if (this.looping) {
          for (const ss of Es) this.host.stopLoop(ss);
          this.looping = !1
        }
        this.eyeIn = !1, this.host.muffle(!1), this.primed = !1, this.bodyIn = !1, this.swum = 0, this.loopQuietSinceMs = 1 / 0, this.eyeOutSinceMs = -1 / 0, this.eyeInSinceMs = 1 / 0, this.outPeak = -1 / 0, this.outLanded = !1, this.floorMs = -1 / 0, this.speed = 0, this.speedMs = -1 / 0, this.moveLevel = 0, this.moveMs = -1 / 0, this.nextBubbleMs = 1 / 0, this.prevHspeed = 0
      }
      left(ss, ds) {
        this.outY = ss, this.outPeak = ss, this.outLanded = ds
      }
      enter(ss) {
        const ds = ss.nowMs - this.outSinceMs;
        this.outSinceMs = 1 / 0;
        const xs = ds >= 1e3,
          Gs = this.outLanded || this.outPeak - this.outY >= 1;
        (xs || Gs) && (this.swum = 0);
        const Ys = ss.nowMs - this.lastSplashMs;
        if (ss.jumped || !xs && !Gs || !(Ys >= 500)) return;
        const Xs = -Math.min(ss.rM, ss.prevVy),
          rs = xs ? Math.max(Xs, Math.min(.5 * Math.max(ss.hspeed, this.prevHspeed), 14)) : Xs;
        if (!(rs >= 2)) return;
        this.lastSplashMs = ss.nowMs;
        const Es = Ys >= 1e3 ? 1 : .5,
          qs = this.host.random();
        rs >= 15 ? this.host.play(Bs, Es * (.35 + .25 * Math.min(1, (rs - 15) / 9)), .92 + .08 * qs) : this.host.play(fs, Es * (.1 + (rs - 2) / 13 * .3), .95 + .15 * qs)
      }
      swimSpeed(ss, ds) {
        if (!ds && !this.eyeIn) return this.speed = 0, void(this.speedMs = ss.nowMs);
        const xs = Math.max(ss.hspeed, .5 * Math.abs(ss.rM)),
          fs = Math.max(0, Math.min(1, (ss.nowMs - this.speedMs) / 250));
        this.speed += ((Number.isFinite(xs) ? xs : 0) - this.speed) * (Number.isNaN(fs) ? 1 : fs), this.speedMs = ss.nowMs
      }
      swimLayer(ss) {
        const ds = Math.max(0, Math.min(1, (this.speed - 1) / 4.5)),
          xs = .16 * ds * Math.sqrt(ds),
          fs = Math.abs(xs - this.moveLevel);
        !(fs >= .02 || fs > 0 && (xs <= 0 || xs >= .16)) || ss - this.moveMs < 300 || (this.moveLevel = xs, this.moveMs = ss, this.host.fadeLoop(Xs, xs, 300))
      }
      eye(ss, ds, xs) {
        if (ss) {
          if (this.eyeOutSinceMs = -1 / 0, !this.eyeIn) {
            if (this.eyeInSinceMs === 1 / 0 && (this.eyeInSinceMs = xs), !(xs - this.eyeInSinceMs >= 200)) return;
            if (this.eyeIn = !0, this.host.muffle(!0), !this.looping) {
              for (const ss of Es) this.host.startLoop(ss);
              this.looping = !0
            }
            this.host.fadeLoop(Ys, .06, 300), this.loopQuietSinceMs = 1 / 0, this.moveMs = -1 / 0, this.nextBubbleMs = xs + 1500 * (1 + this.host.random())
          }
          if (this.swimLayer(xs), xs >= this.nextBubbleMs) {
            this.nextBubbleMs = xs + 3e3 * (1 + 2 * this.host.random());
            const ss = .08 * (.5 + .5 * this.host.random());
            this.host.play(rs, ss, .75 + .6 * this.host.random())
          }
        } else {
          if (this.eyeInSinceMs = 1 / 0, this.eyeIn) return this.eyeOutSinceMs === -1 / 0 && (this.eyeOutSinceMs = xs), xs - this.eyeOutSinceMs >= (ds ? 1e3 : 150) ? (this.eyeIn = !1, this.host.muffle(!1), this.host.fadeLoop(Ys, 0, 250), this.moveLevel > 0 && (this.host.fadeLoop(Xs, 0, 250), this.moveLevel = 0), void(this.loopQuietSinceMs = xs)) : void this.swimLayer(xs);
          if (this.looping && xs - this.loopQuietSinceMs >= 3e3) {
            for (const ss of Es) this.host.stopLoop(ss);
            this.looping = !1, this.loopQuietSinceMs = 1 / 0
          }
        }
      }
    }
  },
  42435: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => Bs
    });
    var fs = xs(856);

    function Bs(ss, ds, xs, Bs, Gs, Ys, Xs, rs, Es, qs, Ns) {
      const Ks = fs.e.SE,
        ws = Gs - xs;
      let Ls = ws * (Ys - Bs);
      qs.fill(0, 0, Ls);
      for (let fs = Math.floor((rs - 1) / Ks);
        (fs + 1) * Ks > Xs; fs--) {
        const Vs = fs * Ks;
        for (let Fs = Math.floor(xs / Ks); Fs * Ks < Gs; Fs++) {
          const is = Fs * Ks,
            Os = Math.max(xs - is, 0),
            ps = Math.min(Gs - is, Ks);
          for (let Gs = Math.floor(Bs / Ks); Gs * Ks < Ys; Gs++) {
            const us = ss(Fs, fs, Gs);
            if (!us) continue;
            const gs = Gs * Ks,
              es = Math.max(Bs - gs, 0),
              Rs = Math.min(Ys - gs, Ks),
              Ss = us.dK,
              bs = us.YN,
              Ws = bs.data;
            for (let ss = Math.min(rs - 1 - Vs, Ks - 1); ss >= Math.max(Xs - Vs, 0); ss--) {
              const fs = Ss[ss],
                Gs = fs === ds;
              if (Gs || 0 !== Es[fs]) {
                for (let ds = Os; ds < ps; ds++)
                  for (let Ys = es; Ys < Rs; Ys++) {
                    const Xs = (gs + Ys - Bs) * ws + is + ds - xs;
                    if (0 !== qs[Xs]) continue;
                    const rs = Gs ? Ws[bs.index(ds, ss, Ys)] : fs;
                    0 !== Es[rs] && (qs[Xs] = rs, Ns[Xs] = Vs + ss, Ls--)
                  }
                if (0 === Ls) return
              }
            }
          }
        }
      }
    }
  },
  36399: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => Gs,
      h: () => Xs,
      l: () => Ys,
      n: () => Bs,
      p: () => fs
    });
    const fs = {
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
      Bs = "/textures/dayNight/sun.png",
      Gs = "/textures/dayNight/moon.png",
      Ys = "/textures/dayNight/stars",
      Xs = ["_px.png", "_py.png", "_pz.png", "_nx.png", "_ny.png", "_nz.png"]
  },
  41751: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => rs,
      c: () => Gs,
      d: () => Xs,
      g: () => Ys,
      h: () => Es
    });
    const fs = 64,
      Bs = 8e3,
      Gs = 20,
      Ys = 10,
      Xs = 5e3,
      rs = Xs + 3e3;

    function Es(ss, ds) {
      const xs = JSON.stringify(ds);
      return 0 === ss.length || ss.length > fs || xs.length > Bs ? (console.error(`Not sending game message ${JSON.stringify(ss.slice(0,fs))}: its type must be 1-${fs} characters and its data's JSON at most ${Bs} (${xs.length})`), null) : {
        yY: ss,
        ZY: xs
      }
    }
  },
  42579: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => Gs,
      g: () => Xs
    });
    var fs = xs(456),
      Bs = xs(5860);
    const Gs = new Set(Bs.k),
      Ys = new Map;

    function Xs(ss, ds) {
      let xs = Ys.get(ds);
      void 0 === xs && (xs = new Map, Ys.set(ds, xs));
      let Bs = xs.get(ss);
      return void 0 === Bs && (Bs = `${ss}${(0,fs.A)(ds)}`, xs.set(ss, Bs)), Bs
    }
  },
  42528: (ss, ds, xs) => {
    xs.d(ds, {
      A: () => Xs,
      d: () => Ns,
      h: () => Ks,
      i: () => fs,
      l: () => Bs,
      o: () => Es,
      r: () => Gs,
      t: () => qs,
      w: () => rs
    });
    const fs = ["linear", "easeIn", "easeOut", "easeInOut"],
      Bs = ["feet", "eye"],
      Gs = ["movement", "camera", "cursor"],
      Ys = ["targets", "playerFacing", "blendInMs", "blendEasing", "transition", "letterbox", "hideHud"];

    function Xs(ss, ds) {
      return rs(ss, ds, Ys)
    }

    function rs(ss, ds) {
      let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      if (ss === ds || Number.isNaN(ss) && Number.isNaN(ds)) return !0;
      if ("object" !== typeof ss || "object" !== typeof ds || null === ss || null === ds || Array.isArray(ss) !== Array.isArray(ds)) return !1;
      const fs = ss,
        Bs = ds;
      for (const Gs of new Set([...Object.keys(fs), ...Object.keys(Bs)]))
        if (!xs.includes(Gs) && !rs(fs[Gs], Bs[Gs])) return !1;
      return !0
    }
    const Es = {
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
      qs = "^-[1-9][0-9]*$",
      Ns = "^#[0-9a-fA-F]{6}$",
      Ks = "#000000"
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);