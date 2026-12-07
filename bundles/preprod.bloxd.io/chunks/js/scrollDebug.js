export const id = 67;
export const ids = [67];
export const modules = {
  6681: (bb, Lb, Qb) => {
    Qb.r(Lb), Qb.d(Lb, {
      MAX_LINES: () => rb,
      MAX_SETTLE_MS: () => Sb,
      SETTLE_MS: () => Hb,
      ScrollDebugLog: () => Nb,
      changeText: () => kb,
      elementText: () => ab,
      fullStateText: () => Tb,
      startScrollDebug: () => sb,
      touchedText: () => lb
    });
    var Yb = Qb(23),
      Vb = Qb(4419);
    const Hb = 300,
      Sb = 2e3,
      rb = 40,
      fb = 2,
      mb = {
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
      Ab = Object.keys(mb),
      Fb = new Set(["scrollHeight", "innerHeight"]);

    function wb(bb, Lb) {
      const Qb = 10 ** Lb;
      return Math.round(bb * Qb) / Qb
    }

    function Xb() {
      const bb = window.visualViewport;
      return {
        vvOffsetTop: wb(bb.offsetTop, 1),
        vvOffsetLeft: wb(bb.offsetLeft, 1),
        vvPageTop: wb(bb.pageTop, 1),
        vvPageLeft: wb(bb.pageLeft, 1),
        vvHeight: wb(bb.height, 1),
        vvScale: wb(bb.scale, 3),
        scrollX: wb(window.scrollX, 1),
        scrollY: wb(window.scrollY, 1),
        scrollHeight: document.documentElement.scrollHeight,
        innerHeight: window.innerHeight
      }
    }

    function Gb(bb, Lb) {
      return `${mb[bb]} ${Lb}`
    }

    function Tb(bb) {
      return Ab.map((Lb => Gb(Lb, String(bb[Lb])))).join(", ")
    }

    function kb(bb, Lb, Qb, Yb) {
      return Ab.flatMap((Vb => {
        const Hb = bb[Vb] !== Lb[Vb],
          Sb = Qb[Vb] < Math.min(bb[Vb], Lb[Vb]) || Yb[Vb] > Math.max(bb[Vb], Lb[Vb]);
        if (!Hb && !Sb && !Fb.has(Vb)) return [];
        return [Gb(Vb, `${Hb?`${bb[Vb]} -> ${Lb[Vb]}`:String(Lb[Vb])}${Sb?` (via ${Qb[Vb]}..${Yb[Vb]})`:""}`)]
      })).join(", ")
    }

    function ib(bb, Lb, Qb) {
      return Object.fromEntries(Ab.map((Yb => [Yb, Qb(bb[Yb], Lb[Yb])])))
    }

    function ab(bb) {
      var Lb;
      const Qb = (null !== (Lb = bb.getAttribute("class")) && void 0 !== Lb ? Lb : "").trim().replace(/\s+/g, ".").slice(0, 40);
      return `${bb.tagName.toLowerCase()}${Qb?`.${Qb}`:""}`
    }

    function lb(bb, Lb) {
      const Qb = [];
      for (let Yb = bb.parentElement; null !== Yb && Qb.length < fb; Yb = Yb.parentElement) {
        const bb = Lb(Yb);
        "auto" !== bb && Qb.push(`${bb} on ${ab(Yb)}`)
      }
      return `${ab(bb)} touch-action ${Lb(bb)}${Qb.length>0?` (${Qb.join(", ")})`:""}`
    }
    class Nb {
      constructor(bb) {
        this.deps = bb, this.last = void 0, this.low = void 0, this.high = void 0, this.innerScrolled = null, this.burstInGame = !1, this.burstTouch = null, this.lines = 0, this.capped = !1, this.burstStartMs = 0, this.lastEventMs = 0, this.timer = null, this.settle = () => {
          const bb = this.deps.now(),
            Lb = bb - this.lastEventMs;
          if (Lb < Hb && bb - this.burstStartMs < Sb) return void(this.timer = setTimeout(this.settle, Hb - Lb));
          this.timer = null;
          const Qb = this.deps.read(),
            {
              last: Yb,
              innerScrolled: Vb,
              burstTouch: fb
            } = this,
            mb = ib(this.low, Qb, Math.min),
            Fb = ib(this.high, Qb, Math.max);
          if (this.last = Qb, this.low = Qb, this.high = Qb, this.innerScrolled = null, Xb = mb, Gb = Fb, Ab.every((bb => Xb[bb] === Gb[bb])) || !this.burstInGame || !this.deps.inGame()) return;
          var Xb, Gb;
          if (this.lines === rb) return this.capped = !0, void this.deps.log(`further changes unlogged: ${rb} lines logged`);
          this.lines++;
          const Tb = null === fb ? "no touch yet" : `touch on ${fb.text}, ${Math.round(this.burstStartMs-fb.atMs)} ms before`,
            lb = null === Vb ? "" : `; inner scroll ${ab(Vb)} scrollTop ${wb(Vb.scrollTop,1)}`;
          this.deps.log(`moved over ${Math.round(bb-this.burstStartMs)} ms; ${Tb}${lb}: ${kb(Yb,Qb,mb,Fb)}`)
        }, this.last = bb.read(), this.low = this.last, this.high = this.last, bb.log(`start: ${Tb(this.last)}`)
      }
      moved() {
        let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        if (this.capped) return;
        const Lb = null === this.timer ? this.deps.lastTouch() : this.burstTouch;
        if (null !== bb && (null === Lb || !bb.contains(Lb.target))) return;
        const Qb = this.deps.now();
        this.lastEventMs = Qb, null === this.timer && (this.burstStartMs = Qb, this.burstInGame = this.deps.inGame(), this.burstTouch = Lb, this.timer = setTimeout(this.settle, Hb));
        const Yb = this.deps.read();
        this.low = ib(this.low, Yb, Math.min), this.high = ib(this.high, Yb, Math.max), this.innerScrolled = null !== bb && void 0 !== bb ? bb : this.innerScrolled
      }
    }

    function sb() {
      let bb = null;
      const Lb = new Nb({
        read: Xb,
        inGame: () => "inGame" === Yb.c.get("gameState"),
        lastTouch: () => bb,
        log: bb => {
          (0, Vb.j)("scroll", bb)
        },
        now: () => performance.now()
      });
      document.addEventListener("touchstart", (Lb => {
        if (Lb.target instanceof Element) {
          const Qb = lb(Lb.target, (bb => getComputedStyle(bb).touchAction));
          bb = {
            target: Lb.target,
            text: Qb,
            atMs: performance.now()
          }
        }
      }), {
        capture: !0,
        passive: !0
      }), document.addEventListener("scroll", (bb => {
        Lb.moved(bb.target instanceof Element ? bb.target : null)
      }), {
        capture: !0,
        passive: !0
      });
      const Qb = () => {
        Lb.moved()
      };
      window.addEventListener("resize", Qb, {
        passive: !0
      }), window.visualViewport.addEventListener("scroll", Qb, {
        passive: !0
      }), window.visualViewport.addEventListener("resize", Qb, {
        passive: !0
      })
    }
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);