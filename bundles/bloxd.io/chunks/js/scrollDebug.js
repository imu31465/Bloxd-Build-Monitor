export const id = 67;
export const ids = [67];
export const modules = {
  6375: (ss, Ms, qs) => {
    qs.r(Ms), qs.d(Ms, {
      MAX_LINES: () => gs,
      MAX_SETTLE_MS: () => bs,
      SETTLE_MS: () => Ys,
      ScrollDebugLog: () => Zs,
      changeText: () => is,
      elementText: () => ts,
      fullStateText: () => Os,
      startScrollDebug: () => Us,
      touchedText: () => Gs
    });
    var Ps = qs(25),
      as = qs(4321);
    const Ys = 300,
      bs = 2e3,
      gs = 40,
      vs = 2,
      Fs = {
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
      zs = Object.keys(Fs),
      Xs = new Set(["scrollHeight", "innerHeight"]);

    function ds(ss, Ms) {
      const qs = 10 ** Ms;
      return Math.round(ss * qs) / qs
    }

    function os() {
      const ss = window.visualViewport;
      return {
        vvOffsetTop: ds(ss.offsetTop, 1),
        vvOffsetLeft: ds(ss.offsetLeft, 1),
        vvPageTop: ds(ss.pageTop, 1),
        vvPageLeft: ds(ss.pageLeft, 1),
        vvHeight: ds(ss.height, 1),
        vvScale: ds(ss.scale, 3),
        scrollX: ds(window.scrollX, 1),
        scrollY: ds(window.scrollY, 1),
        scrollHeight: document.documentElement.scrollHeight,
        innerHeight: window.innerHeight
      }
    }

    function Bs(ss, Ms) {
      return `${Fs[ss]} ${Ms}`
    }

    function Os(ss) {
      return zs.map((Ms => Bs(Ms, String(ss[Ms])))).join(", ")
    }

    function is(ss, Ms, qs, Ps) {
      return zs.flatMap((as => {
        const Ys = ss[as] !== Ms[as],
          bs = qs[as] < Math.min(ss[as], Ms[as]) || Ps[as] > Math.max(ss[as], Ms[as]);
        if (!Ys && !bs && !Xs.has(as)) return [];
        return [Bs(as, `${Ys?`${ss[as]} -> ${Ms[as]}`:String(Ms[as])}${bs?` (via ${qs[as]}..${Ps[as]})`:""}`)]
      })).join(", ")
    }

    function Ds(ss, Ms, qs) {
      return Object.fromEntries(zs.map((Ps => [Ps, qs(ss[Ps], Ms[Ps])])))
    }

    function ts(ss) {
      var Ms;
      const qs = (null !== (Ms = ss.getAttribute("class")) && void 0 !== Ms ? Ms : "").trim().replace(/\s+/g, ".").slice(0, 40);
      return `${ss.tagName.toLowerCase()}${qs?`.${qs}`:""}`
    }

    function Gs(ss, Ms) {
      const qs = [];
      for (let Ps = ss.parentElement; null !== Ps && qs.length < vs; Ps = Ps.parentElement) {
        const ss = Ms(Ps);
        "auto" !== ss && qs.push(`${ss} on ${ts(Ps)}`)
      }
      return `${ts(ss)} touch-action ${Ms(ss)}${qs.length>0?` (${qs.join(", ")})`:""}`
    }
    class Zs {
      constructor(ss) {
        this.deps = ss, this.last = void 0, this.low = void 0, this.high = void 0, this.innerScrolled = null, this.burstInGame = !1, this.burstTouch = null, this.lines = 0, this.capped = !1, this.burstStartMs = 0, this.lastEventMs = 0, this.timer = null, this.settle = () => {
          const ss = this.deps.now(),
            Ms = ss - this.lastEventMs;
          if (Ms < Ys && ss - this.burstStartMs < bs) return void(this.timer = setTimeout(this.settle, Ys - Ms));
          this.timer = null;
          const qs = this.deps.read(),
            {
              last: Ps,
              innerScrolled: as,
              burstTouch: vs
            } = this,
            Fs = Ds(this.low, qs, Math.min),
            Xs = Ds(this.high, qs, Math.max);
          if (this.last = qs, this.low = qs, this.high = qs, this.innerScrolled = null, os = Fs, Bs = Xs, zs.every((ss => os[ss] === Bs[ss])) || !this.burstInGame || !this.deps.inGame()) return;
          var os, Bs;
          if (this.lines === gs) return this.capped = !0, void this.deps.log(`further changes unlogged: ${gs} lines logged`);
          this.lines++;
          const Os = null === vs ? "no touch yet" : `touch on ${vs.text}, ${Math.round(this.burstStartMs-vs.atMs)} ms before`,
            Gs = null === as ? "" : `; inner scroll ${ts(as)} scrollTop ${ds(as.scrollTop,1)}`;
          this.deps.log(`moved over ${Math.round(ss-this.burstStartMs)} ms; ${Os}${Gs}: ${is(Ps,qs,Fs,Xs)}`)
        }, this.last = ss.read(), this.low = this.last, this.high = this.last, ss.log(`start: ${Os(this.last)}`)
      }
      moved() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        if (this.capped) return;
        const Ms = null === this.timer ? this.deps.lastTouch() : this.burstTouch;
        if (null !== ss && (null === Ms || !ss.contains(Ms.target))) return;
        const qs = this.deps.now();
        this.lastEventMs = qs, null === this.timer && (this.burstStartMs = qs, this.burstInGame = this.deps.inGame(), this.burstTouch = Ms, this.timer = setTimeout(this.settle, Ys));
        const Ps = this.deps.read();
        this.low = Ds(this.low, Ps, Math.min), this.high = Ds(this.high, Ps, Math.max), this.innerScrolled = null !== ss && void 0 !== ss ? ss : this.innerScrolled
      }
    }

    function Us() {
      let ss = null;
      const Ms = new Zs({
        read: os,
        inGame: () => "inGame" === Ps.d.get("gameState"),
        lastTouch: () => ss,
        log: ss => {
          (0, as.k)("scroll", ss)
        },
        now: () => performance.now()
      });
      document.addEventListener("touchstart", (Ms => {
        if (Ms.target instanceof Element) {
          const qs = Gs(Ms.target, (ss => getComputedStyle(ss).touchAction));
          ss = {
            target: Ms.target,
            text: qs,
            atMs: performance.now()
          }
        }
      }), {
        capture: !0,
        passive: !0
      }), document.addEventListener("scroll", (ss => {
        Ms.moved(ss.target instanceof Element ? ss.target : null)
      }), {
        capture: !0,
        passive: !0
      });
      const qs = () => {
        Ms.moved()
      };
      window.addEventListener("resize", qs, {
        passive: !0
      }), window.visualViewport.addEventListener("scroll", qs, {
        passive: !0
      }), window.visualViewport.addEventListener("resize", qs, {
        passive: !0
      })
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);