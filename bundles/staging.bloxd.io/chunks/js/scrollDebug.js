export const id = 64;
export const ids = [64];
export const modules = {
  5795: (ee, Me, Pe) => {
    Pe.r(Me), Pe.d(Me, {
      MAX_LINES: () => Qe,
      MAX_SETTLE_MS: () => Ne,
      SETTLE_MS: () => Ee,
      ScrollDebugLog: () => Se,
      changeText: () => Oe,
      elementText: () => ue,
      fullStateText: () => me,
      startScrollDebug: () => re,
      touchedText: () => Ze
    });
    var Be = Pe(24),
      fe = Pe(4115);
    const Ee = 300,
      Ne = 2e3,
      Qe = 40,
      Fe = 2,
      ge = {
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
      Ue = Object.keys(ge),
      Ke = new Set(["scrollHeight", "innerHeight"]);

    function ke(ee, Me) {
      const Pe = 10 ** Me;
      return Math.round(ee * Pe) / Pe
    }

    function ie() {
      const ee = window.visualViewport;
      return {
        vvOffsetTop: ke(ee.offsetTop, 1),
        vvOffsetLeft: ke(ee.offsetLeft, 1),
        vvPageTop: ke(ee.pageTop, 1),
        vvPageLeft: ke(ee.pageLeft, 1),
        vvHeight: ke(ee.height, 1),
        vvScale: ke(ee.scale, 3),
        scrollX: ke(window.scrollX, 1),
        scrollY: ke(window.scrollY, 1),
        scrollHeight: document.documentElement.scrollHeight,
        innerHeight: window.innerHeight
      }
    }

    function de(ee, Me) {
      return `${ge[ee]} ${Me}`
    }

    function me(ee) {
      return Ue.map((Me => de(Me, String(ee[Me])))).join(", ")
    }

    function Oe(ee, Me, Pe, Be) {
      return Ue.flatMap((fe => {
        const Ee = ee[fe] !== Me[fe],
          Ne = Pe[fe] < Math.min(ee[fe], Me[fe]) || Be[fe] > Math.max(ee[fe], Me[fe]);
        if (!Ee && !Ne && !Ke.has(fe)) return [];
        return [de(fe, `${Ee?`${ee[fe]} -> ${Me[fe]}`:String(Me[fe])}${Ne?` (via ${Pe[fe]}..${Be[fe]})`:""}`)]
      })).join(", ")
    }

    function Re(ee, Me, Pe) {
      return Object.fromEntries(Ue.map((Be => [Be, Pe(ee[Be], Me[Be])])))
    }

    function ue(ee) {
      var Me;
      const Pe = (null !== (Me = ee.getAttribute("class")) && void 0 !== Me ? Me : "").trim().replace(/\s+/g, ".").slice(0, 40);
      return `${ee.tagName.toLowerCase()}${Pe?`.${Pe}`:""}`
    }

    function Ze(ee, Me) {
      const Pe = [];
      for (let Be = ee.parentElement; null !== Be && Pe.length < Fe; Be = Be.parentElement) {
        const ee = Me(Be);
        "auto" !== ee && Pe.push(`${ee} on ${ue(Be)}`)
      }
      return `${ue(ee)} touch-action ${Me(ee)}${Pe.length>0?` (${Pe.join(", ")})`:""}`
    }
    class Se {
      constructor(ee) {
        this.deps = ee, this.last = void 0, this.low = void 0, this.high = void 0, this.innerScrolled = null, this.burstInGame = !1, this.burstTouch = null, this.lines = 0, this.capped = !1, this.burstStartMs = 0, this.lastEventMs = 0, this.timer = null, this.settle = () => {
          const ee = this.deps.now(),
            Me = ee - this.lastEventMs;
          if (Me < Ee && ee - this.burstStartMs < Ne) return void(this.timer = setTimeout(this.settle, Ee - Me));
          this.timer = null;
          const Pe = this.deps.read(),
            {
              last: Be,
              innerScrolled: fe,
              burstTouch: Fe
            } = this,
            ge = Re(this.low, Pe, Math.min),
            Ke = Re(this.high, Pe, Math.max);
          if (this.last = Pe, this.low = Pe, this.high = Pe, this.innerScrolled = null, ie = ge, de = Ke, Ue.every((ee => ie[ee] === de[ee])) || !this.burstInGame || !this.deps.inGame()) return;
          var ie, de;
          if (this.lines === Qe) return this.capped = !0, void this.deps.log(`further changes unlogged: ${Qe} lines logged`);
          this.lines++;
          const me = null === Fe ? "no touch yet" : `touch on ${Fe.text}, ${Math.round(this.burstStartMs-Fe.atMs)} ms before`,
            Ze = null === fe ? "" : `; inner scroll ${ue(fe)} scrollTop ${ke(fe.scrollTop,1)}`;
          this.deps.log(`moved over ${Math.round(ee-this.burstStartMs)} ms; ${me}${Ze}: ${Oe(Be,Pe,ge,Ke)}`)
        }, this.last = ee.read(), this.low = this.last, this.high = this.last, ee.log(`start: ${me(this.last)}`)
      }
      moved() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        if (this.capped) return;
        const Me = null === this.timer ? this.deps.lastTouch() : this.burstTouch;
        if (null !== ee && (null === Me || !ee.contains(Me.target))) return;
        const Pe = this.deps.now();
        this.lastEventMs = Pe, null === this.timer && (this.burstStartMs = Pe, this.burstInGame = this.deps.inGame(), this.burstTouch = Me, this.timer = setTimeout(this.settle, Ee));
        const Be = this.deps.read();
        this.low = Re(this.low, Be, Math.min), this.high = Re(this.high, Be, Math.max), this.innerScrolled = null !== ee && void 0 !== ee ? ee : this.innerScrolled
      }
    }

    function re() {
      let ee = null;
      const Me = new Se({
        read: ie,
        inGame: () => "inGame" === Be.d.get("gameState"),
        lastTouch: () => ee,
        log: ee => {
          (0, fe.j)("scroll", ee)
        },
        now: () => performance.now()
      });
      document.addEventListener("touchstart", (Me => {
        if (Me.target instanceof Element) {
          const Pe = Ze(Me.target, (ee => getComputedStyle(ee).touchAction));
          ee = {
            target: Me.target,
            text: Pe,
            atMs: performance.now()
          }
        }
      }), {
        capture: !0,
        passive: !0
      }), document.addEventListener("scroll", (ee => {
        Me.moved(ee.target instanceof Element ? ee.target : null)
      }), {
        capture: !0,
        passive: !0
      });
      const Pe = () => {
        Me.moved()
      };
      window.addEventListener("resize", Pe, {
        passive: !0
      }), window.visualViewport.addEventListener("scroll", Pe, {
        passive: !0
      }), window.visualViewport.addEventListener("resize", Pe, {
        passive: !0
      })
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);