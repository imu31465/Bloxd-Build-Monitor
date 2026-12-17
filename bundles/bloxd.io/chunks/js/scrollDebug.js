export const id = 73;
export const ids = [73];
export const modules = {
  7787: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      MAX_LINES: () => KU,
      MAX_SETTLE_MS: () => pU,
      SETTLE_MS: () => OU,
      ScrollDebugLog: () => HU,
      changeText: () => aU,
      elementText: () => fU,
      fullStateText: () => WU,
      startScrollDebug: () => DU,
      touchedText: () => tU
    });
    var nU = eU(15),
      FU = eU(1731);
    const OU = 300,
      pU = 2e3,
      KU = 40,
      TU = 2,
      wU = {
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
      qU = Object.keys(wU),
      uU = new Set(["scrollHeight", "innerHeight"]);

    function AU(UU, jU) {
      const eU = 10 ** jU;
      return Math.round(UU * eU) / eU
    }

    function lU() {
      const UU = window.visualViewport;
      return {
        vvOffsetTop: AU(UU.offsetTop, 1),
        vvOffsetLeft: AU(UU.offsetLeft, 1),
        vvPageTop: AU(UU.pageTop, 1),
        vvPageLeft: AU(UU.pageLeft, 1),
        vvHeight: AU(UU.height, 1),
        vvScale: AU(UU.scale, 3),
        scrollX: AU(window.scrollX, 1),
        scrollY: AU(window.scrollY, 1),
        scrollHeight: document.documentElement.scrollHeight,
        innerHeight: window.innerHeight
      }
    }

    function JU(UU, jU) {
      return `${wU[UU]} ${jU}`
    }

    function WU(UU) {
      return qU.map((jU => JU(jU, String(UU[jU])))).join(", ")
    }

    function aU(UU, jU, eU, nU) {
      return qU.flatMap((FU => {
        const OU = UU[FU] !== jU[FU],
          pU = eU[FU] < Math.min(UU[FU], jU[FU]) || nU[FU] > Math.max(UU[FU], jU[FU]);
        if (!OU && !pU && !uU.has(FU)) return [];
        return [JU(FU, `${OU?`${UU[FU]} -> ${jU[FU]}`:String(jU[FU])}${pU?` (via ${eU[FU]}..${nU[FU]})`:""}`)]
      })).join(", ")
    }

    function zU(UU, jU, eU) {
      return Object.fromEntries(qU.map((nU => [nU, eU(UU[nU], jU[nU])])))
    }

    function fU(UU) {
      var jU;
      const eU = (null !== (jU = UU.getAttribute("class")) && void 0 !== jU ? jU : "").trim().replace(/\s+/g, ".").slice(0, 40);
      return `${UU.tagName.toLowerCase()}${eU?`.${eU}`:""}`
    }

    function tU(UU, jU) {
      const eU = [];
      for (let nU = UU.parentElement; null !== nU && eU.length < TU; nU = nU.parentElement) {
        const UU = jU(nU);
        "auto" !== UU && eU.push(`${UU} on ${fU(nU)}`)
      }
      return `${fU(UU)} touch-action ${jU(UU)}${eU.length>0?` (${eU.join(", ")})`:""}`
    }
    class HU {
      constructor(UU) {
        this.deps = UU, this.last = void 0, this.low = void 0, this.high = void 0, this.innerScrolled = null, this.burstInGame = !1, this.burstTouch = null, this.lines = 0, this.capped = !1, this.burstStartMs = 0, this.lastEventMs = 0, this.timer = null, this.settle = () => {
          const UU = this.deps.now(),
            jU = UU - this.lastEventMs;
          if (jU < OU && UU - this.burstStartMs < pU) return void(this.timer = setTimeout(this.settle, OU - jU));
          this.timer = null;
          const eU = this.deps.read(),
            {
              last: nU,
              innerScrolled: FU,
              burstTouch: TU
            } = this,
            wU = zU(this.low, eU, Math.min),
            uU = zU(this.high, eU, Math.max);
          if (this.last = eU, this.low = eU, this.high = eU, this.innerScrolled = null, lU = wU, JU = uU, qU.every((UU => lU[UU] === JU[UU])) || !this.burstInGame || !this.deps.inGame()) return;
          var lU, JU;
          if (this.lines === KU) return this.capped = !0, void this.deps.log(`further changes unlogged: ${KU} lines logged`);
          this.lines++;
          const WU = null === TU ? "no touch yet" : `touch on ${TU.text}, ${Math.round(this.burstStartMs-TU.atMs)} ms before`,
            tU = null === FU ? "" : `; inner scroll ${fU(FU)} scrollTop ${AU(FU.scrollTop,1)}`;
          this.deps.log(`moved over ${Math.round(UU-this.burstStartMs)} ms; ${WU}${tU}: ${aU(nU,eU,wU,uU)}`)
        }, this.last = UU.read(), this.low = this.last, this.high = this.last, UU.log(`start: ${WU(this.last)}`)
      }
      moved() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        if (this.capped) return;
        const jU = null === this.timer ? this.deps.lastTouch() : this.burstTouch;
        if (null !== UU && (null === jU || !UU.contains(jU.target))) return;
        const eU = this.deps.now();
        this.lastEventMs = eU, null === this.timer && (this.burstStartMs = eU, this.burstInGame = this.deps.inGame(), this.burstTouch = jU, this.timer = setTimeout(this.settle, OU));
        const nU = this.deps.read();
        this.low = zU(this.low, nU, Math.min), this.high = zU(this.high, nU, Math.max), this.innerScrolled = null !== UU && void 0 !== UU ? UU : this.innerScrolled
      }
    }

    function DU() {
      let UU = null;
      const jU = new HU({
        read: lU,
        inGame: () => "inGame" === nU.e.get("gameState"),
        lastTouch: () => UU,
        log: UU => {
          (0, FU.h)("scroll", UU)
        },
        now: () => performance.now()
      });
      document.addEventListener("touchstart", (jU => {
        if (jU.target instanceof Element) {
          const eU = tU(jU.target, (UU => getComputedStyle(UU).touchAction));
          UU = {
            target: jU.target,
            text: eU,
            atMs: performance.now()
          }
        }
      }), {
        capture: !0,
        passive: !0
      }), document.addEventListener("scroll", (UU => {
        jU.moved(UU.target instanceof Element ? UU.target : null)
      }), {
        capture: !0,
        passive: !0
      });
      const eU = () => {
        jU.moved()
      };
      window.addEventListener("resize", eU, {
        passive: !0
      }), window.visualViewport.addEventListener("scroll", eU, {
        passive: !0
      }), window.visualViewport.addEventListener("resize", eU, {
        passive: !0
      })
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);