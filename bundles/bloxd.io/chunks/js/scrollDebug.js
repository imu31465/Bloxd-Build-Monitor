export const id = 61;
export const ids = [61];
export const modules = {
  5447: (XX, RX, CX) => {
    CX.r(RX), CX.d(RX, {
      MAX_LINES: () => oX,
      MAX_SETTLE_MS: () => AX,
      SETTLE_MS: () => nX,
      ScrollDebugLog: () => uX,
      changeText: () => eX,
      elementText: () => QX,
      fullStateText: () => NX,
      startScrollDebug: () => jX,
      touchedText: () => TX
    });
    var fX = CX(23),
      aX = CX(3947);
    const nX = 300,
      AX = 2e3,
      oX = 40,
      iX = 2,
      LX = {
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
      cX = Object.keys(LX),
      dX = new Set(["scrollHeight", "innerHeight"]);

    function hX(XX, RX) {
      const CX = 10 ** RX;
      return Math.round(XX * CX) / CX
    }

    function PX() {
      const XX = window.visualViewport;
      return {
        vvOffsetTop: hX(XX.offsetTop, 1),
        vvOffsetLeft: hX(XX.offsetLeft, 1),
        vvPageTop: hX(XX.pageTop, 1),
        vvPageLeft: hX(XX.pageLeft, 1),
        vvHeight: hX(XX.height, 1),
        vvScale: hX(XX.scale, 3),
        scrollX: hX(window.scrollX, 1),
        scrollY: hX(window.scrollY, 1),
        scrollHeight: document.documentElement.scrollHeight,
        innerHeight: window.innerHeight
      }
    }

    function GX(XX, RX) {
      return `${LX[XX]} ${RX}`
    }

    function NX(XX) {
      return cX.map((RX => GX(RX, String(XX[RX])))).join(", ")
    }

    function eX(XX, RX, CX, fX) {
      return cX.flatMap((aX => {
        const nX = XX[aX] !== RX[aX],
          AX = CX[aX] < Math.min(XX[aX], RX[aX]) || fX[aX] > Math.max(XX[aX], RX[aX]);
        if (!nX && !AX && !dX.has(aX)) return [];
        return [GX(aX, `${nX?`${XX[aX]} -> ${RX[aX]}`:String(RX[aX])}${AX?` (via ${CX[aX]}..${fX[aX]})`:""}`)]
      })).join(", ")
    }

    function bX(XX, RX, CX) {
      return Object.fromEntries(cX.map((fX => [fX, CX(XX[fX], RX[fX])])))
    }

    function QX(XX) {
      var RX;
      const CX = (null !== (RX = XX.getAttribute("class")) && void 0 !== RX ? RX : "").trim().replace(/\s+/g, ".").slice(0, 40);
      return `${XX.tagName.toLowerCase()}${CX?`.${CX}`:""}`
    }

    function TX(XX, RX) {
      const CX = [];
      for (let fX = XX.parentElement; null !== fX && CX.length < iX; fX = fX.parentElement) {
        const XX = RX(fX);
        "auto" !== XX && CX.push(`${XX} on ${QX(fX)}`)
      }
      return `${QX(XX)} touch-action ${RX(XX)}${CX.length>0?` (${CX.join(", ")})`:""}`
    }
    class uX {
      constructor(XX) {
        this.deps = XX, this.last = void 0, this.low = void 0, this.high = void 0, this.innerScrolled = null, this.burstInGame = !1, this.burstTouch = null, this.lines = 0, this.capped = !1, this.burstStartMs = 0, this.lastEventMs = 0, this.timer = null, this.settle = () => {
          const XX = this.deps.now(),
            RX = XX - this.lastEventMs;
          if (RX < nX && XX - this.burstStartMs < AX) return void(this.timer = setTimeout(this.settle, nX - RX));
          this.timer = null;
          const CX = this.deps.read(),
            {
              last: fX,
              innerScrolled: aX,
              burstTouch: iX
            } = this,
            LX = bX(this.low, CX, Math.min),
            dX = bX(this.high, CX, Math.max);
          if (this.last = CX, this.low = CX, this.high = CX, this.innerScrolled = null, PX = LX, GX = dX, cX.every((XX => PX[XX] === GX[XX])) || !this.burstInGame || !this.deps.inGame()) return;
          var PX, GX;
          if (this.lines === oX) return this.capped = !0, void this.deps.log(`further changes unlogged: ${oX} lines logged`);
          this.lines++;
          const NX = null === iX ? "no touch yet" : `touch on ${iX.text}, ${Math.round(this.burstStartMs-iX.atMs)} ms before`,
            TX = null === aX ? "" : `; inner scroll ${QX(aX)} scrollTop ${hX(aX.scrollTop,1)}`;
          this.deps.log(`moved over ${Math.round(XX-this.burstStartMs)} ms; ${NX}${TX}: ${eX(fX,CX,LX,dX)}`)
        }, this.last = XX.read(), this.low = this.last, this.high = this.last, XX.log(`start: ${NX(this.last)}`)
      }
      moved() {
        let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        if (this.capped) return;
        const RX = null === this.timer ? this.deps.lastTouch() : this.burstTouch;
        if (null !== XX && (null === RX || !XX.contains(RX.target))) return;
        const CX = this.deps.now();
        this.lastEventMs = CX, null === this.timer && (this.burstStartMs = CX, this.burstInGame = this.deps.inGame(), this.burstTouch = RX, this.timer = setTimeout(this.settle, nX));
        const fX = this.deps.read();
        this.low = bX(this.low, fX, Math.min), this.high = bX(this.high, fX, Math.max), this.innerScrolled = null !== XX && void 0 !== XX ? XX : this.innerScrolled
      }
    }

    function jX() {
      let XX = null;
      const RX = new uX({
        read: PX,
        inGame: () => "inGame" === fX.d.get("gameState"),
        lastTouch: () => XX,
        log: XX => {
          (0, aX.n)("scroll", XX)
        },
        now: () => performance.now()
      });
      document.addEventListener("touchstart", (RX => {
        if (RX.target instanceof Element) {
          const CX = TX(RX.target, (XX => getComputedStyle(XX).touchAction));
          XX = {
            target: RX.target,
            text: CX,
            atMs: performance.now()
          }
        }
      }), {
        capture: !0,
        passive: !0
      }), document.addEventListener("scroll", (XX => {
        RX.moved(XX.target instanceof Element ? XX.target : null)
      }), {
        capture: !0,
        passive: !0
      });
      const CX = () => {
        RX.moved()
      };
      window.addEventListener("resize", CX, {
        passive: !0
      }), window.visualViewport.addEventListener("scroll", CX, {
        passive: !0
      }), window.visualViewport.addEventListener("resize", CX, {
        passive: !0
      })
    }
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);