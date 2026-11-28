export const id = 214;
export const ids = [214];
export const modules = {
  40746: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => eJ
    });
    class eJ {
      constructor(JJ, ZJ) {
        this.read = JJ, this.apply = ZJ, this.release = null
      }
      turn(JJ, ZJ) {
        const cJ = null === this.release ? this.read() : this.release.transitionMs;
        this.stop(!1), this.apply({
          forcedCameraDirectionTransitionMs: ZJ,
          forcedCameraDirection: [JJ[0], JJ[1], JJ[2]]
        }), this.release = {
          timer: setTimeout((() => {
            this.stop(!0)
          }), ZJ + 100),
          transitionMs: cJ
        }
      }
      dispose() {
        this.stop(!0)
      }
      stop(JJ) {
        null !== this.release && (clearTimeout(this.release.timer), JJ && this.apply({
          forcedCameraDirection: null,
          forcedCameraDirectionTransitionMs: this.release.transitionMs
        }), this.release = null)
      }
    }
  },
  40227: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      d: () => nJ,
      e: () => sJ
    });
    const eJ = new Map;

    function sJ(JJ, ZJ) {
      eJ.set(JJ, ZJ)
    }

    function nJ(JJ) {
      return JJ ? eJ.get(JJ) : void 0
    }
  },
  37858: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      d: () => iJ,
      e: () => PJ,
      i: () => FJ,
      m: () => xJ,
      p: () => jJ
    });
    var eJ = cJ(646),
      sJ = cJ(1892),
      nJ = cJ(5685);
    class WJ {
      constructor(JJ, ZJ) {
        this.width = JJ, this.tS = ZJ, this.data = void 0, this.next = 0, this.size = 0, this.data = new Float64Array(JJ * ZJ)
      }
      push(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const cJ = this.data,
          eJ = this.next * this.width;
        for (let sJ = 0; sJ < this.width; sJ++) cJ[eJ + sJ] = JJ[ZJ + sJ];
        this.next = (this.next + 1) % this.tS, this.size = Math.min(this.size + 1, this.tS)
      }
      rows() {
        let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1 / 0;
        const cJ = [],
          eJ = (this.next - this.size + this.tS) % this.tS;
        for (let sJ = 0; sJ < this.size; sJ++) {
          const nJ = (eJ + sJ) % this.tS * this.width;
          this.data[nJ + JJ] >= ZJ && cJ.push(Array.from(this.data.subarray(nJ, nJ + this.width)))
        }
        return cJ
      }
      lines() {
        return this.rows().map((JJ => JJ.join(",")))
      }
    }
    const PJ = 10,
      xJ = {
        idle: 0,
        Ih: 1,
        gM: 2,
        bM: 3,
        lg: 4
      },
      FJ = {
        none: 0,
        skipped: 1,
        paced: 2,
        drawn: 3
      },
      iJ = {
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
      hJ = 12e3,
      SJ = ["nowMs", "dtMs", "rawX", "rawY", "turnedX", "turnedY", "outcome", "velocityX", "velocityY", "limit"],
      RJ = ["timeStamp", "nowMs", "movementX", "movementY", "locked"],
      CJ = ["nowMs", "dtMs", "heading", "pitch", "kind"],
      tJ = ["nowMs", "source", "headingBefore", "pitchBefore", "headingAfter", "pitchAfter"],
      gJ = ["nowMs", "change", "count"];

    function pJ(JJ) {
      return "js" === JJ ? iJ.jsClient : iJ.wasmClient
    }
    class qJ {
      constructor() {
        this.steps = new WJ(PJ, hJ), this.events = new WJ(RJ.length, hJ), this.frames = new WJ(CJ.length, hJ), this.cameraSets = new WJ(nJ.h, 256), this.changes = new WJ(gJ.length, 256)
      }
    }
    const jJ = new class {
      constructor() {
        this.rings = null, this.sample = new Float64Array(RJ.length), this.startedClient = null, this.startedAtMs = 0
      }
      get client() {
        return this.startedClient
      }
      start(JJ, ZJ) {
        this.startedClient = JJ, this.startedAtMs = performance.now(), null !== this.rings ? this.change(pJ(JJ)) : ZJ && this.allocate()
      }
      lockGained() {
        this.allocate(), this.change(iJ.lockGained)
      }
      allocate() {
        null === this.rings && (this.rings = new qJ, null !== this.startedClient && this.changeAt(this.startedAtMs, pJ(this.startedClient), 1))
      }
      step(JJ, ZJ) {
        var cJ;
        JJ[ZJ + 6] !== xJ.lg && (null === (cJ = this.rings) || void 0 === cJ || cJ.steps.push(JJ, ZJ))
      }
      cameraSet(JJ, ZJ) {
        var cJ;
        null === (cJ = this.rings) || void 0 === cJ || cJ.cameraSets.push(JJ, ZJ)
      }
      mouseMove(JJ, ZJ) {
        const cJ = this.rings;
        if (null === cJ) return;
        const eJ = this.sample;
        eJ[0] = JJ.timeStamp, eJ[1] = performance.now(), eJ[2] = JJ.movementX, eJ[3] = JJ.movementY, eJ[4] = ZJ ? 1 : 0, cJ.events.push(eJ)
      }
      frame(JJ, ZJ, cJ, eJ) {
        const sJ = this.rings;
        if (null === sJ || eJ === FJ.none) return;
        const nJ = this.sample;
        nJ[0] = performance.now(), nJ[1] = JJ, nJ[2] = ZJ, nJ[3] = cJ, nJ[4] = eJ, sJ.frames.push(nJ)
      }
      change(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.changeAt(performance.now(), JJ, ZJ)
      }
      changeAt(JJ, ZJ, cJ) {
        const eJ = this.rings;
        if (null === eJ) return;
        const sJ = this.sample;
        sJ[0] = JJ, sJ[1] = ZJ, sJ[2] = cJ, eJ.changes.push(sJ)
      }
      dumpText() {
        var JJ, ZJ;
        const cJ = this.rings;
        return [`look records (${this.startedClient}): ${SJ.join(",")}`, ...null !== (JJ = null === cJ || void 0 === cJ ? void 0 : cJ.steps.lines()) && void 0 !== JJ ? JJ : [], `mousemove events: ${RJ.join(",")}`, ...null !== (ZJ = null === cJ || void 0 === cJ ? void 0 : cJ.events.lines()) && void 0 !== ZJ ? ZJ : []].join("\n")
      }
      toJson(JJ, ZJ) {
        var cJ;
        const sJ = JJ - 6e4,
          nJ = this.rings,
          WJ = function(JJ, ZJ) {
            var cJ;
            let eJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            const nJ = null !== (cJ = null === JJ || void 0 === JJ ? void 0 : JJ.rows(eJ, sJ)) && void 0 !== cJ ? cJ : [];
            return {
              columns: ZJ,
              fromMs: 0 === nJ.length ? null : nJ[0][eJ],
              rows: nJ
            }
          };
        return {
          version: eJ.d,
          client: null !== (cJ = this.startedClient) && void 0 !== cJ ? cJ : "not started",
          savedAt: (new Date).toISOString(),
          savedAtMs: JJ,
          keptMs: 6e4,
          page: window.location.href,
          userAgent: navigator.userAgent,
          devicePixelRatio: window.devicePixelRatio,
          screen: {
            width: window.screen.width,
            height: window.screen.height
          },
          tp: null !== document.pointerLockElement,
          visibility: document.visibilityState,
          ...ZJ,
          outcomes: xJ,
          frameKinds: FJ,
          changes: iJ,
          lookSteps: WJ(null === nJ || void 0 === nJ ? void 0 : nJ.steps, SJ),
          mouseMoves: WJ(null === nJ || void 0 === nJ ? void 0 : nJ.events, RJ, 1),
          frames: WJ(null === nJ || void 0 === nJ ? void 0 : nJ.frames, CJ),
          cameraSets: WJ(null === nJ || void 0 === nJ ? void 0 : nJ.cameraSets, tJ),
          pageChanges: WJ(null === nJ || void 0 === nJ ? void 0 : nJ.changes, gJ)
        }
      }
      save(JJ) {
        const ZJ = JSON.stringify(this.toJson(performance.now(), JJ));
        (0, sJ.b)(new Blob([ZJ], {
          type: "application/json"
        }), `bloxd-mouse-look-${(new Date).toISOString().replace(/[:.]/g,"-")}.json`)
      }
    }
  },
  41342: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => sJ
    });
    var eJ = cJ(39714);

    function sJ(JJ, ZJ, cJ) {
      var sJ, nJ, WJ, PJ, xJ, FJ, iJ;
      const hJ = (0, eJ.e)(JJ, ZJ, cJ[0], cJ[1], cJ[2]),
        SJ = hJ ? null !== (sJ = hJ.textCell) && void 0 !== sJ ? sJ : hJ.rect.anchor : cJ,
        RJ = ZJ(SJ[0], SJ[1], SJ[2]);
      return {
        pos: [cJ[0], cJ[1], cJ[2]],
        noticeboardSpan: hJ && {
          width: hJ.rect.width,
          height: hJ.rect.height
        },
        text: null !== (nJ = null === RJ || void 0 === RJ || null === (WJ = RJ.persisted) || void 0 === WJ || null === (PJ = WJ.shared) || void 0 === PJ ? void 0 : PJ.text) && void 0 !== nJ ? nJ : "",
        textSize: null !== (xJ = null === RJ || void 0 === RJ || null === (FJ = RJ.persisted) || void 0 === FJ || null === (iJ = FJ.shared) || void 0 === iJ ? void 0 : iJ.textSize) && void 0 !== xJ ? xJ : null
      }
    }
  },
  40009: (JJ, ZJ, cJ) => {
    function eJ(JJ) {
      switch (JJ.kind) {
        case void 0:
        case "flatEmissive":
          return !1;
        case "chevronPath":
        case "furnaceFire":
          return !0
      }
    }
    cJ.d(ZJ, {
      b: () => sJ,
      c: () => nJ,
      d: () => eJ
    });
    const sJ = 4,
      nJ = 3
  },
  40785: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => sJ,
      d: () => nJ
    });
    var eJ = cJ(378);
    const sJ = new Set(["bedwars", "bridgeBattle", "buildAFactory2", "classic", "clutch", "containmentBreach", "cooking", "defusal", "frontline", "goalRush", "greenville", "hideseek", "luckyBedwars", "murderMystery", "ninetyNineNights", "oneBlock", "plots", "pvpCiv", "secretSanta", "shooting", "skyIslands", "skyblock", "tsunami"]);
    class nJ {
      constructor(JJ) {
        this.importGame = JJ, this.loads = new Map, this.loaded = new Map
      }
      load(JJ) {
        const ZJ = (0, eJ.cc)(JJ);
        if (!sJ.has(ZJ)) return Promise.resolve(void 0);
        let cJ = this.loads.get(ZJ);
        return cJ || (cJ = this.importGame(ZJ).then((JJ => {
          const cJ = JJ.default;
          if ("function" !== typeof cJ) throw new Error(`${ZJ}'s client code has no default-exported factory`);
          return this.loaded.set(ZJ, cJ), cJ
        })).catch((JJ => {
          throw this.loads.delete(ZJ), JJ
        })), this.loads.set(ZJ, cJ)), cJ
      }
      loadedFactory(JJ) {
        const ZJ = (0, eJ.cc)(JJ);
        if (!sJ.has(ZJ)) return;
        const cJ = this.loaded.get(ZJ);
        if (!cJ) throw new Error(`${ZJ}'s client code started before it loaded`);
        return cJ
      }
    }
  },
  40780: (JJ, ZJ, cJ) => {
    function eJ(JJ, ZJ) {
      return Object.values({
        ...JJ,
        ...ZJ
      }).filter((JJ => null !== JJ))
    }
    cJ.d(ZJ, {
      e: () => eJ
    })
  },
  41348: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => WJ
    });
    var eJ = cJ(5932),
      sJ = cJ(35483),
      nJ = cJ(4588);

    function WJ(JJ) {
      if (JJ === eJ.e) return 0;
      const ZJ = (0, nJ.d)(JJ);
      if (void 0 !== ZJ && ZJ <= sJ.MAX_BLOCK_ID) return ZJ;
      const cJ = (0, nJ.d)(JJ.split("|")[0]);
      if (void 0 !== cJ && cJ <= sJ.MAX_BLOCK_ID && (0, sJ.rootMetaDescOf)(cJ) === JJ) return cJ;
      throw new Error(`Invalid block name. You sent ${JJ}. The only valid block names are 'Air' and those contained within the blockMetadata.ts file`)
    }
  },
  40837: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => sJ
    });
    var eJ = cJ(16);
    class sJ {
      constructor(JJ) {
        this.screen = JJ, this.hidesHud = !1
      }
      show(JJ, ZJ) {
        this.screen.setFade(JJ.colour, JJ.alpha), this.screen.setLetterbox(!0 === ZJ.letterbox, JJ.alpha < 1), this.setHudHidden(!0 === ZJ.hideHud)
      }
      clear() {
        this.screen.clear(), this.setHudHidden(!1)
      }
      setHudHidden(JJ) {
        this.hidesHud !== JJ && (this.hidesHud = JJ, eJ.d.set({
          isUiHiddenByCamera: JJ
        }))
      }
    }
  },
  40831: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => nJ,
      c: () => sJ
    });
    var eJ = cJ(38226);

    function sJ(JJ) {
      var ZJ;
      const cJ = "default" === JJ.mode ? "movement" : null !== (ZJ = JJ.playerFacing) && void 0 !== ZJ ? ZJ : "movement";
      return "cursor" === cJ ? {
        facing: cJ,
        mouseTurns: null
      } : {
        facing: cJ,
        mouseTurns: "default" !== JJ.mode && void 0 !== JJ.playerLook ? "look" : "view"
      }
    }

    function nJ(JJ, ZJ, cJ, sJ, nJ, WJ) {
      return WJ.YG = 0, WJ.lG = 0, WJ.pointedAt = void 0, void 0 !== sJ ? nJ ? (WJ.pointedAt = sJ, JJ) : (0, eJ.v)(sJ.heading) : nJ ? (WJ.YG = ZJ, WJ.lG = cJ, JJ) : (0, eJ.v)(JJ + ZJ)
    }
  },
  40810: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => yJ
    });
    var eJ = cJ(40816),
      sJ = cJ(38226),
      nJ = cJ(38484);

    function WJ(JJ, ZJ, cJ, eJ) {
      if (!(eJ > 0)) return ZJ;
      const sJ = ZJ > JJ ? Math.min(ZJ, JJ + cJ / eJ) : Math.max(ZJ, JJ - cJ / eJ);
      return Math.abs(ZJ - sJ) < 1e-9 ? ZJ : sJ
    }
    class PJ {
      constructor() {
        this.phase = null, this.outMs = 0, this.holdMs = 0, this.inMs = 0, this.yG = 0, this.sinceTurnMs = 1 / 0, this.clearMs = 1 / 0, this.waiting = null, this.screen = {
          colour: eJ.d,
          alpha: 0
        }
      }
      getScreen() {
        return this.screen
      }
      fadeOut(JJ) {
        !this.isGoingOut() && this.sinceTurnMs < eJ.k.minFadeTurnMs ? this.waiting = {
          turn: "out",
          transition: JJ
        } : (this.waiting = null, this.startOut(JJ))
      }
      fadeIn(JJ) {
        this.isGoingOut() ? this.sinceTurnMs < eJ.k.minFadeTurnMs ? this.waiting = {
          turn: "in",
          minMs: JJ
        } : (this.waiting = null, this.startIn(JJ)) : this.waiting = null
      }
      advance(JJ) {
        const ZJ = this.waiting;
        if (null === ZJ) return this.step(JJ);
        const cJ = eJ.k.minFadeTurnMs - this.sinceTurnMs;
        if (cJ > JJ) return this.step(JJ);
        const sJ = this.step(cJ);
        return this.waiting = null, "out" === ZJ.turn ? this.startOut(ZJ.transition) : this.startIn(ZJ.minMs), this.step(JJ - cJ) || sJ
      }
      isGoingOut() {
        return "out" === this.phase || "hold" === this.phase
      }
      startOut(JJ) {
        ("in" === this.phase || null === this.phase && this.clearMs < eJ.k.minFadeTurnMs) && (this.sinceTurnMs = 0), this.phase = "out", 0 === this.screen.alpha && (this.screen.colour = JJ.colour), this.outMs = JJ.outMs, this.holdMs = JJ.holdMs, this.inMs = JJ.inMs
      }
      startIn(JJ) {
        this.isGoingOut() && (this.sinceTurnMs = 0), this.phase = "in", this.inMs = Math.max(JJ, this.inMs)
      }
      step(JJ) {
        const ZJ = this.screen;
        this.sinceTurnMs += JJ, null === this.phase && (this.clearMs += JJ);
        let cJ = !1,
          sJ = JJ;
        if ("out" === this.phase) {
          const eJ = (1 - ZJ.alpha) * this.outMs;
          if (ZJ.alpha = WJ(ZJ.alpha, 1, JJ, this.outMs), ZJ.alpha < 1) return !1;
          this.phase = "hold", this.yG = 0, sJ = Math.max(0, JJ - eJ), cJ = !0
        }
        let nJ = JJ;
        if ("hold" === this.phase) {
          this.yG += sJ;
          const JJ = Math.min(this.yG - this.holdMs, this.sinceTurnMs - eJ.k.minFadeTurnMs);
          if (JJ < 0 || cJ) return cJ;
          this.phase = "in", this.sinceTurnMs = JJ, nJ = JJ
        }
        return "in" === this.phase && (ZJ.alpha = WJ(ZJ.alpha, 0, nJ, this.inMs), ZJ.alpha <= 0 && (this.phase = null, this.clearMs = 0)), cJ
      }
    }
    var xJ = cJ(40799),
      FJ = cJ(40822),
      iJ = cJ(2040),
      hJ = cJ(38158);

    function SJ(JJ, ZJ) {
      for (let cJ = 0; cJ < ZJ.length; cJ++) ZJ[cJ] = JJ[cJ]
    }

    function RJ(JJ, ZJ) {
      var cJ;
      return null !== (cJ = JJ.fov) && void 0 !== cJ ? cJ : ZJ.getDefaultFov()
    }

    function CJ(JJ, ZJ, cJ, eJ, sJ) {
      const nJ = 2 / eJ,
        WJ = Math.exp(-nJ * sJ);
      for (let PJ = 0; PJ < JJ.length; PJ++) {
        const eJ = JJ[PJ] - cJ[PJ],
          xJ = (ZJ[PJ] + nJ * eJ) * sJ;
        JJ[PJ] = cJ[PJ] + (eJ + xJ) * WJ, ZJ[PJ] = (ZJ[PJ] - nJ * xJ) * WJ
      }
    }
    class tJ {
      constructor(JJ, ZJ, cJ, eJ) {
        var nJ, WJ, PJ, xJ, FJ;
        this.settings = JJ, this.Uh = ZJ, this.targets = cJ, this.base = void 0, this.closestDistance = void 0, this.furthestDistance = void 0, this.goal = void 0, this.framedTargets = !1, this.smoothed = [0, 0, 0, 0, 0, 0], this.Kg = [0, 0, 0, 0, 0, 0], this.started = !1, this.angles = {
          heading: 0,
          pitch: 0
        }, this.points = [], this.forward = [0, 0, 0], this.base = {
          heading: (0, sJ.v)((0, iJ.i)(null !== (nJ = JJ.viewHeading) && void 0 !== nJ ? nJ : 0)),
          pitch: (0, sJ.h)((0, iJ.i)(null !== (WJ = JJ.viewElevation) && void 0 !== WJ ? WJ : 45))
        }, this.closestDistance = null !== (PJ = JJ.closestDistance) && void 0 !== PJ ? PJ : Math.min(6, null !== (xJ = JJ.furthestDistance) && void 0 !== xJ ? xJ : 1 / 0), this.furthestDistance = null !== (FJ = JJ.furthestDistance) && void 0 !== FJ ? FJ : Math.max(64, this.closestDistance);
        const hJ = (0, sJ.g)(this.base.heading, this.base.pitch, this.forward),
          SJ = eJ.position,
          RJ = this.closestDistance;
        this.goal = [SJ[0] + hJ[0] * RJ, SJ[1] + hJ[1] * RJ, SJ[2] + hJ[2] * RJ, RJ, this.base.heading, this.base.pitch]
      }
      update(JJ, ZJ, cJ) {
        var eJ, nJ;
        this.placeGoal(null !== (eJ = this.settings.fov) && void 0 !== eJ ? eJ : this.Uh.getBaseFov()), this.goal[4] = (0, sJ.z)(this.smoothed[4], this.base.heading), this.goal[5] = this.base.pitch;
        const WJ = null !== (nJ = this.settings.smoothMs) && void 0 !== nJ ? nJ : 400;
        !this.started || WJ < 1 ? (SJ(this.goal, this.smoothed), this.Kg.fill(0), this.started = !0) : CJ(this.smoothed, this.Kg, this.goal, WJ, JJ), this.angles.heading = this.smoothed[4], this.angles.pitch = (0, sJ.h)(this.smoothed[5]), ZJ.apply(this.angles, cJ);
        const PJ = (0, sJ.g)(cJ.heading, cJ.pitch, this.forward);
        for (let sJ = 0; sJ < 3; sJ++) cJ.position[sJ] = this.smoothed[sJ] - PJ[sJ] * this.smoothed[3];
        cJ.fov = RJ(this.settings, this.Uh)
      }
      continueFrom(JJ) {
        JJ instanceof tJ && (SJ(JJ.goal, this.goal), SJ(JJ.smoothed, this.smoothed), SJ(JJ.Kg, this.Kg), this.framedTargets = JJ.framedTargets, this.started = JJ.started)
      }
      reset() {
        this.Kg.fill(0), this.started = !1
      }
      placeGoal(JJ) {
        var ZJ;
        let cJ = 0;
        for (const iJ of this.settings.targets) {
          const JJ = this.targets.currentAimPoint(iJ);
          JJ && (0, xJ.f)(JJ, this.pointAt(cJ++))
        }
        if (cJ > 0) this.framedTargets = !0;
        else if (!this.framedTargets) {
          const JJ = this.targets.aimPoint(this.Uh.localPlayerId);
          JJ && (0, xJ.f)(JJ, this.pointAt(cJ++))
        }
        const eJ = this.goal;
        if (0 === cJ) return void(eJ[3] = this.withinDistances(eJ[3]));
        for (let xJ = 0; xJ < 3; xJ++) {
          let JJ = 1 / 0,
            ZJ = -1 / 0;
          for (let eJ = 0; eJ < cJ; eJ++) JJ = Math.min(JJ, this.points[eJ][xJ]), ZJ = Math.max(ZJ, this.points[eJ][xJ]);
          eJ[xJ] = (JJ + ZJ) / 2
        }
        let sJ = 0;
        for (let xJ = 0; xJ < cJ; xJ++) {
          const JJ = this.points[xJ];
          sJ = Math.max(sJ, Math.hypot(JJ[0] - eJ[0], JJ[1] - eJ[1], JJ[2] - eJ[2]))
        }
        const nJ = Math.tan((0, iJ.i)(JJ) / 2),
          WJ = Math.atan(nJ * (!0 === this.settings.letterbox ? hJ.g : 1)),
          PJ = Math.atan(nJ * this.Uh.getAspectRatio()),
          FJ = (sJ + (null !== (ZJ = this.settings.padding) && void 0 !== ZJ ? ZJ : 2)) / Math.sin(Math.min(WJ, PJ));
        eJ[3] = this.withinDistances(FJ)
      }
      withinDistances(JJ) {
        return Math.min(this.furthestDistance, Math.max(this.closestDistance, JJ))
      }
      pointAt(JJ) {
        return JJ === this.points.length && this.points.push([0, 0, 0]), this.points[JJ]
      }
    }
    class gJ {
      constructor(JJ) {
        this.limits = JJ, this.yawOffset = 0, this.pitchOffset = 0, this.zg = 0, this.pointedAt = null
      }
      continueFrom(JJ) {
        this.limits && (this.yawOffset = JJ.yawOffset, this.pitchOffset = JJ.pitchOffset, this.zg = JJ.zg)
      }
      update(JJ, ZJ) {
        const cJ = this.limits;
        if (!cJ) return;
        const eJ = Number.isFinite(ZJ.YG) ? ZJ.YG : 0,
          sJ = Number.isFinite(ZJ.lG) ? ZJ.lG : 0;
        if (ZJ.pointedAt) this.zg = 0, this.pointedAt = {
          heading: ZJ.pointedAt.heading,
          pitch: ZJ.pointedAt.pitch
        };
        else if (0 !== eJ || 0 !== sJ) this.zg = 0, this.yawOffset += eJ, this.pitchOffset += sJ;
        else {
          const ZJ = Math.max(0, this.zg + JJ - 200) - Math.max(0, this.zg - 200);
          if (this.zg += JJ, void 0 !== cJ.returnMs && ZJ > 0) {
            const JJ = cJ.returnMs > 0 ? Math.exp(-3 * ZJ / cJ.returnMs) : 0;
            this.yawOffset *= JJ, this.pitchOffset *= JJ
          }
        }
        this.clampOffsets(cJ)
      }
      clampOffsets(JJ) {
        if (JJ.maxYaw >= 180) this.yawOffset = (0, sJ.w)(0, this.yawOffset);
        else {
          const ZJ = (0, iJ.i)(JJ.maxYaw);
          this.yawOffset = Math.max(-ZJ, Math.min(ZJ, this.yawOffset))
        }
        const ZJ = (0, iJ.i)(JJ.maxPitch);
        this.pitchOffset = Math.max(-ZJ, Math.min(ZJ, this.pitchOffset))
      }
      apply(JJ, ZJ) {
        this.pointedAt && this.limits && (this.yawOffset = (0, sJ.w)(JJ.heading, this.pointedAt.heading), this.pitchOffset = this.pointedAt.pitch - JJ.pitch, this.pointedAt = null, this.clampOffsets(this.limits));
        const cJ = (0, sJ.h)(JJ.pitch + this.pitchOffset);
        this.pitchOffset = cJ - JJ.pitch, ZJ.heading = (0, sJ.v)(JJ.heading + this.yawOffset), ZJ.pitch = cJ
      }
      unapply(JJ, ZJ) {
        ZJ.heading = (0, sJ.v)(JJ.heading - this.yawOffset), ZJ.pitch = (0, sJ.h)(JJ.pitch - this.pitchOffset)
      }
    }
    const pJ = 1e-6;

    function qJ(JJ) {
      return Math.sqrt(JJ[0] * JJ[0] + JJ[1] * JJ[1] + JJ[2] * JJ[2])
    }

    function jJ(JJ, ZJ, cJ, eJ, sJ) {
      const nJ = sJ * sJ,
        WJ = nJ * sJ;
      return (2 * WJ - 3 * nJ + 1) * JJ + (WJ - 2 * nJ + sJ) * ZJ + (-2 * WJ + 3 * nJ) * cJ + (WJ - nJ) * eJ
    }

    function IJ(JJ, ZJ, cJ, eJ, sJ) {
      const nJ = sJ * sJ;
      return (6 * nJ - 6 * sJ) * JJ + (3 * nJ - 4 * sJ + 1) * ZJ + (-6 * nJ + 6 * sJ) * cJ + (3 * nJ - 2 * sJ) * eJ
    }

    function wJ(JJ, ZJ) {
      const cJ = ZJ[0] - JJ[0],
        eJ = ZJ[1] - JJ[1],
        sJ = ZJ[2] - JJ[2];
      return Math.sqrt(cJ * cJ + eJ * eJ + sJ * sJ)
    }

    function LJ(JJ, ZJ, cJ, eJ, sJ, nJ) {
      for (let WJ = 0; WJ < 3; WJ++) nJ[WJ] = sJ ? JJ[WJ] * eJ : cJ[WJ] - ZJ[WJ];
      return sJ && function(JJ, ZJ) {
        const cJ = qJ(JJ);
        if (cJ > ZJ) {
          const eJ = ZJ / cJ;
          JJ[0] *= eJ, JJ[1] *= eJ, JJ[2] *= eJ
        }
      }(nJ, 3 * wJ(ZJ, cJ)), nJ
    }

    function AJ(JJ, ZJ, cJ, eJ) {
      for (let sJ = 0; sJ < 3; sJ++) eJ[sJ] = 6 * (ZJ[sJ] - JJ[sJ]) - 2 * cJ[sJ];
      if (qJ(eJ) < pJ)
        for (let sJ = 0; sJ < 3; sJ++) eJ[sJ] = ZJ[sJ] - JJ[sJ];
      return eJ
    }

    function bJ(JJ, ZJ) {
      return [2 * ZJ[0] - JJ[0], 2 * ZJ[1] - JJ[1], 2 * ZJ[2] - JJ[2]]
    }

    function EJ(JJ, ZJ, cJ, eJ, sJ, nJ, WJ) {
      if (!nJ && !WJ) return 0;
      const PJ = nJ ? JJ : 2 * ZJ - cJ,
        xJ = WJ ? cJ : 2 * ZJ - JJ,
        FJ = nJ ? eJ : sJ,
        iJ = WJ ? sJ : eJ,
        hJ = (ZJ - PJ) / FJ,
        SJ = (xJ - ZJ) / iJ;
      if (hJ * SJ <= 0) return 0;
      const RJ = (xJ - PJ) / (FJ + iJ),
        CJ = 3 * Math.min(Math.abs(hJ), Math.abs(SJ));
      return Math.max(-CJ, Math.min(CJ, RJ))
    }

    function HJ(JJ, ZJ, cJ, eJ, sJ, nJ, WJ) {
      const {
        u: PJ,
        segmentMs: xJ
      } = JJ;
      if (!JJ.curved) return cJ + (eJ - cJ) * PJ;
      return jJ(cJ, EJ(ZJ, cJ, eJ, JJ.beforeMs, xJ, nJ, !0) * xJ, eJ, EJ(cJ, eJ, sJ, xJ, JJ.afterMs, !0, WJ) * xJ, PJ)
    }

    function aJ(JJ) {
      return Math.abs(JJ.pitch) >= sJ.e
    }
    class vJ {
      constructor(JJ, ZJ, cJ, eJ, sJ) {
        this.nodes = JJ, this.prevNodes = cJ, this.nextNodes = eJ, this.tangents = void 0, this.derivative = [0, 0, 0], this.beforeAngles = {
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
        }, this.tangents = JJ.map(((JJ, cJ) => this.nodeTangent(ZJ, sJ, cJ)))
      }
      sample(JJ, ZJ, cJ) {
        const {
          index: eJ,
          toIndex: nJ,
          segmentMs: WJ,
          curved: PJ
        } = JJ, xJ = this.fromAngles, FJ = this.toAngles, iJ = this.nodeAngles(eJ, cJ.position, ZJ, xJ), hJ = this.nodeAngles(nJ, cJ.position, ZJ, FJ);
        if (WJ > 0 && "aim" !== iJ && "aim" !== hJ && this.liveTangent(JJ, xJ)) return cJ.heading = (0, sJ.v)(xJ.heading), void(cJ.pitch = xJ.pitch);
        if ("none" === iJ && "none" === hJ) return;
        !PJ && WJ > 0 && ("tangent" === iJ && this.liveTangent(JJ, xJ), "tangent" === hJ && this.liveTangent(JJ, FJ)), "none" === iJ ? (0, sJ.l)(FJ, xJ) : "none" === hJ && (0, sJ.l)(xJ, FJ);
        const SJ = PJ && JJ.beforeIndex >= 0 && "none" !== this.nodeAngles(JJ.beforeIndex, cJ.position, ZJ, this.beforeAngles),
          RJ = PJ && JJ.afterIndex >= 0 && "none" !== this.nodeAngles(JJ.afterIndex, cJ.position, ZJ, this.afterAngles),
          CJ = (0, sJ.z)(xJ.heading, FJ.heading),
          tJ = HJ(JJ, SJ ? (0, sJ.z)(xJ.heading, this.beforeAngles.heading) : 0, xJ.heading, CJ, RJ ? (0, sJ.z)(CJ, this.afterAngles.heading) : 0, SJ, RJ);
        cJ.heading = (0, sJ.v)(tJ), cJ.pitch = (0, sJ.h)(HJ(JJ, this.beforeAngles.pitch, xJ.pitch, FJ.pitch, this.afterAngles.pitch, SJ, RJ))
      }
      nodeAngles(JJ, ZJ, cJ, eJ) {
        const sJ = this.rawNodeAngles(JJ, ZJ, cJ, eJ);
        return "none" !== sJ && aJ(eJ) && !this.borrowHeading(this.prevNodes[JJ], ZJ, cJ, eJ) && this.borrowHeading(this.nextNodes[JJ], ZJ, cJ, eJ), sJ
      }
      borrowHeading(JJ, ZJ, cJ, eJ) {
        const sJ = this.borrowedAngles;
        return !(JJ < 0 || "none" === this.rawNodeAngles(JJ, ZJ, cJ, sJ) || aJ(sJ)) && (eJ.heading = sJ.heading, !0)
      }
      rawNodeAngles(JJ, ZJ, cJ, eJ) {
        const nJ = this.nodes[JJ].keyframe;
        if (nJ.lookDirection) return (0, sJ.n)(nJ.lookDirection, eJ), "aim";
        if (void 0 !== nJ.lookAt) {
          const JJ = cJ(nJ.lookAt);
          if (JJ) return (0, sJ.r)(ZJ, JJ, eJ), "aim"
        }
        const WJ = this.tangents[JJ];
        return WJ ? ((0, sJ.l)(WJ, eJ), "tangent") : "none"
      }
      liveTangent(JJ, ZJ) {
        const cJ = this.nodes[JJ.index].position,
          eJ = this.nodes[JJ.toIndex].position,
          nJ = this.derivative;
        for (let sJ = 0; sJ < 3; sJ++) nJ[sJ] = IJ(cJ[sJ], JJ.fromTangent[sJ], eJ[sJ], JJ.toTangent[sJ], JJ.u);
        return qJ(nJ) > 1e-9 ? ((0, sJ.n)(nJ, ZJ), !0) : !(wJ(cJ, eJ) < pJ) && ((0, sJ.n)(AJ(cJ, eJ, JJ.u < .5 ? JJ.toTangent : JJ.fromTangent, nJ), ZJ), !0)
      }
      nodeTangent(JJ, ZJ, cJ) {
        var eJ;
        const nJ = JJ[cJ];
        if (qJ(nJ) > 1e-9) return (0, sJ.n)(nJ, {
          heading: 0,
          pitch: 0
        });
        const WJ = null !== (eJ = this.restDirectionTo(cJ, cJ + 1, JJ, ZJ)) && void 0 !== eJ ? eJ : this.restDirectionTo(cJ, cJ - 1, JJ, ZJ);
        return WJ ? (0, sJ.n)(WJ, {
          heading: 0,
          pitch: 0
        }) : null
      }
      restDirectionTo(JJ, ZJ, cJ, eJ) {
        const sJ = this.nodes[JJ],
          nJ = this.nodes[ZJ];
        if (!nJ || wJ(sJ.position, nJ.position) < pJ) return null;
        const [WJ, PJ] = ZJ > JJ ? [sJ, nJ] : [nJ, sJ], xJ = LJ(cJ[ZJ], WJ.position, PJ.position, PJ.timeMs - WJ.timeMs, eJ, [0, 0, 0]);
        return AJ(WJ.position, PJ.position, xJ, [0, 0, 0])
      }
    }

    function zJ(JJ, ZJ) {
      const cJ = JJ.lookDirection || ZJ.lookDirection ? function(JJ, ZJ) {
        if (!JJ || !ZJ) return JJ === ZJ;
        const cJ = qJ(JJ),
          eJ = qJ(ZJ);
        return Math.hypot(JJ[0] / cJ - ZJ[0] / eJ, JJ[1] / cJ - ZJ[1] / eJ, JJ[2] / cJ - ZJ[2] / eJ) < pJ
      }(JJ.lookDirection, ZJ.lookDirection) : (eJ = JJ.lookAt, sJ = ZJ.lookAt, "object" !== typeof eJ || "object" !== typeof sJ ? eJ === sJ : wJ(eJ, sJ) < pJ);
      var eJ, sJ;
      return wJ(JJ.position, ZJ.position) < pJ && JJ.fov === ZJ.fov && cJ
    }
    class QJ {
      constructor(JJ, ZJ, cJ) {
        if (this.smooth = ZJ, this.nodes = void 0, this.velocities = void 0, this.prevNodes = void 0, this.nextNodes = void 0, this.prevGaps = void 0, this.nextGaps = void 0, this.loopMs = void 0, this.aim = void 0, this.segment = {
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
          }, 0 === JJ.length) throw new Error("A camera path needs at least one keyframe");
        for (let nJ = 1; nJ < JJ.length; nJ++)
          if (!(JJ[nJ].timeMs > JJ[nJ - 1].timeMs)) throw new Error("Camera path keyframe times must strictly increase");
        this.nodes = JJ.map((JJ => {
          var ZJ;
          return {
            timeMs: JJ.timeMs,
            position: [...JJ.position],
            keyframe: JJ,
            easing: (0, nJ.k)(null !== (ZJ = JJ.easing) && void 0 !== ZJ ? ZJ : "linear")
          }
        }));
        const eJ = this.nodes[0],
          sJ = this.nodes[this.nodes.length - 1],
          WJ = cJ && this.nodes.length > 1;
        WJ && !zJ(eJ.keyframe, sJ.keyframe) && this.nodes.push({
          ...eJ,
          timeMs: sJ.timeMs + (sJ.timeMs - eJ.timeMs) / (this.nodes.length - 1)
        }), this.loopMs = WJ ? this.nodes[this.nodes.length - 1].timeMs - eJ.timeMs : 0, this.prevNodes = this.nodes.map(((JJ, ZJ) => this.neighbour(ZJ, -1))), this.nextNodes = this.nodes.map(((JJ, ZJ) => this.neighbour(ZJ, 1))), this.prevGaps = this.prevNodes.map(((JJ, ZJ) => JJ >= 0 ? this.gapMs(ZJ, -1) : 0)), this.nextGaps = this.nextNodes.map(((JJ, ZJ) => JJ >= 0 ? this.gapMs(ZJ, 1) : 0)), this.velocities = this.nodes.map(((JJ, ZJ) => {
          const cJ = this.prevNodes[ZJ],
            eJ = this.nextNodes[ZJ];
          return function(JJ, ZJ, cJ, eJ, sJ, nJ) {
            if (nJ[0] = 0, nJ[1] = 0, nJ[2] = 0, !JJ && !cJ) return nJ;
            const WJ = null !== JJ && void 0 !== JJ ? JJ : bJ(null !== cJ && void 0 !== cJ ? cJ : ZJ, ZJ),
              PJ = null !== cJ && void 0 !== cJ ? cJ : bJ(null !== JJ && void 0 !== JJ ? JJ : ZJ, ZJ),
              xJ = JJ ? eJ : sJ,
              FJ = cJ ? sJ : eJ,
              iJ = wJ(WJ, ZJ),
              hJ = wJ(ZJ, PJ);
            if (iJ < pJ || hJ < pJ) return nJ;
            const SJ = Math.sqrt(iJ),
              RJ = Math.sqrt(hJ),
              CJ = (SJ + RJ) / (xJ + FJ);
            for (let tJ = 0; tJ < 3; tJ++) {
              const JJ = (ZJ[tJ] - WJ[tJ]) / SJ - (PJ[tJ] - WJ[tJ]) / (SJ + RJ) + (PJ[tJ] - ZJ[tJ]) / RJ;
              nJ[tJ] = JJ * CJ
            }
            return nJ
          }(cJ >= 0 ? this.nodes[cJ].position : null, JJ.position, eJ >= 0 ? this.nodes[eJ].position : null, this.prevGaps[ZJ], this.nextGaps[ZJ], [0, 0, 0])
        })), this.aim = new vJ(this.nodes, this.velocities, this.prevNodes, this.nextNodes, ZJ)
      }
      sample(JJ, ZJ, cJ, eJ) {
        const sJ = this.findSegment(this.pathTime(JJ));
        this.samplePosition(sJ, eJ.position), this.aim.sample(sJ, ZJ, eJ);
        const {
          beforeIndex: nJ,
          afterIndex: WJ
        } = sJ;
        eJ.fov = HJ(sJ, nJ >= 0 ? this.fovAt(nJ, cJ) : 0, this.fovAt(sJ.index, cJ), this.fovAt(sJ.toIndex, cJ), WJ >= 0 ? this.fovAt(WJ, cJ) : 0, nJ >= 0, WJ >= 0)
      }
      pathTime(JJ) {
        const ZJ = this.nodes[0].timeMs;
        if (this.loopMs <= 0 || JJ <= ZJ) return JJ;
        const cJ = JJ - ZJ;
        return ZJ + cJ - this.loopMs * Math.floor(cJ / this.loopMs)
      }
      findSegment(JJ) {
        const ZJ = this.nodes,
          cJ = this.segment;
        let eJ = cJ.index;
        for (JJ < ZJ[eJ].timeMs && (eJ = 0); eJ < ZJ.length - 2 && ZJ[eJ + 1].timeMs <= JJ;) eJ++;
        const sJ = Math.min(eJ + 1, ZJ.length - 1),
          WJ = ZJ[sJ].timeMs - ZJ[eJ].timeMs;
        return cJ.index = eJ, cJ.toIndex = sJ, cJ.segmentMs = WJ, cJ.u = WJ > 0 ? (0, nJ.j)((JJ - ZJ[eJ].timeMs) / WJ, ZJ[eJ].easing) : 1, cJ.curved = this.smooth && WJ > 0, cJ.beforeIndex = this.prevNodes[eJ], cJ.afterIndex = this.nextNodes[sJ], cJ.beforeMs = this.prevGaps[eJ], cJ.afterMs = this.nextGaps[sJ], cJ
      }
      samplePosition(JJ, ZJ) {
        const {
          fromTangent: cJ,
          toTangent: eJ,
          curved: sJ
        } = JJ, nJ = this.nodes[JJ.index].position, WJ = this.nodes[JJ.toIndex].position;
        LJ(this.velocities[JJ.index], nJ, WJ, JJ.segmentMs, sJ, cJ), LJ(this.velocities[JJ.toIndex], nJ, WJ, JJ.segmentMs, sJ, eJ);
        const PJ = JJ.u;
        for (let xJ = 0; xJ < 3; xJ++) ZJ[xJ] = sJ ? jJ(nJ[xJ], cJ[xJ], WJ[xJ], eJ[xJ], PJ) : nJ[xJ] + (WJ[xJ] - nJ[xJ]) * PJ
      }
      fovAt(JJ, ZJ) {
        var cJ;
        return null !== (cJ = this.nodes[JJ].keyframe.fov) && void 0 !== cJ ? cJ : ZJ
      }
      neighbour(JJ, ZJ) {
        const cJ = this.nodes.length - 1,
          eJ = JJ + ZJ;
        return eJ >= 0 && eJ <= cJ ? eJ : this.loopMs <= 0 || cJ < 2 ? -1 : eJ < 0 ? cJ - 1 : 1
      }
      gapMs(JJ, ZJ) {
        const cJ = this.nodes.length - 1;
        if (1 === ZJ) {
          const ZJ = JJ === cJ ? 0 : JJ;
          return this.nodes[ZJ + 1].timeMs - this.nodes[ZJ].timeMs
        }
        const eJ = 0 === JJ ? cJ : JJ;
        return this.nodes[eJ].timeMs - this.nodes[eJ - 1].timeMs
      }
    }

    function VJ(JJ, ZJ, cJ) {
      return null !== cJ && Number.isFinite(cJ) ? (JJ.set(ZJ, cJ), cJ) : JJ.get(ZJ)
    }
    class GJ {
      constructor(JJ) {
        this.Uh = JJ, this.lastFeet = new Map, this.lastAimPoints = new Map, this.lastHeadings = new Map, this.lastPitches = new Map, this.lastLookHeadings = new Map, this.readFeet = void 0, this.readAimPoint = void 0, this.readFeet = ZJ => JJ.getEntityPosition(ZJ), this.readAimPoint = ZJ => JJ.getEntityAimPoint(ZJ)
      }
      aimPoint(JJ) {
        return "string" !== typeof JJ ? (0, xJ.o)(JJ, 3) ? JJ : null : this.resolve(JJ, this.readAimPoint, this.lastAimPoints)
      }
      currentAimPoint(JJ) {
        const ZJ = "string" === typeof JJ ? this.Uh.getEntityAimPoint(JJ) : JJ;
        return ZJ && (0, xJ.o)(ZJ, 3) ? ZJ : null
      }
      feetPosition(JJ) {
        return this.resolve(JJ, this.readFeet, this.lastFeet)
      }
      heading(JJ) {
        const ZJ = VJ(this.lastHeadings, JJ, this.Uh.getEntityHeading(JJ));
        return void 0 !== ZJ ? ZJ : JJ === this.Uh.localPlayerId ? 0 : this.heading(this.Uh.localPlayerId)
      }
      pitch(JJ) {
        var ZJ;
        return null !== (ZJ = VJ(this.lastPitches, JJ, this.Uh.getEntityPitch(JJ))) && void 0 !== ZJ ? ZJ : 0
      }
      lookHeading(JJ) {
        var ZJ;
        return null !== (ZJ = VJ(this.lastLookHeadings, JJ, this.Uh.getEntityLookHeading(JJ))) && void 0 !== ZJ ? ZJ : this.heading(JJ)
      }
      resolve(JJ, ZJ, cJ) {
        const eJ = ZJ(JJ);
        let sJ = cJ.get(JJ);
        return eJ && (0, xJ.o)(eJ, 3) ? (sJ || (sJ = [0, 0, 0], cJ.set(JJ, sJ)), sJ[0] = eJ[0], sJ[1] = eJ[1], sJ[2] = eJ[2], sJ) : sJ || (JJ === this.Uh.localPlayerId ? null : this.resolve(this.Uh.localPlayerId, ZJ, cJ))
      }
    }

    function kJ(JJ) {
      return {
        heading: JJ.heading,
        pitch: JJ.pitch
      }
    }

    function dJ(JJ, ZJ) {
      Number.isFinite(JJ.heading) && Number.isFinite(JJ.pitch) || (0, sJ.l)(ZJ, JJ)
    }

    function MJ(JJ, ZJ, cJ, eJ, nJ) {
      if (ZJ) return void(0, sJ.n)(ZJ, nJ);
      const WJ = eJ.aimPoint(cJ);
      WJ && (0, sJ.r)(JJ, WJ, nJ)
    }
    class YJ {
      constructor(JJ, ZJ, cJ, eJ) {
        this.settings = JJ, this.Uh = ZJ, this.targets = cJ, this.base = void 0, this.base = kJ(eJ)
      }
      update(JJ, ZJ, cJ) {
        var eJ;
        const sJ = this.settings;
        (0, xJ.f)(sJ.position, cJ.position), MJ(sJ.position, sJ.lookDirection, null !== (eJ = sJ.lookAt) && void 0 !== eJ ? eJ : this.Uh.localPlayerId, this.targets, this.base), ZJ.apply(this.base, cJ), cJ.fov = RJ(sJ, this.Uh)
      }
      continueFrom(JJ) {
        JJ instanceof YJ && (0, sJ.l)(JJ.base, this.base)
      }
      reset(JJ) {
        dJ(this.base, JJ)
      }
    }
    class uJ {
      constructor(JJ, ZJ, cJ, eJ) {
        this.settings = JJ, this.Uh = ZJ, this.targets = cJ, this.base = void 0, this.goal = void 0, this.lastFeet = [0, 0, 0], this.foundFeet = !1, this.smoothed = [0, 0, 0], this.Kg = [0, 0, 0], this.started = !1, this.distance = -1, this.toCamera = [0, 0, 0], this.aimOrigin = [0, 0, 0], this.eyeHeading = NaN, this.eyePitch = NaN, this.base = kJ(eJ), this.goal = [...eJ.position]
      }
      update(JJ, ZJ, cJ) {
        var eJ, nJ;
        const WJ = this.settings,
          PJ = null !== (eJ = WJ.target) && void 0 !== eJ ? eJ : this.Uh.localPlayerId,
          FJ = this.targets.feetPosition(PJ),
          iJ = "eye" === WJ.anchor;
        let hJ = !1;
        var SJ;
        FJ && (hJ = this.foundFeet && wJ(this.lastFeet, FJ) > 32 + .1 * JJ, (0, xJ.f)(FJ, this.lastFeet), this.foundFeet = !0, this.placeGoal(null !== (SJ = iJ ? this.targets.aimPoint(PJ) : null) && void 0 !== SJ ? SJ : FJ, PJ));
        const tJ = null !== (nJ = WJ.smoothMs) && void 0 !== nJ ? nJ : 0;
        !this.started || tJ < 1 || hJ ? ((0, xJ.f)(this.goal, this.smoothed), this.Kg.fill(0), this.started = !0) : CJ(this.smoothed, this.Kg, this.goal, tJ, JJ), hJ && (this.distance = -1), (0, xJ.f)(this.smoothed, cJ.position);
        const gJ = !0 === WJ.avoidTerrain ? this.pullIn(PJ, JJ, cJ) : 1;
        let pJ = this.goal;
        if ("target" === WJ.offsetSpace) pJ = cJ.position;
        else if (gJ < 1) {
          pJ = this.aimOrigin;
          for (let JJ = 0; JJ < 3; JJ++) pJ[JJ] = cJ.position[JJ] + (this.goal[JJ] - this.smoothed[JJ]) * gJ
        }
        if (iJ && !WJ.lookDirection && void 0 === WJ.lookAt) {
          const ZJ = this.targets.lookHeading(PJ),
            cJ = this.targets.pitch(PJ),
            eJ = 1 - Math.exp(-JJ / 50),
            nJ = (0, sJ.v)(this.eyeHeading + (0, sJ.w)(this.eyeHeading, ZJ) * eJ),
            WJ = this.eyePitch + (cJ - this.eyePitch) * eJ,
            xJ = PJ !== this.Uh.localPlayerId && Number.isFinite(nJ) && Number.isFinite(WJ) && !hJ;
          this.eyeHeading = xJ ? nJ : (0, sJ.v)(ZJ), this.eyePitch = xJ ? WJ : cJ, this.base.heading = this.eyeHeading, this.base.pitch = this.eyePitch
        } else {
          var qJ;
          this.eyeHeading = NaN, this.eyePitch = NaN, MJ(pJ, WJ.lookDirection, null !== (qJ = WJ.lookAt) && void 0 !== qJ ? qJ : PJ, this.targets, this.base)
        }
        ZJ.apply(this.base, cJ), cJ.fov = RJ(WJ, this.Uh)
      }
      continueFrom(JJ) {
        JJ instanceof uJ && (0, eJ.p)(JJ.settings.target, this.settings.target) && ((0, sJ.l)(JJ.base, this.base), (0, xJ.f)(JJ.goal, this.goal), (0, xJ.f)(JJ.lastFeet, this.lastFeet), this.foundFeet = JJ.foundFeet, (0, xJ.f)(JJ.smoothed, this.smoothed), (0, xJ.f)(JJ.Kg, this.Kg), this.started = JJ.started, this.eyeHeading = JJ.eyeHeading, this.eyePitch = JJ.eyePitch, !0 === JJ.settings.avoidTerrain && (this.distance = JJ.distance))
      }
      reset(JJ) {
        dJ(this.base, JJ), this.Kg.fill(0), this.started = !1, this.distance = -1, this.eyeHeading = NaN, this.eyePitch = NaN
      }
      pullIn(JJ, ZJ, cJ) {
        const eJ = this.targets.aimPoint(JJ);
        if (!eJ) return 1;
        const sJ = cJ.position,
          nJ = wJ(eJ, sJ);
        if (!(nJ > 0)) return 1;
        const WJ = this.toCamera;
        for (let xJ = 0; xJ < 3; xJ++) WJ[xJ] = (sJ[xJ] - eJ[xJ]) / nJ;
        const PJ = function(JJ, ZJ, cJ) {
          return JJ < 0 || ZJ < JJ ? ZJ : ZJ + (JJ - ZJ) * Math.exp(-cJ / 150)
        }(this.distance, function(JJ, ZJ, cJ, eJ) {
          const sJ = JJ.raycastTerrain(ZJ, cJ, eJ);
          return null !== sJ && Number.isFinite(sJ) ? Math.min(eJ, Math.max(0, sJ - .2)) : eJ
        }(this.Uh, eJ, WJ, nJ), ZJ);
        if (nJ - PJ < .001) return this.distance = -1, 1;
        this.distance = PJ;
        for (let xJ = 0; xJ < 3; xJ++) sJ[xJ] = eJ[xJ] + WJ[xJ] * PJ;
        return PJ / nJ
      }
      placeGoal(JJ, ZJ) {
        const cJ = this.settings.offset;
        let eJ = cJ[0],
          sJ = cJ[2];
        if ("target" === this.settings.offsetSpace) {
          const JJ = this.targets.heading(ZJ),
            nJ = Math.cos(JJ),
            WJ = Math.sin(JJ);
          eJ = cJ[0] * nJ + cJ[2] * WJ, sJ = -cJ[0] * WJ + cJ[2] * nJ
        }
        this.goal[0] = JJ[0] + eJ, this.goal[1] = JJ[1] + cJ[1], this.goal[2] = JJ[2] + sJ
      }
    }
    class OJ {
      constructor(JJ, ZJ, cJ, eJ) {
        var sJ, nJ;
        this.settings = JJ, this.Uh = ZJ, this.sampler = void 0, this.base = void 0, this.resolveTarget = void 0, this.elapsedMs = 0, this.sampler = JJ.keyframes.length > 0 ? new QJ(JJ.keyframes, null === (sJ = JJ.smooth) || void 0 === sJ || sJ, null !== (nJ = JJ.loop) && void 0 !== nJ && nJ) : null, this.base = (0, xJ.c)(eJ, (0, xJ.h)()), this.resolveTarget = JJ => cJ.aimPoint(JJ)
      }
      update(JJ, ZJ, cJ) {
        this.elapsedMs += JJ;
        const eJ = RJ(this.settings, this.Uh);
        this.sampler ? this.sampler.sample(this.elapsedMs, this.resolveTarget, eJ, this.base) : this.base.fov = eJ, (0, xJ.f)(this.base.position, cJ.position), cJ.fov = this.base.fov, ZJ.apply(this.base, cJ)
      }
      continueFrom(JJ) {
        JJ instanceof OJ && (0, eJ.p)(JJ.settings.keyframes, this.settings.keyframes) && (this.elapsedMs = JJ.elapsedMs, (0, xJ.c)(JJ.base, this.base))
      }
      reset(JJ) {
        dJ(this.base, JJ), Number.isFinite(this.elapsedMs) || (this.elapsedMs = 0)
      }
    }

    function KJ(JJ, ZJ) {
      return (0, eJ.q)(JJ, ZJ)
    }
    class lJ {
      constructor(JJ, ZJ, cJ) {
        var eJ;
        this.settings = JJ, this.Uh = ZJ, this.pose = void 0, this.lastGoodPose = void 0, this.look = void 0, this.targets = void 0, this.mode = void 0, this.warnedNonFinite = !1;
        const sJ = null !== cJ && cJ.settings.mode === JJ.mode,
          nJ = sJ ? cJ.pose : ZJ.getDefaultPose();
        this.pose = (0, xJ.c)(nJ, (0, xJ.h)()), this.lastGoodPose = (0, xJ.c)(sJ ? cJ.lastGoodPose : nJ, (0, xJ.h)()), this.look = new gJ(JJ.playerLook), this.targets = null !== (eJ = null === cJ || void 0 === cJ ? void 0 : cJ.targets) && void 0 !== eJ ? eJ : new GJ(ZJ);
        const WJ = (0, xJ.c)(nJ, (0, xJ.h)());
        sJ && cJ.look.unapply(WJ, WJ), this.mode = function(JJ, ZJ, cJ, eJ) {
          switch (JJ.mode) {
            case "fixed":
              return new YJ(JJ, ZJ, cJ, eJ);
            case "follow":
              return new uJ(JJ, ZJ, cJ, eJ);
            case "path":
              return new OJ(JJ, ZJ, cJ, eJ);
            case "frame":
              return new tJ(JJ, ZJ, cJ, eJ)
          }
        }(JJ, ZJ, this.targets, WJ), sJ && (this.look.continueFrom(cJ.look), this.mode.continueFrom(cJ.mode))
      }
      update(JJ, ZJ) {
        return this.look.update(JJ, ZJ), this.mode.update(JJ, this.look, this.pose), (0, xJ.k)(this.pose) ? (0, xJ.c)(this.pose, this.lastGoodPose) : (this.warnedNonFinite || (console.warn("Scripted camera produced a non-finite pose; holding the last good one"), this.warnedNonFinite = !0), (0, xJ.c)(this.lastGoodPose, this.pose), this.mode.reset((0, xJ.k)(this.lastGoodPose) ? this.lastGoodPose : this.Uh.getDefaultPose())), this.pose
      }
    }

    function NJ(JJ) {
      return [0, 0, JJ[2], JJ[3]]
    }
    class yJ {
      constructor(JJ) {
        this.Uh = JJ, this.settings = {
          mode: "default"
        }, this.pending = null, this.fade = new PJ, this.shot = null, this.blend = null, this.mixed = (0, xJ.h)(), this.output = (0, xJ.h)(), this.hasOutput = !1, this.loadingPositions = [], this.loadingSlots = Array.from({
          length: 3
        }, (() => [0, 0, 0]))
      }
      setSettings(JJ) {
        const ZJ = (0, FJ.d)(JJ);
        if ((0, eJ.p)(ZJ, this.pending ? this.pending.settings : this.settings)) return;
        const cJ = KJ(this.settings, ZJ);
        if (void 0 !== ZJ.transition && !cJ) return this.pending = {
          settings: ZJ,
          shot: "default" === ZJ.mode ? null : new lJ(ZJ, this.Uh, null)
        }, void this.fade.fadeOut(ZJ.transition);
        const sJ = null !== this.pending;
        this.pending = null, !sJ && cJ || this.fade.fadeIn(eJ.k.minTransitionFadeMs), this.show(ZJ, !1)
      }
      show(JJ, ZJ) {
        var cJ, sJ;
        if ((0, eJ.p)(JJ, this.settings)) return;
        const WJ = !ZJ && KJ(this.settings, JJ);
        this.settings = JJ;
        const PJ = null !== this.blend && this.blend.elapsedMs > 0,
          FJ = (0, xJ.c)(this.hasOutput ? this.output : this.Uh.getDefaultPose(), (0, xJ.h)());
        if (this.shot = "default" === JJ.mode ? null : new lJ(JJ, this.Uh, ZJ ? null : this.shot), WJ) return;
        const iJ = ZJ || !this.shot && !this.hasOutput ? 0 : null !== (cJ = JJ.blendInMs) && void 0 !== cJ ? cJ : 0;
        if (iJ <= 0) return void(this.blend = null);
        const hJ = (0, nJ.k)(null !== (sJ = JJ.blendEasing) && void 0 !== sJ ? sJ : "easeInOut");
        this.blend = {
          from: FJ,
          fromScripted: this.hasOutput,
          headingDelta: NaN,
          elapsedMs: 0,
          durationMs: iJ,
          easing: PJ ? NJ(hJ) : hJ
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
      update(JJ, ZJ) {
        const cJ = Number.isFinite(JJ) && JJ > 0 ? JJ : 0;
        if (this.fade.advance(cJ) && null !== this.pending) {
          const {
            settings: JJ
          } = this.pending;
          this.pending = null, this.show(JJ, !0)
        }
        this.loadingPositions.length = 0;
        const eJ = this.pending;
        if (null !== eJ && void 0 !== eJ && eJ.shot) {
          const JJ = "path" === eJ.settings.mode ? 0 : cJ;
          this.noteLoadingPosition(eJ.shot.update(JJ, xJ.b).position)
        }
        if (!this.isActive()) return this.hasOutput = !1, null;
        const WJ = this.shot ? this.shot.update(cJ, ZJ) : this.Uh.getDefaultPose();
        this.shot && this.noteLoadingPosition(WJ.position);
        const PJ = this.blend;
        if (!PJ) return this.writeOutput(WJ);
        PJ.elapsedMs += cJ;
        const FJ = Math.min(1, PJ.elapsedMs / PJ.durationMs);
        if (PJ.headingDelta = Number.isFinite(PJ.headingDelta) ? (0, sJ.z)(PJ.headingDelta, WJ.heading - PJ.from.heading) : (0, sJ.w)(PJ.from.heading, WJ.heading), (0, xJ.p)(PJ.from, WJ, PJ.headingDelta, (0, nJ.j)(FJ, PJ.easing), this.mixed), FJ >= 1) {
          if (this.blend = null, !this.shot) return this.hasOutput = !1, null
        } else PJ.fromScripted && this.noteLoadingPosition(PJ.from.position);
        return this.writeOutput(this.mixed)
      }
      noteLoadingPosition(JJ) {
        if (JJ.every(Number.isFinite)) {
          const ZJ = this.loadingPositions;
          ZJ.push((0, xJ.f)(JJ, this.loadingSlots[ZJ.length]))
        }
      }
      writeOutput(JJ) {
        const ZJ = this.output;
        (0, xJ.k)(JJ) ? (0, xJ.c)(JJ, ZJ) : this.hasOutput || (0, xJ.c)(this.Uh.getDefaultPose(), ZJ), ZJ.pitch = (0, sJ.h)(ZJ.pitch);
        const cJ = this.Uh.getDefaultFov(),
          nJ = Number.isFinite(cJ) && cJ > 0 && cJ < 180,
          WJ = nJ ? Math.min(eJ.k.minFov, cJ) : eJ.k.minFov,
          PJ = nJ ? Math.max(eJ.k.maxFov, cJ) : eJ.k.maxFov;
        return ZJ.fov = Number.isFinite(ZJ.fov) ? Math.min(PJ, Math.max(WJ, ZJ.fov)) : PJ, this.hasOutput = !0, ZJ
      }
    }
  },
  40799: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => sJ,
      c: () => PJ,
      f: () => WJ,
      h: () => nJ,
      k: () => FJ,
      o: () => xJ,
      p: () => iJ
    });
    var eJ = cJ(38226);
    const sJ = {
      YG: 0,
      lG: 0
    };

    function nJ() {
      return {
        position: [0, 0, 0],
        heading: 0,
        pitch: 0,
        fov: 0
      }
    }

    function WJ(JJ, ZJ) {
      return ZJ[0] = JJ[0], ZJ[1] = JJ[1], ZJ[2] = JJ[2], ZJ
    }

    function PJ(JJ, ZJ) {
      return WJ(JJ.position, ZJ.position), ZJ.heading = JJ.heading, ZJ.pitch = JJ.pitch, ZJ.fov = JJ.fov, ZJ
    }

    function xJ(JJ, ZJ) {
      return Array.isArray(JJ) && JJ.length === ZJ && JJ.every(Number.isFinite)
    }

    function FJ(JJ) {
      return xJ(JJ.position, 3) && Number.isFinite(JJ.heading) && Number.isFinite(JJ.pitch) && Number.isFinite(JJ.fov)
    }

    function iJ(JJ, ZJ, cJ, sJ, nJ) {
      for (let eJ = 0; eJ < 3; eJ++) nJ.position[eJ] = JJ.position[eJ] + (ZJ.position[eJ] - JJ.position[eJ]) * sJ;
      return nJ.heading = (0, eJ.v)(JJ.heading + cJ * sJ), nJ.pitch = JJ.pitch + (ZJ.pitch - JJ.pitch) * sJ, nJ.fov = JJ.fov + (ZJ.fov - JJ.fov) * sJ, nJ
    }
  },
  40822: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      d: () => bJ,
      e: () => RJ
    });
    var eJ = cJ(40816),
      sJ = cJ(40799);
    const nJ = eJ.f,
      WJ = eJ.l,
      PJ = eJ.g;

    function xJ(JJ, ZJ, cJ, eJ) {
      return Number.isFinite(JJ) ? Math.min(cJ, Math.max(ZJ, JJ)) : eJ
    }

    function FJ(JJ, ZJ, cJ) {
      return void 0 !== JJ && Number.isFinite(JJ) ? Math.min(cJ, Math.max(ZJ, JJ)) : void 0
    }

    function iJ(JJ) {
      const ZJ = eJ.k.maxCoordinate;
      return [Math.min(ZJ, Math.max(-ZJ, JJ[0])), Math.min(ZJ, Math.max(-ZJ, JJ[1])), Math.min(ZJ, Math.max(-ZJ, JJ[2]))]
    }

    function hJ(JJ) {
      return "string" === typeof JJ ? JJ : (0, sJ.o)(JJ, 3) ? iJ(JJ) : void 0
    }
    const SJ = new RegExp(eJ.n);

    function RJ(JJ) {
      return "string" === typeof JJ && SJ.test(JJ)
    }

    function CJ(JJ) {
      const ZJ = [];
      if (!Array.isArray(JJ)) return ZJ;
      for (const cJ of JJ.slice(0, eJ.k.maxFrameTargets)) {
        const JJ = hJ(cJ);
        void 0 === JJ || "string" === typeof JJ && !RJ(JJ) || ZJ.push(JJ)
      }
      return ZJ
    }

    function tJ(JJ) {
      if (!(0, sJ.o)(JJ, 3)) return;
      const ZJ = Math.max(Math.abs(JJ[0]), Math.abs(JJ[1]), Math.abs(JJ[2])),
        cJ = Math.hypot(JJ[0] / ZJ, JJ[1] / ZJ, JJ[2] / ZJ);
      return 0 === ZJ || ZJ * cJ < eJ.k.minDirectionLength ? void 0 : [JJ[0] / ZJ / cJ, JJ[1] / ZJ / cJ, JJ[2] / ZJ / cJ]
    }

    function gJ(JJ) {
      if (void 0 !== JJ) return "string" === typeof JJ ? nJ.includes(JJ) ? JJ : void 0 : (0, sJ.o)(JJ, 4) ? [xJ(JJ[0], 0, 1, 0), xJ(JJ[1], eJ.k.minEasingY, eJ.k.maxEasingY, 0), xJ(JJ[2], 0, 1, 1), xJ(JJ[3], eJ.k.minEasingY, eJ.k.maxEasingY, 1)] : "linear"
    }

    function pJ(JJ) {
      if (JJ) return {
        maxYaw: xJ(JJ.maxYaw, 0, eJ.k.maxPlayerLook, 0),
        maxPitch: xJ(JJ.maxPitch, 0, eJ.k.maxPlayerLook, 0),
        returnMs: FJ(JJ.returnMs, 0, eJ.k.maxReturnMs)
      }
    }
    const qJ = new RegExp(eJ.b);

    function jJ(JJ) {
      var ZJ;
      if ("object" !== typeof JJ || null === JJ) return;
      const cJ = eJ.k.maxTransitionMs,
        sJ = eJ.k.minTransitionFadeMs;
      return {
        colour: "string" === typeof JJ.colour && qJ.test(JJ.colour) ? JJ.colour : eJ.d,
        outMs: xJ(JJ.outMs, sJ, cJ, sJ),
        holdMs: xJ(null !== (ZJ = JJ.holdMs) && void 0 !== ZJ ? ZJ : 0, 0, cJ, 0),
        inMs: xJ(JJ.inMs, sJ, cJ, sJ)
      }
    }

    function IJ(JJ) {
      return !0 === JJ || void 0
    }

    function wJ(JJ) {
      if ("object" !== typeof JJ || null === JJ) return !1;
      const ZJ = JJ.lookAt;
      return Number.isFinite(JJ.timeMs) && (0, sJ.o)(JJ.position, 3) && (void 0 === ZJ || "string" === typeof ZJ || (0, sJ.o)(ZJ, 3))
    }

    function LJ(JJ) {
      return {
        ...JJ,
        timeMs: xJ(JJ.timeMs, 0, eJ.k.maxPathMs, 0),
        position: iJ(JJ.position),
        lookAt: hJ(JJ.lookAt),
        lookDirection: tJ(JJ.lookDirection),
        fov: FJ(JJ.fov, eJ.k.minFov, eJ.k.maxFov),
        easing: gJ(JJ.easing)
      }
    }

    function AJ(JJ) {
      const ZJ = [];
      if (!Array.isArray(JJ)) return ZJ;
      for (const cJ of JJ.slice(0, eJ.k.maxKeyframes)) {
        if (!wJ(cJ)) continue;
        const JJ = LJ(cJ);
        (0 === ZJ.length || JJ.timeMs > ZJ[ZJ.length - 1].timeMs) && ZJ.push(JJ)
      }
      return ZJ
    }

    function bJ(JJ) {
      if ("object" !== typeof JJ || null === JJ) return {
        mode: "default"
      };
      const ZJ = {
          blendInMs: FJ(JJ.blendInMs, 0, eJ.k.maxBlendInMs),
          blendEasing: gJ(JJ.blendEasing),
          transition: jJ(JJ.transition),
          letterbox: IJ(JJ.letterbox),
          hideHud: IJ(JJ.hideHud)
        },
        cJ = {
          mode: "default",
          ...ZJ
        };
      if ("default" === JJ.mode || "fixed" === JJ.mode && !(0, sJ.o)(JJ.position, 3)) return cJ;
      const nJ = {
        ...ZJ,
        fov: FJ(JJ.fov, eJ.k.minFov, eJ.k.maxFov),
        playerFacing: (SJ = JJ.playerFacing, WJ.includes(SJ) ? SJ : void 0),
        playerLook: pJ(JJ.playerLook)
      };
      var SJ, RJ, qJ;
      switch (JJ.mode) {
        case "fixed":
          return {
            ...JJ, ...nJ, position: iJ(JJ.position), lookAt: hJ(JJ.lookAt), lookDirection: tJ(JJ.lookDirection)
          };
        case "follow":
          return {
            ...JJ, ...nJ, target: "string" === typeof JJ.target ? JJ.target : void 0, anchor: (qJ = JJ.anchor, PJ.includes(qJ) ? qJ : void 0), lookAt: hJ(JJ.lookAt), offset: (RJ = JJ.offset, Array.isArray(RJ) ? [xJ(RJ[0], -eJ.k.maxOffset, eJ.k.maxOffset, 0), xJ(RJ[1], -eJ.k.maxOffset, eJ.k.maxOffset, 0), xJ(RJ[2], -eJ.k.maxOffset, eJ.k.maxOffset, 0)] : [0, 0, 0]), lookDirection: tJ(JJ.lookDirection), smoothMs: FJ(JJ.smoothMs, 0, eJ.k.maxSmoothMs)
          };
        case "path":
          return {
            ...JJ, ...nJ, keyframes: AJ(JJ.keyframes)
          };
        case "frame":
          return {
            ...JJ, ...nJ, targets: CJ(JJ.targets), viewHeading: FJ(JJ.viewHeading, -eJ.k.maxFrameHeading, eJ.k.maxFrameHeading), viewElevation: FJ(JJ.viewElevation, 0, eJ.k.maxFrameElevation), padding: FJ(JJ.padding, 0, eJ.k.maxFrameDistance), closestDistance: FJ(JJ.closestDistance, 0, eJ.k.maxFrameDistance), furthestDistance: FJ(JJ.furthestDistance, 0, eJ.k.maxFrameDistance), smoothMs: FJ(JJ.smoothMs, 0, eJ.k.maxSmoothMs)
          };
        default:
          return cJ
      }
    }
  },
  40858: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => eJ
    });
    const eJ = {
      message: [{
        translationKey: "general:bunnyHoppingDisabled"
      }],
      timeoutLength: 2e3,
      type: "Error"
    }
  },
  40725: (JJ, ZJ, cJ) => {
    function eJ(JJ, ZJ) {
      return ZJ.set(JJ), ZJ
    }
    cJ.d(ZJ, {
      b: () => eJ
    })
  },
  40717: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => WJ
    });
    var eJ = cJ(3531),
      sJ = cJ.n(eJ);
    const nJ = [1, 1, 1];

    function WJ(JJ) {
      if (!JJ) return [...nJ];
      try {
        const [ZJ, cJ, eJ] = sJ()(JJ).rgb().array();
        return [ZJ / 255, cJ / 255, eJ / 255]
      } catch (ZJ) {
        return console.warn(`Invalid groundArrowPath colour "${JJ}":`, ZJ), [...nJ]
      }
    }
  },
  40853: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => PJ,
      f: () => FJ,
      i: () => xJ
    });
    var eJ = cJ(308),
      sJ = cJ(4084);
    const nJ = /\/textures\/skyBoxes\/(space_blue|space_lightblue|space_red_2|space_white)\/(_[np][xyz]\.jpg)$/,
      WJ = 512;

    function PJ(JJ) {
      var ZJ;
      const cJ = Math.min(screen.width, screen.height) * (null !== (ZJ = (0, eJ.d)()) && void 0 !== ZJ ? ZJ : (0, sJ.m)());
      return Math.max(window.innerHeight * (0, sJ.m)(), cJ) / (0, sJ.q)(JJ)
    }

    function xJ(JJ, ZJ, cJ) {
      return ZJ / (2 * Math.tan(cJ / 2)) > WJ ? JJ : FJ(JJ)
    }

    function FJ(JJ) {
      return JJ.map((JJ => JJ.replace(nJ, "/textures/skyBoxes/$1/1024/$2")))
    }
  },
  40708: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => sJ
    });
    var eJ = cJ(186);

    function sJ(JJ, ZJ, cJ, sJ, nJ, WJ, PJ, xJ, FJ, iJ, hJ) {
      const SJ = eJ.h.kh,
        RJ = nJ - cJ;
      let CJ = RJ * (WJ - sJ);
      iJ.fill(0, 0, CJ);
      for (let eJ = Math.floor((xJ - 1) / SJ);
        (eJ + 1) * SJ > PJ; eJ--) {
        const tJ = eJ * SJ;
        for (let gJ = Math.floor(cJ / SJ); gJ * SJ < nJ; gJ++) {
          const pJ = gJ * SJ,
            qJ = Math.max(cJ - pJ, 0),
            jJ = Math.min(nJ - pJ, SJ);
          for (let nJ = Math.floor(sJ / SJ); nJ * SJ < WJ; nJ++) {
            const IJ = JJ(gJ, eJ, nJ);
            if (!IJ) continue;
            const wJ = nJ * SJ,
              LJ = Math.max(sJ - wJ, 0),
              AJ = Math.min(WJ - wJ, SJ),
              bJ = IJ.FC,
              EJ = IJ.tR,
              HJ = EJ.data;
            for (let JJ = Math.min(xJ - 1 - tJ, SJ - 1); JJ >= Math.max(PJ - tJ, 0); JJ--) {
              const eJ = bJ[JJ],
                nJ = eJ === ZJ;
              if (nJ || 0 !== FJ[eJ]) {
                for (let ZJ = qJ; ZJ < jJ; ZJ++)
                  for (let WJ = LJ; WJ < AJ; WJ++) {
                    const PJ = (wJ + WJ - sJ) * RJ + pJ + ZJ - cJ;
                    if (0 !== iJ[PJ]) continue;
                    const xJ = nJ ? HJ[EJ.index(ZJ, JJ, WJ)] : eJ;
                    0 !== FJ[xJ] && (iJ[PJ] = xJ, hJ[PJ] = tJ + JJ, CJ--)
                  }
                if (0 === CJ) return
              }
            }
          }
        }
      }
    }
  },
  35281: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => nJ,
      f: () => PJ,
      g: () => WJ,
      h: () => sJ,
      j: () => eJ
    });
    const eJ = {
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
      sJ = "/textures/dayNight/sun.png",
      nJ = "/textures/dayNight/moon.png",
      WJ = "/textures/dayNight/stars",
      PJ = ["_px.png", "_py.png", "_pz.png", "_nx.png", "_ny.png", "_nz.png"]
  },
  40816: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => hJ,
      d: () => SJ,
      f: () => eJ,
      g: () => sJ,
      k: () => FJ,
      l: () => nJ,
      n: () => iJ,
      p: () => xJ,
      q: () => PJ
    });
    const eJ = ["linear", "easeIn", "easeOut", "easeInOut"],
      sJ = ["feet", "eye"],
      nJ = ["movement", "camera", "cursor"],
      WJ = ["targets", "playerFacing", "blendInMs", "blendEasing", "transition", "letterbox", "hideHud"];

    function PJ(JJ, ZJ) {
      return xJ(JJ, ZJ, WJ)
    }

    function xJ(JJ, ZJ) {
      let cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      if (JJ === ZJ || Number.isNaN(JJ) && Number.isNaN(ZJ)) return !0;
      if ("object" !== typeof JJ || "object" !== typeof ZJ || null === JJ || null === ZJ || Array.isArray(JJ) !== Array.isArray(ZJ)) return !1;
      const eJ = JJ,
        sJ = ZJ;
      for (const nJ of new Set([...Object.keys(eJ), ...Object.keys(sJ)]))
        if (!cJ.includes(nJ) && !xJ(eJ[nJ], sJ[nJ])) return !1;
      return !0
    }
    const FJ = {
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
      iJ = "^-[1-9][0-9]*$",
      hJ = "^#[0-9a-fA-F]{6}$",
      SJ = "#000000"
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);