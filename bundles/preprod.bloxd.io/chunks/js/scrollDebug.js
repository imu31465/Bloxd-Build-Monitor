export const id = 73;
export const ids = [73];
export const modules = {
  7669: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      MAX_LINES: () => te,
      MAX_SETTLE_MS: () => Ye,
      SETTLE_MS: () => ye,
      ScrollDebugLog: () => Ve,
      changeText: () => ue,
      elementText: () => Xe,
      fullStateText: () => he,
      startScrollDebug: () => Fe,
      touchedText: () => de
    });
    var Me = Ne(23),
      qe = Ne(1723);
    const ye = 300,
      Ye = 2e3,
      te = 40,
      le = 2,
      se = {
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
      Qe = Object.keys(se),
      xe = new Set(["scrollHeight", "innerHeight"]);

    function Re(ee, Pe) {
      const Ne = 10 ** Pe;
      return Math.round(ee * Ne) / Ne
    }

    function Le() {
      const ee = window.visualViewport;
      return {
        vvOffsetTop: Re(ee.offsetTop, 1),
        vvOffsetLeft: Re(ee.offsetLeft, 1),
        vvPageTop: Re(ee.pageTop, 1),
        vvPageLeft: Re(ee.pageLeft, 1),
        vvHeight: Re(ee.height, 1),
        vvScale: Re(ee.scale, 3),
        scrollX: Re(window.scrollX, 1),
        scrollY: Re(window.scrollY, 1),
        scrollHeight: document.documentElement.scrollHeight,
        innerHeight: window.innerHeight
      }
    }

    function me(ee, Pe) {
      return `${se[ee]} ${Pe}`
    }

    function he(ee) {
      return Qe.map((Pe => me(Pe, String(ee[Pe])))).join(", ")
    }

    function ue(ee, Pe, Ne, Me) {
      return Qe.flatMap((qe => {
        const ye = ee[qe] !== Pe[qe],
          Ye = Ne[qe] < Math.min(ee[qe], Pe[qe]) || Me[qe] > Math.max(ee[qe], Pe[qe]);
        if (!ye && !Ye && !xe.has(qe)) return [];
        return [me(qe, `${ye?`${ee[qe]} -> ${Pe[qe]}`:String(Pe[qe])}${Ye?` (via ${Ne[qe]}..${Me[qe]})`:""}`)]
      })).join(", ")
    }

    function He(ee, Pe, Ne) {
      return Object.fromEntries(Qe.map((Me => [Me, Ne(ee[Me], Pe[Me])])))
    }

    function Xe(ee) {
      var Pe;
      const Ne = (null !== (Pe = ee.getAttribute("class")) && void 0 !== Pe ? Pe : "").trim().replace(/\s+/g, ".").slice(0, 40);
      return `${ee.tagName.toLowerCase()}${Ne?`.${Ne}`:""}`
    }

    function de(ee, Pe) {
      const Ne = [];
      for (let Me = ee.parentElement; null !== Me && Ne.length < le; Me = Me.parentElement) {
        const ee = Pe(Me);
        "auto" !== ee && Ne.push(`${ee} on ${Xe(Me)}`)
      }
      return `${Xe(ee)} touch-action ${Pe(ee)}${Ne.length>0?` (${Ne.join(", ")})`:""}`
    }
    class Ve {
      constructor(ee) {
        this.deps = ee, this.last = void 0, this.low = void 0, this.high = void 0, this.innerScrolled = null, this.burstInGame = !1, this.burstTouch = null, this.lines = 0, this.capped = !1, this.burstStartMs = 0, this.lastEventMs = 0, this.timer = null, this.settle = () => {
          const ee = this.deps.now(),
            Pe = ee - this.lastEventMs;
          if (Pe < ye && ee - this.burstStartMs < Ye) return void(this.timer = setTimeout(this.settle, ye - Pe));
          this.timer = null;
          const Ne = this.deps.read(),
            {
              last: Me,
              innerScrolled: qe,
              burstTouch: le
            } = this,
            se = He(this.low, Ne, Math.min),
            xe = He(this.high, Ne, Math.max);
          if (this.last = Ne, this.low = Ne, this.high = Ne, this.innerScrolled = null, Le = se, me = xe, Qe.every((ee => Le[ee] === me[ee])) || !this.burstInGame || !this.deps.inGame()) return;
          var Le, me;
          if (this.lines === te) return this.capped = !0, void this.deps.log(`further changes unlogged: ${te} lines logged`);
          this.lines++;
          const he = null === le ? "no touch yet" : `touch on ${le.text}, ${Math.round(this.burstStartMs-le.atMs)} ms before`,
            de = null === qe ? "" : `; inner scroll ${Xe(qe)} scrollTop ${Re(qe.scrollTop,1)}`;
          this.deps.log(`moved over ${Math.round(ee-this.burstStartMs)} ms; ${he}${de}: ${ue(Me,Ne,se,xe)}`)
        }, this.last = ee.read(), this.low = this.last, this.high = this.last, ee.log(`start: ${he(this.last)}`)
      }
      moved() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        if (this.capped) return;
        const Pe = null === this.timer ? this.deps.lastTouch() : this.burstTouch;
        if (null !== ee && (null === Pe || !ee.contains(Pe.target))) return;
        const Ne = this.deps.now();
        this.lastEventMs = Ne, null === this.timer && (this.burstStartMs = Ne, this.burstInGame = this.deps.inGame(), this.burstTouch = Pe, this.timer = setTimeout(this.settle, ye));
        const Me = this.deps.read();
        this.low = He(this.low, Me, Math.min), this.high = He(this.high, Me, Math.max), this.innerScrolled = null !== ee && void 0 !== ee ? ee : this.innerScrolled
      }
    }

    function Fe() {
      let ee = null;
      const Pe = new Ve({
        read: Le,
        inGame: () => "inGame" === Me.d.get("gameState"),
        lastTouch: () => ee,
        log: ee => {
          (0, qe.l)("scroll", ee)
        },
        now: () => performance.now()
      });
      document.addEventListener("touchstart", (Pe => {
        if (Pe.target instanceof Element) {
          const Ne = de(Pe.target, (ee => getComputedStyle(ee).touchAction));
          ee = {
            target: Pe.target,
            text: Ne,
            atMs: performance.now()
          }
        }
      }), {
        capture: !0,
        passive: !0
      }), document.addEventListener("scroll", (ee => {
        Pe.moved(ee.target instanceof Element ? ee.target : null)
      }), {
        capture: !0,
        passive: !0
      });
      const Ne = () => {
        Pe.moved()
      };
      window.addEventListener("resize", Ne, {
        passive: !0
      }), window.visualViewport.addEventListener("scroll", Ne, {
        passive: !0
      }), window.visualViewport.addEventListener("resize", Ne, {
        passive: !0
      })
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);