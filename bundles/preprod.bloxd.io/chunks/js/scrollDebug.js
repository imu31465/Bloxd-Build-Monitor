export const id = 67;
export const ids = [67];
export const modules = {
  6295: (II, RI, sI) => {
    sI.r(RI), sI.d(RI, {
      MAX_LINES: () => gI,
      MAX_SETTLE_MS: () => eI,
      SETTLE_MS: () => TI,
      ScrollDebugLog: () => bI,
      changeText: () => XI,
      elementText: () => EI,
      fullStateText: () => qI,
      startScrollDebug: () => xI,
      touchedText: () => kI
    });
    var WI = sI(30),
      QI = sI(4371);
    const TI = 300,
      eI = 2e3,
      gI = 40,
      MI = 2,
      OI = {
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
      lI = Object.keys(OI),
      AI = new Set(["scrollHeight", "innerHeight"]);

    function cI(II, RI) {
      const sI = 10 ** RI;
      return Math.round(II * sI) / sI
    }

    function zI() {
      const II = window.visualViewport;
      return {
        vvOffsetTop: cI(II.offsetTop, 1),
        vvOffsetLeft: cI(II.offsetLeft, 1),
        vvPageTop: cI(II.pageTop, 1),
        vvPageLeft: cI(II.pageLeft, 1),
        vvHeight: cI(II.height, 1),
        vvScale: cI(II.scale, 3),
        scrollX: cI(window.scrollX, 1),
        scrollY: cI(window.scrollY, 1),
        scrollHeight: document.documentElement.scrollHeight,
        innerHeight: window.innerHeight
      }
    }

    function JI(II, RI) {
      return `${OI[II]} ${RI}`
    }

    function qI(II) {
      return lI.map((RI => JI(RI, String(II[RI])))).join(", ")
    }

    function XI(II, RI, sI, WI) {
      return lI.flatMap((QI => {
        const TI = II[QI] !== RI[QI],
          eI = sI[QI] < Math.min(II[QI], RI[QI]) || WI[QI] > Math.max(II[QI], RI[QI]);
        if (!TI && !eI && !AI.has(QI)) return [];
        return [JI(QI, `${TI?`${II[QI]} -> ${RI[QI]}`:String(RI[QI])}${eI?` (via ${sI[QI]}..${WI[QI]})`:""}`)]
      })).join(", ")
    }

    function wI(II, RI, sI) {
      return Object.fromEntries(lI.map((WI => [WI, sI(II[WI], RI[WI])])))
    }

    function EI(II) {
      var RI;
      const sI = (null !== (RI = II.getAttribute("class")) && void 0 !== RI ? RI : "").trim().replace(/\s+/g, ".").slice(0, 40);
      return `${II.tagName.toLowerCase()}${sI?`.${sI}`:""}`
    }

    function kI(II, RI) {
      const sI = [];
      for (let WI = II.parentElement; null !== WI && sI.length < MI; WI = WI.parentElement) {
        const II = RI(WI);
        "auto" !== II && sI.push(`${II} on ${EI(WI)}`)
      }
      return `${EI(II)} touch-action ${RI(II)}${sI.length>0?` (${sI.join(", ")})`:""}`
    }
    class bI {
      constructor(II) {
        this.deps = II, this.last = void 0, this.low = void 0, this.high = void 0, this.innerScrolled = null, this.burstInGame = !1, this.burstTouch = null, this.lines = 0, this.capped = !1, this.burstStartMs = 0, this.lastEventMs = 0, this.timer = null, this.settle = () => {
          const II = this.deps.now(),
            RI = II - this.lastEventMs;
          if (RI < TI && II - this.burstStartMs < eI) return void(this.timer = setTimeout(this.settle, TI - RI));
          this.timer = null;
          const sI = this.deps.read(),
            {
              last: WI,
              innerScrolled: QI,
              burstTouch: MI
            } = this,
            OI = wI(this.low, sI, Math.min),
            AI = wI(this.high, sI, Math.max);
          if (this.last = sI, this.low = sI, this.high = sI, this.innerScrolled = null, zI = OI, JI = AI, lI.every((II => zI[II] === JI[II])) || !this.burstInGame || !this.deps.inGame()) return;
          var zI, JI;
          if (this.lines === gI) return this.capped = !0, void this.deps.log(`further changes unlogged: ${gI} lines logged`);
          this.lines++;
          const qI = null === MI ? "no touch yet" : `touch on ${MI.text}, ${Math.round(this.burstStartMs-MI.atMs)} ms before`,
            kI = null === QI ? "" : `; inner scroll ${EI(QI)} scrollTop ${cI(QI.scrollTop,1)}`;
          this.deps.log(`moved over ${Math.round(II-this.burstStartMs)} ms; ${qI}${kI}: ${XI(WI,sI,OI,AI)}`)
        }, this.last = II.read(), this.low = this.last, this.high = this.last, II.log(`start: ${qI(this.last)}`)
      }
      moved() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        if (this.capped) return;
        const RI = null === this.timer ? this.deps.lastTouch() : this.burstTouch;
        if (null !== II && (null === RI || !II.contains(RI.target))) return;
        const sI = this.deps.now();
        this.lastEventMs = sI, null === this.timer && (this.burstStartMs = sI, this.burstInGame = this.deps.inGame(), this.burstTouch = RI, this.timer = setTimeout(this.settle, TI));
        const WI = this.deps.read();
        this.low = wI(this.low, WI, Math.min), this.high = wI(this.high, WI, Math.max), this.innerScrolled = null !== II && void 0 !== II ? II : this.innerScrolled
      }
    }

    function xI() {
      let II = null;
      const RI = new bI({
        read: zI,
        inGame: () => "inGame" === WI.b.get("gameState"),
        lastTouch: () => II,
        log: II => {
          (0, QI.o)("scroll", II)
        },
        now: () => performance.now()
      });
      document.addEventListener("touchstart", (RI => {
        if (RI.target instanceof Element) {
          const sI = kI(RI.target, (II => getComputedStyle(II).touchAction));
          II = {
            target: RI.target,
            text: sI,
            atMs: performance.now()
          }
        }
      }), {
        capture: !0,
        passive: !0
      }), document.addEventListener("scroll", (II => {
        RI.moved(II.target instanceof Element ? II.target : null)
      }), {
        capture: !0,
        passive: !0
      });
      const sI = () => {
        RI.moved()
      };
      window.addEventListener("resize", sI, {
        passive: !0
      }), window.visualViewport.addEventListener("scroll", sI, {
        passive: !0
      }), window.visualViewport.addEventListener("resize", sI, {
        passive: !0
      })
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);