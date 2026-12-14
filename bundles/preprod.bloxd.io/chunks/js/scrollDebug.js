export const id = 68;
export const ids = [68];
export const modules = {
  7094: (TT, wT, NT) => {
    NT.r(wT), NT.d(wT, {
      MAX_LINES: () => YT,
      MAX_SETTLE_MS: () => xT,
      SETTLE_MS: () => rT,
      ScrollDebugLog: () => MT,
      changeText: () => RT,
      elementText: () => AT,
      fullStateText: () => FT,
      startScrollDebug: () => uT,
      touchedText: () => DT
    });
    var dT = NT(26),
      yT = NT(1608);
    const rT = 300,
      xT = 2e3,
      YT = 40,
      GT = 2,
      oT = {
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
      VT = Object.keys(oT),
      hT = new Set(["scrollHeight", "innerHeight"]);

    function mT(TT, wT) {
      const NT = 10 ** wT;
      return Math.round(TT * NT) / NT
    }

    function WT() {
      const TT = window.visualViewport;
      return {
        vvOffsetTop: mT(TT.offsetTop, 1),
        vvOffsetLeft: mT(TT.offsetLeft, 1),
        vvPageTop: mT(TT.pageTop, 1),
        vvPageLeft: mT(TT.pageLeft, 1),
        vvHeight: mT(TT.height, 1),
        vvScale: mT(TT.scale, 3),
        scrollX: mT(window.scrollX, 1),
        scrollY: mT(window.scrollY, 1),
        scrollHeight: document.documentElement.scrollHeight,
        innerHeight: window.innerHeight
      }
    }

    function BT(TT, wT) {
      return `${oT[TT]} ${wT}`
    }

    function FT(TT) {
      return VT.map((wT => BT(wT, String(TT[wT])))).join(", ")
    }

    function RT(TT, wT, NT, dT) {
      return VT.flatMap((yT => {
        const rT = TT[yT] !== wT[yT],
          xT = NT[yT] < Math.min(TT[yT], wT[yT]) || dT[yT] > Math.max(TT[yT], wT[yT]);
        if (!rT && !xT && !hT.has(yT)) return [];
        return [BT(yT, `${rT?`${TT[yT]} -> ${wT[yT]}`:String(wT[yT])}${xT?` (via ${NT[yT]}..${dT[yT]})`:""}`)]
      })).join(", ")
    }

    function ST(TT, wT, NT) {
      return Object.fromEntries(VT.map((dT => [dT, NT(TT[dT], wT[dT])])))
    }

    function AT(TT) {
      var wT;
      const NT = (null !== (wT = TT.getAttribute("class")) && void 0 !== wT ? wT : "").trim().replace(/\s+/g, ".").slice(0, 40);
      return `${TT.tagName.toLowerCase()}${NT?`.${NT}`:""}`
    }

    function DT(TT, wT) {
      const NT = [];
      for (let dT = TT.parentElement; null !== dT && NT.length < GT; dT = dT.parentElement) {
        const TT = wT(dT);
        "auto" !== TT && NT.push(`${TT} on ${AT(dT)}`)
      }
      return `${AT(TT)} touch-action ${wT(TT)}${NT.length>0?` (${NT.join(", ")})`:""}`
    }
    class MT {
      constructor(TT) {
        this.deps = TT, this.last = void 0, this.low = void 0, this.high = void 0, this.innerScrolled = null, this.burstInGame = !1, this.burstTouch = null, this.lines = 0, this.capped = !1, this.burstStartMs = 0, this.lastEventMs = 0, this.timer = null, this.settle = () => {
          const TT = this.deps.now(),
            wT = TT - this.lastEventMs;
          if (wT < rT && TT - this.burstStartMs < xT) return void(this.timer = setTimeout(this.settle, rT - wT));
          this.timer = null;
          const NT = this.deps.read(),
            {
              last: dT,
              innerScrolled: yT,
              burstTouch: GT
            } = this,
            oT = ST(this.low, NT, Math.min),
            hT = ST(this.high, NT, Math.max);
          if (this.last = NT, this.low = NT, this.high = NT, this.innerScrolled = null, WT = oT, BT = hT, VT.every((TT => WT[TT] === BT[TT])) || !this.burstInGame || !this.deps.inGame()) return;
          var WT, BT;
          if (this.lines === YT) return this.capped = !0, void this.deps.log(`further changes unlogged: ${YT} lines logged`);
          this.lines++;
          const FT = null === GT ? "no touch yet" : `touch on ${GT.text}, ${Math.round(this.burstStartMs-GT.atMs)} ms before`,
            DT = null === yT ? "" : `; inner scroll ${AT(yT)} scrollTop ${mT(yT.scrollTop,1)}`;
          this.deps.log(`moved over ${Math.round(TT-this.burstStartMs)} ms; ${FT}${DT}: ${RT(dT,NT,oT,hT)}`)
        }, this.last = TT.read(), this.low = this.last, this.high = this.last, TT.log(`start: ${FT(this.last)}`)
      }
      moved() {
        let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        if (this.capped) return;
        const wT = null === this.timer ? this.deps.lastTouch() : this.burstTouch;
        if (null !== TT && (null === wT || !TT.contains(wT.target))) return;
        const NT = this.deps.now();
        this.lastEventMs = NT, null === this.timer && (this.burstStartMs = NT, this.burstInGame = this.deps.inGame(), this.burstTouch = wT, this.timer = setTimeout(this.settle, rT));
        const dT = this.deps.read();
        this.low = ST(this.low, dT, Math.min), this.high = ST(this.high, dT, Math.max), this.innerScrolled = null !== TT && void 0 !== TT ? TT : this.innerScrolled
      }
    }

    function uT() {
      let TT = null;
      const wT = new MT({
        read: WT,
        inGame: () => "inGame" === dT.b.get("gameState"),
        lastTouch: () => TT,
        log: TT => {
          (0, yT.h)("scroll", TT)
        },
        now: () => performance.now()
      });
      document.addEventListener("touchstart", (wT => {
        if (wT.target instanceof Element) {
          const NT = DT(wT.target, (TT => getComputedStyle(TT).touchAction));
          TT = {
            target: wT.target,
            text: NT,
            atMs: performance.now()
          }
        }
      }), {
        capture: !0,
        passive: !0
      }), document.addEventListener("scroll", (TT => {
        wT.moved(TT.target instanceof Element ? TT.target : null)
      }), {
        capture: !0,
        passive: !0
      });
      const NT = () => {
        wT.moved()
      };
      window.addEventListener("resize", NT, {
        passive: !0
      }), window.visualViewport.addEventListener("scroll", NT, {
        passive: !0
      }), window.visualViewport.addEventListener("resize", NT, {
        passive: !0
      })
    }
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);