export const id = 67;
export const ids = [67];
export const modules = {
  6526: (ss, Cs, ts) => {
    ts.r(Cs), ts.d(Cs, {
      MAX_LINES: () => Os,
      MAX_SETTLE_MS: () => Ps,
      SETTLE_MS: () => Es,
      ScrollDebugLog: () => As,
      changeText: () => Ts,
      elementText: () => ws,
      fullStateText: () => Hs,
      startScrollDebug: () => Ss,
      touchedText: () => Xs
    });
    var ks = ts(12),
      os = ts(4391);
    const Es = 300,
      Ps = 2e3,
      Os = 40,
      zs = 2,
      hs = {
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
      ps = Object.keys(hs),
      xs = new Set(["scrollHeight", "innerHeight"]);

    function Ds(ss, Cs) {
      const ts = 10 ** Cs;
      return Math.round(ss * ts) / ts
    }

    function qs() {
      const ss = window.visualViewport;
      return {
        vvOffsetTop: Ds(ss.offsetTop, 1),
        vvOffsetLeft: Ds(ss.offsetLeft, 1),
        vvPageTop: Ds(ss.pageTop, 1),
        vvPageLeft: Ds(ss.pageLeft, 1),
        vvHeight: Ds(ss.height, 1),
        vvScale: Ds(ss.scale, 3),
        scrollX: Ds(window.scrollX, 1),
        scrollY: Ds(window.scrollY, 1),
        scrollHeight: document.documentElement.scrollHeight,
        innerHeight: window.innerHeight
      }
    }

    function fs(ss, Cs) {
      return `${hs[ss]} ${Cs}`
    }

    function Hs(ss) {
      return ps.map((Cs => fs(Cs, String(ss[Cs])))).join(", ")
    }

    function Ts(ss, Cs, ts, ks) {
      return ps.flatMap((os => {
        const Es = ss[os] !== Cs[os],
          Ps = ts[os] < Math.min(ss[os], Cs[os]) || ks[os] > Math.max(ss[os], Cs[os]);
        if (!Es && !Ps && !xs.has(os)) return [];
        return [fs(os, `${Es?`${ss[os]} -> ${Cs[os]}`:String(Cs[os])}${Ps?` (via ${ts[os]}..${ks[os]})`:""}`)]
      })).join(", ")
    }

    function Ms(ss, Cs, ts) {
      return Object.fromEntries(ps.map((ks => [ks, ts(ss[ks], Cs[ks])])))
    }

    function ws(ss) {
      var Cs;
      const ts = (null !== (Cs = ss.getAttribute("class")) && void 0 !== Cs ? Cs : "").trim().replace(/\s+/g, ".").slice(0, 40);
      return `${ss.tagName.toLowerCase()}${ts?`.${ts}`:""}`
    }

    function Xs(ss, Cs) {
      const ts = [];
      for (let ks = ss.parentElement; null !== ks && ts.length < zs; ks = ks.parentElement) {
        const ss = Cs(ks);
        "auto" !== ss && ts.push(`${ss} on ${ws(ks)}`)
      }
      return `${ws(ss)} touch-action ${Cs(ss)}${ts.length>0?` (${ts.join(", ")})`:""}`
    }
    class As {
      constructor(ss) {
        this.deps = ss, this.last = void 0, this.low = void 0, this.high = void 0, this.innerScrolled = null, this.burstInGame = !1, this.burstTouch = null, this.lines = 0, this.capped = !1, this.burstStartMs = 0, this.lastEventMs = 0, this.timer = null, this.settle = () => {
          const ss = this.deps.now(),
            Cs = ss - this.lastEventMs;
          if (Cs < Es && ss - this.burstStartMs < Ps) return void(this.timer = setTimeout(this.settle, Es - Cs));
          this.timer = null;
          const ts = this.deps.read(),
            {
              last: ks,
              innerScrolled: os,
              burstTouch: zs
            } = this,
            hs = Ms(this.low, ts, Math.min),
            xs = Ms(this.high, ts, Math.max);
          if (this.last = ts, this.low = ts, this.high = ts, this.innerScrolled = null, qs = hs, fs = xs, ps.every((ss => qs[ss] === fs[ss])) || !this.burstInGame || !this.deps.inGame()) return;
          var qs, fs;
          if (this.lines === Os) return this.capped = !0, void this.deps.log(`further changes unlogged: ${Os} lines logged`);
          this.lines++;
          const Hs = null === zs ? "no touch yet" : `touch on ${zs.text}, ${Math.round(this.burstStartMs-zs.atMs)} ms before`,
            Xs = null === os ? "" : `; inner scroll ${ws(os)} scrollTop ${Ds(os.scrollTop,1)}`;
          this.deps.log(`moved over ${Math.round(ss-this.burstStartMs)} ms; ${Hs}${Xs}: ${Ts(ks,ts,hs,xs)}`)
        }, this.last = ss.read(), this.low = this.last, this.high = this.last, ss.log(`start: ${Hs(this.last)}`)
      }
      moved() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        if (this.capped) return;
        const Cs = null === this.timer ? this.deps.lastTouch() : this.burstTouch;
        if (null !== ss && (null === Cs || !ss.contains(Cs.target))) return;
        const ts = this.deps.now();
        this.lastEventMs = ts, null === this.timer && (this.burstStartMs = ts, this.burstInGame = this.deps.inGame(), this.burstTouch = Cs, this.timer = setTimeout(this.settle, Es));
        const ks = this.deps.read();
        this.low = Ms(this.low, ks, Math.min), this.high = Ms(this.high, ks, Math.max), this.innerScrolled = null !== ss && void 0 !== ss ? ss : this.innerScrolled
      }
    }

    function Ss() {
      let ss = null;
      const Cs = new As({
        read: qs,
        inGame: () => "inGame" === ks.c.get("gameState"),
        lastTouch: () => ss,
        log: ss => {
          (0, os.k)("scroll", ss)
        },
        now: () => performance.now()
      });
      document.addEventListener("touchstart", (Cs => {
        if (Cs.target instanceof Element) {
          const ts = Xs(Cs.target, (ss => getComputedStyle(ss).touchAction));
          ss = {
            target: Cs.target,
            text: ts,
            atMs: performance.now()
          }
        }
      }), {
        capture: !0,
        passive: !0
      }), document.addEventListener("scroll", (ss => {
        Cs.moved(ss.target instanceof Element ? ss.target : null)
      }), {
        capture: !0,
        passive: !0
      });
      const ts = () => {
        Cs.moved()
      };
      window.addEventListener("resize", ts, {
        passive: !0
      }), window.visualViewport.addEventListener("scroll", ts, {
        passive: !0
      }), window.visualViewport.addEventListener("resize", ts, {
        passive: !0
      })
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);