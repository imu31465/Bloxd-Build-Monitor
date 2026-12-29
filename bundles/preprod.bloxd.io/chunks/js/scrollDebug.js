export const id = 71;
export const ids = [71];
export const modules = {
  8352: (kk, ek, Ck) => {
    Ck.r(ek), Ck.d(ek, {
      MAX_LINES: () => ik,
      MAX_SETTLE_MS: () => wk,
      SETTLE_MS: () => Tk,
      ScrollDebugLog: () => yk,
      changeText: () => Pk,
      elementText: () => ck,
      fullStateText: () => Jk,
      startScrollDebug: () => Uk,
      touchedText: () => Ak
    });
    var Xk = Ck(21),
      Sk = Ck(2417);
    const Tk = 300,
      wk = 2e3,
      ik = 40,
      Gk = 2,
      Vk = {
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
      Yk = Object.keys(Vk),
      dk = new Set(["scrollHeight", "innerHeight"]);

    function uk(kk, ek) {
      const Ck = 10 ** ek;
      return Math.round(kk * Ck) / Ck
    }

    function Kk() {
      const kk = window.visualViewport;
      return {
        vvOffsetTop: uk(kk.offsetTop, 1),
        vvOffsetLeft: uk(kk.offsetLeft, 1),
        vvPageTop: uk(kk.pageTop, 1),
        vvPageLeft: uk(kk.pageLeft, 1),
        vvHeight: uk(kk.height, 1),
        vvScale: uk(kk.scale, 3),
        scrollX: uk(window.scrollX, 1),
        scrollY: uk(window.scrollY, 1),
        scrollHeight: document.documentElement.scrollHeight,
        innerHeight: window.innerHeight
      }
    }

    function Qk(kk, ek) {
      return `${Vk[kk]} ${ek}`
    }

    function Jk(kk) {
      return Yk.map((ek => Qk(ek, String(kk[ek])))).join(", ")
    }

    function Pk(kk, ek, Ck, Xk) {
      return Yk.flatMap((Sk => {
        const Tk = kk[Sk] !== ek[Sk],
          wk = Ck[Sk] < Math.min(kk[Sk], ek[Sk]) || Xk[Sk] > Math.max(kk[Sk], ek[Sk]);
        if (!Tk && !wk && !dk.has(Sk)) return [];
        return [Qk(Sk, `${Tk?`${kk[Sk]} -> ${ek[Sk]}`:String(ek[Sk])}${wk?` (via ${Ck[Sk]}..${Xk[Sk]})`:""}`)]
      })).join(", ")
    }

    function xk(kk, ek, Ck) {
      return Object.fromEntries(Yk.map((Xk => [Xk, Ck(kk[Xk], ek[Xk])])))
    }

    function ck(kk) {
      var ek;
      const Ck = (null !== (ek = kk.getAttribute("class")) && void 0 !== ek ? ek : "").trim().replace(/\s+/g, ".").slice(0, 40);
      return `${kk.tagName.toLowerCase()}${Ck?`.${Ck}`:""}`
    }

    function Ak(kk, ek) {
      const Ck = [];
      for (let Xk = kk.parentElement; null !== Xk && Ck.length < Gk; Xk = Xk.parentElement) {
        const kk = ek(Xk);
        "auto" !== kk && Ck.push(`${kk} on ${ck(Xk)}`)
      }
      return `${ck(kk)} touch-action ${ek(kk)}${Ck.length>0?` (${Ck.join(", ")})`:""}`
    }
    class yk {
      constructor(kk) {
        this.deps = kk, this.last = void 0, this.low = void 0, this.high = void 0, this.innerScrolled = null, this.burstInGame = !1, this.burstTouch = null, this.lines = 0, this.capped = !1, this.burstStartMs = 0, this.lastEventMs = 0, this.timer = null, this.settle = () => {
          const kk = this.deps.now(),
            ek = kk - this.lastEventMs;
          if (ek < Tk && kk - this.burstStartMs < wk) return void(this.timer = setTimeout(this.settle, Tk - ek));
          this.timer = null;
          const Ck = this.deps.read(),
            {
              last: Xk,
              innerScrolled: Sk,
              burstTouch: Gk
            } = this,
            Vk = xk(this.low, Ck, Math.min),
            dk = xk(this.high, Ck, Math.max);
          if (this.last = Ck, this.low = Ck, this.high = Ck, this.innerScrolled = null, Kk = Vk, Qk = dk, Yk.every((kk => Kk[kk] === Qk[kk])) || !this.burstInGame || !this.deps.inGame()) return;
          var Kk, Qk;
          if (this.lines === ik) return this.capped = !0, void this.deps.log(`further changes unlogged: ${ik} lines logged`);
          this.lines++;
          const Jk = null === Gk ? "no touch yet" : `touch on ${Gk.text}, ${Math.round(this.burstStartMs-Gk.atMs)} ms before`,
            Ak = null === Sk ? "" : `; inner scroll ${ck(Sk)} scrollTop ${uk(Sk.scrollTop,1)}`;
          this.deps.log(`moved over ${Math.round(kk-this.burstStartMs)} ms; ${Jk}${Ak}: ${Pk(Xk,Ck,Vk,dk)}`)
        }, this.last = kk.read(), this.low = this.last, this.high = this.last, kk.log(`start: ${Jk(this.last)}`)
      }
      moved() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        if (this.capped) return;
        const ek = null === this.timer ? this.deps.lastTouch() : this.burstTouch;
        if (null !== kk && (null === ek || !kk.contains(ek.target))) return;
        const Ck = this.deps.now();
        this.lastEventMs = Ck, null === this.timer && (this.burstStartMs = Ck, this.burstInGame = this.deps.inGame(), this.burstTouch = ek, this.timer = setTimeout(this.settle, Tk));
        const Xk = this.deps.read();
        this.low = xk(this.low, Xk, Math.min), this.high = xk(this.high, Xk, Math.max), this.innerScrolled = null !== kk && void 0 !== kk ? kk : this.innerScrolled
      }
    }

    function Uk() {
      let kk = null;
      const ek = new yk({
        read: Kk,
        inGame: () => "inGame" === Xk.b.get("gameState"),
        lastTouch: () => kk,
        log: kk => {
          (0, Sk.i)("scroll", kk)
        },
        now: () => performance.now()
      });
      document.addEventListener("touchstart", (ek => {
        if (ek.target instanceof Element) {
          const Ck = Ak(ek.target, (kk => getComputedStyle(kk).touchAction));
          kk = {
            target: ek.target,
            text: Ck,
            atMs: performance.now()
          }
        }
      }), {
        capture: !0,
        passive: !0
      }), document.addEventListener("scroll", (kk => {
        ek.moved(kk.target instanceof Element ? kk.target : null)
      }), {
        capture: !0,
        passive: !0
      });
      const Ck = () => {
        ek.moved()
      };
      window.addEventListener("resize", Ck, {
        passive: !0
      }), window.visualViewport.addEventListener("scroll", Ck, {
        passive: !0
      }), window.visualViewport.addEventListener("resize", Ck, {
        passive: !0
      })
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);