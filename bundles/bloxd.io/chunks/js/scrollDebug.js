export const id = 62;
export const ids = [62];
export const modules = {
  5854: (xx, Hx, Ox) => {
    Ox.r(Hx), Ox.d(Hx, {
      MAX_LINES: () => Jx,
      MAX_SETTLE_MS: () => cx,
      SETTLE_MS: () => hx,
      ScrollDebugLog: () => ax,
      changeText: () => Nx,
      elementText: () => fx,
      fullStateText: () => jx,
      startScrollDebug: () => Px,
      touchedText: () => Tx
    });
    var rx = Ox(17),
      Kx = Ox(4160);
    const hx = 300,
      cx = 2e3,
      Jx = 40,
      tx = 2,
      Sx = {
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
      Dx = Object.keys(Sx),
      ox = new Set(["scrollHeight", "innerHeight"]);

    function ix(xx, Hx) {
      const Ox = 10 ** Hx;
      return Math.round(xx * Ox) / Ox
    }

    function Xx() {
      const xx = window.visualViewport;
      return {
        vvOffsetTop: ix(xx.offsetTop, 1),
        vvOffsetLeft: ix(xx.offsetLeft, 1),
        vvPageTop: ix(xx.pageTop, 1),
        vvPageLeft: ix(xx.pageLeft, 1),
        vvHeight: ix(xx.height, 1),
        vvScale: ix(xx.scale, 3),
        scrollX: ix(window.scrollX, 1),
        scrollY: ix(window.scrollY, 1),
        scrollHeight: document.documentElement.scrollHeight,
        innerHeight: window.innerHeight
      }
    }

    function Ix(xx, Hx) {
      return `${Sx[xx]} ${Hx}`
    }

    function jx(xx) {
      return Dx.map((Hx => Ix(Hx, String(xx[Hx])))).join(", ")
    }

    function Nx(xx, Hx, Ox, rx) {
      return Dx.flatMap((Kx => {
        const hx = xx[Kx] !== Hx[Kx],
          cx = Ox[Kx] < Math.min(xx[Kx], Hx[Kx]) || rx[Kx] > Math.max(xx[Kx], Hx[Kx]);
        if (!hx && !cx && !ox.has(Kx)) return [];
        return [Ix(Kx, `${hx?`${xx[Kx]} -> ${Hx[Kx]}`:String(Hx[Kx])}${cx?` (via ${Ox[Kx]}..${rx[Kx]})`:""}`)]
      })).join(", ")
    }

    function Ax(xx, Hx, Ox) {
      return Object.fromEntries(Dx.map((rx => [rx, Ox(xx[rx], Hx[rx])])))
    }

    function fx(xx) {
      var Hx;
      const Ox = (null !== (Hx = xx.getAttribute("class")) && void 0 !== Hx ? Hx : "").trim().replace(/\s+/g, ".").slice(0, 40);
      return `${xx.tagName.toLowerCase()}${Ox?`.${Ox}`:""}`
    }

    function Tx(xx, Hx) {
      const Ox = [];
      for (let rx = xx.parentElement; null !== rx && Ox.length < tx; rx = rx.parentElement) {
        const xx = Hx(rx);
        "auto" !== xx && Ox.push(`${xx} on ${fx(rx)}`)
      }
      return `${fx(xx)} touch-action ${Hx(xx)}${Ox.length>0?` (${Ox.join(", ")})`:""}`
    }
    class ax {
      constructor(xx) {
        this.deps = xx, this.last = void 0, this.low = void 0, this.high = void 0, this.innerScrolled = null, this.burstInGame = !1, this.burstTouch = null, this.lines = 0, this.capped = !1, this.burstStartMs = 0, this.lastEventMs = 0, this.timer = null, this.settle = () => {
          const xx = this.deps.now(),
            Hx = xx - this.lastEventMs;
          if (Hx < hx && xx - this.burstStartMs < cx) return void(this.timer = setTimeout(this.settle, hx - Hx));
          this.timer = null;
          const Ox = this.deps.read(),
            {
              last: rx,
              innerScrolled: Kx,
              burstTouch: tx
            } = this,
            Sx = Ax(this.low, Ox, Math.min),
            ox = Ax(this.high, Ox, Math.max);
          if (this.last = Ox, this.low = Ox, this.high = Ox, this.innerScrolled = null, Xx = Sx, Ix = ox, Dx.every((xx => Xx[xx] === Ix[xx])) || !this.burstInGame || !this.deps.inGame()) return;
          var Xx, Ix;
          if (this.lines === Jx) return this.capped = !0, void this.deps.log(`further changes unlogged: ${Jx} lines logged`);
          this.lines++;
          const jx = null === tx ? "no touch yet" : `touch on ${tx.text}, ${Math.round(this.burstStartMs-tx.atMs)} ms before`,
            Tx = null === Kx ? "" : `; inner scroll ${fx(Kx)} scrollTop ${ix(Kx.scrollTop,1)}`;
          this.deps.log(`moved over ${Math.round(xx-this.burstStartMs)} ms; ${jx}${Tx}: ${Nx(rx,Ox,Sx,ox)}`)
        }, this.last = xx.read(), this.low = this.last, this.high = this.last, xx.log(`start: ${jx(this.last)}`)
      }
      moved() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        if (this.capped) return;
        const Hx = null === this.timer ? this.deps.lastTouch() : this.burstTouch;
        if (null !== xx && (null === Hx || !xx.contains(Hx.target))) return;
        const Ox = this.deps.now();
        this.lastEventMs = Ox, null === this.timer && (this.burstStartMs = Ox, this.burstInGame = this.deps.inGame(), this.burstTouch = Hx, this.timer = setTimeout(this.settle, hx));
        const rx = this.deps.read();
        this.low = Ax(this.low, rx, Math.min), this.high = Ax(this.high, rx, Math.max), this.innerScrolled = null !== xx && void 0 !== xx ? xx : this.innerScrolled
      }
    }

    function Px() {
      let xx = null;
      const Hx = new ax({
        read: Xx,
        inGame: () => "inGame" === rx.b.get("gameState"),
        lastTouch: () => xx,
        log: xx => {
          (0, Kx.j)("scroll", xx)
        },
        now: () => performance.now()
      });
      document.addEventListener("touchstart", (Hx => {
        if (Hx.target instanceof Element) {
          const Ox = Tx(Hx.target, (xx => getComputedStyle(xx).touchAction));
          xx = {
            target: Hx.target,
            text: Ox,
            atMs: performance.now()
          }
        }
      }), {
        capture: !0,
        passive: !0
      }), document.addEventListener("scroll", (xx => {
        Hx.moved(xx.target instanceof Element ? xx.target : null)
      }), {
        capture: !0,
        passive: !0
      });
      const Ox = () => {
        Hx.moved()
      };
      window.addEventListener("resize", Ox, {
        passive: !0
      }), window.visualViewport.addEventListener("scroll", Ox, {
        passive: !0
      }), window.visualViewport.addEventListener("resize", Ox, {
        passive: !0
      })
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);