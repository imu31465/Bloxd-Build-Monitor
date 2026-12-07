export const id = 67;
export const ids = [67];
export const modules = {
  6677: (xx, px, gx) => {
    gx.r(px), gx.d(px, {
      MAX_LINES: () => Fx,
      MAX_SETTLE_MS: () => bx,
      SETTLE_MS: () => Ux,
      ScrollDebugLog: () => Yx,
      changeText: () => Ix,
      elementText: () => vx,
      fullStateText: () => lx,
      startScrollDebug: () => qx,
      touchedText: () => dx
    });
    var Zx = gx(24),
      Px = gx(4468);
    const Ux = 300,
      bx = 2e3,
      Fx = 40,
      fx = 2,
      zx = {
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
      kx = Object.keys(zx),
      sx = new Set(["scrollHeight", "innerHeight"]);

    function ax(xx, px) {
      const gx = 10 ** px;
      return Math.round(xx * gx) / gx
    }

    function wx() {
      const xx = window.visualViewport;
      return {
        vvOffsetTop: ax(xx.offsetTop, 1),
        vvOffsetLeft: ax(xx.offsetLeft, 1),
        vvPageTop: ax(xx.pageTop, 1),
        vvPageLeft: ax(xx.pageLeft, 1),
        vvHeight: ax(xx.height, 1),
        vvScale: ax(xx.scale, 3),
        scrollX: ax(window.scrollX, 1),
        scrollY: ax(window.scrollY, 1),
        scrollHeight: document.documentElement.scrollHeight,
        innerHeight: window.innerHeight
      }
    }

    function Nx(xx, px) {
      return `${zx[xx]} ${px}`
    }

    function lx(xx) {
      return kx.map((px => Nx(px, String(xx[px])))).join(", ")
    }

    function Ix(xx, px, gx, Zx) {
      return kx.flatMap((Px => {
        const Ux = xx[Px] !== px[Px],
          bx = gx[Px] < Math.min(xx[Px], px[Px]) || Zx[Px] > Math.max(xx[Px], px[Px]);
        if (!Ux && !bx && !sx.has(Px)) return [];
        return [Nx(Px, `${Ux?`${xx[Px]} -> ${px[Px]}`:String(px[Px])}${bx?` (via ${gx[Px]}..${Zx[Px]})`:""}`)]
      })).join(", ")
    }

    function cx(xx, px, gx) {
      return Object.fromEntries(kx.map((Zx => [Zx, gx(xx[Zx], px[Zx])])))
    }

    function vx(xx) {
      var px;
      const gx = (null !== (px = xx.getAttribute("class")) && void 0 !== px ? px : "").trim().replace(/\s+/g, ".").slice(0, 40);
      return `${xx.tagName.toLowerCase()}${gx?`.${gx}`:""}`
    }

    function dx(xx, px) {
      const gx = [];
      for (let Zx = xx.parentElement; null !== Zx && gx.length < fx; Zx = Zx.parentElement) {
        const xx = px(Zx);
        "auto" !== xx && gx.push(`${xx} on ${vx(Zx)}`)
      }
      return `${vx(xx)} touch-action ${px(xx)}${gx.length>0?` (${gx.join(", ")})`:""}`
    }
    class Yx {
      constructor(xx) {
        this.deps = xx, this.last = void 0, this.low = void 0, this.high = void 0, this.innerScrolled = null, this.burstInGame = !1, this.burstTouch = null, this.lines = 0, this.capped = !1, this.burstStartMs = 0, this.lastEventMs = 0, this.timer = null, this.settle = () => {
          const xx = this.deps.now(),
            px = xx - this.lastEventMs;
          if (px < Ux && xx - this.burstStartMs < bx) return void(this.timer = setTimeout(this.settle, Ux - px));
          this.timer = null;
          const gx = this.deps.read(),
            {
              last: Zx,
              innerScrolled: Px,
              burstTouch: fx
            } = this,
            zx = cx(this.low, gx, Math.min),
            sx = cx(this.high, gx, Math.max);
          if (this.last = gx, this.low = gx, this.high = gx, this.innerScrolled = null, wx = zx, Nx = sx, kx.every((xx => wx[xx] === Nx[xx])) || !this.burstInGame || !this.deps.inGame()) return;
          var wx, Nx;
          if (this.lines === Fx) return this.capped = !0, void this.deps.log(`further changes unlogged: ${Fx} lines logged`);
          this.lines++;
          const lx = null === fx ? "no touch yet" : `touch on ${fx.text}, ${Math.round(this.burstStartMs-fx.atMs)} ms before`,
            dx = null === Px ? "" : `; inner scroll ${vx(Px)} scrollTop ${ax(Px.scrollTop,1)}`;
          this.deps.log(`moved over ${Math.round(xx-this.burstStartMs)} ms; ${lx}${dx}: ${Ix(Zx,gx,zx,sx)}`)
        }, this.last = xx.read(), this.low = this.last, this.high = this.last, xx.log(`start: ${lx(this.last)}`)
      }
      moved() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        if (this.capped) return;
        const px = null === this.timer ? this.deps.lastTouch() : this.burstTouch;
        if (null !== xx && (null === px || !xx.contains(px.target))) return;
        const gx = this.deps.now();
        this.lastEventMs = gx, null === this.timer && (this.burstStartMs = gx, this.burstInGame = this.deps.inGame(), this.burstTouch = px, this.timer = setTimeout(this.settle, Ux));
        const Zx = this.deps.read();
        this.low = cx(this.low, Zx, Math.min), this.high = cx(this.high, Zx, Math.max), this.innerScrolled = null !== xx && void 0 !== xx ? xx : this.innerScrolled
      }
    }

    function qx() {
      let xx = null;
      const px = new Yx({
        read: wx,
        inGame: () => "inGame" === Zx.e.get("gameState"),
        lastTouch: () => xx,
        log: xx => {
          (0, Px.i)("scroll", xx)
        },
        now: () => performance.now()
      });
      document.addEventListener("touchstart", (px => {
        if (px.target instanceof Element) {
          const gx = dx(px.target, (xx => getComputedStyle(xx).touchAction));
          xx = {
            target: px.target,
            text: gx,
            atMs: performance.now()
          }
        }
      }), {
        capture: !0,
        passive: !0
      }), document.addEventListener("scroll", (xx => {
        px.moved(xx.target instanceof Element ? xx.target : null)
      }), {
        capture: !0,
        passive: !0
      });
      const gx = () => {
        px.moved()
      };
      window.addEventListener("resize", gx, {
        passive: !0
      }), window.visualViewport.addEventListener("scroll", gx, {
        passive: !0
      }), window.visualViewport.addEventListener("resize", gx, {
        passive: !0
      })
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);