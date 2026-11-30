export const id = 217;
export const ids = [217];
export const modules = {
  40736: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => Ds,
      g: () => ws
    });
    const Ts = new Map;

    function ws(ss, Qs) {
      Ts.set(ss, Qs)
    }

    function Ds(ss) {
      return ss ? Ts.get(ss) : void 0
    }
  },
  41764: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => ws
    });
    var Ts = fs(40236);

    function ws(ss, Qs, fs) {
      var ws, Ds, Ks, ls, Fs, vs, Us;
      const Hs = (0, Ts.e)(ss, Qs, fs[0], fs[1], fs[2]),
        as = Hs ? null !== (ws = Hs.textCell) && void 0 !== ws ? ws : Hs.rect.anchor : fs,
        Bs = Qs(as[0], as[1], as[2]);
      return {
        pos: [fs[0], fs[1], fs[2]],
        noticeboardSpan: Hs && {
          width: Hs.rect.width,
          height: Hs.rect.height
        },
        text: null !== (Ds = null === Bs || void 0 === Bs || null === (Ks = Bs.persisted) || void 0 === Ks || null === (ls = Ks.shared) || void 0 === ls ? void 0 : ls.text) && void 0 !== Ds ? Ds : "",
        textSize: null !== (Fs = null === Bs || void 0 === Bs || null === (vs = Bs.persisted) || void 0 === vs || null === (Us = vs.shared) || void 0 === Us ? void 0 : Us.textSize) && void 0 !== Fs ? Fs : null
      }
    }
  },
  40526: (ss, Qs, fs) => {
    function Ts(ss) {
      switch (ss.kind) {
        case void 0:
        case "flatEmissive":
          return !1;
        case "chevronPath":
        case "furnaceFire":
          return !0
      }
    }
    fs.d(Qs, {
      c: () => ws,
      d: () => Ds,
      g: () => Ts
    });
    const ws = 4,
      Ds = 3
  },
  41239: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => ws,
      d: () => Ds
    });
    var Ts = fs(351);
    const ws = new Set(["bedwars", "bridgeBattle", "buildAFactory2", "classic", "clutch", "containmentBreach", "cooking", "defusal", "frontline", "goalRush", "greenville", "hideseek", "luckyBedwars", "murderMystery", "ninetyNineNights", "oneBlock", "plots", "pvpCiv", "secretSanta", "shooting", "skyIslands", "skyblock", "tsunami"]);
    class Ds {
      constructor(ss) {
        this.importGame = ss, this.loads = new Map, this.loaded = new Map
      }
      load(ss) {
        const Qs = (0, Ts.kc)(ss);
        if (!ws.has(Qs)) return Promise.resolve(void 0);
        let fs = this.loads.get(Qs);
        return fs || (fs = this.importGame(Qs).then((ss => {
          const fs = ss.default;
          if ("function" !== typeof fs) throw new Error(`${Qs}'s client code has no default-exported factory`);
          return this.loaded.set(Qs, fs), fs
        })).catch((ss => {
          throw this.loads.delete(Qs), ss
        })), this.loads.set(Qs, fs)), fs
      }
      loadedFactory(ss) {
        const Qs = (0, Ts.kc)(ss);
        if (!ws.has(Qs)) return;
        const fs = this.loaded.get(Qs);
        if (!fs) throw new Error(`${Qs}'s client code started before it loaded`);
        return fs
      }
    }
  },
  41237: (ss, Qs, fs) => {
    function Ts(ss, Qs) {
      return Object.values({
        ...ss,
        ...Qs
      }).filter((ss => null !== ss))
    }
    fs.d(Qs, {
      c: () => Ts
    })
  },
  41771: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => Ks
    });
    var Ts = fs(10767),
      ws = fs(35737),
      Ds = fs(4740);

    function Ks(ss) {
      if (ss === Ts.d) return 0;
      const Qs = (0, Ds.e)(ss);
      if (void 0 !== Qs && Qs <= ws.MAX_BLOCK_ID) return Qs;
      const fs = (0, Ds.e)(ss.split("|")[0]);
      if (void 0 !== fs && fs <= ws.MAX_BLOCK_ID && (0, ws.rootMetaDescOf)(fs) === ss) return fs;
      throw new Error(`Invalid block name. You sent ${ss}. The only valid block names are 'Air' and those contained within the blockMetadata.ts file`)
    }
  },
  41278: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => ws
    });
    var Ts = fs(20);
    class ws {
      constructor(ss) {
        this.screen = ss, this.hidesHud = !1
      }
      show(ss, Qs) {
        this.screen.setFade(ss.colour, ss.alpha), this.screen.setLetterbox(!0 === Qs.letterbox, ss.alpha < 1), this.setHudHidden(!0 === Qs.hideHud)
      }
      clear() {
        this.screen.clear(), this.setHudHidden(!1)
      }
      setHudHidden(ss) {
        this.hidesHud !== ss && (this.hidesHud = ss, Ts.d.set({
          isUiHiddenByCamera: ss
        }))
      }
    }
  },
  41273: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => Ds,
      c: () => ws
    });
    var Ts = fs(38725);

    function ws(ss) {
      var Qs;
      const fs = "default" === ss.mode ? "movement" : null !== (Qs = ss.playerFacing) && void 0 !== Qs ? Qs : "movement";
      return "cursor" === fs ? {
        facing: fs,
        mouseTurns: null
      } : {
        facing: fs,
        mouseTurns: "default" !== ss.mode && void 0 !== ss.playerLook ? "look" : "view"
      }
    }

    function Ds(ss, Qs, fs, ws, Ds, Ks) {
      return Ks.Qq = 0, Ks.wq = 0, Ks.pointedAt = void 0, void 0 !== ws ? Ds ? (Ks.pointedAt = ws, ss) : (0, Ts.z)(ws.heading) : Ds ? (Ks.Qq = Qs, Ks.wq = fs, ss) : (0, Ts.z)(ss + Qs)
    }
  },
  41260: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => Xs
    });
    var Ts = fs(41262),
      ws = fs(38725),
      Ds = fs(38957);

    function Ks(ss, Qs, fs, Ts) {
      if (!(Ts > 0)) return Qs;
      const ws = Qs > ss ? Math.min(Qs, ss + fs / Ts) : Math.max(Qs, ss - fs / Ts);
      return Math.abs(Qs - ws) < 1e-9 ? Qs : ws
    }
    class ls {
      constructor() {
        this.phase = null, this.outMs = 0, this.holdMs = 0, this.inMs = 0, this.lq = 0, this.sinceTurnMs = 1 / 0, this.clearMs = 1 / 0, this.waiting = null, this.screen = {
          colour: Ts.f,
          alpha: 0
        }
      }
      getScreen() {
        return this.screen
      }
      fadeOut(ss) {
        !this.isGoingOut() && this.sinceTurnMs < Ts.p.minFadeTurnMs ? this.waiting = {
          turn: "out",
          transition: ss
        } : (this.waiting = null, this.startOut(ss))
      }
      fadeIn(ss) {
        this.isGoingOut() ? this.sinceTurnMs < Ts.p.minFadeTurnMs ? this.waiting = {
          turn: "in",
          minMs: ss
        } : (this.waiting = null, this.startIn(ss)) : this.waiting = null
      }
      advance(ss) {
        const Qs = this.waiting;
        if (null === Qs) return this.step(ss);
        const fs = Ts.p.minFadeTurnMs - this.sinceTurnMs;
        if (fs > ss) return this.step(ss);
        const ws = this.step(fs);
        return this.waiting = null, "out" === Qs.turn ? this.startOut(Qs.transition) : this.startIn(Qs.minMs), this.step(ss - fs) || ws
      }
      isGoingOut() {
        return "out" === this.phase || "hold" === this.phase
      }
      startOut(ss) {
        ("in" === this.phase || null === this.phase && this.clearMs < Ts.p.minFadeTurnMs) && (this.sinceTurnMs = 0), this.phase = "out", 0 === this.screen.alpha && (this.screen.colour = ss.colour), this.outMs = ss.outMs, this.holdMs = ss.holdMs, this.inMs = ss.inMs
      }
      startIn(ss) {
        this.isGoingOut() && (this.sinceTurnMs = 0), this.phase = "in", this.inMs = Math.max(ss, this.inMs)
      }
      step(ss) {
        const Qs = this.screen;
        this.sinceTurnMs += ss, null === this.phase && (this.clearMs += ss);
        let fs = !1,
          ws = ss;
        if ("out" === this.phase) {
          const Ts = (1 - Qs.alpha) * this.outMs;
          if (Qs.alpha = Ks(Qs.alpha, 1, ss, this.outMs), Qs.alpha < 1) return !1;
          this.phase = "hold", this.lq = 0, ws = Math.max(0, ss - Ts), fs = !0
        }
        let Ds = ss;
        if ("hold" === this.phase) {
          this.lq += ws;
          const ss = Math.min(this.lq - this.holdMs, this.sinceTurnMs - Ts.p.minFadeTurnMs);
          if (ss < 0 || fs) return fs;
          this.phase = "in", this.sinceTurnMs = ss, Ds = ss
        }
        return "in" === this.phase && (Qs.alpha = Ks(Qs.alpha, 0, Ds, this.inMs), Qs.alpha <= 0 && (this.phase = null, this.clearMs = 0)), fs
      }
    }
    var Fs = fs(41246),
      vs = fs(41265),
      Us = fs(2110),
      Hs = fs(38666);

    function as(ss, Qs) {
      for (let fs = 0; fs < Qs.length; fs++) Qs[fs] = ss[fs]
    }

    function Bs(ss, Qs) {
      var fs;
      return null !== (fs = ss.fov) && void 0 !== fs ? fs : Qs.getDefaultFov()
    }

    function Os(ss, Qs, fs, Ts, ws) {
      const Ds = 2 / Ts,
        Ks = Math.exp(-Ds * ws);
      for (let ls = 0; ls < ss.length; ls++) {
        const Ts = ss[ls] - fs[ls],
          Fs = (Qs[ls] + Ds * Ts) * ws;
        ss[ls] = fs[ls] + (Ts + Fs) * Ks, Qs[ls] = (Qs[ls] - Ds * Fs) * Ks
      }
    }
    class As {
      constructor(ss, Qs, fs, Ts) {
        var Ds, Ks, ls, Fs, vs;
        this.settings = ss, this.tH = Qs, this.targets = fs, this.base = void 0, this.closestDistance = void 0, this.furthestDistance = void 0, this.goal = void 0, this.framedTargets = !1, this.smoothed = [0, 0, 0, 0, 0, 0], this.vM = [0, 0, 0, 0, 0, 0], this.started = !1, this.angles = {
          heading: 0,
          pitch: 0
        }, this.points = [], this.forward = [0, 0, 0], this.base = {
          heading: (0, ws.z)((0, Us.f)(null !== (Ds = ss.viewHeading) && void 0 !== Ds ? Ds : 0)),
          pitch: (0, ws.h)((0, Us.f)(null !== (Ks = ss.viewElevation) && void 0 !== Ks ? Ks : 45))
        }, this.closestDistance = null !== (ls = ss.closestDistance) && void 0 !== ls ? ls : Math.min(6, null !== (Fs = ss.furthestDistance) && void 0 !== Fs ? Fs : 1 / 0), this.furthestDistance = null !== (vs = ss.furthestDistance) && void 0 !== vs ? vs : Math.max(64, this.closestDistance);
        const Hs = (0, ws.f)(this.base.heading, this.base.pitch, this.forward),
          as = Ts.position,
          Bs = this.closestDistance;
        this.goal = [as[0] + Hs[0] * Bs, as[1] + Hs[1] * Bs, as[2] + Hs[2] * Bs, Bs, this.base.heading, this.base.pitch]
      }
      update(ss, Qs, fs) {
        var Ts, Ds;
        this.placeGoal(null !== (Ts = this.settings.fov) && void 0 !== Ts ? Ts : this.tH.getBaseFov()), this.goal[4] = (0, ws.E)(this.smoothed[4], this.base.heading), this.goal[5] = this.base.pitch;
        const Ks = null !== (Ds = this.settings.smoothMs) && void 0 !== Ds ? Ds : 400;
        !this.started || Ks < 1 ? (as(this.goal, this.smoothed), this.vM.fill(0), this.started = !0) : Os(this.smoothed, this.vM, this.goal, Ks, ss), this.angles.heading = this.smoothed[4], this.angles.pitch = (0, ws.h)(this.smoothed[5]), Qs.apply(this.angles, fs);
        const ls = (0, ws.f)(fs.heading, fs.pitch, this.forward);
        for (let ws = 0; ws < 3; ws++) fs.position[ws] = this.smoothed[ws] - ls[ws] * this.smoothed[3];
        fs.fov = Bs(this.settings, this.tH)
      }
      continueFrom(ss) {
        ss instanceof As && (as(ss.goal, this.goal), as(ss.smoothed, this.smoothed), as(ss.vM, this.vM), this.framedTargets = ss.framedTargets, this.started = ss.started)
      }
      reset() {
        this.vM.fill(0), this.started = !1
      }
      placeGoal(ss) {
        var Qs;
        let fs = 0;
        for (const Us of this.settings.targets) {
          const ss = this.targets.currentAimPoint(Us);
          ss && (0, Fs.g)(ss, this.pointAt(fs++))
        }
        if (fs > 0) this.framedTargets = !0;
        else if (!this.framedTargets) {
          const ss = this.targets.aimPoint(this.tH.localPlayerId);
          ss && (0, Fs.g)(ss, this.pointAt(fs++))
        }
        const Ts = this.goal;
        if (0 === fs) return void(Ts[3] = this.withinDistances(Ts[3]));
        for (let Fs = 0; Fs < 3; Fs++) {
          let ss = 1 / 0,
            Qs = -1 / 0;
          for (let Ts = 0; Ts < fs; Ts++) ss = Math.min(ss, this.points[Ts][Fs]), Qs = Math.max(Qs, this.points[Ts][Fs]);
          Ts[Fs] = (ss + Qs) / 2
        }
        let ws = 0;
        for (let Fs = 0; Fs < fs; Fs++) {
          const ss = this.points[Fs];
          ws = Math.max(ws, Math.hypot(ss[0] - Ts[0], ss[1] - Ts[1], ss[2] - Ts[2]))
        }
        const Ds = Math.tan((0, Us.f)(ss) / 2),
          Ks = Math.atan(Ds * (!0 === this.settings.letterbox ? Hs.i : 1)),
          ls = Math.atan(Ds * this.tH.getAspectRatio()),
          vs = (ws + (null !== (Qs = this.settings.padding) && void 0 !== Qs ? Qs : 2)) / Math.sin(Math.min(Ks, ls));
        Ts[3] = this.withinDistances(vs)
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
        this.limits = ss, this.yawOffset = 0, this.pitchOffset = 0, this.sM = 0, this.pointedAt = null
      }
      continueFrom(ss) {
        this.limits && (this.yawOffset = ss.yawOffset, this.pitchOffset = ss.pitchOffset, this.sM = ss.sM)
      }
      update(ss, Qs) {
        const fs = this.limits;
        if (!fs) return;
        const Ts = Number.isFinite(Qs.Qq) ? Qs.Qq : 0,
          ws = Number.isFinite(Qs.wq) ? Qs.wq : 0;
        if (Qs.pointedAt) this.sM = 0, this.pointedAt = {
          heading: Qs.pointedAt.heading,
          pitch: Qs.pointedAt.pitch
        };
        else if (0 !== Ts || 0 !== ws) this.sM = 0, this.yawOffset += Ts, this.pitchOffset += ws;
        else {
          const Qs = Math.max(0, this.sM + ss - 200) - Math.max(0, this.sM - 200);
          if (this.sM += ss, void 0 !== fs.returnMs && Qs > 0) {
            const ss = fs.returnMs > 0 ? Math.exp(-3 * Qs / fs.returnMs) : 0;
            this.yawOffset *= ss, this.pitchOffset *= ss
          }
        }
        this.clampOffsets(fs)
      }
      clampOffsets(ss) {
        if (ss.maxYaw >= 180) this.yawOffset = (0, ws.C)(0, this.yawOffset);
        else {
          const Qs = (0, Us.f)(ss.maxYaw);
          this.yawOffset = Math.max(-Qs, Math.min(Qs, this.yawOffset))
        }
        const Qs = (0, Us.f)(ss.maxPitch);
        this.pitchOffset = Math.max(-Qs, Math.min(Qs, this.pitchOffset))
      }
      apply(ss, Qs) {
        this.pointedAt && this.limits && (this.yawOffset = (0, ws.C)(ss.heading, this.pointedAt.heading), this.pitchOffset = this.pointedAt.pitch - ss.pitch, this.pointedAt = null, this.clampOffsets(this.limits));
        const fs = (0, ws.h)(ss.pitch + this.pitchOffset);
        this.pitchOffset = fs - ss.pitch, Qs.heading = (0, ws.z)(ss.heading + this.yawOffset), Qs.pitch = fs
      }
      unapply(ss, Qs) {
        Qs.heading = (0, ws.z)(ss.heading - this.yawOffset), Qs.pitch = (0, ws.h)(ss.pitch - this.pitchOffset)
      }
    }
    const ys = 1e-6;

    function es(ss) {
      return Math.sqrt(ss[0] * ss[0] + ss[1] * ss[1] + ss[2] * ss[2])
    }

    function ns(ss, Qs, fs, Ts, ws) {
      const Ds = ws * ws,
        Ks = Ds * ws;
      return (2 * Ks - 3 * Ds + 1) * ss + (Ks - 2 * Ds + ws) * Qs + (-2 * Ks + 3 * Ds) * fs + (Ks - Ds) * Ts
    }

    function Ns(ss, Qs, fs, Ts, ws) {
      const Ds = ws * ws;
      return (6 * Ds - 6 * ws) * ss + (3 * Ds - 4 * ws + 1) * Qs + (-6 * Ds + 6 * ws) * fs + (3 * Ds - 2 * ws) * Ts
    }

    function cs(ss, Qs) {
      const fs = Qs[0] - ss[0],
        Ts = Qs[1] - ss[1],
        ws = Qs[2] - ss[2];
      return Math.sqrt(fs * fs + Ts * Ts + ws * ws)
    }

    function Gs(ss, Qs, fs, Ts, ws, Ds) {
      for (let Ks = 0; Ks < 3; Ks++) Ds[Ks] = ws ? ss[Ks] * Ts : fs[Ks] - Qs[Ks];
      return ws && function(ss, Qs) {
        const fs = es(ss);
        if (fs > Qs) {
          const Ts = Qs / fs;
          ss[0] *= Ts, ss[1] *= Ts, ss[2] *= Ts
        }
      }(Ds, 3 * cs(Qs, fs)), Ds
    }

    function Cs(ss, Qs, fs, Ts) {
      for (let ws = 0; ws < 3; ws++) Ts[ws] = 6 * (Qs[ws] - ss[ws]) - 2 * fs[ws];
      if (es(Ts) < ys)
        for (let ws = 0; ws < 3; ws++) Ts[ws] = Qs[ws] - ss[ws];
      return Ts
    }

    function ks(ss, Qs) {
      return [2 * Qs[0] - ss[0], 2 * Qs[1] - ss[1], 2 * Qs[2] - ss[2]]
    }

    function hs(ss, Qs, fs, Ts, ws, Ds, Ks) {
      if (!Ds && !Ks) return 0;
      const ls = Ds ? ss : 2 * Qs - fs,
        Fs = Ks ? fs : 2 * Qs - ss,
        vs = Ds ? Ts : ws,
        Us = Ks ? ws : Ts,
        Hs = (Qs - ls) / vs,
        as = (Fs - Qs) / Us;
      if (Hs * as <= 0) return 0;
      const Bs = (Fs - ls) / (vs + Us),
        Os = 3 * Math.min(Math.abs(Hs), Math.abs(as));
      return Math.max(-Os, Math.min(Os, Bs))
    }

    function Zs(ss, Qs, fs, Ts, ws, Ds, Ks) {
      const {
        u: ls,
        segmentMs: Fs
      } = ss;
      if (!ss.curved) return fs + (Ts - fs) * ls;
      return ns(fs, hs(Qs, fs, Ts, ss.beforeMs, Fs, Ds, !0) * Fs, Ts, hs(fs, Ts, ws, Fs, ss.afterMs, !0, Ks) * Fs, ls)
    }

    function Ls(ss) {
      return Math.abs(ss.pitch) >= ws.c
    }
    class ds {
      constructor(ss, Qs, fs, Ts, ws) {
        this.nodes = ss, this.prevNodes = fs, this.nextNodes = Ts, this.tangents = void 0, this.derivative = [0, 0, 0], this.beforeAngles = {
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
        }, this.tangents = ss.map(((ss, fs) => this.nodeTangent(Qs, ws, fs)))
      }
      sample(ss, Qs, fs) {
        const {
          index: Ts,
          toIndex: Ds,
          segmentMs: Ks,
          curved: ls
        } = ss, Fs = this.fromAngles, vs = this.toAngles, Us = this.nodeAngles(Ts, fs.position, Qs, Fs), Hs = this.nodeAngles(Ds, fs.position, Qs, vs);
        if (Ks > 0 && "aim" !== Us && "aim" !== Hs && this.liveTangent(ss, Fs)) return fs.heading = (0, ws.z)(Fs.heading), void(fs.pitch = Fs.pitch);
        if ("none" === Us && "none" === Hs) return;
        !ls && Ks > 0 && ("tangent" === Us && this.liveTangent(ss, Fs), "tangent" === Hs && this.liveTangent(ss, vs)), "none" === Us ? (0, ws.l)(vs, Fs) : "none" === Hs && (0, ws.l)(Fs, vs);
        const as = ls && ss.beforeIndex >= 0 && "none" !== this.nodeAngles(ss.beforeIndex, fs.position, Qs, this.beforeAngles),
          Bs = ls && ss.afterIndex >= 0 && "none" !== this.nodeAngles(ss.afterIndex, fs.position, Qs, this.afterAngles),
          Os = (0, ws.E)(Fs.heading, vs.heading),
          As = Zs(ss, as ? (0, ws.E)(Fs.heading, this.beforeAngles.heading) : 0, Fs.heading, Os, Bs ? (0, ws.E)(Os, this.afterAngles.heading) : 0, as, Bs);
        fs.heading = (0, ws.z)(As), fs.pitch = (0, ws.h)(Zs(ss, this.beforeAngles.pitch, Fs.pitch, vs.pitch, this.afterAngles.pitch, as, Bs))
      }
      nodeAngles(ss, Qs, fs, Ts) {
        const ws = this.rawNodeAngles(ss, Qs, fs, Ts);
        return "none" !== ws && Ls(Ts) && !this.borrowHeading(this.prevNodes[ss], Qs, fs, Ts) && this.borrowHeading(this.nextNodes[ss], Qs, fs, Ts), ws
      }
      borrowHeading(ss, Qs, fs, Ts) {
        const ws = this.borrowedAngles;
        return !(ss < 0 || "none" === this.rawNodeAngles(ss, Qs, fs, ws) || Ls(ws)) && (Ts.heading = ws.heading, !0)
      }
      rawNodeAngles(ss, Qs, fs, Ts) {
        const Ds = this.nodes[ss].keyframe;
        if (Ds.lookDirection) return (0, ws.p)(Ds.lookDirection, Ts), "aim";
        if (void 0 !== Ds.lookAt) {
          const ss = fs(Ds.lookAt);
          if (ss) return (0, ws.v)(Qs, ss, Ts), "aim"
        }
        const Ks = this.tangents[ss];
        return Ks ? ((0, ws.l)(Ks, Ts), "tangent") : "none"
      }
      liveTangent(ss, Qs) {
        const fs = this.nodes[ss.index].position,
          Ts = this.nodes[ss.toIndex].position,
          Ds = this.derivative;
        for (let ws = 0; ws < 3; ws++) Ds[ws] = Ns(fs[ws], ss.fromTangent[ws], Ts[ws], ss.toTangent[ws], ss.u);
        return es(Ds) > 1e-9 ? ((0, ws.p)(Ds, Qs), !0) : !(cs(fs, Ts) < ys) && ((0, ws.p)(Cs(fs, Ts, ss.u < .5 ? ss.toTangent : ss.fromTangent, Ds), Qs), !0)
      }
      nodeTangent(ss, Qs, fs) {
        var Ts;
        const Ds = ss[fs];
        if (es(Ds) > 1e-9) return (0, ws.p)(Ds, {
          heading: 0,
          pitch: 0
        });
        const Ks = null !== (Ts = this.restDirectionTo(fs, fs + 1, ss, Qs)) && void 0 !== Ts ? Ts : this.restDirectionTo(fs, fs - 1, ss, Qs);
        return Ks ? (0, ws.p)(Ks, {
          heading: 0,
          pitch: 0
        }) : null
      }
      restDirectionTo(ss, Qs, fs, Ts) {
        const ws = this.nodes[ss],
          Ds = this.nodes[Qs];
        if (!Ds || cs(ws.position, Ds.position) < ys) return null;
        const [Ks, ls] = Qs > ss ? [ws, Ds] : [Ds, ws], Fs = Gs(fs[Qs], Ks.position, ls.position, ls.timeMs - Ks.timeMs, Ts, [0, 0, 0]);
        return Cs(Ks.position, ls.position, Fs, [0, 0, 0])
      }
    }

    function ts(ss, Qs) {
      const fs = ss.lookDirection || Qs.lookDirection ? function(ss, Qs) {
        if (!ss || !Qs) return ss === Qs;
        const fs = es(ss),
          Ts = es(Qs);
        return Math.hypot(ss[0] / fs - Qs[0] / Ts, ss[1] / fs - Qs[1] / Ts, ss[2] / fs - Qs[2] / Ts) < ys
      }(ss.lookDirection, Qs.lookDirection) : (Ts = ss.lookAt, ws = Qs.lookAt, "object" !== typeof Ts || "object" !== typeof ws ? Ts === ws : cs(Ts, ws) < ys);
      var Ts, ws;
      return cs(ss.position, Qs.position) < ys && ss.fov === Qs.fov && fs
    }
    class rs {
      constructor(ss, Qs, fs) {
        if (this.smooth = Qs, this.nodes = void 0, this.velocities = void 0, this.prevNodes = void 0, this.nextNodes = void 0, this.prevGaps = void 0, this.nextGaps = void 0, this.loopMs = void 0, this.aim = void 0, this.segment = {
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
        for (let Ds = 1; Ds < ss.length; Ds++)
          if (!(ss[Ds].timeMs > ss[Ds - 1].timeMs)) throw new Error("Camera path keyframe times must strictly increase");
        this.nodes = ss.map((ss => {
          var Qs;
          return {
            timeMs: ss.timeMs,
            position: [...ss.position],
            keyframe: ss,
            easing: (0, Ds.o)(null !== (Qs = ss.easing) && void 0 !== Qs ? Qs : "linear")
          }
        }));
        const Ts = this.nodes[0],
          ws = this.nodes[this.nodes.length - 1],
          Ks = fs && this.nodes.length > 1;
        Ks && !ts(Ts.keyframe, ws.keyframe) && this.nodes.push({
          ...Ts,
          timeMs: ws.timeMs + (ws.timeMs - Ts.timeMs) / (this.nodes.length - 1)
        }), this.loopMs = Ks ? this.nodes[this.nodes.length - 1].timeMs - Ts.timeMs : 0, this.prevNodes = this.nodes.map(((ss, Qs) => this.neighbour(Qs, -1))), this.nextNodes = this.nodes.map(((ss, Qs) => this.neighbour(Qs, 1))), this.prevGaps = this.prevNodes.map(((ss, Qs) => ss >= 0 ? this.gapMs(Qs, -1) : 0)), this.nextGaps = this.nextNodes.map(((ss, Qs) => ss >= 0 ? this.gapMs(Qs, 1) : 0)), this.velocities = this.nodes.map(((ss, Qs) => {
          const fs = this.prevNodes[Qs],
            Ts = this.nextNodes[Qs];
          return function(ss, Qs, fs, Ts, ws, Ds) {
            if (Ds[0] = 0, Ds[1] = 0, Ds[2] = 0, !ss && !fs) return Ds;
            const Ks = null !== ss && void 0 !== ss ? ss : ks(null !== fs && void 0 !== fs ? fs : Qs, Qs),
              ls = null !== fs && void 0 !== fs ? fs : ks(null !== ss && void 0 !== ss ? ss : Qs, Qs),
              Fs = ss ? Ts : ws,
              vs = fs ? ws : Ts,
              Us = cs(Ks, Qs),
              Hs = cs(Qs, ls);
            if (Us < ys || Hs < ys) return Ds;
            const as = Math.sqrt(Us),
              Bs = Math.sqrt(Hs),
              Os = (as + Bs) / (Fs + vs);
            for (let As = 0; As < 3; As++) {
              const ss = (Qs[As] - Ks[As]) / as - (ls[As] - Ks[As]) / (as + Bs) + (ls[As] - Qs[As]) / Bs;
              Ds[As] = ss * Os
            }
            return Ds
          }(fs >= 0 ? this.nodes[fs].position : null, ss.position, Ts >= 0 ? this.nodes[Ts].position : null, this.prevGaps[Qs], this.nextGaps[Qs], [0, 0, 0])
        })), this.aim = new ds(this.nodes, this.velocities, this.prevNodes, this.nextNodes, Qs)
      }
      sample(ss, Qs, fs, Ts) {
        const ws = this.findSegment(this.pathTime(ss));
        this.samplePosition(ws, Ts.position), this.aim.sample(ws, Qs, Ts);
        const {
          beforeIndex: Ds,
          afterIndex: Ks
        } = ws;
        Ts.fov = Zs(ws, Ds >= 0 ? this.fovAt(Ds, fs) : 0, this.fovAt(ws.index, fs), this.fovAt(ws.toIndex, fs), Ks >= 0 ? this.fovAt(Ks, fs) : 0, Ds >= 0, Ks >= 0)
      }
      pathTime(ss) {
        const Qs = this.nodes[0].timeMs;
        if (this.loopMs <= 0 || ss <= Qs) return ss;
        const fs = ss - Qs;
        return Qs + fs - this.loopMs * Math.floor(fs / this.loopMs)
      }
      findSegment(ss) {
        const Qs = this.nodes,
          fs = this.segment;
        let Ts = fs.index;
        for (ss < Qs[Ts].timeMs && (Ts = 0); Ts < Qs.length - 2 && Qs[Ts + 1].timeMs <= ss;) Ts++;
        const ws = Math.min(Ts + 1, Qs.length - 1),
          Ks = Qs[ws].timeMs - Qs[Ts].timeMs;
        return fs.index = Ts, fs.toIndex = ws, fs.segmentMs = Ks, fs.u = Ks > 0 ? (0, Ds.l)((ss - Qs[Ts].timeMs) / Ks, Qs[Ts].easing) : 1, fs.curved = this.smooth && Ks > 0, fs.beforeIndex = this.prevNodes[Ts], fs.afterIndex = this.nextNodes[ws], fs.beforeMs = this.prevGaps[Ts], fs.afterMs = this.nextGaps[ws], fs
      }
      samplePosition(ss, Qs) {
        const {
          fromTangent: fs,
          toTangent: Ts,
          curved: ws
        } = ss, Ds = this.nodes[ss.index].position, Ks = this.nodes[ss.toIndex].position;
        Gs(this.velocities[ss.index], Ds, Ks, ss.segmentMs, ws, fs), Gs(this.velocities[ss.toIndex], Ds, Ks, ss.segmentMs, ws, Ts);
        const ls = ss.u;
        for (let Fs = 0; Fs < 3; Fs++) Qs[Fs] = ws ? ns(Ds[Fs], fs[Fs], Ks[Fs], Ts[Fs], ls) : Ds[Fs] + (Ks[Fs] - Ds[Fs]) * ls
      }
      fovAt(ss, Qs) {
        var fs;
        return null !== (fs = this.nodes[ss].keyframe.fov) && void 0 !== fs ? fs : Qs
      }
      neighbour(ss, Qs) {
        const fs = this.nodes.length - 1,
          Ts = ss + Qs;
        return Ts >= 0 && Ts <= fs ? Ts : this.loopMs <= 0 || fs < 2 ? -1 : Ts < 0 ? fs - 1 : 1
      }
      gapMs(ss, Qs) {
        const fs = this.nodes.length - 1;
        if (1 === Qs) {
          const Qs = ss === fs ? 0 : ss;
          return this.nodes[Qs + 1].timeMs - this.nodes[Qs].timeMs
        }
        const Ts = 0 === ss ? fs : ss;
        return this.nodes[Ts].timeMs - this.nodes[Ts - 1].timeMs
      }
    }

    function us(ss, Qs, fs) {
      return null !== fs && Number.isFinite(fs) ? (ss.set(Qs, fs), fs) : ss.get(Qs)
    }
    class Is {
      constructor(ss) {
        this.tH = ss, this.lastFeet = new Map, this.lastAimPoints = new Map, this.lastHeadings = new Map, this.lastPitches = new Map, this.lastLookHeadings = new Map, this.readFeet = void 0, this.readAimPoint = void 0, this.readFeet = Qs => ss.getEntityPosition(Qs), this.readAimPoint = Qs => ss.getEntityAimPoint(Qs)
      }
      aimPoint(ss) {
        return "string" !== typeof ss ? (0, Fs.l)(ss, 3) ? ss : null : this.resolve(ss, this.readAimPoint, this.lastAimPoints)
      }
      currentAimPoint(ss) {
        const Qs = "string" === typeof ss ? this.tH.getEntityAimPoint(ss) : ss;
        return Qs && (0, Fs.l)(Qs, 3) ? Qs : null
      }
      feetPosition(ss) {
        return this.resolve(ss, this.readFeet, this.lastFeet)
      }
      heading(ss) {
        const Qs = us(this.lastHeadings, ss, this.tH.getEntityHeading(ss));
        return void 0 !== Qs ? Qs : ss === this.tH.localPlayerId ? 0 : this.heading(this.tH.localPlayerId)
      }
      pitch(ss) {
        var Qs;
        return null !== (Qs = us(this.lastPitches, ss, this.tH.getEntityPitch(ss))) && void 0 !== Qs ? Qs : 0
      }
      lookHeading(ss) {
        var Qs;
        return null !== (Qs = us(this.lastLookHeadings, ss, this.tH.getEntityLookHeading(ss))) && void 0 !== Qs ? Qs : this.heading(ss)
      }
      resolve(ss, Qs, fs) {
        const Ts = Qs(ss);
        let ws = fs.get(ss);
        return Ts && (0, Fs.l)(Ts, 3) ? (ws || (ws = [0, 0, 0], fs.set(ss, ws)), ws[0] = Ts[0], ws[1] = Ts[1], ws[2] = Ts[2], ws) : ws || (ss === this.tH.localPlayerId ? null : this.resolve(this.tH.localPlayerId, Qs, fs))
      }
    }
    const ps = 20 * Math.PI / 180,
      xs = Math.cos(ps);
    class qs {
      constructor() {
        this.distance = -1, this.nearest = new Float64Array(8).fill(1 / 0), this.nearestDir = new Float64Array(24), this.slice = 0, this.sliceLeftMs = 50
      }
      update(ss, Qs, fs, Ts) {
        this.advance(Ts);
        const ws = this.slice;
        ss < Qs && (ss < this.nearest[ws] || !this.holdsAlong(ws, fs)) && (this.nearest[ws] = ss, this.nearestDir.set(fs, 3 * ws));
        let Ds = Math.min(ss, Qs);
        for (let Fs = 0; Fs < 8; Fs++) this.nearest[Fs] < Ds && this.holdsAlong(Fs, fs) && (Ds = this.nearest[Fs]);
        const Ks = this.distance,
          ls = Ks < 0 || Ds <= Ks ? Ds : Ds + (Ks - Ds) * Math.exp(-Ts / 150);
        return Qs - ls < .001 ? (this.reset(), Qs) : (this.distance = ls, ls)
      }
      reset() {
        this.distance = -1, this.clearHold()
      }
      RJ(ss) {
        this.distance = ss.distance, this.nearest.set(ss.nearest), this.nearestDir.set(ss.nearestDir), this.slice = ss.slice, this.sliceLeftMs = ss.sliceLeftMs
      }
      clearHold() {
        this.nearest.fill(1 / 0), this.slice = 0, this.sliceLeftMs = 50
      }
      holdsAlong(ss, Qs) {
        const fs = 3 * ss;
        return Qs[0] * this.nearestDir[fs] + Qs[1] * this.nearestDir[fs + 1] + Qs[2] * this.nearestDir[fs + 2] >= xs
      }
      advance(ss) {
        if (ss >= 400) this.clearHold();
        else
          for (this.sliceLeftMs -= ss; this.sliceLeftMs <= 0;) this.slice = (this.slice + 1) % 8, this.nearest[this.slice] = 1 / 0, this.sliceLeftMs += 50
      }
    }

    function ms(ss) {
      return {
        heading: ss.heading,
        pitch: ss.pitch
      }
    }

    function is(ss, Qs) {
      Number.isFinite(ss.heading) && Number.isFinite(ss.pitch) || (0, ws.l)(Qs, ss)
    }

    function Vs(ss, Qs, fs, Ts, Ds) {
      if (Qs) return void(0, ws.p)(Qs, Ds);
      const Ks = Ts.aimPoint(fs);
      Ks && (0, ws.v)(ss, Ks, Ds)
    }
    class Es {
      constructor(ss, Qs, fs, Ts) {
        this.settings = ss, this.tH = Qs, this.targets = fs, this.base = void 0, this.base = ms(Ts)
      }
      update(ss, Qs, fs) {
        var Ts;
        const ws = this.settings;
        (0, Fs.g)(ws.position, fs.position), Vs(ws.position, ws.lookDirection, null !== (Ts = ws.lookAt) && void 0 !== Ts ? Ts : this.tH.localPlayerId, this.targets, this.base), Qs.apply(this.base, fs), fs.fov = Bs(ws, this.tH)
      }
      continueFrom(ss) {
        ss instanceof Es && (0, ws.l)(ss.base, this.base)
      }
      reset(ss) {
        is(this.base, ss)
      }
    }
    class zs {
      constructor(ss, Qs, fs, Ts) {
        this.settings = ss, this.tH = Qs, this.targets = fs, this.base = void 0, this.goal = void 0, this.lastFeet = [0, 0, 0], this.foundFeet = !1, this.smoothed = [0, 0, 0], this.vM = [0, 0, 0], this.started = !1, this.pull = new qs, this.toCamera = [0, 0, 0], this.aimOrigin = [0, 0, 0], this.eyeHeading = NaN, this.eyePitch = NaN, this.base = ms(Ts), this.goal = [...Ts.position]
      }
      update(ss, Qs, fs) {
        var Ts, Ds;
        const Ks = this.settings,
          ls = null !== (Ts = Ks.target) && void 0 !== Ts ? Ts : this.tH.localPlayerId,
          vs = this.targets.feetPosition(ls),
          Us = "eye" === Ks.anchor;
        let Hs = !1;
        var as;
        vs && (Hs = this.foundFeet && cs(this.lastFeet, vs) > 32 + .1 * ss, (0, Fs.g)(vs, this.lastFeet), this.foundFeet = !0, this.placeGoal(null !== (as = Us ? this.targets.aimPoint(ls) : null) && void 0 !== as ? as : vs, ls));
        const As = null !== (Ds = Ks.smoothMs) && void 0 !== Ds ? Ds : 0;
        !this.started || As < 1 || Hs ? ((0, Fs.g)(this.goal, this.smoothed), this.vM.fill(0), this.started = !0) : Os(this.smoothed, this.vM, this.goal, As, ss), Hs && this.pull.reset(), (0, Fs.g)(this.smoothed, fs.position);
        const Ms = !0 === Ks.avoidTerrain ? this.pullIn(ls, ss, fs) : 1;
        let ys = this.goal;
        if ("target" === Ks.offsetSpace) ys = fs.position;
        else if (Ms < 1) {
          ys = this.aimOrigin;
          for (let ss = 0; ss < 3; ss++) ys[ss] = fs.position[ss] + (this.goal[ss] - this.smoothed[ss]) * Ms
        }
        if (Us && !Ks.lookDirection && void 0 === Ks.lookAt) {
          const Qs = this.targets.lookHeading(ls),
            fs = this.targets.pitch(ls),
            Ts = 1 - Math.exp(-ss / 50),
            Ds = (0, ws.z)(this.eyeHeading + (0, ws.C)(this.eyeHeading, Qs) * Ts),
            Ks = this.eyePitch + (fs - this.eyePitch) * Ts,
            Fs = ls !== this.tH.localPlayerId && Number.isFinite(Ds) && Number.isFinite(Ks) && !Hs;
          this.eyeHeading = Fs ? Ds : (0, ws.z)(Qs), this.eyePitch = Fs ? Ks : fs, this.base.heading = this.eyeHeading, this.base.pitch = this.eyePitch
        } else {
          var es;
          this.eyeHeading = NaN, this.eyePitch = NaN, Vs(ys, Ks.lookDirection, null !== (es = Ks.lookAt) && void 0 !== es ? es : ls, this.targets, this.base)
        }
        Qs.apply(this.base, fs), fs.fov = Bs(Ks, this.tH)
      }
      continueFrom(ss) {
        ss instanceof zs && (0, Ts.z)(ss.settings.target, this.settings.target) && ((0, ws.l)(ss.base, this.base), (0, Fs.g)(ss.goal, this.goal), (0, Fs.g)(ss.lastFeet, this.lastFeet), this.foundFeet = ss.foundFeet, (0, Fs.g)(ss.smoothed, this.smoothed), (0, Fs.g)(ss.vM, this.vM), this.started = ss.started, this.eyeHeading = ss.eyeHeading, this.eyePitch = ss.eyePitch, !0 === ss.settings.avoidTerrain && this.pull.RJ(ss.pull))
      }
      reset(ss) {
        is(this.base, ss), this.vM.fill(0), this.started = !1, this.pull.reset(), this.eyeHeading = NaN, this.eyePitch = NaN
      }
      pullIn(ss, Qs, fs) {
        const Ts = this.targets.aimPoint(ss),
          ws = fs.position,
          Ds = Ts ? cs(Ts, ws) : NaN;
        if (!Ts || !(Ds > 0)) return this.pull.reset(), 1;
        const Ks = this.toCamera;
        for (let Fs = 0; Fs < 3; Fs++) Ks[Fs] = (ws[Fs] - Ts[Fs]) / Ds;
        const ls = this.pull.update(function(ss, Qs, fs, Ts) {
          const ws = ss.raycastTerrain(Qs, fs, Ts);
          return null !== ws && Number.isFinite(ws) ? Math.min(Ts, Math.max(0, ws - .2)) : Ts
        }(this.tH, Ts, Ks, Ds), Ds, Ks, Qs);
        if (ls >= Ds) return 1;
        for (let Fs = 0; Fs < 3; Fs++) ws[Fs] = Ts[Fs] + Ks[Fs] * ls;
        return ls / Ds
      }
      placeGoal(ss, Qs) {
        const fs = this.settings.offset;
        let Ts = fs[0],
          ws = fs[2];
        if ("target" === this.settings.offsetSpace) {
          const ss = this.targets.heading(Qs),
            Ds = Math.cos(ss),
            Ks = Math.sin(ss);
          Ts = fs[0] * Ds + fs[2] * Ks, ws = -fs[0] * Ks + fs[2] * Ds
        }
        this.goal[0] = ss[0] + Ts, this.goal[1] = ss[1] + fs[1], this.goal[2] = ss[2] + ws
      }
    }
    class Ys {
      constructor(ss, Qs, fs, Ts) {
        var ws, Ds;
        this.settings = ss, this.tH = Qs, this.sampler = void 0, this.base = void 0, this.resolveTarget = void 0, this.elapsedMs = 0, this.sampler = ss.keyframes.length > 0 ? new rs(ss.keyframes, null === (ws = ss.smooth) || void 0 === ws || ws, null !== (Ds = ss.loop) && void 0 !== Ds && Ds) : null, this.base = (0, Fs.f)(Ts, (0, Fs.i)()), this.resolveTarget = ss => fs.aimPoint(ss)
      }
      update(ss, Qs, fs) {
        this.elapsedMs += ss;
        const Ts = Bs(this.settings, this.tH);
        this.sampler ? this.sampler.sample(this.elapsedMs, this.resolveTarget, Ts, this.base) : this.base.fov = Ts, (0, Fs.g)(this.base.position, fs.position), fs.fov = this.base.fov, Qs.apply(this.base, fs)
      }
      continueFrom(ss) {
        ss instanceof Ys && (0, Ts.z)(ss.settings.keyframes, this.settings.keyframes) && (this.elapsedMs = ss.elapsedMs, (0, Fs.f)(ss.base, this.base))
      }
      reset(ss) {
        is(this.base, ss), Number.isFinite(this.elapsedMs) || (this.elapsedMs = 0)
      }
    }

    function gs(ss, Qs) {
      return (0, Ts.C)(ss, Qs)
    }
    class bs {
      constructor(ss, Qs, fs) {
        var Ts;
        this.settings = ss, this.tH = Qs, this.pose = void 0, this.lastGoodPose = void 0, this.look = void 0, this.targets = void 0, this.mode = void 0, this.warnedNonFinite = !1;
        const ws = null !== fs && fs.settings.mode === ss.mode,
          Ds = ws ? fs.pose : Qs.getDefaultPose();
        this.pose = (0, Fs.f)(Ds, (0, Fs.i)()), this.lastGoodPose = (0, Fs.f)(ws ? fs.lastGoodPose : Ds, (0, Fs.i)()), this.look = new Ms(ss.playerLook), this.targets = null !== (Ts = null === fs || void 0 === fs ? void 0 : fs.targets) && void 0 !== Ts ? Ts : new Is(Qs);
        const Ks = (0, Fs.f)(Ds, (0, Fs.i)());
        ws && fs.look.unapply(Ks, Ks), this.mode = function(ss, Qs, fs, Ts) {
          switch (ss.mode) {
            case "fixed":
              return new Es(ss, Qs, fs, Ts);
            case "follow":
              return new zs(ss, Qs, fs, Ts);
            case "path":
              return new Ys(ss, Qs, fs, Ts);
            case "frame":
              return new As(ss, Qs, fs, Ts)
          }
        }(ss, Qs, this.targets, Ks), ws && (this.look.continueFrom(fs.look), this.mode.continueFrom(fs.mode))
      }
      update(ss, Qs) {
        return this.look.update(ss, Qs), this.mode.update(ss, this.look, this.pose), (0, Fs.j)(this.pose) ? (0, Fs.f)(this.pose, this.lastGoodPose) : (this.warnedNonFinite || (console.warn("Scripted camera produced a non-finite pose; holding the last good one"), this.warnedNonFinite = !0), (0, Fs.f)(this.lastGoodPose, this.pose), this.mode.reset((0, Fs.j)(this.lastGoodPose) ? this.lastGoodPose : this.tH.getDefaultPose())), this.pose
      }
    }

    function Ws(ss) {
      return [0, 0, ss[2], ss[3]]
    }
    class Xs {
      constructor(ss) {
        this.tH = ss, this.settings = {
          mode: "default"
        }, this.pending = null, this.fade = new ls, this.shot = null, this.blend = null, this.mixed = (0, Fs.i)(), this.output = (0, Fs.i)(), this.hasOutput = !1, this.loadingPositions = [], this.loadingSlots = Array.from({
          length: 3
        }, (() => [0, 0, 0]))
      }
      setSettings(ss) {
        const Qs = (0, vs.d)(ss);
        if ((0, Ts.z)(Qs, this.pending ? this.pending.settings : this.settings)) return;
        const fs = gs(this.settings, Qs);
        if (void 0 !== Qs.transition && !fs) return this.pending = {
          settings: Qs,
          shot: "default" === Qs.mode ? null : new bs(Qs, this.tH, null)
        }, void this.fade.fadeOut(Qs.transition);
        const ws = null !== this.pending;
        this.pending = null, !ws && fs || this.fade.fadeIn(Ts.p.minTransitionFadeMs), this.show(Qs, !1)
      }
      show(ss, Qs) {
        var fs, ws;
        if ((0, Ts.z)(ss, this.settings)) return;
        const Ks = !Qs && gs(this.settings, ss);
        this.settings = ss;
        const ls = null !== this.blend && this.blend.elapsedMs > 0,
          vs = (0, Fs.f)(this.hasOutput ? this.output : this.tH.getDefaultPose(), (0, Fs.i)());
        if (this.shot = "default" === ss.mode ? null : new bs(ss, this.tH, Qs ? null : this.shot), Ks) return;
        const Us = Qs || !this.shot && !this.hasOutput ? 0 : null !== (fs = ss.blendInMs) && void 0 !== fs ? fs : 0;
        if (Us <= 0) return void(this.blend = null);
        const Hs = (0, Ds.o)(null !== (ws = ss.blendEasing) && void 0 !== ws ? ws : "easeInOut");
        this.blend = {
          from: vs,
          fromScripted: this.hasOutput,
          headingDelta: NaN,
          elapsedMs: 0,
          durationMs: Us,
          easing: ls ? Ws(Hs) : Hs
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
      update(ss, Qs) {
        const fs = Number.isFinite(ss) && ss > 0 ? ss : 0;
        if (this.fade.advance(fs) && null !== this.pending) {
          const {
            settings: ss
          } = this.pending;
          this.pending = null, this.show(ss, !0)
        }
        this.loadingPositions.length = 0;
        const Ts = this.pending;
        if (null !== Ts && void 0 !== Ts && Ts.shot) {
          const ss = "path" === Ts.settings.mode ? 0 : fs;
          this.noteLoadingPosition(Ts.shot.update(ss, Fs.e).position)
        }
        if (!this.isActive()) return this.hasOutput = !1, null;
        const Ks = this.shot ? this.shot.update(fs, Qs) : this.tH.getDefaultPose();
        this.shot && this.noteLoadingPosition(Ks.position);
        const ls = this.blend;
        if (!ls) return this.writeOutput(Ks);
        ls.elapsedMs += fs;
        const vs = Math.min(1, ls.elapsedMs / ls.durationMs);
        if (ls.headingDelta = Number.isFinite(ls.headingDelta) ? (0, ws.E)(ls.headingDelta, Ks.heading - ls.from.heading) : (0, ws.C)(ls.from.heading, Ks.heading), (0, Fs.o)(ls.from, Ks, ls.headingDelta, (0, Ds.l)(vs, ls.easing), this.mixed), vs >= 1) {
          if (this.blend = null, !this.shot) return this.hasOutput = !1, null
        } else ls.fromScripted && this.noteLoadingPosition(ls.from.position);
        return this.writeOutput(this.mixed)
      }
      noteLoadingPosition(ss) {
        if (ss.every(Number.isFinite)) {
          const Qs = this.loadingPositions;
          Qs.push((0, Fs.g)(ss, this.loadingSlots[Qs.length]))
        }
      }
      writeOutput(ss) {
        const Qs = this.output;
        (0, Fs.j)(ss) ? (0, Fs.f)(ss, Qs) : this.hasOutput || (0, Fs.f)(this.tH.getDefaultPose(), Qs), Qs.pitch = (0, ws.h)(Qs.pitch);
        const fs = this.tH.getDefaultFov(),
          Ds = Number.isFinite(fs) && fs > 0 && fs < 180,
          Ks = Ds ? Math.min(Ts.p.minFov, fs) : Ts.p.minFov,
          ls = Ds ? Math.max(Ts.p.maxFov, fs) : Ts.p.maxFov;
        return Qs.fov = Number.isFinite(Qs.fov) ? Math.min(ls, Math.max(Ks, Qs.fov)) : ls, this.hasOutput = !0, Qs
      }
    }
  },
  41246: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => ws,
      f: () => ls,
      g: () => Ks,
      i: () => Ds,
      j: () => vs,
      l: () => Fs,
      o: () => Us
    });
    var Ts = fs(38725);
    const ws = {
      Qq: 0,
      wq: 0
    };

    function Ds() {
      return {
        position: [0, 0, 0],
        heading: 0,
        pitch: 0,
        fov: 0
      }
    }

    function Ks(ss, Qs) {
      return Qs[0] = ss[0], Qs[1] = ss[1], Qs[2] = ss[2], Qs
    }

    function ls(ss, Qs) {
      return Ks(ss.position, Qs.position), Qs.heading = ss.heading, Qs.pitch = ss.pitch, Qs.fov = ss.fov, Qs
    }

    function Fs(ss, Qs) {
      return Array.isArray(ss) && ss.length === Qs && ss.every(Number.isFinite)
    }

    function vs(ss) {
      return Fs(ss.position, 3) && Number.isFinite(ss.heading) && Number.isFinite(ss.pitch) && Number.isFinite(ss.fov)
    }

    function Us(ss, Qs, fs, ws, Ds) {
      for (let Ts = 0; Ts < 3; Ts++) Ds.position[Ts] = ss.position[Ts] + (Qs.position[Ts] - ss.position[Ts]) * ws;
      return Ds.heading = (0, Ts.z)(ss.heading + fs * ws), Ds.pitch = ss.pitch + (Qs.pitch - ss.pitch) * ws, Ds.fov = ss.fov + (Qs.fov - ss.fov) * ws, Ds
    }
  },
  41265: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => ks,
      e: () => Bs
    });
    var Ts = fs(41262),
      ws = fs(41246);
    const Ds = Ts.h,
      Ks = Ts.r,
      ls = Ts.l;

    function Fs(ss, Qs, fs, Ts) {
      return Number.isFinite(ss) ? Math.min(fs, Math.max(Qs, ss)) : Ts
    }

    function vs(ss, Qs, fs) {
      return void 0 !== ss && Number.isFinite(ss) ? Math.min(fs, Math.max(Qs, ss)) : void 0
    }

    function Us(ss) {
      const Qs = Ts.p.maxCoordinate;
      return [Math.min(Qs, Math.max(-Qs, ss[0])), Math.min(Qs, Math.max(-Qs, ss[1])), Math.min(Qs, Math.max(-Qs, ss[2]))]
    }

    function Hs(ss) {
      return "string" === typeof ss ? ss : (0, ws.l)(ss, 3) ? Us(ss) : void 0
    }
    const as = new RegExp(Ts.v);

    function Bs(ss) {
      return "string" === typeof ss && as.test(ss)
    }

    function Os(ss) {
      const Qs = [];
      if (!Array.isArray(ss)) return Qs;
      for (const fs of ss.slice(0, Ts.p.maxFrameTargets)) {
        const ss = Hs(fs);
        void 0 === ss || "string" === typeof ss && !Bs(ss) || Qs.push(ss)
      }
      return Qs
    }

    function As(ss) {
      if (!(0, ws.l)(ss, 3)) return;
      const Qs = Math.max(Math.abs(ss[0]), Math.abs(ss[1]), Math.abs(ss[2])),
        fs = Math.hypot(ss[0] / Qs, ss[1] / Qs, ss[2] / Qs);
      return 0 === Qs || Qs * fs < Ts.p.minDirectionLength ? void 0 : [ss[0] / Qs / fs, ss[1] / Qs / fs, ss[2] / Qs / fs]
    }

    function Ms(ss) {
      if (void 0 !== ss) return "string" === typeof ss ? Ds.includes(ss) ? ss : void 0 : (0, ws.l)(ss, 4) ? [Fs(ss[0], 0, 1, 0), Fs(ss[1], Ts.p.minEasingY, Ts.p.maxEasingY, 0), Fs(ss[2], 0, 1, 1), Fs(ss[3], Ts.p.minEasingY, Ts.p.maxEasingY, 1)] : "linear"
    }

    function ys(ss) {
      if (ss) return {
        maxYaw: Fs(ss.maxYaw, 0, Ts.p.maxPlayerLook, 0),
        maxPitch: Fs(ss.maxPitch, 0, Ts.p.maxPlayerLook, 0),
        returnMs: vs(ss.returnMs, 0, Ts.p.maxReturnMs)
      }
    }
    const es = new RegExp(Ts.e);

    function ns(ss) {
      var Qs;
      if ("object" !== typeof ss || null === ss) return;
      const fs = Ts.p.maxTransitionMs,
        ws = Ts.p.minTransitionFadeMs;
      return {
        colour: "string" === typeof ss.colour && es.test(ss.colour) ? ss.colour : Ts.f,
        outMs: Fs(ss.outMs, ws, fs, ws),
        holdMs: Fs(null !== (Qs = ss.holdMs) && void 0 !== Qs ? Qs : 0, 0, fs, 0),
        inMs: Fs(ss.inMs, ws, fs, ws)
      }
    }

    function Ns(ss) {
      return !0 === ss || void 0
    }

    function cs(ss) {
      if ("object" !== typeof ss || null === ss) return !1;
      const Qs = ss.lookAt;
      return Number.isFinite(ss.timeMs) && (0, ws.l)(ss.position, 3) && (void 0 === Qs || "string" === typeof Qs || (0, ws.l)(Qs, 3))
    }

    function Gs(ss) {
      return {
        ...ss,
        timeMs: Fs(ss.timeMs, 0, Ts.p.maxPathMs, 0),
        position: Us(ss.position),
        lookAt: Hs(ss.lookAt),
        lookDirection: As(ss.lookDirection),
        fov: vs(ss.fov, Ts.p.minFov, Ts.p.maxFov),
        easing: Ms(ss.easing)
      }
    }

    function Cs(ss) {
      const Qs = [];
      if (!Array.isArray(ss)) return Qs;
      for (const fs of ss.slice(0, Ts.p.maxKeyframes)) {
        if (!cs(fs)) continue;
        const ss = Gs(fs);
        (0 === Qs.length || ss.timeMs > Qs[Qs.length - 1].timeMs) && Qs.push(ss)
      }
      return Qs
    }

    function ks(ss) {
      if ("object" !== typeof ss || null === ss) return {
        mode: "default"
      };
      const Qs = {
          blendInMs: vs(ss.blendInMs, 0, Ts.p.maxBlendInMs),
          blendEasing: Ms(ss.blendEasing),
          transition: ns(ss.transition),
          letterbox: Ns(ss.letterbox),
          hideHud: Ns(ss.hideHud)
        },
        fs = {
          mode: "default",
          ...Qs
        };
      if ("default" === ss.mode || "fixed" === ss.mode && !(0, ws.l)(ss.position, 3)) return fs;
      const Ds = {
        ...Qs,
        fov: vs(ss.fov, Ts.p.minFov, Ts.p.maxFov),
        playerFacing: (as = ss.playerFacing, Ks.includes(as) ? as : void 0),
        playerLook: ys(ss.playerLook)
      };
      var as, Bs, es;
      switch (ss.mode) {
        case "fixed":
          return {
            ...ss, ...Ds, position: Us(ss.position), lookAt: Hs(ss.lookAt), lookDirection: As(ss.lookDirection)
          };
        case "follow":
          return {
            ...ss, ...Ds, target: "string" === typeof ss.target ? ss.target : void 0, anchor: (es = ss.anchor, ls.includes(es) ? es : void 0), lookAt: Hs(ss.lookAt), offset: (Bs = ss.offset, Array.isArray(Bs) ? [Fs(Bs[0], -Ts.p.maxOffset, Ts.p.maxOffset, 0), Fs(Bs[1], -Ts.p.maxOffset, Ts.p.maxOffset, 0), Fs(Bs[2], -Ts.p.maxOffset, Ts.p.maxOffset, 0)] : [0, 0, 0]), lookDirection: As(ss.lookDirection), smoothMs: vs(ss.smoothMs, 0, Ts.p.maxSmoothMs)
          };
        case "path":
          return {
            ...ss, ...Ds, keyframes: Cs(ss.keyframes)
          };
        case "frame":
          return {
            ...ss, ...Ds, targets: Os(ss.targets), viewHeading: vs(ss.viewHeading, -Ts.p.maxFrameHeading, Ts.p.maxFrameHeading), viewElevation: vs(ss.viewElevation, 0, Ts.p.maxFrameElevation), padding: vs(ss.padding, 0, Ts.p.maxFrameDistance), closestDistance: vs(ss.closestDistance, 0, Ts.p.maxFrameDistance), furthestDistance: vs(ss.furthestDistance, 0, Ts.p.maxFrameDistance), smoothMs: vs(ss.smoothMs, 0, Ts.p.maxSmoothMs)
          };
        default:
          return fs
      }
    }
  },
  41295: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => Ts
    });
    const Ts = {
      message: [{
        translationKey: "general:bunnyHoppingDisabled"
      }],
      timeoutLength: 2e3,
      type: "Error"
    }
  },
  41199: (ss, Qs, fs) => {
    function Ts(ss, Qs) {
      return Qs.set(ss), Qs
    }
    fs.d(Qs, {
      d: () => Ts
    })
  },
  41196: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => Ks
    });
    var Ts = fs(3584),
      ws = fs.n(Ts);
    const Ds = [1, 1, 1];

    function Ks(ss) {
      if (!ss) return [...Ds];
      try {
        const [Qs, fs, Ts] = ws()(ss).rgb().array();
        return [Qs / 255, fs / 255, Ts / 255]
      } catch (Qs) {
        return console.warn(`Invalid groundArrowPath colour "${ss}":`, Qs), [...Ds]
      }
    }
  },
  41290: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => ls,
      d: () => vs,
      e: () => Fs
    });
    var Ts = fs(295),
      ws = fs(4169);
    const Ds = /\/textures\/skyBoxes\/(space_blue|space_lightblue|space_red_2|space_white)\/(_[np][xyz]\.jpg)$/,
      Ks = 512;

    function ls(ss) {
      var Qs;
      const fs = Math.min(screen.width, screen.height) * (null !== (Qs = (0, Ts.c)()) && void 0 !== Qs ? Qs : (0, ws.m)());
      return Math.max(window.innerHeight * (0, ws.m)(), fs) / (0, ws.p)(ss)
    }

    function Fs(ss, Qs, fs) {
      return Qs / (2 * Math.tan(fs / 2)) > Ks ? ss : vs(ss)
    }

    function vs(ss) {
      return ss.map((ss => ss.replace(Ds, "/textures/skyBoxes/$1/1024/$2")))
    }
  },
  41038: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => Ks,
      e: () => ls,
      f: () => Fs
    });
    const Ts = "waterEnter",
      ws = "waterDive",
      Ds = "waterSwim",
      Ks = "waterUnder",
      ls = [Ts, ws, Ds, Ks];
    class Fs {
      constructor(ss) {
        this.host = ss, this.primed = !1, this.bodyIn = !1, this.eyeIn = !1, this.outSinceMs = -1 / 0, this.lastSplashMs = -1 / 0, this.swum = 0, this.eyeOutSinceMs = -1 / 0, this.eyeInSinceMs = 1 / 0, this.looping = !1, this.loopQuietSinceMs = 1 / 0, this.prevHspeed = 0
      }
      kH(ss) {
        const Qs = ss.eligible && ss.bodyInWater,
          fs = ss.eligible && ss.eyeInWater;
        this.primed || (this.primed = !0, this.bodyIn = Qs, this.outSinceMs = Qs ? 1 / 0 : -1 / 0), Qs !== this.bodyIn && (this.bodyIn = Qs, Qs ? this.enter(ss) : this.outSinceMs = ss.nowMs), Qs && !ss.onGround && ss.hspeed >= 1 && ss.NF > 0 && (this.swum += ss.NF, this.swum >= 3 && (this.swum = 0, this.host.play(Ds, .1, .9 + .2 * this.host.random()))), this.eye(fs, Qs, ss.nowMs), this.prevHspeed = Number.isFinite(ss.hspeed) ? ss.hspeed : 0
      }
      reset() {
        this.looping && (this.host.stopLoop(), this.looping = !1), this.eyeIn = !1, this.host.muffle(!1), this.primed = !1, this.bodyIn = !1, this.swum = 0, this.loopQuietSinceMs = 1 / 0, this.eyeOutSinceMs = -1 / 0, this.eyeInSinceMs = 1 / 0, this.prevHspeed = 0
      }
      enter(ss) {
        const Qs = ss.nowMs - this.outSinceMs;
        if (this.outSinceMs = 1 / 0, Qs >= 1e3 && (this.swum = 0), ss.jumped || Qs < 1e3 || ss.nowMs - this.lastSplashMs < 1e3) return;
        const fs = Math.min(.5 * Math.max(ss.hspeed, this.prevHspeed), 14),
          Ds = Math.max(-Math.min(ss.vy, ss.prevVy), fs);
        if (!(Ds >= 2)) return;
        this.lastSplashMs = ss.nowMs;
        const Ks = this.host.random();
        Ds >= 15 ? this.host.play(ws, .35 + .25 * Math.min(1, (Ds - 15) / 9), .92 + .08 * Ks) : this.host.play(Ts, .1 + (Ds - 2) / 13 * .3, .95 + .15 * Ks)
      }
      eye(ss, Qs, fs) {
        if (ss) {
          if (this.eyeOutSinceMs = -1 / 0, !this.eyeIn) {
            if (this.eyeInSinceMs === 1 / 0 && (this.eyeInSinceMs = fs), !(fs - this.eyeInSinceMs >= 200)) return;
            this.eyeIn = !0, this.host.muffle(!0), this.looping || (this.host.startLoop(Ks), this.looping = !0), this.host.fadeLoop(.35, 300), this.loopQuietSinceMs = 1 / 0
          }
        } else {
          if (this.eyeInSinceMs = 1 / 0, this.eyeIn) return this.eyeOutSinceMs === -1 / 0 && (this.eyeOutSinceMs = fs), void(fs - this.eyeOutSinceMs >= (Qs ? 1e3 : 150) && (this.eyeIn = !1, this.host.muffle(!1), this.host.fadeLoop(0, 250), this.loopQuietSinceMs = fs));
          this.looping && fs - this.loopQuietSinceMs >= 3e3 && (this.host.stopLoop(), this.looping = !1, this.loopQuietSinceMs = 1 / 0)
        }
      }
    }
  },
  41192: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => ws
    });
    var Ts = fs(192);

    function ws(ss, Qs, fs, ws, Ds, Ks, ls, Fs, vs, Us, Hs) {
      const as = Ts.i.BH,
        Bs = Ds - fs;
      let Os = Bs * (Ks - ws);
      Us.fill(0, 0, Os);
      for (let Ts = Math.floor((Fs - 1) / as);
        (Ts + 1) * as > ls; Ts--) {
        const As = Ts * as;
        for (let Ms = Math.floor(fs / as); Ms * as < Ds; Ms++) {
          const ys = Ms * as,
            es = Math.max(fs - ys, 0),
            ns = Math.min(Ds - ys, as);
          for (let Ds = Math.floor(ws / as); Ds * as < Ks; Ds++) {
            const Ns = ss(Ms, Ts, Ds);
            if (!Ns) continue;
            const cs = Ds * as,
              Gs = Math.max(ws - cs, 0),
              Cs = Math.min(Ks - cs, as),
              ks = Ns.EB,
              hs = Ns.Wa,
              Zs = hs.data;
            for (let ss = Math.min(Fs - 1 - As, as - 1); ss >= Math.max(ls - As, 0); ss--) {
              const Ts = ks[ss],
                Ds = Ts === Qs;
              if (Ds || 0 !== vs[Ts]) {
                for (let Qs = es; Qs < ns; Qs++)
                  for (let Ks = Gs; Ks < Cs; Ks++) {
                    const ls = (cs + Ks - ws) * Bs + ys + Qs - fs;
                    if (0 !== Us[ls]) continue;
                    const Fs = Ds ? Zs[hs.index(Qs, ss, Ks)] : Ts;
                    0 !== vs[Fs] && (Us[ls] = Fs, Hs[ls] = As + ss, Os--)
                  }
                if (0 === Os) return
              }
            }
          }
        }
      }
    }
  },
  35516: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => Ds,
      d: () => ls,
      f: () => Ks,
      j: () => ws,
      k: () => Ts
    });
    const Ts = {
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
      ws = "/textures/dayNight/sun.png",
      Ds = "/textures/dayNight/moon.png",
      Ks = "/textures/dayNight/stars",
      ls = ["_px.png", "_py.png", "_pz.png", "_nx.png", "_ny.png", "_nz.png"]
  },
  41262: (ss, Qs, fs) => {
    fs.d(Qs, {
      C: () => ls,
      e: () => Hs,
      f: () => as,
      h: () => Ts,
      l: () => ws,
      p: () => vs,
      r: () => Ds,
      v: () => Us,
      z: () => Fs
    });
    const Ts = ["linear", "easeIn", "easeOut", "easeInOut"],
      ws = ["feet", "eye"],
      Ds = ["movement", "camera", "cursor"],
      Ks = ["targets", "playerFacing", "blendInMs", "blendEasing", "transition", "letterbox", "hideHud"];

    function ls(ss, Qs) {
      return Fs(ss, Qs, Ks)
    }

    function Fs(ss, Qs) {
      let fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      if (ss === Qs || Number.isNaN(ss) && Number.isNaN(Qs)) return !0;
      if ("object" !== typeof ss || "object" !== typeof Qs || null === ss || null === Qs || Array.isArray(ss) !== Array.isArray(Qs)) return !1;
      const Ts = ss,
        ws = Qs;
      for (const Ds of new Set([...Object.keys(Ts), ...Object.keys(ws)]))
        if (!fs.includes(Ds) && !Fs(Ts[Ds], ws[Ds])) return !1;
      return !0
    }
    const vs = {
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
      Us = "^-[1-9][0-9]*$",
      Hs = "^#[0-9a-fA-F]{6}$",
      as = "#000000"
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);