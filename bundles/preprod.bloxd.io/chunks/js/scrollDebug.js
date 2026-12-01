export const id = 64;
export const ids = [64];
export const modules = {
  5944: (FF, jF, pF) => {
    pF.r(jF), pF.d(jF, {
      MAX_LINES: () => tF,
      MAX_SETTLE_MS: () => WF,
      SETTLE_MS: () => vF,
      ScrollDebugLog: () => DF,
      changeText: () => ZF,
      elementText: () => JF,
      fullStateText: () => sF,
      startScrollDebug: () => hF,
      touchedText: () => RF
    });
    var HF = pF(20),
      oF = pF(4155);
    const vF = 300,
      WF = 2e3,
      tF = 40,
      KF = 2,
      zF = {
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
      CF = Object.keys(zF),
      qF = new Set(["scrollHeight", "innerHeight"]);

    function gF(FF, jF) {
      const pF = 10 ** jF;
      return Math.round(FF * pF) / pF
    }

    function iF() {
      const FF = window.visualViewport;
      return {
        vvOffsetTop: gF(FF.offsetTop, 1),
        vvOffsetLeft: gF(FF.offsetLeft, 1),
        vvPageTop: gF(FF.pageTop, 1),
        vvPageLeft: gF(FF.pageLeft, 1),
        vvHeight: gF(FF.height, 1),
        vvScale: gF(FF.scale, 3),
        scrollX: gF(window.scrollX, 1),
        scrollY: gF(window.scrollY, 1),
        scrollHeight: document.documentElement.scrollHeight,
        innerHeight: window.innerHeight
      }
    }

    function lF(FF, jF) {
      return `${zF[FF]} ${jF}`
    }

    function sF(FF) {
      return CF.map((jF => lF(jF, String(FF[jF])))).join(", ")
    }

    function ZF(FF, jF, pF, HF) {
      return CF.flatMap((oF => {
        const vF = FF[oF] !== jF[oF],
          WF = pF[oF] < Math.min(FF[oF], jF[oF]) || HF[oF] > Math.max(FF[oF], jF[oF]);
        if (!vF && !WF && !qF.has(oF)) return [];
        return [lF(oF, `${vF?`${FF[oF]} -> ${jF[oF]}`:String(jF[oF])}${WF?` (via ${pF[oF]}..${HF[oF]})`:""}`)]
      })).join(", ")
    }

    function yF(FF, jF, pF) {
      return Object.fromEntries(CF.map((HF => [HF, pF(FF[HF], jF[HF])])))
    }

    function JF(FF) {
      var jF;
      const pF = (null !== (jF = FF.getAttribute("class")) && void 0 !== jF ? jF : "").trim().replace(/\s+/g, ".").slice(0, 40);
      return `${FF.tagName.toLowerCase()}${pF?`.${pF}`:""}`
    }

    function RF(FF, jF) {
      const pF = [];
      for (let HF = FF.parentElement; null !== HF && pF.length < KF; HF = HF.parentElement) {
        const FF = jF(HF);
        "auto" !== FF && pF.push(`${FF} on ${JF(HF)}`)
      }
      return `${JF(FF)} touch-action ${jF(FF)}${pF.length>0?` (${pF.join(", ")})`:""}`
    }
    class DF {
      constructor(FF) {
        this.deps = FF, this.last = void 0, this.low = void 0, this.high = void 0, this.innerScrolled = null, this.burstInGame = !1, this.burstTouch = null, this.lines = 0, this.capped = !1, this.burstStartMs = 0, this.lastEventMs = 0, this.timer = null, this.settle = () => {
          const FF = this.deps.now(),
            jF = FF - this.lastEventMs;
          if (jF < vF && FF - this.burstStartMs < WF) return void(this.timer = setTimeout(this.settle, vF - jF));
          this.timer = null;
          const pF = this.deps.read(),
            {
              last: HF,
              innerScrolled: oF,
              burstTouch: KF
            } = this,
            zF = yF(this.low, pF, Math.min),
            qF = yF(this.high, pF, Math.max);
          if (this.last = pF, this.low = pF, this.high = pF, this.innerScrolled = null, iF = zF, lF = qF, CF.every((FF => iF[FF] === lF[FF])) || !this.burstInGame || !this.deps.inGame()) return;
          var iF, lF;
          if (this.lines === tF) return this.capped = !0, void this.deps.log(`further changes unlogged: ${tF} lines logged`);
          this.lines++;
          const sF = null === KF ? "no touch yet" : `touch on ${KF.text}, ${Math.round(this.burstStartMs-KF.atMs)} ms before`,
            RF = null === oF ? "" : `; inner scroll ${JF(oF)} scrollTop ${gF(oF.scrollTop,1)}`;
          this.deps.log(`moved over ${Math.round(FF-this.burstStartMs)} ms; ${sF}${RF}: ${ZF(HF,pF,zF,qF)}`)
        }, this.last = FF.read(), this.low = this.last, this.high = this.last, FF.log(`start: ${sF(this.last)}`)
      }
      moved() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        if (this.capped) return;
        const jF = null === this.timer ? this.deps.lastTouch() : this.burstTouch;
        if (null !== FF && (null === jF || !FF.contains(jF.target))) return;
        const pF = this.deps.now();
        this.lastEventMs = pF, null === this.timer && (this.burstStartMs = pF, this.burstInGame = this.deps.inGame(), this.burstTouch = jF, this.timer = setTimeout(this.settle, vF));
        const HF = this.deps.read();
        this.low = yF(this.low, HF, Math.min), this.high = yF(this.high, HF, Math.max), this.innerScrolled = null !== FF && void 0 !== FF ? FF : this.innerScrolled
      }
    }

    function hF() {
      let FF = null;
      const jF = new DF({
        read: iF,
        inGame: () => "inGame" === HF.e.get("gameState"),
        lastTouch: () => FF,
        log: FF => {
          (0, oF.m)("scroll", FF)
        },
        now: () => performance.now()
      });
      document.addEventListener("touchstart", (jF => {
        if (jF.target instanceof Element) {
          const pF = RF(jF.target, (FF => getComputedStyle(FF).touchAction));
          FF = {
            target: jF.target,
            text: pF,
            atMs: performance.now()
          }
        }
      }), {
        capture: !0,
        passive: !0
      }), document.addEventListener("scroll", (FF => {
        jF.moved(FF.target instanceof Element ? FF.target : null)
      }), {
        capture: !0,
        passive: !0
      });
      const pF = () => {
        jF.moved()
      };
      window.addEventListener("resize", pF, {
        passive: !0
      }), window.visualViewport.addEventListener("scroll", pF, {
        passive: !0
      }), window.visualViewport.addEventListener("resize", pF, {
        passive: !0
      })
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);