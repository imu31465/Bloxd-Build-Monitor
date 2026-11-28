export const id = 61;
export const ids = [61];
export const modules = {
  5489: (tt, jt, bt) => {
    bt.r(jt), bt.d(jt, {
      MAX_LINES: () => Dt,
      MAX_SETTLE_MS: () => Wt,
      SETTLE_MS: () => Kt,
      ScrollDebugLog: () => zt,
      changeText: () => ot,
      elementText: () => it,
      fullStateText: () => nt,
      startScrollDebug: () => lt,
      touchedText: () => Rt
    });
    var dt = bt(16),
      qt = bt(3942);
    const Kt = 300,
      Wt = 2e3,
      Dt = 40,
      Qt = 2,
      Ct = {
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
      Jt = Object.keys(Ct),
      Vt = new Set(["scrollHeight", "innerHeight"]);

    function pt(tt, jt) {
      const bt = 10 ** jt;
      return Math.round(tt * bt) / bt
    }

    function It() {
      const tt = window.visualViewport;
      return {
        vvOffsetTop: pt(tt.offsetTop, 1),
        vvOffsetLeft: pt(tt.offsetLeft, 1),
        vvPageTop: pt(tt.pageTop, 1),
        vvPageLeft: pt(tt.pageLeft, 1),
        vvHeight: pt(tt.height, 1),
        vvScale: pt(tt.scale, 3),
        scrollX: pt(window.scrollX, 1),
        scrollY: pt(window.scrollY, 1),
        scrollHeight: document.documentElement.scrollHeight,
        innerHeight: window.innerHeight
      }
    }

    function Tt(tt, jt) {
      return `${Ct[tt]} ${jt}`
    }

    function nt(tt) {
      return Jt.map((jt => Tt(jt, String(tt[jt])))).join(", ")
    }

    function ot(tt, jt, bt, dt) {
      return Jt.flatMap((qt => {
        const Kt = tt[qt] !== jt[qt],
          Wt = bt[qt] < Math.min(tt[qt], jt[qt]) || dt[qt] > Math.max(tt[qt], jt[qt]);
        if (!Kt && !Wt && !Vt.has(qt)) return [];
        return [Tt(qt, `${Kt?`${tt[qt]} -> ${jt[qt]}`:String(jt[qt])}${Wt?` (via ${bt[qt]}..${dt[qt]})`:""}`)]
      })).join(", ")
    }

    function rt(tt, jt, bt) {
      return Object.fromEntries(Jt.map((dt => [dt, bt(tt[dt], jt[dt])])))
    }

    function it(tt) {
      var jt;
      const bt = (null !== (jt = tt.getAttribute("class")) && void 0 !== jt ? jt : "").trim().replace(/\s+/g, ".").slice(0, 40);
      return `${tt.tagName.toLowerCase()}${bt?`.${bt}`:""}`
    }

    function Rt(tt, jt) {
      const bt = [];
      for (let dt = tt.parentElement; null !== dt && bt.length < Qt; dt = dt.parentElement) {
        const tt = jt(dt);
        "auto" !== tt && bt.push(`${tt} on ${it(dt)}`)
      }
      return `${it(tt)} touch-action ${jt(tt)}${bt.length>0?` (${bt.join(", ")})`:""}`
    }
    class zt {
      constructor(tt) {
        this.deps = tt, this.last = void 0, this.low = void 0, this.high = void 0, this.innerScrolled = null, this.burstInGame = !1, this.burstTouch = null, this.lines = 0, this.capped = !1, this.burstStartMs = 0, this.lastEventMs = 0, this.timer = null, this.settle = () => {
          const tt = this.deps.now(),
            jt = tt - this.lastEventMs;
          if (jt < Kt && tt - this.burstStartMs < Wt) return void(this.timer = setTimeout(this.settle, Kt - jt));
          this.timer = null;
          const bt = this.deps.read(),
            {
              last: dt,
              innerScrolled: qt,
              burstTouch: Qt
            } = this,
            Ct = rt(this.low, bt, Math.min),
            Vt = rt(this.high, bt, Math.max);
          if (this.last = bt, this.low = bt, this.high = bt, this.innerScrolled = null, It = Ct, Tt = Vt, Jt.every((tt => It[tt] === Tt[tt])) || !this.burstInGame || !this.deps.inGame()) return;
          var It, Tt;
          if (this.lines === Dt) return this.capped = !0, void this.deps.log(`further changes unlogged: ${Dt} lines logged`);
          this.lines++;
          const nt = null === Qt ? "no touch yet" : `touch on ${Qt.text}, ${Math.round(this.burstStartMs-Qt.atMs)} ms before`,
            Rt = null === qt ? "" : `; inner scroll ${it(qt)} scrollTop ${pt(qt.scrollTop,1)}`;
          this.deps.log(`moved over ${Math.round(tt-this.burstStartMs)} ms; ${nt}${Rt}: ${ot(dt,bt,Ct,Vt)}`)
        }, this.last = tt.read(), this.low = this.last, this.high = this.last, tt.log(`start: ${nt(this.last)}`)
      }
      moved() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        if (this.capped) return;
        const jt = null === this.timer ? this.deps.lastTouch() : this.burstTouch;
        if (null !== tt && (null === jt || !tt.contains(jt.target))) return;
        const bt = this.deps.now();
        this.lastEventMs = bt, null === this.timer && (this.burstStartMs = bt, this.burstInGame = this.deps.inGame(), this.burstTouch = jt, this.timer = setTimeout(this.settle, Kt));
        const dt = this.deps.read();
        this.low = rt(this.low, dt, Math.min), this.high = rt(this.high, dt, Math.max), this.innerScrolled = null !== tt && void 0 !== tt ? tt : this.innerScrolled
      }
    }

    function lt() {
      let tt = null;
      const jt = new zt({
        read: It,
        inGame: () => "inGame" === dt.e.get("gameState"),
        lastTouch: () => tt,
        log: tt => {
          (0, qt.k)("scroll", tt)
        },
        now: () => performance.now()
      });
      document.addEventListener("touchstart", (jt => {
        if (jt.target instanceof Element) {
          const bt = Rt(jt.target, (tt => getComputedStyle(tt).touchAction));
          tt = {
            target: jt.target,
            text: bt,
            atMs: performance.now()
          }
        }
      }), {
        capture: !0,
        passive: !0
      }), document.addEventListener("scroll", (tt => {
        jt.moved(tt.target instanceof Element ? tt.target : null)
      }), {
        capture: !0,
        passive: !0
      });
      const bt = () => {
        jt.moved()
      };
      window.addEventListener("resize", bt, {
        passive: !0
      }), window.visualViewport.addEventListener("scroll", bt, {
        passive: !0
      }), window.visualViewport.addEventListener("resize", bt, {
        passive: !0
      })
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);