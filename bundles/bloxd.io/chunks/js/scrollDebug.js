export const id = 73;
export const ids = [73];
export const modules = {
  7679: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      MAX_LINES: () => gI,
      MAX_SETTLE_MS: () => EI,
      SETTLE_MS: () => mI,
      ScrollDebugLog: () => hI,
      changeText: () => LI,
      elementText: () => HI,
      fullStateText: () => DI,
      startScrollDebug: () => ZI,
      touchedText: () => qI
    });
    var pI = iI(12),
      rI = iI(1746);
    const mI = 300,
      EI = 2e3,
      gI = 40,
      wI = 2,
      MI = {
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
      uI = Object.keys(MI),
      xI = new Set(["scrollHeight", "innerHeight"]);

    function kI(II, JI) {
      const iI = 10 ** JI;
      return Math.round(II * iI) / iI
    }

    function eI() {
      const II = window.visualViewport;
      return {
        vvOffsetTop: kI(II.offsetTop, 1),
        vvOffsetLeft: kI(II.offsetLeft, 1),
        vvPageTop: kI(II.pageTop, 1),
        vvPageLeft: kI(II.pageLeft, 1),
        vvHeight: kI(II.height, 1),
        vvScale: kI(II.scale, 3),
        scrollX: kI(window.scrollX, 1),
        scrollY: kI(window.scrollY, 1),
        scrollHeight: document.documentElement.scrollHeight,
        innerHeight: window.innerHeight
      }
    }

    function PI(II, JI) {
      return `${MI[II]} ${JI}`
    }

    function DI(II) {
      return uI.map((JI => PI(JI, String(II[JI])))).join(", ")
    }

    function LI(II, JI, iI, pI) {
      return uI.flatMap((rI => {
        const mI = II[rI] !== JI[rI],
          EI = iI[rI] < Math.min(II[rI], JI[rI]) || pI[rI] > Math.max(II[rI], JI[rI]);
        if (!mI && !EI && !xI.has(rI)) return [];
        return [PI(rI, `${mI?`${II[rI]} -> ${JI[rI]}`:String(JI[rI])}${EI?` (via ${iI[rI]}..${pI[rI]})`:""}`)]
      })).join(", ")
    }

    function XI(II, JI, iI) {
      return Object.fromEntries(uI.map((pI => [pI, iI(II[pI], JI[pI])])))
    }

    function HI(II) {
      var JI;
      const iI = (null !== (JI = II.getAttribute("class")) && void 0 !== JI ? JI : "").trim().replace(/\s+/g, ".").slice(0, 40);
      return `${II.tagName.toLowerCase()}${iI?`.${iI}`:""}`
    }

    function qI(II, JI) {
      const iI = [];
      for (let pI = II.parentElement; null !== pI && iI.length < wI; pI = pI.parentElement) {
        const II = JI(pI);
        "auto" !== II && iI.push(`${II} on ${HI(pI)}`)
      }
      return `${HI(II)} touch-action ${JI(II)}${iI.length>0?` (${iI.join(", ")})`:""}`
    }
    class hI {
      constructor(II) {
        this.deps = II, this.last = void 0, this.low = void 0, this.high = void 0, this.innerScrolled = null, this.burstInGame = !1, this.burstTouch = null, this.lines = 0, this.capped = !1, this.burstStartMs = 0, this.lastEventMs = 0, this.timer = null, this.settle = () => {
          const II = this.deps.now(),
            JI = II - this.lastEventMs;
          if (JI < mI && II - this.burstStartMs < EI) return void(this.timer = setTimeout(this.settle, mI - JI));
          this.timer = null;
          const iI = this.deps.read(),
            {
              last: pI,
              innerScrolled: rI,
              burstTouch: wI
            } = this,
            MI = XI(this.low, iI, Math.min),
            xI = XI(this.high, iI, Math.max);
          if (this.last = iI, this.low = iI, this.high = iI, this.innerScrolled = null, eI = MI, PI = xI, uI.every((II => eI[II] === PI[II])) || !this.burstInGame || !this.deps.inGame()) return;
          var eI, PI;
          if (this.lines === gI) return this.capped = !0, void this.deps.log(`further changes unlogged: ${gI} lines logged`);
          this.lines++;
          const DI = null === wI ? "no touch yet" : `touch on ${wI.text}, ${Math.round(this.burstStartMs-wI.atMs)} ms before`,
            qI = null === rI ? "" : `; inner scroll ${HI(rI)} scrollTop ${kI(rI.scrollTop,1)}`;
          this.deps.log(`moved over ${Math.round(II-this.burstStartMs)} ms; ${DI}${qI}: ${LI(pI,iI,MI,xI)}`)
        }, this.last = II.read(), this.low = this.last, this.high = this.last, II.log(`start: ${DI(this.last)}`)
      }
      moved() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        if (this.capped) return;
        const JI = null === this.timer ? this.deps.lastTouch() : this.burstTouch;
        if (null !== II && (null === JI || !II.contains(JI.target))) return;
        const iI = this.deps.now();
        this.lastEventMs = iI, null === this.timer && (this.burstStartMs = iI, this.burstInGame = this.deps.inGame(), this.burstTouch = JI, this.timer = setTimeout(this.settle, mI));
        const pI = this.deps.read();
        this.low = XI(this.low, pI, Math.min), this.high = XI(this.high, pI, Math.max), this.innerScrolled = null !== II && void 0 !== II ? II : this.innerScrolled
      }
    }

    function ZI() {
      let II = null;
      const JI = new hI({
        read: eI,
        inGame: () => "inGame" === pI.d.get("gameState"),
        lastTouch: () => II,
        log: II => {
          (0, rI.k)("scroll", II)
        },
        now: () => performance.now()
      });
      document.addEventListener("touchstart", (JI => {
        if (JI.target instanceof Element) {
          const iI = qI(JI.target, (II => getComputedStyle(II).touchAction));
          II = {
            target: JI.target,
            text: iI,
            atMs: performance.now()
          }
        }
      }), {
        capture: !0,
        passive: !0
      }), document.addEventListener("scroll", (II => {
        JI.moved(II.target instanceof Element ? II.target : null)
      }), {
        capture: !0,
        passive: !0
      });
      const iI = () => {
        JI.moved()
      };
      window.addEventListener("resize", iI, {
        passive: !0
      }), window.visualViewport.addEventListener("scroll", iI, {
        passive: !0
      }), window.visualViewport.addEventListener("resize", iI, {
        passive: !0
      })
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);