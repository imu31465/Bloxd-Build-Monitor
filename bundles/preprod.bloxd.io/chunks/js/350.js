export const id = 350;
export const ids = [350];
export const modules = {
  54599: (pp, op, gp) => {
    gp.d(op, {
      d: () => Wo,
      f: () => so,
      i: () => vo,
      j: () => ap,
      n: () => co,
      o: () => Bp,
      s: () => qo
    });
    var Zp = gp(54601),
      Tp = gp(54607),
      zp = gp(54629);
    class Op {
      constructor(pp, op, gp, Zp) {
        this.state = pp, this.pos = op, this.explicit = gp, this.view = Zp, this.abortListeners = [], this.abortOnDocChange = !1
      }
      tokenBefore(pp) {
        let op = (0, zp.nb)(this.state).resolveInner(this.pos, -1);
        for (; op && pp.indexOf(op.name) < 0;) op = op.parent;
        return op ? {
          from: op.from,
          to: this.pos,
          text: this.state.sliceDoc(op.from, this.pos),
          type: op.type
        } : null
      }
      matchBefore(pp) {
        let op = this.state.doc.lineAt(this.pos),
          gp = Math.max(op.from, this.pos - 250),
          Zp = op.text.slice(gp - op.from, this.pos - op.from),
          Tp = Zp.search(bp(pp, !1));
        return Tp < 0 ? null : {
          from: gp + Tp,
          to: this.pos,
          text: Zp.slice(Tp)
        }
      }
      get aborted() {
        return null == this.abortListeners
      }
      addEventListener(pp, op, gp) {
        "abort" == pp && this.abortListeners && (this.abortListeners.push(op), gp && gp.onDocChange && (this.abortOnDocChange = !0))
      }
    }

    function Dp(pp) {
      let op = Object.keys(pp).join(""),
        gp = /\w/.test(op);
      return gp && (op = op.replace(/\w/g, "")), `[${gp?"\\w":""}${op.replace(/[^\w\s]/g,"\\$&")}]`
    }

    function ap(pp) {
      let op = pp.map((pp => "string" == typeof pp ? {
          label: pp
        } : pp)),
        [gp, Zp] = op.every((pp => /^\w+$/.test(pp.label))) ? [/\w*$/, /\w+$/] : function(pp) {
          let op = Object.create(null),
            gp = Object.create(null);
          for (let {
              label: Tp
            }
            of pp) {
            op[Tp[0]] = !0;
            for (let pp = 1; pp < Tp.length; pp++) gp[Tp[pp]] = !0
          }
          let Zp = Dp(op) + Dp(gp) + "*$";
          return [new RegExp("^" + Zp), new RegExp(Zp)]
        }(op);
      return pp => {
        let Tp = pp.matchBefore(Zp);
        return Tp || pp.explicit ? {
          from: Tp ? Tp.from : pp.pos,
          options: op,
          validFor: gp
        } : null
      }
    }

    function Bp(pp, op) {
      return gp => {
        for (let op = (0, zp.nb)(gp.state).resolveInner(gp.pos, -1); op; op = op.parent) {
          if (pp.indexOf(op.name) > -1) return null;
          if (op.type.isTop) break
        }
        return op(gp)
      }
    }
    class Ip {
      constructor(pp, op, gp, Zp) {
        this.completion = pp, this.source = op, this.match = gp, this.score = Zp
      }
    }

    function lp(pp) {
      return pp.selection.main.from
    }

    function bp(pp, op) {
      var gp;
      let {
        source: Zp
      } = pp, Tp = op && "^" != Zp[0], zp = "$" != Zp[Zp.length - 1];
      return Tp || zp ? new RegExp(`${Tp?"^":""}(?:${Zp})${zp?"$":""}`, null !== (gp = pp.flags) && void 0 !== gp ? gp : pp.ignoreCase ? "i" : "") : pp
    }
    const jp = Zp.e.define();

    function qp(pp, op, gp, Tp) {
      let {
        main: zp
      } = pp.selection, Op = gp - zp.from, Dp = Tp - zp.from;
      return {
        ...pp.changeByRange((ap => {
          if (ap != zp && gp != Tp && pp.sliceDoc(ap.from + Op, ap.from + Dp) != pp.sliceDoc(gp, Tp)) return {
            range: ap
          };
          let Bp = pp.toText(op);
          return {
            changes: {
              from: ap.from + Op,
              to: Tp == zp.from ? ap.to : ap.from + Dp,
              insert: Bp
            },
            range: Zp.n.cursor(ap.from + Op + Bp.length)
          }
        })),
        scrollIntoView: !0,
        userEvent: "input.complete"
      }
    }
    const Cp = new WeakMap;

    function ip(pp) {
      if (!Array.isArray(pp)) return pp;
      let op = Cp.get(pp);
      return op || Cp.set(pp, op = ap(pp)), op
    }
    const Up = Zp.O.define(),
      rp = Zp.O.define();
    class dp {
      constructor(pp) {
        this.pattern = pp, this.chars = [], this.folded = [], this.any = [], this.precise = [], this.byWord = [], this.score = 0, this.matched = [];
        for (let op = 0; op < pp.length;) {
          let gp = (0, Zp._)(pp, op),
            Tp = (0, Zp.cb)(gp);
          this.chars.push(gp);
          let zp = pp.slice(op, op + Tp),
            Op = zp.toUpperCase();
          this.folded.push((0, Zp._)(Op == zp ? zp.toLowerCase() : Op, 0)), op += Tp
        }
        this.astral = pp.length != this.chars.length
      }
      ret(pp, op) {
        return this.score = pp, this.matched = op, this
      }
      match(pp) {
        if (0 == this.pattern.length) return this.ret(-100, []);
        if (pp.length < this.pattern.length) return null;
        let {
          chars: op,
          folded: gp,
          any: Tp,
          precise: zp,
          byWord: Op
        } = this;
        if (1 == op.length) {
          let Tp = (0, Zp._)(pp, 0),
            zp = (0, Zp.cb)(Tp),
            Op = zp == pp.length ? 0 : -100;
          if (Tp == op[0]);
          else {
            if (Tp != gp[0]) return null;
            Op += -200
          }
          return this.ret(Op, [0, zp])
        }
        let Dp = pp.indexOf(this.pattern);
        if (0 == Dp) return this.ret(pp.length == this.pattern.length ? 0 : -100, [0, this.pattern.length]);
        let ap = op.length,
          Bp = 0;
        if (Dp < 0) {
          for (let zp = 0, Op = Math.min(pp.length, 200); zp < Op && Bp < ap;) {
            let Op = (0, Zp._)(pp, zp);
            Op != op[Bp] && Op != gp[Bp] || (Tp[Bp++] = zp), zp += (0, Zp.cb)(Op)
          }
          if (Bp < ap) return null
        }
        let Ip = 0,
          lp = 0,
          bp = !1,
          jp = 0,
          qp = -1,
          Cp = -1,
          ip = /[a-z]/.test(pp),
          Up = !0;
        for (let rp = 0, dp = Math.min(pp.length, 200), Vp = 0; rp < dp && lp < ap;) {
          let Tp = (0, Zp._)(pp, rp);
          Dp < 0 && (Ip < ap && Tp == op[Ip] && (zp[Ip++] = rp), jp < ap && (Tp == op[jp] || Tp == gp[jp] ? (0 == jp && (qp = rp), Cp = rp + 1, jp++) : jp = 0));
          let Bp, dp = Tp < 255 ? Tp >= 48 && Tp <= 57 || Tp >= 97 && Tp <= 122 ? 2 : Tp >= 65 && Tp <= 90 ? 1 : 0 : (Bp = (0, Zp.sb)(Tp)) != Bp.toLowerCase() ? 1 : Bp != Bp.toUpperCase() ? 2 : 0;
          (!rp || 1 == dp && ip || 0 == Vp && 0 != dp) && (op[lp] == Tp || gp[lp] == Tp && (bp = !0) ? Op[lp++] = rp : Op.length && (Up = !1)), Vp = dp, rp += (0, Zp.cb)(Tp)
        }
        return lp == ap && 0 == Op[0] && Up ? this.result((bp ? -200 : 0) - 100, Op, pp) : jp == ap && 0 == qp ? this.ret(-200 - pp.length + (Cp == pp.length ? 0 : -100), [0, Cp]) : Dp > -1 ? this.ret(-700 - pp.length, [Dp, Dp + this.pattern.length]) : jp == ap ? this.ret(-900 - pp.length, [qp, Cp]) : lp == ap ? this.result((bp ? -200 : 0) - 100 - 700 + (Up ? 0 : -1100), Op, pp) : 2 == op.length ? null : this.result((Tp[0] ? -700 : 0) - 200 - 1100, Tp, pp)
      }
      result(pp, op, gp) {
        let Tp = [],
          zp = 0;
        for (let Op of op) {
          let pp = Op + (this.astral ? (0, Zp.cb)((0, Zp._)(gp, Op)) : 1);
          zp && Tp[zp - 1] == Op ? Tp[zp - 1] = pp : (Tp[zp++] = Op, Tp[zp++] = pp)
        }
        return this.ret(pp - gp.length, Tp)
      }
    }
    class Vp {
      constructor(pp) {
        this.pattern = pp, this.matched = [], this.score = 0, this.folded = pp.toLowerCase()
      }
      match(pp) {
        if (pp.length < this.pattern.length) return null;
        let op = pp.slice(0, this.pattern.length),
          gp = op == this.pattern ? 0 : op.toLowerCase() == this.folded ? -200 : null;
        return null == gp ? null : (this.matched = [0, op.length], this.score = gp + (pp.length == this.pattern.length ? 0 : -100), this)
      }
    }
    const vp = Zp.t.define({
      combine: pp => (0, Zp.gb)(pp, {
        activateOnTyping: !0,
        activateOnCompletion: () => !1,
        activateOnTypingDelay: 100,
        selectOnOpen: !0,
        override: null,
        closeOnBlur: !0,
        maxRenderedOptions: 100,
        defaultKeymap: !0,
        tooltipClass: () => "",
        optionClass: () => "",
        aboveCursor: !1,
        icons: !0,
        addToOptions: [],
        positionInfo: Rp,
        filterStrict: !1,
        compareCompletions: (pp, op) => (pp.sortText || pp.label).localeCompare(op.sortText || op.label),
        interactionDelay: 75,
        updateSyncTime: 100
      }, {
        defaultKeymap: (pp, op) => pp && op,
        closeOnBlur: (pp, op) => pp && op,
        icons: (pp, op) => pp && op,
        tooltipClass: (pp, op) => gp => Sp(pp(gp), op(gp)),
        optionClass: (pp, op) => gp => Sp(pp(gp), op(gp)),
        addToOptions: (pp, op) => pp.concat(op),
        filterStrict: (pp, op) => pp || op
      })
    });

    function Sp(pp, op) {
      return pp ? op ? pp + " " + op : pp : op
    }

    function Rp(pp, op, gp, Zp, zp, Op) {
      let Dp, ap, Bp = pp.textDirection == Tp.d.RTL,
        Ip = Bp,
        lp = !1,
        bp = "top",
        jp = op.left - zp.left,
        qp = zp.right - op.right,
        Cp = Zp.right - Zp.left,
        ip = Zp.bottom - Zp.top;
      if (Ip && jp < Math.min(Cp, qp) ? Ip = !1 : !Ip && qp < Math.min(Cp, jp) && (Ip = !0), Cp <= (Ip ? jp : qp)) Dp = Math.max(zp.top, Math.min(gp.top, zp.bottom - ip)) - op.top, ap = Math.min(400, Ip ? jp : qp);
      else {
        lp = !0, ap = Math.min(400, (Bp ? op.right : zp.right - op.left) - 30);
        let pp = zp.bottom - op.bottom;
        pp >= ip || pp > op.top ? Dp = gp.bottom - op.top : (bp = "bottom", Dp = op.bottom - gp.top)
      }
      return {
        style: `${bp}: ${Dp/((op.bottom-op.top)/Op.offsetHeight)}px; max-width: ${ap/((op.right-op.left)/Op.offsetWidth)}px`,
        class: "cm-completionInfo-" + (lp ? Bp ? "left-narrow" : "right-narrow" : Ip ? "left" : "right")
      }
    }
    const Fp = Zp.O.define();

    function Ap(pp, op, gp) {
      if (pp <= gp) return {
        from: 0,
        to: pp
      };
      if (op < 0 && (op = 0), op <= pp >> 1) {
        let pp = Math.floor(op / gp);
        return {
          from: pp * gp,
          to: (pp + 1) * gp
        }
      }
      let Zp = Math.floor((pp - op) / gp);
      return {
        from: pp - (Zp + 1) * gp,
        to: pp - Zp * gp
      }
    }
    class yp {
      constructor(pp, op, gp) {
        this.view = pp, this.stateField = op, this.applyCompletion = gp, this.info = null, this.infoDestroy = null, this.placeInfoReq = {
          read: () => this.measureInfo(),
          write: pp => this.placeInfo(pp),
          key: this
        }, this.space = null, this.currentClass = "";
        let Zp = pp.state.field(op),
          {
            options: Tp,
            selected: zp
          } = Zp.open,
          Op = pp.state.facet(vp);
        this.optionContent = function(pp) {
          let op = pp.addToOptions.slice();
          return pp.icons && op.push({
            render(pp) {
              let op = document.createElement("div");
              return op.classList.add("cm-completionIcon"), pp.type && op.classList.add(...pp.type.split(/\s+/g).map((pp => "cm-completionIcon-" + pp))), op.setAttribute("aria-hidden", "true"), op
            },
            position: 20
          }), op.push({
            render(pp, op, gp, Zp) {
              let Tp = document.createElement("span");
              Tp.className = "cm-completionLabel";
              let zp = pp.displayLabel || pp.label,
                Op = 0;
              for (let Dp = 0; Dp < Zp.length;) {
                let pp = Zp[Dp++],
                  op = Zp[Dp++];
                pp > Op && Tp.appendChild(document.createTextNode(zp.slice(Op, pp)));
                let gp = Tp.appendChild(document.createElement("span"));
                gp.appendChild(document.createTextNode(zp.slice(pp, op))), gp.className = "cm-completionMatchedText", Op = op
              }
              return Op < zp.length && Tp.appendChild(document.createTextNode(zp.slice(Op))), Tp
            },
            position: 50
          }, {
            render(pp) {
              if (!pp.detail) return null;
              let op = document.createElement("span");
              return op.className = "cm-completionDetail", op.textContent = pp.detail, op
            },
            position: 80
          }), op.sort(((pp, op) => pp.position - op.position)).map((pp => pp.render))
        }(Op), this.optionClass = Op.optionClass, this.tooltipClass = Op.tooltipClass, this.range = Ap(Tp.length, zp, Op.maxRenderedOptions), this.dom = document.createElement("div"), this.dom.className = "cm-tooltip-autocomplete", this.updateTooltipClass(pp.state), this.dom.addEventListener("mousedown", (gp => {
          let {
            options: Zp
          } = pp.state.field(op).open;
          for (let op, Tp = gp.target; Tp && Tp != this.dom; Tp = Tp.parentNode)
            if ("LI" == Tp.nodeName && (op = /-(\d+)$/.exec(Tp.id)) && +op[1] < Zp.length) return this.applyCompletion(pp, Zp[+op[1]]), void gp.preventDefault();
          if (gp.target == this.list) {
            let op = this.list.classList.contains("cm-completionListIncompleteTop") && gp.clientY < this.list.firstChild.getBoundingClientRect().top ? this.range.from - 1 : this.list.classList.contains("cm-completionListIncompleteBottom") && gp.clientY > this.list.lastChild.getBoundingClientRect().bottom ? this.range.to : null;
            null != op && (pp.dispatch({
              effects: Fp.of(op)
            }), gp.preventDefault())
          }
        })), this.dom.addEventListener("focusout", (op => {
          let gp = pp.state.field(this.stateField, !1);
          gp && gp.tooltip && pp.state.facet(vp).closeOnBlur && op.relatedTarget != pp.contentDOM && pp.dispatch({
            effects: rp.of(null)
          })
        })), this.showOptions(Tp, Zp.id)
      }
      mount() {
        this.updateSel()
      }
      showOptions(pp, op) {
        this.list && this.list.remove(), this.list = this.dom.appendChild(this.createListBox(pp, op, this.range)), this.list.addEventListener("scroll", (() => {
          this.info && this.view.requestMeasure(this.placeInfoReq)
        }))
      }
      update(pp) {
        var op;
        let gp = pp.state.field(this.stateField),
          Zp = pp.startState.field(this.stateField);
        if (this.updateTooltipClass(pp.state), gp != Zp) {
          let {
            options: Tp,
            selected: zp,
            disabled: Op
          } = gp.open;
          Zp.open && Zp.open.options == Tp || (this.range = Ap(Tp.length, zp, pp.state.facet(vp).maxRenderedOptions), this.showOptions(Tp, gp.id)), this.updateSel(), Op != (null === (op = Zp.open) || void 0 === op ? void 0 : op.disabled) && this.dom.classList.toggle("cm-tooltip-autocomplete-disabled", !!Op)
        }
      }
      updateTooltipClass(pp) {
        let op = this.tooltipClass(pp);
        if (op != this.currentClass) {
          for (let pp of this.currentClass.split(" ")) pp && this.dom.classList.remove(pp);
          for (let pp of op.split(" ")) pp && this.dom.classList.add(pp);
          this.currentClass = op
        }
      }
      positioned(pp) {
        this.space = pp, this.info && this.view.requestMeasure(this.placeInfoReq)
      }
      updateSel() {
        let pp = this.view.state.field(this.stateField),
          op = pp.open;
        (op.selected > -1 && op.selected < this.range.from || op.selected >= this.range.to) && (this.range = Ap(op.options.length, op.selected, this.view.state.facet(vp).maxRenderedOptions), this.showOptions(op.options, pp.id));
        let gp = this.updateSelectedOption(op.selected);
        if (gp) {
          this.destroyInfo();
          let {
            completion: Zp
          } = op.options[op.selected], {
            info: zp
          } = Zp;
          if (!zp) return;
          let Op = "string" === typeof zp ? document.createTextNode(zp) : zp(Zp);
          if (!Op) return;
          "then" in Op ? Op.then((op => {
            op && this.view.state.field(this.stateField, !1) == pp && this.addInfoPane(op, Zp)
          })).catch((pp => (0, Tp.V)(this.view.state, pp, "completion info"))) : (this.addInfoPane(Op, Zp), gp.setAttribute("aria-describedby", this.info.id))
        }
      }
      addInfoPane(pp, op) {
        this.destroyInfo();
        let gp = this.info = document.createElement("div");
        if (gp.className = "cm-tooltip cm-completionInfo", gp.id = "cm-completionInfo-" + Math.floor(65535 * Math.random()).toString(16), null != pp.nodeType) gp.appendChild(pp), this.infoDestroy = null;
        else {
          let {
            dom: op,
            destroy: Zp
          } = pp;
          gp.appendChild(op), this.infoDestroy = Zp || null
        }
        this.dom.appendChild(gp), this.view.requestMeasure(this.placeInfoReq)
      }
      updateSelectedOption(pp) {
        let op = null;
        for (let gp = this.list.firstChild, Zp = this.range.from; gp; gp = gp.nextSibling, Zp++) "LI" == gp.nodeName && gp.id ? Zp == pp ? gp.hasAttribute("aria-selected") || (gp.setAttribute("aria-selected", "true"), op = gp) : gp.hasAttribute("aria-selected") && (gp.removeAttribute("aria-selected"), gp.removeAttribute("aria-describedby")) : Zp--;
        return op && function(pp, op) {
          let gp = pp.getBoundingClientRect(),
            Zp = op.getBoundingClientRect(),
            Tp = gp.height / pp.offsetHeight;
          Zp.top < gp.top ? pp.scrollTop -= (gp.top - Zp.top) / Tp : Zp.bottom > gp.bottom && (pp.scrollTop += (Zp.bottom - gp.bottom) / Tp)
        }(this.list, op), op
      }
      measureInfo() {
        let pp = this.dom.querySelector("[aria-selected]");
        if (!pp || !this.info) return null;
        let op = this.dom.getBoundingClientRect(),
          gp = this.info.getBoundingClientRect(),
          Zp = pp.getBoundingClientRect(),
          Tp = this.space;
        if (!Tp) {
          let pp = this.dom.ownerDocument.documentElement;
          Tp = {
            left: 0,
            top: 0,
            right: pp.clientWidth,
            bottom: pp.clientHeight
          }
        }
        return Zp.top > Math.min(Tp.bottom, op.bottom) - 10 || Zp.bottom < Math.max(Tp.top, op.top) + 10 ? null : this.view.state.facet(vp).positionInfo(this.view, op, Zp, gp, Tp, this.dom)
      }
      placeInfo(pp) {
        this.info && (pp ? (pp.style && (this.info.style.cssText = pp.style), this.info.className = "cm-tooltip cm-completionInfo " + (pp.class || "")) : this.info.style.cssText = "top: -1e6px")
      }
      createListBox(pp, op, gp) {
        const Zp = document.createElement("ul");
        Zp.id = op, Zp.setAttribute("role", "listbox"), Zp.setAttribute("aria-expanded", "true"), Zp.setAttribute("aria-label", this.view.state.phrase("Completions")), Zp.addEventListener("mousedown", (pp => {
          pp.target == Zp && pp.preventDefault()
        }));
        let Tp = null;
        for (let zp = gp.from; zp < gp.to; zp++) {
          let {
            completion: Op,
            match: Dp
          } = pp[zp], {
            section: ap
          } = Op;
          if (ap) {
            let pp = "string" == typeof ap ? ap : ap.name;
            if (pp != Tp && (zp > gp.from || 0 == gp.from))
              if (Tp = pp, "string" != typeof ap && ap.header) Zp.appendChild(ap.header(ap));
              else {
                Zp.appendChild(document.createElement("completion-section")).textContent = pp
              }
          }
          const Bp = Zp.appendChild(document.createElement("li"));
          Bp.id = op + "-" + zp, Bp.setAttribute("role", "option");
          let Ip = this.optionClass(Op);
          Ip && (Bp.className = Ip);
          for (let pp of this.optionContent) {
            let op = pp(Op, this.view.state, this.view, Dp);
            op && Bp.appendChild(op)
          }
        }
        return gp.from && Zp.classList.add("cm-completionListIncompleteTop"), gp.to < pp.length && Zp.classList.add("cm-completionListIncompleteBottom"), Zp
      }
      destroyInfo() {
        this.info && (this.infoDestroy && this.infoDestroy(), this.info.remove(), this.info = null)
      }
      destroy() {
        this.destroyInfo()
      }
    }

    function sp(pp, op) {
      return gp => new yp(gp, pp, op)
    }

    function Jp(pp) {
      return 100 * (pp.boost || 0) + (pp.apply ? 10 : 0) + (pp.info ? 5 : 0) + (pp.type ? 1 : 0)
    }
    class Lp {
      constructor(pp, op, gp, Zp, Tp, zp) {
        this.options = pp, this.attrs = op, this.tooltip = gp, this.timestamp = Zp, this.selected = Tp, this.disabled = zp
      }
      setSelected(pp, op) {
        return pp == this.selected || pp >= this.options.length ? this : new Lp(this.options, Xp(op, pp), this.tooltip, this.timestamp, pp, this.disabled)
      }
      static build(pp, op, gp, Zp, Tp, zp) {
        if (Zp && !zp && pp.some((pp => pp.isPending))) return Zp.setDisabled();
        let Op = function(pp, op) {
          let gp = [],
            Zp = null,
            Tp = null,
            zp = pp => {
              gp.push(pp);
              let {
                section: op
              } = pp.completion;
              if (op) {
                Zp || (Zp = []);
                let pp = "string" == typeof op ? op : op.name;
                Zp.some((op => op.name == pp)) || Zp.push("string" == typeof op ? {
                  name: pp
                } : op)
              }
            },
            Op = op.facet(vp);
          for (let lp of pp)
            if (lp.hasResult()) {
              let pp = lp.result.getMatch;
              if (!1 === lp.result.filter)
                for (let op of lp.result.options) zp(new Ip(op, lp.source, pp ? pp(op) : [], 1e9 - gp.length));
              else {
                let gp, Zp = op.sliceDoc(lp.from, lp.to),
                  Dp = Op.filterStrict ? new Vp(Zp) : new dp(Zp);
                for (let op of lp.result.options)
                  if (gp = Dp.match(op.label)) {
                    let Zp = op.displayLabel ? pp ? pp(op, gp.matched) : [] : gp.matched,
                      Op = gp.score + (op.boost || 0);
                    if (zp(new Ip(op, lp.source, Zp, Op)), "object" == typeof op.section && "dynamic" === op.section.rank) {
                      let {
                        name: pp
                      } = op.section;
                      Tp || (Tp = Object.create(null)), Tp[pp] = Math.max(Op, Tp[pp] || -1e9)
                    }
                  }
              }
            } if (Zp) {
            let pp = Object.create(null),
              op = 0,
              zp = (pp, op) => ("dynamic" === pp.rank && "dynamic" === op.rank ? Tp[op.name] - Tp[pp.name] : 0) || ("number" == typeof pp.rank ? pp.rank : 1e9) - ("number" == typeof op.rank ? op.rank : 1e9) || (pp.name < op.name ? -1 : 1);
            for (let gp of Zp.sort(zp)) op -= 1e5, pp[gp.name] = op;
            for (let Zp of gp) {
              let {
                section: op
              } = Zp.completion;
              op && (Zp.score += pp["string" == typeof op ? op : op.name])
            }
          }
          let Dp = [],
            ap = null,
            Bp = Op.compareCompletions;
          for (let Ip of gp.sort(((pp, op) => op.score - pp.score || Bp(pp.completion, op.completion)))) {
            let pp = Ip.completion;
            !ap || ap.label != pp.label || ap.detail != pp.detail || null != ap.type && null != pp.type && ap.type != pp.type || ap.apply != pp.apply || ap.boost != pp.boost ? Dp.push(Ip) : Jp(Ip.completion) > Jp(ap) && (Dp[Dp.length - 1] = Ip), ap = Ip.completion
          }
          return Dp
        }(pp, op);
        if (!Op.length) return Zp && pp.some((pp => pp.isPending)) ? Zp.setDisabled() : null;
        let Dp = op.facet(vp).selectOnOpen ? 0 : -1;
        if (Zp && Zp.selected != Dp && -1 != Zp.selected) {
          let pp = Zp.options[Zp.selected].completion;
          for (let op = 0; op < Op.length; op++)
            if (Op[op].completion == pp) {
              Dp = op;
              break
            }
        }
        return new Lp(Op, Xp(gp, Dp), {
          pos: pp.reduce(((pp, op) => op.hasResult() ? Math.min(pp, op.from) : pp), 1e8),
          create: Yp,
          above: Tp.aboveCursor
        }, Zp ? Zp.timestamp : Date.now(), Dp, !1)
      }
      map(pp) {
        return new Lp(this.options, this.attrs, {
          ...this.tooltip,
          pos: pp.mapPos(this.tooltip.pos)
        }, this.timestamp, this.selected, this.disabled)
      }
      setDisabled() {
        return new Lp(this.options, this.attrs, this.tooltip, this.timestamp, this.selected, !0)
      }
    }
    class kp {
      constructor(pp, op, gp) {
        this.active = pp, this.id = op, this.open = gp
      }
      static start() {
        return new kp(mp, "cm-ac-" + Math.floor(2e6 * Math.random()).toString(36), null)
      }
      update(pp) {
        let {
          state: op
        } = pp, gp = op.facet(vp), Zp = (gp.override || op.languageDataAt("autocomplete", lp(op)).map(ip)).map((op => (this.active.find((pp => pp.source == op)) || new cp(op, this.active.some((pp => 0 != pp.state)) ? 1 : 0)).update(pp, gp)));
        Zp.length == this.active.length && Zp.every(((pp, op) => pp == this.active[op])) && (Zp = this.active);
        let Tp = this.open,
          zp = pp.effects.some((pp => pp.is(wp)));
        Tp && pp.docChanged && (Tp = Tp.map(pp.changes)), pp.selection || Zp.some((op => op.hasResult() && pp.changes.touchesRange(op.from, op.to))) || ! function(pp, op) {
          if (pp == op) return !0;
          for (let gp = 0, Zp = 0;;) {
            for (; gp < pp.length && !pp[gp].hasResult();) gp++;
            for (; Zp < op.length && !op[Zp].hasResult();) Zp++;
            let Tp = gp == pp.length,
              zp = Zp == op.length;
            if (Tp || zp) return Tp == zp;
            if (pp[gp++].result != op[Zp++].result) return !1
          }
        }(Zp, this.active) || zp ? Tp = Lp.build(Zp, op, this.id, Tp, gp, zp) : Tp && Tp.disabled && !Zp.some((pp => pp.isPending)) && (Tp = null), !Tp && Zp.every((pp => !pp.isPending)) && Zp.some((pp => pp.hasResult())) && (Zp = Zp.map((pp => pp.hasResult() ? new cp(pp.source, 0) : pp)));
        for (let Op of pp.effects) Op.is(Fp) && (Tp = Tp && Tp.setSelected(Op.value, this.id));
        return Zp == this.active && Tp == this.open ? this : new kp(Zp, this.id, Tp)
      }
      get tooltip() {
        return this.open ? this.open.tooltip : null
      }
      get attrs() {
        return this.open ? this.open.attrs : this.active.length ? Mp : np
      }
    }
    const Mp = {
        "aria-autocomplete": "list"
      },
      np = {};

    function Xp(pp, op) {
      let gp = {
        "aria-autocomplete": "list",
        "aria-haspopup": "listbox",
        "aria-controls": pp
      };
      return op > -1 && (gp["aria-activedescendant"] = pp + "-" + op), gp
    }
    const mp = [];

    function Wp(pp, op) {
      if (pp.isUserEvent("input.complete")) {
        let gp = pp.annotation(jp);
        if (gp && op.activateOnCompletion(gp)) return 12
      }
      let gp = pp.isUserEvent("input.type");
      return gp && op.activateOnTyping ? 5 : gp ? 1 : pp.isUserEvent("delete.backward") ? 2 : pp.selection ? 8 : pp.docChanged ? 16 : 0
    }
    class cp {
      constructor(pp, op) {
        let gp = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this.source = pp, this.state = op, this.explicit = gp
      }
      hasResult() {
        return !1
      }
      get isPending() {
        return 1 == this.state
      }
      update(pp, op) {
        let gp = Wp(pp, op),
          Zp = this;
        (8 & gp || 16 & gp && this.touches(pp)) && (Zp = new cp(Zp.source, 0)), 4 & gp && 0 == Zp.state && (Zp = new cp(this.source, 1)), Zp = Zp.updateFor(pp, gp);
        for (let Tp of pp.effects)
          if (Tp.is(Up)) Zp = new cp(Zp.source, 1, Tp.value);
          else if (Tp.is(rp)) Zp = new cp(Zp.source, 0);
        else if (Tp.is(wp))
          for (let pp of Tp.value) pp.source == Zp.source && (Zp = pp);
        return Zp
      }
      updateFor(pp, op) {
        return this.map(pp.changes)
      }
      map(pp) {
        return this
      }
      touches(pp) {
        return pp.changes.touchesRange(lp(pp.state))
      }
    }
    class Gp extends cp {
      constructor(pp, op, gp, Zp, Tp, zp) {
        super(pp, 3, op), this.limit = gp, this.result = Zp, this.from = Tp, this.to = zp
      }
      hasResult() {
        return !0
      }
      updateFor(pp, op) {
        var gp;
        if (!(3 & op)) return this.map(pp.changes);
        let Zp = this.result;
        Zp.map && !pp.changes.empty && (Zp = Zp.map(Zp, pp.changes));
        let Tp = pp.changes.mapPos(this.from),
          zp = pp.changes.mapPos(this.to, 1),
          Dp = lp(pp.state);
        if (Dp > zp || !Zp || 2 & op && (lp(pp.startState) == this.from || Dp < this.limit)) return new cp(this.source, 4 & op ? 1 : 0);
        let ap = pp.changes.mapPos(this.limit);
        return function(pp, op, gp, Zp) {
          if (!pp) return !1;
          let Tp = op.sliceDoc(gp, Zp);
          return "function" == typeof pp ? pp(Tp, gp, Zp, op) : bp(pp, !0).test(Tp)
        }(Zp.validFor, pp.state, Tp, zp) ? new Gp(this.source, this.explicit, ap, Zp, Tp, zp) : Zp.update && (Zp = Zp.update(Zp, Tp, zp, new Op(pp.state, Dp, !1))) ? new Gp(this.source, this.explicit, ap, Zp, Zp.from, null !== (gp = Zp.to) && void 0 !== gp ? gp : lp(pp.state)) : new cp(this.source, 1, this.explicit)
      }
      map(pp) {
        if (pp.empty) return this;
        return (this.result.map ? this.result.map(this.result, pp) : this.result) ? new Gp(this.source, this.explicit, pp.mapPos(this.limit), this.result, pp.mapPos(this.from), pp.mapPos(this.to, 1)) : new cp(this.source, 0)
      }
      touches(pp) {
        return pp.changes.touchesRange(this.from, this.to)
      }
    }
    const wp = Zp.O.define({
        map: (pp, op) => pp.map((pp => pp.map(op)))
      }),
      Pp = Zp.S.define({
        create: () => kp.start(),
        update: (pp, op) => pp.update(op),
        provide: pp => [Tp.kb.from(pp, (pp => pp.tooltip)), Tp.h.contentAttributes.from(pp, (pp => pp.attrs))]
      });

    function Hp(pp, op) {
      const gp = op.completion.apply || op.completion.label;
      let Zp = pp.state.field(Pp).active.find((pp => pp.source == op.source));
      return Zp instanceof Gp && ("string" == typeof gp ? pp.dispatch({
        ...qp(pp.state, gp, Zp.from, Zp.to),
        annotations: jp.of(op.completion)
      }) : gp(pp, op.completion, Zp.from, Zp.to), !0)
    }
    const Yp = sp(Pp, Hp);

    function xp(pp) {
      let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "option";
      return gp => {
        let Zp = gp.state.field(Pp, !1);
        if (!Zp || !Zp.open || Zp.open.disabled || Date.now() - Zp.open.timestamp < gp.state.facet(vp).interactionDelay) return !1;
        let zp, Op = 1;
        "page" == op && (zp = (0, Tp.E)(gp, Zp.open.tooltip)) && (Op = Math.max(2, Math.floor(zp.dom.offsetHeight / zp.dom.querySelector("li").offsetHeight) - 1));
        let {
          length: Dp
        } = Zp.open.options, ap = Zp.open.selected > -1 ? Zp.open.selected + Op * (pp ? 1 : -1) : pp ? 0 : Dp - 1;
        return ap < 0 ? ap = "page" == op ? 0 : Dp - 1 : ap >= Dp && (ap = "page" == op ? Dp - 1 : 0), gp.dispatch({
          effects: Fp.of(ap)
        }), !0
      }
    }
    const Qp = pp => !!pp.state.field(Pp, !1) && (pp.dispatch({
      effects: Up.of(!0)
    }), !0);
    class Ep {
      constructor(pp, op) {
        this.active = pp, this.context = op, this.time = Date.now(), this.updates = [], this.done = void 0
      }
    }
    const hp = Tp.o.fromClass(class {
        constructor(pp) {
          this.view = pp, this.debounceUpdate = -1, this.running = [], this.debounceAccept = -1, this.pendingStart = !1, this.composing = 0;
          for (let op of pp.state.field(Pp).active) op.isPending && this.startQuery(op)
        }
        update(pp) {
          let op = pp.state.field(Pp),
            gp = pp.state.facet(vp);
          if (!pp.selectionSet && !pp.docChanged && pp.startState.field(Pp) == op) return;
          let Zp = pp.transactions.some((pp => {
            let op = Wp(pp, gp);
            return 8 & op || (pp.selection || pp.docChanged) && !(3 & op)
          }));
          for (let Dp = 0; Dp < this.running.length; Dp++) {
            let op = this.running[Dp];
            if (Zp || op.context.abortOnDocChange && pp.docChanged || op.updates.length + pp.transactions.length > 50 && Date.now() - op.time > 1e3) {
              for (let pp of op.context.abortListeners) try {
                pp()
              } catch (Op) {
                (0, Tp.V)(this.view.state, Op)
              }
              op.context.abortListeners = null, this.running.splice(Dp--, 1)
            } else op.updates.push(...pp.transactions)
          }
          this.debounceUpdate > -1 && clearTimeout(this.debounceUpdate), pp.transactions.some((pp => pp.effects.some((pp => pp.is(Up))))) && (this.pendingStart = !0);
          let zp = this.pendingStart ? 50 : gp.activateOnTypingDelay;
          if (this.debounceUpdate = op.active.some((pp => pp.isPending && !this.running.some((op => op.active.source == pp.source)))) ? setTimeout((() => this.startUpdate()), zp) : -1, 0 != this.composing)
            for (let Tp of pp.transactions) Tp.isUserEvent("input.type") ? this.composing = 2 : 2 == this.composing && Tp.selection && (this.composing = 3)
        }
        startUpdate() {
          this.debounceUpdate = -1, this.pendingStart = !1;
          let {
            state: pp
          } = this.view, op = pp.field(Pp);
          for (let gp of op.active) gp.isPending && !this.running.some((pp => pp.active.source == gp.source)) && this.startQuery(gp);
          this.running.length && op.open && op.open.disabled && (this.debounceAccept = setTimeout((() => this.accept()), this.view.state.facet(vp).updateSyncTime))
        }
        startQuery(pp) {
          let {
            state: op
          } = this.view, gp = lp(op), Zp = new Op(op, gp, pp.explicit, this.view), zp = new Ep(pp, Zp);
          this.running.push(zp), Promise.resolve(pp.source(Zp)).then((pp => {
            zp.context.aborted || (zp.done = pp || null, this.scheduleAccept())
          }), (pp => {
            this.view.dispatch({
              effects: rp.of(null)
            }), (0, Tp.V)(this.view.state, pp)
          }))
        }
        scheduleAccept() {
          this.running.every((pp => void 0 !== pp.done)) ? this.accept() : this.debounceAccept < 0 && (this.debounceAccept = setTimeout((() => this.accept()), this.view.state.facet(vp).updateSyncTime))
        }
        accept() {
          var pp;
          this.debounceAccept > -1 && clearTimeout(this.debounceAccept), this.debounceAccept = -1;
          let op = [],
            gp = this.view.state.facet(vp),
            Zp = this.view.state.field(Pp);
          for (let Tp = 0; Tp < this.running.length; Tp++) {
            let zp = this.running[Tp];
            if (void 0 === zp.done) continue;
            if (this.running.splice(Tp--, 1), zp.done) {
              let Zp = lp(zp.updates.length ? zp.updates[0].startState : this.view.state),
                Tp = Math.min(Zp, zp.done.from + (zp.active.explicit ? 0 : 1)),
                Op = new Gp(zp.active.source, zp.active.explicit, Tp, zp.done, zp.done.from, null !== (pp = zp.done.to) && void 0 !== pp ? pp : Zp);
              for (let pp of zp.updates) Op = Op.update(pp, gp);
              if (Op.hasResult()) {
                op.push(Op);
                continue
              }
            }
            let Op = Zp.active.find((pp => pp.source == zp.active.source));
            if (Op && Op.isPending)
              if (null == zp.done) {
                let pp = new cp(zp.active.source, 0);
                for (let op of zp.updates) pp = pp.update(op, gp);
                pp.isPending || op.push(pp)
              } else this.startQuery(Op)
          }(op.length || Zp.open && Zp.open.disabled) && this.view.dispatch({
            effects: wp.of(op)
          })
        }
      }, {
        eventHandlers: {
          blur(pp) {
            let op = this.view.state.field(Pp, !1);
            if (op && op.tooltip && this.view.state.facet(vp).closeOnBlur) {
              let gp = op.open && (0, Tp.E)(this.view, op.open.tooltip);
              gp && gp.dom.contains(pp.relatedTarget) || setTimeout((() => this.view.dispatch({
                effects: rp.of(null)
              })), 10)
            }
          },
          compositionstart() {
            this.composing = 1
          },
          compositionend() {
            3 == this.composing && setTimeout((() => this.view.dispatch({
              effects: Up.of(!1)
            })), 20), this.composing = 0
          }
        }
      }),
      tp = "object" == typeof navigator && /Win/.test(navigator.platform),
      ep = Zp.z.highest(Tp.h.domEventHandlers({
        keydown(pp, op) {
          let gp = op.state.field(Pp, !1);
          if (!gp || !gp.open || gp.open.disabled || gp.open.selected < 0 || pp.key.length > 1 || pp.ctrlKey && (!tp || !pp.altKey) || pp.metaKey) return !1;
          let Zp = gp.open.options[gp.open.selected],
            Tp = gp.active.find((pp => pp.source == Zp.source)),
            zp = Zp.completion.commitCharacters || Tp.result.commitCharacters;
          return zp && zp.indexOf(pp.key) > -1 && Hp(op, Zp), !1
        }
      })),
      fp = Tp.h.baseTheme({
        ".cm-tooltip.cm-tooltip-autocomplete": {
          "& > ul": {
            fontFamily: "monospace",
            whiteSpace: "nowrap",
            overflow: "hidden auto",
            maxWidth_fallback: "700px",
            maxWidth: "min(700px, 95vw)",
            minWidth: "250px",
            maxHeight: "10em",
            height: "100%",
            listStyle: "none",
            margin: 0,
            padding: 0,
            "& > li, & > completion-section": {
              padding: "1px 3px",
              lineHeight: 1.2
            },
            "& > li": {
              overflowX: "hidden",
              textOverflow: "ellipsis",
              cursor: "pointer"
            },
            "& > completion-section": {
              display: "list-item",
              borderBottom: "1px solid silver",
              paddingLeft: "0.5em",
              opacity: .7
            }
          }
        },
        "&light .cm-tooltip-autocomplete ul li[aria-selected]": {
          background: "#17c",
          color: "white"
        },
        "&light .cm-tooltip-autocomplete-disabled ul li[aria-selected]": {
          background: "#777"
        },
        "&dark .cm-tooltip-autocomplete ul li[aria-selected]": {
          background: "#347",
          color: "white"
        },
        "&dark .cm-tooltip-autocomplete-disabled ul li[aria-selected]": {
          background: "#444"
        },
        ".cm-completionListIncompleteTop:before, .cm-completionListIncompleteBottom:after": {
          content: '"\xb7\xb7\xb7"',
          opacity: .5,
          display: "block",
          textAlign: "center"
        },
        ".cm-tooltip.cm-completionInfo": {
          position: "absolute",
          padding: "3px 9px",
          width: "max-content",
          maxWidth: "400px",
          boxSizing: "border-box",
          whiteSpace: "pre-line"
        },
        ".cm-completionInfo.cm-completionInfo-left": {
          right: "100%"
        },
        ".cm-completionInfo.cm-completionInfo-right": {
          left: "100%"
        },
        ".cm-completionInfo.cm-completionInfo-left-narrow": {
          right: "30px"
        },
        ".cm-completionInfo.cm-completionInfo-right-narrow": {
          left: "30px"
        },
        "&light .cm-snippetField": {
          backgroundColor: "#00000022"
        },
        "&dark .cm-snippetField": {
          backgroundColor: "#ffffff22"
        },
        ".cm-snippetFieldPosition": {
          verticalAlign: "text-top",
          width: 0,
          height: "1.15em",
          display: "inline-block",
          margin: "0 -0.7px -.7em",
          borderLeft: "1.4px dotted #888"
        },
        ".cm-completionMatchedText": {
          textDecoration: "underline"
        },
        ".cm-completionDetail": {
          marginLeft: "0.5em",
          fontStyle: "italic"
        },
        ".cm-completionIcon": {
          fontSize: "90%",
          width: ".8em",
          display: "inline-block",
          textAlign: "center",
          paddingRight: ".6em",
          opacity: "0.6",
          boxSizing: "content-box"
        },
        ".cm-completionIcon-function, .cm-completionIcon-method": {
          "&:after": {
            content: "'\u0192'"
          }
        },
        ".cm-completionIcon-class": {
          "&:after": {
            content: "'\u25cb'"
          }
        },
        ".cm-completionIcon-interface": {
          "&:after": {
            content: "'\u25cc'"
          }
        },
        ".cm-completionIcon-variable": {
          "&:after": {
            content: "'\ud835\udc65'"
          }
        },
        ".cm-completionIcon-constant": {
          "&:after": {
            content: "'\ud835\udc36'"
          }
        },
        ".cm-completionIcon-type": {
          "&:after": {
            content: "'\ud835\udc61'"
          }
        },
        ".cm-completionIcon-enum": {
          "&:after": {
            content: "'\u222a'"
          }
        },
        ".cm-completionIcon-property": {
          "&:after": {
            content: "'\u25a1'"
          }
        },
        ".cm-completionIcon-keyword": {
          "&:after": {
            content: "'\ud83d\udd11\ufe0e'"
          }
        },
        ".cm-completionIcon-namespace": {
          "&:after": {
            content: "'\u25a2'"
          }
        },
        ".cm-completionIcon-text": {
          "&:after": {
            content: "'abc'",
            fontSize: "50%",
            verticalAlign: "middle"
          }
        }
      });
    class Kp {
      constructor(pp, op, gp, Zp) {
        this.field = pp, this.line = op, this.from = gp, this.to = Zp
      }
    }
    class Np {
      constructor(pp, op, gp) {
        this.field = pp, this.from = op, this.to = gp
      }
      map(pp) {
        let op = pp.mapPos(this.from, -1, Zp.x.TrackDel),
          gp = pp.mapPos(this.to, 1, Zp.x.TrackDel);
        return null == op || null == gp ? null : new Np(this.field, op, gp)
      }
    }
    class po {
      constructor(pp, op) {
        this.lines = pp, this.fieldPositions = op
      }
      instantiate(pp, op) {
        let gp = [],
          Zp = [op],
          Tp = pp.doc.lineAt(op),
          Op = /^\s*/.exec(Tp.text)[0];
        for (let ap of this.lines) {
          if (gp.length) {
            let gp = Op,
              Tp = /^\t*/.exec(ap)[0].length;
            for (let op = 0; op < Tp; op++) gp += pp.facet(zp.cb);
            Zp.push(op + gp.length - Tp), ap = gp + ap.slice(Tp)
          }
          gp.push(ap), op += ap.length + 1
        }
        let Dp = this.fieldPositions.map((pp => new Np(pp.field, Zp[pp.line] + pp.from, Zp[pp.line] + pp.to)));
        return {
          text: gp,
          tl: Dp
        }
      }
      static parse(pp) {
        let op, gp = [],
          Zp = [],
          Tp = [];
        for (let zp of pp.split(/\r\n?|\n/)) {
          for (; op = /[#$]\{(?:(\d+)(?::([^{}]*))?|((?:\\[{}]|[^{}])*))\}/.exec(zp);) {
            let pp = op[1] ? +op[1] : null,
              Op = op[2] || op[3] || "",
              Dp = -1,
              ap = Op.replace(/\\[{}]/g, (pp => pp[1]));
            for (let op = 0; op < gp.length; op++)(null != pp ? gp[op].seq == pp : ap && gp[op].name == ap) && (Dp = op);
            if (Dp < 0) {
              let op = 0;
              for (; op < gp.length && (null == pp || null != gp[op].seq && gp[op].seq < pp);) op++;
              gp.splice(op, 0, {
                seq: pp,
                name: ap
              }), Dp = op;
              for (let pp of Tp) pp.field >= Dp && pp.field++
            }
            for (let gp of Tp)
              if (gp.line == Zp.length && gp.from > op.index) {
                let pp = op[2] ? 3 + (op[1] || "").length : 2;
                gp.from -= pp, gp.to -= pp
              } Tp.push(new Kp(Dp, Zp.length, op.index, op.index + ap.length)), zp = zp.slice(0, op.index) + Op + zp.slice(op.index + op[0].length)
          }
          zp = zp.replace(/\\([{}])/g, ((pp, op, gp) => {
            for (let zp of Tp) zp.line == Zp.length && zp.from > gp && (zp.from--, zp.to--);
            return op
          })), Zp.push(zp)
        }
        return new po(Zp, Tp)
      }
    }
    let oo = Tp.c.widget({
        widget: new class extends Tp.q {
          toDOM() {
            let pp = document.createElement("span");
            return pp.className = "cm-snippetFieldPosition", pp
          }
          ignoreEvent() {
            return !1
          }
        }
      }),
      go = Tp.c.mark({
        class: "cm-snippetField"
      });
    class Zo {
      constructor(pp, op) {
        this.tl = pp, this.active = op, this.deco = Tp.c.set(pp.map((pp => (pp.from == pp.to ? oo : go).range(pp.from, pp.to))), !0)
      }
      map(pp) {
        let op = [];
        for (let gp of this.tl) {
          let Zp = gp.map(pp);
          if (!Zp) return null;
          op.push(Zp)
        }
        return new Zo(op, this.active)
      }
      selectionInsideField(pp) {
        return pp.tl.every((pp => this.tl.some((op => op.field == this.active && op.from <= pp.from && op.to >= pp.to))))
      }
    }
    const To = Zp.O.define({
        map: (pp, op) => pp && pp.map(op)
      }),
      zo = Zp.O.define(),
      Oo = Zp.S.define({
        create: () => null,
        update(pp, op) {
          for (let gp of op.effects) {
            if (gp.is(To)) return gp.value;
            if (gp.is(zo) && pp) return new Zo(pp.tl, gp.value)
          }
          return pp && op.docChanged && (pp = pp.map(op.changes)), pp && op.selection && !pp.selectionInsideField(op.selection) && (pp = null), pp
        },
        provide: pp => Tp.h.wZ.from(pp, (pp => pp ? pp.deco : Tp.c.none))
      });

    function Do(pp, op) {
      return Zp.n.create(pp.filter((pp => pp.field == op)).map((pp => Zp.n.range(pp.from, pp.to))))
    }

    function ao(pp) {
      let op = po.parse(pp);
      return (pp, gp, Tp, zp) => {
        let {
          text: Op,
          tl: Dp
        } = op.instantiate(pp.state, Tp), {
          main: ap
        } = pp.state.selection, Bp = {
          changes: {
            from: Tp,
            to: zp == ap.from ? ap.to : zp,
            insert: Zp.V.of(Op)
          },
          scrollIntoView: !0,
          annotations: gp ? [jp.of(gp), Zp.W.userEvent.of("input.complete")] : void 0
        };
        if (Dp.length && (Bp.selection = Do(Dp, 0)), Dp.some((pp => pp.field > 0))) {
          let op = new Zo(Dp, 0),
            gp = Bp.effects = [To.of(op)];
          void 0 === pp.state.field(Oo, !1) && gp.push(Zp.O.appendConfig.of([Oo, jo, Co, fp]))
        }
        pp.dispatch(pp.state.update(Bp))
      }
    }

    function Bo(pp) {
      return op => {
        let {
          state: gp,
          dispatch: Zp
        } = op, Tp = gp.field(Oo, !1);
        if (!Tp || pp < 0 && 0 == Tp.active) return !1;
        let zp = Tp.active + pp,
          Op = pp > 0 && !Tp.tl.some((op => op.field == zp + pp));
        return Zp(gp.update({
          selection: Do(Tp.tl, zp),
          effects: To.of(Op ? null : new Zo(Tp.tl, zp)),
          scrollIntoView: !0
        })), !0
      }
    }
    const Io = [{
        key: "Tab",
        run: Bo(1),
        shift: Bo(-1)
      }, {
        key: "Escape",
        run: pp => {
          let {
            state: op,
            dispatch: gp
          } = pp;
          return !!op.field(Oo, !1) && (gp(op.update({
            effects: To.of(null)
          })), !0)
        }
      }],
      bo = Zp.t.define({
        combine: pp => pp.length ? pp[0] : Io
      }),
      jo = Zp.z.highest(Tp.R.compute([bo], (pp => pp.facet(bo))));

    function qo(pp, op) {
      return {
        ...op,
        apply: ao(pp)
      }
    }
    const Co = Tp.h.domEventHandlers({
      mousedown(pp, op) {
        let gp, Zp = op.state.field(Oo, !1);
        if (!Zp || null == (gp = op.posAtCoords({
            x: pp.clientX,
            y: pp.clientY
          }))) return !1;
        let Tp = Zp.tl.find((pp => pp.from <= gp && pp.to >= gp));
        return !(!Tp || Tp.field == Zp.active) && (op.dispatch({
          selection: Do(Zp.tl, Tp.field),
          effects: To.of(Zp.tl.some((pp => pp.field > Tp.field)) ? new Zo(Zp.tl, Tp.field) : null),
          scrollIntoView: !0
        }), !0)
      }
    });
    const io = {
        brackets: ["(", "[", "{", "'", '"'],
        before: ")]}:;>",
        stringPrefixes: []
      },
      Uo = Zp.O.define({
        map(pp, op) {
          let gp = op.mapPos(pp, -1, Zp.x.TrackAfter);
          return null == gp ? void 0 : gp
        }
      }),
      ro = new class extends Zp.K {};
    ro.startSide = 1, ro.endSide = -1;
    const Vo = Zp.S.define({
      create: () => Zp.G.empty,
      update(pp, op) {
        if (pp = pp.map(op.changes), op.selection) {
          let gp = op.state.doc.lineAt(op.selection.main.head);
          pp = pp.update({
            filter: pp => pp >= gp.from && pp <= gp.to
          })
        }
        for (let gp of op.effects) gp.is(Uo) && (pp = pp.update({
          add: [ro.range(gp.value, gp.value + 1)]
        }));
        return pp
      }
    });

    function vo() {
      return [yo, Vo]
    }
    const So = "()[]{}<>\xab\xbb\xbb\xab\uff3b\uff3d\uff5b\uff5d";

    function Ro(pp) {
      for (let op = 0; op < 16; op += 2)
        if (So.charCodeAt(op) == pp) return So.charAt(op + 1);
      return (0, Zp.sb)(pp < 128 ? pp : pp + 1)
    }

    function Fo(pp, op) {
      return pp.languageDataAt("closeBrackets", op)[0] || io
    }
    const Ao = "object" == typeof navigator && /Android\b/.test(navigator.userAgent),
      yo = Tp.h.inputHandler.of(((pp, op, gp, Tp) => {
        if ((Ao ? pp.composing : pp.compositionStarted) || pp.state.readOnly) return !1;
        let zp = pp.state.selection.main;
        if (Tp.length > 2 || 2 == Tp.length && 1 == (0, Zp.cb)((0, Zp._)(Tp, 0)) || op != zp.from || gp != zp.to) return !1;
        let Op = function(pp, op) {
          let gp = Fo(pp, pp.selection.main.head),
            Tp = gp.brackets || io.brackets;
          for (let zp of Tp) {
            let Op = Ro((0, Zp._)(zp, 0));
            if (op == zp) return Op == zp ? no(pp, zp, Tp.indexOf(zp + zp + zp) > -1, gp) : ko(pp, zp, Op, gp.before || io.before);
            if (op == Op && Jo(pp, pp.selection.main.from)) return Mo(pp, zp, Op)
          }
          return null
        }(pp.state, Tp);
        return !!Op && (pp.dispatch(Op), !0)
      })),
      so = [{
        key: "Backspace",
        run: pp => {
          let {
            state: op,
            dispatch: gp
          } = pp;
          if (op.readOnly) return !1;
          let Tp = Fo(op, op.selection.main.head).brackets || io.brackets,
            zp = null,
            Op = op.changeByRange((pp => {
              if (pp.empty) {
                let gp = function(pp, op) {
                  let gp = pp.sliceString(op - 2, op);
                  return (0, Zp.cb)((0, Zp._)(gp, 0)) == gp.length ? gp : gp.slice(1)
                }(op.doc, pp.head);
                for (let zp of Tp)
                  if (zp == gp && Lo(op.doc, pp.head) == Ro((0, Zp._)(zp, 0))) return {
                    changes: {
                      from: pp.head - zp.length,
                      to: pp.head + zp.length
                    },
                    range: Zp.n.cursor(pp.head - zp.length)
                  }
              }
              return {
                range: zp = pp
              }
            }));
          return zp || gp(op.update(Op, {
            scrollIntoView: !0,
            userEvent: "delete.backward"
          })), !zp
        }
      }];

    function Jo(pp, op) {
      let gp = !1;
      return pp.field(Vo).between(0, pp.doc.length, (pp => {
        pp == op && (gp = !0)
      })), gp
    }

    function Lo(pp, op) {
      let gp = pp.sliceString(op, op + 2);
      return gp.slice(0, (0, Zp.cb)((0, Zp._)(gp, 0)))
    }

    function ko(pp, op, gp, Tp) {
      let zp = null,
        Op = pp.changeByRange((Op => {
          if (!Op.empty) return {
            changes: [{
              insert: op,
              from: Op.from
            }, {
              insert: gp,
              from: Op.to
            }],
            effects: Uo.of(Op.to + op.length),
            range: Zp.n.range(Op.anchor + op.length, Op.head + op.length)
          };
          let Dp = Lo(pp.doc, Op.head);
          return !Dp || /\s/.test(Dp) || Tp.indexOf(Dp) > -1 ? {
            changes: {
              insert: op + gp,
              from: Op.head
            },
            effects: Uo.of(Op.head + op.length),
            range: Zp.n.cursor(Op.head + op.length)
          } : {
            range: zp = Op
          }
        }));
      return zp ? null : pp.update(Op, {
        scrollIntoView: !0,
        userEvent: "input.type"
      })
    }

    function Mo(pp, op, gp) {
      let Tp = null,
        zp = pp.changeByRange((op => op.empty && Lo(pp.doc, op.head) == gp ? {
          changes: {
            from: op.head,
            to: op.head + gp.length,
            insert: gp
          },
          range: Zp.n.cursor(op.head + gp.length)
        } : Tp = {
          range: op
        }));
      return Tp ? null : pp.update(zp, {
        scrollIntoView: !0,
        userEvent: "input.type"
      })
    }

    function no(pp, op, gp, Tp) {
      let Op = Tp.stringPrefixes || io.stringPrefixes,
        Dp = null,
        ap = pp.changeByRange((Tp => {
          if (!Tp.empty) return {
            changes: [{
              insert: op,
              from: Tp.from
            }, {
              insert: op,
              from: Tp.to
            }],
            effects: Uo.of(Tp.to + op.length),
            range: Zp.n.range(Tp.anchor + op.length, Tp.head + op.length)
          };
          let ap, Bp = Tp.head,
            Ip = Lo(pp.doc, Bp);
          if (Ip == op) {
            if (Xo(pp, Bp)) return {
              changes: {
                insert: op + op,
                from: Bp
              },
              effects: Uo.of(Bp + op.length),
              range: Zp.n.cursor(Bp + op.length)
            };
            if (Jo(pp, Bp)) {
              let Tp = gp && pp.sliceDoc(Bp, Bp + 3 * op.length) == op + op + op ? op + op + op : op;
              return {
                changes: {
                  from: Bp,
                  to: Bp + Tp.length,
                  insert: Tp
                },
                range: Zp.n.cursor(Bp + Tp.length)
              }
            }
          } else {
            if (gp && pp.sliceDoc(Bp - 2 * op.length, Bp) == op + op && (ap = mo(pp, Bp - 2 * op.length, Op)) > -1 && Xo(pp, ap)) return {
              changes: {
                insert: op + op + op + op,
                from: Bp
              },
              effects: Uo.of(Bp + op.length),
              range: Zp.n.cursor(Bp + op.length)
            };
            if (pp.charCategorizer(Bp)(Ip) != Zp.k.Word && mo(pp, Bp, Op) > -1 && ! function(pp, op, gp, Zp) {
                let Tp = (0, zp.nb)(pp).resolveInner(op, -1),
                  Op = Zp.reduce(((pp, op) => Math.max(pp, op.length)), 0);
                for (let zp = 0; zp < 5; zp++) {
                  let zp = pp.sliceDoc(Tp.from, Math.min(Tp.to, Tp.from + gp.length + Op)),
                    Dp = zp.indexOf(gp);
                  if (!Dp || Dp > -1 && Zp.indexOf(zp.slice(0, Dp)) > -1) {
                    let op = Tp.firstChild;
                    for (; op && op.from == Tp.from && op.to - op.from > gp.length + Dp;) {
                      if (pp.sliceDoc(op.to - gp.length, op.to) == gp) return !1;
                      op = op.firstChild
                    }
                    return !0
                  }
                  let ap = Tp.to == op && Tp.parent;
                  if (!ap) break;
                  Tp = ap
                }
                return !1
              }(pp, Bp, op, Op)) return {
              changes: {
                insert: op + op,
                from: Bp
              },
              effects: Uo.of(Bp + op.length),
              range: Zp.n.cursor(Bp + op.length)
            }
          }
          return {
            range: Dp = Tp
          }
        }));
      return Dp ? null : pp.update(ap, {
        scrollIntoView: !0,
        userEvent: "input.type"
      })
    }

    function Xo(pp, op) {
      let gp = (0, zp.nb)(pp).resolveInner(op + 1);
      return gp.parent && gp.from == op
    }

    function mo(pp, op, gp) {
      let Tp = pp.charCategorizer(op);
      if (Tp(pp.sliceDoc(op - 1, op)) != Zp.k.Word) return op;
      for (let zp of gp) {
        let gp = op - zp.length;
        if (pp.sliceDoc(gp, op) == zp && Tp(pp.sliceDoc(gp - 1, gp)) != Zp.k.Word) return gp
      }
      return -1
    }

    function Wo() {
      let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [ep, Pp, vp.of(pp), hp, Go, fp]
    }
    const co = [{
        key: "Ctrl-Space",
        run: Qp
      }, {
        mac: "Alt-`",
        run: Qp
      }, {
        mac: "Alt-i",
        run: Qp
      }, {
        key: "Escape",
        run: pp => {
          let op = pp.state.field(Pp, !1);
          return !(!op || !op.active.some((pp => 0 != pp.state))) && (pp.dispatch({
            effects: rp.of(null)
          }), !0)
        }
      }, {
        key: "ArrowDown",
        run: xp(!0)
      }, {
        key: "ArrowUp",
        run: xp(!1)
      }, {
        key: "PageDown",
        run: xp(!0, "page")
      }, {
        key: "PageUp",
        run: xp(!1, "page")
      }, {
        key: "Enter",
        run: pp => {
          let op = pp.state.field(Pp, !1);
          return !(pp.state.readOnly || !op || !op.open || op.open.selected < 0 || op.open.disabled || Date.now() - op.open.timestamp < pp.state.facet(vp).interactionDelay) && Hp(pp, op.open.options[op.open.selected])
        }
      }],
      Go = Zp.z.highest(Tp.R.computeN([vp], (pp => pp.facet(vp).defaultKeymap ? [co] : [])))
  },
  54754: (pp, op, gp) => {
    gp.d(op, {
      e: () => Bp,
      h: () => bp,
      k: () => Ip,
      l: () => lp
    });
    var Zp = gp(54601);
    class Tp {
      constructor(pp, op, gp, Zp) {
        this.origin = pp, this.changes = op, this.effects = gp, this.clientID = Zp
      }
    }
    class zp {
      constructor(pp, op) {
        this.version = pp, this.unconfirmed = op
      }
    }
    const Op = Zp.t.define({
        combine(pp) {
          let op = (0, Zp.gb)(pp, {
            startVersion: 0,
            clientID: null,
            sharedEffects: () => []
          }, {
            generatedID: pp => pp
          });
          return null == op.clientID && (op.clientID = pp.length && pp[0].generatedID || ""), op
        }
      }),
      Dp = Zp.e.define(),
      ap = Zp.S.define({
        create: pp => new zp(pp.facet(Op).startVersion, []),
        update(pp, op) {
          let gp = op.annotation(Dp);
          if (gp) return gp;
          let {
            sharedEffects: Zp,
            clientID: ap
          } = op.startState.facet(Op), Bp = Zp(op);
          return Bp.length || !op.changes.empty ? new zp(pp.version, pp.unconfirmed.concat(new Tp(op, op.changes, Bp, ap))) : pp
        }
      });

    function Bp() {
      let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [ap, Op.of(Object.assign({
        generatedID: Math.floor(1e9 * Math.random()).toString(36)
      }, pp))]
    }

    function Ip(pp, op) {
      let {
        version: gp,
        unconfirmed: Bp
      } = pp.field(ap), {
        clientID: Ip
      } = pp.facet(Op);
      gp += op.length;
      let lp = [],
        bp = null,
        jp = 0;
      for (let Tp of op) {
        let pp = jp < Bp.length ? Bp[jp] : null;
        pp && pp.clientID == Tp.clientID ? (bp && (bp = bp.map(pp.changes, !0)), lp = Zp.O.mapEffects(lp, Tp.changes), jp++) : (lp = Zp.O.mapEffects(lp, Tp.changes), Tp.effects && (lp = lp.concat(Tp.effects)), bp = bp ? bp.compose(Tp.changes) : Tp.changes)
      }
      if (jp && (Bp = Bp.slice(jp)), Bp.length && (bp && (Bp = Bp.map((pp => {
          let op = pp.changes.map(bp);
          return bp = bp.map(pp.changes, !0), new Tp(pp.origin, op, Zp.O.mapEffects(pp.effects, bp), Ip)
        }))), lp.length)) {
        let pp = Bp.reduce(((pp, op) => pp.compose(op.changes)), Zp.ChangeSet.empty(Bp[0].changes.length));
        lp = Zp.O.mapEffects(lp, pp)
      }
      return bp ? pp.update({
        changes: bp,
        effects: lp,
        annotations: [Zp.W.addToHistory.of(!1), Zp.W.remote.of(!0), Dp.of(new zp(gp, Bp))],
        filter: !1
      }) : pp.update({
        annotations: [Dp.of(new zp(gp, Bp))]
      })
    }

    function lp(pp) {
      return pp.field(ap).unconfirmed
    }

    function bp(pp) {
      return pp.field(ap).version
    }
  },
  54643: (pp, op, gp) => {
    gp.d(op, {
      d: () => Uo
    });
    var Zp = gp(54631);
    class Tp {
      constructor(pp, op, gp, Zp, Tp, zp, Op, Dp, ap) {
        let Bp = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0,
          Ip = arguments.length > 10 ? arguments[10] : void 0;
        this.p = pp, this.stack = op, this.state = gp, this.reducePos = Zp, this.pos = Tp, this.score = zp, this.buffer = Op, this.bufferBase = Dp, this.curContext = ap, this.lookAhead = Bp, this.parent = Ip
      }
      toString() {
        return `[${this.stack.filter(((pp,op)=>op%3==0)).concat(this.state)}]@${this.pos}${this.score?"!"+this.score:""}`
      }
      static start(pp, op) {
        let gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          Zp = pp.parser.context;
        return new Tp(pp, [], op, gp, gp, 0, [], 0, Zp ? new zp(Zp, Zp.start) : null, 0, null)
      }
      get context() {
        return this.curContext ? this.curContext.context : null
      }
      pushState(pp, op) {
        this.stack.push(this.state, op, this.bufferBase + this.buffer.length), this.state = pp
      }
      reduce(pp) {
        var op;
        let gp = pp >> 19,
          Zp = 65535 & pp,
          {
            parser: Tp
          } = this.p,
          zp = this.reducePos < this.pos - 25 && this.setLookAhead(this.pos),
          Op = Tp.dynamicPrecedence(Zp);
        if (Op && (this.score += Op), 0 == gp) return this.pushState(Tp.getGoto(this.state, Zp, !0), this.reducePos), Zp < Tp.minRepeatTerm && this.storeNode(Zp, this.reducePos, this.reducePos, zp ? 8 : 4, !0), void this.reduceContext(Zp, this.reducePos);
        let Dp = this.stack.length - 3 * (gp - 1) - (262144 & pp ? 6 : 0),
          ap = Dp ? this.stack[Dp - 2] : this.p.tl[0].from,
          Bp = this.reducePos - ap;
        Bp >= 2e3 && !(null === (op = this.p.parser.nodeSet.types[Zp]) || void 0 === op ? void 0 : op.isAnonymous) && (ap == this.p.lastBigReductionStart ? (this.p.bigReductionCount++, this.p.lastBigReductionSize = Bp) : this.p.lastBigReductionSize < Bp && (this.p.bigReductionCount = 1, this.p.lastBigReductionStart = ap, this.p.lastBigReductionSize = Bp));
        let Ip = Dp ? this.stack[Dp - 1] : 0,
          lp = this.bufferBase + this.buffer.length - Ip;
        if (Zp < Tp.minRepeatTerm || 131072 & pp) {
          let pp = Tp.stateFlag(this.state, 1) ? this.pos : this.reducePos;
          this.storeNode(Zp, ap, pp, lp + 4, !0)
        }
        if (262144 & pp) this.state = this.stack[Dp];
        else {
          let pp = this.stack[Dp - 3];
          this.state = Tp.getGoto(pp, Zp, !0)
        }
        for (; this.stack.length > Dp;) this.stack.pop();
        this.reduceContext(Zp, ap)
      }
      storeNode(pp, op, gp) {
        let Zp = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 4,
          Tp = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        if (0 == pp && (!this.stack.length || this.stack[this.stack.length - 1] < this.buffer.length + this.bufferBase)) {
          let pp = this,
            Zp = this.buffer.length;
          if (0 == Zp && pp.parent && (Zp = pp.bufferBase - pp.parent.bufferBase, pp = pp.parent), Zp > 0 && 0 == pp.buffer[Zp - 4] && pp.buffer[Zp - 1] > -1) {
            if (op == gp) return;
            if (pp.buffer[Zp - 2] >= op) return void(pp.buffer[Zp - 2] = gp)
          }
        }
        if (Tp && this.pos != gp) {
          let Tp = this.buffer.length;
          if (Tp > 0 && (0 != this.buffer[Tp - 4] || this.buffer[Tp - 1] < 0)) {
            let pp = !1;
            for (let op = Tp; op > 0 && this.buffer[op - 2] > gp; op -= 4)
              if (this.buffer[op - 1] >= 0) {
                pp = !0;
                break
              } if (pp)
              for (; Tp > 0 && this.buffer[Tp - 2] > gp;) this.buffer[Tp] = this.buffer[Tp - 4], this.buffer[Tp + 1] = this.buffer[Tp - 3], this.buffer[Tp + 2] = this.buffer[Tp - 2], this.buffer[Tp + 3] = this.buffer[Tp - 1], Tp -= 4, Zp > 4 && (Zp -= 4)
          }
          this.buffer[Tp] = pp, this.buffer[Tp + 1] = op, this.buffer[Tp + 2] = gp, this.buffer[Tp + 3] = Zp
        } else this.buffer.push(pp, op, gp, Zp)
      }
      shift(pp, op, gp, Zp) {
        if (131072 & pp) this.pushState(65535 & pp, this.pos);
        else if (0 == (262144 & pp)) {
          let Tp = pp,
            {
              parser: zp
            } = this.p;
          this.pos = Zp;
          let Op = zp.stateFlag(Tp, 1);
          !Op && (Zp > gp || op <= zp.maxNode) && (this.reducePos = Zp), this.pushState(Tp, Op ? gp : Math.min(gp, this.reducePos)), this.shiftContext(op, gp), op <= zp.maxNode && this.buffer.push(op, gp, Zp, 4)
        } else this.pos = Zp, this.shiftContext(op, gp), op <= this.p.parser.maxNode && this.buffer.push(op, gp, Zp, 4)
      }
      apply(pp, op, gp, Zp) {
        65536 & pp ? this.reduce(pp) : this.shift(pp, op, gp, Zp)
      }
      useNode(pp, op) {
        let gp = this.p.reused.length - 1;
        (gp < 0 || this.p.reused[gp] != pp) && (this.p.reused.push(pp), gp++);
        let Zp = this.pos;
        this.reducePos = this.pos = Zp + pp.length, this.pushState(op, Zp), this.buffer.push(gp, Zp, this.reducePos, -1), this.curContext && this.updateContext(this.curContext.tracker.reuse(this.curContext.context, pp, this, this.p.stream.reset(this.pos - pp.length)))
      }
      split() {
        let pp = this,
          op = pp.buffer.length;
        for (; op > 0 && pp.buffer[op - 2] > pp.reducePos;) op -= 4;
        let gp = pp.buffer.slice(op),
          Zp = pp.bufferBase + op;
        for (; pp && Zp == pp.bufferBase;) pp = pp.parent;
        return new Tp(this.p, this.stack.slice(), this.state, this.reducePos, this.pos, this.score, gp, Zp, this.curContext, this.lookAhead, pp)
      }
      recoverByDelete(pp, op) {
        let gp = pp <= this.p.parser.maxNode;
        gp && this.storeNode(pp, this.pos, op, 4), this.storeNode(0, this.pos, op, gp ? 8 : 4), this.pos = this.reducePos = op, this.score -= 190
      }
      canShift(pp) {
        for (let op = new Op(this);;) {
          let gp = this.p.parser.stateSlot(op.state, 4) || this.p.parser.hasAction(op.state, pp);
          if (0 == gp) return !1;
          if (0 == (65536 & gp)) return !0;
          op.reduce(gp)
        }
      }
      recoverByInsert(pp) {
        if (this.stack.length >= 300) return [];
        let op = this.p.parser.nextStates(this.state);
        if (op.length > 8 || this.stack.length >= 120) {
          let gp = [];
          for (let Zp, Tp = 0; Tp < op.length; Tp += 2)(Zp = op[Tp + 1]) != this.state && this.p.parser.hasAction(Zp, pp) && gp.push(op[Tp], Zp);
          if (this.stack.length < 120)
            for (let pp = 0; gp.length < 8 && pp < op.length; pp += 2) {
              let Zp = op[pp + 1];
              gp.some(((pp, op) => 1 & op && pp == Zp)) || gp.push(op[pp], Zp)
            }
          op = gp
        }
        let gp = [];
        for (let Zp = 0; Zp < op.length && gp.length < 4; Zp += 2) {
          let pp = op[Zp + 1];
          if (pp == this.state) continue;
          let Tp = this.split();
          Tp.pushState(pp, this.pos), Tp.storeNode(0, Tp.pos, Tp.pos, 4, !0), Tp.shiftContext(op[Zp], this.pos), Tp.reducePos = this.pos, Tp.score -= 200, gp.push(Tp)
        }
        return gp
      }
      forceReduce() {
        let {
          parser: pp
        } = this.p, op = pp.stateSlot(this.state, 5);
        if (0 == (65536 & op)) return !1;
        if (!pp.validAction(this.state, op)) {
          let gp = op >> 19,
            Zp = 65535 & op,
            Tp = this.stack.length - 3 * gp;
          if (Tp < 0 || pp.getGoto(this.stack[Tp], Zp, !1) < 0) {
            let pp = this.findForcedReduction();
            if (null == pp) return !1;
            op = pp
          }
          this.storeNode(0, this.pos, this.pos, 4, !0), this.score -= 100
        }
        return this.reducePos = this.pos, this.reduce(op), !0
      }
      findForcedReduction() {
        let {
          parser: pp
        } = this.p, op = [], gp = (Zp, Tp) => {
          if (!op.includes(Zp)) return op.push(Zp), pp.allActions(Zp, (op => {
            if (393216 & op);
            else if (65536 & op) {
              let gp = (op >> 19) - Tp;
              if (gp > 1) {
                let Zp = 65535 & op,
                  Tp = this.stack.length - 3 * gp;
                if (Tp >= 0 && pp.getGoto(this.stack[Tp], Zp, !1) >= 0) return gp << 19 | 65536 | Zp
              }
            } else {
              let pp = gp(op, Tp + 1);
              if (null != pp) return pp
            }
          }))
        };
        return gp(this.state, 0)
      }
      forceAll() {
        for (; !this.p.parser.stateFlag(this.state, 2);)
          if (!this.forceReduce()) {
            this.storeNode(0, this.pos, this.pos, 4, !0);
            break
          } return this
      }
      get deadEnd() {
        if (3 != this.stack.length) return !1;
        let {
          parser: pp
        } = this.p;
        return 65535 == pp.data[pp.stateSlot(this.state, 1)] && !pp.stateSlot(this.state, 4)
      }
      restart() {
        this.storeNode(0, this.pos, this.pos, 4, !0), this.state = this.stack[0], this.stack.length = 0
      }
      sameState(pp) {
        if (this.state != pp.state || this.stack.length != pp.stack.length) return !1;
        for (let op = 0; op < this.stack.length; op += 3)
          if (this.stack[op] != pp.stack[op]) return !1;
        return !0
      }
      get parser() {
        return this.p.parser
      }
      dialectEnabled(pp) {
        return this.p.parser.dialect.flags[pp]
      }
      shiftContext(pp, op) {
        this.curContext && this.updateContext(this.curContext.tracker.shift(this.curContext.context, pp, this, this.p.stream.reset(op)))
      }
      reduceContext(pp, op) {
        this.curContext && this.updateContext(this.curContext.tracker.reduce(this.curContext.context, pp, this, this.p.stream.reset(op)))
      }
      emitContext() {
        let pp = this.buffer.length - 1;
        (pp < 0 || -3 != this.buffer[pp]) && this.buffer.push(this.curContext.hash, this.pos, this.pos, -3)
      }
      emitLookAhead() {
        let pp = this.buffer.length - 1;
        (pp < 0 || -4 != this.buffer[pp]) && this.buffer.push(this.lookAhead, this.pos, this.pos, -4)
      }
      updateContext(pp) {
        if (pp != this.curContext.context) {
          let op = new zp(this.curContext.tracker, pp);
          op.hash != this.curContext.hash && this.emitContext(), this.curContext = op
        }
      }
      setLookAhead(pp) {
        return !(pp <= this.lookAhead) && (this.emitLookAhead(), this.lookAhead = pp, !0)
      }
      close() {
        this.curContext && this.curContext.tracker.strict && this.emitContext(), this.lookAhead > 0 && this.emitLookAhead()
      }
    }
    class zp {
      constructor(pp, op) {
        this.tracker = pp, this.context = op, this.hash = pp.strict ? pp.hash(op) : 0
      }
    }
    class Op {
      constructor(pp) {
        this.start = pp, this.state = pp.state, this.stack = pp.stack, this.base = this.stack.length
      }
      reduce(pp) {
        let op = 65535 & pp,
          gp = pp >> 19;
        0 == gp ? (this.stack == this.start.stack && (this.stack = this.stack.slice()), this.stack.push(this.state, 0, 0), this.base += 3) : this.base -= 3 * (gp - 1);
        let Zp = this.start.p.parser.getGoto(this.stack[this.base - 3], op, !0);
        this.state = Zp
      }
    }
    class Dp {
      constructor(pp, op, gp) {
        this.stack = pp, this.pos = op, this.index = gp, this.buffer = pp.buffer, 0 == this.index && this.maybeNext()
      }
      static create(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : pp.bufferBase + pp.buffer.length;
        return new Dp(pp, op, op - pp.bufferBase)
      }
      maybeNext() {
        let pp = this.stack.parent;
        null != pp && (this.index = this.stack.bufferBase - pp.bufferBase, this.stack = pp, this.buffer = pp.buffer)
      }
      get id() {
        return this.buffer[this.index - 4]
      }
      get start() {
        return this.buffer[this.index - 3]
      }
      get end() {
        return this.buffer[this.index - 2]
      }
      get size() {
        return this.buffer[this.index - 1]
      }
      next() {
        this.index -= 4, this.pos -= 4, 0 == this.index && this.maybeNext()
      }
      fork() {
        return new Dp(this.stack, this.pos, this.index)
      }
    }

    function ap(pp) {
      let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Uint16Array;
      if ("string" != typeof pp) return pp;
      let gp = null;
      for (let Zp = 0, Tp = 0; Zp < pp.length;) {
        let zp = 0;
        for (;;) {
          let op = pp.charCodeAt(Zp++),
            gp = !1;
          if (126 == op) {
            zp = 65535;
            break
          }
          op >= 92 && op--, op >= 34 && op--;
          let Tp = op - 32;
          if (Tp >= 46 && (Tp -= 46, gp = !0), zp += Tp, gp) break;
          zp *= 46
        }
        gp ? gp[Tp++] = zp : gp = new op(zp)
      }
      return gp
    }
    class Bp {
      constructor() {
        this.start = -1, this.value = -1, this.end = -1, this.extended = -1, this.lookAhead = 0, this.mask = 0, this.context = 0
      }
    }
    const Ip = new Bp;
    class lp {
      constructor(pp, op) {
        this.input = pp, this.tl = op, this.chunk = "", this.chunkOff = 0, this.chunk2 = "", this.chunk2Pos = 0, this.next = -1, this.token = Ip, this.rangeIndex = 0, this.pos = this.chunkPos = op[0].from, this.range = op[0], this.end = op[op.length - 1].to, this.readNext()
      }
      resolveOffset(pp, op) {
        let gp = this.range,
          Zp = this.rangeIndex,
          Tp = this.pos + pp;
        for (; Tp < gp.from;) {
          if (!Zp) return null;
          let pp = this.tl[--Zp];
          Tp -= gp.from - pp.to, gp = pp
        }
        for (; op < 0 ? Tp > gp.to : Tp >= gp.to;) {
          if (Zp == this.tl.length - 1) return null;
          let pp = this.tl[++Zp];
          Tp += pp.from - gp.to, gp = pp
        }
        return Tp
      }
      clipPos(pp) {
        if (pp >= this.range.from && pp < this.range.to) return pp;
        for (let op of this.tl)
          if (op.to > pp) return Math.max(pp, op.from);
        return this.end
      }
      peek(pp) {
        let op, gp, Zp = this.chunkOff + pp;
        if (Zp >= 0 && Zp < this.chunk.length) op = this.pos + pp, gp = this.chunk.charCodeAt(Zp);
        else {
          let Zp = this.resolveOffset(pp, 1);
          if (null == Zp) return -1;
          if (op = Zp, op >= this.chunk2Pos && op < this.chunk2Pos + this.chunk2.length) gp = this.chunk2.charCodeAt(op - this.chunk2Pos);
          else {
            let pp = this.rangeIndex,
              Zp = this.range;
            for (; Zp.to <= op;) Zp = this.tl[++pp];
            this.chunk2 = this.input.chunk(this.chunk2Pos = op), op + this.chunk2.length > Zp.to && (this.chunk2 = this.chunk2.slice(0, Zp.to - op)), gp = this.chunk2.charCodeAt(0)
          }
        }
        return op >= this.token.lookAhead && (this.token.lookAhead = op + 1), gp
      }
      acceptToken(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          gp = op ? this.resolveOffset(op, -1) : this.pos;
        if (null == gp || gp < this.token.start) throw new RangeError("Token end out of bounds");
        this.token.value = pp, this.token.end = gp
      }
      acceptTokenTo(pp, op) {
        this.token.value = pp, this.token.end = op
      }
      getChunk() {
        if (this.pos >= this.chunk2Pos && this.pos < this.chunk2Pos + this.chunk2.length) {
          let {
            chunk: pp,
            chunkPos: op
          } = this;
          this.chunk = this.chunk2, this.chunkPos = this.chunk2Pos, this.chunk2 = pp, this.chunk2Pos = op, this.chunkOff = this.pos - this.chunkPos
        } else {
          this.chunk2 = this.chunk, this.chunk2Pos = this.chunkPos;
          let pp = this.input.chunk(this.pos),
            op = this.pos + pp.length;
          this.chunk = op > this.range.to ? pp.slice(0, this.range.to - this.pos) : pp, this.chunkPos = this.pos, this.chunkOff = 0
        }
      }
      readNext() {
        return this.chunkOff >= this.chunk.length && (this.getChunk(), this.chunkOff == this.chunk.length) ? this.next = -1 : this.next = this.chunk.charCodeAt(this.chunkOff)
      }
      advance() {
        let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
        for (this.chunkOff += pp; this.pos + pp >= this.range.to;) {
          if (this.rangeIndex == this.tl.length - 1) return this.setDone();
          pp -= this.range.to - this.pos, this.range = this.tl[++this.rangeIndex], this.pos = this.range.from
        }
        return this.pos += pp, this.pos >= this.token.lookAhead && (this.token.lookAhead = this.pos + 1), this.readNext()
      }
      setDone() {
        return this.pos = this.chunkPos = this.end, this.range = this.tl[this.rangeIndex = this.tl.length - 1], this.chunk = "", this.next = -1
      }
      reset(pp, op) {
        if (op ? (this.token = op, op.start = pp, op.lookAhead = pp + 1, op.value = op.extended = -1) : this.token = Ip, this.pos != pp) {
          if (this.pos = pp, pp == this.end) return this.setDone(), this;
          for (; pp < this.range.from;) this.range = this.tl[--this.rangeIndex];
          for (; pp >= this.range.to;) this.range = this.tl[++this.rangeIndex];
          pp >= this.chunkPos && pp < this.chunkPos + this.chunk.length ? this.chunkOff = pp - this.chunkPos : (this.chunk = "", this.chunkOff = 0), this.readNext()
        }
        return this
      }
      read(pp, op) {
        if (pp >= this.chunkPos && op <= this.chunkPos + this.chunk.length) return this.chunk.slice(pp - this.chunkPos, op - this.chunkPos);
        if (pp >= this.chunk2Pos && op <= this.chunk2Pos + this.chunk2.length) return this.chunk2.slice(pp - this.chunk2Pos, op - this.chunk2Pos);
        if (pp >= this.range.from && op <= this.range.to) return this.input.read(pp, op);
        let gp = "";
        for (let Zp of this.tl) {
          if (Zp.from >= op) break;
          Zp.to > pp && (gp += this.input.read(Math.max(Zp.from, pp), Math.min(Zp.to, op)))
        }
        return gp
      }
    }
    class bp {
      constructor(pp, op) {
        this.data = pp, this.id = op
      }
      token(pp, op) {
        let {
          parser: gp
        } = op.p;
        Cp(this.data, pp, op, this.id, gp.data, gp.tokenPrecTable)
      }
    }
    bp.prototype.contextual = bp.prototype.fallback = bp.prototype.extend = !1;
    class jp {
      constructor(pp, op, gp) {
        this.precTable = op, this.elseToken = gp, this.data = "string" == typeof pp ? ap(pp) : pp
      }
      token(pp, op) {
        let gp = pp.pos,
          Zp = 0;
        for (;;) {
          let gp = pp.next < 0,
            Tp = pp.resolveOffset(1, 1);
          if (Cp(this.data, pp, op, 0, this.data, this.precTable), pp.token.value > -1) break;
          if (null == this.elseToken) return;
          if (gp || Zp++, null == Tp) break;
          pp.reset(Tp, pp.token)
        }
        Zp && (pp.reset(gp, pp.token), pp.acceptToken(this.elseToken, Zp))
      }
    }
    jp.prototype.contextual = bp.prototype.fallback = bp.prototype.extend = !1;
    class qp {
      constructor(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.token = pp, this.contextual = !!op.contextual, this.fallback = !!op.fallback, this.extend = !!op.extend
      }
    }

    function Cp(pp, op, gp, Zp, Tp, zp) {
      let Op = 0,
        Dp = 1 << Zp,
        {
          dialect: ap
        } = gp.p.parser;
      pp: for (; 0 != (Dp & pp[Op]);) {
        let gp = pp[Op + 1];
        for (let lp = Op + 3; lp < gp; lp += 2)
          if ((pp[lp + 1] & Dp) > 0) {
            let gp = pp[lp];
            if (ap.allows(gp) && (-1 == op.token.value || op.token.value == gp || Up(gp, op.token.value, Tp, zp))) {
              op.acceptToken(gp);
              break
            }
          } let Zp = op.next,
          Bp = 0,
          Ip = pp[Op + 2];
        if (!(op.next < 0 && Ip > Bp && 65535 == pp[gp + 3 * Ip - 3])) {
          for (; Bp < Ip;) {
            let Tp = Bp + Ip >> 1,
              zp = gp + Tp + (Tp << 1),
              Dp = pp[zp],
              ap = pp[zp + 1] || 65536;
            if (Zp < Dp) Ip = Tp;
            else {
              if (!(Zp >= ap)) {
                Op = pp[zp + 2], op.advance();
                continue pp
              }
              Bp = Tp + 1
            }
          }
          break
        }
        Op = pp[gp + 3 * Ip - 1]
      }
    }

    function ip(pp, op, gp) {
      for (let Zp, Tp = op; 65535 != (Zp = pp[Tp]); Tp++)
        if (Zp == gp) return Tp - op;
      return -1
    }

    function Up(pp, op, gp, Zp) {
      let Tp = ip(gp, Zp, op);
      return Tp < 0 || ip(gp, Zp, pp) < Tp
    }
    const rp = "undefined" != typeof process && {
      NODE_ENV: "production",
      PUBLIC_URL: "",
      WDS_SOCKET_HOST: void 0,
      WDS_SOCKET_PATH: void 0,
      WDS_SOCKET_PORT: void 0,
      FAST_REFRESH: !0,
      REACT_APP_DEV_URLS: "false"
    } && /\bparse\b/.test({
      NODE_ENV: "production",
      PUBLIC_URL: "",
      WDS_SOCKET_HOST: void 0,
      WDS_SOCKET_PATH: void 0,
      WDS_SOCKET_PORT: void 0,
      FAST_REFRESH: !0,
      REACT_APP_DEV_URLS: "false"
    }.LOG);
    let dp = null;

    function Vp(pp, op, gp) {
      let Tp = pp.cursor(Zp.e.IncludeAnonymous);
      for (Tp.moveTo(op);;)
        if (!(gp < 0 ? Tp.childBefore(op) : Tp.childAfter(op)))
          for (;;) {
            if ((gp < 0 ? Tp.to < op : Tp.from > op) && !Tp.type.isError) return gp < 0 ? Math.max(0, Math.min(Tp.to - 1, op - 25)) : Math.min(pp.length, Math.max(Tp.from + 1, op + 25));
            if (gp < 0 ? Tp.prevSibling() : Tp.nextSibling()) break;
            if (!Tp.parent()) return gp < 0 ? 0 : pp.length
          }
    }
    class vp {
      constructor(pp, op) {
        this.fragments = pp, this.nodeSet = op, this.i = 0, this.fragment = null, this.safeFrom = -1, this.safeTo = -1, this.trees = [], this.start = [], this.index = [], this.nextFragment()
      }
      nextFragment() {
        let pp = this.fragment = this.i == this.fragments.length ? null : this.fragments[this.i++];
        if (pp) {
          for (this.safeFrom = pp.openStart ? Vp(pp.tree, pp.from + pp.offset, 1) - pp.offset : pp.from, this.safeTo = pp.openEnd ? Vp(pp.tree, pp.to + pp.offset, -1) - pp.offset : pp.to; this.trees.length;) this.trees.pop(), this.start.pop(), this.index.pop();
          this.trees.push(pp.tree), this.start.push(-pp.offset), this.index.push(0), this.nextStart = this.safeFrom
        } else this.nextStart = 1e9
      }
      nodeAt(pp) {
        if (pp < this.nextStart) return null;
        for (; this.fragment && this.safeTo <= pp;) this.nextFragment();
        if (!this.fragment) return null;
        for (;;) {
          let op = this.trees.length - 1;
          if (op < 0) return this.nextFragment(), null;
          let gp = this.trees[op],
            Tp = this.index[op];
          if (Tp == gp.children.length) {
            this.trees.pop(), this.start.pop(), this.index.pop();
            continue
          }
          let zp = gp.children[Tp],
            Op = this.start[op] + gp.positions[Tp];
          if (Op > pp) return this.nextStart = Op, null;
          if (zp instanceof Zp.t) {
            if (Op == pp) {
              if (Op < this.safeFrom) return null;
              let pp = Op + zp.length;
              if (pp <= this.safeTo) {
                let op = zp.prop(Zp.g.lookAhead);
                if (!op || pp + op < this.fragment.to) return zp
              }
            }
            this.index[op]++, Op + zp.length >= Math.max(this.safeFrom, pp) && (this.trees.push(zp), this.start.push(Op), this.index.push(0))
          } else this.index[op]++, this.nextStart = Op + zp.length
        }
      }
    }
    class Sp {
      constructor(pp, op) {
        this.stream = op, this.tokens = [], this.mainToken = null, this.actions = [], this.tokens = pp.tokenizers.map((pp => new Bp))
      }
      getActions(pp) {
        let op = 0,
          gp = null,
          {
            parser: Zp
          } = pp.p,
          {
            tokenizers: Tp
          } = Zp,
          zp = Zp.stateSlot(pp.state, 3),
          Op = pp.curContext ? pp.curContext.hash : 0,
          Dp = 0;
        for (let ap = 0; ap < Tp.length; ap++) {
          if (0 == (1 << ap & zp)) continue;
          let Zp = Tp[ap],
            Bp = this.tokens[ap];
          if ((!gp || Zp.fallback) && ((Zp.contextual || Bp.start != pp.pos || Bp.mask != zp || Bp.context != Op) && (this.updateCachedToken(Bp, Zp, pp), Bp.mask = zp, Bp.context = Op), Bp.lookAhead > Bp.end + 25 && (Dp = Math.max(Bp.lookAhead, Dp)), 0 != Bp.value)) {
            let Tp = op;
            if (Bp.extended > -1 && (op = this.addActions(pp, Bp.extended, Bp.end, op)), op = this.addActions(pp, Bp.value, Bp.end, op), !Zp.extend && (gp = Bp, op > Tp)) break
          }
        }
        for (; this.actions.length > op;) this.actions.pop();
        return Dp && pp.setLookAhead(Dp), gp || pp.pos != this.stream.end || (gp = new Bp, gp.value = pp.p.parser.eofTerm, gp.start = gp.end = pp.pos, op = this.addActions(pp, gp.value, gp.end, op)), this.mainToken = gp, this.actions
      }
      getMainToken(pp) {
        if (this.mainToken) return this.mainToken;
        let op = new Bp,
          {
            pos: gp,
            p: Zp
          } = pp;
        return op.start = gp, op.end = Math.min(gp + 1, Zp.stream.end), op.value = gp == Zp.stream.end ? Zp.parser.eofTerm : 0, op
      }
      updateCachedToken(pp, op, gp) {
        let Zp = this.stream.clipPos(gp.pos);
        if (op.token(this.stream.reset(Zp, pp), gp), pp.value > -1) {
          let {
            parser: op
          } = gp.p;
          for (let Zp = 0; Zp < op.specialized.length; Zp++)
            if (op.specialized[Zp] == pp.value) {
              let Tp = op.specializers[Zp](this.stream.read(pp.start, pp.end), gp);
              if (Tp >= 0 && gp.p.parser.dialect.allows(Tp >> 1)) {
                0 == (1 & Tp) ? pp.value = Tp >> 1 : pp.extended = Tp >> 1;
                break
              }
            }
        } else pp.value = 0, pp.end = this.stream.clipPos(Zp + 1)
      }
      putAction(pp, op, gp, Zp) {
        for (let Tp = 0; Tp < Zp; Tp += 3)
          if (this.actions[Tp] == pp) return Zp;
        return this.actions[Zp++] = pp, this.actions[Zp++] = op, this.actions[Zp++] = gp, Zp
      }
      addActions(pp, op, gp, Zp) {
        let {
          state: Tp
        } = pp, {
          parser: zp
        } = pp.p, {
          data: Op
        } = zp;
        for (let Dp = 0; Dp < 2; Dp++)
          for (let pp = zp.stateSlot(Tp, Dp ? 2 : 1);; pp += 3) {
            if (65535 == Op[pp]) {
              if (1 != Op[pp + 1]) {
                0 == Zp && 2 == Op[pp + 1] && (Zp = this.putAction(Jp(Op, pp + 2), op, gp, Zp));
                break
              }
              pp = Jp(Op, pp + 2)
            }
            Op[pp] == op && (Zp = this.putAction(Jp(Op, pp + 1), op, gp, Zp))
          }
        return Zp
      }
    }
    class Rp {
      constructor(pp, op, gp, Zp) {
        this.parser = pp, this.input = op, this.tl = Zp, this.recovering = 0, this.nextStackID = 9812, this.minStackPos = 0, this.reused = [], this.stoppedAt = null, this.lastBigReductionStart = -1, this.lastBigReductionSize = 0, this.bigReductionCount = 0, this.stream = new lp(op, Zp), this.tokens = new Sp(pp, this.stream), this.topTerm = pp.top[1];
        let {
          from: zp
        } = Zp[0];
        this.stacks = [Tp.start(this, pp.top[0], zp)], this.fragments = gp.length && this.stream.end - zp > 4 * pp.bufferLength ? new vp(gp, pp.nodeSet) : null
      }
      get parsedPos() {
        return this.minStackPos
      }
      advance() {
        let pp, op, gp = this.stacks,
          Zp = this.minStackPos,
          Tp = this.stacks = [];
        if (this.bigReductionCount > 300 && 1 == gp.length) {
          let [pp] = gp;
          for (; pp.forceReduce() && pp.stack.length && pp.stack[pp.stack.length - 2] >= this.lastBigReductionStart;);
          this.bigReductionCount = this.lastBigReductionSize = 0
        }
        for (let zp = 0; zp < gp.length; zp++) {
          let Op = gp[zp];
          for (;;) {
            if (this.tokens.mainToken = null, Op.pos > Zp) Tp.push(Op);
            else {
              if (this.advanceStack(Op, Tp, gp)) continue;
              {
                pp || (pp = [], op = []), pp.push(Op);
                let gp = this.tokens.getMainToken(Op);
                op.push(gp.value, gp.end)
              }
            }
            break
          }
        }
        if (!Tp.length) {
          let op = pp && function(pp) {
            let op = null;
            for (let gp of pp) {
              let pp = gp.p.stoppedAt;
              (gp.pos == gp.p.stream.end || null != pp && gp.pos > pp) && gp.p.parser.stateFlag(gp.state, 2) && (!op || op.score < gp.score) && (op = gp)
            }
            return op
          }(pp);
          if (op) return rp && console.log("Finish with " + this.stackID(op)), this.stackToTree(op);
          if (this.parser.strict) throw rp && pp && console.log("Stuck with token " + (this.tokens.mainToken ? this.parser.getName(this.tokens.mainToken.value) : "none")), new SyntaxError("No parse at " + Zp);
          this.recovering || (this.recovering = 5)
        }
        if (this.recovering && pp) {
          let gp = null != this.stoppedAt && pp[0].pos > this.stoppedAt ? pp[0] : this.runRecovery(pp, op, Tp);
          if (gp) return rp && console.log("Force-finish " + this.stackID(gp)), this.stackToTree(gp.forceAll())
        }
        if (this.recovering) {
          let pp = 1 == this.recovering ? 1 : 3 * this.recovering;
          if (Tp.length > pp)
            for (Tp.sort(((pp, op) => op.score - pp.score)); Tp.length > pp;) Tp.pop();
          Tp.some((pp => pp.reducePos > Zp)) && this.recovering--
        } else if (Tp.length > 1) {
          pp: for (let pp = 0; pp < Tp.length - 1; pp++) {
            let op = Tp[pp];
            for (let gp = pp + 1; gp < Tp.length; gp++) {
              let Zp = Tp[gp];
              if (op.sameState(Zp) || op.buffer.length > 500 && Zp.buffer.length > 500) {
                if (!((op.score - Zp.score || op.buffer.length - Zp.buffer.length) > 0)) {
                  Tp.splice(pp--, 1);
                  continue pp
                }
                Tp.splice(gp--, 1)
              }
            }
          }
          Tp.length > 12 && (Tp.sort(((pp, op) => op.score - pp.score)), Tp.splice(12, Tp.length - 12))
        }
        this.minStackPos = Tp[0].pos;
        for (let zp = 1; zp < Tp.length; zp++) Tp[zp].pos < this.minStackPos && (this.minStackPos = Tp[zp].pos);
        return null
      }
      stopAt(pp) {
        if (null != this.stoppedAt && this.stoppedAt < pp) throw new RangeError("Can't move stoppedAt forward");
        this.stoppedAt = pp
      }
      advanceStack(pp, op, gp) {
        let Tp = pp.pos,
          {
            parser: zp
          } = this,
          Op = rp ? this.stackID(pp) + " -> " : "";
        if (null != this.stoppedAt && Tp > this.stoppedAt) return pp.forceReduce() ? pp : null;
        if (this.fragments) {
          let op = pp.curContext && pp.curContext.tracker.strict,
            gp = op ? pp.curContext.hash : 0;
          for (let Dp = this.fragments.nodeAt(Tp); Dp;) {
            let Tp = this.parser.nodeSet.types[Dp.type.id] == Dp.type ? zp.getGoto(pp.state, Dp.type.id) : -1;
            if (Tp > -1 && Dp.length && (!op || (Dp.prop(Zp.g.contextHash) || 0) == gp)) return pp.useNode(Dp, Tp), rp && console.log(Op + this.stackID(pp) + ` (via reuse of ${zp.getName(Dp.type.id)})`), !0;
            if (!(Dp instanceof Zp.t) || 0 == Dp.children.length || Dp.positions[0] > 0) break;
            let ap = Dp.children[0];
            if (!(ap instanceof Zp.t && 0 == Dp.positions[0])) break;
            Dp = ap
          }
        }
        let Dp = zp.stateSlot(pp.state, 4);
        if (Dp > 0) return pp.reduce(Dp), rp && console.log(Op + this.stackID(pp) + ` (via always-reduce ${zp.getName(65535&Dp)})`), !0;
        if (pp.stack.length >= 8400)
          for (; pp.stack.length > 6e3 && pp.forceReduce(););
        let ap = this.tokens.getActions(pp);
        for (let Zp = 0; Zp < ap.length;) {
          let Dp = ap[Zp++],
            Bp = ap[Zp++],
            Ip = ap[Zp++],
            lp = Zp == ap.length || !gp,
            bp = lp ? pp : pp.split(),
            jp = this.tokens.mainToken;
          if (bp.apply(Dp, Bp, jp ? jp.start : bp.pos, Ip), rp && console.log(Op + this.stackID(bp) + ` (via ${0==(65536&Dp)?"shift":`reduce of ${zp.getName(65535&Dp)}`} for ${zp.getName(Bp)} @ ${Tp}${bp==pp?"":", split"})`), lp) return !0;
          bp.pos > Tp ? op.push(bp) : gp.push(bp)
        }
        return !1
      }
      advanceFully(pp, op) {
        let gp = pp.pos;
        for (;;) {
          if (!this.advanceStack(pp, null, null)) return !1;
          if (pp.pos > gp) return Fp(pp, op), !0
        }
      }
      runRecovery(pp, op, gp) {
        let Zp = null,
          Tp = !1;
        for (let zp = 0; zp < pp.length; zp++) {
          let Op = pp[zp],
            Dp = op[zp << 1],
            ap = op[1 + (zp << 1)],
            Bp = rp ? this.stackID(Op) + " -> " : "";
          if (Op.deadEnd) {
            if (Tp) continue;
            if (Tp = !0, Op.restart(), rp && console.log(Bp + this.stackID(Op) + " (restarted)"), this.advanceFully(Op, gp)) continue
          }
          let Ip = Op.split(),
            lp = Bp;
          for (let pp = 0; pp < 10 && Ip.forceReduce(); pp++) {
            if (rp && console.log(lp + this.stackID(Ip) + " (via force-reduce)"), this.advanceFully(Ip, gp)) break;
            rp && (lp = this.stackID(Ip) + " -> ")
          }
          for (let pp of Op.recoverByInsert(Dp)) rp && console.log(Bp + this.stackID(pp) + " (via recover-insert)"), this.advanceFully(pp, gp);
          this.stream.end > Op.pos ? (ap == Op.pos && (ap++, Dp = 0), Op.recoverByDelete(Dp, ap), rp && console.log(Bp + this.stackID(Op) + ` (via recover-delete ${this.parser.getName(Dp)})`), Fp(Op, gp)) : (!Zp || Zp.score < Ip.score) && (Zp = Ip)
        }
        return Zp
      }
      stackToTree(pp) {
        return pp.close(), Zp.t.build({
          buffer: Dp.create(pp),
          nodeSet: this.parser.nodeSet,
          topID: this.topTerm,
          maxBufferLength: this.parser.bufferLength,
          reused: this.reused,
          start: this.tl[0].from,
          length: pp.pos - this.tl[0].from,
          minRepeatType: this.parser.minRepeatTerm
        })
      }
      stackID(pp) {
        let op = (dp || (dp = new WeakMap)).get(pp);
        return op || dp.set(pp, op = String.fromCodePoint(this.nextStackID++)), op + pp
      }
    }

    function Fp(pp, op) {
      for (let gp = 0; gp < op.length; gp++) {
        let Zp = op[gp];
        if (Zp.pos == pp.pos && Zp.sameState(pp)) return void(op[gp].score < pp.score && (op[gp] = pp))
      }
      op.push(pp)
    }
    class Ap {
      constructor(pp, op, gp) {
        this.source = pp, this.flags = op, this.disabled = gp
      }
      allows(pp) {
        return !this.disabled || 0 == this.disabled[pp]
      }
    }
    const yp = pp => pp;
    class sp extends Zp.o {
      constructor(pp) {
        if (super(), this.wrappers = [], 14 != pp.version) throw new RangeError(`Parser version (${pp.version}) doesn't match runtime version (14)`);
        let op = pp.nodeNames.split(" ");
        this.minRepeatTerm = op.length;
        for (let Zp = 0; Zp < pp.repeatNodeCount; Zp++) op.push("");
        let gp = Object.keys(pp.topRules).map((op => pp.topRules[op][1])),
          Tp = [];
        for (let Zp = 0; Zp < op.length; Zp++) Tp.push([]);

        function zp(pp, op, gp) {
          Tp[pp].push([op, op.deserialize(String(gp))])
        }
        if (pp.nodeProps)
          for (let Dp of pp.nodeProps) {
            let pp = Dp[0];
            "string" == typeof pp && (pp = Zp.g[pp]);
            for (let op = 1; op < Dp.length;) {
              let gp = Dp[op++];
              if (gp >= 0) zp(gp, pp, Dp[op++]);
              else {
                let Zp = Dp[op + -gp];
                for (let Tp = -gp; Tp > 0; Tp--) zp(Dp[op++], pp, Zp);
                op++
              }
            }
          }
        this.nodeSet = new Zp.h(op.map(((op, zp) => Zp.i.define({
          name: zp >= this.minRepeatTerm ? void 0 : op,
          id: zp,
          props: Tp[zp],
          top: gp.indexOf(zp) > -1,
          error: 0 == zp,
          skipped: pp.skippedNodes && pp.skippedNodes.indexOf(zp) > -1
        })))), pp.propSources && (this.nodeSet = this.nodeSet.extend(...pp.propSources)), this.strict = !1, this.bufferLength = Zp.c;
        let Op = ap(pp.tokenData);
        this.context = pp.context, this.specializerSpecs = pp.specialized || [], this.specialized = new Uint16Array(this.specializerSpecs.length);
        for (let Zp = 0; Zp < this.specializerSpecs.length; Zp++) this.specialized[Zp] = this.specializerSpecs[Zp].term;
        this.specializers = this.specializerSpecs.map(Lp), this.states = ap(pp.states, Uint32Array), this.data = ap(pp.stateData), this.goto = ap(pp.goto), this.maxTerm = pp.maxTerm, this.tokenizers = pp.tokenizers.map((pp => "number" == typeof pp ? new bp(Op, pp) : pp)), this.topRules = pp.topRules, this.dialects = pp.dialects || {}, this.dynamicPrecedences = pp.dynamicPrecedences || null, this.tokenPrecTable = pp.tokenPrec, this.termNames = pp.termNames || null, this.maxNode = this.nodeSet.types.length - 1, this.dialect = this.parseDialect(), this.top = this.topRules[Object.keys(this.topRules)[0]]
      }
      createParse(pp, op, gp) {
        let Zp = new Rp(this, pp, op, gp);
        for (let Tp of this.wrappers) Zp = Tp(Zp, pp, op, gp);
        return Zp
      }
      getGoto(pp, op) {
        let gp = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          Zp = this.goto;
        if (op >= Zp[0]) return -1;
        for (let Tp = Zp[op + 1];;) {
          let op = Zp[Tp++],
            zp = 1 & op,
            Op = Zp[Tp++];
          if (zp && gp) return Op;
          for (let gp = Tp + (op >> 1); Tp < gp; Tp++)
            if (Zp[Tp] == pp) return Op;
          if (zp) return -1
        }
      }
      hasAction(pp, op) {
        let gp = this.data;
        for (let Zp = 0; Zp < 2; Zp++)
          for (let Tp, zp = this.stateSlot(pp, Zp ? 2 : 1);; zp += 3) {
            if (65535 == (Tp = gp[zp])) {
              if (1 != gp[zp + 1]) {
                if (2 == gp[zp + 1]) return Jp(gp, zp + 2);
                break
              }
              Tp = gp[zp = Jp(gp, zp + 2)]
            }
            if (Tp == op || 0 == Tp) return Jp(gp, zp + 1)
          }
        return 0
      }
      stateSlot(pp, op) {
        return this.states[6 * pp + op]
      }
      stateFlag(pp, op) {
        return (this.stateSlot(pp, 0) & op) > 0
      }
      validAction(pp, op) {
        return !!this.allActions(pp, (pp => pp == op || null))
      }
      allActions(pp, op) {
        let gp = this.stateSlot(pp, 4),
          Zp = gp ? op(gp) : void 0;
        for (let Tp = this.stateSlot(pp, 1); null == Zp; Tp += 3) {
          if (65535 == this.data[Tp]) {
            if (1 != this.data[Tp + 1]) break;
            Tp = Jp(this.data, Tp + 2)
          }
          Zp = op(Jp(this.data, Tp + 1))
        }
        return Zp
      }
      nextStates(pp) {
        let op = [];
        for (let gp = this.stateSlot(pp, 1);; gp += 3) {
          if (65535 == this.data[gp]) {
            if (1 != this.data[gp + 1]) break;
            gp = Jp(this.data, gp + 2)
          }
          if (0 == (1 & this.data[gp + 2])) {
            let pp = this.data[gp + 1];
            op.some(((op, gp) => 1 & gp && op == pp)) || op.push(this.data[gp], pp)
          }
        }
        return op
      }
      configure(pp) {
        let op = Object.assign(Object.create(sp.prototype), this);
        if (pp.props && (op.nodeSet = this.nodeSet.extend(...pp.props)), pp.top) {
          let gp = this.topRules[pp.top];
          if (!gp) throw new RangeError(`Invalid top rule name ${pp.top}`);
          op.top = gp
        }
        return pp.tokenizers && (op.tokenizers = this.tokenizers.map((op => {
          let gp = pp.tokenizers.find((pp => pp.from == op));
          return gp ? gp.to : op
        }))), pp.specializers && (op.specializers = this.specializers.slice(), op.specializerSpecs = this.specializerSpecs.map(((gp, Zp) => {
          let Tp = pp.specializers.find((pp => pp.from == gp.external));
          if (!Tp) return gp;
          let zp = Object.assign(Object.assign({}, gp), {
            external: Tp.to
          });
          return op.specializers[Zp] = Lp(zp), zp
        }))), pp.contextTracker && (op.context = pp.contextTracker), pp.dialect && (op.dialect = this.parseDialect(pp.dialect)), null != pp.strict && (op.strict = pp.strict), pp.wrap && (op.wrappers = op.wrappers.concat(pp.wrap)), null != pp.bufferLength && (op.bufferLength = pp.bufferLength), op
      }
      hasWrappers() {
        return this.wrappers.length > 0
      }
      getName(pp) {
        return this.termNames ? this.termNames[pp] : String(pp <= this.maxNode && this.nodeSet.types[pp].name || pp)
      }
      get eofTerm() {
        return this.maxNode + 1
      }
      get topNode() {
        return this.nodeSet.types[this.top[1]]
      }
      dynamicPrecedence(pp) {
        let op = this.dynamicPrecedences;
        return null == op ? 0 : op[pp] || 0
      }
      parseDialect(pp) {
        let op = Object.keys(this.dialects),
          gp = op.map((() => !1));
        if (pp)
          for (let Tp of pp.split(" ")) {
            let pp = op.indexOf(Tp);
            pp >= 0 && (gp[pp] = !0)
          }
        let Zp = null;
        for (let Tp = 0; Tp < op.length; Tp++)
          if (!gp[Tp])
            for (let pp, gp = this.dialects[op[Tp]]; 65535 != (pp = this.data[gp++]);)(Zp || (Zp = new Uint8Array(this.maxTerm + 1)))[pp] = 1;
        return new Ap(pp, gp, Zp)
      }
      static deserialize(pp) {
        return new sp(pp)
      }
    }

    function Jp(pp, op) {
      return pp[op] | pp[op + 1] << 16
    }

    function Lp(pp) {
      if (pp.external) {
        let op = pp.extend ? 1 : 0;
        return (gp, Zp) => pp.external(gp, Zp) << 1 | op
      }
      return pp.get
    }
    var kp = gp(54638);
    const Mp = [9, 10, 11, 12, 13, 32, 133, 160, 5760, 8192, 8193, 8194, 8195, 8196, 8197, 8198, 8199, 8200, 8201, 8202, 8232, 8233, 8239, 8287, 12288],
      np = new class {
        constructor(pp) {
          this.start = pp.start, this.shift = pp.shift || yp, this.reduce = pp.reduce || yp, this.reuse = pp.reuse || yp, this.hash = pp.hash || (() => 0), this.strict = !1 !== pp.strict
        }
      }({
        start: !1,
        shift: (pp, op) => 5 == op || 6 == op || 320 == op ? pp : 321 == op,
        strict: !1
      }),
      Xp = new qp(((pp, op) => {
        let {
          next: gp
        } = pp;
        (125 == gp || -1 == gp || op.context) && pp.acceptToken(318)
      }), {
        contextual: !0,
        fallback: !0
      }),
      mp = new qp(((pp, op) => {
        let gp, {
          next: Zp
        } = pp;
        Mp.indexOf(Zp) > -1 || (47 != Zp || 47 != (gp = pp.peek(1)) && 42 != gp) && (125 == Zp || 59 == Zp || -1 == Zp || op.context || pp.acceptToken(316))
      }), {
        contextual: !0
      }),
      Wp = new qp(((pp, op) => {
        91 != pp.next || op.context || pp.acceptToken(317)
      }), {
        contextual: !0
      }),
      cp = new qp(((pp, op) => {
        let {
          next: gp
        } = pp;
        if (43 == gp || 45 == gp) {
          if (pp.advance(), gp == pp.next) {
            pp.advance();
            let gp = !op.context && op.canShift(1);
            pp.acceptToken(gp ? 1 : 2)
          }
        } else 63 == gp && 46 == pp.peek(1) && (pp.advance(), pp.advance(), (pp.next < 48 || pp.next > 57) && pp.acceptToken(3))
      }), {
        contextual: !0
      });

    function Gp(pp, op) {
      return pp >= 65 && pp <= 90 || pp >= 97 && pp <= 122 || 95 == pp || pp >= 192 || !op && pp >= 48 && pp <= 57
    }
    const wp = new qp(((pp, op) => {
        if (60 != pp.next || !op.dialectEnabled(0)) return;
        if (pp.advance(), 47 == pp.next) return;
        let gp = 0;
        for (; Mp.indexOf(pp.next) > -1;) pp.advance(), gp++;
        if (Gp(pp.next, !0)) {
          for (pp.advance(), gp++; Gp(pp.next, !1);) pp.advance(), gp++;
          for (; Mp.indexOf(pp.next) > -1;) pp.advance(), gp++;
          if (44 == pp.next) return;
          for (let op = 0;; op++) {
            if (7 == op) {
              if (!Gp(pp.next, !0)) return;
              break
            }
            if (pp.next != "extends".charCodeAt(op)) break;
            pp.advance(), gp++
          }
        }
        pp.acceptToken(4, -gp)
      })),
      Pp = (0, kp.e)({
        "get set async static": kp.i.modifier,
        "for while do if else switch try catch finally return throw break continue default case defer": kp.i.controlKeyword,
        "in of await yield void typeof delete instanceof as satisfies": kp.i.operatorKeyword,
        "let var const using function class extends": kp.i.definitionKeyword,
        "import export from": kp.i.moduleKeyword,
        "with debugger new": kp.i.keyword,
        TemplateString: kp.i.special(kp.i.string),
        super: kp.i.atom,
        BooleanLiteral: kp.i.bool,
        this: kp.i.self,
        null: kp.i.null,
        Star: kp.i.modifier,
        VariableName: kp.i.variableName,
        "CallExpression/VariableName TaggedTemplateExpression/VariableName": kp.i.function(kp.i.variableName),
        VariableDefinition: kp.i.definition(kp.i.variableName),
        Label: kp.i.labelName,
        PropertyName: kp.i.propertyName,
        PrivatePropertyName: kp.i.special(kp.i.propertyName),
        "CallExpression/MemberExpression/PropertyName": kp.i.function(kp.i.propertyName),
        "FunctionDeclaration/VariableDefinition": kp.i.function(kp.i.definition(kp.i.variableName)),
        "ClassDeclaration/VariableDefinition": kp.i.definition(kp.i.className),
        "NewExpression/VariableName": kp.i.className,
        PropertyDefinition: kp.i.definition(kp.i.propertyName),
        PrivatePropertyDefinition: kp.i.definition(kp.i.special(kp.i.propertyName)),
        UpdateOp: kp.i.updateOperator,
        "LineComment Hashbang": kp.i.lineComment,
        BlockComment: kp.i.blockComment,
        Number: kp.i.number,
        String: kp.i.string,
        Escape: kp.i.escape,
        ArithOp: kp.i.arithmeticOperator,
        LogicOp: kp.i.logicOperator,
        BitOp: kp.i.bitwiseOperator,
        CompareOp: kp.i.compareOperator,
        RegExp: kp.i.regexp,
        Equals: kp.i.definitionOperator,
        Arrow: kp.i.function(kp.i.punctuation),
        ": Spread": kp.i.punctuation,
        "( )": kp.i.paren,
        "[ ]": kp.i.squareBracket,
        "{ }": kp.i.brace,
        "InterpolationStart InterpolationEnd": kp.i.special(kp.i.brace),
        ".": kp.i.derefOperator,
        ", ;": kp.i.separator,
        "@": kp.i.meta,
        TypeName: kp.i.typeName,
        TypeDefinition: kp.i.definition(kp.i.typeName),
        "type enum interface implements namespace module declare": kp.i.definitionKeyword,
        "abstract global Privacy readonly override": kp.i.modifier,
        "is keyof unique infer asserts": kp.i.operatorKeyword,
        JSXAttributeValue: kp.i.attributeValue,
        JSXText: kp.i.content,
        "JSXStartTag JSXStartCloseTag JSXSelfCloseEndTag JSXEndTag": kp.i.angleBracket,
        "JSXIdentifier JSXNameSpacedName": kp.i.tagName,
        "JSXAttribute/JSXIdentifier JSXAttribute/JSXNameSpacedName": kp.i.attributeName,
        "JSXBuiltin/JSXIdentifier": kp.i.standard(kp.i.tagName)
      }),
      Hp = {
        __proto__: null,
        export: 20,
        as: 25,
        from: 33,
        default: 36,
        async: 41,
        function: 42,
        in: 52,
        out: 55,
        const: 56,
        extends: 60,
        this: 64,
        true: 72,
        false: 72,
        null: 84,
        void: 88,
        typeof: 92,
        super: 108,
        new: 142,
        delete: 154,
        yield: 163,
        await: 167,
        class: 172,
        public: 235,
        private: 235,
        protected: 235,
        readonly: 237,
        instanceof: 256,
        satisfies: 259,
        import: 292,
        keyof: 349,
        unique: 353,
        infer: 359,
        asserts: 395,
        is: 397,
        abstract: 417,
        implements: 419,
        type: 421,
        let: 424,
        var: 426,
        using: 429,
        interface: 435,
        enum: 439,
        namespace: 445,
        module: 447,
        declare: 451,
        global: 455,
        defer: 471,
        for: 476,
        of: 485,
        while: 488,
        with: 492,
        do: 496,
        if: 500,
        else: 502,
        switch: 506,
        case: 512,
        try: 518,
        catch: 522,
        finally: 526,
        return: 530,
        throw: 534,
        break: 538,
        continue: 542,
        debugger: 546
      },
      Yp = {
        __proto__: null,
        async: 129,
        get: 131,
        set: 133,
        declare: 195,
        public: 197,
        private: 197,
        protected: 197,
        static: 199,
        abstract: 201,
        override: 203,
        readonly: 209,
        accessor: 211,
        new: 401
      },
      xp = {
        __proto__: null,
        "<": 193
      },
      Qp = sp.deserialize({
        version: 14,
        states: "$F|Q%TQlOOO%[QlOOO'_QpOOP(lO`OOO*zQ!0MxO'#CiO+RO#tO'#CjO+aO&jO'#CjO+oO#@ItO'#DaO.QQlO'#DgO.bQlO'#DrO%[QlO'#DzO0fQlO'#ESOOQ!0Lf'#E['#E[O1PQ`O'#EXOOQO'#Ep'#EpOOQO'#Il'#IlO1XQ`O'#GsO1dQ`O'#EoO1iQ`O'#EoO3hQ!0MxO'#JrO6[Q!0MxO'#JsO6uQ`O'#F]O6zQ,UO'#FtOOQ!0Lf'#Ff'#FfO7VO7dO'#FfO9XQMhO'#F|O9`Q`O'#F{OOQ!0Lf'#Js'#JsOOQ!0Lb'#Jr'#JrO9eQ`O'#GwOOQ['#K_'#K_O9pQ`O'#IYO9uQ!0LrO'#IZOOQ['#J`'#J`OOQ['#I_'#I_Q`QlOOQ`QlOOO9}Q!L^O'#DvO:UQlO'#EOO:]QlO'#EQO9kQ`O'#GsO:dQMhO'#CoO:rQ`O'#EnO:}Q`O'#EyO;hQMhO'#FeO;xQ`O'#GsOOQO'#K`'#K`O;}Q`O'#K`O<]Q`O'#G{O<]Q`O'#G|O<]Q`O'#HOO9kQ`O'#HRO=SQ`O'#HUO>kQ`O'#CeO>{Q`O'#HcO?TQ`O'#HiO?TQ`O'#HkO`QlO'#HmO?TQ`O'#HoO?TQ`O'#HrO?YQ`O'#HxO?_Q!0LsO'#IOO%[QlO'#IQO?jQ!0LsO'#ISO?uQ!0LsO'#IUO9uQ!0LrO'#IWO@QQ!0MxO'#CiOASQpO'#DlQOQ`OOO%[QlO'#EQOAjQ`O'#ETO:dQMhO'#EnOAuQ`O'#EnOBQQ!bO'#FeOOQ['#Cg'#CgOOQ!0Lb'#Dq'#DqOOQ!0Lb'#Jv'#JvO%[QlO'#JvOOQO'#Jy'#JyOOQO'#Ih'#IhOCQQpO'#EgOOQ!0Lb'#Ef'#EfOOQ!0Lb'#J}'#J}OC|Q!0MSO'#EgODWQpO'#EWOOQO'#Jx'#JxODlQpO'#JyOEyQpO'#EWODWQpO'#EgPFWO&2DjO'#CbPOOO)CD})CD}OOOO'#I`'#I`OFcO#tO,59UOOQ!0Lh,59U,59UOOOO'#Ia'#IaOFqO&jO,59UOGPQ!L^O'#DcOOOO'#Ic'#IcOGWO#@ItO,59{OOQ!0Lf,59{,59{OGfQlO'#IdOGyQ`O'#JtOIxQ!fO'#JtO+}QlO'#JtOJPQ`O,5:ROJgQ`O'#EpOJtQ`O'#KTOKPQ`O'#KSOKPQ`O'#KSOKXQ`O,5;^OK^Q`O'#KROOQ!0Ln,5:^,5:^OKeQlO,5:^OMcQ!0MxO,5:fONSQ`O,5:nONmQ!0LrO'#KQONtQ`O'#KPO9eQ`O'#KPO! YQ`O'#KPO! bQ`O,5;]O! gQ`O'#KPO!#lQ!fO'#JsOOQ!0Lh'#Ci'#CiO%[QlO'#ESO!$[Q!fO,5:sOOQS'#Jz'#JzOOQO-E<j-E<jO9kQ`O,5=_O!$rQ`O,5=_O!$wQlO,5;ZO!&zQMhO'#EkO!(eQ`O,5;ZO!(jQlO'#DyO!(tQpO,5;dO!(|QpO,5;dO%[QlO,5;dOOQ['#FT'#FTOOQ['#FV'#FVO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eOOQ['#FZ'#FZO!)[QlO,5;tOOQ!0Lf,5;y,5;yOOQ!0Lf,5;z,5;zOOQ!0Lf,5;|,5;|O%[QlO'#IpO!+_Q!0LrO,5<iO%[QlO,5;eO!&zQMhO,5;eO!+|QMhO,5;eO!-nQMhO'#E^O%[QlO,5;wOOQ!0Lf,5;{,5;{O!-uQ,UO'#FjO!.rQ,UO'#KXO!.^Q,UO'#KXO!.yQ,UO'#KXOOQO'#KX'#KXO!/_Q,UO,5<SOOOW,5<`,5<`O!/pQlO'#FvOOOW'#Io'#IoO7VO7dO,5<QO!/wQ,UO'#FxOOQ!0Lf,5<Q,5<QO!0hQ$IUO'#CyOOQ!0Lh'#C}'#C}O!0{O#@ItO'#DRO!1iQMjO,5<eO!1pQ`O,5<hO!3YQ(CWO'#GXO!3jQ`O'#GYO!3oQ`O'#GYO!5_Q(CWO'#G^O!6dQpO'#GbOOQO'#Gn'#GnO!,TQMhO'#GmOOQO'#Gp'#GpO!,TQMhO'#GoO!7VQ$IUO'#JlOOQ!0Lh'#Jl'#JlO!7aQ`O'#JkO!7oQ`O'#JjO!7wQ`O'#CuOOQ!0Lh'#C{'#C{O!8YQ`O'#C}OOQ!0Lh'#DV'#DVOOQ!0Lh'#DX'#DXO!8_Q`O,5<eO1SQ`O'#DZO!,TQMhO'#GPO!,TQMhO'#GRO!8gQ`O'#GTO!8lQ`O'#GUO!3oQ`O'#G[O!,TQMhO'#GaO<]Q`O'#JkO!8qQ`O'#EqO!9`Q`O,5<gOOQ!0Lb'#Cr'#CrO!9hQ`O'#ErO!:bQpO'#EsOOQ!0Lb'#KR'#KRO!:iQ!0LrO'#KaO9uQ!0LrO,5=cO`QlO,5>tOOQ['#Jh'#JhOOQ[,5>u,5>uOOQ[-E<]-E<]O!<hQ!0MxO,5:bO!:]QpO,5:`O!?RQ!0MxO,5:jO%[QlO,5:jO!AiQ!0MxO,5:lOOQO,5@z,5@zO!BYQMhO,5=_O!BhQ!0LrO'#JiO9`Q`O'#JiO!ByQ!0LrO,59ZO!CUQpO,59ZO!C^QMhO,59ZO:dQMhO,59ZO!CiQ`O,5;ZO!CqQ`O'#HbO!DVQ`O'#KdO%[QlO,5;}O!:]QpO,5<PO!D_Q`O,5=zO!DdQ`O,5=zO!DiQ`O,5=zO!DwQ`O,5=zO9uQ!0LrO,5=zO<]Q`O,5=jOOQO'#Cy'#CyO!EOQpO,5=gO!EWQMhO,5=hO!EcQ`O,5=jO!EhQ!bO,5=mO!EpQ`O'#K`O?YQ`O'#HWO9kQ`O'#HYO!EuQ`O'#HYO:dQMhO'#H[O!EzQ`O'#H[OOQ[,5=p,5=pO!FPQ`O'#H]O!FbQ`O'#CoO!FgQ`O,59PO!FqQ`O,59PO!HvQlO,59POOQ[,59P,59PO!IWQ!0LrO,59PO%[QlO,59PO!KcQlO'#HeOOQ['#Hf'#HfOOQ['#Hg'#HgO`QlO,5=}O!KyQ`O,5=}O`QlO,5>TO`QlO,5>VO!LOQ`O,5>XO`QlO,5>ZO!LTQ`O,5>^O!LYQlO,5>dOOQ[,5>j,5>jO%[QlO,5>jO9uQ!0LrO,5>lOOQ[,5>n,5>nO#!dQ`O,5>nOOQ[,5>p,5>pO#!dQ`O,5>pOOQ[,5>r,5>rO##QQpO'#D_O%[QlO'#JvO##sQpO'#JvO##}QpO'#DmO#$`QpO'#DmO#&qQlO'#DmO#&xQ`O'#JuO#'QQ`O,5:WO#'VQ`O'#EtO#'eQ`O'#KUO#'mQ`O,5;_O#'rQpO'#DmO#(PQpO'#EVOOQ!0Lf,5:o,5:oO%[QlO,5:oO#(WQ`O,5:oO?YQ`O,5;YO!CUQpO,5;YO!C^QMhO,5;YO:dQMhO,5;YO#(`Q`O,5@bO#(eQ07dO,5:sOOQO-E<f-E<fO#)kQ!0MSO,5;RODWQpO,5:rO#)uQpO,5:rODWQpO,5;RO!ByQ!0LrO,5:rOOQ!0Lb'#Ej'#EjOOQO,5;R,5;RO%[QlO,5;RO#*SQ!0LrO,5;RO#*_Q!0LrO,5;RO!CUQpO,5:rOOQO,5;X,5;XO#*mQ!0LrO,5;RPOOO'#I^'#I^P#+RO&2DjO,58|POOO,58|,58|OOOO-E<^-E<^OOQ!0Lh1G.p1G.pOOOO-E<_-E<_OOOO,59},59}O#+^Q!bO,59}OOOO-E<a-E<aOOQ!0Lf1G/g1G/gO#+cQ!fO,5?OO+}QlO,5?OOOQO,5?U,5?UO#+mQlO'#IdOOQO-E<b-E<bO#+zQ`O,5@`O#,SQ!fO,5@`O#,ZQ`O,5@nOOQ!0Lf1G/m1G/mO%[QlO,5@oO#,cQ`O'#IjOOQO-E<h-E<hO#,ZQ`O,5@nOOQ!0Lb1G0x1G0xOOQ!0Ln1G/x1G/xOOQ!0Ln1G0Y1G0YO%[QlO,5@lO#,wQ!0LrO,5@lO#-YQ!0LrO,5@lO#-aQ`O,5@kO9eQ`O,5@kO#-iQ`O,5@kO#-wQ`O'#ImO#-aQ`O,5@kOOQ!0Lb1G0w1G0wO!(tQpO,5:uO!)PQpO,5:uOOQS,5:w,5:wO#.iQdO,5:wO#.qQMhO1G2yO9kQ`O1G2yOOQ!0Lf1G0u1G0uO#/PQ!0MxO1G0uO#0UQ!0MvO,5;VOOQ!0Lh'#GW'#GWO#0rQ!0MzO'#JlO!$wQlO1G0uO#2}Q!fO'#JwO%[QlO'#JwO#3XQ`O,5:eOOQ!0Lh'#D_'#D_OOQ!0Lf1G1O1G1OO%[QlO1G1OOOQ!0Lf1G1f1G1fO#3^Q`O1G1OO#5rQ!0MxO1G1PO#5yQ!0MxO1G1PO#8aQ!0MxO1G1PO#8hQ!0MxO1G1PO#;OQ!0MxO1G1PO#=fQ!0MxO1G1PO#=mQ!0MxO1G1PO#=tQ!0MxO1G1PO#@[Q!0MxO1G1PO#@cQ!0MxO1G1PO#BpQ?MtO'#CiO#DkQ?MtO1G1`O#DrQ?MtO'#JsO#EVQ!0MxO,5?[OOQ!0Lb-E<n-E<nO#GdQ!0MxO1G1PO#HaQ!0MzO1G1POOQ!0Lf1G1P1G1PO#IdQMjO'#J|O#InQ`O,5:xO#IsQ!0MxO1G1cO#JgQ,UO,5<WO#JoQ,UO,5<XO#JwQ,UO'#FoO#K`Q`O'#FnOOQO'#KY'#KYOOQO'#In'#InO#KeQ,UO1G1nOOQ!0Lf1G1n1G1nOOOW1G1y1G1yO#KvQ?MtO'#JrO#LQQ`O,5<bO!)[QlO,5<bOOOW-E<m-E<mOOQ!0Lf1G1l1G1lO#LVQpO'#KXOOQ!0Lf,5<d,5<dO#L_QpO,5<dO#LdQMhO'#DTOOOO'#Ib'#IbO#LkO#@ItO,59mOOQ!0Lh,59m,59mO%[QlO1G2PO!8lQ`O'#IrO#LvQ`O,5<zOOQ!0Lh,5<w,5<wO!,TQMhO'#IuO#MdQMjO,5=XO!,TQMhO'#IwO#NVQMjO,5=ZO!&zQMhO,5=]OOQO1G2S1G2SO#NaQ!dO'#CrO#NtQ(CWO'#ErO$ |QpO'#GbO$!dQ!dO,5<sO$!kQ`O'#K[O9eQ`O'#K[O$!yQ`O,5<uO$#aQ!dO'#C{O!,TQMhO,5<tO$#kQ`O'#GZO$$PQ`O,5<tO$$UQ!dO'#GWO$$cQ!dO'#K]O$$mQ`O'#K]O!&zQMhO'#K]O$$rQ`O,5<xO$$wQlO'#JvO$%RQpO'#GcO#$`QpO'#GcO$%dQ`O'#GgO!3oQ`O'#GkO$%iQ!0LrO'#ItO$%tQpO,5<|OOQ!0Lp,5<|,5<|O$%{QpO'#GcO$&YQpO'#GdO$&kQpO'#GdO$&pQMjO,5=XO$'QQMjO,5=ZOOQ!0Lh,5=^,5=^O!,TQMhO,5@VO!,TQMhO,5@VO$'bQ`O'#IyO$'vQ`O,5@UO$(OQ`O,59aOOQ!0Lh,59i,59iO$(TQ`O,5@VO$)TQ$IYO,59uOOQ!0Lh'#Jp'#JpO$)vQMjO,5<kO$*iQMjO,5<mO@zQ`O,5<oOOQ!0Lh,5<p,5<pO$*sQ`O,5<vO$*xQMjO,5<{O$+YQ`O'#KPO!$wQlO1G2RO$+_Q`O1G2RO9eQ`O'#KSO9eQ`O'#EtO%[QlO'#EtO9eQ`O'#I{O$+dQ!0LrO,5@{OOQ[1G2}1G2}OOQ[1G4`1G4`OOQ!0Lf1G/|1G/|OOQ!0Lf1G/z1G/zO$-fQ!0MxO1G0UOOQ[1G2y1G2yO!&zQMhO1G2yO%[QlO1G2yO#.tQ`O1G2yO$/jQMhO'#EkOOQ!0Lb,5@T,5@TO$/wQ!0LrO,5@TOOQ[1G.u1G.uO!ByQ!0LrO1G.uO!CUQpO1G.uO!C^QMhO1G.uO$0YQ`O1G0uO$0_Q`O'#CiO$0jQ`O'#KeO$0rQ`O,5=|O$0wQ`O'#KeO$0|Q`O'#KeO$1[Q`O'#JRO$1jQ`O,5AOO$1rQ!fO1G1iOOQ!0Lf1G1k1G1kO9kQ`O1G3fO@zQ`O1G3fO$1yQ`O1G3fO$2OQ`O1G3fO!DiQ`O1G3fO9uQ!0LrO1G3fOOQ[1G3f1G3fO!EcQ`O1G3UO!&zQMhO1G3RO$2TQ`O1G3ROOQ[1G3S1G3SO!&zQMhO1G3SO$2YQ`O1G3SO$2bQpO'#HQOOQ[1G3U1G3UO!6_QpO'#I}O!EhQ!bO1G3XOOQ[1G3X1G3XOOQ[,5=r,5=rO$2jQMhO,5=tO9kQ`O,5=tO$%dQ`O,5=vO9`Q`O,5=vO!CUQpO,5=vO!C^QMhO,5=vO:dQMhO,5=vO$2xQ`O'#KcO$3TQ`O,5=wOOQ[1G.k1G.kO$3YQ!0LrO1G.kO@zQ`O1G.kO$3eQ`O1G.kO9uQ!0LrO1G.kO$5mQ!fO,5AQO$5zQ`O,5AQO9eQ`O,5AQO$6VQlO,5>PO$6^Q`O,5>POOQ[1G3i1G3iO`QlO1G3iOOQ[1G3o1G3oOOQ[1G3q1G3qO?TQ`O1G3sO$6cQlO1G3uO$:gQlO'#HtOOQ[1G3x1G3xO$:tQ`O'#HzO?YQ`O'#H|OOQ[1G4O1G4OO$:|QlO1G4OO9uQ!0LrO1G4UOOQ[1G4W1G4WOOQ!0Lb'#G_'#G_O9uQ!0LrO1G4YO9uQ!0LrO1G4[O$?TQ`O,5@bO!)[QlO,5;`O9eQ`O,5;`O?YQ`O,5:XO!)[QlO,5:XO!CUQpO,5:XO$?YQ?MtO,5:XOOQO,5;`,5;`O$?dQpO'#IeO$?zQ`O,5@aOOQ!0Lf1G/r1G/rO$@SQpO'#IkO$@^Q`O,5@pOOQ!0Lb1G0y1G0yO#$`QpO,5:XOOQO'#Ig'#IgO$@fQpO,5:qOOQ!0Ln,5:q,5:qO#(ZQ`O1G0ZOOQ!0Lf1G0Z1G0ZO%[QlO1G0ZOOQ!0Lf1G0t1G0tO?YQ`O1G0tO!CUQpO1G0tO!C^QMhO1G0tOOQ!0Lb1G5|1G5|O!ByQ!0LrO1G0^OOQO1G0m1G0mO%[QlO1G0mO$@mQ!0LrO1G0mO$@xQ!0LrO1G0mO!CUQpO1G0^ODWQpO1G0^O$AWQ!0LrO1G0mOOQO1G0^1G0^O$AlQ!0MxO1G0mPOOO-E<[-E<[POOO1G.h1G.hOOOO1G/i1G/iO$AvQ!bO,5<iO$BOQ!fO1G4jOOQO1G4p1G4pO%[QlO,5?OO$BYQ`O1G5zO$BbQ`O1G6YO$BjQ!fO1G6ZO9eQ`O,5?UO$BtQ!0MxO1G6WO%[QlO1G6WO$CUQ!0LrO1G6WO$CgQ`O1G6VO$CgQ`O1G6VO9eQ`O1G6VO$CoQ`O,5?XO9eQ`O,5?XOOQO,5?X,5?XO$DTQ`O,5?XO$+YQ`O,5?XOOQO-E<k-E<kOOQS1G0a1G0aOOQS1G0c1G0cO#.lQ`O1G0cOOQ[7+(e7+(eO!&zQMhO7+(eO%[QlO7+(eO$DcQ`O7+(eO$DnQMhO7+(eO$D|Q!0MzO,5=XO$GXQ!0MzO,5=ZO$IdQ!0MzO,5=XO$KuQ!0MzO,5=ZO$NWQ!0MzO,59uO%!]Q!0MzO,5<kO%$hQ!0MzO,5<mO%&sQ!0MzO,5<{OOQ!0Lf7+&a7+&aO%)UQ!0MxO7+&aO%)xQlO'#IfO%*VQ`O,5@cO%*_Q!fO,5@cOOQ!0Lf1G0P1G0PO%*iQ`O7+&jOOQ!0Lf7+&j7+&jO%*nQ?MtO,5:fO%[QlO7+&zO%*xQ?MtO,5:bO%+VQ?MtO,5:jO%+aQ?MtO,5:lO%+kQMhO'#IiO%+uQ`O,5@hOOQ!0Lh1G0d1G0dOOQO1G1r1G1rOOQO1G1s1G1sO%+}Q!jO,5<ZO!)[QlO,5<YOOQO-E<l-E<lOOQ!0Lf7+'Y7+'YOOOW7+'e7+'eOOOW1G1|1G1|O%,YQ`O1G1|OOQ!0Lf1G2O1G2OOOOO,59o,59oO%,_Q!dO,59oOOOO-E<`-E<`OOQ!0Lh1G/X1G/XO%,fQ!0MxO7+'kOOQ!0Lh,5?^,5?^O%-YQMhO1G2fP%-aQ`O'#IrPOQ!0Lh-E<p-E<pO%-}QMjO,5?aOOQ!0Lh-E<s-E<sO%.pQMjO,5?cOOQ!0Lh-E<u-E<uO%.zQ!dO1G2wO%/RQ!dO'#CrO%/iQMhO'#KSO$$wQlO'#JvOOQ!0Lh1G2_1G2_O%/sQ`O'#IqO%0[Q`O,5@vO%0[Q`O,5@vO%0dQ`O,5@vO%0oQ`O,5@vOOQO1G2a1G2aO%0}QMjO1G2`O$+YQ`O'#K[O!,TQMhO1G2`O%1_Q(CWO'#IsO%1lQ`O,5@wO!&zQMhO,5@wO%1tQ!dO,5@wOOQ!0Lh1G2d1G2dO%4UQ!fO'#CiO%4`Q`O,5=POOQ!0Lb,5<},5<}O%4hQpO,5<}OOQ!0Lb,5=O,5=OOCwQ`O,5<}O%4sQpO,5<}OOQ!0Lb,5=R,5=RO$+YQ`O,5=VOOQO,5?`,5?`OOQO-E<r-E<rOOQ!0Lp1G2h1G2hO#$`QpO,5<}O$$wQlO,5=PO%5RQ`O,5=OO%5^QpO,5=OO!,TQMhO'#IuO%6WQMjO1G2sO!,TQMhO'#IwO%6yQMjO1G2uO%7TQMjO1G5qO%7_QMjO1G5qOOQO,5?e,5?eOOQO-E<w-E<wOOQO1G.{1G.{O!,TQMhO1G5qO!,TQMhO1G5qO!:]QpO,59wO%[QlO,59wOOQ!0Lh,5<j,5<jO%7lQ`O1G2ZO!,TQMhO1G2bO%7qQ!0MxO7+'mOOQ!0Lf7+'m7+'mO!$wQlO7+'mO%8eQ`O,5;`OOQ!0Lb,5?g,5?gOOQ!0Lb-E<y-E<yO%8jQ!dO'#K^O#(ZQ`O7+(eO4UQ!fO7+(eO$DfQ`O7+(eO%8tQ!0MvO'#CiO%9XQ!0MvO,5=SO%9lQ`O,5=SO%9tQ`O,5=SOOQ!0Lb1G5o1G5oOOQ[7+$a7+$aO!ByQ!0LrO7+$aO!CUQpO7+$aO!$wQlO7+&aO%9yQ`O'#JQO%:bQ`O,5APOOQO1G3h1G3hO9kQ`O,5APO%:bQ`O,5APO%:jQ`O,5APOOQO,5?m,5?mOOQO-E=P-E=POOQ!0Lf7+'T7+'TO%:oQ`O7+)QO9uQ!0LrO7+)QO9kQ`O7+)QO@zQ`O7+)QO%:tQ`O7+)QOOQ[7+)Q7+)QOOQ[7+(p7+(pO%:yQ!0MvO7+(mO!&zQMhO7+(mO!E^Q`O7+(nOOQ[7+(n7+(nO!&zQMhO7+(nO%;TQ`O'#KbO%;`Q`O,5=lOOQO,5?i,5?iOOQO-E<{-E<{OOQ[7+(s7+(sO%<rQpO'#HZOOQ[1G3`1G3`O!&zQMhO1G3`O%[QlO1G3`O%<yQ`O1G3`O%=UQMhO1G3`O9uQ!0LrO1G3bO$%dQ`O1G3bO9`Q`O1G3bO!CUQpO1G3bO!C^QMhO1G3bO%=dQ`O'#JPO%=xQ`O,5@}O%>QQpO,5@}OOQ!0Lb1G3c1G3cOOQ[7+$V7+$VO@zQ`O7+$VO9uQ!0LrO7+$VO%>]Q`O7+$VO%[QlO1G6lO%[QlO1G6mO%>bQ!0LrO1G6lO%>lQlO1G3kO%>sQ`O1G3kO%>xQlO1G3kOOQ[7+)T7+)TO9uQ!0LrO7+)_O`QlO7+)aOOQ['#Kh'#KhOOQ['#JS'#JSO%?PQlO,5>`OOQ[,5>`,5>`O%[QlO'#HuO%?^Q`O'#HwOOQ[,5>f,5>fO9eQ`O,5>fOOQ[,5>h,5>hOOQ[7+)j7+)jOOQ[7+)p7+)pOOQ[7+)t7+)tOOQ[7+)v7+)vO%?cQpO1G5|O%?}Q?MtO1G0zO%@XQ`O1G0zOOQO1G/s1G/sO%@dQ?MtO1G/sO?YQ`O1G/sO!)[QlO'#DmOOQO,5?P,5?POOQO-E<c-E<cOOQO,5?V,5?VOOQO-E<i-E<iO!CUQpO1G/sOOQO-E<e-E<eOOQ!0Ln1G0]1G0]OOQ!0Lf7+%u7+%uO#(ZQ`O7+%uOOQ!0Lf7+&`7+&`O?YQ`O7+&`O!CUQpO7+&`OOQO7+%x7+%xO$AlQ!0MxO7+&XOOQO7+&X7+&XO%[QlO7+&XO%@nQ!0LrO7+&XO!ByQ!0LrO7+%xO!CUQpO7+%xO%@yQ!0LrO7+&XO%AXQ!0MxO7++rO%[QlO7++rO%AiQ`O7++qO%AiQ`O7++qOOQO1G4s1G4sO9eQ`O1G4sO%AqQ`O1G4sOOQS7+%}7+%}O#(ZQ`O<<LPO4UQ!fO<<LPO%BPQ`O<<LPOOQ[<<LP<<LPO!&zQMhO<<LPO%[QlO<<LPO%BXQ`O<<LPO%BdQ!0MzO,5?aO%DoQ!0MzO,5?cO%FzQ!0MzO1G2`O%I]Q!0MzO1G2sO%KhQ!0MzO1G2uO%MsQ!fO,5?QO%[QlO,5?QOOQO-E<d-E<dO%M}Q`O1G5}OOQ!0Lf<<JU<<JUO%NVQ?MtO1G0uO&!^Q?MtO1G1PO&!eQ?MtO1G1PO&$fQ?MtO1G1PO&$mQ?MtO1G1PO&&nQ?MtO1G1PO&(oQ?MtO1G1PO&(vQ?MtO1G1PO&(}Q?MtO1G1PO&+OQ?MtO1G1PO&+VQ?MtO1G1PO&+^Q!0MxO<<JfO&-UQ?MtO1G1PO&.RQ?MvO1G1PO&/UQ?MvO'#JlO&1[Q?MtO1G1cO&1iQ?MtO1G0UO&1sQMjO,5?TOOQO-E<g-E<gO!)[QlO'#FqOOQO'#KZ'#KZOOQO1G1u1G1uO&1}Q`O1G1tO&2SQ?MtO,5?[OOOW7+'h7+'hOOOO1G/Z1G/ZO&2^Q!dO1G4xOOQ!0Lh7+(Q7+(QP!&zQMhO,5?^O!,TQMhO7+(cO&2eQ`O,5?]O9eQ`O,5?]O$+YQ`O,5?]OOQO-E<o-E<oO&2sQ`O1G6bO&2sQ`O1G6bO&2{Q`O1G6bO&3WQMjO7+'zO&3hQ!dO,5?_O&3rQ`O,5?_O!&zQMhO,5?_OOQO-E<q-E<qO&3wQ!dO1G6cO&4RQ`O1G6cO&4ZQ`O1G2kO!&zQMhO1G2kOOQ!0Lb1G2i1G2iOOQ!0Lb1G2j1G2jO%4hQpO1G2iO!CUQpO1G2iOCwQ`O1G2iOOQ!0Lb1G2q1G2qO&4`QpO1G2iO&4nQ`O1G2kO$+YQ`O1G2jOCwQ`O1G2jO$$wQlO1G2kO&4vQ`O1G2jO&5jQMjO,5?aOOQ!0Lh-E<t-E<tO&6]QMjO,5?cOOQ!0Lh-E<v-E<vO!,TQMhO7++]O&6gQMjO7++]O&6qQMjO7++]OOQ!0Lh1G/c1G/cO&7OQ`O1G/cOOQ!0Lh7+'u7+'uO&7TQMjO7+'|O&7eQ!0MxO<<KXOOQ!0Lf<<KX<<KXO&8XQ`O1G0zO!&zQMhO'#IzO&8^Q`O,5@xO&:`Q!fO<<LPO!&zQMhO1G2nO&:gQ!0LrO1G2nOOQ[<<G{<<G{O!ByQ!0LrO<<G{O&:xQ!0MxO<<I{OOQ!0Lf<<I{<<I{OOQO,5?l,5?lO&;lQ`O,5?lO&;qQ`O,5?lOOQO-E=O-E=OO&<PQ`O1G6kO&<PQ`O1G6kO9kQ`O1G6kO@zQ`O<<LlOOQ[<<Ll<<LlO&<XQ`O<<LlO9uQ!0LrO<<LlO9kQ`O<<LlOOQ[<<LX<<LXO%:yQ!0MvO<<LXOOQ[<<LY<<LYO!E^Q`O<<LYO&<^QpO'#I|O&<iQ`O,5@|O!)[QlO,5@|OOQ[1G3W1G3WOOQO'#JO'#JOO9uQ!0LrO'#JOO&<qQpO,5=uOOQ[,5=u,5=uO&<xQpO'#EgO&=PQpO'#GeO&=UQ`O7+(zO&=ZQ`O7+(zOOQ[7+(z7+(zO!&zQMhO7+(zO%[QlO7+(zO&=cQ`O7+(zOOQ[7+(|7+(|O9uQ!0LrO7+(|O$%dQ`O7+(|O9`Q`O7+(|O!CUQpO7+(|O&=nQ`O,5?kOOQO-E<}-E<}OOQO'#H^'#H^O&=yQ`O1G6iO9uQ!0LrO<<GqOOQ[<<Gq<<GqO@zQ`O<<GqO&>RQ`O7+,WO&>WQ`O7+,XO%[QlO7+,WO%[QlO7+,XOOQ[7+)V7+)VO&>]Q`O7+)VO&>bQlO7+)VO&>iQ`O7+)VOOQ[<<Ly<<LyOOQ[<<L{<<L{OOQ[-E=Q-E=QOOQ[1G3z1G3zO&>nQ`O,5>aOOQ[,5>c,5>cO&>sQ`O1G4QO9eQ`O7+&fO!)[QlO7+&fOOQO7+%_7+%_O&>xQ?MtO1G6ZO?YQ`O7+%_OOQ!0Lf<<Ia<<IaOOQ!0Lf<<Iz<<IzO?YQ`O<<IzOOQO<<Is<<IsO$AlQ!0MxO<<IsO%[QlO<<IsOOQO<<Id<<IdO!ByQ!0LrO<<IdO&?SQ!0LrO<<IsO&?_Q!0MxO<= ^O&?oQ`O<= ]OOQO7+*_7+*_O9eQ`O7+*_OOQ[ANAkANAkO&?wQ!fOANAkO!&zQMhOANAkO#(ZQ`OANAkO4UQ!fOANAkO&@OQ`OANAkO%[QlOANAkO&@WQ!0MzO7+'zO&BiQ!0MzO,5?aO&DtQ!0MzO,5?cO&GPQ!0MzO7+'|O&IbQ!fO1G4lO&IlQ?MtO7+&aO&KpQ?MvO,5=XO&MwQ?MvO,5=ZO&NXQ?MvO,5=XO&NiQ?MvO,5=ZO&NyQ?MvO,59uO'#PQ?MvO,5<kO'%SQ?MvO,5<mO''hQ?MvO,5<{O')^Q?MtO7+'kO')kQ?MtO7+'mO')xQ`O,5<]OOQO7+'`7+'`OOQ!0Lh7+*d7+*dO')}QMjO<<K}OOQO1G4w1G4wO'*UQ`O1G4wO'*aQ`O1G4wO'*oQ`O7++|O'*oQ`O7++|O!&zQMhO1G4yO'*wQ!dO1G4yO'+RQ`O7++}O'+ZQ`O7+(VO'+fQ!dO7+(VOOQ!0Lb7+(T7+(TOOQ!0Lb7+(U7+(UO!CUQpO7+(TOCwQ`O7+(TO'+pQ`O7+(VO!&zQMhO7+(VO$+YQ`O7+(UO'+uQ`O7+(VOCwQ`O7+(UO'+}QMjO<<NwO!,TQMhO<<NwOOQ!0Lh7+$}7+$}O',XQ!dO,5?fOOQO-E<x-E<xO',cQ!0MvO7+(YO!&zQMhO7+(YOOQ[AN=gAN=gO9kQ`O1G5WOOQO1G5W1G5WO',sQ`O1G5WO',xQ`O7+,VO',xQ`O7+,VO9uQ!0LrOANBWO@zQ`OANBWOOQ[ANBWANBWO'-QQ`OANBWOOQ[ANAsANAsOOQ[ANAtANAtO'-VQ`O,5?hOOQO-E<z-E<zO'-bQ?MtO1G6hOOQO,5?j,5?jOOQO-E<|-E<|OOQ[1G3a1G3aO'-lQ`O,5=POOQ[<<Lf<<LfO!&zQMhO<<LfO&=UQ`O<<LfO'-qQ`O<<LfO%[QlO<<LfOOQ[<<Lh<<LhO9uQ!0LrO<<LhO$%dQ`O<<LhO9`Q`O<<LhO'-yQpO1G5VO'.UQ`O7+,TOOQ[AN=]AN=]O9uQ!0LrOAN=]OOQ[<= r<= rOOQ[<= s<= sO'.^Q`O<= rO'.cQ`O<= sOOQ[<<Lq<<LqO'.hQ`O<<LqO'.mQlO<<LqOOQ[1G3{1G3{O?YQ`O7+)lO'.tQ`O<<JQO'/PQ?MtO<<JQOOQO<<Hy<<HyOOQ!0LfAN?fAN?fOOQOAN?_AN?_O$AlQ!0MxOAN?_OOQOAN?OAN?OO%[QlOAN?_OOQO<<My<<MyOOQ[G27VG27VO!&zQMhOG27VO#(ZQ`OG27VO'/ZQ!fOG27VO4UQ!fOG27VO'/bQ`OG27VO'/jQ?MtO<<JfO'/wQ?MvO1G2`O'1mQ?MvO,5?aO'3pQ?MvO,5?cO'5sQ?MvO1G2sO'7vQ?MvO1G2uO'9yQ?MtO<<KXO':WQ?MtO<<I{OOQO1G1w1G1wO!,TQMhOANAiOOQO7+*c7+*cO':eQ`O7+*cO':pQ`O<= hO':xQ!dO7+*eOOQ!0Lb<<Kq<<KqO$+YQ`O<<KqOCwQ`O<<KqO';SQ`O<<KqO!&zQMhO<<KqOOQ!0Lb<<Ko<<KoO!CUQpO<<KoO';_Q!dO<<KqOOQ!0Lb<<Kp<<KpO';iQ`O<<KqO!&zQMhO<<KqO$+YQ`O<<KpO';nQMjOANDcO';xQ!0MvO<<KtOOQO7+*r7+*rO9kQ`O7+*rO'<YQ`O<= qOOQ[G27rG27rO9uQ!0LrOG27rO@zQ`OG27rO!)[QlO1G5SO'<bQ`O7+,SO'<jQ`O1G2kO&=UQ`OANBQOOQ[ANBQANBQO!&zQMhOANBQO'<oQ`OANBQOOQ[ANBSANBSO9uQ!0LrOANBSO$%dQ`OANBSOOQO'#H_'#H_OOQO7+*q7+*qOOQ[G22wG22wOOQ[ANE^ANE^OOQ[ANE_ANE_OOQ[ANB]ANB]O'<wQ`OANB]OOQ[<<MW<<MWO!)[QlOAN?lOOQOG24yG24yO$AlQ!0MxOG24yO#(ZQ`OLD,qOOQ[LD,qLD,qO!&zQMhOLD,qO'<|Q!fOLD,qO'=TQ?MvO7+'zO'>yQ?MvO,5?aO'@|Q?MvO,5?cO'CPQ?MvO7+'|O'DuQMjOG27TOOQO<<M}<<M}OOQ!0LbANA]ANA]O$+YQ`OANA]OCwQ`OANA]O'EVQ!dOANA]OOQ!0LbANAZANAZO'E^Q`OANA]O!&zQMhOANA]O'EiQ!dOANA]OOQ!0LbANA[ANA[OOQO<<N^<<N^OOQ[LD-^LD-^O9uQ!0LrOLD-^O'EsQ?MtO7+*nOOQO'#Gf'#GfOOQ[G27lG27lO&=UQ`OG27lO!&zQMhOG27lOOQ[G27nG27nO9uQ!0LrOG27nOOQ[G27wG27wO'E}Q?MtOG25WOOQOLD*eLD*eOOQ[!$(!]!$(!]O#(ZQ`O!$(!]O!&zQMhO!$(!]O'FXQ!0MzOG27TOOQ!0LbG26wG26wO$+YQ`OG26wO'HjQ`OG26wOCwQ`OG26wO'HuQ!dOG26wO!&zQMhOG26wOOQ[!$(!x!$(!xOOQ[LD-WLD-WO&=UQ`OLD-WOOQ[LD-YLD-YOOQ[!)9Ew!)9EwO#(ZQ`O!)9EwOOQ!0LbLD,cLD,cO$+YQ`OLD,cOCwQ`OLD,cO'H|Q`OLD,cO'IXQ!dOLD,cOOQ[!$(!r!$(!rOOQ[!.K;c!.K;cO'I`Q?MvOG27TOOQ!0Lb!$( }!$( }O$+YQ`O!$( }OCwQ`O!$( }O'KUQ`O!$( }OOQ!0Lb!)9Ei!)9EiO$+YQ`O!)9EiOCwQ`O!)9EiOOQ!0Lb!.K;T!.K;TO$+YQ`O!.K;TOOQ!0Lb!4/0o!4/0oO!)[QlO'#DzO1PQ`O'#EXO'KaQ!fO'#JrO'KhQ!L^O'#DvO'KoQlO'#EOO'KvQ!fO'#CiO'N^Q!fO'#CiO!)[QlO'#EQO'NnQlO,5;ZO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO'#IpO(!qQ`O,5<iO!)[QlO,5;eO(!yQMhO,5;eO($dQMhO,5;eO!)[QlO,5;wO!&zQMhO'#GmO(!yQMhO'#GmO!&zQMhO'#GoO(!yQMhO'#GoO1SQ`O'#DZO1SQ`O'#DZO!&zQMhO'#GPO(!yQMhO'#GPO!&zQMhO'#GRO(!yQMhO'#GRO!&zQMhO'#GaO(!yQMhO'#GaO!)[QlO,5:jO($kQpO'#D_O($uQpO'#JvO!)[QlO,5@oO'NnQlO1G0uO(%PQ?MtO'#CiO!)[QlO1G2PO!&zQMhO'#IuO(!yQMhO'#IuO!&zQMhO'#IwO(!yQMhO'#IwO(%ZQ!dO'#CrO!&zQMhO,5<tO(!yQMhO,5<tO'NnQlO1G2RO!)[QlO7+&zO!&zQMhO1G2`O(!yQMhO1G2`O!&zQMhO'#IuO(!yQMhO'#IuO!&zQMhO'#IwO(!yQMhO'#IwO!&zQMhO1G2bO(!yQMhO1G2bO'NnQlO7+'mO'NnQlO7+&aO!&zQMhOANAiO(!yQMhOANAiO(%nQ`O'#EoO(%sQ`O'#EoO(%{Q`O'#F]O(&QQ`O'#EyO(&VQ`O'#KTO(&bQ`O'#KRO(&mQ`O,5;ZO(&rQMjO,5<eO(&yQ`O'#GYO('OQ`O'#GYO('TQ`O,5<eO(']Q`O,5<gO('eQ`O,5;ZO('mQ?MtO1G1`O('tQ`O,5<tO('yQ`O,5<tO((OQ`O,5<vO((TQ`O,5<vO((YQ`O1G2RO((_Q`O1G0uO((dQMjO<<K}O((kQMjO<<K}O((rQMhO'#F|O9`Q`O'#F{OAuQ`O'#EnO!)[QlO,5;tO!3oQ`O'#GYO!3oQ`O'#GYO!3oQ`O'#G[O!3oQ`O'#G[O!,TQMhO7+(cO!,TQMhO7+(cO%.zQ!dO1G2wO%.zQ!dO1G2wO!&zQMhO,5=]O!&zQMhO,5=]",
        stateData: "()x~O'|OS'}OSTOS(ORQ~OPYOQYOSfOY!VOaqOdzOeyOl!POpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_XO!iuO!lZO!oYO!pYO!qYO!svO!uwO!xxO!|]O$W|O$niO%h}O%j!QO%l!OO%m!OO%n!OO%q!RO%s!SO%v!TO%w!TO%y!UO&W!WO&^!XO&`!YO&b!ZO&d![O&g!]O&m!^O&s!_O&u!`O&w!aO&y!bO&{!cO(TSO(VTO(YUO(aVO(o[O~OWtO~P`OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(T!dO(VTO(YUO(aVO(o[O~Oa!wOs!nO!S!oO!b!yO!c!vO!d!vO!|<VO#T!pO#U!pO#V!xO#W!pO#X!pO#[!zO#]!zO(U!lO(VTO(YUO(e!mO(o!sO~O(O!{O~OP]XR]X[]Xa]Xj]Xr]X!Q]X!S]X!]]X!l]X!p]X#R]X#S]X#`]X#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X'z]X(a]X(r]X(y]X(z]X~O!g%RX~P(qO_!}O(V#PO(W!}O(X#PO~O_#QO(X#PO(Y#PO(Z#QO~Ox#SO!U#TO(b#TO(c#VO~OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(T<ZO(VTO(YUO(aVO(o[O~O![#ZO!]#WO!Y(hP!Y(vP~P+}O!^#cO~P`OPYOQYOSfOd!jOe!iOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(VTO(YUO(aVO(o[O~Op#mO![#iO!|]O#i#lO#j#iO(T<[O!k(sP~P.iO!l#oO(T#nO~O!x#sO!|]O%h#tO~O#k#uO~O!g#vO#k#uO~OP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!]$_O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO#z$WO#{$XO(aVO(r$YO(y#|O(z#}O~Oa(fX'z(fX'w(fX!k(fX!Y(fX!_(fX%i(fX!g(fX~P1qO#S$dO#`$eO$Q$eOP(gXR(gX[(gXj(gXr(gX!Q(gX!S(gX!](gX!l(gX!p(gX#R(gX#n(gX#o(gX#p(gX#q(gX#r(gX#s(gX#t(gX#u(gX#v(gX#x(gX#z(gX#{(gX(a(gX(r(gX(y(gX(z(gX!_(gX%i(gX~Oa(gX'z(gX'w(gX!Y(gX!k(gXv(gX!g(gX~P4UO#`$eO~O$]$hO$_$gO$f$mO~OSfO!_$nO$i$oO$k$qO~Oh%VOj%dOk%dOp%WOr%XOs$tOt$tOz%YO|%ZO!O%]O!S${O!_$|O!i%bO!l$xO#j%cO$W%`O$t%^O$v%_O$y%aO(T$sO(VTO(YUO(a$uO(y$}O(z%POg(^P~Ol%[O~P7eO!l%eO~O!S%hO!_%iO(T%gO~O!g%mO~Oa%nO'z%nO~O!Q%rO~P%[O(U!lO~P%[O%n%vO~P%[Oh%VO!l%eO(T%gO(U!lO~Oe%}O!l%eO(T%gO~Oj$RO~O!_&PO(T%gO(U!lO(VTO(YUO`)WP~O!Q&SO!l&RO%j&VO&T&WO~P;SO!x#sO~O%s&YO!S)SX!_)SX(T)SX~O(T&ZO~Ol!PO!u&`O%j!QO%l!OO%m!OO%n!OO%q!RO%s!SO%v!TO%w!TO~Od&eOe&dO!x&bO%h&cO%{&aO~P<bOd&hOeyOl!PO!_&gO!u&`O!xxO!|]O%h}O%l!OO%m!OO%n!OO%q!RO%s!SO%v!TO%w!TO%y!UO~Ob&kO#`&nO%j&iO(U!lO~P=gO!l&oO!u&sO~O!l#oO~O!_XO~Oa%nO'x&{O'z%nO~Oa%nO'x'OO'z%nO~Oa%nO'x'QO'z%nO~O'w]X!Y]Xv]X!k]X&[]X!_]X%i]X!g]X~P(qO!b'_O!c'WO!d'WO(U!lO(VTO(YUO~Os'UO!S'TO!['XO(e'SO!^(iP!^(xP~P@nOn'bO!_'`O(T%gO~Oe'gO!l%eO(T%gO~O!Q&SO!l&RO~Os!nO!S!oO!|<VO#T!pO#U!pO#W!pO#X!pO(U!lO(VTO(YUO(e!mO(o!sO~O!b'mO!c'lO!d'lO#V!pO#['nO#]'nO~PBYOa%nOh%VO!g#vO!l%eO'z%nO(r'pO~O!p'tO#`'rO~PChOs!nO!S!oO(VTO(YUO(e!mO(o!sO~O!_XOs(mX!S(mX!b(mX!c(mX!d(mX!|(mX#T(mX#U(mX#V(mX#W(mX#X(mX#[(mX#](mX(U(mX(V(mX(Y(mX(e(mX(o(mX~O!c'lO!d'lO(U!lO~PDWO(P'xO(Q'xO(R'zO~O_!}O(V'|O(W!}O(X'|O~O_#QO(X'|O(Y'|O(Z#QO~Ov(OO~P%[Ox#SO!U#TO(b#TO(c(RO~O![(TO!Y'WX!Y'^X!]'WX!]'^X~P+}O!](VO!Y(hX~OP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!](VO!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO#z$WO#{$XO(aVO(r$YO(y#|O(z#}O~O!Y(hX~PHRO!Y([O~O!Y(uX!](uX!g(uX!k(uX(r(uX~O#`(uX#k#dX!^(uX~PJUO#`(]O!Y(wX!](wX~O!](^O!Y(vX~O!Y(aO~O#`$eO~PJUO!^(bO~P`OR#zO!Q#yO!S#{O!l#xO(aVOP!na[!naj!nar!na!]!na!p!na#R!na#n!na#o!na#p!na#q!na#r!na#s!na#t!na#u!na#v!na#x!na#z!na#{!na(r!na(y!na(z!na~Oa!na'z!na'w!na!Y!na!k!nav!na!_!na%i!na!g!na~PKlO!k(cO~O!g#vO#`(dO(r'pO!](tXa(tX'z(tX~O!k(tX~PNXO!S%hO!_%iO!|]O#i(iO#j(hO(T%gO~O!](jO!k(sX~O!k(lO~O!S%hO!_%iO#j(hO(T%gO~OP(gXR(gX[(gXj(gXr(gX!Q(gX!S(gX!](gX!l(gX!p(gX#R(gX#n(gX#o(gX#p(gX#q(gX#r(gX#s(gX#t(gX#u(gX#v(gX#x(gX#z(gX#{(gX(a(gX(r(gX(y(gX(z(gX~O!g#vO!k(gX~P! uOR(nO!Q(mO!l#xO#S$dO!|!{a!S!{a~O!x!{a%h!{a!_!{a#i!{a#j!{a(T!{a~P!#vO!x(rO~OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_XO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(T!dO(VTO(YUO(aVO(o[O~Oh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O<sO!S${O!_$|O!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(T(vO(VTO(YUO(a$uO(y$}O(z%PO~O#k(xO~O![(zO!k(kP~P%[O(e(|O(o[O~O!S)OO!l#xO(e(|O(o[O~OP<UOQ<UOSfOd>ROe!iOpkOr<UOskOtkOzkO|<UO!O<UO!SWO!WkO!XkO!_!eO!i<XO!lZO!o<UO!p<UO!q<UO!s<YO!u<]O!x!hO$W!kO$n>PO(T)]O(VTO(YUO(aVO(o[O~O!]$_Oa$qa'z$qa'w$qa!k$qa!Y$qa!_$qa%i$qa!g$qa~Ol)dO~P!&zOh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O%]O!S${O!_$|O!i%bO!l$xO#j%cO$W%`O$t%^O$v%_O$y%aO(T(vO(VTO(YUO(a$uO(y$}O(z%PO~Og(pP~P!,TO!Q)iO!g)hO!_$^X$Z$^X$]$^X$_$^X$f$^X~O!g)hO!_({X$Z({X$]({X$_({X$f({X~O!Q)iO~P!.^O!Q)iO!_({X$Z({X$]({X$_({X$f({X~O!_)kO$Z)oO$])jO$_)jO$f)pO~O![)sO~P!)[O$]$hO$_$gO$f)wO~On$zX!Q$zX#S$zX'y$zX(y$zX(z$zX~OgmXg$zXnmX!]mX#`mX~P!0SOx)yO(b)zO(c)|O~On*VO!Q*OO'y*PO(y$}O(z%PO~Og)}O~P!1WOg*WO~Oh%VOr%XOs$tOt$tOz%YO|%ZO!O<sO!S*YO!_*ZO!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(VTO(YUO(a$uO(y$}O(z%PO~Op*`O![*^O(T*XO!k)OP~P!1uO#k*aO~O!l*bO~Oh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O<sO!S${O!_$|O!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(T*dO(VTO(YUO(a$uO(y$}O(z%PO~O![*gO!Y)PP~P!3tOr*sOs!nO!S*iO!b*qO!c*kO!d*kO!l*bO#[*rO%`*mO(U!lO(VTO(YUO(e!mO~O!^*pO~P!5iO#S$dOn(`X!Q(`X'y(`X(y(`X(z(`X!](`X#`(`X~Og(`X$O(`X~P!6kOn*xO#`*wOg(_X!](_X~O!]*yOg(^X~Oj%dOk%dOl%dO(T&ZOg(^P~Os*|O~Og)}O(T&ZO~O!l+SO~O(T(vO~Op+WO!S%hO![#iO!_%iO!|]O#i#lO#j#iO(T%gO!k(sP~O!g#vO#k+XO~O!S%hO![+ZO!](^O!_%iO(T%gO!Y(vP~Os'[O!S+]O![+[O(VTO(YUO(e(|O~O!^(xP~P!9|O!]+^Oa)TX'z)TX~OP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO#z$WO#{$XO(aVO(r$YO(y#|O(z#}O~Oa!ja!]!ja'z!ja'w!ja!Y!ja!k!jav!ja!_!ja%i!ja!g!ja~P!:tOR#zO!Q#yO!S#{O!l#xO(aVOP!ra[!raj!rar!ra!]!ra!p!ra#R!ra#n!ra#o!ra#p!ra#q!ra#r!ra#s!ra#t!ra#u!ra#v!ra#x!ra#z!ra#{!ra(r!ra(y!ra(z!ra~Oa!ra'z!ra'w!ra!Y!ra!k!rav!ra!_!ra%i!ra!g!ra~P!=[OR#zO!Q#yO!S#{O!l#xO(aVOP!ta[!taj!tar!ta!]!ta!p!ta#R!ta#n!ta#o!ta#p!ta#q!ta#r!ta#s!ta#t!ta#u!ta#v!ta#x!ta#z!ta#{!ta(r!ta(y!ta(z!ta~Oa!ta'z!ta'w!ta!Y!ta!k!tav!ta!_!ta%i!ta!g!ta~P!?rOh%VOn+gO!_'`O%i+fO~O!g+iOa(]X!_(]X'z(]X!](]X~Oa%nO!_XO'z%nO~Oh%VO!l%eO~Oh%VO!l%eO(T%gO~O!g#vO#k(xO~Ob+tO%j+uO(T+qO(VTO(YUO!^)XP~O!]+vO`)WX~O[+zO~O`+{O~O!_&PO(T%gO(U!lO`)WP~O%j,OO~P;SOh%VO#`,SO~Oh%VOn,VO!_$|O~O!_,XO~O!Q,ZO!_XO~O%n%vO~O!x,`O~Oe,eO~Ob,fO(T#nO(VTO(YUO!^)VP~Oe%}O~O%j!QO(T&ZO~P=gO[,kO`,jO~OPYOQYOSfOdzOeyOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!iuO!lZO!oYO!pYO!qYO!svO!xxO!|]O$niO%h}O(VTO(YUO(aVO(o[O~O!_!eO!u!gO$W!kO(T!dO~P!FyO`,jOa%nO'z%nO~OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!x!hO$W!kO$niO(T!dO(VTO(YUO(aVO(o[O~Oa,pOl!OO!uwO%l!OO%m!OO%n!OO~P!IcO!l&oO~O&^,vO~O!_,xO~O&o,zO&q,{OP&laQ&laS&laY&laa&lad&lae&lal&lap&lar&las&lat&laz&la|&la!O&la!S&la!W&la!X&la!_&la!i&la!l&la!o&la!p&la!q&la!s&la!u&la!x&la!|&la$W&la$n&la%h&la%j&la%l&la%m&la%n&la%q&la%s&la%v&la%w&la%y&la&W&la&^&la&`&la&b&la&d&la&g&la&m&la&s&la&u&la&w&la&y&la&{&la'w&la(T&la(V&la(Y&la(a&la(o&la!^&la&e&lab&la&j&la~O(T-QO~Oh!eX!]!RX!^!RX!g!RX!g!eX!l!eX#`!RX~O!]!eX!^!eX~P#!iO!g-VO#`-UOh(jX!]#hX!^#hX!g(jX!l(jX~O!](jX!^(jX~P##[Oh%VO!g-XO!l%eO!]!aX!^!aX~Os!nO!S!oO(VTO(YUO(e!mO~OP<UOQ<UOSfOd>ROe!iOpkOr<UOskOtkOzkO|<UO!O<UO!SWO!WkO!XkO!_!eO!i<XO!lZO!o<UO!p<UO!q<UO!s<YO!u<]O!x!hO$W!kO$n>PO(VTO(YUO(aVO(o[O~O(T=QO~P#$qO!]-]O!^(iX~O!^-_O~O!g-VO#`-UO!]#hX!^#hX~O!]-`O!^(xX~O!^-bO~O!c-cO!d-cO(U!lO~P#$`O!^-fO~P'_On-iO!_'`O~O!Y-nO~Os!{a!b!{a!c!{a!d!{a#T!{a#U!{a#V!{a#W!{a#X!{a#[!{a#]!{a(U!{a(V!{a(Y!{a(e!{a(o!{a~P!#vO!p-sO#`-qO~PChO!c-uO!d-uO(U!lO~PDWOa%nO#`-qO'z%nO~Oa%nO!g#vO#`-qO'z%nO~Oa%nO!g#vO!p-sO#`-qO'z%nO(r'pO~O(P'xO(Q'xO(R-zO~Ov-{O~O!Y'Wa!]'Wa~P!:tO![.PO!Y'WX!]'WX~P%[O!](VO!Y(ha~O!Y(ha~PHRO!](^O!Y(va~O!S%hO![.TO!_%iO(T%gO!Y'^X!]'^X~O#`.VO!](ta!k(taa(ta'z(ta~O!g#vO~P#,wO!](jO!k(sa~O!S%hO!_%iO#j.ZO(T%gO~Op.`O!S%hO![.]O!_%iO!|]O#i._O#j.]O(T%gO!]'aX!k'aX~OR.dO!l#xO~Oh%VOn.gO!_'`O%i.fO~Oa#ci!]#ci'z#ci'w#ci!Y#ci!k#civ#ci!_#ci%i#ci!g#ci~P!:tOn>]O!Q*OO'y*PO(y$}O(z%PO~O#k#_aa#_a#`#_a'z#_a!]#_a!k#_a!_#_a!Y#_a~P#/sO#k(`XP(`XR(`X[(`Xa(`Xj(`Xr(`X!S(`X!l(`X!p(`X#R(`X#n(`X#o(`X#p(`X#q(`X#r(`X#s(`X#t(`X#u(`X#v(`X#x(`X#z(`X#{(`X'z(`X(a(`X(r(`X!k(`X!Y(`X'w(`Xv(`X!_(`X%i(`X!g(`X~P!6kO!].tO!k(kX~P!:tO!k.wO~O!Y.yO~OP$[OR#zO!Q#yO!S#{O!l#xO!p$[O(aVO[#mia#mij#mir#mi!]#mi#R#mi#o#mi#p#mi#q#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi'z#mi(r#mi(y#mi(z#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#n#mi~P#3cO#n$OO~P#3cOP$[OR#zOr$aO!Q#yO!S#{O!l#xO!p$[O#n$OO#o$PO#p$PO#q$PO(aVO[#mia#mij#mi!]#mi#R#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi'z#mi(r#mi(y#mi(z#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#r#mi~P#6QO#r$QO~P#6QOP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO(aVOa#mi!]#mi#x#mi#z#mi#{#mi'z#mi(r#mi(y#mi(z#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#v#mi~P#8oOP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO(aVO(z#}Oa#mi!]#mi#z#mi#{#mi'z#mi(r#mi(y#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#x$UO~P#;VO#x#mi~P#;VO#v$SO~P#8oOP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO(aVO(y#|O(z#}Oa#mi!]#mi#{#mi'z#mi(r#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#z#mi~P#={O#z$WO~P#={OP]XR]X[]Xj]Xr]X!Q]X!S]X!l]X!p]X#R]X#S]X#`]X#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X(a]X(r]X(y]X(z]X!]]X!^]X~O$O]X~P#@jOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO#v<cO#x<eO#z<gO#{<hO(aVO(r$YO(y#|O(z#}O~O$O.{O~P#BwO#S$dO#`<nO$Q<nO$O(gX!^(gX~P! uOa'da!]'da'z'da'w'da!k'da!Y'dav'da!_'da%i'da!g'da~P!:tO[#mia#mij#mir#mi!]#mi#R#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi'z#mi(r#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~OP$[OR#zO!Q#yO!S#{O!l#xO!p$[O#n$OO#o$PO#p$PO#q$PO(aVO(y#mi(z#mi~P#EyOn>]O!Q*OO'y*PO(y$}O(z%POP#miR#mi!S#mi!l#mi!p#mi#n#mi#o#mi#p#mi#q#mi(a#mi~P#EyO!]/POg(pX~P!1WOg/RO~Oa$Pi!]$Pi'z$Pi'w$Pi!Y$Pi!k$Piv$Pi!_$Pi%i$Pi!g$Pi~P!:tO$]/SO$_/SO~O$]/TO$_/TO~O!g)hO#`/UO!_$cX$Z$cX$]$cX$_$cX$f$cX~O![/VO~O!_)kO$Z/XO$])jO$_)jO$f/YO~O!]<iO!^(fX~P#BwO!^/ZO~O!g)hO$f({X~O$f/]O~Ov/^O~P!&zOx)yO(b)zO(c/aO~O!S/dO~O(y$}On%aa!Q%aa'y%aa(z%aa!]%aa#`%aa~Og%aa$O%aa~P#L{O(z%POn%ca!Q%ca'y%ca(y%ca!]%ca#`%ca~Og%ca$O%ca~P#MnO!]fX!gfX!kfX!k$zX(rfX~P!0SOp%WO![/mO!](^O(T/lO!Y(vP!Y)PP~P!1uOr*sO!b*qO!c*kO!d*kO!l*bO#[*rO%`*mO(U!lO(VTO(YUO~Os<}O!S/nO![+[O!^*pO(e<|O!^(xP~P$ [O!k/oO~P#/sO!]/pO!g#vO(r'pO!k)OX~O!k/uO~OnoX!QoX'yoX(yoX(zoX~O!g#vO!koX~P$#OOp/wO!S%hO![*^O!_%iO(T%gO!k)OP~O#k/xO~O!Y$zX!]$zX!g%RX~P!0SO!]/yO!Y)PX~P#/sO!g/{O~O!Y/}O~OpkO(T0OO~P.iOh%VOr0TO!g#vO!l%eO(r'pO~O!g+iO~Oa%nO!]0XO'z%nO~O!^0ZO~P!5iO!c0[O!d0[O(U!lO~P#$`Os!nO!S0]O(VTO(YUO(e!mO~O#[0_O~Og%aa!]%aa#`%aa$O%aa~P!1WOg%ca!]%ca#`%ca$O%ca~P!1WOj%dOk%dOl%dO(T&ZOg'mX!]'mX~O!]*yOg(^a~Og0hO~On0jO#`0iOg(_a!](_a~OR0kO!Q0kO!S0lO#S$dOn}a'y}a(y}a(z}a!]}a#`}a~Og}a$O}a~P$(cO!Q*OO'y*POn$sa(y$sa(z$sa!]$sa#`$sa~Og$sa$O$sa~P$)_O!Q*OO'y*POn$ua(y$ua(z$ua!]$ua#`$ua~Og$ua$O$ua~P$*QO#k0oO~Og%Ta!]%Ta#`%Ta$O%Ta~P!1WO!g#vO~O#k0rO~O!]+^Oa)Ta'z)Ta~OR#zO!Q#yO!S#{O!l#xO(aVOP!ri[!rij!rir!ri!]!ri!p!ri#R!ri#n!ri#o!ri#p!ri#q!ri#r!ri#s!ri#t!ri#u!ri#v!ri#x!ri#z!ri#{!ri(r!ri(y!ri(z!ri~Oa!ri'z!ri'w!ri!Y!ri!k!riv!ri!_!ri%i!ri!g!ri~P$+oOh%VOr%XOs$tOt$tOz%YO|%ZO!O<sO!S${O!_$|O!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(VTO(YUO(a$uO(y$}O(z%PO~Op0{O%]0|O(T0zO~P$.VO!g+iOa(]a!_(]a'z(]a!](]a~O#k1SO~O[]X!]fX!^fX~O!]1TO!^)XX~O!^1VO~O[1WO~Ob1YO(T+qO(VTO(YUO~O!_&PO(T%gO`'uX!]'uX~O!]+vO`)Wa~O!k1]O~P!:tO[1`O~O`1aO~O#`1fO~On1iO!_$|O~O(e(|O!^)UP~Oh%VOn1rO!_1oO%i1qO~O[1|O!]1zO!^)VX~O!^1}O~O`2POa%nO'z%nO~O(T#nO(VTO(YUO~O#S$dO#`$eO$Q$eOP(gXR(gX[(gXr(gX!Q(gX!S(gX!](gX!l(gX!p(gX#R(gX#n(gX#o(gX#p(gX#q(gX#r(gX#s(gX#t(gX#u(gX#v(gX#x(gX#z(gX#{(gX(a(gX(r(gX(y(gX(z(gX~Oj2SO&[2TOa(gX~P$3pOj2SO#`$eO&[2TO~Oa2VO~P%[Oa2XO~O&e2[OP&ciQ&ciS&ciY&cia&cid&cie&cil&cip&cir&cis&cit&ciz&ci|&ci!O&ci!S&ci!W&ci!X&ci!_&ci!i&ci!l&ci!o&ci!p&ci!q&ci!s&ci!u&ci!x&ci!|&ci$W&ci$n&ci%h&ci%j&ci%l&ci%m&ci%n&ci%q&ci%s&ci%v&ci%w&ci%y&ci&W&ci&^&ci&`&ci&b&ci&d&ci&g&ci&m&ci&s&ci&u&ci&w&ci&y&ci&{&ci'w&ci(T&ci(V&ci(Y&ci(a&ci(o&ci!^&cib&ci&j&ci~Ob2bO!^2`O&j2aO~P`O!_XO!l2dO~O&q,{OP&liQ&liS&liY&lia&lid&lie&lil&lip&lir&lis&lit&liz&li|&li!O&li!S&li!W&li!X&li!_&li!i&li!l&li!o&li!p&li!q&li!s&li!u&li!x&li!|&li$W&li$n&li%h&li%j&li%l&li%m&li%n&li%q&li%s&li%v&li%w&li%y&li&W&li&^&li&`&li&b&li&d&li&g&li&m&li&s&li&u&li&w&li&y&li&{&li'w&li(T&li(V&li(Y&li(a&li(o&li!^&li&e&lib&li&j&li~O!Y2jO~O!]!aa!^!aa~P#BwOs!nO!S!oO![2pO(e!mO!]'XX!^'XX~P@nO!]-]O!^(ia~O!]'_X!^'_X~P!9|O!]-`O!^(xa~O!^2wO~P'_Oa%nO#`3QO'z%nO~Oa%nO!g#vO#`3QO'z%nO~Oa%nO!g#vO!p3UO#`3QO'z%nO(r'pO~Oa%nO'z%nO~P!:tO!]$_Ov$qa~O!Y'Wi!]'Wi~P!:tO!](VO!Y(hi~O!](^O!Y(vi~O!Y(wi!](wi~P!:tO!](ti!k(tia(ti'z(ti~P!:tO#`3WO!](ti!k(tia(ti'z(ti~O!](jO!k(si~O!S%hO!_%iO!|]O#i3]O#j3[O(T%gO~O!S%hO!_%iO#j3[O(T%gO~On3dO!_'`O%i3cO~Oh%VOn3dO!_'`O%i3cO~O#k%aaP%aaR%aa[%aaa%aaj%aar%aa!S%aa!l%aa!p%aa#R%aa#n%aa#o%aa#p%aa#q%aa#r%aa#s%aa#t%aa#u%aa#v%aa#x%aa#z%aa#{%aa'z%aa(a%aa(r%aa!k%aa!Y%aa'w%aav%aa!_%aa%i%aa!g%aa~P#L{O#k%caP%caR%ca[%caa%caj%car%ca!S%ca!l%ca!p%ca#R%ca#n%ca#o%ca#p%ca#q%ca#r%ca#s%ca#t%ca#u%ca#v%ca#x%ca#z%ca#{%ca'z%ca(a%ca(r%ca!k%ca!Y%ca'w%cav%ca!_%ca%i%ca!g%ca~P#MnO#k%aaP%aaR%aa[%aaa%aaj%aar%aa!S%aa!]%aa!l%aa!p%aa#R%aa#n%aa#o%aa#p%aa#q%aa#r%aa#s%aa#t%aa#u%aa#v%aa#x%aa#z%aa#{%aa'z%aa(a%aa(r%aa!k%aa!Y%aa'w%aa#`%aav%aa!_%aa%i%aa!g%aa~P#/sO#k%caP%caR%ca[%caa%caj%car%ca!S%ca!]%ca!l%ca!p%ca#R%ca#n%ca#o%ca#p%ca#q%ca#r%ca#s%ca#t%ca#u%ca#v%ca#x%ca#z%ca#{%ca'z%ca(a%ca(r%ca!k%ca!Y%ca'w%ca#`%cav%ca!_%ca%i%ca!g%ca~P#/sO#k}aP}a[}aa}aj}ar}a!l}a!p}a#R}a#n}a#o}a#p}a#q}a#r}a#s}a#t}a#u}a#v}a#x}a#z}a#{}a'z}a(a}a(r}a!k}a!Y}a'w}av}a!_}a%i}a!g}a~P$(cO#k$saP$saR$sa[$saa$saj$sar$sa!S$sa!l$sa!p$sa#R$sa#n$sa#o$sa#p$sa#q$sa#r$sa#s$sa#t$sa#u$sa#v$sa#x$sa#z$sa#{$sa'z$sa(a$sa(r$sa!k$sa!Y$sa'w$sav$sa!_$sa%i$sa!g$sa~P$)_O#k$uaP$uaR$ua[$uaa$uaj$uar$ua!S$ua!l$ua!p$ua#R$ua#n$ua#o$ua#p$ua#q$ua#r$ua#s$ua#t$ua#u$ua#v$ua#x$ua#z$ua#{$ua'z$ua(a$ua(r$ua!k$ua!Y$ua'w$uav$ua!_$ua%i$ua!g$ua~P$*QO#k%TaP%TaR%Ta[%Taa%Taj%Tar%Ta!S%Ta!]%Ta!l%Ta!p%Ta#R%Ta#n%Ta#o%Ta#p%Ta#q%Ta#r%Ta#s%Ta#t%Ta#u%Ta#v%Ta#x%Ta#z%Ta#{%Ta'z%Ta(a%Ta(r%Ta!k%Ta!Y%Ta'w%Ta#`%Tav%Ta!_%Ta%i%Ta!g%Ta~P#/sOa#cq!]#cq'z#cq'w#cq!Y#cq!k#cqv#cq!_#cq%i#cq!g#cq~P!:tO![3lO!]'YX!k'YX~P%[O!].tO!k(ka~O!].tO!k(ka~P!:tO!Y3oO~O$O!na!^!na~PKlO$O!ja!]!ja!^!ja~P#BwO$O!ra!^!ra~P!=[O$O!ta!^!ta~P!?rOg']X!]']X~P!,TO!]/POg(pa~OSfO!_4TO$d4UO~O!^4YO~Ov4ZO~P#/sOa$mq!]$mq'z$mq'w$mq!Y$mq!k$mqv$mq!_$mq%i$mq!g$mq~P!:tO!Y4]O~P!&zO!S4^O~O!Q*OO'y*PO(z%POn'ia(y'ia!]'ia#`'ia~Og'ia$O'ia~P%-fO!Q*OO'y*POn'ka(y'ka(z'ka!]'ka#`'ka~Og'ka$O'ka~P%.XO(r$YO~P#/sO!YfX!Y$zX!]fX!]$zX!g%RX#`fX~P!0SOp%WO(T=WO~P!1uOp4bO!S%hO![4aO!_%iO(T%gO!]'eX!k'eX~O!]/pO!k)Oa~O!]/pO!g#vO!k)Oa~O!]/pO!g#vO(r'pO!k)Oa~Og$|i!]$|i#`$|i$O$|i~P!1WO![4jO!Y'gX!]'gX~P!3tO!]/yO!Y)Pa~O!]/yO!Y)Pa~P#/sOP]XR]X[]Xj]Xr]X!Q]X!S]X!Y]X!]]X!l]X!p]X#R]X#S]X#`]X#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X(a]X(r]X(y]X(z]X~Oj%YX!g%YX~P%2OOj4oO!g#vO~Oh%VO!g#vO!l%eO~Oh%VOr4tO!l%eO(r'pO~Or4yO!g#vO(r'pO~Os!nO!S4zO(VTO(YUO(e!mO~O(y$}On%ai!Q%ai'y%ai(z%ai!]%ai#`%ai~Og%ai$O%ai~P%5oO(z%POn%ci!Q%ci'y%ci(y%ci!]%ci#`%ci~Og%ci$O%ci~P%6bOg(_i!](_i~P!1WO#`5QOg(_i!](_i~P!1WO!k5VO~Oa$oq!]$oq'z$oq'w$oq!Y$oq!k$oqv$oq!_$oq%i$oq!g$oq~P!:tO!Y5ZO~O!]5[O!_)QX~P#/sOa$zX!_$zX%^]X'z$zX!]$zX~P!0SO%^5_OaoX!_oX'zoX!]oX~P$#OOp5`O(T#nO~O%^5_O~Ob5fO%j5gO(T+qO(VTO(YUO!]'tX!^'tX~O!]1TO!^)Xa~O[5kO~O`5lO~O[5pO~Oa%nO'z%nO~P#/sO!]5uO#`5wO!^)UX~O!^5xO~Or6OOs!nO!S*iO!b!yO!c!vO!d!vO!|<VO#T!pO#U!pO#V!pO#W!pO#X!pO#[5}O#]!zO(U!lO(VTO(YUO(e!mO(o!sO~O!^5|O~P%;eOn6TO!_1oO%i6SO~Oh%VOn6TO!_1oO%i6SO~Ob6[O(T#nO(VTO(YUO!]'sX!^'sX~O!]1zO!^)Va~O(VTO(YUO(e6^O~O`6bO~Oj6eO&[6fO~PNXO!k6gO~P%[Oa6iO~Oa6iO~P%[Ob2bO!^6nO&j2aO~P`O!g6pO~O!g6rOh(ji!](ji!^(ji!g(ji!l(jir(ji(r(ji~O!]#hi!^#hi~P#BwO#`6sO!]#hi!^#hi~O!]!ai!^!ai~P#BwOa%nO#`6|O'z%nO~Oa%nO!g#vO#`6|O'z%nO~O!](tq!k(tqa(tq'z(tq~P!:tO!](jO!k(sq~O!S%hO!_%iO#j7TO(T%gO~O!_'`O%i7WO~On7[O!_'`O%i7WO~O#k'iaP'iaR'ia['iaa'iaj'iar'ia!S'ia!l'ia!p'ia#R'ia#n'ia#o'ia#p'ia#q'ia#r'ia#s'ia#t'ia#u'ia#v'ia#x'ia#z'ia#{'ia'z'ia(a'ia(r'ia!k'ia!Y'ia'w'iav'ia!_'ia%i'ia!g'ia~P%-fO#k'kaP'kaR'ka['kaa'kaj'kar'ka!S'ka!l'ka!p'ka#R'ka#n'ka#o'ka#p'ka#q'ka#r'ka#s'ka#t'ka#u'ka#v'ka#x'ka#z'ka#{'ka'z'ka(a'ka(r'ka!k'ka!Y'ka'w'kav'ka!_'ka%i'ka!g'ka~P%.XO#k$|iP$|iR$|i[$|ia$|ij$|ir$|i!S$|i!]$|i!l$|i!p$|i#R$|i#n$|i#o$|i#p$|i#q$|i#r$|i#s$|i#t$|i#u$|i#v$|i#x$|i#z$|i#{$|i'z$|i(a$|i(r$|i!k$|i!Y$|i'w$|i#`$|iv$|i!_$|i%i$|i!g$|i~P#/sO#k%aiP%aiR%ai[%aia%aij%air%ai!S%ai!l%ai!p%ai#R%ai#n%ai#o%ai#p%ai#q%ai#r%ai#s%ai#t%ai#u%ai#v%ai#x%ai#z%ai#{%ai'z%ai(a%ai(r%ai!k%ai!Y%ai'w%aiv%ai!_%ai%i%ai!g%ai~P%5oO#k%ciP%ciR%ci[%cia%cij%cir%ci!S%ci!l%ci!p%ci#R%ci#n%ci#o%ci#p%ci#q%ci#r%ci#s%ci#t%ci#u%ci#v%ci#x%ci#z%ci#{%ci'z%ci(a%ci(r%ci!k%ci!Y%ci'w%civ%ci!_%ci%i%ci!g%ci~P%6bO!]'Ya!k'Ya~P!:tO!].tO!k(ki~O$O#ci!]#ci!^#ci~P#BwOP$[OR#zO!Q#yO!S#{O!l#xO!p$[O(aVO[#mij#mir#mi#R#mi#o#mi#p#mi#q#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi$O#mi(r#mi(y#mi(z#mi!]#mi!^#mi~O#n#mi~P%NdO#n<_O~P%NdOP$[OR#zOr<kO!Q#yO!S#{O!l#xO!p$[O#n<_O#o<`O#p<`O#q<`O(aVO[#mij#mi#R#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi$O#mi(r#mi(y#mi(z#mi!]#mi!^#mi~O#r#mi~P&!lO#r<aO~P&!lOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO(aVO#x#mi#z#mi#{#mi$O#mi(r#mi(y#mi(z#mi!]#mi!^#mi~O#v#mi~P&$tOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO#v<cO(aVO(z#}O#z#mi#{#mi$O#mi(r#mi(y#mi!]#mi!^#mi~O#x<eO~P&&uO#x#mi~P&&uO#v<cO~P&$tOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO#v<cO#x<eO(aVO(y#|O(z#}O#{#mi$O#mi(r#mi!]#mi!^#mi~O#z#mi~P&)UO#z<gO~P&)UOa#|y!]#|y'z#|y'w#|y!Y#|y!k#|yv#|y!_#|y%i#|y!g#|y~P!:tO[#mij#mir#mi#R#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi$O#mi(r#mi!]#mi!^#mi~OP$[OR#zO!Q#yO!S#{O!l#xO!p$[O#n<_O#o<`O#p<`O#q<`O(aVO(y#mi(z#mi~P&,QOn>^O!Q*OO'y*PO(y$}O(z%POP#miR#mi!S#mi!l#mi!p#mi#n#mi#o#mi#p#mi#q#mi(a#mi~P&,QO#S$dOP(`XR(`X[(`Xj(`Xn(`Xr(`X!Q(`X!S(`X!l(`X!p(`X#R(`X#n(`X#o(`X#p(`X#q(`X#r(`X#s(`X#t(`X#u(`X#v(`X#x(`X#z(`X#{(`X$O(`X'y(`X(a(`X(r(`X(y(`X(z(`X!](`X!^(`X~O$O$Pi!]$Pi!^$Pi~P#BwO$O!ri!^!ri~P$+oOg']a!]']a~P!1WO!^7nO~O!]'da!^'da~P#BwO!Y7oO~P#/sO!g#vO(r'pO!]'ea!k'ea~O!]/pO!k)Oi~O!]/pO!g#vO!k)Oi~Og$|q!]$|q#`$|q$O$|q~P!1WO!Y'ga!]'ga~P#/sO!g7vO~O!]/yO!Y)Pi~P#/sO!]/yO!Y)Pi~O!Y7yO~Oh%VOr8OO!l%eO(r'pO~Oj8QO!g#vO~Or8TO!g#vO(r'pO~O!Q*OO'y*PO(z%POn'ja(y'ja!]'ja#`'ja~Og'ja$O'ja~P&5RO!Q*OO'y*POn'la(y'la(z'la!]'la#`'la~Og'la$O'la~P&5tOg(_q!](_q~P!1WO#`8VOg(_q!](_q~P!1WO!Y8WO~Og%Oq!]%Oq#`%Oq$O%Oq~P!1WOa$oy!]$oy'z$oy'w$oy!Y$oy!k$oyv$oy!_$oy%i$oy!g$oy~P!:tO!g6rO~O!]5[O!_)Qa~O!_'`OP$TaR$Ta[$Taj$Tar$Ta!Q$Ta!S$Ta!]$Ta!l$Ta!p$Ta#R$Ta#n$Ta#o$Ta#p$Ta#q$Ta#r$Ta#s$Ta#t$Ta#u$Ta#v$Ta#x$Ta#z$Ta#{$Ta(a$Ta(r$Ta(y$Ta(z$Ta~O%i7WO~P&8fO%^8[Oa%[i!_%[i'z%[i!]%[i~Oa#cy!]#cy'z#cy'w#cy!Y#cy!k#cyv#cy!_#cy%i#cy!g#cy~P!:tO[8^O~Ob8`O(T+qO(VTO(YUO~O!]1TO!^)Xi~O`8dO~O(e(|O!]'pX!^'pX~O!]5uO!^)Ua~O!^8nO~P%;eO(o!sO~P$&YO#[8oO~O!_1oO~O!_1oO%i8qO~On8tO!_1oO%i8qO~O[8yO!]'sa!^'sa~O!]1zO!^)Vi~O!k8}O~O!k9OO~O!k9RO~O!k9RO~P%[Oa9TO~O!g9UO~O!k9VO~O!](wi!^(wi~P#BwOa%nO#`9_O'z%nO~O!](ty!k(tya(ty'z(ty~P!:tO!](jO!k(sy~O%i9bO~P&8fO!_'`O%i9bO~O#k$|qP$|qR$|q[$|qa$|qj$|qr$|q!S$|q!]$|q!l$|q!p$|q#R$|q#n$|q#o$|q#p$|q#q$|q#r$|q#s$|q#t$|q#u$|q#v$|q#x$|q#z$|q#{$|q'z$|q(a$|q(r$|q!k$|q!Y$|q'w$|q#`$|qv$|q!_$|q%i$|q!g$|q~P#/sO#k'jaP'jaR'ja['jaa'jaj'jar'ja!S'ja!l'ja!p'ja#R'ja#n'ja#o'ja#p'ja#q'ja#r'ja#s'ja#t'ja#u'ja#v'ja#x'ja#z'ja#{'ja'z'ja(a'ja(r'ja!k'ja!Y'ja'w'jav'ja!_'ja%i'ja!g'ja~P&5RO#k'laP'laR'la['laa'laj'lar'la!S'la!l'la!p'la#R'la#n'la#o'la#p'la#q'la#r'la#s'la#t'la#u'la#v'la#x'la#z'la#{'la'z'la(a'la(r'la!k'la!Y'la'w'lav'la!_'la%i'la!g'la~P&5tO#k%OqP%OqR%Oq[%Oqa%Oqj%Oqr%Oq!S%Oq!]%Oq!l%Oq!p%Oq#R%Oq#n%Oq#o%Oq#p%Oq#q%Oq#r%Oq#s%Oq#t%Oq#u%Oq#v%Oq#x%Oq#z%Oq#{%Oq'z%Oq(a%Oq(r%Oq!k%Oq!Y%Oq'w%Oq#`%Oqv%Oq!_%Oq%i%Oq!g%Oq~P#/sO!]'Yi!k'Yi~P!:tO$O#cq!]#cq!^#cq~P#BwO(y$}OP%aaR%aa[%aaj%aar%aa!S%aa!l%aa!p%aa#R%aa#n%aa#o%aa#p%aa#q%aa#r%aa#s%aa#t%aa#u%aa#v%aa#x%aa#z%aa#{%aa$O%aa(a%aa(r%aa!]%aa!^%aa~On%aa!Q%aa'y%aa(z%aa~P&IyO(z%POP%caR%ca[%caj%car%ca!S%ca!l%ca!p%ca#R%ca#n%ca#o%ca#p%ca#q%ca#r%ca#s%ca#t%ca#u%ca#v%ca#x%ca#z%ca#{%ca$O%ca(a%ca(r%ca!]%ca!^%ca~On%ca!Q%ca'y%ca(y%ca~P&LQOn>^O!Q*OO'y*PO(z%PO~P&IyOn>^O!Q*OO'y*PO(y$}O~P&LQOR0kO!Q0kO!S0lO#S$dOP}a[}aj}an}ar}a!l}a!p}a#R}a#n}a#o}a#p}a#q}a#r}a#s}a#t}a#u}a#v}a#x}a#z}a#{}a$O}a'y}a(a}a(r}a(y}a(z}a!]}a!^}a~O!Q*OO'y*POP$saR$sa[$saj$san$sar$sa!S$sa!l$sa!p$sa#R$sa#n$sa#o$sa#p$sa#q$sa#r$sa#s$sa#t$sa#u$sa#v$sa#x$sa#z$sa#{$sa$O$sa(a$sa(r$sa(y$sa(z$sa!]$sa!^$sa~O!Q*OO'y*POP$uaR$ua[$uaj$uan$uar$ua!S$ua!l$ua!p$ua#R$ua#n$ua#o$ua#p$ua#q$ua#r$ua#s$ua#t$ua#u$ua#v$ua#x$ua#z$ua#{$ua$O$ua(a$ua(r$ua(y$ua(z$ua!]$ua!^$ua~On>^O!Q*OO'y*PO(y$}O(z%PO~OP%TaR%Ta[%Taj%Tar%Ta!S%Ta!l%Ta!p%Ta#R%Ta#n%Ta#o%Ta#p%Ta#q%Ta#r%Ta#s%Ta#t%Ta#u%Ta#v%Ta#x%Ta#z%Ta#{%Ta$O%Ta(a%Ta(r%Ta!]%Ta!^%Ta~P''VO$O$mq!]$mq!^$mq~P#BwO$O$oq!]$oq!^$oq~P#BwO!^9oO~O$O9pO~P!1WO!g#vO!]'ei!k'ei~O!g#vO(r'pO!]'ei!k'ei~O!]/pO!k)Oq~O!Y'gi!]'gi~P#/sO!]/yO!Y)Pq~Or9wO!g#vO(r'pO~O[9yO!Y9xO~P#/sO!Y9xO~Oj:PO!g#vO~Og(_y!](_y~P!1WO!]'na!_'na~P#/sOa%[q!_%[q'z%[q!]%[q~P#/sO[:UO~O!]1TO!^)Xq~O`:YO~O#`:ZO!]'pa!^'pa~O!]5uO!^)Ui~P#BwO!S:]O~O!_1oO%i:`O~O(VTO(YUO(e:eO~O!]1zO!^)Vq~O!k:hO~O!k:iO~O!k:jO~O!k:jO~P%[O#`:mO!]#hy!^#hy~O!]#hy!^#hy~P#BwO%i:rO~P&8fO!_'`O%i:rO~O$O#|y!]#|y!^#|y~P#BwOP$|iR$|i[$|ij$|ir$|i!S$|i!l$|i!p$|i#R$|i#n$|i#o$|i#p$|i#q$|i#r$|i#s$|i#t$|i#u$|i#v$|i#x$|i#z$|i#{$|i$O$|i(a$|i(r$|i!]$|i!^$|i~P''VO!Q*OO'y*PO(z%POP'iaR'ia['iaj'ian'iar'ia!S'ia!l'ia!p'ia#R'ia#n'ia#o'ia#p'ia#q'ia#r'ia#s'ia#t'ia#u'ia#v'ia#x'ia#z'ia#{'ia$O'ia(a'ia(r'ia(y'ia!]'ia!^'ia~O!Q*OO'y*POP'kaR'ka['kaj'kan'kar'ka!S'ka!l'ka!p'ka#R'ka#n'ka#o'ka#p'ka#q'ka#r'ka#s'ka#t'ka#u'ka#v'ka#x'ka#z'ka#{'ka$O'ka(a'ka(r'ka(y'ka(z'ka!]'ka!^'ka~O(y$}OP%aiR%ai[%aij%ain%air%ai!Q%ai!S%ai!l%ai!p%ai#R%ai#n%ai#o%ai#p%ai#q%ai#r%ai#s%ai#t%ai#u%ai#v%ai#x%ai#z%ai#{%ai$O%ai'y%ai(a%ai(r%ai(z%ai!]%ai!^%ai~O(z%POP%ciR%ci[%cij%cin%cir%ci!Q%ci!S%ci!l%ci!p%ci#R%ci#n%ci#o%ci#p%ci#q%ci#r%ci#s%ci#t%ci#u%ci#v%ci#x%ci#z%ci#{%ci$O%ci'y%ci(a%ci(r%ci(y%ci!]%ci!^%ci~O$O$oy!]$oy!^$oy~P#BwO$O#cy!]#cy!^#cy~P#BwO!g#vO!]'eq!k'eq~O!]/pO!k)Oy~O!Y'gq!]'gq~P#/sOr:|O!g#vO(r'pO~O[;QO!Y;PO~P#/sO!Y;PO~Og(_!R!](_!R~P!1WOa%[y!_%[y'z%[y!]%[y~P#/sO!]1TO!^)Xy~O!]5uO!^)Uq~O(T;XO~O!_1oO%i;[O~O!k;_O~O%i;dO~P&8fOP$|qR$|q[$|qj$|qr$|q!S$|q!l$|q!p$|q#R$|q#n$|q#o$|q#p$|q#q$|q#r$|q#s$|q#t$|q#u$|q#v$|q#x$|q#z$|q#{$|q$O$|q(a$|q(r$|q!]$|q!^$|q~P''VO!Q*OO'y*PO(z%POP'jaR'ja['jaj'jan'jar'ja!S'ja!l'ja!p'ja#R'ja#n'ja#o'ja#p'ja#q'ja#r'ja#s'ja#t'ja#u'ja#v'ja#x'ja#z'ja#{'ja$O'ja(a'ja(r'ja(y'ja!]'ja!^'ja~O!Q*OO'y*POP'laR'la['laj'lan'lar'la!S'la!l'la!p'la#R'la#n'la#o'la#p'la#q'la#r'la#s'la#t'la#u'la#v'la#x'la#z'la#{'la$O'la(a'la(r'la(y'la(z'la!]'la!^'la~OP%OqR%Oq[%Oqj%Oqr%Oq!S%Oq!l%Oq!p%Oq#R%Oq#n%Oq#o%Oq#p%Oq#q%Oq#r%Oq#s%Oq#t%Oq#u%Oq#v%Oq#x%Oq#z%Oq#{%Oq$O%Oq(a%Oq(r%Oq!]%Oq!^%Oq~P''VOg%e!Z!]%e!Z#`%e!Z$O%e!Z~P!1WO!Y;hO~P#/sOr;iO!g#vO(r'pO~O[;kO!Y;hO~P#/sO!]'pq!^'pq~P#BwO!]#h!Z!^#h!Z~P#BwO#k%e!ZP%e!ZR%e!Z[%e!Za%e!Zj%e!Zr%e!Z!S%e!Z!]%e!Z!l%e!Z!p%e!Z#R%e!Z#n%e!Z#o%e!Z#p%e!Z#q%e!Z#r%e!Z#s%e!Z#t%e!Z#u%e!Z#v%e!Z#x%e!Z#z%e!Z#{%e!Z'z%e!Z(a%e!Z(r%e!Z!k%e!Z!Y%e!Z'w%e!Z#`%e!Zv%e!Z!_%e!Z%i%e!Z!g%e!Z~P#/sOr;tO!g#vO(r'pO~O!Y;uO~P#/sOr;|O!g#vO(r'pO~O!Y;}O~P#/sOP%e!ZR%e!Z[%e!Zj%e!Zr%e!Z!S%e!Z!l%e!Z!p%e!Z#R%e!Z#n%e!Z#o%e!Z#p%e!Z#q%e!Z#r%e!Z#s%e!Z#t%e!Z#u%e!Z#v%e!Z#x%e!Z#z%e!Z#{%e!Z$O%e!Z(a%e!Z(r%e!Z!]%e!Z!^%e!Z~P''VOr<QO!g#vO(r'pO~Ov(fX~P1qO!Q%rO~P!)[O(U!lO~P!)[O!YfX!]fX#`fX~P%2OOP]XR]X[]Xj]Xr]X!Q]X!S]X!]]X!]fX!l]X!p]X#R]X#S]X#`]X#`fX#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X(a]X(r]X(y]X(z]X~O!gfX!k]X!kfX(rfX~P'LTOP<UOQ<UOSfOd>ROe!iOpkOr<UOskOtkOzkO|<UO!O<UO!SWO!WkO!XkO!_XO!i<XO!lZO!o<UO!p<UO!q<UO!s<YO!u<]O!x!hO$W!kO$n>PO(T)]O(VTO(YUO(aVO(o[O~O!]<iO!^$qa~Oh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O<tO!S${O!_$|O!i>WO!l$xO#j<zO$W%`O$t<vO$v<xO$y%aO(T(vO(VTO(YUO(a$uO(y$}O(z%PO~Ol)dO~P(!yOr!eX(r!eX~P#!iOr(jX(r(jX~P##[O!^]X!^fX~P'LTO!YfX!Y$zX!]fX!]$zX#`fX~P!0SO#k<^O~O!g#vO#k<^O~O#`<nO~Oj<bO~O#`=OO!](wX!^(wX~O#`<nO!](uX!^(uX~O#k=PO~Og=RO~P!1WO#k=XO~O#k=YO~Og=RO(T&ZO~O!g#vO#k=ZO~O!g#vO#k=PO~O$O=[O~P#BwO#k=]O~O#k=^O~O#k=cO~O#k=dO~O#k=eO~O#k=fO~O$O=gO~P!1WO$O=hO~P!1WOl=sO~P7eOk#S#T#U#W#X#[#i#j#u$n$t$v$y%]%^%h%i%j%q%s%v%w%y%{~(OT#o!X'|(U#ps#n#qr!Q'}$]'}(T$_(e~",
        goto: "$9Y)]PPPPPP)^PP)aP)rP+W/]PPPP6mPP7TPP=QPPP@tPA^PA^PPPA^PCfPA^PA^PA^PCjPCoPD^PIWPPPI[PPPPI[L_PPPLeMVPI[PI[PP! eI[PPPI[PI[P!#lI[P!'S!(X!(bP!)U!)Y!)U!,gPPPPPPP!-W!(XPP!-h!/YP!2iI[I[!2n!5z!:h!:h!>gPPP!>oI[PPPPPPPPP!BOP!C]PPI[!DnPI[PI[I[I[I[I[PI[!FQP!I[P!LbP!Lf!Lp!Lt!LtP!IXP!Lx!LxP#!OP#!SI[PI[#!Y#%_CjA^PA^PA^A^P#&lA^A^#)OA^#+vA^#.SA^A^#.r#1W#1W#1]#1f#1W#1qPP#1WPA^#2ZA^#6YA^A^6mPPP#:_PPP#:x#:xP#:xP#;`#:xPP#;fP#;]P#;]#;y#;]#<e#<k#<n)aP#<q)aP#<z#<z#<zP)aP)aP)aP)aPP)aP#=Q#=TP#=T)aP#=XP#=[P)aP)aP)aP)aP)aP)a)aPP#=b#=h#=s#=y#>P#>V#>]#>k#>q#>{#?R#?]#?c#?s#?y#@k#@}#AT#AZ#Ai#BO#Cs#DR#DY#Et#FS#Gt#HS#HY#H`#Hf#Hp#Hv#H|#IW#Ij#IpPPPPPPPPPPP#IvPPPPPPP#Jk#Mx$ b$ i$ qPPP$']P$'f$*_$0x$0{$1O$1}$2Q$2X$2aP$2g$2jP$3W$3[$4S$5b$5g$5}PP$6S$6Y$6^$6a$6e$6i$7e$7|$8e$8i$8l$8o$8y$8|$9Q$9UR!|RoqOXst!Z#d%m&r&t&u&w,s,x2[2_Y!vQ'`-e1o5{Q%tvQ%|yQ&T|Q&j!VS'W!e-]Q'f!iS'l!r!yU*k$|*Z*oQ+o%}S+|&V&WQ,d&dQ-c'_Q-m'gQ-u'mQ0[*qQ1b,OQ1y,eR<{<Y%SdOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+],p,s,x-i-q.P.V.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3l4z6T6e6f6i6|8t9T9_S#q]<V!r)_$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SU+P%]<s<tQ+t&PQ,f&gQ,m&oQ0x+gQ0}+iQ1Y+uQ2R,kQ3`.gQ5`0|Q5f1TQ6[1zQ7Y3dQ8`5gR9e7['QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>S!S!nQ!r!v!y!z$|'W'_'`'l'm'n*k*o*q*r-]-c-e-u0[0_1o5{5}%[$ti#v$b$c$d$x${%O%Q%^%_%c)y*R*T*V*Y*a*g*w*x+f+i,S,V.f/P/d/m/x/y/{0`0b0i0j0o1f1i1q3c4^4_4j4o5Q5[5_6S7W7v8Q8V8[8q9b9p9y:P:`:r;Q;[;d;k<l<m<o<p<q<r<u<v<w<x<y<z=S=T=U=V=X=Y=]=^=_=`=a=b=c=d=g=h>P>X>Y>]>^Q&X|Q'U!eS'[%i-`Q+t&PQ,P&WQ,f&gQ0n+SQ1Y+uQ1_+{Q2Q,jQ2R,kQ5f1TQ5o1aQ6[1zQ6_1|Q6`2PQ8`5gQ8c5lQ8|6bQ:X8dQ:f8yQ;V:YR<}*ZrnOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_R,h&k&z^OPXYstuvwz!Z!`!g!j!o#S#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'b'r(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>R>S[#]WZ#W#Z'X(T!b%jm#h#i#l$x%e%h(^(h(i(j*Y*^*b+Z+[+^,o-V.T.Z.[.]._/m/p2d3[3]4a6r7TQ%wxQ%{yW&Q|&V&W,OQ&_!TQ'c!hQ'e!iQ(q#sS+n%|%}Q+r&PQ,_&bQ,c&dS-l'f'gQ.i(rQ1R+oQ1X+uQ1Z+vQ1^+zQ1t,`S1x,d,eQ2|-mQ5e1TQ5i1WQ5n1`Q6Z1yQ8_5gQ8b5kQ8f5pQ:T8^R;T:U!U$zi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y!^%yy!i!u%{%|%}'V'e'f'g'k'u*j+n+o-Y-l-m-t0R0U1R2u2|3T4r4s4v7}9{Q+h%wQ,T&[Q,W&]Q,b&dQ.h(qQ1s,_U1w,c,d,eQ3e.iQ6U1tS6Y1x1yQ8x6Z#f>T#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^o>U<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=hW%Ti%V*y>PS&[!Q&iQ&]!RQ&^!SU*}%[%d=sR,R&Y%]%Si#v$b$c$d$x${%O%Q%^%_%c)y*R*T*V*Y*a*g*w*x+f+i,S,V.f/P/d/m/x/y/{0`0b0i0j0o1f1i1q3c4^4_4j4o5Q5[5_6S7W7v8Q8V8[8q9b9p9y:P:`:r;Q;[;d;k<l<m<o<p<q<r<u<v<w<x<y<z=S=T=U=V=X=Y=]=^=_=`=a=b=c=d=g=h>P>X>Y>]>^T)z$u){V+P%]<s<tW'[!e%i*Z-`S(}#y#zQ+c%rQ+y&SS.b(m(nQ1j,XQ5T0kR8i5u'QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>S$i$^c#Y#e%q%s%u(S(Y(t(y)R)S)T)U)V)W)X)Y)Z)[)^)`)b)g)q+d+x-Z-x-}.S.U.s.v.z.|.}/O/b0p2k2n3O3V3k3p3q3r3s3t3u3v3w3x3y3z3{3|4P4Q4X5X5c6u6{7Q7a7b7k7l8k9X9]9g9m9n:o;W;`<W=vT#TV#U'RkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SQ'Y!eR2q-]!W!nQ!e!r!v!y!z$|'W'_'`'l'm'n*Z*k*o*q*r-]-c-e-u0[0_1o5{5}R1l,ZnqOXst!Z#d%m&r&t&u&w,s,x2[2_Q&y!^Q'v!xS(s#u<^Q+l%zQ,]&_Q,^&aQ-j'dQ-w'oS.r(x=PS0q+X=ZQ1P+mQ1n,[Q2c,zQ2e,{Q2m-WQ2z-kQ2}-oS5Y0r=eQ5a1QS5d1S=fQ6t2oQ6x2{Q6}3SQ8]5bQ9Y6vQ9Z6yQ9^7OR:l9V$d$]c#Y#e%s%u(S(Y(t(y)R)S)T)U)V)W)X)Y)Z)[)^)`)b)g)q+d+x-Z-x-}.S.U.s.v.z.}/O/b0p2k2n3O3V3k3p3q3r3s3t3u3v3w3x3y3z3{3|4P4Q4X5X5c6u6{7Q7a7b7k7l8k9X9]9g9m9n:o;W;`<W=vS(o#p'iQ)P#zS+b%q.|S.c(n(pR3^.d'QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SS#q]<VQ&t!XQ&u!YQ&w![Q&x!]R2Z,vQ'a!hQ+e%wQ-h'cS.e(q+hQ2x-gW3b.h.i0w0yQ6w2yW7U3_3a3e5^U9a7V7X7ZU:q9c9d9fS;b:p:sQ;p;cR;x;qU!wQ'`-eT5y1o5{!Q_OXZ`st!V!Z#d#h%e%m&i&k&r&t&u&w(j,s,x.[2[2_]!pQ!r'`-e1o5{T#q]<V%^{OPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_S(}#y#zS.b(m(n!s=l$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SU$fd)_,mS(p#p'iU*v%R(w4OU0m+O.n7gQ5^0xQ7V3`Q9d7YR:s9em!tQ!r!v!y!z'`'l'm'n-e-u1o5{5}Q't!uS(f#g2US-s'k'wQ/s*]Q0R*jQ3U-vQ4f/tQ4r0TQ4s0UQ4x0^Q7r4`S7}4t4vS8R4y4{Q9r7sQ9v7yQ9{8OQ:Q8TS:{9w9xS;g:|;PS;s;h;iS;{;t;uS<P;|;}R<S<QQ#wbQ's!uS(e#g2US(g#m+WQ+Y%fQ+j%xQ+p&OU-r'k't'wQ.W(fU/r*]*`/wQ0S*jQ0V*lQ1O+kQ1u,aS3R-s-vQ3Z.`S4e/s/tQ4n0PS4q0R0^Q4u0WQ6W1vQ7P3US7q4`4bQ7u4fU7|4r4x4{Q8P4wQ8v6XS9q7r7sQ9u7yQ9}8RQ:O8SQ:c8wQ:y9rS:z9v9xQ;S:QQ;^:dS;f:{;PS;r;g;hS;z;s;uS<O;{;}Q<R<PQ<T<SQ=o=jQ={=tR=|=uV!wQ'`-e%^aOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_S#wz!j!r=i$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SR=o>R%^bOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_Q%fj!^%xy!i!u%{%|%}'V'e'f'g'k'u*j+n+o-Y-l-m-t0R0U1R2u2|3T4r4s4v7}9{S&Oz!jQ+k%yQ,a&dW1v,b,c,d,eU6X1w1x1yS8w6Y6ZQ:d8x!r=j$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SQ=t>QR=u>R%QeOPXYstuvw!Z!`!g!o#S#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&r&t&u&w&{'T'b'r(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_Y#bWZ#W#Z(T!b%jm#h#i#l$x%e%h(^(h(i(j*Y*^*b+Z+[+^,o-V.T.Z.[.]._/m/p2d3[3]4a6r7TQ,n&o!p=k$Z$n)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SR=n'XU']!e%i*ZR2s-`%SdOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+],p,s,x-i-q.P.V.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3l4z6T6e6f6i6|8t9T9_!r)_$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SQ,m&oQ0x+gQ3`.gQ7Y3dR9e7[!b$Tc#Y%q(S(Y(t(y)Z)[)`)g+x-x-}.S.U.s.v/b0p3O3V3k3{5X5c6{7Q7a9]:o<W!P<d)^)q-Z.|2k2n3p3y3z4P4X6u7b7k7l8k9X9g9m9n;W;`=v!f$Vc#Y%q(S(Y(t(y)W)X)Z)[)`)g+x-x-}.S.U.s.v/b0p3O3V3k3{5X5c6{7Q7a9]:o<W!T<f)^)q-Z.|2k2n3p3v3w3y3z4P4X6u7b7k7l8k9X9g9m9n;W;`=v!^$Zc#Y%q(S(Y(t(y)`)g+x-x-}.S.U.s.v/b0p3O3V3k3{5X5c6{7Q7a9]:o<WQ4_/kz>S)^)q-Z.|2k2n3p4P4X6u7b7k7l8k9X9g9m9n;W;`=vQ>X>ZR>Y>['QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SS$oh$pR4U/U'XgOPWXYZhstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n$p%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/U/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>ST$kf$qQ$ifS)j$l)nR)v$qT$jf$qT)l$l)n'XhOPWXYZhstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n$p%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/U/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>ST$oh$pQ$rhR)u$p%^jOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_!s>Q$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>S#glOPXZst!Z!`!o#S#d#o#{$n%m&k&n&o&r&t&u&w&{'T'b)O)s*i+]+g,p,s,x-i.g/V/n0]0l1r2S2T2V2X2[2_2a3d4T4z6T6e6f6i7[8t9T!U%Ri$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y#f(w#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^Q+T%aQ/c*Oo4O<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=h!U$yi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>YQ*c$zU*l$|*Z*oQ+U%bQ0W*m#f=q#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^n=r<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=hQ=w>TQ=x>UQ=y>VR=z>W!U%Ri$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y#f(w#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^o4O<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=hnoOXst!Z#d%m&r&t&u&w,s,x2[2_S*f${*YQ-R'OQ-S'QR4i/y%[%Si#v$b$c$d$x${%O%Q%^%_%c)y*R*T*V*Y*a*g*w*x+f+i,S,V.f/P/d/m/x/y/{0`0b0i0j0o1f1i1q3c4^4_4j4o5Q5[5_6S7W7v8Q8V8[8q9b9p9y:P:`:r;Q;[;d;k<l<m<o<p<q<r<u<v<w<x<y<z=S=T=U=V=X=Y=]=^=_=`=a=b=c=d=g=h>P>X>Y>]>^Q,U&]Q1h,WQ5s1gR8h5tV*n$|*Z*oU*n$|*Z*oT5z1o5{S0P*i/nQ4w0]T8S4z:]Q+j%xQ0V*lQ1O+kQ1u,aQ6W1vQ8v6XQ:c8wR;^:d!U%Oi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Yx*R$v)e*S*u+V/v0d0e4R4g5R5S5W7p8U:R:x=p=}>OS0`*t0a#f<o#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^n<p<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=h!d=S(u)c*[*e.j.m.q/_/k/|0v1e3h4[4h4l5r7]7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[`=T3}7c7f7j9h:t:w;yS=_.l3iT=`7e9k!U%Qi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y|*T$v)e*U*t+V/g/v0d0e4R4g4|5R5S5W7p8U:R:x=p=}>OS0b*u0c#f<q#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^n<r<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=h!h=U(u)c*[*e.k.l.q/_/k/|0v1e3f3h4[4h4l5r7]7^7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[d=V3}7d7e7j9h9i:t:u:w;yS=a.m3jT=b7f9lrnOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_Q&f!UR,p&ornOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_R&f!UQ,Y&^R1d,RsnOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_Q1p,_S6R1s1tU8p6P6Q6US:_8r8sS;Y:^:aQ;m;ZR;w;nQ&m!VR,i&iR6_1|R:f8yW&Q|&V&W,OR1Z+vQ&r!WR,s&sR,y&xT2],x2_R,}&yQ,|&yR2f,}Q'y!{R-y'ySsOtQ#dXT%ps#dQ#OTR'{#OQ#RUR'}#RQ){$uR/`){Q#UVR(Q#UQ#XWU(W#X(X.QQ(X#YR.Q(YQ-^'YR2r-^Q.u(yS3m.u3nR3n.vQ-e'`R2v-eY!rQ'`-e1o5{R'j!rQ/Q)eR4S/QU#_W%h*YU(_#_(`.RQ(`#`R.R(ZQ-a']R2t-at`OXst!V!Z#d%m&i&k&r&t&u&w,s,x2[2_S#hZ%eU#r`#h.[R.[(jQ(k#jQ.X(gW.a(k.X3X7RQ3X.YR7R3YQ)n$lR/W)nQ$phR)t$pQ$`cU)a$`-|<jQ-|<WR<j)qQ/q*]W4c/q4d7t9sU4d/r/s/tS7t4e4fR9s7u$e*Q$v(u)c)e*[*e*t*u+Q+R+V.l.m.o.p.q/_/g/i/k/v/|0d0e0v1e3f3g3h3}4R4[4g4h4l4|5O5R5S5W5r7]7^7_7`7e7f7h7i7j7p7w7z8U8X8Z9h9i9j9t9|:R:S:t:u:v:w:x:};R;e;j;v;y=p=}>O>Z>[Q/z*eU4k/z4m7xQ4m/|R7x4lS*o$|*ZR0Y*ox*S$v)e*t*u+V/v0d0e4R4g5R5S5W7p8U:R:x=p=}>O!d.j(u)c*[*e.l.m.q/_/k/|0v1e3h4[4h4l5r7]7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[U/h*S.j7ca7c3}7e7f7j9h:t:w;yQ0a*tQ3i.lU4}0a3i9kR9k7e|*U$v)e*t*u+V/g/v0d0e4R4g4|5R5S5W7p8U:R:x=p=}>O!h.k(u)c*[*e.l.m.q/_/k/|0v1e3f3h4[4h4l5r7]7^7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[U/j*U.k7de7d3}7e7f7j9h9i:t:u:w;yQ0c*uQ3j.mU5P0c3j9lR9l7fQ*z%UR0g*zQ5]0vR8Y5]Q+_%kR0u+_Q5v1jS8j5v:[R:[8kQ,[&_R1m,[Q5{1oR8m5{Q1{,fS6]1{8zR8z6_Q1U+rW5h1U5j8a:VQ5j1XQ8a5iR:V8bQ+w&QR1[+wQ2_,xR6m2_YrOXst#dQ&v!ZQ+a%mQ,r&rQ,t&tQ,u&uQ,w&wQ2Y,sS2],x2_R6l2[Q%opQ&z!_Q&}!aQ'P!bQ'R!cQ'q!uQ+`%lQ+l%zQ,Q&XQ,h&mQ-P&|W-p'k's't'wQ-w'oQ0X*nQ1P+mQ1c,PS2O,i,lQ2g-OQ2h-RQ2i-SQ2}-oW3P-r-s-v-xQ5a1QQ5m1_Q5q1eQ6V1uQ6a2QQ6k2ZU6z3O3R3UQ6}3SQ8]5bQ8e5oQ8g5rQ8l5zQ8u6WQ8{6`S9[6{7PQ9^7OQ:W8cQ:b8vQ:g8|Q:n9]Q;U:XQ;]:cQ;a:oQ;l;VR;o;^Q%zyQ'd!iQ'o!uU+m%{%|%}Q-W'VU-k'e'f'gS-o'k'uQ0Q*jS1Q+n+oQ2o-YS2{-l-mQ3S-tS4p0R0UQ5b1RQ6v2uQ6y2|Q7O3TU7{4r4s4vQ9z7}R;O9{S$wi>PR*{%VU%Ui%V>PR0f*yQ$viS(u#v+iS)c$b$cQ)e$dQ*[$xS*e${*YQ*t%OQ*u%QQ+Q%^Q+R%_Q+V%cQ.l<oQ.m<qQ.o<uQ.p<wQ.q<yQ/_)yQ/g*RQ/i*TQ/k*VQ/v*aS/|*g/mQ0d*wQ0e*xl0v+f,V.f1i1q3c6S7W8q9b:`:r;[;dQ1e,SQ3f=SQ3g=UQ3h=XS3}<l<mQ4R/PS4[/d4^Q4g/xQ4h/yQ4l/{Q4|0`Q5O0bQ5R0iQ5S0jQ5W0oQ5r1fQ7]=]Q7^=_Q7_=aQ7`=cQ7e<pQ7f<rQ7h<vQ7i<xQ7j<zQ7p4_Q7w4jQ7z4oQ8U5QQ8X5[Q8Z5_Q9h=YQ9i=TQ9j=VQ9t7vQ9|8QQ:R8VQ:S8[Q:t=^Q:u=`Q:v=bQ:w=dQ:x9pQ:}9yQ;R:PQ;e=gQ;j;QQ;v;kQ;y=hQ=p>PQ=}>XQ>O>YQ>Z>]R>[>^Q+O%]Q.n<sR7g<tnpOXst!Z#d%m&r&t&u&w,s,x2[2_Q!fPS#fZ#oQ&|!`W'h!o*i0]4zQ(P#SQ)Q#{Q)r$nS,l&k&nQ,q&oQ-O&{S-T'T/nQ-g'bQ.x)OQ/[)sQ0s+]Q0y+gQ2W,pQ2y-iQ3a.gQ4W/VQ5U0lQ6Q1rQ6c2SQ6d2TQ6h2VQ6j2XQ6o2aQ7Z3dQ7m4TQ8s6TQ9P6eQ9Q6fQ9S6iQ9f7[Q:a8tR:k9T#[cOPXZst!Z!`!o#d#o#{%m&k&n&o&r&t&u&w&{'T'b)O*i+]+g,p,s,x-i.g/n0]0l1r2S2T2V2X2[2_2a3d4z6T6e6f6i7[8t9TQ#YWQ#eYQ%quQ%svS%uw!gS(S#W(VQ(Y#ZQ(t#uQ(y#xQ)R$OQ)S$PQ)T$QQ)U$RQ)V$SQ)W$TQ)X$UQ)Y$VQ)Z$WQ)[$XQ)^$ZQ)`$_Q)b$aQ)g$eW)q$n)s/V4TQ+d%tQ+x&RS-Z'X2pQ-x'rS-}(T.PQ.S(]Q.U(dQ.s(xQ.v(zQ.z<UQ.|<XQ.}<YQ/O<]Q/b)}Q0p+XQ2k-UQ2n-XQ3O-qQ3V.VQ3k.tQ3p<^Q3q<_Q3r<`Q3s<aQ3t<bQ3u<cQ3v<dQ3w<eQ3x<fQ3y<gQ3z<hQ3{.{Q3|<kQ4P<nQ4Q<{Q4X<iQ5X0rQ5c1SQ6u=OQ6{3QQ7Q3WQ7a3lQ7b=PQ7k=RQ7l=ZQ8k5wQ9X6sQ9]6|Q9g=[Q9m=eQ9n=fQ:o9_Q;W:ZQ;`:mQ<W#SR=v>SR#[WR'Z!el!tQ!r!v!y!z'`'l'm'n-e-u1o5{5}S'V!e-]U*j$|*Z*oS-Y'W'_S0U*k*qQ0^*rQ2u-cQ4v0[R4{0_R({#xQ!fQT-d'`-e]!qQ!r'`-e1o5{Q#p]R'i<VR)f$dY!uQ'`-e1o5{Q'k!rS'u!v!yS'w!z5}S-t'l'mQ-v'nR3T-uT#kZ%eS#jZ%eS%km,oU(g#h#i#lS.Y(h(iQ.^(jQ0t+^Q3Y.ZU3Z.[.]._S7S3[3]R9`7Td#^W#W#Z%h(T(^*Y+Z.T/mr#gZm#h#i#l%e(h(i(j+^.Z.[.]._3[3]7TS*]$x*bQ/t*^Q2U,oQ2l-VQ4`/pQ6q2dQ7s4aQ9W6rT=m'X+[V#aW%h*YU#`W%h*YS(U#W(^U(Z#Z+Z/mS-['X+[T.O(T.TV'^!e%i*ZQ$lfR)x$qT)m$l)nR4V/UT*_$x*bT*h${*YQ0w+fQ1g,VQ3_.fQ5t1iQ6P1qQ7X3cQ8r6SQ9c7WQ:^8qQ:p9bQ;Z:`Q;c:rQ;n;[R;q;dnqOXst!Z#d%m&r&t&u&w,s,x2[2_Q&l!VR,h&itmOXst!U!V!Z#d%m&i&r&t&u&w,s,x2[2_R,o&oT%lm,oR1k,XR,g&gQ&U|S+}&V&WR1^,OR+s&PT&p!W&sT&q!W&sT2^,x2_",
        nodeNames: "\u26a0 ArithOp ArithOp ?. JSXStartTag LineComment BlockComment Script Hashbang ExportDeclaration export Star as VariableName String Escape from ; default FunctionDeclaration async function VariableDefinition > < TypeParamList in out const TypeDefinition extends ThisType this LiteralType ArithOp Number BooleanLiteral TemplateType InterpolationEnd Interpolation InterpolationStart NullType null VoidType void TypeofType typeof MemberExpression . PropertyName [ TemplateString Escape Interpolation super RegExp ] ArrayExpression Spread , } { ObjectExpression Property async get set PropertyDefinition Block : NewTarget new NewExpression ) ( ArgList UnaryExpression delete LogicOp BitOp YieldExpression yield AwaitExpression await ParenthesizedExpression ClassExpression class ClassBody MethodDeclaration Decorator @ MemberExpression PrivatePropertyName CallExpression TypeArgList CompareOp < declare Privacy static abstract override PrivatePropertyDefinition PropertyDeclaration readonly accessor Optional TypeAnnotation Equals StaticBlock FunctionExpression ArrowFunction ParamList ParamList ArrayPattern ObjectPattern PatternProperty Privacy readonly Arrow MemberExpression BinaryExpression ArithOp ArithOp ArithOp ArithOp BitOp CompareOp instanceof satisfies CompareOp BitOp BitOp BitOp LogicOp LogicOp ConditionalExpression LogicOp LogicOp AssignmentExpression UpdateOp PostfixExpression CallExpression InstantiationExpression TaggedTemplateExpression DynamicImport import ImportMeta JSXElement JSXSelfCloseEndTag JSXSelfClosingTag JSXIdentifier JSXBuiltin JSXIdentifier JSXNamespacedName JSXMemberExpression JSXSpreadAttribute JSXAttribute JSXAttributeValue JSXEscape JSXEndTag JSXOpenTag JSXFragmentTag JSXText JSXEscape JSXStartCloseTag JSXCloseTag PrefixCast < ArrowFunction TypeParamList SequenceExpression InstantiationExpression KeyofType keyof UniqueType unique ImportType InferredType infer TypeName ParenthesizedType FunctionSignature ParamList NewSignature IndexedType TupleType Label ArrayType ReadonlyType ObjectType MethodType PropertyType IndexSignature PropertyDefinition CallSignature TypePredicate asserts is NewSignature new UnionType LogicOp IntersectionType LogicOp ConditionalType ParameterizedType ClassDeclaration abstract implements type VariableDeclaration let var using TypeAliasDeclaration InterfaceDeclaration interface EnumDeclaration enum EnumBody NamespaceDeclaration namespace module AmbientDeclaration declare GlobalDeclaration global ClassDeclaration ClassBody AmbientFunctionDeclaration ExportGroup VariableName VariableName ImportDeclaration defer ImportGroup ForStatement for ForSpec ForInSpec ForOfSpec of WhileStatement while WithStatement with DoStatement do IfStatement if else SwitchStatement switch SwitchBody CaseLabel case DefaultLabel TryStatement try CatchClause catch FinallyClause finally ReturnStatement return ThrowStatement throw BreakStatement break ContinueStatement continue DebuggerStatement debugger LabeledStatement ExpressionStatement SingleExpression SingleClassItem",
        maxTerm: 380,
        context: np,
        nodeProps: [
          ["isolate", -8, 5, 6, 14, 37, 39, 51, 53, 55, ""],
          ["group", -26, 9, 17, 19, 68, 207, 211, 215, 216, 218, 221, 224, 234, 237, 243, 245, 247, 249, 252, 258, 264, 266, 268, 270, 272, 274, 275, "Statement", -34, 13, 14, 32, 35, 36, 42, 51, 54, 55, 57, 62, 70, 72, 76, 80, 82, 84, 85, 110, 111, 120, 121, 136, 139, 141, 142, 143, 144, 145, 147, 148, 167, 169, 171, "Expression", -23, 31, 33, 37, 41, 43, 45, 173, 175, 177, 178, 180, 181, 182, 184, 185, 186, 188, 189, 190, 201, 203, 205, 206, "Type", -3, 88, 103, 109, "ClassItem"],
          ["openedBy", 23, "<", 38, "InterpolationStart", 56, "[", 60, "{", 73, "(", 160, "JSXStartCloseTag"],
          ["closedBy", -2, 24, 168, ">", 40, "InterpolationEnd", 50, "]", 61, "}", 74, ")", 165, "JSXEndTag"]
        ],
        propSources: [Pp],
        skippedNodes: [0, 5, 6, 278],
        repeatNodeCount: 37,
        tokenData: "$Fq07[R!bOX%ZXY+gYZ-yZ[+g[]%Z]^.c^p%Zpq+gqr/mrs3cst:_tuEruvJSvwLkwx! Yxy!'iyz!(sz{!)}{|!,q|}!.O}!O!,q!O!P!/Y!P!Q!9j!Q!R#:O!R![#<_![!]#I_!]!^#Jk!^!_#Ku!_!`$![!`!a$$v!a!b$*T!b!c$,r!c!}Er!}#O$-|#O#P$/W#P#Q$4o#Q#R$5y#R#SEr#S#T$7W#T#o$8b#o#p$<r#p#q$=h#q#r$>x#r#s$@U#s$f%Z$f$g+g$g#BYEr#BY#BZ$A`#BZ$ISEr$IS$I_$A`$I_$I|Er$I|$I}$Dk$I}$JO$Dk$JO$JTEr$JT$JU$A`$JU$KVEr$KV$KW$A`$KW&FUEr&FU&FV$A`&FV;'SEr;'S;=`I|<%l?HTEr?HT?HU$A`?HUOEr(n%d_$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z&j&hT$i&jO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c&j&zP;=`<%l&c'|'U]$i&j(Z!bOY&}YZ&cZw&}wx&cx!^&}!^!_'}!_#O&}#O#P&c#P#o&}#o#p'}#p;'S&};'S;=`(l<%lO&}!b(SU(Z!bOY'}Zw'}x#O'}#P;'S'};'S;=`(f<%lO'}!b(iP;=`<%l'}'|(oP;=`<%l&}'[(y]$i&j(WpOY(rYZ&cZr(rrs&cs!^(r!^!_)r!_#O(r#O#P&c#P#o(r#o#p)r#p;'S(r;'S;=`*a<%lO(rp)wU(WpOY)rZr)rs#O)r#P;'S)r;'S;=`*Z<%lO)rp*^P;=`<%l)r'[*dP;=`<%l(r#S*nX(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g#S+^P;=`<%l*g(n+dP;=`<%l%Z07[+rq$i&j(Wp(Z!b'|0/lOX%ZXY+gYZ&cZ[+g[p%Zpq+gqr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p$f%Z$f$g+g$g#BY%Z#BY#BZ+g#BZ$IS%Z$IS$I_+g$I_$JT%Z$JT$JU+g$JU$KV%Z$KV$KW+g$KW&FU%Z&FU&FV+g&FV;'S%Z;'S;=`+a<%l?HT%Z?HT?HU+g?HUO%Z07[.ST(X#S$i&j'}0/lO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c07[.n_$i&j(Wp(Z!b'}0/lOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z)3p/x`$i&j!p),Q(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`0z!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW1V`#v(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`2X!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW2d_#v(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'At3l_(V':f$i&j(Z!bOY4kYZ5qZr4krs7nsw4kwx5qx!^4k!^!_8p!_#O4k#O#P5q#P#o4k#o#p8p#p;'S4k;'S;=`:X<%lO4k(^4r_$i&j(Z!bOY4kYZ5qZr4krs7nsw4kwx5qx!^4k!^!_8p!_#O4k#O#P5q#P#o4k#o#p8p#p;'S4k;'S;=`:X<%lO4k&z5vX$i&jOr5qrs6cs!^5q!^!_6y!_#o5q#o#p6y#p;'S5q;'S;=`7h<%lO5q&z6jT$d`$i&jO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c`6|TOr6yrs7]s;'S6y;'S;=`7b<%lO6y`7bO$d``7eP;=`<%l6y&z7kP;=`<%l5q(^7w]$d`$i&j(Z!bOY&}YZ&cZw&}wx&cx!^&}!^!_'}!_#O&}#O#P&c#P#o&}#o#p'}#p;'S&};'S;=`(l<%lO&}!r8uZ(Z!bOY8pYZ6yZr8prs9hsw8pwx6yx#O8p#O#P6y#P;'S8p;'S;=`:R<%lO8p!r9oU$d`(Z!bOY'}Zw'}x#O'}#P;'S'};'S;=`(f<%lO'}!r:UP;=`<%l8p(^:[P;=`<%l4k%9[:hh$i&j(Wp(Z!bOY%ZYZ&cZq%Zqr<Srs&}st%ZtuCruw%Zwx(rx!^%Z!^!_*g!_!c%Z!c!}Cr!}#O%Z#O#P&c#P#R%Z#R#SCr#S#T%Z#T#oCr#o#p*g#p$g%Z$g;'SCr;'S;=`El<%lOCr(r<__WS$i&j(Wp(Z!bOY<SYZ&cZr<Srs=^sw<Swx@nx!^<S!^!_Bm!_#O<S#O#P>`#P#o<S#o#pBm#p;'S<S;'S;=`Cl<%lO<S(Q=g]WS$i&j(Z!bOY=^YZ&cZw=^wx>`x!^=^!^!_?q!_#O=^#O#P>`#P#o=^#o#p?q#p;'S=^;'S;=`@h<%lO=^&n>gXWS$i&jOY>`YZ&cZ!^>`!^!_?S!_#o>`#o#p?S#p;'S>`;'S;=`?k<%lO>`S?XSWSOY?SZ;'S?S;'S;=`?e<%lO?SS?hP;=`<%l?S&n?nP;=`<%l>`!f?xWWS(Z!bOY?qZw?qwx?Sx#O?q#O#P?S#P;'S?q;'S;=`@b<%lO?q!f@eP;=`<%l?q(Q@kP;=`<%l=^'`@w]WS$i&j(WpOY@nYZ&cZr@nrs>`s!^@n!^!_Ap!_#O@n#O#P>`#P#o@n#o#pAp#p;'S@n;'S;=`Bg<%lO@ntAwWWS(WpOYApZrAprs?Ss#OAp#O#P?S#P;'SAp;'S;=`Ba<%lOAptBdP;=`<%lAp'`BjP;=`<%l@n#WBvYWS(Wp(Z!bOYBmZrBmrs?qswBmwxApx#OBm#O#P?S#P;'SBm;'S;=`Cf<%lOBm#WCiP;=`<%lBm(rCoP;=`<%l<S%9[C}i$i&j(o%1l(Wp(Z!bOY%ZYZ&cZr%Zrs&}st%ZtuCruw%Zwx(rx!Q%Z!Q![Cr![!^%Z!^!_*g!_!c%Z!c!}Cr!}#O%Z#O#P&c#P#R%Z#R#SCr#S#T%Z#T#oCr#o#p*g#p$g%Z$g;'SCr;'S;=`El<%lOCr%9[EoP;=`<%lCr07[FRk$i&j(Wp(Z!b$]#t(T,2j(e$I[OY%ZYZ&cZr%Zrs&}st%ZtuEruw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Er![!^%Z!^!_*g!_!c%Z!c!}Er!}#O%Z#O#P&c#P#R%Z#R#SEr#S#T%Z#T#oEr#o#p*g#p$g%Z$g;'SEr;'S;=`I|<%lOEr+dHRk$i&j(Wp(Z!b$]#tOY%ZYZ&cZr%Zrs&}st%ZtuGvuw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Gv![!^%Z!^!_*g!_!c%Z!c!}Gv!}#O%Z#O#P&c#P#R%Z#R#SGv#S#T%Z#T#oGv#o#p*g#p$g%Z$g;'SGv;'S;=`Iv<%lOGv+dIyP;=`<%lGv07[JPP;=`<%lEr(KWJ_`$i&j(Wp(Z!b#p(ChOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KWKl_$i&j$Q(Ch(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z,#xLva(z+JY$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sv%ZvwM{wx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KWNW`$i&j#z(Ch(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'At! c_(Y';W$i&j(WpOY!!bYZ!#hZr!!brs!#hsw!!bwx!$xx!^!!b!^!_!%z!_#O!!b#O#P!#h#P#o!!b#o#p!%z#p;'S!!b;'S;=`!'c<%lO!!b'l!!i_$i&j(WpOY!!bYZ!#hZr!!brs!#hsw!!bwx!$xx!^!!b!^!_!%z!_#O!!b#O#P!#h#P#o!!b#o#p!%z#p;'S!!b;'S;=`!'c<%lO!!b&z!#mX$i&jOw!#hwx6cx!^!#h!^!_!$Y!_#o!#h#o#p!$Y#p;'S!#h;'S;=`!$r<%lO!#h`!$]TOw!$Ywx7]x;'S!$Y;'S;=`!$l<%lO!$Y`!$oP;=`<%l!$Y&z!$uP;=`<%l!#h'l!%R]$d`$i&j(WpOY(rYZ&cZr(rrs&cs!^(r!^!_)r!_#O(r#O#P&c#P#o(r#o#p)r#p;'S(r;'S;=`*a<%lO(r!Q!&PZ(WpOY!%zYZ!$YZr!%zrs!$Ysw!%zwx!&rx#O!%z#O#P!$Y#P;'S!%z;'S;=`!']<%lO!%z!Q!&yU$d`(WpOY)rZr)rs#O)r#P;'S)r;'S;=`*Z<%lO)r!Q!'`P;=`<%l!%z'l!'fP;=`<%l!!b/5|!'t_!l/.^$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z#&U!)O_!k!Lf$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z-!n!*[b$i&j(Wp(Z!b(U%&f#q(ChOY%ZYZ&cZr%Zrs&}sw%Zwx(rxz%Zz{!+d{!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW!+o`$i&j(Wp(Z!b#n(ChOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z+;x!,|`$i&j(Wp(Z!br+4YOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z,$U!.Z_!]+Jf$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[!/ec$i&j(Wp(Z!b!Q.2^OY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!0p!P!Q%Z!Q![!3Y![!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z#%|!0ya$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!2O!P!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z#%|!2Z_![!L^$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!3eg$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![!3Y![!^%Z!^!_*g!_!g%Z!g!h!4|!h#O%Z#O#P&c#P#R%Z#R#S!3Y#S#X%Z#X#Y!4|#Y#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!5Vg$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx{%Z{|!6n|}%Z}!O!6n!O!Q%Z!Q![!8S![!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S!8S#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!6wc$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![!8S![!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S!8S#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!8_c$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![!8S![!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S!8S#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[!9uf$i&j(Wp(Z!b#o(ChOY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcxz!;Zz{#-}{!P!;Z!P!Q#/d!Q!^!;Z!^!_#(i!_!`#7S!`!a#8i!a!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z?O!;fb$i&j(Wp(Z!b!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z>^!<w`$i&j(Z!b!X7`OY!<nYZ&cZw!<nwx!=yx!P!<n!P!Q!Eq!Q!^!<n!^!_!Gr!_!}!<n!}#O!KS#O#P!Dy#P#o!<n#o#p!Gr#p;'S!<n;'S;=`!L]<%lO!<n<z!>Q^$i&j!X7`OY!=yYZ&cZ!P!=y!P!Q!>|!Q!^!=y!^!_!@c!_!}!=y!}#O!CW#O#P!Dy#P#o!=y#o#p!@c#p;'S!=y;'S;=`!Ek<%lO!=y<z!?Td$i&j!X7`O!^&c!_#W&c#W#X!>|#X#Z&c#Z#[!>|#[#]&c#]#^!>|#^#a&c#a#b!>|#b#g&c#g#h!>|#h#i&c#i#j!>|#j#k!>|#k#m&c#m#n!>|#n#o&c#p;'S&c;'S;=`&w<%lO&c7`!@hX!X7`OY!@cZ!P!@c!P!Q!AT!Q!}!@c!}#O!Ar#O#P!Bq#P;'S!@c;'S;=`!CQ<%lO!@c7`!AYW!X7`#W#X!AT#Z#[!AT#]#^!AT#a#b!AT#g#h!AT#i#j!AT#j#k!AT#m#n!AT7`!AuVOY!ArZ#O!Ar#O#P!B[#P#Q!@c#Q;'S!Ar;'S;=`!Bk<%lO!Ar7`!B_SOY!ArZ;'S!Ar;'S;=`!Bk<%lO!Ar7`!BnP;=`<%l!Ar7`!BtSOY!@cZ;'S!@c;'S;=`!CQ<%lO!@c7`!CTP;=`<%l!@c<z!C][$i&jOY!CWYZ&cZ!^!CW!^!_!Ar!_#O!CW#O#P!DR#P#Q!=y#Q#o!CW#o#p!Ar#p;'S!CW;'S;=`!Ds<%lO!CW<z!DWX$i&jOY!CWYZ&cZ!^!CW!^!_!Ar!_#o!CW#o#p!Ar#p;'S!CW;'S;=`!Ds<%lO!CW<z!DvP;=`<%l!CW<z!EOX$i&jOY!=yYZ&cZ!^!=y!^!_!@c!_#o!=y#o#p!@c#p;'S!=y;'S;=`!Ek<%lO!=y<z!EnP;=`<%l!=y>^!Ezl$i&j(Z!b!X7`OY&}YZ&cZw&}wx&cx!^&}!^!_'}!_#O&}#O#P&c#P#W&}#W#X!Eq#X#Z&}#Z#[!Eq#[#]&}#]#^!Eq#^#a&}#a#b!Eq#b#g&}#g#h!Eq#h#i&}#i#j!Eq#j#k!Eq#k#m&}#m#n!Eq#n#o&}#o#p'}#p;'S&};'S;=`(l<%lO&}8r!GyZ(Z!b!X7`OY!GrZw!Grwx!@cx!P!Gr!P!Q!Hl!Q!}!Gr!}#O!JU#O#P!Bq#P;'S!Gr;'S;=`!J|<%lO!Gr8r!Hse(Z!b!X7`OY'}Zw'}x#O'}#P#W'}#W#X!Hl#X#Z'}#Z#[!Hl#[#]'}#]#^!Hl#^#a'}#a#b!Hl#b#g'}#g#h!Hl#h#i'}#i#j!Hl#j#k!Hl#k#m'}#m#n!Hl#n;'S'};'S;=`(f<%lO'}8r!JZX(Z!bOY!JUZw!JUwx!Arx#O!JU#O#P!B[#P#Q!Gr#Q;'S!JU;'S;=`!Jv<%lO!JU8r!JyP;=`<%l!JU8r!KPP;=`<%l!Gr>^!KZ^$i&j(Z!bOY!KSYZ&cZw!KSwx!CWx!^!KS!^!_!JU!_#O!KS#O#P!DR#P#Q!<n#Q#o!KS#o#p!JU#p;'S!KS;'S;=`!LV<%lO!KS>^!LYP;=`<%l!KS>^!L`P;=`<%l!<n=l!Ll`$i&j(Wp!X7`OY!LcYZ&cZr!Lcrs!=ys!P!Lc!P!Q!Mn!Q!^!Lc!^!_# o!_!}!Lc!}#O#%P#O#P!Dy#P#o!Lc#o#p# o#p;'S!Lc;'S;=`#&Y<%lO!Lc=l!Mwl$i&j(Wp!X7`OY(rYZ&cZr(rrs&cs!^(r!^!_)r!_#O(r#O#P&c#P#W(r#W#X!Mn#X#Z(r#Z#[!Mn#[#](r#]#^!Mn#^#a(r#a#b!Mn#b#g(r#g#h!Mn#h#i(r#i#j!Mn#j#k!Mn#k#m(r#m#n!Mn#n#o(r#o#p)r#p;'S(r;'S;=`*a<%lO(r8Q# vZ(Wp!X7`OY# oZr# ors!@cs!P# o!P!Q#!i!Q!}# o!}#O#$R#O#P!Bq#P;'S# o;'S;=`#$y<%lO# o8Q#!pe(Wp!X7`OY)rZr)rs#O)r#P#W)r#W#X#!i#X#Z)r#Z#[#!i#[#])r#]#^#!i#^#a)r#a#b#!i#b#g)r#g#h#!i#h#i)r#i#j#!i#j#k#!i#k#m)r#m#n#!i#n;'S)r;'S;=`*Z<%lO)r8Q#$WX(WpOY#$RZr#$Rrs!Ars#O#$R#O#P!B[#P#Q# o#Q;'S#$R;'S;=`#$s<%lO#$R8Q#$vP;=`<%l#$R8Q#$|P;=`<%l# o=l#%W^$i&j(WpOY#%PYZ&cZr#%Prs!CWs!^#%P!^!_#$R!_#O#%P#O#P!DR#P#Q!Lc#Q#o#%P#o#p#$R#p;'S#%P;'S;=`#&S<%lO#%P=l#&VP;=`<%l#%P=l#&]P;=`<%l!Lc?O#&kn$i&j(Wp(Z!b!X7`OY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#W%Z#W#X#&`#X#Z%Z#Z#[#&`#[#]%Z#]#^#&`#^#a%Z#a#b#&`#b#g%Z#g#h#&`#h#i%Z#i#j#&`#j#k#&`#k#m%Z#m#n#&`#n#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z9d#(r](Wp(Z!b!X7`OY#(iZr#(irs!Grsw#(iwx# ox!P#(i!P!Q#)k!Q!}#(i!}#O#+`#O#P!Bq#P;'S#(i;'S;=`#,`<%lO#(i9d#)th(Wp(Z!b!X7`OY*gZr*grs'}sw*gwx)rx#O*g#P#W*g#W#X#)k#X#Z*g#Z#[#)k#[#]*g#]#^#)k#^#a*g#a#b#)k#b#g*g#g#h#)k#h#i*g#i#j#)k#j#k#)k#k#m*g#m#n#)k#n;'S*g;'S;=`+Z<%lO*g9d#+gZ(Wp(Z!bOY#+`Zr#+`rs!JUsw#+`wx#$Rx#O#+`#O#P!B[#P#Q#(i#Q;'S#+`;'S;=`#,Y<%lO#+`9d#,]P;=`<%l#+`9d#,cP;=`<%l#(i?O#,o`$i&j(Wp(Z!bOY#,fYZ&cZr#,frs!KSsw#,fwx#%Px!^#,f!^!_#+`!_#O#,f#O#P!DR#P#Q!;Z#Q#o#,f#o#p#+`#p;'S#,f;'S;=`#-q<%lO#,f?O#-tP;=`<%l#,f?O#-zP;=`<%l!;Z07[#.[b$i&j(Wp(Z!b(O0/l!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z07[#/o_$i&j(Wp(Z!bT0/lOY#/dYZ&cZr#/drs#0nsw#/dwx#4Ox!^#/d!^!_#5}!_#O#/d#O#P#1p#P#o#/d#o#p#5}#p;'S#/d;'S;=`#6|<%lO#/d06j#0w]$i&j(Z!bT0/lOY#0nYZ&cZw#0nwx#1px!^#0n!^!_#3R!_#O#0n#O#P#1p#P#o#0n#o#p#3R#p;'S#0n;'S;=`#3x<%lO#0n05W#1wX$i&jT0/lOY#1pYZ&cZ!^#1p!^!_#2d!_#o#1p#o#p#2d#p;'S#1p;'S;=`#2{<%lO#1p0/l#2iST0/lOY#2dZ;'S#2d;'S;=`#2u<%lO#2d0/l#2xP;=`<%l#2d05W#3OP;=`<%l#1p01O#3YW(Z!bT0/lOY#3RZw#3Rwx#2dx#O#3R#O#P#2d#P;'S#3R;'S;=`#3r<%lO#3R01O#3uP;=`<%l#3R06j#3{P;=`<%l#0n05x#4X]$i&j(WpT0/lOY#4OYZ&cZr#4Ors#1ps!^#4O!^!_#5Q!_#O#4O#O#P#1p#P#o#4O#o#p#5Q#p;'S#4O;'S;=`#5w<%lO#4O00^#5XW(WpT0/lOY#5QZr#5Qrs#2ds#O#5Q#O#P#2d#P;'S#5Q;'S;=`#5q<%lO#5Q00^#5tP;=`<%l#5Q05x#5zP;=`<%l#4O01p#6WY(Wp(Z!bT0/lOY#5}Zr#5}rs#3Rsw#5}wx#5Qx#O#5}#O#P#2d#P;'S#5};'S;=`#6v<%lO#5}01p#6yP;=`<%l#5}07[#7PP;=`<%l#/d)3h#7ab$i&j$Q(Ch(Wp(Z!b!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;ZAt#8vb$Z#t$i&j(Wp(Z!b!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z'Ad#:Zp$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!3Y!P!Q%Z!Q![#<_![!^%Z!^!_*g!_!g%Z!g!h!4|!h#O%Z#O#P&c#P#R%Z#R#S#<_#S#U%Z#U#V#?i#V#X%Z#X#Y!4|#Y#b%Z#b#c#>_#c#d#Bq#d#l%Z#l#m#Es#m#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#<jk$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!3Y!P!Q%Z!Q![#<_![!^%Z!^!_*g!_!g%Z!g!h!4|!h#O%Z#O#P&c#P#R%Z#R#S#<_#S#X%Z#X#Y!4|#Y#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#>j_$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#?rd$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!R#AQ!R!S#AQ!S!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#AQ#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#A]f$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!R#AQ!R!S#AQ!S!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#AQ#S#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#Bzc$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!Y#DV!Y!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#DV#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#Dbe$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!Y#DV!Y!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#DV#S#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#E|g$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![#Ge![!^%Z!^!_*g!_!c%Z!c!i#Ge!i#O%Z#O#P&c#P#R%Z#R#S#Ge#S#T%Z#T#Z#Ge#Z#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#Gpi$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![#Ge![!^%Z!^!_*g!_!c%Z!c!i#Ge!i#O%Z#O#P&c#P#R%Z#R#S#Ge#S#T%Z#T#Z#Ge#Z#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z*)x#Il_!g$b$i&j$O)Lv(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z)[#Jv_al$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z04f#LS^h#)`#R-<U(Wp(Z!b$n7`OY*gZr*grs'}sw*gwx)rx!P*g!P!Q#MO!Q!^*g!^!_#Mt!_!`$ f!`#O*g#P;'S*g;'S;=`+Z<%lO*g(n#MXX$k&j(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g(El#M}Z#r(Ch(Wp(Z!bOY*gZr*grs'}sw*gwx)rx!_*g!_!`#Np!`#O*g#P;'S*g;'S;=`+Z<%lO*g(El#NyX$Q(Ch(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g(El$ oX#s(Ch(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g*)x$!ga#`*!Y$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`0z!`!a$#l!a#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(K[$#w_#k(Cl$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z*)x$%Vag!*r#s(Ch$f#|$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`$&[!`!a$'f!a#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$&g_#s(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$'qa#r(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`!a$(v!a#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$)R`#r(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(Kd$*`a(r(Ct$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!a%Z!a!b$+e!b#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$+p`$i&j#{(Ch(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z%#`$,}_!|$Ip$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z04f$.X_!S0,v$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(n$/]Z$i&jO!^$0O!^!_$0f!_#i$0O#i#j$0k#j#l$0O#l#m$2^#m#o$0O#o#p$0f#p;'S$0O;'S;=`$4i<%lO$0O(n$0VT_#S$i&jO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c#S$0kO_#S(n$0p[$i&jO!Q&c!Q![$1f![!^&c!_!c&c!c!i$1f!i#T&c#T#Z$1f#Z#o&c#o#p$3|#p;'S&c;'S;=`&w<%lO&c(n$1kZ$i&jO!Q&c!Q![$2^![!^&c!_!c&c!c!i$2^!i#T&c#T#Z$2^#Z#o&c#p;'S&c;'S;=`&w<%lO&c(n$2cZ$i&jO!Q&c!Q![$3U![!^&c!_!c&c!c!i$3U!i#T&c#T#Z$3U#Z#o&c#p;'S&c;'S;=`&w<%lO&c(n$3ZZ$i&jO!Q&c!Q![$0O![!^&c!_!c&c!c!i$0O!i#T&c#T#Z$0O#Z#o&c#p;'S&c;'S;=`&w<%lO&c#S$4PR!Q![$4Y!c!i$4Y#T#Z$4Y#S$4]S!Q![$4Y!c!i$4Y#T#Z$4Y#q#r$0f(n$4lP;=`<%l$0O#1[$4z_!Y#)l$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$6U`#x(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z+;p$7c_$i&j(Wp(Z!b(a+4QOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[$8qk$i&j(Wp(Z!b(T,2j$_#t(e$I[OY%ZYZ&cZr%Zrs&}st%Ztu$8buw%Zwx(rx}%Z}!O$:f!O!Q%Z!Q![$8b![!^%Z!^!_*g!_!c%Z!c!}$8b!}#O%Z#O#P&c#P#R%Z#R#S$8b#S#T%Z#T#o$8b#o#p*g#p$g%Z$g;'S$8b;'S;=`$<l<%lO$8b+d$:qk$i&j(Wp(Z!b$_#tOY%ZYZ&cZr%Zrs&}st%Ztu$:fuw%Zwx(rx}%Z}!O$:f!O!Q%Z!Q![$:f![!^%Z!^!_*g!_!c%Z!c!}$:f!}#O%Z#O#P&c#P#R%Z#R#S$:f#S#T%Z#T#o$:f#o#p*g#p$g%Z$g;'S$:f;'S;=`$<f<%lO$:f+d$<iP;=`<%l$:f07[$<oP;=`<%l$8b#Jf$<{X!_#Hb(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g,#x$=sa(y+JY$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p#q$+e#q;'S%Z;'S;=`+a<%lO%Z)>v$?V_!^(CdvBr$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z?O$@a_!q7`$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[$Aq|$i&j(Wp(Z!b'|0/l$]#t(T,2j(e$I[OX%ZXY+gYZ&cZ[+g[p%Zpq+gqr%Zrs&}st%ZtuEruw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Er![!^%Z!^!_*g!_!c%Z!c!}Er!}#O%Z#O#P&c#P#R%Z#R#SEr#S#T%Z#T#oEr#o#p*g#p$f%Z$f$g+g$g#BYEr#BY#BZ$A`#BZ$ISEr$IS$I_$A`$I_$JTEr$JT$JU$A`$JU$KVEr$KV$KW$A`$KW&FUEr&FU&FV$A`&FV;'SEr;'S;=`I|<%l?HTEr?HT?HU$A`?HUOEr07[$D|k$i&j(Wp(Z!b'}0/l$]#t(T,2j(e$I[OY%ZYZ&cZr%Zrs&}st%ZtuEruw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Er![!^%Z!^!_*g!_!c%Z!c!}Er!}#O%Z#O#P&c#P#R%Z#R#SEr#S#T%Z#T#oEr#o#p*g#p$g%Z$g;'SEr;'S;=`I|<%lOEr",
        tokenizers: [mp, Wp, cp, wp, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, Xp, new jp("$S~RRtu[#O#Pg#S#T#|~_P#o#pb~gOx~~jVO#i!P#i#j!U#j#l!P#l#m!q#m;'S!P;'S;=`#v<%lO!P~!UO!U~~!XS!Q![!e!c!i!e#T#Z!e#o#p#Z~!hR!Q![!q!c!i!q#T#Z!q~!tR!Q![!}!c!i!}#T#Z!}~#QR!Q![!P!c!i!P#T#Z!P~#^R!Q![#g!c!i#g#T#Z#g~#jS!Q![#g!c!i#g#T#Z#g#q#r!P~#yP;=`<%l!P~$RO(c~~", 141, 340), new jp("j~RQYZXz{^~^O(Q~~aP!P!Qd~iO(R~~", 25, 323)],
        topRules: {
          Script: [0, 7],
          SingleExpression: [1, 276],
          SingleClassItem: [2, 277]
        },
        dialects: {
          jsx: 0,
          ts: 15175
        },
        dynamicPrecedences: {
          80: 1,
          82: 1,
          94: 1,
          169: 1,
          199: 1
        },
        specialized: [{
          term: 327,
          get: pp => Hp[pp] || -1
        }, {
          term: 343,
          get: pp => Yp[pp] || -1
        }, {
          term: 95,
          get: pp => xp[pp] || -1
        }],
        tokenPrec: 15201
      });
    var Ep = gp(54629),
      hp = gp(54601),
      tp = gp(54607),
      ep = gp(54599);
    const fp = [(0, ep.s)("function ${name}(${params}) {\n\t${}\n}", {
        label: "function",
        detail: "definition",
        type: "keyword"
      }), (0, ep.s)("for (let ${index} = 0; ${index} < ${bound}; ${index}++) {\n\t${}\n}", {
        label: "for",
        detail: "loop",
        type: "keyword"
      }), (0, ep.s)("for (let ${name} of ${collection}) {\n\t${}\n}", {
        label: "for",
        detail: "of loop",
        type: "keyword"
      }), (0, ep.s)("do {\n\t${}\n} while (${})", {
        label: "do",
        detail: "loop",
        type: "keyword"
      }), (0, ep.s)("while (${}) {\n\t${}\n}", {
        label: "while",
        detail: "loop",
        type: "keyword"
      }), (0, ep.s)("try {\n\t${}\n} catch (${error}) {\n\t${}\n}", {
        label: "try",
        detail: "/ catch block",
        type: "keyword"
      }), (0, ep.s)("if (${}) {\n\t${}\n}", {
        label: "if",
        detail: "block",
        type: "keyword"
      }), (0, ep.s)("if (${}) {\n\t${}\n} else {\n\t${}\n}", {
        label: "if",
        detail: "/ else block",
        type: "keyword"
      }), (0, ep.s)("class ${name} {\n\tconstructor(${params}) {\n\t\t${}\n\t}\n}", {
        label: "class",
        detail: "definition",
        type: "keyword"
      }), (0, ep.s)('import {${names}} from "${module}"\n${}', {
        label: "import",
        detail: "named",
        type: "keyword"
      }), (0, ep.s)('import ${name} from "${module}"\n${}', {
        label: "import",
        detail: "default",
        type: "keyword"
      })],
      Kp = fp.concat([(0, ep.s)("interface ${name} {\n\t${}\n}", {
        label: "interface",
        detail: "definition",
        type: "keyword"
      }), (0, ep.s)("type ${name} = ${type}", {
        label: "type",
        detail: "definition",
        type: "keyword"
      }), (0, ep.s)("enum ${name} {\n\t${}\n}", {
        label: "enum",
        detail: "definition",
        type: "keyword"
      })]),
      Np = new Zp.m,
      po = new Set(["Script", "Block", "FunctionExpression", "FunctionDeclaration", "ArrowFunction", "MethodDeclaration", "ForStatement"]);

    function oo(pp) {
      return (op, gp) => {
        let Zp = op.node.getChild("VariableDefinition");
        return Zp && gp(Zp, pp), !0
      }
    }
    const go = ["FunctionDeclaration"],
      Zo = {
        FunctionDeclaration: oo("function"),
        ClassDeclaration: oo("class"),
        ClassExpression: () => !0,
        EnumDeclaration: oo("constant"),
        TypeAliasDeclaration: oo("type"),
        NamespaceDeclaration: oo("namespace"),
        VariableDefinition(pp, op) {
          pp.matchContext(go) || op(pp, "variable")
        },
        TypeDefinition(pp, op) {
          op(pp, "type")
        },
        __proto__: null
      };

    function To(pp, op) {
      let gp = Np.get(op);
      if (gp) return gp;
      let Tp = [],
        zp = !0;

      function Op(op, gp) {
        let Zp = pp.sliceString(op.from, op.to);
        Tp.push({
          label: Zp,
          type: gp
        })
      }
      return op.cursor(Zp.e.IncludeAnonymous).iterate((op => {
        if (zp) zp = !1;
        else if (op.name) {
          let pp = Zo[op.name];
          if (pp && pp(op, Op) || po.has(op.name)) return !1
        } else if (op.to - op.from > 8192) {
          for (let gp of To(pp, op.node)) Tp.push(gp);
          return !1
        }
      })), Np.set(op, Tp), Tp
    }
    const zo = /^[\w$\xa1-\uffff][\w$\d\xa1-\uffff]*$/,
      Oo = ["TemplateString", "String", "RegExp", "LineComment", "BlockComment", "VariableDefinition", "TypeDefinition", "Label", "PropertyDefinition", "PropertyName", "PrivatePropertyDefinition", "PrivatePropertyName", "JSXText", "JSXAttributeValue", "JSXOpenTag", "JSXCloseTag", "JSXSelfClosingTag", ".", "?."];

    function Do(pp) {
      let op = (0, Ep.nb)(pp.state).resolveInner(pp.pos, -1);
      if (Oo.indexOf(op.name) > -1) return null;
      let gp = "VariableName" == op.name || op.to - op.from < 20 && zo.test(pp.state.sliceDoc(op.from, op.to));
      if (!gp && !pp.explicit) return null;
      let Zp = [];
      for (let Tp = op; Tp; Tp = Tp.parent) po.has(Tp.name) && (Zp = Zp.concat(To(pp.state.doc, Tp)));
      return {
        options: Zp,
        from: gp ? op.from : pp.pos,
        validFor: zo
      }
    }
    const ao = Ep.i.define({
        name: "javascript",
        parser: Qp.configure({
          props: [Ep.X.add({
            IfStatement: (0, Ep.p)({
              except: /^\s*({|else\b)/
            }),
            TryStatement: (0, Ep.p)({
              except: /^\s*({|catch\b|finally\b)/
            }),
            LabeledStatement: Ep.B,
            SwitchBody: pp => {
              let op = pp.textAfter,
                gp = /^\s*\}/.test(op),
                Zp = /^\s*(case|default)\b/.test(op);
              return pp.baseIndent + (gp ? 0 : Zp ? 1 : 2) * pp.unit
            },
            Block: (0, Ep.y)({
              closing: "}"
            }),
            ArrowFunction: pp => pp.baseIndent + pp.unit,
            "TemplateString BlockComment": () => null,
            "Statement Property": (0, Ep.p)({
              except: /^\s*{/
            }),
            JSXElement(pp) {
              let op = /^\s*<\//.test(pp.textAfter);
              return pp.lineIndent(pp.node.from) + (op ? 0 : pp.unit)
            },
            JSXEscape(pp) {
              let op = /\s*\}/.test(pp.textAfter);
              return pp.lineIndent(pp.node.from) + (op ? 0 : pp.unit)
            },
            "JSXOpenTag JSXSelfClosingTag": pp => pp.column(pp.node.from) + pp.unit
          }), Ep.N.add({
            "Block ClassBody SwitchBody EnumBody ObjectExpression ArrayExpression ObjectType": Ep.I,
            BlockComment: pp => ({
              from: pp.from + 2,
              to: pp.to - 2
            }),
            JSXElement(pp) {
              let op = pp.firstChild;
              if (!op || "JSXSelfClosingTag" == op.name) return null;
              let gp = pp.lastChild;
              return {
                from: op.to,
                to: gp.type.isError ? pp.to : gp.from
              }
            },
            "JSXSelfClosingTag JSXOpenTag"(pp) {
              var op;
              let gp = null === (op = pp.firstChild) || void 0 === op ? void 0 : op.nextSibling,
                Zp = pp.lastChild;
              return !gp || gp.type.isError ? null : {
                from: gp.to,
                to: Zp.type.isError ? pp.to : Zp.from
              }
            }
          })]
        }),
        languageData: {
          closeBrackets: {
            brackets: ["(", "[", "{", "'", '"', "`"]
          },
          commentTokens: {
            line: "//",
            block: {
              open: "/*",
              close: "*/"
            }
          },
          indentOnInput: /^\s*(?:case |default:|\{|\}|<\/)$/,
          wordChars: "$"
        }
      }),
      Bo = {
        test: pp => /^JSX/.test(pp.name),
        facet: (0, Ep.u)({
          commentTokens: {
            block: {
              open: "{/*",
              close: "*/}"
            }
          }
        })
      },
      Io = ao.configure({
        dialect: "ts"
      }, "typescript"),
      bo = ao.configure({
        dialect: "jsx",
        props: [Ep.hb.add((pp => pp.isTop ? [Bo] : void 0))]
      }),
      jo = ao.configure({
        dialect: "jsx ts",
        props: [Ep.hb.add((pp => pp.isTop ? [Bo] : void 0))]
      }, "typescript");
    let qo = pp => ({
      label: pp,
      type: "keyword"
    });
    const Co = "break case const continue default delete export extends false finally in instanceof let new return static super switch this throw true typeof var yield".split(" ").map(qo),
      io = Co.concat(["declare", "implements", "private", "protected", "public"].map(qo));

    function Uo() {
      let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        op = pp.jsx ? pp.typescript ? jo : bo : pp.typescript ? Io : ao,
        gp = pp.typescript ? Kp.concat(io) : fp.concat(Co);
      return new Ep.j(op, [ao.data.of({
        autocomplete: (0, ep.o)(Oo, (0, ep.j)(gp))
      }), ao.data.of({
        autocomplete: Do
      }), pp.jsx ? vo : []])
    }

    function ro(pp, op) {
      let gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : pp.length;
      for (let Zp = null === op || void 0 === op ? void 0 : op.firstChild; Zp; Zp = Zp.nextSibling)
        if ("JSXIdentifier" == Zp.name || "JSXBuiltin" == Zp.name || "JSXNamespacedName" == Zp.name || "JSXMemberExpression" == Zp.name) return pp.sliceString(Zp.from, Math.min(Zp.to, gp));
      return ""
    }
    const Vo = "object" == typeof navigator && /Android\b/.test(navigator.userAgent),
      vo = tp.h.inputHandler.of(((pp, op, gp, Zp, Tp) => {
        if ((Vo ? pp.composing : pp.compositionStarted) || pp.state.readOnly || op != gp || ">" != Zp && "/" != Zp || !ao.isActiveAt(pp.state, op, -1)) return !1;
        let zp = Tp(),
          {
            state: Op
          } = zp,
          Dp = Op.changeByRange((pp => {
            var op;
            let gp, {
                head: Tp
              } = pp,
              zp = (0, Ep.nb)(Op).resolveInner(Tp - 1, -1);
            if ("JSXStartTag" == zp.name && (zp = zp.parent), Op.doc.sliceString(Tp - 1, Tp) != Zp || "JSXAttributeValue" == zp.name && zp.to > Tp);
            else {
              if (">" == Zp && "JSXFragmentTag" == zp.name) return {
                range: pp,
                changes: {
                  from: Tp,
                  insert: "</>"
                }
              };
              if ("/" == Zp && "JSXStartCloseTag" == zp.name) {
                let pp = zp.parent,
                  Zp = pp.parent;
                if (Zp && pp.from == Tp - 2 && ((gp = ro(Op.doc, Zp.firstChild, Tp)) || "JSXFragmentTag" == (null === (op = Zp.firstChild) || void 0 === op ? void 0 : op.name))) {
                  let pp = `${gp}>`;
                  return {
                    range: hp.n.cursor(Tp + pp.length, -1),
                    changes: {
                      from: Tp,
                      insert: pp
                    }
                  }
                }
              } else if (">" == Zp) {
                let op = function(pp) {
                  for (;;) {
                    if ("JSXOpenTag" == pp.name || "JSXSelfClosingTag" == pp.name || "JSXFragmentTag" == pp.name) return pp;
                    if ("JSXEscape" == pp.name || !pp.parent) return null;
                    pp = pp.parent
                  }
                }(zp);
                if (op && "JSXOpenTag" == op.name && !/^\/?>|^<\//.test(Op.doc.sliceString(Tp, Tp + 2)) && (gp = ro(Op.doc, op, Tp))) return {
                  range: pp,
                  changes: {
                    from: Tp,
                    insert: `</${gp}>`
                  }
                }
              }
            }
            return {
              range: pp
            }
          }));
        return !Dp.changes.empty && (pp.dispatch([zp, Op.update(Dp, {
          userEvent: "input.complete",
          scrollIntoView: !0
        })]), !0)
      }))
  },
  54629: (pp, op, gp) => {
    gp.d(op, {
      B: () => xp,
      F: () => vo,
      I: () => fp,
      K: () => Io,
      N: () => ep,
      O: () => Up,
      S: () => kp,
      U: () => np,
      X: () => mp,
      Y: () => hp,
      ab: () => Mp,
      c: () => Ro,
      cb: () => Lp,
      fb: () => Qo,
      g: () => Xp,
      hb: () => lp,
      i: () => qp,
      j: () => sp,
      kb: () => so,
      l: () => Ho,
      mb: () => ip,
      nb: () => Cp,
      p: () => Qp,
      r: () => ko,
      u: () => Ip,
      y: () => Hp
    });
    var Zp, Tp = gp(54631),
      zp = gp(54601),
      Op = gp(54607),
      Dp = gp(54638),
      ap = gp(54615);
    const Bp = new Tp.g;

    function Ip(pp) {
      return zp.t.define({
        combine: pp ? op => op.concat(pp) : void 0
      })
    }
    const lp = new Tp.g;
    class bp {
      constructor(pp, op) {
        let gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [],
          Zp = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
        this.data = pp, this.name = Zp, zp.q.prototype.hasOwnProperty("tree") || Object.defineProperty(zp.q.prototype, "tree", {
          get() {
            return Cp(this)
          }
        }), this.parser = op, this.extension = [yp.of(this), zp.q.languageData.of(((pp, op, gp) => {
          let Zp = jp(pp, op, gp),
            Tp = Zp.type.prop(Bp);
          if (!Tp) return [];
          let zp = pp.facet(Tp),
            Op = Zp.type.prop(lp);
          if (Op) {
            let Tp = Zp.resolve(op - Zp.from, gp);
            for (let op of Op)
              if (op.test(Tp, pp)) {
                let gp = pp.facet(op.facet);
                return "replace" == op.type ? gp : gp.concat(zp)
              }
          }
          return zp
        }))].concat(gp)
      }
      isActiveAt(pp, op) {
        return jp(pp, op, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1).type.prop(Bp) == this.data
      }
      findRegions(pp) {
        let op = pp.facet(yp);
        if ((null === op || void 0 === op ? void 0 : op.data) == this.data) return [{
          from: 0,
          to: pp.doc.length
        }];
        if (!op || !op.allowsNesting) return [];
        let gp = [],
          Zp = (pp, op) => {
            if (pp.prop(Bp) == this.data) return void gp.push({
              from: op,
              to: op + pp.length
            });
            let zp = pp.prop(Tp.g.mounted);
            if (zp) {
              if (zp.tree.prop(Bp) == this.data) {
                if (zp.overlay)
                  for (let pp of zp.overlay) gp.push({
                    from: pp.from + op,
                    to: pp.to + op
                  });
                else gp.push({
                  from: op,
                  to: op + pp.length
                });
                return
              }
              if (zp.overlay) {
                let pp = gp.length;
                if (Zp(zp.tree, zp.overlay[0].from + op), gp.length > pp) return
              }
            }
            for (let gp = 0; gp < pp.children.length; gp++) {
              let zp = pp.children[gp];
              zp instanceof Tp.t && Zp(zp, pp.positions[gp] + op)
            }
          };
        return Zp(Cp(pp), 0), gp
      }
      get allowsNesting() {
        return !0
      }
    }

    function jp(pp, op, gp) {
      let Zp = pp.facet(yp),
        zp = Cp(pp).topNode;
      if (!Zp || Zp.allowsNesting)
        for (let Op = zp; Op; Op = Op.enter(op, gp, Tp.e.ExcludeBuffers | Tp.e.EnterBracketed)) Op.type.isTop && (zp = Op);
      return zp
    }
    bp.setState = zp.O.define();
    class qp extends bp {
      constructor(pp, op, gp) {
        super(pp, op, [], gp), this.parser = op
      }
      static define(pp) {
        let op = Ip(pp.languageData);
        return new qp(op, pp.parser.configure({
          props: [Bp.add((pp => pp.isTop ? op : void 0))]
        }), pp.name)
      }
      configure(pp, op) {
        return new qp(this.data, this.parser.configure(pp), op || this.name)
      }
      get allowsNesting() {
        return this.parser.hasWrappers()
      }
    }

    function Cp(pp) {
      let op = pp.field(bp.state, !1);
      return op ? op.tree : Tp.t.empty
    }

    function ip(pp) {
      let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : pp.doc.length;
      var gp;
      return (null === (gp = pp.field(bp.state, !1)) || void 0 === gp ? void 0 : gp.context.isDone(op)) || !1
    }

    function Up(pp) {
      let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : pp.viewport.to,
        gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 100,
        Zp = function(pp, op) {
          let gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 50;
          var Zp;
          let Tp = null === (Zp = pp.field(bp.state, !1)) || void 0 === Zp ? void 0 : Zp.context;
          if (!Tp) return null;
          let zp = Tp.viewport;
          Tp.updateViewport({
            from: 0,
            to: op
          });
          let Op = Tp.isDone(op) || Tp.work(gp, op) ? Tp.tree : null;
          return Tp.updateViewport(zp), Op
        }(pp.state, op, gp);
      return Zp != Cp(pp.state) && pp.dispatch({}), !!Zp
    }
    class rp {
      constructor(pp) {
        this.doc = pp, this.cursorPos = 0, this.string = "", this.cursor = pp.iter()
      }
      get length() {
        return this.doc.length
      }
      syncTo(pp) {
        return this.string = this.cursor.next(pp - this.cursorPos).value, this.cursorPos = pp + this.string.length, this.cursorPos - this.string.length
      }
      chunk(pp) {
        return this.syncTo(pp), this.string
      }
      get lineChunks() {
        return !0
      }
      read(pp, op) {
        let gp = this.cursorPos - this.string.length;
        return pp < gp || op >= this.cursorPos ? this.doc.sliceString(pp, op) : this.string.slice(pp - gp, op - gp)
      }
    }
    let dp = null;
    class Vp {
      constructor(pp, op) {
        let gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [],
          Zp = arguments.length > 3 ? arguments[3] : void 0,
          Tp = arguments.length > 4 ? arguments[4] : void 0,
          zp = arguments.length > 5 ? arguments[5] : void 0,
          Op = arguments.length > 6 ? arguments[6] : void 0,
          Dp = arguments.length > 7 ? arguments[7] : void 0;
        this.parser = pp, this.state = op, this.fragments = gp, this.tree = Zp, this.treeLen = Tp, this.viewport = zp, this.skipped = Op, this.scheduleOn = Dp, this.parse = null, this.tempSkipped = []
      }
      static create(pp, op, gp) {
        return new Vp(pp, op, [], Tp.t.empty, 0, gp, [], null)
      }
      startParse() {
        return this.parser.startParse(new rp(this.state.doc), this.fragments)
      }
      work(pp, op) {
        return null != op && op >= this.state.doc.length && (op = void 0), this.tree != Tp.t.empty && this.isDone(null !== op && void 0 !== op ? op : this.state.doc.length) ? (this.takeTree(), !0) : this.withContext((() => {
          var gp;
          if ("number" == typeof pp) {
            let op = Date.now() + pp;
            pp = () => Date.now() > op
          }
          for (this.parse || (this.parse = this.startParse()), null != op && (null == this.parse.stoppedAt || this.parse.stoppedAt > op) && op < this.state.doc.length && this.parse.stopAt(op);;) {
            let Zp = this.parse.advance();
            if (Zp) {
              if (this.fragments = this.withoutTempSkipped(Tp.s.addTree(Zp, this.fragments, null != this.parse.stoppedAt)), this.treeLen = null !== (gp = this.parse.stoppedAt) && void 0 !== gp ? gp : this.state.doc.length, this.tree = Zp, this.parse = null, !(this.treeLen < (null !== op && void 0 !== op ? op : this.state.doc.length))) return !0;
              this.parse = this.startParse()
            }
            if (pp()) return !1
          }
        }))
      }
      takeTree() {
        let pp, op;
        this.parse && (pp = this.parse.parsedPos) >= this.treeLen && ((null == this.parse.stoppedAt || this.parse.stoppedAt > pp) && this.parse.stopAt(pp), this.withContext((() => {
          for (; !(op = this.parse.advance()););
        })), this.treeLen = pp, this.tree = op, this.fragments = this.withoutTempSkipped(Tp.s.addTree(this.tree, this.fragments, !0)), this.parse = null)
      }
      withContext(pp) {
        let op = dp;
        dp = this;
        try {
          return pp()
        } finally {
          dp = op
        }
      }
      withoutTempSkipped(pp) {
        for (let op; op = this.tempSkipped.pop();) pp = vp(pp, op.from, op.to);
        return pp
      }
      changes(pp, op) {
        let {
          fragments: gp,
          tree: Zp,
          treeLen: zp,
          viewport: Op,
          skipped: Dp
        } = this;
        if (this.takeTree(), !pp.empty) {
          let op = [];
          if (pp.iterChangedRanges(((pp, gp, Zp, Tp) => op.push({
              fromA: pp,
              toA: gp,
              fromB: Zp,
              toB: Tp
            }))), gp = Tp.s.applyChanges(gp, op), Zp = Tp.t.empty, zp = 0, Op = {
              from: pp.mapPos(Op.from, -1),
              to: pp.mapPos(Op.to, 1)
            }, this.skipped.length) {
            Dp = [];
            for (let op of this.skipped) {
              let gp = pp.mapPos(op.from, 1),
                Zp = pp.mapPos(op.to, -1);
              gp < Zp && Dp.push({
                from: gp,
                to: Zp
              })
            }
          }
        }
        return new Vp(this.parser, op, gp, Zp, zp, Op, Dp, this.scheduleOn)
      }
      updateViewport(pp) {
        if (this.viewport.from == pp.from && this.viewport.to == pp.to) return !1;
        this.viewport = pp;
        let op = this.skipped.length;
        for (let gp = 0; gp < this.skipped.length; gp++) {
          let {
            from: op,
            to: Zp
          } = this.skipped[gp];
          op < pp.to && Zp > pp.from && (this.fragments = vp(this.fragments, op, Zp), this.skipped.splice(gp--, 1))
        }
        return !(this.skipped.length >= op) && (this.reset(), !0)
      }
      reset() {
        this.parse && (this.takeTree(), this.parse = null)
      }
      skipUntilInView(pp, op) {
        this.skipped.push({
          from: pp,
          to: op
        })
      }
      static getSkippingParser(pp) {
        return new class extends Tp.o {
          createParse(op, gp, Zp) {
            let zp = Zp[0].from,
              Op = Zp[Zp.length - 1].to;
            return {
              parsedPos: zp,
              advance() {
                let op = dp;
                if (op) {
                  for (let pp of Zp) op.tempSkipped.push(pp);
                  pp && (op.scheduleOn = op.scheduleOn ? Promise.all([op.scheduleOn, pp]) : pp)
                }
                return this.parsedPos = Op, new Tp.t(Tp.i.none, [], [], Op - zp)
              },
              stoppedAt: null,
              stopAt() {}
            }
          }
        }
      }
      isDone(pp) {
        pp = Math.min(pp, this.state.doc.length);
        let op = this.fragments;
        return this.treeLen >= pp && op.length && 0 == op[0].from && op[0].to >= pp
      }
      static get() {
        return dp
      }
    }

    function vp(pp, op, gp) {
      return Tp.s.applyChanges(pp, [{
        fromA: op,
        toA: gp,
        fromB: op,
        toB: gp
      }])
    }
    class Sp {
      constructor(pp) {
        this.context = pp, this.tree = pp.tree
      }
      apply(pp) {
        if (!pp.docChanged && this.tree == this.context.tree) return this;
        let op = this.context.changes(pp.changes, pp.state),
          gp = this.context.treeLen == pp.startState.doc.length ? void 0 : Math.max(pp.changes.mapPos(this.context.treeLen), op.viewport.to);
        return op.work(20, gp) || op.takeTree(), new Sp(op)
      }
      static init(pp) {
        let op = Math.min(3e3, pp.doc.length),
          gp = Vp.create(pp.facet(yp).parser, pp, {
            from: 0,
            to: op
          });
        return gp.work(20, op) || gp.takeTree(), new Sp(gp)
      }
    }
    bp.state = zp.S.define({
      create: Sp.init,
      update(pp, op) {
        for (let gp of op.effects)
          if (gp.is(bp.setState)) return gp.value;
        return op.startState.facet(yp) != op.state.facet(yp) ? Sp.init(op.state) : pp.apply(op)
      }
    });
    let Rp = pp => {
      let op = setTimeout((() => pp()), 500);
      return () => clearTimeout(op)
    };
    "undefined" != typeof requestIdleCallback && (Rp = pp => {
      let op = -1,
        gp = setTimeout((() => {
          op = requestIdleCallback(pp, {
            timeout: 400
          })
        }), 100);
      return () => op < 0 ? clearTimeout(gp) : cancelIdleCallback(op)
    });
    const Fp = "undefined" != typeof navigator && (null === (Zp = navigator.scheduling) || void 0 === Zp ? void 0 : Zp.isInputPending) ? () => navigator.scheduling.isInputPending() : null,
      Ap = Op.o.fromClass(class {
        constructor(pp) {
          this.view = pp, this.working = null, this.workScheduled = 0, this.chunkEnd = -1, this.chunkBudget = -1, this.work = this.work.bind(this), this.scheduleWork()
        }
        update(pp) {
          let op = this.view.state.field(bp.state).context;
          (op.updateViewport(pp.view.viewport) || this.view.viewport.to > op.treeLen) && this.scheduleWork(), (pp.docChanged || pp.selectionSet) && (this.view.hasFocus && (this.chunkBudget += 50), this.scheduleWork()), this.checkAsyncSchedule(op)
        }
        scheduleWork() {
          if (this.working) return;
          let {
            state: pp
          } = this.view, op = pp.field(bp.state);
          op.tree == op.context.tree && op.context.isDone(pp.doc.length) || (this.working = Rp(this.work))
        }
        work(pp) {
          this.working = null;
          let op = Date.now();
          if (this.chunkEnd < op && (this.chunkEnd < 0 || this.view.hasFocus) && (this.chunkEnd = op + 3e4, this.chunkBudget = 3e3), this.chunkBudget <= 0) return;
          let {
            state: gp,
            viewport: {
              to: Zp
            }
          } = this.view, Tp = gp.field(bp.state);
          if (Tp.tree == Tp.context.tree && Tp.context.isDone(Zp + 1e5)) return;
          let zp = Date.now() + Math.min(this.chunkBudget, 100, pp && !Fp ? Math.max(25, pp.timeRemaining() - 5) : 1e9),
            Op = Tp.context.treeLen < Zp && gp.doc.length > Zp + 1e3,
            Dp = Tp.context.work((() => Fp && Fp() || Date.now() > zp), Zp + (Op ? 0 : 1e5));
          this.chunkBudget -= Date.now() - op, (Dp || this.chunkBudget <= 0) && (Tp.context.takeTree(), this.view.dispatch({
            effects: bp.setState.of(new Sp(Tp.context))
          })), this.chunkBudget > 0 && (!Dp || Op) && this.scheduleWork(), this.checkAsyncSchedule(Tp.context)
        }
        checkAsyncSchedule(pp) {
          pp.scheduleOn && (this.workScheduled++, pp.scheduleOn.then((() => this.scheduleWork())).catch((pp => (0, Op.V)(this.view.state, pp))).then((() => this.workScheduled--)), pp.scheduleOn = null)
        }
        destroy() {
          this.working && this.working()
        }
        isWorking() {
          return !!(this.working || this.workScheduled > 0)
        }
      }, {
        eventHandlers: {
          focus() {
            this.scheduleWork()
          }
        }
      }),
      yp = zp.t.define({
        combine: pp => pp.length ? pp[0] : null,
        enables: pp => [bp.state, Ap, Op.h.contentAttributes.compute([pp], (op => {
          let gp = op.facet(pp);
          return gp && gp.name ? {
            "data-language": gp.name
          } : {}
        }))]
      });
    class sp {
      constructor(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        this.language = pp, this.support = op, this.extension = [pp, op]
      }
    }
    const Jp = zp.t.define(),
      Lp = zp.t.define({
        combine: pp => {
          if (!pp.length) return "  ";
          let op = pp[0];
          if (!op || /\S/.test(op) || Array.from(op).some((pp => pp != op[0]))) throw new Error("Invalid indent unit: " + JSON.stringify(pp[0]));
          return op
        }
      });

    function kp(pp) {
      let op = pp.facet(Lp);
      return 9 == op.charCodeAt(0) ? pp.tabSize * op.length : op.length
    }

    function Mp(pp, op) {
      let gp = "",
        Zp = pp.tabSize,
        Tp = pp.facet(Lp)[0];
      if ("\t" == Tp) {
        for (; op >= Zp;) gp += "\t", op -= Zp;
        Tp = " "
      }
      for (let zp = 0; zp < op; zp++) gp += Tp;
      return gp
    }

    function np(pp, op) {
      pp instanceof zp.q && (pp = new Xp(pp));
      for (let Zp of pp.state.facet(Jp)) {
        let gp = Zp(pp, op);
        if (void 0 !== gp) return gp
      }
      let gp = Cp(pp.state);
      return gp.length >= op ? function(pp, op, gp) {
        let Zp = op.resolveStack(gp),
          Tp = op.resolveInner(gp, -1).resolve(gp, 0).enterUnfinishedNodesBefore(gp);
        if (Tp != Zp.node) {
          let pp = [];
          for (let op = Tp; op && !(op.from < Zp.node.from || op.to > Zp.node.to || op.from == Zp.node.from && op.type == Zp.node.type); op = op.parent) pp.push(op);
          for (let op = pp.length - 1; op >= 0; op--) Zp = {
            node: pp[op],
            next: Zp
          }
        }
        return Wp(Zp, pp, gp)
      }(pp, gp, op) : null
    }
    class Xp {
      constructor(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.state = pp, this.options = op, this.unit = kp(pp)
      }
      lineAt(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          gp = this.state.doc.lineAt(pp),
          {
            simulateBreak: Zp,
            simulateDoubleBreak: Tp
          } = this.options;
        return null != Zp && Zp >= gp.from && Zp <= gp.to ? Tp && Zp == pp ? {
          text: "",
          from: pp
        } : (op < 0 ? Zp < pp : Zp <= pp) ? {
          text: gp.text.slice(Zp - gp.from),
          from: Zp
        } : {
          text: gp.text.slice(0, Zp - gp.from),
          from: gp.from
        } : gp
      }
      textAfterPos(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        if (this.options.simulateDoubleBreak && pp == this.options.simulateBreak) return "";
        let {
          text: gp,
          from: Zp
        } = this.lineAt(pp, op);
        return gp.slice(pp - Zp, Math.min(gp.length, pp + 100 - Zp))
      }
      column(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          {
            text: gp,
            from: Zp
          } = this.lineAt(pp, op),
          Tp = this.countColumn(gp, pp - Zp),
          zp = this.options.overrideIndentation ? this.options.overrideIndentation(Zp) : -1;
        return zp > -1 && (Tp += zp - this.countColumn(gp, gp.search(/\S|$/))), Tp
      }
      countColumn(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : pp.length;
        return (0, zp.ib)(pp, this.state.tabSize, op)
      }
      lineIndent(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          {
            text: gp,
            from: Zp
          } = this.lineAt(pp, op),
          Tp = this.options.overrideIndentation;
        if (Tp) {
          let pp = Tp(Zp);
          if (pp > -1) return pp
        }
        return this.countColumn(gp, gp.search(/\S|$/))
      }
      get simulatedBreak() {
        return this.options.simulateBreak || null
      }
    }
    const mp = new Tp.g;

    function Wp(pp, op, gp) {
      for (let Zp = pp; Zp; Zp = Zp.next) {
        let pp = cp(Zp.node);
        if (pp) return pp(wp.create(op, gp, Zp))
      }
      return 0
    }

    function cp(pp) {
      let op = pp.type.prop(mp);
      if (op) return op;
      let gp, Zp = pp.firstChild;
      if (Zp && (gp = Zp.type.prop(Tp.g.closedBy))) {
        let op = pp.lastChild,
          Zp = op && gp.indexOf(op.name) > -1;
        return pp => Yp(pp, !0, 1, void 0, Zp && ! function(pp) {
          return pp.pos == pp.options.simulateBreak && pp.options.simulateDoubleBreak
        }(pp) ? op.from : void 0)
      }
      return null == pp.parent ? Gp : null
    }

    function Gp() {
      return 0
    }
    class wp extends Xp {
      constructor(pp, op, gp) {
        super(pp.state, pp.options), this.base = pp, this.pos = op, this.context = gp
      }
      get node() {
        return this.context.node
      }
      static create(pp, op, gp) {
        return new wp(pp, op, gp)
      }
      get textAfter() {
        return this.textAfterPos(this.pos)
      }
      get baseIndent() {
        return this.baseIndentFor(this.node)
      }
      baseIndentFor(pp) {
        let op = this.state.doc.lineAt(pp.from);
        for (;;) {
          let gp = pp.resolve(op.from);
          for (; gp.parent && gp.parent.from == gp.from;) gp = gp.parent;
          if (Pp(gp, pp)) break;
          op = this.state.doc.lineAt(gp.from)
        }
        return this.lineIndent(op.from)
      }
      continue () {
        return Wp(this.context.next, this.base, this.pos)
      }
    }

    function Pp(pp, op) {
      for (let gp = op; gp; gp = gp.parent)
        if (pp == gp) return !0;
      return !1
    }

    function Hp(pp) {
      let {
        closing: op,
        align: gp = !0,
        units: Zp = 1
      } = pp;
      return pp => Yp(pp, gp, Zp, op)
    }

    function Yp(pp, op, gp, Zp, Tp) {
      let zp = pp.textAfter,
        Op = zp.match(/^\s*/)[0].length,
        Dp = Zp && zp.slice(Op, Op + Zp.length) == Zp || Tp == pp.pos + Op,
        ap = op ? function(pp) {
          let op = pp.node,
            gp = op.childAfter(op.from),
            Zp = op.lastChild;
          if (!gp) return null;
          let Tp = pp.options.simulateBreak,
            zp = pp.state.doc.lineAt(gp.from),
            Op = null == Tp || Tp <= zp.from ? zp.to : Math.min(zp.to, Tp);
          for (let Dp = gp.to;;) {
            let pp = op.childAfter(Dp);
            if (!pp || pp == Zp) return null;
            if (!pp.type.isSkipped) {
              if (pp.from >= Op) return null;
              let op = /^ */.exec(zp.text.slice(gp.to - zp.from))[0].length;
              return {
                from: gp.from,
                to: gp.to + op
              }
            }
            Dp = pp.to
          }
        }(pp) : null;
      return ap ? Dp ? pp.column(ap.from) : pp.column(ap.to) : pp.baseIndent + (Dp ? 0 : pp.unit * gp)
    }
    const xp = pp => pp.baseIndent;

    function Qp() {
      let {
        except: pp,
        units: op = 1
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return gp => {
        let Zp = pp && pp.test(gp.textAfter);
        return gp.baseIndent + (Zp ? 0 : op * gp.unit)
      }
    }
    const Ep = 200;

    function hp() {
      return zp.q.transactionFilter.of((pp => {
        if (!pp.docChanged || !pp.isUserEvent("input.type") && !pp.isUserEvent("input.complete")) return pp;
        let op = pp.startState.languageDataAt("indentOnInput", pp.startState.selection.main.head);
        if (!op.length) return pp;
        let gp = pp.newDoc,
          {
            head: Zp
          } = pp.newSelection.main,
          Tp = gp.lineAt(Zp);
        if (Zp > Tp.from + Ep) return pp;
        let zp = gp.sliceString(Tp.from, Zp);
        if (!op.some((pp => pp.test(zp)))) return pp;
        let {
          state: Op
        } = pp, Dp = -1, ap = [];
        for (let {
            head: Bp
          }
          of Op.selection.tl) {
          let pp = Op.doc.lineAt(Bp);
          if (pp.from == Dp) continue;
          Dp = pp.from;
          let op = np(Op, pp.from);
          if (null == op) continue;
          let gp = /^\s*/.exec(pp.text)[0],
            Zp = Mp(Op, op);
          gp != Zp && ap.push({
            from: pp.from,
            to: pp.from + gp.length,
            insert: Zp
          })
        }
        return ap.length ? [pp, {
          changes: ap,
          sequential: !0
        }] : pp
      }))
    }
    const tp = zp.t.define(),
      ep = new Tp.g;

    function fp(pp) {
      let op = pp.firstChild,
        gp = pp.lastChild;
      return op && op.to < gp.from ? {
        from: op.to,
        to: gp.type.isError ? pp.to : gp.from
      } : null
    }

    function Kp(pp) {
      let op = pp.lastChild;
      return op && op.to == pp.to && op.type.isError
    }

    function Np(pp, op, gp) {
      for (let Zp of pp.facet(tp)) {
        let Tp = Zp(pp, op, gp);
        if (Tp) return Tp
      }
      return function(pp, op, gp) {
        let Zp = Cp(pp);
        if (Zp.length < gp) return null;
        let Tp = null;
        for (let zp = Zp.resolveStack(gp, 1); zp; zp = zp.next) {
          let Op = zp.node;
          if (Op.to <= gp || Op.from > gp) continue;
          if (Tp && Op.from < op) break;
          let Dp = Op.type.prop(ep);
          if (Dp && (Op.to < Zp.length - 50 || Zp.length == pp.doc.length || !Kp(Op))) {
            let Zp = Dp(Op, pp);
            Zp && Zp.from <= gp && Zp.from >= op && Zp.to > gp && (Tp = Zp)
          }
        }
        return Tp
      }(pp, op, gp)
    }

    function po(pp, op) {
      let gp = op.mapPos(pp.from, 1),
        Zp = op.mapPos(pp.to, -1);
      return gp >= Zp ? void 0 : {
        from: gp,
        to: Zp
      }
    }
    const oo = zp.O.define({
        map: po
      }),
      go = zp.O.define({
        map: po
      });

    function Zo(pp) {
      let op = [];
      for (let {
          head: gp
        }
        of pp.state.selection.tl) op.some((pp => pp.from <= gp && pp.to >= gp)) || op.push(pp.lineBlockAt(gp));
      return op
    }
    const To = zp.S.define({
      create: () => Op.c.none,
      update(pp, op) {
        op.isUserEvent("delete") && op.changes.iterChangedRanges(((op, gp) => pp = zo(pp, op, gp))), pp = pp.map(op.changes);
        for (let gp of op.effects)
          if (gp.is(oo) && !Do(pp, gp.value.from, gp.value.to)) {
            let {
              preparePlaceholder: Zp
            } = op.state.facet(jo), Tp = Zp ? Op.c.replace({
              widget: new Uo(Zp(op.state, gp.value))
            }) : io;
            pp = pp.update({
              add: [Tp.range(gp.value.from, gp.value.to)]
            })
          } else gp.is(go) && (pp = pp.update({
            filter: (pp, op) => gp.value.from != pp || gp.value.to != op,
            filterFrom: gp.value.from,
            filterTo: gp.value.to
          }));
        return op.selection && (pp = zo(pp, op.selection.main.head)), pp
      },
      provide: pp => Op.h.wZ.from(pp),
      toJSON(pp, op) {
        let gp = [];
        return pp.between(0, op.doc.length, ((pp, op) => {
          gp.push(pp, op)
        })), gp
      },
      fromJSON(pp) {
        if (!Array.isArray(pp) || pp.length % 2) throw new RangeError("Invalid JSON for fold state");
        let op = [];
        for (let gp = 0; gp < pp.length;) {
          let Zp = pp[gp++],
            Tp = pp[gp++];
          if ("number" != typeof Zp || "number" != typeof Tp) throw new RangeError("Invalid JSON for fold state");
          op.push(io.range(Zp, Tp))
        }
        return Op.c.set(op, !0)
      }
    });

    function zo(pp, op) {
      let gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : op,
        Zp = !1;
      return pp.between(op, gp, ((pp, Tp) => {
        pp < gp && Tp > op && (Zp = !0)
      })), Zp ? pp.update({
        filterFrom: op,
        filterTo: gp,
        filter: (pp, Zp) => pp >= gp || Zp <= op
      }) : pp
    }

    function Oo(pp, op, gp) {
      var Zp;
      let Tp = null;
      return null === (Zp = pp.field(To, !1)) || void 0 === Zp || Zp.between(op, gp, ((pp, op) => {
        (!Tp || Tp.from > pp) && (Tp = {
          from: pp,
          to: op
        })
      })), Tp
    }

    function Do(pp, op, gp) {
      let Zp = !1;
      return pp.between(op, op, ((pp, Tp) => {
        pp == op && Tp == gp && (Zp = !0)
      })), Zp
    }

    function ao(pp, op) {
      return pp.field(To, !1) ? op : op.concat(zp.O.appendConfig.of(qo()))
    }

    function Bo(pp, op) {
      let gp = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
        Zp = pp.state.doc.lineAt(op.from).number,
        Tp = pp.state.doc.lineAt(op.to).number;
      return Op.h.announce.of(`${pp.state.phrase(gp?"Folded lines":"Unfolded lines")} ${Zp} ${pp.state.phrase("to")} ${Tp}.`)
    }
    const Io = [{
        key: "Ctrl-Shift-[",
        mac: "Cmd-Alt-[",
        run: pp => {
          for (let op of Zo(pp)) {
            let gp = Np(pp.state, op.from, op.to);
            if (gp) return pp.dispatch({
              effects: ao(pp.state, [oo.of(gp), Bo(pp, gp)])
            }), !0
          }
          return !1
        }
      }, {
        key: "Ctrl-Shift-]",
        mac: "Cmd-Alt-]",
        run: pp => {
          if (!pp.state.field(To, !1)) return !1;
          let op = [];
          for (let gp of Zo(pp)) {
            let Zp = Oo(pp.state, gp.from, gp.to);
            Zp && op.push(go.of(Zp), Bo(pp, Zp, !1))
          }
          return op.length && pp.dispatch({
            effects: op
          }), op.length > 0
        }
      }, {
        key: "Ctrl-Alt-[",
        run: pp => {
          let {
            state: op
          } = pp, gp = [];
          for (let Zp = 0; Zp < op.doc.length;) {
            let Tp = pp.lineBlockAt(Zp),
              zp = Np(op, Tp.from, Tp.to);
            zp && gp.push(oo.of(zp)), Zp = (zp ? pp.lineBlockAt(zp.to) : Tp).to + 1
          }
          return gp.length && pp.dispatch({
            effects: ao(pp.state, gp)
          }), !!gp.length
        }
      }, {
        key: "Ctrl-Alt-]",
        run: pp => {
          let op = pp.state.field(To, !1);
          if (!op || !op.size) return !1;
          let gp = [];
          return op.between(0, pp.state.doc.length, ((pp, op) => {
            gp.push(go.of({
              from: pp,
              to: op
            }))
          })), pp.dispatch({
            effects: gp
          }), !0
        }
      }],
      bo = {
        placeholderDOM: null,
        preparePlaceholder: null,
        placeholderText: "\u2026"
      },
      jo = zp.t.define({
        combine: pp => (0, zp.gb)(pp, bo)
      });

    function qo(pp) {
      let op = [To, So];
      return pp && op.push(jo.of(pp)), op
    }

    function Co(pp, op) {
      let {
        state: gp
      } = pp, Zp = gp.facet(jo), Tp = op => {
        let gp = pp.lineBlockAt(pp.posAtDOM(op.target)),
          Zp = Oo(pp.state, gp.from, gp.to);
        Zp && pp.dispatch({
          effects: go.of(Zp)
        }), op.preventDefault()
      };
      if (Zp.placeholderDOM) return Zp.placeholderDOM(pp, Tp, op);
      let zp = document.createElement("span");
      return zp.textContent = Zp.placeholderText, zp.setAttribute("aria-label", gp.phrase("folded code")), zp.title = gp.phrase("unfold"), zp.className = "cm-foldPlaceholder", zp.onclick = Tp, zp
    }
    const io = Op.c.replace({
      widget: new class extends Op.q {
        toDOM(pp) {
          return Co(pp, null)
        }
      }
    });
    class Uo extends Op.q {
      constructor(pp) {
        super(), this.value = pp
      }
      eq(pp) {
        return this.value == pp.value
      }
      toDOM(pp) {
        return Co(pp, this.value)
      }
    }
    const ro = {
      openText: "\u2304",
      closedText: "\u203a",
      markerDOM: null,
      domEventHandlers: {},
      foldingChanged: () => !1
    };
    class Vo extends Op.l {
      constructor(pp, op) {
        super(), this.config = pp, this.open = op
      }
      eq(pp) {
        return this.config == pp.config && this.open == pp.open
      }
      toDOM(pp) {
        if (this.config.markerDOM) return this.config.markerDOM(this.open);
        let op = document.createElement("span");
        return op.textContent = this.open ? this.config.openText : this.config.closedText, op.title = pp.state.phrase(this.open ? "Fold line" : "Unfold line"), op
      }
    }

    function vo() {
      let pp = {
          ...ro,
          ...arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}
        },
        op = new Vo(pp, !0),
        gp = new Vo(pp, !1),
        Zp = Op.o.fromClass(class {
          constructor(pp) {
            this.from = pp.viewport.from, this.markers = this.buildMarkers(pp)
          }
          update(op) {
            (op.docChanged || op.viewportChanged || op.startState.facet(yp) != op.state.facet(yp) || op.startState.field(To, !1) != op.state.field(To, !1) || Cp(op.startState) != Cp(op.state) || pp.foldingChanged(op)) && (this.markers = this.buildMarkers(op.view))
          }
          buildMarkers(pp) {
            let Zp = new zp.C;
            for (let Tp of pp.viewportLineBlocks) {
              let zp = Oo(pp.state, Tp.from, Tp.to) ? gp : Np(pp.state, Tp.from, Tp.to) ? op : null;
              zp && Zp.add(Tp.from, Tp.from, zp)
            }
            return Zp.finish()
          }
        }),
        {
          domEventHandlers: Tp
        } = pp;
      return [Zp, (0, Op.G)({
        class: "cm-foldGutter",
        markers(pp) {
          var op;
          return (null === (op = pp.plugin(Zp)) || void 0 === op ? void 0 : op.markers) || zp.G.empty
        },
        initialSpacer: () => new Vo(pp, !1),
        domEventHandlers: {
          ...Tp,
          click: (pp, op, gp) => {
            if (Tp.click && Tp.click(pp, op, gp)) return !0;
            let Zp = Oo(pp.state, op.from, op.to);
            if (Zp) return pp.dispatch({
              effects: go.of(Zp)
            }), !0;
            let zp = Np(pp.state, op.from, op.to);
            return !!zp && (pp.dispatch({
              effects: oo.of(zp)
            }), !0)
          }
        }
      }), qo()]
    }
    const So = Op.h.baseTheme({
      ".cm-foldPlaceholder": {
        backgroundColor: "#eee",
        border: "1px solid #ddd",
        color: "#888",
        borderRadius: ".2em",
        margin: "0 1px",
        padding: "0 1px",
        cursor: "pointer"
      },
      ".cm-foldGutter span": {
        padding: "0 1px",
        cursor: "pointer"
      }
    });
    class Ro {
      constructor(pp, op) {
        let gp;

        function Zp(pp) {
          let op = ap.d.newName();
          return (gp || (gp = Object.create(null)))["." + op] = pp, op
        }
        this.specs = pp;
        const Tp = "string" == typeof op.all ? op.all : op.all ? Zp(op.all) : void 0,
          zp = op.scope;
        this.scope = zp instanceof bp ? pp => pp.prop(Bp) == zp.data : zp ? pp => pp == zp : void 0, this.style = (0, Dp.f)(pp.map((pp => ({
          tag: pp.tag,
          class: pp.class || Zp(Object.assign({}, pp, {
            tag: null
          }))
        }))), {
          all: Tp
        }).style, this.module = gp ? new ap.d(gp) : null, this.themeType = op.themeType
      }
      static define(pp, op) {
        return new Ro(pp, op || {})
      }
    }
    const Fo = zp.t.define(),
      Ao = zp.t.define({
        combine: pp => pp.length ? [pp[0]] : null
      });

    function yo(pp) {
      let op = pp.facet(Fo);
      return op.length ? op : pp.facet(Ao)
    }

    function so(pp, op) {
      let gp, Zp = [Lo];
      return pp instanceof Ro && (pp.module && Zp.push(Op.h.styleModule.of(pp.module)), gp = pp.themeType), (null === op || void 0 === op ? void 0 : op.fallback) ? Zp.push(Ao.of(pp)) : gp ? Zp.push(Fo.computeN([Op.h.darkTheme], (op => op.facet(Op.h.darkTheme) == ("dark" == gp) ? [pp] : []))) : Zp.push(Fo.of(pp)), Zp
    }
    class Jo {
      constructor(pp) {
        this.markCache = Object.create(null), this.tree = Cp(pp.state), this.wZ = this.buildDeco(pp, yo(pp.state)), this.decoratedTo = pp.viewport.to
      }
      update(pp) {
        let op = Cp(pp.state),
          gp = yo(pp.state),
          Zp = gp != yo(pp.startState),
          {
            viewport: Tp
          } = pp.view,
          zp = pp.changes.mapPos(this.decoratedTo, 1);
        op.length < Tp.to && !Zp && op.type == this.tree.type && zp >= Tp.to ? (this.wZ = this.wZ.map(pp.changes), this.decoratedTo = zp) : (op != this.tree || pp.viewportChanged || Zp) && (this.tree = op, this.wZ = this.buildDeco(pp.view, gp), this.decoratedTo = Tp.to)
      }
      buildDeco(pp, op) {
        if (!op || !this.tree.length) return Op.c.none;
        let gp = new zp.C;
        for (let {
            from: Zp,
            to: Tp
          }
          of pp.ITp)(0, Dp.d)(this.tree, op, ((pp, op, Zp) => {
          gp.add(pp, op, this.markCache[Zp] || (this.markCache[Zp] = Op.c.mark({
            class: Zp
          })))
        }), Zp, Tp);
        return gp.finish()
      }
    }
    const Lo = zp.z.high(Op.o.fromClass(Jo, {
        wZ: pp => pp.wZ
      })),
      ko = Ro.define([{
        tag: Dp.i.meta,
        color: "#404740"
      }, {
        tag: Dp.i.link,
        textDecoration: "underline"
      }, {
        tag: Dp.i.heading,
        textDecoration: "underline",
        fontWeight: "bold"
      }, {
        tag: Dp.i.emphasis,
        fontStyle: "italic"
      }, {
        tag: Dp.i.strong,
        fontWeight: "bold"
      }, {
        tag: Dp.i.strikethrough,
        textDecoration: "line-through"
      }, {
        tag: Dp.i.keyword,
        color: "#708"
      }, {
        tag: [Dp.i.atom, Dp.i.bool, Dp.i.url, Dp.i.contentSeparator, Dp.i.labelName],
        color: "#219"
      }, {
        tag: [Dp.i.literal, Dp.i.inserted],
        color: "#164"
      }, {
        tag: [Dp.i.string, Dp.i.deleted],
        color: "#a11"
      }, {
        tag: [Dp.i.regexp, Dp.i.escape, Dp.i.special(Dp.i.string)],
        color: "#e40"
      }, {
        tag: Dp.i.definition(Dp.i.variableName),
        color: "#00f"
      }, {
        tag: Dp.i.local(Dp.i.variableName),
        color: "#30a"
      }, {
        tag: [Dp.i.typeName, Dp.i.namespace],
        color: "#085"
      }, {
        tag: Dp.i.className,
        color: "#167"
      }, {
        tag: [Dp.i.special(Dp.i.variableName), Dp.i.macroName],
        color: "#256"
      }, {
        tag: Dp.i.definition(Dp.i.propertyName),
        color: "#00c"
      }, {
        tag: Dp.i.comment,
        color: "#940"
      }, {
        tag: Dp.i.invalid,
        color: "#f00"
      }]),
      Mo = Op.h.baseTheme({
        "&.cm-focused .cm-matchingBracket": {
          backgroundColor: "#328c8252"
        },
        "&.cm-focused .cm-nonmatchingBracket": {
          backgroundColor: "#bb555544"
        }
      }),
      no = 1e4,
      Xo = "()[]{}",
      mo = zp.t.define({
        combine: pp => (0, zp.gb)(pp, {
          afterCursor: !0,
          brackets: Xo,
          maxScanDistance: no,
          renderMatch: Go
        })
      }),
      Wo = Op.c.mark({
        class: "cm-matchingBracket"
      }),
      co = Op.c.mark({
        class: "cm-nonmatchingBracket"
      });

    function Go(pp) {
      let op = [],
        gp = pp.matched ? Wo : co;
      return op.push(gp.range(pp.start.from, pp.start.to)), pp.end && op.push(gp.range(pp.end.from, pp.end.to)), op
    }

    function wo(pp) {
      let op = [],
        gp = pp.facet(mo);
      for (let Zp of pp.selection.tl) {
        if (!Zp.empty) continue;
        let Tp = Qo(pp, Zp.head, -1, gp) || Zp.head > 0 && Qo(pp, Zp.head - 1, 1, gp) || gp.afterCursor && (Qo(pp, Zp.head, 1, gp) || Zp.head < pp.doc.length && Qo(pp, Zp.head + 1, -1, gp));
        Tp && (op = op.concat(gp.renderMatch(Tp, pp)))
      }
      return Op.c.set(op, !0)
    }
    const Po = [Op.o.fromClass(class {
      constructor(pp) {
        this.paused = !1, this.wZ = wo(pp.state)
      }
      update(pp) {
        (pp.docChanged || pp.selectionSet || this.paused) && (pp.view.composing ? (this.wZ = this.wZ.map(pp.changes), this.paused = !0) : (this.wZ = wo(pp.state), this.paused = !1))
      }
    }, {
      wZ: pp => pp.wZ
    }), Mo];

    function Ho() {
      let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [mo.of(pp), Po]
    }
    const uo = new Tp.g;

    function Yo(pp, op, gp) {
      let Zp = pp.prop(op < 0 ? Tp.g.openedBy : Tp.g.closedBy);
      if (Zp) return Zp;
      if (1 == pp.name.length) {
        let Zp = gp.indexOf(pp.name);
        if (Zp > -1 && Zp % 2 == (op < 0 ? 1 : 0)) return [gp[Zp + op]]
      }
      return null
    }

    function xo(pp) {
      let op = pp.type.prop(uo);
      return op ? op(pp.node) : pp
    }

    function Qo(pp, op, gp) {
      let Zp = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
        Tp = Zp.maxScanDistance || no,
        zp = Zp.brackets || Xo,
        Op = Cp(pp),
        Dp = Op.resolveInner(op, gp);
      for (let ap = Dp; ap; ap = ap.parent) {
        let Zp = Yo(ap.type, gp, zp);
        if (Zp && ap.from < ap.to) {
          let Tp = xo(ap);
          if (Tp && (gp > 0 ? op >= Tp.from && op < Tp.to : op > Tp.from && op <= Tp.to)) return Eo(pp, op, gp, ap, Tp, Zp, zp)
        }
      }
      return function(pp, op, gp, Zp, Tp, zp, Op) {
        if (gp < 0 ? !op : op == pp.doc.length) return null;
        let Dp = gp < 0 ? pp.sliceDoc(op - 1, op) : pp.sliceDoc(op, op + 1),
          ap = Op.indexOf(Dp);
        if (ap < 0 || ap % 2 == 0 != gp > 0) return null;
        let Bp = {
            from: gp < 0 ? op - 1 : op,
            to: gp > 0 ? op + 1 : op
          },
          Ip = pp.doc.iterRange(op, gp > 0 ? pp.doc.length : 0),
          lp = 0;
        for (let bp = 0; !Ip.next().done && bp <= zp;) {
          let pp = Ip.value;
          gp < 0 && (bp += pp.length);
          let zp = op + bp * gp;
          for (let op = gp > 0 ? 0 : pp.length - 1, Dp = gp > 0 ? pp.length : -1; op != Dp; op += gp) {
            let Dp = Op.indexOf(pp[op]);
            if (!(Dp < 0 || Zp.resolveInner(zp + op, 1).type != Tp))
              if (Dp % 2 == 0 == gp > 0) lp++;
              else {
                if (1 == lp) return {
                  start: Bp,
                  end: {
                    from: zp + op,
                    to: zp + op + 1
                  },
                  matched: Dp >> 1 == ap >> 1
                };
                lp--
              }
          }
          gp > 0 && (bp += pp.length)
        }
        return Ip.done ? {
          start: Bp,
          matched: !1
        } : null
      }(pp, op, gp, Op, Dp.type, Tp, zp)
    }

    function Eo(pp, op, gp, Zp, Tp, zp, Op) {
      let Dp = Zp.parent,
        ap = {
          from: Tp.from,
          to: Tp.to
        },
        Bp = 0,
        Ip = null === Dp || void 0 === Dp ? void 0 : Dp.cursor();
      if (Ip && (gp < 0 ? Ip.childBefore(Zp.from) : Ip.childAfter(Zp.to)))
        do {
          if (gp < 0 ? Ip.to <= Zp.from : Ip.from >= Zp.to) {
            if (0 == Bp && zp.indexOf(Ip.type.name) > -1 && Ip.from < Ip.to) {
              let pp = xo(Ip);
              return {
                start: ap,
                end: pp ? {
                  from: pp.from,
                  to: pp.to
                } : void 0,
                matched: !0
              }
            }
            if (Yo(Ip.type, gp, Op)) Bp++;
            else if (Yo(Ip.type, -gp, Op)) {
              if (0 == Bp) {
                let pp = xo(Ip);
                return {
                  start: ap,
                  end: pp && pp.from < pp.to ? {
                    from: pp.from,
                    to: pp.to
                  } : void 0,
                  matched: !1
                }
              }
              Bp--
            }
          }
        } while (gp < 0 ? Ip.prevSibling() : Ip.nextSibling());
      return {
        start: ap,
        matched: !1
      }
    }
    const ho = Object.create(null),
      to = [Tp.i.none],
      eo = [],
      fo = Object.create(null),
      Ko = Object.create(null);
    for (let [og, gg] of [
        ["variable", "variableName"],
        ["variable-2", "variableName.special"],
        ["string-2", "string.special"],
        ["def", "variableName.definition"],
        ["tag", "tagName"],
        ["attribute", "attributeName"],
        ["type", "typeName"],
        ["builtin", "variableName.standard"],
        ["qualifier", "modifier"],
        ["error", "invalid"],
        ["header", "heading"],
        ["property", "propertyName"]
      ]) Ko[og] = pg(ho, gg);

    function No(pp, op) {
      eo.indexOf(pp) > -1 || (eo.push(pp), console.warn(op))
    }

    function pg(pp, op) {
      let gp = [];
      for (let Tp of op.split(" ")) {
        let op = [];
        for (let gp of Tp.split(".")) {
          let Zp = pp[gp] || Dp.i[gp];
          Zp ? "function" == typeof Zp ? op.length ? op = op.map(Zp) : No(gp, `Modifier ${gp} used at start of tag`) : op.length ? No(gp, `Tag ${gp} used as modifier`) : op = Array.isArray(Zp) ? Zp : [Zp] : No(gp, `Unknown highlighting tag ${gp}`)
        }
        for (let pp of op) gp.push(pp)
      }
      if (!gp.length) return 0;
      let Zp = op.replace(/ /g, "_"),
        zp = Zp + " " + gp.map((pp => pp.id)),
        Op = fo[zp];
      if (Op) return Op.id;
      let ap = fo[zp] = Tp.i.define({
        id: to.length,
        name: Zp,
        props: [(0, Dp.e)({
          [Zp]: gp
        })]
      });
      return to.push(ap), ap.id
    }
    Op.d.RTL, Op.d.LTR
  },
  54661: (pp, op, gp) => {
    gp.d(op, {
      e: () => dp,
      f: () => Rp
    });
    var Zp = gp(54607),
      Tp = gp(54601),
      zp = gp(54620);
    class Op {
      constructor(pp, op, gp) {
        this.from = pp, this.to = op, this.diagnostic = gp
      }
    }
    class Dp {
      constructor(pp, op, gp) {
        this.diagnostics = pp, this.panel = op, this.selected = gp
      }
      static init(pp, op, gp) {
        let zp = gp.facet(vp).markerFilter;
        zp && (pp = zp(pp, gp));
        let Op = pp.slice().sort(((pp, op) => pp.from - op.from || pp.to - op.to)),
          Bp = new Tp.C,
          Ip = [],
          lp = 0,
          bp = gp.doc.iter(),
          jp = 0,
          qp = gp.doc.length;
        for (let Tp = 0;;) {
          let pp, op, gp = Tp == Op.length ? null : Op[Tp];
          if (!gp && !Ip.length) break;
          if (Ip.length) pp = lp, op = Ip.reduce(((pp, op) => Math.min(pp, op.to)), gp && gp.from > pp ? gp.from : 1e8);
          else {
            if (pp = gp.from, pp > qp) break;
            op = gp.to, Ip.push(gp), Tp++
          }
          for (; Tp < Op.length;) {
            let gp = Op[Tp];
            if (gp.from != pp || !(gp.to > gp.from || gp.to == pp)) {
              op = Math.min(gp.from, op);
              break
            }
            Ip.push(gp), Tp++, op = Math.min(gp.to, op)
          }
          op = Math.min(op, qp);
          let zp = !1;
          if (Ip.some((gp => gp.from == pp && (gp.to == op || op == qp))) && (zp = pp == op, !zp && op - pp < 10)) {
            let gp = pp - (jp + bp.value.length);
            gp > 0 && (bp.next(gp), jp = pp);
            for (let Zp = pp;;) {
              if (Zp >= op) {
                zp = !0;
                break
              }
              if (!bp.lineBreak && jp + bp.value.length > Zp) break;
              Zp = jp + bp.value.length, jp += bp.value.length, bp.next()
            }
          }
          let Dp = Xp(Ip);
          if (zp) Bp.add(pp, pp, Zp.c.widget({
            widget: new yp(Dp),
            diagnostics: Ip.slice()
          }));
          else {
            let gp = Ip.reduce(((pp, op) => op.markClass ? pp + " " + op.markClass : pp), "");
            Bp.add(pp, op, Zp.c.mark({
              class: "cm-lintRange cm-lintRange-" + Dp + gp,
              diagnostics: Ip.slice(),
              inclusiveEnd: Ip.some((pp => pp.to > op))
            }))
          }
          if (lp = op, lp == qp) break;
          for (let Zp = 0; Zp < Ip.length; Zp++) Ip[Zp].to <= lp && Ip.splice(Zp--, 1)
        }
        let Cp = Bp.finish();
        return new Dp(Cp, op, ap(Cp))
      }
    }

    function ap(pp) {
      let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        Zp = null;
      return pp.between(gp, 1e9, ((pp, gp, Tp) => {
        let {
          spec: zp
        } = Tp;
        if (!(op && zp.diagnostics.indexOf(op) < 0))
          if (Zp) {
            if (zp.diagnostics.indexOf(Zp.diagnostic) < 0) return !1;
            Zp = new Op(Zp.from, gp, Zp.diagnostic)
          } else Zp = new Op(pp, gp, op || zp.diagnostics[0])
      })), Zp
    }

    function Bp(pp, op) {
      let gp = op.pos,
        Zp = op.end || gp,
        Tp = pp.state.facet(vp).hideOn(pp, gp, Zp);
      if (null != Tp) return Tp;
      let zp = pp.startState.doc.lineAt(op.pos);
      return !(!pp.effects.some((pp => pp.is(lp))) && !pp.changes.touchesRange(zp.from, Math.max(zp.to, Zp)))
    }

    function Ip(pp, op) {
      return pp.field(qp, !1) ? op : op.concat(Tp.O.appendConfig.of(mp))
    }
    const lp = Tp.O.define(),
      bp = Tp.O.define(),
      jp = Tp.O.define(),
      qp = Tp.S.define({
        create: () => new Dp(Zp.c.none, null, null),
        update(pp, op) {
          if (op.docChanged && pp.diagnostics.size) {
            let gp = pp.diagnostics.map(op.changes),
              Zp = null,
              Tp = pp.panel;
            if (pp.selected) {
              let Tp = op.changes.mapPos(pp.selected.from, 1);
              Zp = ap(gp, pp.selected.diagnostic, Tp) || ap(gp, null, Tp)
            }!gp.size && Tp && op.state.facet(vp).autoPanel && (Tp = null), pp = new Dp(gp, Tp, Zp)
          }
          for (let gp of op.effects)
            if (gp.is(lp)) {
              let Zp = op.state.facet(vp).autoPanel ? gp.value.length ? Jp.open : null : pp.panel;
              pp = Dp.init(gp.value, Zp, op.state)
            } else gp.is(bp) ? pp = new Dp(pp.diagnostics, gp.value ? Jp.open : null, pp.selected) : gp.is(jp) && (pp = new Dp(pp.diagnostics, pp.panel, gp.value));
          return pp
        },
        provide: pp => [Zp.ib.from(pp, (pp => pp.panel)), Zp.h.wZ.from(pp, (pp => pp.diagnostics))]
      });
    const Cp = Zp.c.mark({
      class: "cm-lintRange cm-lintRange-active"
    });

    function ip(pp, op, gp) {
      let Zp, {
          diagnostics: Tp
        } = pp.state.field(qp),
        zp = -1,
        Op = -1;
      Tp.between(op - (gp < 0 ? 1 : 0), op + (gp > 0 ? 1 : 0), ((pp, Tp, Dp) => {
        let {
          spec: ap
        } = Dp;
        if (op >= pp && op <= Tp && (pp == Tp || (op > pp || gp > 0) && (op < Tp || gp < 0))) return Zp = ap.diagnostics, zp = pp, Op = Tp, !1
      }));
      let Dp = pp.state.facet(vp).tooltipFilter;
      return Zp && Dp && (Zp = Dp(Zp, pp.state)), Zp ? {
        pos: zp,
        end: Op,
        above: pp.state.doc.lineAt(zp).to < Op,
        create: () => ({
          dom: Up(pp, Zp)
        })
      } : null
    }

    function Up(pp, op) {
      return (0, zp.c)("ul", {
        class: "cm-tooltip-lint"
      }, op.map((op => Ap(pp, op, !1))))
    }
    const rp = pp => {
        let op = pp.state.field(qp, !1);
        return !(!op || !op.panel) && (pp.dispatch({
          effects: bp.of(!1)
        }), !0)
      },
      dp = [{
        key: "Mod-Shift-m",
        run: pp => {
          let op = pp.state.field(qp, !1);
          op && op.panel || pp.dispatch({
            effects: Ip(pp.state, [bp.of(!0)])
          });
          let gp = (0, Zp.B)(pp, Jp.open);
          return gp && gp.dom.querySelector(".cm-panel-lint ul").focus(), !0
        },
        preventDefault: !0
      }, {
        key: "F8",
        run: pp => {
          let op = pp.state.field(qp, !1);
          if (!op) return !1;
          let gp = pp.state.selection.main,
            Zp = ap(op.diagnostics, null, gp.to + 1);
          return !(!Zp && (Zp = ap(op.diagnostics, null, 0), !Zp || Zp.from == gp.from && Zp.to == gp.to)) && (pp.dispatch({
            selection: {
              anchor: Zp.from,
              head: Zp.to
            },
            scrollIntoView: !0
          }), !0)
        }
      }],
      Vp = Zp.o.fromClass(class {
        constructor(pp) {
          this.view = pp, this.timeout = -1, this.set = !0;
          let {
            delay: op
          } = pp.state.facet(vp);
          this.lintTime = Date.now() + op, this.run = this.run.bind(this), this.timeout = setTimeout(this.run, op)
        }
        run() {
          clearTimeout(this.timeout);
          let pp = Date.now();
          if (pp < this.lintTime - 10) this.timeout = setTimeout(this.run, this.lintTime - pp);
          else {
            this.set = !1;
            let {
              state: pp
            } = this.view, {
              sources: op
            } = pp.facet(vp);
            op.length && function(pp, op, gp) {
              let Zp = [],
                Tp = -1;
              for (let zp of pp) zp.then((gp => {
                Zp.push(gp), clearTimeout(Tp), Zp.length == pp.length ? op(Zp) : Tp = setTimeout((() => op(Zp)), 200)
              }), gp)
            }(op.map((pp => Promise.resolve(pp(this.view)))), (op => {
              this.view.state.doc == pp.doc && this.view.dispatch(function(pp, op) {
                return {
                  effects: Ip(pp, [lp.of(op)])
                }
              }(this.view.state, op.reduce(((pp, op) => pp.concat(op)))))
            }), (pp => {
              (0, Zp.V)(this.view.state, pp)
            }))
          }
        }
        update(pp) {
          let op = pp.state.facet(vp);
          (pp.docChanged || op != pp.startState.facet(vp) || op.needsRefresh && op.needsRefresh(pp)) && (this.lintTime = Date.now() + op.delay, this.set || (this.set = !0, this.timeout = setTimeout(this.run, op.delay)))
        }
        force() {
          this.set && (this.lintTime = Date.now(), this.run())
        }
        destroy() {
          clearTimeout(this.timeout)
        }
      });
    const vp = Tp.t.define({
      combine: pp => ({
        sources: pp.map((pp => pp.source)).filter((pp => null != pp)),
        ...(0, Tp.gb)(pp.map((pp => pp.config)), {
          delay: 750,
          markerFilter: null,
          tooltipFilter: null,
          needsRefresh: null,
          hideOn: () => null
        }, {
          delay: Math.max,
          markerFilter: Sp,
          tooltipFilter: Sp,
          needsRefresh: (pp, op) => pp ? op ? gp => pp(gp) || op(gp) : pp : op,
          hideOn: (pp, op) => pp ? op ? (gp, Zp, Tp) => pp(gp, Zp, Tp) || op(gp, Zp, Tp) : pp : op,
          autoPanel: (pp, op) => pp || op
        })
      })
    });

    function Sp(pp, op) {
      return pp ? op ? (gp, Zp) => op(pp(gp, Zp), Zp) : pp : op
    }

    function Rp(pp) {
      let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      return [vp.of({
        source: pp,
        config: op
      }), Vp, mp]
    }

    function Fp(pp) {
      let op = [];
      if (pp) pp: for (let {
          name: gp
        }
        of pp) {
        for (let pp = 0; pp < gp.length; pp++) {
          let Zp = gp[pp];
          if (/[a-zA-Z]/.test(Zp) && !op.some((pp => pp.toLowerCase() == Zp.toLowerCase()))) {
            op.push(Zp);
            continue pp
          }
        }
        op.push("")
      }
      return op
    }

    function Ap(pp, op, gp) {
      var Zp;
      let Tp = gp ? Fp(op.actions) : [];
      return (0, zp.c)("li", {
        class: "cm-diagnostic cm-diagnostic-" + op.severity
      }, (0, zp.c)("span", {
        class: "cm-diagnosticText"
      }, op.renderMessage ? op.renderMessage(pp) : op.message), null === (Zp = op.actions) || void 0 === Zp ? void 0 : Zp.map(((gp, Zp) => {
        let Op = !1,
          Dp = Zp => {
            if (Zp.preventDefault(), Op) return;
            Op = !0;
            let Tp = ap(pp.state.field(qp).diagnostics, op);
            Tp && gp.apply(pp, Tp.from, Tp.to)
          },
          {
            name: Bp
          } = gp,
          Ip = Tp[Zp] ? Bp.indexOf(Tp[Zp]) : -1,
          lp = Ip < 0 ? Bp : [Bp.slice(0, Ip), (0, zp.c)("u", Bp.slice(Ip, Ip + 1)), Bp.slice(Ip + 1)],
          bp = gp.markClass ? " " + gp.markClass : "";
        return (0, zp.c)("button", {
          type: "button",
          class: "cm-diagnosticAction" + bp,
          onclick: Dp,
          onmousedown: Dp,
          "aria-label": ` Action: ${Bp}${Ip<0?"":` (access key "${Tp[Zp]})"`}.`
        }, lp)
      })), op.source && (0, zp.c)("div", {
        class: "cm-diagnosticSource"
      }, op.source))
    }
    class yp extends Zp.q {
      constructor(pp) {
        super(), this.sev = pp
      }
      eq(pp) {
        return pp.sev == this.sev
      }
      toDOM() {
        return (0, zp.c)("span", {
          class: "cm-lintPoint cm-lintPoint-" + this.sev
        })
      }
    }
    class sp {
      constructor(pp, op) {
        this.diagnostic = op, this.id = "item_" + Math.floor(4294967295 * Math.random()).toString(16), this.dom = Ap(pp, op, !0), this.dom.id = this.id, this.dom.setAttribute("role", "option")
      }
    }
    class Jp {
      constructor(pp) {
        this.view = pp, this.items = [];
        this.list = (0, zp.c)("ul", {
          tabIndex: 0,
          role: "listbox",
          "aria-label": this.view.state.phrase("Diagnostics"),
          onkeydown: op => {
            if (!(op.ctrlKey || op.altKey || op.metaKey)) {
              if (27 == op.keyCode) rp(this.view), this.view.focus();
              else if (38 == op.keyCode || 33 == op.keyCode) this.moveSelection((this.selectedIndex - 1 + this.items.length) % this.items.length);
              else if (40 == op.keyCode || 34 == op.keyCode) this.moveSelection((this.selectedIndex + 1) % this.items.length);
              else if (36 == op.keyCode) this.moveSelection(0);
              else if (35 == op.keyCode) this.moveSelection(this.items.length - 1);
              else if (13 == op.keyCode) this.view.focus();
              else {
                if (!(op.keyCode >= 65 && op.keyCode <= 90 && this.selectedIndex >= 0)) return;
                {
                  let {
                    diagnostic: gp
                  } = this.items[this.selectedIndex], Zp = Fp(gp.actions);
                  for (let Tp = 0; Tp < Zp.length; Tp++)
                    if (Zp[Tp].toUpperCase().charCodeAt(0) == op.keyCode) {
                      let op = ap(this.view.state.field(qp).diagnostics, gp);
                      op && gp.actions[Tp].apply(pp, op.from, op.to)
                    }
                }
              }
              op.preventDefault()
            }
          },
          onclick: pp => {
            for (let op = 0; op < this.items.length; op++) this.items[op].dom.contains(pp.target) && this.moveSelection(op)
          }
        }), this.dom = (0, zp.c)("div", {
          class: "cm-panel-lint"
        }, this.list, (0, zp.c)("button", {
          type: "button",
          name: "close",
          "aria-label": this.view.state.phrase("close"),
          onclick: () => rp(this.view)
        }, "\xd7")), this.update()
      }
      get selectedIndex() {
        let pp = this.view.state.field(qp).selected;
        if (!pp) return -1;
        for (let op = 0; op < this.items.length; op++)
          if (this.items[op].diagnostic == pp.diagnostic) return op;
        return -1
      }
      update() {
        let {
          diagnostics: pp,
          selected: op
        } = this.view.state.field(qp), gp = 0, Zp = !1, Tp = null, zp = new Set;
        for (pp.between(0, this.view.state.doc.length, ((pp, Op, Dp) => {
            let {
              spec: ap
            } = Dp;
            for (let Bp of ap.diagnostics) {
              if (zp.has(Bp)) continue;
              zp.add(Bp);
              let pp, Op = -1;
              for (let op = gp; op < this.items.length; op++)
                if (this.items[op].diagnostic == Bp) {
                  Op = op;
                  break
                } Op < 0 ? (pp = new sp(this.view, Bp), this.items.splice(gp, 0, pp), Zp = !0) : (pp = this.items[Op], Op > gp && (this.items.splice(gp, Op - gp), Zp = !0)), op && pp.diagnostic == op.diagnostic ? pp.dom.hasAttribute("aria-selected") || (pp.dom.setAttribute("aria-selected", "true"), Tp = pp) : pp.dom.hasAttribute("aria-selected") && pp.dom.removeAttribute("aria-selected"), gp++
            }
          })); gp < this.items.length && !(1 == this.items.length && this.items[0].diagnostic.from < 0);) Zp = !0, this.items.pop();
        0 == this.items.length && (this.items.push(new sp(this.view, {
          from: -1,
          to: -1,
          severity: "info",
          message: this.view.state.phrase("No diagnostics")
        })), Zp = !0), Tp ? (this.list.setAttribute("aria-activedescendant", Tp.id), this.view.requestMeasure({
          key: this,
          read: () => ({
            sel: Tp.dom.getBoundingClientRect(),
            panel: this.list.getBoundingClientRect()
          }),
          write: pp => {
            let {
              sel: op,
              panel: gp
            } = pp, Zp = gp.height / this.list.offsetHeight;
            op.top < gp.top ? this.list.scrollTop -= (gp.top - op.top) / Zp : op.bottom > gp.bottom && (this.list.scrollTop += (op.bottom - gp.bottom) / Zp)
          }
        })) : this.selectedIndex < 0 && this.list.removeAttribute("aria-activedescendant"), Zp && this.sync()
      }
      sync() {
        let pp = this.list.firstChild;

        function op() {
          let op = pp;
          pp = op.nextSibling, op.remove()
        }
        for (let gp of this.items)
          if (gp.dom.parentNode == this.list) {
            for (; pp != gp.dom;) op();
            pp = gp.dom.nextSibling
          } else this.list.insertBefore(gp.dom, pp);
        for (; pp;) op()
      }
      moveSelection(pp) {
        if (this.selectedIndex < 0) return;
        let op = ap(this.view.state.field(qp).diagnostics, this.items[pp].diagnostic);
        op && this.view.dispatch({
          selection: {
            anchor: op.from,
            head: op.to
          },
          scrollIntoView: !0,
          effects: jp.of(op)
        })
      }
      static open(pp) {
        return new Jp(pp)
      }
    }

    function Lp(pp) {
      return `url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" ${arguments.length>1&&void 0!==arguments[1]?arguments[1]:'viewBox="0 0 40 40"'}>${encodeURIComponent(pp)}</svg>')`
    }

    function kp(pp) {
      return Lp(`<path d="m0 2.5 l2 -1.5 l1 0 l2 1.5 l1 0" stroke="${pp}" fill="none" stroke-width=".7"/>`, 'width="6" height="3"')
    }
    const Mp = Zp.h.baseTheme({
      ".cm-diagnostic": {
        padding: "3px 6px 3px 8px",
        marginLeft: "-1px",
        display: "block",
        whiteSpace: "pre-wrap"
      },
      ".cm-diagnostic-error": {
        borderLeft: "5px solid #d11"
      },
      ".cm-diagnostic-warning": {
        borderLeft: "5px solid orange"
      },
      ".cm-diagnostic-info": {
        borderLeft: "5px solid #999"
      },
      ".cm-diagnostic-hint": {
        borderLeft: "5px solid #66d"
      },
      ".cm-diagnosticAction": {
        font: "inherit",
        border: "none",
        padding: "2px 4px",
        backgroundColor: "#444",
        color: "white",
        borderRadius: "3px",
        marginLeft: "8px",
        cursor: "pointer"
      },
      ".cm-diagnosticSource": {
        fontSize: "70%",
        opacity: .7
      },
      ".cm-lintRange": {
        backgroundPosition: "left bottom",
        backgroundRepeat: "repeat-x",
        paddingBottom: "0.7px"
      },
      ".cm-lintRange-error": {
        backgroundImage: kp("#d11")
      },
      ".cm-lintRange-warning": {
        backgroundImage: kp("orange")
      },
      ".cm-lintRange-info": {
        backgroundImage: kp("#999")
      },
      ".cm-lintRange-hint": {
        backgroundImage: kp("#66d")
      },
      ".cm-lintRange-active": {
        backgroundColor: "#ffdd9980"
      },
      ".cm-tooltip-lint": {
        padding: 0,
        margin: 0
      },
      ".cm-lintPoint": {
        position: "relative",
        "&:after": {
          content: '""',
          position: "absolute",
          bottom: 0,
          left: "-2px",
          borderLeft: "3px solid transparent",
          borderRight: "3px solid transparent",
          borderBottom: "4px solid #d11"
        }
      },
      ".cm-lintPoint-warning": {
        "&:after": {
          borderBottomColor: "orange"
        }
      },
      ".cm-lintPoint-info": {
        "&:after": {
          borderBottomColor: "#999"
        }
      },
      ".cm-lintPoint-hint": {
        "&:after": {
          borderBottomColor: "#66d"
        }
      },
      ".cm-panel.cm-panel-lint": {
        position: "relative",
        "& ul": {
          maxHeight: "100px",
          overflowY: "auto",
          "& [aria-selected]": {
            backgroundColor: "#ddd",
            "& u": {
              textDecoration: "underline"
            }
          },
          "&:focus [aria-selected]": {
            background_fallback: "#bdf",
            backgroundColor: "Highlight",
            color_fallback: "white",
            color: "HighlightText"
          },
          "& u": {
            textDecoration: "none"
          },
          padding: 0,
          margin: 0
        },
        "& [name=close]": {
          position: "absolute",
          top: "0",
          right: "2px",
          background: "inherit",
          border: "none",
          font: "inherit",
          padding: 0,
          margin: 0
        }
      },
      "&dark .cm-lintRange-active": {
        backgroundColor: "#86714a80"
      },
      "&dark .cm-panel.cm-panel-lint ul": {
        "& [aria-selected]": {
          backgroundColor: "#2e343e"
        }
      }
    });

    function np(pp) {
      return "error" == pp ? 4 : "warning" == pp ? 3 : "info" == pp ? 2 : 1
    }

    function Xp(pp) {
      let op = "hint",
        gp = 1;
      for (let Zp of pp) {
        let pp = np(Zp.severity);
        pp > gp && (gp = pp, op = Zp.severity)
      }
      return op
    }
    Zp.l;
    const mp = [qp, Zp.h.wZ.compute([qp], (pp => {
      let {
        selected: op,
        panel: gp
      } = pp.field(qp);
      return op && gp && op.from != op.to ? Zp.c.set([Cp.range(op.from, op.to)]) : Zp.c.none
    })), (0, Zp.P)(ip, {
      hideOn: Bp
    }), Mp]
  },
  54654: (pp, op, gp) => {
    gp.d(op, {
      e: () => Np,
      i: () => Up,
      l: () => po
    });
    var Zp = gp(54607),
      Tp = gp(54601),
      zp = gp(54620);
    const Op = "function" == typeof String.prototype.normalize ? pp => pp.normalize("NFKD") : pp => pp;
    class Dp {
      constructor(pp, op) {
        let gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          Zp = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : pp.length,
          Tp = arguments.length > 4 ? arguments[4] : void 0,
          zp = arguments.length > 5 ? arguments[5] : void 0;
        this.test = zp, this.value = {
          from: 0,
          to: 0
        }, this.done = !1, this.matches = [], this.buffer = "", this.bufferPos = 0, this.iter = pp.iterRange(gp, Zp), this.bufferStart = gp, this.normalize = Tp ? pp => Tp(Op(pp)) : Op, this.query = this.normalize(op)
      }
      peek() {
        if (this.bufferPos == this.buffer.length) {
          if (this.bufferStart += this.buffer.length, this.iter.next(), this.iter.done) return -1;
          this.bufferPos = 0, this.buffer = this.iter.value
        }
        return (0, Tp._)(this.buffer, this.bufferPos)
      }
      next() {
        for (; this.matches.length;) this.matches.pop();
        return this.nextOverlapping()
      }
      nextOverlapping() {
        for (;;) {
          let pp = this.peek();
          if (pp < 0) return this.done = !0, this;
          let op = (0, Tp.sb)(pp),
            gp = this.bufferStart + this.bufferPos;
          this.bufferPos += (0, Tp.cb)(pp);
          let Zp = this.normalize(op);
          if (Zp.length)
            for (let Tp = 0, zp = gp;; Tp++) {
              let pp = Zp.charCodeAt(Tp),
                Op = this.match(pp, zp, this.bufferPos + this.bufferStart);
              if (Tp == Zp.length - 1) {
                if (Op) return this.value = Op, this;
                break
              }
              zp == gp && Tp < op.length && op.charCodeAt(Tp) == pp && zp++
            }
        }
      }
      match(pp, op, gp) {
        let Zp = null;
        for (let Tp = 0; Tp < this.matches.length; Tp += 2) {
          let op = this.matches[Tp],
            zp = !1;
          this.query.charCodeAt(op) == pp && (op == this.query.length - 1 ? Zp = {
            from: this.matches[Tp + 1],
            to: gp
          } : (this.matches[Tp]++, zp = !0)), zp || (this.matches.splice(Tp, 2), Tp -= 2)
        }
        return this.query.charCodeAt(0) == pp && (1 == this.query.length ? Zp = {
          from: op,
          to: gp
        } : this.matches.push(1, op)), Zp && this.test && !this.test(Zp.from, Zp.to, this.buffer, this.bufferStart) && (Zp = null), Zp
      }
    }
    "undefined" != typeof Symbol && (Dp.prototype[Symbol.iterator] = function() {
      return this
    });
    const ap = {
        from: -1,
        to: -1,
        match: /.*/.exec("")
      },
      Bp = "gm" + (null == /x/.unicode ? "" : "u");
    class Ip {
      constructor(pp, op, gp) {
        let Zp = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          Tp = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : pp.length;
        if (this.text = pp, this.to = Tp, this.curLine = "", this.done = !1, this.value = ap, /\\[sWDnr]|\n|\r|\[\^/.test(op)) return new jp(pp, op, gp, Zp, Tp);
        this.re = new RegExp(op, Bp + ((null === gp || void 0 === gp ? void 0 : gp.ignoreCase) ? "i" : "")), this.test = null === gp || void 0 === gp ? void 0 : gp.test, this.iter = pp.iter();
        let zp = pp.lineAt(Zp);
        this.curLineStart = zp.from, this.matchPos = qp(pp, Zp), this.getLine(this.curLineStart)
      }
      getLine(pp) {
        this.iter.next(pp), this.iter.lineBreak ? this.curLine = "" : (this.curLine = this.iter.value, this.curLineStart + this.curLine.length > this.to && (this.curLine = this.curLine.slice(0, this.to - this.curLineStart)), this.iter.next())
      }
      nextLine() {
        this.curLineStart = this.curLineStart + this.curLine.length + 1, this.curLineStart > this.to ? this.curLine = "" : this.getLine(0)
      }
      next() {
        for (let pp = this.matchPos - this.curLineStart;;) {
          this.re.lastIndex = pp;
          let op = this.matchPos <= this.to && this.re.exec(this.curLine);
          if (op) {
            let gp = this.curLineStart + op.index,
              Zp = gp + op[0].length;
            if (this.matchPos = qp(this.text, Zp + (gp == Zp ? 1 : 0)), gp == this.curLineStart + this.curLine.length && this.nextLine(), (gp < Zp || gp > this.value.to) && (!this.test || this.test(gp, Zp, op))) return this.value = {
              from: gp,
              to: Zp,
              match: op
            }, this;
            pp = this.matchPos - this.curLineStart
          } else {
            if (!(this.curLineStart + this.curLine.length < this.to)) return this.done = !0, this;
            this.nextLine(), pp = 0
          }
        }
      }
    }
    const lp = new WeakMap;
    class bp {
      constructor(pp, op) {
        this.from = pp, this.text = op
      }
      get to() {
        return this.from + this.text.length
      }
      static get(pp, op, gp) {
        let Zp = lp.get(pp);
        if (!Zp || Zp.from >= gp || Zp.to <= op) {
          let Zp = new bp(op, pp.sliceString(op, gp));
          return lp.set(pp, Zp), Zp
        }
        if (Zp.from == op && Zp.to == gp) return Zp;
        let {
          text: Tp,
          from: zp
        } = Zp;
        return zp > op && (Tp = pp.sliceString(op, zp) + Tp, zp = op), Zp.to < gp && (Tp += pp.sliceString(Zp.to, gp)), lp.set(pp, new bp(zp, Tp)), new bp(op, Tp.slice(op - zp, gp - zp))
      }
    }
    class jp {
      constructor(pp, op, gp, Zp, Tp) {
        this.text = pp, this.to = Tp, this.done = !1, this.value = ap, this.matchPos = qp(pp, Zp), this.re = new RegExp(op, Bp + ((null === gp || void 0 === gp ? void 0 : gp.ignoreCase) ? "i" : "")), this.test = null === gp || void 0 === gp ? void 0 : gp.test, this.flat = bp.get(pp, Zp, this.chunkEnd(Zp + 5e3))
      }
      chunkEnd(pp) {
        return pp >= this.to ? this.to : this.text.lineAt(pp).to
      }
      next() {
        for (;;) {
          let pp = this.re.lastIndex = this.matchPos - this.flat.from,
            op = this.re.exec(this.flat.text);
          if (op && !op[0] && op.index == pp && (this.re.lastIndex = pp + 1, op = this.re.exec(this.flat.text)), op) {
            let pp = this.flat.from + op.index,
              gp = pp + op[0].length;
            if ((this.flat.to >= this.to || op.index + op[0].length <= this.flat.text.length - 10) && (!this.test || this.test(pp, gp, op))) return this.value = {
              from: pp,
              to: gp,
              match: op
            }, this.matchPos = qp(this.text, gp + (pp == gp ? 1 : 0)), this
          }
          if (this.flat.to == this.to) return this.done = !0, this;
          this.flat = bp.get(this.text, this.flat.from, this.chunkEnd(this.flat.from + 2 * this.flat.text.length))
        }
      }
    }

    function qp(pp, op) {
      if (op >= pp.length) return op;
      let gp, Zp = pp.lineAt(op);
      for (; op < Zp.to && (gp = Zp.text.charCodeAt(op - Zp.from)) >= 56320 && gp < 57344;) op++;
      return op
    }
    "undefined" != typeof Symbol && (Ip.prototype[Symbol.iterator] = jp.prototype[Symbol.iterator] = function() {
      return this
    });
    const Cp = {
        highlightWordAroundCursor: !1,
        minSelectionLength: 1,
        maxMatches: 100,
        wholeWords: !1
      },
      ip = Tp.t.define({
        combine: pp => (0, Tp.gb)(pp, Cp, {
          highlightWordAroundCursor: (pp, op) => pp || op,
          minSelectionLength: Math.min,
          maxMatches: Math.min
        })
      });

    function Up(pp) {
      let op = [Sp, vp];
      return pp && op.push(ip.of(pp)), op
    }
    const rp = Zp.c.mark({
        class: "cm-selectionMatch"
      }),
      dp = Zp.c.mark({
        class: "cm-selectionMatch cm-selectionMatch-main"
      });

    function Vp(pp, op, gp, Zp) {
      return (0 == gp || pp(op.sliceDoc(gp - 1, gp)) != Tp.k.Word) && (Zp == op.doc.length || pp(op.sliceDoc(Zp, Zp + 1)) != Tp.k.Word)
    }
    const vp = Zp.o.fromClass(class {
        constructor(pp) {
          this.wZ = this.getDeco(pp)
        }
        update(pp) {
          (pp.selectionSet || pp.docChanged || pp.viewportChanged) && (this.wZ = this.getDeco(pp.view))
        }
        getDeco(pp) {
          let op = pp.state.facet(ip),
            {
              state: gp
            } = pp,
            zp = gp.selection;
          if (zp.tl.length > 1) return Zp.c.none;
          let Op, ap = zp.main,
            Bp = null;
          if (ap.empty) {
            if (!op.highlightWordAroundCursor) return Zp.c.none;
            let pp = gp.wordAt(ap.head);
            if (!pp) return Zp.c.none;
            Bp = gp.charCategorizer(ap.head), Op = gp.sliceDoc(pp.from, pp.to)
          } else {
            let pp = ap.to - ap.from;
            if (pp < op.minSelectionLength || pp > 200) return Zp.c.none;
            if (op.wholeWords) {
              if (Op = gp.sliceDoc(ap.from, ap.to), Bp = gp.charCategorizer(ap.head), !Vp(Bp, gp, ap.from, ap.to) || ! function(pp, op, gp, Zp) {
                  return pp(op.sliceDoc(gp, gp + 1)) == Tp.k.Word && pp(op.sliceDoc(Zp - 1, Zp)) == Tp.k.Word
                }(Bp, gp, ap.from, ap.to)) return Zp.c.none
            } else if (Op = gp.sliceDoc(ap.from, ap.to), !Op) return Zp.c.none
          }
          let Ip = [];
          for (let Tp of pp.ITp) {
            let pp = new Dp(gp.doc, Op, Tp.from, Tp.to);
            for (; !pp.next().done;) {
              let {
                from: Tp,
                to: zp
              } = pp.value;
              if ((!Bp || Vp(Bp, gp, Tp, zp)) && (ap.empty && Tp <= ap.from && zp >= ap.to ? Ip.push(dp.range(Tp, zp)) : (Tp >= ap.to || zp <= ap.from) && Ip.push(rp.range(Tp, zp)), Ip.length > op.maxMatches)) return Zp.c.none
            }
          }
          return Zp.c.set(Ip)
        }
      }, {
        wZ: pp => pp.wZ
      }),
      Sp = Zp.h.baseTheme({
        ".cm-selectionMatch": {
          backgroundColor: "#99ff7780"
        },
        ".cm-searchMatch .cm-selectionMatch": {
          backgroundColor: "transparent"
        }
      });
    const Rp = Tp.t.define({
      combine: pp => (0, Tp.gb)(pp, {
        top: !1,
        caseSensitive: !1,
        literal: !1,
        regexp: !1,
        wholeWord: !1,
        createPanel: pp => new oo(pp),
        scrollToMatch: pp => Zp.h.scrollIntoView(pp)
      })
    });
    class Fp {
      constructor(pp) {
        this.search = pp.search, this.caseSensitive = !!pp.caseSensitive, this.literal = !!pp.literal, this.regexp = !!pp.regexp, this.replace = pp.replace || "", this.valid = !!this.search && (!this.regexp || function(pp) {
          try {
            return new RegExp(pp, Bp), !0
          } catch (op) {
            return !1
          }
        }(this.search)), this.unquoted = this.unquote(this.search), this.wholeWord = !!pp.wholeWord, this.test = pp.test
      }
      unquote(pp) {
        return this.literal ? pp : pp.replace(/\\([nrt\\])/g, ((pp, op) => "n" == op ? "\n" : "r" == op ? "\r" : "t" == op ? "\t" : "\\"))
      }
      eq(pp) {
        return this.search == pp.search && this.replace == pp.replace && this.caseSensitive == pp.caseSensitive && this.regexp == pp.regexp && this.wholeWord == pp.wholeWord && this.test == pp.test
      }
      create() {
        return this.regexp ? new Mp(this) : new sp(this)
      }
      getCursor(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          gp = arguments.length > 2 ? arguments[2] : void 0,
          Zp = pp.doc ? pp : Tp.q.create({
            doc: pp
          });
        return null == gp && (gp = Zp.doc.length), this.regexp ? Jp(this, Zp, op, gp) : yp(this, Zp, op, gp)
      }
    }
    class Ap {
      constructor(pp) {
        this.spec = pp
      }
    }

    function yp(pp, op, gp, Zp) {
      let zp;
      var Op, ap;
      return pp.wholeWord && (Op = op.doc, ap = op.charCategorizer(op.selection.main.head), zp = (pp, op, gp, Zp) => ((Zp > pp || Zp + gp.length < op) && (Zp = Math.max(0, pp - 2), gp = Op.sliceString(Zp, Math.min(Op.length, op + 2))), (ap(Lp(gp, pp - Zp)) != Tp.k.Word || ap(kp(gp, pp - Zp)) != Tp.k.Word) && (ap(kp(gp, op - Zp)) != Tp.k.Word || ap(Lp(gp, op - Zp)) != Tp.k.Word))), pp.test && (zp = function(pp, op, gp) {
        return (Zp, Tp, zp, Op) => {
          if (gp && !gp(Zp, Tp, zp, Op)) return !1;
          let Dp = Zp >= Op && Tp <= Op + zp.length ? zp.slice(Zp - Op, Tp - Op) : op.doc.sliceString(Zp, Tp);
          return pp(Dp, op, Zp, Tp)
        }
      }(pp.test, op, zp)), new Dp(op.doc, pp.unquoted, gp, Zp, pp.caseSensitive ? void 0 : pp => pp.toLowerCase(), zp)
    }
    class sp extends Ap {
      constructor(pp) {
        super(pp)
      }
      nextMatch(pp, op, gp) {
        let Zp = yp(this.spec, pp, gp, pp.doc.length).nextOverlapping();
        if (Zp.done) {
          let gp = Math.min(pp.doc.length, op + this.spec.unquoted.length);
          Zp = yp(this.spec, pp, 0, gp).nextOverlapping()
        }
        return Zp.done || Zp.value.from == op && Zp.value.to == gp ? null : Zp.value
      }
      prevMatchInRange(pp, op, gp) {
        for (let Zp = gp;;) {
          let gp = Math.max(op, Zp - 1e4 - this.spec.unquoted.length),
            Tp = yp(this.spec, pp, gp, Zp),
            zp = null;
          for (; !Tp.nextOverlapping().done;) zp = Tp.value;
          if (zp) return zp;
          if (gp == op) return null;
          Zp -= 1e4
        }
      }
      prevMatch(pp, op, gp) {
        let Zp = this.prevMatchInRange(pp, 0, op);
        return Zp || (Zp = this.prevMatchInRange(pp, Math.max(0, gp - this.spec.unquoted.length), pp.doc.length)), !Zp || Zp.from == op && Zp.to == gp ? null : Zp
      }
      getReplacement(pp) {
        return this.spec.unquote(this.spec.replace)
      }
      matchAll(pp, op) {
        let gp = yp(this.spec, pp, 0, pp.doc.length),
          Zp = [];
        for (; !gp.next().done;) {
          if (Zp.length >= op) return null;
          Zp.push(gp.value)
        }
        return Zp
      }
      highlight(pp, op, gp, Zp) {
        let Tp = yp(this.spec, pp, Math.max(0, op - this.spec.unquoted.length), Math.min(gp + this.spec.unquoted.length, pp.doc.length));
        for (; !Tp.next().done;) Zp(Tp.value.from, Tp.value.to)
      }
    }

    function Jp(pp, op, gp, Zp) {
      let zp;
      var Op;
      return pp.wholeWord && (Op = op.charCategorizer(op.selection.main.head), zp = (pp, op, gp) => !gp[0].length || (Op(Lp(gp.input, gp.index)) != Tp.k.Word || Op(kp(gp.input, gp.index)) != Tp.k.Word) && (Op(kp(gp.input, gp.index + gp[0].length)) != Tp.k.Word || Op(Lp(gp.input, gp.index + gp[0].length)) != Tp.k.Word)), pp.test && (zp = function(pp, op, gp) {
        return (Zp, Tp, zp) => (!gp || gp(Zp, Tp, zp)) && pp(zp[0], op, Zp, Tp)
      }(pp.test, op, zp)), new Ip(op.doc, pp.search, {
        ignoreCase: !pp.caseSensitive,
        test: zp
      }, gp, Zp)
    }

    function Lp(pp, op) {
      return pp.slice((0, Tp.lb)(pp, op, !1), op)
    }

    function kp(pp, op) {
      return pp.slice(op, (0, Tp.lb)(pp, op))
    }
    class Mp extends Ap {
      nextMatch(pp, op, gp) {
        let Zp = Jp(this.spec, pp, gp, pp.doc.length).next();
        return Zp.done && (Zp = Jp(this.spec, pp, 0, op).next()), Zp.done ? null : Zp.value
      }
      prevMatchInRange(pp, op, gp) {
        for (let Zp = 1;; Zp++) {
          let Tp = Math.max(op, gp - 1e4 * Zp),
            zp = Jp(this.spec, pp, Tp, gp),
            Op = null;
          for (; !zp.next().done;) Op = zp.value;
          if (Op && (Tp == op || Op.from > Tp + 10)) return Op;
          if (Tp == op) return null
        }
      }
      prevMatch(pp, op, gp) {
        return this.prevMatchInRange(pp, 0, op) || this.prevMatchInRange(pp, gp, pp.doc.length)
      }
      getReplacement(pp) {
        return this.spec.unquote(this.spec.replace).replace(/\$([$&]|\d+)/g, ((op, gp) => {
          if ("&" == gp) return pp.match[0];
          if ("$" == gp) return "$";
          for (let Zp = gp.length; Zp > 0; Zp--) {
            let op = +gp.slice(0, Zp);
            if (op > 0 && op < pp.match.length) return pp.match[op] + gp.slice(Zp)
          }
          return op
        }))
      }
      matchAll(pp, op) {
        let gp = Jp(this.spec, pp, 0, pp.doc.length),
          Zp = [];
        for (; !gp.next().done;) {
          if (Zp.length >= op) return null;
          Zp.push(gp.value)
        }
        return Zp
      }
      highlight(pp, op, gp, Zp) {
        let Tp = Jp(this.spec, pp, Math.max(0, op - 250), Math.min(gp + 250, pp.doc.length));
        for (; !Tp.next().done;) Zp(Tp.value.from, Tp.value.to)
      }
    }
    const np = Tp.O.define(),
      Xp = Tp.O.define(),
      mp = Tp.S.define({
        create: pp => new Wp(tp(pp).create(), null),
        update(pp, op) {
          for (let gp of op.effects) gp.is(np) ? pp = new Wp(gp.value.create(), pp.panel) : gp.is(Xp) && (pp = new Wp(pp.query, gp.value ? hp : null));
          return pp
        },
        provide: pp => Zp.ib.from(pp, (pp => pp.panel))
      });
    class Wp {
      constructor(pp, op) {
        this.query = pp, this.panel = op
      }
    }
    const cp = Zp.c.mark({
        class: "cm-searchMatch"
      }),
      Gp = Zp.c.mark({
        class: "cm-searchMatch cm-searchMatch-selected"
      }),
      wp = Zp.o.fromClass(class {
        constructor(pp) {
          this.view = pp, this.wZ = this.highlight(pp.state.field(mp))
        }
        update(pp) {
          let op = pp.state.field(mp);
          (op != pp.startState.field(mp) || pp.docChanged || pp.selectionSet || pp.viewportChanged) && (this.wZ = this.highlight(op))
        }
        highlight(pp) {
          let {
            query: op,
            panel: gp
          } = pp;
          if (!gp || !op.spec.valid) return Zp.c.none;
          let {
            view: zp
          } = this, Op = new Tp.C;
          for (let Zp = 0, Tp = zp.ITp, Dp = Tp.length; Zp < Dp; Zp++) {
            let {
              from: pp,
              to: gp
            } = Tp[Zp];
            for (; Zp < Dp - 1 && gp > Tp[Zp + 1].from - 500;) gp = Tp[++Zp].to;
            op.highlight(zp.state, pp, gp, ((pp, op) => {
              let gp = zp.state.selection.tl.some((gp => gp.from == pp && gp.to == op));
              Op.add(pp, op, gp ? Gp : cp)
            }))
          }
          return Op.finish()
        }
      }, {
        wZ: pp => pp.wZ
      });

    function Pp(pp) {
      return op => {
        let gp = op.state.field(mp, !1);
        return gp && gp.query.spec.valid ? pp(op, gp) : Kp(op)
      }
    }
    const Hp = Pp(((pp, op) => {
        let {
          query: gp
        } = op, {
          to: Zp
        } = pp.state.selection.main, zp = gp.nextMatch(pp.state, Zp, Zp);
        if (!zp) return !1;
        let Op = Tp.n.single(zp.from, zp.to),
          Dp = pp.state.facet(Rp);
        return pp.dispatch({
          selection: Op,
          effects: [zo(pp, zp), Dp.scrollToMatch(Op.main, pp)],
          userEvent: "select.search"
        }), fp(pp), !0
      })),
      Yp = Pp(((pp, op) => {
        let {
          query: gp
        } = op, {
          state: Zp
        } = pp, {
          from: zp
        } = Zp.selection.main, Op = gp.prevMatch(Zp, zp, zp);
        if (!Op) return !1;
        let Dp = Tp.n.single(Op.from, Op.to),
          ap = pp.state.facet(Rp);
        return pp.dispatch({
          selection: Dp,
          effects: [zo(pp, Op), ap.scrollToMatch(Dp.main, pp)],
          userEvent: "select.search"
        }), fp(pp), !0
      })),
      xp = Pp(((pp, op) => {
        let {
          query: gp
        } = op, Zp = gp.matchAll(pp.state, 1e3);
        return !(!Zp || !Zp.length) && (pp.dispatch({
          selection: Tp.n.create(Zp.map((pp => Tp.n.range(pp.from, pp.to)))),
          userEvent: "select.search.matches"
        }), !0)
      })),
      Qp = Pp(((pp, op) => {
        let {
          query: gp
        } = op, {
          state: zp
        } = pp, {
          from: Op,
          to: Dp
        } = zp.selection.main;
        if (zp.readOnly) return !1;
        let ap = gp.nextMatch(zp, Op, Op);
        if (!ap) return !1;
        let Bp, Ip, lp = ap,
          bp = [],
          jp = [];
        lp.from == Op && lp.to == Dp && (Ip = zp.toText(gp.getReplacement(lp)), bp.push({
          from: lp.from,
          to: lp.to,
          insert: Ip
        }), lp = gp.nextMatch(zp, lp.from, lp.to), jp.push(Zp.h.announce.of(zp.phrase("replaced match on line $", zp.doc.lineAt(Op).number) + ".")));
        let qp = pp.state.changes(bp);
        return lp && (Bp = Tp.n.single(lp.from, lp.to).map(qp), jp.push(zo(pp, lp)), jp.push(zp.facet(Rp).scrollToMatch(Bp.main, pp))), pp.dispatch({
          changes: qp,
          selection: Bp,
          effects: jp,
          userEvent: "input.replace"
        }), !0
      })),
      Ep = Pp(((pp, op) => {
        let {
          query: gp
        } = op;
        if (pp.state.readOnly) return !1;
        let Tp = gp.matchAll(pp.state, 1e9).map((pp => {
          let {
            from: op,
            to: Zp
          } = pp;
          return {
            from: op,
            to: Zp,
            insert: gp.getReplacement(pp)
          }
        }));
        if (!Tp.length) return !1;
        let zp = pp.state.phrase("replaced $ matches", Tp.length) + ".";
        return pp.dispatch({
          changes: Tp,
          effects: Zp.h.announce.of(zp),
          userEvent: "input.replace.all"
        }), !0
      }));

    function hp(pp) {
      return pp.state.facet(Rp).createPanel(pp)
    }

    function tp(pp, op) {
      var gp, Zp, Tp, zp, Op;
      let Dp = pp.selection.main,
        ap = Dp.empty || Dp.to > Dp.from + 100 ? "" : pp.sliceDoc(Dp.from, Dp.to);
      if (op && !ap) return op;
      let Bp = pp.facet(Rp);
      return new Fp({
        search: (null !== (gp = null === op || void 0 === op ? void 0 : op.literal) && void 0 !== gp ? gp : Bp.literal) ? ap : ap.replace(/\n/g, "\\n"),
        caseSensitive: null !== (Zp = null === op || void 0 === op ? void 0 : op.caseSensitive) && void 0 !== Zp ? Zp : Bp.caseSensitive,
        literal: null !== (Tp = null === op || void 0 === op ? void 0 : op.literal) && void 0 !== Tp ? Tp : Bp.literal,
        regexp: null !== (zp = null === op || void 0 === op ? void 0 : op.regexp) && void 0 !== zp ? zp : Bp.regexp,
        wholeWord: null !== (Op = null === op || void 0 === op ? void 0 : op.wholeWord) && void 0 !== Op ? Op : Bp.wholeWord
      })
    }

    function ep(pp) {
      let op = (0, Zp.B)(pp, hp);
      return op && op.dom.querySelector("[main-field]")
    }

    function fp(pp) {
      let op = ep(pp);
      op && op == pp.root.activeElement && op.select()
    }
    const Kp = pp => {
        let op = pp.state.field(mp, !1);
        if (op && op.panel) {
          let gp = ep(pp);
          if (gp && gp != pp.root.activeElement) {
            let Zp = tp(pp.state, op.query.spec);
            Zp.valid && pp.dispatch({
              effects: np.of(Zp)
            }), gp.focus(), gp.select()
          }
        } else pp.dispatch({
          effects: [Xp.of(!0), op ? np.of(tp(pp.state, op.query.spec)) : Tp.O.appendConfig.of(Do)]
        });
        return !0
      },
      Np = pp => {
        let op = pp.state.field(mp, !1);
        if (!op || !op.panel) return !1;
        let gp = (0, Zp.B)(pp, hp);
        return gp && gp.dom.contains(pp.root.activeElement) && pp.focus(), pp.dispatch({
          effects: Xp.of(!1)
        }), !0
      },
      po = [{
        key: "Mod-f",
        run: Kp,
        scope: "editor search-panel"
      }, {
        key: "F3",
        run: Hp,
        shift: Yp,
        scope: "editor search-panel",
        preventDefault: !0
      }, {
        key: "Mod-g",
        run: Hp,
        shift: Yp,
        scope: "editor search-panel",
        preventDefault: !0
      }, {
        key: "Escape",
        run: Np,
        scope: "editor search-panel"
      }, {
        key: "Mod-Shift-l",
        run: pp => {
          let {
            state: op,
            dispatch: gp
          } = pp, Zp = op.selection;
          if (Zp.tl.length > 1 || Zp.main.empty) return !1;
          let {
            from: zp,
            to: Op
          } = Zp.main, ap = [], Bp = 0;
          for (let Ip = new Dp(op.doc, op.sliceDoc(zp, Op)); !Ip.next().done;) {
            if (ap.length > 1e3) return !1;
            Ip.value.from == zp && (Bp = ap.length), ap.push(Tp.n.range(Ip.value.from, Ip.value.to))
          }
          return gp(op.update({
            selection: Tp.n.create(ap, Bp),
            userEvent: "select.search.matches"
          })), !0
        }
      }, {
        key: "Mod-Alt-g",
        run: pp => {
          let {
            state: op
          } = pp, gp = String(op.doc.lineAt(pp.state.selection.main.head).number), {
            close: zp,
            result: Op
          } = (0, Zp.fb)(pp, {
            label: op.phrase("Go to line"),
            input: {
              type: "text",
              name: "line",
              value: gp
            },
            focus: !0,
            submitLabel: op.phrase("go")
          });
          return Op.then((gp => {
            let Op = gp && /^([+-])?(\d+)?(:\d+)?(%)?$/.exec(gp.elements.line.value);
            if (!Op) return void pp.dispatch({
              effects: zp
            });
            let Dp = op.doc.lineAt(op.selection.main.head),
              [, ap, Bp, Ip, lp] = Op,
              bp = Ip ? +Ip.slice(1) : 0,
              jp = Bp ? +Bp : Dp.number;
            if (Bp && lp) {
              let pp = jp / 100;
              ap && (pp = pp * ("-" == ap ? -1 : 1) + Dp.number / op.doc.lines), jp = Math.round(op.doc.lines * pp)
            } else Bp && ap && (jp = jp * ("-" == ap ? -1 : 1) + Dp.number);
            let qp = op.doc.line(Math.max(1, Math.min(op.doc.lines, jp))),
              Cp = Tp.n.cursor(qp.from + Math.max(0, Math.min(bp, qp.length)));
            pp.dispatch({
              effects: [zp, Zp.h.scrollIntoView(Cp.from, {
                y: "center"
              })],
              selection: Cp
            })
          })), !0
        }
      }, {
        key: "Mod-d",
        run: pp => {
          let {
            state: op,
            dispatch: gp
          } = pp, {
            tl: zp
          } = op.selection;
          if (zp.some((pp => pp.from === pp.to))) return (pp => {
            let {
              state: op,
              dispatch: gp
            } = pp, {
              selection: Zp
            } = op, zp = Tp.n.create(Zp.tl.map((pp => op.wordAt(pp.head) || Tp.n.cursor(pp.head))), Zp.mainIndex);
            return !zp.eq(Zp) && (gp(op.update({
              selection: zp
            })), !0)
          })({
            state: op,
            dispatch: gp
          });
          let Op = op.sliceDoc(zp[0].from, zp[0].to);
          if (op.selection.tl.some((pp => op.sliceDoc(pp.from, pp.to) != Op))) return !1;
          let ap = function(pp, op) {
            let {
              main: gp,
              tl: Zp
            } = pp.selection, Tp = pp.wordAt(gp.head), zp = Tp && Tp.from == gp.from && Tp.to == gp.to;
            for (let Op = !1, ap = new Dp(pp.doc, op, Zp[Zp.length - 1].to);;) {
              if (ap.next(), !ap.done) {
                if (Op && Zp.some((pp => pp.from == ap.value.from))) continue;
                if (zp) {
                  let op = pp.wordAt(ap.value.from);
                  if (!op || op.from != ap.value.from || op.to != ap.value.to) continue
                }
                return ap.value
              }
              if (Op) return null;
              ap = new Dp(pp.doc, op, 0, Math.max(0, Zp[Zp.length - 1].from - 1)), Op = !0
            }
          }(op, Op);
          return !!ap && (gp(op.update({
            selection: op.selection.addRange(Tp.n.range(ap.from, ap.to), !1),
            effects: Zp.h.scrollIntoView(ap.to)
          })), !0)
        },
        preventDefault: !0
      }];
    class oo {
      constructor(pp) {
        this.view = pp;
        let op = this.query = pp.state.field(mp).query.spec;

        function gp(pp, op, gp) {
          return (0, zp.c)("button", {
            class: "cm-button",
            name: pp,
            onclick: op,
            type: "button"
          }, gp)
        }
        this.commit = this.commit.bind(this), this.searchField = (0, zp.c)("input", {
          value: op.search,
          placeholder: go(pp, "Find"),
          "aria-label": go(pp, "Find"),
          class: "cm-textfield",
          name: "search",
          form: "",
          "main-field": "true",
          onchange: this.commit,
          onkeyup: this.commit
        }), this.replaceField = (0, zp.c)("input", {
          value: op.replace,
          placeholder: go(pp, "Replace"),
          "aria-label": go(pp, "Replace"),
          class: "cm-textfield",
          name: "replace",
          form: "",
          onchange: this.commit,
          onkeyup: this.commit
        }), this.caseField = (0, zp.c)("input", {
          type: "checkbox",
          name: "case",
          form: "",
          checked: op.caseSensitive,
          onchange: this.commit
        }), this.reField = (0, zp.c)("input", {
          type: "checkbox",
          name: "re",
          form: "",
          checked: op.regexp,
          onchange: this.commit
        }), this.wordField = (0, zp.c)("input", {
          type: "checkbox",
          name: "word",
          form: "",
          checked: op.wholeWord,
          onchange: this.commit
        }), this.dom = (0, zp.c)("div", {
          onkeydown: pp => this.keydown(pp),
          class: "cm-search"
        }, [this.searchField, gp("next", (() => Hp(pp)), [go(pp, "next")]), gp("prev", (() => Yp(pp)), [go(pp, "previous")]), gp("select", (() => xp(pp)), [go(pp, "all")]), (0, zp.c)("label", null, [this.caseField, go(pp, "match case")]), (0, zp.c)("label", null, [this.reField, go(pp, "regexp")]), (0, zp.c)("label", null, [this.wordField, go(pp, "by word")]), ...pp.state.readOnly ? [] : [(0, zp.c)("br"), this.replaceField, gp("replace", (() => Qp(pp)), [go(pp, "replace")]), gp("replaceAll", (() => Ep(pp)), [go(pp, "replace all")])], (0, zp.c)("button", {
          name: "close",
          onclick: () => Np(pp),
          "aria-label": go(pp, "close"),
          type: "button"
        }, ["\xd7"])])
      }
      commit() {
        let pp = new Fp({
          search: this.searchField.value,
          caseSensitive: this.caseField.checked,
          regexp: this.reField.checked,
          wholeWord: this.wordField.checked,
          replace: this.replaceField.value
        });
        pp.eq(this.query) || (this.query = pp, this.view.dispatch({
          effects: np.of(pp)
        }))
      }
      keydown(pp) {
        (0, Zp.eb)(this.view, pp, "search-panel") ? pp.preventDefault(): 13 == pp.keyCode && pp.target == this.searchField ? (pp.preventDefault(), (pp.shiftKey ? Yp : Hp)(this.view)) : 13 == pp.keyCode && pp.target == this.replaceField && (pp.preventDefault(), Qp(this.view))
      }
      update(pp) {
        for (let op of pp.transactions)
          for (let pp of op.effects) pp.is(np) && !pp.value.eq(this.query) && this.setQuery(pp.value)
      }
      setQuery(pp) {
        this.query = pp, this.searchField.value = pp.search, this.replaceField.value = pp.replace, this.caseField.checked = pp.caseSensitive, this.reField.checked = pp.regexp, this.wordField.checked = pp.wholeWord
      }
      mount() {
        this.searchField.select()
      }
      get pos() {
        return 80
      }
      get top() {
        return this.view.state.facet(Rp).top
      }
    }

    function go(pp, op) {
      return pp.state.phrase(op)
    }
    const Zo = 30,
      To = /[\s\.,:;?!]/;

    function zo(pp, op) {
      let {
        from: gp,
        to: Tp
      } = op, zp = pp.state.doc.lineAt(gp), Op = pp.state.doc.lineAt(Tp).to, Dp = Math.max(zp.from, gp - Zo), ap = Math.min(Op, Tp + Zo), Bp = pp.state.sliceDoc(Dp, ap);
      if (Dp != zp.from)
        for (let Zp = 0; Zp < Zo; Zp++)
          if (!To.test(Bp[Zp + 1]) && To.test(Bp[Zp])) {
            Bp = Bp.slice(Zp);
            break
          } if (ap != Op)
        for (let Zp = Bp.length - 1; Zp > Bp.length - Zo; Zp--)
          if (!To.test(Bp[Zp - 1]) && To.test(Bp[Zp])) {
            Bp = Bp.slice(0, Zp);
            break
          } return Zp.h.announce.of(`${pp.state.phrase("current match")}. ${Bp} ${pp.state.phrase("on line")} ${zp.number}.`)
    }
    const Oo = Zp.h.baseTheme({
        ".cm-panel.cm-search": {
          padding: "2px 6px 4px",
          position: "relative",
          "& [name=close]": {
            position: "absolute",
            top: "0",
            right: "4px",
            backgroundColor: "inherit",
            border: "none",
            font: "inherit",
            padding: 0,
            margin: 0
          },
          "& input, & button, & label": {
            margin: ".2em .6em .2em 0"
          },
          "& input[type=checkbox]": {
            marginRight: ".2em"
          },
          "& label": {
            fontSize: "80%",
            whiteSpace: "pre"
          }
        },
        "&light .cm-searchMatch": {
          backgroundColor: "#ffff0054"
        },
        "&dark .cm-searchMatch": {
          backgroundColor: "#00ffff8a"
        },
        "&light .cm-searchMatch-selected": {
          backgroundColor: "#ff6a0054"
        },
        "&dark .cm-searchMatch-selected": {
          backgroundColor: "#ff00ff8a"
        }
      }),
      Do = [mp, Tp.z.low(wp), Oo]
  },
  54607: (pp, op, gp) => {
    gp.d(op, {
      c: () => Mp,
      d: () => Io,
      h: () => JT,
      l: () => aO,
      o: () => No,
      q: () => Lp,
      t: () => Mz,
      w: () => NT,
      x: () => az,
      B: () => Nz,
      E: () => ez,
      G: () => jO,
      K: () => Vz,
      I: () => nO,
      L: () => iz,
      P: () => tz,
      R: () => cT,
      S: () => JO,
      V: () => to,
      Z: () => Fz,
      ab: () => Jz,
      eb: () => PT,
      fb: () => TO,
      ib: () => ZO,
      kb: () => uz
    });
    for (var Zp = gp(54601), Tp = gp(54615), zp = {
        8: "Backspace",
        9: "Tab",
        10: "Enter",
        12: "NumLock",
        13: "Enter",
        16: "Shift",
        17: "Control",
        18: "Alt",
        20: "CapsLock",
        27: "Escape",
        32: " ",
        33: "PageUp",
        34: "PageDown",
        35: "End",
        36: "Home",
        37: "ArrowLeft",
        38: "ArrowUp",
        39: "ArrowRight",
        40: "ArrowDown",
        44: "PrintScreen",
        45: "Insert",
        46: "Delete",
        59: ";",
        61: "=",
        91: "Meta",
        92: "Meta",
        106: "*",
        107: "+",
        108: ",",
        109: "-",
        110: ".",
        111: "/",
        144: "NumLock",
        145: "ScrollLock",
        160: "Shift",
        161: "Shift",
        162: "Control",
        163: "Control",
        164: "Alt",
        165: "Alt",
        173: "-",
        186: ";",
        187: "=",
        188: ",",
        189: "-",
        190: ".",
        191: "/",
        192: "`",
        219: "[",
        220: "\\",
        221: "]",
        222: "'"
      }, Op = {
        48: ")",
        49: "!",
        50: "@",
        51: "#",
        52: "$",
        53: "%",
        54: "^",
        55: "&",
        56: "*",
        57: "(",
        59: ":",
        61: "+",
        173: "_",
        186: ":",
        187: "+",
        188: "<",
        189: "_",
        190: ">",
        191: "?",
        192: "~",
        219: "{",
        220: "|",
        221: "}",
        222: '"'
      }, Dp = "undefined" != typeof navigator && /Mac/.test(navigator.platform), ap = "undefined" != typeof navigator && /MSIE \d|Trident\/(?:[7-9]|\d{2,})\..*rv:(\d+)/.exec(navigator.userAgent), Bp = 0; Bp < 10; Bp++) zp[48 + Bp] = zp[96 + Bp] = String(Bp);
    for (Bp = 1; Bp <= 24; Bp++) zp[Bp + 111] = "F" + Bp;
    for (Bp = 65; Bp <= 90; Bp++) zp[Bp] = String.fromCharCode(Bp + 32), Op[Bp] = String.fromCharCode(Bp);
    for (var Ip in zp) Op.hasOwnProperty(Ip) || (Op[Ip] = zp[Ip]);
    var lp = gp(54620);
    let bp = "undefined" != typeof navigator ? navigator : {
        userAgent: "",
        vendor: "",
        platform: ""
      },
      jp = "undefined" != typeof document ? document : {
        documentElement: {
          style: {}
        }
      };
    const qp = /Edge\/(\d+)/.exec(bp.userAgent),
      Cp = /MSIE \d/.test(bp.userAgent),
      ip = /Trident\/(?:[7-9]|\d{2,})\..*rv:(\d+)/.exec(bp.userAgent),
      Up = !!(Cp || ip || qp),
      rp = !Up && /gecko\/(\d+)/i.test(bp.userAgent),
      dp = !Up && /Chrome\/(\d+)/.exec(bp.userAgent),
      Vp = "webkitFontSmoothing" in jp.documentElement.style,
      vp = !Up && /Apple Computer/.test(bp.vendor),
      Sp = vp && (/Mobile\/\w+/.test(bp.userAgent) || bp.maxTouchPoints > 2);
    var Rp = {
      mac: Sp || /Mac/.test(bp.platform),
      windows: /Win/.test(bp.platform),
      linux: /Linux|X11/.test(bp.platform),
      ie: Up,
      ie_version: Cp ? jp.documentMode || 6 : ip ? +ip[1] : qp ? +qp[1] : 0,
      gecko: rp,
      gecko_version: rp ? +(/Firefox\/(\d+)/.exec(bp.userAgent) || [0, 0])[1] : 0,
      chrome: !!dp,
      chrome_version: dp ? +dp[1] : 0,
      ios: Sp,
      android: /Android\b/.test(bp.userAgent),
      webkit: Vp,
      webkit_version: Vp ? +(/\bAppleWebKit\/(\d+)/.exec(bp.userAgent) || [0, 0])[1] : 0,
      safari: vp,
      safari_version: vp ? +(/\bVersion\/(\d+(\.\d+)?)/.exec(bp.userAgent) || [0, 0])[1] : 0,
      tabSize: null != jp.documentElement.style.tabSize ? "tab-size" : "-moz-tab-size"
    };

    function Fp(pp, op) {
      for (let gp in pp) "class" == gp && op.class ? op.class += " " + pp.class : "style" == gp && op.style ? op.style += ";" + pp.style : op[gp] = pp[gp];
      return op
    }
    const Ap = Object.create(null);

    function yp(pp, op, gp) {
      if (pp == op) return !0;
      pp || (pp = Ap), op || (op = Ap);
      let Zp = Object.keys(pp),
        Tp = Object.keys(op);
      if (Zp.length - (gp && Zp.indexOf(gp) > -1 ? 1 : 0) != Tp.length - (gp && Tp.indexOf(gp) > -1 ? 1 : 0)) return !1;
      for (let zp of Zp)
        if (zp != gp && (-1 == Tp.indexOf(zp) || pp[zp] !== op[zp])) return !1;
      return !0
    }

    function sp(pp, op, gp) {
      let Zp = !1;
      if (op)
        for (let Tp in op) gp && Tp in gp || (Zp = !0, "style" == Tp ? pp.style.cssText = "" : pp.removeAttribute(Tp));
      if (gp)
        for (let Tp in gp) op && op[Tp] == gp[Tp] || (Zp = !0, "style" == Tp ? pp.style.cssText = gp[Tp] : pp.setAttribute(Tp, gp[Tp]));
      return Zp
    }

    function Jp(pp) {
      let op = Object.create(null);
      for (let gp = 0; gp < pp.attributes.length; gp++) {
        let Zp = pp.attributes[gp];
        op[Zp.name] = Zp.value
      }
      return op
    }
    class Lp {
      eq(pp) {
        return !1
      }
      updateDOM(pp, op, gp) {
        return !1
      }
      compare(pp) {
        return this == pp || this.constructor == pp.constructor && this.eq(pp)
      }
      get estimatedHeight() {
        return -1
      }
      get lineBreaks() {
        return 0
      }
      ignoreEvent(pp) {
        return !0
      }
      coordsAt(pp, op, gp) {
        return null
      }
      get isHidden() {
        return !1
      }
      get editable() {
        return !1
      }
      destroy(pp) {}
    }
    var kp = function(pp) {
      return pp[pp.Text = 0] = "Text", pp[pp.WidgetBefore = 1] = "WidgetBefore", pp[pp.WidgetAfter = 2] = "WidgetAfter", pp[pp.WidgetRange = 3] = "WidgetRange", pp
    }(kp || (kp = {}));
    class Mp extends Zp.K {
      constructor(pp, op, gp, Zp) {
        super(), this.startSide = pp, this.endSide = op, this.widget = gp, this.spec = Zp
      }
      get heightRelevant() {
        return !1
      }
      static mark(pp) {
        return new np(pp)
      }
      static widget(pp) {
        let op = Math.max(-1e4, Math.min(1e4, pp.side || 0)),
          gp = !!pp.block;
        return op += gp && !pp.inlineOrder ? op > 0 ? 3e8 : -4e8 : op > 0 ? 1e8 : -1e8, new mp(pp, op, op, gp, pp.widget || null, !1)
      }
      static replace(pp) {
        let op, gp, Zp = !!pp.block;
        if (pp.isBlockGap) op = -5e8, gp = 4e8;
        else {
          let {
            start: Tp,
            end: zp
          } = Wp(pp, Zp);
          op = (Tp ? Zp ? -3e8 : -1 : 5e8) - 1, gp = 1 + (zp ? Zp ? 2e8 : 1 : -6e8)
        }
        return new mp(pp, op, gp, Zp, pp.widget || null, !0)
      }
      static line(pp) {
        return new Xp(pp)
      }
      static set(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return Zp.G.of(pp, op)
      }
      hasHeight() {
        return !!this.widget && this.widget.estimatedHeight > -1
      }
    }
    Mp.none = Zp.G.empty;
    class np extends Mp {
      constructor(pp) {
        let {
          start: op,
          end: gp
        } = Wp(pp);
        super(op ? -1 : 5e8, gp ? 1 : -6e8, null, pp), this.tagName = pp.tagName || "span", this.attrs = pp.class && pp.attributes ? Fp(pp.attributes, {
          class: pp.class
        }) : pp.class ? {
          class: pp.class
        } : pp.attributes || Ap
      }
      eq(pp) {
        return this == pp || pp instanceof np && this.tagName == pp.tagName && yp(this.attrs, pp.attrs)
      }
      range(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : pp;
        if (pp >= op) throw new RangeError("Mark decorations may not be empty");
        return super.range(pp, op)
      }
    }
    np.prototype.point = !1;
    class Xp extends Mp {
      constructor(pp) {
        super(-2e8, -2e8, null, pp)
      }
      eq(pp) {
        return pp instanceof Xp && this.spec.class == pp.spec.class && yp(this.spec.attributes, pp.spec.attributes)
      }
      range(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : pp;
        if (op != pp) throw new RangeError("Line decoration ranges must be zero-length");
        return super.range(pp, op)
      }
    }
    Xp.prototype.mapMode = Zp.x.TrackBefore, Xp.prototype.point = !0;
    class mp extends Mp {
      constructor(pp, op, gp, Tp, zp, Op) {
        super(op, gp, zp, pp), this.block = Tp, this.isReplace = Op, this.mapMode = Tp ? op <= 0 ? Zp.x.TrackBefore : Zp.x.TrackAfter : Zp.x.TrackDel
      }
      get type() {
        return this.startSide != this.endSide ? kp.WidgetRange : this.startSide <= 0 ? kp.WidgetBefore : kp.WidgetAfter
      }
      get heightRelevant() {
        return this.block || !!this.widget && (this.widget.estimatedHeight >= 5 || this.widget.lineBreaks > 0)
      }
      eq(pp) {
        return pp instanceof mp && (op = this.widget, gp = pp.widget, op == gp || !!(op && gp && op.compare(gp))) && this.block == pp.block && this.startSide == pp.startSide && this.endSide == pp.endSide;
        var op, gp
      }
      range(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : pp;
        if (this.isReplace && (pp > op || pp == op && this.startSide > 0 && this.endSide <= 0)) throw new RangeError("Invalid range for replacement decoration");
        if (!this.isReplace && op != pp) throw new RangeError("Widget decorations can only have zero-length ranges");
        return super.range(pp, op)
      }
    }

    function Wp(pp) {
      let op = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
        {
          inclusiveStart: gp,
          inclusiveEnd: Zp
        } = pp;
      return null == gp && (gp = pp.inclusive), null == Zp && (Zp = pp.inclusive), {
        start: null !== gp && void 0 !== gp ? gp : op,
        end: null !== Zp && void 0 !== Zp ? Zp : op
      }
    }

    function cp(pp, op, gp) {
      let Zp = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        Tp = gp.length - 1;
      Tp >= 0 && gp[Tp] + Zp >= pp ? gp[Tp] = Math.max(gp[Tp], op) : gp.push(pp, op)
    }
    mp.prototype.point = !0;
    class Gp extends Zp.K {
      constructor(pp, op) {
        super(), this.tagName = pp, this.attributes = op
      }
      eq(pp) {
        return pp == this || pp instanceof Gp && this.tagName == pp.tagName && yp(this.attributes, pp.attributes)
      }
      static create(pp) {
        return new Gp(pp.tagName, pp.attributes || Ap)
      }
      static set(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return Zp.G.of(pp, op)
      }
    }

    function wp(pp) {
      let op;
      return op = 11 == pp.nodeType ? pp.getSelection ? pp : pp.ownerDocument : pp, op.getSelection()
    }

    function Pp(pp, op) {
      return !!op && (pp == op || pp.contains(1 != op.nodeType ? op.parentNode : op))
    }

    function Hp(pp, op) {
      if (!op.anchorNode) return !1;
      try {
        return Pp(pp, op.anchorNode)
      } catch (gp) {
        return !1
      }
    }

    function Yp(pp) {
      return 3 == pp.nodeType ? To(pp, 0, pp.nodeValue.length).getClientRects() : 1 == pp.nodeType ? pp.getClientRects() : []
    }

    function xp(pp, op, gp, Zp) {
      return !!gp && (hp(pp, op, gp, Zp, -1) || hp(pp, op, gp, Zp, 1))
    }

    function Qp(pp) {
      for (var op = 0;; op++)
        if (!(pp = pp.previousSibling)) return op
    }

    function Ep(pp) {
      return 1 == pp.nodeType && /^(DIV|P|LI|UL|OL|BLOCKQUOTE|DD|DT|H\d|SECTION|PRE)$/.test(pp.nodeName)
    }

    function hp(pp, op, gp, Zp, Tp) {
      for (;;) {
        if (pp == gp && op == Zp) return !0;
        if (op == (Tp < 0 ? 0 : tp(pp))) {
          if ("DIV" == pp.nodeName) return !1;
          let gp = pp.parentNode;
          if (!gp || 1 != gp.nodeType) return !1;
          op = Qp(pp) + (Tp < 0 ? 0 : 1), pp = gp
        } else {
          if (1 != pp.nodeType) return !1;
          if (1 == (pp = pp.childNodes[op + (Tp < 0 ? -1 : 0)]).nodeType && "false" == pp.contentEditable) return !1;
          op = Tp < 0 ? tp(pp) : 0
        }
      }
    }

    function tp(pp) {
      return 3 == pp.nodeType ? pp.nodeValue.length : pp.childNodes.length
    }

    function ep(pp, op) {
      let gp = op ? pp.left : pp.right;
      return {
        left: gp,
        right: gp,
        top: pp.top,
        bottom: pp.bottom
      }
    }

    function fp(pp) {
      let op = pp.visualViewport;
      return op ? {
        left: 0,
        right: op.width,
        top: 0,
        bottom: op.height
      } : {
        left: 0,
        right: pp.innerWidth,
        top: 0,
        bottom: pp.innerHeight
      }
    }

    function Kp(pp, op) {
      let gp = op.width / pp.offsetWidth,
        Zp = op.height / pp.offsetHeight;
      return (gp > .995 && gp < 1.005 || !isFinite(gp) || Math.abs(op.width - pp.offsetWidth) < 1) && (gp = 1), (Zp > .995 && Zp < 1.005 || !isFinite(Zp) || Math.abs(op.height - pp.offsetHeight) < 1) && (Zp = 1), {
        scaleX: gp,
        scaleY: Zp
      }
    }

    function Np(pp) {
      let op = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
        gp = pp.ownerDocument,
        Zp = null,
        Tp = null;
      for (let zp = pp.parentNode; zp && (zp != gp.body && (op && !Zp || !Tp));)
        if (1 == zp.nodeType) !Tp && zp.scrollHeight > zp.clientHeight && (Tp = zp), op && !Zp && zp.scrollWidth > zp.clientWidth && (Zp = zp), zp = zp.assignedSlot || zp.parentNode;
        else {
          if (11 != zp.nodeType) break;
          zp = zp.host
        } return {
        x: Zp,
        y: Tp
      }
    }
    Gp.prototype.startSide = Gp.prototype.endSide = -1;
    class po {
      constructor() {
        this.anchorNode = null, this.anchorOffset = 0, this.focusNode = null, this.focusOffset = 0
      }
      eq(pp) {
        return this.anchorNode == pp.anchorNode && this.anchorOffset == pp.anchorOffset && this.focusNode == pp.focusNode && this.focusOffset == pp.focusOffset
      }
      setRange(pp) {
        let {
          anchorNode: op,
          focusNode: gp
        } = pp;
        this.set(op, Math.min(pp.anchorOffset, op ? tp(op) : 0), gp, Math.min(pp.focusOffset, gp ? tp(gp) : 0))
      }
      set(pp, op, gp, Zp) {
        this.anchorNode = pp, this.anchorOffset = op, this.focusNode = gp, this.focusOffset = Zp
      }
    }
    let oo, go = null;

    function Zo(pp) {
      if (pp.setActive) return pp.setActive();
      if (go) return pp.focus(go);
      let op = [];
      for (let gp = pp; gp && (op.push(gp, gp.scrollTop, gp.scrollLeft), gp != gp.ownerDocument); gp = gp.parentNode);
      if (pp.focus(null == go ? {
          get preventScroll() {
            return go = {
              preventScroll: !0
            }, !0
          }
        } : void 0), !go) {
        go = !1;
        for (let pp = 0; pp < op.length;) {
          let gp = op[pp++],
            Zp = op[pp++],
            Tp = op[pp++];
          gp.scrollTop != Zp && (gp.scrollTop = Zp), gp.scrollLeft != Tp && (gp.scrollLeft = Tp)
        }
      }
    }

    function To(pp, op) {
      let gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : op,
        Zp = oo || (oo = document.createRange());
      return Zp.setEnd(pp, gp), Zp.setStart(pp, op), Zp
    }

    function zo(pp, op, gp, Zp) {
      let Tp = {
        key: op,
        code: op,
        keyCode: gp,
        which: gp,
        cancelable: !0
      };
      Zp && ({
        altKey: Tp.altKey,
        ctrlKey: Tp.ctrlKey,
        shiftKey: Tp.shiftKey,
        metaKey: Tp.metaKey
      } = Zp);
      let zp = new KeyboardEvent("keydown", Tp);
      zp.synthetic = !0, pp.dispatchEvent(zp);
      let Op = new KeyboardEvent("keyup", Tp);
      return Op.synthetic = !0, pp.dispatchEvent(Op), zp.defaultPrevented || Op.defaultPrevented
    }

    function Oo(pp) {
      return pp instanceof Window ? pp.pageYOffset > Math.max(0, pp.document.documentElement.scrollHeight - pp.innerHeight - 4) : pp.scrollTop > Math.max(1, pp.scrollHeight - pp.clientHeight - 4)
    }

    function Do(pp, op) {
      for (let gp = pp, Zp = op;;) {
        if (3 == gp.nodeType && Zp > 0) return {
          node: gp,
          offset: Zp
        };
        if (1 == gp.nodeType && Zp > 0) {
          if ("false" == gp.contentEditable) return null;
          gp = gp.childNodes[Zp - 1], Zp = tp(gp)
        } else {
          if (!gp.parentNode || Ep(gp)) return null;
          Zp = Qp(gp), gp = gp.parentNode
        }
      }
    }

    function ao(pp, op) {
      for (let gp = pp, Zp = op;;) {
        if (3 == gp.nodeType && Zp < gp.nodeValue.length) return {
          node: gp,
          offset: Zp
        };
        if (1 == gp.nodeType && Zp < gp.childNodes.length) {
          if ("false" == gp.contentEditable) return null;
          gp = gp.childNodes[Zp], Zp = 0
        } else {
          if (!gp.parentNode || Ep(gp)) return null;
          Zp = Qp(gp) + 1, gp = gp.parentNode
        }
      }
    }
    Rp.safari && Rp.safari_version >= 26 && (go = !1);
    class Bo {
      constructor(pp, op) {
        let gp = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        this.node = pp, this.offset = op, this.precise = gp
      }
      static before(pp, op) {
        return new Bo(pp.parentNode, Qp(pp), op)
      }
      static after(pp, op) {
        return new Bo(pp.parentNode, Qp(pp) + 1, op)
      }
    }
    var Io = function(pp) {
      return pp[pp.LTR = 0] = "LTR", pp[pp.RTL = 1] = "RTL", pp
    }(Io || (Io = {}));
    const bo = Io.LTR,
      jo = Io.RTL;

    function qo(pp) {
      let op = [];
      for (let gp = 0; gp < pp.length; gp++) op.push(1 << +pp[gp]);
      return op
    }
    const Co = qo("88888888888888888888888888888888888666888888787833333333337888888000000000000000000000000008888880000000000000000000000000088888888888888888888888888888888888887866668888088888663380888308888800000000000000000000000800000000000000000000000000000008"),
      io = qo("4444448826627288999999999992222222222222222222222222222222222222222222222229999999999999999999994444444444644222822222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222999999949999999229989999223333333333"),
      Uo = Object.create(null),
      ro = [];
    for (let XO of ["()", "[]", "{}"]) {
      let pp = XO.charCodeAt(0),
        op = XO.charCodeAt(1);
      Uo[pp] = op, Uo[op] = -pp
    }

    function Vo(pp) {
      return pp <= 247 ? Co[pp] : 1424 <= pp && pp <= 1524 ? 2 : 1536 <= pp && pp <= 1785 ? io[pp - 1536] : 1774 <= pp && pp <= 2220 ? 4 : 8192 <= pp && pp <= 8204 ? 256 : 64336 <= pp && pp <= 65023 ? 4 : 1
    }
    const vo = /[\u0590-\u05f4\u0600-\u06ff\u0700-\u08ac\ufb50-\ufdff]/;
    class So {
      get dir() {
        return this.level % 2 ? jo : bo
      }
      constructor(pp, op, gp) {
        this.from = pp, this.to = op, this.level = gp
      }
      side(pp, op) {
        return this.dir == op == pp ? this.to : this.from
      }
      forward(pp, op) {
        return pp == (this.dir == op)
      }
      static find(pp, op, gp, Zp) {
        let Tp = -1;
        for (let zp = 0; zp < pp.length; zp++) {
          let Op = pp[zp];
          if (Op.from <= op && Op.to >= op) {
            if (Op.level == gp) return zp;
            (Tp < 0 || (0 != Zp ? Zp < 0 ? Op.from < op : Op.to > op : pp[Tp].level > Op.level)) && (Tp = zp)
          }
        }
        if (Tp < 0) throw new RangeError("Index out of range");
        return Tp
      }
    }

    function Ro(pp, op) {
      if (pp.length != op.length) return !1;
      for (let gp = 0; gp < pp.length; gp++) {
        let Zp = pp[gp],
          Tp = op[gp];
        if (Zp.from != Tp.from || Zp.to != Tp.to || Zp.direction != Tp.direction || !Ro(Zp.inner, Tp.inner)) return !1
      }
      return !0
    }
    const Fo = [];

    function Ao(pp, op, gp, Zp, Tp, zp, Op) {
      let Dp = Zp % 2 ? 2 : 1;
      if (Zp % 2 == Tp % 2)
        for (let ap = op, Bp = 0; ap < gp;) {
          let op = !0,
            Ip = !1;
          if (Bp == zp.length || ap < zp[Bp].from) {
            let pp = Fo[ap];
            pp != Dp && (op = !1, Ip = 16 == pp)
          }
          let lp = op || 1 != Dp ? null : [],
            bp = op ? Zp : Zp + 1,
            jp = ap;
          pp: for (;;)
            if (Bp < zp.length && jp == zp[Bp].from) {
              if (Ip) break pp;
              let qp = zp[Bp];
              if (!op)
                for (let pp = qp.to, op = Bp + 1;;) {
                  if (pp == gp) break pp;
                  if (!(op < zp.length && zp[op].from == pp)) {
                    if (Fo[pp] == Dp) break pp;
                    break
                  }
                  pp = zp[op++].to
                }
              if (Bp++, lp) lp.push(qp);
              else {
                qp.from > ap && Op.push(new So(ap, qp.from, bp)), yo(pp, qp.direction == bo != !(bp % 2) ? Zp + 1 : Zp, Tp, qp.inner, qp.from, qp.to, Op), ap = qp.to
              }
              jp = qp.to
            } else {
              if (jp == gp || (op ? Fo[jp] != Dp : Fo[jp] == Dp)) break;
              jp++
            } lp ? Ao(pp, ap, jp, Zp + 1, Tp, lp, Op) : ap < jp && Op.push(new So(ap, jp, bp)), ap = jp
        } else
          for (let ap = gp, Bp = zp.length; ap > op;) {
            let gp = !0,
              Ip = !1;
            if (!Bp || ap > zp[Bp - 1].to) {
              let pp = Fo[ap - 1];
              pp != Dp && (gp = !1, Ip = 16 == pp)
            }
            let lp = gp || 1 != Dp ? null : [],
              bp = gp ? Zp : Zp + 1,
              jp = ap;
            pp: for (;;)
              if (Bp && jp == zp[Bp - 1].to) {
                if (Ip) break pp;
                let qp = zp[--Bp];
                if (!gp)
                  for (let pp = qp.from, gp = Bp;;) {
                    if (pp == op) break pp;
                    if (!gp || zp[gp - 1].to != pp) {
                      if (Fo[pp - 1] == Dp) break pp;
                      break
                    }
                    pp = zp[--gp].from
                  }
                if (lp) lp.push(qp);
                else {
                  qp.to < ap && Op.push(new So(qp.to, ap, bp)), yo(pp, qp.direction == bo != !(bp % 2) ? Zp + 1 : Zp, Tp, qp.inner, qp.from, qp.to, Op), ap = qp.from
                }
                jp = qp.from
              } else {
                if (jp == op || (gp ? Fo[jp - 1] != Dp : Fo[jp - 1] == Dp)) break;
                jp--
              } lp ? Ao(pp, jp, ap, Zp + 1, Tp, lp, Op) : jp < ap && Op.push(new So(jp, ap, bp)), ap = jp
          }
    }

    function yo(pp, op, gp, Zp, Tp, zp, Op) {
      let Dp = op % 2 ? 2 : 1;
      ! function(pp, op, gp, Zp, Tp) {
        for (let zp = 0; zp <= Zp.length; zp++) {
          let Op = zp ? Zp[zp - 1].to : op,
            Dp = zp < Zp.length ? Zp[zp].from : gp,
            ap = zp ? 256 : Tp;
          for (let op = Op, gp = ap, Zp = ap; op < Dp; op++) {
            let Tp = Vo(pp.charCodeAt(op));
            512 == Tp ? Tp = gp : 8 == Tp && 4 == Zp && (Tp = 16), Fo[op] = 4 == Tp ? 2 : Tp, 7 & Tp && (Zp = Tp), gp = Tp
          }
          for (let pp = Op, op = ap, Zp = ap; pp < Dp; pp++) {
            let Tp = Fo[pp];
            if (128 == Tp) pp < Dp - 1 && op == Fo[pp + 1] && 24 & op ? Tp = Fo[pp] = op : Fo[pp] = 256;
            else if (64 == Tp) {
              let Tp = pp + 1;
              for (; Tp < Dp && 64 == Fo[Tp];) Tp++;
              let zp = pp && 8 == op || Tp < gp && 8 == Fo[Tp] ? 1 == Zp ? 1 : 8 : 256;
              for (let op = pp; op < Tp; op++) Fo[op] = zp;
              pp = Tp - 1
            } else 8 == Tp && 1 == Zp && (Fo[pp] = 1);
            op = Tp, 7 & Tp && (Zp = Tp)
          }
        }
      }(pp, Tp, zp, Zp, Dp),
      function(pp, op, gp, Zp, Tp) {
        let zp = 1 == Tp ? 2 : 1;
        for (let Op = 0, Dp = 0, ap = 0; Op <= Zp.length; Op++) {
          let Bp = Op ? Zp[Op - 1].to : op,
            Ip = Op < Zp.length ? Zp[Op].from : gp;
          for (let op, gp, Zp, Op = Bp; Op < Ip; Op++)
            if (gp = Uo[op = pp.charCodeAt(Op)])
              if (gp < 0) {
                for (let pp = Dp - 3; pp >= 0; pp -= 3)
                  if (ro[pp + 1] == -gp) {
                    let op = ro[pp + 2],
                      gp = 2 & op ? Tp : 4 & op ? 1 & op ? zp : Tp : 0;
                    gp && (Fo[Op] = Fo[ro[pp]] = gp), Dp = pp;
                    break
                  }
              } else {
                if (189 == ro.length) break;
                ro[Dp++] = Op, ro[Dp++] = op, ro[Dp++] = ap
              }
          else if (2 == (Zp = Fo[Op]) || 1 == Zp) {
            let pp = Zp == Tp;
            ap = pp ? 0 : 1;
            for (let op = Dp - 3; op >= 0; op -= 3) {
              let gp = ro[op + 2];
              if (2 & gp) break;
              if (pp) ro[op + 2] |= 2;
              else {
                if (4 & gp) break;
                ro[op + 2] |= 4
              }
            }
          }
        }
      }(pp, Tp, zp, Zp, Dp),
      function(pp, op, gp, Zp) {
        for (let Tp = 0, zp = Zp; Tp <= gp.length; Tp++) {
          let Op = Tp ? gp[Tp - 1].to : pp,
            Dp = Tp < gp.length ? gp[Tp].from : op;
          for (let ap = Op; ap < Dp;) {
            let Op = Fo[ap];
            if (256 == Op) {
              let Op = ap + 1;
              for (;;)
                if (Op == Dp) {
                  if (Tp == gp.length) break;
                  Op = gp[Tp++].to, Dp = Tp < gp.length ? gp[Tp].from : op
                } else {
                  if (256 != Fo[Op]) break;
                  Op++
                } let Bp = 1 == zp,
                Ip = Bp == (1 == (Op < op ? Fo[Op] : Zp)) ? Bp ? 1 : 2 : Zp;
              for (let op = Op, Zp = Tp, zp = Zp ? gp[Zp - 1].to : pp; op > ap;) op == zp && (op = gp[--Zp].from, zp = Zp ? gp[Zp - 1].to : pp), Fo[--op] = Ip;
              ap = Op
            } else zp = Op, ap++
          }
        }
      }(Tp, zp, Zp, Dp), Ao(pp, Tp, zp, op, gp, Zp, Op)
    }

    function so(pp, op, gp) {
      if (!pp) return [new So(0, 0, op == jo ? 1 : 0)];
      if (op == bo && !gp.length && !vo.test(pp)) return Jo(pp.length);
      if (gp.length)
        for (; pp.length > Fo.length;) Fo[Fo.length] = 256;
      let Zp = [],
        Tp = op == bo ? 0 : 1;
      return yo(pp, Tp, Tp, gp, 0, pp.length, Zp), Zp
    }

    function Jo(pp) {
      return [new So(0, pp, 0)]
    }
    let Lo = "";

    function ko(pp, op, gp, Tp, zp) {
      var Op;
      let Dp = Tp.head - pp.from,
        ap = So.find(op, Dp, null !== (Op = Tp.bidiLevel) && void 0 !== Op ? Op : -1, Tp.assoc),
        Bp = op[ap],
        Ip = Bp.side(zp, gp);
      if (Dp == Ip) {
        let pp = ap += zp ? 1 : -1;
        if (pp < 0 || pp >= op.length) return null;
        Bp = op[ap = pp], Dp = Bp.side(!zp, gp), Ip = Bp.side(zp, gp)
      }
      let lp = (0, Zp.lb)(pp.text, Dp, Bp.forward(zp, gp));
      (lp < Bp.from || lp > Bp.to) && (lp = Ip), Lo = pp.text.slice(Math.min(Dp, lp), Math.max(Dp, lp));
      let bp = ap == (zp ? op.length - 1 : 0) ? null : op[ap + (zp ? 1 : -1)];
      return bp && lp == Ip && bp.level + (zp ? 0 : 1) < Bp.level ? Zp.n.cursor(bp.side(!zp, gp) + pp.from, bp.forward(zp, gp) ? 1 : -1, bp.level) : Zp.n.cursor(lp + pp.from, Bp.forward(zp, gp) ? -1 : 1, Bp.level)
    }

    function Mo(pp, op, gp) {
      for (let Zp = op; Zp < gp; Zp++) {
        let op = Vo(pp.charCodeAt(Zp));
        if (1 == op) return bo;
        if (2 == op || 4 == op) return jo
      }
      return bo
    }
    const no = Zp.t.define(),
      Xo = Zp.t.define(),
      mo = Zp.t.define(),
      Wo = Zp.t.define(),
      co = Zp.t.define(),
      Go = Zp.t.define(),
      wo = Zp.t.define(),
      Po = Zp.t.define(),
      Ho = Zp.t.define(),
      uo = Zp.t.define({
        combine: pp => pp.some((pp => pp))
      }),
      Yo = Zp.t.define({
        combine: pp => pp.some((pp => pp))
      }),
      xo = Zp.t.define();
    class Qo {
      constructor(pp, op, gp, Zp, Tp) {
        let zp = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        this.range = pp, this.y = op, this.x = gp, this.yMargin = Zp, this.xMargin = Tp, this.isSnapshot = zp
      }
      map(pp) {
        return pp.empty ? this : new Qo(this.range.map(pp), this.y, this.x, this.yMargin, this.xMargin, this.isSnapshot)
      }
      clip(pp) {
        return this.range.to <= pp.doc.length ? this : new Qo(Zp.n.cursor(pp.doc.length), this.y, this.x, this.yMargin, this.xMargin, this.isSnapshot)
      }
    }
    const Eo = Zp.O.define({
        map: (pp, op) => pp.map(op)
      }),
      ho = Zp.O.define();

    function to(pp, op, gp) {
      let Zp = pp.facet(Wo);
      Zp.length ? Zp[0](op) : window.onerror && window.onerror(String(op), gp, void 0, void 0, op) || (gp ? console.error(gp + ":", op) : console.error(op))
    }
    const eo = Zp.t.define({
      combine: pp => !pp.length || pp[0]
    });
    let fo = 0;
    const Ko = Zp.t.define({
      combine: pp => pp.filter(((op, gp) => {
        for (let Zp = 0; Zp < gp; Zp++)
          if (pp[Zp].plugin == op.plugin) return !1;
        return !0
      }))
    });
    class No {
      constructor(pp, op, gp, Zp, Tp) {
        this.id = pp, this.create = op, this.domEventHandlers = gp, this.domEventObservers = Zp, this.baseExtensions = Tp(this), this.extension = this.baseExtensions.concat(Ko.of({
          plugin: this,
          arg: void 0
        }))
      }
      of(pp) {
        return this.baseExtensions.concat(Ko.of({
          plugin: this,
          arg: pp
        }))
      }
      static define(pp, op) {
        const {
          eventHandlers: gp,
          eventObservers: Zp,
          provide: Tp,
          wZ: zp
        } = op || {};
        return new No(fo++, pp, gp, Zp, (pp => {
          let op = [];
          return zp && op.push(Zg.of((op => {
            let gp = op.plugin(pp);
            return gp ? zp(gp) : Mp.none
          }))), Tp && op.push(Tp(pp)), op
        }))
      }
      static fromClass(pp, op) {
        return No.define(((op, gp) => new pp(op, gp)), op)
      }
    }
    class pg {
      constructor(pp) {
        this.spec = pp, this.mustUpdate = null, this.value = null
      }
      get plugin() {
        return this.spec && this.spec.plugin
      }
      update(pp) {
        if (this.value) {
          if (this.mustUpdate) {
            let pp = this.mustUpdate;
            if (this.mustUpdate = null, this.value.update) try {
              this.value.update(pp)
            } catch (op) {
              if (to(pp.state, op, "CodeMirror plugin crashed"), this.value.destroy) try {
                this.value.destroy()
              } catch (gp) {}
              this.deactivate()
            }
          }
        } else if (this.spec) try {
          this.value = this.spec.plugin.create(pp, this.spec.arg)
        } catch (op) {
          to(pp.state, op, "CodeMirror plugin crashed"), this.deactivate()
        }
        return this
      }
      destroy(pp) {
        var op;
        if (null === (op = this.value) || void 0 === op ? void 0 : op.destroy) try {
          this.value.destroy()
        } catch (gp) {
          to(pp.state, gp, "CodeMirror plugin crashed")
        }
      }
      deactivate() {
        this.spec = this.value = null
      }
    }
    const og = Zp.t.define(),
      gg = Zp.t.define(),
      Zg = Zp.t.define(),
      Tg = Zp.t.define(),
      zg = Zp.t.define(),
      Og = Zp.t.define(),
      Dg = Zp.t.define();

    function ag(pp, op) {
      let gp = pp.state.facet(Dg);
      if (!gp.length) return gp;
      let Tp = gp.map((op => op instanceof Function ? op(pp) : op)),
        zp = [];
      return Zp.G.spans(Tp, op.from, op.to, {
        point() {},
        span(pp, gp, Zp, Tp) {
          let Op = pp - op.from,
            Dp = gp - op.from,
            ap = zp;
          for (let zp = Zp.length - 1; zp >= 0; zp--, Tp--) {
            let pp, gp = Zp[zp].spec.bidiIsolate;
            if (null == gp && (gp = Mo(op.text, Op, Dp)), Tp > 0 && ap.length && (pp = ap[ap.length - 1]).to == Op && pp.direction == gp) pp.to = Dp, ap = pp.inner;
            else {
              let pp = {
                from: Op,
                to: Dp,
                direction: gp,
                inner: []
              };
              ap.push(pp), ap = pp.inner
            }
          }
        }
      }), zp
    }
    const Bg = Zp.t.define();

    function Ig(pp) {
      let op = 0,
        gp = 0,
        Zp = 0,
        Tp = 0;
      for (let zp of pp.state.facet(Bg)) {
        let Op = zp(pp);
        Op && (null != Op.left && (op = Math.max(op, Op.left)), null != Op.right && (gp = Math.max(gp, Op.right)), null != Op.top && (Zp = Math.max(Zp, Op.top)), null != Op.bottom && (Tp = Math.max(Tp, Op.bottom)))
      }
      return {
        left: op,
        right: gp,
        top: Zp,
        bottom: Tp
      }
    }
    const lg = Zp.t.define();
    class bg {
      constructor(pp, op, gp, Zp) {
        this.fromA = pp, this.toA = op, this.fromB = gp, this.toB = Zp
      }
      join(pp) {
        return new bg(Math.min(this.fromA, pp.fromA), Math.max(this.toA, pp.toA), Math.min(this.fromB, pp.fromB), Math.max(this.toB, pp.toB))
      }
      addToSet(pp) {
        let op = pp.length,
          gp = this;
        for (; op > 0; op--) {
          let Zp = pp[op - 1];
          if (!(Zp.fromA > gp.toA)) {
            if (Zp.toA < gp.fromA) break;
            gp = gp.join(Zp), pp.splice(op - 1, 1)
          }
        }
        return pp.splice(op, 0, gp), pp
      }
      static extendWithRanges(pp, op) {
        if (0 == op.length) return pp;
        let gp = [];
        for (let Zp = 0, Tp = 0, zp = 0;;) {
          let Op = Zp < pp.length ? pp[Zp].fromB : 1e9,
            Dp = Tp < op.length ? op[Tp] : 1e9,
            ap = Math.min(Op, Dp);
          if (1e9 == ap) break;
          let Bp = ap + zp,
            Ip = ap,
            lp = Bp;
          for (;;)
            if (Tp < op.length && op[Tp] <= Ip) {
              let gp = op[Tp + 1];
              Tp += 2, Ip = Math.max(Ip, gp);
              for (let op = Zp; op < pp.length && pp[op].fromB <= Ip; op++) zp = pp[op].toA - pp[op].toB;
              lp = Math.max(lp, gp + zp)
            } else {
              if (!(Zp < pp.length && pp[Zp].fromB <= Ip)) break;
              {
                let op = pp[Zp++];
                Ip = Math.max(Ip, op.toB), lp = Math.max(lp, op.toA), zp = op.toA - op.toB
              }
            } gp.push(new bg(Bp, lp, ap, Ip))
        }
        return gp
      }
    }
    class jg {
      constructor(pp, op, gp) {
        this.view = pp, this.state = op, this.transactions = gp, this.flags = 0, this.startState = pp.state, this.changes = Zp.ChangeSet.empty(this.startState.doc.length);
        for (let Zp of gp) this.changes = this.changes.compose(Zp.changes);
        let Tp = [];
        this.changes.iterChangedRanges(((pp, op, gp, Zp) => Tp.push(new bg(pp, op, gp, Zp)))), this.changedRanges = Tp
      }
      static create(pp, op, gp) {
        return new jg(pp, op, gp)
      }
      get viewportChanged() {
        return (4 & this.flags) > 0
      }
      get viewportMoved() {
        return (8 & this.flags) > 0
      }
      get heightChanged() {
        return (2 & this.flags) > 0
      }
      get geometryChanged() {
        return this.docChanged || (18 & this.flags) > 0
      }
      get focusChanged() {
        return (1 & this.flags) > 0
      }
      get docChanged() {
        return !this.changes.empty
      }
      get selectionSet() {
        return this.transactions.some((pp => pp.selection))
      }
      get empty() {
        return 0 == this.flags && 0 == this.transactions.length
      }
    }
    const qg = [];
    class Cg {
      constructor(pp, op) {
        let gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this.dom = pp, this.length = op, this.flags = gp, this.parent = null, pp.cmTile = this
      }
      get breakAfter() {
        return 1 & this.flags
      }
      get children() {
        return qg
      }
      isWidget() {
        return !1
      }
      get isHidden() {
        return !1
      }
      isComposite() {
        return !1
      }
      isLine() {
        return !1
      }
      isText() {
        return !1
      }
      isBlock() {
        return !1
      }
      get domAttrs() {
        return null
      }
      sync(pp) {
        if (this.flags |= 2, 4 & this.flags) {
          this.flags &= -5;
          let pp = this.domAttrs;
          pp && function(pp, op) {
            for (let gp = pp.attributes.length - 1; gp >= 0; gp--) {
              let Zp = pp.attributes[gp].name;
              null == op[Zp] && pp.removeAttribute(Zp)
            }
            for (let gp in op) {
              let Zp = op[gp];
              "style" == gp ? pp.style.cssText = Zp : pp.getAttribute(gp) != Zp && pp.setAttribute(gp, Zp)
            }
          }(this.dom, pp)
        }
      }
      toString() {
        return this.constructor.name + (this.children.length ? `(${this.children})` : "") + (this.breakAfter ? "#" : "")
      }
      destroy() {
        this.parent = null
      }
      setDOM(pp) {
        this.dom = pp, pp.cmTile = this
      }
      get posAtStart() {
        return this.parent ? this.parent.posBefore(this) : 0
      }
      get posAtEnd() {
        return this.posAtStart + this.length
      }
      posBefore(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.posAtStart;
        for (let gp of this.children) {
          if (gp == pp) return op;
          op += gp.length + gp.breakAfter
        }
        throw new RangeError("Invalid child in posBefore")
      }
      posAfter(pp) {
        return this.posBefore(pp) + pp.length
      }
      covers(pp) {
        return !0
      }
      coordsIn(pp, op) {
        return null
      }
      domPosFor(pp, op) {
        let gp = Qp(this.dom),
          Zp = this.length ? pp > 0 : op > 0;
        return new Bo(this.parent.dom, gp + (Zp ? 1 : 0), 0 == pp || pp == this.length)
      }
      markDirty(pp) {
        this.flags &= -3, pp && (this.flags |= 4), this.parent && 2 & this.parent.flags && this.parent.markDirty(!1)
      }
      get overrideDOMText() {
        return null
      }
      get root() {
        for (let pp = this; pp; pp = pp.parent)
          if (pp instanceof rg) return pp;
        return null
      }
      static get(pp) {
        return pp.cmTile
      }
    }
    class ig extends Cg {
      constructor(pp) {
        super(pp, 0), this._children = []
      }
      isComposite() {
        return !0
      }
      get children() {
        return this._children
      }
      get lastChild() {
        return this.children.length ? this.children[this.children.length - 1] : null
      }
      append(pp) {
        this.children.push(pp), pp.parent = this
      }
      sync(pp) {
        if (2 & this.flags) return;
        super.sync(pp);
        let op, gp = this.dom,
          Zp = null,
          Tp = (null === pp || void 0 === pp ? void 0 : pp.node) == gp ? pp : null,
          zp = 0;
        for (let Op of this.children) {
          if (Op.sync(pp), zp += Op.length + Op.breakAfter, op = Zp ? Zp.nextSibling : gp.firstChild, Tp && op != Op.dom && (Tp.written = !0), Op.dom.parentNode == gp)
            for (; op && op != Op.dom;) op = Ug(op);
          else gp.insertBefore(Op.dom, op);
          Zp = Op.dom
        }
        for (op = Zp ? Zp.nextSibling : gp.firstChild, Tp && op && (Tp.written = !0); op;) op = Ug(op);
        this.length = zp
      }
    }

    function Ug(pp) {
      let op = pp.nextSibling;
      return pp.parentNode.removeChild(pp), op
    }
    class rg extends ig {
      constructor(pp, op) {
        super(op), this.view = pp
      }
      owns(pp) {
        for (; pp; pp = pp.parent)
          if (pp == this) return !0;
        return !1
      }
      isBlock() {
        return !0
      }
      nearest(pp) {
        for (;;) {
          if (!pp) return null;
          let op = Cg.get(pp);
          if (op && this.owns(op)) return op;
          pp = pp.parentNode
        }
      }
      blockTiles(pp) {
        for (let op = [], gp = this, Zp = 0, Tp = 0;;)
          if (Zp == gp.children.length) {
            if (!op.length) return;
            gp = gp.parent, gp.breakAfter && Tp++, Zp = op.pop()
          } else {
            let zp = gp.children[Zp++];
            if (zp instanceof dg) op.push(Zp), gp = zp, Zp = 0;
            else {
              let op = Tp + zp.length,
                gp = pp(zp, Tp);
              if (void 0 !== gp) return gp;
              Tp = op + zp.breakAfter
            }
          }
      }
      resolveBlock(pp, op) {
        let gp, Zp, Tp = -1,
          zp = -1;
        if (this.blockTiles(((Op, Dp) => {
            let ap = Dp + Op.length;
            if (pp >= Dp && pp <= ap) {
              if (Op.isWidget() && op >= -1 && op <= 1) {
                if (32 & Op.flags) return !0;
                16 & Op.flags && (gp = void 0)
              }(Dp < pp || pp == ap && (op < -1 ? Op.length : Op.covers(1))) && (!gp || !Op.isWidget() && gp.isWidget()) && (gp = Op, Tp = pp - Dp), (ap > pp || pp == Dp && (op > 1 ? Op.length : Op.covers(-1))) && (!Zp || !Op.isWidget() && Zp.isWidget()) && (Zp = Op, zp = pp - Dp)
            }
          })), !gp && !Zp) throw new Error("No tile at position " + pp);
        return gp && op < 0 || !Zp ? {
          tile: gp,
          offset: Tp
        } : {
          tile: Zp,
          offset: zp
        }
      }
    }
    class dg extends ig {
      constructor(pp, op) {
        super(pp), this.wrapper = op
      }
      isBlock() {
        return !0
      }
      covers(pp) {
        return !!this.children.length && (pp < 0 ? this.children[0].covers(-1) : this.lastChild.covers(1))
      }
      get domAttrs() {
        return this.wrapper.attributes
      }
      static of (pp, op) {
        let gp = new dg(op || document.createElement(pp.tagName), pp);
        return op || (gp.flags |= 4), gp
      }
    }
    class Vg extends ig {
      constructor(pp, op) {
        super(pp), this.attrs = op
      }
      isLine() {
        return !0
      }
      static start(pp, op, gp) {
        let Zp = new Vg(op || document.createElement("div"), pp);
        return op && gp || (Zp.flags |= 4), Zp
      }
      get domAttrs() {
        return this.attrs
      }
      resolveInline(pp, op, gp) {
        let Zp = null,
          Tp = -1,
          zp = null,
          Op = -1;
        ! function pp(Dp, ap) {
          for (let Bp = 0, Ip = 0; Bp < Dp.children.length && Ip <= ap; Bp++) {
            let lp = Dp.children[Bp],
              bp = Ip + lp.length;
            bp >= ap && (lp.isComposite() ? pp(lp, ap - Ip) : (!zp || zp.isHidden && (op > 0 || gp && vg(zp, lp))) && (bp > ap || 32 & lp.flags) ? (zp = lp, Op = ap - Ip) : (Ip < ap || 16 & lp.flags && !lp.isHidden) && (Zp = lp, Tp = ap - Ip)), Ip = bp
          }
        }(this, pp);
        let Dp = (op < 0 ? Zp : zp) || Zp || zp;
        return Dp ? {
          tile: Dp,
          offset: Dp == Zp ? Tp : Op
        } : null
      }
      coordsIn(pp, op) {
        let gp = this.resolveInline(pp, op, !0);
        return gp ? gp.tile.coordsIn(Math.max(0, gp.offset), op) : function(pp) {
          let op = pp.dom.lastChild;
          if (!op) return pp.dom.getBoundingClientRect();
          let gp = Yp(op);
          return gp[gp.length - 1] || null
        }(this)
      }
      domIn(pp, op) {
        let gp = this.resolveInline(pp, op);
        if (gp) {
          let {
            tile: pp,
            offset: Zp
          } = gp;
          if (this.dom.contains(pp.dom)) return pp.isText() ? new Bo(pp.dom, Math.min(pp.dom.nodeValue.length, Zp)) : pp.domPosFor(Zp, 16 & pp.flags ? 1 : 32 & pp.flags ? -1 : op);
          let Tp = gp.tile.parent,
            zp = !1;
          for (let op of Tp.children) {
            if (zp) return new Bo(op.dom, 0);
            op == gp.tile && (zp = !0)
          }
        }
        return new Bo(this.dom, 0)
      }
    }

    function vg(pp, op) {
      let gp = pp.coordsIn(0, 1),
        Zp = op.coordsIn(0, 1);
      return gp && Zp && Zp.top < gp.bottom
    }
    class Sg extends ig {
      constructor(pp, op) {
        super(pp), this.mark = op
      }
      get domAttrs() {
        return this.mark.attrs
      }
      static of (pp, op) {
        let gp = new Sg(op || document.createElement(pp.tagName), pp);
        return op || (gp.flags |= 4), gp
      }
    }
    class Rg extends Cg {
      constructor(pp, op) {
        super(pp, op.length), this.text = op
      }
      sync(pp) {
        2 & this.flags || (super.sync(pp), this.dom.nodeValue != this.text && (pp && pp.node == this.dom && (pp.written = !0), this.dom.nodeValue = this.text))
      }
      isText() {
        return !0
      }
      toString() {
        return JSON.stringify(this.text)
      }
      coordsIn(pp, op) {
        let gp = this.dom.nodeValue.length;
        pp > gp && (pp = gp);
        let Zp = pp,
          Tp = pp,
          zp = 0;
        0 == pp && op < 0 || pp == gp && op >= 0 ? Rp.chrome || Rp.gecko || (pp ? (Zp--, zp = 1) : Tp < gp && (Tp++, zp = -1)) : op < 0 ? Zp-- : Tp < gp && Tp++;
        let Op = To(this.dom, Zp, Tp).getClientRects();
        if (!Op.length) return null;
        let Dp = Op[(zp ? zp < 0 : op >= 0) ? 0 : Op.length - 1];
        return Rp.safari && !zp && 0 == Dp.width && (Dp = Array.prototype.find.call(Op, (pp => pp.width)) || Dp), zp ? ep(Dp, zp < 0) : Dp || null
      }
      static of (pp, op) {
        let gp = new Rg(op || document.createTextNode(pp), pp);
        return op || (gp.flags |= 2), gp
      }
    }
    class Fg extends Cg {
      constructor(pp, op, gp, Zp) {
        super(pp, op, Zp), this.widget = gp
      }
      isWidget() {
        return !0
      }
      get isHidden() {
        return this.widget.isHidden
      }
      covers(pp) {
        return !(48 & this.flags) && (this.flags & (pp < 0 ? 64 : 128)) > 0
      }
      coordsIn(pp, op) {
        return this.coordsInWidget(pp, op, !1)
      }
      coordsInWidget(pp, op, gp) {
        let Zp = this.widget.coordsAt(this.dom, pp, op);
        if (Zp) return Zp;
        if (gp) return ep(this.dom.getBoundingClientRect(), this.length ? 0 == pp : op <= 0);
        {
          let op = this.dom.getClientRects(),
            gp = null;
          if (!op.length) return null;
          let Zp = !!(16 & this.flags) || !(32 & this.flags) && pp > 0;
          for (let Tp = Zp ? op.length - 1 : 0; gp = op[Tp], !(pp > 0 ? 0 == Tp : Tp == op.length - 1 || gp.top < gp.bottom); Tp += Zp ? -1 : 1);
          return ep(gp, !Zp)
        }
      }
      get overrideDOMText() {
        if (!this.length) return Zp.V.empty;
        let {
          root: pp
        } = this;
        if (!pp) return Zp.V.empty;
        let op = this.posAtStart;
        return pp.view.state.doc.slice(op, op + this.length)
      }
      destroy() {
        super.destroy(), this.widget.destroy(this.dom)
      }
      static of (pp, op, gp, Zp, Tp) {
        return Tp || (Tp = pp.toDOM(op), pp.editable || (Tp.contentEditable = "false")), new Fg(Tp, gp, pp, Zp)
      }
    }
    class Ag extends Cg {
      constructor(pp) {
        let op = document.createElement("img");
        op.className = "cm-widgetBuffer", op.setAttribute("aria-hidden", "true"), super(op, 0, pp)
      }
      get isHidden() {
        return !0
      }
      get overrideDOMText() {
        return Zp.V.empty
      }
      coordsIn(pp) {
        return this.dom.getBoundingClientRect()
      }
    }
    class yg {
      constructor(pp) {
        this.index = 0, this.beforeBreak = !1, this.parents = [], this.tile = pp
      }
      advance(pp, op, gp) {
        let {
          tile: Zp,
          index: Tp,
          beforeBreak: zp,
          parents: Op
        } = this;
        for (; pp || op > 0;)
          if (Zp.isComposite())
            if (zp) {
              if (!pp) break;
              gp && gp.break(), pp--, zp = !1
            } else if (Tp == Zp.children.length) {
          if (!pp && !Op.length) break;
          gp && gp.leave(Zp), zp = !!Zp.breakAfter, ({
            tile: Zp,
            index: Tp
          } = Op.pop()), Tp++
        } else {
          let Dp = Zp.children[Tp],
            ap = Dp.breakAfter;
          !(op > 0 ? Dp.length <= pp : Dp.length < pp) || gp && !1 === gp.skip(Dp, 0, Dp.length) && Dp.isComposite ? (Op.push({
            tile: Zp,
            index: Tp
          }), Zp = Dp, Tp = 0, gp && Dp.isComposite() && gp.enter(Dp)) : (zp = !!ap, Tp++, pp -= Dp.length)
        } else if (Tp == Zp.length) zp = !!Zp.breakAfter, ({
          tile: Zp,
          index: Tp
        } = Op.pop()), Tp++;
        else {
          if (!pp) break;
          {
            let op = Math.min(pp, Zp.length - Tp);
            gp && gp.skip(Zp, Tp, Tp + op), pp -= op, Tp += op
          }
        }
        return this.tile = Zp, this.index = Tp, this.beforeBreak = zp, this
      }
      get root() {
        return this.parents.length ? this.parents[0].tile : this.tile
      }
    }
    class sg {
      constructor(pp, op, gp, Zp) {
        this.from = pp, this.to = op, this.wrapper = gp, this.rank = Zp
      }
    }
    class Jg {
      constructor(pp, op, gp) {
        this.cache = pp, this.root = op, this.blockWrappers = gp, this.curLine = null, this.lastBlock = null, this.afterWidget = null, this.pos = 0, this.wrappers = [], this.wrapperPos = 0
      }
      addText(pp, op, gp, Zp) {
        var Tp;
        this.flushBuffer();
        let zp = this.ensureMarks(op, gp),
          Op = zp.lastChild;
        if (Op && Op.isText() && !(8 & Op.flags) && Op.length + pp.length < 512) {
          this.cache.reused.set(Op, 2), (zp.children[zp.children.length - 1] = new Rg(Op.dom, Op.text + pp)).parent = zp
        } else zp.append(Zp || Rg.of(pp, null === (Tp = this.cache.find(Rg)) || void 0 === Tp ? void 0 : Tp.dom));
        this.pos += pp.length, this.afterWidget = null
      }
      addComposition(pp, op) {
        let gp = this.curLine;
        gp.dom != op.line.dom && (gp.setDOM(this.cache.reused.has(op.line) ? Wg(op.line.dom) : op.line.dom), this.cache.reused.set(op.line, 2));
        let Zp = gp;
        for (let Op = op.marks.length - 1; Op >= 0; Op--) {
          let pp = op.marks[Op],
            gp = Zp.lastChild;
          if (gp instanceof Sg && gp.mark.eq(pp.mark)) gp.dom != pp.dom && gp.setDOM(Wg(pp.dom)), Zp = gp;
          else {
            if (this.cache.reused.get(pp)) {
              let op = Cg.get(pp.dom);
              op && op.setDOM(Wg(pp.dom))
            }
            let op = Sg.of(pp.mark, pp.dom);
            Zp.append(op), Zp = op
          }
          this.cache.reused.set(pp, 2)
        }
        let Tp = Cg.get(pp.text);
        Tp && this.cache.reused.set(Tp, 2);
        let zp = new Rg(pp.text, pp.text.nodeValue);
        zp.flags |= 8, Zp.append(zp)
      }
      addInlineWidget(pp, op, gp) {
        let Zp = this.afterWidget && 48 & pp.flags && (48 & this.afterWidget.flags) == (48 & pp.flags);
        Zp || this.flushBuffer();
        let Tp = this.ensureMarks(op, gp);
        Zp || 16 & pp.flags || Tp.append(this.getBuffer(1)), Tp.append(pp), this.pos += pp.length, this.afterWidget = pp
      }
      addMark(pp, op, gp) {
        this.flushBuffer(), this.ensureMarks(op, gp).append(pp), this.pos += pp.length, this.afterWidget = null
      }
      addBlockWidget(pp) {
        this.getBlockPos().append(pp), this.pos += pp.length, this.lastBlock = pp, this.endLine()
      }
      continueWidget(pp) {
        (this.afterWidget || this.lastBlock).length += pp, this.pos += pp
      }
      addLineStart(pp, op) {
        var gp;
        pp || (pp = mg);
        let Zp = Vg.start(pp, op || (null === (gp = this.cache.find(Vg)) || void 0 === gp ? void 0 : gp.dom), !!op);
        this.getBlockPos().append(this.lastBlock = this.curLine = Zp)
      }
      addLine(pp) {
        this.getBlockPos().append(pp), this.pos += pp.length, this.lastBlock = pp, this.endLine()
      }
      addBreak() {
        this.lastBlock.flags |= 1, this.endLine(), this.pos++
      }
      addLineStartIfNotCovered(pp) {
        this.blockPosCovered() || this.addLineStart(pp)
      }
      ensureLine(pp) {
        this.curLine || this.addLineStart(pp)
      }
      ensureMarks(pp, op) {
        var gp;
        let Zp = this.curLine;
        for (let Tp = pp.length - 1; Tp >= 0; Tp--) {
          let zp, Op = pp[Tp];
          if (op > 0 && (zp = Zp.lastChild) && zp instanceof Sg && zp.mark.eq(Op)) Zp = zp, op--;
          else {
            let pp = Sg.of(Op, null === (gp = this.cache.find(Sg, (pp => pp.mark.eq(Op)))) || void 0 === gp ? void 0 : gp.dom);
            Zp.append(pp), Zp = pp, op = 0
          }
        }
        return Zp
      }
      endLine() {
        if (this.curLine) {
          this.flushBuffer();
          let pp = this.curLine.lastChild;
          pp && Xg(this.curLine, !1) && ("BR" == pp.dom.nodeName || !pp.isWidget() || Rp.ios && Xg(this.curLine, !0)) || this.curLine.append(this.cache.findWidget(Gg, 0, 32) || new Fg(Gg.toDOM(), 0, Gg, 32)), this.curLine = this.afterWidget = null
        }
      }
      updateBlockWrappers() {
        this.wrapperPos > this.pos + 1e4 && (this.blockWrappers.goto(this.pos), this.wrappers.length = 0);
        for (let pp = this.wrappers.length - 1; pp >= 0; pp--) this.wrappers[pp].to < this.pos && this.wrappers.splice(pp, 1);
        for (let pp = this.blockWrappers; pp.value && pp.from <= this.pos; pp.next())
          if (pp.to >= this.pos) {
            let op = new sg(pp.from, pp.to, pp.value, pp.rank),
              gp = this.wrappers.length;
            for (; gp > 0 && (this.wrappers[gp - 1].rank - op.rank || this.wrappers[gp - 1].to - op.to) < 0;) gp--;
            this.wrappers.splice(gp, 0, op)
          } this.wrapperPos = this.pos
      }
      getBlockPos() {
        var pp;
        this.updateBlockWrappers();
        let op = this.root;
        for (let gp of this.wrappers) {
          let Zp = op.lastChild;
          if (gp.from < this.pos && Zp instanceof dg && Zp.wrapper.eq(gp.wrapper)) op = Zp;
          else {
            let Zp = dg.of(gp.wrapper, null === (pp = this.cache.find(dg, (pp => pp.wrapper.eq(gp.wrapper)))) || void 0 === pp ? void 0 : pp.dom);
            op.append(Zp), op = Zp
          }
        }
        return op
      }
      blockPosCovered() {
        let pp = this.lastBlock;
        return null != pp && !pp.breakAfter && (!pp.isWidget() || (160 & pp.flags) > 0)
      }
      getBuffer(pp) {
        let op = 2 | (pp < 0 ? 16 : 32),
          gp = this.cache.find(Ag, void 0, 1);
        return gp && (gp.flags = op), gp || new Ag(op)
      }
      flushBuffer() {
        !this.afterWidget || 32 & this.afterWidget.flags || (this.afterWidget.parent.append(this.getBuffer(-1)), this.afterWidget = null)
      }
    }
    class Lg {
      constructor(pp) {
        this.skipCount = 0, this.text = "", this.textOff = 0, this.cursor = pp.iter()
      }
      skip(pp) {
        this.textOff + pp <= this.text.length ? this.textOff += pp : (this.skipCount += pp - (this.text.length - this.textOff), this.text = "", this.textOff = 0)
      }
      next(pp) {
        if (this.textOff == this.text.length) {
          let {
            value: op,
            lineBreak: gp,
            done: Zp
          } = this.cursor.next(this.skipCount);
          if (this.skipCount = 0, Zp) throw new Error("Ran out of text content when drawing inline views");
          this.text = op;
          let Tp = this.textOff = Math.min(pp, op.length);
          return gp ? null : op.slice(0, Tp)
        }
        let op = Math.min(this.text.length, this.textOff + pp),
          gp = this.text.slice(this.textOff, op);
        return this.textOff = op, gp
      }
    }
    const kg = [Fg, Vg, Rg, Sg, Ag, dg, rg];
    for (let XO = 0; XO < kg.length; XO++) kg[XO].bucket = XO;
    class Mg {
      constructor(pp) {
        this.view = pp, this.buckets = kg.map((() => [])), this.index = kg.map((() => 0)), this.reused = new Map
      }
      add(pp) {
        let op = pp.constructor.bucket,
          gp = this.buckets[op];
        gp.length < 6 ? gp.push(pp) : gp[this.index[op] = (this.index[op] + 1) % 6] = pp
      }
      find(pp, op) {
        let gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2,
          Zp = pp.bucket,
          Tp = this.buckets[Zp],
          zp = this.index[Zp];
        for (let Op = Tp.length - 1; Op >= 0; Op--) {
          let pp = (Op + zp) % Tp.length,
            Dp = Tp[pp];
          if ((!op || op(Dp)) && !this.reused.has(Dp)) return Tp.splice(pp, 1), pp < zp && this.index[Zp]--, this.reused.set(Dp, gp), Dp
        }
        return null
      }
      findWidget(pp, op, gp) {
        let Zp = this.buckets[0];
        if (Zp.length)
          for (let Tp = 0, zp = 0;; Tp++) {
            if (Tp == Zp.length) {
              if (zp) return null;
              zp = 1, Tp = 0
            }
            let Op = Zp[Tp];
            if (!this.reused.has(Op) && (0 == zp ? Op.widget.compare(pp) : Op.widget.constructor == pp.constructor && pp.updateDOM(Op.dom, this.view, Op.widget))) return Zp.splice(Tp, 1), Tp < this.index[0] && this.index[0]--, Op.widget == pp && Op.length == op && (497 & Op.flags) == gp ? (this.reused.set(Op, 1), Op) : (this.reused.set(Op, 2), new Fg(Op.dom, op, pp, -498 & Op.flags | gp))
          }
      }
      reuse(pp) {
        return this.reused.set(pp, 1), pp
      }
      maybeReuse(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
        if (!this.reused.has(pp)) return this.reused.set(pp, op), pp.dom
      }
      clear() {
        for (let pp = 0; pp < this.buckets.length; pp++) this.buckets[pp].length = this.index[pp] = 0
      }
    }
    class ng {
      constructor(pp, op, gp, Tp, zp) {
        this.view = pp, this.wZ = Tp, this.disallowBlockEffectsFor = zp, this.openWidget = !1, this.openMarks = 0, this.cache = new Mg(pp), this.text = new Lg(pp.state.doc), this.builder = new Jg(this.cache, new rg(pp, pp.contentDOM), Zp.G.iter(gp)), this.cache.reused.set(op, 2), this.old = new yg(op), this.reuseWalker = {
          skip: (pp, op, gp) => {
            if (this.cache.add(pp), pp.isComposite()) return !1
          },
          enter: pp => this.cache.add(pp),
          leave: () => {},
          break: () => {}
        }
      }
      run(pp, op) {
        let gp = op && this.getCompositionContext(op.text);
        for (let Zp = 0, Tp = 0, zp = 0;;) {
          let Op = zp < pp.length ? pp[zp++] : null,
            Dp = Op ? Op.fromA : this.old.root.length;
          if (Dp > Zp) {
            let pp = Dp - Zp;
            this.preserve(pp, !zp, !Op), Zp = Dp, Tp += pp
          }
          if (!Op) break;
          op && Op.fromA <= op.range.fromA && Op.toA >= op.range.toA ? (this.forward(Op.fromA, op.range.fromA, op.range.fromA < op.range.toA ? 1 : -1), this.emit(Tp, op.range.fromB), this.cache.clear(), this.builder.addComposition(op, gp), this.text.skip(op.range.toB - op.range.fromB), this.forward(op.range.fromA, Op.toA), this.emit(op.range.toB, Op.toB)) : (this.forward(Op.fromA, Op.toA), this.emit(Tp, Op.toB)), Tp = Op.toB, Zp = Op.toA
        }
        return this.builder.curLine && this.builder.endLine(), this.builder.root
      }
      preserve(pp, op, gp) {
        let Zp = function(pp) {
            let op = [];
            for (let gp = pp.parents.length; gp > 1; gp--) {
              let Zp = gp == pp.parents.length ? pp.tile : pp.parents[gp].tile;
              Zp instanceof Sg && op.push(Zp.mark)
            }
            return op
          }(this.old),
          Tp = this.openMarks;
        this.old.advance(pp, gp ? 1 : -1, {
          skip: (pp, op, gp) => {
            if (pp.isWidget())
              if (this.openWidget) this.builder.continueWidget(gp - op);
              else {
                let zp = gp > 0 || op < pp.length ? Fg.of(pp.widget, this.view, gp - op, 496 & pp.flags, this.cache.maybeReuse(pp)) : this.cache.reuse(pp);
                256 & zp.flags ? (zp.flags &= -2, this.builder.addBlockWidget(zp)) : (this.builder.ensureLine(null), this.builder.addInlineWidget(zp, Zp, Tp), Tp = Zp.length)
              }
            else if (pp.isText()) this.builder.ensureLine(null), op || gp != pp.length || this.cache.reused.has(pp) ? (this.cache.add(pp), this.builder.addText(pp.text.slice(op, gp), Zp, Tp)) : this.builder.addText(pp.text, Zp, Tp, this.cache.reuse(pp)), Tp = Zp.length;
            else if (pp.isLine()) pp.flags &= -2, this.cache.reused.set(pp, 1), this.builder.addLine(pp);
            else if (pp instanceof Ag) this.cache.add(pp);
            else {
              if (!(pp instanceof Sg)) return !1;
              this.builder.ensureLine(null), this.builder.addMark(pp, Zp, Tp), this.cache.reused.set(pp, 1), Tp = Zp.length
            }
            this.openWidget = !1
          },
          enter: pp => {
            pp.isLine() ? this.builder.addLineStart(pp.attrs, this.cache.maybeReuse(pp)) : (this.cache.add(pp), pp instanceof Sg && Zp.unshift(pp.mark)), this.openWidget = !1
          },
          leave: pp => {
            pp.isLine() ? Zp.length && (Zp.length = Tp = 0) : pp instanceof Sg && (Zp.shift(), Tp = Math.min(Tp, Zp.length))
          },
          break: () => {
            this.builder.addBreak(), this.openWidget = !1
          }
        }), this.text.skip(pp)
      }
      emit(pp, op) {
        let gp = null,
          Tp = this.builder,
          zp = 0,
          Op = Zp.G.spans(this.wZ, pp, op, {
            point: (pp, op, Zp, Op, Dp, ap) => {
              if (Zp instanceof mp) {
                if (this.disallowBlockEffectsFor[ap]) {
                  if (Zp.block) throw new RangeError("Block decorations may not be specified via plugins");
                  if (op > this.view.state.doc.lineAt(pp).to) throw new RangeError("Decorations that replace line breaks may not be specified via plugins")
                }
                if (zp = Op.length, Dp > Op.length) Tp.continueWidget(op - pp);
                else {
                  let zp = Zp.widget || (Zp.block ? cg.block : cg.inline),
                    ap = function(pp) {
                      let op = pp.isReplace ? (pp.startSide < 0 ? 64 : 0) | (pp.endSide > 0 ? 128 : 0) : pp.startSide > 0 ? 32 : 16;
                      pp.block && (op |= 256);
                      return op
                    }(Zp),
                    Bp = this.cache.findWidget(zp, op - pp, ap) || Fg.of(zp, this.view, op - pp, ap);
                  Zp.block ? (Zp.startSide > 0 && Tp.addLineStartIfNotCovered(gp), Tp.addBlockWidget(Bp)) : (Tp.ensureLine(gp), Tp.addInlineWidget(Bp, Op, Dp))
                }
                gp = null
              } else gp = function(pp, op) {
                let gp = op.spec.attributes,
                  Zp = op.spec.class;
                if (!gp && !Zp) return pp;
                pp || (pp = {
                  class: "cm-line"
                });
                gp && Fp(gp, pp);
                Zp && (pp.class += " " + Zp);
                return pp
              }(gp, Zp);
              op > pp && this.text.skip(op - pp)
            },
            span: (pp, op, Zp, zp) => {
              for (let Op = pp; Op < op;) {
                let Dp = this.text.next(Math.min(512, op - Op));
                null == Dp ? (Tp.addLineStartIfNotCovered(gp), Tp.addBreak(), Op++) : (Tp.ensureLine(gp), Tp.addText(Dp, Zp, Op == pp ? zp : Zp.length), Op += Dp.length), gp = null
              }
            }
          });
        Tp.addLineStartIfNotCovered(gp), this.openWidget = Op > zp, this.openMarks = Op
      }
      forward(pp, op) {
        let gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
        op - pp <= 10 ? this.old.advance(op - pp, gp, this.reuseWalker) : (this.old.advance(5, -1, this.reuseWalker), this.old.advance(op - pp - 10, -1), this.old.advance(5, gp, this.reuseWalker))
      }
      getCompositionContext(pp) {
        let op = [],
          gp = null;
        for (let Zp = pp.parentNode;; Zp = Zp.parentNode) {
          let pp = Cg.get(Zp);
          if (Zp == this.view.contentDOM) break;
          pp instanceof Sg ? op.push(pp) : (null === pp || void 0 === pp ? void 0 : pp.isLine()) ? gp = pp : pp instanceof dg || ("DIV" != Zp.nodeName || gp || Zp == this.view.contentDOM ? gp || op.push(Sg.of(new np({
            tagName: Zp.nodeName.toLowerCase(),
            attributes: Jp(Zp)
          }), Zp)) : gp = new Vg(Zp, mg))
        }
        return {
          line: gp,
          marks: op
        }
      }
    }

    function Xg(pp, op) {
      let gp = pp => {
        for (let Zp of pp.children)
          if ((op ? Zp.isText() : Zp.length) || gp(Zp)) return !0;
        return !1
      };
      return gp(pp)
    }
    const mg = {
      class: "cm-line"
    };

    function Wg(pp) {
      let op = Cg.get(pp);
      return op && op.setDOM(pp.cloneNode()), pp
    }
    class cg extends Lp {
      constructor(pp) {
        super(), this.tag = pp
      }
      eq(pp) {
        return pp.tag == this.tag
      }
      toDOM() {
        return document.createElement(this.tag)
      }
      updateDOM(pp) {
        return pp.nodeName.toLowerCase() == this.tag
      }
      get isHidden() {
        return !0
      }
    }
    cg.inline = new cg("span"), cg.block = new cg("div");
    const Gg = new class extends Lp {
      toDOM() {
        return document.createElement("br")
      }
      get isHidden() {
        return !0
      }
      get editable() {
        return !0
      }
    };
    class wg {
      constructor(pp) {
        this.view = pp, this.wZ = [], this.blockWrappers = [], this.dynamicDecorationMap = [!1], this.domChanged = null, this.hasComposition = null, this.editContextFormatting = Mp.none, this.lastCompositionAfterCursor = !1, this.minWidth = 0, this.minWidthFrom = 0, this.minWidthTo = 0, this.impreciseAnchor = null, this.impreciseHead = null, this.forceSelection = !1, this.lastUpdate = Date.now(), this.updateDeco(), this.tile = new rg(pp, pp.contentDOM), this.updateInner([new bg(0, 0, 0, pp.state.doc.length)], null)
      }
      update(pp) {
        var op;
        let gp = pp.changedRanges;
        this.minWidth > 0 && gp.length && (gp.every((pp => {
          let {
            fromA: op,
            toA: gp
          } = pp;
          return gp < this.minWidthFrom || op > this.minWidthTo
        })) ? (this.minWidthFrom = pp.changes.mapPos(this.minWidthFrom, 1), this.minWidthTo = pp.changes.mapPos(this.minWidthTo, 1)) : this.minWidth = this.minWidthFrom = this.minWidthTo = 0), this.updateEditContextFormatting(pp);
        let Tp = -1;
        this.view.inputState.composing >= 0 && !this.view.observer.editContext && ((null === (op = this.domChanged) || void 0 === op ? void 0 : op.newSel) ? Tp = this.domChanged.newSel.head : function(pp, op) {
          let gp = !1;
          op && pp.iterChangedRanges(((pp, Zp) => {
            pp < op.to && Zp > op.from && (gp = !0)
          }));
          return gp
        }(pp.changes, this.hasComposition) || pp.selectionSet || (Tp = pp.state.selection.main.head));
        let zp = Tp > -1 ? function(pp, op, gp) {
          let Zp = Hg(pp, gp);
          if (!Zp) return null;
          let {
            node: Tp,
            from: zp,
            to: Op
          } = Zp, Dp = Tp.nodeValue;
          if (/[\n\r]/.test(Dp)) return null;
          if (pp.state.doc.sliceString(Zp.from, Zp.to) != Dp) return null;
          let ap = op.invertedDesc;
          return {
            range: new bg(ap.mapPos(zp), ap.mapPos(Op), zp, Op),
            text: Tp
          }
        }(this.view, pp.changes, Tp) : null;
        if (this.domChanged = null, this.hasComposition) {
          let {
            from: op,
            to: Zp
          } = this.hasComposition;
          gp = new bg(op, Zp, pp.changes.mapPos(op, -1), pp.changes.mapPos(Zp, 1)).addToSet(gp.slice())
        }
        this.hasComposition = zp ? {
          from: zp.range.fromB,
          to: zp.range.toB
        } : null, (Rp.ie || Rp.chrome) && !zp && pp && pp.state.doc.lines != pp.startState.doc.lines && (this.forceSelection = !0);
        let Op = this.wZ,
          Dp = this.blockWrappers;
        this.updateDeco();
        let ap = function(pp, op, gp) {
          let Tp = new ug;
          return Zp.G.compare(pp, op, gp, Tp), Tp.changes
        }(Op, this.wZ, pp.changes);
        ap.length && (gp = bg.extendWithRanges(gp, ap));
        let Bp = function(pp, op, gp) {
          let Tp = new Yg;
          return Zp.G.compare(pp, op, gp, Tp), Tp.changes
        }(Dp, this.blockWrappers, pp.changes);
        return Bp.length && (gp = bg.extendWithRanges(gp, Bp)), zp && !gp.some((pp => pp.fromA <= zp.range.fromA && pp.toA >= zp.range.toA)) && (gp = zp.range.addToSet(gp.slice())), !(2 & this.tile.flags && 0 == gp.length) && (this.updateInner(gp, zp), pp.transactions.length && (this.lastUpdate = Date.now()), !0)
      }
      updateInner(pp, op) {
        this.view.viewState.mustMeasureContent = !0;
        let {
          observer: gp
        } = this.view;
        gp.ignore((() => {
          if (op || pp.length) {
            let gp = this.tile,
              Zp = new ng(this.view, gp, this.blockWrappers, this.wZ, this.dynamicDecorationMap);
            op && Cg.get(op.text) && Zp.cache.reused.set(Cg.get(op.text), 2), this.tile = Zp.run(pp, op), Pg(gp, Zp.cache.reused)
          }
          this.tile.dom.style.height = this.view.viewState.contentHeight / this.view.scaleY + "px", this.tile.dom.style.flexBasis = this.minWidth ? this.minWidth + "px" : "";
          let Zp = Rp.chrome || Rp.ios ? {
            node: gp.selectionRange.focusNode,
            written: !1
          } : void 0;
          this.tile.sync(Zp), !Zp || !Zp.written && gp.selectionRange.focusNode == Zp.node && this.tile.dom.contains(Zp.node) || (this.forceSelection = !0), this.tile.dom.style.height = ""
        }));
        let Zp = [];
        if (this.view.viewport.from || this.view.viewport.to < this.view.state.doc.length)
          for (let Tp of this.tile.children) Tp.isWidget() && Tp.widget instanceof xg && Zp.push(Tp.dom);
        gp.updateGaps(Zp)
      }
      updateEditContextFormatting(pp) {
        this.editContextFormatting = this.editContextFormatting.map(pp.changes);
        for (let op of pp.transactions)
          for (let pp of op.effects) pp.is(ho) && (this.editContextFormatting = pp.value)
      }
      updateSelection() {
        let pp = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        !(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && this.view.observer.selectionRange.focusNode || this.view.observer.readSelectionRange();
        let {
          dom: op
        } = this.tile, gp = this.view.root.activeElement, Zp = gp == op, Tp = !Zp && !(this.view.state.facet(eo) || op.tabIndex > -1) && Hp(op, this.view.observer.selectionRange) && !(gp && op.contains(gp));
        if (!(Zp || pp || Tp)) return;
        let zp = this.forceSelection;
        this.forceSelection = !1;
        let Op, Dp, ap = this.view.state.selection.main;
        if (ap.empty ? Dp = Op = this.inlineDOMNearPos(ap.anchor, ap.assoc || 1) : (Dp = this.inlineDOMNearPos(ap.head, ap.head == ap.from ? 1 : -1), Op = this.inlineDOMNearPos(ap.anchor, ap.anchor == ap.from ? 1 : -1)), Rp.gecko && ap.empty && !this.hasComposition && (1 == (Bp = Op).node.nodeType && Bp.node.firstChild && (0 == Bp.offset || "false" == Bp.node.childNodes[Bp.offset - 1].contentEditable) && (Bp.offset == Bp.node.childNodes.length || "false" == Bp.node.childNodes[Bp.offset].contentEditable))) {
          let pp = document.createTextNode("");
          this.view.observer.ignore((() => Op.node.insertBefore(pp, Op.node.childNodes[Op.offset] || null))), Op = Dp = new Bo(pp, 0), zp = !0
        }
        var Bp;
        let Ip = this.view.observer.selectionRange;
        !zp && Ip.focusNode && (xp(Op.node, Op.offset, Ip.anchorNode, Ip.anchorOffset) && xp(Dp.node, Dp.offset, Ip.focusNode, Ip.focusOffset) || this.suppressWidgetCursorChange(Ip, ap)) || (this.view.observer.ignore((() => {
          Rp.android && Rp.chrome && op.contains(Ip.focusNode) && function(pp, op) {
            for (let gp = pp; gp && gp != op; gp = gp.assignedSlot || gp.parentNode)
              if (1 == gp.nodeType && "false" == gp.contentEditable) return !0;
            return !1
          }(Ip.focusNode, op) && (op.blur(), op.focus({
            preventScroll: !0
          }));
          let pp = wp(this.view.root);
          if (pp)
            if (ap.empty) {
              if (Rp.gecko) {
                let pp = (Zp = Op.node, zp = Op.offset, 1 != Zp.nodeType ? 0 : (zp && "false" == Zp.childNodes[zp - 1].contentEditable ? 1 : 0) | (zp < Zp.childNodes.length && "false" == Zp.childNodes[zp].contentEditable ? 2 : 0));
                if (pp && 3 != pp) {
                  let op = (1 == pp ? Do : ao)(Op.node, Op.offset);
                  op && (Op = new Bo(op.node, op.offset))
                }
              }
              pp.collapse(Op.node, Op.offset), null != ap.bidiLevel && void 0 !== pp.caretBidiLevel && (pp.caretBidiLevel = ap.bidiLevel)
            } else if (pp.extend) {
            pp.collapse(Op.node, Op.offset);
            try {
              pp.extend(Dp.node, Dp.offset)
            } catch (Bp) {}
          } else {
            let op = document.createRange();
            ap.anchor > ap.head && ([Op, Dp] = [Dp, Op]), op.setEnd(Dp.node, Dp.offset), op.setStart(Op.node, Op.offset), pp.removeAllRanges(), pp.addRange(op)
          } else;
          var Zp, zp;
          Tp && this.view.root.activeElement == op && (op.blur(), gp && gp.focus())
        })), this.view.observer.setSelectionRange(Op, Dp)), this.impreciseAnchor = Op.precise ? null : new Bo(Ip.anchorNode, Ip.anchorOffset), this.impreciseHead = Dp.precise ? null : new Bo(Ip.focusNode, Ip.focusOffset)
      }
      suppressWidgetCursorChange(pp, op) {
        return this.hasComposition && op.empty && xp(pp.focusNode, pp.focusOffset, pp.anchorNode, pp.anchorOffset) && this.posFromDOM(pp.focusNode, pp.focusOffset) == op.head
      }
      enforceCursorAssoc() {
        if (this.hasComposition) return;
        let {
          view: pp
        } = this, op = pp.state.selection.main, gp = wp(pp.root), {
          anchorNode: Zp,
          anchorOffset: Tp
        } = pp.observer.selectionRange;
        if (!gp || !op.empty || !op.assoc || !gp.modify) return;
        let zp = this.lineAt(op.head, op.assoc);
        if (!zp) return;
        let Op = zp.posAtStart;
        if (op.head == Op || op.head == Op + zp.length) return;
        let Dp = this.coordsAt(op.head, -1),
          ap = this.coordsAt(op.head, 1);
        if (!Dp || !ap || Dp.bottom > ap.top) return;
        let Bp = this.domAtPos(op.head + op.assoc, op.assoc);
        gp.collapse(Bp.node, Bp.offset), gp.modify("move", op.assoc < 0 ? "forward" : "backward", "lineboundary"), pp.observer.readSelectionRange();
        let Ip = pp.observer.selectionRange;
        pp.docView.posFromDOM(Ip.anchorNode, Ip.anchorOffset) != op.from && gp.collapse(Zp, Tp)
      }
      posFromDOM(pp, op) {
        let gp = this.tile.nearest(pp);
        if (!gp) return 2 & this.tile.dom.compareDocumentPosition(pp) ? 0 : this.view.state.doc.length;
        let Zp = gp.posAtStart;
        if (!gp.isComposite()) return gp.isText() ? pp == gp.dom ? Zp + op : Zp + (op ? gp.length : 0) : Zp;
        {
          let Tp;
          if (pp == gp.dom) Tp = gp.dom.childNodes[op];
          else {
            let Zp = 0 == tp(pp) ? 0 : 0 == op ? -1 : 1;
            for (;;) {
              let op = pp.parentNode;
              if (op == gp.dom) break;
              0 == Zp && op.firstChild != op.lastChild && (Zp = pp == op.firstChild ? -1 : 1), pp = op
            }
            Tp = Zp < 0 ? pp : pp.nextSibling
          }
          if (Tp == gp.dom.firstChild) return Zp;
          for (; Tp && !Cg.get(Tp);) Tp = Tp.nextSibling;
          if (!Tp) return Zp + gp.length;
          for (let pp = 0, op = Zp;; pp++) {
            let Zp = gp.children[pp];
            if (Zp.dom == Tp) return op;
            op += Zp.length + Zp.breakAfter
          }
        }
      }
      domAtPos(pp, op) {
        let {
          tile: gp,
          offset: Zp
        } = this.tile.resolveBlock(pp, op);
        return gp.isWidget() ? gp.domPosFor(pp, op) : gp.domIn(Zp, op)
      }
      inlineDOMNearPos(pp, op) {
        let gp, Zp, Tp = -1,
          zp = !1,
          Op = -1,
          Dp = !1;
        return this.tile.blockTiles(((op, ap) => {
          if (op.isWidget()) {
            if (32 & op.flags && ap >= pp) return !0;
            16 & op.flags && (zp = !0)
          } else {
            let Bp = ap + op.length;
            if (ap <= pp && (gp = op, Tp = pp - ap, zp = Bp < pp), Bp >= pp && !Zp && (Zp = op, Op = pp - ap, Dp = ap > pp), ap > pp && Zp) return !0
          }
        })), gp || Zp ? (zp && Zp ? gp = null : Dp && gp && (Zp = null), gp && op < 0 || !Zp ? gp.domIn(Tp, op) : Zp.domIn(Op, op)) : this.domAtPos(pp, op)
      }
      coordsAt(pp, op) {
        let {
          tile: gp,
          offset: Zp
        } = this.tile.resolveBlock(pp, op);
        return gp.isWidget() ? gp.widget instanceof xg ? null : gp.coordsInWidget(Zp, op, !0) : gp.coordsIn(Zp, op)
      }
      lineAt(pp, op) {
        let {
          tile: gp
        } = this.tile.resolveBlock(pp, op);
        return gp.isLine() ? gp : null
      }
      coordsForChar(pp) {
        let {
          tile: op,
          offset: gp
        } = this.tile.resolveBlock(pp, 1);
        if (!op.isLine()) return null;
        return function pp(op, gp) {
          if (op.isComposite())
            for (let Zp of op.children) {
              if (Zp.length >= gp) {
                let op = pp(Zp, gp);
                if (op) return op
              }
              if ((gp -= Zp.length) < 0) break
            } else if (op.isText() && gp < op.length) {
              let pp = (0, Zp.lb)(op.text, gp);
              if (pp == gp) return null;
              let Tp = To(op.dom, gp, pp).getClientRects();
              for (let op = 0; op < Tp.length; op++) {
                let pp = Tp[op];
                if (op == Tp.length - 1 || pp.top < pp.bottom && pp.left < pp.right) return pp
              }
            } return null
        }(op, gp)
      }
      measureVisibleLineHeights(pp) {
        let op = [],
          {
            from: gp,
            to: Zp
          } = pp,
          Tp = this.view.contentDOM.clientWidth,
          zp = Tp > Math.max(this.view.scrollDOM.clientWidth, this.minWidth) + 1,
          Op = -1,
          Dp = this.view.textDirection == Io.LTR,
          ap = 0,
          Bp = (pp, Ip, lp) => {
            for (let bp = 0; bp < pp.children.length && !(Ip > Zp); bp++) {
              let Zp = pp.children[bp],
                jp = Ip + Zp.length,
                qp = Zp.dom.getBoundingClientRect(),
                {
                  height: Cp
                } = qp;
              if (lp && !bp && (ap += qp.top - lp.top), Zp instanceof dg) jp > gp && Bp(Zp, Ip, qp);
              else if (Ip >= gp && (ap > 0 && op.push(-ap), op.push(Cp + ap), ap = 0, zp)) {
                let pp = Zp.dom.lastChild,
                  op = pp ? Yp(pp) : [];
                if (op.length) {
                  let pp = op[op.length - 1],
                    gp = Dp ? pp.right - qp.left : qp.right - pp.left;
                  gp > Op && (Op = gp, this.minWidth = Tp, this.minWidthFrom = Ip, this.minWidthTo = jp)
                }
              }
              lp && bp == pp.children.length - 1 && (ap += lp.bottom - qp.bottom), Ip = jp + Zp.breakAfter
            }
          };
        return Bp(this.tile, 0, null), op
      }
      textDirectionAt(pp) {
        let {
          tile: op
        } = this.tile.resolveBlock(pp, 1);
        return "rtl" == getComputedStyle(op.dom).direction ? Io.RTL : Io.LTR
      }
      measureTextSize() {
        let pp = this.tile.blockTiles((pp => {
          if (pp.isLine() && pp.children.length && pp.length <= 20) {
            let op, gp = 0;
            for (let Zp of pp.children) {
              if (!Zp.isText() || /[^ -~]/.test(Zp.text)) return;
              let pp = Yp(Zp.dom);
              if (1 != pp.length) return;
              gp += pp[0].width, op = pp[0].height
            }
            if (gp) return {
              lineHeight: pp.dom.getBoundingClientRect().height,
              charWidth: gp / pp.length,
              textHeight: op
            }
          }
        }));
        if (pp) return pp;
        let op, gp, Zp, Tp = document.createElement("div");
        return Tp.className = "cm-line", Tp.style.width = "99999px", Tp.style.position = "absolute", Tp.textContent = "abc def ghi jkl mno pqr stu", this.view.observer.ignore((() => {
          this.tile.dom.appendChild(Tp);
          let pp = Yp(Tp.firstChild)[0];
          op = Tp.getBoundingClientRect().height, gp = pp && pp.width ? pp.width / 27 : 7, Zp = pp && pp.height ? pp.height : op, Tp.remove()
        })), {
          lineHeight: op,
          charWidth: gp,
          textHeight: Zp
        }
      }
      computeBlockGapDeco() {
        let pp = [],
          op = this.view.viewState;
        for (let gp = 0, Zp = 0;; Zp++) {
          let Tp = Zp == op.viewports.length ? null : op.viewports[Zp],
            zp = Tp ? Tp.from - 1 : this.view.state.doc.length;
          if (zp > gp) {
            let Zp = (op.lineBlockAt(zp).bottom - op.lineBlockAt(gp).top) / this.view.scaleY;
            pp.push(Mp.replace({
              widget: new xg(Zp),
              block: !0,
              inclusive: !0,
              isBlockGap: !0
            }).range(gp, zp))
          }
          if (!Tp) break;
          gp = Tp.to + 1
        }
        return Mp.set(pp)
      }
      updateDeco() {
        let pp = 1,
          op = this.view.state.facet(Zg).map((op => (this.dynamicDecorationMap[pp++] = "function" == typeof op) ? op(this.view) : op)),
          gp = !1,
          Tp = this.view.state.facet(zg).map(((pp, op) => {
            let Zp = "function" == typeof pp;
            return Zp && (gp = !0), Zp ? pp(this.view) : pp
          }));
        for (Tp.length && (this.dynamicDecorationMap[pp++] = gp, op.push(Zp.G.join(Tp))), this.wZ = [this.editContextFormatting, ...op, this.computeBlockGapDeco(), this.view.viewState.lineGapDeco]; pp < this.wZ.length;) this.dynamicDecorationMap[pp++] = !1;
        this.blockWrappers = this.view.state.facet(Tg).map((pp => "function" == typeof pp ? pp(this.view) : pp))
      }
      scrollIntoView(pp) {
        var op;
        if (pp.isSnapshot) {
          let op = this.view.viewState.lineBlockAt(pp.range.head);
          return this.view.scrollDOM.scrollTop = op.top - pp.yMargin, void(this.view.scrollDOM.scrollLeft = pp.xMargin)
        }
        for (let Ip of this.view.state.facet(xo)) try {
          if (Ip(this.view, pp.range, pp)) return !0
        } catch (Bp) {
          to(this.view.state, Bp, "scroll handler")
        }
        let gp, {
            range: Zp
          } = pp,
          Tp = this.coordsAt(Zp.head, null !== (op = Zp.assoc) && void 0 !== op ? op : Zp.empty ? 0 : Zp.head > Zp.anchor ? -1 : 1);
        if (!Tp) return;
        !Zp.empty && (gp = this.coordsAt(Zp.anchor, Zp.anchor > Zp.head ? -1 : 1)) && (Tp = {
          left: Math.min(Tp.left, gp.left),
          top: Math.min(Tp.top, gp.top),
          right: Math.max(Tp.right, gp.right),
          bottom: Math.max(Tp.bottom, gp.bottom)
        });
        let zp = Ig(this.view),
          Op = {
            left: Tp.left - zp.left,
            top: Tp.top - zp.top,
            right: Tp.right + zp.right,
            bottom: Tp.bottom + zp.bottom
          },
          {
            offsetWidth: Dp,
            offsetHeight: ap
          } = this.view.scrollDOM;
        if (function(pp, op, gp, Zp, Tp, zp, Op, Dp) {
            let ap = pp.ownerDocument,
              Bp = ap.defaultView || window;
            for (let Ip = pp, lp = !1; Ip && !lp;)
              if (1 == Ip.nodeType) {
                let pp, bp = Ip == ap.body,
                  jp = 1,
                  qp = 1;
                if (bp) pp = fp(Bp);
                else {
                  if (/^(fixed|sticky)$/.test(getComputedStyle(Ip).position) && (lp = !0), Ip.scrollHeight <= Ip.clientHeight && Ip.scrollWidth <= Ip.clientWidth) {
                    Ip = Ip.assignedSlot || Ip.parentNode;
                    continue
                  }
                  let op = Ip.getBoundingClientRect();
                  ({
                    scaleX: jp,
                    scaleY: qp
                  } = Kp(Ip, op)), pp = {
                    left: op.left,
                    right: op.left + Ip.clientWidth * jp,
                    top: op.top,
                    bottom: op.top + Ip.clientHeight * qp
                  }
                }
                let Cp = 0,
                  ip = 0;
                if ("nearest" == Tp) op.top < pp.top + Op ? (ip = op.top - (pp.top + Op), gp > 0 && op.bottom > pp.bottom + ip && (ip = op.bottom - pp.bottom + Op)) : op.bottom > pp.bottom - Op && (ip = op.bottom - pp.bottom + Op, gp < 0 && op.top - ip < pp.top && (ip = op.top - (pp.top + Op)));
                else {
                  let Zp = op.bottom - op.top,
                    zp = pp.bottom - pp.top;
                  ip = ("center" == Tp && Zp <= zp ? op.top + Zp / 2 - zp / 2 : "start" == Tp || "center" == Tp && gp < 0 ? op.top - Op : op.bottom - zp + Op) - pp.top
                }
                if ("nearest" == Zp ? op.left < pp.left + zp ? (Cp = op.left - (pp.left + zp), gp > 0 && op.right > pp.right + Cp && (Cp = op.right - pp.right + zp)) : op.right > pp.right - zp && (Cp = op.right - pp.right + zp, gp < 0 && op.left < pp.left + Cp && (Cp = op.left - (pp.left + zp))) : Cp = ("center" == Zp ? op.left + (op.right - op.left) / 2 - (pp.right - pp.left) / 2 : "start" == Zp == Dp ? op.left - zp : op.right - (pp.right - pp.left) + zp) - pp.left, Cp || ip)
                  if (bp) Bp.scrollBy(Cp, ip);
                  else {
                    let pp = 0,
                      gp = 0;
                    if (ip) {
                      let pp = Ip.scrollTop;
                      Ip.scrollTop += ip / qp, gp = (Ip.scrollTop - pp) * qp
                    }
                    if (Cp) {
                      let op = Ip.scrollLeft;
                      Ip.scrollLeft += Cp / jp, pp = (Ip.scrollLeft - op) * jp
                    }
                    op = {
                      left: op.left - pp,
                      top: op.top - gp,
                      right: op.right - pp,
                      bottom: op.bottom - gp
                    }, pp && Math.abs(pp - Cp) < 1 && (Zp = "nearest"), gp && Math.abs(gp - ip) < 1 && (Tp = "nearest")
                  } if (bp) break;
                (op.top < pp.top || op.bottom > pp.bottom || op.left < pp.left || op.right > pp.right) && (op = {
                  left: Math.max(op.left, pp.left),
                  right: Math.min(op.right, pp.right),
                  top: Math.max(op.top, pp.top),
                  bottom: Math.min(op.bottom, pp.bottom)
                }), Ip = Ip.assignedSlot || Ip.parentNode
              } else {
                if (11 != Ip.nodeType) break;
                Ip = Ip.host
              }
          }(this.view.scrollDOM, Op, Zp.head < Zp.anchor ? -1 : 1, pp.x, pp.y, Math.max(Math.min(pp.xMargin, Dp), -Dp), Math.max(Math.min(pp.yMargin, ap), -ap), this.view.textDirection == Io.LTR), window.visualViewport && window.innerHeight - window.visualViewport.height > 1 && (Tp.top > window.pageYOffset + window.visualViewport.offsetTop + window.visualViewport.height || Tp.bottom < window.pageYOffset + window.visualViewport.offsetTop)) {
          let pp = this.view.docView.lineAt(Zp.head, 1);
          pp && pp.dom.scrollIntoView({
            block: "nearest"
          })
        }
      }
      lineHasWidget(pp) {
        let op = pp => pp.isWidget() || pp.children.some(op);
        return op(this.tile.resolveBlock(pp, 1).tile)
      }
      destroy() {
        Pg(this.tile)
      }
    }

    function Pg(pp, op) {
      let gp = null === op || void 0 === op ? void 0 : op.get(pp);
      if (1 != gp) {
        null == gp && pp.destroy();
        for (let gp of pp.children) Pg(gp, op)
      }
    }

    function Hg(pp, op) {
      let gp = pp.observer.selectionRange;
      if (!gp.focusNode) return null;
      let Zp = Do(gp.focusNode, gp.focusOffset),
        Tp = ao(gp.focusNode, gp.focusOffset),
        zp = Zp || Tp;
      if (Tp && Zp && Tp.node != Zp.node) {
        let op = Cg.get(Tp.node);
        if (!op || op.isText() && op.text != Tp.node.nodeValue) zp = Tp;
        else if (pp.docView.lastCompositionAfterCursor) {
          let pp = Cg.get(Zp.node);
          !pp || pp.isText() && pp.text != Zp.node.nodeValue || (zp = Tp)
        }
      }
      if (pp.docView.lastCompositionAfterCursor = zp != Zp, !zp) return null;
      let Op = op - zp.offset;
      return {
        from: Op,
        to: Op + zp.node.nodeValue.length,
        node: zp.node
      }
    }
    let ug = class {
      constructor() {
        this.changes = []
      }
      compareRange(pp, op) {
        cp(pp, op, this.changes)
      }
      comparePoint(pp, op) {
        cp(pp, op, this.changes)
      }
      boundChange(pp) {
        cp(pp, pp, this.changes)
      }
    };
    class Yg {
      constructor() {
        this.changes = []
      }
      compareRange(pp, op) {
        cp(pp, op, this.changes)
      }
      comparePoint() {}
      boundChange(pp) {
        cp(pp, pp, this.changes)
      }
    }
    class xg extends Lp {
      constructor(pp) {
        super(), this.height = pp
      }
      toDOM() {
        let pp = document.createElement("div");
        return pp.className = "cm-gap", this.updateDOM(pp), pp
      }
      eq(pp) {
        return pp.height == this.height
      }
      updateDOM(pp) {
        return pp.style.height = this.height + "px", !0
      }
      get editable() {
        return !0
      }
      get estimatedHeight() {
        return this.height
      }
      ignoreEvent() {
        return !1
      }
    }

    function Qg(pp, op, gp) {
      let Zp = pp.lineBlockAt(op);
      if (Array.isArray(Zp.type)) {
        let pp;
        for (let Tp of Zp.type) {
          if (Tp.from > op) break;
          if (!(Tp.to < op)) {
            if (Tp.from < op && Tp.to > op) return Tp;
            pp && (Tp.type != kp.Text || pp.type == Tp.type && !(gp < 0 ? Tp.from < op : Tp.to > op)) || (pp = Tp)
          }
        }
        return pp || Zp
      }
      return Zp
    }

    function Eg(pp, op, gp, Zp) {
      let Tp = pp.state.doc.lineAt(op.head),
        zp = pp.bidiSpans(Tp),
        Op = pp.textDirectionAt(Tp.from);
      for (let Dp = op, ap = null;;) {
        let op = ko(Tp, zp, Op, Dp, gp),
          Bp = Lo;
        if (!op) {
          if (Tp.number == (gp ? pp.state.doc.lines : 1)) return Dp;
          Bp = "\n", Tp = pp.state.doc.line(Tp.number + (gp ? 1 : -1)), zp = pp.bidiSpans(Tp), op = pp.visualLineSide(Tp, !gp)
        }
        if (ap) {
          if (!ap(Bp)) return Dp
        } else {
          if (!Zp) return op;
          ap = Zp(Bp)
        }
        Dp = op
      }
    }

    function hg(pp, op, gp) {
      for (;;) {
        let Zp = 0;
        for (let Tp of pp) Tp.between(op - 1, op + 1, ((pp, Tp, zp) => {
          if (op > pp && op < Tp) {
            let zp = Zp || gp || (op - pp < Tp - op ? -1 : 1);
            op = zp < 0 ? pp : Tp, Zp = zp
          }
        }));
        if (!Zp) return op
      }
    }

    function tg(pp, op) {
      let gp = null;
      for (let Tp = 0; Tp < op.tl.length; Tp++) {
        let zp = op.tl[Tp],
          Op = null;
        if (zp.empty) {
          let op = hg(pp, zp.from, 0);
          op != zp.from && (Op = Zp.n.cursor(op, -1))
        } else {
          let op = hg(pp, zp.from, -1),
            gp = hg(pp, zp.to, 1);
          op == zp.from && gp == zp.to || (Op = Zp.n.range(zp.from == zp.anchor ? op : gp, zp.from == zp.head ? op : gp))
        }
        Op && (gp || (gp = op.tl.slice()), gp[Tp] = Op)
      }
      return gp ? Zp.n.create(gp, op.mainIndex) : op
    }

    function eg(pp, op, gp) {
      let Tp = hg(pp.state.facet(Og).map((op => op(pp))), gp.from, op.head > gp.from ? -1 : 1);
      return Tp == gp.from ? gp : Zp.n.cursor(Tp, Tp < gp.from ? 1 : -1)
    }
    class fg {
      constructor(pp, op) {
        this.pos = pp, this.assoc = op
      }
    }

    function Kg(pp, op, gp, Tp) {
      let zp, Op = pp.contentDOM.getBoundingClientRect(),
        Dp = Op.top + pp.viewState.paddingTop,
        {
          x: ap,
          y: Bp
        } = op,
        Ip = Bp - Dp;
      for (;;) {
        if (Ip < 0) return new fg(0, 1);
        if (Ip > pp.viewState.docHeight) return new fg(pp.state.doc.length, -1);
        if (zp = pp.elementAtHeight(Ip), null == Tp) break;
        if (zp.type == kp.Text) {
          if (Tp < 0 ? zp.to < pp.viewport.from : zp.from > pp.viewport.to) break;
          let op = pp.docView.coordsAt(Tp < 0 ? zp.from : zp.to, Tp > 0 ? -1 : 1);
          if (op && (Tp < 0 ? op.top <= Ip + Dp : op.bottom >= Ip + Dp)) break
        }
        let op = pp.viewState.heightOracle.textHeight / 2;
        Ip = Tp > 0 ? zp.bottom + op : zp.top - op
      }
      if (pp.viewport.from >= zp.to || pp.viewport.to <= zp.from) {
        if (gp) return null;
        if (zp.type == kp.Text) {
          let op = function(pp, op, gp, Tp, zp) {
            let Op = Math.round((Tp - op.left) * pp.defaultCharacterWidth);
            if (pp.lineWrapping && gp.height > 1.5 * pp.defaultLineHeight) {
              let op = pp.viewState.heightOracle.textHeight;
              Op += Math.floor((zp - gp.top - .5 * (pp.defaultLineHeight - op)) / op) * pp.viewState.heightOracle.lineLength
            }
            let Dp = pp.state.sliceDoc(gp.from, gp.to);
            return gp.from + (0, Zp.ob)(Dp, Op, pp.state.tabSize)
          }(pp, Op, zp, ap, Bp);
          return new fg(op, op == zp.from ? 1 : -1)
        }
      }
      if (zp.type != kp.Text) return Ip < (zp.top + zp.bottom) / 2 ? new fg(zp.from, 1) : new fg(zp.to, -1);
      let lp = pp.docView.lineAt(zp.from, 2);
      return lp && lp.length == zp.length || (lp = pp.docView.lineAt(zp.from, -2)), new Ng(pp, ap, Bp, pp.textDirectionAt(zp.from)).scanTile(lp, zp.from)
    }
    class Ng {
      constructor(pp, op, gp, Zp) {
        this.view = pp, this.x = op, this.y = gp, this.baseDir = Zp, this.line = null, this.spans = null
      }
      bidiSpansAt(pp) {
        return (!this.line || this.line.from > pp || this.line.to < pp) && (this.line = this.view.state.doc.lineAt(pp), this.spans = this.view.bidiSpans(this.line)), this
      }
      baseDirAt(pp, op) {
        let {
          line: gp,
          spans: Zp
        } = this.bidiSpansAt(pp);
        return Zp[So.find(Zp, pp - gp.from, -1, op)].level == this.baseDir
      }
      dirAt(pp, op) {
        let {
          line: gp,
          spans: Zp
        } = this.bidiSpansAt(pp);
        return Zp[So.find(Zp, pp - gp.from, -1, op)].dir
      }
      bidiIn(pp, op) {
        let {
          spans: gp,
          line: Zp
        } = this.bidiSpansAt(pp);
        return gp.length > 1 || gp.length && (gp[0].level != this.baseDir || gp[0].to + Zp.from < op)
      }
      scan(pp, op) {
        let gp, Zp, Tp, zp = 0,
          Op = pp.length - 1,
          Dp = new Set,
          ap = this.bidiIn(pp[0], pp[Op]),
          Bp = -1,
          Ip = 1e9;
        pp: for (; zp < Op;) {
          let lp = Op - zp,
            bp = zp + Op >> 1;
          op: if (Dp.has(bp)) {
            let pp = zp + Math.floor(Math.random() * lp);
            for (let op = 0; op < lp; op++) {
              if (!Dp.has(pp)) {
                bp = pp;
                break op
              }
              pp++, pp == Op && (pp = zp)
            }
            break pp
          } Dp.add(bp);
          let jp = op(bp);
          if (jp)
            for (let op = 0; op < jp.length; op++) {
              let Dp = jp[op],
                lp = 0;
              if (!(0 == Dp.width && jp.length > 1)) {
                if (Dp.bottom < this.y)(!gp || gp.bottom < Dp.bottom) && (gp = Dp), lp = 1;
                else if (Dp.top > this.y)(!Zp || Zp.top > Dp.top) && (Zp = Dp), lp = -1;
                else {
                  let pp = Dp.left > this.x ? this.x - Dp.left : Dp.right < this.x ? this.x - Dp.right : 0,
                    op = Math.abs(pp);
                  op < Ip && (Bp = bp, Ip = op, Tp = Dp), pp && (lp = pp < 0 == (this.baseDir == Io.LTR) ? -1 : 1)
                } - 1 != lp || ap && !this.baseDirAt(pp[bp], 1) ? 1 != lp || ap && !this.baseDirAt(pp[bp + 1], -1) || (zp = bp + 1) : Op = bp
              }
            }
        }
        if (!Tp) {
          let Tp = gp && (!Zp || this.y - gp.bottom < Zp.top - this.y) ? gp : Zp;
          return this.y = (Tp.top + Tp.bottom) / 2, this.scan(pp, op)
        }
        if (Ip) {
          if (gp && gp.bottom > Tp.top) return this.y = gp.bottom - 1, this.scan(pp, op);
          if (Zp && Zp.top < Tp.bottom) return this.y = Zp.top + 1, this.scan(pp, op)
        }
        let lp = (ap ? this.dirAt(pp[Bp], 1) : this.baseDir) == Io.LTR;
        return {
          i: Bp,
          after: this.x > (Tp.left + Tp.right) / 2 == lp
        }
      }
      scanText(pp, op) {
        let gp = [];
        for (let zp = 0; zp < pp.length; zp = (0, Zp.lb)(pp.text, zp)) gp.push(op + zp);
        gp.push(op + pp.length);
        let Tp = this.scan(gp, (Zp => {
          let Tp = gp[Zp] - op,
            zp = gp[Zp + 1] - op;
          return To(pp.dom, Tp, zp).getClientRects()
        }));
        return Tp.after ? new fg(gp[Tp.i + 1], -1) : new fg(gp[Tp.i], 1)
      }
      scanTile(pp, op) {
        if (!pp.length) return new fg(op, 1);
        if (1 == pp.children.length) {
          let gp = pp.children[0];
          if (gp.isText()) return this.scanText(gp, op);
          if (gp.isComposite()) return this.scanTile(gp, op)
        }
        let gp = [op];
        for (let Op = 0, Dp = op; Op < pp.children.length; Op++) gp.push(Dp += pp.children[Op].length);
        let Zp = this.scan(gp, (op => {
            let gp = pp.children[op];
            return 48 & gp.flags ? null : (1 == gp.dom.nodeType ? gp.dom : To(gp.dom, 0, gp.length)).getClientRects()
          })),
          Tp = pp.children[Zp.i],
          zp = gp[Zp.i];
        return Tp.isText() ? this.scanText(Tp, zp) : Tp.isComposite() ? this.scanTile(Tp, zp) : Zp.after ? new fg(gp[Zp.i + 1], -1) : new fg(zp, 1)
      }
    }
    const pZ = "\uffff";
    class oZ {
      constructor(pp, op) {
        this.points = pp, this.view = op, this.text = "", this.lineSeparator = op.state.facet(Zp.q.lineSeparator)
      }
      append(pp) {
        this.text += pp
      }
      lineBreak() {
        this.text += pZ
      }
      readRange(pp, op) {
        if (!pp) return this;
        let gp = pp.parentNode;
        for (let Zp = pp;;) {
          this.findPointBefore(gp, Zp);
          let pp = this.text.length;
          this.readNode(Zp);
          let Tp = Cg.get(Zp),
            zp = Zp.nextSibling;
          if (zp == op) {
            (null === Tp || void 0 === Tp ? void 0 : Tp.breakAfter) && !zp && gp != this.view.contentDOM && this.lineBreak();
            break
          }
          let Op = Cg.get(zp);
          (Tp && Op ? Tp.breakAfter : (Tp ? Tp.breakAfter : Ep(Zp)) || Ep(zp) && ("BR" != Zp.nodeName || (null === Tp || void 0 === Tp ? void 0 : Tp.isWidget())) && this.text.length > pp) && !ZZ(zp, op) && this.lineBreak(), Zp = zp
        }
        return this.findPointBefore(gp, op), this
      }
      readTextNode(pp) {
        let op = pp.nodeValue;
        for (let gp of this.points) gp.node == pp && (gp.pos = this.text.length + Math.min(gp.offset, op.length));
        for (let gp = 0, Zp = this.lineSeparator ? null : /\r\n?|\n/g;;) {
          let Tp, zp = -1,
            Op = 1;
          if (this.lineSeparator ? (zp = op.indexOf(this.lineSeparator, gp), Op = this.lineSeparator.length) : (Tp = Zp.exec(op)) && (zp = Tp.index, Op = Tp[0].length), this.append(op.slice(gp, zp < 0 ? op.length : zp)), zp < 0) break;
          if (this.lineBreak(), Op > 1)
            for (let op of this.points) op.node == pp && op.pos > this.text.length && (op.pos -= Op - 1);
          gp = zp + Op
        }
      }
      readNode(pp) {
        let op = Cg.get(pp),
          gp = op && op.overrideDOMText;
        if (null != gp) {
          this.findPointInside(pp, gp.length);
          for (let pp = gp.iter(); !pp.next().done;) pp.lineBreak ? this.lineBreak() : this.append(pp.value)
        } else 3 == pp.nodeType ? this.readTextNode(pp) : "BR" == pp.nodeName ? pp.nextSibling && this.lineBreak() : 1 == pp.nodeType && this.readRange(pp.firstChild, null)
      }
      findPointBefore(pp, op) {
        for (let gp of this.points) gp.node == pp && pp.childNodes[gp.offset] == op && (gp.pos = this.text.length)
      }
      findPointInside(pp, op) {
        for (let gp of this.points)(3 == pp.nodeType ? gp.node == pp : pp.contains(gp.node)) && (gp.pos = this.text.length + (gZ(pp, gp.node, gp.offset) ? op : 0))
      }
    }

    function gZ(pp, op, gp) {
      for (;;) {
        if (!op || gp < tp(op)) return !1;
        if (op == pp) return !0;
        gp = Qp(op) + 1, op = op.parentNode
      }
    }

    function ZZ(pp, op) {
      let gp;
      for (; pp != op && pp; pp = pp.nextSibling) {
        let op = Cg.get(pp);
        if (!(null === op || void 0 === op ? void 0 : op.isWidget())) return !1;
        op && (gp || (gp = [])).push(op)
      }
      if (gp)
        for (let Zp of gp) {
          let pp = Zp.overrideDOMText;
          if (null === pp || void 0 === pp ? void 0 : pp.length) return !1
        }
      return !0
    }
    class TZ {
      constructor(pp, op) {
        this.node = pp, this.offset = op, this.pos = -1
      }
    }
    class zZ {
      constructor(pp, op, gp, Tp) {
        this.typeOver = Tp, this.bounds = null, this.text = "", this.domChanged = op > -1;
        let {
          impreciseHead: zp,
          impreciseAnchor: Op
        } = pp.docView, Dp = pp.state.selection;
        if (pp.state.readOnly && op > -1) this.newSel = null;
        else if (op > -1 && (this.bounds = OZ(pp.docView.tile, op, gp, 0))) {
          let op = zp || Op ? [] : function(pp) {
              let op = [];
              if (pp.root.activeElement != pp.contentDOM) return op;
              let {
                anchorNode: gp,
                anchorOffset: Zp,
                focusNode: Tp,
                focusOffset: zp
              } = pp.observer.selectionRange;
              gp && (op.push(new TZ(gp, Zp)), Tp == gp && zp == Zp || op.push(new TZ(Tp, zp)));
              return op
            }(pp),
            gp = new oZ(op, pp);
          gp.readRange(this.bounds.startDOM, this.bounds.endDOM), this.text = gp.text, this.newSel = function(pp, op) {
            if (0 == pp.length) return null;
            let gp = pp[0].pos,
              Tp = 2 == pp.length ? pp[1].pos : gp;
            return gp > -1 && Tp > -1 ? Zp.n.single(gp + op, Tp + op) : null
          }(op, this.bounds.from)
        } else {
          let op = pp.observer.selectionRange,
            gp = zp && zp.node == op.focusNode && zp.offset == op.focusOffset || !Pp(pp.contentDOM, op.focusNode) ? Dp.main.head : pp.docView.posFromDOM(op.focusNode, op.focusOffset),
            Tp = Op && Op.node == op.anchorNode && Op.offset == op.anchorOffset || !Pp(pp.contentDOM, op.anchorNode) ? Dp.main.anchor : pp.docView.posFromDOM(op.anchorNode, op.anchorOffset),
            ap = pp.viewport;
          if ((Rp.ios || Rp.chrome) && Dp.main.empty && gp != Tp && (ap.from > 0 || ap.to < pp.state.doc.length)) {
            let op = Math.min(gp, Tp),
              Zp = Math.max(gp, Tp),
              zp = ap.from - op,
              Op = ap.to - Zp;
            0 != zp && 1 != zp && 0 != op || 0 != Op && -1 != Op && Zp != pp.state.doc.length || (gp = 0, Tp = pp.state.doc.length)
          }
          if (pp.inputState.composing > -1 && Dp.tl.length > 1) this.newSel = Dp.replaceRange(Zp.n.range(Tp, gp));
          else if (pp.lineWrapping && Tp == gp && (!Dp.main.empty || Dp.main.head != gp) && pp.inputState.lastTouchTime > Date.now() - 100) {
            let op = pp.coordsAtPos(gp, -1),
              Tp = 0;
            op && (Tp = pp.inputState.lastTouchY <= op.bottom ? -1 : 1), this.newSel = Zp.n.create([Zp.n.cursor(gp, Tp)])
          } else this.newSel = Zp.n.single(Tp, gp)
        }
      }
    }

    function OZ(pp, op, gp, Zp) {
      if (pp.isComposite()) {
        let Tp = -1,
          zp = -1,
          Op = -1,
          Dp = -1;
        for (let ap = 0, Bp = Zp, Ip = Zp; ap < pp.children.length; ap++) {
          let Zp = pp.children[ap],
            lp = Bp + Zp.length;
          if (Bp < op && lp > gp) return OZ(Zp, op, gp, Bp);
          if (lp >= op && -1 == Tp && (Tp = ap, zp = Bp), Bp > gp && Zp.dom.parentNode == pp.dom) {
            Op = ap, Dp = Ip;
            break
          }
          Ip = lp, Bp = lp + Zp.breakAfter
        }
        return {
          from: zp,
          to: Dp < 0 ? Zp + pp.length : Dp,
          startDOM: (Tp ? pp.children[Tp - 1].dom.nextSibling : null) || pp.dom.firstChild,
          endDOM: Op < pp.children.length && Op >= 0 ? pp.children[Op].dom : null
        }
      }
      return pp.isText() ? {
        from: Zp,
        to: Zp + pp.length,
        startDOM: pp.dom,
        endDOM: pp.dom.nextSibling
      } : null
    }

    function DZ(pp, op) {
      let gp, {
          newSel: Tp
        } = op,
        {
          state: zp
        } = pp,
        Op = zp.selection.main,
        Dp = pp.inputState.lastKeyTime > Date.now() - 100 ? pp.inputState.lastKeyCode : -1;
      if (op.bounds) {
        let {
          from: pp,
          to: Tp
        } = op.bounds, ap = Op.from, Bp = null;
        (8 === Dp || Rp.android && op.text.length < Tp - pp) && (ap = Op.to, Bp = "end");
        let Ip, lp, bp = zp.doc.sliceString(pp, Tp, pZ);
        !Op.empty && Op.from >= pp && Op.to <= Tp && (op.typeOver || bp != op.text) && bp.slice(0, Op.from - pp) == op.text.slice(0, Op.from - pp) && bp.slice(Op.to - pp) == op.text.slice(Ip = op.text.length - (bp.length - (Op.to - pp))) ? gp = {
          from: Op.from,
          to: Op.to,
          insert: Zp.V.of(op.text.slice(Op.from - pp, Ip).split(pZ))
        } : (lp = BZ(bp, op.text, ap - pp, Bp)) && (Rp.chrome && 13 == Dp && lp.toB == lp.from + 2 && op.text.slice(lp.from, lp.toB) == pZ + pZ && lp.toB--, gp = {
          from: pp + lp.from,
          to: pp + lp.toA,
          insert: Zp.V.of(op.text.slice(lp.from, lp.toB).split(pZ))
        })
      } else Tp && (!pp.hasFocus && zp.facet(eo) || IZ(Tp, Op)) && (Tp = null);
      if (!gp && !Tp) return !1;
      if ((Rp.mac || Rp.android) && gp && gp.from == gp.to && gp.from == Op.head - 1 && /^\. ?$/.test(gp.insert.toString()) && "off" == pp.contentDOM.getAttribute("autocorrect") ? (Tp && 2 == gp.insert.length && (Tp = Zp.n.single(Tp.main.anchor - 1, Tp.main.head - 1)), gp = {
          from: gp.from,
          to: gp.to,
          insert: Zp.V.of([gp.insert.toString().replace(".", " ")])
        }) : zp.doc.lineAt(Op.from).to < Op.to && pp.docView.lineHasWidget(Op.to) && pp.inputState.insertingTextAt > Date.now() - 50 ? gp = {
          from: Op.from,
          to: Op.to,
          insert: zp.toText(pp.inputState.insertingText)
        } : Rp.chrome && gp && gp.from == gp.to && gp.from == Op.head && "\n " == gp.insert.toString() && pp.lineWrapping && (Tp && (Tp = Zp.n.single(Tp.main.anchor - 1, Tp.main.head - 1)), gp = {
          from: Op.from,
          to: Op.to,
          insert: Zp.V.of([" "])
        }), gp) return aZ(pp, gp, Tp, Dp);
      if (Tp && !IZ(Tp, Op)) {
        let op = !1,
          gp = "select";
        return pp.inputState.lastSelectionTime > Date.now() - 50 && ("select" == pp.inputState.lastSelectionOrigin && (op = !0), gp = pp.inputState.lastSelectionOrigin, "select.pointer" == gp && (Tp = tg(zp.facet(Og).map((op => op(pp))), Tp))), pp.dispatch({
          selection: Tp,
          scrollIntoView: op,
          userEvent: gp
        }), !0
      }
      return !1
    }

    function aZ(pp, op, gp) {
      let Tp = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : -1;
      if (Rp.ios && pp.inputState.flushIOSKey(op)) return !0;
      let zp = pp.state.selection.main;
      if (Rp.android && (op.to == zp.to && (op.from == zp.from || op.from == zp.from - 1 && " " == pp.state.sliceDoc(op.from, zp.from)) && 1 == op.insert.length && 2 == op.insert.lines && zo(pp.contentDOM, "Enter", 13) || (op.from == zp.from - 1 && op.to == zp.to && 0 == op.insert.length || 8 == Tp && op.insert.length < op.to - op.from && op.to > zp.head) && zo(pp.contentDOM, "Backspace", 8) || op.from == zp.from && op.to == zp.to + 1 && 0 == op.insert.length && zo(pp.contentDOM, "Delete", 46))) return !0;
      let Op, Dp = op.insert.toString();
      pp.inputState.composing >= 0 && pp.inputState.composing++;
      let ap = () => Op || (Op = function(pp, op, gp) {
        let Tp, zp = pp.state,
          Op = zp.selection.main,
          Dp = -1;
        if (op.from == op.to && op.from < Op.from || op.from > Op.to) {
          let gp = op.from < Op.from ? -1 : 1,
            Zp = gp < 0 ? Op.from : Op.to,
            Tp = hg(zp.facet(Og).map((op => op(pp))), Zp, gp);
          op.from == Tp && (Dp = Tp)
        }
        if (Dp > -1) Tp = {
          changes: op,
          selection: Zp.n.cursor(op.from + op.insert.length, -1)
        };
        else if (op.from >= Op.from && op.to <= Op.to && op.to - op.from >= (Op.to - Op.from) / 3 && (!gp || gp.main.empty && gp.main.from == op.from + op.insert.length) && pp.inputState.composing < 0) {
          let gp = Op.from < op.from ? zp.sliceDoc(Op.from, op.from) : "",
            Zp = Op.to > op.to ? zp.sliceDoc(op.to, Op.to) : "";
          Tp = zp.replaceSelection(pp.state.toText(gp + op.insert.sliceString(0, void 0, pp.state.lineBreak) + Zp))
        } else {
          let Dp = zp.changes(op),
            ap = gp && gp.main.to <= Dp.newLength ? gp.main : void 0;
          if (zp.selection.tl.length > 1 && (pp.inputState.composing >= 0 || pp.inputState.compositionPendingChange) && op.to <= Op.to + 10 && op.to >= Op.to - 10) {
            let Bp, Ip = pp.state.sliceDoc(op.from, op.to),
              lp = gp && Hg(pp, gp.main.head);
            if (lp) {
              let pp = op.insert.length - (op.to - op.from);
              Bp = {
                from: lp.from,
                to: lp.to - pp
              }
            } else Bp = pp.state.doc.lineAt(Op.head);
            let bp = Op.to - op.to;
            Tp = zp.changeByRange((gp => {
              if (gp.from == Op.from && gp.to == Op.to) return {
                changes: Dp,
                range: ap || gp.map(Dp)
              };
              let Tp = gp.to - bp,
                lp = Tp - Ip.length;
              if (pp.state.sliceDoc(lp, Tp) != Ip || Tp >= Bp.from && lp <= Bp.to) return {
                range: gp
              };
              let jp = zp.changes({
                  from: lp,
                  to: Tp,
                  insert: op.insert
                }),
                qp = gp.to - Op.to;
              return {
                changes: jp,
                range: ap ? Zp.n.range(Math.max(0, ap.anchor + qp), Math.max(0, ap.head + qp)) : gp.map(jp)
              }
            }))
          } else Tp = {
            changes: Dp,
            selection: ap && zp.selection.replaceRange(ap)
          }
        }
        let ap = "input.type";
        (pp.composing || pp.inputState.compositionPendingChange && pp.inputState.compositionEndedAt > Date.now() - 50) && (pp.inputState.compositionPendingChange = !1, ap += ".compose", pp.inputState.compositionFirstChange && (ap += ".start", pp.inputState.compositionFirstChange = !1));
        return zp.update(Tp, {
          userEvent: ap,
          scrollIntoView: !0
        })
      }(pp, op, gp));
      return pp.state.facet(Go).some((gp => gp(pp, op.from, op.to, Dp, ap))) || pp.dispatch(ap()), !0
    }

    function BZ(pp, op, gp, Zp) {
      let Tp = Math.min(pp.length, op.length),
        zp = 0;
      for (; zp < Tp && pp.charCodeAt(zp) == op.charCodeAt(zp);) zp++;
      if (zp == Tp && pp.length == op.length) return null;
      let Op = pp.length,
        Dp = op.length;
      for (; Op > 0 && Dp > 0 && pp.charCodeAt(Op - 1) == op.charCodeAt(Dp - 1);) Op--, Dp--;
      if ("end" == Zp) {
        gp -= Op + Math.max(0, zp - Math.min(Op, Dp)) - zp
      }
      if (Op < zp && pp.length < op.length) {
        zp -= gp <= zp && gp >= Op ? zp - gp : 0, Dp = zp + (Dp - Op), Op = zp
      } else if (Dp < zp) {
        zp -= gp <= zp && gp >= Dp ? zp - gp : 0, Op = zp + (Op - Dp), Dp = zp
      }
      return {
        from: zp,
        toA: Op,
        toB: Dp
      }
    }

    function IZ(pp, op) {
      return op.head == pp.main.head && op.anchor == pp.main.anchor
    }
    class lZ {
      setSelectionOrigin(pp) {
        this.lastSelectionOrigin = pp, this.lastSelectionTime = Date.now()
      }
      constructor(pp) {
        this.view = pp, this.lastKeyCode = 0, this.lastKeyTime = 0, this.lastTouchTime = 0, this.lastTouchX = 0, this.lastTouchY = 0, this.lastFocusTime = 0, this.lastScrollTop = 0, this.lastScrollLeft = 0, this.lastWheelEvent = 0, this.pendingIOSKey = void 0, this.tabFocusMode = -1, this.lastSelectionOrigin = null, this.lastSelectionTime = 0, this.lastContextMenu = 0, this.scrollHandlers = [], this.handlers = Object.create(null), this.composing = -1, this.compositionFirstChange = null, this.compositionEndedAt = 0, this.compositionPendingKey = !1, this.compositionPendingChange = !1, this.insertingText = "", this.insertingTextAt = 0, this.mouseSelection = null, this.draggedContent = null, this.handleEvent = this.handleEvent.bind(this), this.notifiedFocused = pp.hasFocus, Rp.safari && pp.contentDOM.addEventListener("input", (() => null)), Rp.gecko && function(pp) {
          WZ.has(pp) || (WZ.add(pp), pp.addEventListener("copy", (() => {})), pp.addEventListener("cut", (() => {})))
        }(pp.contentDOM.ownerDocument)
      }
      handleEvent(pp) {
        (function(pp, op) {
          if (!op.bubbles) return !0;
          if (op.defaultPrevented) return !1;
          for (let gp, Zp = op.target; Zp != pp.contentDOM; Zp = Zp.parentNode)
            if (!Zp || 11 == Zp.nodeType || (gp = Cg.get(Zp)) && gp.isWidget() && !gp.isHidden && gp.widget.ignoreEvent(op)) return !1;
          return !0
        })(this.view, pp) && !this.ignoreDuringComposition(pp) && ("keydown" == pp.type && this.keydown(pp) || (0 != this.view.updateState ? Promise.resolve().then((() => this.runHandlers(pp.type, pp))) : this.runHandlers(pp.type, pp)))
      }
      runHandlers(pp, op) {
        let gp = this.handlers[pp];
        if (gp) {
          for (let pp of gp.observers) pp(this.view, op);
          for (let pp of gp.handlers) {
            if (op.defaultPrevented) break;
            if (pp(this.view, op)) {
              op.preventDefault();
              break
            }
          }
        }
      }
      ensureHandlers(pp) {
        let op = jZ(pp),
          gp = this.handlers,
          Zp = this.view.contentDOM;
        for (let Tp in op)
          if ("scroll" != Tp) {
            let pp = !op[Tp].handlers.length,
              zp = gp[Tp];
            zp && pp != !zp.handlers.length && (Zp.removeEventListener(Tp, this.handleEvent), zp = null), zp || Zp.addEventListener(Tp, this.handleEvent, {
              passive: pp
            })
          } for (let Tp in gp) "scroll" == Tp || op[Tp] || Zp.removeEventListener(Tp, this.handleEvent);
        this.handlers = op
      }
      keydown(pp) {
        if (this.lastKeyCode = pp.keyCode, this.lastKeyTime = Date.now(), 9 == pp.keyCode && this.tabFocusMode > -1 && (!this.tabFocusMode || Date.now() <= this.tabFocusMode)) return !0;
        if (this.tabFocusMode > 0 && 27 != pp.keyCode && iZ.indexOf(pp.keyCode) < 0 && (this.tabFocusMode = -1), Rp.android && Rp.chrome && !pp.synthetic && (13 == pp.keyCode || 8 == pp.keyCode)) return this.view.observer.delayAndroidKey(pp.key, pp.keyCode), !0;
        let op;
        return !Rp.ios || pp.synthetic || pp.altKey || pp.metaKey || pp.shiftKey || !((op = qZ.find((op => op.keyCode == pp.keyCode))) && !pp.ctrlKey || CZ.indexOf(pp.key) > -1 && pp.ctrlKey) ? (229 != pp.keyCode && this.view.observer.forceFlush(), !1) : (this.pendingIOSKey = op || pp, setTimeout((() => this.flushIOSKey()), 250), !0)
      }
      flushIOSKey(pp) {
        let op = this.pendingIOSKey;
        return !!op && (!("Enter" == op.key && pp && pp.from < pp.to && /^\S+$/.test(pp.insert.toString())) && (this.pendingIOSKey = void 0, zo(this.view.contentDOM, op.key, op.keyCode, op instanceof KeyboardEvent ? op : void 0)))
      }
      ignoreDuringComposition(pp) {
        return !(!/^key/.test(pp.type) || pp.synthetic) && (this.composing > 0 || !!(Rp.safari && !Rp.ios && this.compositionPendingKey && Date.now() - this.compositionEndedAt < 100) && (this.compositionPendingKey = !1, !0))
      }
      startMouseSelection(pp) {
        this.mouseSelection && this.mouseSelection.destroy(), this.mouseSelection = pp
      }
      update(pp) {
        this.view.observer.update(pp), this.mouseSelection && this.mouseSelection.update(pp), this.draggedContent && pp.docChanged && (this.draggedContent = this.draggedContent.map(pp.changes)), pp.transactions.length && (this.lastKeyCode = this.lastSelectionTime = 0)
      }
      destroy() {
        this.mouseSelection && this.mouseSelection.destroy()
      }
    }

    function bZ(pp, op) {
      return (gp, Zp) => {
        try {
          return op.call(pp, Zp, gp)
        } catch (Tp) {
          to(gp.state, Tp)
        }
      }
    }

    function jZ(pp) {
      let op = Object.create(null);

      function gp(pp) {
        return op[pp] || (op[pp] = {
          observers: [],
          handlers: []
        })
      }
      for (let Zp of pp) {
        let pp = Zp.spec,
          op = pp && pp.plugin.domEventHandlers,
          Tp = pp && pp.plugin.domEventObservers;
        if (op)
          for (let zp in op) {
            let pp = op[zp];
            pp && gp(zp).handlers.push(bZ(Zp.value, pp))
          }
        if (Tp)
          for (let zp in Tp) {
            let pp = Tp[zp];
            pp && gp(zp).observers.push(bZ(Zp.value, pp))
          }
      }
      for (let Zp in dZ) gp(Zp).handlers.push(dZ[Zp]);
      for (let Zp in VZ) gp(Zp).observers.push(VZ[Zp]);
      return op
    }
    const qZ = [{
        key: "Backspace",
        keyCode: 8,
        inputType: "deleteContentBackward"
      }, {
        key: "Enter",
        keyCode: 13,
        inputType: "insertParagraph"
      }, {
        key: "Enter",
        keyCode: 13,
        inputType: "insertLineBreak"
      }, {
        key: "Delete",
        keyCode: 46,
        inputType: "deleteContentForward"
      }],
      CZ = "dthko",
      iZ = [16, 17, 18, 20, 91, 92, 224, 225];

    function UZ(pp) {
      return .7 * Math.max(0, pp) + 8
    }
    class rZ {
      constructor(pp, op, gp, Tp) {
        this.view = pp, this.startEvent = op, this.style = gp, this.mustSelect = Tp, this.scrollSpeed = {
          x: 0,
          y: 0
        }, this.scrolling = -1, this.lastEvent = op, this.scrollParents = Np(pp.contentDOM), this.atoms = pp.state.facet(Og).map((op => op(pp)));
        let zp = pp.contentDOM.ownerDocument;
        zp.addEventListener("mousemove", this.move = this.move.bind(this)), zp.addEventListener("mouseup", this.up = this.up.bind(this)), this.extend = op.shiftKey, this.multiple = pp.state.facet(Zp.q.allowMultipleSelections) && function(pp, op) {
          let gp = pp.state.facet(no);
          return gp.length ? gp[0](op) : Rp.mac ? op.metaKey : op.ctrlKey
        }(pp, op), this.dragging = !(! function(pp, op) {
          let {
            main: gp
          } = pp.state.selection;
          if (gp.empty) return !1;
          let Zp = wp(pp.root);
          if (!Zp || 0 == Zp.rangeCount) return !0;
          let Tp = Zp.getRangeAt(0).getClientRects();
          for (let zp = 0; zp < Tp.length; zp++) {
            let pp = Tp[zp];
            if (pp.left <= op.clientX && pp.right >= op.clientX && pp.top <= op.clientY && pp.bottom >= op.clientY) return !0
          }
          return !1
        }(pp, op) || 1 != LZ(op)) && null
      }
      start(pp) {
        !1 === this.dragging && this.select(pp)
      }
      move(pp) {
        if (0 == pp.buttons) return this.destroy();
        if (this.dragging || null == this.dragging && (op = this.startEvent, gp = pp, Math.max(Math.abs(op.clientX - gp.clientX), Math.abs(op.clientY - gp.clientY)) < 10)) return;
        var op, gp;
        this.select(this.lastEvent = pp);
        let Zp = 0,
          Tp = 0,
          zp = 0,
          Op = 0,
          Dp = this.view.win.innerWidth,
          ap = this.view.win.innerHeight;
        this.scrollParents.x && ({
          left: zp,
          right: Dp
        } = this.scrollParents.x.getBoundingClientRect()), this.scrollParents.y && ({
          top: Op,
          bottom: ap
        } = this.scrollParents.y.getBoundingClientRect());
        let Bp = Ig(this.view);
        pp.clientX - Bp.left <= zp + 6 ? Zp = -UZ(zp - pp.clientX) : pp.clientX + Bp.right >= Dp - 6 && (Zp = UZ(pp.clientX - Dp)), pp.clientY - Bp.top <= Op + 6 ? Tp = -UZ(Op - pp.clientY) : pp.clientY + Bp.bottom >= ap - 6 && (Tp = UZ(pp.clientY - ap)), this.setScrollSpeed(Zp, Tp)
      }
      up(pp) {
        null == this.dragging && this.select(this.lastEvent), this.dragging || pp.preventDefault(), this.destroy()
      }
      destroy() {
        this.setScrollSpeed(0, 0);
        let pp = this.view.contentDOM.ownerDocument;
        pp.removeEventListener("mousemove", this.move), pp.removeEventListener("mouseup", this.up), this.view.inputState.mouseSelection = this.view.inputState.draggedContent = null
      }
      setScrollSpeed(pp, op) {
        this.scrollSpeed = {
          x: pp,
          y: op
        }, pp || op ? this.scrolling < 0 && (this.scrolling = setInterval((() => this.scroll()), 50)) : this.scrolling > -1 && (clearInterval(this.scrolling), this.scrolling = -1)
      }
      scroll() {
        let {
          x: pp,
          y: op
        } = this.scrollSpeed;
        pp && this.scrollParents.x && (this.scrollParents.x.scrollLeft += pp, pp = 0), op && this.scrollParents.y && (this.scrollParents.y.scrollTop += op, op = 0), (pp || op) && this.view.win.scrollBy(pp, op), !1 === this.dragging && this.select(this.lastEvent)
      }
      select(pp) {
        let {
          view: op
        } = this, gp = tg(this.atoms, this.style.get(pp, this.extend, this.multiple));
        !this.mustSelect && gp.eq(op.state.selection, !1 === this.dragging) || this.view.dispatch({
          selection: gp,
          userEvent: "select.pointer"
        }), this.mustSelect = !1
      }
      update(pp) {
        pp.transactions.some((pp => pp.isUserEvent("input.type"))) ? this.destroy() : this.style.update(pp) && setTimeout((() => this.select(this.lastEvent)), 20)
      }
    }
    const dZ = Object.create(null),
      VZ = Object.create(null),
      vZ = Rp.ie && Rp.ie_version < 15 || Rp.ios && Rp.webkit_version < 604;

    function SZ(pp, op, gp) {
      for (let Zp of pp.facet(op)) gp = Zp(gp, pp);
      return gp
    }

    function RZ(pp, op) {
      op = SZ(pp.state, Po, op);
      let gp, {
          state: Tp
        } = pp,
        zp = 1,
        Op = Tp.toText(op),
        Dp = Op.lines == Tp.selection.tl.length;
      if (null != MZ && Tp.selection.tl.every((pp => pp.empty)) && MZ == Op.toString()) {
        let pp = -1;
        gp = Tp.changeByRange((gp => {
          let ap = Tp.doc.lineAt(gp.from);
          if (ap.from == pp) return {
            range: gp
          };
          pp = ap.from;
          let Bp = Tp.toText((Dp ? Op.line(zp++).text : op) + Tp.lineBreak);
          return {
            changes: {
              from: ap.from,
              insert: Bp
            },
            range: Zp.n.cursor(gp.from + Bp.length)
          }
        }))
      } else gp = Dp ? Tp.changeByRange((pp => {
        let op = Op.line(zp++);
        return {
          changes: {
            from: pp.from,
            to: pp.to,
            insert: op.text
          },
          range: Zp.n.cursor(pp.from + op.length)
        }
      })) : Tp.replaceSelection(Op);
      pp.dispatch(gp, {
        userEvent: "input.paste",
        scrollIntoView: !0
      })
    }

    function FZ(pp, op, gp, Tp) {
      if (1 == Tp) return Zp.n.cursor(op, gp);
      if (2 == Tp) return function(pp, op) {
        let gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          Tp = pp.charCategorizer(op),
          zp = pp.doc.lineAt(op),
          Op = op - zp.from;
        if (0 == zp.length) return Zp.n.cursor(op);
        0 == Op ? gp = 1 : Op == zp.length && (gp = -1);
        let Dp = Op,
          ap = Op;
        gp < 0 ? Dp = (0, Zp.lb)(zp.text, Op, !1) : ap = (0, Zp.lb)(zp.text, Op);
        let Bp = Tp(zp.text.slice(Dp, ap));
        for (; Dp > 0;) {
          let pp = (0, Zp.lb)(zp.text, Dp, !1);
          if (Tp(zp.text.slice(pp, Dp)) != Bp) break;
          Dp = pp
        }
        for (; ap < zp.length;) {
          let pp = (0, Zp.lb)(zp.text, ap);
          if (Tp(zp.text.slice(ap, pp)) != Bp) break;
          ap = pp
        }
        return Zp.n.range(Dp + zp.from, ap + zp.from)
      }(pp.state, op, gp);
      {
        let Tp = pp.docView.lineAt(op, gp),
          zp = pp.state.doc.lineAt(Tp ? Tp.posAtEnd : op),
          Op = Tp ? Tp.posAtStart : zp.from,
          Dp = Tp ? Tp.posAtEnd : zp.to;
        return Dp < pp.state.doc.length && Dp == zp.to && Dp++, Zp.n.range(Op, Dp)
      }
    }
    VZ.scroll = pp => {
      pp.inputState.lastScrollTop = pp.scrollDOM.scrollTop, pp.inputState.lastScrollLeft = pp.scrollDOM.scrollLeft
    }, VZ.wheel = VZ.mousewheel = pp => {
      pp.inputState.lastWheelEvent = Date.now()
    }, dZ.keydown = (pp, op) => (pp.inputState.setSelectionOrigin("select"), 27 == op.keyCode && 0 != pp.inputState.tabFocusMode && (pp.inputState.tabFocusMode = Date.now() + 2e3), !1), VZ.touchstart = (pp, op) => {
      let gp = pp.inputState,
        Zp = op.targetTouches[0];
      gp.lastTouchTime = Date.now(), Zp && (gp.lastTouchX = Zp.clientX, gp.lastTouchY = Zp.clientY), gp.setSelectionOrigin("select.pointer")
    }, VZ.touchmove = pp => {
      pp.inputState.setSelectionOrigin("select.pointer")
    }, dZ.mousedown = (pp, op) => {
      if (pp.observer.flush(), pp.inputState.lastTouchTime > Date.now() - 2e3) return !1;
      let gp = null;
      for (let Zp of pp.state.facet(mo))
        if (gp = Zp(pp, op), gp) break;
      if (gp || 0 != op.button || (gp = function(pp, op) {
          let gp = pp.posAndSideAtCoords({
              x: op.clientX,
              y: op.clientY
            }, !1),
            Tp = LZ(op),
            zp = pp.state.selection;
          return {
            update(pp) {
              pp.docChanged && (gp.pos = pp.changes.mapPos(gp.pos), zp = zp.map(pp.changes))
            },
            get(op, Op, Dp) {
              let ap, Bp = pp.posAndSideAtCoords({
                  x: op.clientX,
                  y: op.clientY
                }, !1),
                Ip = FZ(pp, Bp.pos, Bp.assoc, Tp);
              if (gp.pos != Bp.pos && !Op) {
                let op = FZ(pp, gp.pos, gp.assoc, Tp),
                  zp = Math.min(op.from, Ip.from),
                  Op = Math.max(op.to, Ip.to);
                Ip = zp < Ip.from ? Zp.n.range(zp, Op, Ip.assoc) : Zp.n.range(Op, zp, Ip.assoc)
              }
              return Op ? zp.replaceRange(zp.main.extend(Ip.from, Ip.to, Ip.assoc)) : Dp && 1 == Tp && zp.tl.length > 1 && (ap = function(pp, op) {
                for (let gp = 0; gp < pp.tl.length; gp++) {
                  let {
                    from: Tp,
                    to: zp
                  } = pp.tl[gp];
                  if (Tp <= op && zp >= op) return Zp.n.create(pp.tl.slice(0, gp).concat(pp.tl.slice(gp + 1)), pp.mainIndex == gp ? 0 : pp.mainIndex - (pp.mainIndex > gp ? 1 : 0))
                }
                return null
              }(zp, Bp.pos)) ? ap : Dp ? zp.addRange(Ip) : Zp.n.create([Ip])
            }
          }
        }(pp, op)), gp) {
        let Zp = !pp.hasFocus;
        pp.inputState.startMouseSelection(new rZ(pp, op, gp, Zp)), Zp && pp.observer.ignore((() => {
          Zo(pp.contentDOM);
          let op = pp.root.activeElement;
          op && !op.contains(pp.contentDOM) && op.blur()
        }));
        let Tp = pp.inputState.mouseSelection;
        if (Tp) return Tp.start(op), !1 === Tp.dragging
      } else pp.inputState.setSelectionOrigin("select.pointer");
      return !1
    };
    const AZ = Rp.ie && Rp.ie_version <= 11;
    let yZ = null,
      sZ = 0,
      JZ = 0;

    function LZ(pp) {
      if (!AZ) return pp.detail;
      let op = yZ,
        gp = JZ;
      return yZ = pp, JZ = Date.now(), sZ = !op || gp > Date.now() - 400 && Math.abs(op.clientX - pp.clientX) < 2 && Math.abs(op.clientY - pp.clientY) < 2 ? (sZ + 1) % 3 : 1
    }

    function kZ(pp, op, gp, Zp) {
      if (!(gp = SZ(pp.state, Po, gp))) return;
      let Tp = pp.posAtCoords({
          x: op.clientX,
          y: op.clientY
        }, !1),
        {
          draggedContent: zp
        } = pp.inputState,
        Op = Zp && zp && function(pp, op) {
          let gp = pp.state.facet(Xo);
          return gp.length ? gp[0](op) : Rp.mac ? !op.altKey : !op.ctrlKey
        }(pp, op) ? {
          from: zp.from,
          to: zp.to
        } : null,
        Dp = {
          from: Tp,
          insert: gp
        },
        ap = pp.state.changes(Op ? [Op, Dp] : Dp);
      pp.focus(), pp.dispatch({
        changes: ap,
        selection: {
          anchor: ap.mapPos(Tp, -1),
          head: ap.mapPos(Tp, 1)
        },
        userEvent: Op ? "move.drop" : "input.drop"
      }), pp.inputState.draggedContent = null
    }
    dZ.dragstart = (pp, op) => {
      let {
        selection: {
          main: gp
        }
      } = pp.state;
      if (op.target.draggable) {
        let Tp = pp.docView.tile.nearest(op.target);
        if (Tp && Tp.isWidget()) {
          let pp = Tp.posAtStart,
            op = pp + Tp.length;
          (pp >= gp.to || op <= gp.from) && (gp = Zp.n.range(pp, op))
        }
      }
      let {
        inputState: Tp
      } = pp;
      return Tp.mouseSelection && (Tp.mouseSelection.dragging = !0), Tp.draggedContent = gp, op.dataTransfer && (op.dataTransfer.setData("Text", SZ(pp.state, Ho, pp.state.sliceDoc(gp.from, gp.to))), op.dataTransfer.effectAllowed = "copyMove"), !1
    }, dZ.dragend = pp => (pp.inputState.draggedContent = null, !1), dZ.drop = (pp, op) => {
      if (!op.dataTransfer) return !1;
      if (pp.state.readOnly) return !0;
      let gp = op.dataTransfer.files;
      if (gp && gp.length) {
        let Zp = Array(gp.length),
          Tp = 0,
          zp = () => {
            ++Tp == gp.length && kZ(pp, op, Zp.filter((pp => null != pp)).join(pp.state.lineBreak), !1)
          };
        for (let pp = 0; pp < gp.length; pp++) {
          let op = new FileReader;
          op.onerror = zp, op.onload = () => {
            /[\x00-\x08\x0e-\x1f]{2}/.test(op.result) || (Zp[pp] = op.result), zp()
          }, op.readAsText(gp[pp])
        }
        return !0
      } {
        let gp = op.dataTransfer.getData("Text");
        if (gp) return kZ(pp, op, gp, !0), !0
      }
      return !1
    }, dZ.paste = (pp, op) => {
      if (pp.state.readOnly) return !0;
      pp.observer.flush();
      let gp = vZ ? null : op.clipboardData;
      return gp ? (RZ(pp, gp.getData("text/plain") || gp.getData("text/uri-list")), !0) : (function(pp) {
        let op = pp.dom.parentNode;
        if (!op) return;
        let gp = op.appendChild(document.createElement("textarea"));
        gp.style.cssText = "position: fixed; left: -10000px; top: 10px", gp.focus(), setTimeout((() => {
          pp.focus(), gp.remove(), RZ(pp, gp.value)
        }), 50)
      }(pp), !1)
    };
    let MZ = null;
    dZ.copy = dZ.cut = (pp, op) => {
      if (!Hp(pp.contentDOM, pp.observer.selectionRange)) return !1;
      let {
        text: gp,
        tl: Zp,
        linewise: Tp
      } = function(pp) {
        let op = [],
          gp = [],
          Zp = !1;
        for (let Tp of pp.selection.tl) Tp.empty || (op.push(pp.sliceDoc(Tp.from, Tp.to)), gp.push(Tp));
        if (!op.length) {
          let Tp = -1;
          for (let {
              from: Zp
            }
            of pp.selection.tl) {
            let zp = pp.doc.lineAt(Zp);
            zp.number > Tp && (op.push(zp.text), gp.push({
              from: zp.from,
              to: Math.min(pp.doc.length, zp.to + 1)
            })), Tp = zp.number
          }
          Zp = !0
        }
        return {
          text: SZ(pp, Ho, op.join(pp.lineBreak)),
          tl: gp,
          linewise: Zp
        }
      }(pp.state);
      if (!gp && !Tp) return !1;
      MZ = Tp ? gp : null, "cut" != op.type || pp.state.readOnly || pp.dispatch({
        changes: Zp,
        scrollIntoView: !0,
        userEvent: "delete.cut"
      });
      let zp = vZ ? null : op.clipboardData;
      return zp ? (zp.clearData(), zp.setData("text/plain", gp), !0) : (function(pp, op) {
        let gp = pp.dom.parentNode;
        if (!gp) return;
        let Zp = gp.appendChild(document.createElement("textarea"));
        Zp.style.cssText = "position: fixed; left: -10000px; top: 10px", Zp.value = op, Zp.focus(), Zp.selectionEnd = op.length, Zp.selectionStart = 0, setTimeout((() => {
          Zp.remove(), pp.focus()
        }), 50)
      }(pp, gp), !1)
    };
    const nZ = Zp.e.define();

    function XZ(pp, op) {
      let gp = [];
      for (let Zp of pp.facet(wo)) {
        let Tp = Zp(pp, op);
        Tp && gp.push(Tp)
      }
      return gp.length ? pp.update({
        effects: gp,
        annotations: nZ.of(!0)
      }) : null
    }

    function mZ(pp) {
      setTimeout((() => {
        let op = pp.hasFocus;
        if (op != pp.inputState.notifiedFocused) {
          let gp = XZ(pp.state, op);
          gp ? pp.dispatch(gp) : pp.update([])
        }
      }), 10)
    }
    VZ.focus = pp => {
      pp.inputState.lastFocusTime = Date.now(), pp.scrollDOM.scrollTop || !pp.inputState.lastScrollTop && !pp.inputState.lastScrollLeft || (pp.scrollDOM.scrollTop = pp.inputState.lastScrollTop, pp.scrollDOM.scrollLeft = pp.inputState.lastScrollLeft), mZ(pp)
    }, VZ.blur = pp => {
      pp.observer.clearSelectionRange(), mZ(pp)
    }, VZ.compositionstart = VZ.compositionupdate = pp => {
      pp.observer.editContext || (null == pp.inputState.compositionFirstChange && (pp.inputState.compositionFirstChange = !0), pp.inputState.composing < 0 && (pp.inputState.composing = 0))
    }, VZ.compositionend = pp => {
      pp.observer.editContext || (pp.inputState.composing = -1, pp.inputState.compositionEndedAt = Date.now(), pp.inputState.compositionPendingKey = !0, pp.inputState.compositionPendingChange = pp.observer.pendingRecords().length > 0, pp.inputState.compositionFirstChange = null, Rp.chrome && Rp.android ? pp.observer.flushSoon() : pp.inputState.compositionPendingChange ? Promise.resolve().then((() => pp.observer.flush())) : setTimeout((() => {
        pp.inputState.composing < 0 && pp.docView.hasComposition && pp.update([])
      }), 50))
    }, VZ.contextmenu = pp => {
      pp.inputState.lastContextMenu = Date.now()
    }, dZ.beforeinput = (pp, op) => {
      var gp, Zp;
      if ("insertText" != op.inputType && "insertCompositionText" != op.inputType || (pp.inputState.insertingText = op.data, pp.inputState.insertingTextAt = Date.now()), "insertReplacementText" == op.inputType && pp.observer.editContext) {
        let Zp = null === (gp = op.dataTransfer) || void 0 === gp ? void 0 : gp.getData("text/plain"),
          Tp = op.getTargetRanges();
        if (Zp && Tp.length) {
          let op = Tp[0],
            gp = pp.posAtDOM(op.startContainer, op.startOffset),
            zp = pp.posAtDOM(op.endContainer, op.endOffset);
          return aZ(pp, {
            from: gp,
            to: zp,
            insert: pp.state.toText(Zp)
          }, null), !0
        }
      }
      let Tp;
      if (Rp.chrome && Rp.android && (Tp = qZ.find((pp => pp.inputType == op.inputType))) && (pp.observer.delayAndroidKey(Tp.key, Tp.keyCode), "Backspace" == Tp.key || "Delete" == Tp.key)) {
        let op = (null === (Zp = window.visualViewport) || void 0 === Zp ? void 0 : Zp.height) || 0;
        setTimeout((() => {
          var gp;
          ((null === (gp = window.visualViewport) || void 0 === gp ? void 0 : gp.height) || 0) > op + 10 && pp.hasFocus && (pp.contentDOM.blur(), pp.focus())
        }), 100)
      }
      return Rp.ios && "deleteContentForward" == op.inputType && pp.observer.flushSoon(), Rp.safari && "insertText" == op.inputType && pp.inputState.composing >= 0 && setTimeout((() => VZ.compositionend(pp, op)), 20), !1
    };
    const WZ = new Set;
    const cZ = ["pre-wrap", "normal", "pre-line", "break-spaces"];
    let GZ = !1;

    function wZ() {
      GZ = !1
    }
    class PZ {
      constructor(pp) {
        this.lineWrapping = pp, this.doc = Zp.V.empty, this.heightSamples = {}, this.lineHeight = 14, this.charWidth = 7, this.textHeight = 14, this.lineLength = 30
      }
      heightForGap(pp, op) {
        let gp = this.doc.lineAt(op).number - this.doc.lineAt(pp).number + 1;
        return this.lineWrapping && (gp += Math.max(0, Math.ceil((op - pp - gp * this.lineLength * .5) / this.lineLength))), this.lineHeight * gp
      }
      heightForLine(pp) {
        if (!this.lineWrapping) return this.lineHeight;
        return (1 + Math.max(0, Math.ceil((pp - this.lineLength) / Math.max(1, this.lineLength - 5)))) * this.lineHeight
      }
      setDoc(pp) {
        return this.doc = pp, this
      }
      mustRefreshForWrapping(pp) {
        return cZ.indexOf(pp) > -1 != this.lineWrapping
      }
      mustRefreshForHeights(pp) {
        let op = !1;
        for (let gp = 0; gp < pp.length; gp++) {
          let Zp = pp[gp];
          Zp < 0 ? gp++ : this.heightSamples[Math.floor(10 * Zp)] || (op = !0, this.heightSamples[Math.floor(10 * Zp)] = !0)
        }
        return op
      }
      refresh(pp, op, gp, Zp, Tp, zp) {
        let Op = cZ.indexOf(pp) > -1,
          Dp = Math.abs(op - this.lineHeight) > .3 || this.lineWrapping != Op || Math.abs(gp - this.charWidth) > .1;
        if (this.lineWrapping = Op, this.lineHeight = op, this.charWidth = gp, this.textHeight = Zp, this.lineLength = Tp, Dp) {
          this.heightSamples = {};
          for (let pp = 0; pp < zp.length; pp++) {
            let op = zp[pp];
            op < 0 ? pp++ : this.heightSamples[Math.floor(10 * op)] = !0
          }
        }
        return Dp
      }
    }
    class HZ {
      constructor(pp, op) {
        this.from = pp, this.heights = op, this.index = 0
      }
      get more() {
        return this.index < this.heights.length
      }
    }
    class uZ {
      constructor(pp, op, gp, Zp, Tp) {
        this.from = pp, this.length = op, this.top = gp, this.height = Zp, this._content = Tp
      }
      get type() {
        return "number" == typeof this._content ? kp.Text : Array.isArray(this._content) ? this._content : this._content.type
      }
      get to() {
        return this.from + this.length
      }
      get bottom() {
        return this.top + this.height
      }
      get widget() {
        return this._content instanceof mp ? this._content.widget : null
      }
      get widgetLineBreaks() {
        return "number" == typeof this._content ? this._content : 0
      }
      join(pp) {
        let op = (Array.isArray(this._content) ? this._content : [this]).concat(Array.isArray(pp._content) ? pp._content : [pp]);
        return new uZ(this.from, this.length + pp.length, this.top, this.height + pp.height, op)
      }
    }
    var YZ = function(pp) {
      return pp[pp.ByPos = 0] = "ByPos", pp[pp.ByHeight = 1] = "ByHeight", pp[pp.ByPosNoHeight = 2] = "ByPosNoHeight", pp
    }(YZ || (YZ = {}));
    const xZ = .001;
    class QZ {
      constructor(pp, op) {
        let gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2;
        this.length = pp, this.height = op, this.flags = gp
      }
      get outdated() {
        return (2 & this.flags) > 0
      }
      set outdated(pp) {
        this.flags = (pp ? 2 : 0) | -3 & this.flags
      }
      setHeight(pp) {
        this.height != pp && (Math.abs(this.height - pp) > xZ && (GZ = !0), this.height = pp)
      }
      replace(pp, op, gp) {
        return QZ.of(gp)
      }
      decomposeLeft(pp, op) {
        op.push(this)
      }
      decomposeRight(pp, op) {
        op.push(this)
      }
      applyChanges(pp, op, gp, Zp) {
        let Tp = this,
          zp = gp.doc;
        for (let Op = Zp.length - 1; Op >= 0; Op--) {
          let {
            fromA: Dp,
            toA: ap,
            fromB: Bp,
            toB: Ip
          } = Zp[Op], lp = Tp.lineAt(Dp, YZ.ByPosNoHeight, gp.setDoc(op), 0, 0), bp = lp.to >= ap ? lp : Tp.lineAt(ap, YZ.ByPosNoHeight, gp, 0, 0);
          for (Ip += bp.to - ap, ap = bp.to; Op > 0 && lp.from <= Zp[Op - 1].toA;) Dp = Zp[Op - 1].fromA, Bp = Zp[Op - 1].fromB, Op--, Dp < lp.from && (lp = Tp.lineAt(Dp, YZ.ByPosNoHeight, gp, 0, 0));
          Bp += lp.from - Dp, Dp = lp.from;
          let jp = pT.build(gp.setDoc(zp), pp, Bp, Ip);
          Tp = EZ(Tp, Tp.replace(Dp, ap, jp))
        }
        return Tp.updateHeight(gp, 0)
      }
      static empty() {
        return new eZ(0, 0, 0)
      }
      static of (pp) {
        if (1 == pp.length) return pp[0];
        let op = 0,
          gp = pp.length,
          Zp = 0,
          Tp = 0;
        for (;;)
          if (op == gp)
            if (Zp > 2 * Tp) {
              let Tp = pp[op - 1];
              Tp.break ? pp.splice(--op, 1, Tp.left, null, Tp.right) : pp.splice(--op, 1, Tp.left, Tp.right), gp += 1 + Tp.break, Zp -= Tp.size
            } else {
              if (!(Tp > 2 * Zp)) break;
              {
                let op = pp[gp];
                op.break ? pp.splice(gp, 1, op.left, null, op.right) : pp.splice(gp, 1, op.left, op.right), gp += 2 + op.break, Tp -= op.size
              }
            }
        else if (Zp < Tp) {
          let gp = pp[op++];
          gp && (Zp += gp.size)
        } else {
          let op = pp[--gp];
          op && (Tp += op.size)
        }
        let zp = 0;
        return null == pp[op - 1] ? (zp = 1, op--) : null == pp[op] && (zp = 1, gp++), new KZ(QZ.of(pp.slice(0, op)), zp, QZ.of(pp.slice(gp)))
      }
    }

    function EZ(pp, op) {
      return pp == op ? pp : (pp.constructor != op.constructor && (GZ = !0), op)
    }
    QZ.prototype.size = 1;
    const hZ = Mp.replace({});
    class tZ extends QZ {
      constructor(pp, op, gp) {
        super(pp, op), this.deco = gp, this.spaceAbove = 0
      }
      mainBlock(pp, op) {
        return new uZ(op, this.length, pp + this.spaceAbove, this.height - this.spaceAbove, this.deco || 0)
      }
      blockAt(pp, op, gp, Zp) {
        return this.spaceAbove && pp < gp + this.spaceAbove ? new uZ(Zp, 0, gp, this.spaceAbove, hZ) : this.mainBlock(gp, Zp)
      }
      lineAt(pp, op, gp, Zp, Tp) {
        let zp = this.mainBlock(Zp, Tp);
        return this.spaceAbove ? this.blockAt(0, gp, Zp, Tp).join(zp) : zp
      }
      forEachLine(pp, op, gp, Zp, Tp, zp) {
        pp <= Tp + this.length && op >= Tp && zp(this.lineAt(0, YZ.ByPos, gp, Zp, Tp))
      }
      setMeasuredHeight(pp) {
        let op = pp.heights[pp.index++];
        op < 0 ? (this.spaceAbove = -op, op = pp.heights[pp.index++]) : this.spaceAbove = 0, this.setHeight(op)
      }
      updateHeight(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          gp = arguments.length > 3 ? arguments[3] : void 0;
        return gp && gp.from <= op && gp.more && this.setMeasuredHeight(gp), this.outdated = !1, this
      }
      toString() {
        return `block(${this.length})`
      }
    }
    class eZ extends tZ {
      constructor(pp, op, gp) {
        super(pp, op, null), this.collapsed = 0, this.widgetHeight = 0, this.breaks = 0, this.spaceAbove = gp
      }
      mainBlock(pp, op) {
        return new uZ(op, this.length, pp + this.spaceAbove, this.height - this.spaceAbove, this.breaks)
      }
      replace(pp, op, gp) {
        let Zp = gp[0];
        return 1 == gp.length && (Zp instanceof eZ || Zp instanceof fZ && 4 & Zp.flags) && Math.abs(this.length - Zp.length) < 10 ? (Zp instanceof fZ ? Zp = new eZ(Zp.length, this.height, this.spaceAbove) : Zp.height = this.height, this.outdated || (Zp.outdated = !1), Zp) : QZ.of(gp)
      }
      updateHeight(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          gp = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          Zp = arguments.length > 3 ? arguments[3] : void 0;
        return Zp && Zp.from <= op && Zp.more ? this.setMeasuredHeight(Zp) : (gp || this.outdated) && (this.spaceAbove = 0, this.setHeight(Math.max(this.widgetHeight, pp.heightForLine(this.length - this.collapsed)) + this.breaks * pp.lineHeight)), this.outdated = !1, this
      }
      toString() {
        return `line(${this.length}${this.collapsed?-this.collapsed:""}${this.widgetHeight?":"+this.widgetHeight:""})`
      }
    }
    class fZ extends QZ {
      constructor(pp) {
        super(pp, 0)
      }
      heightMetrics(pp, op) {
        let gp, Zp = pp.doc.lineAt(op).number,
          Tp = pp.doc.lineAt(op + this.length).number,
          zp = Tp - Zp + 1,
          Op = 0;
        if (pp.lineWrapping) {
          let op = Math.min(this.height, pp.lineHeight * zp);
          gp = op / zp, this.length > zp + 1 && (Op = (this.height - op) / (this.length - zp - 1))
        } else gp = this.height / zp;
        return {
          firstLine: Zp,
          lastLine: Tp,
          perLine: gp,
          perChar: Op
        }
      }
      blockAt(pp, op, gp, Zp) {
        let {
          firstLine: Tp,
          lastLine: zp,
          perLine: Op,
          perChar: Dp
        } = this.heightMetrics(op, Zp);
        if (op.lineWrapping) {
          let Tp = Zp + (pp < op.lineHeight ? 0 : Math.round(Math.max(0, Math.min(1, (pp - gp) / this.height)) * this.length)),
            zp = op.doc.lineAt(Tp),
            ap = Op + zp.length * Dp,
            Bp = Math.max(gp, pp - ap / 2);
          return new uZ(zp.from, zp.length, Bp, ap, 0)
        } {
          let Zp = Math.max(0, Math.min(zp - Tp, Math.floor((pp - gp) / Op))),
            {
              from: Dp,
              length: ap
            } = op.doc.line(Tp + Zp);
          return new uZ(Dp, ap, gp + Op * Zp, Op, 0)
        }
      }
      lineAt(pp, op, gp, Zp, Tp) {
        if (op == YZ.ByHeight) return this.blockAt(pp, gp, Zp, Tp);
        if (op == YZ.ByPosNoHeight) {
          let {
            from: op,
            to: Zp
          } = gp.doc.lineAt(pp);
          return new uZ(op, Zp - op, 0, 0, 0)
        }
        let {
          firstLine: zp,
          perLine: Op,
          perChar: Dp
        } = this.heightMetrics(gp, Tp), ap = gp.doc.lineAt(pp), Bp = Op + ap.length * Dp, Ip = ap.number - zp, lp = Zp + Op * Ip + Dp * (ap.from - Tp - Ip);
        return new uZ(ap.from, ap.length, Math.max(Zp, Math.min(lp, Zp + this.height - Bp)), Bp, 0)
      }
      forEachLine(pp, op, gp, Zp, Tp, zp) {
        pp = Math.max(pp, Tp), op = Math.min(op, Tp + this.length);
        let {
          firstLine: Op,
          perLine: Dp,
          perChar: ap
        } = this.heightMetrics(gp, Tp);
        for (let Bp = pp, Ip = Zp; Bp <= op;) {
          let op = gp.doc.lineAt(Bp);
          if (Bp == pp) {
            let gp = op.number - Op;
            Ip += Dp * gp + ap * (pp - Tp - gp)
          }
          let Zp = Dp + ap * op.length;
          zp(new uZ(op.from, op.length, Ip, Zp, 0)), Ip += Zp, Bp = op.to + 1
        }
      }
      replace(pp, op, gp) {
        let Zp = this.length - op;
        if (Zp > 0) {
          let pp = gp[gp.length - 1];
          pp instanceof fZ ? gp[gp.length - 1] = new fZ(pp.length + Zp) : gp.push(null, new fZ(Zp - 1))
        }
        if (pp > 0) {
          let op = gp[0];
          op instanceof fZ ? gp[0] = new fZ(pp + op.length) : gp.unshift(new fZ(pp - 1), null)
        }
        return QZ.of(gp)
      }
      decomposeLeft(pp, op) {
        op.push(new fZ(pp - 1), null)
      }
      decomposeRight(pp, op) {
        op.push(null, new fZ(this.length - pp - 1))
      }
      updateHeight(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          gp = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          Zp = arguments.length > 3 ? arguments[3] : void 0,
          Tp = op + this.length;
        if (Zp && Zp.from <= op + this.length && Zp.more) {
          let gp = [],
            zp = Math.max(op, Zp.from),
            Op = -1;
          for (Zp.from > op && gp.push(new fZ(Zp.from - op - 1).updateHeight(pp, op)); zp <= Tp && Zp.more;) {
            let op = pp.doc.lineAt(zp).length;
            gp.length && gp.push(null);
            let Tp = Zp.heights[Zp.index++],
              Dp = 0;
            Tp < 0 && (Dp = -Tp, Tp = Zp.heights[Zp.index++]), -1 == Op ? Op = Tp : Math.abs(Tp - Op) >= xZ && (Op = -2);
            let ap = new eZ(op, Tp, Dp);
            ap.outdated = !1, gp.push(ap), zp += op + 1
          }
          zp <= Tp && gp.push(null, new fZ(Tp - zp).updateHeight(pp, zp));
          let Dp = QZ.of(gp);
          return (Op < 0 || Math.abs(Dp.height - this.height) >= xZ || Math.abs(Op - this.heightMetrics(pp, op).perLine) >= xZ) && (GZ = !0), EZ(this, Dp)
        }
        return (gp || this.outdated) && (this.setHeight(pp.heightForGap(op, op + this.length)), this.outdated = !1), this
      }
      toString() {
        return `gap(${this.length})`
      }
    }
    class KZ extends QZ {
      constructor(pp, op, gp) {
        super(pp.length + op + gp.length, pp.height + gp.height, op | (pp.outdated || gp.outdated ? 2 : 0)), this.left = pp, this.right = gp, this.size = pp.size + gp.size
      }
      get break() {
        return 1 & this.flags
      }
      blockAt(pp, op, gp, Zp) {
        let Tp = gp + this.left.height;
        return pp < Tp ? this.left.blockAt(pp, op, gp, Zp) : this.right.blockAt(pp, op, Tp, Zp + this.left.length + this.break)
      }
      lineAt(pp, op, gp, Zp, Tp) {
        let zp = Zp + this.left.height,
          Op = Tp + this.left.length + this.break,
          Dp = op == YZ.ByHeight ? pp < zp : pp < Op,
          ap = Dp ? this.left.lineAt(pp, op, gp, Zp, Tp) : this.right.lineAt(pp, op, gp, zp, Op);
        if (this.break || (Dp ? ap.to < Op : ap.from > Op)) return ap;
        let Bp = op == YZ.ByPosNoHeight ? YZ.ByPosNoHeight : YZ.ByPos;
        return Dp ? ap.join(this.right.lineAt(Op, Bp, gp, zp, Op)) : this.left.lineAt(Op, Bp, gp, Zp, Tp).join(ap)
      }
      forEachLine(pp, op, gp, Zp, Tp, zp) {
        let Op = Zp + this.left.height,
          Dp = Tp + this.left.length + this.break;
        if (this.break) pp < Dp && this.left.forEachLine(pp, op, gp, Zp, Tp, zp), op >= Dp && this.right.forEachLine(pp, op, gp, Op, Dp, zp);
        else {
          let ap = this.lineAt(Dp, YZ.ByPos, gp, Zp, Tp);
          pp < ap.from && this.left.forEachLine(pp, ap.from - 1, gp, Zp, Tp, zp), ap.to >= pp && ap.from <= op && zp(ap), op > ap.to && this.right.forEachLine(ap.to + 1, op, gp, Op, Dp, zp)
        }
      }
      replace(pp, op, gp) {
        let Zp = this.left.length + this.break;
        if (op < Zp) return this.balanced(this.left.replace(pp, op, gp), this.right);
        if (pp > this.left.length) return this.balanced(this.left, this.right.replace(pp - Zp, op - Zp, gp));
        let Tp = [];
        pp > 0 && this.decomposeLeft(pp, Tp);
        let zp = Tp.length;
        for (let Op of gp) Tp.push(Op);
        if (pp > 0 && NZ(Tp, zp - 1), op < this.length) {
          let pp = Tp.length;
          this.decomposeRight(op, Tp), NZ(Tp, pp)
        }
        return QZ.of(Tp)
      }
      decomposeLeft(pp, op) {
        let gp = this.left.length;
        if (pp <= gp) return this.left.decomposeLeft(pp, op);
        op.push(this.left), this.break && (gp++, pp >= gp && op.push(null)), pp > gp && this.right.decomposeLeft(pp - gp, op)
      }
      decomposeRight(pp, op) {
        let gp = this.left.length,
          Zp = gp + this.break;
        if (pp >= Zp) return this.right.decomposeRight(pp - Zp, op);
        pp < gp && this.left.decomposeRight(pp, op), this.break && pp < Zp && op.push(null), op.push(this.right)
      }
      balanced(pp, op) {
        return pp.size > 2 * op.size || op.size > 2 * pp.size ? QZ.of(this.break ? [pp, null, op] : [pp, op]) : (this.left = EZ(this.left, pp), this.right = EZ(this.right, op), this.setHeight(pp.height + op.height), this.outdated = pp.outdated || op.outdated, this.size = pp.size + op.size, this.length = pp.length + this.break+op.length, this)
      }
      updateHeight(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          gp = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          Zp = arguments.length > 3 ? arguments[3] : void 0,
          {
            left: Tp,
            right: zp
          } = this,
          Op = op + Tp.length + this.break,
          Dp = null;
        return Zp && Zp.from <= op + Tp.length && Zp.more ? Dp = Tp = Tp.updateHeight(pp, op, gp, Zp) : Tp.updateHeight(pp, op, gp), Zp && Zp.from <= Op + zp.length && Zp.more ? Dp = zp = zp.updateHeight(pp, Op, gp, Zp) : zp.updateHeight(pp, Op, gp), Dp ? this.balanced(Tp, zp) : (this.height = this.left.height + this.right.height, this.outdated = !1, this)
      }
      toString() {
        return this.left + (this.break ? " " : "-") + this.right
      }
    }

    function NZ(pp, op) {
      let gp, Zp;
      null == pp[op] && (gp = pp[op - 1]) instanceof fZ && (Zp = pp[op + 1]) instanceof fZ && pp.splice(op - 1, 3, new fZ(gp.length + 1 + Zp.length))
    }
    class pT {
      constructor(pp, op) {
        this.pos = pp, this.oracle = op, this.nodes = [], this.lineStart = -1, this.lineEnd = -1, this.covering = null, this.writtenTo = pp
      }
      get isCovered() {
        return this.covering && this.nodes[this.nodes.length - 1] == this.covering
      }
      span(pp, op) {
        if (this.lineStart > -1) {
          let pp = Math.min(op, this.lineEnd),
            gp = this.nodes[this.nodes.length - 1];
          gp instanceof eZ ? gp.length += pp - this.pos : (pp > this.pos || !this.isCovered) && this.nodes.push(new eZ(pp - this.pos, -1, 0)), this.writtenTo = pp, op > pp && (this.nodes.push(null), this.writtenTo++, this.lineStart = -1)
        }
        this.pos = op
      }
      point(pp, op, gp) {
        if (pp < op || gp.heightRelevant) {
          let Zp = gp.widget ? gp.widget.estimatedHeight : 0,
            Tp = gp.widget ? gp.widget.lineBreaks : 0;
          Zp < 0 && (Zp = this.oracle.lineHeight);
          let zp = op - pp;
          gp.block ? this.lTp(new tZ(zp, Zp, gp)) : (zp || Tp || Zp >= 5) && this.addLineDeco(Zp, Tp, zp)
        } else op > pp && this.span(pp, op);
        this.lineEnd > -1 && this.lineEnd < this.pos && (this.lineEnd = this.oracle.doc.lineAt(this.pos).to)
      }
      enterLine() {
        if (this.lineStart > -1) return;
        let {
          from: pp,
          to: op
        } = this.oracle.doc.lineAt(this.pos);
        this.lineStart = pp, this.lineEnd = op, this.writtenTo < pp && ((this.writtenTo < pp - 1 || null == this.nodes[this.nodes.length - 1]) && this.nodes.push(this.blankContent(this.writtenTo, pp - 1)), this.nodes.push(null)), this.pos > pp && this.nodes.push(new eZ(this.pos - pp, -1, 0)), this.writtenTo = this.pos
      }
      blankContent(pp, op) {
        let gp = new fZ(op - pp);
        return this.oracle.doc.lineAt(pp).to == op && (gp.flags |= 4), gp
      }
      ensureLine() {
        this.enterLine();
        let pp = this.nodes.length ? this.nodes[this.nodes.length - 1] : null;
        if (pp instanceof eZ) return pp;
        let op = new eZ(0, -1, 0);
        return this.nodes.push(op), op
      }
      lTp(pp) {
        this.enterLine();
        let op = pp.deco;
        op && op.startSide > 0 && !this.isCovered && this.ensureLine(), this.nodes.push(pp), this.writtenTo = this.pos = this.pos + pp.length, op && op.endSide > 0 && (this.covering = pp)
      }
      addLineDeco(pp, op, gp) {
        let Zp = this.ensureLine();
        Zp.length += gp, Zp.collapsed += gp, Zp.widgetHeight = Math.max(Zp.widgetHeight, pp), Zp.breaks += op, this.writtenTo = this.pos = this.pos + gp
      }
      finish(pp) {
        let op = 0 == this.nodes.length ? null : this.nodes[this.nodes.length - 1];
        !(this.lineStart > -1) || op instanceof eZ || this.isCovered ? (this.writtenTo < this.pos || null == op) && this.nodes.push(this.blankContent(this.writtenTo, this.pos)) : this.nodes.push(new eZ(0, -1, 0));
        let gp = pp;
        for (let Zp of this.nodes) Zp instanceof eZ && Zp.updateHeight(this.oracle, gp), gp += Zp ? Zp.length : 1;
        return this.nodes
      }
      static build(pp, op, gp, Tp) {
        let zp = new pT(gp, pp);
        return Zp.G.spans(op, gp, Tp, zp, 0), zp.finish(gp)
      }
    }
    class oT {
      constructor() {
        this.changes = []
      }
      compareRange() {}
      comparePoint(pp, op, gp, Zp) {
        (pp < op || gp && gp.heightRelevant || Zp && Zp.heightRelevant) && cp(pp, op, this.changes, 5)
      }
    }

    function gT(pp, op) {
      let gp = pp.getBoundingClientRect(),
        Zp = pp.ownerDocument,
        Tp = Zp.defaultView || window,
        zp = Math.max(0, gp.left),
        Op = Math.min(Tp.innerWidth, gp.right),
        Dp = Math.max(0, gp.top),
        ap = Math.min(Tp.innerHeight, gp.bottom);
      for (let Bp = pp.parentNode; Bp && Bp != Zp.body;)
        if (1 == Bp.nodeType) {
          let op = Bp,
            gp = window.getComputedStyle(op);
          if ((op.scrollHeight > op.clientHeight || op.scrollWidth > op.clientWidth) && "visible" != gp.overflow) {
            let gp = op.getBoundingClientRect();
            zp = Math.max(zp, gp.left), Op = Math.min(Op, gp.right), Dp = Math.max(Dp, gp.top), ap = Math.min(Bp == pp.parentNode ? Tp.innerHeight : ap, gp.bottom)
          }
          Bp = "absolute" == gp.position || "fixed" == gp.position ? op.offsetParent : op.parentNode
        } else {
          if (11 != Bp.nodeType) break;
          Bp = Bp.host
        } return {
        left: zp - gp.left,
        right: Math.max(zp, Op) - gp.left,
        top: Dp - (gp.top + op),
        bottom: Math.max(Dp, ap) - (gp.top + op)
      }
    }

    function ZT(pp, op) {
      let gp = pp.getBoundingClientRect();
      return {
        left: 0,
        right: gp.right - gp.left,
        top: op,
        bottom: gp.bottom - (gp.top + op)
      }
    }
    class TT {
      constructor(pp, op, gp, Zp) {
        this.from = pp, this.to = op, this.size = gp, this.displaySize = Zp
      }
      static same(pp, op) {
        if (pp.length != op.length) return !1;
        for (let gp = 0; gp < pp.length; gp++) {
          let Zp = pp[gp],
            Tp = op[gp];
          if (Zp.from != Tp.from || Zp.to != Tp.to || Zp.size != Tp.size) return !1
        }
        return !0
      }
      draw(pp, op) {
        return Mp.replace({
          widget: new zT(this.displaySize * (op ? pp.scaleY : pp.scaleX), op)
        }).range(this.from, this.to)
      }
    }
    class zT extends Lp {
      constructor(pp, op) {
        super(), this.size = pp, this.vertical = op
      }
      eq(pp) {
        return pp.size == this.size && pp.vertical == this.vertical
      }
      toDOM() {
        let pp = document.createElement("div");
        return this.vertical ? pp.style.height = this.size + "px" : (pp.style.width = this.size + "px", pp.style.height = "2px", pp.style.display = "inline-block"), pp
      }
      get estimatedHeight() {
        return this.vertical ? this.size : -1
      }
    }
    class OT {
      constructor(pp, op) {
        this.view = pp, this.state = op, this.pixelViewport = {
          left: 0,
          right: window.innerWidth,
          top: 0,
          bottom: 0
        }, this.inView = !0, this.paddingTop = 0, this.paddingBottom = 0, this.contentDOMWidth = 0, this.contentDOMHeight = 0, this.editorHeight = 0, this.editorWidth = 0, this.scaleX = 1, this.scaleY = 1, this.scrollOffset = 0, this.scrolledToBottom = !1, this.scrollAnchorPos = 0, this.scrollAnchorHeight = -1, this.scaler = IT, this.scrollTarget = null, this.printing = !1, this.mustMeasureContent = !0, this.defaultTextDirection = Io.LTR, this.ITp = [], this.mustEnforceCursorAssoc = !1;
        let gp = op.facet(gg).some((pp => "function" != typeof pp && "cm-lineWrapping" == pp.class));
        this.heightOracle = new PZ(gp), this.stateDeco = lT(op), this.heightMap = QZ.empty().applyChanges(this.stateDeco, Zp.V.empty, this.heightOracle.setDoc(op.doc), [new bg(0, 0, 0, op.doc.length)]);
        for (let Zp = 0; Zp < 2 && (this.viewport = this.getViewport(0, null), this.updateForViewport()); Zp++);
        this.updateViewportLines(), this.lineGaps = this.ensureLineGaps([]), this.lineGapDeco = Mp.set(this.lineGaps.map((pp => pp.draw(this, !1)))), this.scrollParent = pp.scrollDOM, this.computeVisibleRanges()
      }
      updateForViewport() {
        let pp = [this.viewport],
          {
            main: op
          } = this.state.selection;
        for (let gp = 0; gp <= 1; gp++) {
          let Zp = gp ? op.head : op.anchor;
          if (!pp.some((pp => {
              let {
                from: op,
                to: gp
              } = pp;
              return Zp >= op && Zp <= gp
            }))) {
            let {
              from: op,
              to: gp
            } = this.lineBlockAt(Zp);
            pp.push(new DT(op, gp))
          }
        }
        return this.viewports = pp.sort(((pp, op) => pp.from - op.from)), this.updateScaler()
      }
      updateScaler() {
        let pp = this.scaler;
        return this.scaler = this.heightMap.height <= 7e6 ? IT : new bT(this.heightOracle, this.heightMap, this.viewports), pp.eq(this.scaler) ? 0 : 2
      }
      updateViewportLines() {
        this.viewportLines = [], this.heightMap.forEachLine(this.viewport.from, this.viewport.to, this.heightOracle.setDoc(this.state.doc), 0, 0, (pp => {
          this.viewportLines.push(jT(pp, this.scaler))
        }))
      }
      update(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.state = pp.state;
        let gp = this.stateDeco;
        this.stateDeco = lT(this.state);
        let Tp = pp.changedRanges,
          zp = bg.extendWithRanges(Tp, function(pp, op, gp) {
            let Tp = new oT;
            return Zp.G.compare(pp, op, gp, Tp, 0), Tp.changes
          }(gp, this.stateDeco, pp ? pp.changes : Zp.ChangeSet.empty(this.state.doc.length))),
          Op = this.heightMap.height,
          Dp = this.scrolledToBottom ? null : this.scrollAnchorAt(this.scrollOffset);
        wZ(), this.heightMap = this.heightMap.applyChanges(this.stateDeco, pp.startState.doc, this.heightOracle.setDoc(this.state.doc), zp), (this.heightMap.height != Op || GZ) && (pp.flags |= 2), Dp ? (this.scrollAnchorPos = pp.changes.mapPos(Dp.from, -1), this.scrollAnchorHeight = Dp.top) : (this.scrollAnchorPos = -1, this.scrollAnchorHeight = Op);
        let ap = zp.length ? this.mapViewport(this.viewport, pp.changes) : this.viewport;
        (op && (op.range.head < ap.from || op.range.head > ap.to) || !this.viewportIsAppropriate(ap)) && (ap = this.getViewport(0, op));
        let Bp = ap.from != this.viewport.from || ap.to != this.viewport.to;
        this.viewport = ap, pp.flags |= this.updateForViewport(), (Bp || !pp.changes.empty || 2 & pp.flags) && this.updateViewportLines(), (this.lineGaps.length || this.viewport.to - this.viewport.from > 4e3) && this.updateLineGaps(this.ensureLineGaps(this.mapLineGaps(this.lineGaps, pp.changes))), pp.flags |= this.computeVisibleRanges(pp.changes), op && (this.scrollTarget = op), !this.mustEnforceCursorAssoc && (pp.selectionSet || pp.focusChanged) && pp.view.lineWrapping && pp.state.selection.main.empty && pp.state.selection.main.assoc && !pp.state.facet(Yo) && (this.mustEnforceCursorAssoc = !0)
      }
      measure() {
        let {
          view: pp
        } = this, op = pp.contentDOM, gp = window.getComputedStyle(op), Tp = this.heightOracle, zp = gp.whiteSpace;
        this.defaultTextDirection = "rtl" == gp.direction ? Io.RTL : Io.LTR;
        let Op = this.heightOracle.mustRefreshForWrapping(zp) || "refresh" === this.mustMeasureContent,
          Dp = op.getBoundingClientRect(),
          ap = Op || this.mustMeasureContent || this.contentDOMHeight != Dp.height;
        this.contentDOMHeight = Dp.height, this.mustMeasureContent = !1;
        let Bp = 0,
          Ip = 0;
        if (Dp.width && Dp.height) {
          let {
            scaleX: pp,
            scaleY: gp
          } = Kp(op, Dp);
          (pp > .005 && Math.abs(this.scaleX - pp) > .005 || gp > .005 && Math.abs(this.scaleY - gp) > .005) && (this.scaleX = pp, this.scaleY = gp, Bp |= 16, Op = ap = !0)
        }
        let lp = (parseInt(gp.paddingTop) || 0) * this.scaleY,
          bp = (parseInt(gp.paddingBottom) || 0) * this.scaleY;
        this.paddingTop == lp && this.paddingBottom == bp || (this.paddingTop = lp, this.paddingBottom = bp, Bp |= 18), this.editorWidth != pp.scrollDOM.clientWidth && (Tp.lineWrapping && (ap = !0), this.editorWidth = pp.scrollDOM.clientWidth, Bp |= 16);
        let jp = Np(this.view.contentDOM, !1).y;
        jp != this.scrollParent && (this.scrollParent = jp, this.scrollAnchorHeight = -1, this.scrollOffset = 0);
        let qp = this.getScrollOffset();
        this.scrollOffset != qp && (this.scrollAnchorHeight = -1, this.scrollOffset = qp), this.scrolledToBottom = Oo(this.scrollParent || pp.win);
        let Cp = (this.printing ? ZT : gT)(op, this.paddingTop),
          ip = Cp.top - this.pixelViewport.top,
          Up = Cp.bottom - this.pixelViewport.bottom;
        this.pixelViewport = Cp;
        let rp = this.pixelViewport.bottom > this.pixelViewport.top && this.pixelViewport.right > this.pixelViewport.left;
        if (rp != this.inView && (this.inView = rp, rp && (ap = !0)), !this.inView && !this.scrollTarget && ! function(pp) {
            let op = pp.getBoundingClientRect(),
              gp = pp.ownerDocument.defaultView || window;
            return op.left < gp.innerWidth && op.right > 0 && op.top < gp.innerHeight && op.bottom > 0
          }(pp.dom)) return 0;
        let dp = Dp.width;
        if (this.contentDOMWidth == dp && this.editorHeight == pp.scrollDOM.clientHeight || (this.contentDOMWidth = Dp.width, this.editorHeight = pp.scrollDOM.clientHeight, Bp |= 16), ap) {
          let op = pp.docView.measureVisibleLineHeights(this.viewport);
          if (Tp.mustRefreshForHeights(op) && (Op = !0), Op || Tp.lineWrapping && Math.abs(dp - this.contentDOMWidth) > Tp.charWidth) {
            let {
              lineHeight: gp,
              charWidth: Zp,
              textHeight: Dp
            } = pp.docView.measureTextSize();
            Op = gp > 0 && Tp.refresh(zp, gp, Zp, Dp, Math.max(5, dp / Zp), op), Op && (pp.docView.minWidth = 0, Bp |= 16)
          }
          ip > 0 && Up > 0 ? Ip = Math.max(ip, Up) : ip < 0 && Up < 0 && (Ip = Math.min(ip, Up)), wZ();
          for (let gp of this.viewports) {
            let zp = gp.from == this.viewport.from ? op : pp.docView.measureVisibleLineHeights(gp);
            this.heightMap = (Op ? QZ.empty().applyChanges(this.stateDeco, Zp.V.empty, this.heightOracle, [new bg(0, 0, 0, pp.state.doc.length)]) : this.heightMap).updateHeight(Tp, 0, Op, new HZ(gp.from, zp))
          }
          GZ && (Bp |= 2)
        }
        let Vp = !this.viewportIsAppropriate(this.viewport, Ip) || this.scrollTarget && (this.scrollTarget.range.head < this.viewport.from || this.scrollTarget.range.head > this.viewport.to);
        return Vp && (2 & Bp && (Bp |= this.updateScaler()), this.viewport = this.getViewport(Ip, this.scrollTarget), Bp |= this.updateForViewport()), (2 & Bp || Vp) && this.updateViewportLines(), (this.lineGaps.length || this.viewport.to - this.viewport.from > 4e3) && this.updateLineGaps(this.ensureLineGaps(Op ? [] : this.lineGaps, pp)), Bp |= this.computeVisibleRanges(), this.mustEnforceCursorAssoc && (this.mustEnforceCursorAssoc = !1, pp.docView.enforceCursorAssoc()), Bp
      }
      get visibleTop() {
        return this.scaler.fromDOM(this.pixelViewport.top)
      }
      get visibleBottom() {
        return this.scaler.fromDOM(this.pixelViewport.bottom)
      }
      getViewport(pp, op) {
        let gp = .5 - Math.max(-.5, Math.min(.5, pp / 1e3 / 2)),
          Zp = this.heightMap,
          Tp = this.heightOracle,
          {
            visibleTop: zp,
            visibleBottom: Op
          } = this,
          Dp = new DT(Zp.lineAt(zp - 1e3 * gp, YZ.ByHeight, Tp, 0, 0).from, Zp.lineAt(Op + 1e3 * (1 - gp), YZ.ByHeight, Tp, 0, 0).to);
        if (op) {
          let {
            head: pp
          } = op.range;
          if (pp < Dp.from || pp > Dp.to) {
            let gp, zp = Math.min(this.editorHeight, this.pixelViewport.bottom - this.pixelViewport.top),
              Op = Zp.lineAt(pp, YZ.ByPos, Tp, 0, 0);
            gp = "center" == op.y ? (Op.top + Op.bottom) / 2 - zp / 2 : "start" == op.y || "nearest" == op.y && pp < Dp.from ? Op.top : Op.bottom - zp, Dp = new DT(Zp.lineAt(gp - 500, YZ.ByHeight, Tp, 0, 0).from, Zp.lineAt(gp + zp + 500, YZ.ByHeight, Tp, 0, 0).to)
          }
        }
        return Dp
      }
      mapViewport(pp, op) {
        let gp = op.mapPos(pp.from, -1),
          Zp = op.mapPos(pp.to, 1);
        return new DT(this.heightMap.lineAt(gp, YZ.ByPos, this.heightOracle, 0, 0).from, this.heightMap.lineAt(Zp, YZ.ByPos, this.heightOracle, 0, 0).to)
      }
      viewportIsAppropriate(pp) {
        let {
          from: op,
          to: gp
        } = pp, Zp = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (!this.inView) return !0;
        let {
          top: Tp
        } = this.heightMap.lineAt(op, YZ.ByPos, this.heightOracle, 0, 0), {
          bottom: zp
        } = this.heightMap.lineAt(gp, YZ.ByPos, this.heightOracle, 0, 0), {
          visibleTop: Op,
          visibleBottom: Dp
        } = this;
        return (0 == op || Tp <= Op - Math.max(10, Math.min(-Zp, 250))) && (gp == this.state.doc.length || zp >= Dp + Math.max(10, Math.min(Zp, 250))) && Tp > Op - 2e3 && zp < Dp + 2e3
      }
      mapLineGaps(pp, op) {
        if (!pp.length || op.empty) return pp;
        let gp = [];
        for (let Zp of pp) op.touchesRange(Zp.from, Zp.to) || gp.push(new TT(op.mapPos(Zp.from), op.mapPos(Zp.to), Zp.size, Zp.displaySize));
        return gp
      }
      ensureLineGaps(pp, op) {
        let gp = this.heightOracle.lineWrapping,
          Tp = gp ? 1e4 : 2e3,
          zp = Tp >> 1,
          Op = Tp << 1;
        if (this.defaultTextDirection != Io.LTR && !gp) return [];
        let Dp = [],
          ap = (Tp, Op, Bp, Ip) => {
            if (Op - Tp < zp) return;
            let lp = this.state.selection.main,
              bp = [lp.from];
            lp.empty || bp.push(lp.to);
            for (let pp of bp)
              if (pp > Tp && pp < Op) return ap(Tp, pp - 10, Bp, Ip), void ap(pp + 10, Op, Bp, Ip);
            let jp = function(pp, op) {
              for (let gp of pp)
                if (op(gp)) return gp;
              return
            }(pp, (pp => pp.from >= Bp.from && pp.to <= Bp.to && Math.abs(pp.from - Tp) < zp && Math.abs(pp.to - Op) < zp && !bp.some((op => pp.from < op && pp.to > op))));
            if (!jp) {
              if (Op < Bp.to && op && gp && op.ITp.some((pp => pp.from <= Op && pp.to >= Op))) {
                let pp = op.moveToLineBoundary(Zp.n.cursor(Op), !1, !0).head;
                pp > Tp && (Op = pp)
              }
              let pp = this.gapSize(Bp, Tp, Op, Ip);
              jp = new TT(Tp, Op, pp, gp || pp < 2e6 ? pp : 2e6)
            }
            Dp.push(jp)
          },
          Bp = op => {
            if (op.length < Op || op.type != kp.Text) return;
            let zp = function(pp, op, gp) {
              let Tp = [],
                zp = pp,
                Op = 0;
              Zp.G.spans(gp, pp, op, {
                span() {},
                point(pp, op) {
                  pp > zp && (Tp.push({
                    from: zp,
                    to: pp
                  }), Op += pp - zp), zp = op
                }
              }, 20), zp < op && (Tp.push({
                from: zp,
                to: op
              }), Op += op - zp);
              return {
                total: Op,
                tl: Tp
              }
            }(op.from, op.to, this.stateDeco);
            if (zp.total < Op) return;
            let Dp, Bp, Ip = this.scrollTarget ? this.scrollTarget.range.head : null;
            if (gp) {
              let pp, gp, Zp = Tp / this.heightOracle.lineLength * this.heightOracle.lineHeight;
              if (null != Ip) {
                let Tp = BT(zp, Ip),
                  Op = ((this.visibleBottom - this.visibleTop) / 2 + Zp) / op.height;
                pp = Tp - Op, gp = Tp + Op
              } else pp = (this.visibleTop - op.top - Zp) / op.height, gp = (this.visibleBottom - op.top + Zp) / op.height;
              Dp = aT(zp, pp), Bp = aT(zp, gp)
            } else {
              let gp = zp.total * this.heightOracle.charWidth,
                Zp = Tp * this.heightOracle.charWidth,
                Op = 0;
              if (gp > 2e6)
                for (let Tp of pp) Tp.from >= op.from && Tp.from < op.to && Tp.size != Tp.displaySize && Tp.from * this.heightOracle.charWidth + Op < this.pixelViewport.left && (Op = Tp.size - Tp.displaySize);
              let ap, lp, bp = this.pixelViewport.left + Op,
                jp = this.pixelViewport.right + Op;
              if (null != Ip) {
                let pp = BT(zp, Ip),
                  op = ((jp - bp) / 2 + Zp) / gp;
                ap = pp - op, lp = pp + op
              } else ap = (bp - Zp) / gp, lp = (jp + Zp) / gp;
              Dp = aT(zp, ap), Bp = aT(zp, lp)
            }
            Dp > op.from && ap(op.from, Dp, op, zp), Bp < op.to && ap(Bp, op.to, op, zp)
          };
        for (let Zp of this.viewportLines) Array.isArray(Zp.type) ? Zp.type.forEach(Bp) : Bp(Zp);
        return Dp
      }
      gapSize(pp, op, gp, Zp) {
        let Tp = BT(Zp, gp) - BT(Zp, op);
        return this.heightOracle.lineWrapping ? pp.height * Tp : Zp.total * this.heightOracle.charWidth * Tp
      }
      updateLineGaps(pp) {
        TT.same(pp, this.lineGaps) || (this.lineGaps = pp, this.lineGapDeco = Mp.set(pp.map((pp => pp.draw(this, this.heightOracle.lineWrapping)))))
      }
      computeVisibleRanges(pp) {
        let op = this.stateDeco;
        this.lineGaps.length && (op = op.concat(this.lineGapDeco));
        let gp = [];
        Zp.G.spans(op, this.viewport.from, this.viewport.to, {
          span(pp, op) {
            gp.push({
              from: pp,
              to: op
            })
          },
          point() {}
        }, 20);
        let Tp = 0;
        if (gp.length != this.ITp.length) Tp = 12;
        else
          for (let Zp = 0; Zp < gp.length && !(8 & Tp); Zp++) {
            let op = this.ITp[Zp],
              zp = gp[Zp];
            op.from == zp.from && op.to == zp.to || (Tp |= 4, pp && pp.mapPos(op.from, -1) == zp.from && pp.mapPos(op.to, 1) == zp.to || (Tp |= 8))
          }
        return this.ITp = gp, Tp
      }
      lineBlockAt(pp) {
        return pp >= this.viewport.from && pp <= this.viewport.to && this.viewportLines.find((op => op.from <= pp && op.to >= pp)) || jT(this.heightMap.lineAt(pp, YZ.ByPos, this.heightOracle, 0, 0), this.scaler)
      }
      lineBlockAtHeight(pp) {
        return pp >= this.viewportLines[0].top && pp <= this.viewportLines[this.viewportLines.length - 1].bottom && this.viewportLines.find((op => op.top <= pp && op.bottom >= pp)) || jT(this.heightMap.lineAt(this.scaler.fromDOM(pp), YZ.ByHeight, this.heightOracle, 0, 0), this.scaler)
      }
      getScrollOffset() {
        return (this.scrollParent == this.view.scrollDOM ? this.scrollParent.scrollTop : (this.scrollParent ? this.scrollParent.getBoundingClientRect().top : 0) - this.view.contentDOM.getBoundingClientRect().top) * this.scaleY
      }
      scrollAnchorAt(pp) {
        let op = this.lineBlockAtHeight(pp + 8);
        return op.from >= this.viewport.from || this.viewportLines[0].top - pp > 200 ? op : this.viewportLines[0]
      }
      elementAtHeight(pp) {
        return jT(this.heightMap.blockAt(this.scaler.fromDOM(pp), this.heightOracle, 0, 0), this.scaler)
      }
      get docHeight() {
        return this.scaler.toDOM(this.heightMap.height)
      }
      get contentHeight() {
        return this.docHeight + this.paddingTop + this.paddingBottom
      }
    }
    class DT {
      constructor(pp, op) {
        this.from = pp, this.to = op
      }
    }

    function aT(pp, op) {
      let {
        total: gp,
        tl: Zp
      } = pp;
      if (op <= 0) return Zp[0].from;
      if (op >= 1) return Zp[Zp.length - 1].to;
      let Tp = Math.floor(gp * op);
      for (let zp = 0;; zp++) {
        let {
          from: pp,
          to: op
        } = Zp[zp], gp = op - pp;
        if (Tp <= gp) return pp + Tp;
        Tp -= gp
      }
    }

    function BT(pp, op) {
      let gp = 0;
      for (let {
          from: Zp,
          to: Tp
        }
        of pp.tl) {
        if (op <= Tp) {
          gp += op - Zp;
          break
        }
        gp += Tp - Zp
      }
      return gp / pp.total
    }
    const IT = {
      toDOM: pp => pp,
      fromDOM: pp => pp,
      scale: 1,
      eq(pp) {
        return pp == this
      }
    };

    function lT(pp) {
      let op = pp.facet(Zg).filter((pp => "function" != typeof pp)),
        gp = pp.facet(zg).filter((pp => "function" != typeof pp));
      return gp.length && op.push(Zp.G.join(gp)), op
    }
    class bT {
      constructor(pp, op, gp) {
        let Zp = 0,
          Tp = 0,
          zp = 0;
        this.viewports = gp.map((gp => {
          let {
            from: Tp,
            to: zp
          } = gp, Op = op.lineAt(Tp, YZ.ByPos, pp, 0, 0).top, Dp = op.lineAt(zp, YZ.ByPos, pp, 0, 0).bottom;
          return Zp += Dp - Op, {
            from: Tp,
            to: zp,
            top: Op,
            bottom: Dp,
            domTop: 0,
            domBottom: 0
          }
        })), this.scale = (7e6 - Zp) / (op.height - Zp);
        for (let Op of this.viewports) Op.domTop = zp + (Op.top - Tp) * this.scale, zp = Op.domBottom = Op.domTop + (Op.bottom - Op.top), Tp = Op.bottom
      }
      toDOM(pp) {
        for (let op = 0, gp = 0, Zp = 0;; op++) {
          let Tp = op < this.viewports.length ? this.viewports[op] : null;
          if (!Tp || pp < Tp.top) return Zp + (pp - gp) * this.scale;
          if (pp <= Tp.bottom) return Tp.domTop + (pp - Tp.top);
          gp = Tp.bottom, Zp = Tp.domBottom
        }
      }
      fromDOM(pp) {
        for (let op = 0, gp = 0, Zp = 0;; op++) {
          let Tp = op < this.viewports.length ? this.viewports[op] : null;
          if (!Tp || pp < Tp.domTop) return gp + (pp - Zp) / this.scale;
          if (pp <= Tp.domBottom) return Tp.top + (pp - Tp.domTop);
          gp = Tp.bottom, Zp = Tp.domBottom
        }
      }
      eq(pp) {
        return pp instanceof bT && (this.scale == pp.scale && this.viewports.length == pp.viewports.length && this.viewports.every(((op, gp) => op.from == pp.viewports[gp].from && op.to == pp.viewports[gp].to)))
      }
    }

    function jT(pp, op) {
      if (1 == op.scale) return pp;
      let gp = op.toDOM(pp.top),
        Zp = op.toDOM(pp.bottom);
      return new uZ(pp.from, pp.length, gp, Zp - gp, Array.isArray(pp._content) ? pp._content.map((pp => jT(pp, op))) : pp._content)
    }
    const qT = Zp.t.define({
        combine: pp => pp.join(" ")
      }),
      CT = Zp.t.define({
        combine: pp => pp.indexOf(!0) > -1
      }),
      iT = Tp.d.newName(),
      UT = Tp.d.newName(),
      rT = Tp.d.newName(),
      dT = {
        "&light": "." + UT,
        "&dark": "." + rT
      };

    function VT(pp, op, gp) {
      return new Tp.d(op, {
        finish: op => /&/.test(op) ? op.replace(/&\w*/, (op => {
          if ("&" == op) return pp;
          if (!gp || !gp[op]) throw new RangeError(`Unsupported selector: ${op}`);
          return gp[op]
        })) : pp + " " + op
      })
    }
    const vT = VT("." + iT, {
        "&": {
          position: "relative !important",
          boxSizing: "border-box",
          "&.cm-focused": {
            outline: "1px dotted #212121"
          },
          display: "flex !important",
          flexDirection: "column"
        },
        ".cm-scroller": {
          display: "flex !important",
          alignItems: "flex-start !important",
          fontFamily: "monospace",
          lineHeight: 1.4,
          height: "100%",
          overflowX: "auto",
          position: "relative",
          zIndex: 0,
          overflowAnchor: "none"
        },
        ".cm-content": {
          margin: 0,
          flexGrow: 2,
          flexShrink: 0,
          display: "block",
          whiteSpace: "pre",
          wordWrap: "normal",
          boxSizing: "border-box",
          minHeight: "100%",
          padding: "4px 0",
          outline: "none",
          "&[contenteditable=true]": {
            WebkitUserModify: "read-write-plaintext-only"
          }
        },
        ".cm-lineWrapping": {
          whiteSpace_fallback: "pre-wrap",
          whiteSpace: "break-spaces",
          wordBreak: "break-word",
          overflowWrap: "anywhere",
          flexShrink: 1
        },
        "&light .cm-content": {
          caretColor: "black"
        },
        "&dark .cm-content": {
          caretColor: "white"
        },
        ".cm-line": {
          display: "block",
          padding: "0 2px 0 6px"
        },
        ".cm-layer": {
          position: "absolute",
          left: 0,
          top: 0,
          contain: "size style",
          "& > *": {
            position: "absolute"
          }
        },
        "&light .cm-selectionBackground": {
          background: "#d9d9d9"
        },
        "&dark .cm-selectionBackground": {
          background: "#222"
        },
        "&light.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionBackground": {
          background: "#d7d4f0"
        },
        "&dark.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionBackground": {
          background: "#233"
        },
        ".cm-cursorLayer": {
          pointerEvents: "none"
        },
        "&.cm-focused > .cm-scroller > .cm-cursorLayer": {
          animation: "steps(1) cm-blink 1.2s infinite"
        },
        "@keyframes cm-blink": {
          "0%": {},
          "50%": {
            opacity: 0
          },
          "100%": {}
        },
        "@keyframes cm-blink2": {
          "0%": {},
          "50%": {
            opacity: 0
          },
          "100%": {}
        },
        ".cm-cursor, .cm-dropCursor": {
          borderLeft: "1.2px solid black",
          marginLeft: "-0.6px",
          pointerEvents: "none"
        },
        ".cm-cursor": {
          display: "none"
        },
        "&dark .cm-cursor": {
          borderLeftColor: "#ddd"
        },
        ".cm-selectionHandle": {
          backgroundColor: "currentColor",
          width: "1.5px"
        },
        ".cm-selectionHandle-start::before, .cm-selectionHandle-end::before": {
          content: '""',
          backgroundColor: "inherit",
          borderRadius: "50%",
          width: "8px",
          height: "8px",
          position: "absolute",
          left: "-3.25px"
        },
        ".cm-selectionHandle-start::before": {
          top: "-8px"
        },
        ".cm-selectionHandle-end::before": {
          bottom: "-8px"
        },
        ".cm-dropCursor": {
          position: "absolute"
        },
        "&.cm-focused > .cm-scroller > .cm-cursorLayer .cm-cursor": {
          display: "block"
        },
        ".cm-iso": {
          unicodeBidi: "isolate"
        },
        ".cm-announced": {
          position: "fixed",
          top: "-10000px"
        },
        "@media print": {
          ".cm-announced": {
            display: "none"
          }
        },
        "&light .cm-activeLine": {
          backgroundColor: "#cceeff44"
        },
        "&dark .cm-activeLine": {
          backgroundColor: "#99eeff33"
        },
        "&light .cm-specialChar": {
          color: "red"
        },
        "&dark .cm-specialChar": {
          color: "#f78"
        },
        ".cm-gutters": {
          flexShrink: 0,
          display: "flex",
          height: "100%",
          boxSizing: "border-box",
          zIndex: 200
        },
        ".cm-gutters-before": {
          insetInlineStart: 0
        },
        ".cm-gutters-after": {
          insetInlineEnd: 0
        },
        "&light .cm-gutters": {
          backgroundColor: "#f5f5f5",
          color: "#6c6c6c",
          border: "0px solid #ddd",
          "&.cm-gutters-before": {
            borderRightWidth: "1px"
          },
          "&.cm-gutters-after": {
            borderLeftWidth: "1px"
          }
        },
        "&dark .cm-gutters": {
          backgroundColor: "#333338",
          color: "#ccc"
        },
        ".cm-gutter": {
          display: "flex !important",
          flexDirection: "column",
          flexShrink: 0,
          boxSizing: "border-box",
          minHeight: "100%",
          overflow: "hidden"
        },
        ".cm-gutterElement": {
          boxSizing: "border-box"
        },
        ".cm-lineNumbers .cm-gutterElement": {
          padding: "0 3px 0 5px",
          minWidth: "20px",
          textAlign: "right",
          whiteSpace: "nowrap"
        },
        "&light .cm-activeLineGutter": {
          backgroundColor: "#e2f2ff"
        },
        "&dark .cm-activeLineGutter": {
          backgroundColor: "#222227"
        },
        ".cm-panels": {
          boxSizing: "border-box",
          position: "sticky",
          left: 0,
          right: 0,
          zIndex: 300
        },
        "&light .cm-panels": {
          backgroundColor: "#f5f5f5",
          color: "black"
        },
        "&light .cm-panels-top": {
          borderBottom: "1px solid #ddd"
        },
        "&light .cm-panels-bottom": {
          borderTop: "1px solid #ddd"
        },
        "&dark .cm-panels": {
          backgroundColor: "#333338",
          color: "white"
        },
        ".cm-dialog": {
          padding: "2px 19px 4px 6px",
          position: "relative",
          "& label": {
            fontSize: "80%"
          }
        },
        ".cm-dialog-close": {
          position: "absolute",
          top: "3px",
          right: "4px",
          backgroundColor: "inherit",
          border: "none",
          font: "inherit",
          fontSize: "14px",
          padding: "0"
        },
        ".cm-tab": {
          display: "inline-block",
          overflow: "hidden",
          verticalAlign: "bottom"
        },
        ".cm-widgetBuffer": {
          verticalAlign: "text-top",
          height: "1em",
          width: 0,
          display: "inline"
        },
        ".cm-placeholder": {
          color: "#888",
          display: "inline-block",
          verticalAlign: "top",
          userSelect: "none"
        },
        ".cm-highlightSpace": {
          backgroundImage: "radial-gradient(circle at 50% 55%, #aaa 20%, transparent 5%)",
          backgroundPosition: "center"
        },
        ".cm-highlightTab": {
          backgroundImage: 'url(\'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" width="200" height="20"><path stroke="%23888" stroke-width="1" fill="none" d="M1 10H196L190 5M190 15L196 10M197 4L197 16"/></svg>\')',
          backgroundSize: "auto 100%",
          backgroundPosition: "right 90%",
          backgroundRepeat: "no-repeat"
        },
        ".cm-trailingSpace": {
          backgroundColor: "#ff332255"
        },
        ".cm-button": {
          verticalAlign: "middle",
          color: "inherit",
          fontSize: "70%",
          padding: ".2em 1em",
          borderRadius: "1px"
        },
        "&light .cm-button": {
          backgroundImage: "linear-gradient(#eff1f5, #d9d9df)",
          border: "1px solid #888",
          "&:active": {
            backgroundImage: "linear-gradient(#b4b4b4, #d0d3d6)"
          }
        },
        "&dark .cm-button": {
          backgroundImage: "linear-gradient(#393939, #111)",
          border: "1px solid #888",
          "&:active": {
            backgroundImage: "linear-gradient(#111, #333)"
          }
        },
        ".cm-textfield": {
          verticalAlign: "middle",
          color: "inherit",
          fontSize: "70%",
          border: "1px solid silver",
          padding: ".2em .5em"
        },
        "&light .cm-textfield": {
          backgroundColor: "white"
        },
        "&dark .cm-textfield": {
          border: "1px solid #555",
          backgroundColor: "inherit"
        }
      }, dT),
      ST = {
        childList: !0,
        characterData: !0,
        subtree: !0,
        attributes: !0,
        characterDataOldValue: !0
      },
      RT = Rp.ie && Rp.ie_version <= 11;
    class FT {
      constructor(pp) {
        this.view = pp, this.active = !1, this.editContext = null, this.selectionRange = new po, this.selectionChanged = !1, this.delayedFlush = -1, this.resizeTimeout = -1, this.queue = [], this.delayedAndroidKey = null, this.flushingAndroidKey = -1, this.lastChange = 0, this.scrollTargets = [], this.intersection = null, this.resizeScroll = null, this.intersecting = !1, this.gapIntersection = null, this.gaps = [], this.printQuery = null, this.parentCheck = -1, this.dom = pp.contentDOM, this.observer = new MutationObserver((op => {
          for (let pp of op) this.queue.push(pp);
          (Rp.ie && Rp.ie_version <= 11 || Rp.ios && pp.composing) && op.some((pp => "childList" == pp.type && pp.removedNodes.length || "characterData" == pp.type && pp.oldValue.length > pp.target.nodeValue.length)) ? this.flushSoon() : this.flush()
        })), !window.EditContext || !Rp.android || !1 === pp.constructor.EDIT_CONTEXT || Rp.chrome && Rp.chrome_version < 126 || (this.editContext = new sT(pp), pp.state.facet(eo) && (pp.contentDOM.editContext = this.editContext.editContext)), RT && (this.onCharData = pp => {
          this.queue.push({
            target: pp.target,
            type: "characterData",
            oldValue: pp.prevValue
          }), this.flushSoon()
        }), this.onSelectionChange = this.onSelectionChange.bind(this), this.rV = this.rV.bind(this), this.onPrint = this.onPrint.bind(this), this.onScroll = this.onScroll.bind(this), window.matchMedia && (this.printQuery = window.matchMedia("print")), "function" == typeof ResizeObserver && (this.resizeScroll = new ResizeObserver((() => {
          var pp;
          (null === (pp = this.view.docView) || void 0 === pp ? void 0 : pp.lastUpdate) < Date.now() - 75 && this.rV()
        })), this.resizeScroll.observe(pp.scrollDOM)), this.addWindowListeners(this.win = pp.win), this.start(), "function" == typeof IntersectionObserver && (this.intersection = new IntersectionObserver((pp => {
          this.parentCheck < 0 && (this.parentCheck = setTimeout(this.listenForScroll.bind(this), 1e3)), pp.length > 0 && pp[pp.length - 1].intersectionRatio > 0 != this.intersecting && (this.intersecting = !this.intersecting, this.intersecting != this.view.inView && this.onScrollChanged(document.createEvent("Event")))
        }), {
          threshold: [0, .001]
        }), this.intersection.observe(this.dom), this.gapIntersection = new IntersectionObserver((pp => {
          pp.length > 0 && pp[pp.length - 1].intersectionRatio > 0 && this.onScrollChanged(document.createEvent("Event"))
        }), {})), this.listenForScroll(), this.readSelectionRange()
      }
      onScrollChanged(pp) {
        this.view.inputState.runHandlers("scroll", pp), this.intersecting && this.view.measure()
      }
      onScroll(pp) {
        this.intersecting && this.flush(!1), this.editContext && this.view.requestMeasure(this.editContext.measureReq), this.onScrollChanged(pp)
      }
      rV() {
        this.resizeTimeout < 0 && (this.resizeTimeout = setTimeout((() => {
          this.resizeTimeout = -1, this.view.requestMeasure()
        }), 50))
      }
      onPrint(pp) {
        ("change" != pp.type && pp.type || pp.matches) && (this.view.viewState.printing = !0, this.view.measure(), setTimeout((() => {
          this.view.viewState.printing = !1, this.view.requestMeasure()
        }), 500))
      }
      updateGaps(pp) {
        if (this.gapIntersection && (pp.length != this.gaps.length || this.gaps.some(((op, gp) => op != pp[gp])))) {
          this.gapIntersection.disconnect();
          for (let op of pp) this.gapIntersection.observe(op);
          this.gaps = pp
        }
      }
      onSelectionChange(pp) {
        let op = this.selectionChanged;
        if (!this.readSelectionRange() || this.delayedAndroidKey) return;
        let {
          view: gp
        } = this, Zp = this.selectionRange;
        if (gp.state.facet(eo) ? gp.root.activeElement != this.dom : !Hp(this.dom, Zp)) return;
        let Tp = Zp.anchorNode && gp.docView.tile.nearest(Zp.anchorNode);
        Tp && Tp.isWidget() && Tp.widget.ignoreEvent(pp) ? op || (this.selectionChanged = !1) : (Rp.ie && Rp.ie_version <= 11 || Rp.android && Rp.chrome) && !gp.state.selection.main.empty && Zp.focusNode && xp(Zp.focusNode, Zp.focusOffset, Zp.anchorNode, Zp.anchorOffset) ? this.flushSoon() : this.flush(!1)
      }
      readSelectionRange() {
        let {
          view: pp
        } = this, op = wp(pp.root);
        if (!op) return !1;
        let gp = Rp.safari && 11 == pp.root.nodeType && pp.root.activeElement == this.dom && function(pp, op) {
          if (op.getComposedRanges) {
            let gp = op.getComposedRanges(pp.root)[0];
            if (gp) return yT(pp, gp)
          }
          let gp = null;

          function Zp(pp) {
            pp.preventDefault(), pp.stopImmediatePropagation(), gp = pp.getTargetRanges()[0]
          }
          return pp.contentDOM.addEventListener("beforeinput", Zp, !0), pp.dom.ownerDocument.execCommand("indent"), pp.contentDOM.removeEventListener("beforeinput", Zp, !0), gp ? yT(pp, gp) : null
        }(this.view, op) || op;
        if (!gp || this.selectionRange.eq(gp)) return !1;
        let Zp = Hp(this.dom, gp);
        return Zp && !this.selectionChanged && pp.inputState.lastFocusTime > Date.now() - 200 && pp.inputState.lastTouchTime < Date.now() - 300 && function(pp, op) {
          let gp = op.focusNode,
            Zp = op.focusOffset;
          if (!gp || op.anchorNode != gp || op.anchorOffset != Zp) return !1;
          for (Zp = Math.min(Zp, tp(gp));;)
            if (Zp) {
              if (1 != gp.nodeType) return !1;
              let pp = gp.childNodes[Zp - 1];
              "false" == pp.contentEditable ? Zp-- : (gp = pp, Zp = tp(gp))
            } else {
              if (gp == pp) return !0;
              Zp = Qp(gp), gp = gp.parentNode
            }
        }(this.dom, gp) ? (this.view.inputState.lastFocusTime = 0, pp.docView.updateSelection(), !1) : (this.selectionRange.setRange(gp), Zp && (this.selectionChanged = !0), !0)
      }
      setSelectionRange(pp, op) {
        this.selectionRange.set(pp.node, pp.offset, op.node, op.offset), this.selectionChanged = !1
      }
      clearSelectionRange() {
        this.selectionRange.set(null, 0, null, 0)
      }
      listenForScroll() {
        this.parentCheck = -1;
        let pp = 0,
          op = null;
        for (let gp = this.dom; gp;)
          if (1 == gp.nodeType) !op && pp < this.scrollTargets.length && this.scrollTargets[pp] == gp ? pp++ : op || (op = this.scrollTargets.slice(0, pp)), op && op.push(gp), gp = gp.assignedSlot || gp.parentNode;
          else {
            if (11 != gp.nodeType) break;
            gp = gp.host
          } if (pp < this.scrollTargets.length && !op && (op = this.scrollTargets.slice(0, pp)), op) {
          for (let pp of this.scrollTargets) pp.removeEventListener("scroll", this.onScroll);
          for (let pp of this.scrollTargets = op) pp.addEventListener("scroll", this.onScroll)
        }
      }
      ignore(pp) {
        if (!this.active) return pp();
        try {
          return this.stop(), pp()
        } finally {
          this.start(), this.clear()
        }
      }
      start() {
        this.active || (this.observer.observe(this.dom, ST), RT && this.dom.addEventListener("DOMCharacterDataModified", this.onCharData), this.active = !0)
      }
      stop() {
        this.active && (this.active = !1, this.observer.disconnect(), RT && this.dom.removeEventListener("DOMCharacterDataModified", this.onCharData))
      }
      clear() {
        this.processRecords(), this.queue.length = 0, this.selectionChanged = !1
      }
      delayAndroidKey(pp, op) {
        var gp;
        if (!this.delayedAndroidKey) {
          let pp = () => {
            let pp = this.delayedAndroidKey;
            if (pp) {
              this.clearDelayedAndroidKey(), this.view.inputState.lastKeyCode = pp.keyCode, this.view.inputState.lastKeyTime = Date.now(), !this.flush() && pp.force && zo(this.dom, pp.key, pp.keyCode)
            }
          };
          this.flushingAndroidKey = this.view.win.requestAnimationFrame(pp)
        }
        this.delayedAndroidKey && "Enter" != pp || (this.delayedAndroidKey = {
          key: pp,
          keyCode: op,
          force: this.lastChange < Date.now() - 50 || !!(null === (gp = this.delayedAndroidKey) || void 0 === gp ? void 0 : gp.force)
        })
      }
      clearDelayedAndroidKey() {
        this.win.cancelAnimationFrame(this.flushingAndroidKey), this.delayedAndroidKey = null, this.flushingAndroidKey = -1
      }
      flushSoon() {
        this.delayedFlush < 0 && (this.delayedFlush = this.view.win.requestAnimationFrame((() => {
          this.delayedFlush = -1, this.flush()
        })))
      }
      forceFlush() {
        this.delayedFlush >= 0 && (this.view.win.cancelAnimationFrame(this.delayedFlush), this.delayedFlush = -1), this.flush()
      }
      pendingRecords() {
        for (let pp of this.observer.takeRecords()) this.queue.push(pp);
        return this.queue
      }
      processRecords() {
        let pp = this.pendingRecords();
        pp.length && (this.queue = []);
        let op = -1,
          gp = -1,
          Zp = !1;
        for (let Tp of pp) {
          let pp = this.readMutation(Tp);
          pp && (pp.typeOver && (Zp = !0), -1 == op ? ({
            from: op,
            to: gp
          } = pp) : (op = Math.min(pp.from, op), gp = Math.max(pp.to, gp)))
        }
        return {
          from: op,
          to: gp,
          typeOver: Zp
        }
      }
      readChange() {
        let {
          from: pp,
          to: op,
          typeOver: gp
        } = this.processRecords(), Zp = this.selectionChanged && Hp(this.dom, this.selectionRange);
        if (pp < 0 && !Zp) return null;
        pp > -1 && (this.lastChange = Date.now()), this.view.inputState.lastFocusTime = 0, this.selectionChanged = !1;
        let Tp = new zZ(this.view, pp, op, gp);
        return this.view.docView.domChanged = {
          newSel: Tp.newSel ? Tp.newSel.main : null
        }, Tp
      }
      flush() {
        let pp = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        if (this.delayedFlush >= 0 || this.delayedAndroidKey) return !1;
        pp && this.readSelectionRange();
        let op = this.readChange();
        if (!op) return this.view.requestMeasure(), !1;
        let gp = this.view.state,
          Zp = DZ(this.view, op);
        return this.view.state == gp && (op.domChanged || op.newSel && !IZ(this.view.state.selection, op.newSel.main)) && this.view.update([]), Zp
      }
      readMutation(pp) {
        let op = this.view.docView.tile.nearest(pp.target);
        if (!op || op.isWidget()) return null;
        if (op.markDirty("attributes" == pp.type), "childList" == pp.type) {
          let gp = AT(op, pp.previousSibling || pp.target.previousSibling, -1),
            Zp = AT(op, pp.nextSibling || pp.target.nextSibling, 1);
          return {
            from: gp ? op.posAfter(gp) : op.posAtStart,
            to: Zp ? op.posBefore(Zp) : op.posAtEnd,
            typeOver: !1
          }
        }
        return "characterData" == pp.type ? {
          from: op.posAtStart,
          to: op.posAtEnd,
          typeOver: pp.target.nodeValue == pp.oldValue
        } : null
      }
      setWindow(pp) {
        pp != this.win && (this.removeWindowListeners(this.win), this.win = pp, this.addWindowListeners(this.win))
      }
      addWindowListeners(pp) {
        pp.addEventListener("resize", this.rV), this.printQuery ? this.printQuery.addEventListener ? this.printQuery.addEventListener("change", this.onPrint) : this.printQuery.addListener(this.onPrint) : pp.addEventListener("beforeprint", this.onPrint), pp.addEventListener("scroll", this.onScroll), pp.document.addEventListener("selectionchange", this.onSelectionChange)
      }
      removeWindowListeners(pp) {
        pp.removeEventListener("scroll", this.onScroll), pp.removeEventListener("resize", this.rV), this.printQuery ? this.printQuery.removeEventListener ? this.printQuery.removeEventListener("change", this.onPrint) : this.printQuery.removeListener(this.onPrint) : pp.removeEventListener("beforeprint", this.onPrint), pp.document.removeEventListener("selectionchange", this.onSelectionChange)
      }
      update(pp) {
        this.editContext && (this.editContext.update(pp), pp.startState.facet(eo) != pp.state.facet(eo) && (pp.view.contentDOM.editContext = pp.state.facet(eo) ? this.editContext.editContext : null))
      }
      destroy() {
        var pp, op, gp;
        this.stop(), null === (pp = this.intersection) || void 0 === pp || pp.disconnect(), null === (op = this.gapIntersection) || void 0 === op || op.disconnect(), null === (gp = this.resizeScroll) || void 0 === gp || gp.disconnect();
        for (let Zp of this.scrollTargets) Zp.removeEventListener("scroll", this.onScroll);
        this.removeWindowListeners(this.win), clearTimeout(this.parentCheck), clearTimeout(this.resizeTimeout), this.win.cancelAnimationFrame(this.delayedFlush), this.win.cancelAnimationFrame(this.flushingAndroidKey), this.editContext && (this.view.contentDOM.editContext = null, this.editContext.destroy())
      }
    }

    function AT(pp, op, gp) {
      for (; op;) {
        let Zp = Cg.get(op);
        if (Zp && Zp.parent == pp) return Zp;
        let Tp = op.parentNode;
        op = Tp != pp.dom ? Tp : gp > 0 ? op.nextSibling : op.previousSibling
      }
      return null
    }

    function yT(pp, op) {
      let gp = op.startContainer,
        Zp = op.startOffset,
        Tp = op.endContainer,
        zp = op.endOffset,
        Op = pp.docView.domAtPos(pp.state.selection.main.anchor, 1);
      return xp(Op.node, Op.offset, Tp, zp) && ([gp, Zp, Tp, zp] = [Tp, zp, gp, Zp]), {
        anchorNode: gp,
        anchorOffset: Zp,
        focusNode: Tp,
        focusOffset: zp
      }
    }
    class sT {
      constructor(pp) {
        this.from = 0, this.to = 0, this.pendingContextChange = null, this.handlers = Object.create(null), this.composing = null, this.resetRange(pp.state);
        let op = this.editContext = new window.EditContext({
          text: pp.state.doc.sliceString(this.from, this.to),
          selectionStart: this.toContextPos(Math.max(this.from, Math.min(this.to, pp.state.selection.main.anchor))),
          selectionEnd: this.toContextPos(pp.state.selection.main.head)
        });
        this.handlers.textupdate = gp => {
          let Tp = pp.state.selection.main,
            {
              anchor: zp,
              head: Op
            } = Tp,
            Dp = this.toEditorPos(gp.updateRangeStart),
            ap = this.toEditorPos(gp.updateRangeEnd);
          pp.inputState.composing >= 0 && !this.composing && (this.composing = {
            contextBase: gp.updateRangeStart,
            editorBase: Dp,
            drifted: !1
          });
          let Bp = ap - Dp > gp.text.length;
          Dp == this.from && zp < this.from ? Dp = zp : ap == this.to && zp > this.to && (ap = zp);
          let Ip = BZ(pp.state.sliceDoc(Dp, ap), gp.text, (Bp ? Tp.from : Tp.to) - Dp, Bp ? "end" : null);
          if (!Ip) {
            let op = Zp.n.single(this.toEditorPos(gp.selectionStart), this.toEditorPos(gp.selectionEnd));
            return void(IZ(op, Tp) || pp.dispatch({
              selection: op,
              userEvent: "select"
            }))
          }
          let lp = {
            from: Ip.from + Dp,
            to: Ip.toA + Dp,
            insert: Zp.V.of(gp.text.slice(Ip.from, Ip.toB).split("\n"))
          };
          if ((Rp.mac || Rp.android) && lp.from == Op - 1 && /^\. ?$/.test(gp.text) && "off" == pp.contentDOM.getAttribute("autocorrect") && (lp = {
              from: Dp,
              to: ap,
              insert: Zp.V.of([gp.text.replace(".", " ")])
            }), this.pendingContextChange = lp, !pp.state.readOnly) {
            let op = this.to - this.from + (lp.to - lp.from + lp.insert.length);
            aZ(pp, lp, Zp.n.single(this.toEditorPos(gp.selectionStart, op), this.toEditorPos(gp.selectionEnd, op)))
          }
          this.pendingContextChange && (this.revertPending(pp.state), this.setSelection(pp.state)), lp.from < lp.to && !lp.insert.length && pp.inputState.composing >= 0 && !/[\\p{Alphabetic}\\p{Number}_]/.test(op.text.slice(Math.max(0, gp.updateRangeStart - 1), Math.min(op.text.length, gp.updateRangeStart + 1))) && this.handlers.compositionend(gp)
        }, this.handlers.characterboundsupdate = gp => {
          let Zp = [],
            Tp = null;
          for (let op = this.toEditorPos(gp.rangeStart), zp = this.toEditorPos(gp.rangeEnd); op < zp; op++) {
            let gp = pp.coordsForChar(op);
            Tp = gp && new DOMRect(gp.left, gp.top, gp.right - gp.left, gp.bottom - gp.top) || Tp || new DOMRect, Zp.push(Tp)
          }
          op.updateCharacterBounds(gp.rangeStart, Zp)
        }, this.handlers.textformatupdate = op => {
          let gp = [];
          for (let pp of op.getTextFormats()) {
            let op = pp.underlineStyle,
              Zp = pp.underlineThickness;
            if (!/none/i.test(op) && !/none/i.test(Zp)) {
              let Tp = this.toEditorPos(pp.rangeStart),
                zp = this.toEditorPos(pp.rangeEnd);
              if (Tp < zp) {
                let pp = `text-decoration: underline ${/^[a-z]/.test(op)?op+" ":"Dashed"==op?"dashed ":"Squiggle"==op?"wavy ":""}${/thin/i.test(Zp)?1:2}px`;
                gp.push(Mp.mark({
                  attributes: {
                    style: pp
                  }
                }).range(Tp, zp))
              }
            }
          }
          pp.dispatch({
            effects: ho.of(Mp.set(gp))
          })
        }, this.handlers.compositionstart = () => {
          pp.inputState.composing < 0 && (pp.inputState.composing = 0, pp.inputState.compositionFirstChange = !0)
        }, this.handlers.compositionend = () => {
          if (pp.inputState.composing = -1, pp.inputState.compositionFirstChange = null, this.composing) {
            let {
              drifted: op
            } = this.composing;
            this.composing = null, op && this.reset(pp.state)
          }
        };
        for (let gp in this.handlers) op.addEventListener(gp, this.handlers[gp]);
        this.measureReq = {
          read: pp => {
            this.editContext.updateControlBounds(pp.contentDOM.getBoundingClientRect());
            let op = wp(pp.root);
            op && op.rangeCount && this.editContext.updateSelectionBounds(op.getRangeAt(0).getBoundingClientRect())
          }
        }
      }
      applyEdits(pp) {
        let op = 0,
          gp = !1,
          Zp = this.pendingContextChange;
        return pp.changes.iterChanges(((Tp, zp, Op, Dp, ap) => {
          if (gp) return;
          let Bp = ap.length - (zp - Tp);
          if (Zp && zp >= Zp.to) {
            if (Zp.from == Tp && Zp.to == zp && Zp.insert.eq(ap)) return Zp = this.pendingContextChange = null, op += Bp, void(this.to += Bp);
            Zp = null, this.revertPending(pp.state)
          }
          if (Tp += op, (zp += op) <= this.from) this.from += Bp, this.to += Bp;
          else if (Tp < this.to) {
            if (Tp < this.from || zp > this.to || this.to - this.from + ap.length > 3e4) return void(gp = !0);
            this.editContext.updateText(this.toContextPos(Tp), this.toContextPos(zp), ap.toString()), this.to += Bp
          }
          op += Bp
        })), Zp && !gp && this.revertPending(pp.state), !gp
      }
      update(pp) {
        let op = this.pendingContextChange,
          gp = pp.startState.selection.main;
        this.composing && (this.composing.drifted || !pp.changes.touchesRange(gp.from, gp.to) && pp.transactions.some((pp => !pp.isUserEvent("input.type") && pp.changes.touchesRange(this.from, this.to)))) ? (this.composing.drifted = !0, this.composing.editorBase = pp.changes.mapPos(this.composing.editorBase)) : this.applyEdits(pp) && this.rangeIsValid(pp.state) ? (pp.docChanged || pp.selectionSet || op) && this.setSelection(pp.state) : (this.pendingContextChange = null, this.reset(pp.state)), (pp.geometryChanged || pp.docChanged || pp.selectionSet) && pp.view.requestMeasure(this.measureReq)
      }
      resetRange(pp) {
        let {
          head: op
        } = pp.selection.main;
        this.from = Math.max(0, op - 1e4), this.to = Math.min(pp.doc.length, op + 1e4)
      }
      reset(pp) {
        this.resetRange(pp), this.editContext.updateText(0, this.editContext.text.length, pp.doc.sliceString(this.from, this.to)), this.setSelection(pp)
      }
      revertPending(pp) {
        let op = this.pendingContextChange;
        this.pendingContextChange = null, this.editContext.updateText(this.toContextPos(op.from), this.toContextPos(op.from + op.insert.length), pp.doc.sliceString(op.from, op.to))
      }
      setSelection(pp) {
        let {
          main: op
        } = pp.selection, gp = this.toContextPos(Math.max(this.from, Math.min(this.to, op.anchor))), Zp = this.toContextPos(op.head);
        this.editContext.selectionStart == gp && this.editContext.selectionEnd == Zp || this.editContext.updateSelection(gp, Zp)
      }
      rangeIsValid(pp) {
        let {
          head: op
        } = pp.selection.main;
        return !(this.from > 0 && op - this.from < 500 || this.to < pp.doc.length && this.to - op < 500 || this.to - this.from > 3e4)
      }
      toEditorPos(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.to - this.from;
        pp = Math.min(pp, op);
        let gp = this.composing;
        return gp && gp.drifted ? gp.editorBase + (pp - gp.contextBase) : pp + this.from
      }
      toContextPos(pp) {
        let op = this.composing;
        return op && op.drifted ? op.contextBase + (pp - op.editorBase) : pp - this.from
      }
      destroy() {
        for (let pp in this.handlers) this.editContext.removeEventListener(pp, this.handlers[pp])
      }
    }
    class JT {
      get state() {
        return this.viewState.state
      }
      get viewport() {
        return this.viewState.viewport
      }
      get ITp() {
        return this.viewState.ITp
      }
      get inView() {
        return this.viewState.inView
      }
      get composing() {
        return !!this.inputState && this.inputState.composing > 0
      }
      get compositionStarted() {
        return !!this.inputState && this.inputState.composing >= 0
      }
      get root() {
        return this._root
      }
      get win() {
        return this.dom.ownerDocument.defaultView || window
      }
      constructor() {
        let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        var op;
        this.plugins = [], this.pluginMap = new Map, this.editorAttrs = {}, this.contentAttrs = {}, this.bidiCache = [], this.destroyed = !1, this.updateState = 2, this.measureScheduled = -1, this.measureRequests = [], this.contentDOM = document.createElement("div"), this.scrollDOM = document.createElement("div"), this.scrollDOM.tabIndex = -1, this.scrollDOM.className = "cm-scroller", this.scrollDOM.appendChild(this.contentDOM), this.announceDOM = document.createElement("div"), this.announceDOM.className = "cm-announced", this.announceDOM.setAttribute("aria-live", "polite"), this.dom = document.createElement("div"), this.dom.appendChild(this.announceDOM), this.dom.appendChild(this.scrollDOM), pp.parent && pp.parent.appendChild(this.dom);
        let {
          dispatch: gp
        } = pp;
        this.dispatchTransactions = pp.dispatchTransactions || gp && (pp => pp.forEach((pp => gp(pp, this)))) || (pp => this.update(pp)), this.dispatch = this.dispatch.bind(this), this._root = pp.root || function(pp) {
          for (; pp;) {
            if (pp && (9 == pp.nodeType || 11 == pp.nodeType && pp.host)) return pp;
            pp = pp.assignedSlot || pp.parentNode
          }
          return null
        }(pp.parent) || document, this.viewState = new OT(this, pp.state || Zp.q.create(pp)), pp.scrollTo && pp.scrollTo.is(Eo) && (this.viewState.scrollTarget = pp.scrollTo.value.clip(this.viewState.state)), this.plugins = this.state.facet(Ko).map((pp => new pg(pp)));
        for (let Zp of this.plugins) Zp.update(this);
        this.observer = new FT(this), this.inputState = new lZ(this), this.inputState.ensureHandlers(this.plugins), this.docView = new wg(this), this.mountStyles(), this.updateAttrs(), this.updateState = 0, this.requestMeasure(), (null === (op = document.fonts) || void 0 === op ? void 0 : op.ready) && document.fonts.ready.then((() => {
          this.viewState.mustMeasureContent = "refresh", this.requestMeasure()
        }))
      }
      dispatch() {
        for (var pp = arguments.length, op = new Array(pp), gp = 0; gp < pp; gp++) op[gp] = arguments[gp];
        let Tp = 1 == op.length && op[0] instanceof Zp.W ? op : 1 == op.length && Array.isArray(op[0]) ? op[0] : [this.state.update(...op)];
        this.dispatchTransactions(Tp, this)
      }
      update(pp) {
        if (0 != this.updateState) throw new Error("Calls to EditorView.update are not allowed while an update is in progress");
        let op, gp = !1,
          Tp = !1,
          zp = this.state;
        for (let Zp of pp) {
          if (Zp.startState != zp) throw new RangeError("Trying to update state with a transaction that doesn't start from the previous state.");
          zp = Zp.state
        }
        if (this.destroyed) return void(this.viewState.state = zp);
        let Op = this.hasFocus,
          Dp = 0,
          ap = null;
        pp.some((pp => pp.annotation(nZ))) ? (this.inputState.notifiedFocused = Op, Dp = 1) : Op != this.inputState.notifiedFocused && (this.inputState.notifiedFocused = Op, ap = XZ(zp, Op), ap || (Dp = 1));
        let Bp = this.observer.delayedAndroidKey,
          Ip = null;
        if (Bp ? (this.observer.clearDelayedAndroidKey(), Ip = this.observer.readChange(), (Ip && !this.state.doc.eq(zp.doc) || !this.state.selection.eq(zp.selection)) && (Ip = null)) : this.observer.clear(), zp.facet(Zp.q.phrases) != this.state.facet(Zp.q.phrases)) return this.setState(zp);
        op = jg.create(this, zp, pp), op.flags |= Dp;
        let lp = this.viewState.scrollTarget;
        try {
          this.updateState = 2;
          for (let op of pp) {
            if (lp && (lp = lp.map(op.changes)), op.scrollIntoView) {
              let {
                main: pp
              } = op.state.selection, {
                x: gp,
                y: Tp
              } = this.state.facet(JT.cursorScrollMargin);
              lp = new Qo(pp.empty ? pp : Zp.n.cursor(pp.head, pp.head > pp.anchor ? -1 : 1), "nearest", "nearest", Tp, gp)
            }
            for (let pp of op.effects) pp.is(Eo) && (lp = pp.value.clip(this.state))
          }
          this.viewState.update(op, lp), this.bidiCache = MT.update(this.bidiCache, op.changes), op.empty || (this.updatePlugins(op), this.inputState.update(op)), gp = this.docView.update(op), this.state.facet(lg) != this.styleModules && this.mountStyles(), Tp = this.updateAttrs(), this.showAnnouncements(pp), this.docView.updateSelection(gp, pp.some((pp => pp.isUserEvent("select.pointer"))))
        } finally {
          this.updateState = 0
        }
        if (op.startState.facet(qT) != op.state.facet(qT) && (this.viewState.mustMeasureContent = !0), (gp || Tp || lp || this.viewState.mustEnforceCursorAssoc || this.viewState.mustMeasureContent) && this.requestMeasure(), gp && this.docViewUpdate(), !op.empty)
          for (let Zp of this.state.facet(co)) try {
            Zp(op)
          } catch (bp) {
            to(this.state, bp, "update listener")
          }(ap || Ip) && Promise.resolve().then((() => {
            ap && this.state == ap.startState && this.dispatch(ap), Ip && !DZ(this, Ip) && Bp.force && zo(this.contentDOM, Bp.key, Bp.keyCode)
          }))
      }
      setState(pp) {
        if (0 != this.updateState) throw new Error("Calls to EditorView.setState are not allowed while an update is in progress");
        if (this.destroyed) return void(this.viewState.state = pp);
        this.updateState = 2;
        let op = this.hasFocus;
        try {
          for (let pp of this.plugins) pp.destroy(this);
          this.viewState = new OT(this, pp), this.plugins = pp.facet(Ko).map((pp => new pg(pp))), this.pluginMap.clear();
          for (let pp of this.plugins) pp.update(this);
          this.docView.destroy(), this.docView = new wg(this), this.inputState.ensureHandlers(this.plugins), this.mountStyles(), this.updateAttrs(), this.bidiCache = []
        } finally {
          this.updateState = 0
        }
        op && this.focus(), this.requestMeasure()
      }
      updatePlugins(pp) {
        let op = pp.startState.facet(Ko),
          gp = pp.state.facet(Ko);
        if (op != gp) {
          let Zp = [];
          for (let Tp of gp) {
            let gp = op.indexOf(Tp);
            if (gp < 0) Zp.push(new pg(Tp));
            else {
              let op = this.plugins[gp];
              op.mustUpdate = pp, Zp.push(op)
            }
          }
          for (let op of this.plugins) op.mustUpdate != pp && op.destroy(this);
          this.plugins = Zp, this.pluginMap.clear()
        } else
          for (let Zp of this.plugins) Zp.mustUpdate = pp;
        for (let Zp = 0; Zp < this.plugins.length; Zp++) this.plugins[Zp].update(this);
        op != gp && this.inputState.ensureHandlers(this.plugins)
      }
      docViewUpdate() {
        for (let op of this.plugins) {
          let gp = op.value;
          if (gp && gp.docViewUpdate) try {
            gp.docViewUpdate(this)
          } catch (pp) {
            to(this.state, pp, "doc view update listener")
          }
        }
      }
      measure() {
        let pp = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        if (this.destroyed) return;
        if (this.measureScheduled > -1 && this.win.cancelAnimationFrame(this.measureScheduled), this.observer.delayedAndroidKey) return this.measureScheduled = -1, void this.requestMeasure();
        this.measureScheduled = 0, pp && this.observer.forceFlush();
        let op = null,
          gp = this.viewState.scrollParent,
          Zp = this.viewState.getScrollOffset(),
          {
            scrollAnchorPos: Tp,
            scrollAnchorHeight: zp
          } = this.viewState;
        Math.abs(Zp - this.viewState.scrollOffset) > 1 && (zp = -1), this.viewState.scrollAnchorHeight = -1;
        try {
          for (let pp = 0;; pp++) {
            if (zp < 0)
              if (Oo(gp || this.win)) Tp = -1, zp = this.viewState.heightMap.height;
              else {
                let pp = this.viewState.scrollAnchorAt(Zp);
                Tp = pp.from, zp = pp.top
              } this.updateState = 1;
            let Dp = this.viewState.measure();
            if (!Dp && !this.measureRequests.length && null == this.viewState.scrollTarget) break;
            if (pp > 5) {
              console.warn(this.measureRequests.length ? "Measure loop restarted more than 5 times" : "Viewport failed to stabilize");
              break
            }
            let ap = [];
            4 & Dp || ([this.measureRequests, ap] = [ap, this.measureRequests]);
            let Bp = ap.map((pp => {
                try {
                  return pp.read(this)
                } catch (op) {
                  return to(this.state, op), kT
                }
              })),
              Ip = jg.create(this, this.state, []),
              lp = !1;
            Ip.flags |= Dp, op ? op.flags |= Dp : op = Ip, this.updateState = 2, Ip.empty || (this.updatePlugins(Ip), this.inputState.update(Ip), this.updateAttrs(), lp = this.docView.update(Ip), lp && this.docViewUpdate());
            for (let pp = 0; pp < ap.length; pp++)
              if (Bp[pp] != kT) try {
                let op = ap[pp];
                op.write && op.write(Bp[pp], this)
              } catch (Op) {
                to(this.state, Op)
              }
            if (lp && this.docView.updateSelection(!0), !Ip.viewportChanged && 0 == this.measureRequests.length) {
              if (this.viewState.editorHeight) {
                if (this.viewState.scrollTarget) {
                  this.docView.scrollIntoView(this.viewState.scrollTarget), this.viewState.scrollTarget = null, zp = -1;
                  continue
                } {
                  let pp = ((Tp < 0 ? this.viewState.heightMap.height : this.viewState.lineBlockAt(Tp).top) - zp) / this.scaleY;
                  if ((pp > 1 || pp < -1) && (gp == this.scrollDOM || this.hasFocus || Math.max(this.inputState.lastWheelEvent, this.inputState.lastTouchTime) > Date.now() - 100)) {
                    Zp += pp, gp ? gp.scrollTop += pp : this.win.scrollBy(0, pp), zp = -1;
                    continue
                  }
                }
              }
              break
            }
          }
        } finally {
          this.updateState = 0, this.measureScheduled = -1
        }
        if (op && !op.empty)
          for (let Dp of this.state.facet(co)) Dp(op)
      }
      get themeClasses() {
        return iT + " " + (this.state.facet(CT) ? rT : UT) + " " + this.state.facet(qT)
      }
      updateAttrs() {
        let pp = nT(this, og, {
            class: "cm-editor" + (this.hasFocus ? " cm-focused " : " ") + this.themeClasses
          }),
          op = {
            spellcheck: "false",
            autocorrect: "off",
            autocapitalize: "off",
            writingsuggestions: "false",
            translate: "no",
            contenteditable: this.state.facet(eo) ? "true" : "false",
            class: "cm-content",
            style: `${Rp.tabSize}: ${this.state.tabSize}`,
            role: "textbox",
            "aria-multiline": "true"
          };
        this.state.readOnly && (op["aria-readonly"] = "true"), nT(this, gg, op);
        let gp = this.observer.ignore((() => {
          let gp = sp(this.contentDOM, this.contentAttrs, op),
            Zp = sp(this.dom, this.editorAttrs, pp);
          return gp || Zp
        }));
        return this.editorAttrs = pp, this.contentAttrs = op, gp
      }
      showAnnouncements(pp) {
        let op = !0;
        for (let gp of pp)
          for (let pp of gp.effects)
            if (pp.is(JT.announce)) {
              op && (this.announceDOM.textContent = ""), op = !1, this.announceDOM.appendChild(document.createElement("div")).textContent = pp.value
            }
      }
      mountStyles() {
        this.styleModules = this.state.facet(lg);
        let pp = this.state.facet(JT.cspNonce);
        Tp.d.mount(this.root, this.styleModules.concat(vT).reverse(), pp ? {
          nonce: pp
        } : void 0)
      }
      readMeasured() {
        if (2 == this.updateState) throw new Error("Reading the editor layout isn't allowed during an update");
        0 == this.updateState && this.measureScheduled > -1 && this.measure(!1)
      }
      requestMeasure(pp) {
        if (this.measureScheduled < 0 && (this.measureScheduled = this.win.requestAnimationFrame((() => this.measure()))), pp) {
          if (this.measureRequests.indexOf(pp) > -1) return;
          if (null != pp.key)
            for (let op = 0; op < this.measureRequests.length; op++)
              if (this.measureRequests[op].key === pp.key) return void(this.measureRequests[op] = pp);
          this.measureRequests.push(pp)
        }
      }
      plugin(pp) {
        let op = this.pluginMap.get(pp);
        return (void 0 === op || op && op.plugin != pp) && this.pluginMap.set(pp, op = this.plugins.find((op => op.plugin == pp)) || null), op && op.update(this).value
      }
      get documentTop() {
        return this.contentDOM.getBoundingClientRect().top + this.viewState.paddingTop
      }
      get documentPadding() {
        return {
          top: this.viewState.paddingTop,
          bottom: this.viewState.paddingBottom
        }
      }
      get scaleX() {
        return this.viewState.scaleX
      }
      get scaleY() {
        return this.viewState.scaleY
      }
      elementAtHeight(pp) {
        return this.readMeasured(), this.viewState.elementAtHeight(pp)
      }
      lineBlockAtHeight(pp) {
        return this.readMeasured(), this.viewState.lineBlockAtHeight(pp)
      }
      get viewportLineBlocks() {
        return this.viewState.viewportLines
      }
      lineBlockAt(pp) {
        return this.viewState.lineBlockAt(pp)
      }
      get contentHeight() {
        return this.viewState.contentHeight
      }
      moveByChar(pp, op, gp) {
        return eg(this, pp, Eg(this, pp, op, gp))
      }
      moveByGroup(pp, op) {
        return eg(this, pp, Eg(this, pp, op, (op => function(pp, op, gp) {
          let Tp = pp.state.charCategorizer(op),
            zp = Tp(gp);
          return pp => {
            let op = Tp(pp);
            return zp == Zp.k.Space && (zp = op), zp == op
          }
        }(this, pp.head, op))))
      }
      visualLineSide(pp, op) {
        let gp = this.bidiSpans(pp),
          Tp = this.textDirectionAt(pp.from),
          zp = gp[op ? gp.length - 1 : 0];
        return Zp.n.cursor(zp.side(op, Tp) + pp.from, zp.forward(!op, Tp) ? 1 : -1)
      }
      moveToLineBoundary(pp, op) {
        return function(pp, op, gp, Tp) {
          let zp = Qg(pp, op.head, op.assoc || -1),
            Op = Tp && zp.type == kp.Text && (pp.lineWrapping || zp.widgetLineBreaks) ? pp.coordsAtPos(op.assoc < 0 && op.head > zp.from ? op.head - 1 : op.head) : null;
          if (Op) {
            let op = pp.dom.getBoundingClientRect(),
              Tp = pp.textDirectionAt(zp.from),
              Dp = pp.posAtCoords({
                x: gp == (Tp == Io.LTR) ? op.right - 1 : op.left + 1,
                y: (Op.top + Op.bottom) / 2
              });
            if (null != Dp) return Zp.n.cursor(Dp, gp ? -1 : 1)
          }
          return Zp.n.cursor(gp ? zp.to : zp.from, gp ? -1 : 1)
        }(this, pp, op, !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2])
      }
      moveVertically(pp, op, gp) {
        return eg(this, pp, function(pp, op, gp, Tp) {
          let zp = op.head,
            Op = gp ? 1 : -1;
          if (zp == (gp ? pp.state.doc.length : 0)) return Zp.n.cursor(zp, op.assoc);
          let Dp, ap = op.goalColumn,
            Bp = pp.contentDOM.getBoundingClientRect(),
            Ip = pp.coordsAtPos(zp, op.assoc || ((op.empty ? gp : op.head == op.from) ? 1 : -1)),
            lp = pp.documentTop;
          if (Ip) null == ap && (ap = Ip.left - Bp.left), Dp = Op < 0 ? Ip.top : Ip.bottom;
          else {
            let op = pp.viewState.lineBlockAt(zp);
            null == ap && (ap = Math.min(Bp.right - Bp.left, pp.defaultCharacterWidth * (zp - op.from))), Dp = (Op < 0 ? op.top : op.bottom) + lp
          }
          let bp = Bp.left + ap,
            jp = pp.viewState.heightOracle.textHeight >> 1,
            qp = null !== Tp && void 0 !== Tp ? Tp : jp;
          for (let Cp = 0;; Cp += jp) {
            let op = Dp + (qp + Cp) * Op,
              Tp = Kg(pp, {
                x: bp,
                y: op
              }, !1, Op);
            if (gp ? op > Bp.bottom : op < Bp.top) return Zp.n.cursor(Tp.pos, Tp.assoc);
            let zp = pp.coordsAtPos(Tp.pos, Tp.assoc),
              Ip = zp ? (zp.top + zp.bottom) / 2 : 0;
            if (!zp || (gp ? Ip > Dp : Ip < Dp)) return Zp.n.cursor(Tp.pos, Tp.assoc, void 0, ap)
          }
        }(this, pp, op, gp))
      }
      domAtPos(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return this.docView.domAtPos(pp, op)
      }
      posAtDOM(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.docView.posFromDOM(pp, op)
      }
      posAtCoords(pp) {
        let op = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this.readMeasured();
        let gp = Kg(this, pp, op);
        return gp && gp.pos
      }
      posAndSideAtCoords(pp) {
        let op = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        return this.readMeasured(), Kg(this, pp, op)
      }
      coordsAtPos(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.readMeasured();
        let gp = this.docView.coordsAt(pp, op);
        if (!gp || gp.left == gp.right) return gp;
        let Zp = this.state.doc.lineAt(pp),
          Tp = this.bidiSpans(Zp);
        return ep(gp, Tp[So.find(Tp, pp - Zp.from, -1, op)].dir == Io.LTR == op > 0)
      }
      coordsForChar(pp) {
        return this.readMeasured(), this.docView.coordsForChar(pp)
      }
      get defaultCharacterWidth() {
        return this.viewState.heightOracle.charWidth
      }
      get defaultLineHeight() {
        return this.viewState.heightOracle.lineHeight
      }
      get textDirection() {
        return this.viewState.defaultTextDirection
      }
      textDirectionAt(pp) {
        return !this.state.facet(uo) || pp < this.viewport.from || pp > this.viewport.to ? this.textDirection : (this.readMeasured(), this.docView.textDirectionAt(pp))
      }
      get lineWrapping() {
        return this.viewState.heightOracle.lineWrapping
      }
      bidiSpans(pp) {
        if (pp.length > LT) return Jo(pp.length);
        let op, gp = this.textDirectionAt(pp.from);
        for (let Tp of this.bidiCache)
          if (Tp.from == pp.from && Tp.dir == gp && (Tp.fresh || Ro(Tp.isolates, op = ag(this, pp)))) return Tp.order;
        op || (op = ag(this, pp));
        let Zp = so(pp.text, gp, op);
        return this.bidiCache.push(new MT(pp.from, pp.to, gp, op, !0, Zp)), Zp
      }
      get hasFocus() {
        var pp;
        return (this.dom.ownerDocument.hasFocus() || Rp.safari && (null === (pp = this.inputState) || void 0 === pp ? void 0 : pp.lastContextMenu) > Date.now() - 3e4) && this.root.activeElement == this.contentDOM
      }
      focus() {
        this.observer.ignore((() => {
          Zo(this.contentDOM), this.docView.updateSelection()
        }))
      }
      setRoot(pp) {
        this._root != pp && (this._root = pp, this.observer.setWindow((9 == pp.nodeType ? pp : pp.ownerDocument).defaultView || window), this.mountStyles())
      }
      destroy() {
        this.root.activeElement == this.contentDOM && this.contentDOM.blur();
        for (let pp of this.plugins) pp.destroy(this);
        this.plugins = [], this.inputState.destroy(), this.docView.destroy(), this.dom.remove(), this.observer.destroy(), this.measureScheduled > -1 && this.win.cancelAnimationFrame(this.measureScheduled), this.destroyed = !0
      }
      static scrollIntoView(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        var gp, Tp, zp, Op;
        return Eo.of(new Qo("number" == typeof pp ? Zp.n.cursor(pp) : pp, null !== (gp = op.y) && void 0 !== gp ? gp : "nearest", null !== (Tp = op.x) && void 0 !== Tp ? Tp : "nearest", null !== (zp = op.yMargin) && void 0 !== zp ? zp : 5, null !== (Op = op.xMargin) && void 0 !== Op ? Op : 5))
      }
      scrollSnapshot() {
        let {
          scrollTop: pp,
          scrollLeft: op
        } = this.scrollDOM, gp = this.viewState.scrollAnchorAt(pp);
        return Eo.of(new Qo(Zp.n.cursor(gp.from), "start", "start", gp.top - pp, op, !0))
      }
      setTabFocusMode(pp) {
        null == pp ? this.inputState.tabFocusMode = this.inputState.tabFocusMode < 0 ? 0 : -1 : "boolean" == typeof pp ? this.inputState.tabFocusMode = pp ? 0 : -1 : 0 != this.inputState.tabFocusMode && (this.inputState.tabFocusMode = Date.now() + pp)
      }
      static domEventHandlers(pp) {
        return No.define((() => ({})), {
          eventHandlers: pp
        })
      }
      static domEventObservers(pp) {
        return No.define((() => ({})), {
          eventObservers: pp
        })
      }
      static theme(pp, op) {
        let gp = Tp.d.newName(),
          Zp = [qT.of(gp), lg.of(VT(`.${gp}`, pp))];
        return op && op.dark && Zp.push(CT.of(!0)), Zp
      }
      static baseTheme(pp) {
        return Zp.z.lowest(lg.of(VT("." + iT, pp, dT)))
      }
      static findFromDOM(pp) {
        var op;
        let gp = pp.querySelector(".cm-content"),
          Zp = gp && Cg.get(gp) || Cg.get(pp);
        return (null === (op = null === Zp || void 0 === Zp ? void 0 : Zp.root) || void 0 === op ? void 0 : op.view) || null
      }
    }
    JT.styleModule = lg, JT.inputHandler = Go, JT.clipboardInputFilter = Po, JT.clipboardOutputFilter = Ho, JT.scrollHandler = xo, JT.focusChangeEffect = wo, JT.perLineTextDirection = uo, JT.exceptionSink = Wo, JT.updateListener = co, JT.editable = eo, JT.mouseSelectionStyle = mo, JT.dragMovesSelection = Xo, JT.clickAddsSelectionRange = no, JT.wZ = Zg, JT.blockWrappers = Tg, JT.outerDecorations = zg, JT.atomicRanges = Og, JT.bidiIsolatedRanges = Dg, JT.cursorScrollMargin = Zp.t.define({
      combine: pp => {
        let op = 5,
          gp = 5;
        for (let Zp of pp) "number" == typeof Zp ? op = gp = Zp : ({
          x: op,
          y: gp
        } = Zp);
        return {
          x: op,
          y: gp
        }
      }
    }), JT.scrollMargins = Bg, JT.darkTheme = CT, JT.cspNonce = Zp.t.define({
      combine: pp => pp.length ? pp[0] : ""
    }), JT.contentAttributes = gg, JT.editorAttributes = og, JT.lineWrapping = JT.contentAttributes.of({
      class: "cm-lineWrapping"
    }), JT.announce = Zp.O.define();
    const LT = 4096,
      kT = {};
    class MT {
      constructor(pp, op, gp, Zp, Tp, zp) {
        this.from = pp, this.to = op, this.dir = gp, this.isolates = Zp, this.fresh = Tp, this.order = zp
      }
      static update(pp, op) {
        if (op.empty && !pp.some((pp => pp.fresh))) return pp;
        let gp = [],
          Zp = pp.length ? pp[pp.length - 1].dir : Io.LTR;
        for (let Tp = Math.max(0, pp.length - 10); Tp < pp.length; Tp++) {
          let zp = pp[Tp];
          zp.dir != Zp || op.touchesRange(zp.from, zp.to) || gp.push(new MT(op.mapPos(zp.from, 1), op.mapPos(zp.to, -1), zp.dir, zp.isolates, !1, zp.order))
        }
        return gp
      }
    }

    function nT(pp, op, gp) {
      for (let Zp = pp.state.facet(op), Tp = Zp.length - 1; Tp >= 0; Tp--) {
        let op = Zp[Tp],
          zp = "function" == typeof op ? op(pp) : op;
        zp && Fp(zp, gp)
      }
      return gp
    }
    const XT = Rp.mac ? "mac" : Rp.windows ? "win" : Rp.linux ? "linux" : "key";

    function mT(pp, op, gp) {
      return op.altKey && (pp = "Alt-" + pp), op.ctrlKey && (pp = "Ctrl-" + pp), op.metaKey && (pp = "Meta-" + pp), !1 !== gp && op.shiftKey && (pp = "Shift-" + pp), pp
    }
    const WT = Zp.z.default(JT.domEventHandlers({
        keydown: (pp, op) => xT(wT(op.state), pp, op, "editor")
      })),
      cT = Zp.t.define({
        enables: WT
      }),
      GT = new WeakMap;

    function wT(pp) {
      let op = pp.facet(cT),
        gp = GT.get(op);
      return gp || GT.set(op, gp = function(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : XT,
          gp = Object.create(null),
          Zp = Object.create(null),
          Tp = (pp, op) => {
            let gp = Zp[pp];
            if (null == gp) Zp[pp] = op;
            else if (gp != op) throw new Error("Key binding " + pp + " is used both as a regular binding and as a multi-stroke prefix")
          },
          zp = (pp, Zp, zp, Op, Dp) => {
            var ap, Bp;
            let Ip = gp[pp] || (gp[pp] = Object.create(null)),
              lp = Zp.split(/ (?!$)/).map((pp => function(pp, op) {
                const gp = pp.split(/-(?!$)/);
                let Zp, Tp, zp, Op, Dp = gp[gp.length - 1];
                "Space" == Dp && (Dp = " ");
                for (let ap = 0; ap < gp.length - 1; ++ap) {
                  const pp = gp[ap];
                  if (/^(cmd|meta|m)$/i.test(pp)) Op = !0;
                  else if (/^a(lt)?$/i.test(pp)) Zp = !0;
                  else if (/^(c|ctrl|control)$/i.test(pp)) Tp = !0;
                  else if (/^s(hift)?$/i.test(pp)) zp = !0;
                  else {
                    if (!/^mod$/i.test(pp)) throw new Error("Unrecognized modifier name: " + pp);
                    "mac" == op ? Op = !0 : Tp = !0
                  }
                }
                return Zp && (Dp = "Alt-" + Dp), Tp && (Dp = "Ctrl-" + Dp), Op && (Dp = "Meta-" + Dp), zp && (Dp = "Shift-" + Dp), Dp
              }(pp, op)));
            for (let op = 1; op < lp.length; op++) {
              let gp = lp.slice(0, op).join(" ");
              Tp(gp, !0), Ip[gp] || (Ip[gp] = {
                preventDefault: !0,
                stopPropagation: !1,
                run: [op => {
                  let Zp = HT = {
                    view: op,
                    prefix: gp,
                    scope: pp
                  };
                  return setTimeout((() => {
                    HT == Zp && (HT = null)
                  }), uT), !0
                }]
              })
            }
            let bp = lp.join(" ");
            Tp(bp, !1);
            let jp = Ip[bp] || (Ip[bp] = {
              preventDefault: !1,
              stopPropagation: !1,
              run: (null === (Bp = null === (ap = Ip._any) || void 0 === ap ? void 0 : ap.run) || void 0 === Bp ? void 0 : Bp.slice()) || []
            });
            zp && jp.run.push(zp), Op && (jp.preventDefault = !0), Dp && (jp.stopPropagation = !0)
          };
        for (let Op of pp) {
          let pp = Op.scope ? Op.scope.split(" ") : ["editor"];
          if (Op.any)
            for (let op of pp) {
              let pp = gp[op] || (gp[op] = Object.create(null));
              pp._any || (pp._any = {
                preventDefault: !1,
                stopPropagation: !1,
                run: []
              });
              let {
                any: Zp
              } = Op;
              for (let op in pp) pp[op].run.push((pp => Zp(pp, YT)))
            }
          let Zp = Op[op] || Op.key;
          if (Zp)
            for (let op of pp) zp(op, Zp, Op.run, Op.preventDefault, Op.stopPropagation), Op.shift && zp(op, "Shift-" + Zp, Op.shift, Op.preventDefault, Op.stopPropagation)
        }
        return gp
      }(op.reduce(((pp, op) => pp.concat(op)), []))), gp
    }

    function PT(pp, op, gp) {
      return xT(wT(pp.state), op, pp, gp)
    }
    let HT = null;
    const uT = 4e3;
    let YT = null;

    function xT(pp, op, gp, Tp) {
      YT = op;
      let Bp = function(pp) {
          var op = !(Dp && pp.metaKey && pp.shiftKey && !pp.ctrlKey && !pp.altKey || ap && pp.shiftKey && pp.key && 1 == pp.key.length || "Unidentified" == pp.key) && pp.key || (pp.shiftKey ? Op : zp)[pp.keyCode] || pp.key || "Unidentified";
          return "Esc" == op && (op = "Escape"), "Del" == op && (op = "Delete"), "Left" == op && (op = "ArrowLeft"), "Up" == op && (op = "ArrowUp"), "Right" == op && (op = "ArrowRight"), "Down" == op && (op = "ArrowDown"), op
        }(op),
        Ip = (0, Zp._)(Bp, 0),
        lp = (0, Zp.cb)(Ip) == Bp.length && " " != Bp,
        bp = "",
        jp = !1,
        qp = !1,
        Cp = !1;
      HT && HT.view == gp && HT.scope == Tp && (bp = HT.prefix + " ", iZ.indexOf(op.keyCode) < 0 && (qp = !0, HT = null));
      let ip, Up, rp = new Set,
        dp = pp => {
          if (pp) {
            for (let op of pp.run)
              if (!rp.has(op) && (rp.add(op), op(gp))) return pp.stopPropagation && (Cp = !0), !0;
            pp.preventDefault && (pp.stopPropagation && (Cp = !0), qp = !0)
          }
          return !1
        },
        Vp = pp[Tp];
      return Vp && (dp(Vp[bp + mT(Bp, op, !lp)]) ? jp = !0 : !lp || !(op.altKey || op.metaKey || op.ctrlKey) || Rp.windows && op.ctrlKey && op.altKey || Rp.mac && op.altKey && !op.ctrlKey && !op.metaKey || !(ip = zp[op.keyCode]) || ip == Bp ? lp && op.shiftKey && dp(Vp[bp + mT(Bp, op, !0)]) && (jp = !0) : (dp(Vp[bp + mT(ip, op, !0)]) || op.shiftKey && (Up = Op[op.keyCode]) != Bp && Up != ip && dp(Vp[bp + mT(Up, op, !1)])) && (jp = !0), !jp && dp(Vp._any) && (jp = !0)), qp && (jp = !0), jp && Cp && op.stopPropagation(), YT = null, jp
    }
    class QT {
      constructor(pp, op, gp, Zp, Tp) {
        this.className = pp, this.left = op, this.top = gp, this.width = Zp, this.height = Tp
      }
      draw() {
        let pp = document.createElement("div");
        return pp.className = this.className, this.adjust(pp), pp
      }
      update(pp, op) {
        return op.className == this.className && (this.adjust(pp), !0)
      }
      adjust(pp) {
        pp.style.left = this.left + "px", pp.style.top = this.top + "px", null != this.width && (pp.style.width = this.width + "px"), pp.style.height = this.height + "px"
      }
      eq(pp) {
        return this.left == pp.left && this.top == pp.top && this.width == pp.width && this.height == pp.height && this.className == pp.className
      }
      static forRange(pp, op, gp) {
        if (gp.empty) {
          let Zp = pp.coordsAtPos(gp.head, gp.assoc || 1);
          if (!Zp) return [];
          let Tp = ET(pp);
          return [new QT(op, Zp.left - Tp.left, Zp.top - Tp.top, null, Zp.bottom - Zp.top)]
        }
        return function(pp, op, gp) {
          if (gp.to <= pp.viewport.from || gp.from >= pp.viewport.to) return [];
          let Zp = Math.max(gp.from, pp.viewport.from),
            Tp = Math.min(gp.to, pp.viewport.to),
            zp = pp.textDirection == Io.LTR,
            Op = pp.contentDOM,
            Dp = Op.getBoundingClientRect(),
            ap = ET(pp),
            Bp = Op.querySelector(".cm-line"),
            Ip = Bp && window.getComputedStyle(Bp),
            lp = Dp.left + (Ip ? parseInt(Ip.paddingLeft) + Math.min(0, parseInt(Ip.textIndent)) : 0),
            bp = Dp.right - (Ip ? parseInt(Ip.paddingRight) : 0),
            jp = Qg(pp, Zp, 1),
            qp = Qg(pp, Tp, -1),
            Cp = jp.type == kp.Text ? jp : null,
            ip = qp.type == kp.Text ? qp : null;
          Cp && (pp.lineWrapping || jp.widgetLineBreaks) && (Cp = hT(pp, Zp, 1, Cp));
          ip && (pp.lineWrapping || qp.widgetLineBreaks) && (ip = hT(pp, Tp, -1, ip));
          if (Cp && ip && Cp.from == ip.from && Cp.to == ip.to) return rp(dp(gp.from, gp.to, Cp));
          {
            let op = Cp ? dp(gp.from, null, Cp) : Vp(jp, !1),
              Zp = ip ? dp(null, gp.to, ip) : Vp(qp, !0),
              Tp = [];
            return (Cp || jp).to < (ip || qp).from - (Cp && ip ? 1 : 0) || jp.widgetLineBreaks > 1 && op.bottom + pp.defaultLineHeight / 2 < Zp.top ? Tp.push(Up(lp, op.bottom, bp, Zp.top)) : op.bottom < Zp.top && pp.elementAtHeight((op.bottom + Zp.top) / 2).type == kp.Text && (op.bottom = Zp.top = (op.bottom + Zp.top) / 2), rp(op).concat(Tp).concat(rp(Zp))
          }

          function Up(pp, gp, Zp, Tp) {
            return new QT(op, pp - ap.left, gp - ap.top, Math.max(0, Zp - pp), Tp - gp)
          }

          function rp(pp) {
            let {
              top: op,
              bottom: gp,
              horizontal: Zp
            } = pp, Tp = [];
            for (let zp = 0; zp < Zp.length; zp += 2) Tp.push(Up(Zp[zp], op, Zp[zp + 1], gp));
            return Tp
          }

          function dp(op, gp, Zp) {
            let Tp = 1e9,
              Op = -1e9,
              Dp = [];

            function ap(op, gp, ap, Bp, Ip) {
              let jp = pp.coordsAtPos(op, op == Zp.to ? -2 : 2),
                qp = pp.coordsAtPos(ap, ap == Zp.from ? 2 : -2);
              jp && qp && (Tp = Math.min(jp.top, qp.top, Tp), Op = Math.max(jp.bottom, qp.bottom, Op), Ip == Io.LTR ? Dp.push(zp && gp ? lp : jp.left, zp && Bp ? bp : qp.right) : Dp.push(!zp && Bp ? lp : qp.left, !zp && gp ? bp : jp.right))
            }
            let Bp = null !== op && void 0 !== op ? op : Zp.from,
              Ip = null !== gp && void 0 !== gp ? gp : Zp.to;
            for (let zp of pp.ITp)
              if (zp.to > Bp && zp.from < Ip)
                for (let Zp = Math.max(zp.from, Bp), Tp = Math.min(zp.to, Ip);;) {
                  let zp = pp.state.doc.lineAt(Zp);
                  for (let Op of pp.bidiSpans(zp)) {
                    let pp = Op.from + zp.from,
                      Dp = Op.to + zp.from;
                    if (pp >= Tp) break;
                    Dp > Zp && ap(Math.max(pp, Zp), null == op && pp <= Bp, Math.min(Dp, Tp), null == gp && Dp >= Ip, Op.dir)
                  }
                  if (Zp = zp.to + 1, Zp >= Tp) break
                }
            return 0 == Dp.length && ap(Bp, null == op, Ip, null == gp, pp.textDirection), {
              top: Tp,
              bottom: Op,
              horizontal: Dp
            }
          }

          function Vp(pp, op) {
            let gp = Dp.top + (op ? pp.top : pp.bottom);
            return {
              top: gp,
              bottom: gp,
              horizontal: []
            }
          }
        }(pp, op, gp)
      }
    }

    function ET(pp) {
      let op = pp.scrollDOM.getBoundingClientRect();
      return {
        left: (pp.textDirection == Io.LTR ? op.left : op.right - pp.scrollDOM.clientWidth * pp.scaleX) - pp.scrollDOM.scrollLeft * pp.scaleX,
        top: op.top - pp.scrollDOM.scrollTop * pp.scaleY
      }
    }

    function hT(pp, op, gp, Zp) {
      let Tp = pp.coordsAtPos(op, 2 * gp);
      if (!Tp) return Zp;
      let zp = pp.dom.getBoundingClientRect(),
        Op = (Tp.top + Tp.bottom) / 2,
        Dp = pp.posAtCoords({
          x: zp.left + 1,
          y: Op
        }),
        ap = pp.posAtCoords({
          x: zp.right - 1,
          y: Op
        });
      return null == Dp || null == ap ? Zp : {
        from: Math.max(Zp.from, Math.min(Dp, ap)),
        to: Math.min(Zp.to, Math.max(Dp, ap))
      }
    }
    class tT {
      constructor(pp, op) {
        this.view = pp, this.layer = op, this.drawn = [], this.scaleX = 1, this.scaleY = 1, this.measureReq = {
          read: this.measure.bind(this),
          write: this.draw.bind(this)
        }, this.dom = pp.scrollDOM.appendChild(document.createElement("div")), this.dom.classList.add("cm-layer"), op.above && this.dom.classList.add("cm-layer-above"), op.class && this.dom.classList.add(op.class), this.scale(), this.dom.setAttribute("aria-hidden", "true"), this.setOrder(pp.state), pp.requestMeasure(this.measureReq), op.mount && op.mount(this.dom, pp)
      }
      update(pp) {
        pp.startState.facet(eT) != pp.state.facet(eT) && this.setOrder(pp.state), (this.layer.update(pp, this.dom) || pp.geometryChanged) && (this.scale(), pp.view.requestMeasure(this.measureReq))
      }
      docViewUpdate(pp) {
        !1 !== this.layer.updateOnDocViewUpdate && pp.requestMeasure(this.measureReq)
      }
      setOrder(pp) {
        let op = 0,
          gp = pp.facet(eT);
        for (; op < gp.length && gp[op] != this.layer;) op++;
        this.dom.style.zIndex = String((this.layer.above ? 150 : -1) - op)
      }
      measure() {
        return this.layer.markers(this.view)
      }
      scale() {
        let {
          scaleX: pp,
          scaleY: op
        } = this.view;
        pp == this.scaleX && op == this.scaleY || (this.scaleX = pp, this.scaleY = op, this.dom.style.transform = `scale(${1/pp}, ${1/op})`)
      }
      draw(pp) {
        if (pp.length != this.drawn.length || pp.some(((pp, op) => {
            return gp = pp, Zp = this.drawn[op], !(gp.constructor == Zp.constructor && gp.eq(Zp));
            var gp, Zp
          }))) {
          let op = this.dom.firstChild,
            gp = 0;
          for (let Zp of pp) Zp.update && op && Zp.constructor && this.drawn[gp].constructor && Zp.update(op, this.drawn[gp]) ? (op = op.nextSibling, gp++) : this.dom.insertBefore(Zp.draw(), op);
          for (; op;) {
            let pp = op.nextSibling;
            op.remove(), op = pp
          }
          this.drawn = pp, Rp.webkit && (this.dom.style.display = this.dom.firstChild ? "" : "none")
        }
      }
      destroy() {
        this.layer.destroy && this.layer.destroy(this.dom, this.view), this.dom.remove()
      }
    }
    const eT = Zp.t.define();

    function fT(pp) {
      return [No.define((op => new tT(op, pp))), eT.of(pp)]
    }
    const KT = Zp.t.define({
      combine: pp => (0, Zp.gb)(pp, {
        cursorBlinkRate: 1200,
        drawRangeCursor: !0,
        iosSelectionHandles: !0
      }, {
        cursorBlinkRate: (pp, op) => Math.min(pp, op),
        drawRangeCursor: (pp, op) => pp || op
      })
    });

    function NT() {
      let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [KT.of(pp), oz, Zz, Tz, Yo.of(!0)]
    }

    function pz(pp) {
      return pp.startState.facet(KT) != pp.state.facet(KT)
    }
    const oz = fT({
      above: !0,
      markers(pp) {
        let {
          state: op
        } = pp, gp = op.facet(KT), Tp = [];
        for (let zp of op.selection.tl) {
          let Op = zp == op.selection.main;
          if (zp.empty || gp.drawRangeCursor && !(Op && Rp.ios && gp.iosSelectionHandles)) {
            let op = Op ? "cm-cursor cm-cursor-primary" : "cm-cursor cm-cursor-secondary",
              gp = zp.empty ? zp : Zp.n.cursor(zp.head, zp.assoc);
            for (let Zp of QT.forRange(pp, op, gp)) Tp.push(Zp)
          }
        }
        return Tp
      },
      update(pp, op) {
        pp.transactions.some((pp => pp.selection)) && (op.style.animationName = "cm-blink" == op.style.animationName ? "cm-blink2" : "cm-blink");
        let gp = pz(pp);
        return gp && gz(pp.state, op), pp.docChanged || pp.selectionSet || gp
      },
      mount(pp, op) {
        gz(op.state, pp)
      },
      class: "cm-cursorLayer"
    });

    function gz(pp, op) {
      op.style.animationDuration = pp.facet(KT).cursorBlinkRate + "ms"
    }
    const Zz = fT({
        above: !1,
        markers(pp) {
          let op = [],
            {
              main: gp,
              tl: Tp
            } = pp.state.selection;
          for (let Zp of Tp)
            if (!Zp.empty)
              for (let gp of QT.forRange(pp, "cm-selectionBackground", Zp)) op.push(gp);
          if (Rp.ios && !gp.empty && pp.state.facet(KT).iosSelectionHandles) {
            for (let Tp of QT.forRange(pp, "cm-selectionHandle cm-selectionHandle-start", Zp.n.cursor(gp.from, 1))) op.push(Tp);
            for (let Tp of QT.forRange(pp, "cm-selectionHandle cm-selectionHandle-end", Zp.n.cursor(gp.to, 1))) op.push(Tp)
          }
          return op
        },
        update: (pp, op) => pp.docChanged || pp.selectionSet || pp.viewportChanged || pz(pp),
        class: "cm-selectionLayer"
      }),
      Tz = Zp.z.highest(JT.theme({
        ".cm-line": {
          "& ::selection, &::selection": {
            backgroundColor: "transparent !important"
          },
          caretColor: "transparent !important"
        },
        ".cm-content": {
          caretColor: "transparent !important",
          "& :focus": {
            caretColor: "initial !important",
            "&::selection, & ::selection": {
              backgroundColor: "Highlight !important"
            }
          }
        }
      })),
      zz = Zp.O.define({
        map: (pp, op) => null == pp ? null : op.mapPos(pp)
      }),
      Oz = Zp.S.define({
        create: () => null,
        update: (pp, op) => (null != pp && (pp = op.changes.mapPos(pp)), op.effects.reduce(((pp, op) => op.is(zz) ? op.value : pp), pp))
      }),
      Dz = No.fromClass(class {
        constructor(pp) {
          this.view = pp, this.cursor = null, this.measureReq = {
            read: this.readPos.bind(this),
            write: this.drawCursor.bind(this)
          }
        }
        update(pp) {
          var op;
          let gp = pp.state.field(Oz);
          null == gp ? null != this.cursor && (null === (op = this.cursor) || void 0 === op || op.remove(), this.cursor = null) : (this.cursor || (this.cursor = this.view.scrollDOM.appendChild(document.createElement("div")), this.cursor.className = "cm-dropCursor"), (pp.startState.field(Oz) != gp || pp.docChanged || pp.geometryChanged) && this.view.requestMeasure(this.measureReq))
        }
        readPos() {
          let {
            view: pp
          } = this, op = pp.state.field(Oz), gp = null != op && pp.coordsAtPos(op);
          if (!gp) return null;
          let Zp = pp.scrollDOM.getBoundingClientRect();
          return {
            left: gp.left - Zp.left + pp.scrollDOM.scrollLeft * pp.scaleX,
            top: gp.top - Zp.top + pp.scrollDOM.scrollTop * pp.scaleY,
            height: gp.bottom - gp.top
          }
        }
        drawCursor(pp) {
          if (this.cursor) {
            let {
              scaleX: op,
              scaleY: gp
            } = this.view;
            pp ? (this.cursor.style.left = pp.left / op + "px", this.cursor.style.top = pp.top / gp + "px", this.cursor.style.height = pp.height / gp + "px") : this.cursor.style.left = "-100000px"
          }
        }
        destroy() {
          this.cursor && this.cursor.remove()
        }
        setDropPos(pp) {
          this.view.state.field(Oz) != pp && this.view.dispatch({
            effects: zz.of(pp)
          })
        }
      }, {
        eventObservers: {
          dragover(pp) {
            this.setDropPos(this.view.posAtCoords({
              x: pp.clientX,
              y: pp.clientY
            }))
          },
          dragleave(pp) {
            pp.target != this.view.contentDOM && this.view.contentDOM.contains(pp.relatedTarget) || this.setDropPos(null)
          },
          dragend() {
            this.setDropPos(null)
          },
          drop() {
            this.setDropPos(null)
          }
        }
      });

    function az() {
      return [Oz, Dz]
    }

    function Bz(pp, op, gp, Zp, Tp) {
      op.lastIndex = 0;
      for (let zp, Op = pp.iterRange(gp, Zp), Dp = gp; !Op.next().done; Dp += Op.value.length)
        if (!Op.lineBreak)
          for (; zp = op.exec(Op.value);) Tp(Dp + zp.index, zp)
    }
    class Iz {
      constructor(pp) {
        const {
          regexp: op,
          decoration: gp,
          decorate: Zp,
          boundary: Tp,
          maxLength: zp = 1e3
        } = pp;
        if (!op.global) throw new RangeError("The regular expression given to MatchDecorator should have its 'g' flag set");
        if (this.regexp = op, Zp) this.addMatch = (pp, op, gp, Tp) => Zp(Tp, gp, gp + pp[0].length, pp, op);
        else if ("function" == typeof gp) this.addMatch = (pp, op, Zp, Tp) => {
          let zp = gp(pp, op, Zp);
          zp && Tp(Zp, Zp + pp[0].length, zp)
        };
        else {
          if (!gp) throw new RangeError("Either 'decorate' or 'decoration' should be provided to MatchDecorator");
          this.addMatch = (pp, op, Zp, Tp) => Tp(Zp, Zp + pp[0].length, gp)
        }
        this.boundary = Tp, this.maxLength = zp
      }
      createDeco(pp) {
        let op = new Zp.C,
          gp = op.add.bind(op);
        for (let {
            from: Zp,
            to: Tp
          }
          of
          function(pp, op) {
            let gp = pp.ITp;
            if (1 == gp.length && gp[0].from == pp.viewport.from && gp[0].to == pp.viewport.to) return gp;
            let Zp = [];
            for (let {
                from: Tp,
                to: zp
              }
              of gp) Tp = Math.max(pp.state.doc.lineAt(Tp).from, Tp - op), zp = Math.min(pp.state.doc.lineAt(zp).to, zp + op), Zp.length && Zp[Zp.length - 1].to >= Tp ? Zp[Zp.length - 1].to = zp : Zp.push({
              from: Tp,
              to: zp
            });
            return Zp
          }(pp, this.maxLength)) Bz(pp.state.doc, this.regexp, Zp, Tp, ((op, Zp) => this.addMatch(Zp, pp, op, gp)));
        return op.finish()
      }
      updateDeco(pp, op) {
        let gp = 1e9,
          Zp = -1;
        return pp.docChanged && pp.changes.iterChanges(((op, Tp, zp, Op) => {
          Op >= pp.view.viewport.from && zp <= pp.view.viewport.to && (gp = Math.min(zp, gp), Zp = Math.max(Op, Zp))
        })), pp.viewportMoved || Zp - gp > 1e3 ? this.createDeco(pp.view) : Zp > -1 ? this.updateRange(pp.view, op.map(pp.changes), gp, Zp) : op
      }
      updateRange(pp, op, gp, Zp) {
        for (let Tp of pp.ITp) {
          let zp = Math.max(Tp.from, gp),
            Op = Math.min(Tp.to, Zp);
          if (Op >= zp) {
            let gp = pp.state.doc.lineAt(zp),
              Zp = gp.to < Op ? pp.state.doc.lineAt(Op) : gp,
              Dp = Math.max(Tp.from, gp.from),
              ap = Math.min(Tp.to, Zp.to);
            if (this.boundary) {
              for (; zp > gp.from; zp--)
                if (this.boundary.test(gp.text[zp - 1 - gp.from])) {
                  Dp = zp;
                  break
                } for (; Op < Zp.to; Op++)
                if (this.boundary.test(Zp.text[Op - Zp.from])) {
                  ap = Op;
                  break
                }
            }
            let Bp, Ip = [],
              lp = (pp, op, gp) => Ip.push(gp.range(pp, op));
            if (gp == Zp)
              for (this.regexp.lastIndex = Dp - gp.from;
                (Bp = this.regexp.exec(gp.text)) && Bp.index < ap - gp.from;) this.addMatch(Bp, pp, Bp.index + gp.from, lp);
            else Bz(pp.state.doc, this.regexp, Dp, ap, ((op, gp) => this.addMatch(gp, pp, op, lp)));
            op = op.update({
              filterFrom: Dp,
              filterTo: ap,
              filter: (pp, op) => pp < Dp || op > ap,
              add: Ip
            })
          }
        }
        return op
      }
    }
    const lz = null != /x/.unicode ? "gu" : "g",
      bz = new RegExp("[\0-\b\n-\x1f\x7f-\x9f\xad\u061c\u200b\u200e\u200f\u2028\u2029\u202d\u202e\u2066\u2067\u2069\ufeff\ufff9-\ufffc]", lz),
      jz = {
        0: "null",
        7: "bell",
        8: "backspace",
        10: "newline",
        11: "vertical tab",
        13: "carriage return",
        27: "escape",
        8203: "zero width space",
        8204: "zero width non-joiner",
        8205: "zero width joiner",
        8206: "left-to-right mark",
        8207: "right-to-left mark",
        8232: "line separator",
        8237: "left-to-right override",
        8238: "right-to-left override",
        8294: "left-to-right isolate",
        8295: "right-to-left isolate",
        8297: "pop directional isolate",
        8233: "paragraph separator",
        65279: "zero width no-break space",
        65532: "object replacement"
      };
    let qz = null;
    const Cz = Zp.t.define({
      combine(pp) {
        let op = (0, Zp.gb)(pp, {
          render: null,
          specialChars: bz,
          addSpecialChars: null
        });
        return (op.replaceTabs = ! function() {
          var pp;
          if (null == qz && "undefined" != typeof document && document.body) {
            let op = document.body.style;
            qz = null != (null !== (pp = op.tabSize) && void 0 !== pp ? pp : op.MozTabSize)
          }
          return qz || !1
        }()) && (op.specialChars = new RegExp("\t|" + op.specialChars.source, lz)), op.addSpecialChars && (op.specialChars = new RegExp(op.specialChars.source + "|" + op.addSpecialChars.source, lz)), op
      }
    });

    function iz() {
      let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [Cz.of(pp), Uz || (Uz = No.fromClass(class {
        constructor(pp) {
          this.view = pp, this.wZ = Mp.none, this.decorationCache = Object.create(null), this.decorator = this.makeDecorator(pp.state.facet(Cz)), this.wZ = this.decorator.createDeco(pp)
        }
        makeDecorator(pp) {
          return new Iz({
            regexp: pp.specialChars,
            decoration: (op, gp, Tp) => {
              let {
                doc: zp
              } = gp.state, Op = (0, Zp._)(op[0], 0);
              if (9 == Op) {
                let pp = zp.lineAt(Tp),
                  op = gp.state.tabSize,
                  Op = (0, Zp.ib)(pp.text, op, Tp - pp.from);
                return Mp.replace({
                  widget: new dz((op - Op % op) * this.view.defaultCharacterWidth / this.view.scaleX)
                })
              }
              return this.decorationCache[Op] || (this.decorationCache[Op] = Mp.replace({
                widget: new rz(pp, Op)
              }))
            },
            boundary: pp.replaceTabs ? void 0 : /[^]/
          })
        }
        update(pp) {
          let op = pp.state.facet(Cz);
          pp.startState.facet(Cz) != op ? (this.decorator = this.makeDecorator(op), this.wZ = this.decorator.createDeco(pp.view)) : this.wZ = this.decorator.updateDeco(pp, this.wZ)
        }
      }, {
        wZ: pp => pp.wZ
      }))]
    }
    let Uz = null;
    class rz extends Lp {
      constructor(pp, op) {
        super(), this.options = pp, this.code = op
      }
      eq(pp) {
        return pp.code == this.code
      }
      toDOM(pp) {
        let op = function(pp) {
            return pp >= 32 ? "\u2022" : 10 == pp ? "\u2424" : String.fromCharCode(9216 + pp)
          }(this.code),
          gp = pp.state.phrase("Control character") + " " + (jz[this.code] || "0x" + this.code.toString(16)),
          Zp = this.options.render && this.options.render(this.code, gp, op);
        if (Zp) return Zp;
        let Tp = document.createElement("span");
        return Tp.textContent = op, Tp.title = gp, Tp.setAttribute("aria-label", gp), Tp.className = "cm-specialChar", Tp
      }
      ignoreEvent() {
        return !1
      }
    }
    class dz extends Lp {
      constructor(pp) {
        super(), this.width = pp
      }
      eq(pp) {
        return pp.width == this.width
      }
      toDOM() {
        let pp = document.createElement("span");
        return pp.textContent = "\t", pp.className = "cm-tab", pp.style.width = this.width + "px", pp
      }
      ignoreEvent() {
        return !1
      }
    }

    function Vz() {
      return Sz
    }
    const vz = Mp.line({
        class: "cm-activeLine"
      }),
      Sz = No.fromClass(class {
        constructor(pp) {
          this.wZ = this.getDeco(pp)
        }
        update(pp) {
          (pp.docChanged || pp.selectionSet) && (this.wZ = this.getDeco(pp.view))
        }
        getDeco(pp) {
          let op = -1,
            gp = [];
          for (let Zp of pp.state.selection.tl) {
            let Tp = pp.lineBlockAt(Zp.head);
            Tp.from > op && (gp.push(vz.range(Tp.from)), op = Tp.from)
          }
          return Mp.set(gp)
        }
      }, {
        wZ: pp => pp.wZ
      });
    class Rz extends Lp {
      constructor(pp) {
        super(), this.content = pp
      }
      toDOM(pp) {
        let op = document.createElement("span");
        return op.className = "cm-placeholder", op.style.pointerEvents = "none", op.appendChild("string" == typeof this.content ? document.createTextNode(this.content) : "function" == typeof this.content ? this.content(pp) : this.content.cloneNode(!0)), op.setAttribute("aria-hidden", "true"), op
      }
      coordsAt(pp) {
        let op = pp.firstChild ? Yp(pp.firstChild) : [];
        if (!op.length) return null;
        let gp = window.getComputedStyle(pp.parentNode),
          Zp = ep(op[0], "rtl" != gp.direction),
          Tp = parseInt(gp.lineHeight);
        return Zp.bottom - Zp.top > 1.5 * Tp ? {
          left: Zp.left,
          right: Zp.right,
          top: Zp.top,
          bottom: Zp.top + Tp
        } : Zp
      }
      ignoreEvent() {
        return !1
      }
    }

    function Fz(pp) {
      let op = No.fromClass(class {
        constructor(op) {
          this.view = op, this.placeholder = pp ? Mp.set([Mp.widget({
            widget: new Rz(pp),
            side: 1
          }).range(0)]) : Mp.none
        }
        get wZ() {
          return this.view.state.doc.length ? Mp.none : this.placeholder
        }
      }, {
        wZ: pp => pp.wZ
      });
      return "string" == typeof pp ? [op, JT.contentAttributes.of({
        "aria-placeholder": pp
      })] : op
    }
    const Az = 2e3;

    function yz(pp, op) {
      let gp = pp.posAtCoords({
          x: op.clientX,
          y: op.clientY
        }, !1),
        Tp = pp.state.doc.lineAt(gp),
        zp = gp - Tp.from,
        Op = zp > Az ? -1 : zp == Tp.length ? function(pp, op) {
          let gp = pp.coordsAtPos(pp.viewport.from);
          return gp ? Math.round(Math.abs((gp.left - op) / pp.defaultCharacterWidth)) : -1
        }(pp, op.clientX) : (0, Zp.ib)(Tp.text, pp.state.tabSize, gp - Tp.from);
      return {
        line: Tp.number,
        col: Op,
        off: zp
      }
    }

    function sz(pp, op) {
      let gp = yz(pp, op),
        Tp = pp.state.selection;
      return gp ? {
        update(pp) {
          if (pp.docChanged) {
            let op = pp.changes.mapPos(pp.startState.doc.line(gp.line).from),
              Zp = pp.state.doc.lineAt(op);
            gp = {
              line: Zp.number,
              col: gp.col,
              off: Math.min(gp.off, Zp.length)
            }, Tp = Tp.map(pp.changes)
          }
        },
        get(op, zp, Op) {
          let Dp = yz(pp, op);
          if (!Dp) return Tp;
          let ap = function(pp, op, gp) {
            let Tp = Math.min(op.line, gp.line),
              zp = Math.max(op.line, gp.line),
              Op = [];
            if (op.off > Az || gp.off > Az || op.col < 0 || gp.col < 0) {
              let Dp = Math.min(op.off, gp.off),
                ap = Math.max(op.off, gp.off);
              for (let op = Tp; op <= zp; op++) {
                let gp = pp.doc.line(op);
                gp.length <= ap && Op.push(Zp.n.range(gp.from + Dp, gp.to + ap))
              }
            } else {
              let Dp = Math.min(op.col, gp.col),
                ap = Math.max(op.col, gp.col);
              for (let op = Tp; op <= zp; op++) {
                let gp = pp.doc.line(op),
                  Tp = (0, Zp.ob)(gp.text, Dp, pp.tabSize, !0);
                if (Tp < 0) Op.push(Zp.n.cursor(gp.to));
                else {
                  let op = (0, Zp.ob)(gp.text, ap, pp.tabSize);
                  Op.push(Zp.n.range(gp.from + Tp, gp.from + op))
                }
              }
            }
            return Op
          }(pp.state, gp, Dp);
          return ap.length ? Op ? Zp.n.create(ap.concat(Tp.tl)) : Zp.n.create(ap) : Tp
        }
      } : null
    }

    function Jz(pp) {
      let op = (null === pp || void 0 === pp ? void 0 : pp.eventFilter) || (pp => pp.altKey && 0 == pp.button);
      return JT.mouseSelectionStyle.of(((pp, gp) => op(gp) ? sz(pp, gp) : null))
    }
    const Lz = {
        Alt: [18, pp => !!pp.altKey],
        Control: [17, pp => !!pp.ctrlKey],
        Shift: [16, pp => !!pp.shiftKey],
        Meta: [91, pp => !!pp.metaKey]
      },
      kz = {
        style: "cursor: crosshair"
      };

    function Mz() {
      let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        [op, gp] = Lz[pp.key || "Alt"],
        Zp = No.fromClass(class {
          constructor(pp) {
            this.view = pp, this.isDown = !1
          }
          set(pp) {
            this.isDown != pp && (this.isDown = pp, this.view.update([]))
          }
        }, {
          eventObservers: {
            keydown(pp) {
              this.set(pp.keyCode == op || gp(pp))
            },
            keyup(pp) {
              pp.keyCode != op && gp(pp) || this.set(!1)
            },
            mousemove(pp) {
              this.set(gp(pp))
            }
          }
        });
      return [Zp, JT.contentAttributes.of((pp => {
        var op;
        return (null === (op = pp.plugin(Zp)) || void 0 === op ? void 0 : op.isDown) ? kz : null
      }))]
    }
    const nz = "-10000px";
    class Xz {
      constructor(pp, op, gp, Zp) {
        this.facet = op, this.createTooltipView = gp, this.removeTooltipView = Zp, this.input = pp.state.facet(op), this.tooltips = this.input.filter((pp => pp));
        let Tp = null;
        this.tooltipViews = this.tooltips.map((pp => Tp = gp(pp, Tp)))
      }
      update(pp, op) {
        var gp;
        let Zp = pp.state.facet(this.facet),
          Tp = Zp.filter((pp => pp));
        if (Zp === this.input) {
          for (let op of this.tooltipViews) op.update && op.update(pp);
          return !1
        }
        let zp = [],
          Op = op ? [] : null;
        for (let Dp = 0; Dp < Tp.length; Dp++) {
          let gp = Tp[Dp],
            Zp = -1;
          if (gp) {
            for (let pp = 0; pp < this.tooltips.length; pp++) {
              let op = this.tooltips[pp];
              op && op.create == gp.create && (Zp = pp)
            }
            if (Zp < 0) zp[Dp] = this.createTooltipView(gp, Dp ? zp[Dp - 1] : null), Op && (Op[Dp] = !!gp.above);
            else {
              let gp = zp[Dp] = this.tooltipViews[Zp];
              Op && (Op[Dp] = op[Zp]), gp.update && gp.update(pp)
            }
          }
        }
        for (let Dp of this.tooltipViews) zp.indexOf(Dp) < 0 && (this.removeTooltipView(Dp), null === (gp = Dp.destroy) || void 0 === gp || gp.call(Dp));
        return op && (Op.forEach(((pp, gp) => op[gp] = pp)), op.length = Op.length), this.input = Zp, this.tooltips = Tp, this.tooltipViews = zp, !0
      }
    }

    function mz(pp) {
      let op = pp.dom.ownerDocument.documentElement;
      return {
        top: 0,
        left: 0,
        bottom: op.clientHeight,
        right: op.clientWidth
      }
    }
    const Wz = Zp.t.define({
        combine: pp => {
          var op, gp, Zp;
          return {
            position: Rp.ios ? "absolute" : (null === (op = pp.find((pp => pp.position))) || void 0 === op ? void 0 : op.position) || "fixed",
            parent: (null === (gp = pp.find((pp => pp.parent))) || void 0 === gp ? void 0 : gp.parent) || null,
            tooltipSpace: (null === (Zp = pp.find((pp => pp.tooltipSpace))) || void 0 === Zp ? void 0 : Zp.tooltipSpace) || mz
          }
        }
      }),
      cz = new WeakMap,
      Gz = No.fromClass(class {
        constructor(pp) {
          this.view = pp, this.above = [], this.inView = !0, this.madeAbsolute = !1, this.lastTransaction = 0, this.measureTimeout = -1;
          let op = pp.state.facet(Wz);
          this.position = op.position, this.parent = op.parent, this.classes = pp.themeClasses, this.createContainer(), this.measureReq = {
            read: this.readMeasure.bind(this),
            write: this.writeMeasure.bind(this),
            key: this
          }, this.resizeObserver = "function" == typeof ResizeObserver ? new ResizeObserver((() => this.measureSoon())) : null, this.manager = new Xz(pp, uz, ((pp, op) => this.createTooltip(pp, op)), (pp => {
            this.resizeObserver && this.resizeObserver.unobserve(pp.dom), pp.dom.remove()
          })), this.above = this.manager.tooltips.map((pp => !!pp.above)), this.intersectionObserver = "function" == typeof IntersectionObserver ? new IntersectionObserver((pp => {
            Date.now() > this.lastTransaction - 50 && pp.length > 0 && pp[pp.length - 1].intersectionRatio < 1 && this.measureSoon()
          }), {
            threshold: [1]
          }) : null, this.observeIntersection(), pp.win.addEventListener("resize", this.measureSoon = this.measureSoon.bind(this)), this.maybeMeasure()
        }
        createContainer() {
          this.parent ? (this.container = document.createElement("div"), this.container.style.position = "relative", this.container.className = this.view.themeClasses, this.parent.appendChild(this.container)) : this.container = this.view.dom
        }
        observeIntersection() {
          if (this.intersectionObserver) {
            this.intersectionObserver.disconnect();
            for (let pp of this.manager.tooltipViews) this.intersectionObserver.observe(pp.dom)
          }
        }
        measureSoon() {
          this.measureTimeout < 0 && (this.measureTimeout = setTimeout((() => {
            this.measureTimeout = -1, this.maybeMeasure()
          }), 50))
        }
        update(pp) {
          pp.transactions.length && (this.lastTransaction = Date.now());
          let op = this.manager.update(pp, this.above);
          op && this.observeIntersection();
          let gp = op || pp.geometryChanged,
            Zp = pp.state.facet(Wz);
          if (Zp.position != this.position && !this.madeAbsolute) {
            this.position = Zp.position;
            for (let pp of this.manager.tooltipViews) pp.dom.style.position = this.position;
            gp = !0
          }
          if (Zp.parent != this.parent) {
            this.parent && this.container.remove(), this.parent = Zp.parent, this.createContainer();
            for (let pp of this.manager.tooltipViews) this.container.appendChild(pp.dom);
            gp = !0
          } else this.parent && this.view.themeClasses != this.classes && (this.classes = this.container.className = this.view.themeClasses);
          gp && this.maybeMeasure()
        }
        createTooltip(pp, op) {
          let gp = pp.create(this.view),
            Zp = op ? op.dom : null;
          if (gp.dom.classList.add("cm-tooltip"), pp.arrow && !gp.dom.querySelector(".cm-tooltip > .cm-tooltip-arrow")) {
            let pp = document.createElement("div");
            pp.className = "cm-tooltip-arrow", gp.dom.appendChild(pp)
          }
          return gp.dom.style.position = this.position, gp.dom.style.top = nz, gp.dom.style.left = "0px", this.container.insertBefore(gp.dom, Zp), gp.mount && gp.mount(this.view), this.resizeObserver && this.resizeObserver.observe(gp.dom), gp
        }
        destroy() {
          var pp, op, gp;
          this.view.win.removeEventListener("resize", this.measureSoon);
          for (let Zp of this.manager.tooltipViews) Zp.dom.remove(), null === (pp = Zp.destroy) || void 0 === pp || pp.call(Zp);
          this.parent && this.container.remove(), null === (op = this.resizeObserver) || void 0 === op || op.disconnect(), null === (gp = this.intersectionObserver) || void 0 === gp || gp.disconnect(), clearTimeout(this.measureTimeout)
        }
        readMeasure() {
          let pp = 1,
            op = 1,
            gp = !1;
          if ("fixed" == this.position && this.manager.tooltipViews.length) {
            let {
              dom: pp
            } = this.manager.tooltipViews[0];
            if (Rp.safari) {
              let op = pp.getBoundingClientRect();
              gp = Math.abs(op.top + 1e4) > 1 || Math.abs(op.left) > 1
            } else gp = !!pp.offsetParent && pp.offsetParent != this.container.ownerDocument.body
          }
          if (gp || "absolute" == this.position)
            if (this.parent) {
              let gp = this.parent.getBoundingClientRect();
              gp.width && gp.height && (pp = gp.width / this.parent.offsetWidth, op = gp.height / this.parent.offsetHeight)
            } else({
              scaleX: pp,
              scaleY: op
            } = this.view.viewState);
          let Zp = this.view.scrollDOM.getBoundingClientRect(),
            Tp = Ig(this.view);
          return {
            visible: {
              left: Zp.left + Tp.left,
              top: Zp.top + Tp.top,
              right: Zp.right - Tp.right,
              bottom: Zp.bottom - Tp.bottom
            },
            parent: this.parent ? this.container.getBoundingClientRect() : this.view.dom.getBoundingClientRect(),
            pos: this.manager.tooltips.map(((pp, op) => {
              let gp = this.manager.tooltipViews[op];
              return gp.getCoords ? gp.getCoords(pp.pos) : this.view.coordsAtPos(pp.pos)
            })),
            size: this.manager.tooltipViews.map((pp => {
              let {
                dom: op
              } = pp;
              return op.getBoundingClientRect()
            })),
            space: this.view.state.facet(Wz).tooltipSpace(this.view),
            scaleX: pp,
            scaleY: op,
            makeAbsolute: gp
          }
        }
        writeMeasure(pp) {
          var op;
          if (pp.makeAbsolute) {
            this.madeAbsolute = !0, this.position = "absolute";
            for (let pp of this.manager.tooltipViews) pp.dom.style.position = "absolute"
          }
          let {
            visible: gp,
            space: Zp,
            scaleX: Tp,
            scaleY: zp
          } = pp, Op = [];
          for (let Dp = 0; Dp < this.manager.tooltips.length; Dp++) {
            let ap = this.manager.tooltips[Dp],
              Bp = this.manager.tooltipViews[Dp],
              {
                dom: Ip
              } = Bp,
              lp = pp.pos[Dp],
              bp = pp.size[Dp];
            if (!lp || !1 !== ap.clip && (lp.bottom <= Math.max(gp.top, Zp.top) || lp.top >= Math.min(gp.bottom, Zp.bottom) || lp.right < Math.max(gp.left, Zp.left) - .1 || lp.left > Math.min(gp.right, Zp.right) + .1)) {
              Ip.style.top = nz;
              continue
            }
            let jp = ap.arrow ? Bp.dom.querySelector(".cm-tooltip-arrow") : null,
              qp = jp ? 7 : 0,
              Cp = bp.right - bp.left,
              ip = null !== (op = cz.get(Bp)) && void 0 !== op ? op : bp.bottom - bp.top,
              Up = Bp.offset || Hz,
              rp = this.view.textDirection == Io.LTR,
              dp = bp.width > Zp.right - Zp.left ? rp ? Zp.left : Zp.right - bp.width : rp ? Math.max(Zp.left, Math.min(lp.left - (jp ? 14 : 0) + Up.x, Zp.right - Cp)) : Math.min(Math.max(Zp.left, lp.left - Cp + (jp ? 14 : 0) - Up.x), Zp.right - Cp),
              Vp = this.above[Dp];
            !ap.strictSide && (Vp ? lp.top - ip - qp - Up.y < Zp.top : lp.bottom + ip + qp + Up.y > Zp.bottom) && Vp == Zp.bottom - lp.bottom > lp.top - Zp.top && (Vp = this.above[Dp] = !Vp);
            let vp = (Vp ? lp.top - Zp.top : Zp.bottom - lp.bottom) - qp;
            if (vp < ip && !1 !== Bp.resize) {
              if (vp < this.view.defaultLineHeight) {
                Ip.style.top = nz;
                continue
              }
              cz.set(Bp, ip), Ip.style.height = (ip = vp) / zp + "px"
            } else Ip.style.height && (Ip.style.height = "");
            let Sp = Vp ? lp.top - ip - qp - Up.y : lp.bottom + qp + Up.y,
              Rp = dp + Cp;
            if (!0 !== Bp.overlap)
              for (let pp of Op) pp.left < Rp && pp.right > dp && pp.top < Sp + ip && pp.bottom > Sp && (Sp = Vp ? pp.top - ip - 2 - qp : pp.bottom + qp + 2);
            if ("absolute" == this.position ? (Ip.style.top = (Sp - pp.parent.top) / zp + "px", wz(Ip, (dp - pp.parent.left) / Tp)) : (Ip.style.top = Sp / zp + "px", wz(Ip, dp / Tp)), jp) {
              let pp = lp.left + (rp ? Up.x : -Up.x) - (dp + 14 - 7);
              jp.style.left = pp / Tp + "px"
            }!0 !== Bp.overlap && Op.push({
              left: dp,
              top: Sp,
              right: Rp,
              bottom: Sp + ip
            }), Ip.classList.toggle("cm-tooltip-above", Vp), Ip.classList.toggle("cm-tooltip-below", !Vp), Bp.positioned && Bp.positioned(pp.space)
          }
        }
        maybeMeasure() {
          if (this.manager.tooltips.length && (this.view.inView && this.view.requestMeasure(this.measureReq), this.inView != this.view.inView && (this.inView = this.view.inView, !this.inView)))
            for (let pp of this.manager.tooltipViews) pp.dom.style.top = nz
        }
      }, {
        eventObservers: {
          scroll() {
            this.maybeMeasure()
          }
        }
      });

    function wz(pp, op) {
      let gp = parseInt(pp.style.left, 10);
      (isNaN(gp) || Math.abs(op - gp) > 1) && (pp.style.left = op + "px")
    }
    const Pz = JT.baseTheme({
        ".cm-tooltip": {
          zIndex: 500,
          boxSizing: "border-box"
        },
        "&light .cm-tooltip": {
          border: "1px solid #bbb",
          backgroundColor: "#f5f5f5"
        },
        "&light .cm-tooltip-section:not(:first-child)": {
          borderTop: "1px solid #bbb"
        },
        "&dark .cm-tooltip": {
          backgroundColor: "#333338",
          color: "white"
        },
        ".cm-tooltip-arrow": {
          height: "7px",
          width: "14px",
          position: "absolute",
          zIndex: -1,
          overflow: "hidden",
          "&:before, &:after": {
            content: "''",
            position: "absolute",
            width: 0,
            height: 0,
            borderLeft: "7px solid transparent",
            borderRight: "7px solid transparent"
          },
          ".cm-tooltip-above &": {
            bottom: "-7px",
            "&:before": {
              borderTop: "7px solid #bbb"
            },
            "&:after": {
              borderTop: "7px solid #f5f5f5",
              bottom: "1px"
            }
          },
          ".cm-tooltip-below &": {
            top: "-7px",
            "&:before": {
              borderBottom: "7px solid #bbb"
            },
            "&:after": {
              borderBottom: "7px solid #f5f5f5",
              top: "1px"
            }
          }
        },
        "&dark .cm-tooltip .cm-tooltip-arrow": {
          "&:before": {
            borderTopColor: "#333338",
            borderBottomColor: "#333338"
          },
          "&:after": {
            borderTopColor: "transparent",
            borderBottomColor: "transparent"
          }
        }
      }),
      Hz = {
        x: 0,
        y: 0
      },
      uz = Zp.t.define({
        enables: [Gz, Pz]
      }),
      Yz = Zp.t.define({
        combine: pp => pp.reduce(((pp, op) => pp.concat(op)), [])
      });
    class xz {
      static create(pp) {
        return new xz(pp)
      }
      constructor(pp) {
        this.view = pp, this.mounted = !1, this.dom = document.createElement("div"), this.dom.classList.add("cm-tooltip-hover"), this.manager = new Xz(pp, Yz, ((pp, op) => this.createHostedView(pp, op)), (pp => pp.dom.remove()))
      }
      createHostedView(pp, op) {
        let gp = pp.create(this.view);
        return gp.dom.classList.add("cm-tooltip-section"), this.dom.insertBefore(gp.dom, op ? op.dom.nextSibling : this.dom.firstChild), this.mounted && gp.mount && gp.mount(this.view), gp
      }
      mount(pp) {
        for (let op of this.manager.tooltipViews) op.mount && op.mount(pp);
        this.mounted = !0
      }
      positioned(pp) {
        for (let op of this.manager.tooltipViews) op.positioned && op.positioned(pp)
      }
      update(pp) {
        this.manager.update(pp)
      }
      destroy() {
        var pp;
        for (let op of this.manager.tooltipViews) null === (pp = op.destroy) || void 0 === pp || pp.call(op)
      }
      passProp(pp) {
        let op;
        for (let gp of this.manager.tooltipViews) {
          let Zp = gp[pp];
          if (void 0 !== Zp)
            if (void 0 === op) op = Zp;
            else if (op !== Zp) return
        }
        return op
      }
      get offset() {
        return this.passProp("offset")
      }
      get getCoords() {
        return this.passProp("getCoords")
      }
      get overlap() {
        return this.passProp("overlap")
      }
      get resize() {
        return this.passProp("resize")
      }
    }
    const Qz = uz.compute([Yz], (pp => {
      let op = pp.facet(Yz);
      return 0 === op.length ? null : {
        pos: Math.min(...op.map((pp => pp.pos))),
        end: Math.max(...op.map((pp => {
          var op;
          return null !== (op = pp.end) && void 0 !== op ? op : pp.pos
        }))),
        create: xz.create,
        above: op[0].above,
        arrow: op.some((pp => pp.arrow))
      }
    }));
    class Ez {
      constructor(pp, op, gp, Zp, Tp) {
        this.view = pp, this.source = op, this.field = gp, this.setHover = Zp, this.hoverTime = Tp, this.hoverTimeout = -1, this.restartTimeout = -1, this.pending = null, this.lastMove = {
          x: 0,
          y: 0,
          target: pp.dom,
          time: 0
        }, this.checkHover = this.checkHover.bind(this), pp.dom.addEventListener("mouseleave", this.mouseleave = this.mouseleave.bind(this)), pp.dom.addEventListener("mousemove", this.mousemove = this.mousemove.bind(this))
      }
      update() {
        this.pending && (this.pending = null, clearTimeout(this.restartTimeout), this.restartTimeout = setTimeout((() => this.startHover()), 20))
      }
      get active() {
        return this.view.state.field(this.field)
      }
      checkHover() {
        if (this.hoverTimeout = -1, this.active.length) return;
        let pp = Date.now() - this.lastMove.time;
        pp < this.hoverTime ? this.hoverTimeout = setTimeout(this.checkHover, this.hoverTime - pp) : this.startHover()
      }
      startHover() {
        clearTimeout(this.restartTimeout);
        let {
          view: pp,
          lastMove: op
        } = this, gp = pp.docView.tile.nearest(op.target);
        if (!gp) return;
        let Zp, Tp = 1;
        if (gp.isWidget()) Zp = gp.posAtStart;
        else {
          if (Zp = pp.posAtCoords(op), null == Zp) return;
          let gp = pp.coordsAtPos(Zp);
          if (!gp || op.y < gp.top || op.y > gp.bottom || op.x < gp.left - pp.defaultCharacterWidth || op.x > gp.right + pp.defaultCharacterWidth) return;
          let zp = pp.bidiSpans(pp.state.doc.lineAt(Zp)).find((pp => pp.from <= Zp && pp.to >= Zp)),
            Op = zp && zp.dir == Io.RTL ? -1 : 1;
          Tp = op.x < gp.left ? -Op : Op
        }
        let zp = this.source(pp, Zp, Tp);
        if (null === zp || void 0 === zp ? void 0 : zp.then) {
          let op = this.pending = {
            pos: Zp
          };
          zp.then((gp => {
            this.pending == op && (this.pending = null, !gp || Array.isArray(gp) && !gp.length || pp.dispatch({
              effects: this.setHover.of(Array.isArray(gp) ? gp : [gp])
            }))
          }), (op => to(pp.state, op, "hover tooltip")))
        } else !zp || Array.isArray(zp) && !zp.length || pp.dispatch({
          effects: this.setHover.of(Array.isArray(zp) ? zp : [zp])
        })
      }
      get tooltip() {
        let pp = this.view.plugin(Gz),
          op = pp ? pp.manager.tooltips.findIndex((pp => pp.create == xz.create)) : -1;
        return op > -1 ? pp.manager.tooltipViews[op] : null
      }
      mousemove(pp) {
        var op, gp;
        this.lastMove = {
          x: pp.clientX,
          y: pp.clientY,
          target: pp.target,
          time: Date.now()
        }, this.hoverTimeout < 0 && (this.hoverTimeout = setTimeout(this.checkHover, this.hoverTime));
        let {
          active: Zp,
          tooltip: Tp
        } = this;
        if (Zp.length && Tp && ! function(pp, op) {
            let gp, {
              left: Zp,
              right: Tp,
              top: zp,
              bottom: Op
            } = pp.getBoundingClientRect();
            if (gp = pp.querySelector(".cm-tooltip-arrow")) {
              let pp = gp.getBoundingClientRect();
              zp = Math.min(pp.top, zp), Op = Math.max(pp.bottom, Op)
            }
            return op.clientX >= Zp - hz && op.clientX <= Tp + hz && op.clientY >= zp - hz && op.clientY <= Op + hz
          }(Tp.dom, pp) || this.pending) {
          let {
            pos: Tp
          } = Zp[0] || this.pending, zp = null !== (gp = null === (op = Zp[0]) || void 0 === op ? void 0 : op.end) && void 0 !== gp ? gp : Tp;
          (Tp == zp ? this.view.posAtCoords(this.lastMove) == Tp : function(pp, op, gp, Zp, Tp) {
            let zp = pp.scrollDOM.getBoundingClientRect(),
              Op = pp.documentTop + pp.documentPadding.top + pp.contentHeight;
            if (zp.left > Zp || zp.right < Zp || zp.top > Tp || Math.min(zp.bottom, Op) < Tp) return !1;
            let Dp = pp.posAtCoords({
              x: Zp,
              y: Tp
            }, !1);
            return Dp >= op && Dp <= gp
          }(this.view, Tp, zp, pp.clientX, pp.clientY)) || (this.view.dispatch({
            effects: this.setHover.of([])
          }), this.pending = null)
        }
      }
      mouseleave(pp) {
        clearTimeout(this.hoverTimeout), this.hoverTimeout = -1;
        let {
          active: op
        } = this;
        if (op.length) {
          let {
            tooltip: op
          } = this;
          op && op.dom.contains(pp.relatedTarget) ? this.watchTooltipLeave(op.dom) : this.view.dispatch({
            effects: this.setHover.of([])
          })
        }
      }
      watchTooltipLeave(pp) {
        let op = gp => {
          pp.removeEventListener("mouseleave", op), this.active.length && !this.view.dom.contains(gp.relatedTarget) && this.view.dispatch({
            effects: this.setHover.of([])
          })
        };
        pp.addEventListener("mouseleave", op)
      }
      destroy() {
        clearTimeout(this.hoverTimeout), clearTimeout(this.restartTimeout), this.view.dom.removeEventListener("mouseleave", this.mouseleave), this.view.dom.removeEventListener("mousemove", this.mousemove)
      }
    }
    const hz = 4;

    function tz(pp) {
      let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        gp = Zp.O.define(),
        Tp = Zp.S.define({
          create: () => [],
          update(pp, Tp) {
            if (pp.length && (op.hideOnChange && (Tp.docChanged || Tp.selection) ? pp = [] : op.hideOn && (pp = pp.filter((pp => !op.hideOn(Tp, pp)))), Tp.docChanged)) {
              let op = [];
              for (let gp of pp) {
                let pp = Tp.changes.mapPos(gp.pos, -1, Zp.x.TrackDel);
                if (null != pp) {
                  let Zp = Object.assign(Object.create(null), gp);
                  Zp.pos = pp, null != Zp.end && (Zp.end = Tp.changes.mapPos(Zp.end)), op.push(Zp)
                }
              }
              pp = op
            }
            for (let op of Tp.effects) op.is(gp) && (pp = op.value), op.is(fz) && (pp = []);
            return pp
          },
          provide: pp => Yz.from(pp)
        });
      return {
        active: Tp,
        extension: [Tp, No.define((Zp => new Ez(Zp, pp, Tp, gp, op.hoverTime || 300))), Qz]
      }
    }

    function ez(pp, op) {
      let gp = pp.plugin(Gz);
      if (!gp) return null;
      let Zp = gp.manager.tooltips.indexOf(op);
      return Zp < 0 ? null : gp.manager.tooltipViews[Zp]
    }
    const fz = Zp.O.define();
    const Kz = Zp.t.define({
      combine(pp) {
        let op, gp;
        for (let Zp of pp) op = op || Zp.topContainer, gp = gp || Zp.bottomContainer;
        return {
          topContainer: op,
          bottomContainer: gp
        }
      }
    });

    function Nz(pp, op) {
      let gp = pp.plugin(pO),
        Zp = gp ? gp.specs.indexOf(op) : -1;
      return Zp > -1 ? gp.panels[Zp] : null
    }
    const pO = No.fromClass(class {
      constructor(pp) {
        this.input = pp.state.facet(ZO), this.specs = this.input.filter((pp => pp)), this.panels = this.specs.map((op => op(pp)));
        let op = pp.state.facet(Kz);
        this.top = new oO(pp, !0, op.topContainer), this.bottom = new oO(pp, !1, op.bottomContainer), this.top.sync(this.panels.filter((pp => pp.top))), this.bottom.sync(this.panels.filter((pp => !pp.top)));
        for (let gp of this.panels) gp.dom.classList.add("cm-panel"), gp.mount && gp.mount()
      }
      update(pp) {
        let op = pp.state.facet(Kz);
        this.top.container != op.topContainer && (this.top.sync([]), this.top = new oO(pp.view, !0, op.topContainer)), this.bottom.container != op.bottomContainer && (this.bottom.sync([]), this.bottom = new oO(pp.view, !1, op.bottomContainer)), this.top.syncClasses(), this.bottom.syncClasses();
        let gp = pp.state.facet(ZO);
        if (gp != this.input) {
          let op = gp.filter((pp => pp)),
            Zp = [],
            Tp = [],
            zp = [],
            Op = [];
          for (let gp of op) {
            let op, Dp = this.specs.indexOf(gp);
            Dp < 0 ? (op = gp(pp.view), Op.push(op)) : (op = this.panels[Dp], op.update && op.update(pp)), Zp.push(op), (op.top ? Tp : zp).push(op)
          }
          this.specs = op, this.panels = Zp, this.top.sync(Tp), this.bottom.sync(zp);
          for (let pp of Op) pp.dom.classList.add("cm-panel"), pp.mount && pp.mount()
        } else
          for (let Zp of this.panels) Zp.update && Zp.update(pp)
      }
      destroy() {
        this.top.sync([]), this.bottom.sync([])
      }
    }, {
      provide: pp => JT.scrollMargins.of((op => {
        let gp = op.plugin(pp);
        return gp && {
          top: gp.top.scrollMargin(),
          bottom: gp.bottom.scrollMargin()
        }
      }))
    });
    class oO {
      constructor(pp, op, gp) {
        this.view = pp, this.top = op, this.container = gp, this.dom = void 0, this.classes = "", this.panels = [], this.syncClasses()
      }
      sync(pp) {
        for (let op of this.panels) op.destroy && pp.indexOf(op) < 0 && op.destroy();
        this.panels = pp, this.syncDOM()
      }
      syncDOM() {
        if (0 == this.panels.length) return void(this.dom && (this.dom.remove(), this.dom = void 0));
        if (!this.dom) {
          this.dom = document.createElement("div"), this.dom.className = this.top ? "cm-panels cm-panels-top" : "cm-panels cm-panels-bottom", this.dom.style[this.top ? "top" : "bottom"] = "0";
          let pp = this.container || this.view.dom;
          pp.insertBefore(this.dom, this.top ? pp.firstChild : null)
        }
        let pp = this.dom.firstChild;
        for (let op of this.panels)
          if (op.dom.parentNode == this.dom) {
            for (; pp != op.dom;) pp = gO(pp);
            pp = pp.nextSibling
          } else this.dom.insertBefore(op.dom, pp);
        for (; pp;) pp = gO(pp)
      }
      scrollMargin() {
        return !this.dom || this.container ? 0 : Math.max(0, this.top ? this.dom.getBoundingClientRect().bottom - Math.max(0, this.view.scrollDOM.getBoundingClientRect().top) : Math.min(innerHeight, this.view.scrollDOM.getBoundingClientRect().bottom) - this.dom.getBoundingClientRect().top)
      }
      syncClasses() {
        if (this.container && this.classes != this.view.themeClasses) {
          for (let pp of this.classes.split(" ")) pp && this.container.classList.remove(pp);
          for (let pp of (this.classes = this.view.themeClasses).split(" ")) pp && this.container.classList.add(pp)
        }
      }
    }

    function gO(pp) {
      let op = pp.nextSibling;
      return pp.remove(), op
    }
    const ZO = Zp.t.define({
      enables: pO
    });

    function TO(pp, op) {
      let gp, Tp = new Promise((pp => gp = pp)),
        zp = pp => function(pp, op, gp) {
          let Zp = op.content ? op.content(pp, (() => Op(null))) : null;
          if (!Zp) {
            if (Zp = (0, lp.c)("form"), op.input) {
              let pp = (0, lp.c)("input", op.input);
              /^(text|password|number|email|tel|url)$/.test(pp.type) && pp.classList.add("cm-textfield"), pp.name || (pp.name = "input"), Zp.appendChild((0, lp.c)("label", (op.label || "") + ": ", pp))
            } else Zp.appendChild(document.createTextNode(op.label || ""));
            Zp.appendChild(document.createTextNode(" ")), Zp.appendChild((0, lp.c)("button", {
              class: "cm-button",
              type: "submit"
            }, op.submitLabel || "OK"))
          }
          let Tp = "FORM" == Zp.nodeName ? [Zp] : Zp.querySelectorAll("form");
          for (let Dp = 0; Dp < Tp.length; Dp++) {
            let pp = Tp[Dp];
            pp.addEventListener("keydown", (op => {
              27 == op.keyCode ? (op.preventDefault(), Op(null)) : 13 == op.keyCode && (op.preventDefault(), Op(pp))
            })), pp.addEventListener("submit", (op => {
              op.preventDefault(), Op(pp)
            }))
          }
          let zp = (0, lp.c)("div", Zp, (0, lp.c)("button", {
            onclick: () => Op(null),
            "aria-label": pp.state.phrase("close"),
            class: "cm-dialog-close",
            type: "button"
          }, ["\xd7"]));
          op.class && (zp.className = op.class);

          function Op(op) {
            zp.contains(zp.ownerDocument.activeElement) && pp.focus(), gp(op)
          }
          return zp.classList.add("cm-dialog"), {
            dom: zp,
            top: op.top,
            mount: () => {
              if (op.focus) {
                let pp;
                pp = "string" == typeof op.focus ? Zp.querySelector(op.focus) : Zp.querySelector("input") || Zp.querySelector("button"), pp && "select" in pp ? pp.select() : pp && "focus" in pp && pp.focus()
              }
            }
          }
        }(pp, op, gp);
      pp.state.field(zO, !1) ? pp.dispatch({
        effects: OO.of(zp)
      }) : pp.dispatch({
        effects: Zp.O.appendConfig.of(zO.init((() => [zp])))
      });
      let Op = DO.of(zp);
      return {
        close: Op,
        result: Tp.then((op => ((pp.win.queueMicrotask || (op => pp.win.setTimeout(op, 10)))((() => {
          pp.state.field(zO).indexOf(zp) > -1 && pp.dispatch({
            effects: Op
          })
        })), op)))
      }
    }
    const zO = Zp.S.define({
        create: () => [],
        update(pp, op) {
          for (let gp of op.effects) gp.is(OO) ? pp = [gp.value].concat(pp) : gp.is(DO) && (pp = pp.filter((pp => pp != gp.value)));
          return pp
        },
        provide: pp => ZO.computeN([pp], (op => op.field(pp)))
      }),
      OO = Zp.O.define(),
      DO = Zp.O.define();
    class aO extends Zp.K {
      compare(pp) {
        return this == pp || this.constructor == pp.constructor && this.eq(pp)
      }
      eq(pp) {
        return !1
      }
      destroy(pp) {}
    }
    aO.prototype.elementClass = "", aO.prototype.toDOM = void 0, aO.prototype.mapMode = Zp.x.TrackBefore, aO.prototype.startSide = aO.prototype.endSide = -1, aO.prototype.point = !0;
    const BO = Zp.t.define(),
      IO = Zp.t.define(),
      lO = {
        class: "",
        renderEmptyElements: !1,
        elementStyle: "",
        markers: () => Zp.G.empty,
        lineMarker: () => null,
        widgetMarker: () => null,
        lineMarkerChange: null,
        initialSpacer: null,
        updateSpacer: null,
        domEventHandlers: {},
        side: "before"
      },
      bO = Zp.t.define();

    function jO(pp) {
      return [CO(), bO.of({
        ...lO,
        ...pp
      })]
    }
    const qO = Zp.t.define({
      combine: pp => pp.some((pp => pp))
    });

    function CO(pp) {
      let op = [iO];
      return pp && !1 === pp.fixed && op.push(qO.of(!0)), op
    }
    const iO = No.fromClass(class {
      constructor(pp) {
        this.view = pp, this.domAfter = null, this.prevViewport = pp.viewport, this.dom = document.createElement("div"), this.dom.className = "cm-gutters cm-gutters-before", this.dom.setAttribute("aria-hidden", "true"), this.dom.style.minHeight = this.view.contentHeight / this.view.scaleY + "px", this.gutters = pp.state.facet(bO).map((op => new VO(pp, op))), this.fixed = !pp.state.facet(qO);
        for (let op of this.gutters) "after" == op.config.side ? this.getDOMAfter().appendChild(op.dom) : this.dom.appendChild(op.dom);
        this.fixed && (this.dom.style.position = "sticky"), this.syncGutters(!1), pp.scrollDOM.insertBefore(this.dom, pp.contentDOM)
      }
      getDOMAfter() {
        return this.domAfter || (this.domAfter = document.createElement("div"), this.domAfter.className = "cm-gutters cm-gutters-after", this.domAfter.setAttribute("aria-hidden", "true"), this.domAfter.style.minHeight = this.view.contentHeight / this.view.scaleY + "px", this.domAfter.style.position = this.fixed ? "sticky" : "", this.view.scrollDOM.appendChild(this.domAfter)), this.domAfter
      }
      update(pp) {
        if (this.updateGutters(pp)) {
          let op = this.prevViewport,
            gp = pp.view.viewport,
            Zp = Math.min(op.to, gp.to) - Math.max(op.from, gp.from);
          this.syncGutters(Zp < .8 * (gp.to - gp.from))
        }
        if (pp.geometryChanged) {
          let pp = this.view.contentHeight / this.view.scaleY + "px";
          this.dom.style.minHeight = pp, this.domAfter && (this.domAfter.style.minHeight = pp)
        }
        this.view.state.facet(qO) != !this.fixed && (this.fixed = !this.fixed, this.dom.style.position = this.fixed ? "sticky" : "", this.domAfter && (this.domAfter.style.position = this.fixed ? "sticky" : "")), this.prevViewport = pp.view.viewport
      }
      syncGutters(pp) {
        let op = this.dom.nextSibling;
        pp && (this.dom.remove(), this.domAfter && this.domAfter.remove());
        let gp = Zp.G.iter(this.view.state.facet(BO), this.view.viewport.from),
          Tp = [],
          zp = this.gutters.map((pp => new dO(pp, this.view.viewport, -this.view.documentPadding.top)));
        for (let Zp of this.view.viewportLineBlocks)
          if (Tp.length && (Tp = []), Array.isArray(Zp.type)) {
            let pp = !0;
            for (let op of Zp.type)
              if (op.type == kp.Text && pp) {
                rO(gp, Tp, op.from);
                for (let pp of zp) pp.line(this.view, op, Tp);
                pp = !1
              } else if (op.widget)
              for (let pp of zp) pp.widget(this.view, op)
          } else if (Zp.type == kp.Text) {
          rO(gp, Tp, Zp.from);
          for (let pp of zp) pp.line(this.view, Zp, Tp)
        } else if (Zp.widget)
          for (let pp of zp) pp.widget(this.view, Zp);
        for (let Zp of zp) Zp.finish();
        pp && (this.view.scrollDOM.insertBefore(this.dom, op), this.domAfter && this.view.scrollDOM.appendChild(this.domAfter))
      }
      updateGutters(pp) {
        let op = pp.startState.facet(bO),
          gp = pp.state.facet(bO),
          Tp = pp.docChanged || pp.heightChanged || pp.viewportChanged || !Zp.G.eq(pp.startState.facet(BO), pp.state.facet(BO), pp.view.viewport.from, pp.view.viewport.to);
        if (op == gp)
          for (let Zp of this.gutters) Zp.update(pp) && (Tp = !0);
        else {
          Tp = !0;
          let Zp = [];
          for (let Tp of gp) {
            let gp = op.indexOf(Tp);
            gp < 0 ? Zp.push(new VO(this.view, Tp)) : (this.gutters[gp].update(pp), Zp.push(this.gutters[gp]))
          }
          for (let pp of this.gutters) pp.dom.remove(), Zp.indexOf(pp) < 0 && pp.destroy();
          for (let pp of Zp) "after" == pp.config.side ? this.getDOMAfter().appendChild(pp.dom) : this.dom.appendChild(pp.dom);
          this.gutters = Zp
        }
        return Tp
      }
      destroy() {
        for (let pp of this.gutters) pp.destroy();
        this.dom.remove(), this.domAfter && this.domAfter.remove()
      }
    }, {
      provide: pp => JT.scrollMargins.of((op => {
        let gp = op.plugin(pp);
        if (!gp || 0 == gp.gutters.length || !gp.fixed) return null;
        let Zp = gp.dom.offsetWidth * op.scaleX,
          Tp = gp.domAfter ? gp.domAfter.offsetWidth * op.scaleX : 0;
        return op.textDirection == Io.LTR ? {
          left: Zp,
          right: Tp
        } : {
          right: Zp,
          left: Tp
        }
      }))
    });

    function UO(pp) {
      return Array.isArray(pp) ? pp : [pp]
    }

    function rO(pp, op, gp) {
      for (; pp.value && pp.from <= gp;) pp.from == gp && op.push(pp.value), pp.next()
    }
    class dO {
      constructor(pp, op, gp) {
        this.gutter = pp, this.height = gp, this.i = 0, this.cursor = Zp.G.iter(pp.markers, op.from)
      }
      addElement(pp, op, gp) {
        let {
          gutter: Zp
        } = this, Tp = (op.top - this.height) / pp.scaleY, zp = op.height / pp.scaleY;
        if (this.i == Zp.elements.length) {
          let op = new vO(pp, zp, Tp, gp);
          Zp.elements.push(op), Zp.dom.appendChild(op.dom)
        } else Zp.elements[this.i].update(pp, zp, Tp, gp);
        this.height = op.bottom, this.i++
      }
      line(pp, op, gp) {
        let Zp = [];
        rO(this.cursor, Zp, op.from), gp.length && (Zp = Zp.concat(gp));
        let Tp = this.gutter.config.lineMarker(pp, op, Zp);
        Tp && Zp.unshift(Tp);
        let zp = this.gutter;
        (0 != Zp.length || zp.config.renderEmptyElements) && this.addElement(pp, op, Zp)
      }
      widget(pp, op) {
        let gp = this.gutter.config.widgetMarker(pp, op.widget, op),
          Zp = gp ? [gp] : null;
        for (let Tp of pp.state.facet(IO)) {
          let gp = Tp(pp, op.widget, op);
          gp && (Zp || (Zp = [])).push(gp)
        }
        Zp && this.addElement(pp, op, Zp)
      }
      finish() {
        let pp = this.gutter;
        for (; pp.elements.length > this.i;) {
          let op = pp.elements.pop();
          pp.dom.removeChild(op.dom), op.destroy()
        }
      }
    }
    class VO {
      constructor(pp, op) {
        this.view = pp, this.config = op, this.elements = [], this.spacer = null, this.dom = document.createElement("div"), this.dom.className = "cm-gutter" + (this.config.class ? " " + this.config.class : "");
        for (let gp in op.domEventHandlers) this.dom.addEventListener(gp, (Zp => {
          let Tp, zp = Zp.target;
          if (zp != this.dom && this.dom.contains(zp)) {
            for (; zp.parentNode != this.dom;) zp = zp.parentNode;
            let pp = zp.getBoundingClientRect();
            Tp = (pp.top + pp.bottom) / 2
          } else Tp = Zp.clientY;
          let Op = pp.lineBlockAtHeight(Tp - pp.documentTop);
          op.domEventHandlers[gp](pp, Op, Zp) && Zp.preventDefault()
        }));
        this.markers = UO(op.markers(pp)), op.initialSpacer && (this.spacer = new vO(pp, 0, 0, [op.initialSpacer(pp)]), this.dom.appendChild(this.spacer.dom), this.spacer.dom.style.cssText += "visibility: hidden; pointer-events: none")
      }
      update(pp) {
        let op = this.markers;
        if (this.markers = UO(this.config.markers(pp.view)), this.spacer && this.config.updateSpacer) {
          let op = this.config.updateSpacer(this.spacer.markers[0], pp);
          op != this.spacer.markers[0] && this.spacer.update(pp.view, 0, 0, [op])
        }
        let gp = pp.view.viewport;
        return !Zp.G.eq(this.markers, op, gp.from, gp.to) || !!this.config.lineMarkerChange && this.config.lineMarkerChange(pp)
      }
      destroy() {
        for (let pp of this.elements) pp.destroy()
      }
    }
    class vO {
      constructor(pp, op, gp, Zp) {
        this.height = -1, this.above = 0, this.markers = [], this.dom = document.createElement("div"), this.dom.className = "cm-gutterElement", this.update(pp, op, gp, Zp)
      }
      update(pp, op, gp, Zp) {
        this.height != op && (this.height = op, this.dom.style.height = op + "px"), this.above != gp && (this.dom.style.marginTop = (this.above = gp) ? gp + "px" : ""),
          function(pp, op) {
            if (pp.length != op.length) return !1;
            for (let gp = 0; gp < pp.length; gp++)
              if (!pp[gp].compare(op[gp])) return !1;
            return !0
          }(this.markers, Zp) || this.setMarkers(pp, Zp)
      }
      setMarkers(pp, op) {
        let gp = "cm-gutterElement",
          Zp = this.dom.firstChild;
        for (let Tp = 0, zp = 0;;) {
          let Op = zp,
            Dp = Tp < op.length ? op[Tp++] : null,
            ap = !1;
          if (Dp) {
            let pp = Dp.elementClass;
            pp && (gp += " " + pp);
            for (let op = zp; op < this.markers.length; op++)
              if (this.markers[op].compare(Dp)) {
                Op = op, ap = !0;
                break
              }
          } else Op = this.markers.length;
          for (; zp < Op;) {
            let pp = this.markers[zp++];
            if (pp.toDOM) {
              pp.destroy(Zp);
              let op = Zp.nextSibling;
              Zp.remove(), Zp = op
            }
          }
          if (!Dp) break;
          Dp.toDOM && (ap ? Zp = Zp.nextSibling : this.dom.insertBefore(Dp.toDOM(pp), Zp)), ap && zp++
        }
        this.dom.className = gp, this.markers = op
      }
      destroy() {
        this.setMarkers(null, [])
      }
    }
    const SO = Zp.t.define(),
      RO = Zp.t.define(),
      FO = Zp.t.define({
        combine: pp => (0, Zp.gb)(pp, {
          formatNumber: String,
          domEventHandlers: {}
        }, {
          domEventHandlers(pp, op) {
            let gp = Object.assign({}, pp);
            for (let Zp in op) {
              let pp = gp[Zp],
                Tp = op[Zp];
              gp[Zp] = pp ? (op, gp, Zp) => pp(op, gp, Zp) || Tp(op, gp, Zp) : Tp
            }
            return gp
          }
        })
      });
    class AO extends aO {
      constructor(pp) {
        super(), this.number = pp
      }
      eq(pp) {
        return this.number == pp.number
      }
      toDOM() {
        return document.createTextNode(this.number)
      }
    }

    function yO(pp, op) {
      return pp.state.facet(FO).formatNumber(op, pp.state)
    }
    const sO = bO.compute([FO], (pp => ({
      class: "cm-lineNumbers",
      renderEmptyElements: !1,
      markers: pp => pp.state.facet(SO),
      lineMarker: (pp, op, gp) => gp.some((pp => pp.toDOM)) ? null : new AO(yO(pp, pp.state.doc.lineAt(op.from).number)),
      widgetMarker: (pp, op, gp) => {
        for (let Zp of pp.state.facet(RO)) {
          let Tp = Zp(pp, op, gp);
          if (Tp) return Tp
        }
        return null
      },
      lineMarkerChange: pp => pp.startState.facet(FO) != pp.state.facet(FO),
      initialSpacer: pp => new AO(yO(pp, LO(pp.state.doc.lines))),
      updateSpacer(pp, op) {
        let gp = yO(op.view, LO(op.view.state.doc.lines));
        return gp == pp.number ? pp : new AO(gp)
      },
      domEventHandlers: pp.facet(FO).domEventHandlers,
      side: "before"
    })));

    function JO() {
      let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [FO.of(pp), CO(), sO]
    }

    function LO(pp) {
      let op = 9;
      for (; op < pp;) op = 10 * op + 9;
      return op
    }
    const kO = new class extends aO {
        constructor() {
          super(...arguments), this.elementClass = "cm-activeLineGutter"
        }
      },
      MO = BO.compute(["selection"], (pp => {
        let op = [],
          gp = -1;
        for (let Zp of pp.selection.tl) {
          let Tp = pp.doc.lineAt(Zp.head).from;
          Tp > gp && (gp = Tp, op.push(kO.range(Tp)))
        }
        return Zp.G.of(op)
      }));

    function nO() {
      return MO
    }
  },
  54631: (pp, op, gp) => {
    gp.d(op, {
      c: () => Zp,
      e: () => jp,
      g: () => Op,
      h: () => Ip,
      i: () => Bp,
      m: () => np,
      o: () => mp,
      s: () => Xp,
      t: () => qp
    });
    const Zp = 1024;
    let Tp = 0;
    class zp {
      constructor(pp, op) {
        this.from = pp, this.to = op
      }
    }
    class Op {
      constructor() {
        let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        this.id = Tp++, this.perNode = !!pp.perNode, this.deserialize = pp.deserialize || (() => {
          throw new Error("This node type doesn't define a deserialize function")
        }), this.combine = pp.combine || null
      }
      add(pp) {
        if (this.perNode) throw new RangeError("Can't add per-node props to node types");
        return "function" != typeof pp && (pp = Bp.match(pp)), op => {
          let gp = pp(op);
          return void 0 === gp ? null : [this, gp]
        }
      }
    }
    Op.closedBy = new Op({
      deserialize: pp => pp.split(" ")
    }), Op.openedBy = new Op({
      deserialize: pp => pp.split(" ")
    }), Op.group = new Op({
      deserialize: pp => pp.split(" ")
    }), Op.isolate = new Op({
      deserialize: pp => {
        if (pp && "rtl" != pp && "ltr" != pp && "auto" != pp) throw new RangeError("Invalid value for isolate: " + pp);
        return pp || "auto"
      }
    }), Op.contextHash = new Op({
      perNode: !0
    }), Op.lookAhead = new Op({
      perNode: !0
    }), Op.mounted = new Op({
      perNode: !0
    });
    class Dp {
      constructor(pp, op, gp) {
        let Zp = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        this.tree = pp, this.overlay = op, this.parser = gp, this.bracketed = Zp
      }
      static get(pp) {
        return pp && pp.props && pp.props[Op.mounted.id]
      }
    }
    const ap = Object.create(null);
    class Bp {
      constructor(pp, op, gp) {
        let Zp = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        this.name = pp, this.props = op, this.id = gp, this.flags = Zp
      }
      static define(pp) {
        let op = pp.props && pp.props.length ? Object.create(null) : ap,
          gp = (pp.top ? 1 : 0) | (pp.skipped ? 2 : 0) | (pp.error ? 4 : 0) | (null == pp.name ? 8 : 0),
          Zp = new Bp(pp.name || "", op, pp.id, gp);
        if (pp.props)
          for (let Tp of pp.props)
            if (Array.isArray(Tp) || (Tp = Tp(Zp)), Tp) {
              if (Tp[0].perNode) throw new RangeError("Can't store a per-node prop on a node type");
              op[Tp[0].id] = Tp[1]
            } return Zp
      }
      prop(pp) {
        return this.props[pp.id]
      }
      get isTop() {
        return (1 & this.flags) > 0
      }
      get isSkipped() {
        return (2 & this.flags) > 0
      }
      get isError() {
        return (4 & this.flags) > 0
      }
      get isAnonymous() {
        return (8 & this.flags) > 0
      }
      is(pp) {
        if ("string" == typeof pp) {
          if (this.name == pp) return !0;
          let op = this.prop(Op.group);
          return !!op && op.indexOf(pp) > -1
        }
        return this.id == pp
      }
      static match(pp) {
        let op = Object.create(null);
        for (let gp in pp)
          for (let Zp of gp.split(" ")) op[Zp] = pp[gp];
        return pp => {
          for (let gp = pp.prop(Op.group), Zp = -1; Zp < (gp ? gp.length : 0); Zp++) {
            let Tp = op[Zp < 0 ? pp.name : gp[Zp]];
            if (Tp) return Tp
          }
        }
      }
    }
    Bp.none = new Bp("", Object.create(null), 0, 8);
    class Ip {
      constructor(pp) {
        this.types = pp;
        for (let op = 0; op < pp.length; op++)
          if (pp[op].id != op) throw new RangeError("Node type ids should correspond to array positions when creating a node set")
      }
      extend() {
        let pp = [];
        for (var op = arguments.length, gp = new Array(op), Zp = 0; Zp < op; Zp++) gp[Zp] = arguments[Zp];
        for (let Tp of this.types) {
          let op = null;
          for (let pp of gp) {
            let gp = pp(Tp);
            if (gp) {
              op || (op = Object.assign({}, Tp.props));
              let pp = gp[1],
                Zp = gp[0];
              Zp.combine && Zp.id in op && (pp = Zp.combine(op[Zp.id], pp)), op[Zp.id] = pp
            }
          }
          pp.push(op ? new Bp(Tp.name, op, Tp.id, Tp.flags) : Tp)
        }
        return new Ip(pp)
      }
    }
    const lp = new WeakMap,
      bp = new WeakMap;
    var jp;
    ! function(pp) {
      pp[pp.ExcludeBuffers = 1] = "ExcludeBuffers", pp[pp.IncludeAnonymous = 2] = "IncludeAnonymous", pp[pp.IgnoreMounts = 4] = "IgnoreMounts", pp[pp.IgnoreOverlays = 8] = "IgnoreOverlays", pp[pp.EnterBracketed = 16] = "EnterBracketed"
    }(jp || (jp = {}));
    class qp {
      constructor(pp, op, gp, Zp, Tp) {
        if (this.type = pp, this.children = op, this.positions = gp, this.length = Zp, this.props = null, Tp && Tp.length) {
          this.props = Object.create(null);
          for (let [pp, op] of Tp) this.props["number" == typeof pp ? pp : pp.id] = op
        }
      }
      toString() {
        let pp = Dp.get(this);
        if (pp && !pp.overlay) return pp.tree.toString();
        let op = "";
        for (let gp of this.children) {
          let pp = gp.toString();
          pp && (op && (op += ","), op += pp)
        }
        return this.type.name ? (/\W/.test(this.type.name) && !this.type.isError ? JSON.stringify(this.type.name) : this.type.name) + (op.length ? "(" + op + ")" : "") : op
      }
      cursor() {
        let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return new sp(this.topNode, pp)
      }
      cursorAt(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          gp = lp.get(this) || this.topNode,
          Zp = new sp(gp);
        return Zp.moveTo(pp, op), lp.set(this, Zp._tree), Zp
      }
      get topNode() {
        return new Vp(this, 0, 0, null)
      }
      resolve(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          gp = rp(lp.get(this) || this.topNode, pp, op, !1);
        return lp.set(this, gp), gp
      }
      resolveInner(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          gp = rp(bp.get(this) || this.topNode, pp, op, !0);
        return bp.set(this, gp), gp
      }
      resolveStack(pp) {
        return function(pp, op, gp) {
          let Zp = pp.resolveInner(op, gp),
            Tp = null;
          for (let zp = Zp instanceof Vp ? Zp : Zp.context.parent; zp; zp = zp.parent)
            if (zp.index < 0) {
              let pp = zp.parent;
              (Tp || (Tp = [Zp])).push(pp.resolve(op, gp)), zp = pp
            } else {
              let pp = Dp.get(zp.tree);
              if (pp && pp.overlay && pp.overlay[0].from <= op && pp.overlay[pp.overlay.length - 1].to >= op) {
                let Op = new Vp(pp.tree, pp.overlay[0].from + zp.from, -1, zp);
                (Tp || (Tp = [Zp])).push(rp(Op, op, gp, !1))
              }
            } return Tp ? Ap(Tp) : Zp
        }(this, pp, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0)
      }
      iterate(pp) {
        let {
          enter: op,
          leave: gp,
          from: Zp = 0,
          to: Tp = this.length
        } = pp, zp = pp.mode || 0, Op = (zp & jp.IncludeAnonymous) > 0;
        for (let Dp = this.cursor(zp | jp.IncludeAnonymous);;) {
          let pp = !1;
          if (Dp.from <= Tp && Dp.to >= Zp && (!Op && Dp.type.isAnonymous || !1 !== op(Dp))) {
            if (Dp.firstChild()) continue;
            pp = !0
          }
          for (; pp && gp && (Op || !Dp.type.isAnonymous) && gp(Dp), !Dp.nextSibling();) {
            if (!Dp.parent()) return;
            pp = !0
          }
        }
      }
      prop(pp) {
        return pp.perNode ? this.props ? this.props[pp.id] : void 0 : this.type.prop(pp)
      }
      get propValues() {
        let pp = [];
        if (this.props)
          for (let op in this.props) pp.push([+op, this.props[op]]);
        return pp
      }
      balance() {
        let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        return this.children.length <= 8 ? this : Mp(Bp.none, this.children, this.positions, 0, this.children.length, 0, this.length, ((pp, op, gp) => new qp(this.type, pp, op, gp, this.propValues)), pp.makeTree || ((pp, op, gp) => new qp(Bp.none, pp, op, gp)))
      }
      static build(pp) {
        return function(pp) {
          var op;
          let {
            buffer: gp,
            nodeSet: Tp,
            maxBufferLength: zp = Zp,
            reused: Dp = [],
            minRepeatType: ap = Tp.types.length
          } = pp, Bp = Array.isArray(gp) ? new Cp(gp, gp.length) : gp, Ip = Tp.types, lp = 0, bp = 0;

          function jp(pp, op, gp, Zp, Op, qp) {
            let {
              id: Cp,
              start: Rp,
              end: Fp,
              size: Ap
            } = Bp, yp = bp, sp = lp;
            if (Ap < 0) {
              if (Bp.next(), -1 == Ap) {
                let op = Dp[Cp];
                return gp.push(op), void Zp.push(Rp - pp)
              }
              if (-3 == Ap) return void(lp = Cp);
              if (-4 == Ap) return void(bp = Cp);
              throw new RangeError(`Unrecognized record size: ${Ap}`)
            }
            let Jp, Lp, kp = Ip[Cp],
              np = Rp - pp;
            if (Fp - Rp <= zp && (Lp = vp(Bp.pos - op, Op))) {
              let op = new Uint16Array(Lp.size - Lp.skip),
                gp = Bp.pos - Lp.size,
                Zp = op.length;
              for (; Bp.pos > gp;) Zp = Sp(Lp.start, op, Zp);
              Jp = new ip(op, Fp - Lp.start, Tp), np = Lp.start - pp
            } else {
              let pp = Bp.pos - Ap;
              Bp.next();
              let op = [],
                gp = [],
                Zp = Cp >= ap ? Cp : -1,
                Tp = 0,
                Op = Fp;
              for (; Bp.pos > pp;) Zp >= 0 && Bp.id == Zp && Bp.size >= 0 ? (Bp.end <= Op - zp && (dp(op, gp, Rp, Tp, Bp.end, Op, Zp, yp, sp), Tp = op.length, Op = Bp.end), Bp.next()) : qp > 2500 ? Up(Rp, pp, op, gp) : jp(Rp, pp, op, gp, Zp, qp + 1);
              if (Zp >= 0 && Tp > 0 && Tp < op.length && dp(op, gp, Rp, Tp, Rp, Op, Zp, yp, sp), op.reverse(), gp.reverse(), Zp > -1 && Tp > 0) {
                let pp = rp(kp, sp);
                Jp = Mp(kp, op, gp, 0, op.length, 0, Fp - Rp, pp, pp)
              } else Jp = Vp(kp, op, gp, Fp - Rp, yp - Fp, sp)
            }
            gp.push(Jp), Zp.push(np)
          }

          function Up(pp, op, gp, Zp) {
            let Op = [],
              Dp = 0,
              ap = -1;
            for (; Bp.pos > op;) {
              let {
                id: pp,
                start: op,
                end: gp,
                size: Zp
              } = Bp;
              if (Zp > 4) Bp.next();
              else {
                if (ap > -1 && op < ap) break;
                ap < 0 && (ap = gp - zp), Op.push(pp, op, gp), Dp++, Bp.next()
              }
            }
            if (Dp) {
              let op = new Uint16Array(4 * Dp),
                zp = Op[Op.length - 2];
              for (let pp = Op.length - 3, gp = 0; pp >= 0; pp -= 3) op[gp++] = Op[pp], op[gp++] = Op[pp + 1] - zp, op[gp++] = Op[pp + 2] - zp, op[gp++] = gp;
              gp.push(new ip(op, Op[2] - zp, Tp)), Zp.push(zp - pp)
            }
          }

          function rp(pp, op) {
            return (gp, Zp, Tp) => {
              let zp, Dp, ap = 0,
                Bp = gp.length - 1;
              if (Bp >= 0 && (zp = gp[Bp]) instanceof qp) {
                if (!Bp && zp.type == pp && zp.length == Tp) return zp;
                (Dp = zp.prop(Op.lookAhead)) && (ap = Zp[Bp] + zp.length + Dp)
              }
              return Vp(pp, gp, Zp, Tp, ap, op)
            }
          }

          function dp(pp, op, gp, Zp, zp, Op, Dp, ap, Bp) {
            let Ip = [],
              lp = [];
            for (; pp.length > Zp;) Ip.push(pp.pop()), lp.push(op.pop() + gp - zp);
            pp.push(Vp(Tp.types[Dp], Ip, lp, Op - zp, ap - Op, Bp)), op.push(zp - gp)
          }

          function Vp(pp, op, gp, Zp, Tp, zp, Dp) {
            if (zp) {
              let pp = [Op.contextHash, zp];
              Dp = Dp ? [pp].concat(Dp) : [pp]
            }
            if (Tp > 25) {
              let pp = [Op.lookAhead, Tp];
              Dp = Dp ? [pp].concat(Dp) : [pp]
            }
            return new qp(pp, op, gp, Zp, Dp)
          }

          function vp(pp, op) {
            let gp = Bp.fork(),
              Zp = 0,
              Tp = 0,
              Op = 0,
              Dp = gp.end - zp,
              Ip = {
                size: 0,
                start: 0,
                skip: 0
              };
            pp: for (let zp = gp.pos - pp; gp.pos > zp;) {
              let pp = gp.size;
              if (gp.id == op && pp >= 0) {
                Ip.size = Zp, Ip.start = Tp, Ip.skip = Op, Op += 4, Zp += 4, gp.next();
                continue
              }
              let Bp = gp.pos - pp;
              if (pp < 0 || Bp < zp || gp.start < Dp) break;
              let lp = gp.id >= ap ? 4 : 0,
                bp = gp.start;
              for (gp.next(); gp.pos > Bp;) {
                if (gp.size < 0) {
                  if (-3 != gp.size && -4 != gp.size) break pp;
                  lp += 4
                } else gp.id >= ap && (lp += 4);
                gp.next()
              }
              Tp = bp, Zp += pp, Op += lp
            }
            return (op < 0 || Zp == pp) && (Ip.size = Zp, Ip.start = Tp, Ip.skip = Op), Ip.size > 4 ? Ip : void 0
          }

          function Sp(pp, op, gp) {
            let {
              id: Zp,
              start: Tp,
              end: zp,
              size: Op
            } = Bp;
            if (Bp.next(), Op >= 0 && Zp < ap) {
              let Dp = gp;
              if (Op > 4) {
                let Zp = Bp.pos - (Op - 4);
                for (; Bp.pos > Zp;) gp = Sp(pp, op, gp)
              }
              op[--gp] = Dp, op[--gp] = zp - pp, op[--gp] = Tp - pp, op[--gp] = Zp
            } else - 3 == Op ? lp = Zp : -4 == Op && (bp = Zp);
            return gp
          }
          let Rp = [],
            Fp = [];
          for (; Bp.pos > 0;) jp(pp.start || 0, pp.bufferStart || 0, Rp, Fp, -1, 0);
          let Ap = null !== (op = pp.length) && void 0 !== op ? op : Rp.length ? Fp[0] + Rp[0].length : 0;
          return new qp(Ip[pp.topID], Rp.reverse(), Fp.reverse(), Ap)
        }(pp)
      }
    }
    qp.empty = new qp(Bp.none, [], [], 0);
    class Cp {
      constructor(pp, op) {
        this.buffer = pp, this.index = op
      }
      get id() {
        return this.buffer[this.index - 4]
      }
      get start() {
        return this.buffer[this.index - 3]
      }
      get end() {
        return this.buffer[this.index - 2]
      }
      get size() {
        return this.buffer[this.index - 1]
      }
      get pos() {
        return this.index
      }
      next() {
        this.index -= 4
      }
      fork() {
        return new Cp(this.buffer, this.index)
      }
    }
    class ip {
      constructor(pp, op, gp) {
        this.buffer = pp, this.length = op, this.set = gp
      }
      get type() {
        return Bp.none
      }
      toString() {
        let pp = [];
        for (let op = 0; op < this.buffer.length;) pp.push(this.childString(op)), op = this.buffer[op + 3];
        return pp.join(",")
      }
      childString(pp) {
        let op = this.buffer[pp],
          gp = this.buffer[pp + 3],
          Zp = this.set.types[op],
          Tp = Zp.name;
        if (/\W/.test(Tp) && !Zp.isError && (Tp = JSON.stringify(Tp)), gp == (pp += 4)) return Tp;
        let zp = [];
        for (; pp < gp;) zp.push(this.childString(pp)), pp = this.buffer[pp + 3];
        return Tp + "(" + zp.join(",") + ")"
      }
      findChild(pp, op, gp, Zp, Tp) {
        let {
          buffer: zp
        } = this, Op = -1;
        for (let Dp = pp; Dp != op && !(Up(Tp, Zp, zp[Dp + 1], zp[Dp + 2]) && (Op = Dp, gp > 0)); Dp = zp[Dp + 3]);
        return Op
      }
      slice(pp, op, gp) {
        let Zp = this.buffer,
          Tp = new Uint16Array(op - pp),
          zp = 0;
        for (let Op = pp, Dp = 0; Op < op;) {
          Tp[Dp++] = Zp[Op++], Tp[Dp++] = Zp[Op++] - gp;
          let op = Tp[Dp++] = Zp[Op++] - gp;
          Tp[Dp++] = Zp[Op++] - pp, zp = Math.max(zp, op)
        }
        return new ip(Tp, zp, this.set)
      }
    }

    function Up(pp, op, gp, Zp) {
      switch (pp) {
        case -2:
          return gp < op;
        case -1:
          return Zp >= op && gp < op;
        case 0:
          return gp < op && Zp > op;
        case 1:
          return gp <= op && Zp > op;
        case 2:
          return Zp > op;
        case 4:
          return !0
      }
    }

    function rp(pp, op, gp, Zp) {
      for (var Tp; pp.from == pp.to || (gp < 1 ? pp.from >= op : pp.from > op) || (gp > -1 ? pp.to <= op : pp.to < op);) {
        let op = !Zp && pp instanceof Vp && pp.index < 0 ? null : pp.parent;
        if (!op) return pp;
        pp = op
      }
      let zp = Zp ? 0 : jp.IgnoreOverlays;
      if (Zp)
        for (let Op = pp, Dp = Op.parent; Dp; Op = Dp, Dp = Op.parent) Op instanceof Vp && Op.index < 0 && (null === (Tp = Dp.enter(op, gp, zp)) || void 0 === Tp ? void 0 : Tp.from) != Op.from && (pp = Dp);
      for (;;) {
        let Zp = pp.enter(op, gp, zp);
        if (!Zp) return pp;
        pp = Zp
      }
    }
    class dp {
      cursor() {
        return new sp(this, arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0)
      }
      getChild(pp) {
        let op = vp(this, pp, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null);
        return op.length ? op[0] : null
      }
      getChildren(pp) {
        return vp(this, pp, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
      }
      resolve(pp) {
        return rp(this, pp, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0, !1)
      }
      resolveInner(pp) {
        return rp(this, pp, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0, !0)
      }
      matchContext(pp) {
        return Sp(this.parent, pp)
      }
      enterUnfinishedNodesBefore(pp) {
        let op = this.childBefore(pp),
          gp = this;
        for (; op;) {
          let pp = op.lastChild;
          if (!pp || pp.to != op.to) break;
          pp.type.isError && pp.from == pp.to ? (gp = op, op = pp.prevSibling) : op = pp
        }
        return gp
      }
      get node() {
        return this
      }
      get next() {
        return this.parent
      }
    }
    class Vp extends dp {
      constructor(pp, op, gp, Zp) {
        super(), this._tree = pp, this.from = op, this.index = gp, this._parent = Zp
      }
      get type() {
        return this._tree.type
      }
      get name() {
        return this._tree.type.name
      }
      get to() {
        return this.from + this._tree.length
      }
      nextChild(pp, op, gp, Zp) {
        let Tp = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
        for (let zp = this;;) {
          for (let {
              children: Op,
              positions: ap
            } = zp._tree, Bp = op > 0 ? Op.length : -1; pp != Bp; pp += op) {
            let Bp, Ip = Op[pp],
              lp = ap[pp] + zp.from;
            if (Tp & jp.EnterBracketed && Ip instanceof qp && (Bp = Dp.get(Ip)) && !Bp.overlay && Bp.bracketed && gp >= lp && gp <= lp + Ip.length || Up(Zp, gp, lp, lp + Ip.length))
              if (Ip instanceof ip) {
                if (Tp & jp.ExcludeBuffers) continue;
                let Op = Ip.findChild(0, Ip.buffer.length, op, gp - lp, Zp);
                if (Op > -1) return new Fp(new Rp(zp, Ip, pp, lp), null, Op)
              } else if (Tp & jp.IncludeAnonymous || !Ip.type.isAnonymous || Jp(Ip)) {
              let Op;
              if (!(Tp & jp.IgnoreMounts) && (Op = Dp.get(Ip)) && !Op.overlay) return new Vp(Op.tree, lp, pp, zp);
              let ap = new Vp(Ip, lp, pp, zp);
              return Tp & jp.IncludeAnonymous || !ap.type.isAnonymous ? ap : ap.nextChild(op < 0 ? Ip.children.length - 1 : 0, op, gp, Zp, Tp)
            }
          }
          if (Tp & jp.IncludeAnonymous || !zp.type.isAnonymous) return null;
          if (pp = zp.index >= 0 ? zp.index + op : op < 0 ? -1 : zp._parent._tree.children.length, zp = zp._parent, !zp) return null
        }
      }
      get firstChild() {
        return this.nextChild(0, 1, 0, 4)
      }
      get lastChild() {
        return this.nextChild(this._tree.children.length - 1, -1, 0, 4)
      }
      childAfter(pp) {
        return this.nextChild(0, 1, pp, 2)
      }
      childBefore(pp) {
        return this.nextChild(this._tree.children.length - 1, -1, pp, -2)
      }
      prop(pp) {
        return this._tree.prop(pp)
      }
      enter(pp, op) {
        let gp, Zp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        if (!(Zp & jp.IgnoreOverlays) && (gp = Dp.get(this._tree)) && gp.overlay) {
          let Tp = pp - this.from,
            zp = Zp & jp.EnterBracketed && gp.bracketed;
          for (let {
              from: pp,
              to: Zp
            }
            of gp.overlay)
            if ((op > 0 || zp ? pp <= Tp : pp < Tp) && (op < 0 || zp ? Zp >= Tp : Zp > Tp)) return new Vp(gp.tree, gp.overlay[0].from + this.from, -1, this)
        }
        return this.nextChild(0, 1, pp, op, Zp)
      }
      nextSignificantParent() {
        let pp = this;
        for (; pp.type.isAnonymous && pp._parent;) pp = pp._parent;
        return pp
      }
      get parent() {
        return this._parent ? this._parent.nextSignificantParent() : null
      }
      get nextSibling() {
        return this._parent && this.index >= 0 ? this._parent.nextChild(this.index + 1, 1, 0, 4) : null
      }
      get prevSibling() {
        return this._parent && this.index >= 0 ? this._parent.nextChild(this.index - 1, -1, 0, 4) : null
      }
      get tree() {
        return this._tree
      }
      toTree() {
        return this._tree
      }
      toString() {
        return this._tree.toString()
      }
    }

    function vp(pp, op, gp, Zp) {
      let Tp = pp.cursor(),
        zp = [];
      if (!Tp.firstChild()) return zp;
      if (null != gp)
        for (let Op = !1; !Op;)
          if (Op = Tp.type.is(gp), !Tp.nextSibling()) return zp;
      for (;;) {
        if (null != Zp && Tp.type.is(Zp)) return zp;
        if (Tp.type.is(op) && zp.push(Tp.node), !Tp.nextSibling()) return null == Zp ? zp : []
      }
    }

    function Sp(pp, op) {
      let gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : op.length - 1;
      for (let Zp = pp; gp >= 0; Zp = Zp.parent) {
        if (!Zp) return !1;
        if (!Zp.type.isAnonymous) {
          if (op[gp] && op[gp] != Zp.name) return !1;
          gp--
        }
      }
      return !0
    }
    class Rp {
      constructor(pp, op, gp, Zp) {
        this.parent = pp, this.buffer = op, this.index = gp, this.start = Zp
      }
    }
    class Fp extends dp {
      get name() {
        return this.type.name
      }
      get from() {
        return this.context.start + this.context.buffer.buffer[this.index + 1]
      }
      get to() {
        return this.context.start + this.context.buffer.buffer[this.index + 2]
      }
      constructor(pp, op, gp) {
        super(), this.context = pp, this._parent = op, this.index = gp, this.type = pp.buffer.set.types[pp.buffer.buffer[gp]]
      }
      child(pp, op, gp) {
        let {
          buffer: Zp
        } = this.context, Tp = Zp.findChild(this.index + 4, Zp.buffer[this.index + 3], pp, op - this.context.start, gp);
        return Tp < 0 ? null : new Fp(this.context, this, Tp)
      }
      get firstChild() {
        return this.child(1, 0, 4)
      }
      get lastChild() {
        return this.child(-1, 0, 4)
      }
      childAfter(pp) {
        return this.child(1, pp, 2)
      }
      childBefore(pp) {
        return this.child(-1, pp, -2)
      }
      prop(pp) {
        return this.type.prop(pp)
      }
      enter(pp, op) {
        if ((arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0) & jp.ExcludeBuffers) return null;
        let {
          buffer: gp
        } = this.context, Zp = gp.findChild(this.index + 4, gp.buffer[this.index + 3], op > 0 ? 1 : -1, pp - this.context.start, op);
        return Zp < 0 ? null : new Fp(this.context, this, Zp)
      }
      get parent() {
        return this._parent || this.context.parent.nextSignificantParent()
      }
      externalSibling(pp) {
        return this._parent ? null : this.context.parent.nextChild(this.context.index + pp, pp, 0, 4)
      }
      get nextSibling() {
        let {
          buffer: pp
        } = this.context, op = pp.buffer[this.index + 3];
        return op < (this._parent ? pp.buffer[this._parent.index + 3] : pp.buffer.length) ? new Fp(this.context, this._parent, op) : this.externalSibling(1)
      }
      get prevSibling() {
        let {
          buffer: pp
        } = this.context, op = this._parent ? this._parent.index + 4 : 0;
        return this.index == op ? this.externalSibling(-1) : new Fp(this.context, this._parent, pp.findChild(op, this.index, -1, 0, 4))
      }
      get tree() {
        return null
      }
      toTree() {
        let pp = [],
          op = [],
          {
            buffer: gp
          } = this.context,
          Zp = this.index + 4,
          Tp = gp.buffer[this.index + 3];
        if (Tp > Zp) {
          let zp = gp.buffer[this.index + 1];
          pp.push(gp.slice(Zp, Tp, zp)), op.push(0)
        }
        return new qp(this.type, pp, op, this.to - this.from)
      }
      toString() {
        return this.context.buffer.childString(this.index)
      }
    }

    function Ap(pp) {
      if (!pp.length) return null;
      let op = 0,
        gp = pp[0];
      for (let zp = 1; zp < pp.length; zp++) {
        let Zp = pp[zp];
        (Zp.from > gp.from || Zp.to < gp.to) && (gp = Zp, op = zp)
      }
      let Zp = gp instanceof Vp && gp.index < 0 ? null : gp.parent,
        Tp = pp.slice();
      return Zp ? Tp[op] = Zp : Tp.splice(op, 1), new yp(Tp, gp)
    }
    class yp {
      constructor(pp, op) {
        this.heads = pp, this.node = op
      }
      get next() {
        return Ap(this.heads)
      }
    }
    class sp {
      get name() {
        return this.type.name
      }
      constructor(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (this.buffer = null, this.stack = [], this.index = 0, this.bufferNode = null, this.mode = op & ~jp.EnterBracketed, pp instanceof Vp) this.yieldNode(pp);
        else {
          this._tree = pp.context.parent, this.buffer = pp.context;
          for (let op = pp._parent; op; op = op._parent) this.stack.unshift(op.index);
          this.bufferNode = pp, this.yieldBuf(pp.index)
        }
      }
      yieldNode(pp) {
        return !!pp && (this._tree = pp, this.type = pp.type, this.from = pp.from, this.to = pp.to, !0)
      }
      yieldBuf(pp, op) {
        this.index = pp;
        let {
          start: gp,
          buffer: Zp
        } = this.buffer;
        return this.type = op || Zp.set.types[Zp.buffer[pp]], this.from = gp + Zp.buffer[pp + 1], this.to = gp + Zp.buffer[pp + 2], !0
      }
      yield(pp) {
        return !!pp && (pp instanceof Vp ? (this.buffer = null, this.yieldNode(pp)) : (this.buffer = pp.context, this.yieldBuf(pp.index, pp.type)))
      }
      toString() {
        return this.buffer ? this.buffer.buffer.childString(this.index) : this._tree.toString()
      }
      enterChild(pp, op, gp) {
        if (!this.buffer) return this.yield(this._tree.nextChild(pp < 0 ? this._tree._tree.children.length - 1 : 0, pp, op, gp, this.mode));
        let {
          buffer: Zp
        } = this.buffer, Tp = Zp.findChild(this.index + 4, Zp.buffer[this.index + 3], pp, op - this.buffer.start, gp);
        return !(Tp < 0) && (this.stack.push(this.index), this.yieldBuf(Tp))
      }
      firstChild() {
        return this.enterChild(1, 0, 4)
      }
      lastChild() {
        return this.enterChild(-1, 0, 4)
      }
      childAfter(pp) {
        return this.enterChild(1, pp, 2)
      }
      childBefore(pp) {
        return this.enterChild(-1, pp, -2)
      }
      enter(pp, op) {
        let gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.mode;
        return this.buffer ? !(gp & jp.ExcludeBuffers) && this.enterChild(1, pp, op) : this.yield(this._tree.enter(pp, op, gp))
      }
      parent() {
        if (!this.buffer) return this.yieldNode(this.mode & jp.IncludeAnonymous ? this._tree._parent : this._tree.parent);
        if (this.stack.length) return this.yieldBuf(this.stack.pop());
        let pp = this.mode & jp.IncludeAnonymous ? this.buffer.parent : this.buffer.parent.nextSignificantParent();
        return this.buffer = null, this.yieldNode(pp)
      }
      sibling(pp) {
        if (!this.buffer) return !!this._tree._parent && this.yield(this._tree.index < 0 ? null : this._tree._parent.nextChild(this._tree.index + pp, pp, 0, 4, this.mode));
        let {
          buffer: op
        } = this.buffer, gp = this.stack.length - 1;
        if (pp < 0) {
          let pp = gp < 0 ? 0 : this.stack[gp] + 4;
          if (this.index != pp) return this.yieldBuf(op.findChild(pp, this.index, -1, 0, 4))
        } else {
          let pp = op.buffer[this.index + 3];
          if (pp < (gp < 0 ? op.buffer.length : op.buffer[this.stack[gp] + 3])) return this.yieldBuf(pp)
        }
        return gp < 0 && this.yield(this.buffer.parent.nextChild(this.buffer.index + pp, pp, 0, 4, this.mode))
      }
      nextSibling() {
        return this.sibling(1)
      }
      prevSibling() {
        return this.sibling(-1)
      }
      atLastNode(pp) {
        let op, gp, {
          buffer: Zp
        } = this;
        if (Zp) {
          if (pp > 0) {
            if (this.index < Zp.buffer.buffer.length) return !1
          } else
            for (let pp = 0; pp < this.index; pp++)
              if (Zp.buffer.buffer[pp + 3] < this.index) return !1;
          ({
            index: op,
            parent: gp
          } = Zp)
        } else({
          index: op,
          _parent: gp
        } = this._tree);
        for (; gp;
          ({
            index: op,
            _parent: gp
          } = gp))
          if (op > -1)
            for (let Zp = op + pp, Tp = pp < 0 ? -1 : gp._tree.children.length; Zp != Tp; Zp += pp) {
              let pp = gp._tree.children[Zp];
              if (this.mode & jp.IncludeAnonymous || pp instanceof ip || !pp.type.isAnonymous || Jp(pp)) return !1
            }
        return !0
      }
      move(pp, op) {
        if (op && this.enterChild(pp, 0, 4)) return !0;
        for (;;) {
          if (this.sibling(pp)) return !0;
          if (this.atLastNode(pp) || !this.parent()) return !1
        }
      }
      next() {
        let pp = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return this.move(1, pp)
      }
      prev() {
        let pp = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return this.move(-1, pp)
      }
      moveTo(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        for (;
          (this.from == this.to || (op < 1 ? this.from >= pp : this.from > pp) || (op > -1 ? this.to <= pp : this.to < pp)) && this.parent(););
        for (; this.enterChild(1, pp, op););
        return this
      }
      get node() {
        if (!this.buffer) return this._tree;
        let pp = this.bufferNode,
          op = null,
          gp = 0;
        if (pp && pp.context == this.buffer) pp: for (let Zp = this.index, Tp = this.stack.length; Tp >= 0;) {
          for (let zp = pp; zp; zp = zp._parent)
            if (zp.index == Zp) {
              if (Zp == this.index) return zp;
              op = zp, gp = Tp + 1;
              break pp
            } Zp = this.stack[--Tp]
        }
        for (let Zp = gp; Zp < this.stack.length; Zp++) op = new Fp(this.buffer, op, this.stack[Zp]);
        return this.bufferNode = new Fp(this.buffer, op, this.index)
      }
      get tree() {
        return this.buffer ? null : this._tree._tree
      }
      iterate(pp, op) {
        for (let gp = 0;;) {
          let Zp = !1;
          if (this.type.isAnonymous || !1 !== pp(this)) {
            if (this.firstChild()) {
              gp++;
              continue
            }
            this.type.isAnonymous || (Zp = !0)
          }
          for (;;) {
            if (Zp && op && op(this), Zp = this.type.isAnonymous, !gp) return;
            if (this.nextSibling()) break;
            this.parent(), gp--, Zp = !0
          }
        }
      }
      matchContext(pp) {
        if (!this.buffer) return Sp(this.node.parent, pp);
        let {
          buffer: op
        } = this.buffer, {
          types: gp
        } = op.set;
        for (let Zp = pp.length - 1, Tp = this.stack.length - 1; Zp >= 0; Tp--) {
          if (Tp < 0) return Sp(this._tree, pp, Zp);
          let zp = gp[op.buffer[this.stack[Tp]]];
          if (!zp.isAnonymous) {
            if (pp[Zp] && pp[Zp] != zp.name) return !1;
            Zp--
          }
        }
        return !0
      }
    }

    function Jp(pp) {
      return pp.children.some((pp => pp instanceof ip || !pp.type.isAnonymous || Jp(pp)))
    }
    const Lp = new WeakMap;

    function kp(pp, op) {
      if (!pp.isAnonymous || op instanceof ip || op.type != pp) return 1;
      let gp = Lp.get(op);
      if (null == gp) {
        gp = 1;
        for (let Zp of op.children) {
          if (Zp.type != pp || !(Zp instanceof qp)) {
            gp = 1;
            break
          }
          gp += kp(pp, Zp)
        }
        Lp.set(op, gp)
      }
      return gp
    }

    function Mp(pp, op, gp, Zp, Tp, zp, Op, Dp, ap) {
      let Bp = 0;
      for (let jp = Zp; jp < Tp; jp++) Bp += kp(pp, op[jp]);
      let Ip = Math.ceil(1.5 * Bp / 8),
        lp = [],
        bp = [];
      return function op(gp, Zp, Tp, Op, Dp) {
        for (let Bp = Tp; Bp < Op;) {
          let Tp = Bp,
            jp = Zp[Bp],
            qp = kp(pp, gp[Bp]);
          for (Bp++; Bp < Op; Bp++) {
            let op = kp(pp, gp[Bp]);
            if (qp + op >= Ip) break;
            qp += op
          }
          if (Bp == Tp + 1) {
            if (qp > Ip) {
              let pp = gp[Tp];
              op(pp.children, pp.positions, 0, pp.children.length, Zp[Tp] + Dp);
              continue
            }
            lp.push(gp[Tp])
          } else {
            let op = Zp[Bp - 1] + gp[Bp - 1].length - jp;
            lp.push(Mp(pp, gp, Zp, Tp, Bp, jp, op, null, ap))
          }
          bp.push(jp + Dp - zp)
        }
      }(op, gp, Zp, Tp, 0), (Dp || ap)(lp, bp, Op)
    }
    class np {
      constructor() {
        this.map = new WeakMap
      }
      setBuffer(pp, op, gp) {
        let Zp = this.map.get(pp);
        Zp || this.map.set(pp, Zp = new Map), Zp.set(op, gp)
      }
      getBuffer(pp, op) {
        let gp = this.map.get(pp);
        return gp && gp.get(op)
      }
      set(pp, op) {
        pp instanceof Fp ? this.setBuffer(pp.context.buffer, pp.index, op) : pp instanceof Vp && this.map.set(pp.tree, op)
      }
      get(pp) {
        return pp instanceof Fp ? this.getBuffer(pp.context.buffer, pp.index) : pp instanceof Vp ? this.map.get(pp.tree) : void 0
      }
      cursorSet(pp, op) {
        pp.buffer ? this.setBuffer(pp.buffer.buffer, pp.index, op) : this.map.set(pp.tree, op)
      }
      cursorGet(pp) {
        return pp.buffer ? this.getBuffer(pp.buffer.buffer, pp.index) : this.map.get(pp.tree)
      }
    }
    class Xp {
      constructor(pp, op, gp, Zp) {
        let Tp = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          zp = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        this.from = pp, this.to = op, this.tree = gp, this.offset = Zp, this.open = (Tp ? 1 : 0) | (zp ? 2 : 0)
      }
      get openStart() {
        return (1 & this.open) > 0
      }
      get openEnd() {
        return (2 & this.open) > 0
      }
      static addTree(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
          gp = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          Zp = [new Xp(0, pp.length, pp, 0, !1, gp)];
        for (let Tp of op) Tp.to > pp.length && Zp.push(Tp);
        return Zp
      }
      static applyChanges(pp, op) {
        let gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 128;
        if (!op.length) return pp;
        let Zp = [],
          Tp = 1,
          zp = pp.length ? pp[0] : null;
        for (let Op = 0, Dp = 0, ap = 0;; Op++) {
          let Bp = Op < op.length ? op[Op] : null,
            Ip = Bp ? Bp.fromA : 1e9;
          if (Ip - Dp >= gp)
            for (; zp && zp.from < Ip;) {
              let op = zp;
              if (Dp >= op.from || Ip <= op.to || ap) {
                let pp = Math.max(op.from, Dp) - ap,
                  gp = Math.min(op.to, Ip) - ap;
                op = pp >= gp ? null : new Xp(pp, gp, op.tree, op.offset + ap, Op > 0, !!Bp)
              }
              if (op && Zp.push(op), zp.to > Ip) break;
              zp = Tp < pp.length ? pp[Tp++] : null
            }
          if (!Bp) break;
          Dp = Bp.toA, ap = Bp.toA - Bp.toB
        }
        return Zp
      }
    }
    class mp {
      startParse(pp, op, gp) {
        return "string" == typeof pp && (pp = new Wp(pp)), gp = gp ? gp.length ? gp.map((pp => new zp(pp.from, pp.to))) : [new zp(0, 0)] : [new zp(0, pp.length)], this.createParse(pp, op || [], gp)
      }
      parse(pp, op, gp) {
        let Zp = this.startParse(pp, op, gp);
        for (;;) {
          let pp = Zp.advance();
          if (pp) return pp
        }
      }
    }
    class Wp {
      constructor(pp) {
        this.string = pp
      }
      get length() {
        return this.string.length
      }
      chunk(pp) {
        return this.string.slice(pp)
      }
      get lineChunks() {
        return !1
      }
      read(pp, op) {
        return this.string.slice(pp, op)
      }
    }
    new Op({
      perNode: !0
    })
  },
  54638: (pp, op, gp) => {
    gp.d(op, {
      d: () => bp,
      e: () => ap,
      f: () => lp,
      i: () => Lp
    });
    var Zp = gp(54631);
    let Tp = 0;
    class zp {
      constructor(pp, op, gp, Zp) {
        this.name = pp, this.set = op, this.base = gp, this.modified = Zp, this.id = Tp++
      }
      toString() {
        let {
          name: pp
        } = this;
        for (let op of this.modified) op.name && (pp = `${op.name}(${pp})`);
        return pp
      }
      static define(pp, op) {
        let gp = "string" == typeof pp ? pp : "?";
        if (pp instanceof zp && (op = pp), null === op || void 0 === op ? void 0 : op.base) throw new Error("Can not derive from a modified tag");
        let Zp = new zp(gp, [], null, []);
        if (Zp.set.push(Zp), op)
          for (let Tp of op.set) Zp.set.push(Tp);
        return Zp
      }
      static defineModifier(pp) {
        let op = new Dp(pp);
        return pp => pp.modified.indexOf(op) > -1 ? pp : Dp.get(pp.base || pp, pp.modified.concat(op).sort(((pp, op) => pp.id - op.id)))
      }
    }
    let Op = 0;
    class Dp {
      constructor(pp) {
        this.name = pp, this.instances = [], this.id = Op++
      }
      static get(pp, op) {
        if (!op.length) return pp;
        let gp = op[0].instances.find((gp => {
          return gp.base == pp && (Zp = op, Tp = gp.modified, Zp.length == Tp.length && Zp.every(((pp, op) => pp == Tp[op])));
          var Zp, Tp
        }));
        if (gp) return gp;
        let Zp = [],
          Tp = new zp(pp.name, Zp, pp, op);
        for (let zp of op) zp.instances.push(Tp);
        let Op = function(pp) {
          let op = [
            []
          ];
          for (let gp = 0; gp < pp.length; gp++)
            for (let Zp = 0, Tp = op.length; Zp < Tp; Zp++) op.push(op[Zp].concat(pp[gp]));
          return op.sort(((pp, op) => op.length - pp.length))
        }(op);
        for (let zp of pp.set)
          if (!zp.modified.length)
            for (let pp of Op) Zp.push(Dp.get(zp, pp));
        return Tp
      }
    }

    function ap(pp) {
      let op = Object.create(null);
      for (let gp in pp) {
        let Zp = pp[gp];
        Array.isArray(Zp) || (Zp = [Zp]);
        for (let pp of gp.split(" "))
          if (pp) {
            let gp = [],
              Tp = 2,
              zp = pp;
            for (let op = 0;;) {
              if ("..." == zp && op > 0 && op + 3 == pp.length) {
                Tp = 1;
                break
              }
              let Zp = /^"(?:[^"\\]|\\.)*?"|[^\/!]+/.exec(zp);
              if (!Zp) throw new RangeError("Invalid path: " + pp);
              if (gp.push("*" == Zp[0] ? "" : '"' == Zp[0][0] ? JSON.parse(Zp[0]) : Zp[0]), op += Zp[0].length, op == pp.length) break;
              let Op = pp[op++];
              if (op == pp.length && "!" == Op) {
                Tp = 0;
                break
              }
              if ("/" != Op) throw new RangeError("Invalid path: " + pp);
              zp = pp.slice(op)
            }
            let Op = gp.length - 1,
              Dp = gp[Op];
            if (!Dp) throw new RangeError("Invalid path: " + pp);
            let ap = new Ip(Zp, Tp, Op > 0 ? gp.slice(0, Op) : null);
            op[Dp] = ap.sort(op[Dp])
          }
      }
      return Bp.add(op)
    }
    const Bp = new Zp.g({
      combine(pp, op) {
        let gp, Zp, Tp;
        for (; pp || op;) {
          if (!pp || op && pp.depth >= op.depth ? (Tp = op, op = op.next) : (Tp = pp, pp = pp.next), gp && gp.mode == Tp.mode && !Tp.context && !gp.context) continue;
          let zp = new Ip(Tp.tags, Tp.mode, Tp.context);
          gp ? gp.next = zp : Zp = zp, gp = zp
        }
        return Zp
      }
    });
    class Ip {
      constructor(pp, op, gp, Zp) {
        this.tags = pp, this.mode = op, this.context = gp, this.next = Zp
      }
      get opaque() {
        return 0 == this.mode
      }
      get inherit() {
        return 1 == this.mode
      }
      sort(pp) {
        return !pp || pp.depth < this.depth ? (this.next = pp, this) : (pp.next = this.sort(pp.next), pp)
      }
      get depth() {
        return this.context ? this.context.length : 0
      }
    }

    function lp(pp, op) {
      let gp = Object.create(null);
      for (let zp of pp)
        if (Array.isArray(zp.tag))
          for (let pp of zp.tag) gp[pp.id] = zp.class;
        else gp[zp.tag.id] = zp.class;
      let {
        scope: Zp,
        all: Tp = null
      } = op || {};
      return {
        style: pp => {
          let op = Tp;
          for (let Zp of pp)
            for (let pp of Zp.set) {
              let Zp = gp[pp.id];
              if (Zp) {
                op = op ? op + " " + Zp : Zp;
                break
              }
            }
          return op
        },
        scope: Zp
      }
    }

    function bp(pp, op, gp) {
      let Zp = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        Tp = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : pp.length,
        zp = new jp(Zp, Array.isArray(op) ? op : [op], gp);
      zp.highlightRange(pp.cursor(), Zp, Tp, "", zp.highlighters), zp.flush(Tp)
    }
    Ip.empty = new Ip([], 2, null);
    class jp {
      constructor(pp, op, gp) {
        this.at = pp, this.highlighters = op, this.span = gp, this.class = ""
      }
      startSpan(pp, op) {
        op != this.class && (this.flush(pp), pp > this.at && (this.at = pp), this.class = op)
      }
      flush(pp) {
        pp > this.at && this.class && this.span(this.at, pp, this.class)
      }
      highlightRange(pp, op, gp, Tp, zp) {
        let {
          type: Op,
          from: Dp,
          to: ap
        } = pp;
        if (Dp >= gp || ap <= op) return;
        Op.isTop && (zp = this.highlighters.filter((pp => !pp.scope || pp.scope(Op))));
        let lp = Tp,
          bp = function(pp) {
            let op = pp.type.prop(Bp);
            for (; op && op.context && !pp.matchContext(op.context);) op = op.next;
            return op || null
          }(pp) || Ip.empty,
          jp = function(pp, op) {
            let gp = null;
            for (let Zp of pp) {
              let pp = Zp.style(op);
              pp && (gp = gp ? gp + " " + pp : pp)
            }
            return gp
          }(zp, bp.tags);
        if (jp && (lp && (lp += " "), lp += jp, 1 == bp.mode && (Tp += (Tp ? " " : "") + jp)), this.startSpan(Math.max(op, Dp), lp), bp.opaque) return;
        let qp = pp.tree && pp.tree.prop(Zp.g.mounted);
        if (qp && qp.overlay) {
          let Zp = pp.node.enter(qp.overlay[0].from + Dp, 1),
            Op = this.highlighters.filter((pp => !pp.scope || pp.scope(qp.tree.type))),
            Bp = pp.firstChild();
          for (let Ip = 0, bp = Dp;; Ip++) {
            let jp = Ip < qp.overlay.length ? qp.overlay[Ip] : null,
              Cp = jp ? jp.from + Dp : ap,
              ip = Math.max(op, bp),
              Up = Math.min(gp, Cp);
            if (ip < Up && Bp)
              for (; pp.from < Up && (this.highlightRange(pp, ip, Up, Tp, zp), this.startSpan(Math.min(Up, pp.to), lp), !(pp.to >= Cp) && pp.nextSibling()););
            if (!jp || Cp > gp) break;
            bp = jp.to + Dp, bp > op && (this.highlightRange(Zp.cursor(), Math.max(op, jp.from + Dp), Math.min(gp, bp), "", Op), this.startSpan(Math.min(gp, bp), lp))
          }
          Bp && pp.parent()
        } else if (pp.firstChild()) {
          qp && (Tp = "");
          do {
            if (!(pp.to <= op)) {
              if (pp.from >= gp) break;
              this.highlightRange(pp, op, gp, Tp, zp), this.startSpan(Math.min(gp, pp.to), lp)
            }
          } while (pp.nextSibling());
          pp.parent()
        }
      }
    }
    const qp = zp.define,
      Cp = qp(),
      ip = qp(),
      Up = qp(ip),
      rp = qp(ip),
      dp = qp(),
      Vp = qp(dp),
      vp = qp(dp),
      Sp = qp(),
      Rp = qp(Sp),
      Fp = qp(),
      Ap = qp(),
      yp = qp(),
      sp = qp(yp),
      Jp = qp(),
      Lp = {
        comment: Cp,
        lineComment: qp(Cp),
        blockComment: qp(Cp),
        docComment: qp(Cp),
        name: ip,
        variableName: qp(ip),
        typeName: Up,
        tagName: qp(Up),
        propertyName: rp,
        attributeName: qp(rp),
        className: qp(ip),
        labelName: qp(ip),
        namespace: qp(ip),
        macroName: qp(ip),
        literal: dp,
        string: Vp,
        docString: qp(Vp),
        character: qp(Vp),
        attributeValue: qp(Vp),
        number: vp,
        integer: qp(vp),
        float: qp(vp),
        bool: qp(dp),
        regexp: qp(dp),
        escape: qp(dp),
        color: qp(dp),
        url: qp(dp),
        keyword: Fp,
        self: qp(Fp),
        null: qp(Fp),
        atom: qp(Fp),
        unit: qp(Fp),
        modifier: qp(Fp),
        operatorKeyword: qp(Fp),
        controlKeyword: qp(Fp),
        definitionKeyword: qp(Fp),
        moduleKeyword: qp(Fp),
        operator: Ap,
        derefOperator: qp(Ap),
        arithmeticOperator: qp(Ap),
        logicOperator: qp(Ap),
        bitwiseOperator: qp(Ap),
        compareOperator: qp(Ap),
        updateOperator: qp(Ap),
        definitionOperator: qp(Ap),
        typeOperator: qp(Ap),
        controlOperator: qp(Ap),
        punctuation: yp,
        separator: qp(yp),
        bracket: sp,
        angleBracket: qp(sp),
        squareBracket: qp(sp),
        paren: qp(sp),
        brace: qp(sp),
        content: Sp,
        heading: Rp,
        heading1: qp(Rp),
        heading2: qp(Rp),
        heading3: qp(Rp),
        heading4: qp(Rp),
        heading5: qp(Rp),
        heading6: qp(Rp),
        contentSeparator: qp(Sp),
        list: qp(Sp),
        quote: qp(Sp),
        emphasis: qp(Sp),
        strong: qp(Sp),
        link: qp(Sp),
        monospace: qp(Sp),
        strikethrough: qp(Sp),
        inserted: qp(),
        deleted: qp(),
        changed: qp(),
        invalid: qp(),
        meta: Jp,
        documentMeta: qp(Jp),
        annotation: qp(Jp),
        processingInstruction: qp(Jp),
        definition: zp.defineModifier("definition"),
        constant: zp.defineModifier("constant"),
        function: zp.defineModifier("function"),
        standard: zp.defineModifier("standard"),
        local: zp.defineModifier("local"),
        special: zp.defineModifier("special")
      };
    for (let kp in Lp) {
      let pp = Lp[kp];
      pp instanceof zp && (pp.name = kp)
    }
    lp([{
      tag: Lp.link,
      class: "tok-link"
    }, {
      tag: Lp.heading,
      class: "tok-heading"
    }, {
      tag: Lp.emphasis,
      class: "tok-emphasis"
    }, {
      tag: Lp.strong,
      class: "tok-strong"
    }, {
      tag: Lp.keyword,
      class: "tok-keyword"
    }, {
      tag: Lp.atom,
      class: "tok-atom"
    }, {
      tag: Lp.bool,
      class: "tok-bool"
    }, {
      tag: Lp.url,
      class: "tok-url"
    }, {
      tag: Lp.labelName,
      class: "tok-labelName"
    }, {
      tag: Lp.inserted,
      class: "tok-inserted"
    }, {
      tag: Lp.deleted,
      class: "tok-deleted"
    }, {
      tag: Lp.literal,
      class: "tok-literal"
    }, {
      tag: Lp.string,
      class: "tok-string"
    }, {
      tag: Lp.number,
      class: "tok-number"
    }, {
      tag: [Lp.regexp, Lp.escape, Lp.special(Lp.string)],
      class: "tok-string2"
    }, {
      tag: Lp.variableName,
      class: "tok-variableName"
    }, {
      tag: Lp.local(Lp.variableName),
      class: "tok-variableName tok-local"
    }, {
      tag: Lp.definition(Lp.variableName),
      class: "tok-variableName tok-definition"
    }, {
      tag: Lp.special(Lp.variableName),
      class: "tok-variableName2"
    }, {
      tag: Lp.definition(Lp.propertyName),
      class: "tok-propertyName tok-definition"
    }, {
      tag: Lp.typeName,
      class: "tok-typeName"
    }, {
      tag: Lp.namespace,
      class: "tok-namespace"
    }, {
      tag: Lp.className,
      class: "tok-className"
    }, {
      tag: Lp.macroName,
      class: "tok-macroName"
    }, {
      tag: Lp.propertyName,
      class: "tok-propertyName"
    }, {
      tag: Lp.operator,
      class: "tok-operator"
    }, {
      tag: Lp.comment,
      class: "tok-comment"
    }, {
      tag: Lp.meta,
      class: "tok-meta"
    }, {
      tag: Lp.invalid,
      class: "tok-invalid"
    }, {
      tag: Lp.punctuation,
      class: "tok-punctuation"
    }])
  },
  54645: (pp, op, gp) => {
    gp.d(op, {
      c: () => Dp.h,
      e: () => Op.z,
      i: () => Op.O,
      m: () => Op.S,
      p: () => Dp.o,
      q: () => yg,
      t: () => Dp.P,
      v: () => Dp.kb
    });
    var Zp = gp(1863),
      Tp = gp(1861),
      zp = gp(64),
      Op = gp(54601),
      Dp = gp(54607),
      ap = gp(54629),
      Bp = gp(54631);

    function Ip(pp, op) {
      return gp => {
        let {
          state: Zp,
          dispatch: Tp
        } = gp;
        if (Zp.readOnly) return !1;
        let zp = pp(op, Zp);
        return !!zp && (Tp(Zp.update(zp)), !0)
      }
    }
    const lp = Ip(Up, 0),
      bp = Ip(ip, 0),
      jp = Ip(((pp, op) => ip(pp, op, function(pp) {
        let op = [];
        for (let gp of pp.selection.tl) {
          let Zp = pp.doc.lineAt(gp.from),
            Tp = gp.to <= Zp.to ? Zp : pp.doc.lineAt(gp.to);
          Tp.from > Zp.from && Tp.from == gp.to && (Tp = gp.to == Zp.to + 1 ? Zp : pp.doc.lineAt(gp.to - 1));
          let zp = op.length - 1;
          zp >= 0 && op[zp].to > Zp.from ? op[zp].to = Tp.to : op.push({
            from: Zp.from + /^\s*/.exec(Zp.text)[0].length,
            to: Tp.to
          })
        }
        return op
      }(op))), 0);

    function qp(pp, op) {
      let gp = pp.languageDataAt("commentTokens", op, 1);
      return gp.length ? gp[0] : {}
    }
    const Cp = 50;

    function ip(pp, op) {
      let gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : op.selection.tl,
        Zp = gp.map((pp => qp(op, pp.from).block));
      if (!Zp.every((pp => pp))) return null;
      let Tp = gp.map(((pp, gp) => function(pp, op, gp, Zp) {
        let Tp, zp, {
            open: Op,
            close: Dp
          } = op,
          ap = pp.sliceDoc(gp - Cp, gp),
          Bp = pp.sliceDoc(Zp, Zp + Cp),
          Ip = /\s*$/.exec(ap)[0].length,
          lp = /^\s*/.exec(Bp)[0].length,
          bp = ap.length - Ip;
        if (ap.slice(bp - Op.length, bp) == Op && Bp.slice(lp, lp + Dp.length) == Dp) return {
          open: {
            pos: gp - Ip,
            margin: Ip && 1
          },
          close: {
            pos: Zp + lp,
            margin: lp && 1
          }
        };
        Zp - gp <= 2 * Cp ? Tp = zp = pp.sliceDoc(gp, Zp) : (Tp = pp.sliceDoc(gp, gp + Cp), zp = pp.sliceDoc(Zp - Cp, Zp));
        let jp = /^\s*/.exec(Tp)[0].length,
          qp = /\s*$/.exec(zp)[0].length,
          ip = zp.length - qp - Dp.length;
        return Tp.slice(jp, jp + Op.length) == Op && zp.slice(ip, ip + Dp.length) == Dp ? {
          open: {
            pos: gp + jp + Op.length,
            margin: /\s/.test(Tp.charAt(jp + Op.length)) ? 1 : 0
          },
          close: {
            pos: Zp - qp - Dp.length,
            margin: /\s/.test(zp.charAt(ip - 1)) ? 1 : 0
          }
        } : null
      }(op, Zp[gp], pp.from, pp.to)));
      if (2 != pp && !Tp.every((pp => pp))) return {
        changes: op.changes(gp.map(((pp, op) => Tp[op] ? [] : [{
          from: pp.from,
          insert: Zp[op].open + " "
        }, {
          from: pp.to,
          insert: " " + Zp[op].close
        }])))
      };
      if (1 != pp && Tp.some((pp => pp))) {
        let pp = [];
        for (let op, gp = 0; gp < Tp.length; gp++)
          if (op = Tp[gp]) {
            let Tp = Zp[gp],
              {
                open: zp,
                close: Op
              } = op;
            pp.push({
              from: zp.pos - Tp.open.length,
              to: zp.pos + zp.margin
            }, {
              from: Op.pos - Op.margin,
              to: Op.pos + Tp.close.length
            })
          } return {
          changes: pp
        }
      }
      return null
    }

    function Up(pp, op) {
      let gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : op.selection.tl,
        Zp = [],
        Tp = -1;
      pp: for (let {
          from: zp,
          to: Op
        }
        of gp) {
        let pp, gp = Zp.length,
          Dp = 1e9;
        for (let ap = zp; ap <= Op;) {
          let gp = op.doc.lineAt(ap);
          if (void 0 == pp && (pp = qp(op, gp.from).line, !pp)) continue pp;
          if (gp.from > Tp && (zp == Op || Op > gp.from)) {
            Tp = gp.from;
            let op = /^\s*/.exec(gp.text)[0].length,
              zp = op == gp.length,
              Op = gp.text.slice(op, op + pp.length) == pp ? op : -1;
            op < gp.text.length && op < Dp && (Dp = op), Zp.push({
              line: gp,
              comment: Op,
              token: pp,
              indent: op,
              empty: zp,
              single: !1
            })
          }
          ap = gp.to + 1
        }
        if (Dp < 1e9)
          for (let op = gp; op < Zp.length; op++) Zp[op].indent < Zp[op].line.text.length && (Zp[op].indent = Dp);
        Zp.length == gp + 1 && (Zp[gp].single = !0)
      }
      if (2 != pp && Zp.some((pp => pp.comment < 0 && (!pp.empty || pp.single)))) {
        let pp = [];
        for (let {
            line: op,
            token: Tp,
            indent: zp,
            empty: Op,
            single: Dp
          }
          of Zp) !Dp && Op || pp.push({
          from: op.from + zp,
          insert: Tp + " "
        });
        let gp = op.changes(pp);
        return {
          changes: gp,
          selection: op.selection.map(gp, 1)
        }
      }
      if (1 != pp && Zp.some((pp => pp.comment >= 0))) {
        let pp = [];
        for (let {
            line: op,
            comment: gp,
            token: Tp
          }
          of Zp)
          if (gp >= 0) {
            let Zp = op.from + gp,
              zp = Zp + Tp.length;
            " " == op.text[zp - op.from] && zp++, pp.push({
              from: Zp,
              to: zp
            })
          } return {
          changes: pp
        }
      }
      return null
    }
    const rp = Op.e.define(),
      dp = Op.e.define(),
      Vp = Op.t.define(),
      vp = Op.t.define({
        combine: pp => (0, Op.gb)(pp, {
          minDepth: 100,
          newGroupDelay: 500,
          joinToEvent: (pp, op) => op
        }, {
          minDepth: Math.max,
          newGroupDelay: Math.min,
          joinToEvent: (pp, op) => (gp, Zp) => pp(gp, Zp) || op(gp, Zp)
        })
      }),
      Sp = Op.S.define({
        create: () => wp.empty,
        update(pp, op) {
          let gp = op.state.facet(vp),
            Zp = op.annotation(rp);
          if (Zp) {
            let Tp = Jp.fromTransaction(op, Zp.selection),
              zp = Zp.side,
              Op = 0 == zp ? pp.undone : pp.done;
            return Op = Tp ? Lp(Op, Op.length, gp.minDepth, Tp) : Xp(Op, op.startState.selection), new wp(0 == zp ? Zp.rest : Op, 0 == zp ? Op : Zp.rest)
          }
          let Tp = op.annotation(dp);
          if ("full" != Tp && "before" != Tp || (pp = pp.isolate()), !1 === op.annotation(Op.W.addToHistory)) return op.changes.empty ? pp : pp.addMapping(op.changes.desc);
          let zp = Jp.fromTransaction(op),
            Dp = op.annotation(Op.W.time),
            ap = op.annotation(Op.W.userEvent);
          return zp ? pp = pp.addChanges(zp, Dp, ap, gp, op) : op.selection && (pp = pp.addSelection(op.startState.selection, Dp, ap, gp.newGroupDelay)), "full" != Tp && "after" != Tp || (pp = pp.isolate()), pp
        },
        toJSON: pp => ({
          done: pp.done.map((pp => pp.toJSON())),
          undone: pp.undone.map((pp => pp.toJSON()))
        }),
        fromJSON: pp => new wp(pp.done.map(Jp.fromJSON), pp.undone.map(Jp.fromJSON))
      });

    function Rp(pp, op) {
      return function(gp) {
        let {
          state: Zp,
          dispatch: Tp
        } = gp;
        if (!op && Zp.readOnly) return !1;
        let zp = Zp.field(Sp, !1);
        if (!zp) return !1;
        let Op = zp.pop(pp, Zp, op);
        return !!Op && (Tp(Op), !0)
      }
    }
    const Fp = Rp(0, !1),
      Ap = Rp(1, !1),
      yp = Rp(0, !0),
      sp = Rp(1, !0);
    class Jp {
      constructor(pp, op, gp, Zp, Tp) {
        this.changes = pp, this.effects = op, this.mapped = gp, this.startSelection = Zp, this.selectionsAfter = Tp
      }
      setSelAfter(pp) {
        return new Jp(this.changes, this.effects, this.mapped, this.startSelection, pp)
      }
      toJSON() {
        var pp, op, gp;
        return {
          changes: null === (pp = this.changes) || void 0 === pp ? void 0 : pp.toJSON(),
          mapped: null === (op = this.mapped) || void 0 === op ? void 0 : op.toJSON(),
          startSelection: null === (gp = this.startSelection) || void 0 === gp ? void 0 : gp.toJSON(),
          selectionsAfter: this.selectionsAfter.map((pp => pp.toJSON()))
        }
      }
      static fromJSON(pp) {
        return new Jp(pp.changes && Op.ChangeSet.fromJSON(pp.changes), [], pp.mapped && Op.i.fromJSON(pp.mapped), pp.startSelection && Op.n.fromJSON(pp.startSelection), pp.selectionsAfter.map(Op.n.fromJSON))
      }
      static fromTransaction(pp, op) {
        let gp = Mp;
        for (let Zp of pp.startState.facet(Vp)) {
          let op = Zp(pp);
          op.length && (gp = gp.concat(op))
        }
        return !gp.length && pp.changes.empty ? null : new Jp(pp.changes.invert(pp.startState.doc), gp, void 0, op || pp.startState.selection, Mp)
      }
      static selection(pp) {
        return new Jp(void 0, Mp, void 0, void 0, pp)
      }
    }

    function Lp(pp, op, gp, Zp) {
      let Tp = op + 1 > gp + 20 ? op - gp - 1 : 0,
        zp = pp.slice(Tp, op);
      return zp.push(Zp), zp
    }

    function kp(pp, op) {
      return pp.length ? op.length ? pp.concat(op) : pp : op
    }
    const Mp = [],
      np = 200;

    function Xp(pp, op) {
      if (pp.length) {
        let gp = pp[pp.length - 1],
          Zp = gp.selectionsAfter.slice(Math.max(0, gp.selectionsAfter.length - np));
        return Zp.length && Zp[Zp.length - 1].eq(op) ? pp : (Zp.push(op), Lp(pp, pp.length - 1, 1e9, gp.setSelAfter(Zp)))
      }
      return [Jp.selection([op])]
    }

    function mp(pp) {
      let op = pp[pp.length - 1],
        gp = pp.slice();
      return gp[pp.length - 1] = op.setSelAfter(op.selectionsAfter.slice(0, op.selectionsAfter.length - 1)), gp
    }

    function Wp(pp, op) {
      if (!pp.length) return pp;
      let gp = pp.length,
        Zp = Mp;
      for (; gp;) {
        let Tp = cp(pp[gp - 1], op, Zp);
        if (Tp.changes && !Tp.changes.empty || Tp.effects.length) {
          let op = pp.slice(0, gp);
          return op[gp - 1] = Tp, op
        }
        op = Tp.mapped, gp--, Zp = Tp.selectionsAfter
      }
      return Zp.length ? [Jp.selection(Zp)] : Mp
    }

    function cp(pp, op, gp) {
      let Zp = kp(pp.selectionsAfter.length ? pp.selectionsAfter.map((pp => pp.map(op))) : Mp, gp);
      if (!pp.changes) return Jp.selection(Zp);
      let Tp = pp.changes.map(op),
        zp = op.mapDesc(pp.changes, !0),
        Dp = pp.mapped ? pp.mapped.composeDesc(zp) : zp;
      return new Jp(Tp, Op.O.mapEffects(pp.effects, op), Dp, pp.startSelection.map(zp), Zp)
    }
    const Gp = /^(input\.type|delete)($|\.)/;
    class wp {
      constructor(pp, op) {
        let gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          Zp = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : void 0;
        this.done = pp, this.undone = op, this.prevTime = gp, this.prevUserEvent = Zp
      }
      isolate() {
        return this.prevTime ? new wp(this.done, this.undone) : this
      }
      addChanges(pp, op, gp, Zp, Tp) {
        let zp = this.done,
          Dp = zp[zp.length - 1];
        return zp = Dp && Dp.changes && !Dp.changes.empty && pp.changes && (!gp || Gp.test(gp)) && (!Dp.selectionsAfter.length && op - this.prevTime < Zp.newGroupDelay && Zp.joinToEvent(Tp, function(pp, op) {
          let gp = [],
            Zp = !1;
          return pp.iterChangedRanges(((pp, op) => gp.push(pp, op))), op.iterChangedRanges(((pp, op, Tp, zp) => {
            for (let Op = 0; Op < gp.length;) {
              let pp = gp[Op++],
                op = gp[Op++];
              zp >= pp && Tp <= op && (Zp = !0)
            }
          })), Zp
        }(Dp.changes, pp.changes)) || "input.type.compose" == gp) ? Lp(zp, zp.length - 1, Zp.minDepth, new Jp(pp.changes.compose(Dp.changes), kp(Op.O.mapEffects(pp.effects, Dp.changes), Dp.effects), Dp.mapped, Dp.startSelection, Mp)) : Lp(zp, zp.length, Zp.minDepth, pp), new wp(zp, Mp, op, gp)
      }
      addSelection(pp, op, gp, Zp) {
        let Tp = this.done.length ? this.done[this.done.length - 1].selectionsAfter : Mp;
        return Tp.length > 0 && op - this.prevTime < Zp && gp == this.prevUserEvent && gp && /^select($|\.)/.test(gp) && (zp = Tp[Tp.length - 1], Op = pp, zp.tl.length == Op.tl.length && 0 === zp.tl.filter(((pp, op) => pp.empty != Op.tl[op].empty)).length) ? this : new wp(Xp(this.done, pp), this.undone, op, gp);
        var zp, Op
      }
      addMapping(pp) {
        return new wp(Wp(this.done, pp), Wp(this.undone, pp), this.prevTime, this.prevUserEvent)
      }
      pop(pp, op, gp) {
        let Zp = 0 == pp ? this.done : this.undone;
        if (0 == Zp.length) return null;
        let Tp = Zp[Zp.length - 1],
          zp = Tp.selectionsAfter[0] || (Tp.startSelection ? Tp.startSelection.map(Tp.changes.invertedDesc, 1) : op.selection);
        if (gp && Tp.selectionsAfter.length) return op.update({
          selection: Tp.selectionsAfter[Tp.selectionsAfter.length - 1],
          annotations: rp.of({
            side: pp,
            rest: mp(Zp),
            selection: zp
          }),
          userEvent: 0 == pp ? "select.undo" : "select.redo",
          scrollIntoView: !0
        });
        if (Tp.changes) {
          let gp = 1 == Zp.length ? Mp : Zp.slice(0, Zp.length - 1);
          return Tp.mapped && (gp = Wp(gp, Tp.mapped)), op.update({
            changes: Tp.changes,
            selection: Tp.startSelection,
            effects: Tp.effects,
            annotations: rp.of({
              side: pp,
              rest: gp,
              selection: zp
            }),
            filter: !1,
            userEvent: 0 == pp ? "undo" : "redo",
            scrollIntoView: !0
          })
        }
        return null
      }
    }
    wp.empty = new wp(Mp, Mp);
    const Pp = [{
      key: "Mod-z",
      run: Fp,
      preventDefault: !0
    }, {
      key: "Mod-y",
      mac: "Mod-Shift-z",
      run: Ap,
      preventDefault: !0
    }, {
      linux: "Ctrl-Shift-z",
      run: Ap,
      preventDefault: !0
    }, {
      key: "Mod-u",
      run: yp,
      preventDefault: !0
    }, {
      key: "Alt-u",
      mac: "Mod-Shift-u",
      run: sp,
      preventDefault: !0
    }];

    function Hp(pp, op) {
      return Op.n.create(pp.tl.map(op), pp.mainIndex)
    }

    function Yp(pp, op) {
      return pp.update({
        selection: op,
        scrollIntoView: !0,
        userEvent: "select"
      })
    }

    function xp(pp, op) {
      let {
        state: gp,
        dispatch: Zp
      } = pp, Tp = Hp(gp.selection, op);
      return !Tp.eq(gp.selection, !0) && (Zp(Yp(gp, Tp)), !0)
    }

    function Qp(pp, op) {
      return Op.n.cursor(op ? pp.to : pp.from)
    }

    function Ep(pp, op) {
      return xp(pp, (gp => gp.empty ? pp.moveByChar(gp, op) : Qp(gp, op)))
    }

    function hp(pp) {
      return pp.textDirectionAt(pp.state.selection.main.head) == Dp.d.LTR
    }
    const tp = pp => Ep(pp, !hp(pp)),
      ep = pp => Ep(pp, hp(pp));

    function fp(pp, op) {
      return xp(pp, (gp => gp.empty ? pp.moveByGroup(gp, op) : Qp(gp, op)))
    }
    "undefined" != typeof Intl && Intl.Segmenter;

    function Kp(pp, op, gp) {
      if (op.type.prop(gp)) return !0;
      let Zp = op.to - op.from;
      return Zp && (Zp > 2 || /[^\s,.;:]/.test(pp.sliceDoc(op.from, op.to))) || op.firstChild
    }

    function Np(pp, op, gp) {
      let Zp, Tp, zp = (0, ap.nb)(pp).resolveInner(op.head),
        Dp = gp ? Bp.g.closedBy : Bp.g.openedBy;
      for (let Op = op.head;;) {
        let op = gp ? zp.childAfter(Op) : zp.childBefore(Op);
        if (!op) break;
        Kp(pp, op, Dp) ? zp = op : Op = gp ? op.to : op.from
      }
      return Tp = zp.type.prop(Dp) && (Zp = gp ? (0, ap.fb)(pp, zp.from, 1) : (0, ap.fb)(pp, zp.to, -1)) && Zp.matched ? gp ? Zp.end.to : Zp.end.from : gp ? zp.to : zp.from, Op.n.cursor(Tp, gp ? -1 : 1)
    }

    function po(pp, op) {
      return xp(pp, (gp => {
        if (!gp.empty) return Qp(gp, op);
        let Zp = pp.moveVertically(gp, op);
        return Zp.head != gp.head ? Zp : pp.moveToLineBoundary(gp, op)
      }))
    }
    const oo = pp => po(pp, !1),
      go = pp => po(pp, !0);

    function Zo(pp) {
      let op, gp = pp.scrollDOM.clientHeight < pp.scrollDOM.scrollHeight - 2,
        Zp = 0,
        Tp = 0;
      if (gp) {
        for (let op of pp.state.facet(Dp.h.scrollMargins)) {
          let gp = op(pp);
          (null === gp || void 0 === gp ? void 0 : gp.top) && (Zp = Math.max(null === gp || void 0 === gp ? void 0 : gp.top, Zp)), (null === gp || void 0 === gp ? void 0 : gp.bottom) && (Tp = Math.max(null === gp || void 0 === gp ? void 0 : gp.bottom, Tp))
        }
        op = pp.scrollDOM.clientHeight - Zp - Tp
      } else op = (pp.dom.ownerDocument.defaultView || window).innerHeight;
      return {
        marginTop: Zp,
        marginBottom: Tp,
        selfScroll: gp,
        height: Math.max(pp.defaultLineHeight, op - 5)
      }
    }

    function To(pp, op) {
      let gp, Zp = Zo(pp),
        {
          state: Tp
        } = pp,
        zp = Hp(Tp.selection, (gp => gp.empty ? pp.moveVertically(gp, op, Zp.height) : Qp(gp, op)));
      if (zp.eq(Tp.selection)) return !1;
      if (Zp.selfScroll) {
        let op = pp.coordsAtPos(Tp.selection.main.head),
          Op = pp.scrollDOM.getBoundingClientRect(),
          ap = Op.top + Zp.marginTop,
          Bp = Op.bottom - Zp.marginBottom;
        op && op.top > ap && op.bottom < Bp && (gp = Dp.h.scrollIntoView(zp.main.head, {
          y: "start",
          yMargin: op.top - ap
        }))
      }
      return pp.dispatch(Yp(Tp, zp), {
        effects: gp
      }), !0
    }
    const zo = pp => To(pp, !1),
      Oo = pp => To(pp, !0);

    function Do(pp, op, gp) {
      let Zp = pp.lineBlockAt(op.head),
        Tp = pp.moveToLineBoundary(op, gp);
      if (Tp.head == op.head && Tp.head != (gp ? Zp.to : Zp.from) && (Tp = pp.moveToLineBoundary(op, gp, !1)), !gp && Tp.head == Zp.from && Zp.length) {
        let gp = /^\s*/.exec(pp.state.sliceDoc(Zp.from, Math.min(Zp.from + 100, Zp.to)))[0].length;
        gp && op.head != Zp.from + gp && (Tp = Op.n.cursor(Zp.from + gp))
      }
      return Tp
    }

    function ao(pp, op, gp) {
      let Zp = !1,
        Tp = Hp(pp.selection, (op => {
          let Tp = (0, ap.fb)(pp, op.head, -1) || (0, ap.fb)(pp, op.head, 1) || op.head > 0 && (0, ap.fb)(pp, op.head - 1, 1) || op.head < pp.doc.length && (0, ap.fb)(pp, op.head + 1, -1);
          if (!Tp || !Tp.end) return op;
          Zp = !0;
          let zp = Tp.start.from == op.head ? Tp.end.to : Tp.end.from;
          return gp ? Op.n.range(op.anchor, zp) : Op.n.cursor(zp)
        }));
      return !!Zp && (op(Yp(pp, Tp)), !0)
    }

    function Bo(pp, op) {
      let gp = Hp(pp.state.selection, (pp => {
        let gp = op(pp);
        return Op.n.range(pp.anchor, gp.head, gp.goalColumn, gp.bidiLevel || void 0, gp.assoc)
      }));
      return !gp.eq(pp.state.selection) && (pp.dispatch(Yp(pp.state, gp)), !0)
    }

    function Io(pp, op) {
      return Bo(pp, (gp => pp.moveByChar(gp, op)))
    }
    const bo = pp => Io(pp, !hp(pp)),
      jo = pp => Io(pp, hp(pp));

    function qo(pp, op) {
      return Bo(pp, (gp => pp.moveByGroup(gp, op)))
    }

    function Co(pp, op) {
      return Bo(pp, (gp => pp.moveVertically(gp, op)))
    }
    const io = pp => Co(pp, !1),
      Uo = pp => Co(pp, !0);

    function ro(pp, op) {
      return Bo(pp, (gp => pp.moveVertically(gp, op, Zo(pp).height)))
    }
    const Vo = pp => ro(pp, !1),
      vo = pp => ro(pp, !0),
      So = pp => {
        let {
          state: op,
          dispatch: gp
        } = pp;
        return gp(Yp(op, {
          anchor: 0
        })), !0
      },
      Ro = pp => {
        let {
          state: op,
          dispatch: gp
        } = pp;
        return gp(Yp(op, {
          anchor: op.doc.length
        })), !0
      },
      Fo = pp => {
        let {
          state: op,
          dispatch: gp
        } = pp;
        return gp(Yp(op, {
          anchor: op.selection.main.anchor,
          head: 0
        })), !0
      },
      Ao = pp => {
        let {
          state: op,
          dispatch: gp
        } = pp;
        return gp(Yp(op, {
          anchor: op.selection.main.anchor,
          head: op.doc.length
        })), !0
      };

    function yo(pp, op) {
      let {
        state: gp
      } = pp, Zp = gp.selection, Tp = gp.selection.tl.slice();
      for (let zp of gp.selection.tl) {
        let Zp = gp.doc.lineAt(zp.head);
        if (op ? Zp.to < pp.state.doc.length : Zp.from > 0)
          for (let gp = zp;;) {
            let zp = pp.moveVertically(gp, op);
            if (zp.head < Zp.from || zp.head > Zp.to) {
              Tp.some((pp => pp.head == zp.head)) || Tp.push(zp);
              break
            }
            if (zp.head == gp.head) break;
            gp = zp
          }
      }
      return Tp.length != Zp.tl.length && (pp.dispatch(Yp(gp, Op.n.create(Tp, Tp.length - 1))), !0)
    }

    function so(pp, op) {
      if (pp.state.readOnly) return !1;
      let gp = "delete.selection",
        {
          state: Zp
        } = pp,
        Tp = Zp.changeByRange((Zp => {
          let {
            from: Tp,
            to: zp
          } = Zp;
          if (Tp == zp) {
            let Op = op(Zp);
            Op < Tp ? (gp = "delete.backward", Op = Jo(pp, Op, !1)) : Op > Tp && (gp = "delete.forward", Op = Jo(pp, Op, !0)), Tp = Math.min(Tp, Op), zp = Math.max(zp, Op)
          } else Tp = Jo(pp, Tp, !1), zp = Jo(pp, zp, !0);
          return Tp == zp ? {
            range: Zp
          } : {
            changes: {
              from: Tp,
              to: zp
            },
            range: Op.n.cursor(Tp, Tp < Zp.head ? -1 : 1)
          }
        }));
      return !Tp.changes.empty && (pp.dispatch(Zp.update(Tp, {
        scrollIntoView: !0,
        userEvent: gp,
        effects: "delete.selection" == gp ? Dp.h.announce.of(Zp.phrase("Selection deleted")) : void 0
      })), !0)
    }

    function Jo(pp, op, gp) {
      if (pp instanceof Dp.h)
        for (let Zp of pp.state.facet(Dp.h.atomicRanges).map((op => op(pp)))) Zp.between(op, op, ((pp, Zp) => {
          pp < op && Zp > op && (op = gp ? Zp : pp)
        }));
      return op
    }
    const Lo = (pp, op, gp) => so(pp, (Zp => {
        let Tp, zp, Dp = Zp.from,
          {
            state: Bp
          } = pp,
          Ip = Bp.doc.lineAt(Dp);
        if (gp && !op && Dp > Ip.from && Dp < Ip.from + 200 && !/[^ \t]/.test(Tp = Ip.text.slice(0, Dp - Ip.from))) {
          if ("\t" == Tp[Tp.length - 1]) return Dp - 1;
          let pp = (0, Op.ib)(Tp, Bp.tabSize) % (0, ap.S)(Bp) || (0, ap.S)(Bp);
          for (let op = 0; op < pp && " " == Tp[Tp.length - 1 - op]; op++) Dp--;
          zp = Dp
        } else zp = (0, Op.lb)(Ip.text, Dp - Ip.from, op, op) + Ip.from, zp == Dp && Ip.number != (op ? Bp.doc.lines : 1) ? zp += op ? 1 : -1 : !op && /[\ufe00-\ufe0f]/.test(Ip.text.slice(zp - Ip.from, Dp - Ip.from)) && (zp = (0, Op.lb)(Ip.text, zp - Ip.from, !1, !1) + Ip.from);
        return zp
      })),
      ko = pp => Lo(pp, !1, !0),
      Mo = pp => Lo(pp, !0, !1),
      no = (pp, op) => so(pp, (gp => {
        let Zp = gp.head,
          {
            state: Tp
          } = pp,
          zp = Tp.doc.lineAt(Zp),
          Dp = Tp.charCategorizer(Zp);
        for (let pp = null;;) {
          if (Zp == (op ? zp.to : zp.from)) {
            Zp == gp.head && zp.number != (op ? Tp.doc.lines : 1) && (Zp += op ? 1 : -1);
            break
          }
          let ap = (0, Op.lb)(zp.text, Zp - zp.from, op) + zp.from,
            Bp = zp.text.slice(Math.min(Zp, ap) - zp.from, Math.max(Zp, ap) - zp.from),
            Ip = Dp(Bp);
          if (null != pp && Ip != pp) break;
          " " == Bp && Zp == gp.head || (pp = Ip), Zp = ap
        }
        return Zp
      })),
      Xo = pp => no(pp, !1);

    function mo(pp) {
      let op = [],
        gp = -1;
      for (let Zp of pp.selection.tl) {
        let Tp = pp.doc.lineAt(Zp.from),
          zp = pp.doc.lineAt(Zp.to);
        if (Zp.empty || Zp.to != zp.from || (zp = pp.doc.lineAt(Zp.to - 1)), gp >= Tp.number) {
          let pp = op[op.length - 1];
          pp.to = zp.to, pp.tl.push(Zp)
        } else op.push({
          from: Tp.from,
          to: zp.to,
          tl: [Zp]
        });
        gp = zp.number + 1
      }
      return op
    }

    function Wo(pp, op, gp) {
      if (pp.readOnly) return !1;
      let Zp = [],
        Tp = [];
      for (let zp of mo(pp)) {
        if (gp ? zp.to == pp.doc.length : 0 == zp.from) continue;
        let op = pp.doc.lineAt(gp ? zp.to + 1 : zp.from - 1),
          Dp = op.length + 1;
        if (gp) {
          Zp.push({
            from: zp.to,
            to: op.to
          }, {
            from: zp.from,
            insert: op.text + pp.lineBreak
          });
          for (let op of zp.tl) Tp.push(Op.n.range(Math.min(pp.doc.length, op.anchor + Dp), Math.min(pp.doc.length, op.head + Dp)))
        } else {
          Zp.push({
            from: op.from,
            to: zp.from
          }, {
            from: zp.to,
            insert: pp.lineBreak + op.text
          });
          for (let pp of zp.tl) Tp.push(Op.n.range(pp.anchor - Dp, pp.head - Dp))
        }
      }
      return !!Zp.length && (op(pp.update({
        changes: Zp,
        scrollIntoView: !0,
        selection: Op.n.create(Tp, pp.selection.mainIndex),
        userEvent: "move.line"
      })), !0)
    }

    function co(pp, op, gp) {
      if (pp.readOnly) return !1;
      let Zp = [];
      for (let zp of mo(pp)) gp ? Zp.push({
        from: zp.from,
        insert: pp.doc.slice(zp.from, zp.to) + pp.lineBreak
      }) : Zp.push({
        from: zp.to,
        insert: pp.lineBreak + pp.doc.slice(zp.from, zp.to)
      });
      let Tp = pp.changes(Zp);
      return op(pp.update({
        changes: Tp,
        selection: pp.selection.map(Tp, gp ? 1 : -1),
        scrollIntoView: !0,
        userEvent: "input.copyline"
      })), !0
    }
    const Go = wo(!1);

    function wo(pp) {
      return op => {
        let {
          state: gp,
          dispatch: Zp
        } = op;
        if (gp.readOnly) return !1;
        let Tp = gp.changeByRange((op => {
          let {
            from: Zp,
            to: Tp
          } = op, zp = gp.doc.lineAt(Zp), Dp = !pp && Zp == Tp && function(pp, op) {
            if (/\(\)|\[\]|\{\}/.test(pp.sliceDoc(op - 1, op + 1))) return {
              from: op,
              to: op
            };
            let gp, Zp = (0, ap.nb)(pp).resolveInner(op),
              Tp = Zp.childBefore(op),
              zp = Zp.childAfter(op);
            return Tp && zp && Tp.to <= op && zp.from >= op && (gp = Tp.type.prop(Bp.g.closedBy)) && gp.indexOf(zp.name) > -1 && pp.doc.lineAt(Tp.to).from == pp.doc.lineAt(zp.from).from && !/\S/.test(pp.sliceDoc(Tp.to, zp.from)) ? {
              from: Tp.to,
              to: zp.from
            } : null
          }(gp, Zp);
          pp && (Zp = Tp = (Tp <= zp.to ? zp : gp.doc.lineAt(Tp)).to);
          let Ip = new ap.g(gp, {
              simulateBreak: Zp,
              simulateDoubleBreak: !!Dp
            }),
            lp = (0, ap.U)(Ip, Zp);
          for (null == lp && (lp = (0, Op.ib)(/^\s*/.exec(gp.doc.lineAt(Zp).text)[0], gp.tabSize)); Tp < zp.to && /\s/.test(zp.text[Tp - zp.from]);) Tp++;
          Dp ? ({
            from: Zp,
            to: Tp
          } = Dp) : Zp > zp.from && Zp < zp.from + 100 && !/\S/.test(zp.text.slice(0, Zp)) && (Zp = zp.from);
          let bp = ["", (0, ap.ab)(gp, lp)];
          return Dp && bp.push((0, ap.ab)(gp, Ip.lineIndent(zp.from, -1))), {
            changes: {
              from: Zp,
              to: Tp,
              insert: Op.V.of(bp)
            },
            range: Op.n.cursor(Zp + 1 + bp[1].length)
          }
        }));
        return Zp(gp.update(Tp, {
          scrollIntoView: !0,
          userEvent: "input"
        })), !0
      }
    }

    function Po(pp, op) {
      let gp = -1;
      return pp.changeByRange((Zp => {
        let Tp = [];
        for (let Op = Zp.from; Op <= Zp.to;) {
          let zp = pp.doc.lineAt(Op);
          zp.number > gp && (Zp.empty || Zp.to > zp.from) && (op(zp, Tp, Zp), gp = zp.number), Op = zp.to + 1
        }
        let zp = pp.changes(Tp);
        return {
          changes: Tp,
          range: Op.n.range(zp.mapPos(Zp.anchor, 1), zp.mapPos(Zp.head, 1))
        }
      }))
    }
    const Ho = pp => {
        let {
          state: op,
          dispatch: gp
        } = pp;
        return !op.readOnly && (gp(op.update(Po(op, ((pp, gp) => {
          gp.push({
            from: pp.from,
            insert: op.facet(ap.cb)
          })
        })), {
          userEvent: "input.indent"
        })), !0)
      },
      uo = pp => {
        let {
          state: op,
          dispatch: gp
        } = pp;
        return !op.readOnly && (gp(op.update(Po(op, ((pp, gp) => {
          let Zp = /^\s*/.exec(pp.text)[0];
          if (!Zp) return;
          let Tp = (0, Op.ib)(Zp, op.tabSize),
            zp = 0,
            Dp = (0, ap.ab)(op, Math.max(0, Tp - (0, ap.S)(op)));
          for (; zp < Zp.length && zp < Dp.length && Zp.charCodeAt(zp) == Dp.charCodeAt(zp);) zp++;
          gp.push({
            from: pp.from + zp,
            to: pp.from + Zp.length,
            insert: Dp.slice(zp)
          })
        })), {
          userEvent: "delete.dedent"
        })), !0)
      },
      Yo = [{
        key: "Alt-ArrowLeft",
        mac: "Ctrl-ArrowLeft",
        run: pp => xp(pp, (op => Np(pp.state, op, !hp(pp)))),
        shift: pp => Bo(pp, (op => Np(pp.state, op, !hp(pp))))
      }, {
        key: "Alt-ArrowRight",
        mac: "Ctrl-ArrowRight",
        run: pp => xp(pp, (op => Np(pp.state, op, hp(pp)))),
        shift: pp => Bo(pp, (op => Np(pp.state, op, hp(pp))))
      }, {
        key: "Alt-ArrowUp",
        run: pp => {
          let {
            state: op,
            dispatch: gp
          } = pp;
          return Wo(op, gp, !1)
        }
      }, {
        key: "Shift-Alt-ArrowUp",
        run: pp => {
          let {
            state: op,
            dispatch: gp
          } = pp;
          return co(op, gp, !1)
        }
      }, {
        key: "Alt-ArrowDown",
        run: pp => {
          let {
            state: op,
            dispatch: gp
          } = pp;
          return Wo(op, gp, !0)
        }
      }, {
        key: "Shift-Alt-ArrowDown",
        run: pp => {
          let {
            state: op,
            dispatch: gp
          } = pp;
          return co(op, gp, !0)
        }
      }, {
        key: "Mod-Alt-ArrowUp",
        run: pp => yo(pp, !1)
      }, {
        key: "Mod-Alt-ArrowDown",
        run: pp => yo(pp, !0)
      }, {
        key: "Escape",
        run: pp => {
          let {
            state: op,
            dispatch: gp
          } = pp, Zp = op.selection, Tp = null;
          return Zp.tl.length > 1 ? Tp = Op.n.create([Zp.main]) : Zp.main.empty || (Tp = Op.n.create([Op.n.cursor(Zp.main.head)])), !!Tp && (gp(Yp(op, Tp)), !0)
        }
      }, {
        key: "Mod-Enter",
        run: wo(!0)
      }, {
        key: "Alt-l",
        mac: "Ctrl-l",
        run: pp => {
          let {
            state: op,
            dispatch: gp
          } = pp, Zp = mo(op).map((pp => {
            let {
              from: gp,
              to: Zp
            } = pp;
            return Op.n.range(gp, Math.min(Zp + 1, op.doc.length))
          }));
          return gp(op.update({
            selection: Op.n.create(Zp),
            userEvent: "select"
          })), !0
        }
      }, {
        key: "Mod-i",
        run: pp => {
          let {
            state: op,
            dispatch: gp
          } = pp, Zp = Hp(op.selection, (pp => {
            let gp = (0, ap.nb)(op),
              Zp = gp.resolveStack(pp.from, 1);
            if (pp.empty) {
              let op = gp.resolveStack(pp.from, -1);
              op.node.from >= Zp.node.from && op.node.to <= Zp.node.to && (Zp = op)
            }
            for (let op = Zp; op; op = op.next) {
              let {
                node: gp
              } = op;
              if ((gp.from < pp.from && gp.to >= pp.to || gp.to > pp.to && gp.from <= pp.from) && op.next) return Op.n.range(gp.to, gp.from)
            }
            return pp
          }));
          return !Zp.eq(op.selection) && (gp(Yp(op, Zp)), !0)
        },
        preventDefault: !0
      }, {
        key: "Mod-[",
        run: uo
      }, {
        key: "Mod-]",
        run: Ho
      }, {
        key: "Mod-Alt-\\",
        run: pp => {
          let {
            state: op,
            dispatch: gp
          } = pp;
          if (op.readOnly) return !1;
          let Zp = Object.create(null),
            Tp = new ap.g(op, {
              overrideIndentation: pp => {
                let op = Zp[pp];
                return null == op ? -1 : op
              }
            }),
            zp = Po(op, ((pp, gp, zp) => {
              let Op = (0, ap.U)(Tp, pp.from);
              if (null == Op) return;
              /\S/.test(pp.text) || (Op = 0);
              let Dp = /^\s*/.exec(pp.text)[0],
                Bp = (0, ap.ab)(op, Op);
              (Dp != Bp || zp.from < pp.from + Dp.length) && (Zp[pp.from] = Op, gp.push({
                from: pp.from,
                to: pp.from + Dp.length,
                insert: Bp
              }))
            }));
          return zp.changes.empty || gp(op.update(zp, {
            userEvent: "indent"
          })), !0
        }
      }, {
        key: "Shift-Mod-k",
        run: pp => {
          if (pp.state.readOnly) return !1;
          let {
            state: op
          } = pp, gp = op.changes(mo(op).map((pp => {
            let {
              from: gp,
              to: Zp
            } = pp;
            return gp > 0 ? gp-- : Zp < op.doc.length && Zp++, {
              from: gp,
              to: Zp
            }
          }))), Zp = Hp(op.selection, (op => {
            let gp;
            if (pp.lineWrapping) {
              let Zp = pp.lineBlockAt(op.head),
                Tp = pp.coordsAtPos(op.head, op.assoc || 1);
              Tp && (gp = Zp.bottom + pp.documentTop - Tp.bottom + pp.defaultLineHeight / 2)
            }
            return pp.moveVertically(op, !0, gp)
          })).map(gp);
          return pp.dispatch({
            changes: gp,
            selection: Zp,
            scrollIntoView: !0,
            userEvent: "delete.line"
          }), !0
        }
      }, {
        key: "Shift-Mod-\\",
        run: pp => {
          let {
            state: op,
            dispatch: gp
          } = pp;
          return ao(op, gp, !1)
        }
      }, {
        key: "Mod-/",
        run: pp => {
          let {
            state: op
          } = pp, gp = op.doc.lineAt(op.selection.main.from), Zp = qp(pp.state, gp.from);
          return Zp.line ? lp(pp) : !!Zp.block && jp(pp)
        }
      }, {
        key: "Alt-A",
        run: bp
      }, {
        key: "Ctrl-m",
        mac: "Shift-Alt-m",
        run: pp => (pp.setTabFocusMode(), !0)
      }].concat([{
        key: "ArrowLeft",
        run: tp,
        shift: bo,
        preventDefault: !0
      }, {
        key: "Mod-ArrowLeft",
        mac: "Alt-ArrowLeft",
        run: pp => fp(pp, !hp(pp)),
        shift: pp => qo(pp, !hp(pp)),
        preventDefault: !0
      }, {
        mac: "Cmd-ArrowLeft",
        run: pp => xp(pp, (op => Do(pp, op, !hp(pp)))),
        shift: pp => Bo(pp, (op => Do(pp, op, !hp(pp)))),
        preventDefault: !0
      }, {
        key: "ArrowRight",
        run: ep,
        shift: jo,
        preventDefault: !0
      }, {
        key: "Mod-ArrowRight",
        mac: "Alt-ArrowRight",
        run: pp => fp(pp, hp(pp)),
        shift: pp => qo(pp, hp(pp)),
        preventDefault: !0
      }, {
        mac: "Cmd-ArrowRight",
        run: pp => xp(pp, (op => Do(pp, op, hp(pp)))),
        shift: pp => Bo(pp, (op => Do(pp, op, hp(pp)))),
        preventDefault: !0
      }, {
        key: "ArrowUp",
        run: oo,
        shift: io,
        preventDefault: !0
      }, {
        mac: "Cmd-ArrowUp",
        run: So,
        shift: Fo
      }, {
        mac: "Ctrl-ArrowUp",
        run: zo,
        shift: Vo
      }, {
        key: "ArrowDown",
        run: go,
        shift: Uo,
        preventDefault: !0
      }, {
        mac: "Cmd-ArrowDown",
        run: Ro,
        shift: Ao
      }, {
        mac: "Ctrl-ArrowDown",
        run: Oo,
        shift: vo
      }, {
        key: "PageUp",
        run: zo,
        shift: Vo
      }, {
        key: "PageDown",
        run: Oo,
        shift: vo
      }, {
        key: "Home",
        run: pp => xp(pp, (op => Do(pp, op, !1))),
        shift: pp => Bo(pp, (op => Do(pp, op, !1))),
        preventDefault: !0
      }, {
        key: "Mod-Home",
        run: So,
        shift: Fo
      }, {
        key: "End",
        run: pp => xp(pp, (op => Do(pp, op, !0))),
        shift: pp => Bo(pp, (op => Do(pp, op, !0))),
        preventDefault: !0
      }, {
        key: "Mod-End",
        run: Ro,
        shift: Ao
      }, {
        key: "Enter",
        run: Go,
        shift: Go
      }, {
        key: "Mod-a",
        run: pp => {
          let {
            state: op,
            dispatch: gp
          } = pp;
          return gp(op.update({
            selection: {
              anchor: 0,
              head: op.doc.length
            },
            userEvent: "select"
          })), !0
        }
      }, {
        key: "Backspace",
        run: ko,
        shift: ko,
        preventDefault: !0
      }, {
        key: "Delete",
        run: Mo,
        preventDefault: !0
      }, {
        key: "Mod-Backspace",
        mac: "Alt-Backspace",
        run: Xo,
        preventDefault: !0
      }, {
        key: "Mod-Delete",
        mac: "Alt-Delete",
        run: pp => no(pp, !0),
        preventDefault: !0
      }, {
        mac: "Mod-Backspace",
        run: pp => so(pp, (op => {
          let gp = pp.moveToLineBoundary(op, !1).head;
          return op.head > gp ? gp : Math.max(0, op.head - 1)
        })),
        preventDefault: !0
      }, {
        mac: "Mod-Delete",
        run: pp => so(pp, (op => {
          let gp = pp.moveToLineBoundary(op, !0).head;
          return op.head < gp ? gp : Math.min(pp.state.doc.length, op.head + 1)
        })),
        preventDefault: !0
      }].concat([{
        key: "Ctrl-b",
        run: tp,
        shift: bo,
        preventDefault: !0
      }, {
        key: "Ctrl-f",
        run: ep,
        shift: jo
      }, {
        key: "Ctrl-p",
        run: oo,
        shift: io
      }, {
        key: "Ctrl-n",
        run: go,
        shift: Uo
      }, {
        key: "Ctrl-a",
        run: pp => xp(pp, (op => Op.n.cursor(pp.lineBlockAt(op.head).from, 1))),
        shift: pp => Bo(pp, (op => Op.n.cursor(pp.lineBlockAt(op.head).from)))
      }, {
        key: "Ctrl-e",
        run: pp => xp(pp, (op => Op.n.cursor(pp.lineBlockAt(op.head).to, -1))),
        shift: pp => Bo(pp, (op => Op.n.cursor(pp.lineBlockAt(op.head).to)))
      }, {
        key: "Ctrl-d",
        run: Mo
      }, {
        key: "Ctrl-h",
        run: ko
      }, {
        key: "Ctrl-k",
        run: pp => so(pp, (op => {
          let gp = pp.lineBlockAt(op.head).to;
          return op.head < gp ? gp : Math.min(pp.state.doc.length, op.head + 1)
        }))
      }, {
        key: "Ctrl-Alt-h",
        run: Xo
      }, {
        key: "Ctrl-o",
        run: pp => {
          let {
            state: op,
            dispatch: gp
          } = pp;
          if (op.readOnly) return !1;
          let Zp = op.changeByRange((pp => ({
            changes: {
              from: pp.from,
              to: pp.to,
              insert: Op.V.of(["", ""])
            },
            range: Op.n.cursor(pp.from)
          })));
          return gp(op.update(Zp, {
            scrollIntoView: !0,
            userEvent: "input"
          })), !0
        }
      }, {
        key: "Ctrl-t",
        run: pp => {
          let {
            state: op,
            dispatch: gp
          } = pp;
          if (op.readOnly) return !1;
          let Zp = op.changeByRange((pp => {
            if (!pp.empty || 0 == pp.from || pp.from == op.doc.length) return {
              range: pp
            };
            let gp = pp.from,
              Zp = op.doc.lineAt(gp),
              Tp = gp == Zp.from ? gp - 1 : (0, Op.lb)(Zp.text, gp - Zp.from, !1) + Zp.from,
              zp = gp == Zp.to ? gp + 1 : (0, Op.lb)(Zp.text, gp - Zp.from, !0) + Zp.from;
            return {
              changes: {
                from: Tp,
                to: zp,
                insert: op.doc.slice(gp, zp).append(op.doc.slice(Tp, gp))
              },
              range: Op.n.cursor(zp)
            }
          }));
          return !Zp.changes.empty && (gp(op.update(Zp, {
            scrollIntoView: !0,
            userEvent: "move.character"
          })), !0)
        }
      }, {
        key: "Ctrl-v",
        run: Oo
      }].map((pp => ({
        mac: pp.key,
        run: pp.run,
        shift: pp.shift
      }))))),
      xo = {
        key: "Tab",
        run: Ho,
        shift: uo
      };
    var Qo = gp(54654),
      Eo = gp(54599),
      ho = gp(54661),
      to = function(pp) {
        void 0 === pp && (pp = {});
        var {
          crosshairCursor: op = !1
        } = pp, gp = [];
        !1 !== pp.closeBracketsKeymap && (gp = gp.concat(Eo.f)), !1 !== pp.defaultKeymap && (gp = gp.concat(Yo)), !1 !== pp.searchKeymap && (gp = gp.concat(Qo.l)), !1 !== pp.historyKeymap && (gp = gp.concat(Pp)), !1 !== pp.foldKeymap && (gp = gp.concat(ap.K)), !1 !== pp.completionKeymap && (gp = gp.concat(Eo.n)), !1 !== pp.lintKeymap && (gp = gp.concat(ho.e));
        var Zp = [];
        return !1 !== pp.lineNumbers && Zp.push((0, Dp.S)()), !1 !== pp.highlightActiveLineGutter && Zp.push((0, Dp.I)()), !1 !== pp.highlightSpecialChars && Zp.push((0, Dp.L)()), !1 !== pp.history && Zp.push(function() {
          let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return [Sp, vp.of(pp), Dp.h.domEventHandlers({
            beforeinput(pp, op) {
              let gp = "historyUndo" == pp.inputType ? Fp : "historyRedo" == pp.inputType ? Ap : null;
              return !!gp && (pp.preventDefault(), gp(op))
            }
          })]
        }()), !1 !== pp.foldGutter && Zp.push((0, ap.F)()), !1 !== pp.drawSelection && Zp.push((0, Dp.w)()), !1 !== pp.dropCursor && Zp.push((0, Dp.x)()), !1 !== pp.allowMultipleSelections && Zp.push(Op.q.allowMultipleSelections.of(!0)), !1 !== pp.indentOnInput && Zp.push((0, ap.Y)()), !1 !== pp.syntaxHighlighting && Zp.push((0, ap.kb)(ap.r, {
          fallback: !0
        })), !1 !== pp.bracketMatching && Zp.push((0, ap.l)()), !1 !== pp.closeBrackets && Zp.push((0, Eo.i)()), !1 !== pp.autocompletion && Zp.push((0, Eo.d)()), !1 !== pp.rectangularSelection && Zp.push((0, Dp.ab)()), !1 !== op && Zp.push((0, Dp.t)()), !1 !== pp.highlightActiveLine && Zp.push((0, Dp.K)()), !1 !== pp.highlightSelectionMatches && Zp.push((0, Qo.i)()), pp.tabSize && "number" === typeof pp.tabSize && Zp.push(ap.cb.of(" ".repeat(pp.tabSize))), Zp.concat([Dp.R.of(gp.flat())]).filter(Boolean)
      },
      eo = gp(54638);
    const fo = "#e5c07b",
      Ko = "#e06c75",
      No = "#56b6c2",
      pg = "#ffffff",
      og = "#abb2bf",
      gg = "#7d8799",
      Zg = "#61afef",
      Tg = "#98c379",
      zg = "#d19a66",
      Og = "#c678dd",
      Dg = "#21252b",
      ag = "#2c313a",
      Bg = "#282c34",
      Ig = "#353a42",
      lg = "#3E4451",
      bg = "#528bff",
      jg = Dp.h.theme({
        "&": {
          color: og,
          backgroundColor: Bg
        },
        ".cm-content": {
          caretColor: bg
        },
        ".cm-cursor, .cm-dropCursor": {
          borderLeftColor: bg
        },
        "&.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionBackground, .cm-selectionBackground, .cm-content ::selection": {
          backgroundColor: lg
        },
        ".cm-panels": {
          backgroundColor: Dg,
          color: og
        },
        ".cm-panels.cm-panels-top": {
          borderBottom: "2px solid black"
        },
        ".cm-panels.cm-panels-bottom": {
          borderTop: "2px solid black"
        },
        ".cm-searchMatch": {
          backgroundColor: "#72a1ff59",
          outline: "1px solid #457dff"
        },
        ".cm-searchMatch.cm-searchMatch-selected": {
          backgroundColor: "#6199ff2f"
        },
        ".cm-activeLine": {
          backgroundColor: "#6699ff0b"
        },
        ".cm-selectionMatch": {
          backgroundColor: "#aafe661a"
        },
        "&.cm-focused .cm-matchingBracket, &.cm-focused .cm-nonmatchingBracket": {
          backgroundColor: "#bad0f847"
        },
        ".cm-gutters": {
          backgroundColor: Bg,
          color: gg,
          border: "none"
        },
        ".cm-activeLineGutter": {
          backgroundColor: ag
        },
        ".cm-foldPlaceholder": {
          backgroundColor: "transparent",
          border: "none",
          color: "#ddd"
        },
        ".cm-tooltip": {
          border: "none",
          backgroundColor: Ig
        },
        ".cm-tooltip .cm-tooltip-arrow:before": {
          borderTopColor: "transparent",
          borderBottomColor: "transparent"
        },
        ".cm-tooltip .cm-tooltip-arrow:after": {
          borderTopColor: Ig,
          borderBottomColor: Ig
        },
        ".cm-tooltip-autocomplete": {
          "& > ul > li[aria-selected]": {
            backgroundColor: ag,
            color: og
          }
        }
      }, {
        dark: !0
      }),
      qg = ap.c.define([{
        tag: eo.i.keyword,
        color: Og
      }, {
        tag: [eo.i.name, eo.i.deleted, eo.i.character, eo.i.propertyName, eo.i.macroName],
        color: Ko
      }, {
        tag: [eo.i.function(eo.i.variableName), eo.i.labelName],
        color: Zg
      }, {
        tag: [eo.i.color, eo.i.constant(eo.i.name), eo.i.standard(eo.i.name)],
        color: zg
      }, {
        tag: [eo.i.definition(eo.i.name), eo.i.separator],
        color: og
      }, {
        tag: [eo.i.typeName, eo.i.className, eo.i.number, eo.i.changed, eo.i.annotation, eo.i.modifier, eo.i.self, eo.i.namespace],
        color: fo
      }, {
        tag: [eo.i.operator, eo.i.operatorKeyword, eo.i.url, eo.i.escape, eo.i.regexp, eo.i.link, eo.i.special(eo.i.string)],
        color: No
      }, {
        tag: [eo.i.meta, eo.i.comment],
        color: gg
      }, {
        tag: eo.i.strong,
        fontWeight: "bold"
      }, {
        tag: eo.i.emphasis,
        fontStyle: "italic"
      }, {
        tag: eo.i.strikethrough,
        textDecoration: "line-through"
      }, {
        tag: eo.i.link,
        color: gg,
        textDecoration: "underline"
      }, {
        tag: eo.i.heading,
        fontWeight: "bold",
        color: Ko
      }, {
        tag: [eo.i.atom, eo.i.bool, eo.i.special(eo.i.variableName)],
        color: zg
      }, {
        tag: [eo.i.processingInstruction, eo.i.string, eo.i.inserted],
        color: Tg
      }, {
        tag: eo.i.invalid,
        color: pg
      }]),
      Cg = [jg, (0, ap.kb)(qg)];
    var ig = Dp.h.theme({
      "&": {
        backgroundColor: "#fff"
      }
    }, {
      dark: !1
    });
    class Ug {
      constructor(pp, op) {
        this.timeLeftMS = void 0, this.timeoutMS = void 0, this.isCancelled = !1, this.isTimeExhausted = !1, this.callbacks = [], this.timeLeftMS = op, this.timeoutMS = op, this.callbacks.push(pp)
      }
      Ll() {
        if (!this.isCancelled && !this.isTimeExhausted && (this.timeLeftMS--, this.timeLeftMS <= 0)) {
          this.isTimeExhausted = !0;
          var pp = this.callbacks.slice();
          this.callbacks.length = 0, pp.forEach((pp => {
            try {
              pp()
            } catch (op) {
              console.error("TimeoutLatch callback error:", op)
            }
          }))
        }
      }
      cancel() {
        this.isCancelled = !0, this.callbacks.length = 0
      }
      reset() {
        this.timeLeftMS = this.timeoutMS, this.isCancelled = !1, this.isTimeExhausted = !1
      }
      get isDone() {
        return this.isCancelled || this.isTimeExhausted
      }
    }
    class rg {
      constructor() {
        this.interval = null, this.latches = new Set
      }
      add(pp) {
        this.latches.add(pp), this.start()
      }
      remove(pp) {
        this.latches.delete(pp), 0 === this.latches.size && this.stop()
      }
      start() {
        null === this.interval && (this.interval = setInterval((() => {
          this.latches.forEach((pp => {
            pp.Ll(), pp.isDone && this.remove(pp)
          }))
        }), 1))
      }
      stop() {
        null !== this.interval && (clearInterval(this.interval), this.interval = null)
      }
    }
    var dg = null,
      Vg = Op.e.define(),
      vg = [];

    function Sg(pp) {
      var {
        value: op,
        selection: gp,
        onChange: Zp,
        onStatistics: Tp,
        onCreateEditor: ap,
        onUpdate: Bp,
        extensions: Ip = vg,
        autoFocus: lp,
        theme: bp = "light",
        height: jp = null,
        minHeight: qp = null,
        maxHeight: Cp = null,
        width: ip = null,
        minWidth: Up = null,
        maxWidth: rp = null,
        placeholder: dp = "",
        editable: Vp = !0,
        readOnly: vp = !1,
        indentWithTab: Sp = !0,
        basicSetup: Rp = !0,
        root: Fp,
        initialState: Ap
      } = pp, [yp, sp] = (0, zp.useState)(), [Jp, Lp] = (0, zp.useState)(), [kp, Mp] = (0, zp.useState)(), np = (0, zp.useState)((() => ({
        current: null
      })))[0], Xp = (0, zp.useState)((() => ({
        current: null
      })))[0], mp = Dp.h.theme({
        "&": {
          height: jp,
          minHeight: qp,
          maxHeight: Cp,
          width: ip,
          minWidth: Up,
          maxWidth: rp
        },
        "& .cm-scroller": {
          height: "100% !important"
        }
      }), Wp = Dp.h.updateListener.of((pp => {
        if (pp.docChanged && "function" === typeof Zp && !pp.transactions.some((pp => pp.annotation(Vg)))) {
          np.current ? np.current.reset() : (np.current = new Ug((() => {
            if (Xp.current) {
              var pp = Xp.current;
              Xp.current = null, pp()
            }
            np.current = null
          }), 200), ("undefined" === typeof window ? new rg : (dg || (dg = new rg), dg)).add(np.current));
          var op = pp.state.doc.toString();
          Zp(op, pp)
        }
        Tp && Tp((pp => ({
          line: pp.state.doc.lineAt(pp.state.selection.main.from),
          lineCount: pp.state.doc.lines,
          lineBreak: pp.state.lineBreak,
          length: pp.state.doc.length,
          readOnly: pp.state.readOnly,
          tabSize: pp.state.tabSize,
          selection: pp.state.selection,
          selectionAsSingle: pp.state.selection.asSingle().main,
          tl: pp.state.selection.tl,
          selectionCode: pp.state.sliceDoc(pp.state.selection.main.from, pp.state.selection.main.to),
          selections: pp.state.selection.tl.map((op => pp.state.sliceDoc(op.from, op.to))),
          selectedText: pp.state.selection.tl.some((pp => !pp.empty))
        }))(pp))
      })), cp = function(pp) {
        void 0 === pp && (pp = {});
        var {
          indentWithTab: op = !0,
          editable: gp = !0,
          readOnly: Zp = !1,
          theme: Tp = "light",
          placeholder: zp = "",
          basicSetup: ap = !0
        } = pp, Bp = [];
        switch (op && Bp.unshift(Dp.R.of([xo])), ap && ("boolean" === typeof ap ? Bp.unshift(to()) : Bp.unshift(to(ap))), zp && Bp.unshift((0, Dp.Z)(zp)), Tp) {
          case "light":
            Bp.push(ig);
            break;
          case "dark":
            Bp.push(Cg);
            break;
          case "none":
            break;
          default:
            Bp.push(Tp)
        }
        return !1 === gp && Bp.push(Dp.h.editable.of(!1)), Zp && Bp.push(Op.q.readOnly.of(!0)), [...Bp]
      }({
        theme: bp,
        editable: Vp,
        readOnly: vp,
        placeholder: dp,
        indentWithTab: Sp,
        basicSetup: Rp
      }), Gp = [Wp, mp, ...cp];
      return Bp && "function" === typeof Bp && Gp.push(Dp.h.updateListener.of(Bp)), Gp = Gp.concat(Ip), (0, zp.useLayoutEffect)((() => {
        if (yp && !kp) {
          var pp = {
              doc: op,
              selection: gp,
              extensions: Gp
            },
            Zp = Ap ? Op.q.fromJSON(Ap.json, pp, Ap.fields) : Op.q.create(pp);
          if (Mp(Zp), !Jp) {
            var Tp = new Dp.h({
              state: Zp,
              parent: yp,
              root: Fp
            });
            Lp(Tp), ap && ap(Tp, Zp)
          }
        }
        return () => {
          Jp && (Mp(void 0), Lp(void 0))
        }
      }), [yp, kp]), (0, zp.useEffect)((() => {
        pp.container && sp(pp.container)
      }), [pp.container]), (0, zp.useEffect)((() => () => {
        Jp && (Jp.destroy(), Lp(void 0)), np.current && (np.current.cancel(), np.current = null)
      }), [Jp]), (0, zp.useEffect)((() => {
        lp && Jp && Jp.focus()
      }), [lp, Jp]), (0, zp.useEffect)((() => {
        Jp && Jp.dispatch({
          effects: Op.O.reconfigure.of(Gp)
        })
      }), [bp, Ip, jp, qp, Cp, ip, Up, rp, dp, Vp, vp, Sp, Rp, Zp, Bp]), (0, zp.useEffect)((() => {
        if (void 0 !== op) {
          var pp = Jp ? Jp.state.doc.toString() : "";
          if (Jp && op !== pp) {
            var gp = () => {
              Jp && op !== Jp.state.doc.toString() && Jp.dispatch({
                changes: {
                  from: 0,
                  to: Jp.state.doc.toString().length,
                  insert: op || ""
                },
                annotations: [Vg.of(!0)]
              })
            };
            np.current && !np.current.isDone ? Xp.current = gp : gp()
          }
        }
      }), [op, Jp]), {
        state: kp,
        setState: Mp,
        view: Jp,
        setView: Lp,
        container: yp,
        setContainer: sp
      }
    }
    var Rg = gp(1620),
      Fg = ["className", "value", "selection", "extensions", "onChange", "onStatistics", "onCreateEditor", "onUpdate", "autoFocus", "theme", "height", "minHeight", "maxHeight", "width", "minWidth", "maxWidth", "basicSetup", "placeholder", "indentWithTab", "editable", "readOnly", "root", "initialState"],
      Ag = (0, zp.forwardRef)(((pp, op) => {
        var {
          className: gp,
          value: Op = "",
          selection: Dp,
          extensions: ap = [],
          onChange: Bp,
          onStatistics: Ip,
          onCreateEditor: lp,
          onUpdate: bp,
          autoFocus: jp,
          theme: qp = "light",
          height: Cp,
          minHeight: ip,
          maxHeight: Up,
          width: rp,
          minWidth: dp,
          maxWidth: Vp,
          basicSetup: vp,
          placeholder: Sp,
          indentWithTab: Rp,
          editable: Fp,
          readOnly: Ap,
          root: yp,
          initialState: sp
        } = pp, Jp = (0, Tp.b)(pp, Fg), Lp = (0, zp.useRef)(null), {
          state: kp,
          view: Mp,
          container: np,
          setContainer: Xp
        } = Sg({
          root: yp,
          value: Op,
          autoFocus: jp,
          theme: qp,
          height: Cp,
          minHeight: ip,
          maxHeight: Up,
          width: rp,
          minWidth: dp,
          maxWidth: Vp,
          basicSetup: vp,
          placeholder: Sp,
          indentWithTab: Rp,
          editable: Fp,
          readOnly: Ap,
          selection: Dp,
          onChange: Bp,
          onStatistics: Ip,
          onCreateEditor: lp,
          onUpdate: bp,
          extensions: ap,
          initialState: sp
        });
        (0, zp.useImperativeHandle)(op, (() => ({
          editor: Lp.current,
          state: kp,
          view: Mp
        })), [Lp, np, kp, Mp]);
        var mp = (0, zp.useCallback)((pp => {
          Lp.current = pp, Xp(pp)
        }), [Xp]);
        if ("string" !== typeof Op) throw new Error("value must be typeof string but got " + typeof Op);
        var Wp = "string" === typeof qp ? "cm-theme-" + qp : "cm-theme";
        return (0, Rg.jsx)("div", (0, Zp.e)({
          ref: mp,
          className: Wp + (gp ? " " + gp : "")
        }, Jp))
      }));
    Ag.displayName = "CodeMirror";
    const yg = Ag
  },
  54620: (pp, op, gp) => {
    function Zp() {
      var pp = arguments[0];
      "string" == typeof pp && (pp = document.createElement(pp));
      var op = 1,
        gp = arguments[1];
      if (gp && "object" == typeof gp && null == gp.nodeType && !Array.isArray(gp)) {
        for (var Zp in gp)
          if (Object.prototype.hasOwnProperty.call(gp, Zp)) {
            var zp = gp[Zp];
            "string" == typeof zp ? pp.setAttribute(Zp, zp) : null != zp && (pp[Zp] = zp)
          } op++
      }
      for (; op < arguments.length; op++) Tp(pp, arguments[op]);
      return pp
    }

    function Tp(pp, op) {
      if ("string" == typeof op) pp.appendChild(document.createTextNode(op));
      else if (null == op);
      else if (null != op.nodeType) pp.appendChild(op);
      else {
        if (!Array.isArray(op)) throw new RangeError("Unsupported child node: " + op);
        for (var gp = 0; gp < op.length; gp++) Tp(pp, op[gp])
      }
    }
    gp.d(op, {
      c: () => Zp
    })
  },
  54615: (pp, op, gp) => {
    gp.d(op, {
      d: () => Op
    });
    const Zp = "undefined" == typeof Symbol ? "__\u037c" : Symbol.for("\u037c"),
      Tp = "undefined" == typeof Symbol ? "__styleSet" + Math.floor(1e8 * Math.random()) : Symbol("styleSet"),
      zp = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : {};
    class Op {
      constructor(pp, op) {
        this.rules = [];
        let {
          finish: gp
        } = op || {};

        function Zp(pp) {
          return /^@/.test(pp) ? [pp] : pp.split(/,\s*/)
        }

        function Tp(pp, op, zp, Op) {
          let Dp = [],
            ap = /^@(\w+)\b/.exec(pp[0]),
            Bp = ap && "keyframes" == ap[1];
          if (ap && null == op) return zp.push(pp[0] + ";");
          for (let gp in op) {
            let Op = op[gp];
            if (/&/.test(gp)) Tp(gp.split(/,\s*/).map((op => pp.map((pp => op.replace(/&/, pp))))).reduce(((pp, op) => pp.concat(op))), Op, zp);
            else if (Op && "object" == typeof Op) {
              if (!ap) throw new RangeError("The value of a property (" + gp + ") should be a primitive value.");
              Tp(Zp(gp), Op, Dp, Bp)
            } else null != Op && Dp.push(gp.replace(/_.*/, "").replace(/[A-Z]/g, (pp => "-" + pp.toLowerCase())) + ": " + Op + ";")
          }(Dp.length || Bp) && zp.push((!gp || ap || Op ? pp : pp.map(gp)).join(", ") + " {" + Dp.join(" ") + "}")
        }
        for (let zp in pp) Tp(Zp(zp), pp[zp], this.rules)
      }
      getRules() {
        return this.rules.join("\n")
      }
      static newName() {
        let pp = zp[Zp] || 1;
        return zp[Zp] = pp + 1, "\u037c" + pp.toString(36)
      }
      static mount(pp, op, gp) {
        let Zp = pp[Tp],
          zp = gp && gp.nonce;
        Zp ? zp && Zp.setNonce(zp) : Zp = new ap(pp, zp), Zp.mount(Array.isArray(op) ? op : [op], pp)
      }
    }
    let Dp = new Map;
    class ap {
      constructor(pp, op) {
        let gp = pp.ownerDocument || pp,
          Zp = gp.defaultView;
        if (!pp.head && pp.adoptedStyleSheets && Zp.CSSStyleSheet) {
          let op = Dp.get(gp);
          if (op) return pp[Tp] = op;
          this.sheet = new Zp.CSSStyleSheet, Dp.set(gp, this)
        } else this.styleTag = gp.createElement("style"), op && this.styleTag.setAttribute("nonce", op);
        this.modules = [], pp[Tp] = this
      }
      mount(pp, op) {
        let gp = this.sheet,
          Zp = 0,
          Tp = 0;
        for (let zp = 0; zp < pp.length; zp++) {
          let op = pp[zp],
            Op = this.modules.indexOf(op);
          if (Op < Tp && Op > -1 && (this.modules.splice(Op, 1), Tp--, Op = -1), -1 == Op) {
            if (this.modules.splice(Tp++, 0, op), gp)
              for (let pp = 0; pp < op.rules.length; pp++) gp.insertRule(op.rules[pp], Zp++)
          } else {
            for (; Tp < Op;) Zp += this.modules[Tp++].rules.length;
            Zp += op.rules.length, Tp++
          }
        }
        if (gp) op.adoptedStyleSheets.indexOf(this.sheet) < 0 && (op.adoptedStyleSheets = [this.sheet, ...op.adoptedStyleSheets]);
        else {
          let pp = "";
          for (let op = 0; op < this.modules.length; op++) pp += this.modules[op].getRules() + "\n";
          this.styleTag.textContent = pp;
          let gp = op.head || op;
          this.styleTag.parentNode != gp && gp.insertBefore(this.styleTag, gp.firstChild)
        }
      }
      setNonce(pp) {
        this.styleTag && this.styleTag.getAttribute("nonce") != pp && this.styleTag.setAttribute("nonce", pp)
      }
    }
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);