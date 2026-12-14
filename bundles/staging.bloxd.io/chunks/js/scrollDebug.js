export const id = 68;
export const ids = [68];
export const modules = {
  7300: (YY, QY, bY) => {
    bY.r(QY), bY.d(QY, {
      MAX_LINES: () => BY,
      MAX_SETTLE_MS: () => qY,
      SETTLE_MS: () => vY,
      ScrollDebugLog: () => GY,
      changeText: () => xY,
      elementText: () => eY,
      fullStateText: () => FY,
      startScrollDebug: () => AY,
      touchedText: () => DY
    });
    var lY = bY(16),
      HY = bY(1688);
    const vY = 300,
      qY = 2e3,
      BY = 40,
      VY = 2,
      yY = {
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
      pY = Object.keys(yY),
      ZY = new Set(["scrollHeight", "innerHeight"]);

    function fY(YY, QY) {
      const bY = 10 ** QY;
      return Math.round(YY * bY) / bY
    }

    function CY() {
      const YY = window.visualViewport;
      return {
        vvOffsetTop: fY(YY.offsetTop, 1),
        vvOffsetLeft: fY(YY.offsetLeft, 1),
        vvPageTop: fY(YY.pageTop, 1),
        vvPageLeft: fY(YY.pageLeft, 1),
        vvHeight: fY(YY.height, 1),
        vvScale: fY(YY.scale, 3),
        scrollX: fY(window.scrollX, 1),
        scrollY: fY(window.scrollY, 1),
        scrollHeight: document.documentElement.scrollHeight,
        innerHeight: window.innerHeight
      }
    }

    function oY(YY, QY) {
      return `${yY[YY]} ${QY}`
    }

    function FY(YY) {
      return pY.map((QY => oY(QY, String(YY[QY])))).join(", ")
    }

    function xY(YY, QY, bY, lY) {
      return pY.flatMap((HY => {
        const vY = YY[HY] !== QY[HY],
          qY = bY[HY] < Math.min(YY[HY], QY[HY]) || lY[HY] > Math.max(YY[HY], QY[HY]);
        if (!vY && !qY && !ZY.has(HY)) return [];
        return [oY(HY, `${vY?`${YY[HY]} -> ${QY[HY]}`:String(QY[HY])}${qY?` (via ${bY[HY]}..${lY[HY]})`:""}`)]
      })).join(", ")
    }

    function KY(YY, QY, bY) {
      return Object.fromEntries(pY.map((lY => [lY, bY(YY[lY], QY[lY])])))
    }

    function eY(YY) {
      var QY;
      const bY = (null !== (QY = YY.getAttribute("class")) && void 0 !== QY ? QY : "").trim().replace(/\s+/g, ".").slice(0, 40);
      return `${YY.tagName.toLowerCase()}${bY?`.${bY}`:""}`
    }

    function DY(YY, QY) {
      const bY = [];
      for (let lY = YY.parentElement; null !== lY && bY.length < VY; lY = lY.parentElement) {
        const YY = QY(lY);
        "auto" !== YY && bY.push(`${YY} on ${eY(lY)}`)
      }
      return `${eY(YY)} touch-action ${QY(YY)}${bY.length>0?` (${bY.join(", ")})`:""}`
    }
    class GY {
      constructor(YY) {
        this.deps = YY, this.last = void 0, this.low = void 0, this.high = void 0, this.innerScrolled = null, this.burstInGame = !1, this.burstTouch = null, this.lines = 0, this.capped = !1, this.burstStartMs = 0, this.lastEventMs = 0, this.timer = null, this.settle = () => {
          const YY = this.deps.now(),
            QY = YY - this.lastEventMs;
          if (QY < vY && YY - this.burstStartMs < qY) return void(this.timer = setTimeout(this.settle, vY - QY));
          this.timer = null;
          const bY = this.deps.read(),
            {
              last: lY,
              innerScrolled: HY,
              burstTouch: VY
            } = this,
            yY = KY(this.low, bY, Math.min),
            ZY = KY(this.high, bY, Math.max);
          if (this.last = bY, this.low = bY, this.high = bY, this.innerScrolled = null, CY = yY, oY = ZY, pY.every((YY => CY[YY] === oY[YY])) || !this.burstInGame || !this.deps.inGame()) return;
          var CY, oY;
          if (this.lines === BY) return this.capped = !0, void this.deps.log(`further changes unlogged: ${BY} lines logged`);
          this.lines++;
          const FY = null === VY ? "no touch yet" : `touch on ${VY.text}, ${Math.round(this.burstStartMs-VY.atMs)} ms before`,
            DY = null === HY ? "" : `; inner scroll ${eY(HY)} scrollTop ${fY(HY.scrollTop,1)}`;
          this.deps.log(`moved over ${Math.round(YY-this.burstStartMs)} ms; ${FY}${DY}: ${xY(lY,bY,yY,ZY)}`)
        }, this.last = YY.read(), this.low = this.last, this.high = this.last, YY.log(`start: ${FY(this.last)}`)
      }
      moved() {
        let YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        if (this.capped) return;
        const QY = null === this.timer ? this.deps.lastTouch() : this.burstTouch;
        if (null !== YY && (null === QY || !YY.contains(QY.target))) return;
        const bY = this.deps.now();
        this.lastEventMs = bY, null === this.timer && (this.burstStartMs = bY, this.burstInGame = this.deps.inGame(), this.burstTouch = QY, this.timer = setTimeout(this.settle, vY));
        const lY = this.deps.read();
        this.low = KY(this.low, lY, Math.min), this.high = KY(this.high, lY, Math.max), this.innerScrolled = null !== YY && void 0 !== YY ? YY : this.innerScrolled
      }
    }

    function AY() {
      let YY = null;
      const QY = new GY({
        read: CY,
        inGame: () => "inGame" === lY.d.get("gameState"),
        lastTouch: () => YY,
        log: YY => {
          (0, HY.j)("scroll", YY)
        },
        now: () => performance.now()
      });
      document.addEventListener("touchstart", (QY => {
        if (QY.target instanceof Element) {
          const bY = DY(QY.target, (YY => getComputedStyle(YY).touchAction));
          YY = {
            target: QY.target,
            text: bY,
            atMs: performance.now()
          }
        }
      }), {
        capture: !0,
        passive: !0
      }), document.addEventListener("scroll", (YY => {
        QY.moved(YY.target instanceof Element ? YY.target : null)
      }), {
        capture: !0,
        passive: !0
      });
      const bY = () => {
        QY.moved()
      };
      window.addEventListener("resize", bY, {
        passive: !0
      }), window.visualViewport.addEventListener("scroll", bY, {
        passive: !0
      }), window.visualViewport.addEventListener("resize", bY, {
        passive: !0
      })
    }
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);