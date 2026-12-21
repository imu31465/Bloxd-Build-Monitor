export const id = 73;
export const ids = [73];
export const modules = {
  7635: (kk, Rk, jk) => {
    jk.r(Rk), jk.d(Rk, {
      MAX_LINES: () => Tk,
      MAX_SETTLE_MS: () => wk,
      SETTLE_MS: () => Qk,
      ScrollDebugLog: () => dk,
      changeText: () => Dk,
      elementText: () => Bk,
      fullStateText: () => Lk,
      startScrollDebug: () => lk,
      touchedText: () => Ik
    });
    var rk = jk(21),
      Yk = jk(1720);
    const Qk = 300,
      wk = 2e3,
      Tk = 40,
      ck = 2,
      yk = {
        vvOffsetTop: "vv offsetTop",
        vvOffsetLeft: "vv offsetLeft",
        vvPageTop: "vv pageTop",
        vvPageLeft: "vv pageLeft",
        vvHeight: "vv height",
        vvScale: "vv scale",
        scrollX: "scrollX",
        scrollY: "scrollY",
        scrollHeight: "scrollHeight",
        innerHeight: "innerHeight"
      },
      Uk = Object.keys(yk),
      Ak = new Set(["scrollHeight", "innerHeight"]);

    function Ck(kk, Rk) {
      const jk = 10 ** Rk;
      return Math.round(kk * jk) / jk
    }

    function Ek() {
      const kk = window.visualViewport;
      return {
        vvOffsetTop: Ck(kk.offsetTop, 1),
        vvOffsetLeft: Ck(kk.offsetLeft, 1),
        vvPageTop: Ck(kk.pageTop, 1),
        vvPageLeft: Ck(kk.pageLeft, 1),
        vvHeight: Ck(kk.height, 1),
        vvScale: Ck(kk.scale, 3),
        scrollX: Ck(window.scrollX, 1),
        scrollY: Ck(window.scrollY, 1),
        scrollHeight: document.documentElement.scrollHeight,
        innerHeight: window.innerHeight
      }
    }

    function Gk(kk, Rk) {
      return `${yk[kk]} ${Rk}`
    }

    function Lk(kk) {
      return Uk.map((Rk => Gk(Rk, String(kk[Rk])))).join(", ")
    }

    function Dk(kk, Rk, jk, rk) {
      return Uk.flatMap((Yk => {
        const Qk = kk[Yk] !== Rk[Yk],
          wk = jk[Yk] < Math.min(kk[Yk], Rk[Yk]) || rk[Yk] > Math.max(kk[Yk], Rk[Yk]);
        if (!Qk && !wk && !Ak.has(Yk)) return [];
        return [Gk(Yk, `${Qk?`${kk[Yk]} -> ${Rk[Yk]}`:String(Rk[Yk])}${wk?` (via ${jk[Yk]}..${rk[Yk]})`:""}`)]
      })).join(", ")
    }

    function bk(kk, Rk, jk) {
      return Object.fromEntries(Uk.map((rk => [rk, jk(kk[rk], Rk[rk])])))
    }

    function Bk(kk) {
      var Rk;
      const jk = (null !== (Rk = kk.getAttribute("class")) && void 0 !== Rk ? Rk : "").trim().replace(/\s+/g, ".").slice(0, 40);
      return `${kk.tagName.toLowerCase()}${jk?`.${jk}`:""}`
    }

    function Ik(kk, Rk) {
      const jk = [];
      for (let rk = kk.parentElement; null !== rk && jk.length < ck; rk = rk.parentElement) {
        const kk = Rk(rk);
        "auto" !== kk && jk.push(`${kk} on ${Bk(rk)}`)
      }
      return `${Bk(kk)} touch-action ${Rk(kk)}${jk.length>0?` (${jk.join(", ")})`:""}`
    }
    class dk {
      constructor(kk) {
        this.deps = kk, this.last = void 0, this.low = void 0, this.high = void 0, this.innerScrolled = null, this.burstInGame = !1, this.burstTouch = null, this.lines = 0, this.capped = !1, this.burstStartMs = 0, this.lastEventMs = 0, this.timer = null, this.settle = () => {
          const kk = this.deps.now(),
            Rk = kk - this.lastEventMs;
          if (Rk < Qk && kk - this.burstStartMs < wk) return void(this.timer = setTimeout(this.settle, Qk - Rk));
          this.timer = null;
          const jk = this.deps.read(),
            {
              last: rk,
              innerScrolled: Yk,
              burstTouch: ck
            } = this,
            yk = bk(this.low, jk, Math.min),
            Ak = bk(this.high, jk, Math.max);
          if (this.last = jk, this.low = jk, this.high = jk, this.innerScrolled = null, Ek = yk, Gk = Ak, Uk.every((kk => Ek[kk] === Gk[kk])) || !this.burstInGame || !this.deps.inGame()) return;
          var Ek, Gk;
          if (this.lines === Tk) return this.capped = !0, void this.deps.log(`further changes unlogged: ${Tk} lines logged`);
          this.lines++;
          const Lk = null === ck ? "no touch yet" : `touch on ${ck.text}, ${Math.round(this.burstStartMs-ck.atMs)} ms before`,
            Ik = null === Yk ? "" : `; inner scroll ${Bk(Yk)} scrollTop ${Ck(Yk.scrollTop,1)}`;
          this.deps.log(`moved over ${Math.round(kk-this.burstStartMs)} ms; ${Lk}${Ik}: ${Dk(rk,jk,yk,Ak)}`)
        }, this.last = kk.read(), this.low = this.last, this.high = this.last, kk.log(`start: ${Lk(this.last)}`)
      }
      moved() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        if (this.capped) return;
        const Rk = null === this.timer ? this.deps.lastTouch() : this.burstTouch;
        if (null !== kk && (null === Rk || !kk.contains(Rk.target))) return;
        const jk = this.deps.now();
        this.lastEventMs = jk, null === this.timer && (this.burstStartMs = jk, this.burstInGame = this.deps.inGame(), this.burstTouch = Rk, this.timer = setTimeout(this.settle, Qk));
        const rk = this.deps.read();
        this.low = bk(this.low, rk, Math.min), this.high = bk(this.high, rk, Math.max), this.innerScrolled = null !== kk && void 0 !== kk ? kk : this.innerScrolled
      }
    }

    function lk() {
      let kk = null;
      const Rk = new dk({
        read: Ek,
        inGame: () => "inGame" === rk.c.get("gameState"),
        lastTouch: () => kk,
        log: kk => {
          (0, Yk.k)("scroll", kk)
        },
        now: () => performance.now()
      });
      document.addEventListener("touchstart", (Rk => {
        if (Rk.target instanceof Element) {
          const jk = Ik(Rk.target, (kk => getComputedStyle(kk).touchAction));
          kk = {
            target: Rk.target,
            text: jk,
            atMs: performance.now()
          }
        }
      }), {
        capture: !0,
        passive: !0
      }), document.addEventListener("scroll", (kk => {
        Rk.moved(kk.target instanceof Element ? kk.target : null)
      }), {
        capture: !0,
        passive: !0
      });
      const jk = () => {
        Rk.moved()
      };
      window.addEventListener("resize", jk, {
        passive: !0
      }), window.visualViewport.addEventListener("scroll", jk, {
        passive: !0
      }), window.visualViewport.addEventListener("resize", jk, {
        passive: !0
      })
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);