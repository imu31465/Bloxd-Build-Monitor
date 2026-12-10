export const id = 67;
export const ids = [67];
export const modules = {
  6920: (ss, ws, Gs) => {
    Gs.r(ws), Gs.d(ws, {
      MAX_LINES: () => Ks,
      MAX_SETTLE_MS: () => Es,
      SETTLE_MS: () => cs,
      ScrollDebugLog: () => ms,
      changeText: () => Qs,
      elementText: () => ls,
      fullStateText: () => ks,
      startScrollDebug: () => gs,
      touchedText: () => Cs
    });
    var us = Gs(22),
      ns = Gs(2745);
    const cs = 300,
      Es = 2e3,
      Ks = 40,
      bs = 2,
      os = {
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
      Zs = Object.keys(os),
      Us = new Set(["scrollHeight", "innerHeight"]);

    function Ps(ss, ws) {
      const Gs = 10 ** ws;
      return Math.round(ss * Gs) / Gs
    }

    function xs() {
      const ss = window.visualViewport;
      return {
        vvOffsetTop: Ps(ss.offsetTop, 1),
        vvOffsetLeft: Ps(ss.offsetLeft, 1),
        vvPageTop: Ps(ss.pageTop, 1),
        vvPageLeft: Ps(ss.pageLeft, 1),
        vvHeight: Ps(ss.height, 1),
        vvScale: Ps(ss.scale, 3),
        scrollX: Ps(window.scrollX, 1),
        scrollY: Ps(window.scrollY, 1),
        scrollHeight: document.documentElement.scrollHeight,
        innerHeight: window.innerHeight
      }
    }

    function qs(ss, ws) {
      return `${os[ss]} ${ws}`
    }

    function ks(ss) {
      return Zs.map((ws => qs(ws, String(ss[ws])))).join(", ")
    }

    function Qs(ss, ws, Gs, us) {
      return Zs.flatMap((ns => {
        const cs = ss[ns] !== ws[ns],
          Es = Gs[ns] < Math.min(ss[ns], ws[ns]) || us[ns] > Math.max(ss[ns], ws[ns]);
        if (!cs && !Es && !Us.has(ns)) return [];
        return [qs(ns, `${cs?`${ss[ns]} -> ${ws[ns]}`:String(ws[ns])}${Es?` (via ${Gs[ns]}..${us[ns]})`:""}`)]
      })).join(", ")
    }

    function Ms(ss, ws, Gs) {
      return Object.fromEntries(Zs.map((us => [us, Gs(ss[us], ws[us])])))
    }

    function ls(ss) {
      var ws;
      const Gs = (null !== (ws = ss.getAttribute("class")) && void 0 !== ws ? ws : "").trim().replace(/\s+/g, ".").slice(0, 40);
      return `${ss.tagName.toLowerCase()}${Gs?`.${Gs}`:""}`
    }

    function Cs(ss, ws) {
      const Gs = [];
      for (let us = ss.parentElement; null !== us && Gs.length < bs; us = us.parentElement) {
        const ss = ws(us);
        "auto" !== ss && Gs.push(`${ss} on ${ls(us)}`)
      }
      return `${ls(ss)} touch-action ${ws(ss)}${Gs.length>0?` (${Gs.join(", ")})`:""}`
    }
    class ms {
      constructor(ss) {
        this.deps = ss, this.last = void 0, this.low = void 0, this.high = void 0, this.innerScrolled = null, this.burstInGame = !1, this.burstTouch = null, this.lines = 0, this.capped = !1, this.burstStartMs = 0, this.lastEventMs = 0, this.timer = null, this.settle = () => {
          const ss = this.deps.now(),
            ws = ss - this.lastEventMs;
          if (ws < cs && ss - this.burstStartMs < Es) return void(this.timer = setTimeout(this.settle, cs - ws));
          this.timer = null;
          const Gs = this.deps.read(),
            {
              last: us,
              innerScrolled: ns,
              burstTouch: bs
            } = this,
            os = Ms(this.low, Gs, Math.min),
            Us = Ms(this.high, Gs, Math.max);
          if (this.last = Gs, this.low = Gs, this.high = Gs, this.innerScrolled = null, xs = os, qs = Us, Zs.every((ss => xs[ss] === qs[ss])) || !this.burstInGame || !this.deps.inGame()) return;
          var xs, qs;
          if (this.lines === Ks) return this.capped = !0, void this.deps.log(`further changes unlogged: ${Ks} lines logged`);
          this.lines++;
          const ks = null === bs ? "no touch yet" : `touch on ${bs.text}, ${Math.round(this.burstStartMs-bs.atMs)} ms before`,
            Cs = null === ns ? "" : `; inner scroll ${ls(ns)} scrollTop ${Ps(ns.scrollTop,1)}`;
          this.deps.log(`moved over ${Math.round(ss-this.burstStartMs)} ms; ${ks}${Cs}: ${Qs(us,Gs,os,Us)}`)
        }, this.last = ss.read(), this.low = this.last, this.high = this.last, ss.log(`start: ${ks(this.last)}`)
      }
      moved() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        if (this.capped) return;
        const ws = null === this.timer ? this.deps.lastTouch() : this.burstTouch;
        if (null !== ss && (null === ws || !ss.contains(ws.target))) return;
        const Gs = this.deps.now();
        this.lastEventMs = Gs, null === this.timer && (this.burstStartMs = Gs, this.burstInGame = this.deps.inGame(), this.burstTouch = ws, this.timer = setTimeout(this.settle, cs));
        const us = this.deps.read();
        this.low = Ms(this.low, us, Math.min), this.high = Ms(this.high, us, Math.max), this.innerScrolled = null !== ss && void 0 !== ss ? ss : this.innerScrolled
      }
    }

    function gs() {
      let ss = null;
      const ws = new ms({
        read: xs,
        inGame: () => "inGame" === us.e.get("gameState"),
        lastTouch: () => ss,
        log: ss => {
          (0, ns.l)("scroll", ss)
        },
        now: () => performance.now()
      });
      document.addEventListener("touchstart", (ws => {
        if (ws.target instanceof Element) {
          const Gs = Cs(ws.target, (ss => getComputedStyle(ss).touchAction));
          ss = {
            target: ws.target,
            text: Gs,
            atMs: performance.now()
          }
        }
      }), {
        capture: !0,
        passive: !0
      }), document.addEventListener("scroll", (ss => {
        ws.moved(ss.target instanceof Element ? ss.target : null)
      }), {
        capture: !0,
        passive: !0
      });
      const Gs = () => {
        ws.moved()
      };
      window.addEventListener("resize", Gs, {
        passive: !0
      }), window.visualViewport.addEventListener("scroll", Gs, {
        passive: !0
      }), window.visualViewport.addEventListener("resize", Gs, {
        passive: !0
      })
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);