export const id = 66;
export const ids = [66];
export const modules = {
  44284: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => ck,
      d: () => Qk,
      e: () => Yk
    });
    const rk = 6e3;

    function Yk(kk, Rk) {
      return [Math.floor(kk[0] / Rk) * Rk, Math.floor(kk[1] / Rk) * Rk, Math.floor(kk[2] / Rk) * Rk]
    }

    function Qk(kk) {
      const Rk = (null !== kk && void 0 !== kk ? kk : "").match(/-?\d+(?:\.\d+)?/g);
      return Rk && Rk.length >= 3 ? [Number(Rk[0]), Number(Rk[1]), Number(Rk[2])] : null
    }

    function wk(kk, Rk) {
      return kk === Rk ? String(kk) : `${kk}-${Rk}`
    }

    function Tk(kk, Rk, jk, rk) {
      const Yk = [];
      let Qk = new Map;
      for (let wk = kk[2]; wk < kk[2] + Rk; wk++) {
        const Tk = new Map;
        let ck = kk[0];
        for (; ck < kk[0] + Rk;) {
          const Yk = rk(ck, jk, wk);
          let yk = ck;
          for (; yk + 1 < kk[0] + Rk && rk(yk + 1, jk, wk) === Yk;) yk++;
          if (null !== Yk) {
            const kk = `${ck} ${yk} ${Yk}`,
              Rk = Qk.get(kk);
            Rk ? (Rk.z1 = wk, Qk.delete(kk), Tk.set(kk, Rk)) : Tk.set(kk, {
              x0: ck,
              x1: yk,
              z0: wk,
              z1: wk,
              name: Yk
            })
          }
          ck = yk + 1
        }
        Yk.push(...Qk.values()), Qk = Tk
      }
      return Yk.push(...Qk.values()), Yk.sort(((kk, Rk) => kk.z0 - Rk.z0 || kk.x0 - Rk.x0)).map((kk => `x${wk(kk.x0,kk.x1)} z${wk(kk.z0,kk.z1)} ${kk.name}`))
    }

    function ck(kk, Rk, jk, Yk) {
      let Qk = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : rk;
      const ck = [kk[0] + Rk - 1, kk[1] + Rk - 1, kk[2] + Rk - 1],
        yk = null !== Yk && Yk.every(((Rk, jk) => Math.floor(Rk) >= kk[jk] && Math.floor(Rk) <= ck[jk])),
        Uk = [`The chunk from ${kk.join(" ")} to ${ck.join(" ")}. Each line is one layer (y), with boxes of one block: x from-to, z from-to, then the block. Air is left out.`];
      null !== Yk && Uk.push(`The player's feet are at ${Yk.map(Math.floor).join(" ")}, ${yk?"in this chunk":"outside this chunk"}.`);
      const Ak = [];
      for (let rk = kk[1]; rk <= ck[1]; rk++) {
        const Yk = Tk(kk, Rk, rk, jk).join("; "),
          Qk = Ak[Ak.length - 1];
        (null === Qk || void 0 === Qk ? void 0 : Qk.boxes) === Yk ? Qk.to = rk : Ak.push({
          from: rk,
          to: rk,
          boxes: Yk
        })
      }
      const Ck = Ak.filter((kk => "" !== kk.boxes));
      0 === Ck.length && Uk.push("It is all air.");
      let Ek = Uk.join("\n").length;
      for (const rk of Ck) {
        const kk = `y${wk(rk.from,rk.to)}: ${rk.boxes}`;
        if (Ek += kk.length + 1, Ek > Qk) {
          Uk.push(`Cut short: the layers from y${rk.from} up aren't shown, as there are too many blocks.`);
          break
        }
        Uk.push(kk)
      }
      return Uk.join("\n")
    }
  },
  12554: (kk, Rk, jk) => {
    function rk(kk) {
      return !(!kk.lobbyLeaderboardInfo && !kk.lobbyManage)
    }

    function Yk(kk, Rk) {
      return "inGame" === kk && rk(Rk)
    }
    jk.d(Rk, {
      b: () => rk,
      f: () => Yk
    })
  },
  12684: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => Yk
    });
    var rk = jk(21);

    function Yk() {
      return !rk.c.get("isTouchScreen") && null !== document.pointerLockElement
    }
  },
  44279: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => Yk,
      g: () => wk
    });
    var rk = jk(7841);
    const Yk = "particle-",
      Qk = new Set(rk.b);

    function wk(kk) {
      return Qk.has(kk)
    }
  },
  42556: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => wk,
      e: () => Qk,
      i: () => Yk
    });
    const rk = [.25, .5, 1, 2, 4, 8, 16];

    function Yk(kk, Rk) {
      const jk = rk;
      let Yk = jk.indexOf(kk);
      return -1 === Yk && (Yk = jk.findIndex((Rk => Rk >= kk)), -1 === Yk && (Yk = jk.length - 1)), "up" === Rk ? jk[Math.min(Yk + 1, jk.length - 1)] : jk[Math.max(Yk - 1, 0)]
    }

    function Qk(kk) {
      return kk <= rk[0]
    }

    function wk(kk) {
      return kk >= rk[rk.length - 1]
    }
  },
  12591: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => Tk,
      i: () => Qk,
      l: () => wk,
      m: () => ck
    });
    var rk = jk(2633);

    function Yk() {
      var kk, Rk;
      return null !== (kk = null === (Rk = rk.c.get("_spectatorHud")) || void 0 === Rk ? void 0 : Rk.watchingId) && void 0 !== kk ? kk : null
    }

    function Qk() {
      return null !== Yk()
    }

    function wk(kk) {
      return function() {
        Qk() || kk(...arguments)
      }
    }

    function Tk(kk, Rk) {
      if (null === kk || void 0 === kk) return !1;
      const jk = Yk();
      return null === jk ? Rk(kk) : `${kk}` === `${jk}`
    }

    function ck(kk) {
      let Rk = Yk();
      return rk.c.subscribe("_spectatorHud", (() => {
        const jk = Yk();
        jk !== Rk && (Rk = jk, kk(jk))
      }))
    }
  },
  41544: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => Tk,
      h: () => wk
    });
    var rk = jk(6312);
    let Yk = null,
      Qk = null;

    function wk() {
      return Qk ??= jk.e(316).then((() => jk(41367))).then((kk => {
        let {
          ITEM_SPRITES: Rk,
          ITEM_SPRITES_WITHOUT_FILE: jk,
          ITEM_FILES_WITHOUT_SPRITE: Qk
        } = kk;
        Yk = function(kk, Rk, jk) {
          const Yk = new Set,
            Qk = (0, rk.w)(Rk);
          let wk = 0;
          for (const [rk, Tk] of kk.entries()) rk === Qk[wk] ? wk++ : Yk.add(Tk);
          if ("" !== jk)
            for (const Tk of jk.split(rk.r)) Yk.add(Tk);
          return Yk
        }(Rk.split(rk.r), jk, Qk)
      }), (kk => {
        throw Qk = null, kk
      })), Qk
    }

    function Tk(kk) {
      var Rk, jk;
      return null !== (Rk = null === (jk = Yk) || void 0 === jk ? void 0 : jk.has(kk)) && void 0 !== Rk && Rk
    }
  },
  7784: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => dk,
      h: () => bk
    });
    var rk = jk(1779),
      Yk = jk(29);
    var Qk = jk(472);
    var wk = jk(776);
    var Tk = jk(4281),
      ck = jk(7786),
      yk = jk(7809),
      Uk = jk(7683);
    class Ak {
      constructor(kk, Rk, jk, rk, Yk, Qk) {
        this.id = kk, this.type = Rk, this.parameters = jk, this.tearDownNotification = rk, this.onDonePromise = Yk, this.resolveRequest = Qk
      }
    }
    const Ck = new Set(["primary-fire", "alt-fire", "TouchDig", "TouchInteract", "TouchBoost"]);
    class Ek {
      constructor(kk, Rk, jk, rk, Yk, Qk) {
        this.id = kk, this.type = Rk, this.parameters = jk, this.resolveRequest = rk, this.onDonePromise = Yk, this.tearDownNotification = Qk, this.mouseSub = null, this.stopInputActions = null, this.stopShellTicks = null, this.tickSub = null, this.implementation = void 0, this.isCompleted = !1;
        const wk = bk[Rk];
        if (!wk) throw console.error(`No QTE implementation registered for type: ${Rk}`), new Error(`No QTE implementation registered for type: ${Rk}`);
        this.implementation = new wk(jk, (kk => {
          this.isCompleted = !0, this.resolveRequest(kk)
        }), this.tearDownNotification), this.setupInputHandlers()
      }
      setupInputHandlers() {
        this.mouseSub = Yk.l.subscribe("QTEMouseState", (kk => {
          let {
            isDown: Rk
          } = kk;
          this.isCompleted || this.implementation.handleMouseInput(Rk)
        })), this.stopInputActions = (0, yk.j)((kk => {
          this.isCompleted || !Ck.has(kk.action) && !(0, yk.f)(kk) || this.implementation.handleMouseInput(kk.down)
        })), this.tickSub = Yk.l.subscribe("noaTick", (kk => {
          if (this.isCompleted) return;
          const Rk = kk / 1e3;
          this.implementation.handleTick(Rk)
        })), this.stopShellTicks = (0, ck.v)((() => {
          this.isCompleted || this.implementation.handleTick(Tk.r / 1e3)
        }))
      }
      cleanup() {
        var kk, Rk;
        this.mouseSub && (Yk.l.unsubscribe(this.mouseSub), this.mouseSub = null), null === (kk = this.stopInputActions) || void 0 === kk || kk.call(this), this.stopInputActions = null, null === (Rk = this.stopShellTicks) || void 0 === Rk || Rk.call(this), this.stopShellTicks = null, this.tickSub && (Yk.l.unsubscribe(this.tickSub), this.tickSub = null)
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
    const Gk = new rk.d,
      Lk = new Map;
    let Dk = null;
    const bk = {
      progressBar: class {
        constructor(kk, Rk, jk) {
          var rk, Yk, Qk, wk;
          this.resolveRequest = Rk, this.tearDownNotification = jk, this.progress = 0, this.wQ = void 0, this.TQ = void 0, this.cQ = void 0, this.isCompleted = !1, this.clickCount = 0, this.parameters = void 0, this.type = "progressBar";
          const Tk = kk;
          this.wQ = null !== (rk = Tk.wQ) && void 0 !== rk ? rk : .075, this.TQ = null !== (Yk = Tk.TQ) && void 0 !== Yk ? Yk : 1, this.progress = null !== (Qk = Tk.QQ) && void 0 !== Qk ? Qk : 30, this.cQ = null !== (wk = Tk.cQ) && void 0 !== wk && wk, this.parameters = Tk
        }
        handleMouseInput(kk) {
          kk && !this.isCompleted && (this.clickCount++, this.progress += this.TQ, this.progress >= 100 && this.complete(!0))
        }
        handleTick() {
          if (!this.isCompleted)
            if (this.progress -= this.wQ, this.cQ && this.progress <= 0) this.complete(!1);
            else if (this.progress <= 0) this.progress = 0;
          else if (this.progress >= 100) return void this.complete(!0)
        }
        complete(kk) {
          this.isCompleted = !0, this.resolveRequest(kk)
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
        constructor(kk, Rk, jk) {
          var rk;
          this.resolveRequest = Rk, this.tearDownNotification = jk, this.startTime = void 0, this.timeWindowMs = void 0, this.isCompleted = !1, this.parameters = void 0, this.type = "timedClick", this.parameters = kk, this.timeWindowMs = null !== (rk = this.parameters.AQ) && void 0 !== rk ? rk : 3e3, this.startTime = Date.now()
        }
        handleMouseInput(kk) {
          if (!kk || this.isCompleted) return;
          Date.now() - this.startTime <= this.timeWindowMs && this.complete(!0)
        }
        handleTick() {
          if (this.isCompleted) return;
          Date.now() - this.startTime > this.timeWindowMs && this.complete(!1)
        }
        complete(kk) {
          this.isCompleted = !0, this.resolveRequest(kk)
        }
        getState() {
          const kk = Date.now() - this.startTime,
            Rk = Math.max(0, this.timeWindowMs - kk);
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              timeRemaining: Rk,
              AQ: this.timeWindowMs
            },
            isActive: !0
          }
        }
        tearDown() {
          this.tearDownNotification()
        }
      },
      gravityBar: class {
        constructor(kk, Rk, jk) {
          var rk;
          this.resolveRequest = Rk, this.tearDownNotification = jk, this.parameters = void 0, this.type = "gravityBar", this.catchZonePosition = .5, this.catchZoneVelocity = 0, this.isMouseDown = !1, this.moverPosition = .5, this.moverTarget = Math.random(), this.ticksUntilDirectionChange = void 0, this.progress = void 0, this.isCompleted = !1;
          const Yk = kk;
          this.parameters = {
            ...Yk,
            LQ: Qk.e.clamp(Yk.LQ, .05, 1)
          }, this.progress = null !== (rk = Yk.QQ) && void 0 !== rk ? rk : 30, this.ticksUntilDirectionChange = this.randomNumTicksUntilDirectionChange()
        }
        handleMouseInput(kk) {
          this.isMouseDown = kk
        }
        handleTick(kk) {
          this.isCompleted || (this.updateMover(), this.updateCatchZone(), this.updateProgress(kk))
        }
        updateMover() {
          this.ticksUntilDirectionChange--, (this.ticksUntilDirectionChange <= 0 || Math.abs(this.moverPosition - this.moverTarget) < .02) && this.pickNewMoverTarget();
          const kk = Math.sign(this.moverTarget - this.moverPosition);
          this.moverPosition += kk * this.parameters.DQ * .004, this.moverPosition = Math.max(0, Math.min(1, this.moverPosition))
        }
        pickNewMoverTarget() {
          this.moverTarget = Math.random(), this.ticksUntilDirectionChange = this.randomNumTicksUntilDirectionChange()
        }
        randomNumTicksUntilDirectionChange() {
          const kk = Qk.e.clamp(1 - .7 * this.parameters.bQ, 0, 1.4);
          return Math.floor(60 * kk + 40 * Math.random())
        }
        updateCatchZone() {
          this.isMouseDown ? this.catchZoneVelocity += .001 * this.parameters.BQ : this.catchZoneVelocity -= .001 * this.parameters.gravity, this.catchZoneVelocity *= .92, this.catchZoneVelocity = Qk.e.clampAbs(this.catchZoneVelocity, .03), this.catchZonePosition += this.catchZoneVelocity;
          const kk = this.parameters.LQ / 2,
            Rk = kk,
            jk = 1 - kk;
          this.catchZonePosition <= Rk ? (this.catchZonePosition = Rk, this.catchZoneVelocity = 0) : this.catchZonePosition >= jk && (this.catchZonePosition = jk, this.catchZoneVelocity = 0)
        }
        isMoverInCatchZone() {
          const kk = this.parameters.LQ / 2;
          return this.moverPosition >= this.catchZonePosition - kk && this.moverPosition <= this.catchZonePosition + kk
        }
        updateProgress(kk) {
          this.isMoverInCatchZone() ? this.progress += this.parameters.IQ * kk : this.progress -= this.parameters.dQ * kk, this.progress >= 100 ? (this.progress = 100, this.complete(!0)) : this.parameters.cQ && this.progress <= 0 ? (this.progress = 0, this.complete(!1)) : this.progress < 0 && (this.progress = 0)
        }
        complete(kk) {
          this.isCompleted = !0, this.resolveRequest(kk)
        }
        getState() {
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              catchZonePosition: this.catchZonePosition,
              LQ: this.parameters.LQ,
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
        constructor(kk, Rk, jk) {
          var rk, Yk, wk, Tk, ck;
          this.resolveRequest = Rk, this.tearDownNotification = jk, this.startTime = void 0, this.speed = void 0, this.SQ = void 0, this.isCompleted = !1, this.markerPosition = 0, this.parameters = void 0, this.type = "precisionBar";
          const yk = kk;
          this.parameters = {
            ...yk,
            speed: null !== (rk = yk.speed) && void 0 !== rk ? rk : .5,
            SQ: Qk.e.clamp(yk.SQ, .05, 1),
            label: null !== (Yk = yk.label) && void 0 !== Yk ? Yk : [{
              str: "Click when the marker is within the green zone."
            }],
            icon: null !== (wk = yk.icon) && void 0 !== wk ? wk : null,
            scale: null !== (Tk = yk.scale) && void 0 !== Tk ? Tk : 1,
            rotation: null !== (ck = yk.rotation) && void 0 !== ck ? ck : 0
          }, this.speed = this.parameters.speed, this.SQ = this.parameters.SQ, this.startTime = Date.now()
        }
        handleMouseInput(kk) {
          if (kk) {
            this.updateMarkerPosition();
            const kk = Math.abs(this.markerPosition - .5) <= this.SQ / 2;
            this.complete(kk)
          }
        }
        handleTick() {
          this.isCompleted || this.updateMarkerPosition()
        }
        updateMarkerPosition() {
          const kk = (Date.now() - this.startTime) / 1e3 * this.speed % 1;
          this.markerPosition = kk <= .5 ? 2 * kk : 2 - 2 * kk
        }
        complete(kk) {
          this.isCompleted = !0, this.resolveRequest(kk)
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
        constructor(kk, Rk, jk) {
          this.resolveRequest = Rk, this.tearDownNotification = jk, this.parameters = void 0, this.type = "rhythmClick", this.shrinkStartTime = void 0, this.isCompleted = !1, this.successes = 0, this.misses = 0, this.lastClickResult = null, this.parameters = kk, this.shrinkStartTime = Date.now()
        }
        handleMouseInput(kk) {
          if (!kk || this.isCompleted) return;
          const Rk = this.getOuterCircleProgress();
          if (Rk <= this.parameters.aQ && Rk >= -this.parameters.aQ) {
            if (this.successes++, this.lastClickResult = !0, this.successes >= this.parameters.nQ) return void this.complete(!0)
          } else this.handleMiss();
          this.shrinkStartTime = Date.now()
        }
        handleMiss() {
          this.misses++, this.lastClickResult = !1, !(0, wk.B)(this.parameters.pQ) && this.misses > this.parameters.pQ ? this.complete(!1) : this.shrinkStartTime = Date.now()
        }
        handleTick() {
          if (this.isCompleted) return;
          this.getOuterCircleProgress() < -this.parameters.aQ && this.handleMiss()
        }
        getOuterCircleProgress() {
          return 1 - (Date.now() - this.shrinkStartTime) / this.parameters.KQ
        }
        complete(kk) {
          this.isCompleted = !0, this.resolveRequest(kk)
        }
        getState() {
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              outerCircleProgress: this.getOuterCircleProgress(),
              successes: this.successes,
              nQ: this.parameters.nQ,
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

    function Bk() {
      (0, Uk.e)(Tk.w.Qte, Dk ? Tk.w.Qte : 0), Dk ? Yk.l.EA("qteStateUpdated", Dk.getState()) : Yk.l.EA("qteStateUpdated", {
        type: null,
        typeSpecificParameters: null,
        isActive: !1
      })
    }
    class Ik {
      constructor(kk, Rk) {
        this.resultPromise = kk, this.tearDownQTE = Rk
      }
      static create(kk, Rk, jk) {
        const rk = Promise.race([kk, Rk]);
        return new Ik(rk, jk)
      }
      async getResult() {
        return await this.resultPromise
      }
    }
    class dk {
      static queueQTE(kk, Rk, jk) {
        let rk, Yk;
        const Qk = new Promise((kk => {
            rk = kk
          })),
          wk = new Promise((kk => {
            Yk = () => {
              kk("qteTornDown")
            }
          })),
          Tk = Promise.race([Qk, wk]).then((() => {})),
          ck = new Ak(kk, Rk, jk, Yk, Tk, rk);
        return Lk.set(kk, ck), Gk.enqueue(ck), Dk || this.processNextQTE(), Ik.create(Qk, wk, Yk)
      }
      static async processNextQTE() {
        if (Dk || Gk.isEmpty()) return void(Gk.isEmpty() && Dk && (Dk = null, Bk()));
        const kk = await Gk.dequeue();
        if (!Lk.has(kk.id)) return void await this.processNextQTE();
        Lk.delete(kk.id);
        const Rk = new Ek(kk.id, kk.type, kk.parameters, kk.resolveRequest, kk.onDonePromise, kk.tearDownNotification);
        Dk = Rk, Bk();
        try {
          await Rk.waitUntilDone()
        } catch (jk) {
          console.error("Error while waiting for QTE to resolve:", jk.stack)
        }
        Dk === Rk && (Dk.cleanup(), Dk = null, Bk()), await this.processNextQTE()
      }
      static cancelQTE(kk) {
        if (Dk && Dk.id === kk) return Dk.tearDown(), Dk = null, Bk(), void this.processNextQTE();
        const Rk = Lk.get(kk);
        Rk && (Lk.delete(kk), Rk.tearDownNotification())
      }
      static getCurrentState() {
        return Dk ? Dk.getState() : {
          type: null,
          parameters: null,
          state: null,
          isActive: !1
        }
      }
      static reset() {
        Dk && (Dk.tearDown(), Dk = null), Lk.forEach(((kk, Rk) => {
          this.cancelQTE(Rk)
        })), Gk.emptyQueue(), Lk.clear(), Bk()
      }
    }
  },
  38844: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => Gk,
      g: () => Ek,
      k: () => Uk,
      l: () => Ak,
      m: () => ck,
      n: () => yk,
      p: () => Tk
    });
    var rk = jk(1720),
      Yk = jk(29);
    const Qk = {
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

    function wk() {
      return (0, rk.s)("frame")
    }

    function Tk(kk, Rk) {
      if (!wk()) return Rk();
      const jk = performance.now();
      try {
        return Rk()
      } finally {
        const Rk = performance.now() - jk;
        Qk[kk] += Rk, Qk.maxMs = Math.max(Qk.maxMs, Rk)
      }
    }

    function ck(kk) {
      wk() && (kk ? Qk.modelPageDraws++ : Qk.pageDraws++)
    }

    function yk() {
      wk() && Qk.workerDraws++
    }

    function Uk() {
      wk() && Qk.workerAskedMs < 0 && (Qk.workerAskedMs = performance.now())
    }

    function Ak() {
      wk() && Qk.workerStartedMs < 0 && (Qk.workerStartedMs = performance.now())
    }
    let Ck = null;

    function Ek() {
      return Ck
    }

    function Gk() {
      return {
        ...Qk
      }
    }
    Yk.l.subscribe("gameJoined", (() => {
      wk() && (Qk.maxMs = 0, Ck = {
        atJoin: Gk(),
        joinedMs: performance.now()
      })
    }))
  },
  44270: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => zk,
      g: () => Fk,
      h: () => Sk,
      k: () => dk,
      n: () => qk
    });
    var rk = jk(817),
      Yk = jk(117);
    const Qk = new(jk(41398).c)(new URL(jk.p + jk.u(3), jk.b), {
      name: "blockIconWorker",
      type: "module"
    });
    var wk = jk(1163),
      Tk = jk(3039),
      ck = jk(38844);
    const yk = 1e4,
      Uk = 3e4;
    let Ak = null,
      Ck = null,
      Ek = null,
      Gk = !1,
      Lk = 0;
    const Dk = new Map;
    let bk = null;
    const Bk = new Map,
      Ik = new Map;

    function dk(kk) {
      const Rk = new Promise(((Rk, jk) => {
        const rk = new Image;
        rk.crossOrigin = "anonymous", rk.fetchPriority = "high", rk.onload = () => {
          Rk(rk)
        }, rk.onerror = () => {
          jk(new Error(`A block icon's texture did not load: ${kk.slice(0,100)}`))
        }, rk.src = kk
      }));
      return (0, Tk.h)(Rk)
    }

    function lk(kk) {
      var Rk, jk;
      Gk || console.warn(`[blockIconWorker] block icons draw on the page, as the worker ${kk}`), Gk = !0, null === (Rk = Ak) || void 0 === Rk || Rk.terminate(), Ak = null, Ck = null, Bk.clear(), Ik.clear();
      for (const rk of Dk.values()) rk(null);
      Dk.clear(), null === (jk = bk) || void 0 === jk || jk()
    }

    function Sk() {
      return null !== Ck
    }

    function qk() {
      return (0, ck.k)(), Ek ??= async function() {
        if ("undefined" === typeof Worker || "undefined" === typeof OffscreenCanvas || "undefined" === typeof createImageBitmap) return;
        if ("page" === rk.c.ios_icon_worker_v1 && (0, Yk.isWebKit)()) return;
        try {
          Ak = await async function() {
            return await Qk.ready(), Qk.start()
          }()
        } catch (Tk) {
          return void lk(`did not start (${String(Tk)})`)
        }
        let kk = () => {};
        const Rk = new Promise((Rk => {
          kk = Rk
        }));
        Ak.onmessage = Rk => {
          let {
            data: jk
          } = Rk;
          if ("started" === jk.type) Ck = Ak, (0, ck.l)(), kk();
          else if ("failed" === jk.type) lk(`failed a draw (${jk.message})`);
          else {
            var rk;
            const kk = Dk.get(jk.id);
            kk && ((0, ck.n)(), kk(jk.url), Dk.delete(jk.id)), null === (rk = bk) || void 0 === rk || rk()
          }
        }, Ak.onerror = Rk => {
          Rk.preventDefault(), lk(`stopped (${Rk.message||"its script did not load or run"})`), kk()
        };
        const jk = `did not start in ${Uk/1e3} s`;
        await (0, wk.g)(Rk, Uk, jk).catch((() => {
          lk(jk)
        }))
      }(), Ek
    }

    function nk() {
      if (null !== bk || 0 === Dk.size) return;
      const kk = new Promise((kk => {
          bk = kk
        })),
        Rk = `did not answer in ${yk/1e3} s`;
      (0, wk.g)(kk, yk, Rk).then((() => {
        bk = null, nk()
      }), (() => {
        bk = null, lk(Rk)
      }))
    }

    function Kk(kk, Rk) {
      let jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      kk.postMessage(Rk, jk)
    }

    function ak(kk, Rk, jk, rk) {
      let Yk = Rk.get(jk);
      return void 0 === Yk && (Yk = rk().then((async Rk => {
        let {
          image: jk,
          request: rk
        } = Rk;
        try {
          const Rk = await createImageBitmap(jk);
          Kk(kk, rk(Rk), [Rk])
        } catch (Yk) {
          lk(`could not take an image (${String(Yk)})`)
        }
      })), Yk.catch((() => {
        Rk.get(jk) === Yk && Rk.delete(jk)
      })), Rk.set(jk, Yk)), Yk
    }
    async function pk(kk, Rk) {
      qk();
      const jk = Ck;
      if (null === jk) return null;
      if (await kk(jk), Ck !== jk) return null;
      const rk = ++Lk;
      return new Promise((kk => {
        Dk.set(rk, kk), Kk(jk, Rk(rk)), nk()
      }))
    }

    function zk(kk, Rk, jk) {
      return pk((Rk => Promise.all([kk.top, kk.left, kk.right].map((kk => function(kk, Rk) {
        return ak(kk, Bk, Rk, (async () => ({
          image: await dk(Rk),
          request: kk => ({
            type: "texture",
            url: Rk,
            bitmap: kk
          })
        })))
      }(Rk, kk))))), (rk => ({
        type: "draw",
        id: rk,
        ...kk,
        size: Rk,
        outlineWidth: jk
      })))
    }

    function Fk(kk, Rk, jk, rk) {
      return pk((jk => function(kk, Rk, jk) {
        return ak(kk, Ik, Rk, (async () => {
          const {
            texture: kk,
            ...rk
          } = await jk();
          return {
            image: await dk(kk),
            request: kk => ({
              type: "model",
              name: Rk,
              bitmap: kk,
              geometry: rk
            })
          }
        }))
      }(jk, kk, Rk)), (Rk => ({
        type: "drawModel",
        id: Rk,
        name: kk,
        size: jk,
        outlineWidth: rk
      })))
    }
  },
  44244: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => rk,
      d: () => Yk
    });
    const rk = 100;
    class Yk {
      constructor() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        this.shown = 0, this.lastReadAt = 0, this.breakingSince = 0, this.lastBreakingAt = Number.NEGATIVE_INFINITY, this.settleMs = void 0, this.settleMs = kk
      }
      read(kk, Rk, jk) {
        const rk = Math.max(this.lastReadAt, this.lastBreakingAt + 200),
          Yk = Math.max(0, this.shown - Math.max(0, kk - rk) / 1500);
        if (Rk) {
          kk - this.lastBreakingAt > 200 && (this.breakingSince = kk), this.lastBreakingAt = kk;
          const Rk = Math.min(1, Math.max(0, jk));
          this.shown = kk - this.breakingSince < this.settleMs ? Math.min(Yk, Rk) : Rk
        } else this.shown = Yk;
        return this.lastReadAt = kk, this.shown
      }
      reset() {
        this.shown = 0, this.lastBreakingAt = Number.NEGATIVE_INFINITY
      }
    }
  },
  12577: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => Yk
    });
    var rk = jk(1586);

    function Yk(kk, Rk) {
      var jk, Yk;
      try {
        const jk = (0, rk.e)();
        if ("function" === typeof jk) {
          const rk = new jk(kk, Rk);
          if (rk.type === kk) return rk
        }
      } catch {}
      const Qk = document.createEvent("Event");
      return Qk.initEvent(kk, null !== (jk = null === Rk || void 0 === Rk ? void 0 : Rk.bubbles) && void 0 !== jk && jk, null !== (Yk = null === Rk || void 0 === Rk ? void 0 : Rk.cancelable) && void 0 !== Yk && Yk), Qk
    }
  },
  44226: (kk, Rk, jk) => {
    jk.r(Rk), jk.d(Rk, {
      attachPlayGameSources: () => nY,
      playGameSources: () => qY
    });
    var rk = jk(2604),
      Yk = jk(42742),
      Qk = jk(7786),
      wk = jk(41718),
      Tk = jk(44186),
      ck = jk(4323),
      yk = jk(2633);

    function Uk(kk) {
      return (0, ck.f)(yk.c.get("_spectatorHud"), kk, yk.c.get(kk))
    }
    var Ak = jk(29),
      Ck = jk(2644);
    const Ek = (0, Ck.m)((function() {
        var kk, Rk, jk, rk;
        return {
          health: null !== (kk = Uk("_health")) && void 0 !== kk ? kk : null,
          maxHealth: null !== (Rk = Uk("_totalMaxHealth")) && void 0 !== Rk ? Rk : null,
          shield: null !== (jk = Uk("_shield")) && void 0 !== jk ? jk : null,
          maxShield: null !== (rk = Uk("maxShield")) && void 0 !== rk ? rk : null
        }
      }), [], (0, Ck.i)("_health", "_totalMaxHealth", "_shield", "maxShield", "_spectatorHud")),
      Gk = [{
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

    function Lk(kk, Rk) {
      return Gk[(kk ? 2 : 0) + (Rk ? 1 : 0)]
    }
    const Dk = (0, Ck.m)((function() {
      var kk;
      return null !== (kk = Uk("_aura")) && void 0 !== kk ? kk : null
    }), [], (0, Ck.i)("_aura", "_spectatorHud"));
    const bk = (0, Ck.b)("chatRemoved");
    class Bk {
      constructor() {
        this.shown = null, this.needed = null, this.neededSince = 0
      }
      update(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
        const jk = this.shown;
        return kk !== this.needed && (this.needed = kk, this.neededSince = Rk, null === kk && (this.shown = null)), this.shown !== this.needed && Rk - this.neededSince > 200 && (this.shown = this.needed), this.shown !== jk
      }
    }

    function Ik(kk) {
      return [{
        translationKey: `touchKeys:${kk}`
      }]
    }
    const dk = {
      open: Ik("open"),
      close: Ik("close"),
      milk: Ik("milk"),
      shear: Ik("shear"),
      tame: Ik("tame"),
      feed: Ik("feed"),
      ride: Ik("ride")
    };
    var lk = jk(7802),
      Sk = jk(7800),
      qk = jk(43901),
      nk = jk(43924),
      Kk = jk(44229),
      ak = jk(43912);
    (0, ak.l)(lk.Bc.Chat, (kk => {
      if (kk.payloadKind !== Sk.jc.Msgpack) return;
      const Rk = function(kk) {
        if (null === kk || "object" !== typeof kk || !("content" in kk)) return null;
        const {
          chatMsgId: Rk,
          worldCodeLineId: jk,
          content: rk,
          chatterEId: Yk,
          chatterObjectsToReplay: Qk,
          worldCodeOutput: wk
        } = kk;
        return {
          serverChatMsgId: null !== Rk && void 0 !== Rk ? Rk : void 0,
          worldCodeLineId: null !== jk && void 0 !== jk ? jk : void 0,
          content: rk,
          chatterEId: void 0 === Yk || null === Yk ? void 0 : String(Yk),
          chatterObjectsToReplay: Qk,
          worldCodeOutput: null !== wk && void 0 !== wk ? wk : void 0
        }
      }((0, qk.e)(kk.payload));
      null !== Rk && Ak.l.EA("chat", Rk, !0)
    })), (0, ak.l)(lk.Bc.ChatRemoved, (kk => {
      if (kk.payloadKind === Sk.jc.Msgpack) {
        const {
          chatMsgId: Rk
        } = (0, qk.e)(kk.payload);
        Ak.l.EA("chatRemoved", Rk, !0)
      }
    }));
    const pk = {
      chatReceived: (zk = function(kk) {
        var Rk, jk, rk;
        return {
          id: kk,
          name: null !== (Rk = Kk.g.getName(kk)) && void 0 !== Rk ? Rk : null,
          local: (0, nk.d)() === kk,
          profileEffect: null !== (jk = null === (rk = (0, Kk.i)(kk)) || void 0 === rk ? void 0 : rk.profileEffect) && void 0 !== jk ? jk : null
        }
      }, {
        watch: kk => (0, Ak.p)("chat", (Rk => {
          let {
            serverChatMsgId: jk,
            worldCodeLineId: rk,
            content: Yk,
            chatterEId: Qk,
            chatterObjectsToReplay: wk,
            worldCodeOutput: Tk
          } = Rk;
          null !== Tk && void 0 !== Tk && Tk.consoleOnly || kk({
            serverChatMsgId: null !== jk && void 0 !== jk ? jk : null,
            worldCodeLineId: null !== rk && void 0 !== rk ? rk : null,
            content: Yk,
            author: Qk ? zk(Qk) : null,
            hiddenFromReplay: !0 === wk
          })
        }))
      }),
      chatRemoved: bk
    };
    var zk;
    const Fk = {
      sendChatMessage(kk) {
        var Rk, jk;
        let {
          TT: rk,
          channelName: Yk
        } = kk;
        return null !== (Rk = null === (jk = (0, wk.i)()) || void 0 === jk ? void 0 : jk.clientApi.sendChat(rk, Yk)) && void 0 !== Rk && Rk
      }
    };
    var Hk = jk(933),
      Zk = jk(43858),
      tk = jk(2567);
    const Xk = [0, 0, 0],
      xk = {
        codeBlockClickable(kk) {
          var Rk;
          const jk = (0, wk.i)();
          if (null === jk || void 0 === jk || !jk.isSessionLive) return !1;
          const rk = jk.api;
          if (0 !== (Zk.s.playerFlags(rk.apiView, 0) & Zk.$d.Crouching)) return !1;
          const Yk = rk.queries.directorEntity(rk.localId) >= Zk.xb.BYTES ? rk.memoryData(rk.scratch(), Zk.xb.BYTES, 8, "the local player's DirectorEntity") : null;
          if (null === Yk) return !1;
          for (let Qk = 0; Qk < 3; Qk++) Xk[Qk] = Zk.xb.feet(Yk, 0, Qk);
          return Xk[1] += Zk.xb.eyeHeight(Yk, 0),
            function(kk, Rk, jk) {
              return (0, tk.l)(kk, Rk) < jk
            }(Xk, kk, null !== (Rk = yk.c.get("blockReach")) && void 0 !== Rk ? Rk : Hk.e.CE)
        }
      },
      Jk = {
        clickCodeBlock(kk) {
          var Rk;
          null === (Rk = (0, wk.i)()) || void 0 === Rk || Rk.clickCodeBlock(kk)
        }
      };
    var Nk = jk(43874),
      vk = jk(44235),
      fk = jk(782);
    const ik = ["description", "label"];
    var Vk = jk(7784),
      sk = jk(43886),
      uk = jk(43867),
      Pk = jk(43894);

    function mk(kk) {
      if (null === kk) return null;
      const Rk = [];
      for (const jk of kk) {
        const kk = Object.keys(jk)[0];
        if ("cR" === kk) {
          const {
            str: kk,
            style: rk,
            clickableUrl: Yk
          } = jk.cR, Qk = Object.keys(kk)[0], wk = kk[Qk];
          "string" !== Qk && "styledEntityName" !== Qk && "styledTranslatedText" !== Qk || Rk.push({
            str: wk,
            style: rk,
            clickableUrl: Yk
          })
        } else Rk.push(jk[kk])
      }
      return Rk
    }
    const hk = {
      screenPos(kk) {
        var Rk, jk;
        return null !== (Rk = null === (jk = (0, wk.i)()) || void 0 === jk ? void 0 : jk.renderFrame.projectWorldPosToScreenPos(kk)) && void 0 !== Rk ? Rk : {
          x: 0,
          y: 0
        }
      }
    };
    let gk = !1;

    function ek() {
      gk || (gk = !0, (0, ak.l)(lk.Bc.ProgressBarUpdate, (kk => {
        const Rk = (0, Pk.g)(kk);
        (0, Pk.b)(Rk) && Ak.l.EA("progressBarUpdate", Rk, !0)
      })), (0, ak.l)(sk.u, (kk => {
        const Rk = (0, Pk.e)(sk.u, kk);
        Rk && Ak.l.EA("middleScreenBarInitiate", {
          duration: Rk.RR,
          jR: Rk.jR,
          horizBarRemOffset: Rk.rR
        }, !0)
      })), (0, ak.l)(lk.Bc.RemoveMiddleScreenBar, (() => {
        Ak.l.EA("middleScreenBarRemove")
      })), (0, ak.l)(sk.X, (kk => {
        const Rk = (0, Pk.e)(sk.X, kk);
        if (Rk) {
          var jk;
          const kk = Rk.QR ? null === (jk = (0, wk.i)()) || void 0 === jk ? void 0 : jk.renderFrame.projectDirectionToScreenPos(Rk.QR) : void 0;
          Ak.l.EA("sendHitmarker", {
            YR: Rk.YR,
            screenPos: kk
          }, !0)
        }
      })), (0, ak.l)(sk.bb, (kk => {
        const Rk = (0, Pk.e)(sk.bb, kk);
        if (Rk) {
          const {
            id: kk,
            position: jk,
            style: rk,
            jY: Yk,
            YY: Qk
          } = Rk;
          Ak.l.EA("setDirectionArrow", {
            id: kk,
            position: jk,
            style: rk,
            text: mk(Yk),
            YY: Qk
          }, !0)
        }
      })), (0, ak.l)(sk.f, (kk => {
        const Rk = (0, Pk.e)(sk.f, kk);
        Rk && Ak.l.EA("clearDirectionArrow", {
          id: Rk.id
        }, !0)
      })), (0, ak.l)(sk.n, (kk => {
        const Rk = (0, Pk.e)(sk.n, kk);
        Rk && Ak.l.EA("flyingMiddleMessage", {
          content: mk(Rk.wR),
          UR: Rk.UR,
          AR: Rk.AR
        }, !0)
      })), (0, ak.l)(lk.Bc.WorldVariation, (kk => {
        const Rk = (0, Pk.g)(kk);
        if ("string" === typeof Rk) {
          const kk = Rk === fk.f ? null : {
            message: `Currently loaded as variation: ${Rk}`,
            type: "Warning"
          };
          Ak.l.EA("showPermanentBottomMessage", kk, !0)
        }
      })), (0, ak.l)(sk.E, (kk => {
        const Rk = (0, Pk.e)(sk.E, kk);
        Rk && function(kk, Rk) {
          const {
            type: jk,
            params: rk
          } = function(kk) {
            const Rk = kk.type;
            return {
              type: Rk,
              params: kk[Rk]
            }
          }(Rk), Yk = {
            ...rk
          };
          for (const Qk of ik) Yk[Qk] && (Yk[Qk] = mk(Yk[Qk]));
          Vk.d.queueQTE(kk, jk, Yk).getResult().then((Rk => {
            var jk;
            "boolean" === typeof Rk && (null === (jk = (0, wk.i)()) || void 0 === jk || jk.send(uk.c.QteResponse, {
              qteId: kk,
              qteResponse: Rk
            }))
          }))
        }(Rk.id, Rk.RQ)
      })), (0, ak.l)(sk.N, (kk => {
        const Rk = (0, Pk.e)(sk.N, kk);
        "number" === typeof Rk && Vk.d.cancelQTE(Rk)
      })), (0, ak.f)((() => {
        Vk.d.reset()
      })), (0, ak.j)((() => {
        Vk.d.reset()
      })), (0, ak.l)(lk.Bc.EditItemCraftingRecipes, (kk => {
        const Rk = (0, Pk.g)(kk);
        (0, Pk.b)(Rk) && Ak.l.EA("craftingRecipesEdited", {
          itemName: Rk.craftingRecipeItemName,
          recipesForItem: Rk.recipesForItem
        })
      })), (0, ak.l)(sk.K, (kk => {
        const Rk = (0, Pk.e)(sk.K, kk);
        Rk && Ak.l.EA("craftingRecipesEdited", {
          itemName: Rk.Ij,
          recipesForItem: []
        })
      })))
    }
    var Wk = jk(21);
    const Ok = [{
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

    function Mk(kk) {
      return Zk.s.playerFlags(kk.api.apiView, 0)
    }
    const kR = {
        freeCamera: (0, nk.c)((kk => () => {
          const Rk = kk.isSessionLive && 0 !== (Mk(kk) & Zk.$d.FreeCamMoves),
            jk = kk.freeCameraAllowed() && null === Wk.c.get("scriptedCameraFacing");
          return Ok[(jk ? 2 : 0) + (Rk ? 1 : 0)]
        }), Ok[0], (kk => (0, Qk.t)(kk)))
      },
      RR = {
        setFreeCameraMovesFly: kk => {
          var Rk;
          null === (Rk = (0, wk.i)()) || void 0 === Rk || Rk.setFreeCameraMovesFly(kk)
        }
      },
      jR = {
        freeCameraPos: () => {
          const kk = (0, wk.i)();
          return null !== kk && void 0 !== kk && kk.isSessionLive && kk.renderFrame.hasView && 0 !== (Mk(kk) & Zk.$d.FreeCam) ? kk.renderFrame.cameraPosition : null
        }
      };
    var rR = jk(2584);
    let YR = !1,
      QR = !1;

    function wR() {
      const kk = (0, wk.i)();
      if (null === kk || void 0 === kk || !kk.isSessionLive) return void(YR = !1);
      const Rk = 0 !== (Zk.s.playerFlags(kk.api.apiView, 0) & Zk.$d.FreeCam);
      Rk !== YR && (YR = Rk, function(kk) {
        var Rk, jk;
        const rk = (0, rR.n)(null !== (Rk = null === (jk = rR.x.toggleFreeCam) || void 0 === jk ? void 0 : jk[0]) && void 0 !== Rk ? Rk : null);
        Ak.l.EA("showBottomMessage", {
          message: `Free Camera ${kk?"Enabled":"Disabled"}${rk?` - Press ${rk} to toggle`:""}`,
          timeoutLength: 2e3,
          type: "Warning"
        })
      }(Rk))
    }
    var TR = jk(472),
      cR = jk(9670);
    var yR = jk(44244),
      UR = jk(44253),
      AR = jk(43919);
    const CR = {
      interactPrompt: null,
      blockText: null,
      neededTool: null
    };
    let ER = "off";

    function GR(kk) {
      var Rk;
      return null === kk ? null : {
        label: null !== (Rk = (0, UR.e)(kk, "interactionPrompt")) && void 0 !== Rk ? Rk : null
      }
    }
    const LR = new Map([
      [Zk.Bc.Open, {
        label: dk.open
      }],
      [Zk.Bc.Close, {
        label: dk.close
      }],
      [Zk.Bc.Milk, {
        label: dk.milk
      }],
      [Zk.Bc.Shear, {
        label: dk.shear
      }],
      [Zk.Bc.Tame, {
        label: dk.tame
      }],
      [Zk.Bc.Feed, {
        label: dk.feed
      }],
      [Zk.Bc.Ride, {
        label: dk.ride
      }]
    ]);
    class DR {
      constructor() {
        this.target = CR, this.wT = Zk.md, this.optionName = null, this.pickaxe = new Bk
      }
      read(kk) {
        var Rk;
        const jk = Zk.s.targetBlockId(kk.api.apiView, 0);
        jk !== this.wT && (this.wT = jk, this.optionName = jk === Zk.md ? null : `${kk.tables.getMetaInfo(jk).rootName}CrosshairText`);
        const rk = null === this.optionName ? null : null !== (Rk = kk.tables.getClientOption(this.optionName)) && void 0 !== Rk ? Rk : null;
        this.pickaxe.update(function(kk, Rk) {
          var jk, rk, Yk;
          if (0 === (Zk.s.playerFlags(kk.api.apiView, 0) & Zk.$d.Breaking) || Rk === Zk.md || 0 === Rk) return null;
          const {
            tables: Qk
          } = kk;
          if (!0 === Qk.getClientOption("creative")) return null;
          const wk = Qk.nameOfId(Rk),
            Tk = null === (jk = kk.items.held()) || void 0 === jk ? void 0 : jk.name,
            ck = null !== (rk = Qk.getItemStat(wk, "harvestLevel")) && void 0 !== rk ? rk : 0;
          return (0, TR.Nc)({
            blockHarvestType: Qk.getDefaultItemStat(wk, "harvestType"),
            blockHarvestLevel: Qk.getDefaultItemStat(wk, "harvestLevel"),
            harvestLevel: ck,
            heldToolType: void 0 === Tk ? void 0 : Qk.getDefaultItemStat(Tk, "harvests"),
            heldToolLevel: void 0 === Tk ? void 0 : Qk.getDefaultItemStat(Tk, "level")
          }) && null !== (Yk = cR.p[ck]) && void 0 !== Yk ? Yk : null
        }(kk, jk)), kk.watchPromptPick(ER);
        const Yk = "touch" === ER ? function(kk) {
          var Rk;
          const jk = kk.interactLabel;
          return jk === Zk.Bc.Entity ? GR(kk.promptEntity) : jk === Zk.Bc.TameWith ? {
            label: (rk = kk.tables.nameOfId(kk.interactIcon), [{
              translationKey: "touchKeys:tameWith"
            }, " ", {
              icon: rk
            }])
          } : null !== (Rk = LR.get(jk)) && void 0 !== Rk ? Rk : null;
          var rk
        }(kk) : GR(kk.promptEntity);
        return this.target = (0, Ck.q)(this.target, {
          interactPrompt: Yk,
          blockText: rk,
          neededTool: this.pickaxe.shown
        }), this.target
      }
    }
    let bR = null;
    const BR = {
        current: () => {
          var kk, Rk;
          return null !== (kk = null === (Rk = bR) || void 0 === Rk ? void 0 : Rk.target) && void 0 !== kk ? kk : CR
        },
        watch: kk => {
          let Rk = null;
          const jk = (0, nk.g)((jk => {
            const rk = new DR;
            Rk = rk, bR = rk;
            let Yk = rk.read(jk);
            kk(Yk);
            const wk = (0, Qk.v)((() => {
              const Rk = rk.read(jk);
              Rk !== Yk && (Yk = Rk, kk(Rk))
            }));
            return () => {
              wk(), jk.watchPromptPick("off")
            }
          }));
          return () => {
            jk(), bR === Rk && (bR = null)
          }
        }
      },
      IR = new yR.d(yR.c);
    const dR = {
        health: Ek,
        aura: Dk,
        hotbar: AR.e.states.hotbar,
        heldItemAim: AR.e.states.heldItemAim,
        crouching: (0, nk.c)((kk => function(kk) {
          const Rk = () => 0 !== (Zk.s.playerFlags(kk.apiView, 0) & Zk.$d.Crouching);
          return {
            current: Rk,
            watch(kk) {
              let jk = Rk();
              return (0, Qk.t)((() => {
                const rk = Rk();
                rk !== jk && (jk = rk, kk(rk))
              }))
            }
          }
        }(kk.api).current), !1, (kk => (0, Qk.t)(kk))),
        flight: (0, nk.c)((kk => () => function(kk) {
          const Rk = Zk.s.playerFlags(kk.apiView, 0);
          return Lk(0 !== (Rk & Zk.$d.CanFly), 0 !== (Rk & Zk.$d.Flying))
        }(kk.api)), Lk(!1, !1), (kk => (0, Qk.t)(kk))),
        gliderBoostFuel: (0, nk.c)((kk => () => Zk.s.gliderBoostFuel(kk.api.apiView, 0)), 0, (kk => (0, Qk.t)(kk))),
        crosshairTarget: BR
      },
      lR = {
        hotbarSlotRequested: AR.e.events.hotbarSlotRequested,
        hotbarScrolled: AR.e.events.hotbarScrolled,
        numberKeyPressed: AR.e.events.numberKeyPressed,
        shotDamageToShow: (SR = kk => !0 === (0, UR.e)(kk, "showDamageAmounts"), {
          watch: kk => (0, Ak.p)("shotPlayer", (Rk => {
            let {
              playerId: jk,
              damage: rk,
              wasCrit: Yk,
              distance: Qk
            } = Rk;
            SR(jk) && kk({
              damage: rk,
              wasCrit: Yk,
              distance: Qk
            })
          }))
        })
      };
    var SR;
    const qR = {
        selectHotbarSlot: AR.e.commands.selectHotbarSlot,
        setCrosshairInteractPrompt: kk => {
          ER = kk
        }
      },
      nR = {
        momentumFrac: function() {
          var kk, Rk, jk;
          const rk = (0, wk.i)(),
            Yk = null === rk || void 0 === rk || null === (kk = rk.items.held()) || void 0 === kk || null === (Rk = kk.attributes) || void 0 === Rk || null === (jk = Rk.customAttributes) || void 0 === jk ? void 0 : jk.enchantments;
          if (null === rk || null === Yk || void 0 === Yk || !Yk.Momentum) return IR.reset(), 0;
          const Qk = rk.api.apiView,
            Tk = 0 !== (Zk.s.playerFlags(Qk, 0) & Zk.$d.Breaking);
          return IR.read(performance.now(), Tk, Zk.s.momentumFrac(Qk, 0))
        }
      };
    var KR = jk(43861);
    const aR = {
      lobbyManage(kk) {
        var Rk;
        null === (Rk = (0, wk.i)()) || void 0 === Rk || Rk.send(uk.c.LobbyManage, kk)
      }
    };
    var pR = jk(791),
      zR = jk(42003),
      FR = jk(12684),
      HR = jk(2194),
      ZR = jk(4281),
      oR = jk(7809);
    let tR = !1;

    function XR(kk) {
      tR = kk
    }

    function xR() {
      "inGame" !== Wk.c.get("gameState") || (0, HR.w)() || Ak.l.EA("ctrlCrouchWithoutFullscreen")
    }
    let JR = !1;
    const NR = {
        OpenEmoteWheel: () => {
          XR(!0), JR = !0, queueMicrotask((() => {
            JR && (JR = !1, Ak.l.EA("requestEmoteWheelHoldOpen"))
          }))
        },
        ToggleFullCoordinateOverlay: () => {
          Ak.l.EA("toggleFullCoordinateOverlay")
        },
        KeyYPressed: () => {
          (0, zR.b)() || Ak.l.EA("YKeyPressed")
        },
        KeyXPressed: () => {
          (0, zR.b)() || Ak.l.EA("XKeyPressed")
        },
        CtrlCrouch: xR,
        "primary-fire": () => {
          Ak.l.EA("mouseState", {
            Bw: pR.e.DownFirePrimary,
            isDown: !0
          })
        },
        "alt-fire": () => {
          Ak.l.EA("mouseState", {
            Bw: pR.e.DownFireSecondary,
            isDown: !0
          })
        },
        TouchHold: () => {
          Ak.l.EA("mouseState", {
            Bw: pR.e.TouchDownLong,
            isDown: !0
          })
        }
      },
      vR = {
        OpenEmoteWheel: () => {
          XR(!1), JR ? (JR = !1, (0, FR.e)() || Ak.l.EA("requestEmoteWheelHoldOpen")) : Ak.l.EA("requestEmoteWheelHoldRelease")
        },
        CtrlCrouch: xR,
        "primary-fire": () => {
          Ak.l.EA("mouseState", {
            Bw: pR.e.UpFirePrimary,
            isDown: !1
          })
        },
        "alt-fire": () => {
          Ak.l.EA("mouseState", {
            Bw: pR.e.UpFireSecondary,
            isDown: !1
          })
        },
        TouchDig: () => {
          Ak.l.EA("mouseState", {
            Bw: pR.e.UpFirePrimary,
            isDown: !1
          })
        }
      };
    let fR = !1;

    function iR() {
      fR || (fR = !0, (0, oR.j)((kk => {
        if ((0, Yk.e)()) return;
        const Rk = (0, oR.f)(kk) ? "primary-fire" : kk.action;
        var jk;
        if (kk.down) {
          if (0 === (kk.flags & ZR.d.Synthetic)) {
            var rk;
            null === (rk = NR[Rk]) || void 0 === rk || rk.call(NR)
          }
        } else null === (jk = vR[Rk]) || void 0 === jk || jk.call(vR)
      })))
    }
    var VR = jk(460),
      sR = jk(1386),
      uR = jk(117),
      PR = jk(4357),
      mR = jk(39),
      hR = jk(44058),
      gR = jk(44262),
      eR = jk(1802),
      WR = jk(4302);
    let OR = !1;
    const MR = {
      sendCodeCollab(kk) {
        var Rk;
        null === (Rk = (0, wk.i)()) || void 0 === Rk || Rk.send(uk.c.CodeCollab, (0, uk.k)(kk), (0, WR.i)(kk))
      }
    };
    var kj = jk(12554),
      Rj = jk(12577);
    let jj = null,
      rj = !1,
      Yj = null;

    function Qj() {
      return "inGame" === Wk.c.get("gameState") && !(0, zR.b)()
    }
    const wj = {
        OpenInventory: kk => {
          (0, HR.V)(kk, "inventory", (0, KR.n)())
        },
        OpenShop: kk => {
          jj && Qj() && (0, HR._)(kk, VR.r.SHOP, !jj.shopIsEmpty(yk.c.get("shopInfo")))
        },
        OpenLobbyLeaderboard: kk => {
          var Rk, jk;
          Qj() && (0, HR.bb)(kk, (0, kj.b)({
            lobbyLeaderboardInfo: yk.c.get("lobbyLeaderboardInfo"),
            lobbyManage: yk.c.get("lobbyManage")
          }), null !== (Rk = null === (jk = jj) || void 0 === jk ? void 0 : jk.getClientGameLeaderboardKey()) && void 0 !== Rk ? Rk : null)
        },
        OpenTasksAndLeaderboard: kk => {
          var Rk;
          const jk = null === (Rk = jj) || void 0 === Rk ? void 0 : Rk.getClientGameMapKey();
          jk ? (0, HR.fb)(kk, !0, jk) : (0, HR.V)(kk, "retentionFeatures", !(!yk.c.get("_tasks") && !yk.c.get("_availableLeaderboards")))
        },
        OpenInviteLink: PR.e,
        OpenCodeEditor: kk => {
          Qj() && function(kk) {
            const Rk = (0, wk.i)(),
              jk = null !== Rk && void 0 !== Rk && Rk.isSessionLive ? Rk.api : null,
              rk = jk ? jk.kS(jk.localId) : null;
            (0, HR.hb)(kk, null !== rk && (0, WR.h)((0, eR.e)()), (() => {
              (0, WR.o)(rk, "key")
            }))
          }(kk)
        },
        HideUi: () => {
          Ak.l.EA("showUi", !1)
        }
      },
      Tj = {
        HideUi: () => {
          Ak.l.EA("showUi", !0)
        }
      };

    function cj() {
      rj || (rj = !0, jk.e(225).then((() => jk(66001))).then((kk => {
        jj = kk
      }), (kk => {
        console.error("[bloxd-wasm-client] the menu keys' checks did not load", kk)
      })), (0, hR.z)((kk => {
        kk || !(0, hR.d)() || (0, uR.isMobile)() || !mR.k.getItem("disableFullscreen") || (0, HR.w)() || (sR.g.openEscMenu(), (0, gR.k)())
      })), (0, oR.j)((kk => {
        let {
          action: Rk,
          down: jk,
          press: rk
        } = kk;
        var Qk, wk;
        (0, Yk.e)() || (jk ? null === (Qk = wj[Rk]) || void 0 === Qk || Qk.call(wj, function(kk) {
          var Rk;
          if (0 === kk || (null === (Rk = Yj) || void 0 === Rk ? void 0 : Rk.press) !== kk) {
            const Rk = {
              press: kk,
              event: (0, Rj.e)("inputAction")
            };
            Yj = Rk, queueMicrotask((() => {
              Yj === Rk && (Yj = null)
            }))
          }
          return Yj.event
        }(rk)) : null === (wk = Tj[Rk]) || void 0 === wk || wk.call(Tj))
      })))
    }

    function yj(kk) {
      let {
        taskId: Rk,
        progress: jk
      } = kk;
      const rk = yk.c.get("_tasks");
      null !== rk && void 0 !== rk && rk[Rk] && yk.c.apply({
        _tasks: {
          ...rk,
          [Rk]: {
            ...rk[Rk],
            progress: jk
          }
        }
      })
    }
    Ak.l.subscribe("clientTaskProgress", (kk => {
      yj(kk)
    }));
    var Uj = jk(446),
      Aj = jk(138),
      Cj = jk(1787),
      Ej = jk(2034),
      Gj = jk(41976);
    var Lj = jk(1828),
      Dj = jk(1591);
    const bj = new Map;

    function Bj() {
      Ak.l.EA("clearUiRequests");
      for (const kk of bj.values()) kk.tearDownNotification();
      bj.clear()
    }
    const Ij = {
      completeTask(kk) {
        var Rk;
        null === (Rk = (0, wk.i)()) || void 0 === Rk || Rk.send(uk.c.CompleteTask, (0, uk.m)(kk))
      },
      setServerCookie(kk) {
        var Rk;
        let {
          key: jk,
          value: rk
        } = kk;
        null === (Rk = (0, wk.i)()) || void 0 === Rk || Rk.send(uk.c.GeneralCookieSet, (0, uk.t)({
          AA: jk,
          CA: rk
        }))
      },
      achievementRequest(kk) {
        var Rk;
        null === (Rk = (0, wk.i)()) || void 0 === Rk || Rk.send(uk.c.AchievementRequest, (0, uk.e)(JSON.stringify(kk)))
      },
      answerUiRequest(kk) {
        var Rk;
        let {
          id: jk,
          accepted: rk
        } = kk;
        null === (Rk = (0, wk.i)()) || void 0 === Rk || Rk.send(uk.c.UiRequestResp, (0, uk.R)({
          eU: jk,
          WU: rk,
          OU: 5
        }))
      },
      chooseRewardedAd(kk) {
        var Rk;
        let {
          id: jk,
          accepted: rk
        } = kk;
        null === (Rk = (0, wk.i)()) || void 0 === Rk || Rk.send(uk.c.UiRequestResponded, (0, uk.Q)({
          id: jk,
          accepted: rk
        }))
      },
      answerCreatorPurchase(kk) {
        var Rk;
        null === (Rk = (0, wk.i)()) || void 0 === Rk || Rk.send(uk.c.CreatorPurchaseAnswer, (0, uk.p)(kk))
      },
      requestLeaderboard(kk) {
        var Rk;
        let {
          category: jk,
          timeframe: rk,
          seeTop: Yk
        } = kk;
        null === (Rk = (0, wk.i)()) || void 0 === Rk || Rk.send(uk.c.LeaderboardRequest, {
          category: jk,
          timeframe: rk,
          seeTop: Yk
        })
      }
    };
    let dj = !1;

    function lj() {
      dj || (dj = !0, (0, ak.l)(sk.j, (kk => {
        const Rk = (0, Pk.e)(sk.j, kk);
        "string" === typeof Rk && Promise.resolve().then((() => jk(5312))).then((kk => {
          let {
            onCosmeticPackGranted: jk
          } = kk;
          jk(Rk)
        }))
      })), (0, ak.l)(sk._, (kk => {
        const Rk = (0, Pk.e)(sk._, kk);
        "number" === typeof Rk && Ak.l.EA("serverUpdating", Date.now() + Rk, !0)
      })), (0, ak.l)(sk.B, (kk => {
        const Rk = (0, Pk.e)(sk.B, kk);
        if ((0, Pk.b)(Rk)) {
          const {
            KY: kk,
            aY: jk
          } = Rk;
          ! function(kk) {
            let {
              KY: Rk,
              aY: jk
            } = kk;
            const rk = null !== Rk && void 0 !== Rk ? Rk : (0, eR.e)().gameNameWithVariation;
            (0, Uj.B)(rk) && ((0, Gj.k)(), (0, Cj.sb)((() => {
              console.log("Received matchmaking order from game server to game", Rk), (0, Wk.m)("inGameReplay"), (0, Ej.navigatePreserveSearch)((0, Aj.e)(rk, null !== jk && void 0 !== jk ? jk : void 0))
            }), "video_start"))
          }({
            KY: "string" === typeof kk ? kk : null,
            aY: "string" === typeof jk ? jk : null
          })
        }
      })), (0, ak.l)(lk.Bc.NewUiRequest, (kk => {
        const Rk = (0, Pk.g)(kk);
        (0, Pk.b)(Rk) && "number" === typeof Rk.id && (0, Pk.b)(Rk.clientParameters) && function(kk, Rk) {
          Ak.l.EA("newUiRequest", {
            id: kk,
            clientParameters: Rk
          }, !0)
        }(Rk.id, Rk.clientParameters)
      })), (0, ak.l)(sk.R, (kk => {
        const Rk = (0, Pk.e)(sk.R, kk);
        "number" === typeof Rk && function(kk) {
          Ak.l.EA("removeUiRequest", kk, !0);
          const Rk = bj.get(kk);
          Rk && (Rk.tearDownNotification(), bj.delete(kk))
        }(Rk)
      })), (0, ak.j)(Bj), (0, ak.l)(lk.Bc.UiRequestPopup, (kk => {
        const Rk = (0, Pk.g)(kk);
        if ((0, Pk.b)(Rk) && "number" === typeof Rk.id && ("string" === typeof Rk.text || (0, Pk.b)(Rk.text) && "string" === typeof Rk.text.translationKey)) {
          const kk = Rk.id;
          ! function(kk, Rk, jk, Yk) {
            const Qk = "string" === typeof Rk ? {
                translationKey: Rk
              } : Rk,
              wk = Lj.NotificationProvider.showPromptPopup({
                title: Qk.translationKey,
                textOpts: {
                  title: (0, Dj.f)(Qk.params, rk.gameBridge.latest("hiddenPlayerNames"))
                },
                confirmText: "general:yes",
                cancelText: "general:no",
                tone: jk ? "destructive" : "default",
                unlockPointerKey: "uiRequestPopup"
              });
            bj.set(kk, wk), wk.getResult().then((Rk => {
              bj.delete(kk), "notificationTornDown" !== Rk && Yk(Rk)
            }))
          }(kk, Rk.text, !0 === Rk.destructive, (Rk => {
            Ij.answerUiRequest({
              id: kk,
              accepted: Rk
            })
          }))
        }
      })), (0, ak.l)(lk.Bc.TopRightHelper, (kk => {
        const Rk = (0, Pk.g)(kk);
        void 0 !== Rk && Ak.l.EA("TopRightHelper", Rk, !0)
      })), (0, ak.l)(lk.Bc.TaskProgress, (kk => {
        const Rk = (0, Pk.g)(kk);
        (0, Pk.b)(Rk) && "string" === typeof Rk.taskId && "number" === typeof Rk.progress && yj({
          taskId: Rk.taskId,
          progress: Rk.progress
        })
      })))
    }
    const Sj = Hk.e.cE / 2,
      qj = [Sj, -Sj, -Sj, -Sj, Sj, Sj, -Sj, Sj],
      nj = [0, 0, 0];

    function Kj(kk, Rk, jk) {
      for (let rk = 0; rk < kk.length; rk += 2)
        if (kk[rk] === Rk && kk[rk + 1] === jk) return !0;
      return !1
    }
    const aj = {
      blocksStandingOn: function() {
        const kk = (0, wk.i)();
        if (null === kk) return [];
        const {
          api: Rk,
          chunks: jk,
          tables: rk
        } = kk;
        if (!Rk.readPosition(Rk.localId, nj)) return [];
        const [Yk, Qk, Tk] = nj, ck = Math.ceil(Qk) - 1, yk = [], Uk = [];
        for (let wk = 0; wk < qj.length; wk += 2) {
          const kk = Yk + qj[wk],
            Rk = Tk + qj[wk + 1];
          if (Number.isInteger(kk) || Number.isInteger(Rk)) continue;
          const Qk = Math.floor(kk),
            Ak = Math.floor(Rk);
          if (Kj(Uk, Qk, Ak)) continue;
          const Ck = jk.wT(Qk, ck, Ak);
          rk.isSolidBlockId(Ck) && (Uk.push(Qk, Ak), yk.push(rk.nameOfId(Ck)))
        }
        return yk
      },
      dropAhead: function() {
        const kk = (0, wk.i)();
        return null !== kk && 0 !== (Zk.s.playerFlags(kk.api.apiView, 0) & Zk.$d.DropAhead)
      }
    };
    var pj = jk(42556),
      zj = jk(44017),
      Fj = jk(39320),
      Hj = jk(43926);
    const Zj = new Set(["replayLoad", "replaySave", "replaySaveAs", "replayTimelineZoomIn", "replayTimelineZoomOut"]),
      oj = new Set(["replaySkipBack", "replaySkipForward", "replaySpeedUp", "replaySpeedDown", "replayRecordKeyframe"]);

    function tj() {
      const kk = new Set;
      return {
        add: Rk => (kk.add(Rk), () => {
          kk.delete(Rk)
        }),
        fire() {
          for (const Rk of kk) Rk()
        }
      }
    }
    const Xj = Object.freeze([]);

    function xj(kk, Rk) {
      let jk, {
        rereads: rk,
        followLocalId: Yk
      } = Rk;
      const wk = () => (jk = (0, Ck.q)(jk, kk()), jk);
      return {
        current: wk,
        watch(kk) {
          const Rk = (0, Kk.d)((Rk => {
            rk(Rk) && kk(wk())
          }));
          if (!Yk) return Rk;
          let jk = (0, nk.d)();
          const Tk = (0, Qk.v)((() => {
            const Rk = (0, nk.d)();
            Rk !== jk && (jk = Rk, kk(wk()))
          }));
          return () => {
            Rk(), Tk()
          }
        }
      }
    }
    const Jj = {
        players: xj((function() {
          const kk = Kk.g.ids(),
            Rk = {};
          for (const Qk of kk) {
            var jk, rk, Yk;
            Rk[Qk] = {
              name: null !== (jk = Kk.g.getName(Qk)) && void 0 !== jk ? jk : null,
              ranks: null !== (rk = Kk.g.getSetting(Qk, "ranks")) && void 0 !== rk ? rk : Xj,
              cosmetics: null !== (Yk = (0, Kk.i)(Qk)) && void 0 !== Yk ? Yk : null
            }
          }
          return {
            ids: kk,
            byId: Rk,
            localId: (0, nk.d)()
          }
        }), {
          rereads: kk => "roster" !== kk.kind || kk.members || kk.settings.has("ranks"),
          followLocalId: !0
        }),
        lobbyLeaderboardRows: xj((function() {
          const kk = {};
          for (const Yk of Kk.g.ids()) {
            var Rk, jk, rk;
            kk[Yk] = {
              colour: null !== (Rk = Kk.g.getSetting(Yk, "colorInLobbyLeaderboard")) && void 0 !== Rk ? Rk : null,
              values: null !== (jk = Kk.g.getSetting(Yk, "lobbyLeaderboardValues")) && void 0 !== jk ? jk : null,
              tags: null !== (rk = Kk.g.getSetting(Yk, "lobbyLeaderboardTags")) && void 0 !== rk ? rk : null
            }
          }
          return kk
        }), {
          rereads: function(kk) {
            if ("roster" !== kk.kind) return "reset" === kk.kind;
            const {
              members: Rk,
              settings: jk
            } = kk;
            return Rk || jk.has("colorInLobbyLeaderboard") || jk.has("lobbyLeaderboardValues") || jk.has("lobbyLeaderboardTags")
          },
          followLocalId: !1
        })
      },
      Nj = {
        cosmeticsUpdated: {
          watch: kk => (0, Kk.d)((Rk => {
            if ("cosmetics" !== Rk.kind) return;
            const jk = (0, nk.d)();
            kk(Rk.updates.map((kk => {
              let {
                dj: Rk,
                lj: rk,
                Sj: Yk
              } = kk;
              return {
                local: Rk === jk,
                lj: rk,
                Sj: Yk
              }
            })))
          }))
        }
      };
    var vj = jk(5890),
      fj = jk(2375),
      ij = jk(1245),
      Vj = jk(44104);
    let sj = !1,
      uj = null;
    var Pj = jk(39119),
      mj = jk(42392);
    const hj = {
      setShopOpen(kk) {
        var Rk;
        null === (Rk = (0, wk.i)()) || void 0 === Rk || Rk.send(uk.c.ShopMenuChanged, (0, uk.J)(kk))
      },
      buyShopItem(kk) {
        var Rk;
        let {
          categoryKey: jk,
          itemKey: rk,
          userInput: Yk
        } = kk;
        null === (Rk = (0, wk.i)()) || void 0 === Rk || Rk.send(uk.c.ItemBought, {
          categoryKey: jk,
          itemKey: rk,
          shopVersion: yk.c.get("_shopVersion"),
          userInput: Yk
        })
      },
      saveBedwarsQuickBuy(kk) {
        var Rk;
        let {
          pins: jk
        } = kk;
        null === (Rk = (0, wk.i)()) || void 0 === Rk || Rk.clientApi.sendMessageToServer(Pj.c, {
          bedwarsQuickBuyPins: jk
        })
      },
      setLobbyPromoShown(kk) {
        var Rk;
        null === (Rk = (0, wk.i)()) || void 0 === Rk || Rk.clientApi.sendMessageToServer(mj.k, {
          shown: kk
        })
      }
    };
    let gj = !1;
    var ej = jk(7683);
    const Wj = ZR.w.LookFrozen | ZR.w.ClicksSuppressed;

    function Oj(kk, Rk) {
      var jk;
      null !== (jk = (0, wk.i)()) && void 0 !== jk && jk.send(kk, Rk) || console.warn(`[bloxd-wasm-client] message ${kk} not sent: no live game or the core's command ring is full`)
    }(0, ak.l)(sk.fb, (kk => {
      const Rk = (0, Pk.e)(sk.fb, kk);
      void 0 !== Rk && Ak.l.EA("setDiscordReportKey", Rk)
    }));
    const Mj = {
      ignorePlayer(kk) {
        Oj(uk.c.IgnoreUser, (0, uk.w)({
          dU: kk
        }))
      },
      reportPlayer(kk) {
        let {
          playerId: Rk,
          chatMsgId: jk,
          contextChatMsgIds: rk,
          policy: Yk,
          details: Qk
        } = kk;
        Oj(uk.c.UserReport, (0, uk.Z)({
          Yw: Rk,
          Qw: jk,
          policy: Yk,
          jw: Qk,
          ww: rk
        }))
      },
      reportWorldCodeChat(kk) {
        let {
          chatMsgId: Rk,
          policy: jk,
          details: rk
        } = kk;
        Oj(uk.c.UserReport, (0, uk.Z)({
          Yw: "",
          Qw: Rk,
          policy: jk,
          jw: rk,
          ww: []
        }))
      },
      requestDiscordReportKey(kk) {
        Oj(uk.c.ReqDiscordReportKey, (0, uk.E)(kk))
      },
      reportLobbyOrGame(kk) {
        let {
          target: Rk,
          policy: jk,
          details: rk
        } = kk;
        "customGame" === Rk ? Oj(uk.c.CustomGameReport, (0, uk.q)({
          policy: jk,
          jw: rk
        })) : Oj(uk.c.LobbyReport, (0, uk.y)({
          policy: jk,
          jw: rk
        }))
      },
      updateMyCosmetic(kk) {
        Oj(uk.c.UpdateMyCosmetic, (0, uk.V)(kk))
      },
      holdEmoteWheel(kk) {
        !kk || tR ? (0, ej.e)(Wj, kk ? Wj : 0) : Ak.l.EA("requestEmoteWheelHoldRelease")
      }
    };
    var kr = jk(44267),
      Rr = jk(9674);
    const jr = [0, 0, 0],
      rr = [0, 0, 0],
      Yr = [0, 0, 0],
      Qr = {
        blockAtViewPoint(kk) {
          let {
            x: Rk,
            y: jk
          } = kk;
          const rk = (0, wk.i)();
          if (null === rk || void 0 === rk || !rk.renderFrame.hasView) return null;
          const {
            renderFrame: Yk,
            clientApi: Qk,
            api: Tk
          } = rk;
          let ck = 0;
          return function(kk, Rk, jk, rk, Yk, Qk) {
            const wk = [Math.floor(Rk[0]), Math.floor(Rk[1]), Math.floor(Rk[2])],
              Tk = [0, 0, 0],
              ck = [1 / 0, 1 / 0, 1 / 0],
              yk = [1 / 0, 1 / 0, 1 / 0];
            for (let Ck = 0; Ck < 3; Ck++) Tk[Ck] = Math.sign(jk[Ck]), 0 !== Tk[Ck] && (yk[Ck] = Math.abs(1 / jk[Ck]), ck[Ck] = (wk[Ck] + (Tk[Ck] > 0 ? 1 : 0) - Rk[Ck]) / jk[Ck]);
            let Uk = 0,
              Ak = Math.abs(jk[0]) > Math.abs(jk[1]) ? 0 : 1;
            for (Math.abs(jk[2]) > Math.abs(jk[Ak]) && (Ak = 2); Uk <= rk;) {
              if (kk(wk[0], wk[1], wk[2])) return Yk[0] = wk[0], Yk[1] = wk[1], Yk[2] = wk[2], Qk[0] = 0, Qk[1] = 0, Qk[2] = 0, Qk[Ak] = -Tk[Ak], !0;
              Ak = ck[0] < ck[1] ? 0 : 1, ck[2] < ck[Ak] && (Ak = 2), Uk = ck[Ak], wk[Ak] += Tk[Ak], ck[Ak] += yk[Ak]
            }
            return !1
          }(((kk, Rk, jk) => (ck = Qk.getBlockId(kk, Rk, jk), 0 !== ck)), Yk.cameraPosition, function(kk, Rk, jk, rk) {
            const Yk = 2 * Rk - 1,
              Qk = 1 - 2 * jk,
              wk = kk(0) - Yk * kk(3),
              Tk = kk(4) - Yk * kk(7),
              ck = kk(8) - Yk * kk(11),
              yk = kk(1) - Qk * kk(3),
              Uk = kk(5) - Qk * kk(7),
              Ak = kk(9) - Qk * kk(11);
            rk[0] = Tk * Ak - ck * Uk, rk[1] = ck * yk - wk * Ak, rk[2] = wk * Uk - Tk * yk;
            const Ck = rk[0] * kk(3) + rk[1] * kk(7) + rk[2] * kk(11) < 0 ? -1 : 1,
              Ek = Math.hypot(rk[0], rk[1], rk[2]) * Ck;
            return rk[0] /= Ek, rk[1] /= Ek, rk[2] /= Ek, rk
          }((kk => Zk.s.viewProj(Tk.apiView, 0, kk)), Rk, jk, jr), 128, rr, Yr) ? {
            pos: [rr[0], rr[1], rr[2]],
            normal: [Yr[0], Yr[1], Yr[2]],
            name: (0, Rr.f)(ck)
          } : null
        }
      },
      wr = {
        setBlockHighlight(kk) {
          var Rk;
          null === (Rk = (0, wk.i)()) || void 0 === Rk || Rk.setBlockHighlight(kk)
        }
      };
    var Tr = jk(2617),
      cr = jk(44270),
      yr = jk(44088),
      Ur = jk(44272),
      Ar = jk(2769),
      Cr = jk(961);
    const Er = {
        icon: ".EntireInventoryWrapper .InvenBodyRight .InvenItem .DrawnBlockIcon",
        fallbackRem: 4,
        asked: new Set
      },
      Gr = {
        icon: ".EntireInventoryWrapper .LazyLoadedItemWrapper .InvenItem .DrawnBlockIcon",
        fallbackRem: .9 * Er.fallbackRem,
        asked: new Set
      },
      Lr = 2e3,
      Dr = 4;
    let br = [],
      Br = !1,
      Ir = !1,
      dr = !1;
    const lr = new Set,
      Sr = [];
    let qr = 0,
      nr = null;

    function Kr() {
      return Br && (0, cr.h)()
    }

    function ar() {
      let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : rk.gameBridge.latest("inventory");
      if (dr && !Ir) {
        for (const jk of kk.player) {
          var Rk;
          if (null !== jk) pr(null !== (Rk = jk.icon) && void 0 !== Rk ? Rk : jk.name, Er)
        }
        for (const kk of [...Zk.G, ...br]) pr(kk, Gr);
        Fr()
      }
    }

    function pr(kk, Rk) {
      Rk.asked.has(kk) || lr.has(kk) || ("model" === rk.gameBridge.lookup("itemIcon", kk).kind ? (Rk.asked.add(kk), Sr.push({
        name: kk,
        slot: Rk
      })) : lr.add(kk))
    }

    function zr(kk) {
      br = kk, ar()
    }

    function Fr() {
      !dr || Ir || null !== nr || 0 === Sr.length || qr >= Dr || (nr = (0, Cr.d)((() => {
        nr = null;
        const kk = Sr.shift();
        void 0 !== kk && dr && (qr++, async function(kk, Rk) {
          var jk, Yk;
          if (await (0, cr.n)(), !dr) return void Rk.asked.delete(kk);
          if (!(0, cr.h)()) return void(Ir = !0);
          const Qk = window.devicePixelRatio,
            wk = null !== (jk = null === (Yk = document.querySelector(Rk.icon)) || void 0 === Yk ? void 0 : Yk.getBoundingClientRect().width) && void 0 !== jk ? jk : 0,
            Tk = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16,
            ck = Math.round((wk > 0 ? wk : Rk.fallbackRem * Tk) * Qk);
          try {
            await rk.gameBridge.query("blockIcon", {
              name: kk,
              size: ck,
              lineWidth: (0, Ar.d)(Qk)
            }) || Rk.asked.delete(kk)
          } catch {
            Rk.asked.delete(kk)
          }
        }(kk.name, kk.slot).finally((() => {
          qr--, Fr()
        })), Fr())
      }), {
        timeoutMs: Lr
      }))
    }
    var Hr = jk(9668),
      Zr = jk(44279),
      or = jk(44281),
      tr = jk(6308),
      Xr = jk(6312);
    let xr = null,
      Jr = null;

    function Nr(kk) {
      const Rk = kk.startsWith(Xr.j),
        [jk, rk = jk, Yk = jk] = (Rk ? kk.slice(Xr.j.length) : kk).split(Xr.h);
      return {
        top: jk,
        left: rk,
        right: Yk,
        half: Rk
      }
    }

    function vr(kk) {
      const Rk = null === xr ? void 0 : (0, tr.d)(kk),
        jk = void 0 === Rk ? 0 : xr.codes[Rk];
      return 0 === jk ? void 0 : xr.pool[jk - 1]
    }
    var fr = jk(6304);
    let ir = null,
      Vr = null;
    let sr = null,
      ur = null;

    function Pr(kk) {
      var Rk, jk;
      return null !== (Rk = null === (jk = ur) || void 0 === jk ? void 0 : jk.drawnBlockModelIconUrl(kk)) && void 0 !== Rk ? Rk : null
    }
    var mr = jk(41528),
      hr = jk(41537);
    const gr = "item:";
    let er = null,
      Wr = null,
      Or = null,
      Mr = null,
      kY = !1,
      RY = !1;

    function jY() {
      return RY || (RY = !0, (sr ??= jk.e(4).then((() => jk(66028))).then((kk => (ur = kk, !0)), (kk => (console.warn("Block model icons failed to load, so model blocks show their flat sprite", kk), !1))), sr).then((kk => {
        kk && (0, Tr.d)()
      }))), Or ??= Promise.all([(0, fr.d)(), (Jr ??= jk.e(1).then((() => jk(66015))).then((kk => {
        let {
          BLOCK_FACE_RUNS: Rk,
          BLOCK_FACES: jk,
          MAX_FACE_ITEM_ID: rk
        } = kk;
        xr = {
          codes: (0, Xr.z)(Rk, rk + 1),
          pool: jk.split(Xr.r).map(Nr)
        }
      }), (kk => {
        throw Jr = null, kk
      })), Jr), (0, hr.g)(), jk.e(296).then((() => jk(39112)))]).then((kk => {
        let [, , Rk, jk] = kk;
        Rk.followBundledTextures(), er = Rk, Wr = jk, (0, Tr.d)()
      }), (kk => {
        Or = null, console.warn("[bloxd-wasm-client] the item icon tables did not load, so item icons stay blank", kk)
      })), Or
    }

    function rY(kk) {
      var Rk, jk;
      return null !== (Rk = null === (jk = (0, mr.h)()) || void 0 === jk ? void 0 : jk.textureUrl(kk)) && void 0 !== Rk ? Rk : er.itemSpriteUrl(kk)
    }

    function YY(kk) {
      var Rk, jk;
      return null !== (Rk = null === (jk = (0, mr.h)()) || void 0 === jk ? void 0 : jk.textureUrl(kk)) && void 0 !== Rk ? Rk : er.blockTextureUrl(kk)
    }

    function QY(kk) {
      var Rk;
      return null !== (Rk = (0, fr.c)(kk)) && void 0 !== Rk ? Rk : kk
    }

    function wY(kk) {
      const Rk = (0, mr.h)();
      return null !== Rk && (null !== Rk.textureUrl(QY(kk)) || function(kk) {
        var Rk, jk;
        return null !== (Rk = null === (jk = ur) || void 0 === jk ? void 0 : jk.blockModelIconModels(kk)) && void 0 !== Rk ? Rk : [kk]
      }(kk).some((kk => null !== Rk.modelUrl(kk))))
    }

    function TY(kk, Rk) {
      var jk, rk, Yk;
      return null !== (jk = null !== (rk = null !== (Yk = YY(kk)) && void 0 !== Yk ? Yk : null === Rk || void 0 === Rk ? void 0 : Rk.rotated[kk]) && void 0 !== rk ? rk : null === Rk || void 0 === Rk ? void 0 : Rk.animated[kk]) && void 0 !== jk ? jk : er.notFoundUrl()
    }

    function cY(kk) {
      return void 0 !== (0, tr.d)(kk) ? kk : /^[1-9][0-9]*$/.test(kk) ? (0, tr.f)(Number(kk)) : void 0
    }

    function yY(kk) {
      var Rk;
      if (kk.startsWith(gr)) {
        var jk;
        const Rk = (0, fr.c)(kk.slice(5));
        return null !== (jk = void 0 === Rk ? null : rY(Rk)) && void 0 !== jk ? jk : er.notFoundUrl()
      }
      return null !== (Rk = er.particleUrl(kk)) && void 0 !== Rk ? Rk : er.notFoundUrl()
    }

    function UY(kk, Rk) {
      return "StairsBlock" === kk ? kk : Rk ? "SlabBlock" : "CubeBlock"
    }
    const AY = {
        async blockIcon(kk) {
          var Rk;
          let {
            name: rk,
            size: Yk,
            lineWidth: Qk
          } = kk;
          await jY();
          const wk = null !== (Rk = cY(rk)) && void 0 !== Rk ? Rk : rk,
            Tk = function(kk, Rk, jk) {
              return null !== ur && ur.hasBlockModelIcon(kk) ? ur.getBlockModelIconUrl(kk, Rk, jk) : null
            }(wk, Yk, Qk);
          if (null !== Tk) return Tk;
          const ck = vr(wk),
            yk = (0, tr.d)(wk),
            Uk = void 0 === yk || null === Wr ? void 0 : Wr.itemTypeNameOf(yk);
          if (null === er || void 0 === ck) return "";
          const Ak = [ck.top, ck.left, ck.right].some((kk => null === YY(kk))),
            Ck = Ak ? await (Mr ??= jk.e(10).then((() => jk(39373))).then((kk => (kY && (kY = !1, (0, Tr.d)()), {
              rotated: kk.rotatedBlockTextures,
              animated: kk.animatedBlockTextures
            })), (kk => (Mr = null, kY = !0, console.warn("[bloxd-wasm-client] the built block atlas did not load, so some block icons stay blank", kk), null))), Mr) : null;
          if (Ak && null === Ck) return "";
          const Ek = {
              top: TY(ck.top, Ck),
              left: TY(ck.left, Ck),
              right: TY(ck.right, Ck),
              itemType: UY(Uk, ck.half)
            },
            Gk = (0, mr.e)(),
            Lk = 0 === Gk ? wk : `${wk}#${Gk}`;
          return (await (ir ??= jk.e(2).then((() => jk(66021))).then((kk => (Vr = kk, kk)), (kk => {
            throw ir = null, kk
          })), ir)).drawBlockIconUrl(Lk, Yk, Qk, (() => Ek))
        }
      },
      CY = {
        itemIcon: function(kk) {
          var Rk, jk, Yk, Qk;
          if (null === er) return jY(), rk.DEFAULT_CLIENT_PAGE_SOURCES.lookups.itemIcon(kk);
          if ((0, Zr.g)(kk)) return {
            kind: "icon",
            url: null !== (jk = null !== (Yk = null === (Qk = (0, mr.h)()) || void 0 === Qk ? void 0 : Qk.textureUrl(kk)) && void 0 !== Yk ? Yk : er.ingameIconUrl(kk)) && void 0 !== jk ? jk : er.notFoundUrl()
          };
          if (kk.startsWith(Zr.d)) return {
            kind: "icon",
            url: yY(kk.slice(Zr.d.length))
          };
          if (0 === (0, tr.j)()) return (0, or.c)(), rk.DEFAULT_CLIENT_PAGE_SOURCES.lookups.itemIcon(kk);
          const wk = null !== (Rk = cY(kk)) && void 0 !== Rk ? Rk : kk,
            Tk = (0, tr.d)(wk),
            ck = void 0 === Tk ? void 0 : Wr.itemTypeNameOf(Tk);
          if (void 0 !== vr(wk)) return {
            kind: "drawnBlock"
          };
          const yk = function(kk) {
            var Rk;
            return null !== (Rk = rY(QY(kk))) && void 0 !== Rk ? Rk : er.notFoundUrl()
          }(wk);
          if (function(kk) {
              return null !== ur && ur.hasBlockModelIcon(kk)
            }(wk) && !wY(wk)) return {
            kind: "model",
            url: yk,
            drawn: Pr(wk)
          };
          if ("Gun" === ck) return {
            kind: "gun",
            url: yk
          };
          if (void 0 !== Tk && "GrayscaleArmour" === Wr.itemTypeOf(Tk) || Object.hasOwn(Hr.c, wk)) {
            var Uk;
            const Rk = null !== (Uk = (0, Hr.f)(kk)) && void 0 !== Uk ? Uk : (0, Hr.f)(wk);
            if (Rk) return {
              kind: "item",
              url: yk,
              tint: Rk
            }
          }
          return {
            kind: "item",
            url: yk
          }
        },
        hasIcon: function(kk) {
          return void 0 !== cY(kk) || (0, Zr.g)(kk) || kk.startsWith(Zr.d)
        },
        isItemName: function(kk) {
          return void 0 !== cY(kk)
        }
      };

    function EY() {
      (0, rk.installPageSources)({
        commands: {
          ...rk.DEFAULT_CLIENT_PAGE_SOURCES.commands,
          setChunkAddDistance: yr.o,
          prewarmCreativeIcons: zr
        },
        queries: AY,
        lookups: {
          ...rk.DEFAULT_CLIENT_PAGE_SOURCES.lookups,
          ...CY,
          oq: yr.g,
          drawCallStats: Ur.i,
          iconsDrawAhead: Kr
        }
      }), (0, Tr.d)(), jY(), (0, uR.isWebKit)() || (0, cr.n)(), Br || (Br = !0, Ak.l.subscribe("gameJoined", (() => {
        var kk;
        dr = !1, null === (kk = nr) || void 0 === kk || kk(), nr = null;
        for (const {
            name: Rk,
            slot: jk
          }
          of Sr.splice(0)) jk.asked.delete(Rk)
      })), Ak.l.subscribe("gamePlayable", (() => {
        dr = !0, ar()
      })), rk.gameBridge.subscribe("inventory", ar), rk.gameBridge.subscribe("itemIconsVersion", (() => {
        lr.clear(), ar()
      })))
    }
    var GY = jk(768),
      LY = jk(44284);

    function DY(kk) {
      return kk.map(Math.floor).join(" ")
    }

    function bY(kk) {
      return null === kk.amount || 1 === kk.amount ? kk.name : `${kk.amount} ${kk.name}`
    }
    var BY = jk(43929);

    function IY(kk) {
      var Rk, jk, rk;
      if (!kk) return BY.g;
      const Yk = kk.playerFeet();
      if (!Yk) return "The player isn't in the world yet, so nothing in it can be seen.";
      const {
        slots: Qk,
        heldSlot: wk
      } = kk.inventory();
      return function(kk) {
        const Rk = [];
        null !== kk.game && Rk.push(`Game: ${kk.game}.`);
        const jk = null === kk.health ? "" : `, health ${Math.round(kk.health)}${null===kk.maxHealth?"":` of ${Math.round(kk.maxHealth)}`}`;
        Rk.push(`The player (the creator) stands at ${DY(kk.position)}${jk}, ${kk.creative?"in":"not in"} creative mode.`);
        const rk = kk.slots[kk.heldSlot];
        Rk.push(rk ? `Holding (slot ${kk.heldSlot}): ${bY(rk)}.` : `Holding nothing (slot ${kk.heldSlot} is empty).`);
        const Yk = kk.slots.flatMap(((kk, Rk) => kk ? [`slot ${Rk}: ${bY(kk)}`] : []));
        Rk.push(Yk.length > 0 ? `Inventory: ${Yk.join(", ")}.` : "Inventory: empty.");
        const Qk = Rk => Math.hypot(Rk.position[0] - kk.position[0], Rk.position[1] - kk.position[1], Rk.position[2] - kk.position[2]),
          wk = [...kk.nearby].sort(((kk, Rk) => Qk(kk) - Qk(Rk)));
        if (0 === wk.length) Rk.push("No other players or mobs are near enough to see.");
        else {
          Rk.push("Near them, nearest first:");
          for (const kk of wk.slice(0, 20)) {
            const jk = "player" === kk.kind ? `player "${kk.name||"?"}"` : kk.name && kk.name !== kk.kind ? `${kk.kind} "${kk.name}"` : kk.kind,
              rk = Math.round(Qk(kk));
            Rk.push(`- ${jk} at ${DY(kk.position)}, ${rk} block${1===rk?"":"s"} away`)
          }
          wk.length > 20 && Rk.push(`- and ${wk.length-20} more further away`)
        }
        return kk.droppedItems > 0 && Rk.push(`${kk.droppedItems} dropped item${1===kk.droppedItems?" is":"s are"} on the ground nearby.`), Rk.join("\n")
      }({
        game: null !== (Rk = (0, eR.e)().gameNameWithVariation) && void 0 !== Rk ? Rk : null,
        position: Yk,
        health: null !== (jk = yk.c.get("_health")) && void 0 !== jk ? jk : null,
        maxHealth: null !== (rk = yk.c.get("_totalMaxHealth")) && void 0 !== rk ? rk : null,
        creative: !0 === yk.c.get("creative"),
        heldSlot: wk,
        slots: Qk,
        nearby: kk.nearby(),
        droppedItems: kk.droppedItems()
      })
    }

    function dY(kk) {
      if (null === kk || void 0 === kk || !kk.isCoreRunning) return null;
      const {
        api: Rk,
        chunks: jk,
        items: rk,
        tables: Yk
      } = kk;
      return {
        playerFeet() {
          const kk = Rk.kS(Rk.localId);
          return null !== kk && void 0 !== kk && kk.every(Number.isFinite) ? kk : null
        },
        chunkBlocks: kk => jk.isLoaded(kk[0], kk[1], kk[2]) ? (kk, Rk, rk) => jk.wT(kk, Rk, rk) : null,
        blockName: kk => Yk.nameOfId(kk),
        inventory: () => ({
          slots: rk.playerItems().map((kk => kk ? {
            name: kk.name,
            amount: kk.amount
          } : null)),
          heldSlot: rk.selectedSlot
        }),
        nearby() {
          const jk = [];
          for (let Yk = 0; Yk < Rk.idStr.length; Yk++) {
            var rk;
            const Qk = Rk.idStr[Yk],
              wk = Rk.serverIds[Yk],
              Tk = Rk.kinds[Yk];
            if (null === Qk || Rk.isLocal(wk) || Tk >>> Zk.b !== Zk.q.Lifeform) continue;
            const ck = Rk.kS(wk),
              yk = GY.h[Tk & Zk.e];
            ck && void 0 !== yk && jk.push({
              kind: "Player" === yk ? "player" : yk,
              name: null !== (rk = kk.clientApi.getEntityName(Qk)) && void 0 !== rk ? rk : null,
              position: ck
            })
          }
          return jk
        },
        droppedItems() {
          let kk = 0;
          for (let jk = 0; jk < Rk.idStr.length; jk++) null !== Rk.idStr[jk] && Rk.kinds[jk] >>> Zk.b === Zk.q.Item && kk++;
          return kk
        }
      }
    }
    const lY = {
        worldCodeAiChunk: kk => Promise.resolve(function(kk, Rk) {
          if (!kk) return BY.c;
          const jk = kk.playerFeet();
          if (!jk) return "The player isn't in the world yet, so no blocks can be seen.";
          const rk = Hk.e.zA,
            Yk = (0, LY.e)(null !== Rk && void 0 !== Rk ? Rk : jk, rk),
            Qk = kk.chunkBlocks(Yk);
          return Qk ? (0, LY.b)(Yk, rk, ((Rk, jk, rk) => {
            const Yk = Qk(Rk, jk, rk);
            return 0 === Yk ? null : kk.blockName(Yk).split("|")[0]
          }), jk) : `The chunk from ${Yk.join(" ")} isn't loaded: only chunks near the player are. The player's feet are at ${jk.map(Math.floor).join(" ")}.`
        }(dY((0, wk.i)()), kk)),
        worldCodeAiGameState: () => Promise.resolve(IY(dY((0, wk.i)())))
      },
      SY = function(kk) {
        const Rk = tj(),
          rk = tj(),
          Yk = new Set,
          Qk = new Set,
          wk = () => {
            var Rk, jk;
            return null !== (Rk = null === (jk = kk.runtime()) || void 0 === jk ? void 0 : jk.currentViewer) && void 0 !== Rk ? Rk : null
          };
        let Tk = null,
          ck = null;
        const yk = (kk, Rk) => ({
            current: kk,
            watch(jk) {
              let rk = kk();
              return Rk.add((() => {
                const Rk = kk();
                Rk !== rk && (rk = Rk, jk(Rk))
              }))
            }
          }),
          Uk = kk => ({
            watch: Rk => (kk.add(Rk), () => {
              kk.delete(Rk)
            })
          }),
          Ek = kk => {
            const Rk = wk(),
              jk = null === Rk || void 0 === Rk ? void 0 : Rk.view;
            Rk && jk && Rk.seek(Math.max(0, Math.min(jk.totalTicks - 1, jk.vA + kk * Sk.yd)))
          },
          Gk = {
            replay: yk((() => {
              var kk;
              const Rk = wk(),
                jk = null !== (kk = null === Rk || void 0 === Rk ? void 0 : Rk.view) && void 0 !== kk ? kk : null;
              return null === Rk || null === jk || jk.state === Sk.kd.None ? (Tk = null, null) : (Tk = (0, Ck.q)(Tk, {
                id: Rk.id,
                vA: jk.vA,
                totalTicks: jk.totalTicks,
                bC: Sk.yd,
                playing: jk.state === Sk.kd.Playing,
                speed: jk.speed,
                cameraMode: jk.cameraMode,
                freecam: "freecam" === jk.cameraMode
              }), Tk)
            }), Rk),
            replayEdits: yk((() => {
              var kk;
              const Rk = wk(),
                jk = null !== (kk = null === Rk || void 0 === Rk ? void 0 : Rk.view) && void 0 !== kk ? kk : null;
              return null === Rk || null === jk || jk.state === Sk.kd.None ? (ck = null, null) : (ck = (0, Ck.q)(ck, {
                cameraKeyframes: [...Rk.keyframes],
                playbackMark: jk.mark,
                fileName: Rk.fileName,
                unsavedChanges: Rk.unsavedChanges,
                suggestSaveAs: Rk.suggestSaveAs
              }), ck)
            }), Rk),
            replayRecorder: yk((() => {
              var Rk, jk;
              return null !== (Rk = null === (jk = kk.runtime()) || void 0 === jk ? void 0 : jk.recorder.current) && void 0 !== Rk ? Rk : Hj.c.states.replayRecorder.current()
            }), rk),
            replayVideoExporting: {
              current: zj.c,
              watch: kk => (0, Ak.p)("replayViewer|videoExportChanged", (() => {
                kk((0, zj.c)())
              }))
            }
          },
          Lk = {
            replayUiActionRequested: Uk(Qk),
            replayViewerRequested: Uk(Yk)
          },
          Dk = kk => {
            for (const Rk of Yk) Rk(kk)
          },
          bk = () => {
            var rk;
            !0 === (null === (rk = wk()) || void 0 === rk ? void 0 : rk.isOpen) && Promise.all([jk.e(139), jk.e(96)]).then((() => jk(66005))).then((jk => {
              let {
                startWasmReplayVideoExport: rk
              } = jk;
              return rk({
                viewer: wk,
                canvas: () => {
                  var Rk, jk;
                  return null !== (Rk = null === (jk = kk.canvas) || void 0 === jk ? void 0 : jk.call(kk)) && void 0 !== Rk ? Rk : null
                },
                watchViewer: Rk.add,
                requestViewer: Dk
              })
            }), (kk => {
              console.error("Couldn't load the video export", kk), Lj.NotificationProvider.showAlertPopup({
                title: "Video export failed",
                subtitle: "Check your connection, then try again."
              })
            })).catch((kk => {
              console.error("The video export failed", kk)
            }))
          },
          Bk = {
            replayAction(kk) {
              if ((0, zj.c)()) return;
              const Rk = wk();
              switch (kk) {
                case "replaySkipBack":
                  Ek(-1);
                  break;
                case "replaySkipForward":
                  Ek(1);
                  break;
                case "replaySpeedUp":
                case "replaySpeedDown":
                  null !== Rk && void 0 !== Rk && Rk.view && Rk.setSpeed((0, pj.i)(Rk.view.speed, "replaySpeedUp" === kk ? "up" : "down"));
                  break;
                case "replayRecordKeyframe":
                  null === Rk || void 0 === Rk || Rk.addKeyframe()
              }
            },
            setReplayPlaying(kk) {
              var Rk, jk;
              (0, zj.c)() || (kk ? null === (Rk = wk()) || void 0 === Rk || Rk.play() : null === (jk = wk()) || void 0 === jk || jk.pause())
            },
            seekReplay(kk) {
              var Rk;
              let {
                vA: jk,
                ignorePlaybackMark: rk
              } = kk;
              null === (Rk = wk()) || void 0 === Rk || Rk.seek(jk, null !== rk && void 0 !== rk && rk)
            },
            setReplayCameraMode(kk) {
              var Rk;
              null === (Rk = wk()) || void 0 === Rk || Rk.setCameraMode(kk)
            },
            syncReplayCameraMode() {},
            setReplayCameraKeyframe(kk) {
              var Rk;
              null === (Rk = wk()) || void 0 === Rk || Rk.setKeyframe(kk)
            },
            moveReplayCameraKeyframe(kk) {
              var Rk;
              let {
                from: jk,
                to: rk
              } = kk;
              null === (Rk = wk()) || void 0 === Rk || Rk.moveKeyframe(jk, rk)
            },
            deleteReplayCameraKeyframes(kk) {
              var Rk;
              let {
                start: jk,
                end: rk
              } = kk;
              null === (Rk = wk()) || void 0 === Rk || Rk.deleteKeyframes(jk, rk)
            },
            setReplayPlaybackMark(kk) {
              var Rk;
              null === (Rk = wk()) || void 0 === Rk || Rk.setMark(kk)
            },
            cropReplay(kk) {
              var Rk, jk;
              let {
                start: rk,
                end: Yk
              } = kk;
              return !(0, zj.c)() && (null !== (Rk = null === (jk = wk()) || void 0 === jk ? void 0 : jk.crop(rk, Yk)) && void 0 !== Rk && Rk)
            },
            holdReplayForShaderPackFailure(kk) {
              const Rk = wk();
              Rk && (Rk.holdForShaderPackFailure(), function(kk) {
                Promise.resolve().then((() => jk(5713))).then((Rk => {
                  let {
                    shaderPackPage: jk
                  } = Rk;
                  jk.block(kk)
                })).catch((kk => {
                  console.warn("[bloxd-wasm-client] the shader pack could not be blocked", kk)
                }))
              }(kk))
            },
            exportReplayVideo() {
              bk()
            },
            toggleRecording() {
              var Rk;
              null === (Rk = kk.runtime()) || void 0 === Rk || Rk.recorder.toggleRecording()
            },
            saveClip() {
              var Rk;
              null === (Rk = kk.runtime()) || void 0 === Rk || Rk.recorder.saveClip()
            },
            setRecorderPrefs(Rk) {
              var jk;
              let {
                clipping: rk,
                clipSeconds: Yk
              } = Rk;
              null === (jk = kk.runtime()) || void 0 === jk || jk.recorder.setPrefs(rk, Yk)
            },
            setReplayViewerOpen(Rk) {
              var jk;
              (0, zR.d)(Rk) && (null === (jk = kk.runtime()) || void 0 === jk || jk.recorder.viewerShown(Rk))
            },
            recordFlyingMiddleText(Rk) {
              var jk;
              let {
                content: rk,
                UR: Yk,
                angle: Qk,
                AR: wk
              } = Rk;
              null === (jk = kk.runtime()) || void 0 === jk || jk.recorder.recordFlyingText(JSON.stringify(rk), Yk, Qk, wk)
            },
            dragReplayCamera(Rk) {
              var jk;
              let {
                dx: rk,
                dy: Yk
              } = Rk;
              null === (jk = kk.freecam()) || void 0 === jk || jk.drag(rk, Yk)
            },
            moveReplayFreecam(Rk) {
              var jk;
              null === (jk = kk.freecam()) || void 0 === jk || jk.move(Rk)
            },
            holdReplayFreecamVertical(Rk) {
              var jk;
              let {
                action: rk,
                held: Yk
              } = Rk;
              null === (jk = kk.freecam()) || void 0 === jk || jk.holdVertical(rk, Yk)
            }
          },
          Ik = kk => {
            var Rk;
            const jk = wk(),
              rk = null !== (Rk = null === jk || void 0 === jk ? void 0 : jk.view) && void 0 !== Rk ? Rk : null;
            Zj.has(kk) ? (kk => {
              for (const Rk of Qk) Rk(kk)
            })(kk) : oj.has(kk) ? Bk.replayAction(kk) : "replayPlayPause" === kk ? jk && rk && rk.state !== Sk.kd.None && Bk.setReplayPlaying(rk.state !== Sk.kd.Playing) : "replayChangeCameraMode" === kk ? null === jk || void 0 === jk || jk.cycleCameraMode() : "replayExit" === kk ? !0 === (null === jk || void 0 === jk ? void 0 : jk.inPlayback) && (0, eR.p)((0, Fj.d)()) : "replayExportVideo" === kk && bk()
          };
        let dk = !1;
        return {
          states: Gk,
          events: Lk,
          commands: Bk,
          lookups: {
            replayCamera() {
              var Rk, jk, rk;
              return !0 !== (null === (Rk = wk()) || void 0 === Rk ? void 0 : Rk.isOpen) ? null : null !== (jk = null === (rk = kk.cameraView) || void 0 === rk ? void 0 : rk.call(kk)) && void 0 !== jk ? jk : null
            },
            leaveGameReloadsPage() {
              var kk;
              return !0 === (null === (kk = wk()) || void 0 === kk ? void 0 : kk.inPlayback)
            }
          },
          feed: {
            viewerChanged: () => {
              var kk;
              const jk = !0 === (null === (kk = wk()) || void 0 === kk ? void 0 : kk.inPlayback);
              jk !== dk && (dk = jk, Ak.l.EA("connectedGameChanged")), Rk.fire()
            },
            recorderChanged: rk.fire,
            keyDown: kk => {
              var Rk;
              switch (kk) {
                case "recordGame":
                  return void Bk.toggleRecording();
                case "recordClip":
                  return void((0, zR.b)() || Bk.saveClip())
              }(0, zj.c)() || ("replayViewerOpen" !== kk ? kk.startsWith("replay") && ((0, zR.b)() || !0 === (null === (Rk = wk()) || void 0 === Rk ? void 0 : Rk.inPlayback)) && Ik(kk) : Dk("toggle"))
            }
          }
        }
      }({
        runtime: Yk.t,
        cameraView: () => {
          var kk;
          const Rk = null === (kk = (0, wk.i)()) || void 0 === kk ? void 0 : kk.renderFrame;
          if (!Rk) return null;
          const [jk, rk, Yk] = Rk.cameraPosition, [Qk, Tk, ck] = Rk.cameraDirection;
          return {
            position: [jk, rk, Yk],
            direction: [Qk, Tk, ck]
          }
        },
        canvas: () => {
          var kk, Rk, jk;
          return null !== (kk = null === (Rk = (jk = (0, Qk.L)()).canvas) || void 0 === Rk ? void 0 : Rk.call(jk)) && void 0 !== kk ? kk : null
        },
        freecam: Yk.r
      }),
      qY = {
        states: {
          ...dR,
          ...KR.k,
          ...SY.states,
          ...Jj,
          ...kR
        },
        events: {
          ...lR,
          ...pk,
          ...KR.g,
          ...vk.b,
          ...kr.k,
          ...SY.events,
          ...Nj,
          ...Nk.k
        },
        commands: {
          ...Jk,
          ...qR,
          ...Fk,
          ...KR.d,
          ...Ij,
          ...Mj,
          ...Nk.g,
          ...MR,
          ...SY.commands,
          ...hj,
          ...RR,
          ...wr,
          ...aR
        },
        queries: {
          ...KR.j,
          ...lY
        },
        lookups: {
          ...nR,
          ...hk,
          ...kr.m,
          ...SY.lookups,
          ...xk,
          ...aj,
          ...Qr,
          ...jR
        }
      };

    function nY() {
      (0, Tk.e)(ak.n), (0, Yk.w)(SY.feed), (0, vk.d)(), lj(), gj || (gj = !0, (0, ak.l)(sk.p, (kk => {
        const Rk = (0, Pk.e)(sk.p, kk);
        (0, Pk.b)(Rk) && Ak.l.EA("showShopFromServer", {
          toggle: Rk.qY,
          nY: Rk.nY
        }, !0)
      })), (0, ak.l)(lk.Bc.OverShopInfo, (kk => {
        const Rk = (0, Pk.g)(kk);
        (0, Pk.b)(Rk) && Ak.l.EA("overShopInfo", Rk.info, !0)
      })), (0, ak.l)(lk.Bc.ShowShopTutorial, (() => {
        Ak.l.EA("showShopTutorial", null, !0)
      }))), sj || (sj = !0, (0, ak.f)((() => {
        var kk;
        (0, vj.resetLeaveEvents)(), null === (kk = uj) || void 0 === kk || kk(), uj = (0, ak.c)() ? (0, ij.onVisitSessionGameServerConnected)(ak.c) : null, (0, ak.c)() || Ak.l.PD()
      })), (0, ak.l)(lk.Bc.SetCookie, (kk => {
        const Rk = (0, Pk.g)(kk),
          jk = (0, eR.e)().gameNameWithVariation;
        (0, Pk.b)(Rk) && "string" === typeof Rk.key && null !== jk && (0, fj.setCookie)(jk, Rk.key, Rk.value)
      })), (0, ak.l)(lk.Bc.LeaveValues, (kk => {
        const Rk = (0, Pk.g)(kk);
        if ((0, Pk.b)(Rk) && "string" === typeof Rk.leaveEventType) {
          const {
            leaveEventType: kk,
            category: jk,
            subCategory: rk,
            value: Yk
          } = Rk;
          (0, vj.updateLeaveValue)({
            leaveEventType: kk,
            category: jk,
            subCategory: rk,
            value: Yk
          })
        }
      })), (0, ak.l)(lk.Bc.CustomAnalyticsEvent, (kk => {
        const Rk = (0, Pk.g)(kk);
        if ((0, Pk.b)(Rk) && "string" === typeof Rk.cat1) {
          const {
            cat1: kk,
            cat2: jk,
            cat3: rk,
            value: Yk
          } = Rk;
          (0, vj.logCustomAnalyticsEvent)({
            cat1: kk,
            cat2: jk,
            cat3: rk,
            value: Yk
          })
        }
      })), (0, ak.l)(lk.Bc.ProgressionEvent, (kk => {
        const Rk = (0, Pk.g)(kk);
        if ((0, Pk.b)(Rk)) {
          const {
            type: kk,
            location1: jk,
            location2: rk,
            location3: Yk,
            score: Qk
          } = Rk;
          (0, vj.logProgressionEvent)({
            type: kk,
            location1: jk,
            location2: rk,
            location3: Yk,
            score: Qk
          })
        }
      })), (0, ak.l)(lk.Bc.ResourceEvent, (kk => {
        const Rk = (0, Pk.g)(kk);
        if ((0, Pk.b)(Rk)) {
          const {
            type: kk,
            resourceType: jk,
            amount: rk,
            category: Yk,
            itemName: Qk
          } = Rk;
          (0, vj.logResourceEvent)({
            type: kk,
            resourceType: jk,
            amount: rk,
            category: Yk,
            itemName: Qk
          })
        }
      })), (0, ak.l)(lk.Bc.LeaderboardResponse, (kk => {
        const Rk = (0, Pk.g)(kk);
        if ((0, Pk.b)(Rk)) {
          const {
            category: kk,
            timeframe: jk,
            seeTop: rk,
            data: Yk
          } = Rk;
          Ak.l.EA("leaderboardResponse", {
            category: kk,
            timeframe: jk,
            seeTop: rk,
            data: Yk
          })
        }
      })), (0, ak.l)(sk.w, (kk => {
        const Rk = (0, Pk.e)(sk.w, kk);
        "string" === typeof Rk && (0, Vj.c)(kk.conn, Rk)
      })), (0, ak.l)(sk.y, (kk => {
        const Rk = (0, Pk.e)(sk.y, kk);
        "string" === typeof Rk && console.error(`[logErrorToConsole]: ${Rk}`)
      }))), ek(), (0, kr.d)(), OR || (OR = !0, (0, ak.l)(sk.h, (kk => {
        const Rk = (0, Pk.e)(sk.h, kk);
        void 0 !== Rk && (0, WR.p)(Rk)
      }))), cj(), iR(), QR || (QR = !0, (0, Qk.t)(wR)), rk.gameBridge.attach(qY), EY()
    }
  },
  41537: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => wk,
      g: () => Tk
    });
    var rk = jk(41544);
    let Yk = null,
      Qk = null;

    function wk() {
      return Yk ??= jk.e(89).then((() => jk(45700))).catch((kk => {
        throw Yk = null, kk
      })), Yk
    }

    function Tk() {
      return Qk ??= Promise.all([wk(), (0, rk.h)()]).then((kk => {
        let [Rk] = kk;
        return Rk
      }), (kk => {
        throw Qk = null, kk
      })), Qk
    }
  },
  41398: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => Yk
    });
    const rk = {
      wait: function(kk) {
        return new Promise((Rk => {
          setTimeout(Rk, kk)
        }))
      },
      stallMs: 2e4
    };
    class Yk {
      constructor(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : rk;
        this.url = kk, this.options = Rk, this.timing = jk, this.fetched = null, this.fetchAbort = null, this.scriptUrl = void 0, this.scriptUrl = kk
      }
      ready() {
        if (null === this.fetched) {
          const kk = new AbortController;
          this.fetchAbort = kk, this.fetched = this.fetchWithRetries(kk.signal).then((Rk => (this.fetchAbort === kk && (this.fetchAbort = null), Rk)))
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
      async fetchWithRetries(kk) {
        for (let Rk = 0;; Rk++) {
          const jk = new URL(this.url);
          if (Rk > 0 && jk.searchParams.set("cache-bust", `${Date.now()}-${Rk}`), await this.fetchWhole(jk, kk)) return this.scriptUrl = jk, !0;
          if (Rk >= 3 || kk.aborted) return !1;
          if (await this.timing.wait(500 * 2 ** Rk), kk.aborted) return !1
        }
      }
      async fetchWhole(kk, Rk) {
        const jk = new AbortController;
        let rk;
        const Yk = () => {
            clearTimeout(rk), rk = setTimeout((() => {
              jk.abort()
            }), this.timing.stallMs)
          },
          Qk = () => {
            jk.abort()
          };
        Rk.addEventListener("abort", Qk, {
          once: !0
        }), Yk();
        try {
          var wk;
          const Rk = await fetch(kk, {
            signal: jk.signal
          });
          if (!Rk.ok) return !1;
          const rk = null === (wk = Rk.body) || void 0 === wk ? void 0 : wk.getReader();
          if (!rk) return !1;
          for (;;) {
            const {
              done: kk
            } = await rk.read();
            if (kk) return !0;
            Yk()
          }
        } catch {
          return !1
        } finally {
          clearTimeout(rk), Rk.removeEventListener("abort", Qk)
        }
      }
    }
  },
  9668: (kk, Rk, jk) => {
    function rk(kk) {
      let Rk = Qk[kk];
      const jk = kk.split(" ");
      if (jk.splice(jk.length - 2, 2), jk.length > 0) {
        const kk = jk.join(" "),
          rk = Yk[kk];
        rk && (Rk = rk)
      }
      return Rk
    }
    jk.d(Rk, {
      c: () => Qk,
      f: () => rk
    });
    const Yk = {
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
      Qk = {
        "Wood Helmet": [163, 120, 69],
        "Wood Chestplate": [163, 120, 69],
        "Wood Leggings": [163, 120, 69],
        "Wood Boots": [163, 120, 69],
        "Wood Gauntlets": [163, 120, 69]
      }
  },
  42392: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => wk,
      f: () => Yk,
      g: () => Qk,
      k: () => Tk,
      n: () => ck
    });
    var rk = jk(791);
    const Yk = "Plugin|LobbyPromo|Offer",
      Qk = "Plugin|LobbyPromo|Open",
      wk = "Plugin|LobbyPromo|Close",
      Tk = "lobbyPromoShown";

    function ck(kk) {
      if (null === kk || "object" !== typeof kk) return null;
      const Rk = kk.pack;
      return (0, rk.E)(Rk) ? {
        pack: Rk
      } : null
    }
  },
  9832: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => rk
    });
    const rk = {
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
  39119: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => rk,
      f: () => Yk
    });
    const rk = "bedwarsQuickBuy",
      Yk = ["damage", "protection", "generator"]
  },
  7841: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => rk
    });
    const rk = ["Damage", "Damage Reduction", "Speed", "VoidJump", "Fist", "Frozen", "Hydrated", "Invisible", "Jump Boost", "Poisoned", "Slowness", "Weakness", "Health Regen", "Healing Pulse", "Haste", "Double Jump", "Heat Resistance", "Gliding", "Boating", "Obsidian Boating", "Riding", "Bunny Hop", "FallDamage", "Feather Falling", "Thief", "X-Ray Vision", "Mining Yield", "Brain Rot", "Rested Damage", "Rested Haste", "Rested Speed", "Rested Farming Yield", "Rested Aura", "Blindness", "Pickpocketer", "Lifesteal", "Bounciness", "Air Walk", "Wall Climbing", "Thorns", "Poopy", "Glowing", "Night Vision", "Irradiated", "Draugr Knight Head", "Draugr Warper Head", "Magma Golem Head", "Mystery Fish", "Damage Enchantment", "Critical Damage Enchantment", "Attack Speed Enchantment", "Protection Enchantment", "Health Enchantment", "Health Regen Enchantment", "Stomp Damage Enchantment", "Knockback Resist Enchantment", "Arrow Speed Enchantment", "Arrow Damage Enchantment", "Quick Charge Enchantment", "Break Speed Enchantment", "Momentum Enchantment", "Mining Yield Enchantment", "Farming Yield Enchantment", "Mining Aura Enchantment", "Digging Aura Enchantment", "Lumber Aura Enchantment", "Farming Aura Enchantment", "Vertical Knockback Enchantment", "Horizontal Knockback Enchantment", "Firecracker Cooldown Enchantment", "Firecracker Boost Enchantment", "Gliding Speed Enchantment", "Self Yield", "Friends", "Riding Speed", "Feed Aura", "Double Poop", "Mob Slayer", "Rainbow Wool", "Pack Leader", "Max Health", "Poison Claws", "Mob Yield", "Antlers Bonus", "Health", "HealthShield", "Cross", "Friendship", "Dotted Friendship", "Hunger", "Empty Hunger", "Pixelated Heart", "Question Mark", "Trader Black", "Trader Blue", "Trader Piggy"]
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);