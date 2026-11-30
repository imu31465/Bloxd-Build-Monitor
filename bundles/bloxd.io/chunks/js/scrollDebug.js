export const id = 62;
export const ids = [62];
export const modules = {
  5813: (ss, Qs, fs) => {
    fs.r(Qs), fs.d(Qs, {
      MAX_LINES: () => ls,
      MAX_SETTLE_MS: () => Ks,
      SETTLE_MS: () => Ds,
      ScrollDebugLog: () => Ns,
      changeText: () => Ms,
      elementText: () => es,
      fullStateText: () => As,
      startScrollDebug: () => cs,
      touchedText: () => ns
    });
    var Ts = fs(20),
      ws = fs(4071);
    const Ds = 300,
      Ks = 2e3,
      ls = 40,
      Fs = 2,
      vs = {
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
      Us = Object.keys(vs),
      Hs = new Set(["scrollHeight", "innerHeight"]);

    function as(ss, Qs) {
      const fs = 10 ** Qs;
      return Math.round(ss * fs) / fs
    }

    function Bs() {
      const ss = window.visualViewport;
      return {
        vvOffsetTop: as(ss.offsetTop, 1),
        vvOffsetLeft: as(ss.offsetLeft, 1),
        vvPageTop: as(ss.pageTop, 1),
        vvPageLeft: as(ss.pageLeft, 1),
        vvHeight: as(ss.height, 1),
        vvScale: as(ss.scale, 3),
        scrollX: as(window.scrollX, 1),
        scrollY: as(window.scrollY, 1),
        scrollHeight: document.documentElement.scrollHeight,
        innerHeight: window.innerHeight
      }
    }

    function Os(ss, Qs) {
      return `${vs[ss]} ${Qs}`
    }

    function As(ss) {
      return Us.map((Qs => Os(Qs, String(ss[Qs])))).join(", ")
    }

    function Ms(ss, Qs, fs, Ts) {
      return Us.flatMap((ws => {
        const Ds = ss[ws] !== Qs[ws],
          Ks = fs[ws] < Math.min(ss[ws], Qs[ws]) || Ts[ws] > Math.max(ss[ws], Qs[ws]);
        if (!Ds && !Ks && !Hs.has(ws)) return [];
        return [Os(ws, `${Ds?`${ss[ws]} -> ${Qs[ws]}`:String(Qs[ws])}${Ks?` (via ${fs[ws]}..${Ts[ws]})`:""}`)]
      })).join(", ")
    }

    function ys(ss, Qs, fs) {
      return Object.fromEntries(Us.map((Ts => [Ts, fs(ss[Ts], Qs[Ts])])))
    }

    function es(ss) {
      var Qs;
      const fs = (null !== (Qs = ss.getAttribute("class")) && void 0 !== Qs ? Qs : "").trim().replace(/\s+/g, ".").slice(0, 40);
      return `${ss.tagName.toLowerCase()}${fs?`.${fs}`:""}`
    }

    function ns(ss, Qs) {
      const fs = [];
      for (let Ts = ss.parentElement; null !== Ts && fs.length < Fs; Ts = Ts.parentElement) {
        const ss = Qs(Ts);
        "auto" !== ss && fs.push(`${ss} on ${es(Ts)}`)
      }
      return `${es(ss)} touch-action ${Qs(ss)}${fs.length>0?` (${fs.join(", ")})`:""}`
    }
    class Ns {
      constructor(ss) {
        this.deps = ss, this.last = void 0, this.low = void 0, this.high = void 0, this.innerScrolled = null, this.burstInGame = !1, this.burstTouch = null, this.lines = 0, this.capped = !1, this.burstStartMs = 0, this.lastEventMs = 0, this.timer = null, this.settle = () => {
          const ss = this.deps.now(),
            Qs = ss - this.lastEventMs;
          if (Qs < Ds && ss - this.burstStartMs < Ks) return void(this.timer = setTimeout(this.settle, Ds - Qs));
          this.timer = null;
          const fs = this.deps.read(),
            {
              last: Ts,
              innerScrolled: ws,
              burstTouch: Fs
            } = this,
            vs = ys(this.low, fs, Math.min),
            Hs = ys(this.high, fs, Math.max);
          if (this.last = fs, this.low = fs, this.high = fs, this.innerScrolled = null, Bs = vs, Os = Hs, Us.every((ss => Bs[ss] === Os[ss])) || !this.burstInGame || !this.deps.inGame()) return;
          var Bs, Os;
          if (this.lines === ls) return this.capped = !0, void this.deps.log(`further changes unlogged: ${ls} lines logged`);
          this.lines++;
          const As = null === Fs ? "no touch yet" : `touch on ${Fs.text}, ${Math.round(this.burstStartMs-Fs.atMs)} ms before`,
            ns = null === ws ? "" : `; inner scroll ${es(ws)} scrollTop ${as(ws.scrollTop,1)}`;
          this.deps.log(`moved over ${Math.round(ss-this.burstStartMs)} ms; ${As}${ns}: ${Ms(Ts,fs,vs,Hs)}`)
        }, this.last = ss.read(), this.low = this.last, this.high = this.last, ss.log(`start: ${As(this.last)}`)
      }
      moved() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        if (this.capped) return;
        const Qs = null === this.timer ? this.deps.lastTouch() : this.burstTouch;
        if (null !== ss && (null === Qs || !ss.contains(Qs.target))) return;
        const fs = this.deps.now();
        this.lastEventMs = fs, null === this.timer && (this.burstStartMs = fs, this.burstInGame = this.deps.inGame(), this.burstTouch = Qs, this.timer = setTimeout(this.settle, Ds));
        const Ts = this.deps.read();
        this.low = ys(this.low, Ts, Math.min), this.high = ys(this.high, Ts, Math.max), this.innerScrolled = null !== ss && void 0 !== ss ? ss : this.innerScrolled
      }
    }

    function cs() {
      let ss = null;
      const Qs = new Ns({
        read: Bs,
        inGame: () => "inGame" === Ts.d.get("gameState"),
        lastTouch: () => ss,
        log: ss => {
          (0, ws.j)("scroll", ss)
        },
        now: () => performance.now()
      });
      document.addEventListener("touchstart", (Qs => {
        if (Qs.target instanceof Element) {
          const fs = ns(Qs.target, (ss => getComputedStyle(ss).touchAction));
          ss = {
            target: Qs.target,
            text: fs,
            atMs: performance.now()
          }
        }
      }), {
        capture: !0,
        passive: !0
      }), document.addEventListener("scroll", (ss => {
        Qs.moved(ss.target instanceof Element ? ss.target : null)
      }), {
        capture: !0,
        passive: !0
      });
      const fs = () => {
        Qs.moved()
      };
      window.addEventListener("resize", fs, {
        passive: !0
      }), window.visualViewport.addEventListener("scroll", fs, {
        passive: !0
      }), window.visualViewport.addEventListener("resize", fs, {
        passive: !0
      })
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);