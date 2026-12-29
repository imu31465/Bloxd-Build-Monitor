export const id = 65;
export const ids = [65];
export const modules = {
  45102: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => Gk,
      f: () => Tk,
      g: () => Sk
    });
    const Xk = 6e3;

    function Sk(kk, ek) {
      return [Math.floor(kk[0] / ek) * ek, Math.floor(kk[1] / ek) * ek, Math.floor(kk[2] / ek) * ek]
    }

    function Tk(kk) {
      const ek = (null !== kk && void 0 !== kk ? kk : "").match(/-?\d+(?:\.\d+)?/g);
      return ek && ek.length >= 3 ? [Number(ek[0]), Number(ek[1]), Number(ek[2])] : null
    }

    function wk(kk, ek) {
      return kk === ek ? String(kk) : `${kk}-${ek}`
    }

    function ik(kk, ek, Ck, Xk) {
      const Sk = [];
      let Tk = new Map;
      for (let wk = kk[2]; wk < kk[2] + ek; wk++) {
        const ik = new Map;
        let Gk = kk[0];
        for (; Gk < kk[0] + ek;) {
          const Sk = Xk(Gk, Ck, wk);
          let Vk = Gk;
          for (; Vk + 1 < kk[0] + ek && Xk(Vk + 1, Ck, wk) === Sk;) Vk++;
          if (null !== Sk) {
            const kk = `${Gk} ${Vk} ${Sk}`,
              ek = Tk.get(kk);
            ek ? (ek.z1 = wk, Tk.delete(kk), ik.set(kk, ek)) : ik.set(kk, {
              x0: Gk,
              x1: Vk,
              z0: wk,
              z1: wk,
              name: Sk
            })
          }
          Gk = Vk + 1
        }
        Sk.push(...Tk.values()), Tk = ik
      }
      return Sk.push(...Tk.values()), Sk.sort(((kk, ek) => kk.z0 - ek.z0 || kk.x0 - ek.x0)).map((kk => `x${wk(kk.x0,kk.x1)} z${wk(kk.z0,kk.z1)} ${kk.name}`))
    }

    function Gk(kk, ek, Ck, Sk) {
      let Tk = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Xk;
      const Gk = [kk[0] + ek - 1, kk[1] + ek - 1, kk[2] + ek - 1],
        Vk = null !== Sk && Sk.every(((ek, Ck) => Math.floor(ek) >= kk[Ck] && Math.floor(ek) <= Gk[Ck])),
        Yk = [`The chunk from ${kk.join(" ")} to ${Gk.join(" ")}. Each line is one layer (y), with boxes of one block: x from-to, z from-to, then the block. Air is left out.`];
      null !== Sk && Yk.push(`The player's feet are at ${Sk.map(Math.floor).join(" ")}, ${Vk?"in this chunk":"outside this chunk"}.`);
      const dk = [];
      for (let Xk = kk[1]; Xk <= Gk[1]; Xk++) {
        const Sk = ik(kk, ek, Xk, Ck).join("; "),
          Tk = dk[dk.length - 1];
        (null === Tk || void 0 === Tk ? void 0 : Tk.boxes) === Sk ? Tk.to = Xk : dk.push({
          from: Xk,
          to: Xk,
          boxes: Sk
        })
      }
      const uk = dk.filter((kk => "" !== kk.boxes));
      0 === uk.length && Yk.push("It is all air.");
      let Kk = Yk.join("\n").length;
      for (const Xk of uk) {
        const kk = `y${wk(Xk.from,Xk.to)}: ${Xk.boxes}`;
        if (Kk += kk.length + 1, Kk > Tk) {
          Yk.push(`Cut short: the layers from y${Xk.from} up aren't shown, as there are too many blocks.`);
          break
        }
        Yk.push(kk)
      }
      return Yk.join("\n")
    }
  },
  13724: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => Sk
    });
    var Xk = Ck(21);

    function Sk() {
      return !Xk.b.get("isTouchScreen") && null !== document.pointerLockElement
    }
  },
  43368: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => wk,
      g: () => Tk,
      i: () => Sk
    });
    const Xk = [.25, .5, 1, 2, 4, 8, 16];

    function Sk(kk, ek) {
      const Ck = Xk;
      let Sk = Ck.indexOf(kk);
      return -1 === Sk && (Sk = Ck.findIndex((ek => ek >= kk)), -1 === Sk && (Sk = Ck.length - 1)), "up" === ek ? Ck[Math.min(Sk + 1, Ck.length - 1)] : Ck[Math.max(Sk - 1, 0)]
    }

    function Tk(kk) {
      return kk <= Xk[0]
    }

    function wk(kk) {
      return kk >= Xk[Xk.length - 1]
    }
  },
  13626: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => ik,
      h: () => Yk,
      i: () => wk,
      k: () => Gk,
      o: () => Vk,
      s: () => dk
    });
    var Xk = Ck(26),
      Sk = Ck(2792);

    function Tk() {
      var kk, ek;
      return null !== (kk = null === (ek = Sk.c.get("_spectatorHud")) || void 0 === ek ? void 0 : ek.watchingId) && void 0 !== kk ? kk : null
    }

    function wk() {
      return null !== Tk()
    }

    function ik() {
      var kk;
      return null !== (null !== (kk = Sk.c.get("_spectatorHud")) && void 0 !== kk ? kk : null)
    }

    function Gk(kk) {
      return function() {
        wk() || kk(...arguments)
      }
    }

    function Vk(kk) {
      const ek = Gk(kk),
        Ck = [(0, Xk.l)("yourAttackHit", ek), (0, Xk.l)("damagedByOtherPlayer", ek), (0, Xk.l)("localGunHitmarker", kk)];
      return () => {
        for (const kk of Ck) kk()
      }
    }

    function Yk(kk, ek) {
      if (null === kk || void 0 === kk) return !1;
      const Ck = Tk();
      return null === Ck ? ek(kk) : `${kk}` === `${Ck}`
    }

    function dk(kk) {
      let ek = Tk();
      return Sk.c.subscribe("_spectatorHud", (() => {
        const Ck = Tk();
        Ck !== ek && (ek = Ck, kk(Ck))
      }))
    }
  },
  42431: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => ik,
      f: () => wk
    });
    var Xk = Ck(6939);
    let Sk = null,
      Tk = null;

    function wk() {
      return Tk ??= Ck.e(309).then((() => Ck(42269))).then((kk => {
        let {
          ITEM_SPRITES: ek,
          ITEM_SPRITES_WITHOUT_FILE: Ck,
          ITEM_FILES_WITHOUT_SPRITE: Tk
        } = kk;
        Sk = function(kk, ek, Ck) {
          const Sk = new Set,
            Tk = (0, Xk.A)(ek);
          let wk = 0;
          for (const [Xk, ik] of kk.entries()) Xk === Tk[wk] ? wk++ : Sk.add(ik);
          if ("" !== Ck)
            for (const ik of Ck.split(Xk.x)) Sk.add(ik);
          return Sk
        }(ek.split(Xk.x), Ck, Tk)
      }), (kk => {
        throw Tk = null, kk
      })), Tk
    }

    function ik(kk) {
      var ek, Ck;
      return null !== (ek = null === (Ck = Sk) || void 0 === Ck ? void 0 : Ck.has(kk)) && void 0 !== ek && ek
    }
  },
  8593: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => yk,
      h: () => xk
    });
    var Xk = Ck(1782),
      Sk = Ck(26);
    var Tk = Ck(156);
    var wk = Ck(435);
    var ik = Ck(4728),
      Gk = Ck(8602),
      Vk = Ck(8620),
      Yk = Ck(8398);
    class dk {
      constructor(kk, ek, Ck, Xk, Sk, Tk) {
        this.id = kk, this.type = ek, this.parameters = Ck, this.tearDownNotification = Xk, this.onDonePromise = Sk, this.resolveRequest = Tk
      }
    }
    const uk = new Set(["primary-fire", "alt-fire", "TouchDig", "TouchInteract", "TouchBoost"]);
    class Kk {
      constructor(kk, ek, Ck, Xk, Sk, Tk) {
        this.id = kk, this.type = ek, this.parameters = Ck, this.resolveRequest = Xk, this.onDonePromise = Sk, this.tearDownNotification = Tk, this.mouseSub = null, this.stopInputActions = null, this.stopShellTicks = null, this.tickSub = null, this.implementation = void 0, this.isCompleted = !1;
        const wk = xk[ek];
        if (!wk) throw console.error(`No QTE implementation registered for type: ${ek}`), new Error(`No QTE implementation registered for type: ${ek}`);
        this.implementation = new wk(Ck, (kk => {
          this.isCompleted = !0, this.resolveRequest(kk)
        }), this.tearDownNotification), this.setupInputHandlers()
      }
      setupInputHandlers() {
        this.mouseSub = Sk.k.subscribe("QTEMouseState", (kk => {
          let {
            isDown: ek
          } = kk;
          this.isCompleted || this.implementation.handleMouseInput(ek)
        })), this.stopInputActions = (0, Vk.g)((kk => {
          this.isCompleted || !uk.has(kk.action) && !(0, Vk.f)(kk) || this.implementation.handleMouseInput(kk.down)
        })), this.tickSub = Sk.k.subscribe("noaTick", (kk => {
          if (this.isCompleted) return;
          const ek = kk / 1e3;
          this.implementation.handleTick(ek)
        })), this.stopShellTicks = (0, Gk.w)((() => {
          this.isCompleted || this.implementation.handleTick(ik.t / 1e3)
        }))
      }
      cleanup() {
        var kk, ek;
        this.mouseSub && (Sk.k.unsubscribe(this.mouseSub), this.mouseSub = null), null === (kk = this.stopInputActions) || void 0 === kk || kk.call(this), this.stopInputActions = null, null === (ek = this.stopShellTicks) || void 0 === ek || ek.call(this), this.stopShellTicks = null, this.tickSub && (Sk.k.unsubscribe(this.tickSub), this.tickSub = null)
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
    const Qk = new Xk.b,
      Jk = new Map;
    let Pk = null;
    const xk = {
      progressBar: class {
        constructor(kk, ek, Ck) {
          var Xk, Sk, Tk, wk;
          this.resolveRequest = ek, this.tearDownNotification = Ck, this.progress = 0, this.ZS = void 0, this.aS = void 0, this.qS = void 0, this.isCompleted = !1, this.clickCount = 0, this.parameters = void 0, this.type = "progressBar";
          const ik = kk;
          this.ZS = null !== (Xk = ik.ZS) && void 0 !== Xk ? Xk : .075, this.aS = null !== (Sk = ik.aS) && void 0 !== Sk ? Sk : 1, this.progress = null !== (Tk = ik.fS) && void 0 !== Tk ? Tk : 30, this.qS = null !== (wk = ik.qS) && void 0 !== wk && wk, this.parameters = ik
        }
        handleMouseInput(kk) {
          kk && !this.isCompleted && (this.clickCount++, this.progress += this.aS, this.progress >= 100 && this.complete(!0))
        }
        handleTick() {
          if (!this.isCompleted)
            if (this.progress -= this.ZS, this.qS && this.progress <= 0) this.complete(!1);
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
        constructor(kk, ek, Ck) {
          var Xk;
          this.resolveRequest = ek, this.tearDownNotification = Ck, this.startTime = void 0, this.timeWindowMs = void 0, this.isCompleted = !1, this.parameters = void 0, this.type = "timedClick", this.parameters = kk, this.timeWindowMs = null !== (Xk = this.parameters.MS) && void 0 !== Xk ? Xk : 3e3, this.startTime = Date.now()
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
            ek = Math.max(0, this.timeWindowMs - kk);
          return {
            type: this.type,
            parameters: this.parameters,
            state: {
              timeRemaining: ek,
              MS: this.timeWindowMs
            },
            isActive: !0
          }
        }
        tearDown() {
          this.tearDownNotification()
        }
      },
      gravityBar: class {
        constructor(kk, ek, Ck) {
          var Xk;
          this.resolveRequest = ek, this.tearDownNotification = Ck, this.parameters = void 0, this.type = "gravityBar", this.catchZonePosition = .5, this.catchZoneVelocity = 0, this.isMouseDown = !1, this.moverPosition = .5, this.moverTarget = Math.random(), this.ticksUntilDirectionChange = void 0, this.progress = void 0, this.isCompleted = !1;
          const Sk = kk;
          this.parameters = {
            ...Sk,
            hS: Tk.e.clamp(Sk.hS, .05, 1)
          }, this.progress = null !== (Xk = Sk.fS) && void 0 !== Xk ? Xk : 30, this.ticksUntilDirectionChange = this.randomNumTicksUntilDirectionChange()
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
          this.moverPosition += kk * this.parameters.DS * .004, this.moverPosition = Math.max(0, Math.min(1, this.moverPosition))
        }
        pickNewMoverTarget() {
          this.moverTarget = Math.random(), this.ticksUntilDirectionChange = this.randomNumTicksUntilDirectionChange()
        }
        randomNumTicksUntilDirectionChange() {
          const kk = Tk.e.clamp(1 - .7 * this.parameters.sS, 0, 1.4);
          return Math.floor(60 * kk + 40 * Math.random())
        }
        updateCatchZone() {
          this.isMouseDown ? this.catchZoneVelocity += .001 * this.parameters.tS : this.catchZoneVelocity -= .001 * this.parameters.gravity, this.catchZoneVelocity *= .92, this.catchZoneVelocity = Tk.e.clampAbs(this.catchZoneVelocity, .03), this.catchZonePosition += this.catchZoneVelocity;
          const kk = this.parameters.hS / 2,
            ek = kk,
            Ck = 1 - kk;
          this.catchZonePosition <= ek ? (this.catchZonePosition = ek, this.catchZoneVelocity = 0) : this.catchZonePosition >= Ck && (this.catchZonePosition = Ck, this.catchZoneVelocity = 0)
        }
        isMoverInCatchZone() {
          const kk = this.parameters.hS / 2;
          return this.moverPosition >= this.catchZonePosition - kk && this.moverPosition <= this.catchZonePosition + kk
        }
        updateProgress(kk) {
          this.isMoverInCatchZone() ? this.progress += this.parameters.WS * kk : this.progress -= this.parameters.HS * kk, this.progress >= 100 ? (this.progress = 100, this.complete(!0)) : this.parameters.qS && this.progress <= 0 ? (this.progress = 0, this.complete(!1)) : this.progress < 0 && (this.progress = 0)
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
              hS: this.parameters.hS,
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
        constructor(kk, ek, Ck) {
          var Xk, Sk, wk, ik, Gk;
          this.resolveRequest = ek, this.tearDownNotification = Ck, this.startTime = void 0, this.speed = void 0, this.mS = void 0, this.isCompleted = !1, this.markerPosition = 0, this.parameters = void 0, this.type = "precisionBar";
          const Vk = kk;
          this.parameters = {
            ...Vk,
            speed: null !== (Xk = Vk.speed) && void 0 !== Xk ? Xk : .5,
            mS: Tk.e.clamp(Vk.mS, .05, 1),
            label: null !== (Sk = Vk.label) && void 0 !== Sk ? Sk : [{
              str: "Click when the marker is within the green zone."
            }],
            icon: null !== (wk = Vk.icon) && void 0 !== wk ? wk : null,
            scale: null !== (ik = Vk.scale) && void 0 !== ik ? ik : 1,
            rotation: null !== (Gk = Vk.rotation) && void 0 !== Gk ? Gk : 0
          }, this.speed = this.parameters.speed, this.mS = this.parameters.mS, this.startTime = Date.now()
        }
        handleMouseInput(kk) {
          if (kk) {
            this.updateMarkerPosition();
            const kk = Math.abs(this.markerPosition - .5) <= this.mS / 2;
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
        constructor(kk, ek, Ck) {
          this.resolveRequest = ek, this.tearDownNotification = Ck, this.parameters = void 0, this.type = "rhythmClick", this.shrinkStartTime = void 0, this.isCompleted = !1, this.successes = 0, this.misses = 0, this.lastClickResult = null, this.parameters = kk, this.shrinkStartTime = Date.now()
        }
        handleMouseInput(kk) {
          if (!kk || this.isCompleted) return;
          const ek = this.getOuterCircleProgress();
          if (ek <= this.parameters.BS && ek >= -this.parameters.BS) {
            if (this.successes++, this.lastClickResult = !0, this.successes >= this.parameters.gS) return void this.complete(!0)
          } else this.handleMiss();
          this.shrinkStartTime = Date.now()
        }
        handleMiss() {
          this.misses++, this.lastClickResult = !1, !(0, wk.L)(this.parameters.FS) && this.misses > this.parameters.FS ? this.complete(!1) : this.shrinkStartTime = Date.now()
        }
        handleTick() {
          if (this.isCompleted) return;
          this.getOuterCircleProgress() < -this.parameters.BS && this.handleMiss()
        }
        getOuterCircleProgress() {
          return 1 - (Date.now() - this.shrinkStartTime) / this.parameters.NS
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
              gS: this.parameters.gS,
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

    function ck() {
      (0, Yk.h)(ik.x.Qte, Pk ? ik.x.Qte : 0), Pk ? Sk.k.Xd("qteStateUpdated", Pk.getState()) : Sk.k.Xd("qteStateUpdated", {
        type: null,
        typeSpecificParameters: null,
        isActive: !1
      })
    }
    class Ak {
      constructor(kk, ek) {
        this.resultPromise = kk, this.tearDownQTE = ek
      }
      static create(kk, ek, Ck) {
        const Xk = Promise.race([kk, ek]);
        return new Ak(Xk, Ck)
      }
      async getResult() {
        return await this.resultPromise
      }
    }
    class yk {
      static queueQTE(kk, ek, Ck) {
        let Xk, Sk;
        const Tk = new Promise((kk => {
            Xk = kk
          })),
          wk = new Promise((kk => {
            Sk = () => {
              kk("qteTornDown")
            }
          })),
          ik = Promise.race([Tk, wk]).then((() => {})),
          Gk = new dk(kk, ek, Ck, Sk, ik, Xk);
        return Jk.set(kk, Gk), Qk.enqueue(Gk), Pk || this.processNextQTE(), Ak.create(Tk, wk, Sk)
      }
      static async processNextQTE() {
        if (Pk || Qk.isEmpty()) return void(Qk.isEmpty() && Pk && (Pk = null, ck()));
        const kk = await Qk.dequeue();
        if (!Jk.has(kk.id)) return void await this.processNextQTE();
        Jk.delete(kk.id);
        const ek = new Kk(kk.id, kk.type, kk.parameters, kk.resolveRequest, kk.onDonePromise, kk.tearDownNotification);
        Pk = ek, ck();
        try {
          await ek.waitUntilDone()
        } catch (Ck) {
          console.error("Error while waiting for QTE to resolve:", Ck.stack)
        }
        Pk === ek && (Pk.cleanup(), Pk = null, ck()), await this.processNextQTE()
      }
      static cancelQTE(kk) {
        if (Pk && Pk.id === kk) return Pk.tearDown(), Pk = null, ck(), void this.processNextQTE();
        const ek = Jk.get(kk);
        ek && (Jk.delete(kk), ek.tearDownNotification())
      }
      static getCurrentState() {
        return Pk ? Pk.getState() : {
          type: null,
          parameters: null,
          state: null,
          isActive: !1
        }
      }
      static reset() {
        Pk && (Pk.tearDown(), Pk = null), Jk.forEach(((kk, ek) => {
          this.cancelQTE(ek)
        })), Qk.emptyQueue(), Jk.clear(), ck()
      }
    }
  },
  14102: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => Tk
    });
    let Xk = null,
      Sk = null;

    function Tk() {
      return Xk ??= Promise.all([Ck.e(312), Ck.e(1)]).then((() => Ck(45219))).then((kk => (Sk = kk, kk)), (kk => {
        throw Xk = null, kk
      })), Xk
    }
  },
  13615: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => Sk
    });
    var Xk = Ck(1559);

    function Sk(kk, ek) {
      var Ck, Sk;
      try {
        const Ck = (0, Xk.b)();
        if ("function" === typeof Ck) {
          const Xk = new Ck(kk, ek);
          if (Xk.type === kk) return Xk
        }
      } catch {}
      const Tk = document.createEvent("Event");
      return Tk.initEvent(kk, null !== (Ck = null === ek || void 0 === ek ? void 0 : ek.bubbles) && void 0 !== Ck && Ck, null !== (Sk = null === ek || void 0 === ek ? void 0 : ek.cancelable) && void 0 !== Sk && Sk), Tk
    }
  },
  45058: (kk, ek, Ck) => {
    Ck.r(ek), Ck.d(ek, {
      attachPlayGameSources: () => hS,
      playGameSources: () => zS
    });
    var Xk = Ck(2756),
      Sk = Ck(43558),
      Tk = Ck(8602),
      wk = Ck(42602),
      ik = Ck(45047),
      Gk = Ck(4769),
      Vk = Ck(2792);

    function Yk(kk) {
      return (0, Gk.i)(Vk.c.get("_spectatorHud"), kk, Vk.c.get(kk))
    }
    var dk = Ck(26),
      uk = Ck(2797);
    const Kk = (0, uk.h)((function() {
        var kk, ek, Ck, Xk;
        return {
          health: null !== (kk = Yk("_health")) && void 0 !== kk ? kk : null,
          maxHealth: null !== (ek = Yk("_totalMaxHealth")) && void 0 !== ek ? ek : null,
          shield: null !== (Ck = Yk("_shield")) && void 0 !== Ck ? Ck : null,
          maxShield: null !== (Xk = Yk("maxShield")) && void 0 !== Xk ? Xk : null
        }
      }), [], (0, uk.g)("_health", "_totalMaxHealth", "_shield", "maxShield", "_spectatorHud")),
      Qk = [{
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

    function Jk(kk, ek) {
      return Qk[(kk ? 2 : 0) + (ek ? 1 : 0)]
    }
    const Pk = (0, uk.h)((function() {
      var kk;
      return null !== (kk = Yk("_aura")) && void 0 !== kk ? kk : null
    }), [], (0, uk.g)("_aura", "_spectatorHud"));
    const xk = (0, uk.b)("chatRemoved");
    class ck {
      constructor() {
        this.shown = null, this.needed = null, this.neededSince = 0
      }
      update(kk) {
        let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
        const Ck = this.shown;
        return kk !== this.needed && (this.needed = kk, this.neededSince = ek, null === kk && (this.shown = null)), this.shown !== this.needed && ek - this.neededSince > 200 && (this.shown = this.needed), this.shown !== Ck
      }
    }

    function Ak(kk) {
      return [{
        translationKey: `touchKeys:${kk}`
      }]
    }
    const yk = {
      open: Ak("open"),
      close: Ak("close"),
      milk: Ak("milk"),
      shear: Ak("shear"),
      tame: Ak("tame"),
      feed: Ak("feed"),
      ride: Ak("ride")
    };
    var Uk = Ck(8612),
      Rk = Ck(8610),
      lk = Ck(44672),
      pk = Ck(44698),
      nk = Ck(45063),
      fk = Ck(44683);
    (0, fk.g)(Uk.Wc.Chat, (kk => {
      if (kk.payloadKind !== Rk.Qc.Msgpack) return;
      const ek = function(kk) {
        if (null === kk || "object" !== typeof kk || !("content" in kk)) return null;
        const {
          chatMsgId: ek,
          worldCodeLineId: Ck,
          content: Xk,
          chatterEId: Sk,
          chatterObjectsToReplay: Tk,
          worldCodeOutput: wk
        } = kk;
        return {
          serverChatMsgId: null !== ek && void 0 !== ek ? ek : void 0,
          worldCodeLineId: null !== Ck && void 0 !== Ck ? Ck : void 0,
          content: Xk,
          chatterEId: void 0 === Sk || null === Sk ? void 0 : String(Sk),
          chatterObjectsToReplay: Tk,
          worldCodeOutput: null !== wk && void 0 !== wk ? wk : void 0
        }
      }((0, lk.c)(kk.payload));
      null !== ek && dk.k.Xd("chat", ek, !0)
    })), (0, fk.g)(Uk.Wc.ChatRemoved, (kk => {
      if (kk.payloadKind === Rk.Qc.Msgpack) {
        const {
          chatMsgId: ek
        } = (0, lk.c)(kk.payload);
        dk.k.Xd("chatRemoved", ek, !0)
      }
    }));
    const Zk = {
      chatReceived: (ak = function(kk) {
        var ek, Ck, Xk;
        return {
          id: kk,
          name: null !== (ek = nk.g.getName(kk)) && void 0 !== ek ? ek : null,
          local: (0, pk.f)() === kk,
          profileEffect: null !== (Ck = null === (Xk = (0, nk.k)(kk)) || void 0 === Xk ? void 0 : Xk.profileEffect) && void 0 !== Ck ? Ck : null
        }
      }, {
        watch: kk => (0, dk.l)("chat", (ek => {
          let {
            serverChatMsgId: Ck,
            worldCodeLineId: Xk,
            content: Sk,
            chatterEId: Tk,
            chatterObjectsToReplay: wk,
            worldCodeOutput: ik
          } = ek;
          null !== ik && void 0 !== ik && ik.consoleOnly || kk({
            serverChatMsgId: null !== Ck && void 0 !== Ck ? Ck : null,
            worldCodeLineId: null !== Xk && void 0 !== Xk ? Xk : null,
            content: Sk,
            author: Tk ? ak(Tk) : null,
            hiddenFromReplay: !0 === wk
          })
        }))
      }),
      chatRemoved: xk
    };
    var ak;
    const qk = {
      sendChatMessage(kk) {
        var ek, Ck;
        let {
          Qw: Xk,
          channelName: Sk
        } = kk;
        return null !== (ek = null === (Ck = (0, wk.f)()) || void 0 === Ck ? void 0 : Ck.clientApi.sendChat(Xk, Sk)) && void 0 !== ek && ek
      }
    };
    var bk = Ck(900),
      rk = Ck(44626),
      Mk = Ck(2713);
    const jk = [0, 0, 0],
      Lk = {
        codeBlockClickable(kk) {
          var ek;
          const Ck = (0, wk.f)();
          if (null === Ck || void 0 === Ck || !Ck.isSessionLive) return !1;
          const Xk = Ck.api;
          if (0 !== (rk.u.playerFlags(Xk.apiView, 0) & rk.Id.Crouching)) return !1;
          const Sk = Xk.queries.directorEntity(Xk.localId) >= rk.vb.BYTES ? Xk.memoryData(Xk.scratch(), rk.vb.BYTES, 8, "the local player's DirectorEntity") : null;
          if (null === Sk) return !1;
          for (let Tk = 0; Tk < 3; Tk++) jk[Tk] = rk.vb.feet(Sk, 0, Tk);
          return jk[1] += rk.vb.eyeHeight(Sk, 0),
            function(kk, ek, Ck) {
              return (0, Mk.i)(kk, ek) < Ck
            }(jk, kk, null !== (ek = Vk.c.get("blockReach")) && void 0 !== ek ? ek : bk.k.UK)
        }
      },
      zk = {
        clickCodeBlock(kk) {
          var ek;
          null === (ek = (0, wk.f)()) || void 0 === ek || ek.clickCodeBlock(kk)
        }
      };
    var hk = Ck(44646),
      Dk = Ck(45069),
      Ek = Ck(149);
    const sk = ["description", "label"];
    var Ik = Ck(8593),
      tk = Ck(44657),
      Wk = Ck(44638),
      Hk = Ck(44664);

    function vk(kk) {
      if (null === kk) return null;
      const ek = [];
      for (const Ck of kk) {
        const kk = Object.keys(Ck)[0];
        if ("SX" === kk) {
          const {
            str: kk,
            style: Xk,
            clickableUrl: Sk
          } = Ck.SX, Tk = Object.keys(kk)[0], wk = kk[Tk];
          "string" !== Tk && "styledEntityName" !== Tk && "styledTranslatedText" !== Tk || ek.push({
            str: wk,
            style: Xk,
            clickableUrl: Sk
          })
        } else ek.push(Ck[kk])
      }
      return ek
    }
    const mk = {
      screenPos(kk) {
        var ek, Ck;
        return null !== (ek = null === (Ck = (0, wk.f)()) || void 0 === Ck ? void 0 : Ck.renderFrame.projectWorldPosToScreenPos(kk)) && void 0 !== ek ? ek : {
          x: 0,
          y: 0
        }
      }
    };
    let Ok = !1;

    function gk() {
      Ok || (Ok = !0, (0, fk.g)(Uk.Wc.ProgressBarUpdate, (kk => {
        const ek = (0, Hk.j)(kk);
        (0, Hk.e)(ek) && dk.k.Xd("progressBarUpdate", ek, !0)
      })), (0, fk.g)(tk.w, (kk => {
        const ek = (0, Hk.g)(tk.w, kk);
        ek && dk.k.Xd("middleScreenBarInitiate", {
          duration: ek.sT,
          IT: ek.IT,
          horizBarRemOffset: ek.tT
        }, !0)
      })), (0, fk.g)(Uk.Wc.RemoveMiddleScreenBar, (() => {
        dk.k.Xd("middleScreenBarRemove")
      })), (0, fk.g)(tk.db, (kk => {
        const ek = (0, Hk.g)(tk.db, kk);
        if (ek) {
          var Ck;
          const kk = ek.Bo ? null === (Ck = (0, wk.f)()) || void 0 === Ck ? void 0 : Ck.renderFrame.projectDirectionToScreenPos(ek.Bo) : void 0;
          dk.k.Xd("sendHitmarker", {
            Oo: ek.Oo,
            screenPos: kk
          }, !0)
        }
      })), (0, fk.g)(tk.ib, (kk => {
        const ek = (0, Hk.g)(tk.ib, kk);
        if (ek) {
          const {
            id: kk,
            position: Ck,
            style: Xk,
            xS: Sk,
            yS: Tk
          } = ek;
          dk.k.Xd("setDirectionArrow", {
            id: kk,
            position: Ck,
            style: Xk,
            text: vk(Sk),
            yS: Tk
          }, !0)
        }
      })), (0, fk.g)(tk.h, (kk => {
        const ek = (0, Hk.g)(tk.h, kk);
        ek && dk.k.Xd("clearDirectionArrow", {
          id: ek.id
        }, !0)
      })), (0, fk.g)(tk.q, (kk => {
        const ek = (0, Hk.g)(tk.q, kk);
        ek && dk.k.Xd("flyingMiddleMessage", {
          content: vk(ek.XX),
          TX: ek.TX,
          wX: ek.wX
        }, !0)
      })), (0, fk.g)(Uk.Wc.WorldVariation, (kk => {
        const ek = (0, Hk.j)(kk);
        if ("string" === typeof ek) {
          const kk = ek === Ek.f ? null : {
            message: `Currently loaded as variation: ${ek}`,
            type: "Warning"
          };
          dk.k.Xd("showPermanentBottomMessage", kk, !0)
        }
      })), (0, fk.g)(tk.M, (kk => {
        const ek = (0, Hk.g)(tk.M, kk);
        ek && function(kk, ek) {
          const {
            type: Ck,
            params: Xk
          } = function(kk) {
            const ek = kk.type;
            return {
              type: ek,
              params: kk[ek]
            }
          }(ek), Sk = {
            ...Xk
          };
          for (const Tk of sk) Sk[Tk] && (Sk[Tk] = vk(Sk[Tk]));
          Ik.e.queueQTE(kk, Ck, Sk).getResult().then((ek => {
            var Ck;
            "boolean" === typeof ek && (null === (Ck = (0, wk.f)()) || void 0 === Ck || Ck.send(Wk.c.QteResponse, {
              qteId: kk,
              qteResponse: ek
            }))
          }))
        }(ek.id, ek.RS)
      })), (0, fk.g)(tk.X, (kk => {
        const ek = (0, Hk.g)(tk.X, kk);
        "number" === typeof ek && Ik.e.cancelQTE(ek)
      })), (0, fk.d)((() => {
        Ik.e.reset()
      })), (0, fk.e)((() => {
        Ik.e.reset()
      })), (0, fk.g)(Uk.Wc.EditItemCraftingRecipes, (kk => {
        const ek = (0, Hk.j)(kk);
        (0, Hk.e)(ek) && dk.k.Xd("craftingRecipesEdited", {
          itemName: ek.craftingRecipeItemName,
          recipesForItem: ek.recipesForItem
        })
      })), (0, fk.g)(tk.V, (kk => {
        const ek = (0, Hk.g)(tk.V, kk);
        ek && dk.k.Xd("craftingRecipesEdited", {
          itemName: ek.Gk,
          recipesForItem: []
        })
      })))
    }
    var Nk = Ck(21);
    const Bk = [{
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

    function Fk(kk) {
      return rk.u.playerFlags(kk.api.apiView, 0)
    }
    const ke = {
        freeCamera: (0, pk.c)((kk => () => {
          const ek = kk.isSessionLive && 0 !== (Fk(kk) & rk.Id.FreeCamMoves),
            Ck = kk.freeCameraAllowed() && null === Nk.b.get("scriptedCameraFacing");
          return Bk[(Ck ? 2 : 0) + (ek ? 1 : 0)]
        }), Bk[0], (kk => (0, Tk.v)(kk)))
      },
      ee = {
        setFreeCameraMovesFly: kk => {
          var ek;
          null === (ek = (0, wk.f)()) || void 0 === ek || ek.setFreeCameraMovesFly(kk)
        }
      },
      Ce = {
        freeCameraPos: () => {
          const kk = (0, wk.f)();
          return null !== kk && void 0 !== kk && kk.isSessionLive && kk.renderFrame.hasView && 0 !== (Fk(kk) & rk.Id.FreeCam) ? kk.renderFrame.cameraPosition : null
        }
      };
    var Xe = Ck(2728);
    let Se = !1,
      oe = !1;

    function Te() {
      const kk = (0, wk.f)();
      if (null === kk || void 0 === kk || !kk.isSessionLive) return void(Se = !1);
      const ek = 0 !== (rk.u.playerFlags(kk.api.apiView, 0) & rk.Id.FreeCam);
      ek !== Se && (Se = ek, function(kk) {
        var ek, Ck;
        const Xk = (0, Xe.l)(null !== (ek = null === (Ck = Xe.t.toggleFreeCam) || void 0 === Ck ? void 0 : Ck[0]) && void 0 !== ek ? ek : null);
        dk.k.Xd("showBottomMessage", {
          message: `Free Camera ${kk?"Enabled":"Disabled"}${Xk?` - Press ${Xk} to toggle`:""}`,
          timeoutLength: 2e3,
          type: "Warning"
        })
      }(ek))
    }
    var we = Ck(156),
      ie = Ck(10561);
    var Ge = Ck(45075),
      Ve = Ck(44692);
    const Ye = {
      interactPrompt: null,
      blockText: null,
      neededTool: null
    };
    let de = "off";

    function ue(kk) {
      var ek;
      return null === kk ? null : {
        label: null !== (ek = (0, Ge.c)(kk, "interactionPrompt")) && void 0 !== ek ? ek : null
      }
    }
    const Ke = new Map([
      [rk.qc.Open, {
        label: yk.open
      }],
      [rk.qc.Close, {
        label: yk.close
      }],
      [rk.qc.Milk, {
        label: yk.milk
      }],
      [rk.qc.Shear, {
        label: yk.shear
      }],
      [rk.qc.Tame, {
        label: yk.tame
      }],
      [rk.qc.Feed, {
        label: yk.feed
      }],
      [rk.qc.Ride, {
        label: yk.ride
      }]
    ]);
    class Qe {
      constructor() {
        this.target = Ye, this.Ei = rk.cd, this.optionName = null, this.pickaxe = new ck
      }
      read(kk) {
        var ek;
        const Ck = rk.u.targetBlockId(kk.api.apiView, 0);
        Ck !== this.Ei && (this.Ei = Ck, this.optionName = Ck === rk.cd ? null : `${kk.tables.getMetaInfo(Ck).rootName}CrosshairText`);
        const Xk = null === this.optionName ? null : null !== (ek = kk.tables.getClientOption(this.optionName)) && void 0 !== ek ? ek : null;
        this.pickaxe.update(function(kk, ek) {
          var Ck, Xk, Sk;
          if (0 === (rk.u.playerFlags(kk.api.apiView, 0) & rk.Id.Breaking) || ek === rk.cd || 0 === ek) return null;
          const {
            tables: Tk
          } = kk;
          if (!0 === Tk.getClientOption("creative")) return null;
          const wk = Tk.nameOfId(ek),
            ik = null === (Ck = kk.items.held()) || void 0 === Ck ? void 0 : Ck.name,
            Gk = null !== (Xk = Tk.getItemStat(wk, "harvestLevel")) && void 0 !== Xk ? Xk : 0;
          return (0, we.rc)({
            blockHarvestType: Tk.getDefaultItemStat(wk, "harvestType"),
            blockHarvestLevel: Tk.getDefaultItemStat(wk, "harvestLevel"),
            harvestLevel: Gk,
            heldToolType: void 0 === ik ? void 0 : Tk.getDefaultItemStat(ik, "harvests"),
            heldToolLevel: void 0 === ik ? void 0 : Tk.getDefaultItemStat(ik, "level")
          }) && null !== (Sk = ie.g[Gk]) && void 0 !== Sk ? Sk : null
        }(kk, Ck)), kk.watchPromptPick(de);
        const Sk = "touch" === de ? function(kk) {
          var ek;
          const Ck = kk.interactLabel;
          return Ck === rk.qc.Entity ? ue(kk.promptEntity) : Ck === rk.qc.TameWith ? {
            label: (Xk = kk.tables.nameOfId(kk.interactIcon), [{
              translationKey: "touchKeys:tameWith"
            }, " ", {
              icon: Xk
            }])
          } : null !== (ek = Ke.get(Ck)) && void 0 !== ek ? ek : null;
          var Xk
        }(kk) : ue(kk.promptEntity);
        return this.target = (0, uk.i)(this.target, {
          interactPrompt: Sk,
          blockText: Xk,
          neededTool: this.pickaxe.shown
        }), this.target
      }
    }
    let Je = null;
    const Pe = {
        current: () => {
          var kk, ek;
          return null !== (kk = null === (ek = Je) || void 0 === ek ? void 0 : ek.target) && void 0 !== kk ? kk : Ye
        },
        watch: kk => {
          let ek = null;
          const Ck = (0, pk.g)((Ck => {
            const Xk = new Qe;
            ek = Xk, Je = Xk;
            let Sk = Xk.read(Ck);
            kk(Sk);
            const wk = (0, Tk.w)((() => {
              const ek = Xk.read(Ck);
              ek !== Sk && (Sk = ek, kk(ek))
            }));
            return () => {
              wk(), Ck.watchPromptPick("off")
            }
          }));
          return () => {
            Ck(), Je === ek && (Je = null)
          }
        }
      },
      xe = new class {
        constructor() {
          let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
          this.shown = 0, this.lastReadAt = 0, this.breakingSince = 0, this.lastBreakingAt = Number.NEGATIVE_INFINITY, this.settleMs = void 0, this.settleMs = kk
        }
        read(kk, ek, Ck) {
          const Xk = Math.max(this.lastReadAt, this.lastBreakingAt + 200),
            Sk = Math.max(0, this.shown - Math.max(0, kk - Xk) / 1500);
          if (ek) {
            kk - this.lastBreakingAt > 200 && (this.breakingSince = kk), this.lastBreakingAt = kk;
            const ek = Math.min(1, Math.max(0, Ck));
            this.shown = kk - this.breakingSince < this.settleMs ? Math.min(Sk, ek) : ek
          } else this.shown = Sk;
          return this.lastReadAt = kk, this.shown
        }
        reset() {
          this.shown = 0, this.lastBreakingAt = Number.NEGATIVE_INFINITY
        }
      }(100);
    const ce = {
        health: Kk,
        aura: Pk,
        hotbar: Ve.e.states.hotbar,
        heldItemAim: Ve.e.states.heldItemAim,
        crouching: (0, pk.c)((kk => function(kk) {
          const ek = () => 0 !== (rk.u.playerFlags(kk.apiView, 0) & rk.Id.Crouching);
          return {
            current: ek,
            watch(kk) {
              let Ck = ek();
              return (0, Tk.v)((() => {
                const Xk = ek();
                Xk !== Ck && (Ck = Xk, kk(Xk))
              }))
            }
          }
        }(kk.api).current), !1, (kk => (0, Tk.v)(kk))),
        flight: (0, pk.c)((kk => () => function(kk) {
          const ek = rk.u.playerFlags(kk.apiView, 0);
          return Jk(0 !== (ek & rk.Id.CanFly), 0 !== (ek & rk.Id.Flying))
        }(kk.api)), Jk(!1, !1), (kk => (0, Tk.v)(kk))),
        gliderBoostFuel: (0, pk.c)((kk => () => rk.u.gliderBoostFuel(kk.api.apiView, 0)), 0, (kk => (0, Tk.v)(kk))),
        crosshairTarget: Pe
      },
      Ae = {
        hotbarSlotRequested: Ve.e.events.hotbarSlotRequested,
        hotbarScrolled: Ve.e.events.hotbarScrolled,
        numberKeyPressed: Ve.e.events.numberKeyPressed,
        shotDamageToShow: (ye = kk => !0 === (0, Ge.c)(kk, "showDamageAmounts"), {
          watch: kk => (0, dk.l)("shotPlayer", (ek => {
            let {
              playerId: Ck,
              damage: Xk,
              wasCrit: Sk,
              distance: Tk
            } = ek;
            ye(Ck) && kk({
              damage: Xk,
              wasCrit: Sk,
              distance: Tk
            })
          }))
        })
      };
    var ye;
    const Ue = {
        selectHotbarSlot: Ve.e.commands.selectHotbarSlot,
        setCrosshairInteractPrompt: kk => {
          de = kk
        }
      },
      Re = {
        momentumFrac: function() {
          var kk, ek, Ck;
          const Xk = (0, wk.f)(),
            Sk = null === Xk || void 0 === Xk || null === (kk = Xk.items.held()) || void 0 === kk || null === (ek = kk.attributes) || void 0 === ek || null === (Ck = ek.customAttributes) || void 0 === Ck ? void 0 : Ck.enchantments;
          if (null === Xk || null === Sk || void 0 === Sk || !Sk.Momentum) return xe.reset(), 0;
          const Tk = Xk.api.apiView,
            ik = 0 !== (rk.u.playerFlags(Tk, 0) & rk.Id.Breaking);
          return xe.read(performance.now(), ik, rk.u.momentumFrac(Tk, 0))
        }
      };
    var le = Ck(44631);
    const pe = {
      lobbyManage(kk) {
        var ek;
        null === (ek = (0, wk.f)()) || void 0 === ek || ek.send(Wk.c.LobbyManage, kk)
      }
    };
    var ne = Ck(758),
      fe = Ck(42937),
      Ze = Ck(13724),
      ae = Ck(2251),
      qe = Ck(4728),
      be = Ck(8620);
    let re = !1;

    function Me(kk) {
      re = kk
    }

    function je() {
      "inGame" !== Nk.b.get("gameState") || (0, ae.t)() || dk.k.Xd("ctrlCrouchWithoutFullscreen")
    }
    let Le = !1;
    const ze = {
        OpenEmoteWheel: () => {
          Me(!0), Le = !0, queueMicrotask((() => {
            Le && (Le = !1, dk.k.Xd("requestEmoteWheelHoldOpen"))
          }))
        },
        ToggleFullCoordinateOverlay: () => {
          dk.k.Xd("toggleFullCoordinateOverlay")
        },
        KeyYPressed: () => {
          (0, fe.b)() || dk.k.Xd("YKeyPressed")
        },
        KeyXPressed: () => {
          (0, fe.b)() || dk.k.Xd("XKeyPressed")
        },
        CtrlCrouch: je,
        "primary-fire": () => {
          dk.k.Xd("mouseState", {
            VG: ne.c.DownFirePrimary,
            isDown: !0
          })
        },
        "alt-fire": () => {
          dk.k.Xd("mouseState", {
            VG: ne.c.DownFireSecondary,
            isDown: !0
          })
        },
        TouchHold: () => {
          dk.k.Xd("mouseState", {
            VG: ne.c.TouchDownLong,
            isDown: !0
          })
        }
      },
      he = {
        OpenEmoteWheel: () => {
          Me(!1), Le ? (Le = !1, (0, Ze.c)() || dk.k.Xd("requestEmoteWheelHoldOpen")) : dk.k.Xd("requestEmoteWheelHoldRelease")
        },
        CtrlCrouch: je,
        "primary-fire": () => {
          dk.k.Xd("mouseState", {
            VG: ne.c.UpFirePrimary,
            isDown: !1
          })
        },
        "alt-fire": () => {
          dk.k.Xd("mouseState", {
            VG: ne.c.UpFireSecondary,
            isDown: !1
          })
        },
        TouchDig: () => {
          dk.k.Xd("mouseState", {
            VG: ne.c.UpFirePrimary,
            isDown: !1
          })
        }
      };
    let De = !1;

    function Ee() {
      De || (De = !0, (0, be.g)((kk => {
        if ((0, Sk.b)()) return;
        const ek = (0, be.f)(kk) ? "primary-fire" : kk.action;
        var Ck;
        if (kk.down) {
          if (0 === (kk.flags & qe.b.Synthetic)) {
            var Xk;
            null === (Xk = ze[ek]) || void 0 === Xk || Xk.call(ze)
          }
        } else null === (Ck = he[ek]) || void 0 === Ck || Ck.call(he)
      })))
    }
    var se = Ck(447),
      Ie = Ck(1369),
      te = Ck(116),
      We = Ck(4801),
      He = Ck(34),
      ve = Ck(44845),
      me = Ck(45083),
      Oe = Ck(1808),
      ge = Ck(4752);
    let Ne = !1;
    const Be = {
      sendCodeCollab(kk) {
        var ek;
        null === (ek = (0, wk.f)()) || void 0 === ek || ek.send(Wk.c.CodeCollab, (0, Wk.n)(kk), (0, ge.j)(kk))
      }
    };
    var Fe = Ck(4814),
      kC = Ck(13615);
    let eC = null,
      CC = !1,
      XC = null;

    function SC() {
      return "inGame" === Nk.b.get("gameState") && !(0, fe.b)()
    }
    const oC = {
        OpenInventory: kk => {
          (0, ae.J)(kk, "inventory", (0, le.m)())
        },
        OpenShop: kk => {
          eC && SC() && (0, ae.P)(kk, se.q.SHOP, !eC.shopIsEmpty(Vk.c.get("shopInfo")))
        },
        OpenLobbyLeaderboard: kk => {
          var ek, Ck;
          SC() && (0, ae.R)(kk, (0, Fe.b)({
            lobbyLeaderboardInfo: Vk.c.get("lobbyLeaderboardInfo"),
            lobbyManage: Vk.c.get("lobbyManage")
          }), null !== (ek = null === (Ck = eC) || void 0 === Ck ? void 0 : Ck.getClientGameLeaderboardKey()) && void 0 !== ek ? ek : null)
        },
        OpenTasksAndLeaderboard: kk => {
          var ek;
          const Ck = null === (ek = eC) || void 0 === ek ? void 0 : ek.getClientGameMapKey();
          Ck ? (0, ae.T)(kk, !0, Ck) : (0, ae.J)(kk, "retentionFeatures", !(!Vk.c.get("_tasks") && !Vk.c.get("_availableLeaderboards")))
        },
        OpenInviteLink: We.h,
        OpenCodeEditor: kk => {
          SC() && function(kk) {
            const ek = (0, wk.f)(),
              Ck = null !== ek && void 0 !== ek && ek.isSessionLive ? ek.api : null,
              Xk = Ck ? Ck.Fy(Ck.localId) : null;
            (0, ae.U)(kk, null !== Xk && (0, ge.g)((0, Oe.c)()), (() => {
              (0, ge.t)(Xk, "key")
            }))
          }(kk)
        },
        HideUi: () => {
          dk.k.Xd("showUi", !1)
        }
      },
      TC = {
        HideUi: () => {
          dk.k.Xd("showUi", !0)
        }
      };

    function wC() {
      CC || (CC = !0, Ck.e(232).then((() => Ck(66089))).then((kk => {
        eC = kk
      }), (kk => {
        console.error("[bloxd-wasm-client] the menu keys' checks did not load", kk)
      })), (0, ve.G)((kk => {
        kk || !(0, ve.f)() || (0, te.isMobile)() || !He.f.getItem("disableFullscreen") || (0, ae.t)() || (Ie.g.openEscMenu(), (0, me.j)())
      })), (0, be.g)((kk => {
        let {
          action: ek,
          down: Ck,
          press: Xk
        } = kk;
        var Tk, wk;
        (0, Sk.b)() || (Ck ? null === (Tk = oC[ek]) || void 0 === Tk || Tk.call(oC, function(kk) {
          var ek;
          if (0 === kk || (null === (ek = XC) || void 0 === ek ? void 0 : ek.press) !== kk) {
            const ek = {
              press: kk,
              event: (0, kC.c)("inputAction")
            };
            XC = ek, queueMicrotask((() => {
              XC === ek && (XC = null)
            }))
          }
          return XC.event
        }(Xk)) : null === (wk = TC[ek]) || void 0 === wk || wk.call(TC))
      })))
    }

    function iC(kk) {
      let {
        taskId: ek,
        progress: Ck
      } = kk;
      const Xk = Vk.c.get("_tasks");
      null !== Xk && void 0 !== Xk && Xk[ek] && Vk.c.apply({
        _tasks: {
          ...Xk,
          [ek]: {
            ...Xk[ek],
            progress: Ck
          }
        }
      })
    }
    dk.k.subscribe("clientTaskProgress", (kk => {
      iC(kk)
    }));
    var GC = Ck(745),
      VC = Ck(132),
      YC = Ck(1797),
      dC = Ck(2079),
      uC = Ck(42911);
    var KC = Ck(1874),
      QC = Ck(1566);
    const JC = new Map;

    function PC() {
      dk.k.Xd("clearUiRequests");
      for (const kk of JC.values()) kk.tearDownNotification();
      JC.clear()
    }
    const xC = {
      completeTask(kk) {
        var ek;
        null === (ek = (0, wk.f)()) || void 0 === ek || ek.send(Wk.c.CompleteTask, (0, Wk.p)(kk))
      },
      setServerCookie(kk) {
        var ek;
        let {
          key: Ck,
          value: Xk
        } = kk;
        null === (ek = (0, wk.f)()) || void 0 === ek || ek.send(Wk.c.GeneralCookieSet, (0, Wk.z)({
          Oi: Ck,
          gi: Xk
        }))
      },
      achievementRequest(kk) {
        var ek;
        null === (ek = (0, wk.f)()) || void 0 === ek || ek.send(Wk.c.AchievementRequest, (0, Wk.g)(JSON.stringify(kk)))
      },
      answerUiRequest(kk) {
        var ek;
        let {
          id: Ck,
          accepted: Xk
        } = kk;
        null === (ek = (0, wk.f)()) || void 0 === ek || ek.send(Wk.c.UiRequestResp, (0, Wk.S)({
          lw: Ck,
          pw: Xk,
          nw: 5
        }))
      },
      chooseRewardedAd(kk) {
        var ek;
        let {
          id: Ck,
          accepted: Xk
        } = kk;
        null === (ek = (0, wk.f)()) || void 0 === ek || ek.send(Wk.c.UiRequestResponded, (0, Wk.Q)({
          id: Ck,
          accepted: Xk
        }))
      },
      answerCreatorPurchase(kk) {
        var ek;
        null === (ek = (0, wk.f)()) || void 0 === ek || ek.send(Wk.c.CreatorPurchaseAnswer, (0, Wk.r)(kk))
      },
      requestLeaderboard(kk) {
        var ek;
        let {
          category: Ck,
          timeframe: Xk,
          seeTop: Sk
        } = kk;
        null === (ek = (0, wk.f)()) || void 0 === ek || ek.send(Wk.c.LeaderboardRequest, {
          category: Ck,
          timeframe: Xk,
          seeTop: Sk
        })
      }
    };
    let cC = !1;

    function AC() {
      cC || (cC = !0, (0, fk.g)(tk.j, (kk => {
        const ek = (0, Hk.g)(tk.j, kk);
        "string" === typeof ek && Promise.resolve().then((() => Ck(5104))).then((kk => {
          let {
            onCosmeticPackGranted: Ck
          } = kk;
          Ck(ek)
        }))
      })), (0, fk.g)(tk.hb, (kk => {
        const ek = (0, Hk.g)(tk.hb, kk);
        "number" === typeof ek && dk.k.Xd("serverUpdating", Date.now() + ek, !0)
      })), (0, fk.g)(tk.I, (kk => {
        const ek = (0, Hk.g)(tk.I, kk);
        if ((0, Hk.e)(ek)) {
          const {
            YS: kk,
            dS: Ck
          } = ek;
          ! function(kk) {
            let {
              YS: ek,
              dS: Ck
            } = kk;
            const Xk = null !== ek && void 0 !== ek ? ek : (0, Oe.c)().gameNameWithVariation;
            (0, GC.y)(Xk) && ((0, uC.k)(), (0, YC.ob)((() => {
              console.log("Received matchmaking order from game server to game", ek), (0, Nk.n)("inGameReplay"), (0, dC.navigatePreserveSearch)((0, VC.d)(Xk, null !== Ck && void 0 !== Ck ? Ck : void 0))
            }), "video_start"))
          }({
            YS: "string" === typeof kk ? kk : null,
            dS: "string" === typeof Ck ? Ck : null
          })
        }
      })), (0, fk.g)(Uk.Wc.NewUiRequest, (kk => {
        const ek = (0, Hk.j)(kk);
        (0, Hk.e)(ek) && "number" === typeof ek.id && (0, Hk.e)(ek.clientParameters) && function(kk, ek) {
          dk.k.Xd("newUiRequest", {
            id: kk,
            clientParameters: ek
          }, !0)
        }(ek.id, ek.clientParameters)
      })), (0, fk.g)(tk.Z, (kk => {
        const ek = (0, Hk.g)(tk.Z, kk);
        "number" === typeof ek && function(kk) {
          dk.k.Xd("removeUiRequest", kk, !0);
          const ek = JC.get(kk);
          ek && (ek.tearDownNotification(), JC.delete(kk))
        }(ek)
      })), (0, fk.e)(PC), (0, fk.g)(Uk.Wc.UiRequestPopup, (kk => {
        const ek = (0, Hk.j)(kk);
        if ((0, Hk.e)(ek) && "number" === typeof ek.id && ("string" === typeof ek.text || (0, Hk.e)(ek.text) && "string" === typeof ek.text.translationKey)) {
          const kk = ek.id;
          ! function(kk, ek, Ck, Sk) {
            const Tk = "string" === typeof ek ? {
                translationKey: ek
              } : ek,
              wk = KC.NotificationProvider.showPromptPopup({
                title: Tk.translationKey,
                textOpts: {
                  title: (0, QC.i)(Tk.params, Xk.gameBridge.latest("hiddenPlayerNames"))
                },
                confirmText: "general:yes",
                cancelText: "general:no",
                tone: Ck ? "destructive" : "default",
                unlockPointerKey: "uiRequestPopup"
              });
            JC.set(kk, wk), wk.getResult().then((ek => {
              JC.delete(kk), "notificationTornDown" !== ek && Sk(ek)
            }))
          }(kk, ek.text, !0 === ek.destructive, (ek => {
            xC.answerUiRequest({
              id: kk,
              accepted: ek
            })
          }))
        }
      })), (0, fk.g)(Uk.Wc.TopRightHelper, (kk => {
        const ek = (0, Hk.j)(kk);
        void 0 !== ek && dk.k.Xd("TopRightHelper", ek, !0)
      })), (0, fk.g)(Uk.Wc.TaskProgress, (kk => {
        const ek = (0, Hk.j)(kk);
        (0, Hk.e)(ek) && "string" === typeof ek.taskId && "number" === typeof ek.progress && iC({
          taskId: ek.taskId,
          progress: ek.progress
        })
      })))
    }
    const yC = bk.k.cK / 2,
      UC = [yC, -yC, -yC, -yC, yC, yC, -yC, yC],
      RC = [0, 0, 0];

    function lC(kk, ek, Ck) {
      for (let Xk = 0; Xk < kk.length; Xk += 2)
        if (kk[Xk] === ek && kk[Xk + 1] === Ck) return !0;
      return !1
    }
    const pC = {
      blocksStandingOn: function() {
        const kk = (0, wk.f)();
        if (null === kk) return [];
        const {
          api: ek,
          chunks: Ck,
          tables: Xk
        } = kk;
        if (!ek.readPosition(ek.localId, RC)) return [];
        const [Sk, Tk, ik] = RC, Gk = Math.ceil(Tk) - 1, Vk = [], Yk = [];
        for (let wk = 0; wk < UC.length; wk += 2) {
          const kk = Sk + UC[wk],
            ek = ik + UC[wk + 1];
          if (Number.isInteger(kk) || Number.isInteger(ek)) continue;
          const Tk = Math.floor(kk),
            dk = Math.floor(ek);
          if (lC(Yk, Tk, dk)) continue;
          const uk = Ck.Ei(Tk, Gk, dk);
          Xk.isSolidBlockId(uk) && (Yk.push(Tk, dk), Vk.push(Xk.nameOfId(uk)))
        }
        return Vk
      },
      dropAhead: function() {
        const kk = (0, wk.f)();
        return null !== kk && 0 !== (rk.u.playerFlags(kk.api.apiView, 0) & rk.Id.DropAhead)
      }
    };
    var nC = Ck(43368),
      fC = Ck(44795),
      ZC = Ck(11027),
      aC = Ck(44703);
    const qC = new Set(["replayLoad", "replaySave", "replaySaveAs", "replayTimelineZoomIn", "replayTimelineZoomOut"]),
      bC = new Set(["replaySkipBack", "replaySkipForward", "replaySpeedUp", "replaySpeedDown", "replayRecordKeyframe"]);

    function rC() {
      const kk = new Set;
      return {
        add: ek => (kk.add(ek), () => {
          kk.delete(ek)
        }),
        fire() {
          for (const ek of kk) ek()
        }
      }
    }
    const MC = Object.freeze([]);

    function jC(kk, ek) {
      let Ck, {
        rereads: Xk,
        followLocalId: Sk
      } = ek;
      const wk = () => (Ck = (0, uk.i)(Ck, kk()), Ck);
      return {
        current: wk,
        watch(kk) {
          const ek = (0, nk.e)((ek => {
            Xk(ek) && kk(wk())
          }));
          if (!Sk) return ek;
          let Ck = (0, pk.f)();
          const ik = (0, Tk.w)((() => {
            const ek = (0, pk.f)();
            ek !== Ck && (Ck = ek, kk(wk()))
          }));
          return () => {
            ek(), ik()
          }
        }
      }
    }
    const LC = {
        players: jC((function() {
          const kk = nk.g.ids(),
            ek = {};
          for (const Tk of kk) {
            var Ck, Xk, Sk;
            ek[Tk] = {
              name: null !== (Ck = nk.g.getName(Tk)) && void 0 !== Ck ? Ck : null,
              ranks: null !== (Xk = nk.g.getSetting(Tk, "ranks")) && void 0 !== Xk ? Xk : MC,
              cosmetics: null !== (Sk = (0, nk.k)(Tk)) && void 0 !== Sk ? Sk : null
            }
          }
          return {
            ids: kk,
            byId: ek,
            localId: (0, pk.f)()
          }
        }), {
          rereads: kk => "roster" !== kk.kind || kk.members || kk.settings.has("ranks"),
          followLocalId: !0
        }),
        lobbyLeaderboardRows: jC((function() {
          const kk = {};
          for (const Sk of nk.g.ids()) {
            var ek, Ck, Xk;
            kk[Sk] = {
              colour: null !== (ek = nk.g.getSetting(Sk, "colorInLobbyLeaderboard")) && void 0 !== ek ? ek : null,
              values: null !== (Ck = nk.g.getSetting(Sk, "lobbyLeaderboardValues")) && void 0 !== Ck ? Ck : null,
              tags: null !== (Xk = nk.g.getSetting(Sk, "lobbyLeaderboardTags")) && void 0 !== Xk ? Xk : null
            }
          }
          return kk
        }), {
          rereads: function(kk) {
            if ("roster" !== kk.kind) return "reset" === kk.kind;
            const {
              members: ek,
              settings: Ck
            } = kk;
            return ek || Ck.has("colorInLobbyLeaderboard") || Ck.has("lobbyLeaderboardValues") || Ck.has("lobbyLeaderboardTags")
          },
          followLocalId: !1
        })
      },
      zC = {
        cosmeticsUpdated: {
          watch: kk => (0, nk.e)((ek => {
            if ("cosmetics" !== ek.kind) return;
            const Ck = (0, pk.f)();
            kk(ek.updates.map((kk => {
              let {
                eS: ek,
                CS: Xk,
                XS: Sk
              } = kk;
              return {
                local: ek === Ck,
                CS: Xk,
                XS: Sk
              }
            })))
          }))
        }
      };
    var hC = Ck(6394),
      DC = Ck(2501),
      EC = Ck(1227),
      sC = Ck(44922);
    let IC = !1,
      tC = null;
    var WC = Ck(40139),
      HC = Ck(43198);
    const vC = {
      setShopOpen(kk) {
        var ek;
        null === (ek = (0, wk.f)()) || void 0 === ek || ek.send(Wk.c.ShopMenuChanged, (0, Wk.M)(kk))
      },
      buyShopItem(kk) {
        var ek;
        let {
          categoryKey: Ck,
          itemKey: Xk,
          userInput: Sk
        } = kk;
        null === (ek = (0, wk.f)()) || void 0 === ek || ek.send(Wk.c.ItemBought, {
          categoryKey: Ck,
          itemKey: Xk,
          shopVersion: Vk.c.get("_shopVersion"),
          userInput: Sk
        })
      },
      saveBedwarsQuickBuy(kk) {
        var ek;
        let {
          pins: Ck
        } = kk;
        null === (ek = (0, wk.f)()) || void 0 === ek || ek.clientApi.sendMessageToServer(WC.d, {
          bedwarsQuickBuyPins: Ck
        })
      },
      setLobbyPromoShown(kk) {
        var ek;
        null === (ek = (0, wk.f)()) || void 0 === ek || ek.clientApi.sendMessageToServer(HC.k, {
          shown: kk
        })
      }
    };
    let mC = !1;
    var OC = Ck(8398);
    const gC = qe.x.LookFrozen | qe.x.ClicksSuppressed;

    function NC(kk, ek) {
      var Ck;
      null !== (Ck = (0, wk.f)()) && void 0 !== Ck && Ck.send(kk, ek) || console.warn(`[bloxd-wasm-client] message ${kk} not sent: no live game or the core's command ring is full`)
    }(0, fk.g)(tk.lb, (kk => {
      const ek = (0, Hk.g)(tk.lb, kk);
      void 0 !== ek && dk.k.Xd("setDiscordReportKey", ek)
    }));
    const BC = {
      ignorePlayer(kk) {
        NC(Wk.c.IgnoreUser, (0, Wk.A)({
          Pw: kk
        }))
      },
      reportPlayer(kk) {
        let {
          playerId: ek,
          chatMsgId: Ck,
          contextChatMsgIds: Xk,
          policy: Sk,
          details: Tk
        } = kk;
        NC(Wk.c.UserReport, (0, Wk.Z)({
          Wi: ek,
          Hi: Ck,
          policy: Sk,
          zi: Tk,
          mi: Xk
        }))
      },
      reportWorldCodeChat(kk) {
        let {
          chatMsgId: ek,
          policy: Ck,
          details: Xk
        } = kk;
        NC(Wk.c.UserReport, (0, Wk.Z)({
          Wi: "",
          Hi: ek,
          policy: Ck,
          zi: Xk,
          mi: []
        }))
      },
      requestDiscordReportKey(kk) {
        NC(Wk.c.ReqDiscordReportKey, (0, Wk.H)(kk))
      },
      reportLobbyOrGame(kk) {
        let {
          target: ek,
          policy: Ck,
          details: Xk
        } = kk;
        "customGame" === ek ? NC(Wk.c.CustomGameReport, (0, Wk.v)({
          policy: Ck,
          zi: Xk
        })) : NC(Wk.c.LobbyReport, (0, Wk.C)({
          policy: Ck,
          zi: Xk
        }))
      },
      updateMyCosmetic(kk) {
        NC(Wk.c.UpdateMyCosmetic, (0, Wk.Y)(kk))
      },
      holdEmoteWheel(kk) {
        !kk || re ? (0, OC.h)(gC, kk ? gC : 0) : dk.k.Xd("requestEmoteWheelHoldRelease")
      }
    };
    var FC = Ck(45085),
      kX = Ck(10567);
    const eX = [0, 0, 0],
      CX = [0, 0, 0],
      XX = [0, 0, 0],
      SX = {
        blockAtViewPoint(kk) {
          let {
            x: ek,
            y: Ck
          } = kk;
          const Xk = (0, wk.f)();
          if (null === Xk || void 0 === Xk || !Xk.renderFrame.hasView) return null;
          const {
            renderFrame: Sk,
            clientApi: Tk,
            api: ik
          } = Xk;
          let Gk = 0;
          return function(kk, ek, Ck, Xk, Sk, Tk) {
            const wk = [Math.floor(ek[0]), Math.floor(ek[1]), Math.floor(ek[2])],
              ik = [0, 0, 0],
              Gk = [1 / 0, 1 / 0, 1 / 0],
              Vk = [1 / 0, 1 / 0, 1 / 0];
            for (let uk = 0; uk < 3; uk++) ik[uk] = Math.sign(Ck[uk]), 0 !== ik[uk] && (Vk[uk] = Math.abs(1 / Ck[uk]), Gk[uk] = (wk[uk] + (ik[uk] > 0 ? 1 : 0) - ek[uk]) / Ck[uk]);
            let Yk = 0,
              dk = Math.abs(Ck[0]) > Math.abs(Ck[1]) ? 0 : 1;
            for (Math.abs(Ck[2]) > Math.abs(Ck[dk]) && (dk = 2); Yk <= Xk;) {
              if (kk(wk[0], wk[1], wk[2])) return Sk[0] = wk[0], Sk[1] = wk[1], Sk[2] = wk[2], Tk[0] = 0, Tk[1] = 0, Tk[2] = 0, Tk[dk] = -ik[dk], !0;
              dk = Gk[0] < Gk[1] ? 0 : 1, Gk[2] < Gk[dk] && (dk = 2), Yk = Gk[dk], wk[dk] += ik[dk], Gk[dk] += Vk[dk]
            }
            return !1
          }(((kk, ek, Ck) => (Gk = Tk.getBlockId(kk, ek, Ck), 0 !== Gk)), Sk.cameraPosition, function(kk, ek, Ck, Xk) {
            const Sk = 2 * ek - 1,
              Tk = 1 - 2 * Ck,
              wk = kk(0) - Sk * kk(3),
              ik = kk(4) - Sk * kk(7),
              Gk = kk(8) - Sk * kk(11),
              Vk = kk(1) - Tk * kk(3),
              Yk = kk(5) - Tk * kk(7),
              dk = kk(9) - Tk * kk(11);
            Xk[0] = ik * dk - Gk * Yk, Xk[1] = Gk * Vk - wk * dk, Xk[2] = wk * Yk - ik * Vk;
            const uk = Xk[0] * kk(3) + Xk[1] * kk(7) + Xk[2] * kk(11) < 0 ? -1 : 1,
              Kk = Math.hypot(Xk[0], Xk[1], Xk[2]) * uk;
            return Xk[0] /= Kk, Xk[1] /= Kk, Xk[2] /= Kk, Xk
          }((kk => rk.u.viewProj(ik.apiView, 0, kk)), ek, Ck, eX), 128, CX, XX) ? {
            pos: [CX[0], CX[1], CX[2]],
            normal: [XX[0], XX[1], XX[2]],
            name: (0, kX.f)(Gk)
          } : null
        }
      },
      oX = {
        setBlockHighlight(kk) {
          var ek;
          null === (ek = (0, wk.f)()) || void 0 === ek || ek.setBlockHighlight(kk)
        }
      };
    var TX = Ck(2770),
      wX = Ck(44950),
      iX = Ck(44899),
      GX = Ck(45092),
      VX = Ck(2936),
      YX = Ck(931);
    const dX = {
        icon: ".EntireInventoryWrapper .InvenBodyRight .InvenItem .DrawnBlockIcon",
        fallbackRem: 4,
        asked: new Set
      },
      uX = {
        icon: ".EntireInventoryWrapper .LazyLoadedItemWrapper .InvenItem .DrawnBlockIcon",
        fallbackRem: .9 * dX.fallbackRem,
        asked: new Set
      },
      KX = 2e3,
      QX = 4;
    let JX = [],
      PX = !1,
      xX = !1,
      cX = !1;
    const AX = new Set,
      yX = [];
    let UX = 0,
      RX = null;

    function lX() {
      return PX && (0, wX.k)()
    }

    function pX() {
      let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Xk.gameBridge.latest("inventory");
      if (cX && !xX) {
        for (const Ck of kk.player) {
          var ek;
          if (null !== Ck) nX(null !== (ek = Ck.icon) && void 0 !== ek ? ek : Ck.name, dX)
        }
        for (const kk of [...rk.K, ...JX]) nX(kk, uX);
        ZX()
      }
    }

    function nX(kk, ek) {
      ek.asked.has(kk) || AX.has(kk) || ("model" === Xk.gameBridge.lookup("itemIcon", kk).kind ? (ek.asked.add(kk), yX.push({
        name: kk,
        slot: ek
      })) : AX.add(kk))
    }

    function fX(kk) {
      JX = kk, pX()
    }

    function ZX() {
      !cX || xX || null !== RX || 0 === yX.length || UX >= QX || (RX = (0, YX.h)((() => {
        RX = null;
        const kk = yX.shift();
        void 0 !== kk && cX && (UX++, async function(kk, ek) {
          var Ck, Sk;
          if (await (0, wX.q)(), !cX) return void ek.asked.delete(kk);
          if (!(0, wX.k)()) return void(xX = !0);
          const Tk = window.devicePixelRatio,
            wk = null !== (Ck = null === (Sk = document.querySelector(ek.icon)) || void 0 === Sk ? void 0 : Sk.getBoundingClientRect().width) && void 0 !== Ck ? Ck : 0,
            ik = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16,
            Gk = Math.round((wk > 0 ? wk : ek.fallbackRem * ik) * Tk);
          try {
            await Xk.gameBridge.query("blockIcon", {
              name: kk,
              size: Gk,
              lineWidth: (0, VX.c)(Tk)
            }) || ek.asked.delete(kk)
          } catch {
            ek.asked.delete(kk)
          }
        }(kk.name, kk.slot).finally((() => {
          UX--, ZX()
        })), ZX())
      }), {
        timeoutMs: KX
      }))
    }
    var aX = Ck(10558),
      qX = Ck(8647);
    const bX = "particle-",
      rX = new Set(qX.e);

    function MX(kk) {
      return rX.has(kk)
    }
    var jX = Ck(45098),
      LX = Ck(6931),
      zX = Ck(6939);
    let hX = null,
      DX = null;

    function EX(kk) {
      const ek = kk.startsWith(zX.m),
        Ck = kk.startsWith(zX.p),
        [Xk, Sk = Xk, Tk = Xk] = (ek ? kk.slice(zX.m.length) : Ck ? kk.slice(zX.p.length) : kk).split(zX.j);
      return {
        top: Xk,
        left: Sk,
        right: Tk,
        half: ek,
        pane: Ck
      }
    }

    function sX(kk) {
      const ek = null === hX ? void 0 : (0, LX.d)(kk),
        Ck = void 0 === ek ? 0 : hX.codes[ek];
      return 0 === Ck ? void 0 : hX.pool[Ck - 1]
    }
    var IX = Ck(6922),
      tX = Ck(14102);
    let WX = null,
      HX = null;

    function vX(kk) {
      var ek, Ck;
      return null !== (ek = null === (Ck = HX) || void 0 === Ck ? void 0 : Ck.drawnBlockModelIconUrl(kk)) && void 0 !== ek ? ek : null
    }
    var mX = Ck(44837),
      OX = Ck(44964);
    let gX = null,
      NX = !1,
      BX = null,
      FX = null,
      kS = null;

    function eS() {
      return gX ??= Ck.e(9).then((() => Ck(40385))).then((kk => (NX && (NX = !1, (0, TX.c)()), {
        rotated: kk.rotatedBlockTextures,
        animated: kk.animatedBlockTextures,
        layout: kk
      })), (kk => (gX = null, NX = !0, console.warn("[bloxd-wasm-client] the built block atlas did not load, so block icons with no file of their own stay blank", kk), null))), gX
    }
    async function CS() {
      if (null === BX) {
        FX ??= async function() {
          try {
            const [kk, ek] = await Promise.all([eS(), (0, mX.c)()]);
            null !== kk && (BX = new OX.c(ek, kk.layout))
          } catch (kk) {
            console.warn("[blockIcon] icons draw from texture files: the built atlas's texture names did not load", kk)
          }
        }();
        const kk = FX;
        kS ??= new Promise((ek => {
          const Ck = setTimeout(ek, 250);
          kk.then((() => {
            clearTimeout(Ck), ek()
          }))
        })), await kS
      }
      return BX
    }
    var XS = Ck(42402),
      SS = Ck(42428);
    const oS = "item:";
    let TS = null,
      wS = null,
      iS = null,
      GS = !1;

    function VS() {
      return GS || (GS = !0, (WX ??= Ck.e(3).then((() => Ck(66112))).then((kk => (HX = kk, !0)), (kk => (console.warn("Block model icons failed to load, so model blocks show their flat sprite", kk), !1))), WX).then((kk => {
        kk && (0, TX.c)()
      }))), iS ??= Promise.all([(0, IX.i)(), (DX ??= Ck.e(0).then((() => Ck(66107))).then((kk => {
        let {
          BLOCK_FACE_RUNS: ek,
          BLOCK_FACES: Ck,
          MAX_FACE_ITEM_ID: Xk
        } = kk;
        hX = {
          codes: (0, zX.B)(ek, Xk + 1),
          pool: Ck.split(zX.x).map(EX)
        }
      }), (kk => {
        throw DX = null, kk
      })), DX), (0, SS.i)(), Ck.e(291).then((() => Ck(40128)))]).then((kk => {
        let [, , ek, Ck] = kk;
        ek.followBundledTextures(), TS = ek, wS = Ck, (0, TX.c)()
      }), (kk => {
        iS = null, console.warn("[bloxd-wasm-client] the item icon tables did not load, so item icons stay blank", kk)
      })), iS
    }

    function YS(kk) {
      var ek, Ck;
      return null !== (ek = null === (Ck = (0, XS.f)()) || void 0 === Ck ? void 0 : Ck.textureUrl(kk)) && void 0 !== ek ? ek : TS.itemSpriteUrl(kk)
    }

    function dS(kk) {
      var ek, Ck;
      return null !== (ek = null === (Ck = (0, XS.f)()) || void 0 === Ck ? void 0 : Ck.textureUrl(kk)) && void 0 !== ek ? ek : null
    }

    function uS(kk) {
      var ek;
      return null !== (ek = dS(kk)) && void 0 !== ek ? ek : TS.blockTextureUrl(kk)
    }

    function KS(kk) {
      var ek;
      return null !== (ek = (0, IX.e)(kk)) && void 0 !== ek ? ek : kk
    }

    function QS(kk) {
      const ek = (0, XS.f)();
      return null !== ek && (null !== ek.textureUrl(KS(kk)) || function(kk) {
        var ek, Ck;
        return null !== (ek = null === (Ck = HX) || void 0 === Ck ? void 0 : Ck.blockModelIconModels(kk)) && void 0 !== ek ? ek : [kk]
      }(kk).some((kk => null !== ek.modelUrl(kk))))
    }

    function JS(kk) {
      return void 0 !== (0, LX.d)(kk) ? kk : /^[1-9][0-9]*$/.test(kk) ? (0, LX.g)(Number(kk)) : void 0
    }

    function PS(kk) {
      var ek;
      if (kk.startsWith(oS)) {
        var Ck;
        const ek = (0, IX.e)(kk.slice(5));
        return null !== (Ck = void 0 === ek ? null : YS(ek)) && void 0 !== Ck ? Ck : TS.notFoundUrl()
      }
      return null !== (ek = TS.particleUrl(kk)) && void 0 !== ek ? ek : TS.notFoundUrl()
    }

    function xS(kk, ek) {
      let {
        half: Ck,
        pane: Xk
      } = ek;
      return Xk ? "PaneBlock" : "StairsBlock" === kk ? kk : Ck ? "SlabBlock" : "CubeBlock"
    }
    const cS = {
        async blockIcon(kk) {
          var ek;
          let {
            name: Ck,
            size: Xk,
            lineWidth: Sk
          } = kk;
          await VS();
          const Tk = null !== (ek = JS(Ck)) && void 0 !== ek ? ek : Ck,
            wk = function(kk, ek, Ck) {
              return null !== HX && HX.hasBlockModelIcon(kk) ? HX.getBlockModelIconUrl(kk, ek, Ck) : null
            }(Tk, Xk, Sk);
          if (null !== wk) return wk;
          const ik = sX(Tk),
            Gk = (0, LX.d)(Tk),
            Vk = void 0 === Gk || null === wS ? void 0 : wS.itemTypeNameOf(Gk);
          if (null === TS || void 0 === ik) return "";
          const Yk = await CS(),
            dk = [ik.top, ik.left, ik.right].some((kk => null === uS(kk))),
            uk = dk ? await eS() : null;
          if (dk && null === uk) return "";
          const Kk = kk => {
              var ek;
              const Ck = dS(kk);
              if (null !== Ck) return Ck;
              const Xk = function(kk, ek) {
                var Ck, Xk, Sk;
                return null !== (Ck = null !== (Xk = null !== (Sk = uS(kk)) && void 0 !== Sk ? Sk : null === ek || void 0 === ek ? void 0 : ek.rotated[kk]) && void 0 !== Xk ? Xk : null === ek || void 0 === ek ? void 0 : ek.animated[kk]) && void 0 !== Ck ? Ck : TS.notFoundUrl()
              }(kk, uk);
              return null !== (ek = null === Yk || void 0 === Yk ? void 0 : Yk.cell(kk, Xk)) && void 0 !== ek ? ek : Xk
            },
            Qk = {
              top: Kk(ik.top),
              left: Kk(ik.left),
              right: Kk(ik.right),
              itemType: xS(Vk, ik)
            },
            Jk = (0, XS.e)(),
            Pk = 0 === Jk ? Tk : `${Tk}#${Jk}`;
          return (await (0, tX.e)()).drawBlockIconUrl(Pk, Xk, Sk, (() => Qk))
        }
      },
      AS = {
        itemIcon: function(kk) {
          var ek, Ck, Sk, Tk;
          if (null === TS) return VS(), Xk.DEFAULT_CLIENT_PAGE_SOURCES.lookups.itemIcon(kk);
          if (MX(kk)) return {
            kind: "icon",
            url: null !== (Ck = null !== (Sk = null === (Tk = (0, XS.f)()) || void 0 === Tk ? void 0 : Tk.textureUrl(kk)) && void 0 !== Sk ? Sk : TS.ingameIconUrl(kk)) && void 0 !== Ck ? Ck : TS.notFoundUrl()
          };
          if (kk.startsWith(bX)) return {
            kind: "icon",
            url: PS(kk.slice(9))
          };
          if (0 === (0, LX.h)()) return (0, jX.c)(), Xk.DEFAULT_CLIENT_PAGE_SOURCES.lookups.itemIcon(kk);
          const wk = null !== (ek = JS(kk)) && void 0 !== ek ? ek : kk,
            ik = (0, LX.d)(wk),
            Gk = void 0 === ik ? void 0 : wS.itemTypeNameOf(ik);
          if (void 0 !== sX(wk)) return {
            kind: "drawnBlock"
          };
          const Vk = function(kk) {
            var ek;
            return null !== (ek = YS(KS(kk))) && void 0 !== ek ? ek : TS.notFoundUrl()
          }(wk);
          if (function(kk) {
              return null !== HX && HX.hasBlockModelIcon(kk)
            }(wk) && !QS(wk)) return {
            kind: "model",
            url: Vk,
            drawn: vX(wk)
          };
          if ("Gun" === Gk) return {
            kind: "gun",
            url: Vk
          };
          if (void 0 !== ik && "GrayscaleArmour" === wS.itemTypeOf(ik) || Object.hasOwn(aX.b, wk)) {
            var Yk;
            const ek = null !== (Yk = (0, aX.d)(kk)) && void 0 !== Yk ? Yk : (0, aX.d)(wk);
            if (ek) return {
              kind: "item",
              url: Vk,
              tint: ek
            }
          }
          return {
            kind: "item",
            url: Vk
          }
        },
        hasIcon: function(kk) {
          return void 0 !== JS(kk) || MX(kk) || kk.startsWith(bX)
        },
        isItemName: function(kk) {
          return void 0 !== JS(kk)
        }
      };
    var yS = Ck(3193);
    let US = !1,
      RS = null;

    function lS() {
      dk.k.subscribe("gamePlayable", (() => {
        !async function() {
          const kk = "static/media/itemsprites.517792f38297d544.bin";
          if (void 0 === kk || US || null !== (0, yS.r)()) return;
          US = !0;
          try {
            const [ek, {
              readItemSpriteSheet: Xk
            }, {
              PacedItemSprites: Sk
            }, {
              gunzipped: Tk
            }, wk] = await Promise.all([pS(`${Ck.p}${kk}`), Ck.e(52).then((() => Ck(66123))), Ck.e(52).then((() => Ck(66126))), Ck.e(361).then((() => Ck(55323))), (0, SS.i)()]);
            RS = new Sk(Xk(await Tk(ek))), wk.answerFromItemSpriteSheet(RS), (0, Nk.j)(Nk.b.get("gameState")) || RS.resume()
          } catch (ek) {
            US = !1, console.warn("[bloxd-wasm-client] the item sprite sheet did not load (the next join fetches it again)", ek)
          }
        }()
      })), dk.k.subscribe("appManagerUpdated|gameState", (kk => {
        var ek, Ck;
        (0, Nk.j)(kk) ? null === (ek = RS) || void 0 === ek || ek.pause(): null === (Ck = RS) || void 0 === Ck || Ck.resume()
      }))
    }
    async function pS(kk) {
      const ek = await fetch(kk);
      if (!ek.ok) throw new Error(`HTTP ${ek.status}`);
      return new Uint8Array(await ek.arrayBuffer())
    }

    function nS() {
      (0, Xk.installPageSources)({
        commands: {
          ...Xk.DEFAULT_CLIENT_PAGE_SOURCES.commands,
          setChunkAddDistance: iX.o,
          prewarmCreativeIcons: fX
        },
        queries: cS,
        lookups: {
          ...Xk.DEFAULT_CLIENT_PAGE_SOURCES.lookups,
          ...AS,
          hU: iX.g,
          drawCallStats: GX.j,
          iconsDrawAhead: lX
        }
      }), (0, TX.c)(), VS(), (0, te.isWebKit)() || (0, wX.q)(), PX || (PX = !0, dk.k.subscribe("gameJoined", (() => {
        var kk;
        cX = !1, null === (kk = RX) || void 0 === kk || kk(), RX = null;
        for (const {
            name: ek,
            slot: Ck
          }
          of yX.splice(0)) Ck.asked.delete(ek)
      })), dk.k.subscribe("gamePlayable", (() => {
        cX = !0, pX()
      })), Xk.gameBridge.subscribe("inventory", pX), Xk.gameBridge.subscribe("itemIconsVersion", (() => {
        AX.clear(), pX()
      }))), lS()
    }
    var fS = Ck(422),
      ZS = Ck(45102);

    function aS(kk) {
      return kk.map(Math.floor).join(" ")
    }

    function qS(kk) {
      return null === kk.amount || 1 === kk.amount ? kk.name : `${kk.amount} ${kk.name}`
    }
    var bS = Ck(44712);

    function rS(kk) {
      var ek, Ck, Xk;
      if (!kk) return bS.h;
      const Sk = kk.playerFeet();
      if (!Sk) return "The player isn't in the world yet, so nothing in it can be seen.";
      const {
        slots: Tk,
        heldSlot: wk
      } = kk.inventory();
      return function(kk) {
        const ek = [];
        null !== kk.game && ek.push(`Game: ${kk.game}.`);
        const Ck = null === kk.health ? "" : `, health ${Math.round(kk.health)}${null===kk.maxHealth?"":` of ${Math.round(kk.maxHealth)}`}`;
        ek.push(`The player (the creator) stands at ${aS(kk.position)}${Ck}, ${kk.creative?"in":"not in"} creative mode.`);
        const Xk = kk.slots[kk.heldSlot];
        ek.push(Xk ? `Holding (slot ${kk.heldSlot}): ${qS(Xk)}.` : `Holding nothing (slot ${kk.heldSlot} is empty).`);
        const Sk = kk.slots.flatMap(((kk, ek) => kk ? [`slot ${ek}: ${qS(kk)}`] : []));
        ek.push(Sk.length > 0 ? `Inventory: ${Sk.join(", ")}.` : "Inventory: empty.");
        const Tk = ek => Math.hypot(ek.position[0] - kk.position[0], ek.position[1] - kk.position[1], ek.position[2] - kk.position[2]),
          wk = [...kk.nearby].sort(((kk, ek) => Tk(kk) - Tk(ek)));
        if (0 === wk.length) ek.push("No other players or mobs are near enough to see.");
        else {
          ek.push("Near them, nearest first:");
          for (const kk of wk.slice(0, 20)) {
            const Ck = "player" === kk.kind ? `player "${kk.name||"?"}"` : kk.name && kk.name !== kk.kind ? `${kk.kind} "${kk.name}"` : kk.kind,
              Xk = Math.round(Tk(kk));
            ek.push(`- ${Ck} at ${aS(kk.position)}, ${Xk} block${1===Xk?"":"s"} away`)
          }
          wk.length > 20 && ek.push(`- and ${wk.length-20} more further away`)
        }
        return kk.droppedItems > 0 && ek.push(`${kk.droppedItems} dropped item${1===kk.droppedItems?" is":"s are"} on the ground nearby.`), ek.join("\n")
      }({
        game: null !== (ek = (0, Oe.c)().gameNameWithVariation) && void 0 !== ek ? ek : null,
        position: Sk,
        health: null !== (Ck = Vk.c.get("_health")) && void 0 !== Ck ? Ck : null,
        maxHealth: null !== (Xk = Vk.c.get("_totalMaxHealth")) && void 0 !== Xk ? Xk : null,
        creative: !0 === Vk.c.get("creative"),
        heldSlot: wk,
        slots: Tk,
        nearby: kk.nearby(),
        droppedItems: kk.droppedItems()
      })
    }

    function MS(kk) {
      if (null === kk || void 0 === kk || !kk.isCoreRunning) return null;
      const {
        api: ek,
        chunks: Ck,
        items: Xk,
        tables: Sk
      } = kk;
      return {
        playerFeet() {
          const kk = ek.Fy(ek.localId);
          return null !== kk && void 0 !== kk && kk.every(Number.isFinite) ? kk : null
        },
        chunkBlocks: kk => Ck.isLoaded(kk[0], kk[1], kk[2]) ? (kk, ek, Xk) => Ck.Ei(kk, ek, Xk) : null,
        blockName: kk => Sk.nameOfId(kk),
        inventory: () => ({
          slots: Xk.playerItems().map((kk => kk ? {
            name: kk.name,
            amount: kk.amount
          } : null)),
          heldSlot: Xk.selectedSlot
        }),
        nearby() {
          const Ck = [];
          for (let Sk = 0; Sk < ek.idStr.length; Sk++) {
            var Xk;
            const Tk = ek.idStr[Sk],
              wk = ek.serverIds[Sk],
              ik = ek.kinds[Sk];
            if (null === Tk || ek.isLocal(wk) || ik >>> rk.e !== rk.q.Lifeform) continue;
            const Gk = ek.Fy(wk),
              Vk = fS.i[ik & rk.g];
            Gk && void 0 !== Vk && Ck.push({
              kind: "Player" === Vk ? "player" : Vk,
              name: null !== (Xk = kk.clientApi.getEntityName(Tk)) && void 0 !== Xk ? Xk : null,
              position: Gk
            })
          }
          return Ck
        },
        droppedItems() {
          let kk = 0;
          for (let Ck = 0; Ck < ek.idStr.length; Ck++) null !== ek.idStr[Ck] && ek.kinds[Ck] >>> rk.e === rk.q.Item && kk++;
          return kk
        }
      }
    }
    const jS = {
        worldCodeAiChunk: kk => Promise.resolve(function(kk, ek) {
          if (!kk) return bS.d;
          const Ck = kk.playerFeet();
          if (!Ck) return "The player isn't in the world yet, so no blocks can be seen.";
          const Xk = bk.k.Jd,
            Sk = (0, ZS.g)(null !== ek && void 0 !== ek ? ek : Ck, Xk),
            Tk = kk.chunkBlocks(Sk);
          return Tk ? (0, ZS.e)(Sk, Xk, ((ek, Ck, Xk) => {
            const Sk = Tk(ek, Ck, Xk);
            return 0 === Sk ? null : kk.blockName(Sk).split("|")[0]
          }), Ck) : `The chunk from ${Sk.join(" ")} isn't loaded: only chunks near the player are. The player's feet are at ${Ck.map(Math.floor).join(" ")}.`
        }(MS((0, wk.f)()), kk)),
        worldCodeAiGameState: () => Promise.resolve(rS(MS((0, wk.f)())))
      },
      LS = function(kk) {
        const ek = rC(),
          Xk = rC(),
          Sk = new Set,
          Tk = new Set,
          wk = () => {
            var ek, Ck;
            return null !== (ek = null === (Ck = kk.runtime()) || void 0 === Ck ? void 0 : Ck.currentViewer) && void 0 !== ek ? ek : null
          };
        let ik = null,
          Gk = null;
        const Vk = (kk, ek) => ({
            current: kk,
            watch(Ck) {
              let Xk = kk();
              return ek.add((() => {
                const ek = kk();
                ek !== Xk && (Xk = ek, Ck(ek))
              }))
            }
          }),
          Yk = kk => ({
            watch: ek => (kk.add(ek), () => {
              kk.delete(ek)
            })
          }),
          Kk = kk => {
            const ek = wk(),
              Ck = null === ek || void 0 === ek ? void 0 : ek.view;
            ek && Ck && ek.seek(Math.max(0, Math.min(Ck.totalTicks - 1, Ck.pd + kk * Rk.ne)))
          },
          Qk = {
            replay: Vk((() => {
              var kk;
              const ek = wk(),
                Ck = null !== (kk = null === ek || void 0 === ek ? void 0 : ek.view) && void 0 !== kk ? kk : null;
              return null === ek || null === Ck || Ck.state === Rk.Rd.None ? (ik = null, null) : (ik = (0, uk.i)(ik, {
                id: ek.id,
                pd: Ck.pd,
                totalTicks: Ck.totalTicks,
                sd: Rk.ne,
                playing: Ck.state === Rk.Rd.Playing,
                speed: Ck.speed,
                cameraMode: Ck.cameraMode,
                freecam: "freecam" === Ck.cameraMode
              }), ik)
            }), ek),
            replayEdits: Vk((() => {
              var kk;
              const ek = wk(),
                Ck = null !== (kk = null === ek || void 0 === ek ? void 0 : ek.view) && void 0 !== kk ? kk : null;
              return null === ek || null === Ck || Ck.state === Rk.Rd.None ? (Gk = null, null) : (Gk = (0, uk.i)(Gk, {
                cameraKeyframes: [...ek.keyframes],
                playbackMark: Ck.mark,
                fileName: ek.fileName,
                unsavedChanges: ek.unsavedChanges,
                suggestSaveAs: ek.suggestSaveAs
              }), Gk)
            }), ek),
            replayRecorder: Vk((() => {
              var ek, Ck;
              return null !== (ek = null === (Ck = kk.runtime()) || void 0 === Ck ? void 0 : Ck.recorder.current) && void 0 !== ek ? ek : aC.d.states.replayRecorder.current()
            }), Xk),
            replayVideoExporting: {
              current: fC.b,
              watch: kk => (0, dk.l)("replayViewer|videoExportChanged", (() => {
                kk((0, fC.b)())
              }))
            }
          },
          Jk = {
            replayUiActionRequested: Yk(Tk),
            replayViewerRequested: Yk(Sk)
          },
          Pk = kk => {
            for (const ek of Sk) ek(kk)
          },
          xk = () => {
            var Xk;
            !0 === (null === (Xk = wk()) || void 0 === Xk ? void 0 : Xk.isOpen) && Promise.all([Ck.e(139), Ck.e(94)]).then((() => Ck(66095))).then((Ck => {
              let {
                startWasmReplayVideoExport: Xk
              } = Ck;
              return Xk({
                viewer: wk,
                canvas: () => {
                  var ek, Ck;
                  return null !== (ek = null === (Ck = kk.canvas) || void 0 === Ck ? void 0 : Ck.call(kk)) && void 0 !== ek ? ek : null
                },
                watchViewer: ek.add,
                requestViewer: Pk
              })
            }), (kk => {
              console.error("Couldn't load the video export", kk), KC.NotificationProvider.showAlertPopup({
                title: "Video export failed",
                subtitle: "Check your connection, then try again."
              })
            })).catch((kk => {
              console.error("The video export failed", kk)
            }))
          },
          ck = {
            replayAction(kk) {
              if ((0, fC.b)()) return;
              const ek = wk();
              switch (kk) {
                case "replaySkipBack":
                  Kk(-1);
                  break;
                case "replaySkipForward":
                  Kk(1);
                  break;
                case "replaySpeedUp":
                case "replaySpeedDown":
                  null !== ek && void 0 !== ek && ek.view && ek.setSpeed((0, nC.i)(ek.view.speed, "replaySpeedUp" === kk ? "up" : "down"));
                  break;
                case "replayRecordKeyframe":
                  null === ek || void 0 === ek || ek.addKeyframe()
              }
            },
            setReplayPlaying(kk) {
              var ek, Ck;
              (0, fC.b)() || (kk ? null === (ek = wk()) || void 0 === ek || ek.play() : null === (Ck = wk()) || void 0 === Ck || Ck.pause())
            },
            seekReplay(kk) {
              var ek;
              let {
                pd: Ck,
                ignorePlaybackMark: Xk
              } = kk;
              null === (ek = wk()) || void 0 === ek || ek.seek(Ck, null !== Xk && void 0 !== Xk && Xk)
            },
            setReplayCameraMode(kk) {
              var ek;
              null === (ek = wk()) || void 0 === ek || ek.setCameraMode(kk)
            },
            syncReplayCameraMode() {},
            setReplayCameraKeyframe(kk) {
              var ek;
              null === (ek = wk()) || void 0 === ek || ek.setKeyframe(kk)
            },
            moveReplayCameraKeyframe(kk) {
              var ek;
              let {
                from: Ck,
                to: Xk
              } = kk;
              null === (ek = wk()) || void 0 === ek || ek.moveKeyframe(Ck, Xk)
            },
            deleteReplayCameraKeyframes(kk) {
              var ek;
              let {
                start: Ck,
                end: Xk
              } = kk;
              null === (ek = wk()) || void 0 === ek || ek.deleteKeyframes(Ck, Xk)
            },
            setReplayPlaybackMark(kk) {
              var ek;
              null === (ek = wk()) || void 0 === ek || ek.setMark(kk)
            },
            playReplayFromStart() {
              var kk;
              null === (kk = wk()) || void 0 === kk || kk.playFromStart()
            },
            cropReplay(kk) {
              var ek, Ck;
              let {
                start: Xk,
                end: Sk
              } = kk;
              return !(0, fC.b)() && (null !== (ek = null === (Ck = wk()) || void 0 === Ck ? void 0 : Ck.crop(Xk, Sk)) && void 0 !== ek && ek)
            },
            holdReplayForShaderPackFailure(kk) {
              const ek = wk();
              ek && (ek.holdForShaderPackFailure(), function(kk) {
                Ck.e(166).then((() => Ck(42894))).then((ek => {
                  let {
                    shaderPackPage: Ck
                  } = ek;
                  Ck.block(kk)
                })).catch((kk => {
                  console.warn("[bloxd-wasm-client] the shader pack could not be blocked", kk)
                }))
              }(kk))
            },
            exportReplayVideo() {
              xk()
            },
            toggleRecording() {
              var ek;
              null === (ek = kk.runtime()) || void 0 === ek || ek.recorder.toggleRecording()
            },
            saveClip() {
              var ek;
              null === (ek = kk.runtime()) || void 0 === ek || ek.recorder.saveClip()
            },
            setRecorderPrefs(ek) {
              var Ck;
              let {
                clipping: Xk,
                clipSeconds: Sk
              } = ek;
              null === (Ck = kk.runtime()) || void 0 === Ck || Ck.recorder.setPrefs(Xk, Sk)
            },
            setReplayViewerOpen(ek) {
              var Ck;
              (0, fe.d)(ek) && (null === (Ck = kk.runtime()) || void 0 === Ck || Ck.recorder.viewerShown(ek))
            },
            recordFlyingMiddleText(ek) {
              var Ck;
              let {
                content: Xk,
                TX: Sk,
                angle: Tk,
                wX: wk
              } = ek;
              null === (Ck = kk.runtime()) || void 0 === Ck || Ck.recorder.recordFlyingText(JSON.stringify(Xk), Sk, Tk, wk)
            },
            dragReplayCamera(ek) {
              var Ck;
              let {
                dx: Xk,
                dy: Sk
              } = ek;
              null === (Ck = kk.freecam()) || void 0 === Ck || Ck.drag(Xk, Sk)
            },
            moveReplayFreecam(ek) {
              var Ck;
              null === (Ck = kk.freecam()) || void 0 === Ck || Ck.move(ek)
            },
            holdReplayFreecamVertical(ek) {
              var Ck;
              let {
                action: Xk,
                held: Sk
              } = ek;
              null === (Ck = kk.freecam()) || void 0 === Ck || Ck.holdVertical(Xk, Sk)
            }
          },
          Ak = kk => {
            var ek;
            const Ck = wk(),
              Xk = null !== (ek = null === Ck || void 0 === Ck ? void 0 : Ck.view) && void 0 !== ek ? ek : null;
            qC.has(kk) ? (kk => {
              for (const ek of Tk) ek(kk)
            })(kk) : bC.has(kk) ? ck.replayAction(kk) : "replayPlayPause" === kk ? Ck && Xk && Xk.state !== Rk.Rd.None && ck.setReplayPlaying(Xk.state !== Rk.Rd.Playing) : "replayChangeCameraMode" === kk ? null === Ck || void 0 === Ck || Ck.cycleCameraMode() : "replayExit" === kk ? !0 === (null === Ck || void 0 === Ck ? void 0 : Ck.inPlayback) && (0, Oe.j)((0, ZC.h)()) : "replayExportVideo" === kk && xk()
          };
        let yk = !1;
        return {
          states: Qk,
          events: Jk,
          commands: ck,
          lookups: {
            replayCamera() {
              var ek, Ck, Xk;
              return !0 !== (null === (ek = wk()) || void 0 === ek ? void 0 : ek.isOpen) ? null : null !== (Ck = null === (Xk = kk.cameraView) || void 0 === Xk ? void 0 : Xk.call(kk)) && void 0 !== Ck ? Ck : null
            },
            leaveGameReloadsPage() {
              var kk;
              return !0 === (null === (kk = wk()) || void 0 === kk ? void 0 : kk.inPlayback)
            }
          },
          feed: {
            viewerChanged: () => {
              var kk;
              const Ck = !0 === (null === (kk = wk()) || void 0 === kk ? void 0 : kk.inPlayback);
              Ck !== yk && (yk = Ck, dk.k.Xd("connectedGameChanged")), ek.fire()
            },
            recorderChanged: Xk.fire,
            keyDown: kk => {
              var ek;
              switch (kk) {
                case "recordGame":
                  return void ck.toggleRecording();
                case "recordClip":
                  return void((0, fe.b)() || ck.saveClip())
              }(0, fC.b)() || ("replayViewerOpen" !== kk ? kk.startsWith("replay") && ((0, fe.b)() || !0 === (null === (ek = wk()) || void 0 === ek ? void 0 : ek.inPlayback)) && Ak(kk) : Pk("toggle"))
            }
          }
        }
      }({
        runtime: Sk.l,
        cameraView: () => {
          var kk;
          const ek = null === (kk = (0, wk.f)()) || void 0 === kk ? void 0 : kk.renderFrame;
          if (!ek) return null;
          const [Ck, Xk, Sk] = ek.cameraPosition, [Tk, ik, Gk] = ek.cameraDirection;
          return {
            position: [Ck, Xk, Sk],
            direction: [Tk, ik, Gk]
          }
        },
        canvas: () => {
          var kk, ek, Ck;
          return null !== (kk = null === (ek = (Ck = (0, Tk.K)()).canvas) || void 0 === ek ? void 0 : ek.call(Ck)) && void 0 !== kk ? kk : null
        },
        freecam: Sk.k
      }),
      zS = {
        states: {
          ...ce,
          ...le.j,
          ...LS.states,
          ...LC,
          ...ke
        },
        events: {
          ...Ae,
          ...Zk,
          ...le.d,
          ...Dk.b,
          ...FC.e,
          ...LS.events,
          ...zC,
          ...hk.i
        },
        commands: {
          ...zk,
          ...Ue,
          ...qk,
          ...le.b,
          ...xC,
          ...BC,
          ...hk.e,
          ...Be,
          ...LS.commands,
          ...vC,
          ...ee,
          ...oX,
          ...pe
        },
        queries: {
          ...le.g,
          ...jS
        },
        lookups: {
          ...Re,
          ...mk,
          ...FC.f,
          ...LS.lookups,
          ...Lk,
          ...pC,
          ...SX,
          ...Ce
        }
      };

    function hS() {
      (0, ik.d)(fk.k), (0, Sk.o)(LS.feed), (0, Dk.d)(), AC(), mC || (mC = !0, (0, fk.g)(tk.r, (kk => {
        const ek = (0, Hk.g)(tk.r, kk);
        (0, Hk.e)(ek) && dk.k.Xd("showShopFromServer", {
          toggle: ek.Vk,
          Yk: ek.Yk
        }, !0)
      })), (0, fk.g)(Uk.Wc.OverShopInfo, (kk => {
        const ek = (0, Hk.j)(kk);
        (0, Hk.e)(ek) && dk.k.Xd("overShopInfo", ek.info, !0)
      })), (0, fk.g)(Uk.Wc.ShowShopTutorial, (() => {
        dk.k.Xd("showShopTutorial", null, !0)
      }))), IC || (IC = !0, (0, fk.d)((() => {
        var kk;
        (0, hC.resetLeaveEvents)(), null === (kk = tC) || void 0 === kk || kk(), tC = (0, fk.b)() ? (0, EC.n)(fk.b) : null, (0, fk.b)() || dk.k.FQ()
      })), (0, fk.g)(Uk.Wc.SetCookie, (kk => {
        const ek = (0, Hk.j)(kk),
          Ck = (0, Oe.c)().gameNameWithVariation;
        (0, Hk.e)(ek) && "string" === typeof ek.key && null !== Ck && (0, DC.setCookie)(Ck, ek.key, ek.value)
      })), (0, fk.g)(Uk.Wc.LeaveValues, (kk => {
        const ek = (0, Hk.j)(kk);
        if ((0, Hk.e)(ek) && "string" === typeof ek.leaveEventType) {
          const {
            leaveEventType: kk,
            category: Ck,
            subCategory: Xk,
            value: Sk
          } = ek;
          (0, hC.updateLeaveValue)({
            leaveEventType: kk,
            category: Ck,
            subCategory: Xk,
            value: Sk
          })
        }
      })), (0, fk.g)(Uk.Wc.CustomAnalyticsEvent, (kk => {
        const ek = (0, Hk.j)(kk);
        if ((0, Hk.e)(ek) && "string" === typeof ek.cat1) {
          const {
            cat1: kk,
            cat2: Ck,
            cat3: Xk,
            value: Sk
          } = ek;
          (0, hC.logCustomAnalyticsEvent)({
            cat1: kk,
            cat2: Ck,
            cat3: Xk,
            value: Sk
          })
        }
      })), (0, fk.g)(Uk.Wc.ProgressionEvent, (kk => {
        const ek = (0, Hk.j)(kk);
        if ((0, Hk.e)(ek)) {
          const {
            type: kk,
            location1: Ck,
            location2: Xk,
            location3: Sk,
            score: Tk
          } = ek;
          (0, hC.logProgressionEvent)({
            type: kk,
            location1: Ck,
            location2: Xk,
            location3: Sk,
            score: Tk
          })
        }
      })), (0, fk.g)(Uk.Wc.ResourceEvent, (kk => {
        const ek = (0, Hk.j)(kk);
        if ((0, Hk.e)(ek)) {
          const {
            type: kk,
            resourceType: Ck,
            amount: Xk,
            category: Sk,
            itemName: Tk
          } = ek;
          (0, hC.logResourceEvent)({
            type: kk,
            resourceType: Ck,
            amount: Xk,
            category: Sk,
            itemName: Tk
          })
        }
      })), (0, fk.g)(Uk.Wc.LeaderboardResponse, (kk => {
        const ek = (0, Hk.j)(kk);
        if ((0, Hk.e)(ek)) {
          const {
            category: kk,
            timeframe: Ck,
            seeTop: Xk,
            data: Sk
          } = ek;
          dk.k.Xd("leaderboardResponse", {
            category: kk,
            timeframe: Ck,
            seeTop: Xk,
            data: Sk
          })
        }
      })), (0, fk.g)(tk.y, (kk => {
        const ek = (0, Hk.g)(tk.y, kk);
        "string" === typeof ek && (0, sC.d)(kk.conn, ek)
      })), (0, fk.g)(tk.C, (kk => {
        const ek = (0, Hk.g)(tk.C, kk);
        "string" === typeof ek && console.error(`[logErrorToConsole]: ${ek}`)
      }))), gk(), (0, FC.c)(), Ne || (Ne = !0, (0, fk.g)(tk.i, (kk => {
        const ek = (0, Hk.g)(tk.i, kk);
        void 0 !== ek && (0, ge.w)(ek)
      }))), wC(), Ee(), oe || (oe = !0, (0, Tk.v)(Te)), Xk.gameBridge.attach(zS), nS()
    }
  },
  42428: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => wk,
      i: () => ik
    });
    var Xk = Ck(42431);
    let Sk = null,
      Tk = null;

    function wk() {
      return Sk ??= Ck.e(87).then((() => Ck(45330))).catch((kk => {
        throw Sk = null, kk
      })), Sk
    }

    function ik() {
      return Tk ??= Promise.all([wk(), (0, Xk.f)()]).then((kk => {
        let [ek] = kk;
        return ek
      }), (kk => {
        throw Tk = null, kk
      })), Tk
    }
  },
  10558: (kk, ek, Ck) => {
    function Xk(kk) {
      let ek = Tk[kk];
      const Ck = kk.split(" ");
      if (Ck.splice(Ck.length - 2, 2), Ck.length > 0) {
        const kk = Ck.join(" "),
          Xk = Sk[kk];
        Xk && (ek = Xk)
      }
      return ek
    }
    Ck.d(ek, {
      b: () => Tk,
      d: () => Xk
    });
    const Sk = {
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
      Tk = {
        "Wood Helmet": [163, 120, 69],
        "Wood Chestplate": [163, 120, 69],
        "Wood Leggings": [163, 120, 69],
        "Wood Boots": [163, 120, 69],
        "Wood Gauntlets": [163, 120, 69]
      }
  },
  43198: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => wk,
      e: () => Sk,
      g: () => Tk,
      k: () => ik,
      m: () => Gk
    });
    var Xk = Ck(758);
    const Sk = "Plugin|LobbyPromo|Offer",
      Tk = "Plugin|LobbyPromo|Open",
      wk = "Plugin|LobbyPromo|Close",
      ik = "lobbyPromoShown";

    function Gk(kk) {
      if (null === kk || "object" !== typeof kk) return null;
      const ek = kk.pack;
      return (0, Xk.C)(ek) ? {
        pack: ek
      } : null
    }
  },
  10709: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => Xk
    });
    const Xk = {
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
  40139: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => Xk,
      h: () => Sk
    });
    const Xk = "bedwarsQuickBuy",
      Sk = ["damage", "protection", "generator"]
  },
  8647: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => Xk
    });
    const Xk = ["Damage", "Damage Reduction", "Speed", "VoidJump", "Fist", "Frozen", "Hydrated", "Invisible", "Jump Boost", "Poisoned", "Slowness", "Weakness", "Health Regen", "Healing Pulse", "Haste", "Double Jump", "Heat Resistance", "Gliding", "Boating", "Obsidian Boating", "Riding", "Bunny Hop", "FallDamage", "Feather Falling", "Thief", "X-Ray Vision", "Mining Yield", "Brain Rot", "Rested Damage", "Rested Haste", "Rested Speed", "Rested Farming Yield", "Rested Aura", "Blindness", "Pickpocketer", "Lifesteal", "Bounciness", "Air Walk", "Wall Climbing", "Thorns", "Poopy", "Glowing", "Night Vision", "Irradiated", "Draugr Knight Head", "Draugr Warper Head", "Magma Golem Head", "Mystery Fish", "Damage Enchantment", "Critical Damage Enchantment", "Attack Speed Enchantment", "Protection Enchantment", "Health Enchantment", "Health Regen Enchantment", "Stomp Damage Enchantment", "Knockback Resist Enchantment", "Arrow Speed Enchantment", "Arrow Damage Enchantment", "Quick Charge Enchantment", "Break Speed Enchantment", "Momentum Enchantment", "Mining Yield Enchantment", "Farming Yield Enchantment", "Mining Aura Enchantment", "Digging Aura Enchantment", "Lumber Aura Enchantment", "Farming Aura Enchantment", "Vertical Knockback Enchantment", "Horizontal Knockback Enchantment", "Firecracker Cooldown Enchantment", "Firecracker Boost Enchantment", "Gliding Speed Enchantment", "Self Yield", "Friends", "Riding Speed", "Feed Aura", "Double Poop", "Mob Slayer", "Rainbow Wool", "Pack Leader", "Max Health", "Poison Claws", "Mob Yield", "Antlers Bonus", "Health", "HealthShield", "Cross", "Friendship", "Dotted Friendship", "Hunger", "Empty Hunger", "Pixelated Heart", "Question Mark", "Trader Black", "Trader Blue", "Trader Piggy"]
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);