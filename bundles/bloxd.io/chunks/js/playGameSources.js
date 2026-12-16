export const id = 66;
export const ids = [66];
export const modules = {
  44082: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => ow,
      g: () => uw,
      i: () => Dw
    });
    const Fw = 6e3;

    function Dw(ww, Pw) {
      return [Math.floor(ww[0] / Pw) * Pw, Math.floor(ww[1] / Pw) * Pw, Math.floor(ww[2] / Pw) * Pw]
    }

    function uw(ww) {
      const Pw = (null !== ww && void 0 !== ww ? ww : "").match(/-?\d+(?:\.\d+)?/g);
      return Pw && Pw.length >= 3 ? [Number(Pw[0]), Number(Pw[1]), Number(Pw[2])] : null
    }

    function jw(ww, Pw) {
      return ww === Pw ? String(ww) : `${ww}-${Pw}`
    }

    function pw(ww, Pw, Uw, Fw) {
      const Dw = [];
      let uw = new Map;
      for (let jw = ww[2]; jw < ww[2] + Pw; jw++) {
        const pw = new Map;
        let ow = ww[0];
        for (; ow < ww[0] + Pw;) {
          const Dw = Fw(ow, Uw, jw);
          let Lw = ow;
          for (; Lw + 1 < ww[0] + Pw && Fw(Lw + 1, Uw, jw) === Dw;) Lw++;
          if (null !== Dw) {
            const ww = `${ow} ${Lw} ${Dw}`,
              Pw = uw.get(ww);
            Pw ? (Pw.z1 = jw, uw.delete(ww), pw.set(ww, Pw)) : pw.set(ww, {
              x0: ow,
              x1: Lw,
              z0: jw,
              z1: jw,
              name: Dw
            })
          }
          ow = Lw + 1
        }
        Dw.push(...uw.values()), uw = pw
      }
      return Dw.push(...uw.values()), Dw.sort(((ww, Pw) => ww.z0 - Pw.z0 || ww.x0 - Pw.x0)).map((ww => `x${jw(ww.x0,ww.x1)} z${jw(ww.z0,ww.z1)} ${ww.name}`))
    }

    function ow(ww, Pw, Uw, Dw) {
      let uw = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Fw;
      const ow = [ww[0] + Pw - 1, ww[1] + Pw - 1, ww[2] + Pw - 1],
        Lw = null !== Dw && Dw.every(((Pw, Uw) => Math.floor(Pw) >= ww[Uw] && Math.floor(Pw) <= ow[Uw])),
        Kw = [`The chunk from ${ww.join(" ")} to ${ow.join(" ")}. Each line is one layer (y), with boxes of one block: x from-to, z from-to, then the block. Air is left out.`];
      null !== Dw && Kw.push(`The player's feet are at ${Dw.map(Math.floor).join(" ")}, ${Lw?"in this chunk":"outside this chunk"}.`);
      const tw = [];
      for (let Fw = ww[1]; Fw <= ow[1]; Fw++) {
        const Dw = pw(ww, Pw, Fw, Uw).join("; "),
          uw = tw[tw.length - 1];
        (null === uw || void 0 === uw ? void 0 : uw.boxes) === Dw ? uw.to = Fw : tw.push({
          from: Fw,
          to: Fw,
          boxes: Dw
        })
      }
      const ew = tw.filter((ww => "" !== ww.boxes));
      0 === ew.length && Kw.push("It is all air.");
      let Qw = Kw.join("\n").length;
      for (const Fw of ew) {
        const ww = `y${jw(Fw.from,Fw.to)}: ${Fw.boxes}`;
        if (Qw += ww.length + 1, Qw > uw) {
          Kw.push(`Cut short: the layers from y${Fw.from} up aren't shown, as there are too many blocks.`);
          break
        }
        Kw.push(ww)
      }
      return Kw.join("\n")
    }
  },
  12047: (ww, Pw, Uw) => {
    function Fw(ww) {
      return !(!ww.lobbyLeaderboardInfo && !ww.lobbyManage)
    }
    Uw.d(Pw, {
      b: () => Fw
    })
  },
  12167: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => Dw
    });
    var Fw = Uw(18);

    function Dw() {
      return !Fw.d.get("isTouchScreen") && null !== document.pointerLockElement
    }
  },
  44076: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => Dw,
      g: () => jw
    });
    var Fw = Uw(7818);
    const Dw = "particle-",
      uw = new Set(Fw.e);

    function jw(ww) {
      return uw.has(ww)
    }
  },
  42302: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => jw,
      c: () => uw,
      d: () => Dw
    });
    const Fw = [.25, .5, 1, 2, 4, 8, 16];

    function Dw(ww, Pw) {
      const Uw = Fw;
      let Dw = Uw.indexOf(ww);
      return -1 === Dw && (Dw = Uw.findIndex((Pw => Pw >= ww)), -1 === Dw && (Dw = Uw.length - 1)), "up" === Pw ? Uw[Math.min(Dw + 1, Uw.length - 1)] : Uw[Math.max(Dw - 1, 0)]
    }

    function uw(ww) {
      return ww <= Fw[0]
    }

    function jw(ww) {
      return ww >= Fw[Fw.length - 1]
    }
  },
  12080: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => pw,
      f: () => uw,
      h: () => jw,
      l: () => ow
    });
    var Fw = Uw(2654);

    function Dw() {
      var ww, Pw;
      return null !== (ww = null === (Pw = Fw.b.get("_spectatorHud")) || void 0 === Pw ? void 0 : Pw.watchingId) && void 0 !== ww ? ww : null
    }

    function uw() {
      return null !== Dw()
    }

    function jw(ww) {
      return function() {
        uw() || ww(...arguments)
      }
    }

    function pw(ww, Pw) {
      if (null === ww || void 0 === ww) return !1;
      const Uw = Dw();
      return null === Uw ? Pw(ww) : `${ww}` === `${Uw}`
    }

    function ow(ww) {
      let Pw = Dw();
      return Fw.b.subscribe("_spectatorHud", (() => {
        const Uw = Dw();
        Uw !== Pw && (Pw = Uw, ww(Uw))
      }))
    }
  },
  41283: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => pw,
      g: () => jw
    });
    var Fw = Uw(6190);
    let Dw = null,
      uw = null;

    function jw() {
      return uw ??= Uw.e(311).then((() => Uw(41131))).then((ww => {
        let {
          ITEM_SPRITES: Pw,
          ITEM_SPRITES_WITHOUT_FILE: Uw,
          ITEM_FILES_WITHOUT_SPRITE: uw
        } = ww;
        Dw = function(ww, Pw, Uw) {
          const Dw = new Set,
            uw = (0, Fw.A)(Pw);
          let jw = 0;
          for (const [Fw, pw] of ww.entries()) Fw === uw[jw] ? jw++ : Dw.add(pw);
          if ("" !== Uw)
            for (const pw of Uw.split(Fw.y)) Dw.add(pw);
          return Dw
        }(Pw.split(Fw.y), Uw, uw)
      }), (ww => {
        throw uw = null, ww
      })), uw
    }

    function pw(ww) {
      var Pw, Uw;
      return null !== (Pw = null === (Uw = Dw) || void 0 === Uw ? void 0 : Uw.has(ww)) && void 0 !== Pw && Pw
    }
  },
  7755: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => sw,
      d: () => gw
    });
    var Fw = Uw(1759),
      Dw = Uw(25);
    var uw = Uw(472);
    var jw = Uw(797);
    var pw = Uw(4302),
      ow = Uw(7761),
      Lw = Uw(7791),
      Kw = Uw(7651);
    class tw {
      constructor(ww, Pw, Uw, Fw, Dw, uw) {
        this.id = ww, this.type = Pw, this.parameters = Uw, this.tearDownNotification = Fw, this.onDonePromise = Dw, this.resolveRequest = uw
      }
    }
    const ew = new Set(["primary-fire", "alt-fire", "TouchDig", "TouchInteract", "TouchBoost"]);
    class Qw {
      constructor(ww, Pw, Uw, Fw, Dw, uw) {
        this.id = ww, this.type = Pw, this.parameters = Uw, this.resolveRequest = Fw, this.onDonePromise = Dw, this.tearDownNotification = uw, this.mouseSub = null, this.stopInputActions = null, this.stopShellTicks = null, this.tickSub = null, this.implementation = void 0, this.isCompleted = !1;
        const jw = gw[Pw];
        if (!jw) throw console.error(`No QTE implementation registered for type: ${Pw}`), new Error(`No QTE implementation registered for type: ${Pw}`);
        this.implementation = new jw(Uw, (ww => {
          this.isCompleted = !0, this.resolveRequest(ww)
        }), this.tearDownNotification), this.setupInputHandlers()
      }
      setupInputHandlers() {
        this.mouseSub = Dw.l.subscribe("QTEMouseState", (ww => {
          let {
            isDown: Pw
          } = ww;
          this.isCompleted || this.implementation.handleMouseInput(Pw)
        })), this.stopInputActions = (0, Lw.i)((ww => {
          this.isCompleted || !ew.has(ww.action) && !(0, Lw.f)(ww) || this.implementation.handleMouseInput(ww.down)
        })), this.tickSub = Dw.l.subscribe("noaTick", (ww => {
          if (this.isCompleted) return;
          const Pw = ww / 1e3;
          this.implementation.handleTick(Pw)
        })), this.stopShellTicks = (0, ow.s)((() => {
          this.isCompleted || this.implementation.handleTick(pw.u / 1e3)
        }))
      }
      cleanup() {
        var ww, Pw;
        this.mouseSub && (Dw.l.unsubscribe(this.mouseSub), this.mouseSub = null), null === (ww = this.stopInputActions) || void 0 === ww || ww.call(this), this.stopInputActions = null, null === (Pw = this.stopShellTicks) || void 0 === Pw || Pw.call(this), this.stopShellTicks = null, this.tickSub && (Dw.l.unsubscribe(this.tickSub), this.tickSub = null)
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
    const hw = new Fw.d,
      Ew = new Map;
    let Zw = null;
    const gw = {
      progressBar: class {
        constructor(ww, Pw, Uw) {
          var Fw, Dw, uw, jw;
          this.resolveRequest = Pw, this.tearDownNotification = Uw, this.progress = 0, this.rU = void 0, this.IU = void 0, this.XU = void 0, this.isCompleted = !1, this.clickCount = 0, this.parameters = void 0, this.type = "progressBar";
          const pw = ww;
          this.rU = null !== (Fw = pw.rU) && void 0 !== Fw ? Fw : .075, this.IU = null !== (Dw = pw.IU) && void 0 !== Dw ? Dw : 1, this.progress = null !== (uw = pw.VU) && void 0 !== uw ? uw : 30, this.XU = null !== (jw = pw.XU) && void 0 !== jw && jw, this.parameters = pw
        }
        handleMouseInput(ww) {
          ww && !this.isCompleted && (this.clickCount++, this.progress += this.IU, this.progress >= 100 && this.complete(!0))
        }
        handleTick() {
          if (!this.isCompleted)
            if (this.progress -= this.rU, this.XU && this.progress <= 0) this.complete(!1);
            else if (this.progress <= 0) this.progress = 0;
          else if (this.progress >= 100) return void this.complete(!0)
        }
        complete(ww) {
          this.isCompleted = !0, this.resolveRequest(ww)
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
        constructor(ww, Pw, Uw) {
          var Fw;
          this.resolveRequest = Pw, this.tearDownNotification = Uw, this.startTime = void 0, this.timeWindowMs = void 0, this.isCompleted = !1, this.parameters = void 0, this.type = "timedClick", this.parameters = ww, this.timeWindowMs = null !== (Fw = this.parameters.wF) && void 0 !== Fw ? Fw : 3e3, this.startTime = Date.now()
        }
        handleMouseInput(ww) {
          if (!ww || this.isCompleted) return;
          Date.now() - this.startTime <= this.timeWindowMs && this.complete(!0)
        }
        handleTick() {
          if (this.isCompleted) return;
          Date.now() - this.startTime > this.timeWindowMs && this.complete(!1)
        }
        complete(ww) {
          this.isCompleted = !0, this.resolveRequest(ww)
        }
        getState() {
          const ww = Date.now() - this.startTime,
            Pw = Math.max(0, this.timeWindowMs - ww);
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              timeRemaining: Pw,
              wF: this.timeWindowMs
            },
            isActive: !0
          }
        }
        tearDown() {
          this.tearDownNotification()
        }
      },
      gravityBar: class {
        constructor(ww, Pw, Uw) {
          var Fw;
          this.resolveRequest = Pw, this.tearDownNotification = Uw, this.parameters = void 0, this.type = "gravityBar", this.catchZonePosition = .5, this.catchZoneVelocity = 0, this.isMouseDown = !1, this.moverPosition = .5, this.moverTarget = Math.random(), this.ticksUntilDirectionChange = void 0, this.progress = void 0, this.isCompleted = !1;
          const Dw = ww;
          this.parameters = {
            ...Dw,
            DF: uw.c.clamp(Dw.DF, .05, 1)
          }, this.progress = null !== (Fw = Dw.VU) && void 0 !== Fw ? Fw : 30, this.ticksUntilDirectionChange = this.randomNumTicksUntilDirectionChange()
        }
        handleMouseInput(ww) {
          this.isMouseDown = ww
        }
        handleTick(ww) {
          this.isCompleted || (this.updateMover(), this.updateCatchZone(), this.updateProgress(ww))
        }
        updateMover() {
          this.ticksUntilDirectionChange--, (this.ticksUntilDirectionChange <= 0 || Math.abs(this.moverPosition - this.moverTarget) < .02) && this.pickNewMoverTarget();
          const ww = Math.sign(this.moverTarget - this.moverPosition);
          this.moverPosition += ww * this.parameters.uF * .004, this.moverPosition = Math.max(0, Math.min(1, this.moverPosition))
        }
        pickNewMoverTarget() {
          this.moverTarget = Math.random(), this.ticksUntilDirectionChange = this.randomNumTicksUntilDirectionChange()
        }
        randomNumTicksUntilDirectionChange() {
          const ww = uw.c.clamp(1 - .7 * this.parameters.jF, 0, 1.4);
          return Math.floor(60 * ww + 40 * Math.random())
        }
        updateCatchZone() {
          this.isMouseDown ? this.catchZoneVelocity += .001 * this.parameters.pF : this.catchZoneVelocity -= .001 * this.parameters.gravity, this.catchZoneVelocity *= .92, this.catchZoneVelocity = uw.c.clampAbs(this.catchZoneVelocity, .03), this.catchZonePosition += this.catchZoneVelocity;
          const ww = this.parameters.DF / 2,
            Pw = ww,
            Uw = 1 - ww;
          this.catchZonePosition <= Pw ? (this.catchZonePosition = Pw, this.catchZoneVelocity = 0) : this.catchZonePosition >= Uw && (this.catchZonePosition = Uw, this.catchZoneVelocity = 0)
        }
        isMoverInCatchZone() {
          const ww = this.parameters.DF / 2;
          return this.moverPosition >= this.catchZonePosition - ww && this.moverPosition <= this.catchZonePosition + ww
        }
        updateProgress(ww) {
          this.isMoverInCatchZone() ? this.progress += this.parameters.oF * ww : this.progress -= this.parameters.LF * ww, this.progress >= 100 ? (this.progress = 100, this.complete(!0)) : this.parameters.XU && this.progress <= 0 ? (this.progress = 0, this.complete(!1)) : this.progress < 0 && (this.progress = 0)
        }
        complete(ww) {
          this.isCompleted = !0, this.resolveRequest(ww)
        }
        getState() {
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              catchZonePosition: this.catchZonePosition,
              DF: this.parameters.DF,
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
        constructor(ww, Pw, Uw) {
          var Fw, Dw, jw, pw, ow;
          this.resolveRequest = Pw, this.tearDownNotification = Uw, this.startTime = void 0, this.speed = void 0, this.tF = void 0, this.isCompleted = !1, this.markerPosition = 0, this.parameters = void 0, this.type = "precisionBar";
          const Lw = ww;
          this.parameters = {
            ...Lw,
            speed: null !== (Fw = Lw.speed) && void 0 !== Fw ? Fw : .5,
            tF: uw.c.clamp(Lw.tF, .05, 1),
            label: null !== (Dw = Lw.label) && void 0 !== Dw ? Dw : [{
              str: "Click when the marker is within the green zone."
            }],
            icon: null !== (jw = Lw.icon) && void 0 !== jw ? jw : null,
            scale: null !== (pw = Lw.scale) && void 0 !== pw ? pw : 1,
            rotation: null !== (ow = Lw.rotation) && void 0 !== ow ? ow : 0
          }, this.speed = this.parameters.speed, this.tF = this.parameters.tF, this.startTime = Date.now()
        }
        handleMouseInput(ww) {
          if (ww) {
            this.updateMarkerPosition();
            const ww = Math.abs(this.markerPosition - .5) <= this.tF / 2;
            this.complete(ww)
          }
        }
        handleTick() {
          this.isCompleted || this.updateMarkerPosition()
        }
        updateMarkerPosition() {
          const ww = (Date.now() - this.startTime) / 1e3 * this.speed % 1;
          this.markerPosition = ww <= .5 ? 2 * ww : 2 - 2 * ww
        }
        complete(ww) {
          this.isCompleted = !0, this.resolveRequest(ww)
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
        constructor(ww, Pw, Uw) {
          this.resolveRequest = Pw, this.tearDownNotification = Uw, this.parameters = void 0, this.type = "rhythmClick", this.shrinkStartTime = void 0, this.isCompleted = !1, this.successes = 0, this.misses = 0, this.lastClickResult = null, this.parameters = ww, this.shrinkStartTime = Date.now()
        }
        handleMouseInput(ww) {
          if (!ww || this.isCompleted) return;
          const Pw = this.getOuterCircleProgress();
          if (Pw <= this.parameters.EF && Pw >= -this.parameters.EF) {
            if (this.successes++, this.lastClickResult = !0, this.successes >= this.parameters.QF) return void this.complete(!0)
          } else this.handleMiss();
          this.shrinkStartTime = Date.now()
        }
        handleMiss() {
          this.misses++, this.lastClickResult = !1, !(0, jw.C)(this.parameters.ZF) && this.misses > this.parameters.ZF ? this.complete(!1) : this.shrinkStartTime = Date.now()
        }
        handleTick() {
          if (this.isCompleted) return;
          this.getOuterCircleProgress() < -this.parameters.EF && this.handleMiss()
        }
        getOuterCircleProgress() {
          return 1 - (Date.now() - this.shrinkStartTime) / this.parameters.hF
        }
        complete(ww) {
          this.isCompleted = !0, this.resolveRequest(ww)
        }
        getState() {
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              outerCircleProgress: this.getOuterCircleProgress(),
              successes: this.successes,
              QF: this.parameters.QF,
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

    function Ww() {
      (0, Kw.f)(pw.z.Qte, Zw ? pw.z.Qte : 0), Zw ? Dw.l.Kt("qteStateUpdated", Zw.getState()) : Dw.l.Kt("qteStateUpdated", {
        type: null,
        typeSpecificParameters: null,
        isActive: !1
      })
    }
    class nw {
      constructor(ww, Pw) {
        this.resultPromise = ww, this.tearDownQTE = Pw
      }
      static create(ww, Pw, Uw) {
        const Fw = Promise.race([ww, Pw]);
        return new nw(Fw, Uw)
      }
      async getResult() {
        return await this.resultPromise
      }
    }
    class sw {
      static queueQTE(ww, Pw, Uw) {
        let Fw, Dw;
        const uw = new Promise((ww => {
            Fw = ww
          })),
          jw = new Promise((ww => {
            Dw = () => {
              ww("qteTornDown")
            }
          })),
          pw = Promise.race([uw, jw]).then((() => {})),
          ow = new tw(ww, Pw, Uw, Dw, pw, Fw);
        return Ew.set(ww, ow), hw.enqueue(ow), Zw || this.processNextQTE(), nw.create(uw, jw, Dw)
      }
      static async processNextQTE() {
        if (Zw || hw.isEmpty()) return void(hw.isEmpty() && Zw && (Zw = null, Ww()));
        const ww = await hw.dequeue();
        if (!Ew.has(ww.id)) return void await this.processNextQTE();
        Ew.delete(ww.id);
        const Pw = new Qw(ww.id, ww.type, ww.parameters, ww.resolveRequest, ww.onDonePromise, ww.tearDownNotification);
        Zw = Pw, Ww();
        try {
          await Pw.waitUntilDone()
        } catch (Uw) {
          console.error("Error while waiting for QTE to resolve:", Uw.stack)
        }
        Zw === Pw && (Zw.cleanup(), Zw = null, Ww()), await this.processNextQTE()
      }
      static cancelQTE(ww) {
        if (Zw && Zw.id === ww) return Zw.tearDown(), Zw = null, Ww(), void this.processNextQTE();
        const Pw = Ew.get(ww);
        Pw && (Ew.delete(ww), Pw.tearDownNotification())
      }
      static getCurrentState() {
        return Zw ? Zw.getState() : {
          type: null,
          parameters: null,
          state: null,
          isActive: !1
        }
      }
      static reset() {
        Zw && (Zw.tearDown(), Zw = null), Ew.forEach(((ww, Pw) => {
          this.cancelQTE(Pw)
        })), hw.emptyQueue(), Ew.clear(), Ww()
      }
    }
  },
  38206: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => hw,
      d: () => Qw,
      g: () => Kw,
      h: () => tw,
      j: () => ow,
      m: () => Lw,
      n: () => pw
    });
    var Fw = Uw(1691),
      Dw = Uw(25);
    const uw = {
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

    function jw() {
      return (0, Fw.l)("frame")
    }

    function pw(ww, Pw) {
      if (!jw()) return Pw();
      const Uw = performance.now();
      try {
        return Pw()
      } finally {
        const Pw = performance.now() - Uw;
        uw[ww] += Pw, uw.maxMs = Math.max(uw.maxMs, Pw)
      }
    }

    function ow(ww) {
      jw() && (ww ? uw.modelPageDraws++ : uw.pageDraws++)
    }

    function Lw() {
      jw() && uw.workerDraws++
    }

    function Kw() {
      jw() && uw.workerAskedMs < 0 && (uw.workerAskedMs = performance.now())
    }

    function tw() {
      jw() && uw.workerStartedMs < 0 && (uw.workerStartedMs = performance.now())
    }
    let ew = null;

    function Qw() {
      return ew
    }

    function hw() {
      return {
        ...uw
      }
    }
    Dw.l.subscribe("gameJoined", (() => {
      jw() && (uw.maxMs = 0, ew = {
        atJoin: hw(),
        joinedMs: performance.now()
      })
    }))
  },
  44058: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => mw,
      f: () => fw,
      h: () => Aw,
      j: () => sw,
      m: () => lw
    });
    var Fw = Uw(849),
      Dw = Uw(127);
    const uw = new(Uw(41160).e)(new URL(Uw.p + Uw.u(3), Uw.b), {
      name: "blockIconWorker",
      type: "module"
    });
    var jw = Uw(1161),
      pw = Uw(3028),
      ow = Uw(38206);
    const Lw = 1e4,
      Kw = 3e4;
    let tw = null,
      ew = null,
      Qw = null,
      hw = !1,
      Ew = 0;
    const Zw = new Map;
    let gw = null;
    const Ww = new Map,
      nw = new Map;

    function sw(ww) {
      const Pw = new Promise(((Pw, Uw) => {
        const Fw = new Image;
        Fw.crossOrigin = "anonymous", Fw.fetchPriority = "high", Fw.onload = () => {
          Pw(Fw)
        }, Fw.onerror = () => {
          Uw(new Error(`A block icon's texture did not load: ${ww.slice(0,100)}`))
        }, Fw.src = ww
      }));
      return (0, pw.d)(Pw)
    }

    function aw(ww) {
      var Pw, Uw;
      hw || console.warn(`[blockIconWorker] block icons draw on the page, as the worker ${ww}`), hw = !0, null === (Pw = tw) || void 0 === Pw || Pw.terminate(), tw = null, ew = null, Ww.clear(), nw.clear();
      for (const Fw of Zw.values()) Fw(null);
      Zw.clear(), null === (Uw = gw) || void 0 === Uw || Uw()
    }

    function Aw() {
      return null !== ew
    }

    function lw() {
      return (0, ow.g)(), Qw ??= async function() {
        if ("undefined" === typeof Worker || "undefined" === typeof OffscreenCanvas || "undefined" === typeof createImageBitmap) return;
        if ("page" === Fw.c.ios_icon_worker_v1 && (0, Dw.isWebKit)()) return;
        try {
          tw = await async function() {
            return await uw.ready(), uw.start()
          }()
        } catch (pw) {
          return void aw(`did not start (${String(pw)})`)
        }
        let ww = () => {};
        const Pw = new Promise((Pw => {
          ww = Pw
        }));
        tw.onmessage = Pw => {
          let {
            data: Uw
          } = Pw;
          if ("started" === Uw.type) ew = tw, (0, ow.h)(), ww();
          else if ("failed" === Uw.type) aw(`failed a draw (${Uw.message})`);
          else {
            var Fw;
            const ww = Zw.get(Uw.id);
            ww && ((0, ow.m)(), ww(Uw.url), Zw.delete(Uw.id)), null === (Fw = gw) || void 0 === Fw || Fw()
          }
        }, tw.onerror = Pw => {
          Pw.preventDefault(), aw(`stopped (${Pw.message||"its script did not load or run"})`), ww()
        };
        const Uw = `did not start in ${Kw/1e3} s`;
        await (0, jw.n)(Pw, Kw, Uw).catch((() => {
          aw(Uw)
        }))
      }(), Qw
    }

    function dw() {
      if (null !== gw || 0 === Zw.size) return;
      const ww = new Promise((ww => {
          gw = ww
        })),
        Pw = `did not answer in ${Lw/1e3} s`;
      (0, jw.n)(ww, Lw, Pw).then((() => {
        gw = null, dw()
      }), (() => {
        gw = null, aw(Pw)
      }))
    }

    function Hw(ww, Pw) {
      let Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      ww.postMessage(Pw, Uw)
    }

    function qw(ww, Pw, Uw, Fw) {
      let Dw = Pw.get(Uw);
      return void 0 === Dw && (Dw = Fw().then((async Pw => {
        let {
          image: Uw,
          request: Fw
        } = Pw;
        try {
          const Pw = await createImageBitmap(Uw);
          Hw(ww, Fw(Pw), [Pw])
        } catch (Dw) {
          aw(`could not take an image (${String(Dw)})`)
        }
      })), Dw.catch((() => {
        Pw.get(Uw) === Dw && Pw.delete(Uw)
      })), Pw.set(Uw, Dw)), Dw
    }
    async function Mw(ww, Pw) {
      lw();
      const Uw = ew;
      if (null === Uw) return null;
      if (await ww(Uw), ew !== Uw) return null;
      const Fw = ++Ew;
      return new Promise((ww => {
        Zw.set(Fw, ww), Hw(Uw, Pw(Fw)), dw()
      }))
    }

    function mw(ww, Pw, Uw) {
      return Mw((Pw => Promise.all([ww.top, ww.left, ww.right].map((ww => function(ww, Pw) {
        return qw(ww, Ww, Pw, (async () => ({
          image: await sw(Pw),
          request: ww => ({
            type: "texture",
            url: Pw,
            bitmap: ww
          })
        })))
      }(Pw, ww))))), (Fw => ({
        type: "draw",
        id: Fw,
        ...ww,
        size: Pw,
        outlineWidth: Uw
      })))
    }

    function fw(ww, Pw, Uw, Fw) {
      return Mw((Uw => function(ww, Pw, Uw) {
        return qw(ww, nw, Pw, (async () => {
          const {
            texture: ww,
            ...Fw
          } = await Uw();
          return {
            image: await sw(ww),
            request: ww => ({
              type: "model",
              name: Pw,
              bitmap: ww,
              geometry: Fw
            })
          }
        }))
      }(Uw, ww, Pw)), (Pw => ({
        type: "drawModel",
        id: Pw,
        name: ww,
        size: Uw,
        outlineWidth: Fw
      })))
    }
  },
  44040: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => Fw,
      g: () => Dw
    });
    const Fw = 100;
    class Dw {
      constructor() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        this.shown = 0, this.lastReadAt = 0, this.breakingSince = 0, this.lastBreakingAt = Number.NEGATIVE_INFINITY, this.settleMs = void 0, this.settleMs = ww
      }
      read(ww, Pw, Uw) {
        const Fw = Math.max(this.lastReadAt, this.lastBreakingAt + 200),
          Dw = Math.max(0, this.shown - Math.max(0, ww - Fw) / 1500);
        if (Pw) {
          ww - this.lastBreakingAt > 200 && (this.breakingSince = ww), this.lastBreakingAt = ww;
          const Pw = Math.min(1, Math.max(0, Uw));
          this.shown = ww - this.breakingSince < this.settleMs ? Math.min(Dw, Pw) : Pw
        } else this.shown = Dw;
        return this.lastReadAt = ww, this.shown
      }
      reset() {
        this.shown = 0, this.lastBreakingAt = Number.NEGATIVE_INFINITY
      }
    }
  },
  12070: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => Dw
    });
    var Fw = Uw(1580);

    function Dw(ww, Pw) {
      var Uw, Dw;
      try {
        const Uw = (0, Fw.d)();
        if ("function" === typeof Uw) {
          const Fw = new Uw(ww, Pw);
          if (Fw.type === ww) return Fw
        }
      } catch {}
      const uw = document.createEvent("Event");
      return uw.initEvent(ww, null !== (Uw = null === Pw || void 0 === Pw ? void 0 : Pw.bubbles) && void 0 !== Uw && Uw, null !== (Dw = null === Pw || void 0 === Pw ? void 0 : Pw.cancelable) && void 0 !== Dw && Dw), uw
    }
  },
  44025: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      attachPlayGameSources: () => lD,
      playGameSources: () => AD
    });
    var Fw = Uw(2629),
      Dw = Uw(42466),
      uw = Uw(7761),
      jw = Uw(41463),
      pw = Uw(43987),
      ow = Uw(4332),
      Lw = Uw(2654);

    function Kw(ww) {
      return (0, ow.f)(Lw.b.get("_spectatorHud"), ww, Lw.b.get(ww))
    }
    var tw = Uw(25),
      ew = Uw(2662);
    const Qw = (0, ew.l)((function() {
        var ww, Pw, Uw, Fw;
        return {
          health: null !== (ww = Kw("_health")) && void 0 !== ww ? ww : null,
          maxHealth: null !== (Pw = Kw("_totalMaxHealth")) && void 0 !== Pw ? Pw : null,
          shield: null !== (Uw = Kw("_shield")) && void 0 !== Uw ? Uw : null,
          maxShield: null !== (Fw = Kw("maxShield")) && void 0 !== Fw ? Fw : null
        }
      }), [], (0, ew.h)("_health", "_totalMaxHealth", "_shield", "maxShield", "_spectatorHud")),
      hw = [{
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

    function Ew(ww, Pw) {
      return hw[(ww ? 2 : 0) + (Pw ? 1 : 0)]
    }
    const Zw = (0, ew.l)((function() {
      var ww;
      return null !== (ww = Kw("_aura")) && void 0 !== ww ? ww : null
    }), [], (0, ew.h)("_aura", "_spectatorHud"));
    const gw = (0, ew.d)("chatRemoved");
    class Ww {
      constructor() {
        this.shown = null, this.needed = null, this.neededSince = 0
      }
      update(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
        const Uw = this.shown;
        return ww !== this.needed && (this.needed = ww, this.neededSince = Pw, null === ww && (this.shown = null)), this.shown !== this.needed && Pw - this.neededSince > 200 && (this.shown = this.needed), this.shown !== Uw
      }
    }

    function nw(ww) {
      return [{
        translationKey: `touchKeys:${ww}`
      }]
    }
    const sw = {
      open: nw("open"),
      close: nw("close"),
      milk: nw("milk"),
      shear: nw("shear"),
      tame: nw("tame"),
      feed: nw("feed"),
      ride: nw("ride")
    };
    var aw = Uw(7782),
      Aw = Uw(7773),
      lw = Uw(43701),
      dw = Uw(43723),
      Hw = Uw(44029),
      qw = Uw(43718);
    (0, qw.l)(aw.xc.Chat, (ww => {
      if (ww.payloadKind !== Aw.kc.Msgpack) return;
      const Pw = function(ww) {
        if (null === ww || "object" !== typeof ww || !("content" in ww)) return null;
        const {
          chatMsgId: Pw,
          worldCodeLineId: Uw,
          content: Fw,
          chatterEId: Dw,
          chatterObjectsToReplay: uw,
          worldCodeOutput: jw
        } = ww;
        return {
          serverChatMsgId: null !== Pw && void 0 !== Pw ? Pw : void 0,
          worldCodeLineId: null !== Uw && void 0 !== Uw ? Uw : void 0,
          content: Fw,
          chatterEId: void 0 === Dw || null === Dw ? void 0 : String(Dw),
          chatterObjectsToReplay: uw,
          worldCodeOutput: null !== jw && void 0 !== jw ? jw : void 0
        }
      }((0, lw.b)(ww.payload));
      null !== Pw && tw.l.Kt("chat", Pw, !0)
    })), (0, qw.l)(aw.xc.ChatRemoved, (ww => {
      if (ww.payloadKind === Aw.kc.Msgpack) {
        const {
          chatMsgId: Pw
        } = (0, lw.b)(ww.payload);
        tw.l.Kt("chatRemoved", Pw, !0)
      }
    }));
    const Mw = {
      chatReceived: (mw = function(ww) {
        var Pw, Uw, Fw;
        return {
          id: ww,
          name: null !== (Pw = Hw.f.getName(ww)) && void 0 !== Pw ? Pw : null,
          local: (0, dw.f)() === ww,
          profileEffect: null !== (Uw = null === (Fw = (0, Hw.i)(ww)) || void 0 === Fw ? void 0 : Fw.profileEffect) && void 0 !== Uw ? Uw : null
        }
      }, {
        watch: ww => (0, tw.o)("chat", (Pw => {
          let {
            serverChatMsgId: Uw,
            worldCodeLineId: Fw,
            content: Dw,
            chatterEId: uw,
            chatterObjectsToReplay: jw,
            worldCodeOutput: pw
          } = Pw;
          null !== pw && void 0 !== pw && pw.consoleOnly || ww({
            serverChatMsgId: null !== Uw && void 0 !== Uw ? Uw : null,
            worldCodeLineId: null !== Fw && void 0 !== Fw ? Fw : null,
            content: Dw,
            author: uw ? mw(uw) : null,
            hiddenFromReplay: !0 === jw
          })
        }))
      }),
      chatRemoved: gw
    };
    var mw;
    const fw = {
      sendChatMessage(ww) {
        var Pw, Uw;
        let {
          Uj: Fw,
          channelName: Dw
        } = ww;
        return null !== (Pw = null === (Uw = (0, jw.k)()) || void 0 === Uw ? void 0 : Uw.clientApi.sendChat(Fw, Dw)) && void 0 !== Pw && Pw
      }
    };
    var Bw = Uw(958),
      zw = Uw(43663),
      Yw = Uw(2577);
    const Sw = [0, 0, 0],
      iw = {
        codeBlockClickable(ww) {
          var Pw;
          const Uw = (0, jw.k)();
          if (null === Uw || void 0 === Uw || !Uw.isSessionLive) return !1;
          const Fw = Uw.api;
          if (0 !== (zw.y.playerFlags(Fw.apiView, 0) & zw.pd.Crouching)) return !1;
          const Dw = Fw.queries.directorEntity(Fw.localId) >= zw.sb.BYTES ? Fw.memoryData(Fw.scratch(), zw.sb.BYTES, 8, "the local player's DirectorEntity") : null;
          if (null === Dw) return !1;
          for (let uw = 0; uw < 3; uw++) Sw[uw] = zw.sb.feet(Dw, 0, uw);
          return Sw[1] += zw.sb.eyeHeight(Dw, 0),
            function(ww, Pw, Uw) {
              return (0, Yw.k)(ww, Pw) < Uw
            }(Sw, ww, null !== (Pw = Lw.b.get("blockReach")) && void 0 !== Pw ? Pw : Bw.h.uQ)
        }
      },
      kw = {
        clickCodeBlock(ww) {
          var Pw;
          null === (Pw = (0, jw.k)()) || void 0 === Pw || Pw.clickCodeBlock(ww)
        }
      };
    var xw = Uw(43674),
      Gw = Uw(44032),
      vw = Uw(810);
    const Cw = ["description", "label"];
    var yw = Uw(7755),
      Rw = Uw(43685),
      Ow = Uw(43668),
      Tw = Uw(43694);

    function Jw(ww) {
      if (null === ww) return null;
      const Pw = [];
      for (const Uw of ww) {
        const ww = Object.keys(Uw)[0];
        if ("Pw" === ww) {
          const {
            str: ww,
            style: Fw,
            clickableUrl: Dw
          } = Uw.Pw, uw = Object.keys(ww)[0], jw = ww[uw];
          "string" !== uw && "styledEntityName" !== uw && "styledTranslatedText" !== uw || Pw.push({
            str: jw,
            style: Fw,
            clickableUrl: Dw
          })
        } else Pw.push(Uw[ww])
      }
      return Pw
    }
    const Vw = {
      screenPos(ww) {
        var Pw, Uw;
        return null !== (Pw = null === (Uw = (0, jw.k)()) || void 0 === Uw ? void 0 : Uw.renderFrame.projectWorldPosToScreenPos(ww)) && void 0 !== Pw ? Pw : {
          x: 0,
          y: 0
        }
      }
    };
    let rw = !1;

    function Iw() {
      rw || (rw = !0, (0, qw.l)(aw.xc.ProgressBarUpdate, (ww => {
        const Pw = (0, Tw.h)(ww);
        (0, Tw.c)(Pw) && tw.l.Kt("progressBarUpdate", Pw, !0)
      })), (0, qw.l)(Rw.v, (ww => {
        const Pw = (0, Tw.e)(Rw.v, ww);
        Pw && tw.l.Kt("middleScreenBarInitiate", {
          duration: Pw.gF,
          WF: Pw.WF,
          horizBarRemOffset: Pw.nF
        }, !0)
      })), (0, qw.l)(aw.xc.RemoveMiddleScreenBar, (() => {
        tw.l.Kt("middleScreenBarRemove")
      })), (0, qw.l)(Rw.Z, (ww => {
        const Pw = (0, Tw.e)(Rw.Z, ww);
        if (Pw) {
          var Uw;
          const ww = Pw.uD ? null === (Uw = (0, jw.k)()) || void 0 === Uw ? void 0 : Uw.renderFrame.projectDirectionToScreenPos(Pw.uD) : void 0;
          tw.l.Kt("sendHitmarker", {
            DD: Pw.DD,
            screenPos: ww
          }, !0)
        }
      })), (0, qw.l)(Rw.cb, (ww => {
        const Pw = (0, Tw.e)(Rw.cb, ww);
        if (Pw) {
          const {
            id: ww,
            position: Uw,
            style: Fw,
            CP: Dw,
            RP: uw
          } = Pw;
          tw.l.Kt("setDirectionArrow", {
            id: ww,
            position: Uw,
            style: Fw,
            text: Jw(Dw),
            RP: uw
          }, !0)
        }
      })), (0, qw.l)(Rw.g, (ww => {
        const Pw = (0, Tw.e)(Rw.g, ww);
        Pw && tw.l.Kt("clearDirectionArrow", {
          id: Pw.id
        }, !0)
      })), (0, qw.l)(Rw.n, (ww => {
        const Pw = (0, Tw.e)(Rw.n, ww);
        Pw && tw.l.Kt("flyingMiddleMessage", {
          content: Jw(Pw.ww),
          Fw: Pw.Fw,
          Dw: Pw.Dw
        }, !0)
      })), (0, qw.l)(aw.xc.WorldVariation, (ww => {
        const Pw = (0, Tw.h)(ww);
        if ("string" === typeof Pw) {
          const ww = Pw === vw.e ? null : {
            message: `Currently loaded as variation: ${Pw}`,
            type: "Warning"
          };
          tw.l.Kt("showPermanentBottomMessage", ww, !0)
        }
      })), (0, qw.l)(Rw.F, (ww => {
        const Pw = (0, Tw.e)(Rw.F, ww);
        Pw && function(ww, Pw) {
          const {
            type: Uw,
            params: Fw
          } = function(ww) {
            const Pw = ww.type;
            return {
              type: Pw,
              params: ww[Pw]
            }
          }(Pw), Dw = {
            ...Fw
          };
          for (const uw of Cw) Dw[uw] && (Dw[uw] = Jw(Dw[uw]));
          yw.c.queueQTE(ww, Uw, Dw).getResult().then((Pw => {
            var Uw;
            "boolean" === typeof Pw && (null === (Uw = (0, jw.k)()) || void 0 === Uw || Uw.send(Ow.b.QteResponse, {
              qteId: ww,
              qteResponse: Pw
            }))
          }))
        }(Pw.id, Pw.OU)
      })), (0, qw.l)(Rw.S, (ww => {
        const Pw = (0, Tw.e)(Rw.S, ww);
        "number" === typeof Pw && yw.c.cancelQTE(Pw)
      })), (0, qw.g)((() => {
        yw.c.reset()
      })), (0, qw.h)((() => {
        yw.c.reset()
      })), (0, qw.l)(aw.xc.EditItemCraftingRecipes, (ww => {
        const Pw = (0, Tw.h)(ww);
        (0, Tw.c)(Pw) && tw.l.Kt("craftingRecipesEdited", {
          itemName: Pw.craftingRecipeItemName,
          recipesForItem: Pw.recipesForItem
        })
      })), (0, qw.l)(Rw.O, (ww => {
        const Pw = (0, Tw.e)(Rw.O, ww);
        Pw && tw.l.Kt("craftingRecipesEdited", {
          itemName: Pw.sP,
          recipesForItem: []
        })
      })))
    }
    var Xw = Uw(18);
    const Nw = [{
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

    function bw(ww) {
      return zw.y.playerFlags(ww.api.apiView, 0)
    }
    const wP = {
        freeCamera: (0, dw.c)((ww => () => {
          const Pw = ww.isSessionLive && 0 !== (bw(ww) & zw.pd.FreeCamMoves),
            Uw = ww.freeCameraAllowed() && null === Xw.d.get("scriptedCameraFacing");
          return Nw[(Uw ? 2 : 0) + (Pw ? 1 : 0)]
        }), Nw[0], (ww => (0, uw.r)(ww)))
      },
      PP = {
        setFreeCameraMovesFly: ww => {
          var Pw;
          null === (Pw = (0, jw.k)()) || void 0 === Pw || Pw.setFreeCameraMovesFly(ww)
        }
      },
      UP = {
        freeCameraPos: () => {
          const ww = (0, jw.k)();
          return null !== ww && void 0 !== ww && ww.isSessionLive && ww.renderFrame.hasView && 0 !== (bw(ww) & zw.pd.FreeCam) ? ww.renderFrame.cameraPosition : null
        }
      };
    var FP = Uw(2597);
    let DP = !1,
      uP = !1;

    function jP() {
      const ww = (0, jw.k)();
      if (null === ww || void 0 === ww || !ww.isSessionLive) return void(DP = !1);
      const Pw = 0 !== (zw.y.playerFlags(ww.api.apiView, 0) & zw.pd.FreeCam);
      Pw !== DP && (DP = Pw, function(ww) {
        var Pw, Uw;
        const Fw = (0, FP.o)(null !== (Pw = null === (Uw = FP.A.toggleFreeCam) || void 0 === Uw ? void 0 : Uw[0]) && void 0 !== Pw ? Pw : null);
        tw.l.Kt("showBottomMessage", {
          message: `Free Camera ${ww?"Enabled":"Disabled"}${Fw?` - Press ${Fw} to toggle`:""}`,
          timeoutLength: 2e3,
          type: "Warning"
        })
      }(Pw))
    }
    var pP = Uw(472),
      oP = Uw(42591);
    var LP = Uw(44040),
      KP = Uw(44048),
      tP = Uw(43720);
    const eP = {
      interactPrompt: null,
      blockText: null,
      neededTool: null
    };
    let QP = "off";

    function hP(ww) {
      var Pw;
      return null === ww ? null : {
        label: null !== (Pw = (0, KP.d)(ww, "interactionPrompt")) && void 0 !== Pw ? Pw : null
      }
    }
    const EP = new Map([
      [zw.ec.Open, {
        label: sw.open
      }],
      [zw.ec.Close, {
        label: sw.close
      }],
      [zw.ec.Milk, {
        label: sw.milk
      }],
      [zw.ec.Shear, {
        label: sw.shear
      }],
      [zw.ec.Tame, {
        label: sw.tame
      }],
      [zw.ec.Feed, {
        label: sw.feed
      }],
      [zw.ec.Ride, {
        label: sw.ride
      }]
    ]);
    class ZP {
      constructor() {
        this.target = eP, this.Kj = zw.Mc, this.optionName = null, this.pickaxe = new Ww
      }
      read(ww) {
        var Pw;
        const Uw = zw.y.targetBlockId(ww.api.apiView, 0);
        Uw !== this.Kj && (this.Kj = Uw, this.optionName = Uw === zw.Mc ? null : `${ww.tables.getMetaInfo(Uw).rootName}CrosshairText`);
        const Fw = null === this.optionName ? null : null !== (Pw = ww.tables.getClientOption(this.optionName)) && void 0 !== Pw ? Pw : null;
        this.pickaxe.update(function(ww, Pw) {
          var Uw, Fw, Dw;
          if (0 === (zw.y.playerFlags(ww.api.apiView, 0) & zw.pd.Breaking) || Pw === zw.Mc || 0 === Pw) return null;
          const {
            tables: uw
          } = ww;
          if (!0 === uw.getClientOption("creative")) return null;
          const jw = uw.nameOfId(Pw),
            pw = null === (Uw = ww.items.held()) || void 0 === Uw ? void 0 : Uw.name,
            ow = null !== (Fw = uw.getItemStat(jw, "harvestLevel")) && void 0 !== Fw ? Fw : 0;
          return (0, pP.Gc)({
            blockHarvestType: uw.getDefaultItemStat(jw, "harvestType"),
            blockHarvestLevel: uw.getDefaultItemStat(jw, "harvestLevel"),
            harvestLevel: ow,
            heldToolType: void 0 === pw ? void 0 : uw.getDefaultItemStat(pw, "harvests"),
            heldToolLevel: void 0 === pw ? void 0 : uw.getDefaultItemStat(pw, "level")
          }) && null !== (Dw = oP.k[ow]) && void 0 !== Dw ? Dw : null
        }(ww, Uw)), ww.watchPromptPick(QP);
        const Dw = "touch" === QP ? function(ww) {
          var Pw;
          const Uw = ww.interactLabel;
          return Uw === zw.ec.Entity ? hP(ww.promptEntity) : Uw === zw.ec.TameWith ? {
            label: (Fw = ww.tables.nameOfId(ww.interactIcon), [{
              translationKey: "touchKeys:tameWith"
            }, " ", {
              icon: Fw
            }])
          } : null !== (Pw = EP.get(Uw)) && void 0 !== Pw ? Pw : null;
          var Fw
        }(ww) : hP(ww.promptEntity);
        return this.target = (0, ew.p)(this.target, {
          interactPrompt: Dw,
          blockText: Fw,
          neededTool: this.pickaxe.shown
        }), this.target
      }
    }
    let gP = null;
    const WP = {
        current: () => {
          var ww, Pw;
          return null !== (ww = null === (Pw = gP) || void 0 === Pw ? void 0 : Pw.target) && void 0 !== ww ? ww : eP
        },
        watch: ww => {
          let Pw = null;
          const Uw = (0, dw.j)((Uw => {
            const Fw = new ZP;
            Pw = Fw, gP = Fw;
            let Dw = Fw.read(Uw);
            ww(Dw);
            const jw = (0, uw.s)((() => {
              const Pw = Fw.read(Uw);
              Pw !== Dw && (Dw = Pw, ww(Pw))
            }));
            return () => {
              jw(), Uw.watchPromptPick("off")
            }
          }));
          return () => {
            Uw(), gP === Pw && (gP = null)
          }
        }
      },
      nP = new LP.g(LP.e);
    const sP = {
        health: Qw,
        aura: Zw,
        hotbar: tP.d.states.hotbar,
        heldItemAim: tP.d.states.heldItemAim,
        crouching: (0, dw.c)((ww => function(ww) {
          const Pw = () => 0 !== (zw.y.playerFlags(ww.apiView, 0) & zw.pd.Crouching);
          return {
            current: Pw,
            watch(ww) {
              let Uw = Pw();
              return (0, uw.r)((() => {
                const Fw = Pw();
                Fw !== Uw && (Uw = Fw, ww(Fw))
              }))
            }
          }
        }(ww.api).current), !1, (ww => (0, uw.r)(ww))),
        flight: (0, dw.c)((ww => () => function(ww) {
          const Pw = zw.y.playerFlags(ww.apiView, 0);
          return Ew(0 !== (Pw & zw.pd.CanFly), 0 !== (Pw & zw.pd.Flying))
        }(ww.api)), Ew(!1, !1), (ww => (0, uw.r)(ww))),
        gliderBoostFuel: (0, dw.c)((ww => () => zw.y.gliderBoostFuel(ww.api.apiView, 0)), 0, (ww => (0, uw.r)(ww))),
        crosshairTarget: WP
      },
      aP = {
        hotbarSlotRequested: tP.d.events.hotbarSlotRequested,
        hotbarScrolled: tP.d.events.hotbarScrolled,
        numberKeyPressed: tP.d.events.numberKeyPressed,
        shotDamageToShow: (AP = ww => !0 === (0, KP.d)(ww, "showDamageAmounts"), {
          watch: ww => (0, tw.o)("shotPlayer", (Pw => {
            let {
              playerId: Uw,
              damage: Fw,
              wasCrit: Dw,
              distance: uw
            } = Pw;
            AP(Uw) && ww({
              damage: Fw,
              wasCrit: Dw,
              distance: uw
            })
          }))
        })
      };
    var AP;
    const lP = {
        selectHotbarSlot: tP.d.commands.selectHotbarSlot,
        setCrosshairInteractPrompt: ww => {
          QP = ww
        }
      },
      dP = {
        momentumFrac: function() {
          var ww, Pw, Uw;
          const Fw = (0, jw.k)(),
            Dw = null === Fw || void 0 === Fw || null === (ww = Fw.items.held()) || void 0 === ww || null === (Pw = ww.attributes) || void 0 === Pw || null === (Uw = Pw.customAttributes) || void 0 === Uw ? void 0 : Uw.enchantments;
          if (null === Fw || null === Dw || void 0 === Dw || !Dw.Momentum) return nP.reset(), 0;
          const uw = Fw.api.apiView,
            pw = 0 !== (zw.y.playerFlags(uw, 0) & zw.pd.Breaking);
          return nP.read(performance.now(), pw, zw.y.momentumFrac(uw, 0))
        }
      };
    var HP = Uw(43665);
    const qP = {
      lobbyManage(ww) {
        var Pw;
        null === (Pw = (0, jw.k)()) || void 0 === Pw || Pw.send(Ow.b.LobbyManage, ww)
      }
    };
    var MP = Uw(824),
      mP = Uw(41767),
      fP = Uw(12167),
      BP = Uw(2162),
      zP = Uw(4302),
      YP = Uw(7791);
    let SP = !1;

    function iP(ww) {
      SP = ww
    }

    function kP() {
      "inGame" !== Xw.d.get("gameState") || (0, BP.q)() || tw.l.Kt("ctrlCrouchWithoutFullscreen")
    }
    let xP = !1;
    const GP = {
        OpenEmoteWheel: () => {
          iP(!0), xP = !0, queueMicrotask((() => {
            xP && (xP = !1, tw.l.Kt("requestEmoteWheelHoldOpen"))
          }))
        },
        ToggleFullCoordinateOverlay: () => {
          tw.l.Kt("toggleFullCoordinateOverlay")
        },
        KeyYPressed: () => {
          (0, mP.b)() || tw.l.Kt("YKeyPressed")
        },
        KeyXPressed: () => {
          (0, mP.b)() || tw.l.Kt("XKeyPressed")
        },
        CtrlCrouch: kP,
        "primary-fire": () => {
          tw.l.Kt("mouseState", {
            XK: MP.d.DownFirePrimary,
            isDown: !0
          })
        },
        "alt-fire": () => {
          tw.l.Kt("mouseState", {
            XK: MP.d.DownFireSecondary,
            isDown: !0
          })
        },
        TouchHold: () => {
          tw.l.Kt("mouseState", {
            XK: MP.d.TouchDownLong,
            isDown: !0
          })
        }
      },
      vP = {
        OpenEmoteWheel: () => {
          iP(!1), xP ? (xP = !1, (0, fP.c)() || tw.l.Kt("requestEmoteWheelHoldOpen")) : tw.l.Kt("requestEmoteWheelHoldRelease")
        },
        CtrlCrouch: kP,
        "primary-fire": () => {
          tw.l.Kt("mouseState", {
            XK: MP.d.UpFirePrimary,
            isDown: !1
          })
        },
        "alt-fire": () => {
          tw.l.Kt("mouseState", {
            XK: MP.d.UpFireSecondary,
            isDown: !1
          })
        },
        TouchDig: () => {
          tw.l.Kt("mouseState", {
            XK: MP.d.UpFirePrimary,
            isDown: !1
          })
        }
      };
    let CP = !1;

    function yP() {
      CP || (CP = !0, (0, YP.i)((ww => {
        if ((0, Dw.c)()) return;
        const Pw = (0, YP.f)(ww) ? "primary-fire" : ww.action;
        var Uw;
        if (ww.down) {
          if (0 === (ww.flags & zP.d.Synthetic)) {
            var Fw;
            null === (Fw = GP[Pw]) || void 0 === Fw || Fw.call(GP)
          }
        } else null === (Uw = vP[Pw]) || void 0 === Uw || Uw.call(vP)
      })))
    }
    var RP = Uw(459),
      OP = Uw(1392),
      cP = Uw(127),
      TP = Uw(4357),
      JP = Uw(36),
      VP = Uw(43840),
      rP = Uw(44053),
      IP = Uw(1784),
      XP = Uw(4321);
    let NP = !1;
    const bP = {
      sendCodeCollab(ww) {
        var Pw;
        null === (Pw = (0, jw.k)()) || void 0 === Pw || Pw.send(Ow.b.CodeCollab, (0, Ow.o)(ww), (0, XP.f)(ww))
      }
    };
    var wU = Uw(12047),
      PU = Uw(12070);
    let UU = null,
      FU = !1,
      DU = null;

    function uU() {
      return "inGame" === Xw.d.get("gameState") && !(0, mP.b)()
    }
    const jU = {
        OpenInventory: ww => {
          (0, BP.M)(ww, "inventory", (0, HP.l)())
        },
        OpenShop: ww => {
          UU && uU() && (0, BP.R)(ww, RP.p.SHOP, !UU.shopIsEmpty(Lw.b.get("shopInfo")))
        },
        OpenLobbyLeaderboard: ww => {
          var Pw, Uw;
          uU() && (0, BP.S)(ww, (0, wU.b)({
            lobbyLeaderboardInfo: Lw.b.get("lobbyLeaderboardInfo"),
            lobbyManage: Lw.b.get("lobbyManage")
          }), null !== (Pw = null === (Uw = UU) || void 0 === Uw ? void 0 : Uw.getClientGameLeaderboardKey()) && void 0 !== Pw ? Pw : null)
        },
        OpenTasksAndLeaderboard: ww => {
          var Pw;
          const Uw = null === (Pw = UU) || void 0 === Pw ? void 0 : Pw.getClientGameMapKey();
          Uw ? (0, BP.U)(ww, !0, Uw) : (0, BP.M)(ww, "retentionFeatures", !(!Lw.b.get("_tasks") && !Lw.b.get("_availableLeaderboards")))
        },
        OpenInviteLink: TP.d,
        OpenCodeEditor: ww => {
          uU() && function(ww) {
            const Pw = (0, jw.k)(),
              Uw = null !== Pw && void 0 !== Pw && Pw.isSessionLive ? Pw.api : null,
              Fw = Uw ? Uw.pH(Uw.localId) : null;
            (0, BP.W)(ww, null !== Fw && (0, XP.c)((0, IP.e)()), (() => {
              (0, XP.k)(Fw, "key")
            }))
          }(ww)
        },
        HideUi: () => {
          tw.l.Kt("showUi", !1)
        }
      },
      pU = {
        HideUi: () => {
          tw.l.Kt("showUi", !0)
        }
      };

    function oU() {
      FU || (FU = !0, Uw.e(218).then((() => Uw(66033))).then((ww => {
        UU = ww
      }), (ww => {
        console.error("[bloxd-wasm-client] the menu keys' checks did not load", ww)
      })), (0, VP.A)((ww => {
        ww || !(0, VP.h)() || (0, cP.isMobile)() || !JP.h.getItem("disableFullscreen") || (0, BP.q)() || (OP.b.openEscMenu(), (0, rP.j)())
      })), (0, YP.i)((ww => {
        let {
          action: Pw,
          down: Uw,
          press: Fw
        } = ww;
        var uw, jw;
        (0, Dw.c)() || (Uw ? null === (uw = jU[Pw]) || void 0 === uw || uw.call(jU, function(ww) {
          var Pw;
          if (0 === ww || (null === (Pw = DU) || void 0 === Pw ? void 0 : Pw.press) !== ww) {
            const Pw = {
              press: ww,
              event: (0, PU.e)("inputAction")
            };
            DU = Pw, queueMicrotask((() => {
              DU === Pw && (DU = null)
            }))
          }
          return DU.event
        }(Fw)) : null === (jw = pU[Pw]) || void 0 === jw || jw.call(pU))
      })))
    }

    function LU(ww) {
      let {
        taskId: Pw,
        progress: Uw
      } = ww;
      const Fw = Lw.b.get("_tasks");
      null !== Fw && void 0 !== Fw && Fw[Pw] && Lw.b.apply({
        _tasks: {
          ...Fw,
          [Pw]: {
            ...Fw[Pw],
            progress: Uw
          }
        }
      })
    }
    tw.l.subscribe("clientTaskProgress", (ww => {
      LU(ww)
    }));
    var KU = Uw(448),
      tU = Uw(148),
      eU = Uw(1768),
      QU = Uw(2014),
      hU = Uw(41747);
    var EU = Uw(1813),
      ZU = Uw(1587);
    const gU = new Map;

    function WU() {
      tw.l.Kt("clearUiRequests");
      for (const ww of gU.values()) ww.tearDownNotification();
      gU.clear()
    }
    const nU = {
      completeTask(ww) {
        var Pw;
        null === (Pw = (0, jw.k)()) || void 0 === Pw || Pw.send(Ow.b.CompleteTask, (0, Ow.q)(ww))
      },
      setServerCookie(ww) {
        var Pw;
        let {
          key: Uw,
          value: Fw
        } = ww;
        null === (Pw = (0, jw.k)()) || void 0 === Pw || Pw.send(Ow.b.GeneralCookieSet, (0, Ow.x)({
          Lp: Uw,
          Kp: Fw
        }))
      },
      achievementRequest(ww) {
        var Pw;
        null === (Pw = (0, jw.k)()) || void 0 === Pw || Pw.send(Ow.b.AchievementRequest, (0, Ow.e)(JSON.stringify(ww)))
      },
      answerUiRequest(ww) {
        var Pw;
        let {
          id: Uw,
          Gp: Fw
        } = ww;
        null === (Pw = (0, jw.k)()) || void 0 === Pw || Pw.send(Ow.b.UiRequestResp, (0, Ow.Y)({
          gp: Uw,
          Wp: Fw,
          np: 5
        }))
      },
      chooseRewardedAd(ww) {
        var Pw;
        let {
          id: Uw,
          Gp: Fw
        } = ww;
        null === (Pw = (0, jw.k)()) || void 0 === Pw || Pw.send(Ow.b.UiRequestResponded, (0, Ow.U)({
          id: Uw,
          Gp: Fw
        }))
      },
      requestLeaderboard(ww) {
        var Pw;
        let {
          category: Uw,
          timeframe: Fw,
          seeTop: Dw
        } = ww;
        null === (Pw = (0, jw.k)()) || void 0 === Pw || Pw.send(Ow.b.LeaderboardRequest, {
          category: Uw,
          timeframe: Fw,
          seeTop: Dw
        })
      }
    };
    let sU = !1;

    function aU() {
      sU || (sU = !0, (0, qw.l)(Rw.j, (ww => {
        const Pw = (0, Tw.e)(Rw.j, ww);
        "string" === typeof Pw && Promise.resolve().then((() => Uw(5301))).then((ww => {
          let {
            onCosmeticPackGranted: Uw
          } = ww;
          Uw(Pw)
        }))
      })), (0, qw.l)(Rw._, (ww => {
        const Pw = (0, Tw.e)(Rw._, ww);
        "number" === typeof Pw && tw.l.Kt("serverUpdating", Date.now() + Pw, !0)
      })), (0, qw.l)(Rw.E, (ww => {
        const Pw = (0, Tw.e)(Rw.E, ww);
        if ((0, Tw.c)(Pw)) {
          const {
            jD: ww,
            pD: Uw
          } = Pw;
          ! function(ww) {
            let {
              jD: Pw,
              pD: Uw
            } = ww;
            const Fw = null !== Pw && void 0 !== Pw ? Pw : (0, IP.e)().gameNameWithVariation;
            (0, KU.G)(Fw) && ((0, hU.n)(), (0, eU.gb)((() => {
              console.log("Received matchmaking order from game server to game", Pw), (0, Xw.m)("inGameReplay"), (0, QU.navigatePreserveSearch)((0, tU.b)(Fw, null !== Uw && void 0 !== Uw ? Uw : void 0))
            }), "video_start"))
          }({
            jD: "string" === typeof ww ? ww : null,
            pD: "string" === typeof Uw ? Uw : null
          })
        }
      })), (0, qw.l)(aw.xc.NewUiRequest, (ww => {
        const Pw = (0, Tw.h)(ww);
        (0, Tw.c)(Pw) && "number" === typeof Pw.id && (0, Tw.c)(Pw.clientParameters) && function(ww, Pw) {
          tw.l.Kt("newUiRequest", {
            id: ww,
            clientParameters: Pw
          }, !0)
        }(Pw.id, Pw.clientParameters)
      })), (0, qw.l)(Rw.T, (ww => {
        const Pw = (0, Tw.e)(Rw.T, ww);
        "number" === typeof Pw && function(ww) {
          tw.l.Kt("removeUiRequest", ww, !0);
          const Pw = gU.get(ww);
          Pw && (Pw.tearDownNotification(), gU.delete(ww))
        }(Pw)
      })), (0, qw.h)(WU), (0, qw.l)(aw.xc.UiRequestPopup, (ww => {
        const Pw = (0, Tw.h)(ww);
        if ((0, Tw.c)(Pw) && "number" === typeof Pw.id && ("string" === typeof Pw.text || (0, Tw.c)(Pw.text) && "string" === typeof Pw.text.translationKey)) {
          const ww = Pw.id;
          ! function(ww, Pw, Uw, Dw) {
            const uw = "string" === typeof Pw ? {
                translationKey: Pw
              } : Pw,
              jw = EU.NotificationProvider.showPromptPopup({
                title: uw.translationKey,
                textOpts: {
                  title: (0, ZU.j)(uw.params, Fw.gameBridge.latest("hiddenPlayerNames"))
                },
                confirmText: "general:yes",
                cancelText: "general:no",
                destructive: Uw,
                unlockPointerKey: "uiRequestPopup"
              });
            gU.set(ww, jw), jw.getResult().then((Pw => {
              gU.delete(ww), "notificationTornDown" !== Pw && Dw(Pw)
            }))
          }(ww, Pw.text, !0 === Pw.destructive, (Pw => {
            nU.answerUiRequest({
              id: ww,
              Gp: Pw
            })
          }))
        }
      })), (0, qw.l)(aw.xc.TopRightHelper, (ww => {
        const Pw = (0, Tw.h)(ww);
        void 0 !== Pw && tw.l.Kt("TopRightHelper", Pw, !0)
      })), (0, qw.l)(aw.xc.TaskProgress, (ww => {
        const Pw = (0, Tw.h)(ww);
        (0, Tw.c)(Pw) && "string" === typeof Pw.taskId && "number" === typeof Pw.progress && LU({
          taskId: Pw.taskId,
          progress: Pw.progress
        })
      })))
    }
    const AU = Bw.h.UQ / 2,
      lU = [AU, -AU, -AU, -AU, AU, AU, -AU, AU],
      dU = [0, 0, 0];

    function HU(ww, Pw, Uw) {
      for (let Fw = 0; Fw < ww.length; Fw += 2)
        if (ww[Fw] === Pw && ww[Fw + 1] === Uw) return !0;
      return !1
    }
    const qU = {
      blocksStandingOn: function() {
        const ww = (0, jw.k)();
        if (null === ww) return [];
        const {
          api: Pw,
          chunks: Uw,
          tables: Fw
        } = ww;
        if (!Pw.readPosition(Pw.localId, dU)) return [];
        const [Dw, uw, pw] = dU, ow = Math.ceil(uw) - 1, Lw = [], Kw = [];
        for (let jw = 0; jw < lU.length; jw += 2) {
          const ww = Dw + lU[jw],
            Pw = pw + lU[jw + 1];
          if (Number.isInteger(ww) || Number.isInteger(Pw)) continue;
          const uw = Math.floor(ww),
            tw = Math.floor(Pw);
          if (HU(Kw, uw, tw)) continue;
          const ew = Uw.Kj(uw, ow, tw);
          Fw.isSolidBlockId(ew) && (Kw.push(uw, tw), Lw.push(Fw.nameOfId(ew)))
        }
        return Lw
      },
      dropAhead: function() {
        const ww = (0, jw.k)();
        return null !== ww && 0 !== (zw.y.playerFlags(ww.api.apiView, 0) & zw.pd.DropAhead)
      }
    };
    var MU = Uw(42302),
      mU = Uw(43805),
      fU = Uw(39064),
      BU = Uw(43725);
    const zU = new Set(["replayLoad", "replaySave", "replaySaveAs", "replayTimelineZoomIn", "replayTimelineZoomOut"]),
      YU = new Set(["replaySkipBack", "replaySkipForward", "replaySpeedUp", "replaySpeedDown", "replayRecordKeyframe"]);

    function SU() {
      const ww = new Set;
      return {
        add: Pw => (ww.add(Pw), () => {
          ww.delete(Pw)
        }),
        fire() {
          for (const Pw of ww) Pw()
        }
      }
    }
    const iU = Object.freeze([]);

    function kU(ww, Pw) {
      let Uw, {
        rereads: Fw,
        followLocalId: Dw
      } = Pw;
      const jw = () => (Uw = (0, ew.p)(Uw, ww()), Uw);
      return {
        current: jw,
        watch(ww) {
          const Pw = (0, Hw.b)((Pw => {
            Fw(Pw) && ww(jw())
          }));
          if (!Dw) return Pw;
          let Uw = (0, dw.f)();
          const pw = (0, uw.s)((() => {
            const Pw = (0, dw.f)();
            Pw !== Uw && (Uw = Pw, ww(jw()))
          }));
          return () => {
            Pw(), pw()
          }
        }
      }
    }
    const xU = {
        players: kU((function() {
          const ww = Hw.f.ids(),
            Pw = {};
          for (const uw of ww) {
            var Uw, Fw, Dw;
            Pw[uw] = {
              name: null !== (Uw = Hw.f.getName(uw)) && void 0 !== Uw ? Uw : null,
              ranks: null !== (Fw = Hw.f.getSetting(uw, "ranks")) && void 0 !== Fw ? Fw : iU,
              cosmetics: null !== (Dw = (0, Hw.i)(uw)) && void 0 !== Dw ? Dw : null
            }
          }
          return {
            ids: ww,
            byId: Pw,
            localId: (0, dw.f)()
          }
        }), {
          rereads: ww => "roster" !== ww.kind || ww.members || ww.settings.has("ranks"),
          followLocalId: !0
        }),
        lobbyLeaderboardRows: kU((function() {
          const ww = {};
          for (const Dw of Hw.f.ids()) {
            var Pw, Uw, Fw;
            ww[Dw] = {
              colour: null !== (Pw = Hw.f.getSetting(Dw, "colorInLobbyLeaderboard")) && void 0 !== Pw ? Pw : null,
              values: null !== (Uw = Hw.f.getSetting(Dw, "lobbyLeaderboardValues")) && void 0 !== Uw ? Uw : null,
              tags: null !== (Fw = Hw.f.getSetting(Dw, "lobbyLeaderboardTags")) && void 0 !== Fw ? Fw : null
            }
          }
          return ww
        }), {
          rereads: function(ww) {
            if ("roster" !== ww.kind) return "reset" === ww.kind;
            const {
              members: Pw,
              settings: Uw
            } = ww;
            return Pw || Uw.has("colorInLobbyLeaderboard") || Uw.has("lobbyLeaderboardValues") || Uw.has("lobbyLeaderboardTags")
          },
          followLocalId: !1
        })
      },
      GU = {
        cosmeticsUpdated: {
          watch: ww => (0, Hw.b)((Pw => {
            if ("cosmetics" !== Pw.kind) return;
            const Uw = (0, dw.f)();
            ww(Pw.updates.map((ww => {
              let {
                uw: Pw,
                jw: Fw,
                pw: Dw
              } = ww;
              return {
                local: Pw === Uw,
                jw: Fw,
                pw: Dw
              }
            })))
          }))
        }
      };
    var vU = Uw(5843),
      CU = Uw(2360),
      yU = Uw(1235),
      RU = Uw(43903);
    let OU = !1,
      cU = null;
    var TU = Uw(38729);
    const JU = {
      setShopOpen(ww) {
        var Pw;
        null === (Pw = (0, jw.k)()) || void 0 === Pw || Pw.send(Ow.b.ShopMenuChanged, (0, Ow.O)(ww))
      },
      buyShopItem(ww) {
        var Pw;
        let {
          categoryKey: Uw,
          itemKey: Fw,
          userInput: Dw
        } = ww;
        null === (Pw = (0, jw.k)()) || void 0 === Pw || Pw.send(Ow.b.ItemBought, {
          categoryKey: Uw,
          itemKey: Fw,
          shopVersion: Lw.b.get("_shopVersion"),
          userInput: Dw
        })
      },
      saveBedwarsQuickBuy(ww) {
        var Pw;
        let {
          pins: Uw
        } = ww;
        null === (Pw = (0, jw.k)()) || void 0 === Pw || Pw.clientApi.sendMessageToServer(TU.b, {
          bedwarsQuickBuyPins: Uw
        })
      }
    };
    let VU = !1;
    var rU = Uw(7651);
    const IU = zP.z.LookFrozen | zP.z.ClicksSuppressed;

    function XU(ww, Pw) {
      var Uw;
      null !== (Uw = (0, jw.k)()) && void 0 !== Uw && Uw.send(ww, Pw) || console.warn(`[bloxd-wasm-client] message ${ww} not sent: no live game or the core's command ring is full`)
    }(0, qw.l)(Rw.gb, (ww => {
      const Pw = (0, Tw.e)(Rw.gb, ww);
      void 0 !== Pw && tw.l.Kt("setDiscordReportKey", Pw)
    }));
    const NU = {
      ignorePlayer(ww) {
        XU(Ow.b.IgnoreUser, (0, Ow.z)({
          vp: ww
        }))
      },
      reportPlayer(ww) {
        let {
          playerId: Pw,
          chatMsgId: Uw,
          contextChatMsgIds: Fw,
          policy: Dw,
          details: uw
        } = ww;
        XU(Ow.b.UserReport, (0, Ow.db)({
          QK: Pw,
          hK: Uw,
          policy: Dw,
          zj: uw,
          EK: Fw
        }))
      },
      reportWorldCodeChat(ww) {
        let {
          chatMsgId: Pw,
          policy: Uw,
          details: Fw
        } = ww;
        XU(Ow.b.UserReport, (0, Ow.db)({
          QK: "",
          hK: Pw,
          policy: Uw,
          zj: Fw,
          EK: []
        }))
      },
      requestDiscordReportKey(ww) {
        XU(Ow.b.ReqDiscordReportKey, (0, Ow.K)(ww))
      },
      reportLobbyOrGame(ww) {
        let {
          target: Pw,
          policy: Uw,
          details: Fw
        } = ww;
        "customGame" === Pw ? XU(Ow.b.CustomGameReport, (0, Ow.t)({
          policy: Uw,
          zj: Fw
        })) : XU(Ow.b.LobbyReport, (0, Ow.B)({
          policy: Uw,
          zj: Fw
        }))
      },
      updateMyCosmetic(ww) {
        XU(Ow.b.UpdateMyCosmetic, (0, Ow.bb)(ww))
      },
      holdEmoteWheel(ww) {
        !ww || SP ? (0, rU.f)(IU, ww ? IU : 0) : tw.l.Kt("requestEmoteWheelHoldRelease")
      }
    };
    var bU = Uw(44055),
      wF = Uw(12813);
    const PF = [0, 0, 0],
      UF = [0, 0, 0],
      FF = [0, 0, 0],
      DF = {
        blockAtViewPoint(ww) {
          let {
            x: Pw,
            y: Uw
          } = ww;
          const Fw = (0, jw.k)();
          if (null === Fw || void 0 === Fw || !Fw.renderFrame.hasView) return null;
          const {
            renderFrame: Dw,
            clientApi: uw,
            api: pw
          } = Fw;
          let ow = 0;
          return function(ww, Pw, Uw, Fw, Dw, uw) {
            const jw = [Math.floor(Pw[0]), Math.floor(Pw[1]), Math.floor(Pw[2])],
              pw = [0, 0, 0],
              ow = [1 / 0, 1 / 0, 1 / 0],
              Lw = [1 / 0, 1 / 0, 1 / 0];
            for (let ew = 0; ew < 3; ew++) pw[ew] = Math.sign(Uw[ew]), 0 !== pw[ew] && (Lw[ew] = Math.abs(1 / Uw[ew]), ow[ew] = (jw[ew] + (pw[ew] > 0 ? 1 : 0) - Pw[ew]) / Uw[ew]);
            let Kw = 0,
              tw = Math.abs(Uw[0]) > Math.abs(Uw[1]) ? 0 : 1;
            for (Math.abs(Uw[2]) > Math.abs(Uw[tw]) && (tw = 2); Kw <= Fw;) {
              if (ww(jw[0], jw[1], jw[2])) return Dw[0] = jw[0], Dw[1] = jw[1], Dw[2] = jw[2], uw[0] = 0, uw[1] = 0, uw[2] = 0, uw[tw] = -pw[tw], !0;
              tw = ow[0] < ow[1] ? 0 : 1, ow[2] < ow[tw] && (tw = 2), Kw = ow[tw], jw[tw] += pw[tw], ow[tw] += Lw[tw]
            }
            return !1
          }(((ww, Pw, Uw) => (ow = uw.getBlockId(ww, Pw, Uw), 0 !== ow)), Dw.cameraPosition, function(ww, Pw, Uw, Fw) {
            const Dw = 2 * Pw - 1,
              uw = 1 - 2 * Uw,
              jw = ww(0) - Dw * ww(3),
              pw = ww(4) - Dw * ww(7),
              ow = ww(8) - Dw * ww(11),
              Lw = ww(1) - uw * ww(3),
              Kw = ww(5) - uw * ww(7),
              tw = ww(9) - uw * ww(11);
            Fw[0] = pw * tw - ow * Kw, Fw[1] = ow * Lw - jw * tw, Fw[2] = jw * Kw - pw * Lw;
            const ew = Fw[0] * ww(3) + Fw[1] * ww(7) + Fw[2] * ww(11) < 0 ? -1 : 1,
              Qw = Math.hypot(Fw[0], Fw[1], Fw[2]) * ew;
            return Fw[0] /= Qw, Fw[1] /= Qw, Fw[2] /= Qw, Fw
          }((ww => zw.y.viewProj(pw.apiView, 0, ww)), Pw, Uw, PF), 128, UF, FF) ? {
            pos: [UF[0], UF[1], UF[2]],
            normal: [FF[0], FF[1], FF[2]],
            name: (0, wF.e)(ow)
          } : null
        }
      },
      uF = {
        setBlockHighlight(ww) {
          var Pw;
          null === (Pw = (0, jw.k)()) || void 0 === Pw || Pw.setBlockHighlight(ww)
        }
      };
    var jF = Uw(2640),
      pF = Uw(44058),
      oF = Uw(43885),
      LF = Uw(44067),
      KF = Uw(2791),
      tF = Uw(978);
    const eF = {
        icon: ".EntireInventoryWrapper .InvenBodyRight .InvenItem .DrawnBlockIcon",
        fallbackRem: 4,
        asked: new Set
      },
      QF = {
        icon: ".EntireInventoryWrapper .LazyLoadedItemWrapper .InvenItem .DrawnBlockIcon",
        fallbackRem: .9 * eF.fallbackRem,
        asked: new Set
      },
      hF = 2e3,
      EF = 4;
    let ZF = [],
      gF = !1,
      WF = !1,
      nF = !1;
    const sF = new Set,
      aF = [];
    let AF = 0,
      lF = null;

    function dF() {
      return gF && (0, pF.h)()
    }

    function HF() {
      let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Fw.gameBridge.latest("inventory");
      if (nF && !WF) {
        for (const Uw of ww.player) {
          var Pw;
          if (null !== Uw) qF(null !== (Pw = Uw.icon) && void 0 !== Pw ? Pw : Uw.name, eF)
        }
        for (const ww of [...zw.P, ...ZF]) qF(ww, QF);
        mF()
      }
    }

    function qF(ww, Pw) {
      Pw.asked.has(ww) || sF.has(ww) || ("model" === Fw.gameBridge.lookup("itemIcon", ww).kind ? (Pw.asked.add(ww), aF.push({
        name: ww,
        slot: Pw
      })) : sF.add(ww))
    }

    function MF(ww) {
      ZF = ww, HF()
    }

    function mF() {
      !nF || WF || null !== lF || 0 === aF.length || AF >= EF || (lF = (0, tF.d)((() => {
        lF = null;
        const ww = aF.shift();
        void 0 !== ww && nF && (AF++, async function(ww, Pw) {
          var Uw, Dw;
          if (await (0, pF.m)(), !nF) return void Pw.asked.delete(ww);
          if (!(0, pF.h)()) return void(WF = !0);
          const uw = window.devicePixelRatio,
            jw = null !== (Uw = null === (Dw = document.querySelector(Pw.icon)) || void 0 === Dw ? void 0 : Dw.getBoundingClientRect().width) && void 0 !== Uw ? Uw : 0,
            pw = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16,
            ow = Math.round((jw > 0 ? jw : Pw.fallbackRem * pw) * uw);
          try {
            await Fw.gameBridge.query("blockIcon", {
              name: ww,
              size: ow,
              lineWidth: (0, KF.c)(uw)
            }) || Pw.asked.delete(ww)
          } catch {
            Pw.asked.delete(ww)
          }
        }(ww.name, ww.slot).finally((() => {
          AF--, mF()
        })), mF())
      }), {
        timeoutMs: hF
      }))
    }
    var fF = Uw(41286),
      BF = Uw(44076),
      zF = Uw(44078),
      YF = Uw(6183),
      SF = Uw(6190);
    let iF = null,
      kF = null;

    function xF(ww) {
      const Pw = ww.startsWith(SF.n),
        [Uw, Fw = Uw, Dw = Uw] = (Pw ? ww.slice(SF.n.length) : ww).split(SF.j);
      return {
        top: Uw,
        left: Fw,
        right: Dw,
        half: Pw
      }
    }

    function GF(ww) {
      const Pw = null === iF ? void 0 : (0, YF.d)(ww),
        Uw = void 0 === Pw ? 0 : iF.codes[Pw];
      return 0 === Uw ? void 0 : iF.pool[Uw - 1]
    }
    var vF = Uw(6179);
    let CF = null,
      yF = null;
    let RF = null,
      OF = null;

    function cF(ww) {
      var Pw, Uw;
      return null !== (Pw = null === (Uw = OF) || void 0 === Uw ? void 0 : Uw.drawnBlockModelIconUrl(ww)) && void 0 !== Pw ? Pw : null
    }
    var TF = Uw(41258),
      JF = Uw(41278);
    const VF = "item:";
    let rF = null,
      IF = null,
      XF = null,
      NF = null,
      bF = !1,
      wD = !1;

    function PD() {
      return wD || (wD = !0, (RF ??= Uw.e(4).then((() => Uw(66061))).then((ww => (OF = ww, !0)), (ww => (console.warn("Block model icons failed to load, so model blocks show their flat sprite", ww), !1))), RF).then((ww => {
        ww && (0, jF.c)()
      }))), XF ??= Promise.all([(0, vF.f)(), (kF ??= Uw.e(1).then((() => Uw(66048))).then((ww => {
        let {
          BLOCK_FACE_RUNS: Pw,
          BLOCK_FACES: Uw,
          MAX_FACE_ITEM_ID: Fw
        } = ww;
        iF = {
          codes: (0, SF.B)(Pw, Fw + 1),
          pool: Uw.split(SF.y).map(xF)
        }
      }), (ww => {
        throw kF = null, ww
      })), kF), (0, JF.d)(), Uw.e(292).then((() => Uw(38707)))]).then((ww => {
        let [, , Pw, Uw] = ww;
        Pw.followBundledTextures(), rF = Pw, IF = Uw, (0, jF.c)()
      }), (ww => {
        XF = null, console.warn("[bloxd-wasm-client] the item icon tables did not load, so item icons stay blank", ww)
      })), XF
    }

    function UD(ww) {
      var Pw, Uw;
      return null !== (Pw = null === (Uw = (0, TF.d)()) || void 0 === Uw ? void 0 : Uw.textureUrl(ww)) && void 0 !== Pw ? Pw : rF.itemSpriteUrl(ww)
    }

    function FD(ww) {
      var Pw, Uw;
      return null !== (Pw = null === (Uw = (0, TF.d)()) || void 0 === Uw ? void 0 : Uw.textureUrl(ww)) && void 0 !== Pw ? Pw : rF.blockTextureUrl(ww)
    }

    function DD(ww) {
      var Pw;
      return null !== (Pw = (0, vF.c)(ww)) && void 0 !== Pw ? Pw : ww
    }

    function uD(ww) {
      const Pw = (0, TF.d)();
      return null !== Pw && (null !== Pw.textureUrl(DD(ww)) || function(ww) {
        var Pw, Uw;
        return null !== (Pw = null === (Uw = OF) || void 0 === Uw ? void 0 : Uw.blockModelIconModels(ww)) && void 0 !== Pw ? Pw : [ww]
      }(ww).some((ww => null !== Pw.modelUrl(ww))))
    }

    function jD(ww, Pw) {
      var Uw, Fw, Dw;
      return null !== (Uw = null !== (Fw = null !== (Dw = FD(ww)) && void 0 !== Dw ? Dw : null === Pw || void 0 === Pw ? void 0 : Pw.rotated[ww]) && void 0 !== Fw ? Fw : null === Pw || void 0 === Pw ? void 0 : Pw.animated[ww]) && void 0 !== Uw ? Uw : rF.notFoundUrl()
    }

    function pD(ww) {
      return void 0 !== (0, YF.d)(ww) ? ww : /^[1-9][0-9]*$/.test(ww) ? (0, YF.f)(Number(ww)) : void 0
    }

    function oD(ww) {
      var Pw;
      if (ww.startsWith(VF)) {
        var Uw;
        const Pw = (0, vF.c)(ww.slice(5));
        return null !== (Uw = void 0 === Pw ? null : UD(Pw)) && void 0 !== Uw ? Uw : rF.notFoundUrl()
      }
      return null !== (Pw = rF.particleUrl(ww)) && void 0 !== Pw ? Pw : rF.notFoundUrl()
    }

    function LD(ww, Pw) {
      return "StairsBlock" === ww ? ww : Pw ? "SlabBlock" : "CubeBlock"
    }
    const KD = {
        async blockIcon(ww) {
          var Pw;
          let {
            name: Fw,
            size: Dw,
            lineWidth: uw
          } = ww;
          await PD();
          const jw = null !== (Pw = pD(Fw)) && void 0 !== Pw ? Pw : Fw,
            pw = function(ww, Pw, Uw) {
              return null !== OF && OF.hasBlockModelIcon(ww) ? OF.getBlockModelIconUrl(ww, Pw, Uw) : null
            }(jw, Dw, uw);
          if (null !== pw) return pw;
          const ow = GF(jw),
            Lw = (0, YF.d)(jw),
            Kw = void 0 === Lw || null === IF ? void 0 : IF.itemTypeNameOf(Lw);
          if (null === rF || void 0 === ow) return "";
          const tw = [ow.top, ow.left, ow.right].some((ww => null === FD(ww))),
            ew = tw ? await (NF ??= Uw.e(10).then((() => Uw(39122))).then((ww => (bF && (bF = !1, (0, jF.c)()), {
              rotated: ww.rotatedBlockTextures,
              animated: ww.animatedBlockTextures
            })), (ww => (NF = null, bF = !0, console.warn("[bloxd-wasm-client] the built block atlas did not load, so some block icons stay blank", ww), null))), NF) : null;
          if (tw && null === ew) return "";
          const Qw = {
              top: jD(ow.top, ew),
              left: jD(ow.left, ew),
              right: jD(ow.right, ew),
              itemType: LD(Kw, ow.half)
            },
            hw = (0, TF.c)(),
            Ew = 0 === hw ? jw : `${jw}#${hw}`;
          return (await (CF ??= Uw.e(2).then((() => Uw(66056))).then((ww => (yF = ww, ww)), (ww => {
            throw CF = null, ww
          })), CF)).drawBlockIconUrl(Ew, Dw, uw, (() => Qw))
        }
      },
      tD = {
        itemIcon: function(ww) {
          var Pw, Uw, Dw, uw;
          if (null === rF) return PD(), Fw.DEFAULT_CLIENT_PAGE_SOURCES.lookups.itemIcon(ww);
          if ((0, BF.g)(ww)) return {
            kind: "icon",
            url: null !== (Uw = null !== (Dw = null === (uw = (0, TF.d)()) || void 0 === uw ? void 0 : uw.textureUrl(ww)) && void 0 !== Dw ? Dw : rF.ingameIconUrl(ww)) && void 0 !== Uw ? Uw : rF.notFoundUrl()
          };
          if (ww.startsWith(BF.d)) return {
            kind: "icon",
            url: oD(ww.slice(BF.d.length))
          };
          if (0 === (0, YF.g)()) return (0, zF.b)(), Fw.DEFAULT_CLIENT_PAGE_SOURCES.lookups.itemIcon(ww);
          const jw = null !== (Pw = pD(ww)) && void 0 !== Pw ? Pw : ww,
            pw = (0, YF.d)(jw),
            ow = void 0 === pw ? void 0 : IF.itemTypeNameOf(pw);
          if (void 0 !== GF(jw)) return {
            kind: "drawnBlock"
          };
          const Lw = function(ww) {
            var Pw;
            return null !== (Pw = UD(DD(ww))) && void 0 !== Pw ? Pw : rF.notFoundUrl()
          }(jw);
          if (function(ww) {
              return null !== OF && OF.hasBlockModelIcon(ww)
            }(jw) && !uD(jw)) return {
            kind: "model",
            url: Lw,
            drawn: cF(jw)
          };
          if ("Gun" === ow) return {
            kind: "gun",
            url: Lw
          };
          if (void 0 !== pw && "GrayscaleArmour" === IF.itemTypeOf(pw) || Object.hasOwn(fF.e, jw)) {
            var Kw;
            const Pw = null !== (Kw = (0, fF.i)(ww)) && void 0 !== Kw ? Kw : (0, fF.i)(jw);
            if (Pw) return {
              kind: "item",
              url: Lw,
              tint: Pw
            }
          }
          return {
            kind: "item",
            url: Lw
          }
        },
        hasIcon: function(ww) {
          return void 0 !== pD(ww) || (0, BF.g)(ww) || ww.startsWith(BF.d)
        },
        isItemName: function(ww) {
          return void 0 !== pD(ww)
        }
      };

    function eD() {
      (0, Fw.installPageSources)({
        commands: {
          ...Fw.DEFAULT_CLIENT_PAGE_SOURCES.commands,
          setChunkAddDistance: oF.j,
          prewarmCreativeIcons: MF
        },
        queries: KD,
        lookups: {
          ...Fw.DEFAULT_CLIENT_PAGE_SOURCES.lookups,
          ...tD,
          iH: oF.d,
          drawCallStats: LF.j,
          iconsDrawAhead: dF
        }
      }), (0, jF.c)(), PD(), (0, cP.isWebKit)() || (0, pF.m)(), gF || (gF = !0, tw.l.subscribe("gameJoined", (() => {
        var ww;
        nF = !1, null === (ww = lF) || void 0 === ww || ww(), lF = null;
        for (const {
            name: Pw,
            slot: Uw
          }
          of aF.splice(0)) Uw.asked.delete(Pw)
      })), tw.l.subscribe("gamePlayable", (() => {
        nF = !0, HF()
      })), Fw.gameBridge.subscribe("inventory", HF), Fw.gameBridge.subscribe("itemIconsVersion", (() => {
        sF.clear(), HF()
      })))
    }
    var QD = Uw(785),
      hD = Uw(44082);

    function ED(ww) {
      return ww.map(Math.floor).join(" ")
    }

    function ZD(ww) {
      return null === ww.amount || 1 === ww.amount ? ww.name : `${ww.amount} ${ww.name}`
    }
    var gD = Uw(43727);

    function WD(ww) {
      var Pw, Uw, Fw;
      if (!ww) return gD.e;
      const Dw = ww.playerFeet();
      if (!Dw) return "The player isn't in the world yet, so nothing in it can be seen.";
      const {
        slots: uw,
        heldSlot: jw
      } = ww.inventory();
      return function(ww) {
        const Pw = [];
        null !== ww.game && Pw.push(`Game: ${ww.game}.`);
        const Uw = null === ww.health ? "" : `, health ${Math.round(ww.health)}${null===ww.maxHealth?"":` of ${Math.round(ww.maxHealth)}`}`;
        Pw.push(`The player (the creator) stands at ${ED(ww.position)}${Uw}, ${ww.creative?"in":"not in"} creative mode.`);
        const Fw = ww.slots[ww.heldSlot];
        Pw.push(Fw ? `Holding (slot ${ww.heldSlot}): ${ZD(Fw)}.` : `Holding nothing (slot ${ww.heldSlot} is empty).`);
        const Dw = ww.slots.flatMap(((ww, Pw) => ww ? [`slot ${Pw}: ${ZD(ww)}`] : []));
        Pw.push(Dw.length > 0 ? `Inventory: ${Dw.join(", ")}.` : "Inventory: empty.");
        const uw = Pw => Math.hypot(Pw.position[0] - ww.position[0], Pw.position[1] - ww.position[1], Pw.position[2] - ww.position[2]),
          jw = [...ww.nearby].sort(((ww, Pw) => uw(ww) - uw(Pw)));
        if (0 === jw.length) Pw.push("No other players or mobs are near enough to see.");
        else {
          Pw.push("Near them, nearest first:");
          for (const ww of jw.slice(0, 20)) {
            const Uw = "player" === ww.kind ? `player "${ww.name||"?"}"` : ww.name && ww.name !== ww.kind ? `${ww.kind} "${ww.name}"` : ww.kind,
              Fw = Math.round(uw(ww));
            Pw.push(`- ${Uw} at ${ED(ww.position)}, ${Fw} block${1===Fw?"":"s"} away`)
          }
          jw.length > 20 && Pw.push(`- and ${jw.length-20} more further away`)
        }
        return ww.droppedItems > 0 && Pw.push(`${ww.droppedItems} dropped item${1===ww.droppedItems?" is":"s are"} on the ground nearby.`), Pw.join("\n")
      }({
        game: null !== (Pw = (0, IP.e)().gameNameWithVariation) && void 0 !== Pw ? Pw : null,
        position: Dw,
        health: null !== (Uw = Lw.b.get("_health")) && void 0 !== Uw ? Uw : null,
        maxHealth: null !== (Fw = Lw.b.get("_totalMaxHealth")) && void 0 !== Fw ? Fw : null,
        creative: !0 === Lw.b.get("creative"),
        heldSlot: jw,
        slots: uw,
        nearby: ww.nearby(),
        droppedItems: ww.droppedItems()
      })
    }

    function nD(ww) {
      if (null === ww || void 0 === ww || !ww.isCoreRunning) return null;
      const {
        api: Pw,
        chunks: Uw,
        items: Fw,
        tables: Dw
      } = ww;
      return {
        playerFeet() {
          const ww = Pw.pH(Pw.localId);
          return null !== ww && void 0 !== ww && ww.every(Number.isFinite) ? ww : null
        },
        chunkBlocks: ww => Uw.isLoaded(ww[0], ww[1], ww[2]) ? (ww, Pw, Fw) => Uw.Kj(ww, Pw, Fw) : null,
        blockName: ww => Dw.nameOfId(ww),
        inventory: () => ({
          slots: Fw.playerItems().map((ww => ww ? {
            name: ww.name,
            amount: ww.amount
          } : null)),
          heldSlot: Fw.selectedSlot
        }),
        nearby() {
          const Uw = [];
          for (let Dw = 0; Dw < Pw.idStr.length; Dw++) {
            var Fw;
            const uw = Pw.idStr[Dw],
              jw = Pw.serverIds[Dw],
              pw = Pw.kinds[Dw];
            if (null === uw || Pw.isLocal(jw) || pw >>> zw.e !== zw.x.Lifeform) continue;
            const ow = Pw.pH(jw),
              Lw = QD.d[pw & zw.h];
            ow && void 0 !== Lw && Uw.push({
              kind: "Player" === Lw ? "player" : Lw,
              name: null !== (Fw = ww.clientApi.getEntityName(uw)) && void 0 !== Fw ? Fw : null,
              position: ow
            })
          }
          return Uw
        },
        droppedItems() {
          let ww = 0;
          for (let Uw = 0; Uw < Pw.idStr.length; Uw++) null !== Pw.idStr[Uw] && Pw.kinds[Uw] >>> zw.e === zw.x.Item && ww++;
          return ww
        }
      }
    }
    const sD = {
        worldCodeAiChunk: ww => Promise.resolve(function(ww, Pw) {
          if (!ww) return gD.d;
          const Uw = ww.playerFeet();
          if (!Uw) return "The player isn't in the world yet, so no blocks can be seen.";
          const Fw = Bw.h.ft,
            Dw = (0, hD.i)(null !== Pw && void 0 !== Pw ? Pw : Uw, Fw),
            uw = ww.chunkBlocks(Dw);
          return uw ? (0, hD.c)(Dw, Fw, ((Pw, Uw, Fw) => {
            const Dw = uw(Pw, Uw, Fw);
            return 0 === Dw ? null : ww.blockName(Dw).split("|")[0]
          }), Uw) : `The chunk from ${Dw.join(" ")} isn't loaded: only chunks near the player are. The player's feet are at ${Uw.map(Math.floor).join(" ")}.`
        }(nD((0, jw.k)()), ww)),
        worldCodeAiGameState: () => Promise.resolve(WD(nD((0, jw.k)())))
      },
      aD = function(ww) {
        const Pw = SU(),
          Fw = SU(),
          Dw = new Set,
          uw = new Set,
          jw = () => {
            var Pw, Uw;
            return null !== (Pw = null === (Uw = ww.runtime()) || void 0 === Uw ? void 0 : Uw.currentViewer) && void 0 !== Pw ? Pw : null
          };
        let pw = null,
          ow = null;
        const Lw = (ww, Pw) => ({
            current: ww,
            watch(Uw) {
              let Fw = ww();
              return Pw.add((() => {
                const Pw = ww();
                Pw !== Fw && (Fw = Pw, Uw(Pw))
              }))
            }
          }),
          Kw = ww => ({
            watch: Pw => (ww.add(Pw), () => {
              ww.delete(Pw)
            })
          }),
          Qw = ww => {
            const Pw = jw(),
              Uw = null === Pw || void 0 === Pw ? void 0 : Pw.view;
            Pw && Uw && Pw.seek(Math.max(0, Math.min(Uw.totalTicks - 1, Uw.yt + ww * Aw.vd)))
          },
          hw = {
            replay: Lw((() => {
              var ww;
              const Pw = jw(),
                Uw = null !== (ww = null === Pw || void 0 === Pw ? void 0 : Pw.view) && void 0 !== ww ? ww : null;
              return null === Pw || null === Uw || Uw.state === Aw.ed.None ? (pw = null, null) : (pw = (0, ew.p)(pw, {
                id: Pw.id,
                yt: Uw.yt,
                totalTicks: Uw.totalTicks,
                he: Aw.vd,
                playing: Uw.state === Aw.ed.Playing,
                speed: Uw.speed,
                cameraMode: Uw.cameraMode,
                freecam: "freecam" === Uw.cameraMode
              }), pw)
            }), Pw),
            replayEdits: Lw((() => {
              var ww;
              const Pw = jw(),
                Uw = null !== (ww = null === Pw || void 0 === Pw ? void 0 : Pw.view) && void 0 !== ww ? ww : null;
              return null === Pw || null === Uw || Uw.state === Aw.ed.None ? (ow = null, null) : (ow = (0, ew.p)(ow, {
                cameraKeyframes: [...Pw.keyframes],
                playbackMark: Uw.mark,
                fileName: Pw.fileName,
                unsavedChanges: Pw.unsavedChanges,
                suggestSaveAs: Pw.suggestSaveAs
              }), ow)
            }), Pw),
            replayRecorder: Lw((() => {
              var Pw, Uw;
              return null !== (Pw = null === (Uw = ww.runtime()) || void 0 === Uw ? void 0 : Uw.recorder.current) && void 0 !== Pw ? Pw : BU.b.states.replayRecorder.current()
            }), Fw),
            replayVideoExporting: {
              current: mU.d,
              watch: ww => (0, tw.o)("replayViewer|videoExportChanged", (() => {
                ww((0, mU.d)())
              }))
            }
          },
          Ew = {
            replayUiActionRequested: Kw(uw),
            replayViewerRequested: Kw(Dw)
          },
          Zw = ww => {
            for (const Pw of Dw) Pw(ww)
          },
          gw = () => {
            var Fw;
            !0 === (null === (Fw = jw()) || void 0 === Fw ? void 0 : Fw.isOpen) && Promise.all([Uw.e(137), Uw.e(96)]).then((() => Uw(66039))).then((Uw => {
              let {
                startWasmReplayVideoExport: Fw
              } = Uw;
              return Fw({
                viewer: jw,
                canvas: () => {
                  var Pw, Uw;
                  return null !== (Pw = null === (Uw = ww.canvas) || void 0 === Uw ? void 0 : Uw.call(ww)) && void 0 !== Pw ? Pw : null
                },
                watchViewer: Pw.add,
                requestViewer: Zw
              })
            }), (ww => {
              console.error("Couldn't load the video export", ww), EU.NotificationProvider.showAlertPopup({
                title: "Video export failed",
                subtitle: "Check your connection, then try again."
              })
            })).catch((ww => {
              console.error("The video export failed", ww)
            }))
          },
          Ww = {
            replayAction(ww) {
              if ((0, mU.d)()) return;
              const Pw = jw();
              switch (ww) {
                case "replaySkipBack":
                  Qw(-1);
                  break;
                case "replaySkipForward":
                  Qw(1);
                  break;
                case "replaySpeedUp":
                case "replaySpeedDown":
                  null !== Pw && void 0 !== Pw && Pw.view && Pw.setSpeed((0, MU.d)(Pw.view.speed, "replaySpeedUp" === ww ? "up" : "down"));
                  break;
                case "replayRecordKeyframe":
                  null === Pw || void 0 === Pw || Pw.addKeyframe()
              }
            },
            setReplayPlaying(ww) {
              var Pw, Uw;
              (0, mU.d)() || (ww ? null === (Pw = jw()) || void 0 === Pw || Pw.play() : null === (Uw = jw()) || void 0 === Uw || Uw.pause())
            },
            seekReplay(ww) {
              var Pw;
              let {
                yt: Uw,
                ignorePlaybackMark: Fw
              } = ww;
              null === (Pw = jw()) || void 0 === Pw || Pw.seek(Uw, null !== Fw && void 0 !== Fw && Fw)
            },
            setReplayCameraMode(ww) {
              var Pw;
              null === (Pw = jw()) || void 0 === Pw || Pw.setCameraMode(ww)
            },
            syncReplayCameraMode() {},
            setReplayCameraKeyframe(ww) {
              var Pw;
              null === (Pw = jw()) || void 0 === Pw || Pw.setKeyframe(ww)
            },
            moveReplayCameraKeyframe(ww) {
              var Pw;
              let {
                from: Uw,
                to: Fw
              } = ww;
              null === (Pw = jw()) || void 0 === Pw || Pw.moveKeyframe(Uw, Fw)
            },
            deleteReplayCameraKeyframes(ww) {
              var Pw;
              let {
                start: Uw,
                end: Fw
              } = ww;
              null === (Pw = jw()) || void 0 === Pw || Pw.deleteKeyframes(Uw, Fw)
            },
            setReplayPlaybackMark(ww) {
              var Pw;
              null === (Pw = jw()) || void 0 === Pw || Pw.setMark(ww)
            },
            cropReplay(ww) {
              var Pw, Uw;
              let {
                start: Fw,
                end: Dw
              } = ww;
              return !(0, mU.d)() && (null !== (Pw = null === (Uw = jw()) || void 0 === Uw ? void 0 : Uw.crop(Fw, Dw)) && void 0 !== Pw && Pw)
            },
            holdReplayForShaderPackFailure(ww) {
              const Pw = jw();
              Pw && (Pw.holdForShaderPackFailure(), function(ww) {
                Promise.resolve().then((() => Uw(5685))).then((Pw => {
                  let {
                    shaderPackPage: Uw
                  } = Pw;
                  Uw.block(ww)
                })).catch((ww => {
                  console.warn("[bloxd-wasm-client] the shader pack could not be blocked", ww)
                }))
              }(ww))
            },
            exportReplayVideo() {
              gw()
            },
            toggleRecording() {
              var Pw;
              null === (Pw = ww.runtime()) || void 0 === Pw || Pw.recorder.toggleRecording()
            },
            saveClip() {
              var Pw;
              null === (Pw = ww.runtime()) || void 0 === Pw || Pw.recorder.saveClip()
            },
            setRecorderPrefs(Pw) {
              var Uw;
              let {
                clipping: Fw,
                clipSeconds: Dw
              } = Pw;
              null === (Uw = ww.runtime()) || void 0 === Uw || Uw.recorder.setPrefs(Fw, Dw)
            },
            setReplayViewerOpen(Pw) {
              var Uw;
              (0, mP.f)(Pw) && (null === (Uw = ww.runtime()) || void 0 === Uw || Uw.recorder.viewerShown(Pw))
            },
            recordFlyingMiddleText(Pw) {
              var Uw;
              let {
                content: Fw,
                Fw: Dw,
                angle: uw,
                Dw: jw
              } = Pw;
              null === (Uw = ww.runtime()) || void 0 === Uw || Uw.recorder.recordFlyingText(JSON.stringify(Fw), Dw, uw, jw)
            },
            dragReplayCamera(Pw) {
              var Uw;
              let {
                dx: Fw,
                dy: Dw
              } = Pw;
              null === (Uw = ww.freecam()) || void 0 === Uw || Uw.drag(Fw, Dw)
            },
            moveReplayFreecam(Pw) {
              var Uw;
              null === (Uw = ww.freecam()) || void 0 === Uw || Uw.move(Pw)
            },
            holdReplayFreecamVertical(Pw) {
              var Uw;
              let {
                action: Fw,
                held: Dw
              } = Pw;
              null === (Uw = ww.freecam()) || void 0 === Uw || Uw.holdVertical(Fw, Dw)
            }
          },
          nw = ww => {
            var Pw;
            const Uw = jw(),
              Fw = null !== (Pw = null === Uw || void 0 === Uw ? void 0 : Uw.view) && void 0 !== Pw ? Pw : null;
            zU.has(ww) ? (ww => {
              for (const Pw of uw) Pw(ww)
            })(ww) : YU.has(ww) ? Ww.replayAction(ww) : "replayPlayPause" === ww ? Uw && Fw && Fw.state !== Aw.ed.None && Ww.setReplayPlaying(Fw.state !== Aw.ed.Playing) : "replayChangeCameraMode" === ww ? null === Uw || void 0 === Uw || Uw.cycleCameraMode() : "replayExit" === ww ? !0 === (null === Uw || void 0 === Uw ? void 0 : Uw.inPlayback) && (0, IP.o)((0, fU.e)()) : "replayExportVideo" === ww && gw()
          };
        let sw = !1;
        return {
          states: hw,
          events: Ew,
          commands: Ww,
          lookups: {
            replayCamera() {
              var Pw, Uw, Fw;
              return !0 !== (null === (Pw = jw()) || void 0 === Pw ? void 0 : Pw.isOpen) ? null : null !== (Uw = null === (Fw = ww.cameraView) || void 0 === Fw ? void 0 : Fw.call(ww)) && void 0 !== Uw ? Uw : null
            },
            leaveGameReloadsPage() {
              var ww;
              return !0 === (null === (ww = jw()) || void 0 === ww ? void 0 : ww.inPlayback)
            }
          },
          feed: {
            viewerChanged: () => {
              var ww;
              const Uw = !0 === (null === (ww = jw()) || void 0 === ww ? void 0 : ww.inPlayback);
              Uw !== sw && (sw = Uw, tw.l.Kt("connectedGameChanged")), Pw.fire()
            },
            recorderChanged: Fw.fire,
            keyDown: ww => {
              var Pw;
              switch (ww) {
                case "recordGame":
                  return void Ww.toggleRecording();
                case "recordClip":
                  return void((0, mP.b)() || Ww.saveClip())
              }(0, mU.d)() || ("replayViewerOpen" !== ww ? ww.startsWith("replay") && ((0, mP.b)() || !0 === (null === (Pw = jw()) || void 0 === Pw ? void 0 : Pw.inPlayback)) && nw(ww) : Zw("toggle"))
            }
          }
        }
      }({
        runtime: Dw.m,
        cameraView: () => {
          var ww;
          const Pw = null === (ww = (0, jw.k)()) || void 0 === ww ? void 0 : ww.renderFrame;
          if (!Pw) return null;
          const [Uw, Fw, Dw] = Pw.cameraPosition, [uw, pw, ow] = Pw.cameraDirection;
          return {
            position: [Uw, Fw, Dw],
            direction: [uw, pw, ow]
          }
        },
        canvas: () => {
          var ww, Pw, Uw;
          return null !== (ww = null === (Pw = (Uw = (0, uw.E)()).canvas) || void 0 === Pw ? void 0 : Pw.call(Uw)) && void 0 !== ww ? ww : null
        },
        freecam: Dw.k
      }),
      AD = {
        states: {
          ...sP,
          ...HP.j,
          ...aD.states,
          ...xU,
          ...wP
        },
        events: {
          ...aP,
          ...Mw,
          ...HP.f,
          ...Gw.d,
          ...bU.e,
          ...aD.events,
          ...GU,
          ...xw.g
        },
        commands: {
          ...kw,
          ...lP,
          ...fw,
          ...HP.c,
          ...nU,
          ...NU,
          ...xw.e,
          ...bP,
          ...aD.commands,
          ...JU,
          ...PP,
          ...uF,
          ...qP
        },
        queries: {
          ...HP.g,
          ...sD
        },
        lookups: {
          ...dP,
          ...Vw,
          ...bU.f,
          ...aD.lookups,
          ...iw,
          ...qU,
          ...DF,
          ...UP
        }
      };

    function lD() {
      (0, pw.f)(qw.p), (0, Dw.q)(aD.feed), (0, Gw.h)(), aU(), VU || (VU = !0, (0, qw.l)(Rw.r, (ww => {
        const Pw = (0, Tw.e)(Rw.r, ww);
        (0, Tw.c)(Pw) && tw.l.Kt("showShopFromServer", {
          toggle: Pw.Iu,
          Xu: Pw.Xu
        }, !0)
      })), (0, qw.l)(aw.xc.OverShopInfo, (ww => {
        const Pw = (0, Tw.h)(ww);
        (0, Tw.c)(Pw) && tw.l.Kt("overShopInfo", Pw.info, !0)
      })), (0, qw.l)(aw.xc.ShowShopTutorial, (() => {
        tw.l.Kt("showShopTutorial", null, !0)
      }))), OU || (OU = !0, (0, qw.g)((() => {
        var ww;
        (0, vU.resetLeaveEvents)(), null === (ww = cU) || void 0 === ww || ww(), cU = (0, qw.c)() ? (0, yU.onVisitSessionGameServerConnected)(qw.c) : null, (0, qw.c)() || tw.l.UW()
      })), (0, qw.l)(aw.xc.SetCookie, (ww => {
        const Pw = (0, Tw.h)(ww),
          Uw = (0, IP.e)().gameNameWithVariation;
        (0, Tw.c)(Pw) && "string" === typeof Pw.key && null !== Uw && (0, CU.setCookie)(Uw, Pw.key, Pw.value)
      })), (0, qw.l)(aw.xc.LeaveValues, (ww => {
        const Pw = (0, Tw.h)(ww);
        if ((0, Tw.c)(Pw) && "string" === typeof Pw.leaveEventType) {
          const {
            leaveEventType: ww,
            category: Uw,
            subCategory: Fw,
            value: Dw
          } = Pw;
          (0, vU.updateLeaveValue)({
            leaveEventType: ww,
            category: Uw,
            subCategory: Fw,
            value: Dw
          })
        }
      })), (0, qw.l)(aw.xc.CustomAnalyticsEvent, (ww => {
        const Pw = (0, Tw.h)(ww);
        if ((0, Tw.c)(Pw) && "string" === typeof Pw.cat1) {
          const {
            cat1: ww,
            cat2: Uw,
            cat3: Fw,
            value: Dw
          } = Pw;
          (0, vU.logCustomAnalyticsEvent)({
            cat1: ww,
            cat2: Uw,
            cat3: Fw,
            value: Dw
          })
        }
      })), (0, qw.l)(aw.xc.ProgressionEvent, (ww => {
        const Pw = (0, Tw.h)(ww);
        if ((0, Tw.c)(Pw)) {
          const {
            type: ww,
            location1: Uw,
            location2: Fw,
            location3: Dw,
            score: uw
          } = Pw;
          (0, vU.logProgressionEvent)({
            type: ww,
            location1: Uw,
            location2: Fw,
            location3: Dw,
            score: uw
          })
        }
      })), (0, qw.l)(aw.xc.ResourceEvent, (ww => {
        const Pw = (0, Tw.h)(ww);
        if ((0, Tw.c)(Pw)) {
          const {
            type: ww,
            resourceType: Uw,
            amount: Fw,
            category: Dw,
            itemName: uw
          } = Pw;
          (0, vU.logResourceEvent)({
            type: ww,
            resourceType: Uw,
            amount: Fw,
            category: Dw,
            itemName: uw
          })
        }
      })), (0, qw.l)(aw.xc.LeaderboardResponse, (ww => {
        const Pw = (0, Tw.h)(ww);
        if ((0, Tw.c)(Pw)) {
          const {
            category: ww,
            timeframe: Uw,
            seeTop: Fw,
            data: Dw
          } = Pw;
          tw.l.Kt("leaderboardResponse", {
            category: ww,
            timeframe: Uw,
            seeTop: Fw,
            data: Dw
          })
        }
      })), (0, qw.l)(Rw.w, (ww => {
        const Pw = (0, Tw.e)(Rw.w, ww);
        "string" === typeof Pw && (0, RU.b)(ww.conn, Pw)
      })), (0, qw.l)(Rw.A, (ww => {
        const Pw = (0, Tw.e)(Rw.A, ww);
        "string" === typeof Pw && console.error(`[logErrorToConsole]: ${Pw}`)
      }))), Iw(), (0, bU.c)(), NP || (NP = !0, (0, qw.l)(Rw.i, (ww => {
        const Pw = (0, Tw.e)(Rw.i, ww);
        void 0 !== Pw && (0, XP.n)(Pw)
      }))), oU(), yP(), uP || (uP = !0, (0, uw.r)(jP)), Fw.gameBridge.attach(AD), eD()
    }
  },
  41278: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => jw,
      d: () => pw
    });
    var Fw = Uw(41283);
    let Dw = null,
      uw = null;

    function jw() {
      return Dw ??= Uw.e(89).then((() => Uw(45728))).catch((ww => {
        throw Dw = null, ww
      })), Dw
    }

    function pw() {
      return uw ??= Promise.all([jw(), (0, Fw.g)()]).then((ww => {
        let [Pw] = ww;
        return Pw
      }), (ww => {
        throw uw = null, ww
      })), uw
    }
  },
  41160: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => Dw
    });
    const Fw = {
      wait: function(ww) {
        return new Promise((Pw => {
          setTimeout(Pw, ww)
        }))
      },
      stallMs: 2e4
    };
    class Dw {
      constructor(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Fw;
        this.url = ww, this.options = Pw, this.timing = Uw, this.fetched = null, this.fetchAbort = null, this.scriptUrl = void 0, this.scriptUrl = ww
      }
      ready() {
        if (null === this.fetched) {
          const ww = new AbortController;
          this.fetchAbort = ww, this.fetched = this.fetchWithRetries(ww.signal).then((Pw => (this.fetchAbort === ww && (this.fetchAbort = null), Pw)))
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
      async fetchWithRetries(ww) {
        for (let Pw = 0;; Pw++) {
          const Uw = new URL(this.url);
          if (Pw > 0 && Uw.searchParams.set("cache-bust", `${Date.now()}-${Pw}`), await this.fetchWhole(Uw, ww)) return this.scriptUrl = Uw, !0;
          if (Pw >= 3 || ww.aborted) return !1;
          if (await this.timing.wait(500 * 2 ** Pw), ww.aborted) return !1
        }
      }
      async fetchWhole(ww, Pw) {
        const Uw = new AbortController;
        let Fw;
        const Dw = () => {
            clearTimeout(Fw), Fw = setTimeout((() => {
              Uw.abort()
            }), this.timing.stallMs)
          },
          uw = () => {
            Uw.abort()
          };
        Pw.addEventListener("abort", uw, {
          once: !0
        }), Dw();
        try {
          var jw;
          const Pw = await fetch(ww, {
            signal: Uw.signal
          });
          if (!Pw.ok) return !1;
          const Fw = null === (jw = Pw.body) || void 0 === jw ? void 0 : jw.getReader();
          if (!Fw) return !1;
          for (;;) {
            const {
              done: ww
            } = await Fw.read();
            if (ww) return !0;
            Dw()
          }
        } catch {
          return !1
        } finally {
          clearTimeout(Fw), Pw.removeEventListener("abort", uw)
        }
      }
    }
  },
  41286: (ww, Pw, Uw) => {
    function Fw(ww) {
      let Pw = uw[ww];
      const Uw = ww.split(" ");
      if (Uw.splice(Uw.length - 2, 2), Uw.length > 0) {
        const ww = Uw.join(" "),
          Fw = Dw[ww];
        Fw && (Pw = Fw)
      }
      return Pw
    }
    Uw.d(Pw, {
      e: () => uw,
      i: () => Fw
    });
    const Dw = {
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
      uw = {
        "Wood Helmet": [163, 120, 69],
        "Wood Chestplate": [163, 120, 69],
        "Wood Leggings": [163, 120, 69],
        "Wood Boots": [163, 120, 69],
        "Wood Gauntlets": [163, 120, 69]
      }
  },
  42622: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => Fw
    });
    const Fw = {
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
  38729: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => Fw,
      f: () => Dw
    });
    const Fw = "bedwarsQuickBuy",
      Dw = ["damage", "protection", "generator"]
  },
  7818: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => Fw
    });
    const Fw = ["Damage", "Damage Reduction", "Speed", "VoidJump", "Fist", "Frozen", "Hydrated", "Invisible", "Jump Boost", "Poisoned", "Slowness", "Weakness", "Health Regen", "Healing Pulse", "Haste", "Double Jump", "Heat Resistance", "Gliding", "Boating", "Obsidian Boating", "Riding", "Bunny Hop", "FallDamage", "Feather Falling", "Thief", "X-Ray Vision", "Mining Yield", "Brain Rot", "Rested Damage", "Rested Haste", "Rested Speed", "Rested Farming Yield", "Rested Aura", "Blindness", "Pickpocketer", "Lifesteal", "Bounciness", "Air Walk", "Wall Climbing", "Thorns", "Poopy", "Glowing", "Night Vision", "Irradiated", "Draugr Knight Head", "Draugr Warper Head", "Magma Golem Head", "Mystery Fish", "Damage Enchantment", "Critical Damage Enchantment", "Attack Speed Enchantment", "Protection Enchantment", "Health Enchantment", "Health Regen Enchantment", "Stomp Damage Enchantment", "Knockback Resist Enchantment", "Arrow Speed Enchantment", "Arrow Damage Enchantment", "Quick Charge Enchantment", "Break Speed Enchantment", "Momentum Enchantment", "Mining Yield Enchantment", "Farming Yield Enchantment", "Mining Aura Enchantment", "Digging Aura Enchantment", "Lumber Aura Enchantment", "Farming Aura Enchantment", "Vertical Knockback Enchantment", "Horizontal Knockback Enchantment", "Firecracker Cooldown Enchantment", "Firecracker Boost Enchantment", "Gliding Speed Enchantment", "Self Yield", "Friends", "Riding Speed", "Feed Aura", "Double Poop", "Mob Slayer", "Rainbow Wool", "Pack Leader", "Max Health", "Poison Claws", "Mob Yield", "Antlers Bonus", "Health", "HealthShield", "Cross", "Friendship", "Dotted Friendship", "Hunger", "Empty Hunger", "Pixelated Heart", "Question Mark", "Trader Black", "Trader Blue", "Trader Piggy"]
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);