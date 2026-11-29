export const id = 214;
export const ids = [214];
export const modules = {
  40765: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => fX
    });
    class fX {
      constructor(XX, RX) {
        this.read = XX, this.apply = RX, this.release = null
      }
      turn(XX, RX) {
        const CX = null === this.release ? this.read() : this.release.transitionMs;
        this.stop(!1), this.apply({
          forcedCameraDirectionTransitionMs: RX,
          forcedCameraDirection: [XX[0], XX[1], XX[2]]
        }), this.release = {
          timer: setTimeout((() => {
            this.stop(!0)
          }), RX + 100),
          transitionMs: CX
        }
      }
      dispose() {
        this.stop(!0)
      }
      stop(XX) {
        null !== this.release && (clearTimeout(this.release.timer), XX && this.apply({
          forcedCameraDirection: null,
          forcedCameraDirectionTransitionMs: this.release.transitionMs
        }), this.release = null)
      }
    }
  },
  40259: (XX, RX, CX) => {
    CX.d(RX, {
      d: () => nX,
      h: () => aX
    });
    const fX = new Map;

    function aX(XX, RX) {
      fX.set(XX, RX)
    }

    function nX(XX) {
      return XX ? fX.get(XX) : void 0
    }
  },
  37805: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => cX,
      g: () => oX,
      i: () => LX,
      j: () => iX,
      k: () => TX
    });
    var fX = CX(691),
      aX = CX(1939),
      nX = CX(5538);
    class AX {
      constructor(XX, RX) {
        this.width = XX, this.dh = RX, this.data = void 0, this.next = 0, this.size = 0, this.data = new Float64Array(XX * RX)
      }
      push(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const CX = this.data,
          fX = this.next * this.width;
        for (let aX = 0; aX < this.width; aX++) CX[fX + aX] = XX[RX + aX];
        this.next = (this.next + 1) % this.dh, this.size = Math.min(this.size + 1, this.dh)
      }
      rows() {
        let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1 / 0;
        const CX = [],
          fX = (this.next - this.size + this.dh) % this.dh;
        for (let aX = 0; aX < this.size; aX++) {
          const nX = (fX + aX) % this.dh * this.width;
          this.data[nX + XX] >= RX && CX.push(Array.from(this.data.subarray(nX, nX + this.width)))
        }
        return CX
      }
      lines() {
        return this.rows().map((XX => XX.join(",")))
      }
    }
    const oX = 10,
      iX = {
        idle: 0,
        Td: 1,
        YF: 2,
        Xx: 3,
        Fe: 4
      },
      LX = {
        none: 0,
        skipped: 1,
        paced: 2,
        drawn: 3
      },
      cX = {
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
      dX = 12e3,
      hX = ["nowMs", "dtMs", "rawX", "rawY", "turnedX", "turnedY", "outcome", "velocityX", "velocityY", "limit"],
      PX = ["timeStamp", "nowMs", "movementX", "movementY", "locked"],
      GX = ["nowMs", "dtMs", "heading", "pitch", "kind"],
      NX = ["nowMs", "source", "headingBefore", "pitchBefore", "headingAfter", "pitchAfter"],
      eX = ["nowMs", "change", "count"];

    function bX(XX) {
      return "js" === XX ? cX.jsClient : cX.wasmClient
    }
    class QX {
      constructor() {
        this.steps = new AX(oX, dX), this.events = new AX(PX.length, dX), this.frames = new AX(GX.length, dX), this.cameraSets = new AX(nX.f, 256), this.changes = new AX(eX.length, 256)
      }
    }
    const TX = new class {
      constructor() {
        this.rings = null, this.sample = new Float64Array(PX.length), this.startedClient = null, this.startedAtMs = 0
      }
      get client() {
        return this.startedClient
      }
      start(XX, RX) {
        this.startedClient = XX, this.startedAtMs = performance.now(), null !== this.rings ? this.change(bX(XX)) : RX && this.allocate()
      }
      lockGained() {
        this.allocate(), this.change(cX.lockGained)
      }
      allocate() {
        null === this.rings && (this.rings = new QX, null !== this.startedClient && this.changeAt(this.startedAtMs, bX(this.startedClient), 1))
      }
      step(XX, RX) {
        var CX;
        XX[RX + 6] !== iX.Fe && (null === (CX = this.rings) || void 0 === CX || CX.steps.push(XX, RX))
      }
      cameraSet(XX, RX) {
        var CX;
        null === (CX = this.rings) || void 0 === CX || CX.cameraSets.push(XX, RX)
      }
      mouseMove(XX, RX) {
        const CX = this.rings;
        if (null === CX) return;
        const fX = this.sample;
        fX[0] = XX.timeStamp, fX[1] = performance.now(), fX[2] = XX.movementX, fX[3] = XX.movementY, fX[4] = RX ? 1 : 0, CX.events.push(fX)
      }
      frame(XX, RX, CX, fX) {
        const aX = this.rings;
        if (null === aX || fX === LX.none) return;
        const nX = this.sample;
        nX[0] = performance.now(), nX[1] = XX, nX[2] = RX, nX[3] = CX, nX[4] = fX, aX.frames.push(nX)
      }
      change(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.changeAt(performance.now(), XX, RX)
      }
      changeAt(XX, RX, CX) {
        const fX = this.rings;
        if (null === fX) return;
        const aX = this.sample;
        aX[0] = XX, aX[1] = RX, aX[2] = CX, fX.changes.push(aX)
      }
      dumpText() {
        var XX, RX;
        const CX = this.rings;
        return [`look records (${this.startedClient}): ${hX.join(",")}`, ...null !== (XX = null === CX || void 0 === CX ? void 0 : CX.steps.lines()) && void 0 !== XX ? XX : [], `mousemove events: ${PX.join(",")}`, ...null !== (RX = null === CX || void 0 === CX ? void 0 : CX.events.lines()) && void 0 !== RX ? RX : []].join("\n")
      }
      toJson(XX, RX) {
        var CX;
        const aX = XX - 6e4,
          nX = this.rings,
          AX = function(XX, RX) {
            var CX;
            let fX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            const nX = null !== (CX = null === XX || void 0 === XX ? void 0 : XX.rows(fX, aX)) && void 0 !== CX ? CX : [];
            return {
              columns: RX,
              fromMs: 0 === nX.length ? null : nX[0][fX],
              rows: nX
            }
          };
        return {
          version: fX.c,
          client: null !== (CX = this.startedClient) && void 0 !== CX ? CX : "not started",
          savedAt: (new Date).toISOString(),
          savedAtMs: XX,
          keptMs: 6e4,
          page: window.location.href,
          userAgent: navigator.userAgent,
          devicePixelRatio: window.devicePixelRatio,
          screen: {
            width: window.screen.width,
            height: window.screen.height
          },
          Lb: null !== document.pointerLockElement,
          visibility: document.visibilityState,
          ...RX,
          outcomes: iX,
          frameKinds: LX,
          changes: cX,
          lookSteps: AX(null === nX || void 0 === nX ? void 0 : nX.steps, hX),
          mouseMoves: AX(null === nX || void 0 === nX ? void 0 : nX.events, PX, 1),
          frames: AX(null === nX || void 0 === nX ? void 0 : nX.frames, GX),
          cameraSets: AX(null === nX || void 0 === nX ? void 0 : nX.cameraSets, NX),
          pageChanges: AX(null === nX || void 0 === nX ? void 0 : nX.changes, eX)
        }
      }
      save(XX) {
        const RX = JSON.stringify(this.toJson(performance.now(), XX));
        (0, aX.c)(new Blob([RX], {
          type: "application/json"
        }), `bloxd-mouse-look-${(new Date).toISOString().replace(/[:.]/g,"-")}.json`)
      }
    }
  },
  41370: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => aX
    });
    var fX = CX(39748);

    function aX(XX, RX, CX) {
      var aX, nX, AX, oX, iX, LX, cX;
      const dX = (0, fX.b)(XX, RX, CX[0], CX[1], CX[2]),
        hX = dX ? null !== (aX = dX.textCell) && void 0 !== aX ? aX : dX.rect.anchor : CX,
        PX = RX(hX[0], hX[1], hX[2]);
      return {
        pos: [CX[0], CX[1], CX[2]],
        noticeboardSpan: dX && {
          width: dX.rect.width,
          height: dX.rect.height
        },
        text: null !== (nX = null === PX || void 0 === PX || null === (AX = PX.persisted) || void 0 === AX || null === (oX = AX.shared) || void 0 === oX ? void 0 : oX.text) && void 0 !== nX ? nX : "",
        textSize: null !== (iX = null === PX || void 0 === PX || null === (LX = PX.persisted) || void 0 === LX || null === (cX = LX.shared) || void 0 === cX ? void 0 : cX.textSize) && void 0 !== iX ? iX : null
      }
    }
  },
  40039: (XX, RX, CX) => {
    function fX(XX) {
      switch (XX.kind) {
        case void 0:
        case "flatEmissive":
          return !1;
        case "chevronPath":
        case "furnaceFire":
          return !0
      }
    }
    CX.d(RX, {
      e: () => aX,
      i: () => nX,
      m: () => fX
    });
    const aX = 4,
      nX = 3
  },
  40801: (XX, RX, CX) => {
    CX.d(RX, {
      d: () => aX,
      g: () => nX
    });
    var fX = CX(395);
    const aX = new Set(["bedwars", "bridgeBattle", "buildAFactory2", "classic", "clutch", "containmentBreach", "cooking", "defusal", "frontline", "goalRush", "greenville", "hideseek", "luckyBedwars", "murderMystery", "ninetyNineNights", "oneBlock", "plots", "pvpCiv", "secretSanta", "shooting", "skyIslands", "skyblock", "tsunami"]);
    class nX {
      constructor(XX) {
        this.importGame = XX, this.loads = new Map, this.loaded = new Map
      }
      load(XX) {
        const RX = (0, fX.jc)(XX);
        if (!aX.has(RX)) return Promise.resolve(void 0);
        let CX = this.loads.get(RX);
        return CX || (CX = this.importGame(RX).then((XX => {
          const CX = XX.default;
          if ("function" !== typeof CX) throw new Error(`${RX}'s client code has no default-exported factory`);
          return this.loaded.set(RX, CX), CX
        })).catch((XX => {
          throw this.loads.delete(RX), XX
        })), this.loads.set(RX, CX)), CX
      }
      loadedFactory(XX) {
        const RX = (0, fX.jc)(XX);
        if (!aX.has(RX)) return;
        const CX = this.loaded.get(RX);
        if (!CX) throw new Error(`${RX}'s client code started before it loaded`);
        return CX
      }
    }
  },
  40798: (XX, RX, CX) => {
    function fX(XX, RX) {
      return Object.values({
        ...XX,
        ...RX
      }).filter((XX => null !== XX))
    }
    CX.d(RX, {
      d: () => fX
    })
  },
  41379: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => AX
    });
    var fX = CX(5786),
      aX = CX(35503),
      nX = CX(4511);

    function AX(XX) {
      if (XX === fX.d) return 0;
      const RX = (0, nX.e)(XX);
      if (void 0 !== RX && RX <= aX.MAX_BLOCK_ID) return RX;
      const CX = (0, nX.e)(XX.split("|")[0]);
      if (void 0 !== CX && CX <= aX.MAX_BLOCK_ID && (0, aX.rootMetaDescOf)(CX) === XX) return CX;
      throw new Error(`Invalid block name. You sent ${XX}. The only valid block names are 'Air' and those contained within the blockMetadata.ts file`)
    }
  },
  40858: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => aX
    });
    var fX = CX(23);
    class aX {
      constructor(XX) {
        this.screen = XX, this.hidesHud = !1
      }
      show(XX, RX) {
        this.screen.setFade(XX.colour, XX.alpha), this.screen.setLetterbox(!0 === RX.letterbox, XX.alpha < 1), this.setHudHidden(!0 === RX.hideHud)
      }
      clear() {
        this.screen.clear(), this.setHudHidden(!1)
      }
      setHudHidden(XX) {
        this.hidesHud !== XX && (this.hidesHud = XX, fX.d.set({
          isUiHiddenByCamera: XX
        }))
      }
    }
  },
  40850: (XX, RX, CX) => {
    CX.d(RX, {
      d: () => nX,
      g: () => aX
    });
    var fX = CX(38185);

    function aX(XX) {
      var RX;
      const CX = "default" === XX.mode ? "movement" : null !== (RX = XX.playerFacing) && void 0 !== RX ? RX : "movement";
      return "cursor" === CX ? {
        facing: CX,
        mouseTurns: null
      } : {
        facing: CX,
        mouseTurns: "default" !== XX.mode && void 0 !== XX.playerLook ? "look" : "view"
      }
    }

    function nX(XX, RX, CX, aX, nX, AX) {
      return AX.pU = 0, AX.kU = 0, AX.pointedAt = void 0, void 0 !== aX ? nX ? (AX.pointedAt = aX, XX) : (0, fX.t)(aX.heading) : nX ? (AX.pU = RX, AX.kU = CX, XX) : (0, fX.t)(XX + RX)
    }
  },
  40827: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => DX
    });
    var fX = CX(40835),
      aX = CX(38185),
      nX = CX(38456);

    function AX(XX, RX, CX, fX) {
      if (!(fX > 0)) return RX;
      const aX = RX > XX ? Math.min(RX, XX + CX / fX) : Math.max(RX, XX - CX / fX);
      return Math.abs(RX - aX) < 1e-9 ? RX : aX
    }
    class oX {
      constructor() {
        this.phase = null, this.outMs = 0, this.holdMs = 0, this.inMs = 0, this.vU = 0, this.sinceTurnMs = 1 / 0, this.clearMs = 1 / 0, this.waiting = null, this.screen = {
          colour: fX.e,
          alpha: 0
        }
      }
      getScreen() {
        return this.screen
      }
      fadeOut(XX) {
        !this.isGoingOut() && this.sinceTurnMs < fX.j.minFadeTurnMs ? this.waiting = {
          turn: "out",
          transition: XX
        } : (this.waiting = null, this.startOut(XX))
      }
      fadeIn(XX) {
        this.isGoingOut() ? this.sinceTurnMs < fX.j.minFadeTurnMs ? this.waiting = {
          turn: "in",
          minMs: XX
        } : (this.waiting = null, this.startIn(XX)) : this.waiting = null
      }
      advance(XX) {
        const RX = this.waiting;
        if (null === RX) return this.step(XX);
        const CX = fX.j.minFadeTurnMs - this.sinceTurnMs;
        if (CX > XX) return this.step(XX);
        const aX = this.step(CX);
        return this.waiting = null, "out" === RX.turn ? this.startOut(RX.transition) : this.startIn(RX.minMs), this.step(XX - CX) || aX
      }
      isGoingOut() {
        return "out" === this.phase || "hold" === this.phase
      }
      startOut(XX) {
        ("in" === this.phase || null === this.phase && this.clearMs < fX.j.minFadeTurnMs) && (this.sinceTurnMs = 0), this.phase = "out", 0 === this.screen.alpha && (this.screen.colour = XX.colour), this.outMs = XX.outMs, this.holdMs = XX.holdMs, this.inMs = XX.inMs
      }
      startIn(XX) {
        this.isGoingOut() && (this.sinceTurnMs = 0), this.phase = "in", this.inMs = Math.max(XX, this.inMs)
      }
      step(XX) {
        const RX = this.screen;
        this.sinceTurnMs += XX, null === this.phase && (this.clearMs += XX);
        let CX = !1,
          aX = XX;
        if ("out" === this.phase) {
          const fX = (1 - RX.alpha) * this.outMs;
          if (RX.alpha = AX(RX.alpha, 1, XX, this.outMs), RX.alpha < 1) return !1;
          this.phase = "hold", this.vU = 0, aX = Math.max(0, XX - fX), CX = !0
        }
        let nX = XX;
        if ("hold" === this.phase) {
          this.vU += aX;
          const XX = Math.min(this.vU - this.holdMs, this.sinceTurnMs - fX.j.minFadeTurnMs);
          if (XX < 0 || CX) return CX;
          this.phase = "in", this.sinceTurnMs = XX, nX = XX
        }
        return "in" === this.phase && (RX.alpha = AX(RX.alpha, 0, nX, this.inMs), RX.alpha <= 0 && (this.phase = null, this.clearMs = 0)), CX
      }
    }
    var iX = CX(40813),
      LX = CX(40841),
      cX = CX(2110),
      dX = CX(38111);

    function hX(XX, RX) {
      for (let CX = 0; CX < RX.length; CX++) RX[CX] = XX[CX]
    }

    function PX(XX, RX) {
      var CX;
      return null !== (CX = XX.fov) && void 0 !== CX ? CX : RX.getDefaultFov()
    }

    function GX(XX, RX, CX, fX, aX) {
      const nX = 2 / fX,
        AX = Math.exp(-nX * aX);
      for (let oX = 0; oX < XX.length; oX++) {
        const fX = XX[oX] - CX[oX],
          iX = (RX[oX] + nX * fX) * aX;
        XX[oX] = CX[oX] + (fX + iX) * AX, RX[oX] = (RX[oX] - nX * iX) * AX
      }
    }
    class NX {
      constructor(XX, RX, CX, fX) {
        var nX, AX, oX, iX, LX;
        this.settings = XX, this.Od = RX, this.targets = CX, this.base = void 0, this.closestDistance = void 0, this.furthestDistance = void 0, this.goal = void 0, this.framedTargets = !1, this.smoothed = [0, 0, 0, 0, 0, 0], this.Ue = [0, 0, 0, 0, 0, 0], this.started = !1, this.angles = {
          heading: 0,
          pitch: 0
        }, this.points = [], this.forward = [0, 0, 0], this.base = {
          heading: (0, aX.t)((0, cX.l)(null !== (nX = XX.viewHeading) && void 0 !== nX ? nX : 0)),
          pitch: (0, aX.h)((0, cX.l)(null !== (AX = XX.viewElevation) && void 0 !== AX ? AX : 45))
        }, this.closestDistance = null !== (oX = XX.closestDistance) && void 0 !== oX ? oX : Math.min(6, null !== (iX = XX.furthestDistance) && void 0 !== iX ? iX : 1 / 0), this.furthestDistance = null !== (LX = XX.furthestDistance) && void 0 !== LX ? LX : Math.max(64, this.closestDistance);
        const dX = (0, aX.g)(this.base.heading, this.base.pitch, this.forward),
          hX = fX.position,
          PX = this.closestDistance;
        this.goal = [hX[0] + dX[0] * PX, hX[1] + dX[1] * PX, hX[2] + dX[2] * PX, PX, this.base.heading, this.base.pitch]
      }
      update(XX, RX, CX) {
        var fX, nX;
        this.placeGoal(null !== (fX = this.settings.fov) && void 0 !== fX ? fX : this.Od.getBaseFov()), this.goal[4] = (0, aX.A)(this.smoothed[4], this.base.heading), this.goal[5] = this.base.pitch;
        const AX = null !== (nX = this.settings.smoothMs) && void 0 !== nX ? nX : 400;
        !this.started || AX < 1 ? (hX(this.goal, this.smoothed), this.Ue.fill(0), this.started = !0) : GX(this.smoothed, this.Ue, this.goal, AX, XX), this.angles.heading = this.smoothed[4], this.angles.pitch = (0, aX.h)(this.smoothed[5]), RX.apply(this.angles, CX);
        const oX = (0, aX.g)(CX.heading, CX.pitch, this.forward);
        for (let aX = 0; aX < 3; aX++) CX.position[aX] = this.smoothed[aX] - oX[aX] * this.smoothed[3];
        CX.fov = PX(this.settings, this.Od)
      }
      continueFrom(XX) {
        XX instanceof NX && (hX(XX.goal, this.goal), hX(XX.smoothed, this.smoothed), hX(XX.Ue, this.Ue), this.framedTargets = XX.framedTargets, this.started = XX.started)
      }
      reset() {
        this.Ue.fill(0), this.started = !1
      }
      placeGoal(XX) {
        var RX;
        let CX = 0;
        for (const cX of this.settings.targets) {
          const XX = this.targets.currentAimPoint(cX);
          XX && (0, iX.i)(XX, this.pointAt(CX++))
        }
        if (CX > 0) this.framedTargets = !0;
        else if (!this.framedTargets) {
          const XX = this.targets.aimPoint(this.Od.localPlayerId);
          XX && (0, iX.i)(XX, this.pointAt(CX++))
        }
        const fX = this.goal;
        if (0 === CX) return void(fX[3] = this.withinDistances(fX[3]));
        for (let iX = 0; iX < 3; iX++) {
          let XX = 1 / 0,
            RX = -1 / 0;
          for (let fX = 0; fX < CX; fX++) XX = Math.min(XX, this.points[fX][iX]), RX = Math.max(RX, this.points[fX][iX]);
          fX[iX] = (XX + RX) / 2
        }
        let aX = 0;
        for (let iX = 0; iX < CX; iX++) {
          const XX = this.points[iX];
          aX = Math.max(aX, Math.hypot(XX[0] - fX[0], XX[1] - fX[1], XX[2] - fX[2]))
        }
        const nX = Math.tan((0, cX.l)(XX) / 2),
          AX = Math.atan(nX * (!0 === this.settings.letterbox ? dX.f : 1)),
          oX = Math.atan(nX * this.Od.getAspectRatio()),
          LX = (aX + (null !== (RX = this.settings.padding) && void 0 !== RX ? RX : 2)) / Math.sin(Math.min(AX, oX));
        fX[3] = this.withinDistances(LX)
      }
      withinDistances(XX) {
        return Math.min(this.furthestDistance, Math.max(this.closestDistance, XX))
      }
      pointAt(XX) {
        return XX === this.points.length && this.points.push([0, 0, 0]), this.points[XX]
      }
    }
    class eX {
      constructor(XX) {
        this.limits = XX, this.yawOffset = 0, this.pitchOffset = 0, this.ue = 0, this.pointedAt = null
      }
      continueFrom(XX) {
        this.limits && (this.yawOffset = XX.yawOffset, this.pitchOffset = XX.pitchOffset, this.ue = XX.ue)
      }
      update(XX, RX) {
        const CX = this.limits;
        if (!CX) return;
        const fX = Number.isFinite(RX.pU) ? RX.pU : 0,
          aX = Number.isFinite(RX.kU) ? RX.kU : 0;
        if (RX.pointedAt) this.ue = 0, this.pointedAt = {
          heading: RX.pointedAt.heading,
          pitch: RX.pointedAt.pitch
        };
        else if (0 !== fX || 0 !== aX) this.ue = 0, this.yawOffset += fX, this.pitchOffset += aX;
        else {
          const RX = Math.max(0, this.ue + XX - 200) - Math.max(0, this.ue - 200);
          if (this.ue += XX, void 0 !== CX.returnMs && RX > 0) {
            const XX = CX.returnMs > 0 ? Math.exp(-3 * RX / CX.returnMs) : 0;
            this.yawOffset *= XX, this.pitchOffset *= XX
          }
        }
        this.clampOffsets(CX)
      }
      clampOffsets(XX) {
        if (XX.maxYaw >= 180) this.yawOffset = (0, aX.x)(0, this.yawOffset);
        else {
          const RX = (0, cX.l)(XX.maxYaw);
          this.yawOffset = Math.max(-RX, Math.min(RX, this.yawOffset))
        }
        const RX = (0, cX.l)(XX.maxPitch);
        this.pitchOffset = Math.max(-RX, Math.min(RX, this.pitchOffset))
      }
      apply(XX, RX) {
        this.pointedAt && this.limits && (this.yawOffset = (0, aX.x)(XX.heading, this.pointedAt.heading), this.pitchOffset = this.pointedAt.pitch - XX.pitch, this.pointedAt = null, this.clampOffsets(this.limits));
        const CX = (0, aX.h)(XX.pitch + this.pitchOffset);
        this.pitchOffset = CX - XX.pitch, RX.heading = (0, aX.t)(XX.heading + this.yawOffset), RX.pitch = CX
      }
      unapply(XX, RX) {
        RX.heading = (0, aX.t)(XX.heading - this.yawOffset), RX.pitch = (0, aX.h)(XX.pitch - this.pitchOffset)
      }
    }
    const bX = 1e-6;

    function QX(XX) {
      return Math.sqrt(XX[0] * XX[0] + XX[1] * XX[1] + XX[2] * XX[2])
    }

    function TX(XX, RX, CX, fX, aX) {
      const nX = aX * aX,
        AX = nX * aX;
      return (2 * AX - 3 * nX + 1) * XX + (AX - 2 * nX + aX) * RX + (-2 * AX + 3 * nX) * CX + (AX - nX) * fX
    }

    function uX(XX, RX, CX, fX, aX) {
      const nX = aX * aX;
      return (6 * nX - 6 * aX) * XX + (3 * nX - 4 * aX + 1) * RX + (-6 * nX + 6 * aX) * CX + (3 * nX - 2 * aX) * fX
    }

    function jX(XX, RX) {
      const CX = RX[0] - XX[0],
        fX = RX[1] - XX[1],
        aX = RX[2] - XX[2];
      return Math.sqrt(CX * CX + fX * fX + aX * aX)
    }

    function SX(XX, RX, CX, fX, aX, nX) {
      for (let AX = 0; AX < 3; AX++) nX[AX] = aX ? XX[AX] * fX : CX[AX] - RX[AX];
      return aX && function(XX, RX) {
        const CX = QX(XX);
        if (CX > RX) {
          const fX = RX / CX;
          XX[0] *= fX, XX[1] *= fX, XX[2] *= fX
        }
      }(nX, 3 * jX(RX, CX)), nX
    }

    function zX(XX, RX, CX, fX) {
      for (let aX = 0; aX < 3; aX++) fX[aX] = 6 * (RX[aX] - XX[aX]) - 2 * CX[aX];
      if (QX(fX) < bX)
        for (let aX = 0; aX < 3; aX++) fX[aX] = RX[aX] - XX[aX];
      return fX
    }

    function WX(XX, RX) {
      return [2 * RX[0] - XX[0], 2 * RX[1] - XX[1], 2 * RX[2] - XX[2]]
    }

    function ZX(XX, RX, CX, fX, aX, nX, AX) {
      if (!nX && !AX) return 0;
      const oX = nX ? XX : 2 * RX - CX,
        iX = AX ? CX : 2 * RX - XX,
        LX = nX ? fX : aX,
        cX = AX ? aX : fX,
        dX = (RX - oX) / LX,
        hX = (iX - RX) / cX;
      if (dX * hX <= 0) return 0;
      const PX = (iX - oX) / (LX + cX),
        GX = 3 * Math.min(Math.abs(dX), Math.abs(hX));
      return Math.max(-GX, Math.min(GX, PX))
    }

    function JX(XX, RX, CX, fX, aX, nX, AX) {
      const {
        u: oX,
        segmentMs: iX
      } = XX;
      if (!XX.curved) return CX + (fX - CX) * oX;
      return TX(CX, ZX(RX, CX, fX, XX.beforeMs, iX, nX, !0) * iX, fX, ZX(CX, fX, aX, iX, XX.afterMs, !0, AX) * iX, oX)
    }

    function pX(XX) {
      return Math.abs(XX.pitch) >= aX.e
    }
    class BX {
      constructor(XX, RX, CX, fX, aX) {
        this.nodes = XX, this.prevNodes = CX, this.nextNodes = fX, this.tangents = void 0, this.derivative = [0, 0, 0], this.beforeAngles = {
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
        }, this.tangents = XX.map(((XX, CX) => this.nodeTangent(RX, aX, CX)))
      }
      sample(XX, RX, CX) {
        const {
          index: fX,
          toIndex: nX,
          segmentMs: AX,
          curved: oX
        } = XX, iX = this.fromAngles, LX = this.toAngles, cX = this.nodeAngles(fX, CX.position, RX, iX), dX = this.nodeAngles(nX, CX.position, RX, LX);
        if (AX > 0 && "aim" !== cX && "aim" !== dX && this.liveTangent(XX, iX)) return CX.heading = (0, aX.t)(iX.heading), void(CX.pitch = iX.pitch);
        if ("none" === cX && "none" === dX) return;
        !oX && AX > 0 && ("tangent" === cX && this.liveTangent(XX, iX), "tangent" === dX && this.liveTangent(XX, LX)), "none" === cX ? (0, aX.k)(LX, iX) : "none" === dX && (0, aX.k)(iX, LX);
        const hX = oX && XX.beforeIndex >= 0 && "none" !== this.nodeAngles(XX.beforeIndex, CX.position, RX, this.beforeAngles),
          PX = oX && XX.afterIndex >= 0 && "none" !== this.nodeAngles(XX.afterIndex, CX.position, RX, this.afterAngles),
          GX = (0, aX.A)(iX.heading, LX.heading),
          NX = JX(XX, hX ? (0, aX.A)(iX.heading, this.beforeAngles.heading) : 0, iX.heading, GX, PX ? (0, aX.A)(GX, this.afterAngles.heading) : 0, hX, PX);
        CX.heading = (0, aX.t)(NX), CX.pitch = (0, aX.h)(JX(XX, this.beforeAngles.pitch, iX.pitch, LX.pitch, this.afterAngles.pitch, hX, PX))
      }
      nodeAngles(XX, RX, CX, fX) {
        const aX = this.rawNodeAngles(XX, RX, CX, fX);
        return "none" !== aX && pX(fX) && !this.borrowHeading(this.prevNodes[XX], RX, CX, fX) && this.borrowHeading(this.nextNodes[XX], RX, CX, fX), aX
      }
      borrowHeading(XX, RX, CX, fX) {
        const aX = this.borrowedAngles;
        return !(XX < 0 || "none" === this.rawNodeAngles(XX, RX, CX, aX) || pX(aX)) && (fX.heading = aX.heading, !0)
      }
      rawNodeAngles(XX, RX, CX, fX) {
        const nX = this.nodes[XX].keyframe;
        if (nX.lookDirection) return (0, aX.l)(nX.lookDirection, fX), "aim";
        if (void 0 !== nX.lookAt) {
          const XX = CX(nX.lookAt);
          if (XX) return (0, aX.r)(RX, XX, fX), "aim"
        }
        const AX = this.tangents[XX];
        return AX ? ((0, aX.k)(AX, fX), "tangent") : "none"
      }
      liveTangent(XX, RX) {
        const CX = this.nodes[XX.index].position,
          fX = this.nodes[XX.toIndex].position,
          nX = this.derivative;
        for (let aX = 0; aX < 3; aX++) nX[aX] = uX(CX[aX], XX.fromTangent[aX], fX[aX], XX.toTangent[aX], XX.u);
        return QX(nX) > 1e-9 ? ((0, aX.l)(nX, RX), !0) : !(jX(CX, fX) < bX) && ((0, aX.l)(zX(CX, fX, XX.u < .5 ? XX.toTangent : XX.fromTangent, nX), RX), !0)
      }
      nodeTangent(XX, RX, CX) {
        var fX;
        const nX = XX[CX];
        if (QX(nX) > 1e-9) return (0, aX.l)(nX, {
          heading: 0,
          pitch: 0
        });
        const AX = null !== (fX = this.restDirectionTo(CX, CX + 1, XX, RX)) && void 0 !== fX ? fX : this.restDirectionTo(CX, CX - 1, XX, RX);
        return AX ? (0, aX.l)(AX, {
          heading: 0,
          pitch: 0
        }) : null
      }
      restDirectionTo(XX, RX, CX, fX) {
        const aX = this.nodes[XX],
          nX = this.nodes[RX];
        if (!nX || jX(aX.position, nX.position) < bX) return null;
        const [AX, oX] = RX > XX ? [aX, nX] : [nX, aX], iX = SX(CX[RX], AX.position, oX.position, oX.timeMs - AX.timeMs, fX, [0, 0, 0]);
        return zX(AX.position, oX.position, iX, [0, 0, 0])
      }
    }

    function VX(XX, RX) {
      const CX = XX.lookDirection || RX.lookDirection ? function(XX, RX) {
        if (!XX || !RX) return XX === RX;
        const CX = QX(XX),
          fX = QX(RX);
        return Math.hypot(XX[0] / CX - RX[0] / fX, XX[1] / CX - RX[1] / fX, XX[2] / CX - RX[2] / fX) < bX
      }(XX.lookDirection, RX.lookDirection) : (fX = XX.lookAt, aX = RX.lookAt, "object" !== typeof fX || "object" !== typeof aX ? fX === aX : jX(fX, aX) < bX);
      var fX, aX;
      return jX(XX.position, RX.position) < bX && XX.fov === RX.fov && CX
    }
    class MX {
      constructor(XX, RX, CX) {
        if (this.smooth = RX, this.nodes = void 0, this.velocities = void 0, this.prevNodes = void 0, this.nextNodes = void 0, this.prevGaps = void 0, this.nextGaps = void 0, this.loopMs = void 0, this.aim = void 0, this.segment = {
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
          }, 0 === XX.length) throw new Error("A camera path needs at least one keyframe");
        for (let nX = 1; nX < XX.length; nX++)
          if (!(XX[nX].timeMs > XX[nX - 1].timeMs)) throw new Error("Camera path keyframe times must strictly increase");
        this.nodes = XX.map((XX => {
          var RX;
          return {
            timeMs: XX.timeMs,
            position: [...XX.position],
            keyframe: XX,
            easing: (0, nX.s)(null !== (RX = XX.easing) && void 0 !== RX ? RX : "linear")
          }
        }));
        const fX = this.nodes[0],
          aX = this.nodes[this.nodes.length - 1],
          AX = CX && this.nodes.length > 1;
        AX && !VX(fX.keyframe, aX.keyframe) && this.nodes.push({
          ...fX,
          timeMs: aX.timeMs + (aX.timeMs - fX.timeMs) / (this.nodes.length - 1)
        }), this.loopMs = AX ? this.nodes[this.nodes.length - 1].timeMs - fX.timeMs : 0, this.prevNodes = this.nodes.map(((XX, RX) => this.neighbour(RX, -1))), this.nextNodes = this.nodes.map(((XX, RX) => this.neighbour(RX, 1))), this.prevGaps = this.prevNodes.map(((XX, RX) => XX >= 0 ? this.gapMs(RX, -1) : 0)), this.nextGaps = this.nextNodes.map(((XX, RX) => XX >= 0 ? this.gapMs(RX, 1) : 0)), this.velocities = this.nodes.map(((XX, RX) => {
          const CX = this.prevNodes[RX],
            fX = this.nextNodes[RX];
          return function(XX, RX, CX, fX, aX, nX) {
            if (nX[0] = 0, nX[1] = 0, nX[2] = 0, !XX && !CX) return nX;
            const AX = null !== XX && void 0 !== XX ? XX : WX(null !== CX && void 0 !== CX ? CX : RX, RX),
              oX = null !== CX && void 0 !== CX ? CX : WX(null !== XX && void 0 !== XX ? XX : RX, RX),
              iX = XX ? fX : aX,
              LX = CX ? aX : fX,
              cX = jX(AX, RX),
              dX = jX(RX, oX);
            if (cX < bX || dX < bX) return nX;
            const hX = Math.sqrt(cX),
              PX = Math.sqrt(dX),
              GX = (hX + PX) / (iX + LX);
            for (let NX = 0; NX < 3; NX++) {
              const XX = (RX[NX] - AX[NX]) / hX - (oX[NX] - AX[NX]) / (hX + PX) + (oX[NX] - RX[NX]) / PX;
              nX[NX] = XX * GX
            }
            return nX
          }(CX >= 0 ? this.nodes[CX].position : null, XX.position, fX >= 0 ? this.nodes[fX].position : null, this.prevGaps[RX], this.nextGaps[RX], [0, 0, 0])
        })), this.aim = new BX(this.nodes, this.velocities, this.prevNodes, this.nextNodes, RX)
      }
      sample(XX, RX, CX, fX) {
        const aX = this.findSegment(this.pathTime(XX));
        this.samplePosition(aX, fX.position), this.aim.sample(aX, RX, fX);
        const {
          beforeIndex: nX,
          afterIndex: AX
        } = aX;
        fX.fov = JX(aX, nX >= 0 ? this.fovAt(nX, CX) : 0, this.fovAt(aX.index, CX), this.fovAt(aX.toIndex, CX), AX >= 0 ? this.fovAt(AX, CX) : 0, nX >= 0, AX >= 0)
      }
      pathTime(XX) {
        const RX = this.nodes[0].timeMs;
        if (this.loopMs <= 0 || XX <= RX) return XX;
        const CX = XX - RX;
        return RX + CX - this.loopMs * Math.floor(CX / this.loopMs)
      }
      findSegment(XX) {
        const RX = this.nodes,
          CX = this.segment;
        let fX = CX.index;
        for (XX < RX[fX].timeMs && (fX = 0); fX < RX.length - 2 && RX[fX + 1].timeMs <= XX;) fX++;
        const aX = Math.min(fX + 1, RX.length - 1),
          AX = RX[aX].timeMs - RX[fX].timeMs;
        return CX.index = fX, CX.toIndex = aX, CX.segmentMs = AX, CX.u = AX > 0 ? (0, nX.r)((XX - RX[fX].timeMs) / AX, RX[fX].easing) : 1, CX.curved = this.smooth && AX > 0, CX.beforeIndex = this.prevNodes[fX], CX.afterIndex = this.nextNodes[aX], CX.beforeMs = this.prevGaps[fX], CX.afterMs = this.nextGaps[aX], CX
      }
      samplePosition(XX, RX) {
        const {
          fromTangent: CX,
          toTangent: fX,
          curved: aX
        } = XX, nX = this.nodes[XX.index].position, AX = this.nodes[XX.toIndex].position;
        SX(this.velocities[XX.index], nX, AX, XX.segmentMs, aX, CX), SX(this.velocities[XX.toIndex], nX, AX, XX.segmentMs, aX, fX);
        const oX = XX.u;
        for (let iX = 0; iX < 3; iX++) RX[iX] = aX ? TX(nX[iX], CX[iX], AX[iX], fX[iX], oX) : nX[iX] + (AX[iX] - nX[iX]) * oX
      }
      fovAt(XX, RX) {
        var CX;
        return null !== (CX = this.nodes[XX].keyframe.fov) && void 0 !== CX ? CX : RX
      }
      neighbour(XX, RX) {
        const CX = this.nodes.length - 1,
          fX = XX + RX;
        return fX >= 0 && fX <= CX ? fX : this.loopMs <= 0 || CX < 2 ? -1 : fX < 0 ? CX - 1 : 1
      }
      gapMs(XX, RX) {
        const CX = this.nodes.length - 1;
        if (1 === RX) {
          const RX = XX === CX ? 0 : XX;
          return this.nodes[RX + 1].timeMs - this.nodes[RX].timeMs
        }
        const fX = 0 === XX ? CX : XX;
        return this.nodes[fX].timeMs - this.nodes[fX - 1].timeMs
      }
    }

    function UX(XX, RX, CX) {
      return null !== CX && Number.isFinite(CX) ? (XX.set(RX, CX), CX) : XX.get(RX)
    }
    class FX {
      constructor(XX) {
        this.Od = XX, this.lastFeet = new Map, this.lastAimPoints = new Map, this.lastHeadings = new Map, this.lastPitches = new Map, this.lastLookHeadings = new Map, this.readFeet = void 0, this.readAimPoint = void 0, this.readFeet = RX => XX.getEntityPosition(RX), this.readAimPoint = RX => XX.getEntityAimPoint(RX)
      }
      aimPoint(XX) {
        return "string" !== typeof XX ? (0, iX.n)(XX, 3) ? XX : null : this.resolve(XX, this.readAimPoint, this.lastAimPoints)
      }
      currentAimPoint(XX) {
        const RX = "string" === typeof XX ? this.Od.getEntityAimPoint(XX) : XX;
        return RX && (0, iX.n)(RX, 3) ? RX : null
      }
      feetPosition(XX) {
        return this.resolve(XX, this.readFeet, this.lastFeet)
      }
      heading(XX) {
        const RX = UX(this.lastHeadings, XX, this.Od.getEntityHeading(XX));
        return void 0 !== RX ? RX : XX === this.Od.localPlayerId ? 0 : this.heading(this.Od.localPlayerId)
      }
      pitch(XX) {
        var RX;
        return null !== (RX = UX(this.lastPitches, XX, this.Od.getEntityPitch(XX))) && void 0 !== RX ? RX : 0
      }
      lookHeading(XX) {
        var RX;
        return null !== (RX = UX(this.lastLookHeadings, XX, this.Od.getEntityLookHeading(XX))) && void 0 !== RX ? RX : this.heading(XX)
      }
      resolve(XX, RX, CX) {
        const fX = RX(XX);
        let aX = CX.get(XX);
        return fX && (0, iX.n)(fX, 3) ? (aX || (aX = [0, 0, 0], CX.set(XX, aX)), aX[0] = fX[0], aX[1] = fX[1], aX[2] = fX[2], aX) : aX || (XX === this.Od.localPlayerId ? null : this.resolve(this.Od.localPlayerId, RX, CX))
      }
    }

    function xX(XX) {
      return {
        heading: XX.heading,
        pitch: XX.pitch
      }
    }

    function yX(XX, RX) {
      Number.isFinite(XX.heading) && Number.isFinite(XX.pitch) || (0, aX.k)(RX, XX)
    }

    function kX(XX, RX, CX, fX, nX) {
      if (RX) return void(0, aX.l)(RX, nX);
      const AX = fX.aimPoint(CX);
      AX && (0, aX.r)(XX, AX, nX)
    }
    class mX {
      constructor(XX, RX, CX, fX) {
        this.settings = XX, this.Od = RX, this.targets = CX, this.base = void 0, this.base = xX(fX)
      }
      update(XX, RX, CX) {
        var fX;
        const aX = this.settings;
        (0, iX.i)(aX.position, CX.position), kX(aX.position, aX.lookDirection, null !== (fX = aX.lookAt) && void 0 !== fX ? fX : this.Od.localPlayerId, this.targets, this.base), RX.apply(this.base, CX), CX.fov = PX(aX, this.Od)
      }
      continueFrom(XX) {
        XX instanceof mX && (0, aX.k)(XX.base, this.base)
      }
      reset(XX) {
        yX(this.base, XX)
      }
    }
    class vX {
      constructor(XX, RX, CX, fX) {
        this.settings = XX, this.Od = RX, this.targets = CX, this.base = void 0, this.goal = void 0, this.lastFeet = [0, 0, 0], this.foundFeet = !1, this.smoothed = [0, 0, 0], this.Ue = [0, 0, 0], this.started = !1, this.distance = -1, this.toCamera = [0, 0, 0], this.aimOrigin = [0, 0, 0], this.eyeHeading = NaN, this.eyePitch = NaN, this.base = xX(fX), this.goal = [...fX.position]
      }
      update(XX, RX, CX) {
        var fX, nX;
        const AX = this.settings,
          oX = null !== (fX = AX.target) && void 0 !== fX ? fX : this.Od.localPlayerId,
          LX = this.targets.feetPosition(oX),
          cX = "eye" === AX.anchor;
        let dX = !1;
        var hX;
        LX && (dX = this.foundFeet && jX(this.lastFeet, LX) > 32 + .1 * XX, (0, iX.i)(LX, this.lastFeet), this.foundFeet = !0, this.placeGoal(null !== (hX = cX ? this.targets.aimPoint(oX) : null) && void 0 !== hX ? hX : LX, oX));
        const NX = null !== (nX = AX.smoothMs) && void 0 !== nX ? nX : 0;
        !this.started || NX < 1 || dX ? ((0, iX.i)(this.goal, this.smoothed), this.Ue.fill(0), this.started = !0) : GX(this.smoothed, this.Ue, this.goal, NX, XX), dX && (this.distance = -1), (0, iX.i)(this.smoothed, CX.position);
        const eX = !0 === AX.avoidTerrain ? this.pullIn(oX, XX, CX) : 1;
        let bX = this.goal;
        if ("target" === AX.offsetSpace) bX = CX.position;
        else if (eX < 1) {
          bX = this.aimOrigin;
          for (let XX = 0; XX < 3; XX++) bX[XX] = CX.position[XX] + (this.goal[XX] - this.smoothed[XX]) * eX
        }
        if (cX && !AX.lookDirection && void 0 === AX.lookAt) {
          const RX = this.targets.lookHeading(oX),
            CX = this.targets.pitch(oX),
            fX = 1 - Math.exp(-XX / 50),
            nX = (0, aX.t)(this.eyeHeading + (0, aX.x)(this.eyeHeading, RX) * fX),
            AX = this.eyePitch + (CX - this.eyePitch) * fX,
            iX = oX !== this.Od.localPlayerId && Number.isFinite(nX) && Number.isFinite(AX) && !dX;
          this.eyeHeading = iX ? nX : (0, aX.t)(RX), this.eyePitch = iX ? AX : CX, this.base.heading = this.eyeHeading, this.base.pitch = this.eyePitch
        } else {
          var QX;
          this.eyeHeading = NaN, this.eyePitch = NaN, kX(bX, AX.lookDirection, null !== (QX = AX.lookAt) && void 0 !== QX ? QX : oX, this.targets, this.base)
        }
        RX.apply(this.base, CX), CX.fov = PX(AX, this.Od)
      }
      continueFrom(XX) {
        XX instanceof vX && (0, fX.n)(XX.settings.target, this.settings.target) && ((0, aX.k)(XX.base, this.base), (0, iX.i)(XX.goal, this.goal), (0, iX.i)(XX.lastFeet, this.lastFeet), this.foundFeet = XX.foundFeet, (0, iX.i)(XX.smoothed, this.smoothed), (0, iX.i)(XX.Ue, this.Ue), this.started = XX.started, this.eyeHeading = XX.eyeHeading, this.eyePitch = XX.eyePitch, !0 === XX.settings.avoidTerrain && (this.distance = XX.distance))
      }
      reset(XX) {
        yX(this.base, XX), this.Ue.fill(0), this.started = !1, this.distance = -1, this.eyeHeading = NaN, this.eyePitch = NaN
      }
      pullIn(XX, RX, CX) {
        const fX = this.targets.aimPoint(XX);
        if (!fX) return 1;
        const aX = CX.position,
          nX = jX(fX, aX);
        if (!(nX > 0)) return 1;
        const AX = this.toCamera;
        for (let iX = 0; iX < 3; iX++) AX[iX] = (aX[iX] - fX[iX]) / nX;
        const oX = function(XX, RX, CX) {
          return XX < 0 || RX < XX ? RX : RX + (XX - RX) * Math.exp(-CX / 150)
        }(this.distance, function(XX, RX, CX, fX) {
          const aX = XX.raycastTerrain(RX, CX, fX);
          return null !== aX && Number.isFinite(aX) ? Math.min(fX, Math.max(0, aX - .2)) : fX
        }(this.Od, fX, AX, nX), RX);
        if (nX - oX < .001) return this.distance = -1, 1;
        this.distance = oX;
        for (let iX = 0; iX < 3; iX++) aX[iX] = fX[iX] + AX[iX] * oX;
        return oX / nX
      }
      placeGoal(XX, RX) {
        const CX = this.settings.offset;
        let fX = CX[0],
          aX = CX[2];
        if ("target" === this.settings.offsetSpace) {
          const XX = this.targets.heading(RX),
            nX = Math.cos(XX),
            AX = Math.sin(XX);
          fX = CX[0] * nX + CX[2] * AX, aX = -CX[0] * AX + CX[2] * nX
        }
        this.goal[0] = XX[0] + fX, this.goal[1] = XX[1] + CX[1], this.goal[2] = XX[2] + aX
      }
    }
    class KX {
      constructor(XX, RX, CX, fX) {
        var aX, nX;
        this.settings = XX, this.Od = RX, this.sampler = void 0, this.base = void 0, this.resolveTarget = void 0, this.elapsedMs = 0, this.sampler = XX.keyframes.length > 0 ? new MX(XX.keyframes, null === (aX = XX.smooth) || void 0 === aX || aX, null !== (nX = XX.loop) && void 0 !== nX && nX) : null, this.base = (0, iX.h)(fX, (0, iX.k)()), this.resolveTarget = XX => CX.aimPoint(XX)
      }
      update(XX, RX, CX) {
        this.elapsedMs += XX;
        const fX = PX(this.settings, this.Od);
        this.sampler ? this.sampler.sample(this.elapsedMs, this.resolveTarget, fX, this.base) : this.base.fov = fX, (0, iX.i)(this.base.position, CX.position), CX.fov = this.base.fov, RX.apply(this.base, CX)
      }
      continueFrom(XX) {
        XX instanceof KX && (0, fX.n)(XX.settings.keyframes, this.settings.keyframes) && (this.elapsedMs = XX.elapsedMs, (0, iX.h)(XX.base, this.base))
      }
      reset(XX) {
        yX(this.base, XX), Number.isFinite(this.elapsedMs) || (this.elapsedMs = 0)
      }
    }

    function qX(XX, RX) {
      return (0, fX.p)(XX, RX)
    }
    class lX {
      constructor(XX, RX, CX) {
        var fX;
        this.settings = XX, this.Od = RX, this.pose = void 0, this.lastGoodPose = void 0, this.look = void 0, this.targets = void 0, this.mode = void 0, this.warnedNonFinite = !1;
        const aX = null !== CX && CX.settings.mode === XX.mode,
          nX = aX ? CX.pose : RX.getDefaultPose();
        this.pose = (0, iX.h)(nX, (0, iX.k)()), this.lastGoodPose = (0, iX.h)(aX ? CX.lastGoodPose : nX, (0, iX.k)()), this.look = new eX(XX.playerLook), this.targets = null !== (fX = null === CX || void 0 === CX ? void 0 : CX.targets) && void 0 !== fX ? fX : new FX(RX);
        const AX = (0, iX.h)(nX, (0, iX.k)());
        aX && CX.look.unapply(AX, AX), this.mode = function(XX, RX, CX, fX) {
          switch (XX.mode) {
            case "fixed":
              return new mX(XX, RX, CX, fX);
            case "follow":
              return new vX(XX, RX, CX, fX);
            case "path":
              return new KX(XX, RX, CX, fX);
            case "frame":
              return new NX(XX, RX, CX, fX)
          }
        }(XX, RX, this.targets, AX), aX && (this.look.continueFrom(CX.look), this.mode.continueFrom(CX.mode))
      }
      update(XX, RX) {
        return this.look.update(XX, RX), this.mode.update(XX, this.look, this.pose), (0, iX.m)(this.pose) ? (0, iX.h)(this.pose, this.lastGoodPose) : (this.warnedNonFinite || (console.warn("Scripted camera produced a non-finite pose; holding the last good one"), this.warnedNonFinite = !0), (0, iX.h)(this.lastGoodPose, this.pose), this.mode.reset((0, iX.m)(this.lastGoodPose) ? this.lastGoodPose : this.Od.getDefaultPose())), this.pose
      }
    }

    function YX(XX) {
      return [0, 0, XX[2], XX[3]]
    }
    class DX {
      constructor(XX) {
        this.Od = XX, this.settings = {
          mode: "default"
        }, this.pending = null, this.fade = new oX, this.shot = null, this.blend = null, this.mixed = (0, iX.k)(), this.output = (0, iX.k)(), this.hasOutput = !1, this.loadingPositions = [], this.loadingSlots = Array.from({
          length: 3
        }, (() => [0, 0, 0]))
      }
      setSettings(XX) {
        const RX = (0, LX.b)(XX);
        if ((0, fX.n)(RX, this.pending ? this.pending.settings : this.settings)) return;
        const CX = qX(this.settings, RX);
        if (void 0 !== RX.transition && !CX) return this.pending = {
          settings: RX,
          shot: "default" === RX.mode ? null : new lX(RX, this.Od, null)
        }, void this.fade.fadeOut(RX.transition);
        const aX = null !== this.pending;
        this.pending = null, !aX && CX || this.fade.fadeIn(fX.j.minTransitionFadeMs), this.show(RX, !1)
      }
      show(XX, RX) {
        var CX, aX;
        if ((0, fX.n)(XX, this.settings)) return;
        const AX = !RX && qX(this.settings, XX);
        this.settings = XX;
        const oX = null !== this.blend && this.blend.elapsedMs > 0,
          LX = (0, iX.h)(this.hasOutput ? this.output : this.Od.getDefaultPose(), (0, iX.k)());
        if (this.shot = "default" === XX.mode ? null : new lX(XX, this.Od, RX ? null : this.shot), AX) return;
        const cX = RX || !this.shot && !this.hasOutput ? 0 : null !== (CX = XX.blendInMs) && void 0 !== CX ? CX : 0;
        if (cX <= 0) return void(this.blend = null);
        const dX = (0, nX.s)(null !== (aX = XX.blendEasing) && void 0 !== aX ? aX : "easeInOut");
        this.blend = {
          from: LX,
          fromScripted: this.hasOutput,
          headingDelta: NaN,
          elapsedMs: 0,
          durationMs: cX,
          easing: oX ? YX(dX) : dX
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
      update(XX, RX) {
        const CX = Number.isFinite(XX) && XX > 0 ? XX : 0;
        if (this.fade.advance(CX) && null !== this.pending) {
          const {
            settings: XX
          } = this.pending;
          this.pending = null, this.show(XX, !0)
        }
        this.loadingPositions.length = 0;
        const fX = this.pending;
        if (null !== fX && void 0 !== fX && fX.shot) {
          const XX = "path" === fX.settings.mode ? 0 : CX;
          this.noteLoadingPosition(fX.shot.update(XX, iX.d).position)
        }
        if (!this.isActive()) return this.hasOutput = !1, null;
        const AX = this.shot ? this.shot.update(CX, RX) : this.Od.getDefaultPose();
        this.shot && this.noteLoadingPosition(AX.position);
        const oX = this.blend;
        if (!oX) return this.writeOutput(AX);
        oX.elapsedMs += CX;
        const LX = Math.min(1, oX.elapsedMs / oX.durationMs);
        if (oX.headingDelta = Number.isFinite(oX.headingDelta) ? (0, aX.A)(oX.headingDelta, AX.heading - oX.from.heading) : (0, aX.x)(oX.from.heading, AX.heading), (0, iX.r)(oX.from, AX, oX.headingDelta, (0, nX.r)(LX, oX.easing), this.mixed), LX >= 1) {
          if (this.blend = null, !this.shot) return this.hasOutput = !1, null
        } else oX.fromScripted && this.noteLoadingPosition(oX.from.position);
        return this.writeOutput(this.mixed)
      }
      noteLoadingPosition(XX) {
        if (XX.every(Number.isFinite)) {
          const RX = this.loadingPositions;
          RX.push((0, iX.i)(XX, this.loadingSlots[RX.length]))
        }
      }
      writeOutput(XX) {
        const RX = this.output;
        (0, iX.m)(XX) ? (0, iX.h)(XX, RX) : this.hasOutput || (0, iX.h)(this.Od.getDefaultPose(), RX), RX.pitch = (0, aX.h)(RX.pitch);
        const CX = this.Od.getDefaultFov(),
          nX = Number.isFinite(CX) && CX > 0 && CX < 180,
          AX = nX ? Math.min(fX.j.minFov, CX) : fX.j.minFov,
          oX = nX ? Math.max(fX.j.maxFov, CX) : fX.j.maxFov;
        return RX.fov = Number.isFinite(RX.fov) ? Math.min(oX, Math.max(AX, RX.fov)) : oX, this.hasOutput = !0, RX
      }
    }
  },
  40813: (XX, RX, CX) => {
    CX.d(RX, {
      d: () => aX,
      h: () => oX,
      i: () => AX,
      k: () => nX,
      m: () => LX,
      n: () => iX,
      r: () => cX
    });
    var fX = CX(38185);
    const aX = {
      pU: 0,
      kU: 0
    };

    function nX() {
      return {
        position: [0, 0, 0],
        heading: 0,
        pitch: 0,
        fov: 0
      }
    }

    function AX(XX, RX) {
      return RX[0] = XX[0], RX[1] = XX[1], RX[2] = XX[2], RX
    }

    function oX(XX, RX) {
      return AX(XX.position, RX.position), RX.heading = XX.heading, RX.pitch = XX.pitch, RX.fov = XX.fov, RX
    }

    function iX(XX, RX) {
      return Array.isArray(XX) && XX.length === RX && XX.every(Number.isFinite)
    }

    function LX(XX) {
      return iX(XX.position, 3) && Number.isFinite(XX.heading) && Number.isFinite(XX.pitch) && Number.isFinite(XX.fov)
    }

    function cX(XX, RX, CX, aX, nX) {
      for (let fX = 0; fX < 3; fX++) nX.position[fX] = XX.position[fX] + (RX.position[fX] - XX.position[fX]) * aX;
      return nX.heading = (0, fX.t)(XX.heading + CX * aX), nX.pitch = XX.pitch + (RX.pitch - XX.pitch) * aX, nX.fov = XX.fov + (RX.fov - XX.fov) * aX, nX
    }
  },
  40841: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => WX,
      d: () => PX
    });
    var fX = CX(40835),
      aX = CX(40813);
    const nX = fX.h,
      AX = fX.k,
      oX = fX.i;

    function iX(XX, RX, CX, fX) {
      return Number.isFinite(XX) ? Math.min(CX, Math.max(RX, XX)) : fX
    }

    function LX(XX, RX, CX) {
      return void 0 !== XX && Number.isFinite(XX) ? Math.min(CX, Math.max(RX, XX)) : void 0
    }

    function cX(XX) {
      const RX = fX.j.maxCoordinate;
      return [Math.min(RX, Math.max(-RX, XX[0])), Math.min(RX, Math.max(-RX, XX[1])), Math.min(RX, Math.max(-RX, XX[2]))]
    }

    function dX(XX) {
      return "string" === typeof XX ? XX : (0, aX.n)(XX, 3) ? cX(XX) : void 0
    }
    const hX = new RegExp(fX.l);

    function PX(XX) {
      return "string" === typeof XX && hX.test(XX)
    }

    function GX(XX) {
      const RX = [];
      if (!Array.isArray(XX)) return RX;
      for (const CX of XX.slice(0, fX.j.maxFrameTargets)) {
        const XX = dX(CX);
        void 0 === XX || "string" === typeof XX && !PX(XX) || RX.push(XX)
      }
      return RX
    }

    function NX(XX) {
      if (!(0, aX.n)(XX, 3)) return;
      const RX = Math.max(Math.abs(XX[0]), Math.abs(XX[1]), Math.abs(XX[2])),
        CX = Math.hypot(XX[0] / RX, XX[1] / RX, XX[2] / RX);
      return 0 === RX || RX * CX < fX.j.minDirectionLength ? void 0 : [XX[0] / RX / CX, XX[1] / RX / CX, XX[2] / RX / CX]
    }

    function eX(XX) {
      if (void 0 !== XX) return "string" === typeof XX ? nX.includes(XX) ? XX : void 0 : (0, aX.n)(XX, 4) ? [iX(XX[0], 0, 1, 0), iX(XX[1], fX.j.minEasingY, fX.j.maxEasingY, 0), iX(XX[2], 0, 1, 1), iX(XX[3], fX.j.minEasingY, fX.j.maxEasingY, 1)] : "linear"
    }

    function bX(XX) {
      if (XX) return {
        maxYaw: iX(XX.maxYaw, 0, fX.j.maxPlayerLook, 0),
        maxPitch: iX(XX.maxPitch, 0, fX.j.maxPlayerLook, 0),
        returnMs: LX(XX.returnMs, 0, fX.j.maxReturnMs)
      }
    }
    const QX = new RegExp(fX.c);

    function TX(XX) {
      var RX;
      if ("object" !== typeof XX || null === XX) return;
      const CX = fX.j.maxTransitionMs,
        aX = fX.j.minTransitionFadeMs;
      return {
        colour: "string" === typeof XX.colour && QX.test(XX.colour) ? XX.colour : fX.e,
        outMs: iX(XX.outMs, aX, CX, aX),
        holdMs: iX(null !== (RX = XX.holdMs) && void 0 !== RX ? RX : 0, 0, CX, 0),
        inMs: iX(XX.inMs, aX, CX, aX)
      }
    }

    function uX(XX) {
      return !0 === XX || void 0
    }

    function jX(XX) {
      if ("object" !== typeof XX || null === XX) return !1;
      const RX = XX.lookAt;
      return Number.isFinite(XX.timeMs) && (0, aX.n)(XX.position, 3) && (void 0 === RX || "string" === typeof RX || (0, aX.n)(RX, 3))
    }

    function SX(XX) {
      return {
        ...XX,
        timeMs: iX(XX.timeMs, 0, fX.j.maxPathMs, 0),
        position: cX(XX.position),
        lookAt: dX(XX.lookAt),
        lookDirection: NX(XX.lookDirection),
        fov: LX(XX.fov, fX.j.minFov, fX.j.maxFov),
        easing: eX(XX.easing)
      }
    }

    function zX(XX) {
      const RX = [];
      if (!Array.isArray(XX)) return RX;
      for (const CX of XX.slice(0, fX.j.maxKeyframes)) {
        if (!jX(CX)) continue;
        const XX = SX(CX);
        (0 === RX.length || XX.timeMs > RX[RX.length - 1].timeMs) && RX.push(XX)
      }
      return RX
    }

    function WX(XX) {
      if ("object" !== typeof XX || null === XX) return {
        mode: "default"
      };
      const RX = {
          blendInMs: LX(XX.blendInMs, 0, fX.j.maxBlendInMs),
          blendEasing: eX(XX.blendEasing),
          transition: TX(XX.transition),
          letterbox: uX(XX.letterbox),
          hideHud: uX(XX.hideHud)
        },
        CX = {
          mode: "default",
          ...RX
        };
      if ("default" === XX.mode || "fixed" === XX.mode && !(0, aX.n)(XX.position, 3)) return CX;
      const nX = {
        ...RX,
        fov: LX(XX.fov, fX.j.minFov, fX.j.maxFov),
        playerFacing: (hX = XX.playerFacing, AX.includes(hX) ? hX : void 0),
        playerLook: bX(XX.playerLook)
      };
      var hX, PX, QX;
      switch (XX.mode) {
        case "fixed":
          return {
            ...XX, ...nX, position: cX(XX.position), lookAt: dX(XX.lookAt), lookDirection: NX(XX.lookDirection)
          };
        case "follow":
          return {
            ...XX, ...nX, target: "string" === typeof XX.target ? XX.target : void 0, anchor: (QX = XX.anchor, oX.includes(QX) ? QX : void 0), lookAt: dX(XX.lookAt), offset: (PX = XX.offset, Array.isArray(PX) ? [iX(PX[0], -fX.j.maxOffset, fX.j.maxOffset, 0), iX(PX[1], -fX.j.maxOffset, fX.j.maxOffset, 0), iX(PX[2], -fX.j.maxOffset, fX.j.maxOffset, 0)] : [0, 0, 0]), lookDirection: NX(XX.lookDirection), smoothMs: LX(XX.smoothMs, 0, fX.j.maxSmoothMs)
          };
        case "path":
          return {
            ...XX, ...nX, keyframes: zX(XX.keyframes)
          };
        case "frame":
          return {
            ...XX, ...nX, targets: GX(XX.targets), viewHeading: LX(XX.viewHeading, -fX.j.maxFrameHeading, fX.j.maxFrameHeading), viewElevation: LX(XX.viewElevation, 0, fX.j.maxFrameElevation), padding: LX(XX.padding, 0, fX.j.maxFrameDistance), closestDistance: LX(XX.closestDistance, 0, fX.j.maxFrameDistance), furthestDistance: LX(XX.furthestDistance, 0, fX.j.maxFrameDistance), smoothMs: LX(XX.smoothMs, 0, fX.j.maxSmoothMs)
          };
        default:
          return CX
      }
    }
  },
  40874: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => fX
    });
    const fX = {
      message: [{
        translationKey: "general:bunnyHoppingDisabled"
      }],
      timeoutLength: 2e3,
      type: "Error"
    }
  },
  40756: (XX, RX, CX) => {
    function fX(XX, RX) {
      return RX.set(XX), RX
    }
    CX.d(RX, {
      c: () => fX
    })
  },
  40751: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => AX
    });
    var fX = CX(3505),
      aX = CX.n(fX);
    const nX = [1, 1, 1];

    function AX(XX) {
      if (!XX) return [...nX];
      try {
        const [RX, CX, fX] = aX()(XX).rgb().array();
        return [RX / 255, CX / 255, fX / 255]
      } catch (RX) {
        return console.warn(`Invalid groundArrowPath colour "${XX}":`, RX), [...nX]
      }
    }
  },
  40867: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => oX,
      e: () => LX,
      h: () => iX
    });
    var fX = CX(331),
      aX = CX(4025);
    const nX = /\/textures\/skyBoxes\/(space_blue|space_lightblue|space_red_2|space_white)\/(_[np][xyz]\.jpg)$/,
      AX = 512;

    function oX(XX) {
      var RX;
      const CX = Math.min(screen.width, screen.height) * (null !== (RX = (0, fX.c)()) && void 0 !== RX ? RX : (0, aX.n)());
      return Math.max(window.innerHeight * (0, aX.n)(), CX) / (0, aX.o)(XX)
    }

    function iX(XX, RX, CX) {
      return RX / (2 * Math.tan(CX / 2)) > AX ? XX : LX(XX)
    }

    function LX(XX) {
      return XX.map((XX => XX.replace(nX, "/textures/skyBoxes/$1/1024/$2")))
    }
  },
  40743: (XX, RX, CX) => {
    CX.d(RX, {
      d: () => aX
    });
    var fX = CX(210);

    function aX(XX, RX, CX, aX, nX, AX, oX, iX, LX, cX, dX) {
      const hX = fX.d.Ud,
        PX = nX - CX;
      let GX = PX * (AX - aX);
      cX.fill(0, 0, GX);
      for (let fX = Math.floor((iX - 1) / hX);
        (fX + 1) * hX > oX; fX--) {
        const NX = fX * hX;
        for (let eX = Math.floor(CX / hX); eX * hX < nX; eX++) {
          const bX = eX * hX,
            QX = Math.max(CX - bX, 0),
            TX = Math.min(nX - bX, hX);
          for (let nX = Math.floor(aX / hX); nX * hX < AX; nX++) {
            const uX = XX(eX, fX, nX);
            if (!uX) continue;
            const jX = nX * hX,
              SX = Math.max(aX - jX, 0),
              zX = Math.min(AX - jX, hX),
              WX = uX.iG,
              ZX = uX.GP,
              JX = ZX.data;
            for (let XX = Math.min(iX - 1 - NX, hX - 1); XX >= Math.max(oX - NX, 0); XX--) {
              const fX = WX[XX],
                nX = fX === RX;
              if (nX || 0 !== LX[fX]) {
                for (let RX = QX; RX < TX; RX++)
                  for (let AX = SX; AX < zX; AX++) {
                    const oX = (jX + AX - aX) * PX + bX + RX - CX;
                    if (0 !== cX[oX]) continue;
                    const iX = nX ? JX[ZX.index(RX, XX, AX)] : fX;
                    0 !== LX[iX] && (cX[oX] = iX, dX[oX] = NX + XX, GX--)
                  }
                if (0 === GX) return
              }
            }
          }
        }
      }
    }
  },
  35304: (XX, RX, CX) => {
    CX.d(RX, {
      d: () => nX,
      h: () => oX,
      l: () => AX,
      n: () => aX,
      o: () => fX
    });
    const fX = {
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
      aX = "/textures/dayNight/sun.png",
      nX = "/textures/dayNight/moon.png",
      AX = "/textures/dayNight/stars",
      oX = ["_px.png", "_py.png", "_pz.png", "_nx.png", "_ny.png", "_nz.png"]
  },
  40835: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => dX,
      e: () => hX,
      h: () => fX,
      i: () => aX,
      j: () => LX,
      k: () => nX,
      l: () => cX,
      n: () => iX,
      p: () => oX
    });
    const fX = ["linear", "easeIn", "easeOut", "easeInOut"],
      aX = ["feet", "eye"],
      nX = ["movement", "camera", "cursor"],
      AX = ["targets", "playerFacing", "blendInMs", "blendEasing", "transition", "letterbox", "hideHud"];

    function oX(XX, RX) {
      return iX(XX, RX, AX)
    }

    function iX(XX, RX) {
      let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      if (XX === RX || Number.isNaN(XX) && Number.isNaN(RX)) return !0;
      if ("object" !== typeof XX || "object" !== typeof RX || null === XX || null === RX || Array.isArray(XX) !== Array.isArray(RX)) return !1;
      const fX = XX,
        aX = RX;
      for (const nX of new Set([...Object.keys(fX), ...Object.keys(aX)]))
        if (!CX.includes(nX) && !iX(fX[nX], aX[nX])) return !1;
      return !0
    }
    const LX = {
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
      cX = "^-[1-9][0-9]*$",
      dX = "^#[0-9a-fA-F]{6}$",
      hX = "#000000"
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);