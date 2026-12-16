export const id = 66;
export const ids = [66];
export const modules = {
  44588: (II, JI, iI) => {
    iI.d(JI, {
      d: () => wI,
      f: () => mI,
      h: () => rI
    });
    const pI = 6e3;

    function rI(II, JI) {
      return [Math.floor(II[0] / JI) * JI, Math.floor(II[1] / JI) * JI, Math.floor(II[2] / JI) * JI]
    }

    function mI(II) {
      const JI = (null !== II && void 0 !== II ? II : "").match(/-?\d+(?:\.\d+)?/g);
      return JI && JI.length >= 3 ? [Number(JI[0]), Number(JI[1]), Number(JI[2])] : null
    }

    function EI(II, JI) {
      return II === JI ? String(II) : `${II}-${JI}`
    }

    function gI(II, JI, iI, pI) {
      const rI = [];
      let mI = new Map;
      for (let EI = II[2]; EI < II[2] + JI; EI++) {
        const gI = new Map;
        let wI = II[0];
        for (; wI < II[0] + JI;) {
          const rI = pI(wI, iI, EI);
          let MI = wI;
          for (; MI + 1 < II[0] + JI && pI(MI + 1, iI, EI) === rI;) MI++;
          if (null !== rI) {
            const II = `${wI} ${MI} ${rI}`,
              JI = mI.get(II);
            JI ? (JI.z1 = EI, mI.delete(II), gI.set(II, JI)) : gI.set(II, {
              x0: wI,
              x1: MI,
              z0: EI,
              z1: EI,
              name: rI
            })
          }
          wI = MI + 1
        }
        rI.push(...mI.values()), mI = gI
      }
      return rI.push(...mI.values()), rI.sort(((II, JI) => II.z0 - JI.z0 || II.x0 - JI.x0)).map((II => `x${EI(II.x0,II.x1)} z${EI(II.z0,II.z1)} ${II.name}`))
    }

    function wI(II, JI, iI, rI) {
      let mI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : pI;
      const wI = [II[0] + JI - 1, II[1] + JI - 1, II[2] + JI - 1],
        MI = null !== rI && rI.every(((JI, iI) => Math.floor(JI) >= II[iI] && Math.floor(JI) <= wI[iI])),
        uI = [`The chunk from ${II.join(" ")} to ${wI.join(" ")}. Each line is one layer (y), with boxes of one block: x from-to, z from-to, then the block. Air is left out.`];
      null !== rI && uI.push(`The player's feet are at ${rI.map(Math.floor).join(" ")}, ${MI?"in this chunk":"outside this chunk"}.`);
      const xI = [];
      for (let pI = II[1]; pI <= wI[1]; pI++) {
        const rI = gI(II, JI, pI, iI).join("; "),
          mI = xI[xI.length - 1];
        (null === mI || void 0 === mI ? void 0 : mI.boxes) === rI ? mI.to = pI : xI.push({
          from: pI,
          to: pI,
          boxes: rI
        })
      }
      const kI = xI.filter((II => "" !== II.boxes));
      0 === kI.length && uI.push("It is all air.");
      let eI = uI.join("\n").length;
      for (const pI of kI) {
        const II = `y${EI(pI.from,pI.to)}: ${pI.boxes}`;
        if (eI += II.length + 1, eI > mI) {
          uI.push(`Cut short: the layers from y${pI.from} up aren't shown, as there are too many blocks.`);
          break
        }
        uI.push(II)
      }
      return uI.join("\n")
    }
  },
  12250: (II, JI, iI) => {
    function pI(II) {
      return !(!II.lobbyLeaderboardInfo && !II.lobbyManage)
    }
    iI.d(JI, {
      b: () => pI
    })
  },
  12370: (II, JI, iI) => {
    iI.d(JI, {
      b: () => rI
    });
    var pI = iI(12);

    function rI() {
      return !pI.d.get("isTouchScreen") && null !== document.pointerLockElement
    }
  },
  44577: (II, JI, iI) => {
    iI.d(JI, {
      e: () => rI,
      i: () => EI
    });
    var pI = iI(7895);
    const rI = "particle-",
      mI = new Set(pI.e);

    function EI(II) {
      return mI.has(II)
    }
  },
  42760: (II, JI, iI) => {
    iI.d(JI, {
      c: () => EI,
      g: () => mI,
      k: () => rI
    });
    const pI = [.25, .5, 1, 2, 4, 8, 16];

    function rI(II, JI) {
      const iI = pI;
      let rI = iI.indexOf(II);
      return -1 === rI && (rI = iI.findIndex((JI => JI >= II)), -1 === rI && (rI = iI.length - 1)), "up" === JI ? iI[Math.min(rI + 1, iI.length - 1)] : iI[Math.max(rI - 1, 0)]
    }

    function mI(II) {
      return II <= pI[0]
    }

    function EI(II) {
      return II >= pI[pI.length - 1]
    }
  },
  12286: (II, JI, iI) => {
    iI.d(JI, {
      d: () => gI,
      f: () => mI,
      j: () => EI,
      k: () => wI
    });
    var pI = iI(2706);

    function rI() {
      var II, JI;
      return null !== (II = null === (JI = pI.d.get("_spectatorHud")) || void 0 === JI ? void 0 : JI.watchingId) && void 0 !== II ? II : null
    }

    function mI() {
      return null !== rI()
    }

    function EI(II) {
      return function() {
        mI() || II(...arguments)
      }
    }

    function gI(II, JI) {
      if (null === II || void 0 === II) return !1;
      const iI = rI();
      return null === iI ? JI(II) : `${II}` === `${iI}`
    }

    function wI(II) {
      let JI = rI();
      return pI.d.subscribe("_spectatorHud", (() => {
        const iI = rI();
        iI !== JI && (JI = iI, II(iI))
      }))
    }
  },
  41769: (II, JI, iI) => {
    iI.d(JI, {
      e: () => gI,
      i: () => EI
    });
    var pI = iI(6337);
    let rI = null,
      mI = null;

    function EI() {
      return mI ??= iI.e(311).then((() => iI(41596))).then((II => {
        let {
          ITEM_SPRITES: JI,
          ITEM_SPRITES_WITHOUT_FILE: iI,
          ITEM_FILES_WITHOUT_SPRITE: mI
        } = II;
        rI = function(II, JI, iI) {
          const rI = new Set,
            mI = (0, pI.u)(JI);
          let EI = 0;
          for (const [pI, gI] of II.entries()) pI === mI[EI] ? EI++ : rI.add(gI);
          if ("" !== iI)
            for (const gI of iI.split(pI.r)) rI.add(gI);
          return rI
        }(JI.split(pI.r), iI, mI)
      }), (II => {
        throw mI = null, II
      })), mI
    }

    function gI(II) {
      var JI, iI;
      return null !== (JI = null === (iI = rI) || void 0 === iI ? void 0 : iI.has(II)) && void 0 !== JI && JI
    }
  },
  7835: (II, JI, iI) => {
    iI.d(JI, {
      d: () => hI,
      h: () => XI
    });
    var pI = iI(1813),
      rI = iI(19);
    var mI = iI(468);
    var EI = iI(784);
    var gI = iI(4343),
      wI = iI(7844),
      MI = iI(7869),
      uI = iI(7724);
    class xI {
      constructor(II, JI, iI, pI, rI, mI) {
        this.id = II, this.type = JI, this.parameters = iI, this.tearDownNotification = pI, this.onDonePromise = rI, this.resolveRequest = mI
      }
    }
    const kI = new Set(["primary-fire", "alt-fire", "TouchDig", "TouchInteract", "TouchBoost"]);
    class eI {
      constructor(II, JI, iI, pI, rI, mI) {
        this.id = II, this.type = JI, this.parameters = iI, this.resolveRequest = pI, this.onDonePromise = rI, this.tearDownNotification = mI, this.mouseSub = null, this.stopInputActions = null, this.stopShellTicks = null, this.tickSub = null, this.implementation = void 0, this.isCompleted = !1;
        const EI = XI[JI];
        if (!EI) throw console.error(`No QTE implementation registered for type: ${JI}`), new Error(`No QTE implementation registered for type: ${JI}`);
        this.implementation = new EI(iI, (II => {
          this.isCompleted = !0, this.resolveRequest(II)
        }), this.tearDownNotification), this.setupInputHandlers()
      }
      setupInputHandlers() {
        this.mouseSub = rI.p.subscribe("QTEMouseState", (II => {
          let {
            isDown: JI
          } = II;
          this.isCompleted || this.implementation.handleMouseInput(JI)
        })), this.stopInputActions = (0, MI.f)((II => {
          this.isCompleted || !kI.has(II.action) && !(0, MI.e)(II) || this.implementation.handleMouseInput(II.down)
        })), this.tickSub = rI.p.subscribe("noaTick", (II => {
          if (this.isCompleted) return;
          const JI = II / 1e3;
          this.implementation.handleTick(JI)
        })), this.stopShellTicks = (0, wI.x)((() => {
          this.isCompleted || this.implementation.handleTick(gI.n / 1e3)
        }))
      }
      cleanup() {
        var II, JI;
        this.mouseSub && (rI.p.unsubscribe(this.mouseSub), this.mouseSub = null), null === (II = this.stopInputActions) || void 0 === II || II.call(this), this.stopInputActions = null, null === (JI = this.stopShellTicks) || void 0 === JI || JI.call(this), this.stopShellTicks = null, this.tickSub && (rI.p.unsubscribe(this.tickSub), this.tickSub = null)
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
    const PI = new pI.e,
      DI = new Map;
    let LI = null;
    const XI = {
      progressBar: class {
        constructor(II, JI, iI) {
          var pI, rI, mI, EI;
          this.resolveRequest = JI, this.tearDownNotification = iI, this.progress = 0, this.Ui = void 0, this.li = void 0, this.zi = void 0, this.isCompleted = !1, this.clickCount = 0, this.parameters = void 0, this.type = "progressBar";
          const gI = II;
          this.Ui = null !== (pI = gI.Ui) && void 0 !== pI ? pI : .075, this.li = null !== (rI = gI.li) && void 0 !== rI ? rI : 1, this.progress = null !== (mI = gI.Qi) && void 0 !== mI ? mI : 30, this.zi = null !== (EI = gI.zi) && void 0 !== EI && EI, this.parameters = gI
        }
        handleMouseInput(II) {
          II && !this.isCompleted && (this.clickCount++, this.progress += this.li, this.progress >= 100 && this.complete(!0))
        }
        handleTick() {
          if (!this.isCompleted)
            if (this.progress -= this.Ui, this.zi && this.progress <= 0) this.complete(!1);
            else if (this.progress <= 0) this.progress = 0;
          else if (this.progress >= 100) return void this.complete(!0)
        }
        complete(II) {
          this.isCompleted = !0, this.resolveRequest(II)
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
        constructor(II, JI, iI) {
          var pI;
          this.resolveRequest = JI, this.tearDownNotification = iI, this.startTime = void 0, this.timeWindowMs = void 0, this.isCompleted = !1, this.parameters = void 0, this.type = "timedClick", this.parameters = II, this.timeWindowMs = null !== (pI = this.parameters.Jp) && void 0 !== pI ? pI : 3e3, this.startTime = Date.now()
        }
        handleMouseInput(II) {
          if (!II || this.isCompleted) return;
          Date.now() - this.startTime <= this.timeWindowMs && this.complete(!0)
        }
        handleTick() {
          if (this.isCompleted) return;
          Date.now() - this.startTime > this.timeWindowMs && this.complete(!1)
        }
        complete(II) {
          this.isCompleted = !0, this.resolveRequest(II)
        }
        getState() {
          const II = Date.now() - this.startTime,
            JI = Math.max(0, this.timeWindowMs - II);
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              timeRemaining: JI,
              Jp: this.timeWindowMs
            },
            isActive: !0
          }
        }
        tearDown() {
          this.tearDownNotification()
        }
      },
      gravityBar: class {
        constructor(II, JI, iI) {
          var pI;
          this.resolveRequest = JI, this.tearDownNotification = iI, this.parameters = void 0, this.type = "gravityBar", this.catchZonePosition = .5, this.catchZoneVelocity = 0, this.isMouseDown = !1, this.moverPosition = .5, this.moverTarget = Math.random(), this.ticksUntilDirectionChange = void 0, this.progress = void 0, this.isCompleted = !1;
          const rI = II;
          this.parameters = {
            ...rI,
            Ep: mI.d.clamp(rI.Ep, .05, 1)
          }, this.progress = null !== (pI = rI.Qi) && void 0 !== pI ? pI : 30, this.ticksUntilDirectionChange = this.randomNumTicksUntilDirectionChange()
        }
        handleMouseInput(II) {
          this.isMouseDown = II
        }
        handleTick(II) {
          this.isCompleted || (this.updateMover(), this.updateCatchZone(), this.updateProgress(II))
        }
        updateMover() {
          this.ticksUntilDirectionChange--, (this.ticksUntilDirectionChange <= 0 || Math.abs(this.moverPosition - this.moverTarget) < .02) && this.pickNewMoverTarget();
          const II = Math.sign(this.moverTarget - this.moverPosition);
          this.moverPosition += II * this.parameters.gp * .004, this.moverPosition = Math.max(0, Math.min(1, this.moverPosition))
        }
        pickNewMoverTarget() {
          this.moverTarget = Math.random(), this.ticksUntilDirectionChange = this.randomNumTicksUntilDirectionChange()
        }
        randomNumTicksUntilDirectionChange() {
          const II = mI.d.clamp(1 - .7 * this.parameters.wp, 0, 1.4);
          return Math.floor(60 * II + 40 * Math.random())
        }
        updateCatchZone() {
          this.isMouseDown ? this.catchZoneVelocity += .001 * this.parameters.Mp : this.catchZoneVelocity -= .001 * this.parameters.gravity, this.catchZoneVelocity *= .92, this.catchZoneVelocity = mI.d.clampAbs(this.catchZoneVelocity, .03), this.catchZonePosition += this.catchZoneVelocity;
          const II = this.parameters.Ep / 2,
            JI = II,
            iI = 1 - II;
          this.catchZonePosition <= JI ? (this.catchZonePosition = JI, this.catchZoneVelocity = 0) : this.catchZonePosition >= iI && (this.catchZonePosition = iI, this.catchZoneVelocity = 0)
        }
        isMoverInCatchZone() {
          const II = this.parameters.Ep / 2;
          return this.moverPosition >= this.catchZonePosition - II && this.moverPosition <= this.catchZonePosition + II
        }
        updateProgress(II) {
          this.isMoverInCatchZone() ? this.progress += this.parameters.xp * II : this.progress -= this.parameters.kp * II, this.progress >= 100 ? (this.progress = 100, this.complete(!0)) : this.parameters.zi && this.progress <= 0 ? (this.progress = 0, this.complete(!1)) : this.progress < 0 && (this.progress = 0)
        }
        complete(II) {
          this.isCompleted = !0, this.resolveRequest(II)
        }
        getState() {
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              catchZonePosition: this.catchZonePosition,
              Ep: this.parameters.Ep,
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
        constructor(II, JI, iI) {
          var pI, rI, EI, gI, wI;
          this.resolveRequest = JI, this.tearDownNotification = iI, this.startTime = void 0, this.speed = void 0, this.Pp = void 0, this.isCompleted = !1, this.markerPosition = 0, this.parameters = void 0, this.type = "precisionBar";
          const MI = II;
          this.parameters = {
            ...MI,
            speed: null !== (pI = MI.speed) && void 0 !== pI ? pI : .5,
            Pp: mI.d.clamp(MI.Pp, .05, 1),
            label: null !== (rI = MI.label) && void 0 !== rI ? rI : [{
              str: "Click when the marker is within the green zone."
            }],
            icon: null !== (EI = MI.icon) && void 0 !== EI ? EI : null,
            scale: null !== (gI = MI.scale) && void 0 !== gI ? gI : 1,
            rotation: null !== (wI = MI.rotation) && void 0 !== wI ? wI : 0
          }, this.speed = this.parameters.speed, this.Pp = this.parameters.Pp, this.startTime = Date.now()
        }
        handleMouseInput(II) {
          if (II) {
            this.updateMarkerPosition();
            const II = Math.abs(this.markerPosition - .5) <= this.Pp / 2;
            this.complete(II)
          }
        }
        handleTick() {
          this.isCompleted || this.updateMarkerPosition()
        }
        updateMarkerPosition() {
          const II = (Date.now() - this.startTime) / 1e3 * this.speed % 1;
          this.markerPosition = II <= .5 ? 2 * II : 2 - 2 * II
        }
        complete(II) {
          this.isCompleted = !0, this.resolveRequest(II)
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
        constructor(II, JI, iI) {
          this.resolveRequest = JI, this.tearDownNotification = iI, this.parameters = void 0, this.type = "rhythmClick", this.shrinkStartTime = void 0, this.isCompleted = !1, this.successes = 0, this.misses = 0, this.lastClickResult = null, this.parameters = II, this.shrinkStartTime = Date.now()
        }
        handleMouseInput(II) {
          if (!II || this.isCompleted) return;
          const JI = this.getOuterCircleProgress();
          if (JI <= this.parameters.Hp && JI >= -this.parameters.Hp) {
            if (this.successes++, this.lastClickResult = !0, this.successes >= this.parameters.Lp) return void this.complete(!0)
          } else this.handleMiss();
          this.shrinkStartTime = Date.now()
        }
        handleMiss() {
          this.misses++, this.lastClickResult = !1, !(0, EI.G)(this.parameters.qp) && this.misses > this.parameters.qp ? this.complete(!1) : this.shrinkStartTime = Date.now()
        }
        handleTick() {
          if (this.isCompleted) return;
          this.getOuterCircleProgress() < -this.parameters.Hp && this.handleMiss()
        }
        getOuterCircleProgress() {
          return 1 - (Date.now() - this.shrinkStartTime) / this.parameters.Xp
        }
        complete(II) {
          this.isCompleted = !0, this.resolveRequest(II)
        }
        getState() {
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              outerCircleProgress: this.getOuterCircleProgress(),
              successes: this.successes,
              Lp: this.parameters.Lp,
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

    function HI() {
      (0, uI.i)(gI.t.Qte, LI ? gI.t.Qte : 0), LI ? rI.p.Mx("qteStateUpdated", LI.getState()) : rI.p.Mx("qteStateUpdated", {
        type: null,
        typeSpecificParameters: null,
        isActive: !1
      })
    }
    class qI {
      constructor(II, JI) {
        this.resultPromise = II, this.tearDownQTE = JI
      }
      static create(II, JI, iI) {
        const pI = Promise.race([II, JI]);
        return new qI(pI, iI)
      }
      async getResult() {
        return await this.resultPromise
      }
    }
    class hI {
      static queueQTE(II, JI, iI) {
        let pI, rI;
        const mI = new Promise((II => {
            pI = II
          })),
          EI = new Promise((II => {
            rI = () => {
              II("qteTornDown")
            }
          })),
          gI = Promise.race([mI, EI]).then((() => {})),
          wI = new xI(II, JI, iI, rI, gI, pI);
        return DI.set(II, wI), PI.enqueue(wI), LI || this.processNextQTE(), qI.create(mI, EI, rI)
      }
      static async processNextQTE() {
        if (LI || PI.isEmpty()) return void(PI.isEmpty() && LI && (LI = null, HI()));
        const II = await PI.dequeue();
        if (!DI.has(II.id)) return void await this.processNextQTE();
        DI.delete(II.id);
        const JI = new eI(II.id, II.type, II.parameters, II.resolveRequest, II.onDonePromise, II.tearDownNotification);
        LI = JI, HI();
        try {
          await JI.waitUntilDone()
        } catch (iI) {
          console.error("Error while waiting for QTE to resolve:", iI.stack)
        }
        LI === JI && (LI.cleanup(), LI = null, HI()), await this.processNextQTE()
      }
      static cancelQTE(II) {
        if (LI && LI.id === II) return LI.tearDown(), LI = null, HI(), void this.processNextQTE();
        const JI = DI.get(II);
        JI && (DI.delete(II), JI.tearDownNotification())
      }
      static getCurrentState() {
        return LI ? LI.getState() : {
          type: null,
          parameters: null,
          state: null,
          isActive: !1
        }
      }
      static reset() {
        LI && (LI.tearDown(), LI = null), DI.forEach(((II, JI) => {
          this.cancelQTE(JI)
        })), PI.emptyQueue(), DI.clear(), HI()
      }
    }
  },
  38549: (II, JI, iI) => {
    iI.d(JI, {
      e: () => PI,
      f: () => eI,
      i: () => uI,
      j: () => xI,
      n: () => wI,
      q: () => MI,
      r: () => gI
    });
    var pI = iI(1746),
      rI = iI(19);
    const mI = {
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

    function EI() {
      return (0, pI.r)("frame")
    }

    function gI(II, JI) {
      if (!EI()) return JI();
      const iI = performance.now();
      try {
        return JI()
      } finally {
        const JI = performance.now() - iI;
        mI[II] += JI, mI.maxMs = Math.max(mI.maxMs, JI)
      }
    }

    function wI(II) {
      EI() && (II ? mI.modelPageDraws++ : mI.pageDraws++)
    }

    function MI() {
      EI() && mI.workerDraws++
    }

    function uI() {
      EI() && mI.workerAskedMs < 0 && (mI.workerAskedMs = performance.now())
    }

    function xI() {
      EI() && mI.workerStartedMs < 0 && (mI.workerStartedMs = performance.now())
    }
    let kI = null;

    function eI() {
      return kI
    }

    function PI() {
      return {
        ...mI
      }
    }
    rI.p.subscribe("gameJoined", (() => {
      EI() && (mI.maxMs = 0, kI = {
        atJoin: PI(),
        joinedMs: performance.now()
      })
    }))
  },
  44564: (II, JI, iI) => {
    iI.d(JI, {
      c: () => NI,
      f: () => AI,
      h: () => KI,
      l: () => hI,
      o: () => yI
    });
    var pI = iI(853),
      rI = iI(114);
    const mI = new(iI(41625).d)(new URL(iI.p + iI.u(3), iI.b), {
      name: "blockIconWorker",
      type: "module"
    });
    var EI = iI(1169),
      gI = iI(3061),
      wI = iI(38549);
    const MI = 1e4,
      uI = 3e4;
    let xI = null,
      kI = null,
      eI = null,
      PI = !1,
      DI = 0;
    const LI = new Map;
    let XI = null;
    const HI = new Map,
      qI = new Map;

    function hI(II) {
      const JI = new Promise(((JI, iI) => {
        const pI = new Image;
        pI.crossOrigin = "anonymous", pI.fetchPriority = "high", pI.onload = () => {
          JI(pI)
        }, pI.onerror = () => {
          iI(new Error(`A block icon's texture did not load: ${II.slice(0,100)}`))
        }, pI.src = II
      }));
      return (0, gI.g)(JI)
    }

    function ZI(II) {
      var JI, iI;
      PI || console.warn(`[blockIconWorker] block icons draw on the page, as the worker ${II}`), PI = !0, null === (JI = xI) || void 0 === JI || JI.terminate(), xI = null, kI = null, HI.clear(), qI.clear();
      for (const pI of LI.values()) pI(null);
      LI.clear(), null === (iI = XI) || void 0 === iI || iI()
    }

    function KI() {
      return null !== kI
    }

    function yI() {
      return (0, wI.i)(), eI ??= async function() {
        if ("undefined" === typeof Worker || "undefined" === typeof OffscreenCanvas || "undefined" === typeof createImageBitmap) return;
        if ("page" === pI.c.ios_icon_worker_v1 && (0, rI.isWebKit)()) return;
        try {
          xI = await async function() {
            return await mI.ready(), mI.start()
          }()
        } catch (gI) {
          return void ZI(`did not start (${String(gI)})`)
        }
        let II = () => {};
        const JI = new Promise((JI => {
          II = JI
        }));
        xI.onmessage = JI => {
          let {
            data: iI
          } = JI;
          if ("started" === iI.type) kI = xI, (0, wI.j)(), II();
          else if ("failed" === iI.type) ZI(`failed a draw (${iI.message})`);
          else {
            var pI;
            const II = LI.get(iI.id);
            II && ((0, wI.q)(), II(iI.url), LI.delete(iI.id)), null === (pI = XI) || void 0 === pI || pI()
          }
        }, xI.onerror = JI => {
          JI.preventDefault(), ZI(`stopped (${JI.message||"its script did not load or run"})`), II()
        };
        const iI = `did not start in ${uI/1e3} s`;
        await (0, EI.i)(JI, uI, iI).catch((() => {
          ZI(iI)
        }))
      }(), eI
    }

    function cI() {
      if (null !== XI || 0 === LI.size) return;
      const II = new Promise((II => {
          XI = II
        })),
        JI = `did not answer in ${MI/1e3} s`;
      (0, EI.i)(II, MI, JI).then((() => {
        XI = null, cI()
      }), (() => {
        XI = null, ZI(JI)
      }))
    }

    function nI(II, JI) {
      let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      II.postMessage(JI, iI)
    }

    function CI(II, JI, iI, pI) {
      let rI = JI.get(iI);
      return void 0 === rI && (rI = pI().then((async JI => {
        let {
          image: iI,
          request: pI
        } = JI;
        try {
          const JI = await createImageBitmap(iI);
          nI(II, pI(JI), [JI])
        } catch (rI) {
          ZI(`could not take an image (${String(rI)})`)
        }
      })), rI.catch((() => {
        JI.get(iI) === rI && JI.delete(iI)
      })), JI.set(iI, rI)), rI
    }
    async function FI(II, JI) {
      yI();
      const iI = kI;
      if (null === iI) return null;
      if (await II(iI), kI !== iI) return null;
      const pI = ++DI;
      return new Promise((II => {
        LI.set(pI, II), nI(iI, JI(pI)), cI()
      }))
    }

    function NI(II, JI, iI) {
      return FI((JI => Promise.all([II.top, II.left, II.right].map((II => function(II, JI) {
        return CI(II, HI, JI, (async () => ({
          image: await hI(JI),
          request: II => ({
            type: "texture",
            url: JI,
            bitmap: II
          })
        })))
      }(JI, II))))), (pI => ({
        type: "draw",
        id: pI,
        ...II,
        size: JI,
        outlineWidth: iI
      })))
    }

    function AI(II, JI, iI, pI) {
      return FI((iI => function(II, JI, iI) {
        return CI(II, qI, JI, (async () => {
          const {
            texture: II,
            ...pI
          } = await iI();
          return {
            image: await hI(II),
            request: II => ({
              type: "model",
              name: JI,
              bitmap: II,
              geometry: pI
            })
          }
        }))
      }(iI, II, JI)), (JI => ({
        type: "drawModel",
        id: JI,
        name: II,
        size: iI,
        outlineWidth: pI
      })))
    }
  },
  44540: (II, JI, iI) => {
    iI.d(JI, {
      e: () => pI,
      h: () => rI
    });
    const pI = 100;
    class rI {
      constructor() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        this.shown = 0, this.lastReadAt = 0, this.breakingSince = 0, this.lastBreakingAt = Number.NEGATIVE_INFINITY, this.settleMs = void 0, this.settleMs = II
      }
      read(II, JI, iI) {
        const pI = Math.max(this.lastReadAt, this.lastBreakingAt + 200),
          rI = Math.max(0, this.shown - Math.max(0, II - pI) / 1500);
        if (JI) {
          II - this.lastBreakingAt > 200 && (this.breakingSince = II), this.lastBreakingAt = II;
          const JI = Math.min(1, Math.max(0, iI));
          this.shown = II - this.breakingSince < this.settleMs ? Math.min(rI, JI) : JI
        } else this.shown = rI;
        return this.lastReadAt = II, this.shown
      }
      reset() {
        this.shown = 0, this.lastBreakingAt = Number.NEGATIVE_INFINITY
      }
    }
  },
  12275: (II, JI, iI) => {
    iI.d(JI, {
      c: () => rI
    });
    var pI = iI(1614);

    function rI(II, JI) {
      var iI, rI;
      try {
        const iI = (0, pI.c)();
        if ("function" === typeof iI) {
          const pI = new iI(II, JI);
          if (pI.type === II) return pI
        }
      } catch {}
      const mI = document.createEvent("Event");
      return mI.initEvent(II, null !== (iI = null === JI || void 0 === JI ? void 0 : JI.bubbles) && void 0 !== iI && iI, null !== (rI = null === JI || void 0 === JI ? void 0 : JI.cancelable) && void 0 !== rI && rI), mI
    }
  },
  44521: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      attachPlayGameSources: () => nr,
      playGameSources: () => cr
    });
    var pI = iI(2679),
      rI = iI(42936),
      mI = iI(7844),
      EI = iI(41948),
      gI = iI(44489),
      wI = iI(4389),
      MI = iI(2706);

    function uI(II) {
      return (0, wI.e)(MI.d.get("_spectatorHud"), II, MI.d.get(II))
    }
    var xI = iI(19),
      kI = iI(2717);
    const eI = (0, kI.j)((function() {
        var II, JI, iI, pI;
        return {
          health: null !== (II = uI("_health")) && void 0 !== II ? II : null,
          maxHealth: null !== (JI = uI("_totalMaxHealth")) && void 0 !== JI ? JI : null,
          shield: null !== (iI = uI("_shield")) && void 0 !== iI ? iI : null,
          maxShield: null !== (pI = uI("maxShield")) && void 0 !== pI ? pI : null
        }
      }), [], (0, kI.h)("_health", "_totalMaxHealth", "_shield", "maxShield", "_spectatorHud")),
      PI = [{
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

    function DI(II, JI) {
      return PI[(II ? 2 : 0) + (JI ? 1 : 0)]
    }
    const LI = (0, kI.j)((function() {
      var II;
      return null !== (II = uI("_aura")) && void 0 !== II ? II : null
    }), [], (0, kI.h)("_aura", "_spectatorHud"));
    const XI = (0, kI.b)("chatRemoved");
    class HI {
      constructor() {
        this.shown = null, this.needed = null, this.neededSince = 0
      }
      update(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
        const iI = this.shown;
        return II !== this.needed && (this.needed = II, this.neededSince = JI, null === II && (this.shown = null)), this.shown !== this.needed && JI - this.neededSince > 200 && (this.shown = this.needed), this.shown !== iI
      }
    }

    function qI(II) {
      return [{
        translationKey: `touchKeys:${II}`
      }]
    }
    const hI = {
      open: qI("open"),
      close: qI("close"),
      milk: qI("milk"),
      shear: qI("shear"),
      tame: qI("tame"),
      feed: qI("feed"),
      ride: qI("ride")
    };
    var ZI = iI(7864),
      KI = iI(7856),
      yI = iI(44212),
      cI = iI(44237),
      nI = iI(44530),
      CI = iI(44227);
    (0, CI.g)(ZI.lc.Chat, (II => {
      if (II.payloadKind !== KI.qc.Msgpack) return;
      const JI = function(II) {
        if (null === II || "object" !== typeof II || !("content" in II)) return null;
        const {
          chatMsgId: JI,
          worldCodeLineId: iI,
          content: pI,
          chatterEId: rI,
          chatterObjectsToReplay: mI,
          worldCodeOutput: EI
        } = II;
        return {
          serverChatMsgId: null !== JI && void 0 !== JI ? JI : void 0,
          worldCodeLineId: null !== iI && void 0 !== iI ? iI : void 0,
          content: pI,
          chatterEId: void 0 === rI || null === rI ? void 0 : String(rI),
          chatterObjectsToReplay: mI,
          worldCodeOutput: null !== EI && void 0 !== EI ? EI : void 0
        }
      }((0, yI.c)(II.payload));
      null !== JI && xI.p.Mx("chat", JI, !0)
    })), (0, CI.g)(ZI.lc.ChatRemoved, (II => {
      if (II.payloadKind === KI.qc.Msgpack) {
        const {
          chatMsgId: JI
        } = (0, yI.c)(II.payload);
        xI.p.Mx("chatRemoved", JI, !0)
      }
    }));
    const FI = {
      chatReceived: (NI = function(II) {
        var JI, iI, pI;
        return {
          id: II,
          name: null !== (JI = nI.e.getName(II)) && void 0 !== JI ? JI : null,
          local: (0, cI.f)() === II,
          profileEffect: null !== (iI = null === (pI = (0, nI.i)(II)) || void 0 === pI ? void 0 : pI.profileEffect) && void 0 !== iI ? iI : null
        }
      }, {
        watch: II => (0, xI.r)("chat", (JI => {
          let {
            serverChatMsgId: iI,
            worldCodeLineId: pI,
            content: rI,
            chatterEId: mI,
            chatterObjectsToReplay: EI,
            worldCodeOutput: gI
          } = JI;
          null !== gI && void 0 !== gI && gI.consoleOnly || II({
            serverChatMsgId: null !== iI && void 0 !== iI ? iI : null,
            worldCodeLineId: null !== pI && void 0 !== pI ? pI : null,
            content: rI,
            author: mI ? NI(mI) : null,
            hiddenFromReplay: !0 === EI
          })
        }))
      }),
      chatRemoved: XI
    };
    var NI;
    const AI = {
      sendChatMessage(II) {
        var JI, iI;
        let {
          ME: pI,
          channelName: rI
        } = II;
        return null !== (JI = null === (iI = (0, EI.i)()) || void 0 === iI ? void 0 : iI.clientApi.sendChat(pI, rI)) && void 0 !== JI && JI
      }
    };
    var VI = iI(955),
      bI = iI(44180),
      WI = iI(2632);
    const GI = [0, 0, 0],
      jI = {
        codeBlockClickable(II) {
          var JI;
          const iI = (0, EI.i)();
          if (null === iI || void 0 === iI || !iI.isSessionLive) return !1;
          const pI = iI.api;
          if (0 !== (bI.v.playerFlags(pI.apiView, 0) & bI.Ad.Crouching)) return !1;
          const rI = pI.queries.directorEntity(pI.localId) >= bI.kb.BYTES ? pI.memoryData(pI.scratch(), bI.kb.BYTES, 8, "the local player's DirectorEntity") : null;
          if (null === rI) return !1;
          for (let mI = 0; mI < 3; mI++) GI[mI] = bI.kb.feet(rI, 0, mI);
          return GI[1] += bI.kb.eyeHeight(rI, 0),
            function(II, JI, iI) {
              return (0, WI.m)(II, JI) < iI
            }(GI, II, null !== (JI = MI.d.get("blockReach")) && void 0 !== JI ? JI : VI.g.ke)
        }
      },
      oI = {
        clickCodeBlock(II) {
          var JI;
          null === (JI = (0, EI.i)()) || void 0 === JI || JI.clickCodeBlock(II)
        }
      };
    var fI = iI(44195),
      sI = iI(44538),
      tI = iI(792);
    const SI = ["description", "label"];
    var TI = iI(7835),
      dI = iI(44199),
      aI = iI(44191),
      OI = iI(44207);

    function YI(II) {
      if (null === II) return null;
      const JI = [];
      for (const iI of II) {
        const II = Object.keys(iI)[0];
        if ("JI" === II) {
          const {
            str: II,
            style: pI,
            clickableUrl: rI
          } = iI.JI, mI = Object.keys(II)[0], EI = II[mI];
          "string" !== mI && "styledEntityName" !== mI && "styledTranslatedText" !== mI || JI.push({
            str: EI,
            style: pI,
            clickableUrl: rI
          })
        } else JI.push(iI[II])
      }
      return JI
    }
    const RI = {
      screenPos(II) {
        var JI, iI;
        return null !== (JI = null === (iI = (0, EI.i)()) || void 0 === iI ? void 0 : iI.renderFrame.projectWorldPosToScreenPos(II)) && void 0 !== JI ? JI : {
          x: 0,
          y: 0
        }
      }
    };
    let QI = !1;

    function UI() {
      QI || (QI = !0, (0, CI.g)(ZI.lc.ProgressBarUpdate, (II => {
        const JI = (0, OI.g)(II);
        (0, OI.b)(JI) && xI.p.Mx("progressBarUpdate", JI, !0)
      })), (0, CI.g)(dI.y, (II => {
        const JI = (0, OI.f)(dI.y, II);
        JI && xI.p.Mx("middleScreenBarInitiate", {
          duration: JI.hp,
          Zp: JI.Zp,
          horizBarRemOffset: JI.Kp
        }, !0)
      })), (0, CI.g)(ZI.lc.RemoveMiddleScreenBar, (() => {
        xI.p.Mx("middleScreenBarRemove")
      })), (0, CI.g)(dI.gb, (II => {
        const JI = (0, OI.f)(dI.gb, II);
        if (JI) {
          var iI;
          const II = JI.gr ? null === (iI = (0, EI.i)()) || void 0 === iI ? void 0 : iI.renderFrame.projectDirectionToScreenPos(JI.gr) : void 0;
          xI.p.Mx("sendHitmarker", {
            Er: JI.Er,
            screenPos: II
          }, !0)
        }
      })), (0, CI.g)(dI.lb, (II => {
        const JI = (0, OI.f)(dI.lb, II);
        if (JI) {
          const {
            id: II,
            position: iI,
            style: pI,
            sJ: rI,
            SJ: mI
          } = JI;
          xI.p.Mx("setDirectionArrow", {
            id: II,
            position: iI,
            style: pI,
            text: YI(rI),
            SJ: mI
          }, !0)
        }
      })), (0, CI.g)(dI.e, (II => {
        const JI = (0, OI.f)(dI.e, II);
        JI && xI.p.Mx("clearDirectionArrow", {
          id: JI.id
        }, !0)
      })), (0, CI.g)(dI.p, (II => {
        const JI = (0, OI.f)(dI.p, II);
        JI && xI.p.Mx("flyingMiddleMessage", {
          content: YI(JI.II),
          pI: JI.pI,
          rI: JI.rI
        }, !0)
      })), (0, CI.g)(ZI.lc.WorldVariation, (II => {
        const JI = (0, OI.g)(II);
        if ("string" === typeof JI) {
          const II = JI === tI.d ? null : {
            message: `Currently loaded as variation: ${JI}`,
            type: "Warning"
          };
          xI.p.Mx("showPermanentBottomMessage", II, !0)
        }
      })), (0, CI.g)(dI.N, (II => {
        const JI = (0, OI.f)(dI.N, II);
        JI && function(II, JI) {
          const {
            type: iI,
            params: pI
          } = function(II) {
            const JI = II.type;
            return {
              type: JI,
              params: II[JI]
            }
          }(JI), rI = {
            ...pI
          };
          for (const mI of SI) rI[mI] && (rI[mI] = YI(rI[mI]));
          TI.d.queueQTE(II, iI, rI).getResult().then((JI => {
            var iI;
            "boolean" === typeof JI && (null === (iI = (0, EI.i)()) || void 0 === iI || iI.send(aI.c.QteResponse, {
              qteId: II,
              qteResponse: JI
            }))
          }))
        }(JI.id, JI.ai)
      })), (0, CI.g)(dI.Z, (II => {
        const JI = (0, OI.f)(dI.Z, II);
        "number" === typeof JI && TI.d.cancelQTE(JI)
      })), (0, CI.c)((() => {
        TI.d.reset()
      })), (0, CI.d)((() => {
        TI.d.reset()
      })), (0, CI.g)(ZI.lc.EditItemCraftingRecipes, (II => {
        const JI = (0, OI.g)(II);
        (0, OI.b)(JI) && xI.p.Mx("craftingRecipesEdited", {
          itemName: JI.craftingRecipeItemName,
          recipesForItem: JI.recipesForItem
        })
      })), (0, CI.g)(dI.V, (II => {
        const JI = (0, OI.f)(dI.V, II);
        JI && xI.p.Mx("craftingRecipesEdited", {
          itemName: JI.HJ,
          recipesForItem: []
        })
      })))
    }
    var lI = iI(12);
    const vI = [{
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

    function zI(II) {
      return bI.v.playerFlags(II.api.apiView, 0)
    }
    const BI = {
        freeCamera: (0, cI.e)((II => () => {
          const JI = II.isSessionLive && 0 !== (zI(II) & bI.Ad.FreeCamMoves),
            iI = II.freeCameraAllowed() && null === lI.d.get("scriptedCameraFacing");
          return vI[(iI ? 2 : 0) + (JI ? 1 : 0)]
        }), vI[0], (II => (0, mI.t)(II)))
      },
      IJ = {
        setFreeCameraMovesFly: II => {
          var JI;
          null === (JI = (0, EI.i)()) || void 0 === JI || JI.setFreeCameraMovesFly(II)
        }
      },
      JJ = {
        freeCameraPos: () => {
          const II = (0, EI.i)();
          return null !== II && void 0 !== II && II.isSessionLive && II.renderFrame.hasView && 0 !== (zI(II) & bI.Ad.FreeCam) ? II.renderFrame.cameraPosition : null
        }
      };
    var iJ = iI(2651);
    let pJ = !1,
      rJ = !1;

    function mJ() {
      const II = (0, EI.i)();
      if (null === II || void 0 === II || !II.isSessionLive) return void(pJ = !1);
      const JI = 0 !== (bI.v.playerFlags(II.api.apiView, 0) & bI.Ad.FreeCam);
      JI !== pJ && (pJ = JI, function(II) {
        var JI, iI;
        const pI = (0, iJ.m)(null !== (JI = null === (iI = iJ.B.toggleFreeCam) || void 0 === iI ? void 0 : iI[0]) && void 0 !== JI ? JI : null);
        xI.p.Mx("showBottomMessage", {
          message: `Free Camera ${II?"Enabled":"Disabled"}${pI?` - Press ${pI} to toggle`:""}`,
          timeoutLength: 2e3,
          type: "Warning"
        })
      }(JI))
    }
    var EJ = iI(468),
      gJ = iI(43099);
    var wJ = iI(44540),
      MJ = iI(44545),
      uJ = iI(44234);
    const xJ = {
      interactPrompt: null,
      blockText: null,
      neededTool: null
    };
    let kJ = "off";

    function eJ(II) {
      var JI;
      return null === II ? null : {
        label: null !== (JI = (0, MJ.d)(II, "interactionPrompt")) && void 0 !== JI ? JI : null
      }
    }
    const PJ = new Map([
      [bI.mc.Open, {
        label: hI.open
      }],
      [bI.mc.Close, {
        label: hI.close
      }],
      [bI.mc.Milk, {
        label: hI.milk
      }],
      [bI.mc.Shear, {
        label: hI.shear
      }],
      [bI.mc.Tame, {
        label: hI.tame
      }],
      [bI.mc.Feed, {
        label: hI.feed
      }],
      [bI.mc.Ride, {
        label: hI.ride
      }]
    ]);
    class DJ {
      constructor() {
        this.target = xJ, this.XE = bI.Sc, this.optionName = null, this.pickaxe = new HI
      }
      read(II) {
        var JI;
        const iI = bI.v.targetBlockId(II.api.apiView, 0);
        iI !== this.XE && (this.XE = iI, this.optionName = iI === bI.Sc ? null : `${II.tables.getMetaInfo(iI).rootName}CrosshairText`);
        const pI = null === this.optionName ? null : null !== (JI = II.tables.getClientOption(this.optionName)) && void 0 !== JI ? JI : null;
        this.pickaxe.update(function(II, JI) {
          var iI, pI, rI;
          if (0 === (bI.v.playerFlags(II.api.apiView, 0) & bI.Ad.Breaking) || JI === bI.Sc || 0 === JI) return null;
          const {
            tables: mI
          } = II;
          if (!0 === mI.getClientOption("creative")) return null;
          const EI = mI.nameOfId(JI),
            gI = null === (iI = II.items.held()) || void 0 === iI ? void 0 : iI.name,
            wI = null !== (pI = mI.getItemStat(EI, "harvestLevel")) && void 0 !== pI ? pI : 0;
          return (0, EJ.Lc)({
            blockHarvestType: mI.getDefaultItemStat(EI, "harvestType"),
            blockHarvestLevel: mI.getDefaultItemStat(EI, "harvestLevel"),
            harvestLevel: wI,
            heldToolType: void 0 === gI ? void 0 : mI.getDefaultItemStat(gI, "harvests"),
            heldToolLevel: void 0 === gI ? void 0 : mI.getDefaultItemStat(gI, "level")
          }) && null !== (rI = gJ.o[wI]) && void 0 !== rI ? rI : null
        }(II, iI)), II.watchPromptPick(kJ);
        const rI = "touch" === kJ ? function(II) {
          var JI;
          const iI = II.interactLabel;
          return iI === bI.mc.Entity ? eJ(II.promptEntity) : iI === bI.mc.TameWith ? {
            label: (pI = II.tables.nameOfId(II.interactIcon), [{
              translationKey: "touchKeys:tameWith"
            }, " ", {
              icon: pI
            }])
          } : null !== (JI = PJ.get(iI)) && void 0 !== JI ? JI : null;
          var pI
        }(II) : eJ(II.promptEntity);
        return this.target = (0, kI.k)(this.target, {
          interactPrompt: rI,
          blockText: pI,
          neededTool: this.pickaxe.shown
        }), this.target
      }
    }
    let LJ = null;
    const XJ = {
        current: () => {
          var II, JI;
          return null !== (II = null === (JI = LJ) || void 0 === JI ? void 0 : JI.target) && void 0 !== II ? II : xJ
        },
        watch: II => {
          let JI = null;
          const iI = (0, cI.i)((iI => {
            const pI = new DJ;
            JI = pI, LJ = pI;
            let rI = pI.read(iI);
            II(rI);
            const EI = (0, mI.x)((() => {
              const JI = pI.read(iI);
              JI !== rI && (rI = JI, II(JI))
            }));
            return () => {
              EI(), iI.watchPromptPick("off")
            }
          }));
          return () => {
            iI(), LJ === JI && (LJ = null)
          }
        }
      },
      HJ = new wJ.h(wJ.e);
    const qJ = {
        health: eI,
        aura: LI,
        hotbar: uJ.c.states.hotbar,
        heldItemAim: uJ.c.states.heldItemAim,
        crouching: (0, cI.e)((II => function(II) {
          const JI = () => 0 !== (bI.v.playerFlags(II.apiView, 0) & bI.Ad.Crouching);
          return {
            current: JI,
            watch(II) {
              let iI = JI();
              return (0, mI.t)((() => {
                const pI = JI();
                pI !== iI && (iI = pI, II(pI))
              }))
            }
          }
        }(II.api).current), !1, (II => (0, mI.t)(II))),
        flight: (0, cI.e)((II => () => function(II) {
          const JI = bI.v.playerFlags(II.apiView, 0);
          return DI(0 !== (JI & bI.Ad.CanFly), 0 !== (JI & bI.Ad.Flying))
        }(II.api)), DI(!1, !1), (II => (0, mI.t)(II))),
        gliderBoostFuel: (0, cI.e)((II => () => bI.v.gliderBoostFuel(II.api.apiView, 0)), 0, (II => (0, mI.t)(II))),
        crosshairTarget: XJ
      },
      hJ = {
        hotbarSlotRequested: uJ.c.events.hotbarSlotRequested,
        hotbarScrolled: uJ.c.events.hotbarScrolled,
        numberKeyPressed: uJ.c.events.numberKeyPressed,
        shotDamageToShow: (ZJ = II => !0 === (0, MJ.d)(II, "showDamageAmounts"), {
          watch: II => (0, xI.r)("shotPlayer", (JI => {
            let {
              playerId: iI,
              damage: pI,
              wasCrit: rI,
              distance: mI
            } = JI;
            ZJ(iI) && II({
              damage: pI,
              wasCrit: rI,
              distance: mI
            })
          }))
        })
      };
    var ZJ;
    const KJ = {
        selectHotbarSlot: uJ.c.commands.selectHotbarSlot,
        setCrosshairInteractPrompt: II => {
          kJ = II
        }
      },
      yJ = {
        momentumFrac: function() {
          var II, JI, iI;
          const pI = (0, EI.i)(),
            rI = null === pI || void 0 === pI || null === (II = pI.items.held()) || void 0 === II || null === (JI = II.attributes) || void 0 === JI || null === (iI = JI.customAttributes) || void 0 === iI ? void 0 : iI.enchantments;
          if (null === pI || null === rI || void 0 === rI || !rI.Momentum) return HJ.reset(), 0;
          const mI = pI.api.apiView,
            gI = 0 !== (bI.v.playerFlags(mI, 0) & bI.Ad.Breaking);
          return HJ.read(performance.now(), gI, bI.v.momentumFrac(mI, 0))
        }
      };
    var cJ = iI(44186);
    const nJ = {
      lobbyManage(II) {
        var JI;
        null === (JI = (0, EI.i)()) || void 0 === JI || JI.send(aI.c.LobbyManage, II)
      }
    };
    var CJ = iI(813),
      FJ = iI(42223),
      NJ = iI(12370),
      AJ = iI(2228),
      VJ = iI(4343),
      bJ = iI(7869);
    let WJ = !1;

    function GJ(II) {
      WJ = II
    }

    function jJ() {
      "inGame" !== lI.d.get("gameState") || (0, AJ.v)() || xI.p.Mx("ctrlCrouchWithoutFullscreen")
    }
    let oJ = !1;
    const fJ = {
        OpenEmoteWheel: () => {
          GJ(!0), oJ = !0, queueMicrotask((() => {
            oJ && (oJ = !1, xI.p.Mx("requestEmoteWheelHoldOpen"))
          }))
        },
        ToggleFullCoordinateOverlay: () => {
          xI.p.Mx("toggleFullCoordinateOverlay")
        },
        KeyYPressed: () => {
          (0, FJ.e)() || xI.p.Mx("YKeyPressed")
        },
        KeyXPressed: () => {
          (0, FJ.e)() || xI.p.Mx("XKeyPressed")
        },
        CtrlCrouch: jJ,
        "primary-fire": () => {
          xI.p.Mx("mouseState", {
            Uu: CJ.e.DownFirePrimary,
            isDown: !0
          })
        },
        "alt-fire": () => {
          xI.p.Mx("mouseState", {
            Uu: CJ.e.DownFireSecondary,
            isDown: !0
          })
        },
        TouchHold: () => {
          xI.p.Mx("mouseState", {
            Uu: CJ.e.TouchDownLong,
            isDown: !0
          })
        }
      },
      sJ = {
        OpenEmoteWheel: () => {
          GJ(!1), oJ ? (oJ = !1, (0, NJ.b)() || xI.p.Mx("requestEmoteWheelHoldOpen")) : xI.p.Mx("requestEmoteWheelHoldRelease")
        },
        CtrlCrouch: jJ,
        "primary-fire": () => {
          xI.p.Mx("mouseState", {
            Uu: CJ.e.UpFirePrimary,
            isDown: !1
          })
        },
        "alt-fire": () => {
          xI.p.Mx("mouseState", {
            Uu: CJ.e.UpFireSecondary,
            isDown: !1
          })
        },
        TouchDig: () => {
          xI.p.Mx("mouseState", {
            Uu: CJ.e.UpFirePrimary,
            isDown: !1
          })
        }
      };
    let tJ = !1;

    function SJ() {
      tJ || (tJ = !0, (0, bJ.f)((II => {
        if ((0, rI.b)()) return;
        const JI = (0, bJ.e)(II) ? "primary-fire" : II.action;
        var iI;
        if (II.down) {
          if (0 === (II.flags & VJ.d.Synthetic)) {
            var pI;
            null === (pI = fJ[JI]) || void 0 === pI || pI.call(fJ)
          }
        } else null === (iI = sJ[JI]) || void 0 === iI || iI.call(sJ)
      })))
    }
    var TJ = iI(453),
      dJ = iI(1429),
      aJ = iI(114),
      OJ = iI(4429),
      YJ = iI(32),
      RJ = iI(44377),
      QJ = iI(44552),
      UJ = iI(1829),
      lJ = iI(4370);
    let vJ = !1;
    const zJ = {
      sendCodeCollab(II) {
        var JI;
        null === (JI = (0, EI.i)()) || void 0 === JI || JI.send(aI.c.CodeCollab, (0, aI.p)(II), (0, lJ.f)(II))
      }
    };
    var BJ = iI(12250),
      Ii = iI(12275);
    let Ji = null,
      ii = !1,
      ri = null;

    function mi() {
      return "inGame" === lI.d.get("gameState") && !(0, FJ.e)()
    }
    const Ei = {
        OpenInventory: II => {
          (0, AJ.O)(II, "inventory", (0, cJ.j)())
        },
        OpenShop: II => {
          Ji && mi() && (0, AJ.S)(II, TJ.r.SHOP, !Ji.shopIsEmpty(MI.d.get("shopInfo")))
        },
        OpenLobbyLeaderboard: II => {
          var JI, iI;
          mi() && (0, AJ.T)(II, (0, BJ.b)({
            lobbyLeaderboardInfo: MI.d.get("lobbyLeaderboardInfo"),
            lobbyManage: MI.d.get("lobbyManage")
          }), null !== (JI = null === (iI = Ji) || void 0 === iI ? void 0 : iI.getClientGameLeaderboardKey()) && void 0 !== JI ? JI : null)
        },
        OpenTasksAndLeaderboard: II => {
          var JI;
          const iI = null === (JI = Ji) || void 0 === JI ? void 0 : JI.getClientGameMapKey();
          iI ? (0, AJ.V)(II, !0, iI) : (0, AJ.O)(II, "retentionFeatures", !(!MI.d.get("_tasks") && !MI.d.get("_availableLeaderboards")))
        },
        OpenInviteLink: OJ.g,
        OpenCodeEditor: II => {
          mi() && function(II) {
            const JI = (0, EI.i)(),
              iI = null !== JI && void 0 !== JI && JI.isSessionLive ? JI.api : null,
              pI = iI ? iI.wZ(iI.localId) : null;
            (0, AJ.Y)(II, null !== pI && (0, lJ.d)((0, UJ.c)()), (() => {
              (0, lJ.i)(pI, "key")
            }))
          }(II)
        },
        HideUi: () => {
          xI.p.Mx("showUi", !1)
        }
      },
      gi = {
        HideUi: () => {
          xI.p.Mx("showUi", !0)
        }
      };

    function wi() {
      ii || (ii = !0, iI.e(218).then((() => iI(66605))).then((II => {
        Ji = II
      }), (II => {
        console.error("[bloxd-wasm-client] the menu keys' checks did not load", II)
      })), (0, RJ.D)((II => {
        II || !(0, RJ.j)() || (0, aJ.isMobile)() || !YJ.g.getItem("disableFullscreen") || (0, AJ.v)() || (dJ.b.openEscMenu(), (0, QJ.j)())
      })), (0, bJ.f)((II => {
        let {
          action: JI,
          down: iI,
          press: pI
        } = II;
        var mI, EI;
        (0, rI.b)() || (iI ? null === (mI = Ei[JI]) || void 0 === mI || mI.call(Ei, function(II) {
          var JI;
          if (0 === II || (null === (JI = ri) || void 0 === JI ? void 0 : JI.press) !== II) {
            const JI = {
              press: II,
              event: (0, Ii.c)("inputAction")
            };
            ri = JI, queueMicrotask((() => {
              ri === JI && (ri = null)
            }))
          }
          return ri.event
        }(pI)) : null === (EI = gi[JI]) || void 0 === EI || EI.call(gi))
      })))
    }

    function Mi(II) {
      let {
        taskId: JI,
        progress: iI
      } = II;
      const pI = MI.d.get("_tasks");
      null !== pI && void 0 !== pI && pI[JI] && MI.d.apply({
        _tasks: {
          ...pI,
          [JI]: {
            ...pI[JI],
            progress: iI
          }
        }
      })
    }
    xI.p.subscribe("clientTaskProgress", (II => {
      Mi(II)
    }));
    var ui = iI(441),
      xi = iI(128),
      ki = iI(1821),
      ei = iI(2083),
      Pi = iI(42197);
    var Di = iI(1857),
      Li = iI(1622);
    const Xi = new Map;

    function Hi() {
      xI.p.Mx("clearUiRequests");
      for (const II of Xi.values()) II.tearDownNotification();
      Xi.clear()
    }
    const qi = {
      completeTask(II) {
        var JI;
        null === (JI = (0, EI.i)()) || void 0 === JI || JI.send(aI.c.CompleteTask, (0, aI.r)(II))
      },
      setServerCookie(II) {
        var JI;
        let {
          key: iI,
          value: pI
        } = II;
        null === (JI = (0, EI.i)()) || void 0 === JI || JI.send(aI.c.GeneralCookieSet, (0, aI.A)({
          Hg: iI,
          qg: pI
        }))
      },
      achievementRequest(II) {
        var JI;
        null === (JI = (0, EI.i)()) || void 0 === JI || JI.send(aI.c.AchievementRequest, (0, aI.g)(JSON.stringify(II)))
      },
      answerUiRequest(II) {
        var JI;
        let {
          id: iI,
          Rg: pI
        } = II;
        null === (JI = (0, EI.i)()) || void 0 === JI || JI.send(aI.c.UiRequestResp, (0, aI.V)({
          Cg: iI,
          Fg: pI,
          Ng: 5
        }))
      },
      chooseRewardedAd(II) {
        var JI;
        let {
          id: iI,
          Rg: pI
        } = II;
        null === (JI = (0, EI.i)()) || void 0 === JI || JI.send(aI.c.UiRequestResponded, (0, aI.U)({
          id: iI,
          Rg: pI
        }))
      },
      requestLeaderboard(II) {
        var JI;
        let {
          category: iI,
          timeframe: pI,
          seeTop: rI
        } = II;
        null === (JI = (0, EI.i)()) || void 0 === JI || JI.send(aI.c.LeaderboardRequest, {
          category: iI,
          timeframe: pI,
          seeTop: rI
        })
      }
    };
    let Zi = !1;

    function Ki() {
      Zi || (Zi = !0, (0, CI.g)(dI.j, (II => {
        const JI = (0, OI.f)(dI.j, II);
        "string" === typeof JI && Promise.resolve().then((() => iI(5413))).then((II => {
          let {
            onCosmeticPackGranted: iI
          } = II;
          iI(JI)
        }))
      })), (0, CI.g)(dI.jb, (II => {
        const JI = (0, OI.f)(dI.jb, II);
        "number" === typeof JI && xI.p.Mx("serverUpdating", Date.now() + JI, !0)
      })), (0, CI.g)(dI.M, (II => {
        const JI = (0, OI.f)(dI.M, II);
        if ((0, OI.b)(JI)) {
          const {
            wr: II,
            Mr: iI
          } = JI;
          ! function(II) {
            let {
              wr: JI,
              Mr: iI
            } = II;
            const pI = null !== JI && void 0 !== JI ? JI : (0, UJ.c)().gameNameWithVariation;
            (0, ui.v)(pI) && ((0, Pi.g)(), (0, ki.db)((() => {
              console.log("Received matchmaking order from game server to game", JI), (0, lI.k)("inGameReplay"), (0, ei.navigatePreserveSearch)((0, xi.d)(pI, null !== iI && void 0 !== iI ? iI : void 0))
            }), "video_start"))
          }({
            wr: "string" === typeof II ? II : null,
            Mr: "string" === typeof iI ? iI : null
          })
        }
      })), (0, CI.g)(ZI.lc.NewUiRequest, (II => {
        const JI = (0, OI.g)(II);
        (0, OI.b)(JI) && "number" === typeof JI.id && (0, OI.b)(JI.clientParameters) && function(II, JI) {
          xI.p.Mx("newUiRequest", {
            id: II,
            clientParameters: JI
          }, !0)
        }(JI.id, JI.clientParameters)
      })), (0, CI.g)(dI.ab, (II => {
        const JI = (0, OI.f)(dI.ab, II);
        "number" === typeof JI && function(II) {
          xI.p.Mx("removeUiRequest", II, !0);
          const JI = Xi.get(II);
          JI && (JI.tearDownNotification(), Xi.delete(II))
        }(JI)
      })), (0, CI.d)(Hi), (0, CI.g)(ZI.lc.UiRequestPopup, (II => {
        const JI = (0, OI.g)(II);
        if ((0, OI.b)(JI) && "number" === typeof JI.id && ("string" === typeof JI.text || (0, OI.b)(JI.text) && "string" === typeof JI.text.translationKey)) {
          const II = JI.id;
          ! function(II, JI, iI, rI) {
            const mI = "string" === typeof JI ? {
                translationKey: JI
              } : JI,
              EI = Di.NotificationProvider.showPromptPopup({
                title: mI.translationKey,
                textOpts: {
                  title: (0, Li.g)(mI.params, pI.gameBridge.latest("hiddenPlayerNames"))
                },
                confirmText: "general:yes",
                cancelText: "general:no",
                destructive: iI,
                unlockPointerKey: "uiRequestPopup"
              });
            Xi.set(II, EI), EI.getResult().then((JI => {
              Xi.delete(II), "notificationTornDown" !== JI && rI(JI)
            }))
          }(II, JI.text, !0 === JI.destructive, (JI => {
            qi.answerUiRequest({
              id: II,
              Rg: JI
            })
          }))
        }
      })), (0, CI.g)(ZI.lc.TopRightHelper, (II => {
        const JI = (0, OI.g)(II);
        void 0 !== JI && xI.p.Mx("TopRightHelper", JI, !0)
      })), (0, CI.g)(ZI.lc.TaskProgress, (II => {
        const JI = (0, OI.g)(II);
        (0, OI.b)(JI) && "string" === typeof JI.taskId && "number" === typeof JI.progress && Mi({
          taskId: JI.taskId,
          progress: JI.progress
        })
      })))
    }
    const yi = VI.g.Me / 2,
      ci = [yi, -yi, -yi, -yi, yi, yi, -yi, yi],
      ni = [0, 0, 0];

    function Ci(II, JI, iI) {
      for (let pI = 0; pI < II.length; pI += 2)
        if (II[pI] === JI && II[pI + 1] === iI) return !0;
      return !1
    }
    const Fi = {
      blocksStandingOn: function() {
        const II = (0, EI.i)();
        if (null === II) return [];
        const {
          api: JI,
          chunks: iI,
          tables: pI
        } = II;
        if (!JI.readPosition(JI.localId, ni)) return [];
        const [rI, mI, gI] = ni, wI = Math.ceil(mI) - 1, MI = [], uI = [];
        for (let EI = 0; EI < ci.length; EI += 2) {
          const II = rI + ci[EI],
            JI = gI + ci[EI + 1];
          if (Number.isInteger(II) || Number.isInteger(JI)) continue;
          const mI = Math.floor(II),
            xI = Math.floor(JI);
          if (Ci(uI, mI, xI)) continue;
          const kI = iI.XE(mI, wI, xI);
          pI.isSolidBlockId(kI) && (uI.push(mI, xI), MI.push(pI.nameOfId(kI)))
        }
        return MI
      },
      dropAhead: function() {
        const II = (0, EI.i)();
        return null !== II && 0 !== (bI.v.playerFlags(II.api.apiView, 0) & bI.Ad.DropAhead)
      }
    };
    var Ni = iI(42760),
      Ai = iI(44341),
      Vi = iI(39455),
      bi = iI(44243);
    const Wi = new Set(["replayLoad", "replaySave", "replaySaveAs", "replayTimelineZoomIn", "replayTimelineZoomOut"]),
      Gi = new Set(["replaySkipBack", "replaySkipForward", "replaySpeedUp", "replaySpeedDown", "replayRecordKeyframe"]);

    function ji() {
      const II = new Set;
      return {
        add: JI => (II.add(JI), () => {
          II.delete(JI)
        }),
        fire() {
          for (const JI of II) JI()
        }
      }
    }
    const oi = Object.freeze([]);

    function fi(II, JI) {
      let iI, {
        rereads: pI,
        followLocalId: rI
      } = JI;
      const EI = () => (iI = (0, kI.k)(iI, II()), iI);
      return {
        current: EI,
        watch(II) {
          const JI = (0, nI.b)((JI => {
            pI(JI) && II(EI())
          }));
          if (!rI) return JI;
          let iI = (0, cI.f)();
          const gI = (0, mI.x)((() => {
            const JI = (0, cI.f)();
            JI !== iI && (iI = JI, II(EI()))
          }));
          return () => {
            JI(), gI()
          }
        }
      }
    }
    const si = {
        players: fi((function() {
          const II = nI.e.ids(),
            JI = {};
          for (const mI of II) {
            var iI, pI, rI;
            JI[mI] = {
              name: null !== (iI = nI.e.getName(mI)) && void 0 !== iI ? iI : null,
              ranks: null !== (pI = nI.e.getSetting(mI, "ranks")) && void 0 !== pI ? pI : oi,
              cosmetics: null !== (rI = (0, nI.i)(mI)) && void 0 !== rI ? rI : null
            }
          }
          return {
            ids: II,
            byId: JI,
            localId: (0, cI.f)()
          }
        }), {
          rereads: II => "roster" !== II.kind || II.members || II.settings.has("ranks"),
          followLocalId: !0
        }),
        lobbyLeaderboardRows: fi((function() {
          const II = {};
          for (const rI of nI.e.ids()) {
            var JI, iI, pI;
            II[rI] = {
              colour: null !== (JI = nI.e.getSetting(rI, "colorInLobbyLeaderboard")) && void 0 !== JI ? JI : null,
              values: null !== (iI = nI.e.getSetting(rI, "lobbyLeaderboardValues")) && void 0 !== iI ? iI : null,
              tags: null !== (pI = nI.e.getSetting(rI, "lobbyLeaderboardTags")) && void 0 !== pI ? pI : null
            }
          }
          return II
        }), {
          rereads: function(II) {
            if ("roster" !== II.kind) return "reset" === II.kind;
            const {
              members: JI,
              settings: iI
            } = II;
            return JI || iI.has("colorInLobbyLeaderboard") || iI.has("lobbyLeaderboardValues") || iI.has("lobbyLeaderboardTags")
          },
          followLocalId: !1
        })
      },
      ti = {
        cosmeticsUpdated: {
          watch: II => (0, nI.b)((JI => {
            if ("cosmetics" !== JI.kind) return;
            const iI = (0, cI.f)();
            II(JI.updates.map((II => {
              let {
                mI: JI,
                EI: pI,
                gI: rI
              } = II;
              return {
                local: JI === iI,
                EI: pI,
                gI: rI
              }
            })))
          }))
        }
      };
    var Si = iI(5944),
      Ti = iI(2421),
      di = iI(1259),
      ai = iI(44418);
    let Oi = !1,
      Yi = null;
    var Ri = iI(39107);
    const Qi = {
      setShopOpen(II) {
        var JI;
        null === (JI = (0, EI.i)()) || void 0 === JI || JI.send(aI.c.ShopMenuChanged, (0, aI.Q)(II))
      },
      buyShopItem(II) {
        var JI;
        let {
          categoryKey: iI,
          itemKey: pI,
          userInput: rI
        } = II;
        null === (JI = (0, EI.i)()) || void 0 === JI || JI.send(aI.c.ItemBought, {
          categoryKey: iI,
          itemKey: pI,
          shopVersion: MI.d.get("_shopVersion"),
          userInput: rI
        })
      },
      saveBedwarsQuickBuy(II) {
        var JI;
        let {
          pins: iI
        } = II;
        null === (JI = (0, EI.i)()) || void 0 === JI || JI.clientApi.sendMessageToServer(Ri.d, {
          bedwarsQuickBuyPins: iI
        })
      }
    };
    let Ui = !1;
    var li = iI(7724);
    const vi = VJ.t.LookFrozen | VJ.t.ClicksSuppressed;

    function zi(II, JI) {
      var iI;
      null !== (iI = (0, EI.i)()) && void 0 !== iI && iI.send(II, JI) || console.warn(`[bloxd-wasm-client] message ${II} not sent: no live game or the core's command ring is full`)
    }(0, CI.g)(dI.ob, (II => {
      const JI = (0, OI.f)(dI.ob, II);
      void 0 !== JI && xI.p.Mx("setDiscordReportKey", JI)
    }));
    const Bi = {
      ignorePlayer(II) {
        zi(aI.c.IgnoreUser, (0, aI.E)({
          Qg: II
        }))
      },
      reportPlayer(II) {
        let {
          playerId: JI,
          chatMsgId: iI,
          contextChatMsgIds: pI,
          policy: rI,
          details: mI
        } = II;
        zi(aI.c.UserReport, (0, aI.hb)({
          xu: JI,
          ku: iI,
          policy: rI,
          SE: mI,
          eu: pI
        }))
      },
      reportWorldCodeChat(II) {
        let {
          chatMsgId: JI,
          policy: iI,
          details: pI
        } = II;
        zi(aI.c.UserReport, (0, aI.hb)({
          xu: "",
          ku: JI,
          policy: iI,
          SE: pI,
          eu: []
        }))
      },
      requestDiscordReportKey(II) {
        zi(aI.c.ReqDiscordReportKey, (0, aI.N)(II))
      },
      reportLobbyOrGame(II) {
        let {
          target: JI,
          policy: iI,
          details: pI
        } = II;
        "customGame" === JI ? zi(aI.c.CustomGameReport, (0, aI.u)({
          policy: iI,
          SE: pI
        })) : zi(aI.c.LobbyReport, (0, aI.F)({
          policy: iI,
          SE: pI
        }))
      },
      updateMyCosmetic(II) {
        zi(aI.c.UpdateMyCosmetic, (0, aI.db)(II))
      },
      holdEmoteWheel(II) {
        !II || WJ ? (0, li.i)(vi, II ? vi : 0) : xI.p.Mx("requestEmoteWheelHoldRelease")
      }
    };
    var Ip = iI(44556),
      Jp = iI(12989);
    const ip = [0, 0, 0],
      pp = [0, 0, 0],
      rp = [0, 0, 0],
      mp = {
        blockAtViewPoint(II) {
          let {
            x: JI,
            y: iI
          } = II;
          const pI = (0, EI.i)();
          if (null === pI || void 0 === pI || !pI.renderFrame.hasView) return null;
          const {
            renderFrame: rI,
            clientApi: mI,
            api: gI
          } = pI;
          let wI = 0;
          return function(II, JI, iI, pI, rI, mI) {
            const EI = [Math.floor(JI[0]), Math.floor(JI[1]), Math.floor(JI[2])],
              gI = [0, 0, 0],
              wI = [1 / 0, 1 / 0, 1 / 0],
              MI = [1 / 0, 1 / 0, 1 / 0];
            for (let kI = 0; kI < 3; kI++) gI[kI] = Math.sign(iI[kI]), 0 !== gI[kI] && (MI[kI] = Math.abs(1 / iI[kI]), wI[kI] = (EI[kI] + (gI[kI] > 0 ? 1 : 0) - JI[kI]) / iI[kI]);
            let uI = 0,
              xI = Math.abs(iI[0]) > Math.abs(iI[1]) ? 0 : 1;
            for (Math.abs(iI[2]) > Math.abs(iI[xI]) && (xI = 2); uI <= pI;) {
              if (II(EI[0], EI[1], EI[2])) return rI[0] = EI[0], rI[1] = EI[1], rI[2] = EI[2], mI[0] = 0, mI[1] = 0, mI[2] = 0, mI[xI] = -gI[xI], !0;
              xI = wI[0] < wI[1] ? 0 : 1, wI[2] < wI[xI] && (xI = 2), uI = wI[xI], EI[xI] += gI[xI], wI[xI] += MI[xI]
            }
            return !1
          }(((II, JI, iI) => (wI = mI.getBlockId(II, JI, iI), 0 !== wI)), rI.cameraPosition, function(II, JI, iI, pI) {
            const rI = 2 * JI - 1,
              mI = 1 - 2 * iI,
              EI = II(0) - rI * II(3),
              gI = II(4) - rI * II(7),
              wI = II(8) - rI * II(11),
              MI = II(1) - mI * II(3),
              uI = II(5) - mI * II(7),
              xI = II(9) - mI * II(11);
            pI[0] = gI * xI - wI * uI, pI[1] = wI * MI - EI * xI, pI[2] = EI * uI - gI * MI;
            const kI = pI[0] * II(3) + pI[1] * II(7) + pI[2] * II(11) < 0 ? -1 : 1,
              eI = Math.hypot(pI[0], pI[1], pI[2]) * kI;
            return pI[0] /= eI, pI[1] /= eI, pI[2] /= eI, pI
          }((II => bI.v.viewProj(gI.apiView, 0, II)), JI, iI, ip), 128, pp, rp) ? {
            pos: [pp[0], pp[1], pp[2]],
            normal: [rp[0], rp[1], rp[2]],
            name: (0, Jp.c)(wI)
          } : null
        }
      },
      Ep = {
        setBlockHighlight(II) {
          var JI;
          null === (JI = (0, EI.i)()) || void 0 === JI || JI.setBlockHighlight(II)
        }
      };
    var gp = iI(2692),
      wp = iI(44564),
      Mp = iI(44398),
      xp = iI(44568),
      kp = iI(2830),
      ep = iI(976);
    const Pp = {
        icon: ".EntireInventoryWrapper .InvenBodyRight .InvenItem .DrawnBlockIcon",
        fallbackRem: 4,
        asked: new Set
      },
      Dp = {
        icon: ".EntireInventoryWrapper .LazyLoadedItemWrapper .InvenItem .DrawnBlockIcon",
        fallbackRem: .9 * Pp.fallbackRem,
        asked: new Set
      },
      Lp = 2e3,
      Xp = 4;
    let Hp = [],
      qp = !1,
      hp = !1,
      Zp = !1;
    const Kp = new Set,
      yp = [];
    let cp = 0,
      np = null;

    function Cp() {
      return qp && (0, wp.h)()
    }

    function Fp() {
      let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : pI.gameBridge.latest("inventory");
      if (Zp && !hp) {
        for (const iI of II.player) {
          var JI;
          if (null !== iI) Np(null !== (JI = iI.icon) && void 0 !== JI ? JI : iI.name, Pp)
        }
        for (const II of [...bI.K, ...Hp]) Np(II, Dp);
        Vp()
      }
    }

    function Np(II, JI) {
      JI.asked.has(II) || Kp.has(II) || ("model" === pI.gameBridge.lookup("itemIcon", II).kind ? (JI.asked.add(II), yp.push({
        name: II,
        slot: JI
      })) : Kp.add(II))
    }

    function Ap(II) {
      Hp = II, Fp()
    }

    function Vp() {
      !Zp || hp || null !== np || 0 === yp.length || cp >= Xp || (np = (0, ep.b)((() => {
        np = null;
        const II = yp.shift();
        void 0 !== II && Zp && (cp++, async function(II, JI) {
          var iI, rI;
          if (await (0, wp.o)(), !Zp) return void JI.asked.delete(II);
          if (!(0, wp.h)()) return void(hp = !0);
          const mI = window.devicePixelRatio,
            EI = null !== (iI = null === (rI = document.querySelector(JI.icon)) || void 0 === rI ? void 0 : rI.getBoundingClientRect().width) && void 0 !== iI ? iI : 0,
            gI = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16,
            wI = Math.round((EI > 0 ? EI : JI.fallbackRem * gI) * mI);
          try {
            await pI.gameBridge.query("blockIcon", {
              name: II,
              size: wI,
              lineWidth: (0, kp.e)(mI)
            }) || JI.asked.delete(II)
          } catch {
            JI.asked.delete(II)
          }
        }(II.name, II.slot).finally((() => {
          cp--, Vp()
        })), Vp())
      }), {
        timeoutMs: Lp
      }))
    }
    var bp = iI(41777),
      Wp = iI(44577),
      Gp = iI(44585),
      jp = iI(6334),
      op = iI(6337);
    let fp = null,
      sp = null;

    function tp(II) {
      const JI = II.startsWith(op.l),
        [iI, pI = iI, rI = iI] = (JI ? II.slice(op.l.length) : II).split(op.h);
      return {
        top: iI,
        left: pI,
        right: rI,
        half: JI
      }
    }

    function Sp(II) {
      const JI = null === fp ? void 0 : (0, jp.e)(II),
        iI = void 0 === JI ? 0 : fp.codes[JI];
      return 0 === iI ? void 0 : fp.pool[iI - 1]
    }
    var Tp = iI(6327);
    let dp = null,
      ap = null;
    let Op = null,
      Yp = null;

    function Rp(II) {
      var JI, iI;
      return null !== (JI = null === (iI = Yp) || void 0 === iI ? void 0 : iI.drawnBlockModelIconUrl(II)) && void 0 !== JI ? JI : null
    }
    var Qp = iI(41741),
      Up = iI(41764);
    const lp = "item:";
    let vp = null,
      zp = null,
      Bp = null,
      Ir = null,
      Jr = !1,
      ir = !1;

    function pr() {
      return ir || (ir = !0, (Op ??= iI.e(4).then((() => iI(66633))).then((II => (Yp = II, !0)), (II => (console.warn("Block model icons failed to load, so model blocks show their flat sprite", II), !1))), Op).then((II => {
        II && (0, gp.e)()
      }))), Bp ??= Promise.all([(0, Tp.g)(), (sp ??= iI.e(1).then((() => iI(66620))).then((II => {
        let {
          BLOCK_FACE_RUNS: JI,
          BLOCK_FACES: iI,
          MAX_FACE_ITEM_ID: pI
        } = II;
        fp = {
          codes: (0, op.w)(JI, pI + 1),
          pool: iI.split(op.r).map(tp)
        }
      }), (II => {
        throw sp = null, II
      })), sp), (0, Up.d)(), iI.e(292).then((() => iI(39084)))]).then((II => {
        let [, , JI, iI] = II;
        JI.followBundledTextures(), vp = JI, zp = iI, (0, gp.e)()
      }), (II => {
        Bp = null, console.warn("[bloxd-wasm-client] the item icon tables did not load, so item icons stay blank", II)
      })), Bp
    }

    function rr(II) {
      var JI, iI;
      return null !== (JI = null === (iI = (0, Qp.j)()) || void 0 === iI ? void 0 : iI.textureUrl(II)) && void 0 !== JI ? JI : vp.itemSpriteUrl(II)
    }

    function mr(II) {
      var JI, iI;
      return null !== (JI = null === (iI = (0, Qp.j)()) || void 0 === iI ? void 0 : iI.textureUrl(II)) && void 0 !== JI ? JI : vp.blockTextureUrl(II)
    }

    function Er(II) {
      var JI;
      return null !== (JI = (0, Tp.e)(II)) && void 0 !== JI ? JI : II
    }

    function gr(II) {
      const JI = (0, Qp.j)();
      return null !== JI && (null !== JI.textureUrl(Er(II)) || function(II) {
        var JI, iI;
        return null !== (JI = null === (iI = Yp) || void 0 === iI ? void 0 : iI.blockModelIconModels(II)) && void 0 !== JI ? JI : [II]
      }(II).some((II => null !== JI.modelUrl(II))))
    }

    function wr(II, JI) {
      var iI, pI, rI;
      return null !== (iI = null !== (pI = null !== (rI = mr(II)) && void 0 !== rI ? rI : null === JI || void 0 === JI ? void 0 : JI.rotated[II]) && void 0 !== pI ? pI : null === JI || void 0 === JI ? void 0 : JI.animated[II]) && void 0 !== iI ? iI : vp.notFoundUrl()
    }

    function Mr(II) {
      return void 0 !== (0, jp.e)(II) ? II : /^[1-9][0-9]*$/.test(II) ? (0, jp.f)(Number(II)) : void 0
    }

    function ur(II) {
      var JI;
      if (II.startsWith(lp)) {
        var iI;
        const JI = (0, Tp.e)(II.slice(5));
        return null !== (iI = void 0 === JI ? null : rr(JI)) && void 0 !== iI ? iI : vp.notFoundUrl()
      }
      return null !== (JI = vp.particleUrl(II)) && void 0 !== JI ? JI : vp.notFoundUrl()
    }

    function xr(II, JI) {
      return "StairsBlock" === II ? II : JI ? "SlabBlock" : "CubeBlock"
    }
    const kr = {
        async blockIcon(II) {
          var JI;
          let {
            name: pI,
            size: rI,
            lineWidth: mI
          } = II;
          await pr();
          const EI = null !== (JI = Mr(pI)) && void 0 !== JI ? JI : pI,
            gI = function(II, JI, iI) {
              return null !== Yp && Yp.hasBlockModelIcon(II) ? Yp.getBlockModelIconUrl(II, JI, iI) : null
            }(EI, rI, mI);
          if (null !== gI) return gI;
          const wI = Sp(EI),
            MI = (0, jp.e)(EI),
            uI = void 0 === MI || null === zp ? void 0 : zp.itemTypeNameOf(MI);
          if (null === vp || void 0 === wI) return "";
          const xI = [wI.top, wI.left, wI.right].some((II => null === mr(II))),
            kI = xI ? await (Ir ??= iI.e(10).then((() => iI(39517))).then((II => (Jr && (Jr = !1, (0, gp.e)()), {
              rotated: II.rotatedBlockTextures,
              animated: II.animatedBlockTextures
            })), (II => (Ir = null, Jr = !0, console.warn("[bloxd-wasm-client] the built block atlas did not load, so some block icons stay blank", II), null))), Ir) : null;
          if (xI && null === kI) return "";
          const eI = {
              top: wr(wI.top, kI),
              left: wr(wI.left, kI),
              right: wr(wI.right, kI),
              itemType: xr(uI, wI.half)
            },
            PI = (0, Qp.f)(),
            DI = 0 === PI ? EI : `${EI}#${PI}`;
          return (await (dp ??= iI.e(2).then((() => iI(66628))).then((II => (ap = II, II)), (II => {
            throw dp = null, II
          })), dp)).drawBlockIconUrl(DI, rI, mI, (() => eI))
        }
      },
      er = {
        itemIcon: function(II) {
          var JI, iI, rI, mI;
          if (null === vp) return pr(), pI.DEFAULT_CLIENT_PAGE_SOURCES.lookups.itemIcon(II);
          if ((0, Wp.i)(II)) return {
            kind: "icon",
            url: null !== (iI = null !== (rI = null === (mI = (0, Qp.j)()) || void 0 === mI ? void 0 : mI.textureUrl(II)) && void 0 !== rI ? rI : vp.ingameIconUrl(II)) && void 0 !== iI ? iI : vp.notFoundUrl()
          };
          if (II.startsWith(Wp.e)) return {
            kind: "icon",
            url: ur(II.slice(Wp.e.length))
          };
          if (0 === (0, jp.h)()) return (0, Gp.b)(), pI.DEFAULT_CLIENT_PAGE_SOURCES.lookups.itemIcon(II);
          const EI = null !== (JI = Mr(II)) && void 0 !== JI ? JI : II,
            gI = (0, jp.e)(EI),
            wI = void 0 === gI ? void 0 : zp.itemTypeNameOf(gI);
          if (void 0 !== Sp(EI)) return {
            kind: "drawnBlock"
          };
          const MI = function(II) {
            var JI;
            return null !== (JI = rr(Er(II))) && void 0 !== JI ? JI : vp.notFoundUrl()
          }(EI);
          if (function(II) {
              return null !== Yp && Yp.hasBlockModelIcon(II)
            }(EI) && !gr(EI)) return {
            kind: "model",
            url: MI,
            drawn: Rp(EI)
          };
          if ("Gun" === wI) return {
            kind: "gun",
            url: MI
          };
          if (void 0 !== gI && "GrayscaleArmour" === zp.itemTypeOf(gI) || Object.hasOwn(bp.c, EI)) {
            var uI;
            const JI = null !== (uI = (0, bp.e)(II)) && void 0 !== uI ? uI : (0, bp.e)(EI);
            if (JI) return {
              kind: "item",
              url: MI,
              tint: JI
            }
          }
          return {
            kind: "item",
            url: MI
          }
        },
        hasIcon: function(II) {
          return void 0 !== Mr(II) || (0, Wp.i)(II) || II.startsWith(Wp.e)
        },
        isItemName: function(II) {
          return void 0 !== Mr(II)
        }
      };

    function Pr() {
      (0, pI.installPageSources)({
        commands: {
          ...pI.DEFAULT_CLIENT_PAGE_SOURCES.commands,
          setChunkAddDistance: Mp.m,
          prewarmCreativeIcons: Ap
        },
        queries: kr,
        lookups: {
          ...pI.DEFAULT_CLIENT_PAGE_SOURCES.lookups,
          ...er,
          iK: Mp.e,
          drawCallStats: xp.h,
          iconsDrawAhead: Cp
        }
      }), (0, gp.e)(), pr(), (0, aJ.isWebKit)() || (0, wp.o)(), qp || (qp = !0, xI.p.subscribe("gameJoined", (() => {
        var II;
        Zp = !1, null === (II = np) || void 0 === II || II(), np = null;
        for (const {
            name: JI,
            slot: iI
          }
          of yp.splice(0)) iI.asked.delete(JI)
      })), xI.p.subscribe("gamePlayable", (() => {
        Zp = !0, Fp()
      })), pI.gameBridge.subscribe("inventory", Fp), pI.gameBridge.subscribe("itemIconsVersion", (() => {
        Kp.clear(), Fp()
      })))
    }
    var Dr = iI(773),
      Lr = iI(44588);

    function Xr(II) {
      return II.map(Math.floor).join(" ")
    }

    function Hr(II) {
      return null === II.amount || 1 === II.amount ? II.name : `${II.amount} ${II.name}`
    }
    var qr = iI(44250);

    function hr(II) {
      var JI, iI, pI;
      if (!II) return qr.d;
      const rI = II.playerFeet();
      if (!rI) return "The player isn't in the world yet, so nothing in it can be seen.";
      const {
        slots: mI,
        heldSlot: EI
      } = II.inventory();
      return function(II) {
        const JI = [];
        null !== II.game && JI.push(`Game: ${II.game}.`);
        const iI = null === II.health ? "" : `, health ${Math.round(II.health)}${null===II.maxHealth?"":` of ${Math.round(II.maxHealth)}`}`;
        JI.push(`The player (the creator) stands at ${Xr(II.position)}${iI}, ${II.creative?"in":"not in"} creative mode.`);
        const pI = II.slots[II.heldSlot];
        JI.push(pI ? `Holding (slot ${II.heldSlot}): ${Hr(pI)}.` : `Holding nothing (slot ${II.heldSlot} is empty).`);
        const rI = II.slots.flatMap(((II, JI) => II ? [`slot ${JI}: ${Hr(II)}`] : []));
        JI.push(rI.length > 0 ? `Inventory: ${rI.join(", ")}.` : "Inventory: empty.");
        const mI = JI => Math.hypot(JI.position[0] - II.position[0], JI.position[1] - II.position[1], JI.position[2] - II.position[2]),
          EI = [...II.nearby].sort(((II, JI) => mI(II) - mI(JI)));
        if (0 === EI.length) JI.push("No other players or mobs are near enough to see.");
        else {
          JI.push("Near them, nearest first:");
          for (const II of EI.slice(0, 20)) {
            const iI = "player" === II.kind ? `player "${II.name||"?"}"` : II.name && II.name !== II.kind ? `${II.kind} "${II.name}"` : II.kind,
              pI = Math.round(mI(II));
            JI.push(`- ${iI} at ${Xr(II.position)}, ${pI} block${1===pI?"":"s"} away`)
          }
          EI.length > 20 && JI.push(`- and ${EI.length-20} more further away`)
        }
        return II.droppedItems > 0 && JI.push(`${II.droppedItems} dropped item${1===II.droppedItems?" is":"s are"} on the ground nearby.`), JI.join("\n")
      }({
        game: null !== (JI = (0, UJ.c)().gameNameWithVariation) && void 0 !== JI ? JI : null,
        position: rI,
        health: null !== (iI = MI.d.get("_health")) && void 0 !== iI ? iI : null,
        maxHealth: null !== (pI = MI.d.get("_totalMaxHealth")) && void 0 !== pI ? pI : null,
        creative: !0 === MI.d.get("creative"),
        heldSlot: EI,
        slots: mI,
        nearby: II.nearby(),
        droppedItems: II.droppedItems()
      })
    }

    function Zr(II) {
      if (null === II || void 0 === II || !II.isCoreRunning) return null;
      const {
        api: JI,
        chunks: iI,
        items: pI,
        tables: rI
      } = II;
      return {
        playerFeet() {
          const II = JI.wZ(JI.localId);
          return null !== II && void 0 !== II && II.every(Number.isFinite) ? II : null
        },
        chunkBlocks: II => iI.isLoaded(II[0], II[1], II[2]) ? (II, JI, pI) => iI.XE(II, JI, pI) : null,
        blockName: II => rI.nameOfId(II),
        inventory: () => ({
          slots: pI.playerItems().map((II => II ? {
            name: II.name,
            amount: II.amount
          } : null)),
          heldSlot: pI.selectedSlot
        }),
        nearby() {
          const iI = [];
          for (let rI = 0; rI < JI.idStr.length; rI++) {
            var pI;
            const mI = JI.idStr[rI],
              EI = JI.serverIds[rI],
              gI = JI.kinds[rI];
            if (null === mI || JI.isLocal(EI) || gI >>> bI.d !== bI.t.Lifeform) continue;
            const wI = JI.wZ(EI),
              MI = Dr.g[gI & bI.g];
            wI && void 0 !== MI && iI.push({
              kind: "Player" === MI ? "player" : MI,
              name: null !== (pI = II.clientApi.getEntityName(mI)) && void 0 !== pI ? pI : null,
              position: wI
            })
          }
          return iI
        },
        droppedItems() {
          let II = 0;
          for (let iI = 0; iI < JI.idStr.length; iI++) null !== JI.idStr[iI] && JI.kinds[iI] >>> bI.d === bI.t.Item && II++;
          return II
        }
      }
    }
    const Kr = {
        worldCodeAiChunk: II => Promise.resolve(function(II, JI) {
          if (!II) return qr.b;
          const iI = II.playerFeet();
          if (!iI) return "The player isn't in the world yet, so no blocks can be seen.";
          const pI = VI.g.Fx,
            rI = (0, Lr.h)(null !== JI && void 0 !== JI ? JI : iI, pI),
            mI = II.chunkBlocks(rI);
          return mI ? (0, Lr.d)(rI, pI, ((JI, iI, pI) => {
            const rI = mI(JI, iI, pI);
            return 0 === rI ? null : II.blockName(rI).split("|")[0]
          }), iI) : `The chunk from ${rI.join(" ")} isn't loaded: only chunks near the player are. The player's feet are at ${iI.map(Math.floor).join(" ")}.`
        }(Zr((0, EI.i)()), II)),
        worldCodeAiGameState: () => Promise.resolve(hr(Zr((0, EI.i)())))
      },
      yr = function(II) {
        const JI = ji(),
          pI = ji(),
          rI = new Set,
          mI = new Set,
          EI = () => {
            var JI, iI;
            return null !== (JI = null === (iI = II.runtime()) || void 0 === iI ? void 0 : iI.currentViewer) && void 0 !== JI ? JI : null
          };
        let gI = null,
          wI = null;
        const MI = (II, JI) => ({
            current: II,
            watch(iI) {
              let pI = II();
              return JI.add((() => {
                const JI = II();
                JI !== pI && (pI = JI, iI(JI))
              }))
            }
          }),
          uI = II => ({
            watch: JI => (II.add(JI), () => {
              II.delete(JI)
            })
          }),
          eI = II => {
            const JI = EI(),
              iI = null === JI || void 0 === JI ? void 0 : JI.view;
            JI && iI && JI.seek(Math.max(0, Math.min(iI.totalTicks - 1, iI.Tx + II * KI.Fd)))
          },
          PI = {
            replay: MI((() => {
              var II;
              const JI = EI(),
                iI = null !== (II = null === JI || void 0 === JI ? void 0 : JI.view) && void 0 !== II ? II : null;
              return null === JI || null === iI || iI.state === KI.vd.None ? (gI = null, null) : (gI = (0, kI.k)(gI, {
                id: JI.id,
                Tx: iI.Tx,
                totalTicks: iI.totalTicks,
                Zk: KI.Fd,
                playing: iI.state === KI.vd.Playing,
                speed: iI.speed,
                cameraMode: iI.cameraMode,
                freecam: "freecam" === iI.cameraMode
              }), gI)
            }), JI),
            replayEdits: MI((() => {
              var II;
              const JI = EI(),
                iI = null !== (II = null === JI || void 0 === JI ? void 0 : JI.view) && void 0 !== II ? II : null;
              return null === JI || null === iI || iI.state === KI.vd.None ? (wI = null, null) : (wI = (0, kI.k)(wI, {
                cameraKeyframes: [...JI.keyframes],
                playbackMark: iI.mark,
                fileName: JI.fileName,
                unsavedChanges: JI.unsavedChanges,
                suggestSaveAs: JI.suggestSaveAs
              }), wI)
            }), JI),
            replayRecorder: MI((() => {
              var JI, iI;
              return null !== (JI = null === (iI = II.runtime()) || void 0 === iI ? void 0 : iI.recorder.current) && void 0 !== JI ? JI : bi.c.states.replayRecorder.current()
            }), pI),
            replayVideoExporting: {
              current: Ai.d,
              watch: II => (0, xI.r)("replayViewer|videoExportChanged", (() => {
                II((0, Ai.d)())
              }))
            }
          },
          DI = {
            replayUiActionRequested: uI(mI),
            replayViewerRequested: uI(rI)
          },
          LI = II => {
            for (const JI of rI) JI(II)
          },
          XI = () => {
            var pI;
            !0 === (null === (pI = EI()) || void 0 === pI ? void 0 : pI.isOpen) && Promise.all([iI.e(137), iI.e(96)]).then((() => iI(66608))).then((iI => {
              let {
                startWasmReplayVideoExport: pI
              } = iI;
              return pI({
                viewer: EI,
                canvas: () => {
                  var JI, iI;
                  return null !== (JI = null === (iI = II.canvas) || void 0 === iI ? void 0 : iI.call(II)) && void 0 !== JI ? JI : null
                },
                watchViewer: JI.add,
                requestViewer: LI
              })
            }), (II => {
              console.error("Couldn't load the video export", II), Di.NotificationProvider.showAlertPopup({
                title: "Video export failed",
                subtitle: "Check your connection, then try again."
              })
            })).catch((II => {
              console.error("The video export failed", II)
            }))
          },
          HI = {
            replayAction(II) {
              if ((0, Ai.d)()) return;
              const JI = EI();
              switch (II) {
                case "replaySkipBack":
                  eI(-1);
                  break;
                case "replaySkipForward":
                  eI(1);
                  break;
                case "replaySpeedUp":
                case "replaySpeedDown":
                  null !== JI && void 0 !== JI && JI.view && JI.setSpeed((0, Ni.k)(JI.view.speed, "replaySpeedUp" === II ? "up" : "down"));
                  break;
                case "replayRecordKeyframe":
                  null === JI || void 0 === JI || JI.addKeyframe()
              }
            },
            setReplayPlaying(II) {
              var JI, iI;
              (0, Ai.d)() || (II ? null === (JI = EI()) || void 0 === JI || JI.play() : null === (iI = EI()) || void 0 === iI || iI.pause())
            },
            seekReplay(II) {
              var JI;
              let {
                Tx: iI,
                ignorePlaybackMark: pI
              } = II;
              null === (JI = EI()) || void 0 === JI || JI.seek(iI, null !== pI && void 0 !== pI && pI)
            },
            setReplayCameraMode(II) {
              var JI;
              null === (JI = EI()) || void 0 === JI || JI.setCameraMode(II)
            },
            syncReplayCameraMode() {},
            setReplayCameraKeyframe(II) {
              var JI;
              null === (JI = EI()) || void 0 === JI || JI.setKeyframe(II)
            },
            moveReplayCameraKeyframe(II) {
              var JI;
              let {
                from: iI,
                to: pI
              } = II;
              null === (JI = EI()) || void 0 === JI || JI.moveKeyframe(iI, pI)
            },
            deleteReplayCameraKeyframes(II) {
              var JI;
              let {
                start: iI,
                end: pI
              } = II;
              null === (JI = EI()) || void 0 === JI || JI.deleteKeyframes(iI, pI)
            },
            setReplayPlaybackMark(II) {
              var JI;
              null === (JI = EI()) || void 0 === JI || JI.setMark(II)
            },
            cropReplay(II) {
              var JI, iI;
              let {
                start: pI,
                end: rI
              } = II;
              return !(0, Ai.d)() && (null !== (JI = null === (iI = EI()) || void 0 === iI ? void 0 : iI.crop(pI, rI)) && void 0 !== JI && JI)
            },
            holdReplayForShaderPackFailure(II) {
              const JI = EI();
              JI && (JI.holdForShaderPackFailure(), function(II) {
                Promise.resolve().then((() => iI(5802))).then((JI => {
                  let {
                    shaderPackPage: iI
                  } = JI;
                  iI.block(II)
                })).catch((II => {
                  console.warn("[bloxd-wasm-client] the shader pack could not be blocked", II)
                }))
              }(II))
            },
            exportReplayVideo() {
              XI()
            },
            toggleRecording() {
              var JI;
              null === (JI = II.runtime()) || void 0 === JI || JI.recorder.toggleRecording()
            },
            saveClip() {
              var JI;
              null === (JI = II.runtime()) || void 0 === JI || JI.recorder.saveClip()
            },
            setRecorderPrefs(JI) {
              var iI;
              let {
                clipping: pI,
                clipSeconds: rI
              } = JI;
              null === (iI = II.runtime()) || void 0 === iI || iI.recorder.setPrefs(pI, rI)
            },
            setReplayViewerOpen(JI) {
              var iI;
              (0, FJ.i)(JI) && (null === (iI = II.runtime()) || void 0 === iI || iI.recorder.viewerShown(JI))
            },
            recordFlyingMiddleText(JI) {
              var iI;
              let {
                content: pI,
                pI: rI,
                angle: mI,
                rI: EI
              } = JI;
              null === (iI = II.runtime()) || void 0 === iI || iI.recorder.recordFlyingText(JSON.stringify(pI), rI, mI, EI)
            },
            dragReplayCamera(JI) {
              var iI;
              let {
                dx: pI,
                dy: rI
              } = JI;
              null === (iI = II.freecam()) || void 0 === iI || iI.drag(pI, rI)
            },
            moveReplayFreecam(JI) {
              var iI;
              null === (iI = II.freecam()) || void 0 === iI || iI.move(JI)
            },
            holdReplayFreecamVertical(JI) {
              var iI;
              let {
                action: pI,
                held: rI
              } = JI;
              null === (iI = II.freecam()) || void 0 === iI || iI.holdVertical(pI, rI)
            }
          },
          qI = II => {
            var JI;
            const iI = EI(),
              pI = null !== (JI = null === iI || void 0 === iI ? void 0 : iI.view) && void 0 !== JI ? JI : null;
            Wi.has(II) ? (II => {
              for (const JI of mI) JI(II)
            })(II) : Gi.has(II) ? HI.replayAction(II) : "replayPlayPause" === II ? iI && pI && pI.state !== KI.vd.None && HI.setReplayPlaying(pI.state !== KI.vd.Playing) : "replayChangeCameraMode" === II ? null === iI || void 0 === iI || iI.cycleCameraMode() : "replayExit" === II ? !0 === (null === iI || void 0 === iI ? void 0 : iI.inPlayback) && (0, UJ.l)((0, Vi.d)()) : "replayExportVideo" === II && XI()
          };
        let hI = !1;
        return {
          states: PI,
          events: DI,
          commands: HI,
          lookups: {
            replayCamera() {
              var JI, iI, pI;
              return !0 !== (null === (JI = EI()) || void 0 === JI ? void 0 : JI.isOpen) ? null : null !== (iI = null === (pI = II.cameraView) || void 0 === pI ? void 0 : pI.call(II)) && void 0 !== iI ? iI : null
            },
            leaveGameReloadsPage() {
              var II;
              return !0 === (null === (II = EI()) || void 0 === II ? void 0 : II.inPlayback)
            }
          },
          feed: {
            viewerChanged: () => {
              var II;
              const iI = !0 === (null === (II = EI()) || void 0 === II ? void 0 : II.inPlayback);
              iI !== hI && (hI = iI, xI.p.Mx("connectedGameChanged")), JI.fire()
            },
            recorderChanged: pI.fire,
            keyDown: II => {
              var JI;
              switch (II) {
                case "recordGame":
                  return void HI.toggleRecording();
                case "recordClip":
                  return void((0, FJ.e)() || HI.saveClip())
              }(0, Ai.d)() || ("replayViewerOpen" !== II ? II.startsWith("replay") && ((0, FJ.e)() || !0 === (null === (JI = EI()) || void 0 === JI ? void 0 : JI.inPlayback)) && qI(II) : LI("toggle"))
            }
          }
        }
      }({
        runtime: rI.k,
        cameraView: () => {
          var II;
          const JI = null === (II = (0, EI.i)()) || void 0 === II ? void 0 : II.renderFrame;
          if (!JI) return null;
          const [iI, pI, rI] = JI.cameraPosition, [mI, gI, wI] = JI.cameraDirection;
          return {
            position: [iI, pI, rI],
            direction: [mI, gI, wI]
          }
        },
        canvas: () => {
          var II, JI, iI;
          return null !== (II = null === (JI = (iI = (0, mI.J)()).canvas) || void 0 === JI ? void 0 : JI.call(iI)) && void 0 !== II ? II : null
        },
        freecam: rI.i
      }),
      cr = {
        states: {
          ...qJ,
          ...cJ.i,
          ...yr.states,
          ...si,
          ...BI
        },
        events: {
          ...hJ,
          ...FI,
          ...cJ.e,
          ...sI.d,
          ...Ip.j,
          ...yr.events,
          ...ti,
          ...fI.f
        },
        commands: {
          ...oI,
          ...KJ,
          ...AI,
          ...cJ.d,
          ...qi,
          ...Bi,
          ...fI.c,
          ...zJ,
          ...yr.commands,
          ...Qi,
          ...IJ,
          ...Ep,
          ...nJ
        },
        queries: {
          ...cJ.f,
          ...Kr
        },
        lookups: {
          ...yJ,
          ...RI,
          ...Ip.m,
          ...yr.lookups,
          ...jI,
          ...Fi,
          ...mp,
          ...JJ
        }
      };

    function nr() {
      (0, gI.f)(CI.j), (0, rI.o)(yr.feed), (0, sI.e)(), Ki(), Ui || (Ui = !0, (0, CI.g)(dI.t, (II => {
        const JI = (0, OI.f)(dI.t, II);
        (0, OI.b)(JI) && xI.p.Mx("showShopFromServer", {
          toggle: JI.rE,
          mE: JI.mE
        }, !0)
      })), (0, CI.g)(ZI.lc.OverShopInfo, (II => {
        const JI = (0, OI.g)(II);
        (0, OI.b)(JI) && xI.p.Mx("overShopInfo", JI.info, !0)
      })), (0, CI.g)(ZI.lc.ShowShopTutorial, (() => {
        xI.p.Mx("showShopTutorial", null, !0)
      }))), Oi || (Oi = !0, (0, CI.c)((() => {
        var II;
        (0, Si.resetLeaveEvents)(), null === (II = Yi) || void 0 === II || II(), Yi = (0, CI.b)() ? (0, di.onVisitSessionGameServerConnected)(CI.b) : null, (0, CI.b)() || xI.p.IH()
      })), (0, CI.g)(ZI.lc.SetCookie, (II => {
        const JI = (0, OI.g)(II),
          iI = (0, UJ.c)().gameNameWithVariation;
        (0, OI.b)(JI) && "string" === typeof JI.key && null !== iI && (0, Ti.setCookie)(iI, JI.key, JI.value)
      })), (0, CI.g)(ZI.lc.LeaveValues, (II => {
        const JI = (0, OI.g)(II);
        if ((0, OI.b)(JI) && "string" === typeof JI.leaveEventType) {
          const {
            leaveEventType: II,
            category: iI,
            subCategory: pI,
            value: rI
          } = JI;
          (0, Si.updateLeaveValue)({
            leaveEventType: II,
            category: iI,
            subCategory: pI,
            value: rI
          })
        }
      })), (0, CI.g)(ZI.lc.CustomAnalyticsEvent, (II => {
        const JI = (0, OI.g)(II);
        if ((0, OI.b)(JI) && "string" === typeof JI.cat1) {
          const {
            cat1: II,
            cat2: iI,
            cat3: pI,
            value: rI
          } = JI;
          (0, Si.logCustomAnalyticsEvent)({
            cat1: II,
            cat2: iI,
            cat3: pI,
            value: rI
          })
        }
      })), (0, CI.g)(ZI.lc.ProgressionEvent, (II => {
        const JI = (0, OI.g)(II);
        if ((0, OI.b)(JI)) {
          const {
            type: II,
            location1: iI,
            location2: pI,
            location3: rI,
            score: mI
          } = JI;
          (0, Si.logProgressionEvent)({
            type: II,
            location1: iI,
            location2: pI,
            location3: rI,
            score: mI
          })
        }
      })), (0, CI.g)(ZI.lc.ResourceEvent, (II => {
        const JI = (0, OI.g)(II);
        if ((0, OI.b)(JI)) {
          const {
            type: II,
            resourceType: iI,
            amount: pI,
            category: rI,
            itemName: mI
          } = JI;
          (0, Si.logResourceEvent)({
            type: II,
            resourceType: iI,
            amount: pI,
            category: rI,
            itemName: mI
          })
        }
      })), (0, CI.g)(ZI.lc.LeaderboardResponse, (II => {
        const JI = (0, OI.g)(II);
        if ((0, OI.b)(JI)) {
          const {
            category: II,
            timeframe: iI,
            seeTop: pI,
            data: rI
          } = JI;
          xI.p.Mx("leaderboardResponse", {
            category: II,
            timeframe: iI,
            seeTop: pI,
            data: rI
          })
        }
      })), (0, CI.g)(dI.A, (II => {
        const JI = (0, OI.f)(dI.A, II);
        "string" === typeof JI && (0, ai.b)(II.conn, JI)
      })), (0, CI.g)(dI.E, (II => {
        const JI = (0, OI.f)(dI.E, II);
        "string" === typeof JI && console.error(`[logErrorToConsole]: ${JI}`)
      }))), UI(), (0, Ip.e)(), vJ || (vJ = !0, (0, CI.g)(dI.h, (II => {
        const JI = (0, OI.f)(dI.h, II);
        void 0 !== JI && (0, lJ.l)(JI)
      }))), wi(), SJ(), rJ || (rJ = !0, (0, mI.t)(mJ)), pI.gameBridge.attach(cr), Pr()
    }
  },
  41764: (II, JI, iI) => {
    iI.d(JI, {
      c: () => EI,
      d: () => gI
    });
    var pI = iI(41769);
    let rI = null,
      mI = null;

    function EI() {
      return rI ??= iI.e(89).then((() => iI(46280))).catch((II => {
        throw rI = null, II
      })), rI
    }

    function gI() {
      return mI ??= Promise.all([EI(), (0, pI.i)()]).then((II => {
        let [JI] = II;
        return JI
      }), (II => {
        throw mI = null, II
      })), mI
    }
  },
  41625: (II, JI, iI) => {
    iI.d(JI, {
      d: () => rI
    });
    const pI = {
      wait: function(II) {
        return new Promise((JI => {
          setTimeout(JI, II)
        }))
      },
      stallMs: 2e4
    };
    class rI {
      constructor(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : pI;
        this.url = II, this.options = JI, this.timing = iI, this.fetched = null, this.fetchAbort = null, this.scriptUrl = void 0, this.scriptUrl = II
      }
      ready() {
        if (null === this.fetched) {
          const II = new AbortController;
          this.fetchAbort = II, this.fetched = this.fetchWithRetries(II.signal).then((JI => (this.fetchAbort === II && (this.fetchAbort = null), JI)))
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
      async fetchWithRetries(II) {
        for (let JI = 0;; JI++) {
          const iI = new URL(this.url);
          if (JI > 0 && iI.searchParams.set("cache-bust", `${Date.now()}-${JI}`), await this.fetchWhole(iI, II)) return this.scriptUrl = iI, !0;
          if (JI >= 3 || II.aborted) return !1;
          if (await this.timing.wait(500 * 2 ** JI), II.aborted) return !1
        }
      }
      async fetchWhole(II, JI) {
        const iI = new AbortController;
        let pI;
        const rI = () => {
            clearTimeout(pI), pI = setTimeout((() => {
              iI.abort()
            }), this.timing.stallMs)
          },
          mI = () => {
            iI.abort()
          };
        JI.addEventListener("abort", mI, {
          once: !0
        }), rI();
        try {
          var EI;
          const JI = await fetch(II, {
            signal: iI.signal
          });
          if (!JI.ok) return !1;
          const pI = null === (EI = JI.body) || void 0 === EI ? void 0 : EI.getReader();
          if (!pI) return !1;
          for (;;) {
            const {
              done: II
            } = await pI.read();
            if (II) return !0;
            rI()
          }
        } catch {
          return !1
        } finally {
          clearTimeout(pI), JI.removeEventListener("abort", mI)
        }
      }
    }
  },
  41777: (II, JI, iI) => {
    function pI(II) {
      let JI = mI[II];
      const iI = II.split(" ");
      if (iI.splice(iI.length - 2, 2), iI.length > 0) {
        const II = iI.join(" "),
          pI = rI[II];
        pI && (JI = pI)
      }
      return JI
    }
    iI.d(JI, {
      c: () => mI,
      e: () => pI
    });
    const rI = {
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
      mI = {
        "Wood Helmet": [163, 120, 69],
        "Wood Chestplate": [163, 120, 69],
        "Wood Leggings": [163, 120, 69],
        "Wood Boots": [163, 120, 69],
        "Wood Gauntlets": [163, 120, 69]
      }
  },
  43125: (II, JI, iI) => {
    iI.d(JI, {
      c: () => pI
    });
    const pI = {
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
  39107: (II, JI, iI) => {
    iI.d(JI, {
      d: () => pI,
      g: () => rI
    });
    const pI = "bedwarsQuickBuy",
      rI = ["damage", "protection", "generator"]
  },
  7895: (II, JI, iI) => {
    iI.d(JI, {
      e: () => pI
    });
    const pI = ["Damage", "Damage Reduction", "Speed", "VoidJump", "Fist", "Frozen", "Hydrated", "Invisible", "Jump Boost", "Poisoned", "Slowness", "Weakness", "Health Regen", "Healing Pulse", "Haste", "Double Jump", "Heat Resistance", "Gliding", "Boating", "Obsidian Boating", "Riding", "Bunny Hop", "FallDamage", "Feather Falling", "Thief", "X-Ray Vision", "Mining Yield", "Brain Rot", "Rested Damage", "Rested Haste", "Rested Speed", "Rested Farming Yield", "Rested Aura", "Blindness", "Pickpocketer", "Lifesteal", "Bounciness", "Air Walk", "Wall Climbing", "Thorns", "Poopy", "Glowing", "Night Vision", "Irradiated", "Draugr Knight Head", "Draugr Warper Head", "Magma Golem Head", "Mystery Fish", "Damage Enchantment", "Critical Damage Enchantment", "Attack Speed Enchantment", "Protection Enchantment", "Health Enchantment", "Health Regen Enchantment", "Stomp Damage Enchantment", "Knockback Resist Enchantment", "Arrow Speed Enchantment", "Arrow Damage Enchantment", "Quick Charge Enchantment", "Break Speed Enchantment", "Momentum Enchantment", "Mining Yield Enchantment", "Farming Yield Enchantment", "Mining Aura Enchantment", "Digging Aura Enchantment", "Lumber Aura Enchantment", "Farming Aura Enchantment", "Vertical Knockback Enchantment", "Horizontal Knockback Enchantment", "Firecracker Cooldown Enchantment", "Firecracker Boost Enchantment", "Gliding Speed Enchantment", "Self Yield", "Friends", "Riding Speed", "Feed Aura", "Double Poop", "Mob Slayer", "Rainbow Wool", "Pack Leader", "Max Health", "Poison Claws", "Mob Yield", "Antlers Bonus", "Health", "HealthShield", "Cross", "Friendship", "Dotted Friendship", "Hunger", "Empty Hunger", "Pixelated Heart", "Question Mark", "Trader Black", "Trader Blue", "Trader Piggy"]
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);