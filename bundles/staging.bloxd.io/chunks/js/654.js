export const id = 654;
export const ids = [654];
export const modules = {
  56775: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => jL,
      h: () => PL,
      j: () => aL,
      m: () => fb,
      n: () => IL,
      p: () => mb,
      t: () => wL
    });
    var Yb = Qb(56777),
      Vb = Qb(56779),
      Hb = Qb(56802);
    class Sb {
      constructor(bb, Lb, Qb, Yb) {
        this.state = bb, this.pos = Lb, this.explicit = Qb, this.view = Yb, this.abortListeners = [], this.abortOnDocChange = !1
      }
      tokenBefore(bb) {
        let Lb = (0, Hb._)(this.state).resolveInner(this.pos, -1);
        for (; Lb && bb.indexOf(Lb.name) < 0;) Lb = Lb.parent;
        return Lb ? {
          from: Lb.from,
          to: this.pos,
          text: this.state.sliceDoc(Lb.from, this.pos),
          type: Lb.type
        } : null
      }
      matchBefore(bb) {
        let Lb = this.state.doc.lineAt(this.pos),
          Qb = Math.max(Lb.from, this.pos - 250),
          Yb = Lb.text.slice(Qb - Lb.from, this.pos - Lb.from),
          Vb = Yb.search(wb(bb, !1));
        return Vb < 0 ? null : {
          from: Qb + Vb,
          to: this.pos,
          text: Yb.slice(Vb)
        }
      }
      get aborted() {
        return null == this.abortListeners
      }
      addEventListener(bb, Lb, Qb) {
        "abort" == bb && this.abortListeners && (this.abortListeners.push(Lb), Qb && Qb.onDocChange && (this.abortOnDocChange = !0))
      }
    }

    function rb(bb) {
      let Lb = Object.keys(bb).join(""),
        Qb = /\w/.test(Lb);
      return Qb && (Lb = Lb.replace(/\w/g, "")), `[${Qb?"\\w":""}${Lb.replace(/[^\w\s]/g,"\\$&")}]`
    }

    function fb(bb) {
      let Lb = bb.map((bb => "string" == typeof bb ? {
          label: bb
        } : bb)),
        [Qb, Yb] = Lb.every((bb => /^\w+$/.test(bb.label))) ? [/\w*$/, /\w+$/] : function(bb) {
          let Lb = Object.create(null),
            Qb = Object.create(null);
          for (let {
              label: Vb
            }
            of bb) {
            Lb[Vb[0]] = !0;
            for (let bb = 1; bb < Vb.length; bb++) Qb[Vb[bb]] = !0
          }
          let Yb = rb(Lb) + rb(Qb) + "*$";
          return [new RegExp("^" + Yb), new RegExp(Yb)]
        }(Lb);
      return bb => {
        let Vb = bb.matchBefore(Yb);
        return Vb || bb.explicit ? {
          from: Vb ? Vb.from : bb.pos,
          options: Lb,
          validFor: Qb
        } : null
      }
    }

    function mb(bb, Lb) {
      return Qb => {
        for (let Lb = (0, Hb._)(Qb.state).resolveInner(Qb.pos, -1); Lb; Lb = Lb.parent) {
          if (bb.indexOf(Lb.name) > -1) return null;
          if (Lb.type.isTop) break
        }
        return Lb(Qb)
      }
    }
    class Ab {
      constructor(bb, Lb, Qb, Yb) {
        this.completion = bb, this.source = Lb, this.match = Qb, this.score = Yb
      }
    }

    function Fb(bb) {
      return bb.selection.main.from
    }

    function wb(bb, Lb) {
      var Qb;
      let {
        source: Yb
      } = bb, Vb = Lb && "^" != Yb[0], Hb = "$" != Yb[Yb.length - 1];
      return Vb || Hb ? new RegExp(`${Vb?"^":""}(?:${Yb})${Hb?"$":""}`, null !== (Qb = bb.flags) && void 0 !== Qb ? Qb : bb.ignoreCase ? "i" : "") : bb
    }
    const Xb = Yb.b.define();

    function Gb(bb, Lb, Qb, Vb) {
      let {
        main: Hb
      } = bb.selection, Sb = Qb - Hb.from, rb = Vb - Hb.from;
      return {
        ...bb.changeByRange((fb => {
          if (fb != Hb && Qb != Vb && bb.sliceDoc(fb.from + Sb, fb.from + rb) != bb.sliceDoc(Qb, Vb)) return {
            range: fb
          };
          let mb = bb.toText(Lb);
          return {
            changes: {
              from: fb.from + Sb,
              to: Vb == Hb.from ? fb.to : fb.from + rb,
              insert: mb
            },
            range: Yb.l.cursor(fb.from + Sb + mb.length)
          }
        })),
        scrollIntoView: !0,
        userEvent: "input.complete"
      }
    }
    const Tb = new WeakMap;

    function kb(bb) {
      if (!Array.isArray(bb)) return bb;
      let Lb = Tb.get(bb);
      return Lb || Tb.set(bb, Lb = fb(bb)), Lb
    }
    const ib = Yb.G.define(),
      ab = Yb.G.define();
    class lb {
      constructor(bb) {
        this.pattern = bb, this.chars = [], this.folded = [], this.any = [], this.precise = [], this.byWord = [], this.score = 0, this.matched = [];
        for (let Lb = 0; Lb < bb.length;) {
          let Qb = (0, Yb.S)(bb, Lb),
            Vb = (0, Yb.W)(Qb);
          this.chars.push(Qb);
          let Hb = bb.slice(Lb, Lb + Vb),
            Sb = Hb.toUpperCase();
          this.folded.push((0, Yb.S)(Sb == Hb ? Hb.toLowerCase() : Sb, 0)), Lb += Vb
        }
        this.astral = bb.length != this.chars.length
      }
      ret(bb, Lb) {
        return this.score = bb, this.matched = Lb, this
      }
      match(bb) {
        if (0 == this.pattern.length) return this.ret(-100, []);
        if (bb.length < this.pattern.length) return null;
        let {
          chars: Lb,
          folded: Qb,
          any: Vb,
          precise: Hb,
          byWord: Sb
        } = this;
        if (1 == Lb.length) {
          let Vb = (0, Yb.S)(bb, 0),
            Hb = (0, Yb.W)(Vb),
            Sb = Hb == bb.length ? 0 : -100;
          if (Vb == Lb[0]);
          else {
            if (Vb != Qb[0]) return null;
            Sb += -200
          }
          return this.ret(Sb, [0, Hb])
        }
        let rb = bb.indexOf(this.pattern);
        if (0 == rb) return this.ret(bb.length == this.pattern.length ? 0 : -100, [0, this.pattern.length]);
        let fb = Lb.length,
          mb = 0;
        if (rb < 0) {
          for (let Hb = 0, Sb = Math.min(bb.length, 200); Hb < Sb && mb < fb;) {
            let Sb = (0, Yb.S)(bb, Hb);
            Sb != Lb[mb] && Sb != Qb[mb] || (Vb[mb++] = Hb), Hb += (0, Yb.W)(Sb)
          }
          if (mb < fb) return null
        }
        let Ab = 0,
          Fb = 0,
          wb = !1,
          Xb = 0,
          Gb = -1,
          Tb = -1,
          kb = /[a-z]/.test(bb),
          ib = !0;
        for (let ab = 0, lb = Math.min(bb.length, 200), Nb = 0; ab < lb && Fb < fb;) {
          let Vb = (0, Yb.S)(bb, ab);
          rb < 0 && (Ab < fb && Vb == Lb[Ab] && (Hb[Ab++] = ab), Xb < fb && (Vb == Lb[Xb] || Vb == Qb[Xb] ? (0 == Xb && (Gb = ab), Tb = ab + 1, Xb++) : Xb = 0));
          let mb, lb = Vb < 255 ? Vb >= 48 && Vb <= 57 || Vb >= 97 && Vb <= 122 ? 2 : Vb >= 65 && Vb <= 90 ? 1 : 0 : (mb = (0, Yb.kb)(Vb)) != mb.toLowerCase() ? 1 : mb != mb.toUpperCase() ? 2 : 0;
          (!ab || 1 == lb && kb || 0 == Nb && 0 != lb) && (Lb[Fb] == Vb || Qb[Fb] == Vb && (wb = !0) ? Sb[Fb++] = ab : Sb.length && (ib = !1)), Nb = lb, ab += (0, Yb.W)(Vb)
        }
        return Fb == fb && 0 == Sb[0] && ib ? this.result((wb ? -200 : 0) - 100, Sb, bb) : Xb == fb && 0 == Gb ? this.ret(-200 - bb.length + (Tb == bb.length ? 0 : -100), [0, Tb]) : rb > -1 ? this.ret(-700 - bb.length, [rb, rb + this.pattern.length]) : Xb == fb ? this.ret(-900 - bb.length, [Gb, Tb]) : Fb == fb ? this.result((wb ? -200 : 0) - 100 - 700 + (ib ? 0 : -1100), Sb, bb) : 2 == Lb.length ? null : this.result((Vb[0] ? -700 : 0) - 200 - 1100, Vb, bb)
      }
      result(bb, Lb, Qb) {
        let Vb = [],
          Hb = 0;
        for (let Sb of Lb) {
          let bb = Sb + (this.astral ? (0, Yb.W)((0, Yb.S)(Qb, Sb)) : 1);
          Hb && Vb[Hb - 1] == Sb ? Vb[Hb - 1] = bb : (Vb[Hb++] = Sb, Vb[Hb++] = bb)
        }
        return this.ret(bb - Qb.length, Vb)
      }
    }
    class Nb {
      constructor(bb) {
        this.pattern = bb, this.matched = [], this.score = 0, this.folded = bb.toLowerCase()
      }
      match(bb) {
        if (bb.length < this.pattern.length) return null;
        let Lb = bb.slice(0, this.pattern.length),
          Qb = Lb == this.pattern ? 0 : Lb.toLowerCase() == this.folded ? -200 : null;
        return null == Qb ? null : (this.matched = [0, Lb.length], this.score = Qb + (bb.length == this.pattern.length ? 0 : -100), this)
      }
    }
    const sb = Yb.r.define({
      combine: bb => (0, Yb._)(bb, {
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
        positionInfo: zb,
        filterStrict: !1,
        compareCompletions: (bb, Lb) => (bb.sortText || bb.label).localeCompare(Lb.sortText || Lb.label),
        interactionDelay: 75,
        updateSyncTime: 100
      }, {
        defaultKeymap: (bb, Lb) => bb && Lb,
        closeOnBlur: (bb, Lb) => bb && Lb,
        icons: (bb, Lb) => bb && Lb,
        tooltipClass: (bb, Lb) => Qb => xb(bb(Qb), Lb(Qb)),
        optionClass: (bb, Lb) => Qb => xb(bb(Qb), Lb(Qb)),
        addToOptions: (bb, Lb) => bb.concat(Lb),
        filterStrict: (bb, Lb) => bb || Lb
      })
    });

    function xb(bb, Lb) {
      return bb ? Lb ? bb + " " + Lb : bb : Lb
    }

    function zb(bb, Lb, Qb, Yb, Hb, Sb) {
      let rb, fb, mb = bb.textDirection == Vb.f.RTL,
        Ab = mb,
        Fb = !1,
        wb = "top",
        Xb = Lb.left - Hb.left,
        Gb = Hb.right - Lb.right,
        Tb = Yb.right - Yb.left,
        kb = Yb.bottom - Yb.top;
      if (Ab && Xb < Math.min(Tb, Gb) ? Ab = !1 : !Ab && Gb < Math.min(Tb, Xb) && (Ab = !0), Tb <= (Ab ? Xb : Gb)) rb = Math.max(Hb.top, Math.min(Qb.top, Hb.bottom - kb)) - Lb.top, fb = Math.min(400, Ab ? Xb : Gb);
      else {
        Fb = !0, fb = Math.min(400, (mb ? Lb.right : Hb.right - Lb.left) - 30);
        let bb = Hb.bottom - Lb.bottom;
        bb >= kb || bb > Lb.top ? rb = Qb.bottom - Lb.top : (wb = "bottom", rb = Lb.bottom - Qb.top)
      }
      return {
        style: `${wb}: ${rb/((Lb.bottom-Lb.top)/Sb.offsetHeight)}px; max-width: ${fb/((Lb.right-Lb.left)/Sb.offsetWidth)}px`,
        class: "cm-completionInfo-" + (Fb ? mb ? "left-narrow" : "right-narrow" : Ab ? "left" : "right")
      }
    }
    const Pb = Yb.G.define();

    function gb(bb, Lb, Qb) {
      if (bb <= Qb) return {
        from: 0,
        to: bb
      };
      if (Lb < 0 && (Lb = 0), Lb <= bb >> 1) {
        let bb = Math.floor(Lb / Qb);
        return {
          from: bb * Qb,
          to: (bb + 1) * Qb
        }
      }
      let Yb = Math.floor((bb - Lb) / Qb);
      return {
        from: bb - (Yb + 1) * Qb,
        to: bb - Yb * Qb
      }
    }
    class Jb {
      constructor(bb, Lb, Qb) {
        this.view = bb, this.stateField = Lb, this.applyCompletion = Qb, this.info = null, this.infoDestroy = null, this.placeInfoReq = {
          read: () => this.measureInfo(),
          write: bb => this.placeInfo(bb),
          key: this
        }, this.space = null, this.currentClass = "";
        let Yb = bb.state.field(Lb),
          {
            options: Vb,
            selected: Hb
          } = Yb.open,
          Sb = bb.state.facet(sb);
        this.optionContent = function(bb) {
          let Lb = bb.addToOptions.slice();
          return bb.icons && Lb.push({
            render(bb) {
              let Lb = document.createElement("div");
              return Lb.classList.add("cm-completionIcon"), bb.type && Lb.classList.add(...bb.type.split(/\s+/g).map((bb => "cm-completionIcon-" + bb))), Lb.setAttribute("aria-hidden", "true"), Lb
            },
            position: 20
          }), Lb.push({
            render(bb, Lb, Qb, Yb) {
              let Vb = document.createElement("span");
              Vb.className = "cm-completionLabel";
              let Hb = bb.displayLabel || bb.label,
                Sb = 0;
              for (let rb = 0; rb < Yb.length;) {
                let bb = Yb[rb++],
                  Lb = Yb[rb++];
                bb > Sb && Vb.appendChild(document.createTextNode(Hb.slice(Sb, bb)));
                let Qb = Vb.appendChild(document.createElement("span"));
                Qb.appendChild(document.createTextNode(Hb.slice(bb, Lb))), Qb.className = "cm-completionMatchedText", Sb = Lb
              }
              return Sb < Hb.length && Vb.appendChild(document.createTextNode(Hb.slice(Sb))), Vb
            },
            position: 50
          }, {
            render(bb) {
              if (!bb.detail) return null;
              let Lb = document.createElement("span");
              return Lb.className = "cm-completionDetail", Lb.textContent = bb.detail, Lb
            },
            position: 80
          }), Lb.sort(((bb, Lb) => bb.position - Lb.position)).map((bb => bb.render))
        }(Sb), this.optionClass = Sb.optionClass, this.tooltipClass = Sb.tooltipClass, this.range = gb(Vb.length, Hb, Sb.maxRenderedOptions), this.dom = document.createElement("div"), this.dom.className = "cm-tooltip-autocomplete", this.updateTooltipClass(bb.state), this.dom.addEventListener("mousedown", (Qb => {
          let {
            options: Yb
          } = bb.state.field(Lb).open;
          for (let Lb, Vb = Qb.target; Vb && Vb != this.dom; Vb = Vb.parentNode)
            if ("LI" == Vb.nodeName && (Lb = /-(\d+)$/.exec(Vb.id)) && +Lb[1] < Yb.length) return this.applyCompletion(bb, Yb[+Lb[1]]), void Qb.preventDefault();
          if (Qb.target == this.list) {
            let Lb = this.list.classList.contains("cm-completionListIncompleteTop") && Qb.clientY < this.list.firstChild.getBoundingClientRect().top ? this.range.from - 1 : this.list.classList.contains("cm-completionListIncompleteBottom") && Qb.clientY > this.list.lastChild.getBoundingClientRect().bottom ? this.range.to : null;
            null != Lb && (bb.dispatch({
              effects: Pb.of(Lb)
            }), Qb.preventDefault())
          }
        })), this.dom.addEventListener("focusout", (Lb => {
          let Qb = bb.state.field(this.stateField, !1);
          Qb && Qb.tooltip && bb.state.facet(sb).closeOnBlur && Lb.relatedTarget != bb.contentDOM && bb.dispatch({
            effects: ab.of(null)
          })
        })), this.showOptions(Vb, Yb.id)
      }
      mount() {
        this.updateSel()
      }
      showOptions(bb, Lb) {
        this.list && this.list.remove(), this.list = this.dom.appendChild(this.createListBox(bb, Lb, this.range)), this.list.addEventListener("scroll", (() => {
          this.info && this.view.requestMeasure(this.placeInfoReq)
        }))
      }
      update(bb) {
        var Lb;
        let Qb = bb.state.field(this.stateField),
          Yb = bb.startState.field(this.stateField);
        if (this.updateTooltipClass(bb.state), Qb != Yb) {
          let {
            options: Vb,
            selected: Hb,
            disabled: Sb
          } = Qb.open;
          Yb.open && Yb.open.options == Vb || (this.range = gb(Vb.length, Hb, bb.state.facet(sb).maxRenderedOptions), this.showOptions(Vb, Qb.id)), this.updateSel(), Sb != (null === (Lb = Yb.open) || void 0 === Lb ? void 0 : Lb.disabled) && this.dom.classList.toggle("cm-tooltip-autocomplete-disabled", !!Sb)
        }
      }
      updateTooltipClass(bb) {
        let Lb = this.tooltipClass(bb);
        if (Lb != this.currentClass) {
          for (let bb of this.currentClass.split(" ")) bb && this.dom.classList.remove(bb);
          for (let bb of Lb.split(" ")) bb && this.dom.classList.add(bb);
          this.currentClass = Lb
        }
      }
      positioned(bb) {
        this.space = bb, this.info && this.view.requestMeasure(this.placeInfoReq)
      }
      updateSel() {
        let bb = this.view.state.field(this.stateField),
          Lb = bb.open;
        (Lb.selected > -1 && Lb.selected < this.range.from || Lb.selected >= this.range.to) && (this.range = gb(Lb.options.length, Lb.selected, this.view.state.facet(sb).maxRenderedOptions), this.showOptions(Lb.options, bb.id));
        let Qb = this.updateSelectedOption(Lb.selected);
        if (Qb) {
          this.destroyInfo();
          let {
            completion: Yb
          } = Lb.options[Lb.selected], {
            info: Hb
          } = Yb;
          if (!Hb) return;
          let Sb = "string" === typeof Hb ? document.createTextNode(Hb) : Hb(Yb);
          if (!Sb) return;
          "then" in Sb ? Sb.then((Lb => {
            Lb && this.view.state.field(this.stateField, !1) == bb && this.addInfoPane(Lb, Yb)
          })).catch((bb => (0, Vb.S)(this.view.state, bb, "completion info"))) : (this.addInfoPane(Sb, Yb), Qb.setAttribute("aria-describedby", this.info.id))
        }
      }
      addInfoPane(bb, Lb) {
        this.destroyInfo();
        let Qb = this.info = document.createElement("div");
        if (Qb.className = "cm-tooltip cm-completionInfo", Qb.id = "cm-completionInfo-" + Math.floor(65535 * Math.random()).toString(16), null != bb.nodeType) Qb.appendChild(bb), this.infoDestroy = null;
        else {
          let {
            dom: Lb,
            destroy: Yb
          } = bb;
          Qb.appendChild(Lb), this.infoDestroy = Yb || null
        }
        this.dom.appendChild(Qb), this.view.requestMeasure(this.placeInfoReq)
      }
      updateSelectedOption(bb) {
        let Lb = null;
        for (let Qb = this.list.firstChild, Yb = this.range.from; Qb; Qb = Qb.nextSibling, Yb++) "LI" == Qb.nodeName && Qb.id ? Yb == bb ? Qb.hasAttribute("aria-selected") || (Qb.setAttribute("aria-selected", "true"), Lb = Qb) : Qb.hasAttribute("aria-selected") && (Qb.removeAttribute("aria-selected"), Qb.removeAttribute("aria-describedby")) : Yb--;
        return Lb && function(bb, Lb) {
          let Qb = bb.getBoundingClientRect(),
            Yb = Lb.getBoundingClientRect(),
            Vb = Qb.height / bb.offsetHeight;
          Yb.top < Qb.top ? bb.scrollTop -= (Qb.top - Yb.top) / Vb : Yb.bottom > Qb.bottom && (bb.scrollTop += (Yb.bottom - Qb.bottom) / Vb)
        }(this.list, Lb), Lb
      }
      measureInfo() {
        let bb = this.dom.querySelector("[aria-selected]");
        if (!bb || !this.info) return null;
        let Lb = this.dom.getBoundingClientRect(),
          Qb = this.info.getBoundingClientRect(),
          Yb = bb.getBoundingClientRect(),
          Vb = this.space;
        if (!Vb) {
          let bb = this.dom.ownerDocument.documentElement;
          Vb = {
            left: 0,
            top: 0,
            right: bb.clientWidth,
            bottom: bb.clientHeight
          }
        }
        return Yb.top > Math.min(Vb.bottom, Lb.bottom) - 10 || Yb.bottom < Math.max(Vb.top, Lb.top) + 10 ? null : this.view.state.facet(sb).positionInfo(this.view, Lb, Yb, Qb, Vb, this.dom)
      }
      placeInfo(bb) {
        this.info && (bb ? (bb.style && (this.info.style.cssText = bb.style), this.info.className = "cm-tooltip cm-completionInfo " + (bb.class || "")) : this.info.style.cssText = "top: -1e6px")
      }
      createListBox(bb, Lb, Qb) {
        const Yb = document.createElement("ul");
        Yb.id = Lb, Yb.setAttribute("role", "listbox"), Yb.setAttribute("aria-expanded", "true"), Yb.setAttribute("aria-label", this.view.state.phrase("Completions")), Yb.addEventListener("mousedown", (bb => {
          bb.target == Yb && bb.preventDefault()
        }));
        let Vb = null;
        for (let Hb = Qb.from; Hb < Qb.to; Hb++) {
          let {
            completion: Sb,
            match: rb
          } = bb[Hb], {
            section: fb
          } = Sb;
          if (fb) {
            let bb = "string" == typeof fb ? fb : fb.name;
            if (bb != Vb && (Hb > Qb.from || 0 == Qb.from))
              if (Vb = bb, "string" != typeof fb && fb.header) Yb.appendChild(fb.header(fb));
              else {
                Yb.appendChild(document.createElement("completion-section")).textContent = bb
              }
          }
          const mb = Yb.appendChild(document.createElement("li"));
          mb.id = Lb + "-" + Hb, mb.setAttribute("role", "option");
          let Ab = this.optionClass(Sb);
          Ab && (mb.className = Ab);
          for (let bb of this.optionContent) {
            let Lb = bb(Sb, this.view.state, this.view, rb);
            Lb && mb.appendChild(Lb)
          }
        }
        return Qb.from && Yb.classList.add("cm-completionListIncompleteTop"), Qb.to < bb.length && Yb.classList.add("cm-completionListIncompleteBottom"), Yb
      }
      destroyInfo() {
        this.info && (this.infoDestroy && this.infoDestroy(), this.info.remove(), this.info = null)
      }
      destroy() {
        this.destroyInfo()
      }
    }

    function eb(bb, Lb) {
      return Qb => new Jb(Qb, bb, Lb)
    }

    function Kb(bb) {
      return 100 * (bb.boost || 0) + (bb.apply ? 10 : 0) + (bb.info ? 5 : 0) + (bb.type ? 1 : 0)
    }
    class pb {
      constructor(bb, Lb, Qb, Yb, Vb, Hb) {
        this.options = bb, this.attrs = Lb, this.tooltip = Qb, this.timestamp = Yb, this.selected = Vb, this.disabled = Hb
      }
      setSelected(bb, Lb) {
        return bb == this.selected || bb >= this.options.length ? this : new pb(this.options, Ib(Lb, bb), this.tooltip, this.timestamp, bb, this.disabled)
      }
      static build(bb, Lb, Qb, Yb, Vb, Hb) {
        if (Yb && !Hb && bb.some((bb => bb.isPending))) return Yb.setDisabled();
        let Sb = function(bb, Lb) {
          let Qb = [],
            Yb = null,
            Vb = null,
            Hb = bb => {
              Qb.push(bb);
              let {
                section: Lb
              } = bb.completion;
              if (Lb) {
                Yb || (Yb = []);
                let bb = "string" == typeof Lb ? Lb : Lb.name;
                Yb.some((Lb => Lb.name == bb)) || Yb.push("string" == typeof Lb ? {
                  name: bb
                } : Lb)
              }
            },
            Sb = Lb.facet(sb);
          for (let Fb of bb)
            if (Fb.hasResult()) {
              let bb = Fb.result.getMatch;
              if (!1 === Fb.result.filter)
                for (let Lb of Fb.result.options) Hb(new Ab(Lb, Fb.source, bb ? bb(Lb) : [], 1e9 - Qb.length));
              else {
                let Qb, Yb = Lb.sliceDoc(Fb.from, Fb.to),
                  rb = Sb.filterStrict ? new Nb(Yb) : new lb(Yb);
                for (let Lb of Fb.result.options)
                  if (Qb = rb.match(Lb.label)) {
                    let Yb = Lb.displayLabel ? bb ? bb(Lb, Qb.matched) : [] : Qb.matched,
                      Sb = Qb.score + (Lb.boost || 0);
                    if (Hb(new Ab(Lb, Fb.source, Yb, Sb)), "object" == typeof Lb.section && "dynamic" === Lb.section.rank) {
                      let {
                        name: bb
                      } = Lb.section;
                      Vb || (Vb = Object.create(null)), Vb[bb] = Math.max(Sb, Vb[bb] || -1e9)
                    }
                  }
              }
            } if (Yb) {
            let bb = Object.create(null),
              Lb = 0,
              Hb = (bb, Lb) => ("dynamic" === bb.rank && "dynamic" === Lb.rank ? Vb[Lb.name] - Vb[bb.name] : 0) || ("number" == typeof bb.rank ? bb.rank : 1e9) - ("number" == typeof Lb.rank ? Lb.rank : 1e9) || (bb.name < Lb.name ? -1 : 1);
            for (let Qb of Yb.sort(Hb)) Lb -= 1e5, bb[Qb.name] = Lb;
            for (let Yb of Qb) {
              let {
                section: Lb
              } = Yb.completion;
              Lb && (Yb.score += bb["string" == typeof Lb ? Lb : Lb.name])
            }
          }
          let rb = [],
            fb = null,
            mb = Sb.compareCompletions;
          for (let Ab of Qb.sort(((bb, Lb) => Lb.score - bb.score || mb(bb.completion, Lb.completion)))) {
            let bb = Ab.completion;
            !fb || fb.label != bb.label || fb.detail != bb.detail || null != fb.type && null != bb.type && fb.type != bb.type || fb.apply != bb.apply || fb.boost != bb.boost ? rb.push(Ab) : Kb(Ab.completion) > Kb(fb) && (rb[rb.length - 1] = Ab), fb = Ab.completion
          }
          return rb
        }(bb, Lb);
        if (!Sb.length) return Yb && bb.some((bb => bb.isPending)) ? Yb.setDisabled() : null;
        let rb = Lb.facet(sb).selectOnOpen ? 0 : -1;
        if (Yb && Yb.selected != rb && -1 != Yb.selected) {
          let bb = Yb.options[Yb.selected].completion;
          for (let Lb = 0; Lb < Sb.length; Lb++)
            if (Sb[Lb].completion == bb) {
              rb = Lb;
              break
            }
        }
        return new pb(Sb, Ib(Qb, rb), {
          pos: bb.reduce(((bb, Lb) => Lb.hasResult() ? Math.min(bb, Lb.from) : bb), 1e8),
          create: ub,
          above: Vb.aboveCursor
        }, Yb ? Yb.timestamp : Date.now(), rb, !1)
      }
      map(bb) {
        return new pb(this.options, this.attrs, {
          ...this.tooltip,
          pos: bb.mapPos(this.tooltip.pos)
        }, this.timestamp, this.selected, this.disabled)
      }
      setDisabled() {
        return new pb(this.options, this.attrs, this.tooltip, this.timestamp, this.selected, !0)
      }
    }
    class Mb {
      constructor(bb, Lb, Qb) {
        this.active = bb, this.id = Lb, this.open = Qb
      }
      static start() {
        return new Mb(Eb, "cm-ac-" + Math.floor(2e6 * Math.random()).toString(36), null)
      }
      update(bb) {
        let {
          state: Lb
        } = bb, Qb = Lb.facet(sb), Yb = (Qb.override || Lb.languageDataAt("autocomplete", Fb(Lb)).map(kb)).map((Lb => (this.active.find((bb => bb.source == Lb)) || new Bb(Lb, this.active.some((bb => 0 != bb.state)) ? 1 : 0)).update(bb, Qb)));
        Yb.length == this.active.length && Yb.every(((bb, Lb) => bb == this.active[Lb])) && (Yb = this.active);
        let Vb = this.open,
          Hb = bb.effects.some((bb => bb.is(tb)));
        Vb && bb.docChanged && (Vb = Vb.map(bb.changes)), bb.selection || Yb.some((Lb => Lb.hasResult() && bb.changes.touchesRange(Lb.from, Lb.to))) || ! function(bb, Lb) {
          if (bb == Lb) return !0;
          for (let Qb = 0, Yb = 0;;) {
            for (; Qb < bb.length && !bb[Qb].hasResult();) Qb++;
            for (; Yb < Lb.length && !Lb[Yb].hasResult();) Yb++;
            let Vb = Qb == bb.length,
              Hb = Yb == Lb.length;
            if (Vb || Hb) return Vb == Hb;
            if (bb[Qb++].result != Lb[Yb++].result) return !1
          }
        }(Yb, this.active) || Hb ? Vb = pb.build(Yb, Lb, this.id, Vb, Qb, Hb) : Vb && Vb.disabled && !Yb.some((bb => bb.isPending)) && (Vb = null), !Vb && Yb.every((bb => !bb.isPending)) && Yb.some((bb => bb.hasResult())) && (Yb = Yb.map((bb => bb.hasResult() ? new Bb(bb.source, 0) : bb)));
        for (let Sb of bb.effects) Sb.is(Pb) && (Vb = Vb && Vb.setSelected(Sb.value, this.id));
        return Yb == this.active && Vb == this.open ? this : new Mb(Yb, this.id, Vb)
      }
      get tooltip() {
        return this.open ? this.open.tooltip : null
      }
      get attrs() {
        return this.open ? this.open.attrs : this.active.length ? ob : jb
      }
    }
    const ob = {
        "aria-autocomplete": "list"
      },
      jb = {};

    function Ib(bb, Lb) {
      let Qb = {
        "aria-autocomplete": "list",
        "aria-haspopup": "listbox",
        "aria-controls": bb
      };
      return Lb > -1 && (Qb["aria-activedescendant"] = bb + "-" + Lb), Qb
    }
    const Eb = [];

    function Ob(bb, Lb) {
      if (bb.isUserEvent("input.complete")) {
        let Qb = bb.annotation(Xb);
        if (Qb && Lb.activateOnCompletion(Qb)) return 12
      }
      let Qb = bb.isUserEvent("input.type");
      return Qb && Lb.activateOnTyping ? 5 : Qb ? 1 : bb.isUserEvent("delete.backward") ? 2 : bb.selection ? 8 : bb.docChanged ? 16 : 0
    }
    class Bb {
      constructor(bb, Lb) {
        let Qb = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this.source = bb, this.state = Lb, this.explicit = Qb
      }
      hasResult() {
        return !1
      }
      get isPending() {
        return 1 == this.state
      }
      update(bb, Lb) {
        let Qb = Ob(bb, Lb),
          Yb = this;
        (8 & Qb || 16 & Qb && this.touches(bb)) && (Yb = new Bb(Yb.source, 0)), 4 & Qb && 0 == Yb.state && (Yb = new Bb(this.source, 1)), Yb = Yb.updateFor(bb, Qb);
        for (let Vb of bb.effects)
          if (Vb.is(ib)) Yb = new Bb(Yb.source, 1, Vb.value);
          else if (Vb.is(ab)) Yb = new Bb(Yb.source, 0);
        else if (Vb.is(tb))
          for (let bb of Vb.value) bb.source == Yb.source && (Yb = bb);
        return Yb
      }
      updateFor(bb, Lb) {
        return this.map(bb.changes)
      }
      map(bb) {
        return this
      }
      touches(bb) {
        return bb.changes.touchesRange(Fb(bb.state))
      }
    }
    class hb extends Bb {
      constructor(bb, Lb, Qb, Yb, Vb, Hb) {
        super(bb, 3, Lb), this.limit = Qb, this.result = Yb, this.from = Vb, this.to = Hb
      }
      hasResult() {
        return !0
      }
      updateFor(bb, Lb) {
        var Qb;
        if (!(3 & Lb)) return this.map(bb.changes);
        let Yb = this.result;
        Yb.map && !bb.changes.empty && (Yb = Yb.map(Yb, bb.changes));
        let Vb = bb.changes.mapPos(this.from),
          Hb = bb.changes.mapPos(this.to, 1),
          rb = Fb(bb.state);
        if (rb > Hb || !Yb || 2 & Lb && (Fb(bb.startState) == this.from || rb < this.limit)) return new Bb(this.source, 4 & Lb ? 1 : 0);
        let fb = bb.changes.mapPos(this.limit);
        return function(bb, Lb, Qb, Yb) {
          if (!bb) return !1;
          let Vb = Lb.sliceDoc(Qb, Yb);
          return "function" == typeof bb ? bb(Vb, Qb, Yb, Lb) : wb(bb, !0).test(Vb)
        }(Yb.validFor, bb.state, Vb, Hb) ? new hb(this.source, this.explicit, fb, Yb, Vb, Hb) : Yb.update && (Yb = Yb.update(Yb, Vb, Hb, new Sb(bb.state, rb, !1))) ? new hb(this.source, this.explicit, fb, Yb, Yb.from, null !== (Qb = Yb.to) && void 0 !== Qb ? Qb : Fb(bb.state)) : new Bb(this.source, 1, this.explicit)
      }
      map(bb) {
        if (bb.empty) return this;
        return (this.result.map ? this.result.map(this.result, bb) : this.result) ? new hb(this.source, this.explicit, bb.mapPos(this.limit), this.result, bb.mapPos(this.from), bb.mapPos(this.to, 1)) : new Bb(this.source, 0)
      }
      touches(bb) {
        return bb.changes.touchesRange(this.from, this.to)
      }
    }
    const tb = Yb.G.define({
        map: (bb, Lb) => bb.map((bb => bb.map(Lb)))
      }),
      Cb = Yb.K.define({
        create: () => Mb.start(),
        update: (bb, Lb) => bb.update(Lb),
        provide: bb => [Vb.db.from(bb, (bb => bb.tooltip)), Vb.g.contentAttributes.from(bb, (bb => bb.attrs))]
      });

    function qb(bb, Lb) {
      const Qb = Lb.completion.apply || Lb.completion.label;
      let Yb = bb.state.field(Cb).active.find((bb => bb.source == Lb.source));
      return Yb instanceof hb && ("string" == typeof Qb ? bb.dispatch({
        ...Gb(bb.state, Qb, Yb.from, Yb.to),
        annotations: Xb.of(Lb.completion)
      }) : Qb(bb, Lb.completion, Yb.from, Yb.to), !0)
    }
    const ub = eb(Cb, qb);

    function cb(bb) {
      let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "option";
      return Qb => {
        let Yb = Qb.state.field(Cb, !1);
        if (!Yb || !Yb.open || Yb.open.disabled || Date.now() - Yb.open.timestamp < Qb.state.facet(sb).interactionDelay) return !1;
        let Hb, Sb = 1;
        "page" == Lb && (Hb = (0, Vb.w)(Qb, Yb.open.tooltip)) && (Sb = Math.max(2, Math.floor(Hb.dom.offsetHeight / Hb.dom.querySelector("li").offsetHeight) - 1));
        let {
          length: rb
        } = Yb.open.options, fb = Yb.open.selected > -1 ? Yb.open.selected + Sb * (bb ? 1 : -1) : bb ? 0 : rb - 1;
        return fb < 0 ? fb = "page" == Lb ? 0 : rb - 1 : fb >= rb && (fb = "page" == Lb ? rb - 1 : 0), Qb.dispatch({
          effects: Pb.of(fb)
        }), !0
      }
    }
    const yb = bb => !!bb.state.field(Cb, !1) && (bb.dispatch({
      effects: ib.of(!0)
    }), !0);
    class Wb {
      constructor(bb, Lb) {
        this.active = bb, this.context = Lb, this.time = Date.now(), this.updates = [], this.done = void 0
      }
    }
    const Db = Vb.k.fromClass(class {
        constructor(bb) {
          this.view = bb, this.debounceUpdate = -1, this.running = [], this.debounceAccept = -1, this.pendingStart = !1, this.composing = 0;
          for (let Lb of bb.state.field(Cb).active) Lb.isPending && this.startQuery(Lb)
        }
        update(bb) {
          let Lb = bb.state.field(Cb),
            Qb = bb.state.facet(sb);
          if (!bb.selectionSet && !bb.docChanged && bb.startState.field(Cb) == Lb) return;
          let Yb = bb.transactions.some((bb => {
            let Lb = Ob(bb, Qb);
            return 8 & Lb || (bb.selection || bb.docChanged) && !(3 & Lb)
          }));
          for (let rb = 0; rb < this.running.length; rb++) {
            let Lb = this.running[rb];
            if (Yb || Lb.context.abortOnDocChange && bb.docChanged || Lb.updates.length + bb.transactions.length > 50 && Date.now() - Lb.time > 1e3) {
              for (let bb of Lb.context.abortListeners) try {
                bb()
              } catch (Sb) {
                (0, Vb.S)(this.view.state, Sb)
              }
              Lb.context.abortListeners = null, this.running.splice(rb--, 1)
            } else Lb.updates.push(...bb.transactions)
          }
          this.debounceUpdate > -1 && clearTimeout(this.debounceUpdate), bb.transactions.some((bb => bb.effects.some((bb => bb.is(ib))))) && (this.pendingStart = !0);
          let Hb = this.pendingStart ? 50 : Qb.activateOnTypingDelay;
          if (this.debounceUpdate = Lb.active.some((bb => bb.isPending && !this.running.some((Lb => Lb.active.source == bb.source)))) ? setTimeout((() => this.startUpdate()), Hb) : -1, 0 != this.composing)
            for (let Vb of bb.transactions) Vb.isUserEvent("input.type") ? this.composing = 2 : 2 == this.composing && Vb.selection && (this.composing = 3)
        }
        startUpdate() {
          this.debounceUpdate = -1, this.pendingStart = !1;
          let {
            state: bb
          } = this.view, Lb = bb.field(Cb);
          for (let Qb of Lb.active) Qb.isPending && !this.running.some((bb => bb.active.source == Qb.source)) && this.startQuery(Qb);
          this.running.length && Lb.open && Lb.open.disabled && (this.debounceAccept = setTimeout((() => this.accept()), this.view.state.facet(sb).updateSyncTime))
        }
        startQuery(bb) {
          let {
            state: Lb
          } = this.view, Qb = Fb(Lb), Yb = new Sb(Lb, Qb, bb.explicit, this.view), Hb = new Wb(bb, Yb);
          this.running.push(Hb), Promise.resolve(bb.source(Yb)).then((bb => {
            Hb.context.aborted || (Hb.done = bb || null, this.scheduleAccept())
          }), (bb => {
            this.view.dispatch({
              effects: ab.of(null)
            }), (0, Vb.S)(this.view.state, bb)
          }))
        }
        scheduleAccept() {
          this.running.every((bb => void 0 !== bb.done)) ? this.accept() : this.debounceAccept < 0 && (this.debounceAccept = setTimeout((() => this.accept()), this.view.state.facet(sb).updateSyncTime))
        }
        accept() {
          var bb;
          this.debounceAccept > -1 && clearTimeout(this.debounceAccept), this.debounceAccept = -1;
          let Lb = [],
            Qb = this.view.state.facet(sb),
            Yb = this.view.state.field(Cb);
          for (let Vb = 0; Vb < this.running.length; Vb++) {
            let Hb = this.running[Vb];
            if (void 0 === Hb.done) continue;
            if (this.running.splice(Vb--, 1), Hb.done) {
              let Yb = Fb(Hb.updates.length ? Hb.updates[0].startState : this.view.state),
                Vb = Math.min(Yb, Hb.done.from + (Hb.active.explicit ? 0 : 1)),
                Sb = new hb(Hb.active.source, Hb.active.explicit, Vb, Hb.done, Hb.done.from, null !== (bb = Hb.done.to) && void 0 !== bb ? bb : Yb);
              for (let bb of Hb.updates) Sb = Sb.update(bb, Qb);
              if (Sb.hasResult()) {
                Lb.push(Sb);
                continue
              }
            }
            let Sb = Yb.active.find((bb => bb.source == Hb.active.source));
            if (Sb && Sb.isPending)
              if (null == Hb.done) {
                let bb = new Bb(Hb.active.source, 0);
                for (let Lb of Hb.updates) bb = bb.update(Lb, Qb);
                bb.isPending || Lb.push(bb)
              } else this.startQuery(Sb)
          }(Lb.length || Yb.open && Yb.open.disabled) && this.view.dispatch({
            effects: tb.of(Lb)
          })
        }
      }, {
        eventHandlers: {
          blur(bb) {
            let Lb = this.view.state.field(Cb, !1);
            if (Lb && Lb.tooltip && this.view.state.facet(sb).closeOnBlur) {
              let Qb = Lb.open && (0, Vb.w)(this.view, Lb.open.tooltip);
              Qb && Qb.dom.contains(bb.relatedTarget) || setTimeout((() => this.view.dispatch({
                effects: ab.of(null)
              })), 10)
            }
          },
          compositionstart() {
            this.composing = 1
          },
          compositionend() {
            3 == this.composing && setTimeout((() => this.view.dispatch({
              effects: ib.of(!1)
            })), 20), this.composing = 0
          }
        }
      }),
      Ub = "object" == typeof navigator && /Win/.test(navigator.platform),
      Zb = Yb.t.highest(Vb.g.domEventHandlers({
        keydown(bb, Lb) {
          let Qb = Lb.state.field(Cb, !1);
          if (!Qb || !Qb.open || Qb.open.disabled || Qb.open.selected < 0 || bb.key.length > 1 || bb.ctrlKey && (!Ub || !bb.altKey) || bb.metaKey) return !1;
          let Yb = Qb.open.options[Qb.open.selected],
            Vb = Qb.active.find((bb => bb.source == Yb.source)),
            Hb = Yb.completion.commitCharacters || Vb.result.commitCharacters;
          return Hb && Hb.indexOf(bb.key) > -1 && qb(Lb, Yb), !1
        }
      })),
      nb = Vb.g.baseTheme({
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
    class vb {
      constructor(bb, Lb, Qb, Yb) {
        this.field = bb, this.line = Lb, this.from = Qb, this.to = Yb
      }
    }
    class Rb {
      constructor(bb, Lb, Qb) {
        this.field = bb, this.from = Lb, this.to = Qb
      }
      map(bb) {
        let Lb = bb.mapPos(this.from, -1, Yb.s.TrackDel),
          Qb = bb.mapPos(this.to, 1, Yb.s.TrackDel);
        return null == Lb || null == Qb ? null : new Rb(this.field, Lb, Qb)
      }
    }
    class db {
      constructor(bb, Lb) {
        this.lines = bb, this.fieldPositions = Lb
      }
      instantiate(bb, Lb) {
        let Qb = [],
          Yb = [Lb],
          Vb = bb.doc.lineAt(Lb),
          Sb = /^\s*/.exec(Vb.text)[0];
        for (let fb of this.lines) {
          if (Qb.length) {
            let Qb = Sb,
              Vb = /^\t*/.exec(fb)[0].length;
            for (let Lb = 0; Lb < Vb; Lb++) Qb += bb.facet(Hb.R);
            Yb.push(Lb + Qb.length - Vb), fb = Qb + fb.slice(Vb)
          }
          Qb.push(fb), Lb += fb.length + 1
        }
        let rb = this.fieldPositions.map((bb => new Rb(bb.field, Yb[bb.line] + bb.from, Yb[bb.line] + bb.to)));
        return {
          text: Qb,
          mk: rb
        }
      }
      static parse(bb) {
        let Lb, Qb = [],
          Yb = [],
          Vb = [];
        for (let Hb of bb.split(/\r\n?|\n/)) {
          for (; Lb = /[#$]\{(?:(\d+)(?::([^{}]*))?|((?:\\[{}]|[^{}])*))\}/.exec(Hb);) {
            let bb = Lb[1] ? +Lb[1] : null,
              Sb = Lb[2] || Lb[3] || "",
              rb = -1,
              fb = Sb.replace(/\\[{}]/g, (bb => bb[1]));
            for (let Lb = 0; Lb < Qb.length; Lb++)(null != bb ? Qb[Lb].seq == bb : fb && Qb[Lb].name == fb) && (rb = Lb);
            if (rb < 0) {
              let Lb = 0;
              for (; Lb < Qb.length && (null == bb || null != Qb[Lb].seq && Qb[Lb].seq < bb);) Lb++;
              Qb.splice(Lb, 0, {
                seq: bb,
                name: fb
              }), rb = Lb;
              for (let bb of Vb) bb.field >= rb && bb.field++
            }
            for (let Qb of Vb)
              if (Qb.line == Yb.length && Qb.from > Lb.index) {
                let bb = Lb[2] ? 3 + (Lb[1] || "").length : 2;
                Qb.from -= bb, Qb.to -= bb
              } Vb.push(new vb(rb, Yb.length, Lb.index, Lb.index + fb.length)), Hb = Hb.slice(0, Lb.index) + Sb + Hb.slice(Lb.index + Lb[0].length)
          }
          Hb = Hb.replace(/\\([{}])/g, ((bb, Lb, Qb) => {
            for (let Hb of Vb) Hb.line == Yb.length && Hb.from > Qb && (Hb.from--, Hb.to--);
            return Lb
          })), Yb.push(Hb)
        }
        return new db(Yb, Vb)
      }
    }
    let bL = Vb.c.widget({
        widget: new class extends Vb.m {
          toDOM() {
            let bb = document.createElement("span");
            return bb.className = "cm-snippetFieldPosition", bb
          }
          ignoreEvent() {
            return !1
          }
        }
      }),
      LL = Vb.c.mark({
        class: "cm-snippetField"
      });
    class QL {
      constructor(bb, Lb) {
        this.mk = bb, this.active = Lb, this.deco = Vb.c.set(bb.map((bb => (bb.from == bb.to ? bL : LL).range(bb.from, bb.to))), !0)
      }
      map(bb) {
        let Lb = [];
        for (let Qb of this.mk) {
          let Yb = Qb.map(bb);
          if (!Yb) return null;
          Lb.push(Yb)
        }
        return new QL(Lb, this.active)
      }
      selectionInsideField(bb) {
        return bb.mk.every((bb => this.mk.some((Lb => Lb.field == this.active && Lb.from <= bb.from && Lb.to >= bb.to))))
      }
    }
    const YL = Yb.G.define({
        map: (bb, Lb) => bb && bb.map(Lb)
      }),
      VL = Yb.G.define(),
      HL = Yb.K.define({
        create: () => null,
        update(bb, Lb) {
          for (let Qb of Lb.effects) {
            if (Qb.is(YL)) return Qb.value;
            if (Qb.is(VL) && bb) return new QL(bb.mk, Qb.value)
          }
          return bb && Lb.docChanged && (bb = bb.map(Lb.changes)), bb && Lb.selection && !bb.selectionInsideField(Lb.selection) && (bb = null), bb
        },
        provide: bb => Vb.g.nQ.from(bb, (bb => bb ? bb.deco : Vb.c.none))
      });

    function SL(bb, Lb) {
      return Yb.l.create(bb.filter((bb => bb.field == Lb)).map((bb => Yb.l.range(bb.from, bb.to))))
    }

    function rL(bb) {
      let Lb = db.parse(bb);
      return (bb, Qb, Vb, Hb) => {
        let {
          text: Sb,
          mk: rb
        } = Lb.instantiate(bb.state, Vb), {
          main: fb
        } = bb.state.selection, mb = {
          changes: {
            from: Vb,
            to: Hb == fb.from ? fb.to : Hb,
            insert: Yb.N.of(Sb)
          },
          scrollIntoView: !0,
          annotations: Qb ? [Xb.of(Qb), Yb.O.userEvent.of("input.complete")] : void 0
        };
        if (rb.length && (mb.selection = SL(rb, 0)), rb.some((bb => bb.field > 0))) {
          let Lb = new QL(rb, 0),
            Qb = mb.effects = [YL.of(Lb)];
          void 0 === bb.state.field(HL, !1) && Qb.push(Yb.G.appendConfig.of([HL, FL, XL, nb]))
        }
        bb.dispatch(bb.state.update(mb))
      }
    }

    function fL(bb) {
      return Lb => {
        let {
          state: Qb,
          dispatch: Yb
        } = Lb, Vb = Qb.field(HL, !1);
        if (!Vb || bb < 0 && 0 == Vb.active) return !1;
        let Hb = Vb.active + bb,
          Sb = bb > 0 && !Vb.mk.some((Lb => Lb.field == Hb + bb));
        return Yb(Qb.update({
          selection: SL(Vb.mk, Hb),
          effects: YL.of(Sb ? null : new QL(Vb.mk, Hb)),
          scrollIntoView: !0
        })), !0
      }
    }
    const mL = [{
        key: "Tab",
        run: fL(1),
        shift: fL(-1)
      }, {
        key: "Escape",
        run: bb => {
          let {
            state: Lb,
            dispatch: Qb
          } = bb;
          return !!Lb.field(HL, !1) && (Qb(Lb.update({
            effects: YL.of(null)
          })), !0)
        }
      }],
      AL = Yb.r.define({
        combine: bb => bb.length ? bb[0] : mL
      }),
      FL = Yb.t.highest(Vb.L.compute([AL], (bb => bb.facet(AL))));

    function wL(bb, Lb) {
      return {
        ...Lb,
        apply: rL(bb)
      }
    }
    const XL = Vb.g.domEventHandlers({
      mousedown(bb, Lb) {
        let Qb, Yb = Lb.state.field(HL, !1);
        if (!Yb || null == (Qb = Lb.posAtCoords({
            x: bb.clientX,
            y: bb.clientY
          }))) return !1;
        let Vb = Yb.mk.find((bb => bb.from <= Qb && bb.to >= Qb));
        return !(!Vb || Vb.field == Yb.active) && (Lb.dispatch({
          selection: SL(Yb.mk, Vb.field),
          effects: YL.of(Yb.mk.some((bb => bb.field > Vb.field)) ? new QL(Yb.mk, Vb.field) : null),
          scrollIntoView: !0
        }), !0)
      }
    });
    const GL = {
        brackets: ["(", "[", "{", "'", '"'],
        before: ")]}:;>",
        stringPrefixes: []
      },
      TL = Yb.G.define({
        map(bb, Lb) {
          let Qb = Lb.mapPos(bb, -1, Yb.s.TrackAfter);
          return null == Qb ? void 0 : Qb
        }
      }),
      kL = new class extends Yb.C {};
    kL.startSide = 1, kL.endSide = -1;
    const iL = Yb.K.define({
      create: () => Yb.y.empty,
      update(bb, Lb) {
        if (bb = bb.map(Lb.changes), Lb.selection) {
          let Qb = Lb.state.doc.lineAt(Lb.selection.main.head);
          bb = bb.update({
            filter: bb => bb >= Qb.from && bb <= Qb.to
          })
        }
        for (let Qb of Lb.effects) Qb.is(TL) && (bb = bb.update({
          add: [kL.range(Qb.value, Qb.value + 1)]
        }));
        return bb
      }
    });

    function aL() {
      return [zL, iL]
    }
    const lL = "()[]{}<>\xab\xbb\xbb\xab\uff3b\uff3d\uff5b\uff5d";

    function NL(bb) {
      for (let Lb = 0; Lb < 16; Lb += 2)
        if (lL.charCodeAt(Lb) == bb) return lL.charAt(Lb + 1);
      return (0, Yb.kb)(bb < 128 ? bb : bb + 1)
    }

    function sL(bb, Lb) {
      return bb.languageDataAt("closeBrackets", Lb)[0] || GL
    }
    const xL = "object" == typeof navigator && /Android\b/.test(navigator.userAgent),
      zL = Vb.g.inputHandler.of(((bb, Lb, Qb, Vb) => {
        if ((xL ? bb.composing : bb.compositionStarted) || bb.state.readOnly) return !1;
        let Hb = bb.state.selection.main;
        if (Vb.length > 2 || 2 == Vb.length && 1 == (0, Yb.W)((0, Yb.S)(Vb, 0)) || Lb != Hb.from || Qb != Hb.to) return !1;
        let Sb = function(bb, Lb) {
          let Qb = sL(bb, bb.selection.main.head),
            Vb = Qb.brackets || GL.brackets;
          for (let Hb of Vb) {
            let Sb = NL((0, Yb.S)(Hb, 0));
            if (Lb == Hb) return Sb == Hb ? pL(bb, Hb, Vb.indexOf(Hb + Hb + Hb) > -1, Qb) : eL(bb, Hb, Sb, Qb.before || GL.before);
            if (Lb == Sb && gL(bb, bb.selection.main.from)) return KL(bb, Hb, Sb)
          }
          return null
        }(bb.state, Vb);
        return !!Sb && (bb.dispatch(Sb), !0)
      })),
      PL = [{
        key: "Backspace",
        run: bb => {
          let {
            state: Lb,
            dispatch: Qb
          } = bb;
          if (Lb.readOnly) return !1;
          let Vb = sL(Lb, Lb.selection.main.head).brackets || GL.brackets,
            Hb = null,
            Sb = Lb.changeByRange((bb => {
              if (bb.empty) {
                let Qb = function(bb, Lb) {
                  let Qb = bb.sliceString(Lb - 2, Lb);
                  return (0, Yb.W)((0, Yb.S)(Qb, 0)) == Qb.length ? Qb : Qb.slice(1)
                }(Lb.doc, bb.head);
                for (let Hb of Vb)
                  if (Hb == Qb && JL(Lb.doc, bb.head) == NL((0, Yb.S)(Hb, 0))) return {
                    changes: {
                      from: bb.head - Hb.length,
                      to: bb.head + Hb.length
                    },
                    range: Yb.l.cursor(bb.head - Hb.length)
                  }
              }
              return {
                range: Hb = bb
              }
            }));
          return Hb || Qb(Lb.update(Sb, {
            scrollIntoView: !0,
            userEvent: "delete.backward"
          })), !Hb
        }
      }];

    function gL(bb, Lb) {
      let Qb = !1;
      return bb.field(iL).between(0, bb.doc.length, (bb => {
        bb == Lb && (Qb = !0)
      })), Qb
    }

    function JL(bb, Lb) {
      let Qb = bb.sliceString(Lb, Lb + 2);
      return Qb.slice(0, (0, Yb.W)((0, Yb.S)(Qb, 0)))
    }

    function eL(bb, Lb, Qb, Vb) {
      let Hb = null,
        Sb = bb.changeByRange((Sb => {
          if (!Sb.empty) return {
            changes: [{
              insert: Lb,
              from: Sb.from
            }, {
              insert: Qb,
              from: Sb.to
            }],
            effects: TL.of(Sb.to + Lb.length),
            range: Yb.l.range(Sb.anchor + Lb.length, Sb.head + Lb.length)
          };
          let rb = JL(bb.doc, Sb.head);
          return !rb || /\s/.test(rb) || Vb.indexOf(rb) > -1 ? {
            changes: {
              insert: Lb + Qb,
              from: Sb.head
            },
            effects: TL.of(Sb.head + Lb.length),
            range: Yb.l.cursor(Sb.head + Lb.length)
          } : {
            range: Hb = Sb
          }
        }));
      return Hb ? null : bb.update(Sb, {
        scrollIntoView: !0,
        userEvent: "input.type"
      })
    }

    function KL(bb, Lb, Qb) {
      let Vb = null,
        Hb = bb.changeByRange((Lb => Lb.empty && JL(bb.doc, Lb.head) == Qb ? {
          changes: {
            from: Lb.head,
            to: Lb.head + Qb.length,
            insert: Qb
          },
          range: Yb.l.cursor(Lb.head + Qb.length)
        } : Vb = {
          range: Lb
        }));
      return Vb ? null : bb.update(Hb, {
        scrollIntoView: !0,
        userEvent: "input.type"
      })
    }

    function pL(bb, Lb, Qb, Vb) {
      let Sb = Vb.stringPrefixes || GL.stringPrefixes,
        rb = null,
        fb = bb.changeByRange((Vb => {
          if (!Vb.empty) return {
            changes: [{
              insert: Lb,
              from: Vb.from
            }, {
              insert: Lb,
              from: Vb.to
            }],
            effects: TL.of(Vb.to + Lb.length),
            range: Yb.l.range(Vb.anchor + Lb.length, Vb.head + Lb.length)
          };
          let fb, mb = Vb.head,
            Ab = JL(bb.doc, mb);
          if (Ab == Lb) {
            if (ML(bb, mb)) return {
              changes: {
                insert: Lb + Lb,
                from: mb
              },
              effects: TL.of(mb + Lb.length),
              range: Yb.l.cursor(mb + Lb.length)
            };
            if (gL(bb, mb)) {
              let Vb = Qb && bb.sliceDoc(mb, mb + 3 * Lb.length) == Lb + Lb + Lb ? Lb + Lb + Lb : Lb;
              return {
                changes: {
                  from: mb,
                  to: mb + Vb.length,
                  insert: Vb
                },
                range: Yb.l.cursor(mb + Vb.length)
              }
            }
          } else {
            if (Qb && bb.sliceDoc(mb - 2 * Lb.length, mb) == Lb + Lb && (fb = oL(bb, mb - 2 * Lb.length, Sb)) > -1 && ML(bb, fb)) return {
              changes: {
                insert: Lb + Lb + Lb + Lb,
                from: mb
              },
              effects: TL.of(mb + Lb.length),
              range: Yb.l.cursor(mb + Lb.length)
            };
            if (bb.charCategorizer(mb)(Ab) != Yb.h.Word && oL(bb, mb, Sb) > -1 && ! function(bb, Lb, Qb, Yb) {
                let Vb = (0, Hb._)(bb).resolveInner(Lb, -1),
                  Sb = Yb.reduce(((bb, Lb) => Math.max(bb, Lb.length)), 0);
                for (let Hb = 0; Hb < 5; Hb++) {
                  let Hb = bb.sliceDoc(Vb.from, Math.min(Vb.to, Vb.from + Qb.length + Sb)),
                    rb = Hb.indexOf(Qb);
                  if (!rb || rb > -1 && Yb.indexOf(Hb.slice(0, rb)) > -1) {
                    let Lb = Vb.firstChild;
                    for (; Lb && Lb.from == Vb.from && Lb.to - Lb.from > Qb.length + rb;) {
                      if (bb.sliceDoc(Lb.to - Qb.length, Lb.to) == Qb) return !1;
                      Lb = Lb.firstChild
                    }
                    return !0
                  }
                  let fb = Vb.to == Lb && Vb.parent;
                  if (!fb) break;
                  Vb = fb
                }
                return !1
              }(bb, mb, Lb, Sb)) return {
              changes: {
                insert: Lb + Lb,
                from: mb
              },
              effects: TL.of(mb + Lb.length),
              range: Yb.l.cursor(mb + Lb.length)
            }
          }
          return {
            range: rb = Vb
          }
        }));
      return rb ? null : bb.update(fb, {
        scrollIntoView: !0,
        userEvent: "input.type"
      })
    }

    function ML(bb, Lb) {
      let Qb = (0, Hb._)(bb).resolveInner(Lb + 1);
      return Qb.parent && Qb.from == Lb
    }

    function oL(bb, Lb, Qb) {
      let Vb = bb.charCategorizer(Lb);
      if (Vb(bb.sliceDoc(Lb - 1, Lb)) != Yb.h.Word) return Lb;
      for (let Hb of Qb) {
        let Qb = Lb - Hb.length;
        if (bb.sliceDoc(Qb, Lb) == Hb && Vb(bb.sliceDoc(Qb - 1, Qb)) != Yb.h.Word) return Qb
      }
      return -1
    }

    function jL() {
      let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [Zb, Cb, sb.of(bb), Db, EL, nb]
    }
    const IL = [{
        key: "Ctrl-Space",
        run: yb
      }, {
        mac: "Alt-`",
        run: yb
      }, {
        mac: "Alt-i",
        run: yb
      }, {
        key: "Escape",
        run: bb => {
          let Lb = bb.state.field(Cb, !1);
          return !(!Lb || !Lb.active.some((bb => 0 != bb.state))) && (bb.dispatch({
            effects: ab.of(null)
          }), !0)
        }
      }, {
        key: "ArrowDown",
        run: cb(!0)
      }, {
        key: "ArrowUp",
        run: cb(!1)
      }, {
        key: "PageDown",
        run: cb(!0, "page")
      }, {
        key: "PageUp",
        run: cb(!1, "page")
      }, {
        key: "Enter",
        run: bb => {
          let Lb = bb.state.field(Cb, !1);
          return !(bb.state.readOnly || !Lb || !Lb.open || Lb.open.selected < 0 || Lb.open.disabled || Date.now() - Lb.open.timestamp < bb.state.facet(sb).interactionDelay) && qb(bb, Lb.open.options[Lb.open.selected])
        }
      }],
      EL = Yb.t.highest(Vb.L.computeN([sb], (bb => bb.facet(sb).defaultKeymap ? [IL] : [])))
  },
  56922: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => mb,
      d: () => wb,
      h: () => Ab,
      j: () => Fb
    });
    var Yb = Qb(56777);
    class Vb {
      constructor(bb, Lb, Qb, Yb) {
        this.origin = bb, this.changes = Lb, this.effects = Qb, this.clientID = Yb
      }
    }
    class Hb {
      constructor(bb, Lb) {
        this.version = bb, this.unconfirmed = Lb
      }
    }
    const Sb = Yb.r.define({
        combine(bb) {
          let Lb = (0, Yb._)(bb, {
            startVersion: 0,
            clientID: null,
            sharedEffects: () => []
          }, {
            generatedID: bb => bb
          });
          return null == Lb.clientID && (Lb.clientID = bb.length && bb[0].generatedID || ""), Lb
        }
      }),
      rb = Yb.b.define(),
      fb = Yb.K.define({
        create: bb => new Hb(bb.facet(Sb).startVersion, []),
        update(bb, Lb) {
          let Qb = Lb.annotation(rb);
          if (Qb) return Qb;
          let {
            sharedEffects: Yb,
            clientID: fb
          } = Lb.startState.facet(Sb), mb = Yb(Lb);
          return mb.length || !Lb.changes.empty ? new Hb(bb.version, bb.unconfirmed.concat(new Vb(Lb, Lb.changes, mb, fb))) : bb
        }
      });

    function mb() {
      let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [fb, Sb.of(Object.assign({
        generatedID: Math.floor(1e9 * Math.random()).toString(36)
      }, bb))]
    }

    function Ab(bb, Lb) {
      let {
        version: Qb,
        unconfirmed: mb
      } = bb.field(fb), {
        clientID: Ab
      } = bb.facet(Sb);
      Qb += Lb.length;
      let Fb = [],
        wb = null,
        Xb = 0;
      for (let Vb of Lb) {
        let bb = Xb < mb.length ? mb[Xb] : null;
        bb && bb.clientID == Vb.clientID ? (wb && (wb = wb.map(bb.changes, !0)), Fb = Yb.G.mapEffects(Fb, Vb.changes), Xb++) : (Fb = Yb.G.mapEffects(Fb, Vb.changes), Vb.effects && (Fb = Fb.concat(Vb.effects)), wb = wb ? wb.compose(Vb.changes) : Vb.changes)
      }
      if (Xb && (mb = mb.slice(Xb)), mb.length && (wb && (mb = mb.map((bb => {
          let Lb = bb.changes.map(wb);
          return wb = wb.map(bb.changes, !0), new Vb(bb.origin, Lb, Yb.G.mapEffects(bb.effects, wb), Ab)
        }))), Fb.length)) {
        let bb = mb.reduce(((bb, Lb) => bb.compose(Lb.changes)), Yb.ChangeSet.empty(mb[0].changes.length));
        Fb = Yb.G.mapEffects(Fb, bb)
      }
      return wb ? bb.update({
        changes: wb,
        effects: Fb,
        annotations: [Yb.O.addToHistory.of(!1), Yb.O.remote.of(!0), rb.of(new Hb(Qb, mb))],
        filter: !1
      }) : bb.update({
        annotations: [rb.of(new Hb(Qb, mb))]
      })
    }

    function Fb(bb) {
      return bb.field(fb).unconfirmed
    }

    function wb(bb) {
      return bb.field(fb).version
    }
  },
  56819: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => TL
    });
    var Yb = Qb(56805);
    class Vb {
      constructor(bb, Lb, Qb, Yb, Vb, Hb, Sb, rb, fb) {
        let mb = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0,
          Ab = arguments.length > 10 ? arguments[10] : void 0;
        this.p = bb, this.stack = Lb, this.state = Qb, this.reducePos = Yb, this.pos = Vb, this.score = Hb, this.buffer = Sb, this.bufferBase = rb, this.curContext = fb, this.lookAhead = mb, this.parent = Ab
      }
      toString() {
        return `[${this.stack.filter(((bb,Lb)=>Lb%3==0)).concat(this.state)}]@${this.pos}${this.score?"!"+this.score:""}`
      }
      static start(bb, Lb) {
        let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          Yb = bb.parser.context;
        return new Vb(bb, [], Lb, Qb, Qb, 0, [], 0, Yb ? new Hb(Yb, Yb.start) : null, 0, null)
      }
      get context() {
        return this.curContext ? this.curContext.context : null
      }
      pushState(bb, Lb) {
        this.stack.push(this.state, Lb, this.bufferBase + this.buffer.length), this.state = bb
      }
      reduce(bb) {
        var Lb;
        let Qb = bb >> 19,
          Yb = 65535 & bb,
          {
            parser: Vb
          } = this.p,
          Hb = this.reducePos < this.pos - 25 && this.setLookAhead(this.pos),
          Sb = Vb.dynamicPrecedence(Yb);
        if (Sb && (this.score += Sb), 0 == Qb) return this.pushState(Vb.getGoto(this.state, Yb, !0), this.reducePos), Yb < Vb.minRepeatTerm && this.storeNode(Yb, this.reducePos, this.reducePos, Hb ? 8 : 4, !0), void this.reduceContext(Yb, this.reducePos);
        let rb = this.stack.length - 3 * (Qb - 1) - (262144 & bb ? 6 : 0),
          fb = rb ? this.stack[rb - 2] : this.p.mk[0].from,
          mb = this.reducePos - fb;
        mb >= 2e3 && !(null === (Lb = this.p.parser.nodeSet.types[Yb]) || void 0 === Lb ? void 0 : Lb.isAnonymous) && (fb == this.p.lastBigReductionStart ? (this.p.bigReductionCount++, this.p.lastBigReductionSize = mb) : this.p.lastBigReductionSize < mb && (this.p.bigReductionCount = 1, this.p.lastBigReductionStart = fb, this.p.lastBigReductionSize = mb));
        let Ab = rb ? this.stack[rb - 1] : 0,
          Fb = this.bufferBase + this.buffer.length - Ab;
        if (Yb < Vb.minRepeatTerm || 131072 & bb) {
          let bb = Vb.stateFlag(this.state, 1) ? this.pos : this.reducePos;
          this.storeNode(Yb, fb, bb, Fb + 4, !0)
        }
        if (262144 & bb) this.state = this.stack[rb];
        else {
          let bb = this.stack[rb - 3];
          this.state = Vb.getGoto(bb, Yb, !0)
        }
        for (; this.stack.length > rb;) this.stack.pop();
        this.reduceContext(Yb, fb)
      }
      storeNode(bb, Lb, Qb) {
        let Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 4,
          Vb = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        if (0 == bb && (!this.stack.length || this.stack[this.stack.length - 1] < this.buffer.length + this.bufferBase)) {
          let bb = this,
            Yb = this.buffer.length;
          if (0 == Yb && bb.parent && (Yb = bb.bufferBase - bb.parent.bufferBase, bb = bb.parent), Yb > 0 && 0 == bb.buffer[Yb - 4] && bb.buffer[Yb - 1] > -1) {
            if (Lb == Qb) return;
            if (bb.buffer[Yb - 2] >= Lb) return void(bb.buffer[Yb - 2] = Qb)
          }
        }
        if (Vb && this.pos != Qb) {
          let Vb = this.buffer.length;
          if (Vb > 0 && (0 != this.buffer[Vb - 4] || this.buffer[Vb - 1] < 0)) {
            let bb = !1;
            for (let Lb = Vb; Lb > 0 && this.buffer[Lb - 2] > Qb; Lb -= 4)
              if (this.buffer[Lb - 1] >= 0) {
                bb = !0;
                break
              } if (bb)
              for (; Vb > 0 && this.buffer[Vb - 2] > Qb;) this.buffer[Vb] = this.buffer[Vb - 4], this.buffer[Vb + 1] = this.buffer[Vb - 3], this.buffer[Vb + 2] = this.buffer[Vb - 2], this.buffer[Vb + 3] = this.buffer[Vb - 1], Vb -= 4, Yb > 4 && (Yb -= 4)
          }
          this.buffer[Vb] = bb, this.buffer[Vb + 1] = Lb, this.buffer[Vb + 2] = Qb, this.buffer[Vb + 3] = Yb
        } else this.buffer.push(bb, Lb, Qb, Yb)
      }
      shift(bb, Lb, Qb, Yb) {
        if (131072 & bb) this.pushState(65535 & bb, this.pos);
        else if (0 == (262144 & bb)) {
          let Vb = bb,
            {
              parser: Hb
            } = this.p;
          this.pos = Yb;
          let Sb = Hb.stateFlag(Vb, 1);
          !Sb && (Yb > Qb || Lb <= Hb.maxNode) && (this.reducePos = Yb), this.pushState(Vb, Sb ? Qb : Math.min(Qb, this.reducePos)), this.shiftContext(Lb, Qb), Lb <= Hb.maxNode && this.buffer.push(Lb, Qb, Yb, 4)
        } else this.pos = Yb, this.shiftContext(Lb, Qb), Lb <= this.p.parser.maxNode && this.buffer.push(Lb, Qb, Yb, 4)
      }
      apply(bb, Lb, Qb, Yb) {
        65536 & bb ? this.reduce(bb) : this.shift(bb, Lb, Qb, Yb)
      }
      useNode(bb, Lb) {
        let Qb = this.p.reused.length - 1;
        (Qb < 0 || this.p.reused[Qb] != bb) && (this.p.reused.push(bb), Qb++);
        let Yb = this.pos;
        this.reducePos = this.pos = Yb + bb.length, this.pushState(Lb, Yb), this.buffer.push(Qb, Yb, this.reducePos, -1), this.curContext && this.updateContext(this.curContext.tracker.reuse(this.curContext.context, bb, this, this.p.stream.reset(this.pos - bb.length)))
      }
      split() {
        let bb = this,
          Lb = bb.buffer.length;
        for (; Lb > 0 && bb.buffer[Lb - 2] > bb.reducePos;) Lb -= 4;
        let Qb = bb.buffer.slice(Lb),
          Yb = bb.bufferBase + Lb;
        for (; bb && Yb == bb.bufferBase;) bb = bb.parent;
        return new Vb(this.p, this.stack.slice(), this.state, this.reducePos, this.pos, this.score, Qb, Yb, this.curContext, this.lookAhead, bb)
      }
      recoverByDelete(bb, Lb) {
        let Qb = bb <= this.p.parser.maxNode;
        Qb && this.storeNode(bb, this.pos, Lb, 4), this.storeNode(0, this.pos, Lb, Qb ? 8 : 4), this.pos = this.reducePos = Lb, this.score -= 190
      }
      canShift(bb) {
        for (let Lb = new Sb(this);;) {
          let Qb = this.p.parser.stateSlot(Lb.state, 4) || this.p.parser.hasAction(Lb.state, bb);
          if (0 == Qb) return !1;
          if (0 == (65536 & Qb)) return !0;
          Lb.reduce(Qb)
        }
      }
      recoverByInsert(bb) {
        if (this.stack.length >= 300) return [];
        let Lb = this.p.parser.nextStates(this.state);
        if (Lb.length > 8 || this.stack.length >= 120) {
          let Qb = [];
          for (let Yb, Vb = 0; Vb < Lb.length; Vb += 2)(Yb = Lb[Vb + 1]) != this.state && this.p.parser.hasAction(Yb, bb) && Qb.push(Lb[Vb], Yb);
          if (this.stack.length < 120)
            for (let bb = 0; Qb.length < 8 && bb < Lb.length; bb += 2) {
              let Yb = Lb[bb + 1];
              Qb.some(((bb, Lb) => 1 & Lb && bb == Yb)) || Qb.push(Lb[bb], Yb)
            }
          Lb = Qb
        }
        let Qb = [];
        for (let Yb = 0; Yb < Lb.length && Qb.length < 4; Yb += 2) {
          let bb = Lb[Yb + 1];
          if (bb == this.state) continue;
          let Vb = this.split();
          Vb.pushState(bb, this.pos), Vb.storeNode(0, Vb.pos, Vb.pos, 4, !0), Vb.shiftContext(Lb[Yb], this.pos), Vb.reducePos = this.pos, Vb.score -= 200, Qb.push(Vb)
        }
        return Qb
      }
      forceReduce() {
        let {
          parser: bb
        } = this.p, Lb = bb.stateSlot(this.state, 5);
        if (0 == (65536 & Lb)) return !1;
        if (!bb.validAction(this.state, Lb)) {
          let Qb = Lb >> 19,
            Yb = 65535 & Lb,
            Vb = this.stack.length - 3 * Qb;
          if (Vb < 0 || bb.getGoto(this.stack[Vb], Yb, !1) < 0) {
            let bb = this.findForcedReduction();
            if (null == bb) return !1;
            Lb = bb
          }
          this.storeNode(0, this.pos, this.pos, 4, !0), this.score -= 100
        }
        return this.reducePos = this.pos, this.reduce(Lb), !0
      }
      findForcedReduction() {
        let {
          parser: bb
        } = this.p, Lb = [], Qb = (Yb, Vb) => {
          if (!Lb.includes(Yb)) return Lb.push(Yb), bb.allActions(Yb, (Lb => {
            if (393216 & Lb);
            else if (65536 & Lb) {
              let Qb = (Lb >> 19) - Vb;
              if (Qb > 1) {
                let Yb = 65535 & Lb,
                  Vb = this.stack.length - 3 * Qb;
                if (Vb >= 0 && bb.getGoto(this.stack[Vb], Yb, !1) >= 0) return Qb << 19 | 65536 | Yb
              }
            } else {
              let bb = Qb(Lb, Vb + 1);
              if (null != bb) return bb
            }
          }))
        };
        return Qb(this.state, 0)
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
          parser: bb
        } = this.p;
        return 65535 == bb.data[bb.stateSlot(this.state, 1)] && !bb.stateSlot(this.state, 4)
      }
      restart() {
        this.storeNode(0, this.pos, this.pos, 4, !0), this.state = this.stack[0], this.stack.length = 0
      }
      sameState(bb) {
        if (this.state != bb.state || this.stack.length != bb.stack.length) return !1;
        for (let Lb = 0; Lb < this.stack.length; Lb += 3)
          if (this.stack[Lb] != bb.stack[Lb]) return !1;
        return !0
      }
      get parser() {
        return this.p.parser
      }
      dialectEnabled(bb) {
        return this.p.parser.dialect.flags[bb]
      }
      shiftContext(bb, Lb) {
        this.curContext && this.updateContext(this.curContext.tracker.shift(this.curContext.context, bb, this, this.p.stream.reset(Lb)))
      }
      reduceContext(bb, Lb) {
        this.curContext && this.updateContext(this.curContext.tracker.reduce(this.curContext.context, bb, this, this.p.stream.reset(Lb)))
      }
      emitContext() {
        let bb = this.buffer.length - 1;
        (bb < 0 || -3 != this.buffer[bb]) && this.buffer.push(this.curContext.hash, this.pos, this.pos, -3)
      }
      emitLookAhead() {
        let bb = this.buffer.length - 1;
        (bb < 0 || -4 != this.buffer[bb]) && this.buffer.push(this.lookAhead, this.pos, this.pos, -4)
      }
      updateContext(bb) {
        if (bb != this.curContext.context) {
          let Lb = new Hb(this.curContext.tracker, bb);
          Lb.hash != this.curContext.hash && this.emitContext(), this.curContext = Lb
        }
      }
      setLookAhead(bb) {
        return !(bb <= this.lookAhead) && (this.emitLookAhead(), this.lookAhead = bb, !0)
      }
      close() {
        this.curContext && this.curContext.tracker.strict && this.emitContext(), this.lookAhead > 0 && this.emitLookAhead()
      }
    }
    class Hb {
      constructor(bb, Lb) {
        this.tracker = bb, this.context = Lb, this.hash = bb.strict ? bb.hash(Lb) : 0
      }
    }
    class Sb {
      constructor(bb) {
        this.start = bb, this.state = bb.state, this.stack = bb.stack, this.base = this.stack.length
      }
      reduce(bb) {
        let Lb = 65535 & bb,
          Qb = bb >> 19;
        0 == Qb ? (this.stack == this.start.stack && (this.stack = this.stack.slice()), this.stack.push(this.state, 0, 0), this.base += 3) : this.base -= 3 * (Qb - 1);
        let Yb = this.start.p.parser.getGoto(this.stack[this.base - 3], Lb, !0);
        this.state = Yb
      }
    }
    class rb {
      constructor(bb, Lb, Qb) {
        this.stack = bb, this.pos = Lb, this.index = Qb, this.buffer = bb.buffer, 0 == this.index && this.maybeNext()
      }
      static create(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : bb.bufferBase + bb.buffer.length;
        return new rb(bb, Lb, Lb - bb.bufferBase)
      }
      maybeNext() {
        let bb = this.stack.parent;
        null != bb && (this.index = this.stack.bufferBase - bb.bufferBase, this.stack = bb, this.buffer = bb.buffer)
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
        return new rb(this.stack, this.pos, this.index)
      }
    }

    function fb(bb) {
      let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Uint16Array;
      if ("string" != typeof bb) return bb;
      let Qb = null;
      for (let Yb = 0, Vb = 0; Yb < bb.length;) {
        let Hb = 0;
        for (;;) {
          let Lb = bb.charCodeAt(Yb++),
            Qb = !1;
          if (126 == Lb) {
            Hb = 65535;
            break
          }
          Lb >= 92 && Lb--, Lb >= 34 && Lb--;
          let Vb = Lb - 32;
          if (Vb >= 46 && (Vb -= 46, Qb = !0), Hb += Vb, Qb) break;
          Hb *= 46
        }
        Qb ? Qb[Vb++] = Hb : Qb = new Lb(Hb)
      }
      return Qb
    }
    class mb {
      constructor() {
        this.start = -1, this.value = -1, this.end = -1, this.extended = -1, this.lookAhead = 0, this.mask = 0, this.context = 0
      }
    }
    const Ab = new mb;
    class Fb {
      constructor(bb, Lb) {
        this.input = bb, this.mk = Lb, this.chunk = "", this.chunkOff = 0, this.chunk2 = "", this.chunk2Pos = 0, this.next = -1, this.token = Ab, this.rangeIndex = 0, this.pos = this.chunkPos = Lb[0].from, this.range = Lb[0], this.end = Lb[Lb.length - 1].to, this.readNext()
      }
      resolveOffset(bb, Lb) {
        let Qb = this.range,
          Yb = this.rangeIndex,
          Vb = this.pos + bb;
        for (; Vb < Qb.from;) {
          if (!Yb) return null;
          let bb = this.mk[--Yb];
          Vb -= Qb.from - bb.to, Qb = bb
        }
        for (; Lb < 0 ? Vb > Qb.to : Vb >= Qb.to;) {
          if (Yb == this.mk.length - 1) return null;
          let bb = this.mk[++Yb];
          Vb += bb.from - Qb.to, Qb = bb
        }
        return Vb
      }
      clipPos(bb) {
        if (bb >= this.range.from && bb < this.range.to) return bb;
        for (let Lb of this.mk)
          if (Lb.to > bb) return Math.max(bb, Lb.from);
        return this.end
      }
      peek(bb) {
        let Lb, Qb, Yb = this.chunkOff + bb;
        if (Yb >= 0 && Yb < this.chunk.length) Lb = this.pos + bb, Qb = this.chunk.charCodeAt(Yb);
        else {
          let Yb = this.resolveOffset(bb, 1);
          if (null == Yb) return -1;
          if (Lb = Yb, Lb >= this.chunk2Pos && Lb < this.chunk2Pos + this.chunk2.length) Qb = this.chunk2.charCodeAt(Lb - this.chunk2Pos);
          else {
            let bb = this.rangeIndex,
              Yb = this.range;
            for (; Yb.to <= Lb;) Yb = this.mk[++bb];
            this.chunk2 = this.input.chunk(this.chunk2Pos = Lb), Lb + this.chunk2.length > Yb.to && (this.chunk2 = this.chunk2.slice(0, Yb.to - Lb)), Qb = this.chunk2.charCodeAt(0)
          }
        }
        return Lb >= this.token.lookAhead && (this.token.lookAhead = Lb + 1), Qb
      }
      acceptToken(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Qb = Lb ? this.resolveOffset(Lb, -1) : this.pos;
        if (null == Qb || Qb < this.token.start) throw new RangeError("Token end out of bounds");
        this.token.value = bb, this.token.end = Qb
      }
      acceptTokenTo(bb, Lb) {
        this.token.value = bb, this.token.end = Lb
      }
      getChunk() {
        if (this.pos >= this.chunk2Pos && this.pos < this.chunk2Pos + this.chunk2.length) {
          let {
            chunk: bb,
            chunkPos: Lb
          } = this;
          this.chunk = this.chunk2, this.chunkPos = this.chunk2Pos, this.chunk2 = bb, this.chunk2Pos = Lb, this.chunkOff = this.pos - this.chunkPos
        } else {
          this.chunk2 = this.chunk, this.chunk2Pos = this.chunkPos;
          let bb = this.input.chunk(this.pos),
            Lb = this.pos + bb.length;
          this.chunk = Lb > this.range.to ? bb.slice(0, this.range.to - this.pos) : bb, this.chunkPos = this.pos, this.chunkOff = 0
        }
      }
      readNext() {
        return this.chunkOff >= this.chunk.length && (this.getChunk(), this.chunkOff == this.chunk.length) ? this.next = -1 : this.next = this.chunk.charCodeAt(this.chunkOff)
      }
      advance() {
        let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
        for (this.chunkOff += bb; this.pos + bb >= this.range.to;) {
          if (this.rangeIndex == this.mk.length - 1) return this.setDone();
          bb -= this.range.to - this.pos, this.range = this.mk[++this.rangeIndex], this.pos = this.range.from
        }
        return this.pos += bb, this.pos >= this.token.lookAhead && (this.token.lookAhead = this.pos + 1), this.readNext()
      }
      setDone() {
        return this.pos = this.chunkPos = this.end, this.range = this.mk[this.rangeIndex = this.mk.length - 1], this.chunk = "", this.next = -1
      }
      reset(bb, Lb) {
        if (Lb ? (this.token = Lb, Lb.start = bb, Lb.lookAhead = bb + 1, Lb.value = Lb.extended = -1) : this.token = Ab, this.pos != bb) {
          if (this.pos = bb, bb == this.end) return this.setDone(), this;
          for (; bb < this.range.from;) this.range = this.mk[--this.rangeIndex];
          for (; bb >= this.range.to;) this.range = this.mk[++this.rangeIndex];
          bb >= this.chunkPos && bb < this.chunkPos + this.chunk.length ? this.chunkOff = bb - this.chunkPos : (this.chunk = "", this.chunkOff = 0), this.readNext()
        }
        return this
      }
      read(bb, Lb) {
        if (bb >= this.chunkPos && Lb <= this.chunkPos + this.chunk.length) return this.chunk.slice(bb - this.chunkPos, Lb - this.chunkPos);
        if (bb >= this.chunk2Pos && Lb <= this.chunk2Pos + this.chunk2.length) return this.chunk2.slice(bb - this.chunk2Pos, Lb - this.chunk2Pos);
        if (bb >= this.range.from && Lb <= this.range.to) return this.input.read(bb, Lb);
        let Qb = "";
        for (let Yb of this.mk) {
          if (Yb.from >= Lb) break;
          Yb.to > bb && (Qb += this.input.read(Math.max(Yb.from, bb), Math.min(Yb.to, Lb)))
        }
        return Qb
      }
    }
    class wb {
      constructor(bb, Lb) {
        this.data = bb, this.id = Lb
      }
      token(bb, Lb) {
        let {
          parser: Qb
        } = Lb.p;
        Tb(this.data, bb, Lb, this.id, Qb.data, Qb.tokenPrecTable)
      }
    }
    wb.prototype.contextual = wb.prototype.fallback = wb.prototype.extend = !1;
    class Xb {
      constructor(bb, Lb, Qb) {
        this.precTable = Lb, this.elseToken = Qb, this.data = "string" == typeof bb ? fb(bb) : bb
      }
      token(bb, Lb) {
        let Qb = bb.pos,
          Yb = 0;
        for (;;) {
          let Qb = bb.next < 0,
            Vb = bb.resolveOffset(1, 1);
          if (Tb(this.data, bb, Lb, 0, this.data, this.precTable), bb.token.value > -1) break;
          if (null == this.elseToken) return;
          if (Qb || Yb++, null == Vb) break;
          bb.reset(Vb, bb.token)
        }
        Yb && (bb.reset(Qb, bb.token), bb.acceptToken(this.elseToken, Yb))
      }
    }
    Xb.prototype.contextual = wb.prototype.fallback = wb.prototype.extend = !1;
    class Gb {
      constructor(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.token = bb, this.contextual = !!Lb.contextual, this.fallback = !!Lb.fallback, this.extend = !!Lb.extend
      }
    }

    function Tb(bb, Lb, Qb, Yb, Vb, Hb) {
      let Sb = 0,
        rb = 1 << Yb,
        {
          dialect: fb
        } = Qb.p.parser;
      bb: for (; 0 != (rb & bb[Sb]);) {
        let Qb = bb[Sb + 1];
        for (let Fb = Sb + 3; Fb < Qb; Fb += 2)
          if ((bb[Fb + 1] & rb) > 0) {
            let Qb = bb[Fb];
            if (fb.allows(Qb) && (-1 == Lb.token.value || Lb.token.value == Qb || ib(Qb, Lb.token.value, Vb, Hb))) {
              Lb.acceptToken(Qb);
              break
            }
          } let Yb = Lb.next,
          mb = 0,
          Ab = bb[Sb + 2];
        if (!(Lb.next < 0 && Ab > mb && 65535 == bb[Qb + 3 * Ab - 3])) {
          for (; mb < Ab;) {
            let Vb = mb + Ab >> 1,
              Hb = Qb + Vb + (Vb << 1),
              rb = bb[Hb],
              fb = bb[Hb + 1] || 65536;
            if (Yb < rb) Ab = Vb;
            else {
              if (!(Yb >= fb)) {
                Sb = bb[Hb + 2], Lb.advance();
                continue bb
              }
              mb = Vb + 1
            }
          }
          break
        }
        Sb = bb[Qb + 3 * Ab - 1]
      }
    }

    function kb(bb, Lb, Qb) {
      for (let Yb, Vb = Lb; 65535 != (Yb = bb[Vb]); Vb++)
        if (Yb == Qb) return Vb - Lb;
      return -1
    }

    function ib(bb, Lb, Qb, Yb) {
      let Vb = kb(Qb, Yb, Lb);
      return Vb < 0 || kb(Qb, Yb, bb) < Vb
    }
    const ab = "undefined" != typeof process && {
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
    let lb = null;

    function Nb(bb, Lb, Qb) {
      let Vb = bb.cursor(Yb.h.IncludeAnonymous);
      for (Vb.moveTo(Lb);;)
        if (!(Qb < 0 ? Vb.childBefore(Lb) : Vb.childAfter(Lb)))
          for (;;) {
            if ((Qb < 0 ? Vb.to < Lb : Vb.from > Lb) && !Vb.type.isError) return Qb < 0 ? Math.max(0, Math.min(Vb.to - 1, Lb - 25)) : Math.min(bb.length, Math.max(Vb.from + 1, Lb + 25));
            if (Qb < 0 ? Vb.prevSibling() : Vb.nextSibling()) break;
            if (!Vb.parent()) return Qb < 0 ? 0 : bb.length
          }
    }
    class sb {
      constructor(bb, Lb) {
        this.fragments = bb, this.nodeSet = Lb, this.i = 0, this.fragment = null, this.safeFrom = -1, this.safeTo = -1, this.trees = [], this.start = [], this.index = [], this.nextFragment()
      }
      nextFragment() {
        let bb = this.fragment = this.i == this.fragments.length ? null : this.fragments[this.i++];
        if (bb) {
          for (this.safeFrom = bb.openStart ? Nb(bb.tree, bb.from + bb.offset, 1) - bb.offset : bb.from, this.safeTo = bb.openEnd ? Nb(bb.tree, bb.to + bb.offset, -1) - bb.offset : bb.to; this.trees.length;) this.trees.pop(), this.start.pop(), this.index.pop();
          this.trees.push(bb.tree), this.start.push(-bb.offset), this.index.push(0), this.nextStart = this.safeFrom
        } else this.nextStart = 1e9
      }
      nodeAt(bb) {
        if (bb < this.nextStart) return null;
        for (; this.fragment && this.safeTo <= bb;) this.nextFragment();
        if (!this.fragment) return null;
        for (;;) {
          let Lb = this.trees.length - 1;
          if (Lb < 0) return this.nextFragment(), null;
          let Qb = this.trees[Lb],
            Vb = this.index[Lb];
          if (Vb == Qb.children.length) {
            this.trees.pop(), this.start.pop(), this.index.pop();
            continue
          }
          let Hb = Qb.children[Vb],
            Sb = this.start[Lb] + Qb.positions[Vb];
          if (Sb > bb) return this.nextStart = Sb, null;
          if (Hb instanceof Yb.w) {
            if (Sb == bb) {
              if (Sb < this.safeFrom) return null;
              let bb = Sb + Hb.length;
              if (bb <= this.safeTo) {
                let Lb = Hb.prop(Yb.l.lookAhead);
                if (!Lb || bb + Lb < this.fragment.to) return Hb
              }
            }
            this.index[Lb]++, Sb + Hb.length >= Math.max(this.safeFrom, bb) && (this.trees.push(Hb), this.start.push(Sb), this.index.push(0))
          } else this.index[Lb]++, this.nextStart = Sb + Hb.length
        }
      }
    }
    class xb {
      constructor(bb, Lb) {
        this.stream = Lb, this.tokens = [], this.mainToken = null, this.actions = [], this.tokens = bb.tokenizers.map((bb => new mb))
      }
      getActions(bb) {
        let Lb = 0,
          Qb = null,
          {
            parser: Yb
          } = bb.p,
          {
            tokenizers: Vb
          } = Yb,
          Hb = Yb.stateSlot(bb.state, 3),
          Sb = bb.curContext ? bb.curContext.hash : 0,
          rb = 0;
        for (let fb = 0; fb < Vb.length; fb++) {
          if (0 == (1 << fb & Hb)) continue;
          let Yb = Vb[fb],
            mb = this.tokens[fb];
          if ((!Qb || Yb.fallback) && ((Yb.contextual || mb.start != bb.pos || mb.mask != Hb || mb.context != Sb) && (this.updateCachedToken(mb, Yb, bb), mb.mask = Hb, mb.context = Sb), mb.lookAhead > mb.end + 25 && (rb = Math.max(mb.lookAhead, rb)), 0 != mb.value)) {
            let Vb = Lb;
            if (mb.extended > -1 && (Lb = this.addActions(bb, mb.extended, mb.end, Lb)), Lb = this.addActions(bb, mb.value, mb.end, Lb), !Yb.extend && (Qb = mb, Lb > Vb)) break
          }
        }
        for (; this.actions.length > Lb;) this.actions.pop();
        return rb && bb.setLookAhead(rb), Qb || bb.pos != this.stream.end || (Qb = new mb, Qb.value = bb.p.parser.eofTerm, Qb.start = Qb.end = bb.pos, Lb = this.addActions(bb, Qb.value, Qb.end, Lb)), this.mainToken = Qb, this.actions
      }
      getMainToken(bb) {
        if (this.mainToken) return this.mainToken;
        let Lb = new mb,
          {
            pos: Qb,
            p: Yb
          } = bb;
        return Lb.start = Qb, Lb.end = Math.min(Qb + 1, Yb.stream.end), Lb.value = Qb == Yb.stream.end ? Yb.parser.eofTerm : 0, Lb
      }
      updateCachedToken(bb, Lb, Qb) {
        let Yb = this.stream.clipPos(Qb.pos);
        if (Lb.token(this.stream.reset(Yb, bb), Qb), bb.value > -1) {
          let {
            parser: Lb
          } = Qb.p;
          for (let Yb = 0; Yb < Lb.specialized.length; Yb++)
            if (Lb.specialized[Yb] == bb.value) {
              let Vb = Lb.specializers[Yb](this.stream.read(bb.start, bb.end), Qb);
              if (Vb >= 0 && Qb.p.parser.dialect.allows(Vb >> 1)) {
                0 == (1 & Vb) ? bb.value = Vb >> 1 : bb.extended = Vb >> 1;
                break
              }
            }
        } else bb.value = 0, bb.end = this.stream.clipPos(Yb + 1)
      }
      putAction(bb, Lb, Qb, Yb) {
        for (let Vb = 0; Vb < Yb; Vb += 3)
          if (this.actions[Vb] == bb) return Yb;
        return this.actions[Yb++] = bb, this.actions[Yb++] = Lb, this.actions[Yb++] = Qb, Yb
      }
      addActions(bb, Lb, Qb, Yb) {
        let {
          state: Vb
        } = bb, {
          parser: Hb
        } = bb.p, {
          data: Sb
        } = Hb;
        for (let rb = 0; rb < 2; rb++)
          for (let bb = Hb.stateSlot(Vb, rb ? 2 : 1);; bb += 3) {
            if (65535 == Sb[bb]) {
              if (1 != Sb[bb + 1]) {
                0 == Yb && 2 == Sb[bb + 1] && (Yb = this.putAction(Kb(Sb, bb + 2), Lb, Qb, Yb));
                break
              }
              bb = Kb(Sb, bb + 2)
            }
            Sb[bb] == Lb && (Yb = this.putAction(Kb(Sb, bb + 1), Lb, Qb, Yb))
          }
        return Yb
      }
    }
    class zb {
      constructor(bb, Lb, Qb, Yb) {
        this.parser = bb, this.input = Lb, this.mk = Yb, this.recovering = 0, this.nextStackID = 9812, this.minStackPos = 0, this.reused = [], this.stoppedAt = null, this.lastBigReductionStart = -1, this.lastBigReductionSize = 0, this.bigReductionCount = 0, this.stream = new Fb(Lb, Yb), this.tokens = new xb(bb, this.stream), this.topTerm = bb.top[1];
        let {
          from: Hb
        } = Yb[0];
        this.stacks = [Vb.start(this, bb.top[0], Hb)], this.fragments = Qb.length && this.stream.end - Hb > 4 * bb.bufferLength ? new sb(Qb, bb.nodeSet) : null
      }
      get parsedPos() {
        return this.minStackPos
      }
      advance() {
        let bb, Lb, Qb = this.stacks,
          Yb = this.minStackPos,
          Vb = this.stacks = [];
        if (this.bigReductionCount > 300 && 1 == Qb.length) {
          let [bb] = Qb;
          for (; bb.forceReduce() && bb.stack.length && bb.stack[bb.stack.length - 2] >= this.lastBigReductionStart;);
          this.bigReductionCount = this.lastBigReductionSize = 0
        }
        for (let Hb = 0; Hb < Qb.length; Hb++) {
          let Sb = Qb[Hb];
          for (;;) {
            if (this.tokens.mainToken = null, Sb.pos > Yb) Vb.push(Sb);
            else {
              if (this.advanceStack(Sb, Vb, Qb)) continue;
              {
                bb || (bb = [], Lb = []), bb.push(Sb);
                let Qb = this.tokens.getMainToken(Sb);
                Lb.push(Qb.value, Qb.end)
              }
            }
            break
          }
        }
        if (!Vb.length) {
          let Lb = bb && function(bb) {
            let Lb = null;
            for (let Qb of bb) {
              let bb = Qb.p.stoppedAt;
              (Qb.pos == Qb.p.stream.end || null != bb && Qb.pos > bb) && Qb.p.parser.stateFlag(Qb.state, 2) && (!Lb || Lb.score < Qb.score) && (Lb = Qb)
            }
            return Lb
          }(bb);
          if (Lb) return ab && console.log("Finish with " + this.stackID(Lb)), this.stackToTree(Lb);
          if (this.parser.strict) throw ab && bb && console.log("Stuck with token " + (this.tokens.mainToken ? this.parser.getName(this.tokens.mainToken.value) : "none")), new SyntaxError("No parse at " + Yb);
          this.recovering || (this.recovering = 5)
        }
        if (this.recovering && bb) {
          let Qb = null != this.stoppedAt && bb[0].pos > this.stoppedAt ? bb[0] : this.runRecovery(bb, Lb, Vb);
          if (Qb) return ab && console.log("Force-finish " + this.stackID(Qb)), this.stackToTree(Qb.forceAll())
        }
        if (this.recovering) {
          let bb = 1 == this.recovering ? 1 : 3 * this.recovering;
          if (Vb.length > bb)
            for (Vb.sort(((bb, Lb) => Lb.score - bb.score)); Vb.length > bb;) Vb.pop();
          Vb.some((bb => bb.reducePos > Yb)) && this.recovering--
        } else if (Vb.length > 1) {
          bb: for (let bb = 0; bb < Vb.length - 1; bb++) {
            let Lb = Vb[bb];
            for (let Qb = bb + 1; Qb < Vb.length; Qb++) {
              let Yb = Vb[Qb];
              if (Lb.sameState(Yb) || Lb.buffer.length > 500 && Yb.buffer.length > 500) {
                if (!((Lb.score - Yb.score || Lb.buffer.length - Yb.buffer.length) > 0)) {
                  Vb.splice(bb--, 1);
                  continue bb
                }
                Vb.splice(Qb--, 1)
              }
            }
          }
          Vb.length > 12 && (Vb.sort(((bb, Lb) => Lb.score - bb.score)), Vb.splice(12, Vb.length - 12))
        }
        this.minStackPos = Vb[0].pos;
        for (let Hb = 1; Hb < Vb.length; Hb++) Vb[Hb].pos < this.minStackPos && (this.minStackPos = Vb[Hb].pos);
        return null
      }
      stopAt(bb) {
        if (null != this.stoppedAt && this.stoppedAt < bb) throw new RangeError("Can't move stoppedAt forward");
        this.stoppedAt = bb
      }
      advanceStack(bb, Lb, Qb) {
        let Vb = bb.pos,
          {
            parser: Hb
          } = this,
          Sb = ab ? this.stackID(bb) + " -> " : "";
        if (null != this.stoppedAt && Vb > this.stoppedAt) return bb.forceReduce() ? bb : null;
        if (this.fragments) {
          let Lb = bb.curContext && bb.curContext.tracker.strict,
            Qb = Lb ? bb.curContext.hash : 0;
          for (let rb = this.fragments.nodeAt(Vb); rb;) {
            let Vb = this.parser.nodeSet.types[rb.type.id] == rb.type ? Hb.getGoto(bb.state, rb.type.id) : -1;
            if (Vb > -1 && rb.length && (!Lb || (rb.prop(Yb.l.contextHash) || 0) == Qb)) return bb.useNode(rb, Vb), ab && console.log(Sb + this.stackID(bb) + ` (via reuse of ${Hb.getName(rb.type.id)})`), !0;
            if (!(rb instanceof Yb.w) || 0 == rb.children.length || rb.positions[0] > 0) break;
            let fb = rb.children[0];
            if (!(fb instanceof Yb.w && 0 == rb.positions[0])) break;
            rb = fb
          }
        }
        let rb = Hb.stateSlot(bb.state, 4);
        if (rb > 0) return bb.reduce(rb), ab && console.log(Sb + this.stackID(bb) + ` (via always-reduce ${Hb.getName(65535&rb)})`), !0;
        if (bb.stack.length >= 8400)
          for (; bb.stack.length > 6e3 && bb.forceReduce(););
        let fb = this.tokens.getActions(bb);
        for (let Yb = 0; Yb < fb.length;) {
          let rb = fb[Yb++],
            mb = fb[Yb++],
            Ab = fb[Yb++],
            Fb = Yb == fb.length || !Qb,
            wb = Fb ? bb : bb.split(),
            Xb = this.tokens.mainToken;
          if (wb.apply(rb, mb, Xb ? Xb.start : wb.pos, Ab), ab && console.log(Sb + this.stackID(wb) + ` (via ${0==(65536&rb)?"shift":`reduce of ${Hb.getName(65535&rb)}`} for ${Hb.getName(mb)} @ ${Vb}${wb==bb?"":", split"})`), Fb) return !0;
          wb.pos > Vb ? Lb.push(wb) : Qb.push(wb)
        }
        return !1
      }
      advanceFully(bb, Lb) {
        let Qb = bb.pos;
        for (;;) {
          if (!this.advanceStack(bb, null, null)) return !1;
          if (bb.pos > Qb) return Pb(bb, Lb), !0
        }
      }
      runRecovery(bb, Lb, Qb) {
        let Yb = null,
          Vb = !1;
        for (let Hb = 0; Hb < bb.length; Hb++) {
          let Sb = bb[Hb],
            rb = Lb[Hb << 1],
            fb = Lb[1 + (Hb << 1)],
            mb = ab ? this.stackID(Sb) + " -> " : "";
          if (Sb.deadEnd) {
            if (Vb) continue;
            if (Vb = !0, Sb.restart(), ab && console.log(mb + this.stackID(Sb) + " (restarted)"), this.advanceFully(Sb, Qb)) continue
          }
          let Ab = Sb.split(),
            Fb = mb;
          for (let bb = 0; bb < 10 && Ab.forceReduce(); bb++) {
            if (ab && console.log(Fb + this.stackID(Ab) + " (via force-reduce)"), this.advanceFully(Ab, Qb)) break;
            ab && (Fb = this.stackID(Ab) + " -> ")
          }
          for (let bb of Sb.recoverByInsert(rb)) ab && console.log(mb + this.stackID(bb) + " (via recover-insert)"), this.advanceFully(bb, Qb);
          this.stream.end > Sb.pos ? (fb == Sb.pos && (fb++, rb = 0), Sb.recoverByDelete(rb, fb), ab && console.log(mb + this.stackID(Sb) + ` (via recover-delete ${this.parser.getName(rb)})`), Pb(Sb, Qb)) : (!Yb || Yb.score < Ab.score) && (Yb = Ab)
        }
        return Yb
      }
      stackToTree(bb) {
        return bb.close(), Yb.w.build({
          buffer: rb.create(bb),
          nodeSet: this.parser.nodeSet,
          topID: this.topTerm,
          maxBufferLength: this.parser.bufferLength,
          reused: this.reused,
          start: this.mk[0].from,
          length: bb.pos - this.mk[0].from,
          minRepeatType: this.parser.minRepeatTerm
        })
      }
      stackID(bb) {
        let Lb = (lb || (lb = new WeakMap)).get(bb);
        return Lb || lb.set(bb, Lb = String.fromCodePoint(this.nextStackID++)), Lb + bb
      }
    }

    function Pb(bb, Lb) {
      for (let Qb = 0; Qb < Lb.length; Qb++) {
        let Yb = Lb[Qb];
        if (Yb.pos == bb.pos && Yb.sameState(bb)) return void(Lb[Qb].score < bb.score && (Lb[Qb] = bb))
      }
      Lb.push(bb)
    }
    class gb {
      constructor(bb, Lb, Qb) {
        this.source = bb, this.flags = Lb, this.disabled = Qb
      }
      allows(bb) {
        return !this.disabled || 0 == this.disabled[bb]
      }
    }
    const Jb = bb => bb;
    class eb extends Yb.t {
      constructor(bb) {
        if (super(), this.wrappers = [], 14 != bb.version) throw new RangeError(`Parser version (${bb.version}) doesn't match runtime version (14)`);
        let Lb = bb.nodeNames.split(" ");
        this.minRepeatTerm = Lb.length;
        for (let Yb = 0; Yb < bb.repeatNodeCount; Yb++) Lb.push("");
        let Qb = Object.keys(bb.topRules).map((Lb => bb.topRules[Lb][1])),
          Vb = [];
        for (let Yb = 0; Yb < Lb.length; Yb++) Vb.push([]);

        function Hb(bb, Lb, Qb) {
          Vb[bb].push([Lb, Lb.deserialize(String(Qb))])
        }
        if (bb.nodeProps)
          for (let rb of bb.nodeProps) {
            let bb = rb[0];
            "string" == typeof bb && (bb = Yb.l[bb]);
            for (let Lb = 1; Lb < rb.length;) {
              let Qb = rb[Lb++];
              if (Qb >= 0) Hb(Qb, bb, rb[Lb++]);
              else {
                let Yb = rb[Lb + -Qb];
                for (let Vb = -Qb; Vb > 0; Vb--) Hb(rb[Lb++], bb, Yb);
                Lb++
              }
            }
          }
        this.nodeSet = new Yb.n(Lb.map(((Lb, Hb) => Yb.p.define({
          name: Hb >= this.minRepeatTerm ? void 0 : Lb,
          id: Hb,
          props: Vb[Hb],
          top: Qb.indexOf(Hb) > -1,
          error: 0 == Hb,
          skipped: bb.skippedNodes && bb.skippedNodes.indexOf(Hb) > -1
        })))), bb.propSources && (this.nodeSet = this.nodeSet.extend(...bb.propSources)), this.strict = !1, this.bufferLength = Yb.d;
        let Sb = fb(bb.tokenData);
        this.context = bb.context, this.specializerSpecs = bb.specialized || [], this.specialized = new Uint16Array(this.specializerSpecs.length);
        for (let Yb = 0; Yb < this.specializerSpecs.length; Yb++) this.specialized[Yb] = this.specializerSpecs[Yb].term;
        this.specializers = this.specializerSpecs.map(pb), this.states = fb(bb.states, Uint32Array), this.data = fb(bb.stateData), this.goto = fb(bb.goto), this.maxTerm = bb.maxTerm, this.tokenizers = bb.tokenizers.map((bb => "number" == typeof bb ? new wb(Sb, bb) : bb)), this.topRules = bb.topRules, this.dialects = bb.dialects || {}, this.dynamicPrecedences = bb.dynamicPrecedences || null, this.tokenPrecTable = bb.tokenPrec, this.termNames = bb.termNames || null, this.maxNode = this.nodeSet.types.length - 1, this.dialect = this.parseDialect(), this.top = this.topRules[Object.keys(this.topRules)[0]]
      }
      createParse(bb, Lb, Qb) {
        let Yb = new zb(this, bb, Lb, Qb);
        for (let Vb of this.wrappers) Yb = Vb(Yb, bb, Lb, Qb);
        return Yb
      }
      getGoto(bb, Lb) {
        let Qb = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          Yb = this.goto;
        if (Lb >= Yb[0]) return -1;
        for (let Vb = Yb[Lb + 1];;) {
          let Lb = Yb[Vb++],
            Hb = 1 & Lb,
            Sb = Yb[Vb++];
          if (Hb && Qb) return Sb;
          for (let Qb = Vb + (Lb >> 1); Vb < Qb; Vb++)
            if (Yb[Vb] == bb) return Sb;
          if (Hb) return -1
        }
      }
      hasAction(bb, Lb) {
        let Qb = this.data;
        for (let Yb = 0; Yb < 2; Yb++)
          for (let Vb, Hb = this.stateSlot(bb, Yb ? 2 : 1);; Hb += 3) {
            if (65535 == (Vb = Qb[Hb])) {
              if (1 != Qb[Hb + 1]) {
                if (2 == Qb[Hb + 1]) return Kb(Qb, Hb + 2);
                break
              }
              Vb = Qb[Hb = Kb(Qb, Hb + 2)]
            }
            if (Vb == Lb || 0 == Vb) return Kb(Qb, Hb + 1)
          }
        return 0
      }
      stateSlot(bb, Lb) {
        return this.states[6 * bb + Lb]
      }
      stateFlag(bb, Lb) {
        return (this.stateSlot(bb, 0) & Lb) > 0
      }
      validAction(bb, Lb) {
        return !!this.allActions(bb, (bb => bb == Lb || null))
      }
      allActions(bb, Lb) {
        let Qb = this.stateSlot(bb, 4),
          Yb = Qb ? Lb(Qb) : void 0;
        for (let Vb = this.stateSlot(bb, 1); null == Yb; Vb += 3) {
          if (65535 == this.data[Vb]) {
            if (1 != this.data[Vb + 1]) break;
            Vb = Kb(this.data, Vb + 2)
          }
          Yb = Lb(Kb(this.data, Vb + 1))
        }
        return Yb
      }
      nextStates(bb) {
        let Lb = [];
        for (let Qb = this.stateSlot(bb, 1);; Qb += 3) {
          if (65535 == this.data[Qb]) {
            if (1 != this.data[Qb + 1]) break;
            Qb = Kb(this.data, Qb + 2)
          }
          if (0 == (1 & this.data[Qb + 2])) {
            let bb = this.data[Qb + 1];
            Lb.some(((Lb, Qb) => 1 & Qb && Lb == bb)) || Lb.push(this.data[Qb], bb)
          }
        }
        return Lb
      }
      configure(bb) {
        let Lb = Object.assign(Object.create(eb.prototype), this);
        if (bb.props && (Lb.nodeSet = this.nodeSet.extend(...bb.props)), bb.top) {
          let Qb = this.topRules[bb.top];
          if (!Qb) throw new RangeError(`Invalid top rule name ${bb.top}`);
          Lb.top = Qb
        }
        return bb.tokenizers && (Lb.tokenizers = this.tokenizers.map((Lb => {
          let Qb = bb.tokenizers.find((bb => bb.from == Lb));
          return Qb ? Qb.to : Lb
        }))), bb.specializers && (Lb.specializers = this.specializers.slice(), Lb.specializerSpecs = this.specializerSpecs.map(((Qb, Yb) => {
          let Vb = bb.specializers.find((bb => bb.from == Qb.external));
          if (!Vb) return Qb;
          let Hb = Object.assign(Object.assign({}, Qb), {
            external: Vb.to
          });
          return Lb.specializers[Yb] = pb(Hb), Hb
        }))), bb.contextTracker && (Lb.context = bb.contextTracker), bb.dialect && (Lb.dialect = this.parseDialect(bb.dialect)), null != bb.strict && (Lb.strict = bb.strict), bb.wrap && (Lb.wrappers = Lb.wrappers.concat(bb.wrap)), null != bb.bufferLength && (Lb.bufferLength = bb.bufferLength), Lb
      }
      hasWrappers() {
        return this.wrappers.length > 0
      }
      getName(bb) {
        return this.termNames ? this.termNames[bb] : String(bb <= this.maxNode && this.nodeSet.types[bb].name || bb)
      }
      get eofTerm() {
        return this.maxNode + 1
      }
      get topNode() {
        return this.nodeSet.types[this.top[1]]
      }
      dynamicPrecedence(bb) {
        let Lb = this.dynamicPrecedences;
        return null == Lb ? 0 : Lb[bb] || 0
      }
      parseDialect(bb) {
        let Lb = Object.keys(this.dialects),
          Qb = Lb.map((() => !1));
        if (bb)
          for (let Vb of bb.split(" ")) {
            let bb = Lb.indexOf(Vb);
            bb >= 0 && (Qb[bb] = !0)
          }
        let Yb = null;
        for (let Vb = 0; Vb < Lb.length; Vb++)
          if (!Qb[Vb])
            for (let bb, Qb = this.dialects[Lb[Vb]]; 65535 != (bb = this.data[Qb++]);)(Yb || (Yb = new Uint8Array(this.maxTerm + 1)))[bb] = 1;
        return new gb(bb, Qb, Yb)
      }
      static deserialize(bb) {
        return new eb(bb)
      }
    }

    function Kb(bb, Lb) {
      return bb[Lb] | bb[Lb + 1] << 16
    }

    function pb(bb) {
      if (bb.external) {
        let Lb = bb.extend ? 1 : 0;
        return (Qb, Yb) => bb.external(Qb, Yb) << 1 | Lb
      }
      return bb.get
    }
    var Mb = Qb(56811);
    const ob = [9, 10, 11, 12, 13, 32, 133, 160, 5760, 8192, 8193, 8194, 8195, 8196, 8197, 8198, 8199, 8200, 8201, 8202, 8232, 8233, 8239, 8287, 12288],
      jb = new class {
        constructor(bb) {
          this.start = bb.start, this.shift = bb.shift || Jb, this.reduce = bb.reduce || Jb, this.reuse = bb.reuse || Jb, this.hash = bb.hash || (() => 0), this.strict = !1 !== bb.strict
        }
      }({
        start: !1,
        shift: (bb, Lb) => 5 == Lb || 6 == Lb || 320 == Lb ? bb : 321 == Lb,
        strict: !1
      }),
      Ib = new Gb(((bb, Lb) => {
        let {
          next: Qb
        } = bb;
        (125 == Qb || -1 == Qb || Lb.context) && bb.acceptToken(318)
      }), {
        contextual: !0,
        fallback: !0
      }),
      Eb = new Gb(((bb, Lb) => {
        let Qb, {
          next: Yb
        } = bb;
        ob.indexOf(Yb) > -1 || (47 != Yb || 47 != (Qb = bb.peek(1)) && 42 != Qb) && (125 == Yb || 59 == Yb || -1 == Yb || Lb.context || bb.acceptToken(316))
      }), {
        contextual: !0
      }),
      Ob = new Gb(((bb, Lb) => {
        91 != bb.next || Lb.context || bb.acceptToken(317)
      }), {
        contextual: !0
      }),
      Bb = new Gb(((bb, Lb) => {
        let {
          next: Qb
        } = bb;
        if (43 == Qb || 45 == Qb) {
          if (bb.advance(), Qb == bb.next) {
            bb.advance();
            let Qb = !Lb.context && Lb.canShift(1);
            bb.acceptToken(Qb ? 1 : 2)
          }
        } else 63 == Qb && 46 == bb.peek(1) && (bb.advance(), bb.advance(), (bb.next < 48 || bb.next > 57) && bb.acceptToken(3))
      }), {
        contextual: !0
      });

    function hb(bb, Lb) {
      return bb >= 65 && bb <= 90 || bb >= 97 && bb <= 122 || 95 == bb || bb >= 192 || !Lb && bb >= 48 && bb <= 57
    }
    const tb = new Gb(((bb, Lb) => {
        if (60 != bb.next || !Lb.dialectEnabled(0)) return;
        if (bb.advance(), 47 == bb.next) return;
        let Qb = 0;
        for (; ob.indexOf(bb.next) > -1;) bb.advance(), Qb++;
        if (hb(bb.next, !0)) {
          for (bb.advance(), Qb++; hb(bb.next, !1);) bb.advance(), Qb++;
          for (; ob.indexOf(bb.next) > -1;) bb.advance(), Qb++;
          if (44 == bb.next) return;
          for (let Lb = 0;; Lb++) {
            if (7 == Lb) {
              if (!hb(bb.next, !0)) return;
              break
            }
            if (bb.next != "extends".charCodeAt(Lb)) break;
            bb.advance(), Qb++
          }
        }
        bb.acceptToken(4, -Qb)
      })),
      Cb = (0, Mb.d)({
        "get set async static": Mb.i.modifier,
        "for while do if else switch try catch finally return throw break continue default case defer": Mb.i.controlKeyword,
        "in of await yield void typeof delete instanceof as satisfies": Mb.i.operatorKeyword,
        "let var const using function class extends": Mb.i.definitionKeyword,
        "import export from": Mb.i.moduleKeyword,
        "with debugger new": Mb.i.keyword,
        TemplateString: Mb.i.special(Mb.i.string),
        super: Mb.i.atom,
        BooleanLiteral: Mb.i.bool,
        this: Mb.i.self,
        null: Mb.i.null,
        Star: Mb.i.modifier,
        VariableName: Mb.i.variableName,
        "CallExpression/VariableName TaggedTemplateExpression/VariableName": Mb.i.function(Mb.i.variableName),
        VariableDefinition: Mb.i.definition(Mb.i.variableName),
        Label: Mb.i.labelName,
        PropertyName: Mb.i.propertyName,
        PrivatePropertyName: Mb.i.special(Mb.i.propertyName),
        "CallExpression/MemberExpression/PropertyName": Mb.i.function(Mb.i.propertyName),
        "FunctionDeclaration/VariableDefinition": Mb.i.function(Mb.i.definition(Mb.i.variableName)),
        "ClassDeclaration/VariableDefinition": Mb.i.definition(Mb.i.className),
        "NewExpression/VariableName": Mb.i.className,
        PropertyDefinition: Mb.i.definition(Mb.i.propertyName),
        PrivatePropertyDefinition: Mb.i.definition(Mb.i.special(Mb.i.propertyName)),
        UpdateOp: Mb.i.updateOperator,
        "LineComment Hashbang": Mb.i.lineComment,
        BlockComment: Mb.i.blockComment,
        Number: Mb.i.number,
        String: Mb.i.string,
        Escape: Mb.i.escape,
        ArithOp: Mb.i.arithmeticOperator,
        LogicOp: Mb.i.logicOperator,
        BitOp: Mb.i.bitwiseOperator,
        CompareOp: Mb.i.compareOperator,
        RegExp: Mb.i.regexp,
        Equals: Mb.i.definitionOperator,
        Arrow: Mb.i.function(Mb.i.punctuation),
        ": Spread": Mb.i.punctuation,
        "( )": Mb.i.paren,
        "[ ]": Mb.i.squareBracket,
        "{ }": Mb.i.brace,
        "InterpolationStart InterpolationEnd": Mb.i.special(Mb.i.brace),
        ".": Mb.i.derefOperator,
        ", ;": Mb.i.separator,
        "@": Mb.i.meta,
        TypeName: Mb.i.typeName,
        TypeDefinition: Mb.i.definition(Mb.i.typeName),
        "type enum interface implements namespace module declare": Mb.i.definitionKeyword,
        "abstract global Privacy readonly override": Mb.i.modifier,
        "is keyof unique infer asserts": Mb.i.operatorKeyword,
        JSXAttributeValue: Mb.i.attributeValue,
        JSXText: Mb.i.content,
        "JSXStartTag JSXStartCloseTag JSXSelfCloseEndTag JSXEndTag": Mb.i.angleBracket,
        "JSXIdentifier JSXNameSpacedName": Mb.i.tagName,
        "JSXAttribute/JSXIdentifier JSXAttribute/JSXNameSpacedName": Mb.i.attributeName,
        "JSXBuiltin/JSXIdentifier": Mb.i.standard(Mb.i.tagName)
      }),
      qb = {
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
      ub = {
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
      cb = {
        __proto__: null,
        "<": 193
      },
      yb = eb.deserialize({
        version: 14,
        states: "$F|Q%TQlOOO%[QlOOO'_QpOOP(lO`OOO*zQ!0MxO'#CiO+RO#tO'#CjO+aO&jO'#CjO+oO#@ItO'#DaO.QQlO'#DgO.bQlO'#DrO%[QlO'#DzO0fQlO'#ESOOQ!0Lf'#E['#E[O1PQ`O'#EXOOQO'#Ep'#EpOOQO'#Il'#IlO1XQ`O'#GsO1dQ`O'#EoO1iQ`O'#EoO3hQ!0MxO'#JrO6[Q!0MxO'#JsO6uQ`O'#F]O6zQ,UO'#FtOOQ!0Lf'#Ff'#FfO7VO7dO'#FfO9XQMhO'#F|O9`Q`O'#F{OOQ!0Lf'#Js'#JsOOQ!0Lb'#Jr'#JrO9eQ`O'#GwOOQ['#K_'#K_O9pQ`O'#IYO9uQ!0LrO'#IZOOQ['#J`'#J`OOQ['#I_'#I_Q`QlOOQ`QlOOO9}Q!L^O'#DvO:UQlO'#EOO:]QlO'#EQO9kQ`O'#GsO:dQMhO'#CoO:rQ`O'#EnO:}Q`O'#EyO;hQMhO'#FeO;xQ`O'#GsOOQO'#K`'#K`O;}Q`O'#K`O<]Q`O'#G{O<]Q`O'#G|O<]Q`O'#HOO9kQ`O'#HRO=SQ`O'#HUO>kQ`O'#CeO>{Q`O'#HcO?TQ`O'#HiO?TQ`O'#HkO`QlO'#HmO?TQ`O'#HoO?TQ`O'#HrO?YQ`O'#HxO?_Q!0LsO'#IOO%[QlO'#IQO?jQ!0LsO'#ISO?uQ!0LsO'#IUO9uQ!0LrO'#IWO@QQ!0MxO'#CiOASQpO'#DlQOQ`OOO%[QlO'#EQOAjQ`O'#ETO:dQMhO'#EnOAuQ`O'#EnOBQQ!bO'#FeOOQ['#Cg'#CgOOQ!0Lb'#Dq'#DqOOQ!0Lb'#Jv'#JvO%[QlO'#JvOOQO'#Jy'#JyOOQO'#Ih'#IhOCQQpO'#EgOOQ!0Lb'#Ef'#EfOOQ!0Lb'#J}'#J}OC|Q!0MSO'#EgODWQpO'#EWOOQO'#Jx'#JxODlQpO'#JyOEyQpO'#EWODWQpO'#EgPFWO&2DjO'#CbPOOO)CD})CD}OOOO'#I`'#I`OFcO#tO,59UOOQ!0Lh,59U,59UOOOO'#Ia'#IaOFqO&jO,59UOGPQ!L^O'#DcOOOO'#Ic'#IcOGWO#@ItO,59{OOQ!0Lf,59{,59{OGfQlO'#IdOGyQ`O'#JtOIxQ!fO'#JtO+}QlO'#JtOJPQ`O,5:ROJgQ`O'#EpOJtQ`O'#KTOKPQ`O'#KSOKPQ`O'#KSOKXQ`O,5;^OK^Q`O'#KROOQ!0Ln,5:^,5:^OKeQlO,5:^OMcQ!0MxO,5:fONSQ`O,5:nONmQ!0LrO'#KQONtQ`O'#KPO9eQ`O'#KPO! YQ`O'#KPO! bQ`O,5;]O! gQ`O'#KPO!#lQ!fO'#JsOOQ!0Lh'#Ci'#CiO%[QlO'#ESO!$[Q!fO,5:sOOQS'#Jz'#JzOOQO-E<j-E<jO9kQ`O,5=_O!$rQ`O,5=_O!$wQlO,5;ZO!&zQMhO'#EkO!(eQ`O,5;ZO!(jQlO'#DyO!(tQpO,5;dO!(|QpO,5;dO%[QlO,5;dOOQ['#FT'#FTOOQ['#FV'#FVO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eOOQ['#FZ'#FZO!)[QlO,5;tOOQ!0Lf,5;y,5;yOOQ!0Lf,5;z,5;zOOQ!0Lf,5;|,5;|O%[QlO'#IpO!+_Q!0LrO,5<iO%[QlO,5;eO!&zQMhO,5;eO!+|QMhO,5;eO!-nQMhO'#E^O%[QlO,5;wOOQ!0Lf,5;{,5;{O!-uQ,UO'#FjO!.rQ,UO'#KXO!.^Q,UO'#KXO!.yQ,UO'#KXOOQO'#KX'#KXO!/_Q,UO,5<SOOOW,5<`,5<`O!/pQlO'#FvOOOW'#Io'#IoO7VO7dO,5<QO!/wQ,UO'#FxOOQ!0Lf,5<Q,5<QO!0hQ$IUO'#CyOOQ!0Lh'#C}'#C}O!0{O#@ItO'#DRO!1iQMjO,5<eO!1pQ`O,5<hO!3YQ(CWO'#GXO!3jQ`O'#GYO!3oQ`O'#GYO!5_Q(CWO'#G^O!6dQpO'#GbOOQO'#Gn'#GnO!,TQMhO'#GmOOQO'#Gp'#GpO!,TQMhO'#GoO!7VQ$IUO'#JlOOQ!0Lh'#Jl'#JlO!7aQ`O'#JkO!7oQ`O'#JjO!7wQ`O'#CuOOQ!0Lh'#C{'#C{O!8YQ`O'#C}OOQ!0Lh'#DV'#DVOOQ!0Lh'#DX'#DXO!8_Q`O,5<eO1SQ`O'#DZO!,TQMhO'#GPO!,TQMhO'#GRO!8gQ`O'#GTO!8lQ`O'#GUO!3oQ`O'#G[O!,TQMhO'#GaO<]Q`O'#JkO!8qQ`O'#EqO!9`Q`O,5<gOOQ!0Lb'#Cr'#CrO!9hQ`O'#ErO!:bQpO'#EsOOQ!0Lb'#KR'#KRO!:iQ!0LrO'#KaO9uQ!0LrO,5=cO`QlO,5>tOOQ['#Jh'#JhOOQ[,5>u,5>uOOQ[-E<]-E<]O!<hQ!0MxO,5:bO!:]QpO,5:`O!?RQ!0MxO,5:jO%[QlO,5:jO!AiQ!0MxO,5:lOOQO,5@z,5@zO!BYQMhO,5=_O!BhQ!0LrO'#JiO9`Q`O'#JiO!ByQ!0LrO,59ZO!CUQpO,59ZO!C^QMhO,59ZO:dQMhO,59ZO!CiQ`O,5;ZO!CqQ`O'#HbO!DVQ`O'#KdO%[QlO,5;}O!:]QpO,5<PO!D_Q`O,5=zO!DdQ`O,5=zO!DiQ`O,5=zO!DwQ`O,5=zO9uQ!0LrO,5=zO<]Q`O,5=jOOQO'#Cy'#CyO!EOQpO,5=gO!EWQMhO,5=hO!EcQ`O,5=jO!EhQ!bO,5=mO!EpQ`O'#K`O?YQ`O'#HWO9kQ`O'#HYO!EuQ`O'#HYO:dQMhO'#H[O!EzQ`O'#H[OOQ[,5=p,5=pO!FPQ`O'#H]O!FbQ`O'#CoO!FgQ`O,59PO!FqQ`O,59PO!HvQlO,59POOQ[,59P,59PO!IWQ!0LrO,59PO%[QlO,59PO!KcQlO'#HeOOQ['#Hf'#HfOOQ['#Hg'#HgO`QlO,5=}O!KyQ`O,5=}O`QlO,5>TO`QlO,5>VO!LOQ`O,5>XO`QlO,5>ZO!LTQ`O,5>^O!LYQlO,5>dOOQ[,5>j,5>jO%[QlO,5>jO9uQ!0LrO,5>lOOQ[,5>n,5>nO#!dQ`O,5>nOOQ[,5>p,5>pO#!dQ`O,5>pOOQ[,5>r,5>rO##QQpO'#D_O%[QlO'#JvO##sQpO'#JvO##}QpO'#DmO#$`QpO'#DmO#&qQlO'#DmO#&xQ`O'#JuO#'QQ`O,5:WO#'VQ`O'#EtO#'eQ`O'#KUO#'mQ`O,5;_O#'rQpO'#DmO#(PQpO'#EVOOQ!0Lf,5:o,5:oO%[QlO,5:oO#(WQ`O,5:oO?YQ`O,5;YO!CUQpO,5;YO!C^QMhO,5;YO:dQMhO,5;YO#(`Q`O,5@bO#(eQ07dO,5:sOOQO-E<f-E<fO#)kQ!0MSO,5;RODWQpO,5:rO#)uQpO,5:rODWQpO,5;RO!ByQ!0LrO,5:rOOQ!0Lb'#Ej'#EjOOQO,5;R,5;RO%[QlO,5;RO#*SQ!0LrO,5;RO#*_Q!0LrO,5;RO!CUQpO,5:rOOQO,5;X,5;XO#*mQ!0LrO,5;RPOOO'#I^'#I^P#+RO&2DjO,58|POOO,58|,58|OOOO-E<^-E<^OOQ!0Lh1G.p1G.pOOOO-E<_-E<_OOOO,59},59}O#+^Q!bO,59}OOOO-E<a-E<aOOQ!0Lf1G/g1G/gO#+cQ!fO,5?OO+}QlO,5?OOOQO,5?U,5?UO#+mQlO'#IdOOQO-E<b-E<bO#+zQ`O,5@`O#,SQ!fO,5@`O#,ZQ`O,5@nOOQ!0Lf1G/m1G/mO%[QlO,5@oO#,cQ`O'#IjOOQO-E<h-E<hO#,ZQ`O,5@nOOQ!0Lb1G0x1G0xOOQ!0Ln1G/x1G/xOOQ!0Ln1G0Y1G0YO%[QlO,5@lO#,wQ!0LrO,5@lO#-YQ!0LrO,5@lO#-aQ`O,5@kO9eQ`O,5@kO#-iQ`O,5@kO#-wQ`O'#ImO#-aQ`O,5@kOOQ!0Lb1G0w1G0wO!(tQpO,5:uO!)PQpO,5:uOOQS,5:w,5:wO#.iQdO,5:wO#.qQMhO1G2yO9kQ`O1G2yOOQ!0Lf1G0u1G0uO#/PQ!0MxO1G0uO#0UQ!0MvO,5;VOOQ!0Lh'#GW'#GWO#0rQ!0MzO'#JlO!$wQlO1G0uO#2}Q!fO'#JwO%[QlO'#JwO#3XQ`O,5:eOOQ!0Lh'#D_'#D_OOQ!0Lf1G1O1G1OO%[QlO1G1OOOQ!0Lf1G1f1G1fO#3^Q`O1G1OO#5rQ!0MxO1G1PO#5yQ!0MxO1G1PO#8aQ!0MxO1G1PO#8hQ!0MxO1G1PO#;OQ!0MxO1G1PO#=fQ!0MxO1G1PO#=mQ!0MxO1G1PO#=tQ!0MxO1G1PO#@[Q!0MxO1G1PO#@cQ!0MxO1G1PO#BpQ?MtO'#CiO#DkQ?MtO1G1`O#DrQ?MtO'#JsO#EVQ!0MxO,5?[OOQ!0Lb-E<n-E<nO#GdQ!0MxO1G1PO#HaQ!0MzO1G1POOQ!0Lf1G1P1G1PO#IdQMjO'#J|O#InQ`O,5:xO#IsQ!0MxO1G1cO#JgQ,UO,5<WO#JoQ,UO,5<XO#JwQ,UO'#FoO#K`Q`O'#FnOOQO'#KY'#KYOOQO'#In'#InO#KeQ,UO1G1nOOQ!0Lf1G1n1G1nOOOW1G1y1G1yO#KvQ?MtO'#JrO#LQQ`O,5<bO!)[QlO,5<bOOOW-E<m-E<mOOQ!0Lf1G1l1G1lO#LVQpO'#KXOOQ!0Lf,5<d,5<dO#L_QpO,5<dO#LdQMhO'#DTOOOO'#Ib'#IbO#LkO#@ItO,59mOOQ!0Lh,59m,59mO%[QlO1G2PO!8lQ`O'#IrO#LvQ`O,5<zOOQ!0Lh,5<w,5<wO!,TQMhO'#IuO#MdQMjO,5=XO!,TQMhO'#IwO#NVQMjO,5=ZO!&zQMhO,5=]OOQO1G2S1G2SO#NaQ!dO'#CrO#NtQ(CWO'#ErO$ |QpO'#GbO$!dQ!dO,5<sO$!kQ`O'#K[O9eQ`O'#K[O$!yQ`O,5<uO$#aQ!dO'#C{O!,TQMhO,5<tO$#kQ`O'#GZO$$PQ`O,5<tO$$UQ!dO'#GWO$$cQ!dO'#K]O$$mQ`O'#K]O!&zQMhO'#K]O$$rQ`O,5<xO$$wQlO'#JvO$%RQpO'#GcO#$`QpO'#GcO$%dQ`O'#GgO!3oQ`O'#GkO$%iQ!0LrO'#ItO$%tQpO,5<|OOQ!0Lp,5<|,5<|O$%{QpO'#GcO$&YQpO'#GdO$&kQpO'#GdO$&pQMjO,5=XO$'QQMjO,5=ZOOQ!0Lh,5=^,5=^O!,TQMhO,5@VO!,TQMhO,5@VO$'bQ`O'#IyO$'vQ`O,5@UO$(OQ`O,59aOOQ!0Lh,59i,59iO$(TQ`O,5@VO$)TQ$IYO,59uOOQ!0Lh'#Jp'#JpO$)vQMjO,5<kO$*iQMjO,5<mO@zQ`O,5<oOOQ!0Lh,5<p,5<pO$*sQ`O,5<vO$*xQMjO,5<{O$+YQ`O'#KPO!$wQlO1G2RO$+_Q`O1G2RO9eQ`O'#KSO9eQ`O'#EtO%[QlO'#EtO9eQ`O'#I{O$+dQ!0LrO,5@{OOQ[1G2}1G2}OOQ[1G4`1G4`OOQ!0Lf1G/|1G/|OOQ!0Lf1G/z1G/zO$-fQ!0MxO1G0UOOQ[1G2y1G2yO!&zQMhO1G2yO%[QlO1G2yO#.tQ`O1G2yO$/jQMhO'#EkOOQ!0Lb,5@T,5@TO$/wQ!0LrO,5@TOOQ[1G.u1G.uO!ByQ!0LrO1G.uO!CUQpO1G.uO!C^QMhO1G.uO$0YQ`O1G0uO$0_Q`O'#CiO$0jQ`O'#KeO$0rQ`O,5=|O$0wQ`O'#KeO$0|Q`O'#KeO$1[Q`O'#JRO$1jQ`O,5AOO$1rQ!fO1G1iOOQ!0Lf1G1k1G1kO9kQ`O1G3fO@zQ`O1G3fO$1yQ`O1G3fO$2OQ`O1G3fO!DiQ`O1G3fO9uQ!0LrO1G3fOOQ[1G3f1G3fO!EcQ`O1G3UO!&zQMhO1G3RO$2TQ`O1G3ROOQ[1G3S1G3SO!&zQMhO1G3SO$2YQ`O1G3SO$2bQpO'#HQOOQ[1G3U1G3UO!6_QpO'#I}O!EhQ!bO1G3XOOQ[1G3X1G3XOOQ[,5=r,5=rO$2jQMhO,5=tO9kQ`O,5=tO$%dQ`O,5=vO9`Q`O,5=vO!CUQpO,5=vO!C^QMhO,5=vO:dQMhO,5=vO$2xQ`O'#KcO$3TQ`O,5=wOOQ[1G.k1G.kO$3YQ!0LrO1G.kO@zQ`O1G.kO$3eQ`O1G.kO9uQ!0LrO1G.kO$5mQ!fO,5AQO$5zQ`O,5AQO9eQ`O,5AQO$6VQlO,5>PO$6^Q`O,5>POOQ[1G3i1G3iO`QlO1G3iOOQ[1G3o1G3oOOQ[1G3q1G3qO?TQ`O1G3sO$6cQlO1G3uO$:gQlO'#HtOOQ[1G3x1G3xO$:tQ`O'#HzO?YQ`O'#H|OOQ[1G4O1G4OO$:|QlO1G4OO9uQ!0LrO1G4UOOQ[1G4W1G4WOOQ!0Lb'#G_'#G_O9uQ!0LrO1G4YO9uQ!0LrO1G4[O$?TQ`O,5@bO!)[QlO,5;`O9eQ`O,5;`O?YQ`O,5:XO!)[QlO,5:XO!CUQpO,5:XO$?YQ?MtO,5:XOOQO,5;`,5;`O$?dQpO'#IeO$?zQ`O,5@aOOQ!0Lf1G/r1G/rO$@SQpO'#IkO$@^Q`O,5@pOOQ!0Lb1G0y1G0yO#$`QpO,5:XOOQO'#Ig'#IgO$@fQpO,5:qOOQ!0Ln,5:q,5:qO#(ZQ`O1G0ZOOQ!0Lf1G0Z1G0ZO%[QlO1G0ZOOQ!0Lf1G0t1G0tO?YQ`O1G0tO!CUQpO1G0tO!C^QMhO1G0tOOQ!0Lb1G5|1G5|O!ByQ!0LrO1G0^OOQO1G0m1G0mO%[QlO1G0mO$@mQ!0LrO1G0mO$@xQ!0LrO1G0mO!CUQpO1G0^ODWQpO1G0^O$AWQ!0LrO1G0mOOQO1G0^1G0^O$AlQ!0MxO1G0mPOOO-E<[-E<[POOO1G.h1G.hOOOO1G/i1G/iO$AvQ!bO,5<iO$BOQ!fO1G4jOOQO1G4p1G4pO%[QlO,5?OO$BYQ`O1G5zO$BbQ`O1G6YO$BjQ!fO1G6ZO9eQ`O,5?UO$BtQ!0MxO1G6WO%[QlO1G6WO$CUQ!0LrO1G6WO$CgQ`O1G6VO$CgQ`O1G6VO9eQ`O1G6VO$CoQ`O,5?XO9eQ`O,5?XOOQO,5?X,5?XO$DTQ`O,5?XO$+YQ`O,5?XOOQO-E<k-E<kOOQS1G0a1G0aOOQS1G0c1G0cO#.lQ`O1G0cOOQ[7+(e7+(eO!&zQMhO7+(eO%[QlO7+(eO$DcQ`O7+(eO$DnQMhO7+(eO$D|Q!0MzO,5=XO$GXQ!0MzO,5=ZO$IdQ!0MzO,5=XO$KuQ!0MzO,5=ZO$NWQ!0MzO,59uO%!]Q!0MzO,5<kO%$hQ!0MzO,5<mO%&sQ!0MzO,5<{OOQ!0Lf7+&a7+&aO%)UQ!0MxO7+&aO%)xQlO'#IfO%*VQ`O,5@cO%*_Q!fO,5@cOOQ!0Lf1G0P1G0PO%*iQ`O7+&jOOQ!0Lf7+&j7+&jO%*nQ?MtO,5:fO%[QlO7+&zO%*xQ?MtO,5:bO%+VQ?MtO,5:jO%+aQ?MtO,5:lO%+kQMhO'#IiO%+uQ`O,5@hOOQ!0Lh1G0d1G0dOOQO1G1r1G1rOOQO1G1s1G1sO%+}Q!jO,5<ZO!)[QlO,5<YOOQO-E<l-E<lOOQ!0Lf7+'Y7+'YOOOW7+'e7+'eOOOW1G1|1G1|O%,YQ`O1G1|OOQ!0Lf1G2O1G2OOOOO,59o,59oO%,_Q!dO,59oOOOO-E<`-E<`OOQ!0Lh1G/X1G/XO%,fQ!0MxO7+'kOOQ!0Lh,5?^,5?^O%-YQMhO1G2fP%-aQ`O'#IrPOQ!0Lh-E<p-E<pO%-}QMjO,5?aOOQ!0Lh-E<s-E<sO%.pQMjO,5?cOOQ!0Lh-E<u-E<uO%.zQ!dO1G2wO%/RQ!dO'#CrO%/iQMhO'#KSO$$wQlO'#JvOOQ!0Lh1G2_1G2_O%/sQ`O'#IqO%0[Q`O,5@vO%0[Q`O,5@vO%0dQ`O,5@vO%0oQ`O,5@vOOQO1G2a1G2aO%0}QMjO1G2`O$+YQ`O'#K[O!,TQMhO1G2`O%1_Q(CWO'#IsO%1lQ`O,5@wO!&zQMhO,5@wO%1tQ!dO,5@wOOQ!0Lh1G2d1G2dO%4UQ!fO'#CiO%4`Q`O,5=POOQ!0Lb,5<},5<}O%4hQpO,5<}OOQ!0Lb,5=O,5=OOCwQ`O,5<}O%4sQpO,5<}OOQ!0Lb,5=R,5=RO$+YQ`O,5=VOOQO,5?`,5?`OOQO-E<r-E<rOOQ!0Lp1G2h1G2hO#$`QpO,5<}O$$wQlO,5=PO%5RQ`O,5=OO%5^QpO,5=OO!,TQMhO'#IuO%6WQMjO1G2sO!,TQMhO'#IwO%6yQMjO1G2uO%7TQMjO1G5qO%7_QMjO1G5qOOQO,5?e,5?eOOQO-E<w-E<wOOQO1G.{1G.{O!,TQMhO1G5qO!,TQMhO1G5qO!:]QpO,59wO%[QlO,59wOOQ!0Lh,5<j,5<jO%7lQ`O1G2ZO!,TQMhO1G2bO%7qQ!0MxO7+'mOOQ!0Lf7+'m7+'mO!$wQlO7+'mO%8eQ`O,5;`OOQ!0Lb,5?g,5?gOOQ!0Lb-E<y-E<yO%8jQ!dO'#K^O#(ZQ`O7+(eO4UQ!fO7+(eO$DfQ`O7+(eO%8tQ!0MvO'#CiO%9XQ!0MvO,5=SO%9lQ`O,5=SO%9tQ`O,5=SOOQ!0Lb1G5o1G5oOOQ[7+$a7+$aO!ByQ!0LrO7+$aO!CUQpO7+$aO!$wQlO7+&aO%9yQ`O'#JQO%:bQ`O,5APOOQO1G3h1G3hO9kQ`O,5APO%:bQ`O,5APO%:jQ`O,5APOOQO,5?m,5?mOOQO-E=P-E=POOQ!0Lf7+'T7+'TO%:oQ`O7+)QO9uQ!0LrO7+)QO9kQ`O7+)QO@zQ`O7+)QO%:tQ`O7+)QOOQ[7+)Q7+)QOOQ[7+(p7+(pO%:yQ!0MvO7+(mO!&zQMhO7+(mO!E^Q`O7+(nOOQ[7+(n7+(nO!&zQMhO7+(nO%;TQ`O'#KbO%;`Q`O,5=lOOQO,5?i,5?iOOQO-E<{-E<{OOQ[7+(s7+(sO%<rQpO'#HZOOQ[1G3`1G3`O!&zQMhO1G3`O%[QlO1G3`O%<yQ`O1G3`O%=UQMhO1G3`O9uQ!0LrO1G3bO$%dQ`O1G3bO9`Q`O1G3bO!CUQpO1G3bO!C^QMhO1G3bO%=dQ`O'#JPO%=xQ`O,5@}O%>QQpO,5@}OOQ!0Lb1G3c1G3cOOQ[7+$V7+$VO@zQ`O7+$VO9uQ!0LrO7+$VO%>]Q`O7+$VO%[QlO1G6lO%[QlO1G6mO%>bQ!0LrO1G6lO%>lQlO1G3kO%>sQ`O1G3kO%>xQlO1G3kOOQ[7+)T7+)TO9uQ!0LrO7+)_O`QlO7+)aOOQ['#Kh'#KhOOQ['#JS'#JSO%?PQlO,5>`OOQ[,5>`,5>`O%[QlO'#HuO%?^Q`O'#HwOOQ[,5>f,5>fO9eQ`O,5>fOOQ[,5>h,5>hOOQ[7+)j7+)jOOQ[7+)p7+)pOOQ[7+)t7+)tOOQ[7+)v7+)vO%?cQpO1G5|O%?}Q?MtO1G0zO%@XQ`O1G0zOOQO1G/s1G/sO%@dQ?MtO1G/sO?YQ`O1G/sO!)[QlO'#DmOOQO,5?P,5?POOQO-E<c-E<cOOQO,5?V,5?VOOQO-E<i-E<iO!CUQpO1G/sOOQO-E<e-E<eOOQ!0Ln1G0]1G0]OOQ!0Lf7+%u7+%uO#(ZQ`O7+%uOOQ!0Lf7+&`7+&`O?YQ`O7+&`O!CUQpO7+&`OOQO7+%x7+%xO$AlQ!0MxO7+&XOOQO7+&X7+&XO%[QlO7+&XO%@nQ!0LrO7+&XO!ByQ!0LrO7+%xO!CUQpO7+%xO%@yQ!0LrO7+&XO%AXQ!0MxO7++rO%[QlO7++rO%AiQ`O7++qO%AiQ`O7++qOOQO1G4s1G4sO9eQ`O1G4sO%AqQ`O1G4sOOQS7+%}7+%}O#(ZQ`O<<LPO4UQ!fO<<LPO%BPQ`O<<LPOOQ[<<LP<<LPO!&zQMhO<<LPO%[QlO<<LPO%BXQ`O<<LPO%BdQ!0MzO,5?aO%DoQ!0MzO,5?cO%FzQ!0MzO1G2`O%I]Q!0MzO1G2sO%KhQ!0MzO1G2uO%MsQ!fO,5?QO%[QlO,5?QOOQO-E<d-E<dO%M}Q`O1G5}OOQ!0Lf<<JU<<JUO%NVQ?MtO1G0uO&!^Q?MtO1G1PO&!eQ?MtO1G1PO&$fQ?MtO1G1PO&$mQ?MtO1G1PO&&nQ?MtO1G1PO&(oQ?MtO1G1PO&(vQ?MtO1G1PO&(}Q?MtO1G1PO&+OQ?MtO1G1PO&+VQ?MtO1G1PO&+^Q!0MxO<<JfO&-UQ?MtO1G1PO&.RQ?MvO1G1PO&/UQ?MvO'#JlO&1[Q?MtO1G1cO&1iQ?MtO1G0UO&1sQMjO,5?TOOQO-E<g-E<gO!)[QlO'#FqOOQO'#KZ'#KZOOQO1G1u1G1uO&1}Q`O1G1tO&2SQ?MtO,5?[OOOW7+'h7+'hOOOO1G/Z1G/ZO&2^Q!dO1G4xOOQ!0Lh7+(Q7+(QP!&zQMhO,5?^O!,TQMhO7+(cO&2eQ`O,5?]O9eQ`O,5?]O$+YQ`O,5?]OOQO-E<o-E<oO&2sQ`O1G6bO&2sQ`O1G6bO&2{Q`O1G6bO&3WQMjO7+'zO&3hQ!dO,5?_O&3rQ`O,5?_O!&zQMhO,5?_OOQO-E<q-E<qO&3wQ!dO1G6cO&4RQ`O1G6cO&4ZQ`O1G2kO!&zQMhO1G2kOOQ!0Lb1G2i1G2iOOQ!0Lb1G2j1G2jO%4hQpO1G2iO!CUQpO1G2iOCwQ`O1G2iOOQ!0Lb1G2q1G2qO&4`QpO1G2iO&4nQ`O1G2kO$+YQ`O1G2jOCwQ`O1G2jO$$wQlO1G2kO&4vQ`O1G2jO&5jQMjO,5?aOOQ!0Lh-E<t-E<tO&6]QMjO,5?cOOQ!0Lh-E<v-E<vO!,TQMhO7++]O&6gQMjO7++]O&6qQMjO7++]OOQ!0Lh1G/c1G/cO&7OQ`O1G/cOOQ!0Lh7+'u7+'uO&7TQMjO7+'|O&7eQ!0MxO<<KXOOQ!0Lf<<KX<<KXO&8XQ`O1G0zO!&zQMhO'#IzO&8^Q`O,5@xO&:`Q!fO<<LPO!&zQMhO1G2nO&:gQ!0LrO1G2nOOQ[<<G{<<G{O!ByQ!0LrO<<G{O&:xQ!0MxO<<I{OOQ!0Lf<<I{<<I{OOQO,5?l,5?lO&;lQ`O,5?lO&;qQ`O,5?lOOQO-E=O-E=OO&<PQ`O1G6kO&<PQ`O1G6kO9kQ`O1G6kO@zQ`O<<LlOOQ[<<Ll<<LlO&<XQ`O<<LlO9uQ!0LrO<<LlO9kQ`O<<LlOOQ[<<LX<<LXO%:yQ!0MvO<<LXOOQ[<<LY<<LYO!E^Q`O<<LYO&<^QpO'#I|O&<iQ`O,5@|O!)[QlO,5@|OOQ[1G3W1G3WOOQO'#JO'#JOO9uQ!0LrO'#JOO&<qQpO,5=uOOQ[,5=u,5=uO&<xQpO'#EgO&=PQpO'#GeO&=UQ`O7+(zO&=ZQ`O7+(zOOQ[7+(z7+(zO!&zQMhO7+(zO%[QlO7+(zO&=cQ`O7+(zOOQ[7+(|7+(|O9uQ!0LrO7+(|O$%dQ`O7+(|O9`Q`O7+(|O!CUQpO7+(|O&=nQ`O,5?kOOQO-E<}-E<}OOQO'#H^'#H^O&=yQ`O1G6iO9uQ!0LrO<<GqOOQ[<<Gq<<GqO@zQ`O<<GqO&>RQ`O7+,WO&>WQ`O7+,XO%[QlO7+,WO%[QlO7+,XOOQ[7+)V7+)VO&>]Q`O7+)VO&>bQlO7+)VO&>iQ`O7+)VOOQ[<<Ly<<LyOOQ[<<L{<<L{OOQ[-E=Q-E=QOOQ[1G3z1G3zO&>nQ`O,5>aOOQ[,5>c,5>cO&>sQ`O1G4QO9eQ`O7+&fO!)[QlO7+&fOOQO7+%_7+%_O&>xQ?MtO1G6ZO?YQ`O7+%_OOQ!0Lf<<Ia<<IaOOQ!0Lf<<Iz<<IzO?YQ`O<<IzOOQO<<Is<<IsO$AlQ!0MxO<<IsO%[QlO<<IsOOQO<<Id<<IdO!ByQ!0LrO<<IdO&?SQ!0LrO<<IsO&?_Q!0MxO<= ^O&?oQ`O<= ]OOQO7+*_7+*_O9eQ`O7+*_OOQ[ANAkANAkO&?wQ!fOANAkO!&zQMhOANAkO#(ZQ`OANAkO4UQ!fOANAkO&@OQ`OANAkO%[QlOANAkO&@WQ!0MzO7+'zO&BiQ!0MzO,5?aO&DtQ!0MzO,5?cO&GPQ!0MzO7+'|O&IbQ!fO1G4lO&IlQ?MtO7+&aO&KpQ?MvO,5=XO&MwQ?MvO,5=ZO&NXQ?MvO,5=XO&NiQ?MvO,5=ZO&NyQ?MvO,59uO'#PQ?MvO,5<kO'%SQ?MvO,5<mO''hQ?MvO,5<{O')^Q?MtO7+'kO')kQ?MtO7+'mO')xQ`O,5<]OOQO7+'`7+'`OOQ!0Lh7+*d7+*dO')}QMjO<<K}OOQO1G4w1G4wO'*UQ`O1G4wO'*aQ`O1G4wO'*oQ`O7++|O'*oQ`O7++|O!&zQMhO1G4yO'*wQ!dO1G4yO'+RQ`O7++}O'+ZQ`O7+(VO'+fQ!dO7+(VOOQ!0Lb7+(T7+(TOOQ!0Lb7+(U7+(UO!CUQpO7+(TOCwQ`O7+(TO'+pQ`O7+(VO!&zQMhO7+(VO$+YQ`O7+(UO'+uQ`O7+(VOCwQ`O7+(UO'+}QMjO<<NwO!,TQMhO<<NwOOQ!0Lh7+$}7+$}O',XQ!dO,5?fOOQO-E<x-E<xO',cQ!0MvO7+(YO!&zQMhO7+(YOOQ[AN=gAN=gO9kQ`O1G5WOOQO1G5W1G5WO',sQ`O1G5WO',xQ`O7+,VO',xQ`O7+,VO9uQ!0LrOANBWO@zQ`OANBWOOQ[ANBWANBWO'-QQ`OANBWOOQ[ANAsANAsOOQ[ANAtANAtO'-VQ`O,5?hOOQO-E<z-E<zO'-bQ?MtO1G6hOOQO,5?j,5?jOOQO-E<|-E<|OOQ[1G3a1G3aO'-lQ`O,5=POOQ[<<Lf<<LfO!&zQMhO<<LfO&=UQ`O<<LfO'-qQ`O<<LfO%[QlO<<LfOOQ[<<Lh<<LhO9uQ!0LrO<<LhO$%dQ`O<<LhO9`Q`O<<LhO'-yQpO1G5VO'.UQ`O7+,TOOQ[AN=]AN=]O9uQ!0LrOAN=]OOQ[<= r<= rOOQ[<= s<= sO'.^Q`O<= rO'.cQ`O<= sOOQ[<<Lq<<LqO'.hQ`O<<LqO'.mQlO<<LqOOQ[1G3{1G3{O?YQ`O7+)lO'.tQ`O<<JQO'/PQ?MtO<<JQOOQO<<Hy<<HyOOQ!0LfAN?fAN?fOOQOAN?_AN?_O$AlQ!0MxOAN?_OOQOAN?OAN?OO%[QlOAN?_OOQO<<My<<MyOOQ[G27VG27VO!&zQMhOG27VO#(ZQ`OG27VO'/ZQ!fOG27VO4UQ!fOG27VO'/bQ`OG27VO'/jQ?MtO<<JfO'/wQ?MvO1G2`O'1mQ?MvO,5?aO'3pQ?MvO,5?cO'5sQ?MvO1G2sO'7vQ?MvO1G2uO'9yQ?MtO<<KXO':WQ?MtO<<I{OOQO1G1w1G1wO!,TQMhOANAiOOQO7+*c7+*cO':eQ`O7+*cO':pQ`O<= hO':xQ!dO7+*eOOQ!0Lb<<Kq<<KqO$+YQ`O<<KqOCwQ`O<<KqO';SQ`O<<KqO!&zQMhO<<KqOOQ!0Lb<<Ko<<KoO!CUQpO<<KoO';_Q!dO<<KqOOQ!0Lb<<Kp<<KpO';iQ`O<<KqO!&zQMhO<<KqO$+YQ`O<<KpO';nQMjOANDcO';xQ!0MvO<<KtOOQO7+*r7+*rO9kQ`O7+*rO'<YQ`O<= qOOQ[G27rG27rO9uQ!0LrOG27rO@zQ`OG27rO!)[QlO1G5SO'<bQ`O7+,SO'<jQ`O1G2kO&=UQ`OANBQOOQ[ANBQANBQO!&zQMhOANBQO'<oQ`OANBQOOQ[ANBSANBSO9uQ!0LrOANBSO$%dQ`OANBSOOQO'#H_'#H_OOQO7+*q7+*qOOQ[G22wG22wOOQ[ANE^ANE^OOQ[ANE_ANE_OOQ[ANB]ANB]O'<wQ`OANB]OOQ[<<MW<<MWO!)[QlOAN?lOOQOG24yG24yO$AlQ!0MxOG24yO#(ZQ`OLD,qOOQ[LD,qLD,qO!&zQMhOLD,qO'<|Q!fOLD,qO'=TQ?MvO7+'zO'>yQ?MvO,5?aO'@|Q?MvO,5?cO'CPQ?MvO7+'|O'DuQMjOG27TOOQO<<M}<<M}OOQ!0LbANA]ANA]O$+YQ`OANA]OCwQ`OANA]O'EVQ!dOANA]OOQ!0LbANAZANAZO'E^Q`OANA]O!&zQMhOANA]O'EiQ!dOANA]OOQ!0LbANA[ANA[OOQO<<N^<<N^OOQ[LD-^LD-^O9uQ!0LrOLD-^O'EsQ?MtO7+*nOOQO'#Gf'#GfOOQ[G27lG27lO&=UQ`OG27lO!&zQMhOG27lOOQ[G27nG27nO9uQ!0LrOG27nOOQ[G27wG27wO'E}Q?MtOG25WOOQOLD*eLD*eOOQ[!$(!]!$(!]O#(ZQ`O!$(!]O!&zQMhO!$(!]O'FXQ!0MzOG27TOOQ!0LbG26wG26wO$+YQ`OG26wO'HjQ`OG26wOCwQ`OG26wO'HuQ!dOG26wO!&zQMhOG26wOOQ[!$(!x!$(!xOOQ[LD-WLD-WO&=UQ`OLD-WOOQ[LD-YLD-YOOQ[!)9Ew!)9EwO#(ZQ`O!)9EwOOQ!0LbLD,cLD,cO$+YQ`OLD,cOCwQ`OLD,cO'H|Q`OLD,cO'IXQ!dOLD,cOOQ[!$(!r!$(!rOOQ[!.K;c!.K;cO'I`Q?MvOG27TOOQ!0Lb!$( }!$( }O$+YQ`O!$( }OCwQ`O!$( }O'KUQ`O!$( }OOQ!0Lb!)9Ei!)9EiO$+YQ`O!)9EiOCwQ`O!)9EiOOQ!0Lb!.K;T!.K;TO$+YQ`O!.K;TOOQ!0Lb!4/0o!4/0oO!)[QlO'#DzO1PQ`O'#EXO'KaQ!fO'#JrO'KhQ!L^O'#DvO'KoQlO'#EOO'KvQ!fO'#CiO'N^Q!fO'#CiO!)[QlO'#EQO'NnQlO,5;ZO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO'#IpO(!qQ`O,5<iO!)[QlO,5;eO(!yQMhO,5;eO($dQMhO,5;eO!)[QlO,5;wO!&zQMhO'#GmO(!yQMhO'#GmO!&zQMhO'#GoO(!yQMhO'#GoO1SQ`O'#DZO1SQ`O'#DZO!&zQMhO'#GPO(!yQMhO'#GPO!&zQMhO'#GRO(!yQMhO'#GRO!&zQMhO'#GaO(!yQMhO'#GaO!)[QlO,5:jO($kQpO'#D_O($uQpO'#JvO!)[QlO,5@oO'NnQlO1G0uO(%PQ?MtO'#CiO!)[QlO1G2PO!&zQMhO'#IuO(!yQMhO'#IuO!&zQMhO'#IwO(!yQMhO'#IwO(%ZQ!dO'#CrO!&zQMhO,5<tO(!yQMhO,5<tO'NnQlO1G2RO!)[QlO7+&zO!&zQMhO1G2`O(!yQMhO1G2`O!&zQMhO'#IuO(!yQMhO'#IuO!&zQMhO'#IwO(!yQMhO'#IwO!&zQMhO1G2bO(!yQMhO1G2bO'NnQlO7+'mO'NnQlO7+&aO!&zQMhOANAiO(!yQMhOANAiO(%nQ`O'#EoO(%sQ`O'#EoO(%{Q`O'#F]O(&QQ`O'#EyO(&VQ`O'#KTO(&bQ`O'#KRO(&mQ`O,5;ZO(&rQMjO,5<eO(&yQ`O'#GYO('OQ`O'#GYO('TQ`O,5<eO(']Q`O,5<gO('eQ`O,5;ZO('mQ?MtO1G1`O('tQ`O,5<tO('yQ`O,5<tO((OQ`O,5<vO((TQ`O,5<vO((YQ`O1G2RO((_Q`O1G0uO((dQMjO<<K}O((kQMjO<<K}O((rQMhO'#F|O9`Q`O'#F{OAuQ`O'#EnO!)[QlO,5;tO!3oQ`O'#GYO!3oQ`O'#GYO!3oQ`O'#G[O!3oQ`O'#G[O!,TQMhO7+(cO!,TQMhO7+(cO%.zQ!dO1G2wO%.zQ!dO1G2wO!&zQMhO,5=]O!&zQMhO,5=]",
        stateData: "()x~O'|OS'}OSTOS(ORQ~OPYOQYOSfOY!VOaqOdzOeyOl!POpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_XO!iuO!lZO!oYO!pYO!qYO!svO!uwO!xxO!|]O$W|O$niO%h}O%j!QO%l!OO%m!OO%n!OO%q!RO%s!SO%v!TO%w!TO%y!UO&W!WO&^!XO&`!YO&b!ZO&d![O&g!]O&m!^O&s!_O&u!`O&w!aO&y!bO&{!cO(TSO(VTO(YUO(aVO(o[O~OWtO~P`OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(T!dO(VTO(YUO(aVO(o[O~Oa!wOs!nO!S!oO!b!yO!c!vO!d!vO!|<VO#T!pO#U!pO#V!xO#W!pO#X!pO#[!zO#]!zO(U!lO(VTO(YUO(e!mO(o!sO~O(O!{O~OP]XR]X[]Xa]Xj]Xr]X!Q]X!S]X!]]X!l]X!p]X#R]X#S]X#`]X#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X'z]X(a]X(r]X(y]X(z]X~O!g%RX~P(qO_!}O(V#PO(W!}O(X#PO~O_#QO(X#PO(Y#PO(Z#QO~Ox#SO!U#TO(b#TO(c#VO~OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(T<ZO(VTO(YUO(aVO(o[O~O![#ZO!]#WO!Y(hP!Y(vP~P+}O!^#cO~P`OPYOQYOSfOd!jOe!iOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(VTO(YUO(aVO(o[O~Op#mO![#iO!|]O#i#lO#j#iO(T<[O!k(sP~P.iO!l#oO(T#nO~O!x#sO!|]O%h#tO~O#k#uO~O!g#vO#k#uO~OP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!]$_O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO#z$WO#{$XO(aVO(r$YO(y#|O(z#}O~Oa(fX'z(fX'w(fX!k(fX!Y(fX!_(fX%i(fX!g(fX~P1qO#S$dO#`$eO$Q$eOP(gXR(gX[(gXj(gXr(gX!Q(gX!S(gX!](gX!l(gX!p(gX#R(gX#n(gX#o(gX#p(gX#q(gX#r(gX#s(gX#t(gX#u(gX#v(gX#x(gX#z(gX#{(gX(a(gX(r(gX(y(gX(z(gX!_(gX%i(gX~Oa(gX'z(gX'w(gX!Y(gX!k(gXv(gX!g(gX~P4UO#`$eO~O$]$hO$_$gO$f$mO~OSfO!_$nO$i$oO$k$qO~Oh%VOj%dOk%dOp%WOr%XOs$tOt$tOz%YO|%ZO!O%]O!S${O!_$|O!i%bO!l$xO#j%cO$W%`O$t%^O$v%_O$y%aO(T$sO(VTO(YUO(a$uO(y$}O(z%POg(^P~Ol%[O~P7eO!l%eO~O!S%hO!_%iO(T%gO~O!g%mO~Oa%nO'z%nO~O!Q%rO~P%[O(U!lO~P%[O%n%vO~P%[Oh%VO!l%eO(T%gO(U!lO~Oe%}O!l%eO(T%gO~Oj$RO~O!_&PO(T%gO(U!lO(VTO(YUO`)WP~O!Q&SO!l&RO%j&VO&T&WO~P;SO!x#sO~O%s&YO!S)SX!_)SX(T)SX~O(T&ZO~Ol!PO!u&`O%j!QO%l!OO%m!OO%n!OO%q!RO%s!SO%v!TO%w!TO~Od&eOe&dO!x&bO%h&cO%{&aO~P<bOd&hOeyOl!PO!_&gO!u&`O!xxO!|]O%h}O%l!OO%m!OO%n!OO%q!RO%s!SO%v!TO%w!TO%y!UO~Ob&kO#`&nO%j&iO(U!lO~P=gO!l&oO!u&sO~O!l#oO~O!_XO~Oa%nO'x&{O'z%nO~Oa%nO'x'OO'z%nO~Oa%nO'x'QO'z%nO~O'w]X!Y]Xv]X!k]X&[]X!_]X%i]X!g]X~P(qO!b'_O!c'WO!d'WO(U!lO(VTO(YUO~Os'UO!S'TO!['XO(e'SO!^(iP!^(xP~P@nOn'bO!_'`O(T%gO~Oe'gO!l%eO(T%gO~O!Q&SO!l&RO~Os!nO!S!oO!|<VO#T!pO#U!pO#W!pO#X!pO(U!lO(VTO(YUO(e!mO(o!sO~O!b'mO!c'lO!d'lO#V!pO#['nO#]'nO~PBYOa%nOh%VO!g#vO!l%eO'z%nO(r'pO~O!p'tO#`'rO~PChOs!nO!S!oO(VTO(YUO(e!mO(o!sO~O!_XOs(mX!S(mX!b(mX!c(mX!d(mX!|(mX#T(mX#U(mX#V(mX#W(mX#X(mX#[(mX#](mX(U(mX(V(mX(Y(mX(e(mX(o(mX~O!c'lO!d'lO(U!lO~PDWO(P'xO(Q'xO(R'zO~O_!}O(V'|O(W!}O(X'|O~O_#QO(X'|O(Y'|O(Z#QO~Ov(OO~P%[Ox#SO!U#TO(b#TO(c(RO~O![(TO!Y'WX!Y'^X!]'WX!]'^X~P+}O!](VO!Y(hX~OP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!](VO!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO#z$WO#{$XO(aVO(r$YO(y#|O(z#}O~O!Y(hX~PHRO!Y([O~O!Y(uX!](uX!g(uX!k(uX(r(uX~O#`(uX#k#dX!^(uX~PJUO#`(]O!Y(wX!](wX~O!](^O!Y(vX~O!Y(aO~O#`$eO~PJUO!^(bO~P`OR#zO!Q#yO!S#{O!l#xO(aVOP!na[!naj!nar!na!]!na!p!na#R!na#n!na#o!na#p!na#q!na#r!na#s!na#t!na#u!na#v!na#x!na#z!na#{!na(r!na(y!na(z!na~Oa!na'z!na'w!na!Y!na!k!nav!na!_!na%i!na!g!na~PKlO!k(cO~O!g#vO#`(dO(r'pO!](tXa(tX'z(tX~O!k(tX~PNXO!S%hO!_%iO!|]O#i(iO#j(hO(T%gO~O!](jO!k(sX~O!k(lO~O!S%hO!_%iO#j(hO(T%gO~OP(gXR(gX[(gXj(gXr(gX!Q(gX!S(gX!](gX!l(gX!p(gX#R(gX#n(gX#o(gX#p(gX#q(gX#r(gX#s(gX#t(gX#u(gX#v(gX#x(gX#z(gX#{(gX(a(gX(r(gX(y(gX(z(gX~O!g#vO!k(gX~P! uOR(nO!Q(mO!l#xO#S$dO!|!{a!S!{a~O!x!{a%h!{a!_!{a#i!{a#j!{a(T!{a~P!#vO!x(rO~OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_XO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(T!dO(VTO(YUO(aVO(o[O~Oh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O<sO!S${O!_$|O!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(T(vO(VTO(YUO(a$uO(y$}O(z%PO~O#k(xO~O![(zO!k(kP~P%[O(e(|O(o[O~O!S)OO!l#xO(e(|O(o[O~OP<UOQ<UOSfOd>ROe!iOpkOr<UOskOtkOzkO|<UO!O<UO!SWO!WkO!XkO!_!eO!i<XO!lZO!o<UO!p<UO!q<UO!s<YO!u<]O!x!hO$W!kO$n>PO(T)]O(VTO(YUO(aVO(o[O~O!]$_Oa$qa'z$qa'w$qa!k$qa!Y$qa!_$qa%i$qa!g$qa~Ol)dO~P!&zOh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O%]O!S${O!_$|O!i%bO!l$xO#j%cO$W%`O$t%^O$v%_O$y%aO(T(vO(VTO(YUO(a$uO(y$}O(z%PO~Og(pP~P!,TO!Q)iO!g)hO!_$^X$Z$^X$]$^X$_$^X$f$^X~O!g)hO!_({X$Z({X$]({X$_({X$f({X~O!Q)iO~P!.^O!Q)iO!_({X$Z({X$]({X$_({X$f({X~O!_)kO$Z)oO$])jO$_)jO$f)pO~O![)sO~P!)[O$]$hO$_$gO$f)wO~On$zX!Q$zX#S$zX'y$zX(y$zX(z$zX~OgmXg$zXnmX!]mX#`mX~P!0SOx)yO(b)zO(c)|O~On*VO!Q*OO'y*PO(y$}O(z%PO~Og)}O~P!1WOg*WO~Oh%VOr%XOs$tOt$tOz%YO|%ZO!O<sO!S*YO!_*ZO!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(VTO(YUO(a$uO(y$}O(z%PO~Op*`O![*^O(T*XO!k)OP~P!1uO#k*aO~O!l*bO~Oh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O<sO!S${O!_$|O!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(T*dO(VTO(YUO(a$uO(y$}O(z%PO~O![*gO!Y)PP~P!3tOr*sOs!nO!S*iO!b*qO!c*kO!d*kO!l*bO#[*rO%`*mO(U!lO(VTO(YUO(e!mO~O!^*pO~P!5iO#S$dOn(`X!Q(`X'y(`X(y(`X(z(`X!](`X#`(`X~Og(`X$O(`X~P!6kOn*xO#`*wOg(_X!](_X~O!]*yOg(^X~Oj%dOk%dOl%dO(T&ZOg(^P~Os*|O~Og)}O(T&ZO~O!l+SO~O(T(vO~Op+WO!S%hO![#iO!_%iO!|]O#i#lO#j#iO(T%gO!k(sP~O!g#vO#k+XO~O!S%hO![+ZO!](^O!_%iO(T%gO!Y(vP~Os'[O!S+]O![+[O(VTO(YUO(e(|O~O!^(xP~P!9|O!]+^Oa)TX'z)TX~OP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO#z$WO#{$XO(aVO(r$YO(y#|O(z#}O~Oa!ja!]!ja'z!ja'w!ja!Y!ja!k!jav!ja!_!ja%i!ja!g!ja~P!:tOR#zO!Q#yO!S#{O!l#xO(aVOP!ra[!raj!rar!ra!]!ra!p!ra#R!ra#n!ra#o!ra#p!ra#q!ra#r!ra#s!ra#t!ra#u!ra#v!ra#x!ra#z!ra#{!ra(r!ra(y!ra(z!ra~Oa!ra'z!ra'w!ra!Y!ra!k!rav!ra!_!ra%i!ra!g!ra~P!=[OR#zO!Q#yO!S#{O!l#xO(aVOP!ta[!taj!tar!ta!]!ta!p!ta#R!ta#n!ta#o!ta#p!ta#q!ta#r!ta#s!ta#t!ta#u!ta#v!ta#x!ta#z!ta#{!ta(r!ta(y!ta(z!ta~Oa!ta'z!ta'w!ta!Y!ta!k!tav!ta!_!ta%i!ta!g!ta~P!?rOh%VOn+gO!_'`O%i+fO~O!g+iOa(]X!_(]X'z(]X!](]X~Oa%nO!_XO'z%nO~Oh%VO!l%eO~Oh%VO!l%eO(T%gO~O!g#vO#k(xO~Ob+tO%j+uO(T+qO(VTO(YUO!^)XP~O!]+vO`)WX~O[+zO~O`+{O~O!_&PO(T%gO(U!lO`)WP~O%j,OO~P;SOh%VO#`,SO~Oh%VOn,VO!_$|O~O!_,XO~O!Q,ZO!_XO~O%n%vO~O!x,`O~Oe,eO~Ob,fO(T#nO(VTO(YUO!^)VP~Oe%}O~O%j!QO(T&ZO~P=gO[,kO`,jO~OPYOQYOSfOdzOeyOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!iuO!lZO!oYO!pYO!qYO!svO!xxO!|]O$niO%h}O(VTO(YUO(aVO(o[O~O!_!eO!u!gO$W!kO(T!dO~P!FyO`,jOa%nO'z%nO~OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!x!hO$W!kO$niO(T!dO(VTO(YUO(aVO(o[O~Oa,pOl!OO!uwO%l!OO%m!OO%n!OO~P!IcO!l&oO~O&^,vO~O!_,xO~O&o,zO&q,{OP&laQ&laS&laY&laa&lad&lae&lal&lap&lar&las&lat&laz&la|&la!O&la!S&la!W&la!X&la!_&la!i&la!l&la!o&la!p&la!q&la!s&la!u&la!x&la!|&la$W&la$n&la%h&la%j&la%l&la%m&la%n&la%q&la%s&la%v&la%w&la%y&la&W&la&^&la&`&la&b&la&d&la&g&la&m&la&s&la&u&la&w&la&y&la&{&la'w&la(T&la(V&la(Y&la(a&la(o&la!^&la&e&lab&la&j&la~O(T-QO~Oh!eX!]!RX!^!RX!g!RX!g!eX!l!eX#`!RX~O!]!eX!^!eX~P#!iO!g-VO#`-UOh(jX!]#hX!^#hX!g(jX!l(jX~O!](jX!^(jX~P##[Oh%VO!g-XO!l%eO!]!aX!^!aX~Os!nO!S!oO(VTO(YUO(e!mO~OP<UOQ<UOSfOd>ROe!iOpkOr<UOskOtkOzkO|<UO!O<UO!SWO!WkO!XkO!_!eO!i<XO!lZO!o<UO!p<UO!q<UO!s<YO!u<]O!x!hO$W!kO$n>PO(VTO(YUO(aVO(o[O~O(T=QO~P#$qO!]-]O!^(iX~O!^-_O~O!g-VO#`-UO!]#hX!^#hX~O!]-`O!^(xX~O!^-bO~O!c-cO!d-cO(U!lO~P#$`O!^-fO~P'_On-iO!_'`O~O!Y-nO~Os!{a!b!{a!c!{a!d!{a#T!{a#U!{a#V!{a#W!{a#X!{a#[!{a#]!{a(U!{a(V!{a(Y!{a(e!{a(o!{a~P!#vO!p-sO#`-qO~PChO!c-uO!d-uO(U!lO~PDWOa%nO#`-qO'z%nO~Oa%nO!g#vO#`-qO'z%nO~Oa%nO!g#vO!p-sO#`-qO'z%nO(r'pO~O(P'xO(Q'xO(R-zO~Ov-{O~O!Y'Wa!]'Wa~P!:tO![.PO!Y'WX!]'WX~P%[O!](VO!Y(ha~O!Y(ha~PHRO!](^O!Y(va~O!S%hO![.TO!_%iO(T%gO!Y'^X!]'^X~O#`.VO!](ta!k(taa(ta'z(ta~O!g#vO~P#,wO!](jO!k(sa~O!S%hO!_%iO#j.ZO(T%gO~Op.`O!S%hO![.]O!_%iO!|]O#i._O#j.]O(T%gO!]'aX!k'aX~OR.dO!l#xO~Oh%VOn.gO!_'`O%i.fO~Oa#ci!]#ci'z#ci'w#ci!Y#ci!k#civ#ci!_#ci%i#ci!g#ci~P!:tOn>]O!Q*OO'y*PO(y$}O(z%PO~O#k#_aa#_a#`#_a'z#_a!]#_a!k#_a!_#_a!Y#_a~P#/sO#k(`XP(`XR(`X[(`Xa(`Xj(`Xr(`X!S(`X!l(`X!p(`X#R(`X#n(`X#o(`X#p(`X#q(`X#r(`X#s(`X#t(`X#u(`X#v(`X#x(`X#z(`X#{(`X'z(`X(a(`X(r(`X!k(`X!Y(`X'w(`Xv(`X!_(`X%i(`X!g(`X~P!6kO!].tO!k(kX~P!:tO!k.wO~O!Y.yO~OP$[OR#zO!Q#yO!S#{O!l#xO!p$[O(aVO[#mia#mij#mir#mi!]#mi#R#mi#o#mi#p#mi#q#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi'z#mi(r#mi(y#mi(z#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#n#mi~P#3cO#n$OO~P#3cOP$[OR#zOr$aO!Q#yO!S#{O!l#xO!p$[O#n$OO#o$PO#p$PO#q$PO(aVO[#mia#mij#mi!]#mi#R#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi'z#mi(r#mi(y#mi(z#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#r#mi~P#6QO#r$QO~P#6QOP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO(aVOa#mi!]#mi#x#mi#z#mi#{#mi'z#mi(r#mi(y#mi(z#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#v#mi~P#8oOP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO(aVO(z#}Oa#mi!]#mi#z#mi#{#mi'z#mi(r#mi(y#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#x$UO~P#;VO#x#mi~P#;VO#v$SO~P#8oOP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO(aVO(y#|O(z#}Oa#mi!]#mi#{#mi'z#mi(r#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#z#mi~P#={O#z$WO~P#={OP]XR]X[]Xj]Xr]X!Q]X!S]X!l]X!p]X#R]X#S]X#`]X#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X(a]X(r]X(y]X(z]X!]]X!^]X~O$O]X~P#@jOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO#v<cO#x<eO#z<gO#{<hO(aVO(r$YO(y#|O(z#}O~O$O.{O~P#BwO#S$dO#`<nO$Q<nO$O(gX!^(gX~P! uOa'da!]'da'z'da'w'da!k'da!Y'dav'da!_'da%i'da!g'da~P!:tO[#mia#mij#mir#mi!]#mi#R#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi'z#mi(r#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~OP$[OR#zO!Q#yO!S#{O!l#xO!p$[O#n$OO#o$PO#p$PO#q$PO(aVO(y#mi(z#mi~P#EyOn>]O!Q*OO'y*PO(y$}O(z%POP#miR#mi!S#mi!l#mi!p#mi#n#mi#o#mi#p#mi#q#mi(a#mi~P#EyO!]/POg(pX~P!1WOg/RO~Oa$Pi!]$Pi'z$Pi'w$Pi!Y$Pi!k$Piv$Pi!_$Pi%i$Pi!g$Pi~P!:tO$]/SO$_/SO~O$]/TO$_/TO~O!g)hO#`/UO!_$cX$Z$cX$]$cX$_$cX$f$cX~O![/VO~O!_)kO$Z/XO$])jO$_)jO$f/YO~O!]<iO!^(fX~P#BwO!^/ZO~O!g)hO$f({X~O$f/]O~Ov/^O~P!&zOx)yO(b)zO(c/aO~O!S/dO~O(y$}On%aa!Q%aa'y%aa(z%aa!]%aa#`%aa~Og%aa$O%aa~P#L{O(z%POn%ca!Q%ca'y%ca(y%ca!]%ca#`%ca~Og%ca$O%ca~P#MnO!]fX!gfX!kfX!k$zX(rfX~P!0SOp%WO![/mO!](^O(T/lO!Y(vP!Y)PP~P!1uOr*sO!b*qO!c*kO!d*kO!l*bO#[*rO%`*mO(U!lO(VTO(YUO~Os<}O!S/nO![+[O!^*pO(e<|O!^(xP~P$ [O!k/oO~P#/sO!]/pO!g#vO(r'pO!k)OX~O!k/uO~OnoX!QoX'yoX(yoX(zoX~O!g#vO!koX~P$#OOp/wO!S%hO![*^O!_%iO(T%gO!k)OP~O#k/xO~O!Y$zX!]$zX!g%RX~P!0SO!]/yO!Y)PX~P#/sO!g/{O~O!Y/}O~OpkO(T0OO~P.iOh%VOr0TO!g#vO!l%eO(r'pO~O!g+iO~Oa%nO!]0XO'z%nO~O!^0ZO~P!5iO!c0[O!d0[O(U!lO~P#$`Os!nO!S0]O(VTO(YUO(e!mO~O#[0_O~Og%aa!]%aa#`%aa$O%aa~P!1WOg%ca!]%ca#`%ca$O%ca~P!1WOj%dOk%dOl%dO(T&ZOg'mX!]'mX~O!]*yOg(^a~Og0hO~On0jO#`0iOg(_a!](_a~OR0kO!Q0kO!S0lO#S$dOn}a'y}a(y}a(z}a!]}a#`}a~Og}a$O}a~P$(cO!Q*OO'y*POn$sa(y$sa(z$sa!]$sa#`$sa~Og$sa$O$sa~P$)_O!Q*OO'y*POn$ua(y$ua(z$ua!]$ua#`$ua~Og$ua$O$ua~P$*QO#k0oO~Og%Ta!]%Ta#`%Ta$O%Ta~P!1WO!g#vO~O#k0rO~O!]+^Oa)Ta'z)Ta~OR#zO!Q#yO!S#{O!l#xO(aVOP!ri[!rij!rir!ri!]!ri!p!ri#R!ri#n!ri#o!ri#p!ri#q!ri#r!ri#s!ri#t!ri#u!ri#v!ri#x!ri#z!ri#{!ri(r!ri(y!ri(z!ri~Oa!ri'z!ri'w!ri!Y!ri!k!riv!ri!_!ri%i!ri!g!ri~P$+oOh%VOr%XOs$tOt$tOz%YO|%ZO!O<sO!S${O!_$|O!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(VTO(YUO(a$uO(y$}O(z%PO~Op0{O%]0|O(T0zO~P$.VO!g+iOa(]a!_(]a'z(]a!](]a~O#k1SO~O[]X!]fX!^fX~O!]1TO!^)XX~O!^1VO~O[1WO~Ob1YO(T+qO(VTO(YUO~O!_&PO(T%gO`'uX!]'uX~O!]+vO`)Wa~O!k1]O~P!:tO[1`O~O`1aO~O#`1fO~On1iO!_$|O~O(e(|O!^)UP~Oh%VOn1rO!_1oO%i1qO~O[1|O!]1zO!^)VX~O!^1}O~O`2POa%nO'z%nO~O(T#nO(VTO(YUO~O#S$dO#`$eO$Q$eOP(gXR(gX[(gXr(gX!Q(gX!S(gX!](gX!l(gX!p(gX#R(gX#n(gX#o(gX#p(gX#q(gX#r(gX#s(gX#t(gX#u(gX#v(gX#x(gX#z(gX#{(gX(a(gX(r(gX(y(gX(z(gX~Oj2SO&[2TOa(gX~P$3pOj2SO#`$eO&[2TO~Oa2VO~P%[Oa2XO~O&e2[OP&ciQ&ciS&ciY&cia&cid&cie&cil&cip&cir&cis&cit&ciz&ci|&ci!O&ci!S&ci!W&ci!X&ci!_&ci!i&ci!l&ci!o&ci!p&ci!q&ci!s&ci!u&ci!x&ci!|&ci$W&ci$n&ci%h&ci%j&ci%l&ci%m&ci%n&ci%q&ci%s&ci%v&ci%w&ci%y&ci&W&ci&^&ci&`&ci&b&ci&d&ci&g&ci&m&ci&s&ci&u&ci&w&ci&y&ci&{&ci'w&ci(T&ci(V&ci(Y&ci(a&ci(o&ci!^&cib&ci&j&ci~Ob2bO!^2`O&j2aO~P`O!_XO!l2dO~O&q,{OP&liQ&liS&liY&lia&lid&lie&lil&lip&lir&lis&lit&liz&li|&li!O&li!S&li!W&li!X&li!_&li!i&li!l&li!o&li!p&li!q&li!s&li!u&li!x&li!|&li$W&li$n&li%h&li%j&li%l&li%m&li%n&li%q&li%s&li%v&li%w&li%y&li&W&li&^&li&`&li&b&li&d&li&g&li&m&li&s&li&u&li&w&li&y&li&{&li'w&li(T&li(V&li(Y&li(a&li(o&li!^&li&e&lib&li&j&li~O!Y2jO~O!]!aa!^!aa~P#BwOs!nO!S!oO![2pO(e!mO!]'XX!^'XX~P@nO!]-]O!^(ia~O!]'_X!^'_X~P!9|O!]-`O!^(xa~O!^2wO~P'_Oa%nO#`3QO'z%nO~Oa%nO!g#vO#`3QO'z%nO~Oa%nO!g#vO!p3UO#`3QO'z%nO(r'pO~Oa%nO'z%nO~P!:tO!]$_Ov$qa~O!Y'Wi!]'Wi~P!:tO!](VO!Y(hi~O!](^O!Y(vi~O!Y(wi!](wi~P!:tO!](ti!k(tia(ti'z(ti~P!:tO#`3WO!](ti!k(tia(ti'z(ti~O!](jO!k(si~O!S%hO!_%iO!|]O#i3]O#j3[O(T%gO~O!S%hO!_%iO#j3[O(T%gO~On3dO!_'`O%i3cO~Oh%VOn3dO!_'`O%i3cO~O#k%aaP%aaR%aa[%aaa%aaj%aar%aa!S%aa!l%aa!p%aa#R%aa#n%aa#o%aa#p%aa#q%aa#r%aa#s%aa#t%aa#u%aa#v%aa#x%aa#z%aa#{%aa'z%aa(a%aa(r%aa!k%aa!Y%aa'w%aav%aa!_%aa%i%aa!g%aa~P#L{O#k%caP%caR%ca[%caa%caj%car%ca!S%ca!l%ca!p%ca#R%ca#n%ca#o%ca#p%ca#q%ca#r%ca#s%ca#t%ca#u%ca#v%ca#x%ca#z%ca#{%ca'z%ca(a%ca(r%ca!k%ca!Y%ca'w%cav%ca!_%ca%i%ca!g%ca~P#MnO#k%aaP%aaR%aa[%aaa%aaj%aar%aa!S%aa!]%aa!l%aa!p%aa#R%aa#n%aa#o%aa#p%aa#q%aa#r%aa#s%aa#t%aa#u%aa#v%aa#x%aa#z%aa#{%aa'z%aa(a%aa(r%aa!k%aa!Y%aa'w%aa#`%aav%aa!_%aa%i%aa!g%aa~P#/sO#k%caP%caR%ca[%caa%caj%car%ca!S%ca!]%ca!l%ca!p%ca#R%ca#n%ca#o%ca#p%ca#q%ca#r%ca#s%ca#t%ca#u%ca#v%ca#x%ca#z%ca#{%ca'z%ca(a%ca(r%ca!k%ca!Y%ca'w%ca#`%cav%ca!_%ca%i%ca!g%ca~P#/sO#k}aP}a[}aa}aj}ar}a!l}a!p}a#R}a#n}a#o}a#p}a#q}a#r}a#s}a#t}a#u}a#v}a#x}a#z}a#{}a'z}a(a}a(r}a!k}a!Y}a'w}av}a!_}a%i}a!g}a~P$(cO#k$saP$saR$sa[$saa$saj$sar$sa!S$sa!l$sa!p$sa#R$sa#n$sa#o$sa#p$sa#q$sa#r$sa#s$sa#t$sa#u$sa#v$sa#x$sa#z$sa#{$sa'z$sa(a$sa(r$sa!k$sa!Y$sa'w$sav$sa!_$sa%i$sa!g$sa~P$)_O#k$uaP$uaR$ua[$uaa$uaj$uar$ua!S$ua!l$ua!p$ua#R$ua#n$ua#o$ua#p$ua#q$ua#r$ua#s$ua#t$ua#u$ua#v$ua#x$ua#z$ua#{$ua'z$ua(a$ua(r$ua!k$ua!Y$ua'w$uav$ua!_$ua%i$ua!g$ua~P$*QO#k%TaP%TaR%Ta[%Taa%Taj%Tar%Ta!S%Ta!]%Ta!l%Ta!p%Ta#R%Ta#n%Ta#o%Ta#p%Ta#q%Ta#r%Ta#s%Ta#t%Ta#u%Ta#v%Ta#x%Ta#z%Ta#{%Ta'z%Ta(a%Ta(r%Ta!k%Ta!Y%Ta'w%Ta#`%Tav%Ta!_%Ta%i%Ta!g%Ta~P#/sOa#cq!]#cq'z#cq'w#cq!Y#cq!k#cqv#cq!_#cq%i#cq!g#cq~P!:tO![3lO!]'YX!k'YX~P%[O!].tO!k(ka~O!].tO!k(ka~P!:tO!Y3oO~O$O!na!^!na~PKlO$O!ja!]!ja!^!ja~P#BwO$O!ra!^!ra~P!=[O$O!ta!^!ta~P!?rOg']X!]']X~P!,TO!]/POg(pa~OSfO!_4TO$d4UO~O!^4YO~Ov4ZO~P#/sOa$mq!]$mq'z$mq'w$mq!Y$mq!k$mqv$mq!_$mq%i$mq!g$mq~P!:tO!Y4]O~P!&zO!S4^O~O!Q*OO'y*PO(z%POn'ia(y'ia!]'ia#`'ia~Og'ia$O'ia~P%-fO!Q*OO'y*POn'ka(y'ka(z'ka!]'ka#`'ka~Og'ka$O'ka~P%.XO(r$YO~P#/sO!YfX!Y$zX!]fX!]$zX!g%RX#`fX~P!0SOp%WO(T=WO~P!1uOp4bO!S%hO![4aO!_%iO(T%gO!]'eX!k'eX~O!]/pO!k)Oa~O!]/pO!g#vO!k)Oa~O!]/pO!g#vO(r'pO!k)Oa~Og$|i!]$|i#`$|i$O$|i~P!1WO![4jO!Y'gX!]'gX~P!3tO!]/yO!Y)Pa~O!]/yO!Y)Pa~P#/sOP]XR]X[]Xj]Xr]X!Q]X!S]X!Y]X!]]X!l]X!p]X#R]X#S]X#`]X#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X(a]X(r]X(y]X(z]X~Oj%YX!g%YX~P%2OOj4oO!g#vO~Oh%VO!g#vO!l%eO~Oh%VOr4tO!l%eO(r'pO~Or4yO!g#vO(r'pO~Os!nO!S4zO(VTO(YUO(e!mO~O(y$}On%ai!Q%ai'y%ai(z%ai!]%ai#`%ai~Og%ai$O%ai~P%5oO(z%POn%ci!Q%ci'y%ci(y%ci!]%ci#`%ci~Og%ci$O%ci~P%6bOg(_i!](_i~P!1WO#`5QOg(_i!](_i~P!1WO!k5VO~Oa$oq!]$oq'z$oq'w$oq!Y$oq!k$oqv$oq!_$oq%i$oq!g$oq~P!:tO!Y5ZO~O!]5[O!_)QX~P#/sOa$zX!_$zX%^]X'z$zX!]$zX~P!0SO%^5_OaoX!_oX'zoX!]oX~P$#OOp5`O(T#nO~O%^5_O~Ob5fO%j5gO(T+qO(VTO(YUO!]'tX!^'tX~O!]1TO!^)Xa~O[5kO~O`5lO~O[5pO~Oa%nO'z%nO~P#/sO!]5uO#`5wO!^)UX~O!^5xO~Or6OOs!nO!S*iO!b!yO!c!vO!d!vO!|<VO#T!pO#U!pO#V!pO#W!pO#X!pO#[5}O#]!zO(U!lO(VTO(YUO(e!mO(o!sO~O!^5|O~P%;eOn6TO!_1oO%i6SO~Oh%VOn6TO!_1oO%i6SO~Ob6[O(T#nO(VTO(YUO!]'sX!^'sX~O!]1zO!^)Va~O(VTO(YUO(e6^O~O`6bO~Oj6eO&[6fO~PNXO!k6gO~P%[Oa6iO~Oa6iO~P%[Ob2bO!^6nO&j2aO~P`O!g6pO~O!g6rOh(ji!](ji!^(ji!g(ji!l(jir(ji(r(ji~O!]#hi!^#hi~P#BwO#`6sO!]#hi!^#hi~O!]!ai!^!ai~P#BwOa%nO#`6|O'z%nO~Oa%nO!g#vO#`6|O'z%nO~O!](tq!k(tqa(tq'z(tq~P!:tO!](jO!k(sq~O!S%hO!_%iO#j7TO(T%gO~O!_'`O%i7WO~On7[O!_'`O%i7WO~O#k'iaP'iaR'ia['iaa'iaj'iar'ia!S'ia!l'ia!p'ia#R'ia#n'ia#o'ia#p'ia#q'ia#r'ia#s'ia#t'ia#u'ia#v'ia#x'ia#z'ia#{'ia'z'ia(a'ia(r'ia!k'ia!Y'ia'w'iav'ia!_'ia%i'ia!g'ia~P%-fO#k'kaP'kaR'ka['kaa'kaj'kar'ka!S'ka!l'ka!p'ka#R'ka#n'ka#o'ka#p'ka#q'ka#r'ka#s'ka#t'ka#u'ka#v'ka#x'ka#z'ka#{'ka'z'ka(a'ka(r'ka!k'ka!Y'ka'w'kav'ka!_'ka%i'ka!g'ka~P%.XO#k$|iP$|iR$|i[$|ia$|ij$|ir$|i!S$|i!]$|i!l$|i!p$|i#R$|i#n$|i#o$|i#p$|i#q$|i#r$|i#s$|i#t$|i#u$|i#v$|i#x$|i#z$|i#{$|i'z$|i(a$|i(r$|i!k$|i!Y$|i'w$|i#`$|iv$|i!_$|i%i$|i!g$|i~P#/sO#k%aiP%aiR%ai[%aia%aij%air%ai!S%ai!l%ai!p%ai#R%ai#n%ai#o%ai#p%ai#q%ai#r%ai#s%ai#t%ai#u%ai#v%ai#x%ai#z%ai#{%ai'z%ai(a%ai(r%ai!k%ai!Y%ai'w%aiv%ai!_%ai%i%ai!g%ai~P%5oO#k%ciP%ciR%ci[%cia%cij%cir%ci!S%ci!l%ci!p%ci#R%ci#n%ci#o%ci#p%ci#q%ci#r%ci#s%ci#t%ci#u%ci#v%ci#x%ci#z%ci#{%ci'z%ci(a%ci(r%ci!k%ci!Y%ci'w%civ%ci!_%ci%i%ci!g%ci~P%6bO!]'Ya!k'Ya~P!:tO!].tO!k(ki~O$O#ci!]#ci!^#ci~P#BwOP$[OR#zO!Q#yO!S#{O!l#xO!p$[O(aVO[#mij#mir#mi#R#mi#o#mi#p#mi#q#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi$O#mi(r#mi(y#mi(z#mi!]#mi!^#mi~O#n#mi~P%NdO#n<_O~P%NdOP$[OR#zOr<kO!Q#yO!S#{O!l#xO!p$[O#n<_O#o<`O#p<`O#q<`O(aVO[#mij#mi#R#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi$O#mi(r#mi(y#mi(z#mi!]#mi!^#mi~O#r#mi~P&!lO#r<aO~P&!lOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO(aVO#x#mi#z#mi#{#mi$O#mi(r#mi(y#mi(z#mi!]#mi!^#mi~O#v#mi~P&$tOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO#v<cO(aVO(z#}O#z#mi#{#mi$O#mi(r#mi(y#mi!]#mi!^#mi~O#x<eO~P&&uO#x#mi~P&&uO#v<cO~P&$tOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO#v<cO#x<eO(aVO(y#|O(z#}O#{#mi$O#mi(r#mi!]#mi!^#mi~O#z#mi~P&)UO#z<gO~P&)UOa#|y!]#|y'z#|y'w#|y!Y#|y!k#|yv#|y!_#|y%i#|y!g#|y~P!:tO[#mij#mir#mi#R#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi$O#mi(r#mi!]#mi!^#mi~OP$[OR#zO!Q#yO!S#{O!l#xO!p$[O#n<_O#o<`O#p<`O#q<`O(aVO(y#mi(z#mi~P&,QOn>^O!Q*OO'y*PO(y$}O(z%POP#miR#mi!S#mi!l#mi!p#mi#n#mi#o#mi#p#mi#q#mi(a#mi~P&,QO#S$dOP(`XR(`X[(`Xj(`Xn(`Xr(`X!Q(`X!S(`X!l(`X!p(`X#R(`X#n(`X#o(`X#p(`X#q(`X#r(`X#s(`X#t(`X#u(`X#v(`X#x(`X#z(`X#{(`X$O(`X'y(`X(a(`X(r(`X(y(`X(z(`X!](`X!^(`X~O$O$Pi!]$Pi!^$Pi~P#BwO$O!ri!^!ri~P$+oOg']a!]']a~P!1WO!^7nO~O!]'da!^'da~P#BwO!Y7oO~P#/sO!g#vO(r'pO!]'ea!k'ea~O!]/pO!k)Oi~O!]/pO!g#vO!k)Oi~Og$|q!]$|q#`$|q$O$|q~P!1WO!Y'ga!]'ga~P#/sO!g7vO~O!]/yO!Y)Pi~P#/sO!]/yO!Y)Pi~O!Y7yO~Oh%VOr8OO!l%eO(r'pO~Oj8QO!g#vO~Or8TO!g#vO(r'pO~O!Q*OO'y*PO(z%POn'ja(y'ja!]'ja#`'ja~Og'ja$O'ja~P&5RO!Q*OO'y*POn'la(y'la(z'la!]'la#`'la~Og'la$O'la~P&5tOg(_q!](_q~P!1WO#`8VOg(_q!](_q~P!1WO!Y8WO~Og%Oq!]%Oq#`%Oq$O%Oq~P!1WOa$oy!]$oy'z$oy'w$oy!Y$oy!k$oyv$oy!_$oy%i$oy!g$oy~P!:tO!g6rO~O!]5[O!_)Qa~O!_'`OP$TaR$Ta[$Taj$Tar$Ta!Q$Ta!S$Ta!]$Ta!l$Ta!p$Ta#R$Ta#n$Ta#o$Ta#p$Ta#q$Ta#r$Ta#s$Ta#t$Ta#u$Ta#v$Ta#x$Ta#z$Ta#{$Ta(a$Ta(r$Ta(y$Ta(z$Ta~O%i7WO~P&8fO%^8[Oa%[i!_%[i'z%[i!]%[i~Oa#cy!]#cy'z#cy'w#cy!Y#cy!k#cyv#cy!_#cy%i#cy!g#cy~P!:tO[8^O~Ob8`O(T+qO(VTO(YUO~O!]1TO!^)Xi~O`8dO~O(e(|O!]'pX!^'pX~O!]5uO!^)Ua~O!^8nO~P%;eO(o!sO~P$&YO#[8oO~O!_1oO~O!_1oO%i8qO~On8tO!_1oO%i8qO~O[8yO!]'sa!^'sa~O!]1zO!^)Vi~O!k8}O~O!k9OO~O!k9RO~O!k9RO~P%[Oa9TO~O!g9UO~O!k9VO~O!](wi!^(wi~P#BwOa%nO#`9_O'z%nO~O!](ty!k(tya(ty'z(ty~P!:tO!](jO!k(sy~O%i9bO~P&8fO!_'`O%i9bO~O#k$|qP$|qR$|q[$|qa$|qj$|qr$|q!S$|q!]$|q!l$|q!p$|q#R$|q#n$|q#o$|q#p$|q#q$|q#r$|q#s$|q#t$|q#u$|q#v$|q#x$|q#z$|q#{$|q'z$|q(a$|q(r$|q!k$|q!Y$|q'w$|q#`$|qv$|q!_$|q%i$|q!g$|q~P#/sO#k'jaP'jaR'ja['jaa'jaj'jar'ja!S'ja!l'ja!p'ja#R'ja#n'ja#o'ja#p'ja#q'ja#r'ja#s'ja#t'ja#u'ja#v'ja#x'ja#z'ja#{'ja'z'ja(a'ja(r'ja!k'ja!Y'ja'w'jav'ja!_'ja%i'ja!g'ja~P&5RO#k'laP'laR'la['laa'laj'lar'la!S'la!l'la!p'la#R'la#n'la#o'la#p'la#q'la#r'la#s'la#t'la#u'la#v'la#x'la#z'la#{'la'z'la(a'la(r'la!k'la!Y'la'w'lav'la!_'la%i'la!g'la~P&5tO#k%OqP%OqR%Oq[%Oqa%Oqj%Oqr%Oq!S%Oq!]%Oq!l%Oq!p%Oq#R%Oq#n%Oq#o%Oq#p%Oq#q%Oq#r%Oq#s%Oq#t%Oq#u%Oq#v%Oq#x%Oq#z%Oq#{%Oq'z%Oq(a%Oq(r%Oq!k%Oq!Y%Oq'w%Oq#`%Oqv%Oq!_%Oq%i%Oq!g%Oq~P#/sO!]'Yi!k'Yi~P!:tO$O#cq!]#cq!^#cq~P#BwO(y$}OP%aaR%aa[%aaj%aar%aa!S%aa!l%aa!p%aa#R%aa#n%aa#o%aa#p%aa#q%aa#r%aa#s%aa#t%aa#u%aa#v%aa#x%aa#z%aa#{%aa$O%aa(a%aa(r%aa!]%aa!^%aa~On%aa!Q%aa'y%aa(z%aa~P&IyO(z%POP%caR%ca[%caj%car%ca!S%ca!l%ca!p%ca#R%ca#n%ca#o%ca#p%ca#q%ca#r%ca#s%ca#t%ca#u%ca#v%ca#x%ca#z%ca#{%ca$O%ca(a%ca(r%ca!]%ca!^%ca~On%ca!Q%ca'y%ca(y%ca~P&LQOn>^O!Q*OO'y*PO(z%PO~P&IyOn>^O!Q*OO'y*PO(y$}O~P&LQOR0kO!Q0kO!S0lO#S$dOP}a[}aj}an}ar}a!l}a!p}a#R}a#n}a#o}a#p}a#q}a#r}a#s}a#t}a#u}a#v}a#x}a#z}a#{}a$O}a'y}a(a}a(r}a(y}a(z}a!]}a!^}a~O!Q*OO'y*POP$saR$sa[$saj$san$sar$sa!S$sa!l$sa!p$sa#R$sa#n$sa#o$sa#p$sa#q$sa#r$sa#s$sa#t$sa#u$sa#v$sa#x$sa#z$sa#{$sa$O$sa(a$sa(r$sa(y$sa(z$sa!]$sa!^$sa~O!Q*OO'y*POP$uaR$ua[$uaj$uan$uar$ua!S$ua!l$ua!p$ua#R$ua#n$ua#o$ua#p$ua#q$ua#r$ua#s$ua#t$ua#u$ua#v$ua#x$ua#z$ua#{$ua$O$ua(a$ua(r$ua(y$ua(z$ua!]$ua!^$ua~On>^O!Q*OO'y*PO(y$}O(z%PO~OP%TaR%Ta[%Taj%Tar%Ta!S%Ta!l%Ta!p%Ta#R%Ta#n%Ta#o%Ta#p%Ta#q%Ta#r%Ta#s%Ta#t%Ta#u%Ta#v%Ta#x%Ta#z%Ta#{%Ta$O%Ta(a%Ta(r%Ta!]%Ta!^%Ta~P''VO$O$mq!]$mq!^$mq~P#BwO$O$oq!]$oq!^$oq~P#BwO!^9oO~O$O9pO~P!1WO!g#vO!]'ei!k'ei~O!g#vO(r'pO!]'ei!k'ei~O!]/pO!k)Oq~O!Y'gi!]'gi~P#/sO!]/yO!Y)Pq~Or9wO!g#vO(r'pO~O[9yO!Y9xO~P#/sO!Y9xO~Oj:PO!g#vO~Og(_y!](_y~P!1WO!]'na!_'na~P#/sOa%[q!_%[q'z%[q!]%[q~P#/sO[:UO~O!]1TO!^)Xq~O`:YO~O#`:ZO!]'pa!^'pa~O!]5uO!^)Ui~P#BwO!S:]O~O!_1oO%i:`O~O(VTO(YUO(e:eO~O!]1zO!^)Vq~O!k:hO~O!k:iO~O!k:jO~O!k:jO~P%[O#`:mO!]#hy!^#hy~O!]#hy!^#hy~P#BwO%i:rO~P&8fO!_'`O%i:rO~O$O#|y!]#|y!^#|y~P#BwOP$|iR$|i[$|ij$|ir$|i!S$|i!l$|i!p$|i#R$|i#n$|i#o$|i#p$|i#q$|i#r$|i#s$|i#t$|i#u$|i#v$|i#x$|i#z$|i#{$|i$O$|i(a$|i(r$|i!]$|i!^$|i~P''VO!Q*OO'y*PO(z%POP'iaR'ia['iaj'ian'iar'ia!S'ia!l'ia!p'ia#R'ia#n'ia#o'ia#p'ia#q'ia#r'ia#s'ia#t'ia#u'ia#v'ia#x'ia#z'ia#{'ia$O'ia(a'ia(r'ia(y'ia!]'ia!^'ia~O!Q*OO'y*POP'kaR'ka['kaj'kan'kar'ka!S'ka!l'ka!p'ka#R'ka#n'ka#o'ka#p'ka#q'ka#r'ka#s'ka#t'ka#u'ka#v'ka#x'ka#z'ka#{'ka$O'ka(a'ka(r'ka(y'ka(z'ka!]'ka!^'ka~O(y$}OP%aiR%ai[%aij%ain%air%ai!Q%ai!S%ai!l%ai!p%ai#R%ai#n%ai#o%ai#p%ai#q%ai#r%ai#s%ai#t%ai#u%ai#v%ai#x%ai#z%ai#{%ai$O%ai'y%ai(a%ai(r%ai(z%ai!]%ai!^%ai~O(z%POP%ciR%ci[%cij%cin%cir%ci!Q%ci!S%ci!l%ci!p%ci#R%ci#n%ci#o%ci#p%ci#q%ci#r%ci#s%ci#t%ci#u%ci#v%ci#x%ci#z%ci#{%ci$O%ci'y%ci(a%ci(r%ci(y%ci!]%ci!^%ci~O$O$oy!]$oy!^$oy~P#BwO$O#cy!]#cy!^#cy~P#BwO!g#vO!]'eq!k'eq~O!]/pO!k)Oy~O!Y'gq!]'gq~P#/sOr:|O!g#vO(r'pO~O[;QO!Y;PO~P#/sO!Y;PO~Og(_!R!](_!R~P!1WOa%[y!_%[y'z%[y!]%[y~P#/sO!]1TO!^)Xy~O!]5uO!^)Uq~O(T;XO~O!_1oO%i;[O~O!k;_O~O%i;dO~P&8fOP$|qR$|q[$|qj$|qr$|q!S$|q!l$|q!p$|q#R$|q#n$|q#o$|q#p$|q#q$|q#r$|q#s$|q#t$|q#u$|q#v$|q#x$|q#z$|q#{$|q$O$|q(a$|q(r$|q!]$|q!^$|q~P''VO!Q*OO'y*PO(z%POP'jaR'ja['jaj'jan'jar'ja!S'ja!l'ja!p'ja#R'ja#n'ja#o'ja#p'ja#q'ja#r'ja#s'ja#t'ja#u'ja#v'ja#x'ja#z'ja#{'ja$O'ja(a'ja(r'ja(y'ja!]'ja!^'ja~O!Q*OO'y*POP'laR'la['laj'lan'lar'la!S'la!l'la!p'la#R'la#n'la#o'la#p'la#q'la#r'la#s'la#t'la#u'la#v'la#x'la#z'la#{'la$O'la(a'la(r'la(y'la(z'la!]'la!^'la~OP%OqR%Oq[%Oqj%Oqr%Oq!S%Oq!l%Oq!p%Oq#R%Oq#n%Oq#o%Oq#p%Oq#q%Oq#r%Oq#s%Oq#t%Oq#u%Oq#v%Oq#x%Oq#z%Oq#{%Oq$O%Oq(a%Oq(r%Oq!]%Oq!^%Oq~P''VOg%e!Z!]%e!Z#`%e!Z$O%e!Z~P!1WO!Y;hO~P#/sOr;iO!g#vO(r'pO~O[;kO!Y;hO~P#/sO!]'pq!^'pq~P#BwO!]#h!Z!^#h!Z~P#BwO#k%e!ZP%e!ZR%e!Z[%e!Za%e!Zj%e!Zr%e!Z!S%e!Z!]%e!Z!l%e!Z!p%e!Z#R%e!Z#n%e!Z#o%e!Z#p%e!Z#q%e!Z#r%e!Z#s%e!Z#t%e!Z#u%e!Z#v%e!Z#x%e!Z#z%e!Z#{%e!Z'z%e!Z(a%e!Z(r%e!Z!k%e!Z!Y%e!Z'w%e!Z#`%e!Zv%e!Z!_%e!Z%i%e!Z!g%e!Z~P#/sOr;tO!g#vO(r'pO~O!Y;uO~P#/sOr;|O!g#vO(r'pO~O!Y;}O~P#/sOP%e!ZR%e!Z[%e!Zj%e!Zr%e!Z!S%e!Z!l%e!Z!p%e!Z#R%e!Z#n%e!Z#o%e!Z#p%e!Z#q%e!Z#r%e!Z#s%e!Z#t%e!Z#u%e!Z#v%e!Z#x%e!Z#z%e!Z#{%e!Z$O%e!Z(a%e!Z(r%e!Z!]%e!Z!^%e!Z~P''VOr<QO!g#vO(r'pO~Ov(fX~P1qO!Q%rO~P!)[O(U!lO~P!)[O!YfX!]fX#`fX~P%2OOP]XR]X[]Xj]Xr]X!Q]X!S]X!]]X!]fX!l]X!p]X#R]X#S]X#`]X#`fX#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X(a]X(r]X(y]X(z]X~O!gfX!k]X!kfX(rfX~P'LTOP<UOQ<UOSfOd>ROe!iOpkOr<UOskOtkOzkO|<UO!O<UO!SWO!WkO!XkO!_XO!i<XO!lZO!o<UO!p<UO!q<UO!s<YO!u<]O!x!hO$W!kO$n>PO(T)]O(VTO(YUO(aVO(o[O~O!]<iO!^$qa~Oh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O<tO!S${O!_$|O!i>WO!l$xO#j<zO$W%`O$t<vO$v<xO$y%aO(T(vO(VTO(YUO(a$uO(y$}O(z%PO~Ol)dO~P(!yOr!eX(r!eX~P#!iOr(jX(r(jX~P##[O!^]X!^fX~P'LTO!YfX!Y$zX!]fX!]$zX#`fX~P!0SO#k<^O~O!g#vO#k<^O~O#`<nO~Oj<bO~O#`=OO!](wX!^(wX~O#`<nO!](uX!^(uX~O#k=PO~Og=RO~P!1WO#k=XO~O#k=YO~Og=RO(T&ZO~O!g#vO#k=ZO~O!g#vO#k=PO~O$O=[O~P#BwO#k=]O~O#k=^O~O#k=cO~O#k=dO~O#k=eO~O#k=fO~O$O=gO~P!1WO$O=hO~P!1WOl=sO~P7eOk#S#T#U#W#X#[#i#j#u$n$t$v$y%]%^%h%i%j%q%s%v%w%y%{~(OT#o!X'|(U#ps#n#qr!Q'}$]'}(T$_(e~",
        goto: "$9Y)]PPPPPP)^PP)aP)rP+W/]PPPP6mPP7TPP=QPPP@tPA^PA^PPPA^PCfPA^PA^PA^PCjPCoPD^PIWPPPI[PPPPI[L_PPPLeMVPI[PI[PP! eI[PPPI[PI[P!#lI[P!'S!(X!(bP!)U!)Y!)U!,gPPPPPPP!-W!(XPP!-h!/YP!2iI[I[!2n!5z!:h!:h!>gPPP!>oI[PPPPPPPPP!BOP!C]PPI[!DnPI[PI[I[I[I[I[PI[!FQP!I[P!LbP!Lf!Lp!Lt!LtP!IXP!Lx!LxP#!OP#!SI[PI[#!Y#%_CjA^PA^PA^A^P#&lA^A^#)OA^#+vA^#.SA^A^#.r#1W#1W#1]#1f#1W#1qPP#1WPA^#2ZA^#6YA^A^6mPPP#:_PPP#:x#:xP#:xP#;`#:xPP#;fP#;]P#;]#;y#;]#<e#<k#<n)aP#<q)aP#<z#<z#<zP)aP)aP)aP)aPP)aP#=Q#=TP#=T)aP#=XP#=[P)aP)aP)aP)aP)aP)a)aPP#=b#=h#=s#=y#>P#>V#>]#>k#>q#>{#?R#?]#?c#?s#?y#@k#@}#AT#AZ#Ai#BO#Cs#DR#DY#Et#FS#Gt#HS#HY#H`#Hf#Hp#Hv#H|#IW#Ij#IpPPPPPPPPPPP#IvPPPPPPP#Jk#Mx$ b$ i$ qPPP$']P$'f$*_$0x$0{$1O$1}$2Q$2X$2aP$2g$2jP$3W$3[$4S$5b$5g$5}PP$6S$6Y$6^$6a$6e$6i$7e$7|$8e$8i$8l$8o$8y$8|$9Q$9UR!|RoqOXst!Z#d%m&r&t&u&w,s,x2[2_Y!vQ'`-e1o5{Q%tvQ%|yQ&T|Q&j!VS'W!e-]Q'f!iS'l!r!yU*k$|*Z*oQ+o%}S+|&V&WQ,d&dQ-c'_Q-m'gQ-u'mQ0[*qQ1b,OQ1y,eR<{<Y%SdOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+],p,s,x-i-q.P.V.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3l4z6T6e6f6i6|8t9T9_S#q]<V!r)_$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SU+P%]<s<tQ+t&PQ,f&gQ,m&oQ0x+gQ0}+iQ1Y+uQ2R,kQ3`.gQ5`0|Q5f1TQ6[1zQ7Y3dQ8`5gR9e7['QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>S!S!nQ!r!v!y!z$|'W'_'`'l'm'n*k*o*q*r-]-c-e-u0[0_1o5{5}%[$ti#v$b$c$d$x${%O%Q%^%_%c)y*R*T*V*Y*a*g*w*x+f+i,S,V.f/P/d/m/x/y/{0`0b0i0j0o1f1i1q3c4^4_4j4o5Q5[5_6S7W7v8Q8V8[8q9b9p9y:P:`:r;Q;[;d;k<l<m<o<p<q<r<u<v<w<x<y<z=S=T=U=V=X=Y=]=^=_=`=a=b=c=d=g=h>P>X>Y>]>^Q&X|Q'U!eS'[%i-`Q+t&PQ,P&WQ,f&gQ0n+SQ1Y+uQ1_+{Q2Q,jQ2R,kQ5f1TQ5o1aQ6[1zQ6_1|Q6`2PQ8`5gQ8c5lQ8|6bQ:X8dQ:f8yQ;V:YR<}*ZrnOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_R,h&k&z^OPXYstuvwz!Z!`!g!j!o#S#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'b'r(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>R>S[#]WZ#W#Z'X(T!b%jm#h#i#l$x%e%h(^(h(i(j*Y*^*b+Z+[+^,o-V.T.Z.[.]._/m/p2d3[3]4a6r7TQ%wxQ%{yW&Q|&V&W,OQ&_!TQ'c!hQ'e!iQ(q#sS+n%|%}Q+r&PQ,_&bQ,c&dS-l'f'gQ.i(rQ1R+oQ1X+uQ1Z+vQ1^+zQ1t,`S1x,d,eQ2|-mQ5e1TQ5i1WQ5n1`Q6Z1yQ8_5gQ8b5kQ8f5pQ:T8^R;T:U!U$zi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y!^%yy!i!u%{%|%}'V'e'f'g'k'u*j+n+o-Y-l-m-t0R0U1R2u2|3T4r4s4v7}9{Q+h%wQ,T&[Q,W&]Q,b&dQ.h(qQ1s,_U1w,c,d,eQ3e.iQ6U1tS6Y1x1yQ8x6Z#f>T#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^o>U<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=hW%Ti%V*y>PS&[!Q&iQ&]!RQ&^!SU*}%[%d=sR,R&Y%]%Si#v$b$c$d$x${%O%Q%^%_%c)y*R*T*V*Y*a*g*w*x+f+i,S,V.f/P/d/m/x/y/{0`0b0i0j0o1f1i1q3c4^4_4j4o5Q5[5_6S7W7v8Q8V8[8q9b9p9y:P:`:r;Q;[;d;k<l<m<o<p<q<r<u<v<w<x<y<z=S=T=U=V=X=Y=]=^=_=`=a=b=c=d=g=h>P>X>Y>]>^T)z$u){V+P%]<s<tW'[!e%i*Z-`S(}#y#zQ+c%rQ+y&SS.b(m(nQ1j,XQ5T0kR8i5u'QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>S$i$^c#Y#e%q%s%u(S(Y(t(y)R)S)T)U)V)W)X)Y)Z)[)^)`)b)g)q+d+x-Z-x-}.S.U.s.v.z.|.}/O/b0p2k2n3O3V3k3p3q3r3s3t3u3v3w3x3y3z3{3|4P4Q4X5X5c6u6{7Q7a7b7k7l8k9X9]9g9m9n:o;W;`<W=vT#TV#U'RkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SQ'Y!eR2q-]!W!nQ!e!r!v!y!z$|'W'_'`'l'm'n*Z*k*o*q*r-]-c-e-u0[0_1o5{5}R1l,ZnqOXst!Z#d%m&r&t&u&w,s,x2[2_Q&y!^Q'v!xS(s#u<^Q+l%zQ,]&_Q,^&aQ-j'dQ-w'oS.r(x=PS0q+X=ZQ1P+mQ1n,[Q2c,zQ2e,{Q2m-WQ2z-kQ2}-oS5Y0r=eQ5a1QS5d1S=fQ6t2oQ6x2{Q6}3SQ8]5bQ9Y6vQ9Z6yQ9^7OR:l9V$d$]c#Y#e%s%u(S(Y(t(y)R)S)T)U)V)W)X)Y)Z)[)^)`)b)g)q+d+x-Z-x-}.S.U.s.v.z.}/O/b0p2k2n3O3V3k3p3q3r3s3t3u3v3w3x3y3z3{3|4P4Q4X5X5c6u6{7Q7a7b7k7l8k9X9]9g9m9n:o;W;`<W=vS(o#p'iQ)P#zS+b%q.|S.c(n(pR3^.d'QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SS#q]<VQ&t!XQ&u!YQ&w![Q&x!]R2Z,vQ'a!hQ+e%wQ-h'cS.e(q+hQ2x-gW3b.h.i0w0yQ6w2yW7U3_3a3e5^U9a7V7X7ZU:q9c9d9fS;b:p:sQ;p;cR;x;qU!wQ'`-eT5y1o5{!Q_OXZ`st!V!Z#d#h%e%m&i&k&r&t&u&w(j,s,x.[2[2_]!pQ!r'`-e1o5{T#q]<V%^{OPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_S(}#y#zS.b(m(n!s=l$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SU$fd)_,mS(p#p'iU*v%R(w4OU0m+O.n7gQ5^0xQ7V3`Q9d7YR:s9em!tQ!r!v!y!z'`'l'm'n-e-u1o5{5}Q't!uS(f#g2US-s'k'wQ/s*]Q0R*jQ3U-vQ4f/tQ4r0TQ4s0UQ4x0^Q7r4`S7}4t4vS8R4y4{Q9r7sQ9v7yQ9{8OQ:Q8TS:{9w9xS;g:|;PS;s;h;iS;{;t;uS<P;|;}R<S<QQ#wbQ's!uS(e#g2US(g#m+WQ+Y%fQ+j%xQ+p&OU-r'k't'wQ.W(fU/r*]*`/wQ0S*jQ0V*lQ1O+kQ1u,aS3R-s-vQ3Z.`S4e/s/tQ4n0PS4q0R0^Q4u0WQ6W1vQ7P3US7q4`4bQ7u4fU7|4r4x4{Q8P4wQ8v6XS9q7r7sQ9u7yQ9}8RQ:O8SQ:c8wQ:y9rS:z9v9xQ;S:QQ;^:dS;f:{;PS;r;g;hS;z;s;uS<O;{;}Q<R<PQ<T<SQ=o=jQ={=tR=|=uV!wQ'`-e%^aOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_S#wz!j!r=i$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SR=o>R%^bOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_Q%fj!^%xy!i!u%{%|%}'V'e'f'g'k'u*j+n+o-Y-l-m-t0R0U1R2u2|3T4r4s4v7}9{S&Oz!jQ+k%yQ,a&dW1v,b,c,d,eU6X1w1x1yS8w6Y6ZQ:d8x!r=j$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SQ=t>QR=u>R%QeOPXYstuvw!Z!`!g!o#S#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&r&t&u&w&{'T'b'r(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_Y#bWZ#W#Z(T!b%jm#h#i#l$x%e%h(^(h(i(j*Y*^*b+Z+[+^,o-V.T.Z.[.]._/m/p2d3[3]4a6r7TQ,n&o!p=k$Z$n)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SR=n'XU']!e%i*ZR2s-`%SdOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+],p,s,x-i-q.P.V.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3l4z6T6e6f6i6|8t9T9_!r)_$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SQ,m&oQ0x+gQ3`.gQ7Y3dR9e7[!b$Tc#Y%q(S(Y(t(y)Z)[)`)g+x-x-}.S.U.s.v/b0p3O3V3k3{5X5c6{7Q7a9]:o<W!P<d)^)q-Z.|2k2n3p3y3z4P4X6u7b7k7l8k9X9g9m9n;W;`=v!f$Vc#Y%q(S(Y(t(y)W)X)Z)[)`)g+x-x-}.S.U.s.v/b0p3O3V3k3{5X5c6{7Q7a9]:o<W!T<f)^)q-Z.|2k2n3p3v3w3y3z4P4X6u7b7k7l8k9X9g9m9n;W;`=v!^$Zc#Y%q(S(Y(t(y)`)g+x-x-}.S.U.s.v/b0p3O3V3k3{5X5c6{7Q7a9]:o<WQ4_/kz>S)^)q-Z.|2k2n3p4P4X6u7b7k7l8k9X9g9m9n;W;`=vQ>X>ZR>Y>['QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SS$oh$pR4U/U'XgOPWXYZhstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n$p%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/U/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>ST$kf$qQ$ifS)j$l)nR)v$qT$jf$qT)l$l)n'XhOPWXYZhstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n$p%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/U/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>ST$oh$pQ$rhR)u$p%^jOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_!s>Q$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>S#glOPXZst!Z!`!o#S#d#o#{$n%m&k&n&o&r&t&u&w&{'T'b)O)s*i+]+g,p,s,x-i.g/V/n0]0l1r2S2T2V2X2[2_2a3d4T4z6T6e6f6i7[8t9T!U%Ri$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y#f(w#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^Q+T%aQ/c*Oo4O<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=h!U$yi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>YQ*c$zU*l$|*Z*oQ+U%bQ0W*m#f=q#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^n=r<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=hQ=w>TQ=x>UQ=y>VR=z>W!U%Ri$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y#f(w#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^o4O<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=hnoOXst!Z#d%m&r&t&u&w,s,x2[2_S*f${*YQ-R'OQ-S'QR4i/y%[%Si#v$b$c$d$x${%O%Q%^%_%c)y*R*T*V*Y*a*g*w*x+f+i,S,V.f/P/d/m/x/y/{0`0b0i0j0o1f1i1q3c4^4_4j4o5Q5[5_6S7W7v8Q8V8[8q9b9p9y:P:`:r;Q;[;d;k<l<m<o<p<q<r<u<v<w<x<y<z=S=T=U=V=X=Y=]=^=_=`=a=b=c=d=g=h>P>X>Y>]>^Q,U&]Q1h,WQ5s1gR8h5tV*n$|*Z*oU*n$|*Z*oT5z1o5{S0P*i/nQ4w0]T8S4z:]Q+j%xQ0V*lQ1O+kQ1u,aQ6W1vQ8v6XQ:c8wR;^:d!U%Oi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Yx*R$v)e*S*u+V/v0d0e4R4g5R5S5W7p8U:R:x=p=}>OS0`*t0a#f<o#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^n<p<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=h!d=S(u)c*[*e.j.m.q/_/k/|0v1e3h4[4h4l5r7]7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[`=T3}7c7f7j9h:t:w;yS=_.l3iT=`7e9k!U%Qi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y|*T$v)e*U*t+V/g/v0d0e4R4g4|5R5S5W7p8U:R:x=p=}>OS0b*u0c#f<q#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^n<r<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=h!h=U(u)c*[*e.k.l.q/_/k/|0v1e3f3h4[4h4l5r7]7^7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[d=V3}7d7e7j9h9i:t:u:w;yS=a.m3jT=b7f9lrnOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_Q&f!UR,p&ornOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_R&f!UQ,Y&^R1d,RsnOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_Q1p,_S6R1s1tU8p6P6Q6US:_8r8sS;Y:^:aQ;m;ZR;w;nQ&m!VR,i&iR6_1|R:f8yW&Q|&V&W,OR1Z+vQ&r!WR,s&sR,y&xT2],x2_R,}&yQ,|&yR2f,}Q'y!{R-y'ySsOtQ#dXT%ps#dQ#OTR'{#OQ#RUR'}#RQ){$uR/`){Q#UVR(Q#UQ#XWU(W#X(X.QQ(X#YR.Q(YQ-^'YR2r-^Q.u(yS3m.u3nR3n.vQ-e'`R2v-eY!rQ'`-e1o5{R'j!rQ/Q)eR4S/QU#_W%h*YU(_#_(`.RQ(`#`R.R(ZQ-a']R2t-at`OXst!V!Z#d%m&i&k&r&t&u&w,s,x2[2_S#hZ%eU#r`#h.[R.[(jQ(k#jQ.X(gW.a(k.X3X7RQ3X.YR7R3YQ)n$lR/W)nQ$phR)t$pQ$`cU)a$`-|<jQ-|<WR<j)qQ/q*]W4c/q4d7t9sU4d/r/s/tS7t4e4fR9s7u$e*Q$v(u)c)e*[*e*t*u+Q+R+V.l.m.o.p.q/_/g/i/k/v/|0d0e0v1e3f3g3h3}4R4[4g4h4l4|5O5R5S5W5r7]7^7_7`7e7f7h7i7j7p7w7z8U8X8Z9h9i9j9t9|:R:S:t:u:v:w:x:};R;e;j;v;y=p=}>O>Z>[Q/z*eU4k/z4m7xQ4m/|R7x4lS*o$|*ZR0Y*ox*S$v)e*t*u+V/v0d0e4R4g5R5S5W7p8U:R:x=p=}>O!d.j(u)c*[*e.l.m.q/_/k/|0v1e3h4[4h4l5r7]7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[U/h*S.j7ca7c3}7e7f7j9h:t:w;yQ0a*tQ3i.lU4}0a3i9kR9k7e|*U$v)e*t*u+V/g/v0d0e4R4g4|5R5S5W7p8U:R:x=p=}>O!h.k(u)c*[*e.l.m.q/_/k/|0v1e3f3h4[4h4l5r7]7^7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[U/j*U.k7de7d3}7e7f7j9h9i:t:u:w;yQ0c*uQ3j.mU5P0c3j9lR9l7fQ*z%UR0g*zQ5]0vR8Y5]Q+_%kR0u+_Q5v1jS8j5v:[R:[8kQ,[&_R1m,[Q5{1oR8m5{Q1{,fS6]1{8zR8z6_Q1U+rW5h1U5j8a:VQ5j1XQ8a5iR:V8bQ+w&QR1[+wQ2_,xR6m2_YrOXst#dQ&v!ZQ+a%mQ,r&rQ,t&tQ,u&uQ,w&wQ2Y,sS2],x2_R6l2[Q%opQ&z!_Q&}!aQ'P!bQ'R!cQ'q!uQ+`%lQ+l%zQ,Q&XQ,h&mQ-P&|W-p'k's't'wQ-w'oQ0X*nQ1P+mQ1c,PS2O,i,lQ2g-OQ2h-RQ2i-SQ2}-oW3P-r-s-v-xQ5a1QQ5m1_Q5q1eQ6V1uQ6a2QQ6k2ZU6z3O3R3UQ6}3SQ8]5bQ8e5oQ8g5rQ8l5zQ8u6WQ8{6`S9[6{7PQ9^7OQ:W8cQ:b8vQ:g8|Q:n9]Q;U:XQ;]:cQ;a:oQ;l;VR;o;^Q%zyQ'd!iQ'o!uU+m%{%|%}Q-W'VU-k'e'f'gS-o'k'uQ0Q*jS1Q+n+oQ2o-YS2{-l-mQ3S-tS4p0R0UQ5b1RQ6v2uQ6y2|Q7O3TU7{4r4s4vQ9z7}R;O9{S$wi>PR*{%VU%Ui%V>PR0f*yQ$viS(u#v+iS)c$b$cQ)e$dQ*[$xS*e${*YQ*t%OQ*u%QQ+Q%^Q+R%_Q+V%cQ.l<oQ.m<qQ.o<uQ.p<wQ.q<yQ/_)yQ/g*RQ/i*TQ/k*VQ/v*aS/|*g/mQ0d*wQ0e*xl0v+f,V.f1i1q3c6S7W8q9b:`:r;[;dQ1e,SQ3f=SQ3g=UQ3h=XS3}<l<mQ4R/PS4[/d4^Q4g/xQ4h/yQ4l/{Q4|0`Q5O0bQ5R0iQ5S0jQ5W0oQ5r1fQ7]=]Q7^=_Q7_=aQ7`=cQ7e<pQ7f<rQ7h<vQ7i<xQ7j<zQ7p4_Q7w4jQ7z4oQ8U5QQ8X5[Q8Z5_Q9h=YQ9i=TQ9j=VQ9t7vQ9|8QQ:R8VQ:S8[Q:t=^Q:u=`Q:v=bQ:w=dQ:x9pQ:}9yQ;R:PQ;e=gQ;j;QQ;v;kQ;y=hQ=p>PQ=}>XQ>O>YQ>Z>]R>[>^Q+O%]Q.n<sR7g<tnpOXst!Z#d%m&r&t&u&w,s,x2[2_Q!fPS#fZ#oQ&|!`W'h!o*i0]4zQ(P#SQ)Q#{Q)r$nS,l&k&nQ,q&oQ-O&{S-T'T/nQ-g'bQ.x)OQ/[)sQ0s+]Q0y+gQ2W,pQ2y-iQ3a.gQ4W/VQ5U0lQ6Q1rQ6c2SQ6d2TQ6h2VQ6j2XQ6o2aQ7Z3dQ7m4TQ8s6TQ9P6eQ9Q6fQ9S6iQ9f7[Q:a8tR:k9T#[cOPXZst!Z!`!o#d#o#{%m&k&n&o&r&t&u&w&{'T'b)O*i+]+g,p,s,x-i.g/n0]0l1r2S2T2V2X2[2_2a3d4z6T6e6f6i7[8t9TQ#YWQ#eYQ%quQ%svS%uw!gS(S#W(VQ(Y#ZQ(t#uQ(y#xQ)R$OQ)S$PQ)T$QQ)U$RQ)V$SQ)W$TQ)X$UQ)Y$VQ)Z$WQ)[$XQ)^$ZQ)`$_Q)b$aQ)g$eW)q$n)s/V4TQ+d%tQ+x&RS-Z'X2pQ-x'rS-}(T.PQ.S(]Q.U(dQ.s(xQ.v(zQ.z<UQ.|<XQ.}<YQ/O<]Q/b)}Q0p+XQ2k-UQ2n-XQ3O-qQ3V.VQ3k.tQ3p<^Q3q<_Q3r<`Q3s<aQ3t<bQ3u<cQ3v<dQ3w<eQ3x<fQ3y<gQ3z<hQ3{.{Q3|<kQ4P<nQ4Q<{Q4X<iQ5X0rQ5c1SQ6u=OQ6{3QQ7Q3WQ7a3lQ7b=PQ7k=RQ7l=ZQ8k5wQ9X6sQ9]6|Q9g=[Q9m=eQ9n=fQ:o9_Q;W:ZQ;`:mQ<W#SR=v>SR#[WR'Z!el!tQ!r!v!y!z'`'l'm'n-e-u1o5{5}S'V!e-]U*j$|*Z*oS-Y'W'_S0U*k*qQ0^*rQ2u-cQ4v0[R4{0_R({#xQ!fQT-d'`-e]!qQ!r'`-e1o5{Q#p]R'i<VR)f$dY!uQ'`-e1o5{Q'k!rS'u!v!yS'w!z5}S-t'l'mQ-v'nR3T-uT#kZ%eS#jZ%eS%km,oU(g#h#i#lS.Y(h(iQ.^(jQ0t+^Q3Y.ZU3Z.[.]._S7S3[3]R9`7Td#^W#W#Z%h(T(^*Y+Z.T/mr#gZm#h#i#l%e(h(i(j+^.Z.[.]._3[3]7TS*]$x*bQ/t*^Q2U,oQ2l-VQ4`/pQ6q2dQ7s4aQ9W6rT=m'X+[V#aW%h*YU#`W%h*YS(U#W(^U(Z#Z+Z/mS-['X+[T.O(T.TV'^!e%i*ZQ$lfR)x$qT)m$l)nR4V/UT*_$x*bT*h${*YQ0w+fQ1g,VQ3_.fQ5t1iQ6P1qQ7X3cQ8r6SQ9c7WQ:^8qQ:p9bQ;Z:`Q;c:rQ;n;[R;q;dnqOXst!Z#d%m&r&t&u&w,s,x2[2_Q&l!VR,h&itmOXst!U!V!Z#d%m&i&r&t&u&w,s,x2[2_R,o&oT%lm,oR1k,XR,g&gQ&U|S+}&V&WR1^,OR+s&PT&p!W&sT&q!W&sT2^,x2_",
        nodeNames: "\u26a0 ArithOp ArithOp ?. JSXStartTag LineComment BlockComment Script Hashbang ExportDeclaration export Star as VariableName String Escape from ; default FunctionDeclaration async function VariableDefinition > < TypeParamList in out const TypeDefinition extends ThisType this LiteralType ArithOp Number BooleanLiteral TemplateType InterpolationEnd Interpolation InterpolationStart NullType null VoidType void TypeofType typeof MemberExpression . PropertyName [ TemplateString Escape Interpolation super RegExp ] ArrayExpression Spread , } { ObjectExpression Property async get set PropertyDefinition Block : NewTarget new NewExpression ) ( ArgList UnaryExpression delete LogicOp BitOp YieldExpression yield AwaitExpression await ParenthesizedExpression ClassExpression class ClassBody MethodDeclaration Decorator @ MemberExpression PrivatePropertyName CallExpression TypeArgList CompareOp < declare Privacy static abstract override PrivatePropertyDefinition PropertyDeclaration readonly accessor Optional TypeAnnotation Equals StaticBlock FunctionExpression ArrowFunction ParamList ParamList ArrayPattern ObjectPattern PatternProperty Privacy readonly Arrow MemberExpression BinaryExpression ArithOp ArithOp ArithOp ArithOp BitOp CompareOp instanceof satisfies CompareOp BitOp BitOp BitOp LogicOp LogicOp ConditionalExpression LogicOp LogicOp AssignmentExpression UpdateOp PostfixExpression CallExpression InstantiationExpression TaggedTemplateExpression DynamicImport import ImportMeta JSXElement JSXSelfCloseEndTag JSXSelfClosingTag JSXIdentifier JSXBuiltin JSXIdentifier JSXNamespacedName JSXMemberExpression JSXSpreadAttribute JSXAttribute JSXAttributeValue JSXEscape JSXEndTag JSXOpenTag JSXFragmentTag JSXText JSXEscape JSXStartCloseTag JSXCloseTag PrefixCast < ArrowFunction TypeParamList SequenceExpression InstantiationExpression KeyofType keyof UniqueType unique ImportType InferredType infer TypeName ParenthesizedType FunctionSignature ParamList NewSignature IndexedType TupleType Label ArrayType ReadonlyType ObjectType MethodType PropertyType IndexSignature PropertyDefinition CallSignature TypePredicate asserts is NewSignature new UnionType LogicOp IntersectionType LogicOp ConditionalType ParameterizedType ClassDeclaration abstract implements type VariableDeclaration let var using TypeAliasDeclaration InterfaceDeclaration interface EnumDeclaration enum EnumBody NamespaceDeclaration namespace module AmbientDeclaration declare GlobalDeclaration global ClassDeclaration ClassBody AmbientFunctionDeclaration ExportGroup VariableName VariableName ImportDeclaration defer ImportGroup ForStatement for ForSpec ForInSpec ForOfSpec of WhileStatement while WithStatement with DoStatement do IfStatement if else SwitchStatement switch SwitchBody CaseLabel case DefaultLabel TryStatement try CatchClause catch FinallyClause finally ReturnStatement return ThrowStatement throw BreakStatement break ContinueStatement continue DebuggerStatement debugger LabeledStatement ExpressionStatement SingleExpression SingleClassItem",
        maxTerm: 380,
        context: jb,
        nodeProps: [
          ["isolate", -8, 5, 6, 14, 37, 39, 51, 53, 55, ""],
          ["group", -26, 9, 17, 19, 68, 207, 211, 215, 216, 218, 221, 224, 234, 237, 243, 245, 247, 249, 252, 258, 264, 266, 268, 270, 272, 274, 275, "Statement", -34, 13, 14, 32, 35, 36, 42, 51, 54, 55, 57, 62, 70, 72, 76, 80, 82, 84, 85, 110, 111, 120, 121, 136, 139, 141, 142, 143, 144, 145, 147, 148, 167, 169, 171, "Expression", -23, 31, 33, 37, 41, 43, 45, 173, 175, 177, 178, 180, 181, 182, 184, 185, 186, 188, 189, 190, 201, 203, 205, 206, "Type", -3, 88, 103, 109, "ClassItem"],
          ["openedBy", 23, "<", 38, "InterpolationStart", 56, "[", 60, "{", 73, "(", 160, "JSXStartCloseTag"],
          ["closedBy", -2, 24, 168, ">", 40, "InterpolationEnd", 50, "]", 61, "}", 74, ")", 165, "JSXEndTag"]
        ],
        propSources: [Cb],
        skippedNodes: [0, 5, 6, 278],
        repeatNodeCount: 37,
        tokenData: "$Fq07[R!bOX%ZXY+gYZ-yZ[+g[]%Z]^.c^p%Zpq+gqr/mrs3cst:_tuEruvJSvwLkwx! Yxy!'iyz!(sz{!)}{|!,q|}!.O}!O!,q!O!P!/Y!P!Q!9j!Q!R#:O!R![#<_![!]#I_!]!^#Jk!^!_#Ku!_!`$![!`!a$$v!a!b$*T!b!c$,r!c!}Er!}#O$-|#O#P$/W#P#Q$4o#Q#R$5y#R#SEr#S#T$7W#T#o$8b#o#p$<r#p#q$=h#q#r$>x#r#s$@U#s$f%Z$f$g+g$g#BYEr#BY#BZ$A`#BZ$ISEr$IS$I_$A`$I_$I|Er$I|$I}$Dk$I}$JO$Dk$JO$JTEr$JT$JU$A`$JU$KVEr$KV$KW$A`$KW&FUEr&FU&FV$A`&FV;'SEr;'S;=`I|<%l?HTEr?HT?HU$A`?HUOEr(n%d_$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z&j&hT$i&jO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c&j&zP;=`<%l&c'|'U]$i&j(Z!bOY&}YZ&cZw&}wx&cx!^&}!^!_'}!_#O&}#O#P&c#P#o&}#o#p'}#p;'S&};'S;=`(l<%lO&}!b(SU(Z!bOY'}Zw'}x#O'}#P;'S'};'S;=`(f<%lO'}!b(iP;=`<%l'}'|(oP;=`<%l&}'[(y]$i&j(WpOY(rYZ&cZr(rrs&cs!^(r!^!_)r!_#O(r#O#P&c#P#o(r#o#p)r#p;'S(r;'S;=`*a<%lO(rp)wU(WpOY)rZr)rs#O)r#P;'S)r;'S;=`*Z<%lO)rp*^P;=`<%l)r'[*dP;=`<%l(r#S*nX(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g#S+^P;=`<%l*g(n+dP;=`<%l%Z07[+rq$i&j(Wp(Z!b'|0/lOX%ZXY+gYZ&cZ[+g[p%Zpq+gqr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p$f%Z$f$g+g$g#BY%Z#BY#BZ+g#BZ$IS%Z$IS$I_+g$I_$JT%Z$JT$JU+g$JU$KV%Z$KV$KW+g$KW&FU%Z&FU&FV+g&FV;'S%Z;'S;=`+a<%l?HT%Z?HT?HU+g?HUO%Z07[.ST(X#S$i&j'}0/lO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c07[.n_$i&j(Wp(Z!b'}0/lOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z)3p/x`$i&j!p),Q(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`0z!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW1V`#v(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`2X!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW2d_#v(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'At3l_(V':f$i&j(Z!bOY4kYZ5qZr4krs7nsw4kwx5qx!^4k!^!_8p!_#O4k#O#P5q#P#o4k#o#p8p#p;'S4k;'S;=`:X<%lO4k(^4r_$i&j(Z!bOY4kYZ5qZr4krs7nsw4kwx5qx!^4k!^!_8p!_#O4k#O#P5q#P#o4k#o#p8p#p;'S4k;'S;=`:X<%lO4k&z5vX$i&jOr5qrs6cs!^5q!^!_6y!_#o5q#o#p6y#p;'S5q;'S;=`7h<%lO5q&z6jT$d`$i&jO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c`6|TOr6yrs7]s;'S6y;'S;=`7b<%lO6y`7bO$d``7eP;=`<%l6y&z7kP;=`<%l5q(^7w]$d`$i&j(Z!bOY&}YZ&cZw&}wx&cx!^&}!^!_'}!_#O&}#O#P&c#P#o&}#o#p'}#p;'S&};'S;=`(l<%lO&}!r8uZ(Z!bOY8pYZ6yZr8prs9hsw8pwx6yx#O8p#O#P6y#P;'S8p;'S;=`:R<%lO8p!r9oU$d`(Z!bOY'}Zw'}x#O'}#P;'S'};'S;=`(f<%lO'}!r:UP;=`<%l8p(^:[P;=`<%l4k%9[:hh$i&j(Wp(Z!bOY%ZYZ&cZq%Zqr<Srs&}st%ZtuCruw%Zwx(rx!^%Z!^!_*g!_!c%Z!c!}Cr!}#O%Z#O#P&c#P#R%Z#R#SCr#S#T%Z#T#oCr#o#p*g#p$g%Z$g;'SCr;'S;=`El<%lOCr(r<__WS$i&j(Wp(Z!bOY<SYZ&cZr<Srs=^sw<Swx@nx!^<S!^!_Bm!_#O<S#O#P>`#P#o<S#o#pBm#p;'S<S;'S;=`Cl<%lO<S(Q=g]WS$i&j(Z!bOY=^YZ&cZw=^wx>`x!^=^!^!_?q!_#O=^#O#P>`#P#o=^#o#p?q#p;'S=^;'S;=`@h<%lO=^&n>gXWS$i&jOY>`YZ&cZ!^>`!^!_?S!_#o>`#o#p?S#p;'S>`;'S;=`?k<%lO>`S?XSWSOY?SZ;'S?S;'S;=`?e<%lO?SS?hP;=`<%l?S&n?nP;=`<%l>`!f?xWWS(Z!bOY?qZw?qwx?Sx#O?q#O#P?S#P;'S?q;'S;=`@b<%lO?q!f@eP;=`<%l?q(Q@kP;=`<%l=^'`@w]WS$i&j(WpOY@nYZ&cZr@nrs>`s!^@n!^!_Ap!_#O@n#O#P>`#P#o@n#o#pAp#p;'S@n;'S;=`Bg<%lO@ntAwWWS(WpOYApZrAprs?Ss#OAp#O#P?S#P;'SAp;'S;=`Ba<%lOAptBdP;=`<%lAp'`BjP;=`<%l@n#WBvYWS(Wp(Z!bOYBmZrBmrs?qswBmwxApx#OBm#O#P?S#P;'SBm;'S;=`Cf<%lOBm#WCiP;=`<%lBm(rCoP;=`<%l<S%9[C}i$i&j(o%1l(Wp(Z!bOY%ZYZ&cZr%Zrs&}st%ZtuCruw%Zwx(rx!Q%Z!Q![Cr![!^%Z!^!_*g!_!c%Z!c!}Cr!}#O%Z#O#P&c#P#R%Z#R#SCr#S#T%Z#T#oCr#o#p*g#p$g%Z$g;'SCr;'S;=`El<%lOCr%9[EoP;=`<%lCr07[FRk$i&j(Wp(Z!b$]#t(T,2j(e$I[OY%ZYZ&cZr%Zrs&}st%ZtuEruw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Er![!^%Z!^!_*g!_!c%Z!c!}Er!}#O%Z#O#P&c#P#R%Z#R#SEr#S#T%Z#T#oEr#o#p*g#p$g%Z$g;'SEr;'S;=`I|<%lOEr+dHRk$i&j(Wp(Z!b$]#tOY%ZYZ&cZr%Zrs&}st%ZtuGvuw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Gv![!^%Z!^!_*g!_!c%Z!c!}Gv!}#O%Z#O#P&c#P#R%Z#R#SGv#S#T%Z#T#oGv#o#p*g#p$g%Z$g;'SGv;'S;=`Iv<%lOGv+dIyP;=`<%lGv07[JPP;=`<%lEr(KWJ_`$i&j(Wp(Z!b#p(ChOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KWKl_$i&j$Q(Ch(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z,#xLva(z+JY$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sv%ZvwM{wx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KWNW`$i&j#z(Ch(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'At! c_(Y';W$i&j(WpOY!!bYZ!#hZr!!brs!#hsw!!bwx!$xx!^!!b!^!_!%z!_#O!!b#O#P!#h#P#o!!b#o#p!%z#p;'S!!b;'S;=`!'c<%lO!!b'l!!i_$i&j(WpOY!!bYZ!#hZr!!brs!#hsw!!bwx!$xx!^!!b!^!_!%z!_#O!!b#O#P!#h#P#o!!b#o#p!%z#p;'S!!b;'S;=`!'c<%lO!!b&z!#mX$i&jOw!#hwx6cx!^!#h!^!_!$Y!_#o!#h#o#p!$Y#p;'S!#h;'S;=`!$r<%lO!#h`!$]TOw!$Ywx7]x;'S!$Y;'S;=`!$l<%lO!$Y`!$oP;=`<%l!$Y&z!$uP;=`<%l!#h'l!%R]$d`$i&j(WpOY(rYZ&cZr(rrs&cs!^(r!^!_)r!_#O(r#O#P&c#P#o(r#o#p)r#p;'S(r;'S;=`*a<%lO(r!Q!&PZ(WpOY!%zYZ!$YZr!%zrs!$Ysw!%zwx!&rx#O!%z#O#P!$Y#P;'S!%z;'S;=`!']<%lO!%z!Q!&yU$d`(WpOY)rZr)rs#O)r#P;'S)r;'S;=`*Z<%lO)r!Q!'`P;=`<%l!%z'l!'fP;=`<%l!!b/5|!'t_!l/.^$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z#&U!)O_!k!Lf$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z-!n!*[b$i&j(Wp(Z!b(U%&f#q(ChOY%ZYZ&cZr%Zrs&}sw%Zwx(rxz%Zz{!+d{!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW!+o`$i&j(Wp(Z!b#n(ChOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z+;x!,|`$i&j(Wp(Z!br+4YOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z,$U!.Z_!]+Jf$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[!/ec$i&j(Wp(Z!b!Q.2^OY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!0p!P!Q%Z!Q![!3Y![!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z#%|!0ya$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!2O!P!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z#%|!2Z_![!L^$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!3eg$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![!3Y![!^%Z!^!_*g!_!g%Z!g!h!4|!h#O%Z#O#P&c#P#R%Z#R#S!3Y#S#X%Z#X#Y!4|#Y#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!5Vg$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx{%Z{|!6n|}%Z}!O!6n!O!Q%Z!Q![!8S![!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S!8S#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!6wc$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![!8S![!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S!8S#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!8_c$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![!8S![!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S!8S#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[!9uf$i&j(Wp(Z!b#o(ChOY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcxz!;Zz{#-}{!P!;Z!P!Q#/d!Q!^!;Z!^!_#(i!_!`#7S!`!a#8i!a!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z?O!;fb$i&j(Wp(Z!b!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z>^!<w`$i&j(Z!b!X7`OY!<nYZ&cZw!<nwx!=yx!P!<n!P!Q!Eq!Q!^!<n!^!_!Gr!_!}!<n!}#O!KS#O#P!Dy#P#o!<n#o#p!Gr#p;'S!<n;'S;=`!L]<%lO!<n<z!>Q^$i&j!X7`OY!=yYZ&cZ!P!=y!P!Q!>|!Q!^!=y!^!_!@c!_!}!=y!}#O!CW#O#P!Dy#P#o!=y#o#p!@c#p;'S!=y;'S;=`!Ek<%lO!=y<z!?Td$i&j!X7`O!^&c!_#W&c#W#X!>|#X#Z&c#Z#[!>|#[#]&c#]#^!>|#^#a&c#a#b!>|#b#g&c#g#h!>|#h#i&c#i#j!>|#j#k!>|#k#m&c#m#n!>|#n#o&c#p;'S&c;'S;=`&w<%lO&c7`!@hX!X7`OY!@cZ!P!@c!P!Q!AT!Q!}!@c!}#O!Ar#O#P!Bq#P;'S!@c;'S;=`!CQ<%lO!@c7`!AYW!X7`#W#X!AT#Z#[!AT#]#^!AT#a#b!AT#g#h!AT#i#j!AT#j#k!AT#m#n!AT7`!AuVOY!ArZ#O!Ar#O#P!B[#P#Q!@c#Q;'S!Ar;'S;=`!Bk<%lO!Ar7`!B_SOY!ArZ;'S!Ar;'S;=`!Bk<%lO!Ar7`!BnP;=`<%l!Ar7`!BtSOY!@cZ;'S!@c;'S;=`!CQ<%lO!@c7`!CTP;=`<%l!@c<z!C][$i&jOY!CWYZ&cZ!^!CW!^!_!Ar!_#O!CW#O#P!DR#P#Q!=y#Q#o!CW#o#p!Ar#p;'S!CW;'S;=`!Ds<%lO!CW<z!DWX$i&jOY!CWYZ&cZ!^!CW!^!_!Ar!_#o!CW#o#p!Ar#p;'S!CW;'S;=`!Ds<%lO!CW<z!DvP;=`<%l!CW<z!EOX$i&jOY!=yYZ&cZ!^!=y!^!_!@c!_#o!=y#o#p!@c#p;'S!=y;'S;=`!Ek<%lO!=y<z!EnP;=`<%l!=y>^!Ezl$i&j(Z!b!X7`OY&}YZ&cZw&}wx&cx!^&}!^!_'}!_#O&}#O#P&c#P#W&}#W#X!Eq#X#Z&}#Z#[!Eq#[#]&}#]#^!Eq#^#a&}#a#b!Eq#b#g&}#g#h!Eq#h#i&}#i#j!Eq#j#k!Eq#k#m&}#m#n!Eq#n#o&}#o#p'}#p;'S&};'S;=`(l<%lO&}8r!GyZ(Z!b!X7`OY!GrZw!Grwx!@cx!P!Gr!P!Q!Hl!Q!}!Gr!}#O!JU#O#P!Bq#P;'S!Gr;'S;=`!J|<%lO!Gr8r!Hse(Z!b!X7`OY'}Zw'}x#O'}#P#W'}#W#X!Hl#X#Z'}#Z#[!Hl#[#]'}#]#^!Hl#^#a'}#a#b!Hl#b#g'}#g#h!Hl#h#i'}#i#j!Hl#j#k!Hl#k#m'}#m#n!Hl#n;'S'};'S;=`(f<%lO'}8r!JZX(Z!bOY!JUZw!JUwx!Arx#O!JU#O#P!B[#P#Q!Gr#Q;'S!JU;'S;=`!Jv<%lO!JU8r!JyP;=`<%l!JU8r!KPP;=`<%l!Gr>^!KZ^$i&j(Z!bOY!KSYZ&cZw!KSwx!CWx!^!KS!^!_!JU!_#O!KS#O#P!DR#P#Q!<n#Q#o!KS#o#p!JU#p;'S!KS;'S;=`!LV<%lO!KS>^!LYP;=`<%l!KS>^!L`P;=`<%l!<n=l!Ll`$i&j(Wp!X7`OY!LcYZ&cZr!Lcrs!=ys!P!Lc!P!Q!Mn!Q!^!Lc!^!_# o!_!}!Lc!}#O#%P#O#P!Dy#P#o!Lc#o#p# o#p;'S!Lc;'S;=`#&Y<%lO!Lc=l!Mwl$i&j(Wp!X7`OY(rYZ&cZr(rrs&cs!^(r!^!_)r!_#O(r#O#P&c#P#W(r#W#X!Mn#X#Z(r#Z#[!Mn#[#](r#]#^!Mn#^#a(r#a#b!Mn#b#g(r#g#h!Mn#h#i(r#i#j!Mn#j#k!Mn#k#m(r#m#n!Mn#n#o(r#o#p)r#p;'S(r;'S;=`*a<%lO(r8Q# vZ(Wp!X7`OY# oZr# ors!@cs!P# o!P!Q#!i!Q!}# o!}#O#$R#O#P!Bq#P;'S# o;'S;=`#$y<%lO# o8Q#!pe(Wp!X7`OY)rZr)rs#O)r#P#W)r#W#X#!i#X#Z)r#Z#[#!i#[#])r#]#^#!i#^#a)r#a#b#!i#b#g)r#g#h#!i#h#i)r#i#j#!i#j#k#!i#k#m)r#m#n#!i#n;'S)r;'S;=`*Z<%lO)r8Q#$WX(WpOY#$RZr#$Rrs!Ars#O#$R#O#P!B[#P#Q# o#Q;'S#$R;'S;=`#$s<%lO#$R8Q#$vP;=`<%l#$R8Q#$|P;=`<%l# o=l#%W^$i&j(WpOY#%PYZ&cZr#%Prs!CWs!^#%P!^!_#$R!_#O#%P#O#P!DR#P#Q!Lc#Q#o#%P#o#p#$R#p;'S#%P;'S;=`#&S<%lO#%P=l#&VP;=`<%l#%P=l#&]P;=`<%l!Lc?O#&kn$i&j(Wp(Z!b!X7`OY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#W%Z#W#X#&`#X#Z%Z#Z#[#&`#[#]%Z#]#^#&`#^#a%Z#a#b#&`#b#g%Z#g#h#&`#h#i%Z#i#j#&`#j#k#&`#k#m%Z#m#n#&`#n#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z9d#(r](Wp(Z!b!X7`OY#(iZr#(irs!Grsw#(iwx# ox!P#(i!P!Q#)k!Q!}#(i!}#O#+`#O#P!Bq#P;'S#(i;'S;=`#,`<%lO#(i9d#)th(Wp(Z!b!X7`OY*gZr*grs'}sw*gwx)rx#O*g#P#W*g#W#X#)k#X#Z*g#Z#[#)k#[#]*g#]#^#)k#^#a*g#a#b#)k#b#g*g#g#h#)k#h#i*g#i#j#)k#j#k#)k#k#m*g#m#n#)k#n;'S*g;'S;=`+Z<%lO*g9d#+gZ(Wp(Z!bOY#+`Zr#+`rs!JUsw#+`wx#$Rx#O#+`#O#P!B[#P#Q#(i#Q;'S#+`;'S;=`#,Y<%lO#+`9d#,]P;=`<%l#+`9d#,cP;=`<%l#(i?O#,o`$i&j(Wp(Z!bOY#,fYZ&cZr#,frs!KSsw#,fwx#%Px!^#,f!^!_#+`!_#O#,f#O#P!DR#P#Q!;Z#Q#o#,f#o#p#+`#p;'S#,f;'S;=`#-q<%lO#,f?O#-tP;=`<%l#,f?O#-zP;=`<%l!;Z07[#.[b$i&j(Wp(Z!b(O0/l!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z07[#/o_$i&j(Wp(Z!bT0/lOY#/dYZ&cZr#/drs#0nsw#/dwx#4Ox!^#/d!^!_#5}!_#O#/d#O#P#1p#P#o#/d#o#p#5}#p;'S#/d;'S;=`#6|<%lO#/d06j#0w]$i&j(Z!bT0/lOY#0nYZ&cZw#0nwx#1px!^#0n!^!_#3R!_#O#0n#O#P#1p#P#o#0n#o#p#3R#p;'S#0n;'S;=`#3x<%lO#0n05W#1wX$i&jT0/lOY#1pYZ&cZ!^#1p!^!_#2d!_#o#1p#o#p#2d#p;'S#1p;'S;=`#2{<%lO#1p0/l#2iST0/lOY#2dZ;'S#2d;'S;=`#2u<%lO#2d0/l#2xP;=`<%l#2d05W#3OP;=`<%l#1p01O#3YW(Z!bT0/lOY#3RZw#3Rwx#2dx#O#3R#O#P#2d#P;'S#3R;'S;=`#3r<%lO#3R01O#3uP;=`<%l#3R06j#3{P;=`<%l#0n05x#4X]$i&j(WpT0/lOY#4OYZ&cZr#4Ors#1ps!^#4O!^!_#5Q!_#O#4O#O#P#1p#P#o#4O#o#p#5Q#p;'S#4O;'S;=`#5w<%lO#4O00^#5XW(WpT0/lOY#5QZr#5Qrs#2ds#O#5Q#O#P#2d#P;'S#5Q;'S;=`#5q<%lO#5Q00^#5tP;=`<%l#5Q05x#5zP;=`<%l#4O01p#6WY(Wp(Z!bT0/lOY#5}Zr#5}rs#3Rsw#5}wx#5Qx#O#5}#O#P#2d#P;'S#5};'S;=`#6v<%lO#5}01p#6yP;=`<%l#5}07[#7PP;=`<%l#/d)3h#7ab$i&j$Q(Ch(Wp(Z!b!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;ZAt#8vb$Z#t$i&j(Wp(Z!b!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z'Ad#:Zp$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!3Y!P!Q%Z!Q![#<_![!^%Z!^!_*g!_!g%Z!g!h!4|!h#O%Z#O#P&c#P#R%Z#R#S#<_#S#U%Z#U#V#?i#V#X%Z#X#Y!4|#Y#b%Z#b#c#>_#c#d#Bq#d#l%Z#l#m#Es#m#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#<jk$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!3Y!P!Q%Z!Q![#<_![!^%Z!^!_*g!_!g%Z!g!h!4|!h#O%Z#O#P&c#P#R%Z#R#S#<_#S#X%Z#X#Y!4|#Y#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#>j_$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#?rd$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!R#AQ!R!S#AQ!S!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#AQ#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#A]f$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!R#AQ!R!S#AQ!S!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#AQ#S#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#Bzc$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!Y#DV!Y!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#DV#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#Dbe$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!Y#DV!Y!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#DV#S#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#E|g$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![#Ge![!^%Z!^!_*g!_!c%Z!c!i#Ge!i#O%Z#O#P&c#P#R%Z#R#S#Ge#S#T%Z#T#Z#Ge#Z#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#Gpi$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![#Ge![!^%Z!^!_*g!_!c%Z!c!i#Ge!i#O%Z#O#P&c#P#R%Z#R#S#Ge#S#T%Z#T#Z#Ge#Z#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z*)x#Il_!g$b$i&j$O)Lv(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z)[#Jv_al$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z04f#LS^h#)`#R-<U(Wp(Z!b$n7`OY*gZr*grs'}sw*gwx)rx!P*g!P!Q#MO!Q!^*g!^!_#Mt!_!`$ f!`#O*g#P;'S*g;'S;=`+Z<%lO*g(n#MXX$k&j(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g(El#M}Z#r(Ch(Wp(Z!bOY*gZr*grs'}sw*gwx)rx!_*g!_!`#Np!`#O*g#P;'S*g;'S;=`+Z<%lO*g(El#NyX$Q(Ch(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g(El$ oX#s(Ch(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g*)x$!ga#`*!Y$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`0z!`!a$#l!a#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(K[$#w_#k(Cl$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z*)x$%Vag!*r#s(Ch$f#|$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`$&[!`!a$'f!a#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$&g_#s(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$'qa#r(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`!a$(v!a#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$)R`#r(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(Kd$*`a(r(Ct$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!a%Z!a!b$+e!b#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$+p`$i&j#{(Ch(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z%#`$,}_!|$Ip$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z04f$.X_!S0,v$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(n$/]Z$i&jO!^$0O!^!_$0f!_#i$0O#i#j$0k#j#l$0O#l#m$2^#m#o$0O#o#p$0f#p;'S$0O;'S;=`$4i<%lO$0O(n$0VT_#S$i&jO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c#S$0kO_#S(n$0p[$i&jO!Q&c!Q![$1f![!^&c!_!c&c!c!i$1f!i#T&c#T#Z$1f#Z#o&c#o#p$3|#p;'S&c;'S;=`&w<%lO&c(n$1kZ$i&jO!Q&c!Q![$2^![!^&c!_!c&c!c!i$2^!i#T&c#T#Z$2^#Z#o&c#p;'S&c;'S;=`&w<%lO&c(n$2cZ$i&jO!Q&c!Q![$3U![!^&c!_!c&c!c!i$3U!i#T&c#T#Z$3U#Z#o&c#p;'S&c;'S;=`&w<%lO&c(n$3ZZ$i&jO!Q&c!Q![$0O![!^&c!_!c&c!c!i$0O!i#T&c#T#Z$0O#Z#o&c#p;'S&c;'S;=`&w<%lO&c#S$4PR!Q![$4Y!c!i$4Y#T#Z$4Y#S$4]S!Q![$4Y!c!i$4Y#T#Z$4Y#q#r$0f(n$4lP;=`<%l$0O#1[$4z_!Y#)l$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$6U`#x(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z+;p$7c_$i&j(Wp(Z!b(a+4QOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[$8qk$i&j(Wp(Z!b(T,2j$_#t(e$I[OY%ZYZ&cZr%Zrs&}st%Ztu$8buw%Zwx(rx}%Z}!O$:f!O!Q%Z!Q![$8b![!^%Z!^!_*g!_!c%Z!c!}$8b!}#O%Z#O#P&c#P#R%Z#R#S$8b#S#T%Z#T#o$8b#o#p*g#p$g%Z$g;'S$8b;'S;=`$<l<%lO$8b+d$:qk$i&j(Wp(Z!b$_#tOY%ZYZ&cZr%Zrs&}st%Ztu$:fuw%Zwx(rx}%Z}!O$:f!O!Q%Z!Q![$:f![!^%Z!^!_*g!_!c%Z!c!}$:f!}#O%Z#O#P&c#P#R%Z#R#S$:f#S#T%Z#T#o$:f#o#p*g#p$g%Z$g;'S$:f;'S;=`$<f<%lO$:f+d$<iP;=`<%l$:f07[$<oP;=`<%l$8b#Jf$<{X!_#Hb(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g,#x$=sa(y+JY$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p#q$+e#q;'S%Z;'S;=`+a<%lO%Z)>v$?V_!^(CdvBr$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z?O$@a_!q7`$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[$Aq|$i&j(Wp(Z!b'|0/l$]#t(T,2j(e$I[OX%ZXY+gYZ&cZ[+g[p%Zpq+gqr%Zrs&}st%ZtuEruw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Er![!^%Z!^!_*g!_!c%Z!c!}Er!}#O%Z#O#P&c#P#R%Z#R#SEr#S#T%Z#T#oEr#o#p*g#p$f%Z$f$g+g$g#BYEr#BY#BZ$A`#BZ$ISEr$IS$I_$A`$I_$JTEr$JT$JU$A`$JU$KVEr$KV$KW$A`$KW&FUEr&FU&FV$A`&FV;'SEr;'S;=`I|<%l?HTEr?HT?HU$A`?HUOEr07[$D|k$i&j(Wp(Z!b'}0/l$]#t(T,2j(e$I[OY%ZYZ&cZr%Zrs&}st%ZtuEruw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Er![!^%Z!^!_*g!_!c%Z!c!}Er!}#O%Z#O#P&c#P#R%Z#R#SEr#S#T%Z#T#oEr#o#p*g#p$g%Z$g;'SEr;'S;=`I|<%lOEr",
        tokenizers: [Eb, Ob, Bb, tb, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, Ib, new Xb("$S~RRtu[#O#Pg#S#T#|~_P#o#pb~gOx~~jVO#i!P#i#j!U#j#l!P#l#m!q#m;'S!P;'S;=`#v<%lO!P~!UO!U~~!XS!Q![!e!c!i!e#T#Z!e#o#p#Z~!hR!Q![!q!c!i!q#T#Z!q~!tR!Q![!}!c!i!}#T#Z!}~#QR!Q![!P!c!i!P#T#Z!P~#^R!Q![#g!c!i#g#T#Z#g~#jS!Q![#g!c!i#g#T#Z#g#q#r!P~#yP;=`<%l!P~$RO(c~~", 141, 340), new Xb("j~RQYZXz{^~^O(Q~~aP!P!Qd~iO(R~~", 25, 323)],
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
          get: bb => qb[bb] || -1
        }, {
          term: 343,
          get: bb => ub[bb] || -1
        }, {
          term: 95,
          get: bb => cb[bb] || -1
        }],
        tokenPrec: 15201
      });
    var Wb = Qb(56802),
      Db = Qb(56777),
      Ub = Qb(56779),
      Zb = Qb(56775);
    const nb = [(0, Zb.t)("function ${name}(${params}) {\n\t${}\n}", {
        label: "function",
        detail: "definition",
        type: "keyword"
      }), (0, Zb.t)("for (let ${index} = 0; ${index} < ${bound}; ${index}++) {\n\t${}\n}", {
        label: "for",
        detail: "loop",
        type: "keyword"
      }), (0, Zb.t)("for (let ${name} of ${collection}) {\n\t${}\n}", {
        label: "for",
        detail: "of loop",
        type: "keyword"
      }), (0, Zb.t)("do {\n\t${}\n} while (${})", {
        label: "do",
        detail: "loop",
        type: "keyword"
      }), (0, Zb.t)("while (${}) {\n\t${}\n}", {
        label: "while",
        detail: "loop",
        type: "keyword"
      }), (0, Zb.t)("try {\n\t${}\n} catch (${error}) {\n\t${}\n}", {
        label: "try",
        detail: "/ catch block",
        type: "keyword"
      }), (0, Zb.t)("if (${}) {\n\t${}\n}", {
        label: "if",
        detail: "block",
        type: "keyword"
      }), (0, Zb.t)("if (${}) {\n\t${}\n} else {\n\t${}\n}", {
        label: "if",
        detail: "/ else block",
        type: "keyword"
      }), (0, Zb.t)("class ${name} {\n\tconstructor(${params}) {\n\t\t${}\n\t}\n}", {
        label: "class",
        detail: "definition",
        type: "keyword"
      }), (0, Zb.t)('import {${names}} from "${module}"\n${}', {
        label: "import",
        detail: "named",
        type: "keyword"
      }), (0, Zb.t)('import ${name} from "${module}"\n${}', {
        label: "import",
        detail: "default",
        type: "keyword"
      })],
      vb = nb.concat([(0, Zb.t)("interface ${name} {\n\t${}\n}", {
        label: "interface",
        detail: "definition",
        type: "keyword"
      }), (0, Zb.t)("type ${name} = ${type}", {
        label: "type",
        detail: "definition",
        type: "keyword"
      }), (0, Zb.t)("enum ${name} {\n\t${}\n}", {
        label: "enum",
        detail: "definition",
        type: "keyword"
      })]),
      Rb = new Yb.q,
      db = new Set(["Script", "Block", "FunctionExpression", "FunctionDeclaration", "ArrowFunction", "MethodDeclaration", "ForStatement"]);

    function bL(bb) {
      return (Lb, Qb) => {
        let Yb = Lb.node.getChild("VariableDefinition");
        return Yb && Qb(Yb, bb), !0
      }
    }
    const LL = ["FunctionDeclaration"],
      QL = {
        FunctionDeclaration: bL("function"),
        ClassDeclaration: bL("class"),
        ClassExpression: () => !0,
        EnumDeclaration: bL("constant"),
        TypeAliasDeclaration: bL("type"),
        NamespaceDeclaration: bL("namespace"),
        VariableDefinition(bb, Lb) {
          bb.matchContext(LL) || Lb(bb, "variable")
        },
        TypeDefinition(bb, Lb) {
          Lb(bb, "type")
        },
        __proto__: null
      };

    function YL(bb, Lb) {
      let Qb = Rb.get(Lb);
      if (Qb) return Qb;
      let Vb = [],
        Hb = !0;

      function Sb(Lb, Qb) {
        let Yb = bb.sliceString(Lb.from, Lb.to);
        Vb.push({
          label: Yb,
          type: Qb
        })
      }
      return Lb.cursor(Yb.h.IncludeAnonymous).iterate((Lb => {
        if (Hb) Hb = !1;
        else if (Lb.name) {
          let bb = QL[Lb.name];
          if (bb && bb(Lb, Sb) || db.has(Lb.name)) return !1
        } else if (Lb.to - Lb.from > 8192) {
          for (let Qb of YL(bb, Lb.node)) Vb.push(Qb);
          return !1
        }
      })), Rb.set(Lb, Vb), Vb
    }
    const VL = /^[\w$\xa1-\uffff][\w$\d\xa1-\uffff]*$/,
      HL = ["TemplateString", "String", "RegExp", "LineComment", "BlockComment", "VariableDefinition", "TypeDefinition", "Label", "PropertyDefinition", "PropertyName", "PrivatePropertyDefinition", "PrivatePropertyName", "JSXText", "JSXAttributeValue", "JSXOpenTag", "JSXCloseTag", "JSXSelfClosingTag", ".", "?."];

    function SL(bb) {
      let Lb = (0, Wb._)(bb.state).resolveInner(bb.pos, -1);
      if (HL.indexOf(Lb.name) > -1) return null;
      let Qb = "VariableName" == Lb.name || Lb.to - Lb.from < 20 && VL.test(bb.state.sliceDoc(Lb.from, Lb.to));
      if (!Qb && !bb.explicit) return null;
      let Yb = [];
      for (let Vb = Lb; Vb; Vb = Vb.parent) db.has(Vb.name) && (Yb = Yb.concat(YL(bb.state.doc, Vb)));
      return {
        options: Yb,
        from: Qb ? Lb.from : bb.pos,
        validFor: VL
      }
    }
    const rL = Wb.h.define({
        name: "javascript",
        parser: yb.configure({
          props: [Wb.K.add({
            IfStatement: (0, Wb.l)({
              except: /^\s*({|else\b)/
            }),
            TryStatement: (0, Wb.l)({
              except: /^\s*({|catch\b|finally\b)/
            }),
            LabeledStatement: Wb.q,
            SwitchBody: bb => {
              let Lb = bb.textAfter,
                Qb = /^\s*\}/.test(Lb),
                Yb = /^\s*(case|default)\b/.test(Lb);
              return bb.baseIndent + (Qb ? 0 : Yb ? 1 : 2) * bb.unit
            },
            Block: (0, Wb.o)({
              closing: "}"
            }),
            ArrowFunction: bb => bb.baseIndent + bb.unit,
            "TemplateString BlockComment": () => null,
            "Statement Property": (0, Wb.l)({
              except: /^\s*{/
            }),
            JSXElement(bb) {
              let Lb = /^\s*<\//.test(bb.textAfter);
              return bb.lineIndent(bb.node.from) + (Lb ? 0 : bb.unit)
            },
            JSXEscape(bb) {
              let Lb = /\s*\}/.test(bb.textAfter);
              return bb.lineIndent(bb.node.from) + (Lb ? 0 : bb.unit)
            },
            "JSXOpenTag JSXSelfClosingTag": bb => bb.column(bb.node.from) + bb.unit
          }), Wb.A.add({
            "Block ClassBody SwitchBody EnumBody ObjectExpression ArrayExpression ObjectType": Wb.x,
            BlockComment: bb => ({
              from: bb.from + 2,
              to: bb.to - 2
            }),
            JSXElement(bb) {
              let Lb = bb.firstChild;
              if (!Lb || "JSXSelfClosingTag" == Lb.name) return null;
              let Qb = bb.lastChild;
              return {
                from: Lb.to,
                to: Qb.type.isError ? bb.to : Qb.from
              }
            },
            "JSXSelfClosingTag JSXOpenTag"(bb) {
              var Lb;
              let Qb = null === (Lb = bb.firstChild) || void 0 === Lb ? void 0 : Lb.nextSibling,
                Yb = bb.lastChild;
              return !Qb || Qb.type.isError ? null : {
                from: Qb.to,
                to: Yb.type.isError ? bb.to : Yb.from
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
      fL = {
        test: bb => /^JSX/.test(bb.name),
        facet: (0, Wb.n)({
          commentTokens: {
            block: {
              open: "{/*",
              close: "*/}"
            }
          }
        })
      },
      mL = rL.configure({
        dialect: "ts"
      }, "typescript"),
      AL = rL.configure({
        dialect: "jsx",
        props: [Wb.U.add((bb => bb.isTop ? [fL] : void 0))]
      }),
      FL = rL.configure({
        dialect: "jsx ts",
        props: [Wb.U.add((bb => bb.isTop ? [fL] : void 0))]
      }, "typescript");
    let wL = bb => ({
      label: bb,
      type: "keyword"
    });
    const XL = "break case const continue default delete export extends false finally in instanceof let new return static super switch this throw true typeof var yield".split(" ").map(wL),
      GL = XL.concat(["declare", "implements", "private", "protected", "public"].map(wL));

    function TL() {
      let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        Lb = bb.jsx ? bb.typescript ? FL : AL : bb.typescript ? mL : rL,
        Qb = bb.typescript ? vb.concat(GL) : nb.concat(XL);
      return new Wb.i(Lb, [rL.data.of({
        autocomplete: (0, Zb.p)(HL, (0, Zb.m)(Qb))
      }), rL.data.of({
        autocomplete: SL
      }), bb.jsx ? aL : []])
    }

    function kL(bb, Lb) {
      let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : bb.length;
      for (let Yb = null === Lb || void 0 === Lb ? void 0 : Lb.firstChild; Yb; Yb = Yb.nextSibling)
        if ("JSXIdentifier" == Yb.name || "JSXBuiltin" == Yb.name || "JSXNamespacedName" == Yb.name || "JSXMemberExpression" == Yb.name) return bb.sliceString(Yb.from, Math.min(Yb.to, Qb));
      return ""
    }
    const iL = "object" == typeof navigator && /Android\b/.test(navigator.userAgent),
      aL = Ub.g.inputHandler.of(((bb, Lb, Qb, Yb, Vb) => {
        if ((iL ? bb.composing : bb.compositionStarted) || bb.state.readOnly || Lb != Qb || ">" != Yb && "/" != Yb || !rL.isActiveAt(bb.state, Lb, -1)) return !1;
        let Hb = Vb(),
          {
            state: Sb
          } = Hb,
          rb = Sb.changeByRange((bb => {
            var Lb;
            let Qb, {
                head: Vb
              } = bb,
              Hb = (0, Wb._)(Sb).resolveInner(Vb - 1, -1);
            if ("JSXStartTag" == Hb.name && (Hb = Hb.parent), Sb.doc.sliceString(Vb - 1, Vb) != Yb || "JSXAttributeValue" == Hb.name && Hb.to > Vb);
            else {
              if (">" == Yb && "JSXFragmentTag" == Hb.name) return {
                range: bb,
                changes: {
                  from: Vb,
                  insert: "</>"
                }
              };
              if ("/" == Yb && "JSXStartCloseTag" == Hb.name) {
                let bb = Hb.parent,
                  Yb = bb.parent;
                if (Yb && bb.from == Vb - 2 && ((Qb = kL(Sb.doc, Yb.firstChild, Vb)) || "JSXFragmentTag" == (null === (Lb = Yb.firstChild) || void 0 === Lb ? void 0 : Lb.name))) {
                  let bb = `${Qb}>`;
                  return {
                    range: Db.l.cursor(Vb + bb.length, -1),
                    changes: {
                      from: Vb,
                      insert: bb
                    }
                  }
                }
              } else if (">" == Yb) {
                let Lb = function(bb) {
                  for (;;) {
                    if ("JSXOpenTag" == bb.name || "JSXSelfClosingTag" == bb.name || "JSXFragmentTag" == bb.name) return bb;
                    if ("JSXEscape" == bb.name || !bb.parent) return null;
                    bb = bb.parent
                  }
                }(Hb);
                if (Lb && "JSXOpenTag" == Lb.name && !/^\/?>|^<\//.test(Sb.doc.sliceString(Vb, Vb + 2)) && (Qb = kL(Sb.doc, Lb, Vb))) return {
                  range: bb,
                  changes: {
                    from: Vb,
                    insert: `</${Qb}>`
                  }
                }
              }
            }
            return {
              range: bb
            }
          }));
        return !rb.changes.empty && (bb.dispatch([Hb, Sb.update(rb, {
          userEvent: "input.complete",
          scrollIntoView: !0
        })]), !0)
      }))
  },
  56802: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      A: () => Zb,
      D: () => ib,
      G: () => Mb,
      J: () => jb,
      K: () => Eb,
      L: () => Db,
      N: () => ob,
      R: () => pb,
      S: () => uL,
      U: () => Fb,
      W: () => PL,
      X: () => kb,
      _: () => Tb,
      c: () => NL,
      f: () => Ib,
      h: () => Gb,
      i: () => eb,
      k: () => hL,
      l: () => yb,
      m: () => eL,
      n: () => Ab,
      o: () => qb,
      q: () => cb,
      t: () => aL,
      x: () => nb,
      z: () => mL
    });
    var Yb, Vb = Qb(56805),
      Hb = Qb(56777),
      Sb = Qb(56779),
      rb = Qb(56811),
      fb = Qb(56787);
    const mb = new Vb.l;

    function Ab(bb) {
      return Hb.r.define({
        combine: bb ? Lb => Lb.concat(bb) : void 0
      })
    }
    const Fb = new Vb.l;
    class wb {
      constructor(bb, Lb) {
        let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [],
          Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
        this.data = bb, this.name = Yb, Hb.o.prototype.hasOwnProperty("tree") || Object.defineProperty(Hb.o.prototype, "tree", {
          get() {
            return Tb(this)
          }
        }), this.parser = Lb, this.extension = [Jb.of(this), Hb.o.languageData.of(((bb, Lb, Qb) => {
          let Yb = Xb(bb, Lb, Qb),
            Vb = Yb.type.prop(mb);
          if (!Vb) return [];
          let Hb = bb.facet(Vb),
            Sb = Yb.type.prop(Fb);
          if (Sb) {
            let Vb = Yb.resolve(Lb - Yb.from, Qb);
            for (let Lb of Sb)
              if (Lb.test(Vb, bb)) {
                let Qb = bb.facet(Lb.facet);
                return "replace" == Lb.type ? Qb : Qb.concat(Hb)
              }
          }
          return Hb
        }))].concat(Qb)
      }
      isActiveAt(bb, Lb) {
        return Xb(bb, Lb, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1).type.prop(mb) == this.data
      }
      findRegions(bb) {
        let Lb = bb.facet(Jb);
        if ((null === Lb || void 0 === Lb ? void 0 : Lb.data) == this.data) return [{
          from: 0,
          to: bb.doc.length
        }];
        if (!Lb || !Lb.allowsNesting) return [];
        let Qb = [],
          Yb = (bb, Lb) => {
            if (bb.prop(mb) == this.data) return void Qb.push({
              from: Lb,
              to: Lb + bb.length
            });
            let Hb = bb.prop(Vb.l.mounted);
            if (Hb) {
              if (Hb.tree.prop(mb) == this.data) {
                if (Hb.overlay)
                  for (let bb of Hb.overlay) Qb.push({
                    from: bb.from + Lb,
                    to: bb.to + Lb
                  });
                else Qb.push({
                  from: Lb,
                  to: Lb + bb.length
                });
                return
              }
              if (Hb.overlay) {
                let bb = Qb.length;
                if (Yb(Hb.tree, Hb.overlay[0].from + Lb), Qb.length > bb) return
              }
            }
            for (let Qb = 0; Qb < bb.children.length; Qb++) {
              let Hb = bb.children[Qb];
              Hb instanceof Vb.w && Yb(Hb, bb.positions[Qb] + Lb)
            }
          };
        return Yb(Tb(bb), 0), Qb
      }
      get allowsNesting() {
        return !0
      }
    }

    function Xb(bb, Lb, Qb) {
      let Yb = bb.facet(Jb),
        Hb = Tb(bb).topNode;
      if (!Yb || Yb.allowsNesting)
        for (let Sb = Hb; Sb; Sb = Sb.enter(Lb, Qb, Vb.h.ExcludeBuffers | Vb.h.EnterBracketed)) Sb.type.isTop && (Hb = Sb);
      return Hb
    }
    wb.setState = Hb.G.define();
    class Gb extends wb {
      constructor(bb, Lb, Qb) {
        super(bb, Lb, [], Qb), this.parser = Lb
      }
      static define(bb) {
        let Lb = Ab(bb.languageData);
        return new Gb(Lb, bb.parser.configure({
          props: [mb.add((bb => bb.isTop ? Lb : void 0))]
        }), bb.name)
      }
      configure(bb, Lb) {
        return new Gb(this.data, this.parser.configure(bb), Lb || this.name)
      }
      get allowsNesting() {
        return this.parser.hasWrappers()
      }
    }

    function Tb(bb) {
      let Lb = bb.field(wb.state, !1);
      return Lb ? Lb.tree : Vb.w.empty
    }

    function kb(bb) {
      let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : bb.doc.length;
      var Qb;
      return (null === (Qb = bb.field(wb.state, !1)) || void 0 === Qb ? void 0 : Qb.context.isDone(Lb)) || !1
    }

    function ib(bb) {
      let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : bb.viewport.to,
        Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 100,
        Yb = function(bb, Lb) {
          let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 50;
          var Yb;
          let Vb = null === (Yb = bb.field(wb.state, !1)) || void 0 === Yb ? void 0 : Yb.context;
          if (!Vb) return null;
          let Hb = Vb.viewport;
          Vb.updateViewport({
            from: 0,
            to: Lb
          });
          let Sb = Vb.isDone(Lb) || Vb.work(Qb, Lb) ? Vb.tree : null;
          return Vb.updateViewport(Hb), Sb
        }(bb.state, Lb, Qb);
      return Yb != Tb(bb.state) && bb.dispatch({}), !!Yb
    }
    class ab {
      constructor(bb) {
        this.doc = bb, this.cursorPos = 0, this.string = "", this.cursor = bb.iter()
      }
      get length() {
        return this.doc.length
      }
      syncTo(bb) {
        return this.string = this.cursor.next(bb - this.cursorPos).value, this.cursorPos = bb + this.string.length, this.cursorPos - this.string.length
      }
      chunk(bb) {
        return this.syncTo(bb), this.string
      }
      get lineChunks() {
        return !0
      }
      read(bb, Lb) {
        let Qb = this.cursorPos - this.string.length;
        return bb < Qb || Lb >= this.cursorPos ? this.doc.sliceString(bb, Lb) : this.string.slice(bb - Qb, Lb - Qb)
      }
    }
    let lb = null;
    class Nb {
      constructor(bb, Lb) {
        let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [],
          Yb = arguments.length > 3 ? arguments[3] : void 0,
          Vb = arguments.length > 4 ? arguments[4] : void 0,
          Hb = arguments.length > 5 ? arguments[5] : void 0,
          Sb = arguments.length > 6 ? arguments[6] : void 0,
          rb = arguments.length > 7 ? arguments[7] : void 0;
        this.parser = bb, this.state = Lb, this.fragments = Qb, this.tree = Yb, this.treeLen = Vb, this.viewport = Hb, this.skipped = Sb, this.scheduleOn = rb, this.parse = null, this.tempSkipped = []
      }
      static create(bb, Lb, Qb) {
        return new Nb(bb, Lb, [], Vb.w.empty, 0, Qb, [], null)
      }
      startParse() {
        return this.parser.startParse(new ab(this.state.doc), this.fragments)
      }
      work(bb, Lb) {
        return null != Lb && Lb >= this.state.doc.length && (Lb = void 0), this.tree != Vb.w.empty && this.isDone(null !== Lb && void 0 !== Lb ? Lb : this.state.doc.length) ? (this.takeTree(), !0) : this.withContext((() => {
          var Qb;
          if ("number" == typeof bb) {
            let Lb = Date.now() + bb;
            bb = () => Date.now() > Lb
          }
          for (this.parse || (this.parse = this.startParse()), null != Lb && (null == this.parse.stoppedAt || this.parse.stoppedAt > Lb) && Lb < this.state.doc.length && this.parse.stopAt(Lb);;) {
            let Yb = this.parse.advance();
            if (Yb) {
              if (this.fragments = this.withoutTempSkipped(Vb.v.addTree(Yb, this.fragments, null != this.parse.stoppedAt)), this.treeLen = null !== (Qb = this.parse.stoppedAt) && void 0 !== Qb ? Qb : this.state.doc.length, this.tree = Yb, this.parse = null, !(this.treeLen < (null !== Lb && void 0 !== Lb ? Lb : this.state.doc.length))) return !0;
              this.parse = this.startParse()
            }
            if (bb()) return !1
          }
        }))
      }
      takeTree() {
        let bb, Lb;
        this.parse && (bb = this.parse.parsedPos) >= this.treeLen && ((null == this.parse.stoppedAt || this.parse.stoppedAt > bb) && this.parse.stopAt(bb), this.withContext((() => {
          for (; !(Lb = this.parse.advance()););
        })), this.treeLen = bb, this.tree = Lb, this.fragments = this.withoutTempSkipped(Vb.v.addTree(this.tree, this.fragments, !0)), this.parse = null)
      }
      withContext(bb) {
        let Lb = lb;
        lb = this;
        try {
          return bb()
        } finally {
          lb = Lb
        }
      }
      withoutTempSkipped(bb) {
        for (let Lb; Lb = this.tempSkipped.pop();) bb = sb(bb, Lb.from, Lb.to);
        return bb
      }
      changes(bb, Lb) {
        let {
          fragments: Qb,
          tree: Yb,
          treeLen: Hb,
          viewport: Sb,
          skipped: rb
        } = this;
        if (this.takeTree(), !bb.empty) {
          let Lb = [];
          if (bb.iterChangedRanges(((bb, Qb, Yb, Vb) => Lb.push({
              fromA: bb,
              toA: Qb,
              fromB: Yb,
              toB: Vb
            }))), Qb = Vb.v.applyChanges(Qb, Lb), Yb = Vb.w.empty, Hb = 0, Sb = {
              from: bb.mapPos(Sb.from, -1),
              to: bb.mapPos(Sb.to, 1)
            }, this.skipped.length) {
            rb = [];
            for (let Lb of this.skipped) {
              let Qb = bb.mapPos(Lb.from, 1),
                Yb = bb.mapPos(Lb.to, -1);
              Qb < Yb && rb.push({
                from: Qb,
                to: Yb
              })
            }
          }
        }
        return new Nb(this.parser, Lb, Qb, Yb, Hb, Sb, rb, this.scheduleOn)
      }
      updateViewport(bb) {
        if (this.viewport.from == bb.from && this.viewport.to == bb.to) return !1;
        this.viewport = bb;
        let Lb = this.skipped.length;
        for (let Qb = 0; Qb < this.skipped.length; Qb++) {
          let {
            from: Lb,
            to: Yb
          } = this.skipped[Qb];
          Lb < bb.to && Yb > bb.from && (this.fragments = sb(this.fragments, Lb, Yb), this.skipped.splice(Qb--, 1))
        }
        return !(this.skipped.length >= Lb) && (this.reset(), !0)
      }
      reset() {
        this.parse && (this.takeTree(), this.parse = null)
      }
      skipUntilInView(bb, Lb) {
        this.skipped.push({
          from: bb,
          to: Lb
        })
      }
      static getSkippingParser(bb) {
        return new class extends Vb.t {
          createParse(Lb, Qb, Yb) {
            let Hb = Yb[0].from,
              Sb = Yb[Yb.length - 1].to;
            return {
              parsedPos: Hb,
              advance() {
                let Lb = lb;
                if (Lb) {
                  for (let bb of Yb) Lb.tempSkipped.push(bb);
                  bb && (Lb.scheduleOn = Lb.scheduleOn ? Promise.all([Lb.scheduleOn, bb]) : bb)
                }
                return this.parsedPos = Sb, new Vb.w(Vb.p.none, [], [], Sb - Hb)
              },
              stoppedAt: null,
              stopAt() {}
            }
          }
        }
      }
      isDone(bb) {
        bb = Math.min(bb, this.state.doc.length);
        let Lb = this.fragments;
        return this.treeLen >= bb && Lb.length && 0 == Lb[0].from && Lb[0].to >= bb
      }
      static get() {
        return lb
      }
    }

    function sb(bb, Lb, Qb) {
      return Vb.v.applyChanges(bb, [{
        fromA: Lb,
        toA: Qb,
        fromB: Lb,
        toB: Qb
      }])
    }
    class xb {
      constructor(bb) {
        this.context = bb, this.tree = bb.tree
      }
      apply(bb) {
        if (!bb.docChanged && this.tree == this.context.tree) return this;
        let Lb = this.context.changes(bb.changes, bb.state),
          Qb = this.context.treeLen == bb.startState.doc.length ? void 0 : Math.max(bb.changes.mapPos(this.context.treeLen), Lb.viewport.to);
        return Lb.work(20, Qb) || Lb.takeTree(), new xb(Lb)
      }
      static init(bb) {
        let Lb = Math.min(3e3, bb.doc.length),
          Qb = Nb.create(bb.facet(Jb).parser, bb, {
            from: 0,
            to: Lb
          });
        return Qb.work(20, Lb) || Qb.takeTree(), new xb(Qb)
      }
    }
    wb.state = Hb.K.define({
      create: xb.init,
      update(bb, Lb) {
        for (let Qb of Lb.effects)
          if (Qb.is(wb.setState)) return Qb.value;
        return Lb.startState.facet(Jb) != Lb.state.facet(Jb) ? xb.init(Lb.state) : bb.apply(Lb)
      }
    });
    let zb = bb => {
      let Lb = setTimeout((() => bb()), 500);
      return () => clearTimeout(Lb)
    };
    "undefined" != typeof requestIdleCallback && (zb = bb => {
      let Lb = -1,
        Qb = setTimeout((() => {
          Lb = requestIdleCallback(bb, {
            timeout: 400
          })
        }), 100);
      return () => Lb < 0 ? clearTimeout(Qb) : cancelIdleCallback(Lb)
    });
    const Pb = "undefined" != typeof navigator && (null === (Yb = navigator.scheduling) || void 0 === Yb ? void 0 : Yb.isInputPending) ? () => navigator.scheduling.isInputPending() : null,
      gb = Sb.k.fromClass(class {
        constructor(bb) {
          this.view = bb, this.working = null, this.workScheduled = 0, this.chunkEnd = -1, this.chunkBudget = -1, this.work = this.work.bind(this), this.scheduleWork()
        }
        update(bb) {
          let Lb = this.view.state.field(wb.state).context;
          (Lb.updateViewport(bb.view.viewport) || this.view.viewport.to > Lb.treeLen) && this.scheduleWork(), (bb.docChanged || bb.selectionSet) && (this.view.hasFocus && (this.chunkBudget += 50), this.scheduleWork()), this.checkAsyncSchedule(Lb)
        }
        scheduleWork() {
          if (this.working) return;
          let {
            state: bb
          } = this.view, Lb = bb.field(wb.state);
          Lb.tree == Lb.context.tree && Lb.context.isDone(bb.doc.length) || (this.working = zb(this.work))
        }
        work(bb) {
          this.working = null;
          let Lb = Date.now();
          if (this.chunkEnd < Lb && (this.chunkEnd < 0 || this.view.hasFocus) && (this.chunkEnd = Lb + 3e4, this.chunkBudget = 3e3), this.chunkBudget <= 0) return;
          let {
            state: Qb,
            viewport: {
              to: Yb
            }
          } = this.view, Vb = Qb.field(wb.state);
          if (Vb.tree == Vb.context.tree && Vb.context.isDone(Yb + 1e5)) return;
          let Hb = Date.now() + Math.min(this.chunkBudget, 100, bb && !Pb ? Math.max(25, bb.timeRemaining() - 5) : 1e9),
            Sb = Vb.context.treeLen < Yb && Qb.doc.length > Yb + 1e3,
            rb = Vb.context.work((() => Pb && Pb() || Date.now() > Hb), Yb + (Sb ? 0 : 1e5));
          this.chunkBudget -= Date.now() - Lb, (rb || this.chunkBudget <= 0) && (Vb.context.takeTree(), this.view.dispatch({
            effects: wb.setState.of(new xb(Vb.context))
          })), this.chunkBudget > 0 && (!rb || Sb) && this.scheduleWork(), this.checkAsyncSchedule(Vb.context)
        }
        checkAsyncSchedule(bb) {
          bb.scheduleOn && (this.workScheduled++, bb.scheduleOn.then((() => this.scheduleWork())).catch((bb => (0, Sb.S)(this.view.state, bb))).then((() => this.workScheduled--)), bb.scheduleOn = null)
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
      Jb = Hb.r.define({
        combine: bb => bb.length ? bb[0] : null,
        enables: bb => [wb.state, gb, Sb.g.contentAttributes.compute([bb], (Lb => {
          let Qb = Lb.facet(bb);
          return Qb && Qb.name ? {
            "data-language": Qb.name
          } : {}
        }))]
      });
    class eb {
      constructor(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        this.language = bb, this.support = Lb, this.extension = [bb, Lb]
      }
    }
    const Kb = Hb.r.define(),
      pb = Hb.r.define({
        combine: bb => {
          if (!bb.length) return "  ";
          let Lb = bb[0];
          if (!Lb || /\S/.test(Lb) || Array.from(Lb).some((bb => bb != Lb[0]))) throw new Error("Invalid indent unit: " + JSON.stringify(bb[0]));
          return Lb
        }
      });

    function Mb(bb) {
      let Lb = bb.facet(pb);
      return 9 == Lb.charCodeAt(0) ? bb.tabSize * Lb.length : Lb.length
    }

    function ob(bb, Lb) {
      let Qb = "",
        Yb = bb.tabSize,
        Vb = bb.facet(pb)[0];
      if ("\t" == Vb) {
        for (; Lb >= Yb;) Qb += "\t", Lb -= Yb;
        Vb = " "
      }
      for (let Hb = 0; Hb < Lb; Hb++) Qb += Vb;
      return Qb
    }

    function jb(bb, Lb) {
      bb instanceof Hb.o && (bb = new Ib(bb));
      for (let Yb of bb.state.facet(Kb)) {
        let Qb = Yb(bb, Lb);
        if (void 0 !== Qb) return Qb
      }
      let Qb = Tb(bb.state);
      return Qb.length >= Lb ? function(bb, Lb, Qb) {
        let Yb = Lb.resolveStack(Qb),
          Vb = Lb.resolveInner(Qb, -1).resolve(Qb, 0).enterUnfinishedNodesBefore(Qb);
        if (Vb != Yb.node) {
          let bb = [];
          for (let Lb = Vb; Lb && !(Lb.from < Yb.node.from || Lb.to > Yb.node.to || Lb.from == Yb.node.from && Lb.type == Yb.node.type); Lb = Lb.parent) bb.push(Lb);
          for (let Lb = bb.length - 1; Lb >= 0; Lb--) Yb = {
            node: bb[Lb],
            next: Yb
          }
        }
        return Ob(Yb, bb, Qb)
      }(bb, Qb, Lb) : null
    }
    class Ib {
      constructor(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.state = bb, this.options = Lb, this.unit = Mb(bb)
      }
      lineAt(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          Qb = this.state.doc.lineAt(bb),
          {
            simulateBreak: Yb,
            simulateDoubleBreak: Vb
          } = this.options;
        return null != Yb && Yb >= Qb.from && Yb <= Qb.to ? Vb && Yb == bb ? {
          text: "",
          from: bb
        } : (Lb < 0 ? Yb < bb : Yb <= bb) ? {
          text: Qb.text.slice(Yb - Qb.from),
          from: Yb
        } : {
          text: Qb.text.slice(0, Yb - Qb.from),
          from: Qb.from
        } : Qb
      }
      textAfterPos(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        if (this.options.simulateDoubleBreak && bb == this.options.simulateBreak) return "";
        let {
          text: Qb,
          from: Yb
        } = this.lineAt(bb, Lb);
        return Qb.slice(bb - Yb, Math.min(Qb.length, bb + 100 - Yb))
      }
      column(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          {
            text: Qb,
            from: Yb
          } = this.lineAt(bb, Lb),
          Vb = this.countColumn(Qb, bb - Yb),
          Hb = this.options.overrideIndentation ? this.options.overrideIndentation(Yb) : -1;
        return Hb > -1 && (Vb += Hb - this.countColumn(Qb, Qb.search(/\S|$/))), Vb
      }
      countColumn(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : bb.length;
        return (0, Hb.cb)(bb, this.state.tabSize, Lb)
      }
      lineIndent(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          {
            text: Qb,
            from: Yb
          } = this.lineAt(bb, Lb),
          Vb = this.options.overrideIndentation;
        if (Vb) {
          let bb = Vb(Yb);
          if (bb > -1) return bb
        }
        return this.countColumn(Qb, Qb.search(/\S|$/))
      }
      get simulatedBreak() {
        return this.options.simulateBreak || null
      }
    }
    const Eb = new Vb.l;

    function Ob(bb, Lb, Qb) {
      for (let Yb = bb; Yb; Yb = Yb.next) {
        let bb = Bb(Yb.node);
        if (bb) return bb(tb.create(Lb, Qb, Yb))
      }
      return 0
    }

    function Bb(bb) {
      let Lb = bb.type.prop(Eb);
      if (Lb) return Lb;
      let Qb, Yb = bb.firstChild;
      if (Yb && (Qb = Yb.type.prop(Vb.l.closedBy))) {
        let Lb = bb.lastChild,
          Yb = Lb && Qb.indexOf(Lb.name) > -1;
        return bb => ub(bb, !0, 1, void 0, Yb && ! function(bb) {
          return bb.pos == bb.options.simulateBreak && bb.options.simulateDoubleBreak
        }(bb) ? Lb.from : void 0)
      }
      return null == bb.parent ? hb : null
    }

    function hb() {
      return 0
    }
    class tb extends Ib {
      constructor(bb, Lb, Qb) {
        super(bb.state, bb.options), this.base = bb, this.pos = Lb, this.context = Qb
      }
      get node() {
        return this.context.node
      }
      static create(bb, Lb, Qb) {
        return new tb(bb, Lb, Qb)
      }
      get textAfter() {
        return this.textAfterPos(this.pos)
      }
      get baseIndent() {
        return this.baseIndentFor(this.node)
      }
      baseIndentFor(bb) {
        let Lb = this.state.doc.lineAt(bb.from);
        for (;;) {
          let Qb = bb.resolve(Lb.from);
          for (; Qb.parent && Qb.parent.from == Qb.from;) Qb = Qb.parent;
          if (Cb(Qb, bb)) break;
          Lb = this.state.doc.lineAt(Qb.from)
        }
        return this.lineIndent(Lb.from)
      }
      continue () {
        return Ob(this.context.next, this.base, this.pos)
      }
    }

    function Cb(bb, Lb) {
      for (let Qb = Lb; Qb; Qb = Qb.parent)
        if (bb == Qb) return !0;
      return !1
    }

    function qb(bb) {
      let {
        closing: Lb,
        align: Qb = !0,
        units: Yb = 1
      } = bb;
      return bb => ub(bb, Qb, Yb, Lb)
    }

    function ub(bb, Lb, Qb, Yb, Vb) {
      let Hb = bb.textAfter,
        Sb = Hb.match(/^\s*/)[0].length,
        rb = Yb && Hb.slice(Sb, Sb + Yb.length) == Yb || Vb == bb.pos + Sb,
        fb = Lb ? function(bb) {
          let Lb = bb.node,
            Qb = Lb.childAfter(Lb.from),
            Yb = Lb.lastChild;
          if (!Qb) return null;
          let Vb = bb.options.simulateBreak,
            Hb = bb.state.doc.lineAt(Qb.from),
            Sb = null == Vb || Vb <= Hb.from ? Hb.to : Math.min(Hb.to, Vb);
          for (let rb = Qb.to;;) {
            let bb = Lb.childAfter(rb);
            if (!bb || bb == Yb) return null;
            if (!bb.type.isSkipped) {
              if (bb.from >= Sb) return null;
              let Lb = /^ */.exec(Hb.text.slice(Qb.to - Hb.from))[0].length;
              return {
                from: Qb.from,
                to: Qb.to + Lb
              }
            }
            rb = bb.to
          }
        }(bb) : null;
      return fb ? rb ? bb.column(fb.from) : bb.column(fb.to) : bb.baseIndent + (rb ? 0 : bb.unit * Qb)
    }
    const cb = bb => bb.baseIndent;

    function yb() {
      let {
        except: bb,
        units: Lb = 1
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return Qb => {
        let Yb = bb && bb.test(Qb.textAfter);
        return Qb.baseIndent + (Yb ? 0 : Lb * Qb.unit)
      }
    }
    const Wb = 200;

    function Db() {
      return Hb.o.transactionFilter.of((bb => {
        if (!bb.docChanged || !bb.isUserEvent("input.type") && !bb.isUserEvent("input.complete")) return bb;
        let Lb = bb.startState.languageDataAt("indentOnInput", bb.startState.selection.main.head);
        if (!Lb.length) return bb;
        let Qb = bb.newDoc,
          {
            head: Yb
          } = bb.newSelection.main,
          Vb = Qb.lineAt(Yb);
        if (Yb > Vb.from + Wb) return bb;
        let Hb = Qb.sliceString(Vb.from, Yb);
        if (!Lb.some((bb => bb.test(Hb)))) return bb;
        let {
          state: Sb
        } = bb, rb = -1, fb = [];
        for (let {
            head: mb
          }
          of Sb.selection.mk) {
          let bb = Sb.doc.lineAt(mb);
          if (bb.from == rb) continue;
          rb = bb.from;
          let Lb = jb(Sb, bb.from);
          if (null == Lb) continue;
          let Qb = /^\s*/.exec(bb.text)[0],
            Yb = ob(Sb, Lb);
          Qb != Yb && fb.push({
            from: bb.from,
            to: bb.from + Qb.length,
            insert: Yb
          })
        }
        return fb.length ? [bb, {
          changes: fb,
          sequential: !0
        }] : bb
      }))
    }
    const Ub = Hb.r.define(),
      Zb = new Vb.l;

    function nb(bb) {
      let Lb = bb.firstChild,
        Qb = bb.lastChild;
      return Lb && Lb.to < Qb.from ? {
        from: Lb.to,
        to: Qb.type.isError ? bb.to : Qb.from
      } : null
    }

    function vb(bb) {
      let Lb = bb.lastChild;
      return Lb && Lb.to == bb.to && Lb.type.isError
    }

    function Rb(bb, Lb, Qb) {
      for (let Yb of bb.facet(Ub)) {
        let Vb = Yb(bb, Lb, Qb);
        if (Vb) return Vb
      }
      return function(bb, Lb, Qb) {
        let Yb = Tb(bb);
        if (Yb.length < Qb) return null;
        let Vb = null;
        for (let Hb = Yb.resolveStack(Qb, 1); Hb; Hb = Hb.next) {
          let Sb = Hb.node;
          if (Sb.to <= Qb || Sb.from > Qb) continue;
          if (Vb && Sb.from < Lb) break;
          let rb = Sb.type.prop(Zb);
          if (rb && (Sb.to < Yb.length - 50 || Yb.length == bb.doc.length || !vb(Sb))) {
            let Yb = rb(Sb, bb);
            Yb && Yb.from <= Qb && Yb.from >= Lb && Yb.to > Qb && (Vb = Yb)
          }
        }
        return Vb
      }(bb, Lb, Qb)
    }

    function db(bb, Lb) {
      let Qb = Lb.mapPos(bb.from, 1),
        Yb = Lb.mapPos(bb.to, -1);
      return Qb >= Yb ? void 0 : {
        from: Qb,
        to: Yb
      }
    }
    const bL = Hb.G.define({
        map: db
      }),
      LL = Hb.G.define({
        map: db
      });

    function QL(bb) {
      let Lb = [];
      for (let {
          head: Qb
        }
        of bb.state.selection.mk) Lb.some((bb => bb.from <= Qb && bb.to >= Qb)) || Lb.push(bb.lineBlockAt(Qb));
      return Lb
    }
    const YL = Hb.K.define({
      create: () => Sb.c.none,
      update(bb, Lb) {
        Lb.isUserEvent("delete") && Lb.changes.iterChangedRanges(((Lb, Qb) => bb = VL(bb, Lb, Qb))), bb = bb.map(Lb.changes);
        for (let Qb of Lb.effects)
          if (Qb.is(bL) && !SL(bb, Qb.value.from, Qb.value.to)) {
            let {
              preparePlaceholder: Yb
            } = Lb.state.facet(FL), Vb = Yb ? Sb.c.replace({
              widget: new TL(Yb(Lb.state, Qb.value))
            }) : GL;
            bb = bb.update({
              add: [Vb.range(Qb.value.from, Qb.value.to)]
            })
          } else Qb.is(LL) && (bb = bb.update({
            filter: (bb, Lb) => Qb.value.from != bb || Qb.value.to != Lb,
            filterFrom: Qb.value.from,
            filterTo: Qb.value.to
          }));
        return Lb.selection && (bb = VL(bb, Lb.selection.main.head)), bb
      },
      provide: bb => Sb.g.nQ.from(bb),
      toJSON(bb, Lb) {
        let Qb = [];
        return bb.between(0, Lb.doc.length, ((bb, Lb) => {
          Qb.push(bb, Lb)
        })), Qb
      },
      fromJSON(bb) {
        if (!Array.isArray(bb) || bb.length % 2) throw new RangeError("Invalid JSON for fold state");
        let Lb = [];
        for (let Qb = 0; Qb < bb.length;) {
          let Yb = bb[Qb++],
            Vb = bb[Qb++];
          if ("number" != typeof Yb || "number" != typeof Vb) throw new RangeError("Invalid JSON for fold state");
          Lb.push(GL.range(Yb, Vb))
        }
        return Sb.c.set(Lb, !0)
      }
    });

    function VL(bb, Lb) {
      let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Lb,
        Yb = !1;
      return bb.between(Lb, Qb, ((bb, Vb) => {
        bb < Qb && Vb > Lb && (Yb = !0)
      })), Yb ? bb.update({
        filterFrom: Lb,
        filterTo: Qb,
        filter: (bb, Yb) => bb >= Qb || Yb <= Lb
      }) : bb
    }

    function HL(bb, Lb, Qb) {
      var Yb;
      let Vb = null;
      return null === (Yb = bb.field(YL, !1)) || void 0 === Yb || Yb.between(Lb, Qb, ((bb, Lb) => {
        (!Vb || Vb.from > bb) && (Vb = {
          from: bb,
          to: Lb
        })
      })), Vb
    }

    function SL(bb, Lb, Qb) {
      let Yb = !1;
      return bb.between(Lb, Lb, ((bb, Vb) => {
        bb == Lb && Vb == Qb && (Yb = !0)
      })), Yb
    }

    function rL(bb, Lb) {
      return bb.field(YL, !1) ? Lb : Lb.concat(Hb.G.appendConfig.of(wL()))
    }

    function fL(bb, Lb) {
      let Qb = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
        Yb = bb.state.doc.lineAt(Lb.from).number,
        Vb = bb.state.doc.lineAt(Lb.to).number;
      return Sb.g.announce.of(`${bb.state.phrase(Qb?"Folded lines":"Unfolded lines")} ${Yb} ${bb.state.phrase("to")} ${Vb}.`)
    }
    const mL = [{
        key: "Ctrl-Shift-[",
        mac: "Cmd-Alt-[",
        run: bb => {
          for (let Lb of QL(bb)) {
            let Qb = Rb(bb.state, Lb.from, Lb.to);
            if (Qb) return bb.dispatch({
              effects: rL(bb.state, [bL.of(Qb), fL(bb, Qb)])
            }), !0
          }
          return !1
        }
      }, {
        key: "Ctrl-Shift-]",
        mac: "Cmd-Alt-]",
        run: bb => {
          if (!bb.state.field(YL, !1)) return !1;
          let Lb = [];
          for (let Qb of QL(bb)) {
            let Yb = HL(bb.state, Qb.from, Qb.to);
            Yb && Lb.push(LL.of(Yb), fL(bb, Yb, !1))
          }
          return Lb.length && bb.dispatch({
            effects: Lb
          }), Lb.length > 0
        }
      }, {
        key: "Ctrl-Alt-[",
        run: bb => {
          let {
            state: Lb
          } = bb, Qb = [];
          for (let Yb = 0; Yb < Lb.doc.length;) {
            let Vb = bb.lineBlockAt(Yb),
              Hb = Rb(Lb, Vb.from, Vb.to);
            Hb && Qb.push(bL.of(Hb)), Yb = (Hb ? bb.lineBlockAt(Hb.to) : Vb).to + 1
          }
          return Qb.length && bb.dispatch({
            effects: rL(bb.state, Qb)
          }), !!Qb.length
        }
      }, {
        key: "Ctrl-Alt-]",
        run: bb => {
          let Lb = bb.state.field(YL, !1);
          if (!Lb || !Lb.size) return !1;
          let Qb = [];
          return Lb.between(0, bb.state.doc.length, ((bb, Lb) => {
            Qb.push(LL.of({
              from: bb,
              to: Lb
            }))
          })), bb.dispatch({
            effects: Qb
          }), !0
        }
      }],
      AL = {
        placeholderDOM: null,
        preparePlaceholder: null,
        placeholderText: "\u2026"
      },
      FL = Hb.r.define({
        combine: bb => (0, Hb._)(bb, AL)
      });

    function wL(bb) {
      let Lb = [YL, lL];
      return bb && Lb.push(FL.of(bb)), Lb
    }

    function XL(bb, Lb) {
      let {
        state: Qb
      } = bb, Yb = Qb.facet(FL), Vb = Lb => {
        let Qb = bb.lineBlockAt(bb.posAtDOM(Lb.target)),
          Yb = HL(bb.state, Qb.from, Qb.to);
        Yb && bb.dispatch({
          effects: LL.of(Yb)
        }), Lb.preventDefault()
      };
      if (Yb.placeholderDOM) return Yb.placeholderDOM(bb, Vb, Lb);
      let Hb = document.createElement("span");
      return Hb.textContent = Yb.placeholderText, Hb.setAttribute("aria-label", Qb.phrase("folded code")), Hb.title = Qb.phrase("unfold"), Hb.className = "cm-foldPlaceholder", Hb.onclick = Vb, Hb
    }
    const GL = Sb.c.replace({
      widget: new class extends Sb.m {
        toDOM(bb) {
          return XL(bb, null)
        }
      }
    });
    class TL extends Sb.m {
      constructor(bb) {
        super(), this.value = bb
      }
      eq(bb) {
        return this.value == bb.value
      }
      toDOM(bb) {
        return XL(bb, this.value)
      }
    }
    const kL = {
      openText: "\u2304",
      closedText: "\u203a",
      markerDOM: null,
      domEventHandlers: {},
      foldingChanged: () => !1
    };
    class iL extends Sb.i {
      constructor(bb, Lb) {
        super(), this.config = bb, this.open = Lb
      }
      eq(bb) {
        return this.config == bb.config && this.open == bb.open
      }
      toDOM(bb) {
        if (this.config.markerDOM) return this.config.markerDOM(this.open);
        let Lb = document.createElement("span");
        return Lb.textContent = this.open ? this.config.openText : this.config.closedText, Lb.title = bb.state.phrase(this.open ? "Fold line" : "Unfold line"), Lb
      }
    }

    function aL() {
      let bb = {
          ...kL,
          ...arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}
        },
        Lb = new iL(bb, !0),
        Qb = new iL(bb, !1),
        Yb = Sb.k.fromClass(class {
          constructor(bb) {
            this.from = bb.viewport.from, this.markers = this.buildMarkers(bb)
          }
          update(Lb) {
            (Lb.docChanged || Lb.viewportChanged || Lb.startState.facet(Jb) != Lb.state.facet(Jb) || Lb.startState.field(YL, !1) != Lb.state.field(YL, !1) || Tb(Lb.startState) != Tb(Lb.state) || bb.foldingChanged(Lb)) && (this.markers = this.buildMarkers(Lb.view))
          }
          buildMarkers(bb) {
            let Yb = new Hb.u;
            for (let Vb of bb.viewportLineBlocks) {
              let Hb = HL(bb.state, Vb.from, Vb.to) ? Qb : Rb(bb.state, Vb.from, Vb.to) ? Lb : null;
              Hb && Yb.add(Vb.from, Vb.from, Hb)
            }
            return Yb.finish()
          }
        }),
        {
          domEventHandlers: Vb
        } = bb;
      return [Yb, (0, Sb.y)({
        class: "cm-foldGutter",
        markers(bb) {
          var Lb;
          return (null === (Lb = bb.plugin(Yb)) || void 0 === Lb ? void 0 : Lb.markers) || Hb.y.empty
        },
        initialSpacer: () => new iL(bb, !1),
        domEventHandlers: {
          ...Vb,
          click: (bb, Lb, Qb) => {
            if (Vb.click && Vb.click(bb, Lb, Qb)) return !0;
            let Yb = HL(bb.state, Lb.from, Lb.to);
            if (Yb) return bb.dispatch({
              effects: LL.of(Yb)
            }), !0;
            let Hb = Rb(bb.state, Lb.from, Lb.to);
            return !!Hb && (bb.dispatch({
              effects: bL.of(Hb)
            }), !0)
          }
        }
      }), wL()]
    }
    const lL = Sb.g.baseTheme({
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
    class NL {
      constructor(bb, Lb) {
        let Qb;

        function Yb(bb) {
          let Lb = fb.d.newName();
          return (Qb || (Qb = Object.create(null)))["." + Lb] = bb, Lb
        }
        this.specs = bb;
        const Vb = "string" == typeof Lb.all ? Lb.all : Lb.all ? Yb(Lb.all) : void 0,
          Hb = Lb.scope;
        this.scope = Hb instanceof wb ? bb => bb.prop(mb) == Hb.data : Hb ? bb => bb == Hb : void 0, this.style = (0, rb.f)(bb.map((bb => ({
          tag: bb.tag,
          class: bb.class || Yb(Object.assign({}, bb, {
            tag: null
          }))
        }))), {
          all: Vb
        }).style, this.module = Qb ? new fb.d(Qb) : null, this.themeType = Lb.themeType
      }
      static define(bb, Lb) {
        return new NL(bb, Lb || {})
      }
    }
    const sL = Hb.r.define(),
      xL = Hb.r.define({
        combine: bb => bb.length ? [bb[0]] : null
      });

    function zL(bb) {
      let Lb = bb.facet(sL);
      return Lb.length ? Lb : bb.facet(xL)
    }

    function PL(bb, Lb) {
      let Qb, Yb = [JL];
      return bb instanceof NL && (bb.module && Yb.push(Sb.g.styleModule.of(bb.module)), Qb = bb.themeType), (null === Lb || void 0 === Lb ? void 0 : Lb.fallback) ? Yb.push(xL.of(bb)) : Qb ? Yb.push(sL.computeN([Sb.g.darkTheme], (Lb => Lb.facet(Sb.g.darkTheme) == ("dark" == Qb) ? [bb] : []))) : Yb.push(sL.of(bb)), Yb
    }
    class gL {
      constructor(bb) {
        this.markCache = Object.create(null), this.tree = Tb(bb.state), this.nQ = this.buildDeco(bb, zL(bb.state)), this.decoratedTo = bb.viewport.to
      }
      update(bb) {
        let Lb = Tb(bb.state),
          Qb = zL(bb.state),
          Yb = Qb != zL(bb.startState),
          {
            viewport: Vb
          } = bb.view,
          Hb = bb.changes.mapPos(this.decoratedTo, 1);
        Lb.length < Vb.to && !Yb && Lb.type == this.tree.type && Hb >= Vb.to ? (this.nQ = this.nQ.map(bb.changes), this.decoratedTo = Hb) : (Lb != this.tree || bb.viewportChanged || Yb) && (this.tree = Lb, this.nQ = this.buildDeco(bb.view, Qb), this.decoratedTo = Vb.to)
      }
      buildDeco(bb, Lb) {
        if (!Lb || !this.tree.length) return Sb.c.none;
        let Qb = new Hb.u;
        for (let {
            from: Yb,
            to: Vb
          }
          of bb.uYb)(0, rb.c)(this.tree, Lb, ((bb, Lb, Yb) => {
          Qb.add(bb, Lb, this.markCache[Yb] || (this.markCache[Yb] = Sb.c.mark({
            class: Yb
          })))
        }), Yb, Vb);
        return Qb.finish()
      }
    }
    const JL = Hb.t.high(Sb.k.fromClass(gL, {
        nQ: bb => bb.nQ
      })),
      eL = NL.define([{
        tag: rb.i.meta,
        color: "#404740"
      }, {
        tag: rb.i.link,
        textDecoration: "underline"
      }, {
        tag: rb.i.heading,
        textDecoration: "underline",
        fontWeight: "bold"
      }, {
        tag: rb.i.emphasis,
        fontStyle: "italic"
      }, {
        tag: rb.i.strong,
        fontWeight: "bold"
      }, {
        tag: rb.i.strikethrough,
        textDecoration: "line-through"
      }, {
        tag: rb.i.keyword,
        color: "#708"
      }, {
        tag: [rb.i.atom, rb.i.bool, rb.i.url, rb.i.contentSeparator, rb.i.labelName],
        color: "#219"
      }, {
        tag: [rb.i.literal, rb.i.inserted],
        color: "#164"
      }, {
        tag: [rb.i.string, rb.i.deleted],
        color: "#a11"
      }, {
        tag: [rb.i.regexp, rb.i.escape, rb.i.special(rb.i.string)],
        color: "#e40"
      }, {
        tag: rb.i.definition(rb.i.variableName),
        color: "#00f"
      }, {
        tag: rb.i.local(rb.i.variableName),
        color: "#30a"
      }, {
        tag: [rb.i.typeName, rb.i.namespace],
        color: "#085"
      }, {
        tag: rb.i.className,
        color: "#167"
      }, {
        tag: [rb.i.special(rb.i.variableName), rb.i.macroName],
        color: "#256"
      }, {
        tag: rb.i.definition(rb.i.propertyName),
        color: "#00c"
      }, {
        tag: rb.i.comment,
        color: "#940"
      }, {
        tag: rb.i.invalid,
        color: "#f00"
      }]),
      KL = Sb.g.baseTheme({
        "&.cm-focused .cm-matchingBracket": {
          backgroundColor: "#328c8252"
        },
        "&.cm-focused .cm-nonmatchingBracket": {
          backgroundColor: "#bb555544"
        }
      }),
      pL = 1e4,
      ML = "()[]{}",
      oL = Hb.r.define({
        combine: bb => (0, Hb._)(bb, {
          afterCursor: !0,
          brackets: ML,
          maxScanDistance: pL,
          renderMatch: EL
        })
      }),
      jL = Sb.c.mark({
        class: "cm-matchingBracket"
      }),
      IL = Sb.c.mark({
        class: "cm-nonmatchingBracket"
      });

    function EL(bb) {
      let Lb = [],
        Qb = bb.matched ? jL : IL;
      return Lb.push(Qb.range(bb.start.from, bb.start.to)), bb.end && Lb.push(Qb.range(bb.end.from, bb.end.to)), Lb
    }

    function OL(bb) {
      let Lb = [],
        Qb = bb.facet(oL);
      for (let Yb of bb.selection.mk) {
        if (!Yb.empty) continue;
        let Vb = uL(bb, Yb.head, -1, Qb) || Yb.head > 0 && uL(bb, Yb.head - 1, 1, Qb) || Qb.afterCursor && (uL(bb, Yb.head, 1, Qb) || Yb.head < bb.doc.length && uL(bb, Yb.head + 1, -1, Qb));
        Vb && (Lb = Lb.concat(Qb.renderMatch(Vb, bb)))
      }
      return Sb.c.set(Lb, !0)
    }
    const BL = [Sb.k.fromClass(class {
      constructor(bb) {
        this.paused = !1, this.nQ = OL(bb.state)
      }
      update(bb) {
        (bb.docChanged || bb.selectionSet || this.paused) && (bb.view.composing ? (this.nQ = this.nQ.map(bb.changes), this.paused = !0) : (this.nQ = OL(bb.state), this.paused = !1))
      }
    }, {
      nQ: bb => bb.nQ
    }), KL];

    function hL() {
      let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [oL.of(bb), BL]
    }
    const tL = new Vb.l;

    function CL(bb, Lb, Qb) {
      let Yb = bb.prop(Lb < 0 ? Vb.l.openedBy : Vb.l.closedBy);
      if (Yb) return Yb;
      if (1 == bb.name.length) {
        let Yb = Qb.indexOf(bb.name);
        if (Yb > -1 && Yb % 2 == (Lb < 0 ? 1 : 0)) return [Qb[Yb + Lb]]
      }
      return null
    }

    function qL(bb) {
      let Lb = bb.type.prop(tL);
      return Lb ? Lb(bb.node) : bb
    }

    function uL(bb, Lb, Qb) {
      let Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
        Vb = Yb.maxScanDistance || pL,
        Hb = Yb.brackets || ML,
        Sb = Tb(bb),
        rb = Sb.resolveInner(Lb, Qb);
      for (let fb = rb; fb; fb = fb.parent) {
        let Yb = CL(fb.type, Qb, Hb);
        if (Yb && fb.from < fb.to) {
          let Vb = qL(fb);
          if (Vb && (Qb > 0 ? Lb >= Vb.from && Lb < Vb.to : Lb > Vb.from && Lb <= Vb.to)) return cL(bb, Lb, Qb, fb, Vb, Yb, Hb)
        }
      }
      return function(bb, Lb, Qb, Yb, Vb, Hb, Sb) {
        if (Qb < 0 ? !Lb : Lb == bb.doc.length) return null;
        let rb = Qb < 0 ? bb.sliceDoc(Lb - 1, Lb) : bb.sliceDoc(Lb, Lb + 1),
          fb = Sb.indexOf(rb);
        if (fb < 0 || fb % 2 == 0 != Qb > 0) return null;
        let mb = {
            from: Qb < 0 ? Lb - 1 : Lb,
            to: Qb > 0 ? Lb + 1 : Lb
          },
          Ab = bb.doc.iterRange(Lb, Qb > 0 ? bb.doc.length : 0),
          Fb = 0;
        for (let wb = 0; !Ab.next().done && wb <= Hb;) {
          let bb = Ab.value;
          Qb < 0 && (wb += bb.length);
          let Hb = Lb + wb * Qb;
          for (let Lb = Qb > 0 ? 0 : bb.length - 1, rb = Qb > 0 ? bb.length : -1; Lb != rb; Lb += Qb) {
            let rb = Sb.indexOf(bb[Lb]);
            if (!(rb < 0 || Yb.resolveInner(Hb + Lb, 1).type != Vb))
              if (rb % 2 == 0 == Qb > 0) Fb++;
              else {
                if (1 == Fb) return {
                  start: mb,
                  end: {
                    from: Hb + Lb,
                    to: Hb + Lb + 1
                  },
                  matched: rb >> 1 == fb >> 1
                };
                Fb--
              }
          }
          Qb > 0 && (wb += bb.length)
        }
        return Ab.done ? {
          start: mb,
          matched: !1
        } : null
      }(bb, Lb, Qb, Sb, rb.type, Vb, Hb)
    }

    function cL(bb, Lb, Qb, Yb, Vb, Hb, Sb) {
      let rb = Yb.parent,
        fb = {
          from: Vb.from,
          to: Vb.to
        },
        mb = 0,
        Ab = null === rb || void 0 === rb ? void 0 : rb.cursor();
      if (Ab && (Qb < 0 ? Ab.childBefore(Yb.from) : Ab.childAfter(Yb.to)))
        do {
          if (Qb < 0 ? Ab.to <= Yb.from : Ab.from >= Yb.to) {
            if (0 == mb && Hb.indexOf(Ab.type.name) > -1 && Ab.from < Ab.to) {
              let bb = qL(Ab);
              return {
                start: fb,
                end: bb ? {
                  from: bb.from,
                  to: bb.to
                } : void 0,
                matched: !0
              }
            }
            if (CL(Ab.type, Qb, Sb)) mb++;
            else if (CL(Ab.type, -Qb, Sb)) {
              if (0 == mb) {
                let bb = qL(Ab);
                return {
                  start: fb,
                  end: bb && bb.from < bb.to ? {
                    from: bb.from,
                    to: bb.to
                  } : void 0,
                  matched: !1
                }
              }
              mb--
            }
          }
        } while (Qb < 0 ? Ab.prevSibling() : Ab.nextSibling());
      return {
        start: fb,
        matched: !1
      }
    }
    const yL = Object.create(null),
      WL = [Vb.p.none],
      DL = [],
      UL = Object.create(null),
      ZL = Object.create(null);
    for (let [RL, dL] of [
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
      ]) ZL[RL] = vL(yL, dL);

    function nL(bb, Lb) {
      DL.indexOf(bb) > -1 || (DL.push(bb), console.warn(Lb))
    }

    function vL(bb, Lb) {
      let Qb = [];
      for (let Vb of Lb.split(" ")) {
        let Lb = [];
        for (let Qb of Vb.split(".")) {
          let Yb = bb[Qb] || rb.i[Qb];
          Yb ? "function" == typeof Yb ? Lb.length ? Lb = Lb.map(Yb) : nL(Qb, `Modifier ${Qb} used at start of tag`) : Lb.length ? nL(Qb, `Tag ${Qb} used as modifier`) : Lb = Array.isArray(Yb) ? Yb : [Yb] : nL(Qb, `Unknown highlighting tag ${Qb}`)
        }
        for (let bb of Lb) Qb.push(bb)
      }
      if (!Qb.length) return 0;
      let Yb = Lb.replace(/ /g, "_"),
        Hb = Yb + " " + Qb.map((bb => bb.id)),
        Sb = UL[Hb];
      if (Sb) return Sb.id;
      let fb = UL[Hb] = Vb.p.define({
        id: WL.length,
        name: Yb,
        props: [(0, rb.d)({
          [Yb]: Qb
        })]
      });
      return WL.push(fb), fb.id
    }
    Sb.f.RTL, Sb.f.LTR
  },
  56836: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => lb,
      g: () => zb
    });
    var Yb = Qb(56779),
      Vb = Qb(56777),
      Hb = Qb(56795);
    class Sb {
      constructor(bb, Lb, Qb) {
        this.from = bb, this.to = Lb, this.diagnostic = Qb
      }
    }
    class rb {
      constructor(bb, Lb, Qb) {
        this.diagnostics = bb, this.panel = Lb, this.selected = Qb
      }
      static init(bb, Lb, Qb) {
        let Hb = Qb.facet(sb).markerFilter;
        Hb && (bb = Hb(bb, Qb));
        let Sb = bb.slice().sort(((bb, Lb) => bb.from - Lb.from || bb.to - Lb.to)),
          mb = new Vb.u,
          Ab = [],
          Fb = 0,
          wb = Qb.doc.iter(),
          Xb = 0,
          Gb = Qb.doc.length;
        for (let Vb = 0;;) {
          let bb, Lb, Qb = Vb == Sb.length ? null : Sb[Vb];
          if (!Qb && !Ab.length) break;
          if (Ab.length) bb = Fb, Lb = Ab.reduce(((bb, Lb) => Math.min(bb, Lb.to)), Qb && Qb.from > bb ? Qb.from : 1e8);
          else {
            if (bb = Qb.from, bb > Gb) break;
            Lb = Qb.to, Ab.push(Qb), Vb++
          }
          for (; Vb < Sb.length;) {
            let Qb = Sb[Vb];
            if (Qb.from != bb || !(Qb.to > Qb.from || Qb.to == bb)) {
              Lb = Math.min(Qb.from, Lb);
              break
            }
            Ab.push(Qb), Vb++, Lb = Math.min(Qb.to, Lb)
          }
          Lb = Math.min(Lb, Gb);
          let Hb = !1;
          if (Ab.some((Qb => Qb.from == bb && (Qb.to == Lb || Lb == Gb))) && (Hb = bb == Lb, !Hb && Lb - bb < 10)) {
            let Qb = bb - (Xb + wb.value.length);
            Qb > 0 && (wb.next(Qb), Xb = bb);
            for (let Yb = bb;;) {
              if (Yb >= Lb) {
                Hb = !0;
                break
              }
              if (!wb.lineBreak && Xb + wb.value.length > Yb) break;
              Yb = Xb + wb.value.length, Xb += wb.value.length, wb.next()
            }
          }
          let rb = Ib(Ab);
          if (Hb) mb.add(bb, bb, Yb.c.widget({
            widget: new Jb(rb),
            diagnostics: Ab.slice()
          }));
          else {
            let Qb = Ab.reduce(((bb, Lb) => Lb.markClass ? bb + " " + Lb.markClass : bb), "");
            mb.add(bb, Lb, Yb.c.mark({
              class: "cm-lintRange cm-lintRange-" + rb + Qb,
              diagnostics: Ab.slice(),
              inclusiveEnd: Ab.some((bb => bb.to > Lb))
            }))
          }
          if (Fb = Lb, Fb == Gb) break;
          for (let Yb = 0; Yb < Ab.length; Yb++) Ab[Yb].to <= Fb && Ab.splice(Yb--, 1)
        }
        let Tb = mb.finish();
        return new rb(Tb, Lb, fb(Tb))
      }
    }

    function fb(bb) {
      let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        Yb = null;
      return bb.between(Qb, 1e9, ((bb, Qb, Vb) => {
        let {
          spec: Hb
        } = Vb;
        if (!(Lb && Hb.diagnostics.indexOf(Lb) < 0))
          if (Yb) {
            if (Hb.diagnostics.indexOf(Yb.diagnostic) < 0) return !1;
            Yb = new Sb(Yb.from, Qb, Yb.diagnostic)
          } else Yb = new Sb(bb, Qb, Lb || Hb.diagnostics[0])
      })), Yb
    }

    function mb(bb, Lb) {
      let Qb = Lb.pos,
        Yb = Lb.end || Qb,
        Vb = bb.state.facet(sb).hideOn(bb, Qb, Yb);
      if (null != Vb) return Vb;
      let Hb = bb.startState.doc.lineAt(Lb.pos);
      return !(!bb.effects.some((bb => bb.is(Fb))) && !bb.changes.touchesRange(Hb.from, Math.max(Hb.to, Yb)))
    }

    function Ab(bb, Lb) {
      return bb.field(Gb, !1) ? Lb : Lb.concat(Vb.G.appendConfig.of(Eb))
    }
    const Fb = Vb.G.define(),
      wb = Vb.G.define(),
      Xb = Vb.G.define(),
      Gb = Vb.K.define({
        create: () => new rb(Yb.c.none, null, null),
        update(bb, Lb) {
          if (Lb.docChanged && bb.diagnostics.size) {
            let Qb = bb.diagnostics.map(Lb.changes),
              Yb = null,
              Vb = bb.panel;
            if (bb.selected) {
              let Vb = Lb.changes.mapPos(bb.selected.from, 1);
              Yb = fb(Qb, bb.selected.diagnostic, Vb) || fb(Qb, null, Vb)
            }!Qb.size && Vb && Lb.state.facet(sb).autoPanel && (Vb = null), bb = new rb(Qb, Vb, Yb)
          }
          for (let Qb of Lb.effects)
            if (Qb.is(Fb)) {
              let Yb = Lb.state.facet(sb).autoPanel ? Qb.value.length ? Kb.open : null : bb.panel;
              bb = rb.init(Qb.value, Yb, Lb.state)
            } else Qb.is(wb) ? bb = new rb(bb.diagnostics, Qb.value ? Kb.open : null, bb.selected) : Qb.is(Xb) && (bb = new rb(bb.diagnostics, bb.panel, Qb.value));
          return bb
        },
        provide: bb => [Yb.cb.from(bb, (bb => bb.panel)), Yb.g.nQ.from(bb, (bb => bb.diagnostics))]
      });
    const Tb = Yb.c.mark({
      class: "cm-lintRange cm-lintRange-active"
    });

    function kb(bb, Lb, Qb) {
      let Yb, {
          diagnostics: Vb
        } = bb.state.field(Gb),
        Hb = -1,
        Sb = -1;
      Vb.between(Lb - (Qb < 0 ? 1 : 0), Lb + (Qb > 0 ? 1 : 0), ((bb, Vb, rb) => {
        let {
          spec: fb
        } = rb;
        if (Lb >= bb && Lb <= Vb && (bb == Vb || (Lb > bb || Qb > 0) && (Lb < Vb || Qb < 0))) return Yb = fb.diagnostics, Hb = bb, Sb = Vb, !1
      }));
      let rb = bb.state.facet(sb).tooltipFilter;
      return Yb && rb && (Yb = rb(Yb, bb.state)), Yb ? {
        pos: Hb,
        end: Sb,
        above: bb.state.doc.lineAt(Hb).to < Sb,
        create: () => ({
          dom: ib(bb, Yb)
        })
      } : null
    }

    function ib(bb, Lb) {
      return (0, Hb.c)("ul", {
        class: "cm-tooltip-lint"
      }, Lb.map((Lb => gb(bb, Lb, !1))))
    }
    const ab = bb => {
        let Lb = bb.state.field(Gb, !1);
        return !(!Lb || !Lb.panel) && (bb.dispatch({
          effects: wb.of(!1)
        }), !0)
      },
      lb = [{
        key: "Mod-Shift-m",
        run: bb => {
          let Lb = bb.state.field(Gb, !1);
          Lb && Lb.panel || bb.dispatch({
            effects: Ab(bb.state, [wb.of(!0)])
          });
          let Qb = (0, Yb.u)(bb, Kb.open);
          return Qb && Qb.dom.querySelector(".cm-panel-lint ul").focus(), !0
        },
        preventDefault: !0
      }, {
        key: "F8",
        run: bb => {
          let Lb = bb.state.field(Gb, !1);
          if (!Lb) return !1;
          let Qb = bb.state.selection.main,
            Yb = fb(Lb.diagnostics, null, Qb.to + 1);
          return !(!Yb && (Yb = fb(Lb.diagnostics, null, 0), !Yb || Yb.from == Qb.from && Yb.to == Qb.to)) && (bb.dispatch({
            selection: {
              anchor: Yb.from,
              head: Yb.to
            },
            scrollIntoView: !0
          }), !0)
        }
      }],
      Nb = Yb.k.fromClass(class {
        constructor(bb) {
          this.view = bb, this.timeout = -1, this.set = !0;
          let {
            delay: Lb
          } = bb.state.facet(sb);
          this.lintTime = Date.now() + Lb, this.run = this.run.bind(this), this.timeout = setTimeout(this.run, Lb)
        }
        run() {
          clearTimeout(this.timeout);
          let bb = Date.now();
          if (bb < this.lintTime - 10) this.timeout = setTimeout(this.run, this.lintTime - bb);
          else {
            this.set = !1;
            let {
              state: bb
            } = this.view, {
              sources: Lb
            } = bb.facet(sb);
            Lb.length && function(bb, Lb, Qb) {
              let Yb = [],
                Vb = -1;
              for (let Hb of bb) Hb.then((Qb => {
                Yb.push(Qb), clearTimeout(Vb), Yb.length == bb.length ? Lb(Yb) : Vb = setTimeout((() => Lb(Yb)), 200)
              }), Qb)
            }(Lb.map((bb => Promise.resolve(bb(this.view)))), (Lb => {
              this.view.state.doc == bb.doc && this.view.dispatch(function(bb, Lb) {
                return {
                  effects: Ab(bb, [Fb.of(Lb)])
                }
              }(this.view.state, Lb.reduce(((bb, Lb) => bb.concat(Lb)))))
            }), (bb => {
              (0, Yb.S)(this.view.state, bb)
            }))
          }
        }
        update(bb) {
          let Lb = bb.state.facet(sb);
          (bb.docChanged || Lb != bb.startState.facet(sb) || Lb.needsRefresh && Lb.needsRefresh(bb)) && (this.lintTime = Date.now() + Lb.delay, this.set || (this.set = !0, this.timeout = setTimeout(this.run, Lb.delay)))
        }
        force() {
          this.set && (this.lintTime = Date.now(), this.run())
        }
        destroy() {
          clearTimeout(this.timeout)
        }
      });
    const sb = Vb.r.define({
      combine: bb => ({
        sources: bb.map((bb => bb.source)).filter((bb => null != bb)),
        ...(0, Vb._)(bb.map((bb => bb.config)), {
          delay: 750,
          markerFilter: null,
          tooltipFilter: null,
          needsRefresh: null,
          hideOn: () => null
        }, {
          delay: Math.max,
          markerFilter: xb,
          tooltipFilter: xb,
          needsRefresh: (bb, Lb) => bb ? Lb ? Qb => bb(Qb) || Lb(Qb) : bb : Lb,
          hideOn: (bb, Lb) => bb ? Lb ? (Qb, Yb, Vb) => bb(Qb, Yb, Vb) || Lb(Qb, Yb, Vb) : bb : Lb,
          autoPanel: (bb, Lb) => bb || Lb
        })
      })
    });

    function xb(bb, Lb) {
      return bb ? Lb ? (Qb, Yb) => Lb(bb(Qb, Yb), Yb) : bb : Lb
    }

    function zb(bb) {
      let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      return [sb.of({
        source: bb,
        config: Lb
      }), Nb, Eb]
    }

    function Pb(bb) {
      let Lb = [];
      if (bb) bb: for (let {
          name: Qb
        }
        of bb) {
        for (let bb = 0; bb < Qb.length; bb++) {
          let Yb = Qb[bb];
          if (/[a-zA-Z]/.test(Yb) && !Lb.some((bb => bb.toLowerCase() == Yb.toLowerCase()))) {
            Lb.push(Yb);
            continue bb
          }
        }
        Lb.push("")
      }
      return Lb
    }

    function gb(bb, Lb, Qb) {
      var Yb;
      let Vb = Qb ? Pb(Lb.actions) : [];
      return (0, Hb.c)("li", {
        class: "cm-diagnostic cm-diagnostic-" + Lb.severity
      }, (0, Hb.c)("span", {
        class: "cm-diagnosticText"
      }, Lb.renderMessage ? Lb.renderMessage(bb) : Lb.message), null === (Yb = Lb.actions) || void 0 === Yb ? void 0 : Yb.map(((Qb, Yb) => {
        let Sb = !1,
          rb = Yb => {
            if (Yb.preventDefault(), Sb) return;
            Sb = !0;
            let Vb = fb(bb.state.field(Gb).diagnostics, Lb);
            Vb && Qb.apply(bb, Vb.from, Vb.to)
          },
          {
            name: mb
          } = Qb,
          Ab = Vb[Yb] ? mb.indexOf(Vb[Yb]) : -1,
          Fb = Ab < 0 ? mb : [mb.slice(0, Ab), (0, Hb.c)("u", mb.slice(Ab, Ab + 1)), mb.slice(Ab + 1)],
          wb = Qb.markClass ? " " + Qb.markClass : "";
        return (0, Hb.c)("button", {
          type: "button",
          class: "cm-diagnosticAction" + wb,
          onclick: rb,
          onmousedown: rb,
          "aria-label": ` Action: ${mb}${Ab<0?"":` (access key "${Vb[Yb]})"`}.`
        }, Fb)
      })), Lb.source && (0, Hb.c)("div", {
        class: "cm-diagnosticSource"
      }, Lb.source))
    }
    class Jb extends Yb.m {
      constructor(bb) {
        super(), this.sev = bb
      }
      eq(bb) {
        return bb.sev == this.sev
      }
      toDOM() {
        return (0, Hb.c)("span", {
          class: "cm-lintPoint cm-lintPoint-" + this.sev
        })
      }
    }
    class eb {
      constructor(bb, Lb) {
        this.diagnostic = Lb, this.id = "item_" + Math.floor(4294967295 * Math.random()).toString(16), this.dom = gb(bb, Lb, !0), this.dom.id = this.id, this.dom.setAttribute("role", "option")
      }
    }
    class Kb {
      constructor(bb) {
        this.view = bb, this.items = [];
        this.list = (0, Hb.c)("ul", {
          tabIndex: 0,
          role: "listbox",
          "aria-label": this.view.state.phrase("Diagnostics"),
          onkeydown: Lb => {
            if (!(Lb.ctrlKey || Lb.altKey || Lb.metaKey)) {
              if (27 == Lb.keyCode) ab(this.view), this.view.focus();
              else if (38 == Lb.keyCode || 33 == Lb.keyCode) this.moveSelection((this.selectedIndex - 1 + this.items.length) % this.items.length);
              else if (40 == Lb.keyCode || 34 == Lb.keyCode) this.moveSelection((this.selectedIndex + 1) % this.items.length);
              else if (36 == Lb.keyCode) this.moveSelection(0);
              else if (35 == Lb.keyCode) this.moveSelection(this.items.length - 1);
              else if (13 == Lb.keyCode) this.view.focus();
              else {
                if (!(Lb.keyCode >= 65 && Lb.keyCode <= 90 && this.selectedIndex >= 0)) return;
                {
                  let {
                    diagnostic: Qb
                  } = this.items[this.selectedIndex], Yb = Pb(Qb.actions);
                  for (let Vb = 0; Vb < Yb.length; Vb++)
                    if (Yb[Vb].toUpperCase().charCodeAt(0) == Lb.keyCode) {
                      let Lb = fb(this.view.state.field(Gb).diagnostics, Qb);
                      Lb && Qb.actions[Vb].apply(bb, Lb.from, Lb.to)
                    }
                }
              }
              Lb.preventDefault()
            }
          },
          onclick: bb => {
            for (let Lb = 0; Lb < this.items.length; Lb++) this.items[Lb].dom.contains(bb.target) && this.moveSelection(Lb)
          }
        }), this.dom = (0, Hb.c)("div", {
          class: "cm-panel-lint"
        }, this.list, (0, Hb.c)("button", {
          type: "button",
          name: "close",
          "aria-label": this.view.state.phrase("close"),
          onclick: () => ab(this.view)
        }, "\xd7")), this.update()
      }
      get selectedIndex() {
        let bb = this.view.state.field(Gb).selected;
        if (!bb) return -1;
        for (let Lb = 0; Lb < this.items.length; Lb++)
          if (this.items[Lb].diagnostic == bb.diagnostic) return Lb;
        return -1
      }
      update() {
        let {
          diagnostics: bb,
          selected: Lb
        } = this.view.state.field(Gb), Qb = 0, Yb = !1, Vb = null, Hb = new Set;
        for (bb.between(0, this.view.state.doc.length, ((bb, Sb, rb) => {
            let {
              spec: fb
            } = rb;
            for (let mb of fb.diagnostics) {
              if (Hb.has(mb)) continue;
              Hb.add(mb);
              let bb, Sb = -1;
              for (let Lb = Qb; Lb < this.items.length; Lb++)
                if (this.items[Lb].diagnostic == mb) {
                  Sb = Lb;
                  break
                } Sb < 0 ? (bb = new eb(this.view, mb), this.items.splice(Qb, 0, bb), Yb = !0) : (bb = this.items[Sb], Sb > Qb && (this.items.splice(Qb, Sb - Qb), Yb = !0)), Lb && bb.diagnostic == Lb.diagnostic ? bb.dom.hasAttribute("aria-selected") || (bb.dom.setAttribute("aria-selected", "true"), Vb = bb) : bb.dom.hasAttribute("aria-selected") && bb.dom.removeAttribute("aria-selected"), Qb++
            }
          })); Qb < this.items.length && !(1 == this.items.length && this.items[0].diagnostic.from < 0);) Yb = !0, this.items.pop();
        0 == this.items.length && (this.items.push(new eb(this.view, {
          from: -1,
          to: -1,
          severity: "info",
          message: this.view.state.phrase("No diagnostics")
        })), Yb = !0), Vb ? (this.list.setAttribute("aria-activedescendant", Vb.id), this.view.requestMeasure({
          key: this,
          read: () => ({
            sel: Vb.dom.getBoundingClientRect(),
            panel: this.list.getBoundingClientRect()
          }),
          write: bb => {
            let {
              sel: Lb,
              panel: Qb
            } = bb, Yb = Qb.height / this.list.offsetHeight;
            Lb.top < Qb.top ? this.list.scrollTop -= (Qb.top - Lb.top) / Yb : Lb.bottom > Qb.bottom && (this.list.scrollTop += (Lb.bottom - Qb.bottom) / Yb)
          }
        })) : this.selectedIndex < 0 && this.list.removeAttribute("aria-activedescendant"), Yb && this.sync()
      }
      sync() {
        let bb = this.list.firstChild;

        function Lb() {
          let Lb = bb;
          bb = Lb.nextSibling, Lb.remove()
        }
        for (let Qb of this.items)
          if (Qb.dom.parentNode == this.list) {
            for (; bb != Qb.dom;) Lb();
            bb = Qb.dom.nextSibling
          } else this.list.insertBefore(Qb.dom, bb);
        for (; bb;) Lb()
      }
      moveSelection(bb) {
        if (this.selectedIndex < 0) return;
        let Lb = fb(this.view.state.field(Gb).diagnostics, this.items[bb].diagnostic);
        Lb && this.view.dispatch({
          selection: {
            anchor: Lb.from,
            head: Lb.to
          },
          scrollIntoView: !0,
          effects: Xb.of(Lb)
        })
      }
      static open(bb) {
        return new Kb(bb)
      }
    }

    function pb(bb) {
      return `url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" ${arguments.length>1&&void 0!==arguments[1]?arguments[1]:'viewBox="0 0 40 40"'}>${encodeURIComponent(bb)}</svg>')`
    }

    function Mb(bb) {
      return pb(`<path d="m0 2.5 l2 -1.5 l1 0 l2 1.5 l1 0" stroke="${bb}" fill="none" stroke-width=".7"/>`, 'width="6" height="3"')
    }
    const ob = Yb.g.baseTheme({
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
        backgroundImage: Mb("#d11")
      },
      ".cm-lintRange-warning": {
        backgroundImage: Mb("orange")
      },
      ".cm-lintRange-info": {
        backgroundImage: Mb("#999")
      },
      ".cm-lintRange-hint": {
        backgroundImage: Mb("#66d")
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

    function jb(bb) {
      return "error" == bb ? 4 : "warning" == bb ? 3 : "info" == bb ? 2 : 1
    }

    function Ib(bb) {
      let Lb = "hint",
        Qb = 1;
      for (let Yb of bb) {
        let bb = jb(Yb.severity);
        bb > Qb && (Qb = bb, Lb = Yb.severity)
      }
      return Lb
    }
    Yb.i;
    const Eb = [Gb, Yb.g.nQ.compute([Gb], (bb => {
      let {
        selected: Lb,
        panel: Qb
      } = bb.field(Gb);
      return Lb && Qb && Lb.from != Lb.to ? Yb.c.set([Tb.range(Lb.from, Lb.to)]) : Yb.c.none
    })), (0, Yb.K)(kb, {
      hideOn: mb
    }), ob]
  },
  56829: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => Rb,
      f: () => ib,
      h: () => db
    });
    var Yb = Qb(56779),
      Vb = Qb(56777),
      Hb = Qb(56795);
    const Sb = "function" == typeof String.prototype.normalize ? bb => bb.normalize("NFKD") : bb => bb;
    class rb {
      constructor(bb, Lb) {
        let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : bb.length,
          Vb = arguments.length > 4 ? arguments[4] : void 0,
          Hb = arguments.length > 5 ? arguments[5] : void 0;
        this.test = Hb, this.value = {
          from: 0,
          to: 0
        }, this.done = !1, this.matches = [], this.buffer = "", this.bufferPos = 0, this.iter = bb.iterRange(Qb, Yb), this.bufferStart = Qb, this.normalize = Vb ? bb => Vb(Sb(bb)) : Sb, this.query = this.normalize(Lb)
      }
      peek() {
        if (this.bufferPos == this.buffer.length) {
          if (this.bufferStart += this.buffer.length, this.iter.next(), this.iter.done) return -1;
          this.bufferPos = 0, this.buffer = this.iter.value
        }
        return (0, Vb.S)(this.buffer, this.bufferPos)
      }
      next() {
        for (; this.matches.length;) this.matches.pop();
        return this.nextOverlapping()
      }
      nextOverlapping() {
        for (;;) {
          let bb = this.peek();
          if (bb < 0) return this.done = !0, this;
          let Lb = (0, Vb.kb)(bb),
            Qb = this.bufferStart + this.bufferPos;
          this.bufferPos += (0, Vb.W)(bb);
          let Yb = this.normalize(Lb);
          if (Yb.length)
            for (let Vb = 0, Hb = Qb;; Vb++) {
              let bb = Yb.charCodeAt(Vb),
                Sb = this.match(bb, Hb, this.bufferPos + this.bufferStart);
              if (Vb == Yb.length - 1) {
                if (Sb) return this.value = Sb, this;
                break
              }
              Hb == Qb && Vb < Lb.length && Lb.charCodeAt(Vb) == bb && Hb++
            }
        }
      }
      match(bb, Lb, Qb) {
        let Yb = null;
        for (let Vb = 0; Vb < this.matches.length; Vb += 2) {
          let Lb = this.matches[Vb],
            Hb = !1;
          this.query.charCodeAt(Lb) == bb && (Lb == this.query.length - 1 ? Yb = {
            from: this.matches[Vb + 1],
            to: Qb
          } : (this.matches[Vb]++, Hb = !0)), Hb || (this.matches.splice(Vb, 2), Vb -= 2)
        }
        return this.query.charCodeAt(0) == bb && (1 == this.query.length ? Yb = {
          from: Lb,
          to: Qb
        } : this.matches.push(1, Lb)), Yb && this.test && !this.test(Yb.from, Yb.to, this.buffer, this.bufferStart) && (Yb = null), Yb
      }
    }
    "undefined" != typeof Symbol && (rb.prototype[Symbol.iterator] = function() {
      return this
    });
    const fb = {
        from: -1,
        to: -1,
        match: /.*/.exec("")
      },
      mb = "gm" + (null == /x/.unicode ? "" : "u");
    class Ab {
      constructor(bb, Lb, Qb) {
        let Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          Vb = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : bb.length;
        if (this.text = bb, this.to = Vb, this.curLine = "", this.done = !1, this.value = fb, /\\[sWDnr]|\n|\r|\[\^/.test(Lb)) return new Xb(bb, Lb, Qb, Yb, Vb);
        this.re = new RegExp(Lb, mb + ((null === Qb || void 0 === Qb ? void 0 : Qb.ignoreCase) ? "i" : "")), this.test = null === Qb || void 0 === Qb ? void 0 : Qb.test, this.iter = bb.iter();
        let Hb = bb.lineAt(Yb);
        this.curLineStart = Hb.from, this.matchPos = Gb(bb, Yb), this.getLine(this.curLineStart)
      }
      getLine(bb) {
        this.iter.next(bb), this.iter.lineBreak ? this.curLine = "" : (this.curLine = this.iter.value, this.curLineStart + this.curLine.length > this.to && (this.curLine = this.curLine.slice(0, this.to - this.curLineStart)), this.iter.next())
      }
      nextLine() {
        this.curLineStart = this.curLineStart + this.curLine.length + 1, this.curLineStart > this.to ? this.curLine = "" : this.getLine(0)
      }
      next() {
        for (let bb = this.matchPos - this.curLineStart;;) {
          this.re.lastIndex = bb;
          let Lb = this.matchPos <= this.to && this.re.exec(this.curLine);
          if (Lb) {
            let Qb = this.curLineStart + Lb.index,
              Yb = Qb + Lb[0].length;
            if (this.matchPos = Gb(this.text, Yb + (Qb == Yb ? 1 : 0)), Qb == this.curLineStart + this.curLine.length && this.nextLine(), (Qb < Yb || Qb > this.value.to) && (!this.test || this.test(Qb, Yb, Lb))) return this.value = {
              from: Qb,
              to: Yb,
              match: Lb
            }, this;
            bb = this.matchPos - this.curLineStart
          } else {
            if (!(this.curLineStart + this.curLine.length < this.to)) return this.done = !0, this;
            this.nextLine(), bb = 0
          }
        }
      }
    }
    const Fb = new WeakMap;
    class wb {
      constructor(bb, Lb) {
        this.from = bb, this.text = Lb
      }
      get to() {
        return this.from + this.text.length
      }
      static get(bb, Lb, Qb) {
        let Yb = Fb.get(bb);
        if (!Yb || Yb.from >= Qb || Yb.to <= Lb) {
          let Yb = new wb(Lb, bb.sliceString(Lb, Qb));
          return Fb.set(bb, Yb), Yb
        }
        if (Yb.from == Lb && Yb.to == Qb) return Yb;
        let {
          text: Vb,
          from: Hb
        } = Yb;
        return Hb > Lb && (Vb = bb.sliceString(Lb, Hb) + Vb, Hb = Lb), Yb.to < Qb && (Vb += bb.sliceString(Yb.to, Qb)), Fb.set(bb, new wb(Hb, Vb)), new wb(Lb, Vb.slice(Lb - Hb, Qb - Hb))
      }
    }
    class Xb {
      constructor(bb, Lb, Qb, Yb, Vb) {
        this.text = bb, this.to = Vb, this.done = !1, this.value = fb, this.matchPos = Gb(bb, Yb), this.re = new RegExp(Lb, mb + ((null === Qb || void 0 === Qb ? void 0 : Qb.ignoreCase) ? "i" : "")), this.test = null === Qb || void 0 === Qb ? void 0 : Qb.test, this.flat = wb.get(bb, Yb, this.chunkEnd(Yb + 5e3))
      }
      chunkEnd(bb) {
        return bb >= this.to ? this.to : this.text.lineAt(bb).to
      }
      next() {
        for (;;) {
          let bb = this.re.lastIndex = this.matchPos - this.flat.from,
            Lb = this.re.exec(this.flat.text);
          if (Lb && !Lb[0] && Lb.index == bb && (this.re.lastIndex = bb + 1, Lb = this.re.exec(this.flat.text)), Lb) {
            let bb = this.flat.from + Lb.index,
              Qb = bb + Lb[0].length;
            if ((this.flat.to >= this.to || Lb.index + Lb[0].length <= this.flat.text.length - 10) && (!this.test || this.test(bb, Qb, Lb))) return this.value = {
              from: bb,
              to: Qb,
              match: Lb
            }, this.matchPos = Gb(this.text, Qb + (bb == Qb ? 1 : 0)), this
          }
          if (this.flat.to == this.to) return this.done = !0, this;
          this.flat = wb.get(this.text, this.flat.from, this.chunkEnd(this.flat.from + 2 * this.flat.text.length))
        }
      }
    }

    function Gb(bb, Lb) {
      if (Lb >= bb.length) return Lb;
      let Qb, Yb = bb.lineAt(Lb);
      for (; Lb < Yb.to && (Qb = Yb.text.charCodeAt(Lb - Yb.from)) >= 56320 && Qb < 57344;) Lb++;
      return Lb
    }
    "undefined" != typeof Symbol && (Ab.prototype[Symbol.iterator] = Xb.prototype[Symbol.iterator] = function() {
      return this
    });
    const Tb = {
        highlightWordAroundCursor: !1,
        minSelectionLength: 1,
        maxMatches: 100,
        wholeWords: !1
      },
      kb = Vb.r.define({
        combine: bb => (0, Vb._)(bb, Tb, {
          highlightWordAroundCursor: (bb, Lb) => bb || Lb,
          minSelectionLength: Math.min,
          maxMatches: Math.min
        })
      });

    function ib(bb) {
      let Lb = [xb, sb];
      return bb && Lb.push(kb.of(bb)), Lb
    }
    const ab = Yb.c.mark({
        class: "cm-selectionMatch"
      }),
      lb = Yb.c.mark({
        class: "cm-selectionMatch cm-selectionMatch-main"
      });

    function Nb(bb, Lb, Qb, Yb) {
      return (0 == Qb || bb(Lb.sliceDoc(Qb - 1, Qb)) != Vb.h.Word) && (Yb == Lb.doc.length || bb(Lb.sliceDoc(Yb, Yb + 1)) != Vb.h.Word)
    }
    const sb = Yb.k.fromClass(class {
        constructor(bb) {
          this.nQ = this.getDeco(bb)
        }
        update(bb) {
          (bb.selectionSet || bb.docChanged || bb.viewportChanged) && (this.nQ = this.getDeco(bb.view))
        }
        getDeco(bb) {
          let Lb = bb.state.facet(kb),
            {
              state: Qb
            } = bb,
            Hb = Qb.selection;
          if (Hb.mk.length > 1) return Yb.c.none;
          let Sb, fb = Hb.main,
            mb = null;
          if (fb.empty) {
            if (!Lb.highlightWordAroundCursor) return Yb.c.none;
            let bb = Qb.wordAt(fb.head);
            if (!bb) return Yb.c.none;
            mb = Qb.charCategorizer(fb.head), Sb = Qb.sliceDoc(bb.from, bb.to)
          } else {
            let bb = fb.to - fb.from;
            if (bb < Lb.minSelectionLength || bb > 200) return Yb.c.none;
            if (Lb.wholeWords) {
              if (Sb = Qb.sliceDoc(fb.from, fb.to), mb = Qb.charCategorizer(fb.head), !Nb(mb, Qb, fb.from, fb.to) || ! function(bb, Lb, Qb, Yb) {
                  return bb(Lb.sliceDoc(Qb, Qb + 1)) == Vb.h.Word && bb(Lb.sliceDoc(Yb - 1, Yb)) == Vb.h.Word
                }(mb, Qb, fb.from, fb.to)) return Yb.c.none
            } else if (Sb = Qb.sliceDoc(fb.from, fb.to), !Sb) return Yb.c.none
          }
          let Ab = [];
          for (let Vb of bb.uYb) {
            let bb = new rb(Qb.doc, Sb, Vb.from, Vb.to);
            for (; !bb.next().done;) {
              let {
                from: Vb,
                to: Hb
              } = bb.value;
              if ((!mb || Nb(mb, Qb, Vb, Hb)) && (fb.empty && Vb <= fb.from && Hb >= fb.to ? Ab.push(lb.range(Vb, Hb)) : (Vb >= fb.to || Hb <= fb.from) && Ab.push(ab.range(Vb, Hb)), Ab.length > Lb.maxMatches)) return Yb.c.none
            }
          }
          return Yb.c.set(Ab)
        }
      }, {
        nQ: bb => bb.nQ
      }),
      xb = Yb.g.baseTheme({
        ".cm-selectionMatch": {
          backgroundColor: "#99ff7780"
        },
        ".cm-searchMatch .cm-selectionMatch": {
          backgroundColor: "transparent"
        }
      });
    const zb = Vb.r.define({
      combine: bb => (0, Vb._)(bb, {
        top: !1,
        caseSensitive: !1,
        literal: !1,
        regexp: !1,
        wholeWord: !1,
        createPanel: bb => new bL(bb),
        scrollToMatch: bb => Yb.g.scrollIntoView(bb)
      })
    });
    class Pb {
      constructor(bb) {
        this.search = bb.search, this.caseSensitive = !!bb.caseSensitive, this.literal = !!bb.literal, this.regexp = !!bb.regexp, this.replace = bb.replace || "", this.valid = !!this.search && (!this.regexp || function(bb) {
          try {
            return new RegExp(bb, mb), !0
          } catch (Lb) {
            return !1
          }
        }(this.search)), this.unquoted = this.unquote(this.search), this.wholeWord = !!bb.wholeWord, this.test = bb.test
      }
      unquote(bb) {
        return this.literal ? bb : bb.replace(/\\([nrt\\])/g, ((bb, Lb) => "n" == Lb ? "\n" : "r" == Lb ? "\r" : "t" == Lb ? "\t" : "\\"))
      }
      eq(bb) {
        return this.search == bb.search && this.replace == bb.replace && this.caseSensitive == bb.caseSensitive && this.regexp == bb.regexp && this.wholeWord == bb.wholeWord && this.test == bb.test
      }
      create() {
        return this.regexp ? new ob(this) : new eb(this)
      }
      getCursor(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Qb = arguments.length > 2 ? arguments[2] : void 0,
          Yb = bb.doc ? bb : Vb.o.create({
            doc: bb
          });
        return null == Qb && (Qb = Yb.doc.length), this.regexp ? Kb(this, Yb, Lb, Qb) : Jb(this, Yb, Lb, Qb)
      }
    }
    class gb {
      constructor(bb) {
        this.spec = bb
      }
    }

    function Jb(bb, Lb, Qb, Yb) {
      let Hb;
      var Sb, fb;
      return bb.wholeWord && (Sb = Lb.doc, fb = Lb.charCategorizer(Lb.selection.main.head), Hb = (bb, Lb, Qb, Yb) => ((Yb > bb || Yb + Qb.length < Lb) && (Yb = Math.max(0, bb - 2), Qb = Sb.sliceString(Yb, Math.min(Sb.length, Lb + 2))), (fb(pb(Qb, bb - Yb)) != Vb.h.Word || fb(Mb(Qb, bb - Yb)) != Vb.h.Word) && (fb(Mb(Qb, Lb - Yb)) != Vb.h.Word || fb(pb(Qb, Lb - Yb)) != Vb.h.Word))), bb.test && (Hb = function(bb, Lb, Qb) {
        return (Yb, Vb, Hb, Sb) => {
          if (Qb && !Qb(Yb, Vb, Hb, Sb)) return !1;
          let rb = Yb >= Sb && Vb <= Sb + Hb.length ? Hb.slice(Yb - Sb, Vb - Sb) : Lb.doc.sliceString(Yb, Vb);
          return bb(rb, Lb, Yb, Vb)
        }
      }(bb.test, Lb, Hb)), new rb(Lb.doc, bb.unquoted, Qb, Yb, bb.caseSensitive ? void 0 : bb => bb.toLowerCase(), Hb)
    }
    class eb extends gb {
      constructor(bb) {
        super(bb)
      }
      nextMatch(bb, Lb, Qb) {
        let Yb = Jb(this.spec, bb, Qb, bb.doc.length).nextOverlapping();
        if (Yb.done) {
          let Qb = Math.min(bb.doc.length, Lb + this.spec.unquoted.length);
          Yb = Jb(this.spec, bb, 0, Qb).nextOverlapping()
        }
        return Yb.done || Yb.value.from == Lb && Yb.value.to == Qb ? null : Yb.value
      }
      prevMatchInRange(bb, Lb, Qb) {
        for (let Yb = Qb;;) {
          let Qb = Math.max(Lb, Yb - 1e4 - this.spec.unquoted.length),
            Vb = Jb(this.spec, bb, Qb, Yb),
            Hb = null;
          for (; !Vb.nextOverlapping().done;) Hb = Vb.value;
          if (Hb) return Hb;
          if (Qb == Lb) return null;
          Yb -= 1e4
        }
      }
      prevMatch(bb, Lb, Qb) {
        let Yb = this.prevMatchInRange(bb, 0, Lb);
        return Yb || (Yb = this.prevMatchInRange(bb, Math.max(0, Qb - this.spec.unquoted.length), bb.doc.length)), !Yb || Yb.from == Lb && Yb.to == Qb ? null : Yb
      }
      getReplacement(bb) {
        return this.spec.unquote(this.spec.replace)
      }
      matchAll(bb, Lb) {
        let Qb = Jb(this.spec, bb, 0, bb.doc.length),
          Yb = [];
        for (; !Qb.next().done;) {
          if (Yb.length >= Lb) return null;
          Yb.push(Qb.value)
        }
        return Yb
      }
      highlight(bb, Lb, Qb, Yb) {
        let Vb = Jb(this.spec, bb, Math.max(0, Lb - this.spec.unquoted.length), Math.min(Qb + this.spec.unquoted.length, bb.doc.length));
        for (; !Vb.next().done;) Yb(Vb.value.from, Vb.value.to)
      }
    }

    function Kb(bb, Lb, Qb, Yb) {
      let Hb;
      var Sb;
      return bb.wholeWord && (Sb = Lb.charCategorizer(Lb.selection.main.head), Hb = (bb, Lb, Qb) => !Qb[0].length || (Sb(pb(Qb.input, Qb.index)) != Vb.h.Word || Sb(Mb(Qb.input, Qb.index)) != Vb.h.Word) && (Sb(Mb(Qb.input, Qb.index + Qb[0].length)) != Vb.h.Word || Sb(pb(Qb.input, Qb.index + Qb[0].length)) != Vb.h.Word)), bb.test && (Hb = function(bb, Lb, Qb) {
        return (Yb, Vb, Hb) => (!Qb || Qb(Yb, Vb, Hb)) && bb(Hb[0], Lb, Yb, Vb)
      }(bb.test, Lb, Hb)), new Ab(Lb.doc, bb.search, {
        ignoreCase: !bb.caseSensitive,
        test: Hb
      }, Qb, Yb)
    }

    function pb(bb, Lb) {
      return bb.slice((0, Vb.fb)(bb, Lb, !1), Lb)
    }

    function Mb(bb, Lb) {
      return bb.slice(Lb, (0, Vb.fb)(bb, Lb))
    }
    class ob extends gb {
      nextMatch(bb, Lb, Qb) {
        let Yb = Kb(this.spec, bb, Qb, bb.doc.length).next();
        return Yb.done && (Yb = Kb(this.spec, bb, 0, Lb).next()), Yb.done ? null : Yb.value
      }
      prevMatchInRange(bb, Lb, Qb) {
        for (let Yb = 1;; Yb++) {
          let Vb = Math.max(Lb, Qb - 1e4 * Yb),
            Hb = Kb(this.spec, bb, Vb, Qb),
            Sb = null;
          for (; !Hb.next().done;) Sb = Hb.value;
          if (Sb && (Vb == Lb || Sb.from > Vb + 10)) return Sb;
          if (Vb == Lb) return null
        }
      }
      prevMatch(bb, Lb, Qb) {
        return this.prevMatchInRange(bb, 0, Lb) || this.prevMatchInRange(bb, Qb, bb.doc.length)
      }
      getReplacement(bb) {
        return this.spec.unquote(this.spec.replace).replace(/\$([$&]|\d+)/g, ((Lb, Qb) => {
          if ("&" == Qb) return bb.match[0];
          if ("$" == Qb) return "$";
          for (let Yb = Qb.length; Yb > 0; Yb--) {
            let Lb = +Qb.slice(0, Yb);
            if (Lb > 0 && Lb < bb.match.length) return bb.match[Lb] + Qb.slice(Yb)
          }
          return Lb
        }))
      }
      matchAll(bb, Lb) {
        let Qb = Kb(this.spec, bb, 0, bb.doc.length),
          Yb = [];
        for (; !Qb.next().done;) {
          if (Yb.length >= Lb) return null;
          Yb.push(Qb.value)
        }
        return Yb
      }
      highlight(bb, Lb, Qb, Yb) {
        let Vb = Kb(this.spec, bb, Math.max(0, Lb - 250), Math.min(Qb + 250, bb.doc.length));
        for (; !Vb.next().done;) Yb(Vb.value.from, Vb.value.to)
      }
    }
    const jb = Vb.G.define(),
      Ib = Vb.G.define(),
      Eb = Vb.K.define({
        create: bb => new Ob(Ub(bb).create(), null),
        update(bb, Lb) {
          for (let Qb of Lb.effects) Qb.is(jb) ? bb = new Ob(Qb.value.create(), bb.panel) : Qb.is(Ib) && (bb = new Ob(bb.query, Qb.value ? Db : null));
          return bb
        },
        provide: bb => Yb.cb.from(bb, (bb => bb.panel))
      });
    class Ob {
      constructor(bb, Lb) {
        this.query = bb, this.panel = Lb
      }
    }
    const Bb = Yb.c.mark({
        class: "cm-searchMatch"
      }),
      hb = Yb.c.mark({
        class: "cm-searchMatch cm-searchMatch-selected"
      }),
      tb = Yb.k.fromClass(class {
        constructor(bb) {
          this.view = bb, this.nQ = this.highlight(bb.state.field(Eb))
        }
        update(bb) {
          let Lb = bb.state.field(Eb);
          (Lb != bb.startState.field(Eb) || bb.docChanged || bb.selectionSet || bb.viewportChanged) && (this.nQ = this.highlight(Lb))
        }
        highlight(bb) {
          let {
            query: Lb,
            panel: Qb
          } = bb;
          if (!Qb || !Lb.spec.valid) return Yb.c.none;
          let {
            view: Hb
          } = this, Sb = new Vb.u;
          for (let Yb = 0, Vb = Hb.uYb, rb = Vb.length; Yb < rb; Yb++) {
            let {
              from: bb,
              to: Qb
            } = Vb[Yb];
            for (; Yb < rb - 1 && Qb > Vb[Yb + 1].from - 500;) Qb = Vb[++Yb].to;
            Lb.highlight(Hb.state, bb, Qb, ((bb, Lb) => {
              let Qb = Hb.state.selection.mk.some((Qb => Qb.from == bb && Qb.to == Lb));
              Sb.add(bb, Lb, Qb ? hb : Bb)
            }))
          }
          return Sb.finish()
        }
      }, {
        nQ: bb => bb.nQ
      });

    function Cb(bb) {
      return Lb => {
        let Qb = Lb.state.field(Eb, !1);
        return Qb && Qb.query.spec.valid ? bb(Lb, Qb) : vb(Lb)
      }
    }
    const qb = Cb(((bb, Lb) => {
        let {
          query: Qb
        } = Lb, {
          to: Yb
        } = bb.state.selection.main, Hb = Qb.nextMatch(bb.state, Yb, Yb);
        if (!Hb) return !1;
        let Sb = Vb.l.single(Hb.from, Hb.to),
          rb = bb.state.facet(zb);
        return bb.dispatch({
          selection: Sb,
          effects: [VL(bb, Hb), rb.scrollToMatch(Sb.main, bb)],
          userEvent: "select.search"
        }), nb(bb), !0
      })),
      ub = Cb(((bb, Lb) => {
        let {
          query: Qb
        } = Lb, {
          state: Yb
        } = bb, {
          from: Hb
        } = Yb.selection.main, Sb = Qb.prevMatch(Yb, Hb, Hb);
        if (!Sb) return !1;
        let rb = Vb.l.single(Sb.from, Sb.to),
          fb = bb.state.facet(zb);
        return bb.dispatch({
          selection: rb,
          effects: [VL(bb, Sb), fb.scrollToMatch(rb.main, bb)],
          userEvent: "select.search"
        }), nb(bb), !0
      })),
      cb = Cb(((bb, Lb) => {
        let {
          query: Qb
        } = Lb, Yb = Qb.matchAll(bb.state, 1e3);
        return !(!Yb || !Yb.length) && (bb.dispatch({
          selection: Vb.l.create(Yb.map((bb => Vb.l.range(bb.from, bb.to)))),
          userEvent: "select.search.matches"
        }), !0)
      })),
      yb = Cb(((bb, Lb) => {
        let {
          query: Qb
        } = Lb, {
          state: Hb
        } = bb, {
          from: Sb,
          to: rb
        } = Hb.selection.main;
        if (Hb.readOnly) return !1;
        let fb = Qb.nextMatch(Hb, Sb, Sb);
        if (!fb) return !1;
        let mb, Ab, Fb = fb,
          wb = [],
          Xb = [];
        Fb.from == Sb && Fb.to == rb && (Ab = Hb.toText(Qb.getReplacement(Fb)), wb.push({
          from: Fb.from,
          to: Fb.to,
          insert: Ab
        }), Fb = Qb.nextMatch(Hb, Fb.from, Fb.to), Xb.push(Yb.g.announce.of(Hb.phrase("replaced match on line $", Hb.doc.lineAt(Sb).number) + ".")));
        let Gb = bb.state.changes(wb);
        return Fb && (mb = Vb.l.single(Fb.from, Fb.to).map(Gb), Xb.push(VL(bb, Fb)), Xb.push(Hb.facet(zb).scrollToMatch(mb.main, bb))), bb.dispatch({
          changes: Gb,
          selection: mb,
          effects: Xb,
          userEvent: "input.replace"
        }), !0
      })),
      Wb = Cb(((bb, Lb) => {
        let {
          query: Qb
        } = Lb;
        if (bb.state.readOnly) return !1;
        let Vb = Qb.matchAll(bb.state, 1e9).map((bb => {
          let {
            from: Lb,
            to: Yb
          } = bb;
          return {
            from: Lb,
            to: Yb,
            insert: Qb.getReplacement(bb)
          }
        }));
        if (!Vb.length) return !1;
        let Hb = bb.state.phrase("replaced $ matches", Vb.length) + ".";
        return bb.dispatch({
          changes: Vb,
          effects: Yb.g.announce.of(Hb),
          userEvent: "input.replace.all"
        }), !0
      }));

    function Db(bb) {
      return bb.state.facet(zb).createPanel(bb)
    }

    function Ub(bb, Lb) {
      var Qb, Yb, Vb, Hb, Sb;
      let rb = bb.selection.main,
        fb = rb.empty || rb.to > rb.from + 100 ? "" : bb.sliceDoc(rb.from, rb.to);
      if (Lb && !fb) return Lb;
      let mb = bb.facet(zb);
      return new Pb({
        search: (null !== (Qb = null === Lb || void 0 === Lb ? void 0 : Lb.literal) && void 0 !== Qb ? Qb : mb.literal) ? fb : fb.replace(/\n/g, "\\n"),
        caseSensitive: null !== (Yb = null === Lb || void 0 === Lb ? void 0 : Lb.caseSensitive) && void 0 !== Yb ? Yb : mb.caseSensitive,
        literal: null !== (Vb = null === Lb || void 0 === Lb ? void 0 : Lb.literal) && void 0 !== Vb ? Vb : mb.literal,
        regexp: null !== (Hb = null === Lb || void 0 === Lb ? void 0 : Lb.regexp) && void 0 !== Hb ? Hb : mb.regexp,
        wholeWord: null !== (Sb = null === Lb || void 0 === Lb ? void 0 : Lb.wholeWord) && void 0 !== Sb ? Sb : mb.wholeWord
      })
    }

    function Zb(bb) {
      let Lb = (0, Yb.u)(bb, Db);
      return Lb && Lb.dom.querySelector("[main-field]")
    }

    function nb(bb) {
      let Lb = Zb(bb);
      Lb && Lb == bb.root.activeElement && Lb.select()
    }
    const vb = bb => {
        let Lb = bb.state.field(Eb, !1);
        if (Lb && Lb.panel) {
          let Qb = Zb(bb);
          if (Qb && Qb != bb.root.activeElement) {
            let Yb = Ub(bb.state, Lb.query.spec);
            Yb.valid && bb.dispatch({
              effects: jb.of(Yb)
            }), Qb.focus(), Qb.select()
          }
        } else bb.dispatch({
          effects: [Ib.of(!0), Lb ? jb.of(Ub(bb.state, Lb.query.spec)) : Vb.G.appendConfig.of(SL)]
        });
        return !0
      },
      Rb = bb => {
        let Lb = bb.state.field(Eb, !1);
        if (!Lb || !Lb.panel) return !1;
        let Qb = (0, Yb.u)(bb, Db);
        return Qb && Qb.dom.contains(bb.root.activeElement) && bb.focus(), bb.dispatch({
          effects: Ib.of(!1)
        }), !0
      },
      db = [{
        key: "Mod-f",
        run: vb,
        scope: "editor search-panel"
      }, {
        key: "F3",
        run: qb,
        shift: ub,
        scope: "editor search-panel",
        preventDefault: !0
      }, {
        key: "Mod-g",
        run: qb,
        shift: ub,
        scope: "editor search-panel",
        preventDefault: !0
      }, {
        key: "Escape",
        run: Rb,
        scope: "editor search-panel"
      }, {
        key: "Mod-Shift-l",
        run: bb => {
          let {
            state: Lb,
            dispatch: Qb
          } = bb, Yb = Lb.selection;
          if (Yb.mk.length > 1 || Yb.main.empty) return !1;
          let {
            from: Hb,
            to: Sb
          } = Yb.main, fb = [], mb = 0;
          for (let Ab = new rb(Lb.doc, Lb.sliceDoc(Hb, Sb)); !Ab.next().done;) {
            if (fb.length > 1e3) return !1;
            Ab.value.from == Hb && (mb = fb.length), fb.push(Vb.l.range(Ab.value.from, Ab.value.to))
          }
          return Qb(Lb.update({
            selection: Vb.l.create(fb, mb),
            userEvent: "select.search.matches"
          })), !0
        }
      }, {
        key: "Mod-Alt-g",
        run: bb => {
          let {
            state: Lb
          } = bb, Qb = String(Lb.doc.lineAt(bb.state.selection.main.head).number), {
            close: Hb,
            result: Sb
          } = (0, Yb.ab)(bb, {
            label: Lb.phrase("Go to line"),
            input: {
              type: "text",
              name: "line",
              value: Qb
            },
            focus: !0,
            submitLabel: Lb.phrase("go")
          });
          return Sb.then((Qb => {
            let Sb = Qb && /^([+-])?(\d+)?(:\d+)?(%)?$/.exec(Qb.elements.line.value);
            if (!Sb) return void bb.dispatch({
              effects: Hb
            });
            let rb = Lb.doc.lineAt(Lb.selection.main.head),
              [, fb, mb, Ab, Fb] = Sb,
              wb = Ab ? +Ab.slice(1) : 0,
              Xb = mb ? +mb : rb.number;
            if (mb && Fb) {
              let bb = Xb / 100;
              fb && (bb = bb * ("-" == fb ? -1 : 1) + rb.number / Lb.doc.lines), Xb = Math.round(Lb.doc.lines * bb)
            } else mb && fb && (Xb = Xb * ("-" == fb ? -1 : 1) + rb.number);
            let Gb = Lb.doc.line(Math.max(1, Math.min(Lb.doc.lines, Xb))),
              Tb = Vb.l.cursor(Gb.from + Math.max(0, Math.min(wb, Gb.length)));
            bb.dispatch({
              effects: [Hb, Yb.g.scrollIntoView(Tb.from, {
                y: "center"
              })],
              selection: Tb
            })
          })), !0
        }
      }, {
        key: "Mod-d",
        run: bb => {
          let {
            state: Lb,
            dispatch: Qb
          } = bb, {
            mk: Hb
          } = Lb.selection;
          if (Hb.some((bb => bb.from === bb.to))) return (bb => {
            let {
              state: Lb,
              dispatch: Qb
            } = bb, {
              selection: Yb
            } = Lb, Hb = Vb.l.create(Yb.mk.map((bb => Lb.wordAt(bb.head) || Vb.l.cursor(bb.head))), Yb.mainIndex);
            return !Hb.eq(Yb) && (Qb(Lb.update({
              selection: Hb
            })), !0)
          })({
            state: Lb,
            dispatch: Qb
          });
          let Sb = Lb.sliceDoc(Hb[0].from, Hb[0].to);
          if (Lb.selection.mk.some((bb => Lb.sliceDoc(bb.from, bb.to) != Sb))) return !1;
          let fb = function(bb, Lb) {
            let {
              main: Qb,
              mk: Yb
            } = bb.selection, Vb = bb.wordAt(Qb.head), Hb = Vb && Vb.from == Qb.from && Vb.to == Qb.to;
            for (let Sb = !1, fb = new rb(bb.doc, Lb, Yb[Yb.length - 1].to);;) {
              if (fb.next(), !fb.done) {
                if (Sb && Yb.some((bb => bb.from == fb.value.from))) continue;
                if (Hb) {
                  let Lb = bb.wordAt(fb.value.from);
                  if (!Lb || Lb.from != fb.value.from || Lb.to != fb.value.to) continue
                }
                return fb.value
              }
              if (Sb) return null;
              fb = new rb(bb.doc, Lb, 0, Math.max(0, Yb[Yb.length - 1].from - 1)), Sb = !0
            }
          }(Lb, Sb);
          return !!fb && (Qb(Lb.update({
            selection: Lb.selection.addRange(Vb.l.range(fb.from, fb.to), !1),
            effects: Yb.g.scrollIntoView(fb.to)
          })), !0)
        },
        preventDefault: !0
      }];
    class bL {
      constructor(bb) {
        this.view = bb;
        let Lb = this.query = bb.state.field(Eb).query.spec;

        function Qb(bb, Lb, Qb) {
          return (0, Hb.c)("button", {
            class: "cm-button",
            name: bb,
            onclick: Lb,
            type: "button"
          }, Qb)
        }
        this.commit = this.commit.bind(this), this.searchField = (0, Hb.c)("input", {
          value: Lb.search,
          placeholder: LL(bb, "Find"),
          "aria-label": LL(bb, "Find"),
          class: "cm-textfield",
          name: "search",
          form: "",
          "main-field": "true",
          onchange: this.commit,
          onkeyup: this.commit
        }), this.replaceField = (0, Hb.c)("input", {
          value: Lb.replace,
          placeholder: LL(bb, "Replace"),
          "aria-label": LL(bb, "Replace"),
          class: "cm-textfield",
          name: "replace",
          form: "",
          onchange: this.commit,
          onkeyup: this.commit
        }), this.caseField = (0, Hb.c)("input", {
          type: "checkbox",
          name: "case",
          form: "",
          checked: Lb.caseSensitive,
          onchange: this.commit
        }), this.reField = (0, Hb.c)("input", {
          type: "checkbox",
          name: "re",
          form: "",
          checked: Lb.regexp,
          onchange: this.commit
        }), this.wordField = (0, Hb.c)("input", {
          type: "checkbox",
          name: "word",
          form: "",
          checked: Lb.wholeWord,
          onchange: this.commit
        }), this.dom = (0, Hb.c)("div", {
          onkeydown: bb => this.keydown(bb),
          class: "cm-search"
        }, [this.searchField, Qb("next", (() => qb(bb)), [LL(bb, "next")]), Qb("prev", (() => ub(bb)), [LL(bb, "previous")]), Qb("select", (() => cb(bb)), [LL(bb, "all")]), (0, Hb.c)("label", null, [this.caseField, LL(bb, "match case")]), (0, Hb.c)("label", null, [this.reField, LL(bb, "regexp")]), (0, Hb.c)("label", null, [this.wordField, LL(bb, "by word")]), ...bb.state.readOnly ? [] : [(0, Hb.c)("br"), this.replaceField, Qb("replace", (() => yb(bb)), [LL(bb, "replace")]), Qb("replaceAll", (() => Wb(bb)), [LL(bb, "replace all")])], (0, Hb.c)("button", {
          name: "close",
          onclick: () => Rb(bb),
          "aria-label": LL(bb, "close"),
          type: "button"
        }, ["\xd7"])])
      }
      commit() {
        let bb = new Pb({
          search: this.searchField.value,
          caseSensitive: this.caseField.checked,
          regexp: this.reField.checked,
          wholeWord: this.wordField.checked,
          replace: this.replaceField.value
        });
        bb.eq(this.query) || (this.query = bb, this.view.dispatch({
          effects: jb.of(bb)
        }))
      }
      keydown(bb) {
        (0, Yb.Z)(this.view, bb, "search-panel") ? bb.preventDefault(): 13 == bb.keyCode && bb.target == this.searchField ? (bb.preventDefault(), (bb.shiftKey ? ub : qb)(this.view)) : 13 == bb.keyCode && bb.target == this.replaceField && (bb.preventDefault(), yb(this.view))
      }
      update(bb) {
        for (let Lb of bb.transactions)
          for (let bb of Lb.effects) bb.is(jb) && !bb.value.eq(this.query) && this.setQuery(bb.value)
      }
      setQuery(bb) {
        this.query = bb, this.searchField.value = bb.search, this.replaceField.value = bb.replace, this.caseField.checked = bb.caseSensitive, this.reField.checked = bb.regexp, this.wordField.checked = bb.wholeWord
      }
      mount() {
        this.searchField.select()
      }
      get pos() {
        return 80
      }
      get top() {
        return this.view.state.facet(zb).top
      }
    }

    function LL(bb, Lb) {
      return bb.state.phrase(Lb)
    }
    const QL = 30,
      YL = /[\s\.,:;?!]/;

    function VL(bb, Lb) {
      let {
        from: Qb,
        to: Vb
      } = Lb, Hb = bb.state.doc.lineAt(Qb), Sb = bb.state.doc.lineAt(Vb).to, rb = Math.max(Hb.from, Qb - QL), fb = Math.min(Sb, Vb + QL), mb = bb.state.sliceDoc(rb, fb);
      if (rb != Hb.from)
        for (let Yb = 0; Yb < QL; Yb++)
          if (!YL.test(mb[Yb + 1]) && YL.test(mb[Yb])) {
            mb = mb.slice(Yb);
            break
          } if (fb != Sb)
        for (let Yb = mb.length - 1; Yb > mb.length - QL; Yb--)
          if (!YL.test(mb[Yb - 1]) && YL.test(mb[Yb])) {
            mb = mb.slice(0, Yb);
            break
          } return Yb.g.announce.of(`${bb.state.phrase("current match")}. ${mb} ${bb.state.phrase("on line")} ${Hb.number}.`)
    }
    const HL = Yb.g.baseTheme({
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
      SL = [Eb, Vb.t.low(tb), HL]
  },
  56779: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => ob,
      f: () => mL,
      g: () => gV,
      i: () => HS,
      k: () => nL,
      m: () => pb,
      p: () => KH,
      r: () => nV,
      t: () => HH,
      u: () => nH,
      w: () => DH,
      y: () => AS,
      D: () => iH,
      z: () => pS,
      G: () => XH,
      K: () => WH,
      L: () => IV,
      P: () => gS,
      S: () => WL,
      T: () => sH,
      V: () => gH,
      Z: () => BV,
      ab: () => LS,
      cb: () => bS,
      db: () => tH
    });
    for (var Yb = Qb(56777), Vb = Qb(56787), Hb = {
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
      }, Sb = {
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
      }, rb = "undefined" != typeof navigator && /Mac/.test(navigator.platform), fb = "undefined" != typeof navigator && /MSIE \d|Trident\/(?:[7-9]|\d{2,})\..*rv:(\d+)/.exec(navigator.userAgent), mb = 0; mb < 10; mb++) Hb[48 + mb] = Hb[96 + mb] = String(mb);
    for (mb = 1; mb <= 24; mb++) Hb[mb + 111] = "F" + mb;
    for (mb = 65; mb <= 90; mb++) Hb[mb] = String.fromCharCode(mb + 32), Sb[mb] = String.fromCharCode(mb);
    for (var Ab in Hb) Sb.hasOwnProperty(Ab) || (Sb[Ab] = Hb[Ab]);
    var Fb = Qb(56795);
    let wb = "undefined" != typeof navigator ? navigator : {
        userAgent: "",
        vendor: "",
        platform: ""
      },
      Xb = "undefined" != typeof document ? document : {
        documentElement: {
          style: {}
        }
      };
    const Gb = /Edge\/(\d+)/.exec(wb.userAgent),
      Tb = /MSIE \d/.test(wb.userAgent),
      kb = /Trident\/(?:[7-9]|\d{2,})\..*rv:(\d+)/.exec(wb.userAgent),
      ib = !!(Tb || kb || Gb),
      ab = !ib && /gecko\/(\d+)/i.test(wb.userAgent),
      lb = !ib && /Chrome\/(\d+)/.exec(wb.userAgent),
      Nb = "webkitFontSmoothing" in Xb.documentElement.style,
      sb = !ib && /Apple Computer/.test(wb.vendor),
      xb = sb && (/Mobile\/\w+/.test(wb.userAgent) || wb.maxTouchPoints > 2);
    var zb = {
      mac: xb || /Mac/.test(wb.platform),
      windows: /Win/.test(wb.platform),
      linux: /Linux|X11/.test(wb.platform),
      ie: ib,
      ie_version: Tb ? Xb.documentMode || 6 : kb ? +kb[1] : Gb ? +Gb[1] : 0,
      gecko: ab,
      gecko_version: ab ? +(/Firefox\/(\d+)/.exec(wb.userAgent) || [0, 0])[1] : 0,
      chrome: !!lb,
      chrome_version: lb ? +lb[1] : 0,
      ios: xb,
      android: /Android\b/.test(wb.userAgent),
      webkit: Nb,
      webkit_version: Nb ? +(/\bAppleWebKit\/(\d+)/.exec(wb.userAgent) || [0, 0])[1] : 0,
      safari: sb,
      safari_version: sb ? +(/\bVersion\/(\d+(\.\d+)?)/.exec(wb.userAgent) || [0, 0])[1] : 0,
      tabSize: null != Xb.documentElement.style.tabSize ? "tab-size" : "-moz-tab-size"
    };

    function Pb(bb, Lb) {
      for (let Qb in bb) "class" == Qb && Lb.class ? Lb.class += " " + bb.class : "style" == Qb && Lb.style ? Lb.style += ";" + bb.style : Lb[Qb] = bb[Qb];
      return Lb
    }
    const gb = Object.create(null);

    function Jb(bb, Lb, Qb) {
      if (bb == Lb) return !0;
      bb || (bb = gb), Lb || (Lb = gb);
      let Yb = Object.keys(bb),
        Vb = Object.keys(Lb);
      if (Yb.length - (Qb && Yb.indexOf(Qb) > -1 ? 1 : 0) != Vb.length - (Qb && Vb.indexOf(Qb) > -1 ? 1 : 0)) return !1;
      for (let Hb of Yb)
        if (Hb != Qb && (-1 == Vb.indexOf(Hb) || bb[Hb] !== Lb[Hb])) return !1;
      return !0
    }

    function eb(bb, Lb, Qb) {
      let Yb = !1;
      if (Lb)
        for (let Vb in Lb) Qb && Vb in Qb || (Yb = !0, "style" == Vb ? bb.style.cssText = "" : bb.removeAttribute(Vb));
      if (Qb)
        for (let Vb in Qb) Lb && Lb[Vb] == Qb[Vb] || (Yb = !0, "style" == Vb ? bb.style.cssText = Qb[Vb] : bb.setAttribute(Vb, Qb[Vb]));
      return Yb
    }

    function Kb(bb) {
      let Lb = Object.create(null);
      for (let Qb = 0; Qb < bb.attributes.length; Qb++) {
        let Yb = bb.attributes[Qb];
        Lb[Yb.name] = Yb.value
      }
      return Lb
    }
    class pb {
      eq(bb) {
        return !1
      }
      updateDOM(bb, Lb, Qb) {
        return !1
      }
      compare(bb) {
        return this == bb || this.constructor == bb.constructor && this.eq(bb)
      }
      get estimatedHeight() {
        return -1
      }
      get lineBreaks() {
        return 0
      }
      ignoreEvent(bb) {
        return !0
      }
      coordsAt(bb, Lb, Qb) {
        return null
      }
      get isHidden() {
        return !1
      }
      get editable() {
        return !1
      }
      destroy(bb) {}
    }
    var Mb = function(bb) {
      return bb[bb.Text = 0] = "Text", bb[bb.WidgetBefore = 1] = "WidgetBefore", bb[bb.WidgetAfter = 2] = "WidgetAfter", bb[bb.WidgetRange = 3] = "WidgetRange", bb
    }(Mb || (Mb = {}));
    class ob extends Yb.C {
      constructor(bb, Lb, Qb, Yb) {
        super(), this.startSide = bb, this.endSide = Lb, this.widget = Qb, this.spec = Yb
      }
      get heightRelevant() {
        return !1
      }
      static mark(bb) {
        return new jb(bb)
      }
      static widget(bb) {
        let Lb = Math.max(-1e4, Math.min(1e4, bb.side || 0)),
          Qb = !!bb.block;
        return Lb += Qb && !bb.inlineOrder ? Lb > 0 ? 3e8 : -4e8 : Lb > 0 ? 1e8 : -1e8, new Eb(bb, Lb, Lb, Qb, bb.widget || null, !1)
      }
      static replace(bb) {
        let Lb, Qb, Yb = !!bb.block;
        if (bb.isBlockGap) Lb = -5e8, Qb = 4e8;
        else {
          let {
            start: Vb,
            end: Hb
          } = Ob(bb, Yb);
          Lb = (Vb ? Yb ? -3e8 : -1 : 5e8) - 1, Qb = 1 + (Hb ? Yb ? 2e8 : 1 : -6e8)
        }
        return new Eb(bb, Lb, Qb, Yb, bb.widget || null, !0)
      }
      static line(bb) {
        return new Ib(bb)
      }
      static set(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return Yb.y.of(bb, Lb)
      }
      hasHeight() {
        return !!this.widget && this.widget.estimatedHeight > -1
      }
    }
    ob.none = Yb.y.empty;
    class jb extends ob {
      constructor(bb) {
        let {
          start: Lb,
          end: Qb
        } = Ob(bb);
        super(Lb ? -1 : 5e8, Qb ? 1 : -6e8, null, bb), this.tagName = bb.tagName || "span", this.attrs = bb.class && bb.attributes ? Pb(bb.attributes, {
          class: bb.class
        }) : bb.class ? {
          class: bb.class
        } : bb.attributes || gb
      }
      eq(bb) {
        return this == bb || bb instanceof jb && this.tagName == bb.tagName && Jb(this.attrs, bb.attrs)
      }
      range(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : bb;
        if (bb >= Lb) throw new RangeError("Mark decorations may not be empty");
        return super.range(bb, Lb)
      }
    }
    jb.prototype.point = !1;
    class Ib extends ob {
      constructor(bb) {
        super(-2e8, -2e8, null, bb)
      }
      eq(bb) {
        return bb instanceof Ib && this.spec.class == bb.spec.class && Jb(this.spec.attributes, bb.spec.attributes)
      }
      range(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : bb;
        if (Lb != bb) throw new RangeError("Line decoration ranges must be zero-length");
        return super.range(bb, Lb)
      }
    }
    Ib.prototype.mapMode = Yb.s.TrackBefore, Ib.prototype.point = !0;
    class Eb extends ob {
      constructor(bb, Lb, Qb, Vb, Hb, Sb) {
        super(Lb, Qb, Hb, bb), this.block = Vb, this.isReplace = Sb, this.mapMode = Vb ? Lb <= 0 ? Yb.s.TrackBefore : Yb.s.TrackAfter : Yb.s.TrackDel
      }
      get type() {
        return this.startSide != this.endSide ? Mb.WidgetRange : this.startSide <= 0 ? Mb.WidgetBefore : Mb.WidgetAfter
      }
      get heightRelevant() {
        return this.block || !!this.widget && (this.widget.estimatedHeight >= 5 || this.widget.lineBreaks > 0)
      }
      eq(bb) {
        return bb instanceof Eb && (Lb = this.widget, Qb = bb.widget, Lb == Qb || !!(Lb && Qb && Lb.compare(Qb))) && this.block == bb.block && this.startSide == bb.startSide && this.endSide == bb.endSide;
        var Lb, Qb
      }
      range(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : bb;
        if (this.isReplace && (bb > Lb || bb == Lb && this.startSide > 0 && this.endSide <= 0)) throw new RangeError("Invalid range for replacement decoration");
        if (!this.isReplace && Lb != bb) throw new RangeError("Widget decorations can only have zero-length ranges");
        return super.range(bb, Lb)
      }
    }

    function Ob(bb) {
      let Lb = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
        {
          inclusiveStart: Qb,
          inclusiveEnd: Yb
        } = bb;
      return null == Qb && (Qb = bb.inclusive), null == Yb && (Yb = bb.inclusive), {
        start: null !== Qb && void 0 !== Qb ? Qb : Lb,
        end: null !== Yb && void 0 !== Yb ? Yb : Lb
      }
    }

    function Bb(bb, Lb, Qb) {
      let Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        Vb = Qb.length - 1;
      Vb >= 0 && Qb[Vb] + Yb >= bb ? Qb[Vb] = Math.max(Qb[Vb], Lb) : Qb.push(bb, Lb)
    }
    Eb.prototype.point = !0;
    class hb extends Yb.C {
      constructor(bb, Lb) {
        super(), this.tagName = bb, this.attributes = Lb
      }
      eq(bb) {
        return bb == this || bb instanceof hb && this.tagName == bb.tagName && Jb(this.attributes, bb.attributes)
      }
      static create(bb) {
        return new hb(bb.tagName, bb.attributes || gb)
      }
      static set(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return Yb.y.of(bb, Lb)
      }
    }

    function tb(bb) {
      let Lb;
      return Lb = 11 == bb.nodeType ? bb.getSelection ? bb : bb.ownerDocument : bb, Lb.getSelection()
    }

    function Cb(bb, Lb) {
      return !!Lb && (bb == Lb || bb.contains(1 != Lb.nodeType ? Lb.parentNode : Lb))
    }

    function qb(bb, Lb) {
      if (!Lb.anchorNode) return !1;
      try {
        return Cb(bb, Lb.anchorNode)
      } catch (Qb) {
        return !1
      }
    }

    function ub(bb) {
      return 3 == bb.nodeType ? YL(bb, 0, bb.nodeValue.length).getClientRects() : 1 == bb.nodeType ? bb.getClientRects() : []
    }

    function cb(bb, Lb, Qb, Yb) {
      return !!Qb && (Db(bb, Lb, Qb, Yb, -1) || Db(bb, Lb, Qb, Yb, 1))
    }

    function yb(bb) {
      for (var Lb = 0;; Lb++)
        if (!(bb = bb.previousSibling)) return Lb
    }

    function Wb(bb) {
      return 1 == bb.nodeType && /^(DIV|P|LI|UL|OL|BLOCKQUOTE|DD|DT|H\d|SECTION|PRE)$/.test(bb.nodeName)
    }

    function Db(bb, Lb, Qb, Yb, Vb) {
      for (;;) {
        if (bb == Qb && Lb == Yb) return !0;
        if (Lb == (Vb < 0 ? 0 : Ub(bb))) {
          if ("DIV" == bb.nodeName) return !1;
          let Qb = bb.parentNode;
          if (!Qb || 1 != Qb.nodeType) return !1;
          Lb = yb(bb) + (Vb < 0 ? 0 : 1), bb = Qb
        } else {
          if (1 != bb.nodeType) return !1;
          if (1 == (bb = bb.childNodes[Lb + (Vb < 0 ? -1 : 0)]).nodeType && "false" == bb.contentEditable) return !1;
          Lb = Vb < 0 ? Ub(bb) : 0
        }
      }
    }

    function Ub(bb) {
      return 3 == bb.nodeType ? bb.nodeValue.length : bb.childNodes.length
    }

    function Zb(bb, Lb) {
      let Qb = Lb ? bb.left : bb.right;
      return {
        left: Qb,
        right: Qb,
        top: bb.top,
        bottom: bb.bottom
      }
    }

    function nb(bb) {
      let Lb = bb.visualViewport;
      return Lb ? {
        left: 0,
        right: Lb.width,
        top: 0,
        bottom: Lb.height
      } : {
        left: 0,
        right: bb.innerWidth,
        top: 0,
        bottom: bb.innerHeight
      }
    }

    function vb(bb, Lb) {
      let Qb = Lb.width / bb.offsetWidth,
        Yb = Lb.height / bb.offsetHeight;
      return (Qb > .995 && Qb < 1.005 || !isFinite(Qb) || Math.abs(Lb.width - bb.offsetWidth) < 1) && (Qb = 1), (Yb > .995 && Yb < 1.005 || !isFinite(Yb) || Math.abs(Lb.height - bb.offsetHeight) < 1) && (Yb = 1), {
        scaleX: Qb,
        scaleY: Yb
      }
    }

    function Rb(bb) {
      let Lb = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
        Qb = bb.ownerDocument,
        Yb = null,
        Vb = null;
      for (let Hb = bb.parentNode; Hb && (Hb != Qb.body && (Lb && !Yb || !Vb));)
        if (1 == Hb.nodeType) !Vb && Hb.scrollHeight > Hb.clientHeight && (Vb = Hb), Lb && !Yb && Hb.scrollWidth > Hb.clientWidth && (Yb = Hb), Hb = Hb.assignedSlot || Hb.parentNode;
        else {
          if (11 != Hb.nodeType) break;
          Hb = Hb.host
        } return {
        x: Yb,
        y: Vb
      }
    }
    hb.prototype.startSide = hb.prototype.endSide = -1;
    class db {
      constructor() {
        this.anchorNode = null, this.anchorOffset = 0, this.focusNode = null, this.focusOffset = 0
      }
      eq(bb) {
        return this.anchorNode == bb.anchorNode && this.anchorOffset == bb.anchorOffset && this.focusNode == bb.focusNode && this.focusOffset == bb.focusOffset
      }
      setRange(bb) {
        let {
          anchorNode: Lb,
          focusNode: Qb
        } = bb;
        this.set(Lb, Math.min(bb.anchorOffset, Lb ? Ub(Lb) : 0), Qb, Math.min(bb.focusOffset, Qb ? Ub(Qb) : 0))
      }
      set(bb, Lb, Qb, Yb) {
        this.anchorNode = bb, this.anchorOffset = Lb, this.focusNode = Qb, this.focusOffset = Yb
      }
    }
    let bL, LL = null;

    function QL(bb) {
      if (bb.setActive) return bb.setActive();
      if (LL) return bb.focus(LL);
      let Lb = [];
      for (let Qb = bb; Qb && (Lb.push(Qb, Qb.scrollTop, Qb.scrollLeft), Qb != Qb.ownerDocument); Qb = Qb.parentNode);
      if (bb.focus(null == LL ? {
          get preventScroll() {
            return LL = {
              preventScroll: !0
            }, !0
          }
        } : void 0), !LL) {
        LL = !1;
        for (let bb = 0; bb < Lb.length;) {
          let Qb = Lb[bb++],
            Yb = Lb[bb++],
            Vb = Lb[bb++];
          Qb.scrollTop != Yb && (Qb.scrollTop = Yb), Qb.scrollLeft != Vb && (Qb.scrollLeft = Vb)
        }
      }
    }

    function YL(bb, Lb) {
      let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Lb,
        Yb = bL || (bL = document.createRange());
      return Yb.setEnd(bb, Qb), Yb.setStart(bb, Lb), Yb
    }

    function VL(bb, Lb, Qb, Yb) {
      let Vb = {
        key: Lb,
        code: Lb,
        keyCode: Qb,
        which: Qb,
        cancelable: !0
      };
      Yb && ({
        altKey: Vb.altKey,
        ctrlKey: Vb.ctrlKey,
        shiftKey: Vb.shiftKey,
        metaKey: Vb.metaKey
      } = Yb);
      let Hb = new KeyboardEvent("keydown", Vb);
      Hb.synthetic = !0, bb.dispatchEvent(Hb);
      let Sb = new KeyboardEvent("keyup", Vb);
      return Sb.synthetic = !0, bb.dispatchEvent(Sb), Hb.defaultPrevented || Sb.defaultPrevented
    }

    function HL(bb) {
      return bb instanceof Window ? bb.pageYOffset > Math.max(0, bb.document.documentElement.scrollHeight - bb.innerHeight - 4) : bb.scrollTop > Math.max(1, bb.scrollHeight - bb.clientHeight - 4)
    }

    function SL(bb, Lb) {
      for (let Qb = bb, Yb = Lb;;) {
        if (3 == Qb.nodeType && Yb > 0) return {
          node: Qb,
          offset: Yb
        };
        if (1 == Qb.nodeType && Yb > 0) {
          if ("false" == Qb.contentEditable) return null;
          Qb = Qb.childNodes[Yb - 1], Yb = Ub(Qb)
        } else {
          if (!Qb.parentNode || Wb(Qb)) return null;
          Yb = yb(Qb), Qb = Qb.parentNode
        }
      }
    }

    function rL(bb, Lb) {
      for (let Qb = bb, Yb = Lb;;) {
        if (3 == Qb.nodeType && Yb < Qb.nodeValue.length) return {
          node: Qb,
          offset: Yb
        };
        if (1 == Qb.nodeType && Yb < Qb.childNodes.length) {
          if ("false" == Qb.contentEditable) return null;
          Qb = Qb.childNodes[Yb], Yb = 0
        } else {
          if (!Qb.parentNode || Wb(Qb)) return null;
          Yb = yb(Qb) + 1, Qb = Qb.parentNode
        }
      }
    }
    zb.safari && zb.safari_version >= 26 && (LL = !1);
    class fL {
      constructor(bb, Lb) {
        let Qb = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        this.node = bb, this.offset = Lb, this.precise = Qb
      }
      static before(bb, Lb) {
        return new fL(bb.parentNode, yb(bb), Lb)
      }
      static after(bb, Lb) {
        return new fL(bb.parentNode, yb(bb) + 1, Lb)
      }
    }
    var mL = function(bb) {
      return bb[bb.LTR = 0] = "LTR", bb[bb.RTL = 1] = "RTL", bb
    }(mL || (mL = {}));
    const AL = mL.LTR,
      FL = mL.RTL;

    function wL(bb) {
      let Lb = [];
      for (let Qb = 0; Qb < bb.length; Qb++) Lb.push(1 << +bb[Qb]);
      return Lb
    }
    const XL = wL("88888888888888888888888888888888888666888888787833333333337888888000000000000000000000000008888880000000000000000000000000088888888888888888888888888888888888887866668888088888663380888308888800000000000000000000000800000000000000000000000000000008"),
      GL = wL("4444448826627288999999999992222222222222222222222222222222222222222222222229999999999999999999994444444444644222822222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222999999949999999229989999223333333333"),
      TL = Object.create(null),
      kL = [];
    for (let MS of ["()", "[]", "{}"]) {
      let bb = MS.charCodeAt(0),
        Lb = MS.charCodeAt(1);
      TL[bb] = Lb, TL[Lb] = -bb
    }

    function iL(bb) {
      return bb <= 247 ? XL[bb] : 1424 <= bb && bb <= 1524 ? 2 : 1536 <= bb && bb <= 1785 ? GL[bb - 1536] : 1774 <= bb && bb <= 2220 ? 4 : 8192 <= bb && bb <= 8204 ? 256 : 64336 <= bb && bb <= 65023 ? 4 : 1
    }
    const aL = /[\u0590-\u05f4\u0600-\u06ff\u0700-\u08ac\ufb50-\ufdff]/;
    class lL {
      get dir() {
        return this.level % 2 ? FL : AL
      }
      constructor(bb, Lb, Qb) {
        this.from = bb, this.to = Lb, this.level = Qb
      }
      side(bb, Lb) {
        return this.dir == Lb == bb ? this.to : this.from
      }
      forward(bb, Lb) {
        return bb == (this.dir == Lb)
      }
      static find(bb, Lb, Qb, Yb) {
        let Vb = -1;
        for (let Hb = 0; Hb < bb.length; Hb++) {
          let Sb = bb[Hb];
          if (Sb.from <= Lb && Sb.to >= Lb) {
            if (Sb.level == Qb) return Hb;
            (Vb < 0 || (0 != Yb ? Yb < 0 ? Sb.from < Lb : Sb.to > Lb : bb[Vb].level > Sb.level)) && (Vb = Hb)
          }
        }
        if (Vb < 0) throw new RangeError("Index out of range");
        return Vb
      }
    }

    function NL(bb, Lb) {
      if (bb.length != Lb.length) return !1;
      for (let Qb = 0; Qb < bb.length; Qb++) {
        let Yb = bb[Qb],
          Vb = Lb[Qb];
        if (Yb.from != Vb.from || Yb.to != Vb.to || Yb.direction != Vb.direction || !NL(Yb.inner, Vb.inner)) return !1
      }
      return !0
    }
    const sL = [];

    function xL(bb, Lb, Qb, Yb, Vb, Hb, Sb) {
      let rb = Yb % 2 ? 2 : 1;
      if (Yb % 2 == Vb % 2)
        for (let fb = Lb, mb = 0; fb < Qb;) {
          let Lb = !0,
            Ab = !1;
          if (mb == Hb.length || fb < Hb[mb].from) {
            let bb = sL[fb];
            bb != rb && (Lb = !1, Ab = 16 == bb)
          }
          let Fb = Lb || 1 != rb ? null : [],
            wb = Lb ? Yb : Yb + 1,
            Xb = fb;
          bb: for (;;)
            if (mb < Hb.length && Xb == Hb[mb].from) {
              if (Ab) break bb;
              let Gb = Hb[mb];
              if (!Lb)
                for (let bb = Gb.to, Lb = mb + 1;;) {
                  if (bb == Qb) break bb;
                  if (!(Lb < Hb.length && Hb[Lb].from == bb)) {
                    if (sL[bb] == rb) break bb;
                    break
                  }
                  bb = Hb[Lb++].to
                }
              if (mb++, Fb) Fb.push(Gb);
              else {
                Gb.from > fb && Sb.push(new lL(fb, Gb.from, wb)), zL(bb, Gb.direction == AL != !(wb % 2) ? Yb + 1 : Yb, Vb, Gb.inner, Gb.from, Gb.to, Sb), fb = Gb.to
              }
              Xb = Gb.to
            } else {
              if (Xb == Qb || (Lb ? sL[Xb] != rb : sL[Xb] == rb)) break;
              Xb++
            } Fb ? xL(bb, fb, Xb, Yb + 1, Vb, Fb, Sb) : fb < Xb && Sb.push(new lL(fb, Xb, wb)), fb = Xb
        } else
          for (let fb = Qb, mb = Hb.length; fb > Lb;) {
            let Qb = !0,
              Ab = !1;
            if (!mb || fb > Hb[mb - 1].to) {
              let bb = sL[fb - 1];
              bb != rb && (Qb = !1, Ab = 16 == bb)
            }
            let Fb = Qb || 1 != rb ? null : [],
              wb = Qb ? Yb : Yb + 1,
              Xb = fb;
            bb: for (;;)
              if (mb && Xb == Hb[mb - 1].to) {
                if (Ab) break bb;
                let Gb = Hb[--mb];
                if (!Qb)
                  for (let bb = Gb.from, Qb = mb;;) {
                    if (bb == Lb) break bb;
                    if (!Qb || Hb[Qb - 1].to != bb) {
                      if (sL[bb - 1] == rb) break bb;
                      break
                    }
                    bb = Hb[--Qb].from
                  }
                if (Fb) Fb.push(Gb);
                else {
                  Gb.to < fb && Sb.push(new lL(Gb.to, fb, wb)), zL(bb, Gb.direction == AL != !(wb % 2) ? Yb + 1 : Yb, Vb, Gb.inner, Gb.from, Gb.to, Sb), fb = Gb.from
                }
                Xb = Gb.from
              } else {
                if (Xb == Lb || (Qb ? sL[Xb - 1] != rb : sL[Xb - 1] == rb)) break;
                Xb--
              } Fb ? xL(bb, Xb, fb, Yb + 1, Vb, Fb, Sb) : Xb < fb && Sb.push(new lL(Xb, fb, wb)), fb = Xb
          }
    }

    function zL(bb, Lb, Qb, Yb, Vb, Hb, Sb) {
      let rb = Lb % 2 ? 2 : 1;
      ! function(bb, Lb, Qb, Yb, Vb) {
        for (let Hb = 0; Hb <= Yb.length; Hb++) {
          let Sb = Hb ? Yb[Hb - 1].to : Lb,
            rb = Hb < Yb.length ? Yb[Hb].from : Qb,
            fb = Hb ? 256 : Vb;
          for (let Lb = Sb, Qb = fb, Yb = fb; Lb < rb; Lb++) {
            let Vb = iL(bb.charCodeAt(Lb));
            512 == Vb ? Vb = Qb : 8 == Vb && 4 == Yb && (Vb = 16), sL[Lb] = 4 == Vb ? 2 : Vb, 7 & Vb && (Yb = Vb), Qb = Vb
          }
          for (let bb = Sb, Lb = fb, Yb = fb; bb < rb; bb++) {
            let Vb = sL[bb];
            if (128 == Vb) bb < rb - 1 && Lb == sL[bb + 1] && 24 & Lb ? Vb = sL[bb] = Lb : sL[bb] = 256;
            else if (64 == Vb) {
              let Vb = bb + 1;
              for (; Vb < rb && 64 == sL[Vb];) Vb++;
              let Hb = bb && 8 == Lb || Vb < Qb && 8 == sL[Vb] ? 1 == Yb ? 1 : 8 : 256;
              for (let Lb = bb; Lb < Vb; Lb++) sL[Lb] = Hb;
              bb = Vb - 1
            } else 8 == Vb && 1 == Yb && (sL[bb] = 1);
            Lb = Vb, 7 & Vb && (Yb = Vb)
          }
        }
      }(bb, Vb, Hb, Yb, rb),
      function(bb, Lb, Qb, Yb, Vb) {
        let Hb = 1 == Vb ? 2 : 1;
        for (let Sb = 0, rb = 0, fb = 0; Sb <= Yb.length; Sb++) {
          let mb = Sb ? Yb[Sb - 1].to : Lb,
            Ab = Sb < Yb.length ? Yb[Sb].from : Qb;
          for (let Lb, Qb, Yb, Sb = mb; Sb < Ab; Sb++)
            if (Qb = TL[Lb = bb.charCodeAt(Sb)])
              if (Qb < 0) {
                for (let bb = rb - 3; bb >= 0; bb -= 3)
                  if (kL[bb + 1] == -Qb) {
                    let Lb = kL[bb + 2],
                      Qb = 2 & Lb ? Vb : 4 & Lb ? 1 & Lb ? Hb : Vb : 0;
                    Qb && (sL[Sb] = sL[kL[bb]] = Qb), rb = bb;
                    break
                  }
              } else {
                if (189 == kL.length) break;
                kL[rb++] = Sb, kL[rb++] = Lb, kL[rb++] = fb
              }
          else if (2 == (Yb = sL[Sb]) || 1 == Yb) {
            let bb = Yb == Vb;
            fb = bb ? 0 : 1;
            for (let Lb = rb - 3; Lb >= 0; Lb -= 3) {
              let Qb = kL[Lb + 2];
              if (2 & Qb) break;
              if (bb) kL[Lb + 2] |= 2;
              else {
                if (4 & Qb) break;
                kL[Lb + 2] |= 4
              }
            }
          }
        }
      }(bb, Vb, Hb, Yb, rb),
      function(bb, Lb, Qb, Yb) {
        for (let Vb = 0, Hb = Yb; Vb <= Qb.length; Vb++) {
          let Sb = Vb ? Qb[Vb - 1].to : bb,
            rb = Vb < Qb.length ? Qb[Vb].from : Lb;
          for (let fb = Sb; fb < rb;) {
            let Sb = sL[fb];
            if (256 == Sb) {
              let Sb = fb + 1;
              for (;;)
                if (Sb == rb) {
                  if (Vb == Qb.length) break;
                  Sb = Qb[Vb++].to, rb = Vb < Qb.length ? Qb[Vb].from : Lb
                } else {
                  if (256 != sL[Sb]) break;
                  Sb++
                } let mb = 1 == Hb,
                Ab = mb == (1 == (Sb < Lb ? sL[Sb] : Yb)) ? mb ? 1 : 2 : Yb;
              for (let Lb = Sb, Yb = Vb, Hb = Yb ? Qb[Yb - 1].to : bb; Lb > fb;) Lb == Hb && (Lb = Qb[--Yb].from, Hb = Yb ? Qb[Yb - 1].to : bb), sL[--Lb] = Ab;
              fb = Sb
            } else Hb = Sb, fb++
          }
        }
      }(Vb, Hb, Yb, rb), xL(bb, Vb, Hb, Lb, Qb, Yb, Sb)
    }

    function PL(bb, Lb, Qb) {
      if (!bb) return [new lL(0, 0, Lb == FL ? 1 : 0)];
      if (Lb == AL && !Qb.length && !aL.test(bb)) return gL(bb.length);
      if (Qb.length)
        for (; bb.length > sL.length;) sL[sL.length] = 256;
      let Yb = [],
        Vb = Lb == AL ? 0 : 1;
      return zL(bb, Vb, Vb, Qb, 0, bb.length, Yb), Yb
    }

    function gL(bb) {
      return [new lL(0, bb, 0)]
    }
    let JL = "";

    function eL(bb, Lb, Qb, Vb, Hb) {
      var Sb;
      let rb = Vb.head - bb.from,
        fb = lL.find(Lb, rb, null !== (Sb = Vb.bidiLevel) && void 0 !== Sb ? Sb : -1, Vb.assoc),
        mb = Lb[fb],
        Ab = mb.side(Hb, Qb);
      if (rb == Ab) {
        let bb = fb += Hb ? 1 : -1;
        if (bb < 0 || bb >= Lb.length) return null;
        mb = Lb[fb = bb], rb = mb.side(!Hb, Qb), Ab = mb.side(Hb, Qb)
      }
      let Fb = (0, Yb.fb)(bb.text, rb, mb.forward(Hb, Qb));
      (Fb < mb.from || Fb > mb.to) && (Fb = Ab), JL = bb.text.slice(Math.min(rb, Fb), Math.max(rb, Fb));
      let wb = fb == (Hb ? Lb.length - 1 : 0) ? null : Lb[fb + (Hb ? 1 : -1)];
      return wb && Fb == Ab && wb.level + (Hb ? 0 : 1) < mb.level ? Yb.l.cursor(wb.side(!Hb, Qb) + bb.from, wb.forward(Hb, Qb) ? 1 : -1, wb.level) : Yb.l.cursor(Fb + bb.from, mb.forward(Hb, Qb) ? -1 : 1, mb.level)
    }

    function KL(bb, Lb, Qb) {
      for (let Yb = Lb; Yb < Qb; Yb++) {
        let Lb = iL(bb.charCodeAt(Yb));
        if (1 == Lb) return AL;
        if (2 == Lb || 4 == Lb) return FL
      }
      return AL
    }
    const pL = Yb.r.define(),
      ML = Yb.r.define(),
      oL = Yb.r.define(),
      jL = Yb.r.define(),
      IL = Yb.r.define(),
      EL = Yb.r.define(),
      OL = Yb.r.define(),
      BL = Yb.r.define(),
      hL = Yb.r.define(),
      tL = Yb.r.define({
        combine: bb => bb.some((bb => bb))
      }),
      CL = Yb.r.define({
        combine: bb => bb.some((bb => bb))
      }),
      qL = Yb.r.define();
    class uL {
      constructor(bb, Lb, Qb, Yb, Vb) {
        let Hb = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        this.range = bb, this.y = Lb, this.x = Qb, this.yMargin = Yb, this.xMargin = Vb, this.isSnapshot = Hb
      }
      map(bb) {
        return bb.empty ? this : new uL(this.range.map(bb), this.y, this.x, this.yMargin, this.xMargin, this.isSnapshot)
      }
      clip(bb) {
        return this.range.to <= bb.doc.length ? this : new uL(Yb.l.cursor(bb.doc.length), this.y, this.x, this.yMargin, this.xMargin, this.isSnapshot)
      }
    }
    const cL = Yb.G.define({
        map: (bb, Lb) => bb.map(Lb)
      }),
      yL = Yb.G.define();

    function WL(bb, Lb, Qb) {
      let Yb = bb.facet(jL);
      Yb.length ? Yb[0](Lb) : window.onerror && window.onerror(String(Lb), Qb, void 0, void 0, Lb) || (Qb ? console.error(Qb + ":", Lb) : console.error(Lb))
    }
    const DL = Yb.r.define({
      combine: bb => !bb.length || bb[0]
    });
    let UL = 0;
    const ZL = Yb.r.define({
      combine: bb => bb.filter(((Lb, Qb) => {
        for (let Yb = 0; Yb < Qb; Yb++)
          if (bb[Yb].plugin == Lb.plugin) return !1;
        return !0
      }))
    });
    class nL {
      constructor(bb, Lb, Qb, Yb, Vb) {
        this.id = bb, this.create = Lb, this.domEventHandlers = Qb, this.domEventObservers = Yb, this.baseExtensions = Vb(this), this.extension = this.baseExtensions.concat(ZL.of({
          plugin: this,
          arg: void 0
        }))
      }
      of(bb) {
        return this.baseExtensions.concat(ZL.of({
          plugin: this,
          arg: bb
        }))
      }
      static define(bb, Lb) {
        const {
          eventHandlers: Qb,
          eventObservers: Yb,
          provide: Vb,
          nQ: Hb
        } = Lb || {};
        return new nL(UL++, bb, Qb, Yb, (bb => {
          let Lb = [];
          return Hb && Lb.push(bQ.of((Lb => {
            let Qb = Lb.plugin(bb);
            return Qb ? Hb(Qb) : ob.none
          }))), Vb && Lb.push(Vb(bb)), Lb
        }))
      }
      static fromClass(bb, Lb) {
        return nL.define(((Lb, Qb) => new bb(Lb, Qb)), Lb)
      }
    }
    class vL {
      constructor(bb) {
        this.spec = bb, this.mustUpdate = null, this.value = null
      }
      get plugin() {
        return this.spec && this.spec.plugin
      }
      update(bb) {
        if (this.value) {
          if (this.mustUpdate) {
            let bb = this.mustUpdate;
            if (this.mustUpdate = null, this.value.update) try {
              this.value.update(bb)
            } catch (Lb) {
              if (WL(bb.state, Lb, "CodeMirror plugin crashed"), this.value.destroy) try {
                this.value.destroy()
              } catch (Qb) {}
              this.deactivate()
            }
          }
        } else if (this.spec) try {
          this.value = this.spec.plugin.create(bb, this.spec.arg)
        } catch (Lb) {
          WL(bb.state, Lb, "CodeMirror plugin crashed"), this.deactivate()
        }
        return this
      }
      destroy(bb) {
        var Lb;
        if (null === (Lb = this.value) || void 0 === Lb ? void 0 : Lb.destroy) try {
          this.value.destroy()
        } catch (Qb) {
          WL(bb.state, Qb, "CodeMirror plugin crashed")
        }
      }
      deactivate() {
        this.spec = this.value = null
      }
    }
    const RL = Yb.r.define(),
      dL = Yb.r.define(),
      bQ = Yb.r.define(),
      LQ = Yb.r.define(),
      QQ = Yb.r.define(),
      YQ = Yb.r.define(),
      VQ = Yb.r.define();

    function HQ(bb, Lb) {
      let Qb = bb.state.facet(VQ);
      if (!Qb.length) return Qb;
      let Vb = Qb.map((Lb => Lb instanceof Function ? Lb(bb) : Lb)),
        Hb = [];
      return Yb.y.spans(Vb, Lb.from, Lb.to, {
        point() {},
        span(bb, Qb, Yb, Vb) {
          let Sb = bb - Lb.from,
            rb = Qb - Lb.from,
            fb = Hb;
          for (let Hb = Yb.length - 1; Hb >= 0; Hb--, Vb--) {
            let bb, Qb = Yb[Hb].spec.bidiIsolate;
            if (null == Qb && (Qb = KL(Lb.text, Sb, rb)), Vb > 0 && fb.length && (bb = fb[fb.length - 1]).to == Sb && bb.direction == Qb) bb.to = rb, fb = bb.inner;
            else {
              let bb = {
                from: Sb,
                to: rb,
                direction: Qb,
                inner: []
              };
              fb.push(bb), fb = bb.inner
            }
          }
        }
      }), Hb
    }
    const SQ = Yb.r.define();

    function rQ(bb) {
      let Lb = 0,
        Qb = 0,
        Yb = 0,
        Vb = 0;
      for (let Hb of bb.state.facet(SQ)) {
        let Sb = Hb(bb);
        Sb && (null != Sb.left && (Lb = Math.max(Lb, Sb.left)), null != Sb.right && (Qb = Math.max(Qb, Sb.right)), null != Sb.top && (Yb = Math.max(Yb, Sb.top)), null != Sb.bottom && (Vb = Math.max(Vb, Sb.bottom)))
      }
      return {
        left: Lb,
        right: Qb,
        top: Yb,
        bottom: Vb
      }
    }
    const fQ = Yb.r.define();
    class mQ {
      constructor(bb, Lb, Qb, Yb) {
        this.fromA = bb, this.toA = Lb, this.fromB = Qb, this.toB = Yb
      }
      join(bb) {
        return new mQ(Math.min(this.fromA, bb.fromA), Math.max(this.toA, bb.toA), Math.min(this.fromB, bb.fromB), Math.max(this.toB, bb.toB))
      }
      addToSet(bb) {
        let Lb = bb.length,
          Qb = this;
        for (; Lb > 0; Lb--) {
          let Yb = bb[Lb - 1];
          if (!(Yb.fromA > Qb.toA)) {
            if (Yb.toA < Qb.fromA) break;
            Qb = Qb.join(Yb), bb.splice(Lb - 1, 1)
          }
        }
        return bb.splice(Lb, 0, Qb), bb
      }
      static extendWithRanges(bb, Lb) {
        if (0 == Lb.length) return bb;
        let Qb = [];
        for (let Yb = 0, Vb = 0, Hb = 0;;) {
          let Sb = Yb < bb.length ? bb[Yb].fromB : 1e9,
            rb = Vb < Lb.length ? Lb[Vb] : 1e9,
            fb = Math.min(Sb, rb);
          if (1e9 == fb) break;
          let mb = fb + Hb,
            Ab = fb,
            Fb = mb;
          for (;;)
            if (Vb < Lb.length && Lb[Vb] <= Ab) {
              let Qb = Lb[Vb + 1];
              Vb += 2, Ab = Math.max(Ab, Qb);
              for (let Lb = Yb; Lb < bb.length && bb[Lb].fromB <= Ab; Lb++) Hb = bb[Lb].toA - bb[Lb].toB;
              Fb = Math.max(Fb, Qb + Hb)
            } else {
              if (!(Yb < bb.length && bb[Yb].fromB <= Ab)) break;
              {
                let Lb = bb[Yb++];
                Ab = Math.max(Ab, Lb.toB), Fb = Math.max(Fb, Lb.toA), Hb = Lb.toA - Lb.toB
              }
            } Qb.push(new mQ(mb, Fb, fb, Ab))
        }
        return Qb
      }
    }
    class AQ {
      constructor(bb, Lb, Qb) {
        this.view = bb, this.state = Lb, this.transactions = Qb, this.flags = 0, this.startState = bb.state, this.changes = Yb.ChangeSet.empty(this.startState.doc.length);
        for (let Yb of Qb) this.changes = this.changes.compose(Yb.changes);
        let Vb = [];
        this.changes.iterChangedRanges(((bb, Lb, Qb, Yb) => Vb.push(new mQ(bb, Lb, Qb, Yb)))), this.changedRanges = Vb
      }
      static create(bb, Lb, Qb) {
        return new AQ(bb, Lb, Qb)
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
        return this.transactions.some((bb => bb.selection))
      }
      get empty() {
        return 0 == this.flags && 0 == this.transactions.length
      }
    }
    const FQ = [];
    class wQ {
      constructor(bb, Lb) {
        let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this.dom = bb, this.length = Lb, this.flags = Qb, this.parent = null, bb.cmTile = this
      }
      get breakAfter() {
        return 1 & this.flags
      }
      get children() {
        return FQ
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
      sync(bb) {
        if (this.flags |= 2, 4 & this.flags) {
          this.flags &= -5;
          let bb = this.domAttrs;
          bb && function(bb, Lb) {
            for (let Qb = bb.attributes.length - 1; Qb >= 0; Qb--) {
              let Yb = bb.attributes[Qb].name;
              null == Lb[Yb] && bb.removeAttribute(Yb)
            }
            for (let Qb in Lb) {
              let Yb = Lb[Qb];
              "style" == Qb ? bb.style.cssText = Yb : bb.getAttribute(Qb) != Yb && bb.setAttribute(Qb, Yb)
            }
          }(this.dom, bb)
        }
      }
      toString() {
        return this.constructor.name + (this.children.length ? `(${this.children})` : "") + (this.breakAfter ? "#" : "")
      }
      destroy() {
        this.parent = null
      }
      setDOM(bb) {
        this.dom = bb, bb.cmTile = this
      }
      get posAtStart() {
        return this.parent ? this.parent.posBefore(this) : 0
      }
      get posAtEnd() {
        return this.posAtStart + this.length
      }
      posBefore(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.posAtStart;
        for (let Qb of this.children) {
          if (Qb == bb) return Lb;
          Lb += Qb.length + Qb.breakAfter
        }
        throw new RangeError("Invalid child in posBefore")
      }
      posAfter(bb) {
        return this.posBefore(bb) + bb.length
      }
      covers(bb) {
        return !0
      }
      coordsIn(bb, Lb) {
        return null
      }
      domPosFor(bb, Lb) {
        let Qb = yb(this.dom),
          Yb = this.length ? bb > 0 : Lb > 0;
        return new fL(this.parent.dom, Qb + (Yb ? 1 : 0), 0 == bb || bb == this.length)
      }
      markDirty(bb) {
        this.flags &= -3, bb && (this.flags |= 4), this.parent && 2 & this.parent.flags && this.parent.markDirty(!1)
      }
      get overrideDOMText() {
        return null
      }
      get root() {
        for (let bb = this; bb; bb = bb.parent)
          if (bb instanceof TQ) return bb;
        return null
      }
      static get(bb) {
        return bb.cmTile
      }
    }
    class XQ extends wQ {
      constructor(bb) {
        super(bb, 0), this._children = []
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
      append(bb) {
        this.children.push(bb), bb.parent = this
      }
      sync(bb) {
        if (2 & this.flags) return;
        super.sync(bb);
        let Lb, Qb = this.dom,
          Yb = null,
          Vb = (null === bb || void 0 === bb ? void 0 : bb.node) == Qb ? bb : null,
          Hb = 0;
        for (let Sb of this.children) {
          if (Sb.sync(bb), Hb += Sb.length + Sb.breakAfter, Lb = Yb ? Yb.nextSibling : Qb.firstChild, Vb && Lb != Sb.dom && (Vb.written = !0), Sb.dom.parentNode == Qb)
            for (; Lb && Lb != Sb.dom;) Lb = GQ(Lb);
          else Qb.insertBefore(Sb.dom, Lb);
          Yb = Sb.dom
        }
        for (Lb = Yb ? Yb.nextSibling : Qb.firstChild, Vb && Lb && (Vb.written = !0); Lb;) Lb = GQ(Lb);
        this.length = Hb
      }
    }

    function GQ(bb) {
      let Lb = bb.nextSibling;
      return bb.parentNode.removeChild(bb), Lb
    }
    class TQ extends XQ {
      constructor(bb, Lb) {
        super(Lb), this.view = bb
      }
      owns(bb) {
        for (; bb; bb = bb.parent)
          if (bb == this) return !0;
        return !1
      }
      isBlock() {
        return !0
      }
      nearest(bb) {
        for (;;) {
          if (!bb) return null;
          let Lb = wQ.get(bb);
          if (Lb && this.owns(Lb)) return Lb;
          bb = bb.parentNode
        }
      }
      blockTiles(bb) {
        for (let Lb = [], Qb = this, Yb = 0, Vb = 0;;)
          if (Yb == Qb.children.length) {
            if (!Lb.length) return;
            Qb = Qb.parent, Qb.breakAfter && Vb++, Yb = Lb.pop()
          } else {
            let Hb = Qb.children[Yb++];
            if (Hb instanceof kQ) Lb.push(Yb), Qb = Hb, Yb = 0;
            else {
              let Lb = Vb + Hb.length,
                Qb = bb(Hb, Vb);
              if (void 0 !== Qb) return Qb;
              Vb = Lb + Hb.breakAfter
            }
          }
      }
      resolveBlock(bb, Lb) {
        let Qb, Yb, Vb = -1,
          Hb = -1;
        if (this.blockTiles(((Sb, rb) => {
            let fb = rb + Sb.length;
            if (bb >= rb && bb <= fb) {
              if (Sb.isWidget() && Lb >= -1 && Lb <= 1) {
                if (32 & Sb.flags) return !0;
                16 & Sb.flags && (Qb = void 0)
              }(rb < bb || bb == fb && (Lb < -1 ? Sb.length : Sb.covers(1))) && (!Qb || !Sb.isWidget() && Qb.isWidget()) && (Qb = Sb, Vb = bb - rb), (fb > bb || bb == rb && (Lb > 1 ? Sb.length : Sb.covers(-1))) && (!Yb || !Sb.isWidget() && Yb.isWidget()) && (Yb = Sb, Hb = bb - rb)
            }
          })), !Qb && !Yb) throw new Error("No tile at position " + bb);
        return Qb && Lb < 0 || !Yb ? {
          tile: Qb,
          offset: Vb
        } : {
          tile: Yb,
          offset: Hb
        }
      }
    }
    class kQ extends XQ {
      constructor(bb, Lb) {
        super(bb), this.wrapper = Lb
      }
      isBlock() {
        return !0
      }
      covers(bb) {
        return !!this.children.length && (bb < 0 ? this.children[0].covers(-1) : this.lastChild.covers(1))
      }
      get domAttrs() {
        return this.wrapper.attributes
      }
      static of (bb, Lb) {
        let Qb = new kQ(Lb || document.createElement(bb.tagName), bb);
        return Lb || (Qb.flags |= 4), Qb
      }
    }
    class iQ extends XQ {
      constructor(bb, Lb) {
        super(bb), this.attrs = Lb
      }
      isLine() {
        return !0
      }
      static start(bb, Lb, Qb) {
        let Yb = new iQ(Lb || document.createElement("div"), bb);
        return Lb && Qb || (Yb.flags |= 4), Yb
      }
      get domAttrs() {
        return this.attrs
      }
      resolveInline(bb, Lb, Qb) {
        let Yb = null,
          Vb = -1,
          Hb = null,
          Sb = -1;
        ! function bb(rb, fb) {
          for (let mb = 0, Ab = 0; mb < rb.children.length && Ab <= fb; mb++) {
            let Fb = rb.children[mb],
              wb = Ab + Fb.length;
            wb >= fb && (Fb.isComposite() ? bb(Fb, fb - Ab) : (!Hb || Hb.isHidden && (Lb > 0 || Qb && aQ(Hb, Fb))) && (wb > fb || 32 & Fb.flags) ? (Hb = Fb, Sb = fb - Ab) : (Ab < fb || 16 & Fb.flags && !Fb.isHidden) && (Yb = Fb, Vb = fb - Ab)), Ab = wb
          }
        }(this, bb);
        let rb = (Lb < 0 ? Yb : Hb) || Yb || Hb;
        return rb ? {
          tile: rb,
          offset: rb == Yb ? Vb : Sb
        } : null
      }
      coordsIn(bb, Lb) {
        let Qb = this.resolveInline(bb, Lb, !0);
        return Qb ? Qb.tile.coordsIn(Math.max(0, Qb.offset), Lb) : function(bb) {
          let Lb = bb.dom.lastChild;
          if (!Lb) return bb.dom.getBoundingClientRect();
          let Qb = ub(Lb);
          return Qb[Qb.length - 1] || null
        }(this)
      }
      domIn(bb, Lb) {
        let Qb = this.resolveInline(bb, Lb);
        if (Qb) {
          let {
            tile: bb,
            offset: Yb
          } = Qb;
          if (this.dom.contains(bb.dom)) return bb.isText() ? new fL(bb.dom, Math.min(bb.dom.nodeValue.length, Yb)) : bb.domPosFor(Yb, 16 & bb.flags ? 1 : 32 & bb.flags ? -1 : Lb);
          let Vb = Qb.tile.parent,
            Hb = !1;
          for (let Lb of Vb.children) {
            if (Hb) return new fL(Lb.dom, 0);
            Lb == Qb.tile && (Hb = !0)
          }
        }
        return new fL(this.dom, 0)
      }
    }

    function aQ(bb, Lb) {
      let Qb = bb.coordsIn(0, 1),
        Yb = Lb.coordsIn(0, 1);
      return Qb && Yb && Yb.top < Qb.bottom
    }
    class lQ extends XQ {
      constructor(bb, Lb) {
        super(bb), this.mark = Lb
      }
      get domAttrs() {
        return this.mark.attrs
      }
      static of (bb, Lb) {
        let Qb = new lQ(Lb || document.createElement(bb.tagName), bb);
        return Lb || (Qb.flags |= 4), Qb
      }
    }
    class NQ extends wQ {
      constructor(bb, Lb) {
        super(bb, Lb.length), this.text = Lb
      }
      sync(bb) {
        2 & this.flags || (super.sync(bb), this.dom.nodeValue != this.text && (bb && bb.node == this.dom && (bb.written = !0), this.dom.nodeValue = this.text))
      }
      isText() {
        return !0
      }
      toString() {
        return JSON.stringify(this.text)
      }
      coordsIn(bb, Lb) {
        let Qb = this.dom.nodeValue.length;
        bb > Qb && (bb = Qb);
        let Yb = bb,
          Vb = bb,
          Hb = 0;
        0 == bb && Lb < 0 || bb == Qb && Lb >= 0 ? zb.chrome || zb.gecko || (bb ? (Yb--, Hb = 1) : Vb < Qb && (Vb++, Hb = -1)) : Lb < 0 ? Yb-- : Vb < Qb && Vb++;
        let Sb = YL(this.dom, Yb, Vb).getClientRects();
        if (!Sb.length) return null;
        let rb = Sb[(Hb ? Hb < 0 : Lb >= 0) ? 0 : Sb.length - 1];
        return zb.safari && !Hb && 0 == rb.width && (rb = Array.prototype.find.call(Sb, (bb => bb.width)) || rb), Hb ? Zb(rb, Hb < 0) : rb || null
      }
      static of (bb, Lb) {
        let Qb = new NQ(Lb || document.createTextNode(bb), bb);
        return Lb || (Qb.flags |= 2), Qb
      }
    }
    class sQ extends wQ {
      constructor(bb, Lb, Qb, Yb) {
        super(bb, Lb, Yb), this.widget = Qb
      }
      isWidget() {
        return !0
      }
      get isHidden() {
        return this.widget.isHidden
      }
      covers(bb) {
        return !(48 & this.flags) && (this.flags & (bb < 0 ? 64 : 128)) > 0
      }
      coordsIn(bb, Lb) {
        return this.coordsInWidget(bb, Lb, !1)
      }
      coordsInWidget(bb, Lb, Qb) {
        let Yb = this.widget.coordsAt(this.dom, bb, Lb);
        if (Yb) return Yb;
        if (Qb) return Zb(this.dom.getBoundingClientRect(), this.length ? 0 == bb : Lb <= 0);
        {
          let Lb = this.dom.getClientRects(),
            Qb = null;
          if (!Lb.length) return null;
          let Yb = !!(16 & this.flags) || !(32 & this.flags) && bb > 0;
          for (let Vb = Yb ? Lb.length - 1 : 0; Qb = Lb[Vb], !(bb > 0 ? 0 == Vb : Vb == Lb.length - 1 || Qb.top < Qb.bottom); Vb += Yb ? -1 : 1);
          return Zb(Qb, !Yb)
        }
      }
      get overrideDOMText() {
        if (!this.length) return Yb.N.empty;
        let {
          root: bb
        } = this;
        if (!bb) return Yb.N.empty;
        let Lb = this.posAtStart;
        return bb.view.state.doc.slice(Lb, Lb + this.length)
      }
      destroy() {
        super.destroy(), this.widget.destroy(this.dom)
      }
      static of (bb, Lb, Qb, Yb, Vb) {
        return Vb || (Vb = bb.toDOM(Lb), bb.editable || (Vb.contentEditable = "false")), new sQ(Vb, Qb, bb, Yb)
      }
    }
    class xQ extends wQ {
      constructor(bb) {
        let Lb = document.createElement("img");
        Lb.className = "cm-widgetBuffer", Lb.setAttribute("aria-hidden", "true"), super(Lb, 0, bb)
      }
      get isHidden() {
        return !0
      }
      get overrideDOMText() {
        return Yb.N.empty
      }
      coordsIn(bb) {
        return this.dom.getBoundingClientRect()
      }
    }
    class zQ {
      constructor(bb) {
        this.index = 0, this.beforeBreak = !1, this.parents = [], this.tile = bb
      }
      advance(bb, Lb, Qb) {
        let {
          tile: Yb,
          index: Vb,
          beforeBreak: Hb,
          parents: Sb
        } = this;
        for (; bb || Lb > 0;)
          if (Yb.isComposite())
            if (Hb) {
              if (!bb) break;
              Qb && Qb.break(), bb--, Hb = !1
            } else if (Vb == Yb.children.length) {
          if (!bb && !Sb.length) break;
          Qb && Qb.leave(Yb), Hb = !!Yb.breakAfter, ({
            tile: Yb,
            index: Vb
          } = Sb.pop()), Vb++
        } else {
          let rb = Yb.children[Vb],
            fb = rb.breakAfter;
          !(Lb > 0 ? rb.length <= bb : rb.length < bb) || Qb && !1 === Qb.skip(rb, 0, rb.length) && rb.isComposite ? (Sb.push({
            tile: Yb,
            index: Vb
          }), Yb = rb, Vb = 0, Qb && rb.isComposite() && Qb.enter(rb)) : (Hb = !!fb, Vb++, bb -= rb.length)
        } else if (Vb == Yb.length) Hb = !!Yb.breakAfter, ({
          tile: Yb,
          index: Vb
        } = Sb.pop()), Vb++;
        else {
          if (!bb) break;
          {
            let Lb = Math.min(bb, Yb.length - Vb);
            Qb && Qb.skip(Yb, Vb, Vb + Lb), bb -= Lb, Vb += Lb
          }
        }
        return this.tile = Yb, this.index = Vb, this.beforeBreak = Hb, this
      }
      get root() {
        return this.parents.length ? this.parents[0].tile : this.tile
      }
    }
    class PQ {
      constructor(bb, Lb, Qb, Yb) {
        this.from = bb, this.to = Lb, this.wrapper = Qb, this.rank = Yb
      }
    }
    class gQ {
      constructor(bb, Lb, Qb) {
        this.cache = bb, this.root = Lb, this.blockWrappers = Qb, this.curLine = null, this.lastBlock = null, this.afterWidget = null, this.pos = 0, this.wrappers = [], this.wrapperPos = 0
      }
      addText(bb, Lb, Qb, Yb) {
        var Vb;
        this.flushBuffer();
        let Hb = this.ensureMarks(Lb, Qb),
          Sb = Hb.lastChild;
        if (Sb && Sb.isText() && !(8 & Sb.flags) && Sb.length + bb.length < 512) {
          this.cache.reused.set(Sb, 2), (Hb.children[Hb.children.length - 1] = new NQ(Sb.dom, Sb.text + bb)).parent = Hb
        } else Hb.append(Yb || NQ.of(bb, null === (Vb = this.cache.find(NQ)) || void 0 === Vb ? void 0 : Vb.dom));
        this.pos += bb.length, this.afterWidget = null
      }
      addComposition(bb, Lb) {
        let Qb = this.curLine;
        Qb.dom != Lb.line.dom && (Qb.setDOM(this.cache.reused.has(Lb.line) ? jQ(Lb.line.dom) : Lb.line.dom), this.cache.reused.set(Lb.line, 2));
        let Yb = Qb;
        for (let Sb = Lb.marks.length - 1; Sb >= 0; Sb--) {
          let bb = Lb.marks[Sb],
            Qb = Yb.lastChild;
          if (Qb instanceof lQ && Qb.mark.eq(bb.mark)) Qb.dom != bb.dom && Qb.setDOM(jQ(bb.dom)), Yb = Qb;
          else {
            if (this.cache.reused.get(bb)) {
              let Lb = wQ.get(bb.dom);
              Lb && Lb.setDOM(jQ(bb.dom))
            }
            let Lb = lQ.of(bb.mark, bb.dom);
            Yb.append(Lb), Yb = Lb
          }
          this.cache.reused.set(bb, 2)
        }
        let Vb = wQ.get(bb.text);
        Vb && this.cache.reused.set(Vb, 2);
        let Hb = new NQ(bb.text, bb.text.nodeValue);
        Hb.flags |= 8, Yb.append(Hb)
      }
      addInlineWidget(bb, Lb, Qb) {
        let Yb = this.afterWidget && 48 & bb.flags && (48 & this.afterWidget.flags) == (48 & bb.flags);
        Yb || this.flushBuffer();
        let Vb = this.ensureMarks(Lb, Qb);
        Yb || 16 & bb.flags || Vb.append(this.getBuffer(1)), Vb.append(bb), this.pos += bb.length, this.afterWidget = bb
      }
      addMark(bb, Lb, Qb) {
        this.flushBuffer(), this.ensureMarks(Lb, Qb).append(bb), this.pos += bb.length, this.afterWidget = null
      }
      addBlockWidget(bb) {
        this.getBlockPos().append(bb), this.pos += bb.length, this.lastBlock = bb, this.endLine()
      }
      continueWidget(bb) {
        (this.afterWidget || this.lastBlock).length += bb, this.pos += bb
      }
      addLineStart(bb, Lb) {
        var Qb;
        bb || (bb = oQ);
        let Yb = iQ.start(bb, Lb || (null === (Qb = this.cache.find(iQ)) || void 0 === Qb ? void 0 : Qb.dom), !!Lb);
        this.getBlockPos().append(this.lastBlock = this.curLine = Yb)
      }
      addLine(bb) {
        this.getBlockPos().append(bb), this.pos += bb.length, this.lastBlock = bb, this.endLine()
      }
      addBreak() {
        this.lastBlock.flags |= 1, this.endLine(), this.pos++
      }
      addLineStartIfNotCovered(bb) {
        this.blockPosCovered() || this.addLineStart(bb)
      }
      ensureLine(bb) {
        this.curLine || this.addLineStart(bb)
      }
      ensureMarks(bb, Lb) {
        var Qb;
        let Yb = this.curLine;
        for (let Vb = bb.length - 1; Vb >= 0; Vb--) {
          let Hb, Sb = bb[Vb];
          if (Lb > 0 && (Hb = Yb.lastChild) && Hb instanceof lQ && Hb.mark.eq(Sb)) Yb = Hb, Lb--;
          else {
            let bb = lQ.of(Sb, null === (Qb = this.cache.find(lQ, (bb => bb.mark.eq(Sb)))) || void 0 === Qb ? void 0 : Qb.dom);
            Yb.append(bb), Yb = bb, Lb = 0
          }
        }
        return Yb
      }
      endLine() {
        if (this.curLine) {
          this.flushBuffer();
          let bb = this.curLine.lastChild;
          bb && MQ(this.curLine, !1) && ("BR" == bb.dom.nodeName || !bb.isWidget() || zb.ios && MQ(this.curLine, !0)) || this.curLine.append(this.cache.findWidget(EQ, 0, 32) || new sQ(EQ.toDOM(), 0, EQ, 32)), this.curLine = this.afterWidget = null
        }
      }
      updateBlockWrappers() {
        this.wrapperPos > this.pos + 1e4 && (this.blockWrappers.goto(this.pos), this.wrappers.length = 0);
        for (let bb = this.wrappers.length - 1; bb >= 0; bb--) this.wrappers[bb].to < this.pos && this.wrappers.splice(bb, 1);
        for (let bb = this.blockWrappers; bb.value && bb.from <= this.pos; bb.next())
          if (bb.to >= this.pos) {
            let Lb = new PQ(bb.from, bb.to, bb.value, bb.rank),
              Qb = this.wrappers.length;
            for (; Qb > 0 && (this.wrappers[Qb - 1].rank - Lb.rank || this.wrappers[Qb - 1].to - Lb.to) < 0;) Qb--;
            this.wrappers.splice(Qb, 0, Lb)
          } this.wrapperPos = this.pos
      }
      getBlockPos() {
        var bb;
        this.updateBlockWrappers();
        let Lb = this.root;
        for (let Qb of this.wrappers) {
          let Yb = Lb.lastChild;
          if (Qb.from < this.pos && Yb instanceof kQ && Yb.wrapper.eq(Qb.wrapper)) Lb = Yb;
          else {
            let Yb = kQ.of(Qb.wrapper, null === (bb = this.cache.find(kQ, (bb => bb.wrapper.eq(Qb.wrapper)))) || void 0 === bb ? void 0 : bb.dom);
            Lb.append(Yb), Lb = Yb
          }
        }
        return Lb
      }
      blockPosCovered() {
        let bb = this.lastBlock;
        return null != bb && !bb.breakAfter && (!bb.isWidget() || (160 & bb.flags) > 0)
      }
      getBuffer(bb) {
        let Lb = 2 | (bb < 0 ? 16 : 32),
          Qb = this.cache.find(xQ, void 0, 1);
        return Qb && (Qb.flags = Lb), Qb || new xQ(Lb)
      }
      flushBuffer() {
        !this.afterWidget || 32 & this.afterWidget.flags || (this.afterWidget.parent.append(this.getBuffer(-1)), this.afterWidget = null)
      }
    }
    class JQ {
      constructor(bb) {
        this.skipCount = 0, this.text = "", this.textOff = 0, this.cursor = bb.iter()
      }
      skip(bb) {
        this.textOff + bb <= this.text.length ? this.textOff += bb : (this.skipCount += bb - (this.text.length - this.textOff), this.text = "", this.textOff = 0)
      }
      next(bb) {
        if (this.textOff == this.text.length) {
          let {
            value: Lb,
            lineBreak: Qb,
            done: Yb
          } = this.cursor.next(this.skipCount);
          if (this.skipCount = 0, Yb) throw new Error("Ran out of text content when drawing inline views");
          this.text = Lb;
          let Vb = this.textOff = Math.min(bb, Lb.length);
          return Qb ? null : Lb.slice(0, Vb)
        }
        let Lb = Math.min(this.text.length, this.textOff + bb),
          Qb = this.text.slice(this.textOff, Lb);
        return this.textOff = Lb, Qb
      }
    }
    const eQ = [sQ, iQ, NQ, lQ, xQ, kQ, TQ];
    for (let MS = 0; MS < eQ.length; MS++) eQ[MS].bucket = MS;
    class KQ {
      constructor(bb) {
        this.view = bb, this.buckets = eQ.map((() => [])), this.index = eQ.map((() => 0)), this.reused = new Map
      }
      add(bb) {
        let Lb = bb.constructor.bucket,
          Qb = this.buckets[Lb];
        Qb.length < 6 ? Qb.push(bb) : Qb[this.index[Lb] = (this.index[Lb] + 1) % 6] = bb
      }
      find(bb, Lb) {
        let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2,
          Yb = bb.bucket,
          Vb = this.buckets[Yb],
          Hb = this.index[Yb];
        for (let Sb = Vb.length - 1; Sb >= 0; Sb--) {
          let bb = (Sb + Hb) % Vb.length,
            rb = Vb[bb];
          if ((!Lb || Lb(rb)) && !this.reused.has(rb)) return Vb.splice(bb, 1), bb < Hb && this.index[Yb]--, this.reused.set(rb, Qb), rb
        }
        return null
      }
      findWidget(bb, Lb, Qb) {
        let Yb = this.buckets[0];
        if (Yb.length)
          for (let Vb = 0, Hb = 0;; Vb++) {
            if (Vb == Yb.length) {
              if (Hb) return null;
              Hb = 1, Vb = 0
            }
            let Sb = Yb[Vb];
            if (!this.reused.has(Sb) && (0 == Hb ? Sb.widget.compare(bb) : Sb.widget.constructor == bb.constructor && bb.updateDOM(Sb.dom, this.view, Sb.widget))) return Yb.splice(Vb, 1), Vb < this.index[0] && this.index[0]--, Sb.widget == bb && Sb.length == Lb && (497 & Sb.flags) == Qb ? (this.reused.set(Sb, 1), Sb) : (this.reused.set(Sb, 2), new sQ(Sb.dom, Lb, bb, -498 & Sb.flags | Qb))
          }
      }
      reuse(bb) {
        return this.reused.set(bb, 1), bb
      }
      maybeReuse(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
        if (!this.reused.has(bb)) return this.reused.set(bb, Lb), bb.dom
      }
      clear() {
        for (let bb = 0; bb < this.buckets.length; bb++) this.buckets[bb].length = this.index[bb] = 0
      }
    }
    class pQ {
      constructor(bb, Lb, Qb, Vb, Hb) {
        this.view = bb, this.nQ = Vb, this.disallowBlockEffectsFor = Hb, this.openWidget = !1, this.openMarks = 0, this.cache = new KQ(bb), this.text = new JQ(bb.state.doc), this.builder = new gQ(this.cache, new TQ(bb, bb.contentDOM), Yb.y.iter(Qb)), this.cache.reused.set(Lb, 2), this.old = new zQ(Lb), this.reuseWalker = {
          skip: (bb, Lb, Qb) => {
            if (this.cache.add(bb), bb.isComposite()) return !1
          },
          enter: bb => this.cache.add(bb),
          leave: () => {},
          break: () => {}
        }
      }
      run(bb, Lb) {
        let Qb = Lb && this.getCompositionContext(Lb.text);
        for (let Yb = 0, Vb = 0, Hb = 0;;) {
          let Sb = Hb < bb.length ? bb[Hb++] : null,
            rb = Sb ? Sb.fromA : this.old.root.length;
          if (rb > Yb) {
            let bb = rb - Yb;
            this.preserve(bb, !Hb, !Sb), Yb = rb, Vb += bb
          }
          if (!Sb) break;
          Lb && Sb.fromA <= Lb.range.fromA && Sb.toA >= Lb.range.toA ? (this.forward(Sb.fromA, Lb.range.fromA, Lb.range.fromA < Lb.range.toA ? 1 : -1), this.emit(Vb, Lb.range.fromB), this.cache.clear(), this.builder.addComposition(Lb, Qb), this.text.skip(Lb.range.toB - Lb.range.fromB), this.forward(Lb.range.fromA, Sb.toA), this.emit(Lb.range.toB, Sb.toB)) : (this.forward(Sb.fromA, Sb.toA), this.emit(Vb, Sb.toB)), Vb = Sb.toB, Yb = Sb.toA
        }
        return this.builder.curLine && this.builder.endLine(), this.builder.root
      }
      preserve(bb, Lb, Qb) {
        let Yb = function(bb) {
            let Lb = [];
            for (let Qb = bb.parents.length; Qb > 1; Qb--) {
              let Yb = Qb == bb.parents.length ? bb.tile : bb.parents[Qb].tile;
              Yb instanceof lQ && Lb.push(Yb.mark)
            }
            return Lb
          }(this.old),
          Vb = this.openMarks;
        this.old.advance(bb, Qb ? 1 : -1, {
          skip: (bb, Lb, Qb) => {
            if (bb.isWidget())
              if (this.openWidget) this.builder.continueWidget(Qb - Lb);
              else {
                let Hb = Qb > 0 || Lb < bb.length ? sQ.of(bb.widget, this.view, Qb - Lb, 496 & bb.flags, this.cache.maybeReuse(bb)) : this.cache.reuse(bb);
                256 & Hb.flags ? (Hb.flags &= -2, this.builder.addBlockWidget(Hb)) : (this.builder.ensureLine(null), this.builder.addInlineWidget(Hb, Yb, Vb), Vb = Yb.length)
              }
            else if (bb.isText()) this.builder.ensureLine(null), Lb || Qb != bb.length || this.cache.reused.has(bb) ? (this.cache.add(bb), this.builder.addText(bb.text.slice(Lb, Qb), Yb, Vb)) : this.builder.addText(bb.text, Yb, Vb, this.cache.reuse(bb)), Vb = Yb.length;
            else if (bb.isLine()) bb.flags &= -2, this.cache.reused.set(bb, 1), this.builder.addLine(bb);
            else if (bb instanceof xQ) this.cache.add(bb);
            else {
              if (!(bb instanceof lQ)) return !1;
              this.builder.ensureLine(null), this.builder.addMark(bb, Yb, Vb), this.cache.reused.set(bb, 1), Vb = Yb.length
            }
            this.openWidget = !1
          },
          enter: bb => {
            bb.isLine() ? this.builder.addLineStart(bb.attrs, this.cache.maybeReuse(bb)) : (this.cache.add(bb), bb instanceof lQ && Yb.unshift(bb.mark)), this.openWidget = !1
          },
          leave: bb => {
            bb.isLine() ? Yb.length && (Yb.length = Vb = 0) : bb instanceof lQ && (Yb.shift(), Vb = Math.min(Vb, Yb.length))
          },
          break: () => {
            this.builder.addBreak(), this.openWidget = !1
          }
        }), this.text.skip(bb)
      }
      emit(bb, Lb) {
        let Qb = null,
          Vb = this.builder,
          Hb = 0,
          Sb = Yb.y.spans(this.nQ, bb, Lb, {
            point: (bb, Lb, Yb, Sb, rb, fb) => {
              if (Yb instanceof Eb) {
                if (this.disallowBlockEffectsFor[fb]) {
                  if (Yb.block) throw new RangeError("Block decorations may not be specified via plugins");
                  if (Lb > this.view.state.doc.lineAt(bb).to) throw new RangeError("Decorations that replace line breaks may not be specified via plugins")
                }
                if (Hb = Sb.length, rb > Sb.length) Vb.continueWidget(Lb - bb);
                else {
                  let Hb = Yb.widget || (Yb.block ? IQ.block : IQ.inline),
                    fb = function(bb) {
                      let Lb = bb.isReplace ? (bb.startSide < 0 ? 64 : 0) | (bb.endSide > 0 ? 128 : 0) : bb.startSide > 0 ? 32 : 16;
                      bb.block && (Lb |= 256);
                      return Lb
                    }(Yb),
                    mb = this.cache.findWidget(Hb, Lb - bb, fb) || sQ.of(Hb, this.view, Lb - bb, fb);
                  Yb.block ? (Yb.startSide > 0 && Vb.addLineStartIfNotCovered(Qb), Vb.addBlockWidget(mb)) : (Vb.ensureLine(Qb), Vb.addInlineWidget(mb, Sb, rb))
                }
                Qb = null
              } else Qb = function(bb, Lb) {
                let Qb = Lb.spec.attributes,
                  Yb = Lb.spec.class;
                if (!Qb && !Yb) return bb;
                bb || (bb = {
                  class: "cm-line"
                });
                Qb && Pb(Qb, bb);
                Yb && (bb.class += " " + Yb);
                return bb
              }(Qb, Yb);
              Lb > bb && this.text.skip(Lb - bb)
            },
            span: (bb, Lb, Yb, Hb) => {
              for (let Sb = bb; Sb < Lb;) {
                let rb = this.text.next(Math.min(512, Lb - Sb));
                null == rb ? (Vb.addLineStartIfNotCovered(Qb), Vb.addBreak(), Sb++) : (Vb.ensureLine(Qb), Vb.addText(rb, Yb, Sb == bb ? Hb : Yb.length), Sb += rb.length), Qb = null
              }
            }
          });
        Vb.addLineStartIfNotCovered(Qb), this.openWidget = Sb > Hb, this.openMarks = Sb
      }
      forward(bb, Lb) {
        let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
        Lb - bb <= 10 ? this.old.advance(Lb - bb, Qb, this.reuseWalker) : (this.old.advance(5, -1, this.reuseWalker), this.old.advance(Lb - bb - 10, -1), this.old.advance(5, Qb, this.reuseWalker))
      }
      getCompositionContext(bb) {
        let Lb = [],
          Qb = null;
        for (let Yb = bb.parentNode;; Yb = Yb.parentNode) {
          let bb = wQ.get(Yb);
          if (Yb == this.view.contentDOM) break;
          bb instanceof lQ ? Lb.push(bb) : (null === bb || void 0 === bb ? void 0 : bb.isLine()) ? Qb = bb : bb instanceof kQ || ("DIV" != Yb.nodeName || Qb || Yb == this.view.contentDOM ? Qb || Lb.push(lQ.of(new jb({
            tagName: Yb.nodeName.toLowerCase(),
            attributes: Kb(Yb)
          }), Yb)) : Qb = new iQ(Yb, oQ))
        }
        return {
          line: Qb,
          marks: Lb
        }
      }
    }

    function MQ(bb, Lb) {
      let Qb = bb => {
        for (let Yb of bb.children)
          if ((Lb ? Yb.isText() : Yb.length) || Qb(Yb)) return !0;
        return !1
      };
      return Qb(bb)
    }
    const oQ = {
      class: "cm-line"
    };

    function jQ(bb) {
      let Lb = wQ.get(bb);
      return Lb && Lb.setDOM(bb.cloneNode()), bb
    }
    class IQ extends pb {
      constructor(bb) {
        super(), this.tag = bb
      }
      eq(bb) {
        return bb.tag == this.tag
      }
      toDOM() {
        return document.createElement(this.tag)
      }
      updateDOM(bb) {
        return bb.nodeName.toLowerCase() == this.tag
      }
      get isHidden() {
        return !0
      }
    }
    IQ.inline = new IQ("span"), IQ.block = new IQ("div");
    const EQ = new class extends pb {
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
    class OQ {
      constructor(bb) {
        this.view = bb, this.nQ = [], this.blockWrappers = [], this.dynamicDecorationMap = [!1], this.domChanged = null, this.hasComposition = null, this.editContextFormatting = ob.none, this.lastCompositionAfterCursor = !1, this.minWidth = 0, this.minWidthFrom = 0, this.minWidthTo = 0, this.impreciseAnchor = null, this.impreciseHead = null, this.forceSelection = !1, this.lastUpdate = Date.now(), this.updateDeco(), this.tile = new TQ(bb, bb.contentDOM), this.updateInner([new mQ(0, 0, 0, bb.state.doc.length)], null)
      }
      update(bb) {
        var Lb;
        let Qb = bb.changedRanges;
        this.minWidth > 0 && Qb.length && (Qb.every((bb => {
          let {
            fromA: Lb,
            toA: Qb
          } = bb;
          return Qb < this.minWidthFrom || Lb > this.minWidthTo
        })) ? (this.minWidthFrom = bb.changes.mapPos(this.minWidthFrom, 1), this.minWidthTo = bb.changes.mapPos(this.minWidthTo, 1)) : this.minWidth = this.minWidthFrom = this.minWidthTo = 0), this.updateEditContextFormatting(bb);
        let Vb = -1;
        this.view.inputState.composing >= 0 && !this.view.observer.editContext && ((null === (Lb = this.domChanged) || void 0 === Lb ? void 0 : Lb.newSel) ? Vb = this.domChanged.newSel.head : function(bb, Lb) {
          let Qb = !1;
          Lb && bb.iterChangedRanges(((bb, Yb) => {
            bb < Lb.to && Yb > Lb.from && (Qb = !0)
          }));
          return Qb
        }(bb.changes, this.hasComposition) || bb.selectionSet || (Vb = bb.state.selection.main.head));
        let Hb = Vb > -1 ? function(bb, Lb, Qb) {
          let Yb = hQ(bb, Qb);
          if (!Yb) return null;
          let {
            node: Vb,
            from: Hb,
            to: Sb
          } = Yb, rb = Vb.nodeValue;
          if (/[\n\r]/.test(rb)) return null;
          if (bb.state.doc.sliceString(Yb.from, Yb.to) != rb) return null;
          let fb = Lb.invertedDesc;
          return {
            range: new mQ(fb.mapPos(Hb), fb.mapPos(Sb), Hb, Sb),
            text: Vb
          }
        }(this.view, bb.changes, Vb) : null;
        if (this.domChanged = null, this.hasComposition) {
          let {
            from: Lb,
            to: Yb
          } = this.hasComposition;
          Qb = new mQ(Lb, Yb, bb.changes.mapPos(Lb, -1), bb.changes.mapPos(Yb, 1)).addToSet(Qb.slice())
        }
        this.hasComposition = Hb ? {
          from: Hb.range.fromB,
          to: Hb.range.toB
        } : null, (zb.ie || zb.chrome) && !Hb && bb && bb.state.doc.lines != bb.startState.doc.lines && (this.forceSelection = !0);
        let Sb = this.nQ,
          rb = this.blockWrappers;
        this.updateDeco();
        let fb = function(bb, Lb, Qb) {
          let Vb = new tQ;
          return Yb.y.compare(bb, Lb, Qb, Vb), Vb.changes
        }(Sb, this.nQ, bb.changes);
        fb.length && (Qb = mQ.extendWithRanges(Qb, fb));
        let mb = function(bb, Lb, Qb) {
          let Vb = new CQ;
          return Yb.y.compare(bb, Lb, Qb, Vb), Vb.changes
        }(rb, this.blockWrappers, bb.changes);
        return mb.length && (Qb = mQ.extendWithRanges(Qb, mb)), Hb && !Qb.some((bb => bb.fromA <= Hb.range.fromA && bb.toA >= Hb.range.toA)) && (Qb = Hb.range.addToSet(Qb.slice())), !(2 & this.tile.flags && 0 == Qb.length) && (this.updateInner(Qb, Hb), bb.transactions.length && (this.lastUpdate = Date.now()), !0)
      }
      updateInner(bb, Lb) {
        this.view.viewState.mustMeasureContent = !0;
        let {
          observer: Qb
        } = this.view;
        Qb.ignore((() => {
          if (Lb || bb.length) {
            let Qb = this.tile,
              Yb = new pQ(this.view, Qb, this.blockWrappers, this.nQ, this.dynamicDecorationMap);
            Lb && wQ.get(Lb.text) && Yb.cache.reused.set(wQ.get(Lb.text), 2), this.tile = Yb.run(bb, Lb), BQ(Qb, Yb.cache.reused)
          }
          this.tile.dom.style.height = this.view.viewState.contentHeight / this.view.scaleY + "px", this.tile.dom.style.flexBasis = this.minWidth ? this.minWidth + "px" : "";
          let Yb = zb.chrome || zb.ios ? {
            node: Qb.selectionRange.focusNode,
            written: !1
          } : void 0;
          this.tile.sync(Yb), !Yb || !Yb.written && Qb.selectionRange.focusNode == Yb.node && this.tile.dom.contains(Yb.node) || (this.forceSelection = !0), this.tile.dom.style.height = ""
        }));
        let Yb = [];
        if (this.view.viewport.from || this.view.viewport.to < this.view.state.doc.length)
          for (let Vb of this.tile.children) Vb.isWidget() && Vb.widget instanceof qQ && Yb.push(Vb.dom);
        Qb.updateGaps(Yb)
      }
      updateEditContextFormatting(bb) {
        this.editContextFormatting = this.editContextFormatting.map(bb.changes);
        for (let Lb of bb.transactions)
          for (let bb of Lb.effects) bb.is(yL) && (this.editContextFormatting = bb.value)
      }
      updateSelection() {
        let bb = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        !(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && this.view.observer.selectionRange.focusNode || this.view.observer.readSelectionRange();
        let {
          dom: Lb
        } = this.tile, Qb = this.view.root.activeElement, Yb = Qb == Lb, Vb = !Yb && !(this.view.state.facet(DL) || Lb.tabIndex > -1) && qb(Lb, this.view.observer.selectionRange) && !(Qb && Lb.contains(Qb));
        if (!(Yb || bb || Vb)) return;
        let Hb = this.forceSelection;
        this.forceSelection = !1;
        let Sb, rb, fb = this.view.state.selection.main;
        if (fb.empty ? rb = Sb = this.inlineDOMNearPos(fb.anchor, fb.assoc || 1) : (rb = this.inlineDOMNearPos(fb.head, fb.head == fb.from ? 1 : -1), Sb = this.inlineDOMNearPos(fb.anchor, fb.anchor == fb.from ? 1 : -1)), zb.gecko && fb.empty && !this.hasComposition && (1 == (mb = Sb).node.nodeType && mb.node.firstChild && (0 == mb.offset || "false" == mb.node.childNodes[mb.offset - 1].contentEditable) && (mb.offset == mb.node.childNodes.length || "false" == mb.node.childNodes[mb.offset].contentEditable))) {
          let bb = document.createTextNode("");
          this.view.observer.ignore((() => Sb.node.insertBefore(bb, Sb.node.childNodes[Sb.offset] || null))), Sb = rb = new fL(bb, 0), Hb = !0
        }
        var mb;
        let Ab = this.view.observer.selectionRange;
        !Hb && Ab.focusNode && (cb(Sb.node, Sb.offset, Ab.anchorNode, Ab.anchorOffset) && cb(rb.node, rb.offset, Ab.focusNode, Ab.focusOffset) || this.suppressWidgetCursorChange(Ab, fb)) || (this.view.observer.ignore((() => {
          zb.android && zb.chrome && Lb.contains(Ab.focusNode) && function(bb, Lb) {
            for (let Qb = bb; Qb && Qb != Lb; Qb = Qb.assignedSlot || Qb.parentNode)
              if (1 == Qb.nodeType && "false" == Qb.contentEditable) return !0;
            return !1
          }(Ab.focusNode, Lb) && (Lb.blur(), Lb.focus({
            preventScroll: !0
          }));
          let bb = tb(this.view.root);
          if (bb)
            if (fb.empty) {
              if (zb.gecko) {
                let bb = (Yb = Sb.node, Hb = Sb.offset, 1 != Yb.nodeType ? 0 : (Hb && "false" == Yb.childNodes[Hb - 1].contentEditable ? 1 : 0) | (Hb < Yb.childNodes.length && "false" == Yb.childNodes[Hb].contentEditable ? 2 : 0));
                if (bb && 3 != bb) {
                  let Lb = (1 == bb ? SL : rL)(Sb.node, Sb.offset);
                  Lb && (Sb = new fL(Lb.node, Lb.offset))
                }
              }
              bb.collapse(Sb.node, Sb.offset), null != fb.bidiLevel && void 0 !== bb.caretBidiLevel && (bb.caretBidiLevel = fb.bidiLevel)
            } else if (bb.extend) {
            bb.collapse(Sb.node, Sb.offset);
            try {
              bb.extend(rb.node, rb.offset)
            } catch (mb) {}
          } else {
            let Lb = document.createRange();
            fb.anchor > fb.head && ([Sb, rb] = [rb, Sb]), Lb.setEnd(rb.node, rb.offset), Lb.setStart(Sb.node, Sb.offset), bb.removeAllRanges(), bb.addRange(Lb)
          } else;
          var Yb, Hb;
          Vb && this.view.root.activeElement == Lb && (Lb.blur(), Qb && Qb.focus())
        })), this.view.observer.setSelectionRange(Sb, rb)), this.impreciseAnchor = Sb.precise ? null : new fL(Ab.anchorNode, Ab.anchorOffset), this.impreciseHead = rb.precise ? null : new fL(Ab.focusNode, Ab.focusOffset)
      }
      suppressWidgetCursorChange(bb, Lb) {
        return this.hasComposition && Lb.empty && cb(bb.focusNode, bb.focusOffset, bb.anchorNode, bb.anchorOffset) && this.posFromDOM(bb.focusNode, bb.focusOffset) == Lb.head
      }
      enforceCursorAssoc() {
        if (this.hasComposition) return;
        let {
          view: bb
        } = this, Lb = bb.state.selection.main, Qb = tb(bb.root), {
          anchorNode: Yb,
          anchorOffset: Vb
        } = bb.observer.selectionRange;
        if (!Qb || !Lb.empty || !Lb.assoc || !Qb.modify) return;
        let Hb = this.lineAt(Lb.head, Lb.assoc);
        if (!Hb) return;
        let Sb = Hb.posAtStart;
        if (Lb.head == Sb || Lb.head == Sb + Hb.length) return;
        let rb = this.coordsAt(Lb.head, -1),
          fb = this.coordsAt(Lb.head, 1);
        if (!rb || !fb || rb.bottom > fb.top) return;
        let mb = this.domAtPos(Lb.head + Lb.assoc, Lb.assoc);
        Qb.collapse(mb.node, mb.offset), Qb.modify("move", Lb.assoc < 0 ? "forward" : "backward", "lineboundary"), bb.observer.readSelectionRange();
        let Ab = bb.observer.selectionRange;
        bb.docView.posFromDOM(Ab.anchorNode, Ab.anchorOffset) != Lb.from && Qb.collapse(Yb, Vb)
      }
      posFromDOM(bb, Lb) {
        let Qb = this.tile.nearest(bb);
        if (!Qb) return 2 & this.tile.dom.compareDocumentPosition(bb) ? 0 : this.view.state.doc.length;
        let Yb = Qb.posAtStart;
        if (!Qb.isComposite()) return Qb.isText() ? bb == Qb.dom ? Yb + Lb : Yb + (Lb ? Qb.length : 0) : Yb;
        {
          let Vb;
          if (bb == Qb.dom) Vb = Qb.dom.childNodes[Lb];
          else {
            let Yb = 0 == Ub(bb) ? 0 : 0 == Lb ? -1 : 1;
            for (;;) {
              let Lb = bb.parentNode;
              if (Lb == Qb.dom) break;
              0 == Yb && Lb.firstChild != Lb.lastChild && (Yb = bb == Lb.firstChild ? -1 : 1), bb = Lb
            }
            Vb = Yb < 0 ? bb : bb.nextSibling
          }
          if (Vb == Qb.dom.firstChild) return Yb;
          for (; Vb && !wQ.get(Vb);) Vb = Vb.nextSibling;
          if (!Vb) return Yb + Qb.length;
          for (let bb = 0, Lb = Yb;; bb++) {
            let Yb = Qb.children[bb];
            if (Yb.dom == Vb) return Lb;
            Lb += Yb.length + Yb.breakAfter
          }
        }
      }
      domAtPos(bb, Lb) {
        let {
          tile: Qb,
          offset: Yb
        } = this.tile.resolveBlock(bb, Lb);
        return Qb.isWidget() ? Qb.domPosFor(bb, Lb) : Qb.domIn(Yb, Lb)
      }
      inlineDOMNearPos(bb, Lb) {
        let Qb, Yb, Vb = -1,
          Hb = !1,
          Sb = -1,
          rb = !1;
        return this.tile.blockTiles(((Lb, fb) => {
          if (Lb.isWidget()) {
            if (32 & Lb.flags && fb >= bb) return !0;
            16 & Lb.flags && (Hb = !0)
          } else {
            let mb = fb + Lb.length;
            if (fb <= bb && (Qb = Lb, Vb = bb - fb, Hb = mb < bb), mb >= bb && !Yb && (Yb = Lb, Sb = bb - fb, rb = fb > bb), fb > bb && Yb) return !0
          }
        })), Qb || Yb ? (Hb && Yb ? Qb = null : rb && Qb && (Yb = null), Qb && Lb < 0 || !Yb ? Qb.domIn(Vb, Lb) : Yb.domIn(Sb, Lb)) : this.domAtPos(bb, Lb)
      }
      coordsAt(bb, Lb) {
        let {
          tile: Qb,
          offset: Yb
        } = this.tile.resolveBlock(bb, Lb);
        return Qb.isWidget() ? Qb.widget instanceof qQ ? null : Qb.coordsInWidget(Yb, Lb, !0) : Qb.coordsIn(Yb, Lb)
      }
      lineAt(bb, Lb) {
        let {
          tile: Qb
        } = this.tile.resolveBlock(bb, Lb);
        return Qb.isLine() ? Qb : null
      }
      coordsForChar(bb) {
        let {
          tile: Lb,
          offset: Qb
        } = this.tile.resolveBlock(bb, 1);
        if (!Lb.isLine()) return null;
        return function bb(Lb, Qb) {
          if (Lb.isComposite())
            for (let Yb of Lb.children) {
              if (Yb.length >= Qb) {
                let Lb = bb(Yb, Qb);
                if (Lb) return Lb
              }
              if ((Qb -= Yb.length) < 0) break
            } else if (Lb.isText() && Qb < Lb.length) {
              let bb = (0, Yb.fb)(Lb.text, Qb);
              if (bb == Qb) return null;
              let Vb = YL(Lb.dom, Qb, bb).getClientRects();
              for (let Lb = 0; Lb < Vb.length; Lb++) {
                let bb = Vb[Lb];
                if (Lb == Vb.length - 1 || bb.top < bb.bottom && bb.left < bb.right) return bb
              }
            } return null
        }(Lb, Qb)
      }
      measureVisibleLineHeights(bb) {
        let Lb = [],
          {
            from: Qb,
            to: Yb
          } = bb,
          Vb = this.view.contentDOM.clientWidth,
          Hb = Vb > Math.max(this.view.scrollDOM.clientWidth, this.minWidth) + 1,
          Sb = -1,
          rb = this.view.textDirection == mL.LTR,
          fb = 0,
          mb = (bb, Ab, Fb) => {
            for (let wb = 0; wb < bb.children.length && !(Ab > Yb); wb++) {
              let Yb = bb.children[wb],
                Xb = Ab + Yb.length,
                Gb = Yb.dom.getBoundingClientRect(),
                {
                  height: Tb
                } = Gb;
              if (Fb && !wb && (fb += Gb.top - Fb.top), Yb instanceof kQ) Xb > Qb && mb(Yb, Ab, Gb);
              else if (Ab >= Qb && (fb > 0 && Lb.push(-fb), Lb.push(Tb + fb), fb = 0, Hb)) {
                let bb = Yb.dom.lastChild,
                  Lb = bb ? ub(bb) : [];
                if (Lb.length) {
                  let bb = Lb[Lb.length - 1],
                    Qb = rb ? bb.right - Gb.left : Gb.right - bb.left;
                  Qb > Sb && (Sb = Qb, this.minWidth = Vb, this.minWidthFrom = Ab, this.minWidthTo = Xb)
                }
              }
              Fb && wb == bb.children.length - 1 && (fb += Fb.bottom - Gb.bottom), Ab = Xb + Yb.breakAfter
            }
          };
        return mb(this.tile, 0, null), Lb
      }
      textDirectionAt(bb) {
        let {
          tile: Lb
        } = this.tile.resolveBlock(bb, 1);
        return "rtl" == getComputedStyle(Lb.dom).direction ? mL.RTL : mL.LTR
      }
      measureTextSize() {
        let bb = this.tile.blockTiles((bb => {
          if (bb.isLine() && bb.children.length && bb.length <= 20) {
            let Lb, Qb = 0;
            for (let Yb of bb.children) {
              if (!Yb.isText() || /[^ -~]/.test(Yb.text)) return;
              let bb = ub(Yb.dom);
              if (1 != bb.length) return;
              Qb += bb[0].width, Lb = bb[0].height
            }
            if (Qb) return {
              lineHeight: bb.dom.getBoundingClientRect().height,
              charWidth: Qb / bb.length,
              textHeight: Lb
            }
          }
        }));
        if (bb) return bb;
        let Lb, Qb, Yb, Vb = document.createElement("div");
        return Vb.className = "cm-line", Vb.style.width = "99999px", Vb.style.position = "absolute", Vb.textContent = "abc def ghi jkl mno pqr stu", this.view.observer.ignore((() => {
          this.tile.dom.appendChild(Vb);
          let bb = ub(Vb.firstChild)[0];
          Lb = Vb.getBoundingClientRect().height, Qb = bb && bb.width ? bb.width / 27 : 7, Yb = bb && bb.height ? bb.height : Lb, Vb.remove()
        })), {
          lineHeight: Lb,
          charWidth: Qb,
          textHeight: Yb
        }
      }
      computeBlockGapDeco() {
        let bb = [],
          Lb = this.view.viewState;
        for (let Qb = 0, Yb = 0;; Yb++) {
          let Vb = Yb == Lb.viewports.length ? null : Lb.viewports[Yb],
            Hb = Vb ? Vb.from - 1 : this.view.state.doc.length;
          if (Hb > Qb) {
            let Yb = (Lb.lineBlockAt(Hb).bottom - Lb.lineBlockAt(Qb).top) / this.view.scaleY;
            bb.push(ob.replace({
              widget: new qQ(Yb),
              block: !0,
              inclusive: !0,
              isBlockGap: !0
            }).range(Qb, Hb))
          }
          if (!Vb) break;
          Qb = Vb.to + 1
        }
        return ob.set(bb)
      }
      updateDeco() {
        let bb = 1,
          Lb = this.view.state.facet(bQ).map((Lb => (this.dynamicDecorationMap[bb++] = "function" == typeof Lb) ? Lb(this.view) : Lb)),
          Qb = !1,
          Vb = this.view.state.facet(QQ).map(((bb, Lb) => {
            let Yb = "function" == typeof bb;
            return Yb && (Qb = !0), Yb ? bb(this.view) : bb
          }));
        for (Vb.length && (this.dynamicDecorationMap[bb++] = Qb, Lb.push(Yb.y.join(Vb))), this.nQ = [this.editContextFormatting, ...Lb, this.computeBlockGapDeco(), this.view.viewState.lineGapDeco]; bb < this.nQ.length;) this.dynamicDecorationMap[bb++] = !1;
        this.blockWrappers = this.view.state.facet(LQ).map((bb => "function" == typeof bb ? bb(this.view) : bb))
      }
      scrollIntoView(bb) {
        var Lb;
        if (bb.isSnapshot) {
          let Lb = this.view.viewState.lineBlockAt(bb.range.head);
          return this.view.scrollDOM.scrollTop = Lb.top - bb.yMargin, void(this.view.scrollDOM.scrollLeft = bb.xMargin)
        }
        for (let Ab of this.view.state.facet(qL)) try {
          if (Ab(this.view, bb.range, bb)) return !0
        } catch (mb) {
          WL(this.view.state, mb, "scroll handler")
        }
        let Qb, {
            range: Yb
          } = bb,
          Vb = this.coordsAt(Yb.head, null !== (Lb = Yb.assoc) && void 0 !== Lb ? Lb : Yb.empty ? 0 : Yb.head > Yb.anchor ? -1 : 1);
        if (!Vb) return;
        !Yb.empty && (Qb = this.coordsAt(Yb.anchor, Yb.anchor > Yb.head ? -1 : 1)) && (Vb = {
          left: Math.min(Vb.left, Qb.left),
          top: Math.min(Vb.top, Qb.top),
          right: Math.max(Vb.right, Qb.right),
          bottom: Math.max(Vb.bottom, Qb.bottom)
        });
        let Hb = rQ(this.view),
          Sb = {
            left: Vb.left - Hb.left,
            top: Vb.top - Hb.top,
            right: Vb.right + Hb.right,
            bottom: Vb.bottom + Hb.bottom
          },
          {
            offsetWidth: rb,
            offsetHeight: fb
          } = this.view.scrollDOM;
        if (function(bb, Lb, Qb, Yb, Vb, Hb, Sb, rb) {
            let fb = bb.ownerDocument,
              mb = fb.defaultView || window;
            for (let Ab = bb, Fb = !1; Ab && !Fb;)
              if (1 == Ab.nodeType) {
                let bb, wb = Ab == fb.body,
                  Xb = 1,
                  Gb = 1;
                if (wb) bb = nb(mb);
                else {
                  if (/^(fixed|sticky)$/.test(getComputedStyle(Ab).position) && (Fb = !0), Ab.scrollHeight <= Ab.clientHeight && Ab.scrollWidth <= Ab.clientWidth) {
                    Ab = Ab.assignedSlot || Ab.parentNode;
                    continue
                  }
                  let Lb = Ab.getBoundingClientRect();
                  ({
                    scaleX: Xb,
                    scaleY: Gb
                  } = vb(Ab, Lb)), bb = {
                    left: Lb.left,
                    right: Lb.left + Ab.clientWidth * Xb,
                    top: Lb.top,
                    bottom: Lb.top + Ab.clientHeight * Gb
                  }
                }
                let Tb = 0,
                  kb = 0;
                if ("nearest" == Vb) Lb.top < bb.top + Sb ? (kb = Lb.top - (bb.top + Sb), Qb > 0 && Lb.bottom > bb.bottom + kb && (kb = Lb.bottom - bb.bottom + Sb)) : Lb.bottom > bb.bottom - Sb && (kb = Lb.bottom - bb.bottom + Sb, Qb < 0 && Lb.top - kb < bb.top && (kb = Lb.top - (bb.top + Sb)));
                else {
                  let Yb = Lb.bottom - Lb.top,
                    Hb = bb.bottom - bb.top;
                  kb = ("center" == Vb && Yb <= Hb ? Lb.top + Yb / 2 - Hb / 2 : "start" == Vb || "center" == Vb && Qb < 0 ? Lb.top - Sb : Lb.bottom - Hb + Sb) - bb.top
                }
                if ("nearest" == Yb ? Lb.left < bb.left + Hb ? (Tb = Lb.left - (bb.left + Hb), Qb > 0 && Lb.right > bb.right + Tb && (Tb = Lb.right - bb.right + Hb)) : Lb.right > bb.right - Hb && (Tb = Lb.right - bb.right + Hb, Qb < 0 && Lb.left < bb.left + Tb && (Tb = Lb.left - (bb.left + Hb))) : Tb = ("center" == Yb ? Lb.left + (Lb.right - Lb.left) / 2 - (bb.right - bb.left) / 2 : "start" == Yb == rb ? Lb.left - Hb : Lb.right - (bb.right - bb.left) + Hb) - bb.left, Tb || kb)
                  if (wb) mb.scrollBy(Tb, kb);
                  else {
                    let bb = 0,
                      Qb = 0;
                    if (kb) {
                      let bb = Ab.scrollTop;
                      Ab.scrollTop += kb / Gb, Qb = (Ab.scrollTop - bb) * Gb
                    }
                    if (Tb) {
                      let Lb = Ab.scrollLeft;
                      Ab.scrollLeft += Tb / Xb, bb = (Ab.scrollLeft - Lb) * Xb
                    }
                    Lb = {
                      left: Lb.left - bb,
                      top: Lb.top - Qb,
                      right: Lb.right - bb,
                      bottom: Lb.bottom - Qb
                    }, bb && Math.abs(bb - Tb) < 1 && (Yb = "nearest"), Qb && Math.abs(Qb - kb) < 1 && (Vb = "nearest")
                  } if (wb) break;
                (Lb.top < bb.top || Lb.bottom > bb.bottom || Lb.left < bb.left || Lb.right > bb.right) && (Lb = {
                  left: Math.max(Lb.left, bb.left),
                  right: Math.min(Lb.right, bb.right),
                  top: Math.max(Lb.top, bb.top),
                  bottom: Math.min(Lb.bottom, bb.bottom)
                }), Ab = Ab.assignedSlot || Ab.parentNode
              } else {
                if (11 != Ab.nodeType) break;
                Ab = Ab.host
              }
          }(this.view.scrollDOM, Sb, Yb.head < Yb.anchor ? -1 : 1, bb.x, bb.y, Math.max(Math.min(bb.xMargin, rb), -rb), Math.max(Math.min(bb.yMargin, fb), -fb), this.view.textDirection == mL.LTR), window.visualViewport && window.innerHeight - window.visualViewport.height > 1 && (Vb.top > window.pageYOffset + window.visualViewport.offsetTop + window.visualViewport.height || Vb.bottom < window.pageYOffset + window.visualViewport.offsetTop)) {
          let bb = this.view.docView.lineAt(Yb.head, 1);
          bb && bb.dom.scrollIntoView({
            block: "nearest"
          })
        }
      }
      lineHasWidget(bb) {
        let Lb = bb => bb.isWidget() || bb.children.some(Lb);
        return Lb(this.tile.resolveBlock(bb, 1).tile)
      }
      destroy() {
        BQ(this.tile)
      }
    }

    function BQ(bb, Lb) {
      let Qb = null === Lb || void 0 === Lb ? void 0 : Lb.get(bb);
      if (1 != Qb) {
        null == Qb && bb.destroy();
        for (let Qb of bb.children) BQ(Qb, Lb)
      }
    }

    function hQ(bb, Lb) {
      let Qb = bb.observer.selectionRange;
      if (!Qb.focusNode) return null;
      let Yb = SL(Qb.focusNode, Qb.focusOffset),
        Vb = rL(Qb.focusNode, Qb.focusOffset),
        Hb = Yb || Vb;
      if (Vb && Yb && Vb.node != Yb.node) {
        let Lb = wQ.get(Vb.node);
        if (!Lb || Lb.isText() && Lb.text != Vb.node.nodeValue) Hb = Vb;
        else if (bb.docView.lastCompositionAfterCursor) {
          let bb = wQ.get(Yb.node);
          !bb || bb.isText() && bb.text != Yb.node.nodeValue || (Hb = Vb)
        }
      }
      if (bb.docView.lastCompositionAfterCursor = Hb != Yb, !Hb) return null;
      let Sb = Lb - Hb.offset;
      return {
        from: Sb,
        to: Sb + Hb.node.nodeValue.length,
        node: Hb.node
      }
    }
    let tQ = class {
      constructor() {
        this.changes = []
      }
      compareRange(bb, Lb) {
        Bb(bb, Lb, this.changes)
      }
      comparePoint(bb, Lb) {
        Bb(bb, Lb, this.changes)
      }
      boundChange(bb) {
        Bb(bb, bb, this.changes)
      }
    };
    class CQ {
      constructor() {
        this.changes = []
      }
      compareRange(bb, Lb) {
        Bb(bb, Lb, this.changes)
      }
      comparePoint() {}
      boundChange(bb) {
        Bb(bb, bb, this.changes)
      }
    }
    class qQ extends pb {
      constructor(bb) {
        super(), this.height = bb
      }
      toDOM() {
        let bb = document.createElement("div");
        return bb.className = "cm-gap", this.updateDOM(bb), bb
      }
      eq(bb) {
        return bb.height == this.height
      }
      updateDOM(bb) {
        return bb.style.height = this.height + "px", !0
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

    function uQ(bb, Lb, Qb) {
      let Yb = bb.lineBlockAt(Lb);
      if (Array.isArray(Yb.type)) {
        let bb;
        for (let Vb of Yb.type) {
          if (Vb.from > Lb) break;
          if (!(Vb.to < Lb)) {
            if (Vb.from < Lb && Vb.to > Lb) return Vb;
            bb && (Vb.type != Mb.Text || bb.type == Vb.type && !(Qb < 0 ? Vb.from < Lb : Vb.to > Lb)) || (bb = Vb)
          }
        }
        return bb || Yb
      }
      return Yb
    }

    function cQ(bb, Lb, Qb, Yb) {
      let Vb = bb.state.doc.lineAt(Lb.head),
        Hb = bb.bidiSpans(Vb),
        Sb = bb.textDirectionAt(Vb.from);
      for (let rb = Lb, fb = null;;) {
        let Lb = eL(Vb, Hb, Sb, rb, Qb),
          mb = JL;
        if (!Lb) {
          if (Vb.number == (Qb ? bb.state.doc.lines : 1)) return rb;
          mb = "\n", Vb = bb.state.doc.line(Vb.number + (Qb ? 1 : -1)), Hb = bb.bidiSpans(Vb), Lb = bb.visualLineSide(Vb, !Qb)
        }
        if (fb) {
          if (!fb(mb)) return rb
        } else {
          if (!Yb) return Lb;
          fb = Yb(mb)
        }
        rb = Lb
      }
    }

    function yQ(bb, Lb, Qb) {
      for (;;) {
        let Yb = 0;
        for (let Vb of bb) Vb.between(Lb - 1, Lb + 1, ((bb, Vb, Hb) => {
          if (Lb > bb && Lb < Vb) {
            let Hb = Yb || Qb || (Lb - bb < Vb - Lb ? -1 : 1);
            Lb = Hb < 0 ? bb : Vb, Yb = Hb
          }
        }));
        if (!Yb) return Lb
      }
    }

    function WQ(bb, Lb) {
      let Qb = null;
      for (let Vb = 0; Vb < Lb.mk.length; Vb++) {
        let Hb = Lb.mk[Vb],
          Sb = null;
        if (Hb.empty) {
          let Lb = yQ(bb, Hb.from, 0);
          Lb != Hb.from && (Sb = Yb.l.cursor(Lb, -1))
        } else {
          let Lb = yQ(bb, Hb.from, -1),
            Qb = yQ(bb, Hb.to, 1);
          Lb == Hb.from && Qb == Hb.to || (Sb = Yb.l.range(Hb.from == Hb.anchor ? Lb : Qb, Hb.from == Hb.head ? Lb : Qb))
        }
        Sb && (Qb || (Qb = Lb.mk.slice()), Qb[Vb] = Sb)
      }
      return Qb ? Yb.l.create(Qb, Lb.mainIndex) : Lb
    }

    function DQ(bb, Lb, Qb) {
      let Vb = yQ(bb.state.facet(YQ).map((Lb => Lb(bb))), Qb.from, Lb.head > Qb.from ? -1 : 1);
      return Vb == Qb.from ? Qb : Yb.l.cursor(Vb, Vb < Qb.from ? 1 : -1)
    }
    class UQ {
      constructor(bb, Lb) {
        this.pos = bb, this.assoc = Lb
      }
    }

    function ZQ(bb, Lb, Qb, Vb) {
      let Hb, Sb = bb.contentDOM.getBoundingClientRect(),
        rb = Sb.top + bb.viewState.paddingTop,
        {
          x: fb,
          y: mb
        } = Lb,
        Ab = mb - rb;
      for (;;) {
        if (Ab < 0) return new UQ(0, 1);
        if (Ab > bb.viewState.docHeight) return new UQ(bb.state.doc.length, -1);
        if (Hb = bb.elementAtHeight(Ab), null == Vb) break;
        if (Hb.type == Mb.Text) {
          if (Vb < 0 ? Hb.to < bb.viewport.from : Hb.from > bb.viewport.to) break;
          let Lb = bb.docView.coordsAt(Vb < 0 ? Hb.from : Hb.to, Vb > 0 ? -1 : 1);
          if (Lb && (Vb < 0 ? Lb.top <= Ab + rb : Lb.bottom >= Ab + rb)) break
        }
        let Lb = bb.viewState.heightOracle.textHeight / 2;
        Ab = Vb > 0 ? Hb.bottom + Lb : Hb.top - Lb
      }
      if (bb.viewport.from >= Hb.to || bb.viewport.to <= Hb.from) {
        if (Qb) return null;
        if (Hb.type == Mb.Text) {
          let Lb = function(bb, Lb, Qb, Vb, Hb) {
            let Sb = Math.round((Vb - Lb.left) * bb.defaultCharacterWidth);
            if (bb.lineWrapping && Qb.height > 1.5 * bb.defaultLineHeight) {
              let Lb = bb.viewState.heightOracle.textHeight;
              Sb += Math.floor((Hb - Qb.top - .5 * (bb.defaultLineHeight - Lb)) / Lb) * bb.viewState.heightOracle.lineLength
            }
            let rb = bb.state.sliceDoc(Qb.from, Qb.to);
            return Qb.from + (0, Yb.hb)(rb, Sb, bb.state.tabSize)
          }(bb, Sb, Hb, fb, mb);
          return new UQ(Lb, Lb == Hb.from ? 1 : -1)
        }
      }
      if (Hb.type != Mb.Text) return Ab < (Hb.top + Hb.bottom) / 2 ? new UQ(Hb.from, 1) : new UQ(Hb.to, -1);
      let Fb = bb.docView.lineAt(Hb.from, 2);
      return Fb && Fb.length == Hb.length || (Fb = bb.docView.lineAt(Hb.from, -2)), new nQ(bb, fb, mb, bb.textDirectionAt(Hb.from)).scanTile(Fb, Hb.from)
    }
    class nQ {
      constructor(bb, Lb, Qb, Yb) {
        this.view = bb, this.x = Lb, this.y = Qb, this.baseDir = Yb, this.line = null, this.spans = null
      }
      bidiSpansAt(bb) {
        return (!this.line || this.line.from > bb || this.line.to < bb) && (this.line = this.view.state.doc.lineAt(bb), this.spans = this.view.bidiSpans(this.line)), this
      }
      baseDirAt(bb, Lb) {
        let {
          line: Qb,
          spans: Yb
        } = this.bidiSpansAt(bb);
        return Yb[lL.find(Yb, bb - Qb.from, -1, Lb)].level == this.baseDir
      }
      dirAt(bb, Lb) {
        let {
          line: Qb,
          spans: Yb
        } = this.bidiSpansAt(bb);
        return Yb[lL.find(Yb, bb - Qb.from, -1, Lb)].dir
      }
      bidiIn(bb, Lb) {
        let {
          spans: Qb,
          line: Yb
        } = this.bidiSpansAt(bb);
        return Qb.length > 1 || Qb.length && (Qb[0].level != this.baseDir || Qb[0].to + Yb.from < Lb)
      }
      scan(bb, Lb) {
        let Qb, Yb, Vb, Hb = 0,
          Sb = bb.length - 1,
          rb = new Set,
          fb = this.bidiIn(bb[0], bb[Sb]),
          mb = -1,
          Ab = 1e9;
        bb: for (; Hb < Sb;) {
          let Fb = Sb - Hb,
            wb = Hb + Sb >> 1;
          Lb: if (rb.has(wb)) {
            let bb = Hb + Math.floor(Math.random() * Fb);
            for (let Lb = 0; Lb < Fb; Lb++) {
              if (!rb.has(bb)) {
                wb = bb;
                break Lb
              }
              bb++, bb == Sb && (bb = Hb)
            }
            break bb
          } rb.add(wb);
          let Xb = Lb(wb);
          if (Xb)
            for (let Lb = 0; Lb < Xb.length; Lb++) {
              let rb = Xb[Lb],
                Fb = 0;
              if (!(0 == rb.width && Xb.length > 1)) {
                if (rb.bottom < this.y)(!Qb || Qb.bottom < rb.bottom) && (Qb = rb), Fb = 1;
                else if (rb.top > this.y)(!Yb || Yb.top > rb.top) && (Yb = rb), Fb = -1;
                else {
                  let bb = rb.left > this.x ? this.x - rb.left : rb.right < this.x ? this.x - rb.right : 0,
                    Lb = Math.abs(bb);
                  Lb < Ab && (mb = wb, Ab = Lb, Vb = rb), bb && (Fb = bb < 0 == (this.baseDir == mL.LTR) ? -1 : 1)
                } - 1 != Fb || fb && !this.baseDirAt(bb[wb], 1) ? 1 != Fb || fb && !this.baseDirAt(bb[wb + 1], -1) || (Hb = wb + 1) : Sb = wb
              }
            }
        }
        if (!Vb) {
          let Vb = Qb && (!Yb || this.y - Qb.bottom < Yb.top - this.y) ? Qb : Yb;
          return this.y = (Vb.top + Vb.bottom) / 2, this.scan(bb, Lb)
        }
        if (Ab) {
          if (Qb && Qb.bottom > Vb.top) return this.y = Qb.bottom - 1, this.scan(bb, Lb);
          if (Yb && Yb.top < Vb.bottom) return this.y = Yb.top + 1, this.scan(bb, Lb)
        }
        let Fb = (fb ? this.dirAt(bb[mb], 1) : this.baseDir) == mL.LTR;
        return {
          i: mb,
          after: this.x > (Vb.left + Vb.right) / 2 == Fb
        }
      }
      scanText(bb, Lb) {
        let Qb = [];
        for (let Hb = 0; Hb < bb.length; Hb = (0, Yb.fb)(bb.text, Hb)) Qb.push(Lb + Hb);
        Qb.push(Lb + bb.length);
        let Vb = this.scan(Qb, (Yb => {
          let Vb = Qb[Yb] - Lb,
            Hb = Qb[Yb + 1] - Lb;
          return YL(bb.dom, Vb, Hb).getClientRects()
        }));
        return Vb.after ? new UQ(Qb[Vb.i + 1], -1) : new UQ(Qb[Vb.i], 1)
      }
      scanTile(bb, Lb) {
        if (!bb.length) return new UQ(Lb, 1);
        if (1 == bb.children.length) {
          let Qb = bb.children[0];
          if (Qb.isText()) return this.scanText(Qb, Lb);
          if (Qb.isComposite()) return this.scanTile(Qb, Lb)
        }
        let Qb = [Lb];
        for (let Sb = 0, rb = Lb; Sb < bb.children.length; Sb++) Qb.push(rb += bb.children[Sb].length);
        let Yb = this.scan(Qb, (Lb => {
            let Qb = bb.children[Lb];
            return 48 & Qb.flags ? null : (1 == Qb.dom.nodeType ? Qb.dom : YL(Qb.dom, 0, Qb.length)).getClientRects()
          })),
          Vb = bb.children[Yb.i],
          Hb = Qb[Yb.i];
        return Vb.isText() ? this.scanText(Vb, Hb) : Vb.isComposite() ? this.scanTile(Vb, Hb) : Yb.after ? new UQ(Qb[Yb.i + 1], -1) : new UQ(Hb, 1)
      }
    }
    const vQ = "\uffff";
    class RQ {
      constructor(bb, Lb) {
        this.points = bb, this.view = Lb, this.text = "", this.lineSeparator = Lb.state.facet(Yb.o.lineSeparator)
      }
      append(bb) {
        this.text += bb
      }
      lineBreak() {
        this.text += vQ
      }
      readRange(bb, Lb) {
        if (!bb) return this;
        let Qb = bb.parentNode;
        for (let Yb = bb;;) {
          this.findPointBefore(Qb, Yb);
          let bb = this.text.length;
          this.readNode(Yb);
          let Vb = wQ.get(Yb),
            Hb = Yb.nextSibling;
          if (Hb == Lb) {
            (null === Vb || void 0 === Vb ? void 0 : Vb.breakAfter) && !Hb && Qb != this.view.contentDOM && this.lineBreak();
            break
          }
          let Sb = wQ.get(Hb);
          (Vb && Sb ? Vb.breakAfter : (Vb ? Vb.breakAfter : Wb(Yb)) || Wb(Hb) && ("BR" != Yb.nodeName || (null === Vb || void 0 === Vb ? void 0 : Vb.isWidget())) && this.text.length > bb) && !bY(Hb, Lb) && this.lineBreak(), Yb = Hb
        }
        return this.findPointBefore(Qb, Lb), this
      }
      readTextNode(bb) {
        let Lb = bb.nodeValue;
        for (let Qb of this.points) Qb.node == bb && (Qb.pos = this.text.length + Math.min(Qb.offset, Lb.length));
        for (let Qb = 0, Yb = this.lineSeparator ? null : /\r\n?|\n/g;;) {
          let Vb, Hb = -1,
            Sb = 1;
          if (this.lineSeparator ? (Hb = Lb.indexOf(this.lineSeparator, Qb), Sb = this.lineSeparator.length) : (Vb = Yb.exec(Lb)) && (Hb = Vb.index, Sb = Vb[0].length), this.append(Lb.slice(Qb, Hb < 0 ? Lb.length : Hb)), Hb < 0) break;
          if (this.lineBreak(), Sb > 1)
            for (let Lb of this.points) Lb.node == bb && Lb.pos > this.text.length && (Lb.pos -= Sb - 1);
          Qb = Hb + Sb
        }
      }
      readNode(bb) {
        let Lb = wQ.get(bb),
          Qb = Lb && Lb.overrideDOMText;
        if (null != Qb) {
          this.findPointInside(bb, Qb.length);
          for (let bb = Qb.iter(); !bb.next().done;) bb.lineBreak ? this.lineBreak() : this.append(bb.value)
        } else 3 == bb.nodeType ? this.readTextNode(bb) : "BR" == bb.nodeName ? bb.nextSibling && this.lineBreak() : 1 == bb.nodeType && this.readRange(bb.firstChild, null)
      }
      findPointBefore(bb, Lb) {
        for (let Qb of this.points) Qb.node == bb && bb.childNodes[Qb.offset] == Lb && (Qb.pos = this.text.length)
      }
      findPointInside(bb, Lb) {
        for (let Qb of this.points)(3 == bb.nodeType ? Qb.node == bb : bb.contains(Qb.node)) && (Qb.pos = this.text.length + (dQ(bb, Qb.node, Qb.offset) ? Lb : 0))
      }
    }

    function dQ(bb, Lb, Qb) {
      for (;;) {
        if (!Lb || Qb < Ub(Lb)) return !1;
        if (Lb == bb) return !0;
        Qb = yb(Lb) + 1, Lb = Lb.parentNode
      }
    }

    function bY(bb, Lb) {
      let Qb;
      for (; bb != Lb && bb; bb = bb.nextSibling) {
        let Lb = wQ.get(bb);
        if (!(null === Lb || void 0 === Lb ? void 0 : Lb.isWidget())) return !1;
        Lb && (Qb || (Qb = [])).push(Lb)
      }
      if (Qb)
        for (let Yb of Qb) {
          let bb = Yb.overrideDOMText;
          if (null === bb || void 0 === bb ? void 0 : bb.length) return !1
        }
      return !0
    }
    class LY {
      constructor(bb, Lb) {
        this.node = bb, this.offset = Lb, this.pos = -1
      }
    }
    class QY {
      constructor(bb, Lb, Qb, Vb) {
        this.typeOver = Vb, this.bounds = null, this.text = "", this.domChanged = Lb > -1;
        let {
          impreciseHead: Hb,
          impreciseAnchor: Sb
        } = bb.docView, rb = bb.state.selection;
        if (bb.state.readOnly && Lb > -1) this.newSel = null;
        else if (Lb > -1 && (this.bounds = YY(bb.docView.tile, Lb, Qb, 0))) {
          let Lb = Hb || Sb ? [] : function(bb) {
              let Lb = [];
              if (bb.root.activeElement != bb.contentDOM) return Lb;
              let {
                anchorNode: Qb,
                anchorOffset: Yb,
                focusNode: Vb,
                focusOffset: Hb
              } = bb.observer.selectionRange;
              Qb && (Lb.push(new LY(Qb, Yb)), Vb == Qb && Hb == Yb || Lb.push(new LY(Vb, Hb)));
              return Lb
            }(bb),
            Qb = new RQ(Lb, bb);
          Qb.readRange(this.bounds.startDOM, this.bounds.endDOM), this.text = Qb.text, this.newSel = function(bb, Lb) {
            if (0 == bb.length) return null;
            let Qb = bb[0].pos,
              Vb = 2 == bb.length ? bb[1].pos : Qb;
            return Qb > -1 && Vb > -1 ? Yb.l.single(Qb + Lb, Vb + Lb) : null
          }(Lb, this.bounds.from)
        } else {
          let Lb = bb.observer.selectionRange,
            Qb = Hb && Hb.node == Lb.focusNode && Hb.offset == Lb.focusOffset || !Cb(bb.contentDOM, Lb.focusNode) ? rb.main.head : bb.docView.posFromDOM(Lb.focusNode, Lb.focusOffset),
            Vb = Sb && Sb.node == Lb.anchorNode && Sb.offset == Lb.anchorOffset || !Cb(bb.contentDOM, Lb.anchorNode) ? rb.main.anchor : bb.docView.posFromDOM(Lb.anchorNode, Lb.anchorOffset),
            fb = bb.viewport;
          if ((zb.ios || zb.chrome) && rb.main.empty && Qb != Vb && (fb.from > 0 || fb.to < bb.state.doc.length)) {
            let Lb = Math.min(Qb, Vb),
              Yb = Math.max(Qb, Vb),
              Hb = fb.from - Lb,
              Sb = fb.to - Yb;
            0 != Hb && 1 != Hb && 0 != Lb || 0 != Sb && -1 != Sb && Yb != bb.state.doc.length || (Qb = 0, Vb = bb.state.doc.length)
          }
          if (bb.inputState.composing > -1 && rb.mk.length > 1) this.newSel = rb.replaceRange(Yb.l.range(Vb, Qb));
          else if (bb.lineWrapping && Vb == Qb && (!rb.main.empty || rb.main.head != Qb) && bb.inputState.lastTouchTime > Date.now() - 100) {
            let Lb = bb.coordsAtPos(Qb, -1),
              Vb = 0;
            Lb && (Vb = bb.inputState.lastTouchY <= Lb.bottom ? -1 : 1), this.newSel = Yb.l.create([Yb.l.cursor(Qb, Vb)])
          } else this.newSel = Yb.l.single(Vb, Qb)
        }
      }
    }

    function YY(bb, Lb, Qb, Yb) {
      if (bb.isComposite()) {
        let Vb = -1,
          Hb = -1,
          Sb = -1,
          rb = -1;
        for (let fb = 0, mb = Yb, Ab = Yb; fb < bb.children.length; fb++) {
          let Yb = bb.children[fb],
            Fb = mb + Yb.length;
          if (mb < Lb && Fb > Qb) return YY(Yb, Lb, Qb, mb);
          if (Fb >= Lb && -1 == Vb && (Vb = fb, Hb = mb), mb > Qb && Yb.dom.parentNode == bb.dom) {
            Sb = fb, rb = Ab;
            break
          }
          Ab = Fb, mb = Fb + Yb.breakAfter
        }
        return {
          from: Hb,
          to: rb < 0 ? Yb + bb.length : rb,
          startDOM: (Vb ? bb.children[Vb - 1].dom.nextSibling : null) || bb.dom.firstChild,
          endDOM: Sb < bb.children.length && Sb >= 0 ? bb.children[Sb].dom : null
        }
      }
      return bb.isText() ? {
        from: Yb,
        to: Yb + bb.length,
        startDOM: bb.dom,
        endDOM: bb.dom.nextSibling
      } : null
    }

    function VY(bb, Lb) {
      let Qb, {
          newSel: Vb
        } = Lb,
        {
          state: Hb
        } = bb,
        Sb = Hb.selection.main,
        rb = bb.inputState.lastKeyTime > Date.now() - 100 ? bb.inputState.lastKeyCode : -1;
      if (Lb.bounds) {
        let {
          from: bb,
          to: Vb
        } = Lb.bounds, fb = Sb.from, mb = null;
        (8 === rb || zb.android && Lb.text.length < Vb - bb) && (fb = Sb.to, mb = "end");
        let Ab, Fb, wb = Hb.doc.sliceString(bb, Vb, vQ);
        !Sb.empty && Sb.from >= bb && Sb.to <= Vb && (Lb.typeOver || wb != Lb.text) && wb.slice(0, Sb.from - bb) == Lb.text.slice(0, Sb.from - bb) && wb.slice(Sb.to - bb) == Lb.text.slice(Ab = Lb.text.length - (wb.length - (Sb.to - bb))) ? Qb = {
          from: Sb.from,
          to: Sb.to,
          insert: Yb.N.of(Lb.text.slice(Sb.from - bb, Ab).split(vQ))
        } : (Fb = SY(wb, Lb.text, fb - bb, mb)) && (zb.chrome && 13 == rb && Fb.toB == Fb.from + 2 && Lb.text.slice(Fb.from, Fb.toB) == vQ + vQ && Fb.toB--, Qb = {
          from: bb + Fb.from,
          to: bb + Fb.toA,
          insert: Yb.N.of(Lb.text.slice(Fb.from, Fb.toB).split(vQ))
        })
      } else Vb && (!bb.hasFocus && Hb.facet(DL) || rY(Vb, Sb)) && (Vb = null);
      if (!Qb && !Vb) return !1;
      if ((zb.mac || zb.android) && Qb && Qb.from == Qb.to && Qb.from == Sb.head - 1 && /^\. ?$/.test(Qb.insert.toString()) && "off" == bb.contentDOM.getAttribute("autocorrect") ? (Vb && 2 == Qb.insert.length && (Vb = Yb.l.single(Vb.main.anchor - 1, Vb.main.head - 1)), Qb = {
          from: Qb.from,
          to: Qb.to,
          insert: Yb.N.of([Qb.insert.toString().replace(".", " ")])
        }) : Hb.doc.lineAt(Sb.from).to < Sb.to && bb.docView.lineHasWidget(Sb.to) && bb.inputState.insertingTextAt > Date.now() - 50 ? Qb = {
          from: Sb.from,
          to: Sb.to,
          insert: Hb.toText(bb.inputState.insertingText)
        } : zb.chrome && Qb && Qb.from == Qb.to && Qb.from == Sb.head && "\n " == Qb.insert.toString() && bb.lineWrapping && (Vb && (Vb = Yb.l.single(Vb.main.anchor - 1, Vb.main.head - 1)), Qb = {
          from: Sb.from,
          to: Sb.to,
          insert: Yb.N.of([" "])
        }), Qb) return HY(bb, Qb, Vb, rb);
      if (Vb && !rY(Vb, Sb)) {
        let Lb = !1,
          Qb = "select";
        return bb.inputState.lastSelectionTime > Date.now() - 50 && ("select" == bb.inputState.lastSelectionOrigin && (Lb = !0), Qb = bb.inputState.lastSelectionOrigin, "select.pointer" == Qb && (Vb = WQ(Hb.facet(YQ).map((Lb => Lb(bb))), Vb))), bb.dispatch({
          selection: Vb,
          scrollIntoView: Lb,
          userEvent: Qb
        }), !0
      }
      return !1
    }

    function HY(bb, Lb, Qb) {
      let Vb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : -1;
      if (zb.ios && bb.inputState.flushIOSKey(Lb)) return !0;
      let Hb = bb.state.selection.main;
      if (zb.android && (Lb.to == Hb.to && (Lb.from == Hb.from || Lb.from == Hb.from - 1 && " " == bb.state.sliceDoc(Lb.from, Hb.from)) && 1 == Lb.insert.length && 2 == Lb.insert.lines && VL(bb.contentDOM, "Enter", 13) || (Lb.from == Hb.from - 1 && Lb.to == Hb.to && 0 == Lb.insert.length || 8 == Vb && Lb.insert.length < Lb.to - Lb.from && Lb.to > Hb.head) && VL(bb.contentDOM, "Backspace", 8) || Lb.from == Hb.from && Lb.to == Hb.to + 1 && 0 == Lb.insert.length && VL(bb.contentDOM, "Delete", 46))) return !0;
      let Sb, rb = Lb.insert.toString();
      bb.inputState.composing >= 0 && bb.inputState.composing++;
      let fb = () => Sb || (Sb = function(bb, Lb, Qb) {
        let Vb, Hb = bb.state,
          Sb = Hb.selection.main,
          rb = -1;
        if (Lb.from == Lb.to && Lb.from < Sb.from || Lb.from > Sb.to) {
          let Qb = Lb.from < Sb.from ? -1 : 1,
            Yb = Qb < 0 ? Sb.from : Sb.to,
            Vb = yQ(Hb.facet(YQ).map((Lb => Lb(bb))), Yb, Qb);
          Lb.from == Vb && (rb = Vb)
        }
        if (rb > -1) Vb = {
          changes: Lb,
          selection: Yb.l.cursor(Lb.from + Lb.insert.length, -1)
        };
        else if (Lb.from >= Sb.from && Lb.to <= Sb.to && Lb.to - Lb.from >= (Sb.to - Sb.from) / 3 && (!Qb || Qb.main.empty && Qb.main.from == Lb.from + Lb.insert.length) && bb.inputState.composing < 0) {
          let Qb = Sb.from < Lb.from ? Hb.sliceDoc(Sb.from, Lb.from) : "",
            Yb = Sb.to > Lb.to ? Hb.sliceDoc(Lb.to, Sb.to) : "";
          Vb = Hb.replaceSelection(bb.state.toText(Qb + Lb.insert.sliceString(0, void 0, bb.state.lineBreak) + Yb))
        } else {
          let rb = Hb.changes(Lb),
            fb = Qb && Qb.main.to <= rb.newLength ? Qb.main : void 0;
          if (Hb.selection.mk.length > 1 && (bb.inputState.composing >= 0 || bb.inputState.compositionPendingChange) && Lb.to <= Sb.to + 10 && Lb.to >= Sb.to - 10) {
            let mb, Ab = bb.state.sliceDoc(Lb.from, Lb.to),
              Fb = Qb && hQ(bb, Qb.main.head);
            if (Fb) {
              let bb = Lb.insert.length - (Lb.to - Lb.from);
              mb = {
                from: Fb.from,
                to: Fb.to - bb
              }
            } else mb = bb.state.doc.lineAt(Sb.head);
            let wb = Sb.to - Lb.to;
            Vb = Hb.changeByRange((Qb => {
              if (Qb.from == Sb.from && Qb.to == Sb.to) return {
                changes: rb,
                range: fb || Qb.map(rb)
              };
              let Vb = Qb.to - wb,
                Fb = Vb - Ab.length;
              if (bb.state.sliceDoc(Fb, Vb) != Ab || Vb >= mb.from && Fb <= mb.to) return {
                range: Qb
              };
              let Xb = Hb.changes({
                  from: Fb,
                  to: Vb,
                  insert: Lb.insert
                }),
                Gb = Qb.to - Sb.to;
              return {
                changes: Xb,
                range: fb ? Yb.l.range(Math.max(0, fb.anchor + Gb), Math.max(0, fb.head + Gb)) : Qb.map(Xb)
              }
            }))
          } else Vb = {
            changes: rb,
            selection: fb && Hb.selection.replaceRange(fb)
          }
        }
        let fb = "input.type";
        (bb.composing || bb.inputState.compositionPendingChange && bb.inputState.compositionEndedAt > Date.now() - 50) && (bb.inputState.compositionPendingChange = !1, fb += ".compose", bb.inputState.compositionFirstChange && (fb += ".start", bb.inputState.compositionFirstChange = !1));
        return Hb.update(Vb, {
          userEvent: fb,
          scrollIntoView: !0
        })
      }(bb, Lb, Qb));
      return bb.state.facet(EL).some((Qb => Qb(bb, Lb.from, Lb.to, rb, fb))) || bb.dispatch(fb()), !0
    }

    function SY(bb, Lb, Qb, Yb) {
      let Vb = Math.min(bb.length, Lb.length),
        Hb = 0;
      for (; Hb < Vb && bb.charCodeAt(Hb) == Lb.charCodeAt(Hb);) Hb++;
      if (Hb == Vb && bb.length == Lb.length) return null;
      let Sb = bb.length,
        rb = Lb.length;
      for (; Sb > 0 && rb > 0 && bb.charCodeAt(Sb - 1) == Lb.charCodeAt(rb - 1);) Sb--, rb--;
      if ("end" == Yb) {
        Qb -= Sb + Math.max(0, Hb - Math.min(Sb, rb)) - Hb
      }
      if (Sb < Hb && bb.length < Lb.length) {
        Hb -= Qb <= Hb && Qb >= Sb ? Hb - Qb : 0, rb = Hb + (rb - Sb), Sb = Hb
      } else if (rb < Hb) {
        Hb -= Qb <= Hb && Qb >= rb ? Hb - Qb : 0, Sb = Hb + (Sb - rb), rb = Hb
      }
      return {
        from: Hb,
        toA: Sb,
        toB: rb
      }
    }

    function rY(bb, Lb) {
      return Lb.head == bb.main.head && Lb.anchor == bb.main.anchor
    }
    class fY {
      setSelectionOrigin(bb) {
        this.lastSelectionOrigin = bb, this.lastSelectionTime = Date.now()
      }
      constructor(bb) {
        this.view = bb, this.lastKeyCode = 0, this.lastKeyTime = 0, this.lastTouchTime = 0, this.lastTouchX = 0, this.lastTouchY = 0, this.lastFocusTime = 0, this.lastScrollTop = 0, this.lastScrollLeft = 0, this.lastWheelEvent = 0, this.pendingIOSKey = void 0, this.tabFocusMode = -1, this.lastSelectionOrigin = null, this.lastSelectionTime = 0, this.lastContextMenu = 0, this.scrollHandlers = [], this.handlers = Object.create(null), this.composing = -1, this.compositionFirstChange = null, this.compositionEndedAt = 0, this.compositionPendingKey = !1, this.compositionPendingChange = !1, this.insertingText = "", this.insertingTextAt = 0, this.mouseSelection = null, this.draggedContent = null, this.handleEvent = this.handleEvent.bind(this), this.notifiedFocused = bb.hasFocus, zb.safari && bb.contentDOM.addEventListener("input", (() => null)), zb.gecko && function(bb) {
          jY.has(bb) || (jY.add(bb), bb.addEventListener("copy", (() => {})), bb.addEventListener("cut", (() => {})))
        }(bb.contentDOM.ownerDocument)
      }
      handleEvent(bb) {
        (function(bb, Lb) {
          if (!Lb.bubbles) return !0;
          if (Lb.defaultPrevented) return !1;
          for (let Qb, Yb = Lb.target; Yb != bb.contentDOM; Yb = Yb.parentNode)
            if (!Yb || 11 == Yb.nodeType || (Qb = wQ.get(Yb)) && Qb.isWidget() && !Qb.isHidden && Qb.widget.ignoreEvent(Lb)) return !1;
          return !0
        })(this.view, bb) && !this.ignoreDuringComposition(bb) && ("keydown" == bb.type && this.keydown(bb) || (0 != this.view.updateState ? Promise.resolve().then((() => this.runHandlers(bb.type, bb))) : this.runHandlers(bb.type, bb)))
      }
      runHandlers(bb, Lb) {
        let Qb = this.handlers[bb];
        if (Qb) {
          for (let bb of Qb.observers) bb(this.view, Lb);
          for (let bb of Qb.handlers) {
            if (Lb.defaultPrevented) break;
            if (bb(this.view, Lb)) {
              Lb.preventDefault();
              break
            }
          }
        }
      }
      ensureHandlers(bb) {
        let Lb = AY(bb),
          Qb = this.handlers,
          Yb = this.view.contentDOM;
        for (let Vb in Lb)
          if ("scroll" != Vb) {
            let bb = !Lb[Vb].handlers.length,
              Hb = Qb[Vb];
            Hb && bb != !Hb.handlers.length && (Yb.removeEventListener(Vb, this.handleEvent), Hb = null), Hb || Yb.addEventListener(Vb, this.handleEvent, {
              passive: bb
            })
          } for (let Vb in Qb) "scroll" == Vb || Lb[Vb] || Yb.removeEventListener(Vb, this.handleEvent);
        this.handlers = Lb
      }
      keydown(bb) {
        if (this.lastKeyCode = bb.keyCode, this.lastKeyTime = Date.now(), 9 == bb.keyCode && this.tabFocusMode > -1 && (!this.tabFocusMode || Date.now() <= this.tabFocusMode)) return !0;
        if (this.tabFocusMode > 0 && 27 != bb.keyCode && XY.indexOf(bb.keyCode) < 0 && (this.tabFocusMode = -1), zb.android && zb.chrome && !bb.synthetic && (13 == bb.keyCode || 8 == bb.keyCode)) return this.view.observer.delayAndroidKey(bb.key, bb.keyCode), !0;
        let Lb;
        return !zb.ios || bb.synthetic || bb.altKey || bb.metaKey || bb.shiftKey || !((Lb = FY.find((Lb => Lb.keyCode == bb.keyCode))) && !bb.ctrlKey || wY.indexOf(bb.key) > -1 && bb.ctrlKey) ? (229 != bb.keyCode && this.view.observer.forceFlush(), !1) : (this.pendingIOSKey = Lb || bb, setTimeout((() => this.flushIOSKey()), 250), !0)
      }
      flushIOSKey(bb) {
        let Lb = this.pendingIOSKey;
        return !!Lb && (!("Enter" == Lb.key && bb && bb.from < bb.to && /^\S+$/.test(bb.insert.toString())) && (this.pendingIOSKey = void 0, VL(this.view.contentDOM, Lb.key, Lb.keyCode, Lb instanceof KeyboardEvent ? Lb : void 0)))
      }
      ignoreDuringComposition(bb) {
        return !(!/^key/.test(bb.type) || bb.synthetic) && (this.composing > 0 || !!(zb.safari && !zb.ios && this.compositionPendingKey && Date.now() - this.compositionEndedAt < 100) && (this.compositionPendingKey = !1, !0))
      }
      startMouseSelection(bb) {
        this.mouseSelection && this.mouseSelection.destroy(), this.mouseSelection = bb
      }
      update(bb) {
        this.view.observer.update(bb), this.mouseSelection && this.mouseSelection.update(bb), this.draggedContent && bb.docChanged && (this.draggedContent = this.draggedContent.map(bb.changes)), bb.transactions.length && (this.lastKeyCode = this.lastSelectionTime = 0)
      }
      destroy() {
        this.mouseSelection && this.mouseSelection.destroy()
      }
    }

    function mY(bb, Lb) {
      return (Qb, Yb) => {
        try {
          return Lb.call(bb, Yb, Qb)
        } catch (Vb) {
          WL(Qb.state, Vb)
        }
      }
    }

    function AY(bb) {
      let Lb = Object.create(null);

      function Qb(bb) {
        return Lb[bb] || (Lb[bb] = {
          observers: [],
          handlers: []
        })
      }
      for (let Yb of bb) {
        let bb = Yb.spec,
          Lb = bb && bb.plugin.domEventHandlers,
          Vb = bb && bb.plugin.domEventObservers;
        if (Lb)
          for (let Hb in Lb) {
            let bb = Lb[Hb];
            bb && Qb(Hb).handlers.push(mY(Yb.value, bb))
          }
        if (Vb)
          for (let Hb in Vb) {
            let bb = Vb[Hb];
            bb && Qb(Hb).observers.push(mY(Yb.value, bb))
          }
      }
      for (let Yb in kY) Qb(Yb).handlers.push(kY[Yb]);
      for (let Yb in iY) Qb(Yb).observers.push(iY[Yb]);
      return Lb
    }
    const FY = [{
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
      wY = "dthko",
      XY = [16, 17, 18, 20, 91, 92, 224, 225];

    function GY(bb) {
      return .7 * Math.max(0, bb) + 8
    }
    class TY {
      constructor(bb, Lb, Qb, Vb) {
        this.view = bb, this.startEvent = Lb, this.style = Qb, this.mustSelect = Vb, this.scrollSpeed = {
          x: 0,
          y: 0
        }, this.scrolling = -1, this.lastEvent = Lb, this.scrollParents = Rb(bb.contentDOM), this.atoms = bb.state.facet(YQ).map((Lb => Lb(bb)));
        let Hb = bb.contentDOM.ownerDocument;
        Hb.addEventListener("mousemove", this.move = this.move.bind(this)), Hb.addEventListener("mouseup", this.up = this.up.bind(this)), this.extend = Lb.shiftKey, this.multiple = bb.state.facet(Yb.o.allowMultipleSelections) && function(bb, Lb) {
          let Qb = bb.state.facet(pL);
          return Qb.length ? Qb[0](Lb) : zb.mac ? Lb.metaKey : Lb.ctrlKey
        }(bb, Lb), this.dragging = !(! function(bb, Lb) {
          let {
            main: Qb
          } = bb.state.selection;
          if (Qb.empty) return !1;
          let Yb = tb(bb.root);
          if (!Yb || 0 == Yb.rangeCount) return !0;
          let Vb = Yb.getRangeAt(0).getClientRects();
          for (let Hb = 0; Hb < Vb.length; Hb++) {
            let bb = Vb[Hb];
            if (bb.left <= Lb.clientX && bb.right >= Lb.clientX && bb.top <= Lb.clientY && bb.bottom >= Lb.clientY) return !0
          }
          return !1
        }(bb, Lb) || 1 != JY(Lb)) && null
      }
      start(bb) {
        !1 === this.dragging && this.select(bb)
      }
      move(bb) {
        if (0 == bb.buttons) return this.destroy();
        if (this.dragging || null == this.dragging && (Lb = this.startEvent, Qb = bb, Math.max(Math.abs(Lb.clientX - Qb.clientX), Math.abs(Lb.clientY - Qb.clientY)) < 10)) return;
        var Lb, Qb;
        this.select(this.lastEvent = bb);
        let Yb = 0,
          Vb = 0,
          Hb = 0,
          Sb = 0,
          rb = this.view.win.innerWidth,
          fb = this.view.win.innerHeight;
        this.scrollParents.x && ({
          left: Hb,
          right: rb
        } = this.scrollParents.x.getBoundingClientRect()), this.scrollParents.y && ({
          top: Sb,
          bottom: fb
        } = this.scrollParents.y.getBoundingClientRect());
        let mb = rQ(this.view);
        bb.clientX - mb.left <= Hb + 6 ? Yb = -GY(Hb - bb.clientX) : bb.clientX + mb.right >= rb - 6 && (Yb = GY(bb.clientX - rb)), bb.clientY - mb.top <= Sb + 6 ? Vb = -GY(Sb - bb.clientY) : bb.clientY + mb.bottom >= fb - 6 && (Vb = GY(bb.clientY - fb)), this.setScrollSpeed(Yb, Vb)
      }
      up(bb) {
        null == this.dragging && this.select(this.lastEvent), this.dragging || bb.preventDefault(), this.destroy()
      }
      destroy() {
        this.setScrollSpeed(0, 0);
        let bb = this.view.contentDOM.ownerDocument;
        bb.removeEventListener("mousemove", this.move), bb.removeEventListener("mouseup", this.up), this.view.inputState.mouseSelection = this.view.inputState.draggedContent = null
      }
      setScrollSpeed(bb, Lb) {
        this.scrollSpeed = {
          x: bb,
          y: Lb
        }, bb || Lb ? this.scrolling < 0 && (this.scrolling = setInterval((() => this.scroll()), 50)) : this.scrolling > -1 && (clearInterval(this.scrolling), this.scrolling = -1)
      }
      scroll() {
        let {
          x: bb,
          y: Lb
        } = this.scrollSpeed;
        bb && this.scrollParents.x && (this.scrollParents.x.scrollLeft += bb, bb = 0), Lb && this.scrollParents.y && (this.scrollParents.y.scrollTop += Lb, Lb = 0), (bb || Lb) && this.view.win.scrollBy(bb, Lb), !1 === this.dragging && this.select(this.lastEvent)
      }
      select(bb) {
        let {
          view: Lb
        } = this, Qb = WQ(this.atoms, this.style.get(bb, this.extend, this.multiple));
        !this.mustSelect && Qb.eq(Lb.state.selection, !1 === this.dragging) || this.view.dispatch({
          selection: Qb,
          userEvent: "select.pointer"
        }), this.mustSelect = !1
      }
      update(bb) {
        bb.transactions.some((bb => bb.isUserEvent("input.type"))) ? this.destroy() : this.style.update(bb) && setTimeout((() => this.select(this.lastEvent)), 20)
      }
    }
    const kY = Object.create(null),
      iY = Object.create(null),
      aY = zb.ie && zb.ie_version < 15 || zb.ios && zb.webkit_version < 604;

    function lY(bb, Lb, Qb) {
      for (let Yb of bb.facet(Lb)) Qb = Yb(Qb, bb);
      return Qb
    }

    function NY(bb, Lb) {
      Lb = lY(bb.state, BL, Lb);
      let Qb, {
          state: Vb
        } = bb,
        Hb = 1,
        Sb = Vb.toText(Lb),
        rb = Sb.lines == Vb.selection.mk.length;
      if (null != KY && Vb.selection.mk.every((bb => bb.empty)) && KY == Sb.toString()) {
        let bb = -1;
        Qb = Vb.changeByRange((Qb => {
          let fb = Vb.doc.lineAt(Qb.from);
          if (fb.from == bb) return {
            range: Qb
          };
          bb = fb.from;
          let mb = Vb.toText((rb ? Sb.line(Hb++).text : Lb) + Vb.lineBreak);
          return {
            changes: {
              from: fb.from,
              insert: mb
            },
            range: Yb.l.cursor(Qb.from + mb.length)
          }
        }))
      } else Qb = rb ? Vb.changeByRange((bb => {
        let Lb = Sb.line(Hb++);
        return {
          changes: {
            from: bb.from,
            to: bb.to,
            insert: Lb.text
          },
          range: Yb.l.cursor(bb.from + Lb.length)
        }
      })) : Vb.replaceSelection(Sb);
      bb.dispatch(Qb, {
        userEvent: "input.paste",
        scrollIntoView: !0
      })
    }

    function sY(bb, Lb, Qb, Vb) {
      if (1 == Vb) return Yb.l.cursor(Lb, Qb);
      if (2 == Vb) return function(bb, Lb) {
        let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          Vb = bb.charCategorizer(Lb),
          Hb = bb.doc.lineAt(Lb),
          Sb = Lb - Hb.from;
        if (0 == Hb.length) return Yb.l.cursor(Lb);
        0 == Sb ? Qb = 1 : Sb == Hb.length && (Qb = -1);
        let rb = Sb,
          fb = Sb;
        Qb < 0 ? rb = (0, Yb.fb)(Hb.text, Sb, !1) : fb = (0, Yb.fb)(Hb.text, Sb);
        let mb = Vb(Hb.text.slice(rb, fb));
        for (; rb > 0;) {
          let bb = (0, Yb.fb)(Hb.text, rb, !1);
          if (Vb(Hb.text.slice(bb, rb)) != mb) break;
          rb = bb
        }
        for (; fb < Hb.length;) {
          let bb = (0, Yb.fb)(Hb.text, fb);
          if (Vb(Hb.text.slice(fb, bb)) != mb) break;
          fb = bb
        }
        return Yb.l.range(rb + Hb.from, fb + Hb.from)
      }(bb.state, Lb, Qb);
      {
        let Vb = bb.docView.lineAt(Lb, Qb),
          Hb = bb.state.doc.lineAt(Vb ? Vb.posAtEnd : Lb),
          Sb = Vb ? Vb.posAtStart : Hb.from,
          rb = Vb ? Vb.posAtEnd : Hb.to;
        return rb < bb.state.doc.length && rb == Hb.to && rb++, Yb.l.range(Sb, rb)
      }
    }
    iY.scroll = bb => {
      bb.inputState.lastScrollTop = bb.scrollDOM.scrollTop, bb.inputState.lastScrollLeft = bb.scrollDOM.scrollLeft
    }, iY.wheel = iY.mousewheel = bb => {
      bb.inputState.lastWheelEvent = Date.now()
    }, kY.keydown = (bb, Lb) => (bb.inputState.setSelectionOrigin("select"), 27 == Lb.keyCode && 0 != bb.inputState.tabFocusMode && (bb.inputState.tabFocusMode = Date.now() + 2e3), !1), iY.touchstart = (bb, Lb) => {
      let Qb = bb.inputState,
        Yb = Lb.targetTouches[0];
      Qb.lastTouchTime = Date.now(), Yb && (Qb.lastTouchX = Yb.clientX, Qb.lastTouchY = Yb.clientY), Qb.setSelectionOrigin("select.pointer")
    }, iY.touchmove = bb => {
      bb.inputState.setSelectionOrigin("select.pointer")
    }, kY.mousedown = (bb, Lb) => {
      if (bb.observer.flush(), bb.inputState.lastTouchTime > Date.now() - 2e3) return !1;
      let Qb = null;
      for (let Yb of bb.state.facet(oL))
        if (Qb = Yb(bb, Lb), Qb) break;
      if (Qb || 0 != Lb.button || (Qb = function(bb, Lb) {
          let Qb = bb.posAndSideAtCoords({
              x: Lb.clientX,
              y: Lb.clientY
            }, !1),
            Vb = JY(Lb),
            Hb = bb.state.selection;
          return {
            update(bb) {
              bb.docChanged && (Qb.pos = bb.changes.mapPos(Qb.pos), Hb = Hb.map(bb.changes))
            },
            get(Lb, Sb, rb) {
              let fb, mb = bb.posAndSideAtCoords({
                  x: Lb.clientX,
                  y: Lb.clientY
                }, !1),
                Ab = sY(bb, mb.pos, mb.assoc, Vb);
              if (Qb.pos != mb.pos && !Sb) {
                let Lb = sY(bb, Qb.pos, Qb.assoc, Vb),
                  Hb = Math.min(Lb.from, Ab.from),
                  Sb = Math.max(Lb.to, Ab.to);
                Ab = Hb < Ab.from ? Yb.l.range(Hb, Sb, Ab.assoc) : Yb.l.range(Sb, Hb, Ab.assoc)
              }
              return Sb ? Hb.replaceRange(Hb.main.extend(Ab.from, Ab.to, Ab.assoc)) : rb && 1 == Vb && Hb.mk.length > 1 && (fb = function(bb, Lb) {
                for (let Qb = 0; Qb < bb.mk.length; Qb++) {
                  let {
                    from: Vb,
                    to: Hb
                  } = bb.mk[Qb];
                  if (Vb <= Lb && Hb >= Lb) return Yb.l.create(bb.mk.slice(0, Qb).concat(bb.mk.slice(Qb + 1)), bb.mainIndex == Qb ? 0 : bb.mainIndex - (bb.mainIndex > Qb ? 1 : 0))
                }
                return null
              }(Hb, mb.pos)) ? fb : rb ? Hb.addRange(Ab) : Yb.l.create([Ab])
            }
          }
        }(bb, Lb)), Qb) {
        let Yb = !bb.hasFocus;
        bb.inputState.startMouseSelection(new TY(bb, Lb, Qb, Yb)), Yb && bb.observer.ignore((() => {
          QL(bb.contentDOM);
          let Lb = bb.root.activeElement;
          Lb && !Lb.contains(bb.contentDOM) && Lb.blur()
        }));
        let Vb = bb.inputState.mouseSelection;
        if (Vb) return Vb.start(Lb), !1 === Vb.dragging
      } else bb.inputState.setSelectionOrigin("select.pointer");
      return !1
    };
    const xY = zb.ie && zb.ie_version <= 11;
    let zY = null,
      PY = 0,
      gY = 0;

    function JY(bb) {
      if (!xY) return bb.detail;
      let Lb = zY,
        Qb = gY;
      return zY = bb, gY = Date.now(), PY = !Lb || Qb > Date.now() - 400 && Math.abs(Lb.clientX - bb.clientX) < 2 && Math.abs(Lb.clientY - bb.clientY) < 2 ? (PY + 1) % 3 : 1
    }

    function eY(bb, Lb, Qb, Yb) {
      if (!(Qb = lY(bb.state, BL, Qb))) return;
      let Vb = bb.posAtCoords({
          x: Lb.clientX,
          y: Lb.clientY
        }, !1),
        {
          draggedContent: Hb
        } = bb.inputState,
        Sb = Yb && Hb && function(bb, Lb) {
          let Qb = bb.state.facet(ML);
          return Qb.length ? Qb[0](Lb) : zb.mac ? !Lb.altKey : !Lb.ctrlKey
        }(bb, Lb) ? {
          from: Hb.from,
          to: Hb.to
        } : null,
        rb = {
          from: Vb,
          insert: Qb
        },
        fb = bb.state.changes(Sb ? [Sb, rb] : rb);
      bb.focus(), bb.dispatch({
        changes: fb,
        selection: {
          anchor: fb.mapPos(Vb, -1),
          head: fb.mapPos(Vb, 1)
        },
        userEvent: Sb ? "move.drop" : "input.drop"
      }), bb.inputState.draggedContent = null
    }
    kY.dragstart = (bb, Lb) => {
      let {
        selection: {
          main: Qb
        }
      } = bb.state;
      if (Lb.target.draggable) {
        let Vb = bb.docView.tile.nearest(Lb.target);
        if (Vb && Vb.isWidget()) {
          let bb = Vb.posAtStart,
            Lb = bb + Vb.length;
          (bb >= Qb.to || Lb <= Qb.from) && (Qb = Yb.l.range(bb, Lb))
        }
      }
      let {
        inputState: Vb
      } = bb;
      return Vb.mouseSelection && (Vb.mouseSelection.dragging = !0), Vb.draggedContent = Qb, Lb.dataTransfer && (Lb.dataTransfer.setData("Text", lY(bb.state, hL, bb.state.sliceDoc(Qb.from, Qb.to))), Lb.dataTransfer.effectAllowed = "copyMove"), !1
    }, kY.dragend = bb => (bb.inputState.draggedContent = null, !1), kY.drop = (bb, Lb) => {
      if (!Lb.dataTransfer) return !1;
      if (bb.state.readOnly) return !0;
      let Qb = Lb.dataTransfer.files;
      if (Qb && Qb.length) {
        let Yb = Array(Qb.length),
          Vb = 0,
          Hb = () => {
            ++Vb == Qb.length && eY(bb, Lb, Yb.filter((bb => null != bb)).join(bb.state.lineBreak), !1)
          };
        for (let bb = 0; bb < Qb.length; bb++) {
          let Lb = new FileReader;
          Lb.onerror = Hb, Lb.onload = () => {
            /[\x00-\x08\x0e-\x1f]{2}/.test(Lb.result) || (Yb[bb] = Lb.result), Hb()
          }, Lb.readAsText(Qb[bb])
        }
        return !0
      } {
        let Qb = Lb.dataTransfer.getData("Text");
        if (Qb) return eY(bb, Lb, Qb, !0), !0
      }
      return !1
    }, kY.paste = (bb, Lb) => {
      if (bb.state.readOnly) return !0;
      bb.observer.flush();
      let Qb = aY ? null : Lb.clipboardData;
      return Qb ? (NY(bb, Qb.getData("text/plain") || Qb.getData("text/uri-list")), !0) : (function(bb) {
        let Lb = bb.dom.parentNode;
        if (!Lb) return;
        let Qb = Lb.appendChild(document.createElement("textarea"));
        Qb.style.cssText = "position: fixed; left: -10000px; top: 10px", Qb.focus(), setTimeout((() => {
          bb.focus(), Qb.remove(), NY(bb, Qb.value)
        }), 50)
      }(bb), !1)
    };
    let KY = null;
    kY.copy = kY.cut = (bb, Lb) => {
      if (!qb(bb.contentDOM, bb.observer.selectionRange)) return !1;
      let {
        text: Qb,
        mk: Yb,
        linewise: Vb
      } = function(bb) {
        let Lb = [],
          Qb = [],
          Yb = !1;
        for (let Vb of bb.selection.mk) Vb.empty || (Lb.push(bb.sliceDoc(Vb.from, Vb.to)), Qb.push(Vb));
        if (!Lb.length) {
          let Vb = -1;
          for (let {
              from: Yb
            }
            of bb.selection.mk) {
            let Hb = bb.doc.lineAt(Yb);
            Hb.number > Vb && (Lb.push(Hb.text), Qb.push({
              from: Hb.from,
              to: Math.min(bb.doc.length, Hb.to + 1)
            })), Vb = Hb.number
          }
          Yb = !0
        }
        return {
          text: lY(bb, hL, Lb.join(bb.lineBreak)),
          mk: Qb,
          linewise: Yb
        }
      }(bb.state);
      if (!Qb && !Vb) return !1;
      KY = Vb ? Qb : null, "cut" != Lb.type || bb.state.readOnly || bb.dispatch({
        changes: Yb,
        scrollIntoView: !0,
        userEvent: "delete.cut"
      });
      let Hb = aY ? null : Lb.clipboardData;
      return Hb ? (Hb.clearData(), Hb.setData("text/plain", Qb), !0) : (function(bb, Lb) {
        let Qb = bb.dom.parentNode;
        if (!Qb) return;
        let Yb = Qb.appendChild(document.createElement("textarea"));
        Yb.style.cssText = "position: fixed; left: -10000px; top: 10px", Yb.value = Lb, Yb.focus(), Yb.selectionEnd = Lb.length, Yb.selectionStart = 0, setTimeout((() => {
          Yb.remove(), bb.focus()
        }), 50)
      }(bb, Qb), !1)
    };
    const pY = Yb.b.define();

    function MY(bb, Lb) {
      let Qb = [];
      for (let Yb of bb.facet(OL)) {
        let Vb = Yb(bb, Lb);
        Vb && Qb.push(Vb)
      }
      return Qb.length ? bb.update({
        effects: Qb,
        annotations: pY.of(!0)
      }) : null
    }

    function oY(bb) {
      setTimeout((() => {
        let Lb = bb.hasFocus;
        if (Lb != bb.inputState.notifiedFocused) {
          let Qb = MY(bb.state, Lb);
          Qb ? bb.dispatch(Qb) : bb.update([])
        }
      }), 10)
    }
    iY.focus = bb => {
      bb.inputState.lastFocusTime = Date.now(), bb.scrollDOM.scrollTop || !bb.inputState.lastScrollTop && !bb.inputState.lastScrollLeft || (bb.scrollDOM.scrollTop = bb.inputState.lastScrollTop, bb.scrollDOM.scrollLeft = bb.inputState.lastScrollLeft), oY(bb)
    }, iY.blur = bb => {
      bb.observer.clearSelectionRange(), oY(bb)
    }, iY.compositionstart = iY.compositionupdate = bb => {
      bb.observer.editContext || (null == bb.inputState.compositionFirstChange && (bb.inputState.compositionFirstChange = !0), bb.inputState.composing < 0 && (bb.inputState.composing = 0))
    }, iY.compositionend = bb => {
      bb.observer.editContext || (bb.inputState.composing = -1, bb.inputState.compositionEndedAt = Date.now(), bb.inputState.compositionPendingKey = !0, bb.inputState.compositionPendingChange = bb.observer.pendingRecords().length > 0, bb.inputState.compositionFirstChange = null, zb.chrome && zb.android ? bb.observer.flushSoon() : bb.inputState.compositionPendingChange ? Promise.resolve().then((() => bb.observer.flush())) : setTimeout((() => {
        bb.inputState.composing < 0 && bb.docView.hasComposition && bb.update([])
      }), 50))
    }, iY.contextmenu = bb => {
      bb.inputState.lastContextMenu = Date.now()
    }, kY.beforeinput = (bb, Lb) => {
      var Qb, Yb;
      if ("insertText" != Lb.inputType && "insertCompositionText" != Lb.inputType || (bb.inputState.insertingText = Lb.data, bb.inputState.insertingTextAt = Date.now()), "insertReplacementText" == Lb.inputType && bb.observer.editContext) {
        let Yb = null === (Qb = Lb.dataTransfer) || void 0 === Qb ? void 0 : Qb.getData("text/plain"),
          Vb = Lb.getTargetRanges();
        if (Yb && Vb.length) {
          let Lb = Vb[0],
            Qb = bb.posAtDOM(Lb.startContainer, Lb.startOffset),
            Hb = bb.posAtDOM(Lb.endContainer, Lb.endOffset);
          return HY(bb, {
            from: Qb,
            to: Hb,
            insert: bb.state.toText(Yb)
          }, null), !0
        }
      }
      let Vb;
      if (zb.chrome && zb.android && (Vb = FY.find((bb => bb.inputType == Lb.inputType))) && (bb.observer.delayAndroidKey(Vb.key, Vb.keyCode), "Backspace" == Vb.key || "Delete" == Vb.key)) {
        let Lb = (null === (Yb = window.visualViewport) || void 0 === Yb ? void 0 : Yb.height) || 0;
        setTimeout((() => {
          var Qb;
          ((null === (Qb = window.visualViewport) || void 0 === Qb ? void 0 : Qb.height) || 0) > Lb + 10 && bb.hasFocus && (bb.contentDOM.blur(), bb.focus())
        }), 100)
      }
      return zb.ios && "deleteContentForward" == Lb.inputType && bb.observer.flushSoon(), zb.safari && "insertText" == Lb.inputType && bb.inputState.composing >= 0 && setTimeout((() => iY.compositionend(bb, Lb)), 20), !1
    };
    const jY = new Set;
    const IY = ["pre-wrap", "normal", "pre-line", "break-spaces"];
    let EY = !1;

    function OY() {
      EY = !1
    }
    class BY {
      constructor(bb) {
        this.lineWrapping = bb, this.doc = Yb.N.empty, this.heightSamples = {}, this.lineHeight = 14, this.charWidth = 7, this.textHeight = 14, this.lineLength = 30
      }
      heightForGap(bb, Lb) {
        let Qb = this.doc.lineAt(Lb).number - this.doc.lineAt(bb).number + 1;
        return this.lineWrapping && (Qb += Math.max(0, Math.ceil((Lb - bb - Qb * this.lineLength * .5) / this.lineLength))), this.lineHeight * Qb
      }
      heightForLine(bb) {
        if (!this.lineWrapping) return this.lineHeight;
        return (1 + Math.max(0, Math.ceil((bb - this.lineLength) / Math.max(1, this.lineLength - 5)))) * this.lineHeight
      }
      setDoc(bb) {
        return this.doc = bb, this
      }
      mustRefreshForWrapping(bb) {
        return IY.indexOf(bb) > -1 != this.lineWrapping
      }
      mustRefreshForHeights(bb) {
        let Lb = !1;
        for (let Qb = 0; Qb < bb.length; Qb++) {
          let Yb = bb[Qb];
          Yb < 0 ? Qb++ : this.heightSamples[Math.floor(10 * Yb)] || (Lb = !0, this.heightSamples[Math.floor(10 * Yb)] = !0)
        }
        return Lb
      }
      refresh(bb, Lb, Qb, Yb, Vb, Hb) {
        let Sb = IY.indexOf(bb) > -1,
          rb = Math.abs(Lb - this.lineHeight) > .3 || this.lineWrapping != Sb || Math.abs(Qb - this.charWidth) > .1;
        if (this.lineWrapping = Sb, this.lineHeight = Lb, this.charWidth = Qb, this.textHeight = Yb, this.lineLength = Vb, rb) {
          this.heightSamples = {};
          for (let bb = 0; bb < Hb.length; bb++) {
            let Lb = Hb[bb];
            Lb < 0 ? bb++ : this.heightSamples[Math.floor(10 * Lb)] = !0
          }
        }
        return rb
      }
    }
    class hY {
      constructor(bb, Lb) {
        this.from = bb, this.heights = Lb, this.index = 0
      }
      get more() {
        return this.index < this.heights.length
      }
    }
    class tY {
      constructor(bb, Lb, Qb, Yb, Vb) {
        this.from = bb, this.length = Lb, this.top = Qb, this.height = Yb, this._content = Vb
      }
      get type() {
        return "number" == typeof this._content ? Mb.Text : Array.isArray(this._content) ? this._content : this._content.type
      }
      get to() {
        return this.from + this.length
      }
      get bottom() {
        return this.top + this.height
      }
      get widget() {
        return this._content instanceof Eb ? this._content.widget : null
      }
      get widgetLineBreaks() {
        return "number" == typeof this._content ? this._content : 0
      }
      join(bb) {
        let Lb = (Array.isArray(this._content) ? this._content : [this]).concat(Array.isArray(bb._content) ? bb._content : [bb]);
        return new tY(this.from, this.length + bb.length, this.top, this.height + bb.height, Lb)
      }
    }
    var CY = function(bb) {
      return bb[bb.ByPos = 0] = "ByPos", bb[bb.ByHeight = 1] = "ByHeight", bb[bb.ByPosNoHeight = 2] = "ByPosNoHeight", bb
    }(CY || (CY = {}));
    const qY = .001;
    class uY {
      constructor(bb, Lb) {
        let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2;
        this.length = bb, this.height = Lb, this.flags = Qb
      }
      get outdated() {
        return (2 & this.flags) > 0
      }
      set outdated(bb) {
        this.flags = (bb ? 2 : 0) | -3 & this.flags
      }
      setHeight(bb) {
        this.height != bb && (Math.abs(this.height - bb) > qY && (EY = !0), this.height = bb)
      }
      replace(bb, Lb, Qb) {
        return uY.of(Qb)
      }
      decomposeLeft(bb, Lb) {
        Lb.push(this)
      }
      decomposeRight(bb, Lb) {
        Lb.push(this)
      }
      applyChanges(bb, Lb, Qb, Yb) {
        let Vb = this,
          Hb = Qb.doc;
        for (let Sb = Yb.length - 1; Sb >= 0; Sb--) {
          let {
            fromA: rb,
            toA: fb,
            fromB: mb,
            toB: Ab
          } = Yb[Sb], Fb = Vb.lineAt(rb, CY.ByPosNoHeight, Qb.setDoc(Lb), 0, 0), wb = Fb.to >= fb ? Fb : Vb.lineAt(fb, CY.ByPosNoHeight, Qb, 0, 0);
          for (Ab += wb.to - fb, fb = wb.to; Sb > 0 && Fb.from <= Yb[Sb - 1].toA;) rb = Yb[Sb - 1].fromA, mb = Yb[Sb - 1].fromB, Sb--, rb < Fb.from && (Fb = Vb.lineAt(rb, CY.ByPosNoHeight, Qb, 0, 0));
          mb += Fb.from - rb, rb = Fb.from;
          let Xb = vY.build(Qb.setDoc(Hb), bb, mb, Ab);
          Vb = cY(Vb, Vb.replace(rb, fb, Xb))
        }
        return Vb.updateHeight(Qb, 0)
      }
      static empty() {
        return new DY(0, 0, 0)
      }
      static of (bb) {
        if (1 == bb.length) return bb[0];
        let Lb = 0,
          Qb = bb.length,
          Yb = 0,
          Vb = 0;
        for (;;)
          if (Lb == Qb)
            if (Yb > 2 * Vb) {
              let Vb = bb[Lb - 1];
              Vb.break ? bb.splice(--Lb, 1, Vb.left, null, Vb.right) : bb.splice(--Lb, 1, Vb.left, Vb.right), Qb += 1 + Vb.break, Yb -= Vb.size
            } else {
              if (!(Vb > 2 * Yb)) break;
              {
                let Lb = bb[Qb];
                Lb.break ? bb.splice(Qb, 1, Lb.left, null, Lb.right) : bb.splice(Qb, 1, Lb.left, Lb.right), Qb += 2 + Lb.break, Vb -= Lb.size
              }
            }
        else if (Yb < Vb) {
          let Qb = bb[Lb++];
          Qb && (Yb += Qb.size)
        } else {
          let Lb = bb[--Qb];
          Lb && (Vb += Lb.size)
        }
        let Hb = 0;
        return null == bb[Lb - 1] ? (Hb = 1, Lb--) : null == bb[Lb] && (Hb = 1, Qb++), new ZY(uY.of(bb.slice(0, Lb)), Hb, uY.of(bb.slice(Qb)))
      }
    }

    function cY(bb, Lb) {
      return bb == Lb ? bb : (bb.constructor != Lb.constructor && (EY = !0), Lb)
    }
    uY.prototype.size = 1;
    const yY = ob.replace({});
    class WY extends uY {
      constructor(bb, Lb, Qb) {
        super(bb, Lb), this.deco = Qb, this.spaceAbove = 0
      }
      mainBlock(bb, Lb) {
        return new tY(Lb, this.length, bb + this.spaceAbove, this.height - this.spaceAbove, this.deco || 0)
      }
      blockAt(bb, Lb, Qb, Yb) {
        return this.spaceAbove && bb < Qb + this.spaceAbove ? new tY(Yb, 0, Qb, this.spaceAbove, yY) : this.mainBlock(Qb, Yb)
      }
      lineAt(bb, Lb, Qb, Yb, Vb) {
        let Hb = this.mainBlock(Yb, Vb);
        return this.spaceAbove ? this.blockAt(0, Qb, Yb, Vb).join(Hb) : Hb
      }
      forEachLine(bb, Lb, Qb, Yb, Vb, Hb) {
        bb <= Vb + this.length && Lb >= Vb && Hb(this.lineAt(0, CY.ByPos, Qb, Yb, Vb))
      }
      setMeasuredHeight(bb) {
        let Lb = bb.heights[bb.index++];
        Lb < 0 ? (this.spaceAbove = -Lb, Lb = bb.heights[bb.index++]) : this.spaceAbove = 0, this.setHeight(Lb)
      }
      updateHeight(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Qb = arguments.length > 3 ? arguments[3] : void 0;
        return Qb && Qb.from <= Lb && Qb.more && this.setMeasuredHeight(Qb), this.outdated = !1, this
      }
      toString() {
        return `block(${this.length})`
      }
    }
    class DY extends WY {
      constructor(bb, Lb, Qb) {
        super(bb, Lb, null), this.collapsed = 0, this.widgetHeight = 0, this.breaks = 0, this.spaceAbove = Qb
      }
      mainBlock(bb, Lb) {
        return new tY(Lb, this.length, bb + this.spaceAbove, this.height - this.spaceAbove, this.breaks)
      }
      replace(bb, Lb, Qb) {
        let Yb = Qb[0];
        return 1 == Qb.length && (Yb instanceof DY || Yb instanceof UY && 4 & Yb.flags) && Math.abs(this.length - Yb.length) < 10 ? (Yb instanceof UY ? Yb = new DY(Yb.length, this.height, this.spaceAbove) : Yb.height = this.height, this.outdated || (Yb.outdated = !1), Yb) : uY.of(Qb)
      }
      updateHeight(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Qb = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          Yb = arguments.length > 3 ? arguments[3] : void 0;
        return Yb && Yb.from <= Lb && Yb.more ? this.setMeasuredHeight(Yb) : (Qb || this.outdated) && (this.spaceAbove = 0, this.setHeight(Math.max(this.widgetHeight, bb.heightForLine(this.length - this.collapsed)) + this.breaks * bb.lineHeight)), this.outdated = !1, this
      }
      toString() {
        return `line(${this.length}${this.collapsed?-this.collapsed:""}${this.widgetHeight?":"+this.widgetHeight:""})`
      }
    }
    class UY extends uY {
      constructor(bb) {
        super(bb, 0)
      }
      heightMetrics(bb, Lb) {
        let Qb, Yb = bb.doc.lineAt(Lb).number,
          Vb = bb.doc.lineAt(Lb + this.length).number,
          Hb = Vb - Yb + 1,
          Sb = 0;
        if (bb.lineWrapping) {
          let Lb = Math.min(this.height, bb.lineHeight * Hb);
          Qb = Lb / Hb, this.length > Hb + 1 && (Sb = (this.height - Lb) / (this.length - Hb - 1))
        } else Qb = this.height / Hb;
        return {
          firstLine: Yb,
          lastLine: Vb,
          perLine: Qb,
          perChar: Sb
        }
      }
      blockAt(bb, Lb, Qb, Yb) {
        let {
          firstLine: Vb,
          lastLine: Hb,
          perLine: Sb,
          perChar: rb
        } = this.heightMetrics(Lb, Yb);
        if (Lb.lineWrapping) {
          let Vb = Yb + (bb < Lb.lineHeight ? 0 : Math.round(Math.max(0, Math.min(1, (bb - Qb) / this.height)) * this.length)),
            Hb = Lb.doc.lineAt(Vb),
            fb = Sb + Hb.length * rb,
            mb = Math.max(Qb, bb - fb / 2);
          return new tY(Hb.from, Hb.length, mb, fb, 0)
        } {
          let Yb = Math.max(0, Math.min(Hb - Vb, Math.floor((bb - Qb) / Sb))),
            {
              from: rb,
              length: fb
            } = Lb.doc.line(Vb + Yb);
          return new tY(rb, fb, Qb + Sb * Yb, Sb, 0)
        }
      }
      lineAt(bb, Lb, Qb, Yb, Vb) {
        if (Lb == CY.ByHeight) return this.blockAt(bb, Qb, Yb, Vb);
        if (Lb == CY.ByPosNoHeight) {
          let {
            from: Lb,
            to: Yb
          } = Qb.doc.lineAt(bb);
          return new tY(Lb, Yb - Lb, 0, 0, 0)
        }
        let {
          firstLine: Hb,
          perLine: Sb,
          perChar: rb
        } = this.heightMetrics(Qb, Vb), fb = Qb.doc.lineAt(bb), mb = Sb + fb.length * rb, Ab = fb.number - Hb, Fb = Yb + Sb * Ab + rb * (fb.from - Vb - Ab);
        return new tY(fb.from, fb.length, Math.max(Yb, Math.min(Fb, Yb + this.height - mb)), mb, 0)
      }
      forEachLine(bb, Lb, Qb, Yb, Vb, Hb) {
        bb = Math.max(bb, Vb), Lb = Math.min(Lb, Vb + this.length);
        let {
          firstLine: Sb,
          perLine: rb,
          perChar: fb
        } = this.heightMetrics(Qb, Vb);
        for (let mb = bb, Ab = Yb; mb <= Lb;) {
          let Lb = Qb.doc.lineAt(mb);
          if (mb == bb) {
            let Qb = Lb.number - Sb;
            Ab += rb * Qb + fb * (bb - Vb - Qb)
          }
          let Yb = rb + fb * Lb.length;
          Hb(new tY(Lb.from, Lb.length, Ab, Yb, 0)), Ab += Yb, mb = Lb.to + 1
        }
      }
      replace(bb, Lb, Qb) {
        let Yb = this.length - Lb;
        if (Yb > 0) {
          let bb = Qb[Qb.length - 1];
          bb instanceof UY ? Qb[Qb.length - 1] = new UY(bb.length + Yb) : Qb.push(null, new UY(Yb - 1))
        }
        if (bb > 0) {
          let Lb = Qb[0];
          Lb instanceof UY ? Qb[0] = new UY(bb + Lb.length) : Qb.unshift(new UY(bb - 1), null)
        }
        return uY.of(Qb)
      }
      decomposeLeft(bb, Lb) {
        Lb.push(new UY(bb - 1), null)
      }
      decomposeRight(bb, Lb) {
        Lb.push(null, new UY(this.length - bb - 1))
      }
      updateHeight(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Qb = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          Yb = arguments.length > 3 ? arguments[3] : void 0,
          Vb = Lb + this.length;
        if (Yb && Yb.from <= Lb + this.length && Yb.more) {
          let Qb = [],
            Hb = Math.max(Lb, Yb.from),
            Sb = -1;
          for (Yb.from > Lb && Qb.push(new UY(Yb.from - Lb - 1).updateHeight(bb, Lb)); Hb <= Vb && Yb.more;) {
            let Lb = bb.doc.lineAt(Hb).length;
            Qb.length && Qb.push(null);
            let Vb = Yb.heights[Yb.index++],
              rb = 0;
            Vb < 0 && (rb = -Vb, Vb = Yb.heights[Yb.index++]), -1 == Sb ? Sb = Vb : Math.abs(Vb - Sb) >= qY && (Sb = -2);
            let fb = new DY(Lb, Vb, rb);
            fb.outdated = !1, Qb.push(fb), Hb += Lb + 1
          }
          Hb <= Vb && Qb.push(null, new UY(Vb - Hb).updateHeight(bb, Hb));
          let rb = uY.of(Qb);
          return (Sb < 0 || Math.abs(rb.height - this.height) >= qY || Math.abs(Sb - this.heightMetrics(bb, Lb).perLine) >= qY) && (EY = !0), cY(this, rb)
        }
        return (Qb || this.outdated) && (this.setHeight(bb.heightForGap(Lb, Lb + this.length)), this.outdated = !1), this
      }
      toString() {
        return `gap(${this.length})`
      }
    }
    class ZY extends uY {
      constructor(bb, Lb, Qb) {
        super(bb.length + Lb + Qb.length, bb.height + Qb.height, Lb | (bb.outdated || Qb.outdated ? 2 : 0)), this.left = bb, this.right = Qb, this.size = bb.size + Qb.size
      }
      get break() {
        return 1 & this.flags
      }
      blockAt(bb, Lb, Qb, Yb) {
        let Vb = Qb + this.left.height;
        return bb < Vb ? this.left.blockAt(bb, Lb, Qb, Yb) : this.right.blockAt(bb, Lb, Vb, Yb + this.left.length + this.break)
      }
      lineAt(bb, Lb, Qb, Yb, Vb) {
        let Hb = Yb + this.left.height,
          Sb = Vb + this.left.length + this.break,
          rb = Lb == CY.ByHeight ? bb < Hb : bb < Sb,
          fb = rb ? this.left.lineAt(bb, Lb, Qb, Yb, Vb) : this.right.lineAt(bb, Lb, Qb, Hb, Sb);
        if (this.break || (rb ? fb.to < Sb : fb.from > Sb)) return fb;
        let mb = Lb == CY.ByPosNoHeight ? CY.ByPosNoHeight : CY.ByPos;
        return rb ? fb.join(this.right.lineAt(Sb, mb, Qb, Hb, Sb)) : this.left.lineAt(Sb, mb, Qb, Yb, Vb).join(fb)
      }
      forEachLine(bb, Lb, Qb, Yb, Vb, Hb) {
        let Sb = Yb + this.left.height,
          rb = Vb + this.left.length + this.break;
        if (this.break) bb < rb && this.left.forEachLine(bb, Lb, Qb, Yb, Vb, Hb), Lb >= rb && this.right.forEachLine(bb, Lb, Qb, Sb, rb, Hb);
        else {
          let fb = this.lineAt(rb, CY.ByPos, Qb, Yb, Vb);
          bb < fb.from && this.left.forEachLine(bb, fb.from - 1, Qb, Yb, Vb, Hb), fb.to >= bb && fb.from <= Lb && Hb(fb), Lb > fb.to && this.right.forEachLine(fb.to + 1, Lb, Qb, Sb, rb, Hb)
        }
      }
      replace(bb, Lb, Qb) {
        let Yb = this.left.length + this.break;
        if (Lb < Yb) return this.balanced(this.left.replace(bb, Lb, Qb), this.right);
        if (bb > this.left.length) return this.balanced(this.left, this.right.replace(bb - Yb, Lb - Yb, Qb));
        let Vb = [];
        bb > 0 && this.decomposeLeft(bb, Vb);
        let Hb = Vb.length;
        for (let Sb of Qb) Vb.push(Sb);
        if (bb > 0 && nY(Vb, Hb - 1), Lb < this.length) {
          let bb = Vb.length;
          this.decomposeRight(Lb, Vb), nY(Vb, bb)
        }
        return uY.of(Vb)
      }
      decomposeLeft(bb, Lb) {
        let Qb = this.left.length;
        if (bb <= Qb) return this.left.decomposeLeft(bb, Lb);
        Lb.push(this.left), this.break && (Qb++, bb >= Qb && Lb.push(null)), bb > Qb && this.right.decomposeLeft(bb - Qb, Lb)
      }
      decomposeRight(bb, Lb) {
        let Qb = this.left.length,
          Yb = Qb + this.break;
        if (bb >= Yb) return this.right.decomposeRight(bb - Yb, Lb);
        bb < Qb && this.left.decomposeRight(bb, Lb), this.break && bb < Yb && Lb.push(null), Lb.push(this.right)
      }
      balanced(bb, Lb) {
        return bb.size > 2 * Lb.size || Lb.size > 2 * bb.size ? uY.of(this.break ? [bb, null, Lb] : [bb, Lb]) : (this.left = cY(this.left, bb), this.right = cY(this.right, Lb), this.setHeight(bb.height + Lb.height), this.outdated = bb.outdated || Lb.outdated, this.size = bb.size + Lb.size, this.length = bb.length + this.break+Lb.length, this)
      }
      updateHeight(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Qb = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          Yb = arguments.length > 3 ? arguments[3] : void 0,
          {
            left: Vb,
            right: Hb
          } = this,
          Sb = Lb + Vb.length + this.break,
          rb = null;
        return Yb && Yb.from <= Lb + Vb.length && Yb.more ? rb = Vb = Vb.updateHeight(bb, Lb, Qb, Yb) : Vb.updateHeight(bb, Lb, Qb), Yb && Yb.from <= Sb + Hb.length && Yb.more ? rb = Hb = Hb.updateHeight(bb, Sb, Qb, Yb) : Hb.updateHeight(bb, Sb, Qb), rb ? this.balanced(Vb, Hb) : (this.height = this.left.height + this.right.height, this.outdated = !1, this)
      }
      toString() {
        return this.left + (this.break ? " " : "-") + this.right
      }
    }

    function nY(bb, Lb) {
      let Qb, Yb;
      null == bb[Lb] && (Qb = bb[Lb - 1]) instanceof UY && (Yb = bb[Lb + 1]) instanceof UY && bb.splice(Lb - 1, 3, new UY(Qb.length + 1 + Yb.length))
    }
    class vY {
      constructor(bb, Lb) {
        this.pos = bb, this.oracle = Lb, this.nodes = [], this.lineStart = -1, this.lineEnd = -1, this.covering = null, this.writtenTo = bb
      }
      get isCovered() {
        return this.covering && this.nodes[this.nodes.length - 1] == this.covering
      }
      span(bb, Lb) {
        if (this.lineStart > -1) {
          let bb = Math.min(Lb, this.lineEnd),
            Qb = this.nodes[this.nodes.length - 1];
          Qb instanceof DY ? Qb.length += bb - this.pos : (bb > this.pos || !this.isCovered) && this.nodes.push(new DY(bb - this.pos, -1, 0)), this.writtenTo = bb, Lb > bb && (this.nodes.push(null), this.writtenTo++, this.lineStart = -1)
        }
        this.pos = Lb
      }
      point(bb, Lb, Qb) {
        if (bb < Lb || Qb.heightRelevant) {
          let Yb = Qb.widget ? Qb.widget.estimatedHeight : 0,
            Vb = Qb.widget ? Qb.widget.lineBreaks : 0;
          Yb < 0 && (Yb = this.oracle.lineHeight);
          let Hb = Lb - bb;
          Qb.block ? this.wHb(new WY(Hb, Yb, Qb)) : (Hb || Vb || Yb >= 5) && this.addLineDeco(Yb, Vb, Hb)
        } else Lb > bb && this.span(bb, Lb);
        this.lineEnd > -1 && this.lineEnd < this.pos && (this.lineEnd = this.oracle.doc.lineAt(this.pos).to)
      }
      enterLine() {
        if (this.lineStart > -1) return;
        let {
          from: bb,
          to: Lb
        } = this.oracle.doc.lineAt(this.pos);
        this.lineStart = bb, this.lineEnd = Lb, this.writtenTo < bb && ((this.writtenTo < bb - 1 || null == this.nodes[this.nodes.length - 1]) && this.nodes.push(this.blankContent(this.writtenTo, bb - 1)), this.nodes.push(null)), this.pos > bb && this.nodes.push(new DY(this.pos - bb, -1, 0)), this.writtenTo = this.pos
      }
      blankContent(bb, Lb) {
        let Qb = new UY(Lb - bb);
        return this.oracle.doc.lineAt(bb).to == Lb && (Qb.flags |= 4), Qb
      }
      ensureLine() {
        this.enterLine();
        let bb = this.nodes.length ? this.nodes[this.nodes.length - 1] : null;
        if (bb instanceof DY) return bb;
        let Lb = new DY(0, -1, 0);
        return this.nodes.push(Lb), Lb
      }
      wHb(bb) {
        this.enterLine();
        let Lb = bb.deco;
        Lb && Lb.startSide > 0 && !this.isCovered && this.ensureLine(), this.nodes.push(bb), this.writtenTo = this.pos = this.pos + bb.length, Lb && Lb.endSide > 0 && (this.covering = bb)
      }
      addLineDeco(bb, Lb, Qb) {
        let Yb = this.ensureLine();
        Yb.length += Qb, Yb.collapsed += Qb, Yb.widgetHeight = Math.max(Yb.widgetHeight, bb), Yb.breaks += Lb, this.writtenTo = this.pos = this.pos + Qb
      }
      finish(bb) {
        let Lb = 0 == this.nodes.length ? null : this.nodes[this.nodes.length - 1];
        !(this.lineStart > -1) || Lb instanceof DY || this.isCovered ? (this.writtenTo < this.pos || null == Lb) && this.nodes.push(this.blankContent(this.writtenTo, this.pos)) : this.nodes.push(new DY(0, -1, 0));
        let Qb = bb;
        for (let Yb of this.nodes) Yb instanceof DY && Yb.updateHeight(this.oracle, Qb), Qb += Yb ? Yb.length : 1;
        return this.nodes
      }
      static build(bb, Lb, Qb, Vb) {
        let Hb = new vY(Qb, bb);
        return Yb.y.spans(Lb, Qb, Vb, Hb, 0), Hb.finish(Qb)
      }
    }
    class RY {
      constructor() {
        this.changes = []
      }
      compareRange() {}
      comparePoint(bb, Lb, Qb, Yb) {
        (bb < Lb || Qb && Qb.heightRelevant || Yb && Yb.heightRelevant) && Bb(bb, Lb, this.changes, 5)
      }
    }

    function dY(bb, Lb) {
      let Qb = bb.getBoundingClientRect(),
        Yb = bb.ownerDocument,
        Vb = Yb.defaultView || window,
        Hb = Math.max(0, Qb.left),
        Sb = Math.min(Vb.innerWidth, Qb.right),
        rb = Math.max(0, Qb.top),
        fb = Math.min(Vb.innerHeight, Qb.bottom);
      for (let mb = bb.parentNode; mb && mb != Yb.body;)
        if (1 == mb.nodeType) {
          let Lb = mb,
            Qb = window.getComputedStyle(Lb);
          if ((Lb.scrollHeight > Lb.clientHeight || Lb.scrollWidth > Lb.clientWidth) && "visible" != Qb.overflow) {
            let Qb = Lb.getBoundingClientRect();
            Hb = Math.max(Hb, Qb.left), Sb = Math.min(Sb, Qb.right), rb = Math.max(rb, Qb.top), fb = Math.min(mb == bb.parentNode ? Vb.innerHeight : fb, Qb.bottom)
          }
          mb = "absolute" == Qb.position || "fixed" == Qb.position ? Lb.offsetParent : Lb.parentNode
        } else {
          if (11 != mb.nodeType) break;
          mb = mb.host
        } return {
        left: Hb - Qb.left,
        right: Math.max(Hb, Sb) - Qb.left,
        top: rb - (Qb.top + Lb),
        bottom: Math.max(rb, fb) - (Qb.top + Lb)
      }
    }

    function bV(bb, Lb) {
      let Qb = bb.getBoundingClientRect();
      return {
        left: 0,
        right: Qb.right - Qb.left,
        top: Lb,
        bottom: Qb.bottom - (Qb.top + Lb)
      }
    }
    class LV {
      constructor(bb, Lb, Qb, Yb) {
        this.from = bb, this.to = Lb, this.size = Qb, this.displaySize = Yb
      }
      static same(bb, Lb) {
        if (bb.length != Lb.length) return !1;
        for (let Qb = 0; Qb < bb.length; Qb++) {
          let Yb = bb[Qb],
            Vb = Lb[Qb];
          if (Yb.from != Vb.from || Yb.to != Vb.to || Yb.size != Vb.size) return !1
        }
        return !0
      }
      draw(bb, Lb) {
        return ob.replace({
          widget: new QV(this.displaySize * (Lb ? bb.scaleY : bb.scaleX), Lb)
        }).range(this.from, this.to)
      }
    }
    class QV extends pb {
      constructor(bb, Lb) {
        super(), this.size = bb, this.vertical = Lb
      }
      eq(bb) {
        return bb.size == this.size && bb.vertical == this.vertical
      }
      toDOM() {
        let bb = document.createElement("div");
        return this.vertical ? bb.style.height = this.size + "px" : (bb.style.width = this.size + "px", bb.style.height = "2px", bb.style.display = "inline-block"), bb
      }
      get estimatedHeight() {
        return this.vertical ? this.size : -1
      }
    }
    class YV {
      constructor(bb, Lb) {
        this.view = bb, this.state = Lb, this.pixelViewport = {
          left: 0,
          right: window.innerWidth,
          top: 0,
          bottom: 0
        }, this.inView = !0, this.paddingTop = 0, this.paddingBottom = 0, this.contentDOMWidth = 0, this.contentDOMHeight = 0, this.editorHeight = 0, this.editorWidth = 0, this.scaleX = 1, this.scaleY = 1, this.scrollOffset = 0, this.scrolledToBottom = !1, this.scrollAnchorPos = 0, this.scrollAnchorHeight = -1, this.scaler = rV, this.scrollTarget = null, this.printing = !1, this.mustMeasureContent = !0, this.defaultTextDirection = mL.LTR, this.uYb = [], this.mustEnforceCursorAssoc = !1;
        let Qb = Lb.facet(dL).some((bb => "function" != typeof bb && "cm-lineWrapping" == bb.class));
        this.heightOracle = new BY(Qb), this.stateDeco = fV(Lb), this.heightMap = uY.empty().applyChanges(this.stateDeco, Yb.N.empty, this.heightOracle.setDoc(Lb.doc), [new mQ(0, 0, 0, Lb.doc.length)]);
        for (let Yb = 0; Yb < 2 && (this.viewport = this.getViewport(0, null), this.updateForViewport()); Yb++);
        this.updateViewportLines(), this.lineGaps = this.ensureLineGaps([]), this.lineGapDeco = ob.set(this.lineGaps.map((bb => bb.draw(this, !1)))), this.scrollParent = bb.scrollDOM, this.computeVisibleRanges()
      }
      updateForViewport() {
        let bb = [this.viewport],
          {
            main: Lb
          } = this.state.selection;
        for (let Qb = 0; Qb <= 1; Qb++) {
          let Yb = Qb ? Lb.head : Lb.anchor;
          if (!bb.some((bb => {
              let {
                from: Lb,
                to: Qb
              } = bb;
              return Yb >= Lb && Yb <= Qb
            }))) {
            let {
              from: Lb,
              to: Qb
            } = this.lineBlockAt(Yb);
            bb.push(new VV(Lb, Qb))
          }
        }
        return this.viewports = bb.sort(((bb, Lb) => bb.from - Lb.from)), this.updateScaler()
      }
      updateScaler() {
        let bb = this.scaler;
        return this.scaler = this.heightMap.height <= 7e6 ? rV : new mV(this.heightOracle, this.heightMap, this.viewports), bb.eq(this.scaler) ? 0 : 2
      }
      updateViewportLines() {
        this.viewportLines = [], this.heightMap.forEachLine(this.viewport.from, this.viewport.to, this.heightOracle.setDoc(this.state.doc), 0, 0, (bb => {
          this.viewportLines.push(AV(bb, this.scaler))
        }))
      }
      update(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.state = bb.state;
        let Qb = this.stateDeco;
        this.stateDeco = fV(this.state);
        let Vb = bb.changedRanges,
          Hb = mQ.extendWithRanges(Vb, function(bb, Lb, Qb) {
            let Vb = new RY;
            return Yb.y.compare(bb, Lb, Qb, Vb, 0), Vb.changes
          }(Qb, this.stateDeco, bb ? bb.changes : Yb.ChangeSet.empty(this.state.doc.length))),
          Sb = this.heightMap.height,
          rb = this.scrolledToBottom ? null : this.scrollAnchorAt(this.scrollOffset);
        OY(), this.heightMap = this.heightMap.applyChanges(this.stateDeco, bb.startState.doc, this.heightOracle.setDoc(this.state.doc), Hb), (this.heightMap.height != Sb || EY) && (bb.flags |= 2), rb ? (this.scrollAnchorPos = bb.changes.mapPos(rb.from, -1), this.scrollAnchorHeight = rb.top) : (this.scrollAnchorPos = -1, this.scrollAnchorHeight = Sb);
        let fb = Hb.length ? this.mapViewport(this.viewport, bb.changes) : this.viewport;
        (Lb && (Lb.range.head < fb.from || Lb.range.head > fb.to) || !this.viewportIsAppropriate(fb)) && (fb = this.getViewport(0, Lb));
        let mb = fb.from != this.viewport.from || fb.to != this.viewport.to;
        this.viewport = fb, bb.flags |= this.updateForViewport(), (mb || !bb.changes.empty || 2 & bb.flags) && this.updateViewportLines(), (this.lineGaps.length || this.viewport.to - this.viewport.from > 4e3) && this.updateLineGaps(this.ensureLineGaps(this.mapLineGaps(this.lineGaps, bb.changes))), bb.flags |= this.computeVisibleRanges(bb.changes), Lb && (this.scrollTarget = Lb), !this.mustEnforceCursorAssoc && (bb.selectionSet || bb.focusChanged) && bb.view.lineWrapping && bb.state.selection.main.empty && bb.state.selection.main.assoc && !bb.state.facet(CL) && (this.mustEnforceCursorAssoc = !0)
      }
      measure() {
        let {
          view: bb
        } = this, Lb = bb.contentDOM, Qb = window.getComputedStyle(Lb), Vb = this.heightOracle, Hb = Qb.whiteSpace;
        this.defaultTextDirection = "rtl" == Qb.direction ? mL.RTL : mL.LTR;
        let Sb = this.heightOracle.mustRefreshForWrapping(Hb) || "refresh" === this.mustMeasureContent,
          rb = Lb.getBoundingClientRect(),
          fb = Sb || this.mustMeasureContent || this.contentDOMHeight != rb.height;
        this.contentDOMHeight = rb.height, this.mustMeasureContent = !1;
        let mb = 0,
          Ab = 0;
        if (rb.width && rb.height) {
          let {
            scaleX: bb,
            scaleY: Qb
          } = vb(Lb, rb);
          (bb > .005 && Math.abs(this.scaleX - bb) > .005 || Qb > .005 && Math.abs(this.scaleY - Qb) > .005) && (this.scaleX = bb, this.scaleY = Qb, mb |= 16, Sb = fb = !0)
        }
        let Fb = (parseInt(Qb.paddingTop) || 0) * this.scaleY,
          wb = (parseInt(Qb.paddingBottom) || 0) * this.scaleY;
        this.paddingTop == Fb && this.paddingBottom == wb || (this.paddingTop = Fb, this.paddingBottom = wb, mb |= 18), this.editorWidth != bb.scrollDOM.clientWidth && (Vb.lineWrapping && (fb = !0), this.editorWidth = bb.scrollDOM.clientWidth, mb |= 16);
        let Xb = Rb(this.view.contentDOM, !1).y;
        Xb != this.scrollParent && (this.scrollParent = Xb, this.scrollAnchorHeight = -1, this.scrollOffset = 0);
        let Gb = this.getScrollOffset();
        this.scrollOffset != Gb && (this.scrollAnchorHeight = -1, this.scrollOffset = Gb), this.scrolledToBottom = HL(this.scrollParent || bb.win);
        let Tb = (this.printing ? bV : dY)(Lb, this.paddingTop),
          kb = Tb.top - this.pixelViewport.top,
          ib = Tb.bottom - this.pixelViewport.bottom;
        this.pixelViewport = Tb;
        let ab = this.pixelViewport.bottom > this.pixelViewport.top && this.pixelViewport.right > this.pixelViewport.left;
        if (ab != this.inView && (this.inView = ab, ab && (fb = !0)), !this.inView && !this.scrollTarget && ! function(bb) {
            let Lb = bb.getBoundingClientRect(),
              Qb = bb.ownerDocument.defaultView || window;
            return Lb.left < Qb.innerWidth && Lb.right > 0 && Lb.top < Qb.innerHeight && Lb.bottom > 0
          }(bb.dom)) return 0;
        let lb = rb.width;
        if (this.contentDOMWidth == lb && this.editorHeight == bb.scrollDOM.clientHeight || (this.contentDOMWidth = rb.width, this.editorHeight = bb.scrollDOM.clientHeight, mb |= 16), fb) {
          let Lb = bb.docView.measureVisibleLineHeights(this.viewport);
          if (Vb.mustRefreshForHeights(Lb) && (Sb = !0), Sb || Vb.lineWrapping && Math.abs(lb - this.contentDOMWidth) > Vb.charWidth) {
            let {
              lineHeight: Qb,
              charWidth: Yb,
              textHeight: rb
            } = bb.docView.measureTextSize();
            Sb = Qb > 0 && Vb.refresh(Hb, Qb, Yb, rb, Math.max(5, lb / Yb), Lb), Sb && (bb.docView.minWidth = 0, mb |= 16)
          }
          kb > 0 && ib > 0 ? Ab = Math.max(kb, ib) : kb < 0 && ib < 0 && (Ab = Math.min(kb, ib)), OY();
          for (let Qb of this.viewports) {
            let Hb = Qb.from == this.viewport.from ? Lb : bb.docView.measureVisibleLineHeights(Qb);
            this.heightMap = (Sb ? uY.empty().applyChanges(this.stateDeco, Yb.N.empty, this.heightOracle, [new mQ(0, 0, 0, bb.state.doc.length)]) : this.heightMap).updateHeight(Vb, 0, Sb, new hY(Qb.from, Hb))
          }
          EY && (mb |= 2)
        }
        let Nb = !this.viewportIsAppropriate(this.viewport, Ab) || this.scrollTarget && (this.scrollTarget.range.head < this.viewport.from || this.scrollTarget.range.head > this.viewport.to);
        return Nb && (2 & mb && (mb |= this.updateScaler()), this.viewport = this.getViewport(Ab, this.scrollTarget), mb |= this.updateForViewport()), (2 & mb || Nb) && this.updateViewportLines(), (this.lineGaps.length || this.viewport.to - this.viewport.from > 4e3) && this.updateLineGaps(this.ensureLineGaps(Sb ? [] : this.lineGaps, bb)), mb |= this.computeVisibleRanges(), this.mustEnforceCursorAssoc && (this.mustEnforceCursorAssoc = !1, bb.docView.enforceCursorAssoc()), mb
      }
      get visibleTop() {
        return this.scaler.fromDOM(this.pixelViewport.top)
      }
      get visibleBottom() {
        return this.scaler.fromDOM(this.pixelViewport.bottom)
      }
      getViewport(bb, Lb) {
        let Qb = .5 - Math.max(-.5, Math.min(.5, bb / 1e3 / 2)),
          Yb = this.heightMap,
          Vb = this.heightOracle,
          {
            visibleTop: Hb,
            visibleBottom: Sb
          } = this,
          rb = new VV(Yb.lineAt(Hb - 1e3 * Qb, CY.ByHeight, Vb, 0, 0).from, Yb.lineAt(Sb + 1e3 * (1 - Qb), CY.ByHeight, Vb, 0, 0).to);
        if (Lb) {
          let {
            head: bb
          } = Lb.range;
          if (bb < rb.from || bb > rb.to) {
            let Qb, Hb = Math.min(this.editorHeight, this.pixelViewport.bottom - this.pixelViewport.top),
              Sb = Yb.lineAt(bb, CY.ByPos, Vb, 0, 0);
            Qb = "center" == Lb.y ? (Sb.top + Sb.bottom) / 2 - Hb / 2 : "start" == Lb.y || "nearest" == Lb.y && bb < rb.from ? Sb.top : Sb.bottom - Hb, rb = new VV(Yb.lineAt(Qb - 500, CY.ByHeight, Vb, 0, 0).from, Yb.lineAt(Qb + Hb + 500, CY.ByHeight, Vb, 0, 0).to)
          }
        }
        return rb
      }
      mapViewport(bb, Lb) {
        let Qb = Lb.mapPos(bb.from, -1),
          Yb = Lb.mapPos(bb.to, 1);
        return new VV(this.heightMap.lineAt(Qb, CY.ByPos, this.heightOracle, 0, 0).from, this.heightMap.lineAt(Yb, CY.ByPos, this.heightOracle, 0, 0).to)
      }
      viewportIsAppropriate(bb) {
        let {
          from: Lb,
          to: Qb
        } = bb, Yb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (!this.inView) return !0;
        let {
          top: Vb
        } = this.heightMap.lineAt(Lb, CY.ByPos, this.heightOracle, 0, 0), {
          bottom: Hb
        } = this.heightMap.lineAt(Qb, CY.ByPos, this.heightOracle, 0, 0), {
          visibleTop: Sb,
          visibleBottom: rb
        } = this;
        return (0 == Lb || Vb <= Sb - Math.max(10, Math.min(-Yb, 250))) && (Qb == this.state.doc.length || Hb >= rb + Math.max(10, Math.min(Yb, 250))) && Vb > Sb - 2e3 && Hb < rb + 2e3
      }
      mapLineGaps(bb, Lb) {
        if (!bb.length || Lb.empty) return bb;
        let Qb = [];
        for (let Yb of bb) Lb.touchesRange(Yb.from, Yb.to) || Qb.push(new LV(Lb.mapPos(Yb.from), Lb.mapPos(Yb.to), Yb.size, Yb.displaySize));
        return Qb
      }
      ensureLineGaps(bb, Lb) {
        let Qb = this.heightOracle.lineWrapping,
          Vb = Qb ? 1e4 : 2e3,
          Hb = Vb >> 1,
          Sb = Vb << 1;
        if (this.defaultTextDirection != mL.LTR && !Qb) return [];
        let rb = [],
          fb = (Vb, Sb, mb, Ab) => {
            if (Sb - Vb < Hb) return;
            let Fb = this.state.selection.main,
              wb = [Fb.from];
            Fb.empty || wb.push(Fb.to);
            for (let bb of wb)
              if (bb > Vb && bb < Sb) return fb(Vb, bb - 10, mb, Ab), void fb(bb + 10, Sb, mb, Ab);
            let Xb = function(bb, Lb) {
              for (let Qb of bb)
                if (Lb(Qb)) return Qb;
              return
            }(bb, (bb => bb.from >= mb.from && bb.to <= mb.to && Math.abs(bb.from - Vb) < Hb && Math.abs(bb.to - Sb) < Hb && !wb.some((Lb => bb.from < Lb && bb.to > Lb))));
            if (!Xb) {
              if (Sb < mb.to && Lb && Qb && Lb.uYb.some((bb => bb.from <= Sb && bb.to >= Sb))) {
                let bb = Lb.moveToLineBoundary(Yb.l.cursor(Sb), !1, !0).head;
                bb > Vb && (Sb = bb)
              }
              let bb = this.gapSize(mb, Vb, Sb, Ab);
              Xb = new LV(Vb, Sb, bb, Qb || bb < 2e6 ? bb : 2e6)
            }
            rb.push(Xb)
          },
          mb = Lb => {
            if (Lb.length < Sb || Lb.type != Mb.Text) return;
            let Hb = function(bb, Lb, Qb) {
              let Vb = [],
                Hb = bb,
                Sb = 0;
              Yb.y.spans(Qb, bb, Lb, {
                span() {},
                point(bb, Lb) {
                  bb > Hb && (Vb.push({
                    from: Hb,
                    to: bb
                  }), Sb += bb - Hb), Hb = Lb
                }
              }, 20), Hb < Lb && (Vb.push({
                from: Hb,
                to: Lb
              }), Sb += Lb - Hb);
              return {
                total: Sb,
                mk: Vb
              }
            }(Lb.from, Lb.to, this.stateDeco);
            if (Hb.total < Sb) return;
            let rb, mb, Ab = this.scrollTarget ? this.scrollTarget.range.head : null;
            if (Qb) {
              let bb, Qb, Yb = Vb / this.heightOracle.lineLength * this.heightOracle.lineHeight;
              if (null != Ab) {
                let Vb = SV(Hb, Ab),
                  Sb = ((this.visibleBottom - this.visibleTop) / 2 + Yb) / Lb.height;
                bb = Vb - Sb, Qb = Vb + Sb
              } else bb = (this.visibleTop - Lb.top - Yb) / Lb.height, Qb = (this.visibleBottom - Lb.top + Yb) / Lb.height;
              rb = HV(Hb, bb), mb = HV(Hb, Qb)
            } else {
              let Qb = Hb.total * this.heightOracle.charWidth,
                Yb = Vb * this.heightOracle.charWidth,
                Sb = 0;
              if (Qb > 2e6)
                for (let Vb of bb) Vb.from >= Lb.from && Vb.from < Lb.to && Vb.size != Vb.displaySize && Vb.from * this.heightOracle.charWidth + Sb < this.pixelViewport.left && (Sb = Vb.size - Vb.displaySize);
              let fb, Fb, wb = this.pixelViewport.left + Sb,
                Xb = this.pixelViewport.right + Sb;
              if (null != Ab) {
                let bb = SV(Hb, Ab),
                  Lb = ((Xb - wb) / 2 + Yb) / Qb;
                fb = bb - Lb, Fb = bb + Lb
              } else fb = (wb - Yb) / Qb, Fb = (Xb + Yb) / Qb;
              rb = HV(Hb, fb), mb = HV(Hb, Fb)
            }
            rb > Lb.from && fb(Lb.from, rb, Lb, Hb), mb < Lb.to && fb(mb, Lb.to, Lb, Hb)
          };
        for (let Yb of this.viewportLines) Array.isArray(Yb.type) ? Yb.type.forEach(mb) : mb(Yb);
        return rb
      }
      gapSize(bb, Lb, Qb, Yb) {
        let Vb = SV(Yb, Qb) - SV(Yb, Lb);
        return this.heightOracle.lineWrapping ? bb.height * Vb : Yb.total * this.heightOracle.charWidth * Vb
      }
      updateLineGaps(bb) {
        LV.same(bb, this.lineGaps) || (this.lineGaps = bb, this.lineGapDeco = ob.set(bb.map((bb => bb.draw(this, this.heightOracle.lineWrapping)))))
      }
      computeVisibleRanges(bb) {
        let Lb = this.stateDeco;
        this.lineGaps.length && (Lb = Lb.concat(this.lineGapDeco));
        let Qb = [];
        Yb.y.spans(Lb, this.viewport.from, this.viewport.to, {
          span(bb, Lb) {
            Qb.push({
              from: bb,
              to: Lb
            })
          },
          point() {}
        }, 20);
        let Vb = 0;
        if (Qb.length != this.uYb.length) Vb = 12;
        else
          for (let Yb = 0; Yb < Qb.length && !(8 & Vb); Yb++) {
            let Lb = this.uYb[Yb],
              Hb = Qb[Yb];
            Lb.from == Hb.from && Lb.to == Hb.to || (Vb |= 4, bb && bb.mapPos(Lb.from, -1) == Hb.from && bb.mapPos(Lb.to, 1) == Hb.to || (Vb |= 8))
          }
        return this.uYb = Qb, Vb
      }
      lineBlockAt(bb) {
        return bb >= this.viewport.from && bb <= this.viewport.to && this.viewportLines.find((Lb => Lb.from <= bb && Lb.to >= bb)) || AV(this.heightMap.lineAt(bb, CY.ByPos, this.heightOracle, 0, 0), this.scaler)
      }
      lineBlockAtHeight(bb) {
        return bb >= this.viewportLines[0].top && bb <= this.viewportLines[this.viewportLines.length - 1].bottom && this.viewportLines.find((Lb => Lb.top <= bb && Lb.bottom >= bb)) || AV(this.heightMap.lineAt(this.scaler.fromDOM(bb), CY.ByHeight, this.heightOracle, 0, 0), this.scaler)
      }
      getScrollOffset() {
        return (this.scrollParent == this.view.scrollDOM ? this.scrollParent.scrollTop : (this.scrollParent ? this.scrollParent.getBoundingClientRect().top : 0) - this.view.contentDOM.getBoundingClientRect().top) * this.scaleY
      }
      scrollAnchorAt(bb) {
        let Lb = this.lineBlockAtHeight(bb + 8);
        return Lb.from >= this.viewport.from || this.viewportLines[0].top - bb > 200 ? Lb : this.viewportLines[0]
      }
      elementAtHeight(bb) {
        return AV(this.heightMap.blockAt(this.scaler.fromDOM(bb), this.heightOracle, 0, 0), this.scaler)
      }
      get docHeight() {
        return this.scaler.toDOM(this.heightMap.height)
      }
      get contentHeight() {
        return this.docHeight + this.paddingTop + this.paddingBottom
      }
    }
    class VV {
      constructor(bb, Lb) {
        this.from = bb, this.to = Lb
      }
    }

    function HV(bb, Lb) {
      let {
        total: Qb,
        mk: Yb
      } = bb;
      if (Lb <= 0) return Yb[0].from;
      if (Lb >= 1) return Yb[Yb.length - 1].to;
      let Vb = Math.floor(Qb * Lb);
      for (let Hb = 0;; Hb++) {
        let {
          from: bb,
          to: Lb
        } = Yb[Hb], Qb = Lb - bb;
        if (Vb <= Qb) return bb + Vb;
        Vb -= Qb
      }
    }

    function SV(bb, Lb) {
      let Qb = 0;
      for (let {
          from: Yb,
          to: Vb
        }
        of bb.mk) {
        if (Lb <= Vb) {
          Qb += Lb - Yb;
          break
        }
        Qb += Vb - Yb
      }
      return Qb / bb.total
    }
    const rV = {
      toDOM: bb => bb,
      fromDOM: bb => bb,
      scale: 1,
      eq(bb) {
        return bb == this
      }
    };

    function fV(bb) {
      let Lb = bb.facet(bQ).filter((bb => "function" != typeof bb)),
        Qb = bb.facet(QQ).filter((bb => "function" != typeof bb));
      return Qb.length && Lb.push(Yb.y.join(Qb)), Lb
    }
    class mV {
      constructor(bb, Lb, Qb) {
        let Yb = 0,
          Vb = 0,
          Hb = 0;
        this.viewports = Qb.map((Qb => {
          let {
            from: Vb,
            to: Hb
          } = Qb, Sb = Lb.lineAt(Vb, CY.ByPos, bb, 0, 0).top, rb = Lb.lineAt(Hb, CY.ByPos, bb, 0, 0).bottom;
          return Yb += rb - Sb, {
            from: Vb,
            to: Hb,
            top: Sb,
            bottom: rb,
            domTop: 0,
            domBottom: 0
          }
        })), this.scale = (7e6 - Yb) / (Lb.height - Yb);
        for (let Sb of this.viewports) Sb.domTop = Hb + (Sb.top - Vb) * this.scale, Hb = Sb.domBottom = Sb.domTop + (Sb.bottom - Sb.top), Vb = Sb.bottom
      }
      toDOM(bb) {
        for (let Lb = 0, Qb = 0, Yb = 0;; Lb++) {
          let Vb = Lb < this.viewports.length ? this.viewports[Lb] : null;
          if (!Vb || bb < Vb.top) return Yb + (bb - Qb) * this.scale;
          if (bb <= Vb.bottom) return Vb.domTop + (bb - Vb.top);
          Qb = Vb.bottom, Yb = Vb.domBottom
        }
      }
      fromDOM(bb) {
        for (let Lb = 0, Qb = 0, Yb = 0;; Lb++) {
          let Vb = Lb < this.viewports.length ? this.viewports[Lb] : null;
          if (!Vb || bb < Vb.domTop) return Qb + (bb - Yb) / this.scale;
          if (bb <= Vb.domBottom) return Vb.top + (bb - Vb.domTop);
          Qb = Vb.bottom, Yb = Vb.domBottom
        }
      }
      eq(bb) {
        return bb instanceof mV && (this.scale == bb.scale && this.viewports.length == bb.viewports.length && this.viewports.every(((Lb, Qb) => Lb.from == bb.viewports[Qb].from && Lb.to == bb.viewports[Qb].to)))
      }
    }

    function AV(bb, Lb) {
      if (1 == Lb.scale) return bb;
      let Qb = Lb.toDOM(bb.top),
        Yb = Lb.toDOM(bb.bottom);
      return new tY(bb.from, bb.length, Qb, Yb - Qb, Array.isArray(bb._content) ? bb._content.map((bb => AV(bb, Lb))) : bb._content)
    }
    const FV = Yb.r.define({
        combine: bb => bb.join(" ")
      }),
      wV = Yb.r.define({
        combine: bb => bb.indexOf(!0) > -1
      }),
      XV = Vb.d.newName(),
      GV = Vb.d.newName(),
      TV = Vb.d.newName(),
      kV = {
        "&light": "." + GV,
        "&dark": "." + TV
      };

    function iV(bb, Lb, Qb) {
      return new Vb.d(Lb, {
        finish: Lb => /&/.test(Lb) ? Lb.replace(/&\w*/, (Lb => {
          if ("&" == Lb) return bb;
          if (!Qb || !Qb[Lb]) throw new RangeError(`Unsupported selector: ${Lb}`);
          return Qb[Lb]
        })) : bb + " " + Lb
      })
    }
    const aV = iV("." + XV, {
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
      }, kV),
      lV = {
        childList: !0,
        characterData: !0,
        subtree: !0,
        attributes: !0,
        characterDataOldValue: !0
      },
      NV = zb.ie && zb.ie_version <= 11;
    class sV {
      constructor(bb) {
        this.view = bb, this.active = !1, this.editContext = null, this.selectionRange = new db, this.selectionChanged = !1, this.delayedFlush = -1, this.resizeTimeout = -1, this.queue = [], this.delayedAndroidKey = null, this.flushingAndroidKey = -1, this.lastChange = 0, this.scrollTargets = [], this.intersection = null, this.resizeScroll = null, this.intersecting = !1, this.gapIntersection = null, this.gaps = [], this.printQuery = null, this.parentCheck = -1, this.dom = bb.contentDOM, this.observer = new MutationObserver((Lb => {
          for (let bb of Lb) this.queue.push(bb);
          (zb.ie && zb.ie_version <= 11 || zb.ios && bb.composing) && Lb.some((bb => "childList" == bb.type && bb.removedNodes.length || "characterData" == bb.type && bb.oldValue.length > bb.target.nodeValue.length)) ? this.flushSoon() : this.flush()
        })), !window.EditContext || !zb.android || !1 === bb.constructor.EDIT_CONTEXT || zb.chrome && zb.chrome_version < 126 || (this.editContext = new PV(bb), bb.state.facet(DL) && (bb.contentDOM.editContext = this.editContext.editContext)), NV && (this.onCharData = bb => {
          this.queue.push({
            target: bb.target,
            type: "characterData",
            oldValue: bb.prevValue
          }), this.flushSoon()
        }), this.onSelectionChange = this.onSelectionChange.bind(this), this.xJ = this.xJ.bind(this), this.onPrint = this.onPrint.bind(this), this.onScroll = this.onScroll.bind(this), window.matchMedia && (this.printQuery = window.matchMedia("print")), "function" == typeof ResizeObserver && (this.resizeScroll = new ResizeObserver((() => {
          var bb;
          (null === (bb = this.view.docView) || void 0 === bb ? void 0 : bb.lastUpdate) < Date.now() - 75 && this.xJ()
        })), this.resizeScroll.observe(bb.scrollDOM)), this.addWindowListeners(this.win = bb.win), this.start(), "function" == typeof IntersectionObserver && (this.intersection = new IntersectionObserver((bb => {
          this.parentCheck < 0 && (this.parentCheck = setTimeout(this.listenForScroll.bind(this), 1e3)), bb.length > 0 && bb[bb.length - 1].intersectionRatio > 0 != this.intersecting && (this.intersecting = !this.intersecting, this.intersecting != this.view.inView && this.onScrollChanged(document.createEvent("Event")))
        }), {
          threshold: [0, .001]
        }), this.intersection.observe(this.dom), this.gapIntersection = new IntersectionObserver((bb => {
          bb.length > 0 && bb[bb.length - 1].intersectionRatio > 0 && this.onScrollChanged(document.createEvent("Event"))
        }), {})), this.listenForScroll(), this.readSelectionRange()
      }
      onScrollChanged(bb) {
        this.view.inputState.runHandlers("scroll", bb), this.intersecting && this.view.measure()
      }
      onScroll(bb) {
        this.intersecting && this.flush(!1), this.editContext && this.view.requestMeasure(this.editContext.measureReq), this.onScrollChanged(bb)
      }
      xJ() {
        this.resizeTimeout < 0 && (this.resizeTimeout = setTimeout((() => {
          this.resizeTimeout = -1, this.view.requestMeasure()
        }), 50))
      }
      onPrint(bb) {
        ("change" != bb.type && bb.type || bb.matches) && (this.view.viewState.printing = !0, this.view.measure(), setTimeout((() => {
          this.view.viewState.printing = !1, this.view.requestMeasure()
        }), 500))
      }
      updateGaps(bb) {
        if (this.gapIntersection && (bb.length != this.gaps.length || this.gaps.some(((Lb, Qb) => Lb != bb[Qb])))) {
          this.gapIntersection.disconnect();
          for (let Lb of bb) this.gapIntersection.observe(Lb);
          this.gaps = bb
        }
      }
      onSelectionChange(bb) {
        let Lb = this.selectionChanged;
        if (!this.readSelectionRange() || this.delayedAndroidKey) return;
        let {
          view: Qb
        } = this, Yb = this.selectionRange;
        if (Qb.state.facet(DL) ? Qb.root.activeElement != this.dom : !qb(this.dom, Yb)) return;
        let Vb = Yb.anchorNode && Qb.docView.tile.nearest(Yb.anchorNode);
        Vb && Vb.isWidget() && Vb.widget.ignoreEvent(bb) ? Lb || (this.selectionChanged = !1) : (zb.ie && zb.ie_version <= 11 || zb.android && zb.chrome) && !Qb.state.selection.main.empty && Yb.focusNode && cb(Yb.focusNode, Yb.focusOffset, Yb.anchorNode, Yb.anchorOffset) ? this.flushSoon() : this.flush(!1)
      }
      readSelectionRange() {
        let {
          view: bb
        } = this, Lb = tb(bb.root);
        if (!Lb) return !1;
        let Qb = zb.safari && 11 == bb.root.nodeType && bb.root.activeElement == this.dom && function(bb, Lb) {
          if (Lb.getComposedRanges) {
            let Qb = Lb.getComposedRanges(bb.root)[0];
            if (Qb) return zV(bb, Qb)
          }
          let Qb = null;

          function Yb(bb) {
            bb.preventDefault(), bb.stopImmediatePropagation(), Qb = bb.getTargetRanges()[0]
          }
          return bb.contentDOM.addEventListener("beforeinput", Yb, !0), bb.dom.ownerDocument.execCommand("indent"), bb.contentDOM.removeEventListener("beforeinput", Yb, !0), Qb ? zV(bb, Qb) : null
        }(this.view, Lb) || Lb;
        if (!Qb || this.selectionRange.eq(Qb)) return !1;
        let Yb = qb(this.dom, Qb);
        return Yb && !this.selectionChanged && bb.inputState.lastFocusTime > Date.now() - 200 && bb.inputState.lastTouchTime < Date.now() - 300 && function(bb, Lb) {
          let Qb = Lb.focusNode,
            Yb = Lb.focusOffset;
          if (!Qb || Lb.anchorNode != Qb || Lb.anchorOffset != Yb) return !1;
          for (Yb = Math.min(Yb, Ub(Qb));;)
            if (Yb) {
              if (1 != Qb.nodeType) return !1;
              let bb = Qb.childNodes[Yb - 1];
              "false" == bb.contentEditable ? Yb-- : (Qb = bb, Yb = Ub(Qb))
            } else {
              if (Qb == bb) return !0;
              Yb = yb(Qb), Qb = Qb.parentNode
            }
        }(this.dom, Qb) ? (this.view.inputState.lastFocusTime = 0, bb.docView.updateSelection(), !1) : (this.selectionRange.setRange(Qb), Yb && (this.selectionChanged = !0), !0)
      }
      setSelectionRange(bb, Lb) {
        this.selectionRange.set(bb.node, bb.offset, Lb.node, Lb.offset), this.selectionChanged = !1
      }
      clearSelectionRange() {
        this.selectionRange.set(null, 0, null, 0)
      }
      listenForScroll() {
        this.parentCheck = -1;
        let bb = 0,
          Lb = null;
        for (let Qb = this.dom; Qb;)
          if (1 == Qb.nodeType) !Lb && bb < this.scrollTargets.length && this.scrollTargets[bb] == Qb ? bb++ : Lb || (Lb = this.scrollTargets.slice(0, bb)), Lb && Lb.push(Qb), Qb = Qb.assignedSlot || Qb.parentNode;
          else {
            if (11 != Qb.nodeType) break;
            Qb = Qb.host
          } if (bb < this.scrollTargets.length && !Lb && (Lb = this.scrollTargets.slice(0, bb)), Lb) {
          for (let bb of this.scrollTargets) bb.removeEventListener("scroll", this.onScroll);
          for (let bb of this.scrollTargets = Lb) bb.addEventListener("scroll", this.onScroll)
        }
      }
      ignore(bb) {
        if (!this.active) return bb();
        try {
          return this.stop(), bb()
        } finally {
          this.start(), this.clear()
        }
      }
      start() {
        this.active || (this.observer.observe(this.dom, lV), NV && this.dom.addEventListener("DOMCharacterDataModified", this.onCharData), this.active = !0)
      }
      stop() {
        this.active && (this.active = !1, this.observer.disconnect(), NV && this.dom.removeEventListener("DOMCharacterDataModified", this.onCharData))
      }
      clear() {
        this.processRecords(), this.queue.length = 0, this.selectionChanged = !1
      }
      delayAndroidKey(bb, Lb) {
        var Qb;
        if (!this.delayedAndroidKey) {
          let bb = () => {
            let bb = this.delayedAndroidKey;
            if (bb) {
              this.clearDelayedAndroidKey(), this.view.inputState.lastKeyCode = bb.keyCode, this.view.inputState.lastKeyTime = Date.now(), !this.flush() && bb.force && VL(this.dom, bb.key, bb.keyCode)
            }
          };
          this.flushingAndroidKey = this.view.win.requestAnimationFrame(bb)
        }
        this.delayedAndroidKey && "Enter" != bb || (this.delayedAndroidKey = {
          key: bb,
          keyCode: Lb,
          force: this.lastChange < Date.now() - 50 || !!(null === (Qb = this.delayedAndroidKey) || void 0 === Qb ? void 0 : Qb.force)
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
        for (let bb of this.observer.takeRecords()) this.queue.push(bb);
        return this.queue
      }
      processRecords() {
        let bb = this.pendingRecords();
        bb.length && (this.queue = []);
        let Lb = -1,
          Qb = -1,
          Yb = !1;
        for (let Vb of bb) {
          let bb = this.readMutation(Vb);
          bb && (bb.typeOver && (Yb = !0), -1 == Lb ? ({
            from: Lb,
            to: Qb
          } = bb) : (Lb = Math.min(bb.from, Lb), Qb = Math.max(bb.to, Qb)))
        }
        return {
          from: Lb,
          to: Qb,
          typeOver: Yb
        }
      }
      readChange() {
        let {
          from: bb,
          to: Lb,
          typeOver: Qb
        } = this.processRecords(), Yb = this.selectionChanged && qb(this.dom, this.selectionRange);
        if (bb < 0 && !Yb) return null;
        bb > -1 && (this.lastChange = Date.now()), this.view.inputState.lastFocusTime = 0, this.selectionChanged = !1;
        let Vb = new QY(this.view, bb, Lb, Qb);
        return this.view.docView.domChanged = {
          newSel: Vb.newSel ? Vb.newSel.main : null
        }, Vb
      }
      flush() {
        let bb = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        if (this.delayedFlush >= 0 || this.delayedAndroidKey) return !1;
        bb && this.readSelectionRange();
        let Lb = this.readChange();
        if (!Lb) return this.view.requestMeasure(), !1;
        let Qb = this.view.state,
          Yb = VY(this.view, Lb);
        return this.view.state == Qb && (Lb.domChanged || Lb.newSel && !rY(this.view.state.selection, Lb.newSel.main)) && this.view.update([]), Yb
      }
      readMutation(bb) {
        let Lb = this.view.docView.tile.nearest(bb.target);
        if (!Lb || Lb.isWidget()) return null;
        if (Lb.markDirty("attributes" == bb.type), "childList" == bb.type) {
          let Qb = xV(Lb, bb.previousSibling || bb.target.previousSibling, -1),
            Yb = xV(Lb, bb.nextSibling || bb.target.nextSibling, 1);
          return {
            from: Qb ? Lb.posAfter(Qb) : Lb.posAtStart,
            to: Yb ? Lb.posBefore(Yb) : Lb.posAtEnd,
            typeOver: !1
          }
        }
        return "characterData" == bb.type ? {
          from: Lb.posAtStart,
          to: Lb.posAtEnd,
          typeOver: bb.target.nodeValue == bb.oldValue
        } : null
      }
      setWindow(bb) {
        bb != this.win && (this.removeWindowListeners(this.win), this.win = bb, this.addWindowListeners(this.win))
      }
      addWindowListeners(bb) {
        bb.addEventListener("resize", this.xJ), this.printQuery ? this.printQuery.addEventListener ? this.printQuery.addEventListener("change", this.onPrint) : this.printQuery.addListener(this.onPrint) : bb.addEventListener("beforeprint", this.onPrint), bb.addEventListener("scroll", this.onScroll), bb.document.addEventListener("selectionchange", this.onSelectionChange)
      }
      removeWindowListeners(bb) {
        bb.removeEventListener("scroll", this.onScroll), bb.removeEventListener("resize", this.xJ), this.printQuery ? this.printQuery.removeEventListener ? this.printQuery.removeEventListener("change", this.onPrint) : this.printQuery.removeListener(this.onPrint) : bb.removeEventListener("beforeprint", this.onPrint), bb.document.removeEventListener("selectionchange", this.onSelectionChange)
      }
      update(bb) {
        this.editContext && (this.editContext.update(bb), bb.startState.facet(DL) != bb.state.facet(DL) && (bb.view.contentDOM.editContext = bb.state.facet(DL) ? this.editContext.editContext : null))
      }
      destroy() {
        var bb, Lb, Qb;
        this.stop(), null === (bb = this.intersection) || void 0 === bb || bb.disconnect(), null === (Lb = this.gapIntersection) || void 0 === Lb || Lb.disconnect(), null === (Qb = this.resizeScroll) || void 0 === Qb || Qb.disconnect();
        for (let Yb of this.scrollTargets) Yb.removeEventListener("scroll", this.onScroll);
        this.removeWindowListeners(this.win), clearTimeout(this.parentCheck), clearTimeout(this.resizeTimeout), this.win.cancelAnimationFrame(this.delayedFlush), this.win.cancelAnimationFrame(this.flushingAndroidKey), this.editContext && (this.view.contentDOM.editContext = null, this.editContext.destroy())
      }
    }

    function xV(bb, Lb, Qb) {
      for (; Lb;) {
        let Yb = wQ.get(Lb);
        if (Yb && Yb.parent == bb) return Yb;
        let Vb = Lb.parentNode;
        Lb = Vb != bb.dom ? Vb : Qb > 0 ? Lb.nextSibling : Lb.previousSibling
      }
      return null
    }

    function zV(bb, Lb) {
      let Qb = Lb.startContainer,
        Yb = Lb.startOffset,
        Vb = Lb.endContainer,
        Hb = Lb.endOffset,
        Sb = bb.docView.domAtPos(bb.state.selection.main.anchor, 1);
      return cb(Sb.node, Sb.offset, Vb, Hb) && ([Qb, Yb, Vb, Hb] = [Vb, Hb, Qb, Yb]), {
        anchorNode: Qb,
        anchorOffset: Yb,
        focusNode: Vb,
        focusOffset: Hb
      }
    }
    class PV {
      constructor(bb) {
        this.from = 0, this.to = 0, this.pendingContextChange = null, this.handlers = Object.create(null), this.composing = null, this.resetRange(bb.state);
        let Lb = this.editContext = new window.EditContext({
          text: bb.state.doc.sliceString(this.from, this.to),
          selectionStart: this.toContextPos(Math.max(this.from, Math.min(this.to, bb.state.selection.main.anchor))),
          selectionEnd: this.toContextPos(bb.state.selection.main.head)
        });
        this.handlers.textupdate = Qb => {
          let Vb = bb.state.selection.main,
            {
              anchor: Hb,
              head: Sb
            } = Vb,
            rb = this.toEditorPos(Qb.updateRangeStart),
            fb = this.toEditorPos(Qb.updateRangeEnd);
          bb.inputState.composing >= 0 && !this.composing && (this.composing = {
            contextBase: Qb.updateRangeStart,
            editorBase: rb,
            drifted: !1
          });
          let mb = fb - rb > Qb.text.length;
          rb == this.from && Hb < this.from ? rb = Hb : fb == this.to && Hb > this.to && (fb = Hb);
          let Ab = SY(bb.state.sliceDoc(rb, fb), Qb.text, (mb ? Vb.from : Vb.to) - rb, mb ? "end" : null);
          if (!Ab) {
            let Lb = Yb.l.single(this.toEditorPos(Qb.selectionStart), this.toEditorPos(Qb.selectionEnd));
            return void(rY(Lb, Vb) || bb.dispatch({
              selection: Lb,
              userEvent: "select"
            }))
          }
          let Fb = {
            from: Ab.from + rb,
            to: Ab.toA + rb,
            insert: Yb.N.of(Qb.text.slice(Ab.from, Ab.toB).split("\n"))
          };
          if ((zb.mac || zb.android) && Fb.from == Sb - 1 && /^\. ?$/.test(Qb.text) && "off" == bb.contentDOM.getAttribute("autocorrect") && (Fb = {
              from: rb,
              to: fb,
              insert: Yb.N.of([Qb.text.replace(".", " ")])
            }), this.pendingContextChange = Fb, !bb.state.readOnly) {
            let Lb = this.to - this.from + (Fb.to - Fb.from + Fb.insert.length);
            HY(bb, Fb, Yb.l.single(this.toEditorPos(Qb.selectionStart, Lb), this.toEditorPos(Qb.selectionEnd, Lb)))
          }
          this.pendingContextChange && (this.revertPending(bb.state), this.setSelection(bb.state)), Fb.from < Fb.to && !Fb.insert.length && bb.inputState.composing >= 0 && !/[\\p{Alphabetic}\\p{Number}_]/.test(Lb.text.slice(Math.max(0, Qb.updateRangeStart - 1), Math.min(Lb.text.length, Qb.updateRangeStart + 1))) && this.handlers.compositionend(Qb)
        }, this.handlers.characterboundsupdate = Qb => {
          let Yb = [],
            Vb = null;
          for (let Lb = this.toEditorPos(Qb.rangeStart), Hb = this.toEditorPos(Qb.rangeEnd); Lb < Hb; Lb++) {
            let Qb = bb.coordsForChar(Lb);
            Vb = Qb && new DOMRect(Qb.left, Qb.top, Qb.right - Qb.left, Qb.bottom - Qb.top) || Vb || new DOMRect, Yb.push(Vb)
          }
          Lb.updateCharacterBounds(Qb.rangeStart, Yb)
        }, this.handlers.textformatupdate = Lb => {
          let Qb = [];
          for (let bb of Lb.getTextFormats()) {
            let Lb = bb.underlineStyle,
              Yb = bb.underlineThickness;
            if (!/none/i.test(Lb) && !/none/i.test(Yb)) {
              let Vb = this.toEditorPos(bb.rangeStart),
                Hb = this.toEditorPos(bb.rangeEnd);
              if (Vb < Hb) {
                let bb = `text-decoration: underline ${/^[a-z]/.test(Lb)?Lb+" ":"Dashed"==Lb?"dashed ":"Squiggle"==Lb?"wavy ":""}${/thin/i.test(Yb)?1:2}px`;
                Qb.push(ob.mark({
                  attributes: {
                    style: bb
                  }
                }).range(Vb, Hb))
              }
            }
          }
          bb.dispatch({
            effects: yL.of(ob.set(Qb))
          })
        }, this.handlers.compositionstart = () => {
          bb.inputState.composing < 0 && (bb.inputState.composing = 0, bb.inputState.compositionFirstChange = !0)
        }, this.handlers.compositionend = () => {
          if (bb.inputState.composing = -1, bb.inputState.compositionFirstChange = null, this.composing) {
            let {
              drifted: Lb
            } = this.composing;
            this.composing = null, Lb && this.reset(bb.state)
          }
        };
        for (let Qb in this.handlers) Lb.addEventListener(Qb, this.handlers[Qb]);
        this.measureReq = {
          read: bb => {
            this.editContext.updateControlBounds(bb.contentDOM.getBoundingClientRect());
            let Lb = tb(bb.root);
            Lb && Lb.rangeCount && this.editContext.updateSelectionBounds(Lb.getRangeAt(0).getBoundingClientRect())
          }
        }
      }
      applyEdits(bb) {
        let Lb = 0,
          Qb = !1,
          Yb = this.pendingContextChange;
        return bb.changes.iterChanges(((Vb, Hb, Sb, rb, fb) => {
          if (Qb) return;
          let mb = fb.length - (Hb - Vb);
          if (Yb && Hb >= Yb.to) {
            if (Yb.from == Vb && Yb.to == Hb && Yb.insert.eq(fb)) return Yb = this.pendingContextChange = null, Lb += mb, void(this.to += mb);
            Yb = null, this.revertPending(bb.state)
          }
          if (Vb += Lb, (Hb += Lb) <= this.from) this.from += mb, this.to += mb;
          else if (Vb < this.to) {
            if (Vb < this.from || Hb > this.to || this.to - this.from + fb.length > 3e4) return void(Qb = !0);
            this.editContext.updateText(this.toContextPos(Vb), this.toContextPos(Hb), fb.toString()), this.to += mb
          }
          Lb += mb
        })), Yb && !Qb && this.revertPending(bb.state), !Qb
      }
      update(bb) {
        let Lb = this.pendingContextChange,
          Qb = bb.startState.selection.main;
        this.composing && (this.composing.drifted || !bb.changes.touchesRange(Qb.from, Qb.to) && bb.transactions.some((bb => !bb.isUserEvent("input.type") && bb.changes.touchesRange(this.from, this.to)))) ? (this.composing.drifted = !0, this.composing.editorBase = bb.changes.mapPos(this.composing.editorBase)) : this.applyEdits(bb) && this.rangeIsValid(bb.state) ? (bb.docChanged || bb.selectionSet || Lb) && this.setSelection(bb.state) : (this.pendingContextChange = null, this.reset(bb.state)), (bb.geometryChanged || bb.docChanged || bb.selectionSet) && bb.view.requestMeasure(this.measureReq)
      }
      resetRange(bb) {
        let {
          head: Lb
        } = bb.selection.main;
        this.from = Math.max(0, Lb - 1e4), this.to = Math.min(bb.doc.length, Lb + 1e4)
      }
      reset(bb) {
        this.resetRange(bb), this.editContext.updateText(0, this.editContext.text.length, bb.doc.sliceString(this.from, this.to)), this.setSelection(bb)
      }
      revertPending(bb) {
        let Lb = this.pendingContextChange;
        this.pendingContextChange = null, this.editContext.updateText(this.toContextPos(Lb.from), this.toContextPos(Lb.from + Lb.insert.length), bb.doc.sliceString(Lb.from, Lb.to))
      }
      setSelection(bb) {
        let {
          main: Lb
        } = bb.selection, Qb = this.toContextPos(Math.max(this.from, Math.min(this.to, Lb.anchor))), Yb = this.toContextPos(Lb.head);
        this.editContext.selectionStart == Qb && this.editContext.selectionEnd == Yb || this.editContext.updateSelection(Qb, Yb)
      }
      rangeIsValid(bb) {
        let {
          head: Lb
        } = bb.selection.main;
        return !(this.from > 0 && Lb - this.from < 500 || this.to < bb.doc.length && this.to - Lb < 500 || this.to - this.from > 3e4)
      }
      toEditorPos(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.to - this.from;
        bb = Math.min(bb, Lb);
        let Qb = this.composing;
        return Qb && Qb.drifted ? Qb.editorBase + (bb - Qb.contextBase) : bb + this.from
      }
      toContextPos(bb) {
        let Lb = this.composing;
        return Lb && Lb.drifted ? Lb.contextBase + (bb - Lb.editorBase) : bb - this.from
      }
      destroy() {
        for (let bb in this.handlers) this.editContext.removeEventListener(bb, this.handlers[bb])
      }
    }
    class gV {
      get state() {
        return this.viewState.state
      }
      get viewport() {
        return this.viewState.viewport
      }
      get uYb() {
        return this.viewState.uYb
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
        let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        var Lb;
        this.plugins = [], this.pluginMap = new Map, this.editorAttrs = {}, this.contentAttrs = {}, this.bidiCache = [], this.destroyed = !1, this.updateState = 2, this.measureScheduled = -1, this.measureRequests = [], this.contentDOM = document.createElement("div"), this.scrollDOM = document.createElement("div"), this.scrollDOM.tabIndex = -1, this.scrollDOM.className = "cm-scroller", this.scrollDOM.appendChild(this.contentDOM), this.announceDOM = document.createElement("div"), this.announceDOM.className = "cm-announced", this.announceDOM.setAttribute("aria-live", "polite"), this.dom = document.createElement("div"), this.dom.appendChild(this.announceDOM), this.dom.appendChild(this.scrollDOM), bb.parent && bb.parent.appendChild(this.dom);
        let {
          dispatch: Qb
        } = bb;
        this.dispatchTransactions = bb.dispatchTransactions || Qb && (bb => bb.forEach((bb => Qb(bb, this)))) || (bb => this.update(bb)), this.dispatch = this.dispatch.bind(this), this._root = bb.root || function(bb) {
          for (; bb;) {
            if (bb && (9 == bb.nodeType || 11 == bb.nodeType && bb.host)) return bb;
            bb = bb.assignedSlot || bb.parentNode
          }
          return null
        }(bb.parent) || document, this.viewState = new YV(this, bb.state || Yb.o.create(bb)), bb.scrollTo && bb.scrollTo.is(cL) && (this.viewState.scrollTarget = bb.scrollTo.value.clip(this.viewState.state)), this.plugins = this.state.facet(ZL).map((bb => new vL(bb)));
        for (let Yb of this.plugins) Yb.update(this);
        this.observer = new sV(this), this.inputState = new fY(this), this.inputState.ensureHandlers(this.plugins), this.docView = new OQ(this), this.mountStyles(), this.updateAttrs(), this.updateState = 0, this.requestMeasure(), (null === (Lb = document.fonts) || void 0 === Lb ? void 0 : Lb.ready) && document.fonts.ready.then((() => {
          this.viewState.mustMeasureContent = "refresh", this.requestMeasure()
        }))
      }
      dispatch() {
        for (var bb = arguments.length, Lb = new Array(bb), Qb = 0; Qb < bb; Qb++) Lb[Qb] = arguments[Qb];
        let Vb = 1 == Lb.length && Lb[0] instanceof Yb.O ? Lb : 1 == Lb.length && Array.isArray(Lb[0]) ? Lb[0] : [this.state.update(...Lb)];
        this.dispatchTransactions(Vb, this)
      }
      update(bb) {
        if (0 != this.updateState) throw new Error("Calls to EditorView.update are not allowed while an update is in progress");
        let Lb, Qb = !1,
          Vb = !1,
          Hb = this.state;
        for (let Yb of bb) {
          if (Yb.startState != Hb) throw new RangeError("Trying to update state with a transaction that doesn't start from the previous state.");
          Hb = Yb.state
        }
        if (this.destroyed) return void(this.viewState.state = Hb);
        let Sb = this.hasFocus,
          rb = 0,
          fb = null;
        bb.some((bb => bb.annotation(pY))) ? (this.inputState.notifiedFocused = Sb, rb = 1) : Sb != this.inputState.notifiedFocused && (this.inputState.notifiedFocused = Sb, fb = MY(Hb, Sb), fb || (rb = 1));
        let mb = this.observer.delayedAndroidKey,
          Ab = null;
        if (mb ? (this.observer.clearDelayedAndroidKey(), Ab = this.observer.readChange(), (Ab && !this.state.doc.eq(Hb.doc) || !this.state.selection.eq(Hb.selection)) && (Ab = null)) : this.observer.clear(), Hb.facet(Yb.o.phrases) != this.state.facet(Yb.o.phrases)) return this.setState(Hb);
        Lb = AQ.create(this, Hb, bb), Lb.flags |= rb;
        let Fb = this.viewState.scrollTarget;
        try {
          this.updateState = 2;
          for (let Lb of bb) {
            if (Fb && (Fb = Fb.map(Lb.changes)), Lb.scrollIntoView) {
              let {
                main: bb
              } = Lb.state.selection, {
                x: Qb,
                y: Vb
              } = this.state.facet(gV.cursorScrollMargin);
              Fb = new uL(bb.empty ? bb : Yb.l.cursor(bb.head, bb.head > bb.anchor ? -1 : 1), "nearest", "nearest", Vb, Qb)
            }
            for (let bb of Lb.effects) bb.is(cL) && (Fb = bb.value.clip(this.state))
          }
          this.viewState.update(Lb, Fb), this.bidiCache = KV.update(this.bidiCache, Lb.changes), Lb.empty || (this.updatePlugins(Lb), this.inputState.update(Lb)), Qb = this.docView.update(Lb), this.state.facet(fQ) != this.styleModules && this.mountStyles(), Vb = this.updateAttrs(), this.showAnnouncements(bb), this.docView.updateSelection(Qb, bb.some((bb => bb.isUserEvent("select.pointer"))))
        } finally {
          this.updateState = 0
        }
        if (Lb.startState.facet(FV) != Lb.state.facet(FV) && (this.viewState.mustMeasureContent = !0), (Qb || Vb || Fb || this.viewState.mustEnforceCursorAssoc || this.viewState.mustMeasureContent) && this.requestMeasure(), Qb && this.docViewUpdate(), !Lb.empty)
          for (let Yb of this.state.facet(IL)) try {
            Yb(Lb)
          } catch (wb) {
            WL(this.state, wb, "update listener")
          }(fb || Ab) && Promise.resolve().then((() => {
            fb && this.state == fb.startState && this.dispatch(fb), Ab && !VY(this, Ab) && mb.force && VL(this.contentDOM, mb.key, mb.keyCode)
          }))
      }
      setState(bb) {
        if (0 != this.updateState) throw new Error("Calls to EditorView.setState are not allowed while an update is in progress");
        if (this.destroyed) return void(this.viewState.state = bb);
        this.updateState = 2;
        let Lb = this.hasFocus;
        try {
          for (let bb of this.plugins) bb.destroy(this);
          this.viewState = new YV(this, bb), this.plugins = bb.facet(ZL).map((bb => new vL(bb))), this.pluginMap.clear();
          for (let bb of this.plugins) bb.update(this);
          this.docView.destroy(), this.docView = new OQ(this), this.inputState.ensureHandlers(this.plugins), this.mountStyles(), this.updateAttrs(), this.bidiCache = []
        } finally {
          this.updateState = 0
        }
        Lb && this.focus(), this.requestMeasure()
      }
      updatePlugins(bb) {
        let Lb = bb.startState.facet(ZL),
          Qb = bb.state.facet(ZL);
        if (Lb != Qb) {
          let Yb = [];
          for (let Vb of Qb) {
            let Qb = Lb.indexOf(Vb);
            if (Qb < 0) Yb.push(new vL(Vb));
            else {
              let Lb = this.plugins[Qb];
              Lb.mustUpdate = bb, Yb.push(Lb)
            }
          }
          for (let Lb of this.plugins) Lb.mustUpdate != bb && Lb.destroy(this);
          this.plugins = Yb, this.pluginMap.clear()
        } else
          for (let Yb of this.plugins) Yb.mustUpdate = bb;
        for (let Yb = 0; Yb < this.plugins.length; Yb++) this.plugins[Yb].update(this);
        Lb != Qb && this.inputState.ensureHandlers(this.plugins)
      }
      docViewUpdate() {
        for (let Lb of this.plugins) {
          let Qb = Lb.value;
          if (Qb && Qb.docViewUpdate) try {
            Qb.docViewUpdate(this)
          } catch (bb) {
            WL(this.state, bb, "doc view update listener")
          }
        }
      }
      measure() {
        let bb = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        if (this.destroyed) return;
        if (this.measureScheduled > -1 && this.win.cancelAnimationFrame(this.measureScheduled), this.observer.delayedAndroidKey) return this.measureScheduled = -1, void this.requestMeasure();
        this.measureScheduled = 0, bb && this.observer.forceFlush();
        let Lb = null,
          Qb = this.viewState.scrollParent,
          Yb = this.viewState.getScrollOffset(),
          {
            scrollAnchorPos: Vb,
            scrollAnchorHeight: Hb
          } = this.viewState;
        Math.abs(Yb - this.viewState.scrollOffset) > 1 && (Hb = -1), this.viewState.scrollAnchorHeight = -1;
        try {
          for (let bb = 0;; bb++) {
            if (Hb < 0)
              if (HL(Qb || this.win)) Vb = -1, Hb = this.viewState.heightMap.height;
              else {
                let bb = this.viewState.scrollAnchorAt(Yb);
                Vb = bb.from, Hb = bb.top
              } this.updateState = 1;
            let rb = this.viewState.measure();
            if (!rb && !this.measureRequests.length && null == this.viewState.scrollTarget) break;
            if (bb > 5) {
              console.warn(this.measureRequests.length ? "Measure loop restarted more than 5 times" : "Viewport failed to stabilize");
              break
            }
            let fb = [];
            4 & rb || ([this.measureRequests, fb] = [fb, this.measureRequests]);
            let mb = fb.map((bb => {
                try {
                  return bb.read(this)
                } catch (Lb) {
                  return WL(this.state, Lb), eV
                }
              })),
              Ab = AQ.create(this, this.state, []),
              Fb = !1;
            Ab.flags |= rb, Lb ? Lb.flags |= rb : Lb = Ab, this.updateState = 2, Ab.empty || (this.updatePlugins(Ab), this.inputState.update(Ab), this.updateAttrs(), Fb = this.docView.update(Ab), Fb && this.docViewUpdate());
            for (let bb = 0; bb < fb.length; bb++)
              if (mb[bb] != eV) try {
                let Lb = fb[bb];
                Lb.write && Lb.write(mb[bb], this)
              } catch (Sb) {
                WL(this.state, Sb)
              }
            if (Fb && this.docView.updateSelection(!0), !Ab.viewportChanged && 0 == this.measureRequests.length) {
              if (this.viewState.editorHeight) {
                if (this.viewState.scrollTarget) {
                  this.docView.scrollIntoView(this.viewState.scrollTarget), this.viewState.scrollTarget = null, Hb = -1;
                  continue
                } {
                  let bb = ((Vb < 0 ? this.viewState.heightMap.height : this.viewState.lineBlockAt(Vb).top) - Hb) / this.scaleY;
                  if ((bb > 1 || bb < -1) && (Qb == this.scrollDOM || this.hasFocus || Math.max(this.inputState.lastWheelEvent, this.inputState.lastTouchTime) > Date.now() - 100)) {
                    Yb += bb, Qb ? Qb.scrollTop += bb : this.win.scrollBy(0, bb), Hb = -1;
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
        if (Lb && !Lb.empty)
          for (let rb of this.state.facet(IL)) rb(Lb)
      }
      get themeClasses() {
        return XV + " " + (this.state.facet(wV) ? TV : GV) + " " + this.state.facet(FV)
      }
      updateAttrs() {
        let bb = pV(this, RL, {
            class: "cm-editor" + (this.hasFocus ? " cm-focused " : " ") + this.themeClasses
          }),
          Lb = {
            spellcheck: "false",
            autocorrect: "off",
            autocapitalize: "off",
            writingsuggestions: "false",
            translate: "no",
            contenteditable: this.state.facet(DL) ? "true" : "false",
            class: "cm-content",
            style: `${zb.tabSize}: ${this.state.tabSize}`,
            role: "textbox",
            "aria-multiline": "true"
          };
        this.state.readOnly && (Lb["aria-readonly"] = "true"), pV(this, dL, Lb);
        let Qb = this.observer.ignore((() => {
          let Qb = eb(this.contentDOM, this.contentAttrs, Lb),
            Yb = eb(this.dom, this.editorAttrs, bb);
          return Qb || Yb
        }));
        return this.editorAttrs = bb, this.contentAttrs = Lb, Qb
      }
      showAnnouncements(bb) {
        let Lb = !0;
        for (let Qb of bb)
          for (let bb of Qb.effects)
            if (bb.is(gV.announce)) {
              Lb && (this.announceDOM.textContent = ""), Lb = !1, this.announceDOM.appendChild(document.createElement("div")).textContent = bb.value
            }
      }
      mountStyles() {
        this.styleModules = this.state.facet(fQ);
        let bb = this.state.facet(gV.cspNonce);
        Vb.d.mount(this.root, this.styleModules.concat(aV).reverse(), bb ? {
          nonce: bb
        } : void 0)
      }
      readMeasured() {
        if (2 == this.updateState) throw new Error("Reading the editor layout isn't allowed during an update");
        0 == this.updateState && this.measureScheduled > -1 && this.measure(!1)
      }
      requestMeasure(bb) {
        if (this.measureScheduled < 0 && (this.measureScheduled = this.win.requestAnimationFrame((() => this.measure()))), bb) {
          if (this.measureRequests.indexOf(bb) > -1) return;
          if (null != bb.key)
            for (let Lb = 0; Lb < this.measureRequests.length; Lb++)
              if (this.measureRequests[Lb].key === bb.key) return void(this.measureRequests[Lb] = bb);
          this.measureRequests.push(bb)
        }
      }
      plugin(bb) {
        let Lb = this.pluginMap.get(bb);
        return (void 0 === Lb || Lb && Lb.plugin != bb) && this.pluginMap.set(bb, Lb = this.plugins.find((Lb => Lb.plugin == bb)) || null), Lb && Lb.update(this).value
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
      elementAtHeight(bb) {
        return this.readMeasured(), this.viewState.elementAtHeight(bb)
      }
      lineBlockAtHeight(bb) {
        return this.readMeasured(), this.viewState.lineBlockAtHeight(bb)
      }
      get viewportLineBlocks() {
        return this.viewState.viewportLines
      }
      lineBlockAt(bb) {
        return this.viewState.lineBlockAt(bb)
      }
      get contentHeight() {
        return this.viewState.contentHeight
      }
      moveByChar(bb, Lb, Qb) {
        return DQ(this, bb, cQ(this, bb, Lb, Qb))
      }
      moveByGroup(bb, Lb) {
        return DQ(this, bb, cQ(this, bb, Lb, (Lb => function(bb, Lb, Qb) {
          let Vb = bb.state.charCategorizer(Lb),
            Hb = Vb(Qb);
          return bb => {
            let Lb = Vb(bb);
            return Hb == Yb.h.Space && (Hb = Lb), Hb == Lb
          }
        }(this, bb.head, Lb))))
      }
      visualLineSide(bb, Lb) {
        let Qb = this.bidiSpans(bb),
          Vb = this.textDirectionAt(bb.from),
          Hb = Qb[Lb ? Qb.length - 1 : 0];
        return Yb.l.cursor(Hb.side(Lb, Vb) + bb.from, Hb.forward(!Lb, Vb) ? 1 : -1)
      }
      moveToLineBoundary(bb, Lb) {
        return function(bb, Lb, Qb, Vb) {
          let Hb = uQ(bb, Lb.head, Lb.assoc || -1),
            Sb = Vb && Hb.type == Mb.Text && (bb.lineWrapping || Hb.widgetLineBreaks) ? bb.coordsAtPos(Lb.assoc < 0 && Lb.head > Hb.from ? Lb.head - 1 : Lb.head) : null;
          if (Sb) {
            let Lb = bb.dom.getBoundingClientRect(),
              Vb = bb.textDirectionAt(Hb.from),
              rb = bb.posAtCoords({
                x: Qb == (Vb == mL.LTR) ? Lb.right - 1 : Lb.left + 1,
                y: (Sb.top + Sb.bottom) / 2
              });
            if (null != rb) return Yb.l.cursor(rb, Qb ? -1 : 1)
          }
          return Yb.l.cursor(Qb ? Hb.to : Hb.from, Qb ? -1 : 1)
        }(this, bb, Lb, !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2])
      }
      moveVertically(bb, Lb, Qb) {
        return DQ(this, bb, function(bb, Lb, Qb, Vb) {
          let Hb = Lb.head,
            Sb = Qb ? 1 : -1;
          if (Hb == (Qb ? bb.state.doc.length : 0)) return Yb.l.cursor(Hb, Lb.assoc);
          let rb, fb = Lb.goalColumn,
            mb = bb.contentDOM.getBoundingClientRect(),
            Ab = bb.coordsAtPos(Hb, Lb.assoc || ((Lb.empty ? Qb : Lb.head == Lb.from) ? 1 : -1)),
            Fb = bb.documentTop;
          if (Ab) null == fb && (fb = Ab.left - mb.left), rb = Sb < 0 ? Ab.top : Ab.bottom;
          else {
            let Lb = bb.viewState.lineBlockAt(Hb);
            null == fb && (fb = Math.min(mb.right - mb.left, bb.defaultCharacterWidth * (Hb - Lb.from))), rb = (Sb < 0 ? Lb.top : Lb.bottom) + Fb
          }
          let wb = mb.left + fb,
            Xb = bb.viewState.heightOracle.textHeight >> 1,
            Gb = null !== Vb && void 0 !== Vb ? Vb : Xb;
          for (let Tb = 0;; Tb += Xb) {
            let Lb = rb + (Gb + Tb) * Sb,
              Vb = ZQ(bb, {
                x: wb,
                y: Lb
              }, !1, Sb);
            if (Qb ? Lb > mb.bottom : Lb < mb.top) return Yb.l.cursor(Vb.pos, Vb.assoc);
            let Hb = bb.coordsAtPos(Vb.pos, Vb.assoc),
              Ab = Hb ? (Hb.top + Hb.bottom) / 2 : 0;
            if (!Hb || (Qb ? Ab > rb : Ab < rb)) return Yb.l.cursor(Vb.pos, Vb.assoc, void 0, fb)
          }
        }(this, bb, Lb, Qb))
      }
      domAtPos(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return this.docView.domAtPos(bb, Lb)
      }
      posAtDOM(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.docView.posFromDOM(bb, Lb)
      }
      posAtCoords(bb) {
        let Lb = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this.readMeasured();
        let Qb = ZQ(this, bb, Lb);
        return Qb && Qb.pos
      }
      posAndSideAtCoords(bb) {
        let Lb = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        return this.readMeasured(), ZQ(this, bb, Lb)
      }
      coordsAtPos(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.readMeasured();
        let Qb = this.docView.coordsAt(bb, Lb);
        if (!Qb || Qb.left == Qb.right) return Qb;
        let Yb = this.state.doc.lineAt(bb),
          Vb = this.bidiSpans(Yb);
        return Zb(Qb, Vb[lL.find(Vb, bb - Yb.from, -1, Lb)].dir == mL.LTR == Lb > 0)
      }
      coordsForChar(bb) {
        return this.readMeasured(), this.docView.coordsForChar(bb)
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
      textDirectionAt(bb) {
        return !this.state.facet(tL) || bb < this.viewport.from || bb > this.viewport.to ? this.textDirection : (this.readMeasured(), this.docView.textDirectionAt(bb))
      }
      get lineWrapping() {
        return this.viewState.heightOracle.lineWrapping
      }
      bidiSpans(bb) {
        if (bb.length > JV) return gL(bb.length);
        let Lb, Qb = this.textDirectionAt(bb.from);
        for (let Vb of this.bidiCache)
          if (Vb.from == bb.from && Vb.dir == Qb && (Vb.fresh || NL(Vb.isolates, Lb = HQ(this, bb)))) return Vb.order;
        Lb || (Lb = HQ(this, bb));
        let Yb = PL(bb.text, Qb, Lb);
        return this.bidiCache.push(new KV(bb.from, bb.to, Qb, Lb, !0, Yb)), Yb
      }
      get hasFocus() {
        var bb;
        return (this.dom.ownerDocument.hasFocus() || zb.safari && (null === (bb = this.inputState) || void 0 === bb ? void 0 : bb.lastContextMenu) > Date.now() - 3e4) && this.root.activeElement == this.contentDOM
      }
      focus() {
        this.observer.ignore((() => {
          QL(this.contentDOM), this.docView.updateSelection()
        }))
      }
      setRoot(bb) {
        this._root != bb && (this._root = bb, this.observer.setWindow((9 == bb.nodeType ? bb : bb.ownerDocument).defaultView || window), this.mountStyles())
      }
      destroy() {
        this.root.activeElement == this.contentDOM && this.contentDOM.blur();
        for (let bb of this.plugins) bb.destroy(this);
        this.plugins = [], this.inputState.destroy(), this.docView.destroy(), this.dom.remove(), this.observer.destroy(), this.measureScheduled > -1 && this.win.cancelAnimationFrame(this.measureScheduled), this.destroyed = !0
      }
      static scrollIntoView(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        var Qb, Vb, Hb, Sb;
        return cL.of(new uL("number" == typeof bb ? Yb.l.cursor(bb) : bb, null !== (Qb = Lb.y) && void 0 !== Qb ? Qb : "nearest", null !== (Vb = Lb.x) && void 0 !== Vb ? Vb : "nearest", null !== (Hb = Lb.yMargin) && void 0 !== Hb ? Hb : 5, null !== (Sb = Lb.xMargin) && void 0 !== Sb ? Sb : 5))
      }
      scrollSnapshot() {
        let {
          scrollTop: bb,
          scrollLeft: Lb
        } = this.scrollDOM, Qb = this.viewState.scrollAnchorAt(bb);
        return cL.of(new uL(Yb.l.cursor(Qb.from), "start", "start", Qb.top - bb, Lb, !0))
      }
      setTabFocusMode(bb) {
        null == bb ? this.inputState.tabFocusMode = this.inputState.tabFocusMode < 0 ? 0 : -1 : "boolean" == typeof bb ? this.inputState.tabFocusMode = bb ? 0 : -1 : 0 != this.inputState.tabFocusMode && (this.inputState.tabFocusMode = Date.now() + bb)
      }
      static domEventHandlers(bb) {
        return nL.define((() => ({})), {
          eventHandlers: bb
        })
      }
      static domEventObservers(bb) {
        return nL.define((() => ({})), {
          eventObservers: bb
        })
      }
      static theme(bb, Lb) {
        let Qb = Vb.d.newName(),
          Yb = [FV.of(Qb), fQ.of(iV(`.${Qb}`, bb))];
        return Lb && Lb.dark && Yb.push(wV.of(!0)), Yb
      }
      static baseTheme(bb) {
        return Yb.t.lowest(fQ.of(iV("." + XV, bb, kV)))
      }
      static findFromDOM(bb) {
        var Lb;
        let Qb = bb.querySelector(".cm-content"),
          Yb = Qb && wQ.get(Qb) || wQ.get(bb);
        return (null === (Lb = null === Yb || void 0 === Yb ? void 0 : Yb.root) || void 0 === Lb ? void 0 : Lb.view) || null
      }
    }
    gV.styleModule = fQ, gV.inputHandler = EL, gV.clipboardInputFilter = BL, gV.clipboardOutputFilter = hL, gV.scrollHandler = qL, gV.focusChangeEffect = OL, gV.perLineTextDirection = tL, gV.exceptionSink = jL, gV.updateListener = IL, gV.editable = DL, gV.mouseSelectionStyle = oL, gV.dragMovesSelection = ML, gV.clickAddsSelectionRange = pL, gV.nQ = bQ, gV.blockWrappers = LQ, gV.outerDecorations = QQ, gV.atomicRanges = YQ, gV.bidiIsolatedRanges = VQ, gV.cursorScrollMargin = Yb.r.define({
      combine: bb => {
        let Lb = 5,
          Qb = 5;
        for (let Yb of bb) "number" == typeof Yb ? Lb = Qb = Yb : ({
          x: Lb,
          y: Qb
        } = Yb);
        return {
          x: Lb,
          y: Qb
        }
      }
    }), gV.scrollMargins = SQ, gV.darkTheme = wV, gV.cspNonce = Yb.r.define({
      combine: bb => bb.length ? bb[0] : ""
    }), gV.contentAttributes = dL, gV.editorAttributes = RL, gV.lineWrapping = gV.contentAttributes.of({
      class: "cm-lineWrapping"
    }), gV.announce = Yb.G.define();
    const JV = 4096,
      eV = {};
    class KV {
      constructor(bb, Lb, Qb, Yb, Vb, Hb) {
        this.from = bb, this.to = Lb, this.dir = Qb, this.isolates = Yb, this.fresh = Vb, this.order = Hb
      }
      static update(bb, Lb) {
        if (Lb.empty && !bb.some((bb => bb.fresh))) return bb;
        let Qb = [],
          Yb = bb.length ? bb[bb.length - 1].dir : mL.LTR;
        for (let Vb = Math.max(0, bb.length - 10); Vb < bb.length; Vb++) {
          let Hb = bb[Vb];
          Hb.dir != Yb || Lb.touchesRange(Hb.from, Hb.to) || Qb.push(new KV(Lb.mapPos(Hb.from, 1), Lb.mapPos(Hb.to, -1), Hb.dir, Hb.isolates, !1, Hb.order))
        }
        return Qb
      }
    }

    function pV(bb, Lb, Qb) {
      for (let Yb = bb.state.facet(Lb), Vb = Yb.length - 1; Vb >= 0; Vb--) {
        let Lb = Yb[Vb],
          Hb = "function" == typeof Lb ? Lb(bb) : Lb;
        Hb && Pb(Hb, Qb)
      }
      return Qb
    }
    const MV = zb.mac ? "mac" : zb.windows ? "win" : zb.linux ? "linux" : "key";

    function oV(bb, Lb, Qb) {
      return Lb.altKey && (bb = "Alt-" + bb), Lb.ctrlKey && (bb = "Ctrl-" + bb), Lb.metaKey && (bb = "Meta-" + bb), !1 !== Qb && Lb.shiftKey && (bb = "Shift-" + bb), bb
    }
    const jV = Yb.t.default(gV.domEventHandlers({
        keydown: (bb, Lb) => qV(OV(Lb.state), bb, Lb, "editor")
      })),
      IV = Yb.r.define({
        enables: jV
      }),
      EV = new WeakMap;

    function OV(bb) {
      let Lb = bb.facet(IV),
        Qb = EV.get(Lb);
      return Qb || EV.set(Lb, Qb = function(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : MV,
          Qb = Object.create(null),
          Yb = Object.create(null),
          Vb = (bb, Lb) => {
            let Qb = Yb[bb];
            if (null == Qb) Yb[bb] = Lb;
            else if (Qb != Lb) throw new Error("Key binding " + bb + " is used both as a regular binding and as a multi-stroke prefix")
          },
          Hb = (bb, Yb, Hb, Sb, rb) => {
            var fb, mb;
            let Ab = Qb[bb] || (Qb[bb] = Object.create(null)),
              Fb = Yb.split(/ (?!$)/).map((bb => function(bb, Lb) {
                const Qb = bb.split(/-(?!$)/);
                let Yb, Vb, Hb, Sb, rb = Qb[Qb.length - 1];
                "Space" == rb && (rb = " ");
                for (let fb = 0; fb < Qb.length - 1; ++fb) {
                  const bb = Qb[fb];
                  if (/^(cmd|meta|m)$/i.test(bb)) Sb = !0;
                  else if (/^a(lt)?$/i.test(bb)) Yb = !0;
                  else if (/^(c|ctrl|control)$/i.test(bb)) Vb = !0;
                  else if (/^s(hift)?$/i.test(bb)) Hb = !0;
                  else {
                    if (!/^mod$/i.test(bb)) throw new Error("Unrecognized modifier name: " + bb);
                    "mac" == Lb ? Sb = !0 : Vb = !0
                  }
                }
                return Yb && (rb = "Alt-" + rb), Vb && (rb = "Ctrl-" + rb), Sb && (rb = "Meta-" + rb), Hb && (rb = "Shift-" + rb), rb
              }(bb, Lb)));
            for (let Lb = 1; Lb < Fb.length; Lb++) {
              let Qb = Fb.slice(0, Lb).join(" ");
              Vb(Qb, !0), Ab[Qb] || (Ab[Qb] = {
                preventDefault: !0,
                stopPropagation: !1,
                run: [Lb => {
                  let Yb = hV = {
                    view: Lb,
                    prefix: Qb,
                    scope: bb
                  };
                  return setTimeout((() => {
                    hV == Yb && (hV = null)
                  }), tV), !0
                }]
              })
            }
            let wb = Fb.join(" ");
            Vb(wb, !1);
            let Xb = Ab[wb] || (Ab[wb] = {
              preventDefault: !1,
              stopPropagation: !1,
              run: (null === (mb = null === (fb = Ab._any) || void 0 === fb ? void 0 : fb.run) || void 0 === mb ? void 0 : mb.slice()) || []
            });
            Hb && Xb.run.push(Hb), Sb && (Xb.preventDefault = !0), rb && (Xb.stopPropagation = !0)
          };
        for (let Sb of bb) {
          let bb = Sb.scope ? Sb.scope.split(" ") : ["editor"];
          if (Sb.any)
            for (let Lb of bb) {
              let bb = Qb[Lb] || (Qb[Lb] = Object.create(null));
              bb._any || (bb._any = {
                preventDefault: !1,
                stopPropagation: !1,
                run: []
              });
              let {
                any: Yb
              } = Sb;
              for (let Lb in bb) bb[Lb].run.push((bb => Yb(bb, CV)))
            }
          let Yb = Sb[Lb] || Sb.key;
          if (Yb)
            for (let Lb of bb) Hb(Lb, Yb, Sb.run, Sb.preventDefault, Sb.stopPropagation), Sb.shift && Hb(Lb, "Shift-" + Yb, Sb.shift, Sb.preventDefault, Sb.stopPropagation)
        }
        return Qb
      }(Lb.reduce(((bb, Lb) => bb.concat(Lb)), []))), Qb
    }

    function BV(bb, Lb, Qb) {
      return qV(OV(bb.state), Lb, bb, Qb)
    }
    let hV = null;
    const tV = 4e3;
    let CV = null;

    function qV(bb, Lb, Qb, Vb) {
      CV = Lb;
      let mb = function(bb) {
          var Lb = !(rb && bb.metaKey && bb.shiftKey && !bb.ctrlKey && !bb.altKey || fb && bb.shiftKey && bb.key && 1 == bb.key.length || "Unidentified" == bb.key) && bb.key || (bb.shiftKey ? Sb : Hb)[bb.keyCode] || bb.key || "Unidentified";
          return "Esc" == Lb && (Lb = "Escape"), "Del" == Lb && (Lb = "Delete"), "Left" == Lb && (Lb = "ArrowLeft"), "Up" == Lb && (Lb = "ArrowUp"), "Right" == Lb && (Lb = "ArrowRight"), "Down" == Lb && (Lb = "ArrowDown"), Lb
        }(Lb),
        Ab = (0, Yb.S)(mb, 0),
        Fb = (0, Yb.W)(Ab) == mb.length && " " != mb,
        wb = "",
        Xb = !1,
        Gb = !1,
        Tb = !1;
      hV && hV.view == Qb && hV.scope == Vb && (wb = hV.prefix + " ", XY.indexOf(Lb.keyCode) < 0 && (Gb = !0, hV = null));
      let kb, ib, ab = new Set,
        lb = bb => {
          if (bb) {
            for (let Lb of bb.run)
              if (!ab.has(Lb) && (ab.add(Lb), Lb(Qb))) return bb.stopPropagation && (Tb = !0), !0;
            bb.preventDefault && (bb.stopPropagation && (Tb = !0), Gb = !0)
          }
          return !1
        },
        Nb = bb[Vb];
      return Nb && (lb(Nb[wb + oV(mb, Lb, !Fb)]) ? Xb = !0 : !Fb || !(Lb.altKey || Lb.metaKey || Lb.ctrlKey) || zb.windows && Lb.ctrlKey && Lb.altKey || zb.mac && Lb.altKey && !Lb.ctrlKey && !Lb.metaKey || !(kb = Hb[Lb.keyCode]) || kb == mb ? Fb && Lb.shiftKey && lb(Nb[wb + oV(mb, Lb, !0)]) && (Xb = !0) : (lb(Nb[wb + oV(kb, Lb, !0)]) || Lb.shiftKey && (ib = Sb[Lb.keyCode]) != mb && ib != kb && lb(Nb[wb + oV(ib, Lb, !1)])) && (Xb = !0), !Xb && lb(Nb._any) && (Xb = !0)), Gb && (Xb = !0), Xb && Tb && Lb.stopPropagation(), CV = null, Xb
    }
    class uV {
      constructor(bb, Lb, Qb, Yb, Vb) {
        this.className = bb, this.left = Lb, this.top = Qb, this.width = Yb, this.height = Vb
      }
      draw() {
        let bb = document.createElement("div");
        return bb.className = this.className, this.adjust(bb), bb
      }
      update(bb, Lb) {
        return Lb.className == this.className && (this.adjust(bb), !0)
      }
      adjust(bb) {
        bb.style.left = this.left + "px", bb.style.top = this.top + "px", null != this.width && (bb.style.width = this.width + "px"), bb.style.height = this.height + "px"
      }
      eq(bb) {
        return this.left == bb.left && this.top == bb.top && this.width == bb.width && this.height == bb.height && this.className == bb.className
      }
      static forRange(bb, Lb, Qb) {
        if (Qb.empty) {
          let Yb = bb.coordsAtPos(Qb.head, Qb.assoc || 1);
          if (!Yb) return [];
          let Vb = cV(bb);
          return [new uV(Lb, Yb.left - Vb.left, Yb.top - Vb.top, null, Yb.bottom - Yb.top)]
        }
        return function(bb, Lb, Qb) {
          if (Qb.to <= bb.viewport.from || Qb.from >= bb.viewport.to) return [];
          let Yb = Math.max(Qb.from, bb.viewport.from),
            Vb = Math.min(Qb.to, bb.viewport.to),
            Hb = bb.textDirection == mL.LTR,
            Sb = bb.contentDOM,
            rb = Sb.getBoundingClientRect(),
            fb = cV(bb),
            mb = Sb.querySelector(".cm-line"),
            Ab = mb && window.getComputedStyle(mb),
            Fb = rb.left + (Ab ? parseInt(Ab.paddingLeft) + Math.min(0, parseInt(Ab.textIndent)) : 0),
            wb = rb.right - (Ab ? parseInt(Ab.paddingRight) : 0),
            Xb = uQ(bb, Yb, 1),
            Gb = uQ(bb, Vb, -1),
            Tb = Xb.type == Mb.Text ? Xb : null,
            kb = Gb.type == Mb.Text ? Gb : null;
          Tb && (bb.lineWrapping || Xb.widgetLineBreaks) && (Tb = yV(bb, Yb, 1, Tb));
          kb && (bb.lineWrapping || Gb.widgetLineBreaks) && (kb = yV(bb, Vb, -1, kb));
          if (Tb && kb && Tb.from == kb.from && Tb.to == kb.to) return ab(lb(Qb.from, Qb.to, Tb));
          {
            let Lb = Tb ? lb(Qb.from, null, Tb) : Nb(Xb, !1),
              Yb = kb ? lb(null, Qb.to, kb) : Nb(Gb, !0),
              Vb = [];
            return (Tb || Xb).to < (kb || Gb).from - (Tb && kb ? 1 : 0) || Xb.widgetLineBreaks > 1 && Lb.bottom + bb.defaultLineHeight / 2 < Yb.top ? Vb.push(ib(Fb, Lb.bottom, wb, Yb.top)) : Lb.bottom < Yb.top && bb.elementAtHeight((Lb.bottom + Yb.top) / 2).type == Mb.Text && (Lb.bottom = Yb.top = (Lb.bottom + Yb.top) / 2), ab(Lb).concat(Vb).concat(ab(Yb))
          }

          function ib(bb, Qb, Yb, Vb) {
            return new uV(Lb, bb - fb.left, Qb - fb.top, Math.max(0, Yb - bb), Vb - Qb)
          }

          function ab(bb) {
            let {
              top: Lb,
              bottom: Qb,
              horizontal: Yb
            } = bb, Vb = [];
            for (let Hb = 0; Hb < Yb.length; Hb += 2) Vb.push(ib(Yb[Hb], Lb, Yb[Hb + 1], Qb));
            return Vb
          }

          function lb(Lb, Qb, Yb) {
            let Vb = 1e9,
              Sb = -1e9,
              rb = [];

            function fb(Lb, Qb, fb, mb, Ab) {
              let Xb = bb.coordsAtPos(Lb, Lb == Yb.to ? -2 : 2),
                Gb = bb.coordsAtPos(fb, fb == Yb.from ? 2 : -2);
              Xb && Gb && (Vb = Math.min(Xb.top, Gb.top, Vb), Sb = Math.max(Xb.bottom, Gb.bottom, Sb), Ab == mL.LTR ? rb.push(Hb && Qb ? Fb : Xb.left, Hb && mb ? wb : Gb.right) : rb.push(!Hb && mb ? Fb : Gb.left, !Hb && Qb ? wb : Xb.right))
            }
            let mb = null !== Lb && void 0 !== Lb ? Lb : Yb.from,
              Ab = null !== Qb && void 0 !== Qb ? Qb : Yb.to;
            for (let Hb of bb.uYb)
              if (Hb.to > mb && Hb.from < Ab)
                for (let Yb = Math.max(Hb.from, mb), Vb = Math.min(Hb.to, Ab);;) {
                  let Hb = bb.state.doc.lineAt(Yb);
                  for (let Sb of bb.bidiSpans(Hb)) {
                    let bb = Sb.from + Hb.from,
                      rb = Sb.to + Hb.from;
                    if (bb >= Vb) break;
                    rb > Yb && fb(Math.max(bb, Yb), null == Lb && bb <= mb, Math.min(rb, Vb), null == Qb && rb >= Ab, Sb.dir)
                  }
                  if (Yb = Hb.to + 1, Yb >= Vb) break
                }
            return 0 == rb.length && fb(mb, null == Lb, Ab, null == Qb, bb.textDirection), {
              top: Vb,
              bottom: Sb,
              horizontal: rb
            }
          }

          function Nb(bb, Lb) {
            let Qb = rb.top + (Lb ? bb.top : bb.bottom);
            return {
              top: Qb,
              bottom: Qb,
              horizontal: []
            }
          }
        }(bb, Lb, Qb)
      }
    }

    function cV(bb) {
      let Lb = bb.scrollDOM.getBoundingClientRect();
      return {
        left: (bb.textDirection == mL.LTR ? Lb.left : Lb.right - bb.scrollDOM.clientWidth * bb.scaleX) - bb.scrollDOM.scrollLeft * bb.scaleX,
        top: Lb.top - bb.scrollDOM.scrollTop * bb.scaleY
      }
    }

    function yV(bb, Lb, Qb, Yb) {
      let Vb = bb.coordsAtPos(Lb, 2 * Qb);
      if (!Vb) return Yb;
      let Hb = bb.dom.getBoundingClientRect(),
        Sb = (Vb.top + Vb.bottom) / 2,
        rb = bb.posAtCoords({
          x: Hb.left + 1,
          y: Sb
        }),
        fb = bb.posAtCoords({
          x: Hb.right - 1,
          y: Sb
        });
      return null == rb || null == fb ? Yb : {
        from: Math.max(Yb.from, Math.min(rb, fb)),
        to: Math.min(Yb.to, Math.max(rb, fb))
      }
    }
    class WV {
      constructor(bb, Lb) {
        this.view = bb, this.layer = Lb, this.drawn = [], this.scaleX = 1, this.scaleY = 1, this.measureReq = {
          read: this.measure.bind(this),
          write: this.draw.bind(this)
        }, this.dom = bb.scrollDOM.appendChild(document.createElement("div")), this.dom.classList.add("cm-layer"), Lb.above && this.dom.classList.add("cm-layer-above"), Lb.class && this.dom.classList.add(Lb.class), this.scale(), this.dom.setAttribute("aria-hidden", "true"), this.setOrder(bb.state), bb.requestMeasure(this.measureReq), Lb.mount && Lb.mount(this.dom, bb)
      }
      update(bb) {
        bb.startState.facet(DV) != bb.state.facet(DV) && this.setOrder(bb.state), (this.layer.update(bb, this.dom) || bb.geometryChanged) && (this.scale(), bb.view.requestMeasure(this.measureReq))
      }
      docViewUpdate(bb) {
        !1 !== this.layer.updateOnDocViewUpdate && bb.requestMeasure(this.measureReq)
      }
      setOrder(bb) {
        let Lb = 0,
          Qb = bb.facet(DV);
        for (; Lb < Qb.length && Qb[Lb] != this.layer;) Lb++;
        this.dom.style.zIndex = String((this.layer.above ? 150 : -1) - Lb)
      }
      measure() {
        return this.layer.markers(this.view)
      }
      scale() {
        let {
          scaleX: bb,
          scaleY: Lb
        } = this.view;
        bb == this.scaleX && Lb == this.scaleY || (this.scaleX = bb, this.scaleY = Lb, this.dom.style.transform = `scale(${1/bb}, ${1/Lb})`)
      }
      draw(bb) {
        if (bb.length != this.drawn.length || bb.some(((bb, Lb) => {
            return Qb = bb, Yb = this.drawn[Lb], !(Qb.constructor == Yb.constructor && Qb.eq(Yb));
            var Qb, Yb
          }))) {
          let Lb = this.dom.firstChild,
            Qb = 0;
          for (let Yb of bb) Yb.update && Lb && Yb.constructor && this.drawn[Qb].constructor && Yb.update(Lb, this.drawn[Qb]) ? (Lb = Lb.nextSibling, Qb++) : this.dom.insertBefore(Yb.draw(), Lb);
          for (; Lb;) {
            let bb = Lb.nextSibling;
            Lb.remove(), Lb = bb
          }
          this.drawn = bb, zb.webkit && (this.dom.style.display = this.dom.firstChild ? "" : "none")
        }
      }
      destroy() {
        this.layer.destroy && this.layer.destroy(this.dom, this.view), this.dom.remove()
      }
    }
    const DV = Yb.r.define();

    function UV(bb) {
      return [nL.define((Lb => new WV(Lb, bb))), DV.of(bb)]
    }
    const ZV = Yb.r.define({
      combine: bb => (0, Yb._)(bb, {
        cursorBlinkRate: 1200,
        drawRangeCursor: !0,
        iosSelectionHandles: !0
      }, {
        cursorBlinkRate: (bb, Lb) => Math.min(bb, Lb),
        drawRangeCursor: (bb, Lb) => bb || Lb
      })
    });

    function nV() {
      let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [ZV.of(bb), RV, bH, LH, CL.of(!0)]
    }

    function vV(bb) {
      return bb.startState.facet(ZV) != bb.state.facet(ZV)
    }
    const RV = UV({
      above: !0,
      markers(bb) {
        let {
          state: Lb
        } = bb, Qb = Lb.facet(ZV), Vb = [];
        for (let Hb of Lb.selection.mk) {
          let Sb = Hb == Lb.selection.main;
          if (Hb.empty || Qb.drawRangeCursor && !(Sb && zb.ios && Qb.iosSelectionHandles)) {
            let Lb = Sb ? "cm-cursor cm-cursor-primary" : "cm-cursor cm-cursor-secondary",
              Qb = Hb.empty ? Hb : Yb.l.cursor(Hb.head, Hb.assoc);
            for (let Yb of uV.forRange(bb, Lb, Qb)) Vb.push(Yb)
          }
        }
        return Vb
      },
      update(bb, Lb) {
        bb.transactions.some((bb => bb.selection)) && (Lb.style.animationName = "cm-blink" == Lb.style.animationName ? "cm-blink2" : "cm-blink");
        let Qb = vV(bb);
        return Qb && dV(bb.state, Lb), bb.docChanged || bb.selectionSet || Qb
      },
      mount(bb, Lb) {
        dV(Lb.state, bb)
      },
      class: "cm-cursorLayer"
    });

    function dV(bb, Lb) {
      Lb.style.animationDuration = bb.facet(ZV).cursorBlinkRate + "ms"
    }
    const bH = UV({
        above: !1,
        markers(bb) {
          let Lb = [],
            {
              main: Qb,
              mk: Vb
            } = bb.state.selection;
          for (let Yb of Vb)
            if (!Yb.empty)
              for (let Qb of uV.forRange(bb, "cm-selectionBackground", Yb)) Lb.push(Qb);
          if (zb.ios && !Qb.empty && bb.state.facet(ZV).iosSelectionHandles) {
            for (let Vb of uV.forRange(bb, "cm-selectionHandle cm-selectionHandle-start", Yb.l.cursor(Qb.from, 1))) Lb.push(Vb);
            for (let Vb of uV.forRange(bb, "cm-selectionHandle cm-selectionHandle-end", Yb.l.cursor(Qb.to, 1))) Lb.push(Vb)
          }
          return Lb
        },
        update: (bb, Lb) => bb.docChanged || bb.selectionSet || bb.viewportChanged || vV(bb),
        class: "cm-selectionLayer"
      }),
      LH = Yb.t.highest(gV.theme({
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
      QH = Yb.G.define({
        map: (bb, Lb) => null == bb ? null : Lb.mapPos(bb)
      }),
      YH = Yb.K.define({
        create: () => null,
        update: (bb, Lb) => (null != bb && (bb = Lb.changes.mapPos(bb)), Lb.effects.reduce(((bb, Lb) => Lb.is(QH) ? Lb.value : bb), bb))
      }),
      VH = nL.fromClass(class {
        constructor(bb) {
          this.view = bb, this.cursor = null, this.measureReq = {
            read: this.readPos.bind(this),
            write: this.drawCursor.bind(this)
          }
        }
        update(bb) {
          var Lb;
          let Qb = bb.state.field(YH);
          null == Qb ? null != this.cursor && (null === (Lb = this.cursor) || void 0 === Lb || Lb.remove(), this.cursor = null) : (this.cursor || (this.cursor = this.view.scrollDOM.appendChild(document.createElement("div")), this.cursor.className = "cm-dropCursor"), (bb.startState.field(YH) != Qb || bb.docChanged || bb.geometryChanged) && this.view.requestMeasure(this.measureReq))
        }
        readPos() {
          let {
            view: bb
          } = this, Lb = bb.state.field(YH), Qb = null != Lb && bb.coordsAtPos(Lb);
          if (!Qb) return null;
          let Yb = bb.scrollDOM.getBoundingClientRect();
          return {
            left: Qb.left - Yb.left + bb.scrollDOM.scrollLeft * bb.scaleX,
            top: Qb.top - Yb.top + bb.scrollDOM.scrollTop * bb.scaleY,
            height: Qb.bottom - Qb.top
          }
        }
        drawCursor(bb) {
          if (this.cursor) {
            let {
              scaleX: Lb,
              scaleY: Qb
            } = this.view;
            bb ? (this.cursor.style.left = bb.left / Lb + "px", this.cursor.style.top = bb.top / Qb + "px", this.cursor.style.height = bb.height / Qb + "px") : this.cursor.style.left = "-100000px"
          }
        }
        destroy() {
          this.cursor && this.cursor.remove()
        }
        setDropPos(bb) {
          this.view.state.field(YH) != bb && this.view.dispatch({
            effects: QH.of(bb)
          })
        }
      }, {
        eventObservers: {
          dragover(bb) {
            this.setDropPos(this.view.posAtCoords({
              x: bb.clientX,
              y: bb.clientY
            }))
          },
          dragleave(bb) {
            bb.target != this.view.contentDOM && this.view.contentDOM.contains(bb.relatedTarget) || this.setDropPos(null)
          },
          dragend() {
            this.setDropPos(null)
          },
          drop() {
            this.setDropPos(null)
          }
        }
      });

    function HH() {
      return [YH, VH]
    }

    function SH(bb, Lb, Qb, Yb, Vb) {
      Lb.lastIndex = 0;
      for (let Hb, Sb = bb.iterRange(Qb, Yb), rb = Qb; !Sb.next().done; rb += Sb.value.length)
        if (!Sb.lineBreak)
          for (; Hb = Lb.exec(Sb.value);) Vb(rb + Hb.index, Hb)
    }
    class rH {
      constructor(bb) {
        const {
          regexp: Lb,
          decoration: Qb,
          decorate: Yb,
          boundary: Vb,
          maxLength: Hb = 1e3
        } = bb;
        if (!Lb.global) throw new RangeError("The regular expression given to MatchDecorator should have its 'g' flag set");
        if (this.regexp = Lb, Yb) this.addMatch = (bb, Lb, Qb, Vb) => Yb(Vb, Qb, Qb + bb[0].length, bb, Lb);
        else if ("function" == typeof Qb) this.addMatch = (bb, Lb, Yb, Vb) => {
          let Hb = Qb(bb, Lb, Yb);
          Hb && Vb(Yb, Yb + bb[0].length, Hb)
        };
        else {
          if (!Qb) throw new RangeError("Either 'decorate' or 'decoration' should be provided to MatchDecorator");
          this.addMatch = (bb, Lb, Yb, Vb) => Vb(Yb, Yb + bb[0].length, Qb)
        }
        this.boundary = Vb, this.maxLength = Hb
      }
      createDeco(bb) {
        let Lb = new Yb.u,
          Qb = Lb.add.bind(Lb);
        for (let {
            from: Yb,
            to: Vb
          }
          of
          function(bb, Lb) {
            let Qb = bb.uYb;
            if (1 == Qb.length && Qb[0].from == bb.viewport.from && Qb[0].to == bb.viewport.to) return Qb;
            let Yb = [];
            for (let {
                from: Vb,
                to: Hb
              }
              of Qb) Vb = Math.max(bb.state.doc.lineAt(Vb).from, Vb - Lb), Hb = Math.min(bb.state.doc.lineAt(Hb).to, Hb + Lb), Yb.length && Yb[Yb.length - 1].to >= Vb ? Yb[Yb.length - 1].to = Hb : Yb.push({
              from: Vb,
              to: Hb
            });
            return Yb
          }(bb, this.maxLength)) SH(bb.state.doc, this.regexp, Yb, Vb, ((Lb, Yb) => this.addMatch(Yb, bb, Lb, Qb)));
        return Lb.finish()
      }
      updateDeco(bb, Lb) {
        let Qb = 1e9,
          Yb = -1;
        return bb.docChanged && bb.changes.iterChanges(((Lb, Vb, Hb, Sb) => {
          Sb >= bb.view.viewport.from && Hb <= bb.view.viewport.to && (Qb = Math.min(Hb, Qb), Yb = Math.max(Sb, Yb))
        })), bb.viewportMoved || Yb - Qb > 1e3 ? this.createDeco(bb.view) : Yb > -1 ? this.updateRange(bb.view, Lb.map(bb.changes), Qb, Yb) : Lb
      }
      updateRange(bb, Lb, Qb, Yb) {
        for (let Vb of bb.uYb) {
          let Hb = Math.max(Vb.from, Qb),
            Sb = Math.min(Vb.to, Yb);
          if (Sb >= Hb) {
            let Qb = bb.state.doc.lineAt(Hb),
              Yb = Qb.to < Sb ? bb.state.doc.lineAt(Sb) : Qb,
              rb = Math.max(Vb.from, Qb.from),
              fb = Math.min(Vb.to, Yb.to);
            if (this.boundary) {
              for (; Hb > Qb.from; Hb--)
                if (this.boundary.test(Qb.text[Hb - 1 - Qb.from])) {
                  rb = Hb;
                  break
                } for (; Sb < Yb.to; Sb++)
                if (this.boundary.test(Yb.text[Sb - Yb.from])) {
                  fb = Sb;
                  break
                }
            }
            let mb, Ab = [],
              Fb = (bb, Lb, Qb) => Ab.push(Qb.range(bb, Lb));
            if (Qb == Yb)
              for (this.regexp.lastIndex = rb - Qb.from;
                (mb = this.regexp.exec(Qb.text)) && mb.index < fb - Qb.from;) this.addMatch(mb, bb, mb.index + Qb.from, Fb);
            else SH(bb.state.doc, this.regexp, rb, fb, ((Lb, Qb) => this.addMatch(Qb, bb, Lb, Fb)));
            Lb = Lb.update({
              filterFrom: rb,
              filterTo: fb,
              filter: (bb, Lb) => bb < rb || Lb > fb,
              add: Ab
            })
          }
        }
        return Lb
      }
    }
    const fH = null != /x/.unicode ? "gu" : "g",
      mH = new RegExp("[\0-\b\n-\x1f\x7f-\x9f\xad\u061c\u200b\u200e\u200f\u2028\u2029\u202d\u202e\u2066\u2067\u2069\ufeff\ufff9-\ufffc]", fH),
      AH = {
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
    let FH = null;
    const wH = Yb.r.define({
      combine(bb) {
        let Lb = (0, Yb._)(bb, {
          render: null,
          specialChars: mH,
          addSpecialChars: null
        });
        return (Lb.replaceTabs = ! function() {
          var bb;
          if (null == FH && "undefined" != typeof document && document.body) {
            let Lb = document.body.style;
            FH = null != (null !== (bb = Lb.tabSize) && void 0 !== bb ? bb : Lb.MozTabSize)
          }
          return FH || !1
        }()) && (Lb.specialChars = new RegExp("\t|" + Lb.specialChars.source, fH)), Lb.addSpecialChars && (Lb.specialChars = new RegExp(Lb.specialChars.source + "|" + Lb.addSpecialChars.source, fH)), Lb
      }
    });

    function XH() {
      let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [wH.of(bb), GH || (GH = nL.fromClass(class {
        constructor(bb) {
          this.view = bb, this.nQ = ob.none, this.decorationCache = Object.create(null), this.decorator = this.makeDecorator(bb.state.facet(wH)), this.nQ = this.decorator.createDeco(bb)
        }
        makeDecorator(bb) {
          return new rH({
            regexp: bb.specialChars,
            decoration: (Lb, Qb, Vb) => {
              let {
                doc: Hb
              } = Qb.state, Sb = (0, Yb.S)(Lb[0], 0);
              if (9 == Sb) {
                let bb = Hb.lineAt(Vb),
                  Lb = Qb.state.tabSize,
                  Sb = (0, Yb.cb)(bb.text, Lb, Vb - bb.from);
                return ob.replace({
                  widget: new kH((Lb - Sb % Lb) * this.view.defaultCharacterWidth / this.view.scaleX)
                })
              }
              return this.decorationCache[Sb] || (this.decorationCache[Sb] = ob.replace({
                widget: new TH(bb, Sb)
              }))
            },
            boundary: bb.replaceTabs ? void 0 : /[^]/
          })
        }
        update(bb) {
          let Lb = bb.state.facet(wH);
          bb.startState.facet(wH) != Lb ? (this.decorator = this.makeDecorator(Lb), this.nQ = this.decorator.createDeco(bb.view)) : this.nQ = this.decorator.updateDeco(bb, this.nQ)
        }
      }, {
        nQ: bb => bb.nQ
      }))]
    }
    let GH = null;
    class TH extends pb {
      constructor(bb, Lb) {
        super(), this.options = bb, this.code = Lb
      }
      eq(bb) {
        return bb.code == this.code
      }
      toDOM(bb) {
        let Lb = function(bb) {
            return bb >= 32 ? "\u2022" : 10 == bb ? "\u2424" : String.fromCharCode(9216 + bb)
          }(this.code),
          Qb = bb.state.phrase("Control character") + " " + (AH[this.code] || "0x" + this.code.toString(16)),
          Yb = this.options.render && this.options.render(this.code, Qb, Lb);
        if (Yb) return Yb;
        let Vb = document.createElement("span");
        return Vb.textContent = Lb, Vb.title = Qb, Vb.setAttribute("aria-label", Qb), Vb.className = "cm-specialChar", Vb
      }
      ignoreEvent() {
        return !1
      }
    }
    class kH extends pb {
      constructor(bb) {
        super(), this.width = bb
      }
      eq(bb) {
        return bb.width == this.width
      }
      toDOM() {
        let bb = document.createElement("span");
        return bb.textContent = "\t", bb.className = "cm-tab", bb.style.width = this.width + "px", bb
      }
      ignoreEvent() {
        return !1
      }
    }

    function iH() {
      return lH
    }
    const aH = ob.line({
        class: "cm-activeLine"
      }),
      lH = nL.fromClass(class {
        constructor(bb) {
          this.nQ = this.getDeco(bb)
        }
        update(bb) {
          (bb.docChanged || bb.selectionSet) && (this.nQ = this.getDeco(bb.view))
        }
        getDeco(bb) {
          let Lb = -1,
            Qb = [];
          for (let Yb of bb.state.selection.mk) {
            let Vb = bb.lineBlockAt(Yb.head);
            Vb.from > Lb && (Qb.push(aH.range(Vb.from)), Lb = Vb.from)
          }
          return ob.set(Qb)
        }
      }, {
        nQ: bb => bb.nQ
      });
    class NH extends pb {
      constructor(bb) {
        super(), this.content = bb
      }
      toDOM(bb) {
        let Lb = document.createElement("span");
        return Lb.className = "cm-placeholder", Lb.style.pointerEvents = "none", Lb.appendChild("string" == typeof this.content ? document.createTextNode(this.content) : "function" == typeof this.content ? this.content(bb) : this.content.cloneNode(!0)), Lb.setAttribute("aria-hidden", "true"), Lb
      }
      coordsAt(bb) {
        let Lb = bb.firstChild ? ub(bb.firstChild) : [];
        if (!Lb.length) return null;
        let Qb = window.getComputedStyle(bb.parentNode),
          Yb = Zb(Lb[0], "rtl" != Qb.direction),
          Vb = parseInt(Qb.lineHeight);
        return Yb.bottom - Yb.top > 1.5 * Vb ? {
          left: Yb.left,
          right: Yb.right,
          top: Yb.top,
          bottom: Yb.top + Vb
        } : Yb
      }
      ignoreEvent() {
        return !1
      }
    }

    function sH(bb) {
      let Lb = nL.fromClass(class {
        constructor(Lb) {
          this.view = Lb, this.placeholder = bb ? ob.set([ob.widget({
            widget: new NH(bb),
            side: 1
          }).range(0)]) : ob.none
        }
        get nQ() {
          return this.view.state.doc.length ? ob.none : this.placeholder
        }
      }, {
        nQ: bb => bb.nQ
      });
      return "string" == typeof bb ? [Lb, gV.contentAttributes.of({
        "aria-placeholder": bb
      })] : Lb
    }
    const xH = 2e3;

    function zH(bb, Lb) {
      let Qb = bb.posAtCoords({
          x: Lb.clientX,
          y: Lb.clientY
        }, !1),
        Vb = bb.state.doc.lineAt(Qb),
        Hb = Qb - Vb.from,
        Sb = Hb > xH ? -1 : Hb == Vb.length ? function(bb, Lb) {
          let Qb = bb.coordsAtPos(bb.viewport.from);
          return Qb ? Math.round(Math.abs((Qb.left - Lb) / bb.defaultCharacterWidth)) : -1
        }(bb, Lb.clientX) : (0, Yb.cb)(Vb.text, bb.state.tabSize, Qb - Vb.from);
      return {
        line: Vb.number,
        col: Sb,
        off: Hb
      }
    }

    function PH(bb, Lb) {
      let Qb = zH(bb, Lb),
        Vb = bb.state.selection;
      return Qb ? {
        update(bb) {
          if (bb.docChanged) {
            let Lb = bb.changes.mapPos(bb.startState.doc.line(Qb.line).from),
              Yb = bb.state.doc.lineAt(Lb);
            Qb = {
              line: Yb.number,
              col: Qb.col,
              off: Math.min(Qb.off, Yb.length)
            }, Vb = Vb.map(bb.changes)
          }
        },
        get(Lb, Hb, Sb) {
          let rb = zH(bb, Lb);
          if (!rb) return Vb;
          let fb = function(bb, Lb, Qb) {
            let Vb = Math.min(Lb.line, Qb.line),
              Hb = Math.max(Lb.line, Qb.line),
              Sb = [];
            if (Lb.off > xH || Qb.off > xH || Lb.col < 0 || Qb.col < 0) {
              let rb = Math.min(Lb.off, Qb.off),
                fb = Math.max(Lb.off, Qb.off);
              for (let Lb = Vb; Lb <= Hb; Lb++) {
                let Qb = bb.doc.line(Lb);
                Qb.length <= fb && Sb.push(Yb.l.range(Qb.from + rb, Qb.to + fb))
              }
            } else {
              let rb = Math.min(Lb.col, Qb.col),
                fb = Math.max(Lb.col, Qb.col);
              for (let Lb = Vb; Lb <= Hb; Lb++) {
                let Qb = bb.doc.line(Lb),
                  Vb = (0, Yb.hb)(Qb.text, rb, bb.tabSize, !0);
                if (Vb < 0) Sb.push(Yb.l.cursor(Qb.to));
                else {
                  let Lb = (0, Yb.hb)(Qb.text, fb, bb.tabSize);
                  Sb.push(Yb.l.range(Qb.from + Vb, Qb.from + Lb))
                }
              }
            }
            return Sb
          }(bb.state, Qb, rb);
          return fb.length ? Sb ? Yb.l.create(fb.concat(Vb.mk)) : Yb.l.create(fb) : Vb
        }
      } : null
    }

    function gH(bb) {
      let Lb = (null === bb || void 0 === bb ? void 0 : bb.eventFilter) || (bb => bb.altKey && 0 == bb.button);
      return gV.mouseSelectionStyle.of(((bb, Qb) => Lb(Qb) ? PH(bb, Qb) : null))
    }
    const JH = {
        Alt: [18, bb => !!bb.altKey],
        Control: [17, bb => !!bb.ctrlKey],
        Shift: [16, bb => !!bb.shiftKey],
        Meta: [91, bb => !!bb.metaKey]
      },
      eH = {
        style: "cursor: crosshair"
      };

    function KH() {
      let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        [Lb, Qb] = JH[bb.key || "Alt"],
        Yb = nL.fromClass(class {
          constructor(bb) {
            this.view = bb, this.isDown = !1
          }
          set(bb) {
            this.isDown != bb && (this.isDown = bb, this.view.update([]))
          }
        }, {
          eventObservers: {
            keydown(bb) {
              this.set(bb.keyCode == Lb || Qb(bb))
            },
            keyup(bb) {
              bb.keyCode != Lb && Qb(bb) || this.set(!1)
            },
            mousemove(bb) {
              this.set(Qb(bb))
            }
          }
        });
      return [Yb, gV.contentAttributes.of((bb => {
        var Lb;
        return (null === (Lb = bb.plugin(Yb)) || void 0 === Lb ? void 0 : Lb.isDown) ? eH : null
      }))]
    }
    const pH = "-10000px";
    class MH {
      constructor(bb, Lb, Qb, Yb) {
        this.facet = Lb, this.createTooltipView = Qb, this.removeTooltipView = Yb, this.input = bb.state.facet(Lb), this.tooltips = this.input.filter((bb => bb));
        let Vb = null;
        this.tooltipViews = this.tooltips.map((bb => Vb = Qb(bb, Vb)))
      }
      update(bb, Lb) {
        var Qb;
        let Yb = bb.state.facet(this.facet),
          Vb = Yb.filter((bb => bb));
        if (Yb === this.input) {
          for (let Lb of this.tooltipViews) Lb.update && Lb.update(bb);
          return !1
        }
        let Hb = [],
          Sb = Lb ? [] : null;
        for (let rb = 0; rb < Vb.length; rb++) {
          let Qb = Vb[rb],
            Yb = -1;
          if (Qb) {
            for (let bb = 0; bb < this.tooltips.length; bb++) {
              let Lb = this.tooltips[bb];
              Lb && Lb.create == Qb.create && (Yb = bb)
            }
            if (Yb < 0) Hb[rb] = this.createTooltipView(Qb, rb ? Hb[rb - 1] : null), Sb && (Sb[rb] = !!Qb.above);
            else {
              let Qb = Hb[rb] = this.tooltipViews[Yb];
              Sb && (Sb[rb] = Lb[Yb]), Qb.update && Qb.update(bb)
            }
          }
        }
        for (let rb of this.tooltipViews) Hb.indexOf(rb) < 0 && (this.removeTooltipView(rb), null === (Qb = rb.destroy) || void 0 === Qb || Qb.call(rb));
        return Lb && (Sb.forEach(((bb, Qb) => Lb[Qb] = bb)), Lb.length = Sb.length), this.input = Yb, this.tooltips = Vb, this.tooltipViews = Hb, !0
      }
    }

    function oH(bb) {
      let Lb = bb.dom.ownerDocument.documentElement;
      return {
        top: 0,
        left: 0,
        bottom: Lb.clientHeight,
        right: Lb.clientWidth
      }
    }
    const jH = Yb.r.define({
        combine: bb => {
          var Lb, Qb, Yb;
          return {
            position: zb.ios ? "absolute" : (null === (Lb = bb.find((bb => bb.position))) || void 0 === Lb ? void 0 : Lb.position) || "fixed",
            parent: (null === (Qb = bb.find((bb => bb.parent))) || void 0 === Qb ? void 0 : Qb.parent) || null,
            tooltipSpace: (null === (Yb = bb.find((bb => bb.tooltipSpace))) || void 0 === Yb ? void 0 : Yb.tooltipSpace) || oH
          }
        }
      }),
      IH = new WeakMap,
      EH = nL.fromClass(class {
        constructor(bb) {
          this.view = bb, this.above = [], this.inView = !0, this.madeAbsolute = !1, this.lastTransaction = 0, this.measureTimeout = -1;
          let Lb = bb.state.facet(jH);
          this.position = Lb.position, this.parent = Lb.parent, this.classes = bb.themeClasses, this.createContainer(), this.measureReq = {
            read: this.readMeasure.bind(this),
            write: this.writeMeasure.bind(this),
            key: this
          }, this.resizeObserver = "function" == typeof ResizeObserver ? new ResizeObserver((() => this.measureSoon())) : null, this.manager = new MH(bb, tH, ((bb, Lb) => this.createTooltip(bb, Lb)), (bb => {
            this.resizeObserver && this.resizeObserver.unobserve(bb.dom), bb.dom.remove()
          })), this.above = this.manager.tooltips.map((bb => !!bb.above)), this.intersectionObserver = "function" == typeof IntersectionObserver ? new IntersectionObserver((bb => {
            Date.now() > this.lastTransaction - 50 && bb.length > 0 && bb[bb.length - 1].intersectionRatio < 1 && this.measureSoon()
          }), {
            threshold: [1]
          }) : null, this.observeIntersection(), bb.win.addEventListener("resize", this.measureSoon = this.measureSoon.bind(this)), this.maybeMeasure()
        }
        createContainer() {
          this.parent ? (this.container = document.createElement("div"), this.container.style.position = "relative", this.container.className = this.view.themeClasses, this.parent.appendChild(this.container)) : this.container = this.view.dom
        }
        observeIntersection() {
          if (this.intersectionObserver) {
            this.intersectionObserver.disconnect();
            for (let bb of this.manager.tooltipViews) this.intersectionObserver.observe(bb.dom)
          }
        }
        measureSoon() {
          this.measureTimeout < 0 && (this.measureTimeout = setTimeout((() => {
            this.measureTimeout = -1, this.maybeMeasure()
          }), 50))
        }
        update(bb) {
          bb.transactions.length && (this.lastTransaction = Date.now());
          let Lb = this.manager.update(bb, this.above);
          Lb && this.observeIntersection();
          let Qb = Lb || bb.geometryChanged,
            Yb = bb.state.facet(jH);
          if (Yb.position != this.position && !this.madeAbsolute) {
            this.position = Yb.position;
            for (let bb of this.manager.tooltipViews) bb.dom.style.position = this.position;
            Qb = !0
          }
          if (Yb.parent != this.parent) {
            this.parent && this.container.remove(), this.parent = Yb.parent, this.createContainer();
            for (let bb of this.manager.tooltipViews) this.container.appendChild(bb.dom);
            Qb = !0
          } else this.parent && this.view.themeClasses != this.classes && (this.classes = this.container.className = this.view.themeClasses);
          Qb && this.maybeMeasure()
        }
        createTooltip(bb, Lb) {
          let Qb = bb.create(this.view),
            Yb = Lb ? Lb.dom : null;
          if (Qb.dom.classList.add("cm-tooltip"), bb.arrow && !Qb.dom.querySelector(".cm-tooltip > .cm-tooltip-arrow")) {
            let bb = document.createElement("div");
            bb.className = "cm-tooltip-arrow", Qb.dom.appendChild(bb)
          }
          return Qb.dom.style.position = this.position, Qb.dom.style.top = pH, Qb.dom.style.left = "0px", this.container.insertBefore(Qb.dom, Yb), Qb.mount && Qb.mount(this.view), this.resizeObserver && this.resizeObserver.observe(Qb.dom), Qb
        }
        destroy() {
          var bb, Lb, Qb;
          this.view.win.removeEventListener("resize", this.measureSoon);
          for (let Yb of this.manager.tooltipViews) Yb.dom.remove(), null === (bb = Yb.destroy) || void 0 === bb || bb.call(Yb);
          this.parent && this.container.remove(), null === (Lb = this.resizeObserver) || void 0 === Lb || Lb.disconnect(), null === (Qb = this.intersectionObserver) || void 0 === Qb || Qb.disconnect(), clearTimeout(this.measureTimeout)
        }
        readMeasure() {
          let bb = 1,
            Lb = 1,
            Qb = !1;
          if ("fixed" == this.position && this.manager.tooltipViews.length) {
            let {
              dom: bb
            } = this.manager.tooltipViews[0];
            if (zb.safari) {
              let Lb = bb.getBoundingClientRect();
              Qb = Math.abs(Lb.top + 1e4) > 1 || Math.abs(Lb.left) > 1
            } else Qb = !!bb.offsetParent && bb.offsetParent != this.container.ownerDocument.body
          }
          if (Qb || "absolute" == this.position)
            if (this.parent) {
              let Qb = this.parent.getBoundingClientRect();
              Qb.width && Qb.height && (bb = Qb.width / this.parent.offsetWidth, Lb = Qb.height / this.parent.offsetHeight)
            } else({
              scaleX: bb,
              scaleY: Lb
            } = this.view.viewState);
          let Yb = this.view.scrollDOM.getBoundingClientRect(),
            Vb = rQ(this.view);
          return {
            visible: {
              left: Yb.left + Vb.left,
              top: Yb.top + Vb.top,
              right: Yb.right - Vb.right,
              bottom: Yb.bottom - Vb.bottom
            },
            parent: this.parent ? this.container.getBoundingClientRect() : this.view.dom.getBoundingClientRect(),
            pos: this.manager.tooltips.map(((bb, Lb) => {
              let Qb = this.manager.tooltipViews[Lb];
              return Qb.getCoords ? Qb.getCoords(bb.pos) : this.view.coordsAtPos(bb.pos)
            })),
            size: this.manager.tooltipViews.map((bb => {
              let {
                dom: Lb
              } = bb;
              return Lb.getBoundingClientRect()
            })),
            space: this.view.state.facet(jH).tooltipSpace(this.view),
            scaleX: bb,
            scaleY: Lb,
            makeAbsolute: Qb
          }
        }
        writeMeasure(bb) {
          var Lb;
          if (bb.makeAbsolute) {
            this.madeAbsolute = !0, this.position = "absolute";
            for (let bb of this.manager.tooltipViews) bb.dom.style.position = "absolute"
          }
          let {
            visible: Qb,
            space: Yb,
            scaleX: Vb,
            scaleY: Hb
          } = bb, Sb = [];
          for (let rb = 0; rb < this.manager.tooltips.length; rb++) {
            let fb = this.manager.tooltips[rb],
              mb = this.manager.tooltipViews[rb],
              {
                dom: Ab
              } = mb,
              Fb = bb.pos[rb],
              wb = bb.size[rb];
            if (!Fb || !1 !== fb.clip && (Fb.bottom <= Math.max(Qb.top, Yb.top) || Fb.top >= Math.min(Qb.bottom, Yb.bottom) || Fb.right < Math.max(Qb.left, Yb.left) - .1 || Fb.left > Math.min(Qb.right, Yb.right) + .1)) {
              Ab.style.top = pH;
              continue
            }
            let Xb = fb.arrow ? mb.dom.querySelector(".cm-tooltip-arrow") : null,
              Gb = Xb ? 7 : 0,
              Tb = wb.right - wb.left,
              kb = null !== (Lb = IH.get(mb)) && void 0 !== Lb ? Lb : wb.bottom - wb.top,
              ib = mb.offset || hH,
              ab = this.view.textDirection == mL.LTR,
              lb = wb.width > Yb.right - Yb.left ? ab ? Yb.left : Yb.right - wb.width : ab ? Math.max(Yb.left, Math.min(Fb.left - (Xb ? 14 : 0) + ib.x, Yb.right - Tb)) : Math.min(Math.max(Yb.left, Fb.left - Tb + (Xb ? 14 : 0) - ib.x), Yb.right - Tb),
              Nb = this.above[rb];
            !fb.strictSide && (Nb ? Fb.top - kb - Gb - ib.y < Yb.top : Fb.bottom + kb + Gb + ib.y > Yb.bottom) && Nb == Yb.bottom - Fb.bottom > Fb.top - Yb.top && (Nb = this.above[rb] = !Nb);
            let sb = (Nb ? Fb.top - Yb.top : Yb.bottom - Fb.bottom) - Gb;
            if (sb < kb && !1 !== mb.resize) {
              if (sb < this.view.defaultLineHeight) {
                Ab.style.top = pH;
                continue
              }
              IH.set(mb, kb), Ab.style.height = (kb = sb) / Hb + "px"
            } else Ab.style.height && (Ab.style.height = "");
            let xb = Nb ? Fb.top - kb - Gb - ib.y : Fb.bottom + Gb + ib.y,
              zb = lb + Tb;
            if (!0 !== mb.overlap)
              for (let bb of Sb) bb.left < zb && bb.right > lb && bb.top < xb + kb && bb.bottom > xb && (xb = Nb ? bb.top - kb - 2 - Gb : bb.bottom + Gb + 2);
            if ("absolute" == this.position ? (Ab.style.top = (xb - bb.parent.top) / Hb + "px", OH(Ab, (lb - bb.parent.left) / Vb)) : (Ab.style.top = xb / Hb + "px", OH(Ab, lb / Vb)), Xb) {
              let bb = Fb.left + (ab ? ib.x : -ib.x) - (lb + 14 - 7);
              Xb.style.left = bb / Vb + "px"
            }!0 !== mb.overlap && Sb.push({
              left: lb,
              top: xb,
              right: zb,
              bottom: xb + kb
            }), Ab.classList.toggle("cm-tooltip-above", Nb), Ab.classList.toggle("cm-tooltip-below", !Nb), mb.positioned && mb.positioned(bb.space)
          }
        }
        maybeMeasure() {
          if (this.manager.tooltips.length && (this.view.inView && this.view.requestMeasure(this.measureReq), this.inView != this.view.inView && (this.inView = this.view.inView, !this.inView)))
            for (let bb of this.manager.tooltipViews) bb.dom.style.top = pH
        }
      }, {
        eventObservers: {
          scroll() {
            this.maybeMeasure()
          }
        }
      });

    function OH(bb, Lb) {
      let Qb = parseInt(bb.style.left, 10);
      (isNaN(Qb) || Math.abs(Lb - Qb) > 1) && (bb.style.left = Lb + "px")
    }
    const BH = gV.baseTheme({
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
      hH = {
        x: 0,
        y: 0
      },
      tH = Yb.r.define({
        enables: [EH, BH]
      }),
      CH = Yb.r.define({
        combine: bb => bb.reduce(((bb, Lb) => bb.concat(Lb)), [])
      });
    class qH {
      static create(bb) {
        return new qH(bb)
      }
      constructor(bb) {
        this.view = bb, this.mounted = !1, this.dom = document.createElement("div"), this.dom.classList.add("cm-tooltip-hover"), this.manager = new MH(bb, CH, ((bb, Lb) => this.createHostedView(bb, Lb)), (bb => bb.dom.remove()))
      }
      createHostedView(bb, Lb) {
        let Qb = bb.create(this.view);
        return Qb.dom.classList.add("cm-tooltip-section"), this.dom.insertBefore(Qb.dom, Lb ? Lb.dom.nextSibling : this.dom.firstChild), this.mounted && Qb.mount && Qb.mount(this.view), Qb
      }
      mount(bb) {
        for (let Lb of this.manager.tooltipViews) Lb.mount && Lb.mount(bb);
        this.mounted = !0
      }
      positioned(bb) {
        for (let Lb of this.manager.tooltipViews) Lb.positioned && Lb.positioned(bb)
      }
      update(bb) {
        this.manager.update(bb)
      }
      destroy() {
        var bb;
        for (let Lb of this.manager.tooltipViews) null === (bb = Lb.destroy) || void 0 === bb || bb.call(Lb)
      }
      passProp(bb) {
        let Lb;
        for (let Qb of this.manager.tooltipViews) {
          let Yb = Qb[bb];
          if (void 0 !== Yb)
            if (void 0 === Lb) Lb = Yb;
            else if (Lb !== Yb) return
        }
        return Lb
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
    const uH = tH.compute([CH], (bb => {
      let Lb = bb.facet(CH);
      return 0 === Lb.length ? null : {
        pos: Math.min(...Lb.map((bb => bb.pos))),
        end: Math.max(...Lb.map((bb => {
          var Lb;
          return null !== (Lb = bb.end) && void 0 !== Lb ? Lb : bb.pos
        }))),
        create: qH.create,
        above: Lb[0].above,
        arrow: Lb.some((bb => bb.arrow))
      }
    }));
    class cH {
      constructor(bb, Lb, Qb, Yb, Vb) {
        this.view = bb, this.source = Lb, this.field = Qb, this.setHover = Yb, this.hoverTime = Vb, this.hoverTimeout = -1, this.restartTimeout = -1, this.pending = null, this.lastMove = {
          x: 0,
          y: 0,
          target: bb.dom,
          time: 0
        }, this.checkHover = this.checkHover.bind(this), bb.dom.addEventListener("mouseleave", this.mouseleave = this.mouseleave.bind(this)), bb.dom.addEventListener("mousemove", this.mousemove = this.mousemove.bind(this))
      }
      update() {
        this.pending && (this.pending = null, clearTimeout(this.restartTimeout), this.restartTimeout = setTimeout((() => this.startHover()), 20))
      }
      get active() {
        return this.view.state.field(this.field)
      }
      checkHover() {
        if (this.hoverTimeout = -1, this.active.length) return;
        let bb = Date.now() - this.lastMove.time;
        bb < this.hoverTime ? this.hoverTimeout = setTimeout(this.checkHover, this.hoverTime - bb) : this.startHover()
      }
      startHover() {
        clearTimeout(this.restartTimeout);
        let {
          view: bb,
          lastMove: Lb
        } = this, Qb = bb.docView.tile.nearest(Lb.target);
        if (!Qb) return;
        let Yb, Vb = 1;
        if (Qb.isWidget()) Yb = Qb.posAtStart;
        else {
          if (Yb = bb.posAtCoords(Lb), null == Yb) return;
          let Qb = bb.coordsAtPos(Yb);
          if (!Qb || Lb.y < Qb.top || Lb.y > Qb.bottom || Lb.x < Qb.left - bb.defaultCharacterWidth || Lb.x > Qb.right + bb.defaultCharacterWidth) return;
          let Hb = bb.bidiSpans(bb.state.doc.lineAt(Yb)).find((bb => bb.from <= Yb && bb.to >= Yb)),
            Sb = Hb && Hb.dir == mL.RTL ? -1 : 1;
          Vb = Lb.x < Qb.left ? -Sb : Sb
        }
        let Hb = this.source(bb, Yb, Vb);
        if (null === Hb || void 0 === Hb ? void 0 : Hb.then) {
          let Lb = this.pending = {
            pos: Yb
          };
          Hb.then((Qb => {
            this.pending == Lb && (this.pending = null, !Qb || Array.isArray(Qb) && !Qb.length || bb.dispatch({
              effects: this.setHover.of(Array.isArray(Qb) ? Qb : [Qb])
            }))
          }), (Lb => WL(bb.state, Lb, "hover tooltip")))
        } else !Hb || Array.isArray(Hb) && !Hb.length || bb.dispatch({
          effects: this.setHover.of(Array.isArray(Hb) ? Hb : [Hb])
        })
      }
      get tooltip() {
        let bb = this.view.plugin(EH),
          Lb = bb ? bb.manager.tooltips.findIndex((bb => bb.create == qH.create)) : -1;
        return Lb > -1 ? bb.manager.tooltipViews[Lb] : null
      }
      mousemove(bb) {
        var Lb, Qb;
        this.lastMove = {
          x: bb.clientX,
          y: bb.clientY,
          target: bb.target,
          time: Date.now()
        }, this.hoverTimeout < 0 && (this.hoverTimeout = setTimeout(this.checkHover, this.hoverTime));
        let {
          active: Yb,
          tooltip: Vb
        } = this;
        if (Yb.length && Vb && ! function(bb, Lb) {
            let Qb, {
              left: Yb,
              right: Vb,
              top: Hb,
              bottom: Sb
            } = bb.getBoundingClientRect();
            if (Qb = bb.querySelector(".cm-tooltip-arrow")) {
              let bb = Qb.getBoundingClientRect();
              Hb = Math.min(bb.top, Hb), Sb = Math.max(bb.bottom, Sb)
            }
            return Lb.clientX >= Yb - yH && Lb.clientX <= Vb + yH && Lb.clientY >= Hb - yH && Lb.clientY <= Sb + yH
          }(Vb.dom, bb) || this.pending) {
          let {
            pos: Vb
          } = Yb[0] || this.pending, Hb = null !== (Qb = null === (Lb = Yb[0]) || void 0 === Lb ? void 0 : Lb.end) && void 0 !== Qb ? Qb : Vb;
          (Vb == Hb ? this.view.posAtCoords(this.lastMove) == Vb : function(bb, Lb, Qb, Yb, Vb) {
            let Hb = bb.scrollDOM.getBoundingClientRect(),
              Sb = bb.documentTop + bb.documentPadding.top + bb.contentHeight;
            if (Hb.left > Yb || Hb.right < Yb || Hb.top > Vb || Math.min(Hb.bottom, Sb) < Vb) return !1;
            let rb = bb.posAtCoords({
              x: Yb,
              y: Vb
            }, !1);
            return rb >= Lb && rb <= Qb
          }(this.view, Vb, Hb, bb.clientX, bb.clientY)) || (this.view.dispatch({
            effects: this.setHover.of([])
          }), this.pending = null)
        }
      }
      mouseleave(bb) {
        clearTimeout(this.hoverTimeout), this.hoverTimeout = -1;
        let {
          active: Lb
        } = this;
        if (Lb.length) {
          let {
            tooltip: Lb
          } = this;
          Lb && Lb.dom.contains(bb.relatedTarget) ? this.watchTooltipLeave(Lb.dom) : this.view.dispatch({
            effects: this.setHover.of([])
          })
        }
      }
      watchTooltipLeave(bb) {
        let Lb = Qb => {
          bb.removeEventListener("mouseleave", Lb), this.active.length && !this.view.dom.contains(Qb.relatedTarget) && this.view.dispatch({
            effects: this.setHover.of([])
          })
        };
        bb.addEventListener("mouseleave", Lb)
      }
      destroy() {
        clearTimeout(this.hoverTimeout), clearTimeout(this.restartTimeout), this.view.dom.removeEventListener("mouseleave", this.mouseleave), this.view.dom.removeEventListener("mousemove", this.mousemove)
      }
    }
    const yH = 4;

    function WH(bb) {
      let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        Qb = Yb.G.define(),
        Vb = Yb.K.define({
          create: () => [],
          update(bb, Vb) {
            if (bb.length && (Lb.hideOnChange && (Vb.docChanged || Vb.selection) ? bb = [] : Lb.hideOn && (bb = bb.filter((bb => !Lb.hideOn(Vb, bb)))), Vb.docChanged)) {
              let Lb = [];
              for (let Qb of bb) {
                let bb = Vb.changes.mapPos(Qb.pos, -1, Yb.s.TrackDel);
                if (null != bb) {
                  let Yb = Object.assign(Object.create(null), Qb);
                  Yb.pos = bb, null != Yb.end && (Yb.end = Vb.changes.mapPos(Yb.end)), Lb.push(Yb)
                }
              }
              bb = Lb
            }
            for (let Lb of Vb.effects) Lb.is(Qb) && (bb = Lb.value), Lb.is(UH) && (bb = []);
            return bb
          },
          provide: bb => CH.from(bb)
        });
      return {
        active: Vb,
        extension: [Vb, nL.define((Yb => new cH(Yb, bb, Vb, Qb, Lb.hoverTime || 300))), uH]
      }
    }

    function DH(bb, Lb) {
      let Qb = bb.plugin(EH);
      if (!Qb) return null;
      let Yb = Qb.manager.tooltips.indexOf(Lb);
      return Yb < 0 ? null : Qb.manager.tooltipViews[Yb]
    }
    const UH = Yb.G.define();
    const ZH = Yb.r.define({
      combine(bb) {
        let Lb, Qb;
        for (let Yb of bb) Lb = Lb || Yb.topContainer, Qb = Qb || Yb.bottomContainer;
        return {
          topContainer: Lb,
          bottomContainer: Qb
        }
      }
    });

    function nH(bb, Lb) {
      let Qb = bb.plugin(vH),
        Yb = Qb ? Qb.specs.indexOf(Lb) : -1;
      return Yb > -1 ? Qb.panels[Yb] : null
    }
    const vH = nL.fromClass(class {
      constructor(bb) {
        this.input = bb.state.facet(bS), this.specs = this.input.filter((bb => bb)), this.panels = this.specs.map((Lb => Lb(bb)));
        let Lb = bb.state.facet(ZH);
        this.top = new RH(bb, !0, Lb.topContainer), this.bottom = new RH(bb, !1, Lb.bottomContainer), this.top.sync(this.panels.filter((bb => bb.top))), this.bottom.sync(this.panels.filter((bb => !bb.top)));
        for (let Qb of this.panels) Qb.dom.classList.add("cm-panel"), Qb.mount && Qb.mount()
      }
      update(bb) {
        let Lb = bb.state.facet(ZH);
        this.top.container != Lb.topContainer && (this.top.sync([]), this.top = new RH(bb.view, !0, Lb.topContainer)), this.bottom.container != Lb.bottomContainer && (this.bottom.sync([]), this.bottom = new RH(bb.view, !1, Lb.bottomContainer)), this.top.syncClasses(), this.bottom.syncClasses();
        let Qb = bb.state.facet(bS);
        if (Qb != this.input) {
          let Lb = Qb.filter((bb => bb)),
            Yb = [],
            Vb = [],
            Hb = [],
            Sb = [];
          for (let Qb of Lb) {
            let Lb, rb = this.specs.indexOf(Qb);
            rb < 0 ? (Lb = Qb(bb.view), Sb.push(Lb)) : (Lb = this.panels[rb], Lb.update && Lb.update(bb)), Yb.push(Lb), (Lb.top ? Vb : Hb).push(Lb)
          }
          this.specs = Lb, this.panels = Yb, this.top.sync(Vb), this.bottom.sync(Hb);
          for (let bb of Sb) bb.dom.classList.add("cm-panel"), bb.mount && bb.mount()
        } else
          for (let Yb of this.panels) Yb.update && Yb.update(bb)
      }
      destroy() {
        this.top.sync([]), this.bottom.sync([])
      }
    }, {
      provide: bb => gV.scrollMargins.of((Lb => {
        let Qb = Lb.plugin(bb);
        return Qb && {
          top: Qb.top.scrollMargin(),
          bottom: Qb.bottom.scrollMargin()
        }
      }))
    });
    class RH {
      constructor(bb, Lb, Qb) {
        this.view = bb, this.top = Lb, this.container = Qb, this.dom = void 0, this.classes = "", this.panels = [], this.syncClasses()
      }
      sync(bb) {
        for (let Lb of this.panels) Lb.destroy && bb.indexOf(Lb) < 0 && Lb.destroy();
        this.panels = bb, this.syncDOM()
      }
      syncDOM() {
        if (0 == this.panels.length) return void(this.dom && (this.dom.remove(), this.dom = void 0));
        if (!this.dom) {
          this.dom = document.createElement("div"), this.dom.className = this.top ? "cm-panels cm-panels-top" : "cm-panels cm-panels-bottom", this.dom.style[this.top ? "top" : "bottom"] = "0";
          let bb = this.container || this.view.dom;
          bb.insertBefore(this.dom, this.top ? bb.firstChild : null)
        }
        let bb = this.dom.firstChild;
        for (let Lb of this.panels)
          if (Lb.dom.parentNode == this.dom) {
            for (; bb != Lb.dom;) bb = dH(bb);
            bb = bb.nextSibling
          } else this.dom.insertBefore(Lb.dom, bb);
        for (; bb;) bb = dH(bb)
      }
      scrollMargin() {
        return !this.dom || this.container ? 0 : Math.max(0, this.top ? this.dom.getBoundingClientRect().bottom - Math.max(0, this.view.scrollDOM.getBoundingClientRect().top) : Math.min(innerHeight, this.view.scrollDOM.getBoundingClientRect().bottom) - this.dom.getBoundingClientRect().top)
      }
      syncClasses() {
        if (this.container && this.classes != this.view.themeClasses) {
          for (let bb of this.classes.split(" ")) bb && this.container.classList.remove(bb);
          for (let bb of (this.classes = this.view.themeClasses).split(" ")) bb && this.container.classList.add(bb)
        }
      }
    }

    function dH(bb) {
      let Lb = bb.nextSibling;
      return bb.remove(), Lb
    }
    const bS = Yb.r.define({
      enables: vH
    });

    function LS(bb, Lb) {
      let Qb, Vb = new Promise((bb => Qb = bb)),
        Hb = bb => function(bb, Lb, Qb) {
          let Yb = Lb.content ? Lb.content(bb, (() => Sb(null))) : null;
          if (!Yb) {
            if (Yb = (0, Fb.c)("form"), Lb.input) {
              let bb = (0, Fb.c)("input", Lb.input);
              /^(text|password|number|email|tel|url)$/.test(bb.type) && bb.classList.add("cm-textfield"), bb.name || (bb.name = "input"), Yb.appendChild((0, Fb.c)("label", (Lb.label || "") + ": ", bb))
            } else Yb.appendChild(document.createTextNode(Lb.label || ""));
            Yb.appendChild(document.createTextNode(" ")), Yb.appendChild((0, Fb.c)("button", {
              class: "cm-button",
              type: "submit"
            }, Lb.submitLabel || "OK"))
          }
          let Vb = "FORM" == Yb.nodeName ? [Yb] : Yb.querySelectorAll("form");
          for (let rb = 0; rb < Vb.length; rb++) {
            let bb = Vb[rb];
            bb.addEventListener("keydown", (Lb => {
              27 == Lb.keyCode ? (Lb.preventDefault(), Sb(null)) : 13 == Lb.keyCode && (Lb.preventDefault(), Sb(bb))
            })), bb.addEventListener("submit", (Lb => {
              Lb.preventDefault(), Sb(bb)
            }))
          }
          let Hb = (0, Fb.c)("div", Yb, (0, Fb.c)("button", {
            onclick: () => Sb(null),
            "aria-label": bb.state.phrase("close"),
            class: "cm-dialog-close",
            type: "button"
          }, ["\xd7"]));
          Lb.class && (Hb.className = Lb.class);

          function Sb(Lb) {
            Hb.contains(Hb.ownerDocument.activeElement) && bb.focus(), Qb(Lb)
          }
          return Hb.classList.add("cm-dialog"), {
            dom: Hb,
            top: Lb.top,
            mount: () => {
              if (Lb.focus) {
                let bb;
                bb = "string" == typeof Lb.focus ? Yb.querySelector(Lb.focus) : Yb.querySelector("input") || Yb.querySelector("button"), bb && "select" in bb ? bb.select() : bb && "focus" in bb && bb.focus()
              }
            }
          }
        }(bb, Lb, Qb);
      bb.state.field(QS, !1) ? bb.dispatch({
        effects: YS.of(Hb)
      }) : bb.dispatch({
        effects: Yb.G.appendConfig.of(QS.init((() => [Hb])))
      });
      let Sb = VS.of(Hb);
      return {
        close: Sb,
        result: Vb.then((Lb => ((bb.win.queueMicrotask || (Lb => bb.win.setTimeout(Lb, 10)))((() => {
          bb.state.field(QS).indexOf(Hb) > -1 && bb.dispatch({
            effects: Sb
          })
        })), Lb)))
      }
    }
    const QS = Yb.K.define({
        create: () => [],
        update(bb, Lb) {
          for (let Qb of Lb.effects) Qb.is(YS) ? bb = [Qb.value].concat(bb) : Qb.is(VS) && (bb = bb.filter((bb => bb != Qb.value)));
          return bb
        },
        provide: bb => bS.computeN([bb], (Lb => Lb.field(bb)))
      }),
      YS = Yb.G.define(),
      VS = Yb.G.define();
    class HS extends Yb.C {
      compare(bb) {
        return this == bb || this.constructor == bb.constructor && this.eq(bb)
      }
      eq(bb) {
        return !1
      }
      destroy(bb) {}
    }
    HS.prototype.elementClass = "", HS.prototype.toDOM = void 0, HS.prototype.mapMode = Yb.s.TrackBefore, HS.prototype.startSide = HS.prototype.endSide = -1, HS.prototype.point = !0;
    const SS = Yb.r.define(),
      rS = Yb.r.define(),
      fS = {
        class: "",
        renderEmptyElements: !1,
        elementStyle: "",
        markers: () => Yb.y.empty,
        lineMarker: () => null,
        widgetMarker: () => null,
        lineMarkerChange: null,
        initialSpacer: null,
        updateSpacer: null,
        domEventHandlers: {},
        side: "before"
      },
      mS = Yb.r.define();

    function AS(bb) {
      return [wS(), mS.of({
        ...fS,
        ...bb
      })]
    }
    const FS = Yb.r.define({
      combine: bb => bb.some((bb => bb))
    });

    function wS(bb) {
      let Lb = [XS];
      return bb && !1 === bb.fixed && Lb.push(FS.of(!0)), Lb
    }
    const XS = nL.fromClass(class {
      constructor(bb) {
        this.view = bb, this.domAfter = null, this.prevViewport = bb.viewport, this.dom = document.createElement("div"), this.dom.className = "cm-gutters cm-gutters-before", this.dom.setAttribute("aria-hidden", "true"), this.dom.style.minHeight = this.view.contentHeight / this.view.scaleY + "px", this.gutters = bb.state.facet(mS).map((Lb => new iS(bb, Lb))), this.fixed = !bb.state.facet(FS);
        for (let Lb of this.gutters) "after" == Lb.config.side ? this.getDOMAfter().appendChild(Lb.dom) : this.dom.appendChild(Lb.dom);
        this.fixed && (this.dom.style.position = "sticky"), this.syncGutters(!1), bb.scrollDOM.insertBefore(this.dom, bb.contentDOM)
      }
      getDOMAfter() {
        return this.domAfter || (this.domAfter = document.createElement("div"), this.domAfter.className = "cm-gutters cm-gutters-after", this.domAfter.setAttribute("aria-hidden", "true"), this.domAfter.style.minHeight = this.view.contentHeight / this.view.scaleY + "px", this.domAfter.style.position = this.fixed ? "sticky" : "", this.view.scrollDOM.appendChild(this.domAfter)), this.domAfter
      }
      update(bb) {
        if (this.updateGutters(bb)) {
          let Lb = this.prevViewport,
            Qb = bb.view.viewport,
            Yb = Math.min(Lb.to, Qb.to) - Math.max(Lb.from, Qb.from);
          this.syncGutters(Yb < .8 * (Qb.to - Qb.from))
        }
        if (bb.geometryChanged) {
          let bb = this.view.contentHeight / this.view.scaleY + "px";
          this.dom.style.minHeight = bb, this.domAfter && (this.domAfter.style.minHeight = bb)
        }
        this.view.state.facet(FS) != !this.fixed && (this.fixed = !this.fixed, this.dom.style.position = this.fixed ? "sticky" : "", this.domAfter && (this.domAfter.style.position = this.fixed ? "sticky" : "")), this.prevViewport = bb.view.viewport
      }
      syncGutters(bb) {
        let Lb = this.dom.nextSibling;
        bb && (this.dom.remove(), this.domAfter && this.domAfter.remove());
        let Qb = Yb.y.iter(this.view.state.facet(SS), this.view.viewport.from),
          Vb = [],
          Hb = this.gutters.map((bb => new kS(bb, this.view.viewport, -this.view.documentPadding.top)));
        for (let Yb of this.view.viewportLineBlocks)
          if (Vb.length && (Vb = []), Array.isArray(Yb.type)) {
            let bb = !0;
            for (let Lb of Yb.type)
              if (Lb.type == Mb.Text && bb) {
                TS(Qb, Vb, Lb.from);
                for (let bb of Hb) bb.line(this.view, Lb, Vb);
                bb = !1
              } else if (Lb.widget)
              for (let bb of Hb) bb.widget(this.view, Lb)
          } else if (Yb.type == Mb.Text) {
          TS(Qb, Vb, Yb.from);
          for (let bb of Hb) bb.line(this.view, Yb, Vb)
        } else if (Yb.widget)
          for (let bb of Hb) bb.widget(this.view, Yb);
        for (let Yb of Hb) Yb.finish();
        bb && (this.view.scrollDOM.insertBefore(this.dom, Lb), this.domAfter && this.view.scrollDOM.appendChild(this.domAfter))
      }
      updateGutters(bb) {
        let Lb = bb.startState.facet(mS),
          Qb = bb.state.facet(mS),
          Vb = bb.docChanged || bb.heightChanged || bb.viewportChanged || !Yb.y.eq(bb.startState.facet(SS), bb.state.facet(SS), bb.view.viewport.from, bb.view.viewport.to);
        if (Lb == Qb)
          for (let Yb of this.gutters) Yb.update(bb) && (Vb = !0);
        else {
          Vb = !0;
          let Yb = [];
          for (let Vb of Qb) {
            let Qb = Lb.indexOf(Vb);
            Qb < 0 ? Yb.push(new iS(this.view, Vb)) : (this.gutters[Qb].update(bb), Yb.push(this.gutters[Qb]))
          }
          for (let bb of this.gutters) bb.dom.remove(), Yb.indexOf(bb) < 0 && bb.destroy();
          for (let bb of Yb) "after" == bb.config.side ? this.getDOMAfter().appendChild(bb.dom) : this.dom.appendChild(bb.dom);
          this.gutters = Yb
        }
        return Vb
      }
      destroy() {
        for (let bb of this.gutters) bb.destroy();
        this.dom.remove(), this.domAfter && this.domAfter.remove()
      }
    }, {
      provide: bb => gV.scrollMargins.of((Lb => {
        let Qb = Lb.plugin(bb);
        if (!Qb || 0 == Qb.gutters.length || !Qb.fixed) return null;
        let Yb = Qb.dom.offsetWidth * Lb.scaleX,
          Vb = Qb.domAfter ? Qb.domAfter.offsetWidth * Lb.scaleX : 0;
        return Lb.textDirection == mL.LTR ? {
          left: Yb,
          right: Vb
        } : {
          right: Yb,
          left: Vb
        }
      }))
    });

    function GS(bb) {
      return Array.isArray(bb) ? bb : [bb]
    }

    function TS(bb, Lb, Qb) {
      for (; bb.value && bb.from <= Qb;) bb.from == Qb && Lb.push(bb.value), bb.next()
    }
    class kS {
      constructor(bb, Lb, Qb) {
        this.gutter = bb, this.height = Qb, this.i = 0, this.cursor = Yb.y.iter(bb.markers, Lb.from)
      }
      addElement(bb, Lb, Qb) {
        let {
          gutter: Yb
        } = this, Vb = (Lb.top - this.height) / bb.scaleY, Hb = Lb.height / bb.scaleY;
        if (this.i == Yb.elements.length) {
          let Lb = new aS(bb, Hb, Vb, Qb);
          Yb.elements.push(Lb), Yb.dom.appendChild(Lb.dom)
        } else Yb.elements[this.i].update(bb, Hb, Vb, Qb);
        this.height = Lb.bottom, this.i++
      }
      line(bb, Lb, Qb) {
        let Yb = [];
        TS(this.cursor, Yb, Lb.from), Qb.length && (Yb = Yb.concat(Qb));
        let Vb = this.gutter.config.lineMarker(bb, Lb, Yb);
        Vb && Yb.unshift(Vb);
        let Hb = this.gutter;
        (0 != Yb.length || Hb.config.renderEmptyElements) && this.addElement(bb, Lb, Yb)
      }
      widget(bb, Lb) {
        let Qb = this.gutter.config.widgetMarker(bb, Lb.widget, Lb),
          Yb = Qb ? [Qb] : null;
        for (let Vb of bb.state.facet(rS)) {
          let Qb = Vb(bb, Lb.widget, Lb);
          Qb && (Yb || (Yb = [])).push(Qb)
        }
        Yb && this.addElement(bb, Lb, Yb)
      }
      finish() {
        let bb = this.gutter;
        for (; bb.elements.length > this.i;) {
          let Lb = bb.elements.pop();
          bb.dom.removeChild(Lb.dom), Lb.destroy()
        }
      }
    }
    class iS {
      constructor(bb, Lb) {
        this.view = bb, this.config = Lb, this.elements = [], this.spacer = null, this.dom = document.createElement("div"), this.dom.className = "cm-gutter" + (this.config.class ? " " + this.config.class : "");
        for (let Qb in Lb.domEventHandlers) this.dom.addEventListener(Qb, (Yb => {
          let Vb, Hb = Yb.target;
          if (Hb != this.dom && this.dom.contains(Hb)) {
            for (; Hb.parentNode != this.dom;) Hb = Hb.parentNode;
            let bb = Hb.getBoundingClientRect();
            Vb = (bb.top + bb.bottom) / 2
          } else Vb = Yb.clientY;
          let Sb = bb.lineBlockAtHeight(Vb - bb.documentTop);
          Lb.domEventHandlers[Qb](bb, Sb, Yb) && Yb.preventDefault()
        }));
        this.markers = GS(Lb.markers(bb)), Lb.initialSpacer && (this.spacer = new aS(bb, 0, 0, [Lb.initialSpacer(bb)]), this.dom.appendChild(this.spacer.dom), this.spacer.dom.style.cssText += "visibility: hidden; pointer-events: none")
      }
      update(bb) {
        let Lb = this.markers;
        if (this.markers = GS(this.config.markers(bb.view)), this.spacer && this.config.updateSpacer) {
          let Lb = this.config.updateSpacer(this.spacer.markers[0], bb);
          Lb != this.spacer.markers[0] && this.spacer.update(bb.view, 0, 0, [Lb])
        }
        let Qb = bb.view.viewport;
        return !Yb.y.eq(this.markers, Lb, Qb.from, Qb.to) || !!this.config.lineMarkerChange && this.config.lineMarkerChange(bb)
      }
      destroy() {
        for (let bb of this.elements) bb.destroy()
      }
    }
    class aS {
      constructor(bb, Lb, Qb, Yb) {
        this.height = -1, this.above = 0, this.markers = [], this.dom = document.createElement("div"), this.dom.className = "cm-gutterElement", this.update(bb, Lb, Qb, Yb)
      }
      update(bb, Lb, Qb, Yb) {
        this.height != Lb && (this.height = Lb, this.dom.style.height = Lb + "px"), this.above != Qb && (this.dom.style.marginTop = (this.above = Qb) ? Qb + "px" : ""),
          function(bb, Lb) {
            if (bb.length != Lb.length) return !1;
            for (let Qb = 0; Qb < bb.length; Qb++)
              if (!bb[Qb].compare(Lb[Qb])) return !1;
            return !0
          }(this.markers, Yb) || this.setMarkers(bb, Yb)
      }
      setMarkers(bb, Lb) {
        let Qb = "cm-gutterElement",
          Yb = this.dom.firstChild;
        for (let Vb = 0, Hb = 0;;) {
          let Sb = Hb,
            rb = Vb < Lb.length ? Lb[Vb++] : null,
            fb = !1;
          if (rb) {
            let bb = rb.elementClass;
            bb && (Qb += " " + bb);
            for (let Lb = Hb; Lb < this.markers.length; Lb++)
              if (this.markers[Lb].compare(rb)) {
                Sb = Lb, fb = !0;
                break
              }
          } else Sb = this.markers.length;
          for (; Hb < Sb;) {
            let bb = this.markers[Hb++];
            if (bb.toDOM) {
              bb.destroy(Yb);
              let Lb = Yb.nextSibling;
              Yb.remove(), Yb = Lb
            }
          }
          if (!rb) break;
          rb.toDOM && (fb ? Yb = Yb.nextSibling : this.dom.insertBefore(rb.toDOM(bb), Yb)), fb && Hb++
        }
        this.dom.className = Qb, this.markers = Lb
      }
      destroy() {
        this.setMarkers(null, [])
      }
    }
    const lS = Yb.r.define(),
      NS = Yb.r.define(),
      sS = Yb.r.define({
        combine: bb => (0, Yb._)(bb, {
          formatNumber: String,
          domEventHandlers: {}
        }, {
          domEventHandlers(bb, Lb) {
            let Qb = Object.assign({}, bb);
            for (let Yb in Lb) {
              let bb = Qb[Yb],
                Vb = Lb[Yb];
              Qb[Yb] = bb ? (Lb, Qb, Yb) => bb(Lb, Qb, Yb) || Vb(Lb, Qb, Yb) : Vb
            }
            return Qb
          }
        })
      });
    class xS extends HS {
      constructor(bb) {
        super(), this.number = bb
      }
      eq(bb) {
        return this.number == bb.number
      }
      toDOM() {
        return document.createTextNode(this.number)
      }
    }

    function zS(bb, Lb) {
      return bb.state.facet(sS).formatNumber(Lb, bb.state)
    }
    const PS = mS.compute([sS], (bb => ({
      class: "cm-lineNumbers",
      renderEmptyElements: !1,
      markers: bb => bb.state.facet(lS),
      lineMarker: (bb, Lb, Qb) => Qb.some((bb => bb.toDOM)) ? null : new xS(zS(bb, bb.state.doc.lineAt(Lb.from).number)),
      widgetMarker: (bb, Lb, Qb) => {
        for (let Yb of bb.state.facet(NS)) {
          let Vb = Yb(bb, Lb, Qb);
          if (Vb) return Vb
        }
        return null
      },
      lineMarkerChange: bb => bb.startState.facet(sS) != bb.state.facet(sS),
      initialSpacer: bb => new xS(zS(bb, JS(bb.state.doc.lines))),
      updateSpacer(bb, Lb) {
        let Qb = zS(Lb.view, JS(Lb.view.state.doc.lines));
        return Qb == bb.number ? bb : new xS(Qb)
      },
      domEventHandlers: bb.facet(sS).domEventHandlers,
      side: "before"
    })));

    function gS() {
      let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [sS.of(bb), wS(), PS]
    }

    function JS(bb) {
      let Lb = 9;
      for (; Lb < bb;) Lb = 10 * Lb + 9;
      return Lb
    }
    const eS = new class extends HS {
        constructor() {
          super(...arguments), this.elementClass = "cm-activeLineGutter"
        }
      },
      KS = SS.compute(["selection"], (bb => {
        let Lb = [],
          Qb = -1;
        for (let Yb of bb.selection.mk) {
          let Vb = bb.doc.lineAt(Yb.head).from;
          Vb > Qb && (Qb = Vb, Lb.push(eS.range(Vb)))
        }
        return Yb.y.of(Lb)
      }));

    function pS() {
      return KS
    }
  },
  56805: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => Yb,
      h: () => Xb,
      l: () => Sb,
      n: () => Ab,
      p: () => mb,
      q: () => jb,
      t: () => Eb,
      v: () => Ib,
      w: () => Gb
    });
    const Yb = 1024;
    let Vb = 0;
    class Hb {
      constructor(bb, Lb) {
        this.from = bb, this.to = Lb
      }
    }
    class Sb {
      constructor() {
        let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        this.id = Vb++, this.perNode = !!bb.perNode, this.deserialize = bb.deserialize || (() => {
          throw new Error("This node type doesn't define a deserialize function")
        }), this.combine = bb.combine || null
      }
      add(bb) {
        if (this.perNode) throw new RangeError("Can't add per-node props to node types");
        return "function" != typeof bb && (bb = mb.match(bb)), Lb => {
          let Qb = bb(Lb);
          return void 0 === Qb ? null : [this, Qb]
        }
      }
    }
    Sb.closedBy = new Sb({
      deserialize: bb => bb.split(" ")
    }), Sb.openedBy = new Sb({
      deserialize: bb => bb.split(" ")
    }), Sb.group = new Sb({
      deserialize: bb => bb.split(" ")
    }), Sb.isolate = new Sb({
      deserialize: bb => {
        if (bb && "rtl" != bb && "ltr" != bb && "auto" != bb) throw new RangeError("Invalid value for isolate: " + bb);
        return bb || "auto"
      }
    }), Sb.contextHash = new Sb({
      perNode: !0
    }), Sb.lookAhead = new Sb({
      perNode: !0
    }), Sb.mounted = new Sb({
      perNode: !0
    });
    class rb {
      constructor(bb, Lb, Qb) {
        let Yb = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        this.tree = bb, this.overlay = Lb, this.parser = Qb, this.bracketed = Yb
      }
      static get(bb) {
        return bb && bb.props && bb.props[Sb.mounted.id]
      }
    }
    const fb = Object.create(null);
    class mb {
      constructor(bb, Lb, Qb) {
        let Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        this.name = bb, this.props = Lb, this.id = Qb, this.flags = Yb
      }
      static define(bb) {
        let Lb = bb.props && bb.props.length ? Object.create(null) : fb,
          Qb = (bb.top ? 1 : 0) | (bb.skipped ? 2 : 0) | (bb.error ? 4 : 0) | (null == bb.name ? 8 : 0),
          Yb = new mb(bb.name || "", Lb, bb.id, Qb);
        if (bb.props)
          for (let Vb of bb.props)
            if (Array.isArray(Vb) || (Vb = Vb(Yb)), Vb) {
              if (Vb[0].perNode) throw new RangeError("Can't store a per-node prop on a node type");
              Lb[Vb[0].id] = Vb[1]
            } return Yb
      }
      prop(bb) {
        return this.props[bb.id]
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
      is(bb) {
        if ("string" == typeof bb) {
          if (this.name == bb) return !0;
          let Lb = this.prop(Sb.group);
          return !!Lb && Lb.indexOf(bb) > -1
        }
        return this.id == bb
      }
      static match(bb) {
        let Lb = Object.create(null);
        for (let Qb in bb)
          for (let Yb of Qb.split(" ")) Lb[Yb] = bb[Qb];
        return bb => {
          for (let Qb = bb.prop(Sb.group), Yb = -1; Yb < (Qb ? Qb.length : 0); Yb++) {
            let Vb = Lb[Yb < 0 ? bb.name : Qb[Yb]];
            if (Vb) return Vb
          }
        }
      }
    }
    mb.none = new mb("", Object.create(null), 0, 8);
    class Ab {
      constructor(bb) {
        this.types = bb;
        for (let Lb = 0; Lb < bb.length; Lb++)
          if (bb[Lb].id != Lb) throw new RangeError("Node type ids should correspond to array positions when creating a node set")
      }
      extend() {
        let bb = [];
        for (var Lb = arguments.length, Qb = new Array(Lb), Yb = 0; Yb < Lb; Yb++) Qb[Yb] = arguments[Yb];
        for (let Vb of this.types) {
          let Lb = null;
          for (let bb of Qb) {
            let Qb = bb(Vb);
            if (Qb) {
              Lb || (Lb = Object.assign({}, Vb.props));
              let bb = Qb[1],
                Yb = Qb[0];
              Yb.combine && Yb.id in Lb && (bb = Yb.combine(Lb[Yb.id], bb)), Lb[Yb.id] = bb
            }
          }
          bb.push(Lb ? new mb(Vb.name, Lb, Vb.id, Vb.flags) : Vb)
        }
        return new Ab(bb)
      }
    }
    const Fb = new WeakMap,
      wb = new WeakMap;
    var Xb;
    ! function(bb) {
      bb[bb.ExcludeBuffers = 1] = "ExcludeBuffers", bb[bb.IncludeAnonymous = 2] = "IncludeAnonymous", bb[bb.IgnoreMounts = 4] = "IgnoreMounts", bb[bb.IgnoreOverlays = 8] = "IgnoreOverlays", bb[bb.EnterBracketed = 16] = "EnterBracketed"
    }(Xb || (Xb = {}));
    class Gb {
      constructor(bb, Lb, Qb, Yb, Vb) {
        if (this.type = bb, this.children = Lb, this.positions = Qb, this.length = Yb, this.props = null, Vb && Vb.length) {
          this.props = Object.create(null);
          for (let [bb, Lb] of Vb) this.props["number" == typeof bb ? bb : bb.id] = Lb
        }
      }
      toString() {
        let bb = rb.get(this);
        if (bb && !bb.overlay) return bb.tree.toString();
        let Lb = "";
        for (let Qb of this.children) {
          let bb = Qb.toString();
          bb && (Lb && (Lb += ","), Lb += bb)
        }
        return this.type.name ? (/\W/.test(this.type.name) && !this.type.isError ? JSON.stringify(this.type.name) : this.type.name) + (Lb.length ? "(" + Lb + ")" : "") : Lb
      }
      cursor() {
        let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return new eb(this.topNode, bb)
      }
      cursorAt(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Qb = Fb.get(this) || this.topNode,
          Yb = new eb(Qb);
        return Yb.moveTo(bb, Lb), Fb.set(this, Yb._tree), Yb
      }
      get topNode() {
        return new Nb(this, 0, 0, null)
      }
      resolve(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Qb = ab(Fb.get(this) || this.topNode, bb, Lb, !1);
        return Fb.set(this, Qb), Qb
      }
      resolveInner(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Qb = ab(wb.get(this) || this.topNode, bb, Lb, !0);
        return wb.set(this, Qb), Qb
      }
      resolveStack(bb) {
        return function(bb, Lb, Qb) {
          let Yb = bb.resolveInner(Lb, Qb),
            Vb = null;
          for (let Hb = Yb instanceof Nb ? Yb : Yb.context.parent; Hb; Hb = Hb.parent)
            if (Hb.index < 0) {
              let bb = Hb.parent;
              (Vb || (Vb = [Yb])).push(bb.resolve(Lb, Qb)), Hb = bb
            } else {
              let bb = rb.get(Hb.tree);
              if (bb && bb.overlay && bb.overlay[0].from <= Lb && bb.overlay[bb.overlay.length - 1].to >= Lb) {
                let Sb = new Nb(bb.tree, bb.overlay[0].from + Hb.from, -1, Hb);
                (Vb || (Vb = [Yb])).push(ab(Sb, Lb, Qb, !1))
              }
            } return Vb ? gb(Vb) : Yb
        }(this, bb, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0)
      }
      iterate(bb) {
        let {
          enter: Lb,
          leave: Qb,
          from: Yb = 0,
          to: Vb = this.length
        } = bb, Hb = bb.mode || 0, Sb = (Hb & Xb.IncludeAnonymous) > 0;
        for (let rb = this.cursor(Hb | Xb.IncludeAnonymous);;) {
          let bb = !1;
          if (rb.from <= Vb && rb.to >= Yb && (!Sb && rb.type.isAnonymous || !1 !== Lb(rb))) {
            if (rb.firstChild()) continue;
            bb = !0
          }
          for (; bb && Qb && (Sb || !rb.type.isAnonymous) && Qb(rb), !rb.nextSibling();) {
            if (!rb.parent()) return;
            bb = !0
          }
        }
      }
      prop(bb) {
        return bb.perNode ? this.props ? this.props[bb.id] : void 0 : this.type.prop(bb)
      }
      get propValues() {
        let bb = [];
        if (this.props)
          for (let Lb in this.props) bb.push([+Lb, this.props[Lb]]);
        return bb
      }
      balance() {
        let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        return this.children.length <= 8 ? this : ob(mb.none, this.children, this.positions, 0, this.children.length, 0, this.length, ((bb, Lb, Qb) => new Gb(this.type, bb, Lb, Qb, this.propValues)), bb.makeTree || ((bb, Lb, Qb) => new Gb(mb.none, bb, Lb, Qb)))
      }
      static build(bb) {
        return function(bb) {
          var Lb;
          let {
            buffer: Qb,
            nodeSet: Vb,
            maxBufferLength: Hb = Yb,
            reused: rb = [],
            minRepeatType: fb = Vb.types.length
          } = bb, mb = Array.isArray(Qb) ? new Tb(Qb, Qb.length) : Qb, Ab = Vb.types, Fb = 0, wb = 0;

          function Xb(bb, Lb, Qb, Yb, Sb, Gb) {
            let {
              id: Tb,
              start: zb,
              end: Pb,
              size: gb
            } = mb, Jb = wb, eb = Fb;
            if (gb < 0) {
              if (mb.next(), -1 == gb) {
                let Lb = rb[Tb];
                return Qb.push(Lb), void Yb.push(zb - bb)
              }
              if (-3 == gb) return void(Fb = Tb);
              if (-4 == gb) return void(wb = Tb);
              throw new RangeError(`Unrecognized record size: ${gb}`)
            }
            let Kb, pb, Mb = Ab[Tb],
              jb = zb - bb;
            if (Pb - zb <= Hb && (pb = sb(mb.pos - Lb, Sb))) {
              let Lb = new Uint16Array(pb.size - pb.skip),
                Qb = mb.pos - pb.size,
                Yb = Lb.length;
              for (; mb.pos > Qb;) Yb = xb(pb.start, Lb, Yb);
              Kb = new kb(Lb, Pb - pb.start, Vb), jb = pb.start - bb
            } else {
              let bb = mb.pos - gb;
              mb.next();
              let Lb = [],
                Qb = [],
                Yb = Tb >= fb ? Tb : -1,
                Vb = 0,
                Sb = Pb;
              for (; mb.pos > bb;) Yb >= 0 && mb.id == Yb && mb.size >= 0 ? (mb.end <= Sb - Hb && (lb(Lb, Qb, zb, Vb, mb.end, Sb, Yb, Jb, eb), Vb = Lb.length, Sb = mb.end), mb.next()) : Gb > 2500 ? ib(zb, bb, Lb, Qb) : Xb(zb, bb, Lb, Qb, Yb, Gb + 1);
              if (Yb >= 0 && Vb > 0 && Vb < Lb.length && lb(Lb, Qb, zb, Vb, zb, Sb, Yb, Jb, eb), Lb.reverse(), Qb.reverse(), Yb > -1 && Vb > 0) {
                let bb = ab(Mb, eb);
                Kb = ob(Mb, Lb, Qb, 0, Lb.length, 0, Pb - zb, bb, bb)
              } else Kb = Nb(Mb, Lb, Qb, Pb - zb, Jb - Pb, eb)
            }
            Qb.push(Kb), Yb.push(jb)
          }

          function ib(bb, Lb, Qb, Yb) {
            let Sb = [],
              rb = 0,
              fb = -1;
            for (; mb.pos > Lb;) {
              let {
                id: bb,
                start: Lb,
                end: Qb,
                size: Yb
              } = mb;
              if (Yb > 4) mb.next();
              else {
                if (fb > -1 && Lb < fb) break;
                fb < 0 && (fb = Qb - Hb), Sb.push(bb, Lb, Qb), rb++, mb.next()
              }
            }
            if (rb) {
              let Lb = new Uint16Array(4 * rb),
                Hb = Sb[Sb.length - 2];
              for (let bb = Sb.length - 3, Qb = 0; bb >= 0; bb -= 3) Lb[Qb++] = Sb[bb], Lb[Qb++] = Sb[bb + 1] - Hb, Lb[Qb++] = Sb[bb + 2] - Hb, Lb[Qb++] = Qb;
              Qb.push(new kb(Lb, Sb[2] - Hb, Vb)), Yb.push(Hb - bb)
            }
          }

          function ab(bb, Lb) {
            return (Qb, Yb, Vb) => {
              let Hb, rb, fb = 0,
                mb = Qb.length - 1;
              if (mb >= 0 && (Hb = Qb[mb]) instanceof Gb) {
                if (!mb && Hb.type == bb && Hb.length == Vb) return Hb;
                (rb = Hb.prop(Sb.lookAhead)) && (fb = Yb[mb] + Hb.length + rb)
              }
              return Nb(bb, Qb, Yb, Vb, fb, Lb)
            }
          }

          function lb(bb, Lb, Qb, Yb, Hb, Sb, rb, fb, mb) {
            let Ab = [],
              Fb = [];
            for (; bb.length > Yb;) Ab.push(bb.pop()), Fb.push(Lb.pop() + Qb - Hb);
            bb.push(Nb(Vb.types[rb], Ab, Fb, Sb - Hb, fb - Sb, mb)), Lb.push(Hb - Qb)
          }

          function Nb(bb, Lb, Qb, Yb, Vb, Hb, rb) {
            if (Hb) {
              let bb = [Sb.contextHash, Hb];
              rb = rb ? [bb].concat(rb) : [bb]
            }
            if (Vb > 25) {
              let bb = [Sb.lookAhead, Vb];
              rb = rb ? [bb].concat(rb) : [bb]
            }
            return new Gb(bb, Lb, Qb, Yb, rb)
          }

          function sb(bb, Lb) {
            let Qb = mb.fork(),
              Yb = 0,
              Vb = 0,
              Sb = 0,
              rb = Qb.end - Hb,
              Ab = {
                size: 0,
                start: 0,
                skip: 0
              };
            bb: for (let Hb = Qb.pos - bb; Qb.pos > Hb;) {
              let bb = Qb.size;
              if (Qb.id == Lb && bb >= 0) {
                Ab.size = Yb, Ab.start = Vb, Ab.skip = Sb, Sb += 4, Yb += 4, Qb.next();
                continue
              }
              let mb = Qb.pos - bb;
              if (bb < 0 || mb < Hb || Qb.start < rb) break;
              let Fb = Qb.id >= fb ? 4 : 0,
                wb = Qb.start;
              for (Qb.next(); Qb.pos > mb;) {
                if (Qb.size < 0) {
                  if (-3 != Qb.size && -4 != Qb.size) break bb;
                  Fb += 4
                } else Qb.id >= fb && (Fb += 4);
                Qb.next()
              }
              Vb = wb, Yb += bb, Sb += Fb
            }
            return (Lb < 0 || Yb == bb) && (Ab.size = Yb, Ab.start = Vb, Ab.skip = Sb), Ab.size > 4 ? Ab : void 0
          }

          function xb(bb, Lb, Qb) {
            let {
              id: Yb,
              start: Vb,
              end: Hb,
              size: Sb
            } = mb;
            if (mb.next(), Sb >= 0 && Yb < fb) {
              let rb = Qb;
              if (Sb > 4) {
                let Yb = mb.pos - (Sb - 4);
                for (; mb.pos > Yb;) Qb = xb(bb, Lb, Qb)
              }
              Lb[--Qb] = rb, Lb[--Qb] = Hb - bb, Lb[--Qb] = Vb - bb, Lb[--Qb] = Yb
            } else - 3 == Sb ? Fb = Yb : -4 == Sb && (wb = Yb);
            return Qb
          }
          let zb = [],
            Pb = [];
          for (; mb.pos > 0;) Xb(bb.start || 0, bb.bufferStart || 0, zb, Pb, -1, 0);
          let gb = null !== (Lb = bb.length) && void 0 !== Lb ? Lb : zb.length ? Pb[0] + zb[0].length : 0;
          return new Gb(Ab[bb.topID], zb.reverse(), Pb.reverse(), gb)
        }(bb)
      }
    }
    Gb.empty = new Gb(mb.none, [], [], 0);
    class Tb {
      constructor(bb, Lb) {
        this.buffer = bb, this.index = Lb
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
        return new Tb(this.buffer, this.index)
      }
    }
    class kb {
      constructor(bb, Lb, Qb) {
        this.buffer = bb, this.length = Lb, this.set = Qb
      }
      get type() {
        return mb.none
      }
      toString() {
        let bb = [];
        for (let Lb = 0; Lb < this.buffer.length;) bb.push(this.childString(Lb)), Lb = this.buffer[Lb + 3];
        return bb.join(",")
      }
      childString(bb) {
        let Lb = this.buffer[bb],
          Qb = this.buffer[bb + 3],
          Yb = this.set.types[Lb],
          Vb = Yb.name;
        if (/\W/.test(Vb) && !Yb.isError && (Vb = JSON.stringify(Vb)), Qb == (bb += 4)) return Vb;
        let Hb = [];
        for (; bb < Qb;) Hb.push(this.childString(bb)), bb = this.buffer[bb + 3];
        return Vb + "(" + Hb.join(",") + ")"
      }
      findChild(bb, Lb, Qb, Yb, Vb) {
        let {
          buffer: Hb
        } = this, Sb = -1;
        for (let rb = bb; rb != Lb && !(ib(Vb, Yb, Hb[rb + 1], Hb[rb + 2]) && (Sb = rb, Qb > 0)); rb = Hb[rb + 3]);
        return Sb
      }
      slice(bb, Lb, Qb) {
        let Yb = this.buffer,
          Vb = new Uint16Array(Lb - bb),
          Hb = 0;
        for (let Sb = bb, rb = 0; Sb < Lb;) {
          Vb[rb++] = Yb[Sb++], Vb[rb++] = Yb[Sb++] - Qb;
          let Lb = Vb[rb++] = Yb[Sb++] - Qb;
          Vb[rb++] = Yb[Sb++] - bb, Hb = Math.max(Hb, Lb)
        }
        return new kb(Vb, Hb, this.set)
      }
    }

    function ib(bb, Lb, Qb, Yb) {
      switch (bb) {
        case -2:
          return Qb < Lb;
        case -1:
          return Yb >= Lb && Qb < Lb;
        case 0:
          return Qb < Lb && Yb > Lb;
        case 1:
          return Qb <= Lb && Yb > Lb;
        case 2:
          return Yb > Lb;
        case 4:
          return !0
      }
    }

    function ab(bb, Lb, Qb, Yb) {
      for (var Vb; bb.from == bb.to || (Qb < 1 ? bb.from >= Lb : bb.from > Lb) || (Qb > -1 ? bb.to <= Lb : bb.to < Lb);) {
        let Lb = !Yb && bb instanceof Nb && bb.index < 0 ? null : bb.parent;
        if (!Lb) return bb;
        bb = Lb
      }
      let Hb = Yb ? 0 : Xb.IgnoreOverlays;
      if (Yb)
        for (let Sb = bb, rb = Sb.parent; rb; Sb = rb, rb = Sb.parent) Sb instanceof Nb && Sb.index < 0 && (null === (Vb = rb.enter(Lb, Qb, Hb)) || void 0 === Vb ? void 0 : Vb.from) != Sb.from && (bb = rb);
      for (;;) {
        let Yb = bb.enter(Lb, Qb, Hb);
        if (!Yb) return bb;
        bb = Yb
      }
    }
    class lb {
      cursor() {
        return new eb(this, arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0)
      }
      getChild(bb) {
        let Lb = sb(this, bb, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null);
        return Lb.length ? Lb[0] : null
      }
      getChildren(bb) {
        return sb(this, bb, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
      }
      resolve(bb) {
        return ab(this, bb, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0, !1)
      }
      resolveInner(bb) {
        return ab(this, bb, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0, !0)
      }
      matchContext(bb) {
        return xb(this.parent, bb)
      }
      enterUnfinishedNodesBefore(bb) {
        let Lb = this.childBefore(bb),
          Qb = this;
        for (; Lb;) {
          let bb = Lb.lastChild;
          if (!bb || bb.to != Lb.to) break;
          bb.type.isError && bb.from == bb.to ? (Qb = Lb, Lb = bb.prevSibling) : Lb = bb
        }
        return Qb
      }
      get node() {
        return this
      }
      get next() {
        return this.parent
      }
    }
    class Nb extends lb {
      constructor(bb, Lb, Qb, Yb) {
        super(), this._tree = bb, this.from = Lb, this.index = Qb, this._parent = Yb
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
      nextChild(bb, Lb, Qb, Yb) {
        let Vb = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
        for (let Hb = this;;) {
          for (let {
              children: Sb,
              positions: fb
            } = Hb._tree, mb = Lb > 0 ? Sb.length : -1; bb != mb; bb += Lb) {
            let mb, Ab = Sb[bb],
              Fb = fb[bb] + Hb.from;
            if (Vb & Xb.EnterBracketed && Ab instanceof Gb && (mb = rb.get(Ab)) && !mb.overlay && mb.bracketed && Qb >= Fb && Qb <= Fb + Ab.length || ib(Yb, Qb, Fb, Fb + Ab.length))
              if (Ab instanceof kb) {
                if (Vb & Xb.ExcludeBuffers) continue;
                let Sb = Ab.findChild(0, Ab.buffer.length, Lb, Qb - Fb, Yb);
                if (Sb > -1) return new Pb(new zb(Hb, Ab, bb, Fb), null, Sb)
              } else if (Vb & Xb.IncludeAnonymous || !Ab.type.isAnonymous || Kb(Ab)) {
              let Sb;
              if (!(Vb & Xb.IgnoreMounts) && (Sb = rb.get(Ab)) && !Sb.overlay) return new Nb(Sb.tree, Fb, bb, Hb);
              let fb = new Nb(Ab, Fb, bb, Hb);
              return Vb & Xb.IncludeAnonymous || !fb.type.isAnonymous ? fb : fb.nextChild(Lb < 0 ? Ab.children.length - 1 : 0, Lb, Qb, Yb, Vb)
            }
          }
          if (Vb & Xb.IncludeAnonymous || !Hb.type.isAnonymous) return null;
          if (bb = Hb.index >= 0 ? Hb.index + Lb : Lb < 0 ? -1 : Hb._parent._tree.children.length, Hb = Hb._parent, !Hb) return null
        }
      }
      get firstChild() {
        return this.nextChild(0, 1, 0, 4)
      }
      get lastChild() {
        return this.nextChild(this._tree.children.length - 1, -1, 0, 4)
      }
      childAfter(bb) {
        return this.nextChild(0, 1, bb, 2)
      }
      childBefore(bb) {
        return this.nextChild(this._tree.children.length - 1, -1, bb, -2)
      }
      prop(bb) {
        return this._tree.prop(bb)
      }
      enter(bb, Lb) {
        let Qb, Yb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        if (!(Yb & Xb.IgnoreOverlays) && (Qb = rb.get(this._tree)) && Qb.overlay) {
          let Vb = bb - this.from,
            Hb = Yb & Xb.EnterBracketed && Qb.bracketed;
          for (let {
              from: bb,
              to: Yb
            }
            of Qb.overlay)
            if ((Lb > 0 || Hb ? bb <= Vb : bb < Vb) && (Lb < 0 || Hb ? Yb >= Vb : Yb > Vb)) return new Nb(Qb.tree, Qb.overlay[0].from + this.from, -1, this)
        }
        return this.nextChild(0, 1, bb, Lb, Yb)
      }
      nextSignificantParent() {
        let bb = this;
        for (; bb.type.isAnonymous && bb._parent;) bb = bb._parent;
        return bb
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

    function sb(bb, Lb, Qb, Yb) {
      let Vb = bb.cursor(),
        Hb = [];
      if (!Vb.firstChild()) return Hb;
      if (null != Qb)
        for (let Sb = !1; !Sb;)
          if (Sb = Vb.type.is(Qb), !Vb.nextSibling()) return Hb;
      for (;;) {
        if (null != Yb && Vb.type.is(Yb)) return Hb;
        if (Vb.type.is(Lb) && Hb.push(Vb.node), !Vb.nextSibling()) return null == Yb ? Hb : []
      }
    }

    function xb(bb, Lb) {
      let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Lb.length - 1;
      for (let Yb = bb; Qb >= 0; Yb = Yb.parent) {
        if (!Yb) return !1;
        if (!Yb.type.isAnonymous) {
          if (Lb[Qb] && Lb[Qb] != Yb.name) return !1;
          Qb--
        }
      }
      return !0
    }
    class zb {
      constructor(bb, Lb, Qb, Yb) {
        this.parent = bb, this.buffer = Lb, this.index = Qb, this.start = Yb
      }
    }
    class Pb extends lb {
      get name() {
        return this.type.name
      }
      get from() {
        return this.context.start + this.context.buffer.buffer[this.index + 1]
      }
      get to() {
        return this.context.start + this.context.buffer.buffer[this.index + 2]
      }
      constructor(bb, Lb, Qb) {
        super(), this.context = bb, this._parent = Lb, this.index = Qb, this.type = bb.buffer.set.types[bb.buffer.buffer[Qb]]
      }
      child(bb, Lb, Qb) {
        let {
          buffer: Yb
        } = this.context, Vb = Yb.findChild(this.index + 4, Yb.buffer[this.index + 3], bb, Lb - this.context.start, Qb);
        return Vb < 0 ? null : new Pb(this.context, this, Vb)
      }
      get firstChild() {
        return this.child(1, 0, 4)
      }
      get lastChild() {
        return this.child(-1, 0, 4)
      }
      childAfter(bb) {
        return this.child(1, bb, 2)
      }
      childBefore(bb) {
        return this.child(-1, bb, -2)
      }
      prop(bb) {
        return this.type.prop(bb)
      }
      enter(bb, Lb) {
        if ((arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0) & Xb.ExcludeBuffers) return null;
        let {
          buffer: Qb
        } = this.context, Yb = Qb.findChild(this.index + 4, Qb.buffer[this.index + 3], Lb > 0 ? 1 : -1, bb - this.context.start, Lb);
        return Yb < 0 ? null : new Pb(this.context, this, Yb)
      }
      get parent() {
        return this._parent || this.context.parent.nextSignificantParent()
      }
      externalSibling(bb) {
        return this._parent ? null : this.context.parent.nextChild(this.context.index + bb, bb, 0, 4)
      }
      get nextSibling() {
        let {
          buffer: bb
        } = this.context, Lb = bb.buffer[this.index + 3];
        return Lb < (this._parent ? bb.buffer[this._parent.index + 3] : bb.buffer.length) ? new Pb(this.context, this._parent, Lb) : this.externalSibling(1)
      }
      get prevSibling() {
        let {
          buffer: bb
        } = this.context, Lb = this._parent ? this._parent.index + 4 : 0;
        return this.index == Lb ? this.externalSibling(-1) : new Pb(this.context, this._parent, bb.findChild(Lb, this.index, -1, 0, 4))
      }
      get tree() {
        return null
      }
      toTree() {
        let bb = [],
          Lb = [],
          {
            buffer: Qb
          } = this.context,
          Yb = this.index + 4,
          Vb = Qb.buffer[this.index + 3];
        if (Vb > Yb) {
          let Hb = Qb.buffer[this.index + 1];
          bb.push(Qb.slice(Yb, Vb, Hb)), Lb.push(0)
        }
        return new Gb(this.type, bb, Lb, this.to - this.from)
      }
      toString() {
        return this.context.buffer.childString(this.index)
      }
    }

    function gb(bb) {
      if (!bb.length) return null;
      let Lb = 0,
        Qb = bb[0];
      for (let Hb = 1; Hb < bb.length; Hb++) {
        let Yb = bb[Hb];
        (Yb.from > Qb.from || Yb.to < Qb.to) && (Qb = Yb, Lb = Hb)
      }
      let Yb = Qb instanceof Nb && Qb.index < 0 ? null : Qb.parent,
        Vb = bb.slice();
      return Yb ? Vb[Lb] = Yb : Vb.splice(Lb, 1), new Jb(Vb, Qb)
    }
    class Jb {
      constructor(bb, Lb) {
        this.heads = bb, this.node = Lb
      }
      get next() {
        return gb(this.heads)
      }
    }
    class eb {
      get name() {
        return this.type.name
      }
      constructor(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (this.buffer = null, this.stack = [], this.index = 0, this.bufferNode = null, this.mode = Lb & ~Xb.EnterBracketed, bb instanceof Nb) this.yieldNode(bb);
        else {
          this._tree = bb.context.parent, this.buffer = bb.context;
          for (let Lb = bb._parent; Lb; Lb = Lb._parent) this.stack.unshift(Lb.index);
          this.bufferNode = bb, this.yieldBuf(bb.index)
        }
      }
      yieldNode(bb) {
        return !!bb && (this._tree = bb, this.type = bb.type, this.from = bb.from, this.to = bb.to, !0)
      }
      yieldBuf(bb, Lb) {
        this.index = bb;
        let {
          start: Qb,
          buffer: Yb
        } = this.buffer;
        return this.type = Lb || Yb.set.types[Yb.buffer[bb]], this.from = Qb + Yb.buffer[bb + 1], this.to = Qb + Yb.buffer[bb + 2], !0
      }
      yield(bb) {
        return !!bb && (bb instanceof Nb ? (this.buffer = null, this.yieldNode(bb)) : (this.buffer = bb.context, this.yieldBuf(bb.index, bb.type)))
      }
      toString() {
        return this.buffer ? this.buffer.buffer.childString(this.index) : this._tree.toString()
      }
      enterChild(bb, Lb, Qb) {
        if (!this.buffer) return this.yield(this._tree.nextChild(bb < 0 ? this._tree._tree.children.length - 1 : 0, bb, Lb, Qb, this.mode));
        let {
          buffer: Yb
        } = this.buffer, Vb = Yb.findChild(this.index + 4, Yb.buffer[this.index + 3], bb, Lb - this.buffer.start, Qb);
        return !(Vb < 0) && (this.stack.push(this.index), this.yieldBuf(Vb))
      }
      firstChild() {
        return this.enterChild(1, 0, 4)
      }
      lastChild() {
        return this.enterChild(-1, 0, 4)
      }
      childAfter(bb) {
        return this.enterChild(1, bb, 2)
      }
      childBefore(bb) {
        return this.enterChild(-1, bb, -2)
      }
      enter(bb, Lb) {
        let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.mode;
        return this.buffer ? !(Qb & Xb.ExcludeBuffers) && this.enterChild(1, bb, Lb) : this.yield(this._tree.enter(bb, Lb, Qb))
      }
      parent() {
        if (!this.buffer) return this.yieldNode(this.mode & Xb.IncludeAnonymous ? this._tree._parent : this._tree.parent);
        if (this.stack.length) return this.yieldBuf(this.stack.pop());
        let bb = this.mode & Xb.IncludeAnonymous ? this.buffer.parent : this.buffer.parent.nextSignificantParent();
        return this.buffer = null, this.yieldNode(bb)
      }
      sibling(bb) {
        if (!this.buffer) return !!this._tree._parent && this.yield(this._tree.index < 0 ? null : this._tree._parent.nextChild(this._tree.index + bb, bb, 0, 4, this.mode));
        let {
          buffer: Lb
        } = this.buffer, Qb = this.stack.length - 1;
        if (bb < 0) {
          let bb = Qb < 0 ? 0 : this.stack[Qb] + 4;
          if (this.index != bb) return this.yieldBuf(Lb.findChild(bb, this.index, -1, 0, 4))
        } else {
          let bb = Lb.buffer[this.index + 3];
          if (bb < (Qb < 0 ? Lb.buffer.length : Lb.buffer[this.stack[Qb] + 3])) return this.yieldBuf(bb)
        }
        return Qb < 0 && this.yield(this.buffer.parent.nextChild(this.buffer.index + bb, bb, 0, 4, this.mode))
      }
      nextSibling() {
        return this.sibling(1)
      }
      prevSibling() {
        return this.sibling(-1)
      }
      atLastNode(bb) {
        let Lb, Qb, {
          buffer: Yb
        } = this;
        if (Yb) {
          if (bb > 0) {
            if (this.index < Yb.buffer.buffer.length) return !1
          } else
            for (let bb = 0; bb < this.index; bb++)
              if (Yb.buffer.buffer[bb + 3] < this.index) return !1;
          ({
            index: Lb,
            parent: Qb
          } = Yb)
        } else({
          index: Lb,
          _parent: Qb
        } = this._tree);
        for (; Qb;
          ({
            index: Lb,
            _parent: Qb
          } = Qb))
          if (Lb > -1)
            for (let Yb = Lb + bb, Vb = bb < 0 ? -1 : Qb._tree.children.length; Yb != Vb; Yb += bb) {
              let bb = Qb._tree.children[Yb];
              if (this.mode & Xb.IncludeAnonymous || bb instanceof kb || !bb.type.isAnonymous || Kb(bb)) return !1
            }
        return !0
      }
      move(bb, Lb) {
        if (Lb && this.enterChild(bb, 0, 4)) return !0;
        for (;;) {
          if (this.sibling(bb)) return !0;
          if (this.atLastNode(bb) || !this.parent()) return !1
        }
      }
      next() {
        let bb = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return this.move(1, bb)
      }
      prev() {
        let bb = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return this.move(-1, bb)
      }
      moveTo(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        for (;
          (this.from == this.to || (Lb < 1 ? this.from >= bb : this.from > bb) || (Lb > -1 ? this.to <= bb : this.to < bb)) && this.parent(););
        for (; this.enterChild(1, bb, Lb););
        return this
      }
      get node() {
        if (!this.buffer) return this._tree;
        let bb = this.bufferNode,
          Lb = null,
          Qb = 0;
        if (bb && bb.context == this.buffer) bb: for (let Yb = this.index, Vb = this.stack.length; Vb >= 0;) {
          for (let Hb = bb; Hb; Hb = Hb._parent)
            if (Hb.index == Yb) {
              if (Yb == this.index) return Hb;
              Lb = Hb, Qb = Vb + 1;
              break bb
            } Yb = this.stack[--Vb]
        }
        for (let Yb = Qb; Yb < this.stack.length; Yb++) Lb = new Pb(this.buffer, Lb, this.stack[Yb]);
        return this.bufferNode = new Pb(this.buffer, Lb, this.index)
      }
      get tree() {
        return this.buffer ? null : this._tree._tree
      }
      iterate(bb, Lb) {
        for (let Qb = 0;;) {
          let Yb = !1;
          if (this.type.isAnonymous || !1 !== bb(this)) {
            if (this.firstChild()) {
              Qb++;
              continue
            }
            this.type.isAnonymous || (Yb = !0)
          }
          for (;;) {
            if (Yb && Lb && Lb(this), Yb = this.type.isAnonymous, !Qb) return;
            if (this.nextSibling()) break;
            this.parent(), Qb--, Yb = !0
          }
        }
      }
      matchContext(bb) {
        if (!this.buffer) return xb(this.node.parent, bb);
        let {
          buffer: Lb
        } = this.buffer, {
          types: Qb
        } = Lb.set;
        for (let Yb = bb.length - 1, Vb = this.stack.length - 1; Yb >= 0; Vb--) {
          if (Vb < 0) return xb(this._tree, bb, Yb);
          let Hb = Qb[Lb.buffer[this.stack[Vb]]];
          if (!Hb.isAnonymous) {
            if (bb[Yb] && bb[Yb] != Hb.name) return !1;
            Yb--
          }
        }
        return !0
      }
    }

    function Kb(bb) {
      return bb.children.some((bb => bb instanceof kb || !bb.type.isAnonymous || Kb(bb)))
    }
    const pb = new WeakMap;

    function Mb(bb, Lb) {
      if (!bb.isAnonymous || Lb instanceof kb || Lb.type != bb) return 1;
      let Qb = pb.get(Lb);
      if (null == Qb) {
        Qb = 1;
        for (let Yb of Lb.children) {
          if (Yb.type != bb || !(Yb instanceof Gb)) {
            Qb = 1;
            break
          }
          Qb += Mb(bb, Yb)
        }
        pb.set(Lb, Qb)
      }
      return Qb
    }

    function ob(bb, Lb, Qb, Yb, Vb, Hb, Sb, rb, fb) {
      let mb = 0;
      for (let Xb = Yb; Xb < Vb; Xb++) mb += Mb(bb, Lb[Xb]);
      let Ab = Math.ceil(1.5 * mb / 8),
        Fb = [],
        wb = [];
      return function Lb(Qb, Yb, Vb, Sb, rb) {
        for (let mb = Vb; mb < Sb;) {
          let Vb = mb,
            Xb = Yb[mb],
            Gb = Mb(bb, Qb[mb]);
          for (mb++; mb < Sb; mb++) {
            let Lb = Mb(bb, Qb[mb]);
            if (Gb + Lb >= Ab) break;
            Gb += Lb
          }
          if (mb == Vb + 1) {
            if (Gb > Ab) {
              let bb = Qb[Vb];
              Lb(bb.children, bb.positions, 0, bb.children.length, Yb[Vb] + rb);
              continue
            }
            Fb.push(Qb[Vb])
          } else {
            let Lb = Yb[mb - 1] + Qb[mb - 1].length - Xb;
            Fb.push(ob(bb, Qb, Yb, Vb, mb, Xb, Lb, null, fb))
          }
          wb.push(Xb + rb - Hb)
        }
      }(Lb, Qb, Yb, Vb, 0), (rb || fb)(Fb, wb, Sb)
    }
    class jb {
      constructor() {
        this.map = new WeakMap
      }
      setBuffer(bb, Lb, Qb) {
        let Yb = this.map.get(bb);
        Yb || this.map.set(bb, Yb = new Map), Yb.set(Lb, Qb)
      }
      getBuffer(bb, Lb) {
        let Qb = this.map.get(bb);
        return Qb && Qb.get(Lb)
      }
      set(bb, Lb) {
        bb instanceof Pb ? this.setBuffer(bb.context.buffer, bb.index, Lb) : bb instanceof Nb && this.map.set(bb.tree, Lb)
      }
      get(bb) {
        return bb instanceof Pb ? this.getBuffer(bb.context.buffer, bb.index) : bb instanceof Nb ? this.map.get(bb.tree) : void 0
      }
      cursorSet(bb, Lb) {
        bb.buffer ? this.setBuffer(bb.buffer.buffer, bb.index, Lb) : this.map.set(bb.tree, Lb)
      }
      cursorGet(bb) {
        return bb.buffer ? this.getBuffer(bb.buffer.buffer, bb.index) : this.map.get(bb.tree)
      }
    }
    class Ib {
      constructor(bb, Lb, Qb, Yb) {
        let Vb = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          Hb = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        this.from = bb, this.to = Lb, this.tree = Qb, this.offset = Yb, this.open = (Vb ? 1 : 0) | (Hb ? 2 : 0)
      }
      get openStart() {
        return (1 & this.open) > 0
      }
      get openEnd() {
        return (2 & this.open) > 0
      }
      static addTree(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
          Qb = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          Yb = [new Ib(0, bb.length, bb, 0, !1, Qb)];
        for (let Vb of Lb) Vb.to > bb.length && Yb.push(Vb);
        return Yb
      }
      static applyChanges(bb, Lb) {
        let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 128;
        if (!Lb.length) return bb;
        let Yb = [],
          Vb = 1,
          Hb = bb.length ? bb[0] : null;
        for (let Sb = 0, rb = 0, fb = 0;; Sb++) {
          let mb = Sb < Lb.length ? Lb[Sb] : null,
            Ab = mb ? mb.fromA : 1e9;
          if (Ab - rb >= Qb)
            for (; Hb && Hb.from < Ab;) {
              let Lb = Hb;
              if (rb >= Lb.from || Ab <= Lb.to || fb) {
                let bb = Math.max(Lb.from, rb) - fb,
                  Qb = Math.min(Lb.to, Ab) - fb;
                Lb = bb >= Qb ? null : new Ib(bb, Qb, Lb.tree, Lb.offset + fb, Sb > 0, !!mb)
              }
              if (Lb && Yb.push(Lb), Hb.to > Ab) break;
              Hb = Vb < bb.length ? bb[Vb++] : null
            }
          if (!mb) break;
          rb = mb.toA, fb = mb.toA - mb.toB
        }
        return Yb
      }
    }
    class Eb {
      startParse(bb, Lb, Qb) {
        return "string" == typeof bb && (bb = new Ob(bb)), Qb = Qb ? Qb.length ? Qb.map((bb => new Hb(bb.from, bb.to))) : [new Hb(0, 0)] : [new Hb(0, bb.length)], this.createParse(bb, Lb || [], Qb)
      }
      parse(bb, Lb, Qb) {
        let Yb = this.startParse(bb, Lb, Qb);
        for (;;) {
          let bb = Yb.advance();
          if (bb) return bb
        }
      }
    }
    class Ob {
      constructor(bb) {
        this.string = bb
      }
      get length() {
        return this.string.length
      }
      chunk(bb) {
        return this.string.slice(bb)
      }
      get lineChunks() {
        return !1
      }
      read(bb, Lb) {
        return this.string.slice(bb, Lb)
      }
    }
    new Sb({
      perNode: !0
    })
  },
  56811: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => wb,
      d: () => fb,
      f: () => Fb,
      i: () => pb
    });
    var Yb = Qb(56805);
    let Vb = 0;
    class Hb {
      constructor(bb, Lb, Qb, Yb) {
        this.name = bb, this.set = Lb, this.base = Qb, this.modified = Yb, this.id = Vb++
      }
      toString() {
        let {
          name: bb
        } = this;
        for (let Lb of this.modified) Lb.name && (bb = `${Lb.name}(${bb})`);
        return bb
      }
      static define(bb, Lb) {
        let Qb = "string" == typeof bb ? bb : "?";
        if (bb instanceof Hb && (Lb = bb), null === Lb || void 0 === Lb ? void 0 : Lb.base) throw new Error("Can not derive from a modified tag");
        let Yb = new Hb(Qb, [], null, []);
        if (Yb.set.push(Yb), Lb)
          for (let Vb of Lb.set) Yb.set.push(Vb);
        return Yb
      }
      static defineModifier(bb) {
        let Lb = new rb(bb);
        return bb => bb.modified.indexOf(Lb) > -1 ? bb : rb.get(bb.base || bb, bb.modified.concat(Lb).sort(((bb, Lb) => bb.id - Lb.id)))
      }
    }
    let Sb = 0;
    class rb {
      constructor(bb) {
        this.name = bb, this.instances = [], this.id = Sb++
      }
      static get(bb, Lb) {
        if (!Lb.length) return bb;
        let Qb = Lb[0].instances.find((Qb => {
          return Qb.base == bb && (Yb = Lb, Vb = Qb.modified, Yb.length == Vb.length && Yb.every(((bb, Lb) => bb == Vb[Lb])));
          var Yb, Vb
        }));
        if (Qb) return Qb;
        let Yb = [],
          Vb = new Hb(bb.name, Yb, bb, Lb);
        for (let Hb of Lb) Hb.instances.push(Vb);
        let Sb = function(bb) {
          let Lb = [
            []
          ];
          for (let Qb = 0; Qb < bb.length; Qb++)
            for (let Yb = 0, Vb = Lb.length; Yb < Vb; Yb++) Lb.push(Lb[Yb].concat(bb[Qb]));
          return Lb.sort(((bb, Lb) => Lb.length - bb.length))
        }(Lb);
        for (let Hb of bb.set)
          if (!Hb.modified.length)
            for (let bb of Sb) Yb.push(rb.get(Hb, bb));
        return Vb
      }
    }

    function fb(bb) {
      let Lb = Object.create(null);
      for (let Qb in bb) {
        let Yb = bb[Qb];
        Array.isArray(Yb) || (Yb = [Yb]);
        for (let bb of Qb.split(" "))
          if (bb) {
            let Qb = [],
              Vb = 2,
              Hb = bb;
            for (let Lb = 0;;) {
              if ("..." == Hb && Lb > 0 && Lb + 3 == bb.length) {
                Vb = 1;
                break
              }
              let Yb = /^"(?:[^"\\]|\\.)*?"|[^\/!]+/.exec(Hb);
              if (!Yb) throw new RangeError("Invalid path: " + bb);
              if (Qb.push("*" == Yb[0] ? "" : '"' == Yb[0][0] ? JSON.parse(Yb[0]) : Yb[0]), Lb += Yb[0].length, Lb == bb.length) break;
              let Sb = bb[Lb++];
              if (Lb == bb.length && "!" == Sb) {
                Vb = 0;
                break
              }
              if ("/" != Sb) throw new RangeError("Invalid path: " + bb);
              Hb = bb.slice(Lb)
            }
            let Sb = Qb.length - 1,
              rb = Qb[Sb];
            if (!rb) throw new RangeError("Invalid path: " + bb);
            let fb = new Ab(Yb, Vb, Sb > 0 ? Qb.slice(0, Sb) : null);
            Lb[rb] = fb.sort(Lb[rb])
          }
      }
      return mb.add(Lb)
    }
    const mb = new Yb.l({
      combine(bb, Lb) {
        let Qb, Yb, Vb;
        for (; bb || Lb;) {
          if (!bb || Lb && bb.depth >= Lb.depth ? (Vb = Lb, Lb = Lb.next) : (Vb = bb, bb = bb.next), Qb && Qb.mode == Vb.mode && !Vb.context && !Qb.context) continue;
          let Hb = new Ab(Vb.tags, Vb.mode, Vb.context);
          Qb ? Qb.next = Hb : Yb = Hb, Qb = Hb
        }
        return Yb
      }
    });
    class Ab {
      constructor(bb, Lb, Qb, Yb) {
        this.tags = bb, this.mode = Lb, this.context = Qb, this.next = Yb
      }
      get opaque() {
        return 0 == this.mode
      }
      get inherit() {
        return 1 == this.mode
      }
      sort(bb) {
        return !bb || bb.depth < this.depth ? (this.next = bb, this) : (bb.next = this.sort(bb.next), bb)
      }
      get depth() {
        return this.context ? this.context.length : 0
      }
    }

    function Fb(bb, Lb) {
      let Qb = Object.create(null);
      for (let Hb of bb)
        if (Array.isArray(Hb.tag))
          for (let bb of Hb.tag) Qb[bb.id] = Hb.class;
        else Qb[Hb.tag.id] = Hb.class;
      let {
        scope: Yb,
        all: Vb = null
      } = Lb || {};
      return {
        style: bb => {
          let Lb = Vb;
          for (let Yb of bb)
            for (let bb of Yb.set) {
              let Yb = Qb[bb.id];
              if (Yb) {
                Lb = Lb ? Lb + " " + Yb : Yb;
                break
              }
            }
          return Lb
        },
        scope: Yb
      }
    }

    function wb(bb, Lb, Qb) {
      let Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        Vb = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : bb.length,
        Hb = new Xb(Yb, Array.isArray(Lb) ? Lb : [Lb], Qb);
      Hb.highlightRange(bb.cursor(), Yb, Vb, "", Hb.highlighters), Hb.flush(Vb)
    }
    Ab.empty = new Ab([], 2, null);
    class Xb {
      constructor(bb, Lb, Qb) {
        this.at = bb, this.highlighters = Lb, this.span = Qb, this.class = ""
      }
      startSpan(bb, Lb) {
        Lb != this.class && (this.flush(bb), bb > this.at && (this.at = bb), this.class = Lb)
      }
      flush(bb) {
        bb > this.at && this.class && this.span(this.at, bb, this.class)
      }
      highlightRange(bb, Lb, Qb, Vb, Hb) {
        let {
          type: Sb,
          from: rb,
          to: fb
        } = bb;
        if (rb >= Qb || fb <= Lb) return;
        Sb.isTop && (Hb = this.highlighters.filter((bb => !bb.scope || bb.scope(Sb))));
        let Fb = Vb,
          wb = function(bb) {
            let Lb = bb.type.prop(mb);
            for (; Lb && Lb.context && !bb.matchContext(Lb.context);) Lb = Lb.next;
            return Lb || null
          }(bb) || Ab.empty,
          Xb = function(bb, Lb) {
            let Qb = null;
            for (let Yb of bb) {
              let bb = Yb.style(Lb);
              bb && (Qb = Qb ? Qb + " " + bb : bb)
            }
            return Qb
          }(Hb, wb.tags);
        if (Xb && (Fb && (Fb += " "), Fb += Xb, 1 == wb.mode && (Vb += (Vb ? " " : "") + Xb)), this.startSpan(Math.max(Lb, rb), Fb), wb.opaque) return;
        let Gb = bb.tree && bb.tree.prop(Yb.l.mounted);
        if (Gb && Gb.overlay) {
          let Yb = bb.node.enter(Gb.overlay[0].from + rb, 1),
            Sb = this.highlighters.filter((bb => !bb.scope || bb.scope(Gb.tree.type))),
            mb = bb.firstChild();
          for (let Ab = 0, wb = rb;; Ab++) {
            let Xb = Ab < Gb.overlay.length ? Gb.overlay[Ab] : null,
              Tb = Xb ? Xb.from + rb : fb,
              kb = Math.max(Lb, wb),
              ib = Math.min(Qb, Tb);
            if (kb < ib && mb)
              for (; bb.from < ib && (this.highlightRange(bb, kb, ib, Vb, Hb), this.startSpan(Math.min(ib, bb.to), Fb), !(bb.to >= Tb) && bb.nextSibling()););
            if (!Xb || Tb > Qb) break;
            wb = Xb.to + rb, wb > Lb && (this.highlightRange(Yb.cursor(), Math.max(Lb, Xb.from + rb), Math.min(Qb, wb), "", Sb), this.startSpan(Math.min(Qb, wb), Fb))
          }
          mb && bb.parent()
        } else if (bb.firstChild()) {
          Gb && (Vb = "");
          do {
            if (!(bb.to <= Lb)) {
              if (bb.from >= Qb) break;
              this.highlightRange(bb, Lb, Qb, Vb, Hb), this.startSpan(Math.min(Qb, bb.to), Fb)
            }
          } while (bb.nextSibling());
          bb.parent()
        }
      }
    }
    const Gb = Hb.define,
      Tb = Gb(),
      kb = Gb(),
      ib = Gb(kb),
      ab = Gb(kb),
      lb = Gb(),
      Nb = Gb(lb),
      sb = Gb(lb),
      xb = Gb(),
      zb = Gb(xb),
      Pb = Gb(),
      gb = Gb(),
      Jb = Gb(),
      eb = Gb(Jb),
      Kb = Gb(),
      pb = {
        comment: Tb,
        lineComment: Gb(Tb),
        blockComment: Gb(Tb),
        docComment: Gb(Tb),
        name: kb,
        variableName: Gb(kb),
        typeName: ib,
        tagName: Gb(ib),
        propertyName: ab,
        attributeName: Gb(ab),
        className: Gb(kb),
        labelName: Gb(kb),
        namespace: Gb(kb),
        macroName: Gb(kb),
        literal: lb,
        string: Nb,
        docString: Gb(Nb),
        character: Gb(Nb),
        attributeValue: Gb(Nb),
        number: sb,
        integer: Gb(sb),
        float: Gb(sb),
        bool: Gb(lb),
        regexp: Gb(lb),
        escape: Gb(lb),
        color: Gb(lb),
        url: Gb(lb),
        keyword: Pb,
        self: Gb(Pb),
        null: Gb(Pb),
        atom: Gb(Pb),
        unit: Gb(Pb),
        modifier: Gb(Pb),
        operatorKeyword: Gb(Pb),
        controlKeyword: Gb(Pb),
        definitionKeyword: Gb(Pb),
        moduleKeyword: Gb(Pb),
        operator: gb,
        derefOperator: Gb(gb),
        arithmeticOperator: Gb(gb),
        logicOperator: Gb(gb),
        bitwiseOperator: Gb(gb),
        compareOperator: Gb(gb),
        updateOperator: Gb(gb),
        definitionOperator: Gb(gb),
        typeOperator: Gb(gb),
        controlOperator: Gb(gb),
        punctuation: Jb,
        separator: Gb(Jb),
        bracket: eb,
        angleBracket: Gb(eb),
        squareBracket: Gb(eb),
        paren: Gb(eb),
        brace: Gb(eb),
        content: xb,
        heading: zb,
        heading1: Gb(zb),
        heading2: Gb(zb),
        heading3: Gb(zb),
        heading4: Gb(zb),
        heading5: Gb(zb),
        heading6: Gb(zb),
        contentSeparator: Gb(xb),
        list: Gb(xb),
        quote: Gb(xb),
        emphasis: Gb(xb),
        strong: Gb(xb),
        link: Gb(xb),
        monospace: Gb(xb),
        strikethrough: Gb(xb),
        inserted: Gb(),
        deleted: Gb(),
        changed: Gb(),
        invalid: Gb(),
        meta: Kb,
        documentMeta: Gb(Kb),
        annotation: Gb(Kb),
        processingInstruction: Gb(Kb),
        definition: Hb.defineModifier("definition"),
        constant: Hb.defineModifier("constant"),
        function: Hb.defineModifier("function"),
        standard: Hb.defineModifier("standard"),
        local: Hb.defineModifier("local"),
        special: Hb.defineModifier("special")
      };
    for (let Mb in pb) {
      let bb = pb[Mb];
      bb instanceof Hb && (bb.name = Mb)
    }
    Fb([{
      tag: pb.link,
      class: "tok-link"
    }, {
      tag: pb.heading,
      class: "tok-heading"
    }, {
      tag: pb.emphasis,
      class: "tok-emphasis"
    }, {
      tag: pb.strong,
      class: "tok-strong"
    }, {
      tag: pb.keyword,
      class: "tok-keyword"
    }, {
      tag: pb.atom,
      class: "tok-atom"
    }, {
      tag: pb.bool,
      class: "tok-bool"
    }, {
      tag: pb.url,
      class: "tok-url"
    }, {
      tag: pb.labelName,
      class: "tok-labelName"
    }, {
      tag: pb.inserted,
      class: "tok-inserted"
    }, {
      tag: pb.deleted,
      class: "tok-deleted"
    }, {
      tag: pb.literal,
      class: "tok-literal"
    }, {
      tag: pb.string,
      class: "tok-string"
    }, {
      tag: pb.number,
      class: "tok-number"
    }, {
      tag: [pb.regexp, pb.escape, pb.special(pb.string)],
      class: "tok-string2"
    }, {
      tag: pb.variableName,
      class: "tok-variableName"
    }, {
      tag: pb.local(pb.variableName),
      class: "tok-variableName tok-local"
    }, {
      tag: pb.definition(pb.variableName),
      class: "tok-variableName tok-definition"
    }, {
      tag: pb.special(pb.variableName),
      class: "tok-variableName2"
    }, {
      tag: pb.definition(pb.propertyName),
      class: "tok-propertyName tok-definition"
    }, {
      tag: pb.typeName,
      class: "tok-typeName"
    }, {
      tag: pb.namespace,
      class: "tok-namespace"
    }, {
      tag: pb.className,
      class: "tok-className"
    }, {
      tag: pb.macroName,
      class: "tok-macroName"
    }, {
      tag: pb.propertyName,
      class: "tok-propertyName"
    }, {
      tag: pb.operator,
      class: "tok-operator"
    }, {
      tag: pb.comment,
      class: "tok-comment"
    }, {
      tag: pb.meta,
      class: "tok-meta"
    }, {
      tag: pb.invalid,
      class: "tok-invalid"
    }, {
      tag: pb.punctuation,
      class: "tok-punctuation"
    }])
  },
  56823: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => rb.g,
      d: () => Sb.t,
      g: () => Sb.G,
      i: () => Sb.K,
      l: () => rb.k,
      m: () => zQ,
      o: () => rb.K,
      s: () => rb.db
    });
    var Yb = Qb(1724),
      Vb = Qb(1722),
      Hb = Qb(73),
      Sb = Qb(56777),
      rb = Qb(56779),
      fb = Qb(56802),
      mb = Qb(56805);

    function Ab(bb, Lb) {
      return Qb => {
        let {
          state: Yb,
          dispatch: Vb
        } = Qb;
        if (Yb.readOnly) return !1;
        let Hb = bb(Lb, Yb);
        return !!Hb && (Vb(Yb.update(Hb)), !0)
      }
    }
    const Fb = Ab(ib, 0),
      wb = Ab(kb, 0),
      Xb = Ab(((bb, Lb) => kb(bb, Lb, function(bb) {
        let Lb = [];
        for (let Qb of bb.selection.mk) {
          let Yb = bb.doc.lineAt(Qb.from),
            Vb = Qb.to <= Yb.to ? Yb : bb.doc.lineAt(Qb.to);
          Vb.from > Yb.from && Vb.from == Qb.to && (Vb = Qb.to == Yb.to + 1 ? Yb : bb.doc.lineAt(Qb.to - 1));
          let Hb = Lb.length - 1;
          Hb >= 0 && Lb[Hb].to > Yb.from ? Lb[Hb].to = Vb.to : Lb.push({
            from: Yb.from + /^\s*/.exec(Yb.text)[0].length,
            to: Vb.to
          })
        }
        return Lb
      }(Lb))), 0);

    function Gb(bb, Lb) {
      let Qb = bb.languageDataAt("commentTokens", Lb, 1);
      return Qb.length ? Qb[0] : {}
    }
    const Tb = 50;

    function kb(bb, Lb) {
      let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Lb.selection.mk,
        Yb = Qb.map((bb => Gb(Lb, bb.from).block));
      if (!Yb.every((bb => bb))) return null;
      let Vb = Qb.map(((bb, Qb) => function(bb, Lb, Qb, Yb) {
        let Vb, Hb, {
            open: Sb,
            close: rb
          } = Lb,
          fb = bb.sliceDoc(Qb - Tb, Qb),
          mb = bb.sliceDoc(Yb, Yb + Tb),
          Ab = /\s*$/.exec(fb)[0].length,
          Fb = /^\s*/.exec(mb)[0].length,
          wb = fb.length - Ab;
        if (fb.slice(wb - Sb.length, wb) == Sb && mb.slice(Fb, Fb + rb.length) == rb) return {
          open: {
            pos: Qb - Ab,
            margin: Ab && 1
          },
          close: {
            pos: Yb + Fb,
            margin: Fb && 1
          }
        };
        Yb - Qb <= 2 * Tb ? Vb = Hb = bb.sliceDoc(Qb, Yb) : (Vb = bb.sliceDoc(Qb, Qb + Tb), Hb = bb.sliceDoc(Yb - Tb, Yb));
        let Xb = /^\s*/.exec(Vb)[0].length,
          Gb = /\s*$/.exec(Hb)[0].length,
          kb = Hb.length - Gb - rb.length;
        return Vb.slice(Xb, Xb + Sb.length) == Sb && Hb.slice(kb, kb + rb.length) == rb ? {
          open: {
            pos: Qb + Xb + Sb.length,
            margin: /\s/.test(Vb.charAt(Xb + Sb.length)) ? 1 : 0
          },
          close: {
            pos: Yb - Gb - rb.length,
            margin: /\s/.test(Hb.charAt(kb - 1)) ? 1 : 0
          }
        } : null
      }(Lb, Yb[Qb], bb.from, bb.to)));
      if (2 != bb && !Vb.every((bb => bb))) return {
        changes: Lb.changes(Qb.map(((bb, Lb) => Vb[Lb] ? [] : [{
          from: bb.from,
          insert: Yb[Lb].open + " "
        }, {
          from: bb.to,
          insert: " " + Yb[Lb].close
        }])))
      };
      if (1 != bb && Vb.some((bb => bb))) {
        let bb = [];
        for (let Lb, Qb = 0; Qb < Vb.length; Qb++)
          if (Lb = Vb[Qb]) {
            let Vb = Yb[Qb],
              {
                open: Hb,
                close: Sb
              } = Lb;
            bb.push({
              from: Hb.pos - Vb.open.length,
              to: Hb.pos + Hb.margin
            }, {
              from: Sb.pos - Sb.margin,
              to: Sb.pos + Vb.close.length
            })
          } return {
          changes: bb
        }
      }
      return null
    }

    function ib(bb, Lb) {
      let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Lb.selection.mk,
        Yb = [],
        Vb = -1;
      bb: for (let {
          from: Hb,
          to: Sb
        }
        of Qb) {
        let bb, Qb = Yb.length,
          rb = 1e9;
        for (let fb = Hb; fb <= Sb;) {
          let Qb = Lb.doc.lineAt(fb);
          if (void 0 == bb && (bb = Gb(Lb, Qb.from).line, !bb)) continue bb;
          if (Qb.from > Vb && (Hb == Sb || Sb > Qb.from)) {
            Vb = Qb.from;
            let Lb = /^\s*/.exec(Qb.text)[0].length,
              Hb = Lb == Qb.length,
              Sb = Qb.text.slice(Lb, Lb + bb.length) == bb ? Lb : -1;
            Lb < Qb.text.length && Lb < rb && (rb = Lb), Yb.push({
              line: Qb,
              comment: Sb,
              token: bb,
              indent: Lb,
              empty: Hb,
              single: !1
            })
          }
          fb = Qb.to + 1
        }
        if (rb < 1e9)
          for (let Lb = Qb; Lb < Yb.length; Lb++) Yb[Lb].indent < Yb[Lb].line.text.length && (Yb[Lb].indent = rb);
        Yb.length == Qb + 1 && (Yb[Qb].single = !0)
      }
      if (2 != bb && Yb.some((bb => bb.comment < 0 && (!bb.empty || bb.single)))) {
        let bb = [];
        for (let {
            line: Lb,
            token: Vb,
            indent: Hb,
            empty: Sb,
            single: rb
          }
          of Yb) !rb && Sb || bb.push({
          from: Lb.from + Hb,
          insert: Vb + " "
        });
        let Qb = Lb.changes(bb);
        return {
          changes: Qb,
          selection: Lb.selection.map(Qb, 1)
        }
      }
      if (1 != bb && Yb.some((bb => bb.comment >= 0))) {
        let bb = [];
        for (let {
            line: Lb,
            comment: Qb,
            token: Vb
          }
          of Yb)
          if (Qb >= 0) {
            let Yb = Lb.from + Qb,
              Hb = Yb + Vb.length;
            " " == Lb.text[Hb - Lb.from] && Hb++, bb.push({
              from: Yb,
              to: Hb
            })
          } return {
          changes: bb
        }
      }
      return null
    }
    const ab = Sb.b.define(),
      lb = Sb.b.define(),
      Nb = Sb.r.define(),
      sb = Sb.r.define({
        combine: bb => (0, Sb._)(bb, {
          minDepth: 100,
          newGroupDelay: 500,
          joinToEvent: (bb, Lb) => Lb
        }, {
          minDepth: Math.max,
          newGroupDelay: Math.min,
          joinToEvent: (bb, Lb) => (Qb, Yb) => bb(Qb, Yb) || Lb(Qb, Yb)
        })
      }),
      xb = Sb.K.define({
        create: () => tb.empty,
        update(bb, Lb) {
          let Qb = Lb.state.facet(sb),
            Yb = Lb.annotation(ab);
          if (Yb) {
            let Vb = Kb.fromTransaction(Lb, Yb.selection),
              Hb = Yb.side,
              Sb = 0 == Hb ? bb.undone : bb.done;
            return Sb = Vb ? pb(Sb, Sb.length, Qb.minDepth, Vb) : Ib(Sb, Lb.startState.selection), new tb(0 == Hb ? Yb.rest : Sb, 0 == Hb ? Sb : Yb.rest)
          }
          let Vb = Lb.annotation(lb);
          if ("full" != Vb && "before" != Vb || (bb = bb.isolate()), !1 === Lb.annotation(Sb.O.addToHistory)) return Lb.changes.empty ? bb : bb.addMapping(Lb.changes.desc);
          let Hb = Kb.fromTransaction(Lb),
            rb = Lb.annotation(Sb.O.time),
            fb = Lb.annotation(Sb.O.userEvent);
          return Hb ? bb = bb.addChanges(Hb, rb, fb, Qb, Lb) : Lb.selection && (bb = bb.addSelection(Lb.startState.selection, rb, fb, Qb.newGroupDelay)), "full" != Vb && "after" != Vb || (bb = bb.isolate()), bb
        },
        toJSON: bb => ({
          done: bb.done.map((bb => bb.toJSON())),
          undone: bb.undone.map((bb => bb.toJSON()))
        }),
        fromJSON: bb => new tb(bb.done.map(Kb.fromJSON), bb.undone.map(Kb.fromJSON))
      });

    function zb(bb, Lb) {
      return function(Qb) {
        let {
          state: Yb,
          dispatch: Vb
        } = Qb;
        if (!Lb && Yb.readOnly) return !1;
        let Hb = Yb.field(xb, !1);
        if (!Hb) return !1;
        let Sb = Hb.pop(bb, Yb, Lb);
        return !!Sb && (Vb(Sb), !0)
      }
    }
    const Pb = zb(0, !1),
      gb = zb(1, !1),
      Jb = zb(0, !0),
      eb = zb(1, !0);
    class Kb {
      constructor(bb, Lb, Qb, Yb, Vb) {
        this.changes = bb, this.effects = Lb, this.mapped = Qb, this.startSelection = Yb, this.selectionsAfter = Vb
      }
      setSelAfter(bb) {
        return new Kb(this.changes, this.effects, this.mapped, this.startSelection, bb)
      }
      toJSON() {
        var bb, Lb, Qb;
        return {
          changes: null === (bb = this.changes) || void 0 === bb ? void 0 : bb.toJSON(),
          mapped: null === (Lb = this.mapped) || void 0 === Lb ? void 0 : Lb.toJSON(),
          startSelection: null === (Qb = this.startSelection) || void 0 === Qb ? void 0 : Qb.toJSON(),
          selectionsAfter: this.selectionsAfter.map((bb => bb.toJSON()))
        }
      }
      static fromJSON(bb) {
        return new Kb(bb.changes && Sb.ChangeSet.fromJSON(bb.changes), [], bb.mapped && Sb.d.fromJSON(bb.mapped), bb.startSelection && Sb.l.fromJSON(bb.startSelection), bb.selectionsAfter.map(Sb.l.fromJSON))
      }
      static fromTransaction(bb, Lb) {
        let Qb = ob;
        for (let Yb of bb.startState.facet(Nb)) {
          let Lb = Yb(bb);
          Lb.length && (Qb = Qb.concat(Lb))
        }
        return !Qb.length && bb.changes.empty ? null : new Kb(bb.changes.invert(bb.startState.doc), Qb, void 0, Lb || bb.startState.selection, ob)
      }
      static selection(bb) {
        return new Kb(void 0, ob, void 0, void 0, bb)
      }
    }

    function pb(bb, Lb, Qb, Yb) {
      let Vb = Lb + 1 > Qb + 20 ? Lb - Qb - 1 : 0,
        Hb = bb.slice(Vb, Lb);
      return Hb.push(Yb), Hb
    }

    function Mb(bb, Lb) {
      return bb.length ? Lb.length ? bb.concat(Lb) : bb : Lb
    }
    const ob = [],
      jb = 200;

    function Ib(bb, Lb) {
      if (bb.length) {
        let Qb = bb[bb.length - 1],
          Yb = Qb.selectionsAfter.slice(Math.max(0, Qb.selectionsAfter.length - jb));
        return Yb.length && Yb[Yb.length - 1].eq(Lb) ? bb : (Yb.push(Lb), pb(bb, bb.length - 1, 1e9, Qb.setSelAfter(Yb)))
      }
      return [Kb.selection([Lb])]
    }

    function Eb(bb) {
      let Lb = bb[bb.length - 1],
        Qb = bb.slice();
      return Qb[bb.length - 1] = Lb.setSelAfter(Lb.selectionsAfter.slice(0, Lb.selectionsAfter.length - 1)), Qb
    }

    function Ob(bb, Lb) {
      if (!bb.length) return bb;
      let Qb = bb.length,
        Yb = ob;
      for (; Qb;) {
        let Vb = Bb(bb[Qb - 1], Lb, Yb);
        if (Vb.changes && !Vb.changes.empty || Vb.effects.length) {
          let Lb = bb.slice(0, Qb);
          return Lb[Qb - 1] = Vb, Lb
        }
        Lb = Vb.mapped, Qb--, Yb = Vb.selectionsAfter
      }
      return Yb.length ? [Kb.selection(Yb)] : ob
    }

    function Bb(bb, Lb, Qb) {
      let Yb = Mb(bb.selectionsAfter.length ? bb.selectionsAfter.map((bb => bb.map(Lb))) : ob, Qb);
      if (!bb.changes) return Kb.selection(Yb);
      let Vb = bb.changes.map(Lb),
        Hb = Lb.mapDesc(bb.changes, !0),
        rb = bb.mapped ? bb.mapped.composeDesc(Hb) : Hb;
      return new Kb(Vb, Sb.G.mapEffects(bb.effects, Lb), rb, bb.startSelection.map(Hb), Yb)
    }
    const hb = /^(input\.type|delete)($|\.)/;
    class tb {
      constructor(bb, Lb) {
        let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : void 0;
        this.done = bb, this.undone = Lb, this.prevTime = Qb, this.prevUserEvent = Yb
      }
      isolate() {
        return this.prevTime ? new tb(this.done, this.undone) : this
      }
      addChanges(bb, Lb, Qb, Yb, Vb) {
        let Hb = this.done,
          rb = Hb[Hb.length - 1];
        return Hb = rb && rb.changes && !rb.changes.empty && bb.changes && (!Qb || hb.test(Qb)) && (!rb.selectionsAfter.length && Lb - this.prevTime < Yb.newGroupDelay && Yb.joinToEvent(Vb, function(bb, Lb) {
          let Qb = [],
            Yb = !1;
          return bb.iterChangedRanges(((bb, Lb) => Qb.push(bb, Lb))), Lb.iterChangedRanges(((bb, Lb, Vb, Hb) => {
            for (let Sb = 0; Sb < Qb.length;) {
              let bb = Qb[Sb++],
                Lb = Qb[Sb++];
              Hb >= bb && Vb <= Lb && (Yb = !0)
            }
          })), Yb
        }(rb.changes, bb.changes)) || "input.type.compose" == Qb) ? pb(Hb, Hb.length - 1, Yb.minDepth, new Kb(bb.changes.compose(rb.changes), Mb(Sb.G.mapEffects(bb.effects, rb.changes), rb.effects), rb.mapped, rb.startSelection, ob)) : pb(Hb, Hb.length, Yb.minDepth, bb), new tb(Hb, ob, Lb, Qb)
      }
      addSelection(bb, Lb, Qb, Yb) {
        let Vb = this.done.length ? this.done[this.done.length - 1].selectionsAfter : ob;
        return Vb.length > 0 && Lb - this.prevTime < Yb && Qb == this.prevUserEvent && Qb && /^select($|\.)/.test(Qb) && (Hb = Vb[Vb.length - 1], Sb = bb, Hb.mk.length == Sb.mk.length && 0 === Hb.mk.filter(((bb, Lb) => bb.empty != Sb.mk[Lb].empty)).length) ? this : new tb(Ib(this.done, bb), this.undone, Lb, Qb);
        var Hb, Sb
      }
      addMapping(bb) {
        return new tb(Ob(this.done, bb), Ob(this.undone, bb), this.prevTime, this.prevUserEvent)
      }
      pop(bb, Lb, Qb) {
        let Yb = 0 == bb ? this.done : this.undone;
        if (0 == Yb.length) return null;
        let Vb = Yb[Yb.length - 1],
          Hb = Vb.selectionsAfter[0] || (Vb.startSelection ? Vb.startSelection.map(Vb.changes.invertedDesc, 1) : Lb.selection);
        if (Qb && Vb.selectionsAfter.length) return Lb.update({
          selection: Vb.selectionsAfter[Vb.selectionsAfter.length - 1],
          annotations: ab.of({
            side: bb,
            rest: Eb(Yb),
            selection: Hb
          }),
          userEvent: 0 == bb ? "select.undo" : "select.redo",
          scrollIntoView: !0
        });
        if (Vb.changes) {
          let Qb = 1 == Yb.length ? ob : Yb.slice(0, Yb.length - 1);
          return Vb.mapped && (Qb = Ob(Qb, Vb.mapped)), Lb.update({
            changes: Vb.changes,
            selection: Vb.startSelection,
            effects: Vb.effects,
            annotations: ab.of({
              side: bb,
              rest: Qb,
              selection: Hb
            }),
            filter: !1,
            userEvent: 0 == bb ? "undo" : "redo",
            scrollIntoView: !0
          })
        }
        return null
      }
    }
    tb.empty = new tb(ob, ob);
    const Cb = [{
      key: "Mod-z",
      run: Pb,
      preventDefault: !0
    }, {
      key: "Mod-y",
      mac: "Mod-Shift-z",
      run: gb,
      preventDefault: !0
    }, {
      linux: "Ctrl-Shift-z",
      run: gb,
      preventDefault: !0
    }, {
      key: "Mod-u",
      run: Jb,
      preventDefault: !0
    }, {
      key: "Alt-u",
      mac: "Mod-Shift-u",
      run: eb,
      preventDefault: !0
    }];

    function qb(bb, Lb) {
      return Sb.l.create(bb.mk.map(Lb), bb.mainIndex)
    }

    function ub(bb, Lb) {
      return bb.update({
        selection: Lb,
        scrollIntoView: !0,
        userEvent: "select"
      })
    }

    function cb(bb, Lb) {
      let {
        state: Qb,
        dispatch: Yb
      } = bb, Vb = qb(Qb.selection, Lb);
      return !Vb.eq(Qb.selection, !0) && (Yb(ub(Qb, Vb)), !0)
    }

    function yb(bb, Lb) {
      return Sb.l.cursor(Lb ? bb.to : bb.from)
    }

    function Wb(bb, Lb) {
      return cb(bb, (Qb => Qb.empty ? bb.moveByChar(Qb, Lb) : yb(Qb, Lb)))
    }

    function Db(bb) {
      return bb.textDirectionAt(bb.state.selection.main.head) == rb.f.LTR
    }
    const Ub = bb => Wb(bb, !Db(bb)),
      Zb = bb => Wb(bb, Db(bb));

    function nb(bb, Lb) {
      return cb(bb, (Qb => Qb.empty ? bb.moveByGroup(Qb, Lb) : yb(Qb, Lb)))
    }
    "undefined" != typeof Intl && Intl.Segmenter;

    function vb(bb, Lb, Qb) {
      if (Lb.type.prop(Qb)) return !0;
      let Yb = Lb.to - Lb.from;
      return Yb && (Yb > 2 || /[^\s,.;:]/.test(bb.sliceDoc(Lb.from, Lb.to))) || Lb.firstChild
    }

    function Rb(bb, Lb, Qb) {
      let Yb, Vb, Hb = (0, fb._)(bb).resolveInner(Lb.head),
        rb = Qb ? mb.l.closedBy : mb.l.openedBy;
      for (let Sb = Lb.head;;) {
        let Lb = Qb ? Hb.childAfter(Sb) : Hb.childBefore(Sb);
        if (!Lb) break;
        vb(bb, Lb, rb) ? Hb = Lb : Sb = Qb ? Lb.to : Lb.from
      }
      return Vb = Hb.type.prop(rb) && (Yb = Qb ? (0, fb.S)(bb, Hb.from, 1) : (0, fb.S)(bb, Hb.to, -1)) && Yb.matched ? Qb ? Yb.end.to : Yb.end.from : Qb ? Hb.to : Hb.from, Sb.l.cursor(Vb, Qb ? -1 : 1)
    }

    function db(bb, Lb) {
      return cb(bb, (Qb => {
        if (!Qb.empty) return yb(Qb, Lb);
        let Yb = bb.moveVertically(Qb, Lb);
        return Yb.head != Qb.head ? Yb : bb.moveToLineBoundary(Qb, Lb)
      }))
    }
    const bL = bb => db(bb, !1),
      LL = bb => db(bb, !0);

    function QL(bb) {
      let Lb, Qb = bb.scrollDOM.clientHeight < bb.scrollDOM.scrollHeight - 2,
        Yb = 0,
        Vb = 0;
      if (Qb) {
        for (let Lb of bb.state.facet(rb.g.scrollMargins)) {
          let Qb = Lb(bb);
          (null === Qb || void 0 === Qb ? void 0 : Qb.top) && (Yb = Math.max(null === Qb || void 0 === Qb ? void 0 : Qb.top, Yb)), (null === Qb || void 0 === Qb ? void 0 : Qb.bottom) && (Vb = Math.max(null === Qb || void 0 === Qb ? void 0 : Qb.bottom, Vb))
        }
        Lb = bb.scrollDOM.clientHeight - Yb - Vb
      } else Lb = (bb.dom.ownerDocument.defaultView || window).innerHeight;
      return {
        marginTop: Yb,
        marginBottom: Vb,
        selfScroll: Qb,
        height: Math.max(bb.defaultLineHeight, Lb - 5)
      }
    }

    function YL(bb, Lb) {
      let Qb, Yb = QL(bb),
        {
          state: Vb
        } = bb,
        Hb = qb(Vb.selection, (Qb => Qb.empty ? bb.moveVertically(Qb, Lb, Yb.height) : yb(Qb, Lb)));
      if (Hb.eq(Vb.selection)) return !1;
      if (Yb.selfScroll) {
        let Lb = bb.coordsAtPos(Vb.selection.main.head),
          Sb = bb.scrollDOM.getBoundingClientRect(),
          fb = Sb.top + Yb.marginTop,
          mb = Sb.bottom - Yb.marginBottom;
        Lb && Lb.top > fb && Lb.bottom < mb && (Qb = rb.g.scrollIntoView(Hb.main.head, {
          y: "start",
          yMargin: Lb.top - fb
        }))
      }
      return bb.dispatch(ub(Vb, Hb), {
        effects: Qb
      }), !0
    }
    const VL = bb => YL(bb, !1),
      HL = bb => YL(bb, !0);

    function SL(bb, Lb, Qb) {
      let Yb = bb.lineBlockAt(Lb.head),
        Vb = bb.moveToLineBoundary(Lb, Qb);
      if (Vb.head == Lb.head && Vb.head != (Qb ? Yb.to : Yb.from) && (Vb = bb.moveToLineBoundary(Lb, Qb, !1)), !Qb && Vb.head == Yb.from && Yb.length) {
        let Qb = /^\s*/.exec(bb.state.sliceDoc(Yb.from, Math.min(Yb.from + 100, Yb.to)))[0].length;
        Qb && Lb.head != Yb.from + Qb && (Vb = Sb.l.cursor(Yb.from + Qb))
      }
      return Vb
    }

    function rL(bb, Lb, Qb) {
      let Yb = !1,
        Vb = qb(bb.selection, (Lb => {
          let Vb = (0, fb.S)(bb, Lb.head, -1) || (0, fb.S)(bb, Lb.head, 1) || Lb.head > 0 && (0, fb.S)(bb, Lb.head - 1, 1) || Lb.head < bb.doc.length && (0, fb.S)(bb, Lb.head + 1, -1);
          if (!Vb || !Vb.end) return Lb;
          Yb = !0;
          let Hb = Vb.start.from == Lb.head ? Vb.end.to : Vb.end.from;
          return Qb ? Sb.l.range(Lb.anchor, Hb) : Sb.l.cursor(Hb)
        }));
      return !!Yb && (Lb(ub(bb, Vb)), !0)
    }

    function fL(bb, Lb) {
      let Qb = qb(bb.state.selection, (bb => {
        let Qb = Lb(bb);
        return Sb.l.range(bb.anchor, Qb.head, Qb.goalColumn, Qb.bidiLevel || void 0, Qb.assoc)
      }));
      return !Qb.eq(bb.state.selection) && (bb.dispatch(ub(bb.state, Qb)), !0)
    }

    function mL(bb, Lb) {
      return fL(bb, (Qb => bb.moveByChar(Qb, Lb)))
    }
    const AL = bb => mL(bb, !Db(bb)),
      FL = bb => mL(bb, Db(bb));

    function wL(bb, Lb) {
      return fL(bb, (Qb => bb.moveByGroup(Qb, Lb)))
    }

    function XL(bb, Lb) {
      return fL(bb, (Qb => bb.moveVertically(Qb, Lb)))
    }
    const GL = bb => XL(bb, !1),
      TL = bb => XL(bb, !0);

    function kL(bb, Lb) {
      return fL(bb, (Qb => bb.moveVertically(Qb, Lb, QL(bb).height)))
    }
    const iL = bb => kL(bb, !1),
      aL = bb => kL(bb, !0),
      lL = bb => {
        let {
          state: Lb,
          dispatch: Qb
        } = bb;
        return Qb(ub(Lb, {
          anchor: 0
        })), !0
      },
      NL = bb => {
        let {
          state: Lb,
          dispatch: Qb
        } = bb;
        return Qb(ub(Lb, {
          anchor: Lb.doc.length
        })), !0
      },
      sL = bb => {
        let {
          state: Lb,
          dispatch: Qb
        } = bb;
        return Qb(ub(Lb, {
          anchor: Lb.selection.main.anchor,
          head: 0
        })), !0
      },
      xL = bb => {
        let {
          state: Lb,
          dispatch: Qb
        } = bb;
        return Qb(ub(Lb, {
          anchor: Lb.selection.main.anchor,
          head: Lb.doc.length
        })), !0
      };

    function zL(bb, Lb) {
      let {
        state: Qb
      } = bb, Yb = Qb.selection, Vb = Qb.selection.mk.slice();
      for (let Hb of Qb.selection.mk) {
        let Yb = Qb.doc.lineAt(Hb.head);
        if (Lb ? Yb.to < bb.state.doc.length : Yb.from > 0)
          for (let Qb = Hb;;) {
            let Hb = bb.moveVertically(Qb, Lb);
            if (Hb.head < Yb.from || Hb.head > Yb.to) {
              Vb.some((bb => bb.head == Hb.head)) || Vb.push(Hb);
              break
            }
            if (Hb.head == Qb.head) break;
            Qb = Hb
          }
      }
      return Vb.length != Yb.mk.length && (bb.dispatch(ub(Qb, Sb.l.create(Vb, Vb.length - 1))), !0)
    }

    function PL(bb, Lb) {
      if (bb.state.readOnly) return !1;
      let Qb = "delete.selection",
        {
          state: Yb
        } = bb,
        Vb = Yb.changeByRange((Yb => {
          let {
            from: Vb,
            to: Hb
          } = Yb;
          if (Vb == Hb) {
            let Sb = Lb(Yb);
            Sb < Vb ? (Qb = "delete.backward", Sb = gL(bb, Sb, !1)) : Sb > Vb && (Qb = "delete.forward", Sb = gL(bb, Sb, !0)), Vb = Math.min(Vb, Sb), Hb = Math.max(Hb, Sb)
          } else Vb = gL(bb, Vb, !1), Hb = gL(bb, Hb, !0);
          return Vb == Hb ? {
            range: Yb
          } : {
            changes: {
              from: Vb,
              to: Hb
            },
            range: Sb.l.cursor(Vb, Vb < Yb.head ? -1 : 1)
          }
        }));
      return !Vb.changes.empty && (bb.dispatch(Yb.update(Vb, {
        scrollIntoView: !0,
        userEvent: Qb,
        effects: "delete.selection" == Qb ? rb.g.announce.of(Yb.phrase("Selection deleted")) : void 0
      })), !0)
    }

    function gL(bb, Lb, Qb) {
      if (bb instanceof rb.g)
        for (let Yb of bb.state.facet(rb.g.atomicRanges).map((Lb => Lb(bb)))) Yb.between(Lb, Lb, ((bb, Yb) => {
          bb < Lb && Yb > Lb && (Lb = Qb ? Yb : bb)
        }));
      return Lb
    }
    const JL = (bb, Lb, Qb) => PL(bb, (Yb => {
        let Vb, Hb, rb = Yb.from,
          {
            state: mb
          } = bb,
          Ab = mb.doc.lineAt(rb);
        if (Qb && !Lb && rb > Ab.from && rb < Ab.from + 200 && !/[^ \t]/.test(Vb = Ab.text.slice(0, rb - Ab.from))) {
          if ("\t" == Vb[Vb.length - 1]) return rb - 1;
          let bb = (0, Sb.cb)(Vb, mb.tabSize) % (0, fb.G)(mb) || (0, fb.G)(mb);
          for (let Lb = 0; Lb < bb && " " == Vb[Vb.length - 1 - Lb]; Lb++) rb--;
          Hb = rb
        } else Hb = (0, Sb.fb)(Ab.text, rb - Ab.from, Lb, Lb) + Ab.from, Hb == rb && Ab.number != (Lb ? mb.doc.lines : 1) ? Hb += Lb ? 1 : -1 : !Lb && /[\ufe00-\ufe0f]/.test(Ab.text.slice(Hb - Ab.from, rb - Ab.from)) && (Hb = (0, Sb.fb)(Ab.text, Hb - Ab.from, !1, !1) + Ab.from);
        return Hb
      })),
      eL = bb => JL(bb, !1, !0),
      KL = bb => JL(bb, !0, !1),
      pL = (bb, Lb) => PL(bb, (Qb => {
        let Yb = Qb.head,
          {
            state: Vb
          } = bb,
          Hb = Vb.doc.lineAt(Yb),
          rb = Vb.charCategorizer(Yb);
        for (let bb = null;;) {
          if (Yb == (Lb ? Hb.to : Hb.from)) {
            Yb == Qb.head && Hb.number != (Lb ? Vb.doc.lines : 1) && (Yb += Lb ? 1 : -1);
            break
          }
          let fb = (0, Sb.fb)(Hb.text, Yb - Hb.from, Lb) + Hb.from,
            mb = Hb.text.slice(Math.min(Yb, fb) - Hb.from, Math.max(Yb, fb) - Hb.from),
            Ab = rb(mb);
          if (null != bb && Ab != bb) break;
          " " == mb && Yb == Qb.head || (bb = Ab), Yb = fb
        }
        return Yb
      })),
      ML = bb => pL(bb, !1);

    function oL(bb) {
      let Lb = [],
        Qb = -1;
      for (let Yb of bb.selection.mk) {
        let Vb = bb.doc.lineAt(Yb.from),
          Hb = bb.doc.lineAt(Yb.to);
        if (Yb.empty || Yb.to != Hb.from || (Hb = bb.doc.lineAt(Yb.to - 1)), Qb >= Vb.number) {
          let bb = Lb[Lb.length - 1];
          bb.to = Hb.to, bb.mk.push(Yb)
        } else Lb.push({
          from: Vb.from,
          to: Hb.to,
          mk: [Yb]
        });
        Qb = Hb.number + 1
      }
      return Lb
    }

    function jL(bb, Lb, Qb) {
      if (bb.readOnly) return !1;
      let Yb = [],
        Vb = [];
      for (let Hb of oL(bb)) {
        if (Qb ? Hb.to == bb.doc.length : 0 == Hb.from) continue;
        let Lb = bb.doc.lineAt(Qb ? Hb.to + 1 : Hb.from - 1),
          rb = Lb.length + 1;
        if (Qb) {
          Yb.push({
            from: Hb.to,
            to: Lb.to
          }, {
            from: Hb.from,
            insert: Lb.text + bb.lineBreak
          });
          for (let Lb of Hb.mk) Vb.push(Sb.l.range(Math.min(bb.doc.length, Lb.anchor + rb), Math.min(bb.doc.length, Lb.head + rb)))
        } else {
          Yb.push({
            from: Lb.from,
            to: Hb.from
          }, {
            from: Hb.to,
            insert: bb.lineBreak + Lb.text
          });
          for (let bb of Hb.mk) Vb.push(Sb.l.range(bb.anchor - rb, bb.head - rb))
        }
      }
      return !!Yb.length && (Lb(bb.update({
        changes: Yb,
        scrollIntoView: !0,
        selection: Sb.l.create(Vb, bb.selection.mainIndex),
        userEvent: "move.line"
      })), !0)
    }

    function IL(bb, Lb, Qb) {
      if (bb.readOnly) return !1;
      let Yb = [];
      for (let Hb of oL(bb)) Qb ? Yb.push({
        from: Hb.from,
        insert: bb.doc.slice(Hb.from, Hb.to) + bb.lineBreak
      }) : Yb.push({
        from: Hb.to,
        insert: bb.lineBreak + bb.doc.slice(Hb.from, Hb.to)
      });
      let Vb = bb.changes(Yb);
      return Lb(bb.update({
        changes: Vb,
        selection: bb.selection.map(Vb, Qb ? 1 : -1),
        scrollIntoView: !0,
        userEvent: "input.copyline"
      })), !0
    }
    const EL = OL(!1);

    function OL(bb) {
      return Lb => {
        let {
          state: Qb,
          dispatch: Yb
        } = Lb;
        if (Qb.readOnly) return !1;
        let Vb = Qb.changeByRange((Lb => {
          let {
            from: Yb,
            to: Vb
          } = Lb, Hb = Qb.doc.lineAt(Yb), rb = !bb && Yb == Vb && function(bb, Lb) {
            if (/\(\)|\[\]|\{\}/.test(bb.sliceDoc(Lb - 1, Lb + 1))) return {
              from: Lb,
              to: Lb
            };
            let Qb, Yb = (0, fb._)(bb).resolveInner(Lb),
              Vb = Yb.childBefore(Lb),
              Hb = Yb.childAfter(Lb);
            return Vb && Hb && Vb.to <= Lb && Hb.from >= Lb && (Qb = Vb.type.prop(mb.l.closedBy)) && Qb.indexOf(Hb.name) > -1 && bb.doc.lineAt(Vb.to).from == bb.doc.lineAt(Hb.from).from && !/\S/.test(bb.sliceDoc(Vb.to, Hb.from)) ? {
              from: Vb.to,
              to: Hb.from
            } : null
          }(Qb, Yb);
          bb && (Yb = Vb = (Vb <= Hb.to ? Hb : Qb.doc.lineAt(Vb)).to);
          let Ab = new fb.f(Qb, {
              simulateBreak: Yb,
              simulateDoubleBreak: !!rb
            }),
            Fb = (0, fb.J)(Ab, Yb);
          for (null == Fb && (Fb = (0, Sb.cb)(/^\s*/.exec(Qb.doc.lineAt(Yb).text)[0], Qb.tabSize)); Vb < Hb.to && /\s/.test(Hb.text[Vb - Hb.from]);) Vb++;
          rb ? ({
            from: Yb,
            to: Vb
          } = rb) : Yb > Hb.from && Yb < Hb.from + 100 && !/\S/.test(Hb.text.slice(0, Yb)) && (Yb = Hb.from);
          let wb = ["", (0, fb.N)(Qb, Fb)];
          return rb && wb.push((0, fb.N)(Qb, Ab.lineIndent(Hb.from, -1))), {
            changes: {
              from: Yb,
              to: Vb,
              insert: Sb.N.of(wb)
            },
            range: Sb.l.cursor(Yb + 1 + wb[1].length)
          }
        }));
        return Yb(Qb.update(Vb, {
          scrollIntoView: !0,
          userEvent: "input"
        })), !0
      }
    }

    function BL(bb, Lb) {
      let Qb = -1;
      return bb.changeByRange((Yb => {
        let Vb = [];
        for (let Sb = Yb.from; Sb <= Yb.to;) {
          let Hb = bb.doc.lineAt(Sb);
          Hb.number > Qb && (Yb.empty || Yb.to > Hb.from) && (Lb(Hb, Vb, Yb), Qb = Hb.number), Sb = Hb.to + 1
        }
        let Hb = bb.changes(Vb);
        return {
          changes: Vb,
          range: Sb.l.range(Hb.mapPos(Yb.anchor, 1), Hb.mapPos(Yb.head, 1))
        }
      }))
    }
    const hL = bb => {
        let {
          state: Lb,
          dispatch: Qb
        } = bb;
        return !Lb.readOnly && (Qb(Lb.update(BL(Lb, ((bb, Qb) => {
          Qb.push({
            from: bb.from,
            insert: Lb.facet(fb.R)
          })
        })), {
          userEvent: "input.indent"
        })), !0)
      },
      tL = bb => {
        let {
          state: Lb,
          dispatch: Qb
        } = bb;
        return !Lb.readOnly && (Qb(Lb.update(BL(Lb, ((bb, Qb) => {
          let Yb = /^\s*/.exec(bb.text)[0];
          if (!Yb) return;
          let Vb = (0, Sb.cb)(Yb, Lb.tabSize),
            Hb = 0,
            rb = (0, fb.N)(Lb, Math.max(0, Vb - (0, fb.G)(Lb)));
          for (; Hb < Yb.length && Hb < rb.length && Yb.charCodeAt(Hb) == rb.charCodeAt(Hb);) Hb++;
          Qb.push({
            from: bb.from + Hb,
            to: bb.from + Yb.length,
            insert: rb.slice(Hb)
          })
        })), {
          userEvent: "delete.dedent"
        })), !0)
      },
      CL = [{
        key: "Alt-ArrowLeft",
        mac: "Ctrl-ArrowLeft",
        run: bb => cb(bb, (Lb => Rb(bb.state, Lb, !Db(bb)))),
        shift: bb => fL(bb, (Lb => Rb(bb.state, Lb, !Db(bb))))
      }, {
        key: "Alt-ArrowRight",
        mac: "Ctrl-ArrowRight",
        run: bb => cb(bb, (Lb => Rb(bb.state, Lb, Db(bb)))),
        shift: bb => fL(bb, (Lb => Rb(bb.state, Lb, Db(bb))))
      }, {
        key: "Alt-ArrowUp",
        run: bb => {
          let {
            state: Lb,
            dispatch: Qb
          } = bb;
          return jL(Lb, Qb, !1)
        }
      }, {
        key: "Shift-Alt-ArrowUp",
        run: bb => {
          let {
            state: Lb,
            dispatch: Qb
          } = bb;
          return IL(Lb, Qb, !1)
        }
      }, {
        key: "Alt-ArrowDown",
        run: bb => {
          let {
            state: Lb,
            dispatch: Qb
          } = bb;
          return jL(Lb, Qb, !0)
        }
      }, {
        key: "Shift-Alt-ArrowDown",
        run: bb => {
          let {
            state: Lb,
            dispatch: Qb
          } = bb;
          return IL(Lb, Qb, !0)
        }
      }, {
        key: "Mod-Alt-ArrowUp",
        run: bb => zL(bb, !1)
      }, {
        key: "Mod-Alt-ArrowDown",
        run: bb => zL(bb, !0)
      }, {
        key: "Escape",
        run: bb => {
          let {
            state: Lb,
            dispatch: Qb
          } = bb, Yb = Lb.selection, Vb = null;
          return Yb.mk.length > 1 ? Vb = Sb.l.create([Yb.main]) : Yb.main.empty || (Vb = Sb.l.create([Sb.l.cursor(Yb.main.head)])), !!Vb && (Qb(ub(Lb, Vb)), !0)
        }
      }, {
        key: "Mod-Enter",
        run: OL(!0)
      }, {
        key: "Alt-l",
        mac: "Ctrl-l",
        run: bb => {
          let {
            state: Lb,
            dispatch: Qb
          } = bb, Yb = oL(Lb).map((bb => {
            let {
              from: Qb,
              to: Yb
            } = bb;
            return Sb.l.range(Qb, Math.min(Yb + 1, Lb.doc.length))
          }));
          return Qb(Lb.update({
            selection: Sb.l.create(Yb),
            userEvent: "select"
          })), !0
        }
      }, {
        key: "Mod-i",
        run: bb => {
          let {
            state: Lb,
            dispatch: Qb
          } = bb, Yb = qb(Lb.selection, (bb => {
            let Qb = (0, fb._)(Lb),
              Yb = Qb.resolveStack(bb.from, 1);
            if (bb.empty) {
              let Lb = Qb.resolveStack(bb.from, -1);
              Lb.node.from >= Yb.node.from && Lb.node.to <= Yb.node.to && (Yb = Lb)
            }
            for (let Lb = Yb; Lb; Lb = Lb.next) {
              let {
                node: Qb
              } = Lb;
              if ((Qb.from < bb.from && Qb.to >= bb.to || Qb.to > bb.to && Qb.from <= bb.from) && Lb.next) return Sb.l.range(Qb.to, Qb.from)
            }
            return bb
          }));
          return !Yb.eq(Lb.selection) && (Qb(ub(Lb, Yb)), !0)
        },
        preventDefault: !0
      }, {
        key: "Mod-[",
        run: tL
      }, {
        key: "Mod-]",
        run: hL
      }, {
        key: "Mod-Alt-\\",
        run: bb => {
          let {
            state: Lb,
            dispatch: Qb
          } = bb;
          if (Lb.readOnly) return !1;
          let Yb = Object.create(null),
            Vb = new fb.f(Lb, {
              overrideIndentation: bb => {
                let Lb = Yb[bb];
                return null == Lb ? -1 : Lb
              }
            }),
            Hb = BL(Lb, ((bb, Qb, Hb) => {
              let Sb = (0, fb.J)(Vb, bb.from);
              if (null == Sb) return;
              /\S/.test(bb.text) || (Sb = 0);
              let rb = /^\s*/.exec(bb.text)[0],
                mb = (0, fb.N)(Lb, Sb);
              (rb != mb || Hb.from < bb.from + rb.length) && (Yb[bb.from] = Sb, Qb.push({
                from: bb.from,
                to: bb.from + rb.length,
                insert: mb
              }))
            }));
          return Hb.changes.empty || Qb(Lb.update(Hb, {
            userEvent: "indent"
          })), !0
        }
      }, {
        key: "Shift-Mod-k",
        run: bb => {
          if (bb.state.readOnly) return !1;
          let {
            state: Lb
          } = bb, Qb = Lb.changes(oL(Lb).map((bb => {
            let {
              from: Qb,
              to: Yb
            } = bb;
            return Qb > 0 ? Qb-- : Yb < Lb.doc.length && Yb++, {
              from: Qb,
              to: Yb
            }
          }))), Yb = qb(Lb.selection, (Lb => {
            let Qb;
            if (bb.lineWrapping) {
              let Yb = bb.lineBlockAt(Lb.head),
                Vb = bb.coordsAtPos(Lb.head, Lb.assoc || 1);
              Vb && (Qb = Yb.bottom + bb.documentTop - Vb.bottom + bb.defaultLineHeight / 2)
            }
            return bb.moveVertically(Lb, !0, Qb)
          })).map(Qb);
          return bb.dispatch({
            changes: Qb,
            selection: Yb,
            scrollIntoView: !0,
            userEvent: "delete.line"
          }), !0
        }
      }, {
        key: "Shift-Mod-\\",
        run: bb => {
          let {
            state: Lb,
            dispatch: Qb
          } = bb;
          return rL(Lb, Qb, !1)
        }
      }, {
        key: "Mod-/",
        run: bb => {
          let {
            state: Lb
          } = bb, Qb = Lb.doc.lineAt(Lb.selection.main.from), Yb = Gb(bb.state, Qb.from);
          return Yb.line ? Fb(bb) : !!Yb.block && Xb(bb)
        }
      }, {
        key: "Alt-A",
        run: wb
      }, {
        key: "Ctrl-m",
        mac: "Shift-Alt-m",
        run: bb => (bb.setTabFocusMode(), !0)
      }].concat([{
        key: "ArrowLeft",
        run: Ub,
        shift: AL,
        preventDefault: !0
      }, {
        key: "Mod-ArrowLeft",
        mac: "Alt-ArrowLeft",
        run: bb => nb(bb, !Db(bb)),
        shift: bb => wL(bb, !Db(bb)),
        preventDefault: !0
      }, {
        mac: "Cmd-ArrowLeft",
        run: bb => cb(bb, (Lb => SL(bb, Lb, !Db(bb)))),
        shift: bb => fL(bb, (Lb => SL(bb, Lb, !Db(bb)))),
        preventDefault: !0
      }, {
        key: "ArrowRight",
        run: Zb,
        shift: FL,
        preventDefault: !0
      }, {
        key: "Mod-ArrowRight",
        mac: "Alt-ArrowRight",
        run: bb => nb(bb, Db(bb)),
        shift: bb => wL(bb, Db(bb)),
        preventDefault: !0
      }, {
        mac: "Cmd-ArrowRight",
        run: bb => cb(bb, (Lb => SL(bb, Lb, Db(bb)))),
        shift: bb => fL(bb, (Lb => SL(bb, Lb, Db(bb)))),
        preventDefault: !0
      }, {
        key: "ArrowUp",
        run: bL,
        shift: GL,
        preventDefault: !0
      }, {
        mac: "Cmd-ArrowUp",
        run: lL,
        shift: sL
      }, {
        mac: "Ctrl-ArrowUp",
        run: VL,
        shift: iL
      }, {
        key: "ArrowDown",
        run: LL,
        shift: TL,
        preventDefault: !0
      }, {
        mac: "Cmd-ArrowDown",
        run: NL,
        shift: xL
      }, {
        mac: "Ctrl-ArrowDown",
        run: HL,
        shift: aL
      }, {
        key: "PageUp",
        run: VL,
        shift: iL
      }, {
        key: "PageDown",
        run: HL,
        shift: aL
      }, {
        key: "Home",
        run: bb => cb(bb, (Lb => SL(bb, Lb, !1))),
        shift: bb => fL(bb, (Lb => SL(bb, Lb, !1))),
        preventDefault: !0
      }, {
        key: "Mod-Home",
        run: lL,
        shift: sL
      }, {
        key: "End",
        run: bb => cb(bb, (Lb => SL(bb, Lb, !0))),
        shift: bb => fL(bb, (Lb => SL(bb, Lb, !0))),
        preventDefault: !0
      }, {
        key: "Mod-End",
        run: NL,
        shift: xL
      }, {
        key: "Enter",
        run: EL,
        shift: EL
      }, {
        key: "Mod-a",
        run: bb => {
          let {
            state: Lb,
            dispatch: Qb
          } = bb;
          return Qb(Lb.update({
            selection: {
              anchor: 0,
              head: Lb.doc.length
            },
            userEvent: "select"
          })), !0
        }
      }, {
        key: "Backspace",
        run: eL,
        shift: eL,
        preventDefault: !0
      }, {
        key: "Delete",
        run: KL,
        preventDefault: !0
      }, {
        key: "Mod-Backspace",
        mac: "Alt-Backspace",
        run: ML,
        preventDefault: !0
      }, {
        key: "Mod-Delete",
        mac: "Alt-Delete",
        run: bb => pL(bb, !0),
        preventDefault: !0
      }, {
        mac: "Mod-Backspace",
        run: bb => PL(bb, (Lb => {
          let Qb = bb.moveToLineBoundary(Lb, !1).head;
          return Lb.head > Qb ? Qb : Math.max(0, Lb.head - 1)
        })),
        preventDefault: !0
      }, {
        mac: "Mod-Delete",
        run: bb => PL(bb, (Lb => {
          let Qb = bb.moveToLineBoundary(Lb, !0).head;
          return Lb.head < Qb ? Qb : Math.min(bb.state.doc.length, Lb.head + 1)
        })),
        preventDefault: !0
      }].concat([{
        key: "Ctrl-b",
        run: Ub,
        shift: AL,
        preventDefault: !0
      }, {
        key: "Ctrl-f",
        run: Zb,
        shift: FL
      }, {
        key: "Ctrl-p",
        run: bL,
        shift: GL
      }, {
        key: "Ctrl-n",
        run: LL,
        shift: TL
      }, {
        key: "Ctrl-a",
        run: bb => cb(bb, (Lb => Sb.l.cursor(bb.lineBlockAt(Lb.head).from, 1))),
        shift: bb => fL(bb, (Lb => Sb.l.cursor(bb.lineBlockAt(Lb.head).from)))
      }, {
        key: "Ctrl-e",
        run: bb => cb(bb, (Lb => Sb.l.cursor(bb.lineBlockAt(Lb.head).to, -1))),
        shift: bb => fL(bb, (Lb => Sb.l.cursor(bb.lineBlockAt(Lb.head).to)))
      }, {
        key: "Ctrl-d",
        run: KL
      }, {
        key: "Ctrl-h",
        run: eL
      }, {
        key: "Ctrl-k",
        run: bb => PL(bb, (Lb => {
          let Qb = bb.lineBlockAt(Lb.head).to;
          return Lb.head < Qb ? Qb : Math.min(bb.state.doc.length, Lb.head + 1)
        }))
      }, {
        key: "Ctrl-Alt-h",
        run: ML
      }, {
        key: "Ctrl-o",
        run: bb => {
          let {
            state: Lb,
            dispatch: Qb
          } = bb;
          if (Lb.readOnly) return !1;
          let Yb = Lb.changeByRange((bb => ({
            changes: {
              from: bb.from,
              to: bb.to,
              insert: Sb.N.of(["", ""])
            },
            range: Sb.l.cursor(bb.from)
          })));
          return Qb(Lb.update(Yb, {
            scrollIntoView: !0,
            userEvent: "input"
          })), !0
        }
      }, {
        key: "Ctrl-t",
        run: bb => {
          let {
            state: Lb,
            dispatch: Qb
          } = bb;
          if (Lb.readOnly) return !1;
          let Yb = Lb.changeByRange((bb => {
            if (!bb.empty || 0 == bb.from || bb.from == Lb.doc.length) return {
              range: bb
            };
            let Qb = bb.from,
              Yb = Lb.doc.lineAt(Qb),
              Vb = Qb == Yb.from ? Qb - 1 : (0, Sb.fb)(Yb.text, Qb - Yb.from, !1) + Yb.from,
              Hb = Qb == Yb.to ? Qb + 1 : (0, Sb.fb)(Yb.text, Qb - Yb.from, !0) + Yb.from;
            return {
              changes: {
                from: Vb,
                to: Hb,
                insert: Lb.doc.slice(Qb, Hb).append(Lb.doc.slice(Vb, Qb))
              },
              range: Sb.l.cursor(Hb)
            }
          }));
          return !Yb.changes.empty && (Qb(Lb.update(Yb, {
            scrollIntoView: !0,
            userEvent: "move.character"
          })), !0)
        }
      }, {
        key: "Ctrl-v",
        run: HL
      }].map((bb => ({
        mac: bb.key,
        run: bb.run,
        shift: bb.shift
      }))))),
      qL = {
        key: "Tab",
        run: hL,
        shift: tL
      };
    var uL = Qb(56829),
      cL = Qb(56775),
      yL = Qb(56836),
      WL = function(bb) {
        void 0 === bb && (bb = {});
        var {
          crosshairCursor: Lb = !1
        } = bb, Qb = [];
        !1 !== bb.closeBracketsKeymap && (Qb = Qb.concat(cL.h)), !1 !== bb.defaultKeymap && (Qb = Qb.concat(CL)), !1 !== bb.searchKeymap && (Qb = Qb.concat(uL.h)), !1 !== bb.historyKeymap && (Qb = Qb.concat(Cb)), !1 !== bb.foldKeymap && (Qb = Qb.concat(fb.z)), !1 !== bb.completionKeymap && (Qb = Qb.concat(cL.n)), !1 !== bb.lintKeymap && (Qb = Qb.concat(yL.e));
        var Yb = [];
        return !1 !== bb.lineNumbers && Yb.push((0, rb.P)()), !1 !== bb.highlightActiveLineGutter && Yb.push((0, rb.z)()), !1 !== bb.highlightSpecialChars && Yb.push((0, rb.G)()), !1 !== bb.history && Yb.push(function() {
          let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return [xb, sb.of(bb), rb.g.domEventHandlers({
            beforeinput(bb, Lb) {
              let Qb = "historyUndo" == bb.inputType ? Pb : "historyRedo" == bb.inputType ? gb : null;
              return !!Qb && (bb.preventDefault(), Qb(Lb))
            }
          })]
        }()), !1 !== bb.foldGutter && Yb.push((0, fb.t)()), !1 !== bb.drawSelection && Yb.push((0, rb.r)()), !1 !== bb.dropCursor && Yb.push((0, rb.t)()), !1 !== bb.allowMultipleSelections && Yb.push(Sb.o.allowMultipleSelections.of(!0)), !1 !== bb.indentOnInput && Yb.push((0, fb.L)()), !1 !== bb.syntaxHighlighting && Yb.push((0, fb.W)(fb.m, {
          fallback: !0
        })), !1 !== bb.bracketMatching && Yb.push((0, fb.k)()), !1 !== bb.closeBrackets && Yb.push((0, cL.j)()), !1 !== bb.autocompletion && Yb.push((0, cL.e)()), !1 !== bb.rectangularSelection && Yb.push((0, rb.V)()), !1 !== Lb && Yb.push((0, rb.p)()), !1 !== bb.highlightActiveLine && Yb.push((0, rb.D)()), !1 !== bb.highlightSelectionMatches && Yb.push((0, uL.f)()), bb.tabSize && "number" === typeof bb.tabSize && Yb.push(fb.R.of(" ".repeat(bb.tabSize))), Yb.concat([rb.L.of(Qb.flat())]).filter(Boolean)
      },
      DL = Qb(56811);
    const UL = "#e5c07b",
      ZL = "#e06c75",
      nL = "#56b6c2",
      vL = "#ffffff",
      RL = "#abb2bf",
      dL = "#7d8799",
      bQ = "#61afef",
      LQ = "#98c379",
      QQ = "#d19a66",
      YQ = "#c678dd",
      VQ = "#21252b",
      HQ = "#2c313a",
      SQ = "#282c34",
      rQ = "#353a42",
      fQ = "#3E4451",
      mQ = "#528bff",
      AQ = rb.g.theme({
        "&": {
          color: RL,
          backgroundColor: SQ
        },
        ".cm-content": {
          caretColor: mQ
        },
        ".cm-cursor, .cm-dropCursor": {
          borderLeftColor: mQ
        },
        "&.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionBackground, .cm-selectionBackground, .cm-content ::selection": {
          backgroundColor: fQ
        },
        ".cm-panels": {
          backgroundColor: VQ,
          color: RL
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
          backgroundColor: SQ,
          color: dL,
          border: "none"
        },
        ".cm-activeLineGutter": {
          backgroundColor: HQ
        },
        ".cm-foldPlaceholder": {
          backgroundColor: "transparent",
          border: "none",
          color: "#ddd"
        },
        ".cm-tooltip": {
          border: "none",
          backgroundColor: rQ
        },
        ".cm-tooltip .cm-tooltip-arrow:before": {
          borderTopColor: "transparent",
          borderBottomColor: "transparent"
        },
        ".cm-tooltip .cm-tooltip-arrow:after": {
          borderTopColor: rQ,
          borderBottomColor: rQ
        },
        ".cm-tooltip-autocomplete": {
          "& > ul > li[aria-selected]": {
            backgroundColor: HQ,
            color: RL
          }
        }
      }, {
        dark: !0
      }),
      FQ = fb.c.define([{
        tag: DL.i.keyword,
        color: YQ
      }, {
        tag: [DL.i.name, DL.i.deleted, DL.i.character, DL.i.propertyName, DL.i.macroName],
        color: ZL
      }, {
        tag: [DL.i.function(DL.i.variableName), DL.i.labelName],
        color: bQ
      }, {
        tag: [DL.i.color, DL.i.constant(DL.i.name), DL.i.standard(DL.i.name)],
        color: QQ
      }, {
        tag: [DL.i.definition(DL.i.name), DL.i.separator],
        color: RL
      }, {
        tag: [DL.i.typeName, DL.i.className, DL.i.number, DL.i.changed, DL.i.annotation, DL.i.modifier, DL.i.self, DL.i.namespace],
        color: UL
      }, {
        tag: [DL.i.operator, DL.i.operatorKeyword, DL.i.url, DL.i.escape, DL.i.regexp, DL.i.link, DL.i.special(DL.i.string)],
        color: nL
      }, {
        tag: [DL.i.meta, DL.i.comment],
        color: dL
      }, {
        tag: DL.i.strong,
        fontWeight: "bold"
      }, {
        tag: DL.i.emphasis,
        fontStyle: "italic"
      }, {
        tag: DL.i.strikethrough,
        textDecoration: "line-through"
      }, {
        tag: DL.i.link,
        color: dL,
        textDecoration: "underline"
      }, {
        tag: DL.i.heading,
        fontWeight: "bold",
        color: ZL
      }, {
        tag: [DL.i.atom, DL.i.bool, DL.i.special(DL.i.variableName)],
        color: QQ
      }, {
        tag: [DL.i.processingInstruction, DL.i.string, DL.i.inserted],
        color: LQ
      }, {
        tag: DL.i.invalid,
        color: vL
      }]),
      wQ = [AQ, (0, fb.W)(FQ)];
    var XQ = rb.g.theme({
      "&": {
        backgroundColor: "#fff"
      }
    }, {
      dark: !1
    });
    class GQ {
      constructor(bb, Lb) {
        this.timeLeftMS = void 0, this.timeoutMS = void 0, this.isCancelled = !1, this.isTimeExhausted = !1, this.callbacks = [], this.timeLeftMS = Lb, this.timeoutMS = Lb, this.callbacks.push(bb)
      }
      pF() {
        if (!this.isCancelled && !this.isTimeExhausted && (this.timeLeftMS--, this.timeLeftMS <= 0)) {
          this.isTimeExhausted = !0;
          var bb = this.callbacks.slice();
          this.callbacks.length = 0, bb.forEach((bb => {
            try {
              bb()
            } catch (Lb) {
              console.error("TimeoutLatch callback error:", Lb)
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
    class TQ {
      constructor() {
        this.interval = null, this.latches = new Set
      }
      add(bb) {
        this.latches.add(bb), this.start()
      }
      remove(bb) {
        this.latches.delete(bb), 0 === this.latches.size && this.stop()
      }
      start() {
        null === this.interval && (this.interval = setInterval((() => {
          this.latches.forEach((bb => {
            bb.pF(), bb.isDone && this.remove(bb)
          }))
        }), 1))
      }
      stop() {
        null !== this.interval && (clearInterval(this.interval), this.interval = null)
      }
    }
    var kQ = null,
      iQ = Sb.b.define(),
      aQ = [];

    function lQ(bb) {
      var {
        value: Lb,
        selection: Qb,
        onChange: Yb,
        onStatistics: Vb,
        onCreateEditor: fb,
        onUpdate: mb,
        extensions: Ab = aQ,
        autoFocus: Fb,
        theme: wb = "light",
        height: Xb = null,
        minHeight: Gb = null,
        maxHeight: Tb = null,
        width: kb = null,
        minWidth: ib = null,
        maxWidth: ab = null,
        placeholder: lb = "",
        editable: Nb = !0,
        readOnly: sb = !1,
        indentWithTab: xb = !0,
        basicSetup: zb = !0,
        root: Pb,
        initialState: gb
      } = bb, [Jb, eb] = (0, Hb.useState)(), [Kb, pb] = (0, Hb.useState)(), [Mb, ob] = (0, Hb.useState)(), jb = (0, Hb.useState)((() => ({
        current: null
      })))[0], Ib = (0, Hb.useState)((() => ({
        current: null
      })))[0], Eb = rb.g.theme({
        "&": {
          height: Xb,
          minHeight: Gb,
          maxHeight: Tb,
          width: kb,
          minWidth: ib,
          maxWidth: ab
        },
        "& .cm-scroller": {
          height: "100% !important"
        }
      }), Ob = rb.g.updateListener.of((bb => {
        if (bb.docChanged && "function" === typeof Yb && !bb.transactions.some((bb => bb.annotation(iQ)))) {
          jb.current ? jb.current.reset() : (jb.current = new GQ((() => {
            if (Ib.current) {
              var bb = Ib.current;
              Ib.current = null, bb()
            }
            jb.current = null
          }), 200), ("undefined" === typeof window ? new TQ : (kQ || (kQ = new TQ), kQ)).add(jb.current));
          var Lb = bb.state.doc.toString();
          Yb(Lb, bb)
        }
        Vb && Vb((bb => ({
          line: bb.state.doc.lineAt(bb.state.selection.main.from),
          lineCount: bb.state.doc.lines,
          lineBreak: bb.state.lineBreak,
          length: bb.state.doc.length,
          readOnly: bb.state.readOnly,
          tabSize: bb.state.tabSize,
          selection: bb.state.selection,
          selectionAsSingle: bb.state.selection.asSingle().main,
          mk: bb.state.selection.mk,
          selectionCode: bb.state.sliceDoc(bb.state.selection.main.from, bb.state.selection.main.to),
          selections: bb.state.selection.mk.map((Lb => bb.state.sliceDoc(Lb.from, Lb.to))),
          selectedText: bb.state.selection.mk.some((bb => !bb.empty))
        }))(bb))
      })), Bb = function(bb) {
        void 0 === bb && (bb = {});
        var {
          indentWithTab: Lb = !0,
          editable: Qb = !0,
          readOnly: Yb = !1,
          theme: Vb = "light",
          placeholder: Hb = "",
          basicSetup: fb = !0
        } = bb, mb = [];
        switch (Lb && mb.unshift(rb.L.of([qL])), fb && ("boolean" === typeof fb ? mb.unshift(WL()) : mb.unshift(WL(fb))), Hb && mb.unshift((0, rb.T)(Hb)), Vb) {
          case "light":
            mb.push(XQ);
            break;
          case "dark":
            mb.push(wQ);
            break;
          case "none":
            break;
          default:
            mb.push(Vb)
        }
        return !1 === Qb && mb.push(rb.g.editable.of(!1)), Yb && mb.push(Sb.o.readOnly.of(!0)), [...mb]
      }({
        theme: wb,
        editable: Nb,
        readOnly: sb,
        placeholder: lb,
        indentWithTab: xb,
        basicSetup: zb
      }), hb = [Ob, Eb, ...Bb];
      return mb && "function" === typeof mb && hb.push(rb.g.updateListener.of(mb)), hb = hb.concat(Ab), (0, Hb.useLayoutEffect)((() => {
        if (Jb && !Mb) {
          var bb = {
              doc: Lb,
              selection: Qb,
              extensions: hb
            },
            Yb = gb ? Sb.o.fromJSON(gb.json, bb, gb.fields) : Sb.o.create(bb);
          if (ob(Yb), !Kb) {
            var Vb = new rb.g({
              state: Yb,
              parent: Jb,
              root: Pb
            });
            pb(Vb), fb && fb(Vb, Yb)
          }
        }
        return () => {
          Kb && (ob(void 0), pb(void 0))
        }
      }), [Jb, Mb]), (0, Hb.useEffect)((() => {
        bb.container && eb(bb.container)
      }), [bb.container]), (0, Hb.useEffect)((() => () => {
        Kb && (Kb.destroy(), pb(void 0)), jb.current && (jb.current.cancel(), jb.current = null)
      }), [Kb]), (0, Hb.useEffect)((() => {
        Fb && Kb && Kb.focus()
      }), [Fb, Kb]), (0, Hb.useEffect)((() => {
        Kb && Kb.dispatch({
          effects: Sb.G.reconfigure.of(hb)
        })
      }), [wb, Ab, Xb, Gb, Tb, kb, ib, ab, lb, Nb, sb, xb, zb, Yb, mb]), (0, Hb.useEffect)((() => {
        if (void 0 !== Lb) {
          var bb = Kb ? Kb.state.doc.toString() : "";
          if (Kb && Lb !== bb) {
            var Qb = () => {
              Kb && Lb !== Kb.state.doc.toString() && Kb.dispatch({
                changes: {
                  from: 0,
                  to: Kb.state.doc.toString().length,
                  insert: Lb || ""
                },
                annotations: [iQ.of(!0)]
              })
            };
            jb.current && !jb.current.isDone ? Ib.current = Qb : Qb()
          }
        }
      }), [Lb, Kb]), {
        state: Mb,
        setState: ob,
        view: Kb,
        setView: pb,
        container: Jb,
        setContainer: eb
      }
    }
    var NQ = Qb(1569),
      sQ = ["className", "value", "selection", "extensions", "onChange", "onStatistics", "onCreateEditor", "onUpdate", "autoFocus", "theme", "height", "minHeight", "maxHeight", "width", "minWidth", "maxWidth", "basicSetup", "placeholder", "indentWithTab", "editable", "readOnly", "root", "initialState"],
      xQ = (0, Hb.forwardRef)(((bb, Lb) => {
        var {
          className: Qb,
          value: Sb = "",
          selection: rb,
          extensions: fb = [],
          onChange: mb,
          onStatistics: Ab,
          onCreateEditor: Fb,
          onUpdate: wb,
          autoFocus: Xb,
          theme: Gb = "light",
          height: Tb,
          minHeight: kb,
          maxHeight: ib,
          width: ab,
          minWidth: lb,
          maxWidth: Nb,
          basicSetup: sb,
          placeholder: xb,
          indentWithTab: zb,
          editable: Pb,
          readOnly: gb,
          root: Jb,
          initialState: eb
        } = bb, Kb = (0, Vb.c)(bb, sQ), pb = (0, Hb.useRef)(null), {
          state: Mb,
          view: ob,
          container: jb,
          setContainer: Ib
        } = lQ({
          root: Jb,
          value: Sb,
          autoFocus: Xb,
          theme: Gb,
          height: Tb,
          minHeight: kb,
          maxHeight: ib,
          width: ab,
          minWidth: lb,
          maxWidth: Nb,
          basicSetup: sb,
          placeholder: xb,
          indentWithTab: zb,
          editable: Pb,
          readOnly: gb,
          selection: rb,
          onChange: mb,
          onStatistics: Ab,
          onCreateEditor: Fb,
          onUpdate: wb,
          extensions: fb,
          initialState: eb
        });
        (0, Hb.useImperativeHandle)(Lb, (() => ({
          editor: pb.current,
          state: Mb,
          view: ob
        })), [pb, jb, Mb, ob]);
        var Eb = (0, Hb.useCallback)((bb => {
          pb.current = bb, Ib(bb)
        }), [Ib]);
        if ("string" !== typeof Sb) throw new Error("value must be typeof string but got " + typeof Sb);
        var Ob = "string" === typeof Gb ? "cm-theme-" + Gb : "cm-theme";
        return (0, NQ.jsx)("div", (0, Yb.d)({
          ref: Eb,
          className: Ob + (Qb ? " " + Qb : "")
        }, Kb))
      }));
    xQ.displayName = "CodeMirror";
    const zQ = xQ
  },
  56795: (bb, Lb, Qb) => {
    function Yb() {
      var bb = arguments[0];
      "string" == typeof bb && (bb = document.createElement(bb));
      var Lb = 1,
        Qb = arguments[1];
      if (Qb && "object" == typeof Qb && null == Qb.nodeType && !Array.isArray(Qb)) {
        for (var Yb in Qb)
          if (Object.prototype.hasOwnProperty.call(Qb, Yb)) {
            var Hb = Qb[Yb];
            "string" == typeof Hb ? bb.setAttribute(Yb, Hb) : null != Hb && (bb[Yb] = Hb)
          } Lb++
      }
      for (; Lb < arguments.length; Lb++) Vb(bb, arguments[Lb]);
      return bb
    }

    function Vb(bb, Lb) {
      if ("string" == typeof Lb) bb.appendChild(document.createTextNode(Lb));
      else if (null == Lb);
      else if (null != Lb.nodeType) bb.appendChild(Lb);
      else {
        if (!Array.isArray(Lb)) throw new RangeError("Unsupported child node: " + Lb);
        for (var Qb = 0; Qb < Lb.length; Qb++) Vb(bb, Lb[Qb])
      }
    }
    Qb.d(Lb, {
      c: () => Yb
    })
  },
  56787: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => Sb
    });
    const Yb = "undefined" == typeof Symbol ? "__\u037c" : Symbol.for("\u037c"),
      Vb = "undefined" == typeof Symbol ? "__styleSet" + Math.floor(1e8 * Math.random()) : Symbol("styleSet"),
      Hb = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : {};
    class Sb {
      constructor(bb, Lb) {
        this.rules = [];
        let {
          finish: Qb
        } = Lb || {};

        function Yb(bb) {
          return /^@/.test(bb) ? [bb] : bb.split(/,\s*/)
        }

        function Vb(bb, Lb, Hb, Sb) {
          let rb = [],
            fb = /^@(\w+)\b/.exec(bb[0]),
            mb = fb && "keyframes" == fb[1];
          if (fb && null == Lb) return Hb.push(bb[0] + ";");
          for (let Qb in Lb) {
            let Sb = Lb[Qb];
            if (/&/.test(Qb)) Vb(Qb.split(/,\s*/).map((Lb => bb.map((bb => Lb.replace(/&/, bb))))).reduce(((bb, Lb) => bb.concat(Lb))), Sb, Hb);
            else if (Sb && "object" == typeof Sb) {
              if (!fb) throw new RangeError("The value of a property (" + Qb + ") should be a primitive value.");
              Vb(Yb(Qb), Sb, rb, mb)
            } else null != Sb && rb.push(Qb.replace(/_.*/, "").replace(/[A-Z]/g, (bb => "-" + bb.toLowerCase())) + ": " + Sb + ";")
          }(rb.length || mb) && Hb.push((!Qb || fb || Sb ? bb : bb.map(Qb)).join(", ") + " {" + rb.join(" ") + "}")
        }
        for (let Hb in bb) Vb(Yb(Hb), bb[Hb], this.rules)
      }
      getRules() {
        return this.rules.join("\n")
      }
      static newName() {
        let bb = Hb[Yb] || 1;
        return Hb[Yb] = bb + 1, "\u037c" + bb.toString(36)
      }
      static mount(bb, Lb, Qb) {
        let Yb = bb[Vb],
          Hb = Qb && Qb.nonce;
        Yb ? Hb && Yb.setNonce(Hb) : Yb = new fb(bb, Hb), Yb.mount(Array.isArray(Lb) ? Lb : [Lb], bb)
      }
    }
    let rb = new Map;
    class fb {
      constructor(bb, Lb) {
        let Qb = bb.ownerDocument || bb,
          Yb = Qb.defaultView;
        if (!bb.head && bb.adoptedStyleSheets && Yb.CSSStyleSheet) {
          let Lb = rb.get(Qb);
          if (Lb) return bb[Vb] = Lb;
          this.sheet = new Yb.CSSStyleSheet, rb.set(Qb, this)
        } else this.styleTag = Qb.createElement("style"), Lb && this.styleTag.setAttribute("nonce", Lb);
        this.modules = [], bb[Vb] = this
      }
      mount(bb, Lb) {
        let Qb = this.sheet,
          Yb = 0,
          Vb = 0;
        for (let Hb = 0; Hb < bb.length; Hb++) {
          let Lb = bb[Hb],
            Sb = this.modules.indexOf(Lb);
          if (Sb < Vb && Sb > -1 && (this.modules.splice(Sb, 1), Vb--, Sb = -1), -1 == Sb) {
            if (this.modules.splice(Vb++, 0, Lb), Qb)
              for (let bb = 0; bb < Lb.rules.length; bb++) Qb.insertRule(Lb.rules[bb], Yb++)
          } else {
            for (; Vb < Sb;) Yb += this.modules[Vb++].rules.length;
            Yb += Lb.rules.length, Vb++
          }
        }
        if (Qb) Lb.adoptedStyleSheets.indexOf(this.sheet) < 0 && (Lb.adoptedStyleSheets = [this.sheet, ...Lb.adoptedStyleSheets]);
        else {
          let bb = "";
          for (let Lb = 0; Lb < this.modules.length; Lb++) bb += this.modules[Lb].getRules() + "\n";
          this.styleTag.textContent = bb;
          let Qb = Lb.head || Lb;
          this.styleTag.parentNode != Qb && Qb.insertBefore(this.styleTag, Qb.firstChild)
        }
      }
      setNonce(bb) {
        this.styleTag && this.styleTag.getAttribute("nonce") != bb && this.styleTag.setAttribute("nonce", bb)
      }
    }
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);