export const id = 73;
export const ids = [73];
export const modules = {
  7567: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      MAX_LINES: () => uO,
      MAX_SETTLE_MS: () => IO,
      SETTLE_MS: () => HO,
      ScrollDebugLog: () => CO,
      changeText: () => xO,
      elementText: () => pO,
      fullStateText: () => PO,
      startScrollDebug: () => ZO,
      touchedText: () => wO
    });
    var TO = MO(13),
      SO = MO(1687);
    const HO = 300,
      IO = 2e3,
      uO = 40,
      kO = 2,
      aO = {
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
      QO = Object.keys(aO),
      LO = new Set(["scrollHeight", "innerHeight"]);

    function gO(OO, DO) {
      const MO = 10 ** DO;
      return Math.round(OO * MO) / MO
    }

    function zO() {
      const OO = window.visualViewport;
      return {
        vvOffsetTop: gO(OO.offsetTop, 1),
        vvOffsetLeft: gO(OO.offsetLeft, 1),
        vvPageTop: gO(OO.pageTop, 1),
        vvPageLeft: gO(OO.pageLeft, 1),
        vvHeight: gO(OO.height, 1),
        vvScale: gO(OO.scale, 3),
        scrollX: gO(window.scrollX, 1),
        scrollY: gO(window.scrollY, 1),
        scrollHeight: document.documentElement.scrollHeight,
        innerHeight: window.innerHeight
      }
    }

    function EO(OO, DO) {
      return `${aO[OO]} ${DO}`
    }

    function PO(OO) {
      return QO.map((DO => EO(DO, String(OO[DO])))).join(", ")
    }

    function xO(OO, DO, MO, TO) {
      return QO.flatMap((SO => {
        const HO = OO[SO] !== DO[SO],
          IO = MO[SO] < Math.min(OO[SO], DO[SO]) || TO[SO] > Math.max(OO[SO], DO[SO]);
        if (!HO && !IO && !LO.has(SO)) return [];
        return [EO(SO, `${HO?`${OO[SO]} -> ${DO[SO]}`:String(DO[SO])}${IO?` (via ${MO[SO]}..${TO[SO]})`:""}`)]
      })).join(", ")
    }

    function XO(OO, DO, MO) {
      return Object.fromEntries(QO.map((TO => [TO, MO(OO[TO], DO[TO])])))
    }

    function pO(OO) {
      var DO;
      const MO = (null !== (DO = OO.getAttribute("class")) && void 0 !== DO ? DO : "").trim().replace(/\s+/g, ".").slice(0, 40);
      return `${OO.tagName.toLowerCase()}${MO?`.${MO}`:""}`
    }

    function wO(OO, DO) {
      const MO = [];
      for (let TO = OO.parentElement; null !== TO && MO.length < kO; TO = TO.parentElement) {
        const OO = DO(TO);
        "auto" !== OO && MO.push(`${OO} on ${pO(TO)}`)
      }
      return `${pO(OO)} touch-action ${DO(OO)}${MO.length>0?` (${MO.join(", ")})`:""}`
    }
    class CO {
      constructor(OO) {
        this.deps = OO, this.last = void 0, this.low = void 0, this.high = void 0, this.innerScrolled = null, this.burstInGame = !1, this.burstTouch = null, this.lines = 0, this.capped = !1, this.burstStartMs = 0, this.lastEventMs = 0, this.timer = null, this.settle = () => {
          const OO = this.deps.now(),
            DO = OO - this.lastEventMs;
          if (DO < HO && OO - this.burstStartMs < IO) return void(this.timer = setTimeout(this.settle, HO - DO));
          this.timer = null;
          const MO = this.deps.read(),
            {
              last: TO,
              innerScrolled: SO,
              burstTouch: kO
            } = this,
            aO = XO(this.low, MO, Math.min),
            LO = XO(this.high, MO, Math.max);
          if (this.last = MO, this.low = MO, this.high = MO, this.innerScrolled = null, zO = aO, EO = LO, QO.every((OO => zO[OO] === EO[OO])) || !this.burstInGame || !this.deps.inGame()) return;
          var zO, EO;
          if (this.lines === uO) return this.capped = !0, void this.deps.log(`further changes unlogged: ${uO} lines logged`);
          this.lines++;
          const PO = null === kO ? "no touch yet" : `touch on ${kO.text}, ${Math.round(this.burstStartMs-kO.atMs)} ms before`,
            wO = null === SO ? "" : `; inner scroll ${pO(SO)} scrollTop ${gO(SO.scrollTop,1)}`;
          this.deps.log(`moved over ${Math.round(OO-this.burstStartMs)} ms; ${PO}${wO}: ${xO(TO,MO,aO,LO)}`)
        }, this.last = OO.read(), this.low = this.last, this.high = this.last, OO.log(`start: ${PO(this.last)}`)
      }
      moved() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        if (this.capped) return;
        const DO = null === this.timer ? this.deps.lastTouch() : this.burstTouch;
        if (null !== OO && (null === DO || !OO.contains(DO.target))) return;
        const MO = this.deps.now();
        this.lastEventMs = MO, null === this.timer && (this.burstStartMs = MO, this.burstInGame = this.deps.inGame(), this.burstTouch = DO, this.timer = setTimeout(this.settle, HO));
        const TO = this.deps.read();
        this.low = XO(this.low, TO, Math.min), this.high = XO(this.high, TO, Math.max), this.innerScrolled = null !== OO && void 0 !== OO ? OO : this.innerScrolled
      }
    }

    function ZO() {
      let OO = null;
      const DO = new CO({
        read: zO,
        inGame: () => "inGame" === TO.e.get("gameState"),
        lastTouch: () => OO,
        log: OO => {
          (0, SO.f)("scroll", OO)
        },
        now: () => performance.now()
      });
      document.addEventListener("touchstart", (DO => {
        if (DO.target instanceof Element) {
          const MO = wO(DO.target, (OO => getComputedStyle(OO).touchAction));
          OO = {
            target: DO.target,
            text: MO,
            atMs: performance.now()
          }
        }
      }), {
        capture: !0,
        passive: !0
      }), document.addEventListener("scroll", (OO => {
        DO.moved(OO.target instanceof Element ? OO.target : null)
      }), {
        capture: !0,
        passive: !0
      });
      const MO = () => {
        DO.moved()
      };
      window.addEventListener("resize", MO, {
        passive: !0
      }), window.visualViewport.addEventListener("scroll", MO, {
        passive: !0
      }), window.visualViewport.addEventListener("resize", MO, {
        passive: !0
      })
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);