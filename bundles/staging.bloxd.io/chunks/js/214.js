export const id = 214;
export const ids = [214];
export const modules = {
  40620: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => dt
    });
    class dt {
      constructor(tt, jt) {
        this.read = tt, this.apply = jt, this.release = null
      }
      turn(tt, jt) {
        const bt = null === this.release ? this.read() : this.release.transitionMs;
        this.stop(!1), this.apply({
          forcedCameraDirectionTransitionMs: jt,
          forcedCameraDirection: [tt[0], tt[1], tt[2]]
        }), this.release = {
          timer: setTimeout((() => {
            this.stop(!0)
          }), jt + 100),
          transitionMs: bt
        }
      }
      dispose() {
        this.stop(!0)
      }
      stop(tt) {
        null !== this.release && (clearTimeout(this.release.timer), tt && this.apply({
          forcedCameraDirection: null,
          forcedCameraDirectionTransitionMs: this.release.transitionMs
        }), this.release = null)
      }
    }
  },
  40174: (tt, jt, bt) => {
    bt.d(jt, {
      c: () => Kt,
      e: () => qt
    });
    const dt = new Map;

    function qt(tt, jt) {
      dt.set(tt, jt)
    }

    function Kt(tt) {
      return tt ? dt.get(tt) : void 0
    }
  },
  37782: (tt, jt, bt) => {
    bt.d(jt, {
      e: () => Jt,
      i: () => Dt,
      l: () => Ct,
      p: () => Qt,
      r: () => Rt
    });
    var dt = bt(651),
      qt = bt(1893),
      Kt = bt(5593);
    class Wt {
      constructor(tt, jt) {
        this.width = tt, this.EJ = jt, this.data = void 0, this.next = 0, this.size = 0, this.data = new Float64Array(tt * jt)
      }
      push(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const bt = this.data,
          dt = this.next * this.width;
        for (let qt = 0; qt < this.width; qt++) bt[dt + qt] = tt[jt + qt];
        this.next = (this.next + 1) % this.EJ, this.size = Math.min(this.size + 1, this.EJ)
      }
      rows() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1 / 0;
        const bt = [],
          dt = (this.next - this.size + this.EJ) % this.EJ;
        for (let qt = 0; qt < this.size; qt++) {
          const Kt = (dt + qt) % this.EJ * this.width;
          this.data[Kt + tt] >= jt && bt.push(Array.from(this.data.subarray(Kt, Kt + this.width)))
        }
        return bt
      }
      lines() {
        return this.rows().map((tt => tt.join(",")))
      }
    }
    const Dt = 10,
      Qt = {
        idle: 0,
        tJ: 1,
        wG: 2,
        Bx: 3,
        pn: 4
      },
      Ct = {
        none: 0,
        skipped: 1,
        paced: 2,
        drawn: 3
      },
      Jt = {
        lockGained: 1,
        lockLost: 2,
        lockError: 3,
        visible: 4,
        hidden: 5,
        focus: 6,
        blur: 7,
        jsClient: 8,
        wasmClient: 9,
        droppedCopies: 10,
        stepsLost: 11,
        cameraSetsLost: 12
      },
      Vt = 12e3,
      pt = ["nowMs", "dtMs", "rawX", "rawY", "turnedX", "turnedY", "outcome", "velocityX", "velocityY", "limit"],
      It = ["timeStamp", "nowMs", "movementX", "movementY", "locked"],
      Tt = ["nowMs", "dtMs", "heading", "pitch", "kind"],
      nt = ["nowMs", "source", "headingBefore", "pitchBefore", "headingAfter", "pitchAfter"],
      ot = ["nowMs", "change", "count"];

    function rt(tt) {
      return "js" === tt ? Jt.jsClient : Jt.wasmClient
    }
    class it {
      constructor() {
        this.steps = new Wt(Dt, Vt), this.events = new Wt(It.length, Vt), this.frames = new Wt(Tt.length, Vt), this.cameraSets = new Wt(Kt.i, 256), this.changes = new Wt(ot.length, 256)
      }
    }
    const Rt = new class {
      constructor() {
        this.rings = null, this.sample = new Float64Array(It.length), this.startedClient = null, this.startedAtMs = 0
      }
      get client() {
        return this.startedClient
      }
      start(tt, jt) {
        this.startedClient = tt, this.startedAtMs = performance.now(), null !== this.rings ? this.change(rt(tt)) : jt && this.allocate()
      }
      lockGained() {
        this.allocate(), this.change(Jt.lockGained)
      }
      allocate() {
        null === this.rings && (this.rings = new it, null !== this.startedClient && this.changeAt(this.startedAtMs, rt(this.startedClient), 1))
      }
      step(tt, jt) {
        var bt;
        tt[jt + 6] !== Qt.pn && (null === (bt = this.rings) || void 0 === bt || bt.steps.push(tt, jt))
      }
      cameraSet(tt, jt) {
        var bt;
        null === (bt = this.rings) || void 0 === bt || bt.cameraSets.push(tt, jt)
      }
      mouseMove(tt, jt) {
        const bt = this.rings;
        if (null === bt) return;
        const dt = this.sample;
        dt[0] = tt.timeStamp, dt[1] = performance.now(), dt[2] = tt.movementX, dt[3] = tt.movementY, dt[4] = jt ? 1 : 0, bt.events.push(dt)
      }
      frame(tt, jt, bt, dt) {
        const qt = this.rings;
        if (null === qt || dt === Ct.none) return;
        const Kt = this.sample;
        Kt[0] = performance.now(), Kt[1] = tt, Kt[2] = jt, Kt[3] = bt, Kt[4] = dt, qt.frames.push(Kt)
      }
      change(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.changeAt(performance.now(), tt, jt)
      }
      changeAt(tt, jt, bt) {
        const dt = this.rings;
        if (null === dt) return;
        const qt = this.sample;
        qt[0] = tt, qt[1] = jt, qt[2] = bt, dt.changes.push(qt)
      }
      dumpText() {
        var tt, jt;
        const bt = this.rings;
        return [`look records (${this.startedClient}): ${pt.join(",")}`, ...null !== (tt = null === bt || void 0 === bt ? void 0 : bt.steps.lines()) && void 0 !== tt ? tt : [], `mousemove events: ${It.join(",")}`, ...null !== (jt = null === bt || void 0 === bt ? void 0 : bt.events.lines()) && void 0 !== jt ? jt : []].join("\n")
      }
      toJson(tt, jt) {
        var bt;
        const qt = tt - 6e4,
          Kt = this.rings,
          Wt = function(tt, jt) {
            var bt;
            let dt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            const Kt = null !== (bt = null === tt || void 0 === tt ? void 0 : tt.rows(dt, qt)) && void 0 !== bt ? bt : [];
            return {
              columns: jt,
              fromMs: 0 === Kt.length ? null : Kt[0][dt],
              rows: Kt
            }
          };
        return {
          version: dt.c,
          client: null !== (bt = this.startedClient) && void 0 !== bt ? bt : "not started",
          savedAt: (new Date).toISOString(),
          savedAtMs: tt,
          keptMs: 6e4,
          page: window.location.href,
          userAgent: navigator.userAgent,
          devicePixelRatio: window.devicePixelRatio,
          screen: {
            width: window.screen.width,
            height: window.screen.height
          },
          bo: null !== document.pointerLockElement,
          visibility: document.visibilityState,
          ...jt,
          outcomes: Qt,
          frameKinds: Ct,
          changes: Jt,
          lookSteps: Wt(null === Kt || void 0 === Kt ? void 0 : Kt.steps, pt),
          mouseMoves: Wt(null === Kt || void 0 === Kt ? void 0 : Kt.events, It, 1),
          frames: Wt(null === Kt || void 0 === Kt ? void 0 : Kt.frames, Tt),
          cameraSets: Wt(null === Kt || void 0 === Kt ? void 0 : Kt.cameraSets, nt),
          pageChanges: Wt(null === Kt || void 0 === Kt ? void 0 : Kt.changes, ot)
        }
      }
      save(tt) {
        const jt = JSON.stringify(this.toJson(performance.now(), tt));
        (0, qt.e)(new Blob([jt], {
          type: "application/json"
        }), `bloxd-mouse-look-${(new Date).toISOString().replace(/[:.]/g,"-")}.json`)
      }
    }
  },
  41184: (tt, jt, bt) => {
    bt.d(jt, {
      b: () => qt
    });
    var dt = bt(39722);

    function qt(tt, jt, bt) {
      var qt, Kt, Wt, Dt, Qt, Ct, Jt;
      const Vt = (0, dt.d)(tt, jt, bt[0], bt[1], bt[2]),
        pt = Vt ? null !== (qt = Vt.textCell) && void 0 !== qt ? qt : Vt.rect.anchor : bt,
        It = jt(pt[0], pt[1], pt[2]);
      return {
        pos: [bt[0], bt[1], bt[2]],
        noticeboardSpan: Vt && {
          width: Vt.rect.width,
          height: Vt.rect.height
        },
        text: null !== (Kt = null === It || void 0 === It || null === (Wt = It.persisted) || void 0 === Wt || null === (Dt = Wt.shared) || void 0 === Dt ? void 0 : Dt.text) && void 0 !== Kt ? Kt : "",
        textSize: null !== (Qt = null === It || void 0 === It || null === (Ct = It.persisted) || void 0 === Ct || null === (Jt = Ct.shared) || void 0 === Jt ? void 0 : Jt.textSize) && void 0 !== Qt ? Qt : null
      }
    }
  },
  39977: (tt, jt, bt) => {
    function dt(tt) {
      switch (tt.kind) {
        case void 0:
        case "flatEmissive":
          return !1;
        case "chevronPath":
        case "furnaceFire":
          return !0
      }
    }
    bt.d(jt, {
      b: () => qt,
      d: () => Kt,
      e: () => dt
    });
    const qt = 4,
      Kt = 3
  },
  40657: (tt, jt, bt) => {
    bt.d(jt, {
      c: () => qt,
      g: () => Kt
    });
    var dt = bt(348);
    const qt = new Set(["bedwars", "bridgeBattle", "buildAFactory2", "classic", "clutch", "containmentBreach", "cooking", "defusal", "frontline", "goalRush", "greenville", "hideseek", "luckyBedwars", "murderMystery", "ninetyNineNights", "oneBlock", "plots", "pvpCiv", "secretSanta", "shooting", "skyIslands", "skyblock", "tsunami"]);
    class Kt {
      constructor(tt) {
        this.importGame = tt, this.loads = new Map, this.loaded = new Map
      }
      load(tt) {
        const jt = (0, dt._b)(tt);
        if (!qt.has(jt)) return Promise.resolve(void 0);
        let bt = this.loads.get(jt);
        return bt || (bt = this.importGame(jt).then((tt => {
          const bt = tt.default;
          if ("function" !== typeof bt) throw new Error(`${jt}'s client code has no default-exported factory`);
          return this.loaded.set(jt, bt), bt
        })).catch((tt => {
          throw this.loads.delete(jt), tt
        })), this.loads.set(jt, bt)), bt
      }
      loadedFactory(tt) {
        const jt = (0, dt._b)(tt);
        if (!qt.has(jt)) return;
        const bt = this.loaded.get(jt);
        if (!bt) throw new Error(`${jt}'s client code started before it loaded`);
        return bt
      }
    }
  },
  40649: (tt, jt, bt) => {
    function dt(tt, jt) {
      return Object.values({
        ...tt,
        ...jt
      }).filter((tt => null !== tt))
    }
    bt.d(jt, {
      b: () => dt
    })
  },
  41190: (tt, jt, bt) => {
    bt.d(jt, {
      b: () => Wt
    });
    var dt = bt(5847),
      qt = bt(35472),
      Kt = bt(4507);

    function Wt(tt) {
      if (tt === dt.e) return 0;
      const jt = (0, Kt.b)(tt);
      if (void 0 !== jt && jt <= qt.MAX_BLOCK_ID) return jt;
      const bt = (0, Kt.b)(tt.split("|")[0]);
      if (void 0 !== bt && bt <= qt.MAX_BLOCK_ID && (0, qt.rootMetaDescOf)(bt) === tt) return bt;
      throw new Error(`Invalid block name. You sent ${tt}. The only valid block names are 'Air' and those contained within the blockMetadata.ts file`)
    }
  },
  40703: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => qt
    });
    var dt = bt(16);
    class qt {
      constructor(tt) {
        this.screen = tt, this.hidesHud = !1
      }
      show(tt, jt) {
        this.screen.setFade(tt.colour, tt.alpha), this.screen.setLetterbox(!0 === jt.letterbox, tt.alpha < 1), this.setHudHidden(!0 === jt.hideHud)
      }
      clear() {
        this.screen.clear(), this.setHudHidden(!1)
      }
      setHudHidden(tt) {
        this.hidesHud !== tt && (this.hidesHud = tt, dt.e.set({
          isUiHiddenByCamera: tt
        }))
      }
    }
  },
  40695: (tt, jt, bt) => {
    bt.d(jt, {
      e: () => Kt,
      g: () => qt
    });
    var dt = bt(38172);

    function qt(tt) {
      var jt;
      const bt = "default" === tt.mode ? "movement" : null !== (jt = tt.playerFacing) && void 0 !== jt ? jt : "movement";
      return "cursor" === bt ? {
        facing: bt,
        mouseTurns: null
      } : {
        facing: bt,
        mouseTurns: "default" !== tt.mode && void 0 !== tt.playerLook ? "look" : "view"
      }
    }

    function Kt(tt, jt, bt, qt, Kt, Wt) {
      return Wt.QG = 0, Wt.JG = 0, Wt.pointedAt = void 0, void 0 !== qt ? Kt ? (Wt.pointedAt = qt, tt) : (0, dt.s)(qt.heading) : Kt ? (Wt.QG = jt, Wt.JG = bt, tt) : (0, dt.s)(tt + jt)
    }
  },
  40677: (tt, jt, bt) => {
    bt.d(jt, {
      b: () => Xt
    });
    var dt = bt(40685),
      qt = bt(38172),
      Kt = bt(38442);

    function Wt(tt, jt, bt, dt) {
      if (!(dt > 0)) return jt;
      const qt = jt > tt ? Math.min(jt, tt + bt / dt) : Math.max(jt, tt - bt / dt);
      return Math.abs(jt - qt) < 1e-9 ? jt : qt
    }
    class Dt {
      constructor() {
        this.phase = null, this.outMs = 0, this.holdMs = 0, this.inMs = 0, this.pG = 0, this.sinceTurnMs = 1 / 0, this.clearMs = 1 / 0, this.waiting = null, this.screen = {
          colour: dt.d,
          alpha: 0
        }
      }
      getScreen() {
        return this.screen
      }
      fadeOut(tt) {
        !this.isGoingOut() && this.sinceTurnMs < dt.m.minFadeTurnMs ? this.waiting = {
          turn: "out",
          transition: tt
        } : (this.waiting = null, this.startOut(tt))
      }
      fadeIn(tt) {
        this.isGoingOut() ? this.sinceTurnMs < dt.m.minFadeTurnMs ? this.waiting = {
          turn: "in",
          minMs: tt
        } : (this.waiting = null, this.startIn(tt)) : this.waiting = null
      }
      advance(tt) {
        const jt = this.waiting;
        if (null === jt) return this.step(tt);
        const bt = dt.m.minFadeTurnMs - this.sinceTurnMs;
        if (bt > tt) return this.step(tt);
        const qt = this.step(bt);
        return this.waiting = null, "out" === jt.turn ? this.startOut(jt.transition) : this.startIn(jt.minMs), this.step(tt - bt) || qt
      }
      isGoingOut() {
        return "out" === this.phase || "hold" === this.phase
      }
      startOut(tt) {
        ("in" === this.phase || null === this.phase && this.clearMs < dt.m.minFadeTurnMs) && (this.sinceTurnMs = 0), this.phase = "out", 0 === this.screen.alpha && (this.screen.colour = tt.colour), this.outMs = tt.outMs, this.holdMs = tt.holdMs, this.inMs = tt.inMs
      }
      startIn(tt) {
        this.isGoingOut() && (this.sinceTurnMs = 0), this.phase = "in", this.inMs = Math.max(tt, this.inMs)
      }
      step(tt) {
        const jt = this.screen;
        this.sinceTurnMs += tt, null === this.phase && (this.clearMs += tt);
        let bt = !1,
          qt = tt;
        if ("out" === this.phase) {
          const dt = (1 - jt.alpha) * this.outMs;
          if (jt.alpha = Wt(jt.alpha, 1, tt, this.outMs), jt.alpha < 1) return !1;
          this.phase = "hold", this.pG = 0, qt = Math.max(0, tt - dt), bt = !0
        }
        let Kt = tt;
        if ("hold" === this.phase) {
          this.pG += qt;
          const tt = Math.min(this.pG - this.holdMs, this.sinceTurnMs - dt.m.minFadeTurnMs);
          if (tt < 0 || bt) return bt;
          this.phase = "in", this.sinceTurnMs = tt, Kt = tt
        }
        return "in" === this.phase && (jt.alpha = Wt(jt.alpha, 0, Kt, this.inMs), jt.alpha <= 0 && (this.phase = null, this.clearMs = 0)), bt
      }
    }
    var Qt = bt(40669),
      Ct = bt(40693),
      Jt = bt(2031),
      Vt = bt(38116);

    function pt(tt, jt) {
      for (let bt = 0; bt < jt.length; bt++) jt[bt] = tt[bt]
    }

    function It(tt, jt) {
      var bt;
      return null !== (bt = tt.fov) && void 0 !== bt ? bt : jt.getDefaultFov()
    }

    function Tt(tt, jt, bt, dt, qt) {
      const Kt = 2 / dt,
        Wt = Math.exp(-Kt * qt);
      for (let Dt = 0; Dt < tt.length; Dt++) {
        const dt = tt[Dt] - bt[Dt],
          Qt = (jt[Dt] + Kt * dt) * qt;
        tt[Dt] = bt[Dt] + (dt + Qt) * Wt, jt[Dt] = (jt[Dt] - Kt * Qt) * Wt
      }
    }
    class nt {
      constructor(tt, jt, bt, dt) {
        var Kt, Wt, Dt, Qt, Ct;
        this.settings = tt, this.OJ = jt, this.targets = bt, this.base = void 0, this.closestDistance = void 0, this.furthestDistance = void 0, this.goal = void 0, this.framedTargets = !1, this.smoothed = [0, 0, 0, 0, 0, 0], this.Vn = [0, 0, 0, 0, 0, 0], this.started = !1, this.angles = {
          heading: 0,
          pitch: 0
        }, this.points = [], this.forward = [0, 0, 0], this.base = {
          heading: (0, qt.s)((0, Jt.k)(null !== (Kt = tt.viewHeading) && void 0 !== Kt ? Kt : 0)),
          pitch: (0, qt.h)((0, Jt.k)(null !== (Wt = tt.viewElevation) && void 0 !== Wt ? Wt : 45))
        }, this.closestDistance = null !== (Dt = tt.closestDistance) && void 0 !== Dt ? Dt : Math.min(6, null !== (Qt = tt.furthestDistance) && void 0 !== Qt ? Qt : 1 / 0), this.furthestDistance = null !== (Ct = tt.furthestDistance) && void 0 !== Ct ? Ct : Math.max(64, this.closestDistance);
        const Vt = (0, qt.g)(this.base.heading, this.base.pitch, this.forward),
          pt = dt.position,
          It = this.closestDistance;
        this.goal = [pt[0] + Vt[0] * It, pt[1] + Vt[1] * It, pt[2] + Vt[2] * It, It, this.base.heading, this.base.pitch]
      }
      update(tt, jt, bt) {
        var dt, Kt;
        this.placeGoal(null !== (dt = this.settings.fov) && void 0 !== dt ? dt : this.OJ.getBaseFov()), this.goal[4] = (0, qt.w)(this.smoothed[4], this.base.heading), this.goal[5] = this.base.pitch;
        const Wt = null !== (Kt = this.settings.smoothMs) && void 0 !== Kt ? Kt : 400;
        !this.started || Wt < 1 ? (pt(this.goal, this.smoothed), this.Vn.fill(0), this.started = !0) : Tt(this.smoothed, this.Vn, this.goal, Wt, tt), this.angles.heading = this.smoothed[4], this.angles.pitch = (0, qt.h)(this.smoothed[5]), jt.apply(this.angles, bt);
        const Dt = (0, qt.g)(bt.heading, bt.pitch, this.forward);
        for (let qt = 0; qt < 3; qt++) bt.position[qt] = this.smoothed[qt] - Dt[qt] * this.smoothed[3];
        bt.fov = It(this.settings, this.OJ)
      }
      continueFrom(tt) {
        tt instanceof nt && (pt(tt.goal, this.goal), pt(tt.smoothed, this.smoothed), pt(tt.Vn, this.Vn), this.framedTargets = tt.framedTargets, this.started = tt.started)
      }
      reset() {
        this.Vn.fill(0), this.started = !1
      }
      placeGoal(tt) {
        var jt;
        let bt = 0;
        for (const Jt of this.settings.targets) {
          const tt = this.targets.currentAimPoint(Jt);
          tt && (0, Qt.k)(tt, this.pointAt(bt++))
        }
        if (bt > 0) this.framedTargets = !0;
        else if (!this.framedTargets) {
          const tt = this.targets.aimPoint(this.OJ.localPlayerId);
          tt && (0, Qt.k)(tt, this.pointAt(bt++))
        }
        const dt = this.goal;
        if (0 === bt) return void(dt[3] = this.withinDistances(dt[3]));
        for (let Qt = 0; Qt < 3; Qt++) {
          let tt = 1 / 0,
            jt = -1 / 0;
          for (let dt = 0; dt < bt; dt++) tt = Math.min(tt, this.points[dt][Qt]), jt = Math.max(jt, this.points[dt][Qt]);
          dt[Qt] = (tt + jt) / 2
        }
        let qt = 0;
        for (let Qt = 0; Qt < bt; Qt++) {
          const tt = this.points[Qt];
          qt = Math.max(qt, Math.hypot(tt[0] - dt[0], tt[1] - dt[1], tt[2] - dt[2]))
        }
        const Kt = Math.tan((0, Jt.k)(tt) / 2),
          Wt = Math.atan(Kt * (!0 === this.settings.letterbox ? Vt.g : 1)),
          Dt = Math.atan(Kt * this.OJ.getAspectRatio()),
          Ct = (qt + (null !== (jt = this.settings.padding) && void 0 !== jt ? jt : 2)) / Math.sin(Math.min(Wt, Dt));
        dt[3] = this.withinDistances(Ct)
      }
      withinDistances(tt) {
        return Math.min(this.furthestDistance, Math.max(this.closestDistance, tt))
      }
      pointAt(tt) {
        return tt === this.points.length && this.points.push([0, 0, 0]), this.points[tt]
      }
    }
    class ot {
      constructor(tt) {
        this.limits = tt, this.yawOffset = 0, this.pitchOffset = 0, this.bn = 0, this.pointedAt = null
      }
      continueFrom(tt) {
        this.limits && (this.yawOffset = tt.yawOffset, this.pitchOffset = tt.pitchOffset, this.bn = tt.bn)
      }
      update(tt, jt) {
        const bt = this.limits;
        if (!bt) return;
        const dt = Number.isFinite(jt.QG) ? jt.QG : 0,
          qt = Number.isFinite(jt.JG) ? jt.JG : 0;
        if (jt.pointedAt) this.bn = 0, this.pointedAt = {
          heading: jt.pointedAt.heading,
          pitch: jt.pointedAt.pitch
        };
        else if (0 !== dt || 0 !== qt) this.bn = 0, this.yawOffset += dt, this.pitchOffset += qt;
        else {
          const jt = Math.max(0, this.bn + tt - 200) - Math.max(0, this.bn - 200);
          if (this.bn += tt, void 0 !== bt.returnMs && jt > 0) {
            const tt = bt.returnMs > 0 ? Math.exp(-3 * jt / bt.returnMs) : 0;
            this.yawOffset *= tt, this.pitchOffset *= tt
          }
        }
        this.clampOffsets(bt)
      }
      clampOffsets(tt) {
        if (tt.maxYaw >= 180) this.yawOffset = (0, qt.u)(0, this.yawOffset);
        else {
          const jt = (0, Jt.k)(tt.maxYaw);
          this.yawOffset = Math.max(-jt, Math.min(jt, this.yawOffset))
        }
        const jt = (0, Jt.k)(tt.maxPitch);
        this.pitchOffset = Math.max(-jt, Math.min(jt, this.pitchOffset))
      }
      apply(tt, jt) {
        this.pointedAt && this.limits && (this.yawOffset = (0, qt.u)(tt.heading, this.pointedAt.heading), this.pitchOffset = this.pointedAt.pitch - tt.pitch, this.pointedAt = null, this.clampOffsets(this.limits));
        const bt = (0, qt.h)(tt.pitch + this.pitchOffset);
        this.pitchOffset = bt - tt.pitch, jt.heading = (0, qt.s)(tt.heading + this.yawOffset), jt.pitch = bt
      }
      unapply(tt, jt) {
        jt.heading = (0, qt.s)(tt.heading - this.yawOffset), jt.pitch = (0, qt.h)(tt.pitch - this.pitchOffset)
      }
    }
    const rt = 1e-6;

    function it(tt) {
      return Math.sqrt(tt[0] * tt[0] + tt[1] * tt[1] + tt[2] * tt[2])
    }

    function Rt(tt, jt, bt, dt, qt) {
      const Kt = qt * qt,
        Wt = Kt * qt;
      return (2 * Wt - 3 * Kt + 1) * tt + (Wt - 2 * Kt + qt) * jt + (-2 * Wt + 3 * Kt) * bt + (Wt - Kt) * dt
    }

    function zt(tt, jt, bt, dt, qt) {
      const Kt = qt * qt;
      return (6 * Kt - 6 * qt) * tt + (3 * Kt - 4 * qt + 1) * jt + (-6 * Kt + 6 * qt) * bt + (3 * Kt - 2 * qt) * dt
    }

    function lt(tt, jt) {
      const bt = jt[0] - tt[0],
        dt = jt[1] - tt[1],
        qt = jt[2] - tt[2];
      return Math.sqrt(bt * bt + dt * dt + qt * qt)
    }

    function Bt(tt, jt, bt, dt, qt, Kt) {
      for (let Wt = 0; Wt < 3; Wt++) Kt[Wt] = qt ? tt[Wt] * dt : bt[Wt] - jt[Wt];
      return qt && function(tt, jt) {
        const bt = it(tt);
        if (bt > jt) {
          const dt = jt / bt;
          tt[0] *= dt, tt[1] *= dt, tt[2] *= dt
        }
      }(Kt, 3 * lt(jt, bt)), Kt
    }

    function Yt(tt, jt, bt, dt) {
      for (let qt = 0; qt < 3; qt++) dt[qt] = 6 * (jt[qt] - tt[qt]) - 2 * bt[qt];
      if (it(dt) < rt)
        for (let qt = 0; qt < 3; qt++) dt[qt] = jt[qt] - tt[qt];
      return dt
    }

    function Nt(tt, jt) {
      return [2 * jt[0] - tt[0], 2 * jt[1] - tt[1], 2 * jt[2] - tt[2]]
    }

    function vt(tt, jt, bt, dt, qt, Kt, Wt) {
      if (!Kt && !Wt) return 0;
      const Dt = Kt ? tt : 2 * jt - bt,
        Qt = Wt ? bt : 2 * jt - tt,
        Ct = Kt ? dt : qt,
        Jt = Wt ? qt : dt,
        Vt = (jt - Dt) / Ct,
        pt = (Qt - jt) / Jt;
      if (Vt * pt <= 0) return 0;
      const It = (Qt - Dt) / (Ct + Jt),
        Tt = 3 * Math.min(Math.abs(Vt), Math.abs(pt));
      return Math.max(-Tt, Math.min(Tt, It))
    }

    function Ot(tt, jt, bt, dt, qt, Kt, Wt) {
      const {
        u: Dt,
        segmentMs: Qt
      } = tt;
      if (!tt.curved) return bt + (dt - bt) * Dt;
      return Rt(bt, vt(jt, bt, dt, tt.beforeMs, Qt, Kt, !0) * Qt, dt, vt(bt, dt, qt, Qt, tt.afterMs, !0, Wt) * Qt, Dt)
    }

    function St(tt) {
      return Math.abs(tt.pitch) >= qt.d
    }
    class Mt {
      constructor(tt, jt, bt, dt, qt) {
        this.nodes = tt, this.prevNodes = bt, this.nextNodes = dt, this.tangents = void 0, this.derivative = [0, 0, 0], this.beforeAngles = {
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
        }, this.tangents = tt.map(((tt, bt) => this.nodeTangent(jt, qt, bt)))
      }
      sample(tt, jt, bt) {
        const {
          index: dt,
          toIndex: Kt,
          segmentMs: Wt,
          curved: Dt
        } = tt, Qt = this.fromAngles, Ct = this.toAngles, Jt = this.nodeAngles(dt, bt.position, jt, Qt), Vt = this.nodeAngles(Kt, bt.position, jt, Ct);
        if (Wt > 0 && "aim" !== Jt && "aim" !== Vt && this.liveTangent(tt, Qt)) return bt.heading = (0, qt.s)(Qt.heading), void(bt.pitch = Qt.pitch);
        if ("none" === Jt && "none" === Vt) return;
        !Dt && Wt > 0 && ("tangent" === Jt && this.liveTangent(tt, Qt), "tangent" === Vt && this.liveTangent(tt, Ct)), "none" === Jt ? (0, qt.j)(Ct, Qt) : "none" === Vt && (0, qt.j)(Qt, Ct);
        const pt = Dt && tt.beforeIndex >= 0 && "none" !== this.nodeAngles(tt.beforeIndex, bt.position, jt, this.beforeAngles),
          It = Dt && tt.afterIndex >= 0 && "none" !== this.nodeAngles(tt.afterIndex, bt.position, jt, this.afterAngles),
          Tt = (0, qt.w)(Qt.heading, Ct.heading),
          nt = Ot(tt, pt ? (0, qt.w)(Qt.heading, this.beforeAngles.heading) : 0, Qt.heading, Tt, It ? (0, qt.w)(Tt, this.afterAngles.heading) : 0, pt, It);
        bt.heading = (0, qt.s)(nt), bt.pitch = (0, qt.h)(Ot(tt, this.beforeAngles.pitch, Qt.pitch, Ct.pitch, this.afterAngles.pitch, pt, It))
      }
      nodeAngles(tt, jt, bt, dt) {
        const qt = this.rawNodeAngles(tt, jt, bt, dt);
        return "none" !== qt && St(dt) && !this.borrowHeading(this.prevNodes[tt], jt, bt, dt) && this.borrowHeading(this.nextNodes[tt], jt, bt, dt), qt
      }
      borrowHeading(tt, jt, bt, dt) {
        const qt = this.borrowedAngles;
        return !(tt < 0 || "none" === this.rawNodeAngles(tt, jt, bt, qt) || St(qt)) && (dt.heading = qt.heading, !0)
      }
      rawNodeAngles(tt, jt, bt, dt) {
        const Kt = this.nodes[tt].keyframe;
        if (Kt.lookDirection) return (0, qt.k)(Kt.lookDirection, dt), "aim";
        if (void 0 !== Kt.lookAt) {
          const tt = bt(Kt.lookAt);
          if (tt) return (0, qt.q)(jt, tt, dt), "aim"
        }
        const Wt = this.tangents[tt];
        return Wt ? ((0, qt.j)(Wt, dt), "tangent") : "none"
      }
      liveTangent(tt, jt) {
        const bt = this.nodes[tt.index].position,
          dt = this.nodes[tt.toIndex].position,
          Kt = this.derivative;
        for (let qt = 0; qt < 3; qt++) Kt[qt] = zt(bt[qt], tt.fromTangent[qt], dt[qt], tt.toTangent[qt], tt.u);
        return it(Kt) > 1e-9 ? ((0, qt.k)(Kt, jt), !0) : !(lt(bt, dt) < rt) && ((0, qt.k)(Yt(bt, dt, tt.u < .5 ? tt.toTangent : tt.fromTangent, Kt), jt), !0)
      }
      nodeTangent(tt, jt, bt) {
        var dt;
        const Kt = tt[bt];
        if (it(Kt) > 1e-9) return (0, qt.k)(Kt, {
          heading: 0,
          pitch: 0
        });
        const Wt = null !== (dt = this.restDirectionTo(bt, bt + 1, tt, jt)) && void 0 !== dt ? dt : this.restDirectionTo(bt, bt - 1, tt, jt);
        return Wt ? (0, qt.k)(Wt, {
          heading: 0,
          pitch: 0
        }) : null
      }
      restDirectionTo(tt, jt, bt, dt) {
        const qt = this.nodes[tt],
          Kt = this.nodes[jt];
        if (!Kt || lt(qt.position, Kt.position) < rt) return null;
        const [Wt, Dt] = jt > tt ? [qt, Kt] : [Kt, qt], Qt = Bt(bt[jt], Wt.position, Dt.position, Dt.timeMs - Wt.timeMs, dt, [0, 0, 0]);
        return Yt(Wt.position, Dt.position, Qt, [0, 0, 0])
      }
    }

    function Ht(tt, jt) {
      const bt = tt.lookDirection || jt.lookDirection ? function(tt, jt) {
        if (!tt || !jt) return tt === jt;
        const bt = it(tt),
          dt = it(jt);
        return Math.hypot(tt[0] / bt - jt[0] / dt, tt[1] / bt - jt[1] / dt, tt[2] / bt - jt[2] / dt) < rt
      }(tt.lookDirection, jt.lookDirection) : (dt = tt.lookAt, qt = jt.lookAt, "object" !== typeof dt || "object" !== typeof qt ? dt === qt : lt(dt, qt) < rt);
      var dt, qt;
      return lt(tt.position, jt.position) < rt && tt.fov === jt.fov && bt
    }
    class ct {
      constructor(tt, jt, bt) {
        if (this.smooth = jt, this.nodes = void 0, this.velocities = void 0, this.prevNodes = void 0, this.nextNodes = void 0, this.prevGaps = void 0, this.nextGaps = void 0, this.loopMs = void 0, this.aim = void 0, this.segment = {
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
        for (let Kt = 1; Kt < tt.length; Kt++)
          if (!(tt[Kt].timeMs > tt[Kt - 1].timeMs)) throw new Error("Camera path keyframe times must strictly increase");
        this.nodes = tt.map((tt => {
          var jt;
          return {
            timeMs: tt.timeMs,
            position: [...tt.position],
            keyframe: tt,
            easing: (0, Kt.t)(null !== (jt = tt.easing) && void 0 !== jt ? jt : "linear")
          }
        }));
        const dt = this.nodes[0],
          qt = this.nodes[this.nodes.length - 1],
          Wt = bt && this.nodes.length > 1;
        Wt && !Ht(dt.keyframe, qt.keyframe) && this.nodes.push({
          ...dt,
          timeMs: qt.timeMs + (qt.timeMs - dt.timeMs) / (this.nodes.length - 1)
        }), this.loopMs = Wt ? this.nodes[this.nodes.length - 1].timeMs - dt.timeMs : 0, this.prevNodes = this.nodes.map(((tt, jt) => this.neighbour(jt, -1))), this.nextNodes = this.nodes.map(((tt, jt) => this.neighbour(jt, 1))), this.prevGaps = this.prevNodes.map(((tt, jt) => tt >= 0 ? this.gapMs(jt, -1) : 0)), this.nextGaps = this.nextNodes.map(((tt, jt) => tt >= 0 ? this.gapMs(jt, 1) : 0)), this.velocities = this.nodes.map(((tt, jt) => {
          const bt = this.prevNodes[jt],
            dt = this.nextNodes[jt];
          return function(tt, jt, bt, dt, qt, Kt) {
            if (Kt[0] = 0, Kt[1] = 0, Kt[2] = 0, !tt && !bt) return Kt;
            const Wt = null !== tt && void 0 !== tt ? tt : Nt(null !== bt && void 0 !== bt ? bt : jt, jt),
              Dt = null !== bt && void 0 !== bt ? bt : Nt(null !== tt && void 0 !== tt ? tt : jt, jt),
              Qt = tt ? dt : qt,
              Ct = bt ? qt : dt,
              Jt = lt(Wt, jt),
              Vt = lt(jt, Dt);
            if (Jt < rt || Vt < rt) return Kt;
            const pt = Math.sqrt(Jt),
              It = Math.sqrt(Vt),
              Tt = (pt + It) / (Qt + Ct);
            for (let nt = 0; nt < 3; nt++) {
              const tt = (jt[nt] - Wt[nt]) / pt - (Dt[nt] - Wt[nt]) / (pt + It) + (Dt[nt] - jt[nt]) / It;
              Kt[nt] = tt * Tt
            }
            return Kt
          }(bt >= 0 ? this.nodes[bt].position : null, tt.position, dt >= 0 ? this.nodes[dt].position : null, this.prevGaps[jt], this.nextGaps[jt], [0, 0, 0])
        })), this.aim = new Mt(this.nodes, this.velocities, this.prevNodes, this.nextNodes, jt)
      }
      sample(tt, jt, bt, dt) {
        const qt = this.findSegment(this.pathTime(tt));
        this.samplePosition(qt, dt.position), this.aim.sample(qt, jt, dt);
        const {
          beforeIndex: Kt,
          afterIndex: Wt
        } = qt;
        dt.fov = Ot(qt, Kt >= 0 ? this.fovAt(Kt, bt) : 0, this.fovAt(qt.index, bt), this.fovAt(qt.toIndex, bt), Wt >= 0 ? this.fovAt(Wt, bt) : 0, Kt >= 0, Wt >= 0)
      }
      pathTime(tt) {
        const jt = this.nodes[0].timeMs;
        if (this.loopMs <= 0 || tt <= jt) return tt;
        const bt = tt - jt;
        return jt + bt - this.loopMs * Math.floor(bt / this.loopMs)
      }
      findSegment(tt) {
        const jt = this.nodes,
          bt = this.segment;
        let dt = bt.index;
        for (tt < jt[dt].timeMs && (dt = 0); dt < jt.length - 2 && jt[dt + 1].timeMs <= tt;) dt++;
        const qt = Math.min(dt + 1, jt.length - 1),
          Wt = jt[qt].timeMs - jt[dt].timeMs;
        return bt.index = dt, bt.toIndex = qt, bt.segmentMs = Wt, bt.u = Wt > 0 ? (0, Kt.r)((tt - jt[dt].timeMs) / Wt, jt[dt].easing) : 1, bt.curved = this.smooth && Wt > 0, bt.beforeIndex = this.prevNodes[dt], bt.afterIndex = this.nextNodes[qt], bt.beforeMs = this.prevGaps[dt], bt.afterMs = this.nextGaps[qt], bt
      }
      samplePosition(tt, jt) {
        const {
          fromTangent: bt,
          toTangent: dt,
          curved: qt
        } = tt, Kt = this.nodes[tt.index].position, Wt = this.nodes[tt.toIndex].position;
        Bt(this.velocities[tt.index], Kt, Wt, tt.segmentMs, qt, bt), Bt(this.velocities[tt.toIndex], Kt, Wt, tt.segmentMs, qt, dt);
        const Dt = tt.u;
        for (let Qt = 0; Qt < 3; Qt++) jt[Qt] = qt ? Rt(Kt[Qt], bt[Qt], Wt[Qt], dt[Qt], Dt) : Kt[Qt] + (Wt[Qt] - Kt[Qt]) * Dt
      }
      fovAt(tt, jt) {
        var bt;
        return null !== (bt = this.nodes[tt].keyframe.fov) && void 0 !== bt ? bt : jt
      }
      neighbour(tt, jt) {
        const bt = this.nodes.length - 1,
          dt = tt + jt;
        return dt >= 0 && dt <= bt ? dt : this.loopMs <= 0 || bt < 2 ? -1 : dt < 0 ? bt - 1 : 1
      }
      gapMs(tt, jt) {
        const bt = this.nodes.length - 1;
        if (1 === jt) {
          const jt = tt === bt ? 0 : tt;
          return this.nodes[jt + 1].timeMs - this.nodes[jt].timeMs
        }
        const dt = 0 === tt ? bt : tt;
        return this.nodes[dt].timeMs - this.nodes[dt - 1].timeMs
      }
    }

    function st(tt, jt, bt) {
      return null !== bt && Number.isFinite(bt) ? (tt.set(jt, bt), bt) : tt.get(jt)
    }
    class mt {
      constructor(tt) {
        this.OJ = tt, this.lastFeet = new Map, this.lastAimPoints = new Map, this.lastHeadings = new Map, this.lastPitches = new Map, this.lastLookHeadings = new Map, this.readFeet = void 0, this.readAimPoint = void 0, this.readFeet = jt => tt.getEntityPosition(jt), this.readAimPoint = jt => tt.getEntityAimPoint(jt)
      }
      aimPoint(tt) {
        return "string" !== typeof tt ? (0, Qt.t)(tt, 3) ? tt : null : this.resolve(tt, this.readAimPoint, this.lastAimPoints)
      }
      currentAimPoint(tt) {
        const jt = "string" === typeof tt ? this.OJ.getEntityAimPoint(tt) : tt;
        return jt && (0, Qt.t)(jt, 3) ? jt : null
      }
      feetPosition(tt) {
        return this.resolve(tt, this.readFeet, this.lastFeet)
      }
      heading(tt) {
        const jt = st(this.lastHeadings, tt, this.OJ.getEntityHeading(tt));
        return void 0 !== jt ? jt : tt === this.OJ.localPlayerId ? 0 : this.heading(this.OJ.localPlayerId)
      }
      pitch(tt) {
        var jt;
        return null !== (jt = st(this.lastPitches, tt, this.OJ.getEntityPitch(tt))) && void 0 !== jt ? jt : 0
      }
      lookHeading(tt) {
        var jt;
        return null !== (jt = st(this.lastLookHeadings, tt, this.OJ.getEntityLookHeading(tt))) && void 0 !== jt ? jt : this.heading(tt)
      }
      resolve(tt, jt, bt) {
        const dt = jt(tt);
        let qt = bt.get(tt);
        return dt && (0, Qt.t)(dt, 3) ? (qt || (qt = [0, 0, 0], bt.set(tt, qt)), qt[0] = dt[0], qt[1] = dt[1], qt[2] = dt[2], qt) : qt || (tt === this.OJ.localPlayerId ? null : this.resolve(this.OJ.localPlayerId, jt, bt))
      }
    }

    function et(tt) {
      return {
        heading: tt.heading,
        pitch: tt.pitch
      }
    }

    function Ut(tt, jt) {
      Number.isFinite(tt.heading) && Number.isFinite(tt.pitch) || (0, qt.j)(jt, tt)
    }

    function Gt(tt, jt, bt, dt, Kt) {
      if (jt) return void(0, qt.k)(jt, Kt);
      const Wt = dt.aimPoint(bt);
      Wt && (0, qt.q)(tt, Wt, Kt)
    }
    class xt {
      constructor(tt, jt, bt, dt) {
        this.settings = tt, this.OJ = jt, this.targets = bt, this.base = void 0, this.base = et(dt)
      }
      update(tt, jt, bt) {
        var dt;
        const qt = this.settings;
        (0, Qt.k)(qt.position, bt.position), Gt(qt.position, qt.lookDirection, null !== (dt = qt.lookAt) && void 0 !== dt ? dt : this.OJ.localPlayerId, this.targets, this.base), jt.apply(this.base, bt), bt.fov = It(qt, this.OJ)
      }
      continueFrom(tt) {
        tt instanceof xt && (0, qt.j)(tt.base, this.base)
      }
      reset(tt) {
        Ut(this.base, tt)
      }
    }
    class ht {
      constructor(tt, jt, bt, dt) {
        this.settings = tt, this.OJ = jt, this.targets = bt, this.base = void 0, this.goal = void 0, this.lastFeet = [0, 0, 0], this.foundFeet = !1, this.smoothed = [0, 0, 0], this.Vn = [0, 0, 0], this.started = !1, this.distance = -1, this.toCamera = [0, 0, 0], this.aimOrigin = [0, 0, 0], this.eyeHeading = NaN, this.eyePitch = NaN, this.base = et(dt), this.goal = [...dt.position]
      }
      update(tt, jt, bt) {
        var dt, Kt;
        const Wt = this.settings,
          Dt = null !== (dt = Wt.target) && void 0 !== dt ? dt : this.OJ.localPlayerId,
          Ct = this.targets.feetPosition(Dt),
          Jt = "eye" === Wt.anchor;
        let Vt = !1;
        var pt;
        Ct && (Vt = this.foundFeet && lt(this.lastFeet, Ct) > 32 + .1 * tt, (0, Qt.k)(Ct, this.lastFeet), this.foundFeet = !0, this.placeGoal(null !== (pt = Jt ? this.targets.aimPoint(Dt) : null) && void 0 !== pt ? pt : Ct, Dt));
        const nt = null !== (Kt = Wt.smoothMs) && void 0 !== Kt ? Kt : 0;
        !this.started || nt < 1 || Vt ? ((0, Qt.k)(this.goal, this.smoothed), this.Vn.fill(0), this.started = !0) : Tt(this.smoothed, this.Vn, this.goal, nt, tt), Vt && (this.distance = -1), (0, Qt.k)(this.smoothed, bt.position);
        const ot = !0 === Wt.avoidTerrain ? this.pullIn(Dt, tt, bt) : 1;
        let rt = this.goal;
        if ("target" === Wt.offsetSpace) rt = bt.position;
        else if (ot < 1) {
          rt = this.aimOrigin;
          for (let tt = 0; tt < 3; tt++) rt[tt] = bt.position[tt] + (this.goal[tt] - this.smoothed[tt]) * ot
        }
        if (Jt && !Wt.lookDirection && void 0 === Wt.lookAt) {
          const jt = this.targets.lookHeading(Dt),
            bt = this.targets.pitch(Dt),
            dt = 1 - Math.exp(-tt / 50),
            Kt = (0, qt.s)(this.eyeHeading + (0, qt.u)(this.eyeHeading, jt) * dt),
            Wt = this.eyePitch + (bt - this.eyePitch) * dt,
            Qt = Dt !== this.OJ.localPlayerId && Number.isFinite(Kt) && Number.isFinite(Wt) && !Vt;
          this.eyeHeading = Qt ? Kt : (0, qt.s)(jt), this.eyePitch = Qt ? Wt : bt, this.base.heading = this.eyeHeading, this.base.pitch = this.eyePitch
        } else {
          var it;
          this.eyeHeading = NaN, this.eyePitch = NaN, Gt(rt, Wt.lookDirection, null !== (it = Wt.lookAt) && void 0 !== it ? it : Dt, this.targets, this.base)
        }
        jt.apply(this.base, bt), bt.fov = It(Wt, this.OJ)
      }
      continueFrom(tt) {
        tt instanceof ht && (0, dt.u)(tt.settings.target, this.settings.target) && ((0, qt.j)(tt.base, this.base), (0, Qt.k)(tt.goal, this.goal), (0, Qt.k)(tt.lastFeet, this.lastFeet), this.foundFeet = tt.foundFeet, (0, Qt.k)(tt.smoothed, this.smoothed), (0, Qt.k)(tt.Vn, this.Vn), this.started = tt.started, this.eyeHeading = tt.eyeHeading, this.eyePitch = tt.eyePitch, !0 === tt.settings.avoidTerrain && (this.distance = tt.distance))
      }
      reset(tt) {
        Ut(this.base, tt), this.Vn.fill(0), this.started = !1, this.distance = -1, this.eyeHeading = NaN, this.eyePitch = NaN
      }
      pullIn(tt, jt, bt) {
        const dt = this.targets.aimPoint(tt);
        if (!dt) return 1;
        const qt = bt.position,
          Kt = lt(dt, qt);
        if (!(Kt > 0)) return 1;
        const Wt = this.toCamera;
        for (let Qt = 0; Qt < 3; Qt++) Wt[Qt] = (qt[Qt] - dt[Qt]) / Kt;
        const Dt = function(tt, jt, bt) {
          return tt < 0 || jt < tt ? jt : jt + (tt - jt) * Math.exp(-bt / 150)
        }(this.distance, function(tt, jt, bt, dt) {
          const qt = tt.raycastTerrain(jt, bt, dt);
          return null !== qt && Number.isFinite(qt) ? Math.min(dt, Math.max(0, qt - .2)) : dt
        }(this.OJ, dt, Wt, Kt), jt);
        if (Kt - Dt < .001) return this.distance = -1, 1;
        this.distance = Dt;
        for (let Qt = 0; Qt < 3; Qt++) qt[Qt] = dt[Qt] + Wt[Qt] * Dt;
        return Dt / Kt
      }
      placeGoal(tt, jt) {
        const bt = this.settings.offset;
        let dt = bt[0],
          qt = bt[2];
        if ("target" === this.settings.offsetSpace) {
          const tt = this.targets.heading(jt),
            Kt = Math.cos(tt),
            Wt = Math.sin(tt);
          dt = bt[0] * Kt + bt[2] * Wt, qt = -bt[0] * Wt + bt[2] * Kt
        }
        this.goal[0] = tt[0] + dt, this.goal[1] = tt[1] + bt[1], this.goal[2] = tt[2] + qt
      }
    }
    class Zt {
      constructor(tt, jt, bt, dt) {
        var qt, Kt;
        this.settings = tt, this.OJ = jt, this.sampler = void 0, this.base = void 0, this.resolveTarget = void 0, this.elapsedMs = 0, this.sampler = tt.keyframes.length > 0 ? new ct(tt.keyframes, null === (qt = tt.smooth) || void 0 === qt || qt, null !== (Kt = tt.loop) && void 0 !== Kt && Kt) : null, this.base = (0, Qt.h)(dt, (0, Qt.o)()), this.resolveTarget = tt => bt.aimPoint(tt)
      }
      update(tt, jt, bt) {
        this.elapsedMs += tt;
        const dt = It(this.settings, this.OJ);
        this.sampler ? this.sampler.sample(this.elapsedMs, this.resolveTarget, dt, this.base) : this.base.fov = dt, (0, Qt.k)(this.base.position, bt.position), bt.fov = this.base.fov, jt.apply(this.base, bt)
      }
      continueFrom(tt) {
        tt instanceof Zt && (0, dt.u)(tt.settings.keyframes, this.settings.keyframes) && (this.elapsedMs = tt.elapsedMs, (0, Qt.h)(tt.base, this.base))
      }
      reset(tt) {
        Ut(this.base, tt), Number.isFinite(this.elapsedMs) || (this.elapsedMs = 0)
      }
    }

    function Pt(tt, jt) {
      return (0, dt.w)(tt, jt)
    }
    class ut {
      constructor(tt, jt, bt) {
        var dt;
        this.settings = tt, this.OJ = jt, this.pose = void 0, this.lastGoodPose = void 0, this.look = void 0, this.targets = void 0, this.mode = void 0, this.warnedNonFinite = !1;
        const qt = null !== bt && bt.settings.mode === tt.mode,
          Kt = qt ? bt.pose : jt.getDefaultPose();
        this.pose = (0, Qt.h)(Kt, (0, Qt.o)()), this.lastGoodPose = (0, Qt.h)(qt ? bt.lastGoodPose : Kt, (0, Qt.o)()), this.look = new ot(tt.playerLook), this.targets = null !== (dt = null === bt || void 0 === bt ? void 0 : bt.targets) && void 0 !== dt ? dt : new mt(jt);
        const Wt = (0, Qt.h)(Kt, (0, Qt.o)());
        qt && bt.look.unapply(Wt, Wt), this.mode = function(tt, jt, bt, dt) {
          switch (tt.mode) {
            case "fixed":
              return new xt(tt, jt, bt, dt);
            case "follow":
              return new ht(tt, jt, bt, dt);
            case "path":
              return new Zt(tt, jt, bt, dt);
            case "frame":
              return new nt(tt, jt, bt, dt)
          }
        }(tt, jt, this.targets, Wt), qt && (this.look.continueFrom(bt.look), this.mode.continueFrom(bt.mode))
      }
      update(tt, jt) {
        return this.look.update(tt, jt), this.mode.update(tt, this.look, this.pose), (0, Qt.p)(this.pose) ? (0, Qt.h)(this.pose, this.lastGoodPose) : (this.warnedNonFinite || (console.warn("Scripted camera produced a non-finite pose; holding the last good one"), this.warnedNonFinite = !0), (0, Qt.h)(this.lastGoodPose, this.pose), this.mode.reset((0, Qt.p)(this.lastGoodPose) ? this.lastGoodPose : this.OJ.getDefaultPose())), this.pose
      }
    }

    function gt(tt) {
      return [0, 0, tt[2], tt[3]]
    }
    class Xt {
      constructor(tt) {
        this.OJ = tt, this.settings = {
          mode: "default"
        }, this.pending = null, this.fade = new Dt, this.shot = null, this.blend = null, this.mixed = (0, Qt.o)(), this.output = (0, Qt.o)(), this.hasOutput = !1, this.loadingPositions = [], this.loadingSlots = Array.from({
          length: 3
        }, (() => [0, 0, 0]))
      }
      setSettings(tt) {
        const jt = (0, Ct.c)(tt);
        if ((0, dt.u)(jt, this.pending ? this.pending.settings : this.settings)) return;
        const bt = Pt(this.settings, jt);
        if (void 0 !== jt.transition && !bt) return this.pending = {
          settings: jt,
          shot: "default" === jt.mode ? null : new ut(jt, this.OJ, null)
        }, void this.fade.fadeOut(jt.transition);
        const qt = null !== this.pending;
        this.pending = null, !qt && bt || this.fade.fadeIn(dt.m.minTransitionFadeMs), this.show(jt, !1)
      }
      show(tt, jt) {
        var bt, qt;
        if ((0, dt.u)(tt, this.settings)) return;
        const Wt = !jt && Pt(this.settings, tt);
        this.settings = tt;
        const Dt = null !== this.blend && this.blend.elapsedMs > 0,
          Ct = (0, Qt.h)(this.hasOutput ? this.output : this.OJ.getDefaultPose(), (0, Qt.o)());
        if (this.shot = "default" === tt.mode ? null : new ut(tt, this.OJ, jt ? null : this.shot), Wt) return;
        const Jt = jt || !this.shot && !this.hasOutput ? 0 : null !== (bt = tt.blendInMs) && void 0 !== bt ? bt : 0;
        if (Jt <= 0) return void(this.blend = null);
        const Vt = (0, Kt.t)(null !== (qt = tt.blendEasing) && void 0 !== qt ? qt : "easeInOut");
        this.blend = {
          from: Ct,
          fromScripted: this.hasOutput,
          headingDelta: NaN,
          elapsedMs: 0,
          durationMs: Jt,
          easing: Dt ? gt(Vt) : Vt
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
      update(tt, jt) {
        const bt = Number.isFinite(tt) && tt > 0 ? tt : 0;
        if (this.fade.advance(bt) && null !== this.pending) {
          const {
            settings: tt
          } = this.pending;
          this.pending = null, this.show(tt, !0)
        }
        this.loadingPositions.length = 0;
        const dt = this.pending;
        if (null !== dt && void 0 !== dt && dt.shot) {
          const tt = "path" === dt.settings.mode ? 0 : bt;
          this.noteLoadingPosition(dt.shot.update(tt, Qt.e).position)
        }
        if (!this.isActive()) return this.hasOutput = !1, null;
        const Wt = this.shot ? this.shot.update(bt, jt) : this.OJ.getDefaultPose();
        this.shot && this.noteLoadingPosition(Wt.position);
        const Dt = this.blend;
        if (!Dt) return this.writeOutput(Wt);
        Dt.elapsedMs += bt;
        const Ct = Math.min(1, Dt.elapsedMs / Dt.durationMs);
        if (Dt.headingDelta = Number.isFinite(Dt.headingDelta) ? (0, qt.w)(Dt.headingDelta, Wt.heading - Dt.from.heading) : (0, qt.u)(Dt.from.heading, Wt.heading), (0, Qt.x)(Dt.from, Wt, Dt.headingDelta, (0, Kt.r)(Ct, Dt.easing), this.mixed), Ct >= 1) {
          if (this.blend = null, !this.shot) return this.hasOutput = !1, null
        } else Dt.fromScripted && this.noteLoadingPosition(Dt.from.position);
        return this.writeOutput(this.mixed)
      }
      noteLoadingPosition(tt) {
        if (tt.every(Number.isFinite)) {
          const jt = this.loadingPositions;
          jt.push((0, Qt.k)(tt, this.loadingSlots[jt.length]))
        }
      }
      writeOutput(tt) {
        const jt = this.output;
        (0, Qt.p)(tt) ? (0, Qt.h)(tt, jt) : this.hasOutput || (0, Qt.h)(this.OJ.getDefaultPose(), jt), jt.pitch = (0, qt.h)(jt.pitch);
        const bt = this.OJ.getDefaultFov(),
          Kt = Number.isFinite(bt) && bt > 0 && bt < 180,
          Wt = Kt ? Math.min(dt.m.minFov, bt) : dt.m.minFov,
          Dt = Kt ? Math.max(dt.m.maxFov, bt) : dt.m.maxFov;
        return jt.fov = Number.isFinite(jt.fov) ? Math.min(Dt, Math.max(Wt, jt.fov)) : Dt, this.hasOutput = !0, jt
      }
    }
  },
  40669: (tt, jt, bt) => {
    bt.d(jt, {
      e: () => qt,
      h: () => Dt,
      k: () => Wt,
      o: () => Kt,
      p: () => Ct,
      t: () => Qt,
      x: () => Jt
    });
    var dt = bt(38172);
    const qt = {
      QG: 0,
      JG: 0
    };

    function Kt() {
      return {
        position: [0, 0, 0],
        heading: 0,
        pitch: 0,
        fov: 0
      }
    }

    function Wt(tt, jt) {
      return jt[0] = tt[0], jt[1] = tt[1], jt[2] = tt[2], jt
    }

    function Dt(tt, jt) {
      return Wt(tt.position, jt.position), jt.heading = tt.heading, jt.pitch = tt.pitch, jt.fov = tt.fov, jt
    }

    function Qt(tt, jt) {
      return Array.isArray(tt) && tt.length === jt && tt.every(Number.isFinite)
    }

    function Ct(tt) {
      return Qt(tt.position, 3) && Number.isFinite(tt.heading) && Number.isFinite(tt.pitch) && Number.isFinite(tt.fov)
    }

    function Jt(tt, jt, bt, qt, Kt) {
      for (let dt = 0; dt < 3; dt++) Kt.position[dt] = tt.position[dt] + (jt.position[dt] - tt.position[dt]) * qt;
      return Kt.heading = (0, dt.s)(tt.heading + bt * qt), Kt.pitch = tt.pitch + (jt.pitch - tt.pitch) * qt, Kt.fov = tt.fov + (jt.fov - tt.fov) * qt, Kt
    }
  },
  40693: (tt, jt, bt) => {
    bt.d(jt, {
      c: () => Nt,
      d: () => It
    });
    var dt = bt(40685),
      qt = bt(40669);
    const Kt = dt.h,
      Wt = dt.o,
      Dt = dt.j;

    function Qt(tt, jt, bt, dt) {
      return Number.isFinite(tt) ? Math.min(bt, Math.max(jt, tt)) : dt
    }

    function Ct(tt, jt, bt) {
      return void 0 !== tt && Number.isFinite(tt) ? Math.min(bt, Math.max(jt, tt)) : void 0
    }

    function Jt(tt) {
      const jt = dt.m.maxCoordinate;
      return [Math.min(jt, Math.max(-jt, tt[0])), Math.min(jt, Math.max(-jt, tt[1])), Math.min(jt, Math.max(-jt, tt[2]))]
    }

    function Vt(tt) {
      return "string" === typeof tt ? tt : (0, qt.t)(tt, 3) ? Jt(tt) : void 0
    }
    const pt = new RegExp(dt.r);

    function It(tt) {
      return "string" === typeof tt && pt.test(tt)
    }

    function Tt(tt) {
      const jt = [];
      if (!Array.isArray(tt)) return jt;
      for (const bt of tt.slice(0, dt.m.maxFrameTargets)) {
        const tt = Vt(bt);
        void 0 === tt || "string" === typeof tt && !It(tt) || jt.push(tt)
      }
      return jt
    }

    function nt(tt) {
      if (!(0, qt.t)(tt, 3)) return;
      const jt = Math.max(Math.abs(tt[0]), Math.abs(tt[1]), Math.abs(tt[2])),
        bt = Math.hypot(tt[0] / jt, tt[1] / jt, tt[2] / jt);
      return 0 === jt || jt * bt < dt.m.minDirectionLength ? void 0 : [tt[0] / jt / bt, tt[1] / jt / bt, tt[2] / jt / bt]
    }

    function ot(tt) {
      if (void 0 !== tt) return "string" === typeof tt ? Kt.includes(tt) ? tt : void 0 : (0, qt.t)(tt, 4) ? [Qt(tt[0], 0, 1, 0), Qt(tt[1], dt.m.minEasingY, dt.m.maxEasingY, 0), Qt(tt[2], 0, 1, 1), Qt(tt[3], dt.m.minEasingY, dt.m.maxEasingY, 1)] : "linear"
    }

    function rt(tt) {
      if (tt) return {
        maxYaw: Qt(tt.maxYaw, 0, dt.m.maxPlayerLook, 0),
        maxPitch: Qt(tt.maxPitch, 0, dt.m.maxPlayerLook, 0),
        returnMs: Ct(tt.returnMs, 0, dt.m.maxReturnMs)
      }
    }
    const it = new RegExp(dt.b);

    function Rt(tt) {
      var jt;
      if ("object" !== typeof tt || null === tt) return;
      const bt = dt.m.maxTransitionMs,
        qt = dt.m.minTransitionFadeMs;
      return {
        colour: "string" === typeof tt.colour && it.test(tt.colour) ? tt.colour : dt.d,
        outMs: Qt(tt.outMs, qt, bt, qt),
        holdMs: Qt(null !== (jt = tt.holdMs) && void 0 !== jt ? jt : 0, 0, bt, 0),
        inMs: Qt(tt.inMs, qt, bt, qt)
      }
    }

    function zt(tt) {
      return !0 === tt || void 0
    }

    function lt(tt) {
      if ("object" !== typeof tt || null === tt) return !1;
      const jt = tt.lookAt;
      return Number.isFinite(tt.timeMs) && (0, qt.t)(tt.position, 3) && (void 0 === jt || "string" === typeof jt || (0, qt.t)(jt, 3))
    }

    function Bt(tt) {
      return {
        ...tt,
        timeMs: Qt(tt.timeMs, 0, dt.m.maxPathMs, 0),
        position: Jt(tt.position),
        lookAt: Vt(tt.lookAt),
        lookDirection: nt(tt.lookDirection),
        fov: Ct(tt.fov, dt.m.minFov, dt.m.maxFov),
        easing: ot(tt.easing)
      }
    }

    function Yt(tt) {
      const jt = [];
      if (!Array.isArray(tt)) return jt;
      for (const bt of tt.slice(0, dt.m.maxKeyframes)) {
        if (!lt(bt)) continue;
        const tt = Bt(bt);
        (0 === jt.length || tt.timeMs > jt[jt.length - 1].timeMs) && jt.push(tt)
      }
      return jt
    }

    function Nt(tt) {
      if ("object" !== typeof tt || null === tt) return {
        mode: "default"
      };
      const jt = {
          blendInMs: Ct(tt.blendInMs, 0, dt.m.maxBlendInMs),
          blendEasing: ot(tt.blendEasing),
          transition: Rt(tt.transition),
          letterbox: zt(tt.letterbox),
          hideHud: zt(tt.hideHud)
        },
        bt = {
          mode: "default",
          ...jt
        };
      if ("default" === tt.mode || "fixed" === tt.mode && !(0, qt.t)(tt.position, 3)) return bt;
      const Kt = {
        ...jt,
        fov: Ct(tt.fov, dt.m.minFov, dt.m.maxFov),
        playerFacing: (pt = tt.playerFacing, Wt.includes(pt) ? pt : void 0),
        playerLook: rt(tt.playerLook)
      };
      var pt, It, it;
      switch (tt.mode) {
        case "fixed":
          return {
            ...tt, ...Kt, position: Jt(tt.position), lookAt: Vt(tt.lookAt), lookDirection: nt(tt.lookDirection)
          };
        case "follow":
          return {
            ...tt, ...Kt, target: "string" === typeof tt.target ? tt.target : void 0, anchor: (it = tt.anchor, Dt.includes(it) ? it : void 0), lookAt: Vt(tt.lookAt), offset: (It = tt.offset, Array.isArray(It) ? [Qt(It[0], -dt.m.maxOffset, dt.m.maxOffset, 0), Qt(It[1], -dt.m.maxOffset, dt.m.maxOffset, 0), Qt(It[2], -dt.m.maxOffset, dt.m.maxOffset, 0)] : [0, 0, 0]), lookDirection: nt(tt.lookDirection), smoothMs: Ct(tt.smoothMs, 0, dt.m.maxSmoothMs)
          };
        case "path":
          return {
            ...tt, ...Kt, keyframes: Yt(tt.keyframes)
          };
        case "frame":
          return {
            ...tt, ...Kt, targets: Tt(tt.targets), viewHeading: Ct(tt.viewHeading, -dt.m.maxFrameHeading, dt.m.maxFrameHeading), viewElevation: Ct(tt.viewElevation, 0, dt.m.maxFrameElevation), padding: Ct(tt.padding, 0, dt.m.maxFrameDistance), closestDistance: Ct(tt.closestDistance, 0, dt.m.maxFrameDistance), furthestDistance: Ct(tt.furthestDistance, 0, dt.m.maxFrameDistance), smoothMs: Ct(tt.smoothMs, 0, dt.m.maxSmoothMs)
          };
        default:
          return bt
      }
    }
  },
  40720: (tt, jt, bt) => {
    bt.d(jt, {
      c: () => dt
    });
    const dt = {
      message: [{
        translationKey: "general:bunnyHoppingDisabled"
      }],
      timeoutLength: 2e3,
      type: "Error"
    }
  },
  40604: (tt, jt, bt) => {
    function dt(tt, jt) {
      return jt.set(tt), jt
    }
    bt.d(jt, {
      e: () => dt
    })
  },
  40600: (tt, jt, bt) => {
    bt.d(jt, {
      e: () => Wt
    });
    var dt = bt(3435),
      qt = bt.n(dt);
    const Kt = [1, 1, 1];

    function Wt(tt) {
      if (!tt) return [...Kt];
      try {
        const [jt, bt, dt] = qt()(tt).rgb().array();
        return [jt / 255, bt / 255, dt / 255]
      } catch (jt) {
        return console.warn(`Invalid groundArrowPath colour "${tt}":`, jt), [...Kt]
      }
    }
  },
  40715: (tt, jt, bt) => {
    bt.d(jt, {
      e: () => Dt,
      h: () => Ct,
      j: () => Qt
    });
    var dt = bt(287),
      qt = bt(4012);
    const Kt = /\/textures\/skyBoxes\/(space_blue|space_lightblue|space_red_2|space_white)\/(_[np][xyz]\.jpg)$/,
      Wt = 512;

    function Dt(tt) {
      var jt;
      const bt = Math.min(screen.width, screen.height) * (null !== (jt = (0, dt.c)()) && void 0 !== jt ? jt : (0, qt.k)());
      return Math.max(window.innerHeight * (0, qt.k)(), bt) / (0, qt.l)(tt)
    }

    function Qt(tt, jt, bt) {
      return jt / (2 * Math.tan(bt / 2)) > Wt ? tt : Ct(tt)
    }

    function Ct(tt) {
      return tt.map((tt => tt.replace(Kt, "/textures/skyBoxes/$1/1024/$2")))
    }
  },
  40595: (tt, jt, bt) => {
    bt.d(jt, {
      e: () => qt
    });
    var dt = bt(182);

    function qt(tt, jt, bt, qt, Kt, Wt, Dt, Qt, Ct, Jt, Vt) {
      const pt = dt.e.VJ,
        It = Kt - bt;
      let Tt = It * (Wt - qt);
      Jt.fill(0, 0, Tt);
      for (let dt = Math.floor((Qt - 1) / pt);
        (dt + 1) * pt > Dt; dt--) {
        const nt = dt * pt;
        for (let ot = Math.floor(bt / pt); ot * pt < Kt; ot++) {
          const rt = ot * pt,
            it = Math.max(bt - rt, 0),
            Rt = Math.min(Kt - rt, pt);
          for (let Kt = Math.floor(qt / pt); Kt * pt < Wt; Kt++) {
            const zt = tt(ot, dt, Kt);
            if (!zt) continue;
            const lt = Kt * pt,
              Bt = Math.max(qt - lt, 0),
              Yt = Math.min(Wt - lt, pt),
              Nt = zt.Zp,
              vt = zt.XV,
              Ot = vt.data;
            for (let tt = Math.min(Qt - 1 - nt, pt - 1); tt >= Math.max(Dt - nt, 0); tt--) {
              const dt = Nt[tt],
                Kt = dt === jt;
              if (Kt || 0 !== Ct[dt]) {
                for (let jt = it; jt < Rt; jt++)
                  for (let Wt = Bt; Wt < Yt; Wt++) {
                    const Dt = (lt + Wt - qt) * It + rt + jt - bt;
                    if (0 !== Jt[Dt]) continue;
                    const Qt = Kt ? Ot[vt.index(jt, tt, Wt)] : dt;
                    0 !== Ct[Qt] && (Jt[Dt] = Qt, Vt[Dt] = nt + tt, Tt--)
                  }
                if (0 === Tt) return
              }
            }
          }
        }
      }
    }
  },
  35256: (tt, jt, bt) => {
    bt.d(jt, {
      b: () => Kt,
      d: () => Dt,
      g: () => Wt,
      j: () => qt,
      n: () => dt
    });
    const dt = {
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
      qt = "/textures/dayNight/sun.png",
      Kt = "/textures/dayNight/moon.png",
      Wt = "/textures/dayNight/stars",
      Dt = ["_px.png", "_py.png", "_pz.png", "_nx.png", "_ny.png", "_nz.png"]
  },
  40685: (tt, jt, bt) => {
    bt.d(jt, {
      b: () => Vt,
      d: () => pt,
      h: () => dt,
      j: () => qt,
      m: () => Ct,
      o: () => Kt,
      r: () => Jt,
      u: () => Qt,
      w: () => Dt
    });
    const dt = ["linear", "easeIn", "easeOut", "easeInOut"],
      qt = ["feet", "eye"],
      Kt = ["movement", "camera", "cursor"],
      Wt = ["targets", "playerFacing", "blendInMs", "blendEasing", "transition", "letterbox", "hideHud"];

    function Dt(tt, jt) {
      return Qt(tt, jt, Wt)
    }

    function Qt(tt, jt) {
      let bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      if (tt === jt || Number.isNaN(tt) && Number.isNaN(jt)) return !0;
      if ("object" !== typeof tt || "object" !== typeof jt || null === tt || null === jt || Array.isArray(tt) !== Array.isArray(jt)) return !1;
      const dt = tt,
        qt = jt;
      for (const Kt of new Set([...Object.keys(dt), ...Object.keys(qt)]))
        if (!bt.includes(Kt) && !Qt(dt[Kt], qt[Kt])) return !1;
      return !0
    }
    const Ct = {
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
      Jt = "^-[1-9][0-9]*$",
      Vt = "^#[0-9a-fA-F]{6}$",
      pt = "#000000"
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);