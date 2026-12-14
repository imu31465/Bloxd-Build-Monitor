export const id = 61;
export const ids = [61];
export const modules = {
  42231: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => GT,
      f: () => rT,
      j: () => yT
    });
    const dT = 6e3;

    function yT(TT, wT) {
      return [Math.floor(TT[0] / wT) * wT, Math.floor(TT[1] / wT) * wT, Math.floor(TT[2] / wT) * wT]
    }

    function rT(TT) {
      const wT = (null !== TT && void 0 !== TT ? TT : "").match(/-?\d+(?:\.\d+)?/g);
      return wT && wT.length >= 3 ? [Number(wT[0]), Number(wT[1]), Number(wT[2])] : null
    }

    function xT(TT, wT) {
      return TT === wT ? String(TT) : `${TT}-${wT}`
    }

    function YT(TT, wT, NT, dT) {
      const yT = [];
      let rT = new Map;
      for (let xT = TT[2]; xT < TT[2] + wT; xT++) {
        const YT = new Map;
        let GT = TT[0];
        for (; GT < TT[0] + wT;) {
          const yT = dT(GT, NT, xT);
          let oT = GT;
          for (; oT + 1 < TT[0] + wT && dT(oT + 1, NT, xT) === yT;) oT++;
          if (null !== yT) {
            const TT = `${GT} ${oT} ${yT}`,
              wT = rT.get(TT);
            wT ? (wT.z1 = xT, rT.delete(TT), YT.set(TT, wT)) : YT.set(TT, {
              x0: GT,
              x1: oT,
              z0: xT,
              z1: xT,
              name: yT
            })
          }
          GT = oT + 1
        }
        yT.push(...rT.values()), rT = YT
      }
      return yT.push(...rT.values()), yT.sort(((TT, wT) => TT.z0 - wT.z0 || TT.x0 - wT.x0)).map((TT => `x${xT(TT.x0,TT.x1)} z${xT(TT.z0,TT.z1)} ${TT.name}`))
    }

    function GT(TT, wT, NT, yT) {
      let rT = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : dT;
      const GT = [TT[0] + wT - 1, TT[1] + wT - 1, TT[2] + wT - 1],
        oT = null !== yT && yT.every(((wT, NT) => Math.floor(wT) >= TT[NT] && Math.floor(wT) <= GT[NT])),
        VT = [`The chunk from ${TT.join(" ")} to ${GT.join(" ")}. Each line is one layer (y), with boxes of one block: x from-to, z from-to, then the block. Air is left out.`];
      null !== yT && VT.push(`The player's feet are at ${yT.map(Math.floor).join(" ")}, ${oT?"in this chunk":"outside this chunk"}.`);
      const hT = [];
      for (let dT = TT[1]; dT <= GT[1]; dT++) {
        const yT = YT(TT, wT, dT, NT).join("; "),
          rT = hT[hT.length - 1];
        (null === rT || void 0 === rT ? void 0 : rT.boxes) === yT ? rT.to = dT : hT.push({
          from: dT,
          to: dT,
          boxes: yT
        })
      }
      const mT = hT.filter((TT => "" !== TT.boxes));
      0 === mT.length && VT.push("It is all air.");
      let WT = VT.join("\n").length;
      for (const dT of mT) {
        const TT = `y${xT(dT.from,dT.to)}: ${dT.boxes}`;
        if (WT += TT.length + 1, WT > rT) {
          VT.push(`Cut short: the layers from y${dT.from} up aren't shown, as there are too many blocks.`);
          break
        }
        VT.push(TT)
      }
      return VT.join("\n")
    }
  },
  11495: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => yT
    });
    var dT = NT(26);

    function yT() {
      return !dT.b.get("isTouchScreen") && null !== document.pointerLockElement
    }
  },
  42215: (TT, wT, NT) => {
    NT.d(wT, {
      c: () => yT,
      e: () => xT
    });
    var dT = NT(7281);
    const yT = "particle-",
      rT = new Set(dT.c);

    function xT(TT) {
      return rT.has(TT)
    }
  },
  40735: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => xT,
      e: () => rT,
      h: () => yT
    });
    const dT = [.25, .5, 1, 2, 4, 8, 16];

    function yT(TT, wT) {
      const NT = dT;
      let yT = NT.indexOf(TT);
      return -1 === yT && (yT = NT.findIndex((wT => wT >= TT)), -1 === yT && (yT = NT.length - 1)), "up" === wT ? NT[Math.min(yT + 1, NT.length - 1)] : NT[Math.max(yT - 1, 0)]
    }

    function rT(TT) {
      return TT <= dT[0]
    }

    function xT(TT) {
      return TT >= dT[dT.length - 1]
    }
  },
  11405: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => YT,
      f: () => rT,
      j: () => xT,
      l: () => GT
    });
    var dT = NT(2517);

    function yT() {
      var TT, wT;
      return null !== (TT = null === (wT = dT.b.get("_spectatorHud")) || void 0 === wT ? void 0 : wT.watchingId) && void 0 !== TT ? TT : null
    }

    function rT() {
      return null !== yT()
    }

    function xT(TT) {
      return function() {
        rT() || TT(...arguments)
      }
    }

    function YT(TT, wT) {
      if (null === TT || void 0 === TT) return !1;
      const NT = yT();
      return null === NT ? wT(TT) : `${TT}` === `${NT}`
    }

    function GT(TT) {
      let wT = yT();
      return dT.b.subscribe("_spectatorHud", (() => {
        const NT = yT();
        NT !== wT && (wT = NT, TT(NT))
      }))
    }
  },
  39731: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => YT,
      i: () => xT
    });
    var dT = NT(5833);
    let yT = null,
      rT = null;

    function xT() {
      return rT ??= NT.e(286).then((() => NT(39569))).then((TT => {
        let {
          ITEM_SPRITES: wT,
          ITEM_SPRITES_WITHOUT_FILE: NT,
          ITEM_FILES_WITHOUT_SPRITE: rT
        } = TT;
        yT = function(TT, wT, NT) {
          const yT = new Set,
            rT = (0, dT.s)(wT);
          let xT = 0;
          for (const [dT, YT] of TT.entries()) dT === rT[xT] ? xT++ : yT.add(YT);
          if ("" !== NT)
            for (const YT of NT.split(dT.n)) yT.add(YT);
          return yT
        }(wT.split(dT.n), NT, rT)
      }), (TT => {
        throw rT = null, TT
      })), rT
    }

    function YT(TT) {
      var wT, NT;
      return null !== (wT = null === (NT = yT) || void 0 === NT ? void 0 : NT.has(TT)) && void 0 !== wT && wT
    }
  },
  7230: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => MT,
      e: () => ST
    });
    var dT = NT(1687),
      yT = NT(32);
    var rT = NT(433);
    var xT = NT(727);
    var YT = NT(4046),
      GT = NT(7235),
      oT = NT(7255),
      VT = NT(7264);
    class hT {
      constructor(TT, wT, NT, dT, yT, rT) {
        this.id = TT, this.type = wT, this.parameters = NT, this.tearDownNotification = dT, this.onDonePromise = yT, this.resolveRequest = rT
      }
    }
    const mT = new Set(["primary-fire", "alt-fire", "TouchDig", "TouchInteract", "TouchBoost"]);
    class WT {
      constructor(TT, wT, NT, dT, yT, rT) {
        this.id = TT, this.type = wT, this.parameters = NT, this.resolveRequest = dT, this.onDonePromise = yT, this.tearDownNotification = rT, this.mouseSub = null, this.stopInputActions = null, this.stopShellTicks = null, this.tickSub = null, this.implementation = void 0, this.isCompleted = !1;
        const xT = ST[wT];
        if (!xT) throw console.error(`No QTE implementation registered for type: ${wT}`), new Error(`No QTE implementation registered for type: ${wT}`);
        this.implementation = new xT(NT, (TT => {
          this.isCompleted = !0, this.resolveRequest(TT)
        }), this.tearDownNotification), this.setupInputHandlers()
      }
      setupInputHandlers() {
        this.mouseSub = yT.h.subscribe("QTEMouseState", (TT => {
          let {
            isDown: wT
          } = TT;
          this.isCompleted || this.implementation.handleMouseInput(wT)
        })), this.stopInputActions = (0, oT.g)((TT => {
          this.isCompleted || !mT.has(TT.action) && !(0, oT.f)(TT) || this.implementation.handleMouseInput(TT.down)
        })), this.tickSub = yT.h.subscribe("noaTick", (TT => {
          if (this.isCompleted) return;
          const wT = TT / 1e3;
          this.implementation.handleTick(wT)
        })), this.stopShellTicks = (0, GT.v)((() => {
          this.isCompleted || this.implementation.handleTick(YT.q / 1e3)
        }))
      }
      cleanup() {
        var TT, wT;
        this.mouseSub && (yT.h.unsubscribe(this.mouseSub), this.mouseSub = null), null === (TT = this.stopInputActions) || void 0 === TT || TT.call(this), this.stopInputActions = null, null === (wT = this.stopShellTicks) || void 0 === wT || wT.call(this), this.stopShellTicks = null, this.tickSub && (yT.h.unsubscribe(this.tickSub), this.tickSub = null)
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
    const BT = new dT.d,
      FT = new Map;
    let RT = null;
    const ST = {
      progressBar: class {
        constructor(TT, wT, NT) {
          var dT, yT, rT, xT;
          this.resolveRequest = wT, this.tearDownNotification = NT, this.progress = 0, this.wr = void 0, this.Nr = void 0, this.dr = void 0, this.isCompleted = !1, this.clickCount = 0, this.parameters = void 0, this.type = "progressBar";
          const YT = TT;
          this.wr = null !== (dT = YT.wr) && void 0 !== dT ? dT : .075, this.Nr = null !== (yT = YT.Nr) && void 0 !== yT ? yT : 1, this.progress = null !== (rT = YT.Tr) && void 0 !== rT ? rT : 30, this.dr = null !== (xT = YT.dr) && void 0 !== xT && xT, this.parameters = YT
        }
        handleMouseInput(TT) {
          TT && !this.isCompleted && (this.clickCount++, this.progress += this.Nr, this.progress >= 100 && this.complete(!0))
        }
        handleTick() {
          if (!this.isCompleted)
            if (this.progress -= this.wr, this.dr && this.progress <= 0) this.complete(!1);
            else if (this.progress <= 0) this.progress = 0;
          else if (this.progress >= 100) return void this.complete(!0)
        }
        complete(TT) {
          this.isCompleted = !0, this.resolveRequest(TT)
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
        constructor(TT, wT, NT) {
          var dT;
          this.resolveRequest = wT, this.tearDownNotification = NT, this.startTime = void 0, this.timeWindowMs = void 0, this.isCompleted = !1, this.parameters = void 0, this.type = "timedClick", this.parameters = TT, this.timeWindowMs = null !== (dT = this.parameters.Yr) && void 0 !== dT ? dT : 3e3, this.startTime = Date.now()
        }
        handleMouseInput(TT) {
          if (!TT || this.isCompleted) return;
          Date.now() - this.startTime <= this.timeWindowMs && this.complete(!0)
        }
        handleTick() {
          if (this.isCompleted) return;
          Date.now() - this.startTime > this.timeWindowMs && this.complete(!1)
        }
        complete(TT) {
          this.isCompleted = !0, this.resolveRequest(TT)
        }
        getState() {
          const TT = Date.now() - this.startTime,
            wT = Math.max(0, this.timeWindowMs - TT);
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              timeRemaining: wT,
              Yr: this.timeWindowMs
            },
            isActive: !0
          }
        }
        tearDown() {
          this.tearDownNotification()
        }
      },
      gravityBar: class {
        constructor(TT, wT, NT) {
          var dT;
          this.resolveRequest = wT, this.tearDownNotification = NT, this.parameters = void 0, this.type = "gravityBar", this.catchZonePosition = .5, this.catchZoneVelocity = 0, this.isMouseDown = !1, this.moverPosition = .5, this.moverTarget = Math.random(), this.ticksUntilDirectionChange = void 0, this.progress = void 0, this.isCompleted = !1;
          const yT = TT;
          this.parameters = {
            ...yT,
            mr: rT.d.clamp(yT.mr, .05, 1)
          }, this.progress = null !== (dT = yT.Tr) && void 0 !== dT ? dT : 30, this.ticksUntilDirectionChange = this.randomNumTicksUntilDirectionChange()
        }
        handleMouseInput(TT) {
          this.isMouseDown = TT
        }
        handleTick(TT) {
          this.isCompleted || (this.updateMover(), this.updateCatchZone(), this.updateProgress(TT))
        }
        updateMover() {
          this.ticksUntilDirectionChange--, (this.ticksUntilDirectionChange <= 0 || Math.abs(this.moverPosition - this.moverTarget) < .02) && this.pickNewMoverTarget();
          const TT = Math.sign(this.moverTarget - this.moverPosition);
          this.moverPosition += TT * this.parameters.Wr * .004, this.moverPosition = Math.max(0, Math.min(1, this.moverPosition))
        }
        pickNewMoverTarget() {
          this.moverTarget = Math.random(), this.ticksUntilDirectionChange = this.randomNumTicksUntilDirectionChange()
        }
        randomNumTicksUntilDirectionChange() {
          const TT = rT.d.clamp(1 - .7 * this.parameters.Br, 0, 1.4);
          return Math.floor(60 * TT + 40 * Math.random())
        }
        updateCatchZone() {
          this.isMouseDown ? this.catchZoneVelocity += .001 * this.parameters.Fr : this.catchZoneVelocity -= .001 * this.parameters.gravity, this.catchZoneVelocity *= .92, this.catchZoneVelocity = rT.d.clampAbs(this.catchZoneVelocity, .03), this.catchZonePosition += this.catchZoneVelocity;
          const TT = this.parameters.mr / 2,
            wT = TT,
            NT = 1 - TT;
          this.catchZonePosition <= wT ? (this.catchZonePosition = wT, this.catchZoneVelocity = 0) : this.catchZonePosition >= NT && (this.catchZonePosition = NT, this.catchZoneVelocity = 0)
        }
        isMoverInCatchZone() {
          const TT = this.parameters.mr / 2;
          return this.moverPosition >= this.catchZonePosition - TT && this.moverPosition <= this.catchZonePosition + TT
        }
        updateProgress(TT) {
          this.isMoverInCatchZone() ? this.progress += this.parameters.Rr * TT : this.progress -= this.parameters.Sr * TT, this.progress >= 100 ? (this.progress = 100, this.complete(!0)) : this.parameters.dr && this.progress <= 0 ? (this.progress = 0, this.complete(!1)) : this.progress < 0 && (this.progress = 0)
        }
        complete(TT) {
          this.isCompleted = !0, this.resolveRequest(TT)
        }
        getState() {
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              catchZonePosition: this.catchZonePosition,
              mr: this.parameters.mr,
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
        constructor(TT, wT, NT) {
          var dT, yT, xT, YT, GT;
          this.resolveRequest = wT, this.tearDownNotification = NT, this.startTime = void 0, this.speed = void 0, this.Dr = void 0, this.isCompleted = !1, this.markerPosition = 0, this.parameters = void 0, this.type = "precisionBar";
          const oT = TT;
          this.parameters = {
            ...oT,
            speed: null !== (dT = oT.speed) && void 0 !== dT ? dT : .5,
            Dr: rT.d.clamp(oT.Dr, .05, 1),
            label: null !== (yT = oT.label) && void 0 !== yT ? yT : [{
              str: "Click when the marker is within the green zone."
            }],
            icon: null !== (xT = oT.icon) && void 0 !== xT ? xT : null,
            scale: null !== (YT = oT.scale) && void 0 !== YT ? YT : 1,
            rotation: null !== (GT = oT.rotation) && void 0 !== GT ? GT : 0
          }, this.speed = this.parameters.speed, this.Dr = this.parameters.Dr, this.startTime = Date.now()
        }
        handleMouseInput(TT) {
          if (TT) {
            this.updateMarkerPosition();
            const TT = Math.abs(this.markerPosition - .5) <= this.Dr / 2;
            this.complete(TT)
          }
        }
        handleTick() {
          this.isCompleted || this.updateMarkerPosition()
        }
        updateMarkerPosition() {
          const TT = (Date.now() - this.startTime) / 1e3 * this.speed % 1;
          this.markerPosition = TT <= .5 ? 2 * TT : 2 - 2 * TT
        }
        complete(TT) {
          this.isCompleted = !0, this.resolveRequest(TT)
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
        constructor(TT, wT, NT) {
          this.resolveRequest = wT, this.tearDownNotification = NT, this.parameters = void 0, this.type = "rhythmClick", this.shrinkStartTime = void 0, this.isCompleted = !1, this.successes = 0, this.misses = 0, this.lastClickResult = null, this.parameters = TT, this.shrinkStartTime = Date.now()
        }
        handleMouseInput(TT) {
          if (!TT || this.isCompleted) return;
          const wT = this.getOuterCircleProgress();
          if (wT <= this.parameters.Xr && wT >= -this.parameters.Xr) {
            if (this.successes++, this.lastClickResult = !0, this.successes >= this.parameters.ur) return void this.complete(!0)
          } else this.handleMiss();
          this.shrinkStartTime = Date.now()
        }
        handleMiss() {
          this.misses++, this.lastClickResult = !1, !(0, xT.s)(this.parameters.Ur) && this.misses > this.parameters.Ur ? this.complete(!1) : this.shrinkStartTime = Date.now()
        }
        handleTick() {
          if (this.isCompleted) return;
          this.getOuterCircleProgress() < -this.parameters.Xr && this.handleMiss()
        }
        getOuterCircleProgress() {
          return 1 - (Date.now() - this.shrinkStartTime) / this.parameters.kr
        }
        complete(TT) {
          this.isCompleted = !0, this.resolveRequest(TT)
        }
        getState() {
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              outerCircleProgress: this.getOuterCircleProgress(),
              successes: this.successes,
              ur: this.parameters.ur,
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

    function AT() {
      (0, VT.i)(YT.t.Qte, RT ? YT.t.Qte : 0), RT ? yT.h.Xh("qteStateUpdated", RT.getState()) : yT.h.Xh("qteStateUpdated", {
        type: null,
        typeSpecificParameters: null,
        isActive: !1
      })
    }
    class DT {
      constructor(TT, wT) {
        this.resultPromise = TT, this.tearDownQTE = wT
      }
      static create(TT, wT, NT) {
        const dT = Promise.race([TT, wT]);
        return new DT(dT, NT)
      }
      async getResult() {
        return await this.resultPromise
      }
    }
    class MT {
      static queueQTE(TT, wT, NT) {
        let dT, yT;
        const rT = new Promise((TT => {
            dT = TT
          })),
          xT = new Promise((TT => {
            yT = () => {
              TT("qteTornDown")
            }
          })),
          YT = Promise.race([rT, xT]).then((() => {})),
          GT = new hT(TT, wT, NT, yT, YT, dT);
        return FT.set(TT, GT), BT.enqueue(GT), RT || this.processNextQTE(), DT.create(rT, xT, yT)
      }
      static async processNextQTE() {
        if (RT || BT.isEmpty()) return void(BT.isEmpty() && RT && (RT = null, AT()));
        const TT = await BT.dequeue();
        if (!FT.has(TT.id)) return void await this.processNextQTE();
        FT.delete(TT.id);
        const wT = new WT(TT.id, TT.type, TT.parameters, TT.resolveRequest, TT.onDonePromise, TT.tearDownNotification);
        RT = wT, AT();
        try {
          await wT.waitUntilDone()
        } catch (NT) {
          console.error("Error while waiting for QTE to resolve:", NT.stack)
        }
        RT === wT && (RT.cleanup(), RT = null, AT()), await this.processNextQTE()
      }
      static cancelQTE(TT) {
        if (RT && RT.id === TT) return RT.tearDown(), RT = null, AT(), void this.processNextQTE();
        const wT = FT.get(TT);
        wT && (FT.delete(TT), wT.tearDownNotification())
      }
      static getCurrentState() {
        return RT ? RT.getState() : {
          type: null,
          parameters: null,
          state: null,
          isActive: !1
        }
      }
      static reset() {
        RT && (RT.tearDown(), RT = null), FT.forEach(((TT, wT) => {
          this.cancelQTE(wT)
        })), BT.emptyQueue(), FT.clear(), AT()
      }
    }
  },
  37159: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => BT,
      c: () => WT,
      f: () => VT,
      j: () => hT,
      m: () => GT,
      q: () => oT,
      r: () => YT
    });
    var dT = NT(1608),
      yT = NT(32);
    const rT = {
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

    function xT() {
      return (0, dT.o)("frame")
    }

    function YT(TT, wT) {
      if (!xT()) return wT();
      const NT = performance.now();
      try {
        return wT()
      } finally {
        const wT = performance.now() - NT;
        rT[TT] += wT, rT.maxMs = Math.max(rT.maxMs, wT)
      }
    }

    function GT(TT) {
      xT() && (TT ? rT.modelPageDraws++ : rT.pageDraws++)
    }

    function oT() {
      xT() && rT.workerDraws++
    }

    function VT() {
      xT() && rT.workerAskedMs < 0 && (rT.workerAskedMs = performance.now())
    }

    function hT() {
      xT() && rT.workerStartedMs < 0 && (rT.workerStartedMs = performance.now())
    }
    let mT = null;

    function WT() {
      return mT
    }

    function BT() {
      return {
        ...rT
      }
    }
    yT.h.subscribe("gameJoined", (() => {
      xT() && (rT.maxMs = 0, mT = {
        atJoin: BT(),
        joinedMs: performance.now()
      })
    }))
  },
  42200: (TT, wT, NT) => {
    NT.d(wT, {
      c: () => gT,
      e: () => eT,
      h: () => fT,
      k: () => MT,
      n: () => kT
    });
    var dT = NT(926),
      yT = NT(120);
    const rT = new(NT(39611).d)(new URL(NT.p + NT.u(3), NT.b), {
      name: "blockIconWorker",
      type: "module"
    });
    var xT = NT(1118),
      YT = NT(2846),
      GT = NT(37159);
    const oT = 1e4,
      VT = 3e4;
    let hT = null,
      mT = null,
      WT = null,
      BT = !1,
      FT = 0;
    const RT = new Map;
    let ST = null;
    const AT = new Map,
      DT = new Map;

    function MT(TT) {
      const wT = new Promise(((wT, NT) => {
        const dT = new Image;
        dT.crossOrigin = "anonymous", dT.fetchPriority = "high", dT.onload = () => {
          wT(dT)
        }, dT.onerror = () => {
          NT(new Error(`A block icon's texture did not load: ${TT.slice(0,100)}`))
        }, dT.src = TT
      }));
      return (0, YT.d)(wT)
    }

    function uT(TT) {
      var wT, NT;
      BT || console.warn(`[blockIconWorker] block icons draw on the page, as the worker ${TT}`), BT = !0, null === (wT = hT) || void 0 === wT || wT.terminate(), hT = null, mT = null, AT.clear(), DT.clear();
      for (const dT of RT.values()) dT(null);
      RT.clear(), null === (NT = ST) || void 0 === NT || NT()
    }

    function fT() {
      return null !== mT
    }

    function kT() {
      return (0, GT.f)(), WT ??= async function() {
        if ("undefined" === typeof Worker || "undefined" === typeof OffscreenCanvas || "undefined" === typeof createImageBitmap) return;
        if ("page" === dT.c.ios_icon_worker_v1 && (0, yT.isWebKit)()) return;
        try {
          hT = await async function() {
            return await rT.ready(), rT.start()
          }()
        } catch (YT) {
          return void uT(`did not start (${String(YT)})`)
        }
        let TT = () => {};
        const wT = new Promise((wT => {
          TT = wT
        }));
        hT.onmessage = wT => {
          let {
            data: NT
          } = wT;
          if ("started" === NT.type) mT = hT, (0, GT.j)(), TT();
          else if ("failed" === NT.type) uT(`failed a draw (${NT.message})`);
          else {
            var dT;
            const TT = RT.get(NT.id);
            TT && ((0, GT.q)(), TT(NT.url), RT.delete(NT.id)), null === (dT = ST) || void 0 === dT || dT()
          }
        }, hT.onerror = wT => {
          wT.preventDefault(), uT(`stopped (${wT.message||"its script did not load or run"})`), TT()
        };
        const NT = `did not start in ${VT/1e3} s`;
        await (0, xT.m)(wT, VT, NT).catch((() => {
          uT(NT)
        }))
      }(), WT
    }

    function XT() {
      if (null !== ST || 0 === RT.size) return;
      const TT = new Promise((TT => {
          ST = TT
        })),
        wT = `did not answer in ${oT/1e3} s`;
      (0, xT.m)(TT, oT, wT).then((() => {
        ST = null, XT()
      }), (() => {
        ST = null, uT(wT)
      }))
    }

    function UT(TT, wT) {
      let NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      TT.postMessage(wT, NT)
    }

    function lT(TT, wT, NT, dT) {
      let yT = wT.get(NT);
      return void 0 === yT && (yT = dT().then((async wT => {
        let {
          image: NT,
          request: dT
        } = wT;
        try {
          const wT = await createImageBitmap(NT);
          UT(TT, dT(wT), [wT])
        } catch (yT) {
          uT(`could not take an image (${String(yT)})`)
        }
      })), yT.catch((() => {
        wT.get(NT) === yT && wT.delete(NT)
      })), wT.set(NT, yT)), yT
    }
    async function bT(TT, wT) {
      kT();
      const NT = mT;
      if (null === NT) return null;
      if (await TT(NT), mT !== NT) return null;
      const dT = ++FT;
      return new Promise((TT => {
        RT.set(dT, TT), UT(NT, wT(dT)), XT()
      }))
    }

    function gT(TT, wT, NT) {
      return bT((wT => Promise.all([TT.top, TT.left, TT.right].map((TT => function(TT, wT) {
        return lT(TT, AT, wT, (async () => ({
          image: await MT(wT),
          request: TT => ({
            type: "texture",
            url: wT,
            bitmap: TT
          })
        })))
      }(wT, TT))))), (dT => ({
        type: "draw",
        id: dT,
        ...TT,
        size: wT,
        outlineWidth: NT
      })))
    }

    function eT(TT, wT, NT, dT) {
      return bT((NT => function(TT, wT, NT) {
        return lT(TT, DT, wT, (async () => {
          const {
            texture: TT,
            ...dT
          } = await NT();
          return {
            image: await MT(TT),
            request: TT => ({
              type: "model",
              name: wT,
              bitmap: TT,
              geometry: dT
            })
          }
        }))
      }(NT, TT, wT)), (wT => ({
        type: "drawModel",
        id: wT,
        name: TT,
        size: NT,
        outlineWidth: dT
      })))
    }
  },
  42185: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => dT,
      h: () => yT
    });
    const dT = 100;
    class yT {
      constructor() {
        let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        this.shown = 0, this.lastReadAt = 0, this.breakingSince = 0, this.lastBreakingAt = Number.NEGATIVE_INFINITY, this.settleMs = void 0, this.settleMs = TT
      }
      read(TT, wT, NT) {
        const dT = Math.max(this.lastReadAt, this.lastBreakingAt + 200),
          yT = Math.max(0, this.shown - Math.max(0, TT - dT) / 1500);
        if (wT) {
          TT - this.lastBreakingAt > 200 && (this.breakingSince = TT), this.lastBreakingAt = TT;
          const wT = Math.min(1, Math.max(0, NT));
          this.shown = TT - this.breakingSince < this.settleMs ? Math.min(yT, wT) : wT
        } else this.shown = yT;
        return this.lastReadAt = TT, this.shown
      }
      reset() {
        this.shown = 0, this.lastBreakingAt = Number.NEGATIVE_INFINITY
      }
    }
  },
  11393: (TT, wT, NT) => {
    NT.d(wT, {
      c: () => yT
    });
    var dT = NT(1481);

    function yT(TT, wT) {
      var NT, yT;
      try {
        const NT = (0, dT.c)();
        if ("function" === typeof NT) {
          const dT = new NT(TT, wT);
          if (dT.type === TT) return dT
        }
      } catch {}
      const rT = document.createEvent("Event");
      return rT.initEvent(TT, null !== (NT = null === wT || void 0 === wT ? void 0 : wT.bubbles) && void 0 !== NT && NT, null !== (yT = null === wT || void 0 === wT ? void 0 : wT.cancelable) && void 0 !== yT && yT), rT
    }
  },
  42170: (TT, wT, NT) => {
    NT.r(wT), NT.d(wT, {
      attachPlayGameSources: () => ky,
      playGameSources: () => fy
    });
    var dT = NT(2496),
      yT = NT(40894),
      rT = NT(7235),
      xT = NT(39907),
      YT = NT(42139),
      GT = NT(4088),
      oT = NT(2517);

    function VT(TT) {
      return (0, GT.e)(oT.b.get("_spectatorHud"), TT, oT.b.get(TT))
    }
    var hT = NT(32),
      mT = NT(2532);
    const WT = (0, mT.h)((function() {
        var TT, wT, NT, dT;
        return {
          health: null !== (TT = VT("_health")) && void 0 !== TT ? TT : null,
          maxHealth: null !== (wT = VT("_totalMaxHealth")) && void 0 !== wT ? wT : null,
          shield: null !== (NT = VT("_shield")) && void 0 !== NT ? NT : null,
          maxShield: null !== (dT = VT("maxShield")) && void 0 !== dT ? dT : null
        }
      }), [], (0, mT.g)("_health", "_totalMaxHealth", "_shield", "maxShield", "_spectatorHud")),
      BT = [{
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

    function FT(TT, wT) {
      return BT[(TT ? 2 : 0) + (wT ? 1 : 0)]
    }
    const RT = (0, mT.h)((function() {
      var TT;
      return null !== (TT = VT("_aura")) && void 0 !== TT ? TT : null
    }), [], (0, mT.g)("_aura", "_spectatorHud"));
    const ST = (0, mT.c)("chatRemoved");
    class AT {
      constructor() {
        this.shown = null, this.needed = null, this.neededSince = 0
      }
      update(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
        const NT = this.shown;
        return TT !== this.needed && (this.needed = TT, this.neededSince = wT, null === TT && (this.shown = null)), this.shown !== this.needed && wT - this.neededSince > 200 && (this.shown = this.needed), this.shown !== NT
      }
    }

    function DT(TT) {
      return [{
        translationKey: `touchKeys:${TT}`
      }]
    }
    const MT = {
      open: DT("open"),
      close: DT("close"),
      milk: DT("milk"),
      shear: DT("shear"),
      tame: DT("tame"),
      feed: DT("feed"),
      ride: DT("ride")
    };
    var uT = NT(7252),
      fT = NT(7249),
      kT = NT(41871),
      XT = NT(41893),
      UT = NT(42177),
      lT = NT(41879);
    (0, lT.l)(uT.rc.Chat, (TT => {
      if (TT.payloadKind !== fT.tc.Msgpack) return;
      const wT = function(TT) {
        if (null === TT || "object" !== typeof TT || !("content" in TT)) return null;
        const {
          chatMsgId: wT,
          worldCodeLineId: NT,
          content: dT,
          chatterEId: yT,
          chatterObjectsToReplay: rT
        } = TT;
        return {
          serverChatMsgId: null !== wT && void 0 !== wT ? wT : void 0,
          worldCodeLineId: null !== NT && void 0 !== NT ? NT : void 0,
          content: dT,
          chatterEId: void 0 === yT || null === yT ? void 0 : String(yT),
          chatterObjectsToReplay: rT
        }
      }((0, kT.b)(TT.payload));
      null !== wT && hT.h.Xh("chat", wT, !0)
    })), (0, lT.l)(uT.rc.ChatRemoved, (TT => {
      if (TT.payloadKind === fT.tc.Msgpack) {
        const {
          chatMsgId: wT
        } = (0, kT.b)(TT.payload);
        hT.h.Xh("chatRemoved", wT, !0)
      }
    }));
    const bT = {
      chatReceived: (gT = function(TT) {
        var wT, NT, dT;
        return {
          id: TT,
          name: null !== (wT = UT.g.getName(TT)) && void 0 !== wT ? wT : null,
          local: (0, XT.i)() === TT,
          profileEffect: null !== (NT = null === (dT = (0, UT.j)(TT)) || void 0 === dT ? void 0 : dT.profileEffect) && void 0 !== NT ? NT : null
        }
      }, (0, mT.c)("chat", (TT => {
        let {
          serverChatMsgId: wT,
          worldCodeLineId: NT,
          content: dT,
          chatterEId: yT,
          chatterObjectsToReplay: rT
        } = TT;
        return {
          serverChatMsgId: null !== wT && void 0 !== wT ? wT : null,
          worldCodeLineId: null !== NT && void 0 !== NT ? NT : null,
          content: dT,
          author: yT ? gT(yT) : null,
          hiddenFromReplay: !0 === rT
        }
      }))),
      chatRemoved: ST
    };
    var gT;
    const eT = {
      sendChatMessage(TT) {
        var wT, NT;
        let {
          BV: dT,
          channelName: yT
        } = TT;
        return null !== (wT = null === (NT = (0, xT.k)()) || void 0 === NT ? void 0 : NT.clientApi.sendChat(dT, yT)) && void 0 !== wT && wT
      }
    };
    var LT = NT(884),
      ET = NT(41830),
      iT = NT(2443);
    const cT = [0, 0, 0],
      KT = {
        codeBlockClickable(TT) {
          var wT;
          const NT = (0, xT.k)();
          if (null === NT || void 0 === NT || !NT.isSessionLive) return !1;
          const dT = NT.api;
          if (0 !== (ET.r.playerFlags(dT.apiView, 0) & ET.Hd.Crouching)) return !1;
          const yT = dT.queries.directorEntity(dT.localId) >= ET.tb.BYTES ? dT.memoryData(dT.scratch(), ET.tb.BYTES, 8, "the local player's DirectorEntity") : null;
          if (null === yT) return !1;
          for (let rT = 0; rT < 3; rT++) cT[rT] = ET.tb.feet(yT, 0, rT);
          return cT[1] += ET.tb.eyeHeight(yT, 0),
            function(TT, wT, NT) {
              return (0, iT.r)(TT, wT) < NT
            }(cT, TT, null !== (wT = oT.b.get("blockReach")) && void 0 !== wT ? wT : LT.e.DW)
        }
      },
      jT = {
        clickCodeBlock(TT) {
          var wT;
          null === (wT = (0, xT.k)()) || void 0 === wT || wT.clickCodeBlock(TT)
        }
      };
    var PT = NT(41847),
      qT = NT(42181),
      zT = NT(741);
    const sT = ["description", "label"];
    var aT = NT(7230),
      pT = NT(41860),
      nT = NT(41843),
      vT = NT(41867);

    function JT(TT) {
      if (null === TT) return null;
      const wT = [];
      for (const NT of TT) {
        const TT = Object.keys(NT)[0];
        if ("RT" === TT) {
          const {
            str: TT,
            style: dT,
            clickableUrl: yT
          } = NT.RT, rT = Object.keys(TT)[0], xT = TT[rT];
          "string" !== rT && "styledEntityName" !== rT && "styledTranslatedText" !== rT || wT.push({
            str: xT,
            style: dT,
            clickableUrl: yT
          })
        } else wT.push(NT[TT])
      }
      return wT
    }
    const OT = {
      screenPos(TT) {
        var wT, NT;
        return null !== (wT = null === (NT = (0, xT.k)()) || void 0 === NT ? void 0 : NT.renderFrame.projectWorldPosToScreenPos(TT)) && void 0 !== wT ? wT : {
          x: 0,
          y: 0
        }
      }
    };
    let CT = !1;

    function ZT() {
      CT || (CT = !0, (0, lT.l)(uT.rc.ProgressBarUpdate, (TT => {
        const wT = (0, vT.g)(TT);
        (0, vT.c)(wT) && hT.h.Xh("progressBarUpdate", wT, !0)
      })), (0, lT.l)(pT.x, (TT => {
        const wT = (0, vT.d)(pT.x, TT);
        wT && hT.h.Xh("middleScreenBarInitiate", {
          duration: wT.gN,
          eN: wT.eN,
          horizBarRemOffset: wT.LN
        }, !0)
      })), (0, lT.l)(uT.rc.RemoveMiddleScreenBar, (() => {
        hT.h.Xh("middleScreenBarRemove")
      })), (0, lT.l)(pT.$, (TT => {
        const wT = (0, vT.d)(pT.$, TT);
        if (wT) {
          var NT;
          const TT = wT.rT ? null === (NT = (0, xT.k)()) || void 0 === NT ? void 0 : NT.renderFrame.projectDirectionToScreenPos(wT.rT) : void 0;
          hT.h.Xh("sendHitmarker", {
            cT: wT.cT,
            screenPos: TT
          }, !0)
        }
      })), (0, lT.l)(pT.eb, (TT => {
        const wT = (0, vT.d)(pT.eb, TT);
        if (wT) {
          const {
            id: TT,
            position: NT,
            style: dT,
            Ad: yT,
            Md: rT
          } = wT;
          hT.h.Xh("setDirectionArrow", {
            id: TT,
            position: NT,
            style: dT,
            text: JT(yT),
            Md: rT
          }, !0)
        }
      })), (0, lT.l)(pT.g, (TT => {
        const wT = (0, vT.d)(pT.g, TT);
        wT && hT.h.Xh("clearDirectionArrow", {
          id: wT.id
        }, !0)
      })), (0, lT.l)(pT.q, (TT => {
        const wT = (0, vT.d)(pT.q, TT);
        wT && hT.h.Xh("flyingMiddleMessage", {
          content: JT(wT.FT),
          AT: wT.AT,
          DT: wT.DT
        }, !0)
      })), (0, lT.l)(uT.rc.WorldVariation, (TT => {
        const wT = (0, vT.g)(TT);
        if ("string" === typeof wT) {
          const TT = wT === zT.g ? null : {
            message: `Currently loaded as variation: ${wT}`,
            type: "Warning"
          };
          hT.h.Xh("showPermanentBottomMessage", TT, !0)
        }
      })), (0, lT.l)(pT.G, (TT => {
        const wT = (0, vT.d)(pT.G, TT);
        wT && function(TT, wT) {
          const {
            type: NT,
            params: dT
          } = function(TT) {
            const wT = TT.type;
            return {
              type: wT,
              params: TT[wT]
            }
          }(wT), yT = {
            ...dT
          };
          for (const rT of sT) yT[rT] && (yT[rT] = JT(yT[rT]));
          aT.d.queueQTE(TT, NT, yT).getResult().then((wT => {
            var NT;
            "boolean" === typeof wT && (null === (NT = (0, xT.k)()) || void 0 === NT || NT.send(nT.d.QteResponse, {
              qteId: TT,
              qteResponse: wT
            }))
          }))
        }(wT.id, wT.Iy)
      })), (0, lT.l)(pT.S, (TT => {
        const wT = (0, vT.d)(pT.S, TT);
        "number" === typeof wT && aT.d.cancelQTE(wT)
      })), (0, lT.g)((() => {
        aT.d.reset()
      })), (0, lT.h)((() => {
        aT.d.reset()
      })), (0, lT.l)(uT.rc.EditItemCraftingRecipes, (TT => {
        const wT = (0, vT.g)(TT);
        (0, vT.c)(wT) && hT.h.Xh("craftingRecipesEdited", {
          itemName: wT.craftingRecipeItemName,
          recipesForItem: wT.recipesForItem
        })
      })), (0, lT.l)(pT.Q, (TT => {
        const wT = (0, vT.d)(pT.Q, TT);
        wT && hT.h.Xh("craftingRecipesEdited", {
          itemName: wT.Sd,
          recipesForItem: []
        })
      })))
    }
    var IT = NT(26);
    const tT = [{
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

    function QT(TT) {
      return ET.r.playerFlags(TT.api.apiView, 0)
    }
    const HT = {
        freeCamera: (0, XT.e)((TT => () => {
          const wT = TT.isSessionLive && 0 !== (QT(TT) & ET.Hd.FreeCamMoves),
            NT = TT.freeCameraAllowed() && null === IT.b.get("scriptedCameraFacing");
          return tT[(NT ? 2 : 0) + (wT ? 1 : 0)]
        }), tT[0], (TT => (0, rT.r)(TT)))
      },
      Tw = {
        setFreeCameraMovesFly: TT => {
          var wT;
          null === (wT = (0, xT.k)()) || void 0 === wT || wT.setFreeCameraMovesFly(TT)
        }
      },
      ww = {
        freeCameraPos: () => {
          const TT = (0, xT.k)();
          return null !== TT && void 0 !== TT && TT.isSessionLive && TT.renderFrame.hasView && 0 !== (QT(TT) & ET.Hd.FreeCam) ? TT.renderFrame.cameraPosition : null
        }
      };
    var Nw = NT(2466);
    let dw = !1,
      yw = !1;

    function rw() {
      const TT = (0, xT.k)();
      if (null === TT || void 0 === TT || !TT.isSessionLive) return void(dw = !1);
      const wT = 0 !== (ET.r.playerFlags(TT.api.apiView, 0) & ET.Hd.FreeCam);
      wT !== dw && (dw = wT, function(TT) {
        var wT, NT;
        const dT = (0, Nw.n)(null !== (wT = null === (NT = Nw.z.toggleFreeCam) || void 0 === NT ? void 0 : NT[0]) && void 0 !== wT ? wT : null);
        hT.h.Xh("showBottomMessage", {
          message: `Free Camera ${TT?"Enabled":"Disabled"}${dT?` - Press ${dT} to toggle`:""}`,
          timeoutLength: 2e3,
          type: "Warning"
        })
      }(wT))
    }
    var xw = NT(433),
      Yw = NT(41050);
    var Gw = NT(42185),
      ow = NT(42189),
      Vw = NT(41888);
    const hw = {
      interactPrompt: null,
      blockText: null,
      neededTool: null
    };
    let mw = "off";

    function Ww(TT) {
      var wT;
      return null === TT ? null : {
        label: null !== (wT = (0, ow.e)(TT, "interactionPrompt")) && void 0 !== wT ? wT : null
      }
    }
    const Bw = new Map([
      [ET.lc.Open, {
        label: MT.open
      }],
      [ET.lc.Close, {
        label: MT.close
      }],
      [ET.lc.Milk, {
        label: MT.milk
      }],
      [ET.lc.Shear, {
        label: MT.shear
      }],
      [ET.lc.Tame, {
        label: MT.tame
      }],
      [ET.lc.Feed, {
        label: MT.feed
      }],
      [ET.lc.Ride, {
        label: MT.ride
      }]
    ]);
    class Fw {
      constructor() {
        this.target = hw, this.mV = ET.Xc, this.optionName = null, this.pickaxe = new AT
      }
      read(TT) {
        var wT;
        const NT = ET.r.targetBlockId(TT.api.apiView, 0);
        NT !== this.mV && (this.mV = NT, this.optionName = NT === ET.Xc ? null : `${TT.tables.getMetaInfo(NT).rootName}CrosshairText`);
        const dT = null === this.optionName ? null : null !== (wT = TT.tables.getClientOption(this.optionName)) && void 0 !== wT ? wT : null;
        this.pickaxe.update(function(TT, wT) {
          var NT, dT, yT;
          if (0 === (ET.r.playerFlags(TT.api.apiView, 0) & ET.Hd.Breaking) || wT === ET.Xc || 0 === wT) return null;
          const {
            tables: rT
          } = TT;
          if (!0 === rT.getClientOption("creative")) return null;
          const xT = rT.nameOfId(wT),
            YT = null === (NT = TT.items.held()) || void 0 === NT ? void 0 : NT.name,
            GT = null !== (dT = rT.getItemStat(xT, "harvestLevel")) && void 0 !== dT ? dT : 0;
          return (0, xw.Ec)({
            blockHarvestType: rT.getDefaultItemStat(xT, "harvestType"),
            blockHarvestLevel: rT.getDefaultItemStat(xT, "harvestLevel"),
            harvestLevel: GT,
            heldToolType: void 0 === YT ? void 0 : rT.getDefaultItemStat(YT, "harvests"),
            heldToolLevel: void 0 === YT ? void 0 : rT.getDefaultItemStat(YT, "level")
          }) && null !== (yT = Yw.s[GT]) && void 0 !== yT ? yT : null
        }(TT, NT)), TT.watchPromptPick(mw);
        const yT = "touch" === mw ? function(TT) {
          var wT;
          const NT = TT.interactLabel;
          return NT === ET.lc.Entity ? Ww(TT.promptEntity) : NT === ET.lc.TameWith ? {
            label: (dT = TT.tables.nameOfId(TT.interactIcon), [{
              translationKey: "touchKeys:tameWith"
            }, " ", {
              icon: dT
            }])
          } : null !== (wT = Bw.get(NT)) && void 0 !== wT ? wT : null;
          var dT
        }(TT) : Ww(TT.promptEntity);
        return this.target = (0, mT.k)(this.target, {
          interactPrompt: yT,
          blockText: dT,
          neededTool: this.pickaxe.shown
        }), this.target
      }
    }
    let Rw = null;
    const Sw = {
        current: () => {
          var TT, wT;
          return null !== (TT = null === (wT = Rw) || void 0 === wT ? void 0 : wT.target) && void 0 !== TT ? TT : hw
        },
        watch: TT => {
          let wT = null;
          const NT = (0, XT.m)((NT => {
            const dT = new Fw;
            wT = dT, Rw = dT;
            let yT = dT.read(NT);
            TT(yT);
            const xT = (0, rT.v)((() => {
              const wT = dT.read(NT);
              wT !== yT && (yT = wT, TT(wT))
            }));
            return () => {
              xT(), NT.watchPromptPick("off")
            }
          }));
          return () => {
            NT(), Rw === wT && (Rw = null)
          }
        }
      },
      Aw = new Gw.h(Gw.d);
    const Dw = {
        health: WT,
        aura: RT,
        hotbar: Vw.e.states.hotbar,
        heldItemAim: Vw.e.states.heldItemAim,
        crouching: (0, XT.e)((TT => function(TT) {
          const wT = () => 0 !== (ET.r.playerFlags(TT.apiView, 0) & ET.Hd.Crouching);
          return {
            current: wT,
            watch(TT) {
              let NT = wT();
              return (0, rT.r)((() => {
                const dT = wT();
                dT !== NT && (NT = dT, TT(dT))
              }))
            }
          }
        }(TT.api).current), !1, (TT => (0, rT.r)(TT))),
        flight: (0, XT.e)((TT => () => function(TT) {
          const wT = ET.r.playerFlags(TT.apiView, 0);
          return FT(0 !== (wT & ET.Hd.CanFly), 0 !== (wT & ET.Hd.Flying))
        }(TT.api)), FT(!1, !1), (TT => (0, rT.r)(TT))),
        gliderBoostFuel: (0, XT.e)((TT => () => ET.r.gliderBoostFuel(TT.api.apiView, 0)), 0, (TT => (0, rT.r)(TT))),
        crosshairTarget: Sw
      },
      Mw = {
        hotbarSlotRequested: Vw.e.events.hotbarSlotRequested,
        hotbarScrolled: Vw.e.events.hotbarScrolled,
        numberKeyPressed: Vw.e.events.numberKeyPressed,
        shotDamageToShow: (uw = TT => !0 === (0, ow.e)(TT, "showDamageAmounts"), {
          watch: TT => (0, hT.i)("shotPlayer", (wT => {
            let {
              playerId: NT,
              damage: dT,
              wasCrit: yT,
              distance: rT
            } = wT;
            uw(NT) && TT({
              damage: dT,
              wasCrit: yT,
              distance: rT
            })
          }))
        })
      };
    var uw;
    const fw = {
        selectHotbarSlot: Vw.e.commands.selectHotbarSlot,
        setCrosshairInteractPrompt: TT => {
          mw = TT
        }
      },
      kw = {
        momentumFrac: function() {
          var TT, wT, NT;
          const dT = (0, xT.k)(),
            yT = null === dT || void 0 === dT || null === (TT = dT.items.held()) || void 0 === TT || null === (wT = TT.attributes) || void 0 === wT || null === (NT = wT.customAttributes) || void 0 === NT ? void 0 : NT.enchantments;
          if (null === dT || null === yT || void 0 === yT || !yT.Momentum) return Aw.reset(), 0;
          const rT = dT.api.apiView,
            YT = 0 !== (ET.r.playerFlags(rT, 0) & ET.Hd.Breaking);
          return Aw.read(performance.now(), YT, ET.r.momentumFrac(rT, 0))
        }
      };
    var Xw = NT(41837);
    const Uw = {
      lobbyManage(TT) {
        var wT;
        null === (wT = (0, xT.k)()) || void 0 === wT || wT.send(nT.d.LobbyManage, TT)
      }
    };
    var lw = NT(757),
      bw = NT(40239),
      gw = NT(11495),
      ew = NT(2026),
      Lw = NT(4046),
      Ew = NT(7255);
    let iw = !1;

    function Kw(TT) {
      iw = TT
    }

    function jw() {
      "inGame" !== IT.b.get("gameState") || (0, ew.u)() || hT.h.Xh("ctrlCrouchWithoutFullscreen")
    }
    let Pw = !1;
    const qw = {
        OpenEmoteWheel: () => {
          Kw(!0), Pw = !0, queueMicrotask((() => {
            Pw && (Pw = !1, hT.h.Xh("requestEmoteWheelHoldOpen"))
          }))
        },
        ToggleFullCoordinateOverlay: () => {
          hT.h.Xh("toggleFullCoordinateOverlay")
        },
        KeyYPressed: () => {
          (0, bw.b)() || hT.h.Xh("YKeyPressed")
        },
        KeyXPressed: () => {
          (0, bw.b)() || hT.h.Xh("XKeyPressed")
        },
        CtrlCrouch: jw,
        "primary-fire": () => {
          hT.h.Xh("mouseState", {
            aY: lw.d.DownFirePrimary,
            isDown: !0
          })
        },
        "alt-fire": () => {
          hT.h.Xh("mouseState", {
            aY: lw.d.DownFireSecondary,
            isDown: !0
          })
        },
        TouchHold: () => {
          hT.h.Xh("mouseState", {
            aY: lw.d.TouchDownLong,
            isDown: !0
          })
        }
      },
      zw = {
        OpenEmoteWheel: () => {
          Kw(!1), Pw ? (Pw = !1, (0, gw.b)() || hT.h.Xh("requestEmoteWheelHoldOpen")) : hT.h.Xh("requestEmoteWheelHoldRelease")
        },
        CtrlCrouch: jw,
        "primary-fire": () => {
          hT.h.Xh("mouseState", {
            aY: lw.d.UpFirePrimary,
            isDown: !1
          })
        },
        "alt-fire": () => {
          hT.h.Xh("mouseState", {
            aY: lw.d.UpFireSecondary,
            isDown: !1
          })
        },
        TouchDig: () => {
          hT.h.Xh("mouseState", {
            aY: lw.d.UpFirePrimary,
            isDown: !1
          })
        }
      };
    let sw = !1;

    function aw() {
      sw || (sw = !0, (0, Ew.g)((TT => {
        if ((0, yT.e)()) return;
        const wT = (0, Ew.f)(TT) ? "primary-fire" : TT.action;
        var NT;
        if (TT.down) {
          if (0 === (TT.flags & Lw.c.Synthetic)) {
            var dT;
            null === (dT = qw[wT]) || void 0 === dT || dT.call(qw)
          }
        } else null === (NT = zw[wT]) || void 0 === NT || NT.call(zw)
      })))
    }
    var pw = NT(425),
      nw = NT(120),
      vw = NT(4114),
      Jw = NT(46),
      Ow = NT(42018),
      Cw = NT(1706),
      Zw = NT(4072);
    let Iw = !1;
    const tw = {
      sendCodeCollab(TT) {
        var wT;
        null === (wT = (0, xT.k)()) || void 0 === wT || wT.send(nT.d.CodeCollab, (0, nT.t)(TT), (0, Zw.k)(TT))
      }
    };
    var Qw = NT(41921),
      Hw = NT(11393);
    let TN = null,
      wN = !1,
      NN = null;

    function dN() {
      return "inGame" === IT.b.get("gameState") && !(0, bw.b)()
    }
    const yN = {
        OpenInventory: TT => {
          (0, ew.T)(TT, "inventory", (0, Xw.q)())
        },
        OpenShop: TT => {
          TN && dN() && (0, ew.R)(TT, pw.i.SHOP, !TN.shopIsEmpty(oT.b.get("shopInfo")))
        },
        OpenLobbyLeaderboard: TT => {
          var wT, NT;
          dN() && (0, ew.U)(TT, (0, Qw.e)({
            lobbyLeaderboardInfo: oT.b.get("lobbyLeaderboardInfo"),
            lobbyManage: oT.b.get("lobbyManage")
          }), null !== (wT = null === (NT = TN) || void 0 === NT ? void 0 : NT.getClientGameLeaderboardKey()) && void 0 !== wT ? wT : null)
        },
        OpenTasksAndLeaderboard: TT => {
          var wT;
          const NT = null === (wT = TN) || void 0 === wT ? void 0 : wT.getClientGameMapKey();
          NT ? (0, ew.Y)(TT, !0, NT) : (0, ew.T)(TT, "retentionFeatures", !(!oT.b.get("_tasks") && !oT.b.get("_availableLeaderboards")))
        },
        OpenInviteLink: vw.f,
        OpenCodeEditor: TT => {
          dN() && function(TT) {
            const wT = (0, xT.k)(),
              NT = null !== wT && void 0 !== wT && wT.isSessionLive ? wT.api : null,
              dT = NT ? NT.XM(NT.localId) : null;
            (0, ew.Y)(TT, null !== dT && (0, Zw.h)((0, Cw.e)()), (() => {
              (0, Zw.q)(dT, "key")
            }))
          }(TT)
        },
        HideUi: () => {
          hT.h.Xh("showUi", !1)
        }
      },
      rN = {
        HideUi: () => {
          hT.h.Xh("showUi", !0)
        }
      };

    function xN() {
      wN || (wN = !0, NT.e(202).then((() => NT(63944))).then((TT => {
        TN = TT
      }), (TT => {
        console.error("[bloxd-wasm-client] the menu keys' checks did not load", TT)
      })), (0, Ow.z)((TT => {
        TT || !(0, Ow.j)() || (0, nw.isMobile)() || !Jw.i.getItem("disableFullscreen") || (0, ew.u)() || IT.b.set({
          openEverythingMenuName: pw.i.SETTINGS
        })
      })), (0, Ew.g)((TT => {
        let {
          action: wT,
          down: NT,
          press: dT
        } = TT;
        var rT, xT;
        (0, yT.e)() || (NT ? null === (rT = yN[wT]) || void 0 === rT || rT.call(yN, function(TT) {
          var wT;
          if (0 === TT || (null === (wT = NN) || void 0 === wT ? void 0 : wT.press) !== TT) {
            const wT = {
              press: TT,
              event: (0, Hw.c)("inputAction")
            };
            NN = wT, queueMicrotask((() => {
              NN === wT && (NN = null)
            }))
          }
          return NN.event
        }(dT)) : null === (xT = rN[wT]) || void 0 === xT || xT.call(rN))
      })))
    }

    function YN(TT) {
      let {
        taskId: wT,
        progress: NT
      } = TT;
      const dT = oT.b.get("_tasks");
      null !== dT && void 0 !== dT && dT[wT] && oT.b.apply({
        _tasks: {
          ...dT,
          [wT]: {
            ...dT[wT],
            progress: NT
          }
        }
      })
    }
    hT.h.subscribe("clientTaskProgress", (TT => {
      YN(TT)
    }));
    var GN = NT(414),
      oN = NT(136),
      VN = NT(1693),
      hN = NT(1891),
      mN = NT(40218);
    var WN = NT(1720),
      BN = NT(1487);
    const FN = new Map;

    function RN() {
      hT.h.Xh("clearUiRequests");
      for (const TT of FN.values()) TT.tearDownNotification();
      FN.clear()
    }
    const SN = {
      completeTask(TT) {
        var wT;
        null === (wT = (0, xT.k)()) || void 0 === wT || wT.send(nT.d.CompleteTask, (0, nT.u)(TT))
      },
      setServerCookie(TT) {
        var wT;
        let {
          key: NT,
          value: dT
        } = TT;
        null === (wT = (0, xT.k)()) || void 0 === wT || wT.send(nT.d.GeneralCookieSet, (0, nT.C)({
          vY: NT,
          JY: dT
        }))
      },
      achievementRequest(TT) {
        var wT;
        null === (wT = (0, xT.k)()) || void 0 === wT || wT.send(nT.d.AchievementRequest, (0, nT.h)(JSON.stringify(TT)))
      },
      answerUiRequest(TT) {
        var wT;
        let {
          id: NT,
          WY: dT
        } = TT;
        null === (wT = (0, xT.k)()) || void 0 === wT || wT.send(nT.d.UiRequestResp, (0, nT._)({
          SV: NT,
          AV: dT,
          DV: 5
        }))
      },
      chooseRewardedAd(TT) {
        var wT;
        let {
          id: NT,
          WY: dT
        } = TT;
        null === (wT = (0, xT.k)()) || void 0 === wT || wT.send(nT.d.UiRequestResponded, (0, nT.W)({
          id: NT,
          WY: dT
        }))
      },
      requestLeaderboard(TT) {
        var wT;
        let {
          category: NT,
          timeframe: dT,
          seeTop: yT
        } = TT;
        null === (wT = (0, xT.k)()) || void 0 === wT || wT.send(nT.d.LeaderboardRequest, {
          category: NT,
          timeframe: dT,
          seeTop: yT
        })
      }
    };
    let AN = !1;

    function DN() {
      AN || (AN = !0, (0, lT.l)(pT.n, (TT => {
        const wT = (0, vT.d)(pT.n, TT);
        "string" === typeof wT && Promise.resolve().then((() => NT(4983))).then((TT => {
          let {
            onCosmeticPackGranted: NT
          } = TT;
          NT(wT)
        }))
      })), (0, lT.l)(pT.bb, (TT => {
        const wT = (0, vT.d)(pT.bb, TT);
        "number" === typeof wT && hT.h.Xh("serverUpdating", Date.now() + wT, !0)
      })), (0, lT.l)(pT.F, (TT => {
        const wT = (0, vT.d)(pT.F, TT);
        if ((0, vT.c)(wT)) {
          const {
            BN: TT,
            FN: NT
          } = wT;
          ! function(TT) {
            let {
              BN: wT,
              FN: NT
            } = TT;
            const dT = null !== wT && void 0 !== wT ? wT : (0, Cw.e)().gameNameWithVariation;
            (0, GN.w)(dT) && ((0, mN.l)(), (0, VN.qb)((() => {
              console.log("Received matchmaking order from game server to game", wT), (0, IT.f)("inGameReplay"), (0, hN.navigatePreserveSearch)((0, oN.c)(dT, null !== NT && void 0 !== NT ? NT : void 0))
            }), "video_start"))
          }({
            BN: "string" === typeof TT ? TT : null,
            FN: "string" === typeof NT ? NT : null
          })
        }
      })), (0, lT.l)(uT.rc.NewUiRequest, (TT => {
        const wT = (0, vT.g)(TT);
        (0, vT.c)(wT) && "number" === typeof wT.id && (0, vT.c)(wT.clientParameters) && function(TT, wT) {
          hT.h.Xh("newUiRequest", {
            id: TT,
            clientParameters: wT
          }, !0)
        }(wT.id, wT.clientParameters)
      })), (0, lT.l)(pT.U, (TT => {
        const wT = (0, vT.d)(pT.U, TT);
        "number" === typeof wT && function(TT) {
          hT.h.Xh("removeUiRequest", TT, !0);
          const wT = FN.get(TT);
          wT && (wT.tearDownNotification(), FN.delete(TT))
        }(wT)
      })), (0, lT.h)(RN), (0, lT.l)(uT.rc.UiRequestPopup, (TT => {
        const wT = (0, vT.g)(TT);
        if ((0, vT.c)(wT) && "number" === typeof wT.id && ("string" === typeof wT.text || (0, vT.c)(wT.text) && "string" === typeof wT.text.translationKey)) {
          const TT = wT.id;
          ! function(TT, wT, NT, yT) {
            const rT = "string" === typeof wT ? {
                translationKey: wT
              } : wT,
              xT = WN.NotificationProvider.showPromptPopup({
                title: rT.translationKey,
                textOpts: {
                  title: (0, BN.h)(rT.params, dT.gameBridge.latest("hiddenPlayerNames"))
                },
                confirmText: "general:yes",
                cancelText: "general:no",
                destructive: NT,
                unlockPointerKey: "uiRequestPopup"
              });
            FN.set(TT, xT), xT.getResult().then((wT => {
              FN.delete(TT), "notificationTornDown" !== wT && yT(wT)
            }))
          }(TT, wT.text, !0 === wT.destructive, (wT => {
            SN.answerUiRequest({
              id: TT,
              WY: wT
            })
          }))
        }
      })), (0, lT.l)(uT.rc.TopRightHelper, (TT => {
        const wT = (0, vT.g)(TT);
        void 0 !== wT && hT.h.Xh("TopRightHelper", wT, !0)
      })), (0, lT.l)(uT.rc.TaskProgress, (TT => {
        const wT = (0, vT.g)(TT);
        (0, vT.c)(wT) && "string" === typeof wT.taskId && "number" === typeof wT.progress && YN({
          taskId: wT.taskId,
          progress: wT.progress
        })
      })))
    }
    const MN = LT.e.WW / 2,
      uN = [MN, -MN, -MN, -MN, MN, MN, -MN, MN],
      fN = [0, 0, 0];

    function kN(TT, wT, NT) {
      for (let dT = 0; dT < TT.length; dT += 2)
        if (TT[dT] === wT && TT[dT + 1] === NT) return !0;
      return !1
    }
    const XN = {
      blocksStandingOn: function() {
        const TT = (0, xT.k)();
        if (null === TT) return [];
        const {
          api: wT,
          chunks: NT,
          tables: dT
        } = TT;
        if (!wT.readPosition(wT.localId, fN)) return [];
        const [yT, rT, YT] = fN, GT = Math.ceil(rT) - 1, oT = [], VT = [];
        for (let xT = 0; xT < uN.length; xT += 2) {
          const TT = yT + uN[xT],
            wT = YT + uN[xT + 1];
          if (Number.isInteger(TT) || Number.isInteger(wT)) continue;
          const rT = Math.floor(TT),
            hT = Math.floor(wT);
          if (kN(VT, rT, hT)) continue;
          const mT = NT.mV(rT, GT, hT);
          dT.isSolidBlockId(mT) && (VT.push(rT, hT), oT.push(dT.nameOfId(mT)))
        }
        return oT
      },
      dropAhead: function() {
        const TT = (0, xT.k)();
        return null !== TT && 0 !== (ET.r.playerFlags(TT.api.apiView, 0) & ET.Hd.DropAhead)
      }
    };
    var UN = NT(40735),
      lN = NT(41996),
      bN = NT(37567),
      gN = NT(41898);
    const eN = new Set(["replayLoad", "replaySave", "replaySaveAs", "replayTimelineZoomIn", "replayTimelineZoomOut"]),
      LN = new Set(["replaySkipBack", "replaySkipForward", "replaySpeedUp", "replaySpeedDown", "replayRecordKeyframe"]);

    function EN() {
      const TT = new Set;
      return {
        add: wT => (TT.add(wT), () => {
          TT.delete(wT)
        }),
        fire() {
          for (const wT of TT) wT()
        }
      }
    }
    const iN = Object.freeze([]);

    function cN(TT, wT) {
      let NT, {
        rereads: dT,
        followLocalId: yT
      } = wT;
      const xT = () => (NT = (0, mT.k)(NT, TT()), NT);
      return {
        current: xT,
        watch(TT) {
          const wT = (0, UT.e)((wT => {
            dT(wT) && TT(xT())
          }));
          if (!yT) return wT;
          let NT = (0, XT.i)();
          const YT = (0, rT.v)((() => {
            const wT = (0, XT.i)();
            wT !== NT && (NT = wT, TT(xT()))
          }));
          return () => {
            wT(), YT()
          }
        }
      }
    }
    const KN = {
        players: cN((function() {
          const TT = UT.g.ids(),
            wT = {};
          for (const rT of TT) {
            var NT, dT, yT;
            wT[rT] = {
              name: null !== (NT = UT.g.getName(rT)) && void 0 !== NT ? NT : null,
              ranks: null !== (dT = UT.g.getSetting(rT, "ranks")) && void 0 !== dT ? dT : iN,
              cosmetics: null !== (yT = (0, UT.j)(rT)) && void 0 !== yT ? yT : null
            }
          }
          return {
            ids: TT,
            byId: wT,
            localId: (0, XT.i)()
          }
        }), {
          rereads: TT => "roster" !== TT.kind || TT.members || TT.settings.has("ranks"),
          followLocalId: !0
        }),
        lobbyLeaderboardRows: cN((function() {
          const TT = {};
          for (const yT of UT.g.ids()) {
            var wT, NT, dT;
            TT[yT] = {
              colour: null !== (wT = UT.g.getSetting(yT, "colorInLobbyLeaderboard")) && void 0 !== wT ? wT : null,
              values: null !== (NT = UT.g.getSetting(yT, "lobbyLeaderboardValues")) && void 0 !== NT ? NT : null,
              tags: null !== (dT = UT.g.getSetting(yT, "lobbyLeaderboardTags")) && void 0 !== dT ? dT : null
            }
          }
          return TT
        }), {
          rereads: function(TT) {
            if ("roster" !== TT.kind) return "reset" === TT.kind;
            const {
              members: wT,
              settings: NT
            } = TT;
            return wT || NT.has("colorInLobbyLeaderboard") || NT.has("lobbyLeaderboardValues") || NT.has("lobbyLeaderboardTags")
          },
          followLocalId: !1
        })
      },
      jN = {
        cosmeticsUpdated: {
          watch: TT => (0, UT.e)((wT => {
            if ("cosmetics" !== wT.kind) return;
            const NT = (0, XT.i)();
            TT(wT.updates.map((TT => {
              let {
                MN: wT,
                uN: dT,
                fN: yT
              } = TT;
              return {
                local: wT === NT,
                uN: dT,
                fN: yT
              }
            })))
          }))
        }
      };
    var PN = NT(5512),
      qN = NT(2230),
      zN = NT(1205),
      sN = NT(42060);
    let aN = !1,
      pN = null;
    var nN = NT(37381);
    const vN = {
      setShopOpen(TT) {
        var wT;
        null === (wT = (0, xT.k)()) || void 0 === wT || wT.send(nT.d.ShopMenuChanged, (0, nT.Q)(TT))
      },
      buyShopItem(TT) {
        var wT;
        let {
          categoryKey: NT,
          itemKey: dT,
          userInput: yT
        } = TT;
        null === (wT = (0, xT.k)()) || void 0 === wT || wT.send(nT.d.ItemBought, {
          categoryKey: NT,
          itemKey: dT,
          shopVersion: oT.b.get("_shopVersion"),
          userInput: yT
        })
      },
      saveBedwarsQuickBuy(TT) {
        var wT;
        let {
          pins: NT
        } = TT;
        null === (wT = (0, xT.k)()) || void 0 === wT || wT.clientApi.sendMessageToServer(nN.c, {
          bedwarsQuickBuyPins: NT
        })
      }
    };
    let JN = !1;
    var ON = NT(7264);
    const CN = Lw.t.LookFrozen | Lw.t.ClicksSuppressed;

    function ZN(TT, wT) {
      var NT;
      null !== (NT = (0, xT.k)()) && void 0 !== NT && NT.send(TT, wT) || console.warn(`[bloxd-wasm-client] message ${TT} not sent: no live game or the core's command ring is full`)
    }(0, lT.l)(pT.hb, (TT => {
      const wT = (0, vT.d)(pT.hb, TT);
      void 0 !== wT && hT.h.Xh("setDiscordReportKey", wT)
    }));
    const IN = {
      ignorePlayer(TT) {
        ZN(nT.d.IgnoreUser, (0, nT.D)({
          LY: TT
        }))
      },
      reportPlayer(TT) {
        let {
          playerId: wT,
          chatMsgId: NT,
          contextChatMsgIds: dT,
          policy: yT,
          details: rT
        } = TT;
        ZN(nT.d.UserReport, (0, nT.eb)({
          Px: wT,
          qx: NT,
          policy: yT,
          zx: rT,
          nx: dT
        }))
      },
      reportWorldCodeChat(TT) {
        let {
          chatMsgId: wT,
          policy: NT,
          details: dT
        } = TT;
        ZN(nT.d.UserReport, (0, nT.eb)({
          Px: "",
          qx: wT,
          policy: NT,
          zx: dT,
          nx: []
        }))
      },
      requestDiscordReportKey(TT) {
        ZN(nT.d.ReqDiscordReportKey, (0, nT.L)(TT))
      },
      reportLobbyOrGame(TT) {
        let {
          target: wT,
          policy: NT,
          details: dT
        } = TT;
        "customGame" === wT ? ZN(nT.d.CustomGameReport, (0, nT.y)({
          policy: NT,
          zx: dT
        })) : ZN(nT.d.LobbyReport, (0, nT.E)({
          policy: NT,
          zx: dT
        }))
      },
      updateMyCosmetic(TT) {
        ZN(nT.d.UpdateMyCosmetic, (0, nT.cb)(TT))
      },
      holdEmoteWheel(TT) {
        !TT || iw ? (0, ON.i)(CN, TT ? CN : 0) : hT.h.Xh("requestEmoteWheelHoldRelease")
      }
    };
    var tN = NT(42197),
      QN = NT(12068);
    const HN = [0, 0, 0],
      Td = [0, 0, 0],
      wd = [0, 0, 0],
      Nd = {
        blockAtViewPoint(TT) {
          let {
            x: wT,
            y: NT
          } = TT;
          const dT = (0, xT.k)();
          if (null === dT || void 0 === dT || !dT.renderFrame.hasView) return null;
          const {
            renderFrame: yT,
            clientApi: rT,
            api: YT
          } = dT;
          let GT = 0;
          return function(TT, wT, NT, dT, yT, rT) {
            const xT = [Math.floor(wT[0]), Math.floor(wT[1]), Math.floor(wT[2])],
              YT = [0, 0, 0],
              GT = [1 / 0, 1 / 0, 1 / 0],
              oT = [1 / 0, 1 / 0, 1 / 0];
            for (let mT = 0; mT < 3; mT++) YT[mT] = Math.sign(NT[mT]), 0 !== YT[mT] && (oT[mT] = Math.abs(1 / NT[mT]), GT[mT] = (xT[mT] + (YT[mT] > 0 ? 1 : 0) - wT[mT]) / NT[mT]);
            let VT = 0,
              hT = Math.abs(NT[0]) > Math.abs(NT[1]) ? 0 : 1;
            for (Math.abs(NT[2]) > Math.abs(NT[hT]) && (hT = 2); VT <= dT;) {
              if (TT(xT[0], xT[1], xT[2])) return yT[0] = xT[0], yT[1] = xT[1], yT[2] = xT[2], rT[0] = 0, rT[1] = 0, rT[2] = 0, rT[hT] = -YT[hT], !0;
              hT = GT[0] < GT[1] ? 0 : 1, GT[2] < GT[hT] && (hT = 2), VT = GT[hT], xT[hT] += YT[hT], GT[hT] += oT[hT]
            }
            return !1
          }(((TT, wT, NT) => (GT = rT.getBlockId(TT, wT, NT), 0 !== GT)), yT.cameraPosition, function(TT, wT, NT, dT) {
            const yT = 2 * wT - 1,
              rT = 1 - 2 * NT,
              xT = TT(0) - yT * TT(3),
              YT = TT(4) - yT * TT(7),
              GT = TT(8) - yT * TT(11),
              oT = TT(1) - rT * TT(3),
              VT = TT(5) - rT * TT(7),
              hT = TT(9) - rT * TT(11);
            dT[0] = YT * hT - GT * VT, dT[1] = GT * oT - xT * hT, dT[2] = xT * VT - YT * oT;
            const mT = dT[0] * TT(3) + dT[1] * TT(7) + dT[2] * TT(11) < 0 ? -1 : 1,
              WT = Math.hypot(dT[0], dT[1], dT[2]) * mT;
            return dT[0] /= WT, dT[1] /= WT, dT[2] /= WT, dT
          }((TT => ET.r.viewProj(YT.apiView, 0, TT)), wT, NT, HN), 128, Td, wd) ? {
            pos: [Td[0], Td[1], Td[2]],
            normal: [wd[0], wd[1], wd[2]],
            name: (0, QN.f)(GT)
          } : null
        }
      },
      dd = {
        setBlockHighlight(TT) {
          var wT;
          null === (wT = (0, xT.k)()) || void 0 === wT || wT.setBlockHighlight(TT)
        }
      };
    var yd = NT(2502),
      rd = NT(42200),
      xd = NT(42043),
      Yd = NT(42208),
      Gd = NT(2637),
      od = NT(904);
    const Vd = {
        icon: ".EntireInventoryWrapper .InvenBodyRight .InvenItem .DrawnBlockIcon",
        fallbackRem: 3.4,
        asked: new Set
      },
      hd = {
        icon: ".EntireInventoryWrapper .LazyLoadedItemWrapper .InvenItem .DrawnBlockIcon",
        fallbackRem: .9 * Vd.fallbackRem,
        asked: new Set
      },
      md = 2e3,
      Wd = 4;
    let Bd = [],
      Fd = !1,
      Rd = !1,
      Sd = !1;
    const Ad = new Set,
      Dd = [];
    let Md = 0,
      ud = null;

    function fd() {
      return Fd && (0, rd.h)()
    }

    function kd() {
      let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : dT.gameBridge.latest("inventory");
      if (Sd && !Rd) {
        for (const NT of TT.player) {
          var wT;
          if (null !== NT) Xd(null !== (wT = NT.icon) && void 0 !== wT ? wT : NT.name, Vd)
        }
        for (const TT of [...ET.H, ...Bd]) Xd(TT, hd);
        ld()
      }
    }

    function Xd(TT, wT) {
      wT.asked.has(TT) || Ad.has(TT) || ("model" === dT.gameBridge.lookup("itemIcon", TT).kind ? (wT.asked.add(TT), Dd.push({
        name: TT,
        slot: wT
      })) : Ad.add(TT))
    }

    function Ud(TT) {
      Bd = TT, kd()
    }

    function ld() {
      !Sd || Rd || null !== ud || 0 === Dd.length || Md >= Wd || (ud = (0, od.e)((() => {
        ud = null;
        const TT = Dd.shift();
        void 0 !== TT && Sd && (Md++, async function(TT, wT) {
          var NT, yT;
          if (await (0, rd.n)(), !Sd) return void wT.asked.delete(TT);
          if (!(0, rd.h)()) return void(Rd = !0);
          const rT = window.devicePixelRatio,
            xT = null !== (NT = null === (yT = document.querySelector(wT.icon)) || void 0 === yT ? void 0 : yT.getBoundingClientRect().width) && void 0 !== NT ? NT : 0,
            YT = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16,
            GT = Math.round((xT > 0 ? xT : wT.fallbackRem * YT) * rT);
          try {
            await dT.gameBridge.query("blockIcon", {
              name: TT,
              size: GT,
              lineWidth: (0, Gd.d)(rT)
            }) || wT.asked.delete(TT)
          } catch {
            wT.asked.delete(TT)
          }
        }(TT.name, TT.slot).finally((() => {
          Md--, ld()
        })), ld())
      }), {
        timeoutMs: md
      }))
    }
    var bd = NT(39735),
      gd = NT(42215),
      ed = NT(42223),
      Ld = NT(5825),
      Ed = NT(5833);
    let cd = null,
      Kd = null;

    function jd(TT) {
      const wT = TT.startsWith(Ed.h),
        [NT, dT = NT, yT = NT] = (wT ? TT.slice(Ed.h.length) : TT).split(Ed.f);
      return {
        top: NT,
        left: dT,
        right: yT,
        half: wT
      }
    }

    function Pd(TT) {
      const wT = null === cd ? void 0 : (0, Ld.d)(TT),
        NT = void 0 === wT ? 0 : cd.codes[wT];
      return 0 === NT ? void 0 : cd.pool[NT - 1]
    }
    var qd = NT(5819);
    let zd = null,
      sd = null;
    let pd = null,
      nd = null;

    function vd(TT) {
      var wT, NT;
      return null !== (wT = null === (NT = nd) || void 0 === NT ? void 0 : NT.drawnBlockModelIconUrl(TT)) && void 0 !== wT ? wT : null
    }
    var Jd = NT(39702),
      Od = NT(39726);
    const Cd = "item:";
    let Zd = null,
      Id = null,
      td = null,
      Qd = null,
      Hd = !1,
      Ty = !1;

    function wy() {
      return Ty || (Ty = !0, (pd ??= NT.e(4).then((() => NT(63962))).then((TT => (nd = TT, !0)), (TT => (console.warn("Block model icons failed to load, so model blocks show their flat sprite", TT), !1))), pd).then((TT => {
        TT && (0, yd.e)()
      }))), td ??= Promise.all([(0, qd.f)(), (Kd ??= NT.e(1).then((() => NT(63954))).then((TT => {
        let {
          BLOCK_FACE_RUNS: wT,
          BLOCK_FACES: NT,
          MAX_FACE_ITEM_ID: dT
        } = TT;
        cd = {
          codes: (0, Ed.v)(wT, dT + 1),
          pool: NT.split(Ed.n).map(jd)
        }
      }), (TT => {
        throw Kd = null, TT
      })), Kd), (0, Od.g)(), NT.e(266).then((() => NT(37370)))]).then((TT => {
        let [, , wT, NT] = TT;
        wT.followBundledTextures(), Zd = wT, Id = NT, (0, yd.e)()
      }), (TT => {
        td = null, console.warn("[bloxd-wasm-client] the item icon tables did not load, so item icons stay blank", TT)
      })), td
    }

    function Ny(TT) {
      var wT, NT;
      return null !== (wT = null === (NT = (0, Jd.j)()) || void 0 === NT ? void 0 : NT.textureUrl(TT)) && void 0 !== wT ? wT : Zd.itemSpriteUrl(TT)
    }

    function dy(TT) {
      var wT, NT;
      return null !== (wT = null === (NT = (0, Jd.j)()) || void 0 === NT ? void 0 : NT.textureUrl(TT)) && void 0 !== wT ? wT : Zd.blockTextureUrl(TT)
    }

    function yy(TT) {
      var wT;
      return null !== (wT = (0, qd.c)(TT)) && void 0 !== wT ? wT : TT
    }

    function ry(TT) {
      const wT = (0, Jd.j)();
      return null !== wT && (null !== wT.textureUrl(yy(TT)) || function(TT) {
        var wT, NT;
        return null !== (wT = null === (NT = nd) || void 0 === NT ? void 0 : NT.blockModelIconModels(TT)) && void 0 !== wT ? wT : [TT]
      }(TT).some((TT => null !== wT.modelUrl(TT))))
    }

    function xy(TT, wT) {
      var NT, dT, yT;
      return null !== (NT = null !== (dT = null !== (yT = dy(TT)) && void 0 !== yT ? yT : null === wT || void 0 === wT ? void 0 : wT.rotated[TT]) && void 0 !== dT ? dT : null === wT || void 0 === wT ? void 0 : wT.animated[TT]) && void 0 !== NT ? NT : Zd.notFoundUrl()
    }

    function Yy(TT) {
      return void 0 !== (0, Ld.d)(TT) ? TT : /^[1-9][0-9]*$/.test(TT) ? (0, Ld.f)(Number(TT)) : void 0
    }

    function Gy(TT) {
      var wT;
      if (TT.startsWith(Cd)) {
        var NT;
        const wT = (0, qd.c)(TT.slice(5));
        return null !== (NT = void 0 === wT ? null : Ny(wT)) && void 0 !== NT ? NT : Zd.notFoundUrl()
      }
      return null !== (wT = Zd.particleUrl(TT)) && void 0 !== wT ? wT : Zd.notFoundUrl()
    }

    function oy(TT, wT) {
      return "StairsBlock" === TT ? TT : wT ? "SlabBlock" : "CubeBlock"
    }
    const Vy = {
        async blockIcon(TT) {
          var wT;
          let {
            name: dT,
            size: yT,
            lineWidth: rT
          } = TT;
          await wy();
          const xT = null !== (wT = Yy(dT)) && void 0 !== wT ? wT : dT,
            YT = function(TT, wT, NT) {
              return null !== nd && nd.hasBlockModelIcon(TT) ? nd.getBlockModelIconUrl(TT, wT, NT) : null
            }(xT, yT, rT);
          if (null !== YT) return YT;
          const GT = Pd(xT),
            oT = (0, Ld.d)(xT),
            VT = void 0 === oT || null === Id ? void 0 : Id.itemTypeNameOf(oT);
          if (null === Zd || void 0 === GT) return "";
          const hT = [GT.top, GT.left, GT.right].some((TT => null === dy(TT))),
            mT = hT ? await (Qd ??= NT.e(10).then((() => NT(37636))).then((TT => (Hd && (Hd = !1, (0, yd.e)()), {
              rotated: TT.rotatedBlockTextures,
              animated: TT.animatedBlockTextures
            })), (TT => (Qd = null, Hd = !0, console.warn("[bloxd-wasm-client] the built block atlas did not load, so some block icons stay blank", TT), null))), Qd) : null;
          if (hT && null === mT) return "";
          const WT = {
              top: xy(GT.top, mT),
              left: xy(GT.left, mT),
              right: xy(GT.right, mT),
              itemType: oy(VT, GT.half)
            },
            BT = (0, Jd.g)(),
            FT = 0 === BT ? xT : `${xT}#${BT}`;
          return (await (zd ??= NT.e(2).then((() => NT(63957))).then((TT => (sd = TT, TT)), (TT => {
            throw zd = null, TT
          })), zd)).drawBlockIconUrl(FT, yT, rT, (() => WT))
        }
      },
      hy = {
        itemIcon: function(TT) {
          var wT, NT, yT, rT;
          if (null === Zd) return wy(), dT.DEFAULT_CLIENT_PAGE_SOURCES.lookups.itemIcon(TT);
          if ((0, gd.e)(TT)) return {
            kind: "icon",
            url: null !== (NT = null !== (yT = null === (rT = (0, Jd.j)()) || void 0 === rT ? void 0 : rT.textureUrl(TT)) && void 0 !== yT ? yT : Zd.ingameIconUrl(TT)) && void 0 !== NT ? NT : Zd.notFoundUrl()
          };
          if (TT.startsWith(gd.c)) return {
            kind: "icon",
            url: Gy(TT.slice(gd.c.length))
          };
          if (0 === (0, Ld.g)()) return (0, ed.e)(), dT.DEFAULT_CLIENT_PAGE_SOURCES.lookups.itemIcon(TT);
          const xT = null !== (wT = Yy(TT)) && void 0 !== wT ? wT : TT,
            YT = (0, Ld.d)(xT),
            GT = void 0 === YT ? void 0 : Id.itemTypeNameOf(YT);
          if (void 0 !== Pd(xT)) return {
            kind: "drawnBlock"
          };
          const oT = function(TT) {
            var wT;
            return null !== (wT = Ny(yy(TT))) && void 0 !== wT ? wT : Zd.notFoundUrl()
          }(xT);
          if (function(TT) {
              return null !== nd && nd.hasBlockModelIcon(TT)
            }(xT) && !ry(xT)) return {
            kind: "model",
            url: oT,
            drawn: vd(xT)
          };
          if ("Gun" === GT) return {
            kind: "gun",
            url: oT
          };
          if (void 0 !== YT && "GrayscaleArmour" === Id.itemTypeOf(YT) || Object.hasOwn(bd.d, xT)) {
            var VT;
            const wT = null !== (VT = (0, bd.f)(TT)) && void 0 !== VT ? VT : (0, bd.f)(xT);
            if (wT) return {
              kind: "item",
              url: oT,
              tint: wT
            }
          }
          return {
            kind: "item",
            url: oT
          }
        },
        hasIcon: function(TT) {
          return void 0 !== Yy(TT) || (0, gd.e)(TT) || TT.startsWith(gd.c)
        },
        isItemName: function(TT) {
          return void 0 !== Yy(TT)
        }
      };

    function my() {
      (0, dT.installPageSources)({
        commands: {
          ...dT.DEFAULT_CLIENT_PAGE_SOURCES.commands,
          setChunkAddDistance: xd.m,
          prewarmCreativeIcons: Ud
        },
        queries: Vy,
        lookups: {
          ...dT.DEFAULT_CLIENT_PAGE_SOURCES.lookups,
          ...hy,
          Vk: xd.f,
          drawCallStats: Yd.j,
          iconsDrawAhead: fd
        }
      }), (0, yd.e)(), wy(), (0, nw.isWebKit)() || (0, rd.n)(), Fd || (Fd = !0, hT.h.subscribe("gameJoined", (() => {
        var TT;
        Sd = !1, null === (TT = ud) || void 0 === TT || TT(), ud = null;
        for (const {
            name: wT,
            slot: NT
          }
          of Dd.splice(0)) NT.asked.delete(wT)
      })), hT.h.subscribe("gamePlayable", (() => {
        Sd = !0, kd()
      })), dT.gameBridge.subscribe("inventory", kd), dT.gameBridge.subscribe("itemIconsVersion", (() => {
        Ad.clear(), kd()
      })))
    }
    var Wy = NT(716),
      By = NT(42231);

    function Fy(TT) {
      return TT.map(Math.floor).join(" ")
    }

    function Ry(TT) {
      return null === TT.amount || 1 === TT.amount ? TT.name : `${TT.amount} ${TT.name}`
    }
    var Sy = NT(41906);

    function Ay(TT) {
      var wT, NT, dT;
      if (!TT) return Sy.g;
      const yT = TT.playerFeet();
      if (!yT) return "The player isn't in the world yet, so nothing in it can be seen.";
      const {
        slots: rT,
        heldSlot: xT
      } = TT.inventory();
      return function(TT) {
        const wT = [];
        null !== TT.game && wT.push(`Game: ${TT.game}.`);
        const NT = null === TT.health ? "" : `, health ${Math.round(TT.health)}${null===TT.maxHealth?"":` of ${Math.round(TT.maxHealth)}`}`;
        wT.push(`The player (the creator) stands at ${Fy(TT.position)}${NT}, ${TT.creative?"in":"not in"} creative mode.`);
        const dT = TT.slots[TT.heldSlot];
        wT.push(dT ? `Holding (slot ${TT.heldSlot}): ${Ry(dT)}.` : `Holding nothing (slot ${TT.heldSlot} is empty).`);
        const yT = TT.slots.flatMap(((TT, wT) => TT ? [`slot ${wT}: ${Ry(TT)}`] : []));
        wT.push(yT.length > 0 ? `Inventory: ${yT.join(", ")}.` : "Inventory: empty.");
        const rT = wT => Math.hypot(wT.position[0] - TT.position[0], wT.position[1] - TT.position[1], wT.position[2] - TT.position[2]),
          xT = [...TT.nearby].sort(((TT, wT) => rT(TT) - rT(wT)));
        if (0 === xT.length) wT.push("No other players or mobs are near enough to see.");
        else {
          wT.push("Near them, nearest first:");
          for (const TT of xT.slice(0, 20)) {
            const NT = "player" === TT.kind ? `player "${TT.name||"?"}"` : TT.name && TT.name !== TT.kind ? `${TT.kind} "${TT.name}"` : TT.kind,
              dT = Math.round(rT(TT));
            wT.push(`- ${NT} at ${Fy(TT.position)}, ${dT} block${1===dT?"":"s"} away`)
          }
          xT.length > 20 && wT.push(`- and ${xT.length-20} more further away`)
        }
        return TT.droppedItems > 0 && wT.push(`${TT.droppedItems} dropped item${1===TT.droppedItems?" is":"s are"} on the ground nearby.`), wT.join("\n")
      }({
        game: null !== (wT = (0, Cw.e)().gameNameWithVariation) && void 0 !== wT ? wT : null,
        position: yT,
        health: null !== (NT = oT.b.get("_health")) && void 0 !== NT ? NT : null,
        maxHealth: null !== (dT = oT.b.get("_totalMaxHealth")) && void 0 !== dT ? dT : null,
        creative: !0 === oT.b.get("creative"),
        heldSlot: xT,
        slots: rT,
        nearby: TT.nearby(),
        droppedItems: TT.droppedItems()
      })
    }

    function Dy(TT) {
      if (null === TT || void 0 === TT || !TT.isCoreRunning) return null;
      const {
        api: wT,
        chunks: NT,
        items: dT,
        tables: yT
      } = TT;
      return {
        playerFeet() {
          const TT = wT.XM(wT.localId);
          return null !== TT && void 0 !== TT && TT.every(Number.isFinite) ? TT : null
        },
        chunkBlocks: TT => NT.isLoaded(TT[0], TT[1], TT[2]) ? (TT, wT, dT) => NT.mV(TT, wT, dT) : null,
        blockName: TT => yT.nameOfId(TT),
        inventory: () => ({
          slots: dT.playerItems().map((TT => TT ? {
            name: TT.name,
            amount: TT.amount
          } : null)),
          heldSlot: dT.selectedSlot
        }),
        nearby() {
          const NT = [];
          for (let yT = 0; yT < wT.idStr.length; yT++) {
            var dT;
            const rT = wT.idStr[yT],
              xT = wT.serverIds[yT],
              YT = wT.kinds[yT];
            if (null === rT || wT.isLocal(xT) || YT >>> ET.b !== ET.q.Lifeform) continue;
            const GT = wT.XM(xT),
              oT = Wy.g[YT & ET.e];
            GT && void 0 !== oT && NT.push({
              kind: "Player" === oT ? "player" : oT,
              name: null !== (dT = TT.clientApi.getEntityName(rT)) && void 0 !== dT ? dT : null,
              position: GT
            })
          }
          return NT
        },
        droppedItems() {
          let TT = 0;
          for (let NT = 0; NT < wT.idStr.length; NT++) null !== wT.idStr[NT] && wT.kinds[NT] >>> ET.b === ET.q.Item && TT++;
          return TT
        }
      }
    }
    const My = {
        worldCodeAiChunk: TT => Promise.resolve(function(TT, wT) {
          if (!TT) return Sy.e;
          const NT = TT.playerFeet();
          if (!NT) return "The player isn't in the world yet, so no blocks can be seen.";
          const dT = LT.e.ph,
            yT = (0, By.j)(null !== wT && void 0 !== wT ? wT : NT, dT),
            rT = TT.chunkBlocks(yT);
          return rT ? (0, By.b)(yT, dT, ((wT, NT, dT) => {
            const yT = rT(wT, NT, dT);
            return 0 === yT ? null : TT.blockName(yT).split("|")[0]
          }), NT) : `The chunk from ${yT.join(" ")} isn't loaded: only chunks near the player are. The player's feet are at ${NT.map(Math.floor).join(" ")}.`
        }(Dy((0, xT.k)()), TT)),
        worldCodeAiGameState: () => Promise.resolve(Ay(Dy((0, xT.k)())))
      },
      uy = function(TT) {
        const wT = EN(),
          dT = EN(),
          yT = new Set,
          rT = new Set,
          xT = () => {
            var wT, NT;
            return null !== (wT = null === (NT = TT.runtime()) || void 0 === NT ? void 0 : NT.currentViewer) && void 0 !== wT ? wT : null
          };
        let YT = null,
          GT = null;
        const oT = (TT, wT) => ({
            current: TT,
            watch(NT) {
              let dT = TT();
              return wT.add((() => {
                const wT = TT();
                wT !== dT && (dT = wT, NT(wT))
              }))
            }
          }),
          VT = TT => ({
            watch: wT => (TT.add(wT), () => {
              TT.delete(wT)
            })
          }),
          WT = TT => {
            const wT = xT(),
              NT = null === wT || void 0 === wT ? void 0 : wT.view;
            wT && NT && wT.seek(Math.max(0, Math.min(NT.totalTicks - 1, NT.wm + TT * fT.Md)))
          },
          BT = {
            replay: oT((() => {
              var TT;
              const wT = xT(),
                NT = null !== (TT = null === wT || void 0 === wT ? void 0 : wT.view) && void 0 !== TT ? TT : null;
              return null === wT || null === NT || NT.state === fT.xd.None ? (YT = null, null) : (YT = (0, mT.k)(YT, {
                id: wT.id,
                wm: NT.wm,
                totalTicks: NT.totalTicks,
                km: fT.Md,
                playing: NT.state === fT.xd.Playing,
                speed: NT.speed,
                cameraMode: NT.cameraMode,
                freecam: "freecam" === NT.cameraMode
              }), YT)
            }), wT),
            replayEdits: oT((() => {
              var TT;
              const wT = xT(),
                NT = null !== (TT = null === wT || void 0 === wT ? void 0 : wT.view) && void 0 !== TT ? TT : null;
              return null === wT || null === NT || NT.state === fT.xd.None ? (GT = null, null) : (GT = (0, mT.k)(GT, {
                cameraKeyframes: [...wT.keyframes],
                playbackMark: NT.mark,
                fileName: wT.fileName,
                unsavedChanges: wT.unsavedChanges,
                suggestSaveAs: wT.suggestSaveAs
              }), GT)
            }), wT),
            replayRecorder: oT((() => {
              var wT, NT;
              return null !== (wT = null === (NT = TT.runtime()) || void 0 === NT ? void 0 : NT.recorder.current) && void 0 !== wT ? wT : gN.e.states.replayRecorder.current()
            }), dT),
            replayVideoExporting: {
              current: lN.b,
              watch: TT => (0, hT.i)("replayViewer|videoExportChanged", (() => {
                TT((0, lN.b)())
              }))
            }
          },
          FT = {
            replayUiActionRequested: VT(rT),
            replayViewerRequested: VT(yT)
          },
          RT = TT => {
            for (const wT of yT) wT(TT)
          },
          ST = () => {
            var dT;
            !0 === (null === (dT = xT()) || void 0 === dT ? void 0 : dT.isOpen) && Promise.all([NT.e(132), NT.e(91)]).then((() => NT(63948))).then((NT => {
              let {
                startWasmReplayVideoExport: dT
              } = NT;
              return dT({
                viewer: xT,
                canvas: () => {
                  var wT, NT;
                  return null !== (wT = null === (NT = TT.canvas) || void 0 === NT ? void 0 : NT.call(TT)) && void 0 !== wT ? wT : null
                },
                watchViewer: wT.add,
                requestViewer: RT
              })
            }), (TT => {
              console.error("Couldn't load the video export", TT), WN.NotificationProvider.showAlertPopup({
                title: "Video export failed",
                subtitle: "Check your connection, then try again."
              })
            })).catch((TT => {
              console.error("The video export failed", TT)
            }))
          },
          AT = {
            replayAction(TT) {
              if ((0, lN.b)()) return;
              const wT = xT();
              switch (TT) {
                case "replaySkipBack":
                  WT(-1);
                  break;
                case "replaySkipForward":
                  WT(1);
                  break;
                case "replaySpeedUp":
                case "replaySpeedDown":
                  null !== wT && void 0 !== wT && wT.view && wT.setSpeed((0, UN.h)(wT.view.speed, "replaySpeedUp" === TT ? "up" : "down"));
                  break;
                case "replayRecordKeyframe":
                  null === wT || void 0 === wT || wT.addKeyframe()
              }
            },
            setReplayPlaying(TT) {
              var wT, NT;
              (0, lN.b)() || (TT ? null === (wT = xT()) || void 0 === wT || wT.play() : null === (NT = xT()) || void 0 === NT || NT.pause())
            },
            seekReplay(TT) {
              var wT;
              let {
                wm: NT,
                ignorePlaybackMark: dT
              } = TT;
              null === (wT = xT()) || void 0 === wT || wT.seek(NT, null !== dT && void 0 !== dT && dT)
            },
            setReplayCameraMode(TT) {
              var wT;
              null === (wT = xT()) || void 0 === wT || wT.setCameraMode(TT)
            },
            syncReplayCameraMode() {},
            setReplayCameraKeyframe(TT) {
              var wT;
              null === (wT = xT()) || void 0 === wT || wT.setKeyframe(TT)
            },
            moveReplayCameraKeyframe(TT) {
              var wT;
              let {
                from: NT,
                to: dT
              } = TT;
              null === (wT = xT()) || void 0 === wT || wT.moveKeyframe(NT, dT)
            },
            deleteReplayCameraKeyframes(TT) {
              var wT;
              let {
                start: NT,
                end: dT
              } = TT;
              null === (wT = xT()) || void 0 === wT || wT.deleteKeyframes(NT, dT)
            },
            setReplayPlaybackMark(TT) {
              var wT;
              null === (wT = xT()) || void 0 === wT || wT.setMark(TT)
            },
            cropReplay(TT) {
              var wT, NT;
              let {
                start: dT,
                end: yT
              } = TT;
              return !(0, lN.b)() && (null !== (wT = null === (NT = xT()) || void 0 === NT ? void 0 : NT.crop(dT, yT)) && void 0 !== wT && wT)
            },
            holdReplayForShaderPackFailure(TT) {
              const wT = xT();
              wT && (wT.holdForShaderPackFailure(), function(TT) {
                Promise.resolve().then((() => NT(5364))).then((wT => {
                  let {
                    shaderPackPage: NT
                  } = wT;
                  NT.block(TT)
                })).catch((TT => {
                  console.warn("[bloxd-wasm-client] the shader pack could not be blocked", TT)
                }))
              }(TT))
            },
            exportReplayVideo() {
              ST()
            },
            toggleRecording() {
              var wT;
              null === (wT = TT.runtime()) || void 0 === wT || wT.recorder.toggleRecording()
            },
            saveClip() {
              var wT;
              null === (wT = TT.runtime()) || void 0 === wT || wT.recorder.saveClip()
            },
            setRecorderPrefs(wT) {
              var NT;
              let {
                clipping: dT,
                clipSeconds: yT
              } = wT;
              null === (NT = TT.runtime()) || void 0 === NT || NT.recorder.setPrefs(dT, yT)
            },
            setReplayViewerOpen(wT) {
              var NT;
              (0, bw.e)(wT) && (null === (NT = TT.runtime()) || void 0 === NT || NT.recorder.viewerShown(wT))
            },
            recordFlyingMiddleText(wT) {
              var NT;
              let {
                content: dT,
                AT: yT,
                angle: rT,
                DT: xT
              } = wT;
              null === (NT = TT.runtime()) || void 0 === NT || NT.recorder.recordFlyingText(JSON.stringify(dT), yT, rT, xT)
            },
            dragReplayCamera(wT) {
              var NT;
              let {
                dx: dT,
                dy: yT
              } = wT;
              null === (NT = TT.freecam()) || void 0 === NT || NT.drag(dT, yT)
            },
            moveReplayFreecam(wT) {
              var NT;
              null === (NT = TT.freecam()) || void 0 === NT || NT.move(wT)
            },
            holdReplayFreecamVertical(wT) {
              var NT;
              let {
                action: dT,
                held: yT
              } = wT;
              null === (NT = TT.freecam()) || void 0 === NT || NT.holdVertical(dT, yT)
            }
          },
          DT = TT => {
            var wT;
            const NT = xT(),
              dT = null !== (wT = null === NT || void 0 === NT ? void 0 : NT.view) && void 0 !== wT ? wT : null;
            eN.has(TT) ? (TT => {
              for (const wT of rT) wT(TT)
            })(TT) : LN.has(TT) ? AT.replayAction(TT) : "replayPlayPause" === TT ? NT && dT && dT.state !== fT.xd.None && AT.setReplayPlaying(dT.state !== fT.xd.Playing) : "replayChangeCameraMode" === TT ? null === NT || void 0 === NT || NT.cycleCameraMode() : "replayExit" === TT ? !0 === (null === NT || void 0 === NT ? void 0 : NT.inPlayback) && (0, Cw.p)((0, bN.g)()) : "replayExportVideo" === TT && ST()
          };
        let MT = !1;
        return {
          states: BT,
          events: FT,
          commands: AT,
          lookups: {
            replayCamera() {
              var wT, NT, dT;
              return !0 !== (null === (wT = xT()) || void 0 === wT ? void 0 : wT.isOpen) ? null : null !== (NT = null === (dT = TT.cameraView) || void 0 === dT ? void 0 : dT.call(TT)) && void 0 !== NT ? NT : null
            },
            leaveGameReloadsPage() {
              var TT;
              return !0 === (null === (TT = xT()) || void 0 === TT ? void 0 : TT.inPlayback)
            }
          },
          feed: {
            viewerChanged: () => {
              var TT;
              const NT = !0 === (null === (TT = xT()) || void 0 === TT ? void 0 : TT.inPlayback);
              NT !== MT && (MT = NT, hT.h.Xh("connectedGameChanged")), wT.fire()
            },
            recorderChanged: dT.fire,
            keyDown: TT => {
              var wT;
              switch (TT) {
                case "recordGame":
                  return void AT.toggleRecording();
                case "recordClip":
                  return void((0, bw.b)() || AT.saveClip())
              }(0, lN.b)() || ("replayViewerOpen" !== TT ? TT.startsWith("replay") && ((0, bw.b)() || !0 === (null === (wT = xT()) || void 0 === wT ? void 0 : wT.inPlayback)) && DT(TT) : RT("toggle"))
            }
          }
        }
      }({
        runtime: yT.n,
        cameraView: () => {
          var TT;
          const wT = null === (TT = (0, xT.k)()) || void 0 === TT ? void 0 : TT.renderFrame;
          if (!wT) return null;
          const [NT, dT, yT] = wT.cameraPosition, [rT, YT, GT] = wT.cameraDirection;
          return {
            position: [NT, dT, yT],
            direction: [rT, YT, GT]
          }
        },
        canvas: () => {
          var TT, wT, NT;
          return null !== (TT = null === (wT = (NT = (0, rT.K)()).canvas) || void 0 === wT ? void 0 : wT.call(NT)) && void 0 !== TT ? TT : null
        },
        freecam: yT.k
      }),
      fy = {
        states: {
          ...Dw,
          ...Xw.m,
          ...uy.states,
          ...KN,
          ...HT
        },
        events: {
          ...Mw,
          ...bT,
          ...Xw.i,
          ...qT.e,
          ...tN.h,
          ...uy.events,
          ...jN,
          ...PT.j
        },
        commands: {
          ...jT,
          ...fw,
          ...eT,
          ...Xw.e,
          ...SN,
          ...IN,
          ...PT.i,
          ...tw,
          ...uy.commands,
          ...vN,
          ...Tw,
          ...dd,
          ...Uw
        },
        queries: {
          ...Xw.j,
          ...My
        },
        lookups: {
          ...kw,
          ...OT,
          ...tN.j,
          ...uy.lookups,
          ...KT,
          ...XN,
          ...Nd,
          ...ww
        }
      };

    function ky() {
      (0, YT.f)(lT.p), (0, yT.o)(uy.feed), (0, qT.i)(), DN(), JN || (JN = !0, (0, lT.l)(pT.s, (TT => {
        const wT = (0, vT.d)(pT.s, TT);
        (0, vT.c)(wT) && hT.h.Xh("showShopFromServer", {
          toggle: wT.bT,
          gT: wT.gT
        }, !0)
      })), (0, lT.l)(uT.rc.OverShopInfo, (TT => {
        const wT = (0, vT.g)(TT);
        (0, vT.c)(wT) && hT.h.Xh("overShopInfo", wT.info, !0)
      })), (0, lT.l)(uT.rc.ShowShopTutorial, (() => {
        hT.h.Xh("showShopTutorial", null, !0)
      }))), aN || (aN = !0, (0, lT.g)((() => {
        var TT;
        (0, PN.resetLeaveEvents)(), null === (TT = pN) || void 0 === TT || TT(), pN = (0, lT.e)() ? (0, zN.onVisitSessionGameServerConnected)(lT.e) : null, (0, lT.e)() || hT.h.pR()
      })), (0, lT.l)(uT.rc.SetCookie, (TT => {
        const wT = (0, vT.g)(TT),
          NT = (0, Cw.e)().gameNameWithVariation;
        (0, vT.c)(wT) && "string" === typeof wT.key && null !== NT && (0, qN.setCookie)(NT, wT.key, wT.value)
      })), (0, lT.l)(uT.rc.LeaveValues, (TT => {
        const wT = (0, vT.g)(TT);
        if ((0, vT.c)(wT) && "string" === typeof wT.leaveEventType) {
          const {
            leaveEventType: TT,
            category: NT,
            subCategory: dT,
            value: yT
          } = wT;
          (0, PN.updateLeaveValue)({
            leaveEventType: TT,
            category: NT,
            subCategory: dT,
            value: yT
          })
        }
      })), (0, lT.l)(uT.rc.CustomAnalyticsEvent, (TT => {
        const wT = (0, vT.g)(TT);
        if ((0, vT.c)(wT) && "string" === typeof wT.cat1) {
          const {
            cat1: TT,
            cat2: NT,
            cat3: dT,
            value: yT
          } = wT;
          (0, PN.logCustomAnalyticsEvent)({
            cat1: TT,
            cat2: NT,
            cat3: dT,
            value: yT
          })
        }
      })), (0, lT.l)(uT.rc.ProgressionEvent, (TT => {
        const wT = (0, vT.g)(TT);
        if ((0, vT.c)(wT)) {
          const {
            type: TT,
            location1: NT,
            location2: dT,
            location3: yT,
            score: rT
          } = wT;
          (0, PN.logProgressionEvent)({
            type: TT,
            location1: NT,
            location2: dT,
            location3: yT,
            score: rT
          })
        }
      })), (0, lT.l)(uT.rc.ResourceEvent, (TT => {
        const wT = (0, vT.g)(TT);
        if ((0, vT.c)(wT)) {
          const {
            type: TT,
            resourceType: NT,
            amount: dT,
            category: yT,
            itemName: rT
          } = wT;
          (0, PN.logResourceEvent)({
            type: TT,
            resourceType: NT,
            amount: dT,
            category: yT,
            itemName: rT
          })
        }
      })), (0, lT.l)(uT.rc.LeaderboardResponse, (TT => {
        const wT = (0, vT.g)(TT);
        if ((0, vT.c)(wT)) {
          const {
            category: TT,
            timeframe: NT,
            seeTop: dT,
            data: yT
          } = wT;
          hT.h.Xh("leaderboardResponse", {
            category: TT,
            timeframe: NT,
            seeTop: dT,
            data: yT
          })
        }
      })), (0, lT.l)(pT.y, (TT => {
        const wT = (0, vT.d)(pT.y, TT);
        "string" === typeof wT && (0, sN.e)(TT.conn, wT)
      })), (0, lT.l)(pT.z, (TT => {
        const wT = (0, vT.d)(pT.z, TT);
        "string" === typeof wT && console.error(`[logErrorToConsole]: ${wT}`)
      }))), ZT(), (0, tN.c)(), Iw || (Iw = !0, (0, lT.l)(pT.k, (TT => {
        const wT = (0, vT.d)(pT.k, TT);
        void 0 !== wT && (0, Zw.r)(wT)
      }))), xN(), aw(), yw || (yw = !0, (0, rT.r)(rw)), dT.gameBridge.attach(fy), my()
    }
  },
  39726: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => xT,
      g: () => YT
    });
    var dT = NT(39731);
    let yT = null,
      rT = null;

    function xT() {
      return yT ??= NT.e(84).then((() => NT(43360))).catch((TT => {
        throw yT = null, TT
      })), yT
    }

    function YT() {
      return rT ??= Promise.all([xT(), (0, dT.i)()]).then((TT => {
        let [wT] = TT;
        return wT
      }), (TT => {
        throw rT = null, TT
      })), rT
    }
  },
  39611: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => yT
    });
    const dT = {
      wait: function(TT) {
        return new Promise((wT => {
          setTimeout(wT, TT)
        }))
      },
      stallMs: 2e4
    };
    class yT {
      constructor(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : dT;
        this.url = TT, this.options = wT, this.timing = NT, this.fetched = null, this.fetchAbort = null, this.scriptUrl = void 0, this.scriptUrl = TT
      }
      ready() {
        if (null === this.fetched) {
          const TT = new AbortController;
          this.fetchAbort = TT, this.fetched = this.fetchWithRetries(TT.signal).then((wT => (this.fetchAbort === TT && (this.fetchAbort = null), wT)))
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
      async fetchWithRetries(TT) {
        for (let wT = 0;; wT++) {
          const NT = new URL(this.url);
          if (wT > 0 && NT.searchParams.set("cache-bust", `${Date.now()}-${wT}`), await this.fetchWhole(NT, TT)) return this.scriptUrl = NT, !0;
          if (wT >= 3 || TT.aborted) return !1;
          if (await this.timing.wait(500 * 2 ** wT), TT.aborted) return !1
        }
      }
      async fetchWhole(TT, wT) {
        const NT = new AbortController;
        let dT;
        const yT = () => {
            clearTimeout(dT), dT = setTimeout((() => {
              NT.abort()
            }), this.timing.stallMs)
          },
          rT = () => {
            NT.abort()
          };
        wT.addEventListener("abort", rT, {
          once: !0
        }), yT();
        try {
          var xT;
          const wT = await fetch(TT, {
            signal: NT.signal
          });
          if (!wT.ok) return !1;
          const dT = null === (xT = wT.body) || void 0 === xT ? void 0 : xT.getReader();
          if (!dT) return !1;
          for (;;) {
            const {
              done: TT
            } = await dT.read();
            if (TT) return !0;
            yT()
          }
        } catch {
          return !1
        } finally {
          clearTimeout(dT), wT.removeEventListener("abort", rT)
        }
      }
    }
  },
  39735: (TT, wT, NT) => {
    function dT(TT) {
      let wT = rT[TT];
      const NT = TT.split(" ");
      if (NT.splice(NT.length - 2, 2), NT.length > 0) {
        const TT = NT.join(" "),
          dT = yT[TT];
        dT && (wT = dT)
      }
      return wT
    }
    NT.d(wT, {
      d: () => rT,
      f: () => dT
    });
    const yT = {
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
      rT = {
        "Wood Helmet": [163, 120, 69],
        "Wood Chestplate": [163, 120, 69],
        "Wood Leggings": [163, 120, 69],
        "Wood Boots": [163, 120, 69],
        "Wood Gauntlets": [163, 120, 69]
      }
  },
  41081: (TT, wT, NT) => {
    NT.d(wT, {
      c: () => dT
    });
    const dT = {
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
  37381: (TT, wT, NT) => {
    NT.d(wT, {
      c: () => dT,
      d: () => yT
    });
    const dT = "bedwarsQuickBuy",
      yT = ["damage", "protection", "generator"]
  },
  7281: (TT, wT, NT) => {
    NT.d(wT, {
      c: () => dT
    });
    const dT = ["Damage", "Damage Reduction", "Speed", "VoidJump", "Fist", "Frozen", "Hydrated", "Invisible", "Jump Boost", "Poisoned", "Slowness", "Weakness", "Health Regen", "Healing Pulse", "Haste", "Double Jump", "Heat Resistance", "Gliding", "Boating", "Obsidian Boating", "Riding", "Bunny Hop", "FallDamage", "Feather Falling", "Thief", "X-Ray Vision", "Mining Yield", "Brain Rot", "Rested Damage", "Rested Haste", "Rested Speed", "Rested Farming Yield", "Rested Aura", "Blindness", "Pickpocketer", "Lifesteal", "Bounciness", "Air Walk", "Wall Climbing", "Thorns", "Poopy", "Glowing", "Night Vision", "Irradiated", "Draugr Knight Head", "Draugr Warper Head", "Magma Golem Head", "Mystery Fish", "Damage Enchantment", "Critical Damage Enchantment", "Attack Speed Enchantment", "Protection Enchantment", "Health Enchantment", "Health Regen Enchantment", "Stomp Damage Enchantment", "Knockback Resist Enchantment", "Arrow Speed Enchantment", "Arrow Damage Enchantment", "Quick Charge Enchantment", "Break Speed Enchantment", "Momentum Enchantment", "Mining Yield Enchantment", "Farming Yield Enchantment", "Mining Aura Enchantment", "Digging Aura Enchantment", "Lumber Aura Enchantment", "Farming Aura Enchantment", "Vertical Knockback Enchantment", "Horizontal Knockback Enchantment", "Firecracker Cooldown Enchantment", "Firecracker Boost Enchantment", "Gliding Speed Enchantment", "Self Yield", "Friends", "Riding Speed", "Feed Aura", "Double Poop", "Mob Slayer", "Rainbow Wool", "Pack Leader", "Max Health", "Poison Claws", "Mob Yield", "Antlers Bonus", "Health", "HealthShield", "Cross", "Friendship", "Dotted Friendship", "Hunger", "Empty Hunger", "Pixelated Heart", "Question Mark", "Trader Black", "Trader Blue", "Trader Piggy"]
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);