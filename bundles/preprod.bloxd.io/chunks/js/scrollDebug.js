export const id = 62;
export const ids = [62];
export const modules = {
  5812: (CC, DC, lC) => {
    lC.r(DC), lC.d(DC, {
      MAX_LINES: () => KC,
      MAX_SETTLE_MS: () => AC,
      SETTLE_MS: () => PC,
      ScrollDebugLog: () => EC,
      changeText: () => yC,
      elementText: () => XC,
      fullStateText: () => rC,
      startScrollDebug: () => xC,
      touchedText: () => RC
    });
    var oC = lC(22),
      aC = lC(4101);
    const PC = 300,
      AC = 2e3,
      KC = 40,
      LC = 2,
      vC = {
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
      bC = Object.keys(vC),
      cC = new Set(["scrollHeight", "innerHeight"]);

    function hC(CC, DC) {
      const lC = 10 ** DC;
      return Math.round(CC * lC) / lC
    }

    function kC() {
      const CC = window.visualViewport;
      return {
        vvOffsetTop: hC(CC.offsetTop, 1),
        vvOffsetLeft: hC(CC.offsetLeft, 1),
        vvPageTop: hC(CC.pageTop, 1),
        vvPageLeft: hC(CC.pageLeft, 1),
        vvHeight: hC(CC.height, 1),
        vvScale: hC(CC.scale, 3),
        scrollX: hC(window.scrollX, 1),
        scrollY: hC(window.scrollY, 1),
        scrollHeight: document.documentElement.scrollHeight,
        innerHeight: window.innerHeight
      }
    }

    function QC(CC, DC) {
      return `${vC[CC]} ${DC}`
    }

    function rC(CC) {
      return bC.map((DC => QC(DC, String(CC[DC])))).join(", ")
    }

    function yC(CC, DC, lC, oC) {
      return bC.flatMap((aC => {
        const PC = CC[aC] !== DC[aC],
          AC = lC[aC] < Math.min(CC[aC], DC[aC]) || oC[aC] > Math.max(CC[aC], DC[aC]);
        if (!PC && !AC && !cC.has(aC)) return [];
        return [QC(aC, `${PC?`${CC[aC]} -> ${DC[aC]}`:String(DC[aC])}${AC?` (via ${lC[aC]}..${oC[aC]})`:""}`)]
      })).join(", ")
    }

    function iC(CC, DC, lC) {
      return Object.fromEntries(bC.map((oC => [oC, lC(CC[oC], DC[oC])])))
    }

    function XC(CC) {
      var DC;
      const lC = (null !== (DC = CC.getAttribute("class")) && void 0 !== DC ? DC : "").trim().replace(/\s+/g, ".").slice(0, 40);
      return `${CC.tagName.toLowerCase()}${lC?`.${lC}`:""}`
    }

    function RC(CC, DC) {
      const lC = [];
      for (let oC = CC.parentElement; null !== oC && lC.length < LC; oC = oC.parentElement) {
        const CC = DC(oC);
        "auto" !== CC && lC.push(`${CC} on ${XC(oC)}`)
      }
      return `${XC(CC)} touch-action ${DC(CC)}${lC.length>0?` (${lC.join(", ")})`:""}`
    }
    class EC {
      constructor(CC) {
        this.deps = CC, this.last = void 0, this.low = void 0, this.high = void 0, this.innerScrolled = null, this.burstInGame = !1, this.burstTouch = null, this.lines = 0, this.capped = !1, this.burstStartMs = 0, this.lastEventMs = 0, this.timer = null, this.settle = () => {
          const CC = this.deps.now(),
            DC = CC - this.lastEventMs;
          if (DC < PC && CC - this.burstStartMs < AC) return void(this.timer = setTimeout(this.settle, PC - DC));
          this.timer = null;
          const lC = this.deps.read(),
            {
              last: oC,
              innerScrolled: aC,
              burstTouch: LC
            } = this,
            vC = iC(this.low, lC, Math.min),
            cC = iC(this.high, lC, Math.max);
          if (this.last = lC, this.low = lC, this.high = lC, this.innerScrolled = null, kC = vC, QC = cC, bC.every((CC => kC[CC] === QC[CC])) || !this.burstInGame || !this.deps.inGame()) return;
          var kC, QC;
          if (this.lines === KC) return this.capped = !0, void this.deps.log(`further changes unlogged: ${KC} lines logged`);
          this.lines++;
          const rC = null === LC ? "no touch yet" : `touch on ${LC.text}, ${Math.round(this.burstStartMs-LC.atMs)} ms before`,
            RC = null === aC ? "" : `; inner scroll ${XC(aC)} scrollTop ${hC(aC.scrollTop,1)}`;
          this.deps.log(`moved over ${Math.round(CC-this.burstStartMs)} ms; ${rC}${RC}: ${yC(oC,lC,vC,cC)}`)
        }, this.last = CC.read(), this.low = this.last, this.high = this.last, CC.log(`start: ${rC(this.last)}`)
      }
      moved() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        if (this.capped) return;
        const DC = null === this.timer ? this.deps.lastTouch() : this.burstTouch;
        if (null !== CC && (null === DC || !CC.contains(DC.target))) return;
        const lC = this.deps.now();
        this.lastEventMs = lC, null === this.timer && (this.burstStartMs = lC, this.burstInGame = this.deps.inGame(), this.burstTouch = DC, this.timer = setTimeout(this.settle, PC));
        const oC = this.deps.read();
        this.low = iC(this.low, oC, Math.min), this.high = iC(this.high, oC, Math.max), this.innerScrolled = null !== CC && void 0 !== CC ? CC : this.innerScrolled
      }
    }

    function xC() {
      let CC = null;
      const DC = new EC({
        read: kC,
        inGame: () => "inGame" === oC.e.get("gameState"),
        lastTouch: () => CC,
        log: CC => {
          (0, aC.m)("scroll", CC)
        },
        now: () => performance.now()
      });
      document.addEventListener("touchstart", (DC => {
        if (DC.target instanceof Element) {
          const lC = RC(DC.target, (CC => getComputedStyle(CC).touchAction));
          CC = {
            target: DC.target,
            text: lC,
            atMs: performance.now()
          }
        }
      }), {
        capture: !0,
        passive: !0
      }), document.addEventListener("scroll", (CC => {
        DC.moved(CC.target instanceof Element ? CC.target : null)
      }), {
        capture: !0,
        passive: !0
      });
      const lC = () => {
        DC.moved()
      };
      window.addEventListener("resize", lC, {
        passive: !0
      }), window.visualViewport.addEventListener("scroll", lC, {
        passive: !0
      }), window.visualViewport.addEventListener("resize", lC, {
        passive: !0
      })
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);