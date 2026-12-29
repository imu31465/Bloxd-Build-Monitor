export const id = 44;
export const ids = [44];
export const modules = {
  66197: (kk, ek, Ck) => {
    Ck.r(ek), Ck.d(ek, {
      EXTRA_LINES_JOINS: () => ye,
      FIRST_SUMMARIES_FOR_MS: () => Je,
      FIRST_SUMMARY_MS: () => Qe,
      FrameDebugLog: () => fe,
      JOIN_EXTRA_LINES: () => Ae,
      OUTLIER_BURST: () => xe,
      OUTLIER_MS: () => Pe,
      OUTLIER_REFILL_MS: () => ce,
      SUMMARY_MS: () => Ke,
      startFrameDebug: () => ae
    });
    var Xk = Ck(8612),
      Sk = Ck(8607),
      Tk = Ck(13772),
      wk = Ck(2417),
      ik = Ck(8391),
      Gk = Ck(1386),
      Vk = Ck(1369),
      Yk = Ck(1722),
      dk = Ck(1714),
      uk = Ck(26),
      Kk = Ck(45049);
    class Qk {
      constructor(kk) {
        this.log = kk, this.unread = new Set
      }
      freeze(kk, ek) {
        for (const Sk of function(kk, ek) {
            const Ck = (0, Yk.f)(kk),
              Xk = [`loaf split: render start ${kk.renderStart>0?`${Math.round(kk.renderStart-kk.startTime)} ms`:"none"}, first UI event ${null===Ck?"none":`${Ck} ms`}, scripts (start ms type)`];
            for (const Sk of (0, Yk.s)(kk, ek, 40)) {
              const kk = `${Xk[Xk.length-1]}, ${Sk}`;
              kk.length <= 340 ? Xk[Xk.length - 1] = kk : Xk.push(`loaf split: ${Sk}`)
            }
            return Xk
          }(kk, ek)) this.log(Sk);
        const Ck = `loaf press (frame at ${Math.round(kk.startTime)} ms)`,
          Xk = new Yk.b(kk, (kk => {
            this.unread.delete(Xk), kk.slice(0, 6).forEach((kk => {
              this.log(`${Ck}: ${kk}`)
            })), 0 === kk.length ? this.log(`${Ck}: none reported yet`) : kk.length > 6 && this.log(`${Ck}: ${kk.length-6} more`)
          }));
        this.unread.add(Xk)
      }
      hide() {
        for (const kk of this.unread) kk.read()
      }
    }
    const Jk = 9e4;

    function Pk(kk) {
      requestAnimationFrame((() => {
        setTimeout(kk, 0)
      }))
    }

    function xk(kk) {
      return performance.getEntriesByName(kk, "mark").map((kk => kk.startTime))
    }

    function ck(kk) {
      return function(kk) {
        if (kk.length <= 70) return kk;
        const ek = Math.floor(33.5);
        return `${kk.slice(0,ek)}...${kk.slice(kk.length-(67-ek))}`
      }(kk.replace(/^https?:\/\//, ""))
    }

    function Ak(kk) {
      return {
        source: (0, dk.q)(kk.sourceURL, 1 / 0),
        invoker: (0, dk.i)(kk.invoker, kk.invokerType, 1 / 0)
      }
    }

    function yk(kk) {
      const {
        source: ek,
        invoker: Ck
      } = Ak(kk), Xk = [kk.invokerType || "-"];
      Ck !== ek && Xk.push(ck(Ck)), Xk.push(`src ${""===ek?"-":ck(ek)}`), kk.sourceCharPosition >= 0 && Xk.push(`@${kk.sourceCharPosition}`);
      const Sk = (0, dk.f)(kk.sourceFunctionName).slice(0, 70);
      return "" !== Sk && Xk.push(`fn ${Sk}`), Xk.join(" ")
    }

    function Uk(kk) {
      const {
        source: ek,
        invoker: Ck
      } = Ak(kk);
      return [kk.invokerType, Ck, ek, kk.sourceFunctionName, kk.sourceCharPosition].join("\n")
    }

    function Rk(kk, ek) {
      const Ck = ek.startTime + ek.duration;
      return Ck > kk.joinMs && Ck <= kk.untilMs && (null === kk.endedAtMs || ek.startTime <= kk.endedAtMs)
    }
    class lk {
      constructor(kk) {
        var ek, Ck;
        this.deps = kk, this.window = null, this.cutWindow = null, this.loggedWindow = null, this.lastOpenedJoinMs = -1, this.framesLogged = 0, this.droppedFrames = 0, this.freezes = void 0, this.marks = void 0, this.afterNextFrame = void 0, this.timedOut = () => {
          const kk = this.window;
          if (null === kk) return;
          kk.endedAtMs = performance.now();
          const ek = () => {
            this.window === kk && this.close()
          };
          kk.timer = setTimeout(ek, 15e3), this.afterNextFrame(ek)
        }, this.marks = null !== (ek = kk.marks) && void 0 !== ek ? ek : xk, this.afterNextFrame = null !== (Ck = kk.afterNextFrame) && void 0 !== Ck ? Ck : Pk, this.freezes = new Qk(kk.log)
      }
      onEntry(kk) {
        const ek = kk.startTime + kk.duration,
          Ck = this.window,
          Xk = this.cutWindow,
          Sk = this.loggedWindow;
        if (null !== Xk && Rk(Xk, kk) ? this.addToWindow(Xk, kk) : null !== Ck && Rk(Ck, kk) ? this.addToWindow(Ck, kk) : null !== Sk && Rk(Sk, kk) && Sk.lateFrames < 3 && (Sk.lateFrames++, this.logLateFrame(Sk, kk)), Math.max(kk.blockingDuration, (0, dk.m)(kk)) < 1e3) return;
        const Tk = this.marks(Kk.d)[0];
        void 0 === Tk || ek <= Tk || (this.framesLogged >= 10 ? this.droppedFrames++ : (this.framesLogged++, this.logLongFrame(kk)))
      }
      get dropped() {
        return this.droppedFrames
      }
      joined(kk) {
        var ek;
        const Ck = null !== (ek = this.marks(Kk.d).at(-1)) && void 0 !== ek ? ek : kk;
        if (Ck === this.lastOpenedJoinMs) return;
        const Xk = this.window;
        this.open(Ck, kk, !1), null !== Xk && (clearTimeout(Xk.timer), Xk.untilMs = Ck, this.cutWindow = Xk, this.deps.drain(), this.cutWindow = null, this.logWindow(Xk, "cut by join"))
      }
      playable(kk) {
        const ek = this.window;
        if (null === ek || null !== ek.firstView || null !== ek.endedAtMs) return;
        const Ck = this.marks(Kk.b).at(-1);
        this.setFirstView(ek, void 0 !== Ck && Ck > ek.joinMs ? {
          atMs: Ck,
          anchor: "mark"
        } : {
          atMs: kk,
          anchor: "playable event"
        }, kk)
      }
      lateStart(kk) {
        const ek = this.marks(Kk.d).at(-1);
        if (void 0 === ek || ek === this.lastOpenedJoinMs || kk - ek >= Jk) return;
        const Ck = this.open(ek, kk, !0),
          Xk = this.marks(Kk.b).at(-1);
        void 0 !== Xk && Xk > ek && this.setFirstView(Ck, {
          atMs: Xk,
          anchor: "mark"
        }, kk)
      }
      hide() {
        const kk = this.window;
        null === kk || kk.hiddenLogged || (kk.hiddenLogged = !0, this.deps.drain(), this.logWindow(kk, "so far, tab hidden")), this.freezes.hide()
      }
      open(kk, ek, Ck) {
        this.lastOpenedJoinMs = kk;
        const Xk = {
          joinMs: kk,
          lateStart: Ck,
          firstView: null,
          frames: 0,
          durationMs: 0,
          blockingMs: 0,
          scriptMs: 0,
          keys: new Map,
          otherMs: 0,
          timer: setTimeout(this.timedOut, Math.max(0, kk + Jk - ek)),
          hiddenLogged: !1,
          endedAtMs: null,
          untilMs: 1 / 0,
          lateFrames: 0
        };
        return this.window = Xk, Xk
      }
      setFirstView(kk, ek, Ck) {
        kk.firstView = ek, clearTimeout(kk.timer);
        const Xk = Math.min(ek.atMs + 2e4, kk.joinMs + Jk);
        kk.timer = setTimeout(this.timedOut, Math.max(0, Xk - Ck))
      }
      addToWindow(kk, ek) {
        kk.frames++, kk.durationMs += ek.duration, kk.blockingMs += ek.blockingDuration, kk.scriptMs += (0, dk.m)(ek);
        for (const Ck of ek.scripts) {
          const ek = Uk(Ck),
            Xk = kk.keys.get(ek);
          void 0 !== Xk ? (Xk.ms += Ck.duration, Xk.count++) : kk.keys.size < 64 ? kk.keys.set(ek, {
            ms: Ck.duration,
            count: 1,
            names: yk(Ck)
          }) : kk.otherMs += Ck.duration
        }
      }
      close() {
        this.deps.drain();
        const kk = this.window;
        null !== kk && (this.window = null, clearTimeout(kk.timer), this.logWindow(kk, null), this.loggedWindow = kk)
      }
      logLateFrame(kk, ek) {
        this.deps.log(`join late frame (window from ${Math.round(kk.joinMs)} ms): ${Math.round(ek.duration)} ms at ${Math.round(ek.startTime)} ms, blocking ${Math.round(ek.blockingDuration)}, script ${Math.round((0,dk.m)(ek))}`);
        const Ck = (0, Yk.o)(ek.scripts)[0];
        void 0 !== Ck && this.deps.log(`join late s1 ${Math.round(Ck.duration)} ms ${yk(Ck)}`)
      }
      logWindow(kk, ek) {
        var Ck;
        const Xk = null !== (Ck = kk.endedAtMs) && void 0 !== Ck ? Ck : performance.now(),
          Sk = [null === kk.firstView ? "no first view yet" : `first view +${((kk.firstView.atMs-kk.joinMs)/1e3).toFixed(1)} s (${kk.firstView.anchor})`, `window ${((Xk-kk.joinMs)/1e3).toFixed(1)} s`, `${kk.frames} frames ${Math.round(kk.durationMs)} ms, blocking ${Math.round(kk.blockingMs)}, script ${Math.round(kk.scriptMs)}`, `keys ${kk.keys.size} (other ${Math.round(kk.otherMs)} ms)`];
        null !== ek && Sk.push(ek), this.deps.log(`join loafs${kk.lateStart?" (late start)":""}: ${Sk.join(", ")}`);
        [...kk.keys.values()].sort(((kk, ek) => ek.ms - kk.ms)).slice(0, 5).forEach(((kk, ek) => {
          this.deps.log(`join s${ek+1} ${Math.round(kk.ms)} ms x${kk.count} ${kk.names}`)
        }))
      }
      logLongFrame(kk) {
        const ek = kk.startTime + kk.duration,
          Ck = kk.renderStart > 0 ? ek - kk.renderStart : 0,
          Xk = kk.styleAndLayoutStart > 0 ? ek - kk.styleAndLayoutStart : 0;
        this.deps.log(`loaf ${Math.round(kk.duration)} ms at ${Math.round(kk.startTime)} ms: blocking ${Math.round(kk.blockingDuration)}, script ${Math.round((0,dk.m)(kk))}, render ${Math.round(Ck)}, style/layout ${Math.round(Xk)}, ${kk.scripts.length} scripts, menus ${this.deps.openMenus()}`);
        (0, Yk.o)(kk.scripts).slice(0, 3).forEach(((kk, ek) => {
          this.deps.log(`loaf s${ek+1} ${Math.round(kk.duration)} ms forced ${Math.round(kk.forcedStyleAndLayoutDuration)} ${yk(kk)}`)
        })), (0, Yk.g)(kk) && this.freezes.freeze(kk, 3)
      }
    }
    var pk = Ck(1727);
    class nk {
      constructor() {
        this.kind = void 0, this.entries = new Float64Array(256), this.next = 0, this.size = 0, this.loafObserver = void 0, this.listener = null, this.onLongFrame = kk => {
          var ek;
          const Ck = kk;
          this.add(Ck.startTime, Ck.duration, Ck.blockingDuration, (0, dk.m)(Ck)), null === (ek = this.listener) || void 0 === ek || ek.call(this, Ck)
        }, this.onLongTask = kk => {
          this.add(kk.startTime, kk.duration, 0, 0)
        }, this.loafObserver = (0, pk.d)("long-animation-frame", this.onLongFrame), null !== this.loafObserver ? this.kind = "loaf" : this.kind = null !== (0, pk.d)("longtask", this.onLongTask) ? "longtask" : null
      }
      listen(kk) {
        this.listener = kk
      }
      drain() {
        var kk;
        null === (kk = this.loafObserver) || void 0 === kk || kk.takeRecords().forEach(this.onLongFrame)
      }
      add(kk, ek, Ck, Xk) {
        this.entries.set([kk, ek, Ck, Xk], 4 * this.next), this.next = (this.next + 1) % 64, this.size = Math.min(this.size + 1, 64)
      }
      describe(kk, ek) {
        if (null === this.kind) return "long tasks n/a";
        let Ck = 0,
          Xk = 0,
          Sk = 0,
          Tk = 0;
        for (let ik = 0; ik < this.size; ik++) {
          const wk = 4 * ik,
            Gk = this.entries[wk] + this.entries[wk + 1];
          Gk > kk && Gk <= ek + 2 && (Ck++, Xk += this.entries[wk + 1], Sk += this.entries[wk + 2], Tk += this.entries[wk + 3])
        }
        const wk = "loaf" === this.kind && Ck > 0 ? ` (blocking ${Sk.toFixed(0)}, script ${Tk.toFixed(0)})` : "";
        return `${Ck} ${this.kind} ${Xk.toFixed(0)} ms${wk}`
      }
    }
    var fk = Ck(2756),
      Zk = Ck(6931),
      ak = Ck(2945);
    const qk = ["cube", "model", "sprite"],
      bk = 5e3;

    function rk(kk) {
      return qk.map((ek => {
        const Ck = kk.filter((kk => kk.kind === ek)).length;
        return `${ek} ${Ck}`
      })).join(", ")
    }
    class Mk {
      constructor() {
        this.icons = [], this.doneMs = new Map
      }
      see(kk, ek) {
        if (null === kk || 0 === kk.length) return null;
        this.icons = kk;
        for (const Xk of qk) {
          const Ck = kk.filter((kk => kk.kind === Xk));
          Ck.every((kk => {
            let {
              drawn: ek
            } = kk;
            return ek
          })) ? Ck.length > 0 && !this.doneMs.has(Xk) && this.doneMs.set(Xk, ek) : this.doneMs.delete(Xk)
        }
        if (this.blank().length > 0) return null;
        const Ck = [...this.doneMs].map((kk => {
          let [ek, Ck] = kk;
          return `${ek} ${Math.round(Ck)} ms`
        }));
        return `creative list open to all ${kk.length} visible icons drawn: ${Math.round(ek)} ms (${rk(kk)}; last ${Ck.join(", ")})`
      }
      closed(kk) {
        const ek = this.blank();
        return 0 === ek.length ? null : `creative list closed after ${Math.round(kk)} ms, ${ek.length} of ${this.icons.length} visible icons not drawn (${rk(ek)})`
      }
      blank() {
        return this.icons.filter((kk => {
          let {
            drawn: ek
          } = kk;
          return !ek
        }))
      }
    }
    const jk = new Map;

    function Lk(kk) {
      if (void 0 === jk.get(kk)) {
        jk.set(kk, kk.startsWith("data:"));
        const ek = new Image,
          Ck = () => {
            jk.set(kk, !0)
          };
        ek.onload = Ck, ek.onerror = Ck, ek.src = kk
      }
      return !0 === jk.get(kk)
    }

    function zk(kk, ek, Ck) {
      const Xk = new Mk;
      let Sk = !1;
      const Tk = () => {
        const ik = performance.now() - ek;
        if (!Ck()) {
          const kk = Xk.closed(ik);
          return void(null !== kk && (0, wk.i)("frame", kk))
        }
        const Gk = function(kk) {
          const ek = document.querySelector(".CreativeItemSlots");
          if (null === ek || !(0, ak.c)(ek)) return null;
          const Ck = ek.getBoundingClientRect(),
            Xk = fk.gameBridge.latest("inventory").player.length,
            Sk = [];
          for (const Gk of ek.querySelectorAll(".LazyLoadedItemWrapper")) {
            var Tk, wk, ik;
            const {
              top: ek,
              bottom: Vk,
              height: Yk
            } = Gk.getBoundingClientRect();
            if (0 === Yk || Vk <= Ck.top || ek >= Ck.bottom) continue;
            const dk = Gk.querySelector("[data-inven-idx]");
            if (null === dk) return null;
            const uk = fk.gameBridge.lookup("itemIcon", null !== (Tk = (0, Zk.g)(kk[Number(dk.dataset.invenIdx) - Xk])) && void 0 !== Tk ? Tk : ""),
              Kk = null !== (wk = null === (ik = dk.querySelector(".DrawnBlockIcon")) || void 0 === ik ? void 0 : ik.style.backgroundImage) && void 0 !== wk ? wk : "";
            "drawnBlock" === uk.kind ? Sk.push({
              kind: "cube",
              drawn: "" !== Kk
            }) : "model" === uk.kind ? Sk.push({
              kind: "model",
              drawn: "" !== Kk && !Kk.includes(uk.url)
            }) : Sk.push({
              kind: "sprite",
              drawn: Lk(uk.url)
            })
          }
          return Sk
        }(kk.creativeItemIds());
        Sk ||= null !== Gk;
        const Vk = Xk.see(Gk, ik);
        null !== Vk ? (0, wk.i)("frame", Vk) : (Sk || ik < bk) && requestAnimationFrame(Tk)
      };
      Tk()
    }
    let hk = !1;
    var Dk = Ck(44972);
    const Ek = 1e4;

    function sk(kk) {
      return Math.round(kk).toString()
    }

    function Ik(kk, ek) {
      return kk < 0 ? "not yet" : kk < ek ? "before the join" : `+${((kk-ek)/1e3).toFixed(1)} s`
    }
    let tk = !1,
      Wk = null;

    function Hk(kk, ek, Ck) {
      (0, wk.i)("frame", function(kk, ek, Ck, Xk, Sk) {
        const Tk = Ck.textureMs - ek.textureMs,
          wk = Ck.rasterMs - ek.rasterMs,
          ik = Ck.encodeMs - ek.encodeMs,
          Gk = Ck.modelMs - ek.modelMs,
          Vk = Ck.pageDraws - ek.pageDraws,
          Yk = Ck.modelPageDraws - ek.modelPageDraws;
        return `icons ${kk} (${Ik(Sk,Xk)}): page ${Vk+Yk} drawn (models ${Yk}), ${sk(Tk+wk+ik+Gk)} ms main thread (textures ${sk(Tk)}, raster ${sk(wk)}, encode ${sk(ik)}, models ${sk(Gk)}), longest piece ${sk(Ck.maxMs)} ms; worker ${Ck.workerDraws-ek.workerDraws} drawn, asked ${Ik(Ck.workerAskedMs,Xk)}, started ${Ik(Ck.workerStartedMs,Xk)}`
      }(kk, ek, (0, Dk.c)(), Ck, performance.now()))
    }
    var vk = Ck(13763),
      mk = Ck(43027);
    const Ok = 250,
      gk = 40,
      Nk = 240,
      Bk = "ChatInput";
    let Fk = !1;

    function ke(kk) {
      let ek = 0;
      return Ck => {
        ek >= kk || (ek++, (0, wk.i)("frame", `${Ck}${ek===kk?" (last of these lines)":""}`))
      }
    }

    function ee() {
      if (Fk) return;
      Fk = !0;
      const kk = ke(gk),
        ek = ke(gk),
        Ck = ke(Nk);
      let Xk = 0,
        Sk = !1,
        wk = 0,
        ik = 0,
        Gk = 0,
        Vk = 0,
        Yk = null;

      function dk() {
        null !== Yk && (clearTimeout(Yk), Yk = null), 0 !== Gk && (Ck(`chat keys ${Gk} in ${(0,Tk.c)(performance.now()-Vk)} ms from ${(0,Tk.c)(Vk)} ms`), Gk = 0, ik++)
      }

      function uk() {
        let ek = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        Xk = performance.now(), Sk = !1, wk = 0, ik = 0, kk(`chat ${ek?"already open":"opened"} at ${(0,Tk.c)(Xk)} ms`)
      }(0, mk.k)((() => {
        (0, mk.d)() ? uk(): function() {
          dk();
          const kk = performance.now();
          ek(`chat closed (${Sk?"sent":"not sent"}) at ${(0,Tk.c)(kk)} ms: open ${(0,Tk.c)(kk-Xk)} ms, ${wk} keys in ${ik} batches`)
        }()
      })), (0, mk.m)((() => {
        (0, mk.d)() && (Sk = !0)
      })), document.addEventListener("input", (kk => {
        (0, mk.d)() && kk.target instanceof HTMLElement && kk.target.classList.contains(Bk) && (wk++, 0 === Gk && (Vk = performance.now(), Yk = setTimeout(dk, Ok)), Gk++)
      }), {
        capture: !0,
        passive: !0
      }), (0, mk.d)() && uk(!0)
    }
    var Ce = Ck(44960),
      Xe = Ck(54933);
    class Se {
      constructor() {
        this.source = null, this.now = {
          chunksReceived: -1,
          chunksCancelled: -1,
          chunksStored: -1,
          jobsSent: -1,
          jobsDone: -1,
          jobsInFlight: -1,
          workersLive: -1,
          workersRetired: -1
        }, this.before = {
          chunksReceived: -1,
          chunksCancelled: -1,
          chunksStored: -1,
          jobsSent: -1,
          jobsDone: -1,
          jobsInFlight: -1,
          workersLive: -1,
          workersRetired: -1
        }, this.lastMs = 0, this.hidden = new Ce.c, this.hiddenBefore = {
          changes: 0,
          hiddenMs: 0
        }
      }
      setSource(kk) {
        this.source = kk
      }
      start(kk) {
        this.before = {
          chunksReceived: -1,
          chunksCancelled: -1,
          chunksStored: -1,
          jobsSent: -1,
          jobsDone: -1,
          jobsInFlight: -1,
          workersLive: -1,
          workersRetired: -1
        }, this.lastMs = kk
      }
      take(kk) {
        var ek;
        const Ck = [];
        if (!0 === (null === (ek = this.source) || void 0 === ek ? void 0 : ek.call(this, this.now)) && (Xk = this.now, Sk = this.before, Xk.chunksReceived !== Sk.chunksReceived || Xk.chunksCancelled !== Sk.chunksCancelled || Xk.chunksStored !== Sk.chunksStored || Xk.jobsSent !== Sk.jobsSent || Xk.jobsDone !== Sk.jobsDone || Xk.jobsInFlight !== Sk.jobsInFlight || Xk.workersLive !== Sk.workersLive || Xk.workersRetired !== Sk.workersRetired)) {
          Ck.push(function(kk, ek) {
            const Ck = [`chunks +${(0,Xe.b)(kk.chunksReceived,ek.chunksReceived)} got`, `+${(0,Xe.b)(kk.chunksCancelled,ek.chunksCancelled)} cancelled`];
            kk.chunksStored >= 0 && Ck.push(`${kk.chunksStored} stored`);
            const Xk = `jobs +${(0,Xe.b)(kk.jobsSent,ek.jobsSent)} sent, +${(0,Xe.b)(kk.jobsDone,ek.jobsDone)} done, ${kk.jobsInFlight} in flight`;
            return `${Ck.join(", ")}; ${Xk}; workers ${kk.workersLive} live, ${kk.workersRetired} retired`
          }(this.now, this.before));
          const kk = this.before;
          this.before = this.now, this.now = kk
        }
        var Xk, Sk;
        const Tk = this.hidden.totals(kk),
          wk = Tk.changes - this.hiddenBefore.changes,
          ik = Tk.hiddenMs - this.hiddenBefore.hiddenMs;
        if ((wk > 0 || ik > 0) && (Ck.push((0, Ce.g)({
            changes: wk,
            hiddenMs: ik
          })), this.hiddenBefore = Tk), 0 === Ck.length) return null;
        const Gk = `load ${Math.round((kk-this.lastMs)/1e3)}s: ${Ck.join("; ")}`;
        return this.lastMs = kk, Gk
      }
    }
    class oe {
      constructor() {
        this.count = 0, this.paced = 0, this.skipped = 0, this.run = 0, this.longest = 0, this.longestMs = 0, this.longestAhead = -1
      }
      drawn() {
        this.run = 0
      }
      add(kk, ek, Ck) {
        this.count++, "paced" === kk ? this.paced++ : "skipped" === kk && this.skipped++, this.run++, this.run > this.longest && (this.longest = this.run, this.longestMs = ek, this.longestAhead = Ck)
      }
      describe() {
        if (0 === this.count) return "0 undrawn";
        const kk = this.count - this.paced - this.skipped;
        return `${this.count} undrawn: ${this.paced} paced, ${this.skipped} skipped, ${kk} other, longest ${this.longest} in ${(0,Tk.c)(this.longestMs)} ms at ${this.longestAhead} ahead`
      }
      reset() {
        this.count = 0, this.paced = 0, this.skipped = 0, this.longest = 0, this.longestMs = 0, this.longestAhead = -1
      }
    }
    const Te = 4294967295,
      we = 6e4;

    function ie(kk) {
      return kk.total = -1, kk.images = -1, kk.largest = -1, kk.growth = -1, kk
    }

    function Ge(kk) {
      return kk >= 0 ? Math.ceil(kk / 1024) : "n/a"
    }

    function Ve(kk, ek, Ck) {
      null === ek ? (0, wk.i)("frame", kk) : kk.length + 2 + ek.length <= 360 ? (0, wk.i)("frame", `${kk}; ${ek}`) : ((0, wk.i)("frame", kk), (0, wk.i)("frame", `${Ck}: ${ek}`))
    }

    function Ye(kk) {
      return `uploaded ${kk.opened.total} bytes, frame before ${ek=kk.before.total,ek>=0?ek:"n/a"}`;
      var ek
    }

    function de(kk) {
      const {
        opened: ek,
        before: Ck
      } = kk, Xk = kk.join > 0 ? `${Math.round(kk.sinceJoinMs)} ms into join ${kk.join}` : "join n/a";
      return `KiB images ${Ge(ek.images)}+${Ge(Ck.images)}, largest ${Ge(Math.max(ek.largest,Ck.largest))}, growth ${Ge(ek.growth)}+${Ge(Ck.growth)}, after ${Ge(kk.after)}; ${Xk}`
    }
    class ue {
      constructor() {
        this.current = ie({}), this.before = ie({}), this.pause = null, this.sizes = [0, 0, 0, 0, 0], this.join = 0, this.joinedMs = 0, this.missedMs = 0, this.joinBytes = -1, this.joinFrames = 0, this.joinOpen = !1
      }
      joined(kk) {
        let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : kk;
        return this.endJoin(kk), this.join++, this.joinedMs = ek, this.missedMs = kk - ek, this.joinBytes = -1, this.joinFrames = 0, this.joinOpen = !0, this.sizes.fill(0), this.join
      }
      inJoinWindow(kk) {
        return this.join > 0 && kk - this.joinedMs < we
      }
      counted() {
        return this.current.total >= 0
      }
      endJoin(kk) {
        let ek = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const Ck = kk - this.joinedMs;
        if (this.joinOpen && !(ek && Ck < we) && (this.joinOpen = !1, this.joinBytes >= 0)) {
          const kk = this.missedMs > 0 ? `, its first ${(0,Tk.c)(this.missedMs/1e3)} s not counted` : "";
          (0, wk.i)("frame", `join ${this.join} uploaded ${this.joinBytes} bytes in ${this.joinFrames} drawn frames, first ${(0,Tk.c)(Math.min(Ck,we)/1e3)} s${kk}`)
        }
      }
      drawn(kk) {
        const ek = this.current;
        this.current = ie(this.before), this.before = kk ? ek : ie(ek), kk || (this.pause = null)
      }
      frame(kk, ek, Ck, Sk) {
        const Tk = null === kk ? Te : kk.headerWord(Xk.ob.UploadBytes);
        if (null === kk || Tk === Te) return;
        if (this.joinOpen && this.inJoinWindow(ek) && (this.joinBytes = Math.max(this.joinBytes, 0) + Tk, Ck && this.joinFrames++), !Sk) return;
        const wk = this.current;
        wk.total = Math.max(wk.total, 0) + Tk, wk.images = Math.max(wk.images, 0) + kk.headerWord(Xk.ob.UploadImageBytes), wk.largest = Math.max(wk.largest, kk.headerWord(Xk.ob.UploadLargestImage)), wk.growth = Math.max(wk.growth, 0) + kk.headerWord(Xk.ob.GrowthCopyBytes), null !== this.pause && (this.pause.after = wk.total)
      }
      closed(kk, ek) {
        this.pause = null;
        const {
          current: Ck,
          before: Xk
        } = this;
        if (kk >= 2e3 || Ck.total < 0 || Xk.total < 0 || !this.inJoinWindow(ek)) return;
        const Sk = (Ck.total + Xk.total) / 1048576;
        this.sizes[Sk < .5 ? 0 : Sk <= 2 ? 1 : Sk <= 4 ? 2 : Sk <= 8 ? 3 : 4]++
      }
      longFrame(kk, ek) {
        if (!this.counted()) return null;
        const Ck = Math.max(0, ek - kk - this.joinedMs);
        return this.pause = {
          opened: {
            ...this.current
          },
          before: {
            ...this.before
          },
          after: -1,
          join: this.join,
          sinceJoinMs: Ck
        }, this.pause
      }
      takeSizes() {
        const {
          sizes: kk
        } = this, ek = kk.some((kk => kk > 0)) ? `upload MiB .5/2/4/8: ${kk.join("/")}` : null;
        return kk.fill(0), ek
      }
    }
    const Ke = 2e4,
      Qe = 5e3,
      Je = 6e4,
      Pe = 250,
      xe = 10,
      ce = 6e4,
      Ae = 40,
      ye = 2,
      Ue = 8192;

    function Re(kk) {
      return kk.mainMs = 0, kk.renderMs = 0, kk.ticks = 0, kk.tickMs = 0, kk.rafs = 0, kk.pendingBefore = -1, kk.pendingMax = -1, kk.pendingAfter = -1, kk
    }

    function le() {
      return Re({})
    }
    class pe {
      constructor() {
        this.intervals = new Float64Array(Ue), this.totals = le(), this.frames = 0, this.slow = 0, this.maxMs = 0, this.undrawn = new oe, this.shown = 0, this.dropped = 0
      }
      reset() {
        Re(this.totals), this.frames = 0, this.slow = 0, this.maxMs = 0, this.undrawn.reset(), this.shown = 0, this.dropped = 0
      }
    }

    function ne() {
      var kk, ek;
      const Ck = Vk.g.stack();
      return [null !== (kk = null === (ek = (0, ik.g)(Ck)) || void 0 === ek ? void 0 : ek.toLowerCase()) && void 0 !== kk ? kk : null, (0, Gk.x)(Ck)].filter((kk => null !== kk)).join("+") || "none"
    }
    class fe {
      constructor() {
        this.longTasks = new nk, this.loafScripts = function(kk, ek) {
          const Ck = new lk({
            openMenus: ek,
            log: kk => {
              (0, wk.i)("frame", kk)
            },
            drain: () => {
              kk.drain()
            }
          });
          return "loaf" !== kk.kind || (kk.listen((kk => {
            Ck.onEntry(kk)
          })), uk.k.subscribe("gameJoined", (() => {
            Ck.joined(performance.now())
          })), uk.k.subscribe("gamePlayable", (() => {
            Ck.playable(performance.now())
          })), (0, wk.z)((() => {
            Ck.hide()
          })), Ck.lateStart(performance.now())), Ck
        }(this.longTasks, ne), this.summary = new pe, this.current = le(), this.uploads = new ue, this.lastDrawnStartMs = -1, this.lastPending = -1, this.ahead = -1, this.tokens = xe, this.joinLines = 0, this.lastRefillMs = performance.now(), this.waiting = [], this.outlierTimer = null, this.flushTimer = null, this.startedMs = 0, this.lastFlushMs = 0, this.loadLine = new Se, this.inGameSinceFlush = !1, this.visibilityChanged = () => {
          this.restart(), this.loadLine.hidden.changed(performance.now())
        }, this.restart = () => {
          this.lastDrawnStartMs = -1
        }, this.animationFrame = () => {
          this.current.rafs++
        }, this.wasmFrame = (kk, ek, Ck, Sk, Tk, wk) => {
          this.ahead = kk.headerWord(Xk.ob.Pacing) & Xk.Pb.AheadMask, this.frame(ek, Ck, Sk, Tk, kk.headerWord(Xk.ob.RenderUs) / 1e3, kk.headerWord(Xk.ob.TicksRun), wk, kk.headerWord(Xk.ob.RenderPending), kk)
        }, this.wasmPeekPaced = kk => {
          const ek = performance.now();
          this.frame(ek, ek, "paced", kk, 0, 0, 0, this.lastPending)
        }, this.jsFrame = (kk, ek, Ck) => {
          this.frame(kk, ek, "drawn", Ck, ek - kk, 0, 0, -1)
        }, this.jsTick = kk => {
          this.current.mainMs += kk, this.current.ticks++, this.current.tickMs += kk
        }, this.logOutliers = () => {
          this.outlierTimer = null;
          const kk = performance.now();
          let ek = 0;
          for (const Ck of this.waiting) {
            if (Ck.dueMs > kk) {
              this.waiting[ek++] = Ck;
              continue
            }
            const Xk = [`long frame ${(0,Tk.c)(Ck.intervalMs)} ms ending at ${(0,Tk.c)(Ck.endMs)} ms: main ${(0,Tk.c)(Ck.mainMs)} (render ${(0,Tk.c)(Ck.renderMs)}, ${Ck.ticks} ticks ${(0,Tk.c)(Ck.tickMs)}), outside ${(0,Tk.c)(Ck.intervalMs-Ck.mainMs)}`, `${Ck.rafs} rafs`];
            Ck.pendingBefore >= 0 && Xk.push(`pending ${Ck.pendingBefore} -> ${Ck.pendingAfter} (max ${Ck.pendingMax})`), Xk.push(this.longTasks.describe(Ck.endMs - Ck.intervalMs, Ck.endMs)), null !== Ck.uploads && Xk.push(Ye(Ck.uploads)), Ve(Xk.join("; "), Ck.uploads && de(Ck.uploads), `long frame ending at ${(0,Tk.c)(Ck.endMs)} ms`)
          }
          this.waiting.length = ek, ek > 0 && (this.outlierTimer = setTimeout(this.logOutliers, this.waiting[0].dueMs - kk))
        }, this.flush = () => {
          this.flushTimer = null;
          const kk = performance.now(),
            ek = Math.round((kk - this.lastFlushMs) / 1e3);
          this.lastFlushMs = kk, this.scheduleFlush();
          if (this.logSummary(ek) || this.inGameSinceFlush) {
            const ek = this.loadLine.take(kk);
            null !== ek && (0, wk.i)("frame", ek)
          }
          this.uploads.endJoin(kk, !0), this.inGameSinceFlush = !1, this.summary.reset()
        }, document.addEventListener("visibilitychange", this.visibilityChanged)
      }
      start(kk, ek) {
        var Ck;
        this.restart(), this.startedMs = performance.now(), this.lastFlushMs = this.startedMs, this.loadLine.start(this.startedMs), this.scheduleFlush(), (0, wk.i)("frame", `start: ${kk} client, ${ek}, dpr ${window.devicePixelRatio}, long tasks ${null!==(Ck=this.longTasks.kind)&&void 0!==Ck?Ck:"n/a"}; a summary each ${Ke/1e3} s in game (${Qe/1e3} s for the first ${Je/1e3} s), outliers over ${Pe} ms`)
      }
      setLoadCounts(kk) {
        this.loadLine.setSource(kk)
      }
      joined() {
        let kk = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
          ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        this.startedMs = performance.now(), kk && (this.joinLines = this.uploads.joined(this.startedMs, ek) <= ye ? Ae : 0), this.scheduleFlush()
      }
      left() {
        this.uploads.endJoin(performance.now())
      }
      inGame() {
        this.inGameSinceFlush = !0
      }
      scheduleFlush() {
        null !== this.flushTimer && clearTimeout(this.flushTimer);
        const kk = performance.now() - this.startedMs < Je;
        this.flushTimer = setTimeout(this.flush, kk ? Qe : Ke)
      }
      frame(kk, ek, Ck, Xk, Tk, wk, ik, Gk) {
        let Vk = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null;
        const Yk = (0, Sk.b)(Ck);
        if (!Xk) return this.uploads.frame(Vk, kk, Yk, !1), this.restart(), void(this.lastPending = Gk);
        const dk = this.current;
        if (Yk) {
          const ek = this.lastDrawnStartMs >= 0;
          ek && (dk.pendingAfter = this.lastPending, this.closeInterval(kk - this.lastDrawnStartMs, kk)), this.lastDrawnStartMs = kk, Re(dk).pendingBefore = this.lastPending, this.uploads.drawn(ek), this.summary.undrawn.drawn()
        } else this.lastDrawnStartMs >= 0 && this.summary.undrawn.add(Ck, ek - this.lastDrawnStartMs, this.ahead);
        this.uploads.frame(Vk, kk, Yk, !0), dk.mainMs += ek - kk, dk.renderMs += Tk, dk.ticks += wk, dk.tickMs += ik, dk.pendingMax = Math.max(dk.pendingMax, Gk), this.lastPending = Gk, this.summary.totals.pendingMax = Math.max(this.summary.totals.pendingMax, Gk)
      }
      closeInterval(kk, ek) {
        const Ck = this.summary,
          Xk = this.current;
        Ck.frames < Ue && (Ck.intervals[Ck.frames] = kk), Ck.frames++, Ck.maxMs = Math.max(Ck.maxMs, kk), (0, vk.v)(kk), this.uploads.closed(kk, ek);
        const Sk = Ck.totals;
        Sk.mainMs += Xk.mainMs, Sk.renderMs += Xk.renderMs, Sk.ticks += Xk.ticks, Sk.tickMs += Xk.tickMs, Sk.rafs += Xk.rafs, kk > 50 && Ck.slow++, kk > Pe && this.outlier(kk, ek)
      }
      outlier(kk, ek) {
        const Ck = Math.floor((ek - this.lastRefillMs) / ce);
        if (Ck > 0 && (this.tokens = Math.min(xe, this.tokens + Ck), this.lastRefillMs += Ck * ce), this.tokens > 0) this.tokens--;
        else {
          if (!(this.joinLines > 0 && this.uploads.counted() && this.uploads.inJoinWindow(ek))) return void this.summary.dropped++;
          this.joinLines--
        }
        this.summary.shown++, this.waiting.push({
          ...this.current,
          endMs: ek,
          intervalMs: kk,
          dueMs: performance.now() + 1e3,
          uploads: this.uploads.longFrame(kk, ek)
        }), this.outlierTimer ??= setTimeout(this.logOutliers, 1e3)
      }
      logSummary(kk) {
        const ek = this.summary,
          Ck = ek.totals;
        if (0 === ek.frames) return ek.undrawn.count > 0 && (0, wk.i)("frame", `${kk}s: no frames drawn, ${ek.undrawn.describe()}; pending max ${Ck.pendingMax}`), ek.undrawn.count > 0;
        const Xk = ek.intervals.subarray(0, Math.min(ek.frames, Ue)).sort(),
          Sk = [`${ek.frames} frames, median ${(0,Tk.c)((0,Tk.d)(Xk,.5))} p95 ${(0,Tk.c)((0,Tk.d)(Xk,.95))} max ${(0,Tk.c)(ek.maxMs)} ms, ${ek.slow} over 50, ${ek.shown+ek.dropped} over ${Pe}`, `${Ck.rafs} rafs, ${ek.undrawn.describe()}`, `main ${(0,Tk.c)(Ck.mainMs)} ms (render ${(0,Tk.c)(Ck.renderMs)}, ${Ck.ticks} ticks ${(0,Tk.c)(Ck.tickMs)})`];
        return Ck.pendingMax >= 0 && Sk.push(`pending max ${Ck.pendingMax}`), this.ahead >= 0 && Sk.push(`${this.ahead} frames ahead`), Sk.push(`outliers ${ek.shown} logged, ${ek.dropped} dropped`), this.loafScripts.dropped > 0 && Sk.push(`loaf lines dropped ${this.loafScripts.dropped}`), Ve(`${kk}s: ${Sk.join("; ")}`, this.uploads.takeSizes(), `${kk}s`), !0
      }
    }
    let Ze = null;

    function ae(kk, ek) {
      return Ze ??= new fe, (0, vk.I)(ek.split(",", 1)[0]), tk || (tk = !0, uk.k.subscribe("gameJoined", (() => {
          null !== Wk && (clearTimeout(Wk), Wk = null)
        })), uk.k.subscribe("gamePlayable", (() => {
          const kk = (0, Dk.f)();
          null !== kk ? (Hk("at playable", kk.atJoin, kk.joinedMs), Wk = setTimeout((() => {
            Wk = null, Hk(Ek / 1e3 + " s after playable", kk.atJoin, kk.joinedMs)
          }), Ek)) : (0, wk.i)("frame", "icons at playable: no join noted (blockIconTimings.ts loaded after the join)")
        }))),
        function() {
          if (hk) return;
          hk = !0;
          let kk = 0,
            ek = !1;
          uk.k.subscribe("appManagerUpdated|menuStack", (Xk => {
            const Sk = "inventory" === (0, Gk.x)(Xk);
            if (Sk && !ek) {
              const Xk = ++kk,
                Sk = performance.now();
              Promise.resolve().then((() => Ck(40128))).then((Ck => {
                zk(Ck, Sk, (() => ek && kk === Xk))
              }))
            }
            ek = Sk
          }))
        }(), (0, vk.L)(), ee(), Ze.start(kk, ek), Ze
    }
  },
  8391: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => uk,
      g: () => Vk,
      k: () => Kk
    });
    var Xk = Ck(7623),
      Sk = Ck(1386);
    const Tk = 300,
      wk = 2e3,
      ik = 500,
      Gk = 40;

    function Vk(kk) {
      const ek = kk.findLast((kk => "dialog" !== kk.kind));
      return void 0 === ek ? null : (0, Sk.u)(ek)
    }

    function Yk(kk) {
      const ek = (null !== kk && void 0 !== kk ? kk : "").trim().replace(/[\s=,:]+/g, ".").slice(0, Gk);
      return "" === ek ? "-" : ek
    }

    function dk(kk) {
      return kk ? "1" : "0"
    }

    function uk(kk) {
      const ek = new Map;
      let Ck = 0,
        Xk = kk.everythingMenu(),
        Sk = kk.inGameMenu(),
        Gk = "inventory" === Sk && kk.chestOpen(),
        Vk = null,
        uk = !1;
      const Kk = Xk => {
        kk.defer((() => {
          (ek => {
            if (!uk) {
              if (Ck === Tk) return uk = !0, void kk.log(`menu line cap reached: ${Tk} lines logged this page load`);
              Ck++, kk.log(ek)
            }
          })(`${Xk} ${function(kk,ek){const Ck=[...kk].filter((kk=>{let[,Ck]=kk;return ek-Ck<=wk})).sort(((kk,ek)=>ek[1]-kk[1])).map((kk=>{let[Ck,Xk]=kk;return`
            $ {
              Ck
            }: $ {
              Math.max(0, Math.round(ek - Xk))
            }
            `}));return Ck.length>0?`
            recent = $ {
              Ck.join(",")
            }
            `:"via=programmatic"}(ek,kk.now())} ${(()=>{const ek=kk.page();return`locked=${dk(ek.locked)} hidden=${dk(ek.hidden)} focus=${dk(ek.focused)}`})()}`)
        }))
      };
      return {
        signal: Ck => {
          ek.set(Ck, kk.now())
        },
        everythingMenuChanged: kk => {
          const ek = Xk;
          Xk = kk, null === ek && null !== kk ? Kk(`menu open name=${Yk(kk)}`) : null !== ek && null === kk && Kk(`menu close name=${Yk(ek)}`)
        },
        inGameMenuChanged: ek => {
          const Ck = Sk;
          if (Sk = ek, "inventory" === ek) return void(Gk = kk.chestOpen() || null !== Vk && kk.now() - Vk <= ik);
          const Xk = "inventory" === Ck && (Gk || kk.chestOpen());
          Gk = !1, Xk && Kk(`chest close to=${Yk(ek)} menu=${Yk(kk.everythingMenu())} alive=${dk(kk.alive())}`)
        },
        chestToggled: Ck => {
          if (!Ck) return void ek.set("serverClose", kk.now());
          Vk = kk.now();
          Kk(`chest open again=${dk("inventory"===Sk)}`)
        }
      }
    }

    function Kk(kk) {
      return "Escape" === kk.key ? "escape" : (0, Xk.f)(kk.target) ? null : "Tab" === kk.key ? "tab" : "key"
    }
  },
  45049: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => Sk,
      d: () => Xk
    });
    const Xk = "bloxd-wasm-joined",
      Sk = "bloxd-wasm-first-view"
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);