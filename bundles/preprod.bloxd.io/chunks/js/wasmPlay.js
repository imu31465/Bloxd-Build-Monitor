export const id = 91;
export const ids = [90, 91];
export const modules = {
  43395: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => dk,
      g: () => wk,
      h: () => uk,
      j: () => Yk,
      k: () => Vk,
      n: () => Gk
    });
    var Xk = Ck(62),
      Sk = Ck(931);
    const Tk = {
      frame: kk => {
        const ek = requestAnimationFrame((() => {
          kk()
        }));
        return () => {
          cancelAnimationFrame(ek)
        }
      },
      afterFrame: kk => {
        const ek = setTimeout(kk, 0);
        return () => {
          clearTimeout(ek)
        }
      },
      hidden: () => "hidden" === document.visibilityState
    };
    class wk {
      constructor() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Sk.h,
          ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Tk,
          Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {};
        this.idle = kk, this.page = ek, this.onHiddenMount = Ck, this.waiting = [], this.cancelIdle = null, this.cancelFrame = null, this.cancelAfterFrame = null, this.starvedFrames = 0, this.starvedFramesToMount = 4, this.shown = !1, this.allMounted = [], this.finishing = !1
      }
      request(kk) {
        let ek = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.shown ? (kk(), () => {}) : (ek ? this.waiting.unshift(kk) : this.waiting.push(kk), this.schedule(), () => {
          const ek = this.waiting.indexOf(kk);
          ek >= 0 && (this.waiting.splice(ek, 1), this.settle())
        })
      }
      show() {
        this.shown = !0, this.allMounted.length = 0, this.mountWhile((() => !0))
      }
      finish(kk) {
        this.finishing = !0, this.allMounted.length = 0;
        const ek = () => {
          this.mountWhile((() => this.page.hidden())), this.shown || 0 === this.waiting.length ? kk() : (this.mountForTask((() => !this.shown)), this.page.afterFrame(ek))
        };
        this.shown || 0 === this.waiting.length || this.page.hidden() ? ek() : this.page.afterFrame(ek)
      }
      whenAllMounted(kk) {
        return this.shown || this.finishing ? () => {} : 0 === this.waiting.length ? (kk(), () => {}) : (this.allMounted.push(kk), () => {
          const ek = this.allMounted.indexOf(kk);
          ek >= 0 && this.allMounted.splice(ek, 1)
        })
      }
      hurry() {
        1 !== this.starvedFramesToMount && (this.starvedFramesToMount = 1, this.schedule())
      }
      mountForTask() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => !0;
        const ek = performance.now();
        for (; this.waiting.length > 0 && kk() && (this.mountNext(), !(performance.now() - ek >= 30)););
      }
      mountWhile(kk) {
        for (; this.waiting.length > 0 && kk();) this.mountNext()
      }
      schedule() {
        0 !== this.waiting.length && (this.cancelIdle ??= this.idle((kk => {
          this.cancelIdle = null, this.mountForTask((() => kk.timeRemaining() >= 8)), this.schedule()
        })), this.cancelFrame ??= this.page.frame((() => {
          this.cancelFrame = null, this.starvedFrames++, this.starvedFrames >= this.starvedFramesToMount && (this.cancelAfterFrame ??= this.page.afterFrame((() => {
            this.cancelAfterFrame = null, this.mountForTask(), this.schedule()
          }))), this.schedule()
        })))
      }
      mountNext() {
        this.starvedFrames = 0;
        const kk = this.waiting.shift(),
          ek = !this.shown,
          Ck = performance.now();
        try {
          kk()
        } finally {
          ek && this.onHiddenMount(performance.now() - Ck), this.settle()
        }
      }
      settle() {
        if (0 === this.waiting.length) {
          this.stop();
          for (const kk of this.allMounted.splice(0)) kk()
        }
      }
      stop() {
        var kk, ek, Ck;
        null === (kk = this.cancelIdle) || void 0 === kk || kk.call(this), this.cancelIdle = null, null === (ek = this.cancelFrame) || void 0 === ek || ek.call(this), this.cancelFrame = null, null === (Ck = this.cancelAfterFrame) || void 0 === Ck || Ck.call(this), this.cancelAfterFrame = null
      }
    }
    let ik = null;

    function Gk(kk) {
      return ik = kk, () => {
        ik === kk && (ik = null)
      }
    }

    function Vk() {
      var kk;
      null === (kk = ik) || void 0 === kk || kk.hurry()
    }

    function Yk(kk) {
      null !== ik ? ik.finish(kk) : kk()
    }
    const dk = (0, Xk.createContext)(null);

    function uk(kk) {
      let {
        children: ek,
        first: Ck = !1
      } = kk;
      const Sk = (0, Xk.useContext)(dk),
        [Tk, wk] = (0, Xk.useState)(null === Sk);
      return (0, Xk.useEffect)((() => {
        if (!Tk && null !== Sk) return Sk.request((() => {
          wk(!0)
        }), Ck)
      }), [Ck, Tk, Sk]), Tk ? (0, Xk.createElement)(Xk.Fragment, null, ek) : null
    }
  },
  39980: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => dk,
      h: () => uk,
      j: () => Yk,
      k: () => Qk
    });
    var Xk = Ck(62),
      Sk = Ck(6262),
      Tk = Ck(21),
      wk = Ck(2756),
      ik = Ck(1797),
      Gk = Ck(1843),
      Vk = Ck(1994);

    function Yk() {
      const [kk, ek] = (0, Xk.useState)(ik.w);
      return (0, Xk.useEffect)((() => {
        const kk = () => {
          ek((0, ik.w)())
        };
        return kk(), (0, Gk.e)(kk)
      }), []), kk
    }

    function dk() {
      return null === (0, ik.w)() && Tk.b.get("clientEscMenuOptions").showChat
    }

    function uk() {
      return (0, Tk.r)(["clientEscMenuOptions"]), Yk(), dk()
    }

    function Kk(kk) {
      wk.gameBridge.send("setServerCookie", {
        key: Sk.c,
        value: String(kk)
      })
    }

    function Qk() {
      const kk = !uk();
      (0, Xk.useEffect)((() => {
        Kk(kk)
      }), [kk]), (0, Vk.h)("gameConnectionResumed", (() => {
        Kk(kk)
      }))
    }
  },
  8325: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => Yk
    });
    var Xk = Ck(21),
      Sk = Ck(26),
      Tk = Ck(1627),
      wk = Ck(2417);
    const ik = 3e4,
      Gk = 1e3;

    function Vk() {
      return "visible" === document.visibilityState && "inGame" === Xk.b.get("gameState") && (0, Tk.q)()
    }

    function Yk(kk, ek) {
      (0, wk.r)() || function(kk, ek, Ck) {
        let Xk = 0;
        const Sk = setInterval((() => {
          ek() && (Xk += Gk, Xk >= kk && (clearInterval(Sk), Ck()))
        }), Gk)
      }(ik, Vk, (() => {
        ek().then((() => {
          kk(`saved for the player after ${ik/1e3} s of play`), (0, wk.G)(), Sk.k.Xd("chat", {
            content: [{
              str: "Saved a debug file to your downloads: please send it to us with a screenshot of the game.",
              style: {
                color: "#ffd84a"
              }
            }]
          })
        }))
      }))
    }
  },
  13772: (kk, ek, Ck) => {
    function Xk(kk, ek) {
      return 0 === kk.length ? 0 : kk[Math.min(kk.length - 1, Math.floor(ek * kk.length))]
    }

    function Sk(kk) {
      return kk.toFixed(1)
    }
    Ck.d(ek, {
      c: () => Sk,
      d: () => Xk
    })
  },
  42794: (kk, ek, Ck) => {
    Ck.r(ek), Ck.d(ek, {
      LOOK_DEBUG_HEADER: () => dk,
      endLookDebugTake: () => ck,
      saveLookCapture: () => Ak,
      startLookDebug: () => xk
    });
    var Xk = Ck(8612),
      Sk = Ck(2417),
      Tk = Ck(2713);
    const wk = new Map(Object.entries(Xk.M).map((kk => {
      let [ek, Ck] = kk;
      return [Ck, ek]
    })));

    function ik(kk) {
      return (0, Tk.r)(kk).toFixed(1)
    }

    function Gk(kk, ek) {
      return `camera set by ${wk.get(kk[ek+1])}: heading ${`${ik(kk[ek+2])} -> ${ik(kk[ek+4])}`} deg, pitch ${`${ik(kk[ek+3])} -> ${ik(kk[ek+5])}`} deg, at ${kk[ek].toFixed(1)} ms`
    }
    var Vk = Ck(42797),
      Yk = Ck(1239);
    const dk = 2;

    function uk(kk) {
      return Number.isFinite(kk) ? String(Math.round(10 * kk) / 10) : String(kk)
    }

    function Kk(kk) {
      return Number.isFinite(kk) ? kk.toFixed(1) : String(kk)
    }
    class Qk {
      constructor() {
        this.frames = 0, this.looked = 0, this.idle = 0, this.vI = 0, this.pastLimit = 0, this.lockSkips = 0, this.xK = 0, this.lost = 0, this.dropped = 0, this.longFrames = 0, this.dtMin = 1 / 0, this.dtMax = 0, this.dtSum = 0, this.raw = [0, 0], this.rawFrames = 0, this.turned = [0, 0], this.peakRate = 0, this.events = 0, this.eventMax = 0, this.bigEvents = 0, this.cameraSets = 0, this.cameraSetsLost = 0, this.menuFrames = 0, this.frozenFrames = 0, this.locklessFrames = 0, this.unpointedDrops = 0, this.menuDrops = 0, this.frozenDrops = 0, this.pointers = new Map, this.pointerMoves = 0, this.outliers = 0, this.eventLines = 0, this.suppressed = 0
      }
      moved() {
        return this.events > 0 || 0 !== this.raw[0] || 0 !== this.raw[1] || this.lockSkips > 0 || this.vI > 0 || this.dropped > 0 || this.cameraSets > 0
      }
      unlooked() {
        return this.locklessFrames > 0 && this.pointerMoves >= 2 && 0 === this.rawFrames
      }
      inputWorthLogging() {
        return this.locklessFrames > 0 || this.unpointedDrops > 0 || this.menuDrops > 0 || this.frozenDrops > 0
      }
      hasEvent() {
        return this.vI > 0 || this.pastLimit > 0 || this.bigEvents > 0 || this.dropped > 0 || this.cameraSets > 0
      }
    }
    class Jk {
      constructor() {
        var kk = this;
        this.topicOn = (0, Sk.n)("look"), this.remote = (0, Sk.r)(), this.tally = new Qk, this.takes = null, this.started = !1, this.unlookedAtMs = -1 / 0, this.record = function(ek) {
          let Ck = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
          if (Vk.q.step(ek, Ck), !kk.topicOn) return;
          const Xk = ek[Ck],
            Sk = ek[Ck + 1],
            Tk = ek[Ck + 2],
            wk = ek[Ck + 3],
            ik = ek[Ck + 4],
            Gk = ek[Ck + 5],
            Yk = ek[Ck + 6],
            dk = ek[Ck + 7],
            Qk = ek[Ck + 8],
            Jk = ek[Ck + 9],
            Pk = kk.tally;
          switch (Pk.frames++, Pk.menuFrames += ek[Ck + 10], Pk.frozenFrames += ek[Ck + 11], Pk.locklessFrames += ek[Ck + 12], Pk.unpointedDrops += ek[Ck + 13], Pk.menuDrops += ek[Ck + 14], Pk.frozenDrops += ek[Ck + 15], Yk) {
            case Vk.m.idle:
              return void Pk.idle++;
            case Vk.m.xK:
              return void Pk.xK++;
            case Vk.m.mI:
              return Pk.lockSkips++, void(0 === Tk && 0 === wk || kk.outlier(`lock skip dropped raw (${uk(Tk)}, ${uk(wk)}) at ${Kk(Xk)} ms`))
          }
          Pk.looked++, Number.isFinite(Sk) && (Pk.dtMin = Math.min(Pk.dtMin, Sk), Pk.dtMax = Math.max(Pk.dtMax, Sk), Pk.dtSum += Sk, Sk > 0 && (Pk.peakRate = Math.max(Pk.peakRate, Math.hypot(ik, Gk) / Sk))), Pk.raw[0] += Tk, Pk.raw[1] += wk, 0 === Tk && 0 === wk || Pk.rawFrames++, Pk.turned[0] += ik, Pk.turned[1] += Gk;
          const xk = Math.abs(Tk) > Jk || Math.abs(wk) > Jk,
            ck = `raw (${uk(Tk)}, ${uk(wk)}) over ${Kk(Sk)} ms, limit ${uk(Jk)}, filter v (${dk.toFixed(3)}, ${Qk.toFixed(3)}) px/ms, at ${Kk(Xk)} ms`;
          Yk === Vk.m.vI ? (Pk.vI++, kk.outlier(`spike put right: ${ck} -> turned (${uk(ik)}, ${uk(Gk)})`)) : xk ? (Pk.pastLimit++, kk.outlier(`kept past limit: ${ck}`)) : Sk > 50 && (Pk.longFrames++, kk.remote || kk.outlier(`long frame: ${ck}, turned in full`))
        }, this.pointerType = "none", this.pointerMoved = !1, this.onPointer = kk => {
          this.pointerType = kk.pointerType, this.pointerMoved = "pointermove" === kk.type
        }, this.onMouseMove = kk => {
          var ek;
          const Ck = null !== document.pointerLockElement;
          if (Vk.q.mouseMove(kk, Ck), !this.topicOn) return;
          const Xk = this.tally,
            {
              movementX: Sk,
              movementY: Tk
            } = kk;
          Xk.events++, Xk.pointers.set(this.pointerType, (null !== (ek = Xk.pointers.get(this.pointerType)) && void 0 !== ek ? ek : 0) + 1);
          const wk = Math.max(Math.abs(Sk), Math.abs(Tk));
          Xk.eventMax = Math.max(Xk.eventMax, wk), wk > 0 && ("touch" !== this.pointerType || this.pointerMoved) && Xk.pointerMoves++, wk >= 200 && (Xk.bigEvents++, this.eventOutlier(`big mousemove (${Sk}, ${Tk}) at ${Kk(kk.timeStamp)} ms, lock ${Ck?"held":"free"}`))
        }, this.onLockChange = () => {
          const kk = document.pointerLockElement;
          kk ? Vk.q.lockGained() : Vk.q.change(Vk.e.lockLost), this.topicOn && (0, Sk.i)("look", `pointer lock ${kk?`gained (${kk.tagName.toLowerCase()})`:"lost"} at ${Kk(performance.now())} ms`)
        }, this.onLockError = () => {
          Vk.q.change(Vk.e.lockError), this.topicOn && (0, Sk.i)("look", `pointer lock request failed at ${Kk(performance.now())} ms`)
        }, this.onVisibility = () => {
          Vk.q.change("hidden" === document.visibilityState ? Vk.e.hidden : Vk.e.visible), this.topicOn && (0, Sk.i)("look", `page ${document.visibilityState} at ${Kk(performance.now())} ms`)
        }, this.onFocus = () => {
          Vk.q.change(Vk.e.focus)
        }, this.onBlur = () => {
          Vk.q.change(Vk.e.blur)
        }, this.flush = () => {
          if (this.takeRecords(), !this.topicOn) return;
          const kk = this.tally;
          if (this.tally = new Qk, !kk.moved()) return;
          if (this.remote && !kk.hasEvent()) {
            const ek = performance.now();
            if (!kk.unlooked() || ek - this.unlookedAtMs < 1e4) return;
            this.unlookedAtMs = ek
          }
          const ek = kk.looked > 0 ? kk.dtSum / kk.looked : NaN,
            Ck = [`${kk.frames} frames (${kk.looked} looked, ${kk.idle} idle${"wasm"===Vk.q.client?`, ${kk.xK} carried`:""})`, `dt avg ${Kk(ek)} min ${Kk(kk.dtMin)} max ${Kk(kk.dtMax)}, ${kk.longFrames} long`, `${kk.events} mousemoves (max ${uk(kk.eventMax)} px, ${kk.bigEvents} big)`, `raw (${uk(kk.raw[0])}, ${uk(kk.raw[1])}) turned (${uk(kk.turned[0])}, ${uk(kk.turned[1])})`, `peak ${kk.peakRate.toFixed(2)} px/ms`, `put right ${kk.vI}, past limit ${kk.pastLimit}, lock skips ${kk.lockSkips}`, "lock " + (document.pointerLockElement ? "held" : "free")];
          kk.dropped > 0 && Ck.push(`${kk.dropped} doubled spike copies dropped`), kk.cameraSets > 0 && Ck.push(`${kk.cameraSets} camera sets`), kk.cameraSetsLost > 0 && Ck.push(`${kk.cameraSetsLost} camera set records lost`), kk.lost > 0 && Ck.push(`${kk.lost} records lost`), kk.suppressed > 0 && Ck.push(`${kk.suppressed} outlier lines not shown`), (0, Sk.i)("look", `1s: ${Ck.join("; ")}`);
          const Xk = [];
          kk.events > 0 && Xk.push(`moves by pointer: ${Array.from(kk.pointers,(kk=>{let[ek,Ck]=kk;return`${ek} ${Ck}`})).join(", ")}`), "wasm" === Vk.q.client && Xk.push(`menu ${kk.menuFrames}, frozen ${kk.frozenFrames}, lockless ${kk.locklessFrames} frames`, `moves dropped: unpointed ${kk.unpointedDrops}, menu ${kk.menuDrops}, frozen ${kk.frozenDrops}`), Xk.length > 0 && (!this.remote || kk.inputWorthLogging()) && (0, Sk.i)("look", `1s input: ${Xk.join("; ")}`)
        }
      }
      start(kk, ek) {
        if (Vk.q.start(kk, null !== document.pointerLockElement), this.takes = ek, this.topicOn) {
          const {
            screen: ek
          } = window;
          (0, Sk.i)("look", `start: ${kk} client, dpr ${window.devicePixelRatio}, screen ${ek.width}x${ek.height}, pointer lock ${document.pointerLockElement?"held":"free"}`)
        }
        if (!this.started) {
          if (this.started = !0, (0, Yk.e)("mousemove", this.onMouseMove), window.addEventListener("focus", this.onFocus), window.addEventListener("blur", this.onBlur), document.addEventListener("pointerlockchange", this.onLockChange), document.addEventListener("pointerlockerror", this.onLockError), document.addEventListener("visibilitychange", this.onVisibility), setInterval(this.flush, 1e3), this.topicOn)
            for (const kk of ["pointermove", "pointerdown", "pointerup"]) window.addEventListener(kk, this.onPointer, {
              capture: !0,
              passive: !0
            });
          this.topicOn && !this.remote && (0, Sk.g)("look", (() => Vk.q.dumpText()))
        }
      }
      outlier(kk) {
        const ek = this.tally;
        ek.outliers >= 20 ? ek.suppressed++ : (ek.outliers++, (0, Sk.i)("look", kk))
      }
      eventOutlier(kk) {
        const ek = this.tally;
        ek.eventLines >= 10 ? ek.suppressed++ : (ek.eventLines++, (0, Sk.i)("look", kk))
      }
      takeRecords() {
        if (null === this.takes) return;
        const kk = this.takes.look();
        if (kk.length >= dk) {
          this.counted(Vk.e.stepsLost, kk[0]), this.counted(Vk.e.droppedCopies, kk[1]);
          for (let ek = dk; ek + Vk.g <= kk.length; ek += Vk.g) this.record(kk, ek)
        }
        const ek = this.takes.cameraSets();
        if (ek.length >= Xk.x) {
          this.counted(Vk.e.cameraSetsLost, ek[0]);
          for (let kk = Xk.x; kk + Xk.B <= ek.length; kk += Xk.B) Vk.q.cameraSet(ek, kk), this.topicOn && (this.tally.cameraSets++, this.outlier(Gk(ek, kk)))
        }
      }
      counted(kk, ek) {
        if (0 === ek) return;
        if (Vk.q.change(kk, ek), !this.topicOn) return;
        const Ck = this.tally;
        kk === Vk.e.droppedCopies ? Ck.dropped += ek : kk === Vk.e.stepsLost ? Ck.lost += ek : Ck.cameraSetsLost += ek
      }
      endTake() {
        this.takeRecords(), this.takes = null
      }
    }
    let Pk = null;

    function xk(kk) {
      let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      return Pk ??= new Jk, Pk.start(kk, ek), Pk.record
    }

    function ck() {
      var kk;
      null === (kk = Pk) || void 0 === kk || kk.endTake()
    }
    async function Ak(kk) {
      var ek;
      null === (ek = Pk) || void 0 === ek || ek.takeRecords();
      const {
        clientHintsRead: Xk,
        debugDeviceLines: Sk
      } = await Ck.e(38).then((() => Ck(14312)));
      await Xk, Vk.q.save({
        ...kk,
        device: Sk()
      })
    }
  },
  39924: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => Xk
    });
    const Xk = new Set(["chunkBorders"])
  },
  43151: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => Sk,
      h: () => Xk
    });
    const Xk = 3,
      Sk = {
        recording: !1,
        clipping: !1,
        hasClipBuffer: !1,
        seconds: 0
      }
  },
  40195: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => Tk,
      e: () => Vk
    });
    var Xk = Ck(2116),
      Sk = Ck(5027);

    function Tk(kk) {
      var ek;
      return {
        ...Sk.d.store,
        yaw: Sk.d.store.yaw + (null !== (ek = Xk.b[kk].previewYaw) && void 0 !== ek ? ek : 0)
      }
    }

    function wk(kk, ek) {
      kk instanceof Promise ? kk.then(ek).catch((kk => {
        console.error("Couldn't open the preview", kk)
      })) : ek(kk)
    }
    class ik {
      constructor(kk) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, wk(kk, (kk => {
          this.closed ? kk.close() : (this.opened = kk, null !== this.size && kk.resize(this.size.width, this.size.height), null !== this.view && kk.show(this.view))
        }))
      }
      show(kk) {
        var ek;
        this.view = kk, null === (ek = this.opened) || void 0 === ek || ek.show(kk)
      }
      resize(kk, ek) {
        var Ck;
        this.size = {
          width: kk,
          height: ek
        }, null === (Ck = this.opened) || void 0 === Ck || Ck.resize(kk, ek)
      }
      close() {
        var kk;
        this.closed = !0, null === (kk = this.opened) || void 0 === kk || kk.close(), this.opened = null
      }
    }
    class Gk {
      constructor(kk) {
        this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.sceneShown = !1, this.closed = !1, this.ready = Promise.resolve(kk).then((kk => kk.ready)), wk(kk, (kk => {
          if (this.closed) kk.close();
          else {
            this.opened = kk, null !== this.size && kk.resize(...this.size);
            for (const [ek, Ck] of this.cosmetics) kk.setCosmetic(ek, Ck);
            null !== this.armour && kk.setArmour(this.armour), this.still && kk.setStill(!0), this.sceneShown && kk.showScene(!0), this.parked && kk.setParked(!0)
          }
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var kk, ek;
        return null !== (kk = null === (ek = this.opened) || void 0 === ek ? void 0 : ek.isReady()) && void 0 !== kk && kk
      }
      setCosmetic(kk, ek) {
        var Ck;
        this.cosmetics.set(kk, ek), null === (Ck = this.opened) || void 0 === Ck || Ck.setCosmetic(kk, ek)
      }
      setNametag(kk) {
        var ek;
        null === (ek = this.opened) || void 0 === ek || ek.setNametag(kk)
      }
      playEmote(kk) {
        var ek;
        null === (ek = this.opened) || void 0 === ek || ek.playEmote(kk)
      }
      setArmour(kk) {
        var ek;
        this.armour = kk, null === (ek = this.opened) || void 0 === ek || ek.setArmour(kk)
      }
      showScene(kk) {
        var ek;
        this.sceneShown = kk, null === (ek = this.opened) || void 0 === ek || ek.showScene(kk)
      }
      setParked(kk) {
        var ek;
        this.parked = kk, null === (ek = this.opened) || void 0 === ek || ek.setParked(kk)
      }
      setStill(kk) {
        var ek;
        this.still = kk, null === (ek = this.opened) || void 0 === ek || ek.setStill(kk)
      }
      setOrbit(kk) {
        var ek;
        null === (ek = this.opened) || void 0 === ek || ek.setOrbit(kk)
      }
      resetCamera() {
        var kk;
        null === (kk = this.opened) || void 0 === kk || kk.resetCamera()
      }
      setZoom(kk) {
        var ek;
        null === (ek = this.opened) || void 0 === ek || ek.setZoom(kk)
      }
      async untilDrawn(kk) {
        var ek;
        await this.ready, await (null === (ek = this.opened) || void 0 === ek ? void 0 : ek.untilDrawn(kk))
      }
      async untilShown() {
        var kk, ek;
        await this.ready, await (null === (kk = this.opened) || void 0 === kk || null === (ek = kk.untilShown) || void 0 === ek ? void 0 : ek.call(kk))
      }
      lastShown() {
        var kk, ek;
        return null !== (kk = null === (ek = this.opened) || void 0 === ek ? void 0 : ek.lastShown()) && void 0 !== kk ? kk : null
      }
      drawWaitState() {
        var kk, ek, Ck;
        return null === this.opened ? {
          opened: "false"
        } : null !== (kk = null === (ek = (Ck = this.opened).drawWaitState) || void 0 === ek ? void 0 : ek.call(Ck)) && void 0 !== kk ? kk : {}
      }
      cantDraw() {
        var kk, ek, Ck;
        return null !== (kk = null === (ek = this.opened) || void 0 === ek || null === (Ck = ek.cantDraw) || void 0 === Ck ? void 0 : Ck.call(ek)) && void 0 !== kk && kk
      }
      resize() {
        for (var kk, ek = arguments.length, Ck = new Array(ek), Xk = 0; Xk < ek; Xk++) Ck[Xk] = arguments[Xk];
        this.size = Ck, null === (kk = this.opened) || void 0 === kk || kk.resize(...Ck)
      }
      close() {
        var kk;
        this.closed = !0, null === (kk = this.opened) || void 0 === kk || kk.close(), this.opened = null
      }
    }
    const Vk = new class {
      constructor() {
        this.host = null, this.makeDefault = null
      }
      setHost(kk) {
        this.host = kk
      }
      setDefaultHost(kk) {
        this.makeDefault = kk
      }
      hostNow() {
        return this.current()
      }
      current() {
        if (null === this.host) {
          if (null === this.makeDefault) throw new Error("no preview host");
          this.host = this.makeDefault()
        }
        return this.host
      }
      openMob(kk) {
        return new ik(this.current().openMob(kk))
      }
      openPet(kk) {
        return new ik(this.current().openPet(kk))
      }
      openMobLineup(kk) {
        return new ik(this.current().openMobLineup(kk))
      }
      client() {
        return this.current().client
      }
      openCharacter(kk, ek) {
        return new Gk(this.current().openCharacter(kk, ek))
      }
    }
  },
  44803: (kk, ek, Ck) => {
    Ck.r(ek), Ck.d(ek, {
      reportLowDroppedToClassic: () => Kk,
      reportShaderPackCouldntRun: () => dk,
      reportShaderPackFailedInGame: () => uk,
      reportShaderPackSession: () => Qk
    });
    var Xk = Ck(417),
      Sk = Ck(891),
      Tk = Ck(2053),
      wk = Ck(2534),
      ik = Ck(2058),
      Gk = Ck(42911),
      Vk = Ck(1227),
      Yk = Ck(42894);

    function dk(kk) {
      (0, wk.reportClientError)("matchmake_failed", kk, Xk.k[Xk.k.SHADER_PACK])
    }

    function uk() {
      dk("shaderPack:failedToCompile"), Yk.shaderPackPage.loadActivePreset().then((async kk => {
        if (null !== kk && void 0 !== kk && kk.presetCopy) {
          const {
            turnOffFailedPreset: ek
          } = await Ck.e(202).then((() => Ck(11193)));
          await ek(kk.presetCopy)
        } else if (null !== kk && void 0 !== kk && kk.fromTestArm) {
          const {
            noteShaderPackPresetV2LowFailed: kk
          } = await Promise.resolve().then((() => Ck(6468)));
          kk()
        }
      })).catch((kk => {
        console.error("Failed to turn off the shader pack preset", kk)
      }))
    }

    function Kk() {
      dk("shaderPack:lowDroppedToClassic"), Yk.shaderPackPage.loadActivePreset().then((async kk => {
        if (null !== kk && void 0 !== kk && kk.presetCopy) {
          const {
            turnOffFailedPreset: ek
          } = await Ck.e(202).then((() => Ck(11193)));
          await ek(kk.presetCopy)
        } else if (null !== kk && void 0 !== kk && kk.fromTestArm) {
          const {
            noteShaderPackPresetV2LowDroppedOnGl: kk
          } = await Promise.resolve().then((() => Ck(6468)));
          kk()
        }
      })).catch((kk => {
        console.error("Failed to turn off the Low WebGL2 dropped", kk)
      }))
    }
    async function Qk(kk, ek) {
      var Ck;
      const Xk = null === (Ck = await Yk.shaderPackPage.preload()) || void 0 === Ck ? void 0 : Ck.listing,
        wk = (0, Gk.e)();
      Xk && null !== wk && await ik.c.reportShaderPackSession(kk, {
        packId: Xk.packId,
        sourceHash: Xk.sourceHash,
        game: (0, Tk.e)(ek, Sk.E, "other"),
        playSessionId: wk,
        visitSessionId: (0, Vk.g)()
      })
    }
  },
  42969: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => Sk,
      e: () => Tk
    });
    let Xk = [];

    function Sk(kk) {
      Xk.push(kk)
    }

    function Tk() {
      for (let ek = 0; ek < Xk.length; ek++) try {
        Xk[ek]()
      } catch (kk) {
        console.error("Error in a game reset callback:", kk)
      }
      Xk = []
    }
  },
  13924: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => Gk,
      e: () => wk,
      h: () => ik,
      j: () => Tk
    });
    let Xk = Promise.resolve(),
      Sk = !1;

    function Tk(kk) {
      Xk = kk, Sk = !1;
      const ek = () => {
        Xk === kk && (Sk = !1)
      };
      kk.then(ek, ek)
    }

    function wk() {
      return Xk
    }

    function ik() {
      Sk = !0
    }

    function Gk() {
      return Sk
    }
  },
  42922: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => ik,
      h: () => wk,
      i: () => Gk,
      k: () => Vk
    });
    let Xk = 0;
    const Sk = new Set;

    function Tk() {
      for (const kk of [...Sk]) kk()
    }

    function wk(kk) {
      let ek = !0;
      Xk++, 1 === Xk && Tk();
      const Ck = () => {
        ek && (ek = !1, null === kk || void 0 === kk || kk.removeEventListener("abort", Ck), Xk--, 0 === Xk && Tk())
      };
      return null !== kk && void 0 !== kk && kk.aborted ? Ck() : null === kk || void 0 === kk || kk.addEventListener("abort", Ck, {
        once: !0
      }), Ck
    }

    function ik(kk, ek) {
      const Ck = wk(ek);
      return kk.then(Ck, Ck), kk
    }

    function Gk() {
      return Xk > 0
    }

    function Vk(kk) {
      return Sk.add(kk), () => {
        Sk.delete(kk)
      }
    }
  },
  42919: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => wk,
      f: () => Tk
    });
    var Xk = Ck(42922);
    let Sk = 0;

    function Tk(kk) {
      Sk++;
      const ek = (0, Xk.h)(),
        Ck = () => {
          ek(), Sk--
        };
      return kk.then(Ck, Ck), kk
    }

    function wk() {
      return Sk > 0
    }
  },
  42892: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => wk,
      e: () => Tk
    });
    const Xk = 2;

    function Sk(kk) {
      var ek;
      return !0 !== (null === kk || void 0 === kk ? void 0 : kk.saveData) && !/2g$/.test(null !== (ek = null === kk || void 0 === kk ? void 0 : kk.effectiveType) && void 0 !== ek ? ek : "")
    }

    function Tk() {
      return Sk(navigator.connection)
    }

    function wk(kk) {
      return function(kk, ek, Ck) {
        return void 0 !== kk && Sk(kk) && "cellular" !== kk.type && (Ck || void 0 !== ek && ek > 0 && ek <= Xk)
      }(navigator.connection, navigator.hardwareConcurrency, kk)
    }
  },
  11347: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => Tk,
      f: () => Sk
    });
    let Xk = null;

    function Sk(kk) {
      Xk = kk
    }

    function Tk(kk) {
      return null !== Xk && Xk(kk)
    }
  },
  44810: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => uk,
      h: () => Yk
    });
    var Xk = Ck(900),
      Sk = Ck(2453),
      Tk = Ck(1541),
      wk = Ck(13884);
    const ik = [250, 500, 1e3, 2e3, 1250],
      Gk = 406;

    function Vk(kk) {
      if ("object" !== typeof kk || null === kk) return !1;
      const {
        code: ek,
        message: Ck
      } = kk, Sk = Xk.e.duplicateLobbyNameError;
      return (ek === Sk.code || ek === Gk) && (Ck === Sk.text || Ck === Sk.text + Xk.r)
    }
    async function Yk(kk, ek) {
      let Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Sk.c;
      for (let Sk = 0;; Sk++) {
        let wk;
        (0, Tk.x)(ek);
        try {
          return await kk()
        } catch (Xk) {
          if (wk = ik[Sk], void 0 === wk || !Vk(Xk)) throw Xk
        }
        await Ck(wk, ek)
      }
    }
    const dk = new Set([Xk.e.duplicateLobbyNameError.code, Xk.e.lobbyCantBeCreated.code, Xk.e.roomDisposedEarlyError.code, Xk.e.roomDisposedLateError.code, Xk.e.serverRoomLimitReached.code]);

    function uk(kk) {
      if (Vk(kk)) return !0;
      const ek = (0, wk.h)(kk);
      return "number" === typeof ek && dk.has(ek)
    }
  },
  44904: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => wk
    });
    var Xk = Ck(946),
      Sk = Ck(116);
    const Tk = new Set(["mali_midgard", "powervr_rogue", "adreno_3_5"]);

    function wk() {
      return "undefined" !== typeof window && (kk = (0, Sk.isMobile)(), ek = (0, Xk.e)(), kk && null !== ek && Tk.has(ek));
      var kk, ek
    }
  },
  13877: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => Vk,
      i: () => Gk
    });
    var Xk = Ck(156);

    function Sk(kk) {
      if (!kk.startsWith("{")) return kk;
      let ek;
      try {
        ek = JSON.parse(kk)
      } catch {
        return kk
      }
      return function(kk) {
        if (null === (0, Xk.ud)(kk)) return !1;
        const {
          params: ek
        } = kk;
        return void 0 === ek || "object" === typeof ek && null !== ek && Object.values(ek).every((kk => "string" === typeof kk))
      }(ek) ? ek : kk
    }
    var Tk = Ck(1510),
      wk = Ck(1554);

    function ik(kk) {
      return (0, Tk.x)(wk.e.get().getCurrentLanguageCode(), kk.translationKey, kk.params)
    }

    function Gk(kk) {
      const ek = Sk(kk);
      return "string" === typeof ek ? ek : ik(ek)
    }

    function Vk(kk) {
      const ek = Sk(kk);
      return "string" === typeof ek ? ek : ik({
        translationKey: "moderation:kicked",
        params: {
          reason: ik(ek)
        }
      })
    }
  },
  42903: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => Zk,
      f: () => ak
    });
    var Xk = Ck(149),
      Sk = Ck(145),
      Tk = Ck(1029),
      wk = Ck(6262),
      ik = Ck(438),
      Gk = Ck(4141),
      Vk = Ck(156),
      Yk = Ck(460),
      dk = Ck(2607),
      uk = Ck(1649),
      Kk = Ck(7693),
      Qk = Ck(116),
      Jk = Ck(814),
      Pk = Ck(2501),
      xk = Ck(769),
      ck = Ck(42911),
      Ak = Ck(34),
      yk = Ck(1227),
      Uk = Ck(2265),
      Rk = Ck(1037),
      lk = Ck(42488),
      pk = Ck(1808),
      nk = Ck(39980),
      fk = Ck(2356);

    function Zk() {
      var kk, ek;
      return [...null !== (kk = navigator.languages) && void 0 !== kk ? kk : [null !== (ek = navigator.language) && void 0 !== ek ? ek : "none"], "En-Gb"]
    }

    function ak(kk, ek, Ck, ak, qk) {
      const bk = (0, Xk.k)(ek) ? (0, Xk.u)(ek) : null,
        rk = kk.isLoggedIn() && void 0 !== (0, Sk.e)(Tk.l, Jk.siteUsed) ? (0, Rk.i)() : null,
        {
          review: Mk
        } = (0, pk.c)(),
        jk = {
          cookies: (0, Pk.getAllCookiesForGameNameWithVariation)(ek),
          isMobile: (0, Qk.isMobile)(),
          isUsingCustomGameTexturePack: null !== bk && qk(bk),
          generalCookies: {
            joinDiscord: !!Ak.f.getItem("DiscordPressed"),
            newGo: Kk.e,
            ...(0, Uk.e)(kk.getMetricsCookies()),
            trafficCode: ak,
            compliance: Qk.compliance,
            [wk.c]: String(!(0, nk.e)())
          },
          browserInfo: {
            ua: window.navigator.userAgent,
            name: (0, Qk.getBrowserName)(),
            version: (0, Qk.getBrowserVersion)(),
            platform: navigator.platform,
            platformType: (0, Qk.getPlatformType)(),
            deviceType: (0, xk.c)()
          },
          isLoggedIn: kk.isLoggedIn(),
          lobbyName: Ck,
          languages: Zk(),
          version: ik.b,
          siteUsed: Jk.siteUsed,
          subsiteUsed: Jk.subsiteUsed,
          playSessionId: (0, ck.h)(ek),
          visitSessionId: (0, yk.g)(),
          clientReason: dk.l.reason,
          budgetBasis: (0, lk.f)(),
          utcOffsetMinutes: (0, Gk.e)(),
          inputClass: (0, fk.d)(),
          ...null !== uk.n && {
            diagClaim: uk.n.claimId
          },
          ...null !== rk && {
            webGpuLoss: rk
          },
          ...null !== Mk && {
            review: Mk
          }
        };
      return null !== bk && (0, Vk.sc)(bk) ? (jk.lobbyName = (0, Xk.j)(bk, (0, Xk.r)(ek), Ck), {
        roomName: `classic_${Yk.f}`,
        joinOptions: jk
      }) : {
        roomName: ek,
        joinOptions: jk
      }
    }
  },
  13770: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => Tk,
      f: () => Sk
    });
    let Xk = null;

    function Sk() {
      Xk = performance.now()
    }

    function Tk() {
      return Xk
    }
  },
  40034: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => ik,
      g: () => Tk,
      h: () => wk
    });
    var Xk = Ck(39878);
    let Sk = null;

    function Tk(kk) {
      Sk = null === kk ? null : {
        ...kk
      }
    }

    function wk(kk) {
      return null === Sk ? kk : {
        horizontal: Math.min(kk.horizontal, Sk.horizontal),
        vertical: Math.min(kk.vertical, Sk.vertical)
      }
    }

    function ik(kk) {
      const [ek, Ck] = (0, Xk.e)(kk);
      return null === Sk ? [ek, Ck] : [Math.max(kk[0], Math.min(ek, Sk.horizontal)), Math.max(kk[1], Math.min(Ck, Sk.vertical))]
    }
  },
  8602: (kk, ek, Ck) => {
    Ck.d(ek, {
      D: () => ak,
      H: () => ck,
      I: () => wk,
      K: () => ik,
      N: () => nk,
      d: () => pk,
      g: () => yk,
      k: () => bk,
      o: () => qk,
      q: () => xk,
      t: () => Rk,
      u: () => Ak,
      v: () => Uk,
      w: () => fk,
      z: () => Zk
    });
    var Xk = Ck(8607);
    const Sk = {
      lockPointer: () => !1,
      unlockPointer: () => {},
      leaveGame: () => {}
    };
    let Tk = Sk;

    function wk(kk) {
      Tk = null !== kk && void 0 !== kk ? kk : Sk
    }

    function ik() {
      return Tk
    }
    const Gk = new Set,
      Vk = new Set;
    let Yk = -1;
    const dk = new Set,
      uk = new Set;
    let Kk = 0,
      Qk = 0;
    const Jk = new Set,
      Pk = new Set;

    function xk(kk) {
      return Gk.add(kk), () => {
        Gk.delete(kk)
      }
    }

    function ck(kk, ek) {
      for (const Xk of Gk) try {
        Xk(kk)
      } catch (Ck) {
        ek(Ck)
      }
    }

    function Ak(kk) {
      return Vk.add(kk), () => {
        Vk.delete(kk)
      }
    }

    function yk(kk, ek) {
      const Ck = Yk < 0 ? 0 : kk - Yk;
      Yk = kk;
      for (const Sk of Vk) try {
        Sk(Ck)
      } catch (Xk) {
        ek(Xk)
      }
    }

    function Uk(kk) {
      return dk.add(kk), () => {
        dk.delete(kk)
      }
    }

    function Rk(kk) {
      return uk.add(kk), () => {
        uk.delete(kk)
      }
    }
    let lk = 0;

    function pk(kk) {
      lk += kk
    }

    function nk() {
      const kk = lk;
      return lk = 0, kk
    }

    function fk(kk) {
      return Jk.add(kk), () => {
        Jk.delete(kk)
      }
    }

    function Zk(kk) {
      return Pk.add(kk), () => {
        Pk.delete(kk)
      }
    }

    function ak() {
      Kk = 0, Qk = 0, Yk = -1
    }

    function qk(kk, ek) {
      if ("paced" === kk) return Qk += ek, null;
      if ("drawn" !== kk && "skipped" !== kk) return null;
      const Ck = ek + Qk;
      return Qk = 0, Ck
    }

    function bk(kk, ek, Ck, Sk) {
      const Tk = (0, Xk.d)(ek),
        wk = kk > 0 ? performance.now() : 0;
      for (let Xk = 0; Xk < kk; Xk++)
        for (const kk of Jk) try {
          kk()
        } catch (ik) {
          Sk(ik)
        }
      if (kk > 0 && pk(performance.now() - wk), null !== Ck) {
        for (const kk of dk) try {
          kk(Ck)
        } catch (ik) {
          Sk(ik)
        }
        Kk += Ck
      }
      if ("drawn" === ek) {
        const kk = Kk;
        Kk = 0;
        for (const ek of uk) try {
          ek(kk)
        } catch (ik) {
          Sk(ik)
        }
      }
      for (const Xk of Pk) try {
        Xk(kk, Tk)
      } catch (ik) {
        Sk(ik)
      }
    }
  },
  43182: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => wk,
      d: () => Tk
    });
    var Xk = Ck(42441);
    let Sk = null;

    function Tk(kk) {
      Sk = kk
    }

    function wk() {
      const kk = Sk;
      if (void 0 === (null === kk || void 0 === kk ? void 0 : kk.iN)) return null;
      if ((0, Xk.j)(kk)) return !1;
      try {
        return kk.iN()
      } catch (ek) {
        return (0, Xk.k)(kk, ek), !1
      }
    }
  },
  8623: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => Sk,
      i: () => Tk,
      m: () => wk,
      q: () => Xk,
      r: () => ik
    });
    const Xk = {
        Mouse1: 1,
        Mouse2: 2,
        Mouse3: 3,
        "Alt+Left Click": 4,
        F2: 5,
        F4: 6,
        F5: 7,
        F8: 8,
        F9: 9,
        Digit0: 10,
        Digit1: 11,
        Digit2: 12,
        Digit3: 13,
        Digit4: 14,
        Digit5: 15,
        Digit6: 16,
        Digit7: 17,
        Digit8: 18,
        Digit9: 19,
        KeyQ: 20,
        KeyW: 21,
        KeyE: 22,
        KeyR: 23,
        KeyT: 24,
        KeyY: 25,
        KeyU: 26,
        KeyI: 27,
        KeyO: 28,
        KeyP: 29,
        KeyA: 30,
        KeyS: 31,
        KeyD: 32,
        KeyF: 33,
        KeyG: 34,
        KeyH: 35,
        KeyJ: 36,
        KeyK: 37,
        KeyL: 38,
        KeyZ: 39,
        KeyX: 40,
        KeyC: 41,
        KeyV: 42,
        KeyB: 43,
        KeyN: 44,
        KeyM: 45,
        ArrowUp: 46,
        ArrowLeft: 47,
        ArrowRight: 48,
        ArrowDown: 49,
        ShiftLeft: 50,
        ShiftRight: 51,
        ControlLeft: 52,
        ControlRight: 53,
        Minus: 54,
        Equal: 55,
        BracketLeft: 56,
        BracketRight: 57,
        Tab: 58,
        Space: 59,
        CapsLock: 60,
        Backslash: 61,
        IntlBackslash: 62,
        PageUp: 63,
        PageDown: 64,
        Backquote: 65,
        Comma: 66,
        IntlRo: 67,
        IntlYen: 68,
        Period: 69,
        Quote: 70,
        Semicolon: 71,
        Slash: 72,
        AltLeft: 73,
        AltRight: 74,
        Backspace: 75,
        ContextMenu: 76,
        Enter: 77,
        MetaLeft: 78,
        MetaRight: 79,
        Convert: 80,
        KanaMode: 81,
        Lang1: 82,
        Lang2: 83,
        Lang3: 84,
        Lang4: 85,
        Lang5: 86,
        NonConvert: 87,
        Delete: 88,
        End: 89,
        Help: 90,
        Home: 91,
        Insert: 92,
        NumLock: 93,
        Numpad0: 94,
        Numpad1: 95,
        Numpad2: 96,
        Numpad3: 97,
        Numpad4: 98,
        Numpad5: 99,
        Numpad6: 100,
        Numpad7: 101,
        Numpad8: 102,
        Numpad9: 103,
        NumpadAdd: 104,
        NumpadBackspace: 105,
        NumpadClear: 106,
        NumpadClearEntry: 107,
        NumpadComma: 108,
        NumpadDecimal: 109,
        NumpadDivide: 110,
        NumpadEnter: 111,
        NumpadEqual: 112,
        NumpadHash: 113,
        NumpadMemoryAdd: 114,
        NumpadMemoryClear: 115,
        NumpadMemoryRecall: 116,
        NumpadMemoryStore: 117,
        NumpadMemorySubtract: 118,
        NumpadMultiply: 119,
        NumpadParenLeft: 120,
        NumpadParenRight: 121,
        NumpadStar: 122,
        NumpadSubtract: 123,
        Escape: 124,
        F1: 125,
        F3: 126,
        F6: 127,
        F7: 128,
        F10: 129,
        F11: 130,
        F12: 131,
        F13: 132,
        F14: 133,
        F15: 134,
        F16: 135,
        F17: 136,
        F18: 137,
        F19: 138,
        F20: 139,
        F21: 140,
        F22: 141,
        F23: 142,
        F24: 143,
        Fn: 144,
        FnLock: 145,
        PrintScreen: 146,
        ScrollLock: 147,
        Pause: 148,
        BrowserBack: 149,
        BrowserFavorites: 150,
        BrowserForward: 151,
        BrowserHome: 152,
        BrowserRefresh: 153,
        BrowserSearch: 154,
        BrowserStop: 155,
        Eject: 156,
        LaunchApp1: 157,
        LaunchApp2: 158,
        LaunchMail: 159,
        MediaPlayPause: 160,
        MediaSelect: 161,
        MediaStop: 162,
        MediaTrackNext: 163,
        MediaTrackPrevious: 164,
        Power: 165,
        Sleep: 166,
        AudioVolumeDown: 167,
        AudioVolumeMute: 168,
        AudioVolumeUp: 169,
        WakeUp: 170,
        Hyper: 171,
        Super: 172,
        Turbo: 173,
        Abort: 174,
        Resume: 175,
        Suspend: 176,
        Again: 177,
        Copy: 178,
        Cut: 179,
        Find: 180,
        Open: 181,
        Paste: 182,
        Props: 183,
        Select: 184,
        Undo: 185,
        Hiragana: 186,
        Katakana: 187,
        TouchJump: 188,
        TouchCrouch: 189,
        TouchPov: 190,
        TouchZoom: 191,
        TouchAction1: 192,
        TouchAction2: 193,
        TouchAction3: 194,
        TouchAttack: 195,
        TouchUse: 196
      },
      Sk = ["forward", "backward", "left", "right", "sprint", "jump", "crouch", "primary-fire", "alt-fire", "SpecialAction1", "SpecialAction2", "ReloadGun", "DropItem", "mid-fire", "Zoom", "SwapCameraZoom", "OpenInventory", "OpenLobbyLeaderboard", "OpenShop", "OpenCharacterCustomization", "OpenSettings", "OpenSettingsPage", "OpenInviteLink", "OpenTasksAndLeaderboard", "OpenCodeEditor", "OpenEmoteWheel", "HideUi", "ShowDebugOverlay", "HotBarSlot1", "HotBarSlot2", "HotBarSlot3", "HotBarSlot4", "HotBarSlot5", "HotBarSlot6", "HotBarSlot7", "HotBarSlot8", "HotBarSlot9", "HotBarSlot10", "toggleFreeCam", "freeCamForward", "freeCamBackward", "freeCamLeft", "freeCamRight", "freeCamUp", "freeCamDown", "recordGame", "recordClip", "replayViewerOpen", "replayPlayPause", "replaySkipBack", "replaySkipForward", "replayChangeCameraMode", "replayLoad", "replaySave", "replaySaveAs", "replayExit", "replaySpeedUp", "replaySpeedDown", "replayTimelineZoomIn", "replayTimelineZoomOut", "replayRecordKeyframe", "replayExportVideo", "AltHeld", "CtrlCrouch", "KeyYPressed", "KeyXPressed", "ToggleFullCoordinateOverlay", "TouchAction1", "TouchAction2", "TouchAction3", "TouchDig", "TouchHold", "TouchTap", "TouchInteract", "TouchBoost", "Custom0", "Custom1", "Custom2", "Custom3", "Custom4", "Custom5", "Custom6", "Custom7", "Custom8", "Custom9", "Custom10", "Custom11", "Custom12", "Custom13", "Custom14", "Custom15"],
      Tk = {
        forward: [21, 46],
        backward: [31, 49],
        left: [30, 47],
        right: [32, 48],
        sprint: [50, 51],
        jump: [59],
        crouch: [52, 41, 60, 61, 62, 53],
        "primary-fire": [1],
        "alt-fire": [3, 22],
        SpecialAction1: [23],
        SpecialAction2: [33],
        ReloadGun: [23],
        DropItem: [20],
        "mid-fire": [2, 4],
        Zoom: [42],
        SwapCameraZoom: [29, 7],
        OpenInventory: [58],
        OpenLobbyLeaderboard: [34],
        OpenShop: [43],
        OpenCharacterCustomization: [44],
        OpenSettings: [28],
        OpenSettingsPage: [],
        OpenInviteLink: [27],
        OpenTasksAndLeaderboard: [45],
        OpenCodeEditor: [8],
        OpenEmoteWheel: [39, 2],
        HideUi: [6],
        ShowDebugOverlay: [5],
        HotBarSlot1: [11],
        HotBarSlot2: [12],
        HotBarSlot3: [13],
        HotBarSlot4: [14],
        HotBarSlot5: [15],
        HotBarSlot6: [16],
        HotBarSlot7: [17],
        HotBarSlot8: [18],
        HotBarSlot9: [19],
        HotBarSlot10: [10],
        toggleFreeCam: [9],
        freeCamForward: [46],
        freeCamBackward: [49],
        freeCamLeft: [47],
        freeCamRight: [48],
        freeCamUp: [63],
        freeCamDown: [64],
        recordGame: [56],
        recordClip: [35],
        replayViewerOpen: [26],
        replayPlayPause: [42, 58],
        replaySkipBack: [20],
        replaySkipForward: [22],
        replayChangeCameraMode: [23],
        replayLoad: [38],
        replaySave: [37],
        replaySaveAs: [36],
        replayExit: [29],
        replaySpeedUp: [55],
        replaySpeedDown: [54],
        replayTimelineZoomIn: [10],
        replayTimelineZoomOut: [19],
        replayRecordKeyframe: [24],
        replayExportVideo: [40]
      },
      wk = {
        jump: [188],
        crouch: [189],
        SwapCameraZoom: [190],
        Zoom: [191],
        "primary-fire": [195],
        "alt-fire": [196]
      },
      ik = [16]
  },
  44717: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => wk,
      e: () => Tk,
      g: () => Sk
    });
    let Xk = null;

    function Sk(kk) {
      Xk = kk
    }

    function Tk(kk) {
      Xk === kk && (Xk = null)
    }

    function wk() {
      var kk;
      null === (kk = Xk) || void 0 === kk || kk()
    }
  },
  44534: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => wk
    });
    var Xk = Ck(4728),
      Sk = Ck(4737);

    function Tk() {
      document.pointerLockElement && document.exitPointerLock()
    }

    function wk() {
      let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Tk;
      (0, Sk.q)(Xk.g.PointerLock, Xk.h.Releasing, 0, 0, 0), kk()
    }
  },
  43048: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => Kk,
      h: () => uk,
      i: () => Jk,
      l: () => yk,
      o: () => dk
    });
    var Xk = Ck(21),
      Sk = Ck(4728),
      Tk = Ck(4737),
      wk = Ck(4744),
      ik = Ck(4924),
      Gk = Ck(26);
    let Vk = !1;
    const Yk = [0, 0];

    function dk(kk, ek) {
      if (Vk = 0 !== kk || 0 !== ek, (0, wk.c)() && Vk) return !1;
      const Ck = (0, Tk.q)(Sk.g.Joystick, 0, kk, ek, 0);
      return Ck && (Yk[0] = kk, Yk[1] = ek), Ck
    }

    function uk() {
      return Vk
    }
    const Kk = {
      Action1: 1,
      Action2: 2,
      Action3: 3,
      Attack: 4,
      Use: 5,
      Interact: 6,
      Boost: 7
    };

    function Qk(kk) {
      return kk.classList.contains("TouchKeyHit") && Pk() ? null : kk.firstElementChild
    }

    function Jk(kk) {
      return kk.classList.contains("TouchKeyHit") && !kk.classList.contains("CanvasZone") ? {
        whole: !Pk(),
        keyBox: null
      } : {
        whole: !1,
        keyBox: xk(Qk(kk))
      }
    }

    function Pk() {
      return document.documentElement.classList.contains(ik.l)
    }

    function xk(kk) {
      return !(kk instanceof HTMLElement) || kk.offsetWidth <= 0 || kk.offsetHeight <= 0 ? null : {
        width: kk.offsetWidth,
        height: kk.offsetHeight
      }
    }

    function ck(kk, ek) {
      const Ck = kk => Math.min(65535, Math.round(4 * kk));
      return (Ck(kk) | Ck(ek) << 16) >>> 0
    }

    function Ak(kk) {
      return {
        x: kk.left + kk.width / 2,
        y: kk.top + kk.height / 2,
        radius: Math.min(kk.width, kk.height) / 2
      }
    }
    const yk = new class {
      constructor(kk) {
        this.write = kk, this.elements = new Map, this.canvasLeft = 0, this.canvasTop = 0
      }
      set(kk, ek) {
        let Ck = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        ek ? this.elements.set(kk, {
          element: ek,
          hidden: Ck
        }) : this.elements.delete(kk), this.measureOne(kk)
      }
      measure() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
          left: this.canvasLeft,
          top: this.canvasTop
        };
        this.canvasLeft = kk.left, this.canvasTop = kk.top;
        for (const ek of this.elements.keys()) this.measureOne(ek)
      }
      hitZone(kk, ek) {
        let Ck = null,
          Xk = 1;
        for (const Sk of this.elements.keys()) {
          const Tk = this.shown(Sk);
          if (!Tk) continue;
          const {
            rect: wk,
            element: ik
          } = Tk, Gk = Ak(wk), Vk = Math.max(0, wk.width / 2 - Gk.radius), Yk = Math.max(0, wk.height / 2 - Gk.radius), dk = Math.max(0, Math.abs(kk - Gk.x) - Vk), uk = Math.max(0, Math.abs(ek - Gk.y) - Yk), Kk = ik.firstElementChild;
          let Jk = Math.hypot(dk, uk) / Gk.radius;
          const Pk = xk(Qk(ik));
          Pk && (Jk = Math.min(Jk, Math.max(2 * Math.abs(kk - Gk.x) / Pk.width, 2 * Math.abs(ek - Gk.y) / Pk.height))), Jk < Xk && (Ck = {
            code: Sk,
            element: ik,
            key: Kk,
            ...Gk
          }, Xk = Jk)
        }
        return Ck
      }
      measureOne(kk) {
        const ek = this.shown(kk);
        if (!ek) return void this.write(Sk.g.TouchZone, kk, 0, 0, 0);
        const {
          rect: Ck,
          element: Xk
        } = ek, Tk = Ak(Ck);
        this.write(Sk.g.TouchZone, kk, Tk.x - this.canvasLeft, Tk.y - this.canvasTop, ck(Ck.width, Ck.height));
        const wk = xk(Qk(Xk));
        this.write(Sk.g.TouchZone, 256 | kk, 0, 0, wk ? ck(wk.width, wk.height) : 0)
      }
      shown(kk) {
        const ek = this.elements.get(kk),
          Ck = Xk.b.get("worldPanelHud");
        if (!ek || ek.hidden || "none" === Ck) return null;
        const Sk = ek.element.getBoundingClientRect();
        return Sk.width <= 0 || Sk.height <= 0 ? null : {
          rect: Sk,
          element: ek.element
        }
      }
    }(Tk.q);
    (0, Gk.l)(ik.e, (() => {
      yk.measure()
    }))
  },
  8398: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => ik,
      f: () => wk,
      h: () => Vk
    });
    var Xk = Ck(4728),
      Sk = Ck(4737);
    const Tk = new Set(["button", "checkbox", "color", "file", "image", "radio", "range", "reset", "submit"]);

    function wk(kk) {
      return kk instanceof HTMLElement && (!!(kk.isContentEditable || kk instanceof HTMLTextAreaElement || kk instanceof HTMLSelectElement) || kk instanceof HTMLInputElement && !Tk.has(kk.type))
    }

    function ik(kk) {
      let ek = null;
      const Ck = Ck => {
          const Sk = wk(Ck);
          Sk !== ek && (ek = Sk, kk(Xk.g.UiCapture, Xk.x.Keyboard, 0, 0, Sk ? Xk.x.Keyboard : 0))
        },
        Sk = kk => {
          Ck(kk.target)
        },
        Tk = kk => {
          Ck(kk.relatedTarget)
        },
        ik = () => {
          Ck(document.activeElement)
        },
        Gk = {
          capture: !0,
          passive: !0
        };
      return document.addEventListener("focusin", Sk, Gk), document.addEventListener("focusout", Tk, Gk), document.addEventListener("keydown", ik, Gk), Ck(document.activeElement), () => {
        document.removeEventListener("focusin", Sk, Gk), document.removeEventListener("focusout", Tk, Gk), document.removeEventListener("keydown", ik, Gk)
      }
    }
    const Gk = new Map;

    function Vk(kk, ek) {
      var Ck;
      let Xk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ui";
      Gk.set(Xk, (null !== (Ck = Gk.get(Xk)) && void 0 !== Ck ? Ck : 0) & ~kk | ek & kk);
      let Tk = 0;
      for (const Sk of Gk.values()) Tk |= Sk;
      return (0, Sk.t)(kk, Tk & kk)
    }
  },
  44823: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => xk,
      c: () => ck
    });
    var Xk = Ck(44829),
      Sk = Ck(2445),
      Tk = Ck(900),
      wk = Ck(2421),
      ik = Ck(2604),
      Gk = Ck(1522),
      Vk = Ck(814),
      Yk = Ck(1420);
    async function dk(kk, ek) {
      const {
        "3PSIDMCPP": Ck
      } = await (0, Yk.postJsonWithMetricsCookiesAndJsonResponse)(`${Gk.clientSideServerUrls.indexUrl}/index/app-attestation`, ek, {
        retries: 0
      }, kk.getMetricsCookies());
      kk.setAppAttestedAuthJwt(Ck)
    }
    async function uk(kk) {
      if ("mobileAndroid" === Vk.siteUsed && await async function(kk) {
          try {
            return await dk(kk, {
              trafficCode: await kk.getTrafficCode()
            }), !0
          } catch (ek) {
            return console.log("The traffic code didn't attest the app; asking it for a token:", ek), !1
          }
        }(kk)) return !0;
      try {
        const {
          token: ek
        } = await (0, ik.c)();
        return await dk(kk, {
          appCheckToken: ek
        }), !0
      } catch (ek) {
        return ek instanceof Sk.e && "failed" === ek.code ? (console.warn("The app couldn't get an App Check token:", ek), kk.markAppAttestationTried()) : console.error("Failed to attest the app:", ek), !1
      }
    }
    async function Kk(kk, ek) {
      return function(kk) {
        return "object" === typeof kk && null !== kk && kk.code === Tk.e.VpnIp.code
      }(ek) && function(kk) {
        return wk.appBridge.supports("appCheck") && kk.isLoggedIn() && !kk.hasTriedAppAttestation()
      }(kk) && await uk(kk)
    }
    var Qk = Ck(42903),
      Jk = Ck(42433),
      Pk = Ck(42615);
    const xk = Xk.c.timeForPlayerToConnect - 1e4;
    async function ck(kk, ek, Ck, Xk) {
      let Sk;
      try {
        Sk = await kk.getTrafficCode()
      } catch (Yk) {
        throw console.error("[bloxd-wasm-client] could not get a traffic code", Yk), new Pk.t(Yk)
      }
      const {
        gameNameWithVariation: Tk,
        lobbyName: wk
      } = ek, ik = () => {
        const ek = (0, Qk.f)(kk, Tk, wk, Sk, (kk => {
          var ek;
          return null !== (ek = null === Ck || void 0 === Ck ? void 0 : Ck.isUsingCustomGameTexturePack(kk)) && void 0 !== ek && ek
        }));
        ek.joinOptions.wasmClient = !0;
        const ik = (0, Jk.R)();
        return null !== ik && (ek.joinOptions.renderBackend = ik), ek.joinOptions.joinAdHold = Xk, ek
      }, {
        roomName: Gk,
        joinOptions: Vk
      } = ik();
      return {
        endpoint: ek.endpoint,
        roomName: Gk,
        joinOptions: Vk,
        session: {
          gameNameWithVariation: Tk,
          lobbyName: wk,
          playerDbId: kk.whamm
        },
        optionsAfterRefusal: async ek => await Kk(kk, ek) ? ik().joinOptions : null
      }
    }
  },
  45035: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => Qk,
      d: () => uk,
      h: () => dk,
      l: () => Kk
    });
    var Xk = Ck(6600),
      Sk = Ck(40034),
      Tk = Ck(6584),
      wk = Ck(44899),
      ik = Ck(42661);
    let Gk = null,
      Vk = null,
      Yk = null;

    function dk(kk) {
      Gk = kk, Vk = null
    }

    function uk() {
      var kk, ek;
      return null !== (kk = null === (ek = Gk) || void 0 === ek ? void 0 : ek.footprint()) && void 0 !== kk ? kk : null
    }

    function Kk() {
      var kk;
      Gk = null, Vk = null, null === (kk = Yk) || void 0 === kk || kk.sessionStopped()
    }

    function Qk() {
      return Yk ??= new ik.d((0, Tk.f)(), {
        gc: () => {
          const kk = (0, Xk.b)();
          return null === kk ? null : {
            full30s: kk.fullGcs30s(),
            high: null !== kk.highEpisode()
          }
        },
        resetBaseline: () => {
          Vk = null
        },
        markBaseline: () => {
          Vk ??= uk()
        },
        headroomBytes: () => {
          const kk = uk();
          return null === kk || null === Vk ? null : Vk + (0, Tk.e)() - kk
        },
        sheds: () => {
          var kk, ek;
          return null !== (kk = null === (ek = Gk) || void 0 === ek ? void 0 : ek.sheds()) && void 0 !== kk ? kk : 0
        },
        reachable: Sk.h
      }, {
        now: () => performance.now(),
        after: (kk, ek) => {
          const Ck = setTimeout(ek, kk);
          return () => {
            clearTimeout(Ck)
          }
        }
      }, (() => {
        const kk = (0, wk.g)();
        null !== kk && (0, wk.o)(kk)
      }), (kk => {
        console.info(`[bloxd-wasm-client] first-play ramp: ${kk}`)
      })), Yk
    }
  },
  8881: (kk, ek, Ck) => {
    function Xk(kk, ek) {
      return wk(kk, ek)
    }

    function Sk(kk, ek) {
      return wk(Tk(kk), Tk(ek))
    }

    function Tk(kk) {
      var ek, Ck, Xk, Sk, Tk;
      return {
        textureOverrides: null !== (ek = kk.textureOverrides) && void 0 !== ek ? ek : {},
        modelOverrides: null !== (Ck = kk.modelOverrides) && void 0 !== Ck ? Ck : {},
        skyBoxes: null !== (Xk = kk.skyBoxes) && void 0 !== Xk ? Xk : {},
        customCss: null !== (Sk = kk.customCss) && void 0 !== Sk ? Sk : {
          fontFaces: [],
          classStyles: {}
        },
        animations: null !== (Tk = kk.animations) && void 0 !== Tk ? Tk : {}
      }
    }

    function wk(kk, ek) {
      if (kk === ek) return !0;
      if ("object" !== typeof kk || "object" !== typeof ek || null === kk || null === ek || Array.isArray(kk) !== Array.isArray(ek)) return !1;
      const Ck = kk,
        Xk = ek,
        Sk = Object.keys(Ck);
      return Sk.length === Object.keys(Xk).length && Sk.every((kk => Object.prototype.hasOwnProperty.call(Xk, kk) && wk(Ck[kk], Xk[kk])))
    }
    Ck.d(ek, {
      c: () => Sk,
      f: () => Xk
    })
  },
  44892: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => Rk,
      f: () => nk,
      h: () => lk,
      l: () => ck,
      p: () => xk
    });
    var Xk = Ck(10393),
      Sk = Ck(1635),
      Tk = Ck(2453),
      wk = Ck(1541),
      ik = Ck(44810),
      Gk = Ck(10385),
      Vk = Ck(42625),
      Yk = Ck(42615),
      dk = Ck(795);
    const uk = {
        "X-Requested-With": "XMLHtttpRequest"
      },
      Kk = 3,
      Qk = [500, 1500];

    function Jk(kk) {
      const ek = new URL(kk);
      return {
        secure: "https:" === ek.protocol || "wss:" === ek.protocol,
        host: ek.host,
        pathname: ek.pathname.replace(/\/+$/, ""),
        search: ek.searchParams.toString()
      }
    }

    function Pk(kk, ek, Ck) {
      const {
        secure: Xk,
        host: Sk,
        pathname: Tk,
        search: wk
      } = Jk(kk);
      return `${Xk?"https":"http"}://${Sk}${Tk}/matchmake/${ek}/${encodeURIComponent(Ck)}${wk?`?${wk}`:""}`
    }

    function xk(kk, ek) {
      var Ck;
      const Xk = null !== (Ck = ek.protocol) && void 0 !== Ck ? Ck : "ws";
      if ("ws" !== Xk) throw new Error(`seat reservation asks for the ${Xk} transport`);
      const {
        secure: Sk,
        host: Tk,
        pathname: wk,
        search: ik
      } = Jk(kk), Gk = new URLSearchParams(ik);
      Gk.append("sessionId", ek.sessionId), ek.reconnectionToken && Gk.append("reconnectionToken", ek.reconnectionToken);
      return `${Sk?"wss":"ws"}://${ek.room.publicAddress||`${Tk}${wk}`}/${ek.room.processId}/${ek.room.roomId}?${Gk.toString()}`
    }
    async function ck(kk, ek, Ck) {
      var Vk;
      let uk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const Jk = null !== (Vk = uk.sleep) && void 0 !== Vk ? Vk : Tk.c,
        xk = new wk.d(uk.signal),
        ck = new Gk.b((() => {
          (0, wk.p)(xk.controller, new Gk.e("seat"))
        })),
        {
          signal: Rk
        } = xk;
      try {
        const Tk = await (0, ik.h)((() => async function(kk, ek, Ck, Tk) {
          var ik;
          const {
            signal: Gk,
            sleep: Vk
          } = Tk, uk = Pk(kk, "joinOrCreate", ek), Jk = JSON.stringify(Ck), {
            credentials: xk,
            path: ck
          } = function(kk) {
            return (0, Xk.q)(new URL(kk).hostname) ? "no_cookies" === dk.c.seat_no_cookies_v1 ? {
              credentials: "omit",
              path: "direct_no_cookies"
            } : {
              credentials: "include",
              path: "direct"
            } : {
              credentials: "include",
              path: "other"
            }
          }(kk);
          let Rk = null;
          for (let Xk = 0; Xk < Kk; Xk++) {
            var lk;
            if (Xk > 0) await Vk(null !== (lk = Qk[Xk - 1]) && void 0 !== lk ? lk : 1500, Gk);
            let kk;
            (0, wk.x)(Gk), (0, Sk.cb)("wasm_seat_asked", performance.now(), ck);
            try {
              kk = await yk(uk, Jk, xk, Tk)
            } catch (pk) {
              (0, wk.x)(Gk), Rk = Ak(pk);
              continue
            }
            const {
              response: ek,
              answer: Ck,
              refusal: ik,
              lost: dk
            } = kk;
            if (null === dk) {
              if (null !== ik) throw Uk(ik, Ck);
              if (ek.ok && null !== Ck && fk(Ck)) return (0, Sk.cb)("wasm_seat_answered", performance.now(), ck), Ck;
              Rk = new Yk.q(`seat request answered HTTP ${ek.status}${null===Ck?" without JSON":" without a seat"}`, !1, void 0, ek.status)
            } else Rk = Ak(dk.error)
          }
          throw null !== (ik = Rk) && void 0 !== ik ? ik : new Yk.q("seat request made no attempt", !1)
        }(kk, ek, Ck, {
          ...uk,
          signal: Rk,
          sleep: Jk
        })), Rk, Jk);
        return ck.answered(), Tk
      } finally {
        ck.stop(), xk.unfollow()
      }
    }

    function Ak(kk) {
      return new Yk.q(kk instanceof Error ? kk.message : String(kk), !0, kk)
    }
    async function yk(kk, ek, Ck, Xk) {
      var Sk;
      const {
        signal: Tk
      } = Xk, ik = null !== (Sk = Xk.fetch) && void 0 !== Sk ? Sk : fetch, Gk = await ik(kk, {
        method: "POST",
        headers: {
          ...uk,
          Accept: "application/json",
          "Content-Type": "application/json"
        },
        body: ek,
        credentials: Ck,
        signal: Tk
      }), {
        answer: Vk,
        lost: Yk
      } = await async function(kk) {
        try {
          const ek = await kk.json();
          return {
            answer: "object" === typeof ek && null !== ek ? ek : null,
            lost: null
          }
        } catch (ek) {
          return {
            answer: null,
            lost: ek instanceof SyntaxError ? null : {
              error: ek
            }
          }
        }
      }(Gk), dk = null !== Vk && "string" === typeof Vk.error ? Vk.error : null;
      var Kk;
      null !== dk && (null === (Kk = Xk.onRefusal) || void 0 === Kk || Kk.call(Xk));
      return (0, wk.x)(Tk), {
        response: Gk,
        answer: Vk,
        refusal: dk,
        lost: Yk
      }
    }

    function Uk(kk, ek) {
      return new Yk.j(kk, "number" === typeof(null === ek || void 0 === ek ? void 0 : ek.code) ? ek.code : 0, (0, Vk.l)(kk).text)
    }
    class Rk extends Error {
      constructor(kk, ek, Ck) {
        super(kk), this.code = ek, this.fromMatchmaker = Ck, this.final = void 0, this.name = "SeatHttpError"
      }
    }
    async function lk(kk, ek, Ck) {
      let Sk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const {
        response: Tk,
        answer: wk,
        refusal: ik,
        lost: Gk
      } = await yk(Pk(kk, "reconnect", ek), JSON.stringify({
        reconnectionToken: Ck
      }), !0 === Sk.sharesQuestionConnection && (0, Xk.q)(Jk(kk).host) ? "omit" : "include", Sk);
      if (null !== Gk) throw Gk.error;
      if (!Tk.ok) {
        const kk = null !== wk && "number" === typeof wk.code && 0 !== wk.code ? wk.code : null;
        throw new Rk(`the seat's reconnect was refused: ${null!==ik&&void 0!==ik?ik:`HTTP ${Tk.status}`}`, null !== kk && void 0 !== kk ? kk : Tk.status, null !== kk)
      }
      if (null !== ik) throw Uk(ik, wk);
      if (null === wk || !fk(wk)) throw new Error("the seat's reconnect answered " + (null === wk ? "without JSON" : "without a seat"));
      return {
        ...wk,
        reconnectionToken: Ck
      }
    }
    const pk = 10;

    function nk(kk) {
      if (kk.byteLength < 2 || kk[0] !== pk) return null;
      const ek = 2 + kk[1];
      return ek > kk.byteLength ? null : (new TextDecoder).decode(kk.subarray(2, ek))
    }

    function fk(kk) {
      const ek = kk.room;
      return "string" === typeof kk.sessionId && "object" === typeof ek && null !== ek && "string" === typeof ek.roomId && "string" === typeof ek.processId && "string" === typeof ek.name
    }
  },
  8875: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => wk,
      g: () => ik
    });
    var Xk = Ck(3209),
      Sk = Ck(8881);
    let Tk = null;

    function wk(kk) {
      Tk = {
        pack: kk.metaData.id === Xk.d ? null : kk
      }
    }

    function ik(kk) {
      return !(null === Tk || !(0, Sk.f)(Tk.pack, kk)) && (Tk = null, !0)
    }
  },
  42309: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => Xk
    });
    const Xk = {
      Nametag: 1,
      MultilineText: 2,
      Board: 3,
      Leaderboard: 4
    }
  },
  45049: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => Sk,
      d: () => Xk
    });
    const Xk = "bloxd-wasm-joined",
      Sk = "bloxd-wasm-first-view"
  },
  44792: (kk, ek, Ck) => {
    Ck.r(ek), Ck.d(ek, {
      followPageUiPack: () => nJ,
      loadGameAheadOfCode: () => Bu,
      packForGame: () => pJ,
      playWasmGame: () => EJ,
      prefetchWasmPreviews: () => su,
      setGamePackConfirm: () => GQ,
      startWasmPlay: () => bJ,
      startWasmPreviews: () => Eu
    });
    var Xk = Ck(900),
      Sk = Ck(1552),
      Tk = Ck(417),
      wk = Ck(44795),
      ik = Ck(2756),
      Gk = Ck(26),
      Vk = Ck(7681),
      Yk = Ck(8049),
      dk = Ck(1797),
      uk = Ck(2458),
      Kk = Ck(1808),
      Qk = Ck(11027),
      Jk = Ck(1635),
      Pk = Ck(13924),
      xk = Ck(891),
      ck = Ck(1644),
      Ak = Ck(7545),
      yk = Ck(2632),
      Uk = Ck(6414);
    let Rk = null,
      lk = null,
      pk = null,
      nk = !1,
      fk = "previews",
      Zk = null,
      ak = !1,
      qk = 0,
      bk = null,
      rk = 0;

    function Mk(kk) {
      fk = kk
    }

    function jk(kk) {
      var ek;
      const Ck = kk instanceof Error ? kk.name : null;
      return null !== (ek = xk.e.find((kk => kk === Ck))) && void 0 !== ek ? ek : "other"
    }

    function Lk() {
      Rk ??= performance.now()
    }

    function zk() {
      hk(null === Zk || "ok" === Zk ? "stopped" : Zk)
    }

    function hk(kk) {
      var ek;
      const Ck = bk;
      if (null === Ck) return;
      bk = null;
      const Xk = performance.now();
      (0, ck.logClientMeasurement)("wasm_core_reboot", {
        loadMs: Math.round(Math.max(0, (null !== (ek = lk) && void 0 !== ek ? ek : Ck) - Ck)),
        bootMs: Math.round(Xk - Ck),
        recycles: qk
      }, {
        outcome: kk,
        deviceMemory: (0, Ak.i)()
      })
    }

    function Dk(kk) {
      lk ??= performance.now(), Zk = kk, rk > 0 && Ek()
    }

    function Ek() {
      null !== lk && null !== Zk && (0, Jk.cb)("wasm_loaded", lk, `${Zk}:${(0,Ak.i)()}`)
    }
    const sk = {
      ready: () => {
        yk.d.markAdmissionAwaited()
      },
      adEnded: () => {
        yk.d.markJoinAdEnded()
      },
      admitted: () => {
        yk.d.markAdmitted()
      }
    };
    var Ik = Ck(44803),
      tk = Ck(447),
      Wk = Ck(814),
      Hk = Ck(34);
    var vk = Ck(42911),
      mk = Ck(2058),
      Ok = Ck(44810),
      gk = Ck(13884),
      Nk = Ck(10385),
      Bk = Ck(43558),
      Fk = Ck(44816),
      ke = Ck(42625),
      ee = Ck(42602),
      Ce = Ck(7946),
      Xe = Ck(42615),
      Se = Ck(42622),
      oe = Ck(44823),
      Te = Ck(1559),
      we = Ck(129),
      ie = Ck(7693),
      Ge = Ck(3611),
      Ve = Ck(1466);
    const Ye = {
      Gw: () => (0, Te.d)(),
      inbuiltOverwritten: () => ie.i,
      inbuiltHidden: () => ie.f,
      reflectApplyHit: () => Ve.b,
      definerHit: () => we.currentUrl.c,
      emitReplaced: () => (0, Gk.d)(),
      confirmMesh: () => (0, Ge.g)(),
      decodeReplaced: () => (0, Ge.c)(),
      confirmMeshHitStack: () => (0, Ge.h)()
    };
    var de = Ck(42634),
      ue = Ck(44833);
    var Ke = Ck(21),
      Qe = Ck(2764),
      Je = Ck(2728),
      Pe = Ck(2824),
      xe = Ck(1510),
      ce = Ck(1554),
      Ae = Ck(42405);

    function ye() {
      return ce.e.get().getCurrentLanguageCode()
    }

    function Ue(kk) {
      const ek = () => {
        kk({
          translate: (kk, ek) => (0, xe.w)(ye(), kk, ek),
          keyBindingText: kk => {
            const ek = (0, Je.n)(kk, Ke.b.get("isTouchScreen"));
            return null !== ek ? (0, xe.x)(ye(), ek.translationKey, ek.params) : (0, Je.l)((0, Je.m)(kk))
          },
          socialBadge: Pe.e,
          hiddenNames: Qe.e.shown,
          loadsFontRest: (0, Ae.d)(ye())
        })
      };
      let Ck = !1;
      const Xk = () => {
        const kk = ye();
        (0, xe.q)(kk).then((() => {
          Ck || kk !== ye() || ek()
        }))
      };
      let Sk = (0, Pe.h)();
      ek(), Xk();
      const Tk = [(0, ce.i)((() => {
        ek(), Xk()
      })), (0, Gk.l)("customBindingsChanged", ek), (0, Gk.l)("appManagerUpdated|isTouchScreen", ek), (0, Pe.b)((() => {
        const kk = (0, Pe.h)();
        kk !== Sk && (Sk = kk, ek())
      })), Qe.e.subscribe(ek)];
      return () => {
        Ck = !0;
        for (const kk of Tk) kk()
      }
    }
    var Re = Ck(1596),
      le = Ck(1519),
      pe = Ck(44534),
      ne = Ck(42708);
    const fe = {
      general: {
        ok: "OK",
        tryAgain: "Try Again",
        back: "Back",
        reload: "Reload",
        reconnect: "Rejoin"
      },
      wasmUnsupported: {
        title: "This browser can\u2019t run Bloxd",
        help: "Update your browser, or try another browser or device.",
        noWebAssemblyHelp: "Turn off your browser\u2019s strict security mode, update it, or try another browser.",
        titleApp: "This device can\u2019t run Bloxd",
        helpApp: "Update your device or try another one to play.",
        memoryTitle: "Bloxd ran out of memory",
        memoryHelp: "Close other tabs or apps, then try again.",
        memoryHelpApp: "Close other apps, then try again.",
        noContextTitle: "3D graphics are turned off",
        noContextHelp: "Close your browser fully, then open it again. If that doesn\u2019t help, check that hardware acceleration is on in its settings.",
        noContextHelpGraphics: "Close your browser fully, then open it again. If that doesn\u2019t help, check that graphics acceleration is on in its settings.",
        noContextHelpOpenBrowser: "Try opening bloxd.io in your browser instead.",
        noContextHelpOtherBrowser: "Restart your device, or try another browser.",
        noContextHelpWait: "Restart your device, then try again.",
        noContextHelpApp: "Restart the app, then try again.",
        graphicsLostTitle: "3D graphics stopped working",
        graphicsLostHelp: "Close your browser fully, then open it again.",
        graphicsLostHelpApp: "Restart the app, then try again.",
        noContextStillHelp: "Still no 3D graphics. Restart your computer, then check that hardware acceleration is on in your browser\u2019s settings. If you can\u2019t change them, try another browser or device.",
        noContextStillHelpGraphics: "Still no 3D graphics. Restart your computer, then check that graphics acceleration is on in your browser\u2019s settings. If you can\u2019t change them, try another browser or device.",
        noContextStillHelpApp: "Still no 3D graphics. Close the app fully, then open it again.",
        noContextStillHelpOpenBrowser: "Still no 3D graphics. Try opening bloxd.io in your browser instead.",
        noContextStillHelpOtherBrowser: "Still no 3D graphics. Restart your device, or try another browser.",
        noContextStillHelpWait: "Still no 3D graphics. Restart your device, then try again.",
        graphicsLostStillHelp: "Still blocked. Close your browser fully and open it again, or restart your device.",
        graphicsLostHelpReload: "Press your browser\u2019s reload button. If this comes back, close your browser fully, then open it again.",
        graphicsLostHelpReloadDevice: "Press your browser\u2019s reload button. If this comes back, restart your device.",
        graphicsLostHelpTryAgain: "Press Try Again. If this comes back, close your browser fully, then open it again.",
        graphicsLostHelpTryAgainDevice: "Press Try Again. If this comes back, restart your device.",
        graphicsLostStillHelpReload: "Still blocked. Press your browser\u2019s reload button, or close your browser fully and open it again.",
        graphicsLostStillHelpReloadChromebook: "Still blocked. Press your browser\u2019s reload button, or restart your device.",
        graphicsLostStillHelpTryAgain: "Still blocked. Wait 2 minutes, then press Try Again, or close your browser fully and open it again.",
        graphicsLostStillHelpTryAgainChromebook: "Still blocked. Wait 2 minutes, then press Try Again, or restart your device.",
        graphicsLostStillHelpReloadIphone: "Still no 3D graphics. Press your browser\u2019s reload button, or restart your device.",
        graphicsLostStillHelpTryAgainIphone: "Still no 3D graphics. Wait 2 minutes, then press Try Again, or restart your device.",
        stillBlockedHelpApp: "Still blocked. Close the app fully, then open it again.",
        keepsTrying: "Or wait: this page keeps trying by itself."
      },
      wasmScreens: le.wasmScreens
    };
    let Ze = null;

    function ae(kk) {
      let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      return null === Ze ? function(kk) {
        var ek, Ck;
        let Xk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const [Sk, Tk] = kk.split(":"), wk = null !== (ek = null === (Ck = fe[Sk]) || void 0 === Ck ? void 0 : Ck[Tk]) && void 0 !== ek ? ek : kk;
        return wk.replace(/\{\{(\w+)\}\}/g, ((kk, ek) => {
          var Ck;
          return null !== (Ck = Xk[ek]) && void 0 !== Ck ? Ck : kk
        }))
      }(kk, ek) : Ze(kk, ek)
    }
    const qe = {
        background: "position:fixed;top:0;right:0;bottom:0;left:0;display:flex;align-items:center;justify-content:center;background:rgba(23,29,51,0.85);font:600 1.25rem rubik,system-ui,sans-serif;color:#fff",
        panel: "display:flex;flex-direction:column;max-width:min(80vw,40rem);padding:1rem;background:#2e3a66;border:1px solid #101010;text-align:center",
        content: "display:flex;flex-direction:column;min-height:0",
        title: "flex-shrink:0;margin:-1rem -1rem 1rem;padding:0.5rem 1rem;background:#394980;border-bottom:1px solid #101010;font-size:2rem;font-weight:700",
        help: "min-height:1.2em;overflow-x:hidden;overflow-y:auto",
        buttons: "flex-shrink:0;display:flex;flex-wrap:wrap;gap:1rem;justify-content:center;margin-top:1rem",
        button: "min-width:88px;min-height:44px;padding:0.4em 0.8em;border:1px solid #101010;font:700 1.5rem rubik,system-ui,sans-serif;cursor:pointer",
        confirm: "background:#ffb914;color:#191202",
        cancel: "background:#e94646;color:#170505"
      },
      be = "linear-gradient(to bottom, black calc(100% - 1.5em), transparent 100%)";
    let re = 0;

    function Me(kk, ek, Ck) {
      const Xk = document.createElement(kk);
      return Xk.className = ek, Ck.append(Xk), Xk
    }

    function je(kk, ek) {
      (0, pe.c)(), re++;
      const Ck = `failureScreen-${re}`,
        Xk = document.createElement("div");
      Xk.className = "GenericPopup", Xk.style.cssText = "position:relative;z-index:100", Xk.setAttribute("role", "alertdialog"), Xk.setAttribute("aria-modal", "true"), Xk.setAttribute("aria-labelledby", `${Ck}-title`), Xk.setAttribute("aria-describedby", `${Ck}-help`);
      const Sk = Me("div", "MiddleScreenPopupBackground ShowBackground", Xk),
        Tk = Me("div", "Box BoxLevel3 Box-large MiddleScreenPopup AnimFadeInScaleUp SmallTextLight GenericPopupWrapper", Sk);
      Tk.style.cssText = "box-sizing:border-box;max-height:100%;overflow-y:auto";
      const wk = Me("div", "PromptGenericPopup PromptGenericPopupMessageOnly", Tk),
        ik = Me("h2", "PopupHeader SmallTextBold", wk);
      ik.id = `${Ck}-title`, ik.textContent = ae(kk.title);
      const Gk = Me("p", "PromptGenericPopupSubtitle SmallTextLight", wk);
      Gk.id = `${Ck}-help`;
      const Vk = void 0 === kk.note ? "" : `\n${ae(kk.note)}`;
      if (Gk.textContent = ae(kk.help, kk.helpValues) + Vk, Gk.style.cssText = "margin:0;white-space:pre-line", kk.discordLink) {
        const kk = Me("a", "PromptGenericPopupSubtitle SmallTextLight", wk);
        kk.href = ne.b, kk.target = "_blank", kk.rel = "noreferrer", kk.setAttribute("data-pad-mouse-only", "true"), kk.style.cssText = "display:inline-flex;align-items:center;align-self:center;min-height:44px;padding:0;color:#82b3f5", kk.textContent = ae("wasmScreens:reportOnDiscord")
      }
      const Yk = Me("div", "PromptGenericPopupBody", wk);
      document.body.append(Xk);
      const dk = "fixed" === getComputedStyle(Sk).position;
      dk || (Sk.style.cssText = qe.background, Tk.style.cssText += `;${qe.panel}`, wk.style.cssText = qe.content, ik.style.cssText = qe.title, Gk.style.cssText += `;${qe.help}`, Yk.style.cssText = qe.buttons);
      const uk = (0, Re.k)({
          id: Ck,
          kind: "popup",
          getRoot: () => Sk,
          close: null,
          memoryKey: null
        }),
        Kk = () => {
          const kk = Gk.scrollTop < Gk.scrollHeight - Gk.clientHeight - 4;
          Gk.style.setProperty("-webkit-mask-image", kk ? be : ""), Gk.style.setProperty("mask-image", kk ? be : "")
        };
      Gk.addEventListener("scroll", Kk, {
        passive: !0
      }), window.addEventListener("resize", Kk);
      const Qk = "undefined" === typeof ResizeObserver ? null : new ResizeObserver(Kk);
      return null === Qk || void 0 === Qk || Qk.observe(Gk), new Promise((Ck => {
        const Sk = kk => {
            window.removeEventListener("resize", Kk), null === Qk || void 0 === Qk || Qk.disconnect(), null === ek || void 0 === ek || ek.removeEventListener("abort", Tk), uk(), Xk.remove(), Ck(kk)
          },
          Tk = () => {
            Sk(!1)
          };
        null === ek || void 0 === ek || ek.addEventListener("abort", Tk, {
          once: !0
        });
        const wk = (kk, ek) => {
          const Ck = Me("button", `Box BoxLevel3 Box-small BoxInteractive NewButton ${ek?"GoldButton PromptGenericPopupBodyPrimaryButton":"RedButton"} PromptGenericPopupBodyButton`, Yk);
          Ck.type = "button", Ck.setAttribute(ek ? "data-pad-default-focus" : "data-pad-destructive", "true"), dk || (Ck.style.cssText = `${qe.button};${ek?qe.confirm:qe.cancel}`), Me("div", "ButtonClip", Ck), Me("div", "ButtonBody", Ck).textContent = ae(kk), Ck.addEventListener("click", (() => {
            Sk(ek)
          }))
        };
        null !== kk.cancel && wk(kk.cancel, !1), wk(kk.confirm, !0), Kk()
      }))
    }
    var Le = Ck(13877),
      ze = Ck(438),
      he = Ck(149),
      De = Ck(2794),
      Ee = Ck(3568),
      se = Ck(44785),
      Ie = Ck(3577);
    const te = ["none", "idle", "now"];

    function We() {
      const kk = () => (0, Ee.v)();
      return {
        memoryBytes: () => (0, Ee.p)().buffer.byteLength,
        reserveUpFront: ek => kk().Od(ek),
        reserveAhead: ek => kk().vd(ek),
        setCeiling: ek => {
          kk().gd(ek)
        },
        lowWater: () => te[kk().Hd()] ?? "none",
        stats: () => function(kk) {
          const ek = new Uint32Array((0, Ee.p)().buffer, kk, 17),
            Ck = kk => ek[kk] ?? 0,
            Xk = kk => ({
              upFront: Ck(kk),
              ahead: Ck(kk + 1),
              onDemandInFrame: Ck(kk + 2),
              onDemand: Ck(kk + 3)
            });
          return {
            memoryBytes: Ck(0),
            initialBytes: Ck(1),
            liveBytes: Ck(2),
            peakLiveBytes: Ck(3),
            headroomBytes: Ck(4),
            unusedBytes: Ck(5),
            ceilingBytes: Ck(6),
            reservesRefused: Ck(7),
            grows: Xk(8),
            grownBytes: Xk(12),
            allocationsRefused: Ck(16)
          }
        }(kk().Nd()),
        takeBallast: () => kk().Bd(),
        takePressure: () => kk().Fd()
      }
    }
    var He = Ck(8340),
      ve = Ck(6644);
    var me = Ck(44739),
      Oe = Ck(1649),
      ge = Ck(2607),
      Ne = Ck(6437),
      Be = Ck(2792),
      Fe = Ck(42969),
      kC = Ck(42919),
      eC = Ck(42922),
      CC = Ck(6922),
      XC = Ck(44837),
      SC = Ck(5350),
      oC = Ck(1522),
      TC = Ck(1541),
      wC = Ck(2453),
      iC = Ck(7556),
      GC = Ck(7657),
      VC = Ck(7101),
      YC = Ck(55),
      dC = Ck(1009),
      uC = Ck(2610),
      KC = Ck(1004),
      QC = Ck(13770),
      JC = Ck(990),
      PC = Ck(44845),
      xC = Ck(8607),
      cC = Ck(43182),
      AC = Ck(7568),
      yC = Ck(6516);
    var UC = Ck(1653);
    const RC = "webGpuHiddenKillRetry",
      lC = 144e5;
    var pC = Ck(44854);

    function nC(kk) {
      let {
        surface: ek,
        backend: Ck
      } = kk;
      const Xk = (Sk = ek.width, Tk = ek.height, Math.max(0, Sk) * Math.max(0, Tk) * 8);
      var Sk, Tk;
      if ("webgl" !== Ck && "webgl1" !== Ck) return Xk;
      try {
        var wk;
        const kk = ek,
          Xk = "webgl" === Ck ? kk.getContext("webgl2") : kk.getContext("webgl");
        null === Xk || void 0 === Xk || null === (wk = Xk.getExtension("WEBGL_lose_context")) || void 0 === wk || wk.loseContext()
      } catch {}
      return Xk
    }
    var fC = Ck(7577);

    function ZC(kk) {
      let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => document.createElement("canvas");
      try {
        var Ck;
        const Xk = ek(),
          Sk = kk ? Xk.getContext("webgl") : Xk.getContext("webgl2");
        return null !== Sk && (null === (Ck = Sk.getExtension("WEBGL_lose_context")) || void 0 === Ck || Ck.loseContext(), !0)
      } catch {
        return !1
      }
    }
    var aC = Ck(44860),
      qC = Ck(44767),
      bC = Ck(42892),
      rC = Ck(795);
    const MC = (jC = function(kk) {
      const ek = new URLSearchParams(kk).get("wasmFill");
      return "any" === ek || "cores" === ek ? ek : null
    }("undefined" === typeof window ? "" : window.location.search), LC = rC.c.wasm_fill_any_cores_v1, null !== jC ? "any" === jC : "any_cores" === LC);
    var jC, LC;
    const zC = "[bloxd-wasm-client]",
      hC = [6e4, 12e4];
    let DC, EC = null;

    function sC(kk, ek) {
      clearTimeout(DC), EC = kk;
      const Ck = (kk, Xk, Sk) => {
        DC = setTimeout((() => {
          const {
            due: Sk,
            filledBefore: Tk
          } = (0, qC.d)(), wk = function(kk, ek, Ck) {
            if (!(0, bC.b)(MC)) return "gate";
            const Xk = kk.joined();
            return null === Xk ? "no-game" : Xk !== EC ? "other-game" : kk.halted() ? "halted" : ek > 0 ? null : Ck > 0 ? "filled-before" : "none-listed"
          }(ek, Sk, Tk);
          if ((0, ck.logClientMeasurement)("wasm_cache_fill", {
              due: Sk,
              filledBefore: Tk,
              atS: Xk / 1e3
            }, {
              result: null !== wk && void 0 !== wk ? wk : "filling"
            }), null === wk) {
            console.info(`${zC} wasm cache fill: downloading ${Sk} module(s) for the HTTP cache, ${Xk/1e3} s after playable`);
            const kk = performance.now();
            return void(0, qC.e)().then((ek => {
              let {
                downloaded: Ck,
                failed: Xk
              } = ek;
              const Sk = (0, qC.d)().due,
                Tk = Math.round(performance.now() - kk),
                wk = Xk > 0 ? "failed" : Sk > 0 ? "left" : "filled";
              (0, ck.logClientMeasurement)("wasm_cache_fill_done", {
                downloaded: Ck,
                failed: Xk,
                left: Sk,
                ms: Tk
              }, {
                result: wk
              }), console.info(`${zC} wasm cache fill ${wk}: ${Ck} downloaded, ${Xk} failed, ${Sk} still due, ${Tk} ms`)
            }))
          }
          const ik = "gate" === wk ? void 0 : hC[kk + 1],
            Gk = `${zC} wasm cache fill skipped: ${wk}, ${Xk/1e3} s after playable, ${`${Sk} module(s) due, ${Tk} filled before`}${void 0===ik?"":"; checking again later"}`;
          "none-listed" === wk || "filled-before" === wk ? console.info(Gk) : "gate" !== wk && console.warn(Gk), void 0 !== ik && Ck(kk + 1, ik, ik - Xk)
        }), Sk)
      };
      Ck(0, hC[0], hC[0])
    }
    var IC = Ck(42533),
      tC = Ck(1152);
    const WC = {
      wasmNetReady: null,
      wasmSessionReady: null,
      serverSilenceExcused: null
    };
    var HC = Ck(8602),
      vC = Ck(44865);
    class mC {
      constructor(kk, ek, Ck) {
        this.showView = kk, this.holdForAd = ek, this.render = Ck
      }
      pointerUnlockRequestsChanged() {
        (0, PC.J)()
      }
      untilPointerLockSettled() {
        return (0, PC.X)()
      }
      pointerLockDebugEntries() {
        return [{
          label: "Locked to the canvas",
          value: String((0, PC.B)())
        }]
      }
      setGameViewShown(kk) {
        this.showView(kk)
      }
      setGameView(kk) {
        (0, vC.i)(kk)
      }
      videoAdHold(kk, ek) {
        this.holdForAd(kk, ek)
      }
      gameRender() {
        return this.render()
      }
    }
    class OC {
      leave(kk) {
        ! function(kk) {
          if (null !== (0, Kk.c)().websocketUrl) try {
            (0, HC.K)().leaveGame(kk)
          } finally {
            (0, Kk.p)({
              websocketUrl: null
            })
          }
        }(kk)
      }
      isReplay() {
        return !1
      }
    }
    class gC {
      constructor(kk) {
        this.workMs = kk
      }
      watchFrameStarts(kk) {
        return (0, HC.u)(kk)
      }
      watchFrames(kk) {
        return (0, HC.t)(kk)
      }
      watchTicks(kk) {
        return (0, HC.w)(kk)
      }
      frameWorkMs() {
        return this.workMs()
      }
    }
    var NC = Ck(42721),
      BC = Ck(1817),
      FC = Ck(44867);

    function kX(kk) {
      return kk >= 0 ? Math.min(1, kk) : 0
    }

    function eX(kk, ek) {
      const {
        fade: Ck
      } = kk;
      return null === Ck || ek - Ck.at >= Ck.ms ? kk.volume : Ck.from + (kk.volume - Ck.from) * Math.max(0, (ek - Ck.at) / Ck.ms)
    }

    function CX(kk) {
      const ek = Object.entries(kk),
        Ck = new Uint32Array(ek.length);
      let Xk = 0;
      for (const [wk, [, ik]] of ek.entries()) Ck[wk] = ik.length, Xk += ik.length;
      const Sk = new Float64Array(3 * Xk);
      let Tk = 0;
      for (const [, wk] of ek)
        for (const kk of wk) Sk.set(kk, Tk), Tk += 3;
      return {
        blocks: ek.map((kk => {
          let [ek] = kk;
          return ek
        })).join("\0"),
        counts: Ck,
        values: Sk
      }
    }
    class XX {
      constructor(kk, ek) {
        this.core = kk, this.warn = ek, this.latest = 0
      }
      async feed() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : SX;
        const ek = ++this.latest;
        let Ck;
        try {
          Ck = await kk()
        } catch (Xk) {
          return void(this.core.isStopped || ek !== this.latest || this.warn("the block colours didn't load, so block particles draw grey", Xk))
        }
        ek === this.latest && (this.core.setBlockColours(Ck) || this.core.isStopped || this.warn("the core refused the block colours: block particles draw grey"))
      }
    }
    async function SX() {
      return CX((await Ck.e(9).then((() => Ck(40385)))).averageColors)
    }
    var oX = Ck(8610),
      TX = Ck(8612),
      wX = Ck(42553),
      iX = Ck(6869),
      GX = Ck(42716),
      VX = Ck(42517),
      YX = Ck(428),
      dX = Ck(10698),
      uX = Ck(422),
      KX = Ck(156),
      QX = Ck(42441);
    const JX = [3e4, 12e4, 3e5];
    class PX extends Error {}
    const xX = {
      mobTypes: YX.k,
      vehicleTypes: dX.b,
      mobAiStates: YX.i,
      playerPoses: uX.n
    };
    var cX = Ck(42435),
      AX = Ck(42691),
      yX = Ck(42450),
      UX = Ck(42473);

    function RX(kk) {
      const {
        lost: ek,
        nowMs: Ck,
        drewAtMs: Xk,
        visibilityChangedAtMs: Sk,
        hidden: Tk,
        animationFrameAtMs: wk
      } = kk;
      let ik;
      return ik = Tk ? "hidden" : null === Xk ? "none" : null !== Sk && Sk > Xk ? "shown" : lX(Ck - Xk), {
        lossCause: void 0 === ek ? "none" : (0, AC.o)(!1, ek.message, "destroyed" === ek.reason),
        lossStall: ik,
        lossRaf: null === wk ? "none" : lX(Ck - wk)
      }
    }

    function lX(kk) {
      return String(Math.max(0, Math.round(kk)))
    }
    var pX = Ck(6623),
      nX = Ck(42255),
      fX = Ck(42654);
    const ZX = [15, 60, 300, 900, 1800],
      aX = 4,
      qX = 100;

    function bX(kk, ek) {
      return Math.max(0, Math.floor((ek - kk) / 1e3))
    }

    function rX(kk) {
      return ZX.filter((ek => ek <= kk)).length
    }

    function MX(kk) {
      return kk
    }

    function jX(kk) {
      var ek;
      return null !== (ek = ZX[rX(kk) - 1]) && void 0 !== ek ? ek : 0
    }

    function LX(kk) {
      return Math.round(kk / nX.g)
    }
    var zX = Ck(42551),
      hX = Ck(44871),
      DX = Ck(1279),
      EX = Ck(11347),
      sX = Ck(852),
      IX = Ck(44880),
      tX = Ck(44883),
      WX = Ck(3631),
      HX = Ck(1627);
    const vX = "Reconnecting";
    class mX {
      constructor(kk) {
        this.hooks = kk, this.graceMs = 0, this.sessionBased = !1, this.controller = void 0, this.frozen = !1, this.stopped = !1, this.listening = !1, this.ended = !1, this.retryNow = () => {
          "visible" === document.visibilityState && this.controller.retryNow()
        }, this.onPageHide = kk => {
          kk.persisted || this.leave()
        }, this.controller = new WX.g(((ek, Ck) => kk.reconnect(ek, Ck)), {
          isSessionLive: () => !this.ended && kk.isLive(),
          onPhaseChanged: kk => {
            this.onPhaseChanged(kk)
          },
          onReconnected: ek => {
            kk.onReconnected(ek)
          },
          onGaveUp: ek => {
            !this.ended && kk.isLive() && kk.onGaveUp(this.sessionBased, ek)
          }
        })
      }
      onInitialInfo(kk, ek) {
        this.graceMs = kk, this.sessionBased = ek
      }
      canHoldSeat() {
        return this.graceMs > 0 && !this.ended
      }
      isResuming() {
        return "connected" !== this.controller.phase
      }
      onConnectionLost(kk) {
        this.ended || this.controller.onConnectionLost(kk, this.graceMs)
      }
      onResuming() {
        this.ended || this.controller.onResuming()
      }
      onResumed() {
        this.controller.stop()
      }
      leave() {
        const kk = this.isResuming() && !this.controller.awaitingResumeOnRoom,
          ek = this.controller.heldToken;
        this.end(), kk && "" !== ek && this.hooks.releaseSeat(ek)
      }
      end() {
        this.ended = !0, this.controller.stop()
      }
      onPhaseChanged(kk) {
        const ek = (0, WX.H)(kk);
        ek !== this.stopped && (this.stopped = ek, this.hooks.freeze(ek));
        const Ck = "frozen" === kk || "resuming" === kk && this.frozen;
        Ck && !this.frozen ? (0, HX.o)(vX, {
          overridesPause: !0
        }) : !Ck && this.frozen && (0, HX.n)(vX), this.frozen = Ck, this.setListening("connected" !== kk), Gk.k.Xd(WX.C, Ck ? "frozen" : kk)
      }
      setListening(kk) {
        kk !== this.listening && (this.listening = kk, kk ? (window.addEventListener("online", this.retryNow), document.addEventListener("visibilitychange", this.retryNow), window.addEventListener("pagehide", this.onPageHide)) : (window.removeEventListener("online", this.retryNow), document.removeEventListener("visibilitychange", this.retryNow), window.removeEventListener("pagehide", this.onPageHide)))
      }
    }
    var OX = Ck(8398),
      gX = Ck(4728);
    const NX = gX.x.KeysDisabled | gX.x.LookFrozen | gX.x.ClicksSuppressed,
      BX = WX.h,
      FX = 2 * WX.h;
    var kS = (0, tX.b)("resumingConn");
    class eS {
      constructor(kk) {
        let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.shell = kk, this.now = ek, this.session = void 0, this.attempt = null, this.landed = null, this.initialInfoConn = 0, this.initialInfoOffer = !1, this.completedEarlyConn = 0, Object.defineProperty(this, kS, {
          writable: !0,
          value: 0
        }), this.drops = 0, this.session = new mX({
          reconnect: (kk, ek) => this.reconnect(kk, ek),
          isLive: () => kk.isLive(),
          onReconnected: ek => {
            this.landed = ek, kk.onReconnected(ek), this.landIfResumed()
          },
          onGaveUp: (ek, Ck) => {
            this.abortAttempt(), kk.onGaveUp(ek, Ck)
          },
          freeze: ek => {
            kk.RD(ek), (0, OX.h)(NX, ek ? NX : 0, "reconnectFreeze")
          },
          releaseSeat: kk => {
            this.releaseSeat(kk)
          }
        })
      }
      isResuming() {
        return this.session.isResuming()
      }
      get resumingConn() {
        return (0, IX.d)(this, kS)[kS]
      }
      canHoldSeat() {
        return this.session.canHoldSeat()
      }
      onInitialInfo(kk) {
        let {
          conn: ek,
          graceMs: Ck,
          sessionBased: Xk,
          replayOffer: Sk
        } = kk;
        this.session.onInitialInfo(Ck, Xk), this.isResuming() && (this.initialInfoConn = ek, this.initialInfoOffer = Sk, this.landIfResumed())
      }
      onResumeComplete(kk) {
        0 !== kk && (kk === (0, IX.d)(this, kS)[kS] ? ((0, IX.d)(this, kS)[kS] = 0, this.land()) : this.isResuming() && (this.completedEarlyConn = kk))
      }
      land() {
        this.session.onResumed(), this.shell.onLanded()
      }
      onDropped(kk) {
        this.drops++, this.landed = null, this.initialInfoConn = 0, this.initialInfoOffer = !1, this.completedEarlyConn = 0, (0, IX.d)(this, kS)[kS] = 0, this.session.onConnectionLost(kk)
      }
      leave() {
        this.session.leave(), this.dispose()
      }
      dispose() {
        this.abortAttempt(), this.landed = null, this.completedEarlyConn = 0, (0, IX.d)(this, kS)[kS] = 0, this.session.end()
      }
      reconnect(kk, ek) {
        const Ck = this.attempt;
        if (null !== Ck && this.awaitingJoinRoom(Ck, Ck.socket.joinDeadlineMs)) return Ck.result;
        this.abortAttempt();
        const Xk = new AbortController,
          Sk = this.drops,
          Tk = {
            attachedAt: null,
            joinDeadlineMs: BX
          },
          wk = this.shell.reconnect(kk, Xk.signal, (kk => {
            Tk.attachedAt = this.now(), Tk.joinDeadlineMs = kk ? FX : BX
          }), ek).then((kk => {
            if (this.clearAttempt(ik), this.drops !== Sk) throw new Error("the resumed room dropped before its attempt settled");
            return kk
          }), (kk => {
            throw this.clearAttempt(ik), kk
          })),
          ik = {
            abort: Xk,
            socket: Tk,
            result: wk
          };
        return this.attempt = ik, wk
      }
      clearAttempt(kk) {
        this.attempt === kk && (this.attempt = null)
      }
      abortAttempt() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : new DOMException("the reconnect attempt was given up", "AbortError");
        const ek = this.attempt;
        this.attempt = null, null === ek || void 0 === ek || ek.abort.abort(kk)
      }
      awaitingJoinRoom(kk, ek) {
        let {
          socket: {
            attachedAt: Ck
          }
        } = kk;
        return null !== Ck && this.now() - Ck < ek
      }
      releaseSeat(kk) {
        const ek = this.attempt,
          Ck = null !== ek && this.awaitingJoinRoom(ek, BX);
        this.abortAttempt(new Xe.p), Ck || this.shell.releaseSeat(kk)
      }
      landIfResumed() {
        const kk = this.landed;
        if (null !== kk && kk.conn === this.initialInfoConn) {
          const ek = this.initialInfoOffer && this.completedEarlyConn !== kk.conn;
          if (this.landed = null, this.initialInfoConn = 0, this.initialInfoOffer = !1, this.completedEarlyConn = 0, this.abortAttempt(), !ek) return void this.land();
          (0, IX.d)(this, kS)[kS] = kk.conn, this.session.onResuming()
        }
      }
    }
    class CS {
      constructor(kk) {
        let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.onSilent = kk, this.now = ek, this.lastHeardAt = void 0, this.resumedAt = void 0, this.lastCheckAt = void 0, this.wasVisible = "visible" === document.visibilityState, this.interval = void 0, this.heardSince = null, this.ranMs = 0, this.missed = !1, this.check = () => {
          var kk;
          const ek = this.now(),
            Ck = ek - this.lastCheckAt <= 2e3,
            Xk = "visible" === document.visibilityState,
            Sk = ek - Math.max(this.lastCheckAt, this.lastHeardAt);
          this.ranMs += Math.min(Sk, 2e3), this.missed ||= !Xk || !this.wasVisible || Sk > 5e3, this.lastCheckAt = ek, !Xk || Ck && this.wasVisible || (this.resumedAt = ek), this.wasVisible = Xk, Xk && null !== (kk = WC.serverSilenceExcused) && void 0 !== kk && kk.call(WC) ? this.lastHeardAt = ek : Xk && ek - this.lastHeardAt > 12e3 && ek - this.resumedAt > 2e3 && this.onSilent()
        }, this.lastHeardAt = ek(), this.resumedAt = this.lastHeardAt, this.lastCheckAt = this.lastHeardAt, this.interval = setInterval(this.check, 1e3), document.addEventListener("visibilitychange", this.check), window.addEventListener("online", this.check)
      }
      heard() {
        const kk = this.now();
        (null === this.heardSince || kk - this.lastHeardAt > 5e3) && (this.heardSince = kk), this.lastHeardAt = kk, this.ranMs = 0, this.missed = !1
      }
      get heardForMs() {
        return null === this.heardSince ? 0 : this.lastHeardAt - this.heardSince
      }
      sawSilence() {
        return !this.missed && this.ranMs >= 8e3
      }
      dispose() {
        clearInterval(this.interval), document.removeEventListener("visibilitychange", this.check), window.removeEventListener("online", this.check)
      }
    }
    var XS = Ck(44892);
    var SS = Ck(42493),
      oS = Ck(42488),
      TS = Ck(3209),
      wS = Ck(2713),
      iS = Ck(7391),
      GS = Ck(42520),
      VS = Ck(8875);

    function YS(kk) {
      let {
        pack: ek,
        gameSource: Ck
      } = kk;
      if (null !== Ck && "" !== Ck) return `game:${Ck}`;
      if (null === ek) return "default";
      const {
        id: Xk,
        version: Sk
      } = ek.metaData;
      if (Xk !== TS.s.CUSTOM) return `${Xk}@${Sk}`;
      const Tk = [];
      for (const wk of [ek.textureOverrides, ek.modelOverrides, ek.animations])
        for (const [kk, ek] of Object.entries(null !== wk && void 0 !== wk ? wk : {})) Tk.push(`${kk}:${ek.length}`);
      return `${Xk}:${(0,wS.l)(Tk.join())}`
    }
    var dS = Ck(7655),
      uS = Ck(6880),
      KS = Ck(44899),
      QS = Ck(1218),
      JS = Ck(6888),
      PS = Ck(116),
      xS = Ck(6600),
      cS = Ck(959),
      AS = Ck(6544),
      yS = Ck(6595),
      US = Ck(6557),
      RS = Ck(42894),
      lS = Ck(7688),
      pS = Ck(44904);
    const nS = Object.values(oX.s).reduce(((kk, ek) => kk | ek), 0),
      fS = {
        [oX.v.LabLow]: nS,
        [oX.v.Default]: nS,
        [oX.v.High]: nS,
        [oX.v.LowPack]: oX.i.LowPack,
        [oX.v.Phone]: oX.i.Phone,
        [oX.v.PhoneLowPack]: oX.i.PhoneLowPack
      };

    function ZS(kk) {
      let {
        flagOn: ek,
        forced: Ck,
        gpuOff: Xk,
        mobile: Sk,
        preset: Tk,
        debug: wk = !1,
        tier: ik = null,
        armB: Gk = !1
      } = kk;
      if (!(null !== Ck && void 0 !== Ck ? Ck : ek && !Xk)) return 0;
      let Vk = null === ik ? function(kk, ek) {
          return kk ? "low" === ek ? oX.v.PhoneLowPack : oX.v.Phone : "low" === ek ? oX.v.LowPack : "high" === ek || "ultra" === ek ? oX.v.High : oX.v.Default
        }(Sk, Tk) : aS[ik],
        Yk = fS[Vk];
      if (0 === Yk) {
        if (!wk) return 0;
        Vk = oX.v.LabLow, Yk = nS
      }
      const dk = (wk ? oX.e : 0) | (Gk ? oX.b : 0);
      return (Yk | Vk << oX.l | dk) >>> 0
    }
    const aS = {
      low: oX.v.LabLow,
      default: oX.v.Default,
      high: oX.v.High,
      phone: oX.v.Phone
    };
    var qS = Ck(40034),
      bS = Ck(7403),
      rS = Ck(42588),
      MS = Ck(42585),
      jS = Ck(42594);
    const LS = TX.Eb.ChunkRequested | TX.Eb.ChunkStored | TX.Eb.MeshLanded | TX.Eb.PlayerChunk | TX.Eb.WorldgenQueued | TX.Eb.WorldgenGenerated | TX.Eb.PlaceWaitOut | TX.Eb.PlacedLateNear | TX.Eb.PlacedLateFar;
    var zS = Ck(7089),
      hS = Ck(43395),
      DS = Ck(4737),
      ES = Ck(2251),
      sS = Ck(2372),
      IS = Ck(1964),
      tS = Ck(6025),
      WS = Ck(769);
    const HS = 5,
      vS = 1e4,
      mS = 150,
      OS = mS + 10;
    let gS, NS = [],
      BS = 0,
      FS = !1;

    function ko(kk, ek) {
      FS || (FS = !0, document.addEventListener("pointerlockchange", (() => {
        BS++
      })));
      const Ck = BS,
        Xk = performance.now();
      clearTimeout(gS), gS = setTimeout((() => {
        const Sk = performance.now();
        Sk - Xk > 2 * mS || !kk() || ! function(kk) {
          return "visible" === document.visibilityState && !document.hasFocus() && Boolean(document.pointerLockElement) && BS === kk && !(0, uk.g)()
        }(Ck) || (NS = NS.filter((kk => Sk - kk < vS)), NS.length >= HS || (NS.push(Sk), window.focus(), ek()))
      }), mS)
    }
    var eo = Ck(7623);

    function Co(kk) {
      const ek = kk instanceof Element && kk !== document.body && kk !== document.documentElement && !(0, sS.p)(kk) && !kk.closest("#root");
      return {
        editable: (0, eo.f)(kk),
        outsideView: ek
      }
    }
    var Xo = Ck(1239),
      So = Ck(6668);

    function oo(kk) {
      return kk instanceof HTMLIFrameElement && null !== kk.closest(`[${So.e}]`)
    }
    var To = Ck(4744),
      wo = Ck(8623),
      io = Ck(7096);
    const Go = ["button:not(:disabled)", "a[href]", "input:not(:disabled)", "select:not(:disabled)", "textarea:not(:disabled)", "label", "summary", "[contenteditable='']", "[contenteditable='true']", ...["button", "link", "checkbox", "radio", "switch", "tab", "menuitem", "option", "slider"].map((kk => `[role='${kk}']:not([aria-disabled='true'])`))].join(", ");
    class Vo {
      constructor(kk) {
        this.releaseAsk = void 0, this.onPointer = kk => {
          (0, PC.x)() && "mouse" === kk.pointerType && ("pointercancel" === kk.type ? this.end(!1) : "pointerup" !== kk.type && 0 !== kk.buttons || this.end(!0))
        }, this.releaseAsk = new io.b(kk)
      }
      press(kk) {
        this.end(!1);
        const ek = function(kk) {
          return kk instanceof Element && (null !== kk.closest(Go) || "pointer" === getComputedStyle(kk).cursor)
        }(kk);
        return ek && (0, PC.R)(!0), ek
      }
      end(kk) {
        this.releaseAsk.cancel(), (0, PC.x)() && ((0, PC.R)(!1), kk && this.releaseAsk.start())
      }
    }
    var Yo = Ck(2417),
      uo = Ck(44913),
      Ko = Ck(6561),
      Qo = Ck(7871);
    const Jo = 1e3 / 72;
    class Po {
      constructor() {
        this.lastMs = null, this.playMs = 0, this.sinceEnteredMs = 0, this.started = !1, this.windowMs = 0, this.intervals = [], this.late = 0, this.undrawn = 0, this.hitches = 0, this.badInRow = 0, this.fell = null
      }
      get fallenBack() {
        return this.fell
      }
      frame(kk, ek, Ck) {
        if (null !== this.fell) return null;
        if (!Ck) return this.leftPlay(), null;
        const Xk = this.lastMs;
        if (this.lastMs = kk, null === Xk) return null;
        const Sk = kk - Xk;
        if (!(Sk > 0) || Sk > 5e3) return this.leftPlay(), this.lastMs = kk, null;
        this.started = !0, this.playMs += Sk, this.sinceEnteredMs += Sk, this.windowMs += Sk, this.intervals.push(Sk);
        const Tk = Sk > Qo.d,
          wk = "drawn" !== ek;
        return this.late += Tk ? 1 : 0, this.undrawn += wk ? 1 : 0, this.hitches += Tk || wk ? 1 : 0, this.windowMs < 1e4 ? null : this.judge()
      }
      judge() {
        const kk = this.intervals.length,
          ek = xo(this.intervals),
          Ck = this.late / kk,
          Xk = this.undrawn / kk,
          Sk = ek <= 20 && this.hitches / kk >= .2,
          Tk = this.sinceEnteredMs - this.windowMs >= 6e4;
        return this.newWindow(), Tk ? (this.badInRow = Sk ? this.badInRow + 1 : 0, this.badInRow < 3 ? null : (this.fell = {
          playMs: this.playMs,
          medianMs: ek,
          lateShare: Ck,
          undrawnShare: Xk
        }, this.fell)) : null
      }
      newWindow() {
        this.windowMs = 0, this.intervals.length = 0, this.late = 0, this.undrawn = 0, this.hitches = 0
      }
      leftPlay() {
        this.lastMs = null, this.started && (this.started = !1, this.sinceEnteredMs = 0, this.badInRow = 0, this.newWindow())
      }
    }

    function xo(kk) {
      var ek;
      const Ck = [...kk].sort(((kk, ek) => kk - ek));
      return null !== (ek = Ck[Ck.length >> 1]) && void 0 !== ek ? ek : Number.NaN
    }
    let co = null,
      Ao = !1;

    function yo() {
      Ao = !1
    }

    function Uo(kk) {
      let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      Ao && (0, Ko.e)(kk, ek)
    }

    function Ro(kk) {
      Uo("mfn_touch_page"), kk.target === co && Uo("mfn_touch_canvas")
    }
    const po = {
        not_in_game: null,
        hidden: null,
        projected: "mfn_skip_projected",
        raf_rate: "mfn_skip_raf_rate",
        gpu_paced: "mfn_skip_gpu_paced",
        frame_cost: "mfn_skip_frame_cost",
        late: "mfn_skip_late",
        refused: "mfn_skip_refused",
        not_drawn: "mfn_skip_refused"
      },
      no = 1e3,
      fo = {
        look: 1 / 0,
        press: 1 / 0
      };
    let Zo = null,
      ao = !1;

    function qo(kk, ek) {
      if (!ao) return;
      null !== Zo && Zo[ek ? "lookStamps" : "pressStamps"]++;
      const Ck = ek ? "look" : "press";
      kk < fo[Ck] && (fo[Ck] = kk)
    }

    function bo(kk, ek, Ck, Xk) {
      if (null === ek) return {
        surface: kk,
        mid: null
      };
      const {
        parts: Sk,
        overridden: Tk
      } = (0, US.k)();
      "mid_frames" === ek && Tk && console.info(`[mid frames] parts ${[...Sk].join(",")||"none"}${Sk.has("transfer")?"":": no transfer"}`);
      const wk = Ck ? Xk ? function() {
        var kk;
        if ("undefined" === typeof OffscreenCanvas || !("transferControlToOffscreen" in HTMLCanvasElement.prototype)) return !1;
        const ek = new OffscreenCanvas(1, 1).getContext("webgl2");
        return null === ek || void 0 === ek || null === (kk = ek.getExtension("WEBGL_lose_context")) || void 0 === kk || kk.loseContext(), null !== ek
      }() ? null : "mfc_no_offscreen_webgl2" : "mfc_renderer_open" : "mfc_not_webgl2";
      return null !== wk ? (console.info(`[mid frames] none this session: ${wk}`), {
        surface: kk,
        mid: {
          arm: ek,
          outcome: wk
        }
      }) : "control" !== ek && Sk.has("transfer") ? {
        surface: kk.transferControlToOffscreen(),
        mid: {
          arm: ek,
          outcome: "mfc_handed_over"
        }
      } : {
        surface: kk,
        mid: {
          arm: ek,
          outcome: "mfc_would_hand_over"
        }
      }
    }
    class ro {
      constructor() {
        this.element = null
      }
      set(kk) {
        if (kk === (null !== this.element)) return;
        var ek;
        if (!kk) return null === (ek = this.element) || void 0 === ek || ek.remove(), void(this.element = null);
        const Ck = document.createElement("div");
        Ck.style.cssText = "position:fixed;left:0;bottom:0;width:1px;height:1px;background:rgba(0,0,0,.01);pointer-events:none;z-index:1", document.body.append(Ck), Ck.animate([{
          transform: "translateX(0)"
        }, {
          transform: "translateX(1px)"
        }], {
          duration: 1e3,
          iterations: 1 / 0
        }), this.element = Ck
      }
    }
    class Mo {
      constructor() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this.samples = kk, this.sumMs = 0, this.count = 0
      }
      add(kk) {
        this.sumMs += kk, this.count++, null !== this.samples && this.samples.length < 5e3 && this.samples.push(Math.round(10 * kk) / 10)
      }
      meanMs() {
        return 0 === this.count ? 0 : Math.round(this.sumMs / this.count * 10) / 10
      }
    }
    class jo {
      constructor(kk, ek, Ck) {
        var Xk, Sk;
        this.host = Ck, this.intervals = [], this.lastRafMs = null, this.midCostMs = 0, this.timer = null, this.hold = new ro, this.since = void 0, this.rafDrawn = 0, this.midDrawn = 0, this.midPaced = 0, this.skips = new Map, this.lagSamples = (0, Yo.n)("midframes") ? {
          raf: [],
          mid: []
        } : null, this.lagRaf = new Mo(null === (Xk = this.lagSamples) || void 0 === Xk ? void 0 : Xk.raf), this.lagMid = new Mo(null === (Sk = this.lagSamples) || void 0 === Sk ? void 0 : Sk.mid), this.parts = void 0, this.partsOverridden = void 0, this.fallBackWatch = new Po, this.drewMid = !1, this.arm = void 0, this.offscreen = void 0, this.arm = kk.arm, this.offscreen = "mfc_handed_over" === kk.outcome, (0, Ko.g)(kk.outcome) && function(kk) {
          co = kk, window.addEventListener("touchstart", Ro, {
            capture: !0,
            passive: !0
          }), document.addEventListener("visibilitychange", yo)
        }(ek);
        const {
          parts: Tk,
          overridden: wk
        } = (0, US.k)();
        this.parts = Tk, this.partsOverridden = wk, this.since = performance.now(), ao = !0, fo.look = 1 / 0, fo.press = 1 / 0, null !== this.lagSamples && (Zo = {
          raf: 0,
          armed: 0,
          mid: 0,
          midPaced: 0,
          lookStamps: 0,
          pressStamps: 0
        }, function(kk, ek, Ck, Xk) {
          window.__bloxdMidFrameLag = () => ({
            arm: kk,
            offscreen: ek,
            raf: Lo(Ck.raf),
            mid: Lo(Ck.mid),
            counts: {
              ...Xk
            },
            page: (0, Ko.h)()
          })
        }(this.arm, this.offscreen, this.lagSamples, Zo))
      }
      get fellBack() {
        return null !== this.fallBackWatch.fallenBack
      }
      get tags() {
        return {
          arm: this.arm,
          surface: this.offscreen ? "offscreen" : "element"
        }
      }
      clearTimer() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
      get drawsMids() {
        return "mid_frames" === this.arm && this.offscreen && this.parts.has("timer") && !this.fellBack
      }
      holds(kk, ek) {
        return (this.partsOverridden ? "mid_frames" === this.arm && !this.fellBack : this.drawsMids) && this.parts.has("hold") && kk && !(0, uo.g)(no, ek)
      }
      animationFrame(kk) {
        null !== this.timer && (this.clearTimer(), this.skip("late")), null !== this.lastRafMs && (kk - this.lastRafMs <= 5e3 && Uo("mfn_play_ms", kk - this.lastRafMs), this.intervals.push(kk - this.lastRafMs), this.intervals.length > 15 && this.intervals.shift()), this.lastRafMs = kk
      }
      afterAnimationFrame(kk, ek, Ck) {
        const Xk = performance.now(),
          Sk = this.host.inGame();
        ! function(kk) {
          Ao = kk && null !== co
        }(Sk && !document.hidden), "drawn" === ek && (this.rafDrawn++, Uo("mfn_raf_drawn"), this.count("raf"), this.drew(this.lagRaf, Xk, !0));
        const Tk = this.fallBackWatch.frame(kk, ek, Sk && !document.hidden);
        if (null !== Tk && this.fallBack(Tk), this.hold.set(this.holds(Sk, Xk)), Xk - this.since >= 6e4 && this.report(Xk), !this.drawsMids) return void(this.offscreen && this.fellBack && Uo("mfn_skip_fell_back"));
        const wk = this.intervalMs(),
          ik = this.skipWhy(Sk, wk, ek, Xk - Ck, Xk);
        null === ik ? (this.count("armed"), this.timer = setTimeout((() => {
          this.timer = null, this.runMid()
        }), Math.max(0, kk + wk / 2 - Xk))) : this.skip(ik)
      }
      fallBack(kk) {
        this.clearTimer(),
          function(kk, ek, Ck) {
            (0, ck.logClientMeasurement)("mid_frames_fallback", {
              play_s: Math.round(kk.playMs / 1e3),
              median_ms: Math.round(10 * kk.medianMs) / 10,
              late_pct: Math.round(100 * kk.lateShare),
              undrawn_pct: Math.round(100 * kk.undrawnShare)
            }, {
              ...Ck,
              drew: ek ? "yes" : "no"
            }), (0, Jk.R)({
              value: ek ? "midfb_drew" : "midfb_shadow",
              playMs: kk.playMs
            })
          }(kk, this.drewMid, this.tags)
      }
      stop() {
        this.clearTimer(), this.hold.set(!1), ao = !1, co = null, Ao = !1, window.removeEventListener("touchstart", Ro, {
          capture: !0
        }), document.removeEventListener("visibilitychange", yo), this.report(performance.now())
      }
      skipWhy(kk, ek, Ck, Xk, Sk) {
        return kk ? document.hidden ? "hidden" : (0, uo.g)(no, Sk) ? "projected" : ek >= Jo && ek <= 20 ? "paced" === Ck ? "gpu_paced" : Math.max(Xk, this.midCostMs) > ek / 2 ? (this.midCostMs = 0, "frame_cost") : null : "raf_rate" : "not_in_game"
      }
      runMid() {
        if (document.hidden) return void this.skip("hidden");
        if ((0, uo.g)(no, performance.now())) return void this.skip("projected");
        if (!this.parts.has("draw")) return void this.skip("refused");
        const kk = performance.now(),
          ek = this.host.runMid(kk);
        switch (this.midCostMs = performance.now() - kk, ek) {
          case oX.pc.Drawn:
            this.midDrawn++, Uo("mfn_mid_drawn"), this.drewMid = !0, this.count("mid"), this.drew(this.lagMid, performance.now(), !1);
            break;
          case oX.pc.Paced:
            this.midPaced++, Uo("mfn_skip_gpu_paced"), this.count("midPaced");
            break;
          case oX.pc.NotDrawn:
            this.skip("not_drawn");
            break;
          case oX.pc.Refused:
            this.skip("refused"), this.countRefusal(kk)
        }
      }
      intervalMs() {
        return xo(this.intervals)
      }
      skip(kk) {
        var ek;
        this.skips.set(kk, (null !== (ek = this.skips.get(kk)) && void 0 !== ek ? ek : 0) + 1);
        const Ck = po[kk];
        null !== Ck && Uo(Ck), null !== this.lagSamples && this.count(`skip_${kk}`)
      }
      countRefusal(kk) {
        if (null === this.lagSamples || void 0 === this.host.midRefusal || !this.parts.has("reasons")) return;
        const ek = this.host.midRefusal(kk);
        0 === ek && this.count("refused_unexplained");
        for (let Ck = 0; Ck < 32; Ck++) ek & 1 << Ck && this.count(`refused_bit_${Ck}`)
      }
      count(kk) {
        var ek;
        null !== this.lagSamples && null !== Zo && (Zo[kk] = (null !== (ek = Zo[kk]) && void 0 !== ek ? ek : 0) + 1)
      }
      drew(kk, ek, Ck) {
        const Xk = Ck ? Math.min(fo.look, fo.press) : fo.look;
        Xk !== 1 / 0 && kk.add(ek - Xk), fo.look = 1 / 0, Ck && (fo.press = 1 / 0)
      }
      report(kk) {
        var ek, Ck;
        const Xk = (kk - this.since) / 1e3;
        if (0 === this.rafDrawn || Xk <= 0) return void(this.since = kk);
        const Sk = this.intervalMs(),
          Tk = {
            seconds: Math.round(Xk),
            drawn_per_s: Math.round((this.rafDrawn + this.midDrawn) / Xk * 10) / 10,
            raf_drawn: this.rafDrawn,
            mid_drawn: this.midDrawn,
            mid_paced: this.midPaced,
            raf_ms: Number.isFinite(Sk) ? Math.round(10 * Sk) / 10 : 0,
            input_to_draw_raf_ms: this.lagRaf.meanMs(),
            input_to_draw_raf_n: this.lagRaf.count,
            input_to_draw_mid_ms: this.lagMid.meanMs(),
            input_to_draw_mid_n: this.lagMid.count,
            fell_back: this.fellBack ? 1 : 0
          };
        for (const [wk, ik] of this.skips) Tk[`skip_${wk}`] = ik;
        (0, ck.logClientMeasurement)("mid_frames", Tk, this.tags), this.since = kk, this.rafDrawn = 0, this.midDrawn = 0, this.midPaced = 0, this.skips = new Map, this.lagRaf = new Mo(null === (ek = this.lagSamples) || void 0 === ek ? void 0 : ek.raf), this.lagMid = new Mo(null === (Ck = this.lagSamples) || void 0 === Ck ? void 0 : Ck.mid)
      }
    }

    function Lo(kk) {
      const ek = [...kk].sort(((kk, ek) => kk - ek)),
        Ck = kk => {
          var Ck;
          return 0 === ek.length ? null : null !== (Ck = ek[Math.min(ek.length - 1, Math.ceil(kk * ek.length) - 1)]) && void 0 !== Ck ? Ck : null
        };
      return {
        n: ek.length,
        p50: Ck(.5),
        p90: Ck(.9),
        p99: Ck(.99)
      }
    }
    const zo = new Set([oX.Wb.KeyDown, oX.Wb.MouseMove, oX.Wb.MouseDown, oX.Wb.Wheel, oX.Wb.TouchStart, oX.Wb.TouchMove]);

    function ho(kk) {
      return (kk.shiftKey ? oX.qc.Shift : 0) | (kk.ctrlKey ? oX.qc.Ctrl : 0) | (kk.altKey ? oX.qc.Alt : 0) | (kk.metaKey ? oX.qc.Meta : 0) | ("repeat" in kk && kk.repeat ? oX.qc.Repeat : 0) | (kk.isTrusted ? 0 : oX.qc.Untrusted | function(kk) {
        try {
          const {
            editable: ek,
            outsideView: Ck
          } = Co(kk.target);
          return (ek ? oX.qc.UntrustedEditable : 0) | (Ck ? oX.qc.UntrustedOutsideView : 0)
        } catch {
          return 0
        }
      }(kk))
    }

    function Do(kk) {
      return "touchOnly" !== (0, WS.c)() && "function" === typeof kk.requestPointerLock && !(0, IS.i)(navigator.userAgent)
    }

    function Eo(kk) {
      return 0 === kk.button ? kk.altKey ? wo.q["Alt+Left Click"] : wo.q.Mouse1 : 1 === kk.button ? wo.q.Mouse2 : wo.q.Mouse3
    }

    function so(kk) {
      return 1 === kk ? 4 : 2 === kk ? 2 : 1 << kk
    }
    const Io = new Set(["AltLeft", "AltRight", "ArrowUp", "ArrowDown"]),
      to = new Map([
        ["AltLeft", "altKey"],
        ["AltRight", "altKey"],
        ["ControlLeft", "ctrlKey"],
        ["ControlRight", "ctrlKey"],
        ["ShiftLeft", "shiftKey"],
        ["ShiftRight", "shiftKey"],
        ["MetaLeft", "metaKey"],
        ["MetaRight", "metaKey"]
      ]),
      Wo = 32768,
      Ho = 1,
      vo = 10;

    function mo(kk) {
      return Math.min(Math.max(Math.round(kk), 0), 65535)
    }

    function Oo(kk, ek, Ck) {
      const Xk = function() {
          const kk = new AbortController,
            ek = {
              capture: !0,
              passive: !0,
              signal: kk.signal
            };
          let Ck = !1,
            Xk = -1 / 0,
            Sk = !1,
            Tk = !0;
          document.addEventListener("pointerover", (kk => {
            "touch" !== kk.pointerType && (Ck = oo(kk.target), Tk ||= Ck)
          }), ek);
          const wk = kk => {
            Xk = performance.now(), Sk = kk.type.startsWith("touch") || "touch" === kk.pointerType
          };
          for (const ik of So.b) window.addEventListener(ik, wk, ek);
          return document.addEventListener("visibilitychange", (() => {
            Tk ||= document.hidden
          }), ek), window.addEventListener("blur", (() => {
            const kk = navigator.userActivation,
              ek = (null === kk || void 0 === kk ? void 0 : kk.isActive) && performance.now() - Xk > So.g;
            Tk = Ck || Sk || ek
          }), {
            passive: !0,
            signal: kk.signal
          }), {
            tookItself: () => !Tk && document.hasFocus() && oo(document.activeElement),
            stop: () => {
              kk.abort(), Tk = !0
            }
          }
        }(),
        Sk = [Xk.stop],
        Tk = (kk, ek, Ck, Xk) => {
          const Tk = kk => {
            (0, sS.w)(kk) || Ck(kk)
          };
          kk.addEventListener(ek, Tk, Xk), Sk.push((() => {
            kk.removeEventListener(ek, Tk, Xk)
          }))
        },
        wk = (kk, ek) => {
          Sk.push((0, Xo.e)(kk, (kk => {
            (0, sS.w)(kk) || ek(kk)
          })))
        },
        ik = {
          capture: !0,
          passive: !0
        },
        Gk = (kk, Ck, Xk, Sk, Tk) => (!(0, To.c)() || !zo.has(kk)) && (ek(kk, Ck, Xk, Sk, Tk), !0),
        Vk = () => document.pointerLockElement === kk,
        Yk = (0, sX.f)(),
        dk = kk => {
          kk.ctrlKey && Ck.ctrlCombosAreGames() && !(0, OX.f)(kk.target) && !(0, tS.h)(kk) && kk.preventDefault()
        },
        uk = (kk, Xk, Sk) => {
          Ck.inspect(kk, Xk, !1), ek(oX.Wb.KeyUp, Xk, 0, 0, (0, DS.n)(Sk, kk.timeStamp)), Ck.keyReleased(Xk)
        },
        Kk = new Map,
        Qk = (kk, ek, Ck) => kk[Ck] || ("AltRight" === ek || "ControlLeft" === ek) && kk.getModifierState("AltGraph"),
        Jk = new Map,
        Pk = () => {
          Kk.clear(), Jk.clear()
        },
        xk = kk => {
          if (kk.isTrusted && document.hasFocus())
            for (const [ek, Ck] of Jk) Jk.delete(ek), Qk(kk, ek, Ck) || (Kk.delete(ek), uk(kk, wo.q[ek], ho(kk)))
        };
      kk.tabIndex = -1;
      let ck = 0,
        Ak = 0;
      const yk = () => {
          const ek = kk.getBoundingClientRect();
          ck = ek.left, Ak = ek.top
        },
        Uk = !Ck.canLock(),
        Rk = Uk && (0, IS.i)(navigator.userAgent);
      let lk = "mouse";
      const pk = () => !Vk() && ("mouse" === lk || !Ck.touchUiShown()),
        nk = (kk, ek, Ck) => {
          const Xk = (mo(kk.clientX - ck) | mo(kk.clientY - Ak) << 16) >>> 0;
          Gk(oX.Wb.MouseMove, oX.uc.Point, ek, Ck, Xk)
        },
        fk = () => {
          Ck.viewShown() && (0, PC.ab)()
        };
      let Zk = !1,
        ak = 0;
      const qk = () => {
        Zk && (Zk = !1, Ck.viewShown() && (0, PC._)())
      };
      Sk.push((() => {
        clearTimeout(ak)
      })), Tk(window, "keydown", (kk => {
        "Escape" === kk.key ? (0, PC.m)() : kk.repeat || (0, OX.f)(kk.target) || (Zk = !0, clearTimeout(ak), ak = window.setTimeout(qk, 0))
      }), ik), Tk(window, "keydown", (kk => {
        qk(), dk(kk), xk(kk);
        const ek = wo.q[kk.code];
        if ("number" !== typeof ek || !Ck.viewShown()) return;
        const Xk = (0, OX.f)(kk.target);
        Xk || !Ck.prevents(ek) && !Io.has(kk.code) || kk.preventDefault(), kk.repeat || Ck.inspect(kk, ek, !0), Gk(oX.Wb.KeyDown, ek, 0, 0, (0, DS.n)(ho(kk), kk.timeStamp)) && Kk.set(kk.code, ek), Xk || Ck.keyPressed(ek)
      }), {
        capture: !1,
        passive: !1
      }), Tk(window, "keyup", (kk => {
        "Escape" === kk.key && (0, PC.o)(), dk(kk), Kk.delete(kk.code), Jk.delete(kk.code), xk(kk);
        const ek = wo.q[kk.code];
        "number" === typeof ek && uk(kk, ek, ho(kk))
      }), {
        capture: !0,
        passive: !1
      }), Tk(document, "fullscreenchange", (kk => {
        document.fullscreenElement && (0, PC.B)() && !Vk() && Ue(kk), (0, PC.s)()
      }), {
        passive: !0
      });
      const bk = kk => {
        "mouse" === lk && pk() ? nk(kk, kk.movementX, kk.movementY) : Vk() ? (qo(kk.timeStamp, !0), Gk(oX.Wb.MouseMove, oX.uc.Stamped, kk.movementX, kk.movementY, (0, DS.n)(0, kk.timeStamp))) : Gk(oX.Wb.MouseMove, 0, kk.movementX, kk.movementY, 0)
      };
      let rk, Mk = !1,
        jk = null,
        Lk = 0,
        zk = null;
      const hk = kk => {
          const ek = zk;
          return !Mk || !kk.isTrusted || (null === ek || void 0 === ek ? void 0 : ek.type) !== kk.type || ("mousemove" !== kk.type && ek.button !== kk.button || (zk = null, !1))
        },
        Dk = kk => {
          const ek = rk;
          return rk = kk.buttons, ek
        },
        Ek = (kk, ek) => {
          zk = {
            type: kk,
            button: ek.button
          }
        },
        sk = kk => Mk && kk.isTrusted && "mouse" === kk.pointerType;
      wk("mousemove", (kk => {
        if (!hk(kk)) return;
        bk(kk);
        const ek = jk;
        jk = null, null !== ek && kk.isTrusted && (ek.plain && ek.x === kk.movementX && ek.y === kk.movementY ? ek.locked && Vk() && (0 !== kk.movementX || 0 !== kk.movementY) && ++Lk >= vo && (Mk = !0) : Lk = 0)
      }));
      let Ik = 0,
        tk = 0;
      const Wk = [];
      let Hk = 0,
        vk = !1;
      const mk = (kk, Xk) => {
          var Sk;
          const Tk = Xk <= 2 ? null !== (Sk = Wk[Xk]) && void 0 !== Sk ? Sk : Eo(kk) : void 0;
          void 0 !== Tk && Ck.inspect(kk, Tk, !1), ek(oX.Wb.MouseUp, Xk, kk.clientX, kk.clientY, (0, DS.n)(ho(kk), kk.timeStamp)), void 0 !== Tk && Ck.keyReleased(Tk)
        },
        Ok = (kk, ek, Ck) => {
          const Xk = kk.isTrusted && "number" === typeof kk.buttons;
          if (Ck && (Hk = Xk && 0 !== (kk.buttons & so(ek)) ? Hk | 1 << ek : Hk & ~(1 << ek)), !Xk) return; - 1 === ek && 0 !== kk.buttons && (vk = !0);
          const Sk = (tk | Ik) & Hk;
          if (0 !== Sk && (-1 !== ek || vk))
            for (let Tk = 0; Sk >> Tk !== 0; Tk++) {
              const Ck = 1 << Tk;
              Tk !== ek && 0 !== (Sk & Ck) && 0 === (kk.buttons & so(Tk)) && (Hk &= ~Ck, Ik &= ~Ck, 0 !== (tk & Ck) && (tk &= ~Ck, mk(kk, Tk)))
            }
        };
      let gk = !1,
        Nk = !1;
      const Bk = kk => {
          if ((0, To.c)()) return;
          xk(kk), Ok(kk, kk.button, !0);
          const Xk = 1 << kk.button;
          if (!Vk() && (0, PC.V)() && (0, PC.c)() && (Nk = !0, !gk)) return void(Ik |= Xk);
          Ik &= ~Xk;
          const Sk = kk.button <= 2 ? Eo(kk) : void 0;
          void 0 !== Sk && (Wk[kk.button] = Sk, Ck.inspect(kk, Sk, !0)), pk() && nk(kk, 0, 0), ek(oX.Wb.MouseDown, kk.button, kk.clientX, kk.clientY, (0, DS.n)(ho(kk), kk.timeStamp)), tk |= Xk, void 0 !== Sk && Ck.keyPressed(Sk)
        },
        Fk = kk => {
          xk(kk), Ok(kk, kk.button, !1);
          const ek = 1 << kk.button,
            Ck = 0 !== (Ik & ~tk & ek);
          Ik &= ~ek, tk &= ~ek, Ck || mk(kk, kk.button)
        };
      Tk(kk, "mousedown", (kk => {
        hk(kk) && Bk(kk)
      }), ik), Tk(window, "mouseup", (kk => {
        hk(kk) && Fk(kk)
      }), ik), Tk(kk, "contextmenu", (kk => {
        kk.preventDefault()
      }), {
        passive: !1
      });
      const ke = kk => {
        (Vk() || (0, PC.w)() && (0, HX.q)()) && (kk.ctrlKey || Yk && !document.fullscreenElement) && kk.preventDefault()
      };
      Tk(kk, "wheel", (kk => {
        ke(kk), xk(kk), Ok(kk, -1, !1), Gk(oX.Wb.Wheel, kk.deltaMode, kk.deltaX, kk.deltaY, 0)
      }), {
        capture: !0,
        passive: !1
      });
      const ee = {
          capture: !0,
          passive: !1
        },
        Ce = kk => {
          kk ? window.addEventListener("wheel", ke, ee) : window.removeEventListener("wheel", ke, ee)
        };
      Ce((0, PC.w)()), Sk.push((0, PC.F)(Ce)), Sk.push((() => {
        Ce(!1)
      }));
      const Xe = new Map,
        Se = new Set,
        oe = kk => {
          const ek = "stylus" === kk.touchType;
          for (const Ck of Xe.values())
            if (!Ck.touched && (ek || Math.abs(kk.clientX - Ck.x) <= Ho && Math.abs(kk.clientY - Ck.y) <= Ho)) return Ck.touched = !0, !0;
          return !1
        },
        Te = kk => 32767 & kk,
        we = new Set,
        ie = kk => Ck => {
          qo(Ck.timeStamp, kk === oX.Wb.TouchMove);
          const Xk = (0, DS.n)(ho(Ck), Ck.timeStamp);
          kk !== oX.Wb.TouchStart && kk !== oX.Wb.TouchMove || ((kk, Ck) => {
            const Xk = kk.touches;
            if (Xk)
              for (const Sk of we) {
                let kk = !1;
                for (let ek = 0; ek < Xk.length && !kk; ek++) kk = Te(Xk[ek].identifier) === Sk;
                kk || (we.delete(Sk), ek(oX.Wb.TouchCancel, Sk, 0, 0, Ck))
              }
          })(Ck, Xk);
          const Sk = Ck.changedTouches;
          let Tk = !1;
          for (let ek = 0; ek < Sk.length; ek++) {
            const Ck = Sk[ek];
            if (kk === oX.Wb.TouchStart && oe(Ck) && Se.add(Ck.identifier), Se.has(Ck.identifier)) {
              kk !== oX.Wb.TouchEnd && kk !== oX.Wb.TouchCancel || Se.delete(Ck.identifier), Tk = !0;
              continue
            }
            const wk = Te(Ck.identifier),
              ik = Gk(kk, wk, Ck.clientX - ck, Ck.clientY - Ak, Xk);
            Tk ||= ik, kk === oX.Wb.TouchStart ? ik && we.add(wk) : kk !== oX.Wb.TouchMove && we.delete(wk)
          }
          Tk && function(kk) {
            kk === oX.Wb.TouchStart ? Uo("mfn_touch_game") : kk === oX.Wb.TouchMove && Uo("mfn_drag_game")
          }(kk)
        },
        Ge = ie(oX.Wb.TouchStart);
      Tk(kk, "touchstart", (kk => {
        kk.preventDefault(), (0, To.c)() || (Ck.touchStarting(), Ge(kk))
      }), {
        passive: !1
      }), Tk(kk, "touchmove", ie(oX.Wb.TouchMove), ik), Tk(kk, "touchend", ie(oX.Wb.TouchEnd), ik), Tk(kk, "touchcancel", ie(oX.Wb.TouchCancel), ik);
      const Ve = kk => Wo | 32767 & kk,
        Ye = (kk, ek) => {
          Gk(kk, Ve(ek.pointerId), ek.clientX - ck, ek.clientY - Ak, (0, DS.n)(ho(ek), ek.timeStamp))
        },
        de = new Vo(fk);
      Tk(window, "pointerdown", (ek => {
        ek.isTrusted && (zk = null), lk = ek.pointerType, "mouse" === ek.pointerType && (Dk(ek), ek.target === kk ? de.end(!1) : de.press(ek.target) || fk())
      }), ik), Sk.push((() => {
        de.end(!1)
      })), Tk(kk, "pointerdown", (kk => {
        "pen" === kk.pointerType && 0 === kk.button && (0, PC.w)() && (0, HX.q)() ? (kk.preventDefault(), (0, To.c)() || (Xe.set(kk.pointerId, {
          x: kk.clientX,
          y: kk.clientY,
          touched: !1
        }), Ck.touchStarting(), Ye(oX.Wb.TouchStart, kk))) : sk(kk) && (Ek("mousedown", kk), Bk(kk))
      }), {
        passive: !1
      }), wk("pointermove", (ek => {
        if (ek.isTrusted && (zk = null), de.onPointer(ek), lk = (kk => Rk && "touch" === kk.pointerType && 0 === kk.buttons)(ek) ? "mouse" : ek.pointerType, Xe.has(ek.pointerId) && Ye(oX.Wb.TouchMove, ek), "mouse" !== lk && pk() && nk(ek, 0, 0), "mouse" !== ek.pointerType) return;
        const Ck = Dk(ek);
        if (ek.button >= 0 && void 0 !== Ck && Ck !== ek.buttons) {
          if (!sk(ek)) return;
          0 === (ek.buttons & so(ek.button)) ? (Ek("mouseup", ek), Fk(ek)) : ek.target === kk && (Ek("mousedown", ek), Bk(ek))
        } else(kk => {
          kk.isTrusted && (Mk ? (Ek("mousemove", kk), bk(kk)) : Uk || (jk = {
            x: kk.movementX,
            y: kk.movementY,
            locked: Vk(),
            plain: -1 === kk.button
          }))
        })(ek)
      })), Tk(window, "pointerup", (kk => {
        kk.isTrusted && (zk = null), de.onPointer(kk), "mouse" === kk.pointerType && Dk(kk), Xe.delete(kk.pointerId) ? Ye(oX.Wb.TouchEnd, kk) : sk(kk) && (Ek("mouseup", kk), Fk(kk))
      }), ik), Tk(window, "pointercancel", (kk => {
        de.onPointer(kk), Xe.delete(kk.pointerId) && Ye(oX.Wb.TouchCancel, kk)
      }), ik);
      let ue = 0,
        Ke = !1;
      const Qe = () => {
          ue = 0, Ke && Ck.coverHeld() || (yk(), Ck.resized())
        },
        Je = () => {
          if (Ke && Ck.coverHeld()) return;
          const kk = Ck.sizeCanvas();
          null !== kk && (Ke = !0, ek(oX.Wb.Resize, 0, kk.cssWidth, kk.cssHeight, (0, DS.h)(kk.renderScale))), yk(), Ck.resized(), 0 === ue && (ue = requestAnimationFrame(Qe))
        };
      Tk(window, "resize", Je, ik), Sk.push(Ck.watchRenderScale(Je)), Sk.push((() => {
        cancelAnimationFrame(ue)
      })), Tk(window, "focus", (kk => {
        kk.isTrusted && (ek(oX.Wb.Focus, 0, 0, 0, 0), Ck.viewShown() && (0, PC.ab)())
      }), {
        passive: !0
      });
      const Pe = () => {
          (0, PC.p)(), de.end(!1), Ik = 0
        },
        xe = () => {
          we.clear(), Xe.clear(), Se.clear()
        };
      let ce = 0,
        Ae = 0;
      Tk(window, "blur", (Xk => {
        Pe(), (0, PC.j)();
        for (const kk of Kk.keys()) {
          const ek = to.get(kk);
          void 0 !== ek && Jk.set(kk, ek)
        }
        Xk.isTrusted && ((kk => {
          for (const [Ck, Xk] of Xe) ek(oX.Wb.TouchCancel, Ve(Ck), Xk.x, Xk.y, (0, DS.n)(0, kk));
          Xe.clear()
        })(Xk.timeStamp), ek(oX.Wb.Blur, oX.K.KeepTouches, 0, 0, 0)), Yk && Xk.isTrusted && (ko((() => (0, HX.q)() && Ck.viewShown()), (() => {
          kk.focus({
            preventScroll: !0
          })
        })), clearTimeout(Ae), Ae = window.setTimeout((() => {
          if (!document.hasFocus()) {
            for (const kk of Kk.values()) uk(Xk, kk, 0);
            Pk()
          }
        }), OS)), clearTimeout(ce), ce = window.setTimeout((() => {
          document.activeElement instanceof HTMLIFrameElement && (0, HX.q)() && Ck.viewShown() && kk.focus({
            preventScroll: !0
          })
        }), 0)
      }), {
        passive: !0
      }), Sk.push((0, HX.j)((() => {
        Xk.tookItself() && (0, HX.q)() && Ck.viewShown() && kk.focus({
          preventScroll: !0
        })
      }))), Sk.push((() => {
        clearTimeout(ce), clearTimeout(Ae), clearTimeout(gS)
      })), Yk && Tk(window, "mousedown", (ek => {
        ek.isTrusted && !document.hasFocus() && (0, HX.q)() && Ck.viewShown() && (window.focus(), kk.focus({
          preventScroll: !0
        }))
      }), ik), Tk(document, "visibilitychange", (() => {
        document.hidden ? (ek(oX.Wb.Blur, 0, 0, 0, 0), xe()) : document.hasFocus() && ek(oX.Wb.Focus, 0, 0, 0, 0)
      }), {
        passive: !0
      }), Sk.push((0, To.f)((() => {
        Pe(), ek(oX.Wb.Blur, oX.K.Release, 0, 0, 0), Ck.keysReleased(), Pk(), tk = 0, xe(), ek(oX.Wb.Joystick, 0, 0, 0, 0), document.hasFocus() && ek(oX.Wb.Focus, 0, 0, 0, 0)
      })));
      const ye = () => Uk && !(0, PC.w)() ? oX.Uc.Lockless : oX.Uc.Released,
        Ue = kk => {
          Vk() && (gk = !1, Nk = !1), ek(oX.Wb.PointerLock, Vk() ? oX.Uc.Locked : ye(), 0, 0, 0), (0, PC.U)(Vk(), null === kk || void 0 === kk ? void 0 : kk.timeStamp)
        };
      return Tk(document, "pointerlockchange", Ue, {
        passive: !0
      }), Tk(document, "pointerlockerror", (() => {
        gk ||= Nk, Nk = !1, (0, PC.E)()
      }), {
        passive: !0
      }), Uk && Sk.push((0, PC.F)((() => {
        ek(oX.Wb.PointerLock, ye(), 0, 0, 0)
      }))), Je(), ek(document.hasFocus() ? oX.Wb.Focus : oX.Wb.Blur, 0, 0, 0, 0), Ue(), () => {
        for (const kk of Sk.splice(0)) kk()
      }
    }
    var go = Ck(6717),
      No = Ck(7630),
      Bo = Ck(40011),
      Fo = Ck(50);
    const kT = new Map(wo.e.map(((kk, ek) => [kk, ek]))),
      eT = ["jump", "primary-fire", "alt-fire"],
      CT = ["primary-fire", "alt-fire"];

    function XT(kk) {
      return `${Fo.c}${kk}`
    }
    const ST = ["forward", "backward", "left", "right", "sprint", "jump"];

    function oT(kk) {
      const ek = [];
      for (const Ck of kk) {
        const kk = "string" === typeof Ck ? wo.q[Ck] : void 0;
        "number" === typeof kk && ek.push(kk)
      }
      return ek
    }
    class TT {
      constructor() {
        this.keys = new Map, this.preventKeys = new Set, this.movementKeys = new Set, this.checkedDown = new Set, this.checkedUp = new Set;
        for (const [kk, ek] of Object.entries(wo.i)) this.keys.set(kk, ek);
        this.updateKeySets()
      }
      prevents(kk) {
        return this.preventKeys.has(kk)
      }
      moves(kk) {
        return this.movementKeys.has(kk)
      }
      checks(kk, ek) {
        return (ek ? this.checkedDown : this.checkedUp).has(kk)
      }
      sync(kk, ek) {
        for (const [Ck, Xk] of this.keys) {
          const Sk = kk(XT(Ck)),
            Tk = Array.isArray(Sk) ? oT(Sk) : wo.i[Ck];
          (Tk.length !== Xk.length || Tk.some(((kk, ek) => kk !== Xk[ek]))) && this.bind(Ck, Tk, ek)
        }
      }
      bind(kk, ek, Ck) {
        const Xk = kT.get(kk);
        if (void 0 !== Xk) {
          Ck(oX.Wb.Binding, 0, 0, 0, Xk | oX.G.Clear << 8);
          for (const Tk of [...ek, ...null !== (Sk = wo.m[kk]) && void 0 !== Sk ? Sk : []]) {
            var Sk;
            Ck(oX.Wb.Binding, Tk, 0, 0, Xk | oX.G.Add << 8)
          }
          this.keys.set(kk, ek), this.updateKeySets()
        }
      }
      updateKeySets() {
        this.preventKeys.clear();
        for (const Xk of wo.r)
          for (const ek of null !== (kk = this.keys.get(wo.e[Xk])) && void 0 !== kk ? kk : []) {
            var kk;
            this.preventKeys.add(ek)
          }
        this.movementKeys.clear();
        for (const Xk of ST)
          for (const kk of null !== (ek = this.keys.get(Xk)) && void 0 !== ek ? ek : []) {
            var ek;
            this.movementKeys.add(kk)
          }
        for (const [Xk, Sk] of [
            [this.checkedDown, eT],
            [this.checkedUp, CT]
          ]) {
          Xk.clear();
          for (const kk of Sk)
            for (const ek of null !== (Ck = this.keys.get(kk)) && void 0 !== Ck ? Ck : []) {
              var Ck;
              Xk.add(ek)
            }
        }
      }
    }
    var wT = Ck(8620),
      iT = Ck(43048);
    const GT = "[bloxd-wasm-client]";
    let VT = null;

    function YT(kk, ek) {
      VT && ek.writePendingInput() && VT.push(function(kk, ek) {
        let Ck = "";
        for (const Xk of ek) Ck += Xk.toString(16).padStart(2, "0");
        return Ck ? `${kk} ${Ck}` : String(kk)
      }(kk, ek.rings.input.written()))
    }
    const dT = [];

    function uT(kk, ek, Ck, Xk) {
      kk === oX.sb.InputAction && Xk === oX.Tb && dT.push(ek.getUint32(Ck, !0))
    }
    var KT = Ck(44917),
      QT = Ck(42510);
    const JT = 6e4,
      PT = 3e5;
    var xT = Ck(7231);
    var cT = Ck(42640),
      AT = Ck(42571),
      yT = Ck(42573),
      UT = Ck(44922),
      RT = Ck(6);

    function lT(kk, ek) {
      const Ck = RT.mb.encode(ek);
      ! function(kk, ek) {
        let Ck = ek >= 0 ? 2 * ek : 2 * -ek - 1;
        for (; Ck >= 128;) kk.push(Ck % 128 | 128), Ck = Math.floor(Ck / 128);
        kk.push(Ck)
      }(kk, Ck.length);
      for (const Xk of Ck) kk.push(Xk)
    }
    let pT, nT, fT;
    (() => {
      const kk = ["length", 0, 1, 33554432, 2, 67108864, 3, "a", "b", 141, 4, "d", "f", 8, 16, "c", "S1Cyk0", "u", 512, 117, "012345", 204, 223, 15, 29, 138, 226, 69, 5, 6, 152, 159, 1023, 63, 128, 12, 218, 43, 255, 217, 32, 24, 7, 18, 10, 19, 64, 130, 65535, 177, "w", "e", "g", 148, 54, "h", "resolv", "then", void 0, "postCo", "okies", 121, 95, 55296, 56319, 56320, 65536, 57343, 31, 192, 224, 240, 90, "Invalid byte index", "Invalid continuation byte", !1, 167, 165, 145, 60, "=", ";", "/", "abc", "ba7816bf8f01cfea41414", "0de5dae2223b00361a396", "177a9cb410ff61f20015a", 215, 909522486, 1549556828, 256, "6789AB", "CDEF", "6789ab", "cdef", 149, "ABCDEFGHIJKLMNOPQRSTU", "VWXYZabcdefghijklmnop", "qrstuvwxyz0123456789+", 127, 157, 195, 232, 134, 2047, 2097151, 67, 203, 221, 13, 22, 11, 25, 17, 28, 34, 39, 14, 41, 61, 1116352408, 1899447441, 1245643825, 373957723, 961987163, 1508970993, 1841331548, 1424204075, 670586216, 310598401, 607225278, 1426881987, 1925078388, 2132889090, 1680079193, 1046744716, 459576895, 272742522, 264347078, 604807628, 770255983, 1249150122, 1555081692, 1996064986, 1740746414, 1473132947, 1341970488, 1084653625, 958395405, 710438585, 113926993, 338241895, 666307205, 773529912, 1294757372, 1396182291, 1695183700, 1986661051, 2117940946, 1838011259, 1564481375, 1474664885, 1035236496, 949202525, 778901479, 694614492, 200395387, 275423344, 430227734, 506948616, 659060556, 883997877, 958139571, 1322822218, 1537002063, 1747873779, 1955562222, 2024104815, 2067236844, 1933114872, 1866530822, 1538233109, 1090935817, 965641998, 1779033703, 1150833019, 1013904242, 1521486534, 1359893119, 1694144372, 528734635, 1541459225, 9, 205, null, "Block ", "image "];

      function ek(...ek) {
        if (ek[kk[0]] = kk[6], ek[kk[1]] === kk[16] + kk[17]) return ek[kk[2]] + ek[kk[4]]
      }

      function Xk() {}
      "R35GU9V" in Xk && function(...ek) {
        function Ck(...ek) {
          return ek[kk[0]] = kk[2], ek[kk[1]][kk[2]] * kk[5] + (ek[kk[1]][kk[1]] < kk[1] ? kk[3] | ek[kk[1]][kk[1]] : ek[kk[1]][kk[1]])
        }

        function Xk(...ek) {
          switch (ek[kk[0]] = kk[2], ((ek[kk[1]] & kk[3]) !== kk[1]) * kk[2] + (ek[kk[1]] < kk[1]) * kk[4]) {
            case kk[1]:
              return [ek[kk[1]] % kk[3], Math.trunc(ek[kk[1]] / kk[5])];
            case kk[2]:
              return [ek[kk[1]] % kk[3] - kk[3], Math.trunc(ek[kk[1]] / kk[5]) + kk[2]];
            case kk[4]:
              return [((ek[kk[1]] + kk[3]) % kk[3] + kk[3]) % kk[3], Math.round(ek[kk[1]] / kk[5])];
            case kk[6]:
              return [ek[kk[1]] % kk[3], Math.trunc(ek[kk[1]] / kk[5])]
          }
        }
        ek[kk[0]] = kk[1], dk(ek[kk[7]] = Ck([kk[4], kk[10]]), ek[kk[8]] = Ck([kk[2], kk[4]]), ek[-kk[9]] = ek[kk[7]] + ek[kk[8]], ek[kk[11]] = ek[-kk[9]] - ek[kk[8]], ek[kk[10]] = ek[kk[11]] * kk[4], ek[kk[12]] = ek[kk[10]] / kk[4], console.log(Xk(ek[-kk[9]])), console.log(Xk(ek[kk[11]])), console.log(Xk(ek[kk[10]])), console.log(Xk(ek[kk[12]])))
      }();
      const Sk = (kk[1], RT[kk[50]])("aGFyZHdhcmVDb25jdXJyZW5jeQ=="),
        Tk = (kk[1], RT[kk[50]])("QkFCWUxPTg=="),
        wk = (kk[1], RT[kk[50]])("QW5kZXNpdGU="),
        ik = (kk[1], RT[kk[50]])("U21vb3RoIEdyYW5pdGU="),
        Gk = (kk[1], RT[kk[50]])("RGlvcml0ZQ=="),
        Vk = async (ek, Sk, Tk, wk) => {
          const [{
            clientSideServerUrls: ik
          }, {
            HttpPayloadType: Gk,
            ["postJsonWithMetricsCookiesAndCustomRespons" + kk[51]]: Vk
          }] = await Promise.all([Promise[kk[56] + kk[51]]()[kk[57]](((...ek) => (ek[kk[0]] = kk[1], "thIQfG" in Xk && function(...ek) {
            dk(ek[kk[0]] = kk[1], ek[kk[7]] = function(...ek) {
              for (dk(ek[kk[0]] = kk[2], ek[kk[2]] = kk[1], ek[-kk[53]] = {}, ek[kk[27]] = kk[1], ek[kk[54]] = kk[1], ek[kk[28]] = kk[1], ek[kk[12]] = ek[kk[1]].length), ek[kk[52]] = kk[1]; ek[kk[52]] < ek[kk[12]]; ek[kk[52]]++) {
                for (dk(ek[-kk[53]] = {}, ek[kk[27]] = kk[1], ek[kk[54]] = kk[2]), ek[kk[55]] = ek[kk[52]] + kk[2]; ek[kk[55]] < ek[kk[12]]; ek[kk[55]]++) ek[kk[1]][ek[kk[52]]].x !== ek[kk[1]][ek[kk[55]]].x || ek[kk[1]][ek[kk[52]]].y !== ek[kk[1]][ek[kk[55]]].y ? (ek[kk[1]][ek[kk[52]]].y === ek[kk[1]][ek[kk[55]]].y ? ek[kk[28]] = Number.MAX_SAFE_INTEGER : ek[kk[28]] = (ek[kk[1]][ek[kk[52]]].x - ek[kk[1]][ek[kk[55]]].x) / (ek[kk[1]][ek[kk[52]]].y - ek[kk[1]][ek[kk[55]]].y), ek[-kk[53]][ek[kk[28]]] || (ek[-kk[53]][ek[kk[28]]] = kk[1]), dk(ek[-kk[53]][ek[kk[28]]]++, ek[kk[27]] = Math.max(ek[kk[27]], ek[-kk[53]][ek[kk[28]]]))) : ek[kk[54]]++;
                dk(ek[kk[27]] += ek[kk[54]], ek[kk[2]] = Math.max(ek[kk[2]], ek[kk[27]]))
              }
              return ek[kk[2]]
            }, console.log(ek[kk[7]]))
          }(), Ck(1522)))), Promise[kk[56] + kk[51]]()[kk[57]]((() => Ck(1420)))]), Yk = ik.getHttpUrlFromWebSocketUrl(ek.endpoint), uk = ek[kk[59] + kk[60]] === kk[194] ? kk[58] : await ek[kk[59] + kk[60]]();
          await Vk("" + Yk + Sk, Tk, {
            retries: wk
          }, Gk.blob, uk)
        };
      pT = async (ek, Ck) => {
        "oB2Yo3" in Xk && function(...ek) {
          dk(ek[kk[0]] = kk[1], ek[kk[2]] = function(...ek) {
            for (dk(ek[kk[0]] = kk[2], ek[kk[7]] = ek[kk[1]].length, ek[kk[4]] = [], ek[kk[15]] = kk[1]), ek[-kk[61]] = kk[1]; ek[-kk[61]] < ek[kk[7]]; ek[-kk[61]]++) ek[kk[4]].push(ek[-kk[61]] !== kk[1] && ek[kk[1]][ek[-kk[61]]] > ek[kk[1]][ek[-kk[61]] - kk[2]] ? ek[kk[4]][ek[-kk[61]] - kk[2]] + kk[2] : kk[2]);
            for (ek[kk[51]] = ek[kk[7]] - kk[2]; ek[kk[51]] >= kk[1]; ek[kk[51]]--) ek[kk[51]] !== ek[kk[7]] - kk[2] && ek[kk[1]][ek[kk[51]]] > ek[kk[1]][ek[kk[51]] + kk[2]] && (ek[kk[4]][ek[kk[51]]] = Math.max(ek[kk[4]][ek[kk[51]]], ek[kk[4]][ek[kk[51]] + kk[2]] + kk[2])), ek[kk[15]] += ek[kk[4]][ek[kk[51]]];
            return ek[kk[15]]
          }, console.log(ek[kk[2]]))
        }();
        const Sk = function(kk, ek, Ck, Xk) {
          const Sk = [];
          lT(Sk, kk), lT(Sk, ek), lT(Sk, Ck);
          for (const Tk of Xk) Sk.push(Tk);
          return Sk
        }(ek.game, ek.lobby, ek.sessionId, Ck);
        try {
          function Tk() {
            ! function(...ek) {
              function Ck(...ek) {
                for (dk(ek[kk[0]] = kk[2], ek[kk[7]] = [], ek[kk[4]] = kk[1], ek[-kk[62]] = ek[kk[1]].length, ek[kk[10]] = kk[58], ek[kk[51]] = kk[58]); ek[kk[4]] < ek[-kk[62]];) dk(ek[kk[10]] = ek[kk[1]].charCodeAt(ek[kk[4]]++), ek[kk[10]] >= kk[63] && ek[kk[10]] <= kk[64] && ek[kk[4]] < ek[-kk[62]] ? (ek[kk[51]] = ek[kk[1]].charCodeAt(ek[kk[4]]++), (64512 & ek[kk[51]]) == kk[65] ? ek[kk[7]].push(((ek[kk[10]] & kk[32]) << kk[44]) + (ek[kk[51]] & kk[32]) + kk[66]) : (ek[kk[7]].push(ek[kk[10]]), ek[kk[4]]--)) : ek[kk[7]].push(ek[kk[10]]));
                return ek[kk[7]]
              }

              function Xk(...ek) {
                if (ek[kk[0]] = kk[2], ek[kk[1]] >= kk[63] && ek[kk[1]] <= kk[67]) throw Error("Lone surrogate U+" + ek[kk[1]].toString(kk[14]).toUpperCase() + " is not a scalar value")
              }

              function Sk(...Ck) {
                return Ck[kk[0]] = kk[4], ek[kk[2]](Ck[kk[1]] >> Ck[kk[2]] & kk[33] | kk[34])
              }

              function Tk(...Ck) {
                return Ck[kk[0]] = kk[2], (4294967168 & Ck[kk[1]]) == kk[1] ? ek[kk[2]](Ck[kk[1]]) : (Ck[kk[2]] = "", (4294965248 & Ck[kk[1]]) == kk[1] ? Ck[kk[2]] = ek[kk[2]](Ck[kk[1]] >> kk[29] & kk[68] | kk[69]) : (4294901760 & Ck[kk[1]]) == kk[1] ? dk(Xk(Ck[kk[1]]), Ck[kk[2]] = ek[kk[2]](Ck[kk[1]] >> kk[35] & kk[23] | kk[70]), Ck[kk[2]] += Sk(Ck[kk[1]], kk[29])) : (4292870144 & Ck[kk[1]]) == kk[1] && dk(Ck[kk[2]] = ek[kk[2]](Ck[kk[1]] >> kk[43] & kk[42] | kk[71]), Ck[kk[2]] += Sk(Ck[kk[1]], kk[35]), Ck[kk[2]] += Sk(Ck[kk[1]], kk[29])), Ck[kk[2]] += ek[kk[2]](Ck[kk[1]] & kk[33] | kk[34]), Ck[kk[2]])
              }

              function wk(...Ck) {
                if (Ck[kk[0]] = kk[1], ek[kk[8]] >= ek[kk[15]]) throw Error(kk[73]);
                if (dk(Ck[kk[8]] = ek[kk[30]][ek[kk[8]]] & kk[38], ek[kk[8]]++), (Ck[kk[8]] & kk[69]) == kk[34]) return Ck[kk[8]] & kk[33];
                throw Error(kk[74])
              }

              function ik(...Ck) {
                if (dk(Ck[kk[0]] = kk[1], Ck[kk[34]] = kk[58], Ck[kk[2]] = kk[58], Ck[kk[4]] = kk[58], Ck[kk[11]] = kk[58], Ck[kk[10]] = kk[58]), ek[kk[8]] > ek[kk[15]]) throw Error(kk[73]);
                if (ek[kk[8]] == ek[kk[15]]) return kk[75];
                if (dk(Ck[kk[34]] = ek[kk[30]][ek[kk[8]]] & kk[38], ek[kk[8]]++), (Ck[kk[34]] & kk[34]) == kk[1]) return Ck[kk[34]];
                if ((Ck[kk[34]] & kk[70]) == kk[69]) {
                  if (dk(Ck[kk[2]] = wk(), Ck[kk[10]] = (Ck[kk[34]] & kk[68]) << kk[29] | Ck[kk[2]]), Ck[kk[10]] >= kk[34]) return Ck[kk[10]];
                  throw Error(kk[74])
                }
                if ((Ck[kk[34]] & kk[71]) == kk[70]) {
                  if (dk(Ck[kk[2]] = wk(), Ck[kk[4]] = wk(), Ck[kk[10]] = (Ck[kk[34]] & kk[23]) << kk[35] | Ck[kk[2]] << kk[29] | Ck[kk[4]]), Ck[kk[10]] >= 2048) return Xk(Ck[kk[10]]), Ck[kk[10]];
                  throw Error(kk[74])
                }
                if ((248 & Ck[kk[34]]) == kk[71] && (dk(Ck[kk[2]] = wk(), Ck[kk[4]] = wk(), Ck[kk[11]] = wk(), Ck[kk[10]] = (Ck[kk[34]] & kk[42]) << kk[43] | Ck[kk[2]] << kk[35] | Ck[kk[4]] << kk[29] | Ck[kk[11]]), Ck[kk[10]] >= kk[66] && Ck[kk[10]] <= 1114111)) return Ck[kk[10]];
                throw Error("Invalid UTF-8 detected")
              }
              dk(ek[kk[0]] = kk[2], ek[kk[2]] = String.fromCharCode), dk(ek[kk[30]] = kk[58], ek[kk[15]] = kk[58], ek[kk[8]] = kk[58]), dk(ek[kk[1]].version = "3.0.0", ek[kk[1]].encode = function(...ek) {
                for (dk(ek[kk[0]] = kk[2], ek[kk[7]] = Ck(ek[kk[1]]), ek[-kk[72]] = ek[kk[7]].length, ek[kk[15]] = -kk[2], ek[kk[11]] = kk[58], ek[kk[28]] = ""); ++ek[kk[15]] < ek[-kk[72]];) dk(ek[kk[11]] = ek[kk[7]][ek[kk[15]]], ek[kk[28]] += Tk(ek[kk[11]]));
                return ek[kk[28]]
              }, ek[kk[1]].decode = function(...Xk) {
                for (dk(Xk[kk[0]] = kk[2], ek[kk[30]] = Ck(Xk[kk[1]]), ek[kk[15]] = ek[kk[30]].length, ek[kk[8]] = kk[1], Xk[kk[7]] = [], Xk[kk[8]] = kk[58]);
                  (Xk[kk[8]] = ik()) !== kk[75];) Xk[kk[7]].push(Xk[kk[8]]);
                return function(...Ck) {
                  for (dk(Ck[kk[0]] = kk[2], Ck[kk[7]] = Ck[kk[1]].length, Ck[kk[8]] = -kk[2], Ck[kk[6]] = kk[58], Ck[kk[10]] = ""); ++Ck[kk[8]] < Ck[kk[7]];) Ck[kk[6]] = Ck[kk[1]][Ck[kk[8]]], Ck[kk[6]] > kk[48] && dk(Ck[kk[6]] -= kk[66], Ck[kk[10]] += ek[kk[2]](Ck[kk[6]] >>> kk[44] & kk[32] | kk[63]), Ck[kk[6]] = kk[65] | Ck[kk[6]] & kk[32]), Ck[kk[10]] += ek[kk[2]](Ck[kk[6]]);
                  return Ck[kk[10]]
                }(Xk[kk[7]])
              })
            }("undefined" === typeof exports ? this.utf8 = {} : exports)
          }
          "kaIoJ6P" in Xk && Tk(), await Vk(ek, "/persisted/keep-alive", {
            type: "Sd",
            data: Sk
          }, kk[6])
        } catch (wk) {
          console.warn(wk)
        }
      };
      const Yk = (...ek) => (ek[kk[0]] = kk[4], Object.getOwnPropertyDescriptor(ek[kk[1]], ek[kk[2]]));

      function dk() {
        dk = function() {}
      }
      nT = (...ek) => {
        if (ek[kk[0]] = kk[1], "godoI9m" in Xk && function(...ek) {
            ek[kk[0]] = kk[1]
          }(), (kk[1], RT.M)(), Yk(navigator, Sk) !== kk[58]) {
          function Ck(...ek) {
            dk(ek[kk[0]] = kk[1], ek[kk[7]] = function(...ek) {
              for (dk(ek[kk[0]] = kk[2], ek[-kk[77]] = kk[1], ek[-kk[76]] = {}, ek[kk[6]] = kk[1], ek[kk[10]] = kk[1], ek[kk[51]] = kk[1], ek[kk[12]] = ek[kk[1]].length), ek[kk[42]] = kk[1]; ek[kk[42]] < ek[kk[12]]; ek[kk[42]]++) {
                for (dk(ek[-kk[76]] = {}, ek[kk[6]] = kk[1], ek[kk[10]] = kk[2]), ek[kk[13]] = ek[kk[42]] + kk[2]; ek[kk[13]] < ek[kk[12]]; ek[kk[13]]++) ek[kk[1]][ek[kk[42]]].x !== ek[kk[1]][ek[kk[13]]].x || ek[kk[1]][ek[kk[42]]].y !== ek[kk[1]][ek[kk[13]]].y ? (ek[kk[1]][ek[kk[42]]].y === ek[kk[1]][ek[kk[13]]].y ? ek[kk[51]] = Number.MAX_SAFE_INTEGER : ek[kk[51]] = (ek[kk[1]][ek[kk[42]]].x - ek[kk[1]][ek[kk[13]]].x) / (ek[kk[1]][ek[kk[42]]].y - ek[kk[1]][ek[kk[13]]].y), ek[-kk[76]][ek[kk[51]]] || (ek[-kk[76]][ek[kk[51]]] = kk[1]), dk(ek[-kk[76]][ek[kk[51]]]++, ek[kk[6]] = Math.max(ek[kk[6]], ek[-kk[76]][ek[kk[51]]]))) : ek[kk[10]]++;
                dk(ek[kk[6]] += ek[kk[10]], ek[-kk[77]] = Math.max(ek[-kk[77]], ek[kk[6]]))
              }
              return ek[-kk[77]]
            }, console.log(ek[kk[7]]))
          }
          return "G7BMZu" in Xk && Ck(), wk
        }
        if (Yk(window, Tk) === kk[58]) {
          function Vk(...ek) {
            ek[kk[0]] = kk[1];
            const Ck = require("path"),
              {
                version: Xk
              } = require("../../package"),
              {
                version: Sk
              } = require("@redacted/enterprise-plugin/package"),
              {
                version: Tk
              } = require("@redacted/components/package"),
              {
                sdkVersion: wk
              } = require("@redacted/enterprise-plugin");
            require("../utils/isStandaloneExecutable"), require("./resolve-local-redacted-path"), Ck.resolve(__dirname, "../redacted.js")
          }
          return "DbHg9CE" in Xk && Vk(), ik
        }
        return Gk
      }, fT = async Sk => {
        "MmvDVt" in Xk && function(...ek) {
          dk(ek[kk[0]] = kk[1], ek[kk[7]] = function(...ek) {
            for (dk(ek[kk[0]] = kk[2], ek[kk[7]] = kk[1], ek[kk[8]] = {}, ek[kk[15]] = kk[1], ek[kk[78]] = kk[1], ek[kk[28]] = kk[1], ek[kk[12]] = ek[kk[1]].length), ek[kk[42]] = kk[1]; ek[kk[42]] < ek[kk[12]]; ek[kk[42]]++) {
              for (dk(ek[kk[8]] = {}, ek[kk[15]] = kk[1], ek[kk[78]] = kk[2]), ek[kk[13]] = ek[kk[42]] + kk[2]; ek[kk[13]] < ek[kk[12]]; ek[kk[13]]++) ek[kk[1]][ek[kk[42]]].x !== ek[kk[1]][ek[kk[13]]].x || ek[kk[1]][ek[kk[42]]].y !== ek[kk[1]][ek[kk[13]]].y ? (ek[kk[1]][ek[kk[42]]].y === ek[kk[1]][ek[kk[13]]].y ? ek[kk[28]] = Number.MAX_SAFE_INTEGER : ek[kk[28]] = (ek[kk[1]][ek[kk[42]]].x - ek[kk[1]][ek[kk[13]]].x) / (ek[kk[1]][ek[kk[42]]].y - ek[kk[1]][ek[kk[13]]].y), ek[kk[8]][ek[kk[28]]] || (ek[kk[8]][ek[kk[28]]] = kk[1]), dk(ek[kk[8]][ek[kk[28]]]++, ek[kk[15]] = Math.max(ek[kk[15]], ek[kk[8]][ek[kk[28]]]))) : ek[kk[78]]++;
              dk(ek[kk[15]] += ek[kk[78]], ek[kk[7]] = Math.max(ek[kk[7]], ek[kk[15]]))
            }
            return ek[kk[7]]
          }, console.log(ek[kk[7]]))
        }();
        try {
          function Tk(...ek) {
            ek[kk[0]] = kk[1]
          }
          "bsHZjr" in Xk && Tk();
          const wk = nT(),
            {
              retryTransientHttpFailures: Gk
            } = await Promise[kk[56] + kk[51]]()[kk[57]](((...Sk) => (Sk[kk[0]] = kk[1], "WVk2qu" in Xk && function(...Ck) {
              dk(Ck[kk[0]] = kk[1], Ck[kk[7]] = function(...Ck) {
                function Xk(...ek) {
                  return ek[kk[0]] = kk[2], Vk(ik(Kk(ek[kk[1]])))
                }

                function Sk(...ek) {
                  return ek[kk[0]] = kk[4], Vk(Gk(Kk(ek[kk[1]]), Kk(ek[kk[2]])))
                }

                function Tk(...ek) {
                  return ek[kk[0]] = kk[4], Yk(Gk(Kk(ek[kk[1]]), Kk(ek[kk[2]])))
                }

                function wk(...ek) {
                  return ek[kk[0]] = kk[6], uk(Gk(Kk(ek[kk[1]]), Kk(ek[kk[2]])), ek[kk[4]])
                }

                function ik(...ek) {
                  return ek[kk[0]] = kk[2], Jk(pk(Qk(ek[kk[1]]), ek[kk[1]].length * kk[13]))
                }

                function Gk(...Ck) {
                  dk(Ck[kk[0]] = kk[4], Ck[-kk[87]] = Qk(Ck[kk[1]])), Ck[-kk[87]].length > kk[14] && (Ck[-kk[87]] = pk(Ck[-kk[87]], Ck[kk[1]].length * kk[13]));
                  var Xk = Array(kk[14]),
                    Sk = Array(kk[14]);
                  for (Ck[kk[6]] = kk[1]; Ck[kk[6]] < kk[14]; Ck[kk[6]]++) dk(Xk[Ck[kk[6]]] = Ck[-kk[87]][Ck[kk[6]]] ^ kk[88], Sk[Ck[kk[6]]] = Ck[-kk[87]][Ck[kk[6]]] ^ kk[89]);
                  return Ck[kk[15]] = pk(Xk.concat(Qk(Ck[kk[2]])), kk[18] + Ck[kk[2]].length * kk[13]), Jk(pk(Sk.concat(Ck[kk[15]]), ek(kk[16] + kk[17], kk[18], kk[90])))
                }

                function Vk(...ek) {
                  ek[kk[0]] = kk[2];
                  try {
                    Ck[kk[7]]
                  } catch (Sk) {
                    Ck[kk[7]] = kk[1]
                  }
                  for (dk(ek[kk[95]] = Ck[kk[7]] ? kk[20] + kk[91] + kk[92] : kk[20] + kk[93] + kk[94], ek[kk[4]] = "", ek[kk[6]] = kk[58]), ek[kk[10]] = kk[1]; ek[kk[10]] < ek[kk[1]].length; ek[kk[10]]++) dk(ek[kk[6]] = ek[kk[1]].charCodeAt(ek[kk[10]]), ek[kk[4]] += ek[kk[95]].charAt(ek[kk[6]] >>> kk[10] & kk[23]) + ek[kk[95]].charAt(ek[kk[6]] & kk[23]));
                  return ek[kk[4]]
                }

                function Yk(...ek) {
                  ek[kk[0]] = kk[2];
                  try {
                    Ck[kk[2]]
                  } catch (Sk) {
                    Ck[kk[2]] = ""
                  }
                  for (dk(ek[kk[7]] = kk[96] + kk[97] + kk[98] + kk[82], ek[kk[99]] = "", ek[kk[15]] = ek[kk[1]].length), ek[-kk[100]] = kk[1]; ek[-kk[100]] < ek[kk[15]]; ek[-kk[100]] += kk[6])
                    for (ek[kk[28]] = ek[kk[1]].charCodeAt(ek[-kk[100]]) << kk[14] | (ek[-kk[100]] + kk[2] < ek[kk[15]] ? ek[kk[1]].charCodeAt(ek[-kk[100]] + kk[2]) << kk[13] : kk[1]) | (ek[-kk[100]] + kk[4] < ek[kk[15]] ? ek[kk[1]].charCodeAt(ek[-kk[100]] + kk[4]) : kk[1]), ek[kk[101]] = kk[1]; ek[kk[101]] < kk[10]; ek[kk[101]]++) ek[-kk[100]] * kk[13] + ek[kk[101]] * kk[29] > ek[kk[1]].length * kk[13] ? ek[kk[99]] += Ck[kk[2]] : ek[kk[99]] += ek[kk[7]].charAt(ek[kk[28]] >>> kk[29] * (kk[6] - ek[kk[101]]) & kk[33]);
                  return ek[kk[99]]
                }

                function uk(...ek) {
                  var Ck, Xk, Sk, Tk;
                  for (dk(ek[kk[0]] = kk[4], ek[kk[4]] = ek[kk[2]].length, ek[kk[6]] = Array()), ek[kk[15]] = Array(Math.ceil(ek[kk[1]].length / kk[4])), Ck = kk[1]; Ck < ek[kk[15]].length; Ck++) ek[kk[15]][Ck] = ek[kk[1]].charCodeAt(Ck * kk[4]) << kk[13] | ek[kk[1]].charCodeAt(Ck * kk[4] + kk[2]);
                  for (; ek[kk[15]].length > kk[1];) {
                    for (dk(Tk = Array(), Sk = kk[1]), Ck = kk[1]; Ck < ek[kk[15]].length; Ck++) dk(Sk = (Sk << kk[14]) + ek[kk[15]][Ck], Xk = Math.floor(Sk / ek[kk[4]]), Sk -= Xk * ek[kk[4]]), (Tk.length > kk[1] || Xk > kk[1]) && (Tk[Tk.length] = Xk);
                    dk(ek[kk[6]][ek[kk[6]].length] = Sk, ek[kk[15]] = Tk)
                  }
                  for (ek[kk[11]] = "", Ck = ek[kk[6]].length - kk[2]; Ck >= kk[1]; Ck--) ek[kk[11]] += ek[kk[2]].charAt(ek[kk[6]][Ck]);
                  for (ek[kk[102]] = Math.ceil(ek[kk[1]].length * kk[13] / (Math.log(ek[kk[2]].length) / Math.log(kk[4]))), Ck = ek[kk[11]].length; Ck < ek[kk[102]]; Ck++) ek[kk[11]] = ek[kk[2]][kk[1]] + ek[kk[11]];
                  return ek[kk[11]]
                }

                function Kk(...ek) {
                  var Ck, Xk;
                  for (dk(ek[kk[0]] = kk[2], ek[kk[7]] = "", ek[kk[103]] = -kk[2]); ++ek[kk[103]] < ek[kk[1]].length;) dk(Ck = ek[kk[1]].charCodeAt(ek[kk[103]]), Xk = ek[kk[103]] + kk[2] < ek[kk[1]].length ? ek[kk[1]].charCodeAt(ek[kk[103]] + kk[2]) : kk[1]), kk[63] <= Ck && Ck <= kk[64] && kk[65] <= Xk && Xk <= kk[67] && dk(Ck = kk[66] + ((Ck & kk[32]) << kk[44]) + (Xk & kk[32]), ek[kk[103]]++), Ck <= kk[99] ? ek[kk[7]] += String.fromCharCode(Ck) : Ck <= kk[104] ? ek[kk[7]] += String.fromCharCode(kk[69] | Ck >>> kk[29] & kk[68], kk[34] | Ck & kk[33]) : Ck <= kk[48] ? ek[kk[7]] += String.fromCharCode(kk[70] | Ck >>> kk[35] & kk[23], kk[34] | Ck >>> kk[29] & kk[33], kk[34] | Ck & kk[33]) : Ck <= kk[105] && (ek[kk[7]] += String.fromCharCode(kk[71] | Ck >>> kk[43] & kk[42], kk[34] | Ck >>> kk[35] & kk[33], kk[34] | Ck >>> kk[29] & kk[33], kk[34] | Ck & kk[33]));
                  return ek[kk[7]]
                }

                function Qk(...ek) {
                  for (dk(ek[kk[0]] = kk[2], ek[kk[7]] = Array(ek[kk[1]].length >> kk[4])), ek[-kk[108]] = kk[1]; ek[-kk[108]] < ek[kk[7]].length; ek[-kk[108]]++) ek[kk[7]][ek[-kk[108]]] = kk[1];
                  for (ek[-kk[108]] = kk[1]; ek[-kk[108]] < ek[kk[1]].length * kk[13]; ek[-kk[108]] += kk[13]) ek[kk[7]][ek[-kk[108]] >> kk[28]] |= (ek[kk[1]].charCodeAt(ek[-kk[108]] / kk[13]) & kk[38]) << kk[41] - ek[-kk[108]] % kk[40];
                  return ek[kk[7]]
                }

                function Jk(...ek) {
                  for (dk(ek[kk[0]] = kk[2], ek[kk[7]] = ""), ek[kk[4]] = kk[1]; ek[kk[4]] < ek[kk[1]].length * kk[40]; ek[kk[4]] += kk[13]) ek[kk[7]] += String.fromCharCode(ek[kk[1]][ek[kk[4]] >> kk[28]] >>> kk[41] - ek[kk[4]] % kk[40] & kk[38]);
                  return ek[kk[7]]
                }

                function Pk(...ek) {
                  return ek[kk[0]] = kk[4], ek[kk[1]] >>> ek[kk[2]] | ek[kk[1]] << kk[40] - ek[kk[2]]
                }

                function xk(...ek) {
                  return ek[kk[0]] = kk[4], ek[kk[1]] >>> ek[kk[2]]
                }

                function ck(...ek) {
                  return ek[kk[0]] = kk[6], ek[kk[1]] & ek[kk[2]] ^ ~ek[kk[1]] & ek[kk[4]]
                }

                function Ak(...ek) {
                  return ek[kk[0]] = kk[6], ek[kk[1]] & ek[kk[2]] ^ ek[kk[1]] & ek[kk[4]] ^ ek[kk[2]] & ek[kk[4]]
                }

                function yk(...ek) {
                  return ek[kk[0]] = kk[2], Pk(ek[kk[1]], kk[4]) ^ Pk(ek[kk[1]], kk[109]) ^ Pk(ek[kk[1]], kk[110])
                }

                function Uk(...ek) {
                  return ek[kk[0]] = kk[2], Pk(ek[kk[1]], kk[29]) ^ Pk(ek[kk[1]], kk[111]) ^ Pk(ek[kk[1]], kk[112])
                }

                function Rk(...ek) {
                  return ek[kk[0]] = kk[2], Pk(ek[kk[1]], kk[42]) ^ Pk(ek[kk[1]], kk[43]) ^ xk(ek[kk[1]], kk[6])
                }

                function lk(...ek) {
                  return ek[kk[0]] = kk[2], Pk(ek[kk[1]], kk[113]) ^ Pk(ek[kk[1]], kk[45]) ^ xk(ek[kk[1]], kk[44])
                }

                function pk(...ek) {
                  var Xk, Sk, Tk, wk, ik, Gk, Vk, Yk, uk, Kk, Qk, Jk;
                  for (dk(ek[kk[0]] = kk[4], ek[kk[4]] = new Array(kk[184], -kk[185], kk[186], -kk[187], kk[188], -kk[189], kk[190], kk[191]), ek[kk[6]] = new Array(kk[46])), dk(ek[kk[1]][ek[kk[2]] >> kk[28]] |= kk[34] << kk[41] - ek[kk[2]] % kk[40], ek[kk[1]][(ek[kk[2]] + kk[46] >> kk[192] << kk[10]) + kk[23]] = ek[kk[2]]), uk = kk[1]; uk < ek[kk[1]].length; uk += kk[14]) {
                    for (dk(Xk = ek[kk[4]][kk[1]], Sk = ek[kk[4]][kk[2]], Tk = ek[kk[4]][kk[4]], wk = ek[kk[4]][kk[6]], ik = ek[kk[4]][kk[10]], Gk = ek[kk[4]][kk[28]], Vk = ek[kk[4]][kk[29]], Yk = ek[kk[4]][kk[42]]), Kk = kk[1]; Kk < kk[46]; Kk++) dk(Kk < kk[14] ? ek[kk[6]][Kk] = ek[kk[1]][Kk + uk] : ek[kk[6]][Kk] = nk(nk(nk(lk(ek[kk[6]][Kk - kk[4]]), ek[kk[6]][Kk - kk[42]]), Rk(ek[kk[6]][Kk - kk[23]])), ek[kk[6]][Kk - kk[14]]), Qk = nk(nk(nk(nk(Yk, Uk(ik)), ck(ik, Gk, Vk)), Ck[-kk[193]][Kk]), ek[kk[6]][Kk]), Jk = nk(yk(Xk), Ak(Xk, Sk, Tk)), Yk = Vk, Vk = Gk, Gk = ik, ik = nk(wk, Qk), wk = Tk, Tk = Sk, Sk = Xk, Xk = nk(Qk, Jk));
                    dk(ek[kk[4]][kk[1]] = nk(Xk, ek[kk[4]][kk[1]]), ek[kk[4]][kk[2]] = nk(Sk, ek[kk[4]][kk[2]]), ek[kk[4]][kk[4]] = nk(Tk, ek[kk[4]][kk[4]]), ek[kk[4]][kk[6]] = nk(wk, ek[kk[4]][kk[6]]), ek[kk[4]][kk[10]] = nk(ik, ek[kk[4]][kk[10]]), ek[kk[4]][kk[28]] = nk(Gk, ek[kk[4]][kk[28]]), ek[kk[4]][kk[29]] = nk(Vk, ek[kk[4]][kk[29]]), ek[kk[4]][kk[42]] = nk(Yk, ek[kk[4]][kk[42]]))
                  }
                  return ek[kk[4]]
                }

                function nk(...ek) {
                  return dk(ek[kk[0]] = kk[4], ek[kk[7]] = (ek[kk[1]] & kk[48]) + (ek[kk[2]] & kk[48]), ek[kk[8]] = (ek[kk[1]] >> kk[14]) + (ek[kk[2]] >> kk[14]) + (ek[kk[7]] >> kk[14])), ek[kk[8]] << kk[14] | ek[kk[7]] & kk[48]
                }
                return dk(Ck[kk[0]] = kk[1], Ck[kk[7]] = kk[1], Ck[kk[2]] = ""), Ck[-kk[193]] = new Array(kk[120], kk[121], -kk[122], -kk[123], kk[124], kk[125], -kk[126], -kk[127], -kk[128], kk[129], kk[130], kk[131], kk[132], -kk[133], -kk[134], -kk[135], -kk[136], -kk[137], kk[138], kk[139], kk[140], kk[141], kk[142], kk[143], -kk[144], -kk[145], -kk[146], -kk[147], -kk[148], -kk[149], kk[150], kk[151], kk[152], kk[153], kk[154], kk[155], kk[156], kk[157], -kk[158], -kk[159], -kk[160], -kk[161], -kk[162], -kk[163], -kk[164], -kk[165], -kk[166], kk[167], kk[168], kk[169], kk[170], kk[171], kk[172], kk[173], kk[174], kk[175], kk[176], kk[177], -kk[178], -kk[179], -kk[180], -kk[181], -kk[182], -kk[183]), {
                  hex: Xk,
                  b64: Tk,
                  any: wk,
                  hex_hmac: Sk,
                  b64_hmac: Tk,
                  any_hmac: wk
                }
              }(), console.log(Ck[kk[7]]))
            }(), Ck(2529))));
          await Gk(kk[195] + kk[196] + "post", ((...ek) => (ek[kk[0]] = kk[1], "dsH4GK8" in Xk && function(...ek) {
            ek[kk[0]] = kk[1]
          }(), Vk(Sk, "/images/" + wk + ".png", {
            block: wk
          }, kk[1]))), 8e3)
        } catch (ik) {
          function uk(...ek) {
            dk(ek[kk[0]] = kk[1], ek[kk[7]] = function(...Ck) {
              return dk(Ck[kk[0]] = kk[6], Ck[kk[7]] = {}), Ck[kk[4]].length !== Ck[kk[1]].length + Ck[kk[2]].length ? kk[75] : ek[kk[8]](Ck[kk[1]], Ck[kk[2]], Ck[kk[4]], kk[1], kk[1], kk[1], Ck[kk[7]])
            }, ek[kk[8]] = function(...Ck) {
              return dk(Ck[kk[0]] = kk[42], Ck[kk[7]] = kk[75]), Ck[kk[28]] >= Ck[kk[4]].length || (Ck[kk[29]]["" + Ck[kk[6]] + Ck[kk[10]] + Ck[kk[28]]] !== kk[58] ? Ck[kk[29]]["" + Ck[kk[6]] + Ck[kk[10]] + Ck[kk[28]]] : (Ck[kk[4]][Ck[kk[28]]] === Ck[kk[1]][Ck[kk[6]]] && Ck[kk[4]][Ck[kk[28]]] === Ck[kk[2]][Ck[kk[10]]] ? Ck[kk[7]] = ek[kk[8]](Ck[kk[1]], Ck[kk[2]], Ck[kk[4]], Ck[kk[6]] + kk[2], Ck[kk[10]], Ck[kk[28]] + kk[2], Ck[kk[29]]) || ek[kk[8]](Ck[kk[1]], Ck[kk[2]], Ck[kk[4]], Ck[kk[6]], Ck[kk[10]] + kk[2], Ck[kk[28]] + kk[2], Ck[kk[29]]) : Ck[kk[4]][Ck[kk[28]]] === Ck[kk[1]][Ck[kk[6]]] ? Ck[kk[7]] = ek[kk[8]](Ck[kk[1]], Ck[kk[2]], Ck[kk[4]], Ck[kk[6]] + kk[2], Ck[kk[10]], Ck[kk[28]] + kk[2], Ck[kk[29]]) : Ck[kk[4]][Ck[kk[28]]] === Ck[kk[2]][Ck[kk[10]]] && (Ck[kk[7]] = ek[kk[8]](Ck[kk[1]], Ck[kk[2]], Ck[kk[4]], Ck[kk[6]], Ck[kk[10]] + kk[2], Ck[kk[28]] + kk[2], Ck[kk[29]])), Ck[kk[29]]["" + Ck[kk[6]] + Ck[kk[10]] + Ck[kk[28]]] = Ck[kk[7]], Ck[kk[7]]))
            }, console.log(ek[kk[7]]))
          }
          "B82PUj" in Xk && uk(), console.error(kk[195] + kk[196] + "post failed:", ik)
        }
      }
    })();
    var ZT = Ck(44829);
    const aT = 1e3 * ZT.c.seatReservationSeconds - 3e3;
    class qT {
      constructor(kk) {
        var ek, Ck, Xk, Sk;
        let Tk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.seat = void 0, this.follow = void 0, this.wallNow = void 0, this.monoNow = void 0, this.wallAt = void 0, this.monoAt = void 0, this.sleep = void 0, this.answeredAt = null, this.posts = 0, this.refusals = 0, this.request = "pending", this.answer = null, this.use = "unused", this.wallNow = null !== (ek = Tk.wallNow) && void 0 !== ek ? ek : Date.now, this.monoNow = null !== (Ck = Tk.monoNow) && void 0 !== Ck ? Ck : () => performance.now(), this.wallAt = this.wallNow(), this.monoAt = this.monoNow(), this.sleep = null !== (Xk = Tk.sleep) && void 0 !== Xk ? Xk : wC.c, this.follow = new TC.d(Tk.signal);
        const wk = null !== (Sk = Tk.fetch) && void 0 !== Sk ? Sk : fetch;
        this.seat = (0, XS.l)(kk.endpoint, kk.roomName, kk.joinOptions, {
          sleep: this.sleep,
          signal: this.follow.signal,
          fetch: (kk, ek) => (this.posts++, this.wallAt = this.wallNow(), this.monoAt = this.monoNow(), wk(kk, ek)),
          onRefusal: () => {
            this.refusals++
          }
        }), this.seat.then((kk => {
          this.follow.unfollow(), this.request = "answered", this.answer = kk, this.answeredAt = {
            wall: this.wallNow(),
            mono: this.monoNow()
          }
        }), (() => {
          this.follow.unfollow(), this.request = "failed"
        }))
      }
      answered() {
        return "rematched" === this.use ? null : this.answer
      }
      rematched() {
        "unused" === this.use && (this.use = "rematched"), this.abort()
      }
      async take(kk) {
        if ("rematched" === this.use) return;
        (0, TC.x)(kk);
        const ek = "pending" !== this.request,
          Ck = () => {
            this.abort((0, TC.h)(kk))
          };
        let Xk;
        null === kk || void 0 === kk || kk.addEventListener("abort", Ck, {
          once: !0
        });
        try {
          Xk = await this.seat
        } catch (Sk) {
          if ((0, TC.x)(kk), !ek) throw Sk;
          return void(this.use = "lost")
        } finally {
          null === kk || void 0 === kk || kk.removeEventListener("abort", Ck)
        }
        if ((0, TC.x)(kk), !(this.ageMs() > aT)) return this.use = "taken", Xk;
        this.use = "renewed"
      }
      async reserveInstead(kk, ek) {
        try {
          return await kk()
        } catch (Ck) {
          const Sk = this.holdLeftMs();
          if (!(Ck instanceof Xe.j) || Ck.code !== Xk.e.duplicateLobbyNameError.code || 0 === Sk) throw Ck;
          return await this.sleep(Sk + 500, ek), kk()
        }
      }
      release() {
        const {
          request: kk,
          use: ek
        } = this, Ck = this.holdsNoSeat();
        return this.abort(), "taken" === ek || Ck ? null : {
          unused: "unused" === ek ? "abandoned" : ek,
          answered: "answered" === kk,
          vy: Math.round(this.ageMs())
        }
      }
      holdsNoSeat() {
        return this.posts === this.refusals
      }
      holdLeftMs() {
        var kk;
        if ("taken" === this.use || this.holdsNoSeat()) return 0;
        const ek = null !== (kk = this.answeredAt) && void 0 !== kk ? kk : {
            wall: this.wallAt,
            mono: this.monoAt
          },
          Ck = Math.max(this.wallNow() - ek.wall, this.monoNow() - ek.mono);
        return Math.max(0, 1e3 * ZT.c.seatReservationSeconds - Ck)
      }
      ageMs() {
        return Math.max(this.wallNow() - this.wallAt, this.monoNow() - this.monoAt)
      }
      abort(kk) {
        (0, TC.p)(this.follow.controller, kk)
      }
    }
    var bT = Ck(42258),
      rT = Ck(44929);
    const MT = [0, 1e3, 4e3],
      jT = MT.length,
      LT = new Uint8Array(0);
    class zT {
      constructor(kk) {
        if (this.options = kk, this.slots = [], this.workers = null, this.stopped = !1, this.resting = !1, this.pool = [], this.failedJobs = 0, this.memoryFailureCounted = !1, this.faultsReported = new Set, this.refusals = new Map, this.heapRefusals = 0, null === kk.module) return this.stopped = !0, void kk.fail("no wasm module for the meshing workers");
        kk.loadWorkers().then((kk => {
          if (this.stopped) return;
          const {
            count: ek
          } = kk;
          this.workers = kk;
          for (let Ck = 0; Ck < ek; Ck++) this.slots.push({
            worker: null,
            started: !1,
            watch: null,
            startsWithoutResult: 0,
            trapsWithoutResult: 0,
            heapRetries: 0,
            restartTimer: null,
            lastLoss: null,
            gone: !1,
            goneFor: null
          });
          for (let Ck = 0; Ck < ek; Ck++) this.start(Ck)
        }), (kk => {
          this.stopped || (this.stop(), this.options.fail("the meshing workers' code could not load", kk))
        }))
      }
      take(kk, ek, Ck) {
        const Xk = this.slots[ek];
        if (kk === oX.Oe.Retire) return void(Xk && !Xk.gone && (this.endWorker(ek), Xk.started = !1, this.giveUp(ek, "had its tables trap twice", "every meshing worker's tables trapped twice")));
        const Sk = null === Xk || void 0 === Xk ? void 0 : Xk.worker;
        if (!Sk || !Xk.started) return;
        const Tk = Ck.byteLength;
        let wk = null;
        kk === oX.Oe.Mesh && Xk.heapRetries > 0 && (Xk.heapRetries--, wk = this.pooled(Tk, !0)), wk ??= this.buffer(Tk), new Uint8Array(wk, 0, Tk).set(Ck), Sk.postMessage({
          type: "job",
          kind: kk,
          bytes: wk,
          len: Tk
        }, [wk])
      }
      takeFailedMeshJobs() {
        const kk = this.failedJobs;
        return this.failedJobs = 0, kk
      }
      newGame() {
        this.memoryFailureCounted = !1
      }
      stopWorkers() {
        this.resting = !0;
        for (let kk = 0; kk < this.slots.length; kk++) {
          const ek = this.slots[kk];
          DT(ek), ek.startsWithoutResult = 0, ek.trapsWithoutResult = 0, null !== ek.worker && (this.endWorker(kk), this.tellLost(kk))
        }
        this.pool.length = 0
      }
      restartWorkers() {
        if (this.resting) {
          this.resting = !1;
          for (let kk = 0; kk < this.slots.length; kk++) this.start(kk)
        }
      }
      stop() {
        this.stopped = !0;
        for (const ek of this.slots) {
          var kk;
          hT(ek), DT(ek), null === (kk = ek.worker) || void 0 === kk || kk.terminate(), ek.worker = null, ek.started = !1
        }
      }
      start(kk) {
        const ek = this.slots[kk];
        DT(ek);
        const {
          module: Ck
        } = this.options, {
          workers: Xk
        } = this;
        if (this.stopped || this.resting || ek.gone || null === Ck || null === Xk) return;
        if (ek.startsWithoutResult >= jT) return void this.giveUp(kk, `failed to start ${jT} times in a row`, "no meshing worker would start");
        let Sk;
        ek.startsWithoutResult++;
        try {
          Sk = Xk.create()
        } catch (Tk) {
          return console.warn(`[bloxd-wasm-client] meshing worker ${kk} did not start`, Tk), void this.failStart(kk, `it did not start: ${(0,bT.h)(Tk)}`)
        }
        ek.worker = Sk, Sk.onmessage = Ck => {
          let {
            data: Xk
          } = Ck;
          ek.worker === Sk && this.onReply(kk, Xk)
        }, Sk.onmessageerror = () => {
          ek.worker === Sk && this.lose(kk, "a reply could not be read")
        }, Sk.onerror = Ck => {
          Ck.preventDefault(), ek.worker === Sk && this.lose(kk, Ck.message || "its script failed")
        };
        try {
          Sk.postMessage({
            type: "start",
            module: Ck,
            maxKeptLightStates: Xk.maxKeptLightStates
          })
        } catch (Tk) {
          return console.warn(`[bloxd-wasm-client] meshing worker ${kk} could not be sent the module`, Tk), Sk.terminate(), ek.worker = null, void this.failStart(kk, `it could not be sent the module: ${(0,bT.h)(Tk)}`)
        }
        ek.watch = new rT.g(rT.c, (ek => {
          this.lose(kk, (0, rT.i)(ek), (() => {
            this.options.onStartTimeout(ek)
          }))
        }), void 0, this.options.visibility)
      }
      onReply(kk, ek) {
        const Ck = this.slots[kk];
        switch (ek.type) {
          case "started":
            hT(Ck), Ck.started = !0, this.options.write(0, oX.Ke.WorkerStarted, 0, kk, 0, LT);
            break;
          case "lost":
            this.lose(kk, ek.reason);
            break;
          case "memory":
            var Xk, Sk;
            null === (Xk = (Sk = this.options).onMemoryStats) || void 0 === Xk || Xk.call(Sk, kk, ek.stats);
            break;
          case "result": {
            const Xk = ek.status === oX.Zb.Trapped;
            if (0 !== ek.jobId) {
              if (Xk) this.countFailedJob(ek.outOfMemory, "light_trap", ek.trap);
              else if (Ck.startsWithoutResult = 0, Ck.trapsWithoutResult = 0, ek.status === oX.Zb.Refused) {
                const Ck = function(kk) {
                  if (kk.byteLength < 32) return "(no reason)";
                  const ek = new DataView(kk.buffer, kk.byteOffset, kk.byteLength),
                    Ck = Math.min(ek.getUint32(28, !0), kk.byteLength - 28 - 4);
                  return (new TextDecoder).decode(kk.subarray(32, 32 + Ck)).slice(0, 200)
                }(new Uint8Array(ek.bytes, 0, ek.len));
                this.countFailedJob(GX.d.test(Ck), "light_refused_input", Ck), this.logRefusal(kk, Ck)
              }
              ek.status === oX.Zb.HeapRefused && (Ck.heapRetries = Math.min(Ck.heapRetries + 1, 4), this.logHeapRefusal(kk))
            }
            if (this.options.write(ek.jobId, oX.Ke.JobResult, ek.status, kk, ek.workerUs, new Uint8Array(ek.bytes, 0, ek.len)), this.recycle(ek.bytes), ek.spare && this.recycle(ek.spare), !Xk) break;
            if (Ck.startsWithoutResult = 0, 0 === ek.jobId) {
              this.lose(kk, `the tables trapped its wasm: ${ek.trap}`);
              break
            }
            Ck.trapsWithoutResult++;
            const Sk = Ck.trapsWithoutResult > 6;
            Ck.gone ||= Sk, this.lose(kk, `a job trapped its wasm: ${ek.trap}`), Sk && this.giveUp(kk, `trapped ${Ck.trapsWithoutResult} jobs in a row`, "every meshing worker kept trapping");
            break
          }
        }
      }
      countFailedJob(kk, ek, Ck) {
        if (kk) {
          if (this.memoryFailureCounted) return;
          this.memoryFailureCounted = !0
        } else this.faultsReported.has(ek) || (this.faultsReported.add(ek), this.options.onLightFault(ek, Ck));
        this.failedJobs++
      }
      logRefusal(kk, ek) {
        var Ck;
        !this.refusals.has(ek) && this.refusals.size >= 16 && (ek = "(other reasons)");
        const Xk = (null !== (Ck = this.refusals.get(ek)) && void 0 !== Ck ? Ck : 0) + 1;
        this.refusals.set(ek, Xk), (0, wS.n)(Xk) && console.warn(`[bloxd-wasm-client] meshing worker ${kk} refused a chunk (${Xk} so far for this reason): ${ek}`)
      }
      logHeapRefusal(kk) {
        this.heapRefusals++, (0, wS.n)(this.heapRefusals) && console.warn(`[bloxd-wasm-client] meshing worker ${kk} was refused memory for a chunk's mesh (${this.heapRefusals} so far)`)
      }
      giveUp(kk, ek, Ck) {
        const Xk = this.slots[kk];
        if (DT(Xk), Xk.gone = !0, Xk.goneFor = {
            why: ek,
            failure: Ck
          }, console.warn(`[bloxd-wasm-client] meshing worker ${kk} ${ek}: giving up on it`), this.slots.every((kk => kk.gone))) {
          this.stop();
          const kk = new Set(this.slots.map((kk => {
              var ek;
              return null === (ek = kk.goneFor) || void 0 === ek ? void 0 : ek.failure
            }))),
            ek = this.slots.map(((kk, ek) => {
              var Ck, Xk;
              return `worker ${ek} ${null!==(Ck=null===(Xk=kk.goneFor)||void 0===Xk?void 0:Xk.why)&&void 0!==Ck?Ck:"went"}`
            })),
            Sk = 1 === kk.size ? Ck : `no meshing worker is left (${ek.join(", ")})`;
          this.options.fail(null === Xk.lastLoss ? Sk : `${Sk} (last loss: ${Xk.lastLoss})`)
        }
      }
      lose(kk, ek, Ck) {
        console.warn(`[bloxd-wasm-client] meshing worker ${kk} was lost: ${ek}`), this.endWorker(kk), this.slots[kk].lastLoss = ek, this.stopped || (Ck ? Ck() : this.options.onWorkerLost(ek), this.tellLost(kk), this.restart(kk))
      }
      failStart(kk, ek) {
        this.slots[kk].lastLoss = ek, this.options.onWorkerLost(ek), this.restart(kk)
      }
      restart(kk) {
        const ek = this.slots[kk],
          Ck = ek.startsWithoutResult,
          Xk = Ck < MT.length ? MT[Ck] : 0;
        0 !== Xk ? ek.restartTimer = setTimeout((() => {
          ek.restartTimer = null, this.start(kk)
        }), Xk) : this.start(kk)
      }
      endWorker(kk) {
        var ek, Ck, Xk;
        const Sk = this.slots[kk];
        hT(Sk), null === (ek = Sk.worker) || void 0 === ek || ek.terminate(), Sk.worker = null, Sk.heapRetries = 0, null === (Ck = (Xk = this.options).onMemoryGone) || void 0 === Ck || Ck.call(Xk, kk)
      }
      tellLost(kk) {
        const ek = this.slots[kk];
        ek.started && (ek.started = !1, this.options.write(0, oX.Ke.WorkerLost, 0, kk, 0, LT))
      }
      buffer(kk) {
        var ek;
        return null !== (ek = this.pooled(kk)) && void 0 !== ek ? ek : new ArrayBuffer(Math.max(16384, kk))
      }
      pooled(kk) {
        let ek = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Ck = -1;
        for (let Sk = 0; Sk < this.pool.length; Sk++) {
          const Xk = this.pool[Sk].byteLength;
          Xk >= kk && (Ck < 0 || (ek ? Xk > this.pool[Ck].byteLength : Xk < this.pool[Ck].byteLength)) && (Ck = Sk)
        }
        if (Ck < 0) return null;
        const Xk = this.pool[Ck];
        return this.pool[Ck] = this.pool[this.pool.length - 1], this.pool.pop(), Xk
      }
      recycle(kk) {
        this.pool.length < 4 * this.slots.length && kk.byteLength > 0 && kk.byteLength <= 1048576 && this.pool.push(kk)
      }
    }

    function hT(kk) {
      var ek;
      null === (ek = kk.watch) || void 0 === ek || ek.cancel(), kk.watch = null
    }

    function DT(kk) {
      null !== kk.restartTimer && (clearTimeout(kk.restartTimer), kk.restartTimer = null)
    }
    var ET = Ck(42508),
      sT = Ck(42527),
      IT = Ck(44934),
      tT = Ck(44943),
      WT = (Ck(42562), Ck(42283)),
      HT = Ck(44948),
      vT = Ck(42676);

    function mT(kk) {
      const ek = new Uint8Array(kk.length >> 2);
      for (let Ck = 0; Ck < ek.length; Ck++) ek[Ck] = kk[4 * Ck + 3];
      return ek
    }
    async function OT(kk) {
      const ek = await (0, HT.f)(kk);
      try {
        const {
          width: kk,
          height: Ck,
          pixels: Xk
        } = (0, vT.s)(ek);
        return {
          width: kk,
          height: Ck,
          alpha: mT(Xk)
        }
      } finally {
        ek.close()
      }
    }
    class gT {
      constructor(kk, ek, Ck) {
        let Xk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : OT;
        this.session = kk, this.sources = ek, this.warn = Ck, this.load = Xk, this.nextPoll = 0, this.pK = !1, this.warned = new Set
      }
      drain(kk) {
        if (kk < this.nextPoll) return;
        this.nextPoll = kk + 250;
        const ek = this.session.sunShadowWantedTextures();
        if (ek)
          for (let Ck = 0; Ck + 1 < ek.length; Ck += 2) this.hand(ek[Ck], ek[Ck + 1]);
        for (const Ck of this.session.takeSunShadowWarnings()) this.warn(Ck)
      }
      dispose() {
        this.pK = !0
      }
      async hand(kk, ek) {
        var Ck, Xk, Sk, Tk, wk;
        let ik, Gk = null;
        try {
          if (Gk = await this.sources.blockImageUrl(kk), null === Gk) throw new Error(`block image ${kk} has no URL`);
          ik = await this.load(Gk)
        } catch (Yk) {
          var Vk;
          const ek = null !== (Vk = Gk) && void 0 !== Vk ? Vk : `block image ${kk}`;
          this.warned.has(ek) || (this.warned.add(ek), this.warn(`sun shadow plane texture ${ek} didn't load: its blocks cast no shadow`, Yk))
        }
        this.pK || this.session.setSunShadowTexture(kk, ek, null !== (Ck = null === (Xk = ik) || void 0 === Xk ? void 0 : Xk.width) && void 0 !== Ck ? Ck : 0, null !== (Sk = null === (Tk = ik) || void 0 === Tk ? void 0 : Tk.height) && void 0 !== Sk ? Sk : 0, null === (wk = ik) || void 0 === wk ? void 0 : wk.alpha)
      }
    }
    var NT = Ck(42402),
      BT = Ck(42656),
      FT = Ck(45016),
      kw = Ck(45022),
      ew = Ck(42544),
      Cw = Ck(42663),
      Xw = Ck(42661),
      Sw = Ck(45035),
      ow = Ck(42671),
      Tw = Ck(40195),
      ww = Ck(39924),
      iw = Ck(2504);
    const Gw = 33177600,
      Vw = 3e4;
    let Yw = !1;

    function dw(kk, ek, Ck) {
      let Xk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const {
        scale: Sk = 1,
        type: Tk = "image/png",
        quality: wk
      } = Xk;
      return kk.yd() ? Yw ? Promise.reject(new Error("A screenshot is already being taken")) : (Yw = !0, new Promise(((Xk, ik) => {
        let Gk, Vk = 2,
          Yk = null;
        const dk = () => {
          var ek;
          Yw = !1, null === (ek = Yk) || void 0 === ek || ek(), clearTimeout(Gk);
          try {
            kk.restoreSize()
          } catch (Ck) {
            console.error("A screenshot couldn't size the canvas back", Ck)
          }
        };
        Gk = setTimeout((() => {
          dk(), ik(new Error("No frame was drawn to capture"))
        }), Vw);
        try {
          const Xk = function(kk, ek, Ck) {
            const Xk = Math.max(1, kk),
              Sk = Math.max(1, ek),
              Tk = Math.min(1, Ck / Math.max(Xk, Sk), Math.sqrt(Gw / (Xk * Sk)));
            return {
              width: Math.max(1, Math.floor(Xk * Tk)),
              height: Math.max(1, Math.floor(Sk * Tk))
            }
          }(ek, Ck, kk.maxTextureSize);
          kk.resize(Xk.width, Xk.height, Sk * Xk.width / Math.max(1, ek))
        } catch (uk) {
          return dk(), void ik(uk)
        }
        Yk = kk.onFrameDrawn((() => {
          if (Vk--, Vk > 0) return;
          const {
            canvas: ek
          } = kk, Ck = {
            width: ek.width,
            height: ek.height
          };
          try {
            "toBlob" in ek ? ek.toBlob((kk => {
              kk ? Xk({
                blob: kk,
                ...Ck
              }) : ik(new Error("The canvas gave no image"))
            }), Tk, wk) : ek.convertToBlob({
              type: Tk,
              quality: wk
            }).then((kk => {
              Xk({
                blob: kk,
                ...Ck
              })
            }), ik)
          } catch (uk) {
            ik(uk)
          } finally {
            dk()
          }
        }))
      }))) : Promise.reject(new Error("Screenshots need a game to be running"))
    }
    const uw = 8192,
      Kw = new Set;
    const Qw = new Set([...ww.e, "sceneDownload"]);

    function Jw(kk) {
      return {
        tools: Qw,
        async downloadScene(ek, Ck) {
          let {
            width: Xk,
            height: Sk,
            colouring: Tk
          } = Ck;
          "screenshot" === ek && null === Tk ? await async function(kk, ek, Ck) {
            try {
              const Xk = await dw(kk, ek, Ck);
              (0, iw.c)(Xk.blob, `bloxd-screenshot-${Xk.width}x${Xk.height}-${Date.now()}.png`)
            } catch (Xk) {
              console.error("Error taking screenshot:", Xk)
            }
          }(kk, Xk, Sk): console.warn("The Rust client's developer tools take uncoloured screenshots only")
        },
        setAmbientLightIntensity: () => (console.warn("The Rust client's renderer has no ambient light setting"), Promise.resolve()),
        capturePhoto: (ek, Ck, Xk) => dw(kk, ek, Ck, Xk),
        snapshotNextFrame: () => function(kk) {
          return kk.yd() ? new Promise(((ek, Ck) => {
            let Xk;
            const Sk = kk.onFrameDrawn((() => {
              Sk(), clearTimeout(Xk), createImageBitmap(kk.canvas).then(ek, Ck)
            }));
            Xk = setTimeout((() => {
              Sk(), Ck(new Error("No frame was drawn to take"))
            }), Vw)
          })) : Promise.reject(new Error("No game is drawing"))
        }(kk)
      }
    }
    var Pw = Ck(45039),
      xw = Ck(42433),
      Aw = Ck(44776);
    const yw = [1e3, 4e3],
      Uw = [2e3, 4e3, 8e3, 15e3, 3e4, 3e4, 3e4, 3e4];
    var Rw = Ck(42700),
      lw = Ck(782),
      pw = Ck(872);

    function nw() {
      const kk = (0, lw.x)();
      if (void 0 === kk) return "untried";
      const ek = (0, pw.d)(kk);
      return "no_webgl" === ek ? "none" : "none" === ek ? "gpu" : "cpu"
    }
    var fw = Ck(42485),
      Zw = Ck(946),
      aw = Ck(7486),
      qw = Ck(3288);

    function bw() {
      const kk = (0, aw.g)(Date.now()),
        ek = (0, qw.r)();
      return `${null===kk?"none":`${kk}d`}:${null===ek?"none":(0,Zw.H)(ek)}`
    }
    var rw = Ck(45047);
    const Mw = new Uint8Array(0);
    let jw = null;

    function Lw(kk) {
      return {
        aux: oX.Hc.AdStart | (kk ? oX.Hc.PreventMovement : 0),
        payload: Mw
      }
    }
    var zw = Ck(45049),
      hw = Ck(963),
      Dw = Ck(6897);
    class Ew {
      constructor(kk, ek) {
        this.joinEndpoint = kk, this.loadJoin = ek, this.base = void 0, this.current = void 0, this.xK = !1, this.choice = null, this.askAgainFor = null, this.switchedAt = null, this.aliasUnanswered = !1, this.drop = null, this.unproven = null, this.base = kk, this.current = kk
      }
      get endpoint() {
        return this.current
      }
      async next(kk) {
        null !== this.askAgainFor && (this.choice = this.choose(this.askAgainFor), this.askAgainFor = null), await this.choice;
        const {
          drop: ek,
          aliasUnanswered: Ck
        } = this;
        this.aliasUnanswered = !1;
        const Xk = !Ck && null === this.switchedAt && null !== ek ? await this.firstToAnswer(ek, kk) : {
          endpoint: this.base,
          asked: !1,
          sharesConnection: !1,
          maybeSlow: !1
        };
        return this.current = Xk.endpoint, Xk
      }
      onDropped(kk) {
        null === this.drop && (this.drop = {
          at: performance.now(),
          silent: kk,
          attempts: 0,
          asked: !1,
          ownUnanswered: !1,
          aliasFailures: 0,
          reportedCfOnly: !1
        }, this.withJoin("count the drop", (kk => {
          let {
            reconnectBothWays: ek
          } = kk;
          ek.onDropped(this.joinEndpoint)
        })))
      }
      onDropEnded(kk) {
        const {
          drop: ek
        } = this;
        if (null === ek) return;
        this.drop = null;
        const Ck = "lost" === kk ? "drop_lost" : "left" === kk ? "drop_left" : "own" === this.way ? "drop_back:own" : "drop_back:cf";
        this.reportDrop(ek, Ck)
      }
      onSeatTaken(kk) {
        null === this.switchedAt && (this.current = kk)
      }
      onAttemptFailed(kk, ek) {
        kk !== this.base && ek instanceof XS.e && !ek.fromMatchmaker && (ek.final = !1)
      }
      onHeard(kk) {
        if (this.askAgainFor = null, !(kk <= 1e4) && (this.unproven = null, !this.xK && (this.xK = !0, null !== this.switchedAt))) {
          const kk = performance.now() - this.switchedAt;
          this.withJoin("keep the alias", (ek => {
            let {
              gameServerRoute: Ck
            } = ek;
            Ck.afterCarried(kk)
          }))
        }
      }
      onSilent(kk) {
        if (this.xK || !kk.sawSilence()) return;
        const {
          heardForMs: ek
        } = kk;
        this.choice = this.choose(ek).then((kk => {
          this.askAgainFor = "unanswered" === kk ? ek : null
        }))
      }
      get way() {
        return this.current === this.joinEndpoint ? "own" : "cf"
      }
      async firstToAnswer(kk, ek) {
        const Ck = {
          endpoint: this.base,
          asked: !1,
          sharesConnection: kk.asked,
          maybeSlow: kk.ownUnanswered
        };
        if ("cf" === this.unproven) return this.unproven = "own", kk.aliasFailures++, Ck;
        if (kk.aliasFailures >= 3) return Ck;
        let Xk = null;
        "own" === this.unproven ? Xk = {
          way: "cf",
          by: "preference"
        } : kk.silent || 0 !== kk.attempts || (Xk = {
          way: this.way,
          by: "headStart"
        }), kk.attempts++;
        const Sk = await this.withJoin("ask both ways", (kk => {
          let {
            reconnectBothWays: Ck
          } = kk;
          return Ck.firstToAnswer(this.joinEndpoint, Xk, ek)
        }));
        return (0, TC.x)(ek), void 0 === Sk || "off" === Sk ? Ck : (kk.asked = !0, "unanswered" === Sk ? (kk.ownUnanswered = !0, {
          endpoint: this.base,
          asked: !0,
          sharesConnection: !0,
          maybeSlow: !0
        }) : (this.unproven = Sk.way, Sk.ownFailed.then((ek => {
          kk.ownUnanswered ||= ek, "cf" === Sk.way && ek && !kk.reportedCfOnly && (kk.reportedCfOnly = !0, this.reportDrop(kk, "drop_cf_only"))
        })), {
          endpoint: Sk.endpoint,
          asked: !0,
          sharesConnection: !0,
          maybeSlow: "own" === Sk.way && kk.ownUnanswered
        }))
      }
      reportDrop(kk, ek) {
        const Ck = performance.now() - kk.at;
        this.withJoin("report the drop", (kk => {
          let {
            reconnectBothWays: Xk
          } = kk;
          Xk.report(this.joinEndpoint, ek, Ck)
        }))
      }
      choose(kk) {
        return this.withJoin("check the route", (async ek => {
          let {
            gameServerRoute: Ck
          } = ek;
          const Xk = await Ck.afterEarlySilence(this.current, kk);
          return this.aliasUnanswered = "unanswered" === Xk, null !== Xk && "unanswered" !== Xk && (console.warn(`[bloxd-wasm-client] silent ${Math.round(kk)} ms after its first word: reconnecting through ${Xk}`), this.base = Xk, this.current = Xk, this.switchedAt = performance.now()), Xk
        }))
      }
      async withJoin(kk, ek) {
        try {
          return await ek(await this.loadJoin())
        } catch (Ck) {
          return void console.warn(`[bloxd-wasm-client] the reconnect's route couldn't ${kk}`, Ck)
        }
      }
    }
    var sw = Ck(6607);
    class Iw {
      constructor(kk) {
        this.intervalMs = void 0, this.dueMs = -1 / 0, this.lastSeenMs = -1 / 0, this.intervalMs = 1e3 / kk
      }
      skips(kk, ek) {
        const Ck = kk - this.lastSeenMs;
        if (this.lastSeenMs = kk, !ek) return this.dueMs = -1 / 0, !1;
        const Xk = Ck > 0 && Ck <= 50 ? Ck / 2 : 0;
        return kk < this.dueMs - Xk || (this.dueMs = kk - this.dueMs > this.intervalMs ? kk + this.intervalMs : this.dueMs + this.intervalMs, !1)
      }
    }
    const tw = "__bloxdSceneCapture";
    var Ww = Ck(44980),
      Hw = Ck(6452),
      vw = Ck(6471),
      mw = Ck(42478),
      Ow = Ck(6421);
    const gw = new Set(["no_webgpu_api", "no_adapter", "compatibility_held", "software_adapter", "adapter_error", "start_no_adapter"]),
      Nw = new Set(["not_requested", "off_after_loss", "gpu_class_webgl", "gpu_wasm_arm", "win_old_chromium"]);
    var Bw = Ck(2050);
    const Fw = 6e4;

    function ki(kk, ek) {
      return null !== (0, iC.h)() || "android" === (0, PS.getOperatingSystem)() && "mali_bifrost" === (0, Zw.A)() ? new ei(kk, ek) : null
    }
    class ei {
      constructor(kk, ek) {
        this.deps = kk, this.viewAtMs = ek, this.counts = {
          chunksWanted: 0,
          jobsOpen: 0,
          jobsDone: 0
        }, this.from = [NaN, NaN, NaN], this.at = [NaN, NaN, NaN], this.location = (0, Bw.b)(), this.distance = null, this.polledAtMs = void 0, this.quietSinceMs = null, this.filledMs = null, this.meshed = "mesh10_cut", this.moved = !1, this.over = !1, this.onVisibility = () => {
          document.hidden && this.cut("fill_hidden")
        }, this.onPageHide = () => {
          this.cut("fill_left")
        }, this.polledAtMs = ek, this.readDistance(), kk.readPosition(this.from), document.addEventListener("visibilitychange", this.onVisibility), window.addEventListener("pagehide", this.onPageHide, {
          capture: !0
        }), this.onVisibility()
      }
      frame(kk) {
        if (this.over || kk - this.polledAtMs < 250) return this.over;
        kk - this.polledAtMs >= 1e3 && (this.quietSinceMs = null), this.polledAtMs = kk;
        const ek = kk - this.viewAtMs,
          Ck = this.deps.readCounts(this.counts);
        return null === this.filledMs && (this.readMoved(), this.readQuiet(Ck && 0 === this.counts.chunksWanted && 0 === this.counts.jobsOpen, ek)), Ck && "mesh10_cut" === this.meshed && ek >= 1e4 && (this.meshed = function(kk) {
          if (kk < 50) return "mesh10_0_49";
          if (kk < 100) return "mesh10_50_99";
          if (kk < 200) return "mesh10_100_199";
          return kk < 400 ? "mesh10_200_399" : "mesh10_400_up"
        }(this.counts.jobsDone)), null !== this.filledMs && ek >= 1e4 ? this.end("fill_done", this.filledMs) : ek >= Fw && this.end("fill_60s", Fw), this.over
      }
      left() {
        this.cut("fill_left")
      }
      stopped() {
        this.cut("fill_stopped")
      }
      readQuiet(kk, ek) {
        kk ? (this.quietSinceMs ??= ek, ek - this.quietSinceMs >= 1e3 && (this.filledMs = this.quietSinceMs, this.readDistance())) : this.quietSinceMs = null
      }
      readDistance() {
        var kk;
        this.distance = null !== (kk = this.deps.renderDistance()) && void 0 !== kk ? kk : this.distance
      }
      readMoved() {
        if (!this.moved && this.deps.readPosition(this.at)) {
          const [kk, ek, Ck] = this.from;
          this.moved = Math.hypot(this.at[0] - kk, this.at[1] - ek, this.at[2] - Ck) >= 16
        }
      }
      cut(kk) {
        null !== this.filledMs ? this.end("fill_done", this.filledMs) : this.end(kk, Math.min(performance.now() - this.viewAtMs, Fw))
      }
      end(kk, ek) {
        this.over || (this.over = !0, document.removeEventListener("visibilitychange", this.onVisibility), window.removeEventListener("pagehide", this.onPageHide, {
          capture: !0
        }), null === this.filledMs && this.readDistance(), (0, Jk.V)({
          milestone: "view_filled",
          ms: ek,
          value: `${kk}:${this.moved?"fill_moved":"fill_stayed"}:${Ci(this.distance)}:${this.meshed}`,
          location: this.location
        }))
      }
    }

    function Ci(kk) {
      return null === kk ? "dist_unknown" : kk <= 1 ? "dist_1" : kk <= 2 ? "dist_2" : kk <= 4 ? "dist_3_4" : "dist_5_up"
    }
    var Xi = Ck(45052);
    class Si {
      constructor(kk) {
        var ek, Ck;
        this.host = kk, this.requested = null, this.landed = null, this.confirm = null, this.channel = void 0, this.oneShotStored = !0, this.startRead = void 0, this.landRequest = () => {}, this.landing = new Promise((kk => {
          this.landRequest = kk
        })), this.follow = kk => {
          let ek = kk;
          return Promise.race([this.startRead, this.landing]).then((async () => {
            const kk = null === this.requested && null !== ek;
            var Ck;
            kk && (null === (Ck = ek) || void 0 === Ck || Ck(null));
            const Xk = await this.landing;
            var Sk;
            null === Xk && kk || (null === (Sk = ek) || void 0 === Sk || Sk(Xk))
          })), () => {
            ek = null
          }
        }, this.startRead = (Ck = kk.store, Ck.keys().then((kk => ({
          own: kk.includes(uS.b),
          oneShot: kk.includes(uS.f)
        })), (() => ({
          own: !0,
          oneShot: !0
        })))).then((kk => {
          let {
            own: ek,
            oneShot: Ck
          } = kk;
          this.oneShotStored = Ck, (ek || Ck) && this.request()
        })), this.channel = (null !== (ek = kk.openChannel) && void 0 !== ek ? ek : uS.t)(), null !== this.channel && (this.channel.onmessage = () => {
          this.request()
        })
      }
      request() {
        var kk;
        if (null !== this.requested) return this.requested;
        null === (kk = this.channel) || void 0 === kk || kk.close(), this.channel = null;
        const ek = this.oneShotStored;
        return this.requested = function(kk, ek, Ck) {
          return new Promise((ek => {
            ek(kk())
          })).catch((kk => (null !== ek && (0, uS.p)(ek), Ck(kk), null)))
        }((() => this.host.load(ek).then((kk => (kk.setGamePackConfirm(this.confirm), this.landed = kk, kk)))), ek ? this.host.store : null, this.host.report), this.landRequest(this.requested), this.requested
      }
      loaded() {
        return this.landed
      }
      forJoin() {
        return null !== this.requested ? this.requested : Promise.race([this.startRead, this.landing]).then((() => {
          var kk;
          return null !== (kk = this.requested) && void 0 !== kk ? kk : null
        }))
      }
      setGamePackConfirm(kk) {
        var ek;
        this.confirm = kk, null === (ek = this.landed) || void 0 === ek || ek.setGamePackConfirm(kk)
      }
    }
    var oi = Ck(42309),
      Ti = Ck(42502);
    var wi = Ck(7677),
      ii = Ck(42794),
      Gi = Ck(8325),
      Vi = Ck(13772);
    const Yi = {
      Empty: "all air",
      OldGeneration: "an older store's mesh",
      Waiting: "a newer mesh waiting",
      KeptLast: "its last job failed"
    };

    function di(kk) {
      return Math.round(kk / 100) / 10
    }

    function ui(kk) {
      return kk === TX.Bc.Waiting ? 3e4 : 5e3
    }
    class Ki {
      constructor(kk, ek) {
        this.line = kk, this.maxLines = ek, this.lastJobs = new Map, this.staleChunks = new Map, this.audits = 0, this.staleSeen = 0, this.lastAudit = null, this.lost = !1, this.lines = 0, this.leftOut = 0, this.lastLeftOut = 0
      }
      recordsLost() {
        this.lost = !0
      }
      staleLine(kk) {
        this.lines < this.maxLines && (this.lines++, this.line(kk))
      }
      jobSent(kk, ek, Ck) {
        if (this.lastJobs.delete(kk), this.lastJobs.set(kk, {
            jobId: ek,
            sentAt: Ck,
            receivedAt: 0,
            endedAt: 0,
            end: null
          }), this.lastJobs.size > 4096)
          for (const Xk of this.lastJobs.keys())
            if (!this.staleChunks.has(Xk)) {
              this.lastJobs.delete(Xk);
              break
            }
      }
      emptied(kk, ek) {
        const Ck = this.staleChunks.get(kk);
        void 0 !== Ck && (Ck.emptiedAt = ek)
      }
      jobBack(kk, ek, Ck) {
        const Xk = this.lastJobs.get(kk);
        (null === Xk || void 0 === Xk ? void 0 : Xk.jobId) === ek && (Xk.receivedAt = Ck)
      }
      jobEnded(kk, ek, Ck, Xk) {
        const Sk = this.lastJobs.get(kk);
        (null === Sk || void 0 === Sk ? void 0 : Sk.jobId) === ek && (Sk.end = Ck, Sk.endedAt = Xk)
      }
      stale(kk, ek, Ck, Xk, Sk) {
        this.staleSeen++;
        const Tk = this.staleChunks.get(kk);
        if (void 0 !== Tk && Tk.version === ek) return Tk.shown = Ck, Tk.flags = Xk, Tk.audit = this.audits, void(Tk.leftAt = 0);
        void 0 === Tk && this.staleChunks.size >= 512 && !this.makeRoom() ? this.leftOut++ : this.staleChunks.set(kk, {
          version: ek,
          shown: Ck,
          flags: Xk,
          since: Sk,
          audit: this.audits,
          reported: !1,
          leftAt: 0,
          emptiedAt: 0
        })
      }
      audited(kk, ek, Ck, Xk) {
        this.lastAudit = {
          checked: kk,
          stale: ek,
          due: Ck
        }, this.lastLeftOut = this.leftOut, this.leftOut = 0;
        const Sk = this.staleSeen === ek && !this.lost;
        this.staleSeen = 0, this.lost = !1;
        let Tk = 0;
        for (const [wk, ik] of this.staleChunks) ik.audit === this.audits ? ik.reported || Xk - ik.since < ui(ik.flags) || Tk >= 5 || (Tk++, ik.reported = !0, this.staleLine(this.foundLine(wk, ik, Xk))) : Sk && this.left(wk, ik, Xk);
        this.audits++
      }
      left(kk, ek, Ck) {
        if (!ek.reported) return void this.staleChunks.delete(kk);
        const Xk = this.lastJobs.get(kk);
        return "shown" === (null === Xk || void 0 === Xk ? void 0 : Xk.end) && Xk.endedAt >= ek.since ? (this.staleChunks.delete(kk), void this.staleLine(`stale mesh (${kk}) fixed after ${di(Ck-ek.since)} s: job ${Xk.jobId} shown`)) : ek.emptiedAt > 0 ? (this.staleChunks.delete(kk), void this.staleLine(`stale mesh (${kk}) fixed after ${di(Ck-ek.since)} s: its old mesh went (all air)`)) : (0 === ek.leftAt && (ek.leftAt = Ck), void(Ck - ek.leftAt >= 1e4 && (this.staleChunks.delete(kk), this.staleLine(`stale mesh (${kk}) no longer audited for ${di(Ck-ek.leftAt)} s (due, meshing or unloaded), no mesh of it shown since it went stale ${di(Ck-ek.since)} s ago`))))
      }
      makeRoom() {
        let kk = null,
          ek = 1 / 0;
        for (const [Ck, Xk] of this.staleChunks) {
          if (Xk.audit === this.audits) continue;
          const Sk = Xk.audit + (Xk.reported ? 30 : 0);
          Sk < ek && (kk = Ck, ek = Sk)
        }
        return null !== kk && (this.staleChunks.delete(kk), !0)
      }
      anyStale() {
        return null !== this.lastAudit && this.lastAudit.stale > 0
      }
      summary(kk) {
        const ek = this.lastAudit;
        if (null === ek) return "";
        let Ck = 0;
        for (const Sk of this.staleChunks.values()) !Sk.reported && kk - Sk.since >= ui(Sk.flags) && Ck++;
        const Xk = this.lastLeftOut > 0 ? `, ${this.lastLeftOut} left out` : "";
        return ` | audit: ${ek.stale} stale, ${ek.due} due of ${ek.checked} chunks${Ck>0?`, ${Ck} stale unlisted`:""}${Xk}`
      }
      foundLine(kk, ek, Ck) {
        const Xk = Object.keys(Yi).filter((kk => 0 !== (ek.flags & TX.Bc[kk]))).map((kk => `, ${Yi[kk]}`)),
          Sk = ek.shown < 0 ? "no mesh on screen" : `mesh on screen v${ek.shown}`,
          Tk = this.lastJobs.get(kk),
          wk = kk => `${di(Ck-kk)} s ago`,
          ik = void 0 === Tk ? "no job seen" : `last job ${Tk.jobId} sent ${wk(Tk.sentAt)}` + (Tk.receivedAt > 0 ? `, back ${wk(Tk.receivedAt)}` : ", not back") + (null !== Tk.end ? `, ${Tk.end} ${wk(Tk.endedAt)}` : "");
        return `stale mesh (${kk}) for ${di(Ck-ek.since)} s: voxels v${ek.version}, ${Sk}${Xk.join("")} | ${ik}`
      }
    }
    const Qi = 20,
      Ji = ["totalMs", "slotMs", "workerMs", "applyMs", "ahead", "inFlight", "capacity", "jobMs"];
    let Pi = 0;

    function xi(kk) {
      return [...kk].sort(((kk, ek) => kk - ek))
    }
    const ci = [];
    class Ai {
      constructor() {
        this.remote = (0, Yo.r)(), this.summaryMs = this.remote ? 6e4 : 1e3, this.outlierMs = this.remote ? 1e3 : 100, this.staleMeshes = new Ki((kk => {
          this.line(kk)
        }), this.remote ? 120 : Number.POSITIVE_INFINITY), this.pending = new Map, this.jobs = new Map, this.edits = [], this.nextEdit = 0, this.reported = 0, this.windowStart = performance.now(), this.frames = 0, this.lastFrameAt = 0, this.maxFrameMs = 0, this.jobsSent = 0, this.maxAhead = 0, this.maxCapacity = 0, this.roundTrips = [], this.windowEdits = [], this.outliers = 0, this.gaveUp = 0
      }
      edit(kk, ek) {
        var Ck;
        const Xk = null !== (Ck = this.pending.get(kk)) && void 0 !== Ck ? Ck : [];
        Xk.push({
          editAt: ek,
          meshJobId: 0
        }), this.pending.set(kk, Xk)
      }
      frame(kk) {
        this.lastFrameAt > 0 && (this.maxFrameMs = Math.max(this.maxFrameMs, kk - this.lastFrameAt)), this.lastFrameAt = kk, this.frames++, kk - this.windowStart >= this.summaryMs && this.summarise(kk)
      }
      sent(kk, ek, Ck, Xk, Sk, Tk, wk) {
        this.jobs.set(ek, {
          key: kk,
          sentAt: wk,
          receivedAt: 0,
          ahead: Ck,
          inFlight: Xk,
          capacity: Sk,
          jobMs: 0
        }), this.staleMeshes.jobSent(kk, ek, wk), this.jobsSent++, this.maxAhead = Math.max(this.maxAhead, Ck), this.maxCapacity = Math.max(this.maxCapacity, Sk);
        for (const Gk of null !== (ik = this.pending.get(kk)) && void 0 !== ik ? ik : []) {
          var ik;
          Tk.includes(Gk.meshJobId) || (Gk.meshJobId = ek)
        }
      }
      received(kk, ek, Ck) {
        const Xk = this.jobs.get(kk);
        void 0 !== Xk && (this.roundTrips.push(Ck - Xk.sentAt), Xk.receivedAt = Ck, Xk.jobMs = ek, this.staleMeshes.jobBack(Xk.key, kk, Ck))
      }
      failed(kk, ek) {
        const Ck = this.jobs.get(kk);
        void 0 !== Ck && this.staleMeshes.jobEnded(Ck.key, kk, "failed", ek), this.jobs.delete(kk)
      }
      reassign(kk, ek, Ck, Xk) {
        this.staleMeshes.jobEnded(kk, ek, "replaced", Xk), this.jobs.delete(ek);
        for (const Tk of null !== (Sk = this.pending.get(kk)) && void 0 !== Sk ? Sk : []) {
          var Sk;
          Tk.meshJobId === ek && (Tk.meshJobId = Ck)
        }
      }
      applied(kk, ek, Ck) {
        this.staleMeshes.jobEnded(kk, ek, "shown", Ck);
        const Xk = this.jobs.get(ek);
        this.jobs.delete(ek), void 0 !== Xk && this.show(kk, Xk, Ck, (kk => kk.meshJobId === ek))
      }
      emptied(kk, ek, Ck) {
        if (this.staleMeshes.emptied(kk, Ck), !ek) return;
        const Xk = {
          key: kk,
          sentAt: Ck,
          receivedAt: Ck,
          ahead: 0,
          inFlight: 0,
          capacity: 0,
          jobMs: 0
        };
        this.show(kk, Xk, Ck, (() => !0))
      }
      stale(kk, ek, Ck, Xk, Sk) {
        this.staleMeshes.stale(kk, ek, Ck, Xk, Sk)
      }
      audited(kk, ek, Ck, Xk) {
        this.staleMeshes.audited(kk, ek, Ck, Xk)
      }
      recordsLost(kk) {
        this.staleMeshes.recordsLost(), this.line(`${kk} core records lost to a full log`)
      }
      line(kk) {
        if (this.remote) {
          if (200 === Pi && (Pi++, (0, Yo.i)("remesh", "line cap (200) reached: no more remesh lines this page")), Pi > 200) return;
          Pi++
        }(0, Yo.i)("remesh", kk)
      }
      show(kk, ek, Ck, Xk) {
        const Sk = this.pending.get(kk);
        if (!Sk) return;
        const Tk = Sk.filter((Sk => !Xk(Sk) || (this.record(kk, Sk.editAt, ek, Ck), !1)));
        Tk.length > 0 ? this.pending.set(kk, Tk) : this.pending.delete(kk)
      }
      report(kk) {
        this.reported += kk, this === yi && this.reported >= Qi && null !== Ui && (Ui(), Ui = null)
      }
      record(kk, ek, Ck, Xk) {
        const Sk = {
          totalMs: Xk - ek,
          slotMs: Ck.sentAt - ek,
          workerMs: Ck.receivedAt - Ck.sentAt,
          applyMs: Xk - Ck.receivedAt,
          ahead: Ck.ahead,
          inFlight: Ck.inFlight,
          capacity: Ck.capacity,
          jobMs: Ck.jobMs
        };
        if (this.edits[this.nextEdit] = Sk, this.nextEdit = (this.nextEdit + 1) % 500, this.windowEdits.push(Sk.totalMs), this.report(1), Sk.totalMs < this.outlierMs || ++this.outliers > 5) return;
        const Tk = kk => Math.round(kk);
        this.line(`slow edit (${kk}) shown in ${Tk(Sk.totalMs)} ms: slot ${Tk(Sk.slotMs)}, worker ${Tk(Sk.workerMs)} (${Sk.ahead} ahead, ${Sk.inFlight}/${Sk.capacity} in flight; job ${Tk(Sk.jobMs)}), apply ${Tk(Sk.applyMs)}`)
      }
      summarise(kk) {
        const ek = (kk - this.windowStart) / 1e3;
        for (const [Ck, Xk] of this.pending) {
          const ek = Xk.filter((ek => kk - ek.editAt <= 1e4));
          this.gaveUp += Xk.length - ek.length, this.report(Xk.length - ek.length), ek.length > 0 ? this.pending.set(Ck, ek) : this.pending.delete(Ck)
        }
        for (const [Ck, Xk] of this.jobs) kk - Xk.sentAt > (Xk.receivedAt > 0 ? 1e4 : 6e4) && this.jobs.delete(Ck);
        if (this.jobsSent > 0 || this.roundTrips.length > 0 || this.windowEdits.length > 0 || this.gaveUp > 0 || this.staleMeshes.anyStale()) {
          const Ck = xi(this.roundTrips),
            Xk = xi(this.windowEdits),
            Sk = Math.max(0, this.outliers - 5);
          this.line(`${Math.round(this.frames/ek)} fps (longest ${Math.round(this.maxFrameMs)} ms) | ${this.jobsSent} jobs sent, up to ${this.maxAhead} ahead on a worker, capacity ${this.maxCapacity} | round trip p50 ${Math.round((0,Vi.d)(Ck,.5))} max ${Math.round((0,Vi.d)(Ck,1))} ms | ${Xk.length} edits shown, p50 ${Math.round((0,Vi.d)(Xk,.5))} max ${Math.round((0,Vi.d)(Xk,1))} ms${Sk>0?`, ${Sk} more slow`:""}${this.gaveUp>0?`, ${this.gaveUp} never shown`:""}${this.staleMeshes.summary(kk)}`)
        }
        this.windowStart = kk, this.frames = 0, this.maxFrameMs = 0, this.jobsSent = 0, this.maxAhead = 0, this.maxCapacity = 0, this.roundTrips = [], this.windowEdits = [], this.outliers = 0, this.gaveUp = 0
      }
      stats() {
        const kk = Ji.map((kk => {
          const ek = xi(this.edits.map((ek => ek[kk])));
          return `${kk}: p50 ${Math.round((0,Vi.d)(ek,.5))} p90 ${Math.round((0,Vi.d)(ek,.9))} max ${Math.round((0,Vi.d)(ek,1))}`
        }));
        return [`${this.edits.length} edits`, ...kk].join("\n")
      }
      dump() {
        const kk = this.edits.map((kk => Ji.map((ek => Math.round(10 * kk[ek]) / 10)).join(",")));
        return [this.stats(), Ji.join(","), ...kk].join("\n")
      }
    }
    let yi = null,
      Ui = null,
      Ri = !1;

    function li() {
      return new Promise((kk => {
        null !== yi && yi.reported >= Qi ? kk() : Ui = kk
      }))
    }
    const ni = TX.Ub + 1,
      fi = 4096 * ni;
    class Zi {
      constructor(kk, ek) {
        this.log = kk, this.take = ek, this.held = [], this.unshown = new Map, this.latest = new Map
      }
      afterFrame(kk, ek) {
        const Ck = this.take();
        for (let Sk = TX.Qb; Sk + TX.Ub <= Ck.length; Sk += TX.Ub) this.hold(Ck, Sk, kk);
        if (Ck.length >= TX.Qb && Ck[0] > 0) {
          const ek = new Array(TX.Ub).fill(0);
          ek[0] = -1, ek[4] = Ck[0], this.hold(ek, 0, kk)
        }
        const Xk = this.held;
        if (ek || !(Xk.length < fi)) {
          for (let ek = 0; ek < Xk.length; ek += ni) this.feed(ek, kk);
          Xk.length = 0, ek && this.log.frame(kk)
        }
      }
      hold(kk, ek, Ck) {
        for (let Xk = ek; Xk < ek + TX.Ub; Xk++) this.held.push(kk[Xk]);
        this.held.push(Ck)
      }
      feed(kk, ek) {
        var Ck;
        const Xk = this.held,
          Sk = (Tk = Xk[kk + 1], wk = Xk[kk + 2], ik = Xk[kk + 3], `${Tk},${wk},${ik}`);
        var Tk, wk, ik;
        const Gk = Xk[kk + 4],
          Vk = Xk[kk + TX.Ub],
          [Yk, dk, uk] = [Xk[kk + 5], Xk[kk + 5 + 1], Xk[kk + 5 + 2]];
        switch (Xk[kk]) {
          case TX.xc.Edit:
            this.log.edit(Sk, Vk);
            break;
          case TX.xc.Sent:
            this.latest.set(Sk, Gk), this.log.sent(Sk, Gk, Yk, dk, uk, null !== (Ck = this.unshown.get(Sk)) && void 0 !== Ck ? Ck : ci, Vk);
            break;
          case TX.xc.Done: {
            this.log.received(Gk, Yk / 1e3, Vk);
            const kk = this.unshown.get(Sk);
            void 0 === kk ? this.unshown.set(Sk, [Gk]) : kk.push(Gk);
            break
          }
          case TX.xc.Failed: {
            const kk = this.latest.get(Sk);
            void 0 !== kk && kk !== Gk ? this.log.reassign(Sk, Gk, kk, Vk) : this.log.failed(Gk, Vk), this.ended(Sk, Gk);
            break
          }
          case TX.xc.Shown:
            this.log.applied(Sk, Gk, ek), this.ended(Sk, Gk);
            break;
          case TX.xc.Replaced:
            this.log.reassign(Sk, Gk, Yk, Vk), this.ended(Sk, Gk);
            break;
          case TX.xc.Emptied: {
            const kk = 1 === Yk;
            this.log.emptied(Sk, kk, ek);
            break
          }
          case -1:
            this.log.recordsLost(Gk);
            break;
          case TX.xc.Stale:
            this.log.stale(Sk, Yk, dk, uk, Vk);
            break;
          case TX.xc.Audit:
            this.log.audited(Yk, dk, uk, Vk);
            break;
          default:
            console.warn(`[debug:remesh] unknown core record kind ${Xk[kk]}`)
        }
      }
      ended(kk, ek) {
        this.latest.get(kk) === ek && this.latest.delete(kk);
        const Ck = this.unshown.get(kk);
        if (void 0 === Ck) return;
        const Xk = Ck.indexOf(ek);
        Xk >= 0 && Ck.splice(Xk, 1), 0 === Ck.length && this.unshown.delete(kk)
      }
    }
    let ai = null;

    function qi(kk) {
      ai = new Zi(function() {
        const kk = new Ai;
        return yi = kk, (0, Yo.r)() || ((0, Yo.g)("remesh", (() => kk.dump())), (0, Yo.c)("remeshStats", (() => {
          console.log(kk.stats())
        })), Ri || (Ri = !0, (0, Gi.e)((ek => {
          kk.line(ek)
        }), li))), kk
      }(), kk)
    }
    var bi = Ck(6489);
    class ri {
      constructor(kk, ek) {
        this.takeRows = kk, this.askedAtMs = ek, this.asks = 0
      }
      frame(kk) {
        if (kk - this.askedAtMs < 1e3) return !1;
        this.askedAtMs = kk, this.asks++;
        const ek = Mi(this.takeRows);
        return ek.length > 0 && (0, Jk._)({
          rows: ek,
          atView: !1
        }), ek.length > 0 || 15 === this.asks
      }
    }

    function Mi(kk) {
      return kk().map((kk => {
        const [ek, Ck] = kk.split(" ");
        return {
          value: "held_n" === ek || "held_none" === ek ? `${ek}:${(0,bi.f)()}` : ek,
          amount: Number(Ck)
        }
      }))
    }
    var ji = Ck(6867);
    const Li = new Set(["bingo", "buildAFactory2", "classic", "greenville", "testGym"]),
      zi = new Set(["creativeFlat", "skyGrid"]);
    var Di = Ck(6497);
    const Ei = "its script failed",
      si = "the block and item tables did not load",
      Ii = new Uint8Array(0);
    class ti {
      constructor(kk) {
        this.options = kk, this.worker = null, this.watch = null, this.createWorker = null, this.loading = !1, this.wanted = !1, this.held = [], this.unanswered = 0, this.startsWithoutResult = 0, this.generated = !1, this.coreWaits = !1, this.lastLoss = "", this.seed = null, this.gone = !1, this.pool = [], null === kk.module || kk.traps.count > 3 ? this.giveUp() : kk.write(0, oX.Ke.WorldgenStarted, 0, 0, Ii)
      }
      take(kk, ek) {
        if (!this.gone && !this.coreWaits)
          if (kk === oX.Oe.WorldgenSeed) {
            const kk = 0 === ek.byteLength ? null : this.options.decodeSettings(ek);
            null === kk ? this.release() : function(kk, ek) {
              if ((null === kk || void 0 === kk ? void 0 : kk.byteLength) !== ek.byteLength) return !1;
              for (let Ck = 0; Ck < kk.byteLength; Ck++)
                if (kk[Ck] !== ek[Ck]) return !1;
              return !0
            }(this.seed, ek) || (this.seed = ek.slice(), this.startsWithoutResult = null === this.worker ? 0 : 1), this.dropHeld(), this.post({
              type: "seed",
              settings: kk
            }, []), null !== kk ? this.want() : this.loading || this.options.onMapWithoutWorldgen()
          } else if (kk === oX.Oe.Generate) {
          var Ck;
          const kk = new DataView(ek.buffer, ek.byteOffset, oX.Fe),
            Xk = null !== (Ck = this.pool.pop()) && void 0 !== Ck ? Ck : new ArrayBuffer(8192);
          this.post({
            type: "generate",
            ticket: kk.getUint32(0, !0),
            x: kk.getInt32(4, !0),
            y: kk.getInt32(8, !0),
            z: kk.getInt32(12, !0),
            bytes: Xk
          }, [Xk])
        }
      }
      prestart() {
        this.gone || this.want()
      }
      stopWorker() {
        this.gone || (this.release(), this.generated = !1, this.dropHeld(), this.pool.length = 0, this.coreWaits && (this.coreWaits = !1, this.options.write(0, oX.Ke.WorldgenStarted, 0, 0, Ii)))
      }
      get state() {
        return this.gone ? "gone" : this.coreWaits ? "restarting" : null !== this.worker ? null === this.watch ? "running" : "starting" : this.wanted ? "loading" : "idle"
      }
      get waiting() {
        var kk;
        if (this.coreWaits) return null;
        return (null !== (kk = this.held) && void 0 !== kk ? kk : []).filter((kk => {
          let {
            message: ek
          } = kk;
          return "generate" === ek.type
        })).length + this.unanswered
      }
      stop() {
        var kk;
        this.gone = !0, this.dropHeld(), this.endWatch(), null === (kk = this.worker) || void 0 === kk || kk.terminate(), this.worker = null, this.unanswered = 0
      }
      post(kk, ek) {
        null !== this.held ? this.held.push({
          message: kk,
          transfer: ek
        }) : null !== this.worker && this.postTo(this.worker, kk, ek)
      }
      postTo(kk, ek, Ck) {
        kk.postMessage(ek, Ck), "generate" === ek.type && this.unanswered++
      }
      want() {
        this.wanted = !0, null === this.worker && (null === this.createWorker ? this.load() : this.start())
      }
      release() {
        this.wanted = !1, null !== this.worker && (this.endWorker(), this.startsWithoutResult = 0, this.held ??= [])
      }
      endWorker() {
        var kk, ek, Ck;
        this.endWatch(), null === (kk = this.worker) || void 0 === kk || kk.terminate(), this.worker = null, this.unanswered = 0, null === (ek = (Ck = this.options).onMemoryGone) || void 0 === ek || ek.call(Ck)
      }
      load() {
        this.loading || (this.loading = !0, this.options.loadWorker().then((kk => {
          this.createWorker = kk, this.wanted && this.start()
        }), (kk => {
          this.gone || (this.giveUp(), this.options.onLoadFailed(kk))
        })))
      }
      start() {
        const {
          module: kk
        } = this.options, ek = this.createWorker;
        if (this.gone || null === kk || null === ek) return;
        if (this.startsWithoutResult >= 3) return this.giveUp(), void this.options.onGaveUp(this.lastLoss);
        let Ck;
        this.startsWithoutResult++;
        try {
          Ck = ek()
        } catch (Sk) {
          return console.warn("[bloxd-wasm-client] the world-gen worker did not start", Sk), this.lastLoss = `it did not start (${String(Sk)})`, void this.start()
        }
        this.worker = Ck, Ck.onmessage = kk => {
          let {
            data: ek
          } = kk;
          this.worker === Ck && this.onReply(Ck, ek)
        }, Ck.onerror = kk => {
          kk.preventDefault(), this.worker === Ck && this.lose(kk.message || Ei)
        };
        try {
          Ck.postMessage({
            type: "start",
            module: kk,
            Jd: Xk.k.Jd
          })
        } catch (Sk) {
          return console.warn("[bloxd-wasm-client] the world-gen worker could not be sent the module", Sk), this.lastLoss = `it could not be sent the module (${String(Sk)})`, Ck.terminate(), this.worker = null, void this.start()
        }
        this.watch = new rT.g(rT.f, (kk => {
          this.lose((0, rT.i)(kk), (() => {
            this.options.onStartTimeout(kk)
          }))
        }), void 0, this.options.visibility)
      }
      onReply(kk, ek) {
        switch (ek.type) {
          case "started": {
            this.endWatch();
            const ek = this.held;
            if (null === ek) {
              this.coreWaits = !1, this.options.write(0, oX.Ke.WorldgenStarted, 0, 0, Ii);
              break
            }
            this.held = null;
            for (const {
                message: Ck,
                transfer: Xk
              }
              of ek) this.postTo(kk, Ck, Xk);
            break
          }
          case "lost":
            ek.trap ? this.trapped(ek.trap) : this.lose(ek.reason);
            break;
          case "memory":
            var Ck, Xk;
            null === (Ck = (Xk = this.options).onMemoryStats) || void 0 === Ck || Ck.call(Xk, ek.stats);
            break;
          case "result":
            if (this.generated = !0, this.unanswered--, ek.status === oX.Zb.Trapped) {
              this.recycle(ek.bytes), this.trapped(ek.trap);
              break
            }
            this.startsWithoutResult = 0, this.options.write(ek.ticket, oX.Ke.WorldgenResult, ek.status, ek.workerUs, new Uint8Array(ek.bytes, 0, ek.len)), this.recycle(ek.bytes), ek.spare && this.recycle(ek.spare)
        }
      }
      trapped(kk) {
        const ek = ++this.options.traps.count;
        this.startsWithoutResult = 0, ek <= 3 ? this.lose("its wasm instance trapped", (() => {
          this.options.onWorkerTrapped(kk, ek, !0)
        })) : (console.warn(`[bloxd-wasm-client] the world-gen worker trapped ${ek} times: chunks come whole`), this.endWorker(), this.giveUp(), this.options.onWorkerTrapped(kk, ek, !1))
      }
      lose(kk, ek) {
        console.warn(`[bloxd-wasm-client] the world-gen worker was lost: ${kk}`), this.lastLoss = kk, this.endWorker(), this.gone || (ek ? ek() : this.options.onWorkerLost(kk, this.generated), this.dropHeld(), this.held = null, this.coreWaits = !0, this.options.write(0, oX.Ke.WorldgenLost, oX.Pe.Lost, 0, Ii), this.start())
      }
      giveUp() {
        this.gone = !0, this.dropHeld(), this.options.write(0, oX.Ke.WorldgenLost, oX.Pe.Gone, 0, Ii)
      }
      endWatch() {
        var kk;
        null === (kk = this.watch) || void 0 === kk || kk.cancel(), this.watch = null
      }
      dropHeld() {
        if (null !== this.held) {
          for (const {
              message: kk
            }
            of this.held) "generate" === kk.type && this.recycle(kk.bytes);
          this.held.length = 0
        }
      }
      recycle(kk) {
        this.pool.length < 16 && kk.byteLength > 0 && kk.byteLength <= 16384 && this.pool.push(kk)
      }
    }

    function Wi(kk) {
      return "string" !== typeof kk || 2 !== kk.length && ":" !== kk[2] ? null : kk[0] + kk[1]
    }
    const Hi = ["op:ytInitialPlayerResponse.adPlacements", "op:ytInitialPlayerResponse.playerAds", "op:ytInitialPlayerResponse.adSlots", "op:playerResponse.adPlacements", "op:playerResponse.playerAds", "op:playerResponse.adSlots"];

    function vi(kk) {
      if (function(kk) {
          for (let ek = 0; ek < Hi.length; ek++)
            if (kk === Hi[ek]) return !0;
          return !1
        }(kk)) return !1;
      const ek = Wi(kk);
      return "op" === ek || "ep" === ek || "wi" === ek || "pp" === ek || "fp:call" === kk || "fp:t" === kk
    }

    function mi(kk) {
      if ("string" !== typeof kk) return !1;
      return "o" === kk[0] && "p" === kk[1] && (2 === kk.length || ":" === kk[2]) || "fp:call" === kk || "2" === kk || "t" === kk || "a" === kk
    }

    function Oi(kk) {
      let ek = kk.length - 1;
      for (let Ck = 0; Ck < 2; Ck++) {
        const Ck = ek;
        for (; ek >= 0 && kk[ek] >= "0" && kk[ek] <= "9";) ek--;
        if (ek < 0 || ek === Ck || ":" !== kk[ek]) return -1;
        ek--
      }
      return ek + 1
    }

    function gi(kk) {
      return "unknown" === kk || Oi(kk) >= 0
    }

    function Ni(kk, ek) {
      return kk[ek] >= "\ud800" && kk[ek] <= "\udbff" && ek + 1 < kk.length && kk[ek + 1] >= "\udc00" && kk[ek + 1] <= "\udfff" ? 2 : 1
    }

    function Bi(kk, ek, Ck) {
      return 2 === Ck ? 4 : kk[ek] <= "\x7f" ? 1 : kk[ek] <= "\u07ff" ? 2 : 3
    }

    function Fi(kk, ek, Ck) {
      let Xk = 0;
      for (; Xk < ek;) {
        const ek = Ni(kk, Xk),
          Sk = Bi(kk, Xk, ek);
        if (Sk > Ck) break;
        Ck -= Sk, Xk += ek
      }
      return Xk
    }

    function kG(kk, ek) {
      let Ck = ek + 8;
      if (ek < kk.length && "-" === kk[ek]) Ck = ek + 1;
      else
        for (let Xk = ek; Xk < Ck; Xk++)
          if (Xk >= kk.length || !(kk[Xk] >= "0" && kk[Xk] <= "9" || kk[Xk] >= "a" && kk[Xk] <= "f")) return -1;
      return Ck < kk.length && " " === kk[Ck] ? Ck + 1 : -1
    }

    function eG(kk, ek) {
      const Ck = kG(kk, ek),
        Xk = Ck < 0 ? -1 : kG(kk, Ck);
      return Xk < 0 ? null : {
        script: Ck,
        where: Xk
      }
    }

    function CG(kk) {
      let ek = "so:";
      const Ck = Fi(kk, kk.length, 62 - ek.length);
      for (let Xk = 0; Xk < Ck; Xk++) ek += kk[Xk];
      return ek
    }
    const XG = "BABYLON ",
      SG = "DECODE ",
      oG = "BABYLON@ ",
      TG = "BABYLON~ ",
      wG = "BABYLON~@ ",
      iG = "BABYLON+ ";
    const GG = ["1", "2+", "10+", "100+", "1000+"];

    function VG(kk, ek) {
      return CG(iG + kk + " " + function(kk) {
        return GG[kk >= 1e3 ? 4 : kk >= 100 ? 3 : kk >= 10 ? 2 : kk >= 2 ? 1 : 0]
      }(ek))
    }
    var YG = Ck(47),
      dG = Ck(3604),
      uG = Ck(44717),
      KG = Ck(45056),
      QG = Ck(42579);

    function JG(kk, ek) {
      for (let Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0; Ck + ek.length <= kk.length; Ck++) {
        let Xk = 0;
        for (; Xk < ek.length && kk[Ck + Xk] === ek[Xk];) Xk++;
        if (Xk === ek.length) return Ck
      }
      return -1
    }
    const PG = ["chrome-extension", "extension"],
      xG = ["http", "https", "ws", "wss", "ftp"],
      cG = ["local", "lan", "home", "internal", "localdomain", "intranet", "corp", "localhost", "arpa", "domain", "workgroup", "localnet", "private", "lab", "test", "example", "invalid", "router", "gateway"],
      AG = ["co", "com", "net", "org", "gov", "edu", "ac", "ne", "or", "go"];

    function yG(kk) {
      const ek = JG("ABCDEFGHIJKLMNOPQRSTUVWXYZ", kk);
      return -1 === ek ? kk : "abcdefghijklmnopqrstuvwxyz" [ek]
    }

    function UG(kk, ek, Ck, Xk) {
      for (let Sk = 0; Sk < Xk.length; Sk++)
        if (Ck - ek === Xk[Sk].length && JG(kk, Xk[Sk], ek) === ek) return !0;
      return !1
    }

    function RG(kk, ek) {
      const Ck = JG(kk, "://");
      if (-1 === Ck) return kk;
      let Xk = "";
      for (let Gk = 0; Gk < Ck; Gk++) Xk += yG(kk[Gk]);
      const Sk = Xk + "://";
      let Tk = "";
      for (let Gk = Ck + 3; Gk < kk.length && (":" !== kk[Gk] || "[" === Tk[0]); Gk++) Tk += yG(kk[Gk]);
      if ("" === Tk) return Sk;
      if (function(kk, ek) {
          for (let Ck = JG(kk, ek); - 1 !== Ck; Ck = JG(kk, ek, Ck + 1))
            for (let Xk = Ck + ek.length; Xk < kk.length; Xk++) {
              const ek = kk[Xk];
              if ("@" === ek) return !0;
              if ("/" === ek || "\n" === ek || " " === ek || "?" === ek || "#" === ek) break
            }
          return !1
        }(ek, kk)) return Sk + "-";
      const wk = UG(Xk, 0, Xk.length, xG);
      if (wk && "[" === Tk[0]) return Sk + "ip";
      for (let Gk = 0; Gk < Tk.length; Gk++)
        if (!((ik = Tk[Gk]) >= "a" && ik <= "z" || ik >= "0" && ik <= "9" || "." === ik || "-" === ik || "_" === ik)) return Sk + "-";
      var ik;
      return UG(Xk, 0, Xk.length, PG) ? Sk + Tk : Sk + (wk ? function(kk) {
        let ek = kk.length;
        ek > 0 && "." === kk[ek - 1] && ek--;
        let Ck = 0,
          Xk = -1,
          Sk = -1;
        for (let ik = 0; ik < ek; ik++) "." === kk[ik] && (Sk = Xk, Xk = Ck, Ck = ik + 1);
        let Tk = Ck < ek;
        for (let ik = Ck; ik < ek; ik++) Tk = Tk && kk[ik] >= "0" && kk[ik] <= "9";
        if (Tk || ek - Ck > 2 && "0" === kk[Ck] && "x" === kk[Ck + 1]) return "ip";
        if (-1 === Xk || UG(kk, Ck, ek, cG)) return "local";
        let wk = "";
        for (let ik = ek - Ck === 2 && UG(kk, Xk, Ck - 1, AG) && -1 !== Sk ? Sk : Xk; ik < ek; ik++) wk += kk[ik];
        return wk
      }(Tk) : "-")
    }
    const lG = /[(@\s]([^\s(@]+)$/,
      pG = /:\d/;

    function nG(kk) {
      return "(" === kk || ")" === kk || "@" === kk || "," === kk || " " === kk || "\t" === kk
    }

    function fG(kk, ek) {
      let Ck = ek;
      for (; Ck > 0 && !nG(kk[Ck - 1]);) Ck--;
      let Xk = ek;
      for (; Xk < kk.length && !nG(kk[Xk]);) Xk++;
      let Sk = "";
      for (let Tk = Ck; Tk < Xk; Tk++) Sk += kk[Tk];
      return Sk
    }
    const ZG = [{
        origin: "chrome-extension://dhdgffkkebhmkfjojejmpbldmpobfkfo",
        tag: "TM"
      }, {
        origin: "chrome-extension://iikmkjmpaadaobahmlepeloendndfphd",
        tag: "TM-Edge"
      }, {
        origin: "chrome-extension://gcalenpjmijncebpfijmoaglllgpjagf",
        tag: "TM-Beta"
      }],
      aG = /^\/[^\s?#]*\?(?:[^\s&#]*&)*?name=([^\s&#]*?)(?::\d+)*(?:[\s&#]|\)(?:[,\s]|$)|$)/,
      qG = ".user.js";
    const bG = /^(\/[^\s?#)]*?)(?::\d+)*(?:[\s?#)]|$)/;

    function rG(kk, ek) {
      let Ck = "";
      for (let Xk = ek.index + ek[0].length; Xk < kk.length; Xk++) Ck += kk[Xk];
      return Ck
    }

    function MG(kk, ek) {
      return 0 === JG(ek[0], YG.b) ? function(kk, ek) {
        if (function(kk, ek) {
            const Ck = "blob:",
              Xk = ek.index - 5;
            let Sk = 0;
            for (; Xk >= 0 && Sk < 5 && kk[Xk + Sk] === Ck[Sk];) Sk++;
            return 5 === Sk
          }(kk, ek)) return "blob:" + YG.b;
        const Ck = (0, RT.o)(RT.ab, bG, [rG(kk, ek)]);
        return YG.b + (null === Ck ? "" : Ck[1])
      }(kk, ek) : RG(ek[0], kk)
    }

    function jG(kk, ek) {
      let Ck = 0;
      for (; Ck < ZG.length && ZG[Ck].origin !== ek[0];) Ck++;
      if (Ck === ZG.length) return MG(kk, ek);
      const Xk = (0, RT.o)(RT.ab, aG, [rG(kk, ek)]),
        Sk = null === Xk ? "" : function(kk) {
          let ek = kk.length,
            Ck = 0;
          for (; Ck < 8 && ek > 8 && kk[ek - 8 + Ck] === qG[Ck];) Ck++;
          8 === Ck && (ek -= 8);
          let Xk = "",
            Sk = !1;
          for (let Tk = 0; Tk < ek; Tk++) {
            let ek = kk[Tk];
            "+" === ek ? ek = " " : "%" === ek && (ek = "2" === kk[Tk + 1] && "0" === kk[Tk + 2] ? " " : "_", Tk += 2), -1 !== JG("ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789 .-", ek) ? (Xk += ek, Sk = !1) : Sk || (Xk += "_", Sk = !0)
          }
          return Xk
        }(Xk[1]);
      return "" === Sk ? ek[0] : ZG[Ck].tag + " " + Sk
    }

    function LG(kk, ek, Ck) {
      const Xk = (0, YG.c)(kk);
      let Sk = 0;
      for (; Sk < Ck && -1 === JG(Xk, ek[Sk]);) Sk++;
      return Tk = zG(Xk, Sk < Ck ? ek[Sk] : null), CG(SG + Tk);
      var Tk
    }

    function zG(kk, ek) {
      var Ck;
      const Xk = /[^\n]+/g,
        Sk = /\b(?!wasm:)[a-z][\w+.-]*:\/\/[\w.:%~+[\]-]*/i,
        Tk = /^([^?#)]*?)(?::\d+)*(?:[?#)]|$)/;
      let wk = null,
        ik = null,
        Gk = (0, RT.o)(RT.ab, Xk, [kk]);
      for (; null !== Gk;) {
        const Ck = (0, RT.o)(RT.ab, Sk, [Gk[0]]),
          Vk = null === ek ? -1 : JG(Gk[0], ek);
        if (-1 !== Vk) {
          if (null !== Ck) return jG(Gk[0], Ck);
          const kk = fG(Gk[0], Vk),
            ek = (0, RT.o)(RT.ab, lG, [Gk[0]]),
            Xk = null !== (0, RT.o)(RT.ab, pG, [kk]) ? kk : null === ek ? null : ek[1],
            Sk = null === Xk ? null : (0, RT.o)(RT.ab, Tk, [Xk]);
          if (null !== Sk && "" !== Sk[1]) return Sk[1]
        }
        null !== Ck && (null === wk ? wk = Ck[0] : null === ik && Ck[0] !== wk && (ik = MG(Gk[0], Ck))), Gk = (0, RT.o)(RT.ab, Xk, [kk])
      }
      return null !== (Ck = ik) && void 0 !== Ck ? Ck : null === wk ? "none" : "own"
    }
    const hG = /:(\d+):(\d+)\)?$/;

    function DG(kk, ek) {
      const Ck = (0, RT.o)(RT.ab, hG, [ek]);
      return null === Ck ? kk : kk + ":" + Ck[1] + ":" + Ck[2]
    }

    function EG(kk) {
      const ek = /[^\n]+/g,
        Ck = /\b(?!wasm:)((?:blob:)?)(([a-z][\w+.-]*):\/\/[\w.:%~+[\]-]*)((?:[^\s()@?#]*\/)?)([^\s()@?#:]*)/i;
      let Xk = null,
        Sk = "",
        Tk = !1,
        wk = (0, RT.o)(RT.ab, ek, [kk]);
      for (; null !== wk;) {
        const ik = (0, RT.o)(RT.ab, Ck, [wk[0]]),
          Gk = null === ik ? (0, RT.o)(RT.ab, lG, [wk[0]]) : null,
          Vk = null !== Gk && null !== (0, RT.o)(RT.ab, pG, [Gk[1]]) && 0 !== JG(Gk[1], "wasm:") ? Gk[1] : null;
        if (null === Xk) null !== ik ? (Xk = ik[2], Sk = ik[4]) : null !== Vk && (Xk = "");
        else if (null !== ik) {
          if (Tk = !0, "" !== ik[1]) return {
            reader: "inline",
            frame: DG("blob", wk[0])
          };
          if (ik[2] !== Xk) {
            const kk = "moz-extension" === ik[3] || "safari-web-extension" === ik[3];
            let ek = "";
            for (let Ck = 0; Ck < ik[5].length && Ck < 20; Ck++) ek += ik[5][Ck];
            return {
              reader: kk ? ik[3] : ik[2],
              frame: DG("" === ek ? "-" : ek, wk[0])
            }
          }
          if (ik[4] !== Sk) return {
            reader: "inline",
            frame: DG("inline", wk[0])
          }
        } else if (null !== Vk) {
          const kk = -1 !== JG(wk[0], "userscript") || -1 !== JG(wk[0], ".user.js");
          return {
            reader: kk ? "userscript" : "inline",
            frame: DG(kk ? "userscript" : "eval", wk[0])
          }
        }
        wk = (0, RT.o)(RT.ab, ek, [kk])
      }
      const ik = Tk ? "own" : "unknown";
      return {
        reader: ik,
        frame: ik
      }
    }

    function sG(kk) {
      return ek = RG(EG(kk).reader, kk), CG(XG + ek);
      var ek
    }

    function IG(kk, ek) {
      return Ck = mG(ek), Xk = EG(kk).frame, CG(oG + Ck + " " + Xk);
      var Ck, Xk
    }
    const tG = /@moz-extension:\/\/[0-9a-f-]+\/js\/js\.js:\d+:\d+$/;

    function WG(kk) {
      let ek = "",
        Ck = 0,
        Xk = 0;
      for (let Sk = 0; Sk <= kk.length; Sk++)
        if (Sk === kk.length || "\n" === kk[Sk]) {
          let Tk = "";
          for (let ek = Xk; ek < Sk; ek++) Tk += kk[ek];
          if (1 === Ck && null !== (0, RT.o)(RT.ab, tG, [Tk])) {
            Xk = Sk + 1;
            continue
          }
          1 === Ck ? Ck = 2 : 0 === Ck && -1 !== JG(Tk, "://") && (Ck = 1), ek += Tk + "\n", Xk = Sk + 1
        } return ek
    }

    function HG(kk) {
      const ek = WG(kk);
      return Ck = RG(EG(ek).reader, ek), CG(TG + Ck);
      var Ck
    }

    function vG(kk, ek) {
      return Ck = mG(ek), Xk = EG(WG(kk)).frame, CG(wG + Ck + " " + Xk);
      var Ck, Xk
    }

    function mG(kk) {
      if ("string" !== typeof kk || 0 === kk.length) return "-";
      let ek = 2166136261;
      const Ck = kk.length < 4096 ? kk.length : 4096;
      for (let Sk = 0; Sk <= Ck; Sk++) ek ^= Sk === Ck ? kk.length : (0, RT.o)(RT.ib, kk, [Sk]), ek = ek + (ek << 1) + (ek << 4) + (ek << 7) + (ek << 8) + (ek << 24) >>> 0;
      let Xk = "";
      for (let Sk = 28; Sk >= 0; Sk -= 4) Xk += "0123456789abcdef" [ek >>> Sk & 15];
      return Xk
    }
    const OG = (kk, ek) => kk.includes(ek),
      gG = kk => {
        try {
          return kk()
        } catch {
          return !1
        }
      },
      NG = -1,
      BG = kk => {
        try {
          return kk()
        } catch {
          return NG
        }
      };

    function FG(kk, ek) {
      return {
        probe: (Ck, Xk, Sk) => {
          try {
            return ((Ck, Xk, Sk) => {
              switch (Ck) {
                case oX.Xc.StackCheck:
                  return ek.stackCheck() ? 1 : 0;
                case oX.Xc.ConfirmMesh:
                  return ek.confirmMesh();
                case oX.Xc.IndexPassReplaced:
                  return ek.indexPassReplaced() ? 1 : 0;
                case oX.Xc.ProductSubChanged:
                  return ek.productSubChanged() ? 1 : 0;
                case oX.Xc.RenderStatus:
                  return ek.bw();
                case oX.Xc.Held:
                  return ek.held();
                case oX.Xc.PlayerKilledSubs:
                  return ek.playerKilledSubs();
                case oX.Fb: {
                  const Ck = ek.getComplete();
                  return null === Ck ? 0 : (0, RT.o)(RT.z, RT.mb, [Ck, new RT.d((0, RT.K)(kk()), Xk, Sk)]).written
                }
                default:
                  return 0
              }
            })(Ck, Xk, Sk)
          } catch {
            return oX.Mc
          }
        }
      }
    }
    class kV {
      constructor(kk) {
        this.write = kk, this.flagsWritten = 0, this.written = (0, RT.u)(null)
      }
      pd(kk) {
        let {
          flags: ek,
          values: Ck
        } = kk;
        for (let Xk = 0; Xk < Ck.length; Xk++) this.value(Ck[Xk][0], Ck[Xk][1]);
        this.setFlags(ek | oX.p.Ready)
      }
      value(kk, ek) {
        this.written[kk] !== ek && this.write(kk, ek, 0) && (this.written[kk] = ek)
      }
      setFlags(kk) {
        const ek = kk & ~this.flagsWritten;
        0 !== ek && this.write(oX.y.Flags, ek, ek) && (this.flagsWritten |= ek)
      }
      originStackHit() {
        return this.write(oX.y.Flags, oX.p.OriginStackHit, oX.p.OriginStackHit)
      }
    }
    const eV = {
        InputListeners: 0,
        InputWriter: 1,
        CoreFrame: 2,
        GlueFrame: 3,
        SocketSend: 4,
        AddEventListener: 5,
        DispatchEvent: 6,
        RequestAnimationFrame: 7,
        PerformanceNow: 8,
        DateNow: 9
      },
      CV = 1e3;
    let XV;
    const SV = ["length", 0, 2, 1, 150, 3, 4, void 0, 5, !1, "d", !0, 167, null, "w", "c3RhY2", "cw==", "a", 8, 16, "c", "cBKy1z", 512, "012345", 207, 59, 15, 192, 205, "f", "e", 6, 33, 129, 237, 226, 1023, 157, 63, 128, 12, 30, 255, "b", 19, 32, 24, 7, 18, 10, 64, 65535, 232, 1e5, "o", "string", "g", 56, "stack", "name", 111, 55296, 56319, 56320, 65536, 146, 160, 57343, 50, 31, 224, 240, 246, 11, 188, 49, "Invalid byte index", 186, 58, "Invalid continuation byte", 33554432, 67108864, 52, 148, 119, 241, 114, 105, 248, 256, "u", 247, 132, 197, 244, 94, 168, 100, 79, 57, 227, "h", 189, 225, "Invalid data key provided (not type string)", "Invalid data key provided (empty string)", "Serial", "izatio", "n erro", "r for ", "data '", "': ", "functi", "on", "s", "O", "protot", "ype", "decode", "replac", "ed", "code", "I=", "p", "eTR5bm", "3m", "t", "q", "r", "E", "pe", "chEven", "dispat", "now", "confir", "mMesh", "produc", "player", "Killed", "number", "toString", "getOwn", "Proper", "tyDesc", "riptor", "get", "v", "k", "jb", "l", 178, "None", 13, "En", "y", "tOverw", "ritten", "plete"];

    function oV() {}

    function TV() {
      TV = function() {}
    }
    XV = function(kk) {
      let ek = arguments[SV[0]] > SV[3] && arguments[SV[3]] !== SV[7] ? arguments[SV[3]] : () => SV[13],
        Ck = arguments[SV[0]] > SV[2] && arguments[SV[2]] !== SV[7] ? arguments[SV[2]] : SV[13],
        Xk = arguments[SV[0]] > SV[5] && arguments[SV[5]] !== SV[7] ? arguments[SV[5]] : "";
      const Sk = window,
        Tk = (SV[1], RT[SV[14]])("RXJyb3" + SV[122]),
        wk = (SV[1], RT[SV[14]])(SV[15] + "s="),
        ik = RT[SV[114]],
        Vk = (SV[1], RT[SV[14]])(SV[15] + "tUcmFjZUxpbWl0"),
        Yk = (SV[1], RT[SV[14]])("bmF0aXZl"),
        dk = [(SV[1], RT[SV[14]])("bWFpbi5qcw=="), (SV[1], RT[SV[14]])("aW5kZXguanM="), (SV[1], RT[SV[14]])("dXNlcnNjcmlwdA=="), (SV[1], RT[SV[14]])("Y29udGVudC5q" + SV[16]), (SV[1], RT[SV[14]])("b3B0aW9ucy5q" + SV[16]), (SV[1], RT[SV[14]])("cG9wdXAuanM="), (SV[1], RT[SV[14]])("LnVzZXIuanM="), (SV[1], RT[SV[14]])("Y2hyb21lLWV4dGVuc2lvbg==")],
        uk = function(kk) {
          "WPN3sy" in oV && function(...kk) {
            TV(kk[SV[0]] = SV[1], kk[SV[17]] = function(...kk) {
              function ek(...kk) {
                return kk[SV[0]] = SV[3], ik(Tk(Yk(kk[SV[1]])))
              }

              function Ck(...kk) {
                return kk[SV[0]] = SV[2], ik(wk(Yk(kk[SV[1]]), Yk(kk[SV[3]])))
              }

              function Xk(...kk) {
                return kk[SV[0]] = SV[2], Gk(wk(Yk(kk[SV[1]]), Yk(kk[SV[3]])))
              }

              function Sk(...kk) {
                return kk[SV[0]] = SV[5], Vk(wk(Yk(kk[SV[1]]), Yk(kk[SV[3]])), kk[SV[2]])
              }

              function Tk(...kk) {
                return kk[SV[0]] = SV[3], uk(Uk(dk(kk[SV[1]]), kk[SV[1]].length * SV[18]))
              }

              function wk(...kk) {
                TV(kk[SV[0]] = SV[2], kk[SV[17]] = dk(kk[SV[1]])), kk[SV[17]].length > SV[19] && (kk[SV[17]] = Uk(kk[SV[17]], kk[SV[1]].length * SV[18]));
                var ek = Array(SV[19]),
                  Ck = Array(SV[19]);
                for (kk[SV[5]] = SV[1]; kk[SV[5]] < SV[19]; kk[SV[5]]++) TV(ek[kk[SV[5]]] = 909522486 ^ kk[SV[17]][kk[SV[5]]], Ck[kk[SV[5]]] = 1549556828 ^ kk[SV[17]][kk[SV[5]]]);
                return kk[SV[20]] = Uk(ek.concat(dk(kk[SV[3]])), SV[22] + kk[SV[3]].length * SV[18]), uk(Uk(Ck.concat(kk[SV[20]]), function(...kk) {
                  if (kk[SV[0]] = SV[5], kk[SV[1]] === SV[21]) return kk[SV[3]] + kk[SV[2]]
                }(SV[21], SV[22], SV[89])))
              }

              function ik(...ek) {
                ek[SV[0]] = SV[3];
                try {
                  kk[SV[17]]
                } catch (Ck) {
                  kk[SV[17]] = SV[1]
                }
                for (TV(ek[-SV[25]] = kk[SV[17]] ? SV[23] + "6789ABCDEF" : SV[23] + "6789abcdef", ek[SV[2]] = "", ek[-SV[24]] = SV[7]), ek[SV[10]] = SV[1]; ek[SV[10]] < ek[SV[1]].length; ek[SV[10]]++) TV(ek[-SV[24]] = ek[SV[1]].charCodeAt(ek[SV[10]]), ek[SV[2]] += ek[-SV[25]].charAt(ek[-SV[24]] >>> SV[6] & SV[26]) + ek[-SV[25]].charAt(ek[-SV[24]] & SV[26]));
                return ek[SV[2]]
              }

              function Gk(...ek) {
                ek[SV[0]] = SV[3];
                try {
                  kk[SV[27]]
                } catch (Ck) {
                  kk[SV[27]] = ""
                }
                for (TV(ek[SV[17]] = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", ek[SV[2]] = "", ek[SV[5]] = ek[SV[1]].length), ek[SV[28]] = SV[1]; ek[SV[28]] < ek[SV[5]]; ek[SV[28]] += SV[5])
                  for (ek[SV[30]] = ek[SV[1]].charCodeAt(ek[SV[28]]) << SV[19] | (ek[SV[28]] + SV[3] < ek[SV[5]] ? ek[SV[1]].charCodeAt(ek[SV[28]] + SV[3]) << SV[18] : SV[1]) | (ek[SV[28]] + SV[2] < ek[SV[5]] ? ek[SV[1]].charCodeAt(ek[SV[28]] + SV[2]) : SV[1]), ek[SV[29]] = SV[1]; ek[SV[29]] < SV[6]; ek[SV[29]]++) ek[SV[28]] * SV[18] + ek[SV[29]] * SV[31] > ek[SV[1]].length * SV[18] ? ek[SV[2]] += kk[SV[27]] : ek[SV[2]] += ek[SV[17]].charAt(ek[SV[30]] >>> SV[31] * (SV[5] - ek[SV[29]]) & SV[38]);
                return ek[SV[2]]
              }

              function Vk(...kk) {
                var ek, Ck, Xk, Sk;
                for (TV(kk[SV[0]] = SV[2], kk[SV[2]] = kk[SV[3]].length, kk[-SV[32]] = Array()), kk[SV[20]] = Array(Math.ceil(kk[SV[1]].length / SV[2])), ek = SV[1]; ek < kk[SV[20]].length; ek++) kk[SV[20]][ek] = kk[SV[1]].charCodeAt(ek * SV[2]) << SV[18] | kk[SV[1]].charCodeAt(ek * SV[2] + SV[3]);
                for (; kk[SV[20]].length > SV[1];) {
                  for (TV(Sk = Array(), Xk = SV[1]), ek = SV[1]; ek < kk[SV[20]].length; ek++) TV(Xk = (Xk << SV[19]) + kk[SV[20]][ek], Ck = Math.floor(Xk / kk[SV[2]]), Xk -= Ck * kk[SV[2]]), (Sk.length > SV[1] || Ck > SV[1]) && (Sk[Sk.length] = Ck);
                  TV(kk[-SV[32]][kk[-SV[32]].length] = Xk, kk[SV[20]] = Sk)
                }
                for (kk[SV[33]] = "", ek = kk[-SV[32]].length - SV[3]; ek >= SV[1]; ek--) kk[SV[33]] += kk[SV[3]].charAt(kk[-SV[32]][ek]);
                for (kk[-SV[34]] = Math.ceil(kk[SV[1]].length * SV[18] / (Math.log(kk[SV[3]].length) / Math.log(SV[2]))), ek = kk[SV[33]].length; ek < kk[-SV[34]]; ek++) kk[SV[33]] = kk[SV[3]][SV[1]] + kk[SV[33]];
                return kk[SV[33]]
              }

              function Yk(...kk) {
                var ek, Ck;
                for (TV(kk[SV[0]] = SV[3], kk[-SV[37]] = "", kk[-SV[35]] = -SV[3]); ++kk[-SV[35]] < kk[SV[1]].length;) TV(ek = kk[SV[1]].charCodeAt(kk[-SV[35]]), Ck = kk[-SV[35]] + SV[3] < kk[SV[1]].length ? kk[SV[1]].charCodeAt(kk[-SV[35]] + SV[3]) : SV[1]), SV[61] <= ek && ek <= SV[62] && SV[63] <= Ck && Ck <= SV[67] && TV(ek = SV[64] + ((ek & SV[36]) << SV[49]) + (Ck & SV[36]), kk[-SV[35]]++), ek <= 127 ? kk[-SV[37]] += String.fromCharCode(ek) : ek <= 2047 ? kk[-SV[37]] += String.fromCharCode(SV[27] | ek >>> SV[31] & SV[69], SV[39] | ek & SV[38]) : ek <= SV[51] ? kk[-SV[37]] += String.fromCharCode(SV[70] | ek >>> SV[40] & SV[26], SV[39] | ek >>> SV[31] & SV[38], SV[39] | ek & SV[38]) : ek <= 2097151 && (kk[-SV[37]] += String.fromCharCode(SV[71] | ek >>> SV[48] & SV[47], SV[39] | ek >>> SV[40] & SV[38], SV[39] | ek >>> SV[31] & SV[38], SV[39] | ek & SV[38]));
                return kk[-SV[37]]
              }

              function dk(...kk) {
                for (TV(kk[SV[0]] = SV[3], kk[SV[17]] = Array(kk[SV[1]].length >> SV[2])), kk[SV[2]] = SV[1]; kk[SV[2]] < kk[SV[17]].length; kk[SV[2]]++) kk[SV[17]][kk[SV[2]]] = SV[1];
                for (kk[SV[2]] = SV[1]; kk[SV[2]] < kk[SV[1]].length * SV[18]; kk[SV[2]] += SV[18]) kk[SV[17]][kk[SV[2]] >> SV[8]] |= (kk[SV[1]].charCodeAt(kk[SV[2]] / SV[18]) & SV[42]) << SV[46] - kk[SV[2]] % SV[45];
                return kk[SV[17]]
              }

              function uk(...kk) {
                for (TV(kk[SV[0]] = SV[3], kk[SV[17]] = ""), kk[SV[43]] = SV[1]; kk[SV[43]] < kk[SV[1]].length * SV[45]; kk[SV[43]] += SV[18]) kk[SV[17]] += String.fromCharCode(kk[SV[1]][kk[SV[43]] >> SV[8]] >>> SV[46] - kk[SV[43]] % SV[45] & SV[42]);
                return kk[SV[17]]
              }

              function Kk(...kk) {
                return kk[SV[0]] = SV[2], kk[SV[1]] >>> kk[SV[3]] | kk[SV[1]] << SV[45] - kk[SV[3]]
              }

              function Qk(...kk) {
                return kk[SV[0]] = SV[2], kk[SV[1]] >>> kk[SV[3]]
              }

              function Jk(...kk) {
                return kk[SV[0]] = SV[5], kk[SV[1]] & kk[SV[3]] ^ ~kk[SV[1]] & kk[SV[2]]
              }

              function Pk(...kk) {
                return kk[SV[0]] = SV[5], kk[SV[1]] & kk[SV[3]] ^ kk[SV[1]] & kk[SV[2]] ^ kk[SV[3]] & kk[SV[2]]
              }

              function xk(...kk) {
                return kk[SV[0]] = SV[3], Kk(kk[SV[1]], SV[2]) ^ Kk(kk[SV[1]], SV[152]) ^ Kk(kk[SV[1]], 22)
              }

              function ck(...kk) {
                return kk[SV[0]] = SV[3], Kk(kk[SV[1]], SV[31]) ^ Kk(kk[SV[1]], SV[73]) ^ Kk(kk[SV[1]], 25)
              }

              function Ak(...kk) {
                return kk[SV[0]] = SV[3], Kk(kk[SV[1]], SV[47]) ^ Kk(kk[SV[1]], SV[48]) ^ Qk(kk[SV[1]], SV[5])
              }

              function yk(...kk) {
                return kk[SV[0]] = SV[3], Kk(kk[SV[1]], 17) ^ Kk(kk[SV[1]], SV[44]) ^ Qk(kk[SV[1]], SV[49])
              }

              function Uk(...ek) {
                var Ck, Xk, Sk, Tk, wk, ik, Gk, Vk, Yk, dk, uk, Kk;
                for (TV(ek[SV[0]] = SV[2], ek[SV[2]] = new Array(1779033703, -1150833019, 1013904242, -1521486534, 1359893119, -1694144372, 528734635, 1541459225), ek[SV[43]] = new Array(SV[50])), TV(ek[SV[1]][ek[SV[3]] >> SV[8]] |= SV[39] << SV[46] - ek[SV[3]] % SV[45], ek[SV[1]][(ek[SV[3]] + SV[50] >> 9 << SV[6]) + SV[26]] = ek[SV[3]]), Yk = SV[1]; Yk < ek[SV[1]].length; Yk += SV[19]) {
                  for (TV(Ck = ek[SV[2]][SV[1]], Xk = ek[SV[2]][SV[3]], Sk = ek[SV[2]][SV[2]], Tk = ek[SV[2]][SV[5]], wk = ek[SV[2]][SV[6]], ik = ek[SV[2]][SV[8]], Gk = ek[SV[2]][SV[31]], Vk = ek[SV[2]][SV[47]]), dk = SV[1]; dk < SV[50]; dk++) TV(dk < SV[19] ? ek[SV[43]][dk] = ek[SV[1]][dk + Yk] : ek[SV[43]][dk] = Rk(Rk(Rk(yk(ek[SV[43]][dk - SV[2]]), ek[SV[43]][dk - SV[47]]), Ak(ek[SV[43]][dk - SV[26]])), ek[SV[43]][dk - SV[19]]), uk = Rk(Rk(Rk(Rk(Vk, ck(wk)), Jk(wk, ik, Gk)), kk[SV[20]][dk]), ek[SV[43]][dk]), Kk = Rk(xk(Ck), Pk(Ck, Xk, Sk)), Vk = Gk, Gk = ik, ik = wk, wk = Rk(Tk, uk), Tk = Sk, Sk = Xk, Xk = Ck, Ck = Rk(uk, Kk));
                  TV(ek[SV[2]][SV[1]] = Rk(Ck, ek[SV[2]][SV[1]]), ek[SV[2]][SV[3]] = Rk(Xk, ek[SV[2]][SV[3]]), ek[SV[2]][SV[2]] = Rk(Sk, ek[SV[2]][SV[2]]), ek[SV[2]][SV[5]] = Rk(Tk, ek[SV[2]][SV[5]]), ek[SV[2]][SV[6]] = Rk(wk, ek[SV[2]][SV[6]]), ek[SV[2]][SV[8]] = Rk(ik, ek[SV[2]][SV[8]]), ek[SV[2]][SV[31]] = Rk(Gk, ek[SV[2]][SV[31]]), ek[SV[2]][SV[47]] = Rk(Vk, ek[SV[2]][SV[47]]))
                }
                return ek[SV[2]]
              }

              function Rk(...kk) {
                return TV(kk[SV[0]] = SV[2], kk[SV[2]] = (kk[SV[1]] & SV[51]) + (kk[SV[3]] & SV[51]), kk[SV[52]] = (kk[SV[1]] >> SV[19]) + (kk[SV[3]] >> SV[19]) + (kk[SV[2]] >> SV[19])), kk[SV[52]] << SV[19] | kk[SV[2]] & SV[51]
              }
              return TV(kk[SV[0]] = SV[1], kk[SV[17]] = SV[1], kk[SV[27]] = ""), kk[SV[20]] = new Array(1116352408, 1899447441, -1245643825, -373957723, 961987163, 1508970993, -1841331548, -1424204075, -670586216, 310598401, 607225278, 1426881987, 1925078388, -2132889090, -1680079193, -1046744716, -459576895, -272742522, 264347078, 604807628, 770255983, 1249150122, 1555081692, 1996064986, -1740746414, -1473132947, -1341970488, -1084653625, -958395405, -710438585, 113926993, 338241895, 666307205, 773529912, 1294757372, 1396182291, 1695183700, 1986661051, -2117940946, -1838011259, -1564481375, -1474664885, -1035236496, -949202525, -778901479, -694614492, -200395387, 275423344, 430227734, 506948616, 659060556, 883997877, 958139571, 1322822218, 1537002063, 1747873779, 1955562222, 2024104815, -2067236844, -1933114872, -1866530822, -1538233109, -1090935817, -965641998), {
                hex: ek,
                b64: Xk,
                any: Sk,
                hex_hmac: Ck,
                b64_hmac: Xk,
                any_hmac: Sk
              }
            }(), console.log(kk[SV[17]]))
          }();
          let ek = arguments[SV[0]] > SV[3] && arguments[SV[3]] !== SV[7] ? arguments[SV[3]] : SV[9];
          const Ck = Sk[Tk],
            Xk = Ck;
          try {
            function Jk(...kk) {
              kk[SV[0]] = SV[1]
            }
            "bRxB07" + SV[54] in oV && Jk(), Xk[Vk] < SV[53] && (Xk[Vk] = SV[53])
          } catch {
            return SV[13]
          }
          const Gk = !ek && (SV[1], RT.N)(Ck);
          let Yk, uk = "string" === typeof(Kk = (new Ck)[wk]) ? Kk : `${Kk}`;
          var Kk;
          if (!Gk) {
            const Pk = {},
              xk = Xk[ik];
            typeof xk === SV[112] + SV[113] && (SV[1], RT[SV[54]])(xk, Ck, [Pk]), Yk = Pk[wk]
          }
          ek && (uk = (SV[1], YG[SV[20]])(uk), typeof Yk === SV[55] && (Yk = (SV[1], YG[SV[20]])(Yk)));
          const Qk = kk ? dk[SV[0]] : dk[SV[0]] - SV[3];
          for (let ck = SV[1]; ck < Qk; ck++) {
            if ("witLr4" + SV[149] in oV && (module.exports = async (kk = () => {
                throw new Error("No redacted path provided")
              }) => {
                const ek = new Set(process.argv.slice(SV[2]));
                if (!ek.has("--version")) {
                  if (ek.size !== SV[3]) return SV[9];
                  if (!ek.has("-v")) return SV[9]
                }
                return await (async () => void 0 === await kk() ? " (local)" : "")(), SV[11]
              }), OG(uk, dk[ck])) {
              function Ak(...kk) {
                TV(kk[SV[0]] = SV[1], kk[SV[17]] = function(...kk) {
                  for (TV(kk[SV[0]] = SV[3], kk[SV[3]] = SV[1], kk[SV[2]] = {}, kk[SV[20]] = SV[1], kk[SV[10]] = SV[1], kk[SV[8]] = SV[1], kk[SV[29]] = kk[SV[1]].length), kk[SV[56]] = SV[1]; kk[SV[56]] < kk[SV[29]]; kk[SV[56]]++) {
                    for (TV(kk[SV[2]] = {}, kk[SV[20]] = SV[1], kk[SV[10]] = SV[3]), kk[-SV[57]] = kk[SV[56]] + SV[3]; kk[-SV[57]] < kk[SV[29]]; kk[-SV[57]]++) kk[SV[1]][kk[SV[56]]].x !== kk[SV[1]][kk[-SV[57]]].x || kk[SV[1]][kk[SV[56]]].y !== kk[SV[1]][kk[-SV[57]]].y ? (kk[SV[1]][kk[SV[56]]].y === kk[SV[1]][kk[-SV[57]]].y ? kk[SV[8]] = Number.MAX_SAFE_INTEGER : kk[SV[8]] = (kk[SV[1]][kk[SV[56]]].x - kk[SV[1]][kk[-SV[57]]].x) / (kk[SV[1]][kk[SV[56]]].y - kk[SV[1]][kk[-SV[57]]].y), kk[SV[2]][kk[SV[8]]] || (kk[SV[2]][kk[SV[8]]] = SV[1]), TV(kk[SV[2]][kk[SV[8]]]++, kk[SV[20]] = Math.max(kk[SV[20]], kk[SV[2]][kk[SV[8]]]))) : kk[SV[10]]++;
                    TV(kk[SV[20]] += kk[SV[10]], kk[SV[3]] = Math.max(kk[SV[3]], kk[SV[20]]))
                  }
                  return kk[SV[3]]
                }, console.log(kk[SV[17]]))
              }
              return "xjp_BC" + SV[127] in oV && Ak(), {
                [SV[58]]: uk,
                [SV[59]]: dk[ck]
              }
            }
            if (typeof Yk === SV[55] && OG(Yk, dk[ck])) return {
              [SV[58]]: Yk,
              [SV[59]]: dk[ck]
            }
          }
          return SV[13]
        },
        Kk = function(kk) {
          "C09n41" in oV && function(...kk) {
            var ek;
            TV(kk[SV[0]] = SV[1], ek = function(...kk) {
              TV(kk[SV[0]] = SV[3], this.capacity = kk[SV[1]], this.length = SV[1], this.map = {}, this.head = SV[13], this.tail = SV[13])
            }, ek.prototype.get = function(...kk) {
              var ek;
              return TV(kk[SV[0]] = SV[3], ek = this.map[kk[SV[1]]]), ek ? (this.remove(ek), this.insert(ek.key, ek.val), ek.val) : -SV[3]
            }, ek.prototype.put = function(...kk) {
              TV(kk[SV[0]] = SV[2], this.map[kk[SV[1]]] ? (this.remove(this.map[kk[SV[1]]]), this.insert(kk[SV[1]], kk[SV[3]])) : this.length === this.capacity ? (this.remove(this.head), this.insert(kk[SV[1]], kk[SV[3]])) : (this.insert(kk[SV[1]], kk[SV[3]]), this.length++))
            }, ek.prototype.remove = function(...kk) {
              TV(kk[SV[0]] = SV[3], kk[SV[17]] = kk[SV[1]].prev, kk[SV[2]] = kk[SV[1]].next), kk[SV[2]] && (kk[SV[2]].prev = kk[SV[17]]), kk[SV[17]] && (kk[SV[17]].next = kk[SV[2]]), this.head === kk[SV[1]] && (this.head = kk[SV[2]]), this.tail === kk[SV[1]] && (this.tail = kk[SV[17]]), delete this.map[kk[SV[1]].key]
            }, ek.prototype.insert = function(...kk) {
              TV(kk[SV[0]] = SV[2], kk[SV[60]] = new List(kk[SV[1]], kk[SV[3]]), this.tail ? (this.tail.next = kk[SV[60]], kk[SV[60]].prev = this.tail, this.tail = kk[SV[60]]) : (this.tail = kk[SV[60]], this.head = kk[SV[60]]), this.map[kk[SV[1]]] = kk[SV[60]])
            }, console.log(ek))
          }();
          let ek = arguments[SV[0]] > SV[3] && arguments[SV[3]] !== SV[7] ? arguments[SV[3]] : SV[9];
          return uk(kk, ek) !== SV[13]
        };
      let Qk = SV[13],
        Jk = SV[13],
        Pk = SV[13],
        xk = SV[13],
        ck = SV[13],
        Ak = SV[13];
      const yk = (...kk) => {
        kk[SV[0]] = SV[3];
        try {
          return kk[SV[1]]()
        } catch {
          return SV[11]
        }
      };
      let Uk = SV[9];
      const Rk = (...kk) => {
          kk[SV[0]] = SV[1], "IPduPR" in oV && function() {
            ! function(...kk) {
              function ek(...kk) {
                for (TV(kk[SV[0]] = SV[3], kk[SV[17]] = [], kk[SV[2]] = SV[1], kk[SV[20]] = kk[SV[1]].length, kk[SV[6]] = SV[7], kk[SV[30]] = SV[7]); kk[SV[2]] < kk[SV[20]];) TV(kk[SV[6]] = kk[SV[1]].charCodeAt(kk[SV[2]]++), kk[SV[6]] >= SV[61] && kk[SV[6]] <= SV[62] && kk[SV[2]] < kk[SV[20]] ? (kk[SV[30]] = kk[SV[1]].charCodeAt(kk[SV[2]]++), (64512 & kk[SV[30]]) == SV[63] ? kk[SV[17]].push(((kk[SV[6]] & SV[36]) << SV[49]) + (kk[SV[30]] & SV[36]) + SV[64]) : (kk[SV[17]].push(kk[SV[6]]), kk[SV[2]]--)) : kk[SV[17]].push(kk[SV[6]]));
                return kk[SV[17]]
              }

              function Ck(...ek) {
                for (TV(ek[SV[0]] = SV[3], ek[SV[17]] = ek[SV[1]].length, ek[SV[2]] = -SV[3], ek[SV[20]] = SV[7], ek[-SV[65]] = ""); ++ek[SV[2]] < ek[SV[17]];) ek[SV[20]] = ek[SV[1]][ek[SV[2]]], ek[SV[20]] > SV[51] && TV(ek[SV[20]] -= SV[64], ek[-SV[65]] += kk[-SV[66]](ek[SV[20]] >>> SV[49] & SV[36] | SV[61]), ek[SV[20]] = SV[63] | ek[SV[20]] & SV[36]), ek[-SV[65]] += kk[-SV[66]](ek[SV[20]]);
                return ek[-SV[65]]
              }

              function Xk(...kk) {
                if (kk[SV[0]] = SV[3], kk[SV[1]] >= SV[61] && kk[SV[1]] <= SV[67]) throw Error("Lone surrogate U+" + kk[SV[1]].toString(SV[19]).toUpperCase() + " is not a scalar valu" + SV[30])
              }

              function Sk(...ek) {
                return ek[SV[0]] = SV[2], kk[-SV[66]](ek[SV[1]] >> ek[SV[3]] & SV[38] | SV[39])
              }

              function Tk(...ek) {
                return ek[SV[0]] = SV[3], (4294967168 & ek[SV[1]]) == SV[1] ? kk[-SV[66]](ek[SV[1]]) : (ek[SV[68]] = "", (4294965248 & ek[SV[1]]) == SV[1] ? ek[SV[68]] = kk[-SV[66]](ek[SV[1]] >> SV[31] & SV[69] | SV[27]) : (4294901760 & ek[SV[1]]) == SV[1] ? TV(Xk(ek[SV[1]]), ek[SV[68]] = kk[-SV[66]](ek[SV[1]] >> SV[40] & SV[26] | SV[70]), ek[SV[68]] += Sk(ek[SV[1]], SV[31])) : (4292870144 & ek[SV[1]]) == SV[1] && TV(ek[SV[68]] = kk[-SV[66]](ek[SV[1]] >> SV[48] & SV[47] | SV[71]), ek[SV[68]] += Sk(ek[SV[1]], SV[40]), ek[SV[68]] += Sk(ek[SV[1]], SV[31])), ek[SV[68]] += kk[-SV[66]](ek[SV[1]] & SV[38] | SV[39]), ek[SV[68]])
              }

              function wk(...kk) {
                for (TV(kk[SV[0]] = SV[3], kk[SV[50]] = ek(kk[SV[1]]), kk[SV[2]] = kk[SV[50]].length, kk[SV[72]] = -SV[3], kk[SV[10]] = SV[7], kk[SV[30]] = ""); ++kk[SV[72]] < kk[SV[2]];) TV(kk[SV[10]] = kk[SV[50]][kk[SV[72]]], kk[SV[30]] += Tk(kk[SV[10]]));
                return kk[SV[30]]
              }

              function ik(...ek) {
                if (ek[SV[0]] = SV[1], kk[SV[34]] >= kk[-SV[75]]) throw Error(SV[76]);
                if (TV(ek[-SV[74]] = kk[-SV[73]][kk[SV[34]]] & SV[42], kk[SV[34]]++), (ek[-SV[74]] & SV[27]) == SV[39]) return ek[-SV[74]] & SV[38];
                throw Error(SV[79])
              }

              function Gk(...ek) {
                if (TV(ek[SV[0]] = SV[1], ek[SV[77]] = SV[7], ek[SV[78]] = SV[7], ek[SV[2]] = SV[7], ek[SV[5]] = SV[7], ek[SV[30]] = SV[7]), kk[SV[34]] > kk[-SV[75]]) throw Error(SV[76]);
                if (kk[SV[34]] == kk[-SV[75]]) return SV[9];
                if (TV(ek[SV[77]] = kk[-SV[73]][kk[SV[34]]] & SV[42], kk[SV[34]]++), (ek[SV[77]] & SV[39]) == SV[1]) return ek[SV[77]];
                if ((ek[SV[77]] & SV[70]) == SV[27]) {
                  if (TV(ek[SV[78]] = ik(), ek[SV[30]] = (ek[SV[77]] & SV[69]) << SV[31] | ek[SV[78]]), ek[SV[30]] >= SV[39]) return ek[SV[30]];
                  throw Error(SV[79])
                }
                if ((ek[SV[77]] & SV[71]) == SV[70]) {
                  if (TV(ek[SV[78]] = ik(), ek[SV[2]] = ik(), ek[SV[30]] = (ek[SV[77]] & SV[26]) << SV[40] | ek[SV[78]] << SV[31] | ek[SV[2]]), ek[SV[30]] >= 2048) return Xk(ek[SV[30]]), ek[SV[30]];
                  throw Error(SV[79])
                }
                if ((ek[SV[77]] & SV[88]) == SV[71] && (TV(ek[SV[78]] = ik(), ek[SV[2]] = ik(), ek[SV[5]] = ik(), ek[SV[30]] = (ek[SV[77]] & SV[47]) << SV[48] | ek[SV[78]] << SV[40] | ek[SV[2]] << SV[31] | ek[SV[5]]), ek[SV[30]] >= SV[64] && ek[SV[30]] <= 1114111)) return ek[SV[30]];
                throw Error("Invalid UTF-8 detected")
              }

              function Vk(...Xk) {
                for (TV(Xk[SV[0]] = SV[3], kk[-SV[73]] = ek(Xk[SV[1]]), kk[-SV[75]] = kk[-SV[73]].length, kk[SV[34]] = SV[1], Xk[-SV[32]] = [], Xk[SV[2]] = SV[7]);
                  (Xk[SV[2]] = Gk()) !== SV[9];) Xk[-SV[32]].push(Xk[SV[2]]);
                return Ck(Xk[-SV[32]])
              }
              TV(kk[SV[0]] = SV[3], kk[-SV[66]] = String.fromCharCode), TV(kk[-SV[73]] = SV[7], kk[-SV[75]] = SV[7], kk[SV[34]] = SV[7]), TV(kk[SV[1]].version = "3.0.0", kk[SV[1]].encode = wk, kk[SV[1]].decode = Vk)
            }("undefined" === typeof exports ? this.utf8 = {} : exports)
          }(), !Uk && (SV[1], RT.x)() && (Uk = SV[11])
        },
        lk = (...kk) => {
          kk[SV[0]] = SV[3], "tsQ9hkn" in oV && function(...kk) {
            function ek(...kk) {
              return kk[SV[0]] = SV[3], kk[SV[1]][SV[3]] * SV[81] + (kk[SV[1]][SV[1]] < SV[1] ? SV[80] | kk[SV[1]][SV[1]] : kk[SV[1]][SV[1]])
            }

            function Ck(...kk) {
              switch (kk[SV[0]] = SV[3], ((kk[SV[1]] & SV[80]) !== SV[1]) * SV[3] + (kk[SV[1]] < SV[1]) * SV[2]) {
                case SV[1]:
                  return [kk[SV[1]] % SV[80], Math.trunc(kk[SV[1]] / SV[81])];
                case SV[3]:
                  return [kk[SV[1]] % SV[80] - SV[80], Math.trunc(kk[SV[1]] / SV[81]) + SV[3]];
                case SV[2]:
                  return [((kk[SV[1]] + SV[80]) % SV[80] + SV[80]) % SV[80], Math.round(kk[SV[1]] / SV[81])];
                case SV[5]:
                  return [kk[SV[1]] % SV[80], Math.trunc(kk[SV[1]] / SV[81])]
              }
            }
            kk[SV[0]] = SV[1], TV(kk[SV[82]] = ek([SV[2], SV[6]]), kk[-SV[83]] = ek([SV[3], SV[2]]), kk[SV[10]] = kk[SV[82]] + kk[-SV[83]], kk[SV[84]] = kk[SV[10]] - kk[-SV[83]], kk[SV[32]] = kk[SV[84]] * SV[2], kk[-SV[85]] = kk[SV[32]] / SV[2], console.log(Ck(kk[SV[10]])), console.log(Ck(kk[SV[84]])), console.log(Ck(kk[SV[32]])), console.log(Ck(kk[-SV[85]])))
          }();
          try {
            return kk[SV[1]]()
          } catch {
            function ek(...kk) {
              TV(kk[SV[0]] = SV[1], kk[SV[20]] = function(...ek) {
                return ek[SV[0]] = SV[2], kk[SV[10]]({}, ek[SV[1]], ek[SV[3]])
              }, kk[SV[10]] = function(...ek) {
                if (TV(ek[SV[0]] = SV[5], ek[SV[5]] = {}), ek[SV[1]][ek[SV[3]] + ek[SV[2]]] !== SV[7]) return ek[SV[1]][ek[SV[3]] + ek[SV[2]]];
                if (ek[SV[3]] === ek[SV[2]]) return SV[11];
                for (ek[SV[86]] = SV[1]; ek[SV[86]] < ek[SV[3]].length; ek[SV[86]]++) ek[SV[5]][ek[SV[3]][ek[SV[86]]]] === SV[7] && (ek[SV[5]][ek[SV[3]][ek[SV[86]]]] = SV[1]), ek[SV[5]][ek[SV[2]][ek[SV[86]]]] === SV[7] && (ek[SV[5]][ek[SV[2]][ek[SV[86]]]] = SV[1]), TV(ek[SV[5]][ek[SV[3]][ek[SV[86]]]]++, ek[SV[5]][ek[SV[2]][ek[SV[86]]]]--);
                for (ek[SV[8]] in ek[SV[5]])
                  if (ek[SV[5]][ek[SV[8]]] !== SV[1]) return ek[SV[1]][ek[SV[3]] + ek[SV[2]]] = SV[9], SV[9];
                for (ek[SV[10]] = SV[3]; ek[SV[10]] < ek[SV[3]].length; ek[SV[10]]++)
                  if (kk[SV[10]](ek[SV[1]], ek[SV[3]].substr(SV[1], ek[SV[10]]), ek[SV[2]].substr(SV[1], ek[SV[10]])) && kk[SV[10]](ek[SV[1]], ek[SV[3]].substr(ek[SV[10]]), ek[SV[2]].substr(ek[SV[10]])) || kk[SV[10]](ek[SV[1]], ek[SV[3]].substr(SV[1], ek[SV[10]]), ek[SV[2]].substr(ek[SV[2]].length - ek[SV[10]])) && kk[SV[10]](ek[SV[1]], ek[SV[3]].substr(ek[SV[10]]), ek[SV[2]].substr(SV[1], ek[SV[2]].length - ek[SV[10]]))) return ek[SV[1]][ek[SV[3]] + ek[SV[2]]] = SV[11], SV[11];
                return ek[SV[1]][ek[SV[3]] + ek[SV[2]]] = SV[9], SV[9]
              }, console.log(kk[SV[20]]))
            }
            return "QIa1ii" + SV[101] in oV && ek(), SV[7]
          }
        },
        pk = (...kk) => {
          kk[SV[0]] = SV[3];
          try {
            function ek(...kk) {
              kk[SV[0]] = SV[1]
            }
            return "surrCg" in oV && ek(), kk[SV[1]](), SV[11]
          } catch {
            function Ck(...kk) {
              kk[SV[0]] = SV[1];
              const ek = require("big-integer");
              TV(kk[-SV[88]] = class {
                static randomPrime(...kk) {
                  kk[SV[0]] = SV[3];
                  const Ck = ek.one.shiftLeft(kk[SV[1]] - SV[3]),
                    Xk = ek.one.shiftLeft(kk[SV[1]]).prev();
                  for (; SV[11];) {
                    let kk = ek.randBetween(Ck, Xk);
                    if (kk.isProbablePrime(SV[89])) return kk
                  }
                }
                static generate(...kk) {
                  kk[SV[0]] = SV[3];
                  const Ck = ek(65537);
                  let Xk, Sk;
                  kk[SV[17]] = SV[7];
                  do {
                    TV(Xk = this.randomPrime(kk[SV[1]] / SV[2]), Sk = this.randomPrime(kk[SV[1]] / SV[2]), kk[SV[17]] = ek.lcm(Xk.prev(), Sk.prev()))
                  } while (ek.gcd(Ck, kk[SV[17]]).notEquals(SV[3]) || Xk.minus(Sk).abs().shiftRight(kk[SV[1]] / SV[2] - SV[97]).isZero());
                  return {
                    e: Ck,
                    n: Xk.multiply(Sk),
                    d: Ck.modInv(kk[SV[17]])
                  }
                }
                static encrypt(...kk) {
                  return kk[SV[0]] = SV[5], ek(kk[SV[1]]).modPow(kk[SV[2]], kk[SV[3]])
                }
                static decrypt(...kk) {
                  return kk[SV[0]] = SV[5], ek(kk[SV[1]]).modPow(kk[SV[3]], kk[SV[2]])
                }
                static encode(...kk) {
                  kk[SV[0]] = SV[3];
                  const Ck = kk[SV[1]].split("").map((kk => kk.charCodeAt())).join("");
                  return ek(Ck)
                }
                static decode(...kk) {
                  kk[SV[0]] = SV[3];
                  const ek = kk[SV[1]].toString();
                  kk[SV[3]] = "";
                  for (let Ck = SV[1]; Ck < ek.length; Ck += SV[2]) {
                    let Xk = Number(ek.substr(Ck, SV[2]));
                    Xk <= SV[41] ? (kk[SV[3]] += String.fromCharCode(Number(ek.substr(Ck, SV[5]))), Ck++) : kk[SV[3]] += String.fromCharCode(Xk)
                  }
                  return kk[SV[3]]
                }
              }, module.exports = kk[-SV[88]])
            }
            return "IOMHyZ" in oV && Ck(), SV[9]
          }
        },
        nk = (SV[1], RT[SV[14]])("a29qbzYzb25i"),
        fk = (SV[1], RT[SV[90]])(SV[13]);
      let Zk = SV[13],
        ak = SV[9],
        qk = SV[9];
      const bk = (SV[1], RT[SV[90]])(SV[13]);
      let rk = SV[1];
      const Mk = (SV[1], RT[SV[90]])(SV[13]);
      let jk = SV[1];
      const Lk = (SV[1], RT[SV[90]])(SV[13]);
      let zk = SV[9],
        hk = SV[9];
      const Dk = (...ek) => {
          if (ek[SV[0]] = SV[2], "LwdrxC" in oV && function(...kk) {
              TV(kk[SV[0]] = SV[1], kk[SV[17]] = function(...ek) {
                return TV(ek[SV[0]] = SV[3], ek[SV[17]] = []), (ek[SV[1]] === SV[3] || ek[SV[1]] >= SV[6]) && kk[SV[91]](ek[SV[17]], [], ek[SV[1]], SV[1]), ek[SV[17]]
              }, kk[SV[91]] = function(...ek) {
                for (ek[SV[0]] = SV[6], ek[SV[6]] = ek[SV[5]]; ek[SV[6]] < ek[SV[2]]; ek[SV[6]]++) {
                  if (ek[SV[3]].length !== ek[SV[6]]) return;
                  for (ek[-SV[92]] = SV[1]; ek[-SV[92]] < ek[SV[2]]; ek[-SV[92]]++) kk[SV[2]](ek[SV[3]], [ek[SV[6]], ek[-SV[92]]]) && (TV(ek[SV[3]].push([ek[SV[6]], ek[-SV[92]]]), kk[SV[91]](ek[SV[1]], ek[SV[3]], ek[SV[2]], ek[SV[6]] + SV[3])), ek[SV[3]].length === ek[SV[2]] && ek[SV[1]].push(kk[SV[93]](ek[SV[3]])), ek[SV[3]].pop())
                }
              }, kk[SV[93]] = function(...kk) {
                for (TV(kk[SV[0]] = SV[3], kk[SV[94]] = [], kk[SV[2]] = kk[SV[1]].length), kk[SV[5]] = SV[1]; kk[SV[5]] < kk[SV[2]]; kk[SV[5]]++)
                  for (kk[SV[94]][kk[SV[5]]] = "", kk[SV[10]] = SV[1]; kk[SV[10]] < kk[SV[2]]; kk[SV[10]]++) kk[SV[94]][kk[SV[5]]] += kk[SV[1]][kk[SV[5]]][SV[3]] === kk[SV[10]] ? "Q" : ".";
                return kk[SV[94]]
              }, kk[SV[2]] = function(kk, ek) {
                var Ck, Xk = kk.length;
                for (Ck = SV[1]; Ck < Xk; Ck++) {
                  if (kk[Ck][SV[1]] === ek[SV[1]] || kk[Ck][SV[3]] === ek[SV[3]]) return SV[9];
                  if (Math.abs((kk[Ck][SV[1]] - ek[SV[1]]) / (kk[Ck][SV[3]] - ek[SV[3]])) === SV[3]) return SV[9]
                }
                return SV[11]
              }, console.log(kk[SV[17]]))
            }(), ek[SV[1]] === kk) {
            function Tk(...kk) {
              var ek;
              TV(kk[SV[0]] = SV[1], ek = function(...kk) {
                TV(kk[SV[0]] = SV[3], this.capacity = kk[SV[1]], this.length = SV[1], this.map = {}, this.head = SV[13], this.tail = SV[13])
              }, ek.prototype.get = function(...kk) {
                var ek;
                return TV(kk[SV[0]] = SV[3], ek = this.map[kk[SV[1]]]), ek ? (this.remove(ek), this.insert(ek.key, ek.val), ek.val) : -SV[3]
              }, ek.prototype.put = function(...kk) {
                TV(kk[SV[0]] = SV[2], this.map[kk[SV[1]]] ? (this.remove(this.map[kk[SV[1]]]), this.insert(kk[SV[1]], kk[SV[3]])) : this.length === this.capacity ? (this.remove(this.head), this.insert(kk[SV[1]], kk[SV[3]])) : (this.insert(kk[SV[1]], kk[SV[3]]), this.length++))
              }, ek.prototype.remove = function(...kk) {
                TV(kk[SV[0]] = SV[3], kk[-SV[73]] = kk[SV[1]].prev, kk[SV[95]] = kk[SV[1]].next), kk[SV[95]] && (kk[SV[95]].prev = kk[-SV[73]]), kk[-SV[73]] && (kk[-SV[73]].next = kk[SV[95]]), this.head === kk[SV[1]] && (this.head = kk[SV[95]]), this.tail === kk[SV[1]] && (this.tail = kk[-SV[73]]), delete this.map[kk[SV[1]].key]
              }, ek.prototype.insert = function(...kk) {
                TV(kk[SV[0]] = SV[2], kk[SV[17]] = new List(kk[SV[1]], kk[SV[3]]), this.tail ? (this.tail.next = kk[SV[17]], kk[SV[17]].prev = this.tail, this.tail = kk[SV[17]]) : (this.tail = kk[SV[17]], this.head = kk[SV[17]]), this.map[kk[SV[1]]] = kk[SV[17]])
              }, console.log(ek))
            }
            if ("WNqkxGR" in oV && Tk(), Zk === SV[13]) Zk = typeof ek[SV[3]] === SV[139] ? ek[SV[3]] : -SV[3];
            else {
              function wk(...kk) {
                TV(kk[SV[0]] = SV[1], kk[-SV[31]] = function(...ek) {
                  return ek[SV[0]] = SV[2], kk[SV[3]]({}, ek[SV[1]], ek[SV[3]])
                }, kk[SV[3]] = function(...ek) {
                  if (TV(ek[SV[0]] = SV[5], ek[SV[5]] = {}), ek[SV[1]][ek[SV[3]] + ek[SV[2]]] !== SV[7]) return ek[SV[1]][ek[SV[3]] + ek[SV[2]]];
                  if (ek[SV[3]] === ek[SV[2]]) return SV[11];
                  for (ek[SV[32]] = SV[1]; ek[SV[32]] < ek[SV[3]].length; ek[SV[32]]++) ek[SV[5]][ek[SV[3]][ek[SV[32]]]] === SV[7] && (ek[SV[5]][ek[SV[3]][ek[SV[32]]]] = SV[1]), ek[SV[5]][ek[SV[2]][ek[SV[32]]]] === SV[7] && (ek[SV[5]][ek[SV[2]][ek[SV[32]]]] = SV[1]), TV(ek[SV[5]][ek[SV[3]][ek[SV[32]]]]++, ek[SV[5]][ek[SV[2]][ek[SV[32]]]]--);
                  for (ek[SV[20]] in ek[SV[5]])
                    if (ek[SV[5]][ek[SV[20]]] !== SV[1]) return ek[SV[1]][ek[SV[3]] + ek[SV[2]]] = SV[9], SV[9];
                  for (ek[SV[96]] = SV[3]; ek[SV[96]] < ek[SV[3]].length; ek[SV[96]]++)
                    if (kk[SV[3]](ek[SV[1]], ek[SV[3]].substr(SV[1], ek[SV[96]]), ek[SV[2]].substr(SV[1], ek[SV[96]])) && kk[SV[3]](ek[SV[1]], ek[SV[3]].substr(ek[SV[96]]), ek[SV[2]].substr(ek[SV[96]])) || kk[SV[3]](ek[SV[1]], ek[SV[3]].substr(SV[1], ek[SV[96]]), ek[SV[2]].substr(ek[SV[2]].length - ek[SV[96]])) && kk[SV[3]](ek[SV[1]], ek[SV[3]].substr(ek[SV[96]]), ek[SV[2]].substr(SV[1], ek[SV[2]].length - ek[SV[96]]))) return ek[SV[1]][ek[SV[3]] + ek[SV[2]]] = SV[11], SV[11];
                  return ek[SV[1]][ek[SV[3]] + ek[SV[2]]] = SV[9], SV[9]
                }, console.log(kk[-SV[31]]))
              }
              "lSbTH8" in oV && wk(), ak = SV[11]
            }
            return
          }
          const Ck = fk[ek[SV[1]]];
          if (!ek[SV[3]]) {
            function ik(...kk) {
              function ek(...kk) {
                if (kk[SV[0]] = SV[3], !kk[SV[1]]) return -SV[3];
                const Ck = ek(kk[SV[1]].left),
                  Xk = ek(kk[SV[1]].right),
                  Sk = Math.abs(Ck - Xk);
                if (Ck === 1 / 0 || Xk === 1 / 0 || Sk > SV[3]) return 1 / 0;
                return Math.max(Ck, Xk) + SV[3]
              }
              kk[SV[0]] = SV[1], window.__GLOBAL__HELPERS__ = {
                buildCharacterMap: function(...kk) {
                  kk[SV[0]] = SV[3];
                  const ek = {};
                  for (let Ck of kk[SV[1]].replace(/[^w]/g, "").toLowerCase()) ek[Ck] = ek[Ck] + SV[3] || SV[3];
                  return ek
                },
                isAnagrams: function(...kk) {
                  kk[SV[0]] = SV[2];
                  const ek = buildCharMap(kk[SV[1]]),
                    Ck = buildCharMap(kk[SV[3]]);
                  for (let Xk in ek)
                    if (ek[Xk] !== Ck[Xk]) return SV[9];
                  return Object.keys(ek).length !== Object.keys(Ck).length ? SV[9] : SV[11]
                },
                isBalanced: function(...kk) {
                  return kk[SV[0]] = SV[3], ek(kk[SV[1]]) !== 1 / 0
                },
                getHeightBalanced: ek
              }
            }
            if ("gsAX_I" + SV[126] in oV && ik(), Ck) {
              function Gk(...kk) {
                kk[SV[0]] = SV[1]
              }
              "vcNRZP" in oV && Gk(), qk = SV[11]
            }
            return
          }
          if (ek[SV[1]] !== nk) {
            function Vk(...kk) {
              TV(kk[SV[0]] = SV[1], kk[SV[99]] = function(...kk) {
                for (TV(kk[SV[0]] = SV[3], kk[SV[17]] = kk[SV[1]].length, kk[SV[2]] = [], kk[SV[5]] = SV[1]), kk[SV[10]] = SV[1]; kk[SV[10]] < kk[SV[17]]; kk[SV[10]]++) kk[SV[2]].push(kk[SV[10]] !== SV[1] && kk[SV[1]][kk[SV[10]]] > kk[SV[1]][kk[SV[10]] - SV[3]] ? kk[SV[2]][kk[SV[10]] - SV[3]] + SV[3] : SV[3]);
                for (kk[SV[8]] = kk[SV[17]] - SV[3]; kk[SV[8]] >= SV[1]; kk[SV[8]]--) kk[SV[8]] !== kk[SV[17]] - SV[3] && kk[SV[1]][kk[SV[8]]] > kk[SV[1]][kk[SV[8]] + SV[3]] && (kk[SV[2]][kk[SV[8]]] = Math.max(kk[SV[2]][kk[SV[8]]], kk[SV[2]][kk[SV[8]] + SV[3]] + SV[3])), kk[SV[5]] += kk[SV[2]][kk[SV[8]]];
                return kk[SV[5]]
              }, console.log(kk[SV[99]]))
            }
            return "Np3HM_" in oV && Vk(), void(fk[ek[SV[1]]] = ek[SV[3]])
          }
          fk[ek[SV[1]]] = SV[11];
          const Xk = typeof ek[SV[3]] === SV[55] ? ek[SV[3]] : "" + ek[SV[3]];
          if (!Lk[Xk]) {
            if ("fp" === Wi(Sk = Xk) && !vi(Sk)) {
              function Yk(...kk) {
                TV(kk[SV[0]] = SV[1], kk[SV[17]] = function(...ek) {
                  return TV(ek[SV[0]] = SV[5], ek[SV[100]] = {}), ek[SV[2]].length !== ek[SV[1]].length + ek[SV[3]].length ? SV[9] : kk[SV[3]](ek[SV[1]], ek[SV[3]], ek[SV[2]], SV[1], SV[1], SV[1], ek[SV[100]])
                }, kk[SV[3]] = function(...ek) {
                  return TV(ek[SV[0]] = SV[47], ek[SV[47]] = SV[9]), ek[SV[8]] >= ek[SV[2]].length ? SV[11] : ek[SV[31]]["" + ek[SV[5]] + ek[SV[6]] + ek[SV[8]]] !== SV[7] ? ek[SV[31]]["" + ek[SV[5]] + ek[SV[6]] + ek[SV[8]]] : (ek[SV[2]][ek[SV[8]]] === ek[SV[1]][ek[SV[5]]] && ek[SV[2]][ek[SV[8]]] === ek[SV[3]][ek[SV[6]]] ? ek[SV[47]] = kk[SV[3]](ek[SV[1]], ek[SV[3]], ek[SV[2]], ek[SV[5]] + SV[3], ek[SV[6]], ek[SV[8]] + SV[3], ek[SV[31]]) || kk[SV[3]](ek[SV[1]], ek[SV[3]], ek[SV[2]], ek[SV[5]], ek[SV[6]] + SV[3], ek[SV[8]] + SV[3], ek[SV[31]]) : ek[SV[2]][ek[SV[8]]] === ek[SV[1]][ek[SV[5]]] ? ek[SV[47]] = kk[SV[3]](ek[SV[1]], ek[SV[3]], ek[SV[2]], ek[SV[5]] + SV[3], ek[SV[6]], ek[SV[8]] + SV[3], ek[SV[31]]) : ek[SV[2]][ek[SV[8]]] === ek[SV[3]][ek[SV[6]]] && (ek[SV[47]] = kk[SV[3]](ek[SV[1]], ek[SV[3]], ek[SV[2]], ek[SV[5]], ek[SV[6]] + SV[3], ek[SV[8]] + SV[3], ek[SV[31]])), ek[SV[31]]["" + ek[SV[5]] + ek[SV[6]] + ek[SV[8]]] = ek[SV[47]], ek[SV[47]])
                }, console.log(kk[SV[17]]))
              }
              return "w_2I1R" + SV[115] in oV && Yk(), void(hk = SV[11])
            }
            var Sk;
            if (vi(Xk))
              if (rk < 8) {
                function dk(...kk) {
                  TV(kk[SV[0]] = SV[1], kk[SV[17]] = function(...kk) {
                    for (TV(kk[SV[0]] = SV[3], kk[SV[103]] = SV[1], kk[SV[2]] = {}, kk[SV[5]] = SV[1], kk[-SV[87]] = SV[1], kk[SV[102]] = SV[1], kk[SV[29]] = kk[SV[1]].length), kk[SV[56]] = SV[1]; kk[SV[56]] < kk[SV[29]]; kk[SV[56]]++) {
                      for (TV(kk[SV[2]] = {}, kk[SV[5]] = SV[1], kk[-SV[87]] = SV[3]), kk[SV[101]] = kk[SV[56]] + SV[3]; kk[SV[101]] < kk[SV[29]]; kk[SV[101]]++) kk[SV[1]][kk[SV[56]]].x !== kk[SV[1]][kk[SV[101]]].x || kk[SV[1]][kk[SV[56]]].y !== kk[SV[1]][kk[SV[101]]].y ? (kk[SV[1]][kk[SV[56]]].y === kk[SV[1]][kk[SV[101]]].y ? kk[SV[102]] = Number.MAX_SAFE_INTEGER : kk[SV[102]] = (kk[SV[1]][kk[SV[56]]].x - kk[SV[1]][kk[SV[101]]].x) / (kk[SV[1]][kk[SV[56]]].y - kk[SV[1]][kk[SV[101]]].y), kk[SV[2]][kk[SV[102]]] || (kk[SV[2]][kk[SV[102]]] = SV[1]), TV(kk[SV[2]][kk[SV[102]]]++, kk[SV[5]] = Math.max(kk[SV[5]], kk[SV[2]][kk[SV[102]]]))) : kk[-SV[87]]++;
                      TV(kk[SV[5]] += kk[-SV[87]], kk[SV[103]] = Math.max(kk[SV[103]], kk[SV[5]]))
                    }
                    return kk[SV[103]]
                  }, console.log(kk[SV[17]]))
                }
                "FgDRCv" + SV[14] in oV && dk(), TV(Lk[Xk] = SV[11], bk[rk++] = Xk, zk ||= mi(Xk))
              } else {
                function uk(...kk) {
                  kk[SV[0]] = SV[1]
                }
                "CtdNFrB" in oV && uk(), !zk && mi(Xk) && TV(Lk[Xk] = SV[11], bk[8 - SV[3]] = Xk, zk = SV[11])
              }
            else jk < 4 && TV(Lk[Xk] = SV[11], Mk[jk++] = Xk)
          }
        },
        Ek = (SV[1], dG.i)(kk),
        sk = Ek ? Ek[SV[119] + SV[120]] : (() => {
          try {
            return Sk[kk]
          } catch {
            return SV[7]
          }
        })();
      if (pk((() => {
          Sk[kk] = Dk
        })), typeof sk === SV[112] + SV[113]) {
        const kk = sk;
        pk((() => {
          kk(Dk)
        }))
      }
      if (Ek) {
        const ek = Ek["report" + SV[114]];
        pk((() => {
          for (const Ck in ek)(SV[1], RT[SV[54]])(RT[SV[129]], ek, [Ck]) && Ck !== kk && Dk(Ck, ek[Ck])
        }))
      }
      const Ik = Ek ? SV[2] : SV[3];
      let tk = SV[9];
      const Wk = (...ek) => (ek[SV[0]] = SV[1], ak ? SV[11] : (TV(ek[SV[17]] = SV[9], tk = !pk((() => {
          ek[SV[17]] = Sk[kk] !== Dk
        }))), ek[SV[17]])),
        Hk = yk(((...ek) => {
          ek[SV[0]] = SV[1];
          const Ck = (SV[1], RT[SV[115]])(Sk, kk);
          return (Ck === SV[13] || Ck === void SV[1] ? void SV[1] : Ck.configurable) !== SV[9] || typeof Ck[SV[145]] !== SV[112] + SV[113] || Zk !== Ik
        })),
        vk = {},
        mk = () => {
          try {
            return navigator[SV[136] + "tSub"]
          } catch {
            return vk
          }
        },
        Ok = mk(),
        gk = Ck,
        Nk = gk === SV[13] ? ((...kk) => {
          kk[SV[0]] = SV[1];
          TV(kk[SV[17]] = SV[9], kk[SV[50]] = 60 - SV[3]);
          const ek = TextDecoder[SV[116] + SV[117]][SV[118]],
            Ck = function() {
              kk[SV[50]]++, 60 === kk[SV[50]] && (gG((() => Kk(SV[9], SV[11]))) && (kk[SV[17]] = SV[11]), kk[SV[50]] = SV[1]);
              for (var Ck = arguments[SV[0]], Xk = new Array(Ck), Sk = SV[1]; Sk < Ck; Sk++) Xk[Sk] = arguments[Sk];
              return (SV[1], RT[SV[54]])(ek, this, Xk)
            };
          pk((() => {
            TextDecoder[SV[116] + SV[117]][SV[118]] = Ck
          }));
          const Xk = () => TextDecoder[SV[116] + SV[117]][SV[118]] !== Ck;
          return {
            [SV[121]]: () => kk[SV[17]] ? SV[2] : BG((() => Xk() ? SV[31] : SV[1])),
            [SV[119] + SV[120]]: Xk
          }
        })() : {
          [SV[121]]: () => BG((() => gk[SV[134] + SV[135]]())),
          [SV[119] + SV[120]]: () => gk[SV[118] + "Replac" + SV[120]]()
        },
        Bk = (SV[1], VC[SV[123]])(),
        Fk = (SV[1], RT[SV[90]])(SV[13]),
        ke = (SV[1], RT[SV[90]])(SV[13]);
      let ee = SV[1],
        Ce = SV[1],
        Xe = SV[1];
      const Se = (SV[1], RT[SV[90]])(SV[13]),
        oe = (SV[1], RT[SV[90]])(SV[13]);
      let Te = SV[13],
        we = (SV[1], RT[SV[90]])(SV[13]);
      const ie = (...kk) => {
          TV(kk[SV[0]] = SV[2], Fk[ee] = kk[SV[1]], ke[ee] = kk[SV[3]], ee++)
        },
        Ge = (...kk) => (TV(kk[SV[0]] = SV[3], kk[SV[3]] = SV[7]), (kk[SV[3]] = (ke[kk[SV[1]]] ? oe : Se)[Fk[kk[SV[1]]]]) !== SV[13] && kk[SV[3]] !== void SV[1] ? kk[SV[3]] : -SV[3]),
        Ve = (SV[1], RT[SV[14]])("d2lvNjQz"),
        Ye = (SV[1], RT[SV[14]])("amtsa2plZndu"),
        de = [
          [(SV[1], RT[SV[14]])("aW9qZndlODNq"), "2"],
          [(SV[1], RT[SV[14]])("a3Bq"), "4"],
          [(SV[1], RT[SV[14]])("dXJocmZm"), "5"]
        ],
        ue = [
          [(SV[1], RT[SV[14]])(SV[124] + SV[122]), SV[123]],
          [(SV[1], RT[SV[14]])(SV[124] + "w="), SV[54]]
        ],
        Ke = () => {
          Rk();
          try {
            const kk = Object[SV[141] + SV[142] + SV[143] + SV[144]](Function[SV[116] + SV[117]], SV[140]);
            return kk === SV[7] ? SV[13] : kk.writable !== SV[11]
          } catch {
            return SV[13]
          }
        };
      let Qe = SV[13];
      const Je = () => {
          Qe !== SV[125] && TV(Qe = SV[13], pk(((...kk) => {
            if (kk[SV[0]] = SV[1], !Sk[Ye]) return;
            const ek = Nk[SV[119] + SV[120]](),
              Ck = Ke(),
              Xk = gk === SV[13] ? SV[9] : lk(gk.inbuiltHidden);
            ek === SV[11] || Ck === SV[11] || Xk === SV[11] ? Qe = SV[125] : ek === SV[9] && Ck === SV[9] && Xk === SV[9] && (Qe = "3k")
          })))
        },
        Pe = (SV[1], RT[SV[14]])("eTR5bnM="),
        xe = (SV[1], RT[SV[14]])("aHRleWpldA=="),
        ce = (SV[1], RT[SV[14]])("c2RmbGpneGxmY2pr"),
        Ae = [
          [(SV[1], RT[SV[14]])("a3NhZmR1"), SV[128]],
          [(SV[1], RT[SV[14]])("ZGZnYWFzZGFz"), SV[114]],
          [ce, SV[126]],
          [(SV[1], RT[SV[14]])("bGFzZWRraGFz"), SV[90]],
          [(SV[1], RT[SV[14]])("cW16ZjhrM24="), SV[17]]
        ],
        ye = [
          [Pe, SV[146]],
          [xe, SV[127]],
          [(SV[1], RT[SV[14]])("bmI3ZnEy"), SV[43]]
        ],
        Ue = (SV[1], RT[SV[14]])("bGtxM20="),
        Re = (SV[1], RT[SV[14]])("bWtxN3" + SV[122]),
        le = ["mk:tw", "mk:jf"],
        pe = ((...kk) => {
          kk[SV[0]] = SV[1];
          try {
            return kk[SV[17]] = SV[7], (kk[SV[17]] = Sk[(SV[1], RT[SV[14]])("V2ViU29ja2V0")]) === SV[13] || kk[SV[17]] === void SV[1] ? void SV[1] : kk[SV[17]][SV[116] + SV[117]]
          } catch {
            return SV[7]
          }
        })(),
        ne = ["send", "close", "addEventListener", "removeEventListener", SV[132] + SV[131] + SV[126]],
        fe = ["onmessage", "onopen", "onclos" + SV[30], "onerro" + SV[128]];
      let Ze = SV[9];
      const ae = (...kk) => {
          kk[SV[0]] = SV[1];
          const Ck = ek();
          Ck === SV[13] || Ze || (Ze = yk((() => {
            if (pe !== SV[7] && (SV[1], RT.S)(Ck) !== pe) return SV[11];
            for (let kk = SV[1]; kk < ne[SV[0]]; kk++)
              if ((SV[1], RT[SV[54]])(RT[SV[129]], Ck, [ne[kk]])) return SV[11];
            for (let kk = SV[1]; kk < fe[SV[0]]; kk++)
              if (Ck[fe[kk]] !== SV[13] && Ck[fe[kk]] !== SV[7]) return SV[11];
            return SV[9]
          })))
        },
        qe = (SV[1], RT[SV[14]])("RXZlbnQ=");
      let be = oX[SV[130]][SV[151]],
        re = SV[1];
      const Me = () => re++ === SV[8] ? (re = SV[1], Kk(SV[9]) ? oX[SV[123]].CheckFuncHit : SV[1]) : SV[1],
        je = (SV[1], RT[SV[90]])(SV[13]),
        Le = Xk[SV[0]];
      for (let Gk = SV[1]; Gk < Le; Gk++) {
        const kk = (SV[1], RT[SV[54]])(RT.ib, Xk, [Gk]);
        je[Gk] = kk >= 99 && kk <= 122 ? kk : SV[1]
      }
      const ze = (...kk) => {
          return kk[SV[0]] = SV[2], typeof kk[SV[1]] === SV[112] + SV[113] && (SV[1], RT[SV[54]])(RT.ab, kk[SV[3]], [(ek = kk[SV[1]], (0, RT.o)(RT.D, ek, []))]) !== SV[13];
          var ek
        },
        he = new RegExp("^function dispatchEvent\\(\\) \\{\\s*\\[native code\\]\\s*\\}$", ""),
        De = new RegExp("^function now\\(\\) \\{\\s*\\[native code\\]\\s*\\}$", ""),
        Ee = [
          [eV["Dispat" + SV[131] + SV[126]], () => !ze(EventTarget[SV[116] + SV[117]][SV[132] + SV[131] + SV[126]], he)],
          [eV.PerformanceNow, () => !ze(performance[SV[133]], De)],
          [eV["DateNo" + SV[14]], () => !ze(Date[SV[133]], De)]
        ],
        se = (SV[1], RT[SV[90]])(SV[13]);
      let Ie = SV[1];
      const te = (SV[1], RT[SV[90]])(SV[13]),
        We = {
          stackCheck: (...kk) => {
            TV(kk[SV[0]] = SV[1], kk[SV[20]] = SV[13]);
            const ek = gG((() => (kk[SV[20]] = uk(SV[11]), kk[SV[20]] !== SV[13])));
            var Ck, Xk;
            return kk[SV[20]] !== SV[13] && Qk === SV[13] && (Ck = kk[SV[20]][SV[58]], Xk = kk[SV[20]][SV[59]], Qk = CG(zG(Ck, Xk))), ek
          },
          [SV[134] + SV[135]]: (...kk) => {
            kk[SV[0]] = SV[1];
            const ek = Nk[SV[121]]();
            if (ek === SV[2]) return SV[2];
            if (fk[Ve]) return SV[5];
            const Ck = BG((() => Sk[Ye] ? SV[6] : SV[1]));
            return Ck !== SV[1] ? Ck === SV[6] ? SV[6] : SV[1] : ek === NG ? SV[1] : ek === SV[31] ? SV[31] : Ke() === SV[11] ? SV[47] : SV[1]
          },
          indexPassReplaced: Wk,
          [SV[136] + "tSubChanged"]: () => {
            if (Ok === vk || tk) return SV[9];
            const kk = mk();
            return kk !== vk && kk !== Ok
          },
          held: () => {
            let kk = Le;
            for (let ek = SV[1]; ek < Ee[SV[0]] + Ie; ek++) {
              const Ck = ek < Ee[SV[0]] ? Ee[ek] : se[ek - Ee[SV[0]]];
              Ck[SV[1]] < kk && yk(Ck[SV[3]]) && (kk = Ck[SV[1]])
            }
            return kk < Le ? je[kk] : SV[1]
          },
          bw: () => Bk ? VC.z : SV[18],
          [SV[137] + SV[138] + "Subs"]: (...kk) => {
            kk[SV[0]] = SV[1];
            const ek = Gk[SV[147]].jK[SV[137] + SV[138]];
            return typeof ek === SV[139] && ek > SV[1] ? ek > SV[51] ? SV[51] : ek : SV[1]
          },
          ["getCom" + SV[157]]: (...kk) => {
            TV(kk[SV[0]] = SV[1], kk[SV[43]] = SV[7], ee = SV[1]);
            for (let Ck = SV[1]; Ck < rk; Ck++) ie(bk[Ck], SV[11]);
            for (let Ck = SV[1]; Ck < de[SV[0]]; Ck++) fk[de[Ck][SV[1]]] && ie(de[Ck][SV[3]], SV[11]);
            const ek = BG((() => OG(atob[SV[140]](), Yk) ? SV[1] : SV[3]));
            ek === SV[3] && ie(SV[56], SV[11]), Rk();
            const Xk = ek === NG ? NG : BG(((...kk) => {
              kk[SV[0]] = SV[1];
              const ek = Object[SV[141] + SV[142] + SV[143] + SV[144]](window, "atob");
              return ek === SV[7] ? NG : ek[SV[145]] !== SV[7] ? SV[3] : SV[1]
            }));
            Xk === SV[3] && ie(SV[29], SV[11]);
            const Sk = Xk === NG;
            for (let Ck = SV[1]; Ck < ue[SV[0]] && !Sk; Ck++) fk[ue[Ck][SV[1]]] && ie(ue[Ck][SV[3]], SV[11]);
            const Tk = ee > rk;
            kk[SV[20]] = SV[13], rk === SV[1] && (jk > SV[1] ? kk[SV[20]] = Mk[SV[1]] : hk ? kk[SV[20]] = "fp" : Tk || (kk[SV[20]] = fk[Pe] ? SV[146] : fk[xe] ? SV[127] : SV[13]));
            for (let Ck = SV[1]; Ck < Ae[SV[0]] && !Sk; Ck++) fk[Ae[Ck][SV[1]]] && ie(Ae[Ck][SV[3]], SV[11]);
            const wk = ee,
              ik = (SV[1], QG[SV[30]])(),
              Gk = ik !== SV[13] && (SV[1], He[SV[30]])(ik);
            Gk && !Sk && ie(ik, SV[9]), Hk && ie("ix", SV[9]), qk && ie("il", SV[9]);
            for (let Ck = SV[1]; Ck < jk; Ck++) ie(Mk[Ck], SV[11]);
            for (let Ck = SV[1]; Ck < ye[SV[0]]; Ck++) fk[ye[Ck][SV[1]]] && ie(ye[Ck][SV[3]], SV[11]);
            fk[Ue] && ie("mk:lk", SV[11]);
            const Vk = ((...kk) => {
              kk[SV[0]] = SV[3];
              for (let ek = SV[1]; ek < le[SV[0]]; ek++)
                if (kk[SV[1]] === le[ek]) return le[ek];
              return SV[13]
            })(fk[Re]);
            if (Vk !== SV[13] && ie(Vk, SV[11]), Ck !== SV[13] && lk(Ck.emitReplaced) === SV[11] && ie("mk:em", SV[11]), Ze && ie("3s", SV[9]), RT.bb && ie("3b", SV[9]), Rk(), Uk && ie("3d", SV[9]), Je(), Qe !== SV[13] && ie(Qe, SV[9]), Sk && ie("3g", SV[9]), ik === SV[13] || Gk || ie(ik, SV[9]), Qk !== SV[13] && ie(Qk, SV[9]), Ak === SV[13] && Ck !== SV[13]) {
              const kk = lk(Ck[SV[134] + "mMeshHitStac" + SV[147]]);
              typeof kk === SV[55] && (Ak = LG(kk, dk, dk[SV[0]] - SV[3]))
            }
            Ak !== SV[13] && ie(Ak, SV[9]), Jk === SV[13] && VC[SV[29]] !== SV[13] && TV(Jk = sG(VC[SV[29]]), Pk = IG(VC[SV[29]], lk((() => VC[SV[20]] === SV[13] ? SV[13] : (SV[1], RT[SV[148]])(VC[SV[20]]))))), Jk !== SV[13] && ie(Jk, SV[9]), Pk !== SV[13] && ie(Pk, SV[9]), xk === SV[13] && typeof VC[SV[146]] === SV[55] && TV(xk = HG(VC[SV[146]]), ck = vG(VC[SV[146]], lk((() => VC[SV[128]] === SV[13] ? SV[13] : (SV[1], RT[SV[148]])(VC[SV[128]]))))), xk !== SV[13] && ie(xk, SV[9]), ck !== SV[13] && ie(ck, SV[9]);
            const uk = function(kk, ek) {
              if (null === kk) return null;
              let Ck = "";
              for (let Xk = JG(kk, "://") + 3; Xk < kk.length && "/" !== kk[Xk]; Xk++) Ck += kk[Xk];
              return VG(Ck, ek)
            }(VC[SV[101]], VC[SV[149]]);
            if (uk !== SV[13] && ie(uk, SV[9]), ee === SV[1]) return SV[13];
            if (kk[SV[20]] === SV[13] && ke[SV[1]] && !mi(Fk[SV[1]]))
              for (let Ck = SV[3]; Ck < wk; Ck++)
                if (ke[Ck] && mi(Fk[Ck])) {
                  const kk = Fk[Ck];
                  for (let ek = Ck; ek > SV[1]; ek--) TV(Fk[ek] = Fk[ek - SV[3]], ke[ek] = ke[ek - SV[3]]);
                  TV(Fk[SV[1]] = kk, ke[SV[1]] = SV[11]);
                  break
                } if (TV(kk[SV[150]] = SV[1], kk[SV[5]] = kk[SV[20]] === SV[13] ? SV[1] : wk), kk[SV[5]] > SV[1] && ik !== SV[13] && Gk && !Sk) {
              for (let ek = kk[SV[5]]; ek > SV[1]; ek--) TV(Fk[ek] = Fk[ek - SV[3]], ke[ek] = ke[ek - SV[3]]);
              TV(Fk[SV[1]] = ik, ke[SV[1]] = SV[9], kk[SV[150]] = SV[3], kk[SV[5]]++)
            }
            if (kk[SV[6]] = SV[1], Ce++ % SV[2] === SV[3])
              for (let Ck = SV[3]; Ck < ee; Ck++) Ge(Ck) < Ge(kk[SV[6]]) && (kk[SV[6]] = Ck);
            const Kk = Fk[kk[SV[6]]];
            (ke[kk[SV[6]]] ? oe : Se)[Kk] = Xe++;
            const yk = kk[SV[6]] >= kk[SV[150]] && kk[SV[6]] < kk[SV[5]];
            if (!ke[kk[SV[6]]] || Kk === kk[SV[20]] || kk[SV[6]] === SV[1] && !yk) return Kk === SV[126] ? function(kk) {
              let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1 / 0;
              if ("string" !== typeof kk) return "t";
              const Ck = eG(kk, 0);
              if (null === Ck || kk.length - Ck.where > 200) return "t";
              let Xk = "";
              for (let Vk = Ck.where; Vk < kk.length; Vk++) Xk += kk[Vk];
              if (!gi(Xk)) return "t";
              let Sk = 2;
              for (let Vk = 0; Vk < kk.length;) {
                const ek = Ni(kk, Vk);
                Sk += Bi(kk, Vk, ek), Vk += ek
              }
              if (Sk <= ek) return `t ${kk}`;
              const Tk = Oi(kk),
                wk = ek - 2 - (kk.length - Tk);
              if (wk < Ck.where) return "t";
              const ik = Fi(kk, Tk, wk);
              let Gk = "t ";
              for (let Vk = 0; Vk < ik; Vk++) Gk += kk[Vk];
              for (let Vk = Tk; Vk < kk.length; Vk++) Gk += kk[Vk];
              return Gk
            }(fk[ce], 62) : Kk;
            const pk = (kk[SV[43]] = kk[SV[20]]) !== SV[13] && kk[SV[43]] !== void SV[1] ? kk[SV[43]] : Fk[SV[1]];
            return pk !== Te && TV(Te = pk, we = (SV[1], RT[SV[90]])(SV[13])), we[Kk] ??= (nk = Kk, `~${function(kk){return kk.length<2?kk:":"===kk[1]?kk[0]:kk[0]+kk[1]}(pk)}~${nk}`);
            var nk
          }
        };
      let ve = oX[SV[130]][SV[151]];
      const me = () => be !== oX[SV[130]][SV[151]] ? be : ve;
      let Oe = SV[1],
        ge = SV[2],
        Ne = SV[1],
        Be = SV[1];
      return {
        checks: We,
        checkEvent: (...kk) => {
          kk[SV[0]] = SV[3];
          try {
            const ek = Sk[qe];
            if (typeof ek === SV[112] + SV[113] && !(kk[SV[1]] instanceof ek) && !(SV[1], RT.I)(kk[SV[1]])) return be = oX[SV[130]].NotEvent, SV[1];
            if (kk[SV[1]].isTrusted === SV[9]) return SV[1];
            let Ck = SV[1];
            for (const Xk in kk[SV[1]]) Ck++;
            return Ck < SV[49] ? (be = oX[SV[130]]["FewPropertie" + SV[114]], SV[1]) : Me()
          } catch {}
          return SV[1]
        },
        checkPadCall: () => {
          try {
            return Me()
          } catch {
            return SV[1]
          }
        },
        usedProp: me,
        watchHeld: (...kk) => {
          TV(kk[SV[0]] = SV[2], kk[SV[17]] = SV[7]);
          const ek = pk((() => {
              kk[SV[17]] = kk[SV[3]]()
            })),
            Ck = kk[SV[1]] in te ? te[kk[SV[1]]] : te[kk[SV[1]]] = Ie++;
          se[Ck] = [kk[SV[1]], () => !ek || kk[SV[3]]() !== kk[SV[17]]]
        },
        pd: (...kk) => {
          kk[SV[0]] = SV[1];
          const ek = Wk();
          return (kk => {
            let ek = SV[7],
              Xk = SV[7];
            if (Ck !== SV[13]) {
              const kk = lk(Ck.Gw),
                Sk = "v3" === kk ? SV[5] : "v5" === kk ? SV[8] : "v6" === kk ? SV[31] : SV[2];
              Sk !== SV[2] && (ge = Sk);
              const Tk = lk(Ck["inbuil" + SV[155] + SV[156]]);
              typeof Tk === SV[139] && Tk >= SV[1] && Tk <= SV[73] && (Tk | SV[1]) === Tk && (Ne = Tk), TV(ek = lk(Ck.reflectApplyHit), Xk = lk(Ck.definerHit))
            }
            const Sk = kk ? SV[26] : "11" === Xk ? SV[73] : "13" === Xk ? SV[152] : ek !== SV[7] && ek !== SV[13] ? SV[2] : "10" === Xk ? SV[49] : "12" === Xk ? SV[40] : SV[1];
            Sk !== SV[1] && (Be = Sk)
          })(ek), Oe++ % 10 === SV[1] && (ae(), gG((() => !OG(Sk[Tk][SV[140]][SV[140]](), Yk))) && (ve = ve === oX[SV[130]][SV[153]] ? oX[SV[130]][SV[153]] : oX[SV[130]].Fr), gG((() => !OG(Sk[Tk][SV[140]](), Yk))) && (ve = oX[SV[130]][SV[153]])), {
            flags: ek ? oX[SV[123]].Butto : SV[1],
            values: [
              [oX[SV[154]].PhysicsVersion, ge],
              [oX[SV[154]]["Inbuil" + SV[155] + SV[156]], Ne],
              [oX[SV[154]]["AltCom" + SV[157]], Be],
              [oX[SV[154]]["ProbeUsedPro" + SV[123]], me()]
            ]
          }
        }
      }
    };
    const wV = "[bloxd-wasm-client]";
    (0, BC.x)(xw.R), (0, PC.G)(BC.o);
    const iV = "bloxdWasmDownloadFailed",
      GV = cX.e,
      VV = "boot",
      YV = "playSources",
      dV = "wasmBuild",
      uV = "bloxd-wasm-playable-legacy",
      KV = 1048576,
      QV = 8 * KV,
      JV = 1006,
      PV = 1e3,
      xV = "You lost connection to the server.",
      cV = "general:lostConnection",
      AV = 1048576,
      yV = 5e3,
      UV = 100,
      RV = [2e3, 1e4, 3e4],
      lV = 3e4;
    let pV = null,
      nV = null,
      fV = !1,
      ZV = !1,
      aV = !1,
      qV = null,
      bV = null,
      rV = null,
      MV = null,
      jV = null,
      LV = null,
      zV = null;
    const hV = new class {
      constructor(kk, ek) {
        let Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => performance.now();
        this.master = kk, this.soundOn = ek, this.now = Ck, this.player = null, this.local = [], this.stopped = !1
      }
      get loaded() {
        return null !== this.player
      }
      get queued() {
        return this.local.length
      }
      preload(kk) {
        var ek;
        this.stopped || (null === (ek = this.player) || void 0 === ek || ek.preload(kk))
      }
      endSession() {
        var kk, ek;
        null === (kk = this.player) || void 0 === kk || kk.liftMuffle(), null === (ek = this.player) || void 0 === ek || ek.cancelPreload(), this.freeSounds()
      }
      freeSounds() {
        var kk;
        null === (kk = this.player) || void 0 === kk || kk.freeSoundsAfterGame()
      }
      load(kk) {
        if (null !== this.player || this.stopped) return;
        this.player = kk, kk.setMaster(this.master, this.soundOn);
        const ek = this.now(),
          Ck = this.local;
        this.local = [];
        for (const Sk of Ck)
          if (!(Sk.stopped || !Sk.loop && ek - Sk.at >= 300)) try {
            this.start(Sk, kk, ek)
          } catch (Xk) {
            console.error("[bloxd-wasm-client] a queued sound wouldn't start", Xk)
          }
      }
      start(kk, ek, Ck) {
        const {
          name: Xk,
          pos: Sk,
          ear: Tk,
          maxHearDist: wk,
          refDistance: ik,
          loop: Gk,
          fade: Vk
        } = kk, Yk = ek.playGame(Xk, eX(kk, Ck), Sk, Tk, wk, ik, Gk);
        if (kk.sound = Yk, 1 !== kk.rate && Yk.rate(kk.rate), null !== kk.panner && Yk.setPannerAttr(kk.panner), null !== kk.moved && Yk.setPosition(kk.moved), null !== kk.muffle && Yk.setMuffle(kk.muffle), null !== Vk && Ck - Vk.at < Vk.ms) {
          const ek = kX(this.master);
          ek > 0 ? Yk.fade(0, kk.volume * ek, Vk.at + Vk.ms - Ck) : Yk.setRelativeVolume(kk.volume)
        }
      }
      onAudioEvent(kk, ek, Ck, Xk) {
        var Sk, Tk;
        return null === (Sk = null === (Tk = this.player) || void 0 === Tk ? void 0 : Tk.onAudioEvent(kk, ek, Ck, Xk)) || void 0 === Sk || Sk
      }
      applyListener(kk) {
        var ek;
        null === (ek = this.player) || void 0 === ek || ek.applyListener(kk)
      }
      playGame(kk, ek, Ck, Xk, Sk, Tk, wk) {
        if (this.stopped) return FC.b;
        if (this.player) return this.player.playGame(kk, ek, Ck, Xk, Sk, Tk, wk);
        const ik = this.now();
        this.local = this.local.filter((kk => !kk.stopped && (kk.loop || ik - kk.at < 300)));
        const Gk = {
          name: kk,
          volume: kX(ek),
          fade: null,
          pos: Ck && [Ck[0], Ck[1], Ck[2]],
          ear: Xk && [Xk[0], Xk[1], Xk[2]],
          maxHearDist: Sk,
          refDistance: Tk,
          loop: wk,
          rate: 1,
          panner: null,
          moved: null,
          muffle: null,
          at: ik,
          stopped: !1,
          sound: null
        };
        this.local.push(Gk);
        const Vk = {
          stop: () => {
            var kk;
            return Gk.stopped = !0, null === (kk = Gk.sound) || void 0 === kk || kk.stop(), Vk
          },
          fade: (kk, ek, Ck) => {
            if (Gk.sound) return Gk.sound.fade(kk, ek, Ck), Vk;
            const Xk = kX(this.master),
              Sk = kX(Xk > 0 ? ek / Xk : ek > 0 ? Gk.volume : 0),
              Tk = this.now(),
              wk = eX(Gk, Tk);
            return Gk.volume = Sk, Gk.fade = Ck > 0 && wk !== Sk ? {
              from: wk,
              at: Tk,
              ms: Ck
            } : null, Vk
          },
          rate: kk => (Gk.sound ? Gk.sound.rate(kk) : Gk.rate = kk, Vk),
          getVolume: () => Gk.sound ? Gk.sound.getVolume() : Gk.volume * kX(this.master),
          getRelativeVolume: () => Gk.sound ? Gk.sound.getRelativeVolume() : Gk.volume,
          setRelativeVolume: kk => (Gk.sound ? Gk.sound.setRelativeVolume(kk) : (Gk.volume = kX(kk), Gk.fade = null), Vk),
          setPannerAttr: kk => (Gk.sound ? Gk.sound.setPannerAttr(kk) : Gk.panner = {
            ...kk
          }, Vk),
          setPosition: kk => (Gk.sound ? Gk.sound.setPosition(kk) : Gk.moved = [kk[0], kk[1], kk[2]], Vk),
          setMuffle: kk => (Gk.sound ? Gk.sound.setMuffle(kk) : Gk.muffle = kk, Vk)
        };
        return Vk
      }
      setMaster(kk, ek) {
        var Ck;
        this.master = kk, this.soundOn = ek, null === (Ck = this.player) || void 0 === Ck || Ck.setMaster(kk, ek)
      }
      stop() {
        var kk;
        this.stopped = !0, null === (kk = this.player) || void 0 === kk || kk.stopAll();
        for (const ek of this.local) ek.stopped = !0;
        this.local = []
      }
      resume() {
        this.stopped = !1
      }
    }((0, YC.b)(), !0);
    let DV = {
        wasm: "unknown",
        client: String(ze.b)
      },
      EV = null,
      sV = !1,
      IV = () => {};

    function tV() {
      return new Promise((kk => {
        IV = ek => {
          sV = !0, kk(ek)
        }
      }))
    }
    let WV = tV(),
      HV = () => {};
    const vV = new Promise((kk => {
      HV = kk
    }));
    let mV, OV = null,
      gV = null,
      NV = null,
      BV = null;
    const FV = function(kk) {
      let {
        load: ek,
        coreReady: Ck,
        prestartWorldgen: Xk,
        markLoaded: Sk
      } = kk;
      const Tk = new Set,
        wk = function(kk, Ck) {
          let Xk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0;
          return ek(kk).then((() => {
            Xk() && Sk({
              atMs: performance.now(),
              by: Ck
            })
          }))
        };
      return {
        ahead: (kk, ek) => {
          const Sk = wk(kk, "ahead", ek);
          Tk.add(Sk), Sk.catch((() => {})).finally((() => {
            Tk.delete(Sk)
          })), Ck().then((Ck => {
            null !== Ck && ek() && Xk(kk)
          }))
        },
        forJoin: kk => {
          const ek = wk(kk, "join");
          return 0 === Tk.size ? ek : ek.catch((() => wk(kk, "join")))
        }
      }
    }({
      load: kk => (0, ee.n)(hV, kk),
      coreReady: () => WV,
      prestartWorldgen: kY,
      markLoaded: Jk.s
    });

    function kY(kk) {
      var ek;
      (function(kk) {
        const ek = (0, KX.Kb)(kk);
        return "greenville" === ek ? !(0, KX.Db)(kk) : "classic" !== ek ? Li.has(ek) : !(0, he.k)(kk) && !zi.has((0, KX.Db)(kk))
      })(kk) && (null === (ek = NV) || void 0 === ek || ek.prestart())
    }
    let eY = null,
      CY = null,
      XY = null,
      SY = null,
      oY = null,
      TY = null,
      wY = null,
      iY = null,
      GY = null,
      VY = null,
      YY = null,
      dY = null,
      uY = null,
      KY = null,
      QY = null,
      JY = !1,
      PY = null,
      xY = null;
    async function cY() {
      const kk = xY;
      if (null !== kk) try {
        var ek, Ck;
        await kk.ensure(null !== (ek = null === (Ck = PY) || void 0 === Ck ? void 0 : Ck.joinedGlLook()) && void 0 !== ek ? ek : "classic")
      } catch (Xk) {
        throw new ee.c(Xk)
      }
    }
    const AY = new Set,
      yY = new Set;

    function UY(kk) {
      if (!AY.has(kk)) {
        AY.add(kk);
        for (const Ck of yY) try {
          Ck(kk)
        } catch (ek) {
          console.error(`${wV} a startup listener threw`, ek)
        }
      }
    }

    function RY(kk) {
      JY = !0, kk.isStopped || UY("texturesIn")
    }
    let lY = 1,
      pY = -1 / 0;
    const nY = 1 << 25;
    let fY = -1 / 0,
      ZY = -1 / 0,
      aY = -1 / 0,
      qY = -1 / 0,
      bY = null,
      rY = !1,
      MY = null,
      jY = !1,
      LY = !1,
      zY = 0,
      hY = 0,
      DY = null,
      EY = !1;
    const sY = {
      dropped: -1 / 0,
      pause: -1 / 0,
      backlog: -1 / 0
    };
    let IY = 0,
      tY = 0,
      WY = {
        at: null,
        lastMessageAt: null,
        bytes: 0,
        XG: 0
      },
      HY = null,
      vY = null,
      mY = null,
      OY = null;
    const gY = new WeakMap;
    let NY = null,
      BY = null,
      FY = !1,
      kd = null,
      ed = null,
      Cd = null,
      Xd = () => {},
      Sd = null,
      od = null,
      Td = null,
      wd = 0;
    const Gd = new Set;
    let Vd = 0,
      Yd = 0,
      dd = 0,
      ud = null,
      Kd = null,
      Qd = null,
      Jd = null,
      Pd = -1 / 0,
      xd = -1 / 0,
      cd = null;
    const Ad = new Set;
    let yd = !1,
      Ud = null;
    const Rd = new Map,
      ld = new Set;
    let pd = !1,
      nd = null;
    const fd = {
        adapter: null,
        boundAtMs: null,
        indirectHangs: null,
        restoresSkipped: null
      },
      Zd = new class {
        constructor(kk) {
          this.ud = kk, this.last = null, this.peakBytes = 0, this.lostAtMs = null, this.joinedAtMs = null, this.packSinceMs = null, this.marksPassed = 0
        }
        joined(kk, ek) {
          var Ck;
          this.joinedAtMs = kk, this.packSinceMs = ek ? null !== (Ck = this.packSinceMs) && void 0 !== Ck ? Ck : kk : null, this.marksPassed = 0
        }
        left() {
          this.joinedAtMs = null
        }
        lost(kk) {
          this.lostAtMs = kk, this.marksPassed = ZX.length
        }
        read(kk, ek, Ck, Xk, Sk) {
          if (null !== this.lostAtMs) {
            if (null === Xk || Xk <= this.lostAtMs) return null;
            this.lostAtMs = null
          }
          if (kk <= 0) return null;
          if (this.last = {
              bytes: kk,
              atMs: Ck,
              sunShadows: ek
            }, this.peakBytes = Math.max(this.peakBytes, kk), null === this.joinedAtMs || null === Xk || Ck - Xk > 5e3) return null;
          const Tk = rX(bX(this.joinedAtMs, Ck));
          if (Tk <= this.marksPassed) return null;
          this.marksPassed = Tk;
          const wk = Sk();
          return null !== wk && function(kk, ek) {
            let {
              backend: Ck,
              device: Xk
            } = kk;
            return "not_ios" !== Xk && ek < 1 / ("rust_webgpu" === Ck ? aX : qX)
          }(wk, this.ud) ? {
            mib: LX(kk),
            state: this.state(wk, Ck, jX)
          } : null
        }
        lossContext(kk, ek) {
          const {
            last: Ck
          } = this;
          return {
            lossMemory: null === Ck ? "none" : `${LX(Ck.bytes)}:${LX(this.peakBytes)}:${Math.max(0,Math.round(ek-Ck.atMs))}`,
            ...null === kk ? {} : {
              lossPlay: this.state(kk, ek)
            }
          }
        }
        state(kk, ek) {
          var Ck, Xk;
          let {
            backend: Sk,
            device: Tk,
            reach: wk,
            pixelN: ik,
            pixels: Gk,
            samples: Vk
          } = kk, Yk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : MX;
          const dk = kk => null === kk ? "none" : String(Math.min(xk.fb, Yk(bX(kk, ek)))),
            uk = null === wk ? "pack_off" : "pack_on",
            Kk = null !== (Ck = null === (Xk = this.last) || void 0 === Xk ? void 0 : Xk.sunShadows) && void 0 !== Ck ? Ck : null,
            Qk = null === Kk ? "sun_na" : Kk ? "sun_on" : "sun_off";
          return `${Sk}:${uk}:${[(0,fX.n)(wk),Qk,Tk,Math.min(99,(0,pX.F)(ik)),Math.min(99.9,Gk/1e6).toFixed(1),Vk,dk(this.joinedAtMs),dk(null===wk?null:this.packSinceMs)].join(":")}`
        }
      }(Math.random());
    let qd = null,
      bd = null,
      rd = !1,
      Md = Object.assign((kk => (kk[0] !== oi.c.Board && kk[0] !== oi.c.Leaderboard || (rd = !0), [0, 0])), {
        barRows: () => null,
        textStamp: () => 0
      }),
      jd = () => {},
      Ld = () => {},
      zd = null,
      hd = null;
    const Dd = new class {
      constructor(kk) {
        this.reached = kk, this.next = 1
      }
      observe(kk) {
        if (!(kk < this.next)) {
          for (; this.next <= kk;) this.next *= 2;
          this.reached(kk)
        }
      }
    }((kk => {
      console.warn(`${wV} chunk cancels from the server this session: ${kk}`)
    }));
    let Ed = 1,
      sd = null,
      Id = null,
      td = null,
      Wd = null,
      Hd = null,
      vd = null,
      md = null,
      Od = null,
      gd = null,
      Nd = !1,
      Bd = !1,
      Fd = 0;
    const ku = new class {
        constructor() {
          this.join = null, this.marked = 0
        }
        take(kk, ek) {
          let {
            activated: Ck,
            joining: Xk,
            joined: Sk
          } = ek;
          if (null !== Ck && Ck !== this.join && (this.join = Ck, this.marked = 0), null === this.join || (null === Xk ? !Sk : Xk !== this.join)) return 0;
          const Tk = kk & LS & ~this.marked;
          return this.marked |= Tk, Tk
        }
      },
      eu = new class {
        constructor() {
          this.join = null, this.waitingSinceMs = null, this.waitedMs = 0
        }
        get ms() {
          return this.waitedMs
        }
        frame(kk, ek, Ck) {
          kk !== this.join && (this.join = kk, this.waitingSinceMs = null, this.waitedMs = 0), this.endStretch(ek), this.waitingSinceMs = Ck ? ek : null
        }
        resumed(kk, ek) {
          this.join === kk && (this.join = ek)
        }
        hidden(kk) {
          this.endStretch(kk)
        }
        endStretch(kk) {
          null !== this.waitingSinceMs && (this.waitedMs += kk - this.waitingSinceMs, this.waitingSinceMs = null)
        }
      };
    let Cu = null,
      Xu = !1,
      Su = null,
      ou = null,
      Tu = null,
      wu = null;
    const iu = new MS.d(new hX.d),
      Gu = new jS.e(new hX.d, {
        request: kk => requestAnimationFrame(kk),
        cancel: kk => {
          cancelAnimationFrame(kk)
        }
      }, (() => {
        Yu && (document.removeEventListener("visibilitychange", MQ), window.removeEventListener("pagehide", jQ))
      }));
    let Vu = !1,
      Yu = !1,
      du = "",
      uu = null;
    const Ku = new class {
      constructor(kk) {
        this.game = null, this.firstSeen = void 0, this.firstSeen = !kk
      }
      get watching() {
        return null !== this.game
      }
      joined(kk) {
        this.firstSeen ? kk !== this.game && (this.game = null) : null !== kk && (this.firstSeen = !0, this.game = kk)
      }
      frame(kk, ek) {
        const Ck = this.game;
        return null === Ck ? null : kk === Ck ? (this.game = null, null) : function(kk) {
          const ek = TX.Cb.PlayerBound | TX.Eb.PlayerChunk;
          return (kk & ek) === ek
        }(ek) ? (this.game = null, Ck) : null
      }
    }(zS.j);
    let Qu = null,
      Ju = !1,
      Pu = !1;
    const xu = new class {
        constructor(kk) {
          let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : tC.f;
          this.Xd = kk, this.hidden = ek, this.countdown = null, this.stuckJoins = 0, this.IS = null, this.restoringShown = !1, this.published = null
        }
        join(kk) {
          this.end(), this.countdown = new tC.b(15e3, (() => {
            this.countdown = null, this.stuckJoins++, this.show(this.stuckJoins > 2 ? "reload" : "retry")
          }), (() => this.hidden() || !kk()))
        }
        shown() {
          this.stuckJoins = 0, this.end()
        }
        end() {
          var kk;
          null === (kk = this.countdown) || void 0 === kk || kk.stop(), this.countdown = null, this.show(null)
        }
        restoring(kk) {
          this.restoringShown = kk, this.show(this.IS)
        }
        show(kk) {
          this.IS = kk;
          const ek = this.restoringShown ? null : kk;
          ek !== this.published && (this.published = ek, this.Xd(ek))
        }
      }((kk => {
        Gk.k.Xd(Jk.h, kk)
      })),
      cu = new class {
        constructor(kk) {
          this.Xd = kk, this.lossPending = !1, this.undrawnSinceMs = null, this.lastFrameMs = 0, this.shown = !1, this.held = !1, this.watched = new WeakSet
        }
        isShown() {
          return this.shown
        }
        deviceLost() {
          this.lossPending = !0
        }
        watch(kk, ek) {
          this.watched.has(kk) || (this.watched.add(kk), kk.addEventListener("webglcontextlost", (() => {
            ek() && this.deviceLost()
          })), kk.addEventListener("webglcontextrestored", (() => {
            ek() && (this.lossPending = !1)
          })))
        }
        frame(kk, ek, Ck) {
          (0, xC.b)(kk) && (this.lossPending = !1);
          const Xk = Ck - this.lastFrameMs;
          this.lastFrameMs = Ck, this.lossPending && ek && (0, xC.d)(kk) ? (null === this.undrawnSinceMs || Xk > 1e3) && (this.undrawnSinceMs = Ck) : this.undrawnSinceMs = null, this.show(this.held || null !== this.undrawnSinceMs && Ck - this.undrawnSinceMs >= 2e3)
        }
        hold(kk) {
          this.held = kk, this.show(kk || this.shown)
        }
        stop() {
          this.held = !1, this.lossPending = !1, this.undrawnSinceMs = null, this.show(!1)
        }
        show(kk) {
          kk !== this.shown && (this.shown = kk, this.Xd(kk))
        }
      }((kk => {
        Gk.k.Xd(Jk.n, kk), xu.restoring(kk)
      }));
    aC.e.setGameInView(HQ);
    const Au = new class {
        constructor(kk) {
          let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => performance.now();
          this.report = kk, this.now = ek, this.lostAtMs = null, this.asked = !1, this.lastRestore = null, this.watched = new WeakSet
        }
        watch(kk, ek) {
          this.watched.has(kk) || (this.watched.add(kk), kk.addEventListener("webglcontextlost", (() => {
            ek() && this.contextLost()
          })), kk.addEventListener("webglcontextrestored", (() => {
            ek() ? this.contextRestored() : (this.take(), this.lastRestore = null)
          })))
        }
        frame(kk, ek) {
          (0, xC.d)(kk) && ek && null !== this.lostAtMs && this.now() - this.lostAtMs >= 1e3 && (this.asked = !0)
        }
        contextLost() {
          null === this.lostAtMs && (this.lostAtMs = this.now(), this.asked = !1)
        }
        unheldRestore(kk) {
          const ek = this.lastRestore;
          return null !== ek && kk - ek.atMs < 3e4 ? ek : null
        }
        contextRestored() {
          const kk = this.take();
          if (null === kk) this.lastRestore = null;
          else {
            var ek, Ck;
            const Xk = this.unheldRestore(kk.lostAtMs);
            this.lastRestore = {
              atMs: this.now(),
              firstLostAtMs: null !== (ek = null === Xk || void 0 === Xk ? void 0 : Xk.firstLostAtMs) && void 0 !== ek ? ek : kk.lostAtMs,
              asked: null !== (Ck = null === Xk || void 0 === Xk ? void 0 : Xk.asked) && void 0 !== Ck && Ck || kk.asked
            };
            const Sk = kk.asked ? "restore_context" : "natural";
            this.report(`webgl_restored_${Sk}_${kk.delay}`, `WebGL2 context restored (${Sk}, wasm${(0,yC.h)()})`)
          }
        }
        gaveUp() {
          const kk = this.take();
          if (null !== kk) {
            var ek;
            const Ck = this.unheldRestore(kk.lostAtMs),
              Xk = null === Ck ? kk.delay : (0, AC.k)(this.now() - Ck.firstLostAtMs),
              Sk = kk.asked || null !== (ek = null === Ck || void 0 === Ck ? void 0 : Ck.asked) && void 0 !== ek && ek ? "restore_tried" : "restore_untried";
            this.report(`webgl_rejoin_${Sk}_${Xk}`, `WebGL2 context not restored: rejoining (wasm${(0,yC.h)()})`)
          }
          this.lastRestore = null
        }
        take() {
          const kk = this.lostAtMs;
          return null === kk ? null : (this.lostAtMs = null, {
            lostAtMs: kk,
            delay: (0, AC.k)(this.now() - kk),
            asked: this.asked
          })
        }
      }(GS.reportRenderRecovery),
      yu = new class {
        constructor(kk) {
          var ek, Ck, Xk, Sk;
          this.deps = kk, this.firstLostAtMs = null, this.lastLostAtMs = 0, this.heldReload = null, this.generation = 0, this.watched = new WeakSet, this.pageHideWatched = !1, this.storage = void 0, this.now = void 0, this.wallNow = void 0, this.setTimer = void 0, this.storage = null !== (ek = kk.storage) && void 0 !== ek ? ek : Hk.g, this.now = null !== (Ck = kk.now) && void 0 !== Ck ? Ck : performance.now.bind(performance), this.wallNow = null !== (Xk = kk.wallNow) && void 0 !== Xk ? Xk : Date.now, this.setTimer = null !== (Sk = kk.setTimer) && void 0 !== Sk ? Sk : (kk, ek) => {
            setTimeout(kk, ek)
          }
        }
        watch(kk, ek) {
          this.watched.has(kk) || (this.watched.add(kk), kk.addEventListener("webglcontextlost", (() => {
            ek() && this.lost()
          })), kk.addEventListener("webglcontextrestored", (() => {
            this.restored()
          })), this.pageHideWatched || (this.pageHideWatched = !0, window.addEventListener("pagehide", (() => {
            this.pageHide()
          })), document.addEventListener("visibilitychange", (() => {
            this.pageHide(!document.hidden)
          }))))
        }
        lost() {
          const kk = this.now();
          null === this.firstLostAtMs && (this.firstLostAtMs = kk, this.writeMarker({
            lostAt: this.wallNow()
          })), this.lastLostAtMs = kk, null === this.heldReload && this.generation++
        }
        restored() {
          if (null === this.firstLostAtMs || null !== this.heldReload) return;
          const kk = this.now(),
            ek = ++this.generation;
          this.setTimer((() => {
            ek === this.generation && this.end("restored", kk)
          }), 3e4)
        }
        reload(kk) {
          let ek = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          if (null !== this.heldReload) return;
          if (null === this.firstLostAtMs && (ek ? this.lastLostAtMs = this.now() : this.lost()), this.deps.probe()) return this.end("cleared_reload"), void kk();
          this.heldReload = kk, this.deps.hold(!0);
          const Ck = ++this.generation,
            Xk = () => this.lastLostAtMs + KC.b + 5e3,
            Sk = () => {
              this.setTimer(Tk, Math.max(0, Math.min(5e3, Xk() - this.now())))
            },
            Tk = () => {
              Ck === this.generation && (this.deps.probe() ? this.release("cleared_reload", kk) : this.now() >= Xk() ? this.release("gave_up", kk) : Sk())
            };
          Sk()
        }
        releaseNow() {
          null !== this.heldReload && this.release("gave_up", this.heldReload)
        }
        forget() {
          null !== this.firstLostAtMs && this.clear()
        }
        pageHide() {
          let kk = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          if (null === this.firstLostAtMs) return;
          const ek = (0, fC.i)(this.storage);
          null !== ek && this.writeMarker(kk ? {
            lostAt: ek.lostAt
          } : {
            ...ek,
            leftAt: this.wallNow()
          })
        }
        release(kk, ek) {
          this.end(kk), ek()
        }
        end(kk) {
          let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.now();
          const Ck = this.firstLostAtMs;
          if (this.clear(), null !== Ck) {
            const {
              code: Xk,
              message: Sk
            } = (0, fC.q)(kk, ek - Ck);
            this.deps.report(Xk, Sk)
          }
        }
        clear() {
          this.firstLostAtMs = null, this.generation++, null !== this.heldReload && (this.heldReload = null, this.deps.hold(!1)), this.storage.removeItem(fC.e)
        }
        writeMarker(kk) {
          this.storage.setItem(fC.e, kk)
        }
      }({
        report: GS.reportRenderRecovery,
        probe: () => ZC("rust_webgl1" === (0, xw.R)()),
        hold: kk => {
          cu.hold(kk)
        }
      });
    let Uu = !1,
      Ru = !0,
      lu = null,
      pu = null,
      nu = 0,
      fu = !1,
      Zu = !1,
      au = null,
      qu = null,
      bu = null,
      ru = !1,
      Mu = null,
      ju = 0;

    function Lu() {
      if (null === sd) return null;
      const {
        canvas: kk,
        element: ek,
        backend: Ck
      } = sd, Xk = {
        canvas: ek,
        renderer: NC.e[Ck]
      };
      return kk === ek ? Xk : {
        ...Xk,
        contextEvents: kk,
        noVideo: "the game canvas was transferred to an OffscreenCanvas (iOS mid frames)",
        backing: kk
      }
    }

    function zu() {
      return rV ??= Promise.all([Ck.e(227), Ck.e(106), Ck.e(122), Ck.e(308), Ck.e(152), Ck.e(291), Ck.e(123), Ck.e(316), Ck.e(312), Ck.e(113), Ck.e(290), Ck.e(60), Ck.e(205), Ck.e(349), Ck.e(311), Ck.e(85)]).then((() => Ck(55315))).then((kk => (bV = kk, Object.assign(globalThis, {
        bloxdPreviewPage: kk.pagePreviews()
      }), kk)), (kk => {
        throw rV = null, kk
      })), rV
    }

    function hu() {
      return qV ??= Ck.e(83).then((() => Ck(56159))).catch((kk => {
        throw qV = null, new ee.c(kk)
      })), qV
    }
    class Du {
      constructor() {
        this.client = "wasm", this.host = null
      }
      open(kk) {
        return null !== this.host ? kk(this.host) : zu().then((ek => (this.host ??= new ek.WasmPreviewHost(ek.pagePreviews()), kk(this.host))))
      }
      openMob(kk) {
        return this.open((ek => ek.openMob(kk)))
      }
      openPet(kk) {
        return this.open((ek => ek.openPet(kk)))
      }
      openMobLineup(kk) {
        return this.open((ek => ek.openMobLineup(kk)))
      }
      openCharacter(kk, ek) {
        return this.open((Ck => Ck.openCharacter(kk, ek)))
      }
    }

    function Eu() {
      aV || (aV = !0, Tw.e.setHost(new Du), (0, uS.l)(), FT.i.setFollower(CQ), Object.assign(globalThis, {
        bloxdPreviews: Tw.e
      }))
    }

    function su() {
      zu().then((kk => {
        kk.pagePreviews().prefetch()
      }), (() => {}))
    }

    function Iu() {
      let kk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      if (ZV) return;
      ZV = !0, Uu = "play" === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "shell"), Ru = !Uu, console.info(`${wV} starting`), Uu && !(0, DX.h)(window.location.pathname) || bQ(), fV || (fV = !0, (0, Jk.Ab)(new mC(QK, RK, Lu)), (0, Kk.n)(new OC), (0, Jk.wb)(new gC((() => performance.now() - pY))), (0, Jk.pb)()), Uu && Gk.k.subscribe("appManagerUpdated|gameState", KK), Eu(), (0, GS.setCrashScreen)(BQ), (0, sT.k)(), (0, VC.p)();
      let ek = null;
      try {
        ek = XV("8v5v9xxb0u", (() => {
          var kk, ek;
          return null !== (kk = null === (ek = OV) || void 0 === ek ? void 0 : ek.ws) && void 0 !== kk ? kk : null
        }), kk, "phrgqyitjf")
      } catch (Xk) {
        console.error(`${wV} probes`, Xk)
      }
      const Ck = function() {
        const kk = (0, xT.p)(),
          ek = (0, xT.k)();
        let Ck = !1;
        return Xk => {
          kk && !Ck && (Ck = !0, (0, GS.reportStaleBuildReload)(kk, ek, Xk))
        }
      }();
      SQ(), Uu || function() {
        const kk = function(kk) {
          var ek;
          const Ck = new URLSearchParams(kk),
            Xk = Ck.get("game");
          return Xk ? {
            game: Xk,
            lobby: null !== (ek = Ck.get("lobby")) && void 0 !== ek ? ek : null
          } : null
        }(window.location.search);
        if (kk) return (0, he.k)(kk.game) && SQ().request(), void vu(kk.game, kk.lobby);
        const ek = new URLSearchParams(window.location.search).get("ws");
        if (!ek) return;
        WV.then((kk => {
          kk && async function(kk, ek) {
            try {
              await (0, ee.g)(kk), kd = ZK(new WebSocket(ek)), null !== kd && kw.b.setGame(null), Wu()
            } catch (Xk) {
              console.error(`${wV} ?ws=${ek} did not attach`, Xk)
            }
          }(kk, ek)
        }))
      }(), au = ek, tu(ek, Ck)
    }

    function tu(kk, ek) {
      (async function(kk) {
        var ek, Xk, Sk, Tk, wk, ik;
        ju > 0 && (qk = ju, bk = performance.now(), lk = null, pk = null, fk = "previews", Zk = null, ak = !1, (0, GS.setCrashCoreRecycles)(ju));
        if ("undefined" === typeof WebAssembly) return WK("noWebAssembly", {
          decline: "unsupported",
          detail: "This browser has no WebAssembly",
          details: {}
        }), null;
        const Vk = (0, xw.lb)();
        let Yk = await (0, xw.bb)();
        const dk = vK(Yk) ? mK(Yk, Vk) : null,
          uk = null === dk ? null : (0, fw.d)(dk.saysBlocked, Date.now());
        if (null !== dk && null !== uk) {
          const kk = await async function(kk, ek, Ck) {
            const {
              detail: Xk,
              details: Sk,
              facts: Tk
            } = kk;
            let wk = kk,
              ik = kk;
            const Gk = "blockLeft" === ek ? `${Xk}; again` : Xk;
            console.warn(`${wV} ${Gk}: waiting for a WebGL context`);
            const Vk = performance.now(),
              Yk = await async function(kk) {
                let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Uw,
                  Ck = 0,
                  Xk = !1,
                  Sk = !1,
                  Tk = null,
                  wk = () => {};
                const ik = () => {
                    var kk;
                    null === (kk = Tk) || void 0 === kk || kk.abort(), Tk = null
                  },
                  Gk = () => {
                    const ek = new AbortController;
                    Tk = ek, kk.showScreen(ek.signal, Sk).then((kk => {
                      ek.signal.aborted || (Tk === ek && (Tk = null), Xk ||= !kk, Sk = !0, wk())
                    }))
                  };
                let Vk = 0;
                try {
                  for (; Vk < ek.length;) {
                    var Yk, dk, uk;
                    const Sk = null !== (Yk = null === (dk = kk.timeLeftMs) || void 0 === dk ? void 0 : dk.call(kk)) && void 0 !== Yk ? Yk : 1 / 0;
                    if (Sk <= 0) break;
                    null === Tk && Gk();
                    const Kk = new AbortController;
                    if (wk = () => {
                        Kk.abort()
                      }, await kk.sleep(Math.min(ek[Vk], Sk), Kk.signal), Xk) return {
                      picked: null,
                      tries: Ck,
                      gaveUp: !1
                    };
                    Kk.signal.aborted || Vk++, Ck++;
                    const Qk = await kk.repick();
                    if (Xk) return {
                      picked: null,
                      tries: Ck,
                      gaveUp: !1
                    };
                    if (null !== Qk) return {
                      picked: Qk,
                      tries: Ck,
                      gaveUp: !1
                    };
                    null !== (uk = kk.screenOutdated) && void 0 !== uk && uk.call(kk) && ik()
                  }
                  return {
                    picked: null,
                    tries: Ck,
                    gaveUp: !0
                  }
                } finally {
                  ik()
                }
              }({
                sleep: (kk, ek) => (0, wC.c)(kk, ek).catch((() => {})),
                timeLeftMs: "blockLeft" === ek ? () => (0, fw.h)(Date.now()) : void 0,
                repick: async () => {
                  const kk = await (0, xw.pb)();
                  if (!vK(kk)) return {
                    nK: kk
                  };
                  const ek = mK(kk, Ck);
                  return ek.saysOff && !wk.saysOff && (wk = ek), null
                },
                screenOutdated: () => ik !== wk,
                showScreen: (kk, ek) => {
                  ik = wk;
                  const Ck = (0, ne.m)("blockedAfterLoss" === wk.decline ? "graphicsLost" : "noContext", (0, Rw.d)(), {
                    stillNone: ek,
                    keepsTrying: !wk.saysOff,
                    framed: (0, sX.d)()
                  });
                  return (0, GS.reportNoGraphicsScreen)(Ck, "waiting"), je({
                    ...Ck,
                    cancel: Uu ? Ck.cancel : null
                  }, kk)
                }
              }), dk = String(Math.round(performance.now() - Vk));
            if (null === Yk.picked) {
              const kk = Yk.gaveUp ? "waited" : "left";
              return (0, GS.reportLoadRecovery)({
                step: "noContext",
                outcome: "gaveUp",
                tries: Yk.tries,
                detail: `${Gk}; ${kk}`,
                details: {
                  ...Sk,
                  waitedMs: dk
                },
                facts: Tk
              }), Yk.gaveUp ? {
                gaveUp: wk
              } : ((0, ue.e)("/"), null)
            }
            const {
              nK: uk
            } = Yk.picked;
            if (!(0, cX.H)(uk)) {
              var Kk;
              const kk = null !== (Kk = null === uk || void 0 === uk ? void 0 : uk.backend) && void 0 !== Kk ? Kk : "none";
              (0, GS.reportLoadRecovery)({
                step: "noContext",
                outcome: "recovered",
                tries: Yk.tries,
                detail: Gk,
                details: {
                  ...Sk,
                  backend: kk,
                  waitedMs: dk
                },
                facts: Tk
              }), null !== uk && (0, xw.hb)(uk.backend)
            }
            return Yk.picked
          }(dk, uk, Vk);
          if (null === kk) return null;
          if ("gaveUp" in kk) return (0, GS.setCrashBackend)("unsupported"), WK("browser", {
            ...kk.gaveUp,
            details: {
              ...kk.gaveUp.details,
              afterWait: "true"
            }
          }, !0), null;
          Yk = kk.nK
        }
        const Kk = await async function(kk, ek) {
          const Ck = (0, cX.H)(kk) ? mK(kk, ek) : null;
          if (null === Ck || void 0 === Ck || !Ck.retries) return kk;
          console.warn(`${wV} ${Ck.detail}: picking again in ${HK} ms`), await new Promise((kk => {
            setTimeout(kk, HK)
          }));
          const Xk = await (0, xw.pb)();
          if (!(0, cX.H)(Xk)) {
            var Sk;
            (0, GS.reportNoBackendRetry)("reprobed", Ck.decline, Ck.detail, {
              ...Ck.details,
              backend: null !== (Sk = null === Xk || void 0 === Xk ? void 0 : Xk.backend) && void 0 !== Sk ? Sk : "none"
            }, Ck.facts), null !== Xk && (0, xw.hb)(Xk.backend)
          }
          return Xk
        }(Yk, Vk);
        if ((0, GS.setCrashBackend)((0, cX.H)(Kk) ? "unsupported" : null !== (ek = null === Kk || void 0 === Kk ? void 0 : Kk.backend) && void 0 !== ek ? ek : "none"), (0, cX.H)(Kk)) return function(kk) {
          const {
            decline: ek,
            detail: Ck,
            details: Xk,
            facts: Sk,
            retries: Tk
          } = kk;
          if (Tk && (0, ge.i)()) return (0, GS.reportNoBackendRetry)("reload", ek, Ck, Xk, Sk), void NK(`${Ck}, again after ${HK} ms`);
          WK("browser", Tk ? {
            ...kk,
            details: {
              ...Xk,
              afterReload: String(ge.s)
            }
          } : kk)
        }(mK(Kk, Vk)), null;
        if ((0, Yo.n)("render")) try {
          const {
            startRenderDebug: kk
          } = await Promise.all([Ck.e(106), Ck.e(67)]).then((() => Ck(8322)));
          kk(Kk)
        } catch (Oe) {
          console.warn("The render debug topic didn't load", Oe)
        }
        if ((0, Yo.n)("renderlite")) try {
          const {
            startRenderLite: kk
          } = await Promise.all([Ck.e(347), Ck.e(68)]).then((() => Ck(56163)));
          Wd = kk(Kk)
        } catch (Oe) {
          console.warn("The renderlite debug topic didn't load", Oe)
        }
        if ((0, Yo.n)("stall")) try {
          const {
            startStallDebug: kk
          } = await Ck.e(77).then((() => Ck(56167)));
          Hd = kk()
        } catch (Oe) {
          console.warn("The stall debug topic didn't load", Oe)
        }
        if ((0, Yo.n)("spawn")) try {
          const {
            SpawnDebug: kk
          } = await Ck.e(76).then((() => Ck(56173)));
          vd = new kk({
            position: dQ,
            chunkLoaded: (kk, ek, Ck) => {
              var Xk, Sk;
              return null !== (Xk = null === (Sk = (0, ee.f)()) || void 0 === Sk ? void 0 : Sk.chunks.isLoaded(kk, ek, Ck)) && void 0 !== Xk && Xk
            }
          })
        } catch (Oe) {
          console.warn("The spawn debug topic didn't load", Oe)
        }
        if ((0, Yo.n)("playercount")) try {
          const {
            startPlayerCountDebug: kk
          } = await Promise.all([Ck.e(348), Ck.e(66)]).then((() => Ck(56177)));
          kk()
        } catch (Oe) {
          console.warn("The playercount debug topic didn't load", Oe)
        }
        if ((0, Yo.n)("renderprobe")) try {
          const {
            startRenderProbe: kk
          } = await Ck.e(69).then((() => Ck(56180)));
          kk(Kk)
        } catch (Oe) {
          console.warn("The renderprobe debug topic didn't load", Oe)
        }
        if ("webgl" === (null === Kk || void 0 === Kk ? void 0 : Kk.backend) && Uu && "address" !== ge.l.reason) {
          const kk = (0, QT.e)(Kk);
          null !== kk && (0, Ne.j)(kk)
        }
        const Qk = null !== (Xk = null === Kk || void 0 === Kk ? void 0 : Kk.backend) && void 0 !== Xk ? Xk : null;
        fd.adapter = null !== (Sk = null === Kk || void 0 === Kk ? void 0 : Kk.adapter) && void 0 !== Sk ? Sk : null, fd.boundAtMs = null, bY = null, fd.indirectHangs = null, fd.restoresSkipped = null;
        const Pk = !(0, cX.Vb)();
        qd = kk => {
          JQ(kk, oX.Cd.WEBGPU, pC.b.losses, oX.Cd.LOST, Pk, Qk)
        }, null === Kk || (0, cX.X)(Kk.reason) || console.info(`${wV} drawing with ${Kk.backend}: ${Kk.reason}`);
        const xk = (0, xw.O)();
        Mk("previews"), HV(!0), (0, ee.q)((kk => {
          try {
            null !== Qk && (zd = kk.startSkyFeed, kQ(), function(kk) {
              var ek, Ck;
              Md = kk.rasterText, Cd = kk.setTextLocalPlayer, Xd = kk.reloadTextImages, kk.setTextLocalPlayer(null !== (ek = null === (Ck = ed) || void 0 === Ck ? void 0 : Ck.info.playerDbId) && void 0 !== ek ? ek : null), jd = kk.drainTextRerasters, Ld = kk.loadTextIcons, kk.warmText((() => Nd)), kk.textChanged(rd), Nd && setTimeout(Ld, 0)
            }(kk), hd = kk.startShellAnalytics, VQ())
          } finally {
            Zu || (md = kk.followMenuPrefs({
              setSoundPrefs: pK,
              setEnvPrefs: nK,
              setUiPrefs: lK,
              setLookPrefs: fK
            }), Od = kk.watchTouchWalkKeys(ee.f))
          }
        })), (0, ee.k)(hV).catch((kk => {
          console.warn(`${wV} the game code did not load: a join asks again`, kk)
        }));
        const ck = (0, xw.n)(Kk);
        ck.catch((() => {}));
        const Ak = "webgl" === Qk ? (0, mw.l)() : null;
        null !== Ak && (0, mw.e)(Ak).catch((kk => {
          console.warn(`${wV} WebGL2's ${Ak} look did not download: a join asks again`, kk)
        }));
        let yk, Uk, Rk, nk = null;
        "loading" === (0, Ee.u)() && (Lk(), Mk("load"));
        try {
          const kk = null === Qk ? null : await (await zu()).pagePreviews().beginSession();
          var rk, zk;
          if (yk = function(kk) {
              const ek = null !== kk && void 0 !== kk ? kk : document.createElement("canvas");
              ek.id = "wasm-game-canvas", (0, hw.o)();
              const Ck = (0, vC.e)(),
                Xk = (0, vC.g)(Ck);
              ek.style.cssText = "position:absolute;top:0;left:0;display:block;touch-action:none;outline:none;background:#000", (0, pX.h)(ek, Xk), (0, vC.b)(ek, Ck), ek.width = Xk.bufferWidth, ek.height = Xk.bufferHeight;
              const Sk = document.createElement("div");
              return Sk.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;overflow:hidden", Sk.append(ek), JK(Sk, Ru), lu = Sk, document.body.append(Sk), ek
            }(kk), ({
              surface: Uk,
              mid: nk
            } = bo(yk, (0, US.b)(), "webgl" === Qk, null === kk && null === (0, xw.W)())), null !== Qk)(0, US.m)(null !== (rk = null === (zk = nk) || void 0 === zk ? void 0 : zk.outcome) && void 0 !== rk ? rk : null);
          pu = {
              surface: Uk,
              backend: Qk
            }, Au.watch(Uk, HQ), yu.watch(Uk, HQ), aC.e.watch(Uk, xw.R),
            function(kk) {
              if (TJ.has(kk)) return;
              TJ.add(kk), kk.addEventListener("webglcontextlost", (() => {
                var ek;
                if (!SJ(kk)) return;
                const Ck = null !== OY && EQ(),
                  Xk = null === (ek = window.bloxdRenderDebug) || void 0 === ek ? void 0 : ek.vaos;
                setTimeout((() => {
                  var kk, ek, Sk, Tk;
                  null === (kk = Wd) || void 0 === kk || kk.glContextLost(Ck, Xk, null !== (ek = null !== (Sk = XJ()) && void 0 !== Sk ? Sk : null === (Tk = CJ()) || void 0 === Tk ? void 0 : Tk.horizontal) && void 0 !== ek ? ek : null)
                }), 0)
              }))
            }(Uk), Uk.addEventListener("webglcontextrestored", oJ);
          const ek = Uk;
          cu.watch(Uk, (() => SJ(ek)))
        } catch (Fe) {
          return Dk("fetch"), await RJ({
            site: dV,
            error: Fe
          }, (() => {
            (0, GS.showUnsupported)((0, ne.t)("fetch"), ji.e.fetch, `the previews did not load: ${String(Fe)}`)
          })), null
        }
        Lk(), Mk("loading" === (0, Ee.u)() ? "load" : "build");
        try {
          Rk = await ck
        } catch (Fe) {
          return Dk("fetch"), await RJ({
            site: dV,
            error: Fe
          }, (() => {
            (0, GS.showUnsupported)((0, ne.t)("fetch"), ji.e.fetch, `the ${null!==Qk&&void 0!==Qk?Qk:"client"} build did not load: ${String(Fe)}`)
          })), null
        }
        const hk = (0, xw.i)(),
          Ek = !hk && !0 !== Hk.g.getItem(iV),
          sk = !hk && "loading" === (0, Ee.u)();
        Mk("load"), await (0, Aw.c)(Rk, {
          reloadFailedDownload: Ek
        }), sk && !(0, Ee.J)() && await (0, Aw.c)(Rk, {
          reloadFailedDownload: Ek
        });
        let Ik = !1,
          Wk = !1;
        const vk = (0, Ee.l)();
        if (!(0, Ee.J)() && ("compile" === vk || "instantiate" === vk) && (0, Ee.H)()) {
          const kk = (0, Ee.e)();
          console.warn(`${wV} the wasm client did not ${vk} here (${kk}): loading it again`);
          const ek = await async function(kk) {
            let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : yw,
              Ck = !1,
              Xk = 0;
            for (const Sk of ek) {
              if (!kk.retryable()) break;
              if (kk.outOfMemory() && (Ck = !0, "spent" === kk.stepDownMemory())) return {
                recovered: !1,
                tries: Xk,
                outOfMemory: Ck,
                spent: !0
              };
              if (await kk.sleep(Sk), Xk++, await kk.retry()) return {
                recovered: !0,
                tries: Xk,
                outOfMemory: Ck,
                spent: !1
              }
            }
            return Ck ||= kk.outOfMemory(), {
              recovered: !1,
              tries: Xk,
              outOfMemory: Ck,
              spent: !1
            }
          }({
            sleep: kk => (0, wC.c)(kk),
            outOfMemory: () => (0, iX.e)((0, Ee.h)()),
            retryable: Ee.H,
            stepDownMemory: () => "instantiate" !== (0, Ee.l)() || !BK() || (0, oS.o)() ? "none" : "halve" === (0, oS.n)() ? "halved" : "spent",
            retry: Aw.g
          });
          Ik = ek.outOfMemory, Wk = ek.spent;
          const {
            tries: Ck,
            recovered: Xk
          } = ek, Sk = Xk ? kk : (0, Ee.e)();
          (0, GS.reportLoadRecovery)({
            step: "load",
            stage: vk,
            oom: Ik,
            outcome: Xk ? "recovered" : "gaveUp",
            tries: Ck,
            detail: Sk
          })
        }
        lk ??= performance.now();
        const mk = DV;
        if (!(0, Ee.J)()) {
          (0, Ee.I)() && "compile" !== vk && "instantiate" !== vk && Hk.g.setItem(iV, !0);
          const kk = (0, Ee.l)();
          if (Dk("instantiate" === kk || null === kk ? `instantiate_${jk((0,Ee.h)())}` : kk), "call" === kk) NQ({
            site: zX.s,
            error: (0, Ee.h)(),
            header: null
          }, mk);
          else {
            const ek = null !== kk && void 0 !== kk ? kk : "instantiate",
              Ck = () => {
                (0, GS.showUnsupported)((0, ne.t)(ek), ji.e[ek], (0, Ee.e)())
              },
              Xk = "compile" === vk || "instantiate" === vk ? vk : kk;
            if ("compile" === Xk || "instantiate" === Xk) {
              const kk = Ik || (0, iX.e)((0, Ee.h)());
              if (Uu && (kk && BK() ? !Wk && "spent" !== (0, oS.n)(Date.now(), !0) : (0, ge.i)())) {
                const ek = (0, Ee.e)();
                return (0, GS.reportLoadReload)((0, ne.t)(Xk), ji.e[Xk], ek), NK(`the wasm client ${kk?"ran out of memory to":"did not"} ${Xk} here (${ek})`), null
              }(0, GS.showUnsupported)(kk ? "memory" : (0, ne.t)(Xk), ji.e[Xk], (0, Ee.e)())
            } else if ("fetch" === ek) {
              const kk = [Rk.url().href, me.e.url().href];
              await RJ({
                site: dV,
                error: (0, Ee.e)(),
                urls: kk
              }, (() => {
                Ck()
              }))
            } else Ck()
          }
          return null
        }
        0 === ju && (0, Ie.M)(Rk.url()) && (0, GS.reportUnstreamedCoreLoad)();
        const Ok = (0, Ee.v)();
        let gk, Nk = mk;
        Mk("core");
        try {
          Nk = {
            ...mk,
            wasm: Ok.eu()
          };
          const {
            eK: kk
          } = Rk.bindings, ek = kk.zN();
          if (ek !== oX.X) return Dk("core_other"), NQ({
            site: zX.c,
            error: `core ABI ${ek}, page ABI ${oX.X}`,
            header: null
          }, Nk), null;
          const [Ck, Xk] = (0, oX.cf)();
          gk = new kk(Ck, Xk), qu = gk
        } catch (Fe) {
          return Dk(`core_${jk(Fe)}`), NQ({
            site: zX.c,
            error: Fe,
            header: null
          }, Nk), null
        }
        Dk("ok"), DV = Nk, EV = Rk.bindings;
        const Bk = new zX.g(gk, Ee.p, {
          onCrash: kk => {
            var ek;
            null === (ek = Wd) || void 0 === ek || ek.crashed(kk),
              function(kk, ek, Ck, Xk) {
                if ("webgpu" !== ek || (0, xw.g)()) return !1;
                const Sk = (0, cX.Zb)(kk.site, kk.error);
                if (null === Sk) return !1;
                if (null !== (0, cX.Nb)(Sk, Xk, (0, UX.b)(kk.error))) return (0, GS.countRenderLost)(Sk, kk.error, fd), !1;
                return KC.A.reloaded(null, !1), (0, GS.reportRenderReload)("webgpu", "start_failed" === Sk ? 0 : 1, Ck, {
                  cause: Sk,
                  error: kk.error,
                  context: fd,
                  session: iJ(null),
                  hiddenRestores: pC.b.restored
                }), PQ(), !0
              }(kk, Qk, Nk, Pk) || NQ(kk, Nk)
          },
          onNetEvent: QQ,
          onReconnectGrace: sK,
          onJoinPreloadEnded: EK,
          onCoreErrors: (kk, ek) => {
            var Ck, Xk;
            let Sk, Tk, wk = 0;
            if (void 0 !== kk.find((kk => {
                let {
                  code: ek
                } = kk;
                return ek === oX.bb.RenderDeviceLost
              })) && ((0, xw.D)(), (0, QC.f)(), (0, ve.m)((0, KC.g)((0, dC.h)())), cu.deviceLost(), Tk = Zd.lossContext(wJ(Qk), performance.now()), Zd.lost(performance.now()), "webgpu" === Qk)) {
              const kk = (0, UX.f)(bd);
              Tk = {
                ...Tk,
                ...RX({
                  lost: kk,
                  nowMs: performance.now(),
                  drewAtMs: bY,
                  visibilityChangedAtMs: (0, dC.f)(),
                  hidden: document.hidden,
                  animationFrameAtMs: Number.isFinite(qY) ? qY : null
                })
              }, KC.A.lost(), wk = pC.b.lost(EV, null === kk || void 0 === kk ? void 0 : kk.message) ? pC.b.restored : 0, Sk = wk > 0 ? `hiddenRestore${wk}` : void 0
            }
            null === (Ck = Wd) || void 0 === Ck || Ck.coreErrors(kk);
            const ik = () => {
              (0, GS.reportCoreErrors)(kk, ek, Nk, ((kk, ek) => {
                var Ck, Xk, Sk;
                return kk === oX.bb.EnvUnknownSky ? (0, GS.unknownSkyWords)(Be.c.get("skyBox")) : kk === oX.bb.RenderDeviceLost ? (0, GS.deviceLossWords)(ek, fd.boundAtMs, performance.now(), wk, (0, ve.i)()) : kk === oX.bb.PresentationStateFull ? (0, ew.h)(ek) : (0, IC.v)(null === (Ck = bd) || void 0 === Ck ? void 0 : Ck.hN(kk, ek), null !== (Xk = null === (Sk = PY) || void 0 === Sk ? void 0 : Sk.implInJoinedGame()) && void 0 !== Xk ? Xk : null)
              }), Sk, Tk)
            };
            kk.some((kk => {
              let {
                code: ek
              } = kk;
              return ek === oX.bb.EnvUnknownSky
            })) ? queueMicrotask(ik) : ik(), null === (Xk = PY) || void 0 === Xk || Xk.coreErrors(kk)
          },
          onRenderReload: (kk, ek, Ck) => {
            JQ(Bk, kk, ek, Ck, Pk, Qk)
          },
          onEnvEvent: kk => {
            var ek;
            kk.kind === oX.sb.SkyImages ? null === (ek = dY) || void 0 === ek || ek.onEvent(kk.payload) : kk.kind === oX.sb.EnvLighting && (uY = 1 === kk.payload[0])
          },
          onImages: kk => {
            var ek;
            null === (ek = KY) || void 0 === ek || ek.onEvent(kk)
          },
          onModelRequest: kk => {
            var ek;
            null === (ek = GY) || void 0 === ek || ek.request(kk)
          },
          onModelTaken: (kk, ek) => {
            var Ck;
            null === (Ck = GY) || void 0 === Ck || Ck.taken(kk, ek)
          },
          onTerrainTexturesWanted: () => {
            queueMicrotask((() => {
              ! function(kk, ek) {
                const Ck = zV;
                if (null === Ck || kk.isStopped) return;
                Ck.restore((kk => {
                  (0, GS.reportTerrainTextureFailure)(kk, ek)
                })).then((ek => {
                  !1 !== ek || kk.isStopped ? !0 === ek && console.info(`${wV} terrain textures handed over again after the renderer lost them`) : console.warn(`${wV} the terrain textures couldn't be handed over again: the terrain draws blank`)
                }))
              }(Bk, Nk)
            }))
          },
          onKeepAlive: kk => {
            const ek = null === OY ? void 0 : gY.get(OY);
            void 0 !== ek && pT(ek, kk)
          },
          onSends: () => {
            ! function(kk) {
              const ek = performance.now();
              if (kk.forEachNetOut(tQ), DQ(kk), (0, zX.M)(kk, {
                  worldgen: NV,
                  mesh: eY
                }), null !== Id) try {
                Id.sendsWent(kk, ek, performance.now())
              } catch (Fe) {
                KQ(Fe)
              }
            }(Bk)
          }
        }, "webgpu" === Qk);
        if (MV = Bk, null === (Tk = WC.wasmNetReady) || void 0 === Tk || Tk.call(WC, (() => Bk.isStopped ? 0 : Bk.netKeptFrames)), null !== kk) {
          Bk.setAntiCheatProbes(FG(Ee.p, kk.checks)), kk.watchHeld(eV.CoreFrame, (() => Bk.frame)), kk.watchHeld(eV.GlueFrame, (() => gk.frame));
          const ek = function(kk, ek) {
            const Ck = new kV(ek);
            let Xk = !1;
            Ck.pd(kk.pd());
            const Sk = (0, RT.eb)((() => {
              Ck.pd(kk.pd())
            }), CV);
            let Tk = 6 * (0, RT.W)() | 0;
            const wk = () => {
              ++Tk < 6 || (Tk = 0, kk.checks.stackCheck() && (Xk = !0))
            };
            (0, KG.e)(wk);
            const ik = () => {
              const ek = kk.checkPadCall();
              0 !== ek && Ck.setFlags(ek)
            };
            return (0, uG.g)(ik), {
              onSend: wk,
              beforeFrame: () => {
                Xk && Ck.originStackHit() && (Xk = !1)
              },
              onEvent: ek => {
                const Xk = kk.checkEvent(ek);
                Ck.value(oX.y.ProbeUsedProp, kk.usedProp()), 0 !== Xk && Ck.setFlags(Xk)
              },
              stop: () => {
                (0, RT.fb)(Sk), (0, KG.d)(wk), (0, uG.e)(ik)
              }
            }
          }(kk, ((kk, ek, Ck) => {
            let Xk = !1;
            return KJ(Bk, (() => {
              Xk = Bk.rings.input.writeRecord(oX.Wb.AntiCheat, kk, ek, Ck, 0)
            })), Xk
          }));
          Bk.isStopped ? ek.stop() : wY = ek
        }
        pV = (kk, ek, Ck) => Bk.rings.cmd.writeCmd(kk, ek, Ck), nV = kk => Bk.rings.cmd.growForCmd(kk), EY = !1, kQ(), (0, ee.r)(Bk, {
          core: gk,
          memory: Ee.p,
          staleOr: (kk, ek, Ck, Xk) => RJ({
            site: kk,
            error: ek
          }, Ck, Xk),
          reportReplayFault: (kk, ek) => {
            (0, GS.reportReplayFault)(kk, ek, DV)
          },
          reportCameraFault: kk => {
            (0, GS.reportCameraDirectorFault)(kk, DV)
          },
          audio: hV,
          options: Be.c,
          onNetEvent: QQ,
          sessionInfo: kk => {
            var ek;
            return (null === (ek = ed) || void 0 === ek ? void 0 : ek.conn) === kk ? ed.info : null
          },
          onEventOverflow: dK,
          replayShaderPack: kk => {
            var ek;
            null === (ek = PY) || void 0 === ek || ek.replay(kk)
          },
          hasPackModel: kk => {
            var ek, Ck;
            return null !== (null !== (ek = null === (Ck = eQ()) || void 0 === Ck ? void 0 : Ck.modelUrl(kk)) && void 0 !== ek ? ek : null)
          },
          connectionSuspended: () => {
            var kk, ek;
            return null !== (kk = null === (ek = od) || void 0 === ek ? void 0 : ek.resume.isResuming()) && void 0 !== kk && kk
          },
          beforeWrite: () => (!jY && Bk.rings.net.cursor > 0 && yQ(Bk, !1, "all"), !Bk.isStopped),
          beforeOp: () => (!jY && Bk.netWrittenSinceFrame > 0 && yQ(Bk, !1, "budget"), !Bk.isStopped)
        }), (0, HC.I)({
          lockPointer: () => {
            if (!Do(yk)) return !1;
            try {
              Promise.resolve(yk.requestPointerLock()).catch((() => {}))
            } catch {
              return !1
            }
            return !0
          },
          unlockPointer: () => {
            (0, pe.c)()
          },
          leaveGame: () => {
            YK()
          },
          canvas: () => yk
        }), iY = (0, HC.w)((() => {
          var kk;
          const ek = (0, ee.f)();
          null === (kk = (0, ee.o)()) || void 0 === kk || kk.followCursorAim(!0 === (null === ek || void 0 === ek ? void 0 : ek.isSessionLive) ? ek : null)
        })), HY && Bk.setUiPrefs(HY);
        vY && Bk.setEnvPrefs(vY);
        mY && Bk.setLookPrefs(mY);
        const Fk = jw ? Lw(jw.preventMovement) : null;
        Fk && UK(Fk);
        const ke = (0, oS.i)(),
          Ce = (0, oS.e)(Bk, ke);
        oY = ke.basis, (0, qS.g)((0, KS.d)(null === Ce ? null : (0, SS.u)(Ce), (0, KS.j)())), SY = Ce;
        const Xe = We();
        let Se = 1 / 0,
          oe = !0,
          Te = ke.shedFootprintBytes;
        const we = new ET.c(Xe, (() => gk.fK()), (kk => {
          Bk.crash(zX.n, kk)
        }));
        CY = we, XY = we, (0, JS.j)(YJ), null !== Ce && we.setCeiling(Math.min((0, ET.j)(Ce), Se, (0, oS.l)()));
        if (oe) {
          we.setShed((kk => {
            const ek = Bk.shedMemory("joinReserve" !== kk && "gcPressure" !== kk);
            return null !== ek && (null === SY || ek < SY) && (SY = ek, (0, qS.g)((0, KS.d)((0, SS.u)(ek), (0, KS.j)()))), ek
          }), ((kk, ek, Ck) => {
            1 === ek ? (0, GS.reportMemoryShed)(kk, Ck, DV) : console.warn(`${wV} wasm memory: shed again (${kk}): shed ${ek}`, Ck.wasmMemoryShed)
          }), (() => Bk.addDistanceInUse())), we.setShedUntilBallast();
          const kk = (0, cX.ub)(Ok),
            ek = new Ti.d(Te, {
              storedChunks: () => gk.vN(),
              gpuBytes: () => {
                var ek;
                (0, Pw.c)(kk);
                const Ck = null !== (ek = null === kk || void 0 === kk ? void 0 : kk.lN()) && void 0 !== ek ? ek : 0;
                return function(kk, ek, Ck) {
                  const Xk = Zd.read(Ck, kk.sunShadowsHeld(), performance.now(), bY, (() => wJ(ek)));
                  null !== Xk && (0, Jk.E)(Xk)
                }(Bk, Qk, Ck), Ck
              },
              jsHeapBytes: Ti.l,
              jsHeapFloorBytes: (0, Ti.j)((0, AS.b)())
            });
          we.setFootprint(ek), (0, Sw.h)({
            footprint: () => {
              var kk, Ck;
              return null !== (kk = null === (Ck = ek.last()) || void 0 === Ck ? void 0 : Ck.totalBytes) && void 0 !== kk ? kk : null
            },
            sheds: () => we.shedCount
          }), (0, yS.i)("wasm", we, OQ)
        }
        window.addEventListener("pagehide", uJ), document.addEventListener("visibilitychange", nQ), window.addEventListener("pagehide", fQ), window.addEventListener("pagehide", cQ), window.addEventListener("pagehide", AQ), !1;
        const [ie, Ge] = (0, dS.f)(), Ve = (0, Sw.b)();
        gd = (0, KS.l)((kk => {
          const ek = (0, KS.r)(kk, (0, KS.j)());
          Ve.setTarget(ek);
          const Ck = (0, Xw.k)(ek, Ve.distanceCeiling());
          return Bk.setChunkAddDistance(Ck.horizontal, Ck.vertical)
        }), {
          horizontal: ie,
          vertical: Ge
        }), Bk.setAmbientOcclusion(!0 !== Hk.f.getItem("disableAmbientOcclusion")), Bk.setPoseLod(!0 !== Hk.f.getItem(tk.bb)), Bk.setReleaseHiddenDayNight(function(kk, ek, Ck) {
          return null !== Ck && void 0 !== Ck ? Ck : "ios" === kk || "rust_webgl1" === ek
        }((0, PS.pageOperatingSystem)(), (0, xw.R)(), (0, Di.g)())), Bk.setDebugLog(oX.gb.Look, !0), Bk.setDebugLog(oX.gb.CameraSet, !0), (0, ii.startLookDebug)("wasm", {
          look: () => Bk.takeDebugLog(oX.gb.Look),
          cameraSets: () => Bk.takeDebugLog(oX.gb.CameraSet)
        }), (0, BC.w)((() => Bk.takeDebugLog(oX.gb.Break))), (0, Yo.n)("remesh") && (Bk.setDebugLog(oX.gb.Remesh, !0), qi((() => Bk.takeDebugLog(oX.gb.Remesh))));
        const Ye = function(kk, ek, Ck, Xk) {
          const Sk = new TT,
            Tk = kk => Hk.f.getItem(kk);
          Sk.sync(Tk, ek), (0, PC.bb)();
          const wk = (0, Gk.l)("customBindingsChanged", (() => {
            Sk.sync(Tk, ek)
          }));
          (0, DS.l)(ek);
          const ik = new Set,
            Vk = (0, HC.w)((() => {
              var kk;
              ik.size > 0 && (0, ES.n)() && !0 === (null === (kk = (0, ee.f)()) || void 0 === kk ? void 0 : kk.localPlayerAlive()) && Gk.k.Xd("usedKeyboard")
            })),
            Yk = No.c.heldSizer((() => (0, vC.k)(kk))),
            dk = Oo(kk, ek, {
              prevents: kk => Sk.prevents(kk) && !(0, ES.F)(),
              keyPressed: kk => {
                Sk.moves(kk) && (ik.add(kk), (0, ES.n)() ? Gk.k.Xd("usedKeyboard") : zS.j && (0, Ke.j)(Ke.b.get("gameState")) && !(0, ES.u)() && Gk.k.Xd(Jk.eb))
              },
              keyReleased: kk => {
                ik.delete(kk)
              },
              keysReleased: () => {
                ik.clear()
              },
              resized: () => {
                iT.l.measure(kk.getBoundingClientRect()), (0, Bo.s)()
              },
              sizeCanvas: Yk,
              watchRenderScale: ek => {
                const Ck = (0, vC.l)(kk, ek),
                  Xk = No.c.onRelease(ek),
                  Sk = go.c.onRelease(ek);
                return () => {
                  Ck(), Xk(), Sk()
                }
              },
              coverHeld: () => go.c.isHeld(),
              touchStarting: () => {
                iT.l.measure(kk.getBoundingClientRect())
              },
              viewShown: Ck,
              touchUiShown: () => Ke.b.get("isTouchScreen"),
              ctrlCombosAreGames: ES.n,
              inspect: (kk, ek, Ck) => {
                Sk.checks(ek, Ck) && Xk(kk)
              },
              canLock: () => Do(kk)
            }),
            uk = (0, OX.c)(ek);
          return () => {
            wk(), Vk(), (0, DS.l)(null), uk(), dk()
          }
        }(yk, ((kk, ek, Ck, Xk, Sk) => {
          KJ(Bk, (() => {
            Bk.rings.input.writeRecord(kk, ek, Ck, Xk, Sk)
          })), !LY && (0, KT.c)(kk, Sk) && (0, KT.b)((() => {
            MV !== Bk || Zu || Bk.isStopped || !sQ() || yQ(Bk, !1, "budget", !1)
          }))
        }), (() => Ru), (kk => {
          var ek;
          null === (ek = wY) || void 0 === ek || ek.onEvent(kk)
        }));
        if (Bk.isStopped) return Ye(), null;
        gV = Ye;
        const Qe = () => !Bk.isStopped && !fu;
        if (Bk.isStopped) return null;
        bu = (0, Ee.P)((() => {
          "call" === (0, Ee.l)() && Bk.crash(zX.s, (0, Ee.h)())
        }));
        const Je = (0, zX.P)(Bk.rings.worker, (() => {
          yQ(Bk, !1, document.hidden ? "all" : "budget")
        }));
        NV = function(kk, ek, Ck) {
          return QJ().then((kk => {
            let {
              prefetchWorldgenWorker: ek
            } = kk;
            ek()
          }), (() => {})), new ti({
            module: (0, Ee.q)(),
            decodeSettings: kk => {
              const ek = (0, ee.o)();
              if (null === ek) throw new Error("no game code to decode the world-gen seed with");
              return ek.decodeMapSettings(kk)
            },
            loadWorker: JJ,
            onMapWithoutWorldgen: () => {
              PJ((kk => {
                let {
                  stopWorldgenWorkerPrefetch: ek
                } = kk;
                ek()
              }))
            },
            onLoadFailed: kk => {
              (0, GS.reportWorldgenLoadFailure)(kk, DV)
            },
            onWorkerLost: (kk, ek) => {
              !async function(kk, ek, Ck) {
                const Xk = kk === Ei || kk.startsWith(si);
                if (!Xk || ek) return void Ck.report(Xk);
                const Sk = () => {
                  Ck.report(!0)
                };
                let Tk;
                try {
                  Tk = await Ck.scriptUrl()
                } catch {
                  return void Sk()
                }
                await Ck.staleOr({
                  site: zX.E,
                  error: new Error(`a world-gen worker's load failed (${kk}): ${Tk}`),
                  urls: [Tk]
                }, Sk)
              }(kk, ek, {
                scriptUrl: async () => {
                  const {
                    worldgenWorkerScriptUrl: kk
                  } = await QJ();
                  return kk()
                },
                staleOr: (kk, ek) => RJ(kk, ek, {
                  stillWanted: Ck
                }),
                report: ek => {
                  (0, GS.reportWorldgenWorkerLost)(kk, ek, DV, {
                    build: (0, xT.k)(),
                    ageMs: (0, QS.E)()
                  })
                }
              })
            },
            traps: cJ,
            onWorkerTrapped: (kk, ek, Ck) => {
              (0, GS.reportWorldgenWorkerTrapped)(kk, ek, Ck, DV)
            },
            onStartTimeout: kk => {
              (0, GS.reportWorkerStartTimeout)(zX.E, kk, DV)
            },
            onGaveUp: kk => {
              (0, GS.reportWorldgenGaveUp)(kk, DV)
            },
            onMemoryStats: kk => {
              var ek;
              null === (ek = CY) || void 0 === ek || ek.noteWorldgen(kk)
            },
            onMemoryGone: () => {
              var kk;
              null === (kk = CY) || void 0 === kk || kk.worldgenGone()
            },
            write: (Ck, Xk, Sk, Tk, wk) => {
              KJ(kk, (() => {
                kk.rings.worker.writeWorkerRecord(Ck, Xk, Sk, 0, Tk, wk) || kk.crash(zX.E, `a world-gen record of kind ${Xk} did not fit the worker-in ring`)
              })), ek()
            }
          })
        }(Bk, Je, Qe), eY = function(kk, ek) {
          return new zT({
            module: (0, Ee.q)(),
            loadWorkers: async () => {
              const [{
                createMeshWorker: kk
              }, ek] = await Promise.all([Ck.e(59).then((() => Ck(56230))), Promise.resolve().then((() => Ck(116))).then((kk => {
                let {
                  isMobile: ek
                } = kk;
                return ek()
              }), (() => !1))]);
              return {
                create: kk,
                count: (0, GC.c)(ek),
                maxKeptLightStates: ek || (0, iC.l)() ? 1 : void 0
              }
            },
            write: (Ck, Xk, Sk, Tk, wk, ik) => {
              (0, Bo.r)(), KJ(kk, (() => {
                kk.rings.worker.writeWorkerRecord(Ck, Xk, Sk, Tk, wk, ik) || kk.crash(zX.o, `a meshing record of kind ${Xk} did not fit the worker-in ring`)
              })), ek()
            },
            onWorkerLost: kk => {
              (0, GS.reportWorkerLost)(zX.o, kk, DV)
            },
            onLightFault: (kk, ek) => {
              (0, GS.reportLightFault)(kk, ek, DV)
            },
            onStartTimeout: kk => {
              (0, GS.reportWorkerStartTimeout)(zX.o, kk, DV)
            },
            onMemoryStats: (kk, ek) => {
              var Ck;
              null === (Ck = CY) || void 0 === Ck || Ck.noteMeshWorker(kk, ek)
            },
            onMemoryGone: kk => {
              var ek;
              null === (ek = CY) || void 0 === ek || ek.meshWorkerGone(kk)
            },
            fail: (ek, Ck) => {
              const Xk = () => {
                kk.crash(zX.o, void 0 === Ck ? ek : new Error(ek, {
                  cause: Ck
                }))
              };
              void 0 !== Ck ? RJ({
                site: zX.o,
                error: Ck
              }, Xk) : Xk()
            }
          })
        }(Bk, Je), KK();
        const Pe = (0, Cw.u)(oC.clientSideServerUrls.staticUrl, {
            onTableFailed: kk => {
              RJ({
                site: GS.MODEL_FEED_SITE,
                error: kk
              }, (() => {}), {
                stillWanted: Qe
              })
            },
            packUrl: kk => {
              var ek, Ck;
              return null !== (ek = null === (Ck = eQ()) || void 0 === Ck ? void 0 : Ck.modelUrl(kk)) && void 0 !== ek ? ek : null
            }
          }),
          xe = function(kk, ek, Ck) {
            const Xk = Ck => {
              var Xk, Sk;
              return null !== (Xk = null === (Sk = ek()) || void 0 === Sk ? void 0 : Sk.drawnUrl(Ck)) && void 0 !== Xk ? Xk : kk.url(Ck)
            };
            return (0, FT.p)((0, IT.m)(Xk), Ck)
          }(Pe, (() => GY), eQ),
          ce = Ve.sessionPace(),
          Ae = new IT.h(xe, (kk => {
            console.warn(`${wV} image ${kk.key.kind}:${kk.key.index}:${kk.key.word} failed`, kk.error)
          }), {
            pace: ce
          });
        KY = Ae, QY = new gT(Bk, xe, ((kk, ek) => {
          void 0 === ek ? console.warn(`${wV} ${kk}`) : XQ(kk, ek)
        }));
        const ye = new BT.j(Pe, function(kk, ek) {
          let Xk = !1,
            Sk = null,
            Tk = null;
          const wk = {
              onUnavailable: (Ck, Xk) => {
                Tk ??= RJ({
                  site: GS.MODEL_POOL_SITE,
                  error: Ck,
                  urls: Xk
                }, (() => {
                  (0, GS.reportModelPoolFailure)(Ck, kk)
                }), {
                  stillWanted: ek
                })
              },
              onWorkerLost: ek => {
                (0, GS.reportWorkerLost)(GS.MODEL_POOL_SITE, ek, kk)
              },
              onModuleRetry: (ek, Ck) => {
                (0, GS.reportModelsModuleRetry)(ek, Ck, kk)
              }
            },
            ik = Ck.e(61).then((() => Ck(56235))).then((kk => {
              let {
                pageModelPool: ek
              } = kk;
              if (Xk) return null;
              const Ck = ek(wk);
              return Sk = Ck.unlisten, VY = Ck.pool, KK(), Ck.pool
            }), (kk => (Xk || wk.onUnavailable(kk, void 0), null)));
          return YY = () => {
            var kk;
            Xk = !0, null === (kk = Sk) || void 0 === kk || kk(), VY = null
          }, (kk, ek) => ik.then((Ck => {
            var Xk;
            return null !== (Xk = null === Ck || void 0 === Ck ? void 0 : Ck.build(kk, ek)) && void 0 !== Xk ? Xk : (0, ow.v)(kk, "the model workers did not load")
          })).then((kk => null !== Tk && (0, ow.l)(kk) ? Tk.then((() => kk)) : kk))
        }(Nk, Qe), (kk => {
          kk.startup ? (vQ(), RJ({
            site: GS.MODEL_FEED_SITE,
            error: kk.error,
            urls: "" === kk.url ? void 0 : [kk.url]
          }, (() => {
            (0, GS.reportModelFailure)(kk, Nk)
          }))) : (0, GS.reportModelFailure)(kk, Nk)
        }), {
          pace: ce,
          onWritten: (kk, ek) => {
            Ae.glbWritten(kk, ek)
          },
          onTaken: (kk, ek) => {
            Ae.glbTaken(kk, ek)
          },
          onPackFileFailed: (kk, ek) => {
            console.warn(`${wV} the texture pack's model file ${kk} failed: the shipped one loads`, ek)
          }
        });
        GY = ye;
        const Ue = new vT.e(Bk);
        zV = Ue, Ue.swap((kk => {
          const ek = () => {
            (0, GS.reportTerrainTextureFailure)(kk, Nk)
          };
          if (Nd) return void ek();
          const Ck = () => !Nd,
            Xk = null === kk.url ? void 0 : [kk.url];
          RJ({
            site: zX.D,
            error: kk.error,
            urls: Xk
          }, ek, {
            stillWanted: Ck
          })
        })).then((kk => {
          null !== kk && (kk || Bk.isStopped || console.warn(`${wV} the core refused the terrain textures: terrain draws untextured`), RY(Bk))
        }));
        const Re = new XX(Bk, ((kk, ek) => {
          console.warn(`${wV} ${kk}`, ...void 0 === ek ? [] : [ek])
        }));
        Re.feed(), null !== Qk && function(kk, ek, Xk, Sk, Tk, wk) {
          let ik = null,
            Vk = null,
            Yk = !1;
          const dk = {
            textures: null,
            stop: () => {
              var kk, ek;
              Yk = !0, null === (kk = Vk) || void 0 === kk || kk(), null === (ek = ik) || void 0 === ek || ek(), kw.b.setSettled(null), null !== EV && Hu.clear(EV)
            }
          };
          LV = dk, Vk = SQ().follow((Vk => {
            null !== Vk && Promise.all([Ck.e(300), Ck.e(64)]).then((() => Ck(56188))).then((Ck => {
              let {
                PackTextures: uk
              } = Ck;
              if (Yk || kk.isStopped) return;
              const Kk = new uk({
                feed: Vk,
                terrain: ek,
                backend: Xk,
                stopped: () => kk.isStopped,
                landed: () => {
                  RY(kk)
                },
                packSwapped: () => {
                  (0, FT.m)(Sk), wk.feed((() => async function(kk) {
                    const ek = null === kk ? null : await kk.averageColours;
                    return null === ek ? SX() : CX(ek)
                  }(Kk.assets))), (0, NT.i)(Kk.files()), Tk.refresh().then((kk => {
                    null !== kk && console.info(`${wV} texture pack models: ${kk.resent} of ${kk.delivered} files written again, ${kk.refetched} refetched`)
                  }))
                },
                settled: (kk, ek, Ck) => {
                  var Xk;
                  (kw.b.setSettled({
                    state: kk,
                    files: ek
                  }), function(kk, ek, Ck) {
                    const Xk = null === kk.gameSource && (0, VS.g)(kk.pack);
                    if (null === ek) return;
                    const Sk = (0, iS.i)(ek.error),
                      Tk = Xk ? "settings" : ek.source;
                    Gk.k.Xd(iS.d, {
                      failure: Sk,
                      source: Tk,
                      pack: YS(kk)
                    }), (0, GS.reportTexturePackKeptOut)(Tk, Sk, ek.error, Ck)
                  }(kk, Ck, DV), null === Ck) && function(kk) {
                    const ek = EV;
                    null !== ek && Hu.apply(ek, kk).then((ek => {
                      ek && kk && console.info(`${wV} the texture pack's animations are in (${Object.keys(kk).length} files)`)
                    }))
                  }(null === (Xk = kk.pack) || void 0 === Xk ? void 0 : Xk.animations)
                },
                settling: () => {
                  kw.b.setSettled(null)
                },
                warn: XQ,
                maxTextureSize: () => Promise.resolve((0, cX.$b)(document.createElement("canvas")))
              });
              dk.textures = Kk, ik = Kk.start()
            }), (kk => {
              console.warn(`${wV} the texture pack's terrain didn't load: the built atlas stays`, kk)
            }))
          }))
        }(Bk, Ue, Qk, Ae, ye, Re);
        const le = () => {
            Bk.setTextureLayers("")
          },
          fe = kk => {
            (0, XC.c)().then((kk => {
              Bk.setTextureLayers(kk) || Bk.isStopped || (console.warn(`${wV} the core refused the texture names: textured Boxes draw textureNotFound`), le())
            }), (ek => {
              if (Bk.isStopped) return;
              const [Ck, ...Xk] = kk;
              void 0 === Ck ? RJ({
                site: GS.TEXTURE_NAMES_SITE,
                error: ek
              }, (() => {
                console.warn(`${wV} the texture names didn't load, so textured Boxes draw textureNotFound`, ek), le()
              }), {
                stillWanted: Qe
              }) : setTimeout((() => {
                fe(Xk)
              }), Ck)
            }))
          };
        if (fe(RV), null !== Qk && !await async function(kk, ek, Ck, Xk, Sk, Tk) {
            var wk;
            const ik = (0, cX.ub)(Ck);
            if (null === ik) return kk.crash(GV, new Error(`this ${Xk} build has no openRenderer`)), !1;
            let Gk;
            bd = ik, (0, cC.d)(ik);
            try {
              var Vk, Yk, dk, uk;
              const wk = null !== (Vk = null === (Yk = bV) || void 0 === Yk ? void 0 : Yk.pagePreviews()) && void 0 !== Vk ? Vk : null,
                Kk = null !== (dk = null === (uk = bV) || void 0 === uk ? void 0 : uk.previewModule(Ck)) && void 0 !== dk ? dk : null;
              if (null === wk || null === Kk) {
                null === wk || void 0 === wk || wk.endSession(!1), Gk = (0, vC.e)().sampleCount, await (0, cX.m)(ek, ik, Tk, FK, Gk, await Sk), uC.b.noteOpened();
                const kk = (0, cX.D)(Ck);
                null === kk && console.warn(`${wV} this ${Xk} build has no image registry: sky and model images won't show`), (0, HT.e)(kk)
              } else {
                (0, xw.g)() && await (0, ue.m)();
                const Ck = (0, xw.V)();
                if (null !== Ck) {
                  const ek = (0, UX.l)(ik),
                    Xk = `${Ck.why}${void 0===ek?"":` (${ek.message})`}`;
                  return kk.crash(GS.RENDER_RELOAD_SITE, Ck.webgpu ? new Error(Xk) : new GS.GraphicsLostError(Xk)), !1
                }
                Gk = await wk.bindSession(Kk, ek, (async kk => (0, cX.Q)(ik, GV, Tk, kk, FK, await Sk)))
              }
            } catch (Fe) {
              return (0, yX.i)(Fe) && !(0, xw.g)() && (0, GS.noteGlOpenFailure)("webgl1" === Xk ? "webgl" : "webgl2", (0, vC.e)().sampleCount > 1),
                function(kk) {
                  if (!Uu || !(0, yX.m)(kk) || (0, xw.g)()) return !1;
                  if (!(0, ge.i)()) return ge.q && (kk.message += OK), !1;
                  (0, ge.t)(), (0, yX.i)(kk) && (0, AX.f)();
                  return (0, GS.reportGlOpenReload)(kk.message), gK(), NK(`the renderer couldn't open (${kk.message})`), !0
                }(Fe) ? !1 : (kk.crash(GV, Fe), !1)
            }(function(kk, ek) {
              const Ck = kk,
                {
                  requestCapture: Xk,
                  takeCapture: Sk
                } = Ck;
              if ("function" !== typeof Xk || "function" !== typeof Sk) return;
              const Tk = {
                request() {
                  Xk.call(Ck, ek)
                },
                take() {
                  var kk;
                  return null !== (kk = Sk.call(Ck)) && void 0 !== kk ? kk : null
                }
              };
              window[tw] = Tk
            })(ek, Gk), Ed = Gk, (0, Dw.g)(Gk), pd = !0;
            const Kk = performance.now();
            return fd.boundAtMs = null !== (wk = (0, xw.W)()) && void 0 !== wk ? wk : Kk, bY = Kk, fd.indirectHangs = (0, xw.H)(), fd.restoresSkipped = (0, xw.$)(), console.info(`${wV} ${Xk} renderer bound at ${Math.round(Kk)} ms`), !kk.isStopped
          }(Bk, gk, Ok, Qk, xk, Uk)) return null;
        xY = "webgl" === Qk ? (0, mw.h)(Ok) : null;
        const Ze = xY;
        null !== Ze && (0, Ow.k)((() => Ze.vx()));
        null !== xY && null !== Ak && xY.ensure(Ak).catch((kk => {
          console.warn(`${wV} WebGL2's ${Ak} look did not load: a join asks again`, kk)
        }));
        null !== Qk && null !== nk && (td = new jo(nk, yk, {
          runMid: kk => Zu || LY ? oX.pc.Refused : Bk.renderMid(kk),
          midRefusal: kk => Zu || LY ? nY : Bk.midRefusal(kk),
          inGame: () => Ru && EQ() && uQ()
        }));
        if (null !== Qk) {
          var ae, qe, be;
          (0, He.o)(Qk);
          const kk = function(kk, ek, Ck) {
            return {
              canvas: ek,
              maxTextureSize: uw,
              yd: Ck,
              resize: (kk, ek, Ck) => {
                (0, DS.q)(oX.Wb.Resize, 0, kk / Ck, ek / Ck, (0, DS.h)(Ck))
              },
              restoreSize: () => {
                const ek = (0, vC.k)(kk);
                null !== ek && (0, DS.q)(oX.Wb.Resize, 0, ek.cssWidth, ek.cssHeight, (0, DS.h)(ek.renderScale))
              },
              onFrameDrawn: kk => (Kw.add(kk), () => {
                Kw.delete(kk)
              })
            }
          }(yk, Uk, (() => !Bk.isStopped && EQ()));
          nd = kk, Ck.e(286).then((() => Ck(39917))).then((ek => {
            let {
              devTools: Ck
            } = ek;
            Bk.isStopped || Ck.setHost(Jw(kk))
          }), (kk => {
            console.warn(`${wV} the developer tools didn't load: no captures this session`, kk)
          }));
          const ek = "webgpu" === Qk && null !== (ae = null === Kk || void 0 === Kk || null === (qe = Kk.adapter) || void 0 === qe ? void 0 : qe.vendor) && void 0 !== ae ? ae : null;
          sd = {
            backend: Qk,
            canvas: Uk,
            element: yk,
            fallbackReason: null !== (be = null === Kk || void 0 === Kk ? void 0 : Kk.reason) && void 0 !== be ? be : null,
            adapterVendor: ek
          }, VQ();
          try {
            (0, Bo.A)(Qk, Uk, ek)
          } catch (Fe) {
            (0, Bo.B)("start", Fe), console.error(`${wV} the quality steps didn't start`, Fe)
          }
        }
        const {
          storagePullBreaks: re,
          splitPassBreaks: Me
        } = await xk;
        Me && console.warn(`${wV} split_pass_breaks on: Windows Adreno 7xx (N-103) or ?sceneDepth=off`);
        const Le = function(kk, ek, Ck) {
          var Xk;
          const Sk = null !== (Xk = null === kk || void 0 === kk ? void 0 : kk.reason) && void 0 !== Xk ? Xk : "none";
          return "compatibility_mode" === Sk ? {
            messageKey: "shaderPack:needsFullWebGpu",
            noAdapter: !0
          } : gw.has(Sk) ? {
            messageKey: ek ? "shaderPack:failedWebGpuDisabledUntilRestart" : "shaderPack:failedNoWebGpu",
            noAdapter: !0
          } : "not_requested" === Sk && "override" === (null === kk || void 0 === kk ? void 0 : kk.source) ? {
            messageKey: "shaderPack:failedRendererOverride",
            noAdapter: !1
          } : {
            messageKey: Nw.has(Sk) && !Ck ? "shaderPack:failedWebGpuOff" : "shaderPack:failedNoWebGpu",
            noAdapter: !1
          }
        }(Kk, (0, KC.e)(), (0, JC.c)());
        if ((0, Yo.n)("webgpuloss")) {
          var ze, he;
          const kk = {
            backend: Qk,
            reason: null !== (ze = null === Kk || void 0 === Kk ? void 0 : Kk.reason) && void 0 !== ze ? ze : null,
            source: null !== (he = null === Kk || void 0 === Kk ? void 0 : Kk.source) && void 0 !== he ? he : null,
            storagePullBreaks: re,
            noWebGpu: Le.messageKey
          };
          (0, wi.d)((ek => {
            ek.noteWasmPick(kk)
          }))
        }
        const De = "webgpu" === Qk || "webgl" === Qk && (vw.d || (0, Hw.s)());
        if (PY = (0, de.i)(De ? Bk : null, De && null !== (wk = null === (ik = bV) || void 0 === ik ? void 0 : ik.pagePreviews().Wu) && void 0 !== wk ? wk : null, Le, XQ, Kk, De ? xY : null), Zu) return null;
        if (we.reserveAtJoin((0, ET.h)(null !== Ce && void 0 !== Ce ? Ce : SS.j)), Bk.isStopped) return null;
        const se = function() {
            const kk = (0, sw.h)();
            return null === kk ? null : new Iw(kk)
          }(),
          te = kk => {
            var ek, Ck;
            if (MV === Bk) {
              if (aY = ZY, ZY = performance.now(), rY = !1, null !== se && void 0 !== se && se.skips(kk, uQ())) return zY++, void requestAnimationFrame(te);
              if (null === (ek = td) || void 0 === ek || ek.animationFrame(kk), null !== Id) try {
                Id.animationFrame(kk)
              } catch (Fe) {
                KQ(Fe)
              }
              if (function(kk, ek) {
                  return ek && !Zu && !LY && sQ() && EQ() && kk.framePaces(performance.now())
                }(Bk, Ru)) {
                var Xk;
                if (zY++, iu.animationFrame(ZY, "paced", Ru), Bk.writePendingInput(), (0, HC.g)(kk, UQ), YQ(!1, kk), null !== Id) try {
                  Id.framePaced()
                } catch (Fe) {
                  KQ(Fe)
                }
                return null === (Xk = td) || void 0 === Xk || Xk.afterAnimationFrame(kk, "paced", ZY), void requestAnimationFrame(te)
              }
              yQ(Bk, Ru, "budget", !0, "animationFrame") && (iu.animationFrame(ZY, Bk.lastFrameKind, Ru), (0, xC.d)(Bk.lastFrameKind) && EQ() && (0, HC.g)(kk, UQ), YQ(Ru && Ju, kk), cu.frame(Bk.lastFrameKind, Ru && EQ(), kk), Au.frame(Bk.lastFrameKind, Ru && EQ()), (0, xC.b)(Bk.lastFrameKind) && (KC.A.drew(), aC.e.drew()), eJ(Bk), we.afterFrame(), null === (Ck = td) || void 0 === Ck || Ck.afterAnimationFrame(kk, Bk.lastFrameKind, ZY), requestAnimationFrame(te))
            }
          };
        requestAnimationFrame(te), Bk.warmBeforeJoin((0, cT.e)(null), yT.c.Home), 0 === ju && function(kk) {
          if (kk.has("inputLog") && (0, wT.g)((kk => {
              let {
                action: ek,
                down: Ck,
                press: Xk
              } = kk;
              console.info(`${GT} input ${ek} ${Ck?"down":"up"} press ${Xk} at ${performance.now().toFixed(1)}`)
            })), kk.has("inputDump")) {
            const kk = [];
            VT = kk, Object.assign(window, {
              bloxdInputDump: () => kk.join("\n")
            })
          }
        }(new URLSearchParams(window.location.search));
        return TY = function(kk) {
          let ek = null;
          const Ck = () => {
              null !== ek && (clearInterval(ek), ek = null)
            },
            Xk = () => {
              document.hidden ? ek ??= setInterval((() => {
                yJ(kk) || Ck()
              }), UV) : Ck()
            };
          return document.addEventListener("visibilitychange", Xk), Xk(), () => {
            Ck(), document.removeEventListener("visibilitychange", Xk)
          }
        }(Bk), Bk
      })(kk).then((kk => {
        var Ck;
        (ek(DV), HV(null !== kk), null !== kk ? (pk = performance.now(), hk("ok"), Gu.reach("core_ready", performance.now())) : (zk(), Gu.done()), IV(kk), null === kk) ? null === (Ck = bV) || void 0 === Ck || Ck.pagePreviews().endSession(null === (0, Ee.l)()): UY("booted")
      }), (kk => {
        ek(DV), HV(!1), zk(), Gu.done(), IV(null), NQ({
          site: VV,
          error: kk,
          header: null
        }, DV)
      }))
    }

    function Wu() {
      const kk = EV;
      null !== kk && zu().then((ek => {
        let {
          pageBuiltInAnimationPack: Ck
        } = ek;
        Ck().provide(kk)
      }), (kk => {
        console.warn(`${wV} the built-in animation pack's chunk did not load: lifeforms stay in their rest pose`, kk)
      }))
    }
    const Hu = new class {
      constructor(kk) {
        this.deps = kk, this.latest = 0, this.held = null
      }
      forgetInstance() {
        this.latest++, this.held = null
      }
      apply(kk, ek) {
        return this.load(kk, ek, 0)
      }
      async load(kk, ek, Ck) {
        var Xk;
        const Sk = ++this.latest,
          Tk = this.deps.compiler;
        if (void 0 === ek || null === ek || "object" !== typeof ek || 0 === Object.keys(ek).length || null === Tk) return this.drop(kk), !1;
        if ((null === (Xk = this.held) || void 0 === Xk ? void 0 : Xk.module) === kk && (0, KX.cd)(this.held.files, ek)) return !1;
        try {
          const [Ck, Xk] = await Promise.all([Tk(), this.deps.builtIns()]);
          if (Sk !== this.latest) return !1;
          const wk = await Ck(ek, xX, {
            builtIns: Xk
          });
          if (Sk !== this.latest) return !1;
          const ik = this.call(kk, wk);
          if (void 0 === ik) throw new PX("the compiled animations didn't read against the built-in pack");
          return this.held = {
              module: kk,
              files: ek
            },
            function(kk) {
              for (let ek = 0; ek + 2 < kk.length; ek += 3) {
                ("error" === kk[ek] ? console.error : console.warn)(`Animation for the texture pack: ${kk[ek+1]}: ${kk[ek+2]}`)
              }
            }(ik), !0
        } catch (ik) {
          var wk;
          if (Sk !== this.latest) return !1;
          this.drop(kk), 0 === Ck && this.deps.warn("the texture pack's animations didn't load: lifeforms play the built-in ones", ik);
          const Xk = (null !== (wk = this.deps.retryAfterMs) && void 0 !== wk ? wk : JX)[Ck];
          return void 0 === Xk || ik instanceof PX || (0, QX.j)(kk) || setTimeout((() => {
            Sk === this.latest && this.load(kk, ek, Ck + 1)
          }), Xk), !1
        }
      }
      call(kk, ek) {
        try {
          return kk.yN(ek)
        } catch (Ck) {
          throw (0, QX.k)(kk, Ck), Ck
        }
      }
      clear(kk) {
        this.latest++, this.drop(kk)
      }
      drop(kk) {
        const ek = this.held;
        if (this.held = null, (null === ek || void 0 === ek ? void 0 : ek.module) === kk && !(0, QX.j)(kk)) try {
          this.call(kk, null)
        } catch {}
      }
    }({
      compiler: VX.b,
      builtIns: async () => {
        const {
          pageBuiltInAnimationPack: kk
        } = await zu();
        return kk().whenSet()
      },
      warn: XQ
    });
    async function vu(kk, ek) {
      let Xk = !1;
      await mu({
        matchmake: async () => {
          const {
            guestJoinTarget: Sk,
            guestJoinWithPack: Tk
          } = await Ck.e(160).then((() => Ck(56161)));
          return Xk ? Sk(kk, ek, TQ()) : (Xk = !0, Tk(kk, ek, (ek => wQ(kk, ek)), TQ))
        },
        onFailure: kk => {
          (0, GS.showJoinFailure)(kk, DV)
        },
        rejoin: PK,
        invalidateTrafficCode: xK
      })
    }
    async function mu(kk) {
      var ek;
      let {
        matchmake: Ck,
        onFailure: Sk,
        rejoin: Tk,
        invalidateTrafficCode: wk,
        pageReady: ik,
        signal: Gk
      } = kk;
      const Vk = () => !0 === (null === Gk || void 0 === Gk ? void 0 : Gk.aborted);
      let Yk;
      null === (ek = Mu) || void 0 === ek || ek.cancel();
      const dk = kw.b.rejoinHold();
      BY = null, bQ(), (0, xS.d)();
      const uk = (0, QS.nb)("wasm", VJ);
      let Kk = !1,
        Qk = performance.now();
      try {
        if (!await vV) return {
          kind: "stopped"
        };
        if (Vk()) return {
          kind: "ik"
        };
        hu().catch((() => {}));
        let kk = await Ck();
        var Pk, xk;
        if (Qk = performance.now(), !Vk()) GJ(null !== (Pk = null === (xk = kk.target.session) || void 0 === xk ? void 0 : xk.gameNameWithVariation) && void 0 !== Pk ? Pk : null);
        const ek = () => performance.now() - kk.matchedAt <= kk.freshMs,
          Xk = Nu(kk.target).catch((() => {}));
        if (ek() && !Vk() && (Yk = new qT(kk.target, {
            signal: Gk
          })), Vk()) {
          if (ru) return {
            kind: "ik"
          }
        } else gQ();
        const Sk = performance.now();
        let wk = () => {};
        Vk() || (wk = function(kk, ek) {
          Ek(), kk || ak || null !== Zk && "ok" !== Zk || (ak = !0, (0, Jk.cb)("wasm_boot_wait", performance.now(), `${fk}:${ek()}:${(0,Ak.i)()}`)), rk++;
          let Ck = !1;
          return () => {
            Ck || (Ck = !0, rk--)
          }
        }(sV, se.i), null === Gk || void 0 === Gk || Gk.addEventListener("abort", wk, {
          once: !0
        }));
        const dk = await WV;
        if (wk(), null === Gk || void 0 === Gk || Gk.removeEventListener("abort", wk), null === dk) return {
          kind: "stopped"
        };
        var ck;
        if (function(kk) {
            var ek, Ck;
            if (yk.d.markGameEngineConstructed(), nk) return;
            nk = !0;
            const Xk = Math.max(kk, null !== (ek = Rk) && void 0 !== ek ? ek : kk);
            (0, Uk.f)("ready", Math.max(0, (null !== (Ck = lk) && void 0 !== Ck ? Ck : Xk) - Xk) / 1e3)
          }(Sk), Vk() || (null !== lk && null !== pk ? (0, Jk.cb)("wasm_core_ready", pk) : console.warn("[bloxd-wasm-client] a join found the core before boot marked its steps"), kk.target.session && kY(kk.target.session.gameNameWithVariation)), await Xk, !ek() && !Vk()) null === (ck = Yk) || void 0 === ck || ck.rematched(), kk = await Ck(), Qk = performance.now();
        if (Vk()) return {
          kind: "ik"
        };
        const uk = await async function(kk) {
          var ek, Ck, Xk;
          let {
            signal: Sk,
            rejoin: Tk = null,
            early: wk,
            pageReady: ik
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (null !== Sk && void 0 !== Sk && Sk.aborted) throw new DOMException("the join was left", "AbortError");
          const Gk = (Vk = Kd, Yk = performance.now(), null !== Vk && Yk - Vk < JT);
          var Vk, Yk;
          Kd = null;
          const dk = new AbortController,
            uk = null !== (ek = null === (Ck = kk.session) || void 0 === Ck ? void 0 : Ck.gameNameWithVariation) && void 0 !== ek ? ek : null;
          GJ(uk), eK({
            controller: dk,
            game: uk
          }), Qd = null, null === (Xk = cd) || void 0 === Xk || Xk.abort(), cd = null, yd = !1, Ud = null, Rd.clear();
          const Kk = () => {
            (0, TC.p)(dk, (0, TC.h)(Sk))
          };
          null === Sk || void 0 === Sk || Sk.addEventListener("abort", Kk, {
            once: !0
          }), gQ();
          try {
            var Qk, Pk, xk, ck, Ak, yk, Uk, Rk, lk;
            const ek = await WV;
            if (null === ek || ek.isStopped || Zu) throw new Error("no core is running to join a game with");
            const Ck = (0, cT.e)(null !== (Qk = null === (Pk = kk.session) || void 0 === Pk ? void 0 : Pk.gameNameWithVariation) && void 0 !== Qk ? Qk : null);
            let Xk = Ou(null !== (xk = null === wk || void 0 === wk ? void 0 : wk.answered()) && void 0 !== xk ? xk : null);
            if (ek.warmBeforeJoin(Ck, yT.c.Play, Xk), kk.session && null !== PY) {
              const ek = await Fu(PY.join(kk.session.gameNameWithVariation), dk.signal);
              if ((0, Yo.n)("webgpuloss")) {
                const Ck = kk.session.gameNameWithVariation,
                  Xk = PY.couldntRunInJoinedGame();
                (0, wi.d)((kk => kk.noteWasmJoin(Ck, ek, Xk)))
              }
              if (null !== ek) throw new de.e(ek)
            } else null !== PY && await Fu(PY.joinWithoutGame(), dk.signal);
            ek.setAmbient((nk = RS.shaderPackPage.presetLabel(!0 === (null === (ck = PY) || void 0 === ck ? void 0 : ck.runsInJoinedGame())), ZS({
              flagOn: (0, lS.i)(),
              forced: (0, lS.j)(),
              gpuOff: (0, pS.c)(),
              mobile: "undefined" !== typeof window && (0, PS.isMobile)(),
              preset: nk,
              debug: (0, lS.g)(),
              tier: (0, lS.l)(),
              armB: (0, lS.e)()
            })));
            const [, , , {
              joinRoom: Sk
            }] = await Fu((0, eC.e)(Promise.all([(0, ee.g)(ek), Nu(kk), null === ik || void 0 === ik ? void 0 : ik(), hu(), cY()]), dk.signal), dk.signal);
            (0, Jk.cb)("wasm_join_ready", performance.now());
            const Vk = kk.session,
              Yk = Vk ? {
                ...yK,
                attachSocket: ek => {
                  const Ck = ZK(ek, kk.endpoint);
                  var Xk;
                  null !== Ck && (ed = {
                    conn: Ck,
                    info: Vk
                  }, null === (Xk = Cd) || void 0 === Xk || Xk(Vk.playerDbId));
                  return Ck
                }
              } : yK,
              uk = (0, eC.h)(dk.signal),
              Kk = {
                ...Yk,
                attachSocket: kk => (uk(), Yk.attachSocket(kk)),
                seatTaken: kk => {
                  const Sk = Ou(kk);
                  NY === dk && Sk !== Xk && (Xk = Sk, ek.warmBeforeJoin(Ck, yT.c.Play, Sk))
                }
              },
              pk = await Sk(Kk, kk, {
                signal: dk.signal,
                early: wk
              }).finally(uk).catch((kk => {
                throw function(kk) {
                  if (!(kk instanceof Xe.d)) return kk;
                  if ("roomError" === kk.stage && null !== Ud) return gu(new Xe.d(kk.message, kk.stage, kk.code, Ud), kk);
                  const ek = "closed" === kk.stage && null !== Jd ? Rd.get(Jd.conn) : void 0;
                  return void 0 === ek ? kk : gu(new Xe.d(kk.message, kk.stage, ek.code, null, kk.socketOpened), kk)
                }(kk)
              }));
            if (NY !== dk) throw pk.leave(), new DOMException("the join was left", "AbortError");
            iK(pk), (0, Sw.b)().join(), null === (Ak = eY) || void 0 === Ak || Ak.newGame();
            const fk = function(kk, ek) {
              var Ck, Xk;
              const {
                session: Sk
              } = kk, Tk = void 0 === Sk ? kk.joinOptions.lobbyName : Sk.lobbyName;
              return {
                endpoint: kk.endpoint,
                game: null !== (Ck = null === Sk || void 0 === Sk ? void 0 : Sk.gameNameWithVariation) && void 0 !== Ck ? Ck : kk.roomName,
                lobby: String(null !== Tk && void 0 !== Tk ? Tk : null),
                sessionId: ek,
                postCookies: null !== (Xk = kk.postCookies) && void 0 !== Xk ? Xk : null
              }
            }(kk, pk.seat.sessionId);
            gY.set(pk, fk), fT(fk);
            const Zk = performance.now(),
              ak = {
                conn: pk.conn,
                rejoin: Tk,
                game: null !== (yk = null === (Uk = kk.session) || void 0 === Uk ? void 0 : Uk.gameNameWithVariation) && void 0 !== yk ? yk : "",
                joinedAt: Zk,
                rejoinedAt: Gk ? Zk : null,
                overflow: null
              };
            Sd = ak,
              function(kk, ek) {
                zK();
                const Ck = {
                  route: new Ew(ek, hu),
                  roomId: kk.seat.room.roomId,
                  heldConn: 0,
                  dropCode: 0,
                  pendingHold: null,
                  resume: new eS({
                    reconnect: (kk, ek, Xk, Sk) => async function(kk, ek, Ck, Xk, Sk) {
                      const {
                        roomId: Tk,
                        roomToken: wk
                      } = DK(kk, ek), ik = MV;
                      if (null === ik || ik.isStopped || Zu) throw new Error("no core is running to resume the game on");
                      const [{
                        resumeRoom: Gk
                      }, Vk] = await Fu(Promise.all([hu(), kk.route.next(Ck)]), Ck), {
                        endpoint: Yk,
                        asked: dk,
                        sharesConnection: uk,
                        maybeSlow: Kk
                      } = Vk;
                      dk && Sk();
                      const Qk = {
                        ...yK,
                        attachSocket: ek => od !== kk || 0 === kk.heldConn ? (ek.close(), null) : ZK(ek, Yk, !0)
                      };
                      try {
                        const ek = await Gk(Qk, Yk, Tk, wk, {
                          signal: Ck,
                          onAttached: () => {
                            Xk(Kk)
                          },
                          sharesQuestionConnection: uk
                        });
                        return kk.route.onSeatTaken(Yk), ek
                      } catch (Jk) {
                        throw kk.route.onAttemptFailed(Yk, Jk), Jk
                      }
                    }(Ck, kk, ek, Xk, Sk),
                    releaseSeat: kk => {
                      !async function(kk, ek) {
                        const {
                          roomId: Ck,
                          roomToken: Xk
                        } = DK(kk, ek);
                        try {
                          const {
                            leaveHeldSeat: ek
                          } = await hu();
                          await ek(kk.route.endpoint, Ck, Xk)
                        } catch (Sk) {
                          console.warn(`${wV} the held seat of a game left while it reconnected couldn't be released`, Sk)
                        }
                      }(Ck, kk)
                    },
                    isLive: () => od === Ck && null !== Sd && !Zu,
                    RD: kk => {
                      ud = kk, LK()
                    },
                    onReconnected: kk => {
                      ! function(kk, ek) {
                        const Ck = OY;
                        if (null !== Ck && Ck !== kk) {
                          const Xk = gY.get(Ck);
                          void 0 !== Xk && gY.set(kk, {
                              ...Xk,
                              endpoint: ek
                            }), uu === Ck && (uu = kk),
                            function(kk, ek) {
                              EC === kk && (EC = ek)
                            }(Ck, kk), eu.resumed(Ck, kk), Ck.detach()
                        }
                        iK(kk)
                      }(kk, Ck.route.endpoint)
                    },
                    onLanded: () => {
                      Ck.route.onDropEnded("back")
                    },
                    onGaveUp: (kk, ek) => {
                      ! function(kk, ek, Ck) {
                        var Xk, Sk;
                        console.warn(`${wV} gave up reconnecting (${Ck.reason}, ${Ck.attempts} attempts)`, Ck.lastError), (0, GS.reportReconnectGaveUp)(Ck, DV);
                        const Tk = null !== (Xk = null === (Sk = Sd) || void 0 === Sk ? void 0 : Sk.rejoin) && void 0 !== Xk ? Xk : null;
                        hK(kk, "gaveUp"), VK();
                        const wk = {
                          code: kk.dropCode,
                          name: null,
                          reason: xV,
                          canReconnect: !ek,
                          automaticallyReconnect: !1,
                          requiresRefresh: !1
                        };
                        AK(wk, ek ? null : Tk, !1, {
                          reasonKey: cV,
                          canPlayAgain: ek
                        })
                      }(Ck, kk, ek)
                    }
                  })
                };
                od = Ck, null !== Td && Td.conn === kk.conn && Ck.resume.onInitialInfo(Td)
              }(pk, kk.endpoint), performance.mark(zw.d), null === (Rk = Hd) || void 0 === Rk || Rk.joined(), null === (lk = vd) || void 0 === lk || lk.joined(), (0, Jk.cb)("wasm_joined", Zk), Gu.reach("joined", Zk), ek.warmBeforeJoin(new Uint32Array, yT.c.Joined), setTimeout((() => {
                OY === pk && (0, Jk.v)()
              }), 0), Wu(), console.info(`${wV} joined ${kk.roomName} as ${pk.seat.sessionId} at ${Math.round(performance.now())} ms`);
            const qk = Qd;
            Qd = null, null !== qk && uK(ak, qk.mask, qk.frames);
            const bk = Rd.get(pk.conn);
            return Rd.clear(), void 0 !== bk && (iK(null), cK(pk.conn, bk.code, bk.reason)), pk
          } finally {
            var pk;
            null === Sk || void 0 === Sk || Sk.removeEventListener("abort", Kk), NY === dk && wK(OY, null), (null === (pk = Jd) || void 0 === pk ? void 0 : pk.join) === dk && (Jd = null)
          }
          var nk
        }(kk.target, {
          signal: Gk,
          rejoin: Tk(kk.target),
          early: Yk,
          pageReady: ik
        });
        return Kk = !0, {
          kind: "joined",
          game: uk
        }
      } catch (bk) {
        if (bk instanceof DOMException && "AbortError" === bk.name || Vk()) return {
          kind: "ik"
        };
        if (Zu) return {
          kind: "stopped"
        };
        if (yd && (yd = !1, await wk().catch((kk => {
            console.warn(`${wV} the cached traffic code could not be dropped`, kk)
          }))), !ru && null === await WV) return {
          kind: "stopped"
        };
        if (bk instanceof de.e) return Sk(bk, performance.now() - Qk), {
          kind: "failed",
          error: bk,
          reloading: !1
        };
        const kk = bk instanceof Xe.d && bk.code === Xk.e.outdatedVersion.code,
          ek = () => null === OY,
          Ck = await RJ({
            site: GS.JOIN_SITE,
            error: bk,
            outdated: kk
          }, (() => {
            Sk(bk, performance.now() - Qk)
          }), {
            stillWanted: ek
          });
        return {
          kind: "failed",
          error: bk,
          reloading: Ck
        }
      } finally {
        var qk;
        Kk || uk.end(), kw.b.releaseHold(dk);
        const kk = null === (qk = Yk) || void 0 === qk ? void 0 : qk.release();
        kk && (0, GS.reportUnusedSeat)(kk, DV)
      }
    }

    function Ou(kk) {
      return kk ? function(kk, ek) {
        const Ck = kk.room.metadata;
        if ("object" !== typeof Ck || null === Ck || !("lightingOverride" in Ck)) return;
        const Xk = Ck.lightingOverride;
        return "boolean" === typeof Xk ? Xk : null === Xk ? ek : void 0
      }(kk, Ke.b.get("clientEscMenuOptions").enableLighting) : void 0
    }

    function gu(kk, ek) {
      return kk.stack = ek.stack, kk
    }

    function Nu(kk) {
      return kk.session ? FV.forJoin(kk.session.gameNameWithVariation) : Promise.resolve()
    }

    function Bu(kk, ek) {
      FV.ahead(kk, ek)
    }

    function Fu(kk, ek) {
      return (0, TC.x)(ek), new Promise(((Ck, Xk) => {
        const Sk = () => {
          Xk((0, TC.h)(ek))
        };
        ek.addEventListener("abort", Sk, {
          once: !0
        }), kk.then((kk => {
          ek.removeEventListener("abort", Sk), Ck(kk)
        }), (kk => {
          ek.removeEventListener("abort", Sk), Xk(kk)
        }))
      }))
    }

    function kK() {
      eK(null, arguments.length > 0 && void 0 !== arguments[0] && arguments[0])
    }

    function eK(kk) {
      var ek, Ck, Xk;
      let Sk = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      var Tk;
      (null !== OY && TK(), pQ(null === kk ? "left" : "replaced"), null === kk && Gu.done(), null === (ek = vd) || void 0 === ek || ek.left(), function() {
        const kk = od;
        null !== kk && hK(kk, "left")
      }(), null === OV || OV.left) || (OV.left = !0, null === (Tk = (0, ee.f)()) || void 0 === Tk || Tk.socketLeft(), (0, Kk.p)({
        websocketUrl: null
      }));
      NY && (0, TC.p)(NY, new DOMException("the join was left", "AbortError")), VK(null !== kk), null === (Ck = PY) || void 0 === Ck || Ck.leave();
      const wk = OY;
      null !== kk && kw.b.setGame(kk.game), wK(null, null !== (Xk = null === kk || void 0 === kk ? void 0 : kk.controller) && void 0 !== Xk ? Xk : null), (0, Sw.b)().leave(Sk), null === wk || void 0 === wk || wk.leave(), null === kk && (SK = !0, oK()), GK(0), (0, Fe.e)()
    }

    function CK() {
      return null !== MV && 0 !== (MV.headerWord(TX.ob.LoadSteps) & TX.Cb.PlayerBound) && sQ() && !cu.isShown()
    }

    function XK() {
      let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
      const ek = performance.now();
      return (0, WX.k)(kk, ek - Pd, ek - xd)
    }
    let SK = !1;

    function oK() {
      const kk = MV;
      !SK || LY || Ru || (SK = !1, Zu || null === kk || kk.isStopped || kk.releaseLeftGame())
    }

    function TK() {
      if (null !== Id) try {
        Id.joinedGameChanging()
      } catch (kk) {
        KQ(kk)
      }
    }

    function wK(kk, ek) {
      if (null !== ek && ek !== NY && (Pu = document.hidden), null === kk) xu.end(), Zd.left();
      else if (null === OY) {
        var Ck;
        xu.join(CK), Zd.joined(performance.now(), !0 === (null === (Ck = PY) || void 0 === Ck ? void 0 : Ck.runsInJoinedGame()))
      }
      var Xk;
      kk !== OY && (TK(), null !== OY && uu !== kk && (! function() {
        try {
          (0, Bo.l)()
        } catch (kk) {
          (0, Bo.B)("frame", kk), console.error(`${wV} the quality steps stopped`, kk)
        }
      }(), null === (Xk = wu) || void 0 === Xk || Xk.left(), wu = null));
      OY = kk, NY = ek, Ku.joined(kk), null === OY && null === NY || (SK = !1), null === OY && null === NY && kw.b.setGame(void 0)
    }

    function iK(kk) {
      wK(kk, NY)
    }

    function GK(kk) {
      const ek = MV;
      return null !== pV && !Zu && null !== ek && !ek.isStopped && (!!pV(Xe.g, 0, (0, Xe.x)(kk)) && (EY = !0, 0 === kk || LY || yQ(ek, !1, "all"), !0))
    }

    function VK() {
      var kk, ek;
      arguments.length > 0 && void 0 !== arguments[0] && arguments[0] || (0, QS.g)();
      const Ck = null !== (kk = null === (ek = Sd) || void 0 === ek ? void 0 : ek.overflow) && void 0 !== kk ? kk : null;
      Sd = null, null !== Ck && (0, GS.reportEventOverflow)(Ck, DV)
    }

    function YK() {
      null !== OY || null !== NY ? kK(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) : aK()
    }

    function dK(kk, ek) {
      console.warn(`${wV} the event buffer refused records in ${ek} frames (categories ${kk})`), Zu || (null !== Sd ? uK(Sd, kk, ek) : null !== NY && function(kk, ek, Ck) {
        var Xk;
        const Sk = function(kk, ek) {
          return null === kk ? "drop" : kk.activated ? "keep" : 0 !== (ek & TX.ab.NetSession) ? "fail" : "drop"
        }((null === (Xk = Jd) || void 0 === Xk ? void 0 : Xk.join) === kk ? Jd : null, ek);
        "keep" === Sk ? Qd = {
          mask: ek,
          frames: Ck
        } : "fail" === Sk && (0, TC.p)(kk, new Error("the join's net session was lost to an event overflow"))
      }(NY, kk, ek))
    }

    function uK(kk, ek, Ck) {
      const Xk = kk.overflow ??= {
        frames: 0,
        acks: 0,
        mask: 0,
        outcome: null
      };
      Xk.frames += Ck, Xk.acks++, Xk.mask |= ek;
      const Sk = function(kk, ek, Ck) {
        if (0 === (kk & TX.ab.NetSession)) return "none";
        const Xk = null !== ek.rejoinedAt && Ck - ek.rejoinedAt < PT;
        return null === ek.rejoin || Xk ? "fail" : "rejoin"
      }(ek, kk, performance.now());
      "none" !== Sk && queueMicrotask((() => {
        if (Sd !== kk) return;
        const ek = "rejoin" === Sk && XK();
        Xk.outcome = ek ? "rejoined" : "failed", AK(function(kk, ek) {
          return {
            code: 0,
            name: "eventOverflow",
            reason: "Your game fell behind the server.",
            canReconnect: kk,
            automaticallyReconnect: ek,
            requiresRefresh: !1
          }
        }(null !== kk.rejoin, ek), kk.rejoin, ek), kK(), ek && (Kd = performance.now())
      }))
    }

    function KK() {
      Uu && function(kk, ek) {
        let {
          mesh: Ck,
          worldgen: Xk,
          modelPool: Sk
        } = kk;
        "landingPage" === ek ? (null === Ck || void 0 === Ck || Ck.stopWorkers(), null === Xk || void 0 === Xk || Xk.stopWorker(), null === Sk || void 0 === Sk || Sk.stopWorkers()) : ((0, Ke.j)(ek) || "inGame" === ek) && (null === Ck || void 0 === Ck || Ck.restartWorkers(), null === Sk || void 0 === Sk || Sk.startWorkers())
      }({
        mesh: eY,
        worldgen: NV,
        modelPool: VY
      }, Ke.b.get("gameState"))
    }

    function QK(kk) {
      Ru = kk, lu && JK(lu, kk), oK()
    }

    function JK(kk, ek) {
      kk.style.visibility = ek ? "visible" : "hidden"
    }

    function PK(kk) {
      var ek;
      const Ck = kk.roomName,
        Xk = null !== (ek = kk.joinOptions.lobbyName) && void 0 !== ek ? ek : null;
      return () => {
        vu(Ck, Xk)
      }
    }

    function xK() {
      return Ck.e(160).then((() => Ck(56161))).then((kk => {
        let {
          invalidateGuestTrafficCode: ek
        } = kk;
        return ek()
      })).catch((kk => {
        console.warn(`${wV} the cached traffic code could not be dropped`, kk)
      }))
    }

    function cK(kk, ek, Ck) {
      var Sk, Tk, wk;
      let ik = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      if (Zu) return;
      if ((null === (Sk = Sd) || void 0 === Sk ? void 0 : Sk.conn) !== kk) return void(null !== NY && Rd.set(kk, {
        code: ek,
        reason: Ck
      }));
      pQ("lost");
      const Gk = (null === (Tk = uu) || void 0 === Tk ? void 0 : Tk.conn) !== kk,
        {
          rejoin: Vk,
          game: Yk,
          joinedAt: dk
        } = Sd;
      VK(), zK();
      const uk = (0, ke.h)(ek, (0, UT.h)(kk));
      if (console.info(`${wV} the game's connection closed with code ${ek} (${null!==(wk=uk.name)&&void 0!==wk?wk:"unrecognised"})`), ek === Xk.e.gameOrPluginKick.code || ik || (0, GS.reportDisconnect)(uk, DV, {
          closeReason: Ck,
          sinceJoinedMs: performance.now() - dk,
          game: Yk
        }), uk.requiresRefresh) {
        const kk = "outdatedVersion" === uk.name,
          Ck = new Error(`the game's connection closed with code ${ek}`),
          Xk = () => null === Sd && null === NY;
        return void RJ({
          site: GS.JOIN_SITE,
          error: Ck,
          outdated: kk
        }, (() => {
          Xk() && AK(uk, null, !1)
        }), {
          stillWanted: Xk
        })
      }
      const Kk = uk.canReconnect ? Vk : null,
        Qk = null !== Kk && (uk.automaticallyReconnect || Gk && Pu && "inactivity" === uk.name) && XK(ek);
      AK(uk, Kk, Qk)
    }

    function AK(kk, ek, Ck) {
      var Sk;
      let Tk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {
        reasonKey: null,
        canPlayAgain: !1
      };
      if (fu) return;
      kw.b.unwantedLeave(Ck && null !== ek && 0 === Ad.size), null === (Sk = cd) || void 0 === Sk || Sk.abort();
      const wk = new AbortController;
      cd = wk;
      const ik = null === ek ? null : () => {
        wk.signal.aborted || (wk.abort(), ek())
      };
      if (Ck && null !== ik) {
        const ek = kk.code === Xk.e.roomOutOfMemory.code;
        Pd = performance.now(), ek && (xd = Pd);
        const Ck = new tC.b(WX.c, (() => {
          Pd = performance.now(), ek && (xd = Pd), ik()
        }));
        wk.signal.addEventListener("abort", (() => {
          Ck.stop()
        }))
      }
      const Gk = {
        code: kk.code,
        name: kk.name,
        reason: kk.reason,
        reasonKey: Tk.reasonKey,
        reconnect: ik,
        reconnecting: Ck,
        requiresRefresh: kk.requiresRefresh,
        canPlayAgain: Tk.canPlayAgain
      };
      if (Ad.size > 0)
        for (const Xk of [...Ad]) try {
          Xk(Gk)
        } catch (Vk) {
          console.error(`${wV} an unwanted-leave listener threw`, Vk)
        } else je((0, ne.i)(kk, null !== ik, Ck), wk.signal).then((ek => {
          ek && (null !== ik ? ik() : kk.requiresRefresh && (0, ue.i)())
        }))
    }
    const yK = {
      attachSocket: kk => ZK(kk),
      onConnection: kk => (ld.add(kk), () => {
        ld.delete(kk)
      }),
      sendRaw: (kk, ek) => {
        const Ck = OV;
        return null !== Ck && Ck.conn === kk && WQ(Ck, ek)
      },
      leaveRoom: GK,
      closeSocket: kk => {
        var ek;
        (null === (ek = OV) || void 0 === ek ? void 0 : ek.conn) === kk && aK()
      },
      flushNet: qK
    };

    function UK(kk) {
      var ek;
      let {
        aux: Ck,
        payload: Xk
      } = kk;
      null === (ek = MV) || void 0 === ek || ek.queueOptions(Ck, Xk)
    }

    function RK(kk, ek) {
      UK(function(kk, ek) {
        return jw = kk ? {
          preventMovement: ek
        } : null, kk ? Lw(ek) : {
          aux: oX.Hc.AdEnd,
          payload: Mw
        }
      }(kk, ek))
    }

    function lK(kk) {
      var ek;
      HY = kk, null === (ek = MV) || void 0 === ek || ek.setUiPrefs(kk)
    }

    function pK(kk, ek) {
      hV.setMaster(kk, ek)
    }

    function nK(kk) {
      var ek;
      vY = kk, null === (ek = MV) || void 0 === ek || ek.setEnvPrefs(kk)
    }

    function fK(kk) {
      var ek;
      mY = kk, null === (ek = MV) || void 0 === ek || ek.setLookPrefs(kk)
    }

    function ZK(kk) {
      var ek;
      let Ck = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new URL(kk.url).origin,
        Xk = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      if (kk.readyState === WebSocket.CLOSING || kk.readyState === WebSocket.CLOSED) return console.warn(`${wV} a closing or closed socket can't be attached`), null;
      const Sk = MV;
      if (!Sk || Sk.isStopped) return console.warn(`${wV} no core is running to attach a socket to`), kk.close(), null;
      if (null === (0, ee.f)()) return console.warn(`${wV} the game has not started to attach a socket to`), kk.close(), null;
      if (lY > oX.T) return console.warn(`${wV} this core has attached all the sockets it can; reload to play on`), kk.close(), null;
      if (EY && !LY && (yQ(Sk, !1, "all"), Sk.isStopped || Zu)) return kk.close(), null;
      aK();
      const Tk = lY++;
      if (!tK(Sk, "open", Tk, Xk ? oX.Fc.Resume : 0)) return kk.close(), null;
      Xk || (WY = {
        at: performance.now(),
        lastMessageAt: null,
        bytes: 0,
        XG: Sk.headerWord(TX.ob.PingSent)
      }, Be.c.reset()), Jd = null === NY ? null : {
        join: NY,
        conn: Tk,
        activated: !1
      }, kk.binaryType = "arraybuffer";
      const wk = new CS((() => {
          ! function(kk, ek, Ck) {
            const Xk = OV !== ek || kk.isStopped ? null : MK(ek, JV);
            if (null === Xk) return;
            Xk.held.route.onSilent(Ck), ek.detach(), OV = null, rK(kk, ek, JV, "", !0), ek.ws.close()
          }(Sk, ik, wk)
        })),
        ik = {
          ws: kk,
          conn: Tk,
          pending: [],
          pendingBytes: 0,
          left: !1,
          resume: Xk,
          token: null,
          detach: () => {
            wk.dispose(), kk.removeEventListener("message", Gk), kk.removeEventListener("open", Vk), kk.removeEventListener("close", Yk)
          }
        },
        Gk = kk => {
          if (kk.data instanceof ArrayBuffer) {
            var ek, Ck;
            const Gk = new Uint8Array(kk.data);
            var Xk;
            if (wk.heard(), (null === (ek = Sd) || void 0 === ek ? void 0 : ek.conn) === Tk) null === (Xk = od) || void 0 === Xk || Xk.route.onHeard(wk.heardForMs);
            WY.lastMessageAt = performance.now(), WY.bytes += Gk.byteLength, ik.token = null !== (Ck = (0, XS.f)(Gk)) && void 0 !== Ck ? Ck : ik.token,
              function(kk, ek, Ck) {
                KJ(kk, (() => {
                  kk.rings.net.writeFrame(ek, Ck) || kk.crash(zX.p, `a socket frame of ${Ck.byteLength} bytes did not fit the net-in ring`)
                }));
                const Xk = kk.rings.net.cursor >= QV;
                !AJ() && (Xk || kk.netWrittenSinceFrame >= KV) && yQ(kk, !1, document.hidden ? "all" : "budget", !0, "socket");
                UJ(kk)
              }(Sk, Tk, Gk)
          }
        },
        Vk = () => {
          Xk || (0, Jk.cb)("wasm_socket_open", performance.now());
          for (const ek of ik.pending.splice(0)) kk.send(ek);
          ik.pendingBytes = 0
        },
        Yk = kk => {
          if (OV === ik && Sk.rings.net.cursor > 0 && yQ(Sk, !1, "all"), OV === ik) {
            if (ik.detach(), OV = null, rK(Sk, ik, kk.code, kk.reason) || bK(Sk, ik)) return;
            tK(Sk, "close", Tk), jK(Tk, ik.left), cK(Tk, kk.code, kk.reason)
          }
        };
      return kk.addEventListener("message", Gk), kk.addEventListener("open", Vk), kk.addEventListener("close", Yk), OV = ik, null === (ek = (0, ee.f)()) || void 0 === ek || ek.socketAttached(Tk), (0, Kk.p)({
        websocketUrl: Ck
      }), Tk
    }

    function aK() {
      const kk = OV;
      if (!kk) return;
      const ek = MV,
        Ck = kk.resume;
      Ck && (qK(), OV !== kk) || (OV = null, kk.detach(), kk.ws.close(), null !== ek && (bK(ek, kk) || Ck && rK(ek, kk, PV)) || (null !== ek && tK(ek, "close", kk.conn), jK(kk.conn, kk.left)))
    }

    function qK() {
      const kk = MV;
      null !== kk && !kk.isStopped && !Zu && !LY && kk.rings.net.cursor > 0 && yQ(kk, !1, "all")
    }

    function bK(kk, ek) {
      var Ck;
      if (!ek.resume) return !1;
      const Xk = od;
      return null !== Xk && null !== ek.token && "" !== ek.token && (Xk.pendingHold = {
        conn: ek.conn,
        token: `${Xk.roomId}:${ek.token}`,
        silent: !1
      }), tK(kk, "close", ek.conn), null === (Ck = (0, ee.f)()) || void 0 === Ck || Ck.socketDetached(ek.conn), !0
    }

    function rK(kk, ek, Ck) {
      let Xk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "",
        Sk = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
      const Tk = MK(ek, Ck);
      if (null === Tk) return !1;
      const {
        held: wk,
        token: ik,
        game: Gk,
        joinedAt: Vk
      } = Tk;
      if (!tK(kk, "close", ek.conn, oX.Y.Held)) return !0;
      console.warn(`${wV} the game's connection ${Sk?"went silent":`dropped with code ${Ck}`}, holding it`);
      const Yk = {
        closeReason: Xk,
        sinceJoinedMs: performance.now() - Vk,
        game: Gk
      };
      return (0, GS.reportDisconnect)((0, ke.h)(Ck), DV, Yk, Sk ? "silent" : void 0), wk.heldConn = ek.conn, wk.dropCode = Ck, wk.pendingHold = {
        conn: ek.conn,
        token: `${wk.roomId}:${ik}`,
        silent: Sk
      }, LY || yQ(kk, !1, "all"), !0
    }

    function MK(kk, ek) {
      const Ck = od,
        Sk = Sd,
        Tk = kk.token;
      return null === Ck || null === Sk || Zu || kk.left || Sk.conn !== kk.conn || null === Tk || "" === Tk ? null : (0, Xk.n)(ek) && Ck.resume.canHoldSeat() ? {
        held: Ck,
        token: Tk,
        game: Sk.game,
        joinedAt: Sk.joinedAt
      } : null
    }

    function jK(kk, ek) {
      var Ck;
      null === (Ck = (0, ee.f)()) || void 0 === Ck || Ck.closeGame(kk), (0, rw.b)().close(kk), ek || (0, Kk.p)({
        websocketUrl: null
      })
    }

    function LK() {
      const kk = ud;
      if (null === kk) return;
      const ek = (0, ee.f)();
      Zu || null === ek || ek.RD(kk) ? ud = null : performance.now() - sY.pause >= yV && (sY.pause = performance.now(), console.warn(`${wV} the cmd ring had no room for SetPaused(${kk}): written before the next frame`))
    }

    function zK() {
      const kk = od;
      od = null, null === kk || void 0 === kk || kk.resume.dispose()
    }

    function hK(kk, ek) {
      var Ck, Xk;
      const {
        heldConn: Sk
      } = kk, Tk = kk.resume.resumingConn;
      kk.heldConn = 0, kk.pendingHold = null, od === kk && (od = null), kk.route.onDropEnded("left" === ek ? "left" : "lost"), "left" === ek ? kk.resume.leave() : kk.resume.dispose(), 0 === dd || (null === (Ck = OV) || void 0 === Ck ? void 0 : Ck.conn) !== dd || "left" === ek && (null === (Xk = OY) || void 0 === Xk ? void 0 : Xk.conn) === dd || IK(dd), "gaveUp" === ek && 0 !== Tk && IK(Tk), 0 !== Sk && "refused" !== ek && (console.info(`${wV} the game held through its drop ${"left"===ek?"was left":"is given up"}`), null === MV || MV.isStopped || tK(MV, "close", Sk), jK(Sk, !1))
    }

    function DK(kk, ek) {
      const Ck = ek.indexOf(":");
      return {
        roomId: Ck < 0 ? kk.roomId : ek.slice(0, Ck),
        roomToken: ek.slice(Ck + 1)
      }
    }

    function EK(kk) {
      (0, ck.logClientMeasurement)("join_preload", kk, {
        client: "wasm"
      })
    }

    function sK(kk) {
      var ek;
      Td = kk;
      const Ck = kk.replayOffer && Yd !== kk.conn;
      Vd = Ck ? kk.conn : 0, wd = Ck || Gd.has(kk.conn) ? 0 : kk.conn, sk.admitted(), kk.conn === dd && (dd = 0);
      const Xk = od;
      null !== Xk && (null === (ek = Sd) || void 0 === ek ? void 0 : ek.conn) === kk.conn && Xk.resume.onInitialInfo(kk)
    }

    function IK(kk) {
      var ek;
      const Ck = OV;
      (null === Ck || void 0 === Ck ? void 0 : Ck.conn) === kk && (Ck.left = !0, null === (ek = (0, ee.f)()) || void 0 === ek || ek.socketLeft(), (0, Kk.p)({
        websocketUrl: null
      }), GK(kk) ? setTimeout((() => {
        OV === Ck && aK()
      }), Xe.e) : aK())
    }

    function tK(kk, ek, Ck) {
      let Xk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        Sk = !1;
      return KJ(kk, (() => {
        const {
          net: Tk
        } = kk.rings;
        Sk = "open" === ek ? Tk.writeOpen(Ck, Xk) : Tk.writeClose(Ck, Xk), Sk || kk.crash(zX.p, `a socket ${ek} did not fit the net-in ring`)
      })), Sk
    }

    function WK(kk, ek) {
      let {
        decline: Ck,
        detail: Xk,
        details: Sk,
        facts: Tk
      } = ek, wk = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const ik = "noContext" === Ck ? "noContext" : "blockedAfterLoss" === Ck ? "graphicsLost" : kk;
      (0, GS.showUnsupported)(ik, "unsupported", Xk, {
        details: {
          ...Sk,
          decline: Ck
        },
        stillNone: wk,
        facts: Tk
      })
    }
    const HK = 1500;

    function vK(kk) {
      return (0, cX.H)(kk) && (0, cX.K)(kk)
    }

    function mK(kk, ek) {
      const Ck = (0, cX.K)(kk),
        Xk = Ck ? (0, cX._b)() : "",
        Sk = (0, cX.Lb)(Xk),
        Tk = (0, cX.Mb)(Xk),
        wk = Sk || ek && !Tk ? "blockedAfterLoss" : Ck ? "noContext" : "unsupported",
        ik = `No WebGPU or WebGL2, and WebGL1 lacks ${kk.missing.join(", ")}`;
      return {
        decline: wk,
        detail: "" === Xk ? ik : `${ik}; ${Xk}`,
        details: {
          missing: kk.missing.join(",")
        },
        facts: {
          lostInTab: String(ek),
          lastDrew: bw(),
          glOnPage: nw()
        },
        retries: "unsupported" !== wk && Uu,
        saysBlocked: Sk,
        saysOff: Tk
      }
    }
    const OK = "; again after a reload";

    function gK() {
      try {
        vQ()
      } catch (kk) {
        console.warn(`${wV} stopping before the reload threw`, kk)
      }
    }

    function NK(kk) {
      console.warn(`${wV} ${kk}: reloading once more onto the wasm client`), (0, xw.t)(), xQ()
    }

    function BK() {
      return Uu && "address" !== ge.l.reason
    }

    function FK(kk, ek, Ck, Xk) {
      return Md(kk, ek, Ck, Xk)
    }

    function kQ() {
      null === zd || null === MV || MV.isStopped || Zu || null !== dY || null === pV || (dY = zd(pV, XQ, SQ().follow))
    }

    function eQ() {
      var kk, ek, Ck;
      return null !== (kk = null === (ek = LV) || void 0 === ek || null === (Ck = ek.textures) || void 0 === Ck ? void 0 : Ck.files()) && void 0 !== kk ? kk : null
    }

    function CQ(kk) {
      SQ().follow((ek => {
        null !== ek && Promise.all([Promise.all([Ck.e(300), Ck.e(64)]).then((() => Ck(56213))), (0, xw.bb)()]).then((kk => {
          let [{
            followPagePackFiles: Ck
          }, Xk] = kk;
          const Sk = null === Xk || (0, cX.H)(Xk) ? "webgl" : Xk.backend;
          Ck(ek, FT.i, Sk, (kk => {
            FT.i.setPageFiles(kk)
          }), XQ)
        }), (ek => {
          console.warn(`${wV} the texture pack's files didn't load: the previews draw the shipped ones until the next opens`, ek), kk()
        }))
      }))
    }

    function XQ(kk, ek) {
      console.warn(`${wV} ${kk}`, ek)
    }

    function SQ() {
      return jV ??= new Si({
        load: kk => Promise.all([Ck.e(300), Ck.e(79)]).then((() => Ck(56215))).then((ek => {
          let {
            startPageTexturePackFeed: Ck
          } = ek;
          return Ck(XQ, kk)
        })),
        store: Hk.d,
        report: kk => {
          WV.then((() => {
            (0, GS.reportTexturePackFeedLoadFailure)(kk, DV)
          }))
        }
      }), jV
    }
    FK.barRows = (kk, ek) => Md.barRows(kk, ek), FK.textStamp = () => Md.textStamp();
    const oQ = kk => SQ().follow(kk);

    function TQ() {
      return SQ().loaded()
    }
    const wQ = function(kk, ek, Ck) {
        let Xk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => performance.now(),
          Sk = 0;
        return async function(Tk, wk) {
          let ik = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0;
          const Gk = ++Sk,
            Vk = Xk() + ek,
            Yk = await
          function(kk, ek) {
            let Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {};
            return new Promise((Xk => {
              const Sk = setTimeout((() => {
                Xk(null), kk.then((kk => {
                  null !== kk && (kk.joinedWithout(), Ck(kk))
                }))
              }), ek);
              kk.then((kk => {
                clearTimeout(Sk), Xk(kk)
              }))
            }))
          }(kk(Tk), ek, (kk => {
            Gk === Sk && ik() && wk(kk, Xk() + ek).catch((kk => {
              Ck("the texture pack step after the join failed", kk)
            }))
          }));
          return null === Yk ? null : wk(Yk, Vk)
        }
      }((kk => (0, he.k)(kk) ? SQ().request() : SQ().forJoin()), Xi.e, XQ),
      iQ = function(kk, ek) {
        let Ck = !1;
        return {
          setGamePackConfirm: kk => {
            Ck = null !== kk, ek(kk)
          },
          packStep: (ek, Xk, Sk) => kk(ek, Xk, (() => Ck && Sk()))
        }
      }(wQ, (kk => {
        SQ().setGamePackConfirm(kk)
      }));

    function GQ(kk) {
      iQ.setGamePackConfirm(kk)
    }

    function VQ() {
      if (Zu || null !== Id || null === hd || null === sd) return;
      const {
        backend: kk,
        canvas: ek,
        fallbackReason: Ck,
        adapterVendor: Xk
      } = sd, Sk = hd;
      hd = null;
      try {
        Id = Sk({
          backend: kk,
          canvas: ek,
          fallbackReason: Ck,
          adapterVendor: Xk,
          joinedGame: () => Zu ? null : OY,
          canSend: () => !Zu && null !== OY && OY.conn === wd,
          inGame: uQ,
          inFrame: () => LY,
          frameNowMs: () => LY ? pY : performance.now(),
          shaderPackReach: () => {
            var kk, ek;
            return null !== (kk = null === (ek = PY) || void 0 === ek ? void 0 : ek.reachInJoinedGame()) && void 0 !== kk ? kk : null
          },
          shaderPackImpl: () => {
            var kk, ek;
            return null !== (kk = null === (ek = PY) || void 0 === ek ? void 0 : ek.implInJoinedGame()) && void 0 !== kk ? kk : null
          },
          shaderPackSpotFrames: () => {
            var kk, ek;
            return null !== (kk = null === (ek = MV) || void 0 === ek ? void 0 : ek.shaderPackSpotFrames()) && void 0 !== kk ? kk : null
          },
          mN: () => uY,
          msaa: () => Ed > 1,
          writeCmd: (kk, ek, Ck) => null !== pV && pV(kk, ek, Ck),
          sendWrittenCmds: cQ,
          takeFailedMeshJobs: () => {
            var kk, ek;
            return null !== (kk = null === (ek = eY) || void 0 === ek ? void 0 : ek.takeFailedMeshJobs()) && void 0 !== kk ? kk : 0
          },
          readLoadCounts: kk => {
            var ek, Ck;
            return null !== (ek = null === (Ck = MV) || void 0 === Ck ? void 0 : Ck.readLoadCounts(kk)) && void 0 !== ek && ek
          },
          readWorldgenCounts: kk => {
            var ek, Ck;
            return null !== (ek = null === (Ck = MV) || void 0 === Ck ? void 0 : Ck.readWorldgenCounts(kk)) && void 0 !== ek && ek
          },
          mainStalled: (kk, ek, Ck, Xk) => {
            (0, GS.reportMainStall)(kk, ek, Ck, Xk, DV)
          },
          CB: kk => {
            var ek, Ck, Xk;
            return null !== (ek = null === (Ck = bd) || void 0 === Ck || null === (Xk = Ck.CB) || void 0 === Xk ? void 0 : Xk.call(Ck, kk)) && void 0 !== ek ? ek : -1
          }
        })
      } catch (Tk) {
        console.error(`${wV} the frame telemetry didn't start`, Tk)
      }
    }

    function YQ(kk, ek) {
      try {
        var Ck, Xk, Sk;
        const Tk = pd && null !== (Ck = null === (Xk = MV) || void 0 === Xk || null === (Sk = Xk.lastHeader) || void 0 === Sk ? void 0 : Sk.renderPending) && void 0 !== Ck ? Ck : 0;
        kk && pd && null !== MV && (0, Bo.g)() && (0, Bo.m)(MV.headerWord(TX.ob.GpuTimed), MV.headerWord(TX.ob.GpuFrameUs)), (0, Bo.k)(ek, kk, uQ() && !(null !== jw), Tk)
      } catch (Tk) {
        (0, Bo.B)("frame", Tk), console.error(`${wV} the quality steps stopped`, Tk)
      }
    }

    function dQ(kk) {
      const ek = (0, ee.f)();
      return !(null === ek || void 0 === ek || !ek.isCoreRunning) && ek.api.readPosition(ek.api.localId, kk)
    }

    function uQ() {
      return null !== OY && uu === OY && !Zu
    }

    function KQ(kk) {
      const ek = Id;
      Id = null;
      try {
        null === ek || void 0 === ek || ek.stop()
      } catch {}
      console.error(`${wV} the frame telemetry threw: it stops`, kk)
    }

    function QQ(kk) {
      var ek, Ck, Xk, Sk;
      if ((0, rw.b)().fire(kk), "message" === kk.type) {
        if (hY++, kk.Qw === oX.rd.ERROR && null !== NY) {
          var Tk;
          const {
            text: ek,
            dropsCache: Ck
          } = (0, ke.l)((new TextDecoder).decode(kk.payload));
          yd ||= Ck, (null === (Tk = Jd) || void 0 === Tk ? void 0 : Tk.conn) === kk.conn && (Ud = ek)
        } else if (kk.Qw === TX.Wc.ResumeComplete) {
          var wk;
          Yd = kk.conn, kk.conn === Vd && (Vd = 0, wd = Gd.has(kk.conn) ? 0 : kk.conn), null === (wk = od) || void 0 === wk || wk.resume.onResumeComplete(kk.conn)
        }
        return
      }
      kk.phase === oX._.Left ? DY = kk.conn : kk.phase === oX._.Activated && (null === (ek = Jd) || void 0 === ek ? void 0 : ek.conn) === kk.conn ? Jd.activated = !0 : kk.phase === oX._.Resumed ? function(kk) {
        var ek, Ck;
        dd = kk;
        const Xk = od;
        if (null === Xk || 0 === Xk.heldConn || (null === (ek = OV) || void 0 === ek ? void 0 : ek.conn) !== kk || !OV.resume || null === Sd) return;
        console.info(`${wV} the game resumed on conn ${kk}, waiting for its InitialInfo`);
        const Sk = Xk.heldConn;
        Xk.heldConn = 0, OV.resume = !1, Sd.conn = kk, (null === (Ck = ed) || void 0 === Ck ? void 0 : Ck.conn) === Sk && (ed = {
          conn: kk,
          info: ed.info
        }), Be.c.apply({
          shopInfo: null,
          _shopVersion: De.e
        })
      }(kk.conn) : kk.phase === oX._.Held ? function(kk) {
        var ek;
        const Ck = od,
          Xk = null !== (ek = null === Ck || void 0 === Ck ? void 0 : Ck.pendingHold) && void 0 !== ek ? ek : null;
        if (null !== Ck && null !== Xk && Xk.conn === kk) return Ck.pendingHold = null, Ck.heldConn = kk, dd = 0, console.warn(`${wV} the core holds the game, reconnecting`), Ck.route.onDropped(Xk.silent), void Ck.resume.onDropped(Xk.token);
        if (kk === dd) {
          dd = 0;
          const ek = MV;
          null === ek || ek.isStopped || (console.info(`${wV} the core held again a resumed game the shell ended before its InitialInfo: closing it again`), tK(ek, "close", kk))
        }
      }(kk.conn) : kk.phase === oX._.Closed && (null === (Ck = od) || void 0 === Ck || null === (Xk = Ck.pendingHold) || void 0 === Xk ? void 0 : Xk.conn) === kk.conn && (od.heldConn === kk.conn ? function(kk) {
        const ek = kk.heldConn,
          Ck = kk.dropCode;
        hK(kk, "refused"), console.info(`${wV} the core didn't hold the game through its drop: it hadn't started`), queueMicrotask((() => {
          jK(ek, !1), cK(ek, Ck, "", !0)
        }))
      }(od) : od.pendingHold = null), kk.phase !== oX._.Held && kk.phase !== oX._.Left && kk.phase !== oX._.Closed || (Gd.add(kk.conn), kk.conn === wd && (wd = 0));
      const ik = Object.keys(oX._).find((ek => oX._[ek] === kk.phase)),
        Gk = 0 === kk.code ? "" : ` (code ${kk.code})`;
      console.info(`${wV} conn ${kk.conn}: ${null!==ik&&void 0!==ik?ik:kk.phase}${Gk}, ${hY} raw messages so far`), (null === (Sk = OY) || void 0 === Sk ? void 0 : Sk.conn) !== kk.conn || kk.phase !== oX._.Left && kk.phase !== oX._.Closed || iK(null), kd !== kk.conn || kk.phase !== oX._.Left && kk.phase !== oX._.Closed || (kd = null, null === OY && null === NY && kw.b.setGame(void 0));
      for (const Yk of [...ld]) try {
        Yk(kk.conn, kk.phase, kk.code)
      } catch (Vk) {
        (0, wX.n)(Vk, `${wV} a connection listener threw`)
      }
    }

    function JQ(kk, ek, Ck, Xk, Sk, Tk) {
      var wk;
      if ((0, xw.g)()) return;
      (0, Pw.c)(bd);
      const ik = ek === oX.Cd.WEBGPU,
        Gk = Xk === oX.Cd.PIPELINE_FAILED ? "pipeline_failed" : "lost",
        Vk = Xk === oX.Cd.RESTORE_LOST,
        Yk = (0, UX.l)(bd),
        dk = ik && "lost" === Gk && function(kk) {
          let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (0, KC.g)((0, dC.h)()),
            Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
          return !("hidden" !== ek || void 0 === kk || !(0, AC.q)(kk)) && (0, UC.d)(RC, Ck, lC)
        }(null === Yk || void 0 === Yk ? void 0 : Yk.message),
        Kk = ik && (0, KC.j)(fd.adapter, Ck, "lost" === Gk, Vk && !dk);
      null === (wk = Wd) || void 0 === wk || wk.reload(ik, Ck, Gk, null === Yk || void 0 === Yk ? void 0 : Yk.message);
      const Qk = ik && !dk ? (0, cX.Nb)(Gk, Sk, Yk) : null;
      if (null !== Qk) {
        (0, GS.countRenderLost)(Gk, Yk, fd);
        const ek = void 0 === Yk ? "" : ` (${Yk.message})`;
        return void kk.crash(GS.RENDER_RELOAD_SITE, new Error(`${(0,GS.renderReloadMessage)("webgpu",Gk,Ck)} and ${Qk}${ek}`))
      }
      const Jk = ik ? "webgpu" : "webgl1" === Tk ? "webgl1" : "webgl";
      if ("lost" === Gk && (0, xw.D)(), !ik) {
        if (Au.gaveUp(), !(0, ge.i)()) {
          (0, GS.countRenderLost)(Gk, Yk, fd);
          const ek = void 0 === Yk ? "" : ` (${Yk.message})`;
          return void kk.crash(GS.RENDER_RELOAD_SITE, new GS.GraphicsLostError(`${(0,GS.renderReloadMessage)(Jk,Gk,Ck)} and ${ge.e}${ek}`))
        }
        console.warn(`${wV} the GL render device's recovery gave up: the tab reloads once more onto the wasm client`)
      }(0, GS.reportRenderReload)(Jk, Ck, DV, {
        from: "game",
        cause: Gk,
        restoreLost: Vk,
        adapterRemembered: Kk,
        error: Yk,
        context: fd,
        session: iJ(kk.sunShadowsHeld()),
        hiddenRestores: pC.b.restored,
        hiddenKillRetry: dk,
        hiddenRestoreFallback: Xk === oX.Cd.LOST ? pC.b.fallback : null
      }), (0, xw.t)();
      const Pk = () => {
        ik && "lost" !== Gk ? PQ() : yu.reload(PQ, ik)
      };
      (0, uk.g)() ? (0, SC.e)().then(Pk): Pk()
    }

    function PQ() {
      (0, xw.t)(), yu.forget(), null === OY && null === NY || (0, bS.e)(), queueMicrotask((() => {
        gK(), (0, uk.g)() && cu.hold(!0), xQ()
      }))
    }

    function xQ() {
      const kk = () => {
        (0, SC.i)().then(ue.i)
      };
      (0, GS.flushCrashReports)(ue.c).then(kk, kk)
    }

    function cQ() {
      const kk = MV;
      null === kk || kk.isStopped || null === OV || LY || !kk.hasPendingCommands() || yQ(kk, !1, "budget")
    }

    function AQ(kk) {
      var ek;
      const Ck = OY;
      kk.persisted || null === Ck || (null === (ek = OV) || void 0 === ek ? void 0 : ek.conn) !== Ck.conn || OV.left || Ck.leave()
    }

    function yQ(kk, ek, Xk) {
      let Sk = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
        Tk = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "other";
      const wk = LY;
      LY = !0;
      try {
        const ik = kk.rings.net.cursor >= QV;
        ik && "all" !== Xk && !document.hidden && kJ("backlog", `a shown tab's net-in is ${kk.rings.net.cursor} bytes behind: one frame reads it all`);
        return function(kk, ek, Xk, Sk, Tk, wk) {
          var ik, Gk, Vk, Yk, dk;
          if (Zu) return !1;
          const uk = "animationFrame" === Tk && !wk,
            Kk = performance.now();
          if (KJ(kk, RQ), Zu || kk.isStopped) return !1;
          IQ() && UY("modelsIn");
          LK(), pY = performance.now();
          const Qk = pY;
          DY = null, EY = !1, (0, HC.N)(), null === (ik = wY) || void 0 === ik || ik.beforeFrame(), YT(pY, kk), (0, HC.H)(pY, lQ), jY = !0;
          const Pk = ek && sQ();
          var ck;
          null !== EV && null !== pC.b.beforeFrame(EV, pY, "game", Pk) && (null === (ck = qd) || void 0 === ck || ck(kk));
          let Ak;
          const yk = qY;
          qY = uk ? aY : ZY;
          try {
            Ak = kk.frame(pY, Pk, Xk)
          } finally {
            jY = !1, qY = yk
          }
          if (!Ak) return !1;
          const Uk = kk.lastFrameKind;
          null === (Gk = Wd) || void 0 === Gk || Gk.frame(kk, Uk, {
            enteredMs: Kk,
            coreStartMs: Qk,
            caller: Tk,
            netAll: Xk,
            nested: wk,
            skippedAnimationFrames: zY
          }), wk || (zY = 0);
          Dd.observe(null !== (Vk = null === (Yk = kk.lastHeader) || void 0 === Yk ? void 0 : Yk.chunksCancelled) && void 0 !== Vk ? Vk : 0);
          const Rk = (0, xC.b)(Uk);
          (function(kk) {
            null !== ai && ai.afterFrame(performance.now(), kk)
          })(Rk), null === (dk = Hd) || void 0 === dk || dk.frame(kk, pY), ek && (Ju = Rk);
          Rk && ((0, ve.e)(), (0, dC.c)(pY), bY = pY, iu.frame(pY), xu.end());
          !wk && (0, Bo.g)() && (0, Bo.o)(performance.now() - Qk, uk);
          if (null !== Id) try {
            Id.frameRan(kk, pY, performance.now(), Uk)
          } catch (pk) {
            KQ(pk)
          }
          "drawn" === Uk && EQ() && function() {
            for (const kk of [...Kw]) kk()
          }();
          kk.forEachNetOut(tQ);
          const lk = OV;
          null !== DY && (null === lk || void 0 === lk ? void 0 : lk.conn) === DY && WQ(lk, Xe.i);
          DQ(kk), Ku.watching && function(kk) {
            const ek = Ku.frame(uu, kk.headerWord(TX.ob.LoadSteps));
            if (null === ek) return;
            setTimeout((() => {
              OY === ek && uu !== ek && (0, Jk.A)()
            }), 0)
          }(kk);
          (function(kk) {
            const ek = 0 !== (kk.headerWord(TX.ob.LoadSteps) & TX.Cb.JoinPreload);
            ek !== FY && (FY = ek, (0, GS.setCrashAdPreload)(ek), (0, QS._)())
          })(kk), ek && (! function(kk) {
            var ek, Xk, Sk, Tk, wk, ik;
            if (null === OY || !sQ()) return;
            const Gk = kk.headerWord(TX.ob.LoadSteps);
            null === ou || uu === OY && !ou.frame(pY, 0 !== (Gk & TX.Eb.TerrainDrawn)) || (ou = null);
            null === Tu || uu === OY && !Tu.frame(pY) || (Tu = null);
            null !== (ek = wu) && void 0 !== ek && ek.frame(pY) && (wu = null);
            if (0 === (Gk & TX.Cb.PlayerBound)) return;
            const Vk = kk.lastHeader,
              Yk = !pd || 0 === (null === Vk || void 0 === Vk ? void 0 : Vk.renderPending);
            !Bd && Yk && (Bd = !0, performance.mark(uV));
            if (uu === OY) return;
            const dk = null !== (Xk = null === Vk || void 0 === Vk ? void 0 : Vk.firstView) && void 0 !== Xk ? Xk : oX.vb.NotYet;
            if (pd && dk === oX.vb.NotYet) return void(0, hS.k)();
            const uk = !0 === (null === (Sk = (0, ee.f)()) || void 0 === Sk ? void 0 : Sk.isSessionLive);
            if (Nd && (0, xw.L)()) {
              const kk = uk && !document.hidden && 0 !== (Gk & TX.Cb.ProgramsAlone);
              eu.frame(OY, performance.now(), kk)
            }
            if (Nd && (!uk || !Yk)) return;
            var Kk;
            uu = OY, xu.shown(), (0, Sw.b)().view(), pd && null !== Sd && (0, cT.f)(Sd.game, null !== (Kk = kk.firstViewTerrainCodes()) && void 0 !== Kk ? Kk : []);
            const Qk = OY;
            if (setTimeout((() => {
                if (OY === Qk) {
                  const kk = performance.now();
                  (0, hS.j)((() => {
                    OY === Qk && (0, Jk.w)(kk)
                  }))
                }
              }), 0), null === (Tk = PY) || void 0 === Tk || Tk.playable(), function() {
                clearTimeout(mV), mV = setTimeout((() => {
                  uQ() && PJ((kk => {
                    let {
                      prefetchWorldgenWorker: ek
                    } = kk;
                    ek()
                  }))
                }), lV)
              }(), sC(Qk, xJ), Nd) return void((0, xw.L)() && (0, Jk.P)(eu.ms));
            Nd = !0, (0, GS.countGlOpenBack)(), Gu.done(), iu.shown(), performance.mark(zw.b), null === (wk = Hd) || void 0 === wk || wk.view(), (0, Yo.n)("render") && Promise.all([Ck.e(106), Ck.e(67)]).then((() => Ck(8322))).then((kk => {
              let {
                renderDebugPlayable: ek
              } = kk;
              ek()
            }), (kk => {
              console.warn("The render debug topic didn't load", kk)
            }));
            const Pk = Math.round(performance.now()),
              ck = kk.readViewQueuedPrograms();
            null !== ck && (0, Jk.cb)("wasm_view_links", Pk, (0, xk.Ec)(ck));
            const Ak = null === Su || null === Cu ? 0 : Math.max(0, Cu - Su),
              yk = null === Su ? null : Math.max(0, Pk - Su),
              Uk = pd ? kk.readFirstViewWait(Ak, null !== yk && void 0 !== yk ? yk : 0) : null;
            null !== Uk && (0, Jk.ab)(Uk);
            pd && (0, AT.f)(kk);
            let Rk = null;
            if (pd && dk !== oX.vb.Drawn) {
              const ek = dk === oX.vb.HeldBackstop ? "held_draws" : "long",
                {
                  cause: Ck
                } = LQ(kk);
              if (console.warn(`${wV} playable at ${Pk} ms on the first view's ${ek} backstop, ${Ck}: it wasn't drawn whole in time`), Rk = {
                  backstop: ek,
                  cause: Ck
                }, (0, Jk.cb)("wasm_view_backstop", Pk, `${ek}:${Ck}`), "held_draws" === ek && (Tu = function(kk, ek) {
                  const Ck = Mi(kk);
                  return (0, Jk._)({
                    rows: Ck,
                    atView: !0
                  }), 1 === Ck.length && Ck[0].value.startsWith("held_n:") ? new ri(kk, ek) : null
                }((() => kk.takeHeldRows()), Pk)), "long" === ek) {
                var lk, pk;
                const ek = null !== (lk = null === (pk = Sd) || void 0 === pk ? void 0 : pk.game) && void 0 !== lk ? lk : "";
                ou = new rS.d((() => {
                  const {
                    cause: Ck,
                    census: Xk
                  } = LQ(kk);
                  (0, GS.reportFirstViewNoTerrain)(ek, Ck, Xk, function(kk) {
                    var ek, Ck, Xk, Sk, Tk, wk;
                    let ik = "closed";
                    !0 === (null === (ek = od) || void 0 === ek ? void 0 : ek.resume.isResuming()) ? ik = "held" : (null === (Ck = OV) || void 0 === Ck ? void 0 : Ck.ws.readyState) === WebSocket.OPEN && (ik = "open");
                    const Gk = performance.now(),
                      {
                        at: Vk,
                        lastMessageAt: Yk,
                        bytes: dk,
                        XG: uk
                      } = WY;
                    return {
                      connection: ik,
                      sinceServerMessageMs: null === Yk ? null : Gk - Yk,
                      chunks: kk.readFirstViewChunks(),
                      worldgen: null !== (Xk = null === (Sk = NV) || void 0 === Sk ? void 0 : Sk.state) && void 0 !== Xk ? Xk : "idle",
                      worldgenWaiting: null === NV ? 0 : NV.waiting,
                      pingSentId: kk.headerWord(TX.ob.PingSent),
                      pingIdAtJoin: uk,
                      pingAnswered: null !== (Tk = null === (wk = Id) || void 0 === wk ? void 0 : wk.lastAnsweredPing()) && void 0 !== Tk ? Tk : null,
                      wsBufferedBytes: null === OV ? null : OV.ws.bufferedAmount,
                      netOutDropped: tY,
                      bytesReceived: dk,
                      sinceJoinMs: null === Vk ? null : Gk - Vk
                    }
                  }(kk), DV), (0, Oe.r)("noTerrain")
                }))
              }
            } else console.info(`${wV} playable at ${Pk} ms${pd?"":" (no renderer)"}`);
            wu = ki({
              readCounts: kk => {
                var ek, Ck, Xk;
                return (null === (ek = OY) || void 0 === ek ? void 0 : ek.conn) === wd && null !== (Ck = null === (Xk = MV) || void 0 === Xk ? void 0 : Xk.readFillCounts(kk)) && void 0 !== Ck && Ck
              },
              readPosition: dQ,
              renderDistance: XJ
            }, Pk), null === (ik = Wd) || void 0 === ik || ik.playable({
              at: Pk,
              sinceBoundMs: yk,
              rendererBound: pd,
              shownBy: Rk
            }), setTimeout(Ld, 0), (0, CC.i)().catch((kk => {
              console.error(`${wV} item sprites didn't load, so item particles show the missing texture`, kk)
            })), tT.c.warm()
          }(kk), Rk && null !== OY && 0 !== (kk.headerWord(TX.ob.LoadSteps) & TX.Eb.MeshLanded) && (Qu = OY), (0, WT.m)(null !== OY && Qu === OY && uu !== OY), (0, WT.o)(null !== OY), (0, WT.p)(null !== OY && uu === OY));
          (0, zX.M)(kk, {
            worldgen: NV,
            mesh: eY
          }),
          function(kk) {
            kk.forEachEvent(uT);
            for (const ek of dT) try {
              (0, wT.e)(ek)
            } catch (pk) {
              if ((0, wX.i)(pk)) {
                kk.crashOn(zX.k, pk);
                break
              }
              console.error(`${GT} an input action listener threw`, pk)
            }
            dT.length = 0
          }(kk), Sk && (0, PC.b)();
          return !kk.isStopped
        }(kk, ek, "all" === Xk || ik, Sk, Tk, wk)
      } finally {
        LY = wk, wk || (fY = performance.now(), oK())
      }
    }

    function UQ(kk) {
      console.error(`${wV} a frame-start listener threw`, kk)
    }

    function RQ() {
      var kk, ek, Ck, Xk;
      null === (kk = GY) || void 0 === kk || kk.drain(pV, nV), null === (ek = KY) || void 0 === ek || ek.drain(pV), null === (Ck = QY) || void 0 === Ck || Ck.drain(performance.now()), jd(pV), null === (Xk = dY) || void 0 === Xk || Xk.drain()
    }

    function lQ(kk) {
      console.error(`${wV} a before-frame listener threw`, kk)
    }

    function pQ(kk) {
      var ek, Ck;
      const Xk = MV;
      if (null === Xk) return;
      if (aQ()) return void iu.shown();
      const Sk = iu.end(kk, performance.now());
      if (null === Sk) return;
      const {
        cause: Tk,
        census: wk,
        loadSteps: ik
      } = LQ(Xk), Gk = {
        cause: Tk,
        bound: 0 !== (ik & TX.Cb.PlayerBound),
        preload: 0 !== (ik & TX.Cb.JoinPreload),
        startupLoaded: sQ(),
        renderPending: null !== (ek = null === (Ck = Xk.lastHeader) || void 0 === Ck ? void 0 : Ck.renderPending) && void 0 !== ek ? ek : 0,
        wait: Xk.readFirstViewWait(0, 0),
        canvasEmpty: null !== sd && (0, MS.f)(sd.element, sd.canvas)
      };
      Gk.bound && null === Gk.wait && console.warn(`${wV} the first view's wait couldn't be read as the load ended: its report says lacked none`), (0, GS.reportFirstViewUnshown)(du, Sk, Gk, wk, DV), "hidden" !== kk && "pagehide" !== kk || (0, GS.flushCrashReports)(ue.c)
    }

    function nQ() {
      document.hidden ? (Pu = !0, eu.hidden(performance.now()), pQ(ZQ())) : iu.pageShown(performance.now())
    }

    function fQ() {
      pQ(document.hidden ? ZQ() : "pagehide")
    }

    function ZQ() {
      return (0, EX.e)(performance.now()) ? "ad" : "hidden"
    }

    function aQ() {
      var kk;
      return !0 === (null === (kk = MV) || void 0 === kk ? void 0 : kk.isStopped) || Zu || (0, xw.g)()
    }

    function qQ() {
      var kk, ek, Ck;
      return null !== (kk = null !== (ek = null === (Ck = Sd) || void 0 === Ck ? void 0 : Ck.game) && void 0 !== ek ? ek : BY) && void 0 !== kk ? kk : ""
    }

    function bQ() {
      Vu || (Vu = !0, Gu.start(performance.now(), document.hidden, sV && null !== MV ? "core_ready" : "boot") && (Yu = !0, document.addEventListener("visibilitychange", MQ), window.addEventListener("pagehide", jQ), Uu && (Gk.k.subscribe("leftPlayPage", (() => {
        rQ("left")
      })), Gk.k.subscribe("joinFailed", (() => {
        Gu.done()
      }))), (0, GS.warmCrashCounts)()))
    }

    function rQ(kk) {
      var ek, Ck;
      if (aQ() || "left" !== kk && Uu && !(0, DX.h)(window.location.pathname)) return void Gu.done();
      const Xk = performance.now(),
        Sk = Gu.end(kk, Xk);
      if (null === Sk) return;
      const Tk = null !== (ek = null === (Ck = (0, uk.e)()) || void 0 === Ck ? void 0 : Ck.endedAt) && void 0 !== ek ? ek : null,
        wk = (0, uk.g)() ? "showing" : null !== Tk && Tk >= Xk - Sk.waitedMs ? "shown" : "none";
      (0, GS.reportBootUnshown)(qQ(), Sk, {
        matchmaking: (0, kC.d)(),
        pack: (0, Pk.b)(),
        videoAd: wk
      }, DV), "hidden" !== kk && "pagehide" !== kk || (0, GS.flushCrashReports)(ue.c)
    }

    function MQ() {
      document.hidden ? rQ("hidden") : Gu.pageShown(performance.now())
    }

    function jQ() {
      rQ(document.hidden ? "hidden" : "pagehide")
    }

    function LQ(kk) {
      const ek = (0, ee.f)(),
        Ck = (0, ee.o)(),
        Xk = null === ek || null === Ck ? null : Ck.readDrawCensus(ek.api),
        Sk = kk.headerWord(TX.ob.LoadSteps);
      return {
        cause: (0, rS.m)(Sk, Xk),
        census: Xk,
        loadSteps: Sk
      }
    }
    const zQ = {
      PlaceWaitOut: "wasm_place_wait_out",
      PlacedLateNear: "wasm_placed_late_near",
      PlacedLateFar: "wasm_placed_late_far",
      WorldgenQueued: "wasm_worldgen_queued",
      WorldgenGenerated: "wasm_worldgen_generated",
      ChunkRequested: "wasm_chunk_requested",
      ChunkStored: "wasm_chunk_stored",
      MeshLanded: "wasm_mesh_landed",
      PlayerChunk: "wasm_player_chunk",
      TerrainDrawn: "wasm_terrain_drawn"
    };

    function hQ(kk) {
      return Object.entries(zQ).filter((ek => {
        let [Ck] = ek;
        return 0 !== (kk & TX.Eb[Ck])
      })).map((kk => {
        let [, ek] = kk;
        return ek
      }))
    }

    function DQ(kk) {
      var ek;
      if (Nd) return void
      function(kk) {
        var ek;
        const Ck = !0 === (null === (ek = Jd) || void 0 === ek ? void 0 : ek.activated) ? Jd.join : null,
          Xk = ku.take(kk.headerWord(TX.ob.LoadSteps), {
            activated: Ck,
            joining: NY,
            joined: null !== OY
          });
        if (0 === Xk) return;
        const Sk = performance.now();
        for (const Tk of hQ(Xk))(0, Jk.M)(Tk, Sk)
      }(kk);
      if (null === Cu && sQ() && (Cu = performance.now()), null === OY || 0 === (kk.headerWord(TX.ob.LoadSteps) & TX.Cb.PlayerBound) ? Su = null : Su ??= performance.now(), null === NY && null === OY) return;
      null === Cu || Xu || (Xu = !0, (0, Jk.cb)("wasm_startup_loaded", Cu));
      let Ck = 0;
      null !== OY ? Ck = -1 : !0 === (null === (ek = Jd) || void 0 === ek ? void 0 : ek.activated) && (Ck = ~TX.Eb.TerrainDrawn);
      const Xk = kk.headerWord(TX.ob.LoadSteps) & Ck & ~Fd;
      if (0 === Xk) return;
      Fd |= Xk;
      const Sk = performance.now();
      0 !== (Xk & TX.Eb.PlayerChunk) && (Gu.done(), iu.playerChunk(Sk, document.hidden), du = qQ(), (0, GS.warmCrashCounts)());
      for (const Tk of hQ(Xk))(0, Jk.cb)(Tk, Sk)
    }

    function EQ() {
      return pd && sQ()
    }

    function sQ() {
      return JY && IQ()
    }

    function IQ() {
      return null === GY || GY.startupDone
    }

    function tQ(kk, ek) {
      const Ck = OV;
      (null === Ck || void 0 === Ck ? void 0 : Ck.conn) === kk ? WQ(Ck, ek) : tY++
    }

    function WQ(kk, ek) {
      const {
        ws: Ck
      } = kk;
      return Ck.readyState === WebSocket.OPEN ? (Ck.send(ek), !0) : Ck.readyState === WebSocket.CONNECTING && kk.pendingBytes + ek.byteLength <= AV ? (kk.pending.push(ek.slice()), kk.pendingBytes += ek.byteLength, !0) : (tY++, !1)
    }

    function HQ() {
      return null !== OY && EQ()
    }

    function vQ() {
      var kk, ek, Ck, Xk, Sk, Tk, wk, ik, Gk, Vk, Yk, dk, uk, Kk, Qk, Jk, Pk, xk, ck, Ak;
      Zu = !0, cu.stop(), xu.end(), null === (kk = wu) || void 0 === kk || kk.stopped(), wu = null, (0, ii.endLookDebugTake)(), ai = null, zK(), (0, HC.K)().unlockPointer(), (0, HC.I)(null), null === (ek = iY) || void 0 === ek || ek(), iY = null, null === (Ck = (0, ee.o)()) || void 0 === Ck || Ck.followCursorAim(null), (0, PC.N)(), (0, ee.e)(), hV.stop(), null === (Xk = md) || void 0 === Xk || Xk(), md = null, null === (Sk = Od) || void 0 === Sk || Sk(), Od = null, null === (Tk = gd) || void 0 === Tk || Tk(), gd = null, (0, Sw.l)(), null === (wk = Id) || void 0 === wk || wk.stop(), Id = null, null === (ik = td) || void 0 === ik || ik.stop(), td = null, (0, DS.l)(null), null === (Gk = gV) || void 0 === Gk || Gk(), gV = null, null === (Vk = NV) || void 0 === Vk || Vk.stop(), NV = null, null === (Yk = eY) || void 0 === Yk || Yk.stop(), eY = null, null !== (dk = LV) && void 0 !== dk && null !== (uk = dk.textures) && void 0 !== uk && uk.assets && (0, NT.i)(null), null === (Kk = LV) || void 0 === Kk || Kk.stop(), LV = null, zV = null;
      const yk = CY;
      CY = null, yk && (yk.stop(), dJ(yk)), null === (Qk = KY) || void 0 === Qk || Qk.dispose(), KY = null, null === (Jk = QY) || void 0 === Jk || Jk.dispose(), QY = null, GY = null, null === (Pk = YY) || void 0 === Pk || Pk(), YY = null, null === (xk = TY) || void 0 === xk || xk(), TY = null, null !== MY && (clearTimeout(MY), MY = null), null === (ck = wY) || void 0 === ck || ck.stop(), wY = null, kK(), kw.b.release(), aK();
      const Uk = dY;
      dY = null;
      try {
        null === Uk || void 0 === Uk || Uk.dispose()
      } catch (Rk) {
        console.warn(`${wV} the sky's images didn't release`, Rk)
      }(0, HT.e)(null), null === (Ak = bV) || void 0 === Ak || Ak.pagePreviews().endSession(null === (0, Ee.l)())
    }

    function mQ(kk) {
      if (!(0, Vk.f)() || null !== Mu) return;
      let ek = null,
        Ck = null,
        Xk = !1,
        Sk = !1;
      const Tk = {
        cancel: () => {
          var kk;
          Xk = !0, Sk || (0, Sw.b)().releaseHeld(), null !== ek && (clearTimeout(ek), ek = null), null === (kk = Ck) || void 0 === kk || kk(), Ck = null, Mu === Tk && (Mu = null)
        }
      };
      Mu = Tk;
      let wk = performance.now();
      const ik = () => {
          ek = setTimeout(Gk, 500)
        },
        Gk = () => {
          var Gk, Yk;
          if (ek = null, Xk) return;
          const dk = (uk = function(kk) {
            var ek, Ck;
            const Xk = MV;
            return {
              on: (0, Vk.f)(),
              playPage: Uu,
              sessionLive: sV && null !== Xk && !Xk.isStopped && !Zu && !ru,
              inGame: null !== OY || null !== NY || null !== Jd,
              replay: kk,
              leaveShown: null !== cd || null !== od,
              socketOpen: null !== OV && !OV.left,
              leaveUnwalked: EY || LY || jY,
              previewsOpen: null !== bV && !bV.pagePreviews().canDropInstance(),
              previewsStopped: null !== (ek = null === (Ck = bV) || void 0 === Ck ? void 0 : Ck.pagePreviews().isStopped) && void 0 !== ek && ek,
              loaderCan: (0, se.c)()
            }
          }(kk())).on ? uk.playPage ? uk.sessionLive ? uk.inGame ? {
            reason: "inGame",
            wait: "never"
          } : uk.replay ? {
            reason: "replay",
            wait: "never"
          } : uk.leaveShown ? {
            reason: "leaveShown",
            wait: "never"
          } : uk.loaderCan ? uk.previewsStopped ? {
            reason: "previewsStopped",
            wait: "never"
          } : uk.socketOpen ? {
            reason: "socketOpen",
            wait: "poll"
          } : uk.leaveUnwalked ? {
            reason: "leaveUnwalked",
            wait: "poll"
          } : uk.previewsOpen ? {
            reason: "previewsOpen",
            wait: "previews"
          } : null : {
            reason: "loaderCannot",
            wait: "never"
          } : {
            reason: "noSession",
            wait: "never"
          } : {
            reason: "notPlayPage",
            wait: "never"
          } : {
            reason: "off",
            wait: "never"
          };
          var uk;
          if (null === dk) return Sk = !0, Tk.cancel(), void
          function() {
            var kk, ek, Ck, Xk, Sk, Tk, wk, ik;
            const Gk = MV;
            if (null === Gk) return;
            const Vk = performance.now();
            let Yk = null;
            try {
              Yk = (0, Ee.p)()
            } catch {
              Yk = null
            }
            const dk = null === Yk ? 0 : Yk.buffer.byteLength / 1048576;
            Gk.retire(), vQ(), null === (kk = bu) || void 0 === kk || kk(), bu = null;
            const uk = null === (ek = null === (Ck = bV) || void 0 === Ck ? void 0 : Ck.pagePreviews().dropInstance()) || void 0 === ek || ek;
            null === (Xk = qu) || void 0 === Xk || null === (Sk = Xk.__destroy_into_raw) || void 0 === Sk || Sk.call(Xk), qu = null, (0, BC.w)(null), MV = null, EV = null, pV = null, nV = null, pd = !1, bd = null, (0, cC.d)(null), nd = null, sd = null, PY = null, JY = !1, Hu.forgetInstance(), null === (Tk = bV) || void 0 === Tk || Tk.pageBuiltInAnimationPack().forgetInstance(), null === (wk = WC.wasmNetReady) || void 0 === wk || wk.call(WC, (() => 0)), delete window[tw], XY = null;
            const Kk = pu;
            pu = null, null !== Kk && aC.e.drop(Kk.surface);
            if (nu = null === Kk ? 0 : nC(Kk), null === (ik = lu) || void 0 === ik || ik.remove(), lu = null, !uk) return void NK("the previews kept the page's renderer as the core recycled");
            try {
              var Qk;
              null === (Qk = Yk) || void 0 === Qk || Qk.grow(0)
            } catch (Jk) {
              console.warn(`${wV} the old core's memory would not detach its views`, Jk)
            }
            if ((0, Ow.i)(), !(0, se.p)()) return void NK("the loader kept the core's instance as it recycled");
            Yk = null, sV = !1, WV = tV(), Zu = !1, ru = !0, ju++, hV.resume(), (0, xw.e)(), globalThis.__bloxdCoreRecycles = ju, console.info(`${wV} core recycled: ${dk.toFixed(1)} MiB wasm memory dropped in ${Math.round(performance.now()-Vk)} ms`)
          }();
          const Kk = null !== (Gk = null === (Yk = bV) || void 0 === Yk ? void 0 : Yk.pagePreviews()) && void 0 !== Gk ? Gk : null;
          if ("previews" !== dk.wait || null === Kk) return "poll" !== dk.wait || performance.now() - wk >= 15e3 ? (Tk.cancel(), void console.info(`${wV} core kept: ${dk.reason}`)) : void ik();
          Ck = Kk.onIdle((() => {
            Ck = null, Xk || (wk = performance.now(), ik())
          }))
        };
      (0, Vk.e)().then((kk => {
        if (!Xk) {
          if (null !== kk) return Tk.cancel(), void console.info(`${wV} core kept: ${kk}`);
          wk = performance.now(), ik()
        }
      }))
    }

    function OQ() {
      hV.freeSounds()
    }

    function gQ() {
      var kk;
      if (null === (kk = Mu) || void 0 === kk || kk.cancel(), !ru) return;
      ru = !1;
      const ek = performance.now();
      tu(au, (() => {})), WV.then((kk => {
        console.info(`${wV} core rebooted after recycle ${ju}: ${null===kk?"failed":"running"} in ${Math.round(performance.now()-ek)} ms`)
      }))
    }

    function NQ(kk, ek) {
      var Ck, Xk;
      const Sk = null !== (Ck = null === (Xk = CY) || void 0 === Xk ? void 0 : Xk.details()) && void 0 !== Ck ? Ck : {},
        Tk = kk.site === GV || kk.site === VV || kk.site === GS.RENDER_RELOAD_SITE || kk.site === YV ? kk.error instanceof WebAssembly.RuntimeError || kk.error instanceof QX.c : !(0, cX.L)(kk.error) && (0, zX.G)(kk);
      Tk && kk.error instanceof Error && (0, Ee.M)(kk.error);
      const wk = Tk || kk.site === zX.s ? (0, GS.readTrap)(kk.error) : null,
        ik = null !== wk && (0, GX.f)(wk.kind, wk.refusedBytes) ? wk.refusedBytes : 0,
        Gk = (0, oS.l)(),
        Vk = null === XY ? (0, ET.n)(function() {
          try {
            return (0, Ee.p)().buffer.byteLength
          } catch {
            return 0
          }
        }(), ik, Gk) : XY.ceilingMayRefuse(ik, Gk),
        Yk = ik > 0 && !Vk && BK() && !(0, xw.g)() ? (0, oS.n)() : void 0;
      var dk;
      if (vQ(), (0, xw.g)()) return yu.releaseNow(), console.warn(`${wV} the session stopped at ${kk.site} as the page reloads`, kk.error), void((0, cX.L)(kk.error) || (null === (dk = kk.header) || void 0 === dk ? void 0 : dk.lastError) === oX.bb.CoreBusy || (0, GS.reportStoppedCore)(kk, ek, wk, {
        memoryDetails: Sk,
        memoryStep: Yk
      }));
      (0, GS.showCrash)(kk, ek, wk, {
        memoryDetails: Sk,
        memoryStep: Yk
      })
    }

    function BQ(kk) {
      var ek, Ck;
      let {
        text: Xk,
        reload: Sk,
        stillBlocked: Tk
      } = kk;
      if (fu) return;
      fu = !0;
      const wk = FQ(Xk, !1);
      (0, GS.reportNoGraphicsScreen)(wk, "final"), Gu.done(), (0, QS.pb)(), null === (ek = cd) || void 0 === ek || ek.abort(), cd = null, kw.b.release();
      const ik = Uu ? null !== (Ck = Xk.cancel) && void 0 !== Ck ? Ck : "general:back" : null;
      !async function(kk, ek, Ck) {
        let Xk = kk;
        for (; await je(Xk) && ek;) {
          if (null === Ck || ZC(!1) || ZC(!0)) return void(0, ue.i)();
          Xk = FQ(Ck, !0)
        }
        Uu && (0, ue.e)("/")
      }({
        ...wk,
        cancel: ik
      }, Sk, null === Tk ? null : {
        ...Tk,
        cancel: ik
      })
    }

    function FQ(kk, ek) {
      if ("graphicsLost" !== kk.noGraphics || !(0, cX.Mb)((0, cX._b)())) return kk;
      return {
        ...(ek ? ne.n : ne.x)("noContext", (0, Rw.d)()),
        cancel: kk.cancel
      }
    }

    function kJ(kk, ek) {
      const Ck = performance.now();
      return !(Ck - sY[kk] < yV) && (sY[kk] = Ck, console.warn(`${wV} ${ek}`), !0)
    }

    function eJ(kk) {
      const {
        input: ek,
        net: Ck,
        worker: Xk
      } = kk.rings, Sk = kk.optionsDropped, Tk = ek.dropped + Sk + Ck.dropped + Xk.dropped + tY;
      Tk !== IY && kJ("dropped", `${Tk} records dropped so far (input ${ek.dropped}, options ${Sk}, net ${Ck.dropped}, worker ${Xk.dropped}, net-out ${tY})`) && (IY = Tk)
    }

    function CJ() {
      var kk, ek;
      const Ck = (0, KS.g)();
      if (null === Ck) return null;
      const Xk = (0, Xw.k)((0, qS.h)(Ck), (0, Sw.b)().distanceCeiling());
      return {
        ...Xk,
        horizontal: Math.min(Xk.horizontal, null !== (kk = null === (ek = CY) || void 0 === ek ? void 0 : ek.shedDistanceInUse()) && void 0 !== kk ? kk : 1 / 0)
      }
    }

    function XJ() {
      var kk;
      return !1 === (null === (kk = MV) || void 0 === kk ? void 0 : kk.isStopped) ? MV.addDistanceInUse() : null
    }

    function SJ(kk) {
      var ek;
      return (null === (ek = pu) || void 0 === ek ? void 0 : ek.surface) === kk
    }

    function oJ() {
      (0, yC.k)() && Xd()
    }
    const TJ = new WeakSet;

    function wJ(kk) {
      try {
        var ek, Ck;
        const Xk = (0, vC.e)(),
          {
            bufferWidth: Sk,
            bufferHeight: Tk
          } = (0, vC.g)(Xk);
        return {
          backend: NC.e[kk],
          device: (0, cS.e)(),
          reach: null === OY ? null : null !== (ek = null === (Ck = PY) || void 0 === Ck ? void 0 : Ck.reachInJoinedGame()) && void 0 !== ek ? ek : null,
          pixelN: Xk.n,
          pixels: Sk * Tk,
          samples: Ed
        }
      } catch (Xk) {
        return console.warn("Failed to read what the page draws for its GPU memory", Xk), null
      }
    }

    function iJ(kk) {
      var ek, Ck;
      return {
        samples: pd ? Ed : null,
        sunShadows: kk,
        renderDistance: null !== (ek = null === (Ck = CJ()) || void 0 === Ck ? void 0 : Ck.horizontal) && void 0 !== ek ? ek : null
      }
    }

    function GJ(kk) {
      BY = kk, (0, QS._)()
    }

    function VJ() {
      var kk, ek, Ck;
      const Xk = CJ();
      return {
        ...null === (kk = CY) || void 0 === kk ? void 0 : kk.pageKillSnapshot(),
        renderDistance: null !== (ek = null === Xk || void 0 === Xk ? void 0 : Xk.horizontal) && void 0 !== ek ? ek : null,
        renderDistanceVertical: null !== (Ck = null === Xk || void 0 === Xk ? void 0 : Xk.vertical) && void 0 !== Ck ? Ck : null,
        chunkCap: SY,
        budgetBasis: oY,
        renderBackend: (0, xw.R)(),
        adPreload: FY,
        ...(0, Sw.b)().snapshot(),
        ...ju > 0 && {
          coreRecycles: ju
        },
        ...(0, Bk.g)(),
        ...(0, Ww.e)(),
        ...(0, JS.e)(BY)
      }
    }

    function YJ() {
      var kk, ek, Ck, Xk;
      if (null === CY) return ru ? function() {
        const kk = new Ti.d(null, {
            storedChunks: () => 0,
            gpuBytes: () => nu,
            jsHeapBytes: Ti.l,
            jsHeapFloorBytes: (0, Ti.j)((0, AS.b)())
          }),
          ek = (0, Ee.J)() ? (0, Ee.p)().buffer.byteLength : 0;
        return kk.read(ek), {
          wasmMainMiB: Math.round(ek / 1048576 * 10) / 10,
          wasmWorkersMiB: 0,
          coreRecycles: ju,
          ...kk.snapshot(),
          renderBackend: (0, xw.R)(),
          dpr: window.devicePixelRatio
        }
      }() : {};
      const Sk = null !== (kk = null === (ek = sd) || void 0 === ek ? void 0 : ek.canvas) && void 0 !== kk ? kk : null;
      return {
        ...CY.pageKillSnapshot(),
        renderBackend: (0, xw.R)(),
        canvasW: null !== (Ck = null === Sk || void 0 === Sk ? void 0 : Sk.width) && void 0 !== Ck ? Ck : null,
        canvasH: null !== (Xk = null === Sk || void 0 === Sk ? void 0 : Sk.height) && void 0 !== Xk ? Xk : null,
        canvasMP: null === Sk ? null : Math.round(Sk.width * Sk.height / 1e5) / 10,
        dpr: window.devicePixelRatio,
        msaa: null === Sk ? null : Ed,
        ...ju > 0 && {
          coreRecycles: ju
        }
      }
    }

    function dJ(kk) {
      var ek;
      console.info(`${wV} wasm memory at the session's end`, kk.details());
      const Ck = navigator.deviceMemory;
      (0, ck.logClientMeasurement)("wasm_memory_end", function(kk, ek) {
        const {
          wasmMainMiB: Ck,
          wasmWorkersMiB: Xk,
          peakStoredChunks: Sk,
          footprintMiB: Tk,
          footprintBudgetMiB: wk,
          gpuMiB: ik,
          storedChunks: Gk
        } = kk, Vk = {
          wasmMainMiB: Ck,
          wasmWorkersMiB: Xk,
          peakStoredChunks: Sk,
          footprintMiB: Tk,
          footprintBudgetMiB: wk,
          gpuMiB: ik,
          storedChunks: Gk,
          ...(0, QS.K)(),
          playedS: (0, QS.t)(),
          musicOff: 0 === ek ? 1 : 0
        };
        return Object.fromEntries(Object.entries(Vk).filter((kk => "number" === typeof kk[1])))
      }(kk.pageKillSnapshot(), Ke.b.get("musicVolume")), {
        client: "wasm",
        renderBackend: null !== (ek = (0, xw.R)()) && void 0 !== ek ? ek : "none",
        os: (0, PS.getOperatingSystem)(),
        deviceMemory: String(null !== Ck && void 0 !== Ck ? Ck : "unreported")
      })
    }

    function uJ() {
      null !== CY && (CY.refreshStats(), dJ(CY))
    }

    function KJ(kk, ek) {
      if (!kk.isStopped) try {
        ek()
      } catch (Ck) {
        kk.crash(zX.w, Ck)
      }
    }

    function QJ() {
      return BV ??= Ck.e(99).then((() => Ck(56221))).catch((kk => {
        throw BV = null, kk
      })), BV
    }
    async function JJ() {
      const {
        createWorldgenWorker: kk,
        worldgenWorkerReady: ek
      } = await QJ();
      return await ek(), kk
    }

    function PJ(kk) {
      var ek;
      null === (ek = BV) || void 0 === ek || ek.then(kk, (() => {}))
    }
    const xJ = {
        joined: () => OY,
        halted: () => Zu
      },
      cJ = {
        count: 0
      };

    function AJ() {
      return performance.now() - Math.max(fY, ZY) >= UV
    }

    function yJ(kk) {
      const ek = document.hidden || rY ? "all" : "budget";
      rY = !0;
      const Ck = yQ(kk, !1, ek, !0, "starved");
      var Xk;
      Ck && (eJ(kk), null === (Xk = CY) || void 0 === Xk || Xk.afterFrame());
      return Ck
    }

    function UJ(kk) {
      kk.isStopped || 0 === kk.rings.net.cursor || AJ() && !yJ(kk) || kk.rings.net.cursor > 0 && performance.now() - ZY >= UV / 2 && function(kk) {
        MY ??= setTimeout((() => {
          MY = null, UJ(kk)
        }), UV)
      }(kk)
    }

    function RJ(kk, ek) {
      return async function(kk, ek, Ck) {
        let {
          stop: Xk,
          stillWanted: Sk,
          beforeReload: Tk
        } = Ck;
        const wk = await (0, xT.n)(kk, {
          stillWanted: Sk,
          beforeReload: async () => {
            Xk(), await Promise.all([(0, GS.flushCrashReports)(ue.c), null === Tk || void 0 === Tk ? void 0 : Tk()])
          },
          reload: ue.i
        });
        return wk || ek(), wk
      }(kk, ek, {
        ...arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        stop: vQ
      })
    }
    let lJ = !1;

    function pJ() {
      return lJ = !0, async function(kk, ek, Xk) {
        const {
          gamePackSource: Sk
        } = await Ck.e(161).then((() => Ck(45113)));
        await iQ.packStep(kk, ((Ck, Tk) => Ck.packForGame(kk, Sk(ek), Tk, Xk)), Xk)
      }(...arguments)
    }

    function nJ(kk) {
      ! function(kk, ek) {
        kk((kk => {
          null === kk || void 0 === kk || kk.subscribe((kk => {
            let {
              pack: Ck,
              gameSource: Xk
            } = kk;
            ek(null === Xk || null === Ck ? null : {
              pack: Ck,
              source: "" === Xk ? null : Xk
            })
          }))
        }))
      }(oQ, kk)
    }
    let fJ = !1,
      ZJ = null,
      aJ = !1,
      qJ = !1;

    function bJ() {
      var kk;
      fJ || (fJ = !0, Ze = (kk, ek) => (0, xe.x)(ce.e.get().getCurrentLanguageCode(), kk, ek), Iu("play", Ye), (0, Kk.n)(new HJ), ik.gameBridge.attach(Fk.e), hJ().catch((() => {})), (0, ee.q)((kk => {
        Ue(kk.setTextHost)
      })), kk = jJ, Ad.add(kk), function(kk) {
        for (const ek of AY) kk(ek);
        yY.add(kk)
      }((kk => {
        MJ(rJ[kk])
      })))
    }
    const rJ = {
      booted: Tk.k.INITIALISE_NOA,
      texturesIn: Tk.k.REGISTRATION,
      modelsIn: Tk.k.SETUP_LIFEFORMS
    };

    function MJ(kk) {
      Gk.k.Xd("matchmakeAndPlayStepCompleted", {
        step: kk,
        totalSubSteps: 1
      })
    }

    function jJ(kk) {
      if (!aJ) return;
      const {
        gameNameWithVariation: ek,
        lobbyName: Ck
      } = (0, Kk.c)();
      if (kk.code === Xk.e.serverUpdating.code && !(0, Kk.i)()) return (new HJ).leaveLive(), void zJ(ek, Ck);
      mk.c.leftGame(ek, kk.code), Gk.k.Xd("unwantedLeftGame", {
        reason: LJ(kk),
        requiresRefresh: kk.requiresRefresh,
        canReconnect: null !== kk.reconnect,
        automaticallyReconnect: kk.reconnecting,
        canPlayAgain: kk.canPlayAgain,
        gameNameWithVariation: ek,
        lobbyName: Ck,
        leaveCode: kk.code
      }), (new HJ).leaveLive()
    }

    function LJ(kk) {
      return null !== kk.reasonKey ? {
        translationKey: kk.reasonKey
      } : "gameOrPluginKick" === kk.name ? (0, Le.e)(kk.reason) : `You have disconnected from the server.\n${kk.reason}`
    }

    function zJ(kk, ek) {
      var Xk;
      Xk = (0, Yk.C)(kk, ek), Promise.resolve().then((() => Ck(2079))).then((kk => {
        let {
          navigatePreserveSearch: ek
        } = kk;
        ek(Xk)
      })).catch((kk => {
        console.warn("[bloxd-wasm-client] the page's router didn't navigate: loading the page instead", kk), (0, ue.e)(Xk)
      }))
    }

    function hJ() {
      return ZJ ??= Promise.all([Ck.e(102), Ck.e(104), Ck.e(103), Ck.e(105), Ck.e(101), Ck.e(122), Ck.e(347), Ck.e(348), Ck.e(312), Ck.e(111), Ck.e(335), Ck.e(124), Ck.e(307), Ck.e(126), Ck.e(65)]).then((() => Ck(45058))).then((kk => {
        try {
          kk.attachPlayGameSources()
        } catch (ek) {
          throw console.error("[bloxd-wasm-client] the play sources did not attach", ek),
            function(kk) {
              WV.then((ek => {
                null === ek || ek.isStopped || Zu ? console.warn(`${wV} the play sources threw as they attached, after the client stopped`, kk) : NQ({
                  site: YV,
                  error: kk,
                  header: null
                }, DV)
              }))
            }(ek), ek
        }
      }), (kk => {
        throw ZJ = null, new ee.c(kk)
      })), ZJ
    }

    function DJ() {
      const kk = (0, Ce.f)().catch((kk => {
        throw new ee.c(kk)
      }));
      return Promise.all([hJ(), kk]).then((() => {}))
    }
    async function EJ(kk, ek) {
      bJ(), lJ = !0, aJ = !0;
      let Ck = {
          place: kk.place,
          matchedAt: kk.matchedAt
        },
        wk = kk.place.gameNameWithVariation;
      const ik = (0, uk.g)();
      let Gk = null;
      const Vk = await mu({
        matchmake: async () => {
          let ek = Ck;
          if (Ck = null, null === ek) {
            const Ck = await kk.rematch();
            if (Ck.isError()) throw Gk = Ck.asError().forward(), new Error(Ck.asError().message);
            ek = {
              place: Ck.getValue(),
              matchedAt: performance.now()
            }
          }
          wk = ek.place.gameNameWithVariation, await (0, Pk.e)();
          return {
            target: await (0, oe.c)(kk.userContext, ek.place, TQ(), ik),
            matchedAt: ek.matchedAt,
            freshMs: oe.b
          }
        },
        pageReady: DJ,
        onFailure: (kk, ek) => {
          null === Gk && function(kk, ek) {
            Gu.done(), (0, GS.reportPageJoinFailure)(kk, DV, ek)
          }(kk, {
            sinceJoinStartMs: ek,
            game: wk
          })
        },
        rejoin: () => () => {},
        invalidateTrafficCode: () => kk.userContext.invalidateTrafficCode(),
        signal: ek
      });
      switch (Vk.kind) {
        case "joined":
          if (ik) {
            setTimeout((() => {
              sk.ready()
            }), 0);
            const {
              game: kk
            } = Vk;
            (0, uk.v)((() => {
              kk.endJoinAd() && ((0, Jk.I)(), sk.adEnded())
            }))
          }
          return qJ || (qJ = !0, Hk.f.setItem(tk.gc, Hk.f.getItem(tk.gc) + 1), (0, Wk.is99NightsCrazyGamesBundle)() && Hk.f.setItem(tk.dc, Hk.f.getItem(tk.dc) + 1)), aJ ? (MJ(Tk.k.CONNECT_TO_GAME_SERVER), MJ(Tk.k.SHADER_PACK), function() {
            var kk, ek;
            return null !== (kk = null === (ek = PY) || void 0 === ek ? void 0 : ek.runsInJoinedGame()) && void 0 !== kk && kk
          }() && (0, Ik.reportShaderPackSession)(kk.userContext, wk).catch((kk => {
            console.error("Failed to report the shader pack session", kk)
          })), function() {
            const kk = function() {
              var kk, ek;
              return null !== (kk = null === (ek = PY) || void 0 === ek ? void 0 : ek.couldntRunInJoinedGame()) && void 0 !== kk ? kk : null
            }();
            null !== kk && (0, Ik.reportShaderPackCouldntRun)(kk)
          }(), Sk.d.value(void 0)) : WJ("The server ended the game as it joined");
        case "failed":
          if (!Vk.reloading) {
            if (null !== Gk) return Gk;
            if ((Vk.error instanceof Xe.j || Vk.error instanceof Xe.d) && Vk.error.code === Xk.e.serverUpdating.code) {
              if (ek.aborted) return WJ("Left the game while it loaded");
              const {
                gameNameWithVariation: kk,
                lobbyName: Ck
              } = (0, Kk.c)();
              return zJ(kk, Ck), WJ("The server is updating")
            }
            return Vk.error instanceof de.e ? Sk.d.errorWithCode(Vk.error.messageKey, Tk.k.SHADER_PACK, {
              severity: "medium"
            }) : Sk.d.errorWithCode(function(kk) {
              if (kk instanceof Xe.t || kk instanceof Nk.e) return kk.message;
              if (sJ(kk)) return (0, ke.j)(kk.code, kk.serverText);
              return ke.e
            }(Vk.error), Tk.k.CONNECT_TO_GAME_SERVER, {
              error: IJ(Vk.error) ? Vk.error : void 0,
              severity: tJ(Vk.error),
              gameServerUnreachable: (0, Se.e)(Vk.error),
              joinFailure: (0, Se.i)(Vk.error),
              rematch: (0, Ok.e)(Vk.error),
              gameRefused: (0, gk.c)(Vk.error)
            })
          }
          return WJ("Reloading into the new build");
        case "stopped":
          return WJ("The game client stopped, and shows why");
        case "ik":
          return WJ("Left the game while it loaded")
      }
    }

    function sJ(kk) {
      return kk instanceof Xe.j || kk instanceof Xe.d && "attach" !== kk.stage
    }

    function IJ(kk) {
      return !(kk instanceof Xe.t) && !sJ(kk) && void 0 === (0, Se.e)(kk)
    }

    function tJ(kk) {
      return sJ(kk) ? kk instanceof Xe.d && (0, ke.h)(kk.code).requiresRefresh ? "medium" : "low" : IJ(kk) || kk instanceof Xe.t ? "medium" : "low"
    }

    function WJ(kk) {
      return Sk.d.errorWithCode(kk, Tk.k.CONNECT_TO_GAME_SERVER, {
        severity: "low",
        ik: !0
      })
    }
    class HJ {
      leave(kk) {
        if ((0, Bk.b)()) {
          var ek, Ck;
          if ((0, wk.b)()) return;
          (0, Qk.e)(!0 === (null === (ek = (0, Bk.l)()) || void 0 === ek || null === (Ck = ek.currentViewer) || void 0 === Ck ? void 0 : Ck.unsavedChanges), kk)
        } else this.leaveLive()
      }
      leaveLive() {
        var kk;
        lJ && (null === (kk = TQ()) || void 0 === kk || kk.endGamePack());
        if (!aJ) return;
        aJ = !1, (0, vk.f)();
        try {
          var ek;
          null === (ek = (0, ee.o)()) || void 0 === ek || ek.clearWasmCameraScreen()
        } catch (Xk) {
          console.error("[bloxd-wasm-client] the camera screen didn't clear", Xk)
        }
        const {
          gameNameWithVariation: Ck
        } = (0, Kk.c)();
        try {
          YK((0, Vk.f)())
        } finally {
          (0, Kk.p)({
            websocketUrl: null
          }), Gk.k.Xd("leaveGame", {
            gameNameWithVariation: Ck
          }), (0, dk._)(), mQ(Bk.b)
        }
      }
      isReplay() {
        return (0, Bk.b)()
      }
    }
  },
  44929: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => Sk,
      f: () => Xk,
      g: () => ik,
      i: () => wk
    });
    const Xk = 12e4,
      Sk = 3e4,
      Tk = {
        hidden: () => "undefined" !== typeof document && document.hidden,
        listen: kk => "undefined" === typeof document ? () => {} : (document.addEventListener("visibilitychange", kk), () => {
          document.removeEventListener("visibilitychange", kk)
        })
      };

    function wk(kk) {
      return `it sent no start within ${Math.round(kk)} ms`
    }
    class ik {
      constructor(kk, ek) {
        let Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => performance.now(),
          Xk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Tk;
        this.timeoutMs = kk, this.onTimeout = ek, this.now = Ck, this.visibility = Xk, this.timer = null, this.counted = 0, this.step = null, this.unlisten = void 0, this.unlisten = Xk.listen((() => {
          this.onVisibility()
        })), Xk.hidden() || this.next()
      }
      cancel() {
        this.pause(), this.unlisten()
      }
      onVisibility() {
        this.visibility.hidden() ? (this.counted += this.credit(), this.pause()) : null === this.timer && this.next()
      }
      credit() {
        const kk = this.step;
        return null === kk ? 0 : Math.min(this.now() - kk.at, kk.ms)
      }
      pause() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null), this.step = null
      }
      next() {
        const kk = this.timeoutMs - this.counted;
        if (kk <= 0) return void this.arm(1e3, (() => {
          this.cancel(), this.onTimeout(this.counted)
        }));
        const ek = Math.min(kk, 5e3);
        this.step = {
          at: this.now(),
          ms: ek
        }, this.arm(ek, (() => {
          this.counted += this.credit(), this.step = null, this.next()
        }))
      }
      arm(kk, ek) {
        this.timer = setTimeout((() => {
          this.timer = null, ek()
        }), kk)
      }
    }
  },
  39878: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => Sk
    });
    var Xk = Ck(900);

    function Sk(kk) {
      return [Math.max(Xk.k.maxChunkHorizAddDistance, kk[0]), Math.max(Xk.k.maxChunkVertAddDistance, kk[1])]
    }
  },
  10393: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => Gk,
      i: () => Sk,
      j: () => Tk,
      m: () => wk,
      q: () => ik
    });
    const Xk = "cf-";

    function Sk(kk) {
      return `${Xk}${kk}`
    }

    function Tk(kk) {
      return kk.slice(Xk.length)
    }

    function wk(kk) {
      return kk.startsWith(Sk("game-server-"))
    }

    function ik(kk) {
      return /^game-server-[a-z0-9-]+\.bloxd\.io$/i.test(kk)
    }
    const Gk = "ipv6_unsupported"
  },
  44829: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => Xk
    });
    const Xk = {
      roomsPerServerMax: 30,
      timeForPlayerToConnect: 3e4,
      seatReservationSeconds: 15,
      healthWindowMs: 3e5,
      minAttemptsForRoomHealthWindow: 6,
      minAttemptsForServerHealthWindow: 20,
      minAttemptsForEmptyServerHealthWindow: 6,
      playerTimeoutThreshold: .8,
      gameServerMatchmakingHeartbeatInterval: 2e3,
      gameServerMatchmakingAnalyticsHeartbeatInterval: 1e4,
      SetRoomsHeartbeatBackoffMultiplier: 1.5,
      SetRoomsHeartbeatMaxInterval: 1e4,
      AnalyticsHeartbeatBackoffMultiplier: 1.2,
      AnalyticsHeartbeatMaxInterval: 3e4,
      defaultSubtractionFromMaxPlayersForSoftCap: 2,
      saveExpectedPlayersEvery: 1e4,
      unregisterFrozenGameServersIntervalMs: 1e3,
      gameServerFrozenThresholdMs: 3e4,
      matchmakingSkipsDrainingLobbies: !0,
      minNotDrainingShareToSkipDrainingLobbies: .5,
      drainingSessionLobbyFillMs: 3e5
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);