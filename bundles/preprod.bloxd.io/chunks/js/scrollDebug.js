export const id = 67;
export const ids = [67];
export const modules = {
  6371: (FF, cF, IF) => {
    IF.r(cF), IF.d(cF, {
      MAX_LINES: () => iF,
      MAX_SETTLE_MS: () => uF,
      SETTLE_MS: () => AF,
      ScrollDebugLog: () => tF,
      changeText: () => BF,
      elementText: () => SF,
      fullStateText: () => zF,
      startScrollDebug: () => RF,
      touchedText: () => VF
    });
    var KF = IF(26),
      sF = IF(4290);
    const AF = 300,
      uF = 2e3,
      iF = 40,
      bF = 2,
      oF = {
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
      rF = Object.keys(oF),
      GF = new Set(["scrollHeight", "innerHeight"]);

    function kF(FF, cF) {
      const IF = 10 ** cF;
      return Math.round(FF * IF) / IF
    }

    function QF() {
      const FF = window.visualViewport;
      return {
        vvOffsetTop: kF(FF.offsetTop, 1),
        vvOffsetLeft: kF(FF.offsetLeft, 1),
        vvPageTop: kF(FF.pageTop, 1),
        vvPageLeft: kF(FF.pageLeft, 1),
        vvHeight: kF(FF.height, 1),
        vvScale: kF(FF.scale, 3),
        scrollX: kF(window.scrollX, 1),
        scrollY: kF(window.scrollY, 1),
        scrollHeight: document.documentElement.scrollHeight,
        innerHeight: window.innerHeight
      }
    }

    function YF(FF, cF) {
      return `${oF[FF]} ${cF}`
    }

    function zF(FF) {
      return rF.map((cF => YF(cF, String(FF[cF])))).join(", ")
    }

    function BF(FF, cF, IF, KF) {
      return rF.flatMap((sF => {
        const AF = FF[sF] !== cF[sF],
          uF = IF[sF] < Math.min(FF[sF], cF[sF]) || KF[sF] > Math.max(FF[sF], cF[sF]);
        if (!AF && !uF && !GF.has(sF)) return [];
        return [YF(sF, `${AF?`${FF[sF]} -> ${cF[sF]}`:String(cF[sF])}${uF?` (via ${IF[sF]}..${KF[sF]})`:""}`)]
      })).join(", ")
    }

    function JF(FF, cF, IF) {
      return Object.fromEntries(rF.map((KF => [KF, IF(FF[KF], cF[KF])])))
    }

    function SF(FF) {
      var cF;
      const IF = (null !== (cF = FF.getAttribute("class")) && void 0 !== cF ? cF : "").trim().replace(/\s+/g, ".").slice(0, 40);
      return `${FF.tagName.toLowerCase()}${IF?`.${IF}`:""}`
    }

    function VF(FF, cF) {
      const IF = [];
      for (let KF = FF.parentElement; null !== KF && IF.length < bF; KF = KF.parentElement) {
        const FF = cF(KF);
        "auto" !== FF && IF.push(`${FF} on ${SF(KF)}`)
      }
      return `${SF(FF)} touch-action ${cF(FF)}${IF.length>0?` (${IF.join(", ")})`:""}`
    }
    class tF {
      constructor(FF) {
        this.deps = FF, this.last = void 0, this.low = void 0, this.high = void 0, this.innerScrolled = null, this.burstInGame = !1, this.burstTouch = null, this.lines = 0, this.capped = !1, this.burstStartMs = 0, this.lastEventMs = 0, this.timer = null, this.settle = () => {
          const FF = this.deps.now(),
            cF = FF - this.lastEventMs;
          if (cF < AF && FF - this.burstStartMs < uF) return void(this.timer = setTimeout(this.settle, AF - cF));
          this.timer = null;
          const IF = this.deps.read(),
            {
              last: KF,
              innerScrolled: sF,
              burstTouch: bF
            } = this,
            oF = JF(this.low, IF, Math.min),
            GF = JF(this.high, IF, Math.max);
          if (this.last = IF, this.low = IF, this.high = IF, this.innerScrolled = null, QF = oF, YF = GF, rF.every((FF => QF[FF] === YF[FF])) || !this.burstInGame || !this.deps.inGame()) return;
          var QF, YF;
          if (this.lines === iF) return this.capped = !0, void this.deps.log(`further changes unlogged: ${iF} lines logged`);
          this.lines++;
          const zF = null === bF ? "no touch yet" : `touch on ${bF.text}, ${Math.round(this.burstStartMs-bF.atMs)} ms before`,
            VF = null === sF ? "" : `; inner scroll ${SF(sF)} scrollTop ${kF(sF.scrollTop,1)}`;
          this.deps.log(`moved over ${Math.round(FF-this.burstStartMs)} ms; ${zF}${VF}: ${BF(KF,IF,oF,GF)}`)
        }, this.last = FF.read(), this.low = this.last, this.high = this.last, FF.log(`start: ${zF(this.last)}`)
      }
      moved() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        if (this.capped) return;
        const cF = null === this.timer ? this.deps.lastTouch() : this.burstTouch;
        if (null !== FF && (null === cF || !FF.contains(cF.target))) return;
        const IF = this.deps.now();
        this.lastEventMs = IF, null === this.timer && (this.burstStartMs = IF, this.burstInGame = this.deps.inGame(), this.burstTouch = cF, this.timer = setTimeout(this.settle, AF));
        const KF = this.deps.read();
        this.low = JF(this.low, KF, Math.min), this.high = JF(this.high, KF, Math.max), this.innerScrolled = null !== FF && void 0 !== FF ? FF : this.innerScrolled
      }
    }

    function RF() {
      let FF = null;
      const cF = new tF({
        read: QF,
        inGame: () => "inGame" === KF.c.get("gameState"),
        lastTouch: () => FF,
        log: FF => {
          (0, sF.i)("scroll", FF)
        },
        now: () => performance.now()
      });
      document.addEventListener("touchstart", (cF => {
        if (cF.target instanceof Element) {
          const IF = VF(cF.target, (FF => getComputedStyle(FF).touchAction));
          FF = {
            target: cF.target,
            text: IF,
            atMs: performance.now()
          }
        }
      }), {
        capture: !0,
        passive: !0
      }), document.addEventListener("scroll", (FF => {
        cF.moved(FF.target instanceof Element ? FF.target : null)
      }), {
        capture: !0,
        passive: !0
      });
      const IF = () => {
        cF.moved()
      };
      window.addEventListener("resize", IF, {
        passive: !0
      }), window.visualViewport.addEventListener("scroll", IF, {
        passive: !0
      }), window.visualViewport.addEventListener("resize", IF, {
        passive: !0
      })
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);