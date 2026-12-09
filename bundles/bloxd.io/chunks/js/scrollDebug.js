export const id = 67;
export const ids = [67];
export const modules = {
  7002: (tt, pt, ht) => {
    ht.r(pt), ht.d(pt, {
      MAX_LINES: () => Ut,
      MAX_SETTLE_MS: () => bt,
      SETTLE_MS: () => At,
      ScrollDebugLog: () => It,
      changeText: () => Kt,
      elementText: () => qt,
      fullStateText: () => ft,
      startScrollDebug: () => Qt,
      touchedText: () => ot
    });
    var Lt = ht(22),
      Rt = ht(2792);
    const At = 300,
      bt = 2e3,
      Ut = 40,
      Gt = 2,
      et = {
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
      kt = Object.keys(et),
      mt = new Set(["scrollHeight", "innerHeight"]);

    function Tt(tt, pt) {
      const ht = 10 ** pt;
      return Math.round(tt * ht) / ht
    }

    function Ot() {
      const tt = window.visualViewport;
      return {
        vvOffsetTop: Tt(tt.offsetTop, 1),
        vvOffsetLeft: Tt(tt.offsetLeft, 1),
        vvPageTop: Tt(tt.pageTop, 1),
        vvPageLeft: Tt(tt.pageLeft, 1),
        vvHeight: Tt(tt.height, 1),
        vvScale: Tt(tt.scale, 3),
        scrollX: Tt(window.scrollX, 1),
        scrollY: Tt(window.scrollY, 1),
        scrollHeight: document.documentElement.scrollHeight,
        innerHeight: window.innerHeight
      }
    }

    function rt(tt, pt) {
      return `${et[tt]} ${pt}`
    }

    function ft(tt) {
      return kt.map((pt => rt(pt, String(tt[pt])))).join(", ")
    }

    function Kt(tt, pt, ht, Lt) {
      return kt.flatMap((Rt => {
        const At = tt[Rt] !== pt[Rt],
          bt = ht[Rt] < Math.min(tt[Rt], pt[Rt]) || Lt[Rt] > Math.max(tt[Rt], pt[Rt]);
        if (!At && !bt && !mt.has(Rt)) return [];
        return [rt(Rt, `${At?`${tt[Rt]} -> ${pt[Rt]}`:String(pt[Rt])}${bt?` (via ${ht[Rt]}..${Lt[Rt]})`:""}`)]
      })).join(", ")
    }

    function it(tt, pt, ht) {
      return Object.fromEntries(kt.map((Lt => [Lt, ht(tt[Lt], pt[Lt])])))
    }

    function qt(tt) {
      var pt;
      const ht = (null !== (pt = tt.getAttribute("class")) && void 0 !== pt ? pt : "").trim().replace(/\s+/g, ".").slice(0, 40);
      return `${tt.tagName.toLowerCase()}${ht?`.${ht}`:""}`
    }

    function ot(tt, pt) {
      const ht = [];
      for (let Lt = tt.parentElement; null !== Lt && ht.length < Gt; Lt = Lt.parentElement) {
        const tt = pt(Lt);
        "auto" !== tt && ht.push(`${tt} on ${qt(Lt)}`)
      }
      return `${qt(tt)} touch-action ${pt(tt)}${ht.length>0?` (${ht.join(", ")})`:""}`
    }
    class It {
      constructor(tt) {
        this.deps = tt, this.last = void 0, this.low = void 0, this.high = void 0, this.innerScrolled = null, this.burstInGame = !1, this.burstTouch = null, this.lines = 0, this.capped = !1, this.burstStartMs = 0, this.lastEventMs = 0, this.timer = null, this.settle = () => {
          const tt = this.deps.now(),
            pt = tt - this.lastEventMs;
          if (pt < At && tt - this.burstStartMs < bt) return void(this.timer = setTimeout(this.settle, At - pt));
          this.timer = null;
          const ht = this.deps.read(),
            {
              last: Lt,
              innerScrolled: Rt,
              burstTouch: Gt
            } = this,
            et = it(this.low, ht, Math.min),
            mt = it(this.high, ht, Math.max);
          if (this.last = ht, this.low = ht, this.high = ht, this.innerScrolled = null, Ot = et, rt = mt, kt.every((tt => Ot[tt] === rt[tt])) || !this.burstInGame || !this.deps.inGame()) return;
          var Ot, rt;
          if (this.lines === Ut) return this.capped = !0, void this.deps.log(`further changes unlogged: ${Ut} lines logged`);
          this.lines++;
          const ft = null === Gt ? "no touch yet" : `touch on ${Gt.text}, ${Math.round(this.burstStartMs-Gt.atMs)} ms before`,
            ot = null === Rt ? "" : `; inner scroll ${qt(Rt)} scrollTop ${Tt(Rt.scrollTop,1)}`;
          this.deps.log(`moved over ${Math.round(tt-this.burstStartMs)} ms; ${ft}${ot}: ${Kt(Lt,ht,et,mt)}`)
        }, this.last = tt.read(), this.low = this.last, this.high = this.last, tt.log(`start: ${ft(this.last)}`)
      }
      moved() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        if (this.capped) return;
        const pt = null === this.timer ? this.deps.lastTouch() : this.burstTouch;
        if (null !== tt && (null === pt || !tt.contains(pt.target))) return;
        const ht = this.deps.now();
        this.lastEventMs = ht, null === this.timer && (this.burstStartMs = ht, this.burstInGame = this.deps.inGame(), this.burstTouch = pt, this.timer = setTimeout(this.settle, At));
        const Lt = this.deps.read();
        this.low = it(this.low, Lt, Math.min), this.high = it(this.high, Lt, Math.max), this.innerScrolled = null !== tt && void 0 !== tt ? tt : this.innerScrolled
      }
    }

    function Qt() {
      let tt = null;
      const pt = new It({
        read: Ot,
        inGame: () => "inGame" === Lt.b.get("gameState"),
        lastTouch: () => tt,
        log: tt => {
          (0, Rt.j)("scroll", tt)
        },
        now: () => performance.now()
      });
      document.addEventListener("touchstart", (pt => {
        if (pt.target instanceof Element) {
          const ht = ot(pt.target, (tt => getComputedStyle(tt).touchAction));
          tt = {
            target: pt.target,
            text: ht,
            atMs: performance.now()
          }
        }
      }), {
        capture: !0,
        passive: !0
      }), document.addEventListener("scroll", (tt => {
        pt.moved(tt.target instanceof Element ? tt.target : null)
      }), {
        capture: !0,
        passive: !0
      });
      const ht = () => {
        pt.moved()
      };
      window.addEventListener("resize", ht, {
        passive: !0
      }), window.visualViewport.addEventListener("scroll", ht, {
        passive: !0
      }), window.visualViewport.addEventListener("resize", ht, {
        passive: !0
      })
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);