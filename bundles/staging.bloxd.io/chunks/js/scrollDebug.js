export const id = 61;
export const ids = [61];
export const modules = {
  5568: (JJ, ZJ, cJ) => {
    cJ.r(ZJ), cJ.d(ZJ, {
      MAX_LINES: () => PJ,
      MAX_SETTLE_MS: () => WJ,
      SETTLE_MS: () => nJ,
      ScrollDebugLog: () => IJ,
      changeText: () => gJ,
      elementText: () => qJ,
      fullStateText: () => tJ,
      startScrollDebug: () => wJ,
      touchedText: () => jJ
    });
    var eJ = cJ(16),
      sJ = cJ(4010);
    const nJ = 300,
      WJ = 2e3,
      PJ = 40,
      xJ = 2,
      FJ = {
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
      iJ = Object.keys(FJ),
      hJ = new Set(["scrollHeight", "innerHeight"]);

    function SJ(JJ, ZJ) {
      const cJ = 10 ** ZJ;
      return Math.round(JJ * cJ) / cJ
    }

    function RJ() {
      const JJ = window.visualViewport;
      return {
        vvOffsetTop: SJ(JJ.offsetTop, 1),
        vvOffsetLeft: SJ(JJ.offsetLeft, 1),
        vvPageTop: SJ(JJ.pageTop, 1),
        vvPageLeft: SJ(JJ.pageLeft, 1),
        vvHeight: SJ(JJ.height, 1),
        vvScale: SJ(JJ.scale, 3),
        scrollX: SJ(window.scrollX, 1),
        scrollY: SJ(window.scrollY, 1),
        scrollHeight: document.documentElement.scrollHeight,
        innerHeight: window.innerHeight
      }
    }

    function CJ(JJ, ZJ) {
      return `${FJ[JJ]} ${ZJ}`
    }

    function tJ(JJ) {
      return iJ.map((ZJ => CJ(ZJ, String(JJ[ZJ])))).join(", ")
    }

    function gJ(JJ, ZJ, cJ, eJ) {
      return iJ.flatMap((sJ => {
        const nJ = JJ[sJ] !== ZJ[sJ],
          WJ = cJ[sJ] < Math.min(JJ[sJ], ZJ[sJ]) || eJ[sJ] > Math.max(JJ[sJ], ZJ[sJ]);
        if (!nJ && !WJ && !hJ.has(sJ)) return [];
        return [CJ(sJ, `${nJ?`${JJ[sJ]} -> ${ZJ[sJ]}`:String(ZJ[sJ])}${WJ?` (via ${cJ[sJ]}..${eJ[sJ]})`:""}`)]
      })).join(", ")
    }

    function pJ(JJ, ZJ, cJ) {
      return Object.fromEntries(iJ.map((eJ => [eJ, cJ(JJ[eJ], ZJ[eJ])])))
    }

    function qJ(JJ) {
      var ZJ;
      const cJ = (null !== (ZJ = JJ.getAttribute("class")) && void 0 !== ZJ ? ZJ : "").trim().replace(/\s+/g, ".").slice(0, 40);
      return `${JJ.tagName.toLowerCase()}${cJ?`.${cJ}`:""}`
    }

    function jJ(JJ, ZJ) {
      const cJ = [];
      for (let eJ = JJ.parentElement; null !== eJ && cJ.length < xJ; eJ = eJ.parentElement) {
        const JJ = ZJ(eJ);
        "auto" !== JJ && cJ.push(`${JJ} on ${qJ(eJ)}`)
      }
      return `${qJ(JJ)} touch-action ${ZJ(JJ)}${cJ.length>0?` (${cJ.join(", ")})`:""}`
    }
    class IJ {
      constructor(JJ) {
        this.deps = JJ, this.last = void 0, this.low = void 0, this.high = void 0, this.innerScrolled = null, this.burstInGame = !1, this.burstTouch = null, this.lines = 0, this.capped = !1, this.burstStartMs = 0, this.lastEventMs = 0, this.timer = null, this.settle = () => {
          const JJ = this.deps.now(),
            ZJ = JJ - this.lastEventMs;
          if (ZJ < nJ && JJ - this.burstStartMs < WJ) return void(this.timer = setTimeout(this.settle, nJ - ZJ));
          this.timer = null;
          const cJ = this.deps.read(),
            {
              last: eJ,
              innerScrolled: sJ,
              burstTouch: xJ
            } = this,
            FJ = pJ(this.low, cJ, Math.min),
            hJ = pJ(this.high, cJ, Math.max);
          if (this.last = cJ, this.low = cJ, this.high = cJ, this.innerScrolled = null, RJ = FJ, CJ = hJ, iJ.every((JJ => RJ[JJ] === CJ[JJ])) || !this.burstInGame || !this.deps.inGame()) return;
          var RJ, CJ;
          if (this.lines === PJ) return this.capped = !0, void this.deps.log(`further changes unlogged: ${PJ} lines logged`);
          this.lines++;
          const tJ = null === xJ ? "no touch yet" : `touch on ${xJ.text}, ${Math.round(this.burstStartMs-xJ.atMs)} ms before`,
            jJ = null === sJ ? "" : `; inner scroll ${qJ(sJ)} scrollTop ${SJ(sJ.scrollTop,1)}`;
          this.deps.log(`moved over ${Math.round(JJ-this.burstStartMs)} ms; ${tJ}${jJ}: ${gJ(eJ,cJ,FJ,hJ)}`)
        }, this.last = JJ.read(), this.low = this.last, this.high = this.last, JJ.log(`start: ${tJ(this.last)}`)
      }
      moved() {
        let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        if (this.capped) return;
        const ZJ = null === this.timer ? this.deps.lastTouch() : this.burstTouch;
        if (null !== JJ && (null === ZJ || !JJ.contains(ZJ.target))) return;
        const cJ = this.deps.now();
        this.lastEventMs = cJ, null === this.timer && (this.burstStartMs = cJ, this.burstInGame = this.deps.inGame(), this.burstTouch = ZJ, this.timer = setTimeout(this.settle, nJ));
        const eJ = this.deps.read();
        this.low = pJ(this.low, eJ, Math.min), this.high = pJ(this.high, eJ, Math.max), this.innerScrolled = null !== JJ && void 0 !== JJ ? JJ : this.innerScrolled
      }
    }

    function wJ() {
      let JJ = null;
      const ZJ = new IJ({
        read: RJ,
        inGame: () => "inGame" === eJ.d.get("gameState"),
        lastTouch: () => JJ,
        log: JJ => {
          (0, sJ.l)("scroll", JJ)
        },
        now: () => performance.now()
      });
      document.addEventListener("touchstart", (ZJ => {
        if (ZJ.target instanceof Element) {
          const cJ = jJ(ZJ.target, (JJ => getComputedStyle(JJ).touchAction));
          JJ = {
            target: ZJ.target,
            text: cJ,
            atMs: performance.now()
          }
        }
      }), {
        capture: !0,
        passive: !0
      }), document.addEventListener("scroll", (JJ => {
        ZJ.moved(JJ.target instanceof Element ? JJ.target : null)
      }), {
        capture: !0,
        passive: !0
      });
      const cJ = () => {
        ZJ.moved()
      };
      window.addEventListener("resize", cJ, {
        passive: !0
      }), window.visualViewport.addEventListener("scroll", cJ, {
        passive: !0
      }), window.visualViewport.addEventListener("resize", cJ, {
        passive: !0
      })
    }
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);