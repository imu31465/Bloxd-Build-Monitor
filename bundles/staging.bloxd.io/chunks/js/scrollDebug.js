export const id = 67;
export const ids = [67];
export const modules = {
  6295: (UU, uU, FU) => {
    FU.r(uU), FU.d(uU, {
      MAX_LINES: () => nU,
      MAX_SETTLE_MS: () => pU,
      SETTLE_MS: () => gU,
      ScrollDebugLog: () => vU,
      changeText: () => eU,
      elementText: () => qU,
      fullStateText: () => LU,
      startScrollDebug: () => iU,
      touchedText: () => CU
    });
    var tU = FU(22),
      aU = FU(4437);
    const gU = 300,
      pU = 2e3,
      nU = 40,
      NU = 2,
      dU = {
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
      AU = Object.keys(dU),
      oU = new Set(["scrollHeight", "innerHeight"]);

    function WU(UU, uU) {
      const FU = 10 ** uU;
      return Math.round(UU * FU) / FU
    }

    function KU() {
      const UU = window.visualViewport;
      return {
        vvOffsetTop: WU(UU.offsetTop, 1),
        vvOffsetLeft: WU(UU.offsetLeft, 1),
        vvPageTop: WU(UU.pageTop, 1),
        vvPageLeft: WU(UU.pageLeft, 1),
        vvHeight: WU(UU.height, 1),
        vvScale: WU(UU.scale, 3),
        scrollX: WU(window.scrollX, 1),
        scrollY: WU(window.scrollY, 1),
        scrollHeight: document.documentElement.scrollHeight,
        innerHeight: window.innerHeight
      }
    }

    function xU(UU, uU) {
      return `${dU[UU]} ${uU}`
    }

    function LU(UU) {
      return AU.map((uU => xU(uU, String(UU[uU])))).join(", ")
    }

    function eU(UU, uU, FU, tU) {
      return AU.flatMap((aU => {
        const gU = UU[aU] !== uU[aU],
          pU = FU[aU] < Math.min(UU[aU], uU[aU]) || tU[aU] > Math.max(UU[aU], uU[aU]);
        if (!gU && !pU && !oU.has(aU)) return [];
        return [xU(aU, `${gU?`${UU[aU]} -> ${uU[aU]}`:String(uU[aU])}${pU?` (via ${FU[aU]}..${tU[aU]})`:""}`)]
      })).join(", ")
    }

    function bU(UU, uU, FU) {
      return Object.fromEntries(AU.map((tU => [tU, FU(UU[tU], uU[tU])])))
    }

    function qU(UU) {
      var uU;
      const FU = (null !== (uU = UU.getAttribute("class")) && void 0 !== uU ? uU : "").trim().replace(/\s+/g, ".").slice(0, 40);
      return `${UU.tagName.toLowerCase()}${FU?`.${FU}`:""}`
    }

    function CU(UU, uU) {
      const FU = [];
      for (let tU = UU.parentElement; null !== tU && FU.length < NU; tU = tU.parentElement) {
        const UU = uU(tU);
        "auto" !== UU && FU.push(`${UU} on ${qU(tU)}`)
      }
      return `${qU(UU)} touch-action ${uU(UU)}${FU.length>0?` (${FU.join(", ")})`:""}`
    }
    class vU {
      constructor(UU) {
        this.deps = UU, this.last = void 0, this.low = void 0, this.high = void 0, this.innerScrolled = null, this.burstInGame = !1, this.burstTouch = null, this.lines = 0, this.capped = !1, this.burstStartMs = 0, this.lastEventMs = 0, this.timer = null, this.settle = () => {
          const UU = this.deps.now(),
            uU = UU - this.lastEventMs;
          if (uU < gU && UU - this.burstStartMs < pU) return void(this.timer = setTimeout(this.settle, gU - uU));
          this.timer = null;
          const FU = this.deps.read(),
            {
              last: tU,
              innerScrolled: aU,
              burstTouch: NU
            } = this,
            dU = bU(this.low, FU, Math.min),
            oU = bU(this.high, FU, Math.max);
          if (this.last = FU, this.low = FU, this.high = FU, this.innerScrolled = null, KU = dU, xU = oU, AU.every((UU => KU[UU] === xU[UU])) || !this.burstInGame || !this.deps.inGame()) return;
          var KU, xU;
          if (this.lines === nU) return this.capped = !0, void this.deps.log(`further changes unlogged: ${nU} lines logged`);
          this.lines++;
          const LU = null === NU ? "no touch yet" : `touch on ${NU.text}, ${Math.round(this.burstStartMs-NU.atMs)} ms before`,
            CU = null === aU ? "" : `; inner scroll ${qU(aU)} scrollTop ${WU(aU.scrollTop,1)}`;
          this.deps.log(`moved over ${Math.round(UU-this.burstStartMs)} ms; ${LU}${CU}: ${eU(tU,FU,dU,oU)}`)
        }, this.last = UU.read(), this.low = this.last, this.high = this.last, UU.log(`start: ${LU(this.last)}`)
      }
      moved() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        if (this.capped) return;
        const uU = null === this.timer ? this.deps.lastTouch() : this.burstTouch;
        if (null !== UU && (null === uU || !UU.contains(uU.target))) return;
        const FU = this.deps.now();
        this.lastEventMs = FU, null === this.timer && (this.burstStartMs = FU, this.burstInGame = this.deps.inGame(), this.burstTouch = uU, this.timer = setTimeout(this.settle, gU));
        const tU = this.deps.read();
        this.low = bU(this.low, tU, Math.min), this.high = bU(this.high, tU, Math.max), this.innerScrolled = null !== UU && void 0 !== UU ? UU : this.innerScrolled
      }
    }

    function iU() {
      let UU = null;
      const uU = new vU({
        read: KU,
        inGame: () => "inGame" === tU.d.get("gameState"),
        lastTouch: () => UU,
        log: UU => {
          (0, aU.l)("scroll", UU)
        },
        now: () => performance.now()
      });
      document.addEventListener("touchstart", (uU => {
        if (uU.target instanceof Element) {
          const FU = CU(uU.target, (UU => getComputedStyle(UU).touchAction));
          UU = {
            target: uU.target,
            text: FU,
            atMs: performance.now()
          }
        }
      }), {
        capture: !0,
        passive: !0
      }), document.addEventListener("scroll", (UU => {
        uU.moved(UU.target instanceof Element ? UU.target : null)
      }), {
        capture: !0,
        passive: !0
      });
      const FU = () => {
        uU.moved()
      };
      window.addEventListener("resize", FU, {
        passive: !0
      }), window.visualViewport.addEventListener("scroll", FU, {
        passive: !0
      }), window.visualViewport.addEventListener("resize", FU, {
        passive: !0
      })
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);