export const id = 613;
export const ids = [613];
export const modules = {
  53725: (tt, jt, bt) => {
    bt.d(jt, {
      b: () => mj,
      e: () => Nj,
      h: () => ij,
      k: () => Qt,
      o: () => ej,
      s: () => Ct,
      u: () => pj
    });
    var dt = bt(53731),
      qt = bt(53733),
      Kt = bt(53746);
    class Wt {
      constructor(tt, jt, bt, dt) {
        this.state = tt, this.pos = jt, this.explicit = bt, this.view = dt, this.abortListeners = [], this.abortOnDocChange = !1
      }
      tokenBefore(tt) {
        let jt = (0, Kt.ib)(this.state).resolveInner(this.pos, -1);
        for (; jt && tt.indexOf(jt.name) < 0;) jt = jt.parent;
        return jt ? {
          from: jt.from,
          to: this.pos,
          text: this.state.sliceDoc(jt.from, this.pos),
          type: jt.type
        } : null
      }
      matchBefore(tt) {
        let jt = this.state.doc.lineAt(this.pos),
          bt = Math.max(jt.from, this.pos - 250),
          dt = jt.text.slice(bt - jt.from, this.pos - jt.from),
          qt = dt.search(pt(tt, !1));
        return qt < 0 ? null : {
          from: bt + qt,
          to: this.pos,
          text: dt.slice(qt)
        }
      }
      get aborted() {
        return null == this.abortListeners
      }
      addEventListener(tt, jt, bt) {
        "abort" == tt && this.abortListeners && (this.abortListeners.push(jt), bt && bt.onDocChange && (this.abortOnDocChange = !0))
      }
    }

    function Dt(tt) {
      let jt = Object.keys(tt).join(""),
        bt = /\w/.test(jt);
      return bt && (jt = jt.replace(/\w/g, "")), `[${bt?"\\w":""}${jt.replace(/[^\w\s]/g,"\\$&")}]`
    }

    function Qt(tt) {
      let jt = tt.map((tt => "string" == typeof tt ? {
          label: tt
        } : tt)),
        [bt, dt] = jt.every((tt => /^\w+$/.test(tt.label))) ? [/\w*$/, /\w+$/] : function(tt) {
          let jt = Object.create(null),
            bt = Object.create(null);
          for (let {
              label: qt
            }
            of tt) {
            jt[qt[0]] = !0;
            for (let tt = 1; tt < qt.length; tt++) bt[qt[tt]] = !0
          }
          let dt = Dt(jt) + Dt(bt) + "*$";
          return [new RegExp("^" + dt), new RegExp(dt)]
        }(jt);
      return tt => {
        let qt = tt.matchBefore(dt);
        return qt || tt.explicit ? {
          from: qt ? qt.from : tt.pos,
          options: jt,
          validFor: bt
        } : null
      }
    }

    function Ct(tt, jt) {
      return bt => {
        for (let jt = (0, Kt.ib)(bt.state).resolveInner(bt.pos, -1); jt; jt = jt.parent) {
          if (tt.indexOf(jt.name) > -1) return null;
          if (jt.type.isTop) break
        }
        return jt(bt)
      }
    }
    class Jt {
      constructor(tt, jt, bt, dt) {
        this.completion = tt, this.source = jt, this.match = bt, this.score = dt
      }
    }

    function Vt(tt) {
      return tt.selection.main.from
    }

    function pt(tt, jt) {
      var bt;
      let {
        source: dt
      } = tt, qt = jt && "^" != dt[0], Kt = "$" != dt[dt.length - 1];
      return qt || Kt ? new RegExp(`${qt?"^":""}(?:${dt})${Kt?"$":""}`, null !== (bt = tt.flags) && void 0 !== bt ? bt : tt.ignoreCase ? "i" : "") : tt
    }
    const It = dt.b.define();

    function Tt(tt, jt, bt, qt) {
      let {
        main: Kt
      } = tt.selection, Wt = bt - Kt.from, Dt = qt - Kt.from;
      return {
        ...tt.changeByRange((Qt => {
          if (Qt != Kt && bt != qt && tt.sliceDoc(Qt.from + Wt, Qt.from + Dt) != tt.sliceDoc(bt, qt)) return {
            range: Qt
          };
          let Ct = tt.toText(jt);
          return {
            changes: {
              from: Qt.from + Wt,
              to: qt == Kt.from ? Qt.to : Qt.from + Dt,
              insert: Ct
            },
            range: dt.e.cursor(Qt.from + Wt + Ct.length)
          }
        })),
        scrollIntoView: !0,
        userEvent: "input.complete"
      }
    }
    const nt = new WeakMap;

    function ot(tt) {
      if (!Array.isArray(tt)) return tt;
      let jt = nt.get(tt);
      return jt || nt.set(tt, jt = Qt(tt)), jt
    }
    const rt = dt.B.define(),
      it = dt.B.define();
    class Rt {
      constructor(tt) {
        this.pattern = tt, this.chars = [], this.folded = [], this.any = [], this.precise = [], this.byWord = [], this.score = 0, this.matched = [];
        for (let jt = 0; jt < tt.length;) {
          let bt = (0, dt.J)(tt, jt),
            qt = (0, dt.N)(bt);
          this.chars.push(bt);
          let Kt = tt.slice(jt, jt + qt),
            Wt = Kt.toUpperCase();
          this.folded.push((0, dt.J)(Wt == Kt ? Kt.toLowerCase() : Wt, 0)), jt += qt
        }
        this.astral = tt.length != this.chars.length
      }
      ret(tt, jt) {
        return this.score = tt, this.matched = jt, this
      }
      match(tt) {
        if (0 == this.pattern.length) return this.ret(-100, []);
        if (tt.length < this.pattern.length) return null;
        let {
          chars: jt,
          folded: bt,
          any: qt,
          precise: Kt,
          byWord: Wt
        } = this;
        if (1 == jt.length) {
          let qt = (0, dt.J)(tt, 0),
            Kt = (0, dt.N)(qt),
            Wt = Kt == tt.length ? 0 : -100;
          if (qt == jt[0]);
          else {
            if (qt != bt[0]) return null;
            Wt += -200
          }
          return this.ret(Wt, [0, Kt])
        }
        let Dt = tt.indexOf(this.pattern);
        if (0 == Dt) return this.ret(tt.length == this.pattern.length ? 0 : -100, [0, this.pattern.length]);
        let Qt = jt.length,
          Ct = 0;
        if (Dt < 0) {
          for (let Kt = 0, Wt = Math.min(tt.length, 200); Kt < Wt && Ct < Qt;) {
            let Wt = (0, dt.J)(tt, Kt);
            Wt != jt[Ct] && Wt != bt[Ct] || (qt[Ct++] = Kt), Kt += (0, dt.N)(Wt)
          }
          if (Ct < Qt) return null
        }
        let Jt = 0,
          Vt = 0,
          pt = !1,
          It = 0,
          Tt = -1,
          nt = -1,
          ot = /[a-z]/.test(tt),
          rt = !0;
        for (let it = 0, Rt = Math.min(tt.length, 200), zt = 0; it < Rt && Vt < Qt;) {
          let qt = (0, dt.J)(tt, it);
          Dt < 0 && (Jt < Qt && qt == jt[Jt] && (Kt[Jt++] = it), It < Qt && (qt == jt[It] || qt == bt[It] ? (0 == It && (Tt = it), nt = it + 1, It++) : It = 0));
          let Ct, Rt = qt < 255 ? qt >= 48 && qt <= 57 || qt >= 97 && qt <= 122 ? 2 : qt >= 65 && qt <= 90 ? 1 : 0 : (Ct = (0, dt.Y)(qt)) != Ct.toLowerCase() ? 1 : Ct != Ct.toUpperCase() ? 2 : 0;
          (!it || 1 == Rt && ot || 0 == zt && 0 != Rt) && (jt[Vt] == qt || bt[Vt] == qt && (pt = !0) ? Wt[Vt++] = it : Wt.length && (rt = !1)), zt = Rt, it += (0, dt.N)(qt)
        }
        return Vt == Qt && 0 == Wt[0] && rt ? this.result((pt ? -200 : 0) - 100, Wt, tt) : It == Qt && 0 == Tt ? this.ret(-200 - tt.length + (nt == tt.length ? 0 : -100), [0, nt]) : Dt > -1 ? this.ret(-700 - tt.length, [Dt, Dt + this.pattern.length]) : It == Qt ? this.ret(-900 - tt.length, [Tt, nt]) : Vt == Qt ? this.result((pt ? -200 : 0) - 100 - 700 + (rt ? 0 : -1100), Wt, tt) : 2 == jt.length ? null : this.result((qt[0] ? -700 : 0) - 200 - 1100, qt, tt)
      }
      result(tt, jt, bt) {
        let qt = [],
          Kt = 0;
        for (let Wt of jt) {
          let tt = Wt + (this.astral ? (0, dt.N)((0, dt.J)(bt, Wt)) : 1);
          Kt && qt[Kt - 1] == Wt ? qt[Kt - 1] = tt : (qt[Kt++] = Wt, qt[Kt++] = tt)
        }
        return this.ret(tt - bt.length, qt)
      }
    }
    class zt {
      constructor(tt) {
        this.pattern = tt, this.matched = [], this.score = 0, this.folded = tt.toLowerCase()
      }
      match(tt) {
        if (tt.length < this.pattern.length) return null;
        let jt = tt.slice(0, this.pattern.length),
          bt = jt == this.pattern ? 0 : jt.toLowerCase() == this.folded ? -200 : null;
        return null == bt ? null : (this.matched = [0, jt.length], this.score = bt + (tt.length == this.pattern.length ? 0 : -100), this)
      }
    }
    const lt = dt.j.define({
      combine: tt => (0, dt.P)(tt, {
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
        positionInfo: Yt,
        filterStrict: !1,
        compareCompletions: (tt, jt) => (tt.sortText || tt.label).localeCompare(jt.sortText || jt.label),
        interactionDelay: 75,
        updateSyncTime: 100
      }, {
        defaultKeymap: (tt, jt) => tt && jt,
        closeOnBlur: (tt, jt) => tt && jt,
        icons: (tt, jt) => tt && jt,
        tooltipClass: (tt, jt) => bt => Bt(tt(bt), jt(bt)),
        optionClass: (tt, jt) => bt => Bt(tt(bt), jt(bt)),
        addToOptions: (tt, jt) => tt.concat(jt),
        filterStrict: (tt, jt) => tt || jt
      })
    });

    function Bt(tt, jt) {
      return tt ? jt ? tt + " " + jt : tt : jt
    }

    function Yt(tt, jt, bt, dt, Kt, Wt) {
      let Dt, Qt, Ct = tt.textDirection == qt.f.RTL,
        Jt = Ct,
        Vt = !1,
        pt = "top",
        It = jt.left - Kt.left,
        Tt = Kt.right - jt.right,
        nt = dt.right - dt.left,
        ot = dt.bottom - dt.top;
      if (Jt && It < Math.min(nt, Tt) ? Jt = !1 : !Jt && Tt < Math.min(nt, It) && (Jt = !0), nt <= (Jt ? It : Tt)) Dt = Math.max(Kt.top, Math.min(bt.top, Kt.bottom - ot)) - jt.top, Qt = Math.min(400, Jt ? It : Tt);
      else {
        Vt = !0, Qt = Math.min(400, (Ct ? jt.right : Kt.right - jt.left) - 30);
        let tt = Kt.bottom - jt.bottom;
        tt >= ot || tt > jt.top ? Dt = bt.bottom - jt.top : (pt = "bottom", Dt = jt.bottom - bt.top)
      }
      return {
        style: `${pt}: ${Dt/((jt.bottom-jt.top)/Wt.offsetHeight)}px; max-width: ${Qt/((jt.right-jt.left)/Wt.offsetWidth)}px`,
        class: "cm-completionInfo-" + (Vt ? Ct ? "left-narrow" : "right-narrow" : Jt ? "left" : "right")
      }
    }
    const Nt = dt.B.define();

    function vt(tt, jt, bt) {
      if (tt <= bt) return {
        from: 0,
        to: tt
      };
      if (jt < 0 && (jt = 0), jt <= tt >> 1) {
        let tt = Math.floor(jt / bt);
        return {
          from: tt * bt,
          to: (tt + 1) * bt
        }
      }
      let dt = Math.floor((tt - jt) / bt);
      return {
        from: tt - (dt + 1) * bt,
        to: tt - dt * bt
      }
    }
    class Ot {
      constructor(tt, jt, bt) {
        this.view = tt, this.stateField = jt, this.applyCompletion = bt, this.info = null, this.infoDestroy = null, this.placeInfoReq = {
          read: () => this.measureInfo(),
          write: tt => this.placeInfo(tt),
          key: this
        }, this.space = null, this.currentClass = "";
        let dt = tt.state.field(jt),
          {
            options: qt,
            selected: Kt
          } = dt.open,
          Wt = tt.state.facet(lt);
        this.optionContent = function(tt) {
          let jt = tt.addToOptions.slice();
          return tt.icons && jt.push({
            render(tt) {
              let jt = document.createElement("div");
              return jt.classList.add("cm-completionIcon"), tt.type && jt.classList.add(...tt.type.split(/\s+/g).map((tt => "cm-completionIcon-" + tt))), jt.setAttribute("aria-hidden", "true"), jt
            },
            position: 20
          }), jt.push({
            render(tt, jt, bt, dt) {
              let qt = document.createElement("span");
              qt.className = "cm-completionLabel";
              let Kt = tt.displayLabel || tt.label,
                Wt = 0;
              for (let Dt = 0; Dt < dt.length;) {
                let tt = dt[Dt++],
                  jt = dt[Dt++];
                tt > Wt && qt.appendChild(document.createTextNode(Kt.slice(Wt, tt)));
                let bt = qt.appendChild(document.createElement("span"));
                bt.appendChild(document.createTextNode(Kt.slice(tt, jt))), bt.className = "cm-completionMatchedText", Wt = jt
              }
              return Wt < Kt.length && qt.appendChild(document.createTextNode(Kt.slice(Wt))), qt
            },
            position: 50
          }, {
            render(tt) {
              if (!tt.detail) return null;
              let jt = document.createElement("span");
              return jt.className = "cm-completionDetail", jt.textContent = tt.detail, jt
            },
            position: 80
          }), jt.sort(((tt, jt) => tt.position - jt.position)).map((tt => tt.render))
        }(Wt), this.optionClass = Wt.optionClass, this.tooltipClass = Wt.tooltipClass, this.range = vt(qt.length, Kt, Wt.maxRenderedOptions), this.dom = document.createElement("div"), this.dom.className = "cm-tooltip-autocomplete", this.updateTooltipClass(tt.state), this.dom.addEventListener("mousedown", (bt => {
          let {
            options: dt
          } = tt.state.field(jt).open;
          for (let jt, qt = bt.target; qt && qt != this.dom; qt = qt.parentNode)
            if ("LI" == qt.nodeName && (jt = /-(\d+)$/.exec(qt.id)) && +jt[1] < dt.length) return this.applyCompletion(tt, dt[+jt[1]]), void bt.preventDefault();
          if (bt.target == this.list) {
            let jt = this.list.classList.contains("cm-completionListIncompleteTop") && bt.clientY < this.list.firstChild.getBoundingClientRect().top ? this.range.from - 1 : this.list.classList.contains("cm-completionListIncompleteBottom") && bt.clientY > this.list.lastChild.getBoundingClientRect().bottom ? this.range.to : null;
            null != jt && (tt.dispatch({
              effects: Nt.of(jt)
            }), bt.preventDefault())
          }
        })), this.dom.addEventListener("focusout", (jt => {
          let bt = tt.state.field(this.stateField, !1);
          bt && bt.tooltip && tt.state.facet(lt).closeOnBlur && jt.relatedTarget != tt.contentDOM && tt.dispatch({
            effects: it.of(null)
          })
        })), this.showOptions(qt, dt.id)
      }
      mount() {
        this.updateSel()
      }
      showOptions(tt, jt) {
        this.list && this.list.remove(), this.list = this.dom.appendChild(this.createListBox(tt, jt, this.range)), this.list.addEventListener("scroll", (() => {
          this.info && this.view.requestMeasure(this.placeInfoReq)
        }))
      }
      update(tt) {
        var jt;
        let bt = tt.state.field(this.stateField),
          dt = tt.startState.field(this.stateField);
        if (this.updateTooltipClass(tt.state), bt != dt) {
          let {
            options: qt,
            selected: Kt,
            disabled: Wt
          } = bt.open;
          dt.open && dt.open.options == qt || (this.range = vt(qt.length, Kt, tt.state.facet(lt).maxRenderedOptions), this.showOptions(qt, bt.id)), this.updateSel(), Wt != (null === (jt = dt.open) || void 0 === jt ? void 0 : jt.disabled) && this.dom.classList.toggle("cm-tooltip-autocomplete-disabled", !!Wt)
        }
      }
      updateTooltipClass(tt) {
        let jt = this.tooltipClass(tt);
        if (jt != this.currentClass) {
          for (let tt of this.currentClass.split(" ")) tt && this.dom.classList.remove(tt);
          for (let tt of jt.split(" ")) tt && this.dom.classList.add(tt);
          this.currentClass = jt
        }
      }
      positioned(tt) {
        this.space = tt, this.info && this.view.requestMeasure(this.placeInfoReq)
      }
      updateSel() {
        let tt = this.view.state.field(this.stateField),
          jt = tt.open;
        (jt.selected > -1 && jt.selected < this.range.from || jt.selected >= this.range.to) && (this.range = vt(jt.options.length, jt.selected, this.view.state.facet(lt).maxRenderedOptions), this.showOptions(jt.options, tt.id));
        let bt = this.updateSelectedOption(jt.selected);
        if (bt) {
          this.destroyInfo();
          let {
            completion: dt
          } = jt.options[jt.selected], {
            info: Kt
          } = dt;
          if (!Kt) return;
          let Wt = "string" === typeof Kt ? document.createTextNode(Kt) : Kt(dt);
          if (!Wt) return;
          "then" in Wt ? Wt.then((jt => {
            jt && this.view.state.field(this.stateField, !1) == tt && this.addInfoPane(jt, dt)
          })).catch((tt => (0, qt.V)(this.view.state, tt, "completion info"))) : (this.addInfoPane(Wt, dt), bt.setAttribute("aria-describedby", this.info.id))
        }
      }
      addInfoPane(tt, jt) {
        this.destroyInfo();
        let bt = this.info = document.createElement("div");
        if (bt.className = "cm-tooltip cm-completionInfo", bt.id = "cm-completionInfo-" + Math.floor(65535 * Math.random()).toString(16), null != tt.nodeType) bt.appendChild(tt), this.infoDestroy = null;
        else {
          let {
            dom: jt,
            destroy: dt
          } = tt;
          bt.appendChild(jt), this.infoDestroy = dt || null
        }
        this.dom.appendChild(bt), this.view.requestMeasure(this.placeInfoReq)
      }
      updateSelectedOption(tt) {
        let jt = null;
        for (let bt = this.list.firstChild, dt = this.range.from; bt; bt = bt.nextSibling, dt++) "LI" == bt.nodeName && bt.id ? dt == tt ? bt.hasAttribute("aria-selected") || (bt.setAttribute("aria-selected", "true"), jt = bt) : bt.hasAttribute("aria-selected") && (bt.removeAttribute("aria-selected"), bt.removeAttribute("aria-describedby")) : dt--;
        return jt && function(tt, jt) {
          let bt = tt.getBoundingClientRect(),
            dt = jt.getBoundingClientRect(),
            qt = bt.height / tt.offsetHeight;
          dt.top < bt.top ? tt.scrollTop -= (bt.top - dt.top) / qt : dt.bottom > bt.bottom && (tt.scrollTop += (dt.bottom - bt.bottom) / qt)
        }(this.list, jt), jt
      }
      measureInfo() {
        let tt = this.dom.querySelector("[aria-selected]");
        if (!tt || !this.info) return null;
        let jt = this.dom.getBoundingClientRect(),
          bt = this.info.getBoundingClientRect(),
          dt = tt.getBoundingClientRect(),
          qt = this.space;
        if (!qt) {
          let tt = this.dom.ownerDocument.documentElement;
          qt = {
            left: 0,
            top: 0,
            right: tt.clientWidth,
            bottom: tt.clientHeight
          }
        }
        return dt.top > Math.min(qt.bottom, jt.bottom) - 10 || dt.bottom < Math.max(qt.top, jt.top) + 10 ? null : this.view.state.facet(lt).positionInfo(this.view, jt, dt, bt, qt, this.dom)
      }
      placeInfo(tt) {
        this.info && (tt ? (tt.style && (this.info.style.cssText = tt.style), this.info.className = "cm-tooltip cm-completionInfo " + (tt.class || "")) : this.info.style.cssText = "top: -1e6px")
      }
      createListBox(tt, jt, bt) {
        const dt = document.createElement("ul");
        dt.id = jt, dt.setAttribute("role", "listbox"), dt.setAttribute("aria-expanded", "true"), dt.setAttribute("aria-label", this.view.state.phrase("Completions")), dt.addEventListener("mousedown", (tt => {
          tt.target == dt && tt.preventDefault()
        }));
        let qt = null;
        for (let Kt = bt.from; Kt < bt.to; Kt++) {
          let {
            completion: Wt,
            match: Dt
          } = tt[Kt], {
            section: Qt
          } = Wt;
          if (Qt) {
            let tt = "string" == typeof Qt ? Qt : Qt.name;
            if (tt != qt && (Kt > bt.from || 0 == bt.from))
              if (qt = tt, "string" != typeof Qt && Qt.header) dt.appendChild(Qt.header(Qt));
              else {
                dt.appendChild(document.createElement("completion-section")).textContent = tt
              }
          }
          const Ct = dt.appendChild(document.createElement("li"));
          Ct.id = jt + "-" + Kt, Ct.setAttribute("role", "option");
          let Jt = this.optionClass(Wt);
          Jt && (Ct.className = Jt);
          for (let tt of this.optionContent) {
            let jt = tt(Wt, this.view.state, this.view, Dt);
            jt && Ct.appendChild(jt)
          }
        }
        return bt.from && dt.classList.add("cm-completionListIncompleteTop"), bt.to < tt.length && dt.classList.add("cm-completionListIncompleteBottom"), dt
      }
      destroyInfo() {
        this.info && (this.infoDestroy && this.infoDestroy(), this.info.remove(), this.info = null)
      }
      destroy() {
        this.destroyInfo()
      }
    }

    function St(tt, jt) {
      return bt => new Ot(bt, tt, jt)
    }

    function Mt(tt) {
      return 100 * (tt.boost || 0) + (tt.apply ? 10 : 0) + (tt.info ? 5 : 0) + (tt.type ? 1 : 0)
    }
    class Ht {
      constructor(tt, jt, bt, dt, qt, Kt) {
        this.options = tt, this.attrs = jt, this.tooltip = bt, this.timestamp = dt, this.selected = qt, this.disabled = Kt
      }
      setSelected(tt, jt) {
        return tt == this.selected || tt >= this.options.length ? this : new Ht(this.options, et(jt, tt), this.tooltip, this.timestamp, tt, this.disabled)
      }
      static build(tt, jt, bt, dt, qt, Kt) {
        if (dt && !Kt && tt.some((tt => tt.isPending))) return dt.setDisabled();
        let Wt = function(tt, jt) {
          let bt = [],
            dt = null,
            qt = null,
            Kt = tt => {
              bt.push(tt);
              let {
                section: jt
              } = tt.completion;
              if (jt) {
                dt || (dt = []);
                let tt = "string" == typeof jt ? jt : jt.name;
                dt.some((jt => jt.name == tt)) || dt.push("string" == typeof jt ? {
                  name: tt
                } : jt)
              }
            },
            Wt = jt.facet(lt);
          for (let Vt of tt)
            if (Vt.hasResult()) {
              let tt = Vt.result.getMatch;
              if (!1 === Vt.result.filter)
                for (let jt of Vt.result.options) Kt(new Jt(jt, Vt.source, tt ? tt(jt) : [], 1e9 - bt.length));
              else {
                let bt, dt = jt.sliceDoc(Vt.from, Vt.to),
                  Dt = Wt.filterStrict ? new zt(dt) : new Rt(dt);
                for (let jt of Vt.result.options)
                  if (bt = Dt.match(jt.label)) {
                    let dt = jt.displayLabel ? tt ? tt(jt, bt.matched) : [] : bt.matched,
                      Wt = bt.score + (jt.boost || 0);
                    if (Kt(new Jt(jt, Vt.source, dt, Wt)), "object" == typeof jt.section && "dynamic" === jt.section.rank) {
                      let {
                        name: tt
                      } = jt.section;
                      qt || (qt = Object.create(null)), qt[tt] = Math.max(Wt, qt[tt] || -1e9)
                    }
                  }
              }
            } if (dt) {
            let tt = Object.create(null),
              jt = 0,
              Kt = (tt, jt) => ("dynamic" === tt.rank && "dynamic" === jt.rank ? qt[jt.name] - qt[tt.name] : 0) || ("number" == typeof tt.rank ? tt.rank : 1e9) - ("number" == typeof jt.rank ? jt.rank : 1e9) || (tt.name < jt.name ? -1 : 1);
            for (let bt of dt.sort(Kt)) jt -= 1e5, tt[bt.name] = jt;
            for (let dt of bt) {
              let {
                section: jt
              } = dt.completion;
              jt && (dt.score += tt["string" == typeof jt ? jt : jt.name])
            }
          }
          let Dt = [],
            Qt = null,
            Ct = Wt.compareCompletions;
          for (let Jt of bt.sort(((tt, jt) => jt.score - tt.score || Ct(tt.completion, jt.completion)))) {
            let tt = Jt.completion;
            !Qt || Qt.label != tt.label || Qt.detail != tt.detail || null != Qt.type && null != tt.type && Qt.type != tt.type || Qt.apply != tt.apply || Qt.boost != tt.boost ? Dt.push(Jt) : Mt(Jt.completion) > Mt(Qt) && (Dt[Dt.length - 1] = Jt), Qt = Jt.completion
          }
          return Dt
        }(tt, jt);
        if (!Wt.length) return dt && tt.some((tt => tt.isPending)) ? dt.setDisabled() : null;
        let Dt = jt.facet(lt).selectOnOpen ? 0 : -1;
        if (dt && dt.selected != Dt && -1 != dt.selected) {
          let tt = dt.options[dt.selected].completion;
          for (let jt = 0; jt < Wt.length; jt++)
            if (Wt[jt].completion == tt) {
              Dt = jt;
              break
            }
        }
        return new Ht(Wt, et(bt, Dt), {
          pos: tt.reduce(((tt, jt) => jt.hasResult() ? Math.min(tt, jt.from) : tt), 1e8),
          create: gt,
          above: qt.aboveCursor
        }, dt ? dt.timestamp : Date.now(), Dt, !1)
      }
      map(tt) {
        return new Ht(this.options, this.attrs, {
          ...this.tooltip,
          pos: tt.mapPos(this.tooltip.pos)
        }, this.timestamp, this.selected, this.disabled)
      }
      setDisabled() {
        return new Ht(this.options, this.attrs, this.tooltip, this.timestamp, this.selected, !0)
      }
    }
    class ct {
      constructor(tt, jt, bt) {
        this.active = tt, this.id = jt, this.open = bt
      }
      static start() {
        return new ct(Ut, "cm-ac-" + Math.floor(2e6 * Math.random()).toString(36), null)
      }
      update(tt) {
        let {
          state: jt
        } = tt, bt = jt.facet(lt), dt = (bt.override || jt.languageDataAt("autocomplete", Vt(jt)).map(ot)).map((jt => (this.active.find((tt => tt.source == jt)) || new xt(jt, this.active.some((tt => 0 != tt.state)) ? 1 : 0)).update(tt, bt)));
        dt.length == this.active.length && dt.every(((tt, jt) => tt == this.active[jt])) && (dt = this.active);
        let qt = this.open,
          Kt = tt.effects.some((tt => tt.is(Zt)));
        qt && tt.docChanged && (qt = qt.map(tt.changes)), tt.selection || dt.some((jt => jt.hasResult() && tt.changes.touchesRange(jt.from, jt.to))) || ! function(tt, jt) {
          if (tt == jt) return !0;
          for (let bt = 0, dt = 0;;) {
            for (; bt < tt.length && !tt[bt].hasResult();) bt++;
            for (; dt < jt.length && !jt[dt].hasResult();) dt++;
            let qt = bt == tt.length,
              Kt = dt == jt.length;
            if (qt || Kt) return qt == Kt;
            if (tt[bt++].result != jt[dt++].result) return !1
          }
        }(dt, this.active) || Kt ? qt = Ht.build(dt, jt, this.id, qt, bt, Kt) : qt && qt.disabled && !dt.some((tt => tt.isPending)) && (qt = null), !qt && dt.every((tt => !tt.isPending)) && dt.some((tt => tt.hasResult())) && (dt = dt.map((tt => tt.hasResult() ? new xt(tt.source, 0) : tt)));
        for (let Wt of tt.effects) Wt.is(Nt) && (qt = qt && qt.setSelected(Wt.value, this.id));
        return dt == this.active && qt == this.open ? this : new ct(dt, this.id, qt)
      }
      get tooltip() {
        return this.open ? this.open.tooltip : null
      }
      get attrs() {
        return this.open ? this.open.attrs : this.active.length ? st : mt
      }
    }
    const st = {
        "aria-autocomplete": "list"
      },
      mt = {};

    function et(tt, jt) {
      let bt = {
        "aria-autocomplete": "list",
        "aria-haspopup": "listbox",
        "aria-controls": tt
      };
      return jt > -1 && (bt["aria-activedescendant"] = tt + "-" + jt), bt
    }
    const Ut = [];

    function Gt(tt, jt) {
      if (tt.isUserEvent("input.complete")) {
        let bt = tt.annotation(It);
        if (bt && jt.activateOnCompletion(bt)) return 12
      }
      let bt = tt.isUserEvent("input.type");
      return bt && jt.activateOnTyping ? 5 : bt ? 1 : tt.isUserEvent("delete.backward") ? 2 : tt.selection ? 8 : tt.docChanged ? 16 : 0
    }
    class xt {
      constructor(tt, jt) {
        let bt = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this.source = tt, this.state = jt, this.explicit = bt
      }
      hasResult() {
        return !1
      }
      get isPending() {
        return 1 == this.state
      }
      update(tt, jt) {
        let bt = Gt(tt, jt),
          dt = this;
        (8 & bt || 16 & bt && this.touches(tt)) && (dt = new xt(dt.source, 0)), 4 & bt && 0 == dt.state && (dt = new xt(this.source, 1)), dt = dt.updateFor(tt, bt);
        for (let qt of tt.effects)
          if (qt.is(rt)) dt = new xt(dt.source, 1, qt.value);
          else if (qt.is(it)) dt = new xt(dt.source, 0);
        else if (qt.is(Zt))
          for (let tt of qt.value) tt.source == dt.source && (dt = tt);
        return dt
      }
      updateFor(tt, jt) {
        return this.map(tt.changes)
      }
      map(tt) {
        return this
      }
      touches(tt) {
        return tt.changes.touchesRange(Vt(tt.state))
      }
    }
    class ht extends xt {
      constructor(tt, jt, bt, dt, qt, Kt) {
        super(tt, 3, jt), this.limit = bt, this.result = dt, this.from = qt, this.to = Kt
      }
      hasResult() {
        return !0
      }
      updateFor(tt, jt) {
        var bt;
        if (!(3 & jt)) return this.map(tt.changes);
        let dt = this.result;
        dt.map && !tt.changes.empty && (dt = dt.map(dt, tt.changes));
        let qt = tt.changes.mapPos(this.from),
          Kt = tt.changes.mapPos(this.to, 1),
          Dt = Vt(tt.state);
        if (Dt > Kt || !dt || 2 & jt && (Vt(tt.startState) == this.from || Dt < this.limit)) return new xt(this.source, 4 & jt ? 1 : 0);
        let Qt = tt.changes.mapPos(this.limit);
        return function(tt, jt, bt, dt) {
          if (!tt) return !1;
          let qt = jt.sliceDoc(bt, dt);
          return "function" == typeof tt ? tt(qt, bt, dt, jt) : pt(tt, !0).test(qt)
        }(dt.validFor, tt.state, qt, Kt) ? new ht(this.source, this.explicit, Qt, dt, qt, Kt) : dt.update && (dt = dt.update(dt, qt, Kt, new Wt(tt.state, Dt, !1))) ? new ht(this.source, this.explicit, Qt, dt, dt.from, null !== (bt = dt.to) && void 0 !== bt ? bt : Vt(tt.state)) : new xt(this.source, 1, this.explicit)
      }
      map(tt) {
        if (tt.empty) return this;
        return (this.result.map ? this.result.map(this.result, tt) : this.result) ? new ht(this.source, this.explicit, tt.mapPos(this.limit), this.result, tt.mapPos(this.from), tt.mapPos(this.to, 1)) : new xt(this.source, 0)
      }
      touches(tt) {
        return tt.changes.touchesRange(this.from, this.to)
      }
    }
    const Zt = dt.B.define({
        map: (tt, jt) => tt.map((tt => tt.map(jt)))
      }),
      Pt = dt.F.define({
        create: () => ct.start(),
        update: (tt, jt) => tt.update(jt),
        provide: tt => [qt.ob.from(tt, (tt => tt.tooltip)), qt.h.contentAttributes.from(tt, (tt => tt.attrs))]
      });

    function ut(tt, jt) {
      const bt = jt.completion.apply || jt.completion.label;
      let dt = tt.state.field(Pt).active.find((tt => tt.source == jt.source));
      return dt instanceof ht && ("string" == typeof bt ? tt.dispatch({
        ...Tt(tt.state, bt, dt.from, dt.to),
        annotations: It.of(jt.completion)
      }) : bt(tt, jt.completion, dt.from, dt.to), !0)
    }
    const gt = St(Pt, ut);

    function Xt(tt) {
      let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "option";
      return bt => {
        let dt = bt.state.field(Pt, !1);
        if (!dt || !dt.open || dt.open.disabled || Date.now() - dt.open.timestamp < bt.state.facet(lt).interactionDelay) return !1;
        let Kt, Wt = 1;
        "page" == jt && (Kt = (0, qt.B)(bt, dt.open.tooltip)) && (Wt = Math.max(2, Math.floor(Kt.dom.offsetHeight / Kt.dom.querySelector("li").offsetHeight) - 1));
        let {
          length: Dt
        } = dt.open.options, Qt = dt.open.selected > -1 ? dt.open.selected + Wt * (tt ? 1 : -1) : tt ? 0 : Dt - 1;
        return Qt < 0 ? Qt = "page" == jt ? 0 : Dt - 1 : Qt >= Dt && (Qt = "page" == jt ? Dt - 1 : 0), bt.dispatch({
          effects: Nt.of(Qt)
        }), !0
      }
    }
    const Et = tt => !!tt.state.field(Pt, !1) && (tt.dispatch({
      effects: rt.of(!0)
    }), !0);
    class Ft {
      constructor(tt, jt) {
        this.active = tt, this.context = jt, this.time = Date.now(), this.updates = [], this.done = void 0
      }
    }
    const yt = qt.m.fromClass(class {
        constructor(tt) {
          this.view = tt, this.debounceUpdate = -1, this.running = [], this.debounceAccept = -1, this.pendingStart = !1, this.composing = 0;
          for (let jt of tt.state.field(Pt).active) jt.isPending && this.startQuery(jt)
        }
        update(tt) {
          let jt = tt.state.field(Pt),
            bt = tt.state.facet(lt);
          if (!tt.selectionSet && !tt.docChanged && tt.startState.field(Pt) == jt) return;
          let dt = tt.transactions.some((tt => {
            let jt = Gt(tt, bt);
            return 8 & jt || (tt.selection || tt.docChanged) && !(3 & jt)
          }));
          for (let Dt = 0; Dt < this.running.length; Dt++) {
            let jt = this.running[Dt];
            if (dt || jt.context.abortOnDocChange && tt.docChanged || jt.updates.length + tt.transactions.length > 50 && Date.now() - jt.time > 1e3) {
              for (let tt of jt.context.abortListeners) try {
                tt()
              } catch (Wt) {
                (0, qt.V)(this.view.state, Wt)
              }
              jt.context.abortListeners = null, this.running.splice(Dt--, 1)
            } else jt.updates.push(...tt.transactions)
          }
          this.debounceUpdate > -1 && clearTimeout(this.debounceUpdate), tt.transactions.some((tt => tt.effects.some((tt => tt.is(rt))))) && (this.pendingStart = !0);
          let Kt = this.pendingStart ? 50 : bt.activateOnTypingDelay;
          if (this.debounceUpdate = jt.active.some((tt => tt.isPending && !this.running.some((jt => jt.active.source == tt.source)))) ? setTimeout((() => this.startUpdate()), Kt) : -1, 0 != this.composing)
            for (let qt of tt.transactions) qt.isUserEvent("input.type") ? this.composing = 2 : 2 == this.composing && qt.selection && (this.composing = 3)
        }
        startUpdate() {
          this.debounceUpdate = -1, this.pendingStart = !1;
          let {
            state: tt
          } = this.view, jt = tt.field(Pt);
          for (let bt of jt.active) bt.isPending && !this.running.some((tt => tt.active.source == bt.source)) && this.startQuery(bt);
          this.running.length && jt.open && jt.open.disabled && (this.debounceAccept = setTimeout((() => this.accept()), this.view.state.facet(lt).updateSyncTime))
        }
        startQuery(tt) {
          let {
            state: jt
          } = this.view, bt = Vt(jt), dt = new Wt(jt, bt, tt.explicit, this.view), Kt = new Ft(tt, dt);
          this.running.push(Kt), Promise.resolve(tt.source(dt)).then((tt => {
            Kt.context.aborted || (Kt.done = tt || null, this.scheduleAccept())
          }), (tt => {
            this.view.dispatch({
              effects: it.of(null)
            }), (0, qt.V)(this.view.state, tt)
          }))
        }
        scheduleAccept() {
          this.running.every((tt => void 0 !== tt.done)) ? this.accept() : this.debounceAccept < 0 && (this.debounceAccept = setTimeout((() => this.accept()), this.view.state.facet(lt).updateSyncTime))
        }
        accept() {
          var tt;
          this.debounceAccept > -1 && clearTimeout(this.debounceAccept), this.debounceAccept = -1;
          let jt = [],
            bt = this.view.state.facet(lt),
            dt = this.view.state.field(Pt);
          for (let qt = 0; qt < this.running.length; qt++) {
            let Kt = this.running[qt];
            if (void 0 === Kt.done) continue;
            if (this.running.splice(qt--, 1), Kt.done) {
              let dt = Vt(Kt.updates.length ? Kt.updates[0].startState : this.view.state),
                qt = Math.min(dt, Kt.done.from + (Kt.active.explicit ? 0 : 1)),
                Wt = new ht(Kt.active.source, Kt.active.explicit, qt, Kt.done, Kt.done.from, null !== (tt = Kt.done.to) && void 0 !== tt ? tt : dt);
              for (let tt of Kt.updates) Wt = Wt.update(tt, bt);
              if (Wt.hasResult()) {
                jt.push(Wt);
                continue
              }
            }
            let Wt = dt.active.find((tt => tt.source == Kt.active.source));
            if (Wt && Wt.isPending)
              if (null == Kt.done) {
                let tt = new xt(Kt.active.source, 0);
                for (let jt of Kt.updates) tt = tt.update(jt, bt);
                tt.isPending || jt.push(tt)
              } else this.startQuery(Wt)
          }(jt.length || dt.open && dt.open.disabled) && this.view.dispatch({
            effects: Zt.of(jt)
          })
        }
      }, {
        eventHandlers: {
          blur(tt) {
            let jt = this.view.state.field(Pt, !1);
            if (jt && jt.tooltip && this.view.state.facet(lt).closeOnBlur) {
              let bt = jt.open && (0, qt.B)(this.view, jt.open.tooltip);
              bt && bt.dom.contains(tt.relatedTarget) || setTimeout((() => this.view.dispatch({
                effects: it.of(null)
              })), 10)
            }
          },
          compositionstart() {
            this.composing = 1
          },
          compositionend() {
            3 == this.composing && setTimeout((() => this.view.dispatch({
              effects: rt.of(!1)
            })), 20), this.composing = 0
          }
        }
      }),
      Lt = "object" == typeof navigator && /Win/.test(navigator.platform),
      kt = dt.n.highest(qt.h.domEventHandlers({
        keydown(tt, jt) {
          let bt = jt.state.field(Pt, !1);
          if (!bt || !bt.open || bt.open.disabled || bt.open.selected < 0 || tt.key.length > 1 || tt.ctrlKey && (!Lt || !tt.altKey) || tt.metaKey) return !1;
          let dt = bt.open.options[bt.open.selected],
            qt = bt.active.find((tt => tt.source == dt.source)),
            Kt = dt.completion.commitCharacters || qt.result.commitCharacters;
          return Kt && Kt.indexOf(tt.key) > -1 && ut(jt, dt), !1
        }
      })),
      ft = qt.h.baseTheme({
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
    class wt {
      constructor(tt, jt, bt, dt) {
        this.field = tt, this.line = jt, this.from = bt, this.to = dt
      }
    }
    class At {
      constructor(tt, jt, bt) {
        this.field = tt, this.from = jt, this.to = bt
      }
      map(tt) {
        let jt = tt.mapPos(this.from, -1, dt.l.TrackDel),
          bt = tt.mapPos(this.to, 1, dt.l.TrackDel);
        return null == jt || null == bt ? null : new At(this.field, jt, bt)
      }
    }
    class tj {
      constructor(tt, jt) {
        this.lines = tt, this.fieldPositions = jt
      }
      instantiate(tt, jt) {
        let bt = [],
          dt = [jt],
          qt = tt.doc.lineAt(jt),
          Wt = /^\s*/.exec(qt.text)[0];
        for (let Qt of this.lines) {
          if (bt.length) {
            let bt = Wt,
              qt = /^\t*/.exec(Qt)[0].length;
            for (let jt = 0; jt < qt; jt++) bt += tt.facet(Kt.Z);
            dt.push(jt + bt.length - qt), Qt = bt + Qt.slice(qt)
          }
          bt.push(Qt), jt += Qt.length + 1
        }
        let Dt = this.fieldPositions.map((tt => new At(tt.field, dt[tt.line] + tt.from, dt[tt.line] + tt.to)));
        return {
          text: bt,
          Dn: Dt
        }
      }
      static parse(tt) {
        let jt, bt = [],
          dt = [],
          qt = [];
        for (let Kt of tt.split(/\r\n?|\n/)) {
          for (; jt = /[#$]\{(?:(\d+)(?::([^{}]*))?|((?:\\[{}]|[^{}])*))\}/.exec(Kt);) {
            let tt = jt[1] ? +jt[1] : null,
              Wt = jt[2] || jt[3] || "",
              Dt = -1,
              Qt = Wt.replace(/\\[{}]/g, (tt => tt[1]));
            for (let jt = 0; jt < bt.length; jt++)(null != tt ? bt[jt].seq == tt : Qt && bt[jt].name == Qt) && (Dt = jt);
            if (Dt < 0) {
              let jt = 0;
              for (; jt < bt.length && (null == tt || null != bt[jt].seq && bt[jt].seq < tt);) jt++;
              bt.splice(jt, 0, {
                seq: tt,
                name: Qt
              }), Dt = jt;
              for (let tt of qt) tt.field >= Dt && tt.field++
            }
            for (let bt of qt)
              if (bt.line == dt.length && bt.from > jt.index) {
                let tt = jt[2] ? 3 + (jt[1] || "").length : 2;
                bt.from -= tt, bt.to -= tt
              } qt.push(new wt(Dt, dt.length, jt.index, jt.index + Qt.length)), Kt = Kt.slice(0, jt.index) + Wt + Kt.slice(jt.index + jt[0].length)
          }
          Kt = Kt.replace(/\\([{}])/g, ((tt, jt, bt) => {
            for (let Kt of qt) Kt.line == dt.length && Kt.from > bt && (Kt.from--, Kt.to--);
            return jt
          })), dt.push(Kt)
        }
        return new tj(dt, qt)
      }
    }
    let jj = qt.d.widget({
        widget: new class extends qt.o {
          toDOM() {
            let tt = document.createElement("span");
            return tt.className = "cm-snippetFieldPosition", tt
          }
          ignoreEvent() {
            return !1
          }
        }
      }),
      bj = qt.d.mark({
        class: "cm-snippetField"
      });
    class dj {
      constructor(tt, jt) {
        this.Dn = tt, this.active = jt, this.deco = qt.d.set(tt.map((tt => (tt.from == tt.to ? jj : bj).range(tt.from, tt.to))), !0)
      }
      map(tt) {
        let jt = [];
        for (let bt of this.Dn) {
          let dt = bt.map(tt);
          if (!dt) return null;
          jt.push(dt)
        }
        return new dj(jt, this.active)
      }
      selectionInsideField(tt) {
        return tt.Dn.every((tt => this.Dn.some((jt => jt.field == this.active && jt.from <= tt.from && jt.to >= tt.to))))
      }
    }
    const qj = dt.B.define({
        map: (tt, jt) => tt && tt.map(jt)
      }),
      Kj = dt.B.define(),
      Wj = dt.F.define({
        create: () => null,
        update(tt, jt) {
          for (let bt of jt.effects) {
            if (bt.is(qj)) return bt.value;
            if (bt.is(Kj) && tt) return new dj(tt.Dn, bt.value)
          }
          return tt && jt.docChanged && (tt = tt.map(jt.changes)), tt && jt.selection && !tt.selectionInsideField(jt.selection) && (tt = null), tt
        },
        provide: tt => qt.h.Yd.from(tt, (tt => tt ? tt.deco : qt.d.none))
      });

    function Dj(tt, jt) {
      return dt.e.create(tt.filter((tt => tt.field == jt)).map((tt => dt.e.range(tt.from, tt.to))))
    }

    function aj(tt) {
      let jt = tj.parse(tt);
      return (tt, bt, qt, Kt) => {
        let {
          text: Wt,
          Dn: Dt
        } = jt.instantiate(tt.state, qt), {
          main: Qt
        } = tt.state.selection, Ct = {
          changes: {
            from: qt,
            to: Kt == Qt.from ? Qt.to : Kt,
            insert: dt.G.of(Wt)
          },
          scrollIntoView: !0,
          annotations: bt ? [It.of(bt), dt.I.userEvent.of("input.complete")] : void 0
        };
        if (Dt.length && (Ct.selection = Dj(Dt, 0)), Dt.some((tt => tt.field > 0))) {
          let jt = new dj(Dt, 0),
            bt = Ct.effects = [qj.of(jt)];
          void 0 === tt.state.field(Wj, !1) && bt.push(dt.B.appendConfig.of([Wj, Vj, Ij, ft]))
        }
        tt.dispatch(tt.state.update(Ct))
      }
    }

    function Qj(tt) {
      return jt => {
        let {
          state: bt,
          dispatch: dt
        } = jt, qt = bt.field(Wj, !1);
        if (!qt || tt < 0 && 0 == qt.active) return !1;
        let Kt = qt.active + tt,
          Wt = tt > 0 && !qt.Dn.some((jt => jt.field == Kt + tt));
        return dt(bt.update({
          selection: Dj(qt.Dn, Kt),
          effects: qj.of(Wt ? null : new dj(qt.Dn, Kt)),
          scrollIntoView: !0
        })), !0
      }
    }
    const Cj = [{
        key: "Tab",
        run: Qj(1),
        shift: Qj(-1)
      }, {
        key: "Escape",
        run: tt => {
          let {
            state: jt,
            dispatch: bt
          } = tt;
          return !!jt.field(Wj, !1) && (bt(jt.update({
            effects: qj.of(null)
          })), !0)
        }
      }],
      Jj = dt.j.define({
        combine: tt => tt.length ? tt[0] : Cj
      }),
      Vj = dt.n.highest(qt.O.compute([Jj], (tt => tt.facet(Jj))));

    function pj(tt, jt) {
      return {
        ...jt,
        apply: aj(tt)
      }
    }
    const Ij = qt.h.domEventHandlers({
      mousedown(tt, jt) {
        let bt, dt = jt.state.field(Wj, !1);
        if (!dt || null == (bt = jt.posAtCoords({
            x: tt.clientX,
            y: tt.clientY
          }))) return !1;
        let qt = dt.Dn.find((tt => tt.from <= bt && tt.to >= bt));
        return !(!qt || qt.field == dt.active) && (jt.dispatch({
          selection: Dj(dt.Dn, qt.field),
          effects: qj.of(dt.Dn.some((tt => tt.field > qt.field)) ? new dj(dt.Dn, qt.field) : null),
          scrollIntoView: !0
        }), !0)
      }
    });
    const Tj = {
        brackets: ["(", "[", "{", "'", '"'],
        before: ")]}:;>",
        stringPrefixes: []
      },
      nj = dt.B.define({
        map(tt, jt) {
          let bt = jt.mapPos(tt, -1, dt.l.TrackAfter);
          return null == bt ? void 0 : bt
        }
      }),
      oj = new class extends dt.x {};
    oj.startSide = 1, oj.endSide = -1;
    const rj = dt.F.define({
      create: () => dt.t.empty,
      update(tt, jt) {
        if (tt = tt.map(jt.changes), jt.selection) {
          let bt = jt.state.doc.lineAt(jt.selection.main.head);
          tt = tt.update({
            filter: tt => tt >= bt.from && tt <= bt.to
          })
        }
        for (let bt of jt.effects) bt.is(nj) && (tt = tt.update({
          add: [oj.range(bt.value, bt.value + 1)]
        }));
        return tt
      }
    });

    function ij() {
      return [Yj, rj]
    }
    const Rj = "()[]{}<>\xab\xbb\xbb\xab\uff3b\uff3d\uff5b\uff5d";

    function zj(tt) {
      for (let jt = 0; jt < 16; jt += 2)
        if (Rj.charCodeAt(jt) == tt) return Rj.charAt(jt + 1);
      return (0, dt.Y)(tt < 128 ? tt : tt + 1)
    }

    function lj(tt, jt) {
      return tt.languageDataAt("closeBrackets", jt)[0] || Tj
    }
    const Bj = "object" == typeof navigator && /Android\b/.test(navigator.userAgent),
      Yj = qt.h.inputHandler.of(((tt, jt, bt, qt) => {
        if ((Bj ? tt.composing : tt.compositionStarted) || tt.state.readOnly) return !1;
        let Kt = tt.state.selection.main;
        if (qt.length > 2 || 2 == qt.length && 1 == (0, dt.N)((0, dt.J)(qt, 0)) || jt != Kt.from || bt != Kt.to) return !1;
        let Wt = function(tt, jt) {
          let bt = lj(tt, tt.selection.main.head),
            qt = bt.brackets || Tj.brackets;
          for (let Kt of qt) {
            let Wt = zj((0, dt.J)(Kt, 0));
            if (jt == Kt) return Wt == Kt ? Hj(tt, Kt, qt.indexOf(Kt + Kt + Kt) > -1, bt) : Sj(tt, Kt, Wt, bt.before || Tj.before);
            if (jt == Wt && vj(tt, tt.selection.main.from)) return Mj(tt, Kt, Wt)
          }
          return null
        }(tt.state, qt);
        return !!Wt && (tt.dispatch(Wt), !0)
      })),
      Nj = [{
        key: "Backspace",
        run: tt => {
          let {
            state: jt,
            dispatch: bt
          } = tt;
          if (jt.readOnly) return !1;
          let qt = lj(jt, jt.selection.main.head).brackets || Tj.brackets,
            Kt = null,
            Wt = jt.changeByRange((tt => {
              if (tt.empty) {
                let bt = function(tt, jt) {
                  let bt = tt.sliceString(jt - 2, jt);
                  return (0, dt.N)((0, dt.J)(bt, 0)) == bt.length ? bt : bt.slice(1)
                }(jt.doc, tt.head);
                for (let Kt of qt)
                  if (Kt == bt && Oj(jt.doc, tt.head) == zj((0, dt.J)(Kt, 0))) return {
                    changes: {
                      from: tt.head - Kt.length,
                      to: tt.head + Kt.length
                    },
                    range: dt.e.cursor(tt.head - Kt.length)
                  }
              }
              return {
                range: Kt = tt
              }
            }));
          return Kt || bt(jt.update(Wt, {
            scrollIntoView: !0,
            userEvent: "delete.backward"
          })), !Kt
        }
      }];

    function vj(tt, jt) {
      let bt = !1;
      return tt.field(rj).between(0, tt.doc.length, (tt => {
        tt == jt && (bt = !0)
      })), bt
    }

    function Oj(tt, jt) {
      let bt = tt.sliceString(jt, jt + 2);
      return bt.slice(0, (0, dt.N)((0, dt.J)(bt, 0)))
    }

    function Sj(tt, jt, bt, qt) {
      let Kt = null,
        Wt = tt.changeByRange((Wt => {
          if (!Wt.empty) return {
            changes: [{
              insert: jt,
              from: Wt.from
            }, {
              insert: bt,
              from: Wt.to
            }],
            effects: nj.of(Wt.to + jt.length),
            range: dt.e.range(Wt.anchor + jt.length, Wt.head + jt.length)
          };
          let Dt = Oj(tt.doc, Wt.head);
          return !Dt || /\s/.test(Dt) || qt.indexOf(Dt) > -1 ? {
            changes: {
              insert: jt + bt,
              from: Wt.head
            },
            effects: nj.of(Wt.head + jt.length),
            range: dt.e.cursor(Wt.head + jt.length)
          } : {
            range: Kt = Wt
          }
        }));
      return Kt ? null : tt.update(Wt, {
        scrollIntoView: !0,
        userEvent: "input.type"
      })
    }

    function Mj(tt, jt, bt) {
      let qt = null,
        Kt = tt.changeByRange((jt => jt.empty && Oj(tt.doc, jt.head) == bt ? {
          changes: {
            from: jt.head,
            to: jt.head + bt.length,
            insert: bt
          },
          range: dt.e.cursor(jt.head + bt.length)
        } : qt = {
          range: jt
        }));
      return qt ? null : tt.update(Kt, {
        scrollIntoView: !0,
        userEvent: "input.type"
      })
    }

    function Hj(tt, jt, bt, qt) {
      let Wt = qt.stringPrefixes || Tj.stringPrefixes,
        Dt = null,
        Qt = tt.changeByRange((qt => {
          if (!qt.empty) return {
            changes: [{
              insert: jt,
              from: qt.from
            }, {
              insert: jt,
              from: qt.to
            }],
            effects: nj.of(qt.to + jt.length),
            range: dt.e.range(qt.anchor + jt.length, qt.head + jt.length)
          };
          let Qt, Ct = qt.head,
            Jt = Oj(tt.doc, Ct);
          if (Jt == jt) {
            if (cj(tt, Ct)) return {
              changes: {
                insert: jt + jt,
                from: Ct
              },
              effects: nj.of(Ct + jt.length),
              range: dt.e.cursor(Ct + jt.length)
            };
            if (vj(tt, Ct)) {
              let qt = bt && tt.sliceDoc(Ct, Ct + 3 * jt.length) == jt + jt + jt ? jt + jt + jt : jt;
              return {
                changes: {
                  from: Ct,
                  to: Ct + qt.length,
                  insert: qt
                },
                range: dt.e.cursor(Ct + qt.length)
              }
            }
          } else {
            if (bt && tt.sliceDoc(Ct - 2 * jt.length, Ct) == jt + jt && (Qt = sj(tt, Ct - 2 * jt.length, Wt)) > -1 && cj(tt, Qt)) return {
              changes: {
                insert: jt + jt + jt + jt,
                from: Ct
              },
              effects: nj.of(Ct + jt.length),
              range: dt.e.cursor(Ct + jt.length)
            };
            if (tt.charCategorizer(Ct)(Jt) != dt.d.Word && sj(tt, Ct, Wt) > -1 && ! function(tt, jt, bt, dt) {
                let qt = (0, Kt.ib)(tt).resolveInner(jt, -1),
                  Wt = dt.reduce(((tt, jt) => Math.max(tt, jt.length)), 0);
                for (let Kt = 0; Kt < 5; Kt++) {
                  let Kt = tt.sliceDoc(qt.from, Math.min(qt.to, qt.from + bt.length + Wt)),
                    Dt = Kt.indexOf(bt);
                  if (!Dt || Dt > -1 && dt.indexOf(Kt.slice(0, Dt)) > -1) {
                    let jt = qt.firstChild;
                    for (; jt && jt.from == qt.from && jt.to - jt.from > bt.length + Dt;) {
                      if (tt.sliceDoc(jt.to - bt.length, jt.to) == bt) return !1;
                      jt = jt.firstChild
                    }
                    return !0
                  }
                  let Qt = qt.to == jt && qt.parent;
                  if (!Qt) break;
                  qt = Qt
                }
                return !1
              }(tt, Ct, jt, Wt)) return {
              changes: {
                insert: jt + jt,
                from: Ct
              },
              effects: nj.of(Ct + jt.length),
              range: dt.e.cursor(Ct + jt.length)
            }
          }
          return {
            range: Dt = qt
          }
        }));
      return Dt ? null : tt.update(Qt, {
        scrollIntoView: !0,
        userEvent: "input.type"
      })
    }

    function cj(tt, jt) {
      let bt = (0, Kt.ib)(tt).resolveInner(jt + 1);
      return bt.parent && bt.from == jt
    }

    function sj(tt, jt, bt) {
      let qt = tt.charCategorizer(jt);
      if (qt(tt.sliceDoc(jt - 1, jt)) != dt.d.Word) return jt;
      for (let Kt of bt) {
        let bt = jt - Kt.length;
        if (tt.sliceDoc(bt, jt) == Kt && qt(tt.sliceDoc(bt - 1, bt)) != dt.d.Word) return bt
      }
      return -1
    }

    function mj() {
      let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [kt, Pt, lt.of(tt), yt, Uj, ft]
    }
    const ej = [{
        key: "Ctrl-Space",
        run: Et
      }, {
        mac: "Alt-`",
        run: Et
      }, {
        mac: "Alt-i",
        run: Et
      }, {
        key: "Escape",
        run: tt => {
          let jt = tt.state.field(Pt, !1);
          return !(!jt || !jt.active.some((tt => 0 != tt.state))) && (tt.dispatch({
            effects: it.of(null)
          }), !0)
        }
      }, {
        key: "ArrowDown",
        run: Xt(!0)
      }, {
        key: "ArrowUp",
        run: Xt(!1)
      }, {
        key: "PageDown",
        run: Xt(!0, "page")
      }, {
        key: "PageUp",
        run: Xt(!1, "page")
      }, {
        key: "Enter",
        run: tt => {
          let jt = tt.state.field(Pt, !1);
          return !(tt.state.readOnly || !jt || !jt.open || jt.open.selected < 0 || jt.open.disabled || Date.now() - jt.open.timestamp < tt.state.facet(lt).interactionDelay) && ut(tt, jt.open.options[jt.open.selected])
        }
      }],
      Uj = dt.n.highest(qt.O.computeN([lt], (tt => tt.facet(lt).defaultKeymap ? [ej] : [])))
  },
  53848: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => Ct,
      g: () => pt,
      j: () => Jt,
      l: () => Vt
    });
    var dt = bt(53731);
    class qt {
      constructor(tt, jt, bt, dt) {
        this.origin = tt, this.changes = jt, this.effects = bt, this.clientID = dt
      }
    }
    class Kt {
      constructor(tt, jt) {
        this.version = tt, this.unconfirmed = jt
      }
    }
    const Wt = dt.j.define({
        combine(tt) {
          let jt = (0, dt.P)(tt, {
            startVersion: 0,
            clientID: null,
            sharedEffects: () => []
          }, {
            generatedID: tt => tt
          });
          return null == jt.clientID && (jt.clientID = tt.length && tt[0].generatedID || ""), jt
        }
      }),
      Dt = dt.b.define(),
      Qt = dt.F.define({
        create: tt => new Kt(tt.facet(Wt).startVersion, []),
        update(tt, jt) {
          let bt = jt.annotation(Dt);
          if (bt) return bt;
          let {
            sharedEffects: dt,
            clientID: Qt
          } = jt.startState.facet(Wt), Ct = dt(jt);
          return Ct.length || !jt.changes.empty ? new Kt(tt.version, tt.unconfirmed.concat(new qt(jt, jt.changes, Ct, Qt))) : tt
        }
      });

    function Ct() {
      let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [Qt, Wt.of(Object.assign({
        generatedID: Math.floor(1e9 * Math.random()).toString(36)
      }, tt))]
    }

    function Jt(tt, jt) {
      let {
        version: bt,
        unconfirmed: Ct
      } = tt.field(Qt), {
        clientID: Jt
      } = tt.facet(Wt);
      bt += jt.length;
      let Vt = [],
        pt = null,
        It = 0;
      for (let qt of jt) {
        let tt = It < Ct.length ? Ct[It] : null;
        tt && tt.clientID == qt.clientID ? (pt && (pt = pt.map(tt.changes, !0)), Vt = dt.B.mapEffects(Vt, qt.changes), It++) : (Vt = dt.B.mapEffects(Vt, qt.changes), qt.effects && (Vt = Vt.concat(qt.effects)), pt = pt ? pt.compose(qt.changes) : qt.changes)
      }
      if (It && (Ct = Ct.slice(It)), Ct.length && (pt && (Ct = Ct.map((tt => {
          let jt = tt.changes.map(pt);
          return pt = pt.map(tt.changes, !0), new qt(tt.origin, jt, dt.B.mapEffects(tt.effects, pt), Jt)
        }))), Vt.length)) {
        let tt = Ct.reduce(((tt, jt) => tt.compose(jt.changes)), dt.ChangeSet.empty(Ct[0].changes.length));
        Vt = dt.B.mapEffects(Vt, tt)
      }
      return pt ? tt.update({
        changes: pt,
        effects: Vt,
        annotations: [dt.I.addToHistory.of(!1), dt.I.remote.of(!0), Dt.of(new Kt(bt, Ct))],
        filter: !1
      }) : tt.update({
        annotations: [Dt.of(new Kt(bt, Ct))]
      })
    }

    function Vt(tt) {
      return tt.field(Qt).unconfirmed
    }

    function pt(tt) {
      return tt.field(Qt).version
    }
  },
  53752: (tt, jt, bt) => {
    bt.d(jt, {
      c: () => nj
    });
    var dt = bt(53748);
    class qt {
      constructor(tt, jt, bt, dt, qt, Kt, Wt, Dt, Qt) {
        let Ct = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0,
          Jt = arguments.length > 10 ? arguments[10] : void 0;
        this.p = tt, this.stack = jt, this.state = bt, this.reducePos = dt, this.pos = qt, this.score = Kt, this.buffer = Wt, this.bufferBase = Dt, this.curContext = Qt, this.lookAhead = Ct, this.parent = Jt
      }
      toString() {
        return `[${this.stack.filter(((tt,jt)=>jt%3==0)).concat(this.state)}]@${this.pos}${this.score?"!"+this.score:""}`
      }
      static start(tt, jt) {
        let bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          dt = tt.parser.context;
        return new qt(tt, [], jt, bt, bt, 0, [], 0, dt ? new Kt(dt, dt.start) : null, 0, null)
      }
      get context() {
        return this.curContext ? this.curContext.context : null
      }
      pushState(tt, jt) {
        this.stack.push(this.state, jt, this.bufferBase + this.buffer.length), this.state = tt
      }
      reduce(tt) {
        var jt;
        let bt = tt >> 19,
          dt = 65535 & tt,
          {
            parser: qt
          } = this.p,
          Kt = this.reducePos < this.pos - 25 && this.setLookAhead(this.pos),
          Wt = qt.dynamicPrecedence(dt);
        if (Wt && (this.score += Wt), 0 == bt) return this.pushState(qt.getGoto(this.state, dt, !0), this.reducePos), dt < qt.minRepeatTerm && this.storeNode(dt, this.reducePos, this.reducePos, Kt ? 8 : 4, !0), void this.reduceContext(dt, this.reducePos);
        let Dt = this.stack.length - 3 * (bt - 1) - (262144 & tt ? 6 : 0),
          Qt = Dt ? this.stack[Dt - 2] : this.p.Dn[0].from,
          Ct = this.reducePos - Qt;
        Ct >= 2e3 && !(null === (jt = this.p.parser.nodeSet.types[dt]) || void 0 === jt ? void 0 : jt.isAnonymous) && (Qt == this.p.lastBigReductionStart ? (this.p.bigReductionCount++, this.p.lastBigReductionSize = Ct) : this.p.lastBigReductionSize < Ct && (this.p.bigReductionCount = 1, this.p.lastBigReductionStart = Qt, this.p.lastBigReductionSize = Ct));
        let Jt = Dt ? this.stack[Dt - 1] : 0,
          Vt = this.bufferBase + this.buffer.length - Jt;
        if (dt < qt.minRepeatTerm || 131072 & tt) {
          let tt = qt.stateFlag(this.state, 1) ? this.pos : this.reducePos;
          this.storeNode(dt, Qt, tt, Vt + 4, !0)
        }
        if (262144 & tt) this.state = this.stack[Dt];
        else {
          let tt = this.stack[Dt - 3];
          this.state = qt.getGoto(tt, dt, !0)
        }
        for (; this.stack.length > Dt;) this.stack.pop();
        this.reduceContext(dt, Qt)
      }
      storeNode(tt, jt, bt) {
        let dt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 4,
          qt = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        if (0 == tt && (!this.stack.length || this.stack[this.stack.length - 1] < this.buffer.length + this.bufferBase)) {
          let tt = this,
            dt = this.buffer.length;
          if (0 == dt && tt.parent && (dt = tt.bufferBase - tt.parent.bufferBase, tt = tt.parent), dt > 0 && 0 == tt.buffer[dt - 4] && tt.buffer[dt - 1] > -1) {
            if (jt == bt) return;
            if (tt.buffer[dt - 2] >= jt) return void(tt.buffer[dt - 2] = bt)
          }
        }
        if (qt && this.pos != bt) {
          let qt = this.buffer.length;
          if (qt > 0 && (0 != this.buffer[qt - 4] || this.buffer[qt - 1] < 0)) {
            let tt = !1;
            for (let jt = qt; jt > 0 && this.buffer[jt - 2] > bt; jt -= 4)
              if (this.buffer[jt - 1] >= 0) {
                tt = !0;
                break
              } if (tt)
              for (; qt > 0 && this.buffer[qt - 2] > bt;) this.buffer[qt] = this.buffer[qt - 4], this.buffer[qt + 1] = this.buffer[qt - 3], this.buffer[qt + 2] = this.buffer[qt - 2], this.buffer[qt + 3] = this.buffer[qt - 1], qt -= 4, dt > 4 && (dt -= 4)
          }
          this.buffer[qt] = tt, this.buffer[qt + 1] = jt, this.buffer[qt + 2] = bt, this.buffer[qt + 3] = dt
        } else this.buffer.push(tt, jt, bt, dt)
      }
      shift(tt, jt, bt, dt) {
        if (131072 & tt) this.pushState(65535 & tt, this.pos);
        else if (0 == (262144 & tt)) {
          let qt = tt,
            {
              parser: Kt
            } = this.p;
          this.pos = dt;
          let Wt = Kt.stateFlag(qt, 1);
          !Wt && (dt > bt || jt <= Kt.maxNode) && (this.reducePos = dt), this.pushState(qt, Wt ? bt : Math.min(bt, this.reducePos)), this.shiftContext(jt, bt), jt <= Kt.maxNode && this.buffer.push(jt, bt, dt, 4)
        } else this.pos = dt, this.shiftContext(jt, bt), jt <= this.p.parser.maxNode && this.buffer.push(jt, bt, dt, 4)
      }
      apply(tt, jt, bt, dt) {
        65536 & tt ? this.reduce(tt) : this.shift(tt, jt, bt, dt)
      }
      useNode(tt, jt) {
        let bt = this.p.reused.length - 1;
        (bt < 0 || this.p.reused[bt] != tt) && (this.p.reused.push(tt), bt++);
        let dt = this.pos;
        this.reducePos = this.pos = dt + tt.length, this.pushState(jt, dt), this.buffer.push(bt, dt, this.reducePos, -1), this.curContext && this.updateContext(this.curContext.tracker.reuse(this.curContext.context, tt, this, this.p.stream.reset(this.pos - tt.length)))
      }
      split() {
        let tt = this,
          jt = tt.buffer.length;
        for (; jt > 0 && tt.buffer[jt - 2] > tt.reducePos;) jt -= 4;
        let bt = tt.buffer.slice(jt),
          dt = tt.bufferBase + jt;
        for (; tt && dt == tt.bufferBase;) tt = tt.parent;
        return new qt(this.p, this.stack.slice(), this.state, this.reducePos, this.pos, this.score, bt, dt, this.curContext, this.lookAhead, tt)
      }
      recoverByDelete(tt, jt) {
        let bt = tt <= this.p.parser.maxNode;
        bt && this.storeNode(tt, this.pos, jt, 4), this.storeNode(0, this.pos, jt, bt ? 8 : 4), this.pos = this.reducePos = jt, this.score -= 190
      }
      canShift(tt) {
        for (let jt = new Wt(this);;) {
          let bt = this.p.parser.stateSlot(jt.state, 4) || this.p.parser.hasAction(jt.state, tt);
          if (0 == bt) return !1;
          if (0 == (65536 & bt)) return !0;
          jt.reduce(bt)
        }
      }
      recoverByInsert(tt) {
        if (this.stack.length >= 300) return [];
        let jt = this.p.parser.nextStates(this.state);
        if (jt.length > 8 || this.stack.length >= 120) {
          let bt = [];
          for (let dt, qt = 0; qt < jt.length; qt += 2)(dt = jt[qt + 1]) != this.state && this.p.parser.hasAction(dt, tt) && bt.push(jt[qt], dt);
          if (this.stack.length < 120)
            for (let tt = 0; bt.length < 8 && tt < jt.length; tt += 2) {
              let dt = jt[tt + 1];
              bt.some(((tt, jt) => 1 & jt && tt == dt)) || bt.push(jt[tt], dt)
            }
          jt = bt
        }
        let bt = [];
        for (let dt = 0; dt < jt.length && bt.length < 4; dt += 2) {
          let tt = jt[dt + 1];
          if (tt == this.state) continue;
          let qt = this.split();
          qt.pushState(tt, this.pos), qt.storeNode(0, qt.pos, qt.pos, 4, !0), qt.shiftContext(jt[dt], this.pos), qt.reducePos = this.pos, qt.score -= 200, bt.push(qt)
        }
        return bt
      }
      forceReduce() {
        let {
          parser: tt
        } = this.p, jt = tt.stateSlot(this.state, 5);
        if (0 == (65536 & jt)) return !1;
        if (!tt.validAction(this.state, jt)) {
          let bt = jt >> 19,
            dt = 65535 & jt,
            qt = this.stack.length - 3 * bt;
          if (qt < 0 || tt.getGoto(this.stack[qt], dt, !1) < 0) {
            let tt = this.findForcedReduction();
            if (null == tt) return !1;
            jt = tt
          }
          this.storeNode(0, this.pos, this.pos, 4, !0), this.score -= 100
        }
        return this.reducePos = this.pos, this.reduce(jt), !0
      }
      findForcedReduction() {
        let {
          parser: tt
        } = this.p, jt = [], bt = (dt, qt) => {
          if (!jt.includes(dt)) return jt.push(dt), tt.allActions(dt, (jt => {
            if (393216 & jt);
            else if (65536 & jt) {
              let bt = (jt >> 19) - qt;
              if (bt > 1) {
                let dt = 65535 & jt,
                  qt = this.stack.length - 3 * bt;
                if (qt >= 0 && tt.getGoto(this.stack[qt], dt, !1) >= 0) return bt << 19 | 65536 | dt
              }
            } else {
              let tt = bt(jt, qt + 1);
              if (null != tt) return tt
            }
          }))
        };
        return bt(this.state, 0)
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
          parser: tt
        } = this.p;
        return 65535 == tt.data[tt.stateSlot(this.state, 1)] && !tt.stateSlot(this.state, 4)
      }
      restart() {
        this.storeNode(0, this.pos, this.pos, 4, !0), this.state = this.stack[0], this.stack.length = 0
      }
      sameState(tt) {
        if (this.state != tt.state || this.stack.length != tt.stack.length) return !1;
        for (let jt = 0; jt < this.stack.length; jt += 3)
          if (this.stack[jt] != tt.stack[jt]) return !1;
        return !0
      }
      get parser() {
        return this.p.parser
      }
      dialectEnabled(tt) {
        return this.p.parser.dialect.flags[tt]
      }
      shiftContext(tt, jt) {
        this.curContext && this.updateContext(this.curContext.tracker.shift(this.curContext.context, tt, this, this.p.stream.reset(jt)))
      }
      reduceContext(tt, jt) {
        this.curContext && this.updateContext(this.curContext.tracker.reduce(this.curContext.context, tt, this, this.p.stream.reset(jt)))
      }
      emitContext() {
        let tt = this.buffer.length - 1;
        (tt < 0 || -3 != this.buffer[tt]) && this.buffer.push(this.curContext.hash, this.pos, this.pos, -3)
      }
      emitLookAhead() {
        let tt = this.buffer.length - 1;
        (tt < 0 || -4 != this.buffer[tt]) && this.buffer.push(this.lookAhead, this.pos, this.pos, -4)
      }
      updateContext(tt) {
        if (tt != this.curContext.context) {
          let jt = new Kt(this.curContext.tracker, tt);
          jt.hash != this.curContext.hash && this.emitContext(), this.curContext = jt
        }
      }
      setLookAhead(tt) {
        return !(tt <= this.lookAhead) && (this.emitLookAhead(), this.lookAhead = tt, !0)
      }
      close() {
        this.curContext && this.curContext.tracker.strict && this.emitContext(), this.lookAhead > 0 && this.emitLookAhead()
      }
    }
    class Kt {
      constructor(tt, jt) {
        this.tracker = tt, this.context = jt, this.hash = tt.strict ? tt.hash(jt) : 0
      }
    }
    class Wt {
      constructor(tt) {
        this.start = tt, this.state = tt.state, this.stack = tt.stack, this.base = this.stack.length
      }
      reduce(tt) {
        let jt = 65535 & tt,
          bt = tt >> 19;
        0 == bt ? (this.stack == this.start.stack && (this.stack = this.stack.slice()), this.stack.push(this.state, 0, 0), this.base += 3) : this.base -= 3 * (bt - 1);
        let dt = this.start.p.parser.getGoto(this.stack[this.base - 3], jt, !0);
        this.state = dt
      }
    }
    class Dt {
      constructor(tt, jt, bt) {
        this.stack = tt, this.pos = jt, this.index = bt, this.buffer = tt.buffer, 0 == this.index && this.maybeNext()
      }
      static create(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : tt.bufferBase + tt.buffer.length;
        return new Dt(tt, jt, jt - tt.bufferBase)
      }
      maybeNext() {
        let tt = this.stack.parent;
        null != tt && (this.index = this.stack.bufferBase - tt.bufferBase, this.stack = tt, this.buffer = tt.buffer)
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
        return new Dt(this.stack, this.pos, this.index)
      }
    }

    function Qt(tt) {
      let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Uint16Array;
      if ("string" != typeof tt) return tt;
      let bt = null;
      for (let dt = 0, qt = 0; dt < tt.length;) {
        let Kt = 0;
        for (;;) {
          let jt = tt.charCodeAt(dt++),
            bt = !1;
          if (126 == jt) {
            Kt = 65535;
            break
          }
          jt >= 92 && jt--, jt >= 34 && jt--;
          let qt = jt - 32;
          if (qt >= 46 && (qt -= 46, bt = !0), Kt += qt, bt) break;
          Kt *= 46
        }
        bt ? bt[qt++] = Kt : bt = new jt(Kt)
      }
      return bt
    }
    class Ct {
      constructor() {
        this.start = -1, this.value = -1, this.end = -1, this.extended = -1, this.lookAhead = 0, this.mask = 0, this.context = 0
      }
    }
    const Jt = new Ct;
    class Vt {
      constructor(tt, jt) {
        this.input = tt, this.Dn = jt, this.chunk = "", this.chunkOff = 0, this.chunk2 = "", this.chunk2Pos = 0, this.next = -1, this.token = Jt, this.rangeIndex = 0, this.pos = this.chunkPos = jt[0].from, this.range = jt[0], this.end = jt[jt.length - 1].to, this.readNext()
      }
      resolveOffset(tt, jt) {
        let bt = this.range,
          dt = this.rangeIndex,
          qt = this.pos + tt;
        for (; qt < bt.from;) {
          if (!dt) return null;
          let tt = this.Dn[--dt];
          qt -= bt.from - tt.to, bt = tt
        }
        for (; jt < 0 ? qt > bt.to : qt >= bt.to;) {
          if (dt == this.Dn.length - 1) return null;
          let tt = this.Dn[++dt];
          qt += tt.from - bt.to, bt = tt
        }
        return qt
      }
      clipPos(tt) {
        if (tt >= this.range.from && tt < this.range.to) return tt;
        for (let jt of this.Dn)
          if (jt.to > tt) return Math.max(tt, jt.from);
        return this.end
      }
      peek(tt) {
        let jt, bt, dt = this.chunkOff + tt;
        if (dt >= 0 && dt < this.chunk.length) jt = this.pos + tt, bt = this.chunk.charCodeAt(dt);
        else {
          let dt = this.resolveOffset(tt, 1);
          if (null == dt) return -1;
          if (jt = dt, jt >= this.chunk2Pos && jt < this.chunk2Pos + this.chunk2.length) bt = this.chunk2.charCodeAt(jt - this.chunk2Pos);
          else {
            let tt = this.rangeIndex,
              dt = this.range;
            for (; dt.to <= jt;) dt = this.Dn[++tt];
            this.chunk2 = this.input.chunk(this.chunk2Pos = jt), jt + this.chunk2.length > dt.to && (this.chunk2 = this.chunk2.slice(0, dt.to - jt)), bt = this.chunk2.charCodeAt(0)
          }
        }
        return jt >= this.token.lookAhead && (this.token.lookAhead = jt + 1), bt
      }
      acceptToken(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          bt = jt ? this.resolveOffset(jt, -1) : this.pos;
        if (null == bt || bt < this.token.start) throw new RangeError("Token end out of bounds");
        this.token.value = tt, this.token.end = bt
      }
      acceptTokenTo(tt, jt) {
        this.token.value = tt, this.token.end = jt
      }
      getChunk() {
        if (this.pos >= this.chunk2Pos && this.pos < this.chunk2Pos + this.chunk2.length) {
          let {
            chunk: tt,
            chunkPos: jt
          } = this;
          this.chunk = this.chunk2, this.chunkPos = this.chunk2Pos, this.chunk2 = tt, this.chunk2Pos = jt, this.chunkOff = this.pos - this.chunkPos
        } else {
          this.chunk2 = this.chunk, this.chunk2Pos = this.chunkPos;
          let tt = this.input.chunk(this.pos),
            jt = this.pos + tt.length;
          this.chunk = jt > this.range.to ? tt.slice(0, this.range.to - this.pos) : tt, this.chunkPos = this.pos, this.chunkOff = 0
        }
      }
      readNext() {
        return this.chunkOff >= this.chunk.length && (this.getChunk(), this.chunkOff == this.chunk.length) ? this.next = -1 : this.next = this.chunk.charCodeAt(this.chunkOff)
      }
      advance() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
        for (this.chunkOff += tt; this.pos + tt >= this.range.to;) {
          if (this.rangeIndex == this.Dn.length - 1) return this.setDone();
          tt -= this.range.to - this.pos, this.range = this.Dn[++this.rangeIndex], this.pos = this.range.from
        }
        return this.pos += tt, this.pos >= this.token.lookAhead && (this.token.lookAhead = this.pos + 1), this.readNext()
      }
      setDone() {
        return this.pos = this.chunkPos = this.end, this.range = this.Dn[this.rangeIndex = this.Dn.length - 1], this.chunk = "", this.next = -1
      }
      reset(tt, jt) {
        if (jt ? (this.token = jt, jt.start = tt, jt.lookAhead = tt + 1, jt.value = jt.extended = -1) : this.token = Jt, this.pos != tt) {
          if (this.pos = tt, tt == this.end) return this.setDone(), this;
          for (; tt < this.range.from;) this.range = this.Dn[--this.rangeIndex];
          for (; tt >= this.range.to;) this.range = this.Dn[++this.rangeIndex];
          tt >= this.chunkPos && tt < this.chunkPos + this.chunk.length ? this.chunkOff = tt - this.chunkPos : (this.chunk = "", this.chunkOff = 0), this.readNext()
        }
        return this
      }
      read(tt, jt) {
        if (tt >= this.chunkPos && jt <= this.chunkPos + this.chunk.length) return this.chunk.slice(tt - this.chunkPos, jt - this.chunkPos);
        if (tt >= this.chunk2Pos && jt <= this.chunk2Pos + this.chunk2.length) return this.chunk2.slice(tt - this.chunk2Pos, jt - this.chunk2Pos);
        if (tt >= this.range.from && jt <= this.range.to) return this.input.read(tt, jt);
        let bt = "";
        for (let dt of this.Dn) {
          if (dt.from >= jt) break;
          dt.to > tt && (bt += this.input.read(Math.max(dt.from, tt), Math.min(dt.to, jt)))
        }
        return bt
      }
    }
    class pt {
      constructor(tt, jt) {
        this.data = tt, this.id = jt
      }
      token(tt, jt) {
        let {
          parser: bt
        } = jt.p;
        nt(this.data, tt, jt, this.id, bt.data, bt.tokenPrecTable)
      }
    }
    pt.prototype.contextual = pt.prototype.fallback = pt.prototype.extend = !1;
    class It {
      constructor(tt, jt, bt) {
        this.precTable = jt, this.elseToken = bt, this.data = "string" == typeof tt ? Qt(tt) : tt
      }
      token(tt, jt) {
        let bt = tt.pos,
          dt = 0;
        for (;;) {
          let bt = tt.next < 0,
            qt = tt.resolveOffset(1, 1);
          if (nt(this.data, tt, jt, 0, this.data, this.precTable), tt.token.value > -1) break;
          if (null == this.elseToken) return;
          if (bt || dt++, null == qt) break;
          tt.reset(qt, tt.token)
        }
        dt && (tt.reset(bt, tt.token), tt.acceptToken(this.elseToken, dt))
      }
    }
    It.prototype.contextual = pt.prototype.fallback = pt.prototype.extend = !1;
    class Tt {
      constructor(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.token = tt, this.contextual = !!jt.contextual, this.fallback = !!jt.fallback, this.extend = !!jt.extend
      }
    }

    function nt(tt, jt, bt, dt, qt, Kt) {
      let Wt = 0,
        Dt = 1 << dt,
        {
          dialect: Qt
        } = bt.p.parser;
      tt: for (; 0 != (Dt & tt[Wt]);) {
        let bt = tt[Wt + 1];
        for (let Vt = Wt + 3; Vt < bt; Vt += 2)
          if ((tt[Vt + 1] & Dt) > 0) {
            let bt = tt[Vt];
            if (Qt.allows(bt) && (-1 == jt.token.value || jt.token.value == bt || rt(bt, jt.token.value, qt, Kt))) {
              jt.acceptToken(bt);
              break
            }
          } let dt = jt.next,
          Ct = 0,
          Jt = tt[Wt + 2];
        if (!(jt.next < 0 && Jt > Ct && 65535 == tt[bt + 3 * Jt - 3])) {
          for (; Ct < Jt;) {
            let qt = Ct + Jt >> 1,
              Kt = bt + qt + (qt << 1),
              Dt = tt[Kt],
              Qt = tt[Kt + 1] || 65536;
            if (dt < Dt) Jt = qt;
            else {
              if (!(dt >= Qt)) {
                Wt = tt[Kt + 2], jt.advance();
                continue tt
              }
              Ct = qt + 1
            }
          }
          break
        }
        Wt = tt[bt + 3 * Jt - 1]
      }
    }

    function ot(tt, jt, bt) {
      for (let dt, qt = jt; 65535 != (dt = tt[qt]); qt++)
        if (dt == bt) return qt - jt;
      return -1
    }

    function rt(tt, jt, bt, dt) {
      let qt = ot(bt, dt, jt);
      return qt < 0 || ot(bt, dt, tt) < qt
    }
    const it = "undefined" != typeof process && {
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
    let Rt = null;

    function zt(tt, jt, bt) {
      let qt = tt.cursor(dt.h.IncludeAnonymous);
      for (qt.moveTo(jt);;)
        if (!(bt < 0 ? qt.childBefore(jt) : qt.childAfter(jt)))
          for (;;) {
            if ((bt < 0 ? qt.to < jt : qt.from > jt) && !qt.type.isError) return bt < 0 ? Math.max(0, Math.min(qt.to - 1, jt - 25)) : Math.min(tt.length, Math.max(qt.from + 1, jt + 25));
            if (bt < 0 ? qt.prevSibling() : qt.nextSibling()) break;
            if (!qt.parent()) return bt < 0 ? 0 : tt.length
          }
    }
    class lt {
      constructor(tt, jt) {
        this.fragments = tt, this.nodeSet = jt, this.i = 0, this.fragment = null, this.safeFrom = -1, this.safeTo = -1, this.trees = [], this.start = [], this.index = [], this.nextFragment()
      }
      nextFragment() {
        let tt = this.fragment = this.i == this.fragments.length ? null : this.fragments[this.i++];
        if (tt) {
          for (this.safeFrom = tt.openStart ? zt(tt.tree, tt.from + tt.offset, 1) - tt.offset : tt.from, this.safeTo = tt.openEnd ? zt(tt.tree, tt.to + tt.offset, -1) - tt.offset : tt.to; this.trees.length;) this.trees.pop(), this.start.pop(), this.index.pop();
          this.trees.push(tt.tree), this.start.push(-tt.offset), this.index.push(0), this.nextStart = this.safeFrom
        } else this.nextStart = 1e9
      }
      nodeAt(tt) {
        if (tt < this.nextStart) return null;
        for (; this.fragment && this.safeTo <= tt;) this.nextFragment();
        if (!this.fragment) return null;
        for (;;) {
          let jt = this.trees.length - 1;
          if (jt < 0) return this.nextFragment(), null;
          let bt = this.trees[jt],
            qt = this.index[jt];
          if (qt == bt.children.length) {
            this.trees.pop(), this.start.pop(), this.index.pop();
            continue
          }
          let Kt = bt.children[qt],
            Wt = this.start[jt] + bt.positions[qt];
          if (Wt > tt) return this.nextStart = Wt, null;
          if (Kt instanceof dt.x) {
            if (Wt == tt) {
              if (Wt < this.safeFrom) return null;
              let tt = Wt + Kt.length;
              if (tt <= this.safeTo) {
                let jt = Kt.prop(dt.k.lookAhead);
                if (!jt || tt + jt < this.fragment.to) return Kt
              }
            }
            this.index[jt]++, Wt + Kt.length >= Math.max(this.safeFrom, tt) && (this.trees.push(Kt), this.start.push(Wt), this.index.push(0))
          } else this.index[jt]++, this.nextStart = Wt + Kt.length
        }
      }
    }
    class Bt {
      constructor(tt, jt) {
        this.stream = jt, this.tokens = [], this.mainToken = null, this.actions = [], this.tokens = tt.tokenizers.map((tt => new Ct))
      }
      getActions(tt) {
        let jt = 0,
          bt = null,
          {
            parser: dt
          } = tt.p,
          {
            tokenizers: qt
          } = dt,
          Kt = dt.stateSlot(tt.state, 3),
          Wt = tt.curContext ? tt.curContext.hash : 0,
          Dt = 0;
        for (let Qt = 0; Qt < qt.length; Qt++) {
          if (0 == (1 << Qt & Kt)) continue;
          let dt = qt[Qt],
            Ct = this.tokens[Qt];
          if ((!bt || dt.fallback) && ((dt.contextual || Ct.start != tt.pos || Ct.mask != Kt || Ct.context != Wt) && (this.updateCachedToken(Ct, dt, tt), Ct.mask = Kt, Ct.context = Wt), Ct.lookAhead > Ct.end + 25 && (Dt = Math.max(Ct.lookAhead, Dt)), 0 != Ct.value)) {
            let qt = jt;
            if (Ct.extended > -1 && (jt = this.addActions(tt, Ct.extended, Ct.end, jt)), jt = this.addActions(tt, Ct.value, Ct.end, jt), !dt.extend && (bt = Ct, jt > qt)) break
          }
        }
        for (; this.actions.length > jt;) this.actions.pop();
        return Dt && tt.setLookAhead(Dt), bt || tt.pos != this.stream.end || (bt = new Ct, bt.value = tt.p.parser.eofTerm, bt.start = bt.end = tt.pos, jt = this.addActions(tt, bt.value, bt.end, jt)), this.mainToken = bt, this.actions
      }
      getMainToken(tt) {
        if (this.mainToken) return this.mainToken;
        let jt = new Ct,
          {
            pos: bt,
            p: dt
          } = tt;
        return jt.start = bt, jt.end = Math.min(bt + 1, dt.stream.end), jt.value = bt == dt.stream.end ? dt.parser.eofTerm : 0, jt
      }
      updateCachedToken(tt, jt, bt) {
        let dt = this.stream.clipPos(bt.pos);
        if (jt.token(this.stream.reset(dt, tt), bt), tt.value > -1) {
          let {
            parser: jt
          } = bt.p;
          for (let dt = 0; dt < jt.specialized.length; dt++)
            if (jt.specialized[dt] == tt.value) {
              let qt = jt.specializers[dt](this.stream.read(tt.start, tt.end), bt);
              if (qt >= 0 && bt.p.parser.dialect.allows(qt >> 1)) {
                0 == (1 & qt) ? tt.value = qt >> 1 : tt.extended = qt >> 1;
                break
              }
            }
        } else tt.value = 0, tt.end = this.stream.clipPos(dt + 1)
      }
      putAction(tt, jt, bt, dt) {
        for (let qt = 0; qt < dt; qt += 3)
          if (this.actions[qt] == tt) return dt;
        return this.actions[dt++] = tt, this.actions[dt++] = jt, this.actions[dt++] = bt, dt
      }
      addActions(tt, jt, bt, dt) {
        let {
          state: qt
        } = tt, {
          parser: Kt
        } = tt.p, {
          data: Wt
        } = Kt;
        for (let Dt = 0; Dt < 2; Dt++)
          for (let tt = Kt.stateSlot(qt, Dt ? 2 : 1);; tt += 3) {
            if (65535 == Wt[tt]) {
              if (1 != Wt[tt + 1]) {
                0 == dt && 2 == Wt[tt + 1] && (dt = this.putAction(Mt(Wt, tt + 2), jt, bt, dt));
                break
              }
              tt = Mt(Wt, tt + 2)
            }
            Wt[tt] == jt && (dt = this.putAction(Mt(Wt, tt + 1), jt, bt, dt))
          }
        return dt
      }
    }
    class Yt {
      constructor(tt, jt, bt, dt) {
        this.parser = tt, this.input = jt, this.Dn = dt, this.recovering = 0, this.nextStackID = 9812, this.minStackPos = 0, this.reused = [], this.stoppedAt = null, this.lastBigReductionStart = -1, this.lastBigReductionSize = 0, this.bigReductionCount = 0, this.stream = new Vt(jt, dt), this.tokens = new Bt(tt, this.stream), this.topTerm = tt.top[1];
        let {
          from: Kt
        } = dt[0];
        this.stacks = [qt.start(this, tt.top[0], Kt)], this.fragments = bt.length && this.stream.end - Kt > 4 * tt.bufferLength ? new lt(bt, tt.nodeSet) : null
      }
      get parsedPos() {
        return this.minStackPos
      }
      advance() {
        let tt, jt, bt = this.stacks,
          dt = this.minStackPos,
          qt = this.stacks = [];
        if (this.bigReductionCount > 300 && 1 == bt.length) {
          let [tt] = bt;
          for (; tt.forceReduce() && tt.stack.length && tt.stack[tt.stack.length - 2] >= this.lastBigReductionStart;);
          this.bigReductionCount = this.lastBigReductionSize = 0
        }
        for (let Kt = 0; Kt < bt.length; Kt++) {
          let Wt = bt[Kt];
          for (;;) {
            if (this.tokens.mainToken = null, Wt.pos > dt) qt.push(Wt);
            else {
              if (this.advanceStack(Wt, qt, bt)) continue;
              {
                tt || (tt = [], jt = []), tt.push(Wt);
                let bt = this.tokens.getMainToken(Wt);
                jt.push(bt.value, bt.end)
              }
            }
            break
          }
        }
        if (!qt.length) {
          let jt = tt && function(tt) {
            let jt = null;
            for (let bt of tt) {
              let tt = bt.p.stoppedAt;
              (bt.pos == bt.p.stream.end || null != tt && bt.pos > tt) && bt.p.parser.stateFlag(bt.state, 2) && (!jt || jt.score < bt.score) && (jt = bt)
            }
            return jt
          }(tt);
          if (jt) return it && console.log("Finish with " + this.stackID(jt)), this.stackToTree(jt);
          if (this.parser.strict) throw it && tt && console.log("Stuck with token " + (this.tokens.mainToken ? this.parser.getName(this.tokens.mainToken.value) : "none")), new SyntaxError("No parse at " + dt);
          this.recovering || (this.recovering = 5)
        }
        if (this.recovering && tt) {
          let bt = null != this.stoppedAt && tt[0].pos > this.stoppedAt ? tt[0] : this.runRecovery(tt, jt, qt);
          if (bt) return it && console.log("Force-finish " + this.stackID(bt)), this.stackToTree(bt.forceAll())
        }
        if (this.recovering) {
          let tt = 1 == this.recovering ? 1 : 3 * this.recovering;
          if (qt.length > tt)
            for (qt.sort(((tt, jt) => jt.score - tt.score)); qt.length > tt;) qt.pop();
          qt.some((tt => tt.reducePos > dt)) && this.recovering--
        } else if (qt.length > 1) {
          tt: for (let tt = 0; tt < qt.length - 1; tt++) {
            let jt = qt[tt];
            for (let bt = tt + 1; bt < qt.length; bt++) {
              let dt = qt[bt];
              if (jt.sameState(dt) || jt.buffer.length > 500 && dt.buffer.length > 500) {
                if (!((jt.score - dt.score || jt.buffer.length - dt.buffer.length) > 0)) {
                  qt.splice(tt--, 1);
                  continue tt
                }
                qt.splice(bt--, 1)
              }
            }
          }
          qt.length > 12 && (qt.sort(((tt, jt) => jt.score - tt.score)), qt.splice(12, qt.length - 12))
        }
        this.minStackPos = qt[0].pos;
        for (let Kt = 1; Kt < qt.length; Kt++) qt[Kt].pos < this.minStackPos && (this.minStackPos = qt[Kt].pos);
        return null
      }
      stopAt(tt) {
        if (null != this.stoppedAt && this.stoppedAt < tt) throw new RangeError("Can't move stoppedAt forward");
        this.stoppedAt = tt
      }
      advanceStack(tt, jt, bt) {
        let qt = tt.pos,
          {
            parser: Kt
          } = this,
          Wt = it ? this.stackID(tt) + " -> " : "";
        if (null != this.stoppedAt && qt > this.stoppedAt) return tt.forceReduce() ? tt : null;
        if (this.fragments) {
          let jt = tt.curContext && tt.curContext.tracker.strict,
            bt = jt ? tt.curContext.hash : 0;
          for (let Dt = this.fragments.nodeAt(qt); Dt;) {
            let qt = this.parser.nodeSet.types[Dt.type.id] == Dt.type ? Kt.getGoto(tt.state, Dt.type.id) : -1;
            if (qt > -1 && Dt.length && (!jt || (Dt.prop(dt.k.contextHash) || 0) == bt)) return tt.useNode(Dt, qt), it && console.log(Wt + this.stackID(tt) + ` (via reuse of ${Kt.getName(Dt.type.id)})`), !0;
            if (!(Dt instanceof dt.x) || 0 == Dt.children.length || Dt.positions[0] > 0) break;
            let Qt = Dt.children[0];
            if (!(Qt instanceof dt.x && 0 == Dt.positions[0])) break;
            Dt = Qt
          }
        }
        let Dt = Kt.stateSlot(tt.state, 4);
        if (Dt > 0) return tt.reduce(Dt), it && console.log(Wt + this.stackID(tt) + ` (via always-reduce ${Kt.getName(65535&Dt)})`), !0;
        if (tt.stack.length >= 8400)
          for (; tt.stack.length > 6e3 && tt.forceReduce(););
        let Qt = this.tokens.getActions(tt);
        for (let dt = 0; dt < Qt.length;) {
          let Dt = Qt[dt++],
            Ct = Qt[dt++],
            Jt = Qt[dt++],
            Vt = dt == Qt.length || !bt,
            pt = Vt ? tt : tt.split(),
            It = this.tokens.mainToken;
          if (pt.apply(Dt, Ct, It ? It.start : pt.pos, Jt), it && console.log(Wt + this.stackID(pt) + ` (via ${0==(65536&Dt)?"shift":`reduce of ${Kt.getName(65535&Dt)}`} for ${Kt.getName(Ct)} @ ${qt}${pt==tt?"":", split"})`), Vt) return !0;
          pt.pos > qt ? jt.push(pt) : bt.push(pt)
        }
        return !1
      }
      advanceFully(tt, jt) {
        let bt = tt.pos;
        for (;;) {
          if (!this.advanceStack(tt, null, null)) return !1;
          if (tt.pos > bt) return Nt(tt, jt), !0
        }
      }
      runRecovery(tt, jt, bt) {
        let dt = null,
          qt = !1;
        for (let Kt = 0; Kt < tt.length; Kt++) {
          let Wt = tt[Kt],
            Dt = jt[Kt << 1],
            Qt = jt[1 + (Kt << 1)],
            Ct = it ? this.stackID(Wt) + " -> " : "";
          if (Wt.deadEnd) {
            if (qt) continue;
            if (qt = !0, Wt.restart(), it && console.log(Ct + this.stackID(Wt) + " (restarted)"), this.advanceFully(Wt, bt)) continue
          }
          let Jt = Wt.split(),
            Vt = Ct;
          for (let tt = 0; tt < 10 && Jt.forceReduce(); tt++) {
            if (it && console.log(Vt + this.stackID(Jt) + " (via force-reduce)"), this.advanceFully(Jt, bt)) break;
            it && (Vt = this.stackID(Jt) + " -> ")
          }
          for (let tt of Wt.recoverByInsert(Dt)) it && console.log(Ct + this.stackID(tt) + " (via recover-insert)"), this.advanceFully(tt, bt);
          this.stream.end > Wt.pos ? (Qt == Wt.pos && (Qt++, Dt = 0), Wt.recoverByDelete(Dt, Qt), it && console.log(Ct + this.stackID(Wt) + ` (via recover-delete ${this.parser.getName(Dt)})`), Nt(Wt, bt)) : (!dt || dt.score < Jt.score) && (dt = Jt)
        }
        return dt
      }
      stackToTree(tt) {
        return tt.close(), dt.x.build({
          buffer: Dt.create(tt),
          nodeSet: this.parser.nodeSet,
          topID: this.topTerm,
          maxBufferLength: this.parser.bufferLength,
          reused: this.reused,
          start: this.Dn[0].from,
          length: tt.pos - this.Dn[0].from,
          minRepeatType: this.parser.minRepeatTerm
        })
      }
      stackID(tt) {
        let jt = (Rt || (Rt = new WeakMap)).get(tt);
        return jt || Rt.set(tt, jt = String.fromCodePoint(this.nextStackID++)), jt + tt
      }
    }

    function Nt(tt, jt) {
      for (let bt = 0; bt < jt.length; bt++) {
        let dt = jt[bt];
        if (dt.pos == tt.pos && dt.sameState(tt)) return void(jt[bt].score < tt.score && (jt[bt] = tt))
      }
      jt.push(tt)
    }
    class vt {
      constructor(tt, jt, bt) {
        this.source = tt, this.flags = jt, this.disabled = bt
      }
      allows(tt) {
        return !this.disabled || 0 == this.disabled[tt]
      }
    }
    const Ot = tt => tt;
    class St extends dt.t {
      constructor(tt) {
        if (super(), this.wrappers = [], 14 != tt.version) throw new RangeError(`Parser version (${tt.version}) doesn't match runtime version (14)`);
        let jt = tt.nodeNames.split(" ");
        this.minRepeatTerm = jt.length;
        for (let dt = 0; dt < tt.repeatNodeCount; dt++) jt.push("");
        let bt = Object.keys(tt.topRules).map((jt => tt.topRules[jt][1])),
          qt = [];
        for (let dt = 0; dt < jt.length; dt++) qt.push([]);

        function Kt(tt, jt, bt) {
          qt[tt].push([jt, jt.deserialize(String(bt))])
        }
        if (tt.nodeProps)
          for (let Dt of tt.nodeProps) {
            let tt = Dt[0];
            "string" == typeof tt && (tt = dt.k[tt]);
            for (let jt = 1; jt < Dt.length;) {
              let bt = Dt[jt++];
              if (bt >= 0) Kt(bt, tt, Dt[jt++]);
              else {
                let dt = Dt[jt + -bt];
                for (let qt = -bt; qt > 0; qt--) Kt(Dt[jt++], tt, dt);
                jt++
              }
            }
          }
        this.nodeSet = new dt.l(jt.map(((jt, Kt) => dt.n.define({
          name: Kt >= this.minRepeatTerm ? void 0 : jt,
          id: Kt,
          props: qt[Kt],
          top: bt.indexOf(Kt) > -1,
          error: 0 == Kt,
          skipped: tt.skippedNodes && tt.skippedNodes.indexOf(Kt) > -1
        })))), tt.propSources && (this.nodeSet = this.nodeSet.extend(...tt.propSources)), this.strict = !1, this.bufferLength = dt.e;
        let Wt = Qt(tt.tokenData);
        this.context = tt.context, this.specializerSpecs = tt.specialized || [], this.specialized = new Uint16Array(this.specializerSpecs.length);
        for (let dt = 0; dt < this.specializerSpecs.length; dt++) this.specialized[dt] = this.specializerSpecs[dt].term;
        this.specializers = this.specializerSpecs.map(Ht), this.states = Qt(tt.states, Uint32Array), this.data = Qt(tt.stateData), this.goto = Qt(tt.goto), this.maxTerm = tt.maxTerm, this.tokenizers = tt.tokenizers.map((tt => "number" == typeof tt ? new pt(Wt, tt) : tt)), this.topRules = tt.topRules, this.dialects = tt.dialects || {}, this.dynamicPrecedences = tt.dynamicPrecedences || null, this.tokenPrecTable = tt.tokenPrec, this.termNames = tt.termNames || null, this.maxNode = this.nodeSet.types.length - 1, this.dialect = this.parseDialect(), this.top = this.topRules[Object.keys(this.topRules)[0]]
      }
      createParse(tt, jt, bt) {
        let dt = new Yt(this, tt, jt, bt);
        for (let qt of this.wrappers) dt = qt(dt, tt, jt, bt);
        return dt
      }
      getGoto(tt, jt) {
        let bt = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          dt = this.goto;
        if (jt >= dt[0]) return -1;
        for (let qt = dt[jt + 1];;) {
          let jt = dt[qt++],
            Kt = 1 & jt,
            Wt = dt[qt++];
          if (Kt && bt) return Wt;
          for (let bt = qt + (jt >> 1); qt < bt; qt++)
            if (dt[qt] == tt) return Wt;
          if (Kt) return -1
        }
      }
      hasAction(tt, jt) {
        let bt = this.data;
        for (let dt = 0; dt < 2; dt++)
          for (let qt, Kt = this.stateSlot(tt, dt ? 2 : 1);; Kt += 3) {
            if (65535 == (qt = bt[Kt])) {
              if (1 != bt[Kt + 1]) {
                if (2 == bt[Kt + 1]) return Mt(bt, Kt + 2);
                break
              }
              qt = bt[Kt = Mt(bt, Kt + 2)]
            }
            if (qt == jt || 0 == qt) return Mt(bt, Kt + 1)
          }
        return 0
      }
      stateSlot(tt, jt) {
        return this.states[6 * tt + jt]
      }
      stateFlag(tt, jt) {
        return (this.stateSlot(tt, 0) & jt) > 0
      }
      validAction(tt, jt) {
        return !!this.allActions(tt, (tt => tt == jt || null))
      }
      allActions(tt, jt) {
        let bt = this.stateSlot(tt, 4),
          dt = bt ? jt(bt) : void 0;
        for (let qt = this.stateSlot(tt, 1); null == dt; qt += 3) {
          if (65535 == this.data[qt]) {
            if (1 != this.data[qt + 1]) break;
            qt = Mt(this.data, qt + 2)
          }
          dt = jt(Mt(this.data, qt + 1))
        }
        return dt
      }
      nextStates(tt) {
        let jt = [];
        for (let bt = this.stateSlot(tt, 1);; bt += 3) {
          if (65535 == this.data[bt]) {
            if (1 != this.data[bt + 1]) break;
            bt = Mt(this.data, bt + 2)
          }
          if (0 == (1 & this.data[bt + 2])) {
            let tt = this.data[bt + 1];
            jt.some(((jt, bt) => 1 & bt && jt == tt)) || jt.push(this.data[bt], tt)
          }
        }
        return jt
      }
      configure(tt) {
        let jt = Object.assign(Object.create(St.prototype), this);
        if (tt.props && (jt.nodeSet = this.nodeSet.extend(...tt.props)), tt.top) {
          let bt = this.topRules[tt.top];
          if (!bt) throw new RangeError(`Invalid top rule name ${tt.top}`);
          jt.top = bt
        }
        return tt.tokenizers && (jt.tokenizers = this.tokenizers.map((jt => {
          let bt = tt.tokenizers.find((tt => tt.from == jt));
          return bt ? bt.to : jt
        }))), tt.specializers && (jt.specializers = this.specializers.slice(), jt.specializerSpecs = this.specializerSpecs.map(((bt, dt) => {
          let qt = tt.specializers.find((tt => tt.from == bt.external));
          if (!qt) return bt;
          let Kt = Object.assign(Object.assign({}, bt), {
            external: qt.to
          });
          return jt.specializers[dt] = Ht(Kt), Kt
        }))), tt.contextTracker && (jt.context = tt.contextTracker), tt.dialect && (jt.dialect = this.parseDialect(tt.dialect)), null != tt.strict && (jt.strict = tt.strict), tt.wrap && (jt.wrappers = jt.wrappers.concat(tt.wrap)), null != tt.bufferLength && (jt.bufferLength = tt.bufferLength), jt
      }
      hasWrappers() {
        return this.wrappers.length > 0
      }
      getName(tt) {
        return this.termNames ? this.termNames[tt] : String(tt <= this.maxNode && this.nodeSet.types[tt].name || tt)
      }
      get eofTerm() {
        return this.maxNode + 1
      }
      get topNode() {
        return this.nodeSet.types[this.top[1]]
      }
      dynamicPrecedence(tt) {
        let jt = this.dynamicPrecedences;
        return null == jt ? 0 : jt[tt] || 0
      }
      parseDialect(tt) {
        let jt = Object.keys(this.dialects),
          bt = jt.map((() => !1));
        if (tt)
          for (let qt of tt.split(" ")) {
            let tt = jt.indexOf(qt);
            tt >= 0 && (bt[tt] = !0)
          }
        let dt = null;
        for (let qt = 0; qt < jt.length; qt++)
          if (!bt[qt])
            for (let tt, bt = this.dialects[jt[qt]]; 65535 != (tt = this.data[bt++]);)(dt || (dt = new Uint8Array(this.maxTerm + 1)))[tt] = 1;
        return new vt(tt, bt, dt)
      }
      static deserialize(tt) {
        return new St(tt)
      }
    }

    function Mt(tt, jt) {
      return tt[jt] | tt[jt + 1] << 16
    }

    function Ht(tt) {
      if (tt.external) {
        let jt = tt.extend ? 1 : 0;
        return (bt, dt) => tt.external(bt, dt) << 1 | jt
      }
      return tt.get
    }
    var ct = bt(53750);
    const st = [9, 10, 11, 12, 13, 32, 133, 160, 5760, 8192, 8193, 8194, 8195, 8196, 8197, 8198, 8199, 8200, 8201, 8202, 8232, 8233, 8239, 8287, 12288],
      mt = new class {
        constructor(tt) {
          this.start = tt.start, this.shift = tt.shift || Ot, this.reduce = tt.reduce || Ot, this.reuse = tt.reuse || Ot, this.hash = tt.hash || (() => 0), this.strict = !1 !== tt.strict
        }
      }({
        start: !1,
        shift: (tt, jt) => 5 == jt || 6 == jt || 320 == jt ? tt : 321 == jt,
        strict: !1
      }),
      et = new Tt(((tt, jt) => {
        let {
          next: bt
        } = tt;
        (125 == bt || -1 == bt || jt.context) && tt.acceptToken(318)
      }), {
        contextual: !0,
        fallback: !0
      }),
      Ut = new Tt(((tt, jt) => {
        let bt, {
          next: dt
        } = tt;
        st.indexOf(dt) > -1 || (47 != dt || 47 != (bt = tt.peek(1)) && 42 != bt) && (125 == dt || 59 == dt || -1 == dt || jt.context || tt.acceptToken(316))
      }), {
        contextual: !0
      }),
      Gt = new Tt(((tt, jt) => {
        91 != tt.next || jt.context || tt.acceptToken(317)
      }), {
        contextual: !0
      }),
      xt = new Tt(((tt, jt) => {
        let {
          next: bt
        } = tt;
        if (43 == bt || 45 == bt) {
          if (tt.advance(), bt == tt.next) {
            tt.advance();
            let bt = !jt.context && jt.canShift(1);
            tt.acceptToken(bt ? 1 : 2)
          }
        } else 63 == bt && 46 == tt.peek(1) && (tt.advance(), tt.advance(), (tt.next < 48 || tt.next > 57) && tt.acceptToken(3))
      }), {
        contextual: !0
      });

    function ht(tt, jt) {
      return tt >= 65 && tt <= 90 || tt >= 97 && tt <= 122 || 95 == tt || tt >= 192 || !jt && tt >= 48 && tt <= 57
    }
    const Zt = new Tt(((tt, jt) => {
        if (60 != tt.next || !jt.dialectEnabled(0)) return;
        if (tt.advance(), 47 == tt.next) return;
        let bt = 0;
        for (; st.indexOf(tt.next) > -1;) tt.advance(), bt++;
        if (ht(tt.next, !0)) {
          for (tt.advance(), bt++; ht(tt.next, !1);) tt.advance(), bt++;
          for (; st.indexOf(tt.next) > -1;) tt.advance(), bt++;
          if (44 == tt.next) return;
          for (let jt = 0;; jt++) {
            if (7 == jt) {
              if (!ht(tt.next, !0)) return;
              break
            }
            if (tt.next != "extends".charCodeAt(jt)) break;
            tt.advance(), bt++
          }
        }
        tt.acceptToken(4, -bt)
      })),
      Pt = (0, ct.e)({
        "get set async static": ct.g.modifier,
        "for while do if else switch try catch finally return throw break continue default case defer": ct.g.controlKeyword,
        "in of await yield void typeof delete instanceof as satisfies": ct.g.operatorKeyword,
        "let var const using function class extends": ct.g.definitionKeyword,
        "import export from": ct.g.moduleKeyword,
        "with debugger new": ct.g.keyword,
        TemplateString: ct.g.special(ct.g.string),
        super: ct.g.atom,
        BooleanLiteral: ct.g.bool,
        this: ct.g.self,
        null: ct.g.null,
        Star: ct.g.modifier,
        VariableName: ct.g.variableName,
        "CallExpression/VariableName TaggedTemplateExpression/VariableName": ct.g.function(ct.g.variableName),
        VariableDefinition: ct.g.definition(ct.g.variableName),
        Label: ct.g.labelName,
        PropertyName: ct.g.propertyName,
        PrivatePropertyName: ct.g.special(ct.g.propertyName),
        "CallExpression/MemberExpression/PropertyName": ct.g.function(ct.g.propertyName),
        "FunctionDeclaration/VariableDefinition": ct.g.function(ct.g.definition(ct.g.variableName)),
        "ClassDeclaration/VariableDefinition": ct.g.definition(ct.g.className),
        "NewExpression/VariableName": ct.g.className,
        PropertyDefinition: ct.g.definition(ct.g.propertyName),
        PrivatePropertyDefinition: ct.g.definition(ct.g.special(ct.g.propertyName)),
        UpdateOp: ct.g.updateOperator,
        "LineComment Hashbang": ct.g.lineComment,
        BlockComment: ct.g.blockComment,
        Number: ct.g.number,
        String: ct.g.string,
        Escape: ct.g.escape,
        ArithOp: ct.g.arithmeticOperator,
        LogicOp: ct.g.logicOperator,
        BitOp: ct.g.bitwiseOperator,
        CompareOp: ct.g.compareOperator,
        RegExp: ct.g.regexp,
        Equals: ct.g.definitionOperator,
        Arrow: ct.g.function(ct.g.punctuation),
        ": Spread": ct.g.punctuation,
        "( )": ct.g.paren,
        "[ ]": ct.g.squareBracket,
        "{ }": ct.g.brace,
        "InterpolationStart InterpolationEnd": ct.g.special(ct.g.brace),
        ".": ct.g.derefOperator,
        ", ;": ct.g.separator,
        "@": ct.g.meta,
        TypeName: ct.g.typeName,
        TypeDefinition: ct.g.definition(ct.g.typeName),
        "type enum interface implements namespace module declare": ct.g.definitionKeyword,
        "abstract global Privacy readonly override": ct.g.modifier,
        "is keyof unique infer asserts": ct.g.operatorKeyword,
        JSXAttributeValue: ct.g.attributeValue,
        JSXText: ct.g.content,
        "JSXStartTag JSXStartCloseTag JSXSelfCloseEndTag JSXEndTag": ct.g.angleBracket,
        "JSXIdentifier JSXNameSpacedName": ct.g.tagName,
        "JSXAttribute/JSXIdentifier JSXAttribute/JSXNameSpacedName": ct.g.attributeName,
        "JSXBuiltin/JSXIdentifier": ct.g.standard(ct.g.tagName)
      }),
      ut = {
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
      gt = {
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
      Xt = {
        __proto__: null,
        "<": 193
      },
      Et = St.deserialize({
        version: 14,
        states: "$F|Q%TQlOOO%[QlOOO'_QpOOP(lO`OOO*zQ!0MxO'#CiO+RO#tO'#CjO+aO&jO'#CjO+oO#@ItO'#DaO.QQlO'#DgO.bQlO'#DrO%[QlO'#DzO0fQlO'#ESOOQ!0Lf'#E['#E[O1PQ`O'#EXOOQO'#Ep'#EpOOQO'#Il'#IlO1XQ`O'#GsO1dQ`O'#EoO1iQ`O'#EoO3hQ!0MxO'#JrO6[Q!0MxO'#JsO6uQ`O'#F]O6zQ,UO'#FtOOQ!0Lf'#Ff'#FfO7VO7dO'#FfO9XQMhO'#F|O9`Q`O'#F{OOQ!0Lf'#Js'#JsOOQ!0Lb'#Jr'#JrO9eQ`O'#GwOOQ['#K_'#K_O9pQ`O'#IYO9uQ!0LrO'#IZOOQ['#J`'#J`OOQ['#I_'#I_Q`QlOOQ`QlOOO9}Q!L^O'#DvO:UQlO'#EOO:]QlO'#EQO9kQ`O'#GsO:dQMhO'#CoO:rQ`O'#EnO:}Q`O'#EyO;hQMhO'#FeO;xQ`O'#GsOOQO'#K`'#K`O;}Q`O'#K`O<]Q`O'#G{O<]Q`O'#G|O<]Q`O'#HOO9kQ`O'#HRO=SQ`O'#HUO>kQ`O'#CeO>{Q`O'#HcO?TQ`O'#HiO?TQ`O'#HkO`QlO'#HmO?TQ`O'#HoO?TQ`O'#HrO?YQ`O'#HxO?_Q!0LsO'#IOO%[QlO'#IQO?jQ!0LsO'#ISO?uQ!0LsO'#IUO9uQ!0LrO'#IWO@QQ!0MxO'#CiOASQpO'#DlQOQ`OOO%[QlO'#EQOAjQ`O'#ETO:dQMhO'#EnOAuQ`O'#EnOBQQ!bO'#FeOOQ['#Cg'#CgOOQ!0Lb'#Dq'#DqOOQ!0Lb'#Jv'#JvO%[QlO'#JvOOQO'#Jy'#JyOOQO'#Ih'#IhOCQQpO'#EgOOQ!0Lb'#Ef'#EfOOQ!0Lb'#J}'#J}OC|Q!0MSO'#EgODWQpO'#EWOOQO'#Jx'#JxODlQpO'#JyOEyQpO'#EWODWQpO'#EgPFWO&2DjO'#CbPOOO)CD})CD}OOOO'#I`'#I`OFcO#tO,59UOOQ!0Lh,59U,59UOOOO'#Ia'#IaOFqO&jO,59UOGPQ!L^O'#DcOOOO'#Ic'#IcOGWO#@ItO,59{OOQ!0Lf,59{,59{OGfQlO'#IdOGyQ`O'#JtOIxQ!fO'#JtO+}QlO'#JtOJPQ`O,5:ROJgQ`O'#EpOJtQ`O'#KTOKPQ`O'#KSOKPQ`O'#KSOKXQ`O,5;^OK^Q`O'#KROOQ!0Ln,5:^,5:^OKeQlO,5:^OMcQ!0MxO,5:fONSQ`O,5:nONmQ!0LrO'#KQONtQ`O'#KPO9eQ`O'#KPO! YQ`O'#KPO! bQ`O,5;]O! gQ`O'#KPO!#lQ!fO'#JsOOQ!0Lh'#Ci'#CiO%[QlO'#ESO!$[Q!fO,5:sOOQS'#Jz'#JzOOQO-E<j-E<jO9kQ`O,5=_O!$rQ`O,5=_O!$wQlO,5;ZO!&zQMhO'#EkO!(eQ`O,5;ZO!(jQlO'#DyO!(tQpO,5;dO!(|QpO,5;dO%[QlO,5;dOOQ['#FT'#FTOOQ['#FV'#FVO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eOOQ['#FZ'#FZO!)[QlO,5;tOOQ!0Lf,5;y,5;yOOQ!0Lf,5;z,5;zOOQ!0Lf,5;|,5;|O%[QlO'#IpO!+_Q!0LrO,5<iO%[QlO,5;eO!&zQMhO,5;eO!+|QMhO,5;eO!-nQMhO'#E^O%[QlO,5;wOOQ!0Lf,5;{,5;{O!-uQ,UO'#FjO!.rQ,UO'#KXO!.^Q,UO'#KXO!.yQ,UO'#KXOOQO'#KX'#KXO!/_Q,UO,5<SOOOW,5<`,5<`O!/pQlO'#FvOOOW'#Io'#IoO7VO7dO,5<QO!/wQ,UO'#FxOOQ!0Lf,5<Q,5<QO!0hQ$IUO'#CyOOQ!0Lh'#C}'#C}O!0{O#@ItO'#DRO!1iQMjO,5<eO!1pQ`O,5<hO!3YQ(CWO'#GXO!3jQ`O'#GYO!3oQ`O'#GYO!5_Q(CWO'#G^O!6dQpO'#GbOOQO'#Gn'#GnO!,TQMhO'#GmOOQO'#Gp'#GpO!,TQMhO'#GoO!7VQ$IUO'#JlOOQ!0Lh'#Jl'#JlO!7aQ`O'#JkO!7oQ`O'#JjO!7wQ`O'#CuOOQ!0Lh'#C{'#C{O!8YQ`O'#C}OOQ!0Lh'#DV'#DVOOQ!0Lh'#DX'#DXO!8_Q`O,5<eO1SQ`O'#DZO!,TQMhO'#GPO!,TQMhO'#GRO!8gQ`O'#GTO!8lQ`O'#GUO!3oQ`O'#G[O!,TQMhO'#GaO<]Q`O'#JkO!8qQ`O'#EqO!9`Q`O,5<gOOQ!0Lb'#Cr'#CrO!9hQ`O'#ErO!:bQpO'#EsOOQ!0Lb'#KR'#KRO!:iQ!0LrO'#KaO9uQ!0LrO,5=cO`QlO,5>tOOQ['#Jh'#JhOOQ[,5>u,5>uOOQ[-E<]-E<]O!<hQ!0MxO,5:bO!:]QpO,5:`O!?RQ!0MxO,5:jO%[QlO,5:jO!AiQ!0MxO,5:lOOQO,5@z,5@zO!BYQMhO,5=_O!BhQ!0LrO'#JiO9`Q`O'#JiO!ByQ!0LrO,59ZO!CUQpO,59ZO!C^QMhO,59ZO:dQMhO,59ZO!CiQ`O,5;ZO!CqQ`O'#HbO!DVQ`O'#KdO%[QlO,5;}O!:]QpO,5<PO!D_Q`O,5=zO!DdQ`O,5=zO!DiQ`O,5=zO!DwQ`O,5=zO9uQ!0LrO,5=zO<]Q`O,5=jOOQO'#Cy'#CyO!EOQpO,5=gO!EWQMhO,5=hO!EcQ`O,5=jO!EhQ!bO,5=mO!EpQ`O'#K`O?YQ`O'#HWO9kQ`O'#HYO!EuQ`O'#HYO:dQMhO'#H[O!EzQ`O'#H[OOQ[,5=p,5=pO!FPQ`O'#H]O!FbQ`O'#CoO!FgQ`O,59PO!FqQ`O,59PO!HvQlO,59POOQ[,59P,59PO!IWQ!0LrO,59PO%[QlO,59PO!KcQlO'#HeOOQ['#Hf'#HfOOQ['#Hg'#HgO`QlO,5=}O!KyQ`O,5=}O`QlO,5>TO`QlO,5>VO!LOQ`O,5>XO`QlO,5>ZO!LTQ`O,5>^O!LYQlO,5>dOOQ[,5>j,5>jO%[QlO,5>jO9uQ!0LrO,5>lOOQ[,5>n,5>nO#!dQ`O,5>nOOQ[,5>p,5>pO#!dQ`O,5>pOOQ[,5>r,5>rO##QQpO'#D_O%[QlO'#JvO##sQpO'#JvO##}QpO'#DmO#$`QpO'#DmO#&qQlO'#DmO#&xQ`O'#JuO#'QQ`O,5:WO#'VQ`O'#EtO#'eQ`O'#KUO#'mQ`O,5;_O#'rQpO'#DmO#(PQpO'#EVOOQ!0Lf,5:o,5:oO%[QlO,5:oO#(WQ`O,5:oO?YQ`O,5;YO!CUQpO,5;YO!C^QMhO,5;YO:dQMhO,5;YO#(`Q`O,5@bO#(eQ07dO,5:sOOQO-E<f-E<fO#)kQ!0MSO,5;RODWQpO,5:rO#)uQpO,5:rODWQpO,5;RO!ByQ!0LrO,5:rOOQ!0Lb'#Ej'#EjOOQO,5;R,5;RO%[QlO,5;RO#*SQ!0LrO,5;RO#*_Q!0LrO,5;RO!CUQpO,5:rOOQO,5;X,5;XO#*mQ!0LrO,5;RPOOO'#I^'#I^P#+RO&2DjO,58|POOO,58|,58|OOOO-E<^-E<^OOQ!0Lh1G.p1G.pOOOO-E<_-E<_OOOO,59},59}O#+^Q!bO,59}OOOO-E<a-E<aOOQ!0Lf1G/g1G/gO#+cQ!fO,5?OO+}QlO,5?OOOQO,5?U,5?UO#+mQlO'#IdOOQO-E<b-E<bO#+zQ`O,5@`O#,SQ!fO,5@`O#,ZQ`O,5@nOOQ!0Lf1G/m1G/mO%[QlO,5@oO#,cQ`O'#IjOOQO-E<h-E<hO#,ZQ`O,5@nOOQ!0Lb1G0x1G0xOOQ!0Ln1G/x1G/xOOQ!0Ln1G0Y1G0YO%[QlO,5@lO#,wQ!0LrO,5@lO#-YQ!0LrO,5@lO#-aQ`O,5@kO9eQ`O,5@kO#-iQ`O,5@kO#-wQ`O'#ImO#-aQ`O,5@kOOQ!0Lb1G0w1G0wO!(tQpO,5:uO!)PQpO,5:uOOQS,5:w,5:wO#.iQdO,5:wO#.qQMhO1G2yO9kQ`O1G2yOOQ!0Lf1G0u1G0uO#/PQ!0MxO1G0uO#0UQ!0MvO,5;VOOQ!0Lh'#GW'#GWO#0rQ!0MzO'#JlO!$wQlO1G0uO#2}Q!fO'#JwO%[QlO'#JwO#3XQ`O,5:eOOQ!0Lh'#D_'#D_OOQ!0Lf1G1O1G1OO%[QlO1G1OOOQ!0Lf1G1f1G1fO#3^Q`O1G1OO#5rQ!0MxO1G1PO#5yQ!0MxO1G1PO#8aQ!0MxO1G1PO#8hQ!0MxO1G1PO#;OQ!0MxO1G1PO#=fQ!0MxO1G1PO#=mQ!0MxO1G1PO#=tQ!0MxO1G1PO#@[Q!0MxO1G1PO#@cQ!0MxO1G1PO#BpQ?MtO'#CiO#DkQ?MtO1G1`O#DrQ?MtO'#JsO#EVQ!0MxO,5?[OOQ!0Lb-E<n-E<nO#GdQ!0MxO1G1PO#HaQ!0MzO1G1POOQ!0Lf1G1P1G1PO#IdQMjO'#J|O#InQ`O,5:xO#IsQ!0MxO1G1cO#JgQ,UO,5<WO#JoQ,UO,5<XO#JwQ,UO'#FoO#K`Q`O'#FnOOQO'#KY'#KYOOQO'#In'#InO#KeQ,UO1G1nOOQ!0Lf1G1n1G1nOOOW1G1y1G1yO#KvQ?MtO'#JrO#LQQ`O,5<bO!)[QlO,5<bOOOW-E<m-E<mOOQ!0Lf1G1l1G1lO#LVQpO'#KXOOQ!0Lf,5<d,5<dO#L_QpO,5<dO#LdQMhO'#DTOOOO'#Ib'#IbO#LkO#@ItO,59mOOQ!0Lh,59m,59mO%[QlO1G2PO!8lQ`O'#IrO#LvQ`O,5<zOOQ!0Lh,5<w,5<wO!,TQMhO'#IuO#MdQMjO,5=XO!,TQMhO'#IwO#NVQMjO,5=ZO!&zQMhO,5=]OOQO1G2S1G2SO#NaQ!dO'#CrO#NtQ(CWO'#ErO$ |QpO'#GbO$!dQ!dO,5<sO$!kQ`O'#K[O9eQ`O'#K[O$!yQ`O,5<uO$#aQ!dO'#C{O!,TQMhO,5<tO$#kQ`O'#GZO$$PQ`O,5<tO$$UQ!dO'#GWO$$cQ!dO'#K]O$$mQ`O'#K]O!&zQMhO'#K]O$$rQ`O,5<xO$$wQlO'#JvO$%RQpO'#GcO#$`QpO'#GcO$%dQ`O'#GgO!3oQ`O'#GkO$%iQ!0LrO'#ItO$%tQpO,5<|OOQ!0Lp,5<|,5<|O$%{QpO'#GcO$&YQpO'#GdO$&kQpO'#GdO$&pQMjO,5=XO$'QQMjO,5=ZOOQ!0Lh,5=^,5=^O!,TQMhO,5@VO!,TQMhO,5@VO$'bQ`O'#IyO$'vQ`O,5@UO$(OQ`O,59aOOQ!0Lh,59i,59iO$(TQ`O,5@VO$)TQ$IYO,59uOOQ!0Lh'#Jp'#JpO$)vQMjO,5<kO$*iQMjO,5<mO@zQ`O,5<oOOQ!0Lh,5<p,5<pO$*sQ`O,5<vO$*xQMjO,5<{O$+YQ`O'#KPO!$wQlO1G2RO$+_Q`O1G2RO9eQ`O'#KSO9eQ`O'#EtO%[QlO'#EtO9eQ`O'#I{O$+dQ!0LrO,5@{OOQ[1G2}1G2}OOQ[1G4`1G4`OOQ!0Lf1G/|1G/|OOQ!0Lf1G/z1G/zO$-fQ!0MxO1G0UOOQ[1G2y1G2yO!&zQMhO1G2yO%[QlO1G2yO#.tQ`O1G2yO$/jQMhO'#EkOOQ!0Lb,5@T,5@TO$/wQ!0LrO,5@TOOQ[1G.u1G.uO!ByQ!0LrO1G.uO!CUQpO1G.uO!C^QMhO1G.uO$0YQ`O1G0uO$0_Q`O'#CiO$0jQ`O'#KeO$0rQ`O,5=|O$0wQ`O'#KeO$0|Q`O'#KeO$1[Q`O'#JRO$1jQ`O,5AOO$1rQ!fO1G1iOOQ!0Lf1G1k1G1kO9kQ`O1G3fO@zQ`O1G3fO$1yQ`O1G3fO$2OQ`O1G3fO!DiQ`O1G3fO9uQ!0LrO1G3fOOQ[1G3f1G3fO!EcQ`O1G3UO!&zQMhO1G3RO$2TQ`O1G3ROOQ[1G3S1G3SO!&zQMhO1G3SO$2YQ`O1G3SO$2bQpO'#HQOOQ[1G3U1G3UO!6_QpO'#I}O!EhQ!bO1G3XOOQ[1G3X1G3XOOQ[,5=r,5=rO$2jQMhO,5=tO9kQ`O,5=tO$%dQ`O,5=vO9`Q`O,5=vO!CUQpO,5=vO!C^QMhO,5=vO:dQMhO,5=vO$2xQ`O'#KcO$3TQ`O,5=wOOQ[1G.k1G.kO$3YQ!0LrO1G.kO@zQ`O1G.kO$3eQ`O1G.kO9uQ!0LrO1G.kO$5mQ!fO,5AQO$5zQ`O,5AQO9eQ`O,5AQO$6VQlO,5>PO$6^Q`O,5>POOQ[1G3i1G3iO`QlO1G3iOOQ[1G3o1G3oOOQ[1G3q1G3qO?TQ`O1G3sO$6cQlO1G3uO$:gQlO'#HtOOQ[1G3x1G3xO$:tQ`O'#HzO?YQ`O'#H|OOQ[1G4O1G4OO$:|QlO1G4OO9uQ!0LrO1G4UOOQ[1G4W1G4WOOQ!0Lb'#G_'#G_O9uQ!0LrO1G4YO9uQ!0LrO1G4[O$?TQ`O,5@bO!)[QlO,5;`O9eQ`O,5;`O?YQ`O,5:XO!)[QlO,5:XO!CUQpO,5:XO$?YQ?MtO,5:XOOQO,5;`,5;`O$?dQpO'#IeO$?zQ`O,5@aOOQ!0Lf1G/r1G/rO$@SQpO'#IkO$@^Q`O,5@pOOQ!0Lb1G0y1G0yO#$`QpO,5:XOOQO'#Ig'#IgO$@fQpO,5:qOOQ!0Ln,5:q,5:qO#(ZQ`O1G0ZOOQ!0Lf1G0Z1G0ZO%[QlO1G0ZOOQ!0Lf1G0t1G0tO?YQ`O1G0tO!CUQpO1G0tO!C^QMhO1G0tOOQ!0Lb1G5|1G5|O!ByQ!0LrO1G0^OOQO1G0m1G0mO%[QlO1G0mO$@mQ!0LrO1G0mO$@xQ!0LrO1G0mO!CUQpO1G0^ODWQpO1G0^O$AWQ!0LrO1G0mOOQO1G0^1G0^O$AlQ!0MxO1G0mPOOO-E<[-E<[POOO1G.h1G.hOOOO1G/i1G/iO$AvQ!bO,5<iO$BOQ!fO1G4jOOQO1G4p1G4pO%[QlO,5?OO$BYQ`O1G5zO$BbQ`O1G6YO$BjQ!fO1G6ZO9eQ`O,5?UO$BtQ!0MxO1G6WO%[QlO1G6WO$CUQ!0LrO1G6WO$CgQ`O1G6VO$CgQ`O1G6VO9eQ`O1G6VO$CoQ`O,5?XO9eQ`O,5?XOOQO,5?X,5?XO$DTQ`O,5?XO$+YQ`O,5?XOOQO-E<k-E<kOOQS1G0a1G0aOOQS1G0c1G0cO#.lQ`O1G0cOOQ[7+(e7+(eO!&zQMhO7+(eO%[QlO7+(eO$DcQ`O7+(eO$DnQMhO7+(eO$D|Q!0MzO,5=XO$GXQ!0MzO,5=ZO$IdQ!0MzO,5=XO$KuQ!0MzO,5=ZO$NWQ!0MzO,59uO%!]Q!0MzO,5<kO%$hQ!0MzO,5<mO%&sQ!0MzO,5<{OOQ!0Lf7+&a7+&aO%)UQ!0MxO7+&aO%)xQlO'#IfO%*VQ`O,5@cO%*_Q!fO,5@cOOQ!0Lf1G0P1G0PO%*iQ`O7+&jOOQ!0Lf7+&j7+&jO%*nQ?MtO,5:fO%[QlO7+&zO%*xQ?MtO,5:bO%+VQ?MtO,5:jO%+aQ?MtO,5:lO%+kQMhO'#IiO%+uQ`O,5@hOOQ!0Lh1G0d1G0dOOQO1G1r1G1rOOQO1G1s1G1sO%+}Q!jO,5<ZO!)[QlO,5<YOOQO-E<l-E<lOOQ!0Lf7+'Y7+'YOOOW7+'e7+'eOOOW1G1|1G1|O%,YQ`O1G1|OOQ!0Lf1G2O1G2OOOOO,59o,59oO%,_Q!dO,59oOOOO-E<`-E<`OOQ!0Lh1G/X1G/XO%,fQ!0MxO7+'kOOQ!0Lh,5?^,5?^O%-YQMhO1G2fP%-aQ`O'#IrPOQ!0Lh-E<p-E<pO%-}QMjO,5?aOOQ!0Lh-E<s-E<sO%.pQMjO,5?cOOQ!0Lh-E<u-E<uO%.zQ!dO1G2wO%/RQ!dO'#CrO%/iQMhO'#KSO$$wQlO'#JvOOQ!0Lh1G2_1G2_O%/sQ`O'#IqO%0[Q`O,5@vO%0[Q`O,5@vO%0dQ`O,5@vO%0oQ`O,5@vOOQO1G2a1G2aO%0}QMjO1G2`O$+YQ`O'#K[O!,TQMhO1G2`O%1_Q(CWO'#IsO%1lQ`O,5@wO!&zQMhO,5@wO%1tQ!dO,5@wOOQ!0Lh1G2d1G2dO%4UQ!fO'#CiO%4`Q`O,5=POOQ!0Lb,5<},5<}O%4hQpO,5<}OOQ!0Lb,5=O,5=OOCwQ`O,5<}O%4sQpO,5<}OOQ!0Lb,5=R,5=RO$+YQ`O,5=VOOQO,5?`,5?`OOQO-E<r-E<rOOQ!0Lp1G2h1G2hO#$`QpO,5<}O$$wQlO,5=PO%5RQ`O,5=OO%5^QpO,5=OO!,TQMhO'#IuO%6WQMjO1G2sO!,TQMhO'#IwO%6yQMjO1G2uO%7TQMjO1G5qO%7_QMjO1G5qOOQO,5?e,5?eOOQO-E<w-E<wOOQO1G.{1G.{O!,TQMhO1G5qO!,TQMhO1G5qO!:]QpO,59wO%[QlO,59wOOQ!0Lh,5<j,5<jO%7lQ`O1G2ZO!,TQMhO1G2bO%7qQ!0MxO7+'mOOQ!0Lf7+'m7+'mO!$wQlO7+'mO%8eQ`O,5;`OOQ!0Lb,5?g,5?gOOQ!0Lb-E<y-E<yO%8jQ!dO'#K^O#(ZQ`O7+(eO4UQ!fO7+(eO$DfQ`O7+(eO%8tQ!0MvO'#CiO%9XQ!0MvO,5=SO%9lQ`O,5=SO%9tQ`O,5=SOOQ!0Lb1G5o1G5oOOQ[7+$a7+$aO!ByQ!0LrO7+$aO!CUQpO7+$aO!$wQlO7+&aO%9yQ`O'#JQO%:bQ`O,5APOOQO1G3h1G3hO9kQ`O,5APO%:bQ`O,5APO%:jQ`O,5APOOQO,5?m,5?mOOQO-E=P-E=POOQ!0Lf7+'T7+'TO%:oQ`O7+)QO9uQ!0LrO7+)QO9kQ`O7+)QO@zQ`O7+)QO%:tQ`O7+)QOOQ[7+)Q7+)QOOQ[7+(p7+(pO%:yQ!0MvO7+(mO!&zQMhO7+(mO!E^Q`O7+(nOOQ[7+(n7+(nO!&zQMhO7+(nO%;TQ`O'#KbO%;`Q`O,5=lOOQO,5?i,5?iOOQO-E<{-E<{OOQ[7+(s7+(sO%<rQpO'#HZOOQ[1G3`1G3`O!&zQMhO1G3`O%[QlO1G3`O%<yQ`O1G3`O%=UQMhO1G3`O9uQ!0LrO1G3bO$%dQ`O1G3bO9`Q`O1G3bO!CUQpO1G3bO!C^QMhO1G3bO%=dQ`O'#JPO%=xQ`O,5@}O%>QQpO,5@}OOQ!0Lb1G3c1G3cOOQ[7+$V7+$VO@zQ`O7+$VO9uQ!0LrO7+$VO%>]Q`O7+$VO%[QlO1G6lO%[QlO1G6mO%>bQ!0LrO1G6lO%>lQlO1G3kO%>sQ`O1G3kO%>xQlO1G3kOOQ[7+)T7+)TO9uQ!0LrO7+)_O`QlO7+)aOOQ['#Kh'#KhOOQ['#JS'#JSO%?PQlO,5>`OOQ[,5>`,5>`O%[QlO'#HuO%?^Q`O'#HwOOQ[,5>f,5>fO9eQ`O,5>fOOQ[,5>h,5>hOOQ[7+)j7+)jOOQ[7+)p7+)pOOQ[7+)t7+)tOOQ[7+)v7+)vO%?cQpO1G5|O%?}Q?MtO1G0zO%@XQ`O1G0zOOQO1G/s1G/sO%@dQ?MtO1G/sO?YQ`O1G/sO!)[QlO'#DmOOQO,5?P,5?POOQO-E<c-E<cOOQO,5?V,5?VOOQO-E<i-E<iO!CUQpO1G/sOOQO-E<e-E<eOOQ!0Ln1G0]1G0]OOQ!0Lf7+%u7+%uO#(ZQ`O7+%uOOQ!0Lf7+&`7+&`O?YQ`O7+&`O!CUQpO7+&`OOQO7+%x7+%xO$AlQ!0MxO7+&XOOQO7+&X7+&XO%[QlO7+&XO%@nQ!0LrO7+&XO!ByQ!0LrO7+%xO!CUQpO7+%xO%@yQ!0LrO7+&XO%AXQ!0MxO7++rO%[QlO7++rO%AiQ`O7++qO%AiQ`O7++qOOQO1G4s1G4sO9eQ`O1G4sO%AqQ`O1G4sOOQS7+%}7+%}O#(ZQ`O<<LPO4UQ!fO<<LPO%BPQ`O<<LPOOQ[<<LP<<LPO!&zQMhO<<LPO%[QlO<<LPO%BXQ`O<<LPO%BdQ!0MzO,5?aO%DoQ!0MzO,5?cO%FzQ!0MzO1G2`O%I]Q!0MzO1G2sO%KhQ!0MzO1G2uO%MsQ!fO,5?QO%[QlO,5?QOOQO-E<d-E<dO%M}Q`O1G5}OOQ!0Lf<<JU<<JUO%NVQ?MtO1G0uO&!^Q?MtO1G1PO&!eQ?MtO1G1PO&$fQ?MtO1G1PO&$mQ?MtO1G1PO&&nQ?MtO1G1PO&(oQ?MtO1G1PO&(vQ?MtO1G1PO&(}Q?MtO1G1PO&+OQ?MtO1G1PO&+VQ?MtO1G1PO&+^Q!0MxO<<JfO&-UQ?MtO1G1PO&.RQ?MvO1G1PO&/UQ?MvO'#JlO&1[Q?MtO1G1cO&1iQ?MtO1G0UO&1sQMjO,5?TOOQO-E<g-E<gO!)[QlO'#FqOOQO'#KZ'#KZOOQO1G1u1G1uO&1}Q`O1G1tO&2SQ?MtO,5?[OOOW7+'h7+'hOOOO1G/Z1G/ZO&2^Q!dO1G4xOOQ!0Lh7+(Q7+(QP!&zQMhO,5?^O!,TQMhO7+(cO&2eQ`O,5?]O9eQ`O,5?]O$+YQ`O,5?]OOQO-E<o-E<oO&2sQ`O1G6bO&2sQ`O1G6bO&2{Q`O1G6bO&3WQMjO7+'zO&3hQ!dO,5?_O&3rQ`O,5?_O!&zQMhO,5?_OOQO-E<q-E<qO&3wQ!dO1G6cO&4RQ`O1G6cO&4ZQ`O1G2kO!&zQMhO1G2kOOQ!0Lb1G2i1G2iOOQ!0Lb1G2j1G2jO%4hQpO1G2iO!CUQpO1G2iOCwQ`O1G2iOOQ!0Lb1G2q1G2qO&4`QpO1G2iO&4nQ`O1G2kO$+YQ`O1G2jOCwQ`O1G2jO$$wQlO1G2kO&4vQ`O1G2jO&5jQMjO,5?aOOQ!0Lh-E<t-E<tO&6]QMjO,5?cOOQ!0Lh-E<v-E<vO!,TQMhO7++]O&6gQMjO7++]O&6qQMjO7++]OOQ!0Lh1G/c1G/cO&7OQ`O1G/cOOQ!0Lh7+'u7+'uO&7TQMjO7+'|O&7eQ!0MxO<<KXOOQ!0Lf<<KX<<KXO&8XQ`O1G0zO!&zQMhO'#IzO&8^Q`O,5@xO&:`Q!fO<<LPO!&zQMhO1G2nO&:gQ!0LrO1G2nOOQ[<<G{<<G{O!ByQ!0LrO<<G{O&:xQ!0MxO<<I{OOQ!0Lf<<I{<<I{OOQO,5?l,5?lO&;lQ`O,5?lO&;qQ`O,5?lOOQO-E=O-E=OO&<PQ`O1G6kO&<PQ`O1G6kO9kQ`O1G6kO@zQ`O<<LlOOQ[<<Ll<<LlO&<XQ`O<<LlO9uQ!0LrO<<LlO9kQ`O<<LlOOQ[<<LX<<LXO%:yQ!0MvO<<LXOOQ[<<LY<<LYO!E^Q`O<<LYO&<^QpO'#I|O&<iQ`O,5@|O!)[QlO,5@|OOQ[1G3W1G3WOOQO'#JO'#JOO9uQ!0LrO'#JOO&<qQpO,5=uOOQ[,5=u,5=uO&<xQpO'#EgO&=PQpO'#GeO&=UQ`O7+(zO&=ZQ`O7+(zOOQ[7+(z7+(zO!&zQMhO7+(zO%[QlO7+(zO&=cQ`O7+(zOOQ[7+(|7+(|O9uQ!0LrO7+(|O$%dQ`O7+(|O9`Q`O7+(|O!CUQpO7+(|O&=nQ`O,5?kOOQO-E<}-E<}OOQO'#H^'#H^O&=yQ`O1G6iO9uQ!0LrO<<GqOOQ[<<Gq<<GqO@zQ`O<<GqO&>RQ`O7+,WO&>WQ`O7+,XO%[QlO7+,WO%[QlO7+,XOOQ[7+)V7+)VO&>]Q`O7+)VO&>bQlO7+)VO&>iQ`O7+)VOOQ[<<Ly<<LyOOQ[<<L{<<L{OOQ[-E=Q-E=QOOQ[1G3z1G3zO&>nQ`O,5>aOOQ[,5>c,5>cO&>sQ`O1G4QO9eQ`O7+&fO!)[QlO7+&fOOQO7+%_7+%_O&>xQ?MtO1G6ZO?YQ`O7+%_OOQ!0Lf<<Ia<<IaOOQ!0Lf<<Iz<<IzO?YQ`O<<IzOOQO<<Is<<IsO$AlQ!0MxO<<IsO%[QlO<<IsOOQO<<Id<<IdO!ByQ!0LrO<<IdO&?SQ!0LrO<<IsO&?_Q!0MxO<= ^O&?oQ`O<= ]OOQO7+*_7+*_O9eQ`O7+*_OOQ[ANAkANAkO&?wQ!fOANAkO!&zQMhOANAkO#(ZQ`OANAkO4UQ!fOANAkO&@OQ`OANAkO%[QlOANAkO&@WQ!0MzO7+'zO&BiQ!0MzO,5?aO&DtQ!0MzO,5?cO&GPQ!0MzO7+'|O&IbQ!fO1G4lO&IlQ?MtO7+&aO&KpQ?MvO,5=XO&MwQ?MvO,5=ZO&NXQ?MvO,5=XO&NiQ?MvO,5=ZO&NyQ?MvO,59uO'#PQ?MvO,5<kO'%SQ?MvO,5<mO''hQ?MvO,5<{O')^Q?MtO7+'kO')kQ?MtO7+'mO')xQ`O,5<]OOQO7+'`7+'`OOQ!0Lh7+*d7+*dO')}QMjO<<K}OOQO1G4w1G4wO'*UQ`O1G4wO'*aQ`O1G4wO'*oQ`O7++|O'*oQ`O7++|O!&zQMhO1G4yO'*wQ!dO1G4yO'+RQ`O7++}O'+ZQ`O7+(VO'+fQ!dO7+(VOOQ!0Lb7+(T7+(TOOQ!0Lb7+(U7+(UO!CUQpO7+(TOCwQ`O7+(TO'+pQ`O7+(VO!&zQMhO7+(VO$+YQ`O7+(UO'+uQ`O7+(VOCwQ`O7+(UO'+}QMjO<<NwO!,TQMhO<<NwOOQ!0Lh7+$}7+$}O',XQ!dO,5?fOOQO-E<x-E<xO',cQ!0MvO7+(YO!&zQMhO7+(YOOQ[AN=gAN=gO9kQ`O1G5WOOQO1G5W1G5WO',sQ`O1G5WO',xQ`O7+,VO',xQ`O7+,VO9uQ!0LrOANBWO@zQ`OANBWOOQ[ANBWANBWO'-QQ`OANBWOOQ[ANAsANAsOOQ[ANAtANAtO'-VQ`O,5?hOOQO-E<z-E<zO'-bQ?MtO1G6hOOQO,5?j,5?jOOQO-E<|-E<|OOQ[1G3a1G3aO'-lQ`O,5=POOQ[<<Lf<<LfO!&zQMhO<<LfO&=UQ`O<<LfO'-qQ`O<<LfO%[QlO<<LfOOQ[<<Lh<<LhO9uQ!0LrO<<LhO$%dQ`O<<LhO9`Q`O<<LhO'-yQpO1G5VO'.UQ`O7+,TOOQ[AN=]AN=]O9uQ!0LrOAN=]OOQ[<= r<= rOOQ[<= s<= sO'.^Q`O<= rO'.cQ`O<= sOOQ[<<Lq<<LqO'.hQ`O<<LqO'.mQlO<<LqOOQ[1G3{1G3{O?YQ`O7+)lO'.tQ`O<<JQO'/PQ?MtO<<JQOOQO<<Hy<<HyOOQ!0LfAN?fAN?fOOQOAN?_AN?_O$AlQ!0MxOAN?_OOQOAN?OAN?OO%[QlOAN?_OOQO<<My<<MyOOQ[G27VG27VO!&zQMhOG27VO#(ZQ`OG27VO'/ZQ!fOG27VO4UQ!fOG27VO'/bQ`OG27VO'/jQ?MtO<<JfO'/wQ?MvO1G2`O'1mQ?MvO,5?aO'3pQ?MvO,5?cO'5sQ?MvO1G2sO'7vQ?MvO1G2uO'9yQ?MtO<<KXO':WQ?MtO<<I{OOQO1G1w1G1wO!,TQMhOANAiOOQO7+*c7+*cO':eQ`O7+*cO':pQ`O<= hO':xQ!dO7+*eOOQ!0Lb<<Kq<<KqO$+YQ`O<<KqOCwQ`O<<KqO';SQ`O<<KqO!&zQMhO<<KqOOQ!0Lb<<Ko<<KoO!CUQpO<<KoO';_Q!dO<<KqOOQ!0Lb<<Kp<<KpO';iQ`O<<KqO!&zQMhO<<KqO$+YQ`O<<KpO';nQMjOANDcO';xQ!0MvO<<KtOOQO7+*r7+*rO9kQ`O7+*rO'<YQ`O<= qOOQ[G27rG27rO9uQ!0LrOG27rO@zQ`OG27rO!)[QlO1G5SO'<bQ`O7+,SO'<jQ`O1G2kO&=UQ`OANBQOOQ[ANBQANBQO!&zQMhOANBQO'<oQ`OANBQOOQ[ANBSANBSO9uQ!0LrOANBSO$%dQ`OANBSOOQO'#H_'#H_OOQO7+*q7+*qOOQ[G22wG22wOOQ[ANE^ANE^OOQ[ANE_ANE_OOQ[ANB]ANB]O'<wQ`OANB]OOQ[<<MW<<MWO!)[QlOAN?lOOQOG24yG24yO$AlQ!0MxOG24yO#(ZQ`OLD,qOOQ[LD,qLD,qO!&zQMhOLD,qO'<|Q!fOLD,qO'=TQ?MvO7+'zO'>yQ?MvO,5?aO'@|Q?MvO,5?cO'CPQ?MvO7+'|O'DuQMjOG27TOOQO<<M}<<M}OOQ!0LbANA]ANA]O$+YQ`OANA]OCwQ`OANA]O'EVQ!dOANA]OOQ!0LbANAZANAZO'E^Q`OANA]O!&zQMhOANA]O'EiQ!dOANA]OOQ!0LbANA[ANA[OOQO<<N^<<N^OOQ[LD-^LD-^O9uQ!0LrOLD-^O'EsQ?MtO7+*nOOQO'#Gf'#GfOOQ[G27lG27lO&=UQ`OG27lO!&zQMhOG27lOOQ[G27nG27nO9uQ!0LrOG27nOOQ[G27wG27wO'E}Q?MtOG25WOOQOLD*eLD*eOOQ[!$(!]!$(!]O#(ZQ`O!$(!]O!&zQMhO!$(!]O'FXQ!0MzOG27TOOQ!0LbG26wG26wO$+YQ`OG26wO'HjQ`OG26wOCwQ`OG26wO'HuQ!dOG26wO!&zQMhOG26wOOQ[!$(!x!$(!xOOQ[LD-WLD-WO&=UQ`OLD-WOOQ[LD-YLD-YOOQ[!)9Ew!)9EwO#(ZQ`O!)9EwOOQ!0LbLD,cLD,cO$+YQ`OLD,cOCwQ`OLD,cO'H|Q`OLD,cO'IXQ!dOLD,cOOQ[!$(!r!$(!rOOQ[!.K;c!.K;cO'I`Q?MvOG27TOOQ!0Lb!$( }!$( }O$+YQ`O!$( }OCwQ`O!$( }O'KUQ`O!$( }OOQ!0Lb!)9Ei!)9EiO$+YQ`O!)9EiOCwQ`O!)9EiOOQ!0Lb!.K;T!.K;TO$+YQ`O!.K;TOOQ!0Lb!4/0o!4/0oO!)[QlO'#DzO1PQ`O'#EXO'KaQ!fO'#JrO'KhQ!L^O'#DvO'KoQlO'#EOO'KvQ!fO'#CiO'N^Q!fO'#CiO!)[QlO'#EQO'NnQlO,5;ZO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO'#IpO(!qQ`O,5<iO!)[QlO,5;eO(!yQMhO,5;eO($dQMhO,5;eO!)[QlO,5;wO!&zQMhO'#GmO(!yQMhO'#GmO!&zQMhO'#GoO(!yQMhO'#GoO1SQ`O'#DZO1SQ`O'#DZO!&zQMhO'#GPO(!yQMhO'#GPO!&zQMhO'#GRO(!yQMhO'#GRO!&zQMhO'#GaO(!yQMhO'#GaO!)[QlO,5:jO($kQpO'#D_O($uQpO'#JvO!)[QlO,5@oO'NnQlO1G0uO(%PQ?MtO'#CiO!)[QlO1G2PO!&zQMhO'#IuO(!yQMhO'#IuO!&zQMhO'#IwO(!yQMhO'#IwO(%ZQ!dO'#CrO!&zQMhO,5<tO(!yQMhO,5<tO'NnQlO1G2RO!)[QlO7+&zO!&zQMhO1G2`O(!yQMhO1G2`O!&zQMhO'#IuO(!yQMhO'#IuO!&zQMhO'#IwO(!yQMhO'#IwO!&zQMhO1G2bO(!yQMhO1G2bO'NnQlO7+'mO'NnQlO7+&aO!&zQMhOANAiO(!yQMhOANAiO(%nQ`O'#EoO(%sQ`O'#EoO(%{Q`O'#F]O(&QQ`O'#EyO(&VQ`O'#KTO(&bQ`O'#KRO(&mQ`O,5;ZO(&rQMjO,5<eO(&yQ`O'#GYO('OQ`O'#GYO('TQ`O,5<eO(']Q`O,5<gO('eQ`O,5;ZO('mQ?MtO1G1`O('tQ`O,5<tO('yQ`O,5<tO((OQ`O,5<vO((TQ`O,5<vO((YQ`O1G2RO((_Q`O1G0uO((dQMjO<<K}O((kQMjO<<K}O((rQMhO'#F|O9`Q`O'#F{OAuQ`O'#EnO!)[QlO,5;tO!3oQ`O'#GYO!3oQ`O'#GYO!3oQ`O'#G[O!3oQ`O'#G[O!,TQMhO7+(cO!,TQMhO7+(cO%.zQ!dO1G2wO%.zQ!dO1G2wO!&zQMhO,5=]O!&zQMhO,5=]",
        stateData: "()x~O'|OS'}OSTOS(ORQ~OPYOQYOSfOY!VOaqOdzOeyOl!POpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_XO!iuO!lZO!oYO!pYO!qYO!svO!uwO!xxO!|]O$W|O$niO%h}O%j!QO%l!OO%m!OO%n!OO%q!RO%s!SO%v!TO%w!TO%y!UO&W!WO&^!XO&`!YO&b!ZO&d![O&g!]O&m!^O&s!_O&u!`O&w!aO&y!bO&{!cO(TSO(VTO(YUO(aVO(o[O~OWtO~P`OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(T!dO(VTO(YUO(aVO(o[O~Oa!wOs!nO!S!oO!b!yO!c!vO!d!vO!|<VO#T!pO#U!pO#V!xO#W!pO#X!pO#[!zO#]!zO(U!lO(VTO(YUO(e!mO(o!sO~O(O!{O~OP]XR]X[]Xa]Xj]Xr]X!Q]X!S]X!]]X!l]X!p]X#R]X#S]X#`]X#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X'z]X(a]X(r]X(y]X(z]X~O!g%RX~P(qO_!}O(V#PO(W!}O(X#PO~O_#QO(X#PO(Y#PO(Z#QO~Ox#SO!U#TO(b#TO(c#VO~OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(T<ZO(VTO(YUO(aVO(o[O~O![#ZO!]#WO!Y(hP!Y(vP~P+}O!^#cO~P`OPYOQYOSfOd!jOe!iOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(VTO(YUO(aVO(o[O~Op#mO![#iO!|]O#i#lO#j#iO(T<[O!k(sP~P.iO!l#oO(T#nO~O!x#sO!|]O%h#tO~O#k#uO~O!g#vO#k#uO~OP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!]$_O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO#z$WO#{$XO(aVO(r$YO(y#|O(z#}O~Oa(fX'z(fX'w(fX!k(fX!Y(fX!_(fX%i(fX!g(fX~P1qO#S$dO#`$eO$Q$eOP(gXR(gX[(gXj(gXr(gX!Q(gX!S(gX!](gX!l(gX!p(gX#R(gX#n(gX#o(gX#p(gX#q(gX#r(gX#s(gX#t(gX#u(gX#v(gX#x(gX#z(gX#{(gX(a(gX(r(gX(y(gX(z(gX!_(gX%i(gX~Oa(gX'z(gX'w(gX!Y(gX!k(gXv(gX!g(gX~P4UO#`$eO~O$]$hO$_$gO$f$mO~OSfO!_$nO$i$oO$k$qO~Oh%VOj%dOk%dOp%WOr%XOs$tOt$tOz%YO|%ZO!O%]O!S${O!_$|O!i%bO!l$xO#j%cO$W%`O$t%^O$v%_O$y%aO(T$sO(VTO(YUO(a$uO(y$}O(z%POg(^P~Ol%[O~P7eO!l%eO~O!S%hO!_%iO(T%gO~O!g%mO~Oa%nO'z%nO~O!Q%rO~P%[O(U!lO~P%[O%n%vO~P%[Oh%VO!l%eO(T%gO(U!lO~Oe%}O!l%eO(T%gO~Oj$RO~O!_&PO(T%gO(U!lO(VTO(YUO`)WP~O!Q&SO!l&RO%j&VO&T&WO~P;SO!x#sO~O%s&YO!S)SX!_)SX(T)SX~O(T&ZO~Ol!PO!u&`O%j!QO%l!OO%m!OO%n!OO%q!RO%s!SO%v!TO%w!TO~Od&eOe&dO!x&bO%h&cO%{&aO~P<bOd&hOeyOl!PO!_&gO!u&`O!xxO!|]O%h}O%l!OO%m!OO%n!OO%q!RO%s!SO%v!TO%w!TO%y!UO~Ob&kO#`&nO%j&iO(U!lO~P=gO!l&oO!u&sO~O!l#oO~O!_XO~Oa%nO'x&{O'z%nO~Oa%nO'x'OO'z%nO~Oa%nO'x'QO'z%nO~O'w]X!Y]Xv]X!k]X&[]X!_]X%i]X!g]X~P(qO!b'_O!c'WO!d'WO(U!lO(VTO(YUO~Os'UO!S'TO!['XO(e'SO!^(iP!^(xP~P@nOn'bO!_'`O(T%gO~Oe'gO!l%eO(T%gO~O!Q&SO!l&RO~Os!nO!S!oO!|<VO#T!pO#U!pO#W!pO#X!pO(U!lO(VTO(YUO(e!mO(o!sO~O!b'mO!c'lO!d'lO#V!pO#['nO#]'nO~PBYOa%nOh%VO!g#vO!l%eO'z%nO(r'pO~O!p'tO#`'rO~PChOs!nO!S!oO(VTO(YUO(e!mO(o!sO~O!_XOs(mX!S(mX!b(mX!c(mX!d(mX!|(mX#T(mX#U(mX#V(mX#W(mX#X(mX#[(mX#](mX(U(mX(V(mX(Y(mX(e(mX(o(mX~O!c'lO!d'lO(U!lO~PDWO(P'xO(Q'xO(R'zO~O_!}O(V'|O(W!}O(X'|O~O_#QO(X'|O(Y'|O(Z#QO~Ov(OO~P%[Ox#SO!U#TO(b#TO(c(RO~O![(TO!Y'WX!Y'^X!]'WX!]'^X~P+}O!](VO!Y(hX~OP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!](VO!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO#z$WO#{$XO(aVO(r$YO(y#|O(z#}O~O!Y(hX~PHRO!Y([O~O!Y(uX!](uX!g(uX!k(uX(r(uX~O#`(uX#k#dX!^(uX~PJUO#`(]O!Y(wX!](wX~O!](^O!Y(vX~O!Y(aO~O#`$eO~PJUO!^(bO~P`OR#zO!Q#yO!S#{O!l#xO(aVOP!na[!naj!nar!na!]!na!p!na#R!na#n!na#o!na#p!na#q!na#r!na#s!na#t!na#u!na#v!na#x!na#z!na#{!na(r!na(y!na(z!na~Oa!na'z!na'w!na!Y!na!k!nav!na!_!na%i!na!g!na~PKlO!k(cO~O!g#vO#`(dO(r'pO!](tXa(tX'z(tX~O!k(tX~PNXO!S%hO!_%iO!|]O#i(iO#j(hO(T%gO~O!](jO!k(sX~O!k(lO~O!S%hO!_%iO#j(hO(T%gO~OP(gXR(gX[(gXj(gXr(gX!Q(gX!S(gX!](gX!l(gX!p(gX#R(gX#n(gX#o(gX#p(gX#q(gX#r(gX#s(gX#t(gX#u(gX#v(gX#x(gX#z(gX#{(gX(a(gX(r(gX(y(gX(z(gX~O!g#vO!k(gX~P! uOR(nO!Q(mO!l#xO#S$dO!|!{a!S!{a~O!x!{a%h!{a!_!{a#i!{a#j!{a(T!{a~P!#vO!x(rO~OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_XO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(T!dO(VTO(YUO(aVO(o[O~Oh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O<sO!S${O!_$|O!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(T(vO(VTO(YUO(a$uO(y$}O(z%PO~O#k(xO~O![(zO!k(kP~P%[O(e(|O(o[O~O!S)OO!l#xO(e(|O(o[O~OP<UOQ<UOSfOd>ROe!iOpkOr<UOskOtkOzkO|<UO!O<UO!SWO!WkO!XkO!_!eO!i<XO!lZO!o<UO!p<UO!q<UO!s<YO!u<]O!x!hO$W!kO$n>PO(T)]O(VTO(YUO(aVO(o[O~O!]$_Oa$qa'z$qa'w$qa!k$qa!Y$qa!_$qa%i$qa!g$qa~Ol)dO~P!&zOh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O%]O!S${O!_$|O!i%bO!l$xO#j%cO$W%`O$t%^O$v%_O$y%aO(T(vO(VTO(YUO(a$uO(y$}O(z%PO~Og(pP~P!,TO!Q)iO!g)hO!_$^X$Z$^X$]$^X$_$^X$f$^X~O!g)hO!_({X$Z({X$]({X$_({X$f({X~O!Q)iO~P!.^O!Q)iO!_({X$Z({X$]({X$_({X$f({X~O!_)kO$Z)oO$])jO$_)jO$f)pO~O![)sO~P!)[O$]$hO$_$gO$f)wO~On$zX!Q$zX#S$zX'y$zX(y$zX(z$zX~OgmXg$zXnmX!]mX#`mX~P!0SOx)yO(b)zO(c)|O~On*VO!Q*OO'y*PO(y$}O(z%PO~Og)}O~P!1WOg*WO~Oh%VOr%XOs$tOt$tOz%YO|%ZO!O<sO!S*YO!_*ZO!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(VTO(YUO(a$uO(y$}O(z%PO~Op*`O![*^O(T*XO!k)OP~P!1uO#k*aO~O!l*bO~Oh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O<sO!S${O!_$|O!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(T*dO(VTO(YUO(a$uO(y$}O(z%PO~O![*gO!Y)PP~P!3tOr*sOs!nO!S*iO!b*qO!c*kO!d*kO!l*bO#[*rO%`*mO(U!lO(VTO(YUO(e!mO~O!^*pO~P!5iO#S$dOn(`X!Q(`X'y(`X(y(`X(z(`X!](`X#`(`X~Og(`X$O(`X~P!6kOn*xO#`*wOg(_X!](_X~O!]*yOg(^X~Oj%dOk%dOl%dO(T&ZOg(^P~Os*|O~Og)}O(T&ZO~O!l+SO~O(T(vO~Op+WO!S%hO![#iO!_%iO!|]O#i#lO#j#iO(T%gO!k(sP~O!g#vO#k+XO~O!S%hO![+ZO!](^O!_%iO(T%gO!Y(vP~Os'[O!S+]O![+[O(VTO(YUO(e(|O~O!^(xP~P!9|O!]+^Oa)TX'z)TX~OP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO#z$WO#{$XO(aVO(r$YO(y#|O(z#}O~Oa!ja!]!ja'z!ja'w!ja!Y!ja!k!jav!ja!_!ja%i!ja!g!ja~P!:tOR#zO!Q#yO!S#{O!l#xO(aVOP!ra[!raj!rar!ra!]!ra!p!ra#R!ra#n!ra#o!ra#p!ra#q!ra#r!ra#s!ra#t!ra#u!ra#v!ra#x!ra#z!ra#{!ra(r!ra(y!ra(z!ra~Oa!ra'z!ra'w!ra!Y!ra!k!rav!ra!_!ra%i!ra!g!ra~P!=[OR#zO!Q#yO!S#{O!l#xO(aVOP!ta[!taj!tar!ta!]!ta!p!ta#R!ta#n!ta#o!ta#p!ta#q!ta#r!ta#s!ta#t!ta#u!ta#v!ta#x!ta#z!ta#{!ta(r!ta(y!ta(z!ta~Oa!ta'z!ta'w!ta!Y!ta!k!tav!ta!_!ta%i!ta!g!ta~P!?rOh%VOn+gO!_'`O%i+fO~O!g+iOa(]X!_(]X'z(]X!](]X~Oa%nO!_XO'z%nO~Oh%VO!l%eO~Oh%VO!l%eO(T%gO~O!g#vO#k(xO~Ob+tO%j+uO(T+qO(VTO(YUO!^)XP~O!]+vO`)WX~O[+zO~O`+{O~O!_&PO(T%gO(U!lO`)WP~O%j,OO~P;SOh%VO#`,SO~Oh%VOn,VO!_$|O~O!_,XO~O!Q,ZO!_XO~O%n%vO~O!x,`O~Oe,eO~Ob,fO(T#nO(VTO(YUO!^)VP~Oe%}O~O%j!QO(T&ZO~P=gO[,kO`,jO~OPYOQYOSfOdzOeyOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!iuO!lZO!oYO!pYO!qYO!svO!xxO!|]O$niO%h}O(VTO(YUO(aVO(o[O~O!_!eO!u!gO$W!kO(T!dO~P!FyO`,jOa%nO'z%nO~OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!x!hO$W!kO$niO(T!dO(VTO(YUO(aVO(o[O~Oa,pOl!OO!uwO%l!OO%m!OO%n!OO~P!IcO!l&oO~O&^,vO~O!_,xO~O&o,zO&q,{OP&laQ&laS&laY&laa&lad&lae&lal&lap&lar&las&lat&laz&la|&la!O&la!S&la!W&la!X&la!_&la!i&la!l&la!o&la!p&la!q&la!s&la!u&la!x&la!|&la$W&la$n&la%h&la%j&la%l&la%m&la%n&la%q&la%s&la%v&la%w&la%y&la&W&la&^&la&`&la&b&la&d&la&g&la&m&la&s&la&u&la&w&la&y&la&{&la'w&la(T&la(V&la(Y&la(a&la(o&la!^&la&e&lab&la&j&la~O(T-QO~Oh!eX!]!RX!^!RX!g!RX!g!eX!l!eX#`!RX~O!]!eX!^!eX~P#!iO!g-VO#`-UOh(jX!]#hX!^#hX!g(jX!l(jX~O!](jX!^(jX~P##[Oh%VO!g-XO!l%eO!]!aX!^!aX~Os!nO!S!oO(VTO(YUO(e!mO~OP<UOQ<UOSfOd>ROe!iOpkOr<UOskOtkOzkO|<UO!O<UO!SWO!WkO!XkO!_!eO!i<XO!lZO!o<UO!p<UO!q<UO!s<YO!u<]O!x!hO$W!kO$n>PO(VTO(YUO(aVO(o[O~O(T=QO~P#$qO!]-]O!^(iX~O!^-_O~O!g-VO#`-UO!]#hX!^#hX~O!]-`O!^(xX~O!^-bO~O!c-cO!d-cO(U!lO~P#$`O!^-fO~P'_On-iO!_'`O~O!Y-nO~Os!{a!b!{a!c!{a!d!{a#T!{a#U!{a#V!{a#W!{a#X!{a#[!{a#]!{a(U!{a(V!{a(Y!{a(e!{a(o!{a~P!#vO!p-sO#`-qO~PChO!c-uO!d-uO(U!lO~PDWOa%nO#`-qO'z%nO~Oa%nO!g#vO#`-qO'z%nO~Oa%nO!g#vO!p-sO#`-qO'z%nO(r'pO~O(P'xO(Q'xO(R-zO~Ov-{O~O!Y'Wa!]'Wa~P!:tO![.PO!Y'WX!]'WX~P%[O!](VO!Y(ha~O!Y(ha~PHRO!](^O!Y(va~O!S%hO![.TO!_%iO(T%gO!Y'^X!]'^X~O#`.VO!](ta!k(taa(ta'z(ta~O!g#vO~P#,wO!](jO!k(sa~O!S%hO!_%iO#j.ZO(T%gO~Op.`O!S%hO![.]O!_%iO!|]O#i._O#j.]O(T%gO!]'aX!k'aX~OR.dO!l#xO~Oh%VOn.gO!_'`O%i.fO~Oa#ci!]#ci'z#ci'w#ci!Y#ci!k#civ#ci!_#ci%i#ci!g#ci~P!:tOn>]O!Q*OO'y*PO(y$}O(z%PO~O#k#_aa#_a#`#_a'z#_a!]#_a!k#_a!_#_a!Y#_a~P#/sO#k(`XP(`XR(`X[(`Xa(`Xj(`Xr(`X!S(`X!l(`X!p(`X#R(`X#n(`X#o(`X#p(`X#q(`X#r(`X#s(`X#t(`X#u(`X#v(`X#x(`X#z(`X#{(`X'z(`X(a(`X(r(`X!k(`X!Y(`X'w(`Xv(`X!_(`X%i(`X!g(`X~P!6kO!].tO!k(kX~P!:tO!k.wO~O!Y.yO~OP$[OR#zO!Q#yO!S#{O!l#xO!p$[O(aVO[#mia#mij#mir#mi!]#mi#R#mi#o#mi#p#mi#q#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi'z#mi(r#mi(y#mi(z#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#n#mi~P#3cO#n$OO~P#3cOP$[OR#zOr$aO!Q#yO!S#{O!l#xO!p$[O#n$OO#o$PO#p$PO#q$PO(aVO[#mia#mij#mi!]#mi#R#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi'z#mi(r#mi(y#mi(z#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#r#mi~P#6QO#r$QO~P#6QOP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO(aVOa#mi!]#mi#x#mi#z#mi#{#mi'z#mi(r#mi(y#mi(z#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#v#mi~P#8oOP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO(aVO(z#}Oa#mi!]#mi#z#mi#{#mi'z#mi(r#mi(y#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#x$UO~P#;VO#x#mi~P#;VO#v$SO~P#8oOP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO(aVO(y#|O(z#}Oa#mi!]#mi#{#mi'z#mi(r#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#z#mi~P#={O#z$WO~P#={OP]XR]X[]Xj]Xr]X!Q]X!S]X!l]X!p]X#R]X#S]X#`]X#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X(a]X(r]X(y]X(z]X!]]X!^]X~O$O]X~P#@jOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO#v<cO#x<eO#z<gO#{<hO(aVO(r$YO(y#|O(z#}O~O$O.{O~P#BwO#S$dO#`<nO$Q<nO$O(gX!^(gX~P! uOa'da!]'da'z'da'w'da!k'da!Y'dav'da!_'da%i'da!g'da~P!:tO[#mia#mij#mir#mi!]#mi#R#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi'z#mi(r#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~OP$[OR#zO!Q#yO!S#{O!l#xO!p$[O#n$OO#o$PO#p$PO#q$PO(aVO(y#mi(z#mi~P#EyOn>]O!Q*OO'y*PO(y$}O(z%POP#miR#mi!S#mi!l#mi!p#mi#n#mi#o#mi#p#mi#q#mi(a#mi~P#EyO!]/POg(pX~P!1WOg/RO~Oa$Pi!]$Pi'z$Pi'w$Pi!Y$Pi!k$Piv$Pi!_$Pi%i$Pi!g$Pi~P!:tO$]/SO$_/SO~O$]/TO$_/TO~O!g)hO#`/UO!_$cX$Z$cX$]$cX$_$cX$f$cX~O![/VO~O!_)kO$Z/XO$])jO$_)jO$f/YO~O!]<iO!^(fX~P#BwO!^/ZO~O!g)hO$f({X~O$f/]O~Ov/^O~P!&zOx)yO(b)zO(c/aO~O!S/dO~O(y$}On%aa!Q%aa'y%aa(z%aa!]%aa#`%aa~Og%aa$O%aa~P#L{O(z%POn%ca!Q%ca'y%ca(y%ca!]%ca#`%ca~Og%ca$O%ca~P#MnO!]fX!gfX!kfX!k$zX(rfX~P!0SOp%WO![/mO!](^O(T/lO!Y(vP!Y)PP~P!1uOr*sO!b*qO!c*kO!d*kO!l*bO#[*rO%`*mO(U!lO(VTO(YUO~Os<}O!S/nO![+[O!^*pO(e<|O!^(xP~P$ [O!k/oO~P#/sO!]/pO!g#vO(r'pO!k)OX~O!k/uO~OnoX!QoX'yoX(yoX(zoX~O!g#vO!koX~P$#OOp/wO!S%hO![*^O!_%iO(T%gO!k)OP~O#k/xO~O!Y$zX!]$zX!g%RX~P!0SO!]/yO!Y)PX~P#/sO!g/{O~O!Y/}O~OpkO(T0OO~P.iOh%VOr0TO!g#vO!l%eO(r'pO~O!g+iO~Oa%nO!]0XO'z%nO~O!^0ZO~P!5iO!c0[O!d0[O(U!lO~P#$`Os!nO!S0]O(VTO(YUO(e!mO~O#[0_O~Og%aa!]%aa#`%aa$O%aa~P!1WOg%ca!]%ca#`%ca$O%ca~P!1WOj%dOk%dOl%dO(T&ZOg'mX!]'mX~O!]*yOg(^a~Og0hO~On0jO#`0iOg(_a!](_a~OR0kO!Q0kO!S0lO#S$dOn}a'y}a(y}a(z}a!]}a#`}a~Og}a$O}a~P$(cO!Q*OO'y*POn$sa(y$sa(z$sa!]$sa#`$sa~Og$sa$O$sa~P$)_O!Q*OO'y*POn$ua(y$ua(z$ua!]$ua#`$ua~Og$ua$O$ua~P$*QO#k0oO~Og%Ta!]%Ta#`%Ta$O%Ta~P!1WO!g#vO~O#k0rO~O!]+^Oa)Ta'z)Ta~OR#zO!Q#yO!S#{O!l#xO(aVOP!ri[!rij!rir!ri!]!ri!p!ri#R!ri#n!ri#o!ri#p!ri#q!ri#r!ri#s!ri#t!ri#u!ri#v!ri#x!ri#z!ri#{!ri(r!ri(y!ri(z!ri~Oa!ri'z!ri'w!ri!Y!ri!k!riv!ri!_!ri%i!ri!g!ri~P$+oOh%VOr%XOs$tOt$tOz%YO|%ZO!O<sO!S${O!_$|O!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(VTO(YUO(a$uO(y$}O(z%PO~Op0{O%]0|O(T0zO~P$.VO!g+iOa(]a!_(]a'z(]a!](]a~O#k1SO~O[]X!]fX!^fX~O!]1TO!^)XX~O!^1VO~O[1WO~Ob1YO(T+qO(VTO(YUO~O!_&PO(T%gO`'uX!]'uX~O!]+vO`)Wa~O!k1]O~P!:tO[1`O~O`1aO~O#`1fO~On1iO!_$|O~O(e(|O!^)UP~Oh%VOn1rO!_1oO%i1qO~O[1|O!]1zO!^)VX~O!^1}O~O`2POa%nO'z%nO~O(T#nO(VTO(YUO~O#S$dO#`$eO$Q$eOP(gXR(gX[(gXr(gX!Q(gX!S(gX!](gX!l(gX!p(gX#R(gX#n(gX#o(gX#p(gX#q(gX#r(gX#s(gX#t(gX#u(gX#v(gX#x(gX#z(gX#{(gX(a(gX(r(gX(y(gX(z(gX~Oj2SO&[2TOa(gX~P$3pOj2SO#`$eO&[2TO~Oa2VO~P%[Oa2XO~O&e2[OP&ciQ&ciS&ciY&cia&cid&cie&cil&cip&cir&cis&cit&ciz&ci|&ci!O&ci!S&ci!W&ci!X&ci!_&ci!i&ci!l&ci!o&ci!p&ci!q&ci!s&ci!u&ci!x&ci!|&ci$W&ci$n&ci%h&ci%j&ci%l&ci%m&ci%n&ci%q&ci%s&ci%v&ci%w&ci%y&ci&W&ci&^&ci&`&ci&b&ci&d&ci&g&ci&m&ci&s&ci&u&ci&w&ci&y&ci&{&ci'w&ci(T&ci(V&ci(Y&ci(a&ci(o&ci!^&cib&ci&j&ci~Ob2bO!^2`O&j2aO~P`O!_XO!l2dO~O&q,{OP&liQ&liS&liY&lia&lid&lie&lil&lip&lir&lis&lit&liz&li|&li!O&li!S&li!W&li!X&li!_&li!i&li!l&li!o&li!p&li!q&li!s&li!u&li!x&li!|&li$W&li$n&li%h&li%j&li%l&li%m&li%n&li%q&li%s&li%v&li%w&li%y&li&W&li&^&li&`&li&b&li&d&li&g&li&m&li&s&li&u&li&w&li&y&li&{&li'w&li(T&li(V&li(Y&li(a&li(o&li!^&li&e&lib&li&j&li~O!Y2jO~O!]!aa!^!aa~P#BwOs!nO!S!oO![2pO(e!mO!]'XX!^'XX~P@nO!]-]O!^(ia~O!]'_X!^'_X~P!9|O!]-`O!^(xa~O!^2wO~P'_Oa%nO#`3QO'z%nO~Oa%nO!g#vO#`3QO'z%nO~Oa%nO!g#vO!p3UO#`3QO'z%nO(r'pO~Oa%nO'z%nO~P!:tO!]$_Ov$qa~O!Y'Wi!]'Wi~P!:tO!](VO!Y(hi~O!](^O!Y(vi~O!Y(wi!](wi~P!:tO!](ti!k(tia(ti'z(ti~P!:tO#`3WO!](ti!k(tia(ti'z(ti~O!](jO!k(si~O!S%hO!_%iO!|]O#i3]O#j3[O(T%gO~O!S%hO!_%iO#j3[O(T%gO~On3dO!_'`O%i3cO~Oh%VOn3dO!_'`O%i3cO~O#k%aaP%aaR%aa[%aaa%aaj%aar%aa!S%aa!l%aa!p%aa#R%aa#n%aa#o%aa#p%aa#q%aa#r%aa#s%aa#t%aa#u%aa#v%aa#x%aa#z%aa#{%aa'z%aa(a%aa(r%aa!k%aa!Y%aa'w%aav%aa!_%aa%i%aa!g%aa~P#L{O#k%caP%caR%ca[%caa%caj%car%ca!S%ca!l%ca!p%ca#R%ca#n%ca#o%ca#p%ca#q%ca#r%ca#s%ca#t%ca#u%ca#v%ca#x%ca#z%ca#{%ca'z%ca(a%ca(r%ca!k%ca!Y%ca'w%cav%ca!_%ca%i%ca!g%ca~P#MnO#k%aaP%aaR%aa[%aaa%aaj%aar%aa!S%aa!]%aa!l%aa!p%aa#R%aa#n%aa#o%aa#p%aa#q%aa#r%aa#s%aa#t%aa#u%aa#v%aa#x%aa#z%aa#{%aa'z%aa(a%aa(r%aa!k%aa!Y%aa'w%aa#`%aav%aa!_%aa%i%aa!g%aa~P#/sO#k%caP%caR%ca[%caa%caj%car%ca!S%ca!]%ca!l%ca!p%ca#R%ca#n%ca#o%ca#p%ca#q%ca#r%ca#s%ca#t%ca#u%ca#v%ca#x%ca#z%ca#{%ca'z%ca(a%ca(r%ca!k%ca!Y%ca'w%ca#`%cav%ca!_%ca%i%ca!g%ca~P#/sO#k}aP}a[}aa}aj}ar}a!l}a!p}a#R}a#n}a#o}a#p}a#q}a#r}a#s}a#t}a#u}a#v}a#x}a#z}a#{}a'z}a(a}a(r}a!k}a!Y}a'w}av}a!_}a%i}a!g}a~P$(cO#k$saP$saR$sa[$saa$saj$sar$sa!S$sa!l$sa!p$sa#R$sa#n$sa#o$sa#p$sa#q$sa#r$sa#s$sa#t$sa#u$sa#v$sa#x$sa#z$sa#{$sa'z$sa(a$sa(r$sa!k$sa!Y$sa'w$sav$sa!_$sa%i$sa!g$sa~P$)_O#k$uaP$uaR$ua[$uaa$uaj$uar$ua!S$ua!l$ua!p$ua#R$ua#n$ua#o$ua#p$ua#q$ua#r$ua#s$ua#t$ua#u$ua#v$ua#x$ua#z$ua#{$ua'z$ua(a$ua(r$ua!k$ua!Y$ua'w$uav$ua!_$ua%i$ua!g$ua~P$*QO#k%TaP%TaR%Ta[%Taa%Taj%Tar%Ta!S%Ta!]%Ta!l%Ta!p%Ta#R%Ta#n%Ta#o%Ta#p%Ta#q%Ta#r%Ta#s%Ta#t%Ta#u%Ta#v%Ta#x%Ta#z%Ta#{%Ta'z%Ta(a%Ta(r%Ta!k%Ta!Y%Ta'w%Ta#`%Tav%Ta!_%Ta%i%Ta!g%Ta~P#/sOa#cq!]#cq'z#cq'w#cq!Y#cq!k#cqv#cq!_#cq%i#cq!g#cq~P!:tO![3lO!]'YX!k'YX~P%[O!].tO!k(ka~O!].tO!k(ka~P!:tO!Y3oO~O$O!na!^!na~PKlO$O!ja!]!ja!^!ja~P#BwO$O!ra!^!ra~P!=[O$O!ta!^!ta~P!?rOg']X!]']X~P!,TO!]/POg(pa~OSfO!_4TO$d4UO~O!^4YO~Ov4ZO~P#/sOa$mq!]$mq'z$mq'w$mq!Y$mq!k$mqv$mq!_$mq%i$mq!g$mq~P!:tO!Y4]O~P!&zO!S4^O~O!Q*OO'y*PO(z%POn'ia(y'ia!]'ia#`'ia~Og'ia$O'ia~P%-fO!Q*OO'y*POn'ka(y'ka(z'ka!]'ka#`'ka~Og'ka$O'ka~P%.XO(r$YO~P#/sO!YfX!Y$zX!]fX!]$zX!g%RX#`fX~P!0SOp%WO(T=WO~P!1uOp4bO!S%hO![4aO!_%iO(T%gO!]'eX!k'eX~O!]/pO!k)Oa~O!]/pO!g#vO!k)Oa~O!]/pO!g#vO(r'pO!k)Oa~Og$|i!]$|i#`$|i$O$|i~P!1WO![4jO!Y'gX!]'gX~P!3tO!]/yO!Y)Pa~O!]/yO!Y)Pa~P#/sOP]XR]X[]Xj]Xr]X!Q]X!S]X!Y]X!]]X!l]X!p]X#R]X#S]X#`]X#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X(a]X(r]X(y]X(z]X~Oj%YX!g%YX~P%2OOj4oO!g#vO~Oh%VO!g#vO!l%eO~Oh%VOr4tO!l%eO(r'pO~Or4yO!g#vO(r'pO~Os!nO!S4zO(VTO(YUO(e!mO~O(y$}On%ai!Q%ai'y%ai(z%ai!]%ai#`%ai~Og%ai$O%ai~P%5oO(z%POn%ci!Q%ci'y%ci(y%ci!]%ci#`%ci~Og%ci$O%ci~P%6bOg(_i!](_i~P!1WO#`5QOg(_i!](_i~P!1WO!k5VO~Oa$oq!]$oq'z$oq'w$oq!Y$oq!k$oqv$oq!_$oq%i$oq!g$oq~P!:tO!Y5ZO~O!]5[O!_)QX~P#/sOa$zX!_$zX%^]X'z$zX!]$zX~P!0SO%^5_OaoX!_oX'zoX!]oX~P$#OOp5`O(T#nO~O%^5_O~Ob5fO%j5gO(T+qO(VTO(YUO!]'tX!^'tX~O!]1TO!^)Xa~O[5kO~O`5lO~O[5pO~Oa%nO'z%nO~P#/sO!]5uO#`5wO!^)UX~O!^5xO~Or6OOs!nO!S*iO!b!yO!c!vO!d!vO!|<VO#T!pO#U!pO#V!pO#W!pO#X!pO#[5}O#]!zO(U!lO(VTO(YUO(e!mO(o!sO~O!^5|O~P%;eOn6TO!_1oO%i6SO~Oh%VOn6TO!_1oO%i6SO~Ob6[O(T#nO(VTO(YUO!]'sX!^'sX~O!]1zO!^)Va~O(VTO(YUO(e6^O~O`6bO~Oj6eO&[6fO~PNXO!k6gO~P%[Oa6iO~Oa6iO~P%[Ob2bO!^6nO&j2aO~P`O!g6pO~O!g6rOh(ji!](ji!^(ji!g(ji!l(jir(ji(r(ji~O!]#hi!^#hi~P#BwO#`6sO!]#hi!^#hi~O!]!ai!^!ai~P#BwOa%nO#`6|O'z%nO~Oa%nO!g#vO#`6|O'z%nO~O!](tq!k(tqa(tq'z(tq~P!:tO!](jO!k(sq~O!S%hO!_%iO#j7TO(T%gO~O!_'`O%i7WO~On7[O!_'`O%i7WO~O#k'iaP'iaR'ia['iaa'iaj'iar'ia!S'ia!l'ia!p'ia#R'ia#n'ia#o'ia#p'ia#q'ia#r'ia#s'ia#t'ia#u'ia#v'ia#x'ia#z'ia#{'ia'z'ia(a'ia(r'ia!k'ia!Y'ia'w'iav'ia!_'ia%i'ia!g'ia~P%-fO#k'kaP'kaR'ka['kaa'kaj'kar'ka!S'ka!l'ka!p'ka#R'ka#n'ka#o'ka#p'ka#q'ka#r'ka#s'ka#t'ka#u'ka#v'ka#x'ka#z'ka#{'ka'z'ka(a'ka(r'ka!k'ka!Y'ka'w'kav'ka!_'ka%i'ka!g'ka~P%.XO#k$|iP$|iR$|i[$|ia$|ij$|ir$|i!S$|i!]$|i!l$|i!p$|i#R$|i#n$|i#o$|i#p$|i#q$|i#r$|i#s$|i#t$|i#u$|i#v$|i#x$|i#z$|i#{$|i'z$|i(a$|i(r$|i!k$|i!Y$|i'w$|i#`$|iv$|i!_$|i%i$|i!g$|i~P#/sO#k%aiP%aiR%ai[%aia%aij%air%ai!S%ai!l%ai!p%ai#R%ai#n%ai#o%ai#p%ai#q%ai#r%ai#s%ai#t%ai#u%ai#v%ai#x%ai#z%ai#{%ai'z%ai(a%ai(r%ai!k%ai!Y%ai'w%aiv%ai!_%ai%i%ai!g%ai~P%5oO#k%ciP%ciR%ci[%cia%cij%cir%ci!S%ci!l%ci!p%ci#R%ci#n%ci#o%ci#p%ci#q%ci#r%ci#s%ci#t%ci#u%ci#v%ci#x%ci#z%ci#{%ci'z%ci(a%ci(r%ci!k%ci!Y%ci'w%civ%ci!_%ci%i%ci!g%ci~P%6bO!]'Ya!k'Ya~P!:tO!].tO!k(ki~O$O#ci!]#ci!^#ci~P#BwOP$[OR#zO!Q#yO!S#{O!l#xO!p$[O(aVO[#mij#mir#mi#R#mi#o#mi#p#mi#q#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi$O#mi(r#mi(y#mi(z#mi!]#mi!^#mi~O#n#mi~P%NdO#n<_O~P%NdOP$[OR#zOr<kO!Q#yO!S#{O!l#xO!p$[O#n<_O#o<`O#p<`O#q<`O(aVO[#mij#mi#R#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi$O#mi(r#mi(y#mi(z#mi!]#mi!^#mi~O#r#mi~P&!lO#r<aO~P&!lOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO(aVO#x#mi#z#mi#{#mi$O#mi(r#mi(y#mi(z#mi!]#mi!^#mi~O#v#mi~P&$tOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO#v<cO(aVO(z#}O#z#mi#{#mi$O#mi(r#mi(y#mi!]#mi!^#mi~O#x<eO~P&&uO#x#mi~P&&uO#v<cO~P&$tOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO#v<cO#x<eO(aVO(y#|O(z#}O#{#mi$O#mi(r#mi!]#mi!^#mi~O#z#mi~P&)UO#z<gO~P&)UOa#|y!]#|y'z#|y'w#|y!Y#|y!k#|yv#|y!_#|y%i#|y!g#|y~P!:tO[#mij#mir#mi#R#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi$O#mi(r#mi!]#mi!^#mi~OP$[OR#zO!Q#yO!S#{O!l#xO!p$[O#n<_O#o<`O#p<`O#q<`O(aVO(y#mi(z#mi~P&,QOn>^O!Q*OO'y*PO(y$}O(z%POP#miR#mi!S#mi!l#mi!p#mi#n#mi#o#mi#p#mi#q#mi(a#mi~P&,QO#S$dOP(`XR(`X[(`Xj(`Xn(`Xr(`X!Q(`X!S(`X!l(`X!p(`X#R(`X#n(`X#o(`X#p(`X#q(`X#r(`X#s(`X#t(`X#u(`X#v(`X#x(`X#z(`X#{(`X$O(`X'y(`X(a(`X(r(`X(y(`X(z(`X!](`X!^(`X~O$O$Pi!]$Pi!^$Pi~P#BwO$O!ri!^!ri~P$+oOg']a!]']a~P!1WO!^7nO~O!]'da!^'da~P#BwO!Y7oO~P#/sO!g#vO(r'pO!]'ea!k'ea~O!]/pO!k)Oi~O!]/pO!g#vO!k)Oi~Og$|q!]$|q#`$|q$O$|q~P!1WO!Y'ga!]'ga~P#/sO!g7vO~O!]/yO!Y)Pi~P#/sO!]/yO!Y)Pi~O!Y7yO~Oh%VOr8OO!l%eO(r'pO~Oj8QO!g#vO~Or8TO!g#vO(r'pO~O!Q*OO'y*PO(z%POn'ja(y'ja!]'ja#`'ja~Og'ja$O'ja~P&5RO!Q*OO'y*POn'la(y'la(z'la!]'la#`'la~Og'la$O'la~P&5tOg(_q!](_q~P!1WO#`8VOg(_q!](_q~P!1WO!Y8WO~Og%Oq!]%Oq#`%Oq$O%Oq~P!1WOa$oy!]$oy'z$oy'w$oy!Y$oy!k$oyv$oy!_$oy%i$oy!g$oy~P!:tO!g6rO~O!]5[O!_)Qa~O!_'`OP$TaR$Ta[$Taj$Tar$Ta!Q$Ta!S$Ta!]$Ta!l$Ta!p$Ta#R$Ta#n$Ta#o$Ta#p$Ta#q$Ta#r$Ta#s$Ta#t$Ta#u$Ta#v$Ta#x$Ta#z$Ta#{$Ta(a$Ta(r$Ta(y$Ta(z$Ta~O%i7WO~P&8fO%^8[Oa%[i!_%[i'z%[i!]%[i~Oa#cy!]#cy'z#cy'w#cy!Y#cy!k#cyv#cy!_#cy%i#cy!g#cy~P!:tO[8^O~Ob8`O(T+qO(VTO(YUO~O!]1TO!^)Xi~O`8dO~O(e(|O!]'pX!^'pX~O!]5uO!^)Ua~O!^8nO~P%;eO(o!sO~P$&YO#[8oO~O!_1oO~O!_1oO%i8qO~On8tO!_1oO%i8qO~O[8yO!]'sa!^'sa~O!]1zO!^)Vi~O!k8}O~O!k9OO~O!k9RO~O!k9RO~P%[Oa9TO~O!g9UO~O!k9VO~O!](wi!^(wi~P#BwOa%nO#`9_O'z%nO~O!](ty!k(tya(ty'z(ty~P!:tO!](jO!k(sy~O%i9bO~P&8fO!_'`O%i9bO~O#k$|qP$|qR$|q[$|qa$|qj$|qr$|q!S$|q!]$|q!l$|q!p$|q#R$|q#n$|q#o$|q#p$|q#q$|q#r$|q#s$|q#t$|q#u$|q#v$|q#x$|q#z$|q#{$|q'z$|q(a$|q(r$|q!k$|q!Y$|q'w$|q#`$|qv$|q!_$|q%i$|q!g$|q~P#/sO#k'jaP'jaR'ja['jaa'jaj'jar'ja!S'ja!l'ja!p'ja#R'ja#n'ja#o'ja#p'ja#q'ja#r'ja#s'ja#t'ja#u'ja#v'ja#x'ja#z'ja#{'ja'z'ja(a'ja(r'ja!k'ja!Y'ja'w'jav'ja!_'ja%i'ja!g'ja~P&5RO#k'laP'laR'la['laa'laj'lar'la!S'la!l'la!p'la#R'la#n'la#o'la#p'la#q'la#r'la#s'la#t'la#u'la#v'la#x'la#z'la#{'la'z'la(a'la(r'la!k'la!Y'la'w'lav'la!_'la%i'la!g'la~P&5tO#k%OqP%OqR%Oq[%Oqa%Oqj%Oqr%Oq!S%Oq!]%Oq!l%Oq!p%Oq#R%Oq#n%Oq#o%Oq#p%Oq#q%Oq#r%Oq#s%Oq#t%Oq#u%Oq#v%Oq#x%Oq#z%Oq#{%Oq'z%Oq(a%Oq(r%Oq!k%Oq!Y%Oq'w%Oq#`%Oqv%Oq!_%Oq%i%Oq!g%Oq~P#/sO!]'Yi!k'Yi~P!:tO$O#cq!]#cq!^#cq~P#BwO(y$}OP%aaR%aa[%aaj%aar%aa!S%aa!l%aa!p%aa#R%aa#n%aa#o%aa#p%aa#q%aa#r%aa#s%aa#t%aa#u%aa#v%aa#x%aa#z%aa#{%aa$O%aa(a%aa(r%aa!]%aa!^%aa~On%aa!Q%aa'y%aa(z%aa~P&IyO(z%POP%caR%ca[%caj%car%ca!S%ca!l%ca!p%ca#R%ca#n%ca#o%ca#p%ca#q%ca#r%ca#s%ca#t%ca#u%ca#v%ca#x%ca#z%ca#{%ca$O%ca(a%ca(r%ca!]%ca!^%ca~On%ca!Q%ca'y%ca(y%ca~P&LQOn>^O!Q*OO'y*PO(z%PO~P&IyOn>^O!Q*OO'y*PO(y$}O~P&LQOR0kO!Q0kO!S0lO#S$dOP}a[}aj}an}ar}a!l}a!p}a#R}a#n}a#o}a#p}a#q}a#r}a#s}a#t}a#u}a#v}a#x}a#z}a#{}a$O}a'y}a(a}a(r}a(y}a(z}a!]}a!^}a~O!Q*OO'y*POP$saR$sa[$saj$san$sar$sa!S$sa!l$sa!p$sa#R$sa#n$sa#o$sa#p$sa#q$sa#r$sa#s$sa#t$sa#u$sa#v$sa#x$sa#z$sa#{$sa$O$sa(a$sa(r$sa(y$sa(z$sa!]$sa!^$sa~O!Q*OO'y*POP$uaR$ua[$uaj$uan$uar$ua!S$ua!l$ua!p$ua#R$ua#n$ua#o$ua#p$ua#q$ua#r$ua#s$ua#t$ua#u$ua#v$ua#x$ua#z$ua#{$ua$O$ua(a$ua(r$ua(y$ua(z$ua!]$ua!^$ua~On>^O!Q*OO'y*PO(y$}O(z%PO~OP%TaR%Ta[%Taj%Tar%Ta!S%Ta!l%Ta!p%Ta#R%Ta#n%Ta#o%Ta#p%Ta#q%Ta#r%Ta#s%Ta#t%Ta#u%Ta#v%Ta#x%Ta#z%Ta#{%Ta$O%Ta(a%Ta(r%Ta!]%Ta!^%Ta~P''VO$O$mq!]$mq!^$mq~P#BwO$O$oq!]$oq!^$oq~P#BwO!^9oO~O$O9pO~P!1WO!g#vO!]'ei!k'ei~O!g#vO(r'pO!]'ei!k'ei~O!]/pO!k)Oq~O!Y'gi!]'gi~P#/sO!]/yO!Y)Pq~Or9wO!g#vO(r'pO~O[9yO!Y9xO~P#/sO!Y9xO~Oj:PO!g#vO~Og(_y!](_y~P!1WO!]'na!_'na~P#/sOa%[q!_%[q'z%[q!]%[q~P#/sO[:UO~O!]1TO!^)Xq~O`:YO~O#`:ZO!]'pa!^'pa~O!]5uO!^)Ui~P#BwO!S:]O~O!_1oO%i:`O~O(VTO(YUO(e:eO~O!]1zO!^)Vq~O!k:hO~O!k:iO~O!k:jO~O!k:jO~P%[O#`:mO!]#hy!^#hy~O!]#hy!^#hy~P#BwO%i:rO~P&8fO!_'`O%i:rO~O$O#|y!]#|y!^#|y~P#BwOP$|iR$|i[$|ij$|ir$|i!S$|i!l$|i!p$|i#R$|i#n$|i#o$|i#p$|i#q$|i#r$|i#s$|i#t$|i#u$|i#v$|i#x$|i#z$|i#{$|i$O$|i(a$|i(r$|i!]$|i!^$|i~P''VO!Q*OO'y*PO(z%POP'iaR'ia['iaj'ian'iar'ia!S'ia!l'ia!p'ia#R'ia#n'ia#o'ia#p'ia#q'ia#r'ia#s'ia#t'ia#u'ia#v'ia#x'ia#z'ia#{'ia$O'ia(a'ia(r'ia(y'ia!]'ia!^'ia~O!Q*OO'y*POP'kaR'ka['kaj'kan'kar'ka!S'ka!l'ka!p'ka#R'ka#n'ka#o'ka#p'ka#q'ka#r'ka#s'ka#t'ka#u'ka#v'ka#x'ka#z'ka#{'ka$O'ka(a'ka(r'ka(y'ka(z'ka!]'ka!^'ka~O(y$}OP%aiR%ai[%aij%ain%air%ai!Q%ai!S%ai!l%ai!p%ai#R%ai#n%ai#o%ai#p%ai#q%ai#r%ai#s%ai#t%ai#u%ai#v%ai#x%ai#z%ai#{%ai$O%ai'y%ai(a%ai(r%ai(z%ai!]%ai!^%ai~O(z%POP%ciR%ci[%cij%cin%cir%ci!Q%ci!S%ci!l%ci!p%ci#R%ci#n%ci#o%ci#p%ci#q%ci#r%ci#s%ci#t%ci#u%ci#v%ci#x%ci#z%ci#{%ci$O%ci'y%ci(a%ci(r%ci(y%ci!]%ci!^%ci~O$O$oy!]$oy!^$oy~P#BwO$O#cy!]#cy!^#cy~P#BwO!g#vO!]'eq!k'eq~O!]/pO!k)Oy~O!Y'gq!]'gq~P#/sOr:|O!g#vO(r'pO~O[;QO!Y;PO~P#/sO!Y;PO~Og(_!R!](_!R~P!1WOa%[y!_%[y'z%[y!]%[y~P#/sO!]1TO!^)Xy~O!]5uO!^)Uq~O(T;XO~O!_1oO%i;[O~O!k;_O~O%i;dO~P&8fOP$|qR$|q[$|qj$|qr$|q!S$|q!l$|q!p$|q#R$|q#n$|q#o$|q#p$|q#q$|q#r$|q#s$|q#t$|q#u$|q#v$|q#x$|q#z$|q#{$|q$O$|q(a$|q(r$|q!]$|q!^$|q~P''VO!Q*OO'y*PO(z%POP'jaR'ja['jaj'jan'jar'ja!S'ja!l'ja!p'ja#R'ja#n'ja#o'ja#p'ja#q'ja#r'ja#s'ja#t'ja#u'ja#v'ja#x'ja#z'ja#{'ja$O'ja(a'ja(r'ja(y'ja!]'ja!^'ja~O!Q*OO'y*POP'laR'la['laj'lan'lar'la!S'la!l'la!p'la#R'la#n'la#o'la#p'la#q'la#r'la#s'la#t'la#u'la#v'la#x'la#z'la#{'la$O'la(a'la(r'la(y'la(z'la!]'la!^'la~OP%OqR%Oq[%Oqj%Oqr%Oq!S%Oq!l%Oq!p%Oq#R%Oq#n%Oq#o%Oq#p%Oq#q%Oq#r%Oq#s%Oq#t%Oq#u%Oq#v%Oq#x%Oq#z%Oq#{%Oq$O%Oq(a%Oq(r%Oq!]%Oq!^%Oq~P''VOg%e!Z!]%e!Z#`%e!Z$O%e!Z~P!1WO!Y;hO~P#/sOr;iO!g#vO(r'pO~O[;kO!Y;hO~P#/sO!]'pq!^'pq~P#BwO!]#h!Z!^#h!Z~P#BwO#k%e!ZP%e!ZR%e!Z[%e!Za%e!Zj%e!Zr%e!Z!S%e!Z!]%e!Z!l%e!Z!p%e!Z#R%e!Z#n%e!Z#o%e!Z#p%e!Z#q%e!Z#r%e!Z#s%e!Z#t%e!Z#u%e!Z#v%e!Z#x%e!Z#z%e!Z#{%e!Z'z%e!Z(a%e!Z(r%e!Z!k%e!Z!Y%e!Z'w%e!Z#`%e!Zv%e!Z!_%e!Z%i%e!Z!g%e!Z~P#/sOr;tO!g#vO(r'pO~O!Y;uO~P#/sOr;|O!g#vO(r'pO~O!Y;}O~P#/sOP%e!ZR%e!Z[%e!Zj%e!Zr%e!Z!S%e!Z!l%e!Z!p%e!Z#R%e!Z#n%e!Z#o%e!Z#p%e!Z#q%e!Z#r%e!Z#s%e!Z#t%e!Z#u%e!Z#v%e!Z#x%e!Z#z%e!Z#{%e!Z$O%e!Z(a%e!Z(r%e!Z!]%e!Z!^%e!Z~P''VOr<QO!g#vO(r'pO~Ov(fX~P1qO!Q%rO~P!)[O(U!lO~P!)[O!YfX!]fX#`fX~P%2OOP]XR]X[]Xj]Xr]X!Q]X!S]X!]]X!]fX!l]X!p]X#R]X#S]X#`]X#`fX#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X(a]X(r]X(y]X(z]X~O!gfX!k]X!kfX(rfX~P'LTOP<UOQ<UOSfOd>ROe!iOpkOr<UOskOtkOzkO|<UO!O<UO!SWO!WkO!XkO!_XO!i<XO!lZO!o<UO!p<UO!q<UO!s<YO!u<]O!x!hO$W!kO$n>PO(T)]O(VTO(YUO(aVO(o[O~O!]<iO!^$qa~Oh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O<tO!S${O!_$|O!i>WO!l$xO#j<zO$W%`O$t<vO$v<xO$y%aO(T(vO(VTO(YUO(a$uO(y$}O(z%PO~Ol)dO~P(!yOr!eX(r!eX~P#!iOr(jX(r(jX~P##[O!^]X!^fX~P'LTO!YfX!Y$zX!]fX!]$zX#`fX~P!0SO#k<^O~O!g#vO#k<^O~O#`<nO~Oj<bO~O#`=OO!](wX!^(wX~O#`<nO!](uX!^(uX~O#k=PO~Og=RO~P!1WO#k=XO~O#k=YO~Og=RO(T&ZO~O!g#vO#k=ZO~O!g#vO#k=PO~O$O=[O~P#BwO#k=]O~O#k=^O~O#k=cO~O#k=dO~O#k=eO~O#k=fO~O$O=gO~P!1WO$O=hO~P!1WOl=sO~P7eOk#S#T#U#W#X#[#i#j#u$n$t$v$y%]%^%h%i%j%q%s%v%w%y%{~(OT#o!X'|(U#ps#n#qr!Q'}$]'}(T$_(e~",
        goto: "$9Y)]PPPPPP)^PP)aP)rP+W/]PPPP6mPP7TPP=QPPP@tPA^PA^PPPA^PCfPA^PA^PA^PCjPCoPD^PIWPPPI[PPPPI[L_PPPLeMVPI[PI[PP! eI[PPPI[PI[P!#lI[P!'S!(X!(bP!)U!)Y!)U!,gPPPPPPP!-W!(XPP!-h!/YP!2iI[I[!2n!5z!:h!:h!>gPPP!>oI[PPPPPPPPP!BOP!C]PPI[!DnPI[PI[I[I[I[I[PI[!FQP!I[P!LbP!Lf!Lp!Lt!LtP!IXP!Lx!LxP#!OP#!SI[PI[#!Y#%_CjA^PA^PA^A^P#&lA^A^#)OA^#+vA^#.SA^A^#.r#1W#1W#1]#1f#1W#1qPP#1WPA^#2ZA^#6YA^A^6mPPP#:_PPP#:x#:xP#:xP#;`#:xPP#;fP#;]P#;]#;y#;]#<e#<k#<n)aP#<q)aP#<z#<z#<zP)aP)aP)aP)aPP)aP#=Q#=TP#=T)aP#=XP#=[P)aP)aP)aP)aP)aP)a)aPP#=b#=h#=s#=y#>P#>V#>]#>k#>q#>{#?R#?]#?c#?s#?y#@k#@}#AT#AZ#Ai#BO#Cs#DR#DY#Et#FS#Gt#HS#HY#H`#Hf#Hp#Hv#H|#IW#Ij#IpPPPPPPPPPPP#IvPPPPPPP#Jk#Mx$ b$ i$ qPPP$']P$'f$*_$0x$0{$1O$1}$2Q$2X$2aP$2g$2jP$3W$3[$4S$5b$5g$5}PP$6S$6Y$6^$6a$6e$6i$7e$7|$8e$8i$8l$8o$8y$8|$9Q$9UR!|RoqOXst!Z#d%m&r&t&u&w,s,x2[2_Y!vQ'`-e1o5{Q%tvQ%|yQ&T|Q&j!VS'W!e-]Q'f!iS'l!r!yU*k$|*Z*oQ+o%}S+|&V&WQ,d&dQ-c'_Q-m'gQ-u'mQ0[*qQ1b,OQ1y,eR<{<Y%SdOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+],p,s,x-i-q.P.V.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3l4z6T6e6f6i6|8t9T9_S#q]<V!r)_$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SU+P%]<s<tQ+t&PQ,f&gQ,m&oQ0x+gQ0}+iQ1Y+uQ2R,kQ3`.gQ5`0|Q5f1TQ6[1zQ7Y3dQ8`5gR9e7['QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>S!S!nQ!r!v!y!z$|'W'_'`'l'm'n*k*o*q*r-]-c-e-u0[0_1o5{5}%[$ti#v$b$c$d$x${%O%Q%^%_%c)y*R*T*V*Y*a*g*w*x+f+i,S,V.f/P/d/m/x/y/{0`0b0i0j0o1f1i1q3c4^4_4j4o5Q5[5_6S7W7v8Q8V8[8q9b9p9y:P:`:r;Q;[;d;k<l<m<o<p<q<r<u<v<w<x<y<z=S=T=U=V=X=Y=]=^=_=`=a=b=c=d=g=h>P>X>Y>]>^Q&X|Q'U!eS'[%i-`Q+t&PQ,P&WQ,f&gQ0n+SQ1Y+uQ1_+{Q2Q,jQ2R,kQ5f1TQ5o1aQ6[1zQ6_1|Q6`2PQ8`5gQ8c5lQ8|6bQ:X8dQ:f8yQ;V:YR<}*ZrnOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_R,h&k&z^OPXYstuvwz!Z!`!g!j!o#S#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'b'r(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>R>S[#]WZ#W#Z'X(T!b%jm#h#i#l$x%e%h(^(h(i(j*Y*^*b+Z+[+^,o-V.T.Z.[.]._/m/p2d3[3]4a6r7TQ%wxQ%{yW&Q|&V&W,OQ&_!TQ'c!hQ'e!iQ(q#sS+n%|%}Q+r&PQ,_&bQ,c&dS-l'f'gQ.i(rQ1R+oQ1X+uQ1Z+vQ1^+zQ1t,`S1x,d,eQ2|-mQ5e1TQ5i1WQ5n1`Q6Z1yQ8_5gQ8b5kQ8f5pQ:T8^R;T:U!U$zi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y!^%yy!i!u%{%|%}'V'e'f'g'k'u*j+n+o-Y-l-m-t0R0U1R2u2|3T4r4s4v7}9{Q+h%wQ,T&[Q,W&]Q,b&dQ.h(qQ1s,_U1w,c,d,eQ3e.iQ6U1tS6Y1x1yQ8x6Z#f>T#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^o>U<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=hW%Ti%V*y>PS&[!Q&iQ&]!RQ&^!SU*}%[%d=sR,R&Y%]%Si#v$b$c$d$x${%O%Q%^%_%c)y*R*T*V*Y*a*g*w*x+f+i,S,V.f/P/d/m/x/y/{0`0b0i0j0o1f1i1q3c4^4_4j4o5Q5[5_6S7W7v8Q8V8[8q9b9p9y:P:`:r;Q;[;d;k<l<m<o<p<q<r<u<v<w<x<y<z=S=T=U=V=X=Y=]=^=_=`=a=b=c=d=g=h>P>X>Y>]>^T)z$u){V+P%]<s<tW'[!e%i*Z-`S(}#y#zQ+c%rQ+y&SS.b(m(nQ1j,XQ5T0kR8i5u'QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>S$i$^c#Y#e%q%s%u(S(Y(t(y)R)S)T)U)V)W)X)Y)Z)[)^)`)b)g)q+d+x-Z-x-}.S.U.s.v.z.|.}/O/b0p2k2n3O3V3k3p3q3r3s3t3u3v3w3x3y3z3{3|4P4Q4X5X5c6u6{7Q7a7b7k7l8k9X9]9g9m9n:o;W;`<W=vT#TV#U'RkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SQ'Y!eR2q-]!W!nQ!e!r!v!y!z$|'W'_'`'l'm'n*Z*k*o*q*r-]-c-e-u0[0_1o5{5}R1l,ZnqOXst!Z#d%m&r&t&u&w,s,x2[2_Q&y!^Q'v!xS(s#u<^Q+l%zQ,]&_Q,^&aQ-j'dQ-w'oS.r(x=PS0q+X=ZQ1P+mQ1n,[Q2c,zQ2e,{Q2m-WQ2z-kQ2}-oS5Y0r=eQ5a1QS5d1S=fQ6t2oQ6x2{Q6}3SQ8]5bQ9Y6vQ9Z6yQ9^7OR:l9V$d$]c#Y#e%s%u(S(Y(t(y)R)S)T)U)V)W)X)Y)Z)[)^)`)b)g)q+d+x-Z-x-}.S.U.s.v.z.}/O/b0p2k2n3O3V3k3p3q3r3s3t3u3v3w3x3y3z3{3|4P4Q4X5X5c6u6{7Q7a7b7k7l8k9X9]9g9m9n:o;W;`<W=vS(o#p'iQ)P#zS+b%q.|S.c(n(pR3^.d'QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SS#q]<VQ&t!XQ&u!YQ&w![Q&x!]R2Z,vQ'a!hQ+e%wQ-h'cS.e(q+hQ2x-gW3b.h.i0w0yQ6w2yW7U3_3a3e5^U9a7V7X7ZU:q9c9d9fS;b:p:sQ;p;cR;x;qU!wQ'`-eT5y1o5{!Q_OXZ`st!V!Z#d#h%e%m&i&k&r&t&u&w(j,s,x.[2[2_]!pQ!r'`-e1o5{T#q]<V%^{OPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_S(}#y#zS.b(m(n!s=l$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SU$fd)_,mS(p#p'iU*v%R(w4OU0m+O.n7gQ5^0xQ7V3`Q9d7YR:s9em!tQ!r!v!y!z'`'l'm'n-e-u1o5{5}Q't!uS(f#g2US-s'k'wQ/s*]Q0R*jQ3U-vQ4f/tQ4r0TQ4s0UQ4x0^Q7r4`S7}4t4vS8R4y4{Q9r7sQ9v7yQ9{8OQ:Q8TS:{9w9xS;g:|;PS;s;h;iS;{;t;uS<P;|;}R<S<QQ#wbQ's!uS(e#g2US(g#m+WQ+Y%fQ+j%xQ+p&OU-r'k't'wQ.W(fU/r*]*`/wQ0S*jQ0V*lQ1O+kQ1u,aS3R-s-vQ3Z.`S4e/s/tQ4n0PS4q0R0^Q4u0WQ6W1vQ7P3US7q4`4bQ7u4fU7|4r4x4{Q8P4wQ8v6XS9q7r7sQ9u7yQ9}8RQ:O8SQ:c8wQ:y9rS:z9v9xQ;S:QQ;^:dS;f:{;PS;r;g;hS;z;s;uS<O;{;}Q<R<PQ<T<SQ=o=jQ={=tR=|=uV!wQ'`-e%^aOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_S#wz!j!r=i$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SR=o>R%^bOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_Q%fj!^%xy!i!u%{%|%}'V'e'f'g'k'u*j+n+o-Y-l-m-t0R0U1R2u2|3T4r4s4v7}9{S&Oz!jQ+k%yQ,a&dW1v,b,c,d,eU6X1w1x1yS8w6Y6ZQ:d8x!r=j$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SQ=t>QR=u>R%QeOPXYstuvw!Z!`!g!o#S#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&r&t&u&w&{'T'b'r(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_Y#bWZ#W#Z(T!b%jm#h#i#l$x%e%h(^(h(i(j*Y*^*b+Z+[+^,o-V.T.Z.[.]._/m/p2d3[3]4a6r7TQ,n&o!p=k$Z$n)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SR=n'XU']!e%i*ZR2s-`%SdOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+],p,s,x-i-q.P.V.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3l4z6T6e6f6i6|8t9T9_!r)_$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SQ,m&oQ0x+gQ3`.gQ7Y3dR9e7[!b$Tc#Y%q(S(Y(t(y)Z)[)`)g+x-x-}.S.U.s.v/b0p3O3V3k3{5X5c6{7Q7a9]:o<W!P<d)^)q-Z.|2k2n3p3y3z4P4X6u7b7k7l8k9X9g9m9n;W;`=v!f$Vc#Y%q(S(Y(t(y)W)X)Z)[)`)g+x-x-}.S.U.s.v/b0p3O3V3k3{5X5c6{7Q7a9]:o<W!T<f)^)q-Z.|2k2n3p3v3w3y3z4P4X6u7b7k7l8k9X9g9m9n;W;`=v!^$Zc#Y%q(S(Y(t(y)`)g+x-x-}.S.U.s.v/b0p3O3V3k3{5X5c6{7Q7a9]:o<WQ4_/kz>S)^)q-Z.|2k2n3p4P4X6u7b7k7l8k9X9g9m9n;W;`=vQ>X>ZR>Y>['QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SS$oh$pR4U/U'XgOPWXYZhstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n$p%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/U/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>ST$kf$qQ$ifS)j$l)nR)v$qT$jf$qT)l$l)n'XhOPWXYZhstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n$p%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/U/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>ST$oh$pQ$rhR)u$p%^jOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_!s>Q$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>S#glOPXZst!Z!`!o#S#d#o#{$n%m&k&n&o&r&t&u&w&{'T'b)O)s*i+]+g,p,s,x-i.g/V/n0]0l1r2S2T2V2X2[2_2a3d4T4z6T6e6f6i7[8t9T!U%Ri$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y#f(w#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^Q+T%aQ/c*Oo4O<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=h!U$yi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>YQ*c$zU*l$|*Z*oQ+U%bQ0W*m#f=q#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^n=r<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=hQ=w>TQ=x>UQ=y>VR=z>W!U%Ri$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y#f(w#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^o4O<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=hnoOXst!Z#d%m&r&t&u&w,s,x2[2_S*f${*YQ-R'OQ-S'QR4i/y%[%Si#v$b$c$d$x${%O%Q%^%_%c)y*R*T*V*Y*a*g*w*x+f+i,S,V.f/P/d/m/x/y/{0`0b0i0j0o1f1i1q3c4^4_4j4o5Q5[5_6S7W7v8Q8V8[8q9b9p9y:P:`:r;Q;[;d;k<l<m<o<p<q<r<u<v<w<x<y<z=S=T=U=V=X=Y=]=^=_=`=a=b=c=d=g=h>P>X>Y>]>^Q,U&]Q1h,WQ5s1gR8h5tV*n$|*Z*oU*n$|*Z*oT5z1o5{S0P*i/nQ4w0]T8S4z:]Q+j%xQ0V*lQ1O+kQ1u,aQ6W1vQ8v6XQ:c8wR;^:d!U%Oi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Yx*R$v)e*S*u+V/v0d0e4R4g5R5S5W7p8U:R:x=p=}>OS0`*t0a#f<o#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^n<p<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=h!d=S(u)c*[*e.j.m.q/_/k/|0v1e3h4[4h4l5r7]7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[`=T3}7c7f7j9h:t:w;yS=_.l3iT=`7e9k!U%Qi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y|*T$v)e*U*t+V/g/v0d0e4R4g4|5R5S5W7p8U:R:x=p=}>OS0b*u0c#f<q#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^n<r<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=h!h=U(u)c*[*e.k.l.q/_/k/|0v1e3f3h4[4h4l5r7]7^7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[d=V3}7d7e7j9h9i:t:u:w;yS=a.m3jT=b7f9lrnOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_Q&f!UR,p&ornOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_R&f!UQ,Y&^R1d,RsnOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_Q1p,_S6R1s1tU8p6P6Q6US:_8r8sS;Y:^:aQ;m;ZR;w;nQ&m!VR,i&iR6_1|R:f8yW&Q|&V&W,OR1Z+vQ&r!WR,s&sR,y&xT2],x2_R,}&yQ,|&yR2f,}Q'y!{R-y'ySsOtQ#dXT%ps#dQ#OTR'{#OQ#RUR'}#RQ){$uR/`){Q#UVR(Q#UQ#XWU(W#X(X.QQ(X#YR.Q(YQ-^'YR2r-^Q.u(yS3m.u3nR3n.vQ-e'`R2v-eY!rQ'`-e1o5{R'j!rQ/Q)eR4S/QU#_W%h*YU(_#_(`.RQ(`#`R.R(ZQ-a']R2t-at`OXst!V!Z#d%m&i&k&r&t&u&w,s,x2[2_S#hZ%eU#r`#h.[R.[(jQ(k#jQ.X(gW.a(k.X3X7RQ3X.YR7R3YQ)n$lR/W)nQ$phR)t$pQ$`cU)a$`-|<jQ-|<WR<j)qQ/q*]W4c/q4d7t9sU4d/r/s/tS7t4e4fR9s7u$e*Q$v(u)c)e*[*e*t*u+Q+R+V.l.m.o.p.q/_/g/i/k/v/|0d0e0v1e3f3g3h3}4R4[4g4h4l4|5O5R5S5W5r7]7^7_7`7e7f7h7i7j7p7w7z8U8X8Z9h9i9j9t9|:R:S:t:u:v:w:x:};R;e;j;v;y=p=}>O>Z>[Q/z*eU4k/z4m7xQ4m/|R7x4lS*o$|*ZR0Y*ox*S$v)e*t*u+V/v0d0e4R4g5R5S5W7p8U:R:x=p=}>O!d.j(u)c*[*e.l.m.q/_/k/|0v1e3h4[4h4l5r7]7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[U/h*S.j7ca7c3}7e7f7j9h:t:w;yQ0a*tQ3i.lU4}0a3i9kR9k7e|*U$v)e*t*u+V/g/v0d0e4R4g4|5R5S5W7p8U:R:x=p=}>O!h.k(u)c*[*e.l.m.q/_/k/|0v1e3f3h4[4h4l5r7]7^7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[U/j*U.k7de7d3}7e7f7j9h9i:t:u:w;yQ0c*uQ3j.mU5P0c3j9lR9l7fQ*z%UR0g*zQ5]0vR8Y5]Q+_%kR0u+_Q5v1jS8j5v:[R:[8kQ,[&_R1m,[Q5{1oR8m5{Q1{,fS6]1{8zR8z6_Q1U+rW5h1U5j8a:VQ5j1XQ8a5iR:V8bQ+w&QR1[+wQ2_,xR6m2_YrOXst#dQ&v!ZQ+a%mQ,r&rQ,t&tQ,u&uQ,w&wQ2Y,sS2],x2_R6l2[Q%opQ&z!_Q&}!aQ'P!bQ'R!cQ'q!uQ+`%lQ+l%zQ,Q&XQ,h&mQ-P&|W-p'k's't'wQ-w'oQ0X*nQ1P+mQ1c,PS2O,i,lQ2g-OQ2h-RQ2i-SQ2}-oW3P-r-s-v-xQ5a1QQ5m1_Q5q1eQ6V1uQ6a2QQ6k2ZU6z3O3R3UQ6}3SQ8]5bQ8e5oQ8g5rQ8l5zQ8u6WQ8{6`S9[6{7PQ9^7OQ:W8cQ:b8vQ:g8|Q:n9]Q;U:XQ;]:cQ;a:oQ;l;VR;o;^Q%zyQ'd!iQ'o!uU+m%{%|%}Q-W'VU-k'e'f'gS-o'k'uQ0Q*jS1Q+n+oQ2o-YS2{-l-mQ3S-tS4p0R0UQ5b1RQ6v2uQ6y2|Q7O3TU7{4r4s4vQ9z7}R;O9{S$wi>PR*{%VU%Ui%V>PR0f*yQ$viS(u#v+iS)c$b$cQ)e$dQ*[$xS*e${*YQ*t%OQ*u%QQ+Q%^Q+R%_Q+V%cQ.l<oQ.m<qQ.o<uQ.p<wQ.q<yQ/_)yQ/g*RQ/i*TQ/k*VQ/v*aS/|*g/mQ0d*wQ0e*xl0v+f,V.f1i1q3c6S7W8q9b:`:r;[;dQ1e,SQ3f=SQ3g=UQ3h=XS3}<l<mQ4R/PS4[/d4^Q4g/xQ4h/yQ4l/{Q4|0`Q5O0bQ5R0iQ5S0jQ5W0oQ5r1fQ7]=]Q7^=_Q7_=aQ7`=cQ7e<pQ7f<rQ7h<vQ7i<xQ7j<zQ7p4_Q7w4jQ7z4oQ8U5QQ8X5[Q8Z5_Q9h=YQ9i=TQ9j=VQ9t7vQ9|8QQ:R8VQ:S8[Q:t=^Q:u=`Q:v=bQ:w=dQ:x9pQ:}9yQ;R:PQ;e=gQ;j;QQ;v;kQ;y=hQ=p>PQ=}>XQ>O>YQ>Z>]R>[>^Q+O%]Q.n<sR7g<tnpOXst!Z#d%m&r&t&u&w,s,x2[2_Q!fPS#fZ#oQ&|!`W'h!o*i0]4zQ(P#SQ)Q#{Q)r$nS,l&k&nQ,q&oQ-O&{S-T'T/nQ-g'bQ.x)OQ/[)sQ0s+]Q0y+gQ2W,pQ2y-iQ3a.gQ4W/VQ5U0lQ6Q1rQ6c2SQ6d2TQ6h2VQ6j2XQ6o2aQ7Z3dQ7m4TQ8s6TQ9P6eQ9Q6fQ9S6iQ9f7[Q:a8tR:k9T#[cOPXZst!Z!`!o#d#o#{%m&k&n&o&r&t&u&w&{'T'b)O*i+]+g,p,s,x-i.g/n0]0l1r2S2T2V2X2[2_2a3d4z6T6e6f6i7[8t9TQ#YWQ#eYQ%quQ%svS%uw!gS(S#W(VQ(Y#ZQ(t#uQ(y#xQ)R$OQ)S$PQ)T$QQ)U$RQ)V$SQ)W$TQ)X$UQ)Y$VQ)Z$WQ)[$XQ)^$ZQ)`$_Q)b$aQ)g$eW)q$n)s/V4TQ+d%tQ+x&RS-Z'X2pQ-x'rS-}(T.PQ.S(]Q.U(dQ.s(xQ.v(zQ.z<UQ.|<XQ.}<YQ/O<]Q/b)}Q0p+XQ2k-UQ2n-XQ3O-qQ3V.VQ3k.tQ3p<^Q3q<_Q3r<`Q3s<aQ3t<bQ3u<cQ3v<dQ3w<eQ3x<fQ3y<gQ3z<hQ3{.{Q3|<kQ4P<nQ4Q<{Q4X<iQ5X0rQ5c1SQ6u=OQ6{3QQ7Q3WQ7a3lQ7b=PQ7k=RQ7l=ZQ8k5wQ9X6sQ9]6|Q9g=[Q9m=eQ9n=fQ:o9_Q;W:ZQ;`:mQ<W#SR=v>SR#[WR'Z!el!tQ!r!v!y!z'`'l'm'n-e-u1o5{5}S'V!e-]U*j$|*Z*oS-Y'W'_S0U*k*qQ0^*rQ2u-cQ4v0[R4{0_R({#xQ!fQT-d'`-e]!qQ!r'`-e1o5{Q#p]R'i<VR)f$dY!uQ'`-e1o5{Q'k!rS'u!v!yS'w!z5}S-t'l'mQ-v'nR3T-uT#kZ%eS#jZ%eS%km,oU(g#h#i#lS.Y(h(iQ.^(jQ0t+^Q3Y.ZU3Z.[.]._S7S3[3]R9`7Td#^W#W#Z%h(T(^*Y+Z.T/mr#gZm#h#i#l%e(h(i(j+^.Z.[.]._3[3]7TS*]$x*bQ/t*^Q2U,oQ2l-VQ4`/pQ6q2dQ7s4aQ9W6rT=m'X+[V#aW%h*YU#`W%h*YS(U#W(^U(Z#Z+Z/mS-['X+[T.O(T.TV'^!e%i*ZQ$lfR)x$qT)m$l)nR4V/UT*_$x*bT*h${*YQ0w+fQ1g,VQ3_.fQ5t1iQ6P1qQ7X3cQ8r6SQ9c7WQ:^8qQ:p9bQ;Z:`Q;c:rQ;n;[R;q;dnqOXst!Z#d%m&r&t&u&w,s,x2[2_Q&l!VR,h&itmOXst!U!V!Z#d%m&i&r&t&u&w,s,x2[2_R,o&oT%lm,oR1k,XR,g&gQ&U|S+}&V&WR1^,OR+s&PT&p!W&sT&q!W&sT2^,x2_",
        nodeNames: "\u26a0 ArithOp ArithOp ?. JSXStartTag LineComment BlockComment Script Hashbang ExportDeclaration export Star as VariableName String Escape from ; default FunctionDeclaration async function VariableDefinition > < TypeParamList in out const TypeDefinition extends ThisType this LiteralType ArithOp Number BooleanLiteral TemplateType InterpolationEnd Interpolation InterpolationStart NullType null VoidType void TypeofType typeof MemberExpression . PropertyName [ TemplateString Escape Interpolation super RegExp ] ArrayExpression Spread , } { ObjectExpression Property async get set PropertyDefinition Block : NewTarget new NewExpression ) ( ArgList UnaryExpression delete LogicOp BitOp YieldExpression yield AwaitExpression await ParenthesizedExpression ClassExpression class ClassBody MethodDeclaration Decorator @ MemberExpression PrivatePropertyName CallExpression TypeArgList CompareOp < declare Privacy static abstract override PrivatePropertyDefinition PropertyDeclaration readonly accessor Optional TypeAnnotation Equals StaticBlock FunctionExpression ArrowFunction ParamList ParamList ArrayPattern ObjectPattern PatternProperty Privacy readonly Arrow MemberExpression BinaryExpression ArithOp ArithOp ArithOp ArithOp BitOp CompareOp instanceof satisfies CompareOp BitOp BitOp BitOp LogicOp LogicOp ConditionalExpression LogicOp LogicOp AssignmentExpression UpdateOp PostfixExpression CallExpression InstantiationExpression TaggedTemplateExpression DynamicImport import ImportMeta JSXElement JSXSelfCloseEndTag JSXSelfClosingTag JSXIdentifier JSXBuiltin JSXIdentifier JSXNamespacedName JSXMemberExpression JSXSpreadAttribute JSXAttribute JSXAttributeValue JSXEscape JSXEndTag JSXOpenTag JSXFragmentTag JSXText JSXEscape JSXStartCloseTag JSXCloseTag PrefixCast < ArrowFunction TypeParamList SequenceExpression InstantiationExpression KeyofType keyof UniqueType unique ImportType InferredType infer TypeName ParenthesizedType FunctionSignature ParamList NewSignature IndexedType TupleType Label ArrayType ReadonlyType ObjectType MethodType PropertyType IndexSignature PropertyDefinition CallSignature TypePredicate asserts is NewSignature new UnionType LogicOp IntersectionType LogicOp ConditionalType ParameterizedType ClassDeclaration abstract implements type VariableDeclaration let var using TypeAliasDeclaration InterfaceDeclaration interface EnumDeclaration enum EnumBody NamespaceDeclaration namespace module AmbientDeclaration declare GlobalDeclaration global ClassDeclaration ClassBody AmbientFunctionDeclaration ExportGroup VariableName VariableName ImportDeclaration defer ImportGroup ForStatement for ForSpec ForInSpec ForOfSpec of WhileStatement while WithStatement with DoStatement do IfStatement if else SwitchStatement switch SwitchBody CaseLabel case DefaultLabel TryStatement try CatchClause catch FinallyClause finally ReturnStatement return ThrowStatement throw BreakStatement break ContinueStatement continue DebuggerStatement debugger LabeledStatement ExpressionStatement SingleExpression SingleClassItem",
        maxTerm: 380,
        context: mt,
        nodeProps: [
          ["isolate", -8, 5, 6, 14, 37, 39, 51, 53, 55, ""],
          ["group", -26, 9, 17, 19, 68, 207, 211, 215, 216, 218, 221, 224, 234, 237, 243, 245, 247, 249, 252, 258, 264, 266, 268, 270, 272, 274, 275, "Statement", -34, 13, 14, 32, 35, 36, 42, 51, 54, 55, 57, 62, 70, 72, 76, 80, 82, 84, 85, 110, 111, 120, 121, 136, 139, 141, 142, 143, 144, 145, 147, 148, 167, 169, 171, "Expression", -23, 31, 33, 37, 41, 43, 45, 173, 175, 177, 178, 180, 181, 182, 184, 185, 186, 188, 189, 190, 201, 203, 205, 206, "Type", -3, 88, 103, 109, "ClassItem"],
          ["openedBy", 23, "<", 38, "InterpolationStart", 56, "[", 60, "{", 73, "(", 160, "JSXStartCloseTag"],
          ["closedBy", -2, 24, 168, ">", 40, "InterpolationEnd", 50, "]", 61, "}", 74, ")", 165, "JSXEndTag"]
        ],
        propSources: [Pt],
        skippedNodes: [0, 5, 6, 278],
        repeatNodeCount: 37,
        tokenData: "$Fq07[R!bOX%ZXY+gYZ-yZ[+g[]%Z]^.c^p%Zpq+gqr/mrs3cst:_tuEruvJSvwLkwx! Yxy!'iyz!(sz{!)}{|!,q|}!.O}!O!,q!O!P!/Y!P!Q!9j!Q!R#:O!R![#<_![!]#I_!]!^#Jk!^!_#Ku!_!`$![!`!a$$v!a!b$*T!b!c$,r!c!}Er!}#O$-|#O#P$/W#P#Q$4o#Q#R$5y#R#SEr#S#T$7W#T#o$8b#o#p$<r#p#q$=h#q#r$>x#r#s$@U#s$f%Z$f$g+g$g#BYEr#BY#BZ$A`#BZ$ISEr$IS$I_$A`$I_$I|Er$I|$I}$Dk$I}$JO$Dk$JO$JTEr$JT$JU$A`$JU$KVEr$KV$KW$A`$KW&FUEr&FU&FV$A`&FV;'SEr;'S;=`I|<%l?HTEr?HT?HU$A`?HUOEr(n%d_$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z&j&hT$i&jO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c&j&zP;=`<%l&c'|'U]$i&j(Z!bOY&}YZ&cZw&}wx&cx!^&}!^!_'}!_#O&}#O#P&c#P#o&}#o#p'}#p;'S&};'S;=`(l<%lO&}!b(SU(Z!bOY'}Zw'}x#O'}#P;'S'};'S;=`(f<%lO'}!b(iP;=`<%l'}'|(oP;=`<%l&}'[(y]$i&j(WpOY(rYZ&cZr(rrs&cs!^(r!^!_)r!_#O(r#O#P&c#P#o(r#o#p)r#p;'S(r;'S;=`*a<%lO(rp)wU(WpOY)rZr)rs#O)r#P;'S)r;'S;=`*Z<%lO)rp*^P;=`<%l)r'[*dP;=`<%l(r#S*nX(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g#S+^P;=`<%l*g(n+dP;=`<%l%Z07[+rq$i&j(Wp(Z!b'|0/lOX%ZXY+gYZ&cZ[+g[p%Zpq+gqr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p$f%Z$f$g+g$g#BY%Z#BY#BZ+g#BZ$IS%Z$IS$I_+g$I_$JT%Z$JT$JU+g$JU$KV%Z$KV$KW+g$KW&FU%Z&FU&FV+g&FV;'S%Z;'S;=`+a<%l?HT%Z?HT?HU+g?HUO%Z07[.ST(X#S$i&j'}0/lO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c07[.n_$i&j(Wp(Z!b'}0/lOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z)3p/x`$i&j!p),Q(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`0z!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW1V`#v(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`2X!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW2d_#v(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'At3l_(V':f$i&j(Z!bOY4kYZ5qZr4krs7nsw4kwx5qx!^4k!^!_8p!_#O4k#O#P5q#P#o4k#o#p8p#p;'S4k;'S;=`:X<%lO4k(^4r_$i&j(Z!bOY4kYZ5qZr4krs7nsw4kwx5qx!^4k!^!_8p!_#O4k#O#P5q#P#o4k#o#p8p#p;'S4k;'S;=`:X<%lO4k&z5vX$i&jOr5qrs6cs!^5q!^!_6y!_#o5q#o#p6y#p;'S5q;'S;=`7h<%lO5q&z6jT$d`$i&jO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c`6|TOr6yrs7]s;'S6y;'S;=`7b<%lO6y`7bO$d``7eP;=`<%l6y&z7kP;=`<%l5q(^7w]$d`$i&j(Z!bOY&}YZ&cZw&}wx&cx!^&}!^!_'}!_#O&}#O#P&c#P#o&}#o#p'}#p;'S&};'S;=`(l<%lO&}!r8uZ(Z!bOY8pYZ6yZr8prs9hsw8pwx6yx#O8p#O#P6y#P;'S8p;'S;=`:R<%lO8p!r9oU$d`(Z!bOY'}Zw'}x#O'}#P;'S'};'S;=`(f<%lO'}!r:UP;=`<%l8p(^:[P;=`<%l4k%9[:hh$i&j(Wp(Z!bOY%ZYZ&cZq%Zqr<Srs&}st%ZtuCruw%Zwx(rx!^%Z!^!_*g!_!c%Z!c!}Cr!}#O%Z#O#P&c#P#R%Z#R#SCr#S#T%Z#T#oCr#o#p*g#p$g%Z$g;'SCr;'S;=`El<%lOCr(r<__WS$i&j(Wp(Z!bOY<SYZ&cZr<Srs=^sw<Swx@nx!^<S!^!_Bm!_#O<S#O#P>`#P#o<S#o#pBm#p;'S<S;'S;=`Cl<%lO<S(Q=g]WS$i&j(Z!bOY=^YZ&cZw=^wx>`x!^=^!^!_?q!_#O=^#O#P>`#P#o=^#o#p?q#p;'S=^;'S;=`@h<%lO=^&n>gXWS$i&jOY>`YZ&cZ!^>`!^!_?S!_#o>`#o#p?S#p;'S>`;'S;=`?k<%lO>`S?XSWSOY?SZ;'S?S;'S;=`?e<%lO?SS?hP;=`<%l?S&n?nP;=`<%l>`!f?xWWS(Z!bOY?qZw?qwx?Sx#O?q#O#P?S#P;'S?q;'S;=`@b<%lO?q!f@eP;=`<%l?q(Q@kP;=`<%l=^'`@w]WS$i&j(WpOY@nYZ&cZr@nrs>`s!^@n!^!_Ap!_#O@n#O#P>`#P#o@n#o#pAp#p;'S@n;'S;=`Bg<%lO@ntAwWWS(WpOYApZrAprs?Ss#OAp#O#P?S#P;'SAp;'S;=`Ba<%lOAptBdP;=`<%lAp'`BjP;=`<%l@n#WBvYWS(Wp(Z!bOYBmZrBmrs?qswBmwxApx#OBm#O#P?S#P;'SBm;'S;=`Cf<%lOBm#WCiP;=`<%lBm(rCoP;=`<%l<S%9[C}i$i&j(o%1l(Wp(Z!bOY%ZYZ&cZr%Zrs&}st%ZtuCruw%Zwx(rx!Q%Z!Q![Cr![!^%Z!^!_*g!_!c%Z!c!}Cr!}#O%Z#O#P&c#P#R%Z#R#SCr#S#T%Z#T#oCr#o#p*g#p$g%Z$g;'SCr;'S;=`El<%lOCr%9[EoP;=`<%lCr07[FRk$i&j(Wp(Z!b$]#t(T,2j(e$I[OY%ZYZ&cZr%Zrs&}st%ZtuEruw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Er![!^%Z!^!_*g!_!c%Z!c!}Er!}#O%Z#O#P&c#P#R%Z#R#SEr#S#T%Z#T#oEr#o#p*g#p$g%Z$g;'SEr;'S;=`I|<%lOEr+dHRk$i&j(Wp(Z!b$]#tOY%ZYZ&cZr%Zrs&}st%ZtuGvuw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Gv![!^%Z!^!_*g!_!c%Z!c!}Gv!}#O%Z#O#P&c#P#R%Z#R#SGv#S#T%Z#T#oGv#o#p*g#p$g%Z$g;'SGv;'S;=`Iv<%lOGv+dIyP;=`<%lGv07[JPP;=`<%lEr(KWJ_`$i&j(Wp(Z!b#p(ChOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KWKl_$i&j$Q(Ch(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z,#xLva(z+JY$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sv%ZvwM{wx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KWNW`$i&j#z(Ch(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'At! c_(Y';W$i&j(WpOY!!bYZ!#hZr!!brs!#hsw!!bwx!$xx!^!!b!^!_!%z!_#O!!b#O#P!#h#P#o!!b#o#p!%z#p;'S!!b;'S;=`!'c<%lO!!b'l!!i_$i&j(WpOY!!bYZ!#hZr!!brs!#hsw!!bwx!$xx!^!!b!^!_!%z!_#O!!b#O#P!#h#P#o!!b#o#p!%z#p;'S!!b;'S;=`!'c<%lO!!b&z!#mX$i&jOw!#hwx6cx!^!#h!^!_!$Y!_#o!#h#o#p!$Y#p;'S!#h;'S;=`!$r<%lO!#h`!$]TOw!$Ywx7]x;'S!$Y;'S;=`!$l<%lO!$Y`!$oP;=`<%l!$Y&z!$uP;=`<%l!#h'l!%R]$d`$i&j(WpOY(rYZ&cZr(rrs&cs!^(r!^!_)r!_#O(r#O#P&c#P#o(r#o#p)r#p;'S(r;'S;=`*a<%lO(r!Q!&PZ(WpOY!%zYZ!$YZr!%zrs!$Ysw!%zwx!&rx#O!%z#O#P!$Y#P;'S!%z;'S;=`!']<%lO!%z!Q!&yU$d`(WpOY)rZr)rs#O)r#P;'S)r;'S;=`*Z<%lO)r!Q!'`P;=`<%l!%z'l!'fP;=`<%l!!b/5|!'t_!l/.^$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z#&U!)O_!k!Lf$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z-!n!*[b$i&j(Wp(Z!b(U%&f#q(ChOY%ZYZ&cZr%Zrs&}sw%Zwx(rxz%Zz{!+d{!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW!+o`$i&j(Wp(Z!b#n(ChOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z+;x!,|`$i&j(Wp(Z!br+4YOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z,$U!.Z_!]+Jf$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[!/ec$i&j(Wp(Z!b!Q.2^OY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!0p!P!Q%Z!Q![!3Y![!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z#%|!0ya$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!2O!P!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z#%|!2Z_![!L^$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!3eg$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![!3Y![!^%Z!^!_*g!_!g%Z!g!h!4|!h#O%Z#O#P&c#P#R%Z#R#S!3Y#S#X%Z#X#Y!4|#Y#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!5Vg$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx{%Z{|!6n|}%Z}!O!6n!O!Q%Z!Q![!8S![!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S!8S#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!6wc$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![!8S![!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S!8S#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!8_c$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![!8S![!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S!8S#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[!9uf$i&j(Wp(Z!b#o(ChOY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcxz!;Zz{#-}{!P!;Z!P!Q#/d!Q!^!;Z!^!_#(i!_!`#7S!`!a#8i!a!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z?O!;fb$i&j(Wp(Z!b!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z>^!<w`$i&j(Z!b!X7`OY!<nYZ&cZw!<nwx!=yx!P!<n!P!Q!Eq!Q!^!<n!^!_!Gr!_!}!<n!}#O!KS#O#P!Dy#P#o!<n#o#p!Gr#p;'S!<n;'S;=`!L]<%lO!<n<z!>Q^$i&j!X7`OY!=yYZ&cZ!P!=y!P!Q!>|!Q!^!=y!^!_!@c!_!}!=y!}#O!CW#O#P!Dy#P#o!=y#o#p!@c#p;'S!=y;'S;=`!Ek<%lO!=y<z!?Td$i&j!X7`O!^&c!_#W&c#W#X!>|#X#Z&c#Z#[!>|#[#]&c#]#^!>|#^#a&c#a#b!>|#b#g&c#g#h!>|#h#i&c#i#j!>|#j#k!>|#k#m&c#m#n!>|#n#o&c#p;'S&c;'S;=`&w<%lO&c7`!@hX!X7`OY!@cZ!P!@c!P!Q!AT!Q!}!@c!}#O!Ar#O#P!Bq#P;'S!@c;'S;=`!CQ<%lO!@c7`!AYW!X7`#W#X!AT#Z#[!AT#]#^!AT#a#b!AT#g#h!AT#i#j!AT#j#k!AT#m#n!AT7`!AuVOY!ArZ#O!Ar#O#P!B[#P#Q!@c#Q;'S!Ar;'S;=`!Bk<%lO!Ar7`!B_SOY!ArZ;'S!Ar;'S;=`!Bk<%lO!Ar7`!BnP;=`<%l!Ar7`!BtSOY!@cZ;'S!@c;'S;=`!CQ<%lO!@c7`!CTP;=`<%l!@c<z!C][$i&jOY!CWYZ&cZ!^!CW!^!_!Ar!_#O!CW#O#P!DR#P#Q!=y#Q#o!CW#o#p!Ar#p;'S!CW;'S;=`!Ds<%lO!CW<z!DWX$i&jOY!CWYZ&cZ!^!CW!^!_!Ar!_#o!CW#o#p!Ar#p;'S!CW;'S;=`!Ds<%lO!CW<z!DvP;=`<%l!CW<z!EOX$i&jOY!=yYZ&cZ!^!=y!^!_!@c!_#o!=y#o#p!@c#p;'S!=y;'S;=`!Ek<%lO!=y<z!EnP;=`<%l!=y>^!Ezl$i&j(Z!b!X7`OY&}YZ&cZw&}wx&cx!^&}!^!_'}!_#O&}#O#P&c#P#W&}#W#X!Eq#X#Z&}#Z#[!Eq#[#]&}#]#^!Eq#^#a&}#a#b!Eq#b#g&}#g#h!Eq#h#i&}#i#j!Eq#j#k!Eq#k#m&}#m#n!Eq#n#o&}#o#p'}#p;'S&};'S;=`(l<%lO&}8r!GyZ(Z!b!X7`OY!GrZw!Grwx!@cx!P!Gr!P!Q!Hl!Q!}!Gr!}#O!JU#O#P!Bq#P;'S!Gr;'S;=`!J|<%lO!Gr8r!Hse(Z!b!X7`OY'}Zw'}x#O'}#P#W'}#W#X!Hl#X#Z'}#Z#[!Hl#[#]'}#]#^!Hl#^#a'}#a#b!Hl#b#g'}#g#h!Hl#h#i'}#i#j!Hl#j#k!Hl#k#m'}#m#n!Hl#n;'S'};'S;=`(f<%lO'}8r!JZX(Z!bOY!JUZw!JUwx!Arx#O!JU#O#P!B[#P#Q!Gr#Q;'S!JU;'S;=`!Jv<%lO!JU8r!JyP;=`<%l!JU8r!KPP;=`<%l!Gr>^!KZ^$i&j(Z!bOY!KSYZ&cZw!KSwx!CWx!^!KS!^!_!JU!_#O!KS#O#P!DR#P#Q!<n#Q#o!KS#o#p!JU#p;'S!KS;'S;=`!LV<%lO!KS>^!LYP;=`<%l!KS>^!L`P;=`<%l!<n=l!Ll`$i&j(Wp!X7`OY!LcYZ&cZr!Lcrs!=ys!P!Lc!P!Q!Mn!Q!^!Lc!^!_# o!_!}!Lc!}#O#%P#O#P!Dy#P#o!Lc#o#p# o#p;'S!Lc;'S;=`#&Y<%lO!Lc=l!Mwl$i&j(Wp!X7`OY(rYZ&cZr(rrs&cs!^(r!^!_)r!_#O(r#O#P&c#P#W(r#W#X!Mn#X#Z(r#Z#[!Mn#[#](r#]#^!Mn#^#a(r#a#b!Mn#b#g(r#g#h!Mn#h#i(r#i#j!Mn#j#k!Mn#k#m(r#m#n!Mn#n#o(r#o#p)r#p;'S(r;'S;=`*a<%lO(r8Q# vZ(Wp!X7`OY# oZr# ors!@cs!P# o!P!Q#!i!Q!}# o!}#O#$R#O#P!Bq#P;'S# o;'S;=`#$y<%lO# o8Q#!pe(Wp!X7`OY)rZr)rs#O)r#P#W)r#W#X#!i#X#Z)r#Z#[#!i#[#])r#]#^#!i#^#a)r#a#b#!i#b#g)r#g#h#!i#h#i)r#i#j#!i#j#k#!i#k#m)r#m#n#!i#n;'S)r;'S;=`*Z<%lO)r8Q#$WX(WpOY#$RZr#$Rrs!Ars#O#$R#O#P!B[#P#Q# o#Q;'S#$R;'S;=`#$s<%lO#$R8Q#$vP;=`<%l#$R8Q#$|P;=`<%l# o=l#%W^$i&j(WpOY#%PYZ&cZr#%Prs!CWs!^#%P!^!_#$R!_#O#%P#O#P!DR#P#Q!Lc#Q#o#%P#o#p#$R#p;'S#%P;'S;=`#&S<%lO#%P=l#&VP;=`<%l#%P=l#&]P;=`<%l!Lc?O#&kn$i&j(Wp(Z!b!X7`OY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#W%Z#W#X#&`#X#Z%Z#Z#[#&`#[#]%Z#]#^#&`#^#a%Z#a#b#&`#b#g%Z#g#h#&`#h#i%Z#i#j#&`#j#k#&`#k#m%Z#m#n#&`#n#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z9d#(r](Wp(Z!b!X7`OY#(iZr#(irs!Grsw#(iwx# ox!P#(i!P!Q#)k!Q!}#(i!}#O#+`#O#P!Bq#P;'S#(i;'S;=`#,`<%lO#(i9d#)th(Wp(Z!b!X7`OY*gZr*grs'}sw*gwx)rx#O*g#P#W*g#W#X#)k#X#Z*g#Z#[#)k#[#]*g#]#^#)k#^#a*g#a#b#)k#b#g*g#g#h#)k#h#i*g#i#j#)k#j#k#)k#k#m*g#m#n#)k#n;'S*g;'S;=`+Z<%lO*g9d#+gZ(Wp(Z!bOY#+`Zr#+`rs!JUsw#+`wx#$Rx#O#+`#O#P!B[#P#Q#(i#Q;'S#+`;'S;=`#,Y<%lO#+`9d#,]P;=`<%l#+`9d#,cP;=`<%l#(i?O#,o`$i&j(Wp(Z!bOY#,fYZ&cZr#,frs!KSsw#,fwx#%Px!^#,f!^!_#+`!_#O#,f#O#P!DR#P#Q!;Z#Q#o#,f#o#p#+`#p;'S#,f;'S;=`#-q<%lO#,f?O#-tP;=`<%l#,f?O#-zP;=`<%l!;Z07[#.[b$i&j(Wp(Z!b(O0/l!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z07[#/o_$i&j(Wp(Z!bT0/lOY#/dYZ&cZr#/drs#0nsw#/dwx#4Ox!^#/d!^!_#5}!_#O#/d#O#P#1p#P#o#/d#o#p#5}#p;'S#/d;'S;=`#6|<%lO#/d06j#0w]$i&j(Z!bT0/lOY#0nYZ&cZw#0nwx#1px!^#0n!^!_#3R!_#O#0n#O#P#1p#P#o#0n#o#p#3R#p;'S#0n;'S;=`#3x<%lO#0n05W#1wX$i&jT0/lOY#1pYZ&cZ!^#1p!^!_#2d!_#o#1p#o#p#2d#p;'S#1p;'S;=`#2{<%lO#1p0/l#2iST0/lOY#2dZ;'S#2d;'S;=`#2u<%lO#2d0/l#2xP;=`<%l#2d05W#3OP;=`<%l#1p01O#3YW(Z!bT0/lOY#3RZw#3Rwx#2dx#O#3R#O#P#2d#P;'S#3R;'S;=`#3r<%lO#3R01O#3uP;=`<%l#3R06j#3{P;=`<%l#0n05x#4X]$i&j(WpT0/lOY#4OYZ&cZr#4Ors#1ps!^#4O!^!_#5Q!_#O#4O#O#P#1p#P#o#4O#o#p#5Q#p;'S#4O;'S;=`#5w<%lO#4O00^#5XW(WpT0/lOY#5QZr#5Qrs#2ds#O#5Q#O#P#2d#P;'S#5Q;'S;=`#5q<%lO#5Q00^#5tP;=`<%l#5Q05x#5zP;=`<%l#4O01p#6WY(Wp(Z!bT0/lOY#5}Zr#5}rs#3Rsw#5}wx#5Qx#O#5}#O#P#2d#P;'S#5};'S;=`#6v<%lO#5}01p#6yP;=`<%l#5}07[#7PP;=`<%l#/d)3h#7ab$i&j$Q(Ch(Wp(Z!b!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;ZAt#8vb$Z#t$i&j(Wp(Z!b!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z'Ad#:Zp$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!3Y!P!Q%Z!Q![#<_![!^%Z!^!_*g!_!g%Z!g!h!4|!h#O%Z#O#P&c#P#R%Z#R#S#<_#S#U%Z#U#V#?i#V#X%Z#X#Y!4|#Y#b%Z#b#c#>_#c#d#Bq#d#l%Z#l#m#Es#m#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#<jk$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!3Y!P!Q%Z!Q![#<_![!^%Z!^!_*g!_!g%Z!g!h!4|!h#O%Z#O#P&c#P#R%Z#R#S#<_#S#X%Z#X#Y!4|#Y#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#>j_$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#?rd$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!R#AQ!R!S#AQ!S!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#AQ#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#A]f$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!R#AQ!R!S#AQ!S!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#AQ#S#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#Bzc$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!Y#DV!Y!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#DV#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#Dbe$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!Y#DV!Y!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#DV#S#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#E|g$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![#Ge![!^%Z!^!_*g!_!c%Z!c!i#Ge!i#O%Z#O#P&c#P#R%Z#R#S#Ge#S#T%Z#T#Z#Ge#Z#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#Gpi$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![#Ge![!^%Z!^!_*g!_!c%Z!c!i#Ge!i#O%Z#O#P&c#P#R%Z#R#S#Ge#S#T%Z#T#Z#Ge#Z#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z*)x#Il_!g$b$i&j$O)Lv(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z)[#Jv_al$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z04f#LS^h#)`#R-<U(Wp(Z!b$n7`OY*gZr*grs'}sw*gwx)rx!P*g!P!Q#MO!Q!^*g!^!_#Mt!_!`$ f!`#O*g#P;'S*g;'S;=`+Z<%lO*g(n#MXX$k&j(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g(El#M}Z#r(Ch(Wp(Z!bOY*gZr*grs'}sw*gwx)rx!_*g!_!`#Np!`#O*g#P;'S*g;'S;=`+Z<%lO*g(El#NyX$Q(Ch(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g(El$ oX#s(Ch(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g*)x$!ga#`*!Y$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`0z!`!a$#l!a#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(K[$#w_#k(Cl$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z*)x$%Vag!*r#s(Ch$f#|$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`$&[!`!a$'f!a#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$&g_#s(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$'qa#r(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`!a$(v!a#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$)R`#r(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(Kd$*`a(r(Ct$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!a%Z!a!b$+e!b#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$+p`$i&j#{(Ch(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z%#`$,}_!|$Ip$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z04f$.X_!S0,v$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(n$/]Z$i&jO!^$0O!^!_$0f!_#i$0O#i#j$0k#j#l$0O#l#m$2^#m#o$0O#o#p$0f#p;'S$0O;'S;=`$4i<%lO$0O(n$0VT_#S$i&jO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c#S$0kO_#S(n$0p[$i&jO!Q&c!Q![$1f![!^&c!_!c&c!c!i$1f!i#T&c#T#Z$1f#Z#o&c#o#p$3|#p;'S&c;'S;=`&w<%lO&c(n$1kZ$i&jO!Q&c!Q![$2^![!^&c!_!c&c!c!i$2^!i#T&c#T#Z$2^#Z#o&c#p;'S&c;'S;=`&w<%lO&c(n$2cZ$i&jO!Q&c!Q![$3U![!^&c!_!c&c!c!i$3U!i#T&c#T#Z$3U#Z#o&c#p;'S&c;'S;=`&w<%lO&c(n$3ZZ$i&jO!Q&c!Q![$0O![!^&c!_!c&c!c!i$0O!i#T&c#T#Z$0O#Z#o&c#p;'S&c;'S;=`&w<%lO&c#S$4PR!Q![$4Y!c!i$4Y#T#Z$4Y#S$4]S!Q![$4Y!c!i$4Y#T#Z$4Y#q#r$0f(n$4lP;=`<%l$0O#1[$4z_!Y#)l$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$6U`#x(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z+;p$7c_$i&j(Wp(Z!b(a+4QOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[$8qk$i&j(Wp(Z!b(T,2j$_#t(e$I[OY%ZYZ&cZr%Zrs&}st%Ztu$8buw%Zwx(rx}%Z}!O$:f!O!Q%Z!Q![$8b![!^%Z!^!_*g!_!c%Z!c!}$8b!}#O%Z#O#P&c#P#R%Z#R#S$8b#S#T%Z#T#o$8b#o#p*g#p$g%Z$g;'S$8b;'S;=`$<l<%lO$8b+d$:qk$i&j(Wp(Z!b$_#tOY%ZYZ&cZr%Zrs&}st%Ztu$:fuw%Zwx(rx}%Z}!O$:f!O!Q%Z!Q![$:f![!^%Z!^!_*g!_!c%Z!c!}$:f!}#O%Z#O#P&c#P#R%Z#R#S$:f#S#T%Z#T#o$:f#o#p*g#p$g%Z$g;'S$:f;'S;=`$<f<%lO$:f+d$<iP;=`<%l$:f07[$<oP;=`<%l$8b#Jf$<{X!_#Hb(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g,#x$=sa(y+JY$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p#q$+e#q;'S%Z;'S;=`+a<%lO%Z)>v$?V_!^(CdvBr$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z?O$@a_!q7`$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[$Aq|$i&j(Wp(Z!b'|0/l$]#t(T,2j(e$I[OX%ZXY+gYZ&cZ[+g[p%Zpq+gqr%Zrs&}st%ZtuEruw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Er![!^%Z!^!_*g!_!c%Z!c!}Er!}#O%Z#O#P&c#P#R%Z#R#SEr#S#T%Z#T#oEr#o#p*g#p$f%Z$f$g+g$g#BYEr#BY#BZ$A`#BZ$ISEr$IS$I_$A`$I_$JTEr$JT$JU$A`$JU$KVEr$KV$KW$A`$KW&FUEr&FU&FV$A`&FV;'SEr;'S;=`I|<%l?HTEr?HT?HU$A`?HUOEr07[$D|k$i&j(Wp(Z!b'}0/l$]#t(T,2j(e$I[OY%ZYZ&cZr%Zrs&}st%ZtuEruw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Er![!^%Z!^!_*g!_!c%Z!c!}Er!}#O%Z#O#P&c#P#R%Z#R#SEr#S#T%Z#T#oEr#o#p*g#p$g%Z$g;'SEr;'S;=`I|<%lOEr",
        tokenizers: [Ut, Gt, xt, Zt, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, et, new It("$S~RRtu[#O#Pg#S#T#|~_P#o#pb~gOx~~jVO#i!P#i#j!U#j#l!P#l#m!q#m;'S!P;'S;=`#v<%lO!P~!UO!U~~!XS!Q![!e!c!i!e#T#Z!e#o#p#Z~!hR!Q![!q!c!i!q#T#Z!q~!tR!Q![!}!c!i!}#T#Z!}~#QR!Q![!P!c!i!P#T#Z!P~#^R!Q![#g!c!i#g#T#Z#g~#jS!Q![#g!c!i#g#T#Z#g#q#r!P~#yP;=`<%l!P~$RO(c~~", 141, 340), new It("j~RQYZXz{^~^O(Q~~aP!P!Qd~iO(R~~", 25, 323)],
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
          get: tt => ut[tt] || -1
        }, {
          term: 343,
          get: tt => gt[tt] || -1
        }, {
          term: 95,
          get: tt => Xt[tt] || -1
        }],
        tokenPrec: 15201
      });
    var Ft = bt(53746),
      yt = bt(53731),
      Lt = bt(53733),
      kt = bt(53725);
    const ft = [(0, kt.u)("function ${name}(${params}) {\n\t${}\n}", {
        label: "function",
        detail: "definition",
        type: "keyword"
      }), (0, kt.u)("for (let ${index} = 0; ${index} < ${bound}; ${index}++) {\n\t${}\n}", {
        label: "for",
        detail: "loop",
        type: "keyword"
      }), (0, kt.u)("for (let ${name} of ${collection}) {\n\t${}\n}", {
        label: "for",
        detail: "of loop",
        type: "keyword"
      }), (0, kt.u)("do {\n\t${}\n} while (${})", {
        label: "do",
        detail: "loop",
        type: "keyword"
      }), (0, kt.u)("while (${}) {\n\t${}\n}", {
        label: "while",
        detail: "loop",
        type: "keyword"
      }), (0, kt.u)("try {\n\t${}\n} catch (${error}) {\n\t${}\n}", {
        label: "try",
        detail: "/ catch block",
        type: "keyword"
      }), (0, kt.u)("if (${}) {\n\t${}\n}", {
        label: "if",
        detail: "block",
        type: "keyword"
      }), (0, kt.u)("if (${}) {\n\t${}\n} else {\n\t${}\n}", {
        label: "if",
        detail: "/ else block",
        type: "keyword"
      }), (0, kt.u)("class ${name} {\n\tconstructor(${params}) {\n\t\t${}\n\t}\n}", {
        label: "class",
        detail: "definition",
        type: "keyword"
      }), (0, kt.u)('import {${names}} from "${module}"\n${}', {
        label: "import",
        detail: "named",
        type: "keyword"
      }), (0, kt.u)('import ${name} from "${module}"\n${}', {
        label: "import",
        detail: "default",
        type: "keyword"
      })],
      wt = ft.concat([(0, kt.u)("interface ${name} {\n\t${}\n}", {
        label: "interface",
        detail: "definition",
        type: "keyword"
      }), (0, kt.u)("type ${name} = ${type}", {
        label: "type",
        detail: "definition",
        type: "keyword"
      }), (0, kt.u)("enum ${name} {\n\t${}\n}", {
        label: "enum",
        detail: "definition",
        type: "keyword"
      })]),
      At = new dt.r,
      tj = new Set(["Script", "Block", "FunctionExpression", "FunctionDeclaration", "ArrowFunction", "MethodDeclaration", "ForStatement"]);

    function jj(tt) {
      return (jt, bt) => {
        let dt = jt.node.getChild("VariableDefinition");
        return dt && bt(dt, tt), !0
      }
    }
    const bj = ["FunctionDeclaration"],
      dj = {
        FunctionDeclaration: jj("function"),
        ClassDeclaration: jj("class"),
        ClassExpression: () => !0,
        EnumDeclaration: jj("constant"),
        TypeAliasDeclaration: jj("type"),
        NamespaceDeclaration: jj("namespace"),
        VariableDefinition(tt, jt) {
          tt.matchContext(bj) || jt(tt, "variable")
        },
        TypeDefinition(tt, jt) {
          jt(tt, "type")
        },
        __proto__: null
      };

    function qj(tt, jt) {
      let bt = At.get(jt);
      if (bt) return bt;
      let qt = [],
        Kt = !0;

      function Wt(jt, bt) {
        let dt = tt.sliceString(jt.from, jt.to);
        qt.push({
          label: dt,
          type: bt
        })
      }
      return jt.cursor(dt.h.IncludeAnonymous).iterate((jt => {
        if (Kt) Kt = !1;
        else if (jt.name) {
          let tt = dj[jt.name];
          if (tt && tt(jt, Wt) || tj.has(jt.name)) return !1
        } else if (jt.to - jt.from > 8192) {
          for (let bt of qj(tt, jt.node)) qt.push(bt);
          return !1
        }
      })), At.set(jt, qt), qt
    }
    const Kj = /^[\w$\xa1-\uffff][\w$\d\xa1-\uffff]*$/,
      Wj = ["TemplateString", "String", "RegExp", "LineComment", "BlockComment", "VariableDefinition", "TypeDefinition", "Label", "PropertyDefinition", "PropertyName", "PrivatePropertyDefinition", "PrivatePropertyName", "JSXText", "JSXAttributeValue", "JSXOpenTag", "JSXCloseTag", "JSXSelfClosingTag", ".", "?."];

    function Dj(tt) {
      let jt = (0, Ft.ib)(tt.state).resolveInner(tt.pos, -1);
      if (Wj.indexOf(jt.name) > -1) return null;
      let bt = "VariableName" == jt.name || jt.to - jt.from < 20 && Kj.test(tt.state.sliceDoc(jt.from, jt.to));
      if (!bt && !tt.explicit) return null;
      let dt = [];
      for (let qt = jt; qt; qt = qt.parent) tj.has(qt.name) && (dt = dt.concat(qj(tt.state.doc, qt)));
      return {
        options: dt,
        from: bt ? jt.from : tt.pos,
        validFor: Kj
      }
    }
    const aj = Ft.i.define({
        name: "javascript",
        parser: Et.configure({
          props: [Ft.R.add({
            IfStatement: (0, Ft.o)({
              except: /^\s*({|else\b)/
            }),
            TryStatement: (0, Ft.o)({
              except: /^\s*({|catch\b|finally\b)/
            }),
            LabeledStatement: Ft.w,
            SwitchBody: tt => {
              let jt = tt.textAfter,
                bt = /^\s*\}/.test(jt),
                dt = /^\s*(case|default)\b/.test(jt);
              return tt.baseIndent + (bt ? 0 : dt ? 1 : 2) * tt.unit
            },
            Block: (0, Ft.u)({
              closing: "}"
            }),
            ArrowFunction: tt => tt.baseIndent + tt.unit,
            "TemplateString BlockComment": () => null,
            "Statement Property": (0, Ft.o)({
              except: /^\s*{/
            }),
            JSXElement(tt) {
              let jt = /^\s*<\//.test(tt.textAfter);
              return tt.lineIndent(tt.node.from) + (jt ? 0 : tt.unit)
            },
            JSXEscape(tt) {
              let jt = /\s*\}/.test(tt.textAfter);
              return tt.lineIndent(tt.node.from) + (jt ? 0 : tt.unit)
            },
            "JSXOpenTag JSXSelfClosingTag": tt => tt.column(tt.node.from) + tt.unit
          }), Ft.F.add({
            "Block ClassBody SwitchBody EnumBody ObjectExpression ArrayExpression ObjectType": Ft.A,
            BlockComment: tt => ({
              from: tt.from + 2,
              to: tt.to - 2
            }),
            JSXElement(tt) {
              let jt = tt.firstChild;
              if (!jt || "JSXSelfClosingTag" == jt.name) return null;
              let bt = tt.lastChild;
              return {
                from: jt.to,
                to: bt.type.isError ? tt.to : bt.from
              }
            },
            "JSXSelfClosingTag JSXOpenTag"(tt) {
              var jt;
              let bt = null === (jt = tt.firstChild) || void 0 === jt ? void 0 : jt.nextSibling,
                dt = tt.lastChild;
              return !bt || bt.type.isError ? null : {
                from: bt.to,
                to: dt.type.isError ? tt.to : dt.from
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
      Qj = {
        test: tt => /^JSX/.test(tt.name),
        facet: (0, Ft.t)({
          commentTokens: {
            block: {
              open: "{/*",
              close: "*/}"
            }
          }
        })
      },
      Cj = aj.configure({
        dialect: "ts"
      }, "typescript"),
      Jj = aj.configure({
        dialect: "jsx",
        props: [Ft.cb.add((tt => tt.isTop ? [Qj] : void 0))]
      }),
      Vj = aj.configure({
        dialect: "jsx ts",
        props: [Ft.cb.add((tt => tt.isTop ? [Qj] : void 0))]
      }, "typescript");
    let pj = tt => ({
      label: tt,
      type: "keyword"
    });
    const Ij = "break case const continue default delete export extends false finally in instanceof let new return static super switch this throw true typeof var yield".split(" ").map(pj),
      Tj = Ij.concat(["declare", "implements", "private", "protected", "public"].map(pj));

    function nj() {
      let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        jt = tt.jsx ? tt.typescript ? Vj : Jj : tt.typescript ? Cj : aj,
        bt = tt.typescript ? wt.concat(Tj) : ft.concat(Ij);
      return new Ft.l(jt, [aj.data.of({
        autocomplete: (0, kt.s)(Wj, (0, kt.k)(bt))
      }), aj.data.of({
        autocomplete: Dj
      }), tt.jsx ? ij : []])
    }

    function oj(tt, jt) {
      let bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : tt.length;
      for (let dt = null === jt || void 0 === jt ? void 0 : jt.firstChild; dt; dt = dt.nextSibling)
        if ("JSXIdentifier" == dt.name || "JSXBuiltin" == dt.name || "JSXNamespacedName" == dt.name || "JSXMemberExpression" == dt.name) return tt.sliceString(dt.from, Math.min(dt.to, bt));
      return ""
    }
    const rj = "object" == typeof navigator && /Android\b/.test(navigator.userAgent),
      ij = Lt.h.inputHandler.of(((tt, jt, bt, dt, qt) => {
        if ((rj ? tt.composing : tt.compositionStarted) || tt.state.readOnly || jt != bt || ">" != dt && "/" != dt || !aj.isActiveAt(tt.state, jt, -1)) return !1;
        let Kt = qt(),
          {
            state: Wt
          } = Kt,
          Dt = Wt.changeByRange((tt => {
            var jt;
            let bt, {
                head: qt
              } = tt,
              Kt = (0, Ft.ib)(Wt).resolveInner(qt - 1, -1);
            if ("JSXStartTag" == Kt.name && (Kt = Kt.parent), Wt.doc.sliceString(qt - 1, qt) != dt || "JSXAttributeValue" == Kt.name && Kt.to > qt);
            else {
              if (">" == dt && "JSXFragmentTag" == Kt.name) return {
                range: tt,
                changes: {
                  from: qt,
                  insert: "</>"
                }
              };
              if ("/" == dt && "JSXStartCloseTag" == Kt.name) {
                let tt = Kt.parent,
                  dt = tt.parent;
                if (dt && tt.from == qt - 2 && ((bt = oj(Wt.doc, dt.firstChild, qt)) || "JSXFragmentTag" == (null === (jt = dt.firstChild) || void 0 === jt ? void 0 : jt.name))) {
                  let tt = `${bt}>`;
                  return {
                    range: yt.e.cursor(qt + tt.length, -1),
                    changes: {
                      from: qt,
                      insert: tt
                    }
                  }
                }
              } else if (">" == dt) {
                let jt = function(tt) {
                  for (;;) {
                    if ("JSXOpenTag" == tt.name || "JSXSelfClosingTag" == tt.name || "JSXFragmentTag" == tt.name) return tt;
                    if ("JSXEscape" == tt.name || !tt.parent) return null;
                    tt = tt.parent
                  }
                }(Kt);
                if (jt && "JSXOpenTag" == jt.name && !/^\/?>|^<\//.test(Wt.doc.sliceString(qt, qt + 2)) && (bt = oj(Wt.doc, jt, qt))) return {
                  range: tt,
                  changes: {
                    from: qt,
                    insert: `</${bt}>`
                  }
                }
              }
            }
            return {
              range: tt
            }
          }));
        return !Dt.changes.empty && (tt.dispatch([Kt, Wt.update(Dt, {
          userEvent: "input.complete",
          scrollIntoView: !0
        })]), !0)
      }))
  },
  53746: (tt, jt, bt) => {
    bt.d(jt, {
      A: () => ft,
      B: () => Cj,
      F: () => kt,
      I: () => rt,
      K: () => ct,
      N: () => mt,
      R: () => Ut,
      V: () => yt,
      Y: () => st,
      Z: () => Ht,
      _: () => gj,
      c: () => zj,
      cb: () => Vt,
      e: () => et,
      eb: () => Nj,
      gb: () => ot,
      i: () => Tt,
      ib: () => nt,
      l: () => St,
      m: () => hj,
      o: () => Et,
      s: () => Sj,
      t: () => Jt,
      u: () => ut,
      w: () => Xt,
      x: () => ij
    });
    var dt, qt = bt(53748),
      Kt = bt(53731),
      Wt = bt(53733),
      Dt = bt(53750),
      Qt = bt(53736);
    const Ct = new qt.k;

    function Jt(tt) {
      return Kt.j.define({
        combine: tt ? jt => jt.concat(tt) : void 0
      })
    }
    const Vt = new qt.k;
    class pt {
      constructor(tt, jt) {
        let bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [],
          dt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
        this.data = tt, this.name = dt, Kt.h.prototype.hasOwnProperty("tree") || Object.defineProperty(Kt.h.prototype, "tree", {
          get() {
            return nt(this)
          }
        }), this.parser = jt, this.extension = [Ot.of(this), Kt.h.languageData.of(((tt, jt, bt) => {
          let dt = It(tt, jt, bt),
            qt = dt.type.prop(Ct);
          if (!qt) return [];
          let Kt = tt.facet(qt),
            Wt = dt.type.prop(Vt);
          if (Wt) {
            let qt = dt.resolve(jt - dt.from, bt);
            for (let jt of Wt)
              if (jt.test(qt, tt)) {
                let bt = tt.facet(jt.facet);
                return "replace" == jt.type ? bt : bt.concat(Kt)
              }
          }
          return Kt
        }))].concat(bt)
      }
      isActiveAt(tt, jt) {
        return It(tt, jt, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1).type.prop(Ct) == this.data
      }
      findRegions(tt) {
        let jt = tt.facet(Ot);
        if ((null === jt || void 0 === jt ? void 0 : jt.data) == this.data) return [{
          from: 0,
          to: tt.doc.length
        }];
        if (!jt || !jt.allowsNesting) return [];
        let bt = [],
          dt = (tt, jt) => {
            if (tt.prop(Ct) == this.data) return void bt.push({
              from: jt,
              to: jt + tt.length
            });
            let Kt = tt.prop(qt.k.mounted);
            if (Kt) {
              if (Kt.tree.prop(Ct) == this.data) {
                if (Kt.overlay)
                  for (let tt of Kt.overlay) bt.push({
                    from: tt.from + jt,
                    to: tt.to + jt
                  });
                else bt.push({
                  from: jt,
                  to: jt + tt.length
                });
                return
              }
              if (Kt.overlay) {
                let tt = bt.length;
                if (dt(Kt.tree, Kt.overlay[0].from + jt), bt.length > tt) return
              }
            }
            for (let bt = 0; bt < tt.children.length; bt++) {
              let Kt = tt.children[bt];
              Kt instanceof qt.x && dt(Kt, tt.positions[bt] + jt)
            }
          };
        return dt(nt(tt), 0), bt
      }
      get allowsNesting() {
        return !0
      }
    }

    function It(tt, jt, bt) {
      let dt = tt.facet(Ot),
        Kt = nt(tt).topNode;
      if (!dt || dt.allowsNesting)
        for (let Wt = Kt; Wt; Wt = Wt.enter(jt, bt, qt.h.ExcludeBuffers | qt.h.EnterBracketed)) Wt.type.isTop && (Kt = Wt);
      return Kt
    }
    pt.setState = Kt.B.define();
    class Tt extends pt {
      constructor(tt, jt, bt) {
        super(tt, jt, [], bt), this.parser = jt
      }
      static define(tt) {
        let jt = Jt(tt.languageData);
        return new Tt(jt, tt.parser.configure({
          props: [Ct.add((tt => tt.isTop ? jt : void 0))]
        }), tt.name)
      }
      configure(tt, jt) {
        return new Tt(this.data, this.parser.configure(tt), jt || this.name)
      }
      get allowsNesting() {
        return this.parser.hasWrappers()
      }
    }

    function nt(tt) {
      let jt = tt.field(pt.state, !1);
      return jt ? jt.tree : qt.x.empty
    }

    function ot(tt) {
      let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : tt.doc.length;
      var bt;
      return (null === (bt = tt.field(pt.state, !1)) || void 0 === bt ? void 0 : bt.context.isDone(jt)) || !1
    }

    function rt(tt) {
      let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : tt.viewport.to,
        bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 100,
        dt = function(tt, jt) {
          let bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 50;
          var dt;
          let qt = null === (dt = tt.field(pt.state, !1)) || void 0 === dt ? void 0 : dt.context;
          if (!qt) return null;
          let Kt = qt.viewport;
          qt.updateViewport({
            from: 0,
            to: jt
          });
          let Wt = qt.isDone(jt) || qt.work(bt, jt) ? qt.tree : null;
          return qt.updateViewport(Kt), Wt
        }(tt.state, jt, bt);
      return dt != nt(tt.state) && tt.dispatch({}), !!dt
    }
    class it {
      constructor(tt) {
        this.doc = tt, this.cursorPos = 0, this.string = "", this.cursor = tt.iter()
      }
      get length() {
        return this.doc.length
      }
      syncTo(tt) {
        return this.string = this.cursor.next(tt - this.cursorPos).value, this.cursorPos = tt + this.string.length, this.cursorPos - this.string.length
      }
      chunk(tt) {
        return this.syncTo(tt), this.string
      }
      get lineChunks() {
        return !0
      }
      read(tt, jt) {
        let bt = this.cursorPos - this.string.length;
        return tt < bt || jt >= this.cursorPos ? this.doc.sliceString(tt, jt) : this.string.slice(tt - bt, jt - bt)
      }
    }
    let Rt = null;
    class zt {
      constructor(tt, jt) {
        let bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [],
          dt = arguments.length > 3 ? arguments[3] : void 0,
          qt = arguments.length > 4 ? arguments[4] : void 0,
          Kt = arguments.length > 5 ? arguments[5] : void 0,
          Wt = arguments.length > 6 ? arguments[6] : void 0,
          Dt = arguments.length > 7 ? arguments[7] : void 0;
        this.parser = tt, this.state = jt, this.fragments = bt, this.tree = dt, this.treeLen = qt, this.viewport = Kt, this.skipped = Wt, this.scheduleOn = Dt, this.parse = null, this.tempSkipped = []
      }
      static create(tt, jt, bt) {
        return new zt(tt, jt, [], qt.x.empty, 0, bt, [], null)
      }
      startParse() {
        return this.parser.startParse(new it(this.state.doc), this.fragments)
      }
      work(tt, jt) {
        return null != jt && jt >= this.state.doc.length && (jt = void 0), this.tree != qt.x.empty && this.isDone(null !== jt && void 0 !== jt ? jt : this.state.doc.length) ? (this.takeTree(), !0) : this.withContext((() => {
          var bt;
          if ("number" == typeof tt) {
            let jt = Date.now() + tt;
            tt = () => Date.now() > jt
          }
          for (this.parse || (this.parse = this.startParse()), null != jt && (null == this.parse.stoppedAt || this.parse.stoppedAt > jt) && jt < this.state.doc.length && this.parse.stopAt(jt);;) {
            let dt = this.parse.advance();
            if (dt) {
              if (this.fragments = this.withoutTempSkipped(qt.u.addTree(dt, this.fragments, null != this.parse.stoppedAt)), this.treeLen = null !== (bt = this.parse.stoppedAt) && void 0 !== bt ? bt : this.state.doc.length, this.tree = dt, this.parse = null, !(this.treeLen < (null !== jt && void 0 !== jt ? jt : this.state.doc.length))) return !0;
              this.parse = this.startParse()
            }
            if (tt()) return !1
          }
        }))
      }
      takeTree() {
        let tt, jt;
        this.parse && (tt = this.parse.parsedPos) >= this.treeLen && ((null == this.parse.stoppedAt || this.parse.stoppedAt > tt) && this.parse.stopAt(tt), this.withContext((() => {
          for (; !(jt = this.parse.advance()););
        })), this.treeLen = tt, this.tree = jt, this.fragments = this.withoutTempSkipped(qt.u.addTree(this.tree, this.fragments, !0)), this.parse = null)
      }
      withContext(tt) {
        let jt = Rt;
        Rt = this;
        try {
          return tt()
        } finally {
          Rt = jt
        }
      }
      withoutTempSkipped(tt) {
        for (let jt; jt = this.tempSkipped.pop();) tt = lt(tt, jt.from, jt.to);
        return tt
      }
      changes(tt, jt) {
        let {
          fragments: bt,
          tree: dt,
          treeLen: Kt,
          viewport: Wt,
          skipped: Dt
        } = this;
        if (this.takeTree(), !tt.empty) {
          let jt = [];
          if (tt.iterChangedRanges(((tt, bt, dt, qt) => jt.push({
              fromA: tt,
              toA: bt,
              fromB: dt,
              toB: qt
            }))), bt = qt.u.applyChanges(bt, jt), dt = qt.x.empty, Kt = 0, Wt = {
              from: tt.mapPos(Wt.from, -1),
              to: tt.mapPos(Wt.to, 1)
            }, this.skipped.length) {
            Dt = [];
            for (let jt of this.skipped) {
              let bt = tt.mapPos(jt.from, 1),
                dt = tt.mapPos(jt.to, -1);
              bt < dt && Dt.push({
                from: bt,
                to: dt
              })
            }
          }
        }
        return new zt(this.parser, jt, bt, dt, Kt, Wt, Dt, this.scheduleOn)
      }
      updateViewport(tt) {
        if (this.viewport.from == tt.from && this.viewport.to == tt.to) return !1;
        this.viewport = tt;
        let jt = this.skipped.length;
        for (let bt = 0; bt < this.skipped.length; bt++) {
          let {
            from: jt,
            to: dt
          } = this.skipped[bt];
          jt < tt.to && dt > tt.from && (this.fragments = lt(this.fragments, jt, dt), this.skipped.splice(bt--, 1))
        }
        return !(this.skipped.length >= jt) && (this.reset(), !0)
      }
      reset() {
        this.parse && (this.takeTree(), this.parse = null)
      }
      skipUntilInView(tt, jt) {
        this.skipped.push({
          from: tt,
          to: jt
        })
      }
      static getSkippingParser(tt) {
        return new class extends qt.t {
          createParse(jt, bt, dt) {
            let Kt = dt[0].from,
              Wt = dt[dt.length - 1].to;
            return {
              parsedPos: Kt,
              advance() {
                let jt = Rt;
                if (jt) {
                  for (let tt of dt) jt.tempSkipped.push(tt);
                  tt && (jt.scheduleOn = jt.scheduleOn ? Promise.all([jt.scheduleOn, tt]) : tt)
                }
                return this.parsedPos = Wt, new qt.x(qt.n.none, [], [], Wt - Kt)
              },
              stoppedAt: null,
              stopAt() {}
            }
          }
        }
      }
      isDone(tt) {
        tt = Math.min(tt, this.state.doc.length);
        let jt = this.fragments;
        return this.treeLen >= tt && jt.length && 0 == jt[0].from && jt[0].to >= tt
      }
      static get() {
        return Rt
      }
    }

    function lt(tt, jt, bt) {
      return qt.u.applyChanges(tt, [{
        fromA: jt,
        toA: bt,
        fromB: jt,
        toB: bt
      }])
    }
    class Bt {
      constructor(tt) {
        this.context = tt, this.tree = tt.tree
      }
      apply(tt) {
        if (!tt.docChanged && this.tree == this.context.tree) return this;
        let jt = this.context.changes(tt.changes, tt.state),
          bt = this.context.treeLen == tt.startState.doc.length ? void 0 : Math.max(tt.changes.mapPos(this.context.treeLen), jt.viewport.to);
        return jt.work(20, bt) || jt.takeTree(), new Bt(jt)
      }
      static init(tt) {
        let jt = Math.min(3e3, tt.doc.length),
          bt = zt.create(tt.facet(Ot).parser, tt, {
            from: 0,
            to: jt
          });
        return bt.work(20, jt) || bt.takeTree(), new Bt(bt)
      }
    }
    pt.state = Kt.F.define({
      create: Bt.init,
      update(tt, jt) {
        for (let bt of jt.effects)
          if (bt.is(pt.setState)) return bt.value;
        return jt.startState.facet(Ot) != jt.state.facet(Ot) ? Bt.init(jt.state) : tt.apply(jt)
      }
    });
    let Yt = tt => {
      let jt = setTimeout((() => tt()), 500);
      return () => clearTimeout(jt)
    };
    "undefined" != typeof requestIdleCallback && (Yt = tt => {
      let jt = -1,
        bt = setTimeout((() => {
          jt = requestIdleCallback(tt, {
            timeout: 400
          })
        }), 100);
      return () => jt < 0 ? clearTimeout(bt) : cancelIdleCallback(jt)
    });
    const Nt = "undefined" != typeof navigator && (null === (dt = navigator.scheduling) || void 0 === dt ? void 0 : dt.isInputPending) ? () => navigator.scheduling.isInputPending() : null,
      vt = Wt.m.fromClass(class {
        constructor(tt) {
          this.view = tt, this.working = null, this.workScheduled = 0, this.chunkEnd = -1, this.chunkBudget = -1, this.work = this.work.bind(this), this.scheduleWork()
        }
        update(tt) {
          let jt = this.view.state.field(pt.state).context;
          (jt.updateViewport(tt.view.viewport) || this.view.viewport.to > jt.treeLen) && this.scheduleWork(), (tt.docChanged || tt.selectionSet) && (this.view.hasFocus && (this.chunkBudget += 50), this.scheduleWork()), this.checkAsyncSchedule(jt)
        }
        scheduleWork() {
          if (this.working) return;
          let {
            state: tt
          } = this.view, jt = tt.field(pt.state);
          jt.tree == jt.context.tree && jt.context.isDone(tt.doc.length) || (this.working = Yt(this.work))
        }
        work(tt) {
          this.working = null;
          let jt = Date.now();
          if (this.chunkEnd < jt && (this.chunkEnd < 0 || this.view.hasFocus) && (this.chunkEnd = jt + 3e4, this.chunkBudget = 3e3), this.chunkBudget <= 0) return;
          let {
            state: bt,
            viewport: {
              to: dt
            }
          } = this.view, qt = bt.field(pt.state);
          if (qt.tree == qt.context.tree && qt.context.isDone(dt + 1e5)) return;
          let Kt = Date.now() + Math.min(this.chunkBudget, 100, tt && !Nt ? Math.max(25, tt.timeRemaining() - 5) : 1e9),
            Wt = qt.context.treeLen < dt && bt.doc.length > dt + 1e3,
            Dt = qt.context.work((() => Nt && Nt() || Date.now() > Kt), dt + (Wt ? 0 : 1e5));
          this.chunkBudget -= Date.now() - jt, (Dt || this.chunkBudget <= 0) && (qt.context.takeTree(), this.view.dispatch({
            effects: pt.setState.of(new Bt(qt.context))
          })), this.chunkBudget > 0 && (!Dt || Wt) && this.scheduleWork(), this.checkAsyncSchedule(qt.context)
        }
        checkAsyncSchedule(tt) {
          tt.scheduleOn && (this.workScheduled++, tt.scheduleOn.then((() => this.scheduleWork())).catch((tt => (0, Wt.V)(this.view.state, tt))).then((() => this.workScheduled--)), tt.scheduleOn = null)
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
      Ot = Kt.j.define({
        combine: tt => tt.length ? tt[0] : null,
        enables: tt => [pt.state, vt, Wt.h.contentAttributes.compute([tt], (jt => {
          let bt = jt.facet(tt);
          return bt && bt.name ? {
            "data-language": bt.name
          } : {}
        }))]
      });
    class St {
      constructor(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        this.language = tt, this.support = jt, this.extension = [tt, jt]
      }
    }
    const Mt = Kt.j.define(),
      Ht = Kt.j.define({
        combine: tt => {
          if (!tt.length) return "  ";
          let jt = tt[0];
          if (!jt || /\S/.test(jt) || Array.from(jt).some((tt => tt != jt[0]))) throw new Error("Invalid indent unit: " + JSON.stringify(tt[0]));
          return jt
        }
      });

    function ct(tt) {
      let jt = tt.facet(Ht);
      return 9 == jt.charCodeAt(0) ? tt.tabSize * jt.length : jt.length
    }

    function st(tt, jt) {
      let bt = "",
        dt = tt.tabSize,
        qt = tt.facet(Ht)[0];
      if ("\t" == qt) {
        for (; jt >= dt;) bt += "\t", jt -= dt;
        qt = " "
      }
      for (let Kt = 0; Kt < jt; Kt++) bt += qt;
      return bt
    }

    function mt(tt, jt) {
      tt instanceof Kt.h && (tt = new et(tt));
      for (let dt of tt.state.facet(Mt)) {
        let bt = dt(tt, jt);
        if (void 0 !== bt) return bt
      }
      let bt = nt(tt.state);
      return bt.length >= jt ? function(tt, jt, bt) {
        let dt = jt.resolveStack(bt),
          qt = jt.resolveInner(bt, -1).resolve(bt, 0).enterUnfinishedNodesBefore(bt);
        if (qt != dt.node) {
          let tt = [];
          for (let jt = qt; jt && !(jt.from < dt.node.from || jt.to > dt.node.to || jt.from == dt.node.from && jt.type == dt.node.type); jt = jt.parent) tt.push(jt);
          for (let jt = tt.length - 1; jt >= 0; jt--) dt = {
            node: tt[jt],
            next: dt
          }
        }
        return Gt(dt, tt, bt)
      }(tt, bt, jt) : null
    }
    class et {
      constructor(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.state = tt, this.options = jt, this.unit = ct(tt)
      }
      lineAt(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          bt = this.state.doc.lineAt(tt),
          {
            simulateBreak: dt,
            simulateDoubleBreak: qt
          } = this.options;
        return null != dt && dt >= bt.from && dt <= bt.to ? qt && dt == tt ? {
          text: "",
          from: tt
        } : (jt < 0 ? dt < tt : dt <= tt) ? {
          text: bt.text.slice(dt - bt.from),
          from: dt
        } : {
          text: bt.text.slice(0, dt - bt.from),
          from: bt.from
        } : bt
      }
      textAfterPos(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        if (this.options.simulateDoubleBreak && tt == this.options.simulateBreak) return "";
        let {
          text: bt,
          from: dt
        } = this.lineAt(tt, jt);
        return bt.slice(tt - dt, Math.min(bt.length, tt + 100 - dt))
      }
      column(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          {
            text: bt,
            from: dt
          } = this.lineAt(tt, jt),
          qt = this.countColumn(bt, tt - dt),
          Kt = this.options.overrideIndentation ? this.options.overrideIndentation(dt) : -1;
        return Kt > -1 && (qt += Kt - this.countColumn(bt, bt.search(/\S|$/))), qt
      }
      countColumn(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : tt.length;
        return (0, Kt.R)(tt, this.state.tabSize, jt)
      }
      lineIndent(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          {
            text: bt,
            from: dt
          } = this.lineAt(tt, jt),
          qt = this.options.overrideIndentation;
        if (qt) {
          let tt = qt(dt);
          if (tt > -1) return tt
        }
        return this.countColumn(bt, bt.search(/\S|$/))
      }
      get simulatedBreak() {
        return this.options.simulateBreak || null
      }
    }
    const Ut = new qt.k;

    function Gt(tt, jt, bt) {
      for (let dt = tt; dt; dt = dt.next) {
        let tt = xt(dt.node);
        if (tt) return tt(Zt.create(jt, bt, dt))
      }
      return 0
    }

    function xt(tt) {
      let jt = tt.type.prop(Ut);
      if (jt) return jt;
      let bt, dt = tt.firstChild;
      if (dt && (bt = dt.type.prop(qt.k.closedBy))) {
        let jt = tt.lastChild,
          dt = jt && bt.indexOf(jt.name) > -1;
        return tt => gt(tt, !0, 1, void 0, dt && ! function(tt) {
          return tt.pos == tt.options.simulateBreak && tt.options.simulateDoubleBreak
        }(tt) ? jt.from : void 0)
      }
      return null == tt.parent ? ht : null
    }

    function ht() {
      return 0
    }
    class Zt extends et {
      constructor(tt, jt, bt) {
        super(tt.state, tt.options), this.base = tt, this.pos = jt, this.context = bt
      }
      get node() {
        return this.context.node
      }
      static create(tt, jt, bt) {
        return new Zt(tt, jt, bt)
      }
      get textAfter() {
        return this.textAfterPos(this.pos)
      }
      get baseIndent() {
        return this.baseIndentFor(this.node)
      }
      baseIndentFor(tt) {
        let jt = this.state.doc.lineAt(tt.from);
        for (;;) {
          let bt = tt.resolve(jt.from);
          for (; bt.parent && bt.parent.from == bt.from;) bt = bt.parent;
          if (Pt(bt, tt)) break;
          jt = this.state.doc.lineAt(bt.from)
        }
        return this.lineIndent(jt.from)
      }
      continue () {
        return Gt(this.context.next, this.base, this.pos)
      }
    }

    function Pt(tt, jt) {
      for (let bt = jt; bt; bt = bt.parent)
        if (tt == bt) return !0;
      return !1
    }

    function ut(tt) {
      let {
        closing: jt,
        align: bt = !0,
        units: dt = 1
      } = tt;
      return tt => gt(tt, bt, dt, jt)
    }

    function gt(tt, jt, bt, dt, qt) {
      let Kt = tt.textAfter,
        Wt = Kt.match(/^\s*/)[0].length,
        Dt = dt && Kt.slice(Wt, Wt + dt.length) == dt || qt == tt.pos + Wt,
        Qt = jt ? function(tt) {
          let jt = tt.node,
            bt = jt.childAfter(jt.from),
            dt = jt.lastChild;
          if (!bt) return null;
          let qt = tt.options.simulateBreak,
            Kt = tt.state.doc.lineAt(bt.from),
            Wt = null == qt || qt <= Kt.from ? Kt.to : Math.min(Kt.to, qt);
          for (let Dt = bt.to;;) {
            let tt = jt.childAfter(Dt);
            if (!tt || tt == dt) return null;
            if (!tt.type.isSkipped) {
              if (tt.from >= Wt) return null;
              let jt = /^ */.exec(Kt.text.slice(bt.to - Kt.from))[0].length;
              return {
                from: bt.from,
                to: bt.to + jt
              }
            }
            Dt = tt.to
          }
        }(tt) : null;
      return Qt ? Dt ? tt.column(Qt.from) : tt.column(Qt.to) : tt.baseIndent + (Dt ? 0 : tt.unit * bt)
    }
    const Xt = tt => tt.baseIndent;

    function Et() {
      let {
        except: tt,
        units: jt = 1
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return bt => {
        let dt = tt && tt.test(bt.textAfter);
        return bt.baseIndent + (dt ? 0 : jt * bt.unit)
      }
    }
    const Ft = 200;

    function yt() {
      return Kt.h.transactionFilter.of((tt => {
        if (!tt.docChanged || !tt.isUserEvent("input.type") && !tt.isUserEvent("input.complete")) return tt;
        let jt = tt.startState.languageDataAt("indentOnInput", tt.startState.selection.main.head);
        if (!jt.length) return tt;
        let bt = tt.newDoc,
          {
            head: dt
          } = tt.newSelection.main,
          qt = bt.lineAt(dt);
        if (dt > qt.from + Ft) return tt;
        let Kt = bt.sliceString(qt.from, dt);
        if (!jt.some((tt => tt.test(Kt)))) return tt;
        let {
          state: Wt
        } = tt, Dt = -1, Qt = [];
        for (let {
            head: Ct
          }
          of Wt.selection.Dn) {
          let tt = Wt.doc.lineAt(Ct);
          if (tt.from == Dt) continue;
          Dt = tt.from;
          let jt = mt(Wt, tt.from);
          if (null == jt) continue;
          let bt = /^\s*/.exec(tt.text)[0],
            dt = st(Wt, jt);
          bt != dt && Qt.push({
            from: tt.from,
            to: tt.from + bt.length,
            insert: dt
          })
        }
        return Qt.length ? [tt, {
          changes: Qt,
          sequential: !0
        }] : tt
      }))
    }
    const Lt = Kt.j.define(),
      kt = new qt.k;

    function ft(tt) {
      let jt = tt.firstChild,
        bt = tt.lastChild;
      return jt && jt.to < bt.from ? {
        from: jt.to,
        to: bt.type.isError ? tt.to : bt.from
      } : null
    }

    function wt(tt) {
      let jt = tt.lastChild;
      return jt && jt.to == tt.to && jt.type.isError
    }

    function At(tt, jt, bt) {
      for (let dt of tt.facet(Lt)) {
        let qt = dt(tt, jt, bt);
        if (qt) return qt
      }
      return function(tt, jt, bt) {
        let dt = nt(tt);
        if (dt.length < bt) return null;
        let qt = null;
        for (let Kt = dt.resolveStack(bt, 1); Kt; Kt = Kt.next) {
          let Wt = Kt.node;
          if (Wt.to <= bt || Wt.from > bt) continue;
          if (qt && Wt.from < jt) break;
          let Dt = Wt.type.prop(kt);
          if (Dt && (Wt.to < dt.length - 50 || dt.length == tt.doc.length || !wt(Wt))) {
            let dt = Dt(Wt, tt);
            dt && dt.from <= bt && dt.from >= jt && dt.to > bt && (qt = dt)
          }
        }
        return qt
      }(tt, jt, bt)
    }

    function tj(tt, jt) {
      let bt = jt.mapPos(tt.from, 1),
        dt = jt.mapPos(tt.to, -1);
      return bt >= dt ? void 0 : {
        from: bt,
        to: dt
      }
    }
    const jj = Kt.B.define({
        map: tj
      }),
      bj = Kt.B.define({
        map: tj
      });

    function dj(tt) {
      let jt = [];
      for (let {
          head: bt
        }
        of tt.state.selection.Dn) jt.some((tt => tt.from <= bt && tt.to >= bt)) || jt.push(tt.lineBlockAt(bt));
      return jt
    }
    const qj = Kt.F.define({
      create: () => Wt.d.none,
      update(tt, jt) {
        jt.isUserEvent("delete") && jt.changes.iterChangedRanges(((jt, bt) => tt = Kj(tt, jt, bt))), tt = tt.map(jt.changes);
        for (let bt of jt.effects)
          if (bt.is(jj) && !Dj(tt, bt.value.from, bt.value.to)) {
            let {
              preparePlaceholder: dt
            } = jt.state.facet(Vj), qt = dt ? Wt.d.replace({
              widget: new nj(dt(jt.state, bt.value))
            }) : Tj;
            tt = tt.update({
              add: [qt.range(bt.value.from, bt.value.to)]
            })
          } else bt.is(bj) && (tt = tt.update({
            filter: (tt, jt) => bt.value.from != tt || bt.value.to != jt,
            filterFrom: bt.value.from,
            filterTo: bt.value.to
          }));
        return jt.selection && (tt = Kj(tt, jt.selection.main.head)), tt
      },
      provide: tt => Wt.h.Yd.from(tt),
      toJSON(tt, jt) {
        let bt = [];
        return tt.between(0, jt.doc.length, ((tt, jt) => {
          bt.push(tt, jt)
        })), bt
      },
      fromJSON(tt) {
        if (!Array.isArray(tt) || tt.length % 2) throw new RangeError("Invalid JSON for fold state");
        let jt = [];
        for (let bt = 0; bt < tt.length;) {
          let dt = tt[bt++],
            qt = tt[bt++];
          if ("number" != typeof dt || "number" != typeof qt) throw new RangeError("Invalid JSON for fold state");
          jt.push(Tj.range(dt, qt))
        }
        return Wt.d.set(jt, !0)
      }
    });

    function Kj(tt, jt) {
      let bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : jt,
        dt = !1;
      return tt.between(jt, bt, ((tt, qt) => {
        tt < bt && qt > jt && (dt = !0)
      })), dt ? tt.update({
        filterFrom: jt,
        filterTo: bt,
        filter: (tt, dt) => tt >= bt || dt <= jt
      }) : tt
    }

    function Wj(tt, jt, bt) {
      var dt;
      let qt = null;
      return null === (dt = tt.field(qj, !1)) || void 0 === dt || dt.between(jt, bt, ((tt, jt) => {
        (!qt || qt.from > tt) && (qt = {
          from: tt,
          to: jt
        })
      })), qt
    }

    function Dj(tt, jt, bt) {
      let dt = !1;
      return tt.between(jt, jt, ((tt, qt) => {
        tt == jt && qt == bt && (dt = !0)
      })), dt
    }

    function aj(tt, jt) {
      return tt.field(qj, !1) ? jt : jt.concat(Kt.B.appendConfig.of(pj()))
    }

    function Qj(tt, jt) {
      let bt = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
        dt = tt.state.doc.lineAt(jt.from).number,
        qt = tt.state.doc.lineAt(jt.to).number;
      return Wt.h.announce.of(`${tt.state.phrase(bt?"Folded lines":"Unfolded lines")} ${dt} ${tt.state.phrase("to")} ${qt}.`)
    }
    const Cj = [{
        key: "Ctrl-Shift-[",
        mac: "Cmd-Alt-[",
        run: tt => {
          for (let jt of dj(tt)) {
            let bt = At(tt.state, jt.from, jt.to);
            if (bt) return tt.dispatch({
              effects: aj(tt.state, [jj.of(bt), Qj(tt, bt)])
            }), !0
          }
          return !1
        }
      }, {
        key: "Ctrl-Shift-]",
        mac: "Cmd-Alt-]",
        run: tt => {
          if (!tt.state.field(qj, !1)) return !1;
          let jt = [];
          for (let bt of dj(tt)) {
            let dt = Wj(tt.state, bt.from, bt.to);
            dt && jt.push(bj.of(dt), Qj(tt, dt, !1))
          }
          return jt.length && tt.dispatch({
            effects: jt
          }), jt.length > 0
        }
      }, {
        key: "Ctrl-Alt-[",
        run: tt => {
          let {
            state: jt
          } = tt, bt = [];
          for (let dt = 0; dt < jt.doc.length;) {
            let qt = tt.lineBlockAt(dt),
              Kt = At(jt, qt.from, qt.to);
            Kt && bt.push(jj.of(Kt)), dt = (Kt ? tt.lineBlockAt(Kt.to) : qt).to + 1
          }
          return bt.length && tt.dispatch({
            effects: aj(tt.state, bt)
          }), !!bt.length
        }
      }, {
        key: "Ctrl-Alt-]",
        run: tt => {
          let jt = tt.state.field(qj, !1);
          if (!jt || !jt.size) return !1;
          let bt = [];
          return jt.between(0, tt.state.doc.length, ((tt, jt) => {
            bt.push(bj.of({
              from: tt,
              to: jt
            }))
          })), tt.dispatch({
            effects: bt
          }), !0
        }
      }],
      Jj = {
        placeholderDOM: null,
        preparePlaceholder: null,
        placeholderText: "\u2026"
      },
      Vj = Kt.j.define({
        combine: tt => (0, Kt.P)(tt, Jj)
      });

    function pj(tt) {
      let jt = [qj, Rj];
      return tt && jt.push(Vj.of(tt)), jt
    }

    function Ij(tt, jt) {
      let {
        state: bt
      } = tt, dt = bt.facet(Vj), qt = jt => {
        let bt = tt.lineBlockAt(tt.posAtDOM(jt.target)),
          dt = Wj(tt.state, bt.from, bt.to);
        dt && tt.dispatch({
          effects: bj.of(dt)
        }), jt.preventDefault()
      };
      if (dt.placeholderDOM) return dt.placeholderDOM(tt, qt, jt);
      let Kt = document.createElement("span");
      return Kt.textContent = dt.placeholderText, Kt.setAttribute("aria-label", bt.phrase("folded code")), Kt.title = bt.phrase("unfold"), Kt.className = "cm-foldPlaceholder", Kt.onclick = qt, Kt
    }
    const Tj = Wt.d.replace({
      widget: new class extends Wt.o {
        toDOM(tt) {
          return Ij(tt, null)
        }
      }
    });
    class nj extends Wt.o {
      constructor(tt) {
        super(), this.value = tt
      }
      eq(tt) {
        return this.value == tt.value
      }
      toDOM(tt) {
        return Ij(tt, this.value)
      }
    }
    const oj = {
      openText: "\u2304",
      closedText: "\u203a",
      markerDOM: null,
      domEventHandlers: {},
      foldingChanged: () => !1
    };
    class rj extends Wt.j {
      constructor(tt, jt) {
        super(), this.config = tt, this.open = jt
      }
      eq(tt) {
        return this.config == tt.config && this.open == tt.open
      }
      toDOM(tt) {
        if (this.config.markerDOM) return this.config.markerDOM(this.open);
        let jt = document.createElement("span");
        return jt.textContent = this.open ? this.config.openText : this.config.closedText, jt.title = tt.state.phrase(this.open ? "Fold line" : "Unfold line"), jt
      }
    }

    function ij() {
      let tt = {
          ...oj,
          ...arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}
        },
        jt = new rj(tt, !0),
        bt = new rj(tt, !1),
        dt = Wt.m.fromClass(class {
          constructor(tt) {
            this.from = tt.viewport.from, this.markers = this.buildMarkers(tt)
          }
          update(jt) {
            (jt.docChanged || jt.viewportChanged || jt.startState.facet(Ot) != jt.state.facet(Ot) || jt.startState.field(qj, !1) != jt.state.field(qj, !1) || nt(jt.startState) != nt(jt.state) || tt.foldingChanged(jt)) && (this.markers = this.buildMarkers(jt.view))
          }
          buildMarkers(tt) {
            let dt = new Kt.q;
            for (let qt of tt.viewportLineBlocks) {
              let Kt = Wj(tt.state, qt.from, qt.to) ? bt : At(tt.state, qt.from, qt.to) ? jt : null;
              Kt && dt.add(qt.from, qt.from, Kt)
            }
            return dt.finish()
          }
        }),
        {
          domEventHandlers: qt
        } = tt;
      return [dt, (0, Wt.C)({
        class: "cm-foldGutter",
        markers(tt) {
          var jt;
          return (null === (jt = tt.plugin(dt)) || void 0 === jt ? void 0 : jt.markers) || Kt.t.empty
        },
        initialSpacer: () => new rj(tt, !1),
        domEventHandlers: {
          ...qt,
          click: (tt, jt, bt) => {
            if (qt.click && qt.click(tt, jt, bt)) return !0;
            let dt = Wj(tt.state, jt.from, jt.to);
            if (dt) return tt.dispatch({
              effects: bj.of(dt)
            }), !0;
            let Kt = At(tt.state, jt.from, jt.to);
            return !!Kt && (tt.dispatch({
              effects: jj.of(Kt)
            }), !0)
          }
        }
      }), pj()]
    }
    const Rj = Wt.h.baseTheme({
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
    class zj {
      constructor(tt, jt) {
        let bt;

        function dt(tt) {
          let jt = Qt.e.newName();
          return (bt || (bt = Object.create(null)))["." + jt] = tt, jt
        }
        this.specs = tt;
        const qt = "string" == typeof jt.all ? jt.all : jt.all ? dt(jt.all) : void 0,
          Kt = jt.scope;
        this.scope = Kt instanceof pt ? tt => tt.prop(Ct) == Kt.data : Kt ? tt => tt == Kt : void 0, this.style = (0, Dt.f)(tt.map((tt => ({
          tag: tt.tag,
          class: tt.class || dt(Object.assign({}, tt, {
            tag: null
          }))
        }))), {
          all: qt
        }).style, this.module = bt ? new Qt.e(bt) : null, this.themeType = jt.themeType
      }
      static define(tt, jt) {
        return new zj(tt, jt || {})
      }
    }
    const lj = Kt.j.define(),
      Bj = Kt.j.define({
        combine: tt => tt.length ? [tt[0]] : null
      });

    function Yj(tt) {
      let jt = tt.facet(lj);
      return jt.length ? jt : tt.facet(Bj)
    }

    function Nj(tt, jt) {
      let bt, dt = [Oj];
      return tt instanceof zj && (tt.module && dt.push(Wt.h.styleModule.of(tt.module)), bt = tt.themeType), (null === jt || void 0 === jt ? void 0 : jt.fallback) ? dt.push(Bj.of(tt)) : bt ? dt.push(lj.computeN([Wt.h.darkTheme], (jt => jt.facet(Wt.h.darkTheme) == ("dark" == bt) ? [tt] : []))) : dt.push(lj.of(tt)), dt
    }
    class vj {
      constructor(tt) {
        this.markCache = Object.create(null), this.tree = nt(tt.state), this.Yd = this.buildDeco(tt, Yj(tt.state)), this.decoratedTo = tt.viewport.to
      }
      update(tt) {
        let jt = nt(tt.state),
          bt = Yj(tt.state),
          dt = bt != Yj(tt.startState),
          {
            viewport: qt
          } = tt.view,
          Kt = tt.changes.mapPos(this.decoratedTo, 1);
        jt.length < qt.to && !dt && jt.type == this.tree.type && Kt >= qt.to ? (this.Yd = this.Yd.map(tt.changes), this.decoratedTo = Kt) : (jt != this.tree || tt.viewportChanged || dt) && (this.tree = jt, this.Yd = this.buildDeco(tt.view, bt), this.decoratedTo = qt.to)
      }
      buildDeco(tt, jt) {
        if (!jt || !this.tree.length) return Wt.d.none;
        let bt = new Kt.q;
        for (let {
            from: dt,
            to: qt
          }
          of tt.Ijt)(0, Dt.b)(this.tree, jt, ((tt, jt, dt) => {
          bt.add(tt, jt, this.markCache[dt] || (this.markCache[dt] = Wt.d.mark({
            class: dt
          })))
        }), dt, qt);
        return bt.finish()
      }
    }
    const Oj = Kt.n.high(Wt.m.fromClass(vj, {
        Yd: tt => tt.Yd
      })),
      Sj = zj.define([{
        tag: Dt.g.meta,
        color: "#404740"
      }, {
        tag: Dt.g.link,
        textDecoration: "underline"
      }, {
        tag: Dt.g.heading,
        textDecoration: "underline",
        fontWeight: "bold"
      }, {
        tag: Dt.g.emphasis,
        fontStyle: "italic"
      }, {
        tag: Dt.g.strong,
        fontWeight: "bold"
      }, {
        tag: Dt.g.strikethrough,
        textDecoration: "line-through"
      }, {
        tag: Dt.g.keyword,
        color: "#708"
      }, {
        tag: [Dt.g.atom, Dt.g.bool, Dt.g.url, Dt.g.contentSeparator, Dt.g.labelName],
        color: "#219"
      }, {
        tag: [Dt.g.literal, Dt.g.inserted],
        color: "#164"
      }, {
        tag: [Dt.g.string, Dt.g.deleted],
        color: "#a11"
      }, {
        tag: [Dt.g.regexp, Dt.g.escape, Dt.g.special(Dt.g.string)],
        color: "#e40"
      }, {
        tag: Dt.g.definition(Dt.g.variableName),
        color: "#00f"
      }, {
        tag: Dt.g.local(Dt.g.variableName),
        color: "#30a"
      }, {
        tag: [Dt.g.typeName, Dt.g.namespace],
        color: "#085"
      }, {
        tag: Dt.g.className,
        color: "#167"
      }, {
        tag: [Dt.g.special(Dt.g.variableName), Dt.g.macroName],
        color: "#256"
      }, {
        tag: Dt.g.definition(Dt.g.propertyName),
        color: "#00c"
      }, {
        tag: Dt.g.comment,
        color: "#940"
      }, {
        tag: Dt.g.invalid,
        color: "#f00"
      }]),
      Mj = Wt.h.baseTheme({
        "&.cm-focused .cm-matchingBracket": {
          backgroundColor: "#328c8252"
        },
        "&.cm-focused .cm-nonmatchingBracket": {
          backgroundColor: "#bb555544"
        }
      }),
      Hj = 1e4,
      cj = "()[]{}",
      sj = Kt.j.define({
        combine: tt => (0, Kt.P)(tt, {
          afterCursor: !0,
          brackets: cj,
          maxScanDistance: Hj,
          renderMatch: Uj
        })
      }),
      mj = Wt.d.mark({
        class: "cm-matchingBracket"
      }),
      ej = Wt.d.mark({
        class: "cm-nonmatchingBracket"
      });

    function Uj(tt) {
      let jt = [],
        bt = tt.matched ? mj : ej;
      return jt.push(bt.range(tt.start.from, tt.start.to)), tt.end && jt.push(bt.range(tt.end.from, tt.end.to)), jt
    }

    function Gj(tt) {
      let jt = [],
        bt = tt.facet(sj);
      for (let dt of tt.selection.Dn) {
        if (!dt.empty) continue;
        let qt = gj(tt, dt.head, -1, bt) || dt.head > 0 && gj(tt, dt.head - 1, 1, bt) || bt.afterCursor && (gj(tt, dt.head, 1, bt) || dt.head < tt.doc.length && gj(tt, dt.head + 1, -1, bt));
        qt && (jt = jt.concat(bt.renderMatch(qt, tt)))
      }
      return Wt.d.set(jt, !0)
    }
    const xj = [Wt.m.fromClass(class {
      constructor(tt) {
        this.paused = !1, this.Yd = Gj(tt.state)
      }
      update(tt) {
        (tt.docChanged || tt.selectionSet || this.paused) && (tt.view.composing ? (this.Yd = this.Yd.map(tt.changes), this.paused = !0) : (this.Yd = Gj(tt.state), this.paused = !1))
      }
    }, {
      Yd: tt => tt.Yd
    }), Mj];

    function hj() {
      let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [sj.of(tt), xj]
    }
    const Zj = new qt.k;

    function Pj(tt, jt, bt) {
      let dt = tt.prop(jt < 0 ? qt.k.openedBy : qt.k.closedBy);
      if (dt) return dt;
      if (1 == tt.name.length) {
        let dt = bt.indexOf(tt.name);
        if (dt > -1 && dt % 2 == (jt < 0 ? 1 : 0)) return [bt[dt + jt]]
      }
      return null
    }

    function uj(tt) {
      let jt = tt.type.prop(Zj);
      return jt ? jt(tt.node) : tt
    }

    function gj(tt, jt, bt) {
      let dt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
        qt = dt.maxScanDistance || Hj,
        Kt = dt.brackets || cj,
        Wt = nt(tt),
        Dt = Wt.resolveInner(jt, bt);
      for (let Qt = Dt; Qt; Qt = Qt.parent) {
        let dt = Pj(Qt.type, bt, Kt);
        if (dt && Qt.from < Qt.to) {
          let qt = uj(Qt);
          if (qt && (bt > 0 ? jt >= qt.from && jt < qt.to : jt > qt.from && jt <= qt.to)) return Xj(tt, jt, bt, Qt, qt, dt, Kt)
        }
      }
      return function(tt, jt, bt, dt, qt, Kt, Wt) {
        if (bt < 0 ? !jt : jt == tt.doc.length) return null;
        let Dt = bt < 0 ? tt.sliceDoc(jt - 1, jt) : tt.sliceDoc(jt, jt + 1),
          Qt = Wt.indexOf(Dt);
        if (Qt < 0 || Qt % 2 == 0 != bt > 0) return null;
        let Ct = {
            from: bt < 0 ? jt - 1 : jt,
            to: bt > 0 ? jt + 1 : jt
          },
          Jt = tt.doc.iterRange(jt, bt > 0 ? tt.doc.length : 0),
          Vt = 0;
        for (let pt = 0; !Jt.next().done && pt <= Kt;) {
          let tt = Jt.value;
          bt < 0 && (pt += tt.length);
          let Kt = jt + pt * bt;
          for (let jt = bt > 0 ? 0 : tt.length - 1, Dt = bt > 0 ? tt.length : -1; jt != Dt; jt += bt) {
            let Dt = Wt.indexOf(tt[jt]);
            if (!(Dt < 0 || dt.resolveInner(Kt + jt, 1).type != qt))
              if (Dt % 2 == 0 == bt > 0) Vt++;
              else {
                if (1 == Vt) return {
                  start: Ct,
                  end: {
                    from: Kt + jt,
                    to: Kt + jt + 1
                  },
                  matched: Dt >> 1 == Qt >> 1
                };
                Vt--
              }
          }
          bt > 0 && (pt += tt.length)
        }
        return Jt.done ? {
          start: Ct,
          matched: !1
        } : null
      }(tt, jt, bt, Wt, Dt.type, qt, Kt)
    }

    function Xj(tt, jt, bt, dt, qt, Kt, Wt) {
      let Dt = dt.parent,
        Qt = {
          from: qt.from,
          to: qt.to
        },
        Ct = 0,
        Jt = null === Dt || void 0 === Dt ? void 0 : Dt.cursor();
      if (Jt && (bt < 0 ? Jt.childBefore(dt.from) : Jt.childAfter(dt.to)))
        do {
          if (bt < 0 ? Jt.to <= dt.from : Jt.from >= dt.to) {
            if (0 == Ct && Kt.indexOf(Jt.type.name) > -1 && Jt.from < Jt.to) {
              let tt = uj(Jt);
              return {
                start: Qt,
                end: tt ? {
                  from: tt.from,
                  to: tt.to
                } : void 0,
                matched: !0
              }
            }
            if (Pj(Jt.type, bt, Wt)) Ct++;
            else if (Pj(Jt.type, -bt, Wt)) {
              if (0 == Ct) {
                let tt = uj(Jt);
                return {
                  start: Qt,
                  end: tt && tt.from < tt.to ? {
                    from: tt.from,
                    to: tt.to
                  } : void 0,
                  matched: !1
                }
              }
              Ct--
            }
          }
        } while (bt < 0 ? Jt.prevSibling() : Jt.nextSibling());
      return {
        start: Qt,
        matched: !1
      }
    }
    const Ej = Object.create(null),
      Fj = [qt.n.none],
      yj = [],
      Lj = Object.create(null),
      kj = Object.create(null);
    for (let [Aj, tb] of [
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
      ]) kj[Aj] = wj(Ej, tb);

    function fj(tt, jt) {
      yj.indexOf(tt) > -1 || (yj.push(tt), console.warn(jt))
    }

    function wj(tt, jt) {
      let bt = [];
      for (let qt of jt.split(" ")) {
        let jt = [];
        for (let bt of qt.split(".")) {
          let dt = tt[bt] || Dt.g[bt];
          dt ? "function" == typeof dt ? jt.length ? jt = jt.map(dt) : fj(bt, `Modifier ${bt} used at start of tag`) : jt.length ? fj(bt, `Tag ${bt} used as modifier`) : jt = Array.isArray(dt) ? dt : [dt] : fj(bt, `Unknown highlighting tag ${bt}`)
        }
        for (let tt of jt) bt.push(tt)
      }
      if (!bt.length) return 0;
      let dt = jt.replace(/ /g, "_"),
        Kt = dt + " " + bt.map((tt => tt.id)),
        Wt = Lj[Kt];
      if (Wt) return Wt.id;
      let Qt = Lj[Kt] = qt.n.define({
        id: Fj.length,
        name: dt,
        props: [(0, Dt.e)({
          [dt]: bt
        })]
      });
      return Fj.push(Qt), Qt.id
    }
    Wt.f.RTL, Wt.f.LTR
  },
  53769: (tt, jt, bt) => {
    bt.d(jt, {
      e: () => Rt,
      h: () => Yt
    });
    var dt = bt(53733),
      qt = bt(53731),
      Kt = bt(53741);
    class Wt {
      constructor(tt, jt, bt) {
        this.from = tt, this.to = jt, this.diagnostic = bt
      }
    }
    class Dt {
      constructor(tt, jt, bt) {
        this.diagnostics = tt, this.panel = jt, this.selected = bt
      }
      static init(tt, jt, bt) {
        let Kt = bt.facet(lt).markerFilter;
        Kt && (tt = Kt(tt, bt));
        let Wt = tt.slice().sort(((tt, jt) => tt.from - jt.from || tt.to - jt.to)),
          Ct = new qt.q,
          Jt = [],
          Vt = 0,
          pt = bt.doc.iter(),
          It = 0,
          Tt = bt.doc.length;
        for (let qt = 0;;) {
          let tt, jt, bt = qt == Wt.length ? null : Wt[qt];
          if (!bt && !Jt.length) break;
          if (Jt.length) tt = Vt, jt = Jt.reduce(((tt, jt) => Math.min(tt, jt.to)), bt && bt.from > tt ? bt.from : 1e8);
          else {
            if (tt = bt.from, tt > Tt) break;
            jt = bt.to, Jt.push(bt), qt++
          }
          for (; qt < Wt.length;) {
            let bt = Wt[qt];
            if (bt.from != tt || !(bt.to > bt.from || bt.to == tt)) {
              jt = Math.min(bt.from, jt);
              break
            }
            Jt.push(bt), qt++, jt = Math.min(bt.to, jt)
          }
          jt = Math.min(jt, Tt);
          let Kt = !1;
          if (Jt.some((bt => bt.from == tt && (bt.to == jt || jt == Tt))) && (Kt = tt == jt, !Kt && jt - tt < 10)) {
            let bt = tt - (It + pt.value.length);
            bt > 0 && (pt.next(bt), It = tt);
            for (let dt = tt;;) {
              if (dt >= jt) {
                Kt = !0;
                break
              }
              if (!pt.lineBreak && It + pt.value.length > dt) break;
              dt = It + pt.value.length, It += pt.value.length, pt.next()
            }
          }
          let Dt = et(Jt);
          if (Kt) Ct.add(tt, tt, dt.d.widget({
            widget: new Ot(Dt),
            diagnostics: Jt.slice()
          }));
          else {
            let bt = Jt.reduce(((tt, jt) => jt.markClass ? tt + " " + jt.markClass : tt), "");
            Ct.add(tt, jt, dt.d.mark({
              class: "cm-lintRange cm-lintRange-" + Dt + bt,
              diagnostics: Jt.slice(),
              inclusiveEnd: Jt.some((tt => tt.to > jt))
            }))
          }
          if (Vt = jt, Vt == Tt) break;
          for (let dt = 0; dt < Jt.length; dt++) Jt[dt].to <= Vt && Jt.splice(dt--, 1)
        }
        let nt = Ct.finish();
        return new Dt(nt, jt, Qt(nt))
      }
    }

    function Qt(tt) {
      let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        dt = null;
      return tt.between(bt, 1e9, ((tt, bt, qt) => {
        let {
          spec: Kt
        } = qt;
        if (!(jt && Kt.diagnostics.indexOf(jt) < 0))
          if (dt) {
            if (Kt.diagnostics.indexOf(dt.diagnostic) < 0) return !1;
            dt = new Wt(dt.from, bt, dt.diagnostic)
          } else dt = new Wt(tt, bt, jt || Kt.diagnostics[0])
      })), dt
    }

    function Ct(tt, jt) {
      let bt = jt.pos,
        dt = jt.end || bt,
        qt = tt.state.facet(lt).hideOn(tt, bt, dt);
      if (null != qt) return qt;
      let Kt = tt.startState.doc.lineAt(jt.pos);
      return !(!tt.effects.some((tt => tt.is(Vt))) && !tt.changes.touchesRange(Kt.from, Math.max(Kt.to, dt)))
    }

    function Jt(tt, jt) {
      return tt.field(Tt, !1) ? jt : jt.concat(qt.B.appendConfig.of(Ut))
    }
    const Vt = qt.B.define(),
      pt = qt.B.define(),
      It = qt.B.define(),
      Tt = qt.F.define({
        create: () => new Dt(dt.d.none, null, null),
        update(tt, jt) {
          if (jt.docChanged && tt.diagnostics.size) {
            let bt = tt.diagnostics.map(jt.changes),
              dt = null,
              qt = tt.panel;
            if (tt.selected) {
              let qt = jt.changes.mapPos(tt.selected.from, 1);
              dt = Qt(bt, tt.selected.diagnostic, qt) || Qt(bt, null, qt)
            }!bt.size && qt && jt.state.facet(lt).autoPanel && (qt = null), tt = new Dt(bt, qt, dt)
          }
          for (let bt of jt.effects)
            if (bt.is(Vt)) {
              let dt = jt.state.facet(lt).autoPanel ? bt.value.length ? Mt.open : null : tt.panel;
              tt = Dt.init(bt.value, dt, jt.state)
            } else bt.is(pt) ? tt = new Dt(tt.diagnostics, bt.value ? Mt.open : null, tt.selected) : bt.is(It) && (tt = new Dt(tt.diagnostics, tt.panel, bt.value));
          return tt
        },
        provide: tt => [dt.kb.from(tt, (tt => tt.panel)), dt.h.Yd.from(tt, (tt => tt.diagnostics))]
      });
    const nt = dt.d.mark({
      class: "cm-lintRange cm-lintRange-active"
    });

    function ot(tt, jt, bt) {
      let dt, {
          diagnostics: qt
        } = tt.state.field(Tt),
        Kt = -1,
        Wt = -1;
      qt.between(jt - (bt < 0 ? 1 : 0), jt + (bt > 0 ? 1 : 0), ((tt, qt, Dt) => {
        let {
          spec: Qt
        } = Dt;
        if (jt >= tt && jt <= qt && (tt == qt || (jt > tt || bt > 0) && (jt < qt || bt < 0))) return dt = Qt.diagnostics, Kt = tt, Wt = qt, !1
      }));
      let Dt = tt.state.facet(lt).tooltipFilter;
      return dt && Dt && (dt = Dt(dt, tt.state)), dt ? {
        pos: Kt,
        end: Wt,
        above: tt.state.doc.lineAt(Kt).to < Wt,
        create: () => ({
          dom: rt(tt, dt)
        })
      } : null
    }

    function rt(tt, jt) {
      return (0, Kt.b)("ul", {
        class: "cm-tooltip-lint"
      }, jt.map((jt => vt(tt, jt, !1))))
    }
    const it = tt => {
        let jt = tt.state.field(Tt, !1);
        return !(!jt || !jt.panel) && (tt.dispatch({
          effects: pt.of(!1)
        }), !0)
      },
      Rt = [{
        key: "Mod-Shift-m",
        run: tt => {
          let jt = tt.state.field(Tt, !1);
          jt && jt.panel || tt.dispatch({
            effects: Jt(tt.state, [pt.of(!0)])
          });
          let bt = (0, dt.z)(tt, Mt.open);
          return bt && bt.dom.querySelector(".cm-panel-lint ul").focus(), !0
        },
        preventDefault: !0
      }, {
        key: "F8",
        run: tt => {
          let jt = tt.state.field(Tt, !1);
          if (!jt) return !1;
          let bt = tt.state.selection.main,
            dt = Qt(jt.diagnostics, null, bt.to + 1);
          return !(!dt && (dt = Qt(jt.diagnostics, null, 0), !dt || dt.from == bt.from && dt.to == bt.to)) && (tt.dispatch({
            selection: {
              anchor: dt.from,
              head: dt.to
            },
            scrollIntoView: !0
          }), !0)
        }
      }],
      zt = dt.m.fromClass(class {
        constructor(tt) {
          this.view = tt, this.timeout = -1, this.set = !0;
          let {
            delay: jt
          } = tt.state.facet(lt);
          this.lintTime = Date.now() + jt, this.run = this.run.bind(this), this.timeout = setTimeout(this.run, jt)
        }
        run() {
          clearTimeout(this.timeout);
          let tt = Date.now();
          if (tt < this.lintTime - 10) this.timeout = setTimeout(this.run, this.lintTime - tt);
          else {
            this.set = !1;
            let {
              state: tt
            } = this.view, {
              sources: jt
            } = tt.facet(lt);
            jt.length && function(tt, jt, bt) {
              let dt = [],
                qt = -1;
              for (let Kt of tt) Kt.then((bt => {
                dt.push(bt), clearTimeout(qt), dt.length == tt.length ? jt(dt) : qt = setTimeout((() => jt(dt)), 200)
              }), bt)
            }(jt.map((tt => Promise.resolve(tt(this.view)))), (jt => {
              this.view.state.doc == tt.doc && this.view.dispatch(function(tt, jt) {
                return {
                  effects: Jt(tt, [Vt.of(jt)])
                }
              }(this.view.state, jt.reduce(((tt, jt) => tt.concat(jt)))))
            }), (tt => {
              (0, dt.V)(this.view.state, tt)
            }))
          }
        }
        update(tt) {
          let jt = tt.state.facet(lt);
          (tt.docChanged || jt != tt.startState.facet(lt) || jt.needsRefresh && jt.needsRefresh(tt)) && (this.lintTime = Date.now() + jt.delay, this.set || (this.set = !0, this.timeout = setTimeout(this.run, jt.delay)))
        }
        force() {
          this.set && (this.lintTime = Date.now(), this.run())
        }
        destroy() {
          clearTimeout(this.timeout)
        }
      });
    const lt = qt.j.define({
      combine: tt => ({
        sources: tt.map((tt => tt.source)).filter((tt => null != tt)),
        ...(0, qt.P)(tt.map((tt => tt.config)), {
          delay: 750,
          markerFilter: null,
          tooltipFilter: null,
          needsRefresh: null,
          hideOn: () => null
        }, {
          delay: Math.max,
          markerFilter: Bt,
          tooltipFilter: Bt,
          needsRefresh: (tt, jt) => tt ? jt ? bt => tt(bt) || jt(bt) : tt : jt,
          hideOn: (tt, jt) => tt ? jt ? (bt, dt, qt) => tt(bt, dt, qt) || jt(bt, dt, qt) : tt : jt,
          autoPanel: (tt, jt) => tt || jt
        })
      })
    });

    function Bt(tt, jt) {
      return tt ? jt ? (bt, dt) => jt(tt(bt, dt), dt) : tt : jt
    }

    function Yt(tt) {
      let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      return [lt.of({
        source: tt,
        config: jt
      }), zt, Ut]
    }

    function Nt(tt) {
      let jt = [];
      if (tt) tt: for (let {
          name: bt
        }
        of tt) {
        for (let tt = 0; tt < bt.length; tt++) {
          let dt = bt[tt];
          if (/[a-zA-Z]/.test(dt) && !jt.some((tt => tt.toLowerCase() == dt.toLowerCase()))) {
            jt.push(dt);
            continue tt
          }
        }
        jt.push("")
      }
      return jt
    }

    function vt(tt, jt, bt) {
      var dt;
      let qt = bt ? Nt(jt.actions) : [];
      return (0, Kt.b)("li", {
        class: "cm-diagnostic cm-diagnostic-" + jt.severity
      }, (0, Kt.b)("span", {
        class: "cm-diagnosticText"
      }, jt.renderMessage ? jt.renderMessage(tt) : jt.message), null === (dt = jt.actions) || void 0 === dt ? void 0 : dt.map(((bt, dt) => {
        let Wt = !1,
          Dt = dt => {
            if (dt.preventDefault(), Wt) return;
            Wt = !0;
            let qt = Qt(tt.state.field(Tt).diagnostics, jt);
            qt && bt.apply(tt, qt.from, qt.to)
          },
          {
            name: Ct
          } = bt,
          Jt = qt[dt] ? Ct.indexOf(qt[dt]) : -1,
          Vt = Jt < 0 ? Ct : [Ct.slice(0, Jt), (0, Kt.b)("u", Ct.slice(Jt, Jt + 1)), Ct.slice(Jt + 1)],
          pt = bt.markClass ? " " + bt.markClass : "";
        return (0, Kt.b)("button", {
          type: "button",
          class: "cm-diagnosticAction" + pt,
          onclick: Dt,
          onmousedown: Dt,
          "aria-label": ` Action: ${Ct}${Jt<0?"":` (access key "${qt[dt]})"`}.`
        }, Vt)
      })), jt.source && (0, Kt.b)("div", {
        class: "cm-diagnosticSource"
      }, jt.source))
    }
    class Ot extends dt.o {
      constructor(tt) {
        super(), this.sev = tt
      }
      eq(tt) {
        return tt.sev == this.sev
      }
      toDOM() {
        return (0, Kt.b)("span", {
          class: "cm-lintPoint cm-lintPoint-" + this.sev
        })
      }
    }
    class St {
      constructor(tt, jt) {
        this.diagnostic = jt, this.id = "item_" + Math.floor(4294967295 * Math.random()).toString(16), this.dom = vt(tt, jt, !0), this.dom.id = this.id, this.dom.setAttribute("role", "option")
      }
    }
    class Mt {
      constructor(tt) {
        this.view = tt, this.items = [];
        this.list = (0, Kt.b)("ul", {
          tabIndex: 0,
          role: "listbox",
          "aria-label": this.view.state.phrase("Diagnostics"),
          onkeydown: jt => {
            if (!(jt.ctrlKey || jt.altKey || jt.metaKey)) {
              if (27 == jt.keyCode) it(this.view), this.view.focus();
              else if (38 == jt.keyCode || 33 == jt.keyCode) this.moveSelection((this.selectedIndex - 1 + this.items.length) % this.items.length);
              else if (40 == jt.keyCode || 34 == jt.keyCode) this.moveSelection((this.selectedIndex + 1) % this.items.length);
              else if (36 == jt.keyCode) this.moveSelection(0);
              else if (35 == jt.keyCode) this.moveSelection(this.items.length - 1);
              else if (13 == jt.keyCode) this.view.focus();
              else {
                if (!(jt.keyCode >= 65 && jt.keyCode <= 90 && this.selectedIndex >= 0)) return;
                {
                  let {
                    diagnostic: bt
                  } = this.items[this.selectedIndex], dt = Nt(bt.actions);
                  for (let qt = 0; qt < dt.length; qt++)
                    if (dt[qt].toUpperCase().charCodeAt(0) == jt.keyCode) {
                      let jt = Qt(this.view.state.field(Tt).diagnostics, bt);
                      jt && bt.actions[qt].apply(tt, jt.from, jt.to)
                    }
                }
              }
              jt.preventDefault()
            }
          },
          onclick: tt => {
            for (let jt = 0; jt < this.items.length; jt++) this.items[jt].dom.contains(tt.target) && this.moveSelection(jt)
          }
        }), this.dom = (0, Kt.b)("div", {
          class: "cm-panel-lint"
        }, this.list, (0, Kt.b)("button", {
          type: "button",
          name: "close",
          "aria-label": this.view.state.phrase("close"),
          onclick: () => it(this.view)
        }, "\xd7")), this.update()
      }
      get selectedIndex() {
        let tt = this.view.state.field(Tt).selected;
        if (!tt) return -1;
        for (let jt = 0; jt < this.items.length; jt++)
          if (this.items[jt].diagnostic == tt.diagnostic) return jt;
        return -1
      }
      update() {
        let {
          diagnostics: tt,
          selected: jt
        } = this.view.state.field(Tt), bt = 0, dt = !1, qt = null, Kt = new Set;
        for (tt.between(0, this.view.state.doc.length, ((tt, Wt, Dt) => {
            let {
              spec: Qt
            } = Dt;
            for (let Ct of Qt.diagnostics) {
              if (Kt.has(Ct)) continue;
              Kt.add(Ct);
              let tt, Wt = -1;
              for (let jt = bt; jt < this.items.length; jt++)
                if (this.items[jt].diagnostic == Ct) {
                  Wt = jt;
                  break
                } Wt < 0 ? (tt = new St(this.view, Ct), this.items.splice(bt, 0, tt), dt = !0) : (tt = this.items[Wt], Wt > bt && (this.items.splice(bt, Wt - bt), dt = !0)), jt && tt.diagnostic == jt.diagnostic ? tt.dom.hasAttribute("aria-selected") || (tt.dom.setAttribute("aria-selected", "true"), qt = tt) : tt.dom.hasAttribute("aria-selected") && tt.dom.removeAttribute("aria-selected"), bt++
            }
          })); bt < this.items.length && !(1 == this.items.length && this.items[0].diagnostic.from < 0);) dt = !0, this.items.pop();
        0 == this.items.length && (this.items.push(new St(this.view, {
          from: -1,
          to: -1,
          severity: "info",
          message: this.view.state.phrase("No diagnostics")
        })), dt = !0), qt ? (this.list.setAttribute("aria-activedescendant", qt.id), this.view.requestMeasure({
          key: this,
          read: () => ({
            sel: qt.dom.getBoundingClientRect(),
            panel: this.list.getBoundingClientRect()
          }),
          write: tt => {
            let {
              sel: jt,
              panel: bt
            } = tt, dt = bt.height / this.list.offsetHeight;
            jt.top < bt.top ? this.list.scrollTop -= (bt.top - jt.top) / dt : jt.bottom > bt.bottom && (this.list.scrollTop += (jt.bottom - bt.bottom) / dt)
          }
        })) : this.selectedIndex < 0 && this.list.removeAttribute("aria-activedescendant"), dt && this.sync()
      }
      sync() {
        let tt = this.list.firstChild;

        function jt() {
          let jt = tt;
          tt = jt.nextSibling, jt.remove()
        }
        for (let bt of this.items)
          if (bt.dom.parentNode == this.list) {
            for (; tt != bt.dom;) jt();
            tt = bt.dom.nextSibling
          } else this.list.insertBefore(bt.dom, tt);
        for (; tt;) jt()
      }
      moveSelection(tt) {
        if (this.selectedIndex < 0) return;
        let jt = Qt(this.view.state.field(Tt).diagnostics, this.items[tt].diagnostic);
        jt && this.view.dispatch({
          selection: {
            anchor: jt.from,
            head: jt.to
          },
          scrollIntoView: !0,
          effects: It.of(jt)
        })
      }
      static open(tt) {
        return new Mt(tt)
      }
    }

    function Ht(tt) {
      return `url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" ${arguments.length>1&&void 0!==arguments[1]?arguments[1]:'viewBox="0 0 40 40"'}>${encodeURIComponent(tt)}</svg>')`
    }

    function ct(tt) {
      return Ht(`<path d="m0 2.5 l2 -1.5 l1 0 l2 1.5 l1 0" stroke="${tt}" fill="none" stroke-width=".7"/>`, 'width="6" height="3"')
    }
    const st = dt.h.baseTheme({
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
        backgroundImage: ct("#d11")
      },
      ".cm-lintRange-warning": {
        backgroundImage: ct("orange")
      },
      ".cm-lintRange-info": {
        backgroundImage: ct("#999")
      },
      ".cm-lintRange-hint": {
        backgroundImage: ct("#66d")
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

    function mt(tt) {
      return "error" == tt ? 4 : "warning" == tt ? 3 : "info" == tt ? 2 : 1
    }

    function et(tt) {
      let jt = "hint",
        bt = 1;
      for (let dt of tt) {
        let tt = mt(dt.severity);
        tt > bt && (bt = tt, jt = dt.severity)
      }
      return jt
    }
    dt.j;
    const Ut = [Tt, dt.h.Yd.compute([Tt], (tt => {
      let {
        selected: jt,
        panel: bt
      } = tt.field(Tt);
      return jt && bt && jt.from != jt.to ? dt.d.set([nt.range(jt.from, jt.to)]) : dt.d.none
    })), (0, dt.M)(ot, {
      hideOn: Ct
    }), st]
  },
  53762: (tt, jt, bt) => {
    bt.d(jt, {
      e: () => At,
      g: () => rt,
      i: () => tj
    });
    var dt = bt(53733),
      qt = bt(53731),
      Kt = bt(53741);
    const Wt = "function" == typeof String.prototype.normalize ? tt => tt.normalize("NFKD") : tt => tt;
    class Dt {
      constructor(tt, jt) {
        let bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          dt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : tt.length,
          qt = arguments.length > 4 ? arguments[4] : void 0,
          Kt = arguments.length > 5 ? arguments[5] : void 0;
        this.test = Kt, this.value = {
          from: 0,
          to: 0
        }, this.done = !1, this.matches = [], this.buffer = "", this.bufferPos = 0, this.iter = tt.iterRange(bt, dt), this.bufferStart = bt, this.normalize = qt ? tt => qt(Wt(tt)) : Wt, this.query = this.normalize(jt)
      }
      peek() {
        if (this.bufferPos == this.buffer.length) {
          if (this.bufferStart += this.buffer.length, this.iter.next(), this.iter.done) return -1;
          this.bufferPos = 0, this.buffer = this.iter.value
        }
        return (0, qt.J)(this.buffer, this.bufferPos)
      }
      next() {
        for (; this.matches.length;) this.matches.pop();
        return this.nextOverlapping()
      }
      nextOverlapping() {
        for (;;) {
          let tt = this.peek();
          if (tt < 0) return this.done = !0, this;
          let jt = (0, qt.Y)(tt),
            bt = this.bufferStart + this.bufferPos;
          this.bufferPos += (0, qt.N)(tt);
          let dt = this.normalize(jt);
          if (dt.length)
            for (let qt = 0, Kt = bt;; qt++) {
              let tt = dt.charCodeAt(qt),
                Wt = this.match(tt, Kt, this.bufferPos + this.bufferStart);
              if (qt == dt.length - 1) {
                if (Wt) return this.value = Wt, this;
                break
              }
              Kt == bt && qt < jt.length && jt.charCodeAt(qt) == tt && Kt++
            }
        }
      }
      match(tt, jt, bt) {
        let dt = null;
        for (let qt = 0; qt < this.matches.length; qt += 2) {
          let jt = this.matches[qt],
            Kt = !1;
          this.query.charCodeAt(jt) == tt && (jt == this.query.length - 1 ? dt = {
            from: this.matches[qt + 1],
            to: bt
          } : (this.matches[qt]++, Kt = !0)), Kt || (this.matches.splice(qt, 2), qt -= 2)
        }
        return this.query.charCodeAt(0) == tt && (1 == this.query.length ? dt = {
          from: jt,
          to: bt
        } : this.matches.push(1, jt)), dt && this.test && !this.test(dt.from, dt.to, this.buffer, this.bufferStart) && (dt = null), dt
      }
    }
    "undefined" != typeof Symbol && (Dt.prototype[Symbol.iterator] = function() {
      return this
    });
    const Qt = {
        from: -1,
        to: -1,
        match: /.*/.exec("")
      },
      Ct = "gm" + (null == /x/.unicode ? "" : "u");
    class Jt {
      constructor(tt, jt, bt) {
        let dt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          qt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : tt.length;
        if (this.text = tt, this.to = qt, this.curLine = "", this.done = !1, this.value = Qt, /\\[sWDnr]|\n|\r|\[\^/.test(jt)) return new It(tt, jt, bt, dt, qt);
        this.re = new RegExp(jt, Ct + ((null === bt || void 0 === bt ? void 0 : bt.ignoreCase) ? "i" : "")), this.test = null === bt || void 0 === bt ? void 0 : bt.test, this.iter = tt.iter();
        let Kt = tt.lineAt(dt);
        this.curLineStart = Kt.from, this.matchPos = Tt(tt, dt), this.getLine(this.curLineStart)
      }
      getLine(tt) {
        this.iter.next(tt), this.iter.lineBreak ? this.curLine = "" : (this.curLine = this.iter.value, this.curLineStart + this.curLine.length > this.to && (this.curLine = this.curLine.slice(0, this.to - this.curLineStart)), this.iter.next())
      }
      nextLine() {
        this.curLineStart = this.curLineStart + this.curLine.length + 1, this.curLineStart > this.to ? this.curLine = "" : this.getLine(0)
      }
      next() {
        for (let tt = this.matchPos - this.curLineStart;;) {
          this.re.lastIndex = tt;
          let jt = this.matchPos <= this.to && this.re.exec(this.curLine);
          if (jt) {
            let bt = this.curLineStart + jt.index,
              dt = bt + jt[0].length;
            if (this.matchPos = Tt(this.text, dt + (bt == dt ? 1 : 0)), bt == this.curLineStart + this.curLine.length && this.nextLine(), (bt < dt || bt > this.value.to) && (!this.test || this.test(bt, dt, jt))) return this.value = {
              from: bt,
              to: dt,
              match: jt
            }, this;
            tt = this.matchPos - this.curLineStart
          } else {
            if (!(this.curLineStart + this.curLine.length < this.to)) return this.done = !0, this;
            this.nextLine(), tt = 0
          }
        }
      }
    }
    const Vt = new WeakMap;
    class pt {
      constructor(tt, jt) {
        this.from = tt, this.text = jt
      }
      get to() {
        return this.from + this.text.length
      }
      static get(tt, jt, bt) {
        let dt = Vt.get(tt);
        if (!dt || dt.from >= bt || dt.to <= jt) {
          let dt = new pt(jt, tt.sliceString(jt, bt));
          return Vt.set(tt, dt), dt
        }
        if (dt.from == jt && dt.to == bt) return dt;
        let {
          text: qt,
          from: Kt
        } = dt;
        return Kt > jt && (qt = tt.sliceString(jt, Kt) + qt, Kt = jt), dt.to < bt && (qt += tt.sliceString(dt.to, bt)), Vt.set(tt, new pt(Kt, qt)), new pt(jt, qt.slice(jt - Kt, bt - Kt))
      }
    }
    class It {
      constructor(tt, jt, bt, dt, qt) {
        this.text = tt, this.to = qt, this.done = !1, this.value = Qt, this.matchPos = Tt(tt, dt), this.re = new RegExp(jt, Ct + ((null === bt || void 0 === bt ? void 0 : bt.ignoreCase) ? "i" : "")), this.test = null === bt || void 0 === bt ? void 0 : bt.test, this.flat = pt.get(tt, dt, this.chunkEnd(dt + 5e3))
      }
      chunkEnd(tt) {
        return tt >= this.to ? this.to : this.text.lineAt(tt).to
      }
      next() {
        for (;;) {
          let tt = this.re.lastIndex = this.matchPos - this.flat.from,
            jt = this.re.exec(this.flat.text);
          if (jt && !jt[0] && jt.index == tt && (this.re.lastIndex = tt + 1, jt = this.re.exec(this.flat.text)), jt) {
            let tt = this.flat.from + jt.index,
              bt = tt + jt[0].length;
            if ((this.flat.to >= this.to || jt.index + jt[0].length <= this.flat.text.length - 10) && (!this.test || this.test(tt, bt, jt))) return this.value = {
              from: tt,
              to: bt,
              match: jt
            }, this.matchPos = Tt(this.text, bt + (tt == bt ? 1 : 0)), this
          }
          if (this.flat.to == this.to) return this.done = !0, this;
          this.flat = pt.get(this.text, this.flat.from, this.chunkEnd(this.flat.from + 2 * this.flat.text.length))
        }
      }
    }

    function Tt(tt, jt) {
      if (jt >= tt.length) return jt;
      let bt, dt = tt.lineAt(jt);
      for (; jt < dt.to && (bt = dt.text.charCodeAt(jt - dt.from)) >= 56320 && bt < 57344;) jt++;
      return jt
    }
    "undefined" != typeof Symbol && (Jt.prototype[Symbol.iterator] = It.prototype[Symbol.iterator] = function() {
      return this
    });
    const nt = {
        highlightWordAroundCursor: !1,
        minSelectionLength: 1,
        maxMatches: 100,
        wholeWords: !1
      },
      ot = qt.j.define({
        combine: tt => (0, qt.P)(tt, nt, {
          highlightWordAroundCursor: (tt, jt) => tt || jt,
          minSelectionLength: Math.min,
          maxMatches: Math.min
        })
      });

    function rt(tt) {
      let jt = [Bt, lt];
      return tt && jt.push(ot.of(tt)), jt
    }
    const it = dt.d.mark({
        class: "cm-selectionMatch"
      }),
      Rt = dt.d.mark({
        class: "cm-selectionMatch cm-selectionMatch-main"
      });

    function zt(tt, jt, bt, dt) {
      return (0 == bt || tt(jt.sliceDoc(bt - 1, bt)) != qt.d.Word) && (dt == jt.doc.length || tt(jt.sliceDoc(dt, dt + 1)) != qt.d.Word)
    }
    const lt = dt.m.fromClass(class {
        constructor(tt) {
          this.Yd = this.getDeco(tt)
        }
        update(tt) {
          (tt.selectionSet || tt.docChanged || tt.viewportChanged) && (this.Yd = this.getDeco(tt.view))
        }
        getDeco(tt) {
          let jt = tt.state.facet(ot),
            {
              state: bt
            } = tt,
            Kt = bt.selection;
          if (Kt.Dn.length > 1) return dt.d.none;
          let Wt, Qt = Kt.main,
            Ct = null;
          if (Qt.empty) {
            if (!jt.highlightWordAroundCursor) return dt.d.none;
            let tt = bt.wordAt(Qt.head);
            if (!tt) return dt.d.none;
            Ct = bt.charCategorizer(Qt.head), Wt = bt.sliceDoc(tt.from, tt.to)
          } else {
            let tt = Qt.to - Qt.from;
            if (tt < jt.minSelectionLength || tt > 200) return dt.d.none;
            if (jt.wholeWords) {
              if (Wt = bt.sliceDoc(Qt.from, Qt.to), Ct = bt.charCategorizer(Qt.head), !zt(Ct, bt, Qt.from, Qt.to) || ! function(tt, jt, bt, dt) {
                  return tt(jt.sliceDoc(bt, bt + 1)) == qt.d.Word && tt(jt.sliceDoc(dt - 1, dt)) == qt.d.Word
                }(Ct, bt, Qt.from, Qt.to)) return dt.d.none
            } else if (Wt = bt.sliceDoc(Qt.from, Qt.to), !Wt) return dt.d.none
          }
          let Jt = [];
          for (let qt of tt.Ijt) {
            let tt = new Dt(bt.doc, Wt, qt.from, qt.to);
            for (; !tt.next().done;) {
              let {
                from: qt,
                to: Kt
              } = tt.value;
              if ((!Ct || zt(Ct, bt, qt, Kt)) && (Qt.empty && qt <= Qt.from && Kt >= Qt.to ? Jt.push(Rt.range(qt, Kt)) : (qt >= Qt.to || Kt <= Qt.from) && Jt.push(it.range(qt, Kt)), Jt.length > jt.maxMatches)) return dt.d.none
            }
          }
          return dt.d.set(Jt)
        }
      }, {
        Yd: tt => tt.Yd
      }),
      Bt = dt.h.baseTheme({
        ".cm-selectionMatch": {
          backgroundColor: "#99ff7780"
        },
        ".cm-searchMatch .cm-selectionMatch": {
          backgroundColor: "transparent"
        }
      });
    const Yt = qt.j.define({
      combine: tt => (0, qt.P)(tt, {
        top: !1,
        caseSensitive: !1,
        literal: !1,
        regexp: !1,
        wholeWord: !1,
        createPanel: tt => new jj(tt),
        scrollToMatch: tt => dt.h.scrollIntoView(tt)
      })
    });
    class Nt {
      constructor(tt) {
        this.search = tt.search, this.caseSensitive = !!tt.caseSensitive, this.literal = !!tt.literal, this.regexp = !!tt.regexp, this.replace = tt.replace || "", this.valid = !!this.search && (!this.regexp || function(tt) {
          try {
            return new RegExp(tt, Ct), !0
          } catch (jt) {
            return !1
          }
        }(this.search)), this.unquoted = this.unquote(this.search), this.wholeWord = !!tt.wholeWord, this.test = tt.test
      }
      unquote(tt) {
        return this.literal ? tt : tt.replace(/\\([nrt\\])/g, ((tt, jt) => "n" == jt ? "\n" : "r" == jt ? "\r" : "t" == jt ? "\t" : "\\"))
      }
      eq(tt) {
        return this.search == tt.search && this.replace == tt.replace && this.caseSensitive == tt.caseSensitive && this.regexp == tt.regexp && this.wholeWord == tt.wholeWord && this.test == tt.test
      }
      create() {
        return this.regexp ? new st(this) : new St(this)
      }
      getCursor(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          bt = arguments.length > 2 ? arguments[2] : void 0,
          dt = tt.doc ? tt : qt.h.create({
            doc: tt
          });
        return null == bt && (bt = dt.doc.length), this.regexp ? Mt(this, dt, jt, bt) : Ot(this, dt, jt, bt)
      }
    }
    class vt {
      constructor(tt) {
        this.spec = tt
      }
    }

    function Ot(tt, jt, bt, dt) {
      let Kt;
      var Wt, Qt;
      return tt.wholeWord && (Wt = jt.doc, Qt = jt.charCategorizer(jt.selection.main.head), Kt = (tt, jt, bt, dt) => ((dt > tt || dt + bt.length < jt) && (dt = Math.max(0, tt - 2), bt = Wt.sliceString(dt, Math.min(Wt.length, jt + 2))), (Qt(Ht(bt, tt - dt)) != qt.d.Word || Qt(ct(bt, tt - dt)) != qt.d.Word) && (Qt(ct(bt, jt - dt)) != qt.d.Word || Qt(Ht(bt, jt - dt)) != qt.d.Word))), tt.test && (Kt = function(tt, jt, bt) {
        return (dt, qt, Kt, Wt) => {
          if (bt && !bt(dt, qt, Kt, Wt)) return !1;
          let Dt = dt >= Wt && qt <= Wt + Kt.length ? Kt.slice(dt - Wt, qt - Wt) : jt.doc.sliceString(dt, qt);
          return tt(Dt, jt, dt, qt)
        }
      }(tt.test, jt, Kt)), new Dt(jt.doc, tt.unquoted, bt, dt, tt.caseSensitive ? void 0 : tt => tt.toLowerCase(), Kt)
    }
    class St extends vt {
      constructor(tt) {
        super(tt)
      }
      nextMatch(tt, jt, bt) {
        let dt = Ot(this.spec, tt, bt, tt.doc.length).nextOverlapping();
        if (dt.done) {
          let bt = Math.min(tt.doc.length, jt + this.spec.unquoted.length);
          dt = Ot(this.spec, tt, 0, bt).nextOverlapping()
        }
        return dt.done || dt.value.from == jt && dt.value.to == bt ? null : dt.value
      }
      prevMatchInRange(tt, jt, bt) {
        for (let dt = bt;;) {
          let bt = Math.max(jt, dt - 1e4 - this.spec.unquoted.length),
            qt = Ot(this.spec, tt, bt, dt),
            Kt = null;
          for (; !qt.nextOverlapping().done;) Kt = qt.value;
          if (Kt) return Kt;
          if (bt == jt) return null;
          dt -= 1e4
        }
      }
      prevMatch(tt, jt, bt) {
        let dt = this.prevMatchInRange(tt, 0, jt);
        return dt || (dt = this.prevMatchInRange(tt, Math.max(0, bt - this.spec.unquoted.length), tt.doc.length)), !dt || dt.from == jt && dt.to == bt ? null : dt
      }
      getReplacement(tt) {
        return this.spec.unquote(this.spec.replace)
      }
      matchAll(tt, jt) {
        let bt = Ot(this.spec, tt, 0, tt.doc.length),
          dt = [];
        for (; !bt.next().done;) {
          if (dt.length >= jt) return null;
          dt.push(bt.value)
        }
        return dt
      }
      highlight(tt, jt, bt, dt) {
        let qt = Ot(this.spec, tt, Math.max(0, jt - this.spec.unquoted.length), Math.min(bt + this.spec.unquoted.length, tt.doc.length));
        for (; !qt.next().done;) dt(qt.value.from, qt.value.to)
      }
    }

    function Mt(tt, jt, bt, dt) {
      let Kt;
      var Wt;
      return tt.wholeWord && (Wt = jt.charCategorizer(jt.selection.main.head), Kt = (tt, jt, bt) => !bt[0].length || (Wt(Ht(bt.input, bt.index)) != qt.d.Word || Wt(ct(bt.input, bt.index)) != qt.d.Word) && (Wt(ct(bt.input, bt.index + bt[0].length)) != qt.d.Word || Wt(Ht(bt.input, bt.index + bt[0].length)) != qt.d.Word)), tt.test && (Kt = function(tt, jt, bt) {
        return (dt, qt, Kt) => (!bt || bt(dt, qt, Kt)) && tt(Kt[0], jt, dt, qt)
      }(tt.test, jt, Kt)), new Jt(jt.doc, tt.search, {
        ignoreCase: !tt.caseSensitive,
        test: Kt
      }, bt, dt)
    }

    function Ht(tt, jt) {
      return tt.slice((0, qt.S)(tt, jt, !1), jt)
    }

    function ct(tt, jt) {
      return tt.slice(jt, (0, qt.S)(tt, jt))
    }
    class st extends vt {
      nextMatch(tt, jt, bt) {
        let dt = Mt(this.spec, tt, bt, tt.doc.length).next();
        return dt.done && (dt = Mt(this.spec, tt, 0, jt).next()), dt.done ? null : dt.value
      }
      prevMatchInRange(tt, jt, bt) {
        for (let dt = 1;; dt++) {
          let qt = Math.max(jt, bt - 1e4 * dt),
            Kt = Mt(this.spec, tt, qt, bt),
            Wt = null;
          for (; !Kt.next().done;) Wt = Kt.value;
          if (Wt && (qt == jt || Wt.from > qt + 10)) return Wt;
          if (qt == jt) return null
        }
      }
      prevMatch(tt, jt, bt) {
        return this.prevMatchInRange(tt, 0, jt) || this.prevMatchInRange(tt, bt, tt.doc.length)
      }
      getReplacement(tt) {
        return this.spec.unquote(this.spec.replace).replace(/\$([$&]|\d+)/g, ((jt, bt) => {
          if ("&" == bt) return tt.match[0];
          if ("$" == bt) return "$";
          for (let dt = bt.length; dt > 0; dt--) {
            let jt = +bt.slice(0, dt);
            if (jt > 0 && jt < tt.match.length) return tt.match[jt] + bt.slice(dt)
          }
          return jt
        }))
      }
      matchAll(tt, jt) {
        let bt = Mt(this.spec, tt, 0, tt.doc.length),
          dt = [];
        for (; !bt.next().done;) {
          if (dt.length >= jt) return null;
          dt.push(bt.value)
        }
        return dt
      }
      highlight(tt, jt, bt, dt) {
        let qt = Mt(this.spec, tt, Math.max(0, jt - 250), Math.min(bt + 250, tt.doc.length));
        for (; !qt.next().done;) dt(qt.value.from, qt.value.to)
      }
    }
    const mt = qt.B.define(),
      et = qt.B.define(),
      Ut = qt.F.define({
        create: tt => new Gt(Lt(tt).create(), null),
        update(tt, jt) {
          for (let bt of jt.effects) bt.is(mt) ? tt = new Gt(bt.value.create(), tt.panel) : bt.is(et) && (tt = new Gt(tt.query, bt.value ? yt : null));
          return tt
        },
        provide: tt => dt.kb.from(tt, (tt => tt.panel))
      });
    class Gt {
      constructor(tt, jt) {
        this.query = tt, this.panel = jt
      }
    }
    const xt = dt.d.mark({
        class: "cm-searchMatch"
      }),
      ht = dt.d.mark({
        class: "cm-searchMatch cm-searchMatch-selected"
      }),
      Zt = dt.m.fromClass(class {
        constructor(tt) {
          this.view = tt, this.Yd = this.highlight(tt.state.field(Ut))
        }
        update(tt) {
          let jt = tt.state.field(Ut);
          (jt != tt.startState.field(Ut) || tt.docChanged || tt.selectionSet || tt.viewportChanged) && (this.Yd = this.highlight(jt))
        }
        highlight(tt) {
          let {
            query: jt,
            panel: bt
          } = tt;
          if (!bt || !jt.spec.valid) return dt.d.none;
          let {
            view: Kt
          } = this, Wt = new qt.q;
          for (let dt = 0, qt = Kt.Ijt, Dt = qt.length; dt < Dt; dt++) {
            let {
              from: tt,
              to: bt
            } = qt[dt];
            for (; dt < Dt - 1 && bt > qt[dt + 1].from - 500;) bt = qt[++dt].to;
            jt.highlight(Kt.state, tt, bt, ((tt, jt) => {
              let bt = Kt.state.selection.Dn.some((bt => bt.from == tt && bt.to == jt));
              Wt.add(tt, jt, bt ? ht : xt)
            }))
          }
          return Wt.finish()
        }
      }, {
        Yd: tt => tt.Yd
      });

    function Pt(tt) {
      return jt => {
        let bt = jt.state.field(Ut, !1);
        return bt && bt.query.spec.valid ? tt(jt, bt) : wt(jt)
      }
    }
    const ut = Pt(((tt, jt) => {
        let {
          query: bt
        } = jt, {
          to: dt
        } = tt.state.selection.main, Kt = bt.nextMatch(tt.state, dt, dt);
        if (!Kt) return !1;
        let Wt = qt.e.single(Kt.from, Kt.to),
          Dt = tt.state.facet(Yt);
        return tt.dispatch({
          selection: Wt,
          effects: [Kj(tt, Kt), Dt.scrollToMatch(Wt.main, tt)],
          userEvent: "select.search"
        }), ft(tt), !0
      })),
      gt = Pt(((tt, jt) => {
        let {
          query: bt
        } = jt, {
          state: dt
        } = tt, {
          from: Kt
        } = dt.selection.main, Wt = bt.prevMatch(dt, Kt, Kt);
        if (!Wt) return !1;
        let Dt = qt.e.single(Wt.from, Wt.to),
          Qt = tt.state.facet(Yt);
        return tt.dispatch({
          selection: Dt,
          effects: [Kj(tt, Wt), Qt.scrollToMatch(Dt.main, tt)],
          userEvent: "select.search"
        }), ft(tt), !0
      })),
      Xt = Pt(((tt, jt) => {
        let {
          query: bt
        } = jt, dt = bt.matchAll(tt.state, 1e3);
        return !(!dt || !dt.length) && (tt.dispatch({
          selection: qt.e.create(dt.map((tt => qt.e.range(tt.from, tt.to)))),
          userEvent: "select.search.matches"
        }), !0)
      })),
      Et = Pt(((tt, jt) => {
        let {
          query: bt
        } = jt, {
          state: Kt
        } = tt, {
          from: Wt,
          to: Dt
        } = Kt.selection.main;
        if (Kt.readOnly) return !1;
        let Qt = bt.nextMatch(Kt, Wt, Wt);
        if (!Qt) return !1;
        let Ct, Jt, Vt = Qt,
          pt = [],
          It = [];
        Vt.from == Wt && Vt.to == Dt && (Jt = Kt.toText(bt.getReplacement(Vt)), pt.push({
          from: Vt.from,
          to: Vt.to,
          insert: Jt
        }), Vt = bt.nextMatch(Kt, Vt.from, Vt.to), It.push(dt.h.announce.of(Kt.phrase("replaced match on line $", Kt.doc.lineAt(Wt).number) + ".")));
        let Tt = tt.state.changes(pt);
        return Vt && (Ct = qt.e.single(Vt.from, Vt.to).map(Tt), It.push(Kj(tt, Vt)), It.push(Kt.facet(Yt).scrollToMatch(Ct.main, tt))), tt.dispatch({
          changes: Tt,
          selection: Ct,
          effects: It,
          userEvent: "input.replace"
        }), !0
      })),
      Ft = Pt(((tt, jt) => {
        let {
          query: bt
        } = jt;
        if (tt.state.readOnly) return !1;
        let qt = bt.matchAll(tt.state, 1e9).map((tt => {
          let {
            from: jt,
            to: dt
          } = tt;
          return {
            from: jt,
            to: dt,
            insert: bt.getReplacement(tt)
          }
        }));
        if (!qt.length) return !1;
        let Kt = tt.state.phrase("replaced $ matches", qt.length) + ".";
        return tt.dispatch({
          changes: qt,
          effects: dt.h.announce.of(Kt),
          userEvent: "input.replace.all"
        }), !0
      }));

    function yt(tt) {
      return tt.state.facet(Yt).createPanel(tt)
    }

    function Lt(tt, jt) {
      var bt, dt, qt, Kt, Wt;
      let Dt = tt.selection.main,
        Qt = Dt.empty || Dt.to > Dt.from + 100 ? "" : tt.sliceDoc(Dt.from, Dt.to);
      if (jt && !Qt) return jt;
      let Ct = tt.facet(Yt);
      return new Nt({
        search: (null !== (bt = null === jt || void 0 === jt ? void 0 : jt.literal) && void 0 !== bt ? bt : Ct.literal) ? Qt : Qt.replace(/\n/g, "\\n"),
        caseSensitive: null !== (dt = null === jt || void 0 === jt ? void 0 : jt.caseSensitive) && void 0 !== dt ? dt : Ct.caseSensitive,
        literal: null !== (qt = null === jt || void 0 === jt ? void 0 : jt.literal) && void 0 !== qt ? qt : Ct.literal,
        regexp: null !== (Kt = null === jt || void 0 === jt ? void 0 : jt.regexp) && void 0 !== Kt ? Kt : Ct.regexp,
        wholeWord: null !== (Wt = null === jt || void 0 === jt ? void 0 : jt.wholeWord) && void 0 !== Wt ? Wt : Ct.wholeWord
      })
    }

    function kt(tt) {
      let jt = (0, dt.z)(tt, yt);
      return jt && jt.dom.querySelector("[main-field]")
    }

    function ft(tt) {
      let jt = kt(tt);
      jt && jt == tt.root.activeElement && jt.select()
    }
    const wt = tt => {
        let jt = tt.state.field(Ut, !1);
        if (jt && jt.panel) {
          let bt = kt(tt);
          if (bt && bt != tt.root.activeElement) {
            let dt = Lt(tt.state, jt.query.spec);
            dt.valid && tt.dispatch({
              effects: mt.of(dt)
            }), bt.focus(), bt.select()
          }
        } else tt.dispatch({
          effects: [et.of(!0), jt ? mt.of(Lt(tt.state, jt.query.spec)) : qt.B.appendConfig.of(Dj)]
        });
        return !0
      },
      At = tt => {
        let jt = tt.state.field(Ut, !1);
        if (!jt || !jt.panel) return !1;
        let bt = (0, dt.z)(tt, yt);
        return bt && bt.dom.contains(tt.root.activeElement) && tt.focus(), tt.dispatch({
          effects: et.of(!1)
        }), !0
      },
      tj = [{
        key: "Mod-f",
        run: wt,
        scope: "editor search-panel"
      }, {
        key: "F3",
        run: ut,
        shift: gt,
        scope: "editor search-panel",
        preventDefault: !0
      }, {
        key: "Mod-g",
        run: ut,
        shift: gt,
        scope: "editor search-panel",
        preventDefault: !0
      }, {
        key: "Escape",
        run: At,
        scope: "editor search-panel"
      }, {
        key: "Mod-Shift-l",
        run: tt => {
          let {
            state: jt,
            dispatch: bt
          } = tt, dt = jt.selection;
          if (dt.Dn.length > 1 || dt.main.empty) return !1;
          let {
            from: Kt,
            to: Wt
          } = dt.main, Qt = [], Ct = 0;
          for (let Jt = new Dt(jt.doc, jt.sliceDoc(Kt, Wt)); !Jt.next().done;) {
            if (Qt.length > 1e3) return !1;
            Jt.value.from == Kt && (Ct = Qt.length), Qt.push(qt.e.range(Jt.value.from, Jt.value.to))
          }
          return bt(jt.update({
            selection: qt.e.create(Qt, Ct),
            userEvent: "select.search.matches"
          })), !0
        }
      }, {
        key: "Mod-Alt-g",
        run: tt => {
          let {
            state: jt
          } = tt, bt = String(jt.doc.lineAt(tt.state.selection.main.head).number), {
            close: Kt,
            result: Wt
          } = (0, dt.gb)(tt, {
            label: jt.phrase("Go to line"),
            input: {
              type: "text",
              name: "line",
              value: bt
            },
            focus: !0,
            submitLabel: jt.phrase("go")
          });
          return Wt.then((bt => {
            let Wt = bt && /^([+-])?(\d+)?(:\d+)?(%)?$/.exec(bt.elements.line.value);
            if (!Wt) return void tt.dispatch({
              effects: Kt
            });
            let Dt = jt.doc.lineAt(jt.selection.main.head),
              [, Qt, Ct, Jt, Vt] = Wt,
              pt = Jt ? +Jt.slice(1) : 0,
              It = Ct ? +Ct : Dt.number;
            if (Ct && Vt) {
              let tt = It / 100;
              Qt && (tt = tt * ("-" == Qt ? -1 : 1) + Dt.number / jt.doc.lines), It = Math.round(jt.doc.lines * tt)
            } else Ct && Qt && (It = It * ("-" == Qt ? -1 : 1) + Dt.number);
            let Tt = jt.doc.line(Math.max(1, Math.min(jt.doc.lines, It))),
              nt = qt.e.cursor(Tt.from + Math.max(0, Math.min(pt, Tt.length)));
            tt.dispatch({
              effects: [Kt, dt.h.scrollIntoView(nt.from, {
                y: "center"
              })],
              selection: nt
            })
          })), !0
        }
      }, {
        key: "Mod-d",
        run: tt => {
          let {
            state: jt,
            dispatch: bt
          } = tt, {
            Dn: Kt
          } = jt.selection;
          if (Kt.some((tt => tt.from === tt.to))) return (tt => {
            let {
              state: jt,
              dispatch: bt
            } = tt, {
              selection: dt
            } = jt, Kt = qt.e.create(dt.Dn.map((tt => jt.wordAt(tt.head) || qt.e.cursor(tt.head))), dt.mainIndex);
            return !Kt.eq(dt) && (bt(jt.update({
              selection: Kt
            })), !0)
          })({
            state: jt,
            dispatch: bt
          });
          let Wt = jt.sliceDoc(Kt[0].from, Kt[0].to);
          if (jt.selection.Dn.some((tt => jt.sliceDoc(tt.from, tt.to) != Wt))) return !1;
          let Qt = function(tt, jt) {
            let {
              main: bt,
              Dn: dt
            } = tt.selection, qt = tt.wordAt(bt.head), Kt = qt && qt.from == bt.from && qt.to == bt.to;
            for (let Wt = !1, Qt = new Dt(tt.doc, jt, dt[dt.length - 1].to);;) {
              if (Qt.next(), !Qt.done) {
                if (Wt && dt.some((tt => tt.from == Qt.value.from))) continue;
                if (Kt) {
                  let jt = tt.wordAt(Qt.value.from);
                  if (!jt || jt.from != Qt.value.from || jt.to != Qt.value.to) continue
                }
                return Qt.value
              }
              if (Wt) return null;
              Qt = new Dt(tt.doc, jt, 0, Math.max(0, dt[dt.length - 1].from - 1)), Wt = !0
            }
          }(jt, Wt);
          return !!Qt && (bt(jt.update({
            selection: jt.selection.addRange(qt.e.range(Qt.from, Qt.to), !1),
            effects: dt.h.scrollIntoView(Qt.to)
          })), !0)
        },
        preventDefault: !0
      }];
    class jj {
      constructor(tt) {
        this.view = tt;
        let jt = this.query = tt.state.field(Ut).query.spec;

        function bt(tt, jt, bt) {
          return (0, Kt.b)("button", {
            class: "cm-button",
            name: tt,
            onclick: jt,
            type: "button"
          }, bt)
        }
        this.commit = this.commit.bind(this), this.searchField = (0, Kt.b)("input", {
          value: jt.search,
          placeholder: bj(tt, "Find"),
          "aria-label": bj(tt, "Find"),
          class: "cm-textfield",
          name: "search",
          form: "",
          "main-field": "true",
          onchange: this.commit,
          onkeyup: this.commit
        }), this.replaceField = (0, Kt.b)("input", {
          value: jt.replace,
          placeholder: bj(tt, "Replace"),
          "aria-label": bj(tt, "Replace"),
          class: "cm-textfield",
          name: "replace",
          form: "",
          onchange: this.commit,
          onkeyup: this.commit
        }), this.caseField = (0, Kt.b)("input", {
          type: "checkbox",
          name: "case",
          form: "",
          checked: jt.caseSensitive,
          onchange: this.commit
        }), this.reField = (0, Kt.b)("input", {
          type: "checkbox",
          name: "re",
          form: "",
          checked: jt.regexp,
          onchange: this.commit
        }), this.wordField = (0, Kt.b)("input", {
          type: "checkbox",
          name: "word",
          form: "",
          checked: jt.wholeWord,
          onchange: this.commit
        }), this.dom = (0, Kt.b)("div", {
          onkeydown: tt => this.keydown(tt),
          class: "cm-search"
        }, [this.searchField, bt("next", (() => ut(tt)), [bj(tt, "next")]), bt("prev", (() => gt(tt)), [bj(tt, "previous")]), bt("select", (() => Xt(tt)), [bj(tt, "all")]), (0, Kt.b)("label", null, [this.caseField, bj(tt, "match case")]), (0, Kt.b)("label", null, [this.reField, bj(tt, "regexp")]), (0, Kt.b)("label", null, [this.wordField, bj(tt, "by word")]), ...tt.state.readOnly ? [] : [(0, Kt.b)("br"), this.replaceField, bt("replace", (() => Et(tt)), [bj(tt, "replace")]), bt("replaceAll", (() => Ft(tt)), [bj(tt, "replace all")])], (0, Kt.b)("button", {
          name: "close",
          onclick: () => At(tt),
          "aria-label": bj(tt, "close"),
          type: "button"
        }, ["\xd7"])])
      }
      commit() {
        let tt = new Nt({
          search: this.searchField.value,
          caseSensitive: this.caseField.checked,
          regexp: this.reField.checked,
          wholeWord: this.wordField.checked,
          replace: this.replaceField.value
        });
        tt.eq(this.query) || (this.query = tt, this.view.dispatch({
          effects: mt.of(tt)
        }))
      }
      keydown(tt) {
        (0, dt.db)(this.view, tt, "search-panel") ? tt.preventDefault(): 13 == tt.keyCode && tt.target == this.searchField ? (tt.preventDefault(), (tt.shiftKey ? gt : ut)(this.view)) : 13 == tt.keyCode && tt.target == this.replaceField && (tt.preventDefault(), Et(this.view))
      }
      update(tt) {
        for (let jt of tt.transactions)
          for (let tt of jt.effects) tt.is(mt) && !tt.value.eq(this.query) && this.setQuery(tt.value)
      }
      setQuery(tt) {
        this.query = tt, this.searchField.value = tt.search, this.replaceField.value = tt.replace, this.caseField.checked = tt.caseSensitive, this.reField.checked = tt.regexp, this.wordField.checked = tt.wholeWord
      }
      mount() {
        this.searchField.select()
      }
      get pos() {
        return 80
      }
      get top() {
        return this.view.state.facet(Yt).top
      }
    }

    function bj(tt, jt) {
      return tt.state.phrase(jt)
    }
    const dj = 30,
      qj = /[\s\.,:;?!]/;

    function Kj(tt, jt) {
      let {
        from: bt,
        to: qt
      } = jt, Kt = tt.state.doc.lineAt(bt), Wt = tt.state.doc.lineAt(qt).to, Dt = Math.max(Kt.from, bt - dj), Qt = Math.min(Wt, qt + dj), Ct = tt.state.sliceDoc(Dt, Qt);
      if (Dt != Kt.from)
        for (let dt = 0; dt < dj; dt++)
          if (!qj.test(Ct[dt + 1]) && qj.test(Ct[dt])) {
            Ct = Ct.slice(dt);
            break
          } if (Qt != Wt)
        for (let dt = Ct.length - 1; dt > Ct.length - dj; dt--)
          if (!qj.test(Ct[dt - 1]) && qj.test(Ct[dt])) {
            Ct = Ct.slice(0, dt);
            break
          } return dt.h.announce.of(`${tt.state.phrase("current match")}. ${Ct} ${tt.state.phrase("on line")} ${Kt.number}.`)
    }
    const Wj = dt.h.baseTheme({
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
      Dj = [Ut, qt.n.low(Zt), Wj]
  },
  53733: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => st,
      f: () => Cj,
      h: () => Sq,
      j: () => aW,
      m: () => fj,
      o: () => Ht,
      r: () => cK,
      u: () => Aq,
      x: () => aK,
      z: () => AK,
      B: () => kK,
      C: () => pW,
      J: () => RK,
      G: () => sW,
      K: () => nK,
      M: () => LK,
      O: () => Gq,
      R: () => SW,
      V: () => Fj,
      Y: () => YK,
      $: () => SK,
      db: () => Zq,
      gb: () => qW,
      kb: () => dW,
      ob: () => uK
    });
    for (var dt = bt(53731), qt = bt(53736), Kt = {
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
      }, Wt = {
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
      }, Dt = "undefined" != typeof navigator && /Mac/.test(navigator.platform), Qt = "undefined" != typeof navigator && /MSIE \d|Trident\/(?:[7-9]|\d{2,})\..*rv:(\d+)/.exec(navigator.userAgent), Ct = 0; Ct < 10; Ct++) Kt[48 + Ct] = Kt[96 + Ct] = String(Ct);
    for (Ct = 1; Ct <= 24; Ct++) Kt[Ct + 111] = "F" + Ct;
    for (Ct = 65; Ct <= 90; Ct++) Kt[Ct] = String.fromCharCode(Ct + 32), Wt[Ct] = String.fromCharCode(Ct);
    for (var Jt in Kt) Wt.hasOwnProperty(Jt) || (Wt[Jt] = Kt[Jt]);
    var Vt = bt(53741);
    let pt = "undefined" != typeof navigator ? navigator : {
        userAgent: "",
        vendor: "",
        platform: ""
      },
      It = "undefined" != typeof document ? document : {
        documentElement: {
          style: {}
        }
      };
    const Tt = /Edge\/(\d+)/.exec(pt.userAgent),
      nt = /MSIE \d/.test(pt.userAgent),
      ot = /Trident\/(?:[7-9]|\d{2,})\..*rv:(\d+)/.exec(pt.userAgent),
      rt = !!(nt || ot || Tt),
      it = !rt && /gecko\/(\d+)/i.test(pt.userAgent),
      Rt = !rt && /Chrome\/(\d+)/.exec(pt.userAgent),
      zt = "webkitFontSmoothing" in It.documentElement.style,
      lt = !rt && /Apple Computer/.test(pt.vendor),
      Bt = lt && (/Mobile\/\w+/.test(pt.userAgent) || pt.maxTouchPoints > 2);
    var Yt = {
      mac: Bt || /Mac/.test(pt.platform),
      windows: /Win/.test(pt.platform),
      linux: /Linux|X11/.test(pt.platform),
      ie: rt,
      ie_version: nt ? It.documentMode || 6 : ot ? +ot[1] : Tt ? +Tt[1] : 0,
      gecko: it,
      gecko_version: it ? +(/Firefox\/(\d+)/.exec(pt.userAgent) || [0, 0])[1] : 0,
      chrome: !!Rt,
      chrome_version: Rt ? +Rt[1] : 0,
      ios: Bt,
      android: /Android\b/.test(pt.userAgent),
      webkit: zt,
      webkit_version: zt ? +(/\bAppleWebKit\/(\d+)/.exec(pt.userAgent) || [0, 0])[1] : 0,
      safari: lt,
      safari_version: lt ? +(/\bVersion\/(\d+(\.\d+)?)/.exec(pt.userAgent) || [0, 0])[1] : 0,
      tabSize: null != It.documentElement.style.tabSize ? "tab-size" : "-moz-tab-size"
    };

    function Nt(tt, jt) {
      for (let bt in tt) "class" == bt && jt.class ? jt.class += " " + tt.class : "style" == bt && jt.style ? jt.style += ";" + tt.style : jt[bt] = tt[bt];
      return jt
    }
    const vt = Object.create(null);

    function Ot(tt, jt, bt) {
      if (tt == jt) return !0;
      tt || (tt = vt), jt || (jt = vt);
      let dt = Object.keys(tt),
        qt = Object.keys(jt);
      if (dt.length - (bt && dt.indexOf(bt) > -1 ? 1 : 0) != qt.length - (bt && qt.indexOf(bt) > -1 ? 1 : 0)) return !1;
      for (let Kt of dt)
        if (Kt != bt && (-1 == qt.indexOf(Kt) || tt[Kt] !== jt[Kt])) return !1;
      return !0
    }

    function St(tt, jt, bt) {
      let dt = !1;
      if (jt)
        for (let qt in jt) bt && qt in bt || (dt = !0, "style" == qt ? tt.style.cssText = "" : tt.removeAttribute(qt));
      if (bt)
        for (let qt in bt) jt && jt[qt] == bt[qt] || (dt = !0, "style" == qt ? tt.style.cssText = bt[qt] : tt.setAttribute(qt, bt[qt]));
      return dt
    }

    function Mt(tt) {
      let jt = Object.create(null);
      for (let bt = 0; bt < tt.attributes.length; bt++) {
        let dt = tt.attributes[bt];
        jt[dt.name] = dt.value
      }
      return jt
    }
    class Ht {
      eq(tt) {
        return !1
      }
      updateDOM(tt, jt, bt) {
        return !1
      }
      compare(tt) {
        return this == tt || this.constructor == tt.constructor && this.eq(tt)
      }
      get estimatedHeight() {
        return -1
      }
      get lineBreaks() {
        return 0
      }
      ignoreEvent(tt) {
        return !0
      }
      coordsAt(tt, jt, bt) {
        return null
      }
      get isHidden() {
        return !1
      }
      get editable() {
        return !1
      }
      destroy(tt) {}
    }
    var ct = function(tt) {
      return tt[tt.Text = 0] = "Text", tt[tt.WidgetBefore = 1] = "WidgetBefore", tt[tt.WidgetAfter = 2] = "WidgetAfter", tt[tt.WidgetRange = 3] = "WidgetRange", tt
    }(ct || (ct = {}));
    class st extends dt.x {
      constructor(tt, jt, bt, dt) {
        super(), this.startSide = tt, this.endSide = jt, this.widget = bt, this.spec = dt
      }
      get heightRelevant() {
        return !1
      }
      static mark(tt) {
        return new mt(tt)
      }
      static widget(tt) {
        let jt = Math.max(-1e4, Math.min(1e4, tt.side || 0)),
          bt = !!tt.block;
        return jt += bt && !tt.inlineOrder ? jt > 0 ? 3e8 : -4e8 : jt > 0 ? 1e8 : -1e8, new Ut(tt, jt, jt, bt, tt.widget || null, !1)
      }
      static replace(tt) {
        let jt, bt, dt = !!tt.block;
        if (tt.isBlockGap) jt = -5e8, bt = 4e8;
        else {
          let {
            start: qt,
            end: Kt
          } = Gt(tt, dt);
          jt = (qt ? dt ? -3e8 : -1 : 5e8) - 1, bt = 1 + (Kt ? dt ? 2e8 : 1 : -6e8)
        }
        return new Ut(tt, jt, bt, dt, tt.widget || null, !0)
      }
      static line(tt) {
        return new et(tt)
      }
      static set(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return dt.t.of(tt, jt)
      }
      hasHeight() {
        return !!this.widget && this.widget.estimatedHeight > -1
      }
    }
    st.none = dt.t.empty;
    class mt extends st {
      constructor(tt) {
        let {
          start: jt,
          end: bt
        } = Gt(tt);
        super(jt ? -1 : 5e8, bt ? 1 : -6e8, null, tt), this.tagName = tt.tagName || "span", this.attrs = tt.class && tt.attributes ? Nt(tt.attributes, {
          class: tt.class
        }) : tt.class ? {
          class: tt.class
        } : tt.attributes || vt
      }
      eq(tt) {
        return this == tt || tt instanceof mt && this.tagName == tt.tagName && Ot(this.attrs, tt.attrs)
      }
      range(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : tt;
        if (tt >= jt) throw new RangeError("Mark decorations may not be empty");
        return super.range(tt, jt)
      }
    }
    mt.prototype.point = !1;
    class et extends st {
      constructor(tt) {
        super(-2e8, -2e8, null, tt)
      }
      eq(tt) {
        return tt instanceof et && this.spec.class == tt.spec.class && Ot(this.spec.attributes, tt.spec.attributes)
      }
      range(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : tt;
        if (jt != tt) throw new RangeError("Line decoration ranges must be zero-length");
        return super.range(tt, jt)
      }
    }
    et.prototype.mapMode = dt.l.TrackBefore, et.prototype.point = !0;
    class Ut extends st {
      constructor(tt, jt, bt, qt, Kt, Wt) {
        super(jt, bt, Kt, tt), this.block = qt, this.isReplace = Wt, this.mapMode = qt ? jt <= 0 ? dt.l.TrackBefore : dt.l.TrackAfter : dt.l.TrackDel
      }
      get type() {
        return this.startSide != this.endSide ? ct.WidgetRange : this.startSide <= 0 ? ct.WidgetBefore : ct.WidgetAfter
      }
      get heightRelevant() {
        return this.block || !!this.widget && (this.widget.estimatedHeight >= 5 || this.widget.lineBreaks > 0)
      }
      eq(tt) {
        return tt instanceof Ut && (jt = this.widget, bt = tt.widget, jt == bt || !!(jt && bt && jt.compare(bt))) && this.block == tt.block && this.startSide == tt.startSide && this.endSide == tt.endSide;
        var jt, bt
      }
      range(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : tt;
        if (this.isReplace && (tt > jt || tt == jt && this.startSide > 0 && this.endSide <= 0)) throw new RangeError("Invalid range for replacement decoration");
        if (!this.isReplace && jt != tt) throw new RangeError("Widget decorations can only have zero-length ranges");
        return super.range(tt, jt)
      }
    }

    function Gt(tt) {
      let jt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
        {
          inclusiveStart: bt,
          inclusiveEnd: dt
        } = tt;
      return null == bt && (bt = tt.inclusive), null == dt && (dt = tt.inclusive), {
        start: null !== bt && void 0 !== bt ? bt : jt,
        end: null !== dt && void 0 !== dt ? dt : jt
      }
    }

    function xt(tt, jt, bt) {
      let dt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        qt = bt.length - 1;
      qt >= 0 && bt[qt] + dt >= tt ? bt[qt] = Math.max(bt[qt], jt) : bt.push(tt, jt)
    }
    Ut.prototype.point = !0;
    class ht extends dt.x {
      constructor(tt, jt) {
        super(), this.tagName = tt, this.attributes = jt
      }
      eq(tt) {
        return tt == this || tt instanceof ht && this.tagName == tt.tagName && Ot(this.attributes, tt.attributes)
      }
      static create(tt) {
        return new ht(tt.tagName, tt.attributes || vt)
      }
      static set(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return dt.t.of(tt, jt)
      }
    }

    function Zt(tt) {
      let jt;
      return jt = 11 == tt.nodeType ? tt.getSelection ? tt : tt.ownerDocument : tt, jt.getSelection()
    }

    function Pt(tt, jt) {
      return !!jt && (tt == jt || tt.contains(1 != jt.nodeType ? jt.parentNode : jt))
    }

    function ut(tt, jt) {
      if (!jt.anchorNode) return !1;
      try {
        return Pt(tt, jt.anchorNode)
      } catch (bt) {
        return !1
      }
    }

    function gt(tt) {
      return 3 == tt.nodeType ? qj(tt, 0, tt.nodeValue.length).getClientRects() : 1 == tt.nodeType ? tt.getClientRects() : []
    }

    function Xt(tt, jt, bt, dt) {
      return !!bt && (yt(tt, jt, bt, dt, -1) || yt(tt, jt, bt, dt, 1))
    }

    function Et(tt) {
      for (var jt = 0;; jt++)
        if (!(tt = tt.previousSibling)) return jt
    }

    function Ft(tt) {
      return 1 == tt.nodeType && /^(DIV|P|LI|UL|OL|BLOCKQUOTE|DD|DT|H\d|SECTION|PRE)$/.test(tt.nodeName)
    }

    function yt(tt, jt, bt, dt, qt) {
      for (;;) {
        if (tt == bt && jt == dt) return !0;
        if (jt == (qt < 0 ? 0 : Lt(tt))) {
          if ("DIV" == tt.nodeName) return !1;
          let bt = tt.parentNode;
          if (!bt || 1 != bt.nodeType) return !1;
          jt = Et(tt) + (qt < 0 ? 0 : 1), tt = bt
        } else {
          if (1 != tt.nodeType) return !1;
          if (1 == (tt = tt.childNodes[jt + (qt < 0 ? -1 : 0)]).nodeType && "false" == tt.contentEditable) return !1;
          jt = qt < 0 ? Lt(tt) : 0
        }
      }
    }

    function Lt(tt) {
      return 3 == tt.nodeType ? tt.nodeValue.length : tt.childNodes.length
    }

    function kt(tt, jt) {
      let bt = jt ? tt.left : tt.right;
      return {
        left: bt,
        right: bt,
        top: tt.top,
        bottom: tt.bottom
      }
    }

    function ft(tt) {
      let jt = tt.visualViewport;
      return jt ? {
        left: 0,
        right: jt.width,
        top: 0,
        bottom: jt.height
      } : {
        left: 0,
        right: tt.innerWidth,
        top: 0,
        bottom: tt.innerHeight
      }
    }

    function wt(tt, jt) {
      let bt = jt.width / tt.offsetWidth,
        dt = jt.height / tt.offsetHeight;
      return (bt > .995 && bt < 1.005 || !isFinite(bt) || Math.abs(jt.width - tt.offsetWidth) < 1) && (bt = 1), (dt > .995 && dt < 1.005 || !isFinite(dt) || Math.abs(jt.height - tt.offsetHeight) < 1) && (dt = 1), {
        scaleX: bt,
        scaleY: dt
      }
    }

    function At(tt) {
      let jt = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
        bt = tt.ownerDocument,
        dt = null,
        qt = null;
      for (let Kt = tt.parentNode; Kt && (Kt != bt.body && (jt && !dt || !qt));)
        if (1 == Kt.nodeType) !qt && Kt.scrollHeight > Kt.clientHeight && (qt = Kt), jt && !dt && Kt.scrollWidth > Kt.clientWidth && (dt = Kt), Kt = Kt.assignedSlot || Kt.parentNode;
        else {
          if (11 != Kt.nodeType) break;
          Kt = Kt.host
        } return {
        x: dt,
        y: qt
      }
    }
    ht.prototype.startSide = ht.prototype.endSide = -1;
    class tj {
      constructor() {
        this.anchorNode = null, this.anchorOffset = 0, this.focusNode = null, this.focusOffset = 0
      }
      eq(tt) {
        return this.anchorNode == tt.anchorNode && this.anchorOffset == tt.anchorOffset && this.focusNode == tt.focusNode && this.focusOffset == tt.focusOffset
      }
      setRange(tt) {
        let {
          anchorNode: jt,
          focusNode: bt
        } = tt;
        this.set(jt, Math.min(tt.anchorOffset, jt ? Lt(jt) : 0), bt, Math.min(tt.focusOffset, bt ? Lt(bt) : 0))
      }
      set(tt, jt, bt, dt) {
        this.anchorNode = tt, this.anchorOffset = jt, this.focusNode = bt, this.focusOffset = dt
      }
    }
    let jj, bj = null;

    function dj(tt) {
      if (tt.setActive) return tt.setActive();
      if (bj) return tt.focus(bj);
      let jt = [];
      for (let bt = tt; bt && (jt.push(bt, bt.scrollTop, bt.scrollLeft), bt != bt.ownerDocument); bt = bt.parentNode);
      if (tt.focus(null == bj ? {
          get preventScroll() {
            return bj = {
              preventScroll: !0
            }, !0
          }
        } : void 0), !bj) {
        bj = !1;
        for (let tt = 0; tt < jt.length;) {
          let bt = jt[tt++],
            dt = jt[tt++],
            qt = jt[tt++];
          bt.scrollTop != dt && (bt.scrollTop = dt), bt.scrollLeft != qt && (bt.scrollLeft = qt)
        }
      }
    }

    function qj(tt, jt) {
      let bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : jt,
        dt = jj || (jj = document.createRange());
      return dt.setEnd(tt, bt), dt.setStart(tt, jt), dt
    }

    function Kj(tt, jt, bt, dt) {
      let qt = {
        key: jt,
        code: jt,
        keyCode: bt,
        which: bt,
        cancelable: !0
      };
      dt && ({
        altKey: qt.altKey,
        ctrlKey: qt.ctrlKey,
        shiftKey: qt.shiftKey,
        metaKey: qt.metaKey
      } = dt);
      let Kt = new KeyboardEvent("keydown", qt);
      Kt.synthetic = !0, tt.dispatchEvent(Kt);
      let Wt = new KeyboardEvent("keyup", qt);
      return Wt.synthetic = !0, tt.dispatchEvent(Wt), Kt.defaultPrevented || Wt.defaultPrevented
    }

    function Wj(tt) {
      return tt instanceof Window ? tt.pageYOffset > Math.max(0, tt.document.documentElement.scrollHeight - tt.innerHeight - 4) : tt.scrollTop > Math.max(1, tt.scrollHeight - tt.clientHeight - 4)
    }

    function Dj(tt, jt) {
      for (let bt = tt, dt = jt;;) {
        if (3 == bt.nodeType && dt > 0) return {
          node: bt,
          offset: dt
        };
        if (1 == bt.nodeType && dt > 0) {
          if ("false" == bt.contentEditable) return null;
          bt = bt.childNodes[dt - 1], dt = Lt(bt)
        } else {
          if (!bt.parentNode || Ft(bt)) return null;
          dt = Et(bt), bt = bt.parentNode
        }
      }
    }

    function aj(tt, jt) {
      for (let bt = tt, dt = jt;;) {
        if (3 == bt.nodeType && dt < bt.nodeValue.length) return {
          node: bt,
          offset: dt
        };
        if (1 == bt.nodeType && dt < bt.childNodes.length) {
          if ("false" == bt.contentEditable) return null;
          bt = bt.childNodes[dt], dt = 0
        } else {
          if (!bt.parentNode || Ft(bt)) return null;
          dt = Et(bt) + 1, bt = bt.parentNode
        }
      }
    }
    Yt.safari && Yt.safari_version >= 26 && (bj = !1);
    class Qj {
      constructor(tt, jt) {
        let bt = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        this.node = tt, this.offset = jt, this.precise = bt
      }
      static before(tt, jt) {
        return new Qj(tt.parentNode, Et(tt), jt)
      }
      static after(tt, jt) {
        return new Qj(tt.parentNode, Et(tt) + 1, jt)
      }
    }
    var Cj = function(tt) {
      return tt[tt.LTR = 0] = "LTR", tt[tt.RTL = 1] = "RTL", tt
    }(Cj || (Cj = {}));
    const Jj = Cj.LTR,
      Vj = Cj.RTL;

    function pj(tt) {
      let jt = [];
      for (let bt = 0; bt < tt.length; bt++) jt.push(1 << +tt[bt]);
      return jt
    }
    const Ij = pj("88888888888888888888888888888888888666888888787833333333337888888000000000000000000000000008888880000000000000000000000000088888888888888888888888888888888888887866668888088888663380888308888800000000000000000000000800000000000000000000000000000008"),
      Tj = pj("4444448826627288999999999992222222222222222222222222222222222222222222222229999999999999999999994444444444644222822222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222999999949999999229989999223333333333"),
      nj = Object.create(null),
      oj = [];
    for (let mW of ["()", "[]", "{}"]) {
      let tt = mW.charCodeAt(0),
        jt = mW.charCodeAt(1);
      nj[tt] = jt, nj[jt] = -tt
    }

    function rj(tt) {
      return tt <= 247 ? Ij[tt] : 1424 <= tt && tt <= 1524 ? 2 : 1536 <= tt && tt <= 1785 ? Tj[tt - 1536] : 1774 <= tt && tt <= 2220 ? 4 : 8192 <= tt && tt <= 8204 ? 256 : 64336 <= tt && tt <= 65023 ? 4 : 1
    }
    const ij = /[\u0590-\u05f4\u0600-\u06ff\u0700-\u08ac\ufb50-\ufdff]/;
    class Rj {
      get dir() {
        return this.level % 2 ? Vj : Jj
      }
      constructor(tt, jt, bt) {
        this.from = tt, this.to = jt, this.level = bt
      }
      side(tt, jt) {
        return this.dir == jt == tt ? this.to : this.from
      }
      forward(tt, jt) {
        return tt == (this.dir == jt)
      }
      static find(tt, jt, bt, dt) {
        let qt = -1;
        for (let Kt = 0; Kt < tt.length; Kt++) {
          let Wt = tt[Kt];
          if (Wt.from <= jt && Wt.to >= jt) {
            if (Wt.level == bt) return Kt;
            (qt < 0 || (0 != dt ? dt < 0 ? Wt.from < jt : Wt.to > jt : tt[qt].level > Wt.level)) && (qt = Kt)
          }
        }
        if (qt < 0) throw new RangeError("Index out of range");
        return qt
      }
    }

    function zj(tt, jt) {
      if (tt.length != jt.length) return !1;
      for (let bt = 0; bt < tt.length; bt++) {
        let dt = tt[bt],
          qt = jt[bt];
        if (dt.from != qt.from || dt.to != qt.to || dt.direction != qt.direction || !zj(dt.inner, qt.inner)) return !1
      }
      return !0
    }
    const lj = [];

    function Bj(tt, jt, bt, dt, qt, Kt, Wt) {
      let Dt = dt % 2 ? 2 : 1;
      if (dt % 2 == qt % 2)
        for (let Qt = jt, Ct = 0; Qt < bt;) {
          let jt = !0,
            Jt = !1;
          if (Ct == Kt.length || Qt < Kt[Ct].from) {
            let tt = lj[Qt];
            tt != Dt && (jt = !1, Jt = 16 == tt)
          }
          let Vt = jt || 1 != Dt ? null : [],
            pt = jt ? dt : dt + 1,
            It = Qt;
          tt: for (;;)
            if (Ct < Kt.length && It == Kt[Ct].from) {
              if (Jt) break tt;
              let Tt = Kt[Ct];
              if (!jt)
                for (let tt = Tt.to, jt = Ct + 1;;) {
                  if (tt == bt) break tt;
                  if (!(jt < Kt.length && Kt[jt].from == tt)) {
                    if (lj[tt] == Dt) break tt;
                    break
                  }
                  tt = Kt[jt++].to
                }
              if (Ct++, Vt) Vt.push(Tt);
              else {
                Tt.from > Qt && Wt.push(new Rj(Qt, Tt.from, pt)), Yj(tt, Tt.direction == Jj != !(pt % 2) ? dt + 1 : dt, qt, Tt.inner, Tt.from, Tt.to, Wt), Qt = Tt.to
              }
              It = Tt.to
            } else {
              if (It == bt || (jt ? lj[It] != Dt : lj[It] == Dt)) break;
              It++
            } Vt ? Bj(tt, Qt, It, dt + 1, qt, Vt, Wt) : Qt < It && Wt.push(new Rj(Qt, It, pt)), Qt = It
        } else
          for (let Qt = bt, Ct = Kt.length; Qt > jt;) {
            let bt = !0,
              Jt = !1;
            if (!Ct || Qt > Kt[Ct - 1].to) {
              let tt = lj[Qt - 1];
              tt != Dt && (bt = !1, Jt = 16 == tt)
            }
            let Vt = bt || 1 != Dt ? null : [],
              pt = bt ? dt : dt + 1,
              It = Qt;
            tt: for (;;)
              if (Ct && It == Kt[Ct - 1].to) {
                if (Jt) break tt;
                let Tt = Kt[--Ct];
                if (!bt)
                  for (let tt = Tt.from, bt = Ct;;) {
                    if (tt == jt) break tt;
                    if (!bt || Kt[bt - 1].to != tt) {
                      if (lj[tt - 1] == Dt) break tt;
                      break
                    }
                    tt = Kt[--bt].from
                  }
                if (Vt) Vt.push(Tt);
                else {
                  Tt.to < Qt && Wt.push(new Rj(Tt.to, Qt, pt)), Yj(tt, Tt.direction == Jj != !(pt % 2) ? dt + 1 : dt, qt, Tt.inner, Tt.from, Tt.to, Wt), Qt = Tt.from
                }
                It = Tt.from
              } else {
                if (It == jt || (bt ? lj[It - 1] != Dt : lj[It - 1] == Dt)) break;
                It--
              } Vt ? Bj(tt, It, Qt, dt + 1, qt, Vt, Wt) : It < Qt && Wt.push(new Rj(It, Qt, pt)), Qt = It
          }
    }

    function Yj(tt, jt, bt, dt, qt, Kt, Wt) {
      let Dt = jt % 2 ? 2 : 1;
      ! function(tt, jt, bt, dt, qt) {
        for (let Kt = 0; Kt <= dt.length; Kt++) {
          let Wt = Kt ? dt[Kt - 1].to : jt,
            Dt = Kt < dt.length ? dt[Kt].from : bt,
            Qt = Kt ? 256 : qt;
          for (let jt = Wt, bt = Qt, dt = Qt; jt < Dt; jt++) {
            let qt = rj(tt.charCodeAt(jt));
            512 == qt ? qt = bt : 8 == qt && 4 == dt && (qt = 16), lj[jt] = 4 == qt ? 2 : qt, 7 & qt && (dt = qt), bt = qt
          }
          for (let tt = Wt, jt = Qt, dt = Qt; tt < Dt; tt++) {
            let qt = lj[tt];
            if (128 == qt) tt < Dt - 1 && jt == lj[tt + 1] && 24 & jt ? qt = lj[tt] = jt : lj[tt] = 256;
            else if (64 == qt) {
              let qt = tt + 1;
              for (; qt < Dt && 64 == lj[qt];) qt++;
              let Kt = tt && 8 == jt || qt < bt && 8 == lj[qt] ? 1 == dt ? 1 : 8 : 256;
              for (let jt = tt; jt < qt; jt++) lj[jt] = Kt;
              tt = qt - 1
            } else 8 == qt && 1 == dt && (lj[tt] = 1);
            jt = qt, 7 & qt && (dt = qt)
          }
        }
      }(tt, qt, Kt, dt, Dt),
      function(tt, jt, bt, dt, qt) {
        let Kt = 1 == qt ? 2 : 1;
        for (let Wt = 0, Dt = 0, Qt = 0; Wt <= dt.length; Wt++) {
          let Ct = Wt ? dt[Wt - 1].to : jt,
            Jt = Wt < dt.length ? dt[Wt].from : bt;
          for (let jt, bt, dt, Wt = Ct; Wt < Jt; Wt++)
            if (bt = nj[jt = tt.charCodeAt(Wt)])
              if (bt < 0) {
                for (let tt = Dt - 3; tt >= 0; tt -= 3)
                  if (oj[tt + 1] == -bt) {
                    let jt = oj[tt + 2],
                      bt = 2 & jt ? qt : 4 & jt ? 1 & jt ? Kt : qt : 0;
                    bt && (lj[Wt] = lj[oj[tt]] = bt), Dt = tt;
                    break
                  }
              } else {
                if (189 == oj.length) break;
                oj[Dt++] = Wt, oj[Dt++] = jt, oj[Dt++] = Qt
              }
          else if (2 == (dt = lj[Wt]) || 1 == dt) {
            let tt = dt == qt;
            Qt = tt ? 0 : 1;
            for (let jt = Dt - 3; jt >= 0; jt -= 3) {
              let bt = oj[jt + 2];
              if (2 & bt) break;
              if (tt) oj[jt + 2] |= 2;
              else {
                if (4 & bt) break;
                oj[jt + 2] |= 4
              }
            }
          }
        }
      }(tt, qt, Kt, dt, Dt),
      function(tt, jt, bt, dt) {
        for (let qt = 0, Kt = dt; qt <= bt.length; qt++) {
          let Wt = qt ? bt[qt - 1].to : tt,
            Dt = qt < bt.length ? bt[qt].from : jt;
          for (let Qt = Wt; Qt < Dt;) {
            let Wt = lj[Qt];
            if (256 == Wt) {
              let Wt = Qt + 1;
              for (;;)
                if (Wt == Dt) {
                  if (qt == bt.length) break;
                  Wt = bt[qt++].to, Dt = qt < bt.length ? bt[qt].from : jt
                } else {
                  if (256 != lj[Wt]) break;
                  Wt++
                } let Ct = 1 == Kt,
                Jt = Ct == (1 == (Wt < jt ? lj[Wt] : dt)) ? Ct ? 1 : 2 : dt;
              for (let jt = Wt, dt = qt, Kt = dt ? bt[dt - 1].to : tt; jt > Qt;) jt == Kt && (jt = bt[--dt].from, Kt = dt ? bt[dt - 1].to : tt), lj[--jt] = Jt;
              Qt = Wt
            } else Kt = Wt, Qt++
          }
        }
      }(qt, Kt, dt, Dt), Bj(tt, qt, Kt, jt, bt, dt, Wt)
    }

    function Nj(tt, jt, bt) {
      if (!tt) return [new Rj(0, 0, jt == Vj ? 1 : 0)];
      if (jt == Jj && !bt.length && !ij.test(tt)) return vj(tt.length);
      if (bt.length)
        for (; tt.length > lj.length;) lj[lj.length] = 256;
      let dt = [],
        qt = jt == Jj ? 0 : 1;
      return Yj(tt, qt, qt, bt, 0, tt.length, dt), dt
    }

    function vj(tt) {
      return [new Rj(0, tt, 0)]
    }
    let Oj = "";

    function Sj(tt, jt, bt, qt, Kt) {
      var Wt;
      let Dt = qt.head - tt.from,
        Qt = Rj.find(jt, Dt, null !== (Wt = qt.bidiLevel) && void 0 !== Wt ? Wt : -1, qt.assoc),
        Ct = jt[Qt],
        Jt = Ct.side(Kt, bt);
      if (Dt == Jt) {
        let tt = Qt += Kt ? 1 : -1;
        if (tt < 0 || tt >= jt.length) return null;
        Ct = jt[Qt = tt], Dt = Ct.side(!Kt, bt), Jt = Ct.side(Kt, bt)
      }
      let Vt = (0, dt.S)(tt.text, Dt, Ct.forward(Kt, bt));
      (Vt < Ct.from || Vt > Ct.to) && (Vt = Jt), Oj = tt.text.slice(Math.min(Dt, Vt), Math.max(Dt, Vt));
      let pt = Qt == (Kt ? jt.length - 1 : 0) ? null : jt[Qt + (Kt ? 1 : -1)];
      return pt && Vt == Jt && pt.level + (Kt ? 0 : 1) < Ct.level ? dt.e.cursor(pt.side(!Kt, bt) + tt.from, pt.forward(Kt, bt) ? 1 : -1, pt.level) : dt.e.cursor(Vt + tt.from, Ct.forward(Kt, bt) ? -1 : 1, Ct.level)
    }

    function Mj(tt, jt, bt) {
      for (let dt = jt; dt < bt; dt++) {
        let jt = rj(tt.charCodeAt(dt));
        if (1 == jt) return Jj;
        if (2 == jt || 4 == jt) return Vj
      }
      return Jj
    }
    const Hj = dt.j.define(),
      cj = dt.j.define(),
      sj = dt.j.define(),
      mj = dt.j.define(),
      ej = dt.j.define(),
      Uj = dt.j.define(),
      Gj = dt.j.define(),
      xj = dt.j.define(),
      hj = dt.j.define(),
      Zj = dt.j.define({
        combine: tt => tt.some((tt => tt))
      }),
      Pj = dt.j.define({
        combine: tt => tt.some((tt => tt))
      }),
      uj = dt.j.define();
    class gj {
      constructor(tt, jt, bt, dt, qt) {
        let Kt = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        this.range = tt, this.y = jt, this.x = bt, this.yMargin = dt, this.xMargin = qt, this.isSnapshot = Kt
      }
      map(tt) {
        return tt.empty ? this : new gj(this.range.map(tt), this.y, this.x, this.yMargin, this.xMargin, this.isSnapshot)
      }
      clip(tt) {
        return this.range.to <= tt.doc.length ? this : new gj(dt.e.cursor(tt.doc.length), this.y, this.x, this.yMargin, this.xMargin, this.isSnapshot)
      }
    }
    const Xj = dt.B.define({
        map: (tt, jt) => tt.map(jt)
      }),
      Ej = dt.B.define();

    function Fj(tt, jt, bt) {
      let dt = tt.facet(mj);
      dt.length ? dt[0](jt) : window.onerror && window.onerror(String(jt), bt, void 0, void 0, jt) || (bt ? console.error(bt + ":", jt) : console.error(jt))
    }
    const yj = dt.j.define({
      combine: tt => !tt.length || tt[0]
    });
    let Lj = 0;
    const kj = dt.j.define({
      combine: tt => tt.filter(((jt, bt) => {
        for (let dt = 0; dt < bt; dt++)
          if (tt[dt].plugin == jt.plugin) return !1;
        return !0
      }))
    });
    class fj {
      constructor(tt, jt, bt, dt, qt) {
        this.id = tt, this.create = jt, this.domEventHandlers = bt, this.domEventObservers = dt, this.baseExtensions = qt(this), this.extension = this.baseExtensions.concat(kj.of({
          plugin: this,
          arg: void 0
        }))
      }
      of(tt) {
        return this.baseExtensions.concat(kj.of({
          plugin: this,
          arg: tt
        }))
      }
      static define(tt, jt) {
        const {
          eventHandlers: bt,
          eventObservers: dt,
          provide: qt,
          Yd: Kt
        } = jt || {};
        return new fj(Lj++, tt, bt, dt, (tt => {
          let jt = [];
          return Kt && jt.push(jb.of((jt => {
            let bt = jt.plugin(tt);
            return bt ? Kt(bt) : st.none
          }))), qt && jt.push(qt(tt)), jt
        }))
      }
      static fromClass(tt, jt) {
        return fj.define(((jt, bt) => new tt(jt, bt)), jt)
      }
    }
    class wj {
      constructor(tt) {
        this.spec = tt, this.mustUpdate = null, this.value = null
      }
      get plugin() {
        return this.spec && this.spec.plugin
      }
      update(tt) {
        if (this.value) {
          if (this.mustUpdate) {
            let tt = this.mustUpdate;
            if (this.mustUpdate = null, this.value.update) try {
              this.value.update(tt)
            } catch (jt) {
              if (Fj(tt.state, jt, "CodeMirror plugin crashed"), this.value.destroy) try {
                this.value.destroy()
              } catch (bt) {}
              this.deactivate()
            }
          }
        } else if (this.spec) try {
          this.value = this.spec.plugin.create(tt, this.spec.arg)
        } catch (jt) {
          Fj(tt.state, jt, "CodeMirror plugin crashed"), this.deactivate()
        }
        return this
      }
      destroy(tt) {
        var jt;
        if (null === (jt = this.value) || void 0 === jt ? void 0 : jt.destroy) try {
          this.value.destroy()
        } catch (bt) {
          Fj(tt.state, bt, "CodeMirror plugin crashed")
        }
      }
      deactivate() {
        this.spec = this.value = null
      }
    }
    const Aj = dt.j.define(),
      tb = dt.j.define(),
      jb = dt.j.define(),
      bb = dt.j.define(),
      db = dt.j.define(),
      qb = dt.j.define(),
      Kb = dt.j.define();

    function Wb(tt, jt) {
      let bt = tt.state.facet(Kb);
      if (!bt.length) return bt;
      let qt = bt.map((jt => jt instanceof Function ? jt(tt) : jt)),
        Kt = [];
      return dt.t.spans(qt, jt.from, jt.to, {
        point() {},
        span(tt, bt, dt, qt) {
          let Wt = tt - jt.from,
            Dt = bt - jt.from,
            Qt = Kt;
          for (let Kt = dt.length - 1; Kt >= 0; Kt--, qt--) {
            let tt, bt = dt[Kt].spec.bidiIsolate;
            if (null == bt && (bt = Mj(jt.text, Wt, Dt)), qt > 0 && Qt.length && (tt = Qt[Qt.length - 1]).to == Wt && tt.direction == bt) tt.to = Dt, Qt = tt.inner;
            else {
              let tt = {
                from: Wt,
                to: Dt,
                direction: bt,
                inner: []
              };
              Qt.push(tt), Qt = tt.inner
            }
          }
        }
      }), Kt
    }
    const Db = dt.j.define();

    function ab(tt) {
      let jt = 0,
        bt = 0,
        dt = 0,
        qt = 0;
      for (let Kt of tt.state.facet(Db)) {
        let Wt = Kt(tt);
        Wt && (null != Wt.left && (jt = Math.max(jt, Wt.left)), null != Wt.right && (bt = Math.max(bt, Wt.right)), null != Wt.top && (dt = Math.max(dt, Wt.top)), null != Wt.bottom && (qt = Math.max(qt, Wt.bottom)))
      }
      return {
        left: jt,
        right: bt,
        top: dt,
        bottom: qt
      }
    }
    const Qb = dt.j.define();
    class Cb {
      constructor(tt, jt, bt, dt) {
        this.fromA = tt, this.toA = jt, this.fromB = bt, this.toB = dt
      }
      join(tt) {
        return new Cb(Math.min(this.fromA, tt.fromA), Math.max(this.toA, tt.toA), Math.min(this.fromB, tt.fromB), Math.max(this.toB, tt.toB))
      }
      addToSet(tt) {
        let jt = tt.length,
          bt = this;
        for (; jt > 0; jt--) {
          let dt = tt[jt - 1];
          if (!(dt.fromA > bt.toA)) {
            if (dt.toA < bt.fromA) break;
            bt = bt.join(dt), tt.splice(jt - 1, 1)
          }
        }
        return tt.splice(jt, 0, bt), tt
      }
      static extendWithRanges(tt, jt) {
        if (0 == jt.length) return tt;
        let bt = [];
        for (let dt = 0, qt = 0, Kt = 0;;) {
          let Wt = dt < tt.length ? tt[dt].fromB : 1e9,
            Dt = qt < jt.length ? jt[qt] : 1e9,
            Qt = Math.min(Wt, Dt);
          if (1e9 == Qt) break;
          let Ct = Qt + Kt,
            Jt = Qt,
            Vt = Ct;
          for (;;)
            if (qt < jt.length && jt[qt] <= Jt) {
              let bt = jt[qt + 1];
              qt += 2, Jt = Math.max(Jt, bt);
              for (let jt = dt; jt < tt.length && tt[jt].fromB <= Jt; jt++) Kt = tt[jt].toA - tt[jt].toB;
              Vt = Math.max(Vt, bt + Kt)
            } else {
              if (!(dt < tt.length && tt[dt].fromB <= Jt)) break;
              {
                let jt = tt[dt++];
                Jt = Math.max(Jt, jt.toB), Vt = Math.max(Vt, jt.toA), Kt = jt.toA - jt.toB
              }
            } bt.push(new Cb(Ct, Vt, Qt, Jt))
        }
        return bt
      }
    }
    class Jb {
      constructor(tt, jt, bt) {
        this.view = tt, this.state = jt, this.transactions = bt, this.flags = 0, this.startState = tt.state, this.changes = dt.ChangeSet.empty(this.startState.doc.length);
        for (let dt of bt) this.changes = this.changes.compose(dt.changes);
        let qt = [];
        this.changes.iterChangedRanges(((tt, jt, bt, dt) => qt.push(new Cb(tt, jt, bt, dt)))), this.changedRanges = qt
      }
      static create(tt, jt, bt) {
        return new Jb(tt, jt, bt)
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
        return this.transactions.some((tt => tt.selection))
      }
      get empty() {
        return 0 == this.flags && 0 == this.transactions.length
      }
    }
    const Vb = [];
    class pb {
      constructor(tt, jt) {
        let bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this.dom = tt, this.length = jt, this.flags = bt, this.parent = null, tt.cmTile = this
      }
      get breakAfter() {
        return 1 & this.flags
      }
      get children() {
        return Vb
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
      sync(tt) {
        if (this.flags |= 2, 4 & this.flags) {
          this.flags &= -5;
          let tt = this.domAttrs;
          tt && function(tt, jt) {
            for (let bt = tt.attributes.length - 1; bt >= 0; bt--) {
              let dt = tt.attributes[bt].name;
              null == jt[dt] && tt.removeAttribute(dt)
            }
            for (let bt in jt) {
              let dt = jt[bt];
              "style" == bt ? tt.style.cssText = dt : tt.getAttribute(bt) != dt && tt.setAttribute(bt, dt)
            }
          }(this.dom, tt)
        }
      }
      toString() {
        return this.constructor.name + (this.children.length ? `(${this.children})` : "") + (this.breakAfter ? "#" : "")
      }
      destroy() {
        this.parent = null
      }
      setDOM(tt) {
        this.dom = tt, tt.cmTile = this
      }
      get posAtStart() {
        return this.parent ? this.parent.posBefore(this) : 0
      }
      get posAtEnd() {
        return this.posAtStart + this.length
      }
      posBefore(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.posAtStart;
        for (let bt of this.children) {
          if (bt == tt) return jt;
          jt += bt.length + bt.breakAfter
        }
        throw new RangeError("Invalid child in posBefore")
      }
      posAfter(tt) {
        return this.posBefore(tt) + tt.length
      }
      covers(tt) {
        return !0
      }
      coordsIn(tt, jt) {
        return null
      }
      domPosFor(tt, jt) {
        let bt = Et(this.dom),
          dt = this.length ? tt > 0 : jt > 0;
        return new Qj(this.parent.dom, bt + (dt ? 1 : 0), 0 == tt || tt == this.length)
      }
      markDirty(tt) {
        this.flags &= -3, tt && (this.flags |= 4), this.parent && 2 & this.parent.flags && this.parent.markDirty(!1)
      }
      get overrideDOMText() {
        return null
      }
      get root() {
        for (let tt = this; tt; tt = tt.parent)
          if (tt instanceof nb) return tt;
        return null
      }
      static get(tt) {
        return tt.cmTile
      }
    }
    class Ib extends pb {
      constructor(tt) {
        super(tt, 0), this._children = []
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
      append(tt) {
        this.children.push(tt), tt.parent = this
      }
      sync(tt) {
        if (2 & this.flags) return;
        super.sync(tt);
        let jt, bt = this.dom,
          dt = null,
          qt = (null === tt || void 0 === tt ? void 0 : tt.node) == bt ? tt : null,
          Kt = 0;
        for (let Wt of this.children) {
          if (Wt.sync(tt), Kt += Wt.length + Wt.breakAfter, jt = dt ? dt.nextSibling : bt.firstChild, qt && jt != Wt.dom && (qt.written = !0), Wt.dom.parentNode == bt)
            for (; jt && jt != Wt.dom;) jt = Tb(jt);
          else bt.insertBefore(Wt.dom, jt);
          dt = Wt.dom
        }
        for (jt = dt ? dt.nextSibling : bt.firstChild, qt && jt && (qt.written = !0); jt;) jt = Tb(jt);
        this.length = Kt
      }
    }

    function Tb(tt) {
      let jt = tt.nextSibling;
      return tt.parentNode.removeChild(tt), jt
    }
    class nb extends Ib {
      constructor(tt, jt) {
        super(jt), this.view = tt
      }
      owns(tt) {
        for (; tt; tt = tt.parent)
          if (tt == this) return !0;
        return !1
      }
      isBlock() {
        return !0
      }
      nearest(tt) {
        for (;;) {
          if (!tt) return null;
          let jt = pb.get(tt);
          if (jt && this.owns(jt)) return jt;
          tt = tt.parentNode
        }
      }
      blockTiles(tt) {
        for (let jt = [], bt = this, dt = 0, qt = 0;;)
          if (dt == bt.children.length) {
            if (!jt.length) return;
            bt = bt.parent, bt.breakAfter && qt++, dt = jt.pop()
          } else {
            let Kt = bt.children[dt++];
            if (Kt instanceof ob) jt.push(dt), bt = Kt, dt = 0;
            else {
              let jt = qt + Kt.length,
                bt = tt(Kt, qt);
              if (void 0 !== bt) return bt;
              qt = jt + Kt.breakAfter
            }
          }
      }
      resolveBlock(tt, jt) {
        let bt, dt, qt = -1,
          Kt = -1;
        if (this.blockTiles(((Wt, Dt) => {
            let Qt = Dt + Wt.length;
            if (tt >= Dt && tt <= Qt) {
              if (Wt.isWidget() && jt >= -1 && jt <= 1) {
                if (32 & Wt.flags) return !0;
                16 & Wt.flags && (bt = void 0)
              }(Dt < tt || tt == Qt && (jt < -1 ? Wt.length : Wt.covers(1))) && (!bt || !Wt.isWidget() && bt.isWidget()) && (bt = Wt, qt = tt - Dt), (Qt > tt || tt == Dt && (jt > 1 ? Wt.length : Wt.covers(-1))) && (!dt || !Wt.isWidget() && dt.isWidget()) && (dt = Wt, Kt = tt - Dt)
            }
          })), !bt && !dt) throw new Error("No tile at position " + tt);
        return bt && jt < 0 || !dt ? {
          tile: bt,
          offset: qt
        } : {
          tile: dt,
          offset: Kt
        }
      }
    }
    class ob extends Ib {
      constructor(tt, jt) {
        super(tt), this.wrapper = jt
      }
      isBlock() {
        return !0
      }
      covers(tt) {
        return !!this.children.length && (tt < 0 ? this.children[0].covers(-1) : this.lastChild.covers(1))
      }
      get domAttrs() {
        return this.wrapper.attributes
      }
      static of (tt, jt) {
        let bt = new ob(jt || document.createElement(tt.tagName), tt);
        return jt || (bt.flags |= 4), bt
      }
    }
    class rb extends Ib {
      constructor(tt, jt) {
        super(tt), this.attrs = jt
      }
      isLine() {
        return !0
      }
      static start(tt, jt, bt) {
        let dt = new rb(jt || document.createElement("div"), tt);
        return jt && bt || (dt.flags |= 4), dt
      }
      get domAttrs() {
        return this.attrs
      }
      resolveInline(tt, jt, bt) {
        let dt = null,
          qt = -1,
          Kt = null,
          Wt = -1;
        ! function tt(Dt, Qt) {
          for (let Ct = 0, Jt = 0; Ct < Dt.children.length && Jt <= Qt; Ct++) {
            let Vt = Dt.children[Ct],
              pt = Jt + Vt.length;
            pt >= Qt && (Vt.isComposite() ? tt(Vt, Qt - Jt) : (!Kt || Kt.isHidden && (jt > 0 || bt && ib(Kt, Vt))) && (pt > Qt || 32 & Vt.flags) ? (Kt = Vt, Wt = Qt - Jt) : (Jt < Qt || 16 & Vt.flags && !Vt.isHidden) && (dt = Vt, qt = Qt - Jt)), Jt = pt
          }
        }(this, tt);
        let Dt = (jt < 0 ? dt : Kt) || dt || Kt;
        return Dt ? {
          tile: Dt,
          offset: Dt == dt ? qt : Wt
        } : null
      }
      coordsIn(tt, jt) {
        let bt = this.resolveInline(tt, jt, !0);
        return bt ? bt.tile.coordsIn(Math.max(0, bt.offset), jt) : function(tt) {
          let jt = tt.dom.lastChild;
          if (!jt) return tt.dom.getBoundingClientRect();
          let bt = gt(jt);
          return bt[bt.length - 1] || null
        }(this)
      }
      domIn(tt, jt) {
        let bt = this.resolveInline(tt, jt);
        if (bt) {
          let {
            tile: tt,
            offset: dt
          } = bt;
          if (this.dom.contains(tt.dom)) return tt.isText() ? new Qj(tt.dom, Math.min(tt.dom.nodeValue.length, dt)) : tt.domPosFor(dt, 16 & tt.flags ? 1 : 32 & tt.flags ? -1 : jt);
          let qt = bt.tile.parent,
            Kt = !1;
          for (let jt of qt.children) {
            if (Kt) return new Qj(jt.dom, 0);
            jt == bt.tile && (Kt = !0)
          }
        }
        return new Qj(this.dom, 0)
      }
    }

    function ib(tt, jt) {
      let bt = tt.coordsIn(0, 1),
        dt = jt.coordsIn(0, 1);
      return bt && dt && dt.top < bt.bottom
    }
    class Rb extends Ib {
      constructor(tt, jt) {
        super(tt), this.mark = jt
      }
      get domAttrs() {
        return this.mark.attrs
      }
      static of (tt, jt) {
        let bt = new Rb(jt || document.createElement(tt.tagName), tt);
        return jt || (bt.flags |= 4), bt
      }
    }
    class zb extends pb {
      constructor(tt, jt) {
        super(tt, jt.length), this.text = jt
      }
      sync(tt) {
        2 & this.flags || (super.sync(tt), this.dom.nodeValue != this.text && (tt && tt.node == this.dom && (tt.written = !0), this.dom.nodeValue = this.text))
      }
      isText() {
        return !0
      }
      toString() {
        return JSON.stringify(this.text)
      }
      coordsIn(tt, jt) {
        let bt = this.dom.nodeValue.length;
        tt > bt && (tt = bt);
        let dt = tt,
          qt = tt,
          Kt = 0;
        0 == tt && jt < 0 || tt == bt && jt >= 0 ? Yt.chrome || Yt.gecko || (tt ? (dt--, Kt = 1) : qt < bt && (qt++, Kt = -1)) : jt < 0 ? dt-- : qt < bt && qt++;
        let Wt = qj(this.dom, dt, qt).getClientRects();
        if (!Wt.length) return null;
        let Dt = Wt[(Kt ? Kt < 0 : jt >= 0) ? 0 : Wt.length - 1];
        return Yt.safari && !Kt && 0 == Dt.width && (Dt = Array.prototype.find.call(Wt, (tt => tt.width)) || Dt), Kt ? kt(Dt, Kt < 0) : Dt || null
      }
      static of (tt, jt) {
        let bt = new zb(jt || document.createTextNode(tt), tt);
        return jt || (bt.flags |= 2), bt
      }
    }
    class lb extends pb {
      constructor(tt, jt, bt, dt) {
        super(tt, jt, dt), this.widget = bt
      }
      isWidget() {
        return !0
      }
      get isHidden() {
        return this.widget.isHidden
      }
      covers(tt) {
        return !(48 & this.flags) && (this.flags & (tt < 0 ? 64 : 128)) > 0
      }
      coordsIn(tt, jt) {
        return this.coordsInWidget(tt, jt, !1)
      }
      coordsInWidget(tt, jt, bt) {
        let dt = this.widget.coordsAt(this.dom, tt, jt);
        if (dt) return dt;
        if (bt) return kt(this.dom.getBoundingClientRect(), this.length ? 0 == tt : jt <= 0);
        {
          let jt = this.dom.getClientRects(),
            bt = null;
          if (!jt.length) return null;
          let dt = !!(16 & this.flags) || !(32 & this.flags) && tt > 0;
          for (let qt = dt ? jt.length - 1 : 0; bt = jt[qt], !(tt > 0 ? 0 == qt : qt == jt.length - 1 || bt.top < bt.bottom); qt += dt ? -1 : 1);
          return kt(bt, !dt)
        }
      }
      get overrideDOMText() {
        if (!this.length) return dt.G.empty;
        let {
          root: tt
        } = this;
        if (!tt) return dt.G.empty;
        let jt = this.posAtStart;
        return tt.view.state.doc.slice(jt, jt + this.length)
      }
      destroy() {
        super.destroy(), this.widget.destroy(this.dom)
      }
      static of (tt, jt, bt, dt, qt) {
        return qt || (qt = tt.toDOM(jt), tt.editable || (qt.contentEditable = "false")), new lb(qt, bt, tt, dt)
      }
    }
    class Bb extends pb {
      constructor(tt) {
        let jt = document.createElement("img");
        jt.className = "cm-widgetBuffer", jt.setAttribute("aria-hidden", "true"), super(jt, 0, tt)
      }
      get isHidden() {
        return !0
      }
      get overrideDOMText() {
        return dt.G.empty
      }
      coordsIn(tt) {
        return this.dom.getBoundingClientRect()
      }
    }
    class Yb {
      constructor(tt) {
        this.index = 0, this.beforeBreak = !1, this.parents = [], this.tile = tt
      }
      advance(tt, jt, bt) {
        let {
          tile: dt,
          index: qt,
          beforeBreak: Kt,
          parents: Wt
        } = this;
        for (; tt || jt > 0;)
          if (dt.isComposite())
            if (Kt) {
              if (!tt) break;
              bt && bt.break(), tt--, Kt = !1
            } else if (qt == dt.children.length) {
          if (!tt && !Wt.length) break;
          bt && bt.leave(dt), Kt = !!dt.breakAfter, ({
            tile: dt,
            index: qt
          } = Wt.pop()), qt++
        } else {
          let Dt = dt.children[qt],
            Qt = Dt.breakAfter;
          !(jt > 0 ? Dt.length <= tt : Dt.length < tt) || bt && !1 === bt.skip(Dt, 0, Dt.length) && Dt.isComposite ? (Wt.push({
            tile: dt,
            index: qt
          }), dt = Dt, qt = 0, bt && Dt.isComposite() && bt.enter(Dt)) : (Kt = !!Qt, qt++, tt -= Dt.length)
        } else if (qt == dt.length) Kt = !!dt.breakAfter, ({
          tile: dt,
          index: qt
        } = Wt.pop()), qt++;
        else {
          if (!tt) break;
          {
            let jt = Math.min(tt, dt.length - qt);
            bt && bt.skip(dt, qt, qt + jt), tt -= jt, qt += jt
          }
        }
        return this.tile = dt, this.index = qt, this.beforeBreak = Kt, this
      }
      get root() {
        return this.parents.length ? this.parents[0].tile : this.tile
      }
    }
    class Nb {
      constructor(tt, jt, bt, dt) {
        this.from = tt, this.to = jt, this.wrapper = bt, this.rank = dt
      }
    }
    class vb {
      constructor(tt, jt, bt) {
        this.cache = tt, this.root = jt, this.blockWrappers = bt, this.curLine = null, this.lastBlock = null, this.afterWidget = null, this.pos = 0, this.wrappers = [], this.wrapperPos = 0
      }
      addText(tt, jt, bt, dt) {
        var qt;
        this.flushBuffer();
        let Kt = this.ensureMarks(jt, bt),
          Wt = Kt.lastChild;
        if (Wt && Wt.isText() && !(8 & Wt.flags) && Wt.length + tt.length < 512) {
          this.cache.reused.set(Wt, 2), (Kt.children[Kt.children.length - 1] = new zb(Wt.dom, Wt.text + tt)).parent = Kt
        } else Kt.append(dt || zb.of(tt, null === (qt = this.cache.find(zb)) || void 0 === qt ? void 0 : qt.dom));
        this.pos += tt.length, this.afterWidget = null
      }
      addComposition(tt, jt) {
        let bt = this.curLine;
        bt.dom != jt.line.dom && (bt.setDOM(this.cache.reused.has(jt.line) ? mb(jt.line.dom) : jt.line.dom), this.cache.reused.set(jt.line, 2));
        let dt = bt;
        for (let Wt = jt.marks.length - 1; Wt >= 0; Wt--) {
          let tt = jt.marks[Wt],
            bt = dt.lastChild;
          if (bt instanceof Rb && bt.mark.eq(tt.mark)) bt.dom != tt.dom && bt.setDOM(mb(tt.dom)), dt = bt;
          else {
            if (this.cache.reused.get(tt)) {
              let jt = pb.get(tt.dom);
              jt && jt.setDOM(mb(tt.dom))
            }
            let jt = Rb.of(tt.mark, tt.dom);
            dt.append(jt), dt = jt
          }
          this.cache.reused.set(tt, 2)
        }
        let qt = pb.get(tt.text);
        qt && this.cache.reused.set(qt, 2);
        let Kt = new zb(tt.text, tt.text.nodeValue);
        Kt.flags |= 8, dt.append(Kt)
      }
      addInlineWidget(tt, jt, bt) {
        let dt = this.afterWidget && 48 & tt.flags && (48 & this.afterWidget.flags) == (48 & tt.flags);
        dt || this.flushBuffer();
        let qt = this.ensureMarks(jt, bt);
        dt || 16 & tt.flags || qt.append(this.getBuffer(1)), qt.append(tt), this.pos += tt.length, this.afterWidget = tt
      }
      addMark(tt, jt, bt) {
        this.flushBuffer(), this.ensureMarks(jt, bt).append(tt), this.pos += tt.length, this.afterWidget = null
      }
      addBlockWidget(tt) {
        this.getBlockPos().append(tt), this.pos += tt.length, this.lastBlock = tt, this.endLine()
      }
      continueWidget(tt) {
        (this.afterWidget || this.lastBlock).length += tt, this.pos += tt
      }
      addLineStart(tt, jt) {
        var bt;
        tt || (tt = sb);
        let dt = rb.start(tt, jt || (null === (bt = this.cache.find(rb)) || void 0 === bt ? void 0 : bt.dom), !!jt);
        this.getBlockPos().append(this.lastBlock = this.curLine = dt)
      }
      addLine(tt) {
        this.getBlockPos().append(tt), this.pos += tt.length, this.lastBlock = tt, this.endLine()
      }
      addBreak() {
        this.lastBlock.flags |= 1, this.endLine(), this.pos++
      }
      addLineStartIfNotCovered(tt) {
        this.blockPosCovered() || this.addLineStart(tt)
      }
      ensureLine(tt) {
        this.curLine || this.addLineStart(tt)
      }
      ensureMarks(tt, jt) {
        var bt;
        let dt = this.curLine;
        for (let qt = tt.length - 1; qt >= 0; qt--) {
          let Kt, Wt = tt[qt];
          if (jt > 0 && (Kt = dt.lastChild) && Kt instanceof Rb && Kt.mark.eq(Wt)) dt = Kt, jt--;
          else {
            let tt = Rb.of(Wt, null === (bt = this.cache.find(Rb, (tt => tt.mark.eq(Wt)))) || void 0 === bt ? void 0 : bt.dom);
            dt.append(tt), dt = tt, jt = 0
          }
        }
        return dt
      }
      endLine() {
        if (this.curLine) {
          this.flushBuffer();
          let tt = this.curLine.lastChild;
          tt && cb(this.curLine, !1) && ("BR" == tt.dom.nodeName || !tt.isWidget() || Yt.ios && cb(this.curLine, !0)) || this.curLine.append(this.cache.findWidget(Ub, 0, 32) || new lb(Ub.toDOM(), 0, Ub, 32)), this.curLine = this.afterWidget = null
        }
      }
      updateBlockWrappers() {
        this.wrapperPos > this.pos + 1e4 && (this.blockWrappers.goto(this.pos), this.wrappers.length = 0);
        for (let tt = this.wrappers.length - 1; tt >= 0; tt--) this.wrappers[tt].to < this.pos && this.wrappers.splice(tt, 1);
        for (let tt = this.blockWrappers; tt.value && tt.from <= this.pos; tt.next())
          if (tt.to >= this.pos) {
            let jt = new Nb(tt.from, tt.to, tt.value, tt.rank),
              bt = this.wrappers.length;
            for (; bt > 0 && (this.wrappers[bt - 1].rank - jt.rank || this.wrappers[bt - 1].to - jt.to) < 0;) bt--;
            this.wrappers.splice(bt, 0, jt)
          } this.wrapperPos = this.pos
      }
      getBlockPos() {
        var tt;
        this.updateBlockWrappers();
        let jt = this.root;
        for (let bt of this.wrappers) {
          let dt = jt.lastChild;
          if (bt.from < this.pos && dt instanceof ob && dt.wrapper.eq(bt.wrapper)) jt = dt;
          else {
            let dt = ob.of(bt.wrapper, null === (tt = this.cache.find(ob, (tt => tt.wrapper.eq(bt.wrapper)))) || void 0 === tt ? void 0 : tt.dom);
            jt.append(dt), jt = dt
          }
        }
        return jt
      }
      blockPosCovered() {
        let tt = this.lastBlock;
        return null != tt && !tt.breakAfter && (!tt.isWidget() || (160 & tt.flags) > 0)
      }
      getBuffer(tt) {
        let jt = 2 | (tt < 0 ? 16 : 32),
          bt = this.cache.find(Bb, void 0, 1);
        return bt && (bt.flags = jt), bt || new Bb(jt)
      }
      flushBuffer() {
        !this.afterWidget || 32 & this.afterWidget.flags || (this.afterWidget.parent.append(this.getBuffer(-1)), this.afterWidget = null)
      }
    }
    class Ob {
      constructor(tt) {
        this.skipCount = 0, this.text = "", this.textOff = 0, this.cursor = tt.iter()
      }
      skip(tt) {
        this.textOff + tt <= this.text.length ? this.textOff += tt : (this.skipCount += tt - (this.text.length - this.textOff), this.text = "", this.textOff = 0)
      }
      next(tt) {
        if (this.textOff == this.text.length) {
          let {
            value: jt,
            lineBreak: bt,
            done: dt
          } = this.cursor.next(this.skipCount);
          if (this.skipCount = 0, dt) throw new Error("Ran out of text content when drawing inline views");
          this.text = jt;
          let qt = this.textOff = Math.min(tt, jt.length);
          return bt ? null : jt.slice(0, qt)
        }
        let jt = Math.min(this.text.length, this.textOff + tt),
          bt = this.text.slice(this.textOff, jt);
        return this.textOff = jt, bt
      }
    }
    const Sb = [lb, rb, zb, Rb, Bb, ob, nb];
    for (let mW = 0; mW < Sb.length; mW++) Sb[mW].bucket = mW;
    class Mb {
      constructor(tt) {
        this.view = tt, this.buckets = Sb.map((() => [])), this.index = Sb.map((() => 0)), this.reused = new Map
      }
      add(tt) {
        let jt = tt.constructor.bucket,
          bt = this.buckets[jt];
        bt.length < 6 ? bt.push(tt) : bt[this.index[jt] = (this.index[jt] + 1) % 6] = tt
      }
      find(tt, jt) {
        let bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2,
          dt = tt.bucket,
          qt = this.buckets[dt],
          Kt = this.index[dt];
        for (let Wt = qt.length - 1; Wt >= 0; Wt--) {
          let tt = (Wt + Kt) % qt.length,
            Dt = qt[tt];
          if ((!jt || jt(Dt)) && !this.reused.has(Dt)) return qt.splice(tt, 1), tt < Kt && this.index[dt]--, this.reused.set(Dt, bt), Dt
        }
        return null
      }
      findWidget(tt, jt, bt) {
        let dt = this.buckets[0];
        if (dt.length)
          for (let qt = 0, Kt = 0;; qt++) {
            if (qt == dt.length) {
              if (Kt) return null;
              Kt = 1, qt = 0
            }
            let Wt = dt[qt];
            if (!this.reused.has(Wt) && (0 == Kt ? Wt.widget.compare(tt) : Wt.widget.constructor == tt.constructor && tt.updateDOM(Wt.dom, this.view, Wt.widget))) return dt.splice(qt, 1), qt < this.index[0] && this.index[0]--, Wt.widget == tt && Wt.length == jt && (497 & Wt.flags) == bt ? (this.reused.set(Wt, 1), Wt) : (this.reused.set(Wt, 2), new lb(Wt.dom, jt, tt, -498 & Wt.flags | bt))
          }
      }
      reuse(tt) {
        return this.reused.set(tt, 1), tt
      }
      maybeReuse(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
        if (!this.reused.has(tt)) return this.reused.set(tt, jt), tt.dom
      }
      clear() {
        for (let tt = 0; tt < this.buckets.length; tt++) this.buckets[tt].length = this.index[tt] = 0
      }
    }
    class Hb {
      constructor(tt, jt, bt, qt, Kt) {
        this.view = tt, this.Yd = qt, this.disallowBlockEffectsFor = Kt, this.openWidget = !1, this.openMarks = 0, this.cache = new Mb(tt), this.text = new Ob(tt.state.doc), this.builder = new vb(this.cache, new nb(tt, tt.contentDOM), dt.t.iter(bt)), this.cache.reused.set(jt, 2), this.old = new Yb(jt), this.reuseWalker = {
          skip: (tt, jt, bt) => {
            if (this.cache.add(tt), tt.isComposite()) return !1
          },
          enter: tt => this.cache.add(tt),
          leave: () => {},
          break: () => {}
        }
      }
      run(tt, jt) {
        let bt = jt && this.getCompositionContext(jt.text);
        for (let dt = 0, qt = 0, Kt = 0;;) {
          let Wt = Kt < tt.length ? tt[Kt++] : null,
            Dt = Wt ? Wt.fromA : this.old.root.length;
          if (Dt > dt) {
            let tt = Dt - dt;
            this.preserve(tt, !Kt, !Wt), dt = Dt, qt += tt
          }
          if (!Wt) break;
          jt && Wt.fromA <= jt.range.fromA && Wt.toA >= jt.range.toA ? (this.forward(Wt.fromA, jt.range.fromA, jt.range.fromA < jt.range.toA ? 1 : -1), this.emit(qt, jt.range.fromB), this.cache.clear(), this.builder.addComposition(jt, bt), this.text.skip(jt.range.toB - jt.range.fromB), this.forward(jt.range.fromA, Wt.toA), this.emit(jt.range.toB, Wt.toB)) : (this.forward(Wt.fromA, Wt.toA), this.emit(qt, Wt.toB)), qt = Wt.toB, dt = Wt.toA
        }
        return this.builder.curLine && this.builder.endLine(), this.builder.root
      }
      preserve(tt, jt, bt) {
        let dt = function(tt) {
            let jt = [];
            for (let bt = tt.parents.length; bt > 1; bt--) {
              let dt = bt == tt.parents.length ? tt.tile : tt.parents[bt].tile;
              dt instanceof Rb && jt.push(dt.mark)
            }
            return jt
          }(this.old),
          qt = this.openMarks;
        this.old.advance(tt, bt ? 1 : -1, {
          skip: (tt, jt, bt) => {
            if (tt.isWidget())
              if (this.openWidget) this.builder.continueWidget(bt - jt);
              else {
                let Kt = bt > 0 || jt < tt.length ? lb.of(tt.widget, this.view, bt - jt, 496 & tt.flags, this.cache.maybeReuse(tt)) : this.cache.reuse(tt);
                256 & Kt.flags ? (Kt.flags &= -2, this.builder.addBlockWidget(Kt)) : (this.builder.ensureLine(null), this.builder.addInlineWidget(Kt, dt, qt), qt = dt.length)
              }
            else if (tt.isText()) this.builder.ensureLine(null), jt || bt != tt.length || this.cache.reused.has(tt) ? (this.cache.add(tt), this.builder.addText(tt.text.slice(jt, bt), dt, qt)) : this.builder.addText(tt.text, dt, qt, this.cache.reuse(tt)), qt = dt.length;
            else if (tt.isLine()) tt.flags &= -2, this.cache.reused.set(tt, 1), this.builder.addLine(tt);
            else if (tt instanceof Bb) this.cache.add(tt);
            else {
              if (!(tt instanceof Rb)) return !1;
              this.builder.ensureLine(null), this.builder.addMark(tt, dt, qt), this.cache.reused.set(tt, 1), qt = dt.length
            }
            this.openWidget = !1
          },
          enter: tt => {
            tt.isLine() ? this.builder.addLineStart(tt.attrs, this.cache.maybeReuse(tt)) : (this.cache.add(tt), tt instanceof Rb && dt.unshift(tt.mark)), this.openWidget = !1
          },
          leave: tt => {
            tt.isLine() ? dt.length && (dt.length = qt = 0) : tt instanceof Rb && (dt.shift(), qt = Math.min(qt, dt.length))
          },
          break: () => {
            this.builder.addBreak(), this.openWidget = !1
          }
        }), this.text.skip(tt)
      }
      emit(tt, jt) {
        let bt = null,
          qt = this.builder,
          Kt = 0,
          Wt = dt.t.spans(this.Yd, tt, jt, {
            point: (tt, jt, dt, Wt, Dt, Qt) => {
              if (dt instanceof Ut) {
                if (this.disallowBlockEffectsFor[Qt]) {
                  if (dt.block) throw new RangeError("Block decorations may not be specified via plugins");
                  if (jt > this.view.state.doc.lineAt(tt).to) throw new RangeError("Decorations that replace line breaks may not be specified via plugins")
                }
                if (Kt = Wt.length, Dt > Wt.length) qt.continueWidget(jt - tt);
                else {
                  let Kt = dt.widget || (dt.block ? eb.block : eb.inline),
                    Qt = function(tt) {
                      let jt = tt.isReplace ? (tt.startSide < 0 ? 64 : 0) | (tt.endSide > 0 ? 128 : 0) : tt.startSide > 0 ? 32 : 16;
                      tt.block && (jt |= 256);
                      return jt
                    }(dt),
                    Ct = this.cache.findWidget(Kt, jt - tt, Qt) || lb.of(Kt, this.view, jt - tt, Qt);
                  dt.block ? (dt.startSide > 0 && qt.addLineStartIfNotCovered(bt), qt.addBlockWidget(Ct)) : (qt.ensureLine(bt), qt.addInlineWidget(Ct, Wt, Dt))
                }
                bt = null
              } else bt = function(tt, jt) {
                let bt = jt.spec.attributes,
                  dt = jt.spec.class;
                if (!bt && !dt) return tt;
                tt || (tt = {
                  class: "cm-line"
                });
                bt && Nt(bt, tt);
                dt && (tt.class += " " + dt);
                return tt
              }(bt, dt);
              jt > tt && this.text.skip(jt - tt)
            },
            span: (tt, jt, dt, Kt) => {
              for (let Wt = tt; Wt < jt;) {
                let Dt = this.text.next(Math.min(512, jt - Wt));
                null == Dt ? (qt.addLineStartIfNotCovered(bt), qt.addBreak(), Wt++) : (qt.ensureLine(bt), qt.addText(Dt, dt, Wt == tt ? Kt : dt.length), Wt += Dt.length), bt = null
              }
            }
          });
        qt.addLineStartIfNotCovered(bt), this.openWidget = Wt > Kt, this.openMarks = Wt
      }
      forward(tt, jt) {
        let bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
        jt - tt <= 10 ? this.old.advance(jt - tt, bt, this.reuseWalker) : (this.old.advance(5, -1, this.reuseWalker), this.old.advance(jt - tt - 10, -1), this.old.advance(5, bt, this.reuseWalker))
      }
      getCompositionContext(tt) {
        let jt = [],
          bt = null;
        for (let dt = tt.parentNode;; dt = dt.parentNode) {
          let tt = pb.get(dt);
          if (dt == this.view.contentDOM) break;
          tt instanceof Rb ? jt.push(tt) : (null === tt || void 0 === tt ? void 0 : tt.isLine()) ? bt = tt : tt instanceof ob || ("DIV" != dt.nodeName || bt || dt == this.view.contentDOM ? bt || jt.push(Rb.of(new mt({
            tagName: dt.nodeName.toLowerCase(),
            attributes: Mt(dt)
          }), dt)) : bt = new rb(dt, sb))
        }
        return {
          line: bt,
          marks: jt
        }
      }
    }

    function cb(tt, jt) {
      let bt = tt => {
        for (let dt of tt.children)
          if ((jt ? dt.isText() : dt.length) || bt(dt)) return !0;
        return !1
      };
      return bt(tt)
    }
    const sb = {
      class: "cm-line"
    };

    function mb(tt) {
      let jt = pb.get(tt);
      return jt && jt.setDOM(tt.cloneNode()), tt
    }
    class eb extends Ht {
      constructor(tt) {
        super(), this.tag = tt
      }
      eq(tt) {
        return tt.tag == this.tag
      }
      toDOM() {
        return document.createElement(this.tag)
      }
      updateDOM(tt) {
        return tt.nodeName.toLowerCase() == this.tag
      }
      get isHidden() {
        return !0
      }
    }
    eb.inline = new eb("span"), eb.block = new eb("div");
    const Ub = new class extends Ht {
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
    class Gb {
      constructor(tt) {
        this.view = tt, this.Yd = [], this.blockWrappers = [], this.dynamicDecorationMap = [!1], this.domChanged = null, this.hasComposition = null, this.editContextFormatting = st.none, this.lastCompositionAfterCursor = !1, this.minWidth = 0, this.minWidthFrom = 0, this.minWidthTo = 0, this.impreciseAnchor = null, this.impreciseHead = null, this.forceSelection = !1, this.lastUpdate = Date.now(), this.updateDeco(), this.tile = new nb(tt, tt.contentDOM), this.updateInner([new Cb(0, 0, 0, tt.state.doc.length)], null)
      }
      update(tt) {
        var jt;
        let bt = tt.changedRanges;
        this.minWidth > 0 && bt.length && (bt.every((tt => {
          let {
            fromA: jt,
            toA: bt
          } = tt;
          return bt < this.minWidthFrom || jt > this.minWidthTo
        })) ? (this.minWidthFrom = tt.changes.mapPos(this.minWidthFrom, 1), this.minWidthTo = tt.changes.mapPos(this.minWidthTo, 1)) : this.minWidth = this.minWidthFrom = this.minWidthTo = 0), this.updateEditContextFormatting(tt);
        let qt = -1;
        this.view.inputState.composing >= 0 && !this.view.observer.editContext && ((null === (jt = this.domChanged) || void 0 === jt ? void 0 : jt.newSel) ? qt = this.domChanged.newSel.head : function(tt, jt) {
          let bt = !1;
          jt && tt.iterChangedRanges(((tt, dt) => {
            tt < jt.to && dt > jt.from && (bt = !0)
          }));
          return bt
        }(tt.changes, this.hasComposition) || tt.selectionSet || (qt = tt.state.selection.main.head));
        let Kt = qt > -1 ? function(tt, jt, bt) {
          let dt = hb(tt, bt);
          if (!dt) return null;
          let {
            node: qt,
            from: Kt,
            to: Wt
          } = dt, Dt = qt.nodeValue;
          if (/[\n\r]/.test(Dt)) return null;
          if (tt.state.doc.sliceString(dt.from, dt.to) != Dt) return null;
          let Qt = jt.invertedDesc;
          return {
            range: new Cb(Qt.mapPos(Kt), Qt.mapPos(Wt), Kt, Wt),
            text: qt
          }
        }(this.view, tt.changes, qt) : null;
        if (this.domChanged = null, this.hasComposition) {
          let {
            from: jt,
            to: dt
          } = this.hasComposition;
          bt = new Cb(jt, dt, tt.changes.mapPos(jt, -1), tt.changes.mapPos(dt, 1)).addToSet(bt.slice())
        }
        this.hasComposition = Kt ? {
          from: Kt.range.fromB,
          to: Kt.range.toB
        } : null, (Yt.ie || Yt.chrome) && !Kt && tt && tt.state.doc.lines != tt.startState.doc.lines && (this.forceSelection = !0);
        let Wt = this.Yd,
          Dt = this.blockWrappers;
        this.updateDeco();
        let Qt = function(tt, jt, bt) {
          let qt = new Zb;
          return dt.t.compare(tt, jt, bt, qt), qt.changes
        }(Wt, this.Yd, tt.changes);
        Qt.length && (bt = Cb.extendWithRanges(bt, Qt));
        let Ct = function(tt, jt, bt) {
          let qt = new Pb;
          return dt.t.compare(tt, jt, bt, qt), qt.changes
        }(Dt, this.blockWrappers, tt.changes);
        return Ct.length && (bt = Cb.extendWithRanges(bt, Ct)), Kt && !bt.some((tt => tt.fromA <= Kt.range.fromA && tt.toA >= Kt.range.toA)) && (bt = Kt.range.addToSet(bt.slice())), !(2 & this.tile.flags && 0 == bt.length) && (this.updateInner(bt, Kt), tt.transactions.length && (this.lastUpdate = Date.now()), !0)
      }
      updateInner(tt, jt) {
        this.view.viewState.mustMeasureContent = !0;
        let {
          observer: bt
        } = this.view;
        bt.ignore((() => {
          if (jt || tt.length) {
            let bt = this.tile,
              dt = new Hb(this.view, bt, this.blockWrappers, this.Yd, this.dynamicDecorationMap);
            jt && pb.get(jt.text) && dt.cache.reused.set(pb.get(jt.text), 2), this.tile = dt.run(tt, jt), xb(bt, dt.cache.reused)
          }
          this.tile.dom.style.height = this.view.viewState.contentHeight / this.view.scaleY + "px", this.tile.dom.style.flexBasis = this.minWidth ? this.minWidth + "px" : "";
          let dt = Yt.chrome || Yt.ios ? {
            node: bt.selectionRange.focusNode,
            written: !1
          } : void 0;
          this.tile.sync(dt), !dt || !dt.written && bt.selectionRange.focusNode == dt.node && this.tile.dom.contains(dt.node) || (this.forceSelection = !0), this.tile.dom.style.height = ""
        }));
        let dt = [];
        if (this.view.viewport.from || this.view.viewport.to < this.view.state.doc.length)
          for (let qt of this.tile.children) qt.isWidget() && qt.widget instanceof ub && dt.push(qt.dom);
        bt.updateGaps(dt)
      }
      updateEditContextFormatting(tt) {
        this.editContextFormatting = this.editContextFormatting.map(tt.changes);
        for (let jt of tt.transactions)
          for (let tt of jt.effects) tt.is(Ej) && (this.editContextFormatting = tt.value)
      }
      updateSelection() {
        let tt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        !(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && this.view.observer.selectionRange.focusNode || this.view.observer.readSelectionRange();
        let {
          dom: jt
        } = this.tile, bt = this.view.root.activeElement, dt = bt == jt, qt = !dt && !(this.view.state.facet(yj) || jt.tabIndex > -1) && ut(jt, this.view.observer.selectionRange) && !(bt && jt.contains(bt));
        if (!(dt || tt || qt)) return;
        let Kt = this.forceSelection;
        this.forceSelection = !1;
        let Wt, Dt, Qt = this.view.state.selection.main;
        if (Qt.empty ? Dt = Wt = this.inlineDOMNearPos(Qt.anchor, Qt.assoc || 1) : (Dt = this.inlineDOMNearPos(Qt.head, Qt.head == Qt.from ? 1 : -1), Wt = this.inlineDOMNearPos(Qt.anchor, Qt.anchor == Qt.from ? 1 : -1)), Yt.gecko && Qt.empty && !this.hasComposition && (1 == (Ct = Wt).node.nodeType && Ct.node.firstChild && (0 == Ct.offset || "false" == Ct.node.childNodes[Ct.offset - 1].contentEditable) && (Ct.offset == Ct.node.childNodes.length || "false" == Ct.node.childNodes[Ct.offset].contentEditable))) {
          let tt = document.createTextNode("");
          this.view.observer.ignore((() => Wt.node.insertBefore(tt, Wt.node.childNodes[Wt.offset] || null))), Wt = Dt = new Qj(tt, 0), Kt = !0
        }
        var Ct;
        let Jt = this.view.observer.selectionRange;
        !Kt && Jt.focusNode && (Xt(Wt.node, Wt.offset, Jt.anchorNode, Jt.anchorOffset) && Xt(Dt.node, Dt.offset, Jt.focusNode, Jt.focusOffset) || this.suppressWidgetCursorChange(Jt, Qt)) || (this.view.observer.ignore((() => {
          Yt.android && Yt.chrome && jt.contains(Jt.focusNode) && function(tt, jt) {
            for (let bt = tt; bt && bt != jt; bt = bt.assignedSlot || bt.parentNode)
              if (1 == bt.nodeType && "false" == bt.contentEditable) return !0;
            return !1
          }(Jt.focusNode, jt) && (jt.blur(), jt.focus({
            preventScroll: !0
          }));
          let tt = Zt(this.view.root);
          if (tt)
            if (Qt.empty) {
              if (Yt.gecko) {
                let tt = (dt = Wt.node, Kt = Wt.offset, 1 != dt.nodeType ? 0 : (Kt && "false" == dt.childNodes[Kt - 1].contentEditable ? 1 : 0) | (Kt < dt.childNodes.length && "false" == dt.childNodes[Kt].contentEditable ? 2 : 0));
                if (tt && 3 != tt) {
                  let jt = (1 == tt ? Dj : aj)(Wt.node, Wt.offset);
                  jt && (Wt = new Qj(jt.node, jt.offset))
                }
              }
              tt.collapse(Wt.node, Wt.offset), null != Qt.bidiLevel && void 0 !== tt.caretBidiLevel && (tt.caretBidiLevel = Qt.bidiLevel)
            } else if (tt.extend) {
            tt.collapse(Wt.node, Wt.offset);
            try {
              tt.extend(Dt.node, Dt.offset)
            } catch (Ct) {}
          } else {
            let jt = document.createRange();
            Qt.anchor > Qt.head && ([Wt, Dt] = [Dt, Wt]), jt.setEnd(Dt.node, Dt.offset), jt.setStart(Wt.node, Wt.offset), tt.removeAllRanges(), tt.addRange(jt)
          } else;
          var dt, Kt;
          qt && this.view.root.activeElement == jt && (jt.blur(), bt && bt.focus())
        })), this.view.observer.setSelectionRange(Wt, Dt)), this.impreciseAnchor = Wt.precise ? null : new Qj(Jt.anchorNode, Jt.anchorOffset), this.impreciseHead = Dt.precise ? null : new Qj(Jt.focusNode, Jt.focusOffset)
      }
      suppressWidgetCursorChange(tt, jt) {
        return this.hasComposition && jt.empty && Xt(tt.focusNode, tt.focusOffset, tt.anchorNode, tt.anchorOffset) && this.posFromDOM(tt.focusNode, tt.focusOffset) == jt.head
      }
      enforceCursorAssoc() {
        if (this.hasComposition) return;
        let {
          view: tt
        } = this, jt = tt.state.selection.main, bt = Zt(tt.root), {
          anchorNode: dt,
          anchorOffset: qt
        } = tt.observer.selectionRange;
        if (!bt || !jt.empty || !jt.assoc || !bt.modify) return;
        let Kt = this.lineAt(jt.head, jt.assoc);
        if (!Kt) return;
        let Wt = Kt.posAtStart;
        if (jt.head == Wt || jt.head == Wt + Kt.length) return;
        let Dt = this.coordsAt(jt.head, -1),
          Qt = this.coordsAt(jt.head, 1);
        if (!Dt || !Qt || Dt.bottom > Qt.top) return;
        let Ct = this.domAtPos(jt.head + jt.assoc, jt.assoc);
        bt.collapse(Ct.node, Ct.offset), bt.modify("move", jt.assoc < 0 ? "forward" : "backward", "lineboundary"), tt.observer.readSelectionRange();
        let Jt = tt.observer.selectionRange;
        tt.docView.posFromDOM(Jt.anchorNode, Jt.anchorOffset) != jt.from && bt.collapse(dt, qt)
      }
      posFromDOM(tt, jt) {
        let bt = this.tile.nearest(tt);
        if (!bt) return 2 & this.tile.dom.compareDocumentPosition(tt) ? 0 : this.view.state.doc.length;
        let dt = bt.posAtStart;
        if (!bt.isComposite()) return bt.isText() ? tt == bt.dom ? dt + jt : dt + (jt ? bt.length : 0) : dt;
        {
          let qt;
          if (tt == bt.dom) qt = bt.dom.childNodes[jt];
          else {
            let dt = 0 == Lt(tt) ? 0 : 0 == jt ? -1 : 1;
            for (;;) {
              let jt = tt.parentNode;
              if (jt == bt.dom) break;
              0 == dt && jt.firstChild != jt.lastChild && (dt = tt == jt.firstChild ? -1 : 1), tt = jt
            }
            qt = dt < 0 ? tt : tt.nextSibling
          }
          if (qt == bt.dom.firstChild) return dt;
          for (; qt && !pb.get(qt);) qt = qt.nextSibling;
          if (!qt) return dt + bt.length;
          for (let tt = 0, jt = dt;; tt++) {
            let dt = bt.children[tt];
            if (dt.dom == qt) return jt;
            jt += dt.length + dt.breakAfter
          }
        }
      }
      domAtPos(tt, jt) {
        let {
          tile: bt,
          offset: dt
        } = this.tile.resolveBlock(tt, jt);
        return bt.isWidget() ? bt.domPosFor(tt, jt) : bt.domIn(dt, jt)
      }
      inlineDOMNearPos(tt, jt) {
        let bt, dt, qt = -1,
          Kt = !1,
          Wt = -1,
          Dt = !1;
        return this.tile.blockTiles(((jt, Qt) => {
          if (jt.isWidget()) {
            if (32 & jt.flags && Qt >= tt) return !0;
            16 & jt.flags && (Kt = !0)
          } else {
            let Ct = Qt + jt.length;
            if (Qt <= tt && (bt = jt, qt = tt - Qt, Kt = Ct < tt), Ct >= tt && !dt && (dt = jt, Wt = tt - Qt, Dt = Qt > tt), Qt > tt && dt) return !0
          }
        })), bt || dt ? (Kt && dt ? bt = null : Dt && bt && (dt = null), bt && jt < 0 || !dt ? bt.domIn(qt, jt) : dt.domIn(Wt, jt)) : this.domAtPos(tt, jt)
      }
      coordsAt(tt, jt) {
        let {
          tile: bt,
          offset: dt
        } = this.tile.resolveBlock(tt, jt);
        return bt.isWidget() ? bt.widget instanceof ub ? null : bt.coordsInWidget(dt, jt, !0) : bt.coordsIn(dt, jt)
      }
      lineAt(tt, jt) {
        let {
          tile: bt
        } = this.tile.resolveBlock(tt, jt);
        return bt.isLine() ? bt : null
      }
      coordsForChar(tt) {
        let {
          tile: jt,
          offset: bt
        } = this.tile.resolveBlock(tt, 1);
        if (!jt.isLine()) return null;
        return function tt(jt, bt) {
          if (jt.isComposite())
            for (let dt of jt.children) {
              if (dt.length >= bt) {
                let jt = tt(dt, bt);
                if (jt) return jt
              }
              if ((bt -= dt.length) < 0) break
            } else if (jt.isText() && bt < jt.length) {
              let tt = (0, dt.S)(jt.text, bt);
              if (tt == bt) return null;
              let qt = qj(jt.dom, bt, tt).getClientRects();
              for (let jt = 0; jt < qt.length; jt++) {
                let tt = qt[jt];
                if (jt == qt.length - 1 || tt.top < tt.bottom && tt.left < tt.right) return tt
              }
            } return null
        }(jt, bt)
      }
      measureVisibleLineHeights(tt) {
        let jt = [],
          {
            from: bt,
            to: dt
          } = tt,
          qt = this.view.contentDOM.clientWidth,
          Kt = qt > Math.max(this.view.scrollDOM.clientWidth, this.minWidth) + 1,
          Wt = -1,
          Dt = this.view.textDirection == Cj.LTR,
          Qt = 0,
          Ct = (tt, Jt, Vt) => {
            for (let pt = 0; pt < tt.children.length && !(Jt > dt); pt++) {
              let dt = tt.children[pt],
                It = Jt + dt.length,
                Tt = dt.dom.getBoundingClientRect(),
                {
                  height: nt
                } = Tt;
              if (Vt && !pt && (Qt += Tt.top - Vt.top), dt instanceof ob) It > bt && Ct(dt, Jt, Tt);
              else if (Jt >= bt && (Qt > 0 && jt.push(-Qt), jt.push(nt + Qt), Qt = 0, Kt)) {
                let tt = dt.dom.lastChild,
                  jt = tt ? gt(tt) : [];
                if (jt.length) {
                  let tt = jt[jt.length - 1],
                    bt = Dt ? tt.right - Tt.left : Tt.right - tt.left;
                  bt > Wt && (Wt = bt, this.minWidth = qt, this.minWidthFrom = Jt, this.minWidthTo = It)
                }
              }
              Vt && pt == tt.children.length - 1 && (Qt += Vt.bottom - Tt.bottom), Jt = It + dt.breakAfter
            }
          };
        return Ct(this.tile, 0, null), jt
      }
      textDirectionAt(tt) {
        let {
          tile: jt
        } = this.tile.resolveBlock(tt, 1);
        return "rtl" == getComputedStyle(jt.dom).direction ? Cj.RTL : Cj.LTR
      }
      measureTextSize() {
        let tt = this.tile.blockTiles((tt => {
          if (tt.isLine() && tt.children.length && tt.length <= 20) {
            let jt, bt = 0;
            for (let dt of tt.children) {
              if (!dt.isText() || /[^ -~]/.test(dt.text)) return;
              let tt = gt(dt.dom);
              if (1 != tt.length) return;
              bt += tt[0].width, jt = tt[0].height
            }
            if (bt) return {
              lineHeight: tt.dom.getBoundingClientRect().height,
              charWidth: bt / tt.length,
              textHeight: jt
            }
          }
        }));
        if (tt) return tt;
        let jt, bt, dt, qt = document.createElement("div");
        return qt.className = "cm-line", qt.style.width = "99999px", qt.style.position = "absolute", qt.textContent = "abc def ghi jkl mno pqr stu", this.view.observer.ignore((() => {
          this.tile.dom.appendChild(qt);
          let tt = gt(qt.firstChild)[0];
          jt = qt.getBoundingClientRect().height, bt = tt && tt.width ? tt.width / 27 : 7, dt = tt && tt.height ? tt.height : jt, qt.remove()
        })), {
          lineHeight: jt,
          charWidth: bt,
          textHeight: dt
        }
      }
      computeBlockGapDeco() {
        let tt = [],
          jt = this.view.viewState;
        for (let bt = 0, dt = 0;; dt++) {
          let qt = dt == jt.viewports.length ? null : jt.viewports[dt],
            Kt = qt ? qt.from - 1 : this.view.state.doc.length;
          if (Kt > bt) {
            let dt = (jt.lineBlockAt(Kt).bottom - jt.lineBlockAt(bt).top) / this.view.scaleY;
            tt.push(st.replace({
              widget: new ub(dt),
              block: !0,
              inclusive: !0,
              isBlockGap: !0
            }).range(bt, Kt))
          }
          if (!qt) break;
          bt = qt.to + 1
        }
        return st.set(tt)
      }
      updateDeco() {
        let tt = 1,
          jt = this.view.state.facet(jb).map((jt => (this.dynamicDecorationMap[tt++] = "function" == typeof jt) ? jt(this.view) : jt)),
          bt = !1,
          qt = this.view.state.facet(db).map(((tt, jt) => {
            let dt = "function" == typeof tt;
            return dt && (bt = !0), dt ? tt(this.view) : tt
          }));
        for (qt.length && (this.dynamicDecorationMap[tt++] = bt, jt.push(dt.t.join(qt))), this.Yd = [this.editContextFormatting, ...jt, this.computeBlockGapDeco(), this.view.viewState.lineGapDeco]; tt < this.Yd.length;) this.dynamicDecorationMap[tt++] = !1;
        this.blockWrappers = this.view.state.facet(bb).map((tt => "function" == typeof tt ? tt(this.view) : tt))
      }
      scrollIntoView(tt) {
        var jt;
        if (tt.isSnapshot) {
          let jt = this.view.viewState.lineBlockAt(tt.range.head);
          return this.view.scrollDOM.scrollTop = jt.top - tt.yMargin, void(this.view.scrollDOM.scrollLeft = tt.xMargin)
        }
        for (let Jt of this.view.state.facet(uj)) try {
          if (Jt(this.view, tt.range, tt)) return !0
        } catch (Ct) {
          Fj(this.view.state, Ct, "scroll handler")
        }
        let bt, {
            range: dt
          } = tt,
          qt = this.coordsAt(dt.head, null !== (jt = dt.assoc) && void 0 !== jt ? jt : dt.empty ? 0 : dt.head > dt.anchor ? -1 : 1);
        if (!qt) return;
        !dt.empty && (bt = this.coordsAt(dt.anchor, dt.anchor > dt.head ? -1 : 1)) && (qt = {
          left: Math.min(qt.left, bt.left),
          top: Math.min(qt.top, bt.top),
          right: Math.max(qt.right, bt.right),
          bottom: Math.max(qt.bottom, bt.bottom)
        });
        let Kt = ab(this.view),
          Wt = {
            left: qt.left - Kt.left,
            top: qt.top - Kt.top,
            right: qt.right + Kt.right,
            bottom: qt.bottom + Kt.bottom
          },
          {
            offsetWidth: Dt,
            offsetHeight: Qt
          } = this.view.scrollDOM;
        if (function(tt, jt, bt, dt, qt, Kt, Wt, Dt) {
            let Qt = tt.ownerDocument,
              Ct = Qt.defaultView || window;
            for (let Jt = tt, Vt = !1; Jt && !Vt;)
              if (1 == Jt.nodeType) {
                let tt, pt = Jt == Qt.body,
                  It = 1,
                  Tt = 1;
                if (pt) tt = ft(Ct);
                else {
                  if (/^(fixed|sticky)$/.test(getComputedStyle(Jt).position) && (Vt = !0), Jt.scrollHeight <= Jt.clientHeight && Jt.scrollWidth <= Jt.clientWidth) {
                    Jt = Jt.assignedSlot || Jt.parentNode;
                    continue
                  }
                  let jt = Jt.getBoundingClientRect();
                  ({
                    scaleX: It,
                    scaleY: Tt
                  } = wt(Jt, jt)), tt = {
                    left: jt.left,
                    right: jt.left + Jt.clientWidth * It,
                    top: jt.top,
                    bottom: jt.top + Jt.clientHeight * Tt
                  }
                }
                let nt = 0,
                  ot = 0;
                if ("nearest" == qt) jt.top < tt.top + Wt ? (ot = jt.top - (tt.top + Wt), bt > 0 && jt.bottom > tt.bottom + ot && (ot = jt.bottom - tt.bottom + Wt)) : jt.bottom > tt.bottom - Wt && (ot = jt.bottom - tt.bottom + Wt, bt < 0 && jt.top - ot < tt.top && (ot = jt.top - (tt.top + Wt)));
                else {
                  let dt = jt.bottom - jt.top,
                    Kt = tt.bottom - tt.top;
                  ot = ("center" == qt && dt <= Kt ? jt.top + dt / 2 - Kt / 2 : "start" == qt || "center" == qt && bt < 0 ? jt.top - Wt : jt.bottom - Kt + Wt) - tt.top
                }
                if ("nearest" == dt ? jt.left < tt.left + Kt ? (nt = jt.left - (tt.left + Kt), bt > 0 && jt.right > tt.right + nt && (nt = jt.right - tt.right + Kt)) : jt.right > tt.right - Kt && (nt = jt.right - tt.right + Kt, bt < 0 && jt.left < tt.left + nt && (nt = jt.left - (tt.left + Kt))) : nt = ("center" == dt ? jt.left + (jt.right - jt.left) / 2 - (tt.right - tt.left) / 2 : "start" == dt == Dt ? jt.left - Kt : jt.right - (tt.right - tt.left) + Kt) - tt.left, nt || ot)
                  if (pt) Ct.scrollBy(nt, ot);
                  else {
                    let tt = 0,
                      bt = 0;
                    if (ot) {
                      let tt = Jt.scrollTop;
                      Jt.scrollTop += ot / Tt, bt = (Jt.scrollTop - tt) * Tt
                    }
                    if (nt) {
                      let jt = Jt.scrollLeft;
                      Jt.scrollLeft += nt / It, tt = (Jt.scrollLeft - jt) * It
                    }
                    jt = {
                      left: jt.left - tt,
                      top: jt.top - bt,
                      right: jt.right - tt,
                      bottom: jt.bottom - bt
                    }, tt && Math.abs(tt - nt) < 1 && (dt = "nearest"), bt && Math.abs(bt - ot) < 1 && (qt = "nearest")
                  } if (pt) break;
                (jt.top < tt.top || jt.bottom > tt.bottom || jt.left < tt.left || jt.right > tt.right) && (jt = {
                  left: Math.max(jt.left, tt.left),
                  right: Math.min(jt.right, tt.right),
                  top: Math.max(jt.top, tt.top),
                  bottom: Math.min(jt.bottom, tt.bottom)
                }), Jt = Jt.assignedSlot || Jt.parentNode
              } else {
                if (11 != Jt.nodeType) break;
                Jt = Jt.host
              }
          }(this.view.scrollDOM, Wt, dt.head < dt.anchor ? -1 : 1, tt.x, tt.y, Math.max(Math.min(tt.xMargin, Dt), -Dt), Math.max(Math.min(tt.yMargin, Qt), -Qt), this.view.textDirection == Cj.LTR), window.visualViewport && window.innerHeight - window.visualViewport.height > 1 && (qt.top > window.pageYOffset + window.visualViewport.offsetTop + window.visualViewport.height || qt.bottom < window.pageYOffset + window.visualViewport.offsetTop)) {
          let tt = this.view.docView.lineAt(dt.head, 1);
          tt && tt.dom.scrollIntoView({
            block: "nearest"
          })
        }
      }
      lineHasWidget(tt) {
        let jt = tt => tt.isWidget() || tt.children.some(jt);
        return jt(this.tile.resolveBlock(tt, 1).tile)
      }
      destroy() {
        xb(this.tile)
      }
    }

    function xb(tt, jt) {
      let bt = null === jt || void 0 === jt ? void 0 : jt.get(tt);
      if (1 != bt) {
        null == bt && tt.destroy();
        for (let bt of tt.children) xb(bt, jt)
      }
    }

    function hb(tt, jt) {
      let bt = tt.observer.selectionRange;
      if (!bt.focusNode) return null;
      let dt = Dj(bt.focusNode, bt.focusOffset),
        qt = aj(bt.focusNode, bt.focusOffset),
        Kt = dt || qt;
      if (qt && dt && qt.node != dt.node) {
        let jt = pb.get(qt.node);
        if (!jt || jt.isText() && jt.text != qt.node.nodeValue) Kt = qt;
        else if (tt.docView.lastCompositionAfterCursor) {
          let tt = pb.get(dt.node);
          !tt || tt.isText() && tt.text != dt.node.nodeValue || (Kt = qt)
        }
      }
      if (tt.docView.lastCompositionAfterCursor = Kt != dt, !Kt) return null;
      let Wt = jt - Kt.offset;
      return {
        from: Wt,
        to: Wt + Kt.node.nodeValue.length,
        node: Kt.node
      }
    }
    let Zb = class {
      constructor() {
        this.changes = []
      }
      compareRange(tt, jt) {
        xt(tt, jt, this.changes)
      }
      comparePoint(tt, jt) {
        xt(tt, jt, this.changes)
      }
      boundChange(tt) {
        xt(tt, tt, this.changes)
      }
    };
    class Pb {
      constructor() {
        this.changes = []
      }
      compareRange(tt, jt) {
        xt(tt, jt, this.changes)
      }
      comparePoint() {}
      boundChange(tt) {
        xt(tt, tt, this.changes)
      }
    }
    class ub extends Ht {
      constructor(tt) {
        super(), this.height = tt
      }
      toDOM() {
        let tt = document.createElement("div");
        return tt.className = "cm-gap", this.updateDOM(tt), tt
      }
      eq(tt) {
        return tt.height == this.height
      }
      updateDOM(tt) {
        return tt.style.height = this.height + "px", !0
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

    function gb(tt, jt, bt) {
      let dt = tt.lineBlockAt(jt);
      if (Array.isArray(dt.type)) {
        let tt;
        for (let qt of dt.type) {
          if (qt.from > jt) break;
          if (!(qt.to < jt)) {
            if (qt.from < jt && qt.to > jt) return qt;
            tt && (qt.type != ct.Text || tt.type == qt.type && !(bt < 0 ? qt.from < jt : qt.to > jt)) || (tt = qt)
          }
        }
        return tt || dt
      }
      return dt
    }

    function Xb(tt, jt, bt, dt) {
      let qt = tt.state.doc.lineAt(jt.head),
        Kt = tt.bidiSpans(qt),
        Wt = tt.textDirectionAt(qt.from);
      for (let Dt = jt, Qt = null;;) {
        let jt = Sj(qt, Kt, Wt, Dt, bt),
          Ct = Oj;
        if (!jt) {
          if (qt.number == (bt ? tt.state.doc.lines : 1)) return Dt;
          Ct = "\n", qt = tt.state.doc.line(qt.number + (bt ? 1 : -1)), Kt = tt.bidiSpans(qt), jt = tt.visualLineSide(qt, !bt)
        }
        if (Qt) {
          if (!Qt(Ct)) return Dt
        } else {
          if (!dt) return jt;
          Qt = dt(Ct)
        }
        Dt = jt
      }
    }

    function Eb(tt, jt, bt) {
      for (;;) {
        let dt = 0;
        for (let qt of tt) qt.between(jt - 1, jt + 1, ((tt, qt, Kt) => {
          if (jt > tt && jt < qt) {
            let Kt = dt || bt || (jt - tt < qt - jt ? -1 : 1);
            jt = Kt < 0 ? tt : qt, dt = Kt
          }
        }));
        if (!dt) return jt
      }
    }

    function Fb(tt, jt) {
      let bt = null;
      for (let qt = 0; qt < jt.Dn.length; qt++) {
        let Kt = jt.Dn[qt],
          Wt = null;
        if (Kt.empty) {
          let jt = Eb(tt, Kt.from, 0);
          jt != Kt.from && (Wt = dt.e.cursor(jt, -1))
        } else {
          let jt = Eb(tt, Kt.from, -1),
            bt = Eb(tt, Kt.to, 1);
          jt == Kt.from && bt == Kt.to || (Wt = dt.e.range(Kt.from == Kt.anchor ? jt : bt, Kt.from == Kt.head ? jt : bt))
        }
        Wt && (bt || (bt = jt.Dn.slice()), bt[qt] = Wt)
      }
      return bt ? dt.e.create(bt, jt.mainIndex) : jt
    }

    function yb(tt, jt, bt) {
      let qt = Eb(tt.state.facet(qb).map((jt => jt(tt))), bt.from, jt.head > bt.from ? -1 : 1);
      return qt == bt.from ? bt : dt.e.cursor(qt, qt < bt.from ? 1 : -1)
    }
    class Lb {
      constructor(tt, jt) {
        this.pos = tt, this.assoc = jt
      }
    }

    function kb(tt, jt, bt, qt) {
      let Kt, Wt = tt.contentDOM.getBoundingClientRect(),
        Dt = Wt.top + tt.viewState.paddingTop,
        {
          x: Qt,
          y: Ct
        } = jt,
        Jt = Ct - Dt;
      for (;;) {
        if (Jt < 0) return new Lb(0, 1);
        if (Jt > tt.viewState.docHeight) return new Lb(tt.state.doc.length, -1);
        if (Kt = tt.elementAtHeight(Jt), null == qt) break;
        if (Kt.type == ct.Text) {
          if (qt < 0 ? Kt.to < tt.viewport.from : Kt.from > tt.viewport.to) break;
          let jt = tt.docView.coordsAt(qt < 0 ? Kt.from : Kt.to, qt > 0 ? -1 : 1);
          if (jt && (qt < 0 ? jt.top <= Jt + Dt : jt.bottom >= Jt + Dt)) break
        }
        let jt = tt.viewState.heightOracle.textHeight / 2;
        Jt = qt > 0 ? Kt.bottom + jt : Kt.top - jt
      }
      if (tt.viewport.from >= Kt.to || tt.viewport.to <= Kt.from) {
        if (bt) return null;
        if (Kt.type == ct.Text) {
          let jt = function(tt, jt, bt, qt, Kt) {
            let Wt = Math.round((qt - jt.left) * tt.defaultCharacterWidth);
            if (tt.lineWrapping && bt.height > 1.5 * tt.defaultLineHeight) {
              let jt = tt.viewState.heightOracle.textHeight;
              Wt += Math.floor((Kt - bt.top - .5 * (tt.defaultLineHeight - jt)) / jt) * tt.viewState.heightOracle.lineLength
            }
            let Dt = tt.state.sliceDoc(bt.from, bt.to);
            return bt.from + (0, dt.U)(Dt, Wt, tt.state.tabSize)
          }(tt, Wt, Kt, Qt, Ct);
          return new Lb(jt, jt == Kt.from ? 1 : -1)
        }
      }
      if (Kt.type != ct.Text) return Jt < (Kt.top + Kt.bottom) / 2 ? new Lb(Kt.from, 1) : new Lb(Kt.to, -1);
      let Vt = tt.docView.lineAt(Kt.from, 2);
      return Vt && Vt.length == Kt.length || (Vt = tt.docView.lineAt(Kt.from, -2)), new fb(tt, Qt, Ct, tt.textDirectionAt(Kt.from)).scanTile(Vt, Kt.from)
    }
    class fb {
      constructor(tt, jt, bt, dt) {
        this.view = tt, this.x = jt, this.y = bt, this.baseDir = dt, this.line = null, this.spans = null
      }
      bidiSpansAt(tt) {
        return (!this.line || this.line.from > tt || this.line.to < tt) && (this.line = this.view.state.doc.lineAt(tt), this.spans = this.view.bidiSpans(this.line)), this
      }
      baseDirAt(tt, jt) {
        let {
          line: bt,
          spans: dt
        } = this.bidiSpansAt(tt);
        return dt[Rj.find(dt, tt - bt.from, -1, jt)].level == this.baseDir
      }
      dirAt(tt, jt) {
        let {
          line: bt,
          spans: dt
        } = this.bidiSpansAt(tt);
        return dt[Rj.find(dt, tt - bt.from, -1, jt)].dir
      }
      bidiIn(tt, jt) {
        let {
          spans: bt,
          line: dt
        } = this.bidiSpansAt(tt);
        return bt.length > 1 || bt.length && (bt[0].level != this.baseDir || bt[0].to + dt.from < jt)
      }
      scan(tt, jt) {
        let bt, dt, qt, Kt = 0,
          Wt = tt.length - 1,
          Dt = new Set,
          Qt = this.bidiIn(tt[0], tt[Wt]),
          Ct = -1,
          Jt = 1e9;
        tt: for (; Kt < Wt;) {
          let Vt = Wt - Kt,
            pt = Kt + Wt >> 1;
          jt: if (Dt.has(pt)) {
            let tt = Kt + Math.floor(Math.random() * Vt);
            for (let jt = 0; jt < Vt; jt++) {
              if (!Dt.has(tt)) {
                pt = tt;
                break jt
              }
              tt++, tt == Wt && (tt = Kt)
            }
            break tt
          } Dt.add(pt);
          let It = jt(pt);
          if (It)
            for (let jt = 0; jt < It.length; jt++) {
              let Dt = It[jt],
                Vt = 0;
              if (!(0 == Dt.width && It.length > 1)) {
                if (Dt.bottom < this.y)(!bt || bt.bottom < Dt.bottom) && (bt = Dt), Vt = 1;
                else if (Dt.top > this.y)(!dt || dt.top > Dt.top) && (dt = Dt), Vt = -1;
                else {
                  let tt = Dt.left > this.x ? this.x - Dt.left : Dt.right < this.x ? this.x - Dt.right : 0,
                    jt = Math.abs(tt);
                  jt < Jt && (Ct = pt, Jt = jt, qt = Dt), tt && (Vt = tt < 0 == (this.baseDir == Cj.LTR) ? -1 : 1)
                } - 1 != Vt || Qt && !this.baseDirAt(tt[pt], 1) ? 1 != Vt || Qt && !this.baseDirAt(tt[pt + 1], -1) || (Kt = pt + 1) : Wt = pt
              }
            }
        }
        if (!qt) {
          let qt = bt && (!dt || this.y - bt.bottom < dt.top - this.y) ? bt : dt;
          return this.y = (qt.top + qt.bottom) / 2, this.scan(tt, jt)
        }
        if (Jt) {
          if (bt && bt.bottom > qt.top) return this.y = bt.bottom - 1, this.scan(tt, jt);
          if (dt && dt.top < qt.bottom) return this.y = dt.top + 1, this.scan(tt, jt)
        }
        let Vt = (Qt ? this.dirAt(tt[Ct], 1) : this.baseDir) == Cj.LTR;
        return {
          i: Ct,
          after: this.x > (qt.left + qt.right) / 2 == Vt
        }
      }
      scanText(tt, jt) {
        let bt = [];
        for (let Kt = 0; Kt < tt.length; Kt = (0, dt.S)(tt.text, Kt)) bt.push(jt + Kt);
        bt.push(jt + tt.length);
        let qt = this.scan(bt, (dt => {
          let qt = bt[dt] - jt,
            Kt = bt[dt + 1] - jt;
          return qj(tt.dom, qt, Kt).getClientRects()
        }));
        return qt.after ? new Lb(bt[qt.i + 1], -1) : new Lb(bt[qt.i], 1)
      }
      scanTile(tt, jt) {
        if (!tt.length) return new Lb(jt, 1);
        if (1 == tt.children.length) {
          let bt = tt.children[0];
          if (bt.isText()) return this.scanText(bt, jt);
          if (bt.isComposite()) return this.scanTile(bt, jt)
        }
        let bt = [jt];
        for (let Wt = 0, Dt = jt; Wt < tt.children.length; Wt++) bt.push(Dt += tt.children[Wt].length);
        let dt = this.scan(bt, (jt => {
            let bt = tt.children[jt];
            return 48 & bt.flags ? null : (1 == bt.dom.nodeType ? bt.dom : qj(bt.dom, 0, bt.length)).getClientRects()
          })),
          qt = tt.children[dt.i],
          Kt = bt[dt.i];
        return qt.isText() ? this.scanText(qt, Kt) : qt.isComposite() ? this.scanTile(qt, Kt) : dt.after ? new Lb(bt[dt.i + 1], -1) : new Lb(Kt, 1)
      }
    }
    const wb = "\uffff";
    class Ab {
      constructor(tt, jt) {
        this.points = tt, this.view = jt, this.text = "", this.lineSeparator = jt.state.facet(dt.h.lineSeparator)
      }
      append(tt) {
        this.text += tt
      }
      lineBreak() {
        this.text += wb
      }
      readRange(tt, jt) {
        if (!tt) return this;
        let bt = tt.parentNode;
        for (let dt = tt;;) {
          this.findPointBefore(bt, dt);
          let tt = this.text.length;
          this.readNode(dt);
          let qt = pb.get(dt),
            Kt = dt.nextSibling;
          if (Kt == jt) {
            (null === qt || void 0 === qt ? void 0 : qt.breakAfter) && !Kt && bt != this.view.contentDOM && this.lineBreak();
            break
          }
          let Wt = pb.get(Kt);
          (qt && Wt ? qt.breakAfter : (qt ? qt.breakAfter : Ft(dt)) || Ft(Kt) && ("BR" != dt.nodeName || (null === qt || void 0 === qt ? void 0 : qt.isWidget())) && this.text.length > tt) && !jd(Kt, jt) && this.lineBreak(), dt = Kt
        }
        return this.findPointBefore(bt, jt), this
      }
      readTextNode(tt) {
        let jt = tt.nodeValue;
        for (let bt of this.points) bt.node == tt && (bt.pos = this.text.length + Math.min(bt.offset, jt.length));
        for (let bt = 0, dt = this.lineSeparator ? null : /\r\n?|\n/g;;) {
          let qt, Kt = -1,
            Wt = 1;
          if (this.lineSeparator ? (Kt = jt.indexOf(this.lineSeparator, bt), Wt = this.lineSeparator.length) : (qt = dt.exec(jt)) && (Kt = qt.index, Wt = qt[0].length), this.append(jt.slice(bt, Kt < 0 ? jt.length : Kt)), Kt < 0) break;
          if (this.lineBreak(), Wt > 1)
            for (let jt of this.points) jt.node == tt && jt.pos > this.text.length && (jt.pos -= Wt - 1);
          bt = Kt + Wt
        }
      }
      readNode(tt) {
        let jt = pb.get(tt),
          bt = jt && jt.overrideDOMText;
        if (null != bt) {
          this.findPointInside(tt, bt.length);
          for (let tt = bt.iter(); !tt.next().done;) tt.lineBreak ? this.lineBreak() : this.append(tt.value)
        } else 3 == tt.nodeType ? this.readTextNode(tt) : "BR" == tt.nodeName ? tt.nextSibling && this.lineBreak() : 1 == tt.nodeType && this.readRange(tt.firstChild, null)
      }
      findPointBefore(tt, jt) {
        for (let bt of this.points) bt.node == tt && tt.childNodes[bt.offset] == jt && (bt.pos = this.text.length)
      }
      findPointInside(tt, jt) {
        for (let bt of this.points)(3 == tt.nodeType ? bt.node == tt : tt.contains(bt.node)) && (bt.pos = this.text.length + (td(tt, bt.node, bt.offset) ? jt : 0))
      }
    }

    function td(tt, jt, bt) {
      for (;;) {
        if (!jt || bt < Lt(jt)) return !1;
        if (jt == tt) return !0;
        bt = Et(jt) + 1, jt = jt.parentNode
      }
    }

    function jd(tt, jt) {
      let bt;
      for (; tt != jt && tt; tt = tt.nextSibling) {
        let jt = pb.get(tt);
        if (!(null === jt || void 0 === jt ? void 0 : jt.isWidget())) return !1;
        jt && (bt || (bt = [])).push(jt)
      }
      if (bt)
        for (let dt of bt) {
          let tt = dt.overrideDOMText;
          if (null === tt || void 0 === tt ? void 0 : tt.length) return !1
        }
      return !0
    }
    class bd {
      constructor(tt, jt) {
        this.node = tt, this.offset = jt, this.pos = -1
      }
    }
    class dd {
      constructor(tt, jt, bt, qt) {
        this.typeOver = qt, this.bounds = null, this.text = "", this.domChanged = jt > -1;
        let {
          impreciseHead: Kt,
          impreciseAnchor: Wt
        } = tt.docView, Dt = tt.state.selection;
        if (tt.state.readOnly && jt > -1) this.newSel = null;
        else if (jt > -1 && (this.bounds = qd(tt.docView.tile, jt, bt, 0))) {
          let jt = Kt || Wt ? [] : function(tt) {
              let jt = [];
              if (tt.root.activeElement != tt.contentDOM) return jt;
              let {
                anchorNode: bt,
                anchorOffset: dt,
                focusNode: qt,
                focusOffset: Kt
              } = tt.observer.selectionRange;
              bt && (jt.push(new bd(bt, dt)), qt == bt && Kt == dt || jt.push(new bd(qt, Kt)));
              return jt
            }(tt),
            bt = new Ab(jt, tt);
          bt.readRange(this.bounds.startDOM, this.bounds.endDOM), this.text = bt.text, this.newSel = function(tt, jt) {
            if (0 == tt.length) return null;
            let bt = tt[0].pos,
              qt = 2 == tt.length ? tt[1].pos : bt;
            return bt > -1 && qt > -1 ? dt.e.single(bt + jt, qt + jt) : null
          }(jt, this.bounds.from)
        } else {
          let jt = tt.observer.selectionRange,
            bt = Kt && Kt.node == jt.focusNode && Kt.offset == jt.focusOffset || !Pt(tt.contentDOM, jt.focusNode) ? Dt.main.head : tt.docView.posFromDOM(jt.focusNode, jt.focusOffset),
            qt = Wt && Wt.node == jt.anchorNode && Wt.offset == jt.anchorOffset || !Pt(tt.contentDOM, jt.anchorNode) ? Dt.main.anchor : tt.docView.posFromDOM(jt.anchorNode, jt.anchorOffset),
            Qt = tt.viewport;
          if ((Yt.ios || Yt.chrome) && Dt.main.empty && bt != qt && (Qt.from > 0 || Qt.to < tt.state.doc.length)) {
            let jt = Math.min(bt, qt),
              dt = Math.max(bt, qt),
              Kt = Qt.from - jt,
              Wt = Qt.to - dt;
            0 != Kt && 1 != Kt && 0 != jt || 0 != Wt && -1 != Wt && dt != tt.state.doc.length || (bt = 0, qt = tt.state.doc.length)
          }
          if (tt.inputState.composing > -1 && Dt.Dn.length > 1) this.newSel = Dt.replaceRange(dt.e.range(qt, bt));
          else if (tt.lineWrapping && qt == bt && (!Dt.main.empty || Dt.main.head != bt) && tt.inputState.lastTouchTime > Date.now() - 100) {
            let jt = tt.coordsAtPos(bt, -1),
              qt = 0;
            jt && (qt = tt.inputState.lastTouchY <= jt.bottom ? -1 : 1), this.newSel = dt.e.create([dt.e.cursor(bt, qt)])
          } else this.newSel = dt.e.single(qt, bt)
        }
      }
    }

    function qd(tt, jt, bt, dt) {
      if (tt.isComposite()) {
        let qt = -1,
          Kt = -1,
          Wt = -1,
          Dt = -1;
        for (let Qt = 0, Ct = dt, Jt = dt; Qt < tt.children.length; Qt++) {
          let dt = tt.children[Qt],
            Vt = Ct + dt.length;
          if (Ct < jt && Vt > bt) return qd(dt, jt, bt, Ct);
          if (Vt >= jt && -1 == qt && (qt = Qt, Kt = Ct), Ct > bt && dt.dom.parentNode == tt.dom) {
            Wt = Qt, Dt = Jt;
            break
          }
          Jt = Vt, Ct = Vt + dt.breakAfter
        }
        return {
          from: Kt,
          to: Dt < 0 ? dt + tt.length : Dt,
          startDOM: (qt ? tt.children[qt - 1].dom.nextSibling : null) || tt.dom.firstChild,
          endDOM: Wt < tt.children.length && Wt >= 0 ? tt.children[Wt].dom : null
        }
      }
      return tt.isText() ? {
        from: dt,
        to: dt + tt.length,
        startDOM: tt.dom,
        endDOM: tt.dom.nextSibling
      } : null
    }

    function Kd(tt, jt) {
      let bt, {
          newSel: qt
        } = jt,
        {
          state: Kt
        } = tt,
        Wt = Kt.selection.main,
        Dt = tt.inputState.lastKeyTime > Date.now() - 100 ? tt.inputState.lastKeyCode : -1;
      if (jt.bounds) {
        let {
          from: tt,
          to: qt
        } = jt.bounds, Qt = Wt.from, Ct = null;
        (8 === Dt || Yt.android && jt.text.length < qt - tt) && (Qt = Wt.to, Ct = "end");
        let Jt, Vt, pt = Kt.doc.sliceString(tt, qt, wb);
        !Wt.empty && Wt.from >= tt && Wt.to <= qt && (jt.typeOver || pt != jt.text) && pt.slice(0, Wt.from - tt) == jt.text.slice(0, Wt.from - tt) && pt.slice(Wt.to - tt) == jt.text.slice(Jt = jt.text.length - (pt.length - (Wt.to - tt))) ? bt = {
          from: Wt.from,
          to: Wt.to,
          insert: dt.G.of(jt.text.slice(Wt.from - tt, Jt).split(wb))
        } : (Vt = Dd(pt, jt.text, Qt - tt, Ct)) && (Yt.chrome && 13 == Dt && Vt.toB == Vt.from + 2 && jt.text.slice(Vt.from, Vt.toB) == wb + wb && Vt.toB--, bt = {
          from: tt + Vt.from,
          to: tt + Vt.toA,
          insert: dt.G.of(jt.text.slice(Vt.from, Vt.toB).split(wb))
        })
      } else qt && (!tt.hasFocus && Kt.facet(yj) || Qd(qt, Wt)) && (qt = null);
      if (!bt && !qt) return !1;
      if ((Yt.mac || Yt.android) && bt && bt.from == bt.to && bt.from == Wt.head - 1 && /^\. ?$/.test(bt.insert.toString()) && "off" == tt.contentDOM.getAttribute("autocorrect") ? (qt && 2 == bt.insert.length && (qt = dt.e.single(qt.main.anchor - 1, qt.main.head - 1)), bt = {
          from: bt.from,
          to: bt.to,
          insert: dt.G.of([bt.insert.toString().replace(".", " ")])
        }) : Kt.doc.lineAt(Wt.from).to < Wt.to && tt.docView.lineHasWidget(Wt.to) && tt.inputState.insertingTextAt > Date.now() - 50 ? bt = {
          from: Wt.from,
          to: Wt.to,
          insert: Kt.toText(tt.inputState.insertingText)
        } : Yt.chrome && bt && bt.from == bt.to && bt.from == Wt.head && "\n " == bt.insert.toString() && tt.lineWrapping && (qt && (qt = dt.e.single(qt.main.anchor - 1, qt.main.head - 1)), bt = {
          from: Wt.from,
          to: Wt.to,
          insert: dt.G.of([" "])
        }), bt) return Wd(tt, bt, qt, Dt);
      if (qt && !Qd(qt, Wt)) {
        let jt = !1,
          bt = "select";
        return tt.inputState.lastSelectionTime > Date.now() - 50 && ("select" == tt.inputState.lastSelectionOrigin && (jt = !0), bt = tt.inputState.lastSelectionOrigin, "select.pointer" == bt && (qt = Fb(Kt.facet(qb).map((jt => jt(tt))), qt))), tt.dispatch({
          selection: qt,
          scrollIntoView: jt,
          userEvent: bt
        }), !0
      }
      return !1
    }

    function Wd(tt, jt, bt) {
      let qt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : -1;
      if (Yt.ios && tt.inputState.flushIOSKey(jt)) return !0;
      let Kt = tt.state.selection.main;
      if (Yt.android && (jt.to == Kt.to && (jt.from == Kt.from || jt.from == Kt.from - 1 && " " == tt.state.sliceDoc(jt.from, Kt.from)) && 1 == jt.insert.length && 2 == jt.insert.lines && Kj(tt.contentDOM, "Enter", 13) || (jt.from == Kt.from - 1 && jt.to == Kt.to && 0 == jt.insert.length || 8 == qt && jt.insert.length < jt.to - jt.from && jt.to > Kt.head) && Kj(tt.contentDOM, "Backspace", 8) || jt.from == Kt.from && jt.to == Kt.to + 1 && 0 == jt.insert.length && Kj(tt.contentDOM, "Delete", 46))) return !0;
      let Wt, Dt = jt.insert.toString();
      tt.inputState.composing >= 0 && tt.inputState.composing++;
      let Qt = () => Wt || (Wt = function(tt, jt, bt) {
        let qt, Kt = tt.state,
          Wt = Kt.selection.main,
          Dt = -1;
        if (jt.from == jt.to && jt.from < Wt.from || jt.from > Wt.to) {
          let bt = jt.from < Wt.from ? -1 : 1,
            dt = bt < 0 ? Wt.from : Wt.to,
            qt = Eb(Kt.facet(qb).map((jt => jt(tt))), dt, bt);
          jt.from == qt && (Dt = qt)
        }
        if (Dt > -1) qt = {
          changes: jt,
          selection: dt.e.cursor(jt.from + jt.insert.length, -1)
        };
        else if (jt.from >= Wt.from && jt.to <= Wt.to && jt.to - jt.from >= (Wt.to - Wt.from) / 3 && (!bt || bt.main.empty && bt.main.from == jt.from + jt.insert.length) && tt.inputState.composing < 0) {
          let bt = Wt.from < jt.from ? Kt.sliceDoc(Wt.from, jt.from) : "",
            dt = Wt.to > jt.to ? Kt.sliceDoc(jt.to, Wt.to) : "";
          qt = Kt.replaceSelection(tt.state.toText(bt + jt.insert.sliceString(0, void 0, tt.state.lineBreak) + dt))
        } else {
          let Dt = Kt.changes(jt),
            Qt = bt && bt.main.to <= Dt.newLength ? bt.main : void 0;
          if (Kt.selection.Dn.length > 1 && (tt.inputState.composing >= 0 || tt.inputState.compositionPendingChange) && jt.to <= Wt.to + 10 && jt.to >= Wt.to - 10) {
            let Ct, Jt = tt.state.sliceDoc(jt.from, jt.to),
              Vt = bt && hb(tt, bt.main.head);
            if (Vt) {
              let tt = jt.insert.length - (jt.to - jt.from);
              Ct = {
                from: Vt.from,
                to: Vt.to - tt
              }
            } else Ct = tt.state.doc.lineAt(Wt.head);
            let pt = Wt.to - jt.to;
            qt = Kt.changeByRange((bt => {
              if (bt.from == Wt.from && bt.to == Wt.to) return {
                changes: Dt,
                range: Qt || bt.map(Dt)
              };
              let qt = bt.to - pt,
                Vt = qt - Jt.length;
              if (tt.state.sliceDoc(Vt, qt) != Jt || qt >= Ct.from && Vt <= Ct.to) return {
                range: bt
              };
              let It = Kt.changes({
                  from: Vt,
                  to: qt,
                  insert: jt.insert
                }),
                Tt = bt.to - Wt.to;
              return {
                changes: It,
                range: Qt ? dt.e.range(Math.max(0, Qt.anchor + Tt), Math.max(0, Qt.head + Tt)) : bt.map(It)
              }
            }))
          } else qt = {
            changes: Dt,
            selection: Qt && Kt.selection.replaceRange(Qt)
          }
        }
        let Qt = "input.type";
        (tt.composing || tt.inputState.compositionPendingChange && tt.inputState.compositionEndedAt > Date.now() - 50) && (tt.inputState.compositionPendingChange = !1, Qt += ".compose", tt.inputState.compositionFirstChange && (Qt += ".start", tt.inputState.compositionFirstChange = !1));
        return Kt.update(qt, {
          userEvent: Qt,
          scrollIntoView: !0
        })
      }(tt, jt, bt));
      return tt.state.facet(Uj).some((bt => bt(tt, jt.from, jt.to, Dt, Qt))) || tt.dispatch(Qt()), !0
    }

    function Dd(tt, jt, bt, dt) {
      let qt = Math.min(tt.length, jt.length),
        Kt = 0;
      for (; Kt < qt && tt.charCodeAt(Kt) == jt.charCodeAt(Kt);) Kt++;
      if (Kt == qt && tt.length == jt.length) return null;
      let Wt = tt.length,
        Dt = jt.length;
      for (; Wt > 0 && Dt > 0 && tt.charCodeAt(Wt - 1) == jt.charCodeAt(Dt - 1);) Wt--, Dt--;
      if ("end" == dt) {
        bt -= Wt + Math.max(0, Kt - Math.min(Wt, Dt)) - Kt
      }
      if (Wt < Kt && tt.length < jt.length) {
        Kt -= bt <= Kt && bt >= Wt ? Kt - bt : 0, Dt = Kt + (Dt - Wt), Wt = Kt
      } else if (Dt < Kt) {
        Kt -= bt <= Kt && bt >= Dt ? Kt - bt : 0, Wt = Kt + (Wt - Dt), Dt = Kt
      }
      return {
        from: Kt,
        toA: Wt,
        toB: Dt
      }
    }

    function Qd(tt, jt) {
      return jt.head == tt.main.head && jt.anchor == tt.main.anchor
    }
    class Cd {
      setSelectionOrigin(tt) {
        this.lastSelectionOrigin = tt, this.lastSelectionTime = Date.now()
      }
      constructor(tt) {
        this.view = tt, this.lastKeyCode = 0, this.lastKeyTime = 0, this.lastTouchTime = 0, this.lastTouchX = 0, this.lastTouchY = 0, this.lastFocusTime = 0, this.lastScrollTop = 0, this.lastScrollLeft = 0, this.lastWheelEvent = 0, this.pendingIOSKey = void 0, this.tabFocusMode = -1, this.lastSelectionOrigin = null, this.lastSelectionTime = 0, this.lastContextMenu = 0, this.scrollHandlers = [], this.handlers = Object.create(null), this.composing = -1, this.compositionFirstChange = null, this.compositionEndedAt = 0, this.compositionPendingKey = !1, this.compositionPendingChange = !1, this.insertingText = "", this.insertingTextAt = 0, this.mouseSelection = null, this.draggedContent = null, this.handleEvent = this.handleEvent.bind(this), this.notifiedFocused = tt.hasFocus, Yt.safari && tt.contentDOM.addEventListener("input", (() => null)), Yt.gecko && function(tt) {
          Ud.has(tt) || (Ud.add(tt), tt.addEventListener("copy", (() => {})), tt.addEventListener("cut", (() => {})))
        }(tt.contentDOM.ownerDocument)
      }
      handleEvent(tt) {
        (function(tt, jt) {
          if (!jt.bubbles) return !0;
          if (jt.defaultPrevented) return !1;
          for (let bt, dt = jt.target; dt != tt.contentDOM; dt = dt.parentNode)
            if (!dt || 11 == dt.nodeType || (bt = pb.get(dt)) && bt.isWidget() && !bt.isHidden && bt.widget.ignoreEvent(jt)) return !1;
          return !0
        })(this.view, tt) && !this.ignoreDuringComposition(tt) && ("keydown" == tt.type && this.keydown(tt) || (0 != this.view.updateState ? Promise.resolve().then((() => this.runHandlers(tt.type, tt))) : this.runHandlers(tt.type, tt)))
      }
      runHandlers(tt, jt) {
        let bt = this.handlers[tt];
        if (bt) {
          for (let tt of bt.observers) tt(this.view, jt);
          for (let tt of bt.handlers) {
            if (jt.defaultPrevented) break;
            if (tt(this.view, jt)) {
              jt.preventDefault();
              break
            }
          }
        }
      }
      ensureHandlers(tt) {
        let jt = Vd(tt),
          bt = this.handlers,
          dt = this.view.contentDOM;
        for (let qt in jt)
          if ("scroll" != qt) {
            let tt = !jt[qt].handlers.length,
              Kt = bt[qt];
            Kt && tt != !Kt.handlers.length && (dt.removeEventListener(qt, this.handleEvent), Kt = null), Kt || dt.addEventListener(qt, this.handleEvent, {
              passive: tt
            })
          } for (let qt in bt) "scroll" == qt || jt[qt] || dt.removeEventListener(qt, this.handleEvent);
        this.handlers = jt
      }
      keydown(tt) {
        if (this.lastKeyCode = tt.keyCode, this.lastKeyTime = Date.now(), 9 == tt.keyCode && this.tabFocusMode > -1 && (!this.tabFocusMode || Date.now() <= this.tabFocusMode)) return !0;
        if (this.tabFocusMode > 0 && 27 != tt.keyCode && Td.indexOf(tt.keyCode) < 0 && (this.tabFocusMode = -1), Yt.android && Yt.chrome && !tt.synthetic && (13 == tt.keyCode || 8 == tt.keyCode)) return this.view.observer.delayAndroidKey(tt.key, tt.keyCode), !0;
        let jt;
        return !Yt.ios || tt.synthetic || tt.altKey || tt.metaKey || tt.shiftKey || !((jt = pd.find((jt => jt.keyCode == tt.keyCode))) && !tt.ctrlKey || Id.indexOf(tt.key) > -1 && tt.ctrlKey) ? (229 != tt.keyCode && this.view.observer.forceFlush(), !1) : (this.pendingIOSKey = jt || tt, setTimeout((() => this.flushIOSKey()), 250), !0)
      }
      flushIOSKey(tt) {
        let jt = this.pendingIOSKey;
        return !!jt && (!("Enter" == jt.key && tt && tt.from < tt.to && /^\S+$/.test(tt.insert.toString())) && (this.pendingIOSKey = void 0, Kj(this.view.contentDOM, jt.key, jt.keyCode, jt instanceof KeyboardEvent ? jt : void 0)))
      }
      ignoreDuringComposition(tt) {
        return !(!/^key/.test(tt.type) || tt.synthetic) && (this.composing > 0 || !!(Yt.safari && !Yt.ios && this.compositionPendingKey && Date.now() - this.compositionEndedAt < 100) && (this.compositionPendingKey = !1, !0))
      }
      startMouseSelection(tt) {
        this.mouseSelection && this.mouseSelection.destroy(), this.mouseSelection = tt
      }
      update(tt) {
        this.view.observer.update(tt), this.mouseSelection && this.mouseSelection.update(tt), this.draggedContent && tt.docChanged && (this.draggedContent = this.draggedContent.map(tt.changes)), tt.transactions.length && (this.lastKeyCode = this.lastSelectionTime = 0)
      }
      destroy() {
        this.mouseSelection && this.mouseSelection.destroy()
      }
    }

    function Jd(tt, jt) {
      return (bt, dt) => {
        try {
          return jt.call(tt, dt, bt)
        } catch (qt) {
          Fj(bt.state, qt)
        }
      }
    }

    function Vd(tt) {
      let jt = Object.create(null);

      function bt(tt) {
        return jt[tt] || (jt[tt] = {
          observers: [],
          handlers: []
        })
      }
      for (let dt of tt) {
        let tt = dt.spec,
          jt = tt && tt.plugin.domEventHandlers,
          qt = tt && tt.plugin.domEventObservers;
        if (jt)
          for (let Kt in jt) {
            let tt = jt[Kt];
            tt && bt(Kt).handlers.push(Jd(dt.value, tt))
          }
        if (qt)
          for (let Kt in qt) {
            let tt = qt[Kt];
            tt && bt(Kt).observers.push(Jd(dt.value, tt))
          }
      }
      for (let dt in rd) bt(dt).handlers.push(rd[dt]);
      for (let dt in Rd) bt(dt).observers.push(Rd[dt]);
      return jt
    }
    const pd = [{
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
      Id = "dthko",
      Td = [16, 17, 18, 20, 91, 92, 224, 225];

    function nd(tt) {
      return .7 * Math.max(0, tt) + 8
    }
    class od {
      constructor(tt, jt, bt, qt) {
        this.view = tt, this.startEvent = jt, this.style = bt, this.mustSelect = qt, this.scrollSpeed = {
          x: 0,
          y: 0
        }, this.scrolling = -1, this.lastEvent = jt, this.scrollParents = At(tt.contentDOM), this.atoms = tt.state.facet(qb).map((jt => jt(tt)));
        let Kt = tt.contentDOM.ownerDocument;
        Kt.addEventListener("mousemove", this.move = this.move.bind(this)), Kt.addEventListener("mouseup", this.up = this.up.bind(this)), this.extend = jt.shiftKey, this.multiple = tt.state.facet(dt.h.allowMultipleSelections) && function(tt, jt) {
          let bt = tt.state.facet(Hj);
          return bt.length ? bt[0](jt) : Yt.mac ? jt.metaKey : jt.ctrlKey
        }(tt, jt), this.dragging = !(! function(tt, jt) {
          let {
            main: bt
          } = tt.state.selection;
          if (bt.empty) return !1;
          let dt = Zt(tt.root);
          if (!dt || 0 == dt.rangeCount) return !0;
          let qt = dt.getRangeAt(0).getClientRects();
          for (let Kt = 0; Kt < qt.length; Kt++) {
            let tt = qt[Kt];
            if (tt.left <= jt.clientX && tt.right >= jt.clientX && tt.top <= jt.clientY && tt.bottom >= jt.clientY) return !0
          }
          return !1
        }(tt, jt) || 1 != Md(jt)) && null
      }
      start(tt) {
        !1 === this.dragging && this.select(tt)
      }
      move(tt) {
        if (0 == tt.buttons) return this.destroy();
        if (this.dragging || null == this.dragging && (jt = this.startEvent, bt = tt, Math.max(Math.abs(jt.clientX - bt.clientX), Math.abs(jt.clientY - bt.clientY)) < 10)) return;
        var jt, bt;
        this.select(this.lastEvent = tt);
        let dt = 0,
          qt = 0,
          Kt = 0,
          Wt = 0,
          Dt = this.view.win.innerWidth,
          Qt = this.view.win.innerHeight;
        this.scrollParents.x && ({
          left: Kt,
          right: Dt
        } = this.scrollParents.x.getBoundingClientRect()), this.scrollParents.y && ({
          top: Wt,
          bottom: Qt
        } = this.scrollParents.y.getBoundingClientRect());
        let Ct = ab(this.view);
        tt.clientX - Ct.left <= Kt + 6 ? dt = -nd(Kt - tt.clientX) : tt.clientX + Ct.right >= Dt - 6 && (dt = nd(tt.clientX - Dt)), tt.clientY - Ct.top <= Wt + 6 ? qt = -nd(Wt - tt.clientY) : tt.clientY + Ct.bottom >= Qt - 6 && (qt = nd(tt.clientY - Qt)), this.setScrollSpeed(dt, qt)
      }
      up(tt) {
        null == this.dragging && this.select(this.lastEvent), this.dragging || tt.preventDefault(), this.destroy()
      }
      destroy() {
        this.setScrollSpeed(0, 0);
        let tt = this.view.contentDOM.ownerDocument;
        tt.removeEventListener("mousemove", this.move), tt.removeEventListener("mouseup", this.up), this.view.inputState.mouseSelection = this.view.inputState.draggedContent = null
      }
      setScrollSpeed(tt, jt) {
        this.scrollSpeed = {
          x: tt,
          y: jt
        }, tt || jt ? this.scrolling < 0 && (this.scrolling = setInterval((() => this.scroll()), 50)) : this.scrolling > -1 && (clearInterval(this.scrolling), this.scrolling = -1)
      }
      scroll() {
        let {
          x: tt,
          y: jt
        } = this.scrollSpeed;
        tt && this.scrollParents.x && (this.scrollParents.x.scrollLeft += tt, tt = 0), jt && this.scrollParents.y && (this.scrollParents.y.scrollTop += jt, jt = 0), (tt || jt) && this.view.win.scrollBy(tt, jt), !1 === this.dragging && this.select(this.lastEvent)
      }
      select(tt) {
        let {
          view: jt
        } = this, bt = Fb(this.atoms, this.style.get(tt, this.extend, this.multiple));
        !this.mustSelect && bt.eq(jt.state.selection, !1 === this.dragging) || this.view.dispatch({
          selection: bt,
          userEvent: "select.pointer"
        }), this.mustSelect = !1
      }
      update(tt) {
        tt.transactions.some((tt => tt.isUserEvent("input.type"))) ? this.destroy() : this.style.update(tt) && setTimeout((() => this.select(this.lastEvent)), 20)
      }
    }
    const rd = Object.create(null),
      Rd = Object.create(null),
      zd = Yt.ie && Yt.ie_version < 15 || Yt.ios && Yt.webkit_version < 604;

    function ld(tt, jt, bt) {
      for (let dt of tt.facet(jt)) bt = dt(bt, tt);
      return bt
    }

    function Bd(tt, jt) {
      jt = ld(tt.state, xj, jt);
      let bt, {
          state: qt
        } = tt,
        Kt = 1,
        Wt = qt.toText(jt),
        Dt = Wt.lines == qt.selection.Dn.length;
      if (null != cd && qt.selection.Dn.every((tt => tt.empty)) && cd == Wt.toString()) {
        let tt = -1;
        bt = qt.changeByRange((bt => {
          let Qt = qt.doc.lineAt(bt.from);
          if (Qt.from == tt) return {
            range: bt
          };
          tt = Qt.from;
          let Ct = qt.toText((Dt ? Wt.line(Kt++).text : jt) + qt.lineBreak);
          return {
            changes: {
              from: Qt.from,
              insert: Ct
            },
            range: dt.e.cursor(bt.from + Ct.length)
          }
        }))
      } else bt = Dt ? qt.changeByRange((tt => {
        let jt = Wt.line(Kt++);
        return {
          changes: {
            from: tt.from,
            to: tt.to,
            insert: jt.text
          },
          range: dt.e.cursor(tt.from + jt.length)
        }
      })) : qt.replaceSelection(Wt);
      tt.dispatch(bt, {
        userEvent: "input.paste",
        scrollIntoView: !0
      })
    }

    function Yd(tt, jt, bt, qt) {
      if (1 == qt) return dt.e.cursor(jt, bt);
      if (2 == qt) return function(tt, jt) {
        let bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          qt = tt.charCategorizer(jt),
          Kt = tt.doc.lineAt(jt),
          Wt = jt - Kt.from;
        if (0 == Kt.length) return dt.e.cursor(jt);
        0 == Wt ? bt = 1 : Wt == Kt.length && (bt = -1);
        let Dt = Wt,
          Qt = Wt;
        bt < 0 ? Dt = (0, dt.S)(Kt.text, Wt, !1) : Qt = (0, dt.S)(Kt.text, Wt);
        let Ct = qt(Kt.text.slice(Dt, Qt));
        for (; Dt > 0;) {
          let tt = (0, dt.S)(Kt.text, Dt, !1);
          if (qt(Kt.text.slice(tt, Dt)) != Ct) break;
          Dt = tt
        }
        for (; Qt < Kt.length;) {
          let tt = (0, dt.S)(Kt.text, Qt);
          if (qt(Kt.text.slice(Qt, tt)) != Ct) break;
          Qt = tt
        }
        return dt.e.range(Dt + Kt.from, Qt + Kt.from)
      }(tt.state, jt, bt);
      {
        let qt = tt.docView.lineAt(jt, bt),
          Kt = tt.state.doc.lineAt(qt ? qt.posAtEnd : jt),
          Wt = qt ? qt.posAtStart : Kt.from,
          Dt = qt ? qt.posAtEnd : Kt.to;
        return Dt < tt.state.doc.length && Dt == Kt.to && Dt++, dt.e.range(Wt, Dt)
      }
    }
    Rd.scroll = tt => {
      tt.inputState.lastScrollTop = tt.scrollDOM.scrollTop, tt.inputState.lastScrollLeft = tt.scrollDOM.scrollLeft
    }, Rd.wheel = Rd.mousewheel = tt => {
      tt.inputState.lastWheelEvent = Date.now()
    }, rd.keydown = (tt, jt) => (tt.inputState.setSelectionOrigin("select"), 27 == jt.keyCode && 0 != tt.inputState.tabFocusMode && (tt.inputState.tabFocusMode = Date.now() + 2e3), !1), Rd.touchstart = (tt, jt) => {
      let bt = tt.inputState,
        dt = jt.targetTouches[0];
      bt.lastTouchTime = Date.now(), dt && (bt.lastTouchX = dt.clientX, bt.lastTouchY = dt.clientY), bt.setSelectionOrigin("select.pointer")
    }, Rd.touchmove = tt => {
      tt.inputState.setSelectionOrigin("select.pointer")
    }, rd.mousedown = (tt, jt) => {
      if (tt.observer.flush(), tt.inputState.lastTouchTime > Date.now() - 2e3) return !1;
      let bt = null;
      for (let dt of tt.state.facet(sj))
        if (bt = dt(tt, jt), bt) break;
      if (bt || 0 != jt.button || (bt = function(tt, jt) {
          let bt = tt.posAndSideAtCoords({
              x: jt.clientX,
              y: jt.clientY
            }, !1),
            qt = Md(jt),
            Kt = tt.state.selection;
          return {
            update(tt) {
              tt.docChanged && (bt.pos = tt.changes.mapPos(bt.pos), Kt = Kt.map(tt.changes))
            },
            get(jt, Wt, Dt) {
              let Qt, Ct = tt.posAndSideAtCoords({
                  x: jt.clientX,
                  y: jt.clientY
                }, !1),
                Jt = Yd(tt, Ct.pos, Ct.assoc, qt);
              if (bt.pos != Ct.pos && !Wt) {
                let jt = Yd(tt, bt.pos, bt.assoc, qt),
                  Kt = Math.min(jt.from, Jt.from),
                  Wt = Math.max(jt.to, Jt.to);
                Jt = Kt < Jt.from ? dt.e.range(Kt, Wt, Jt.assoc) : dt.e.range(Wt, Kt, Jt.assoc)
              }
              return Wt ? Kt.replaceRange(Kt.main.extend(Jt.from, Jt.to, Jt.assoc)) : Dt && 1 == qt && Kt.Dn.length > 1 && (Qt = function(tt, jt) {
                for (let bt = 0; bt < tt.Dn.length; bt++) {
                  let {
                    from: qt,
                    to: Kt
                  } = tt.Dn[bt];
                  if (qt <= jt && Kt >= jt) return dt.e.create(tt.Dn.slice(0, bt).concat(tt.Dn.slice(bt + 1)), tt.mainIndex == bt ? 0 : tt.mainIndex - (tt.mainIndex > bt ? 1 : 0))
                }
                return null
              }(Kt, Ct.pos)) ? Qt : Dt ? Kt.addRange(Jt) : dt.e.create([Jt])
            }
          }
        }(tt, jt)), bt) {
        let dt = !tt.hasFocus;
        tt.inputState.startMouseSelection(new od(tt, jt, bt, dt)), dt && tt.observer.ignore((() => {
          dj(tt.contentDOM);
          let jt = tt.root.activeElement;
          jt && !jt.contains(tt.contentDOM) && jt.blur()
        }));
        let qt = tt.inputState.mouseSelection;
        if (qt) return qt.start(jt), !1 === qt.dragging
      } else tt.inputState.setSelectionOrigin("select.pointer");
      return !1
    };
    const Nd = Yt.ie && Yt.ie_version <= 11;
    let vd = null,
      Od = 0,
      Sd = 0;

    function Md(tt) {
      if (!Nd) return tt.detail;
      let jt = vd,
        bt = Sd;
      return vd = tt, Sd = Date.now(), Od = !jt || bt > Date.now() - 400 && Math.abs(jt.clientX - tt.clientX) < 2 && Math.abs(jt.clientY - tt.clientY) < 2 ? (Od + 1) % 3 : 1
    }

    function Hd(tt, jt, bt, dt) {
      if (!(bt = ld(tt.state, xj, bt))) return;
      let qt = tt.posAtCoords({
          x: jt.clientX,
          y: jt.clientY
        }, !1),
        {
          draggedContent: Kt
        } = tt.inputState,
        Wt = dt && Kt && function(tt, jt) {
          let bt = tt.state.facet(cj);
          return bt.length ? bt[0](jt) : Yt.mac ? !jt.altKey : !jt.ctrlKey
        }(tt, jt) ? {
          from: Kt.from,
          to: Kt.to
        } : null,
        Dt = {
          from: qt,
          insert: bt
        },
        Qt = tt.state.changes(Wt ? [Wt, Dt] : Dt);
      tt.focus(), tt.dispatch({
        changes: Qt,
        selection: {
          anchor: Qt.mapPos(qt, -1),
          head: Qt.mapPos(qt, 1)
        },
        userEvent: Wt ? "move.drop" : "input.drop"
      }), tt.inputState.draggedContent = null
    }
    rd.dragstart = (tt, jt) => {
      let {
        selection: {
          main: bt
        }
      } = tt.state;
      if (jt.target.draggable) {
        let qt = tt.docView.tile.nearest(jt.target);
        if (qt && qt.isWidget()) {
          let tt = qt.posAtStart,
            jt = tt + qt.length;
          (tt >= bt.to || jt <= bt.from) && (bt = dt.e.range(tt, jt))
        }
      }
      let {
        inputState: qt
      } = tt;
      return qt.mouseSelection && (qt.mouseSelection.dragging = !0), qt.draggedContent = bt, jt.dataTransfer && (jt.dataTransfer.setData("Text", ld(tt.state, hj, tt.state.sliceDoc(bt.from, bt.to))), jt.dataTransfer.effectAllowed = "copyMove"), !1
    }, rd.dragend = tt => (tt.inputState.draggedContent = null, !1), rd.drop = (tt, jt) => {
      if (!jt.dataTransfer) return !1;
      if (tt.state.readOnly) return !0;
      let bt = jt.dataTransfer.files;
      if (bt && bt.length) {
        let dt = Array(bt.length),
          qt = 0,
          Kt = () => {
            ++qt == bt.length && Hd(tt, jt, dt.filter((tt => null != tt)).join(tt.state.lineBreak), !1)
          };
        for (let tt = 0; tt < bt.length; tt++) {
          let jt = new FileReader;
          jt.onerror = Kt, jt.onload = () => {
            /[\x00-\x08\x0e-\x1f]{2}/.test(jt.result) || (dt[tt] = jt.result), Kt()
          }, jt.readAsText(bt[tt])
        }
        return !0
      } {
        let bt = jt.dataTransfer.getData("Text");
        if (bt) return Hd(tt, jt, bt, !0), !0
      }
      return !1
    }, rd.paste = (tt, jt) => {
      if (tt.state.readOnly) return !0;
      tt.observer.flush();
      let bt = zd ? null : jt.clipboardData;
      return bt ? (Bd(tt, bt.getData("text/plain") || bt.getData("text/uri-list")), !0) : (function(tt) {
        let jt = tt.dom.parentNode;
        if (!jt) return;
        let bt = jt.appendChild(document.createElement("textarea"));
        bt.style.cssText = "position: fixed; left: -10000px; top: 10px", bt.focus(), setTimeout((() => {
          tt.focus(), bt.remove(), Bd(tt, bt.value)
        }), 50)
      }(tt), !1)
    };
    let cd = null;
    rd.copy = rd.cut = (tt, jt) => {
      if (!ut(tt.contentDOM, tt.observer.selectionRange)) return !1;
      let {
        text: bt,
        Dn: dt,
        linewise: qt
      } = function(tt) {
        let jt = [],
          bt = [],
          dt = !1;
        for (let qt of tt.selection.Dn) qt.empty || (jt.push(tt.sliceDoc(qt.from, qt.to)), bt.push(qt));
        if (!jt.length) {
          let qt = -1;
          for (let {
              from: dt
            }
            of tt.selection.Dn) {
            let Kt = tt.doc.lineAt(dt);
            Kt.number > qt && (jt.push(Kt.text), bt.push({
              from: Kt.from,
              to: Math.min(tt.doc.length, Kt.to + 1)
            })), qt = Kt.number
          }
          dt = !0
        }
        return {
          text: ld(tt, hj, jt.join(tt.lineBreak)),
          Dn: bt,
          linewise: dt
        }
      }(tt.state);
      if (!bt && !qt) return !1;
      cd = qt ? bt : null, "cut" != jt.type || tt.state.readOnly || tt.dispatch({
        changes: dt,
        scrollIntoView: !0,
        userEvent: "delete.cut"
      });
      let Kt = zd ? null : jt.clipboardData;
      return Kt ? (Kt.clearData(), Kt.setData("text/plain", bt), !0) : (function(tt, jt) {
        let bt = tt.dom.parentNode;
        if (!bt) return;
        let dt = bt.appendChild(document.createElement("textarea"));
        dt.style.cssText = "position: fixed; left: -10000px; top: 10px", dt.value = jt, dt.focus(), dt.selectionEnd = jt.length, dt.selectionStart = 0, setTimeout((() => {
          dt.remove(), tt.focus()
        }), 50)
      }(tt, bt), !1)
    };
    const sd = dt.b.define();

    function md(tt, jt) {
      let bt = [];
      for (let dt of tt.facet(Gj)) {
        let qt = dt(tt, jt);
        qt && bt.push(qt)
      }
      return bt.length ? tt.update({
        effects: bt,
        annotations: sd.of(!0)
      }) : null
    }

    function ed(tt) {
      setTimeout((() => {
        let jt = tt.hasFocus;
        if (jt != tt.inputState.notifiedFocused) {
          let bt = md(tt.state, jt);
          bt ? tt.dispatch(bt) : tt.update([])
        }
      }), 10)
    }
    Rd.focus = tt => {
      tt.inputState.lastFocusTime = Date.now(), tt.scrollDOM.scrollTop || !tt.inputState.lastScrollTop && !tt.inputState.lastScrollLeft || (tt.scrollDOM.scrollTop = tt.inputState.lastScrollTop, tt.scrollDOM.scrollLeft = tt.inputState.lastScrollLeft), ed(tt)
    }, Rd.blur = tt => {
      tt.observer.clearSelectionRange(), ed(tt)
    }, Rd.compositionstart = Rd.compositionupdate = tt => {
      tt.observer.editContext || (null == tt.inputState.compositionFirstChange && (tt.inputState.compositionFirstChange = !0), tt.inputState.composing < 0 && (tt.inputState.composing = 0))
    }, Rd.compositionend = tt => {
      tt.observer.editContext || (tt.inputState.composing = -1, tt.inputState.compositionEndedAt = Date.now(), tt.inputState.compositionPendingKey = !0, tt.inputState.compositionPendingChange = tt.observer.pendingRecords().length > 0, tt.inputState.compositionFirstChange = null, Yt.chrome && Yt.android ? tt.observer.flushSoon() : tt.inputState.compositionPendingChange ? Promise.resolve().then((() => tt.observer.flush())) : setTimeout((() => {
        tt.inputState.composing < 0 && tt.docView.hasComposition && tt.update([])
      }), 50))
    }, Rd.contextmenu = tt => {
      tt.inputState.lastContextMenu = Date.now()
    }, rd.beforeinput = (tt, jt) => {
      var bt, dt;
      if ("insertText" != jt.inputType && "insertCompositionText" != jt.inputType || (tt.inputState.insertingText = jt.data, tt.inputState.insertingTextAt = Date.now()), "insertReplacementText" == jt.inputType && tt.observer.editContext) {
        let dt = null === (bt = jt.dataTransfer) || void 0 === bt ? void 0 : bt.getData("text/plain"),
          qt = jt.getTargetRanges();
        if (dt && qt.length) {
          let jt = qt[0],
            bt = tt.posAtDOM(jt.startContainer, jt.startOffset),
            Kt = tt.posAtDOM(jt.endContainer, jt.endOffset);
          return Wd(tt, {
            from: bt,
            to: Kt,
            insert: tt.state.toText(dt)
          }, null), !0
        }
      }
      let qt;
      if (Yt.chrome && Yt.android && (qt = pd.find((tt => tt.inputType == jt.inputType))) && (tt.observer.delayAndroidKey(qt.key, qt.keyCode), "Backspace" == qt.key || "Delete" == qt.key)) {
        let jt = (null === (dt = window.visualViewport) || void 0 === dt ? void 0 : dt.height) || 0;
        setTimeout((() => {
          var bt;
          ((null === (bt = window.visualViewport) || void 0 === bt ? void 0 : bt.height) || 0) > jt + 10 && tt.hasFocus && (tt.contentDOM.blur(), tt.focus())
        }), 100)
      }
      return Yt.ios && "deleteContentForward" == jt.inputType && tt.observer.flushSoon(), Yt.safari && "insertText" == jt.inputType && tt.inputState.composing >= 0 && setTimeout((() => Rd.compositionend(tt, jt)), 20), !1
    };
    const Ud = new Set;
    const Gd = ["pre-wrap", "normal", "pre-line", "break-spaces"];
    let xd = !1;

    function hd() {
      xd = !1
    }
    class Zd {
      constructor(tt) {
        this.lineWrapping = tt, this.doc = dt.G.empty, this.heightSamples = {}, this.lineHeight = 14, this.charWidth = 7, this.textHeight = 14, this.lineLength = 30
      }
      heightForGap(tt, jt) {
        let bt = this.doc.lineAt(jt).number - this.doc.lineAt(tt).number + 1;
        return this.lineWrapping && (bt += Math.max(0, Math.ceil((jt - tt - bt * this.lineLength * .5) / this.lineLength))), this.lineHeight * bt
      }
      heightForLine(tt) {
        if (!this.lineWrapping) return this.lineHeight;
        return (1 + Math.max(0, Math.ceil((tt - this.lineLength) / Math.max(1, this.lineLength - 5)))) * this.lineHeight
      }
      setDoc(tt) {
        return this.doc = tt, this
      }
      mustRefreshForWrapping(tt) {
        return Gd.indexOf(tt) > -1 != this.lineWrapping
      }
      mustRefreshForHeights(tt) {
        let jt = !1;
        for (let bt = 0; bt < tt.length; bt++) {
          let dt = tt[bt];
          dt < 0 ? bt++ : this.heightSamples[Math.floor(10 * dt)] || (jt = !0, this.heightSamples[Math.floor(10 * dt)] = !0)
        }
        return jt
      }
      refresh(tt, jt, bt, dt, qt, Kt) {
        let Wt = Gd.indexOf(tt) > -1,
          Dt = Math.abs(jt - this.lineHeight) > .3 || this.lineWrapping != Wt || Math.abs(bt - this.charWidth) > .1;
        if (this.lineWrapping = Wt, this.lineHeight = jt, this.charWidth = bt, this.textHeight = dt, this.lineLength = qt, Dt) {
          this.heightSamples = {};
          for (let tt = 0; tt < Kt.length; tt++) {
            let jt = Kt[tt];
            jt < 0 ? tt++ : this.heightSamples[Math.floor(10 * jt)] = !0
          }
        }
        return Dt
      }
    }
    class Pd {
      constructor(tt, jt) {
        this.from = tt, this.heights = jt, this.index = 0
      }
      get more() {
        return this.index < this.heights.length
      }
    }
    class ud {
      constructor(tt, jt, bt, dt, qt) {
        this.from = tt, this.length = jt, this.top = bt, this.height = dt, this._content = qt
      }
      get type() {
        return "number" == typeof this._content ? ct.Text : Array.isArray(this._content) ? this._content : this._content.type
      }
      get to() {
        return this.from + this.length
      }
      get bottom() {
        return this.top + this.height
      }
      get widget() {
        return this._content instanceof Ut ? this._content.widget : null
      }
      get widgetLineBreaks() {
        return "number" == typeof this._content ? this._content : 0
      }
      join(tt) {
        let jt = (Array.isArray(this._content) ? this._content : [this]).concat(Array.isArray(tt._content) ? tt._content : [tt]);
        return new ud(this.from, this.length + tt.length, this.top, this.height + tt.height, jt)
      }
    }
    var gd = function(tt) {
      return tt[tt.ByPos = 0] = "ByPos", tt[tt.ByHeight = 1] = "ByHeight", tt[tt.ByPosNoHeight = 2] = "ByPosNoHeight", tt
    }(gd || (gd = {}));
    const Xd = .001;
    class Ed {
      constructor(tt, jt) {
        let bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2;
        this.length = tt, this.height = jt, this.flags = bt
      }
      get outdated() {
        return (2 & this.flags) > 0
      }
      set outdated(tt) {
        this.flags = (tt ? 2 : 0) | -3 & this.flags
      }
      setHeight(tt) {
        this.height != tt && (Math.abs(this.height - tt) > Xd && (xd = !0), this.height = tt)
      }
      replace(tt, jt, bt) {
        return Ed.of(bt)
      }
      decomposeLeft(tt, jt) {
        jt.push(this)
      }
      decomposeRight(tt, jt) {
        jt.push(this)
      }
      applyChanges(tt, jt, bt, dt) {
        let qt = this,
          Kt = bt.doc;
        for (let Wt = dt.length - 1; Wt >= 0; Wt--) {
          let {
            fromA: Dt,
            toA: Qt,
            fromB: Ct,
            toB: Jt
          } = dt[Wt], Vt = qt.lineAt(Dt, gd.ByPosNoHeight, bt.setDoc(jt), 0, 0), pt = Vt.to >= Qt ? Vt : qt.lineAt(Qt, gd.ByPosNoHeight, bt, 0, 0);
          for (Jt += pt.to - Qt, Qt = pt.to; Wt > 0 && Vt.from <= dt[Wt - 1].toA;) Dt = dt[Wt - 1].fromA, Ct = dt[Wt - 1].fromB, Wt--, Dt < Vt.from && (Vt = qt.lineAt(Dt, gd.ByPosNoHeight, bt, 0, 0));
          Ct += Vt.from - Dt, Dt = Vt.from;
          let It = tq.build(bt.setDoc(Kt), tt, Ct, Jt);
          qt = Fd(qt, qt.replace(Dt, Qt, It))
        }
        return qt.updateHeight(bt, 0)
      }
      static empty() {
        return new kd(0, 0, 0)
      }
      static of (tt) {
        if (1 == tt.length) return tt[0];
        let jt = 0,
          bt = tt.length,
          dt = 0,
          qt = 0;
        for (;;)
          if (jt == bt)
            if (dt > 2 * qt) {
              let qt = tt[jt - 1];
              qt.break ? tt.splice(--jt, 1, qt.left, null, qt.right) : tt.splice(--jt, 1, qt.left, qt.right), bt += 1 + qt.break, dt -= qt.size
            } else {
              if (!(qt > 2 * dt)) break;
              {
                let jt = tt[bt];
                jt.break ? tt.splice(bt, 1, jt.left, null, jt.right) : tt.splice(bt, 1, jt.left, jt.right), bt += 2 + jt.break, qt -= jt.size
              }
            }
        else if (dt < qt) {
          let bt = tt[jt++];
          bt && (dt += bt.size)
        } else {
          let jt = tt[--bt];
          jt && (qt += jt.size)
        }
        let Kt = 0;
        return null == tt[jt - 1] ? (Kt = 1, jt--) : null == tt[jt] && (Kt = 1, bt++), new wd(Ed.of(tt.slice(0, jt)), Kt, Ed.of(tt.slice(bt)))
      }
    }

    function Fd(tt, jt) {
      return tt == jt ? tt : (tt.constructor != jt.constructor && (xd = !0), jt)
    }
    Ed.prototype.size = 1;
    const yd = st.replace({});
    class Ld extends Ed {
      constructor(tt, jt, bt) {
        super(tt, jt), this.deco = bt, this.spaceAbove = 0
      }
      mainBlock(tt, jt) {
        return new ud(jt, this.length, tt + this.spaceAbove, this.height - this.spaceAbove, this.deco || 0)
      }
      blockAt(tt, jt, bt, dt) {
        return this.spaceAbove && tt < bt + this.spaceAbove ? new ud(dt, 0, bt, this.spaceAbove, yd) : this.mainBlock(bt, dt)
      }
      lineAt(tt, jt, bt, dt, qt) {
        let Kt = this.mainBlock(dt, qt);
        return this.spaceAbove ? this.blockAt(0, bt, dt, qt).join(Kt) : Kt
      }
      forEachLine(tt, jt, bt, dt, qt, Kt) {
        tt <= qt + this.length && jt >= qt && Kt(this.lineAt(0, gd.ByPos, bt, dt, qt))
      }
      setMeasuredHeight(tt) {
        let jt = tt.heights[tt.index++];
        jt < 0 ? (this.spaceAbove = -jt, jt = tt.heights[tt.index++]) : this.spaceAbove = 0, this.setHeight(jt)
      }
      updateHeight(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          bt = arguments.length > 3 ? arguments[3] : void 0;
        return bt && bt.from <= jt && bt.more && this.setMeasuredHeight(bt), this.outdated = !1, this
      }
      toString() {
        return `block(${this.length})`
      }
    }
    class kd extends Ld {
      constructor(tt, jt, bt) {
        super(tt, jt, null), this.collapsed = 0, this.widgetHeight = 0, this.breaks = 0, this.spaceAbove = bt
      }
      mainBlock(tt, jt) {
        return new ud(jt, this.length, tt + this.spaceAbove, this.height - this.spaceAbove, this.breaks)
      }
      replace(tt, jt, bt) {
        let dt = bt[0];
        return 1 == bt.length && (dt instanceof kd || dt instanceof fd && 4 & dt.flags) && Math.abs(this.length - dt.length) < 10 ? (dt instanceof fd ? dt = new kd(dt.length, this.height, this.spaceAbove) : dt.height = this.height, this.outdated || (dt.outdated = !1), dt) : Ed.of(bt)
      }
      updateHeight(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          bt = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          dt = arguments.length > 3 ? arguments[3] : void 0;
        return dt && dt.from <= jt && dt.more ? this.setMeasuredHeight(dt) : (bt || this.outdated) && (this.spaceAbove = 0, this.setHeight(Math.max(this.widgetHeight, tt.heightForLine(this.length - this.collapsed)) + this.breaks * tt.lineHeight)), this.outdated = !1, this
      }
      toString() {
        return `line(${this.length}${this.collapsed?-this.collapsed:""}${this.widgetHeight?":"+this.widgetHeight:""})`
      }
    }
    class fd extends Ed {
      constructor(tt) {
        super(tt, 0)
      }
      heightMetrics(tt, jt) {
        let bt, dt = tt.doc.lineAt(jt).number,
          qt = tt.doc.lineAt(jt + this.length).number,
          Kt = qt - dt + 1,
          Wt = 0;
        if (tt.lineWrapping) {
          let jt = Math.min(this.height, tt.lineHeight * Kt);
          bt = jt / Kt, this.length > Kt + 1 && (Wt = (this.height - jt) / (this.length - Kt - 1))
        } else bt = this.height / Kt;
        return {
          firstLine: dt,
          lastLine: qt,
          perLine: bt,
          perChar: Wt
        }
      }
      blockAt(tt, jt, bt, dt) {
        let {
          firstLine: qt,
          lastLine: Kt,
          perLine: Wt,
          perChar: Dt
        } = this.heightMetrics(jt, dt);
        if (jt.lineWrapping) {
          let qt = dt + (tt < jt.lineHeight ? 0 : Math.round(Math.max(0, Math.min(1, (tt - bt) / this.height)) * this.length)),
            Kt = jt.doc.lineAt(qt),
            Qt = Wt + Kt.length * Dt,
            Ct = Math.max(bt, tt - Qt / 2);
          return new ud(Kt.from, Kt.length, Ct, Qt, 0)
        } {
          let dt = Math.max(0, Math.min(Kt - qt, Math.floor((tt - bt) / Wt))),
            {
              from: Dt,
              length: Qt
            } = jt.doc.line(qt + dt);
          return new ud(Dt, Qt, bt + Wt * dt, Wt, 0)
        }
      }
      lineAt(tt, jt, bt, dt, qt) {
        if (jt == gd.ByHeight) return this.blockAt(tt, bt, dt, qt);
        if (jt == gd.ByPosNoHeight) {
          let {
            from: jt,
            to: dt
          } = bt.doc.lineAt(tt);
          return new ud(jt, dt - jt, 0, 0, 0)
        }
        let {
          firstLine: Kt,
          perLine: Wt,
          perChar: Dt
        } = this.heightMetrics(bt, qt), Qt = bt.doc.lineAt(tt), Ct = Wt + Qt.length * Dt, Jt = Qt.number - Kt, Vt = dt + Wt * Jt + Dt * (Qt.from - qt - Jt);
        return new ud(Qt.from, Qt.length, Math.max(dt, Math.min(Vt, dt + this.height - Ct)), Ct, 0)
      }
      forEachLine(tt, jt, bt, dt, qt, Kt) {
        tt = Math.max(tt, qt), jt = Math.min(jt, qt + this.length);
        let {
          firstLine: Wt,
          perLine: Dt,
          perChar: Qt
        } = this.heightMetrics(bt, qt);
        for (let Ct = tt, Jt = dt; Ct <= jt;) {
          let jt = bt.doc.lineAt(Ct);
          if (Ct == tt) {
            let bt = jt.number - Wt;
            Jt += Dt * bt + Qt * (tt - qt - bt)
          }
          let dt = Dt + Qt * jt.length;
          Kt(new ud(jt.from, jt.length, Jt, dt, 0)), Jt += dt, Ct = jt.to + 1
        }
      }
      replace(tt, jt, bt) {
        let dt = this.length - jt;
        if (dt > 0) {
          let tt = bt[bt.length - 1];
          tt instanceof fd ? bt[bt.length - 1] = new fd(tt.length + dt) : bt.push(null, new fd(dt - 1))
        }
        if (tt > 0) {
          let jt = bt[0];
          jt instanceof fd ? bt[0] = new fd(tt + jt.length) : bt.unshift(new fd(tt - 1), null)
        }
        return Ed.of(bt)
      }
      decomposeLeft(tt, jt) {
        jt.push(new fd(tt - 1), null)
      }
      decomposeRight(tt, jt) {
        jt.push(null, new fd(this.length - tt - 1))
      }
      updateHeight(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          bt = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          dt = arguments.length > 3 ? arguments[3] : void 0,
          qt = jt + this.length;
        if (dt && dt.from <= jt + this.length && dt.more) {
          let bt = [],
            Kt = Math.max(jt, dt.from),
            Wt = -1;
          for (dt.from > jt && bt.push(new fd(dt.from - jt - 1).updateHeight(tt, jt)); Kt <= qt && dt.more;) {
            let jt = tt.doc.lineAt(Kt).length;
            bt.length && bt.push(null);
            let qt = dt.heights[dt.index++],
              Dt = 0;
            qt < 0 && (Dt = -qt, qt = dt.heights[dt.index++]), -1 == Wt ? Wt = qt : Math.abs(qt - Wt) >= Xd && (Wt = -2);
            let Qt = new kd(jt, qt, Dt);
            Qt.outdated = !1, bt.push(Qt), Kt += jt + 1
          }
          Kt <= qt && bt.push(null, new fd(qt - Kt).updateHeight(tt, Kt));
          let Dt = Ed.of(bt);
          return (Wt < 0 || Math.abs(Dt.height - this.height) >= Xd || Math.abs(Wt - this.heightMetrics(tt, jt).perLine) >= Xd) && (xd = !0), Fd(this, Dt)
        }
        return (bt || this.outdated) && (this.setHeight(tt.heightForGap(jt, jt + this.length)), this.outdated = !1), this
      }
      toString() {
        return `gap(${this.length})`
      }
    }
    class wd extends Ed {
      constructor(tt, jt, bt) {
        super(tt.length + jt + bt.length, tt.height + bt.height, jt | (tt.outdated || bt.outdated ? 2 : 0)), this.left = tt, this.right = bt, this.size = tt.size + bt.size
      }
      get break() {
        return 1 & this.flags
      }
      blockAt(tt, jt, bt, dt) {
        let qt = bt + this.left.height;
        return tt < qt ? this.left.blockAt(tt, jt, bt, dt) : this.right.blockAt(tt, jt, qt, dt + this.left.length + this.break)
      }
      lineAt(tt, jt, bt, dt, qt) {
        let Kt = dt + this.left.height,
          Wt = qt + this.left.length + this.break,
          Dt = jt == gd.ByHeight ? tt < Kt : tt < Wt,
          Qt = Dt ? this.left.lineAt(tt, jt, bt, dt, qt) : this.right.lineAt(tt, jt, bt, Kt, Wt);
        if (this.break || (Dt ? Qt.to < Wt : Qt.from > Wt)) return Qt;
        let Ct = jt == gd.ByPosNoHeight ? gd.ByPosNoHeight : gd.ByPos;
        return Dt ? Qt.join(this.right.lineAt(Wt, Ct, bt, Kt, Wt)) : this.left.lineAt(Wt, Ct, bt, dt, qt).join(Qt)
      }
      forEachLine(tt, jt, bt, dt, qt, Kt) {
        let Wt = dt + this.left.height,
          Dt = qt + this.left.length + this.break;
        if (this.break) tt < Dt && this.left.forEachLine(tt, jt, bt, dt, qt, Kt), jt >= Dt && this.right.forEachLine(tt, jt, bt, Wt, Dt, Kt);
        else {
          let Qt = this.lineAt(Dt, gd.ByPos, bt, dt, qt);
          tt < Qt.from && this.left.forEachLine(tt, Qt.from - 1, bt, dt, qt, Kt), Qt.to >= tt && Qt.from <= jt && Kt(Qt), jt > Qt.to && this.right.forEachLine(Qt.to + 1, jt, bt, Wt, Dt, Kt)
        }
      }
      replace(tt, jt, bt) {
        let dt = this.left.length + this.break;
        if (jt < dt) return this.balanced(this.left.replace(tt, jt, bt), this.right);
        if (tt > this.left.length) return this.balanced(this.left, this.right.replace(tt - dt, jt - dt, bt));
        let qt = [];
        tt > 0 && this.decomposeLeft(tt, qt);
        let Kt = qt.length;
        for (let Wt of bt) qt.push(Wt);
        if (tt > 0 && Ad(qt, Kt - 1), jt < this.length) {
          let tt = qt.length;
          this.decomposeRight(jt, qt), Ad(qt, tt)
        }
        return Ed.of(qt)
      }
      decomposeLeft(tt, jt) {
        let bt = this.left.length;
        if (tt <= bt) return this.left.decomposeLeft(tt, jt);
        jt.push(this.left), this.break && (bt++, tt >= bt && jt.push(null)), tt > bt && this.right.decomposeLeft(tt - bt, jt)
      }
      decomposeRight(tt, jt) {
        let bt = this.left.length,
          dt = bt + this.break;
        if (tt >= dt) return this.right.decomposeRight(tt - dt, jt);
        tt < bt && this.left.decomposeRight(tt, jt), this.break && tt < dt && jt.push(null), jt.push(this.right)
      }
      balanced(tt, jt) {
        return tt.size > 2 * jt.size || jt.size > 2 * tt.size ? Ed.of(this.break ? [tt, null, jt] : [tt, jt]) : (this.left = Fd(this.left, tt), this.right = Fd(this.right, jt), this.setHeight(tt.height + jt.height), this.outdated = tt.outdated || jt.outdated, this.size = tt.size + jt.size, this.length = tt.length + this.break+jt.length, this)
      }
      updateHeight(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          bt = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          dt = arguments.length > 3 ? arguments[3] : void 0,
          {
            left: qt,
            right: Kt
          } = this,
          Wt = jt + qt.length + this.break,
          Dt = null;
        return dt && dt.from <= jt + qt.length && dt.more ? Dt = qt = qt.updateHeight(tt, jt, bt, dt) : qt.updateHeight(tt, jt, bt), dt && dt.from <= Wt + Kt.length && dt.more ? Dt = Kt = Kt.updateHeight(tt, Wt, bt, dt) : Kt.updateHeight(tt, Wt, bt), Dt ? this.balanced(qt, Kt) : (this.height = this.left.height + this.right.height, this.outdated = !1, this)
      }
      toString() {
        return this.left + (this.break ? " " : "-") + this.right
      }
    }

    function Ad(tt, jt) {
      let bt, dt;
      null == tt[jt] && (bt = tt[jt - 1]) instanceof fd && (dt = tt[jt + 1]) instanceof fd && tt.splice(jt - 1, 3, new fd(bt.length + 1 + dt.length))
    }
    class tq {
      constructor(tt, jt) {
        this.pos = tt, this.oracle = jt, this.nodes = [], this.lineStart = -1, this.lineEnd = -1, this.covering = null, this.writtenTo = tt
      }
      get isCovered() {
        return this.covering && this.nodes[this.nodes.length - 1] == this.covering
      }
      span(tt, jt) {
        if (this.lineStart > -1) {
          let tt = Math.min(jt, this.lineEnd),
            bt = this.nodes[this.nodes.length - 1];
          bt instanceof kd ? bt.length += tt - this.pos : (tt > this.pos || !this.isCovered) && this.nodes.push(new kd(tt - this.pos, -1, 0)), this.writtenTo = tt, jt > tt && (this.nodes.push(null), this.writtenTo++, this.lineStart = -1)
        }
        this.pos = jt
      }
      point(tt, jt, bt) {
        if (tt < jt || bt.heightRelevant) {
          let dt = bt.widget ? bt.widget.estimatedHeight : 0,
            qt = bt.widget ? bt.widget.lineBreaks : 0;
          dt < 0 && (dt = this.oracle.lineHeight);
          let Kt = jt - tt;
          bt.block ? this.gbt(new Ld(Kt, dt, bt)) : (Kt || qt || dt >= 5) && this.addLineDeco(dt, qt, Kt)
        } else jt > tt && this.span(tt, jt);
        this.lineEnd > -1 && this.lineEnd < this.pos && (this.lineEnd = this.oracle.doc.lineAt(this.pos).to)
      }
      enterLine() {
        if (this.lineStart > -1) return;
        let {
          from: tt,
          to: jt
        } = this.oracle.doc.lineAt(this.pos);
        this.lineStart = tt, this.lineEnd = jt, this.writtenTo < tt && ((this.writtenTo < tt - 1 || null == this.nodes[this.nodes.length - 1]) && this.nodes.push(this.blankContent(this.writtenTo, tt - 1)), this.nodes.push(null)), this.pos > tt && this.nodes.push(new kd(this.pos - tt, -1, 0)), this.writtenTo = this.pos
      }
      blankContent(tt, jt) {
        let bt = new fd(jt - tt);
        return this.oracle.doc.lineAt(tt).to == jt && (bt.flags |= 4), bt
      }
      ensureLine() {
        this.enterLine();
        let tt = this.nodes.length ? this.nodes[this.nodes.length - 1] : null;
        if (tt instanceof kd) return tt;
        let jt = new kd(0, -1, 0);
        return this.nodes.push(jt), jt
      }
      gbt(tt) {
        this.enterLine();
        let jt = tt.deco;
        jt && jt.startSide > 0 && !this.isCovered && this.ensureLine(), this.nodes.push(tt), this.writtenTo = this.pos = this.pos + tt.length, jt && jt.endSide > 0 && (this.covering = tt)
      }
      addLineDeco(tt, jt, bt) {
        let dt = this.ensureLine();
        dt.length += bt, dt.collapsed += bt, dt.widgetHeight = Math.max(dt.widgetHeight, tt), dt.breaks += jt, this.writtenTo = this.pos = this.pos + bt
      }
      finish(tt) {
        let jt = 0 == this.nodes.length ? null : this.nodes[this.nodes.length - 1];
        !(this.lineStart > -1) || jt instanceof kd || this.isCovered ? (this.writtenTo < this.pos || null == jt) && this.nodes.push(this.blankContent(this.writtenTo, this.pos)) : this.nodes.push(new kd(0, -1, 0));
        let bt = tt;
        for (let dt of this.nodes) dt instanceof kd && dt.updateHeight(this.oracle, bt), bt += dt ? dt.length : 1;
        return this.nodes
      }
      static build(tt, jt, bt, qt) {
        let Kt = new tq(bt, tt);
        return dt.t.spans(jt, bt, qt, Kt, 0), Kt.finish(bt)
      }
    }
    class jq {
      constructor() {
        this.changes = []
      }
      compareRange() {}
      comparePoint(tt, jt, bt, dt) {
        (tt < jt || bt && bt.heightRelevant || dt && dt.heightRelevant) && xt(tt, jt, this.changes, 5)
      }
    }

    function bq(tt, jt) {
      let bt = tt.getBoundingClientRect(),
        dt = tt.ownerDocument,
        qt = dt.defaultView || window,
        Kt = Math.max(0, bt.left),
        Wt = Math.min(qt.innerWidth, bt.right),
        Dt = Math.max(0, bt.top),
        Qt = Math.min(qt.innerHeight, bt.bottom);
      for (let Ct = tt.parentNode; Ct && Ct != dt.body;)
        if (1 == Ct.nodeType) {
          let jt = Ct,
            bt = window.getComputedStyle(jt);
          if ((jt.scrollHeight > jt.clientHeight || jt.scrollWidth > jt.clientWidth) && "visible" != bt.overflow) {
            let bt = jt.getBoundingClientRect();
            Kt = Math.max(Kt, bt.left), Wt = Math.min(Wt, bt.right), Dt = Math.max(Dt, bt.top), Qt = Math.min(Ct == tt.parentNode ? qt.innerHeight : Qt, bt.bottom)
          }
          Ct = "absolute" == bt.position || "fixed" == bt.position ? jt.offsetParent : jt.parentNode
        } else {
          if (11 != Ct.nodeType) break;
          Ct = Ct.host
        } return {
        left: Kt - bt.left,
        right: Math.max(Kt, Wt) - bt.left,
        top: Dt - (bt.top + jt),
        bottom: Math.max(Dt, Qt) - (bt.top + jt)
      }
    }

    function dq(tt, jt) {
      let bt = tt.getBoundingClientRect();
      return {
        left: 0,
        right: bt.right - bt.left,
        top: jt,
        bottom: bt.bottom - (bt.top + jt)
      }
    }
    class qq {
      constructor(tt, jt, bt, dt) {
        this.from = tt, this.to = jt, this.size = bt, this.displaySize = dt
      }
      static same(tt, jt) {
        if (tt.length != jt.length) return !1;
        for (let bt = 0; bt < tt.length; bt++) {
          let dt = tt[bt],
            qt = jt[bt];
          if (dt.from != qt.from || dt.to != qt.to || dt.size != qt.size) return !1
        }
        return !0
      }
      draw(tt, jt) {
        return st.replace({
          widget: new Kq(this.displaySize * (jt ? tt.scaleY : tt.scaleX), jt)
        }).range(this.from, this.to)
      }
    }
    class Kq extends Ht {
      constructor(tt, jt) {
        super(), this.size = tt, this.vertical = jt
      }
      eq(tt) {
        return tt.size == this.size && tt.vertical == this.vertical
      }
      toDOM() {
        let tt = document.createElement("div");
        return this.vertical ? tt.style.height = this.size + "px" : (tt.style.width = this.size + "px", tt.style.height = "2px", tt.style.display = "inline-block"), tt
      }
      get estimatedHeight() {
        return this.vertical ? this.size : -1
      }
    }
    class Wq {
      constructor(tt, jt) {
        this.view = tt, this.state = jt, this.pixelViewport = {
          left: 0,
          right: window.innerWidth,
          top: 0,
          bottom: 0
        }, this.inView = !0, this.paddingTop = 0, this.paddingBottom = 0, this.contentDOMWidth = 0, this.contentDOMHeight = 0, this.editorHeight = 0, this.editorWidth = 0, this.scaleX = 1, this.scaleY = 1, this.scrollOffset = 0, this.scrolledToBottom = !1, this.scrollAnchorPos = 0, this.scrollAnchorHeight = -1, this.scaler = Cq, this.scrollTarget = null, this.printing = !1, this.mustMeasureContent = !0, this.defaultTextDirection = Cj.LTR, this.Ijt = [], this.mustEnforceCursorAssoc = !1;
        let bt = jt.facet(tb).some((tt => "function" != typeof tt && "cm-lineWrapping" == tt.class));
        this.heightOracle = new Zd(bt), this.stateDeco = Jq(jt), this.heightMap = Ed.empty().applyChanges(this.stateDeco, dt.G.empty, this.heightOracle.setDoc(jt.doc), [new Cb(0, 0, 0, jt.doc.length)]);
        for (let dt = 0; dt < 2 && (this.viewport = this.getViewport(0, null), this.updateForViewport()); dt++);
        this.updateViewportLines(), this.lineGaps = this.ensureLineGaps([]), this.lineGapDeco = st.set(this.lineGaps.map((tt => tt.draw(this, !1)))), this.scrollParent = tt.scrollDOM, this.computeVisibleRanges()
      }
      updateForViewport() {
        let tt = [this.viewport],
          {
            main: jt
          } = this.state.selection;
        for (let bt = 0; bt <= 1; bt++) {
          let dt = bt ? jt.head : jt.anchor;
          if (!tt.some((tt => {
              let {
                from: jt,
                to: bt
              } = tt;
              return dt >= jt && dt <= bt
            }))) {
            let {
              from: jt,
              to: bt
            } = this.lineBlockAt(dt);
            tt.push(new Dq(jt, bt))
          }
        }
        return this.viewports = tt.sort(((tt, jt) => tt.from - jt.from)), this.updateScaler()
      }
      updateScaler() {
        let tt = this.scaler;
        return this.scaler = this.heightMap.height <= 7e6 ? Cq : new Vq(this.heightOracle, this.heightMap, this.viewports), tt.eq(this.scaler) ? 0 : 2
      }
      updateViewportLines() {
        this.viewportLines = [], this.heightMap.forEachLine(this.viewport.from, this.viewport.to, this.heightOracle.setDoc(this.state.doc), 0, 0, (tt => {
          this.viewportLines.push(pq(tt, this.scaler))
        }))
      }
      update(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.state = tt.state;
        let bt = this.stateDeco;
        this.stateDeco = Jq(this.state);
        let qt = tt.changedRanges,
          Kt = Cb.extendWithRanges(qt, function(tt, jt, bt) {
            let qt = new jq;
            return dt.t.compare(tt, jt, bt, qt, 0), qt.changes
          }(bt, this.stateDeco, tt ? tt.changes : dt.ChangeSet.empty(this.state.doc.length))),
          Wt = this.heightMap.height,
          Dt = this.scrolledToBottom ? null : this.scrollAnchorAt(this.scrollOffset);
        hd(), this.heightMap = this.heightMap.applyChanges(this.stateDeco, tt.startState.doc, this.heightOracle.setDoc(this.state.doc), Kt), (this.heightMap.height != Wt || xd) && (tt.flags |= 2), Dt ? (this.scrollAnchorPos = tt.changes.mapPos(Dt.from, -1), this.scrollAnchorHeight = Dt.top) : (this.scrollAnchorPos = -1, this.scrollAnchorHeight = Wt);
        let Qt = Kt.length ? this.mapViewport(this.viewport, tt.changes) : this.viewport;
        (jt && (jt.range.head < Qt.from || jt.range.head > Qt.to) || !this.viewportIsAppropriate(Qt)) && (Qt = this.getViewport(0, jt));
        let Ct = Qt.from != this.viewport.from || Qt.to != this.viewport.to;
        this.viewport = Qt, tt.flags |= this.updateForViewport(), (Ct || !tt.changes.empty || 2 & tt.flags) && this.updateViewportLines(), (this.lineGaps.length || this.viewport.to - this.viewport.from > 4e3) && this.updateLineGaps(this.ensureLineGaps(this.mapLineGaps(this.lineGaps, tt.changes))), tt.flags |= this.computeVisibleRanges(tt.changes), jt && (this.scrollTarget = jt), !this.mustEnforceCursorAssoc && (tt.selectionSet || tt.focusChanged) && tt.view.lineWrapping && tt.state.selection.main.empty && tt.state.selection.main.assoc && !tt.state.facet(Pj) && (this.mustEnforceCursorAssoc = !0)
      }
      measure() {
        let {
          view: tt
        } = this, jt = tt.contentDOM, bt = window.getComputedStyle(jt), qt = this.heightOracle, Kt = bt.whiteSpace;
        this.defaultTextDirection = "rtl" == bt.direction ? Cj.RTL : Cj.LTR;
        let Wt = this.heightOracle.mustRefreshForWrapping(Kt) || "refresh" === this.mustMeasureContent,
          Dt = jt.getBoundingClientRect(),
          Qt = Wt || this.mustMeasureContent || this.contentDOMHeight != Dt.height;
        this.contentDOMHeight = Dt.height, this.mustMeasureContent = !1;
        let Ct = 0,
          Jt = 0;
        if (Dt.width && Dt.height) {
          let {
            scaleX: tt,
            scaleY: bt
          } = wt(jt, Dt);
          (tt > .005 && Math.abs(this.scaleX - tt) > .005 || bt > .005 && Math.abs(this.scaleY - bt) > .005) && (this.scaleX = tt, this.scaleY = bt, Ct |= 16, Wt = Qt = !0)
        }
        let Vt = (parseInt(bt.paddingTop) || 0) * this.scaleY,
          pt = (parseInt(bt.paddingBottom) || 0) * this.scaleY;
        this.paddingTop == Vt && this.paddingBottom == pt || (this.paddingTop = Vt, this.paddingBottom = pt, Ct |= 18), this.editorWidth != tt.scrollDOM.clientWidth && (qt.lineWrapping && (Qt = !0), this.editorWidth = tt.scrollDOM.clientWidth, Ct |= 16);
        let It = At(this.view.contentDOM, !1).y;
        It != this.scrollParent && (this.scrollParent = It, this.scrollAnchorHeight = -1, this.scrollOffset = 0);
        let Tt = this.getScrollOffset();
        this.scrollOffset != Tt && (this.scrollAnchorHeight = -1, this.scrollOffset = Tt), this.scrolledToBottom = Wj(this.scrollParent || tt.win);
        let nt = (this.printing ? dq : bq)(jt, this.paddingTop),
          ot = nt.top - this.pixelViewport.top,
          rt = nt.bottom - this.pixelViewport.bottom;
        this.pixelViewport = nt;
        let it = this.pixelViewport.bottom > this.pixelViewport.top && this.pixelViewport.right > this.pixelViewport.left;
        if (it != this.inView && (this.inView = it, it && (Qt = !0)), !this.inView && !this.scrollTarget && ! function(tt) {
            let jt = tt.getBoundingClientRect(),
              bt = tt.ownerDocument.defaultView || window;
            return jt.left < bt.innerWidth && jt.right > 0 && jt.top < bt.innerHeight && jt.bottom > 0
          }(tt.dom)) return 0;
        let Rt = Dt.width;
        if (this.contentDOMWidth == Rt && this.editorHeight == tt.scrollDOM.clientHeight || (this.contentDOMWidth = Dt.width, this.editorHeight = tt.scrollDOM.clientHeight, Ct |= 16), Qt) {
          let jt = tt.docView.measureVisibleLineHeights(this.viewport);
          if (qt.mustRefreshForHeights(jt) && (Wt = !0), Wt || qt.lineWrapping && Math.abs(Rt - this.contentDOMWidth) > qt.charWidth) {
            let {
              lineHeight: bt,
              charWidth: dt,
              textHeight: Dt
            } = tt.docView.measureTextSize();
            Wt = bt > 0 && qt.refresh(Kt, bt, dt, Dt, Math.max(5, Rt / dt), jt), Wt && (tt.docView.minWidth = 0, Ct |= 16)
          }
          ot > 0 && rt > 0 ? Jt = Math.max(ot, rt) : ot < 0 && rt < 0 && (Jt = Math.min(ot, rt)), hd();
          for (let bt of this.viewports) {
            let Kt = bt.from == this.viewport.from ? jt : tt.docView.measureVisibleLineHeights(bt);
            this.heightMap = (Wt ? Ed.empty().applyChanges(this.stateDeco, dt.G.empty, this.heightOracle, [new Cb(0, 0, 0, tt.state.doc.length)]) : this.heightMap).updateHeight(qt, 0, Wt, new Pd(bt.from, Kt))
          }
          xd && (Ct |= 2)
        }
        let zt = !this.viewportIsAppropriate(this.viewport, Jt) || this.scrollTarget && (this.scrollTarget.range.head < this.viewport.from || this.scrollTarget.range.head > this.viewport.to);
        return zt && (2 & Ct && (Ct |= this.updateScaler()), this.viewport = this.getViewport(Jt, this.scrollTarget), Ct |= this.updateForViewport()), (2 & Ct || zt) && this.updateViewportLines(), (this.lineGaps.length || this.viewport.to - this.viewport.from > 4e3) && this.updateLineGaps(this.ensureLineGaps(Wt ? [] : this.lineGaps, tt)), Ct |= this.computeVisibleRanges(), this.mustEnforceCursorAssoc && (this.mustEnforceCursorAssoc = !1, tt.docView.enforceCursorAssoc()), Ct
      }
      get visibleTop() {
        return this.scaler.fromDOM(this.pixelViewport.top)
      }
      get visibleBottom() {
        return this.scaler.fromDOM(this.pixelViewport.bottom)
      }
      getViewport(tt, jt) {
        let bt = .5 - Math.max(-.5, Math.min(.5, tt / 1e3 / 2)),
          dt = this.heightMap,
          qt = this.heightOracle,
          {
            visibleTop: Kt,
            visibleBottom: Wt
          } = this,
          Dt = new Dq(dt.lineAt(Kt - 1e3 * bt, gd.ByHeight, qt, 0, 0).from, dt.lineAt(Wt + 1e3 * (1 - bt), gd.ByHeight, qt, 0, 0).to);
        if (jt) {
          let {
            head: tt
          } = jt.range;
          if (tt < Dt.from || tt > Dt.to) {
            let bt, Kt = Math.min(this.editorHeight, this.pixelViewport.bottom - this.pixelViewport.top),
              Wt = dt.lineAt(tt, gd.ByPos, qt, 0, 0);
            bt = "center" == jt.y ? (Wt.top + Wt.bottom) / 2 - Kt / 2 : "start" == jt.y || "nearest" == jt.y && tt < Dt.from ? Wt.top : Wt.bottom - Kt, Dt = new Dq(dt.lineAt(bt - 500, gd.ByHeight, qt, 0, 0).from, dt.lineAt(bt + Kt + 500, gd.ByHeight, qt, 0, 0).to)
          }
        }
        return Dt
      }
      mapViewport(tt, jt) {
        let bt = jt.mapPos(tt.from, -1),
          dt = jt.mapPos(tt.to, 1);
        return new Dq(this.heightMap.lineAt(bt, gd.ByPos, this.heightOracle, 0, 0).from, this.heightMap.lineAt(dt, gd.ByPos, this.heightOracle, 0, 0).to)
      }
      viewportIsAppropriate(tt) {
        let {
          from: jt,
          to: bt
        } = tt, dt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (!this.inView) return !0;
        let {
          top: qt
        } = this.heightMap.lineAt(jt, gd.ByPos, this.heightOracle, 0, 0), {
          bottom: Kt
        } = this.heightMap.lineAt(bt, gd.ByPos, this.heightOracle, 0, 0), {
          visibleTop: Wt,
          visibleBottom: Dt
        } = this;
        return (0 == jt || qt <= Wt - Math.max(10, Math.min(-dt, 250))) && (bt == this.state.doc.length || Kt >= Dt + Math.max(10, Math.min(dt, 250))) && qt > Wt - 2e3 && Kt < Dt + 2e3
      }
      mapLineGaps(tt, jt) {
        if (!tt.length || jt.empty) return tt;
        let bt = [];
        for (let dt of tt) jt.touchesRange(dt.from, dt.to) || bt.push(new qq(jt.mapPos(dt.from), jt.mapPos(dt.to), dt.size, dt.displaySize));
        return bt
      }
      ensureLineGaps(tt, jt) {
        let bt = this.heightOracle.lineWrapping,
          qt = bt ? 1e4 : 2e3,
          Kt = qt >> 1,
          Wt = qt << 1;
        if (this.defaultTextDirection != Cj.LTR && !bt) return [];
        let Dt = [],
          Qt = (qt, Wt, Ct, Jt) => {
            if (Wt - qt < Kt) return;
            let Vt = this.state.selection.main,
              pt = [Vt.from];
            Vt.empty || pt.push(Vt.to);
            for (let tt of pt)
              if (tt > qt && tt < Wt) return Qt(qt, tt - 10, Ct, Jt), void Qt(tt + 10, Wt, Ct, Jt);
            let It = function(tt, jt) {
              for (let bt of tt)
                if (jt(bt)) return bt;
              return
            }(tt, (tt => tt.from >= Ct.from && tt.to <= Ct.to && Math.abs(tt.from - qt) < Kt && Math.abs(tt.to - Wt) < Kt && !pt.some((jt => tt.from < jt && tt.to > jt))));
            if (!It) {
              if (Wt < Ct.to && jt && bt && jt.Ijt.some((tt => tt.from <= Wt && tt.to >= Wt))) {
                let tt = jt.moveToLineBoundary(dt.e.cursor(Wt), !1, !0).head;
                tt > qt && (Wt = tt)
              }
              let tt = this.gapSize(Ct, qt, Wt, Jt);
              It = new qq(qt, Wt, tt, bt || tt < 2e6 ? tt : 2e6)
            }
            Dt.push(It)
          },
          Ct = jt => {
            if (jt.length < Wt || jt.type != ct.Text) return;
            let Kt = function(tt, jt, bt) {
              let qt = [],
                Kt = tt,
                Wt = 0;
              dt.t.spans(bt, tt, jt, {
                span() {},
                point(tt, jt) {
                  tt > Kt && (qt.push({
                    from: Kt,
                    to: tt
                  }), Wt += tt - Kt), Kt = jt
                }
              }, 20), Kt < jt && (qt.push({
                from: Kt,
                to: jt
              }), Wt += jt - Kt);
              return {
                total: Wt,
                Dn: qt
              }
            }(jt.from, jt.to, this.stateDeco);
            if (Kt.total < Wt) return;
            let Dt, Ct, Jt = this.scrollTarget ? this.scrollTarget.range.head : null;
            if (bt) {
              let tt, bt, dt = qt / this.heightOracle.lineLength * this.heightOracle.lineHeight;
              if (null != Jt) {
                let qt = Qq(Kt, Jt),
                  Wt = ((this.visibleBottom - this.visibleTop) / 2 + dt) / jt.height;
                tt = qt - Wt, bt = qt + Wt
              } else tt = (this.visibleTop - jt.top - dt) / jt.height, bt = (this.visibleBottom - jt.top + dt) / jt.height;
              Dt = aq(Kt, tt), Ct = aq(Kt, bt)
            } else {
              let bt = Kt.total * this.heightOracle.charWidth,
                dt = qt * this.heightOracle.charWidth,
                Wt = 0;
              if (bt > 2e6)
                for (let qt of tt) qt.from >= jt.from && qt.from < jt.to && qt.size != qt.displaySize && qt.from * this.heightOracle.charWidth + Wt < this.pixelViewport.left && (Wt = qt.size - qt.displaySize);
              let Qt, Vt, pt = this.pixelViewport.left + Wt,
                It = this.pixelViewport.right + Wt;
              if (null != Jt) {
                let tt = Qq(Kt, Jt),
                  jt = ((It - pt) / 2 + dt) / bt;
                Qt = tt - jt, Vt = tt + jt
              } else Qt = (pt - dt) / bt, Vt = (It + dt) / bt;
              Dt = aq(Kt, Qt), Ct = aq(Kt, Vt)
            }
            Dt > jt.from && Qt(jt.from, Dt, jt, Kt), Ct < jt.to && Qt(Ct, jt.to, jt, Kt)
          };
        for (let dt of this.viewportLines) Array.isArray(dt.type) ? dt.type.forEach(Ct) : Ct(dt);
        return Dt
      }
      gapSize(tt, jt, bt, dt) {
        let qt = Qq(dt, bt) - Qq(dt, jt);
        return this.heightOracle.lineWrapping ? tt.height * qt : dt.total * this.heightOracle.charWidth * qt
      }
      updateLineGaps(tt) {
        qq.same(tt, this.lineGaps) || (this.lineGaps = tt, this.lineGapDeco = st.set(tt.map((tt => tt.draw(this, this.heightOracle.lineWrapping)))))
      }
      computeVisibleRanges(tt) {
        let jt = this.stateDeco;
        this.lineGaps.length && (jt = jt.concat(this.lineGapDeco));
        let bt = [];
        dt.t.spans(jt, this.viewport.from, this.viewport.to, {
          span(tt, jt) {
            bt.push({
              from: tt,
              to: jt
            })
          },
          point() {}
        }, 20);
        let qt = 0;
        if (bt.length != this.Ijt.length) qt = 12;
        else
          for (let dt = 0; dt < bt.length && !(8 & qt); dt++) {
            let jt = this.Ijt[dt],
              Kt = bt[dt];
            jt.from == Kt.from && jt.to == Kt.to || (qt |= 4, tt && tt.mapPos(jt.from, -1) == Kt.from && tt.mapPos(jt.to, 1) == Kt.to || (qt |= 8))
          }
        return this.Ijt = bt, qt
      }
      lineBlockAt(tt) {
        return tt >= this.viewport.from && tt <= this.viewport.to && this.viewportLines.find((jt => jt.from <= tt && jt.to >= tt)) || pq(this.heightMap.lineAt(tt, gd.ByPos, this.heightOracle, 0, 0), this.scaler)
      }
      lineBlockAtHeight(tt) {
        return tt >= this.viewportLines[0].top && tt <= this.viewportLines[this.viewportLines.length - 1].bottom && this.viewportLines.find((jt => jt.top <= tt && jt.bottom >= tt)) || pq(this.heightMap.lineAt(this.scaler.fromDOM(tt), gd.ByHeight, this.heightOracle, 0, 0), this.scaler)
      }
      getScrollOffset() {
        return (this.scrollParent == this.view.scrollDOM ? this.scrollParent.scrollTop : (this.scrollParent ? this.scrollParent.getBoundingClientRect().top : 0) - this.view.contentDOM.getBoundingClientRect().top) * this.scaleY
      }
      scrollAnchorAt(tt) {
        let jt = this.lineBlockAtHeight(tt + 8);
        return jt.from >= this.viewport.from || this.viewportLines[0].top - tt > 200 ? jt : this.viewportLines[0]
      }
      elementAtHeight(tt) {
        return pq(this.heightMap.blockAt(this.scaler.fromDOM(tt), this.heightOracle, 0, 0), this.scaler)
      }
      get docHeight() {
        return this.scaler.toDOM(this.heightMap.height)
      }
      get contentHeight() {
        return this.docHeight + this.paddingTop + this.paddingBottom
      }
    }
    class Dq {
      constructor(tt, jt) {
        this.from = tt, this.to = jt
      }
    }

    function aq(tt, jt) {
      let {
        total: bt,
        Dn: dt
      } = tt;
      if (jt <= 0) return dt[0].from;
      if (jt >= 1) return dt[dt.length - 1].to;
      let qt = Math.floor(bt * jt);
      for (let Kt = 0;; Kt++) {
        let {
          from: tt,
          to: jt
        } = dt[Kt], bt = jt - tt;
        if (qt <= bt) return tt + qt;
        qt -= bt
      }
    }

    function Qq(tt, jt) {
      let bt = 0;
      for (let {
          from: dt,
          to: qt
        }
        of tt.Dn) {
        if (jt <= qt) {
          bt += jt - dt;
          break
        }
        bt += qt - dt
      }
      return bt / tt.total
    }
    const Cq = {
      toDOM: tt => tt,
      fromDOM: tt => tt,
      scale: 1,
      eq(tt) {
        return tt == this
      }
    };

    function Jq(tt) {
      let jt = tt.facet(jb).filter((tt => "function" != typeof tt)),
        bt = tt.facet(db).filter((tt => "function" != typeof tt));
      return bt.length && jt.push(dt.t.join(bt)), jt
    }
    class Vq {
      constructor(tt, jt, bt) {
        let dt = 0,
          qt = 0,
          Kt = 0;
        this.viewports = bt.map((bt => {
          let {
            from: qt,
            to: Kt
          } = bt, Wt = jt.lineAt(qt, gd.ByPos, tt, 0, 0).top, Dt = jt.lineAt(Kt, gd.ByPos, tt, 0, 0).bottom;
          return dt += Dt - Wt, {
            from: qt,
            to: Kt,
            top: Wt,
            bottom: Dt,
            domTop: 0,
            domBottom: 0
          }
        })), this.scale = (7e6 - dt) / (jt.height - dt);
        for (let Wt of this.viewports) Wt.domTop = Kt + (Wt.top - qt) * this.scale, Kt = Wt.domBottom = Wt.domTop + (Wt.bottom - Wt.top), qt = Wt.bottom
      }
      toDOM(tt) {
        for (let jt = 0, bt = 0, dt = 0;; jt++) {
          let qt = jt < this.viewports.length ? this.viewports[jt] : null;
          if (!qt || tt < qt.top) return dt + (tt - bt) * this.scale;
          if (tt <= qt.bottom) return qt.domTop + (tt - qt.top);
          bt = qt.bottom, dt = qt.domBottom
        }
      }
      fromDOM(tt) {
        for (let jt = 0, bt = 0, dt = 0;; jt++) {
          let qt = jt < this.viewports.length ? this.viewports[jt] : null;
          if (!qt || tt < qt.domTop) return bt + (tt - dt) / this.scale;
          if (tt <= qt.domBottom) return qt.top + (tt - qt.domTop);
          bt = qt.bottom, dt = qt.domBottom
        }
      }
      eq(tt) {
        return tt instanceof Vq && (this.scale == tt.scale && this.viewports.length == tt.viewports.length && this.viewports.every(((jt, bt) => jt.from == tt.viewports[bt].from && jt.to == tt.viewports[bt].to)))
      }
    }

    function pq(tt, jt) {
      if (1 == jt.scale) return tt;
      let bt = jt.toDOM(tt.top),
        dt = jt.toDOM(tt.bottom);
      return new ud(tt.from, tt.length, bt, dt - bt, Array.isArray(tt._content) ? tt._content.map((tt => pq(tt, jt))) : tt._content)
    }
    const Iq = dt.j.define({
        combine: tt => tt.join(" ")
      }),
      Tq = dt.j.define({
        combine: tt => tt.indexOf(!0) > -1
      }),
      nq = qt.e.newName(),
      oq = qt.e.newName(),
      rq = qt.e.newName(),
      iq = {
        "&light": "." + oq,
        "&dark": "." + rq
      };

    function Rq(tt, jt, bt) {
      return new qt.e(jt, {
        finish: jt => /&/.test(jt) ? jt.replace(/&\w*/, (jt => {
          if ("&" == jt) return tt;
          if (!bt || !bt[jt]) throw new RangeError(`Unsupported selector: ${jt}`);
          return bt[jt]
        })) : tt + " " + jt
      })
    }
    const zq = Rq("." + nq, {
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
      }, iq),
      lq = {
        childList: !0,
        characterData: !0,
        subtree: !0,
        attributes: !0,
        characterDataOldValue: !0
      },
      Bq = Yt.ie && Yt.ie_version <= 11;
    class Yq {
      constructor(tt) {
        this.view = tt, this.active = !1, this.editContext = null, this.selectionRange = new tj, this.selectionChanged = !1, this.delayedFlush = -1, this.resizeTimeout = -1, this.queue = [], this.delayedAndroidKey = null, this.flushingAndroidKey = -1, this.lastChange = 0, this.scrollTargets = [], this.intersection = null, this.resizeScroll = null, this.intersecting = !1, this.gapIntersection = null, this.gaps = [], this.printQuery = null, this.parentCheck = -1, this.dom = tt.contentDOM, this.observer = new MutationObserver((jt => {
          for (let tt of jt) this.queue.push(tt);
          (Yt.ie && Yt.ie_version <= 11 || Yt.ios && tt.composing) && jt.some((tt => "childList" == tt.type && tt.removedNodes.length || "characterData" == tt.type && tt.oldValue.length > tt.target.nodeValue.length)) ? this.flushSoon() : this.flush()
        })), !window.EditContext || !Yt.android || !1 === tt.constructor.EDIT_CONTEXT || Yt.chrome && Yt.chrome_version < 126 || (this.editContext = new Oq(tt), tt.state.facet(yj) && (tt.contentDOM.editContext = this.editContext.editContext)), Bq && (this.onCharData = tt => {
          this.queue.push({
            target: tt.target,
            type: "characterData",
            oldValue: tt.prevValue
          }), this.flushSoon()
        }), this.onSelectionChange = this.onSelectionChange.bind(this), this.jB = this.jB.bind(this), this.onPrint = this.onPrint.bind(this), this.onScroll = this.onScroll.bind(this), window.matchMedia && (this.printQuery = window.matchMedia("print")), "function" == typeof ResizeObserver && (this.resizeScroll = new ResizeObserver((() => {
          var tt;
          (null === (tt = this.view.docView) || void 0 === tt ? void 0 : tt.lastUpdate) < Date.now() - 75 && this.jB()
        })), this.resizeScroll.observe(tt.scrollDOM)), this.addWindowListeners(this.win = tt.win), this.start(), "function" == typeof IntersectionObserver && (this.intersection = new IntersectionObserver((tt => {
          this.parentCheck < 0 && (this.parentCheck = setTimeout(this.listenForScroll.bind(this), 1e3)), tt.length > 0 && tt[tt.length - 1].intersectionRatio > 0 != this.intersecting && (this.intersecting = !this.intersecting, this.intersecting != this.view.inView && this.onScrollChanged(document.createEvent("Event")))
        }), {
          threshold: [0, .001]
        }), this.intersection.observe(this.dom), this.gapIntersection = new IntersectionObserver((tt => {
          tt.length > 0 && tt[tt.length - 1].intersectionRatio > 0 && this.onScrollChanged(document.createEvent("Event"))
        }), {})), this.listenForScroll(), this.readSelectionRange()
      }
      onScrollChanged(tt) {
        this.view.inputState.runHandlers("scroll", tt), this.intersecting && this.view.measure()
      }
      onScroll(tt) {
        this.intersecting && this.flush(!1), this.editContext && this.view.requestMeasure(this.editContext.measureReq), this.onScrollChanged(tt)
      }
      jB() {
        this.resizeTimeout < 0 && (this.resizeTimeout = setTimeout((() => {
          this.resizeTimeout = -1, this.view.requestMeasure()
        }), 50))
      }
      onPrint(tt) {
        ("change" != tt.type && tt.type || tt.matches) && (this.view.viewState.printing = !0, this.view.measure(), setTimeout((() => {
          this.view.viewState.printing = !1, this.view.requestMeasure()
        }), 500))
      }
      updateGaps(tt) {
        if (this.gapIntersection && (tt.length != this.gaps.length || this.gaps.some(((jt, bt) => jt != tt[bt])))) {
          this.gapIntersection.disconnect();
          for (let jt of tt) this.gapIntersection.observe(jt);
          this.gaps = tt
        }
      }
      onSelectionChange(tt) {
        let jt = this.selectionChanged;
        if (!this.readSelectionRange() || this.delayedAndroidKey) return;
        let {
          view: bt
        } = this, dt = this.selectionRange;
        if (bt.state.facet(yj) ? bt.root.activeElement != this.dom : !ut(this.dom, dt)) return;
        let qt = dt.anchorNode && bt.docView.tile.nearest(dt.anchorNode);
        qt && qt.isWidget() && qt.widget.ignoreEvent(tt) ? jt || (this.selectionChanged = !1) : (Yt.ie && Yt.ie_version <= 11 || Yt.android && Yt.chrome) && !bt.state.selection.main.empty && dt.focusNode && Xt(dt.focusNode, dt.focusOffset, dt.anchorNode, dt.anchorOffset) ? this.flushSoon() : this.flush(!1)
      }
      readSelectionRange() {
        let {
          view: tt
        } = this, jt = Zt(tt.root);
        if (!jt) return !1;
        let bt = Yt.safari && 11 == tt.root.nodeType && tt.root.activeElement == this.dom && function(tt, jt) {
          if (jt.getComposedRanges) {
            let bt = jt.getComposedRanges(tt.root)[0];
            if (bt) return vq(tt, bt)
          }
          let bt = null;

          function dt(tt) {
            tt.preventDefault(), tt.stopImmediatePropagation(), bt = tt.getTargetRanges()[0]
          }
          return tt.contentDOM.addEventListener("beforeinput", dt, !0), tt.dom.ownerDocument.execCommand("indent"), tt.contentDOM.removeEventListener("beforeinput", dt, !0), bt ? vq(tt, bt) : null
        }(this.view, jt) || jt;
        if (!bt || this.selectionRange.eq(bt)) return !1;
        let dt = ut(this.dom, bt);
        return dt && !this.selectionChanged && tt.inputState.lastFocusTime > Date.now() - 200 && tt.inputState.lastTouchTime < Date.now() - 300 && function(tt, jt) {
          let bt = jt.focusNode,
            dt = jt.focusOffset;
          if (!bt || jt.anchorNode != bt || jt.anchorOffset != dt) return !1;
          for (dt = Math.min(dt, Lt(bt));;)
            if (dt) {
              if (1 != bt.nodeType) return !1;
              let tt = bt.childNodes[dt - 1];
              "false" == tt.contentEditable ? dt-- : (bt = tt, dt = Lt(bt))
            } else {
              if (bt == tt) return !0;
              dt = Et(bt), bt = bt.parentNode
            }
        }(this.dom, bt) ? (this.view.inputState.lastFocusTime = 0, tt.docView.updateSelection(), !1) : (this.selectionRange.setRange(bt), dt && (this.selectionChanged = !0), !0)
      }
      setSelectionRange(tt, jt) {
        this.selectionRange.set(tt.node, tt.offset, jt.node, jt.offset), this.selectionChanged = !1
      }
      clearSelectionRange() {
        this.selectionRange.set(null, 0, null, 0)
      }
      listenForScroll() {
        this.parentCheck = -1;
        let tt = 0,
          jt = null;
        for (let bt = this.dom; bt;)
          if (1 == bt.nodeType) !jt && tt < this.scrollTargets.length && this.scrollTargets[tt] == bt ? tt++ : jt || (jt = this.scrollTargets.slice(0, tt)), jt && jt.push(bt), bt = bt.assignedSlot || bt.parentNode;
          else {
            if (11 != bt.nodeType) break;
            bt = bt.host
          } if (tt < this.scrollTargets.length && !jt && (jt = this.scrollTargets.slice(0, tt)), jt) {
          for (let tt of this.scrollTargets) tt.removeEventListener("scroll", this.onScroll);
          for (let tt of this.scrollTargets = jt) tt.addEventListener("scroll", this.onScroll)
        }
      }
      ignore(tt) {
        if (!this.active) return tt();
        try {
          return this.stop(), tt()
        } finally {
          this.start(), this.clear()
        }
      }
      start() {
        this.active || (this.observer.observe(this.dom, lq), Bq && this.dom.addEventListener("DOMCharacterDataModified", this.onCharData), this.active = !0)
      }
      stop() {
        this.active && (this.active = !1, this.observer.disconnect(), Bq && this.dom.removeEventListener("DOMCharacterDataModified", this.onCharData))
      }
      clear() {
        this.processRecords(), this.queue.length = 0, this.selectionChanged = !1
      }
      delayAndroidKey(tt, jt) {
        var bt;
        if (!this.delayedAndroidKey) {
          let tt = () => {
            let tt = this.delayedAndroidKey;
            if (tt) {
              this.clearDelayedAndroidKey(), this.view.inputState.lastKeyCode = tt.keyCode, this.view.inputState.lastKeyTime = Date.now(), !this.flush() && tt.force && Kj(this.dom, tt.key, tt.keyCode)
            }
          };
          this.flushingAndroidKey = this.view.win.requestAnimationFrame(tt)
        }
        this.delayedAndroidKey && "Enter" != tt || (this.delayedAndroidKey = {
          key: tt,
          keyCode: jt,
          force: this.lastChange < Date.now() - 50 || !!(null === (bt = this.delayedAndroidKey) || void 0 === bt ? void 0 : bt.force)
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
        for (let tt of this.observer.takeRecords()) this.queue.push(tt);
        return this.queue
      }
      processRecords() {
        let tt = this.pendingRecords();
        tt.length && (this.queue = []);
        let jt = -1,
          bt = -1,
          dt = !1;
        for (let qt of tt) {
          let tt = this.readMutation(qt);
          tt && (tt.typeOver && (dt = !0), -1 == jt ? ({
            from: jt,
            to: bt
          } = tt) : (jt = Math.min(tt.from, jt), bt = Math.max(tt.to, bt)))
        }
        return {
          from: jt,
          to: bt,
          typeOver: dt
        }
      }
      readChange() {
        let {
          from: tt,
          to: jt,
          typeOver: bt
        } = this.processRecords(), dt = this.selectionChanged && ut(this.dom, this.selectionRange);
        if (tt < 0 && !dt) return null;
        tt > -1 && (this.lastChange = Date.now()), this.view.inputState.lastFocusTime = 0, this.selectionChanged = !1;
        let qt = new dd(this.view, tt, jt, bt);
        return this.view.docView.domChanged = {
          newSel: qt.newSel ? qt.newSel.main : null
        }, qt
      }
      flush() {
        let tt = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        if (this.delayedFlush >= 0 || this.delayedAndroidKey) return !1;
        tt && this.readSelectionRange();
        let jt = this.readChange();
        if (!jt) return this.view.requestMeasure(), !1;
        let bt = this.view.state,
          dt = Kd(this.view, jt);
        return this.view.state == bt && (jt.domChanged || jt.newSel && !Qd(this.view.state.selection, jt.newSel.main)) && this.view.update([]), dt
      }
      readMutation(tt) {
        let jt = this.view.docView.tile.nearest(tt.target);
        if (!jt || jt.isWidget()) return null;
        if (jt.markDirty("attributes" == tt.type), "childList" == tt.type) {
          let bt = Nq(jt, tt.previousSibling || tt.target.previousSibling, -1),
            dt = Nq(jt, tt.nextSibling || tt.target.nextSibling, 1);
          return {
            from: bt ? jt.posAfter(bt) : jt.posAtStart,
            to: dt ? jt.posBefore(dt) : jt.posAtEnd,
            typeOver: !1
          }
        }
        return "characterData" == tt.type ? {
          from: jt.posAtStart,
          to: jt.posAtEnd,
          typeOver: tt.target.nodeValue == tt.oldValue
        } : null
      }
      setWindow(tt) {
        tt != this.win && (this.removeWindowListeners(this.win), this.win = tt, this.addWindowListeners(this.win))
      }
      addWindowListeners(tt) {
        tt.addEventListener("resize", this.jB), this.printQuery ? this.printQuery.addEventListener ? this.printQuery.addEventListener("change", this.onPrint) : this.printQuery.addListener(this.onPrint) : tt.addEventListener("beforeprint", this.onPrint), tt.addEventListener("scroll", this.onScroll), tt.document.addEventListener("selectionchange", this.onSelectionChange)
      }
      removeWindowListeners(tt) {
        tt.removeEventListener("scroll", this.onScroll), tt.removeEventListener("resize", this.jB), this.printQuery ? this.printQuery.removeEventListener ? this.printQuery.removeEventListener("change", this.onPrint) : this.printQuery.removeListener(this.onPrint) : tt.removeEventListener("beforeprint", this.onPrint), tt.document.removeEventListener("selectionchange", this.onSelectionChange)
      }
      update(tt) {
        this.editContext && (this.editContext.update(tt), tt.startState.facet(yj) != tt.state.facet(yj) && (tt.view.contentDOM.editContext = tt.state.facet(yj) ? this.editContext.editContext : null))
      }
      destroy() {
        var tt, jt, bt;
        this.stop(), null === (tt = this.intersection) || void 0 === tt || tt.disconnect(), null === (jt = this.gapIntersection) || void 0 === jt || jt.disconnect(), null === (bt = this.resizeScroll) || void 0 === bt || bt.disconnect();
        for (let dt of this.scrollTargets) dt.removeEventListener("scroll", this.onScroll);
        this.removeWindowListeners(this.win), clearTimeout(this.parentCheck), clearTimeout(this.resizeTimeout), this.win.cancelAnimationFrame(this.delayedFlush), this.win.cancelAnimationFrame(this.flushingAndroidKey), this.editContext && (this.view.contentDOM.editContext = null, this.editContext.destroy())
      }
    }

    function Nq(tt, jt, bt) {
      for (; jt;) {
        let dt = pb.get(jt);
        if (dt && dt.parent == tt) return dt;
        let qt = jt.parentNode;
        jt = qt != tt.dom ? qt : bt > 0 ? jt.nextSibling : jt.previousSibling
      }
      return null
    }

    function vq(tt, jt) {
      let bt = jt.startContainer,
        dt = jt.startOffset,
        qt = jt.endContainer,
        Kt = jt.endOffset,
        Wt = tt.docView.domAtPos(tt.state.selection.main.anchor, 1);
      return Xt(Wt.node, Wt.offset, qt, Kt) && ([bt, dt, qt, Kt] = [qt, Kt, bt, dt]), {
        anchorNode: bt,
        anchorOffset: dt,
        focusNode: qt,
        focusOffset: Kt
      }
    }
    class Oq {
      constructor(tt) {
        this.from = 0, this.to = 0, this.pendingContextChange = null, this.handlers = Object.create(null), this.composing = null, this.resetRange(tt.state);
        let jt = this.editContext = new window.EditContext({
          text: tt.state.doc.sliceString(this.from, this.to),
          selectionStart: this.toContextPos(Math.max(this.from, Math.min(this.to, tt.state.selection.main.anchor))),
          selectionEnd: this.toContextPos(tt.state.selection.main.head)
        });
        this.handlers.textupdate = bt => {
          let qt = tt.state.selection.main,
            {
              anchor: Kt,
              head: Wt
            } = qt,
            Dt = this.toEditorPos(bt.updateRangeStart),
            Qt = this.toEditorPos(bt.updateRangeEnd);
          tt.inputState.composing >= 0 && !this.composing && (this.composing = {
            contextBase: bt.updateRangeStart,
            editorBase: Dt,
            drifted: !1
          });
          let Ct = Qt - Dt > bt.text.length;
          Dt == this.from && Kt < this.from ? Dt = Kt : Qt == this.to && Kt > this.to && (Qt = Kt);
          let Jt = Dd(tt.state.sliceDoc(Dt, Qt), bt.text, (Ct ? qt.from : qt.to) - Dt, Ct ? "end" : null);
          if (!Jt) {
            let jt = dt.e.single(this.toEditorPos(bt.selectionStart), this.toEditorPos(bt.selectionEnd));
            return void(Qd(jt, qt) || tt.dispatch({
              selection: jt,
              userEvent: "select"
            }))
          }
          let Vt = {
            from: Jt.from + Dt,
            to: Jt.toA + Dt,
            insert: dt.G.of(bt.text.slice(Jt.from, Jt.toB).split("\n"))
          };
          if ((Yt.mac || Yt.android) && Vt.from == Wt - 1 && /^\. ?$/.test(bt.text) && "off" == tt.contentDOM.getAttribute("autocorrect") && (Vt = {
              from: Dt,
              to: Qt,
              insert: dt.G.of([bt.text.replace(".", " ")])
            }), this.pendingContextChange = Vt, !tt.state.readOnly) {
            let jt = this.to - this.from + (Vt.to - Vt.from + Vt.insert.length);
            Wd(tt, Vt, dt.e.single(this.toEditorPos(bt.selectionStart, jt), this.toEditorPos(bt.selectionEnd, jt)))
          }
          this.pendingContextChange && (this.revertPending(tt.state), this.setSelection(tt.state)), Vt.from < Vt.to && !Vt.insert.length && tt.inputState.composing >= 0 && !/[\\p{Alphabetic}\\p{Number}_]/.test(jt.text.slice(Math.max(0, bt.updateRangeStart - 1), Math.min(jt.text.length, bt.updateRangeStart + 1))) && this.handlers.compositionend(bt)
        }, this.handlers.characterboundsupdate = bt => {
          let dt = [],
            qt = null;
          for (let jt = this.toEditorPos(bt.rangeStart), Kt = this.toEditorPos(bt.rangeEnd); jt < Kt; jt++) {
            let bt = tt.coordsForChar(jt);
            qt = bt && new DOMRect(bt.left, bt.top, bt.right - bt.left, bt.bottom - bt.top) || qt || new DOMRect, dt.push(qt)
          }
          jt.updateCharacterBounds(bt.rangeStart, dt)
        }, this.handlers.textformatupdate = jt => {
          let bt = [];
          for (let tt of jt.getTextFormats()) {
            let jt = tt.underlineStyle,
              dt = tt.underlineThickness;
            if (!/none/i.test(jt) && !/none/i.test(dt)) {
              let qt = this.toEditorPos(tt.rangeStart),
                Kt = this.toEditorPos(tt.rangeEnd);
              if (qt < Kt) {
                let tt = `text-decoration: underline ${/^[a-z]/.test(jt)?jt+" ":"Dashed"==jt?"dashed ":"Squiggle"==jt?"wavy ":""}${/thin/i.test(dt)?1:2}px`;
                bt.push(st.mark({
                  attributes: {
                    style: tt
                  }
                }).range(qt, Kt))
              }
            }
          }
          tt.dispatch({
            effects: Ej.of(st.set(bt))
          })
        }, this.handlers.compositionstart = () => {
          tt.inputState.composing < 0 && (tt.inputState.composing = 0, tt.inputState.compositionFirstChange = !0)
        }, this.handlers.compositionend = () => {
          if (tt.inputState.composing = -1, tt.inputState.compositionFirstChange = null, this.composing) {
            let {
              drifted: jt
            } = this.composing;
            this.composing = null, jt && this.reset(tt.state)
          }
        };
        for (let bt in this.handlers) jt.addEventListener(bt, this.handlers[bt]);
        this.measureReq = {
          read: tt => {
            this.editContext.updateControlBounds(tt.contentDOM.getBoundingClientRect());
            let jt = Zt(tt.root);
            jt && jt.rangeCount && this.editContext.updateSelectionBounds(jt.getRangeAt(0).getBoundingClientRect())
          }
        }
      }
      applyEdits(tt) {
        let jt = 0,
          bt = !1,
          dt = this.pendingContextChange;
        return tt.changes.iterChanges(((qt, Kt, Wt, Dt, Qt) => {
          if (bt) return;
          let Ct = Qt.length - (Kt - qt);
          if (dt && Kt >= dt.to) {
            if (dt.from == qt && dt.to == Kt && dt.insert.eq(Qt)) return dt = this.pendingContextChange = null, jt += Ct, void(this.to += Ct);
            dt = null, this.revertPending(tt.state)
          }
          if (qt += jt, (Kt += jt) <= this.from) this.from += Ct, this.to += Ct;
          else if (qt < this.to) {
            if (qt < this.from || Kt > this.to || this.to - this.from + Qt.length > 3e4) return void(bt = !0);
            this.editContext.updateText(this.toContextPos(qt), this.toContextPos(Kt), Qt.toString()), this.to += Ct
          }
          jt += Ct
        })), dt && !bt && this.revertPending(tt.state), !bt
      }
      update(tt) {
        let jt = this.pendingContextChange,
          bt = tt.startState.selection.main;
        this.composing && (this.composing.drifted || !tt.changes.touchesRange(bt.from, bt.to) && tt.transactions.some((tt => !tt.isUserEvent("input.type") && tt.changes.touchesRange(this.from, this.to)))) ? (this.composing.drifted = !0, this.composing.editorBase = tt.changes.mapPos(this.composing.editorBase)) : this.applyEdits(tt) && this.rangeIsValid(tt.state) ? (tt.docChanged || tt.selectionSet || jt) && this.setSelection(tt.state) : (this.pendingContextChange = null, this.reset(tt.state)), (tt.geometryChanged || tt.docChanged || tt.selectionSet) && tt.view.requestMeasure(this.measureReq)
      }
      resetRange(tt) {
        let {
          head: jt
        } = tt.selection.main;
        this.from = Math.max(0, jt - 1e4), this.to = Math.min(tt.doc.length, jt + 1e4)
      }
      reset(tt) {
        this.resetRange(tt), this.editContext.updateText(0, this.editContext.text.length, tt.doc.sliceString(this.from, this.to)), this.setSelection(tt)
      }
      revertPending(tt) {
        let jt = this.pendingContextChange;
        this.pendingContextChange = null, this.editContext.updateText(this.toContextPos(jt.from), this.toContextPos(jt.from + jt.insert.length), tt.doc.sliceString(jt.from, jt.to))
      }
      setSelection(tt) {
        let {
          main: jt
        } = tt.selection, bt = this.toContextPos(Math.max(this.from, Math.min(this.to, jt.anchor))), dt = this.toContextPos(jt.head);
        this.editContext.selectionStart == bt && this.editContext.selectionEnd == dt || this.editContext.updateSelection(bt, dt)
      }
      rangeIsValid(tt) {
        let {
          head: jt
        } = tt.selection.main;
        return !(this.from > 0 && jt - this.from < 500 || this.to < tt.doc.length && this.to - jt < 500 || this.to - this.from > 3e4)
      }
      toEditorPos(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.to - this.from;
        tt = Math.min(tt, jt);
        let bt = this.composing;
        return bt && bt.drifted ? bt.editorBase + (tt - bt.contextBase) : tt + this.from
      }
      toContextPos(tt) {
        let jt = this.composing;
        return jt && jt.drifted ? jt.contextBase + (tt - jt.editorBase) : tt - this.from
      }
      destroy() {
        for (let tt in this.handlers) this.editContext.removeEventListener(tt, this.handlers[tt])
      }
    }
    class Sq {
      get state() {
        return this.viewState.state
      }
      get viewport() {
        return this.viewState.viewport
      }
      get Ijt() {
        return this.viewState.Ijt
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
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        var jt;
        this.plugins = [], this.pluginMap = new Map, this.editorAttrs = {}, this.contentAttrs = {}, this.bidiCache = [], this.destroyed = !1, this.updateState = 2, this.measureScheduled = -1, this.measureRequests = [], this.contentDOM = document.createElement("div"), this.scrollDOM = document.createElement("div"), this.scrollDOM.tabIndex = -1, this.scrollDOM.className = "cm-scroller", this.scrollDOM.appendChild(this.contentDOM), this.announceDOM = document.createElement("div"), this.announceDOM.className = "cm-announced", this.announceDOM.setAttribute("aria-live", "polite"), this.dom = document.createElement("div"), this.dom.appendChild(this.announceDOM), this.dom.appendChild(this.scrollDOM), tt.parent && tt.parent.appendChild(this.dom);
        let {
          dispatch: bt
        } = tt;
        this.dispatchTransactions = tt.dispatchTransactions || bt && (tt => tt.forEach((tt => bt(tt, this)))) || (tt => this.update(tt)), this.dispatch = this.dispatch.bind(this), this._root = tt.root || function(tt) {
          for (; tt;) {
            if (tt && (9 == tt.nodeType || 11 == tt.nodeType && tt.host)) return tt;
            tt = tt.assignedSlot || tt.parentNode
          }
          return null
        }(tt.parent) || document, this.viewState = new Wq(this, tt.state || dt.h.create(tt)), tt.scrollTo && tt.scrollTo.is(Xj) && (this.viewState.scrollTarget = tt.scrollTo.value.clip(this.viewState.state)), this.plugins = this.state.facet(kj).map((tt => new wj(tt)));
        for (let dt of this.plugins) dt.update(this);
        this.observer = new Yq(this), this.inputState = new Cd(this), this.inputState.ensureHandlers(this.plugins), this.docView = new Gb(this), this.mountStyles(), this.updateAttrs(), this.updateState = 0, this.requestMeasure(), (null === (jt = document.fonts) || void 0 === jt ? void 0 : jt.ready) && document.fonts.ready.then((() => {
          this.viewState.mustMeasureContent = "refresh", this.requestMeasure()
        }))
      }
      dispatch() {
        for (var tt = arguments.length, jt = new Array(tt), bt = 0; bt < tt; bt++) jt[bt] = arguments[bt];
        let qt = 1 == jt.length && jt[0] instanceof dt.I ? jt : 1 == jt.length && Array.isArray(jt[0]) ? jt[0] : [this.state.update(...jt)];
        this.dispatchTransactions(qt, this)
      }
      update(tt) {
        if (0 != this.updateState) throw new Error("Calls to EditorView.update are not allowed while an update is in progress");
        let jt, bt = !1,
          qt = !1,
          Kt = this.state;
        for (let dt of tt) {
          if (dt.startState != Kt) throw new RangeError("Trying to update state with a transaction that doesn't start from the previous state.");
          Kt = dt.state
        }
        if (this.destroyed) return void(this.viewState.state = Kt);
        let Wt = this.hasFocus,
          Dt = 0,
          Qt = null;
        tt.some((tt => tt.annotation(sd))) ? (this.inputState.notifiedFocused = Wt, Dt = 1) : Wt != this.inputState.notifiedFocused && (this.inputState.notifiedFocused = Wt, Qt = md(Kt, Wt), Qt || (Dt = 1));
        let Ct = this.observer.delayedAndroidKey,
          Jt = null;
        if (Ct ? (this.observer.clearDelayedAndroidKey(), Jt = this.observer.readChange(), (Jt && !this.state.doc.eq(Kt.doc) || !this.state.selection.eq(Kt.selection)) && (Jt = null)) : this.observer.clear(), Kt.facet(dt.h.phrases) != this.state.facet(dt.h.phrases)) return this.setState(Kt);
        jt = Jb.create(this, Kt, tt), jt.flags |= Dt;
        let Vt = this.viewState.scrollTarget;
        try {
          this.updateState = 2;
          for (let jt of tt) {
            if (Vt && (Vt = Vt.map(jt.changes)), jt.scrollIntoView) {
              let {
                main: tt
              } = jt.state.selection, {
                x: bt,
                y: qt
              } = this.state.facet(Sq.cursorScrollMargin);
              Vt = new gj(tt.empty ? tt : dt.e.cursor(tt.head, tt.head > tt.anchor ? -1 : 1), "nearest", "nearest", qt, bt)
            }
            for (let tt of jt.effects) tt.is(Xj) && (Vt = tt.value.clip(this.state))
          }
          this.viewState.update(jt, Vt), this.bidiCache = cq.update(this.bidiCache, jt.changes), jt.empty || (this.updatePlugins(jt), this.inputState.update(jt)), bt = this.docView.update(jt), this.state.facet(Qb) != this.styleModules && this.mountStyles(), qt = this.updateAttrs(), this.showAnnouncements(tt), this.docView.updateSelection(bt, tt.some((tt => tt.isUserEvent("select.pointer"))))
        } finally {
          this.updateState = 0
        }
        if (jt.startState.facet(Iq) != jt.state.facet(Iq) && (this.viewState.mustMeasureContent = !0), (bt || qt || Vt || this.viewState.mustEnforceCursorAssoc || this.viewState.mustMeasureContent) && this.requestMeasure(), bt && this.docViewUpdate(), !jt.empty)
          for (let dt of this.state.facet(ej)) try {
            dt(jt)
          } catch (pt) {
            Fj(this.state, pt, "update listener")
          }(Qt || Jt) && Promise.resolve().then((() => {
            Qt && this.state == Qt.startState && this.dispatch(Qt), Jt && !Kd(this, Jt) && Ct.force && Kj(this.contentDOM, Ct.key, Ct.keyCode)
          }))
      }
      setState(tt) {
        if (0 != this.updateState) throw new Error("Calls to EditorView.setState are not allowed while an update is in progress");
        if (this.destroyed) return void(this.viewState.state = tt);
        this.updateState = 2;
        let jt = this.hasFocus;
        try {
          for (let tt of this.plugins) tt.destroy(this);
          this.viewState = new Wq(this, tt), this.plugins = tt.facet(kj).map((tt => new wj(tt))), this.pluginMap.clear();
          for (let tt of this.plugins) tt.update(this);
          this.docView.destroy(), this.docView = new Gb(this), this.inputState.ensureHandlers(this.plugins), this.mountStyles(), this.updateAttrs(), this.bidiCache = []
        } finally {
          this.updateState = 0
        }
        jt && this.focus(), this.requestMeasure()
      }
      updatePlugins(tt) {
        let jt = tt.startState.facet(kj),
          bt = tt.state.facet(kj);
        if (jt != bt) {
          let dt = [];
          for (let qt of bt) {
            let bt = jt.indexOf(qt);
            if (bt < 0) dt.push(new wj(qt));
            else {
              let jt = this.plugins[bt];
              jt.mustUpdate = tt, dt.push(jt)
            }
          }
          for (let jt of this.plugins) jt.mustUpdate != tt && jt.destroy(this);
          this.plugins = dt, this.pluginMap.clear()
        } else
          for (let dt of this.plugins) dt.mustUpdate = tt;
        for (let dt = 0; dt < this.plugins.length; dt++) this.plugins[dt].update(this);
        jt != bt && this.inputState.ensureHandlers(this.plugins)
      }
      docViewUpdate() {
        for (let jt of this.plugins) {
          let bt = jt.value;
          if (bt && bt.docViewUpdate) try {
            bt.docViewUpdate(this)
          } catch (tt) {
            Fj(this.state, tt, "doc view update listener")
          }
        }
      }
      measure() {
        let tt = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        if (this.destroyed) return;
        if (this.measureScheduled > -1 && this.win.cancelAnimationFrame(this.measureScheduled), this.observer.delayedAndroidKey) return this.measureScheduled = -1, void this.requestMeasure();
        this.measureScheduled = 0, tt && this.observer.forceFlush();
        let jt = null,
          bt = this.viewState.scrollParent,
          dt = this.viewState.getScrollOffset(),
          {
            scrollAnchorPos: qt,
            scrollAnchorHeight: Kt
          } = this.viewState;
        Math.abs(dt - this.viewState.scrollOffset) > 1 && (Kt = -1), this.viewState.scrollAnchorHeight = -1;
        try {
          for (let tt = 0;; tt++) {
            if (Kt < 0)
              if (Wj(bt || this.win)) qt = -1, Kt = this.viewState.heightMap.height;
              else {
                let tt = this.viewState.scrollAnchorAt(dt);
                qt = tt.from, Kt = tt.top
              } this.updateState = 1;
            let Dt = this.viewState.measure();
            if (!Dt && !this.measureRequests.length && null == this.viewState.scrollTarget) break;
            if (tt > 5) {
              console.warn(this.measureRequests.length ? "Measure loop restarted more than 5 times" : "Viewport failed to stabilize");
              break
            }
            let Qt = [];
            4 & Dt || ([this.measureRequests, Qt] = [Qt, this.measureRequests]);
            let Ct = Qt.map((tt => {
                try {
                  return tt.read(this)
                } catch (jt) {
                  return Fj(this.state, jt), Hq
                }
              })),
              Jt = Jb.create(this, this.state, []),
              Vt = !1;
            Jt.flags |= Dt, jt ? jt.flags |= Dt : jt = Jt, this.updateState = 2, Jt.empty || (this.updatePlugins(Jt), this.inputState.update(Jt), this.updateAttrs(), Vt = this.docView.update(Jt), Vt && this.docViewUpdate());
            for (let tt = 0; tt < Qt.length; tt++)
              if (Ct[tt] != Hq) try {
                let jt = Qt[tt];
                jt.write && jt.write(Ct[tt], this)
              } catch (Wt) {
                Fj(this.state, Wt)
              }
            if (Vt && this.docView.updateSelection(!0), !Jt.viewportChanged && 0 == this.measureRequests.length) {
              if (this.viewState.editorHeight) {
                if (this.viewState.scrollTarget) {
                  this.docView.scrollIntoView(this.viewState.scrollTarget), this.viewState.scrollTarget = null, Kt = -1;
                  continue
                } {
                  let tt = ((qt < 0 ? this.viewState.heightMap.height : this.viewState.lineBlockAt(qt).top) - Kt) / this.scaleY;
                  if ((tt > 1 || tt < -1) && (bt == this.scrollDOM || this.hasFocus || Math.max(this.inputState.lastWheelEvent, this.inputState.lastTouchTime) > Date.now() - 100)) {
                    dt += tt, bt ? bt.scrollTop += tt : this.win.scrollBy(0, tt), Kt = -1;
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
        if (jt && !jt.empty)
          for (let Dt of this.state.facet(ej)) Dt(jt)
      }
      get themeClasses() {
        return nq + " " + (this.state.facet(Tq) ? rq : oq) + " " + this.state.facet(Iq)
      }
      updateAttrs() {
        let tt = sq(this, Aj, {
            class: "cm-editor" + (this.hasFocus ? " cm-focused " : " ") + this.themeClasses
          }),
          jt = {
            spellcheck: "false",
            autocorrect: "off",
            autocapitalize: "off",
            writingsuggestions: "false",
            translate: "no",
            contenteditable: this.state.facet(yj) ? "true" : "false",
            class: "cm-content",
            style: `${Yt.tabSize}: ${this.state.tabSize}`,
            role: "textbox",
            "aria-multiline": "true"
          };
        this.state.readOnly && (jt["aria-readonly"] = "true"), sq(this, tb, jt);
        let bt = this.observer.ignore((() => {
          let bt = St(this.contentDOM, this.contentAttrs, jt),
            dt = St(this.dom, this.editorAttrs, tt);
          return bt || dt
        }));
        return this.editorAttrs = tt, this.contentAttrs = jt, bt
      }
      showAnnouncements(tt) {
        let jt = !0;
        for (let bt of tt)
          for (let tt of bt.effects)
            if (tt.is(Sq.announce)) {
              jt && (this.announceDOM.textContent = ""), jt = !1, this.announceDOM.appendChild(document.createElement("div")).textContent = tt.value
            }
      }
      mountStyles() {
        this.styleModules = this.state.facet(Qb);
        let tt = this.state.facet(Sq.cspNonce);
        qt.e.mount(this.root, this.styleModules.concat(zq).reverse(), tt ? {
          nonce: tt
        } : void 0)
      }
      readMeasured() {
        if (2 == this.updateState) throw new Error("Reading the editor layout isn't allowed during an update");
        0 == this.updateState && this.measureScheduled > -1 && this.measure(!1)
      }
      requestMeasure(tt) {
        if (this.measureScheduled < 0 && (this.measureScheduled = this.win.requestAnimationFrame((() => this.measure()))), tt) {
          if (this.measureRequests.indexOf(tt) > -1) return;
          if (null != tt.key)
            for (let jt = 0; jt < this.measureRequests.length; jt++)
              if (this.measureRequests[jt].key === tt.key) return void(this.measureRequests[jt] = tt);
          this.measureRequests.push(tt)
        }
      }
      plugin(tt) {
        let jt = this.pluginMap.get(tt);
        return (void 0 === jt || jt && jt.plugin != tt) && this.pluginMap.set(tt, jt = this.plugins.find((jt => jt.plugin == tt)) || null), jt && jt.update(this).value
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
      elementAtHeight(tt) {
        return this.readMeasured(), this.viewState.elementAtHeight(tt)
      }
      lineBlockAtHeight(tt) {
        return this.readMeasured(), this.viewState.lineBlockAtHeight(tt)
      }
      get viewportLineBlocks() {
        return this.viewState.viewportLines
      }
      lineBlockAt(tt) {
        return this.viewState.lineBlockAt(tt)
      }
      get contentHeight() {
        return this.viewState.contentHeight
      }
      moveByChar(tt, jt, bt) {
        return yb(this, tt, Xb(this, tt, jt, bt))
      }
      moveByGroup(tt, jt) {
        return yb(this, tt, Xb(this, tt, jt, (jt => function(tt, jt, bt) {
          let qt = tt.state.charCategorizer(jt),
            Kt = qt(bt);
          return tt => {
            let jt = qt(tt);
            return Kt == dt.d.Space && (Kt = jt), Kt == jt
          }
        }(this, tt.head, jt))))
      }
      visualLineSide(tt, jt) {
        let bt = this.bidiSpans(tt),
          qt = this.textDirectionAt(tt.from),
          Kt = bt[jt ? bt.length - 1 : 0];
        return dt.e.cursor(Kt.side(jt, qt) + tt.from, Kt.forward(!jt, qt) ? 1 : -1)
      }
      moveToLineBoundary(tt, jt) {
        return function(tt, jt, bt, qt) {
          let Kt = gb(tt, jt.head, jt.assoc || -1),
            Wt = qt && Kt.type == ct.Text && (tt.lineWrapping || Kt.widgetLineBreaks) ? tt.coordsAtPos(jt.assoc < 0 && jt.head > Kt.from ? jt.head - 1 : jt.head) : null;
          if (Wt) {
            let jt = tt.dom.getBoundingClientRect(),
              qt = tt.textDirectionAt(Kt.from),
              Dt = tt.posAtCoords({
                x: bt == (qt == Cj.LTR) ? jt.right - 1 : jt.left + 1,
                y: (Wt.top + Wt.bottom) / 2
              });
            if (null != Dt) return dt.e.cursor(Dt, bt ? -1 : 1)
          }
          return dt.e.cursor(bt ? Kt.to : Kt.from, bt ? -1 : 1)
        }(this, tt, jt, !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2])
      }
      moveVertically(tt, jt, bt) {
        return yb(this, tt, function(tt, jt, bt, qt) {
          let Kt = jt.head,
            Wt = bt ? 1 : -1;
          if (Kt == (bt ? tt.state.doc.length : 0)) return dt.e.cursor(Kt, jt.assoc);
          let Dt, Qt = jt.goalColumn,
            Ct = tt.contentDOM.getBoundingClientRect(),
            Jt = tt.coordsAtPos(Kt, jt.assoc || ((jt.empty ? bt : jt.head == jt.from) ? 1 : -1)),
            Vt = tt.documentTop;
          if (Jt) null == Qt && (Qt = Jt.left - Ct.left), Dt = Wt < 0 ? Jt.top : Jt.bottom;
          else {
            let jt = tt.viewState.lineBlockAt(Kt);
            null == Qt && (Qt = Math.min(Ct.right - Ct.left, tt.defaultCharacterWidth * (Kt - jt.from))), Dt = (Wt < 0 ? jt.top : jt.bottom) + Vt
          }
          let pt = Ct.left + Qt,
            It = tt.viewState.heightOracle.textHeight >> 1,
            Tt = null !== qt && void 0 !== qt ? qt : It;
          for (let nt = 0;; nt += It) {
            let jt = Dt + (Tt + nt) * Wt,
              qt = kb(tt, {
                x: pt,
                y: jt
              }, !1, Wt);
            if (bt ? jt > Ct.bottom : jt < Ct.top) return dt.e.cursor(qt.pos, qt.assoc);
            let Kt = tt.coordsAtPos(qt.pos, qt.assoc),
              Jt = Kt ? (Kt.top + Kt.bottom) / 2 : 0;
            if (!Kt || (bt ? Jt > Dt : Jt < Dt)) return dt.e.cursor(qt.pos, qt.assoc, void 0, Qt)
          }
        }(this, tt, jt, bt))
      }
      domAtPos(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return this.docView.domAtPos(tt, jt)
      }
      posAtDOM(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.docView.posFromDOM(tt, jt)
      }
      posAtCoords(tt) {
        let jt = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this.readMeasured();
        let bt = kb(this, tt, jt);
        return bt && bt.pos
      }
      posAndSideAtCoords(tt) {
        let jt = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        return this.readMeasured(), kb(this, tt, jt)
      }
      coordsAtPos(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.readMeasured();
        let bt = this.docView.coordsAt(tt, jt);
        if (!bt || bt.left == bt.right) return bt;
        let dt = this.state.doc.lineAt(tt),
          qt = this.bidiSpans(dt);
        return kt(bt, qt[Rj.find(qt, tt - dt.from, -1, jt)].dir == Cj.LTR == jt > 0)
      }
      coordsForChar(tt) {
        return this.readMeasured(), this.docView.coordsForChar(tt)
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
      textDirectionAt(tt) {
        return !this.state.facet(Zj) || tt < this.viewport.from || tt > this.viewport.to ? this.textDirection : (this.readMeasured(), this.docView.textDirectionAt(tt))
      }
      get lineWrapping() {
        return this.viewState.heightOracle.lineWrapping
      }
      bidiSpans(tt) {
        if (tt.length > Mq) return vj(tt.length);
        let jt, bt = this.textDirectionAt(tt.from);
        for (let qt of this.bidiCache)
          if (qt.from == tt.from && qt.dir == bt && (qt.fresh || zj(qt.isolates, jt = Wb(this, tt)))) return qt.order;
        jt || (jt = Wb(this, tt));
        let dt = Nj(tt.text, bt, jt);
        return this.bidiCache.push(new cq(tt.from, tt.to, bt, jt, !0, dt)), dt
      }
      get hasFocus() {
        var tt;
        return (this.dom.ownerDocument.hasFocus() || Yt.safari && (null === (tt = this.inputState) || void 0 === tt ? void 0 : tt.lastContextMenu) > Date.now() - 3e4) && this.root.activeElement == this.contentDOM
      }
      focus() {
        this.observer.ignore((() => {
          dj(this.contentDOM), this.docView.updateSelection()
        }))
      }
      setRoot(tt) {
        this._root != tt && (this._root = tt, this.observer.setWindow((9 == tt.nodeType ? tt : tt.ownerDocument).defaultView || window), this.mountStyles())
      }
      destroy() {
        this.root.activeElement == this.contentDOM && this.contentDOM.blur();
        for (let tt of this.plugins) tt.destroy(this);
        this.plugins = [], this.inputState.destroy(), this.docView.destroy(), this.dom.remove(), this.observer.destroy(), this.measureScheduled > -1 && this.win.cancelAnimationFrame(this.measureScheduled), this.destroyed = !0
      }
      static scrollIntoView(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        var bt, qt, Kt, Wt;
        return Xj.of(new gj("number" == typeof tt ? dt.e.cursor(tt) : tt, null !== (bt = jt.y) && void 0 !== bt ? bt : "nearest", null !== (qt = jt.x) && void 0 !== qt ? qt : "nearest", null !== (Kt = jt.yMargin) && void 0 !== Kt ? Kt : 5, null !== (Wt = jt.xMargin) && void 0 !== Wt ? Wt : 5))
      }
      scrollSnapshot() {
        let {
          scrollTop: tt,
          scrollLeft: jt
        } = this.scrollDOM, bt = this.viewState.scrollAnchorAt(tt);
        return Xj.of(new gj(dt.e.cursor(bt.from), "start", "start", bt.top - tt, jt, !0))
      }
      setTabFocusMode(tt) {
        null == tt ? this.inputState.tabFocusMode = this.inputState.tabFocusMode < 0 ? 0 : -1 : "boolean" == typeof tt ? this.inputState.tabFocusMode = tt ? 0 : -1 : 0 != this.inputState.tabFocusMode && (this.inputState.tabFocusMode = Date.now() + tt)
      }
      static domEventHandlers(tt) {
        return fj.define((() => ({})), {
          eventHandlers: tt
        })
      }
      static domEventObservers(tt) {
        return fj.define((() => ({})), {
          eventObservers: tt
        })
      }
      static theme(tt, jt) {
        let bt = qt.e.newName(),
          dt = [Iq.of(bt), Qb.of(Rq(`.${bt}`, tt))];
        return jt && jt.dark && dt.push(Tq.of(!0)), dt
      }
      static baseTheme(tt) {
        return dt.n.lowest(Qb.of(Rq("." + nq, tt, iq)))
      }
      static findFromDOM(tt) {
        var jt;
        let bt = tt.querySelector(".cm-content"),
          dt = bt && pb.get(bt) || pb.get(tt);
        return (null === (jt = null === dt || void 0 === dt ? void 0 : dt.root) || void 0 === jt ? void 0 : jt.view) || null
      }
    }
    Sq.styleModule = Qb, Sq.inputHandler = Uj, Sq.clipboardInputFilter = xj, Sq.clipboardOutputFilter = hj, Sq.scrollHandler = uj, Sq.focusChangeEffect = Gj, Sq.perLineTextDirection = Zj, Sq.exceptionSink = mj, Sq.updateListener = ej, Sq.editable = yj, Sq.mouseSelectionStyle = sj, Sq.dragMovesSelection = cj, Sq.clickAddsSelectionRange = Hj, Sq.Yd = jb, Sq.blockWrappers = bb, Sq.outerDecorations = db, Sq.atomicRanges = qb, Sq.bidiIsolatedRanges = Kb, Sq.cursorScrollMargin = dt.j.define({
      combine: tt => {
        let jt = 5,
          bt = 5;
        for (let dt of tt) "number" == typeof dt ? jt = bt = dt : ({
          x: jt,
          y: bt
        } = dt);
        return {
          x: jt,
          y: bt
        }
      }
    }), Sq.scrollMargins = Db, Sq.darkTheme = Tq, Sq.cspNonce = dt.j.define({
      combine: tt => tt.length ? tt[0] : ""
    }), Sq.contentAttributes = tb, Sq.editorAttributes = Aj, Sq.lineWrapping = Sq.contentAttributes.of({
      class: "cm-lineWrapping"
    }), Sq.announce = dt.B.define();
    const Mq = 4096,
      Hq = {};
    class cq {
      constructor(tt, jt, bt, dt, qt, Kt) {
        this.from = tt, this.to = jt, this.dir = bt, this.isolates = dt, this.fresh = qt, this.order = Kt
      }
      static update(tt, jt) {
        if (jt.empty && !tt.some((tt => tt.fresh))) return tt;
        let bt = [],
          dt = tt.length ? tt[tt.length - 1].dir : Cj.LTR;
        for (let qt = Math.max(0, tt.length - 10); qt < tt.length; qt++) {
          let Kt = tt[qt];
          Kt.dir != dt || jt.touchesRange(Kt.from, Kt.to) || bt.push(new cq(jt.mapPos(Kt.from, 1), jt.mapPos(Kt.to, -1), Kt.dir, Kt.isolates, !1, Kt.order))
        }
        return bt
      }
    }

    function sq(tt, jt, bt) {
      for (let dt = tt.state.facet(jt), qt = dt.length - 1; qt >= 0; qt--) {
        let jt = dt[qt],
          Kt = "function" == typeof jt ? jt(tt) : jt;
        Kt && Nt(Kt, bt)
      }
      return bt
    }
    const mq = Yt.mac ? "mac" : Yt.windows ? "win" : Yt.linux ? "linux" : "key";

    function eq(tt, jt, bt) {
      return jt.altKey && (tt = "Alt-" + tt), jt.ctrlKey && (tt = "Ctrl-" + tt), jt.metaKey && (tt = "Meta-" + tt), !1 !== bt && jt.shiftKey && (tt = "Shift-" + tt), tt
    }
    const Uq = dt.n.default(Sq.domEventHandlers({
        keydown: (tt, jt) => Xq(hq(jt.state), tt, jt, "editor")
      })),
      Gq = dt.j.define({
        enables: Uq
      }),
      xq = new WeakMap;

    function hq(tt) {
      let jt = tt.facet(Gq),
        bt = xq.get(jt);
      return bt || xq.set(jt, bt = function(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : mq,
          bt = Object.create(null),
          dt = Object.create(null),
          qt = (tt, jt) => {
            let bt = dt[tt];
            if (null == bt) dt[tt] = jt;
            else if (bt != jt) throw new Error("Key binding " + tt + " is used both as a regular binding and as a multi-stroke prefix")
          },
          Kt = (tt, dt, Kt, Wt, Dt) => {
            var Qt, Ct;
            let Jt = bt[tt] || (bt[tt] = Object.create(null)),
              Vt = dt.split(/ (?!$)/).map((tt => function(tt, jt) {
                const bt = tt.split(/-(?!$)/);
                let dt, qt, Kt, Wt, Dt = bt[bt.length - 1];
                "Space" == Dt && (Dt = " ");
                for (let Qt = 0; Qt < bt.length - 1; ++Qt) {
                  const tt = bt[Qt];
                  if (/^(cmd|meta|m)$/i.test(tt)) Wt = !0;
                  else if (/^a(lt)?$/i.test(tt)) dt = !0;
                  else if (/^(c|ctrl|control)$/i.test(tt)) qt = !0;
                  else if (/^s(hift)?$/i.test(tt)) Kt = !0;
                  else {
                    if (!/^mod$/i.test(tt)) throw new Error("Unrecognized modifier name: " + tt);
                    "mac" == jt ? Wt = !0 : qt = !0
                  }
                }
                return dt && (Dt = "Alt-" + Dt), qt && (Dt = "Ctrl-" + Dt), Wt && (Dt = "Meta-" + Dt), Kt && (Dt = "Shift-" + Dt), Dt
              }(tt, jt)));
            for (let jt = 1; jt < Vt.length; jt++) {
              let bt = Vt.slice(0, jt).join(" ");
              qt(bt, !0), Jt[bt] || (Jt[bt] = {
                preventDefault: !0,
                stopPropagation: !1,
                run: [jt => {
                  let dt = Pq = {
                    view: jt,
                    prefix: bt,
                    scope: tt
                  };
                  return setTimeout((() => {
                    Pq == dt && (Pq = null)
                  }), uq), !0
                }]
              })
            }
            let pt = Vt.join(" ");
            qt(pt, !1);
            let It = Jt[pt] || (Jt[pt] = {
              preventDefault: !1,
              stopPropagation: !1,
              run: (null === (Ct = null === (Qt = Jt._any) || void 0 === Qt ? void 0 : Qt.run) || void 0 === Ct ? void 0 : Ct.slice()) || []
            });
            Kt && It.run.push(Kt), Wt && (It.preventDefault = !0), Dt && (It.stopPropagation = !0)
          };
        for (let Wt of tt) {
          let tt = Wt.scope ? Wt.scope.split(" ") : ["editor"];
          if (Wt.any)
            for (let jt of tt) {
              let tt = bt[jt] || (bt[jt] = Object.create(null));
              tt._any || (tt._any = {
                preventDefault: !1,
                stopPropagation: !1,
                run: []
              });
              let {
                any: dt
              } = Wt;
              for (let jt in tt) tt[jt].run.push((tt => dt(tt, gq)))
            }
          let dt = Wt[jt] || Wt.key;
          if (dt)
            for (let jt of tt) Kt(jt, dt, Wt.run, Wt.preventDefault, Wt.stopPropagation), Wt.shift && Kt(jt, "Shift-" + dt, Wt.shift, Wt.preventDefault, Wt.stopPropagation)
        }
        return bt
      }(jt.reduce(((tt, jt) => tt.concat(jt)), []))), bt
    }

    function Zq(tt, jt, bt) {
      return Xq(hq(tt.state), jt, tt, bt)
    }
    let Pq = null;
    const uq = 4e3;
    let gq = null;

    function Xq(tt, jt, bt, qt) {
      gq = jt;
      let Ct = function(tt) {
          var jt = !(Dt && tt.metaKey && tt.shiftKey && !tt.ctrlKey && !tt.altKey || Qt && tt.shiftKey && tt.key && 1 == tt.key.length || "Unidentified" == tt.key) && tt.key || (tt.shiftKey ? Wt : Kt)[tt.keyCode] || tt.key || "Unidentified";
          return "Esc" == jt && (jt = "Escape"), "Del" == jt && (jt = "Delete"), "Left" == jt && (jt = "ArrowLeft"), "Up" == jt && (jt = "ArrowUp"), "Right" == jt && (jt = "ArrowRight"), "Down" == jt && (jt = "ArrowDown"), jt
        }(jt),
        Jt = (0, dt.J)(Ct, 0),
        Vt = (0, dt.N)(Jt) == Ct.length && " " != Ct,
        pt = "",
        It = !1,
        Tt = !1,
        nt = !1;
      Pq && Pq.view == bt && Pq.scope == qt && (pt = Pq.prefix + " ", Td.indexOf(jt.keyCode) < 0 && (Tt = !0, Pq = null));
      let ot, rt, it = new Set,
        Rt = tt => {
          if (tt) {
            for (let jt of tt.run)
              if (!it.has(jt) && (it.add(jt), jt(bt))) return tt.stopPropagation && (nt = !0), !0;
            tt.preventDefault && (tt.stopPropagation && (nt = !0), Tt = !0)
          }
          return !1
        },
        zt = tt[qt];
      return zt && (Rt(zt[pt + eq(Ct, jt, !Vt)]) ? It = !0 : !Vt || !(jt.altKey || jt.metaKey || jt.ctrlKey) || Yt.windows && jt.ctrlKey && jt.altKey || Yt.mac && jt.altKey && !jt.ctrlKey && !jt.metaKey || !(ot = Kt[jt.keyCode]) || ot == Ct ? Vt && jt.shiftKey && Rt(zt[pt + eq(Ct, jt, !0)]) && (It = !0) : (Rt(zt[pt + eq(ot, jt, !0)]) || jt.shiftKey && (rt = Wt[jt.keyCode]) != Ct && rt != ot && Rt(zt[pt + eq(rt, jt, !1)])) && (It = !0), !It && Rt(zt._any) && (It = !0)), Tt && (It = !0), It && nt && jt.stopPropagation(), gq = null, It
    }
    class Eq {
      constructor(tt, jt, bt, dt, qt) {
        this.className = tt, this.left = jt, this.top = bt, this.width = dt, this.height = qt
      }
      draw() {
        let tt = document.createElement("div");
        return tt.className = this.className, this.adjust(tt), tt
      }
      update(tt, jt) {
        return jt.className == this.className && (this.adjust(tt), !0)
      }
      adjust(tt) {
        tt.style.left = this.left + "px", tt.style.top = this.top + "px", null != this.width && (tt.style.width = this.width + "px"), tt.style.height = this.height + "px"
      }
      eq(tt) {
        return this.left == tt.left && this.top == tt.top && this.width == tt.width && this.height == tt.height && this.className == tt.className
      }
      static forRange(tt, jt, bt) {
        if (bt.empty) {
          let dt = tt.coordsAtPos(bt.head, bt.assoc || 1);
          if (!dt) return [];
          let qt = Fq(tt);
          return [new Eq(jt, dt.left - qt.left, dt.top - qt.top, null, dt.bottom - dt.top)]
        }
        return function(tt, jt, bt) {
          if (bt.to <= tt.viewport.from || bt.from >= tt.viewport.to) return [];
          let dt = Math.max(bt.from, tt.viewport.from),
            qt = Math.min(bt.to, tt.viewport.to),
            Kt = tt.textDirection == Cj.LTR,
            Wt = tt.contentDOM,
            Dt = Wt.getBoundingClientRect(),
            Qt = Fq(tt),
            Ct = Wt.querySelector(".cm-line"),
            Jt = Ct && window.getComputedStyle(Ct),
            Vt = Dt.left + (Jt ? parseInt(Jt.paddingLeft) + Math.min(0, parseInt(Jt.textIndent)) : 0),
            pt = Dt.right - (Jt ? parseInt(Jt.paddingRight) : 0),
            It = gb(tt, dt, 1),
            Tt = gb(tt, qt, -1),
            nt = It.type == ct.Text ? It : null,
            ot = Tt.type == ct.Text ? Tt : null;
          nt && (tt.lineWrapping || It.widgetLineBreaks) && (nt = yq(tt, dt, 1, nt));
          ot && (tt.lineWrapping || Tt.widgetLineBreaks) && (ot = yq(tt, qt, -1, ot));
          if (nt && ot && nt.from == ot.from && nt.to == ot.to) return it(Rt(bt.from, bt.to, nt));
          {
            let jt = nt ? Rt(bt.from, null, nt) : zt(It, !1),
              dt = ot ? Rt(null, bt.to, ot) : zt(Tt, !0),
              qt = [];
            return (nt || It).to < (ot || Tt).from - (nt && ot ? 1 : 0) || It.widgetLineBreaks > 1 && jt.bottom + tt.defaultLineHeight / 2 < dt.top ? qt.push(rt(Vt, jt.bottom, pt, dt.top)) : jt.bottom < dt.top && tt.elementAtHeight((jt.bottom + dt.top) / 2).type == ct.Text && (jt.bottom = dt.top = (jt.bottom + dt.top) / 2), it(jt).concat(qt).concat(it(dt))
          }

          function rt(tt, bt, dt, qt) {
            return new Eq(jt, tt - Qt.left, bt - Qt.top, Math.max(0, dt - tt), qt - bt)
          }

          function it(tt) {
            let {
              top: jt,
              bottom: bt,
              horizontal: dt
            } = tt, qt = [];
            for (let Kt = 0; Kt < dt.length; Kt += 2) qt.push(rt(dt[Kt], jt, dt[Kt + 1], bt));
            return qt
          }

          function Rt(jt, bt, dt) {
            let qt = 1e9,
              Wt = -1e9,
              Dt = [];

            function Qt(jt, bt, Qt, Ct, Jt) {
              let It = tt.coordsAtPos(jt, jt == dt.to ? -2 : 2),
                Tt = tt.coordsAtPos(Qt, Qt == dt.from ? 2 : -2);
              It && Tt && (qt = Math.min(It.top, Tt.top, qt), Wt = Math.max(It.bottom, Tt.bottom, Wt), Jt == Cj.LTR ? Dt.push(Kt && bt ? Vt : It.left, Kt && Ct ? pt : Tt.right) : Dt.push(!Kt && Ct ? Vt : Tt.left, !Kt && bt ? pt : It.right))
            }
            let Ct = null !== jt && void 0 !== jt ? jt : dt.from,
              Jt = null !== bt && void 0 !== bt ? bt : dt.to;
            for (let Kt of tt.Ijt)
              if (Kt.to > Ct && Kt.from < Jt)
                for (let dt = Math.max(Kt.from, Ct), qt = Math.min(Kt.to, Jt);;) {
                  let Kt = tt.state.doc.lineAt(dt);
                  for (let Wt of tt.bidiSpans(Kt)) {
                    let tt = Wt.from + Kt.from,
                      Dt = Wt.to + Kt.from;
                    if (tt >= qt) break;
                    Dt > dt && Qt(Math.max(tt, dt), null == jt && tt <= Ct, Math.min(Dt, qt), null == bt && Dt >= Jt, Wt.dir)
                  }
                  if (dt = Kt.to + 1, dt >= qt) break
                }
            return 0 == Dt.length && Qt(Ct, null == jt, Jt, null == bt, tt.textDirection), {
              top: qt,
              bottom: Wt,
              horizontal: Dt
            }
          }

          function zt(tt, jt) {
            let bt = Dt.top + (jt ? tt.top : tt.bottom);
            return {
              top: bt,
              bottom: bt,
              horizontal: []
            }
          }
        }(tt, jt, bt)
      }
    }

    function Fq(tt) {
      let jt = tt.scrollDOM.getBoundingClientRect();
      return {
        left: (tt.textDirection == Cj.LTR ? jt.left : jt.right - tt.scrollDOM.clientWidth * tt.scaleX) - tt.scrollDOM.scrollLeft * tt.scaleX,
        top: jt.top - tt.scrollDOM.scrollTop * tt.scaleY
      }
    }

    function yq(tt, jt, bt, dt) {
      let qt = tt.coordsAtPos(jt, 2 * bt);
      if (!qt) return dt;
      let Kt = tt.dom.getBoundingClientRect(),
        Wt = (qt.top + qt.bottom) / 2,
        Dt = tt.posAtCoords({
          x: Kt.left + 1,
          y: Wt
        }),
        Qt = tt.posAtCoords({
          x: Kt.right - 1,
          y: Wt
        });
      return null == Dt || null == Qt ? dt : {
        from: Math.max(dt.from, Math.min(Dt, Qt)),
        to: Math.min(dt.to, Math.max(Dt, Qt))
      }
    }
    class Lq {
      constructor(tt, jt) {
        this.view = tt, this.layer = jt, this.drawn = [], this.scaleX = 1, this.scaleY = 1, this.measureReq = {
          read: this.measure.bind(this),
          write: this.draw.bind(this)
        }, this.dom = tt.scrollDOM.appendChild(document.createElement("div")), this.dom.classList.add("cm-layer"), jt.above && this.dom.classList.add("cm-layer-above"), jt.class && this.dom.classList.add(jt.class), this.scale(), this.dom.setAttribute("aria-hidden", "true"), this.setOrder(tt.state), tt.requestMeasure(this.measureReq), jt.mount && jt.mount(this.dom, tt)
      }
      update(tt) {
        tt.startState.facet(kq) != tt.state.facet(kq) && this.setOrder(tt.state), (this.layer.update(tt, this.dom) || tt.geometryChanged) && (this.scale(), tt.view.requestMeasure(this.measureReq))
      }
      docViewUpdate(tt) {
        !1 !== this.layer.updateOnDocViewUpdate && tt.requestMeasure(this.measureReq)
      }
      setOrder(tt) {
        let jt = 0,
          bt = tt.facet(kq);
        for (; jt < bt.length && bt[jt] != this.layer;) jt++;
        this.dom.style.zIndex = String((this.layer.above ? 150 : -1) - jt)
      }
      measure() {
        return this.layer.markers(this.view)
      }
      scale() {
        let {
          scaleX: tt,
          scaleY: jt
        } = this.view;
        tt == this.scaleX && jt == this.scaleY || (this.scaleX = tt, this.scaleY = jt, this.dom.style.transform = `scale(${1/tt}, ${1/jt})`)
      }
      draw(tt) {
        if (tt.length != this.drawn.length || tt.some(((tt, jt) => {
            return bt = tt, dt = this.drawn[jt], !(bt.constructor == dt.constructor && bt.eq(dt));
            var bt, dt
          }))) {
          let jt = this.dom.firstChild,
            bt = 0;
          for (let dt of tt) dt.update && jt && dt.constructor && this.drawn[bt].constructor && dt.update(jt, this.drawn[bt]) ? (jt = jt.nextSibling, bt++) : this.dom.insertBefore(dt.draw(), jt);
          for (; jt;) {
            let tt = jt.nextSibling;
            jt.remove(), jt = tt
          }
          this.drawn = tt, Yt.webkit && (this.dom.style.display = this.dom.firstChild ? "" : "none")
        }
      }
      destroy() {
        this.layer.destroy && this.layer.destroy(this.dom, this.view), this.dom.remove()
      }
    }
    const kq = dt.j.define();

    function fq(tt) {
      return [fj.define((jt => new Lq(jt, tt))), kq.of(tt)]
    }
    const wq = dt.j.define({
      combine: tt => (0, dt.P)(tt, {
        cursorBlinkRate: 1200,
        drawRangeCursor: !0,
        iosSelectionHandles: !0
      }, {
        cursorBlinkRate: (tt, jt) => Math.min(tt, jt),
        drawRangeCursor: (tt, jt) => tt || jt
      })
    });

    function Aq() {
      let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [wq.of(tt), jK, dK, qK, Pj.of(!0)]
    }

    function tK(tt) {
      return tt.startState.facet(wq) != tt.state.facet(wq)
    }
    const jK = fq({
      above: !0,
      markers(tt) {
        let {
          state: jt
        } = tt, bt = jt.facet(wq), qt = [];
        for (let Kt of jt.selection.Dn) {
          let Wt = Kt == jt.selection.main;
          if (Kt.empty || bt.drawRangeCursor && !(Wt && Yt.ios && bt.iosSelectionHandles)) {
            let jt = Wt ? "cm-cursor cm-cursor-primary" : "cm-cursor cm-cursor-secondary",
              bt = Kt.empty ? Kt : dt.e.cursor(Kt.head, Kt.assoc);
            for (let dt of Eq.forRange(tt, jt, bt)) qt.push(dt)
          }
        }
        return qt
      },
      update(tt, jt) {
        tt.transactions.some((tt => tt.selection)) && (jt.style.animationName = "cm-blink" == jt.style.animationName ? "cm-blink2" : "cm-blink");
        let bt = tK(tt);
        return bt && bK(tt.state, jt), tt.docChanged || tt.selectionSet || bt
      },
      mount(tt, jt) {
        bK(jt.state, tt)
      },
      class: "cm-cursorLayer"
    });

    function bK(tt, jt) {
      jt.style.animationDuration = tt.facet(wq).cursorBlinkRate + "ms"
    }
    const dK = fq({
        above: !1,
        markers(tt) {
          let jt = [],
            {
              main: bt,
              Dn: qt
            } = tt.state.selection;
          for (let dt of qt)
            if (!dt.empty)
              for (let bt of Eq.forRange(tt, "cm-selectionBackground", dt)) jt.push(bt);
          if (Yt.ios && !bt.empty && tt.state.facet(wq).iosSelectionHandles) {
            for (let qt of Eq.forRange(tt, "cm-selectionHandle cm-selectionHandle-start", dt.e.cursor(bt.from, 1))) jt.push(qt);
            for (let qt of Eq.forRange(tt, "cm-selectionHandle cm-selectionHandle-end", dt.e.cursor(bt.to, 1))) jt.push(qt)
          }
          return jt
        },
        update: (tt, jt) => tt.docChanged || tt.selectionSet || tt.viewportChanged || tK(tt),
        class: "cm-selectionLayer"
      }),
      qK = dt.n.highest(Sq.theme({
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
      KK = dt.B.define({
        map: (tt, jt) => null == tt ? null : jt.mapPos(tt)
      }),
      WK = dt.F.define({
        create: () => null,
        update: (tt, jt) => (null != tt && (tt = jt.changes.mapPos(tt)), jt.effects.reduce(((tt, jt) => jt.is(KK) ? jt.value : tt), tt))
      }),
      DK = fj.fromClass(class {
        constructor(tt) {
          this.view = tt, this.cursor = null, this.measureReq = {
            read: this.readPos.bind(this),
            write: this.drawCursor.bind(this)
          }
        }
        update(tt) {
          var jt;
          let bt = tt.state.field(WK);
          null == bt ? null != this.cursor && (null === (jt = this.cursor) || void 0 === jt || jt.remove(), this.cursor = null) : (this.cursor || (this.cursor = this.view.scrollDOM.appendChild(document.createElement("div")), this.cursor.className = "cm-dropCursor"), (tt.startState.field(WK) != bt || tt.docChanged || tt.geometryChanged) && this.view.requestMeasure(this.measureReq))
        }
        readPos() {
          let {
            view: tt
          } = this, jt = tt.state.field(WK), bt = null != jt && tt.coordsAtPos(jt);
          if (!bt) return null;
          let dt = tt.scrollDOM.getBoundingClientRect();
          return {
            left: bt.left - dt.left + tt.scrollDOM.scrollLeft * tt.scaleX,
            top: bt.top - dt.top + tt.scrollDOM.scrollTop * tt.scaleY,
            height: bt.bottom - bt.top
          }
        }
        drawCursor(tt) {
          if (this.cursor) {
            let {
              scaleX: jt,
              scaleY: bt
            } = this.view;
            tt ? (this.cursor.style.left = tt.left / jt + "px", this.cursor.style.top = tt.top / bt + "px", this.cursor.style.height = tt.height / bt + "px") : this.cursor.style.left = "-100000px"
          }
        }
        destroy() {
          this.cursor && this.cursor.remove()
        }
        setDropPos(tt) {
          this.view.state.field(WK) != tt && this.view.dispatch({
            effects: KK.of(tt)
          })
        }
      }, {
        eventObservers: {
          dragover(tt) {
            this.setDropPos(this.view.posAtCoords({
              x: tt.clientX,
              y: tt.clientY
            }))
          },
          dragleave(tt) {
            tt.target != this.view.contentDOM && this.view.contentDOM.contains(tt.relatedTarget) || this.setDropPos(null)
          },
          dragend() {
            this.setDropPos(null)
          },
          drop() {
            this.setDropPos(null)
          }
        }
      });

    function aK() {
      return [WK, DK]
    }

    function QK(tt, jt, bt, dt, qt) {
      jt.lastIndex = 0;
      for (let Kt, Wt = tt.iterRange(bt, dt), Dt = bt; !Wt.next().done; Dt += Wt.value.length)
        if (!Wt.lineBreak)
          for (; Kt = jt.exec(Wt.value);) qt(Dt + Kt.index, Kt)
    }
    class CK {
      constructor(tt) {
        const {
          regexp: jt,
          decoration: bt,
          decorate: dt,
          boundary: qt,
          maxLength: Kt = 1e3
        } = tt;
        if (!jt.global) throw new RangeError("The regular expression given to MatchDecorator should have its 'g' flag set");
        if (this.regexp = jt, dt) this.addMatch = (tt, jt, bt, qt) => dt(qt, bt, bt + tt[0].length, tt, jt);
        else if ("function" == typeof bt) this.addMatch = (tt, jt, dt, qt) => {
          let Kt = bt(tt, jt, dt);
          Kt && qt(dt, dt + tt[0].length, Kt)
        };
        else {
          if (!bt) throw new RangeError("Either 'decorate' or 'decoration' should be provided to MatchDecorator");
          this.addMatch = (tt, jt, dt, qt) => qt(dt, dt + tt[0].length, bt)
        }
        this.boundary = qt, this.maxLength = Kt
      }
      createDeco(tt) {
        let jt = new dt.q,
          bt = jt.add.bind(jt);
        for (let {
            from: dt,
            to: qt
          }
          of
          function(tt, jt) {
            let bt = tt.Ijt;
            if (1 == bt.length && bt[0].from == tt.viewport.from && bt[0].to == tt.viewport.to) return bt;
            let dt = [];
            for (let {
                from: qt,
                to: Kt
              }
              of bt) qt = Math.max(tt.state.doc.lineAt(qt).from, qt - jt), Kt = Math.min(tt.state.doc.lineAt(Kt).to, Kt + jt), dt.length && dt[dt.length - 1].to >= qt ? dt[dt.length - 1].to = Kt : dt.push({
              from: qt,
              to: Kt
            });
            return dt
          }(tt, this.maxLength)) QK(tt.state.doc, this.regexp, dt, qt, ((jt, dt) => this.addMatch(dt, tt, jt, bt)));
        return jt.finish()
      }
      updateDeco(tt, jt) {
        let bt = 1e9,
          dt = -1;
        return tt.docChanged && tt.changes.iterChanges(((jt, qt, Kt, Wt) => {
          Wt >= tt.view.viewport.from && Kt <= tt.view.viewport.to && (bt = Math.min(Kt, bt), dt = Math.max(Wt, dt))
        })), tt.viewportMoved || dt - bt > 1e3 ? this.createDeco(tt.view) : dt > -1 ? this.updateRange(tt.view, jt.map(tt.changes), bt, dt) : jt
      }
      updateRange(tt, jt, bt, dt) {
        for (let qt of tt.Ijt) {
          let Kt = Math.max(qt.from, bt),
            Wt = Math.min(qt.to, dt);
          if (Wt >= Kt) {
            let bt = tt.state.doc.lineAt(Kt),
              dt = bt.to < Wt ? tt.state.doc.lineAt(Wt) : bt,
              Dt = Math.max(qt.from, bt.from),
              Qt = Math.min(qt.to, dt.to);
            if (this.boundary) {
              for (; Kt > bt.from; Kt--)
                if (this.boundary.test(bt.text[Kt - 1 - bt.from])) {
                  Dt = Kt;
                  break
                } for (; Wt < dt.to; Wt++)
                if (this.boundary.test(dt.text[Wt - dt.from])) {
                  Qt = Wt;
                  break
                }
            }
            let Ct, Jt = [],
              Vt = (tt, jt, bt) => Jt.push(bt.range(tt, jt));
            if (bt == dt)
              for (this.regexp.lastIndex = Dt - bt.from;
                (Ct = this.regexp.exec(bt.text)) && Ct.index < Qt - bt.from;) this.addMatch(Ct, tt, Ct.index + bt.from, Vt);
            else QK(tt.state.doc, this.regexp, Dt, Qt, ((jt, bt) => this.addMatch(bt, tt, jt, Vt)));
            jt = jt.update({
              filterFrom: Dt,
              filterTo: Qt,
              filter: (tt, jt) => tt < Dt || jt > Qt,
              add: Jt
            })
          }
        }
        return jt
      }
    }
    const JK = null != /x/.unicode ? "gu" : "g",
      VK = new RegExp("[\0-\b\n-\x1f\x7f-\x9f\xad\u061c\u200b\u200e\u200f\u2028\u2029\u202d\u202e\u2066\u2067\u2069\ufeff\ufff9-\ufffc]", JK),
      pK = {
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
    let IK = null;
    const TK = dt.j.define({
      combine(tt) {
        let jt = (0, dt.P)(tt, {
          render: null,
          specialChars: VK,
          addSpecialChars: null
        });
        return (jt.replaceTabs = ! function() {
          var tt;
          if (null == IK && "undefined" != typeof document && document.body) {
            let jt = document.body.style;
            IK = null != (null !== (tt = jt.tabSize) && void 0 !== tt ? tt : jt.MozTabSize)
          }
          return IK || !1
        }()) && (jt.specialChars = new RegExp("\t|" + jt.specialChars.source, JK)), jt.addSpecialChars && (jt.specialChars = new RegExp(jt.specialChars.source + "|" + jt.addSpecialChars.source, JK)), jt
      }
    });

    function nK() {
      let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [TK.of(tt), oK || (oK = fj.fromClass(class {
        constructor(tt) {
          this.view = tt, this.Yd = st.none, this.decorationCache = Object.create(null), this.decorator = this.makeDecorator(tt.state.facet(TK)), this.Yd = this.decorator.createDeco(tt)
        }
        makeDecorator(tt) {
          return new CK({
            regexp: tt.specialChars,
            decoration: (jt, bt, qt) => {
              let {
                doc: Kt
              } = bt.state, Wt = (0, dt.J)(jt[0], 0);
              if (9 == Wt) {
                let tt = Kt.lineAt(qt),
                  jt = bt.state.tabSize,
                  Wt = (0, dt.R)(tt.text, jt, qt - tt.from);
                return st.replace({
                  widget: new iK((jt - Wt % jt) * this.view.defaultCharacterWidth / this.view.scaleX)
                })
              }
              return this.decorationCache[Wt] || (this.decorationCache[Wt] = st.replace({
                widget: new rK(tt, Wt)
              }))
            },
            boundary: tt.replaceTabs ? void 0 : /[^]/
          })
        }
        update(tt) {
          let jt = tt.state.facet(TK);
          tt.startState.facet(TK) != jt ? (this.decorator = this.makeDecorator(jt), this.Yd = this.decorator.createDeco(tt.view)) : this.Yd = this.decorator.updateDeco(tt, this.Yd)
        }
      }, {
        Yd: tt => tt.Yd
      }))]
    }
    let oK = null;
    class rK extends Ht {
      constructor(tt, jt) {
        super(), this.options = tt, this.code = jt
      }
      eq(tt) {
        return tt.code == this.code
      }
      toDOM(tt) {
        let jt = function(tt) {
            return tt >= 32 ? "\u2022" : 10 == tt ? "\u2424" : String.fromCharCode(9216 + tt)
          }(this.code),
          bt = tt.state.phrase("Control character") + " " + (pK[this.code] || "0x" + this.code.toString(16)),
          dt = this.options.render && this.options.render(this.code, bt, jt);
        if (dt) return dt;
        let qt = document.createElement("span");
        return qt.textContent = jt, qt.title = bt, qt.setAttribute("aria-label", bt), qt.className = "cm-specialChar", qt
      }
      ignoreEvent() {
        return !1
      }
    }
    class iK extends Ht {
      constructor(tt) {
        super(), this.width = tt
      }
      eq(tt) {
        return tt.width == this.width
      }
      toDOM() {
        let tt = document.createElement("span");
        return tt.textContent = "\t", tt.className = "cm-tab", tt.style.width = this.width + "px", tt
      }
      ignoreEvent() {
        return !1
      }
    }

    function RK() {
      return lK
    }
    const zK = st.line({
        class: "cm-activeLine"
      }),
      lK = fj.fromClass(class {
        constructor(tt) {
          this.Yd = this.getDeco(tt)
        }
        update(tt) {
          (tt.docChanged || tt.selectionSet) && (this.Yd = this.getDeco(tt.view))
        }
        getDeco(tt) {
          let jt = -1,
            bt = [];
          for (let dt of tt.state.selection.Dn) {
            let qt = tt.lineBlockAt(dt.head);
            qt.from > jt && (bt.push(zK.range(qt.from)), jt = qt.from)
          }
          return st.set(bt)
        }
      }, {
        Yd: tt => tt.Yd
      });
    class BK extends Ht {
      constructor(tt) {
        super(), this.content = tt
      }
      toDOM(tt) {
        let jt = document.createElement("span");
        return jt.className = "cm-placeholder", jt.style.pointerEvents = "none", jt.appendChild("string" == typeof this.content ? document.createTextNode(this.content) : "function" == typeof this.content ? this.content(tt) : this.content.cloneNode(!0)), jt.setAttribute("aria-hidden", "true"), jt
      }
      coordsAt(tt) {
        let jt = tt.firstChild ? gt(tt.firstChild) : [];
        if (!jt.length) return null;
        let bt = window.getComputedStyle(tt.parentNode),
          dt = kt(jt[0], "rtl" != bt.direction),
          qt = parseInt(bt.lineHeight);
        return dt.bottom - dt.top > 1.5 * qt ? {
          left: dt.left,
          right: dt.right,
          top: dt.top,
          bottom: dt.top + qt
        } : dt
      }
      ignoreEvent() {
        return !1
      }
    }

    function YK(tt) {
      let jt = fj.fromClass(class {
        constructor(jt) {
          this.view = jt, this.placeholder = tt ? st.set([st.widget({
            widget: new BK(tt),
            side: 1
          }).range(0)]) : st.none
        }
        get Yd() {
          return this.view.state.doc.length ? st.none : this.placeholder
        }
      }, {
        Yd: tt => tt.Yd
      });
      return "string" == typeof tt ? [jt, Sq.contentAttributes.of({
        "aria-placeholder": tt
      })] : jt
    }
    const NK = 2e3;

    function vK(tt, jt) {
      let bt = tt.posAtCoords({
          x: jt.clientX,
          y: jt.clientY
        }, !1),
        qt = tt.state.doc.lineAt(bt),
        Kt = bt - qt.from,
        Wt = Kt > NK ? -1 : Kt == qt.length ? function(tt, jt) {
          let bt = tt.coordsAtPos(tt.viewport.from);
          return bt ? Math.round(Math.abs((bt.left - jt) / tt.defaultCharacterWidth)) : -1
        }(tt, jt.clientX) : (0, dt.R)(qt.text, tt.state.tabSize, bt - qt.from);
      return {
        line: qt.number,
        col: Wt,
        off: Kt
      }
    }

    function OK(tt, jt) {
      let bt = vK(tt, jt),
        qt = tt.state.selection;
      return bt ? {
        update(tt) {
          if (tt.docChanged) {
            let jt = tt.changes.mapPos(tt.startState.doc.line(bt.line).from),
              dt = tt.state.doc.lineAt(jt);
            bt = {
              line: dt.number,
              col: bt.col,
              off: Math.min(bt.off, dt.length)
            }, qt = qt.map(tt.changes)
          }
        },
        get(jt, Kt, Wt) {
          let Dt = vK(tt, jt);
          if (!Dt) return qt;
          let Qt = function(tt, jt, bt) {
            let qt = Math.min(jt.line, bt.line),
              Kt = Math.max(jt.line, bt.line),
              Wt = [];
            if (jt.off > NK || bt.off > NK || jt.col < 0 || bt.col < 0) {
              let Dt = Math.min(jt.off, bt.off),
                Qt = Math.max(jt.off, bt.off);
              for (let jt = qt; jt <= Kt; jt++) {
                let bt = tt.doc.line(jt);
                bt.length <= Qt && Wt.push(dt.e.range(bt.from + Dt, bt.to + Qt))
              }
            } else {
              let Dt = Math.min(jt.col, bt.col),
                Qt = Math.max(jt.col, bt.col);
              for (let jt = qt; jt <= Kt; jt++) {
                let bt = tt.doc.line(jt),
                  qt = (0, dt.U)(bt.text, Dt, tt.tabSize, !0);
                if (qt < 0) Wt.push(dt.e.cursor(bt.to));
                else {
                  let jt = (0, dt.U)(bt.text, Qt, tt.tabSize);
                  Wt.push(dt.e.range(bt.from + qt, bt.from + jt))
                }
              }
            }
            return Wt
          }(tt.state, bt, Dt);
          return Qt.length ? Wt ? dt.e.create(Qt.concat(qt.Dn)) : dt.e.create(Qt) : qt
        }
      } : null
    }

    function SK(tt) {
      let jt = (null === tt || void 0 === tt ? void 0 : tt.eventFilter) || (tt => tt.altKey && 0 == tt.button);
      return Sq.mouseSelectionStyle.of(((tt, bt) => jt(bt) ? OK(tt, bt) : null))
    }
    const MK = {
        Alt: [18, tt => !!tt.altKey],
        Control: [17, tt => !!tt.ctrlKey],
        Shift: [16, tt => !!tt.shiftKey],
        Meta: [91, tt => !!tt.metaKey]
      },
      HK = {
        style: "cursor: crosshair"
      };

    function cK() {
      let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        [jt, bt] = MK[tt.key || "Alt"],
        dt = fj.fromClass(class {
          constructor(tt) {
            this.view = tt, this.isDown = !1
          }
          set(tt) {
            this.isDown != tt && (this.isDown = tt, this.view.update([]))
          }
        }, {
          eventObservers: {
            keydown(tt) {
              this.set(tt.keyCode == jt || bt(tt))
            },
            keyup(tt) {
              tt.keyCode != jt && bt(tt) || this.set(!1)
            },
            mousemove(tt) {
              this.set(bt(tt))
            }
          }
        });
      return [dt, Sq.contentAttributes.of((tt => {
        var jt;
        return (null === (jt = tt.plugin(dt)) || void 0 === jt ? void 0 : jt.isDown) ? HK : null
      }))]
    }
    const sK = "-10000px";
    class mK {
      constructor(tt, jt, bt, dt) {
        this.facet = jt, this.createTooltipView = bt, this.removeTooltipView = dt, this.input = tt.state.facet(jt), this.tooltips = this.input.filter((tt => tt));
        let qt = null;
        this.tooltipViews = this.tooltips.map((tt => qt = bt(tt, qt)))
      }
      update(tt, jt) {
        var bt;
        let dt = tt.state.facet(this.facet),
          qt = dt.filter((tt => tt));
        if (dt === this.input) {
          for (let jt of this.tooltipViews) jt.update && jt.update(tt);
          return !1
        }
        let Kt = [],
          Wt = jt ? [] : null;
        for (let Dt = 0; Dt < qt.length; Dt++) {
          let bt = qt[Dt],
            dt = -1;
          if (bt) {
            for (let tt = 0; tt < this.tooltips.length; tt++) {
              let jt = this.tooltips[tt];
              jt && jt.create == bt.create && (dt = tt)
            }
            if (dt < 0) Kt[Dt] = this.createTooltipView(bt, Dt ? Kt[Dt - 1] : null), Wt && (Wt[Dt] = !!bt.above);
            else {
              let bt = Kt[Dt] = this.tooltipViews[dt];
              Wt && (Wt[Dt] = jt[dt]), bt.update && bt.update(tt)
            }
          }
        }
        for (let Dt of this.tooltipViews) Kt.indexOf(Dt) < 0 && (this.removeTooltipView(Dt), null === (bt = Dt.destroy) || void 0 === bt || bt.call(Dt));
        return jt && (Wt.forEach(((tt, bt) => jt[bt] = tt)), jt.length = Wt.length), this.input = dt, this.tooltips = qt, this.tooltipViews = Kt, !0
      }
    }

    function eK(tt) {
      let jt = tt.dom.ownerDocument.documentElement;
      return {
        top: 0,
        left: 0,
        bottom: jt.clientHeight,
        right: jt.clientWidth
      }
    }
    const UK = dt.j.define({
        combine: tt => {
          var jt, bt, dt;
          return {
            position: Yt.ios ? "absolute" : (null === (jt = tt.find((tt => tt.position))) || void 0 === jt ? void 0 : jt.position) || "fixed",
            parent: (null === (bt = tt.find((tt => tt.parent))) || void 0 === bt ? void 0 : bt.parent) || null,
            tooltipSpace: (null === (dt = tt.find((tt => tt.tooltipSpace))) || void 0 === dt ? void 0 : dt.tooltipSpace) || eK
          }
        }
      }),
      GK = new WeakMap,
      xK = fj.fromClass(class {
        constructor(tt) {
          this.view = tt, this.above = [], this.inView = !0, this.madeAbsolute = !1, this.lastTransaction = 0, this.measureTimeout = -1;
          let jt = tt.state.facet(UK);
          this.position = jt.position, this.parent = jt.parent, this.classes = tt.themeClasses, this.createContainer(), this.measureReq = {
            read: this.readMeasure.bind(this),
            write: this.writeMeasure.bind(this),
            key: this
          }, this.resizeObserver = "function" == typeof ResizeObserver ? new ResizeObserver((() => this.measureSoon())) : null, this.manager = new mK(tt, uK, ((tt, jt) => this.createTooltip(tt, jt)), (tt => {
            this.resizeObserver && this.resizeObserver.unobserve(tt.dom), tt.dom.remove()
          })), this.above = this.manager.tooltips.map((tt => !!tt.above)), this.intersectionObserver = "function" == typeof IntersectionObserver ? new IntersectionObserver((tt => {
            Date.now() > this.lastTransaction - 50 && tt.length > 0 && tt[tt.length - 1].intersectionRatio < 1 && this.measureSoon()
          }), {
            threshold: [1]
          }) : null, this.observeIntersection(), tt.win.addEventListener("resize", this.measureSoon = this.measureSoon.bind(this)), this.maybeMeasure()
        }
        createContainer() {
          this.parent ? (this.container = document.createElement("div"), this.container.style.position = "relative", this.container.className = this.view.themeClasses, this.parent.appendChild(this.container)) : this.container = this.view.dom
        }
        observeIntersection() {
          if (this.intersectionObserver) {
            this.intersectionObserver.disconnect();
            for (let tt of this.manager.tooltipViews) this.intersectionObserver.observe(tt.dom)
          }
        }
        measureSoon() {
          this.measureTimeout < 0 && (this.measureTimeout = setTimeout((() => {
            this.measureTimeout = -1, this.maybeMeasure()
          }), 50))
        }
        update(tt) {
          tt.transactions.length && (this.lastTransaction = Date.now());
          let jt = this.manager.update(tt, this.above);
          jt && this.observeIntersection();
          let bt = jt || tt.geometryChanged,
            dt = tt.state.facet(UK);
          if (dt.position != this.position && !this.madeAbsolute) {
            this.position = dt.position;
            for (let tt of this.manager.tooltipViews) tt.dom.style.position = this.position;
            bt = !0
          }
          if (dt.parent != this.parent) {
            this.parent && this.container.remove(), this.parent = dt.parent, this.createContainer();
            for (let tt of this.manager.tooltipViews) this.container.appendChild(tt.dom);
            bt = !0
          } else this.parent && this.view.themeClasses != this.classes && (this.classes = this.container.className = this.view.themeClasses);
          bt && this.maybeMeasure()
        }
        createTooltip(tt, jt) {
          let bt = tt.create(this.view),
            dt = jt ? jt.dom : null;
          if (bt.dom.classList.add("cm-tooltip"), tt.arrow && !bt.dom.querySelector(".cm-tooltip > .cm-tooltip-arrow")) {
            let tt = document.createElement("div");
            tt.className = "cm-tooltip-arrow", bt.dom.appendChild(tt)
          }
          return bt.dom.style.position = this.position, bt.dom.style.top = sK, bt.dom.style.left = "0px", this.container.insertBefore(bt.dom, dt), bt.mount && bt.mount(this.view), this.resizeObserver && this.resizeObserver.observe(bt.dom), bt
        }
        destroy() {
          var tt, jt, bt;
          this.view.win.removeEventListener("resize", this.measureSoon);
          for (let dt of this.manager.tooltipViews) dt.dom.remove(), null === (tt = dt.destroy) || void 0 === tt || tt.call(dt);
          this.parent && this.container.remove(), null === (jt = this.resizeObserver) || void 0 === jt || jt.disconnect(), null === (bt = this.intersectionObserver) || void 0 === bt || bt.disconnect(), clearTimeout(this.measureTimeout)
        }
        readMeasure() {
          let tt = 1,
            jt = 1,
            bt = !1;
          if ("fixed" == this.position && this.manager.tooltipViews.length) {
            let {
              dom: tt
            } = this.manager.tooltipViews[0];
            if (Yt.safari) {
              let jt = tt.getBoundingClientRect();
              bt = Math.abs(jt.top + 1e4) > 1 || Math.abs(jt.left) > 1
            } else bt = !!tt.offsetParent && tt.offsetParent != this.container.ownerDocument.body
          }
          if (bt || "absolute" == this.position)
            if (this.parent) {
              let bt = this.parent.getBoundingClientRect();
              bt.width && bt.height && (tt = bt.width / this.parent.offsetWidth, jt = bt.height / this.parent.offsetHeight)
            } else({
              scaleX: tt,
              scaleY: jt
            } = this.view.viewState);
          let dt = this.view.scrollDOM.getBoundingClientRect(),
            qt = ab(this.view);
          return {
            visible: {
              left: dt.left + qt.left,
              top: dt.top + qt.top,
              right: dt.right - qt.right,
              bottom: dt.bottom - qt.bottom
            },
            parent: this.parent ? this.container.getBoundingClientRect() : this.view.dom.getBoundingClientRect(),
            pos: this.manager.tooltips.map(((tt, jt) => {
              let bt = this.manager.tooltipViews[jt];
              return bt.getCoords ? bt.getCoords(tt.pos) : this.view.coordsAtPos(tt.pos)
            })),
            size: this.manager.tooltipViews.map((tt => {
              let {
                dom: jt
              } = tt;
              return jt.getBoundingClientRect()
            })),
            space: this.view.state.facet(UK).tooltipSpace(this.view),
            scaleX: tt,
            scaleY: jt,
            makeAbsolute: bt
          }
        }
        writeMeasure(tt) {
          var jt;
          if (tt.makeAbsolute) {
            this.madeAbsolute = !0, this.position = "absolute";
            for (let tt of this.manager.tooltipViews) tt.dom.style.position = "absolute"
          }
          let {
            visible: bt,
            space: dt,
            scaleX: qt,
            scaleY: Kt
          } = tt, Wt = [];
          for (let Dt = 0; Dt < this.manager.tooltips.length; Dt++) {
            let Qt = this.manager.tooltips[Dt],
              Ct = this.manager.tooltipViews[Dt],
              {
                dom: Jt
              } = Ct,
              Vt = tt.pos[Dt],
              pt = tt.size[Dt];
            if (!Vt || !1 !== Qt.clip && (Vt.bottom <= Math.max(bt.top, dt.top) || Vt.top >= Math.min(bt.bottom, dt.bottom) || Vt.right < Math.max(bt.left, dt.left) - .1 || Vt.left > Math.min(bt.right, dt.right) + .1)) {
              Jt.style.top = sK;
              continue
            }
            let It = Qt.arrow ? Ct.dom.querySelector(".cm-tooltip-arrow") : null,
              Tt = It ? 7 : 0,
              nt = pt.right - pt.left,
              ot = null !== (jt = GK.get(Ct)) && void 0 !== jt ? jt : pt.bottom - pt.top,
              rt = Ct.offset || PK,
              it = this.view.textDirection == Cj.LTR,
              Rt = pt.width > dt.right - dt.left ? it ? dt.left : dt.right - pt.width : it ? Math.max(dt.left, Math.min(Vt.left - (It ? 14 : 0) + rt.x, dt.right - nt)) : Math.min(Math.max(dt.left, Vt.left - nt + (It ? 14 : 0) - rt.x), dt.right - nt),
              zt = this.above[Dt];
            !Qt.strictSide && (zt ? Vt.top - ot - Tt - rt.y < dt.top : Vt.bottom + ot + Tt + rt.y > dt.bottom) && zt == dt.bottom - Vt.bottom > Vt.top - dt.top && (zt = this.above[Dt] = !zt);
            let lt = (zt ? Vt.top - dt.top : dt.bottom - Vt.bottom) - Tt;
            if (lt < ot && !1 !== Ct.resize) {
              if (lt < this.view.defaultLineHeight) {
                Jt.style.top = sK;
                continue
              }
              GK.set(Ct, ot), Jt.style.height = (ot = lt) / Kt + "px"
            } else Jt.style.height && (Jt.style.height = "");
            let Bt = zt ? Vt.top - ot - Tt - rt.y : Vt.bottom + Tt + rt.y,
              Yt = Rt + nt;
            if (!0 !== Ct.overlap)
              for (let tt of Wt) tt.left < Yt && tt.right > Rt && tt.top < Bt + ot && tt.bottom > Bt && (Bt = zt ? tt.top - ot - 2 - Tt : tt.bottom + Tt + 2);
            if ("absolute" == this.position ? (Jt.style.top = (Bt - tt.parent.top) / Kt + "px", hK(Jt, (Rt - tt.parent.left) / qt)) : (Jt.style.top = Bt / Kt + "px", hK(Jt, Rt / qt)), It) {
              let tt = Vt.left + (it ? rt.x : -rt.x) - (Rt + 14 - 7);
              It.style.left = tt / qt + "px"
            }!0 !== Ct.overlap && Wt.push({
              left: Rt,
              top: Bt,
              right: Yt,
              bottom: Bt + ot
            }), Jt.classList.toggle("cm-tooltip-above", zt), Jt.classList.toggle("cm-tooltip-below", !zt), Ct.positioned && Ct.positioned(tt.space)
          }
        }
        maybeMeasure() {
          if (this.manager.tooltips.length && (this.view.inView && this.view.requestMeasure(this.measureReq), this.inView != this.view.inView && (this.inView = this.view.inView, !this.inView)))
            for (let tt of this.manager.tooltipViews) tt.dom.style.top = sK
        }
      }, {
        eventObservers: {
          scroll() {
            this.maybeMeasure()
          }
        }
      });

    function hK(tt, jt) {
      let bt = parseInt(tt.style.left, 10);
      (isNaN(bt) || Math.abs(jt - bt) > 1) && (tt.style.left = jt + "px")
    }
    const ZK = Sq.baseTheme({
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
      PK = {
        x: 0,
        y: 0
      },
      uK = dt.j.define({
        enables: [xK, ZK]
      }),
      gK = dt.j.define({
        combine: tt => tt.reduce(((tt, jt) => tt.concat(jt)), [])
      });
    class XK {
      static create(tt) {
        return new XK(tt)
      }
      constructor(tt) {
        this.view = tt, this.mounted = !1, this.dom = document.createElement("div"), this.dom.classList.add("cm-tooltip-hover"), this.manager = new mK(tt, gK, ((tt, jt) => this.createHostedView(tt, jt)), (tt => tt.dom.remove()))
      }
      createHostedView(tt, jt) {
        let bt = tt.create(this.view);
        return bt.dom.classList.add("cm-tooltip-section"), this.dom.insertBefore(bt.dom, jt ? jt.dom.nextSibling : this.dom.firstChild), this.mounted && bt.mount && bt.mount(this.view), bt
      }
      mount(tt) {
        for (let jt of this.manager.tooltipViews) jt.mount && jt.mount(tt);
        this.mounted = !0
      }
      positioned(tt) {
        for (let jt of this.manager.tooltipViews) jt.positioned && jt.positioned(tt)
      }
      update(tt) {
        this.manager.update(tt)
      }
      destroy() {
        var tt;
        for (let jt of this.manager.tooltipViews) null === (tt = jt.destroy) || void 0 === tt || tt.call(jt)
      }
      passProp(tt) {
        let jt;
        for (let bt of this.manager.tooltipViews) {
          let dt = bt[tt];
          if (void 0 !== dt)
            if (void 0 === jt) jt = dt;
            else if (jt !== dt) return
        }
        return jt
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
    const EK = uK.compute([gK], (tt => {
      let jt = tt.facet(gK);
      return 0 === jt.length ? null : {
        pos: Math.min(...jt.map((tt => tt.pos))),
        end: Math.max(...jt.map((tt => {
          var jt;
          return null !== (jt = tt.end) && void 0 !== jt ? jt : tt.pos
        }))),
        create: XK.create,
        above: jt[0].above,
        arrow: jt.some((tt => tt.arrow))
      }
    }));
    class FK {
      constructor(tt, jt, bt, dt, qt) {
        this.view = tt, this.source = jt, this.field = bt, this.setHover = dt, this.hoverTime = qt, this.hoverTimeout = -1, this.restartTimeout = -1, this.pending = null, this.lastMove = {
          x: 0,
          y: 0,
          target: tt.dom,
          time: 0
        }, this.checkHover = this.checkHover.bind(this), tt.dom.addEventListener("mouseleave", this.mouseleave = this.mouseleave.bind(this)), tt.dom.addEventListener("mousemove", this.mousemove = this.mousemove.bind(this))
      }
      update() {
        this.pending && (this.pending = null, clearTimeout(this.restartTimeout), this.restartTimeout = setTimeout((() => this.startHover()), 20))
      }
      get active() {
        return this.view.state.field(this.field)
      }
      checkHover() {
        if (this.hoverTimeout = -1, this.active.length) return;
        let tt = Date.now() - this.lastMove.time;
        tt < this.hoverTime ? this.hoverTimeout = setTimeout(this.checkHover, this.hoverTime - tt) : this.startHover()
      }
      startHover() {
        clearTimeout(this.restartTimeout);
        let {
          view: tt,
          lastMove: jt
        } = this, bt = tt.docView.tile.nearest(jt.target);
        if (!bt) return;
        let dt, qt = 1;
        if (bt.isWidget()) dt = bt.posAtStart;
        else {
          if (dt = tt.posAtCoords(jt), null == dt) return;
          let bt = tt.coordsAtPos(dt);
          if (!bt || jt.y < bt.top || jt.y > bt.bottom || jt.x < bt.left - tt.defaultCharacterWidth || jt.x > bt.right + tt.defaultCharacterWidth) return;
          let Kt = tt.bidiSpans(tt.state.doc.lineAt(dt)).find((tt => tt.from <= dt && tt.to >= dt)),
            Wt = Kt && Kt.dir == Cj.RTL ? -1 : 1;
          qt = jt.x < bt.left ? -Wt : Wt
        }
        let Kt = this.source(tt, dt, qt);
        if (null === Kt || void 0 === Kt ? void 0 : Kt.then) {
          let jt = this.pending = {
            pos: dt
          };
          Kt.then((bt => {
            this.pending == jt && (this.pending = null, !bt || Array.isArray(bt) && !bt.length || tt.dispatch({
              effects: this.setHover.of(Array.isArray(bt) ? bt : [bt])
            }))
          }), (jt => Fj(tt.state, jt, "hover tooltip")))
        } else !Kt || Array.isArray(Kt) && !Kt.length || tt.dispatch({
          effects: this.setHover.of(Array.isArray(Kt) ? Kt : [Kt])
        })
      }
      get tooltip() {
        let tt = this.view.plugin(xK),
          jt = tt ? tt.manager.tooltips.findIndex((tt => tt.create == XK.create)) : -1;
        return jt > -1 ? tt.manager.tooltipViews[jt] : null
      }
      mousemove(tt) {
        var jt, bt;
        this.lastMove = {
          x: tt.clientX,
          y: tt.clientY,
          target: tt.target,
          time: Date.now()
        }, this.hoverTimeout < 0 && (this.hoverTimeout = setTimeout(this.checkHover, this.hoverTime));
        let {
          active: dt,
          tooltip: qt
        } = this;
        if (dt.length && qt && ! function(tt, jt) {
            let bt, {
              left: dt,
              right: qt,
              top: Kt,
              bottom: Wt
            } = tt.getBoundingClientRect();
            if (bt = tt.querySelector(".cm-tooltip-arrow")) {
              let tt = bt.getBoundingClientRect();
              Kt = Math.min(tt.top, Kt), Wt = Math.max(tt.bottom, Wt)
            }
            return jt.clientX >= dt - yK && jt.clientX <= qt + yK && jt.clientY >= Kt - yK && jt.clientY <= Wt + yK
          }(qt.dom, tt) || this.pending) {
          let {
            pos: qt
          } = dt[0] || this.pending, Kt = null !== (bt = null === (jt = dt[0]) || void 0 === jt ? void 0 : jt.end) && void 0 !== bt ? bt : qt;
          (qt == Kt ? this.view.posAtCoords(this.lastMove) == qt : function(tt, jt, bt, dt, qt) {
            let Kt = tt.scrollDOM.getBoundingClientRect(),
              Wt = tt.documentTop + tt.documentPadding.top + tt.contentHeight;
            if (Kt.left > dt || Kt.right < dt || Kt.top > qt || Math.min(Kt.bottom, Wt) < qt) return !1;
            let Dt = tt.posAtCoords({
              x: dt,
              y: qt
            }, !1);
            return Dt >= jt && Dt <= bt
          }(this.view, qt, Kt, tt.clientX, tt.clientY)) || (this.view.dispatch({
            effects: this.setHover.of([])
          }), this.pending = null)
        }
      }
      mouseleave(tt) {
        clearTimeout(this.hoverTimeout), this.hoverTimeout = -1;
        let {
          active: jt
        } = this;
        if (jt.length) {
          let {
            tooltip: jt
          } = this;
          jt && jt.dom.contains(tt.relatedTarget) ? this.watchTooltipLeave(jt.dom) : this.view.dispatch({
            effects: this.setHover.of([])
          })
        }
      }
      watchTooltipLeave(tt) {
        let jt = bt => {
          tt.removeEventListener("mouseleave", jt), this.active.length && !this.view.dom.contains(bt.relatedTarget) && this.view.dispatch({
            effects: this.setHover.of([])
          })
        };
        tt.addEventListener("mouseleave", jt)
      }
      destroy() {
        clearTimeout(this.hoverTimeout), clearTimeout(this.restartTimeout), this.view.dom.removeEventListener("mouseleave", this.mouseleave), this.view.dom.removeEventListener("mousemove", this.mousemove)
      }
    }
    const yK = 4;

    function LK(tt) {
      let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        bt = dt.B.define(),
        qt = dt.F.define({
          create: () => [],
          update(tt, qt) {
            if (tt.length && (jt.hideOnChange && (qt.docChanged || qt.selection) ? tt = [] : jt.hideOn && (tt = tt.filter((tt => !jt.hideOn(qt, tt)))), qt.docChanged)) {
              let jt = [];
              for (let bt of tt) {
                let tt = qt.changes.mapPos(bt.pos, -1, dt.l.TrackDel);
                if (null != tt) {
                  let dt = Object.assign(Object.create(null), bt);
                  dt.pos = tt, null != dt.end && (dt.end = qt.changes.mapPos(dt.end)), jt.push(dt)
                }
              }
              tt = jt
            }
            for (let jt of qt.effects) jt.is(bt) && (tt = jt.value), jt.is(fK) && (tt = []);
            return tt
          },
          provide: tt => gK.from(tt)
        });
      return {
        active: qt,
        extension: [qt, fj.define((dt => new FK(dt, tt, qt, bt, jt.hoverTime || 300))), EK]
      }
    }

    function kK(tt, jt) {
      let bt = tt.plugin(xK);
      if (!bt) return null;
      let dt = bt.manager.tooltips.indexOf(jt);
      return dt < 0 ? null : bt.manager.tooltipViews[dt]
    }
    const fK = dt.B.define();
    const wK = dt.j.define({
      combine(tt) {
        let jt, bt;
        for (let dt of tt) jt = jt || dt.topContainer, bt = bt || dt.bottomContainer;
        return {
          topContainer: jt,
          bottomContainer: bt
        }
      }
    });

    function AK(tt, jt) {
      let bt = tt.plugin(tW),
        dt = bt ? bt.specs.indexOf(jt) : -1;
      return dt > -1 ? bt.panels[dt] : null
    }
    const tW = fj.fromClass(class {
      constructor(tt) {
        this.input = tt.state.facet(dW), this.specs = this.input.filter((tt => tt)), this.panels = this.specs.map((jt => jt(tt)));
        let jt = tt.state.facet(wK);
        this.top = new jW(tt, !0, jt.topContainer), this.bottom = new jW(tt, !1, jt.bottomContainer), this.top.sync(this.panels.filter((tt => tt.top))), this.bottom.sync(this.panels.filter((tt => !tt.top)));
        for (let bt of this.panels) bt.dom.classList.add("cm-panel"), bt.mount && bt.mount()
      }
      update(tt) {
        let jt = tt.state.facet(wK);
        this.top.container != jt.topContainer && (this.top.sync([]), this.top = new jW(tt.view, !0, jt.topContainer)), this.bottom.container != jt.bottomContainer && (this.bottom.sync([]), this.bottom = new jW(tt.view, !1, jt.bottomContainer)), this.top.syncClasses(), this.bottom.syncClasses();
        let bt = tt.state.facet(dW);
        if (bt != this.input) {
          let jt = bt.filter((tt => tt)),
            dt = [],
            qt = [],
            Kt = [],
            Wt = [];
          for (let bt of jt) {
            let jt, Dt = this.specs.indexOf(bt);
            Dt < 0 ? (jt = bt(tt.view), Wt.push(jt)) : (jt = this.panels[Dt], jt.update && jt.update(tt)), dt.push(jt), (jt.top ? qt : Kt).push(jt)
          }
          this.specs = jt, this.panels = dt, this.top.sync(qt), this.bottom.sync(Kt);
          for (let tt of Wt) tt.dom.classList.add("cm-panel"), tt.mount && tt.mount()
        } else
          for (let dt of this.panels) dt.update && dt.update(tt)
      }
      destroy() {
        this.top.sync([]), this.bottom.sync([])
      }
    }, {
      provide: tt => Sq.scrollMargins.of((jt => {
        let bt = jt.plugin(tt);
        return bt && {
          top: bt.top.scrollMargin(),
          bottom: bt.bottom.scrollMargin()
        }
      }))
    });
    class jW {
      constructor(tt, jt, bt) {
        this.view = tt, this.top = jt, this.container = bt, this.dom = void 0, this.classes = "", this.panels = [], this.syncClasses()
      }
      sync(tt) {
        for (let jt of this.panels) jt.destroy && tt.indexOf(jt) < 0 && jt.destroy();
        this.panels = tt, this.syncDOM()
      }
      syncDOM() {
        if (0 == this.panels.length) return void(this.dom && (this.dom.remove(), this.dom = void 0));
        if (!this.dom) {
          this.dom = document.createElement("div"), this.dom.className = this.top ? "cm-panels cm-panels-top" : "cm-panels cm-panels-bottom", this.dom.style[this.top ? "top" : "bottom"] = "0";
          let tt = this.container || this.view.dom;
          tt.insertBefore(this.dom, this.top ? tt.firstChild : null)
        }
        let tt = this.dom.firstChild;
        for (let jt of this.panels)
          if (jt.dom.parentNode == this.dom) {
            for (; tt != jt.dom;) tt = bW(tt);
            tt = tt.nextSibling
          } else this.dom.insertBefore(jt.dom, tt);
        for (; tt;) tt = bW(tt)
      }
      scrollMargin() {
        return !this.dom || this.container ? 0 : Math.max(0, this.top ? this.dom.getBoundingClientRect().bottom - Math.max(0, this.view.scrollDOM.getBoundingClientRect().top) : Math.min(innerHeight, this.view.scrollDOM.getBoundingClientRect().bottom) - this.dom.getBoundingClientRect().top)
      }
      syncClasses() {
        if (this.container && this.classes != this.view.themeClasses) {
          for (let tt of this.classes.split(" ")) tt && this.container.classList.remove(tt);
          for (let tt of (this.classes = this.view.themeClasses).split(" ")) tt && this.container.classList.add(tt)
        }
      }
    }

    function bW(tt) {
      let jt = tt.nextSibling;
      return tt.remove(), jt
    }
    const dW = dt.j.define({
      enables: tW
    });

    function qW(tt, jt) {
      let bt, qt = new Promise((tt => bt = tt)),
        Kt = tt => function(tt, jt, bt) {
          let dt = jt.content ? jt.content(tt, (() => Wt(null))) : null;
          if (!dt) {
            if (dt = (0, Vt.b)("form"), jt.input) {
              let tt = (0, Vt.b)("input", jt.input);
              /^(text|password|number|email|tel|url)$/.test(tt.type) && tt.classList.add("cm-textfield"), tt.name || (tt.name = "input"), dt.appendChild((0, Vt.b)("label", (jt.label || "") + ": ", tt))
            } else dt.appendChild(document.createTextNode(jt.label || ""));
            dt.appendChild(document.createTextNode(" ")), dt.appendChild((0, Vt.b)("button", {
              class: "cm-button",
              type: "submit"
            }, jt.submitLabel || "OK"))
          }
          let qt = "FORM" == dt.nodeName ? [dt] : dt.querySelectorAll("form");
          for (let Dt = 0; Dt < qt.length; Dt++) {
            let tt = qt[Dt];
            tt.addEventListener("keydown", (jt => {
              27 == jt.keyCode ? (jt.preventDefault(), Wt(null)) : 13 == jt.keyCode && (jt.preventDefault(), Wt(tt))
            })), tt.addEventListener("submit", (jt => {
              jt.preventDefault(), Wt(tt)
            }))
          }
          let Kt = (0, Vt.b)("div", dt, (0, Vt.b)("button", {
            onclick: () => Wt(null),
            "aria-label": tt.state.phrase("close"),
            class: "cm-dialog-close",
            type: "button"
          }, ["\xd7"]));
          jt.class && (Kt.className = jt.class);

          function Wt(jt) {
            Kt.contains(Kt.ownerDocument.activeElement) && tt.focus(), bt(jt)
          }
          return Kt.classList.add("cm-dialog"), {
            dom: Kt,
            top: jt.top,
            mount: () => {
              if (jt.focus) {
                let tt;
                tt = "string" == typeof jt.focus ? dt.querySelector(jt.focus) : dt.querySelector("input") || dt.querySelector("button"), tt && "select" in tt ? tt.select() : tt && "focus" in tt && tt.focus()
              }
            }
          }
        }(tt, jt, bt);
      tt.state.field(KW, !1) ? tt.dispatch({
        effects: WW.of(Kt)
      }) : tt.dispatch({
        effects: dt.B.appendConfig.of(KW.init((() => [Kt])))
      });
      let Wt = DW.of(Kt);
      return {
        close: Wt,
        result: qt.then((jt => ((tt.win.queueMicrotask || (jt => tt.win.setTimeout(jt, 10)))((() => {
          tt.state.field(KW).indexOf(Kt) > -1 && tt.dispatch({
            effects: Wt
          })
        })), jt)))
      }
    }
    const KW = dt.F.define({
        create: () => [],
        update(tt, jt) {
          for (let bt of jt.effects) bt.is(WW) ? tt = [bt.value].concat(tt) : bt.is(DW) && (tt = tt.filter((tt => tt != bt.value)));
          return tt
        },
        provide: tt => dW.computeN([tt], (jt => jt.field(tt)))
      }),
      WW = dt.B.define(),
      DW = dt.B.define();
    class aW extends dt.x {
      compare(tt) {
        return this == tt || this.constructor == tt.constructor && this.eq(tt)
      }
      eq(tt) {
        return !1
      }
      destroy(tt) {}
    }
    aW.prototype.elementClass = "", aW.prototype.toDOM = void 0, aW.prototype.mapMode = dt.l.TrackBefore, aW.prototype.startSide = aW.prototype.endSide = -1, aW.prototype.point = !0;
    const QW = dt.j.define(),
      CW = dt.j.define(),
      JW = {
        class: "",
        renderEmptyElements: !1,
        elementStyle: "",
        markers: () => dt.t.empty,
        lineMarker: () => null,
        widgetMarker: () => null,
        lineMarkerChange: null,
        initialSpacer: null,
        updateSpacer: null,
        domEventHandlers: {},
        side: "before"
      },
      VW = dt.j.define();

    function pW(tt) {
      return [TW(), VW.of({
        ...JW,
        ...tt
      })]
    }
    const IW = dt.j.define({
      combine: tt => tt.some((tt => tt))
    });

    function TW(tt) {
      let jt = [nW];
      return tt && !1 === tt.fixed && jt.push(IW.of(!0)), jt
    }
    const nW = fj.fromClass(class {
      constructor(tt) {
        this.view = tt, this.domAfter = null, this.prevViewport = tt.viewport, this.dom = document.createElement("div"), this.dom.className = "cm-gutters cm-gutters-before", this.dom.setAttribute("aria-hidden", "true"), this.dom.style.minHeight = this.view.contentHeight / this.view.scaleY + "px", this.gutters = tt.state.facet(VW).map((jt => new RW(tt, jt))), this.fixed = !tt.state.facet(IW);
        for (let jt of this.gutters) "after" == jt.config.side ? this.getDOMAfter().appendChild(jt.dom) : this.dom.appendChild(jt.dom);
        this.fixed && (this.dom.style.position = "sticky"), this.syncGutters(!1), tt.scrollDOM.insertBefore(this.dom, tt.contentDOM)
      }
      getDOMAfter() {
        return this.domAfter || (this.domAfter = document.createElement("div"), this.domAfter.className = "cm-gutters cm-gutters-after", this.domAfter.setAttribute("aria-hidden", "true"), this.domAfter.style.minHeight = this.view.contentHeight / this.view.scaleY + "px", this.domAfter.style.position = this.fixed ? "sticky" : "", this.view.scrollDOM.appendChild(this.domAfter)), this.domAfter
      }
      update(tt) {
        if (this.updateGutters(tt)) {
          let jt = this.prevViewport,
            bt = tt.view.viewport,
            dt = Math.min(jt.to, bt.to) - Math.max(jt.from, bt.from);
          this.syncGutters(dt < .8 * (bt.to - bt.from))
        }
        if (tt.geometryChanged) {
          let tt = this.view.contentHeight / this.view.scaleY + "px";
          this.dom.style.minHeight = tt, this.domAfter && (this.domAfter.style.minHeight = tt)
        }
        this.view.state.facet(IW) != !this.fixed && (this.fixed = !this.fixed, this.dom.style.position = this.fixed ? "sticky" : "", this.domAfter && (this.domAfter.style.position = this.fixed ? "sticky" : "")), this.prevViewport = tt.view.viewport
      }
      syncGutters(tt) {
        let jt = this.dom.nextSibling;
        tt && (this.dom.remove(), this.domAfter && this.domAfter.remove());
        let bt = dt.t.iter(this.view.state.facet(QW), this.view.viewport.from),
          qt = [],
          Kt = this.gutters.map((tt => new iW(tt, this.view.viewport, -this.view.documentPadding.top)));
        for (let dt of this.view.viewportLineBlocks)
          if (qt.length && (qt = []), Array.isArray(dt.type)) {
            let tt = !0;
            for (let jt of dt.type)
              if (jt.type == ct.Text && tt) {
                rW(bt, qt, jt.from);
                for (let tt of Kt) tt.line(this.view, jt, qt);
                tt = !1
              } else if (jt.widget)
              for (let tt of Kt) tt.widget(this.view, jt)
          } else if (dt.type == ct.Text) {
          rW(bt, qt, dt.from);
          for (let tt of Kt) tt.line(this.view, dt, qt)
        } else if (dt.widget)
          for (let tt of Kt) tt.widget(this.view, dt);
        for (let dt of Kt) dt.finish();
        tt && (this.view.scrollDOM.insertBefore(this.dom, jt), this.domAfter && this.view.scrollDOM.appendChild(this.domAfter))
      }
      updateGutters(tt) {
        let jt = tt.startState.facet(VW),
          bt = tt.state.facet(VW),
          qt = tt.docChanged || tt.heightChanged || tt.viewportChanged || !dt.t.eq(tt.startState.facet(QW), tt.state.facet(QW), tt.view.viewport.from, tt.view.viewport.to);
        if (jt == bt)
          for (let dt of this.gutters) dt.update(tt) && (qt = !0);
        else {
          qt = !0;
          let dt = [];
          for (let qt of bt) {
            let bt = jt.indexOf(qt);
            bt < 0 ? dt.push(new RW(this.view, qt)) : (this.gutters[bt].update(tt), dt.push(this.gutters[bt]))
          }
          for (let tt of this.gutters) tt.dom.remove(), dt.indexOf(tt) < 0 && tt.destroy();
          for (let tt of dt) "after" == tt.config.side ? this.getDOMAfter().appendChild(tt.dom) : this.dom.appendChild(tt.dom);
          this.gutters = dt
        }
        return qt
      }
      destroy() {
        for (let tt of this.gutters) tt.destroy();
        this.dom.remove(), this.domAfter && this.domAfter.remove()
      }
    }, {
      provide: tt => Sq.scrollMargins.of((jt => {
        let bt = jt.plugin(tt);
        if (!bt || 0 == bt.gutters.length || !bt.fixed) return null;
        let dt = bt.dom.offsetWidth * jt.scaleX,
          qt = bt.domAfter ? bt.domAfter.offsetWidth * jt.scaleX : 0;
        return jt.textDirection == Cj.LTR ? {
          left: dt,
          right: qt
        } : {
          right: dt,
          left: qt
        }
      }))
    });

    function oW(tt) {
      return Array.isArray(tt) ? tt : [tt]
    }

    function rW(tt, jt, bt) {
      for (; tt.value && tt.from <= bt;) tt.from == bt && jt.push(tt.value), tt.next()
    }
    class iW {
      constructor(tt, jt, bt) {
        this.gutter = tt, this.height = bt, this.i = 0, this.cursor = dt.t.iter(tt.markers, jt.from)
      }
      addElement(tt, jt, bt) {
        let {
          gutter: dt
        } = this, qt = (jt.top - this.height) / tt.scaleY, Kt = jt.height / tt.scaleY;
        if (this.i == dt.elements.length) {
          let jt = new zW(tt, Kt, qt, bt);
          dt.elements.push(jt), dt.dom.appendChild(jt.dom)
        } else dt.elements[this.i].update(tt, Kt, qt, bt);
        this.height = jt.bottom, this.i++
      }
      line(tt, jt, bt) {
        let dt = [];
        rW(this.cursor, dt, jt.from), bt.length && (dt = dt.concat(bt));
        let qt = this.gutter.config.lineMarker(tt, jt, dt);
        qt && dt.unshift(qt);
        let Kt = this.gutter;
        (0 != dt.length || Kt.config.renderEmptyElements) && this.addElement(tt, jt, dt)
      }
      widget(tt, jt) {
        let bt = this.gutter.config.widgetMarker(tt, jt.widget, jt),
          dt = bt ? [bt] : null;
        for (let qt of tt.state.facet(CW)) {
          let bt = qt(tt, jt.widget, jt);
          bt && (dt || (dt = [])).push(bt)
        }
        dt && this.addElement(tt, jt, dt)
      }
      finish() {
        let tt = this.gutter;
        for (; tt.elements.length > this.i;) {
          let jt = tt.elements.pop();
          tt.dom.removeChild(jt.dom), jt.destroy()
        }
      }
    }
    class RW {
      constructor(tt, jt) {
        this.view = tt, this.config = jt, this.elements = [], this.spacer = null, this.dom = document.createElement("div"), this.dom.className = "cm-gutter" + (this.config.class ? " " + this.config.class : "");
        for (let bt in jt.domEventHandlers) this.dom.addEventListener(bt, (dt => {
          let qt, Kt = dt.target;
          if (Kt != this.dom && this.dom.contains(Kt)) {
            for (; Kt.parentNode != this.dom;) Kt = Kt.parentNode;
            let tt = Kt.getBoundingClientRect();
            qt = (tt.top + tt.bottom) / 2
          } else qt = dt.clientY;
          let Wt = tt.lineBlockAtHeight(qt - tt.documentTop);
          jt.domEventHandlers[bt](tt, Wt, dt) && dt.preventDefault()
        }));
        this.markers = oW(jt.markers(tt)), jt.initialSpacer && (this.spacer = new zW(tt, 0, 0, [jt.initialSpacer(tt)]), this.dom.appendChild(this.spacer.dom), this.spacer.dom.style.cssText += "visibility: hidden; pointer-events: none")
      }
      update(tt) {
        let jt = this.markers;
        if (this.markers = oW(this.config.markers(tt.view)), this.spacer && this.config.updateSpacer) {
          let jt = this.config.updateSpacer(this.spacer.markers[0], tt);
          jt != this.spacer.markers[0] && this.spacer.update(tt.view, 0, 0, [jt])
        }
        let bt = tt.view.viewport;
        return !dt.t.eq(this.markers, jt, bt.from, bt.to) || !!this.config.lineMarkerChange && this.config.lineMarkerChange(tt)
      }
      destroy() {
        for (let tt of this.elements) tt.destroy()
      }
    }
    class zW {
      constructor(tt, jt, bt, dt) {
        this.height = -1, this.above = 0, this.markers = [], this.dom = document.createElement("div"), this.dom.className = "cm-gutterElement", this.update(tt, jt, bt, dt)
      }
      update(tt, jt, bt, dt) {
        this.height != jt && (this.height = jt, this.dom.style.height = jt + "px"), this.above != bt && (this.dom.style.marginTop = (this.above = bt) ? bt + "px" : ""),
          function(tt, jt) {
            if (tt.length != jt.length) return !1;
            for (let bt = 0; bt < tt.length; bt++)
              if (!tt[bt].compare(jt[bt])) return !1;
            return !0
          }(this.markers, dt) || this.setMarkers(tt, dt)
      }
      setMarkers(tt, jt) {
        let bt = "cm-gutterElement",
          dt = this.dom.firstChild;
        for (let qt = 0, Kt = 0;;) {
          let Wt = Kt,
            Dt = qt < jt.length ? jt[qt++] : null,
            Qt = !1;
          if (Dt) {
            let tt = Dt.elementClass;
            tt && (bt += " " + tt);
            for (let jt = Kt; jt < this.markers.length; jt++)
              if (this.markers[jt].compare(Dt)) {
                Wt = jt, Qt = !0;
                break
              }
          } else Wt = this.markers.length;
          for (; Kt < Wt;) {
            let tt = this.markers[Kt++];
            if (tt.toDOM) {
              tt.destroy(dt);
              let jt = dt.nextSibling;
              dt.remove(), dt = jt
            }
          }
          if (!Dt) break;
          Dt.toDOM && (Qt ? dt = dt.nextSibling : this.dom.insertBefore(Dt.toDOM(tt), dt)), Qt && Kt++
        }
        this.dom.className = bt, this.markers = jt
      }
      destroy() {
        this.setMarkers(null, [])
      }
    }
    const lW = dt.j.define(),
      BW = dt.j.define(),
      YW = dt.j.define({
        combine: tt => (0, dt.P)(tt, {
          formatNumber: String,
          domEventHandlers: {}
        }, {
          domEventHandlers(tt, jt) {
            let bt = Object.assign({}, tt);
            for (let dt in jt) {
              let tt = bt[dt],
                qt = jt[dt];
              bt[dt] = tt ? (jt, bt, dt) => tt(jt, bt, dt) || qt(jt, bt, dt) : qt
            }
            return bt
          }
        })
      });
    class NW extends aW {
      constructor(tt) {
        super(), this.number = tt
      }
      eq(tt) {
        return this.number == tt.number
      }
      toDOM() {
        return document.createTextNode(this.number)
      }
    }

    function vW(tt, jt) {
      return tt.state.facet(YW).formatNumber(jt, tt.state)
    }
    const OW = VW.compute([YW], (tt => ({
      class: "cm-lineNumbers",
      renderEmptyElements: !1,
      markers: tt => tt.state.facet(lW),
      lineMarker: (tt, jt, bt) => bt.some((tt => tt.toDOM)) ? null : new NW(vW(tt, tt.state.doc.lineAt(jt.from).number)),
      widgetMarker: (tt, jt, bt) => {
        for (let dt of tt.state.facet(BW)) {
          let qt = dt(tt, jt, bt);
          if (qt) return qt
        }
        return null
      },
      lineMarkerChange: tt => tt.startState.facet(YW) != tt.state.facet(YW),
      initialSpacer: tt => new NW(vW(tt, MW(tt.state.doc.lines))),
      updateSpacer(tt, jt) {
        let bt = vW(jt.view, MW(jt.view.state.doc.lines));
        return bt == tt.number ? tt : new NW(bt)
      },
      domEventHandlers: tt.facet(YW).domEventHandlers,
      side: "before"
    })));

    function SW() {
      let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [YW.of(tt), TW(), OW]
    }

    function MW(tt) {
      let jt = 9;
      for (; jt < tt;) jt = 10 * jt + 9;
      return jt
    }
    const HW = new class extends aW {
        constructor() {
          super(...arguments), this.elementClass = "cm-activeLineGutter"
        }
      },
      cW = QW.compute(["selection"], (tt => {
        let jt = [],
          bt = -1;
        for (let dt of tt.selection.Dn) {
          let qt = tt.doc.lineAt(dt.head).from;
          qt > bt && (bt = qt, jt.push(HW.range(qt)))
        }
        return dt.t.of(jt)
      }));

    function sW() {
      return cW
    }
  },
  53748: (tt, jt, bt) => {
    bt.d(jt, {
      e: () => dt,
      h: () => It,
      k: () => Wt,
      l: () => Jt,
      n: () => Ct,
      r: () => mt,
      t: () => Ut,
      u: () => et,
      x: () => Tt
    });
    const dt = 1024;
    let qt = 0;
    class Kt {
      constructor(tt, jt) {
        this.from = tt, this.to = jt
      }
    }
    class Wt {
      constructor() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        this.id = qt++, this.perNode = !!tt.perNode, this.deserialize = tt.deserialize || (() => {
          throw new Error("This node type doesn't define a deserialize function")
        }), this.combine = tt.combine || null
      }
      add(tt) {
        if (this.perNode) throw new RangeError("Can't add per-node props to node types");
        return "function" != typeof tt && (tt = Ct.match(tt)), jt => {
          let bt = tt(jt);
          return void 0 === bt ? null : [this, bt]
        }
      }
    }
    Wt.closedBy = new Wt({
      deserialize: tt => tt.split(" ")
    }), Wt.openedBy = new Wt({
      deserialize: tt => tt.split(" ")
    }), Wt.group = new Wt({
      deserialize: tt => tt.split(" ")
    }), Wt.isolate = new Wt({
      deserialize: tt => {
        if (tt && "rtl" != tt && "ltr" != tt && "auto" != tt) throw new RangeError("Invalid value for isolate: " + tt);
        return tt || "auto"
      }
    }), Wt.contextHash = new Wt({
      perNode: !0
    }), Wt.lookAhead = new Wt({
      perNode: !0
    }), Wt.mounted = new Wt({
      perNode: !0
    });
    class Dt {
      constructor(tt, jt, bt) {
        let dt = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        this.tree = tt, this.overlay = jt, this.parser = bt, this.bracketed = dt
      }
      static get(tt) {
        return tt && tt.props && tt.props[Wt.mounted.id]
      }
    }
    const Qt = Object.create(null);
    class Ct {
      constructor(tt, jt, bt) {
        let dt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        this.name = tt, this.props = jt, this.id = bt, this.flags = dt
      }
      static define(tt) {
        let jt = tt.props && tt.props.length ? Object.create(null) : Qt,
          bt = (tt.top ? 1 : 0) | (tt.skipped ? 2 : 0) | (tt.error ? 4 : 0) | (null == tt.name ? 8 : 0),
          dt = new Ct(tt.name || "", jt, tt.id, bt);
        if (tt.props)
          for (let qt of tt.props)
            if (Array.isArray(qt) || (qt = qt(dt)), qt) {
              if (qt[0].perNode) throw new RangeError("Can't store a per-node prop on a node type");
              jt[qt[0].id] = qt[1]
            } return dt
      }
      prop(tt) {
        return this.props[tt.id]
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
      is(tt) {
        if ("string" == typeof tt) {
          if (this.name == tt) return !0;
          let jt = this.prop(Wt.group);
          return !!jt && jt.indexOf(tt) > -1
        }
        return this.id == tt
      }
      static match(tt) {
        let jt = Object.create(null);
        for (let bt in tt)
          for (let dt of bt.split(" ")) jt[dt] = tt[bt];
        return tt => {
          for (let bt = tt.prop(Wt.group), dt = -1; dt < (bt ? bt.length : 0); dt++) {
            let qt = jt[dt < 0 ? tt.name : bt[dt]];
            if (qt) return qt
          }
        }
      }
    }
    Ct.none = new Ct("", Object.create(null), 0, 8);
    class Jt {
      constructor(tt) {
        this.types = tt;
        for (let jt = 0; jt < tt.length; jt++)
          if (tt[jt].id != jt) throw new RangeError("Node type ids should correspond to array positions when creating a node set")
      }
      extend() {
        let tt = [];
        for (var jt = arguments.length, bt = new Array(jt), dt = 0; dt < jt; dt++) bt[dt] = arguments[dt];
        for (let qt of this.types) {
          let jt = null;
          for (let tt of bt) {
            let bt = tt(qt);
            if (bt) {
              jt || (jt = Object.assign({}, qt.props));
              let tt = bt[1],
                dt = bt[0];
              dt.combine && dt.id in jt && (tt = dt.combine(jt[dt.id], tt)), jt[dt.id] = tt
            }
          }
          tt.push(jt ? new Ct(qt.name, jt, qt.id, qt.flags) : qt)
        }
        return new Jt(tt)
      }
    }
    const Vt = new WeakMap,
      pt = new WeakMap;
    var It;
    ! function(tt) {
      tt[tt.ExcludeBuffers = 1] = "ExcludeBuffers", tt[tt.IncludeAnonymous = 2] = "IncludeAnonymous", tt[tt.IgnoreMounts = 4] = "IgnoreMounts", tt[tt.IgnoreOverlays = 8] = "IgnoreOverlays", tt[tt.EnterBracketed = 16] = "EnterBracketed"
    }(It || (It = {}));
    class Tt {
      constructor(tt, jt, bt, dt, qt) {
        if (this.type = tt, this.children = jt, this.positions = bt, this.length = dt, this.props = null, qt && qt.length) {
          this.props = Object.create(null);
          for (let [tt, jt] of qt) this.props["number" == typeof tt ? tt : tt.id] = jt
        }
      }
      toString() {
        let tt = Dt.get(this);
        if (tt && !tt.overlay) return tt.tree.toString();
        let jt = "";
        for (let bt of this.children) {
          let tt = bt.toString();
          tt && (jt && (jt += ","), jt += tt)
        }
        return this.type.name ? (/\W/.test(this.type.name) && !this.type.isError ? JSON.stringify(this.type.name) : this.type.name) + (jt.length ? "(" + jt + ")" : "") : jt
      }
      cursor() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return new St(this.topNode, tt)
      }
      cursorAt(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          bt = Vt.get(this) || this.topNode,
          dt = new St(bt);
        return dt.moveTo(tt, jt), Vt.set(this, dt._tree), dt
      }
      get topNode() {
        return new zt(this, 0, 0, null)
      }
      resolve(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          bt = it(Vt.get(this) || this.topNode, tt, jt, !1);
        return Vt.set(this, bt), bt
      }
      resolveInner(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          bt = it(pt.get(this) || this.topNode, tt, jt, !0);
        return pt.set(this, bt), bt
      }
      resolveStack(tt) {
        return function(tt, jt, bt) {
          let dt = tt.resolveInner(jt, bt),
            qt = null;
          for (let Kt = dt instanceof zt ? dt : dt.context.parent; Kt; Kt = Kt.parent)
            if (Kt.index < 0) {
              let tt = Kt.parent;
              (qt || (qt = [dt])).push(tt.resolve(jt, bt)), Kt = tt
            } else {
              let tt = Dt.get(Kt.tree);
              if (tt && tt.overlay && tt.overlay[0].from <= jt && tt.overlay[tt.overlay.length - 1].to >= jt) {
                let Wt = new zt(tt.tree, tt.overlay[0].from + Kt.from, -1, Kt);
                (qt || (qt = [dt])).push(it(Wt, jt, bt, !1))
              }
            } return qt ? vt(qt) : dt
        }(this, tt, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0)
      }
      iterate(tt) {
        let {
          enter: jt,
          leave: bt,
          from: dt = 0,
          to: qt = this.length
        } = tt, Kt = tt.mode || 0, Wt = (Kt & It.IncludeAnonymous) > 0;
        for (let Dt = this.cursor(Kt | It.IncludeAnonymous);;) {
          let tt = !1;
          if (Dt.from <= qt && Dt.to >= dt && (!Wt && Dt.type.isAnonymous || !1 !== jt(Dt))) {
            if (Dt.firstChild()) continue;
            tt = !0
          }
          for (; tt && bt && (Wt || !Dt.type.isAnonymous) && bt(Dt), !Dt.nextSibling();) {
            if (!Dt.parent()) return;
            tt = !0
          }
        }
      }
      prop(tt) {
        return tt.perNode ? this.props ? this.props[tt.id] : void 0 : this.type.prop(tt)
      }
      get propValues() {
        let tt = [];
        if (this.props)
          for (let jt in this.props) tt.push([+jt, this.props[jt]]);
        return tt
      }
      balance() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        return this.children.length <= 8 ? this : st(Ct.none, this.children, this.positions, 0, this.children.length, 0, this.length, ((tt, jt, bt) => new Tt(this.type, tt, jt, bt, this.propValues)), tt.makeTree || ((tt, jt, bt) => new Tt(Ct.none, tt, jt, bt)))
      }
      static build(tt) {
        return function(tt) {
          var jt;
          let {
            buffer: bt,
            nodeSet: qt,
            maxBufferLength: Kt = dt,
            reused: Dt = [],
            minRepeatType: Qt = qt.types.length
          } = tt, Ct = Array.isArray(bt) ? new nt(bt, bt.length) : bt, Jt = qt.types, Vt = 0, pt = 0;

          function It(tt, jt, bt, dt, Wt, Tt) {
            let {
              id: nt,
              start: Yt,
              end: Nt,
              size: vt
            } = Ct, Ot = pt, St = Vt;
            if (vt < 0) {
              if (Ct.next(), -1 == vt) {
                let jt = Dt[nt];
                return bt.push(jt), void dt.push(Yt - tt)
              }
              if (-3 == vt) return void(Vt = nt);
              if (-4 == vt) return void(pt = nt);
              throw new RangeError(`Unrecognized record size: ${vt}`)
            }
            let Mt, Ht, ct = Jt[nt],
              mt = Yt - tt;
            if (Nt - Yt <= Kt && (Ht = lt(Ct.pos - jt, Wt))) {
              let jt = new Uint16Array(Ht.size - Ht.skip),
                bt = Ct.pos - Ht.size,
                dt = jt.length;
              for (; Ct.pos > bt;) dt = Bt(Ht.start, jt, dt);
              Mt = new ot(jt, Nt - Ht.start, qt), mt = Ht.start - tt
            } else {
              let tt = Ct.pos - vt;
              Ct.next();
              let jt = [],
                bt = [],
                dt = nt >= Qt ? nt : -1,
                qt = 0,
                Wt = Nt;
              for (; Ct.pos > tt;) dt >= 0 && Ct.id == dt && Ct.size >= 0 ? (Ct.end <= Wt - Kt && (Rt(jt, bt, Yt, qt, Ct.end, Wt, dt, Ot, St), qt = jt.length, Wt = Ct.end), Ct.next()) : Tt > 2500 ? rt(Yt, tt, jt, bt) : It(Yt, tt, jt, bt, dt, Tt + 1);
              if (dt >= 0 && qt > 0 && qt < jt.length && Rt(jt, bt, Yt, qt, Yt, Wt, dt, Ot, St), jt.reverse(), bt.reverse(), dt > -1 && qt > 0) {
                let tt = it(ct, St);
                Mt = st(ct, jt, bt, 0, jt.length, 0, Nt - Yt, tt, tt)
              } else Mt = zt(ct, jt, bt, Nt - Yt, Ot - Nt, St)
            }
            bt.push(Mt), dt.push(mt)
          }

          function rt(tt, jt, bt, dt) {
            let Wt = [],
              Dt = 0,
              Qt = -1;
            for (; Ct.pos > jt;) {
              let {
                id: tt,
                start: jt,
                end: bt,
                size: dt
              } = Ct;
              if (dt > 4) Ct.next();
              else {
                if (Qt > -1 && jt < Qt) break;
                Qt < 0 && (Qt = bt - Kt), Wt.push(tt, jt, bt), Dt++, Ct.next()
              }
            }
            if (Dt) {
              let jt = new Uint16Array(4 * Dt),
                Kt = Wt[Wt.length - 2];
              for (let tt = Wt.length - 3, bt = 0; tt >= 0; tt -= 3) jt[bt++] = Wt[tt], jt[bt++] = Wt[tt + 1] - Kt, jt[bt++] = Wt[tt + 2] - Kt, jt[bt++] = bt;
              bt.push(new ot(jt, Wt[2] - Kt, qt)), dt.push(Kt - tt)
            }
          }

          function it(tt, jt) {
            return (bt, dt, qt) => {
              let Kt, Dt, Qt = 0,
                Ct = bt.length - 1;
              if (Ct >= 0 && (Kt = bt[Ct]) instanceof Tt) {
                if (!Ct && Kt.type == tt && Kt.length == qt) return Kt;
                (Dt = Kt.prop(Wt.lookAhead)) && (Qt = dt[Ct] + Kt.length + Dt)
              }
              return zt(tt, bt, dt, qt, Qt, jt)
            }
          }

          function Rt(tt, jt, bt, dt, Kt, Wt, Dt, Qt, Ct) {
            let Jt = [],
              Vt = [];
            for (; tt.length > dt;) Jt.push(tt.pop()), Vt.push(jt.pop() + bt - Kt);
            tt.push(zt(qt.types[Dt], Jt, Vt, Wt - Kt, Qt - Wt, Ct)), jt.push(Kt - bt)
          }

          function zt(tt, jt, bt, dt, qt, Kt, Dt) {
            if (Kt) {
              let tt = [Wt.contextHash, Kt];
              Dt = Dt ? [tt].concat(Dt) : [tt]
            }
            if (qt > 25) {
              let tt = [Wt.lookAhead, qt];
              Dt = Dt ? [tt].concat(Dt) : [tt]
            }
            return new Tt(tt, jt, bt, dt, Dt)
          }

          function lt(tt, jt) {
            let bt = Ct.fork(),
              dt = 0,
              qt = 0,
              Wt = 0,
              Dt = bt.end - Kt,
              Jt = {
                size: 0,
                start: 0,
                skip: 0
              };
            tt: for (let Kt = bt.pos - tt; bt.pos > Kt;) {
              let tt = bt.size;
              if (bt.id == jt && tt >= 0) {
                Jt.size = dt, Jt.start = qt, Jt.skip = Wt, Wt += 4, dt += 4, bt.next();
                continue
              }
              let Ct = bt.pos - tt;
              if (tt < 0 || Ct < Kt || bt.start < Dt) break;
              let Vt = bt.id >= Qt ? 4 : 0,
                pt = bt.start;
              for (bt.next(); bt.pos > Ct;) {
                if (bt.size < 0) {
                  if (-3 != bt.size && -4 != bt.size) break tt;
                  Vt += 4
                } else bt.id >= Qt && (Vt += 4);
                bt.next()
              }
              qt = pt, dt += tt, Wt += Vt
            }
            return (jt < 0 || dt == tt) && (Jt.size = dt, Jt.start = qt, Jt.skip = Wt), Jt.size > 4 ? Jt : void 0
          }

          function Bt(tt, jt, bt) {
            let {
              id: dt,
              start: qt,
              end: Kt,
              size: Wt
            } = Ct;
            if (Ct.next(), Wt >= 0 && dt < Qt) {
              let Dt = bt;
              if (Wt > 4) {
                let dt = Ct.pos - (Wt - 4);
                for (; Ct.pos > dt;) bt = Bt(tt, jt, bt)
              }
              jt[--bt] = Dt, jt[--bt] = Kt - tt, jt[--bt] = qt - tt, jt[--bt] = dt
            } else - 3 == Wt ? Vt = dt : -4 == Wt && (pt = dt);
            return bt
          }
          let Yt = [],
            Nt = [];
          for (; Ct.pos > 0;) It(tt.start || 0, tt.bufferStart || 0, Yt, Nt, -1, 0);
          let vt = null !== (jt = tt.length) && void 0 !== jt ? jt : Yt.length ? Nt[0] + Yt[0].length : 0;
          return new Tt(Jt[tt.topID], Yt.reverse(), Nt.reverse(), vt)
        }(tt)
      }
    }
    Tt.empty = new Tt(Ct.none, [], [], 0);
    class nt {
      constructor(tt, jt) {
        this.buffer = tt, this.index = jt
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
        return new nt(this.buffer, this.index)
      }
    }
    class ot {
      constructor(tt, jt, bt) {
        this.buffer = tt, this.length = jt, this.set = bt
      }
      get type() {
        return Ct.none
      }
      toString() {
        let tt = [];
        for (let jt = 0; jt < this.buffer.length;) tt.push(this.childString(jt)), jt = this.buffer[jt + 3];
        return tt.join(",")
      }
      childString(tt) {
        let jt = this.buffer[tt],
          bt = this.buffer[tt + 3],
          dt = this.set.types[jt],
          qt = dt.name;
        if (/\W/.test(qt) && !dt.isError && (qt = JSON.stringify(qt)), bt == (tt += 4)) return qt;
        let Kt = [];
        for (; tt < bt;) Kt.push(this.childString(tt)), tt = this.buffer[tt + 3];
        return qt + "(" + Kt.join(",") + ")"
      }
      findChild(tt, jt, bt, dt, qt) {
        let {
          buffer: Kt
        } = this, Wt = -1;
        for (let Dt = tt; Dt != jt && !(rt(qt, dt, Kt[Dt + 1], Kt[Dt + 2]) && (Wt = Dt, bt > 0)); Dt = Kt[Dt + 3]);
        return Wt
      }
      slice(tt, jt, bt) {
        let dt = this.buffer,
          qt = new Uint16Array(jt - tt),
          Kt = 0;
        for (let Wt = tt, Dt = 0; Wt < jt;) {
          qt[Dt++] = dt[Wt++], qt[Dt++] = dt[Wt++] - bt;
          let jt = qt[Dt++] = dt[Wt++] - bt;
          qt[Dt++] = dt[Wt++] - tt, Kt = Math.max(Kt, jt)
        }
        return new ot(qt, Kt, this.set)
      }
    }

    function rt(tt, jt, bt, dt) {
      switch (tt) {
        case -2:
          return bt < jt;
        case -1:
          return dt >= jt && bt < jt;
        case 0:
          return bt < jt && dt > jt;
        case 1:
          return bt <= jt && dt > jt;
        case 2:
          return dt > jt;
        case 4:
          return !0
      }
    }

    function it(tt, jt, bt, dt) {
      for (var qt; tt.from == tt.to || (bt < 1 ? tt.from >= jt : tt.from > jt) || (bt > -1 ? tt.to <= jt : tt.to < jt);) {
        let jt = !dt && tt instanceof zt && tt.index < 0 ? null : tt.parent;
        if (!jt) return tt;
        tt = jt
      }
      let Kt = dt ? 0 : It.IgnoreOverlays;
      if (dt)
        for (let Wt = tt, Dt = Wt.parent; Dt; Wt = Dt, Dt = Wt.parent) Wt instanceof zt && Wt.index < 0 && (null === (qt = Dt.enter(jt, bt, Kt)) || void 0 === qt ? void 0 : qt.from) != Wt.from && (tt = Dt);
      for (;;) {
        let dt = tt.enter(jt, bt, Kt);
        if (!dt) return tt;
        tt = dt
      }
    }
    class Rt {
      cursor() {
        return new St(this, arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0)
      }
      getChild(tt) {
        let jt = lt(this, tt, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null);
        return jt.length ? jt[0] : null
      }
      getChildren(tt) {
        return lt(this, tt, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
      }
      resolve(tt) {
        return it(this, tt, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0, !1)
      }
      resolveInner(tt) {
        return it(this, tt, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0, !0)
      }
      matchContext(tt) {
        return Bt(this.parent, tt)
      }
      enterUnfinishedNodesBefore(tt) {
        let jt = this.childBefore(tt),
          bt = this;
        for (; jt;) {
          let tt = jt.lastChild;
          if (!tt || tt.to != jt.to) break;
          tt.type.isError && tt.from == tt.to ? (bt = jt, jt = tt.prevSibling) : jt = tt
        }
        return bt
      }
      get node() {
        return this
      }
      get next() {
        return this.parent
      }
    }
    class zt extends Rt {
      constructor(tt, jt, bt, dt) {
        super(), this._tree = tt, this.from = jt, this.index = bt, this._parent = dt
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
      nextChild(tt, jt, bt, dt) {
        let qt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
        for (let Kt = this;;) {
          for (let {
              children: Wt,
              positions: Qt
            } = Kt._tree, Ct = jt > 0 ? Wt.length : -1; tt != Ct; tt += jt) {
            let Ct, Jt = Wt[tt],
              Vt = Qt[tt] + Kt.from;
            if (qt & It.EnterBracketed && Jt instanceof Tt && (Ct = Dt.get(Jt)) && !Ct.overlay && Ct.bracketed && bt >= Vt && bt <= Vt + Jt.length || rt(dt, bt, Vt, Vt + Jt.length))
              if (Jt instanceof ot) {
                if (qt & It.ExcludeBuffers) continue;
                let Wt = Jt.findChild(0, Jt.buffer.length, jt, bt - Vt, dt);
                if (Wt > -1) return new Nt(new Yt(Kt, Jt, tt, Vt), null, Wt)
              } else if (qt & It.IncludeAnonymous || !Jt.type.isAnonymous || Mt(Jt)) {
              let Wt;
              if (!(qt & It.IgnoreMounts) && (Wt = Dt.get(Jt)) && !Wt.overlay) return new zt(Wt.tree, Vt, tt, Kt);
              let Qt = new zt(Jt, Vt, tt, Kt);
              return qt & It.IncludeAnonymous || !Qt.type.isAnonymous ? Qt : Qt.nextChild(jt < 0 ? Jt.children.length - 1 : 0, jt, bt, dt, qt)
            }
          }
          if (qt & It.IncludeAnonymous || !Kt.type.isAnonymous) return null;
          if (tt = Kt.index >= 0 ? Kt.index + jt : jt < 0 ? -1 : Kt._parent._tree.children.length, Kt = Kt._parent, !Kt) return null
        }
      }
      get firstChild() {
        return this.nextChild(0, 1, 0, 4)
      }
      get lastChild() {
        return this.nextChild(this._tree.children.length - 1, -1, 0, 4)
      }
      childAfter(tt) {
        return this.nextChild(0, 1, tt, 2)
      }
      childBefore(tt) {
        return this.nextChild(this._tree.children.length - 1, -1, tt, -2)
      }
      prop(tt) {
        return this._tree.prop(tt)
      }
      enter(tt, jt) {
        let bt, dt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        if (!(dt & It.IgnoreOverlays) && (bt = Dt.get(this._tree)) && bt.overlay) {
          let qt = tt - this.from,
            Kt = dt & It.EnterBracketed && bt.bracketed;
          for (let {
              from: tt,
              to: dt
            }
            of bt.overlay)
            if ((jt > 0 || Kt ? tt <= qt : tt < qt) && (jt < 0 || Kt ? dt >= qt : dt > qt)) return new zt(bt.tree, bt.overlay[0].from + this.from, -1, this)
        }
        return this.nextChild(0, 1, tt, jt, dt)
      }
      nextSignificantParent() {
        let tt = this;
        for (; tt.type.isAnonymous && tt._parent;) tt = tt._parent;
        return tt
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

    function lt(tt, jt, bt, dt) {
      let qt = tt.cursor(),
        Kt = [];
      if (!qt.firstChild()) return Kt;
      if (null != bt)
        for (let Wt = !1; !Wt;)
          if (Wt = qt.type.is(bt), !qt.nextSibling()) return Kt;
      for (;;) {
        if (null != dt && qt.type.is(dt)) return Kt;
        if (qt.type.is(jt) && Kt.push(qt.node), !qt.nextSibling()) return null == dt ? Kt : []
      }
    }

    function Bt(tt, jt) {
      let bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : jt.length - 1;
      for (let dt = tt; bt >= 0; dt = dt.parent) {
        if (!dt) return !1;
        if (!dt.type.isAnonymous) {
          if (jt[bt] && jt[bt] != dt.name) return !1;
          bt--
        }
      }
      return !0
    }
    class Yt {
      constructor(tt, jt, bt, dt) {
        this.parent = tt, this.buffer = jt, this.index = bt, this.start = dt
      }
    }
    class Nt extends Rt {
      get name() {
        return this.type.name
      }
      get from() {
        return this.context.start + this.context.buffer.buffer[this.index + 1]
      }
      get to() {
        return this.context.start + this.context.buffer.buffer[this.index + 2]
      }
      constructor(tt, jt, bt) {
        super(), this.context = tt, this._parent = jt, this.index = bt, this.type = tt.buffer.set.types[tt.buffer.buffer[bt]]
      }
      child(tt, jt, bt) {
        let {
          buffer: dt
        } = this.context, qt = dt.findChild(this.index + 4, dt.buffer[this.index + 3], tt, jt - this.context.start, bt);
        return qt < 0 ? null : new Nt(this.context, this, qt)
      }
      get firstChild() {
        return this.child(1, 0, 4)
      }
      get lastChild() {
        return this.child(-1, 0, 4)
      }
      childAfter(tt) {
        return this.child(1, tt, 2)
      }
      childBefore(tt) {
        return this.child(-1, tt, -2)
      }
      prop(tt) {
        return this.type.prop(tt)
      }
      enter(tt, jt) {
        if ((arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0) & It.ExcludeBuffers) return null;
        let {
          buffer: bt
        } = this.context, dt = bt.findChild(this.index + 4, bt.buffer[this.index + 3], jt > 0 ? 1 : -1, tt - this.context.start, jt);
        return dt < 0 ? null : new Nt(this.context, this, dt)
      }
      get parent() {
        return this._parent || this.context.parent.nextSignificantParent()
      }
      externalSibling(tt) {
        return this._parent ? null : this.context.parent.nextChild(this.context.index + tt, tt, 0, 4)
      }
      get nextSibling() {
        let {
          buffer: tt
        } = this.context, jt = tt.buffer[this.index + 3];
        return jt < (this._parent ? tt.buffer[this._parent.index + 3] : tt.buffer.length) ? new Nt(this.context, this._parent, jt) : this.externalSibling(1)
      }
      get prevSibling() {
        let {
          buffer: tt
        } = this.context, jt = this._parent ? this._parent.index + 4 : 0;
        return this.index == jt ? this.externalSibling(-1) : new Nt(this.context, this._parent, tt.findChild(jt, this.index, -1, 0, 4))
      }
      get tree() {
        return null
      }
      toTree() {
        let tt = [],
          jt = [],
          {
            buffer: bt
          } = this.context,
          dt = this.index + 4,
          qt = bt.buffer[this.index + 3];
        if (qt > dt) {
          let Kt = bt.buffer[this.index + 1];
          tt.push(bt.slice(dt, qt, Kt)), jt.push(0)
        }
        return new Tt(this.type, tt, jt, this.to - this.from)
      }
      toString() {
        return this.context.buffer.childString(this.index)
      }
    }

    function vt(tt) {
      if (!tt.length) return null;
      let jt = 0,
        bt = tt[0];
      for (let Kt = 1; Kt < tt.length; Kt++) {
        let dt = tt[Kt];
        (dt.from > bt.from || dt.to < bt.to) && (bt = dt, jt = Kt)
      }
      let dt = bt instanceof zt && bt.index < 0 ? null : bt.parent,
        qt = tt.slice();
      return dt ? qt[jt] = dt : qt.splice(jt, 1), new Ot(qt, bt)
    }
    class Ot {
      constructor(tt, jt) {
        this.heads = tt, this.node = jt
      }
      get next() {
        return vt(this.heads)
      }
    }
    class St {
      get name() {
        return this.type.name
      }
      constructor(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (this.buffer = null, this.stack = [], this.index = 0, this.bufferNode = null, this.mode = jt & ~It.EnterBracketed, tt instanceof zt) this.yieldNode(tt);
        else {
          this._tree = tt.context.parent, this.buffer = tt.context;
          for (let jt = tt._parent; jt; jt = jt._parent) this.stack.unshift(jt.index);
          this.bufferNode = tt, this.yieldBuf(tt.index)
        }
      }
      yieldNode(tt) {
        return !!tt && (this._tree = tt, this.type = tt.type, this.from = tt.from, this.to = tt.to, !0)
      }
      yieldBuf(tt, jt) {
        this.index = tt;
        let {
          start: bt,
          buffer: dt
        } = this.buffer;
        return this.type = jt || dt.set.types[dt.buffer[tt]], this.from = bt + dt.buffer[tt + 1], this.to = bt + dt.buffer[tt + 2], !0
      }
      yield(tt) {
        return !!tt && (tt instanceof zt ? (this.buffer = null, this.yieldNode(tt)) : (this.buffer = tt.context, this.yieldBuf(tt.index, tt.type)))
      }
      toString() {
        return this.buffer ? this.buffer.buffer.childString(this.index) : this._tree.toString()
      }
      enterChild(tt, jt, bt) {
        if (!this.buffer) return this.yield(this._tree.nextChild(tt < 0 ? this._tree._tree.children.length - 1 : 0, tt, jt, bt, this.mode));
        let {
          buffer: dt
        } = this.buffer, qt = dt.findChild(this.index + 4, dt.buffer[this.index + 3], tt, jt - this.buffer.start, bt);
        return !(qt < 0) && (this.stack.push(this.index), this.yieldBuf(qt))
      }
      firstChild() {
        return this.enterChild(1, 0, 4)
      }
      lastChild() {
        return this.enterChild(-1, 0, 4)
      }
      childAfter(tt) {
        return this.enterChild(1, tt, 2)
      }
      childBefore(tt) {
        return this.enterChild(-1, tt, -2)
      }
      enter(tt, jt) {
        let bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.mode;
        return this.buffer ? !(bt & It.ExcludeBuffers) && this.enterChild(1, tt, jt) : this.yield(this._tree.enter(tt, jt, bt))
      }
      parent() {
        if (!this.buffer) return this.yieldNode(this.mode & It.IncludeAnonymous ? this._tree._parent : this._tree.parent);
        if (this.stack.length) return this.yieldBuf(this.stack.pop());
        let tt = this.mode & It.IncludeAnonymous ? this.buffer.parent : this.buffer.parent.nextSignificantParent();
        return this.buffer = null, this.yieldNode(tt)
      }
      sibling(tt) {
        if (!this.buffer) return !!this._tree._parent && this.yield(this._tree.index < 0 ? null : this._tree._parent.nextChild(this._tree.index + tt, tt, 0, 4, this.mode));
        let {
          buffer: jt
        } = this.buffer, bt = this.stack.length - 1;
        if (tt < 0) {
          let tt = bt < 0 ? 0 : this.stack[bt] + 4;
          if (this.index != tt) return this.yieldBuf(jt.findChild(tt, this.index, -1, 0, 4))
        } else {
          let tt = jt.buffer[this.index + 3];
          if (tt < (bt < 0 ? jt.buffer.length : jt.buffer[this.stack[bt] + 3])) return this.yieldBuf(tt)
        }
        return bt < 0 && this.yield(this.buffer.parent.nextChild(this.buffer.index + tt, tt, 0, 4, this.mode))
      }
      nextSibling() {
        return this.sibling(1)
      }
      prevSibling() {
        return this.sibling(-1)
      }
      atLastNode(tt) {
        let jt, bt, {
          buffer: dt
        } = this;
        if (dt) {
          if (tt > 0) {
            if (this.index < dt.buffer.buffer.length) return !1
          } else
            for (let tt = 0; tt < this.index; tt++)
              if (dt.buffer.buffer[tt + 3] < this.index) return !1;
          ({
            index: jt,
            parent: bt
          } = dt)
        } else({
          index: jt,
          _parent: bt
        } = this._tree);
        for (; bt;
          ({
            index: jt,
            _parent: bt
          } = bt))
          if (jt > -1)
            for (let dt = jt + tt, qt = tt < 0 ? -1 : bt._tree.children.length; dt != qt; dt += tt) {
              let tt = bt._tree.children[dt];
              if (this.mode & It.IncludeAnonymous || tt instanceof ot || !tt.type.isAnonymous || Mt(tt)) return !1
            }
        return !0
      }
      move(tt, jt) {
        if (jt && this.enterChild(tt, 0, 4)) return !0;
        for (;;) {
          if (this.sibling(tt)) return !0;
          if (this.atLastNode(tt) || !this.parent()) return !1
        }
      }
      next() {
        let tt = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return this.move(1, tt)
      }
      prev() {
        let tt = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return this.move(-1, tt)
      }
      moveTo(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        for (;
          (this.from == this.to || (jt < 1 ? this.from >= tt : this.from > tt) || (jt > -1 ? this.to <= tt : this.to < tt)) && this.parent(););
        for (; this.enterChild(1, tt, jt););
        return this
      }
      get node() {
        if (!this.buffer) return this._tree;
        let tt = this.bufferNode,
          jt = null,
          bt = 0;
        if (tt && tt.context == this.buffer) tt: for (let dt = this.index, qt = this.stack.length; qt >= 0;) {
          for (let Kt = tt; Kt; Kt = Kt._parent)
            if (Kt.index == dt) {
              if (dt == this.index) return Kt;
              jt = Kt, bt = qt + 1;
              break tt
            } dt = this.stack[--qt]
        }
        for (let dt = bt; dt < this.stack.length; dt++) jt = new Nt(this.buffer, jt, this.stack[dt]);
        return this.bufferNode = new Nt(this.buffer, jt, this.index)
      }
      get tree() {
        return this.buffer ? null : this._tree._tree
      }
      iterate(tt, jt) {
        for (let bt = 0;;) {
          let dt = !1;
          if (this.type.isAnonymous || !1 !== tt(this)) {
            if (this.firstChild()) {
              bt++;
              continue
            }
            this.type.isAnonymous || (dt = !0)
          }
          for (;;) {
            if (dt && jt && jt(this), dt = this.type.isAnonymous, !bt) return;
            if (this.nextSibling()) break;
            this.parent(), bt--, dt = !0
          }
        }
      }
      matchContext(tt) {
        if (!this.buffer) return Bt(this.node.parent, tt);
        let {
          buffer: jt
        } = this.buffer, {
          types: bt
        } = jt.set;
        for (let dt = tt.length - 1, qt = this.stack.length - 1; dt >= 0; qt--) {
          if (qt < 0) return Bt(this._tree, tt, dt);
          let Kt = bt[jt.buffer[this.stack[qt]]];
          if (!Kt.isAnonymous) {
            if (tt[dt] && tt[dt] != Kt.name) return !1;
            dt--
          }
        }
        return !0
      }
    }

    function Mt(tt) {
      return tt.children.some((tt => tt instanceof ot || !tt.type.isAnonymous || Mt(tt)))
    }
    const Ht = new WeakMap;

    function ct(tt, jt) {
      if (!tt.isAnonymous || jt instanceof ot || jt.type != tt) return 1;
      let bt = Ht.get(jt);
      if (null == bt) {
        bt = 1;
        for (let dt of jt.children) {
          if (dt.type != tt || !(dt instanceof Tt)) {
            bt = 1;
            break
          }
          bt += ct(tt, dt)
        }
        Ht.set(jt, bt)
      }
      return bt
    }

    function st(tt, jt, bt, dt, qt, Kt, Wt, Dt, Qt) {
      let Ct = 0;
      for (let It = dt; It < qt; It++) Ct += ct(tt, jt[It]);
      let Jt = Math.ceil(1.5 * Ct / 8),
        Vt = [],
        pt = [];
      return function jt(bt, dt, qt, Wt, Dt) {
        for (let Ct = qt; Ct < Wt;) {
          let qt = Ct,
            It = dt[Ct],
            Tt = ct(tt, bt[Ct]);
          for (Ct++; Ct < Wt; Ct++) {
            let jt = ct(tt, bt[Ct]);
            if (Tt + jt >= Jt) break;
            Tt += jt
          }
          if (Ct == qt + 1) {
            if (Tt > Jt) {
              let tt = bt[qt];
              jt(tt.children, tt.positions, 0, tt.children.length, dt[qt] + Dt);
              continue
            }
            Vt.push(bt[qt])
          } else {
            let jt = dt[Ct - 1] + bt[Ct - 1].length - It;
            Vt.push(st(tt, bt, dt, qt, Ct, It, jt, null, Qt))
          }
          pt.push(It + Dt - Kt)
        }
      }(jt, bt, dt, qt, 0), (Dt || Qt)(Vt, pt, Wt)
    }
    class mt {
      constructor() {
        this.map = new WeakMap
      }
      setBuffer(tt, jt, bt) {
        let dt = this.map.get(tt);
        dt || this.map.set(tt, dt = new Map), dt.set(jt, bt)
      }
      getBuffer(tt, jt) {
        let bt = this.map.get(tt);
        return bt && bt.get(jt)
      }
      set(tt, jt) {
        tt instanceof Nt ? this.setBuffer(tt.context.buffer, tt.index, jt) : tt instanceof zt && this.map.set(tt.tree, jt)
      }
      get(tt) {
        return tt instanceof Nt ? this.getBuffer(tt.context.buffer, tt.index) : tt instanceof zt ? this.map.get(tt.tree) : void 0
      }
      cursorSet(tt, jt) {
        tt.buffer ? this.setBuffer(tt.buffer.buffer, tt.index, jt) : this.map.set(tt.tree, jt)
      }
      cursorGet(tt) {
        return tt.buffer ? this.getBuffer(tt.buffer.buffer, tt.index) : this.map.get(tt.tree)
      }
    }
    class et {
      constructor(tt, jt, bt, dt) {
        let qt = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          Kt = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        this.from = tt, this.to = jt, this.tree = bt, this.offset = dt, this.open = (qt ? 1 : 0) | (Kt ? 2 : 0)
      }
      get openStart() {
        return (1 & this.open) > 0
      }
      get openEnd() {
        return (2 & this.open) > 0
      }
      static addTree(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
          bt = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          dt = [new et(0, tt.length, tt, 0, !1, bt)];
        for (let qt of jt) qt.to > tt.length && dt.push(qt);
        return dt
      }
      static applyChanges(tt, jt) {
        let bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 128;
        if (!jt.length) return tt;
        let dt = [],
          qt = 1,
          Kt = tt.length ? tt[0] : null;
        for (let Wt = 0, Dt = 0, Qt = 0;; Wt++) {
          let Ct = Wt < jt.length ? jt[Wt] : null,
            Jt = Ct ? Ct.fromA : 1e9;
          if (Jt - Dt >= bt)
            for (; Kt && Kt.from < Jt;) {
              let jt = Kt;
              if (Dt >= jt.from || Jt <= jt.to || Qt) {
                let tt = Math.max(jt.from, Dt) - Qt,
                  bt = Math.min(jt.to, Jt) - Qt;
                jt = tt >= bt ? null : new et(tt, bt, jt.tree, jt.offset + Qt, Wt > 0, !!Ct)
              }
              if (jt && dt.push(jt), Kt.to > Jt) break;
              Kt = qt < tt.length ? tt[qt++] : null
            }
          if (!Ct) break;
          Dt = Ct.toA, Qt = Ct.toA - Ct.toB
        }
        return dt
      }
    }
    class Ut {
      startParse(tt, jt, bt) {
        return "string" == typeof tt && (tt = new Gt(tt)), bt = bt ? bt.length ? bt.map((tt => new Kt(tt.from, tt.to))) : [new Kt(0, 0)] : [new Kt(0, tt.length)], this.createParse(tt, jt || [], bt)
      }
      parse(tt, jt, bt) {
        let dt = this.startParse(tt, jt, bt);
        for (;;) {
          let tt = dt.advance();
          if (tt) return tt
        }
      }
    }
    class Gt {
      constructor(tt) {
        this.string = tt
      }
      get length() {
        return this.string.length
      }
      chunk(tt) {
        return this.string.slice(tt)
      }
      get lineChunks() {
        return !1
      }
      read(tt, jt) {
        return this.string.slice(tt, jt)
      }
    }
    new Wt({
      perNode: !0
    })
  },
  53750: (tt, jt, bt) => {
    bt.d(jt, {
      b: () => pt,
      e: () => Qt,
      f: () => Vt,
      g: () => Ht
    });
    var dt = bt(53748);
    let qt = 0;
    class Kt {
      constructor(tt, jt, bt, dt) {
        this.name = tt, this.set = jt, this.base = bt, this.modified = dt, this.id = qt++
      }
      toString() {
        let {
          name: tt
        } = this;
        for (let jt of this.modified) jt.name && (tt = `${jt.name}(${tt})`);
        return tt
      }
      static define(tt, jt) {
        let bt = "string" == typeof tt ? tt : "?";
        if (tt instanceof Kt && (jt = tt), null === jt || void 0 === jt ? void 0 : jt.base) throw new Error("Can not derive from a modified tag");
        let dt = new Kt(bt, [], null, []);
        if (dt.set.push(dt), jt)
          for (let qt of jt.set) dt.set.push(qt);
        return dt
      }
      static defineModifier(tt) {
        let jt = new Dt(tt);
        return tt => tt.modified.indexOf(jt) > -1 ? tt : Dt.get(tt.base || tt, tt.modified.concat(jt).sort(((tt, jt) => tt.id - jt.id)))
      }
    }
    let Wt = 0;
    class Dt {
      constructor(tt) {
        this.name = tt, this.instances = [], this.id = Wt++
      }
      static get(tt, jt) {
        if (!jt.length) return tt;
        let bt = jt[0].instances.find((bt => {
          return bt.base == tt && (dt = jt, qt = bt.modified, dt.length == qt.length && dt.every(((tt, jt) => tt == qt[jt])));
          var dt, qt
        }));
        if (bt) return bt;
        let dt = [],
          qt = new Kt(tt.name, dt, tt, jt);
        for (let Kt of jt) Kt.instances.push(qt);
        let Wt = function(tt) {
          let jt = [
            []
          ];
          for (let bt = 0; bt < tt.length; bt++)
            for (let dt = 0, qt = jt.length; dt < qt; dt++) jt.push(jt[dt].concat(tt[bt]));
          return jt.sort(((tt, jt) => jt.length - tt.length))
        }(jt);
        for (let Kt of tt.set)
          if (!Kt.modified.length)
            for (let tt of Wt) dt.push(Dt.get(Kt, tt));
        return qt
      }
    }

    function Qt(tt) {
      let jt = Object.create(null);
      for (let bt in tt) {
        let dt = tt[bt];
        Array.isArray(dt) || (dt = [dt]);
        for (let tt of bt.split(" "))
          if (tt) {
            let bt = [],
              qt = 2,
              Kt = tt;
            for (let jt = 0;;) {
              if ("..." == Kt && jt > 0 && jt + 3 == tt.length) {
                qt = 1;
                break
              }
              let dt = /^"(?:[^"\\]|\\.)*?"|[^\/!]+/.exec(Kt);
              if (!dt) throw new RangeError("Invalid path: " + tt);
              if (bt.push("*" == dt[0] ? "" : '"' == dt[0][0] ? JSON.parse(dt[0]) : dt[0]), jt += dt[0].length, jt == tt.length) break;
              let Wt = tt[jt++];
              if (jt == tt.length && "!" == Wt) {
                qt = 0;
                break
              }
              if ("/" != Wt) throw new RangeError("Invalid path: " + tt);
              Kt = tt.slice(jt)
            }
            let Wt = bt.length - 1,
              Dt = bt[Wt];
            if (!Dt) throw new RangeError("Invalid path: " + tt);
            let Qt = new Jt(dt, qt, Wt > 0 ? bt.slice(0, Wt) : null);
            jt[Dt] = Qt.sort(jt[Dt])
          }
      }
      return Ct.add(jt)
    }
    const Ct = new dt.k({
      combine(tt, jt) {
        let bt, dt, qt;
        for (; tt || jt;) {
          if (!tt || jt && tt.depth >= jt.depth ? (qt = jt, jt = jt.next) : (qt = tt, tt = tt.next), bt && bt.mode == qt.mode && !qt.context && !bt.context) continue;
          let Kt = new Jt(qt.tags, qt.mode, qt.context);
          bt ? bt.next = Kt : dt = Kt, bt = Kt
        }
        return dt
      }
    });
    class Jt {
      constructor(tt, jt, bt, dt) {
        this.tags = tt, this.mode = jt, this.context = bt, this.next = dt
      }
      get opaque() {
        return 0 == this.mode
      }
      get inherit() {
        return 1 == this.mode
      }
      sort(tt) {
        return !tt || tt.depth < this.depth ? (this.next = tt, this) : (tt.next = this.sort(tt.next), tt)
      }
      get depth() {
        return this.context ? this.context.length : 0
      }
    }

    function Vt(tt, jt) {
      let bt = Object.create(null);
      for (let Kt of tt)
        if (Array.isArray(Kt.tag))
          for (let tt of Kt.tag) bt[tt.id] = Kt.class;
        else bt[Kt.tag.id] = Kt.class;
      let {
        scope: dt,
        all: qt = null
      } = jt || {};
      return {
        style: tt => {
          let jt = qt;
          for (let dt of tt)
            for (let tt of dt.set) {
              let dt = bt[tt.id];
              if (dt) {
                jt = jt ? jt + " " + dt : dt;
                break
              }
            }
          return jt
        },
        scope: dt
      }
    }

    function pt(tt, jt, bt) {
      let dt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        qt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : tt.length,
        Kt = new It(dt, Array.isArray(jt) ? jt : [jt], bt);
      Kt.highlightRange(tt.cursor(), dt, qt, "", Kt.highlighters), Kt.flush(qt)
    }
    Jt.empty = new Jt([], 2, null);
    class It {
      constructor(tt, jt, bt) {
        this.at = tt, this.highlighters = jt, this.span = bt, this.class = ""
      }
      startSpan(tt, jt) {
        jt != this.class && (this.flush(tt), tt > this.at && (this.at = tt), this.class = jt)
      }
      flush(tt) {
        tt > this.at && this.class && this.span(this.at, tt, this.class)
      }
      highlightRange(tt, jt, bt, qt, Kt) {
        let {
          type: Wt,
          from: Dt,
          to: Qt
        } = tt;
        if (Dt >= bt || Qt <= jt) return;
        Wt.isTop && (Kt = this.highlighters.filter((tt => !tt.scope || tt.scope(Wt))));
        let Vt = qt,
          pt = function(tt) {
            let jt = tt.type.prop(Ct);
            for (; jt && jt.context && !tt.matchContext(jt.context);) jt = jt.next;
            return jt || null
          }(tt) || Jt.empty,
          It = function(tt, jt) {
            let bt = null;
            for (let dt of tt) {
              let tt = dt.style(jt);
              tt && (bt = bt ? bt + " " + tt : tt)
            }
            return bt
          }(Kt, pt.tags);
        if (It && (Vt && (Vt += " "), Vt += It, 1 == pt.mode && (qt += (qt ? " " : "") + It)), this.startSpan(Math.max(jt, Dt), Vt), pt.opaque) return;
        let Tt = tt.tree && tt.tree.prop(dt.k.mounted);
        if (Tt && Tt.overlay) {
          let dt = tt.node.enter(Tt.overlay[0].from + Dt, 1),
            Wt = this.highlighters.filter((tt => !tt.scope || tt.scope(Tt.tree.type))),
            Ct = tt.firstChild();
          for (let Jt = 0, pt = Dt;; Jt++) {
            let It = Jt < Tt.overlay.length ? Tt.overlay[Jt] : null,
              nt = It ? It.from + Dt : Qt,
              ot = Math.max(jt, pt),
              rt = Math.min(bt, nt);
            if (ot < rt && Ct)
              for (; tt.from < rt && (this.highlightRange(tt, ot, rt, qt, Kt), this.startSpan(Math.min(rt, tt.to), Vt), !(tt.to >= nt) && tt.nextSibling()););
            if (!It || nt > bt) break;
            pt = It.to + Dt, pt > jt && (this.highlightRange(dt.cursor(), Math.max(jt, It.from + Dt), Math.min(bt, pt), "", Wt), this.startSpan(Math.min(bt, pt), Vt))
          }
          Ct && tt.parent()
        } else if (tt.firstChild()) {
          Tt && (qt = "");
          do {
            if (!(tt.to <= jt)) {
              if (tt.from >= bt) break;
              this.highlightRange(tt, jt, bt, qt, Kt), this.startSpan(Math.min(bt, tt.to), Vt)
            }
          } while (tt.nextSibling());
          tt.parent()
        }
      }
    }
    const Tt = Kt.define,
      nt = Tt(),
      ot = Tt(),
      rt = Tt(ot),
      it = Tt(ot),
      Rt = Tt(),
      zt = Tt(Rt),
      lt = Tt(Rt),
      Bt = Tt(),
      Yt = Tt(Bt),
      Nt = Tt(),
      vt = Tt(),
      Ot = Tt(),
      St = Tt(Ot),
      Mt = Tt(),
      Ht = {
        comment: nt,
        lineComment: Tt(nt),
        blockComment: Tt(nt),
        docComment: Tt(nt),
        name: ot,
        variableName: Tt(ot),
        typeName: rt,
        tagName: Tt(rt),
        propertyName: it,
        attributeName: Tt(it),
        className: Tt(ot),
        labelName: Tt(ot),
        namespace: Tt(ot),
        macroName: Tt(ot),
        literal: Rt,
        string: zt,
        docString: Tt(zt),
        character: Tt(zt),
        attributeValue: Tt(zt),
        number: lt,
        integer: Tt(lt),
        float: Tt(lt),
        bool: Tt(Rt),
        regexp: Tt(Rt),
        escape: Tt(Rt),
        color: Tt(Rt),
        url: Tt(Rt),
        keyword: Nt,
        self: Tt(Nt),
        null: Tt(Nt),
        atom: Tt(Nt),
        unit: Tt(Nt),
        modifier: Tt(Nt),
        operatorKeyword: Tt(Nt),
        controlKeyword: Tt(Nt),
        definitionKeyword: Tt(Nt),
        moduleKeyword: Tt(Nt),
        operator: vt,
        derefOperator: Tt(vt),
        arithmeticOperator: Tt(vt),
        logicOperator: Tt(vt),
        bitwiseOperator: Tt(vt),
        compareOperator: Tt(vt),
        updateOperator: Tt(vt),
        definitionOperator: Tt(vt),
        typeOperator: Tt(vt),
        controlOperator: Tt(vt),
        punctuation: Ot,
        separator: Tt(Ot),
        bracket: St,
        angleBracket: Tt(St),
        squareBracket: Tt(St),
        paren: Tt(St),
        brace: Tt(St),
        content: Bt,
        heading: Yt,
        heading1: Tt(Yt),
        heading2: Tt(Yt),
        heading3: Tt(Yt),
        heading4: Tt(Yt),
        heading5: Tt(Yt),
        heading6: Tt(Yt),
        contentSeparator: Tt(Bt),
        list: Tt(Bt),
        quote: Tt(Bt),
        emphasis: Tt(Bt),
        strong: Tt(Bt),
        link: Tt(Bt),
        monospace: Tt(Bt),
        strikethrough: Tt(Bt),
        inserted: Tt(),
        deleted: Tt(),
        changed: Tt(),
        invalid: Tt(),
        meta: Mt,
        documentMeta: Tt(Mt),
        annotation: Tt(Mt),
        processingInstruction: Tt(Mt),
        definition: Kt.defineModifier("definition"),
        constant: Kt.defineModifier("constant"),
        function: Kt.defineModifier("function"),
        standard: Kt.defineModifier("standard"),
        local: Kt.defineModifier("local"),
        special: Kt.defineModifier("special")
      };
    for (let ct in Ht) {
      let tt = Ht[ct];
      tt instanceof Kt && (tt.name = ct)
    }
    Vt([{
      tag: Ht.link,
      class: "tok-link"
    }, {
      tag: Ht.heading,
      class: "tok-heading"
    }, {
      tag: Ht.emphasis,
      class: "tok-emphasis"
    }, {
      tag: Ht.strong,
      class: "tok-strong"
    }, {
      tag: Ht.keyword,
      class: "tok-keyword"
    }, {
      tag: Ht.atom,
      class: "tok-atom"
    }, {
      tag: Ht.bool,
      class: "tok-bool"
    }, {
      tag: Ht.url,
      class: "tok-url"
    }, {
      tag: Ht.labelName,
      class: "tok-labelName"
    }, {
      tag: Ht.inserted,
      class: "tok-inserted"
    }, {
      tag: Ht.deleted,
      class: "tok-deleted"
    }, {
      tag: Ht.literal,
      class: "tok-literal"
    }, {
      tag: Ht.string,
      class: "tok-string"
    }, {
      tag: Ht.number,
      class: "tok-number"
    }, {
      tag: [Ht.regexp, Ht.escape, Ht.special(Ht.string)],
      class: "tok-string2"
    }, {
      tag: Ht.variableName,
      class: "tok-variableName"
    }, {
      tag: Ht.local(Ht.variableName),
      class: "tok-variableName tok-local"
    }, {
      tag: Ht.definition(Ht.variableName),
      class: "tok-variableName tok-definition"
    }, {
      tag: Ht.special(Ht.variableName),
      class: "tok-variableName2"
    }, {
      tag: Ht.definition(Ht.propertyName),
      class: "tok-propertyName tok-definition"
    }, {
      tag: Ht.typeName,
      class: "tok-typeName"
    }, {
      tag: Ht.namespace,
      class: "tok-namespace"
    }, {
      tag: Ht.className,
      class: "tok-className"
    }, {
      tag: Ht.macroName,
      class: "tok-macroName"
    }, {
      tag: Ht.propertyName,
      class: "tok-propertyName"
    }, {
      tag: Ht.operator,
      class: "tok-operator"
    }, {
      tag: Ht.comment,
      class: "tok-comment"
    }, {
      tag: Ht.meta,
      class: "tok-meta"
    }, {
      tag: Ht.invalid,
      class: "tok-invalid"
    }, {
      tag: Ht.punctuation,
      class: "tok-punctuation"
    }])
  },
  53758: (tt, jt, bt) => {
    bt.d(jt, {
      c: () => Dt.h,
      d: () => Wt.n,
      h: () => Wt.B,
      k: () => Wt.F,
      n: () => Dt.m,
      o: () => Yb,
      s: () => Dt.M,
      v: () => Dt.ob
    });
    var dt = bt(1484),
      qt = bt(1480),
      Kt = bt(44),
      Wt = bt(53731),
      Dt = bt(53733),
      Qt = bt(53746),
      Ct = bt(53748);

    function Jt(tt, jt) {
      return bt => {
        let {
          state: dt,
          dispatch: qt
        } = bt;
        if (dt.readOnly) return !1;
        let Kt = tt(jt, dt);
        return !!Kt && (qt(dt.update(Kt)), !0)
      }
    }
    const Vt = Jt(rt, 0),
      pt = Jt(ot, 0),
      It = Jt(((tt, jt) => ot(tt, jt, function(tt) {
        let jt = [];
        for (let bt of tt.selection.Dn) {
          let dt = tt.doc.lineAt(bt.from),
            qt = bt.to <= dt.to ? dt : tt.doc.lineAt(bt.to);
          qt.from > dt.from && qt.from == bt.to && (qt = bt.to == dt.to + 1 ? dt : tt.doc.lineAt(bt.to - 1));
          let Kt = jt.length - 1;
          Kt >= 0 && jt[Kt].to > dt.from ? jt[Kt].to = qt.to : jt.push({
            from: dt.from + /^\s*/.exec(dt.text)[0].length,
            to: qt.to
          })
        }
        return jt
      }(jt))), 0);

    function Tt(tt, jt) {
      let bt = tt.languageDataAt("commentTokens", jt, 1);
      return bt.length ? bt[0] : {}
    }
    const nt = 50;

    function ot(tt, jt) {
      let bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : jt.selection.Dn,
        dt = bt.map((tt => Tt(jt, tt.from).block));
      if (!dt.every((tt => tt))) return null;
      let qt = bt.map(((tt, bt) => function(tt, jt, bt, dt) {
        let qt, Kt, {
            open: Wt,
            close: Dt
          } = jt,
          Qt = tt.sliceDoc(bt - nt, bt),
          Ct = tt.sliceDoc(dt, dt + nt),
          Jt = /\s*$/.exec(Qt)[0].length,
          Vt = /^\s*/.exec(Ct)[0].length,
          pt = Qt.length - Jt;
        if (Qt.slice(pt - Wt.length, pt) == Wt && Ct.slice(Vt, Vt + Dt.length) == Dt) return {
          open: {
            pos: bt - Jt,
            margin: Jt && 1
          },
          close: {
            pos: dt + Vt,
            margin: Vt && 1
          }
        };
        dt - bt <= 2 * nt ? qt = Kt = tt.sliceDoc(bt, dt) : (qt = tt.sliceDoc(bt, bt + nt), Kt = tt.sliceDoc(dt - nt, dt));
        let It = /^\s*/.exec(qt)[0].length,
          Tt = /\s*$/.exec(Kt)[0].length,
          ot = Kt.length - Tt - Dt.length;
        return qt.slice(It, It + Wt.length) == Wt && Kt.slice(ot, ot + Dt.length) == Dt ? {
          open: {
            pos: bt + It + Wt.length,
            margin: /\s/.test(qt.charAt(It + Wt.length)) ? 1 : 0
          },
          close: {
            pos: dt - Tt - Dt.length,
            margin: /\s/.test(Kt.charAt(ot - 1)) ? 1 : 0
          }
        } : null
      }(jt, dt[bt], tt.from, tt.to)));
      if (2 != tt && !qt.every((tt => tt))) return {
        changes: jt.changes(bt.map(((tt, jt) => qt[jt] ? [] : [{
          from: tt.from,
          insert: dt[jt].open + " "
        }, {
          from: tt.to,
          insert: " " + dt[jt].close
        }])))
      };
      if (1 != tt && qt.some((tt => tt))) {
        let tt = [];
        for (let jt, bt = 0; bt < qt.length; bt++)
          if (jt = qt[bt]) {
            let qt = dt[bt],
              {
                open: Kt,
                close: Wt
              } = jt;
            tt.push({
              from: Kt.pos - qt.open.length,
              to: Kt.pos + Kt.margin
            }, {
              from: Wt.pos - Wt.margin,
              to: Wt.pos + qt.close.length
            })
          } return {
          changes: tt
        }
      }
      return null
    }

    function rt(tt, jt) {
      let bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : jt.selection.Dn,
        dt = [],
        qt = -1;
      tt: for (let {
          from: Kt,
          to: Wt
        }
        of bt) {
        let tt, bt = dt.length,
          Dt = 1e9;
        for (let Qt = Kt; Qt <= Wt;) {
          let bt = jt.doc.lineAt(Qt);
          if (void 0 == tt && (tt = Tt(jt, bt.from).line, !tt)) continue tt;
          if (bt.from > qt && (Kt == Wt || Wt > bt.from)) {
            qt = bt.from;
            let jt = /^\s*/.exec(bt.text)[0].length,
              Kt = jt == bt.length,
              Wt = bt.text.slice(jt, jt + tt.length) == tt ? jt : -1;
            jt < bt.text.length && jt < Dt && (Dt = jt), dt.push({
              line: bt,
              comment: Wt,
              token: tt,
              indent: jt,
              empty: Kt,
              single: !1
            })
          }
          Qt = bt.to + 1
        }
        if (Dt < 1e9)
          for (let jt = bt; jt < dt.length; jt++) dt[jt].indent < dt[jt].line.text.length && (dt[jt].indent = Dt);
        dt.length == bt + 1 && (dt[bt].single = !0)
      }
      if (2 != tt && dt.some((tt => tt.comment < 0 && (!tt.empty || tt.single)))) {
        let tt = [];
        for (let {
            line: jt,
            token: qt,
            indent: Kt,
            empty: Wt,
            single: Dt
          }
          of dt) !Dt && Wt || tt.push({
          from: jt.from + Kt,
          insert: qt + " "
        });
        let bt = jt.changes(tt);
        return {
          changes: bt,
          selection: jt.selection.map(bt, 1)
        }
      }
      if (1 != tt && dt.some((tt => tt.comment >= 0))) {
        let tt = [];
        for (let {
            line: jt,
            comment: bt,
            token: qt
          }
          of dt)
          if (bt >= 0) {
            let dt = jt.from + bt,
              Kt = dt + qt.length;
            " " == jt.text[Kt - jt.from] && Kt++, tt.push({
              from: dt,
              to: Kt
            })
          } return {
          changes: tt
        }
      }
      return null
    }
    const it = Wt.b.define(),
      Rt = Wt.b.define(),
      zt = Wt.j.define(),
      lt = Wt.j.define({
        combine: tt => (0, Wt.P)(tt, {
          minDepth: 100,
          newGroupDelay: 500,
          joinToEvent: (tt, jt) => jt
        }, {
          minDepth: Math.max,
          newGroupDelay: Math.min,
          joinToEvent: (tt, jt) => (bt, dt) => tt(bt, dt) || jt(bt, dt)
        })
      }),
      Bt = Wt.F.define({
        create: () => Zt.empty,
        update(tt, jt) {
          let bt = jt.state.facet(lt),
            dt = jt.annotation(it);
          if (dt) {
            let qt = Mt.fromTransaction(jt, dt.selection),
              Kt = dt.side,
              Wt = 0 == Kt ? tt.undone : tt.done;
            return Wt = qt ? Ht(Wt, Wt.length, bt.minDepth, qt) : et(Wt, jt.startState.selection), new Zt(0 == Kt ? dt.rest : Wt, 0 == Kt ? Wt : dt.rest)
          }
          let qt = jt.annotation(Rt);
          if ("full" != qt && "before" != qt || (tt = tt.isolate()), !1 === jt.annotation(Wt.I.addToHistory)) return jt.changes.empty ? tt : tt.addMapping(jt.changes.desc);
          let Kt = Mt.fromTransaction(jt),
            Dt = jt.annotation(Wt.I.time),
            Qt = jt.annotation(Wt.I.userEvent);
          return Kt ? tt = tt.addChanges(Kt, Dt, Qt, bt, jt) : jt.selection && (tt = tt.addSelection(jt.startState.selection, Dt, Qt, bt.newGroupDelay)), "full" != qt && "after" != qt || (tt = tt.isolate()), tt
        },
        toJSON: tt => ({
          done: tt.done.map((tt => tt.toJSON())),
          undone: tt.undone.map((tt => tt.toJSON()))
        }),
        fromJSON: tt => new Zt(tt.done.map(Mt.fromJSON), tt.undone.map(Mt.fromJSON))
      });

    function Yt(tt, jt) {
      return function(bt) {
        let {
          state: dt,
          dispatch: qt
        } = bt;
        if (!jt && dt.readOnly) return !1;
        let Kt = dt.field(Bt, !1);
        if (!Kt) return !1;
        let Wt = Kt.pop(tt, dt, jt);
        return !!Wt && (qt(Wt), !0)
      }
    }
    const Nt = Yt(0, !1),
      vt = Yt(1, !1),
      Ot = Yt(0, !0),
      St = Yt(1, !0);
    class Mt {
      constructor(tt, jt, bt, dt, qt) {
        this.changes = tt, this.effects = jt, this.mapped = bt, this.startSelection = dt, this.selectionsAfter = qt
      }
      setSelAfter(tt) {
        return new Mt(this.changes, this.effects, this.mapped, this.startSelection, tt)
      }
      toJSON() {
        var tt, jt, bt;
        return {
          changes: null === (tt = this.changes) || void 0 === tt ? void 0 : tt.toJSON(),
          mapped: null === (jt = this.mapped) || void 0 === jt ? void 0 : jt.toJSON(),
          startSelection: null === (bt = this.startSelection) || void 0 === bt ? void 0 : bt.toJSON(),
          selectionsAfter: this.selectionsAfter.map((tt => tt.toJSON()))
        }
      }
      static fromJSON(tt) {
        return new Mt(tt.changes && Wt.ChangeSet.fromJSON(tt.changes), [], tt.mapped && Wt.c.fromJSON(tt.mapped), tt.startSelection && Wt.e.fromJSON(tt.startSelection), tt.selectionsAfter.map(Wt.e.fromJSON))
      }
      static fromTransaction(tt, jt) {
        let bt = st;
        for (let dt of tt.startState.facet(zt)) {
          let jt = dt(tt);
          jt.length && (bt = bt.concat(jt))
        }
        return !bt.length && tt.changes.empty ? null : new Mt(tt.changes.invert(tt.startState.doc), bt, void 0, jt || tt.startState.selection, st)
      }
      static selection(tt) {
        return new Mt(void 0, st, void 0, void 0, tt)
      }
    }

    function Ht(tt, jt, bt, dt) {
      let qt = jt + 1 > bt + 20 ? jt - bt - 1 : 0,
        Kt = tt.slice(qt, jt);
      return Kt.push(dt), Kt
    }

    function ct(tt, jt) {
      return tt.length ? jt.length ? tt.concat(jt) : tt : jt
    }
    const st = [],
      mt = 200;

    function et(tt, jt) {
      if (tt.length) {
        let bt = tt[tt.length - 1],
          dt = bt.selectionsAfter.slice(Math.max(0, bt.selectionsAfter.length - mt));
        return dt.length && dt[dt.length - 1].eq(jt) ? tt : (dt.push(jt), Ht(tt, tt.length - 1, 1e9, bt.setSelAfter(dt)))
      }
      return [Mt.selection([jt])]
    }

    function Ut(tt) {
      let jt = tt[tt.length - 1],
        bt = tt.slice();
      return bt[tt.length - 1] = jt.setSelAfter(jt.selectionsAfter.slice(0, jt.selectionsAfter.length - 1)), bt
    }

    function Gt(tt, jt) {
      if (!tt.length) return tt;
      let bt = tt.length,
        dt = st;
      for (; bt;) {
        let qt = xt(tt[bt - 1], jt, dt);
        if (qt.changes && !qt.changes.empty || qt.effects.length) {
          let jt = tt.slice(0, bt);
          return jt[bt - 1] = qt, jt
        }
        jt = qt.mapped, bt--, dt = qt.selectionsAfter
      }
      return dt.length ? [Mt.selection(dt)] : st
    }

    function xt(tt, jt, bt) {
      let dt = ct(tt.selectionsAfter.length ? tt.selectionsAfter.map((tt => tt.map(jt))) : st, bt);
      if (!tt.changes) return Mt.selection(dt);
      let qt = tt.changes.map(jt),
        Kt = jt.mapDesc(tt.changes, !0),
        Dt = tt.mapped ? tt.mapped.composeDesc(Kt) : Kt;
      return new Mt(qt, Wt.B.mapEffects(tt.effects, jt), Dt, tt.startSelection.map(Kt), dt)
    }
    const ht = /^(input\.type|delete)($|\.)/;
    class Zt {
      constructor(tt, jt) {
        let bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          dt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : void 0;
        this.done = tt, this.undone = jt, this.prevTime = bt, this.prevUserEvent = dt
      }
      isolate() {
        return this.prevTime ? new Zt(this.done, this.undone) : this
      }
      addChanges(tt, jt, bt, dt, qt) {
        let Kt = this.done,
          Dt = Kt[Kt.length - 1];
        return Kt = Dt && Dt.changes && !Dt.changes.empty && tt.changes && (!bt || ht.test(bt)) && (!Dt.selectionsAfter.length && jt - this.prevTime < dt.newGroupDelay && dt.joinToEvent(qt, function(tt, jt) {
          let bt = [],
            dt = !1;
          return tt.iterChangedRanges(((tt, jt) => bt.push(tt, jt))), jt.iterChangedRanges(((tt, jt, qt, Kt) => {
            for (let Wt = 0; Wt < bt.length;) {
              let tt = bt[Wt++],
                jt = bt[Wt++];
              Kt >= tt && qt <= jt && (dt = !0)
            }
          })), dt
        }(Dt.changes, tt.changes)) || "input.type.compose" == bt) ? Ht(Kt, Kt.length - 1, dt.minDepth, new Mt(tt.changes.compose(Dt.changes), ct(Wt.B.mapEffects(tt.effects, Dt.changes), Dt.effects), Dt.mapped, Dt.startSelection, st)) : Ht(Kt, Kt.length, dt.minDepth, tt), new Zt(Kt, st, jt, bt)
      }
      addSelection(tt, jt, bt, dt) {
        let qt = this.done.length ? this.done[this.done.length - 1].selectionsAfter : st;
        return qt.length > 0 && jt - this.prevTime < dt && bt == this.prevUserEvent && bt && /^select($|\.)/.test(bt) && (Kt = qt[qt.length - 1], Wt = tt, Kt.Dn.length == Wt.Dn.length && 0 === Kt.Dn.filter(((tt, jt) => tt.empty != Wt.Dn[jt].empty)).length) ? this : new Zt(et(this.done, tt), this.undone, jt, bt);
        var Kt, Wt
      }
      addMapping(tt) {
        return new Zt(Gt(this.done, tt), Gt(this.undone, tt), this.prevTime, this.prevUserEvent)
      }
      pop(tt, jt, bt) {
        let dt = 0 == tt ? this.done : this.undone;
        if (0 == dt.length) return null;
        let qt = dt[dt.length - 1],
          Kt = qt.selectionsAfter[0] || (qt.startSelection ? qt.startSelection.map(qt.changes.invertedDesc, 1) : jt.selection);
        if (bt && qt.selectionsAfter.length) return jt.update({
          selection: qt.selectionsAfter[qt.selectionsAfter.length - 1],
          annotations: it.of({
            side: tt,
            rest: Ut(dt),
            selection: Kt
          }),
          userEvent: 0 == tt ? "select.undo" : "select.redo",
          scrollIntoView: !0
        });
        if (qt.changes) {
          let bt = 1 == dt.length ? st : dt.slice(0, dt.length - 1);
          return qt.mapped && (bt = Gt(bt, qt.mapped)), jt.update({
            changes: qt.changes,
            selection: qt.startSelection,
            effects: qt.effects,
            annotations: it.of({
              side: tt,
              rest: bt,
              selection: Kt
            }),
            filter: !1,
            userEvent: 0 == tt ? "undo" : "redo",
            scrollIntoView: !0
          })
        }
        return null
      }
    }
    Zt.empty = new Zt(st, st);
    const Pt = [{
      key: "Mod-z",
      run: Nt,
      preventDefault: !0
    }, {
      key: "Mod-y",
      mac: "Mod-Shift-z",
      run: vt,
      preventDefault: !0
    }, {
      linux: "Ctrl-Shift-z",
      run: vt,
      preventDefault: !0
    }, {
      key: "Mod-u",
      run: Ot,
      preventDefault: !0
    }, {
      key: "Alt-u",
      mac: "Mod-Shift-u",
      run: St,
      preventDefault: !0
    }];

    function ut(tt, jt) {
      return Wt.e.create(tt.Dn.map(jt), tt.mainIndex)
    }

    function gt(tt, jt) {
      return tt.update({
        selection: jt,
        scrollIntoView: !0,
        userEvent: "select"
      })
    }

    function Xt(tt, jt) {
      let {
        state: bt,
        dispatch: dt
      } = tt, qt = ut(bt.selection, jt);
      return !qt.eq(bt.selection, !0) && (dt(gt(bt, qt)), !0)
    }

    function Et(tt, jt) {
      return Wt.e.cursor(jt ? tt.to : tt.from)
    }

    function Ft(tt, jt) {
      return Xt(tt, (bt => bt.empty ? tt.moveByChar(bt, jt) : Et(bt, jt)))
    }

    function yt(tt) {
      return tt.textDirectionAt(tt.state.selection.main.head) == Dt.f.LTR
    }
    const Lt = tt => Ft(tt, !yt(tt)),
      kt = tt => Ft(tt, yt(tt));

    function ft(tt, jt) {
      return Xt(tt, (bt => bt.empty ? tt.moveByGroup(bt, jt) : Et(bt, jt)))
    }
    "undefined" != typeof Intl && Intl.Segmenter;

    function wt(tt, jt, bt) {
      if (jt.type.prop(bt)) return !0;
      let dt = jt.to - jt.from;
      return dt && (dt > 2 || /[^\s,.;:]/.test(tt.sliceDoc(jt.from, jt.to))) || jt.firstChild
    }

    function At(tt, jt, bt) {
      let dt, qt, Kt = (0, Qt.ib)(tt).resolveInner(jt.head),
        Dt = bt ? Ct.k.closedBy : Ct.k.openedBy;
      for (let Wt = jt.head;;) {
        let jt = bt ? Kt.childAfter(Wt) : Kt.childBefore(Wt);
        if (!jt) break;
        wt(tt, jt, Dt) ? Kt = jt : Wt = bt ? jt.to : jt.from
      }
      return qt = Kt.type.prop(Dt) && (dt = bt ? (0, Qt._)(tt, Kt.from, 1) : (0, Qt._)(tt, Kt.to, -1)) && dt.matched ? bt ? dt.end.to : dt.end.from : bt ? Kt.to : Kt.from, Wt.e.cursor(qt, bt ? -1 : 1)
    }

    function tj(tt, jt) {
      return Xt(tt, (bt => {
        if (!bt.empty) return Et(bt, jt);
        let dt = tt.moveVertically(bt, jt);
        return dt.head != bt.head ? dt : tt.moveToLineBoundary(bt, jt)
      }))
    }
    const jj = tt => tj(tt, !1),
      bj = tt => tj(tt, !0);

    function dj(tt) {
      let jt, bt = tt.scrollDOM.clientHeight < tt.scrollDOM.scrollHeight - 2,
        dt = 0,
        qt = 0;
      if (bt) {
        for (let jt of tt.state.facet(Dt.h.scrollMargins)) {
          let bt = jt(tt);
          (null === bt || void 0 === bt ? void 0 : bt.top) && (dt = Math.max(null === bt || void 0 === bt ? void 0 : bt.top, dt)), (null === bt || void 0 === bt ? void 0 : bt.bottom) && (qt = Math.max(null === bt || void 0 === bt ? void 0 : bt.bottom, qt))
        }
        jt = tt.scrollDOM.clientHeight - dt - qt
      } else jt = (tt.dom.ownerDocument.defaultView || window).innerHeight;
      return {
        marginTop: dt,
        marginBottom: qt,
        selfScroll: bt,
        height: Math.max(tt.defaultLineHeight, jt - 5)
      }
    }

    function qj(tt, jt) {
      let bt, dt = dj(tt),
        {
          state: qt
        } = tt,
        Kt = ut(qt.selection, (bt => bt.empty ? tt.moveVertically(bt, jt, dt.height) : Et(bt, jt)));
      if (Kt.eq(qt.selection)) return !1;
      if (dt.selfScroll) {
        let jt = tt.coordsAtPos(qt.selection.main.head),
          Wt = tt.scrollDOM.getBoundingClientRect(),
          Qt = Wt.top + dt.marginTop,
          Ct = Wt.bottom - dt.marginBottom;
        jt && jt.top > Qt && jt.bottom < Ct && (bt = Dt.h.scrollIntoView(Kt.main.head, {
          y: "start",
          yMargin: jt.top - Qt
        }))
      }
      return tt.dispatch(gt(qt, Kt), {
        effects: bt
      }), !0
    }
    const Kj = tt => qj(tt, !1),
      Wj = tt => qj(tt, !0);

    function Dj(tt, jt, bt) {
      let dt = tt.lineBlockAt(jt.head),
        qt = tt.moveToLineBoundary(jt, bt);
      if (qt.head == jt.head && qt.head != (bt ? dt.to : dt.from) && (qt = tt.moveToLineBoundary(jt, bt, !1)), !bt && qt.head == dt.from && dt.length) {
        let bt = /^\s*/.exec(tt.state.sliceDoc(dt.from, Math.min(dt.from + 100, dt.to)))[0].length;
        bt && jt.head != dt.from + bt && (qt = Wt.e.cursor(dt.from + bt))
      }
      return qt
    }

    function aj(tt, jt, bt) {
      let dt = !1,
        qt = ut(tt.selection, (jt => {
          let qt = (0, Qt._)(tt, jt.head, -1) || (0, Qt._)(tt, jt.head, 1) || jt.head > 0 && (0, Qt._)(tt, jt.head - 1, 1) || jt.head < tt.doc.length && (0, Qt._)(tt, jt.head + 1, -1);
          if (!qt || !qt.end) return jt;
          dt = !0;
          let Kt = qt.start.from == jt.head ? qt.end.to : qt.end.from;
          return bt ? Wt.e.range(jt.anchor, Kt) : Wt.e.cursor(Kt)
        }));
      return !!dt && (jt(gt(tt, qt)), !0)
    }

    function Qj(tt, jt) {
      let bt = ut(tt.state.selection, (tt => {
        let bt = jt(tt);
        return Wt.e.range(tt.anchor, bt.head, bt.goalColumn, bt.bidiLevel || void 0, bt.assoc)
      }));
      return !bt.eq(tt.state.selection) && (tt.dispatch(gt(tt.state, bt)), !0)
    }

    function Cj(tt, jt) {
      return Qj(tt, (bt => tt.moveByChar(bt, jt)))
    }
    const Jj = tt => Cj(tt, !yt(tt)),
      Vj = tt => Cj(tt, yt(tt));

    function pj(tt, jt) {
      return Qj(tt, (bt => tt.moveByGroup(bt, jt)))
    }

    function Ij(tt, jt) {
      return Qj(tt, (bt => tt.moveVertically(bt, jt)))
    }
    const Tj = tt => Ij(tt, !1),
      nj = tt => Ij(tt, !0);

    function oj(tt, jt) {
      return Qj(tt, (bt => tt.moveVertically(bt, jt, dj(tt).height)))
    }
    const rj = tt => oj(tt, !1),
      ij = tt => oj(tt, !0),
      Rj = tt => {
        let {
          state: jt,
          dispatch: bt
        } = tt;
        return bt(gt(jt, {
          anchor: 0
        })), !0
      },
      zj = tt => {
        let {
          state: jt,
          dispatch: bt
        } = tt;
        return bt(gt(jt, {
          anchor: jt.doc.length
        })), !0
      },
      lj = tt => {
        let {
          state: jt,
          dispatch: bt
        } = tt;
        return bt(gt(jt, {
          anchor: jt.selection.main.anchor,
          head: 0
        })), !0
      },
      Bj = tt => {
        let {
          state: jt,
          dispatch: bt
        } = tt;
        return bt(gt(jt, {
          anchor: jt.selection.main.anchor,
          head: jt.doc.length
        })), !0
      };

    function Yj(tt, jt) {
      let {
        state: bt
      } = tt, dt = bt.selection, qt = bt.selection.Dn.slice();
      for (let Kt of bt.selection.Dn) {
        let dt = bt.doc.lineAt(Kt.head);
        if (jt ? dt.to < tt.state.doc.length : dt.from > 0)
          for (let bt = Kt;;) {
            let Kt = tt.moveVertically(bt, jt);
            if (Kt.head < dt.from || Kt.head > dt.to) {
              qt.some((tt => tt.head == Kt.head)) || qt.push(Kt);
              break
            }
            if (Kt.head == bt.head) break;
            bt = Kt
          }
      }
      return qt.length != dt.Dn.length && (tt.dispatch(gt(bt, Wt.e.create(qt, qt.length - 1))), !0)
    }

    function Nj(tt, jt) {
      if (tt.state.readOnly) return !1;
      let bt = "delete.selection",
        {
          state: dt
        } = tt,
        qt = dt.changeByRange((dt => {
          let {
            from: qt,
            to: Kt
          } = dt;
          if (qt == Kt) {
            let Wt = jt(dt);
            Wt < qt ? (bt = "delete.backward", Wt = vj(tt, Wt, !1)) : Wt > qt && (bt = "delete.forward", Wt = vj(tt, Wt, !0)), qt = Math.min(qt, Wt), Kt = Math.max(Kt, Wt)
          } else qt = vj(tt, qt, !1), Kt = vj(tt, Kt, !0);
          return qt == Kt ? {
            range: dt
          } : {
            changes: {
              from: qt,
              to: Kt
            },
            range: Wt.e.cursor(qt, qt < dt.head ? -1 : 1)
          }
        }));
      return !qt.changes.empty && (tt.dispatch(dt.update(qt, {
        scrollIntoView: !0,
        userEvent: bt,
        effects: "delete.selection" == bt ? Dt.h.announce.of(dt.phrase("Selection deleted")) : void 0
      })), !0)
    }

    function vj(tt, jt, bt) {
      if (tt instanceof Dt.h)
        for (let dt of tt.state.facet(Dt.h.atomicRanges).map((jt => jt(tt)))) dt.between(jt, jt, ((tt, dt) => {
          tt < jt && dt > jt && (jt = bt ? dt : tt)
        }));
      return jt
    }
    const Oj = (tt, jt, bt) => Nj(tt, (dt => {
        let qt, Kt, Dt = dt.from,
          {
            state: Ct
          } = tt,
          Jt = Ct.doc.lineAt(Dt);
        if (bt && !jt && Dt > Jt.from && Dt < Jt.from + 200 && !/[^ \t]/.test(qt = Jt.text.slice(0, Dt - Jt.from))) {
          if ("\t" == qt[qt.length - 1]) return Dt - 1;
          let tt = (0, Wt.R)(qt, Ct.tabSize) % (0, Qt.K)(Ct) || (0, Qt.K)(Ct);
          for (let jt = 0; jt < tt && " " == qt[qt.length - 1 - jt]; jt++) Dt--;
          Kt = Dt
        } else Kt = (0, Wt.S)(Jt.text, Dt - Jt.from, jt, jt) + Jt.from, Kt == Dt && Jt.number != (jt ? Ct.doc.lines : 1) ? Kt += jt ? 1 : -1 : !jt && /[\ufe00-\ufe0f]/.test(Jt.text.slice(Kt - Jt.from, Dt - Jt.from)) && (Kt = (0, Wt.S)(Jt.text, Kt - Jt.from, !1, !1) + Jt.from);
        return Kt
      })),
      Sj = tt => Oj(tt, !1, !0),
      Mj = tt => Oj(tt, !0, !1),
      Hj = (tt, jt) => Nj(tt, (bt => {
        let dt = bt.head,
          {
            state: qt
          } = tt,
          Kt = qt.doc.lineAt(dt),
          Dt = qt.charCategorizer(dt);
        for (let tt = null;;) {
          if (dt == (jt ? Kt.to : Kt.from)) {
            dt == bt.head && Kt.number != (jt ? qt.doc.lines : 1) && (dt += jt ? 1 : -1);
            break
          }
          let Qt = (0, Wt.S)(Kt.text, dt - Kt.from, jt) + Kt.from,
            Ct = Kt.text.slice(Math.min(dt, Qt) - Kt.from, Math.max(dt, Qt) - Kt.from),
            Jt = Dt(Ct);
          if (null != tt && Jt != tt) break;
          " " == Ct && dt == bt.head || (tt = Jt), dt = Qt
        }
        return dt
      })),
      cj = tt => Hj(tt, !1);

    function sj(tt) {
      let jt = [],
        bt = -1;
      for (let dt of tt.selection.Dn) {
        let qt = tt.doc.lineAt(dt.from),
          Kt = tt.doc.lineAt(dt.to);
        if (dt.empty || dt.to != Kt.from || (Kt = tt.doc.lineAt(dt.to - 1)), bt >= qt.number) {
          let tt = jt[jt.length - 1];
          tt.to = Kt.to, tt.Dn.push(dt)
        } else jt.push({
          from: qt.from,
          to: Kt.to,
          Dn: [dt]
        });
        bt = Kt.number + 1
      }
      return jt
    }

    function mj(tt, jt, bt) {
      if (tt.readOnly) return !1;
      let dt = [],
        qt = [];
      for (let Kt of sj(tt)) {
        if (bt ? Kt.to == tt.doc.length : 0 == Kt.from) continue;
        let jt = tt.doc.lineAt(bt ? Kt.to + 1 : Kt.from - 1),
          Dt = jt.length + 1;
        if (bt) {
          dt.push({
            from: Kt.to,
            to: jt.to
          }, {
            from: Kt.from,
            insert: jt.text + tt.lineBreak
          });
          for (let jt of Kt.Dn) qt.push(Wt.e.range(Math.min(tt.doc.length, jt.anchor + Dt), Math.min(tt.doc.length, jt.head + Dt)))
        } else {
          dt.push({
            from: jt.from,
            to: Kt.from
          }, {
            from: Kt.to,
            insert: tt.lineBreak + jt.text
          });
          for (let tt of Kt.Dn) qt.push(Wt.e.range(tt.anchor - Dt, tt.head - Dt))
        }
      }
      return !!dt.length && (jt(tt.update({
        changes: dt,
        scrollIntoView: !0,
        selection: Wt.e.create(qt, tt.selection.mainIndex),
        userEvent: "move.line"
      })), !0)
    }

    function ej(tt, jt, bt) {
      if (tt.readOnly) return !1;
      let dt = [];
      for (let Kt of sj(tt)) bt ? dt.push({
        from: Kt.from,
        insert: tt.doc.slice(Kt.from, Kt.to) + tt.lineBreak
      }) : dt.push({
        from: Kt.to,
        insert: tt.lineBreak + tt.doc.slice(Kt.from, Kt.to)
      });
      let qt = tt.changes(dt);
      return jt(tt.update({
        changes: qt,
        selection: tt.selection.map(qt, bt ? 1 : -1),
        scrollIntoView: !0,
        userEvent: "input.copyline"
      })), !0
    }
    const Uj = Gj(!1);

    function Gj(tt) {
      return jt => {
        let {
          state: bt,
          dispatch: dt
        } = jt;
        if (bt.readOnly) return !1;
        let qt = bt.changeByRange((jt => {
          let {
            from: dt,
            to: qt
          } = jt, Kt = bt.doc.lineAt(dt), Dt = !tt && dt == qt && function(tt, jt) {
            if (/\(\)|\[\]|\{\}/.test(tt.sliceDoc(jt - 1, jt + 1))) return {
              from: jt,
              to: jt
            };
            let bt, dt = (0, Qt.ib)(tt).resolveInner(jt),
              qt = dt.childBefore(jt),
              Kt = dt.childAfter(jt);
            return qt && Kt && qt.to <= jt && Kt.from >= jt && (bt = qt.type.prop(Ct.k.closedBy)) && bt.indexOf(Kt.name) > -1 && tt.doc.lineAt(qt.to).from == tt.doc.lineAt(Kt.from).from && !/\S/.test(tt.sliceDoc(qt.to, Kt.from)) ? {
              from: qt.to,
              to: Kt.from
            } : null
          }(bt, dt);
          tt && (dt = qt = (qt <= Kt.to ? Kt : bt.doc.lineAt(qt)).to);
          let Jt = new Qt.e(bt, {
              simulateBreak: dt,
              simulateDoubleBreak: !!Dt
            }),
            Vt = (0, Qt.N)(Jt, dt);
          for (null == Vt && (Vt = (0, Wt.R)(/^\s*/.exec(bt.doc.lineAt(dt).text)[0], bt.tabSize)); qt < Kt.to && /\s/.test(Kt.text[qt - Kt.from]);) qt++;
          Dt ? ({
            from: dt,
            to: qt
          } = Dt) : dt > Kt.from && dt < Kt.from + 100 && !/\S/.test(Kt.text.slice(0, dt)) && (dt = Kt.from);
          let pt = ["", (0, Qt.Y)(bt, Vt)];
          return Dt && pt.push((0, Qt.Y)(bt, Jt.lineIndent(Kt.from, -1))), {
            changes: {
              from: dt,
              to: qt,
              insert: Wt.G.of(pt)
            },
            range: Wt.e.cursor(dt + 1 + pt[1].length)
          }
        }));
        return dt(bt.update(qt, {
          scrollIntoView: !0,
          userEvent: "input"
        })), !0
      }
    }

    function xj(tt, jt) {
      let bt = -1;
      return tt.changeByRange((dt => {
        let qt = [];
        for (let Wt = dt.from; Wt <= dt.to;) {
          let Kt = tt.doc.lineAt(Wt);
          Kt.number > bt && (dt.empty || dt.to > Kt.from) && (jt(Kt, qt, dt), bt = Kt.number), Wt = Kt.to + 1
        }
        let Kt = tt.changes(qt);
        return {
          changes: qt,
          range: Wt.e.range(Kt.mapPos(dt.anchor, 1), Kt.mapPos(dt.head, 1))
        }
      }))
    }
    const hj = tt => {
        let {
          state: jt,
          dispatch: bt
        } = tt;
        return !jt.readOnly && (bt(jt.update(xj(jt, ((tt, bt) => {
          bt.push({
            from: tt.from,
            insert: jt.facet(Qt.Z)
          })
        })), {
          userEvent: "input.indent"
        })), !0)
      },
      Zj = tt => {
        let {
          state: jt,
          dispatch: bt
        } = tt;
        return !jt.readOnly && (bt(jt.update(xj(jt, ((tt, bt) => {
          let dt = /^\s*/.exec(tt.text)[0];
          if (!dt) return;
          let qt = (0, Wt.R)(dt, jt.tabSize),
            Kt = 0,
            Dt = (0, Qt.Y)(jt, Math.max(0, qt - (0, Qt.K)(jt)));
          for (; Kt < dt.length && Kt < Dt.length && dt.charCodeAt(Kt) == Dt.charCodeAt(Kt);) Kt++;
          bt.push({
            from: tt.from + Kt,
            to: tt.from + dt.length,
            insert: Dt.slice(Kt)
          })
        })), {
          userEvent: "delete.dedent"
        })), !0)
      },
      Pj = [{
        key: "Alt-ArrowLeft",
        mac: "Ctrl-ArrowLeft",
        run: tt => Xt(tt, (jt => At(tt.state, jt, !yt(tt)))),
        shift: tt => Qj(tt, (jt => At(tt.state, jt, !yt(tt))))
      }, {
        key: "Alt-ArrowRight",
        mac: "Ctrl-ArrowRight",
        run: tt => Xt(tt, (jt => At(tt.state, jt, yt(tt)))),
        shift: tt => Qj(tt, (jt => At(tt.state, jt, yt(tt))))
      }, {
        key: "Alt-ArrowUp",
        run: tt => {
          let {
            state: jt,
            dispatch: bt
          } = tt;
          return mj(jt, bt, !1)
        }
      }, {
        key: "Shift-Alt-ArrowUp",
        run: tt => {
          let {
            state: jt,
            dispatch: bt
          } = tt;
          return ej(jt, bt, !1)
        }
      }, {
        key: "Alt-ArrowDown",
        run: tt => {
          let {
            state: jt,
            dispatch: bt
          } = tt;
          return mj(jt, bt, !0)
        }
      }, {
        key: "Shift-Alt-ArrowDown",
        run: tt => {
          let {
            state: jt,
            dispatch: bt
          } = tt;
          return ej(jt, bt, !0)
        }
      }, {
        key: "Mod-Alt-ArrowUp",
        run: tt => Yj(tt, !1)
      }, {
        key: "Mod-Alt-ArrowDown",
        run: tt => Yj(tt, !0)
      }, {
        key: "Escape",
        run: tt => {
          let {
            state: jt,
            dispatch: bt
          } = tt, dt = jt.selection, qt = null;
          return dt.Dn.length > 1 ? qt = Wt.e.create([dt.main]) : dt.main.empty || (qt = Wt.e.create([Wt.e.cursor(dt.main.head)])), !!qt && (bt(gt(jt, qt)), !0)
        }
      }, {
        key: "Mod-Enter",
        run: Gj(!0)
      }, {
        key: "Alt-l",
        mac: "Ctrl-l",
        run: tt => {
          let {
            state: jt,
            dispatch: bt
          } = tt, dt = sj(jt).map((tt => {
            let {
              from: bt,
              to: dt
            } = tt;
            return Wt.e.range(bt, Math.min(dt + 1, jt.doc.length))
          }));
          return bt(jt.update({
            selection: Wt.e.create(dt),
            userEvent: "select"
          })), !0
        }
      }, {
        key: "Mod-i",
        run: tt => {
          let {
            state: jt,
            dispatch: bt
          } = tt, dt = ut(jt.selection, (tt => {
            let bt = (0, Qt.ib)(jt),
              dt = bt.resolveStack(tt.from, 1);
            if (tt.empty) {
              let jt = bt.resolveStack(tt.from, -1);
              jt.node.from >= dt.node.from && jt.node.to <= dt.node.to && (dt = jt)
            }
            for (let jt = dt; jt; jt = jt.next) {
              let {
                node: bt
              } = jt;
              if ((bt.from < tt.from && bt.to >= tt.to || bt.to > tt.to && bt.from <= tt.from) && jt.next) return Wt.e.range(bt.to, bt.from)
            }
            return tt
          }));
          return !dt.eq(jt.selection) && (bt(gt(jt, dt)), !0)
        },
        preventDefault: !0
      }, {
        key: "Mod-[",
        run: Zj
      }, {
        key: "Mod-]",
        run: hj
      }, {
        key: "Mod-Alt-\\",
        run: tt => {
          let {
            state: jt,
            dispatch: bt
          } = tt;
          if (jt.readOnly) return !1;
          let dt = Object.create(null),
            qt = new Qt.e(jt, {
              overrideIndentation: tt => {
                let jt = dt[tt];
                return null == jt ? -1 : jt
              }
            }),
            Kt = xj(jt, ((tt, bt, Kt) => {
              let Wt = (0, Qt.N)(qt, tt.from);
              if (null == Wt) return;
              /\S/.test(tt.text) || (Wt = 0);
              let Dt = /^\s*/.exec(tt.text)[0],
                Ct = (0, Qt.Y)(jt, Wt);
              (Dt != Ct || Kt.from < tt.from + Dt.length) && (dt[tt.from] = Wt, bt.push({
                from: tt.from,
                to: tt.from + Dt.length,
                insert: Ct
              }))
            }));
          return Kt.changes.empty || bt(jt.update(Kt, {
            userEvent: "indent"
          })), !0
        }
      }, {
        key: "Shift-Mod-k",
        run: tt => {
          if (tt.state.readOnly) return !1;
          let {
            state: jt
          } = tt, bt = jt.changes(sj(jt).map((tt => {
            let {
              from: bt,
              to: dt
            } = tt;
            return bt > 0 ? bt-- : dt < jt.doc.length && dt++, {
              from: bt,
              to: dt
            }
          }))), dt = ut(jt.selection, (jt => {
            let bt;
            if (tt.lineWrapping) {
              let dt = tt.lineBlockAt(jt.head),
                qt = tt.coordsAtPos(jt.head, jt.assoc || 1);
              qt && (bt = dt.bottom + tt.documentTop - qt.bottom + tt.defaultLineHeight / 2)
            }
            return tt.moveVertically(jt, !0, bt)
          })).map(bt);
          return tt.dispatch({
            changes: bt,
            selection: dt,
            scrollIntoView: !0,
            userEvent: "delete.line"
          }), !0
        }
      }, {
        key: "Shift-Mod-\\",
        run: tt => {
          let {
            state: jt,
            dispatch: bt
          } = tt;
          return aj(jt, bt, !1)
        }
      }, {
        key: "Mod-/",
        run: tt => {
          let {
            state: jt
          } = tt, bt = jt.doc.lineAt(jt.selection.main.from), dt = Tt(tt.state, bt.from);
          return dt.line ? Vt(tt) : !!dt.block && It(tt)
        }
      }, {
        key: "Alt-A",
        run: pt
      }, {
        key: "Ctrl-m",
        mac: "Shift-Alt-m",
        run: tt => (tt.setTabFocusMode(), !0)
      }].concat([{
        key: "ArrowLeft",
        run: Lt,
        shift: Jj,
        preventDefault: !0
      }, {
        key: "Mod-ArrowLeft",
        mac: "Alt-ArrowLeft",
        run: tt => ft(tt, !yt(tt)),
        shift: tt => pj(tt, !yt(tt)),
        preventDefault: !0
      }, {
        mac: "Cmd-ArrowLeft",
        run: tt => Xt(tt, (jt => Dj(tt, jt, !yt(tt)))),
        shift: tt => Qj(tt, (jt => Dj(tt, jt, !yt(tt)))),
        preventDefault: !0
      }, {
        key: "ArrowRight",
        run: kt,
        shift: Vj,
        preventDefault: !0
      }, {
        key: "Mod-ArrowRight",
        mac: "Alt-ArrowRight",
        run: tt => ft(tt, yt(tt)),
        shift: tt => pj(tt, yt(tt)),
        preventDefault: !0
      }, {
        mac: "Cmd-ArrowRight",
        run: tt => Xt(tt, (jt => Dj(tt, jt, yt(tt)))),
        shift: tt => Qj(tt, (jt => Dj(tt, jt, yt(tt)))),
        preventDefault: !0
      }, {
        key: "ArrowUp",
        run: jj,
        shift: Tj,
        preventDefault: !0
      }, {
        mac: "Cmd-ArrowUp",
        run: Rj,
        shift: lj
      }, {
        mac: "Ctrl-ArrowUp",
        run: Kj,
        shift: rj
      }, {
        key: "ArrowDown",
        run: bj,
        shift: nj,
        preventDefault: !0
      }, {
        mac: "Cmd-ArrowDown",
        run: zj,
        shift: Bj
      }, {
        mac: "Ctrl-ArrowDown",
        run: Wj,
        shift: ij
      }, {
        key: "PageUp",
        run: Kj,
        shift: rj
      }, {
        key: "PageDown",
        run: Wj,
        shift: ij
      }, {
        key: "Home",
        run: tt => Xt(tt, (jt => Dj(tt, jt, !1))),
        shift: tt => Qj(tt, (jt => Dj(tt, jt, !1))),
        preventDefault: !0
      }, {
        key: "Mod-Home",
        run: Rj,
        shift: lj
      }, {
        key: "End",
        run: tt => Xt(tt, (jt => Dj(tt, jt, !0))),
        shift: tt => Qj(tt, (jt => Dj(tt, jt, !0))),
        preventDefault: !0
      }, {
        key: "Mod-End",
        run: zj,
        shift: Bj
      }, {
        key: "Enter",
        run: Uj,
        shift: Uj
      }, {
        key: "Mod-a",
        run: tt => {
          let {
            state: jt,
            dispatch: bt
          } = tt;
          return bt(jt.update({
            selection: {
              anchor: 0,
              head: jt.doc.length
            },
            userEvent: "select"
          })), !0
        }
      }, {
        key: "Backspace",
        run: Sj,
        shift: Sj,
        preventDefault: !0
      }, {
        key: "Delete",
        run: Mj,
        preventDefault: !0
      }, {
        key: "Mod-Backspace",
        mac: "Alt-Backspace",
        run: cj,
        preventDefault: !0
      }, {
        key: "Mod-Delete",
        mac: "Alt-Delete",
        run: tt => Hj(tt, !0),
        preventDefault: !0
      }, {
        mac: "Mod-Backspace",
        run: tt => Nj(tt, (jt => {
          let bt = tt.moveToLineBoundary(jt, !1).head;
          return jt.head > bt ? bt : Math.max(0, jt.head - 1)
        })),
        preventDefault: !0
      }, {
        mac: "Mod-Delete",
        run: tt => Nj(tt, (jt => {
          let bt = tt.moveToLineBoundary(jt, !0).head;
          return jt.head < bt ? bt : Math.min(tt.state.doc.length, jt.head + 1)
        })),
        preventDefault: !0
      }].concat([{
        key: "Ctrl-b",
        run: Lt,
        shift: Jj,
        preventDefault: !0
      }, {
        key: "Ctrl-f",
        run: kt,
        shift: Vj
      }, {
        key: "Ctrl-p",
        run: jj,
        shift: Tj
      }, {
        key: "Ctrl-n",
        run: bj,
        shift: nj
      }, {
        key: "Ctrl-a",
        run: tt => Xt(tt, (jt => Wt.e.cursor(tt.lineBlockAt(jt.head).from, 1))),
        shift: tt => Qj(tt, (jt => Wt.e.cursor(tt.lineBlockAt(jt.head).from)))
      }, {
        key: "Ctrl-e",
        run: tt => Xt(tt, (jt => Wt.e.cursor(tt.lineBlockAt(jt.head).to, -1))),
        shift: tt => Qj(tt, (jt => Wt.e.cursor(tt.lineBlockAt(jt.head).to)))
      }, {
        key: "Ctrl-d",
        run: Mj
      }, {
        key: "Ctrl-h",
        run: Sj
      }, {
        key: "Ctrl-k",
        run: tt => Nj(tt, (jt => {
          let bt = tt.lineBlockAt(jt.head).to;
          return jt.head < bt ? bt : Math.min(tt.state.doc.length, jt.head + 1)
        }))
      }, {
        key: "Ctrl-Alt-h",
        run: cj
      }, {
        key: "Ctrl-o",
        run: tt => {
          let {
            state: jt,
            dispatch: bt
          } = tt;
          if (jt.readOnly) return !1;
          let dt = jt.changeByRange((tt => ({
            changes: {
              from: tt.from,
              to: tt.to,
              insert: Wt.G.of(["", ""])
            },
            range: Wt.e.cursor(tt.from)
          })));
          return bt(jt.update(dt, {
            scrollIntoView: !0,
            userEvent: "input"
          })), !0
        }
      }, {
        key: "Ctrl-t",
        run: tt => {
          let {
            state: jt,
            dispatch: bt
          } = tt;
          if (jt.readOnly) return !1;
          let dt = jt.changeByRange((tt => {
            if (!tt.empty || 0 == tt.from || tt.from == jt.doc.length) return {
              range: tt
            };
            let bt = tt.from,
              dt = jt.doc.lineAt(bt),
              qt = bt == dt.from ? bt - 1 : (0, Wt.S)(dt.text, bt - dt.from, !1) + dt.from,
              Kt = bt == dt.to ? bt + 1 : (0, Wt.S)(dt.text, bt - dt.from, !0) + dt.from;
            return {
              changes: {
                from: qt,
                to: Kt,
                insert: jt.doc.slice(bt, Kt).append(jt.doc.slice(qt, bt))
              },
              range: Wt.e.cursor(Kt)
            }
          }));
          return !dt.changes.empty && (bt(jt.update(dt, {
            scrollIntoView: !0,
            userEvent: "move.character"
          })), !0)
        }
      }, {
        key: "Ctrl-v",
        run: Wj
      }].map((tt => ({
        mac: tt.key,
        run: tt.run,
        shift: tt.shift
      }))))),
      uj = {
        key: "Tab",
        run: hj,
        shift: Zj
      };
    var gj = bt(53762),
      Xj = bt(53725),
      Ej = bt(53769),
      Fj = function(tt) {
        void 0 === tt && (tt = {});
        var {
          crosshairCursor: jt = !1
        } = tt, bt = [];
        !1 !== tt.closeBracketsKeymap && (bt = bt.concat(Xj.e)), !1 !== tt.defaultKeymap && (bt = bt.concat(Pj)), !1 !== tt.searchKeymap && (bt = bt.concat(gj.i)), !1 !== tt.historyKeymap && (bt = bt.concat(Pt)), !1 !== tt.foldKeymap && (bt = bt.concat(Qt.B)), !1 !== tt.completionKeymap && (bt = bt.concat(Xj.o)), !1 !== tt.lintKeymap && (bt = bt.concat(Ej.e));
        var dt = [];
        return !1 !== tt.lineNumbers && dt.push((0, Dt.R)()), !1 !== tt.highlightActiveLineGutter && dt.push((0, Dt.G)()), !1 !== tt.highlightSpecialChars && dt.push((0, Dt.K)()), !1 !== tt.history && dt.push(function() {
          let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return [Bt, lt.of(tt), Dt.h.domEventHandlers({
            beforeinput(tt, jt) {
              let bt = "historyUndo" == tt.inputType ? Nt : "historyRedo" == tt.inputType ? vt : null;
              return !!bt && (tt.preventDefault(), bt(jt))
            }
          })]
        }()), !1 !== tt.foldGutter && dt.push((0, Qt.x)()), !1 !== tt.drawSelection && dt.push((0, Dt.u)()), !1 !== tt.dropCursor && dt.push((0, Dt.x)()), !1 !== tt.allowMultipleSelections && dt.push(Wt.h.allowMultipleSelections.of(!0)), !1 !== tt.indentOnInput && dt.push((0, Qt.V)()), !1 !== tt.syntaxHighlighting && dt.push((0, Qt.eb)(Qt.s, {
          fallback: !0
        })), !1 !== tt.bracketMatching && dt.push((0, Qt.m)()), !1 !== tt.closeBrackets && dt.push((0, Xj.h)()), !1 !== tt.autocompletion && dt.push((0, Xj.b)()), !1 !== tt.rectangularSelection && dt.push((0, Dt.$)()), !1 !== jt && dt.push((0, Dt.r)()), !1 !== tt.highlightActiveLine && dt.push((0, Dt.J)()), !1 !== tt.highlightSelectionMatches && dt.push((0, gj.g)()), tt.tabSize && "number" === typeof tt.tabSize && dt.push(Qt.Z.of(" ".repeat(tt.tabSize))), dt.concat([Dt.O.of(bt.flat())]).filter(Boolean)
      },
      yj = bt(53750);
    const Lj = "#e5c07b",
      kj = "#e06c75",
      fj = "#56b6c2",
      wj = "#ffffff",
      Aj = "#abb2bf",
      tb = "#7d8799",
      jb = "#61afef",
      bb = "#98c379",
      db = "#d19a66",
      qb = "#c678dd",
      Kb = "#21252b",
      Wb = "#2c313a",
      Db = "#282c34",
      ab = "#353a42",
      Qb = "#3E4451",
      Cb = "#528bff",
      Jb = Dt.h.theme({
        "&": {
          color: Aj,
          backgroundColor: Db
        },
        ".cm-content": {
          caretColor: Cb
        },
        ".cm-cursor, .cm-dropCursor": {
          borderLeftColor: Cb
        },
        "&.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionBackground, .cm-selectionBackground, .cm-content ::selection": {
          backgroundColor: Qb
        },
        ".cm-panels": {
          backgroundColor: Kb,
          color: Aj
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
          backgroundColor: Db,
          color: tb,
          border: "none"
        },
        ".cm-activeLineGutter": {
          backgroundColor: Wb
        },
        ".cm-foldPlaceholder": {
          backgroundColor: "transparent",
          border: "none",
          color: "#ddd"
        },
        ".cm-tooltip": {
          border: "none",
          backgroundColor: ab
        },
        ".cm-tooltip .cm-tooltip-arrow:before": {
          borderTopColor: "transparent",
          borderBottomColor: "transparent"
        },
        ".cm-tooltip .cm-tooltip-arrow:after": {
          borderTopColor: ab,
          borderBottomColor: ab
        },
        ".cm-tooltip-autocomplete": {
          "& > ul > li[aria-selected]": {
            backgroundColor: Wb,
            color: Aj
          }
        }
      }, {
        dark: !0
      }),
      Vb = Qt.c.define([{
        tag: yj.g.keyword,
        color: qb
      }, {
        tag: [yj.g.name, yj.g.deleted, yj.g.character, yj.g.propertyName, yj.g.macroName],
        color: kj
      }, {
        tag: [yj.g.function(yj.g.variableName), yj.g.labelName],
        color: jb
      }, {
        tag: [yj.g.color, yj.g.constant(yj.g.name), yj.g.standard(yj.g.name)],
        color: db
      }, {
        tag: [yj.g.definition(yj.g.name), yj.g.separator],
        color: Aj
      }, {
        tag: [yj.g.typeName, yj.g.className, yj.g.number, yj.g.changed, yj.g.annotation, yj.g.modifier, yj.g.self, yj.g.namespace],
        color: Lj
      }, {
        tag: [yj.g.operator, yj.g.operatorKeyword, yj.g.url, yj.g.escape, yj.g.regexp, yj.g.link, yj.g.special(yj.g.string)],
        color: fj
      }, {
        tag: [yj.g.meta, yj.g.comment],
        color: tb
      }, {
        tag: yj.g.strong,
        fontWeight: "bold"
      }, {
        tag: yj.g.emphasis,
        fontStyle: "italic"
      }, {
        tag: yj.g.strikethrough,
        textDecoration: "line-through"
      }, {
        tag: yj.g.link,
        color: tb,
        textDecoration: "underline"
      }, {
        tag: yj.g.heading,
        fontWeight: "bold",
        color: kj
      }, {
        tag: [yj.g.atom, yj.g.bool, yj.g.special(yj.g.variableName)],
        color: db
      }, {
        tag: [yj.g.processingInstruction, yj.g.string, yj.g.inserted],
        color: bb
      }, {
        tag: yj.g.invalid,
        color: wj
      }]),
      pb = [Jb, (0, Qt.eb)(Vb)];
    var Ib = Dt.h.theme({
      "&": {
        backgroundColor: "#fff"
      }
    }, {
      dark: !1
    });
    class Tb {
      constructor(tt, jt) {
        this.timeLeftMS = void 0, this.timeoutMS = void 0, this.isCancelled = !1, this.isTimeExhausted = !1, this.callbacks = [], this.timeLeftMS = jt, this.timeoutMS = jt, this.callbacks.push(tt)
      }
      BJ() {
        if (!this.isCancelled && !this.isTimeExhausted && (this.timeLeftMS--, this.timeLeftMS <= 0)) {
          this.isTimeExhausted = !0;
          var tt = this.callbacks.slice();
          this.callbacks.length = 0, tt.forEach((tt => {
            try {
              tt()
            } catch (jt) {
              console.error("TimeoutLatch callback error:", jt)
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
    class nb {
      constructor() {
        this.interval = null, this.latches = new Set
      }
      add(tt) {
        this.latches.add(tt), this.start()
      }
      remove(tt) {
        this.latches.delete(tt), 0 === this.latches.size && this.stop()
      }
      start() {
        null === this.interval && (this.interval = setInterval((() => {
          this.latches.forEach((tt => {
            tt.BJ(), tt.isDone && this.remove(tt)
          }))
        }), 1))
      }
      stop() {
        null !== this.interval && (clearInterval(this.interval), this.interval = null)
      }
    }
    var ob = null,
      rb = Wt.b.define(),
      ib = [];

    function Rb(tt) {
      var {
        value: jt,
        selection: bt,
        onChange: dt,
        onStatistics: qt,
        onCreateEditor: Qt,
        onUpdate: Ct,
        extensions: Jt = ib,
        autoFocus: Vt,
        theme: pt = "light",
        height: It = null,
        minHeight: Tt = null,
        maxHeight: nt = null,
        width: ot = null,
        minWidth: rt = null,
        maxWidth: it = null,
        placeholder: Rt = "",
        editable: zt = !0,
        readOnly: lt = !1,
        indentWithTab: Bt = !0,
        basicSetup: Yt = !0,
        root: Nt,
        initialState: vt
      } = tt, [Ot, St] = (0, Kt.useState)(), [Mt, Ht] = (0, Kt.useState)(), [ct, st] = (0, Kt.useState)(), mt = (0, Kt.useState)((() => ({
        current: null
      })))[0], et = (0, Kt.useState)((() => ({
        current: null
      })))[0], Ut = Dt.h.theme({
        "&": {
          height: It,
          minHeight: Tt,
          maxHeight: nt,
          width: ot,
          minWidth: rt,
          maxWidth: it
        },
        "& .cm-scroller": {
          height: "100% !important"
        }
      }), Gt = Dt.h.updateListener.of((tt => {
        if (tt.docChanged && "function" === typeof dt && !tt.transactions.some((tt => tt.annotation(rb)))) {
          mt.current ? mt.current.reset() : (mt.current = new Tb((() => {
            if (et.current) {
              var tt = et.current;
              et.current = null, tt()
            }
            mt.current = null
          }), 200), ("undefined" === typeof window ? new nb : (ob || (ob = new nb), ob)).add(mt.current));
          var jt = tt.state.doc.toString();
          dt(jt, tt)
        }
        qt && qt((tt => ({
          line: tt.state.doc.lineAt(tt.state.selection.main.from),
          lineCount: tt.state.doc.lines,
          lineBreak: tt.state.lineBreak,
          length: tt.state.doc.length,
          readOnly: tt.state.readOnly,
          tabSize: tt.state.tabSize,
          selection: tt.state.selection,
          selectionAsSingle: tt.state.selection.asSingle().main,
          Dn: tt.state.selection.Dn,
          selectionCode: tt.state.sliceDoc(tt.state.selection.main.from, tt.state.selection.main.to),
          selections: tt.state.selection.Dn.map((jt => tt.state.sliceDoc(jt.from, jt.to))),
          selectedText: tt.state.selection.Dn.some((tt => !tt.empty))
        }))(tt))
      })), xt = function(tt) {
        void 0 === tt && (tt = {});
        var {
          indentWithTab: jt = !0,
          editable: bt = !0,
          readOnly: dt = !1,
          theme: qt = "light",
          placeholder: Kt = "",
          basicSetup: Qt = !0
        } = tt, Ct = [];
        switch (jt && Ct.unshift(Dt.O.of([uj])), Qt && ("boolean" === typeof Qt ? Ct.unshift(Fj()) : Ct.unshift(Fj(Qt))), Kt && Ct.unshift((0, Dt.Y)(Kt)), qt) {
          case "light":
            Ct.push(Ib);
            break;
          case "dark":
            Ct.push(pb);
            break;
          case "none":
            break;
          default:
            Ct.push(qt)
        }
        return !1 === bt && Ct.push(Dt.h.editable.of(!1)), dt && Ct.push(Wt.h.readOnly.of(!0)), [...Ct]
      }({
        theme: pt,
        editable: zt,
        readOnly: lt,
        placeholder: Rt,
        indentWithTab: Bt,
        basicSetup: Yt
      }), ht = [Gt, Ut, ...xt];
      return Ct && "function" === typeof Ct && ht.push(Dt.h.updateListener.of(Ct)), ht = ht.concat(Jt), (0, Kt.useLayoutEffect)((() => {
        if (Ot && !ct) {
          var tt = {
              doc: jt,
              selection: bt,
              extensions: ht
            },
            dt = vt ? Wt.h.fromJSON(vt.json, tt, vt.fields) : Wt.h.create(tt);
          if (st(dt), !Mt) {
            var qt = new Dt.h({
              state: dt,
              parent: Ot,
              root: Nt
            });
            Ht(qt), Qt && Qt(qt, dt)
          }
        }
        return () => {
          Mt && (st(void 0), Ht(void 0))
        }
      }), [Ot, ct]), (0, Kt.useEffect)((() => {
        tt.container && St(tt.container)
      }), [tt.container]), (0, Kt.useEffect)((() => () => {
        Mt && (Mt.destroy(), Ht(void 0)), mt.current && (mt.current.cancel(), mt.current = null)
      }), [Mt]), (0, Kt.useEffect)((() => {
        Vt && Mt && Mt.focus()
      }), [Vt, Mt]), (0, Kt.useEffect)((() => {
        Mt && Mt.dispatch({
          effects: Wt.B.reconfigure.of(ht)
        })
      }), [pt, Jt, It, Tt, nt, ot, rt, it, Rt, zt, lt, Bt, Yt, dt, Ct]), (0, Kt.useEffect)((() => {
        if (void 0 !== jt) {
          var tt = Mt ? Mt.state.doc.toString() : "";
          if (Mt && jt !== tt) {
            var bt = () => {
              Mt && jt !== Mt.state.doc.toString() && Mt.dispatch({
                changes: {
                  from: 0,
                  to: Mt.state.doc.toString().length,
                  insert: jt || ""
                },
                annotations: [rb.of(!0)]
              })
            };
            mt.current && !mt.current.isDone ? et.current = bt : bt()
          }
        }
      }), [jt, Mt]), {
        state: ct,
        setState: st,
        view: Mt,
        setView: Ht,
        container: Ot,
        setContainer: St
      }
    }
    var zb = bt(1317),
      lb = ["className", "value", "selection", "extensions", "onChange", "onStatistics", "onCreateEditor", "onUpdate", "autoFocus", "theme", "height", "minHeight", "maxHeight", "width", "minWidth", "maxWidth", "basicSetup", "placeholder", "indentWithTab", "editable", "readOnly", "root", "initialState"],
      Bb = (0, Kt.forwardRef)(((tt, jt) => {
        var {
          className: bt,
          value: Wt = "",
          selection: Dt,
          extensions: Qt = [],
          onChange: Ct,
          onStatistics: Jt,
          onCreateEditor: Vt,
          onUpdate: pt,
          autoFocus: It,
          theme: Tt = "light",
          height: nt,
          minHeight: ot,
          maxHeight: rt,
          width: it,
          minWidth: Rt,
          maxWidth: zt,
          basicSetup: lt,
          placeholder: Bt,
          indentWithTab: Yt,
          editable: Nt,
          readOnly: vt,
          root: Ot,
          initialState: St
        } = tt, Mt = (0, qt.b)(tt, lb), Ht = (0, Kt.useRef)(null), {
          state: ct,
          view: st,
          container: mt,
          setContainer: et
        } = Rb({
          root: Ot,
          value: Wt,
          autoFocus: It,
          theme: Tt,
          height: nt,
          minHeight: ot,
          maxHeight: rt,
          width: it,
          minWidth: Rt,
          maxWidth: zt,
          basicSetup: lt,
          placeholder: Bt,
          indentWithTab: Yt,
          editable: Nt,
          readOnly: vt,
          selection: Dt,
          onChange: Ct,
          onStatistics: Jt,
          onCreateEditor: Vt,
          onUpdate: pt,
          extensions: Qt,
          initialState: St
        });
        (0, Kt.useImperativeHandle)(jt, (() => ({
          editor: Ht.current,
          state: ct,
          view: st
        })), [Ht, mt, ct, st]);
        var Ut = (0, Kt.useCallback)((tt => {
          Ht.current = tt, et(tt)
        }), [et]);
        if ("string" !== typeof Wt) throw new Error("value must be typeof string but got " + typeof Wt);
        var Gt = "string" === typeof Tt ? "cm-theme-" + Tt : "cm-theme";
        return (0, zb.jsx)("div", (0, dt.b)({
          ref: Ut,
          className: Gt + (bt ? " " + bt : "")
        }, Mt))
      }));
    Bb.displayName = "CodeMirror";
    const Yb = Bb
  },
  53741: (tt, jt, bt) => {
    function dt() {
      var tt = arguments[0];
      "string" == typeof tt && (tt = document.createElement(tt));
      var jt = 1,
        bt = arguments[1];
      if (bt && "object" == typeof bt && null == bt.nodeType && !Array.isArray(bt)) {
        for (var dt in bt)
          if (Object.prototype.hasOwnProperty.call(bt, dt)) {
            var Kt = bt[dt];
            "string" == typeof Kt ? tt.setAttribute(dt, Kt) : null != Kt && (tt[dt] = Kt)
          } jt++
      }
      for (; jt < arguments.length; jt++) qt(tt, arguments[jt]);
      return tt
    }

    function qt(tt, jt) {
      if ("string" == typeof jt) tt.appendChild(document.createTextNode(jt));
      else if (null == jt);
      else if (null != jt.nodeType) tt.appendChild(jt);
      else {
        if (!Array.isArray(jt)) throw new RangeError("Unsupported child node: " + jt);
        for (var bt = 0; bt < jt.length; bt++) qt(tt, jt[bt])
      }
    }
    bt.d(jt, {
      b: () => dt
    })
  },
  53736: (tt, jt, bt) => {
    bt.d(jt, {
      e: () => Wt
    });
    const dt = "undefined" == typeof Symbol ? "__\u037c" : Symbol.for("\u037c"),
      qt = "undefined" == typeof Symbol ? "__styleSet" + Math.floor(1e8 * Math.random()) : Symbol("styleSet"),
      Kt = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : {};
    class Wt {
      constructor(tt, jt) {
        this.rules = [];
        let {
          finish: bt
        } = jt || {};

        function dt(tt) {
          return /^@/.test(tt) ? [tt] : tt.split(/,\s*/)
        }

        function qt(tt, jt, Kt, Wt) {
          let Dt = [],
            Qt = /^@(\w+)\b/.exec(tt[0]),
            Ct = Qt && "keyframes" == Qt[1];
          if (Qt && null == jt) return Kt.push(tt[0] + ";");
          for (let bt in jt) {
            let Wt = jt[bt];
            if (/&/.test(bt)) qt(bt.split(/,\s*/).map((jt => tt.map((tt => jt.replace(/&/, tt))))).reduce(((tt, jt) => tt.concat(jt))), Wt, Kt);
            else if (Wt && "object" == typeof Wt) {
              if (!Qt) throw new RangeError("The value of a property (" + bt + ") should be a primitive value.");
              qt(dt(bt), Wt, Dt, Ct)
            } else null != Wt && Dt.push(bt.replace(/_.*/, "").replace(/[A-Z]/g, (tt => "-" + tt.toLowerCase())) + ": " + Wt + ";")
          }(Dt.length || Ct) && Kt.push((!bt || Qt || Wt ? tt : tt.map(bt)).join(", ") + " {" + Dt.join(" ") + "}")
        }
        for (let Kt in tt) qt(dt(Kt), tt[Kt], this.rules)
      }
      getRules() {
        return this.rules.join("\n")
      }
      static newName() {
        let tt = Kt[dt] || 1;
        return Kt[dt] = tt + 1, "\u037c" + tt.toString(36)
      }
      static mount(tt, jt, bt) {
        let dt = tt[qt],
          Kt = bt && bt.nonce;
        dt ? Kt && dt.setNonce(Kt) : dt = new Qt(tt, Kt), dt.mount(Array.isArray(jt) ? jt : [jt], tt)
      }
    }
    let Dt = new Map;
    class Qt {
      constructor(tt, jt) {
        let bt = tt.ownerDocument || tt,
          dt = bt.defaultView;
        if (!tt.head && tt.adoptedStyleSheets && dt.CSSStyleSheet) {
          let jt = Dt.get(bt);
          if (jt) return tt[qt] = jt;
          this.sheet = new dt.CSSStyleSheet, Dt.set(bt, this)
        } else this.styleTag = bt.createElement("style"), jt && this.styleTag.setAttribute("nonce", jt);
        this.modules = [], tt[qt] = this
      }
      mount(tt, jt) {
        let bt = this.sheet,
          dt = 0,
          qt = 0;
        for (let Kt = 0; Kt < tt.length; Kt++) {
          let jt = tt[Kt],
            Wt = this.modules.indexOf(jt);
          if (Wt < qt && Wt > -1 && (this.modules.splice(Wt, 1), qt--, Wt = -1), -1 == Wt) {
            if (this.modules.splice(qt++, 0, jt), bt)
              for (let tt = 0; tt < jt.rules.length; tt++) bt.insertRule(jt.rules[tt], dt++)
          } else {
            for (; qt < Wt;) dt += this.modules[qt++].rules.length;
            dt += jt.rules.length, qt++
          }
        }
        if (bt) jt.adoptedStyleSheets.indexOf(this.sheet) < 0 && (jt.adoptedStyleSheets = [this.sheet, ...jt.adoptedStyleSheets]);
        else {
          let tt = "";
          for (let jt = 0; jt < this.modules.length; jt++) tt += this.modules[jt].getRules() + "\n";
          this.styleTag.textContent = tt;
          let bt = jt.head || jt;
          this.styleTag.parentNode != bt && bt.insertBefore(this.styleTag, bt.firstChild)
        }
      }
      setNonce(tt) {
        this.styleTag && this.styleTag.getAttribute("nonce") != tt && this.styleTag.setAttribute("nonce", tt)
      }
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);