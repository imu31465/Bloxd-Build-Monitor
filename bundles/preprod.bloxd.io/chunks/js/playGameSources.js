export const id = 64;
export const ids = [64];
export const modules = {
  44213: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => uD,
      f: () => UD,
      j: () => sD
    });
    const kD = 6e3;

    function sD(DD, JD) {
      return [Math.floor(DD[0] / JD) * JD, Math.floor(DD[1] / JD) * JD, Math.floor(DD[2] / JD) * JD]
    }

    function UD(DD) {
      const JD = (null !== DD && void 0 !== DD ? DD : "").match(/-?\d+(?:\.\d+)?/g);
      return JD && JD.length >= 3 ? [Number(JD[0]), Number(JD[1]), Number(JD[2])] : null
    }

    function xD(DD, JD) {
      return DD === JD ? String(DD) : `${DD}-${JD}`
    }

    function dD(DD, JD, FD, kD) {
      const sD = [];
      let UD = new Map;
      for (let xD = DD[2]; xD < DD[2] + JD; xD++) {
        const dD = new Map;
        let uD = DD[0];
        for (; uD < DD[0] + JD;) {
          const sD = kD(uD, FD, xD);
          let pD = uD;
          for (; pD + 1 < DD[0] + JD && kD(pD + 1, FD, xD) === sD;) pD++;
          if (null !== sD) {
            const DD = `${uD} ${pD} ${sD}`,
              JD = UD.get(DD);
            JD ? (JD.z1 = xD, UD.delete(DD), dD.set(DD, JD)) : dD.set(DD, {
              x0: uD,
              x1: pD,
              z0: xD,
              z1: xD,
              name: sD
            })
          }
          uD = pD + 1
        }
        sD.push(...UD.values()), UD = dD
      }
      return sD.push(...UD.values()), sD.sort(((DD, JD) => DD.z0 - JD.z0 || DD.x0 - JD.x0)).map((DD => `x${xD(DD.x0,DD.x1)} z${xD(DD.z0,DD.z1)} ${DD.name}`))
    }

    function uD(DD, JD, FD, sD) {
      let UD = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : kD;
      const uD = [DD[0] + JD - 1, DD[1] + JD - 1, DD[2] + JD - 1],
        pD = null !== sD && sD.every(((JD, FD) => Math.floor(JD) >= DD[FD] && Math.floor(JD) <= uD[FD])),
        zD = [`The chunk from ${DD.join(" ")} to ${uD.join(" ")}. Each line is one layer (y), with boxes of one block: x from-to, z from-to, then the block. Air is left out.`];
      null !== sD && zD.push(`The player's feet are at ${sD.map(Math.floor).join(" ")}, ${pD?"in this chunk":"outside this chunk"}.`);
      const jD = [];
      for (let kD = DD[1]; kD <= uD[1]; kD++) {
        const sD = dD(DD, JD, kD, FD).join("; "),
          UD = jD[jD.length - 1];
        (null === UD || void 0 === UD ? void 0 : UD.boxes) === sD ? UD.to = kD : jD.push({
          from: kD,
          to: kD,
          boxes: sD
        })
      }
      const tD = jD.filter((DD => "" !== DD.boxes));
      0 === tD.length && zD.push("It is all air.");
      let eD = zD.join("\n").length;
      for (const kD of tD) {
        const DD = `y${xD(kD.from,kD.to)}: ${kD.boxes}`;
        if (eD += DD.length + 1, eD > UD) {
          zD.push(`Cut short: the layers from y${kD.from} up aren't shown, as there are too many blocks.`);
          break
        }
        zD.push(DD)
      }
      return zD.join("\n")
    }
  },
  11899: (DD, JD, FD) => {
    function kD(DD) {
      return !(!DD.lobbyLeaderboardInfo && !DD.lobbyManage)
    }
    FD.d(JD, {
      e: () => kD
    })
  },
  12028: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => sD
    });
    var kD = FD(18);

    function sD() {
      return !kD.e.get("isTouchScreen") && null !== document.pointerLockElement
    }
  },
  44204: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => sD,
      i: () => xD
    });
    var kD = FD(7582);
    const sD = "particle-",
      UD = new Set(kD.b);

    function xD(DD) {
      return UD.has(DD)
    }
  },
  42415: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => xD,
      f: () => UD,
      h: () => sD
    });
    const kD = [.25, .5, 1, 2, 4, 8, 16];

    function sD(DD, JD) {
      const FD = kD;
      let sD = FD.indexOf(DD);
      return -1 === sD && (sD = FD.findIndex((JD => JD >= DD)), -1 === sD && (sD = FD.length - 1)), "up" === JD ? FD[Math.min(sD + 1, FD.length - 1)] : FD[Math.max(sD - 1, 0)]
    }

    function UD(DD) {
      return DD <= kD[0]
    }

    function xD(DD) {
      return DD >= kD[kD.length - 1]
    }
  },
  11944: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => dD,
      h: () => UD,
      l: () => xD,
      n: () => uD
    });
    var kD = FD(2742);

    function sD() {
      var DD, JD;
      return null !== (DD = null === (JD = kD.e.get("_spectatorHud")) || void 0 === JD ? void 0 : JD.watchingId) && void 0 !== DD ? DD : null
    }

    function UD() {
      return null !== sD()
    }

    function xD(DD) {
      return function() {
        UD() || DD(...arguments)
      }
    }

    function dD(DD, JD) {
      if (null === DD || void 0 === DD) return !1;
      const FD = sD();
      return null === FD ? JD(DD) : `${DD}` === `${FD}`
    }

    function uD(DD) {
      let JD = sD();
      return kD.e.subscribe("_spectatorHud", (() => {
        const FD = sD();
        FD !== JD && (JD = FD, DD(FD))
      }))
    }
  },
  41378: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => dD,
      f: () => xD
    });
    var kD = FD(6030);
    let sD = null,
      UD = null;

    function xD() {
      return UD ??= FD.e(306).then((() => FD(41180))).then((DD => {
        let {
          ITEM_SPRITES: JD,
          ITEM_SPRITES_WITHOUT_FILE: FD,
          ITEM_FILES_WITHOUT_SPRITE: UD
        } = DD;
        sD = function(DD, JD, FD) {
          const sD = new Set,
            UD = (0, kD.q)(JD);
          let xD = 0;
          for (const [kD, dD] of DD.entries()) kD === UD[xD] ? xD++ : sD.add(dD);
          if ("" !== FD)
            for (const dD of FD.split(kD.l)) sD.add(dD);
          return sD
        }(JD.split(kD.l), FD, UD)
      }), (DD => {
        throw UD = null, DD
      })), UD
    }

    function dD(DD) {
      var JD, FD;
      return null !== (JD = null === (FD = sD) || void 0 === FD ? void 0 : FD.has(DD)) && void 0 !== JD && JD
    }
  },
  7529: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => SD,
      g: () => GD
    });
    var kD = FD(1707),
      sD = FD(22);
    var UD = FD(424);
    var xD = FD(723);
    var dD = FD(4121),
      uD = FD(7532),
      pD = FD(7553),
      zD = FD(7563);
    class jD {
      constructor(DD, JD, FD, kD, sD, UD) {
        this.id = DD, this.type = JD, this.parameters = FD, this.tearDownNotification = kD, this.onDonePromise = sD, this.resolveRequest = UD
      }
    }
    const tD = new Set(["primary-fire", "alt-fire", "TouchDig", "TouchInteract", "TouchBoost"]);
    class eD {
      constructor(DD, JD, FD, kD, sD, UD) {
        this.id = DD, this.type = JD, this.parameters = FD, this.resolveRequest = kD, this.onDonePromise = sD, this.tearDownNotification = UD, this.mouseSub = null, this.stopInputActions = null, this.stopShellTicks = null, this.tickSub = null, this.implementation = void 0, this.isCompleted = !1;
        const xD = GD[JD];
        if (!xD) throw console.error(`No QTE implementation registered for type: ${JD}`), new Error(`No QTE implementation registered for type: ${JD}`);
        this.implementation = new xD(FD, (DD => {
          this.isCompleted = !0, this.resolveRequest(DD)
        }), this.tearDownNotification), this.setupInputHandlers()
      }
      setupInputHandlers() {
        this.mouseSub = sD.h.subscribe("QTEMouseState", (DD => {
          let {
            isDown: JD
          } = DD;
          this.isCompleted || this.implementation.handleMouseInput(JD)
        })), this.stopInputActions = (0, pD.k)((DD => {
          this.isCompleted || !tD.has(DD.action) && !(0, pD.h)(DD) || this.implementation.handleMouseInput(DD.down)
        })), this.tickSub = sD.h.subscribe("noaTick", (DD => {
          if (this.isCompleted) return;
          const JD = DD / 1e3;
          this.implementation.handleTick(JD)
        })), this.stopShellTicks = (0, uD.x)((() => {
          this.isCompleted || this.implementation.handleTick(dD.r / 1e3)
        }))
      }
      cleanup() {
        var DD, JD;
        this.mouseSub && (sD.h.unsubscribe(this.mouseSub), this.mouseSub = null), null === (DD = this.stopInputActions) || void 0 === DD || DD.call(this), this.stopInputActions = null, null === (JD = this.stopShellTicks) || void 0 === JD || JD.call(this), this.stopShellTicks = null, this.tickSub && (sD.h.unsubscribe(this.tickSub), this.tickSub = null)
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
    const yD = new kD.d,
      hD = new Map;
    let rD = null;
    const GD = {
      progressBar: class {
        constructor(DD, JD, FD) {
          var kD, sD, UD, xD;
          this.resolveRequest = JD, this.tearDownNotification = FD, this.progress = 0, this.tU = void 0, this.eU = void 0, this.yU = void 0, this.isCompleted = !1, this.clickCount = 0, this.parameters = void 0, this.type = "progressBar";
          const dD = DD;
          this.tU = null !== (kD = dD.tU) && void 0 !== kD ? kD : .075, this.eU = null !== (sD = dD.eU) && void 0 !== sD ? sD : 1, this.progress = null !== (UD = dD.jU) && void 0 !== UD ? UD : 30, this.yU = null !== (xD = dD.yU) && void 0 !== xD && xD, this.parameters = dD
        }
        handleMouseInput(DD) {
          DD && !this.isCompleted && (this.clickCount++, this.progress += this.eU, this.progress >= 100 && this.complete(!0))
        }
        handleTick() {
          if (!this.isCompleted)
            if (this.progress -= this.tU, this.yU && this.progress <= 0) this.complete(!1);
            else if (this.progress <= 0) this.progress = 0;
          else if (this.progress >= 100) return void this.complete(!0)
        }
        complete(DD) {
          this.isCompleted = !0, this.resolveRequest(DD)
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
        constructor(DD, JD, FD) {
          var kD;
          this.resolveRequest = JD, this.tearDownNotification = FD, this.startTime = void 0, this.timeWindowMs = void 0, this.isCompleted = !1, this.parameters = void 0, this.type = "timedClick", this.parameters = DD, this.timeWindowMs = null !== (kD = this.parameters.GU) && void 0 !== kD ? kD : 3e3, this.startTime = Date.now()
        }
        handleMouseInput(DD) {
          if (!DD || this.isCompleted) return;
          Date.now() - this.startTime <= this.timeWindowMs && this.complete(!0)
        }
        handleTick() {
          if (this.isCompleted) return;
          Date.now() - this.startTime > this.timeWindowMs && this.complete(!1)
        }
        complete(DD) {
          this.isCompleted = !0, this.resolveRequest(DD)
        }
        getState() {
          const DD = Date.now() - this.startTime,
            JD = Math.max(0, this.timeWindowMs - DD);
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              timeRemaining: JD,
              GU: this.timeWindowMs
            },
            isActive: !0
          }
        }
        tearDown() {
          this.tearDownNotification()
        }
      },
      gravityBar: class {
        constructor(DD, JD, FD) {
          var kD;
          this.resolveRequest = JD, this.tearDownNotification = FD, this.parameters = void 0, this.type = "gravityBar", this.catchZonePosition = .5, this.catchZoneVelocity = 0, this.isMouseDown = !1, this.moverPosition = .5, this.moverTarget = Math.random(), this.ticksUntilDirectionChange = void 0, this.progress = void 0, this.isCompleted = !1;
          const sD = DD;
          this.parameters = {
            ...sD,
            fU: UD.d.clamp(sD.fU, .05, 1)
          }, this.progress = null !== (kD = sD.jU) && void 0 !== kD ? kD : 30, this.ticksUntilDirectionChange = this.randomNumTicksUntilDirectionChange()
        }
        handleMouseInput(DD) {
          this.isMouseDown = DD
        }
        handleTick(DD) {
          this.isCompleted || (this.updateMover(), this.updateCatchZone(), this.updateProgress(DD))
        }
        updateMover() {
          this.ticksUntilDirectionChange--, (this.ticksUntilDirectionChange <= 0 || Math.abs(this.moverPosition - this.moverTarget) < .02) && this.pickNewMoverTarget();
          const DD = Math.sign(this.moverTarget - this.moverPosition);
          this.moverPosition += DD * this.parameters.nU * .004, this.moverPosition = Math.max(0, Math.min(1, this.moverPosition))
        }
        pickNewMoverTarget() {
          this.moverTarget = Math.random(), this.ticksUntilDirectionChange = this.randomNumTicksUntilDirectionChange()
        }
        randomNumTicksUntilDirectionChange() {
          const DD = UD.d.clamp(1 - .7 * this.parameters.qU, 0, 1.4);
          return Math.floor(60 * DD + 40 * Math.random())
        }
        updateCatchZone() {
          this.isMouseDown ? this.catchZoneVelocity += .001 * this.parameters.IU : this.catchZoneVelocity -= .001 * this.parameters.gravity, this.catchZoneVelocity *= .92, this.catchZoneVelocity = UD.d.clampAbs(this.catchZoneVelocity, .03), this.catchZonePosition += this.catchZoneVelocity;
          const DD = this.parameters.fU / 2,
            JD = DD,
            FD = 1 - DD;
          this.catchZonePosition <= JD ? (this.catchZonePosition = JD, this.catchZoneVelocity = 0) : this.catchZonePosition >= FD && (this.catchZonePosition = FD, this.catchZoneVelocity = 0)
        }
        isMoverInCatchZone() {
          const DD = this.parameters.fU / 2;
          return this.moverPosition >= this.catchZonePosition - DD && this.moverPosition <= this.catchZonePosition + DD
        }
        updateProgress(DD) {
          this.isMoverInCatchZone() ? this.progress += this.parameters.cU * DD : this.progress -= this.parameters.CU * DD, this.progress >= 100 ? (this.progress = 100, this.complete(!0)) : this.parameters.yU && this.progress <= 0 ? (this.progress = 0, this.complete(!1)) : this.progress < 0 && (this.progress = 0)
        }
        complete(DD) {
          this.isCompleted = !0, this.resolveRequest(DD)
        }
        getState() {
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              catchZonePosition: this.catchZonePosition,
              fU: this.parameters.fU,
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
        constructor(DD, JD, FD) {
          var kD, sD, xD, dD, uD;
          this.resolveRequest = JD, this.tearDownNotification = FD, this.startTime = void 0, this.speed = void 0, this.VU = void 0, this.isCompleted = !1, this.markerPosition = 0, this.parameters = void 0, this.type = "precisionBar";
          const pD = DD;
          this.parameters = {
            ...pD,
            speed: null !== (kD = pD.speed) && void 0 !== kD ? kD : .5,
            VU: UD.d.clamp(pD.VU, .05, 1),
            label: null !== (sD = pD.label) && void 0 !== sD ? sD : [{
              str: "Click when the marker is within the green zone."
            }],
            icon: null !== (xD = pD.icon) && void 0 !== xD ? xD : null,
            scale: null !== (dD = pD.scale) && void 0 !== dD ? dD : 1,
            rotation: null !== (uD = pD.rotation) && void 0 !== uD ? uD : 0
          }, this.speed = this.parameters.speed, this.VU = this.parameters.VU, this.startTime = Date.now()
        }
        handleMouseInput(DD) {
          if (DD) {
            this.updateMarkerPosition();
            const DD = Math.abs(this.markerPosition - .5) <= this.VU / 2;
            this.complete(DD)
          }
        }
        handleTick() {
          this.isCompleted || this.updateMarkerPosition()
        }
        updateMarkerPosition() {
          const DD = (Date.now() - this.startTime) / 1e3 * this.speed % 1;
          this.markerPosition = DD <= .5 ? 2 * DD : 2 - 2 * DD
        }
        complete(DD) {
          this.isCompleted = !0, this.resolveRequest(DD)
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
        constructor(DD, JD, FD) {
          this.resolveRequest = JD, this.tearDownNotification = FD, this.parameters = void 0, this.type = "rhythmClick", this.shrinkStartTime = void 0, this.isCompleted = !1, this.successes = 0, this.misses = 0, this.lastClickResult = null, this.parameters = DD, this.shrinkStartTime = Date.now()
        }
        handleMouseInput(DD) {
          if (!DD || this.isCompleted) return;
          const JD = this.getOuterCircleProgress();
          if (JD <= this.parameters.mU && JD >= -this.parameters.mU) {
            if (this.successes++, this.lastClickResult = !0, this.successes >= this.parameters.TU) return void this.complete(!0)
          } else this.handleMiss();
          this.shrinkStartTime = Date.now()
        }
        handleMiss() {
          this.misses++, this.lastClickResult = !1, !(0, xD.B)(this.parameters.KU) && this.misses > this.parameters.KU ? this.complete(!1) : this.shrinkStartTime = Date.now()
        }
        handleTick() {
          if (this.isCompleted) return;
          this.getOuterCircleProgress() < -this.parameters.mU && this.handleMiss()
        }
        getOuterCircleProgress() {
          return 1 - (Date.now() - this.shrinkStartTime) / this.parameters.iU
        }
        complete(DD) {
          this.isCompleted = !0, this.resolveRequest(DD)
        }
        getState() {
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              outerCircleProgress: this.getOuterCircleProgress(),
              successes: this.successes,
              TU: this.parameters.TU,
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

    function BD() {
      (0, zD.h)(dD.w.Qte, rD ? dD.w.Qte : 0), rD ? sD.h.zj("qteStateUpdated", rD.getState()) : sD.h.zj("qteStateUpdated", {
        type: null,
        typeSpecificParameters: null,
        isActive: !1
      })
    }
    class LD {
      constructor(DD, JD) {
        this.resultPromise = DD, this.tearDownQTE = JD
      }
      static create(DD, JD, FD) {
        const kD = Promise.race([DD, JD]);
        return new LD(kD, FD)
      }
      async getResult() {
        return await this.resultPromise
      }
    }
    class SD {
      static queueQTE(DD, JD, FD) {
        let kD, sD;
        const UD = new Promise((DD => {
            kD = DD
          })),
          xD = new Promise((DD => {
            sD = () => {
              DD("qteTornDown")
            }
          })),
          dD = Promise.race([UD, xD]).then((() => {})),
          uD = new jD(DD, JD, FD, sD, dD, kD);
        return hD.set(DD, uD), yD.enqueue(uD), rD || this.processNextQTE(), LD.create(UD, xD, sD)
      }
      static async processNextQTE() {
        if (rD || yD.isEmpty()) return void(yD.isEmpty() && rD && (rD = null, BD()));
        const DD = await yD.dequeue();
        if (!hD.has(DD.id)) return void await this.processNextQTE();
        hD.delete(DD.id);
        const JD = new eD(DD.id, DD.type, DD.parameters, DD.resolveRequest, DD.onDonePromise, DD.tearDownNotification);
        rD = JD, BD();
        try {
          await JD.waitUntilDone()
        } catch (FD) {
          console.error("Error while waiting for QTE to resolve:", FD.stack)
        }
        rD === JD && (rD.cleanup(), rD = null, BD()), await this.processNextQTE()
      }
      static cancelQTE(DD) {
        if (rD && rD.id === DD) return rD.tearDown(), rD = null, BD(), void this.processNextQTE();
        const JD = hD.get(DD);
        JD && (hD.delete(DD), JD.tearDownNotification())
      }
      static getCurrentState() {
        return rD ? rD.getState() : {
          type: null,
          parameters: null,
          state: null,
          isActive: !1
        }
      }
      static reset() {
        rD && (rD.tearDown(), rD = null), hD.forEach(((DD, JD) => {
          this.cancelQTE(JD)
        })), yD.emptyQueue(), hD.clear(), BD()
      }
    }
  },
  38188: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => yD,
      c: () => eD,
      g: () => zD,
      j: () => jD,
      n: () => uD,
      p: () => pD,
      s: () => dD
    });
    var kD = FD(1633),
      sD = FD(22);
    const UD = {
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

    function xD() {
      return (0, kD.n)("frame")
    }

    function dD(DD, JD) {
      if (!xD()) return JD();
      const FD = performance.now();
      try {
        return JD()
      } finally {
        const JD = performance.now() - FD;
        UD[DD] += JD, UD.maxMs = Math.max(UD.maxMs, JD)
      }
    }

    function uD(DD) {
      xD() && (DD ? UD.modelPageDraws++ : UD.pageDraws++)
    }

    function pD() {
      xD() && UD.workerDraws++
    }

    function zD() {
      xD() && UD.workerAskedMs < 0 && (UD.workerAskedMs = performance.now())
    }

    function jD() {
      xD() && UD.workerStartedMs < 0 && (UD.workerStartedMs = performance.now())
    }
    let tD = null;

    function eD() {
      return tD
    }

    function yD() {
      return {
        ...UD
      }
    }
    sD.h.subscribe("gameJoined", (() => {
      xD() && (UD.maxMs = 0, tD = {
        atJoin: yD(),
        joinedMs: performance.now()
      })
    }))
  },
  44186: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => VD,
      h: () => bD,
      i: () => nD,
      k: () => SD,
      m: () => qD
    });
    var kD = FD(916),
      sD = FD(105);
    const UD = new(FD(41221).b)(new URL(FD.p + FD.u(3), FD.b), {
      name: "blockIconWorker",
      type: "module"
    });
    var xD = FD(1104),
      dD = FD(3036),
      uD = FD(38188);
    const pD = 1e4,
      zD = 3e4;
    let jD = null,
      tD = null,
      eD = null,
      yD = !1,
      hD = 0;
    const rD = new Map;
    let GD = null;
    const BD = new Map,
      LD = new Map;

    function SD(DD) {
      const JD = new Promise(((JD, FD) => {
        const kD = new Image;
        kD.crossOrigin = "anonymous", kD.fetchPriority = "high", kD.onload = () => {
          JD(kD)
        }, kD.onerror = () => {
          FD(new Error(`A block icon's texture did not load: ${DD.slice(0,100)}`))
        }, kD.src = DD
      }));
      return (0, dD.h)(JD)
    }

    function fD(DD) {
      var JD, FD;
      yD || console.warn(`[blockIconWorker] block icons draw on the page, as the worker ${DD}`), yD = !0, null === (JD = jD) || void 0 === JD || JD.terminate(), jD = null, tD = null, BD.clear(), LD.clear();
      for (const kD of rD.values()) kD(null);
      rD.clear(), null === (FD = GD) || void 0 === FD || FD()
    }

    function nD() {
      return null !== tD
    }

    function qD() {
      return (0, uD.g)(), eD ??= async function() {
        if ("undefined" === typeof Worker || "undefined" === typeof OffscreenCanvas || "undefined" === typeof createImageBitmap) return;
        if ("page" === kD.e.ios_icon_worker_v1 && (0, sD.isWebKit)()) return;
        try {
          jD = await async function() {
            return await UD.ready(), UD.start()
          }()
        } catch (dD) {
          return void fD(`did not start (${String(dD)})`)
        }
        let DD = () => {};
        const JD = new Promise((JD => {
          DD = JD
        }));
        jD.onmessage = JD => {
          let {
            data: FD
          } = JD;
          if ("started" === FD.type) tD = jD, (0, uD.j)(), DD();
          else if ("failed" === FD.type) fD(`failed a draw (${FD.message})`);
          else {
            var kD;
            const DD = rD.get(FD.id);
            DD && ((0, uD.p)(), DD(FD.url), rD.delete(FD.id)), null === (kD = GD) || void 0 === kD || kD()
          }
        }, jD.onerror = JD => {
          JD.preventDefault(), fD(`stopped (${JD.message||"its script did not load or run"})`), DD()
        };
        const FD = `did not start in ${zD/1e3} s`;
        await (0, xD.i)(JD, zD, FD).catch((() => {
          fD(FD)
        }))
      }(), eD
    }

    function ID() {
      if (null !== GD || 0 === rD.size) return;
      const DD = new Promise((DD => {
          GD = DD
        })),
        JD = `did not answer in ${pD/1e3} s`;
      (0, xD.i)(DD, pD, JD).then((() => {
        GD = null, ID()
      }), (() => {
        GD = null, fD(JD)
      }))
    }

    function cD(DD, JD) {
      let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      DD.postMessage(JD, FD)
    }

    function CD(DD, JD, FD, kD) {
      let sD = JD.get(FD);
      return void 0 === sD && (sD = kD().then((async JD => {
        let {
          image: FD,
          request: kD
        } = JD;
        try {
          const JD = await createImageBitmap(FD);
          cD(DD, kD(JD), [JD])
        } catch (sD) {
          fD(`could not take an image (${String(sD)})`)
        }
      })), sD.catch((() => {
        JD.get(FD) === sD && JD.delete(FD)
      })), JD.set(FD, sD)), sD
    }
    async function ZD(DD, JD) {
      qD();
      const FD = tD;
      if (null === FD) return null;
      if (await DD(FD), tD !== FD) return null;
      const kD = ++hD;
      return new Promise((DD => {
        rD.set(kD, DD), cD(FD, JD(kD)), ID()
      }))
    }

    function VD(DD, JD, FD) {
      return ZD((JD => Promise.all([DD.top, DD.left, DD.right].map((DD => function(DD, JD) {
        return CD(DD, BD, JD, (async () => ({
          image: await SD(JD),
          request: DD => ({
            type: "texture",
            url: JD,
            bitmap: DD
          })
        })))
      }(JD, DD))))), (kD => ({
        type: "draw",
        id: kD,
        ...DD,
        size: JD,
        outlineWidth: FD
      })))
    }

    function bD(DD, JD, FD, kD) {
      return ZD((FD => function(DD, JD, FD) {
        return CD(DD, LD, JD, (async () => {
          const {
            texture: DD,
            ...kD
          } = await FD();
          return {
            image: await SD(DD),
            request: DD => ({
              type: "model",
              name: JD,
              bitmap: DD,
              geometry: kD
            })
          }
        }))
      }(FD, DD, JD)), (JD => ({
        type: "drawModel",
        id: JD,
        name: DD,
        size: FD,
        outlineWidth: kD
      })))
    }
  },
  44167: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => kD,
      d: () => sD
    });
    const kD = 100;
    class sD {
      constructor() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        this.shown = 0, this.lastReadAt = 0, this.breakingSince = 0, this.lastBreakingAt = Number.NEGATIVE_INFINITY, this.settleMs = void 0, this.settleMs = DD
      }
      read(DD, JD, FD) {
        const kD = Math.max(this.lastReadAt, this.lastBreakingAt + 200),
          sD = Math.max(0, this.shown - Math.max(0, DD - kD) / 1500);
        if (JD) {
          DD - this.lastBreakingAt > 200 && (this.breakingSince = DD), this.lastBreakingAt = DD;
          const JD = Math.min(1, Math.max(0, FD));
          this.shown = DD - this.breakingSince < this.settleMs ? Math.min(sD, JD) : JD
        } else this.shown = sD;
        return this.lastReadAt = DD, this.shown
      }
      reset() {
        this.shown = 0, this.lastBreakingAt = Number.NEGATIVE_INFINITY
      }
    }
  },
  11932: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => sD
    });
    var kD = FD(1501);

    function sD(DD, JD) {
      var FD, sD;
      try {
        const FD = (0, kD.d)();
        if ("function" === typeof FD) {
          const kD = new FD(DD, JD);
          if (kD.type === DD) return kD
        }
      } catch {}
      const UD = document.createEvent("Event");
      return UD.initEvent(DD, null !== (FD = null === JD || void 0 === JD ? void 0 : JD.bubbles) && void 0 !== FD && FD, null !== (sD = null === JD || void 0 === JD ? void 0 : JD.cancelable) && void 0 !== sD && sD), UD
    }
  },
  44150: (DD, JD, FD) => {
    FD.r(JD), FD.d(JD, {
      attachPlayGameSources: () => cs,
      playGameSources: () => Is
    });
    var kD = FD(2711),
      sD = FD(42593),
      UD = FD(7532),
      xD = FD(41551),
      dD = FD(44111),
      uD = FD(4161),
      pD = FD(2742);

    function zD(DD) {
      return (0, uD.f)(pD.e.get("_spectatorHud"), DD, pD.e.get(DD))
    }
    var jD = FD(22),
      tD = FD(2759);
    const eD = (0, tD.m)((function() {
        var DD, JD, FD, kD;
        return {
          health: null !== (DD = zD("_health")) && void 0 !== DD ? DD : null,
          maxHealth: null !== (JD = zD("_totalMaxHealth")) && void 0 !== JD ? JD : null,
          shield: null !== (FD = zD("_shield")) && void 0 !== FD ? FD : null,
          maxShield: null !== (kD = zD("maxShield")) && void 0 !== kD ? kD : null
        }
      }), [], (0, tD.j)("_health", "_totalMaxHealth", "_shield", "maxShield", "_spectatorHud")),
      yD = [{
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

    function hD(DD, JD) {
      return yD[(DD ? 2 : 0) + (JD ? 1 : 0)]
    }
    const rD = (0, tD.m)((function() {
      var DD;
      return null !== (DD = zD("_aura")) && void 0 !== DD ? DD : null
    }), [], (0, tD.j)("_aura", "_spectatorHud"));
    const GD = (0, tD.d)("chatRemoved");
    class BD {
      constructor() {
        this.shown = null, this.needed = null, this.neededSince = 0
      }
      update(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
        const FD = this.shown;
        return DD !== this.needed && (this.needed = DD, this.neededSince = JD, null === DD && (this.shown = null)), this.shown !== this.needed && JD - this.neededSince > 200 && (this.shown = this.needed), this.shown !== FD
      }
    }

    function LD(DD) {
      return [{
        translationKey: `touchKeys:${DD}`
      }]
    }
    const SD = {
      open: LD("open"),
      close: LD("close"),
      milk: LD("milk"),
      shear: LD("shear"),
      tame: LD("tame"),
      feed: LD("feed"),
      ride: LD("ride")
    };
    var fD = FD(7546),
      nD = FD(7543),
      qD = FD(43861),
      ID = FD(43880),
      cD = FD(44158),
      CD = FD(43873);
    (0, CD.l)(fD.tc.Chat, (DD => {
      if (DD.payloadKind !== nD.xc.Msgpack) return;
      const JD = function(DD) {
        if (null === DD || "object" !== typeof DD || !("content" in DD)) return null;
        const {
          chatMsgId: JD,
          worldCodeLineId: FD,
          content: kD,
          chatterEId: sD,
          chatterObjectsToReplay: UD,
          worldCodeOutput: xD
        } = DD;
        return {
          serverChatMsgId: null !== JD && void 0 !== JD ? JD : void 0,
          worldCodeLineId: null !== FD && void 0 !== FD ? FD : void 0,
          content: kD,
          chatterEId: void 0 === sD || null === sD ? void 0 : String(sD),
          chatterObjectsToReplay: UD,
          worldCodeOutput: null !== xD && void 0 !== xD ? xD : void 0
        }
      }((0, qD.e)(DD.payload));
      null !== JD && jD.h.zj("chat", JD, !0)
    })), (0, CD.l)(fD.tc.ChatRemoved, (DD => {
      if (DD.payloadKind === nD.xc.Msgpack) {
        const {
          chatMsgId: JD
        } = (0, qD.e)(DD.payload);
        jD.h.zj("chatRemoved", JD, !0)
      }
    }));
    const ZD = {
      chatReceived: (VD = function(DD) {
        var JD, FD, kD;
        return {
          id: DD,
          name: null !== (JD = cD.h.getName(DD)) && void 0 !== JD ? JD : null,
          local: (0, ID.g)() === DD,
          profileEffect: null !== (FD = null === (kD = (0, cD.l)(DD)) || void 0 === kD ? void 0 : kD.profileEffect) && void 0 !== FD ? FD : null
        }
      }, {
        watch: DD => (0, jD.j)("chat", (JD => {
          let {
            serverChatMsgId: FD,
            worldCodeLineId: kD,
            content: sD,
            chatterEId: UD,
            chatterObjectsToReplay: xD,
            worldCodeOutput: dD
          } = JD;
          null !== dD && void 0 !== dD && dD.consoleOnly || DD({
            serverChatMsgId: null !== FD && void 0 !== FD ? FD : null,
            worldCodeLineId: null !== kD && void 0 !== kD ? kD : null,
            content: sD,
            author: UD ? VD(UD) : null,
            hiddenFromReplay: !0 === xD
          })
        }))
      }),
      chatRemoved: GD
    };
    var VD;
    const bD = {
      sendChatMessage(DD) {
        var JD, FD;
        let {
          au: kD,
          channelName: sD
        } = DD;
        return null !== (JD = null === (FD = (0, xD.h)()) || void 0 === FD ? void 0 : FD.clientApi.sendChat(kD, sD)) && void 0 !== JD && JD
      }
    };
    var TD = FD(870),
      iD = FD(43822),
      mD = FD(2673);
    const KD = [0, 0, 0],
      ED = {
        codeBlockClickable(DD) {
          var JD;
          const FD = (0, xD.h)();
          if (null === FD || void 0 === FD || !FD.isSessionLive) return !1;
          const kD = FD.api;
          if (0 !== (iD.y.playerFlags(kD.apiView, 0) & iD.Sd.Crouching)) return !1;
          const sD = kD.queries.directorEntity(kD.localId) >= iD.Ab.BYTES ? kD.memoryData(kD.scratch(), iD.Ab.BYTES, 8, "the local player's DirectorEntity") : null;
          if (null === sD) return !1;
          for (let UD = 0; UD < 3; UD++) KD[UD] = iD.Ab.feet(sD, 0, UD);
          return KD[1] += iD.Ab.eyeHeight(sD, 0),
            function(DD, JD, FD) {
              return (0, mD.p)(DD, JD) < FD
            }(KD, DD, null !== (JD = pD.e.get("blockReach")) && void 0 !== JD ? JD : TD.g.Ue)
        }
      },
      YD = {
        clickCodeBlock(DD) {
          var JD;
          null === (JD = (0, xD.h)()) || void 0 === JD || JD.clickCodeBlock(DD)
        }
      };
    var MD = FD(43844),
      ND = FD(44161),
      aD = FD(734);
    const RD = ["description", "label"];
    var HD = FD(7529),
      oD = FD(43852),
      gD = FD(43835),
      vD = FD(43855);

    function PD(DD) {
      if (null === DD) return null;
      const JD = [];
      for (const FD of DD) {
        const DD = Object.keys(FD)[0];
        if ("qD" === DD) {
          const {
            str: DD,
            style: kD,
            clickableUrl: sD
          } = FD.qD, UD = Object.keys(DD)[0], xD = DD[UD];
          "string" !== UD && "styledEntityName" !== UD && "styledTranslatedText" !== UD || JD.push({
            str: xD,
            style: kD,
            clickableUrl: sD
          })
        } else JD.push(FD[DD])
      }
      return JD
    }
    const lD = {
      screenPos(DD) {
        var JD, FD;
        return null !== (JD = null === (FD = (0, xD.h)()) || void 0 === FD ? void 0 : FD.renderFrame.projectWorldPosToScreenPos(DD)) && void 0 !== JD ? JD : {
          x: 0,
          y: 0
        }
      }
    };
    let OD = !1;

    function QD() {
      OD || (OD = !0, (0, CD.l)(fD.tc.ProgressBarUpdate, (DD => {
        const JD = (0, vD.e)(DD);
        (0, vD.b)(JD) && jD.h.zj("progressBarUpdate", JD, !0)
      })), (0, CD.l)(oD.x, (DD => {
        const JD = (0, vD.d)(oD.x, DD);
        JD && jD.h.zj("middleScreenBarInitiate", {
          duration: JD.Fx,
          kx: JD.kx,
          horizBarRemOffset: JD.Ux
        }, !0)
      })), (0, CD.l)(fD.tc.RemoveMiddleScreenBar, (() => {
        jD.h.zj("middleScreenBarRemove")
      })), (0, CD.l)(oD.fb, (DD => {
        const JD = (0, vD.d)(oD.fb, DD);
        if (JD) {
          var FD;
          const DD = JD.CF ? null === (FD = (0, xD.h)()) || void 0 === FD ? void 0 : FD.renderFrame.projectDirectionToScreenPos(JD.CF) : void 0;
          jD.h.zj("sendHitmarker", {
            cF: JD.cF,
            screenPos: DD
          }, !0)
        }
      })), (0, CD.l)(oD.jb, (DD => {
        const JD = (0, vD.d)(oD.jb, DD);
        if (JD) {
          const {
            id: DD,
            position: FD,
            style: kD,
            nD: sD,
            ZD: UD
          } = JD;
          jD.h.zj("setDirectionArrow", {
            id: DD,
            position: FD,
            style: kD,
            text: PD(sD),
            ZD: UD
          }, !0)
        }
      })), (0, CD.l)(oD.f, (DD => {
        const JD = (0, vD.d)(oD.f, DD);
        JD && jD.h.zj("clearDirectionArrow", {
          id: JD.id
        }, !0)
      })), (0, CD.l)(oD.m, (DD => {
        const JD = (0, vD.d)(oD.m, DD);
        JD && jD.h.zj("flyingMiddleMessage", {
          content: PD(JD.Pk),
          lk: JD.lk,
          Ok: JD.Ok
        }, !0)
      })), (0, CD.l)(fD.tc.WorldVariation, (DD => {
        const JD = (0, vD.e)(DD);
        if ("string" === typeof JD) {
          const DD = JD === aD.g ? null : {
            message: `Currently loaded as variation: ${JD}`,
            type: "Warning"
          };
          jD.h.zj("showPermanentBottomMessage", DD, !0)
        }
      })), (0, CD.l)(oD.K, (DD => {
        const JD = (0, vD.d)(oD.K, DD);
        JD && function(DD, JD) {
          const {
            type: FD,
            params: kD
          } = function(DD) {
            const JD = DD.type;
            return {
              type: JD,
              params: DD[JD]
            }
          }(JD), sD = {
            ...kD
          };
          for (const UD of RD) sD[UD] && (sD[UD] = PD(sD[UD]));
          HD.c.queueQTE(DD, FD, sD).getResult().then((JD => {
            var FD;
            "boolean" === typeof JD && (null === (FD = (0, xD.h)()) || void 0 === FD || FD.send(gD.d.QteResponse, {
              qteId: DD,
              qteResponse: JD
            }))
          }))
        }(JD.id, JD.dU)
      })), (0, CD.l)(oD.Z, (DD => {
        const JD = (0, vD.d)(oD.Z, DD);
        "number" === typeof JD && HD.c.cancelQTE(JD)
      })), (0, CD.f)((() => {
        HD.c.reset()
      })), (0, CD.i)((() => {
        HD.c.reset()
      })), (0, CD.l)(fD.tc.EditItemCraftingRecipes, (DD => {
        const JD = (0, vD.e)(DD);
        (0, vD.b)(JD) && jD.h.zj("craftingRecipesEdited", {
          itemName: JD.craftingRecipeItemName,
          recipesForItem: JD.recipesForItem
        })
      })), (0, CD.l)(oD.V, (DD => {
        const JD = (0, vD.d)(oD.V, DD);
        JD && jD.h.zj("craftingRecipesEdited", {
          itemName: JD.rF,
          recipesForItem: []
        })
      })))
    }
    var XD = FD(18);
    const wD = [{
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

    function WD(DD) {
      return iD.y.playerFlags(DD.api.apiView, 0)
    }
    const AD = {
        freeCamera: (0, ID.c)((DD => () => {
          const JD = DD.isSessionLive && 0 !== (WD(DD) & iD.Sd.FreeCamMoves),
            FD = DD.freeCameraAllowed() && null === XD.e.get("scriptedCameraFacing");
          return wD[(FD ? 2 : 0) + (JD ? 1 : 0)]
        }), wD[0], (DD => (0, UD.t)(DD)))
      },
      DJ = {
        setFreeCameraMovesFly: DD => {
          var JD;
          null === (JD = (0, xD.h)()) || void 0 === JD || JD.setFreeCameraMovesFly(DD)
        }
      },
      JJ = {
        freeCameraPos: () => {
          const DD = (0, xD.h)();
          return null !== DD && void 0 !== DD && DD.isSessionLive && DD.renderFrame.hasView && 0 !== (WD(DD) & iD.Sd.FreeCam) ? DD.renderFrame.cameraPosition : null
        }
      };
    var FJ = FD(2686);
    let kJ = !1,
      sJ = !1;

    function UJ() {
      const DD = (0, xD.h)();
      if (null === DD || void 0 === DD || !DD.isSessionLive) return void(kJ = !1);
      const JD = 0 !== (iD.y.playerFlags(DD.api.apiView, 0) & iD.Sd.FreeCam);
      JD !== kJ && (kJ = JD, function(DD) {
        var JD, FD;
        const kD = (0, FJ.k)(null !== (JD = null === (FD = FJ.t.toggleFreeCam) || void 0 === FD ? void 0 : FD[0]) && void 0 !== JD ? JD : null);
        jD.h.zj("showBottomMessage", {
          message: `Free Camera ${DD?"Enabled":"Disabled"}${kD?` - Press ${kD} to toggle`:""}`,
          timeoutLength: 2e3,
          type: "Warning"
        })
      }(JD))
    }
    var xJ = FD(424),
      dJ = FD(42738);
    var uJ = FD(44167),
      pJ = FD(44175),
      zJ = FD(43875);
    const jJ = {
      interactPrompt: null,
      blockText: null,
      neededTool: null
    };
    let tJ = "off";

    function eJ(DD) {
      var JD;
      return null === DD ? null : {
        label: null !== (JD = (0, pJ.c)(DD, "interactionPrompt")) && void 0 !== JD ? JD : null
      }
    }
    const yJ = new Map([
      [iD.Fc.Open, {
        label: SD.open
      }],
      [iD.Fc.Close, {
        label: SD.close
      }],
      [iD.Fc.Milk, {
        label: SD.milk
      }],
      [iD.Fc.Shear, {
        label: SD.shear
      }],
      [iD.Fc.Tame, {
        label: SD.tame
      }],
      [iD.Fc.Feed, {
        label: SD.feed
      }],
      [iD.Fc.Ride, {
        label: SD.ride
      }]
    ]);
    class hJ {
      constructor() {
        this.target = jJ, this.az = iD.sd, this.optionName = null, this.pickaxe = new BD
      }
      read(DD) {
        var JD;
        const FD = iD.y.targetBlockId(DD.api.apiView, 0);
        FD !== this.az && (this.az = FD, this.optionName = FD === iD.sd ? null : `${DD.tables.getMetaInfo(FD).rootName}CrosshairText`);
        const kD = null === this.optionName ? null : null !== (JD = DD.tables.getClientOption(this.optionName)) && void 0 !== JD ? JD : null;
        this.pickaxe.update(function(DD, JD) {
          var FD, kD, sD;
          if (0 === (iD.y.playerFlags(DD.api.apiView, 0) & iD.Sd.Breaking) || JD === iD.sd || 0 === JD) return null;
          const {
            tables: UD
          } = DD;
          if (!0 === UD.getClientOption("creative")) return null;
          const xD = UD.nameOfId(JD),
            dD = null === (FD = DD.items.held()) || void 0 === FD ? void 0 : FD.name,
            uD = null !== (kD = UD.getItemStat(xD, "harvestLevel")) && void 0 !== kD ? kD : 0;
          return (0, xJ.Rc)({
            blockHarvestType: UD.getDefaultItemStat(xD, "harvestType"),
            blockHarvestLevel: UD.getDefaultItemStat(xD, "harvestLevel"),
            harvestLevel: uD,
            heldToolType: void 0 === dD ? void 0 : UD.getDefaultItemStat(dD, "harvests"),
            heldToolLevel: void 0 === dD ? void 0 : UD.getDefaultItemStat(dD, "level")
          }) && null !== (sD = dJ.n[uD]) && void 0 !== sD ? sD : null
        }(DD, FD)), DD.watchPromptPick(tJ);
        const sD = "touch" === tJ ? function(DD) {
          var JD;
          const FD = DD.interactLabel;
          return FD === iD.Fc.Entity ? eJ(DD.promptEntity) : FD === iD.Fc.TameWith ? {
            label: (kD = DD.tables.nameOfId(DD.interactIcon), [{
              translationKey: "touchKeys:tameWith"
            }, " ", {
              icon: kD
            }])
          } : null !== (JD = yJ.get(FD)) && void 0 !== JD ? JD : null;
          var kD
        }(DD) : eJ(DD.promptEntity);
        return this.target = (0, tD.p)(this.target, {
          interactPrompt: sD,
          blockText: kD,
          neededTool: this.pickaxe.shown
        }), this.target
      }
    }
    let rJ = null;
    const GJ = {
        current: () => {
          var DD, JD;
          return null !== (DD = null === (JD = rJ) || void 0 === JD ? void 0 : JD.target) && void 0 !== DD ? DD : jJ
        },
        watch: DD => {
          let JD = null;
          const FD = (0, ID.k)((FD => {
            const kD = new hJ;
            JD = kD, rJ = kD;
            let sD = kD.read(FD);
            DD(sD);
            const xD = (0, UD.x)((() => {
              const JD = kD.read(FD);
              JD !== sD && (sD = JD, DD(JD))
            }));
            return () => {
              xD(), FD.watchPromptPick("off")
            }
          }));
          return () => {
            FD(), rJ === JD && (rJ = null)
          }
        }
      },
      BJ = new uJ.d(uJ.b);
    const LJ = {
        health: eD,
        aura: rD,
        hotbar: zJ.d.states.hotbar,
        heldItemAim: zJ.d.states.heldItemAim,
        crouching: (0, ID.c)((DD => function(DD) {
          const JD = () => 0 !== (iD.y.playerFlags(DD.apiView, 0) & iD.Sd.Crouching);
          return {
            current: JD,
            watch(DD) {
              let FD = JD();
              return (0, UD.t)((() => {
                const kD = JD();
                kD !== FD && (FD = kD, DD(kD))
              }))
            }
          }
        }(DD.api).current), !1, (DD => (0, UD.t)(DD))),
        flight: (0, ID.c)((DD => () => function(DD) {
          const JD = iD.y.playerFlags(DD.apiView, 0);
          return hD(0 !== (JD & iD.Sd.CanFly), 0 !== (JD & iD.Sd.Flying))
        }(DD.api)), hD(!1, !1), (DD => (0, UD.t)(DD))),
        gliderBoostFuel: (0, ID.c)((DD => () => iD.y.gliderBoostFuel(DD.api.apiView, 0)), 0, (DD => (0, UD.t)(DD))),
        crosshairTarget: GJ
      },
      SJ = {
        hotbarSlotRequested: zJ.d.events.hotbarSlotRequested,
        hotbarScrolled: zJ.d.events.hotbarScrolled,
        numberKeyPressed: zJ.d.events.numberKeyPressed,
        shotDamageToShow: (fJ = DD => !0 === (0, pJ.c)(DD, "showDamageAmounts"), {
          watch: DD => (0, jD.j)("shotPlayer", (JD => {
            let {
              playerId: FD,
              damage: kD,
              wasCrit: sD,
              distance: UD
            } = JD;
            fJ(FD) && DD({
              damage: kD,
              wasCrit: sD,
              distance: UD
            })
          }))
        })
      };
    var fJ;
    const nJ = {
        selectHotbarSlot: zJ.d.commands.selectHotbarSlot,
        setCrosshairInteractPrompt: DD => {
          tJ = DD
        }
      },
      qJ = {
        momentumFrac: function() {
          var DD, JD, FD;
          const kD = (0, xD.h)(),
            sD = null === kD || void 0 === kD || null === (DD = kD.items.held()) || void 0 === DD || null === (JD = DD.attributes) || void 0 === JD || null === (FD = JD.customAttributes) || void 0 === FD ? void 0 : FD.enchantments;
          if (null === kD || null === sD || void 0 === sD || !sD.Momentum) return BJ.reset(), 0;
          const UD = kD.api.apiView,
            dD = 0 !== (iD.y.playerFlags(UD, 0) & iD.Sd.Breaking);
          return BJ.read(performance.now(), dD, iD.y.momentumFrac(UD, 0))
        }
      };
    var IJ = FD(43830);
    const cJ = {
      lobbyManage(DD) {
        var JD;
        null === (JD = (0, xD.h)()) || void 0 === JD || JD.send(gD.d.LobbyManage, DD)
      }
    };
    var CJ = FD(757),
      ZJ = FD(41869),
      VJ = FD(12028),
      bJ = FD(2088),
      TJ = FD(4121),
      iJ = FD(7553);
    let mJ = !1;

    function KJ(DD) {
      mJ = DD
    }

    function EJ() {
      "inGame" !== XD.e.get("gameState") || (0, bJ.t)() || jD.h.zj("ctrlCrouchWithoutFullscreen")
    }
    let YJ = !1;
    const MJ = {
        OpenEmoteWheel: () => {
          KJ(!0), YJ = !0, queueMicrotask((() => {
            YJ && (YJ = !1, jD.h.zj("requestEmoteWheelHoldOpen"))
          }))
        },
        ToggleFullCoordinateOverlay: () => {
          jD.h.zj("toggleFullCoordinateOverlay")
        },
        KeyYPressed: () => {
          (0, ZJ.b)() || jD.h.zj("YKeyPressed")
        },
        KeyXPressed: () => {
          (0, ZJ.b)() || jD.h.zj("XKeyPressed")
        },
        CtrlCrouch: EJ,
        "primary-fire": () => {
          jD.h.zj("mouseState", {
            Lx: CJ.e.DownFirePrimary,
            isDown: !0
          })
        },
        "alt-fire": () => {
          jD.h.zj("mouseState", {
            Lx: CJ.e.DownFireSecondary,
            isDown: !0
          })
        },
        TouchHold: () => {
          jD.h.zj("mouseState", {
            Lx: CJ.e.TouchDownLong,
            isDown: !0
          })
        }
      },
      NJ = {
        OpenEmoteWheel: () => {
          KJ(!1), YJ ? (YJ = !1, (0, VJ.d)() || jD.h.zj("requestEmoteWheelHoldOpen")) : jD.h.zj("requestEmoteWheelHoldRelease")
        },
        CtrlCrouch: EJ,
        "primary-fire": () => {
          jD.h.zj("mouseState", {
            Lx: CJ.e.UpFirePrimary,
            isDown: !1
          })
        },
        "alt-fire": () => {
          jD.h.zj("mouseState", {
            Lx: CJ.e.UpFireSecondary,
            isDown: !1
          })
        },
        TouchDig: () => {
          jD.h.zj("mouseState", {
            Lx: CJ.e.UpFirePrimary,
            isDown: !1
          })
        }
      };
    let aJ = !1;

    function RJ() {
      aJ || (aJ = !0, (0, iJ.k)((DD => {
        if ((0, sD.c)()) return;
        const JD = (0, iJ.h)(DD) ? "primary-fire" : DD.action;
        var FD;
        if (DD.down) {
          if (0 === (DD.flags & TJ.b.Synthetic)) {
            var kD;
            null === (kD = MJ[JD]) || void 0 === kD || kD.call(MJ)
          }
        } else null === (FD = NJ[JD]) || void 0 === FD || FD.call(NJ)
      })))
    }
    var HJ = FD(414),
      oJ = FD(1324),
      gJ = FD(105),
      vJ = FD(4192),
      PJ = FD(27),
      lJ = FD(43995),
      OJ = FD(44180),
      QJ = FD(1725),
      XJ = FD(4144);
    let wJ = !1;
    const WJ = {
      sendCodeCollab(DD) {
        var JD;
        null === (JD = (0, xD.h)()) || void 0 === JD || JD.send(gD.d.CodeCollab, (0, gD.l)(DD), (0, XJ.g)(DD))
      }
    };
    var AJ = FD(11899),
      DF = FD(11932);
    let JF = null,
      FF = !1,
      kF = null;

    function sF() {
      return "inGame" === XD.e.get("gameState") && !(0, ZJ.b)()
    }
    const UF = {
        OpenInventory: DD => {
          (0, bJ.Q)(DD, "inventory", (0, IJ.o)())
        },
        OpenShop: DD => {
          JF && sF() && (0, bJ.W)(DD, HJ.n.SHOP, !JF.shopIsEmpty(pD.e.get("shopInfo")))
        },
        OpenLobbyLeaderboard: DD => {
          var JD, FD;
          sF() && (0, bJ._)(DD, (0, AJ.e)({
            lobbyLeaderboardInfo: pD.e.get("lobbyLeaderboardInfo"),
            lobbyManage: pD.e.get("lobbyManage")
          }), null !== (JD = null === (FD = JF) || void 0 === FD ? void 0 : FD.getClientGameLeaderboardKey()) && void 0 !== JD ? JD : null)
        },
        OpenTasksAndLeaderboard: DD => {
          var JD;
          const FD = null === (JD = JF) || void 0 === JD ? void 0 : JD.getClientGameMapKey();
          FD ? (0, bJ.cb)(DD, !0, FD) : (0, bJ.Q)(DD, "retentionFeatures", !(!pD.e.get("_tasks") && !pD.e.get("_availableLeaderboards")))
        },
        OpenInviteLink: vJ.h,
        OpenCodeEditor: DD => {
          sF() && function(DD) {
            const JD = (0, xD.h)(),
              FD = null !== JD && void 0 !== JD && JD.isSessionLive ? JD.api : null,
              kD = FD ? FD.PB(FD.localId) : null;
            (0, bJ.db)(DD, null !== kD && (0, XJ.d)((0, QJ.d)()), (() => {
              (0, XJ.l)(kD, "key")
            }))
          }(DD)
        },
        HideUi: () => {
          jD.h.zj("showUi", !1)
        }
      },
      xF = {
        HideUi: () => {
          jD.h.zj("showUi", !0)
        }
      };

    function dF() {
      FF || (FF = !0, FD.e(212).then((() => FD(66120))).then((DD => {
        JF = DD
      }), (DD => {
        console.error("[bloxd-wasm-client] the menu keys' checks did not load", DD)
      })), (0, lJ.D)((DD => {
        DD || !(0, lJ.l)() || (0, gJ.isMobile)() || !PJ.h.getItem("disableFullscreen") || (0, bJ.t)() || (oJ.d.openEscMenu(), (0, OJ.k)())
      })), (0, iJ.k)((DD => {
        let {
          action: JD,
          down: FD,
          press: kD
        } = DD;
        var UD, xD;
        (0, sD.c)() || (FD ? null === (UD = UF[JD]) || void 0 === UD || UD.call(UF, function(DD) {
          var JD;
          if (0 === DD || (null === (JD = kF) || void 0 === JD ? void 0 : JD.press) !== DD) {
            const JD = {
              press: DD,
              event: (0, DF.e)("inputAction")
            };
            kF = JD, queueMicrotask((() => {
              kF === JD && (kF = null)
            }))
          }
          return kF.event
        }(kD)) : null === (xD = xF[JD]) || void 0 === xD || xD.call(xF))
      })))
    }

    function uF(DD) {
      let {
        taskId: JD,
        progress: FD
      } = DD;
      const kD = pD.e.get("_tasks");
      null !== kD && void 0 !== kD && kD[JD] && pD.e.apply({
        _tasks: {
          ...kD,
          [JD]: {
            ...kD[JD],
            progress: FD
          }
        }
      })
    }
    jD.h.subscribe("clientTaskProgress", (DD => {
      uF(DD)
    }));
    var pF = FD(409),
      zF = FD(123),
      jF = FD(1710),
      tF = FD(1942),
      eF = FD(41849);
    var yF = FD(1748),
      hF = FD(1508);
    const rF = new Map;

    function GF() {
      jD.h.zj("clearUiRequests");
      for (const DD of rF.values()) DD.tearDownNotification();
      rF.clear()
    }
    const BF = {
      completeTask(DD) {
        var JD;
        null === (JD = (0, xD.h)()) || void 0 === JD || JD.send(gD.d.CompleteTask, (0, gD.n)(DD))
      },
      setServerCookie(DD) {
        var JD;
        let {
          key: FD,
          value: kD
        } = DD;
        null === (JD = (0, xD.h)()) || void 0 === JD || JD.send(gD.d.GeneralCookieSet, (0, gD.x)({
          Yz: FD,
          Mz: kD
        }))
      },
      achievementRequest(DD) {
        var JD;
        null === (JD = (0, xD.h)()) || void 0 === JD || JD.send(gD.d.AchievementRequest, (0, gD.e)(JSON.stringify(DD)))
      },
      answerUiRequest(DD) {
        var JD;
        let {
          id: FD,
          Ix: kD
        } = DD;
        null === (JD = (0, xD.h)()) || void 0 === JD || JD.send(gD.d.UiRequestResp, (0, gD.U)({
          Eu: FD,
          Yu: kD,
          Mu: 5
        }))
      },
      chooseRewardedAd(DD) {
        var JD;
        let {
          id: FD,
          Ix: kD
        } = DD;
        null === (JD = (0, xD.h)()) || void 0 === JD || JD.send(gD.d.UiRequestResponded, (0, gD.S)({
          id: FD,
          Ix: kD
        }))
      },
      requestLeaderboard(DD) {
        var JD;
        let {
          category: FD,
          timeframe: kD,
          seeTop: sD
        } = DD;
        null === (JD = (0, xD.h)()) || void 0 === JD || JD.send(gD.d.LeaderboardRequest, {
          category: FD,
          timeframe: kD,
          seeTop: sD
        })
      }
    };
    let LF = !1;

    function SF() {
      LF || (LF = !0, (0, CD.l)(oD.j, (DD => {
        const JD = (0, vD.d)(oD.j, DD);
        "string" === typeof JD && Promise.resolve().then((() => FD(5128))).then((DD => {
          let {
            onCosmeticPackGranted: FD
          } = DD;
          FD(JD)
        }))
      })), (0, CD.l)(oD.ib, (DD => {
        const JD = (0, vD.d)(oD.ib, DD);
        "number" === typeof JD && jD.h.zj("serverUpdating", Date.now() + JD, !0)
      })), (0, CD.l)(oD.I, (DD => {
        const JD = (0, vD.d)(oD.I, DD);
        if ((0, vD.b)(JD)) {
          const {
            qF: DD,
            IF: FD
          } = JD;
          ! function(DD) {
            let {
              qF: JD,
              IF: FD
            } = DD;
            const kD = null !== JD && void 0 !== JD ? JD : (0, QJ.d)().gameNameWithVariation;
            (0, pF.D)(kD) && ((0, eF.m)(), (0, jF.ab)((() => {
              console.log("Received matchmaking order from game server to game", JD), (0, XD.m)("inGameReplay"), (0, tF.navigatePreserveSearch)((0, zF.c)(kD, null !== FD && void 0 !== FD ? FD : void 0))
            }), "video_start"))
          }({
            qF: "string" === typeof DD ? DD : null,
            IF: "string" === typeof FD ? FD : null
          })
        }
      })), (0, CD.l)(fD.tc.NewUiRequest, (DD => {
        const JD = (0, vD.e)(DD);
        (0, vD.b)(JD) && "number" === typeof JD.id && (0, vD.b)(JD.clientParameters) && function(DD, JD) {
          jD.h.zj("newUiRequest", {
            id: DD,
            clientParameters: JD
          }, !0)
        }(JD.id, JD.clientParameters)
      })), (0, CD.l)(oD.ab, (DD => {
        const JD = (0, vD.d)(oD.ab, DD);
        "number" === typeof JD && function(DD) {
          jD.h.zj("removeUiRequest", DD, !0);
          const JD = rF.get(DD);
          JD && (JD.tearDownNotification(), rF.delete(DD))
        }(JD)
      })), (0, CD.i)(GF), (0, CD.l)(fD.tc.UiRequestPopup, (DD => {
        const JD = (0, vD.e)(DD);
        if ((0, vD.b)(JD) && "number" === typeof JD.id && ("string" === typeof JD.text || (0, vD.b)(JD.text) && "string" === typeof JD.text.translationKey)) {
          const DD = JD.id;
          ! function(DD, JD, FD, sD) {
            const UD = "string" === typeof JD ? {
                translationKey: JD
              } : JD,
              xD = yF.NotificationProvider.showPromptPopup({
                title: UD.translationKey,
                textOpts: {
                  title: (0, hF.h)(UD.params, kD.gameBridge.latest("hiddenPlayerNames"))
                },
                confirmText: "general:yes",
                cancelText: "general:no",
                destructive: FD,
                unlockPointerKey: "uiRequestPopup"
              });
            rF.set(DD, xD), xD.getResult().then((JD => {
              rF.delete(DD), "notificationTornDown" !== JD && sD(JD)
            }))
          }(DD, JD.text, !0 === JD.destructive, (JD => {
            BF.answerUiRequest({
              id: DD,
              Ix: JD
            })
          }))
        }
      })), (0, CD.l)(fD.tc.TopRightHelper, (DD => {
        const JD = (0, vD.e)(DD);
        void 0 !== JD && jD.h.zj("TopRightHelper", JD, !0)
      })), (0, CD.l)(fD.tc.TaskProgress, (DD => {
        const JD = (0, vD.e)(DD);
        (0, vD.b)(JD) && "string" === typeof JD.taskId && "number" === typeof JD.progress && uF({
          taskId: JD.taskId,
          progress: JD.progress
        })
      })))
    }
    const fF = TD.g.Fe / 2,
      nF = [fF, -fF, -fF, -fF, fF, fF, -fF, fF],
      qF = [0, 0, 0];

    function IF(DD, JD, FD) {
      for (let kD = 0; kD < DD.length; kD += 2)
        if (DD[kD] === JD && DD[kD + 1] === FD) return !0;
      return !1
    }
    const cF = {
      blocksStandingOn: function() {
        const DD = (0, xD.h)();
        if (null === DD) return [];
        const {
          api: JD,
          chunks: FD,
          tables: kD
        } = DD;
        if (!JD.readPosition(JD.localId, qF)) return [];
        const [sD, UD, dD] = qF, uD = Math.ceil(UD) - 1, pD = [], zD = [];
        for (let xD = 0; xD < nF.length; xD += 2) {
          const DD = sD + nF[xD],
            JD = dD + nF[xD + 1];
          if (Number.isInteger(DD) || Number.isInteger(JD)) continue;
          const UD = Math.floor(DD),
            jD = Math.floor(JD);
          if (IF(zD, UD, jD)) continue;
          const tD = FD.az(UD, uD, jD);
          kD.isSolidBlockId(tD) && (zD.push(UD, jD), pD.push(kD.nameOfId(tD)))
        }
        return pD
      },
      dropAhead: function() {
        const DD = (0, xD.h)();
        return null !== DD && 0 !== (iD.y.playerFlags(DD.api.apiView, 0) & iD.Sd.DropAhead)
      }
    };
    var CF = FD(42415),
      ZF = FD(43960),
      VF = FD(39050),
      bF = FD(43887);
    const TF = new Set(["replayLoad", "replaySave", "replaySaveAs", "replayTimelineZoomIn", "replayTimelineZoomOut"]),
      iF = new Set(["replaySkipBack", "replaySkipForward", "replaySpeedUp", "replaySpeedDown", "replayRecordKeyframe"]);

    function mF() {
      const DD = new Set;
      return {
        add: JD => (DD.add(JD), () => {
          DD.delete(JD)
        }),
        fire() {
          for (const JD of DD) JD()
        }
      }
    }
    const KF = Object.freeze([]);

    function EF(DD, JD) {
      let FD, {
        rereads: kD,
        followLocalId: sD
      } = JD;
      const xD = () => (FD = (0, tD.p)(FD, DD()), FD);
      return {
        current: xD,
        watch(DD) {
          const JD = (0, cD.d)((JD => {
            kD(JD) && DD(xD())
          }));
          if (!sD) return JD;
          let FD = (0, ID.g)();
          const dD = (0, UD.x)((() => {
            const JD = (0, ID.g)();
            JD !== FD && (FD = JD, DD(xD()))
          }));
          return () => {
            JD(), dD()
          }
        }
      }
    }
    const YF = {
        players: EF((function() {
          const DD = cD.h.ids(),
            JD = {};
          for (const UD of DD) {
            var FD, kD, sD;
            JD[UD] = {
              name: null !== (FD = cD.h.getName(UD)) && void 0 !== FD ? FD : null,
              ranks: null !== (kD = cD.h.getSetting(UD, "ranks")) && void 0 !== kD ? kD : KF,
              cosmetics: null !== (sD = (0, cD.l)(UD)) && void 0 !== sD ? sD : null
            }
          }
          return {
            ids: DD,
            byId: JD,
            localId: (0, ID.g)()
          }
        }), {
          rereads: DD => "roster" !== DD.kind || DD.members || DD.settings.has("ranks"),
          followLocalId: !0
        }),
        lobbyLeaderboardRows: EF((function() {
          const DD = {};
          for (const sD of cD.h.ids()) {
            var JD, FD, kD;
            DD[sD] = {
              colour: null !== (JD = cD.h.getSetting(sD, "colorInLobbyLeaderboard")) && void 0 !== JD ? JD : null,
              values: null !== (FD = cD.h.getSetting(sD, "lobbyLeaderboardValues")) && void 0 !== FD ? FD : null,
              tags: null !== (kD = cD.h.getSetting(sD, "lobbyLeaderboardTags")) && void 0 !== kD ? kD : null
            }
          }
          return DD
        }), {
          rereads: function(DD) {
            if ("roster" !== DD.kind) return "reset" === DD.kind;
            const {
              members: JD,
              settings: FD
            } = DD;
            return JD || FD.has("colorInLobbyLeaderboard") || FD.has("lobbyLeaderboardValues") || FD.has("lobbyLeaderboardTags")
          },
          followLocalId: !1
        })
      },
      MF = {
        cosmeticsUpdated: {
          watch: DD => (0, cD.d)((JD => {
            if ("cosmetics" !== JD.kind) return;
            const FD = (0, ID.g)();
            DD(JD.updates.map((DD => {
              let {
                GD: JD,
                BD: kD,
                LD: sD
              } = DD;
              return {
                local: JD === FD,
                BD: kD,
                LD: sD
              }
            })))
          }))
        }
      };
    var NF = FD(5698),
      aF = FD(2481),
      RF = FD(1186),
      HF = FD(44046);
    let oF = !1,
      gF = null;
    var vF = FD(38759);
    const PF = {
      setShopOpen(DD) {
        var JD;
        null === (JD = (0, xD.h)()) || void 0 === JD || JD.send(gD.d.ShopMenuChanged, (0, gD.P)(DD))
      },
      buyShopItem(DD) {
        var JD;
        let {
          categoryKey: FD,
          itemKey: kD,
          userInput: sD
        } = DD;
        null === (JD = (0, xD.h)()) || void 0 === JD || JD.send(gD.d.ItemBought, {
          categoryKey: FD,
          itemKey: kD,
          shopVersion: pD.e.get("_shopVersion"),
          userInput: sD
        })
      },
      saveBedwarsQuickBuy(DD) {
        var JD;
        let {
          pins: FD
        } = DD;
        null === (JD = (0, xD.h)()) || void 0 === JD || JD.clientApi.sendMessageToServer(vF.c, {
          bedwarsQuickBuyPins: FD
        })
      }
    };
    let lF = !1;
    var OF = FD(7563);
    const QF = TJ.w.LookFrozen | TJ.w.ClicksSuppressed;

    function XF(DD, JD) {
      var FD;
      null !== (FD = (0, xD.h)()) && void 0 !== FD && FD.send(DD, JD) || console.warn(`[bloxd-wasm-client] message ${DD} not sent: no live game or the core's command ring is full`)
    }(0, CD.l)(oD.kb, (DD => {
      const JD = (0, vD.d)(oD.kb, DD);
      void 0 !== JD && jD.h.zj("setDiscordReportKey", JD)
    }));
    const wF = {
      ignorePlayer(DD) {
        XF(gD.d.IgnoreUser, (0, gD.A)({
          Ap: DD
        }))
      },
      reportPlayer(DD) {
        let {
          playerId: JD,
          chatMsgId: FD,
          contextChatMsgIds: kD,
          policy: sD,
          details: UD
        } = DD;
        XF(gD.d.UserReport, (0, gD.cb)({
          oz: JD,
          gz: FD,
          policy: sD,
          Vz: UD,
          vz: kD
        }))
      },
      reportWorldCodeChat(DD) {
        let {
          chatMsgId: JD,
          policy: FD,
          details: kD
        } = DD;
        XF(gD.d.UserReport, (0, gD.cb)({
          oz: "",
          gz: JD,
          policy: FD,
          Vz: kD,
          vz: []
        }))
      },
      requestDiscordReportKey(DD) {
        XF(gD.d.ReqDiscordReportKey, (0, gD.K)(DD))
      },
      reportLobbyOrGame(DD) {
        let {
          target: JD,
          policy: FD,
          details: kD
        } = DD;
        "customGame" === JD ? XF(gD.d.CustomGameReport, (0, gD.q)({
          policy: FD,
          Vz: kD
        })) : XF(gD.d.LobbyReport, (0, gD.E)({
          policy: FD,
          Vz: kD
        }))
      },
      updateMyCosmetic(DD) {
        XF(gD.d.UpdateMyCosmetic, (0, gD.ab)(DD))
      },
      holdEmoteWheel(DD) {
        !DD || mJ ? (0, OF.h)(QF, DD ? QF : 0) : jD.h.zj("requestEmoteWheelHoldRelease")
      }
    };
    var WF = FD(44184),
      AF = FD(12684);
    const Dk = [0, 0, 0],
      Jk = [0, 0, 0],
      Fk = [0, 0, 0],
      kk = {
        blockAtViewPoint(DD) {
          let {
            x: JD,
            y: FD
          } = DD;
          const kD = (0, xD.h)();
          if (null === kD || void 0 === kD || !kD.renderFrame.hasView) return null;
          const {
            renderFrame: sD,
            clientApi: UD,
            api: dD
          } = kD;
          let uD = 0;
          return function(DD, JD, FD, kD, sD, UD) {
            const xD = [Math.floor(JD[0]), Math.floor(JD[1]), Math.floor(JD[2])],
              dD = [0, 0, 0],
              uD = [1 / 0, 1 / 0, 1 / 0],
              pD = [1 / 0, 1 / 0, 1 / 0];
            for (let tD = 0; tD < 3; tD++) dD[tD] = Math.sign(FD[tD]), 0 !== dD[tD] && (pD[tD] = Math.abs(1 / FD[tD]), uD[tD] = (xD[tD] + (dD[tD] > 0 ? 1 : 0) - JD[tD]) / FD[tD]);
            let zD = 0,
              jD = Math.abs(FD[0]) > Math.abs(FD[1]) ? 0 : 1;
            for (Math.abs(FD[2]) > Math.abs(FD[jD]) && (jD = 2); zD <= kD;) {
              if (DD(xD[0], xD[1], xD[2])) return sD[0] = xD[0], sD[1] = xD[1], sD[2] = xD[2], UD[0] = 0, UD[1] = 0, UD[2] = 0, UD[jD] = -dD[jD], !0;
              jD = uD[0] < uD[1] ? 0 : 1, uD[2] < uD[jD] && (jD = 2), zD = uD[jD], xD[jD] += dD[jD], uD[jD] += pD[jD]
            }
            return !1
          }(((DD, JD, FD) => (uD = UD.getBlockId(DD, JD, FD), 0 !== uD)), sD.cameraPosition, function(DD, JD, FD, kD) {
            const sD = 2 * JD - 1,
              UD = 1 - 2 * FD,
              xD = DD(0) - sD * DD(3),
              dD = DD(4) - sD * DD(7),
              uD = DD(8) - sD * DD(11),
              pD = DD(1) - UD * DD(3),
              zD = DD(5) - UD * DD(7),
              jD = DD(9) - UD * DD(11);
            kD[0] = dD * jD - uD * zD, kD[1] = uD * pD - xD * jD, kD[2] = xD * zD - dD * pD;
            const tD = kD[0] * DD(3) + kD[1] * DD(7) + kD[2] * DD(11) < 0 ? -1 : 1,
              eD = Math.hypot(kD[0], kD[1], kD[2]) * tD;
            return kD[0] /= eD, kD[1] /= eD, kD[2] /= eD, kD
          }((DD => iD.y.viewProj(dD.apiView, 0, DD)), JD, FD, Dk), 128, Jk, Fk) ? {
            pos: [Jk[0], Jk[1], Jk[2]],
            normal: [Fk[0], Fk[1], Fk[2]],
            name: (0, AF.e)(uD)
          } : null
        }
      },
      sk = {
        setBlockHighlight(DD) {
          var JD;
          null === (JD = (0, xD.h)()) || void 0 === JD || JD.setBlockHighlight(DD)
        }
      };
    var Uk = FD(2724),
      xk = FD(44186),
      dk = FD(44028),
      uk = FD(44195),
      pk = FD(2827),
      zk = FD(892);
    const jk = {
        icon: ".EntireInventoryWrapper .InvenBodyRight .InvenItem .DrawnBlockIcon",
        fallbackRem: 3.4,
        asked: new Set
      },
      tk = {
        icon: ".EntireInventoryWrapper .LazyLoadedItemWrapper .InvenItem .DrawnBlockIcon",
        fallbackRem: .9 * jk.fallbackRem,
        asked: new Set
      },
      ek = 2e3,
      yk = 4;
    let hk = [],
      rk = !1,
      Gk = !1,
      Bk = !1;
    const Lk = new Set,
      Sk = [];
    let fk = 0,
      nk = null;

    function qk() {
      return rk && (0, xk.i)()
    }

    function Ik() {
      let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : kD.gameBridge.latest("inventory");
      if (Bk && !Gk) {
        for (const FD of DD.player) {
          var JD;
          if (null !== FD) ck(null !== (JD = FD.icon) && void 0 !== JD ? JD : FD.name, jk)
        }
        for (const DD of [...iD.O, ...hk]) ck(DD, tk);
        Zk()
      }
    }

    function ck(DD, JD) {
      JD.asked.has(DD) || Lk.has(DD) || ("model" === kD.gameBridge.lookup("itemIcon", DD).kind ? (JD.asked.add(DD), Sk.push({
        name: DD,
        slot: JD
      })) : Lk.add(DD))
    }

    function Ck(DD) {
      hk = DD, Ik()
    }

    function Zk() {
      !Bk || Gk || null !== nk || 0 === Sk.length || fk >= yk || (nk = (0, zk.d)((() => {
        nk = null;
        const DD = Sk.shift();
        void 0 !== DD && Bk && (fk++, async function(DD, JD) {
          var FD, sD;
          if (await (0, xk.m)(), !Bk) return void JD.asked.delete(DD);
          if (!(0, xk.i)()) return void(Gk = !0);
          const UD = window.devicePixelRatio,
            xD = null !== (FD = null === (sD = document.querySelector(JD.icon)) || void 0 === sD ? void 0 : sD.getBoundingClientRect().width) && void 0 !== FD ? FD : 0,
            dD = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16,
            uD = Math.round((xD > 0 ? xD : JD.fallbackRem * dD) * UD);
          try {
            await kD.gameBridge.query("blockIcon", {
              name: DD,
              size: uD,
              lineWidth: (0, pk.b)(UD)
            }) || JD.asked.delete(DD)
          } catch {
            JD.asked.delete(DD)
          }
        }(DD.name, DD.slot).finally((() => {
          fk--, Zk()
        })), Zk())
      }), {
        timeoutMs: ek
      }))
    }
    var Vk = FD(41385),
      bk = FD(44204),
      Tk = FD(44211),
      ik = FD(6027),
      mk = FD(6030);
    let Kk = null,
      Ek = null;

    function Yk(DD) {
      const JD = DD.startsWith(mk.f),
        [FD, kD = FD, sD = FD] = (JD ? DD.slice(mk.f.length) : DD).split(mk.e);
      return {
        top: FD,
        left: kD,
        right: sD,
        half: JD
      }
    }

    function Mk(DD) {
      const JD = null === Kk ? void 0 : (0, ik.e)(DD),
        FD = void 0 === JD ? 0 : Kk.codes[JD];
      return 0 === FD ? void 0 : Kk.pool[FD - 1]
    }
    var Nk = FD(6025);
    let ak = null,
      Rk = null;
    let Hk = null,
      gk = null;

    function vk(DD) {
      var JD, FD;
      return null !== (JD = null === (FD = gk) || void 0 === FD ? void 0 : FD.drawnBlockModelIconUrl(DD)) && void 0 !== JD ? JD : null
    }
    var Pk = FD(41343),
      lk = FD(41371);
    const Ok = "item:";
    let Qk = null,
      Xk = null,
      wk = null,
      Wk = null,
      Ak = !1,
      Ds = !1;

    function Fs() {
      return Ds || (Ds = !0, (Hk ??= FD.e(4).then((() => FD(66145))).then((DD => (gk = DD, !0)), (DD => (console.warn("Block model icons failed to load, so model blocks show their flat sprite", DD), !1))), Hk).then((DD => {
        DD && (0, Uk.d)()
      }))), wk ??= Promise.all([(0, Nk.d)(), (Ek ??= FD.e(1).then((() => FD(66140))).then((DD => {
        let {
          BLOCK_FACE_RUNS: JD,
          BLOCK_FACES: FD,
          MAX_FACE_ITEM_ID: kD
        } = DD;
        Kk = {
          codes: (0, mk.r)(JD, kD + 1),
          pool: FD.split(mk.l).map(Yk)
        }
      }), (DD => {
        throw Ek = null, DD
      })), Ek), (0, lk.g)(), FD.e(287).then((() => FD(38742)))]).then((DD => {
        let [, , JD, FD] = DD;
        JD.followBundledTextures(), Qk = JD, Xk = FD, (0, Uk.d)()
      }), (DD => {
        wk = null, console.warn("[bloxd-wasm-client] the item icon tables did not load, so item icons stay blank", DD)
      })), wk
    }

    function ks(DD) {
      var JD, FD;
      return null !== (JD = null === (FD = (0, Pk.k)()) || void 0 === FD ? void 0 : FD.textureUrl(DD)) && void 0 !== JD ? JD : Qk.itemSpriteUrl(DD)
    }

    function ss(DD) {
      var JD, FD;
      return null !== (JD = null === (FD = (0, Pk.k)()) || void 0 === FD ? void 0 : FD.textureUrl(DD)) && void 0 !== JD ? JD : Qk.blockTextureUrl(DD)
    }

    function Us(DD) {
      var JD;
      return null !== (JD = (0, Nk.c)(DD)) && void 0 !== JD ? JD : DD
    }

    function xs(DD) {
      const JD = (0, Pk.k)();
      return null !== JD && (null !== JD.textureUrl(Us(DD)) || function(DD) {
        var JD, FD;
        return null !== (JD = null === (FD = gk) || void 0 === FD ? void 0 : FD.blockModelIconModels(DD)) && void 0 !== JD ? JD : [DD]
      }(DD).some((DD => null !== JD.modelUrl(DD))))
    }

    function ds(DD, JD) {
      var FD, kD, sD;
      return null !== (FD = null !== (kD = null !== (sD = ss(DD)) && void 0 !== sD ? sD : null === JD || void 0 === JD ? void 0 : JD.rotated[DD]) && void 0 !== kD ? kD : null === JD || void 0 === JD ? void 0 : JD.animated[DD]) && void 0 !== FD ? FD : Qk.notFoundUrl()
    }

    function us(DD) {
      return void 0 !== (0, ik.e)(DD) ? DD : /^[1-9][0-9]*$/.test(DD) ? (0, ik.g)(Number(DD)) : void 0
    }

    function ps(DD) {
      var JD;
      if (DD.startsWith(Ok)) {
        var FD;
        const JD = (0, Nk.c)(DD.slice(5));
        return null !== (FD = void 0 === JD ? null : ks(JD)) && void 0 !== FD ? FD : Qk.notFoundUrl()
      }
      return null !== (JD = Qk.particleUrl(DD)) && void 0 !== JD ? JD : Qk.notFoundUrl()
    }

    function zs(DD, JD) {
      return "StairsBlock" === DD ? DD : JD ? "SlabBlock" : "CubeBlock"
    }
    const ts = {
        async blockIcon(DD) {
          var JD;
          let {
            name: kD,
            size: sD,
            lineWidth: UD
          } = DD;
          await Fs();
          const xD = null !== (JD = us(kD)) && void 0 !== JD ? JD : kD,
            dD = function(DD, JD, FD) {
              return null !== gk && gk.hasBlockModelIcon(DD) ? gk.getBlockModelIconUrl(DD, JD, FD) : null
            }(xD, sD, UD);
          if (null !== dD) return dD;
          const uD = Mk(xD),
            pD = (0, ik.e)(xD),
            zD = void 0 === pD || null === Xk ? void 0 : Xk.itemTypeNameOf(pD);
          if (null === Qk || void 0 === uD) return "";
          const jD = [uD.top, uD.left, uD.right].some((DD => null === ss(DD))),
            tD = jD ? await (Wk ??= FD.e(10).then((() => FD(39111))).then((DD => (Ak && (Ak = !1, (0, Uk.d)()), {
              rotated: DD.rotatedBlockTextures,
              animated: DD.animatedBlockTextures
            })), (DD => (Wk = null, Ak = !0, console.warn("[bloxd-wasm-client] the built block atlas did not load, so some block icons stay blank", DD), null))), Wk) : null;
          if (jD && null === tD) return "";
          const eD = {
              top: ds(uD.top, tD),
              left: ds(uD.left, tD),
              right: ds(uD.right, tD),
              itemType: zs(zD, uD.half)
            },
            yD = (0, Pk.g)(),
            hD = 0 === yD ? xD : `${xD}#${yD}`;
          return (await (ak ??= FD.e(2).then((() => FD(66143))).then((DD => (Rk = DD, DD)), (DD => {
            throw ak = null, DD
          })), ak)).drawBlockIconUrl(hD, sD, UD, (() => eD))
        }
      },
      es = {
        itemIcon: function(DD) {
          var JD, FD, sD, UD;
          if (null === Qk) return Fs(), kD.DEFAULT_CLIENT_PAGE_SOURCES.lookups.itemIcon(DD);
          if ((0, bk.i)(DD)) return {
            kind: "icon",
            url: null !== (FD = null !== (sD = null === (UD = (0, Pk.k)()) || void 0 === UD ? void 0 : UD.textureUrl(DD)) && void 0 !== sD ? sD : Qk.ingameIconUrl(DD)) && void 0 !== FD ? FD : Qk.notFoundUrl()
          };
          if (DD.startsWith(bk.e)) return {
            kind: "icon",
            url: ps(DD.slice(bk.e.length))
          };
          if (0 === (0, ik.j)()) return (0, Tk.e)(), kD.DEFAULT_CLIENT_PAGE_SOURCES.lookups.itemIcon(DD);
          const xD = null !== (JD = us(DD)) && void 0 !== JD ? JD : DD,
            dD = (0, ik.e)(xD),
            uD = void 0 === dD ? void 0 : Xk.itemTypeNameOf(dD);
          if (void 0 !== Mk(xD)) return {
            kind: "drawnBlock"
          };
          const pD = function(DD) {
            var JD;
            return null !== (JD = ks(Us(DD))) && void 0 !== JD ? JD : Qk.notFoundUrl()
          }(xD);
          if (function(DD) {
              return null !== gk && gk.hasBlockModelIcon(DD)
            }(xD) && !xs(xD)) return {
            kind: "model",
            url: pD,
            drawn: vk(xD)
          };
          if ("Gun" === uD) return {
            kind: "gun",
            url: pD
          };
          if (void 0 !== dD && "GrayscaleArmour" === Xk.itemTypeOf(dD) || Object.hasOwn(Vk.e, xD)) {
            var zD;
            const JD = null !== (zD = (0, Vk.h)(DD)) && void 0 !== zD ? zD : (0, Vk.h)(xD);
            if (JD) return {
              kind: "item",
              url: pD,
              tint: JD
            }
          }
          return {
            kind: "item",
            url: pD
          }
        },
        hasIcon: function(DD) {
          return void 0 !== us(DD) || (0, bk.i)(DD) || DD.startsWith(bk.e)
        },
        isItemName: function(DD) {
          return void 0 !== us(DD)
        }
      };

    function ys() {
      (0, kD.installPageSources)({
        commands: {
          ...kD.DEFAULT_CLIENT_PAGE_SOURCES.commands,
          setChunkAddDistance: dk.p,
          prewarmCreativeIcons: Ck
        },
        queries: ts,
        lookups: {
          ...kD.DEFAULT_CLIENT_PAGE_SOURCES.lookups,
          ...es,
          RL: dk.h,
          drawCallStats: uk.i,
          iconsDrawAhead: qk
        }
      }), (0, Uk.d)(), Fs(), (0, gJ.isWebKit)() || (0, xk.m)(), rk || (rk = !0, jD.h.subscribe("gameJoined", (() => {
        var DD;
        Bk = !1, null === (DD = nk) || void 0 === DD || DD(), nk = null;
        for (const {
            name: JD,
            slot: FD
          }
          of Sk.splice(0)) FD.asked.delete(JD)
      })), jD.h.subscribe("gamePlayable", (() => {
        Bk = !0, Ik()
      })), kD.gameBridge.subscribe("inventory", Ik), kD.gameBridge.subscribe("itemIconsVersion", (() => {
        Lk.clear(), Ik()
      })))
    }
    var hs = FD(715),
      rs = FD(44213);

    function Gs(DD) {
      return DD.map(Math.floor).join(" ")
    }

    function Bs(DD) {
      return null === DD.amount || 1 === DD.amount ? DD.name : `${DD.amount} ${DD.name}`
    }
    var Ls = FD(43890);

    function Ss(DD) {
      var JD, FD, kD;
      if (!DD) return Ls.f;
      const sD = DD.playerFeet();
      if (!sD) return "The player isn't in the world yet, so nothing in it can be seen.";
      const {
        slots: UD,
        heldSlot: xD
      } = DD.inventory();
      return function(DD) {
        const JD = [];
        null !== DD.game && JD.push(`Game: ${DD.game}.`);
        const FD = null === DD.health ? "" : `, health ${Math.round(DD.health)}${null===DD.maxHealth?"":` of ${Math.round(DD.maxHealth)}`}`;
        JD.push(`The player (the creator) stands at ${Gs(DD.position)}${FD}, ${DD.creative?"in":"not in"} creative mode.`);
        const kD = DD.slots[DD.heldSlot];
        JD.push(kD ? `Holding (slot ${DD.heldSlot}): ${Bs(kD)}.` : `Holding nothing (slot ${DD.heldSlot} is empty).`);
        const sD = DD.slots.flatMap(((DD, JD) => DD ? [`slot ${JD}: ${Bs(DD)}`] : []));
        JD.push(sD.length > 0 ? `Inventory: ${sD.join(", ")}.` : "Inventory: empty.");
        const UD = JD => Math.hypot(JD.position[0] - DD.position[0], JD.position[1] - DD.position[1], JD.position[2] - DD.position[2]),
          xD = [...DD.nearby].sort(((DD, JD) => UD(DD) - UD(JD)));
        if (0 === xD.length) JD.push("No other players or mobs are near enough to see.");
        else {
          JD.push("Near them, nearest first:");
          for (const DD of xD.slice(0, 20)) {
            const FD = "player" === DD.kind ? `player "${DD.name||"?"}"` : DD.name && DD.name !== DD.kind ? `${DD.kind} "${DD.name}"` : DD.kind,
              kD = Math.round(UD(DD));
            JD.push(`- ${FD} at ${Gs(DD.position)}, ${kD} block${1===kD?"":"s"} away`)
          }
          xD.length > 20 && JD.push(`- and ${xD.length-20} more further away`)
        }
        return DD.droppedItems > 0 && JD.push(`${DD.droppedItems} dropped item${1===DD.droppedItems?" is":"s are"} on the ground nearby.`), JD.join("\n")
      }({
        game: null !== (JD = (0, QJ.d)().gameNameWithVariation) && void 0 !== JD ? JD : null,
        position: sD,
        health: null !== (FD = pD.e.get("_health")) && void 0 !== FD ? FD : null,
        maxHealth: null !== (kD = pD.e.get("_totalMaxHealth")) && void 0 !== kD ? kD : null,
        creative: !0 === pD.e.get("creative"),
        heldSlot: xD,
        slots: UD,
        nearby: DD.nearby(),
        droppedItems: DD.droppedItems()
      })
    }

    function fs(DD) {
      if (null === DD || void 0 === DD || !DD.isCoreRunning) return null;
      const {
        api: JD,
        chunks: FD,
        items: kD,
        tables: sD
      } = DD;
      return {
        playerFeet() {
          const DD = JD.PB(JD.localId);
          return null !== DD && void 0 !== DD && DD.every(Number.isFinite) ? DD : null
        },
        chunkBlocks: DD => FD.isLoaded(DD[0], DD[1], DD[2]) ? (DD, JD, kD) => FD.az(DD, JD, kD) : null,
        blockName: DD => sD.nameOfId(DD),
        inventory: () => ({
          slots: kD.playerItems().map((DD => DD ? {
            name: DD.name,
            amount: DD.amount
          } : null)),
          heldSlot: kD.selectedSlot
        }),
        nearby() {
          const FD = [];
          for (let sD = 0; sD < JD.idStr.length; sD++) {
            var kD;
            const UD = JD.idStr[sD],
              xD = JD.serverIds[sD],
              dD = JD.kinds[sD];
            if (null === UD || JD.isLocal(xD) || dD >>> iD.d !== iD.u.Lifeform) continue;
            const uD = JD.PB(xD),
              pD = hs.f[dD & iD.g];
            uD && void 0 !== pD && FD.push({
              kind: "Player" === pD ? "player" : pD,
              name: null !== (kD = DD.clientApi.getEntityName(UD)) && void 0 !== kD ? kD : null,
              position: uD
            })
          }
          return FD
        },
        droppedItems() {
          let DD = 0;
          for (let FD = 0; FD < JD.idStr.length; FD++) null !== JD.idStr[FD] && JD.kinds[FD] >>> iD.d === iD.u.Item && DD++;
          return DD
        }
      }
    }
    const ns = {
        worldCodeAiChunk: DD => Promise.resolve(function(DD, JD) {
          if (!DD) return Ls.b;
          const FD = DD.playerFeet();
          if (!FD) return "The player isn't in the world yet, so no blocks can be seen.";
          const kD = TD.g.cj,
            sD = (0, rs.j)(null !== JD && void 0 !== JD ? JD : FD, kD),
            UD = DD.chunkBlocks(sD);
          return UD ? (0, rs.e)(sD, kD, ((JD, FD, kD) => {
            const sD = UD(JD, FD, kD);
            return 0 === sD ? null : DD.blockName(sD).split("|")[0]
          }), FD) : `The chunk from ${sD.join(" ")} isn't loaded: only chunks near the player are. The player's feet are at ${FD.map(Math.floor).join(" ")}.`
        }(fs((0, xD.h)()), DD)),
        worldCodeAiGameState: () => Promise.resolve(Ss(fs((0, xD.h)())))
      },
      qs = function(DD) {
        const JD = mF(),
          kD = mF(),
          sD = new Set,
          UD = new Set,
          xD = () => {
            var JD, FD;
            return null !== (JD = null === (FD = DD.runtime()) || void 0 === FD ? void 0 : FD.currentViewer) && void 0 !== JD ? JD : null
          };
        let dD = null,
          uD = null;
        const pD = (DD, JD) => ({
            current: DD,
            watch(FD) {
              let kD = DD();
              return JD.add((() => {
                const JD = DD();
                JD !== kD && (kD = JD, FD(JD))
              }))
            }
          }),
          zD = DD => ({
            watch: JD => (DD.add(JD), () => {
              DD.delete(JD)
            })
          }),
          eD = DD => {
            const JD = xD(),
              FD = null === JD || void 0 === JD ? void 0 : JD.view;
            JD && FD && JD.seek(Math.max(0, Math.min(FD.totalTicks - 1, FD.Yj + DD * nD.wd)))
          },
          yD = {
            replay: pD((() => {
              var DD;
              const JD = xD(),
                FD = null !== (DD = null === JD || void 0 === JD ? void 0 : JD.view) && void 0 !== DD ? DD : null;
              return null === JD || null === FD || FD.state === nD.md.None ? (dD = null, null) : (dD = (0, tD.p)(dD, {
                id: JD.id,
                Yj: FD.Yj,
                totalTicks: FD.totalTicks,
                tt: nD.wd,
                playing: FD.state === nD.md.Playing,
                speed: FD.speed,
                cameraMode: FD.cameraMode,
                freecam: "freecam" === FD.cameraMode
              }), dD)
            }), JD),
            replayEdits: pD((() => {
              var DD;
              const JD = xD(),
                FD = null !== (DD = null === JD || void 0 === JD ? void 0 : JD.view) && void 0 !== DD ? DD : null;
              return null === JD || null === FD || FD.state === nD.md.None ? (uD = null, null) : (uD = (0, tD.p)(uD, {
                cameraKeyframes: [...JD.keyframes],
                playbackMark: FD.mark,
                fileName: JD.fileName,
                unsavedChanges: JD.unsavedChanges,
                suggestSaveAs: JD.suggestSaveAs
              }), uD)
            }), JD),
            replayRecorder: pD((() => {
              var JD, FD;
              return null !== (JD = null === (FD = DD.runtime()) || void 0 === FD ? void 0 : FD.recorder.current) && void 0 !== JD ? JD : bF.e.states.replayRecorder.current()
            }), kD),
            replayVideoExporting: {
              current: ZF.d,
              watch: DD => (0, jD.j)("replayViewer|videoExportChanged", (() => {
                DD((0, ZF.d)())
              }))
            }
          },
          hD = {
            replayUiActionRequested: zD(UD),
            replayViewerRequested: zD(sD)
          },
          rD = DD => {
            for (const JD of sD) JD(DD)
          },
          GD = () => {
            var kD;
            !0 === (null === (kD = xD()) || void 0 === kD ? void 0 : kD.isOpen) && Promise.all([FD.e(134), FD.e(94)]).then((() => FD(66129))).then((FD => {
              let {
                startWasmReplayVideoExport: kD
              } = FD;
              return kD({
                viewer: xD,
                canvas: () => {
                  var JD, FD;
                  return null !== (JD = null === (FD = DD.canvas) || void 0 === FD ? void 0 : FD.call(DD)) && void 0 !== JD ? JD : null
                },
                watchViewer: JD.add,
                requestViewer: rD
              })
            }), (DD => {
              console.error("Couldn't load the video export", DD), yF.NotificationProvider.showAlertPopup({
                title: "Video export failed",
                subtitle: "Check your connection, then try again."
              })
            })).catch((DD => {
              console.error("The video export failed", DD)
            }))
          },
          BD = {
            replayAction(DD) {
              if ((0, ZF.d)()) return;
              const JD = xD();
              switch (DD) {
                case "replaySkipBack":
                  eD(-1);
                  break;
                case "replaySkipForward":
                  eD(1);
                  break;
                case "replaySpeedUp":
                case "replaySpeedDown":
                  null !== JD && void 0 !== JD && JD.view && JD.setSpeed((0, CF.h)(JD.view.speed, "replaySpeedUp" === DD ? "up" : "down"));
                  break;
                case "replayRecordKeyframe":
                  null === JD || void 0 === JD || JD.addKeyframe()
              }
            },
            setReplayPlaying(DD) {
              var JD, FD;
              (0, ZF.d)() || (DD ? null === (JD = xD()) || void 0 === JD || JD.play() : null === (FD = xD()) || void 0 === FD || FD.pause())
            },
            seekReplay(DD) {
              var JD;
              let {
                Yj: FD,
                ignorePlaybackMark: kD
              } = DD;
              null === (JD = xD()) || void 0 === JD || JD.seek(FD, null !== kD && void 0 !== kD && kD)
            },
            setReplayCameraMode(DD) {
              var JD;
              null === (JD = xD()) || void 0 === JD || JD.setCameraMode(DD)
            },
            syncReplayCameraMode() {},
            setReplayCameraKeyframe(DD) {
              var JD;
              null === (JD = xD()) || void 0 === JD || JD.setKeyframe(DD)
            },
            moveReplayCameraKeyframe(DD) {
              var JD;
              let {
                from: FD,
                to: kD
              } = DD;
              null === (JD = xD()) || void 0 === JD || JD.moveKeyframe(FD, kD)
            },
            deleteReplayCameraKeyframes(DD) {
              var JD;
              let {
                start: FD,
                end: kD
              } = DD;
              null === (JD = xD()) || void 0 === JD || JD.deleteKeyframes(FD, kD)
            },
            setReplayPlaybackMark(DD) {
              var JD;
              null === (JD = xD()) || void 0 === JD || JD.setMark(DD)
            },
            cropReplay(DD) {
              var JD, FD;
              let {
                start: kD,
                end: sD
              } = DD;
              return !(0, ZF.d)() && (null !== (JD = null === (FD = xD()) || void 0 === FD ? void 0 : FD.crop(kD, sD)) && void 0 !== JD && JD)
            },
            holdReplayForShaderPackFailure(DD) {
              const JD = xD();
              JD && (JD.holdForShaderPackFailure(), function(DD) {
                Promise.resolve().then((() => FD(5551))).then((JD => {
                  let {
                    shaderPackPage: FD
                  } = JD;
                  FD.block(DD)
                })).catch((DD => {
                  console.warn("[bloxd-wasm-client] the shader pack could not be blocked", DD)
                }))
              }(DD))
            },
            exportReplayVideo() {
              GD()
            },
            toggleRecording() {
              var JD;
              null === (JD = DD.runtime()) || void 0 === JD || JD.recorder.toggleRecording()
            },
            saveClip() {
              var JD;
              null === (JD = DD.runtime()) || void 0 === JD || JD.recorder.saveClip()
            },
            setRecorderPrefs(JD) {
              var FD;
              let {
                clipping: kD,
                clipSeconds: sD
              } = JD;
              null === (FD = DD.runtime()) || void 0 === FD || FD.recorder.setPrefs(kD, sD)
            },
            setReplayViewerOpen(JD) {
              var FD;
              (0, ZJ.e)(JD) && (null === (FD = DD.runtime()) || void 0 === FD || FD.recorder.viewerShown(JD))
            },
            recordFlyingMiddleText(JD) {
              var FD;
              let {
                content: kD,
                lk: sD,
                angle: UD,
                Ok: xD
              } = JD;
              null === (FD = DD.runtime()) || void 0 === FD || FD.recorder.recordFlyingText(JSON.stringify(kD), sD, UD, xD)
            },
            dragReplayCamera(JD) {
              var FD;
              let {
                dx: kD,
                dy: sD
              } = JD;
              null === (FD = DD.freecam()) || void 0 === FD || FD.drag(kD, sD)
            },
            moveReplayFreecam(JD) {
              var FD;
              null === (FD = DD.freecam()) || void 0 === FD || FD.move(JD)
            },
            holdReplayFreecamVertical(JD) {
              var FD;
              let {
                action: kD,
                held: sD
              } = JD;
              null === (FD = DD.freecam()) || void 0 === FD || FD.holdVertical(kD, sD)
            }
          },
          LD = DD => {
            var JD;
            const FD = xD(),
              kD = null !== (JD = null === FD || void 0 === FD ? void 0 : FD.view) && void 0 !== JD ? JD : null;
            TF.has(DD) ? (DD => {
              for (const JD of UD) JD(DD)
            })(DD) : iF.has(DD) ? BD.replayAction(DD) : "replayPlayPause" === DD ? FD && kD && kD.state !== nD.md.None && BD.setReplayPlaying(kD.state !== nD.md.Playing) : "replayChangeCameraMode" === DD ? null === FD || void 0 === FD || FD.cycleCameraMode() : "replayExit" === DD ? !0 === (null === FD || void 0 === FD ? void 0 : FD.inPlayback) && (0, QJ.n)((0, VF.e)()) : "replayExportVideo" === DD && GD()
          };
        let SD = !1;
        return {
          states: yD,
          events: hD,
          commands: BD,
          lookups: {
            replayCamera() {
              var JD, FD, kD;
              return !0 !== (null === (JD = xD()) || void 0 === JD ? void 0 : JD.isOpen) ? null : null !== (FD = null === (kD = DD.cameraView) || void 0 === kD ? void 0 : kD.call(DD)) && void 0 !== FD ? FD : null
            },
            leaveGameReloadsPage() {
              var DD;
              return !0 === (null === (DD = xD()) || void 0 === DD ? void 0 : DD.inPlayback)
            }
          },
          feed: {
            viewerChanged: () => {
              var DD;
              const FD = !0 === (null === (DD = xD()) || void 0 === DD ? void 0 : DD.inPlayback);
              FD !== SD && (SD = FD, jD.h.zj("connectedGameChanged")), JD.fire()
            },
            recorderChanged: kD.fire,
            keyDown: DD => {
              var JD;
              switch (DD) {
                case "recordGame":
                  return void BD.toggleRecording();
                case "recordClip":
                  return void((0, ZJ.b)() || BD.saveClip())
              }(0, ZF.d)() || ("replayViewerOpen" !== DD ? DD.startsWith("replay") && ((0, ZJ.b)() || !0 === (null === (JD = xD()) || void 0 === JD ? void 0 : JD.inPlayback)) && LD(DD) : rD("toggle"))
            }
          }
        }
      }({
        runtime: sD.k,
        cameraView: () => {
          var DD;
          const JD = null === (DD = (0, xD.h)()) || void 0 === DD ? void 0 : DD.renderFrame;
          if (!JD) return null;
          const [FD, kD, sD] = JD.cameraPosition, [UD, dD, uD] = JD.cameraDirection;
          return {
            position: [FD, kD, sD],
            direction: [UD, dD, uD]
          }
        },
        canvas: () => {
          var DD, JD, FD;
          return null !== (DD = null === (JD = (FD = (0, UD.I)()).canvas) || void 0 === JD ? void 0 : JD.call(FD)) && void 0 !== DD ? DD : null
        },
        freecam: sD.h
      }),
      Is = {
        states: {
          ...LJ,
          ...IJ.m,
          ...qs.states,
          ...YF,
          ...AD
        },
        events: {
          ...SJ,
          ...ZD,
          ...IJ.g,
          ...ND.b,
          ...WF.h,
          ...qs.events,
          ...MF,
          ...MD.f
        },
        commands: {
          ...YD,
          ...nJ,
          ...bD,
          ...IJ.c,
          ...BF,
          ...wF,
          ...MD.e,
          ...WJ,
          ...qs.commands,
          ...PF,
          ...DJ,
          ...sk,
          ...cJ
        },
        queries: {
          ...IJ.k,
          ...ns
        },
        lookups: {
          ...qJ,
          ...lD,
          ...WF.i,
          ...qs.lookups,
          ...ED,
          ...cF,
          ...kk,
          ...JJ
        }
      };

    function cs() {
      (0, dD.h)(CD.p), (0, sD.o)(qs.feed), (0, ND.f)(), SF(), lF || (lF = !0, (0, CD.l)(oD.p, (DD => {
        const JD = (0, vD.d)(oD.p, DD);
        (0, vD.b)(JD) && jD.h.zj("showShopFromServer", {
          toggle: JD.pF,
          zF: JD.zF
        }, !0)
      })), (0, CD.l)(fD.tc.OverShopInfo, (DD => {
        const JD = (0, vD.e)(DD);
        (0, vD.b)(JD) && jD.h.zj("overShopInfo", JD.info, !0)
      })), (0, CD.l)(fD.tc.ShowShopTutorial, (() => {
        jD.h.zj("showShopTutorial", null, !0)
      }))), oF || (oF = !0, (0, CD.f)((() => {
        var DD;
        (0, NF.resetLeaveEvents)(), null === (DD = gF) || void 0 === DD || DD(), gF = (0, CD.c)() ? (0, RF.onVisitSessionGameServerConnected)(CD.c) : null, (0, CD.c)() || jD.h.iG()
      })), (0, CD.l)(fD.tc.SetCookie, (DD => {
        const JD = (0, vD.e)(DD),
          FD = (0, QJ.d)().gameNameWithVariation;
        (0, vD.b)(JD) && "string" === typeof JD.key && null !== FD && (0, aF.setCookie)(FD, JD.key, JD.value)
      })), (0, CD.l)(fD.tc.LeaveValues, (DD => {
        const JD = (0, vD.e)(DD);
        if ((0, vD.b)(JD) && "string" === typeof JD.leaveEventType) {
          const {
            leaveEventType: DD,
            category: FD,
            subCategory: kD,
            value: sD
          } = JD;
          (0, NF.updateLeaveValue)({
            leaveEventType: DD,
            category: FD,
            subCategory: kD,
            value: sD
          })
        }
      })), (0, CD.l)(fD.tc.CustomAnalyticsEvent, (DD => {
        const JD = (0, vD.e)(DD);
        if ((0, vD.b)(JD) && "string" === typeof JD.cat1) {
          const {
            cat1: DD,
            cat2: FD,
            cat3: kD,
            value: sD
          } = JD;
          (0, NF.logCustomAnalyticsEvent)({
            cat1: DD,
            cat2: FD,
            cat3: kD,
            value: sD
          })
        }
      })), (0, CD.l)(fD.tc.ProgressionEvent, (DD => {
        const JD = (0, vD.e)(DD);
        if ((0, vD.b)(JD)) {
          const {
            type: DD,
            location1: FD,
            location2: kD,
            location3: sD,
            score: UD
          } = JD;
          (0, NF.logProgressionEvent)({
            type: DD,
            location1: FD,
            location2: kD,
            location3: sD,
            score: UD
          })
        }
      })), (0, CD.l)(fD.tc.ResourceEvent, (DD => {
        const JD = (0, vD.e)(DD);
        if ((0, vD.b)(JD)) {
          const {
            type: DD,
            resourceType: FD,
            amount: kD,
            category: sD,
            itemName: UD
          } = JD;
          (0, NF.logResourceEvent)({
            type: DD,
            resourceType: FD,
            amount: kD,
            category: sD,
            itemName: UD
          })
        }
      })), (0, CD.l)(fD.tc.LeaderboardResponse, (DD => {
        const JD = (0, vD.e)(DD);
        if ((0, vD.b)(JD)) {
          const {
            category: DD,
            timeframe: FD,
            seeTop: kD,
            data: sD
          } = JD;
          jD.h.zj("leaderboardResponse", {
            category: DD,
            timeframe: FD,
            seeTop: kD,
            data: sD
          })
        }
      })), (0, CD.l)(oD.z, (DD => {
        const JD = (0, vD.d)(oD.z, DD);
        "string" === typeof JD && (0, HF.e)(DD.conn, JD)
      })), (0, CD.l)(oD.D, (DD => {
        const JD = (0, vD.d)(oD.D, DD);
        "string" === typeof JD && console.error(`[logErrorToConsole]: ${JD}`)
      }))), QD(), (0, WF.b)(), wJ || (wJ = !0, (0, CD.l)(oD.h, (DD => {
        const JD = (0, vD.d)(oD.h, DD);
        void 0 !== JD && (0, XJ.o)(JD)
      }))), dF(), RJ(), sJ || (sJ = !0, (0, UD.t)(UJ)), kD.gameBridge.attach(Is), ys()
    }
  },
  41371: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => xD,
      g: () => dD
    });
    var kD = FD(41378);
    let sD = null,
      UD = null;

    function xD() {
      return sD ??= FD.e(87).then((() => FD(45808))).catch((DD => {
        throw sD = null, DD
      })), sD
    }

    function dD() {
      return UD ??= Promise.all([xD(), (0, kD.f)()]).then((DD => {
        let [JD] = DD;
        return JD
      }), (DD => {
        throw UD = null, DD
      })), UD
    }
  },
  41221: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => sD
    });
    const kD = {
      wait: function(DD) {
        return new Promise((JD => {
          setTimeout(JD, DD)
        }))
      },
      stallMs: 2e4
    };
    class sD {
      constructor(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : kD;
        this.url = DD, this.options = JD, this.timing = FD, this.fetched = null, this.fetchAbort = null, this.scriptUrl = void 0, this.scriptUrl = DD
      }
      ready() {
        if (null === this.fetched) {
          const DD = new AbortController;
          this.fetchAbort = DD, this.fetched = this.fetchWithRetries(DD.signal).then((JD => (this.fetchAbort === DD && (this.fetchAbort = null), JD)))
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
      async fetchWithRetries(DD) {
        for (let JD = 0;; JD++) {
          const FD = new URL(this.url);
          if (JD > 0 && FD.searchParams.set("cache-bust", `${Date.now()}-${JD}`), await this.fetchWhole(FD, DD)) return this.scriptUrl = FD, !0;
          if (JD >= 3 || DD.aborted) return !1;
          if (await this.timing.wait(500 * 2 ** JD), DD.aborted) return !1
        }
      }
      async fetchWhole(DD, JD) {
        const FD = new AbortController;
        let kD;
        const sD = () => {
            clearTimeout(kD), kD = setTimeout((() => {
              FD.abort()
            }), this.timing.stallMs)
          },
          UD = () => {
            FD.abort()
          };
        JD.addEventListener("abort", UD, {
          once: !0
        }), sD();
        try {
          var xD;
          const JD = await fetch(DD, {
            signal: FD.signal
          });
          if (!JD.ok) return !1;
          const kD = null === (xD = JD.body) || void 0 === xD ? void 0 : xD.getReader();
          if (!kD) return !1;
          for (;;) {
            const {
              done: DD
            } = await kD.read();
            if (DD) return !0;
            sD()
          }
        } catch {
          return !1
        } finally {
          clearTimeout(kD), JD.removeEventListener("abort", UD)
        }
      }
    }
  },
  41385: (DD, JD, FD) => {
    function kD(DD) {
      let JD = UD[DD];
      const FD = DD.split(" ");
      if (FD.splice(FD.length - 2, 2), FD.length > 0) {
        const DD = FD.join(" "),
          kD = sD[DD];
        kD && (JD = kD)
      }
      return JD
    }
    FD.d(JD, {
      e: () => UD,
      h: () => kD
    });
    const sD = {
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
      UD = {
        "Wood Helmet": [163, 120, 69],
        "Wood Chestplate": [163, 120, 69],
        "Wood Leggings": [163, 120, 69],
        "Wood Boots": [163, 120, 69],
        "Wood Gauntlets": [163, 120, 69]
      }
  },
  42765: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => kD
    });
    const kD = {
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
  38759: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => kD,
      g: () => sD
    });
    const kD = "bedwarsQuickBuy",
      sD = ["damage", "protection", "generator"]
  },
  7582: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => kD
    });
    const kD = ["Damage", "Damage Reduction", "Speed", "VoidJump", "Fist", "Frozen", "Hydrated", "Invisible", "Jump Boost", "Poisoned", "Slowness", "Weakness", "Health Regen", "Healing Pulse", "Haste", "Double Jump", "Heat Resistance", "Gliding", "Boating", "Obsidian Boating", "Riding", "Bunny Hop", "FallDamage", "Feather Falling", "Thief", "X-Ray Vision", "Mining Yield", "Brain Rot", "Rested Damage", "Rested Haste", "Rested Speed", "Rested Farming Yield", "Rested Aura", "Blindness", "Pickpocketer", "Lifesteal", "Bounciness", "Air Walk", "Wall Climbing", "Thorns", "Poopy", "Glowing", "Night Vision", "Irradiated", "Draugr Knight Head", "Draugr Warper Head", "Magma Golem Head", "Mystery Fish", "Damage Enchantment", "Critical Damage Enchantment", "Attack Speed Enchantment", "Protection Enchantment", "Health Enchantment", "Health Regen Enchantment", "Stomp Damage Enchantment", "Knockback Resist Enchantment", "Arrow Speed Enchantment", "Arrow Damage Enchantment", "Quick Charge Enchantment", "Break Speed Enchantment", "Momentum Enchantment", "Mining Yield Enchantment", "Farming Yield Enchantment", "Mining Aura Enchantment", "Digging Aura Enchantment", "Lumber Aura Enchantment", "Farming Aura Enchantment", "Vertical Knockback Enchantment", "Horizontal Knockback Enchantment", "Firecracker Cooldown Enchantment", "Firecracker Boost Enchantment", "Gliding Speed Enchantment", "Self Yield", "Friends", "Riding Speed", "Feed Aura", "Double Poop", "Mob Slayer", "Rainbow Wool", "Pack Leader", "Max Health", "Poison Claws", "Mob Yield", "Antlers Bonus", "Health", "HealthShield", "Cross", "Friendship", "Dotted Friendship", "Hunger", "Empty Hunger", "Pixelated Heart", "Question Mark", "Trader Black", "Trader Blue", "Trader Piggy"]
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);