export const id = 66;
export const ids = [66];
export const modules = {
  44506: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => TU,
      e: () => OU,
      f: () => FU
    });
    const nU = 6e3;

    function FU(UU, jU) {
      return [Math.floor(UU[0] / jU) * jU, Math.floor(UU[1] / jU) * jU, Math.floor(UU[2] / jU) * jU]
    }

    function OU(UU) {
      const jU = (null !== UU && void 0 !== UU ? UU : "").match(/-?\d+(?:\.\d+)?/g);
      return jU && jU.length >= 3 ? [Number(jU[0]), Number(jU[1]), Number(jU[2])] : null
    }

    function pU(UU, jU) {
      return UU === jU ? String(UU) : `${UU}-${jU}`
    }

    function KU(UU, jU, eU, nU) {
      const FU = [];
      let OU = new Map;
      for (let pU = UU[2]; pU < UU[2] + jU; pU++) {
        const KU = new Map;
        let TU = UU[0];
        for (; TU < UU[0] + jU;) {
          const FU = nU(TU, eU, pU);
          let wU = TU;
          for (; wU + 1 < UU[0] + jU && nU(wU + 1, eU, pU) === FU;) wU++;
          if (null !== FU) {
            const UU = `${TU} ${wU} ${FU}`,
              jU = OU.get(UU);
            jU ? (jU.z1 = pU, OU.delete(UU), KU.set(UU, jU)) : KU.set(UU, {
              x0: TU,
              x1: wU,
              z0: pU,
              z1: pU,
              name: FU
            })
          }
          TU = wU + 1
        }
        FU.push(...OU.values()), OU = KU
      }
      return FU.push(...OU.values()), FU.sort(((UU, jU) => UU.z0 - jU.z0 || UU.x0 - jU.x0)).map((UU => `x${pU(UU.x0,UU.x1)} z${pU(UU.z0,UU.z1)} ${UU.name}`))
    }

    function TU(UU, jU, eU, FU) {
      let OU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : nU;
      const TU = [UU[0] + jU - 1, UU[1] + jU - 1, UU[2] + jU - 1],
        wU = null !== FU && FU.every(((jU, eU) => Math.floor(jU) >= UU[eU] && Math.floor(jU) <= TU[eU])),
        qU = [`The chunk from ${UU.join(" ")} to ${TU.join(" ")}. Each line is one layer (y), with boxes of one block: x from-to, z from-to, then the block. Air is left out.`];
      null !== FU && qU.push(`The player's feet are at ${FU.map(Math.floor).join(" ")}, ${wU?"in this chunk":"outside this chunk"}.`);
      const uU = [];
      for (let nU = UU[1]; nU <= TU[1]; nU++) {
        const FU = KU(UU, jU, nU, eU).join("; "),
          OU = uU[uU.length - 1];
        (null === OU || void 0 === OU ? void 0 : OU.boxes) === FU ? OU.to = nU : uU.push({
          from: nU,
          to: nU,
          boxes: FU
        })
      }
      const AU = uU.filter((UU => "" !== UU.boxes));
      0 === AU.length && qU.push("It is all air.");
      let lU = qU.join("\n").length;
      for (const nU of AU) {
        const UU = `y${pU(nU.from,nU.to)}: ${nU.boxes}`;
        if (lU += UU.length + 1, lU > OU) {
          qU.push(`Cut short: the layers from y${nU.from} up aren't shown, as there are too many blocks.`);
          break
        }
        qU.push(UU)
      }
      return qU.join("\n")
    }
  },
  12860: (UU, jU, eU) => {
    function nU(UU) {
      return !(!UU.lobbyLeaderboardInfo && !UU.lobbyManage)
    }

    function FU(UU, jU) {
      return "inGame" === UU && nU(jU)
    }
    eU.d(jU, {
      d: () => nU,
      f: () => FU
    })
  },
  12975: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => FU
    });
    var nU = eU(15);

    function FU() {
      return !nU.e.get("isTouchScreen") && null !== document.pointerLockElement
    }
  },
  44498: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => FU,
      e: () => pU
    });
    var nU = eU(8010);
    const FU = "particle-",
      OU = new Set(nU.c);

    function pU(UU) {
      return OU.has(UU)
    }
  },
  42750: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => pU,
      f: () => OU,
      g: () => FU
    });
    const nU = [.25, .5, 1, 2, 4, 8, 16];

    function FU(UU, jU) {
      const eU = nU;
      let FU = eU.indexOf(UU);
      return -1 === FU && (FU = eU.findIndex((jU => jU >= UU)), -1 === FU && (FU = eU.length - 1)), "up" === jU ? eU[Math.min(FU + 1, eU.length - 1)] : eU[Math.max(FU - 1, 0)]
    }

    function OU(UU) {
      return UU <= nU[0]
    }

    function pU(UU) {
      return UU >= nU[nU.length - 1]
    }
  },
  12896: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => KU,
      f: () => OU,
      h: () => pU,
      k: () => TU
    });
    var nU = eU(2719);

    function FU() {
      var UU, jU;
      return null !== (UU = null === (jU = nU.e.get("_spectatorHud")) || void 0 === jU ? void 0 : jU.watchingId) && void 0 !== UU ? UU : null
    }

    function OU() {
      return null !== FU()
    }

    function pU(UU) {
      return function() {
        OU() || UU(...arguments)
      }
    }

    function KU(UU, jU) {
      if (null === UU || void 0 === UU) return !1;
      const eU = FU();
      return null === eU ? jU(UU) : `${UU}` === `${eU}`
    }

    function TU(UU) {
      let jU = FU();
      return nU.e.subscribe("_spectatorHud", (() => {
        const eU = FU();
        eU !== jU && (jU = eU, UU(eU))
      }))
    }
  },
  41795: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => KU,
      g: () => pU
    });
    var nU = eU(6434);
    let FU = null,
      OU = null;

    function pU() {
      return OU ??= eU.e(316).then((() => eU(41614))).then((UU => {
        let {
          ITEM_SPRITES: jU,
          ITEM_SPRITES_WITHOUT_FILE: eU,
          ITEM_FILES_WITHOUT_SPRITE: OU
        } = UU;
        FU = function(UU, jU, eU) {
          const FU = new Set,
            OU = (0, nU.r)(jU);
          let pU = 0;
          for (const [nU, KU] of UU.entries()) nU === OU[pU] ? pU++ : FU.add(KU);
          if ("" !== eU)
            for (const KU of eU.split(nU.n)) FU.add(KU);
          return FU
        }(jU.split(nU.n), eU, OU)
      }), (UU => {
        throw OU = null, UU
      })), OU
    }

    function KU(UU) {
      var jU, eU;
      return null !== (jU = null === (eU = FU) || void 0 === eU ? void 0 : eU.has(UU)) && void 0 !== jU && jU
    }
  },
  7942: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => HU,
      g: () => zU
    });
    var nU = eU(1805),
      FU = eU(22);
    var OU = eU(474);
    var pU = eU(783);
    var KU = eU(4301),
      TU = eU(7950),
      wU = eU(7974),
      qU = eU(7849);
    class uU {
      constructor(UU, jU, eU, nU, FU, OU) {
        this.id = UU, this.type = jU, this.parameters = eU, this.tearDownNotification = nU, this.onDonePromise = FU, this.resolveRequest = OU
      }
    }
    const AU = new Set(["primary-fire", "alt-fire", "TouchDig", "TouchInteract", "TouchBoost"]);
    class lU {
      constructor(UU, jU, eU, nU, FU, OU) {
        this.id = UU, this.type = jU, this.parameters = eU, this.resolveRequest = nU, this.onDonePromise = FU, this.tearDownNotification = OU, this.mouseSub = null, this.stopInputActions = null, this.stopShellTicks = null, this.tickSub = null, this.implementation = void 0, this.isCompleted = !1;
        const pU = zU[jU];
        if (!pU) throw console.error(`No QTE implementation registered for type: ${jU}`), new Error(`No QTE implementation registered for type: ${jU}`);
        this.implementation = new pU(eU, (UU => {
          this.isCompleted = !0, this.resolveRequest(UU)
        }), this.tearDownNotification), this.setupInputHandlers()
      }
      setupInputHandlers() {
        this.mouseSub = FU.m.subscribe("QTEMouseState", (UU => {
          let {
            isDown: jU
          } = UU;
          this.isCompleted || this.implementation.handleMouseInput(jU)
        })), this.stopInputActions = (0, wU.h)((UU => {
          this.isCompleted || !AU.has(UU.action) && !(0, wU.g)(UU) || this.implementation.handleMouseInput(UU.down)
        })), this.tickSub = FU.m.subscribe("noaTick", (UU => {
          if (this.isCompleted) return;
          const jU = UU / 1e3;
          this.implementation.handleTick(jU)
        })), this.stopShellTicks = (0, TU.x)((() => {
          this.isCompleted || this.implementation.handleTick(KU.v / 1e3)
        }))
      }
      cleanup() {
        var UU, jU;
        this.mouseSub && (FU.m.unsubscribe(this.mouseSub), this.mouseSub = null), null === (UU = this.stopInputActions) || void 0 === UU || UU.call(this), this.stopInputActions = null, null === (jU = this.stopShellTicks) || void 0 === jU || jU.call(this), this.stopShellTicks = null, this.tickSub && (FU.m.unsubscribe(this.tickSub), this.tickSub = null)
      }
      async waitUntilDone() {
        await this.onDonePromise
      }
      getState() {
        return this.implementation.getState()
      }
      tearDown() {
        this.isCompleted = !0, this.cleanup(), this.implementation.tearDown()
      }
    }
    const JU = new nU.b,
      WU = new Map;
    let aU = null;
    const zU = {
      progressBar: class {
        constructor(UU, jU, eU) {
          var nU, FU, OU, pU;
          this.resolveRequest = jU, this.tearDownNotification = eU, this.progress = 0, this.Ue = void 0, this.je = void 0, this.ee = void 0, this.isCompleted = !1, this.clickCount = 0, this.parameters = void 0, this.type = "progressBar";
          const KU = UU;
          this.Ue = null !== (nU = KU.Ue) && void 0 !== nU ? nU : .075, this.je = null !== (FU = KU.je) && void 0 !== FU ? FU : 1, this.progress = null !== (OU = KU.dj) && void 0 !== OU ? OU : 30, this.ee = null !== (pU = KU.ee) && void 0 !== pU && pU, this.parameters = KU
        }
        handleMouseInput(UU) {
          UU && !this.isCompleted && (this.clickCount++, this.progress += this.je, this.progress >= 100 && this.complete(!0))
        }
        handleTick() {
          if (!this.isCompleted)
            if (this.progress -= this.Ue, this.ee && this.progress <= 0) this.complete(!1);
            else if (this.progress <= 0) this.progress = 0;
          else if (this.progress >= 100) return void this.complete(!0)
        }
        complete(UU) {
          this.isCompleted = !0, this.resolveRequest(UU)
        }
        getState() {
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              progress: this.progress,
              clickCount: this.clickCount
            },
            isActive: !0
          }
        }
        tearDown() {
          this.tearDownNotification()
        }
      },
      timedClick: class {
        constructor(UU, jU, eU) {
          var nU;
          this.resolveRequest = jU, this.tearDownNotification = eU, this.startTime = void 0, this.timeWindowMs = void 0, this.isCompleted = !1, this.parameters = void 0, this.type = "timedClick", this.parameters = UU, this.timeWindowMs = null !== (nU = this.parameters.Oe) && void 0 !== nU ? nU : 3e3, this.startTime = Date.now()
        }
        handleMouseInput(UU) {
          if (!UU || this.isCompleted) return;
          Date.now() - this.startTime <= this.timeWindowMs && this.complete(!0)
        }
        handleTick() {
          if (this.isCompleted) return;
          Date.now() - this.startTime > this.timeWindowMs && this.complete(!1)
        }
        complete(UU) {
          this.isCompleted = !0, this.resolveRequest(UU)
        }
        getState() {
          const UU = Date.now() - this.startTime,
            jU = Math.max(0, this.timeWindowMs - UU);
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              timeRemaining: jU,
              Oe: this.timeWindowMs
            },
            isActive: !0
          }
        }
        tearDown() {
          this.tearDownNotification()
        }
      },
      gravityBar: class {
        constructor(UU, jU, eU) {
          var nU;
          this.resolveRequest = jU, this.tearDownNotification = eU, this.parameters = void 0, this.type = "gravityBar", this.catchZonePosition = .5, this.catchZoneVelocity = 0, this.isMouseDown = !1, this.moverPosition = .5, this.moverTarget = Math.random(), this.ticksUntilDirectionChange = void 0, this.progress = void 0, this.isCompleted = !1;
          const FU = UU;
          this.parameters = {
            ...FU,
            qe: OU.e.clamp(FU.qe, .05, 1)
          }, this.progress = null !== (nU = FU.dj) && void 0 !== nU ? nU : 30, this.ticksUntilDirectionChange = this.randomNumTicksUntilDirectionChange()
        }
        handleMouseInput(UU) {
          this.isMouseDown = UU
        }
        handleTick(UU) {
          this.isCompleted || (this.updateMover(), this.updateCatchZone(), this.updateProgress(UU))
        }
        updateMover() {
          this.ticksUntilDirectionChange--, (this.ticksUntilDirectionChange <= 0 || Math.abs(this.moverPosition - this.moverTarget) < .02) && this.pickNewMoverTarget();
          const UU = Math.sign(this.moverTarget - this.moverPosition);
          this.moverPosition += UU * this.parameters.ue * .004, this.moverPosition = Math.max(0, Math.min(1, this.moverPosition))
        }
        pickNewMoverTarget() {
          this.moverTarget = Math.random(), this.ticksUntilDirectionChange = this.randomNumTicksUntilDirectionChange()
        }
        randomNumTicksUntilDirectionChange() {
          const UU = OU.e.clamp(1 - .7 * this.parameters.Ae, 0, 1.4);
          return Math.floor(60 * UU + 40 * Math.random())
        }
        updateCatchZone() {
          this.isMouseDown ? this.catchZoneVelocity += .001 * this.parameters.Je : this.catchZoneVelocity -= .001 * this.parameters.gravity, this.catchZoneVelocity *= .92, this.catchZoneVelocity = OU.e.clampAbs(this.catchZoneVelocity, .03), this.catchZonePosition += this.catchZoneVelocity;
          const UU = this.parameters.qe / 2,
            jU = UU,
            eU = 1 - UU;
          this.catchZonePosition <= jU ? (this.catchZonePosition = jU, this.catchZoneVelocity = 0) : this.catchZonePosition >= eU && (this.catchZonePosition = eU, this.catchZoneVelocity = 0)
        }
        isMoverInCatchZone() {
          const UU = this.parameters.qe / 2;
          return this.moverPosition >= this.catchZonePosition - UU && this.moverPosition <= this.catchZonePosition + UU
        }
        updateProgress(UU) {
          this.isMoverInCatchZone() ? this.progress += this.parameters.ae * UU : this.progress -= this.parameters.ze * UU, this.progress >= 100 ? (this.progress = 100, this.complete(!0)) : this.parameters.ee && this.progress <= 0 ? (this.progress = 0, this.complete(!1)) : this.progress < 0 && (this.progress = 0)
        }
        complete(UU) {
          this.isCompleted = !0, this.resolveRequest(UU)
        }
        getState() {
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              catchZonePosition: this.catchZonePosition,
              qe: this.parameters.qe,
              moverPosition: this.moverPosition,
              progress: this.progress,
              isCatching: this.isMoverInCatchZone()
            },
            isActive: !0
          }
        }
        tearDown() {
          this.tearDownNotification()
        }
      },
      precisionBar: class {
        constructor(UU, jU, eU) {
          var nU, FU, pU, KU, TU;
          this.resolveRequest = jU, this.tearDownNotification = eU, this.startTime = void 0, this.speed = void 0, this.te = void 0, this.isCompleted = !1, this.markerPosition = 0, this.parameters = void 0, this.type = "precisionBar";
          const wU = UU;
          this.parameters = {
            ...wU,
            speed: null !== (nU = wU.speed) && void 0 !== nU ? nU : .5,
            te: OU.e.clamp(wU.te, .05, 1),
            label: null !== (FU = wU.label) && void 0 !== FU ? FU : [{
              str: "Click when the marker is within the green zone."
            }],
            icon: null !== (pU = wU.icon) && void 0 !== pU ? pU : null,
            scale: null !== (KU = wU.scale) && void 0 !== KU ? KU : 1,
            rotation: null !== (TU = wU.rotation) && void 0 !== TU ? TU : 0
          }, this.speed = this.parameters.speed, this.te = this.parameters.te, this.startTime = Date.now()
        }
        handleMouseInput(UU) {
          if (UU) {
            this.updateMarkerPosition();
            const UU = Math.abs(this.markerPosition - .5) <= this.te / 2;
            this.complete(UU)
          }
        }
        handleTick() {
          this.isCompleted || this.updateMarkerPosition()
        }
        updateMarkerPosition() {
          const UU = (Date.now() - this.startTime) / 1e3 * this.speed % 1;
          this.markerPosition = UU <= .5 ? 2 * UU : 2 - 2 * UU
        }
        complete(UU) {
          this.isCompleted = !0, this.resolveRequest(UU)
        }
        getState() {
          return this.updateMarkerPosition(), {
            type: this.type,
            parameters: this.parameters,
            state: {
              markerPosition: this.markerPosition
            },
            isActive: !0
          }
        }
        tearDown() {
          this.tearDownNotification()
        }
      },
      rhythmClick: class {
        constructor(UU, jU, eU) {
          this.resolveRequest = jU, this.tearDownNotification = eU, this.parameters = void 0, this.type = "rhythmClick", this.shrinkStartTime = void 0, this.isCompleted = !1, this.successes = 0, this.misses = 0, this.lastClickResult = null, this.parameters = UU, this.shrinkStartTime = Date.now()
        }
        handleMouseInput(UU) {
          if (!UU || this.isCompleted) return;
          const jU = this.getOuterCircleProgress();
          if (jU <= this.parameters.Le && jU >= -this.parameters.Le) {
            if (this.successes++, this.lastClickResult = !0, this.successes >= this.parameters.De) return void this.complete(!0)
          } else this.handleMiss();
          this.shrinkStartTime = Date.now()
        }
        handleMiss() {
          this.misses++, this.lastClickResult = !1, !(0, pU.I)(this.parameters.Se) && this.misses > this.parameters.Se ? this.complete(!1) : this.shrinkStartTime = Date.now()
        }
        handleTick() {
          if (this.isCompleted) return;
          this.getOuterCircleProgress() < -this.parameters.Le && this.handleMiss()
        }
        getOuterCircleProgress() {
          return 1 - (Date.now() - this.shrinkStartTime) / this.parameters.Re
        }
        complete(UU) {
          this.isCompleted = !0, this.resolveRequest(UU)
        }
        getState() {
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              outerCircleProgress: this.getOuterCircleProgress(),
              successes: this.successes,
              De: this.parameters.De,
              misses: this.misses,
              lastClickResult: this.lastClickResult
            },
            isActive: !0
          }
        }
        tearDown() {
          this.tearDownNotification()
        }
      }
    };

    function fU() {
      (0, qU.g)(KU.x.Qte, aU ? KU.x.Qte : 0), aU ? FU.m.Au("qteStateUpdated", aU.getState()) : FU.m.Au("qteStateUpdated", {
        type: null,
        typeSpecificParameters: null,
        isActive: !1
      })
    }
    class tU {
      constructor(UU, jU) {
        this.resultPromise = UU, this.tearDownQTE = jU
      }
      static create(UU, jU, eU) {
        const nU = Promise.race([UU, jU]);
        return new tU(nU, eU)
      }
      async getResult() {
        return await this.resultPromise
      }
    }
    class HU {
      static queueQTE(UU, jU, eU) {
        let nU, FU;
        const OU = new Promise((UU => {
            nU = UU
          })),
          pU = new Promise((UU => {
            FU = () => {
              UU("qteTornDown")
            }
          })),
          KU = Promise.race([OU, pU]).then((() => {})),
          TU = new uU(UU, jU, eU, FU, KU, nU);
        return WU.set(UU, TU), JU.enqueue(TU), aU || this.processNextQTE(), tU.create(OU, pU, FU)
      }
      static async processNextQTE() {
        if (aU || JU.isEmpty()) return void(JU.isEmpty() && aU && (aU = null, fU()));
        const UU = await JU.dequeue();
        if (!WU.has(UU.id)) return void await this.processNextQTE();
        WU.delete(UU.id);
        const jU = new lU(UU.id, UU.type, UU.parameters, UU.resolveRequest, UU.onDonePromise, UU.tearDownNotification);
        aU = jU, fU();
        try {
          await jU.waitUntilDone()
        } catch (eU) {
          console.error("Error while waiting for QTE to resolve:", eU.stack)
        }
        aU === jU && (aU.cleanup(), aU = null, fU()), await this.processNextQTE()
      }
      static cancelQTE(UU) {
        if (aU && aU.id === UU) return aU.tearDown(), aU = null, fU(), void this.processNextQTE();
        const jU = WU.get(UU);
        jU && (WU.delete(UU), jU.tearDownNotification())
      }
      static getCurrentState() {
        return aU ? aU.getState() : {
          type: null,
          parameters: null,
          state: null,
          isActive: !1
        }
      }
      static reset() {
        aU && (aU.tearDown(), aU = null), WU.forEach(((UU, jU) => {
          this.cancelQTE(jU)
        })), JU.emptyQueue(), WU.clear(), fU()
      }
    }
  },
  39093: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => JU,
      f: () => lU,
      g: () => qU,
      j: () => uU,
      l: () => TU,
      m: () => wU,
      p: () => KU
    });
    var nU = eU(1731),
      FU = eU(22);
    const OU = {
      pageDraws: 0,
      modelPageDraws: 0,
      textureMs: 0,
      rasterMs: 0,
      encodeMs: 0,
      modelMs: 0,
      maxMs: 0,
      workerDraws: 0,
      workerAskedMs: -1,
      workerStartedMs: -1
    };

    function pU() {
      return (0, nU.k)("frame")
    }

    function KU(UU, jU) {
      if (!pU()) return jU();
      const eU = performance.now();
      try {
        return jU()
      } finally {
        const jU = performance.now() - eU;
        OU[UU] += jU, OU.maxMs = Math.max(OU.maxMs, jU)
      }
    }

    function TU(UU) {
      pU() && (UU ? OU.modelPageDraws++ : OU.pageDraws++)
    }

    function wU() {
      pU() && OU.workerDraws++
    }

    function qU() {
      pU() && OU.workerAskedMs < 0 && (OU.workerAskedMs = performance.now())
    }

    function uU() {
      pU() && OU.workerStartedMs < 0 && (OU.workerStartedMs = performance.now())
    }
    let AU = null;

    function lU() {
      return AU
    }

    function JU() {
      return {
        ...OU
      }
    }
    FU.m.subscribe("gameJoined", (() => {
      pU() && (OU.maxMs = 0, AU = {
        atJoin: JU(),
        joinedMs: performance.now()
      })
    }))
  },
  44486: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => oU,
      f: () => EU,
      h: () => RU,
      i: () => HU,
      j: () => LU
    });
    var nU = eU(843),
      FU = eU(113);
    const OU = new(eU(41657).c)(new URL(eU.p + eU.u(3), eU.b), {
      name: "blockIconWorker",
      type: "module"
    });
    var pU = eU(1167),
      KU = eU(3102),
      TU = eU(39093);
    const wU = 1e4,
      qU = 3e4;
    let uU = null,
      AU = null,
      lU = null,
      JU = !1,
      WU = 0;
    const aU = new Map;
    let zU = null;
    const fU = new Map,
      tU = new Map;

    function HU(UU) {
      const jU = new Promise(((jU, eU) => {
        const nU = new Image;
        nU.crossOrigin = "anonymous", nU.fetchPriority = "high", nU.onload = () => {
          jU(nU)
        }, nU.onerror = () => {
          eU(new Error(`A block icon's texture did not load: ${UU.slice(0,100)}`))
        }, nU.src = UU
      }));
      return (0, KU.f)(jU)
    }

    function DU(UU) {
      var jU, eU;
      JU || console.warn(`[blockIconWorker] block icons draw on the page, as the worker ${UU}`), JU = !0, null === (jU = uU) || void 0 === jU || jU.terminate(), uU = null, AU = null, fU.clear(), tU.clear();
      for (const nU of aU.values()) nU(null);
      aU.clear(), null === (eU = zU) || void 0 === eU || eU()
    }

    function RU() {
      return null !== AU
    }

    function LU() {
      return (0, TU.g)(), lU ??= async function() {
        if ("undefined" === typeof Worker || "undefined" === typeof OffscreenCanvas || "undefined" === typeof createImageBitmap) return;
        if ("page" === nU.c.ios_icon_worker_v1 && (0, FU.isWebKit)()) return;
        try {
          uU = await async function() {
            return await OU.ready(), OU.start()
          }()
        } catch (KU) {
          return void DU(`did not start (${String(KU)})`)
        }
        let UU = () => {};
        const jU = new Promise((jU => {
          UU = jU
        }));
        uU.onmessage = jU => {
          let {
            data: eU
          } = jU;
          if ("started" === eU.type) AU = uU, (0, TU.j)(), UU();
          else if ("failed" === eU.type) DU(`failed a draw (${eU.message})`);
          else {
            var nU;
            const UU = aU.get(eU.id);
            UU && ((0, TU.m)(), UU(eU.url), aU.delete(eU.id)), null === (nU = zU) || void 0 === nU || nU()
          }
        }, uU.onerror = jU => {
          jU.preventDefault(), DU(`stopped (${jU.message||"its script did not load or run"})`), UU()
        };
        const eU = `did not start in ${qU/1e3} s`;
        await (0, pU.j)(jU, qU, eU).catch((() => {
          DU(eU)
        }))
      }(), lU
    }

    function SU() {
      if (null !== zU || 0 === aU.size) return;
      const UU = new Promise((UU => {
          zU = UU
        })),
        jU = `did not answer in ${wU/1e3} s`;
      (0, pU.j)(UU, wU, jU).then((() => {
        zU = null, SU()
      }), (() => {
        zU = null, DU(jU)
      }))
    }

    function cU(UU, jU) {
      let eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      UU.postMessage(jU, eU)
    }

    function NU(UU, jU, eU, nU) {
      let FU = jU.get(eU);
      return void 0 === FU && (FU = nU().then((async jU => {
        let {
          image: eU,
          request: nU
        } = jU;
        try {
          const jU = await createImageBitmap(eU);
          cU(UU, nU(jU), [jU])
        } catch (FU) {
          DU(`could not take an image (${String(FU)})`)
        }
      })), FU.catch((() => {
        jU.get(eU) === FU && jU.delete(eU)
      })), jU.set(eU, FU)), FU
    }
    async function XU(UU, jU) {
      LU();
      const eU = AU;
      if (null === eU) return null;
      if (await UU(eU), AU !== eU) return null;
      const nU = ++WU;
      return new Promise((UU => {
        aU.set(nU, UU), cU(eU, jU(nU)), SU()
      }))
    }

    function oU(UU, jU, eU) {
      return XU((jU => Promise.all([UU.top, UU.left, UU.right].map((UU => function(UU, jU) {
        return NU(UU, fU, jU, (async () => ({
          image: await HU(jU),
          request: UU => ({
            type: "texture",
            url: jU,
            bitmap: UU
          })
        })))
      }(jU, UU))))), (nU => ({
        type: "draw",
        id: nU,
        ...UU,
        size: jU,
        outlineWidth: eU
      })))
    }

    function EU(UU, jU, eU, nU) {
      return XU((eU => function(UU, jU, eU) {
        return NU(UU, tU, jU, (async () => {
          const {
            texture: UU,
            ...nU
          } = await eU();
          return {
            image: await HU(UU),
            request: UU => ({
              type: "model",
              name: jU,
              bitmap: UU,
              geometry: nU
            })
          }
        }))
      }(eU, UU, jU)), (jU => ({
        type: "drawModel",
        id: jU,
        name: UU,
        size: eU,
        outlineWidth: nU
      })))
    }
  },
  44471: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => nU,
      h: () => FU
    });
    const nU = 100;
    class FU {
      constructor() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        this.shown = 0, this.lastReadAt = 0, this.breakingSince = 0, this.lastBreakingAt = Number.NEGATIVE_INFINITY, this.settleMs = void 0, this.settleMs = UU
      }
      read(UU, jU, eU) {
        const nU = Math.max(this.lastReadAt, this.lastBreakingAt + 200),
          FU = Math.max(0, this.shown - Math.max(0, UU - nU) / 1500);
        if (jU) {
          UU - this.lastBreakingAt > 200 && (this.breakingSince = UU), this.lastBreakingAt = UU;
          const jU = Math.min(1, Math.max(0, eU));
          this.shown = UU - this.breakingSince < this.settleMs ? Math.min(FU, jU) : jU
        } else this.shown = FU;
        return this.lastReadAt = UU, this.shown
      }
      reset() {
        this.shown = 0, this.lastBreakingAt = Number.NEGATIVE_INFINITY
      }
    }
  },
  12889: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => FU
    });
    var nU = eU(1595);

    function FU(UU, jU) {
      var eU, FU;
      try {
        const eU = (0, nU.c)();
        if ("function" === typeof eU) {
          const nU = new eU(UU, jU);
          if (nU.type === UU) return nU
        }
      } catch {}
      const OU = document.createEvent("Event");
      return OU.initEvent(UU, null !== (eU = null === jU || void 0 === jU ? void 0 : jU.bubbles) && void 0 !== eU && eU, null !== (FU = null === jU || void 0 === jU ? void 0 : jU.cancelable) && void 0 !== FU && FU), OU
    }
  },
  44461: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      attachPlayGameSources: () => cF,
      playGameSources: () => SF
    });
    var nU = eU(2690),
      FU = eU(42910),
      OU = eU(7950),
      pU = eU(41950),
      KU = eU(44430),
      TU = eU(4354),
      wU = eU(2719);

    function qU(UU) {
      return (0, TU.g)(wU.e.get("_spectatorHud"), UU, wU.e.get(UU))
    }
    var uU = eU(22),
      AU = eU(2729);
    const lU = (0, AU.l)((function() {
        var UU, jU, eU, nU;
        return {
          health: null !== (UU = qU("_health")) && void 0 !== UU ? UU : null,
          maxHealth: null !== (jU = qU("_totalMaxHealth")) && void 0 !== jU ? jU : null,
          shield: null !== (eU = qU("_shield")) && void 0 !== eU ? eU : null,
          maxShield: null !== (nU = qU("maxShield")) && void 0 !== nU ? nU : null
        }
      }), [], (0, AU.h)("_health", "_totalMaxHealth", "_shield", "maxShield", "_spectatorHud")),
      JU = [{
        canFly: !1,
        flying: !1
      }, {
        canFly: !1,
        flying: !0
      }, {
        canFly: !0,
        flying: !1
      }, {
        canFly: !0,
        flying: !0
      }];

    function WU(UU, jU) {
      return JU[(UU ? 2 : 0) + (jU ? 1 : 0)]
    }
    const aU = (0, AU.l)((function() {
      var UU;
      return null !== (UU = qU("_aura")) && void 0 !== UU ? UU : null
    }), [], (0, AU.h)("_aura", "_spectatorHud"));
    const zU = (0, AU.d)("chatRemoved");
    class fU {
      constructor() {
        this.shown = null, this.needed = null, this.neededSince = 0
      }
      update(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
        const eU = this.shown;
        return UU !== this.needed && (this.needed = UU, this.neededSince = jU, null === UU && (this.shown = null)), this.shown !== this.needed && jU - this.neededSince > 200 && (this.shown = this.needed), this.shown !== eU
      }
    }

    function tU(UU) {
      return [{
        translationKey: `touchKeys:${UU}`
      }]
    }
    const HU = {
      open: tU("open"),
      close: tU("close"),
      milk: tU("milk"),
      shear: tU("shear"),
      tame: tU("tame"),
      feed: tU("feed"),
      ride: tU("ride")
    };
    var DU = eU(7970),
      RU = eU(7964),
      LU = eU(44159),
      SU = eU(44180),
      cU = eU(44465),
      NU = eU(44174);
    (0, NU.k)(DU.oc.Chat, (UU => {
      if (UU.payloadKind !== RU.Bc.Msgpack) return;
      const jU = function(UU) {
        if (null === UU || "object" !== typeof UU || !("content" in UU)) return null;
        const {
          chatMsgId: jU,
          worldCodeLineId: eU,
          content: nU,
          chatterEId: FU,
          chatterObjectsToReplay: OU,
          worldCodeOutput: pU
        } = UU;
        return {
          serverChatMsgId: null !== jU && void 0 !== jU ? jU : void 0,
          worldCodeLineId: null !== eU && void 0 !== eU ? eU : void 0,
          content: nU,
          chatterEId: void 0 === FU || null === FU ? void 0 : String(FU),
          chatterObjectsToReplay: OU,
          worldCodeOutput: null !== pU && void 0 !== pU ? pU : void 0
        }
      }((0, LU.c)(UU.payload));
      null !== jU && uU.m.Au("chat", jU, !0)
    })), (0, NU.k)(DU.oc.ChatRemoved, (UU => {
      if (UU.payloadKind === RU.Bc.Msgpack) {
        const {
          chatMsgId: jU
        } = (0, LU.c)(UU.payload);
        uU.m.Au("chatRemoved", jU, !0)
      }
    }));
    const XU = {
      chatReceived: (oU = function(UU) {
        var jU, eU, nU;
        return {
          id: UU,
          name: null !== (jU = cU.f.getName(UU)) && void 0 !== jU ? jU : null,
          local: (0, SU.e)() === UU,
          profileEffect: null !== (eU = null === (nU = (0, cU.g)(UU)) || void 0 === nU ? void 0 : nU.profileEffect) && void 0 !== eU ? eU : null
        }
      }, {
        watch: UU => (0, uU.q)("chat", (jU => {
          let {
            serverChatMsgId: eU,
            worldCodeLineId: nU,
            content: FU,
            chatterEId: OU,
            chatterObjectsToReplay: pU,
            worldCodeOutput: KU
          } = jU;
          null !== KU && void 0 !== KU && KU.consoleOnly || UU({
            serverChatMsgId: null !== eU && void 0 !== eU ? eU : null,
            worldCodeLineId: null !== nU && void 0 !== nU ? nU : null,
            content: FU,
            author: OU ? oU(OU) : null,
            hiddenFromReplay: !0 === pU
          })
        }))
      }),
      chatRemoved: zU
    };
    var oU;
    const EU = {
      sendChatMessage(UU) {
        var jU, eU;
        let {
          DK: nU,
          channelName: FU
        } = UU;
        return null !== (jU = null === (eU = (0, pU.i)()) || void 0 === eU ? void 0 : eU.clientApi.sendChat(nU, FU)) && void 0 !== jU && jU
      }
    };
    var BU = eU(938),
      ZU = eU(44134),
      rU = eU(2641);
    const YU = [0, 0, 0],
      IU = {
        codeBlockClickable(UU) {
          var jU;
          const eU = (0, pU.i)();
          if (null === eU || void 0 === eU || !eU.isSessionLive) return !1;
          const nU = eU.api;
          if (0 !== (ZU.u.playerFlags(nU.apiView, 0) & ZU.Ld.Crouching)) return !1;
          const FU = nU.queries.directorEntity(nU.localId) >= ZU.rb.BYTES ? nU.memoryData(nU.scratch(), ZU.rb.BYTES, 8, "the local player's DirectorEntity") : null;
          if (null === FU) return !1;
          for (let OU = 0; OU < 3; OU++) YU[OU] = ZU.rb.feet(FU, 0, OU);
          return YU[1] += ZU.rb.eyeHeight(FU, 0),
            function(UU, jU, eU) {
              return (0, rU.j)(UU, jU) < eU
            }(YU, UU, null !== (jU = wU.e.get("blockReach")) && void 0 !== jU ? jU : BU.g.ql)
        }
      },
      GU = {
        clickCodeBlock(UU) {
          var jU;
          null === (jU = (0, pU.i)()) || void 0 === jU || jU.clickCodeBlock(UU)
        }
      };
    var hU = eU(44145),
      VU = eU(44469),
      yU = eU(789);
    const iU = ["description", "label"];
    var gU = eU(7942),
      QU = eU(44153),
      CU = eU(44141),
      mU = eU(44155);

    function kU(UU) {
      if (null === UU) return null;
      const jU = [];
      for (const eU of UU) {
        const UU = Object.keys(eU)[0];
        if ("mj" === UU) {
          const {
            str: UU,
            style: nU,
            clickableUrl: FU
          } = eU.mj, OU = Object.keys(UU)[0], pU = UU[OU];
          "string" !== OU && "styledEntityName" !== OU && "styledTranslatedText" !== OU || jU.push({
            str: pU,
            style: nU,
            clickableUrl: FU
          })
        } else jU.push(eU[UU])
      }
      return jU
    }
    const sU = {
      screenPos(UU) {
        var jU, eU;
        return null !== (jU = null === (eU = (0, pU.i)()) || void 0 === eU ? void 0 : eU.renderFrame.projectWorldPosToScreenPos(UU)) && void 0 !== jU ? jU : {
          x: 0,
          y: 0
        }
      }
    };
    let bU = !1;

    function MU() {
      bU || (bU = !0, (0, NU.k)(DU.oc.ProgressBarUpdate, (UU => {
        const jU = (0, mU.g)(UU);
        (0, mU.c)(jU) && uU.m.Au("progressBarUpdate", jU, !0)
      })), (0, NU.k)(QU.v, (UU => {
        const jU = (0, mU.f)(QU.v, UU);
        jU && uU.m.Au("middleScreenBarInitiate", {
          duration: jU.YO,
          IO: jU.IO,
          horizBarRemOffset: jU.GO
        }, !0)
      })), (0, NU.k)(DU.oc.RemoveMiddleScreenBar, (() => {
        uU.m.Au("middleScreenBarRemove")
      })), (0, NU.k)(QU.Y, (UU => {
        const jU = (0, mU.f)(QU.Y, UU);
        if (jU) {
          var eU;
          const UU = jU.FU ? null === (eU = (0, pU.i)()) || void 0 === eU ? void 0 : eU.renderFrame.projectDirectionToScreenPos(jU.FU) : void 0;
          uU.m.Au("sendHitmarker", {
            nU: jU.nU,
            screenPos: UU
          }, !0)
        }
      })), (0, NU.k)(QU.ab, (UU => {
        const jU = (0, mU.f)(QU.ab, UU);
        if (jU) {
          const {
            id: UU,
            position: eU,
            style: nU,
            Op: FU,
            Kp: OU
          } = jU;
          uU.m.Au("setDirectionArrow", {
            id: UU,
            position: eU,
            style: nU,
            text: kU(FU),
            Kp: OU
          }, !0)
        }
      })), (0, NU.k)(QU.f, (UU => {
        const jU = (0, mU.f)(QU.f, UU);
        jU && uU.m.Au("clearDirectionArrow", {
          id: jU.id
        }, !0)
      })), (0, NU.k)(QU.o, (UU => {
        const jU = (0, mU.f)(QU.o, UU);
        jU && uU.m.Au("flyingMiddleMessage", {
          content: kU(jU.Cj),
          sj: jU.sj,
          bj: jU.bj
        }, !0)
      })), (0, NU.k)(DU.oc.WorldVariation, (UU => {
        const jU = (0, mU.g)(UU);
        if ("string" === typeof jU) {
          const UU = jU === yU.f ? null : {
            message: `Currently loaded as variation: ${jU}`,
            type: "Warning"
          };
          uU.m.Au("showPermanentBottomMessage", UU, !0)
        }
      })), (0, NU.k)(QU.C, (UU => {
        const jU = (0, mU.f)(QU.C, UU);
        jU && function(UU, jU) {
          const {
            type: eU,
            params: nU
          } = function(UU) {
            const jU = UU.type;
            return {
              type: jU,
              params: UU[jU]
            }
          }(jU), FU = {
            ...nU
          };
          for (const OU of iU) FU[OU] && (FU[OU] = kU(FU[OU]));
          gU.d.queueQTE(UU, eU, FU).getResult().then((jU => {
            var eU;
            "boolean" === typeof jU && (null === (eU = (0, pU.i)()) || void 0 === eU || eU.send(CU.b.QteResponse, {
              qteId: UU,
              qteResponse: jU
            }))
          }))
        }(jU.id, jU.Mj)
      })), (0, NU.k)(QU.P, (UU => {
        const jU = (0, mU.f)(QU.P, UU);
        "number" === typeof jU && gU.d.cancelQTE(jU)
      })), (0, NU.f)((() => {
        gU.d.reset()
      })), (0, NU.h)((() => {
        gU.d.reset()
      })), (0, NU.k)(DU.oc.EditItemCraftingRecipes, (UU => {
        const jU = (0, mU.g)(UU);
        (0, mU.c)(jU) && uU.m.Au("craftingRecipesEdited", {
          itemName: jU.craftingRecipeItemName,
          recipesForItem: jU.recipesForItem
        })
      })), (0, NU.k)(QU.L, (UU => {
        const jU = (0, mU.f)(QU.L, UU);
        jU && uU.m.Au("craftingRecipesEdited", {
          itemName: jU.UU,
          recipesForItem: []
        })
      })))
    }
    var xU = eU(15);
    const vU = [{
      allowed: !1,
      movesFly: !1
    }, {
      allowed: !1,
      movesFly: !0
    }, {
      allowed: !0,
      movesFly: !1
    }, {
      allowed: !0,
      movesFly: !0
    }];

    function PU(UU) {
      return ZU.u.playerFlags(UU.api.apiView, 0)
    }
    const dU = {
        freeCamera: (0, SU.b)((UU => () => {
          const jU = UU.isSessionLive && 0 !== (PU(UU) & ZU.Ld.FreeCamMoves),
            eU = UU.freeCameraAllowed() && null === xU.e.get("scriptedCameraFacing");
          return vU[(eU ? 2 : 0) + (jU ? 1 : 0)]
        }), vU[0], (UU => (0, OU.v)(UU)))
      },
      Uj = {
        setFreeCameraMovesFly: UU => {
          var jU;
          null === (jU = (0, pU.i)()) || void 0 === jU || jU.setFreeCameraMovesFly(UU)
        }
      },
      jj = {
        freeCameraPos: () => {
          const UU = (0, pU.i)();
          return null !== UU && void 0 !== UU && UU.isSessionLive && UU.renderFrame.hasView && 0 !== (PU(UU) & ZU.Ld.FreeCam) ? UU.renderFrame.cameraPosition : null
        }
      };
    var ej = eU(2656);
    let nj = !1,
      Fj = !1;

    function Oj() {
      const UU = (0, pU.i)();
      if (null === UU || void 0 === UU || !UU.isSessionLive) return void(nj = !1);
      const jU = 0 !== (ZU.u.playerFlags(UU.api.apiView, 0) & ZU.Ld.FreeCam);
      jU !== nj && (nj = jU, function(UU) {
        var jU, eU;
        const nU = (0, ej.o)(null !== (jU = null === (eU = ej.x.toggleFreeCam) || void 0 === eU ? void 0 : eU[0]) && void 0 !== jU ? jU : null);
        uU.m.Au("showBottomMessage", {
          message: `Free Camera ${UU?"Enabled":"Disabled"}${nU?` - Press ${nU} to toggle`:""}`,
          timeoutLength: 2e3,
          type: "Warning"
        })
      }(jU))
    }
    var pj = eU(474),
      Kj = eU(9937);
    var Tj = eU(44471),
      wj = eU(44473),
      qj = eU(44178);
    const uj = {
      interactPrompt: null,
      blockText: null,
      neededTool: null
    };
    let Aj = "off";

    function lj(UU) {
      var jU;
      return null === UU ? null : {
        label: null !== (jU = (0, wj.b)(UU, "interactionPrompt")) && void 0 !== jU ? jU : null
      }
    }
    const Jj = new Map([
      [ZU.Ac.Open, {
        label: HU.open
      }],
      [ZU.Ac.Close, {
        label: HU.close
      }],
      [ZU.Ac.Milk, {
        label: HU.milk
      }],
      [ZU.Ac.Shear, {
        label: HU.shear
      }],
      [ZU.Ac.Tame, {
        label: HU.tame
      }],
      [ZU.Ac.Feed, {
        label: HU.feed
      }],
      [ZU.Ac.Ride, {
        label: HU.ride
      }]
    ]);
    class Wj {
      constructor() {
        this.target = uj, this.Qq = ZU.fd, this.optionName = null, this.pickaxe = new fU
      }
      read(UU) {
        var jU;
        const eU = ZU.u.targetBlockId(UU.api.apiView, 0);
        eU !== this.Qq && (this.Qq = eU, this.optionName = eU === ZU.fd ? null : `${UU.tables.getMetaInfo(eU).rootName}CrosshairText`);
        const nU = null === this.optionName ? null : null !== (jU = UU.tables.getClientOption(this.optionName)) && void 0 !== jU ? jU : null;
        this.pickaxe.update(function(UU, jU) {
          var eU, nU, FU;
          if (0 === (ZU.u.playerFlags(UU.api.apiView, 0) & ZU.Ld.Breaking) || jU === ZU.fd || 0 === jU) return null;
          const {
            tables: OU
          } = UU;
          if (!0 === OU.getClientOption("creative")) return null;
          const pU = OU.nameOfId(jU),
            KU = null === (eU = UU.items.held()) || void 0 === eU ? void 0 : eU.name,
            TU = null !== (nU = OU.getItemStat(pU, "harvestLevel")) && void 0 !== nU ? nU : 0;
          return (0, pj.Fc)({
            blockHarvestType: OU.getDefaultItemStat(pU, "harvestType"),
            blockHarvestLevel: OU.getDefaultItemStat(pU, "harvestLevel"),
            harvestLevel: TU,
            heldToolType: void 0 === KU ? void 0 : OU.getDefaultItemStat(KU, "harvests"),
            heldToolLevel: void 0 === KU ? void 0 : OU.getDefaultItemStat(KU, "level")
          }) && null !== (FU = Kj.t[TU]) && void 0 !== FU ? FU : null
        }(UU, eU)), UU.watchPromptPick(Aj);
        const FU = "touch" === Aj ? function(UU) {
          var jU;
          const eU = UU.interactLabel;
          return eU === ZU.Ac.Entity ? lj(UU.promptEntity) : eU === ZU.Ac.TameWith ? {
            label: (nU = UU.tables.nameOfId(UU.interactIcon), [{
              translationKey: "touchKeys:tameWith"
            }, " ", {
              icon: nU
            }])
          } : null !== (jU = Jj.get(eU)) && void 0 !== jU ? jU : null;
          var nU
        }(UU) : lj(UU.promptEntity);
        return this.target = (0, AU.n)(this.target, {
          interactPrompt: FU,
          blockText: nU,
          neededTool: this.pickaxe.shown
        }), this.target
      }
    }
    let aj = null;
    const zj = {
        current: () => {
          var UU, jU;
          return null !== (UU = null === (jU = aj) || void 0 === jU ? void 0 : jU.target) && void 0 !== UU ? UU : uj
        },
        watch: UU => {
          let jU = null;
          const eU = (0, SU.h)((eU => {
            const nU = new Wj;
            jU = nU, aj = nU;
            let FU = nU.read(eU);
            UU(FU);
            const pU = (0, OU.x)((() => {
              const jU = nU.read(eU);
              jU !== FU && (FU = jU, UU(jU))
            }));
            return () => {
              pU(), eU.watchPromptPick("off")
            }
          }));
          return () => {
            eU(), aj === jU && (aj = null)
          }
        }
      },
      fj = new Tj.h(Tj.d);
    const tj = {
        health: lU,
        aura: aU,
        hotbar: qj.c.states.hotbar,
        heldItemAim: qj.c.states.heldItemAim,
        crouching: (0, SU.b)((UU => function(UU) {
          const jU = () => 0 !== (ZU.u.playerFlags(UU.apiView, 0) & ZU.Ld.Crouching);
          return {
            current: jU,
            watch(UU) {
              let eU = jU();
              return (0, OU.v)((() => {
                const nU = jU();
                nU !== eU && (eU = nU, UU(nU))
              }))
            }
          }
        }(UU.api).current), !1, (UU => (0, OU.v)(UU))),
        flight: (0, SU.b)((UU => () => function(UU) {
          const jU = ZU.u.playerFlags(UU.apiView, 0);
          return WU(0 !== (jU & ZU.Ld.CanFly), 0 !== (jU & ZU.Ld.Flying))
        }(UU.api)), WU(!1, !1), (UU => (0, OU.v)(UU))),
        gliderBoostFuel: (0, SU.b)((UU => () => ZU.u.gliderBoostFuel(UU.api.apiView, 0)), 0, (UU => (0, OU.v)(UU))),
        crosshairTarget: zj
      },
      Hj = {
        hotbarSlotRequested: qj.c.events.hotbarSlotRequested,
        hotbarScrolled: qj.c.events.hotbarScrolled,
        numberKeyPressed: qj.c.events.numberKeyPressed,
        shotDamageToShow: (Dj = UU => !0 === (0, wj.b)(UU, "showDamageAmounts"), {
          watch: UU => (0, uU.q)("shotPlayer", (jU => {
            let {
              playerId: eU,
              damage: nU,
              wasCrit: FU,
              distance: OU
            } = jU;
            Dj(eU) && UU({
              damage: nU,
              wasCrit: FU,
              distance: OU
            })
          }))
        })
      };
    var Dj;
    const Rj = {
        selectHotbarSlot: qj.c.commands.selectHotbarSlot,
        setCrosshairInteractPrompt: UU => {
          Aj = UU
        }
      },
      Lj = {
        momentumFrac: function() {
          var UU, jU, eU;
          const nU = (0, pU.i)(),
            FU = null === nU || void 0 === nU || null === (UU = nU.items.held()) || void 0 === UU || null === (jU = UU.attributes) || void 0 === jU || null === (eU = jU.customAttributes) || void 0 === eU ? void 0 : eU.enchantments;
          if (null === nU || null === FU || void 0 === FU || !FU.Momentum) return fj.reset(), 0;
          const OU = nU.api.apiView,
            KU = 0 !== (ZU.u.playerFlags(OU, 0) & ZU.Ld.Breaking);
          return fj.read(performance.now(), KU, ZU.u.momentumFrac(OU, 0))
        }
      };
    var Sj = eU(44139);
    const cj = {
      lobbyManage(UU) {
        var jU;
        null === (jU = (0, pU.i)()) || void 0 === jU || jU.send(CU.b.LobbyManage, UU)
      }
    };
    var Nj = eU(811),
      Xj = eU(42220),
      oj = eU(12975),
      Ej = eU(2228),
      Bj = eU(4301),
      Zj = eU(7974);
    let rj = !1;

    function Yj(UU) {
      rj = UU
    }

    function Ij() {
      "inGame" !== xU.e.get("gameState") || (0, Ej.s)() || uU.m.Au("ctrlCrouchWithoutFullscreen")
    }
    let Gj = !1;
    const hj = {
        OpenEmoteWheel: () => {
          Yj(!0), Gj = !0, queueMicrotask((() => {
            Gj && (Gj = !1, uU.m.Au("requestEmoteWheelHoldOpen"))
          }))
        },
        ToggleFullCoordinateOverlay: () => {
          uU.m.Au("toggleFullCoordinateOverlay")
        },
        KeyYPressed: () => {
          (0, Xj.d)() || uU.m.Au("YKeyPressed")
        },
        KeyXPressed: () => {
          (0, Xj.d)() || uU.m.Au("XKeyPressed")
        },
        CtrlCrouch: Ij,
        "primary-fire": () => {
          uU.m.Au("mouseState", {
            yq: Nj.b.DownFirePrimary,
            isDown: !0
          })
        },
        "alt-fire": () => {
          uU.m.Au("mouseState", {
            yq: Nj.b.DownFireSecondary,
            isDown: !0
          })
        },
        TouchHold: () => {
          uU.m.Au("mouseState", {
            yq: Nj.b.TouchDownLong,
            isDown: !0
          })
        }
      },
      Vj = {
        OpenEmoteWheel: () => {
          Yj(!1), Gj ? (Gj = !1, (0, oj.b)() || uU.m.Au("requestEmoteWheelHoldOpen")) : uU.m.Au("requestEmoteWheelHoldRelease")
        },
        CtrlCrouch: Ij,
        "primary-fire": () => {
          uU.m.Au("mouseState", {
            yq: Nj.b.UpFirePrimary,
            isDown: !1
          })
        },
        "alt-fire": () => {
          uU.m.Au("mouseState", {
            yq: Nj.b.UpFireSecondary,
            isDown: !1
          })
        },
        TouchDig: () => {
          uU.m.Au("mouseState", {
            yq: Nj.b.UpFirePrimary,
            isDown: !1
          })
        }
      };
    let yj = !1;

    function ij() {
      yj || (yj = !0, (0, Zj.h)((UU => {
        if ((0, FU.d)()) return;
        const jU = (0, Zj.g)(UU) ? "primary-fire" : UU.action;
        var eU;
        if (UU.down) {
          if (0 === (UU.flags & Bj.d.Synthetic)) {
            var nU;
            null === (nU = hj[jU]) || void 0 === nU || nU.call(hj)
          }
        } else null === (eU = Vj[jU]) || void 0 === eU || eU.call(Vj)
      })))
    }
    var gj = eU(460),
      Qj = eU(1414),
      Cj = eU(113),
      mj = eU(4388),
      kj = eU(32),
      sj = eU(44302),
      bj = eU(44476),
      Mj = eU(1827),
      xj = eU(4327);
    let vj = !1;
    const Pj = {
      sendCodeCollab(UU) {
        var jU;
        null === (jU = (0, pU.i)()) || void 0 === jU || jU.send(CU.b.CodeCollab, (0, CU.r)(UU), (0, xj.h)(UU))
      }
    };
    var dj = eU(12860),
      Ue = eU(12889);
    let je = null,
      ee = !1,
      ne = null;

    function Fe() {
      return "inGame" === xU.e.get("gameState") && !(0, Xj.d)()
    }
    const Oe = {
        OpenInventory: UU => {
          (0, Ej.L)(UU, "inventory", (0, Sj.l)())
        },
        OpenShop: UU => {
          je && Fe() && (0, Ej.Q)(UU, gj.q.SHOP, !je.shopIsEmpty(wU.e.get("shopInfo")))
        },
        OpenLobbyLeaderboard: UU => {
          var jU, eU;
          Fe() && (0, Ej.T)(UU, (0, dj.d)({
            lobbyLeaderboardInfo: wU.e.get("lobbyLeaderboardInfo"),
            lobbyManage: wU.e.get("lobbyManage")
          }), null !== (jU = null === (eU = je) || void 0 === eU ? void 0 : eU.getClientGameLeaderboardKey()) && void 0 !== jU ? jU : null)
        },
        OpenTasksAndLeaderboard: UU => {
          var jU;
          const eU = null === (jU = je) || void 0 === jU ? void 0 : jU.getClientGameMapKey();
          eU ? (0, Ej.W)(UU, !0, eU) : (0, Ej.L)(UU, "retentionFeatures", !(!wU.e.get("_tasks") && !wU.e.get("_availableLeaderboards")))
        },
        OpenInviteLink: mj.f,
        OpenCodeEditor: UU => {
          Fe() && function(UU) {
            const jU = (0, pU.i)(),
              eU = null !== jU && void 0 !== jU && jU.isSessionLive ? jU.api : null,
              nU = eU ? eU.jR(eU.localId) : null;
            (0, Ej.X)(UU, null !== nU && (0, xj.e)((0, Mj.d)()), (() => {
              (0, xj.p)(nU, "key")
            }))
          }(UU)
        },
        HideUi: () => {
          uU.m.Au("showUi", !1)
        }
      },
      pe = {
        HideUi: () => {
          uU.m.Au("showUi", !0)
        }
      };

    function Ke() {
      ee || (ee = !0, eU.e(225).then((() => eU(66214))).then((UU => {
        je = UU
      }), (UU => {
        console.error("[bloxd-wasm-client] the menu keys' checks did not load", UU)
      })), (0, sj.x)((UU => {
        UU || !(0, sj.j)() || (0, Cj.isMobile)() || !kj.g.getItem("disableFullscreen") || (0, Ej.s)() || (Qj.d.openEscMenu(), (0, bj.h)())
      })), (0, Zj.h)((UU => {
        let {
          action: jU,
          down: eU,
          press: nU
        } = UU;
        var OU, pU;
        (0, FU.d)() || (eU ? null === (OU = Oe[jU]) || void 0 === OU || OU.call(Oe, function(UU) {
          var jU;
          if (0 === UU || (null === (jU = ne) || void 0 === jU ? void 0 : jU.press) !== UU) {
            const jU = {
              press: UU,
              event: (0, Ue.d)("inputAction")
            };
            ne = jU, queueMicrotask((() => {
              ne === jU && (ne = null)
            }))
          }
          return ne.event
        }(nU)) : null === (pU = pe[jU]) || void 0 === pU || pU.call(pe))
      })))
    }

    function Te(UU) {
      let {
        taskId: jU,
        progress: eU
      } = UU;
      const nU = wU.e.get("_tasks");
      null !== nU && void 0 !== nU && nU[jU] && wU.e.apply({
        _tasks: {
          ...nU,
          [jU]: {
            ...nU[jU],
            progress: eU
          }
        }
      })
    }
    uU.m.subscribe("clientTaskProgress", (UU => {
      Te(UU)
    }));
    var we = eU(448),
      qe = eU(127),
      ue = eU(1812),
      Ae = eU(2037),
      le = eU(42199);
    var Je = eU(1853),
      We = eU(1600);
    const ae = new Map;

    function ze() {
      uU.m.Au("clearUiRequests");
      for (const UU of ae.values()) UU.tearDownNotification();
      ae.clear()
    }
    const fe = {
      completeTask(UU) {
        var jU;
        null === (jU = (0, pU.i)()) || void 0 === jU || jU.send(CU.b.CompleteTask, (0, CU.v)(UU))
      },
      setServerCookie(UU) {
        var jU;
        let {
          key: eU,
          value: nU
        } = UU;
        null === (jU = (0, pU.i)()) || void 0 === jU || jU.send(CU.b.GeneralCookieSet, (0, CU.J)({
          Ip: eU,
          Gp: nU
        }))
      },
      achievementRequest(UU) {
        var jU;
        null === (jU = (0, pU.i)()) || void 0 === jU || jU.send(CU.b.AchievementRequest, (0, CU.d)(JSON.stringify(UU)))
      },
      answerUiRequest(UU) {
        var jU;
        let {
          id: eU,
          accepted: nU
        } = UU;
        null === (jU = (0, pU.i)()) || void 0 === jU || jU.send(CU.b.UiRequestResp, (0, CU.hb)({
          gp: eU,
          Qp: nU,
          Cp: 5
        }))
      },
      chooseRewardedAd(UU) {
        var jU;
        let {
          id: eU,
          accepted: nU
        } = UU;
        null === (jU = (0, pU.i)()) || void 0 === jU || jU.send(CU.b.UiRequestResponded, (0, CU.db)({
          id: eU,
          accepted: nU
        }))
      },
      answerCreatorPurchase(UU) {
        var jU;
        null === (jU = (0, pU.i)()) || void 0 === jU || jU.send(CU.b.CreatorPurchaseAnswer, (0, CU.y)(UU))
      },
      requestLeaderboard(UU) {
        var jU;
        let {
          category: eU,
          timeframe: nU,
          seeTop: FU
        } = UU;
        null === (jU = (0, pU.i)()) || void 0 === jU || jU.send(CU.b.LeaderboardRequest, {
          category: eU,
          timeframe: nU,
          seeTop: FU
        })
      }
    };
    let te = !1;

    function He() {
      te || (te = !0, (0, NU.k)(QU.l, (UU => {
        const jU = (0, mU.f)(QU.l, UU);
        "string" === typeof jU && Promise.resolve().then((() => eU(5406))).then((UU => {
          let {
            onCosmeticPackGranted: eU
          } = UU;
          eU(jU)
        }))
      })), (0, NU.k)(QU.$, (UU => {
        const jU = (0, mU.f)(QU.$, UU);
        "number" === typeof jU && uU.m.Au("serverUpdating", Date.now() + jU, !0)
      })), (0, NU.k)(QU.A, (UU => {
        const jU = (0, mU.f)(QU.A, UU);
        if ((0, mU.c)(jU)) {
          const {
            jU: UU,
            eU: eU
          } = jU;
          ! function(UU) {
            let {
              jU: jU,
              eU: eU
            } = UU;
            const nU = null !== jU && void 0 !== jU ? jU : (0, Mj.d)().gameNameWithVariation;
            (0, we.v)(nU) && ((0, le.l)(), (0, ue.lb)((() => {
              console.log("Received matchmaking order from game server to game", jU), (0, xU.m)("inGameReplay"), (0, Ae.navigatePreserveSearch)((0, qe.e)(nU, null !== eU && void 0 !== eU ? eU : void 0))
            }), "video_start"))
          }({
            jU: "string" === typeof UU ? UU : null,
            eU: "string" === typeof eU ? eU : null
          })
        }
      })), (0, NU.k)(DU.oc.NewUiRequest, (UU => {
        const jU = (0, mU.g)(UU);
        (0, mU.c)(jU) && "number" === typeof jU.id && (0, mU.c)(jU.clientParameters) && function(UU, jU) {
          uU.m.Au("newUiRequest", {
            id: UU,
            clientParameters: jU
          }, !0)
        }(jU.id, jU.clientParameters)
      })), (0, NU.k)(QU.T, (UU => {
        const jU = (0, mU.f)(QU.T, UU);
        "number" === typeof jU && function(UU) {
          uU.m.Au("removeUiRequest", UU, !0);
          const jU = ae.get(UU);
          jU && (jU.tearDownNotification(), ae.delete(UU))
        }(jU)
      })), (0, NU.h)(ze), (0, NU.k)(DU.oc.UiRequestPopup, (UU => {
        const jU = (0, mU.g)(UU);
        if ((0, mU.c)(jU) && "number" === typeof jU.id && ("string" === typeof jU.text || (0, mU.c)(jU.text) && "string" === typeof jU.text.translationKey)) {
          const UU = jU.id;
          ! function(UU, jU, eU, FU) {
            const OU = "string" === typeof jU ? {
                translationKey: jU
              } : jU,
              pU = Je.NotificationProvider.showPromptPopup({
                title: OU.translationKey,
                textOpts: {
                  title: (0, We.f)(OU.params, nU.gameBridge.latest("hiddenPlayerNames"))
                },
                confirmText: "general:yes",
                cancelText: "general:no",
                tone: eU ? "destructive" : "default",
                unlockPointerKey: "uiRequestPopup"
              });
            ae.set(UU, pU), pU.getResult().then((jU => {
              ae.delete(UU), "notificationTornDown" !== jU && FU(jU)
            }))
          }(UU, jU.text, !0 === jU.destructive, (jU => {
            fe.answerUiRequest({
              id: UU,
              accepted: jU
            })
          }))
        }
      })), (0, NU.k)(DU.oc.TopRightHelper, (UU => {
        const jU = (0, mU.g)(UU);
        void 0 !== jU && uU.m.Au("TopRightHelper", jU, !0)
      })), (0, NU.k)(DU.oc.TaskProgress, (UU => {
        const jU = (0, mU.g)(UU);
        (0, mU.c)(jU) && "string" === typeof jU.taskId && "number" === typeof jU.progress && Te({
          taskId: jU.taskId,
          progress: jU.progress
        })
      })))
    }
    const De = BU.g.Kl / 2,
      Re = [De, -De, -De, -De, De, De, -De, De],
      Le = [0, 0, 0];

    function Se(UU, jU, eU) {
      for (let nU = 0; nU < UU.length; nU += 2)
        if (UU[nU] === jU && UU[nU + 1] === eU) return !0;
      return !1
    }
    const ce = {
      blocksStandingOn: function() {
        const UU = (0, pU.i)();
        if (null === UU) return [];
        const {
          api: jU,
          chunks: eU,
          tables: nU
        } = UU;
        if (!jU.readPosition(jU.localId, Le)) return [];
        const [FU, OU, KU] = Le, TU = Math.ceil(OU) - 1, wU = [], qU = [];
        for (let pU = 0; pU < Re.length; pU += 2) {
          const UU = FU + Re[pU],
            jU = KU + Re[pU + 1];
          if (Number.isInteger(UU) || Number.isInteger(jU)) continue;
          const OU = Math.floor(UU),
            uU = Math.floor(jU);
          if (Se(qU, OU, uU)) continue;
          const AU = eU.Qq(OU, TU, uU);
          nU.isSolidBlockId(AU) && (qU.push(OU, uU), wU.push(nU.nameOfId(AU)))
        }
        return wU
      },
      dropAhead: function() {
        const UU = (0, pU.i)();
        return null !== UU && 0 !== (ZU.u.playerFlags(UU.api.apiView, 0) & ZU.Ld.DropAhead)
      }
    };
    var Ne = eU(42750),
      Xe = eU(44271),
      oe = eU(39633),
      Ee = eU(44189);
    const Be = new Set(["replayLoad", "replaySave", "replaySaveAs", "replayTimelineZoomIn", "replayTimelineZoomOut"]),
      Ze = new Set(["replaySkipBack", "replaySkipForward", "replaySpeedUp", "replaySpeedDown", "replayRecordKeyframe"]);

    function re() {
      const UU = new Set;
      return {
        add: jU => (UU.add(jU), () => {
          UU.delete(jU)
        }),
        fire() {
          for (const jU of UU) jU()
        }
      }
    }
    const Ye = Object.freeze([]);

    function Ie(UU, jU) {
      let eU, {
        rereads: nU,
        followLocalId: FU
      } = jU;
      const pU = () => (eU = (0, AU.n)(eU, UU()), eU);
      return {
        current: pU,
        watch(UU) {
          const jU = (0, cU.e)((jU => {
            nU(jU) && UU(pU())
          }));
          if (!FU) return jU;
          let eU = (0, SU.e)();
          const KU = (0, OU.x)((() => {
            const jU = (0, SU.e)();
            jU !== eU && (eU = jU, UU(pU()))
          }));
          return () => {
            jU(), KU()
          }
        }
      }
    }
    const Ge = {
        players: Ie((function() {
          const UU = cU.f.ids(),
            jU = {};
          for (const OU of UU) {
            var eU, nU, FU;
            jU[OU] = {
              name: null !== (eU = cU.f.getName(OU)) && void 0 !== eU ? eU : null,
              ranks: null !== (nU = cU.f.getSetting(OU, "ranks")) && void 0 !== nU ? nU : Ye,
              cosmetics: null !== (FU = (0, cU.g)(OU)) && void 0 !== FU ? FU : null
            }
          }
          return {
            ids: UU,
            byId: jU,
            localId: (0, SU.e)()
          }
        }), {
          rereads: UU => "roster" !== UU.kind || UU.members || UU.settings.has("ranks"),
          followLocalId: !0
        }),
        lobbyLeaderboardRows: Ie((function() {
          const UU = {};
          for (const FU of cU.f.ids()) {
            var jU, eU, nU;
            UU[FU] = {
              colour: null !== (jU = cU.f.getSetting(FU, "colorInLobbyLeaderboard")) && void 0 !== jU ? jU : null,
              values: null !== (eU = cU.f.getSetting(FU, "lobbyLeaderboardValues")) && void 0 !== eU ? eU : null,
              tags: null !== (nU = cU.f.getSetting(FU, "lobbyLeaderboardTags")) && void 0 !== nU ? nU : null
            }
          }
          return UU
        }), {
          rereads: function(UU) {
            if ("roster" !== UU.kind) return "reset" === UU.kind;
            const {
              members: jU,
              settings: eU
            } = UU;
            return jU || eU.has("colorInLobbyLeaderboard") || eU.has("lobbyLeaderboardValues") || eU.has("lobbyLeaderboardTags")
          },
          followLocalId: !1
        })
      },
      he = {
        cosmeticsUpdated: {
          watch: UU => (0, cU.e)((jU => {
            if ("cosmetics" !== jU.kind) return;
            const eU = (0, SU.e)();
            UU(jU.updates.map((UU => {
              let {
                Bj: jU,
                Zj: nU,
                rj: FU
              } = UU;
              return {
                local: jU === eU,
                Zj: nU,
                rj: FU
              }
            })))
          }))
        }
      };
    var Ve = eU(5985),
      ye = eU(2427),
      ie = eU(1246),
      ge = eU(44356);
    let Qe = !1,
      Ce = null;
    var me = eU(39423);
    const ke = {
      setShopOpen(UU) {
        var jU;
        null === (jU = (0, pU.i)()) || void 0 === jU || jU.send(CU.b.ShopMenuChanged, (0, CU._)(UU))
      },
      buyShopItem(UU) {
        var jU;
        let {
          categoryKey: eU,
          itemKey: nU,
          userInput: FU
        } = UU;
        null === (jU = (0, pU.i)()) || void 0 === jU || jU.send(CU.b.ItemBought, {
          categoryKey: eU,
          itemKey: nU,
          shopVersion: wU.e.get("_shopVersion"),
          userInput: FU
        })
      },
      saveBedwarsQuickBuy(UU) {
        var jU;
        let {
          pins: eU
        } = UU;
        null === (jU = (0, pU.i)()) || void 0 === jU || jU.clientApi.sendMessageToServer(me.d, {
          bedwarsQuickBuyPins: eU
        })
      }
    };
    let se = !1;
    var be = eU(7849);
    const Me = Bj.x.LookFrozen | Bj.x.ClicksSuppressed;

    function xe(UU, jU) {
      var eU;
      null !== (eU = (0, pU.i)()) && void 0 !== eU && eU.send(UU, jU) || console.warn(`[bloxd-wasm-client] message ${UU} not sent: no live game or the core's command ring is full`)
    }(0, NU.k)(QU.cb, (UU => {
      const jU = (0, mU.f)(QU.cb, UU);
      void 0 !== jU && uU.m.Au("setDiscordReportKey", jU)
    }));
    const ve = {
      ignorePlayer(UU) {
        xe(CU.b.IgnoreUser, (0, CU.L)({
          zq: UU
        }))
      },
      reportPlayer(UU) {
        let {
          playerId: jU,
          chatMsgId: eU,
          contextChatMsgIds: nU,
          policy: FU,
          details: OU
        } = UU;
        xe(CU.b.UserReport, (0, CU.pb)({
          Uq: jU,
          jq: eU,
          policy: FU,
          XK: OU,
          eq: nU
        }))
      },
      reportWorldCodeChat(UU) {
        let {
          chatMsgId: jU,
          policy: eU,
          details: nU
        } = UU;
        xe(CU.b.UserReport, (0, CU.pb)({
          Uq: "",
          jq: jU,
          policy: eU,
          XK: nU,
          eq: []
        }))
      },
      requestDiscordReportKey(UU) {
        xe(CU.b.ReqDiscordReportKey, (0, CU.V)(UU))
      },
      reportLobbyOrGame(UU) {
        let {
          target: jU,
          policy: eU,
          details: nU
        } = UU;
        "customGame" === jU ? xe(CU.b.CustomGameReport, (0, CU.C)({
          policy: eU,
          XK: nU
        })) : xe(CU.b.LobbyReport, (0, CU.P)({
          policy: eU,
          XK: nU
        }))
      },
      updateMyCosmetic(UU) {
        xe(CU.b.UpdateMyCosmetic, (0, CU.ob)(UU))
      },
      holdEmoteWheel(UU) {
        !UU || rj ? (0, be.g)(Me, UU ? Me : 0) : uU.m.Au("requestEmoteWheelHoldRelease")
      }
    };
    var Pe = eU(44483),
      de = eU(9945);
    const Un = [0, 0, 0],
      jn = [0, 0, 0],
      en = [0, 0, 0],
      nn = {
        blockAtViewPoint(UU) {
          let {
            x: jU,
            y: eU
          } = UU;
          const nU = (0, pU.i)();
          if (null === nU || void 0 === nU || !nU.renderFrame.hasView) return null;
          const {
            renderFrame: FU,
            clientApi: OU,
            api: KU
          } = nU;
          let TU = 0;
          return function(UU, jU, eU, nU, FU, OU) {
            const pU = [Math.floor(jU[0]), Math.floor(jU[1]), Math.floor(jU[2])],
              KU = [0, 0, 0],
              TU = [1 / 0, 1 / 0, 1 / 0],
              wU = [1 / 0, 1 / 0, 1 / 0];
            for (let AU = 0; AU < 3; AU++) KU[AU] = Math.sign(eU[AU]), 0 !== KU[AU] && (wU[AU] = Math.abs(1 / eU[AU]), TU[AU] = (pU[AU] + (KU[AU] > 0 ? 1 : 0) - jU[AU]) / eU[AU]);
            let qU = 0,
              uU = Math.abs(eU[0]) > Math.abs(eU[1]) ? 0 : 1;
            for (Math.abs(eU[2]) > Math.abs(eU[uU]) && (uU = 2); qU <= nU;) {
              if (UU(pU[0], pU[1], pU[2])) return FU[0] = pU[0], FU[1] = pU[1], FU[2] = pU[2], OU[0] = 0, OU[1] = 0, OU[2] = 0, OU[uU] = -KU[uU], !0;
              uU = TU[0] < TU[1] ? 0 : 1, TU[2] < TU[uU] && (uU = 2), qU = TU[uU], pU[uU] += KU[uU], TU[uU] += wU[uU]
            }
            return !1
          }(((UU, jU, eU) => (TU = OU.getBlockId(UU, jU, eU), 0 !== TU)), FU.cameraPosition, function(UU, jU, eU, nU) {
            const FU = 2 * jU - 1,
              OU = 1 - 2 * eU,
              pU = UU(0) - FU * UU(3),
              KU = UU(4) - FU * UU(7),
              TU = UU(8) - FU * UU(11),
              wU = UU(1) - OU * UU(3),
              qU = UU(5) - OU * UU(7),
              uU = UU(9) - OU * UU(11);
            nU[0] = KU * uU - TU * qU, nU[1] = TU * wU - pU * uU, nU[2] = pU * qU - KU * wU;
            const AU = nU[0] * UU(3) + nU[1] * UU(7) + nU[2] * UU(11) < 0 ? -1 : 1,
              lU = Math.hypot(nU[0], nU[1], nU[2]) * AU;
            return nU[0] /= lU, nU[1] /= lU, nU[2] /= lU, nU
          }((UU => ZU.u.viewProj(KU.apiView, 0, UU)), jU, eU, Un), 128, jn, en) ? {
            pos: [jn[0], jn[1], jn[2]],
            normal: [en[0], en[1], en[2]],
            name: (0, de.f)(TU)
          } : null
        }
      },
      Fn = {
        setBlockHighlight(UU) {
          var jU;
          null === (jU = (0, pU.i)()) || void 0 === jU || jU.setBlockHighlight(UU)
        }
      };
    var On = eU(2700),
      pn = eU(44486),
      Kn = eU(44343),
      Tn = eU(44491),
      wn = eU(2856),
      qn = eU(966);
    const un = {
        icon: ".EntireInventoryWrapper .InvenBodyRight .InvenItem .DrawnBlockIcon",
        fallbackRem: 4,
        asked: new Set
      },
      An = {
        icon: ".EntireInventoryWrapper .LazyLoadedItemWrapper .InvenItem .DrawnBlockIcon",
        fallbackRem: .9 * un.fallbackRem,
        asked: new Set
      },
      Jn = 2e3,
      Wn = 4;
    let an = [],
      zn = !1,
      fn = !1,
      tn = !1;
    const Hn = new Set,
      Dn = [];
    let Rn = 0,
      Ln = null;

    function Sn() {
      return zn && (0, pn.h)()
    }

    function cn() {
      let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : nU.gameBridge.latest("inventory");
      if (tn && !fn) {
        for (const eU of UU.player) {
          var jU;
          if (null !== eU) Nn(null !== (jU = eU.icon) && void 0 !== jU ? jU : eU.name, un)
        }
        for (const UU of [...ZU.I, ...an]) Nn(UU, An);
        En()
      }
    }

    function Nn(UU, jU) {
      jU.asked.has(UU) || Hn.has(UU) || ("model" === nU.gameBridge.lookup("itemIcon", UU).kind ? (jU.asked.add(UU), Dn.push({
        name: UU,
        slot: jU
      })) : Hn.add(UU))
    }

    function Xn(UU) {
      an = UU, cn()
    }

    function En() {
      !tn || fn || null !== Ln || 0 === Dn.length || Rn >= Wn || (Ln = (0, qn.c)((() => {
        Ln = null;
        const UU = Dn.shift();
        void 0 !== UU && tn && (Rn++, async function(UU, jU) {
          var eU, FU;
          if (await (0, pn.j)(), !tn) return void jU.asked.delete(UU);
          if (!(0, pn.h)()) return void(fn = !0);
          const OU = window.devicePixelRatio,
            pU = null !== (eU = null === (FU = document.querySelector(jU.icon)) || void 0 === FU ? void 0 : FU.getBoundingClientRect().width) && void 0 !== eU ? eU : 0,
            KU = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16,
            TU = Math.round((pU > 0 ? pU : jU.fallbackRem * KU) * OU);
          try {
            await nU.gameBridge.query("blockIcon", {
              name: UU,
              size: TU,
              lineWidth: (0, wn.d)(OU)
            }) || jU.asked.delete(UU)
          } catch {
            jU.asked.delete(UU)
          }
        }(UU.name, UU.slot).finally((() => {
          Rn--, En()
        })), En())
      }), {
        timeoutMs: Jn
      }))
    }
    var Bn = eU(9933),
      Zn = eU(44498),
      rn = eU(44504),
      Yn = eU(6426),
      In = eU(6434);
    let Gn = null,
      hn = null;

    function Vn(UU) {
      const jU = UU.startsWith(In.g),
        [eU, nU = eU, FU = eU] = (jU ? UU.slice(In.g.length) : UU).split(In.e);
      return {
        top: eU,
        left: nU,
        right: FU,
        half: jU
      }
    }

    function yn(UU) {
      const jU = null === Gn ? void 0 : (0, Yn.d)(UU),
        eU = void 0 === jU ? 0 : Gn.codes[jU];
      return 0 === eU ? void 0 : Gn.pool[eU - 1]
    }
    var gn = eU(6417);
    let Qn = null,
      Cn = null;
    let mn = null,
      kn = null;

    function sn(UU) {
      var jU, eU;
      return null !== (jU = null === (eU = kn) || void 0 === eU ? void 0 : eU.drawnBlockModelIconUrl(UU)) && void 0 !== jU ? jU : null
    }
    var bn = eU(41762),
      Mn = eU(41789);
    const xn = "item:";
    let vn = null,
      Pn = null,
      dn = null,
      UF = null,
      jF = !1,
      eF = !1;

    function nF() {
      return eF || (eF = !0, (mn ??= eU.e(4).then((() => eU(66247))).then((UU => (kn = UU, !0)), (UU => (console.warn("Block model icons failed to load, so model blocks show their flat sprite", UU), !1))), mn).then((UU => {
        UU && (0, On.e)()
      }))), dn ??= Promise.all([(0, gn.e)(), (hn ??= eU.e(1).then((() => eU(66234))).then((UU => {
        let {
          BLOCK_FACE_RUNS: jU,
          BLOCK_FACES: eU,
          MAX_FACE_ITEM_ID: nU
        } = UU;
        Gn = {
          codes: (0, In.v)(jU, nU + 1),
          pool: eU.split(In.n).map(Vn)
        }
      }), (UU => {
        throw hn = null, UU
      })), hn), (0, Mn.g)(), eU.e(296).then((() => eU(39407)))]).then((UU => {
        let [, , jU, eU] = UU;
        jU.followBundledTextures(), vn = jU, Pn = eU, (0, On.e)()
      }), (UU => {
        dn = null, console.warn("[bloxd-wasm-client] the item icon tables did not load, so item icons stay blank", UU)
      })), dn
    }

    function FF(UU) {
      var jU, eU;
      return null !== (jU = null === (eU = (0, bn.j)()) || void 0 === eU ? void 0 : eU.textureUrl(UU)) && void 0 !== jU ? jU : vn.itemSpriteUrl(UU)
    }

    function OF(UU) {
      var jU, eU;
      return null !== (jU = null === (eU = (0, bn.j)()) || void 0 === eU ? void 0 : eU.textureUrl(UU)) && void 0 !== jU ? jU : vn.blockTextureUrl(UU)
    }

    function pF(UU) {
      var jU;
      return null !== (jU = (0, gn.b)(UU)) && void 0 !== jU ? jU : UU
    }

    function KF(UU) {
      const jU = (0, bn.j)();
      return null !== jU && (null !== jU.textureUrl(pF(UU)) || function(UU) {
        var jU, eU;
        return null !== (jU = null === (eU = kn) || void 0 === eU ? void 0 : eU.blockModelIconModels(UU)) && void 0 !== jU ? jU : [UU]
      }(UU).some((UU => null !== jU.modelUrl(UU))))
    }

    function TF(UU, jU) {
      var eU, nU, FU;
      return null !== (eU = null !== (nU = null !== (FU = OF(UU)) && void 0 !== FU ? FU : null === jU || void 0 === jU ? void 0 : jU.rotated[UU]) && void 0 !== nU ? nU : null === jU || void 0 === jU ? void 0 : jU.animated[UU]) && void 0 !== eU ? eU : vn.notFoundUrl()
    }

    function wF(UU) {
      return void 0 !== (0, Yn.d)(UU) ? UU : /^[1-9][0-9]*$/.test(UU) ? (0, Yn.e)(Number(UU)) : void 0
    }

    function qF(UU) {
      var jU;
      if (UU.startsWith(xn)) {
        var eU;
        const jU = (0, gn.b)(UU.slice(5));
        return null !== (eU = void 0 === jU ? null : FF(jU)) && void 0 !== eU ? eU : vn.notFoundUrl()
      }
      return null !== (jU = vn.particleUrl(UU)) && void 0 !== jU ? jU : vn.notFoundUrl()
    }

    function uF(UU, jU) {
      return "StairsBlock" === UU ? UU : jU ? "SlabBlock" : "CubeBlock"
    }
    const AF = {
        async blockIcon(UU) {
          var jU;
          let {
            name: nU,
            size: FU,
            lineWidth: OU
          } = UU;
          await nF();
          const pU = null !== (jU = wF(nU)) && void 0 !== jU ? jU : nU,
            KU = function(UU, jU, eU) {
              return null !== kn && kn.hasBlockModelIcon(UU) ? kn.getBlockModelIconUrl(UU, jU, eU) : null
            }(pU, FU, OU);
          if (null !== KU) return KU;
          const TU = yn(pU),
            wU = (0, Yn.d)(pU),
            qU = void 0 === wU || null === Pn ? void 0 : Pn.itemTypeNameOf(wU);
          if (null === vn || void 0 === TU) return "";
          const uU = [TU.top, TU.left, TU.right].some((UU => null === OF(UU))),
            AU = uU ? await (UF ??= eU.e(10).then((() => eU(39671))).then((UU => (jF && (jF = !1, (0, On.e)()), {
              rotated: UU.rotatedBlockTextures,
              animated: UU.animatedBlockTextures
            })), (UU => (UF = null, jF = !0, console.warn("[bloxd-wasm-client] the built block atlas did not load, so some block icons stay blank", UU), null))), UF) : null;
          if (uU && null === AU) return "";
          const lU = {
              top: TF(TU.top, AU),
              left: TF(TU.left, AU),
              right: TF(TU.right, AU),
              itemType: uF(qU, TU.half)
            },
            JU = (0, bn.h)(),
            WU = 0 === JU ? pU : `${pU}#${JU}`;
          return (await (Qn ??= eU.e(2).then((() => eU(66242))).then((UU => (Cn = UU, UU)), (UU => {
            throw Qn = null, UU
          })), Qn)).drawBlockIconUrl(WU, FU, OU, (() => lU))
        }
      },
      lF = {
        itemIcon: function(UU) {
          var jU, eU, FU, OU;
          if (null === vn) return nF(), nU.DEFAULT_CLIENT_PAGE_SOURCES.lookups.itemIcon(UU);
          if ((0, Zn.e)(UU)) return {
            kind: "icon",
            url: null !== (eU = null !== (FU = null === (OU = (0, bn.j)()) || void 0 === OU ? void 0 : OU.textureUrl(UU)) && void 0 !== FU ? FU : vn.ingameIconUrl(UU)) && void 0 !== eU ? eU : vn.notFoundUrl()
          };
          if (UU.startsWith(Zn.c)) return {
            kind: "icon",
            url: qF(UU.slice(Zn.c.length))
          };
          if (0 === (0, Yn.g)()) return (0, rn.d)(), nU.DEFAULT_CLIENT_PAGE_SOURCES.lookups.itemIcon(UU);
          const pU = null !== (jU = wF(UU)) && void 0 !== jU ? jU : UU,
            KU = (0, Yn.d)(pU),
            TU = void 0 === KU ? void 0 : Pn.itemTypeNameOf(KU);
          if (void 0 !== yn(pU)) return {
            kind: "drawnBlock"
          };
          const wU = function(UU) {
            var jU;
            return null !== (jU = FF(pF(UU))) && void 0 !== jU ? jU : vn.notFoundUrl()
          }(pU);
          if (function(UU) {
              return null !== kn && kn.hasBlockModelIcon(UU)
            }(pU) && !KF(pU)) return {
            kind: "model",
            url: wU,
            drawn: sn(pU)
          };
          if ("Gun" === TU) return {
            kind: "gun",
            url: wU
          };
          if (void 0 !== KU && "GrayscaleArmour" === Pn.itemTypeOf(KU) || Object.hasOwn(Bn.d, pU)) {
            var qU;
            const jU = null !== (qU = (0, Bn.e)(UU)) && void 0 !== qU ? qU : (0, Bn.e)(pU);
            if (jU) return {
              kind: "item",
              url: wU,
              tint: jU
            }
          }
          return {
            kind: "item",
            url: wU
          }
        },
        hasIcon: function(UU) {
          return void 0 !== wF(UU) || (0, Zn.e)(UU) || UU.startsWith(Zn.c)
        },
        isItemName: function(UU) {
          return void 0 !== wF(UU)
        }
      };

    function JF() {
      (0, nU.installPageSources)({
        commands: {
          ...nU.DEFAULT_CLIENT_PAGE_SOURCES.commands,
          setChunkAddDistance: Kn.p,
          prewarmCreativeIcons: Xn
        },
        queries: AF,
        lookups: {
          ...nU.DEFAULT_CLIENT_PAGE_SOURCES.lookups,
          ...lF,
          oR: Kn.g,
          drawCallStats: Tn.l,
          iconsDrawAhead: Sn
        }
      }), (0, On.e)(), nF(), (0, Cj.isWebKit)() || (0, pn.j)(), zn || (zn = !0, uU.m.subscribe("gameJoined", (() => {
        var UU;
        tn = !1, null === (UU = Ln) || void 0 === UU || UU(), Ln = null;
        for (const {
            name: jU,
            slot: eU
          }
          of Dn.splice(0)) eU.asked.delete(jU)
      })), uU.m.subscribe("gamePlayable", (() => {
        tn = !0, cn()
      })), nU.gameBridge.subscribe("inventory", cn), nU.gameBridge.subscribe("itemIconsVersion", (() => {
        Hn.clear(), cn()
      })))
    }
    var WF = eU(773),
      aF = eU(44506);

    function zF(UU) {
      return UU.map(Math.floor).join(" ")
    }

    function fF(UU) {
      return null === UU.amount || 1 === UU.amount ? UU.name : `${UU.amount} ${UU.name}`
    }
    var tF = eU(44193);

    function HF(UU) {
      var jU, eU, nU;
      if (!UU) return tF.d;
      const FU = UU.playerFeet();
      if (!FU) return "The player isn't in the world yet, so nothing in it can be seen.";
      const {
        slots: OU,
        heldSlot: pU
      } = UU.inventory();
      return function(UU) {
        const jU = [];
        null !== UU.game && jU.push(`Game: ${UU.game}.`);
        const eU = null === UU.health ? "" : `, health ${Math.round(UU.health)}${null===UU.maxHealth?"":` of ${Math.round(UU.maxHealth)}`}`;
        jU.push(`The player (the creator) stands at ${zF(UU.position)}${eU}, ${UU.creative?"in":"not in"} creative mode.`);
        const nU = UU.slots[UU.heldSlot];
        jU.push(nU ? `Holding (slot ${UU.heldSlot}): ${fF(nU)}.` : `Holding nothing (slot ${UU.heldSlot} is empty).`);
        const FU = UU.slots.flatMap(((UU, jU) => UU ? [`slot ${jU}: ${fF(UU)}`] : []));
        jU.push(FU.length > 0 ? `Inventory: ${FU.join(", ")}.` : "Inventory: empty.");
        const OU = jU => Math.hypot(jU.position[0] - UU.position[0], jU.position[1] - UU.position[1], jU.position[2] - UU.position[2]),
          pU = [...UU.nearby].sort(((UU, jU) => OU(UU) - OU(jU)));
        if (0 === pU.length) jU.push("No other players or mobs are near enough to see.");
        else {
          jU.push("Near them, nearest first:");
          for (const UU of pU.slice(0, 20)) {
            const eU = "player" === UU.kind ? `player "${UU.name||"?"}"` : UU.name && UU.name !== UU.kind ? `${UU.kind} "${UU.name}"` : UU.kind,
              nU = Math.round(OU(UU));
            jU.push(`- ${eU} at ${zF(UU.position)}, ${nU} block${1===nU?"":"s"} away`)
          }
          pU.length > 20 && jU.push(`- and ${pU.length-20} more further away`)
        }
        return UU.droppedItems > 0 && jU.push(`${UU.droppedItems} dropped item${1===UU.droppedItems?" is":"s are"} on the ground nearby.`), jU.join("\n")
      }({
        game: null !== (jU = (0, Mj.d)().gameNameWithVariation) && void 0 !== jU ? jU : null,
        position: FU,
        health: null !== (eU = wU.e.get("_health")) && void 0 !== eU ? eU : null,
        maxHealth: null !== (nU = wU.e.get("_totalMaxHealth")) && void 0 !== nU ? nU : null,
        creative: !0 === wU.e.get("creative"),
        heldSlot: pU,
        slots: OU,
        nearby: UU.nearby(),
        droppedItems: UU.droppedItems()
      })
    }

    function DF(UU) {
      if (null === UU || void 0 === UU || !UU.isCoreRunning) return null;
      const {
        api: jU,
        chunks: eU,
        items: nU,
        tables: FU
      } = UU;
      return {
        playerFeet() {
          const UU = jU.jR(jU.localId);
          return null !== UU && void 0 !== UU && UU.every(Number.isFinite) ? UU : null
        },
        chunkBlocks: UU => eU.isLoaded(UU[0], UU[1], UU[2]) ? (UU, jU, nU) => eU.Qq(UU, jU, nU) : null,
        blockName: UU => FU.nameOfId(UU),
        inventory: () => ({
          slots: nU.playerItems().map((UU => UU ? {
            name: UU.name,
            amount: UU.amount
          } : null)),
          heldSlot: nU.selectedSlot
        }),
        nearby() {
          const eU = [];
          for (let FU = 0; FU < jU.idStr.length; FU++) {
            var nU;
            const OU = jU.idStr[FU],
              pU = jU.serverIds[FU],
              KU = jU.kinds[FU];
            if (null === OU || jU.isLocal(pU) || KU >>> ZU.b !== ZU.r.Lifeform) continue;
            const TU = jU.jR(pU),
              wU = WF.i[KU & ZU.e];
            TU && void 0 !== wU && eU.push({
              kind: "Player" === wU ? "player" : wU,
              name: null !== (nU = UU.clientApi.getEntityName(OU)) && void 0 !== nU ? nU : null,
              position: TU
            })
          }
          return eU
        },
        droppedItems() {
          let UU = 0;
          for (let eU = 0; eU < jU.idStr.length; eU++) null !== jU.idStr[eU] && jU.kinds[eU] >>> ZU.b === ZU.r.Item && UU++;
          return UU
        }
      }
    }
    const RF = {
        worldCodeAiChunk: UU => Promise.resolve(function(UU, jU) {
          if (!UU) return tF.c;
          const eU = UU.playerFeet();
          if (!eU) return "The player isn't in the world yet, so no blocks can be seen.";
          const nU = BU.g.ou,
            FU = (0, aF.f)(null !== jU && void 0 !== jU ? jU : eU, nU),
            OU = UU.chunkBlocks(FU);
          return OU ? (0, aF.c)(FU, nU, ((jU, eU, nU) => {
            const FU = OU(jU, eU, nU);
            return 0 === FU ? null : UU.blockName(FU).split("|")[0]
          }), eU) : `The chunk from ${FU.join(" ")} isn't loaded: only chunks near the player are. The player's feet are at ${eU.map(Math.floor).join(" ")}.`
        }(DF((0, pU.i)()), UU)),
        worldCodeAiGameState: () => Promise.resolve(HF(DF((0, pU.i)())))
      },
      LF = function(UU) {
        const jU = re(),
          nU = re(),
          FU = new Set,
          OU = new Set,
          pU = () => {
            var jU, eU;
            return null !== (jU = null === (eU = UU.runtime()) || void 0 === eU ? void 0 : eU.currentViewer) && void 0 !== jU ? jU : null
          };
        let KU = null,
          TU = null;
        const wU = (UU, jU) => ({
            current: UU,
            watch(eU) {
              let nU = UU();
              return jU.add((() => {
                const jU = UU();
                jU !== nU && (nU = jU, eU(jU))
              }))
            }
          }),
          qU = UU => ({
            watch: jU => (UU.add(jU), () => {
              UU.delete(jU)
            })
          }),
          lU = UU => {
            const jU = pU(),
              eU = null === jU || void 0 === jU ? void 0 : jU.view;
            jU && eU && jU.seek(Math.max(0, Math.min(eU.totalTicks - 1, eU.yu + UU * RU.Nd)))
          },
          JU = {
            replay: wU((() => {
              var UU;
              const jU = pU(),
                eU = null !== (UU = null === jU || void 0 === jU ? void 0 : jU.view) && void 0 !== UU ? UU : null;
              return null === jU || null === eU || eU.state === RU.vd.None ? (KU = null, null) : (KU = (0, AU.n)(KU, {
                id: jU.id,
                yu: eU.yu,
                totalTicks: eU.totalTicks,
                uA: RU.Nd,
                playing: eU.state === RU.vd.Playing,
                speed: eU.speed,
                cameraMode: eU.cameraMode,
                freecam: "freecam" === eU.cameraMode
              }), KU)
            }), jU),
            replayEdits: wU((() => {
              var UU;
              const jU = pU(),
                eU = null !== (UU = null === jU || void 0 === jU ? void 0 : jU.view) && void 0 !== UU ? UU : null;
              return null === jU || null === eU || eU.state === RU.vd.None ? (TU = null, null) : (TU = (0, AU.n)(TU, {
                cameraKeyframes: [...jU.keyframes],
                playbackMark: eU.mark,
                fileName: jU.fileName,
                unsavedChanges: jU.unsavedChanges,
                suggestSaveAs: jU.suggestSaveAs
              }), TU)
            }), jU),
            replayRecorder: wU((() => {
              var jU, eU;
              return null !== (jU = null === (eU = UU.runtime()) || void 0 === eU ? void 0 : eU.recorder.current) && void 0 !== jU ? jU : Ee.e.states.replayRecorder.current()
            }), nU),
            replayVideoExporting: {
              current: Xe.e,
              watch: UU => (0, uU.q)("replayViewer|videoExportChanged", (() => {
                UU((0, Xe.e)())
              }))
            }
          },
          WU = {
            replayUiActionRequested: qU(OU),
            replayViewerRequested: qU(FU)
          },
          aU = UU => {
            for (const jU of FU) jU(UU)
          },
          zU = () => {
            var nU;
            !0 === (null === (nU = pU()) || void 0 === nU ? void 0 : nU.isOpen) && Promise.all([eU.e(139), eU.e(96)]).then((() => eU(66218))).then((eU => {
              let {
                startWasmReplayVideoExport: nU
              } = eU;
              return nU({
                viewer: pU,
                canvas: () => {
                  var jU, eU;
                  return null !== (jU = null === (eU = UU.canvas) || void 0 === eU ? void 0 : eU.call(UU)) && void 0 !== jU ? jU : null
                },
                watchViewer: jU.add,
                requestViewer: aU
              })
            }), (UU => {
              console.error("Couldn't load the video export", UU), Je.NotificationProvider.showAlertPopup({
                title: "Video export failed",
                subtitle: "Check your connection, then try again."
              })
            })).catch((UU => {
              console.error("The video export failed", UU)
            }))
          },
          fU = {
            replayAction(UU) {
              if ((0, Xe.e)()) return;
              const jU = pU();
              switch (UU) {
                case "replaySkipBack":
                  lU(-1);
                  break;
                case "replaySkipForward":
                  lU(1);
                  break;
                case "replaySpeedUp":
                case "replaySpeedDown":
                  null !== jU && void 0 !== jU && jU.view && jU.setSpeed((0, Ne.g)(jU.view.speed, "replaySpeedUp" === UU ? "up" : "down"));
                  break;
                case "replayRecordKeyframe":
                  null === jU || void 0 === jU || jU.addKeyframe()
              }
            },
            setReplayPlaying(UU) {
              var jU, eU;
              (0, Xe.e)() || (UU ? null === (jU = pU()) || void 0 === jU || jU.play() : null === (eU = pU()) || void 0 === eU || eU.pause())
            },
            seekReplay(UU) {
              var jU;
              let {
                yu: eU,
                ignorePlaybackMark: nU
              } = UU;
              null === (jU = pU()) || void 0 === jU || jU.seek(eU, null !== nU && void 0 !== nU && nU)
            },
            setReplayCameraMode(UU) {
              var jU;
              null === (jU = pU()) || void 0 === jU || jU.setCameraMode(UU)
            },
            syncReplayCameraMode() {},
            setReplayCameraKeyframe(UU) {
              var jU;
              null === (jU = pU()) || void 0 === jU || jU.setKeyframe(UU)
            },
            moveReplayCameraKeyframe(UU) {
              var jU;
              let {
                from: eU,
                to: nU
              } = UU;
              null === (jU = pU()) || void 0 === jU || jU.moveKeyframe(eU, nU)
            },
            deleteReplayCameraKeyframes(UU) {
              var jU;
              let {
                start: eU,
                end: nU
              } = UU;
              null === (jU = pU()) || void 0 === jU || jU.deleteKeyframes(eU, nU)
            },
            setReplayPlaybackMark(UU) {
              var jU;
              null === (jU = pU()) || void 0 === jU || jU.setMark(UU)
            },
            cropReplay(UU) {
              var jU, eU;
              let {
                start: nU,
                end: FU
              } = UU;
              return !(0, Xe.e)() && (null !== (jU = null === (eU = pU()) || void 0 === eU ? void 0 : eU.crop(nU, FU)) && void 0 !== jU && jU)
            },
            holdReplayForShaderPackFailure(UU) {
              const jU = pU();
              jU && (jU.holdForShaderPackFailure(), function(UU) {
                Promise.resolve().then((() => eU(5825))).then((jU => {
                  let {
                    shaderPackPage: eU
                  } = jU;
                  eU.block(UU)
                })).catch((UU => {
                  console.warn("[bloxd-wasm-client] the shader pack could not be blocked", UU)
                }))
              }(UU))
            },
            exportReplayVideo() {
              zU()
            },
            toggleRecording() {
              var jU;
              null === (jU = UU.runtime()) || void 0 === jU || jU.recorder.toggleRecording()
            },
            saveClip() {
              var jU;
              null === (jU = UU.runtime()) || void 0 === jU || jU.recorder.saveClip()
            },
            setRecorderPrefs(jU) {
              var eU;
              let {
                clipping: nU,
                clipSeconds: FU
              } = jU;
              null === (eU = UU.runtime()) || void 0 === eU || eU.recorder.setPrefs(nU, FU)
            },
            setReplayViewerOpen(jU) {
              var eU;
              (0, Xj.e)(jU) && (null === (eU = UU.runtime()) || void 0 === eU || eU.recorder.viewerShown(jU))
            },
            recordFlyingMiddleText(jU) {
              var eU;
              let {
                content: nU,
                sj: FU,
                angle: OU,
                bj: pU
              } = jU;
              null === (eU = UU.runtime()) || void 0 === eU || eU.recorder.recordFlyingText(JSON.stringify(nU), FU, OU, pU)
            },
            dragReplayCamera(jU) {
              var eU;
              let {
                dx: nU,
                dy: FU
              } = jU;
              null === (eU = UU.freecam()) || void 0 === eU || eU.drag(nU, FU)
            },
            moveReplayFreecam(jU) {
              var eU;
              null === (eU = UU.freecam()) || void 0 === eU || eU.move(jU)
            },
            holdReplayFreecamVertical(jU) {
              var eU;
              let {
                action: nU,
                held: FU
              } = jU;
              null === (eU = UU.freecam()) || void 0 === eU || eU.holdVertical(nU, FU)
            }
          },
          tU = UU => {
            var jU;
            const eU = pU(),
              nU = null !== (jU = null === eU || void 0 === eU ? void 0 : eU.view) && void 0 !== jU ? jU : null;
            Be.has(UU) ? (UU => {
              for (const jU of OU) jU(UU)
            })(UU) : Ze.has(UU) ? fU.replayAction(UU) : "replayPlayPause" === UU ? eU && nU && nU.state !== RU.vd.None && fU.setReplayPlaying(nU.state !== RU.vd.Playing) : "replayChangeCameraMode" === UU ? null === eU || void 0 === eU || eU.cycleCameraMode() : "replayExit" === UU ? !0 === (null === eU || void 0 === eU ? void 0 : eU.inPlayback) && (0, Mj.o)((0, oe.i)()) : "replayExportVideo" === UU && zU()
          };
        let HU = !1;
        return {
          states: JU,
          events: WU,
          commands: fU,
          lookups: {
            replayCamera() {
              var jU, eU, nU;
              return !0 !== (null === (jU = pU()) || void 0 === jU ? void 0 : jU.isOpen) ? null : null !== (eU = null === (nU = UU.cameraView) || void 0 === nU ? void 0 : nU.call(UU)) && void 0 !== eU ? eU : null
            },
            leaveGameReloadsPage() {
              var UU;
              return !0 === (null === (UU = pU()) || void 0 === UU ? void 0 : UU.inPlayback)
            }
          },
          feed: {
            viewerChanged: () => {
              var UU;
              const eU = !0 === (null === (UU = pU()) || void 0 === UU ? void 0 : UU.inPlayback);
              eU !== HU && (HU = eU, uU.m.Au("connectedGameChanged")), jU.fire()
            },
            recorderChanged: nU.fire,
            keyDown: UU => {
              var jU;
              switch (UU) {
                case "recordGame":
                  return void fU.toggleRecording();
                case "recordClip":
                  return void((0, Xj.d)() || fU.saveClip())
              }(0, Xe.e)() || ("replayViewerOpen" !== UU ? UU.startsWith("replay") && ((0, Xj.d)() || !0 === (null === (jU = pU()) || void 0 === jU ? void 0 : jU.inPlayback)) && tU(UU) : aU("toggle"))
            }
          }
        }
      }({
        runtime: FU.q,
        cameraView: () => {
          var UU;
          const jU = null === (UU = (0, pU.i)()) || void 0 === UU ? void 0 : UU.renderFrame;
          if (!jU) return null;
          const [eU, nU, FU] = jU.cameraPosition, [OU, KU, TU] = jU.cameraDirection;
          return {
            position: [eU, nU, FU],
            direction: [OU, KU, TU]
          }
        },
        canvas: () => {
          var UU, jU, eU;
          return null !== (UU = null === (jU = (eU = (0, OU.J)()).canvas) || void 0 === jU ? void 0 : jU.call(eU)) && void 0 !== UU ? UU : null
        },
        freecam: FU.p
      }),
      SF = {
        states: {
          ...tj,
          ...Sj.i,
          ...LF.states,
          ...Ge,
          ...dU
        },
        events: {
          ...Hj,
          ...XU,
          ...Sj.e,
          ...VU.d,
          ...Pe.h,
          ...LF.events,
          ...he,
          ...hU.h
        },
        commands: {
          ...GU,
          ...Rj,
          ...EU,
          ...Sj.b,
          ...fe,
          ...ve,
          ...hU.f,
          ...Pj,
          ...LF.commands,
          ...ke,
          ...Uj,
          ...Fn,
          ...cj
        },
        queries: {
          ...Sj.h,
          ...RF
        },
        lookups: {
          ...Lj,
          ...sU,
          ...Pe.l,
          ...LF.lookups,
          ...IU,
          ...ce,
          ...nn,
          ...jj
        }
      };

    function cF() {
      (0, KU.e)(NU.m), (0, FU.s)(LF.feed), (0, VU.e)(), He(), se || (se = !0, (0, NU.k)(QU.q, (UU => {
        const jU = (0, mU.f)(QU.q, UU);
        (0, mU.c)(jU) && uU.m.Au("showShopFromServer", {
          toggle: jU.uj,
          Aj: jU.Aj
        }, !0)
      })), (0, NU.k)(DU.oc.OverShopInfo, (UU => {
        const jU = (0, mU.g)(UU);
        (0, mU.c)(jU) && uU.m.Au("overShopInfo", jU.info, !0)
      })), (0, NU.k)(DU.oc.ShowShopTutorial, (() => {
        uU.m.Au("showShopTutorial", null, !0)
      }))), Qe || (Qe = !0, (0, NU.f)((() => {
        var UU;
        (0, Ve.resetLeaveEvents)(), null === (UU = Ce) || void 0 === UU || UU(), Ce = (0, NU.c)() ? (0, ie.onVisitSessionGameServerConnected)(NU.c) : null, (0, NU.c)() || uU.m.lH()
      })), (0, NU.k)(DU.oc.SetCookie, (UU => {
        const jU = (0, mU.g)(UU),
          eU = (0, Mj.d)().gameNameWithVariation;
        (0, mU.c)(jU) && "string" === typeof jU.key && null !== eU && (0, ye.setCookie)(eU, jU.key, jU.value)
      })), (0, NU.k)(DU.oc.LeaveValues, (UU => {
        const jU = (0, mU.g)(UU);
        if ((0, mU.c)(jU) && "string" === typeof jU.leaveEventType) {
          const {
            leaveEventType: UU,
            category: eU,
            subCategory: nU,
            value: FU
          } = jU;
          (0, Ve.updateLeaveValue)({
            leaveEventType: UU,
            category: eU,
            subCategory: nU,
            value: FU
          })
        }
      })), (0, NU.k)(DU.oc.CustomAnalyticsEvent, (UU => {
        const jU = (0, mU.g)(UU);
        if ((0, mU.c)(jU) && "string" === typeof jU.cat1) {
          const {
            cat1: UU,
            cat2: eU,
            cat3: nU,
            value: FU
          } = jU;
          (0, Ve.logCustomAnalyticsEvent)({
            cat1: UU,
            cat2: eU,
            cat3: nU,
            value: FU
          })
        }
      })), (0, NU.k)(DU.oc.ProgressionEvent, (UU => {
        const jU = (0, mU.g)(UU);
        if ((0, mU.c)(jU)) {
          const {
            type: UU,
            location1: eU,
            location2: nU,
            location3: FU,
            score: OU
          } = jU;
          (0, Ve.logProgressionEvent)({
            type: UU,
            location1: eU,
            location2: nU,
            location3: FU,
            score: OU
          })
        }
      })), (0, NU.k)(DU.oc.ResourceEvent, (UU => {
        const jU = (0, mU.g)(UU);
        if ((0, mU.c)(jU)) {
          const {
            type: UU,
            resourceType: eU,
            amount: nU,
            category: FU,
            itemName: OU
          } = jU;
          (0, Ve.logResourceEvent)({
            type: UU,
            resourceType: eU,
            amount: nU,
            category: FU,
            itemName: OU
          })
        }
      })), (0, NU.k)(DU.oc.LeaderboardResponse, (UU => {
        const jU = (0, mU.g)(UU);
        if ((0, mU.c)(jU)) {
          const {
            category: UU,
            timeframe: eU,
            seeTop: nU,
            data: FU
          } = jU;
          uU.m.Au("leaderboardResponse", {
            category: UU,
            timeframe: eU,
            seeTop: nU,
            data: FU
          })
        }
      })), (0, NU.k)(QU.w, (UU => {
        const jU = (0, mU.f)(QU.w, UU);
        "string" === typeof jU && (0, ge.c)(UU.conn, jU)
      })), (0, NU.k)(QU.y, (UU => {
        const jU = (0, mU.f)(QU.y, UU);
        "string" === typeof jU && console.error(`[logErrorToConsole]: ${jU}`)
      }))), MU(), (0, Pe.c)(), vj || (vj = !0, (0, NU.k)(QU.h, (UU => {
        const jU = (0, mU.f)(QU.h, UU);
        void 0 !== jU && (0, xj.r)(jU)
      }))), Ke(), ij(), Fj || (Fj = !0, (0, OU.v)(Oj)), nU.gameBridge.attach(SF), JF()
    }
  },
  41789: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => pU,
      g: () => KU
    });
    var nU = eU(41795);
    let FU = null,
      OU = null;

    function pU() {
      return FU ??= eU.e(89).then((() => eU(46054))).catch((UU => {
        throw FU = null, UU
      })), FU
    }

    function KU() {
      return OU ??= Promise.all([pU(), (0, nU.g)()]).then((UU => {
        let [jU] = UU;
        return jU
      }), (UU => {
        throw OU = null, UU
      })), OU
    }
  },
  41657: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => FU
    });
    const nU = {
      wait: function(UU) {
        return new Promise((jU => {
          setTimeout(jU, UU)
        }))
      },
      stallMs: 2e4
    };
    class FU {
      constructor(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : nU;
        this.url = UU, this.options = jU, this.timing = eU, this.fetched = null, this.fetchAbort = null, this.scriptUrl = void 0, this.scriptUrl = UU
      }
      ready() {
        if (null === this.fetched) {
          const UU = new AbortController;
          this.fetchAbort = UU, this.fetched = this.fetchWithRetries(UU.signal).then((jU => (this.fetchAbort === UU && (this.fetchAbort = null), jU)))
        }
        return this.fetched
      }
      cancel() {
        null !== this.fetchAbort && (this.fetchAbort.abort(), this.fetchAbort = null, this.fetched = null)
      }
      forgetFailedFetch() {
        this.fetched = null
      }
      get href() {
        return this.url.href
      }
      start() {
        return new Worker(this.scriptUrl, this.options)
      }
      async fetchWithRetries(UU) {
        for (let jU = 0;; jU++) {
          const eU = new URL(this.url);
          if (jU > 0 && eU.searchParams.set("cache-bust", `${Date.now()}-${jU}`), await this.fetchWhole(eU, UU)) return this.scriptUrl = eU, !0;
          if (jU >= 3 || UU.aborted) return !1;
          if (await this.timing.wait(500 * 2 ** jU), UU.aborted) return !1
        }
      }
      async fetchWhole(UU, jU) {
        const eU = new AbortController;
        let nU;
        const FU = () => {
            clearTimeout(nU), nU = setTimeout((() => {
              eU.abort()
            }), this.timing.stallMs)
          },
          OU = () => {
            eU.abort()
          };
        jU.addEventListener("abort", OU, {
          once: !0
        }), FU();
        try {
          var pU;
          const jU = await fetch(UU, {
            signal: eU.signal
          });
          if (!jU.ok) return !1;
          const nU = null === (pU = jU.body) || void 0 === pU ? void 0 : pU.getReader();
          if (!nU) return !1;
          for (;;) {
            const {
              done: UU
            } = await nU.read();
            if (UU) return !0;
            FU()
          }
        } catch {
          return !1
        } finally {
          clearTimeout(nU), jU.removeEventListener("abort", OU)
        }
      }
    }
  },
  9933: (UU, jU, eU) => {
    function nU(UU) {
      let jU = OU[UU];
      const eU = UU.split(" ");
      if (eU.splice(eU.length - 2, 2), eU.length > 0) {
        const UU = eU.join(" "),
          nU = FU[UU];
        nU && (jU = nU)
      }
      return jU
    }
    eU.d(jU, {
      d: () => OU,
      e: () => nU
    });
    const FU = {
        Black: [29, 29, 33],
        Red: [176, 46, 38],
        Green: [94, 124, 22],
        Brown: [131, 84, 50],
        Blue: [60, 68, 170],
        Purple: [137, 50, 184],
        Cyan: [22, 156, 156],
        "Light Gray": [157, 157, 151],
        Gray: [71, 79, 82],
        Pink: [243, 139, 170],
        Lime: [128, 199, 31],
        Yellow: [254, 216, 61],
        "Light Blue": [58, 179, 218],
        Magenta: [199, 78, 189],
        Orange: [249, 128, 29],
        White: [249, 255, 254]
      },
      OU = {
        "Wood Helmet": [163, 120, 69],
        "Wood Chestplate": [163, 120, 69],
        "Wood Leggings": [163, 120, 69],
        "Wood Boots": [163, 120, 69],
        "Wood Gauntlets": [163, 120, 69]
      }
  },
  10123: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => nU
    });
    const nU = {
      "skyblock:forged:astral-astral-astral": {
        name: "Heart of the Cosmos",
        lore: "Three shards of the night sky, forged as one. The stars answer whoever holds it.",
        damageMultiplier: 1.8,
        cooldownMultiplier: .8,
        ability: "starfall"
      },
      "skyblock:forged:astral-moonstone-sanguine": {
        name: "Eclipse Edge",
        lore: "Moonlight over starlight over blood: the sky goes dark wherever it is drawn.",
        damageMultiplier: 1.7,
        cooldownMultiplier: .81,
        ability: "eclipseField"
      },
      "skyblock:forged:astral-diamond-moonstone": {
        name: "Starcutter",
        lore: "A blade so sharp the Forge Mother swears it once cut a falling star in two.",
        damageMultiplier: 1.65,
        cooldownMultiplier: .83,
        ability: "starfall"
      },
      "skyblock:forged:astral-sanguine-magmasteel": {
        name: "Triune Flame",
        lore: "Each of Lord Vulcan's three faces, bound into one burning edge.",
        damageMultiplier: 1.65,
        cooldownMultiplier: .83,
        ability: "magmaWave"
      },
      "skyblock:forged:magmasteel-magmasteel-magmasteel": {
        name: "Vulcan's Bane",
        lore: "Forged in the heat of his own rift. It remembers the way down.",
        damageMultiplier: 1.56,
        cooldownMultiplier: .83,
        ability: "magmaWave"
      },
      "skyblock:forged:magmasteel-astral-sanguine": {
        name: "Comet's Wake",
        lore: "It leaves a trail of fire through the air, like something falling from very far up.",
        damageMultiplier: 1.56,
        cooldownMultiplier: .83,
        ability: "starfall"
      },
      "skyblock:forged:magmasteel-sanguine-astral": {
        name: "Vulcan's Ruin",
        lore: "The Forge Mother made only one, then sat down for a long while.",
        damageMultiplier: 1.6,
        cooldownMultiplier: .83,
        ability: "warcry"
      },
      "skyblock:forged:magmasteel-iron-stone": {
        name: "Forgehand",
        lore: "A smith's sword: plain to look at, and it hits like a hammer.",
        damageMultiplier: 1.4,
        cooldownMultiplier: .9,
        ability: "quake"
      },
      "skyblock:forged:sanguine-sanguine-sanguine": {
        name: "Crimson Covenant",
        lore: "It drinks, and so do you.",
        damageMultiplier: 1.53,
        cooldownMultiplier: .83,
        ability: "bloodPact"
      },
      "skyblock:forged:sanguine-astral-moonstone": {
        name: "Nightbloom",
        lore: "A red flower that only opens after dark.",
        damageMultiplier: 1.56,
        cooldownMultiplier: .83,
        ability: "eclipseField"
      },
      "skyblock:forged:sanguine-iron-wood": {
        name: "Butcher's Oath",
        lore: "Heavy, honest and always hungry.",
        damageMultiplier: 1.35,
        cooldownMultiplier: .95,
        ability: "bloodPact"
      },
      "skyblock:forged:moonstone-moonstone-moonstone": {
        name: "Lunar Requiem",
        lore: "Swung, it leaves a pale arc that lingers like a second moon.",
        damageMultiplier: 1.35,
        cooldownMultiplier: .85,
        ability: "moonDash"
      },
      "skyblock:forged:moonstone-astral-moonstone": {
        name: "Silver Tide",
        lore: "Pulled by the same moon that pulls the sea.",
        damageMultiplier: 1.4,
        cooldownMultiplier: .84,
        ability: "moonDash"
      },
      "skyblock:forged:diamond-diamond-diamond": {
        name: "Prism Fang",
        lore: "Every facet catches a different light, and every strike finds a different weakness.",
        damageMultiplier: 1.29,
        cooldownMultiplier: .88,
        ability: "gildedEdge",
        traits: {
          crit: 1.8
        }
      },
      "skyblock:forged:diamond-moonstone-gold": {
        name: "Jeweller's Pride",
        lore: "Too pretty to fight with. Fight with it anyway.",
        damageMultiplier: 1.24,
        cooldownMultiplier: .91,
        ability: "gildedEdge"
      },
      "skyblock:forged:gold-gold-gold": {
        name: "King's Ransom",
        lore: "Worth more than the treasure it guards.",
        damageMultiplier: 1.18,
        cooldownMultiplier: .91,
        ability: "gildedEdge",
        traits: {
          coins: 2.5
        }
      },
      "skyblock:forged:gold-moonstone-gold": {
        name: "Midas Moon",
        lore: "Mobs it fells seem to rattle with coins.",
        damageMultiplier: 1.18,
        cooldownMultiplier: .92,
        ability: "gildedEdge",
        traits: {
          coins: 2,
          bossBane: .6
        }
      },
      "skyblock:forged:iron-iron-iron": {
        name: "Old Faithful",
        lore: "It has never let anyone down. It never will.",
        damageMultiplier: 1.15,
        cooldownMultiplier: .94,
        ability: "warcry"
      },
      "skyblock:forged:iron-wood-wood": {
        name: "Militia Blade",
        lore: "Handed out at the outpost gate when the rift first opened.",
        damageMultiplier: 1.09,
        cooldownMultiplier: .97,
        ability: "warcry"
      },
      "skyblock:forged:stone-stone-stone": {
        name: "Quarryman's Cleaver",
        lore: "Chipped from one block of stone, handle and all.",
        damageMultiplier: 1.09,
        cooldownMultiplier: .97,
        ability: "quake"
      },
      "skyblock:forged:wood-wood-wood": {
        name: "Lorenzo's Lesson",
        lore: "Courage matters more than the blade. This one is mostly courage.",
        damageMultiplier: 1.06,
        cooldownMultiplier: .97,
        ability: "warcry"
      }
    }
  },
  39423: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => nU,
      g: () => FU
    });
    const nU = "bedwarsQuickBuy",
      FU = ["damage", "protection", "generator"]
  },
  8010: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => nU
    });
    const nU = ["Damage", "Damage Reduction", "Speed", "VoidJump", "Fist", "Frozen", "Hydrated", "Invisible", "Jump Boost", "Poisoned", "Slowness", "Weakness", "Health Regen", "Healing Pulse", "Haste", "Double Jump", "Heat Resistance", "Gliding", "Boating", "Obsidian Boating", "Riding", "Bunny Hop", "FallDamage", "Feather Falling", "Thief", "X-Ray Vision", "Mining Yield", "Brain Rot", "Rested Damage", "Rested Haste", "Rested Speed", "Rested Farming Yield", "Rested Aura", "Blindness", "Pickpocketer", "Lifesteal", "Bounciness", "Air Walk", "Wall Climbing", "Thorns", "Poopy", "Glowing", "Night Vision", "Irradiated", "Draugr Knight Head", "Draugr Warper Head", "Magma Golem Head", "Mystery Fish", "Damage Enchantment", "Critical Damage Enchantment", "Attack Speed Enchantment", "Protection Enchantment", "Health Enchantment", "Health Regen Enchantment", "Stomp Damage Enchantment", "Knockback Resist Enchantment", "Arrow Speed Enchantment", "Arrow Damage Enchantment", "Quick Charge Enchantment", "Break Speed Enchantment", "Momentum Enchantment", "Mining Yield Enchantment", "Farming Yield Enchantment", "Mining Aura Enchantment", "Digging Aura Enchantment", "Lumber Aura Enchantment", "Farming Aura Enchantment", "Vertical Knockback Enchantment", "Horizontal Knockback Enchantment", "Firecracker Cooldown Enchantment", "Firecracker Boost Enchantment", "Gliding Speed Enchantment", "Self Yield", "Friends", "Riding Speed", "Feed Aura", "Double Poop", "Mob Slayer", "Rainbow Wool", "Pack Leader", "Max Health", "Poison Claws", "Mob Yield", "Antlers Bonus", "Health", "HealthShield", "Cross", "Friendship", "Dotted Friendship", "Hunger", "Empty Hunger", "Pixelated Heart", "Question Mark", "Trader Black", "Trader Blue", "Trader Piggy"]
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);