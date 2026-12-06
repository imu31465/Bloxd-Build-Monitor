export const id = 229;
export const ids = [229];
export const modules = {
  42291: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => Ps,
      f: () => os
    });
    var ks = ts(41608);
    const os = {
        now: () => performance.now(),
        after: (ss, Cs) => {
          const ts = setTimeout(Cs, ss);
          return () => {
            clearTimeout(ts)
          }
        }
      },
      Es = ks.g / ks.o * 1e3 + 200;
    class Ps {
      constructor(ss, Cs, ts) {
        this.send = ss, this.isSuspended = Cs, this.clock = ts, this.sentAt = [], this.hO = [], this.cancelFlush = null
      }
      push(ss, Cs) {
        const ts = (0, ks.q)(ss, Cs);
        null !== ts && (0 !== this.hO.length || this.isSuspended() || !this.canSend() ? this.hO.length >= 100 ? console.warn(`Dropping game message ${JSON.stringify(ss)}: 100 are already waiting to be sent`) : (this.hO.push({
          message: ts,
          heldAt: this.clock.now()
        }), this.scheduleFlush()) : this.sendNow(ts))
      }
      clear() {
        this.hO.length = 0, null !== this.cancelFlush && (this.cancelFlush(), this.cancelFlush = null)
      }
      canSend() {
        return this.sentAt.length < ks.g || this.clock.now() - this.sentAt[0] >= Es
      }
      sendNow(ss) {
        this.sentAt.push(this.clock.now()), this.sentAt.length > ks.g && this.sentAt.shift(), this.send(ss)
      }
      dropIfExpired() {
        if (0 === this.hO.length || this.clock.now() - this.hO[0].heldAt <= ks.k) return;
        const ss = this.hO.map((ss => {
          let {
            message: Cs
          } = ss;
          return Cs.Rz
        }));
        this.hO.length = 0, console.warn(`Dropping ${ss.length} game messages, the oldest held over ${ks.k} ms: ${JSON.stringify(ss)}`)
      }
      scheduleFlush() {
        if (null !== this.cancelFlush) return;
        const ss = this.isSuspended() ? 250 : this.sentAt[0] + Es - this.clock.now();
        this.cancelFlush = this.clock.after(ss, (() => {
          for (this.cancelFlush = null, this.dropIfExpired(); this.hO.length > 0 && !this.isSuspended() && this.canSend();) {
            const ss = this.hO[0];
            this.hO.shift(), this.sendNow(ss.message)
          }
          this.hO.length > 0 && this.scheduleFlush()
        }))
      }
    }
  },
  41850: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => Es,
      f: () => os
    });
    const ks = new Map;

    function os(ss, Cs) {
      ks.set(ss, Cs)
    }

    function Es(ss) {
      return ss ? ks.get(ss) : void 0
    }
  },
  42983: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => os
    });
    var ks = ts(41305);

    function os(ss, Cs, ts) {
      var os, Es, Ps, Os, zs, hs, ps;
      const xs = (0, ks.e)(ss, Cs, ts[0], ts[1], ts[2]),
        Ds = xs ? null !== (os = xs.textCell) && void 0 !== os ? os : xs.rect.anchor : ts,
        qs = Cs(Ds[0], Ds[1], Ds[2]);
      return {
        pos: [ts[0], ts[1], ts[2]],
        noticeboardSpan: xs && {
          width: xs.rect.width,
          height: xs.rect.height
        },
        text: null !== (Es = null === qs || void 0 === qs || null === (Ps = qs.persisted) || void 0 === Ps || null === (Os = Ps.shared) || void 0 === Os ? void 0 : Os.text) && void 0 !== Es ? Es : "",
        textSize: null !== (zs = null === qs || void 0 === qs || null === (hs = qs.persisted) || void 0 === hs || null === (ps = hs.shared) || void 0 === ps ? void 0 : ps.textSize) && void 0 !== zs ? zs : null
      }
    }
  },
  41647: (ss, Cs, ts) => {
    function ks(ss) {
      switch (ss.kind) {
        case void 0:
        case "flatEmissive":
          return !1;
        case "chevronPath":
        case "furnaceFire":
          return !0
      }
    }
    ts.d(Cs, {
      b: () => os,
      d: () => Es,
      h: () => ks
    });
    const os = 4,
      Es = 3
  },
  42360: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => os,
      e: () => Es
    });
    var ks = ts(404);
    const os = new Set(["bedwars", "bridgeBattle", "buildAFactory2", "carDash", "classic", "clutch", "containmentBreach", "cooking", "defusal", "frontline", "goalRush", "greenville", "hideseek", "luckyBedwars", "murderMystery", "ninetyNineNights", "oneBlock", "plots", "pvpCiv", "secretSanta", "shooting", "skyIslands", "skyblock", "snowballForts", "tsunami"]);
    class Es {
      constructor(ss) {
        this.importGame = ss, this.loads = new Map, this.loaded = new Map
      }
      load(ss) {
        const Cs = (0, ks.mc)(ss);
        if (!os.has(Cs)) return Promise.resolve(void 0);
        let ts = this.loads.get(Cs);
        return ts || (ts = this.importGame(Cs).then((ss => {
          const ts = ss.default;
          if ("function" !== typeof ts) throw new Error(`${Cs}'s client code has no default-exported factory`);
          return this.loaded.set(Cs, ts), ts
        })).catch((ss => {
          throw this.loads.delete(Cs), ss
        })), this.loads.set(Cs, ts)), ts
      }
      loadedFactory(ss) {
        const Cs = (0, ks.mc)(ss);
        if (!os.has(Cs)) return;
        const ts = this.loaded.get(Cs);
        if (!ts) throw new Error(`${Cs}'s client code started before it loaded`);
        return ts
      }
    }
  },
  42355: (ss, Cs, ts) => {
    function ks(ss, Cs) {
      return Object.values({
        ...ss,
        ...Cs
      }).filter((ss => null !== ss))
    }
    ts.d(Cs, {
      c: () => ks
    })
  },
  42992: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => Ps
    });
    var ks = ts(11671),
      os = ts(36541),
      Es = ts(5215);

    function Ps(ss) {
      if (ss === ks.d) return 0;
      const Cs = (0, Es.b)(ss);
      if (void 0 !== Cs && Cs <= os.MAX_BLOCK_ID) return Cs;
      const ts = (0, Es.b)(ss.split("|")[0]);
      if (void 0 !== ts && ts <= os.MAX_BLOCK_ID && (0, os.rootMetaDescOf)(ts) === ss) return ts;
      throw new Error(`Invalid block name. You sent ${ss}. The only valid block names are 'Air' and those contained within the blockMetadata.ts file`)
    }
  },
  42405: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => os
    });
    var ks = ts(12);
    class os {
      constructor(ss) {
        this.screen = ss, this.hidesHud = !1
      }
      show(ss, Cs) {
        this.screen.setFade(ss.colour, ss.alpha), this.screen.setLetterbox(!0 === Cs.letterbox, ss.alpha < 1), this.setHudHidden(!0 === Cs.hideHud)
      }
      clear() {
        this.screen.clear(), this.setHudHidden(!1)
      }
      setHudHidden(ss) {
        this.hidesHud !== ss && (this.hidesHud = ss, ks.c.set({
          isUiHiddenByCamera: ss
        }))
      }
    }
  },
  42403: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => Es,
      g: () => os
    });
    var ks = ts(39778);

    function os(ss) {
      var Cs;
      const ts = "default" === ss.mode ? "movement" : null !== (Cs = ss.playerFacing) && void 0 !== Cs ? Cs : "movement";
      return "cursor" === ts ? {
        facing: ts,
        mouseTurns: null
      } : {
        facing: ts,
        mouseTurns: "default" !== ss.mode && void 0 !== ss.playerLook ? "look" : "view"
      }
    }

    function Es(ss, Cs, ts, os, Es, Ps) {
      return Ps.gJ = 0, Ps.WJ = 0, Ps.pointedAt = void 0, void 0 !== os ? Es ? (Ps.pointedAt = os, ss) : (0, ks.A)(os.heading) : Es ? (Ps.gJ = Cs, Ps.WJ = ts, ss) : (0, ks.A)(ss + Cs)
    }
  },
  42384: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => Ys
    });
    var ks = ts(42386),
      os = ts(39778),
      Es = ts(40073);

    function Ps(ss, Cs, ts, ks) {
      if (!(ks > 0)) return Cs;
      const os = Cs > ss ? Math.min(Cs, ss + ts / ks) : Math.max(Cs, ss - ts / ks);
      return Math.abs(Cs - os) < 1e-9 ? Cs : os
    }
    class Os {
      constructor() {
        this.phase = null, this.outMs = 0, this.holdMs = 0, this.inMs = 0, this.ZJ = 0, this.sinceTurnMs = 1 / 0, this.clearMs = 1 / 0, this.waiting = null, this.screen = {
          colour: ks.g,
          alpha: 0
        }
      }
      getScreen() {
        return this.screen
      }
      fadeOut(ss) {
        !this.isGoingOut() && this.sinceTurnMs < ks.o.minFadeTurnMs ? this.waiting = {
          turn: "out",
          transition: ss
        } : (this.waiting = null, this.startOut(ss))
      }
      fadeIn(ss) {
        this.isGoingOut() ? this.sinceTurnMs < ks.o.minFadeTurnMs ? this.waiting = {
          turn: "in",
          minMs: ss
        } : (this.waiting = null, this.startIn(ss)) : this.waiting = null
      }
      advance(ss) {
        const Cs = this.waiting;
        if (null === Cs) return this.step(ss);
        const ts = ks.o.minFadeTurnMs - this.sinceTurnMs;
        if (ts > ss) return this.step(ss);
        const os = this.step(ts);
        return this.waiting = null, "out" === Cs.turn ? this.startOut(Cs.transition) : this.startIn(Cs.minMs), this.step(ss - ts) || os
      }
      isGoingOut() {
        return "out" === this.phase || "hold" === this.phase
      }
      startOut(ss) {
        ("in" === this.phase || null === this.phase && this.clearMs < ks.o.minFadeTurnMs) && (this.sinceTurnMs = 0), this.phase = "out", 0 === this.screen.alpha && (this.screen.colour = ss.colour), this.outMs = ss.outMs, this.holdMs = ss.holdMs, this.inMs = ss.inMs
      }
      startIn(ss) {
        this.isGoingOut() && (this.sinceTurnMs = 0), this.phase = "in", this.inMs = Math.max(ss, this.inMs)
      }
      step(ss) {
        const Cs = this.screen;
        this.sinceTurnMs += ss, null === this.phase && (this.clearMs += ss);
        let ts = !1,
          os = ss;
        if ("out" === this.phase) {
          const ks = (1 - Cs.alpha) * this.outMs;
          if (Cs.alpha = Ps(Cs.alpha, 1, ss, this.outMs), Cs.alpha < 1) return !1;
          this.phase = "hold", this.ZJ = 0, os = Math.max(0, ss - ks), ts = !0
        }
        let Es = ss;
        if ("hold" === this.phase) {
          this.ZJ += os;
          const ss = Math.min(this.ZJ - this.holdMs, this.sinceTurnMs - ks.o.minFadeTurnMs);
          if (ss < 0 || ts) return ts;
          this.phase = "in", this.sinceTurnMs = ss, Es = ss
        }
        return "in" === this.phase && (Cs.alpha = Ps(Cs.alpha, 0, Es, this.inMs), Cs.alpha <= 0 && (this.phase = null, this.clearMs = 0)), ts
      }
    }
    var zs = ts(42369),
      hs = ts(42395),
      ps = ts(2291),
      xs = ts(39661);

    function Ds(ss, Cs) {
      for (let ts = 0; ts < Cs.length; ts++) Cs[ts] = ss[ts]
    }

    function qs(ss, Cs) {
      var ts;
      return null !== (ts = ss.fov) && void 0 !== ts ? ts : Cs.getDefaultFov()
    }

    function fs(ss, Cs, ts, ks, os) {
      const Es = 2 / ks,
        Ps = Math.exp(-Es * os);
      for (let Os = 0; Os < ss.length; Os++) {
        const ks = ss[Os] - ts[Os],
          zs = (Cs[Os] + Es * ks) * os;
        ss[Os] = ts[Os] + (ks + zs) * Ps, Cs[Os] = (Cs[Os] - Es * zs) * Ps
      }
    }
    class Hs {
      constructor(ss, Cs, ts, ks) {
        var Es, Ps, Os, zs, hs;
        this.settings = ss, this.OD = Cs, this.targets = ts, this.base = void 0, this.closestDistance = void 0, this.furthestDistance = void 0, this.goal = void 0, this.framedTargets = !1, this.smoothed = [0, 0, 0, 0, 0, 0], this.WT = [0, 0, 0, 0, 0, 0], this.started = !1, this.angles = {
          heading: 0,
          pitch: 0
        }, this.points = [], this.forward = [0, 0, 0], this.base = {
          heading: (0, os.A)((0, ps.k)(null !== (Es = ss.viewHeading) && void 0 !== Es ? Es : 0)),
          pitch: (0, os.h)((0, ps.k)(null !== (Ps = ss.viewElevation) && void 0 !== Ps ? Ps : 45))
        }, this.closestDistance = null !== (Os = ss.closestDistance) && void 0 !== Os ? Os : Math.min(6, null !== (zs = ss.furthestDistance) && void 0 !== zs ? zs : 1 / 0), this.furthestDistance = null !== (hs = ss.furthestDistance) && void 0 !== hs ? hs : Math.max(64, this.closestDistance);
        const xs = (0, os.f)(this.base.heading, this.base.pitch, this.forward),
          Ds = ks.position,
          qs = this.closestDistance;
        this.goal = [Ds[0] + xs[0] * qs, Ds[1] + xs[1] * qs, Ds[2] + xs[2] * qs, qs, this.base.heading, this.base.pitch]
      }
      update(ss, Cs, ts) {
        var ks, Es;
        this.placeGoal(null !== (ks = this.settings.fov) && void 0 !== ks ? ks : this.OD.getBaseFov()), this.goal[4] = (0, os.G)(this.smoothed[4], this.base.heading), this.goal[5] = this.base.pitch;
        const Ps = null !== (Es = this.settings.smoothMs) && void 0 !== Es ? Es : 400;
        !this.started || Ps < 1 ? (Ds(this.goal, this.smoothed), this.WT.fill(0), this.started = !0) : fs(this.smoothed, this.WT, this.goal, Ps, ss), this.angles.heading = this.smoothed[4], this.angles.pitch = (0, os.h)(this.smoothed[5]), Cs.apply(this.angles, ts);
        const Os = (0, os.f)(ts.heading, ts.pitch, this.forward);
        for (let os = 0; os < 3; os++) ts.position[os] = this.smoothed[os] - Os[os] * this.smoothed[3];
        ts.fov = qs(this.settings, this.OD)
      }
      continueFrom(ss) {
        ss instanceof Hs && (Ds(ss.goal, this.goal), Ds(ss.smoothed, this.smoothed), Ds(ss.WT, this.WT), this.framedTargets = ss.framedTargets, this.started = ss.started)
      }
      reset() {
        this.WT.fill(0), this.started = !1
      }
      placeGoal(ss) {
        var Cs;
        let ts = 0;
        for (const ps of this.settings.targets) {
          const ss = this.targets.currentAimPoint(ps);
          ss && (0, zs.j)(ss, this.pointAt(ts++))
        }
        if (ts > 0) this.framedTargets = !0;
        else if (!this.framedTargets) {
          const ss = this.targets.aimPoint(this.OD.localPlayerId);
          ss && (0, zs.j)(ss, this.pointAt(ts++))
        }
        const ks = this.goal;
        if (0 === ts) return void(ks[3] = this.withinDistances(ks[3]));
        for (let zs = 0; zs < 3; zs++) {
          let ss = 1 / 0,
            Cs = -1 / 0;
          for (let ks = 0; ks < ts; ks++) ss = Math.min(ss, this.points[ks][zs]), Cs = Math.max(Cs, this.points[ks][zs]);
          ks[zs] = (ss + Cs) / 2
        }
        let os = 0;
        for (let zs = 0; zs < ts; zs++) {
          const ss = this.points[zs];
          os = Math.max(os, Math.hypot(ss[0] - ks[0], ss[1] - ks[1], ss[2] - ks[2]))
        }
        const Es = Math.tan((0, ps.k)(ss) / 2),
          Ps = Math.atan(Es * (!0 === this.settings.letterbox ? xs.d : 1)),
          Os = Math.atan(Es * this.OD.getAspectRatio()),
          hs = (os + (null !== (Cs = this.settings.padding) && void 0 !== Cs ? Cs : 2)) / Math.sin(Math.min(Ps, Os));
        ks[3] = this.withinDistances(hs)
      }
      withinDistances(ss) {
        return Math.min(this.furthestDistance, Math.max(this.closestDistance, ss))
      }
      pointAt(ss) {
        return ss === this.points.length && this.points.push([0, 0, 0]), this.points[ss]
      }
    }
    class Ts {
      constructor(ss) {
        this.limits = ss, this.yawOffset = 0, this.pitchOffset = 0, this.BT = 0, this.pointedAt = null
      }
      continueFrom(ss) {
        this.limits && (this.yawOffset = ss.yawOffset, this.pitchOffset = ss.pitchOffset, this.BT = ss.BT)
      }
      update(ss, Cs) {
        const ts = this.limits;
        if (!ts) return;
        const ks = Number.isFinite(Cs.gJ) ? Cs.gJ : 0,
          os = Number.isFinite(Cs.WJ) ? Cs.WJ : 0;
        if (Cs.pointedAt) this.BT = 0, this.pointedAt = {
          heading: Cs.pointedAt.heading,
          pitch: Cs.pointedAt.pitch
        };
        else if (0 !== ks || 0 !== os) this.BT = 0, this.yawOffset += ks, this.pitchOffset += os;
        else {
          const Cs = Math.max(0, this.BT + ss - 200) - Math.max(0, this.BT - 200);
          if (this.BT += ss, void 0 !== ts.returnMs && Cs > 0) {
            const ss = ts.returnMs > 0 ? Math.exp(-3 * Cs / ts.returnMs) : 0;
            this.yawOffset *= ss, this.pitchOffset *= ss
          }
        }
        this.clampOffsets(ts)
      }
      clampOffsets(ss) {
        if (ss.maxYaw >= 180) this.yawOffset = (0, os.C)(0, this.yawOffset);
        else {
          const Cs = (0, ps.k)(ss.maxYaw);
          this.yawOffset = Math.max(-Cs, Math.min(Cs, this.yawOffset))
        }
        const Cs = (0, ps.k)(ss.maxPitch);
        this.pitchOffset = Math.max(-Cs, Math.min(Cs, this.pitchOffset))
      }
      apply(ss, Cs) {
        this.pointedAt && this.limits && (this.yawOffset = (0, os.C)(ss.heading, this.pointedAt.heading), this.pitchOffset = this.pointedAt.pitch - ss.pitch, this.pointedAt = null, this.clampOffsets(this.limits));
        const ts = (0, os.h)(ss.pitch + this.pitchOffset);
        this.pitchOffset = ts - ss.pitch, Cs.heading = (0, os.A)(ss.heading + this.yawOffset), Cs.pitch = ts
      }
      unapply(ss, Cs) {
        Cs.heading = (0, os.A)(ss.heading - this.yawOffset), Cs.pitch = (0, os.h)(ss.pitch - this.pitchOffset)
      }
    }
    const Ms = 1e-6;

    function ws(ss) {
      return Math.sqrt(ss[0] * ss[0] + ss[1] * ss[1] + ss[2] * ss[2])
    }

    function Xs(ss, Cs, ts, ks, os) {
      const Es = os * os,
        Ps = Es * os;
      return (2 * Ps - 3 * Es + 1) * ss + (Ps - 2 * Es + os) * Cs + (-2 * Ps + 3 * Es) * ts + (Ps - Es) * ks
    }

    function As(ss, Cs, ts, ks, os) {
      const Es = os * os;
      return (6 * Es - 6 * os) * ss + (3 * Es - 4 * os + 1) * Cs + (-6 * Es + 6 * os) * ts + (3 * Es - 2 * os) * ks
    }

    function Ss(ss, Cs) {
      const ts = Cs[0] - ss[0],
        ks = Cs[1] - ss[1],
        os = Cs[2] - ss[2];
      return Math.sqrt(ts * ts + ks * ks + os * os)
    }

    function us(ss, Cs, ts, ks, os, Es) {
      for (let Ps = 0; Ps < 3; Ps++) Es[Ps] = os ? ss[Ps] * ks : ts[Ps] - Cs[Ps];
      return os && function(ss, Cs) {
        const ts = ws(ss);
        if (ts > Cs) {
          const ks = Cs / ts;
          ss[0] *= ks, ss[1] *= ks, ss[2] *= ks
        }
      }(Es, 3 * Ss(Cs, ts)), Es
    }

    function ns(ss, Cs, ts, ks) {
      for (let os = 0; os < 3; os++) ks[os] = 6 * (Cs[os] - ss[os]) - 2 * ts[os];
      if (ws(ks) < Ms)
        for (let os = 0; os < 3; os++) ks[os] = Cs[os] - ss[os];
      return ks
    }

    function vs(ss, Cs) {
      return [2 * Cs[0] - ss[0], 2 * Cs[1] - ss[1], 2 * Cs[2] - ss[2]]
    }

    function ls(ss, Cs, ts, ks, os, Es, Ps) {
      if (!Es && !Ps) return 0;
      const Os = Es ? ss : 2 * Cs - ts,
        zs = Ps ? ts : 2 * Cs - ss,
        hs = Es ? ks : os,
        ps = Ps ? os : ks,
        xs = (Cs - Os) / hs,
        Ds = (zs - Cs) / ps;
      if (xs * Ds <= 0) return 0;
      const qs = (zs - Os) / (hs + ps),
        fs = 3 * Math.min(Math.abs(xs), Math.abs(Ds));
      return Math.max(-fs, Math.min(fs, qs))
    }

    function Vs(ss, Cs, ts, ks, os, Es, Ps) {
      const {
        u: Os,
        segmentMs: zs
      } = ss;
      if (!ss.curved) return ts + (ks - ts) * Os;
      return Xs(ts, ls(Cs, ts, ks, ss.beforeMs, zs, Es, !0) * zs, ks, ls(ts, ks, os, zs, ss.afterMs, !0, Ps) * zs, Os)
    }

    function Gs(ss) {
      return Math.abs(ss.pitch) >= os.d
    }
    class as {
      constructor(ss, Cs, ts, ks, os) {
        this.nodes = ss, this.prevNodes = ts, this.nextNodes = ks, this.tangents = void 0, this.derivative = [0, 0, 0], this.beforeAngles = {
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
        }, this.tangents = ss.map(((ss, ts) => this.nodeTangent(Cs, os, ts)))
      }
      sample(ss, Cs, ts) {
        const {
          index: ks,
          toIndex: Es,
          segmentMs: Ps,
          curved: Os
        } = ss, zs = this.fromAngles, hs = this.toAngles, ps = this.nodeAngles(ks, ts.position, Cs, zs), xs = this.nodeAngles(Es, ts.position, Cs, hs);
        if (Ps > 0 && "aim" !== ps && "aim" !== xs && this.liveTangent(ss, zs)) return ts.heading = (0, os.A)(zs.heading), void(ts.pitch = zs.pitch);
        if ("none" === ps && "none" === xs) return;
        !Os && Ps > 0 && ("tangent" === ps && this.liveTangent(ss, zs), "tangent" === xs && this.liveTangent(ss, hs)), "none" === ps ? (0, os.i)(hs, zs) : "none" === xs && (0, os.i)(zs, hs);
        const Ds = Os && ss.beforeIndex >= 0 && "none" !== this.nodeAngles(ss.beforeIndex, ts.position, Cs, this.beforeAngles),
          qs = Os && ss.afterIndex >= 0 && "none" !== this.nodeAngles(ss.afterIndex, ts.position, Cs, this.afterAngles),
          fs = (0, os.G)(zs.heading, hs.heading),
          Hs = Vs(ss, Ds ? (0, os.G)(zs.heading, this.beforeAngles.heading) : 0, zs.heading, fs, qs ? (0, os.G)(fs, this.afterAngles.heading) : 0, Ds, qs);
        ts.heading = (0, os.A)(Hs), ts.pitch = (0, os.h)(Vs(ss, this.beforeAngles.pitch, zs.pitch, hs.pitch, this.afterAngles.pitch, Ds, qs))
      }
      nodeAngles(ss, Cs, ts, ks) {
        const os = this.rawNodeAngles(ss, Cs, ts, ks);
        return "none" !== os && Gs(ks) && !this.borrowHeading(this.prevNodes[ss], Cs, ts, ks) && this.borrowHeading(this.nextNodes[ss], Cs, ts, ks), os
      }
      borrowHeading(ss, Cs, ts, ks) {
        const os = this.borrowedAngles;
        return !(ss < 0 || "none" === this.rawNodeAngles(ss, Cs, ts, os) || Gs(os)) && (ks.heading = os.heading, !0)
      }
      rawNodeAngles(ss, Cs, ts, ks) {
        const Es = this.nodes[ss].keyframe;
        if (Es.lookDirection) return (0, os.l)(Es.lookDirection, ks), "aim";
        if (void 0 !== Es.lookAt) {
          const ss = ts(Es.lookAt);
          if (ss) return (0, os.w)(Cs, ss, ks), "aim"
        }
        const Ps = this.tangents[ss];
        return Ps ? ((0, os.i)(Ps, ks), "tangent") : "none"
      }
      liveTangent(ss, Cs) {
        const ts = this.nodes[ss.index].position,
          ks = this.nodes[ss.toIndex].position,
          Es = this.derivative;
        for (let os = 0; os < 3; os++) Es[os] = As(ts[os], ss.fromTangent[os], ks[os], ss.toTangent[os], ss.u);
        return ws(Es) > 1e-9 ? ((0, os.l)(Es, Cs), !0) : !(Ss(ts, ks) < Ms) && ((0, os.l)(ns(ts, ks, ss.u < .5 ? ss.toTangent : ss.fromTangent, Es), Cs), !0)
      }
      nodeTangent(ss, Cs, ts) {
        var ks;
        const Es = ss[ts];
        if (ws(Es) > 1e-9) return (0, os.l)(Es, {
          heading: 0,
          pitch: 0
        });
        const Ps = null !== (ks = this.restDirectionTo(ts, ts + 1, ss, Cs)) && void 0 !== ks ? ks : this.restDirectionTo(ts, ts - 1, ss, Cs);
        return Ps ? (0, os.l)(Ps, {
          heading: 0,
          pitch: 0
        }) : null
      }
      restDirectionTo(ss, Cs, ts, ks) {
        const os = this.nodes[ss],
          Es = this.nodes[Cs];
        if (!Es || Ss(os.position, Es.position) < Ms) return null;
        const [Ps, Os] = Cs > ss ? [os, Es] : [Es, os], zs = us(ts[Cs], Ps.position, Os.position, Os.timeMs - Ps.timeMs, ks, [0, 0, 0]);
        return ns(Ps.position, Os.position, zs, [0, 0, 0])
      }
    }

    function Fs(ss, Cs) {
      const ts = ss.lookDirection || Cs.lookDirection ? function(ss, Cs) {
        if (!ss || !Cs) return ss === Cs;
        const ts = ws(ss),
          ks = ws(Cs);
        return Math.hypot(ss[0] / ts - Cs[0] / ks, ss[1] / ts - Cs[1] / ks, ss[2] / ts - Cs[2] / ks) < Ms
      }(ss.lookDirection, Cs.lookDirection) : (ks = ss.lookAt, os = Cs.lookAt, "object" !== typeof ks || "object" !== typeof os ? ks === os : Ss(ks, os) < Ms);
      var ks, os;
      return Ss(ss.position, Cs.position) < Ms && ss.fov === Cs.fov && ts
    }
    class Bs {
      constructor(ss, Cs, ts) {
        if (this.smooth = Cs, this.nodes = void 0, this.velocities = void 0, this.prevNodes = void 0, this.nextNodes = void 0, this.prevGaps = void 0, this.nextGaps = void 0, this.loopMs = void 0, this.aim = void 0, this.segment = {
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
        for (let Es = 1; Es < ss.length; Es++)
          if (!(ss[Es].timeMs > ss[Es - 1].timeMs)) throw new Error("Camera path keyframe times must strictly increase");
        this.nodes = ss.map((ss => {
          var Cs;
          return {
            timeMs: ss.timeMs,
            position: [...ss.position],
            keyframe: ss,
            easing: (0, Es.q)(null !== (Cs = ss.easing) && void 0 !== Cs ? Cs : "linear")
          }
        }));
        const ks = this.nodes[0],
          os = this.nodes[this.nodes.length - 1],
          Ps = ts && this.nodes.length > 1;
        Ps && !Fs(ks.keyframe, os.keyframe) && this.nodes.push({
          ...ks,
          timeMs: os.timeMs + (os.timeMs - ks.timeMs) / (this.nodes.length - 1)
        }), this.loopMs = Ps ? this.nodes[this.nodes.length - 1].timeMs - ks.timeMs : 0, this.prevNodes = this.nodes.map(((ss, Cs) => this.neighbour(Cs, -1))), this.nextNodes = this.nodes.map(((ss, Cs) => this.neighbour(Cs, 1))), this.prevGaps = this.prevNodes.map(((ss, Cs) => ss >= 0 ? this.gapMs(Cs, -1) : 0)), this.nextGaps = this.nextNodes.map(((ss, Cs) => ss >= 0 ? this.gapMs(Cs, 1) : 0)), this.velocities = this.nodes.map(((ss, Cs) => {
          const ts = this.prevNodes[Cs],
            ks = this.nextNodes[Cs];
          return function(ss, Cs, ts, ks, os, Es) {
            if (Es[0] = 0, Es[1] = 0, Es[2] = 0, !ss && !ts) return Es;
            const Ps = null !== ss && void 0 !== ss ? ss : vs(null !== ts && void 0 !== ts ? ts : Cs, Cs),
              Os = null !== ts && void 0 !== ts ? ts : vs(null !== ss && void 0 !== ss ? ss : Cs, Cs),
              zs = ss ? ks : os,
              hs = ts ? os : ks,
              ps = Ss(Ps, Cs),
              xs = Ss(Cs, Os);
            if (ps < Ms || xs < Ms) return Es;
            const Ds = Math.sqrt(ps),
              qs = Math.sqrt(xs),
              fs = (Ds + qs) / (zs + hs);
            for (let Hs = 0; Hs < 3; Hs++) {
              const ss = (Cs[Hs] - Ps[Hs]) / Ds - (Os[Hs] - Ps[Hs]) / (Ds + qs) + (Os[Hs] - Cs[Hs]) / qs;
              Es[Hs] = ss * fs
            }
            return Es
          }(ts >= 0 ? this.nodes[ts].position : null, ss.position, ks >= 0 ? this.nodes[ks].position : null, this.prevGaps[Cs], this.nextGaps[Cs], [0, 0, 0])
        })), this.aim = new as(this.nodes, this.velocities, this.prevNodes, this.nextNodes, Cs)
      }
      sample(ss, Cs, ts, ks) {
        const os = this.findSegment(this.pathTime(ss));
        this.samplePosition(os, ks.position), this.aim.sample(os, Cs, ks);
        const {
          beforeIndex: Es,
          afterIndex: Ps
        } = os;
        ks.fov = Vs(os, Es >= 0 ? this.fovAt(Es, ts) : 0, this.fovAt(os.index, ts), this.fovAt(os.toIndex, ts), Ps >= 0 ? this.fovAt(Ps, ts) : 0, Es >= 0, Ps >= 0)
      }
      pathTime(ss) {
        const Cs = this.nodes[0].timeMs;
        if (this.loopMs <= 0 || ss <= Cs) return ss;
        const ts = ss - Cs;
        return Cs + ts - this.loopMs * Math.floor(ts / this.loopMs)
      }
      findSegment(ss) {
        const Cs = this.nodes,
          ts = this.segment;
        let ks = ts.index;
        for (ss < Cs[ks].timeMs && (ks = 0); ks < Cs.length - 2 && Cs[ks + 1].timeMs <= ss;) ks++;
        const os = Math.min(ks + 1, Cs.length - 1),
          Ps = Cs[os].timeMs - Cs[ks].timeMs;
        return ts.index = ks, ts.toIndex = os, ts.segmentMs = Ps, ts.u = Ps > 0 ? (0, Es.m)((ss - Cs[ks].timeMs) / Ps, Cs[ks].easing) : 1, ts.curved = this.smooth && Ps > 0, ts.beforeIndex = this.prevNodes[ks], ts.afterIndex = this.nextNodes[os], ts.beforeMs = this.prevGaps[ks], ts.afterMs = this.nextGaps[os], ts
      }
      samplePosition(ss, Cs) {
        const {
          fromTangent: ts,
          toTangent: ks,
          curved: os
        } = ss, Es = this.nodes[ss.index].position, Ps = this.nodes[ss.toIndex].position;
        us(this.velocities[ss.index], Es, Ps, ss.segmentMs, os, ts), us(this.velocities[ss.toIndex], Es, Ps, ss.segmentMs, os, ks);
        const Os = ss.u;
        for (let zs = 0; zs < 3; zs++) Cs[zs] = os ? Xs(Es[zs], ts[zs], Ps[zs], ks[zs], Os) : Es[zs] + (Ps[zs] - Es[zs]) * Os
      }
      fovAt(ss, Cs) {
        var ts;
        return null !== (ts = this.nodes[ss].keyframe.fov) && void 0 !== ts ? ts : Cs
      }
      neighbour(ss, Cs) {
        const ts = this.nodes.length - 1,
          ks = ss + Cs;
        return ks >= 0 && ks <= ts ? ks : this.loopMs <= 0 || ts < 2 ? -1 : ks < 0 ? ts - 1 : 1
      }
      gapMs(ss, Cs) {
        const ts = this.nodes.length - 1;
        if (1 === Cs) {
          const Cs = ss === ts ? 0 : ss;
          return this.nodes[Cs + 1].timeMs - this.nodes[Cs].timeMs
        }
        const ks = 0 === ss ? ts : ss;
        return this.nodes[ks].timeMs - this.nodes[ks - 1].timeMs
      }
    }

    function bs(ss, Cs, ts) {
      return null !== ts && Number.isFinite(ts) ? (ss.set(Cs, ts), ts) : ss.get(Cs)
    }
    class cs {
      constructor(ss) {
        this.OD = ss, this.lastFeet = new Map, this.lastAimPoints = new Map, this.lastHeadings = new Map, this.lastPitches = new Map, this.lastLookHeadings = new Map, this.readFeet = void 0, this.readAimPoint = void 0, this.readFeet = Cs => ss.getEntityPosition(Cs), this.readAimPoint = Cs => ss.getEntityAimPoint(Cs)
      }
      aimPoint(ss) {
        return "string" !== typeof ss ? (0, zs.n)(ss, 3) ? ss : null : this.resolve(ss, this.readAimPoint, this.lastAimPoints)
      }
      currentAimPoint(ss) {
        const Cs = "string" === typeof ss ? this.OD.getEntityAimPoint(ss) : ss;
        return Cs && (0, zs.n)(Cs, 3) ? Cs : null
      }
      feetPosition(ss) {
        return this.resolve(ss, this.readFeet, this.lastFeet)
      }
      heading(ss) {
        const Cs = bs(this.lastHeadings, ss, this.OD.getEntityHeading(ss));
        return void 0 !== Cs ? Cs : ss === this.OD.localPlayerId ? 0 : this.heading(this.OD.localPlayerId)
      }
      pitch(ss) {
        var Cs;
        return null !== (Cs = bs(this.lastPitches, ss, this.OD.getEntityPitch(ss))) && void 0 !== Cs ? Cs : 0
      }
      lookHeading(ss) {
        var Cs;
        return null !== (Cs = bs(this.lastLookHeadings, ss, this.OD.getEntityLookHeading(ss))) && void 0 !== Cs ? Cs : this.heading(ss)
      }
      resolve(ss, Cs, ts) {
        const ks = Cs(ss);
        let os = ts.get(ss);
        return ks && (0, zs.n)(ks, 3) ? (os || (os = [0, 0, 0], ts.set(ss, os)), os[0] = ks[0], os[1] = ks[1], os[2] = ks[2], os) : os || (ss === this.OD.localPlayerId ? null : this.resolve(this.OD.localPlayerId, Cs, ts))
      }
    }
    const Ks = 20 * Math.PI / 180,
      Rs = Math.cos(Ks);
    class Ls {
      constructor() {
        this.distance = -1, this.nearest = new Float64Array(8).fill(1 / 0), this.nearestDir = new Float64Array(24), this.slice = 0, this.sliceLeftMs = 50
      }
      update(ss, Cs, ts, ks) {
        this.advance(ks);
        const os = this.slice;
        ss < Cs && (ss < this.nearest[os] || !this.holdsAlong(os, ts)) && (this.nearest[os] = ss, this.nearestDir.set(ts, 3 * os));
        let Es = Math.min(ss, Cs);
        for (let zs = 0; zs < 8; zs++) this.nearest[zs] < Es && this.holdsAlong(zs, ts) && (Es = this.nearest[zs]);
        const Ps = this.distance,
          Os = Ps < 0 || Es <= Ps ? Es : Es + (Ps - Es) * Math.exp(-ks / 150);
        return Cs - Os < .001 ? (this.reset(), Cs) : (this.distance = Os, Os)
      }
      reset() {
        this.distance = -1, this.clearHold()
      }
      UW(ss) {
        this.distance = ss.distance, this.nearest.set(ss.nearest), this.nearestDir.set(ss.nearestDir), this.slice = ss.slice, this.sliceLeftMs = ss.sliceLeftMs
      }
      clearHold() {
        this.nearest.fill(1 / 0), this.slice = 0, this.sliceLeftMs = 50
      }
      holdsAlong(ss, Cs) {
        const ts = 3 * ss;
        return Cs[0] * this.nearestDir[ts] + Cs[1] * this.nearestDir[ts + 1] + Cs[2] * this.nearestDir[ts + 2] >= Rs
      }
      advance(ss) {
        if (ss >= 400) this.clearHold();
        else
          for (this.sliceLeftMs -= ss; this.sliceLeftMs <= 0;) this.slice = (this.slice + 1) % 8, this.nearest[this.slice] = 1 / 0, this.sliceLeftMs += 50
      }
    }

    function gs(ss) {
      return {
        heading: ss.heading,
        pitch: ss.pitch
      }
    }

    function Us(ss, Cs) {
      Number.isFinite(ss.heading) && Number.isFinite(ss.pitch) || (0, os.i)(Cs, ss)
    }

    function ys(ss, Cs, ts, ks, Es) {
      if (Cs) return void(0, os.l)(Cs, Es);
      const Ps = ks.aimPoint(ts);
      Ps && (0, os.w)(ss, Ps, Es)
    }
    class Ws {
      constructor(ss, Cs, ts, ks) {
        this.settings = ss, this.OD = Cs, this.targets = ts, this.base = void 0, this.base = gs(ks)
      }
      update(ss, Cs, ts) {
        var ks;
        const os = this.settings;
        (0, zs.j)(os.position, ts.position), ys(os.position, os.lookDirection, null !== (ks = os.lookAt) && void 0 !== ks ? ks : this.OD.localPlayerId, this.targets, this.base), Cs.apply(this.base, ts), ts.fov = qs(os, this.OD)
      }
      continueFrom(ss) {
        ss instanceof Ws && (0, os.i)(ss.base, this.base)
      }
      reset(ss) {
        Us(this.base, ss)
      }
    }
    class is {
      constructor(ss, Cs, ts, ks) {
        this.settings = ss, this.OD = Cs, this.targets = ts, this.base = void 0, this.goal = void 0, this.lastFeet = [0, 0, 0], this.foundFeet = !1, this.smoothed = [0, 0, 0], this.WT = [0, 0, 0], this.started = !1, this.pull = new Ls, this.toCamera = [0, 0, 0], this.aimOrigin = [0, 0, 0], this.eyeHeading = NaN, this.eyePitch = NaN, this.base = gs(ks), this.goal = [...ks.position]
      }
      update(ss, Cs, ts) {
        var ks, Es;
        const Ps = this.settings,
          Os = null !== (ks = Ps.target) && void 0 !== ks ? ks : this.OD.localPlayerId,
          hs = this.targets.feetPosition(Os),
          ps = "eye" === Ps.anchor;
        let xs = !1;
        var Ds;
        hs && (xs = this.foundFeet && Ss(this.lastFeet, hs) > 32 + .1 * ss, (0, zs.j)(hs, this.lastFeet), this.foundFeet = !0, this.placeGoal(null !== (Ds = ps ? this.targets.aimPoint(Os) : null) && void 0 !== Ds ? Ds : hs, Os));
        const Hs = null !== (Es = Ps.smoothMs) && void 0 !== Es ? Es : 0;
        !this.started || Hs < 1 || xs ? ((0, zs.j)(this.goal, this.smoothed), this.WT.fill(0), this.started = !0) : fs(this.smoothed, this.WT, this.goal, Hs, ss), xs && this.pull.reset(), (0, zs.j)(this.smoothed, ts.position);
        const Ts = !0 === Ps.avoidTerrain ? this.pullIn(Os, ss, ts) : 1;
        let Ms = this.goal;
        if ("target" === Ps.offsetSpace) Ms = ts.position;
        else if (Ts < 1) {
          Ms = this.aimOrigin;
          for (let ss = 0; ss < 3; ss++) Ms[ss] = ts.position[ss] + (this.goal[ss] - this.smoothed[ss]) * Ts
        }
        if (ps && !Ps.lookDirection && void 0 === Ps.lookAt) {
          const Cs = this.targets.lookHeading(Os),
            ts = this.targets.pitch(Os),
            ks = 1 - Math.exp(-ss / 50),
            Es = (0, os.A)(this.eyeHeading + (0, os.C)(this.eyeHeading, Cs) * ks),
            Ps = this.eyePitch + (ts - this.eyePitch) * ks,
            zs = Os !== this.OD.localPlayerId && Number.isFinite(Es) && Number.isFinite(Ps) && !xs;
          this.eyeHeading = zs ? Es : (0, os.A)(Cs), this.eyePitch = zs ? Ps : ts, this.base.heading = this.eyeHeading, this.base.pitch = this.eyePitch
        } else {
          var ws;
          this.eyeHeading = NaN, this.eyePitch = NaN, ys(Ms, Ps.lookDirection, null !== (ws = Ps.lookAt) && void 0 !== ws ? ws : Os, this.targets, this.base)
        }
        Cs.apply(this.base, ts), ts.fov = qs(Ps, this.OD)
      }
      continueFrom(ss) {
        ss instanceof is && (0, ks.v)(ss.settings.target, this.settings.target) && ((0, os.i)(ss.base, this.base), (0, zs.j)(ss.goal, this.goal), (0, zs.j)(ss.lastFeet, this.lastFeet), this.foundFeet = ss.foundFeet, (0, zs.j)(ss.smoothed, this.smoothed), (0, zs.j)(ss.WT, this.WT), this.started = ss.started, this.eyeHeading = ss.eyeHeading, this.eyePitch = ss.eyePitch, !0 === ss.settings.avoidTerrain && this.pull.UW(ss.pull))
      }
      reset(ss) {
        Us(this.base, ss), this.WT.fill(0), this.started = !1, this.pull.reset(), this.eyeHeading = NaN, this.eyePitch = NaN
      }
      pullIn(ss, Cs, ts) {
        const ks = this.targets.aimPoint(ss),
          os = ts.position,
          Es = ks ? Ss(ks, os) : NaN;
        if (!ks || !(Es > 0)) return this.pull.reset(), 1;
        const Ps = this.toCamera;
        for (let zs = 0; zs < 3; zs++) Ps[zs] = (os[zs] - ks[zs]) / Es;
        const Os = this.pull.update(function(ss, Cs, ts, ks) {
          const os = ss.raycastTerrain(Cs, ts, ks);
          return null !== os && Number.isFinite(os) ? Math.min(ks, Math.max(0, os - .2)) : ks
        }(this.OD, ks, Ps, Es), Es, Ps, Cs);
        if (Os >= Es) return 1;
        for (let zs = 0; zs < 3; zs++) os[zs] = ks[zs] + Ps[zs] * Os;
        return Os / Es
      }
      placeGoal(ss, Cs) {
        const ts = this.settings.offset;
        let ks = ts[0],
          os = ts[2];
        if ("target" === this.settings.offsetSpace) {
          const ss = this.targets.heading(Cs),
            Es = Math.cos(ss),
            Ps = Math.sin(ss);
          ks = ts[0] * Es + ts[2] * Ps, os = -ts[0] * Ps + ts[2] * Es
        }
        this.goal[0] = ss[0] + ks, this.goal[1] = ss[1] + ts[1], this.goal[2] = ss[2] + os
      }
    }
    class rs {
      constructor(ss, Cs, ts, ks) {
        var os, Es;
        this.settings = ss, this.OD = Cs, this.sampler = void 0, this.base = void 0, this.resolveTarget = void 0, this.elapsedMs = 0, this.sampler = ss.keyframes.length > 0 ? new Bs(ss.keyframes, null === (os = ss.smooth) || void 0 === os || os, null !== (Es = ss.loop) && void 0 !== Es && Es) : null, this.base = (0, zs.f)(ks, (0, zs.k)()), this.resolveTarget = ss => ts.aimPoint(ss)
      }
      update(ss, Cs, ts) {
        this.elapsedMs += ss;
        const ks = qs(this.settings, this.OD);
        this.sampler ? this.sampler.sample(this.elapsedMs, this.resolveTarget, ks, this.base) : this.base.fov = ks, (0, zs.j)(this.base.position, ts.position), ts.fov = this.base.fov, Cs.apply(this.base, ts)
      }
      continueFrom(ss) {
        ss instanceof rs && (0, ks.v)(ss.settings.keyframes, this.settings.keyframes) && (this.elapsedMs = ss.elapsedMs, (0, zs.f)(ss.base, this.base))
      }
      reset(ss) {
        Us(this.base, ss), Number.isFinite(this.elapsedMs) || (this.elapsedMs = 0)
      }
    }

    function Zs(ss, Cs) {
      return (0, ks.w)(ss, Cs)
    }
    class Qs {
      constructor(ss, Cs, ts) {
        var ks;
        this.settings = ss, this.OD = Cs, this.pose = void 0, this.lastGoodPose = void 0, this.look = void 0, this.targets = void 0, this.mode = void 0, this.warnedNonFinite = !1;
        const os = null !== ts && ts.settings.mode === ss.mode,
          Es = os ? ts.pose : Cs.getDefaultPose();
        this.pose = (0, zs.f)(Es, (0, zs.k)()), this.lastGoodPose = (0, zs.f)(os ? ts.lastGoodPose : Es, (0, zs.k)()), this.look = new Ts(ss.playerLook), this.targets = null !== (ks = null === ts || void 0 === ts ? void 0 : ts.targets) && void 0 !== ks ? ks : new cs(Cs);
        const Ps = (0, zs.f)(Es, (0, zs.k)());
        os && ts.look.unapply(Ps, Ps), this.mode = function(ss, Cs, ts, ks) {
          switch (ss.mode) {
            case "fixed":
              return new Ws(ss, Cs, ts, ks);
            case "follow":
              return new is(ss, Cs, ts, ks);
            case "path":
              return new rs(ss, Cs, ts, ks);
            case "frame":
              return new Hs(ss, Cs, ts, ks)
          }
        }(ss, Cs, this.targets, Ps), os && (this.look.continueFrom(ts.look), this.mode.continueFrom(ts.mode))
      }
      update(ss, Cs) {
        return this.look.update(ss, Cs), this.mode.update(ss, this.look, this.pose), (0, zs.m)(this.pose) ? (0, zs.f)(this.pose, this.lastGoodPose) : (this.warnedNonFinite || (console.warn("Scripted camera produced a non-finite pose; holding the last good one"), this.warnedNonFinite = !0), (0, zs.f)(this.lastGoodPose, this.pose), this.mode.reset((0, zs.m)(this.lastGoodPose) ? this.lastGoodPose : this.OD.getDefaultPose())), this.pose
      }
    }

    function Is(ss) {
      return [0, 0, ss[2], ss[3]]
    }
    class Ys {
      constructor(ss) {
        this.OD = ss, this.settings = {
          mode: "default"
        }, this.pending = null, this.fade = new Os, this.shot = null, this.blend = null, this.mixed = (0, zs.k)(), this.output = (0, zs.k)(), this.hasOutput = !1, this.loadingPositions = [], this.loadingSlots = Array.from({
          length: 3
        }, (() => [0, 0, 0]))
      }
      setSettings(ss) {
        const Cs = (0, hs.d)(ss);
        if ((0, ks.v)(Cs, this.pending ? this.pending.settings : this.settings)) return;
        const ts = Zs(this.settings, Cs);
        if (void 0 !== Cs.transition && !ts) return this.pending = {
          settings: Cs,
          shot: "default" === Cs.mode ? null : new Qs(Cs, this.OD, null)
        }, void this.fade.fadeOut(Cs.transition);
        const os = null !== this.pending;
        this.pending = null, !os && ts || this.fade.fadeIn(ks.o.minTransitionFadeMs), this.show(Cs, !1)
      }
      show(ss, Cs) {
        var ts, os;
        if ((0, ks.v)(ss, this.settings)) return;
        const Ps = !Cs && Zs(this.settings, ss);
        this.settings = ss;
        const Os = null !== this.blend && this.blend.elapsedMs > 0,
          hs = (0, zs.f)(this.hasOutput ? this.output : this.OD.getDefaultPose(), (0, zs.k)());
        if (this.shot = "default" === ss.mode ? null : new Qs(ss, this.OD, Cs ? null : this.shot), Ps) return;
        const ps = Cs || !this.shot && !this.hasOutput ? 0 : null !== (ts = ss.blendInMs) && void 0 !== ts ? ts : 0;
        if (ps <= 0) return void(this.blend = null);
        const xs = (0, Es.q)(null !== (os = ss.blendEasing) && void 0 !== os ? os : "easeInOut");
        this.blend = {
          from: hs,
          fromScripted: this.hasOutput,
          headingDelta: NaN,
          elapsedMs: 0,
          durationMs: ps,
          easing: Os ? Is(xs) : xs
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
      update(ss, Cs) {
        const ts = Number.isFinite(ss) && ss > 0 ? ss : 0;
        if (this.fade.advance(ts) && null !== this.pending) {
          const {
            settings: ss
          } = this.pending;
          this.pending = null, this.show(ss, !0)
        }
        this.loadingPositions.length = 0;
        const ks = this.pending;
        if (null !== ks && void 0 !== ks && ks.shot) {
          const ss = "path" === ks.settings.mode ? 0 : ts;
          this.noteLoadingPosition(ks.shot.update(ss, zs.d).position)
        }
        if (!this.isActive()) return this.hasOutput = !1, null;
        const Ps = this.shot ? this.shot.update(ts, Cs) : this.OD.getDefaultPose();
        this.shot && this.noteLoadingPosition(Ps.position);
        const Os = this.blend;
        if (!Os) return this.writeOutput(Ps);
        Os.elapsedMs += ts;
        const hs = Math.min(1, Os.elapsedMs / Os.durationMs);
        if (Os.headingDelta = Number.isFinite(Os.headingDelta) ? (0, os.G)(Os.headingDelta, Ps.heading - Os.from.heading) : (0, os.C)(Os.from.heading, Ps.heading), (0, zs.q)(Os.from, Ps, Os.headingDelta, (0, Es.m)(hs, Os.easing), this.mixed), hs >= 1) {
          if (this.blend = null, !this.shot) return this.hasOutput = !1, null
        } else Os.fromScripted && this.noteLoadingPosition(Os.from.position);
        return this.writeOutput(this.mixed)
      }
      noteLoadingPosition(ss) {
        if (ss.every(Number.isFinite)) {
          const Cs = this.loadingPositions;
          Cs.push((0, zs.j)(ss, this.loadingSlots[Cs.length]))
        }
      }
      writeOutput(ss) {
        const Cs = this.output;
        (0, zs.m)(ss) ? (0, zs.f)(ss, Cs) : this.hasOutput || (0, zs.f)(this.OD.getDefaultPose(), Cs), Cs.pitch = (0, os.h)(Cs.pitch);
        const ts = this.OD.getDefaultFov(),
          Es = Number.isFinite(ts) && ts > 0 && ts < 180,
          Ps = Es ? Math.min(ks.o.minFov, ts) : ks.o.minFov,
          Os = Es ? Math.max(ks.o.maxFov, ts) : ks.o.maxFov;
        return Cs.fov = Number.isFinite(Cs.fov) ? Math.min(Os, Math.max(Ps, Cs.fov)) : Os, this.hasOutput = !0, Cs
      }
    }
  },
  42369: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => os,
      f: () => Os,
      j: () => Ps,
      k: () => Es,
      m: () => hs,
      n: () => zs,
      q: () => ps
    });
    var ks = ts(39778);
    const os = {
      gJ: 0,
      WJ: 0
    };

    function Es() {
      return {
        position: [0, 0, 0],
        heading: 0,
        pitch: 0,
        fov: 0
      }
    }

    function Ps(ss, Cs) {
      return Cs[0] = ss[0], Cs[1] = ss[1], Cs[2] = ss[2], Cs
    }

    function Os(ss, Cs) {
      return Ps(ss.position, Cs.position), Cs.heading = ss.heading, Cs.pitch = ss.pitch, Cs.fov = ss.fov, Cs
    }

    function zs(ss, Cs) {
      return Array.isArray(ss) && ss.length === Cs && ss.every(Number.isFinite)
    }

    function hs(ss) {
      return zs(ss.position, 3) && Number.isFinite(ss.heading) && Number.isFinite(ss.pitch) && Number.isFinite(ss.fov)
    }

    function ps(ss, Cs, ts, os, Es) {
      for (let ks = 0; ks < 3; ks++) Es.position[ks] = ss.position[ks] + (Cs.position[ks] - ss.position[ks]) * os;
      return Es.heading = (0, ks.A)(ss.heading + ts * os), Es.pitch = ss.pitch + (Cs.pitch - ss.pitch) * os, Es.fov = ss.fov + (Cs.fov - ss.fov) * os, Es
    }
  },
  42395: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => vs,
      h: () => qs
    });
    var ks = ts(42386),
      os = ts(42369);
    const Es = ks.k,
      Ps = ks.q,
      Os = ks.m;

    function zs(ss, Cs, ts, ks) {
      return Number.isFinite(ss) ? Math.min(ts, Math.max(Cs, ss)) : ks
    }

    function hs(ss, Cs, ts) {
      return void 0 !== ss && Number.isFinite(ss) ? Math.min(ts, Math.max(Cs, ss)) : void 0
    }

    function ps(ss) {
      const Cs = ks.o.maxCoordinate;
      return [Math.min(Cs, Math.max(-Cs, ss[0])), Math.min(Cs, Math.max(-Cs, ss[1])), Math.min(Cs, Math.max(-Cs, ss[2]))]
    }

    function xs(ss) {
      return "string" === typeof ss ? ss : (0, os.n)(ss, 3) ? ps(ss) : void 0
    }
    const Ds = new RegExp(ks.s);

    function qs(ss) {
      return "string" === typeof ss && Ds.test(ss)
    }

    function fs(ss) {
      const Cs = [];
      if (!Array.isArray(ss)) return Cs;
      for (const ts of ss.slice(0, ks.o.maxFrameTargets)) {
        const ss = xs(ts);
        void 0 === ss || "string" === typeof ss && !qs(ss) || Cs.push(ss)
      }
      return Cs
    }

    function Hs(ss) {
      if (!(0, os.n)(ss, 3)) return;
      const Cs = Math.max(Math.abs(ss[0]), Math.abs(ss[1]), Math.abs(ss[2])),
        ts = Math.hypot(ss[0] / Cs, ss[1] / Cs, ss[2] / Cs);
      return 0 === Cs || Cs * ts < ks.o.minDirectionLength ? void 0 : [ss[0] / Cs / ts, ss[1] / Cs / ts, ss[2] / Cs / ts]
    }

    function Ts(ss) {
      if (void 0 !== ss) return "string" === typeof ss ? Es.includes(ss) ? ss : void 0 : (0, os.n)(ss, 4) ? [zs(ss[0], 0, 1, 0), zs(ss[1], ks.o.minEasingY, ks.o.maxEasingY, 0), zs(ss[2], 0, 1, 1), zs(ss[3], ks.o.minEasingY, ks.o.maxEasingY, 1)] : "linear"
    }

    function Ms(ss) {
      if (ss) return {
        maxYaw: zs(ss.maxYaw, 0, ks.o.maxPlayerLook, 0),
        maxPitch: zs(ss.maxPitch, 0, ks.o.maxPlayerLook, 0),
        returnMs: hs(ss.returnMs, 0, ks.o.maxReturnMs)
      }
    }
    const ws = new RegExp(ks.c);

    function Xs(ss) {
      var Cs;
      if ("object" !== typeof ss || null === ss) return;
      const ts = ks.o.maxTransitionMs,
        os = ks.o.minTransitionFadeMs;
      return {
        colour: "string" === typeof ss.colour && ws.test(ss.colour) ? ss.colour : ks.g,
        outMs: zs(ss.outMs, os, ts, os),
        holdMs: zs(null !== (Cs = ss.holdMs) && void 0 !== Cs ? Cs : 0, 0, ts, 0),
        inMs: zs(ss.inMs, os, ts, os)
      }
    }

    function As(ss) {
      return !0 === ss || void 0
    }

    function Ss(ss) {
      if ("object" !== typeof ss || null === ss) return !1;
      const Cs = ss.lookAt;
      return Number.isFinite(ss.timeMs) && (0, os.n)(ss.position, 3) && (void 0 === Cs || "string" === typeof Cs || (0, os.n)(Cs, 3))
    }

    function us(ss) {
      return {
        ...ss,
        timeMs: zs(ss.timeMs, 0, ks.o.maxPathMs, 0),
        position: ps(ss.position),
        lookAt: xs(ss.lookAt),
        lookDirection: Hs(ss.lookDirection),
        fov: hs(ss.fov, ks.o.minFov, ks.o.maxFov),
        easing: Ts(ss.easing)
      }
    }

    function ns(ss) {
      const Cs = [];
      if (!Array.isArray(ss)) return Cs;
      for (const ts of ss.slice(0, ks.o.maxKeyframes)) {
        if (!Ss(ts)) continue;
        const ss = us(ts);
        (0 === Cs.length || ss.timeMs > Cs[Cs.length - 1].timeMs) && Cs.push(ss)
      }
      return Cs
    }

    function vs(ss) {
      if ("object" !== typeof ss || null === ss) return {
        mode: "default"
      };
      const Cs = {
          blendInMs: hs(ss.blendInMs, 0, ks.o.maxBlendInMs),
          blendEasing: Ts(ss.blendEasing),
          transition: Xs(ss.transition),
          letterbox: As(ss.letterbox),
          hideHud: As(ss.hideHud)
        },
        ts = {
          mode: "default",
          ...Cs
        };
      if ("default" === ss.mode || "fixed" === ss.mode && !(0, os.n)(ss.position, 3)) return ts;
      const Es = {
        ...Cs,
        fov: hs(ss.fov, ks.o.minFov, ks.o.maxFov),
        playerFacing: (Ds = ss.playerFacing, Ps.includes(Ds) ? Ds : void 0),
        playerLook: Ms(ss.playerLook)
      };
      var Ds, qs, ws;
      switch (ss.mode) {
        case "fixed":
          return {
            ...ss, ...Es, position: ps(ss.position), lookAt: xs(ss.lookAt), lookDirection: Hs(ss.lookDirection)
          };
        case "follow":
          return {
            ...ss, ...Es, target: "string" === typeof ss.target ? ss.target : void 0, anchor: (ws = ss.anchor, Os.includes(ws) ? ws : void 0), lookAt: xs(ss.lookAt), offset: (qs = ss.offset, Array.isArray(qs) ? [zs(qs[0], -ks.o.maxOffset, ks.o.maxOffset, 0), zs(qs[1], -ks.o.maxOffset, ks.o.maxOffset, 0), zs(qs[2], -ks.o.maxOffset, ks.o.maxOffset, 0)] : [0, 0, 0]), lookDirection: Hs(ss.lookDirection), smoothMs: hs(ss.smoothMs, 0, ks.o.maxSmoothMs)
          };
        case "path":
          return {
            ...ss, ...Es, keyframes: ns(ss.keyframes)
          };
        case "frame":
          return {
            ...ss, ...Es, targets: fs(ss.targets), viewHeading: hs(ss.viewHeading, -ks.o.maxFrameHeading, ks.o.maxFrameHeading), viewElevation: hs(ss.viewElevation, 0, ks.o.maxFrameElevation), padding: hs(ss.padding, 0, ks.o.maxFrameDistance), closestDistance: hs(ss.closestDistance, 0, ks.o.maxFrameDistance), furthestDistance: hs(ss.furthestDistance, 0, ks.o.maxFrameDistance), smoothMs: hs(ss.smoothMs, 0, ks.o.maxSmoothMs)
          };
        default:
          return ts
      }
    }
  },
  42421: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => ks
    });
    const ks = {
      message: [{
        translationKey: "general:bunnyHoppingDisabled"
      }],
      timeoutLength: 2e3,
      type: "Error"
    }
  },
  42304: (ss, Cs, ts) => {
    function ks(ss, Cs) {
      return Cs.set(ss), Cs
    }
    ts.d(Cs, {
      c: () => ks
    })
  },
  42299: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => Ps
    });
    var ks = ts(3906),
      os = ts.n(ks);
    const Es = [1, 1, 1];

    function Ps(ss) {
      if (!ss) return [...Es];
      try {
        const [Cs, ts, ks] = os()(ss).rgb().array();
        return [Cs / 255, ts / 255, ks / 255]
      } catch (Cs) {
        return console.warn(`Invalid groundArrowPath colour "${ss}":`, Cs), [...Es]
      }
    }
  },
  42416: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => Os,
      f: () => hs,
      g: () => zs
    });
    var ks = ts(912),
      os = ts(4671);
    const Es = /\/textures\/skyBoxes\/(space_blue|space_lightblue|space_red_2|space_white)\/(_[np][xyz]\.jpg)$/,
      Ps = 512;

    function Os(ss) {
      var Cs;
      const ts = Math.min(screen.width, screen.height) * (null !== (Cs = (0, ks.e)()) && void 0 !== Cs ? Cs : (0, os.k)());
      return Math.max(window.innerHeight * (0, os.k)(), ts) / (0, os.l)(ss)
    }

    function zs(ss, Cs, ts) {
      return Cs / (2 * Math.tan(ts / 2)) > Ps ? ss : hs(ss)
    }

    function hs(ss) {
      return ss.map((ss => ss.replace(Es, "/textures/skyBoxes/$1/1024/$2")))
    }
  },
  42143: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => hs,
      d: () => ps,
      h: () => xs
    });
    const ks = "waterEnter",
      os = "waterDive",
      Es = "waterSwim",
      Ps = "waterUnder",
      Os = "waterMove",
      zs = "waterBubble",
      hs = [Ps, Os],
      ps = [ks, os, Es, zs, ...hs];
    class xs {
      constructor(ss) {
        this.host = ss, this.primed = !1, this.bodyIn = !1, this.eyeIn = !1, this.outSinceMs = -1 / 0, this.outY = 0, this.outPeak = -1 / 0, this.outLanded = !1, this.floorMs = -1 / 0, this.floorY = 0, this.lastSplashMs = -1 / 0, this.swum = 0, this.eyeOutSinceMs = -1 / 0, this.eyeInSinceMs = 1 / 0, this.looping = !1, this.loopQuietSinceMs = 1 / 0, this.speed = 0, this.speedMs = -1 / 0, this.moveLevel = 0, this.moveMs = -1 / 0, this.nextBubbleMs = 1 / 0, this.prevHspeed = 0
      }
      kD(ss) {
        const Cs = ss.eligible && ss.bodyInWater,
          ts = ss.eligible && ss.eyeInWater;
        this.primed || (this.primed = !0, this.bodyIn = Cs, this.outSinceMs = Cs ? 1 / 0 : -1 / 0, this.left(ss.y, !1)), Cs !== this.bodyIn ? (this.bodyIn = Cs, Cs ? this.enter(ss) : (this.outSinceMs = ss.nowMs, this.left(ss.y, ss.onGround || ss.nowMs - this.floorMs <= 500 && ss.y - this.floorY <= 1.5))) : Cs || (ss.jumped && this.left(ss.y, !1), ss.y > this.outPeak && (this.outPeak = ss.y), this.outLanded ||= ss.onGround), Cs && ss.onGround && (this.floorMs = ss.nowMs, this.floorY = ss.y), Cs && !ss.onGround && ss.hspeed >= 1 && ss.kx > 0 && (this.swum += ss.kx, this.swum >= 3 && (this.swum = 0, this.host.play(Es, .1, .9 + .2 * this.host.random()))), this.swimSpeed(ss, Cs), this.eye(ts, Cs, ss.nowMs), this.prevHspeed = Number.isFinite(ss.hspeed) ? ss.hspeed : 0
      }
      reset() {
        if (this.looping) {
          for (const ss of hs) this.host.stopLoop(ss);
          this.looping = !1
        }
        this.eyeIn = !1, this.host.muffle(!1), this.primed = !1, this.bodyIn = !1, this.swum = 0, this.loopQuietSinceMs = 1 / 0, this.eyeOutSinceMs = -1 / 0, this.eyeInSinceMs = 1 / 0, this.outPeak = -1 / 0, this.outLanded = !1, this.floorMs = -1 / 0, this.speed = 0, this.speedMs = -1 / 0, this.moveLevel = 0, this.moveMs = -1 / 0, this.nextBubbleMs = 1 / 0, this.prevHspeed = 0
      }
      left(ss, Cs) {
        this.outY = ss, this.outPeak = ss, this.outLanded = Cs
      }
      enter(ss) {
        const Cs = ss.nowMs - this.outSinceMs;
        this.outSinceMs = 1 / 0;
        const ts = Cs >= 1e3,
          Es = this.outLanded || this.outPeak - this.outY >= 1;
        (ts || Es) && (this.swum = 0);
        const Ps = ss.nowMs - this.lastSplashMs;
        if (ss.jumped || !ts && !Es || !(Ps >= 500)) return;
        const Os = -Math.min(ss.YM, ss.prevVy),
          zs = ts ? Math.max(Os, Math.min(.5 * Math.max(ss.hspeed, this.prevHspeed), 14)) : Os;
        if (!(zs >= 2)) return;
        this.lastSplashMs = ss.nowMs;
        const hs = Ps >= 1e3 ? 1 : .5,
          ps = this.host.random();
        zs >= 15 ? this.host.play(os, hs * (.35 + .25 * Math.min(1, (zs - 15) / 9)), .92 + .08 * ps) : this.host.play(ks, hs * (.1 + (zs - 2) / 13 * .3), .95 + .15 * ps)
      }
      swimSpeed(ss, Cs) {
        if (!Cs && !this.eyeIn) return this.speed = 0, void(this.speedMs = ss.nowMs);
        const ts = Math.max(ss.hspeed, .5 * Math.abs(ss.YM)),
          ks = Math.max(0, Math.min(1, (ss.nowMs - this.speedMs) / 250));
        this.speed += ((Number.isFinite(ts) ? ts : 0) - this.speed) * (Number.isNaN(ks) ? 1 : ks), this.speedMs = ss.nowMs
      }
      swimLayer(ss) {
        const Cs = Math.max(0, Math.min(1, (this.speed - 1) / 4.5)),
          ts = .16 * Cs * Math.sqrt(Cs),
          ks = Math.abs(ts - this.moveLevel);
        !(ks >= .02 || ks > 0 && (ts <= 0 || ts >= .16)) || ss - this.moveMs < 300 || (this.moveLevel = ts, this.moveMs = ss, this.host.fadeLoop(Os, ts, 300))
      }
      eye(ss, Cs, ts) {
        if (ss) {
          if (this.eyeOutSinceMs = -1 / 0, !this.eyeIn) {
            if (this.eyeInSinceMs === 1 / 0 && (this.eyeInSinceMs = ts), !(ts - this.eyeInSinceMs >= 200)) return;
            if (this.eyeIn = !0, this.host.muffle(!0), !this.looping) {
              for (const ss of hs) this.host.startLoop(ss);
              this.looping = !0
            }
            this.host.fadeLoop(Ps, .06, 300), this.loopQuietSinceMs = 1 / 0, this.moveMs = -1 / 0, this.nextBubbleMs = ts + 1500 * (1 + this.host.random())
          }
          if (this.swimLayer(ts), ts >= this.nextBubbleMs) {
            this.nextBubbleMs = ts + 3e3 * (1 + 2 * this.host.random());
            const ss = .08 * (.5 + .5 * this.host.random());
            this.host.play(zs, ss, .75 + .6 * this.host.random())
          }
        } else {
          if (this.eyeInSinceMs = 1 / 0, this.eyeIn) return this.eyeOutSinceMs === -1 / 0 && (this.eyeOutSinceMs = ts), ts - this.eyeOutSinceMs >= (Cs ? 1e3 : 150) ? (this.eyeIn = !1, this.host.muffle(!1), this.host.fadeLoop(Ps, 0, 250), this.moveLevel > 0 && (this.host.fadeLoop(Os, 0, 250), this.moveLevel = 0), void(this.loopQuietSinceMs = ts)) : void this.swimLayer(ts);
          if (this.looping && ts - this.loopQuietSinceMs >= 3e3) {
            for (const ss of hs) this.host.stopLoop(ss);
            this.looping = !1, this.loopQuietSinceMs = 1 / 0
          }
        }
      }
    }
  },
  42286: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => os
    });
    var ks = ts(831);

    function os(ss, Cs, ts, os, Es, Ps, Os, zs, hs, ps, xs) {
      const Ds = ks.f.Zx,
        qs = Es - ts;
      let fs = qs * (Ps - os);
      ps.fill(0, 0, fs);
      for (let ks = Math.floor((zs - 1) / Ds);
        (ks + 1) * Ds > Os; ks--) {
        const Hs = ks * Ds;
        for (let Ts = Math.floor(ts / Ds); Ts * Ds < Es; Ts++) {
          const Ms = Ts * Ds,
            ws = Math.max(ts - Ms, 0),
            Xs = Math.min(Es - Ms, Ds);
          for (let Es = Math.floor(os / Ds); Es * Ds < Ps; Es++) {
            const As = ss(Ts, ks, Es);
            if (!As) continue;
            const Ss = Es * Ds,
              us = Math.max(os - Ss, 0),
              ns = Math.min(Ps - Ss, Ds),
              vs = As.Tf,
              ls = As.Xq,
              Vs = ls.data;
            for (let ss = Math.min(zs - 1 - Hs, Ds - 1); ss >= Math.max(Os - Hs, 0); ss--) {
              const ks = vs[ss],
                Es = ks === Cs;
              if (Es || 0 !== hs[ks]) {
                for (let Cs = ws; Cs < Xs; Cs++)
                  for (let Ps = us; Ps < ns; Ps++) {
                    const Os = (Ss + Ps - os) * qs + Ms + Cs - ts;
                    if (0 !== ps[Os]) continue;
                    const zs = Es ? Vs[ls.index(Cs, ss, Ps)] : ks;
                    0 !== hs[zs] && (ps[Os] = zs, xs[Os] = Hs + ss, fs--)
                  }
                if (0 === fs) return
              }
            }
          }
        }
      }
    }
  },
  36253: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => Es,
      f: () => Os,
      h: () => Ps,
      i: () => os,
      m: () => ks
    });
    const ks = {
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
      os = "/textures/dayNight/sun.png",
      Es = "/textures/dayNight/moon.png",
      Ps = "/textures/dayNight/stars",
      Os = ["_px.png", "_py.png", "_pz.png", "_nx.png", "_ny.png", "_nz.png"]
  },
  41608: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => zs,
      g: () => Es,
      k: () => Os,
      o: () => Ps,
      q: () => hs
    });
    const ks = 64,
      os = 8e3,
      Es = 20,
      Ps = 10,
      Os = 5e3,
      zs = Os + 3e3;

    function hs(ss, Cs) {
      const ts = JSON.stringify(Cs);
      return 0 === ss.length || ss.length > ks || ts.length > os ? (console.error(`Not sending game message ${JSON.stringify(ss.slice(0,ks))}: its type must be 1-${ks} characters and its data's JSON at most ${os} (${ts.length})`), null) : {
        Rz: ss,
        Lz: ts
      }
    }
  },
  42436: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => Es,
      f: () => Os
    });
    var ks = ts(404),
      os = ts(5893);
    const Es = new Set(os.n),
      Ps = new Map;

    function Os(ss, Cs) {
      let ts = Ps.get(Cs);
      void 0 === ts && (ts = new Map, Ps.set(Cs, ts));
      let os = ts.get(ss);
      return void 0 === os && (os = `${ss}${(0,ks.y)(Cs)}`, ts.set(ss, os)), os
    }
  },
  42386: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => xs,
      g: () => Ds,
      k: () => ks,
      m: () => os,
      o: () => hs,
      q: () => Es,
      s: () => ps,
      v: () => zs,
      w: () => Os
    });
    const ks = ["linear", "easeIn", "easeOut", "easeInOut"],
      os = ["feet", "eye"],
      Es = ["movement", "camera", "cursor"],
      Ps = ["targets", "playerFacing", "blendInMs", "blendEasing", "transition", "letterbox", "hideHud"];

    function Os(ss, Cs) {
      return zs(ss, Cs, Ps)
    }

    function zs(ss, Cs) {
      let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      if (ss === Cs || Number.isNaN(ss) && Number.isNaN(Cs)) return !0;
      if ("object" !== typeof ss || "object" !== typeof Cs || null === ss || null === Cs || Array.isArray(ss) !== Array.isArray(Cs)) return !1;
      const ks = ss,
        os = Cs;
      for (const Es of new Set([...Object.keys(ks), ...Object.keys(os)]))
        if (!ts.includes(Es) && !zs(ks[Es], os[Es])) return !1;
      return !0
    }
    const hs = {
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
      ps = "^-[1-9][0-9]*$",
      xs = "^#[0-9a-fA-F]{6}$",
      Ds = "#000000"
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);