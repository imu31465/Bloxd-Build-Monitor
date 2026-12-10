export const id = 68;
export const ids = [68];
export const modules = {
  6825: (rr, Wr, or) => {
    or.r(Wr), or.d(Wr, {
      MAX_LINES: () => dr,
      MAX_SETTLE_MS: () => Zr,
      SETTLE_MS: () => Vr,
      ScrollDebugLog: () => Kr,
      changeText: () => Ur,
      elementText: () => Dr,
      fullStateText: () => Nr,
      startScrollDebug: () => Lr,
      touchedText: () => pr
    });
    var mr = or(20),
      xr = or(2763);
    const Vr = 300,
      Zr = 2e3,
      dr = 40,
      Rr = 2,
      gr = {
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
      Xr = Object.keys(gr),
      nr = new Set(["scrollHeight", "innerHeight"]);

    function Sr(rr, Wr) {
      const or = 10 ** Wr;
      return Math.round(rr * or) / or
    }

    function Er() {
      const rr = window.visualViewport;
      return {
        vvOffsetTop: Sr(rr.offsetTop, 1),
        vvOffsetLeft: Sr(rr.offsetLeft, 1),
        vvPageTop: Sr(rr.pageTop, 1),
        vvPageLeft: Sr(rr.pageLeft, 1),
        vvHeight: Sr(rr.height, 1),
        vvScale: Sr(rr.scale, 3),
        scrollX: Sr(window.scrollX, 1),
        scrollY: Sr(window.scrollY, 1),
        scrollHeight: document.documentElement.scrollHeight,
        innerHeight: window.innerHeight
      }
    }

    function Br(rr, Wr) {
      return `${gr[rr]} ${Wr}`
    }

    function Nr(rr) {
      return Xr.map((Wr => Br(Wr, String(rr[Wr])))).join(", ")
    }

    function Ur(rr, Wr, or, mr) {
      return Xr.flatMap((xr => {
        const Vr = rr[xr] !== Wr[xr],
          Zr = or[xr] < Math.min(rr[xr], Wr[xr]) || mr[xr] > Math.max(rr[xr], Wr[xr]);
        if (!Vr && !Zr && !nr.has(xr)) return [];
        return [Br(xr, `${Vr?`${rr[xr]} -> ${Wr[xr]}`:String(Wr[xr])}${Zr?` (via ${or[xr]}..${mr[xr]})`:""}`)]
      })).join(", ")
    }

    function zr(rr, Wr, or) {
      return Object.fromEntries(Xr.map((mr => [mr, or(rr[mr], Wr[mr])])))
    }

    function Dr(rr) {
      var Wr;
      const or = (null !== (Wr = rr.getAttribute("class")) && void 0 !== Wr ? Wr : "").trim().replace(/\s+/g, ".").slice(0, 40);
      return `${rr.tagName.toLowerCase()}${or?`.${or}`:""}`
    }

    function pr(rr, Wr) {
      const or = [];
      for (let mr = rr.parentElement; null !== mr && or.length < Rr; mr = mr.parentElement) {
        const rr = Wr(mr);
        "auto" !== rr && or.push(`${rr} on ${Dr(mr)}`)
      }
      return `${Dr(rr)} touch-action ${Wr(rr)}${or.length>0?` (${or.join(", ")})`:""}`
    }
    class Kr {
      constructor(rr) {
        this.deps = rr, this.last = void 0, this.low = void 0, this.high = void 0, this.innerScrolled = null, this.burstInGame = !1, this.burstTouch = null, this.lines = 0, this.capped = !1, this.burstStartMs = 0, this.lastEventMs = 0, this.timer = null, this.settle = () => {
          const rr = this.deps.now(),
            Wr = rr - this.lastEventMs;
          if (Wr < Vr && rr - this.burstStartMs < Zr) return void(this.timer = setTimeout(this.settle, Vr - Wr));
          this.timer = null;
          const or = this.deps.read(),
            {
              last: mr,
              innerScrolled: xr,
              burstTouch: Rr
            } = this,
            gr = zr(this.low, or, Math.min),
            nr = zr(this.high, or, Math.max);
          if (this.last = or, this.low = or, this.high = or, this.innerScrolled = null, Er = gr, Br = nr, Xr.every((rr => Er[rr] === Br[rr])) || !this.burstInGame || !this.deps.inGame()) return;
          var Er, Br;
          if (this.lines === dr) return this.capped = !0, void this.deps.log(`further changes unlogged: ${dr} lines logged`);
          this.lines++;
          const Nr = null === Rr ? "no touch yet" : `touch on ${Rr.text}, ${Math.round(this.burstStartMs-Rr.atMs)} ms before`,
            pr = null === xr ? "" : `; inner scroll ${Dr(xr)} scrollTop ${Sr(xr.scrollTop,1)}`;
          this.deps.log(`moved over ${Math.round(rr-this.burstStartMs)} ms; ${Nr}${pr}: ${Ur(mr,or,gr,nr)}`)
        }, this.last = rr.read(), this.low = this.last, this.high = this.last, rr.log(`start: ${Nr(this.last)}`)
      }
      moved() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        if (this.capped) return;
        const Wr = null === this.timer ? this.deps.lastTouch() : this.burstTouch;
        if (null !== rr && (null === Wr || !rr.contains(Wr.target))) return;
        const or = this.deps.now();
        this.lastEventMs = or, null === this.timer && (this.burstStartMs = or, this.burstInGame = this.deps.inGame(), this.burstTouch = Wr, this.timer = setTimeout(this.settle, Vr));
        const mr = this.deps.read();
        this.low = zr(this.low, mr, Math.min), this.high = zr(this.high, mr, Math.max), this.innerScrolled = null !== rr && void 0 !== rr ? rr : this.innerScrolled
      }
    }

    function Lr() {
      let rr = null;
      const Wr = new Kr({
        read: Er,
        inGame: () => "inGame" === mr.d.get("gameState"),
        lastTouch: () => rr,
        log: rr => {
          (0, xr.k)("scroll", rr)
        },
        now: () => performance.now()
      });
      document.addEventListener("touchstart", (Wr => {
        if (Wr.target instanceof Element) {
          const or = pr(Wr.target, (rr => getComputedStyle(rr).touchAction));
          rr = {
            target: Wr.target,
            text: or,
            atMs: performance.now()
          }
        }
      }), {
        capture: !0,
        passive: !0
      }), document.addEventListener("scroll", (rr => {
        Wr.moved(rr.target instanceof Element ? rr.target : null)
      }), {
        capture: !0,
        passive: !0
      });
      const or = () => {
        Wr.moved()
      };
      window.addEventListener("resize", or, {
        passive: !0
      }), window.visualViewport.addEventListener("scroll", or, {
        passive: !0
      }), window.visualViewport.addEventListener("resize", or, {
        passive: !0
      })
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);