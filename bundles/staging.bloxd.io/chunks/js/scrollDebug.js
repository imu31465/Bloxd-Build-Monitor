export const id = 68;
export const ids = [68];
export const modules = {
  7099: (OO, yO, EO) => {
    EO.r(yO), EO.d(yO, {
      MAX_LINES: () => dO,
      MAX_SETTLE_MS: () => nO,
      SETTLE_MS: () => zO,
      ScrollDebugLog: () => KO,
      changeText: () => bO,
      elementText: () => UO,
      fullStateText: () => wO,
      startScrollDebug: () => cO,
      touchedText: () => RO
    });
    var kO = EO(21),
      LO = EO(1527);
    const zO = 300,
      nO = 2e3,
      dO = 40,
      BO = 2,
      HO = {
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
      QO = Object.keys(HO),
      hO = new Set(["scrollHeight", "innerHeight"]);

    function VO(OO, yO) {
      const EO = 10 ** yO;
      return Math.round(OO * EO) / EO
    }

    function tO() {
      const OO = window.visualViewport;
      return {
        vvOffsetTop: VO(OO.offsetTop, 1),
        vvOffsetLeft: VO(OO.offsetLeft, 1),
        vvPageTop: VO(OO.pageTop, 1),
        vvPageLeft: VO(OO.pageLeft, 1),
        vvHeight: VO(OO.height, 1),
        vvScale: VO(OO.scale, 3),
        scrollX: VO(window.scrollX, 1),
        scrollY: VO(window.scrollY, 1),
        scrollHeight: document.documentElement.scrollHeight,
        innerHeight: window.innerHeight
      }
    }

    function gO(OO, yO) {
      return `${HO[OO]} ${yO}`
    }

    function wO(OO) {
      return QO.map((yO => gO(yO, String(OO[yO])))).join(", ")
    }

    function bO(OO, yO, EO, kO) {
      return QO.flatMap((LO => {
        const zO = OO[LO] !== yO[LO],
          nO = EO[LO] < Math.min(OO[LO], yO[LO]) || kO[LO] > Math.max(OO[LO], yO[LO]);
        if (!zO && !nO && !hO.has(LO)) return [];
        return [gO(LO, `${zO?`${OO[LO]} -> ${yO[LO]}`:String(yO[LO])}${nO?` (via ${EO[LO]}..${kO[LO]})`:""}`)]
      })).join(", ")
    }

    function DO(OO, yO, EO) {
      return Object.fromEntries(QO.map((kO => [kO, EO(OO[kO], yO[kO])])))
    }

    function UO(OO) {
      var yO;
      const EO = (null !== (yO = OO.getAttribute("class")) && void 0 !== yO ? yO : "").trim().replace(/\s+/g, ".").slice(0, 40);
      return `${OO.tagName.toLowerCase()}${EO?`.${EO}`:""}`
    }

    function RO(OO, yO) {
      const EO = [];
      for (let kO = OO.parentElement; null !== kO && EO.length < BO; kO = kO.parentElement) {
        const OO = yO(kO);
        "auto" !== OO && EO.push(`${OO} on ${UO(kO)}`)
      }
      return `${UO(OO)} touch-action ${yO(OO)}${EO.length>0?` (${EO.join(", ")})`:""}`
    }
    class KO {
      constructor(OO) {
        this.deps = OO, this.last = void 0, this.low = void 0, this.high = void 0, this.innerScrolled = null, this.burstInGame = !1, this.burstTouch = null, this.lines = 0, this.capped = !1, this.burstStartMs = 0, this.lastEventMs = 0, this.timer = null, this.settle = () => {
          const OO = this.deps.now(),
            yO = OO - this.lastEventMs;
          if (yO < zO && OO - this.burstStartMs < nO) return void(this.timer = setTimeout(this.settle, zO - yO));
          this.timer = null;
          const EO = this.deps.read(),
            {
              last: kO,
              innerScrolled: LO,
              burstTouch: BO
            } = this,
            HO = DO(this.low, EO, Math.min),
            hO = DO(this.high, EO, Math.max);
          if (this.last = EO, this.low = EO, this.high = EO, this.innerScrolled = null, tO = HO, gO = hO, QO.every((OO => tO[OO] === gO[OO])) || !this.burstInGame || !this.deps.inGame()) return;
          var tO, gO;
          if (this.lines === dO) return this.capped = !0, void this.deps.log(`further changes unlogged: ${dO} lines logged`);
          this.lines++;
          const wO = null === BO ? "no touch yet" : `touch on ${BO.text}, ${Math.round(this.burstStartMs-BO.atMs)} ms before`,
            RO = null === LO ? "" : `; inner scroll ${UO(LO)} scrollTop ${VO(LO.scrollTop,1)}`;
          this.deps.log(`moved over ${Math.round(OO-this.burstStartMs)} ms; ${wO}${RO}: ${bO(kO,EO,HO,hO)}`)
        }, this.last = OO.read(), this.low = this.last, this.high = this.last, OO.log(`start: ${wO(this.last)}`)
      }
      moved() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        if (this.capped) return;
        const yO = null === this.timer ? this.deps.lastTouch() : this.burstTouch;
        if (null !== OO && (null === yO || !OO.contains(yO.target))) return;
        const EO = this.deps.now();
        this.lastEventMs = EO, null === this.timer && (this.burstStartMs = EO, this.burstInGame = this.deps.inGame(), this.burstTouch = yO, this.timer = setTimeout(this.settle, zO));
        const kO = this.deps.read();
        this.low = DO(this.low, kO, Math.min), this.high = DO(this.high, kO, Math.max), this.innerScrolled = null !== OO && void 0 !== OO ? OO : this.innerScrolled
      }
    }

    function cO() {
      let OO = null;
      const yO = new KO({
        read: tO,
        inGame: () => "inGame" === kO.e.get("gameState"),
        lastTouch: () => OO,
        log: OO => {
          (0, LO.j)("scroll", OO)
        },
        now: () => performance.now()
      });
      document.addEventListener("touchstart", (yO => {
        if (yO.target instanceof Element) {
          const EO = RO(yO.target, (OO => getComputedStyle(OO).touchAction));
          OO = {
            target: yO.target,
            text: EO,
            atMs: performance.now()
          }
        }
      }), {
        capture: !0,
        passive: !0
      }), document.addEventListener("scroll", (OO => {
        yO.moved(OO.target instanceof Element ? OO.target : null)
      }), {
        capture: !0,
        passive: !0
      });
      const EO = () => {
        yO.moved()
      };
      window.addEventListener("resize", EO, {
        passive: !0
      }), window.visualViewport.addEventListener("scroll", EO, {
        passive: !0
      }), window.visualViewport.addEventListener("resize", EO, {
        passive: !0
      })
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);