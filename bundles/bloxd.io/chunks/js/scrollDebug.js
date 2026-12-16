export const id = 73;
export const ids = [73];
export const modules = {
  7602: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      MAX_LINES: () => pw,
      MAX_SETTLE_MS: () => jw,
      SETTLE_MS: () => uw,
      ScrollDebugLog: () => sw,
      changeText: () => Zw,
      elementText: () => Ww,
      fullStateText: () => Ew,
      startScrollDebug: () => aw,
      touchedText: () => nw
    });
    var Fw = Uw(18),
      Dw = Uw(1691);
    const uw = 300,
      jw = 2e3,
      pw = 40,
      ow = 2,
      Lw = {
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
      Kw = Object.keys(Lw),
      tw = new Set(["scrollHeight", "innerHeight"]);

    function ew(ww, Pw) {
      const Uw = 10 ** Pw;
      return Math.round(ww * Uw) / Uw
    }

    function Qw() {
      const ww = window.visualViewport;
      return {
        vvOffsetTop: ew(ww.offsetTop, 1),
        vvOffsetLeft: ew(ww.offsetLeft, 1),
        vvPageTop: ew(ww.pageTop, 1),
        vvPageLeft: ew(ww.pageLeft, 1),
        vvHeight: ew(ww.height, 1),
        vvScale: ew(ww.scale, 3),
        scrollX: ew(window.scrollX, 1),
        scrollY: ew(window.scrollY, 1),
        scrollHeight: document.documentElement.scrollHeight,
        innerHeight: window.innerHeight
      }
    }

    function hw(ww, Pw) {
      return `${Lw[ww]} ${Pw}`
    }

    function Ew(ww) {
      return Kw.map((Pw => hw(Pw, String(ww[Pw])))).join(", ")
    }

    function Zw(ww, Pw, Uw, Fw) {
      return Kw.flatMap((Dw => {
        const uw = ww[Dw] !== Pw[Dw],
          jw = Uw[Dw] < Math.min(ww[Dw], Pw[Dw]) || Fw[Dw] > Math.max(ww[Dw], Pw[Dw]);
        if (!uw && !jw && !tw.has(Dw)) return [];
        return [hw(Dw, `${uw?`${ww[Dw]} -> ${Pw[Dw]}`:String(Pw[Dw])}${jw?` (via ${Uw[Dw]}..${Fw[Dw]})`:""}`)]
      })).join(", ")
    }

    function gw(ww, Pw, Uw) {
      return Object.fromEntries(Kw.map((Fw => [Fw, Uw(ww[Fw], Pw[Fw])])))
    }

    function Ww(ww) {
      var Pw;
      const Uw = (null !== (Pw = ww.getAttribute("class")) && void 0 !== Pw ? Pw : "").trim().replace(/\s+/g, ".").slice(0, 40);
      return `${ww.tagName.toLowerCase()}${Uw?`.${Uw}`:""}`
    }

    function nw(ww, Pw) {
      const Uw = [];
      for (let Fw = ww.parentElement; null !== Fw && Uw.length < ow; Fw = Fw.parentElement) {
        const ww = Pw(Fw);
        "auto" !== ww && Uw.push(`${ww} on ${Ww(Fw)}`)
      }
      return `${Ww(ww)} touch-action ${Pw(ww)}${Uw.length>0?` (${Uw.join(", ")})`:""}`
    }
    class sw {
      constructor(ww) {
        this.deps = ww, this.last = void 0, this.low = void 0, this.high = void 0, this.innerScrolled = null, this.burstInGame = !1, this.burstTouch = null, this.lines = 0, this.capped = !1, this.burstStartMs = 0, this.lastEventMs = 0, this.timer = null, this.settle = () => {
          const ww = this.deps.now(),
            Pw = ww - this.lastEventMs;
          if (Pw < uw && ww - this.burstStartMs < jw) return void(this.timer = setTimeout(this.settle, uw - Pw));
          this.timer = null;
          const Uw = this.deps.read(),
            {
              last: Fw,
              innerScrolled: Dw,
              burstTouch: ow
            } = this,
            Lw = gw(this.low, Uw, Math.min),
            tw = gw(this.high, Uw, Math.max);
          if (this.last = Uw, this.low = Uw, this.high = Uw, this.innerScrolled = null, Qw = Lw, hw = tw, Kw.every((ww => Qw[ww] === hw[ww])) || !this.burstInGame || !this.deps.inGame()) return;
          var Qw, hw;
          if (this.lines === pw) return this.capped = !0, void this.deps.log(`further changes unlogged: ${pw} lines logged`);
          this.lines++;
          const Ew = null === ow ? "no touch yet" : `touch on ${ow.text}, ${Math.round(this.burstStartMs-ow.atMs)} ms before`,
            nw = null === Dw ? "" : `; inner scroll ${Ww(Dw)} scrollTop ${ew(Dw.scrollTop,1)}`;
          this.deps.log(`moved over ${Math.round(ww-this.burstStartMs)} ms; ${Ew}${nw}: ${Zw(Fw,Uw,Lw,tw)}`)
        }, this.last = ww.read(), this.low = this.last, this.high = this.last, ww.log(`start: ${Ew(this.last)}`)
      }
      moved() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        if (this.capped) return;
        const Pw = null === this.timer ? this.deps.lastTouch() : this.burstTouch;
        if (null !== ww && (null === Pw || !ww.contains(Pw.target))) return;
        const Uw = this.deps.now();
        this.lastEventMs = Uw, null === this.timer && (this.burstStartMs = Uw, this.burstInGame = this.deps.inGame(), this.burstTouch = Pw, this.timer = setTimeout(this.settle, uw));
        const Fw = this.deps.read();
        this.low = gw(this.low, Fw, Math.min), this.high = gw(this.high, Fw, Math.max), this.innerScrolled = null !== ww && void 0 !== ww ? ww : this.innerScrolled
      }
    }

    function aw() {
      let ww = null;
      const Pw = new sw({
        read: Qw,
        inGame: () => "inGame" === Fw.d.get("gameState"),
        lastTouch: () => ww,
        log: ww => {
          (0, Dw.i)("scroll", ww)
        },
        now: () => performance.now()
      });
      document.addEventListener("touchstart", (Pw => {
        if (Pw.target instanceof Element) {
          const Uw = nw(Pw.target, (ww => getComputedStyle(ww).touchAction));
          ww = {
            target: Pw.target,
            text: Uw,
            atMs: performance.now()
          }
        }
      }), {
        capture: !0,
        passive: !0
      }), document.addEventListener("scroll", (ww => {
        Pw.moved(ww.target instanceof Element ? ww.target : null)
      }), {
        capture: !0,
        passive: !0
      });
      const Uw = () => {
        Pw.moved()
      };
      window.addEventListener("resize", Uw, {
        passive: !0
      }), window.visualViewport.addEventListener("scroll", Uw, {
        passive: !0
      }), window.visualViewport.addEventListener("resize", Uw, {
        passive: !0
      })
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);