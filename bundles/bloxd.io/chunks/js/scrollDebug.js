export const id = 67;
export const ids = [67];
export const modules = {
  6693: (ee, Qe, je) => {
    je.r(Qe), je.d(Qe, {
      MAX_LINES: () => ne,
      MAX_SETTLE_MS: () => Re,
      SETTLE_MS: () => ae,
      ScrollDebugLog: () => ce,
      changeText: () => Ne,
      elementText: () => me,
      fullStateText: () => fe,
      startScrollDebug: () => ve,
      touchedText: () => pe
    });
    var le = je(20),
      Me = je(4462);
    const ae = 300,
      Re = 2e3,
      ne = 40,
      Ye = 2,
      re = {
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
      oe = Object.keys(re),
      Ke = new Set(["scrollHeight", "innerHeight"]);

    function ie(ee, Qe) {
      const je = 10 ** Qe;
      return Math.round(ee * je) / je
    }

    function Ae() {
      const ee = window.visualViewport;
      return {
        vvOffsetTop: ie(ee.offsetTop, 1),
        vvOffsetLeft: ie(ee.offsetLeft, 1),
        vvPageTop: ie(ee.pageTop, 1),
        vvPageLeft: ie(ee.pageLeft, 1),
        vvHeight: ie(ee.height, 1),
        vvScale: ie(ee.scale, 3),
        scrollX: ie(window.scrollX, 1),
        scrollY: ie(window.scrollY, 1),
        scrollHeight: document.documentElement.scrollHeight,
        innerHeight: window.innerHeight
      }
    }

    function we(ee, Qe) {
      return `${re[ee]} ${Qe}`
    }

    function fe(ee) {
      return oe.map((Qe => we(Qe, String(ee[Qe])))).join(", ")
    }

    function Ne(ee, Qe, je, le) {
      return oe.flatMap((Me => {
        const ae = ee[Me] !== Qe[Me],
          Re = je[Me] < Math.min(ee[Me], Qe[Me]) || le[Me] > Math.max(ee[Me], Qe[Me]);
        if (!ae && !Re && !Ke.has(Me)) return [];
        return [we(Me, `${ae?`${ee[Me]} -> ${Qe[Me]}`:String(Qe[Me])}${Re?` (via ${je[Me]}..${le[Me]})`:""}`)]
      })).join(", ")
    }

    function Pe(ee, Qe, je) {
      return Object.fromEntries(oe.map((le => [le, je(ee[le], Qe[le])])))
    }

    function me(ee) {
      var Qe;
      const je = (null !== (Qe = ee.getAttribute("class")) && void 0 !== Qe ? Qe : "").trim().replace(/\s+/g, ".").slice(0, 40);
      return `${ee.tagName.toLowerCase()}${je?`.${je}`:""}`
    }

    function pe(ee, Qe) {
      const je = [];
      for (let le = ee.parentElement; null !== le && je.length < Ye; le = le.parentElement) {
        const ee = Qe(le);
        "auto" !== ee && je.push(`${ee} on ${me(le)}`)
      }
      return `${me(ee)} touch-action ${Qe(ee)}${je.length>0?` (${je.join(", ")})`:""}`
    }
    class ce {
      constructor(ee) {
        this.deps = ee, this.last = void 0, this.low = void 0, this.high = void 0, this.innerScrolled = null, this.burstInGame = !1, this.burstTouch = null, this.lines = 0, this.capped = !1, this.burstStartMs = 0, this.lastEventMs = 0, this.timer = null, this.settle = () => {
          const ee = this.deps.now(),
            Qe = ee - this.lastEventMs;
          if (Qe < ae && ee - this.burstStartMs < Re) return void(this.timer = setTimeout(this.settle, ae - Qe));
          this.timer = null;
          const je = this.deps.read(),
            {
              last: le,
              innerScrolled: Me,
              burstTouch: Ye
            } = this,
            re = Pe(this.low, je, Math.min),
            Ke = Pe(this.high, je, Math.max);
          if (this.last = je, this.low = je, this.high = je, this.innerScrolled = null, Ae = re, we = Ke, oe.every((ee => Ae[ee] === we[ee])) || !this.burstInGame || !this.deps.inGame()) return;
          var Ae, we;
          if (this.lines === ne) return this.capped = !0, void this.deps.log(`further changes unlogged: ${ne} lines logged`);
          this.lines++;
          const fe = null === Ye ? "no touch yet" : `touch on ${Ye.text}, ${Math.round(this.burstStartMs-Ye.atMs)} ms before`,
            pe = null === Me ? "" : `; inner scroll ${me(Me)} scrollTop ${ie(Me.scrollTop,1)}`;
          this.deps.log(`moved over ${Math.round(ee-this.burstStartMs)} ms; ${fe}${pe}: ${Ne(le,je,re,Ke)}`)
        }, this.last = ee.read(), this.low = this.last, this.high = this.last, ee.log(`start: ${fe(this.last)}`)
      }
      moved() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        if (this.capped) return;
        const Qe = null === this.timer ? this.deps.lastTouch() : this.burstTouch;
        if (null !== ee && (null === Qe || !ee.contains(Qe.target))) return;
        const je = this.deps.now();
        this.lastEventMs = je, null === this.timer && (this.burstStartMs = je, this.burstInGame = this.deps.inGame(), this.burstTouch = Qe, this.timer = setTimeout(this.settle, ae));
        const le = this.deps.read();
        this.low = Pe(this.low, le, Math.min), this.high = Pe(this.high, le, Math.max), this.innerScrolled = null !== ee && void 0 !== ee ? ee : this.innerScrolled
      }
    }

    function ve() {
      let ee = null;
      const Qe = new ce({
        read: Ae,
        inGame: () => "inGame" === le.d.get("gameState"),
        lastTouch: () => ee,
        log: ee => {
          (0, Me.p)("scroll", ee)
        },
        now: () => performance.now()
      });
      document.addEventListener("touchstart", (Qe => {
        if (Qe.target instanceof Element) {
          const je = pe(Qe.target, (ee => getComputedStyle(ee).touchAction));
          ee = {
            target: Qe.target,
            text: je,
            atMs: performance.now()
          }
        }
      }), {
        capture: !0,
        passive: !0
      }), document.addEventListener("scroll", (ee => {
        Qe.moved(ee.target instanceof Element ? ee.target : null)
      }), {
        capture: !0,
        passive: !0
      });
      const je = () => {
        Qe.moved()
      };
      window.addEventListener("resize", je, {
        passive: !0
      }), window.visualViewport.addEventListener("scroll", je, {
        passive: !0
      }), window.visualViewport.addEventListener("resize", je, {
        passive: !0
      })
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);