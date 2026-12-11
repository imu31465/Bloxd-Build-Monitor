export const id = 68;
export const ids = [68];
export const modules = {
  7010: (xx, Ex, Hx) => {
    Hx.r(Ex), Hx.d(Ex, {
      MAX_LINES: () => ox,
      MAX_SETTLE_MS: () => Bx,
      SETTLE_MS: () => vx,
      ScrollDebugLog: () => ux,
      changeText: () => Yx,
      elementText: () => dx,
      fullStateText: () => jx,
      startScrollDebug: () => ax,
      touchedText: () => Gx
    });
    var Kx = Hx(25),
      rx = Hx(2888);
    const vx = 300,
      Bx = 2e3,
      ox = 40,
      fx = 2,
      cx = {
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
      Tx = Object.keys(cx),
      px = new Set(["scrollHeight", "innerHeight"]);

    function hx(xx, Ex) {
      const Hx = 10 ** Ex;
      return Math.round(xx * Hx) / Hx
    }

    function Px() {
      const xx = window.visualViewport;
      return {
        vvOffsetTop: hx(xx.offsetTop, 1),
        vvOffsetLeft: hx(xx.offsetLeft, 1),
        vvPageTop: hx(xx.pageTop, 1),
        vvPageLeft: hx(xx.pageLeft, 1),
        vvHeight: hx(xx.height, 1),
        vvScale: hx(xx.scale, 3),
        scrollX: hx(window.scrollX, 1),
        scrollY: hx(window.scrollY, 1),
        scrollHeight: document.documentElement.scrollHeight,
        innerHeight: window.innerHeight
      }
    }

    function Zx(xx, Ex) {
      return `${cx[xx]} ${Ex}`
    }

    function jx(xx) {
      return Tx.map((Ex => Zx(Ex, String(xx[Ex])))).join(", ")
    }

    function Yx(xx, Ex, Hx, Kx) {
      return Tx.flatMap((rx => {
        const vx = xx[rx] !== Ex[rx],
          Bx = Hx[rx] < Math.min(xx[rx], Ex[rx]) || Kx[rx] > Math.max(xx[rx], Ex[rx]);
        if (!vx && !Bx && !px.has(rx)) return [];
        return [Zx(rx, `${vx?`${xx[rx]} -> ${Ex[rx]}`:String(Ex[rx])}${Bx?` (via ${Hx[rx]}..${Kx[rx]})`:""}`)]
      })).join(", ")
    }

    function Sx(xx, Ex, Hx) {
      return Object.fromEntries(Tx.map((Kx => [Kx, Hx(xx[Kx], Ex[Kx])])))
    }

    function dx(xx) {
      var Ex;
      const Hx = (null !== (Ex = xx.getAttribute("class")) && void 0 !== Ex ? Ex : "").trim().replace(/\s+/g, ".").slice(0, 40);
      return `${xx.tagName.toLowerCase()}${Hx?`.${Hx}`:""}`
    }

    function Gx(xx, Ex) {
      const Hx = [];
      for (let Kx = xx.parentElement; null !== Kx && Hx.length < fx; Kx = Kx.parentElement) {
        const xx = Ex(Kx);
        "auto" !== xx && Hx.push(`${xx} on ${dx(Kx)}`)
      }
      return `${dx(xx)} touch-action ${Ex(xx)}${Hx.length>0?` (${Hx.join(", ")})`:""}`
    }
    class ux {
      constructor(xx) {
        this.deps = xx, this.last = void 0, this.low = void 0, this.high = void 0, this.innerScrolled = null, this.burstInGame = !1, this.burstTouch = null, this.lines = 0, this.capped = !1, this.burstStartMs = 0, this.lastEventMs = 0, this.timer = null, this.settle = () => {
          const xx = this.deps.now(),
            Ex = xx - this.lastEventMs;
          if (Ex < vx && xx - this.burstStartMs < Bx) return void(this.timer = setTimeout(this.settle, vx - Ex));
          this.timer = null;
          const Hx = this.deps.read(),
            {
              last: Kx,
              innerScrolled: rx,
              burstTouch: fx
            } = this,
            cx = Sx(this.low, Hx, Math.min),
            px = Sx(this.high, Hx, Math.max);
          if (this.last = Hx, this.low = Hx, this.high = Hx, this.innerScrolled = null, Px = cx, Zx = px, Tx.every((xx => Px[xx] === Zx[xx])) || !this.burstInGame || !this.deps.inGame()) return;
          var Px, Zx;
          if (this.lines === ox) return this.capped = !0, void this.deps.log(`further changes unlogged: ${ox} lines logged`);
          this.lines++;
          const jx = null === fx ? "no touch yet" : `touch on ${fx.text}, ${Math.round(this.burstStartMs-fx.atMs)} ms before`,
            Gx = null === rx ? "" : `; inner scroll ${dx(rx)} scrollTop ${hx(rx.scrollTop,1)}`;
          this.deps.log(`moved over ${Math.round(xx-this.burstStartMs)} ms; ${jx}${Gx}: ${Yx(Kx,Hx,cx,px)}`)
        }, this.last = xx.read(), this.low = this.last, this.high = this.last, xx.log(`start: ${jx(this.last)}`)
      }
      moved() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        if (this.capped) return;
        const Ex = null === this.timer ? this.deps.lastTouch() : this.burstTouch;
        if (null !== xx && (null === Ex || !xx.contains(Ex.target))) return;
        const Hx = this.deps.now();
        this.lastEventMs = Hx, null === this.timer && (this.burstStartMs = Hx, this.burstInGame = this.deps.inGame(), this.burstTouch = Ex, this.timer = setTimeout(this.settle, vx));
        const Kx = this.deps.read();
        this.low = Sx(this.low, Kx, Math.min), this.high = Sx(this.high, Kx, Math.max), this.innerScrolled = null !== xx && void 0 !== xx ? xx : this.innerScrolled
      }
    }

    function ax() {
      let xx = null;
      const Ex = new ux({
        read: Px,
        inGame: () => "inGame" === Kx.d.get("gameState"),
        lastTouch: () => xx,
        log: xx => {
          (0, rx.m)("scroll", xx)
        },
        now: () => performance.now()
      });
      document.addEventListener("touchstart", (Ex => {
        if (Ex.target instanceof Element) {
          const Hx = Gx(Ex.target, (xx => getComputedStyle(xx).touchAction));
          xx = {
            target: Ex.target,
            text: Hx,
            atMs: performance.now()
          }
        }
      }), {
        capture: !0,
        passive: !0
      }), document.addEventListener("scroll", (xx => {
        Ex.moved(xx.target instanceof Element ? xx.target : null)
      }), {
        capture: !0,
        passive: !0
      });
      const Hx = () => {
        Ex.moved()
      };
      window.addEventListener("resize", Hx, {
        passive: !0
      }), window.visualViewport.addEventListener("scroll", Hx, {
        passive: !0
      }), window.visualViewport.addEventListener("resize", Hx, {
        passive: !0
      })
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);