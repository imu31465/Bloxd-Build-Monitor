export const id = 660;
export const ids = [660];
export const modules = {
  57317: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => Pp,
      h: () => Mp,
      j: () => op,
      m: () => Gt,
      p: () => gp,
      s: () => et,
      u: () => Op
    });
    var Lt = ht(57322),
      Rt = ht(57327),
      At = ht(57347);
    class bt {
      constructor(tt, pt, ht, Lt) {
        this.state = tt, this.pos = pt, this.explicit = ht, this.view = Lt, this.abortListeners = [], this.abortOnDocChange = !1
      }
      tokenBefore(tt) {
        let pt = (0, At.qb)(this.state).resolveInner(this.pos, -1);
        for (; pt && tt.indexOf(pt.name) < 0;) pt = pt.parent;
        return pt ? {
          from: pt.from,
          to: this.pos,
          text: this.state.sliceDoc(pt.from, this.pos),
          type: pt.type
        } : null
      }
      matchBefore(tt) {
        let pt = this.state.doc.lineAt(this.pos),
          ht = Math.max(pt.from, this.pos - 250),
          Lt = pt.text.slice(ht - pt.from, this.pos - pt.from),
          Rt = Lt.search(Tt(tt, !1));
        return Rt < 0 ? null : {
          from: ht + Rt,
          to: this.pos,
          text: Lt.slice(Rt)
        }
      }
      get aborted() {
        return null == this.abortListeners
      }
      addEventListener(tt, pt, ht) {
        "abort" == tt && this.abortListeners && (this.abortListeners.push(pt), ht && ht.onDocChange && (this.abortOnDocChange = !0))
      }
    }

    function Ut(tt) {
      let pt = Object.keys(tt).join(""),
        ht = /\w/.test(pt);
      return ht && (pt = pt.replace(/\w/g, "")), `[${ht?"\\w":""}${pt.replace(/[^\w\s]/g,"\\$&")}]`
    }

    function Gt(tt) {
      let pt = tt.map((tt => "string" == typeof tt ? {
          label: tt
        } : tt)),
        [ht, Lt] = pt.every((tt => /^\w+$/.test(tt.label))) ? [/\w*$/, /\w+$/] : function(tt) {
          let pt = Object.create(null),
            ht = Object.create(null);
          for (let {
              label: Rt
            }
            of tt) {
            pt[Rt[0]] = !0;
            for (let tt = 1; tt < Rt.length; tt++) ht[Rt[tt]] = !0
          }
          let Lt = Ut(pt) + Ut(ht) + "*$";
          return [new RegExp("^" + Lt), new RegExp(Lt)]
        }(pt);
      return tt => {
        let Rt = tt.matchBefore(Lt);
        return Rt || tt.explicit ? {
          from: Rt ? Rt.from : tt.pos,
          options: pt,
          validFor: ht
        } : null
      }
    }

    function et(tt, pt) {
      return ht => {
        for (let pt = (0, At.qb)(ht.state).resolveInner(ht.pos, -1); pt; pt = pt.parent) {
          if (tt.indexOf(pt.name) > -1) return null;
          if (pt.type.isTop) break
        }
        return pt(ht)
      }
    }
    class kt {
      constructor(tt, pt, ht, Lt) {
        this.completion = tt, this.source = pt, this.match = ht, this.score = Lt
      }
    }

    function mt(tt) {
      return tt.selection.main.from
    }

    function Tt(tt, pt) {
      var ht;
      let {
        source: Lt
      } = tt, Rt = pt && "^" != Lt[0], At = "$" != Lt[Lt.length - 1];
      return Rt || At ? new RegExp(`${Rt?"^":""}(?:${Lt})${At?"$":""}`, null !== (ht = tt.flags) && void 0 !== ht ? ht : tt.ignoreCase ? "i" : "") : tt
    }
    const Ot = Lt.d.define();

    function rt(tt, pt, ht, Rt) {
      let {
        main: At
      } = tt.selection, bt = ht - At.from, Ut = Rt - At.from;
      return {
        ...tt.changeByRange((Gt => {
          if (Gt != At && ht != Rt && tt.sliceDoc(Gt.from + bt, Gt.from + Ut) != tt.sliceDoc(ht, Rt)) return {
            range: Gt
          };
          let et = tt.toText(pt);
          return {
            changes: {
              from: Gt.from + bt,
              to: Rt == At.from ? Gt.to : Gt.from + Ut,
              insert: et
            },
            range: Lt.n.cursor(Gt.from + bt + et.length)
          }
        })),
        scrollIntoView: !0,
        userEvent: "input.complete"
      }
    }
    const ft = new WeakMap;

    function Kt(tt) {
      if (!Array.isArray(tt)) return tt;
      let pt = ft.get(tt);
      return pt || ft.set(tt, pt = Gt(tt)), pt
    }
    const it = Lt.H.define(),
      qt = Lt.H.define();
    class ot {
      constructor(tt) {
        this.pattern = tt, this.chars = [], this.folded = [], this.any = [], this.precise = [], this.byWord = [], this.score = 0, this.matched = [];
        for (let pt = 0; pt < tt.length;) {
          let ht = (0, Lt.R)(tt, pt),
            Rt = (0, Lt.U)(ht);
          this.chars.push(ht);
          let At = tt.slice(pt, pt + Rt),
            bt = At.toUpperCase();
          this.folded.push((0, Lt.R)(bt == At ? At.toLowerCase() : bt, 0)), pt += Rt
        }
        this.astral = tt.length != this.chars.length
      }
      ret(tt, pt) {
        return this.score = tt, this.matched = pt, this
      }
      match(tt) {
        if (0 == this.pattern.length) return this.ret(-100, []);
        if (tt.length < this.pattern.length) return null;
        let {
          chars: pt,
          folded: ht,
          any: Rt,
          precise: At,
          byWord: bt
        } = this;
        if (1 == pt.length) {
          let Rt = (0, Lt.R)(tt, 0),
            At = (0, Lt.U)(Rt),
            bt = At == tt.length ? 0 : -100;
          if (Rt == pt[0]);
          else {
            if (Rt != ht[0]) return null;
            bt += -200
          }
          return this.ret(bt, [0, At])
        }
        let Ut = tt.indexOf(this.pattern);
        if (0 == Ut) return this.ret(tt.length == this.pattern.length ? 0 : -100, [0, this.pattern.length]);
        let Gt = pt.length,
          et = 0;
        if (Ut < 0) {
          for (let At = 0, bt = Math.min(tt.length, 200); At < bt && et < Gt;) {
            let bt = (0, Lt.R)(tt, At);
            bt != pt[et] && bt != ht[et] || (Rt[et++] = At), At += (0, Lt.U)(bt)
          }
          if (et < Gt) return null
        }
        let kt = 0,
          mt = 0,
          Tt = !1,
          Ot = 0,
          rt = -1,
          ft = -1,
          Kt = /[a-z]/.test(tt),
          it = !0;
        for (let qt = 0, ot = Math.min(tt.length, 200), It = 0; qt < ot && mt < Gt;) {
          let Rt = (0, Lt.R)(tt, qt);
          Ut < 0 && (kt < Gt && Rt == pt[kt] && (At[kt++] = qt), Ot < Gt && (Rt == pt[Ot] || Rt == ht[Ot] ? (0 == Ot && (rt = qt), ft = qt + 1, Ot++) : Ot = 0));
          let et, ot = Rt < 255 ? Rt >= 48 && Rt <= 57 || Rt >= 97 && Rt <= 122 ? 2 : Rt >= 65 && Rt <= 90 ? 1 : 0 : (et = (0, Lt.cb)(Rt)) != et.toLowerCase() ? 1 : et != et.toUpperCase() ? 2 : 0;
          (!qt || 1 == ot && Kt || 0 == It && 0 != ot) && (pt[mt] == Rt || ht[mt] == Rt && (Tt = !0) ? bt[mt++] = qt : bt.length && (it = !1)), It = ot, qt += (0, Lt.U)(Rt)
        }
        return mt == Gt && 0 == bt[0] && it ? this.result((Tt ? -200 : 0) - 100, bt, tt) : Ot == Gt && 0 == rt ? this.ret(-200 - tt.length + (ft == tt.length ? 0 : -100), [0, ft]) : Ut > -1 ? this.ret(-700 - tt.length, [Ut, Ut + this.pattern.length]) : Ot == Gt ? this.ret(-900 - tt.length, [rt, ft]) : mt == Gt ? this.result((Tt ? -200 : 0) - 100 - 700 + (it ? 0 : -1100), bt, tt) : 2 == pt.length ? null : this.result((Rt[0] ? -700 : 0) - 200 - 1100, Rt, tt)
      }
      result(tt, pt, ht) {
        let Rt = [],
          At = 0;
        for (let bt of pt) {
          let tt = bt + (this.astral ? (0, Lt.U)((0, Lt.R)(ht, bt)) : 1);
          At && Rt[At - 1] == bt ? Rt[At - 1] = tt : (Rt[At++] = bt, Rt[At++] = tt)
        }
        return this.ret(tt - ht.length, Rt)
      }
    }
    class It {
      constructor(tt) {
        this.pattern = tt, this.matched = [], this.score = 0, this.folded = tt.toLowerCase()
      }
      match(tt) {
        if (tt.length < this.pattern.length) return null;
        let pt = tt.slice(0, this.pattern.length),
          ht = pt == this.pattern ? 0 : pt.toLowerCase() == this.folded ? -200 : null;
        return null == ht ? null : (this.matched = [0, pt.length], this.score = ht + (tt.length == this.pattern.length ? 0 : -100), this)
      }
    }
    const Qt = Lt.r.define({
      combine: tt => (0, Lt.X)(tt, {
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
        positionInfo: Bt,
        filterStrict: !1,
        compareCompletions: (tt, pt) => (tt.sortText || tt.label).localeCompare(pt.sortText || pt.label),
        interactionDelay: 75,
        updateSyncTime: 100
      }, {
        defaultKeymap: (tt, pt) => tt && pt,
        closeOnBlur: (tt, pt) => tt && pt,
        icons: (tt, pt) => tt && pt,
        tooltipClass: (tt, pt) => ht => Yt(tt(ht), pt(ht)),
        optionClass: (tt, pt) => ht => Yt(tt(ht), pt(ht)),
        addToOptions: (tt, pt) => tt.concat(pt),
        filterStrict: (tt, pt) => tt || pt
      })
    });

    function Yt(tt, pt) {
      return tt ? pt ? tt + " " + pt : tt : pt
    }

    function Bt(tt, pt, ht, Lt, At, bt) {
      let Ut, Gt, et = tt.textDirection == Rt.f.RTL,
        kt = et,
        mt = !1,
        Tt = "top",
        Ot = pt.left - At.left,
        rt = At.right - pt.right,
        ft = Lt.right - Lt.left,
        Kt = Lt.bottom - Lt.top;
      if (kt && Ot < Math.min(ft, rt) ? kt = !1 : !kt && rt < Math.min(ft, Ot) && (kt = !0), ft <= (kt ? Ot : rt)) Ut = Math.max(At.top, Math.min(ht.top, At.bottom - Kt)) - pt.top, Gt = Math.min(400, kt ? Ot : rt);
      else {
        mt = !0, Gt = Math.min(400, (et ? pt.right : At.right - pt.left) - 30);
        let tt = At.bottom - pt.bottom;
        tt >= Kt || tt > pt.top ? Ut = ht.bottom - pt.top : (Tt = "bottom", Ut = pt.bottom - ht.top)
      }
      return {
        style: `${Tt}: ${Ut/((pt.bottom-pt.top)/bt.offsetHeight)}px; max-width: ${Gt/((pt.right-pt.left)/bt.offsetWidth)}px`,
        class: "cm-completionInfo-" + (mt ? et ? "left-narrow" : "right-narrow" : kt ? "left" : "right")
      }
    }
    const Dt = Lt.H.define();

    function Mt(tt, pt, ht) {
      if (tt <= ht) return {
        from: 0,
        to: tt
      };
      if (pt < 0 && (pt = 0), pt <= tt >> 1) {
        let tt = Math.floor(pt / ht);
        return {
          from: tt * ht,
          to: (tt + 1) * ht
        }
      }
      let Lt = Math.floor((tt - pt) / ht);
      return {
        from: tt - (Lt + 1) * ht,
        to: tt - Lt * ht
      }
    }
    class Ct {
      constructor(tt, pt, ht) {
        this.view = tt, this.stateField = pt, this.applyCompletion = ht, this.info = null, this.infoDestroy = null, this.placeInfoReq = {
          read: () => this.measureInfo(),
          write: tt => this.placeInfo(tt),
          key: this
        }, this.space = null, this.currentClass = "";
        let Lt = tt.state.field(pt),
          {
            options: Rt,
            selected: At
          } = Lt.open,
          bt = tt.state.facet(Qt);
        this.optionContent = function(tt) {
          let pt = tt.addToOptions.slice();
          return tt.icons && pt.push({
            render(tt) {
              let pt = document.createElement("div");
              return pt.classList.add("cm-completionIcon"), tt.type && pt.classList.add(...tt.type.split(/\s+/g).map((tt => "cm-completionIcon-" + tt))), pt.setAttribute("aria-hidden", "true"), pt
            },
            position: 20
          }), pt.push({
            render(tt, pt, ht, Lt) {
              let Rt = document.createElement("span");
              Rt.className = "cm-completionLabel";
              let At = tt.displayLabel || tt.label,
                bt = 0;
              for (let Ut = 0; Ut < Lt.length;) {
                let tt = Lt[Ut++],
                  pt = Lt[Ut++];
                tt > bt && Rt.appendChild(document.createTextNode(At.slice(bt, tt)));
                let ht = Rt.appendChild(document.createElement("span"));
                ht.appendChild(document.createTextNode(At.slice(tt, pt))), ht.className = "cm-completionMatchedText", bt = pt
              }
              return bt < At.length && Rt.appendChild(document.createTextNode(At.slice(bt))), Rt
            },
            position: 50
          }, {
            render(tt) {
              if (!tt.detail) return null;
              let pt = document.createElement("span");
              return pt.className = "cm-completionDetail", pt.textContent = tt.detail, pt
            },
            position: 80
          }), pt.sort(((tt, pt) => tt.position - pt.position)).map((tt => tt.render))
        }(bt), this.optionClass = bt.optionClass, this.tooltipClass = bt.tooltipClass, this.range = Mt(Rt.length, At, bt.maxRenderedOptions), this.dom = document.createElement("div"), this.dom.className = "cm-tooltip-autocomplete", this.updateTooltipClass(tt.state), this.dom.addEventListener("mousedown", (ht => {
          let {
            options: Lt
          } = tt.state.field(pt).open;
          for (let pt, Rt = ht.target; Rt && Rt != this.dom; Rt = Rt.parentNode)
            if ("LI" == Rt.nodeName && (pt = /-(\d+)$/.exec(Rt.id)) && +pt[1] < Lt.length) return this.applyCompletion(tt, Lt[+pt[1]]), void ht.preventDefault();
          if (ht.target == this.list) {
            let pt = this.list.classList.contains("cm-completionListIncompleteTop") && ht.clientY < this.list.firstChild.getBoundingClientRect().top ? this.range.from - 1 : this.list.classList.contains("cm-completionListIncompleteBottom") && ht.clientY > this.list.lastChild.getBoundingClientRect().bottom ? this.range.to : null;
            null != pt && (tt.dispatch({
              effects: Dt.of(pt)
            }), ht.preventDefault())
          }
        })), this.dom.addEventListener("focusout", (pt => {
          let ht = tt.state.field(this.stateField, !1);
          ht && ht.tooltip && tt.state.facet(Qt).closeOnBlur && pt.relatedTarget != tt.contentDOM && tt.dispatch({
            effects: qt.of(null)
          })
        })), this.showOptions(Rt, Lt.id)
      }
      mount() {
        this.updateSel()
      }
      showOptions(tt, pt) {
        this.list && this.list.remove(), this.list = this.dom.appendChild(this.createListBox(tt, pt, this.range)), this.list.addEventListener("scroll", (() => {
          this.info && this.view.requestMeasure(this.placeInfoReq)
        }))
      }
      update(tt) {
        var pt;
        let ht = tt.state.field(this.stateField),
          Lt = tt.startState.field(this.stateField);
        if (this.updateTooltipClass(tt.state), ht != Lt) {
          let {
            options: Rt,
            selected: At,
            disabled: bt
          } = ht.open;
          Lt.open && Lt.open.options == Rt || (this.range = Mt(Rt.length, At, tt.state.facet(Qt).maxRenderedOptions), this.showOptions(Rt, ht.id)), this.updateSel(), bt != (null === (pt = Lt.open) || void 0 === pt ? void 0 : pt.disabled) && this.dom.classList.toggle("cm-tooltip-autocomplete-disabled", !!bt)
        }
      }
      updateTooltipClass(tt) {
        let pt = this.tooltipClass(tt);
        if (pt != this.currentClass) {
          for (let tt of this.currentClass.split(" ")) tt && this.dom.classList.remove(tt);
          for (let tt of pt.split(" ")) tt && this.dom.classList.add(tt);
          this.currentClass = pt
        }
      }
      positioned(tt) {
        this.space = tt, this.info && this.view.requestMeasure(this.placeInfoReq)
      }
      updateSel() {
        let tt = this.view.state.field(this.stateField),
          pt = tt.open;
        (pt.selected > -1 && pt.selected < this.range.from || pt.selected >= this.range.to) && (this.range = Mt(pt.options.length, pt.selected, this.view.state.facet(Qt).maxRenderedOptions), this.showOptions(pt.options, tt.id));
        let ht = this.updateSelectedOption(pt.selected);
        if (ht) {
          this.destroyInfo();
          let {
            completion: Lt
          } = pt.options[pt.selected], {
            info: At
          } = Lt;
          if (!At) return;
          let bt = "string" === typeof At ? document.createTextNode(At) : At(Lt);
          if (!bt) return;
          "then" in bt ? bt.then((pt => {
            pt && this.view.state.field(this.stateField, !1) == tt && this.addInfoPane(pt, Lt)
          })).catch((tt => (0, Rt.X)(this.view.state, tt, "completion info"))) : (this.addInfoPane(bt, Lt), ht.setAttribute("aria-describedby", this.info.id))
        }
      }
      addInfoPane(tt, pt) {
        this.destroyInfo();
        let ht = this.info = document.createElement("div");
        if (ht.className = "cm-tooltip cm-completionInfo", ht.id = "cm-completionInfo-" + Math.floor(65535 * Math.random()).toString(16), null != tt.nodeType) ht.appendChild(tt), this.infoDestroy = null;
        else {
          let {
            dom: pt,
            destroy: Lt
          } = tt;
          ht.appendChild(pt), this.infoDestroy = Lt || null
        }
        this.dom.appendChild(ht), this.view.requestMeasure(this.placeInfoReq)
      }
      updateSelectedOption(tt) {
        let pt = null;
        for (let ht = this.list.firstChild, Lt = this.range.from; ht; ht = ht.nextSibling, Lt++) "LI" == ht.nodeName && ht.id ? Lt == tt ? ht.hasAttribute("aria-selected") || (ht.setAttribute("aria-selected", "true"), pt = ht) : ht.hasAttribute("aria-selected") && (ht.removeAttribute("aria-selected"), ht.removeAttribute("aria-describedby")) : Lt--;
        return pt && function(tt, pt) {
          let ht = tt.getBoundingClientRect(),
            Lt = pt.getBoundingClientRect(),
            Rt = ht.height / tt.offsetHeight;
          Lt.top < ht.top ? tt.scrollTop -= (ht.top - Lt.top) / Rt : Lt.bottom > ht.bottom && (tt.scrollTop += (Lt.bottom - ht.bottom) / Rt)
        }(this.list, pt), pt
      }
      measureInfo() {
        let tt = this.dom.querySelector("[aria-selected]");
        if (!tt || !this.info) return null;
        let pt = this.dom.getBoundingClientRect(),
          ht = this.info.getBoundingClientRect(),
          Lt = tt.getBoundingClientRect(),
          Rt = this.space;
        if (!Rt) {
          let tt = this.dom.ownerDocument.documentElement;
          Rt = {
            left: 0,
            top: 0,
            right: tt.clientWidth,
            bottom: tt.clientHeight
          }
        }
        return Lt.top > Math.min(Rt.bottom, pt.bottom) - 10 || Lt.bottom < Math.max(Rt.top, pt.top) + 10 ? null : this.view.state.facet(Qt).positionInfo(this.view, pt, Lt, ht, Rt, this.dom)
      }
      placeInfo(tt) {
        this.info && (tt ? (tt.style && (this.info.style.cssText = tt.style), this.info.className = "cm-tooltip cm-completionInfo " + (tt.class || "")) : this.info.style.cssText = "top: -1e6px")
      }
      createListBox(tt, pt, ht) {
        const Lt = document.createElement("ul");
        Lt.id = pt, Lt.setAttribute("role", "listbox"), Lt.setAttribute("aria-expanded", "true"), Lt.setAttribute("aria-label", this.view.state.phrase("Completions")), Lt.addEventListener("mousedown", (tt => {
          tt.target == Lt && tt.preventDefault()
        }));
        let Rt = null;
        for (let At = ht.from; At < ht.to; At++) {
          let {
            completion: bt,
            match: Ut
          } = tt[At], {
            section: Gt
          } = bt;
          if (Gt) {
            let tt = "string" == typeof Gt ? Gt : Gt.name;
            if (tt != Rt && (At > ht.from || 0 == ht.from))
              if (Rt = tt, "string" != typeof Gt && Gt.header) Lt.appendChild(Gt.header(Gt));
              else {
                Lt.appendChild(document.createElement("completion-section")).textContent = tt
              }
          }
          const et = Lt.appendChild(document.createElement("li"));
          et.id = pt + "-" + At, et.setAttribute("role", "option");
          let kt = this.optionClass(bt);
          kt && (et.className = kt);
          for (let tt of this.optionContent) {
            let pt = tt(bt, this.view.state, this.view, Ut);
            pt && et.appendChild(pt)
          }
        }
        return ht.from && Lt.classList.add("cm-completionListIncompleteTop"), ht.to < tt.length && Lt.classList.add("cm-completionListIncompleteBottom"), Lt
      }
      destroyInfo() {
        this.info && (this.infoDestroy && this.infoDestroy(), this.info.remove(), this.info = null)
      }
      destroy() {
        this.destroyInfo()
      }
    }

    function jt(tt, pt) {
      return ht => new Ct(ht, tt, pt)
    }

    function lt(tt) {
      return 100 * (tt.boost || 0) + (tt.apply ? 10 : 0) + (tt.info ? 5 : 0) + (tt.type ? 1 : 0)
    }
    class Xt {
      constructor(tt, pt, ht, Lt, Rt, At) {
        this.options = tt, this.attrs = pt, this.tooltip = ht, this.timestamp = Lt, this.selected = Rt, this.disabled = At
      }
      setSelected(tt, pt) {
        return tt == this.selected || tt >= this.options.length ? this : new Xt(this.options, ut(pt, tt), this.tooltip, this.timestamp, tt, this.disabled)
      }
      static build(tt, pt, ht, Lt, Rt, At) {
        if (Lt && !At && tt.some((tt => tt.isPending))) return Lt.setDisabled();
        let bt = function(tt, pt) {
          let ht = [],
            Lt = null,
            Rt = null,
            At = tt => {
              ht.push(tt);
              let {
                section: pt
              } = tt.completion;
              if (pt) {
                Lt || (Lt = []);
                let tt = "string" == typeof pt ? pt : pt.name;
                Lt.some((pt => pt.name == tt)) || Lt.push("string" == typeof pt ? {
                  name: tt
                } : pt)
              }
            },
            bt = pt.facet(Qt);
          for (let mt of tt)
            if (mt.hasResult()) {
              let tt = mt.result.getMatch;
              if (!1 === mt.result.filter)
                for (let pt of mt.result.options) At(new kt(pt, mt.source, tt ? tt(pt) : [], 1e9 - ht.length));
              else {
                let ht, Lt = pt.sliceDoc(mt.from, mt.to),
                  Ut = bt.filterStrict ? new It(Lt) : new ot(Lt);
                for (let pt of mt.result.options)
                  if (ht = Ut.match(pt.label)) {
                    let Lt = pt.displayLabel ? tt ? tt(pt, ht.matched) : [] : ht.matched,
                      bt = ht.score + (pt.boost || 0);
                    if (At(new kt(pt, mt.source, Lt, bt)), "object" == typeof pt.section && "dynamic" === pt.section.rank) {
                      let {
                        name: tt
                      } = pt.section;
                      Rt || (Rt = Object.create(null)), Rt[tt] = Math.max(bt, Rt[tt] || -1e9)
                    }
                  }
              }
            } if (Lt) {
            let tt = Object.create(null),
              pt = 0,
              At = (tt, pt) => ("dynamic" === tt.rank && "dynamic" === pt.rank ? Rt[pt.name] - Rt[tt.name] : 0) || ("number" == typeof tt.rank ? tt.rank : 1e9) - ("number" == typeof pt.rank ? pt.rank : 1e9) || (tt.name < pt.name ? -1 : 1);
            for (let ht of Lt.sort(At)) pt -= 1e5, tt[ht.name] = pt;
            for (let Lt of ht) {
              let {
                section: pt
              } = Lt.completion;
              pt && (Lt.score += tt["string" == typeof pt ? pt : pt.name])
            }
          }
          let Ut = [],
            Gt = null,
            et = bt.compareCompletions;
          for (let kt of ht.sort(((tt, pt) => pt.score - tt.score || et(tt.completion, pt.completion)))) {
            let tt = kt.completion;
            !Gt || Gt.label != tt.label || Gt.detail != tt.detail || null != Gt.type && null != tt.type && Gt.type != tt.type || Gt.apply != tt.apply || Gt.boost != tt.boost ? Ut.push(kt) : lt(kt.completion) > lt(Gt) && (Ut[Ut.length - 1] = kt), Gt = kt.completion
          }
          return Ut
        }(tt, pt);
        if (!bt.length) return Lt && tt.some((tt => tt.isPending)) ? Lt.setDisabled() : null;
        let Ut = pt.facet(Qt).selectOnOpen ? 0 : -1;
        if (Lt && Lt.selected != Ut && -1 != Lt.selected) {
          let tt = Lt.options[Lt.selected].completion;
          for (let pt = 0; pt < bt.length; pt++)
            if (bt[pt].completion == tt) {
              Ut = pt;
              break
            }
        }
        return new Xt(bt, ut(ht, Ut), {
          pos: tt.reduce(((tt, pt) => pt.hasResult() ? Math.min(tt, pt.from) : tt), 1e8),
          create: Nt,
          above: Rt.aboveCursor
        }, Lt ? Lt.timestamp : Date.now(), Ut, !1)
      }
      map(tt) {
        return new Xt(this.options, this.attrs, {
          ...this.tooltip,
          pos: tt.mapPos(this.tooltip.pos)
        }, this.timestamp, this.selected, this.disabled)
      }
      setDisabled() {
        return new Xt(this.options, this.attrs, this.tooltip, this.timestamp, this.selected, !0)
      }
    }
    class st {
      constructor(tt, pt, ht) {
        this.active = tt, this.id = pt, this.open = ht
      }
      static start() {
        return new st(Pt, "cm-ac-" + Math.floor(2e6 * Math.random()).toString(36), null)
      }
      update(tt) {
        let {
          state: pt
        } = tt, ht = pt.facet(Qt), Lt = (ht.override || pt.languageDataAt("autocomplete", mt(pt)).map(Kt)).map((pt => (this.active.find((tt => tt.source == pt)) || new Ft(pt, this.active.some((tt => 0 != tt.state)) ? 1 : 0)).update(tt, ht)));
        Lt.length == this.active.length && Lt.every(((tt, pt) => tt == this.active[pt])) && (Lt = this.active);
        let Rt = this.open,
          At = tt.effects.some((tt => tt.is(vt)));
        Rt && tt.docChanged && (Rt = Rt.map(tt.changes)), tt.selection || Lt.some((pt => pt.hasResult() && tt.changes.touchesRange(pt.from, pt.to))) || ! function(tt, pt) {
          if (tt == pt) return !0;
          for (let ht = 0, Lt = 0;;) {
            for (; ht < tt.length && !tt[ht].hasResult();) ht++;
            for (; Lt < pt.length && !pt[Lt].hasResult();) Lt++;
            let Rt = ht == tt.length,
              At = Lt == pt.length;
            if (Rt || At) return Rt == At;
            if (tt[ht++].result != pt[Lt++].result) return !1
          }
        }(Lt, this.active) || At ? Rt = Xt.build(Lt, pt, this.id, Rt, ht, At) : Rt && Rt.disabled && !Lt.some((tt => tt.isPending)) && (Rt = null), !Rt && Lt.every((tt => !tt.isPending)) && Lt.some((tt => tt.hasResult())) && (Lt = Lt.map((tt => tt.hasResult() ? new Ft(tt.source, 0) : tt)));
        for (let bt of tt.effects) bt.is(Dt) && (Rt = Rt && Rt.setSelected(bt.value, this.id));
        return Lt == this.active && Rt == this.open ? this : new st(Lt, this.id, Rt)
      }
      get tooltip() {
        return this.open ? this.open.tooltip : null
      }
      get attrs() {
        return this.open ? this.open.attrs : this.active.length ? dt : Wt
      }
    }
    const dt = {
        "aria-autocomplete": "list"
      },
      Wt = {};

    function ut(tt, pt) {
      let ht = {
        "aria-autocomplete": "list",
        "aria-haspopup": "listbox",
        "aria-controls": tt
      };
      return pt > -1 && (ht["aria-activedescendant"] = tt + "-" + pt), ht
    }
    const Pt = [];

    function gt(tt, pt) {
      if (tt.isUserEvent("input.complete")) {
        let ht = tt.annotation(Ot);
        if (ht && pt.activateOnCompletion(ht)) return 12
      }
      let ht = tt.isUserEvent("input.type");
      return ht && pt.activateOnTyping ? 5 : ht ? 1 : tt.isUserEvent("delete.backward") ? 2 : tt.selection ? 8 : tt.docChanged ? 16 : 0
    }
    class Ft {
      constructor(tt, pt) {
        let ht = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this.source = tt, this.state = pt, this.explicit = ht
      }
      hasResult() {
        return !1
      }
      get isPending() {
        return 1 == this.state
      }
      update(tt, pt) {
        let ht = gt(tt, pt),
          Lt = this;
        (8 & ht || 16 & ht && this.touches(tt)) && (Lt = new Ft(Lt.source, 0)), 4 & ht && 0 == Lt.state && (Lt = new Ft(this.source, 1)), Lt = Lt.updateFor(tt, ht);
        for (let Rt of tt.effects)
          if (Rt.is(it)) Lt = new Ft(Lt.source, 1, Rt.value);
          else if (Rt.is(qt)) Lt = new Ft(Lt.source, 0);
        else if (Rt.is(vt))
          for (let tt of Rt.value) tt.source == Lt.source && (Lt = tt);
        return Lt
      }
      updateFor(tt, pt) {
        return this.map(tt.changes)
      }
      map(tt) {
        return this
      }
      touches(tt) {
        return tt.changes.touchesRange(mt(tt.state))
      }
    }
    class nt extends Ft {
      constructor(tt, pt, ht, Lt, Rt, At) {
        super(tt, 3, pt), this.limit = ht, this.result = Lt, this.from = Rt, this.to = At
      }
      hasResult() {
        return !0
      }
      updateFor(tt, pt) {
        var ht;
        if (!(3 & pt)) return this.map(tt.changes);
        let Lt = this.result;
        Lt.map && !tt.changes.empty && (Lt = Lt.map(Lt, tt.changes));
        let Rt = tt.changes.mapPos(this.from),
          At = tt.changes.mapPos(this.to, 1),
          Ut = mt(tt.state);
        if (Ut > At || !Lt || 2 & pt && (mt(tt.startState) == this.from || Ut < this.limit)) return new Ft(this.source, 4 & pt ? 1 : 0);
        let Gt = tt.changes.mapPos(this.limit);
        return function(tt, pt, ht, Lt) {
          if (!tt) return !1;
          let Rt = pt.sliceDoc(ht, Lt);
          return "function" == typeof tt ? tt(Rt, ht, Lt, pt) : Tt(tt, !0).test(Rt)
        }(Lt.validFor, tt.state, Rt, At) ? new nt(this.source, this.explicit, Gt, Lt, Rt, At) : Lt.update && (Lt = Lt.update(Lt, Rt, At, new bt(tt.state, Ut, !1))) ? new nt(this.source, this.explicit, Gt, Lt, Lt.from, null !== (ht = Lt.to) && void 0 !== ht ? ht : mt(tt.state)) : new Ft(this.source, 1, this.explicit)
      }
      map(tt) {
        if (tt.empty) return this;
        return (this.result.map ? this.result.map(this.result, tt) : this.result) ? new nt(this.source, this.explicit, tt.mapPos(this.limit), this.result, tt.mapPos(this.from), tt.mapPos(this.to, 1)) : new Ft(this.source, 0)
      }
      touches(tt) {
        return tt.changes.touchesRange(this.from, this.to)
      }
    }
    const vt = Lt.H.define({
        map: (tt, pt) => tt.map((tt => tt.map(pt)))
      }),
      Zt = Lt.K.define({
        create: () => st.start(),
        update: (tt, pt) => tt.update(pt),
        provide: tt => [Rt.gb.from(tt, (tt => tt.tooltip)), Rt.g.contentAttributes.from(tt, (tt => tt.attrs))]
      });

    function yt(tt, pt) {
      const ht = pt.completion.apply || pt.completion.label;
      let Lt = tt.state.field(Zt).active.find((tt => tt.source == pt.source));
      return Lt instanceof nt && ("string" == typeof ht ? tt.dispatch({
        ...rt(tt.state, ht, Lt.from, Lt.to),
        annotations: Ot.of(pt.completion)
      }) : ht(tt, pt.completion, Lt.from, Lt.to), !0)
    }
    const Nt = jt(Zt, yt);

    function wt(tt) {
      let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "option";
      return ht => {
        let Lt = ht.state.field(Zt, !1);
        if (!Lt || !Lt.open || Lt.open.disabled || Date.now() - Lt.open.timestamp < ht.state.facet(Qt).interactionDelay) return !1;
        let At, bt = 1;
        "page" == pt && (At = (0, Rt.B)(ht, Lt.open.tooltip)) && (bt = Math.max(2, Math.floor(At.dom.offsetHeight / At.dom.querySelector("li").offsetHeight) - 1));
        let {
          length: Ut
        } = Lt.open.options, Gt = Lt.open.selected > -1 ? Lt.open.selected + bt * (tt ? 1 : -1) : tt ? 0 : Ut - 1;
        return Gt < 0 ? Gt = "page" == pt ? 0 : Ut - 1 : Gt >= Ut && (Gt = "page" == pt ? Ut - 1 : 0), ht.dispatch({
          effects: Dt.of(Gt)
        }), !0
      }
    }
    const xt = tt => !!tt.state.field(Zt, !1) && (tt.dispatch({
      effects: it.of(!0)
    }), !0);
    class Ht {
      constructor(tt, pt) {
        this.active = tt, this.context = pt, this.time = Date.now(), this.updates = [], this.done = void 0
      }
    }
    const Vt = Rt.l.fromClass(class {
        constructor(tt) {
          this.view = tt, this.debounceUpdate = -1, this.running = [], this.debounceAccept = -1, this.pendingStart = !1, this.composing = 0;
          for (let pt of tt.state.field(Zt).active) pt.isPending && this.startQuery(pt)
        }
        update(tt) {
          let pt = tt.state.field(Zt),
            ht = tt.state.facet(Qt);
          if (!tt.selectionSet && !tt.docChanged && tt.startState.field(Zt) == pt) return;
          let Lt = tt.transactions.some((tt => {
            let pt = gt(tt, ht);
            return 8 & pt || (tt.selection || tt.docChanged) && !(3 & pt)
          }));
          for (let Ut = 0; Ut < this.running.length; Ut++) {
            let pt = this.running[Ut];
            if (Lt || pt.context.abortOnDocChange && tt.docChanged || pt.updates.length + tt.transactions.length > 50 && Date.now() - pt.time > 1e3) {
              for (let tt of pt.context.abortListeners) try {
                tt()
              } catch (bt) {
                (0, Rt.X)(this.view.state, bt)
              }
              pt.context.abortListeners = null, this.running.splice(Ut--, 1)
            } else pt.updates.push(...tt.transactions)
          }
          this.debounceUpdate > -1 && clearTimeout(this.debounceUpdate), tt.transactions.some((tt => tt.effects.some((tt => tt.is(it))))) && (this.pendingStart = !0);
          let At = this.pendingStart ? 50 : ht.activateOnTypingDelay;
          if (this.debounceUpdate = pt.active.some((tt => tt.isPending && !this.running.some((pt => pt.active.source == tt.source)))) ? setTimeout((() => this.startUpdate()), At) : -1, 0 != this.composing)
            for (let Rt of tt.transactions) Rt.isUserEvent("input.type") ? this.composing = 2 : 2 == this.composing && Rt.selection && (this.composing = 3)
        }
        startUpdate() {
          this.debounceUpdate = -1, this.pendingStart = !1;
          let {
            state: tt
          } = this.view, pt = tt.field(Zt);
          for (let ht of pt.active) ht.isPending && !this.running.some((tt => tt.active.source == ht.source)) && this.startQuery(ht);
          this.running.length && pt.open && pt.open.disabled && (this.debounceAccept = setTimeout((() => this.accept()), this.view.state.facet(Qt).updateSyncTime))
        }
        startQuery(tt) {
          let {
            state: pt
          } = this.view, ht = mt(pt), Lt = new bt(pt, ht, tt.explicit, this.view), At = new Ht(tt, Lt);
          this.running.push(At), Promise.resolve(tt.source(Lt)).then((tt => {
            At.context.aborted || (At.done = tt || null, this.scheduleAccept())
          }), (tt => {
            this.view.dispatch({
              effects: qt.of(null)
            }), (0, Rt.X)(this.view.state, tt)
          }))
        }
        scheduleAccept() {
          this.running.every((tt => void 0 !== tt.done)) ? this.accept() : this.debounceAccept < 0 && (this.debounceAccept = setTimeout((() => this.accept()), this.view.state.facet(Qt).updateSyncTime))
        }
        accept() {
          var tt;
          this.debounceAccept > -1 && clearTimeout(this.debounceAccept), this.debounceAccept = -1;
          let pt = [],
            ht = this.view.state.facet(Qt),
            Lt = this.view.state.field(Zt);
          for (let Rt = 0; Rt < this.running.length; Rt++) {
            let At = this.running[Rt];
            if (void 0 === At.done) continue;
            if (this.running.splice(Rt--, 1), At.done) {
              let Lt = mt(At.updates.length ? At.updates[0].startState : this.view.state),
                Rt = Math.min(Lt, At.done.from + (At.active.explicit ? 0 : 1)),
                bt = new nt(At.active.source, At.active.explicit, Rt, At.done, At.done.from, null !== (tt = At.done.to) && void 0 !== tt ? tt : Lt);
              for (let tt of At.updates) bt = bt.update(tt, ht);
              if (bt.hasResult()) {
                pt.push(bt);
                continue
              }
            }
            let bt = Lt.active.find((tt => tt.source == At.active.source));
            if (bt && bt.isPending)
              if (null == At.done) {
                let tt = new Ft(At.active.source, 0);
                for (let pt of At.updates) tt = tt.update(pt, ht);
                tt.isPending || pt.push(tt)
              } else this.startQuery(bt)
          }(pt.length || Lt.open && Lt.open.disabled) && this.view.dispatch({
            effects: vt.of(pt)
          })
        }
      }, {
        eventHandlers: {
          blur(tt) {
            let pt = this.view.state.field(Zt, !1);
            if (pt && pt.tooltip && this.view.state.facet(Qt).closeOnBlur) {
              let ht = pt.open && (0, Rt.B)(this.view, pt.open.tooltip);
              ht && ht.dom.contains(tt.relatedTarget) || setTimeout((() => this.view.dispatch({
                effects: qt.of(null)
              })), 10)
            }
          },
          compositionstart() {
            this.composing = 1
          },
          compositionend() {
            3 == this.composing && setTimeout((() => this.view.dispatch({
              effects: it.of(!1)
            })), 20), this.composing = 0
          }
        }
      }),
      ct = "object" == typeof navigator && /Win/.test(navigator.platform),
      zt = Lt.y.highest(Rt.g.domEventHandlers({
        keydown(tt, pt) {
          let ht = pt.state.field(Zt, !1);
          if (!ht || !ht.open || ht.open.disabled || ht.open.selected < 0 || tt.key.length > 1 || tt.ctrlKey && (!ct || !tt.altKey) || tt.metaKey) return !1;
          let Lt = ht.open.options[ht.open.selected],
            Rt = ht.active.find((tt => tt.source == Lt.source)),
            At = Lt.completion.commitCharacters || Rt.result.commitCharacters;
          return At && At.indexOf(tt.key) > -1 && yt(pt, Lt), !1
        }
      })),
      Et = Rt.g.baseTheme({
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
    class St {
      constructor(tt, pt, ht, Lt) {
        this.field = tt, this.line = pt, this.from = ht, this.to = Lt
      }
    }
    class Jt {
      constructor(tt, pt, ht) {
        this.field = tt, this.from = pt, this.to = ht
      }
      map(tt) {
        let pt = tt.mapPos(this.from, -1, Lt.u.TrackDel),
          ht = tt.mapPos(this.to, 1, Lt.u.TrackDel);
        return null == pt || null == ht ? null : new Jt(this.field, pt, ht)
      }
    }
    class tp {
      constructor(tt, pt) {
        this.lines = tt, this.fieldPositions = pt
      }
      instantiate(tt, pt) {
        let ht = [],
          Lt = [pt],
          Rt = tt.doc.lineAt(pt),
          bt = /^\s*/.exec(Rt.text)[0];
        for (let Gt of this.lines) {
          if (ht.length) {
            let ht = bt,
              Rt = /^\t*/.exec(Gt)[0].length;
            for (let pt = 0; pt < Rt; pt++) ht += tt.facet(At.db);
            Lt.push(pt + ht.length - Rt), Gt = ht + Gt.slice(Rt)
          }
          ht.push(Gt), pt += Gt.length + 1
        }
        let Ut = this.fieldPositions.map((tt => new Jt(tt.field, Lt[tt.line] + tt.from, Lt[tt.line] + tt.to)));
        return {
          text: ht,
          CK: Ut
        }
      }
      static parse(tt) {
        let pt, ht = [],
          Lt = [],
          Rt = [];
        for (let At of tt.split(/\r\n?|\n/)) {
          for (; pt = /[#$]\{(?:(\d+)(?::([^{}]*))?|((?:\\[{}]|[^{}])*))\}/.exec(At);) {
            let tt = pt[1] ? +pt[1] : null,
              bt = pt[2] || pt[3] || "",
              Ut = -1,
              Gt = bt.replace(/\\[{}]/g, (tt => tt[1]));
            for (let pt = 0; pt < ht.length; pt++)(null != tt ? ht[pt].seq == tt : Gt && ht[pt].name == Gt) && (Ut = pt);
            if (Ut < 0) {
              let pt = 0;
              for (; pt < ht.length && (null == tt || null != ht[pt].seq && ht[pt].seq < tt);) pt++;
              ht.splice(pt, 0, {
                seq: tt,
                name: Gt
              }), Ut = pt;
              for (let tt of Rt) tt.field >= Ut && tt.field++
            }
            for (let ht of Rt)
              if (ht.line == Lt.length && ht.from > pt.index) {
                let tt = pt[2] ? 3 + (pt[1] || "").length : 2;
                ht.from -= tt, ht.to -= tt
              } Rt.push(new St(Ut, Lt.length, pt.index, pt.index + Gt.length)), At = At.slice(0, pt.index) + bt + At.slice(pt.index + pt[0].length)
          }
          At = At.replace(/\\([{}])/g, ((tt, pt, ht) => {
            for (let At of Rt) At.line == Lt.length && At.from > ht && (At.from--, At.to--);
            return pt
          })), Lt.push(At)
        }
        return new tp(Lt, Rt)
      }
    }
    let pp = Rt.c.widget({
        widget: new class extends Rt.m {
          toDOM() {
            let tt = document.createElement("span");
            return tt.className = "cm-snippetFieldPosition", tt
          }
          ignoreEvent() {
            return !1
          }
        }
      }),
      hp = Rt.c.mark({
        class: "cm-snippetField"
      });
    class Lp {
      constructor(tt, pt) {
        this.CK = tt, this.active = pt, this.deco = Rt.c.set(tt.map((tt => (tt.from == tt.to ? pp : hp).range(tt.from, tt.to))), !0)
      }
      map(tt) {
        let pt = [];
        for (let ht of this.CK) {
          let Lt = ht.map(tt);
          if (!Lt) return null;
          pt.push(Lt)
        }
        return new Lp(pt, this.active)
      }
      selectionInsideField(tt) {
        return tt.CK.every((tt => this.CK.some((pt => pt.field == this.active && pt.from <= tt.from && pt.to >= tt.to))))
      }
    }
    const Rp = Lt.H.define({
        map: (tt, pt) => tt && tt.map(pt)
      }),
      Ap = Lt.H.define(),
      bp = Lt.K.define({
        create: () => null,
        update(tt, pt) {
          for (let ht of pt.effects) {
            if (ht.is(Rp)) return ht.value;
            if (ht.is(Ap) && tt) return new Lp(tt.CK, ht.value)
          }
          return tt && pt.docChanged && (tt = tt.map(pt.changes)), tt && pt.selection && !tt.selectionInsideField(pt.selection) && (tt = null), tt
        },
        provide: tt => Rt.g.Mp.from(tt, (tt => tt ? tt.deco : Rt.c.none))
      });

    function Up(tt, pt) {
      return Lt.n.create(tt.filter((tt => tt.field == pt)).map((tt => Lt.n.range(tt.from, tt.to))))
    }

    function Gp(tt) {
      let pt = tp.parse(tt);
      return (tt, ht, Rt, At) => {
        let {
          text: bt,
          CK: Ut
        } = pt.instantiate(tt.state, Rt), {
          main: Gt
        } = tt.state.selection, et = {
          changes: {
            from: Rt,
            to: At == Gt.from ? Gt.to : At,
            insert: Lt.O.of(bt)
          },
          scrollIntoView: !0,
          annotations: ht ? [Ot.of(ht), Lt.Q.userEvent.of("input.complete")] : void 0
        };
        if (Ut.length && (et.selection = Up(Ut, 0)), Ut.some((tt => tt.field > 0))) {
          let pt = new Lp(Ut, 0),
            ht = et.effects = [Rp.of(pt)];
          void 0 === tt.state.field(bp, !1) && ht.push(Lt.H.appendConfig.of([bp, Tp, rp, Et]))
        }
        tt.dispatch(tt.state.update(et))
      }
    }

    function ep(tt) {
      return pt => {
        let {
          state: ht,
          dispatch: Lt
        } = pt, Rt = ht.field(bp, !1);
        if (!Rt || tt < 0 && 0 == Rt.active) return !1;
        let At = Rt.active + tt,
          bt = tt > 0 && !Rt.CK.some((pt => pt.field == At + tt));
        return Lt(ht.update({
          selection: Up(Rt.CK, At),
          effects: Rp.of(bt ? null : new Lp(Rt.CK, At)),
          scrollIntoView: !0
        })), !0
      }
    }
    const kp = [{
        key: "Tab",
        run: ep(1),
        shift: ep(-1)
      }, {
        key: "Escape",
        run: tt => {
          let {
            state: pt,
            dispatch: ht
          } = tt;
          return !!pt.field(bp, !1) && (ht(pt.update({
            effects: Rp.of(null)
          })), !0)
        }
      }],
      mp = Lt.r.define({
        combine: tt => tt.length ? tt[0] : kp
      }),
      Tp = Lt.y.highest(Rt.S.compute([mp], (tt => tt.facet(mp))));

    function Op(tt, pt) {
      return {
        ...pt,
        apply: Gp(tt)
      }
    }
    const rp = Rt.g.domEventHandlers({
      mousedown(tt, pt) {
        let ht, Lt = pt.state.field(bp, !1);
        if (!Lt || null == (ht = pt.posAtCoords({
            x: tt.clientX,
            y: tt.clientY
          }))) return !1;
        let Rt = Lt.CK.find((tt => tt.from <= ht && tt.to >= ht));
        return !(!Rt || Rt.field == Lt.active) && (pt.dispatch({
          selection: Up(Lt.CK, Rt.field),
          effects: Rp.of(Lt.CK.some((tt => tt.field > Rt.field)) ? new Lp(Lt.CK, Rt.field) : null),
          scrollIntoView: !0
        }), !0)
      }
    });
    const fp = {
        brackets: ["(", "[", "{", "'", '"'],
        before: ")]}:;>",
        stringPrefixes: []
      },
      Kp = Lt.H.define({
        map(tt, pt) {
          let ht = pt.mapPos(tt, -1, Lt.u.TrackAfter);
          return null == ht ? void 0 : ht
        }
      }),
      ip = new class extends Lt.D {};
    ip.startSide = 1, ip.endSide = -1;
    const qp = Lt.K.define({
      create: () => Lt.B.empty,
      update(tt, pt) {
        if (tt = tt.map(pt.changes), pt.selection) {
          let ht = pt.state.doc.lineAt(pt.selection.main.head);
          tt = tt.update({
            filter: tt => tt >= ht.from && tt <= ht.to
          })
        }
        for (let ht of pt.effects) ht.is(Kp) && (tt = tt.update({
          add: [ip.range(ht.value, ht.value + 1)]
        }));
        return tt
      }
    });

    function op() {
      return [Dp, qp]
    }
    const Ip = "()[]{}<>\xab\xbb\xbb\xab\uff3b\uff3d\uff5b\uff5d";

    function Qp(tt) {
      for (let pt = 0; pt < 16; pt += 2)
        if (Ip.charCodeAt(pt) == tt) return Ip.charAt(pt + 1);
      return (0, Lt.cb)(tt < 128 ? tt : tt + 1)
    }

    function Yp(tt, pt) {
      return tt.languageDataAt("closeBrackets", pt)[0] || fp
    }
    const Bp = "object" == typeof navigator && /Android\b/.test(navigator.userAgent),
      Dp = Rt.g.inputHandler.of(((tt, pt, ht, Rt) => {
        if ((Bp ? tt.composing : tt.compositionStarted) || tt.state.readOnly) return !1;
        let At = tt.state.selection.main;
        if (Rt.length > 2 || 2 == Rt.length && 1 == (0, Lt.U)((0, Lt.R)(Rt, 0)) || pt != At.from || ht != At.to) return !1;
        let bt = function(tt, pt) {
          let ht = Yp(tt, tt.selection.main.head),
            Rt = ht.brackets || fp.brackets;
          for (let At of Rt) {
            let bt = Qp((0, Lt.R)(At, 0));
            if (pt == At) return bt == At ? sp(tt, At, Rt.indexOf(At + At + At) > -1, ht) : lp(tt, At, bt, ht.before || fp.before);
            if (pt == bt && Cp(tt, tt.selection.main.from)) return Xp(tt, At, bt)
          }
          return null
        }(tt.state, Rt);
        return !!bt && (tt.dispatch(bt), !0)
      })),
      Mp = [{
        key: "Backspace",
        run: tt => {
          let {
            state: pt,
            dispatch: ht
          } = tt;
          if (pt.readOnly) return !1;
          let Rt = Yp(pt, pt.selection.main.head).brackets || fp.brackets,
            At = null,
            bt = pt.changeByRange((tt => {
              if (tt.empty) {
                let ht = function(tt, pt) {
                  let ht = tt.sliceString(pt - 2, pt);
                  return (0, Lt.U)((0, Lt.R)(ht, 0)) == ht.length ? ht : ht.slice(1)
                }(pt.doc, tt.head);
                for (let At of Rt)
                  if (At == ht && jp(pt.doc, tt.head) == Qp((0, Lt.R)(At, 0))) return {
                    changes: {
                      from: tt.head - At.length,
                      to: tt.head + At.length
                    },
                    range: Lt.n.cursor(tt.head - At.length)
                  }
              }
              return {
                range: At = tt
              }
            }));
          return At || ht(pt.update(bt, {
            scrollIntoView: !0,
            userEvent: "delete.backward"
          })), !At
        }
      }];

    function Cp(tt, pt) {
      let ht = !1;
      return tt.field(qp).between(0, tt.doc.length, (tt => {
        tt == pt && (ht = !0)
      })), ht
    }

    function jp(tt, pt) {
      let ht = tt.sliceString(pt, pt + 2);
      return ht.slice(0, (0, Lt.U)((0, Lt.R)(ht, 0)))
    }

    function lp(tt, pt, ht, Rt) {
      let At = null,
        bt = tt.changeByRange((bt => {
          if (!bt.empty) return {
            changes: [{
              insert: pt,
              from: bt.from
            }, {
              insert: ht,
              from: bt.to
            }],
            effects: Kp.of(bt.to + pt.length),
            range: Lt.n.range(bt.anchor + pt.length, bt.head + pt.length)
          };
          let Ut = jp(tt.doc, bt.head);
          return !Ut || /\s/.test(Ut) || Rt.indexOf(Ut) > -1 ? {
            changes: {
              insert: pt + ht,
              from: bt.head
            },
            effects: Kp.of(bt.head + pt.length),
            range: Lt.n.cursor(bt.head + pt.length)
          } : {
            range: At = bt
          }
        }));
      return At ? null : tt.update(bt, {
        scrollIntoView: !0,
        userEvent: "input.type"
      })
    }

    function Xp(tt, pt, ht) {
      let Rt = null,
        At = tt.changeByRange((pt => pt.empty && jp(tt.doc, pt.head) == ht ? {
          changes: {
            from: pt.head,
            to: pt.head + ht.length,
            insert: ht
          },
          range: Lt.n.cursor(pt.head + ht.length)
        } : Rt = {
          range: pt
        }));
      return Rt ? null : tt.update(At, {
        scrollIntoView: !0,
        userEvent: "input.type"
      })
    }

    function sp(tt, pt, ht, Rt) {
      let bt = Rt.stringPrefixes || fp.stringPrefixes,
        Ut = null,
        Gt = tt.changeByRange((Rt => {
          if (!Rt.empty) return {
            changes: [{
              insert: pt,
              from: Rt.from
            }, {
              insert: pt,
              from: Rt.to
            }],
            effects: Kp.of(Rt.to + pt.length),
            range: Lt.n.range(Rt.anchor + pt.length, Rt.head + pt.length)
          };
          let Gt, et = Rt.head,
            kt = jp(tt.doc, et);
          if (kt == pt) {
            if (dp(tt, et)) return {
              changes: {
                insert: pt + pt,
                from: et
              },
              effects: Kp.of(et + pt.length),
              range: Lt.n.cursor(et + pt.length)
            };
            if (Cp(tt, et)) {
              let Rt = ht && tt.sliceDoc(et, et + 3 * pt.length) == pt + pt + pt ? pt + pt + pt : pt;
              return {
                changes: {
                  from: et,
                  to: et + Rt.length,
                  insert: Rt
                },
                range: Lt.n.cursor(et + Rt.length)
              }
            }
          } else {
            if (ht && tt.sliceDoc(et - 2 * pt.length, et) == pt + pt && (Gt = Wp(tt, et - 2 * pt.length, bt)) > -1 && dp(tt, Gt)) return {
              changes: {
                insert: pt + pt + pt + pt,
                from: et
              },
              effects: Kp.of(et + pt.length),
              range: Lt.n.cursor(et + pt.length)
            };
            if (tt.charCategorizer(et)(kt) != Lt.k.Word && Wp(tt, et, bt) > -1 && ! function(tt, pt, ht, Lt) {
                let Rt = (0, At.qb)(tt).resolveInner(pt, -1),
                  bt = Lt.reduce(((tt, pt) => Math.max(tt, pt.length)), 0);
                for (let At = 0; At < 5; At++) {
                  let At = tt.sliceDoc(Rt.from, Math.min(Rt.to, Rt.from + ht.length + bt)),
                    Ut = At.indexOf(ht);
                  if (!Ut || Ut > -1 && Lt.indexOf(At.slice(0, Ut)) > -1) {
                    let pt = Rt.firstChild;
                    for (; pt && pt.from == Rt.from && pt.to - pt.from > ht.length + Ut;) {
                      if (tt.sliceDoc(pt.to - ht.length, pt.to) == ht) return !1;
                      pt = pt.firstChild
                    }
                    return !0
                  }
                  let Gt = Rt.to == pt && Rt.parent;
                  if (!Gt) break;
                  Rt = Gt
                }
                return !1
              }(tt, et, pt, bt)) return {
              changes: {
                insert: pt + pt,
                from: et
              },
              effects: Kp.of(et + pt.length),
              range: Lt.n.cursor(et + pt.length)
            }
          }
          return {
            range: Ut = Rt
          }
        }));
      return Ut ? null : tt.update(Gt, {
        scrollIntoView: !0,
        userEvent: "input.type"
      })
    }

    function dp(tt, pt) {
      let ht = (0, At.qb)(tt).resolveInner(pt + 1);
      return ht.parent && ht.from == pt
    }

    function Wp(tt, pt, ht) {
      let Rt = tt.charCategorizer(pt);
      if (Rt(tt.sliceDoc(pt - 1, pt)) != Lt.k.Word) return pt;
      for (let At of ht) {
        let ht = pt - At.length;
        if (tt.sliceDoc(ht, pt) == At && Rt(tt.sliceDoc(ht - 1, ht)) != Lt.k.Word) return ht
      }
      return -1
    }

    function Pp() {
      let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [zt, Zt, Qt.of(tt), Vt, Fp, Et]
    }
    const gp = [{
        key: "Ctrl-Space",
        run: xt
      }, {
        mac: "Alt-`",
        run: xt
      }, {
        mac: "Alt-i",
        run: xt
      }, {
        key: "Escape",
        run: tt => {
          let pt = tt.state.field(Zt, !1);
          return !(!pt || !pt.active.some((tt => 0 != tt.state))) && (tt.dispatch({
            effects: qt.of(null)
          }), !0)
        }
      }, {
        key: "ArrowDown",
        run: wt(!0)
      }, {
        key: "ArrowUp",
        run: wt(!1)
      }, {
        key: "PageDown",
        run: wt(!0, "page")
      }, {
        key: "PageUp",
        run: wt(!1, "page")
      }, {
        key: "Enter",
        run: tt => {
          let pt = tt.state.field(Zt, !1);
          return !(tt.state.readOnly || !pt || !pt.open || pt.open.selected < 0 || pt.open.disabled || Date.now() - pt.open.timestamp < tt.state.facet(Qt).interactionDelay) && yt(tt, pt.open.options[pt.open.selected])
        }
      }],
      Fp = Lt.y.highest(Rt.S.computeN([Qt], (tt => tt.facet(Qt).defaultKeymap ? [gp] : [])))
  },
  57471: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => et,
      f: () => Tt,
      h: () => kt,
      j: () => mt
    });
    var Lt = ht(57322);
    class Rt {
      constructor(tt, pt, ht, Lt) {
        this.origin = tt, this.changes = pt, this.effects = ht, this.clientID = Lt
      }
    }
    class At {
      constructor(tt, pt) {
        this.version = tt, this.unconfirmed = pt
      }
    }
    const bt = Lt.r.define({
        combine(tt) {
          let pt = (0, Lt.X)(tt, {
            startVersion: 0,
            clientID: null,
            sharedEffects: () => []
          }, {
            generatedID: tt => tt
          });
          return null == pt.clientID && (pt.clientID = tt.length && tt[0].generatedID || ""), pt
        }
      }),
      Ut = Lt.d.define(),
      Gt = Lt.K.define({
        create: tt => new At(tt.facet(bt).startVersion, []),
        update(tt, pt) {
          let ht = pt.annotation(Ut);
          if (ht) return ht;
          let {
            sharedEffects: Lt,
            clientID: Gt
          } = pt.startState.facet(bt), et = Lt(pt);
          return et.length || !pt.changes.empty ? new At(tt.version, tt.unconfirmed.concat(new Rt(pt, pt.changes, et, Gt))) : tt
        }
      });

    function et() {
      let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [Gt, bt.of(Object.assign({
        generatedID: Math.floor(1e9 * Math.random()).toString(36)
      }, tt))]
    }

    function kt(tt, pt) {
      let {
        version: ht,
        unconfirmed: et
      } = tt.field(Gt), {
        clientID: kt
      } = tt.facet(bt);
      ht += pt.length;
      let mt = [],
        Tt = null,
        Ot = 0;
      for (let Rt of pt) {
        let tt = Ot < et.length ? et[Ot] : null;
        tt && tt.clientID == Rt.clientID ? (Tt && (Tt = Tt.map(tt.changes, !0)), mt = Lt.H.mapEffects(mt, Rt.changes), Ot++) : (mt = Lt.H.mapEffects(mt, Rt.changes), Rt.effects && (mt = mt.concat(Rt.effects)), Tt = Tt ? Tt.compose(Rt.changes) : Rt.changes)
      }
      if (Ot && (et = et.slice(Ot)), et.length && (Tt && (et = et.map((tt => {
          let pt = tt.changes.map(Tt);
          return Tt = Tt.map(tt.changes, !0), new Rt(tt.origin, pt, Lt.H.mapEffects(tt.effects, Tt), kt)
        }))), mt.length)) {
        let tt = et.reduce(((tt, pt) => tt.compose(pt.changes)), Lt.ChangeSet.empty(et[0].changes.length));
        mt = Lt.H.mapEffects(mt, tt)
      }
      return Tt ? tt.update({
        changes: Tt,
        effects: mt,
        annotations: [Lt.Q.addToHistory.of(!1), Lt.Q.remote.of(!0), Ut.of(new At(ht, et))],
        filter: !1
      }) : tt.update({
        annotations: [Ut.of(new At(ht, et))]
      })
    }

    function mt(tt) {
      return tt.field(Gt).unconfirmed
    }

    function Tt(tt) {
      return tt.field(Gt).version
    }
  },
  57372: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => Kp
    });
    var Lt = ht(57355);
    class Rt {
      constructor(tt, pt, ht, Lt, Rt, At, bt, Ut, Gt) {
        let et = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0,
          kt = arguments.length > 10 ? arguments[10] : void 0;
        this.p = tt, this.stack = pt, this.state = ht, this.reducePos = Lt, this.pos = Rt, this.score = At, this.buffer = bt, this.bufferBase = Ut, this.curContext = Gt, this.lookAhead = et, this.parent = kt
      }
      toString() {
        return `[${this.stack.filter(((tt,pt)=>pt%3==0)).concat(this.state)}]@${this.pos}${this.score?"!"+this.score:""}`
      }
      static start(tt, pt) {
        let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          Lt = tt.parser.context;
        return new Rt(tt, [], pt, ht, ht, 0, [], 0, Lt ? new At(Lt, Lt.start) : null, 0, null)
      }
      get context() {
        return this.curContext ? this.curContext.context : null
      }
      pushState(tt, pt) {
        this.stack.push(this.state, pt, this.bufferBase + this.buffer.length), this.state = tt
      }
      reduce(tt) {
        var pt;
        let ht = tt >> 19,
          Lt = 65535 & tt,
          {
            parser: Rt
          } = this.p,
          At = this.reducePos < this.pos - 25 && this.setLookAhead(this.pos),
          bt = Rt.dynamicPrecedence(Lt);
        if (bt && (this.score += bt), 0 == ht) return this.pushState(Rt.getGoto(this.state, Lt, !0), this.reducePos), Lt < Rt.minRepeatTerm && this.storeNode(Lt, this.reducePos, this.reducePos, At ? 8 : 4, !0), void this.reduceContext(Lt, this.reducePos);
        let Ut = this.stack.length - 3 * (ht - 1) - (262144 & tt ? 6 : 0),
          Gt = Ut ? this.stack[Ut - 2] : this.p.CK[0].from,
          et = this.reducePos - Gt;
        et >= 2e3 && !(null === (pt = this.p.parser.nodeSet.types[Lt]) || void 0 === pt ? void 0 : pt.isAnonymous) && (Gt == this.p.lastBigReductionStart ? (this.p.bigReductionCount++, this.p.lastBigReductionSize = et) : this.p.lastBigReductionSize < et && (this.p.bigReductionCount = 1, this.p.lastBigReductionStart = Gt, this.p.lastBigReductionSize = et));
        let kt = Ut ? this.stack[Ut - 1] : 0,
          mt = this.bufferBase + this.buffer.length - kt;
        if (Lt < Rt.minRepeatTerm || 131072 & tt) {
          let tt = Rt.stateFlag(this.state, 1) ? this.pos : this.reducePos;
          this.storeNode(Lt, Gt, tt, mt + 4, !0)
        }
        if (262144 & tt) this.state = this.stack[Ut];
        else {
          let tt = this.stack[Ut - 3];
          this.state = Rt.getGoto(tt, Lt, !0)
        }
        for (; this.stack.length > Ut;) this.stack.pop();
        this.reduceContext(Lt, Gt)
      }
      storeNode(tt, pt, ht) {
        let Lt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 4,
          Rt = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        if (0 == tt && (!this.stack.length || this.stack[this.stack.length - 1] < this.buffer.length + this.bufferBase)) {
          let tt = this,
            Lt = this.buffer.length;
          if (0 == Lt && tt.parent && (Lt = tt.bufferBase - tt.parent.bufferBase, tt = tt.parent), Lt > 0 && 0 == tt.buffer[Lt - 4] && tt.buffer[Lt - 1] > -1) {
            if (pt == ht) return;
            if (tt.buffer[Lt - 2] >= pt) return void(tt.buffer[Lt - 2] = ht)
          }
        }
        if (Rt && this.pos != ht) {
          let Rt = this.buffer.length;
          if (Rt > 0 && (0 != this.buffer[Rt - 4] || this.buffer[Rt - 1] < 0)) {
            let tt = !1;
            for (let pt = Rt; pt > 0 && this.buffer[pt - 2] > ht; pt -= 4)
              if (this.buffer[pt - 1] >= 0) {
                tt = !0;
                break
              } if (tt)
              for (; Rt > 0 && this.buffer[Rt - 2] > ht;) this.buffer[Rt] = this.buffer[Rt - 4], this.buffer[Rt + 1] = this.buffer[Rt - 3], this.buffer[Rt + 2] = this.buffer[Rt - 2], this.buffer[Rt + 3] = this.buffer[Rt - 1], Rt -= 4, Lt > 4 && (Lt -= 4)
          }
          this.buffer[Rt] = tt, this.buffer[Rt + 1] = pt, this.buffer[Rt + 2] = ht, this.buffer[Rt + 3] = Lt
        } else this.buffer.push(tt, pt, ht, Lt)
      }
      shift(tt, pt, ht, Lt) {
        if (131072 & tt) this.pushState(65535 & tt, this.pos);
        else if (0 == (262144 & tt)) {
          let Rt = tt,
            {
              parser: At
            } = this.p;
          this.pos = Lt;
          let bt = At.stateFlag(Rt, 1);
          !bt && (Lt > ht || pt <= At.maxNode) && (this.reducePos = Lt), this.pushState(Rt, bt ? ht : Math.min(ht, this.reducePos)), this.shiftContext(pt, ht), pt <= At.maxNode && this.buffer.push(pt, ht, Lt, 4)
        } else this.pos = Lt, this.shiftContext(pt, ht), pt <= this.p.parser.maxNode && this.buffer.push(pt, ht, Lt, 4)
      }
      apply(tt, pt, ht, Lt) {
        65536 & tt ? this.reduce(tt) : this.shift(tt, pt, ht, Lt)
      }
      useNode(tt, pt) {
        let ht = this.p.reused.length - 1;
        (ht < 0 || this.p.reused[ht] != tt) && (this.p.reused.push(tt), ht++);
        let Lt = this.pos;
        this.reducePos = this.pos = Lt + tt.length, this.pushState(pt, Lt), this.buffer.push(ht, Lt, this.reducePos, -1), this.curContext && this.updateContext(this.curContext.tracker.reuse(this.curContext.context, tt, this, this.p.stream.reset(this.pos - tt.length)))
      }
      split() {
        let tt = this,
          pt = tt.buffer.length;
        for (; pt > 0 && tt.buffer[pt - 2] > tt.reducePos;) pt -= 4;
        let ht = tt.buffer.slice(pt),
          Lt = tt.bufferBase + pt;
        for (; tt && Lt == tt.bufferBase;) tt = tt.parent;
        return new Rt(this.p, this.stack.slice(), this.state, this.reducePos, this.pos, this.score, ht, Lt, this.curContext, this.lookAhead, tt)
      }
      recoverByDelete(tt, pt) {
        let ht = tt <= this.p.parser.maxNode;
        ht && this.storeNode(tt, this.pos, pt, 4), this.storeNode(0, this.pos, pt, ht ? 8 : 4), this.pos = this.reducePos = pt, this.score -= 190
      }
      canShift(tt) {
        for (let pt = new bt(this);;) {
          let ht = this.p.parser.stateSlot(pt.state, 4) || this.p.parser.hasAction(pt.state, tt);
          if (0 == ht) return !1;
          if (0 == (65536 & ht)) return !0;
          pt.reduce(ht)
        }
      }
      recoverByInsert(tt) {
        if (this.stack.length >= 300) return [];
        let pt = this.p.parser.nextStates(this.state);
        if (pt.length > 8 || this.stack.length >= 120) {
          let ht = [];
          for (let Lt, Rt = 0; Rt < pt.length; Rt += 2)(Lt = pt[Rt + 1]) != this.state && this.p.parser.hasAction(Lt, tt) && ht.push(pt[Rt], Lt);
          if (this.stack.length < 120)
            for (let tt = 0; ht.length < 8 && tt < pt.length; tt += 2) {
              let Lt = pt[tt + 1];
              ht.some(((tt, pt) => 1 & pt && tt == Lt)) || ht.push(pt[tt], Lt)
            }
          pt = ht
        }
        let ht = [];
        for (let Lt = 0; Lt < pt.length && ht.length < 4; Lt += 2) {
          let tt = pt[Lt + 1];
          if (tt == this.state) continue;
          let Rt = this.split();
          Rt.pushState(tt, this.pos), Rt.storeNode(0, Rt.pos, Rt.pos, 4, !0), Rt.shiftContext(pt[Lt], this.pos), Rt.reducePos = this.pos, Rt.score -= 200, ht.push(Rt)
        }
        return ht
      }
      forceReduce() {
        let {
          parser: tt
        } = this.p, pt = tt.stateSlot(this.state, 5);
        if (0 == (65536 & pt)) return !1;
        if (!tt.validAction(this.state, pt)) {
          let ht = pt >> 19,
            Lt = 65535 & pt,
            Rt = this.stack.length - 3 * ht;
          if (Rt < 0 || tt.getGoto(this.stack[Rt], Lt, !1) < 0) {
            let tt = this.findForcedReduction();
            if (null == tt) return !1;
            pt = tt
          }
          this.storeNode(0, this.pos, this.pos, 4, !0), this.score -= 100
        }
        return this.reducePos = this.pos, this.reduce(pt), !0
      }
      findForcedReduction() {
        let {
          parser: tt
        } = this.p, pt = [], ht = (Lt, Rt) => {
          if (!pt.includes(Lt)) return pt.push(Lt), tt.allActions(Lt, (pt => {
            if (393216 & pt);
            else if (65536 & pt) {
              let ht = (pt >> 19) - Rt;
              if (ht > 1) {
                let Lt = 65535 & pt,
                  Rt = this.stack.length - 3 * ht;
                if (Rt >= 0 && tt.getGoto(this.stack[Rt], Lt, !1) >= 0) return ht << 19 | 65536 | Lt
              }
            } else {
              let tt = ht(pt, Rt + 1);
              if (null != tt) return tt
            }
          }))
        };
        return ht(this.state, 0)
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
        for (let pt = 0; pt < this.stack.length; pt += 3)
          if (this.stack[pt] != tt.stack[pt]) return !1;
        return !0
      }
      get parser() {
        return this.p.parser
      }
      dialectEnabled(tt) {
        return this.p.parser.dialect.flags[tt]
      }
      shiftContext(tt, pt) {
        this.curContext && this.updateContext(this.curContext.tracker.shift(this.curContext.context, tt, this, this.p.stream.reset(pt)))
      }
      reduceContext(tt, pt) {
        this.curContext && this.updateContext(this.curContext.tracker.reduce(this.curContext.context, tt, this, this.p.stream.reset(pt)))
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
          let pt = new At(this.curContext.tracker, tt);
          pt.hash != this.curContext.hash && this.emitContext(), this.curContext = pt
        }
      }
      setLookAhead(tt) {
        return !(tt <= this.lookAhead) && (this.emitLookAhead(), this.lookAhead = tt, !0)
      }
      close() {
        this.curContext && this.curContext.tracker.strict && this.emitContext(), this.lookAhead > 0 && this.emitLookAhead()
      }
    }
    class At {
      constructor(tt, pt) {
        this.tracker = tt, this.context = pt, this.hash = tt.strict ? tt.hash(pt) : 0
      }
    }
    class bt {
      constructor(tt) {
        this.start = tt, this.state = tt.state, this.stack = tt.stack, this.base = this.stack.length
      }
      reduce(tt) {
        let pt = 65535 & tt,
          ht = tt >> 19;
        0 == ht ? (this.stack == this.start.stack && (this.stack = this.stack.slice()), this.stack.push(this.state, 0, 0), this.base += 3) : this.base -= 3 * (ht - 1);
        let Lt = this.start.p.parser.getGoto(this.stack[this.base - 3], pt, !0);
        this.state = Lt
      }
    }
    class Ut {
      constructor(tt, pt, ht) {
        this.stack = tt, this.pos = pt, this.index = ht, this.buffer = tt.buffer, 0 == this.index && this.maybeNext()
      }
      static create(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : tt.bufferBase + tt.buffer.length;
        return new Ut(tt, pt, pt - tt.bufferBase)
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
        return new Ut(this.stack, this.pos, this.index)
      }
    }

    function Gt(tt) {
      let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Uint16Array;
      if ("string" != typeof tt) return tt;
      let ht = null;
      for (let Lt = 0, Rt = 0; Lt < tt.length;) {
        let At = 0;
        for (;;) {
          let pt = tt.charCodeAt(Lt++),
            ht = !1;
          if (126 == pt) {
            At = 65535;
            break
          }
          pt >= 92 && pt--, pt >= 34 && pt--;
          let Rt = pt - 32;
          if (Rt >= 46 && (Rt -= 46, ht = !0), At += Rt, ht) break;
          At *= 46
        }
        ht ? ht[Rt++] = At : ht = new pt(At)
      }
      return ht
    }
    class et {
      constructor() {
        this.start = -1, this.value = -1, this.end = -1, this.extended = -1, this.lookAhead = 0, this.mask = 0, this.context = 0
      }
    }
    const kt = new et;
    class mt {
      constructor(tt, pt) {
        this.input = tt, this.CK = pt, this.chunk = "", this.chunkOff = 0, this.chunk2 = "", this.chunk2Pos = 0, this.next = -1, this.token = kt, this.rangeIndex = 0, this.pos = this.chunkPos = pt[0].from, this.range = pt[0], this.end = pt[pt.length - 1].to, this.readNext()
      }
      resolveOffset(tt, pt) {
        let ht = this.range,
          Lt = this.rangeIndex,
          Rt = this.pos + tt;
        for (; Rt < ht.from;) {
          if (!Lt) return null;
          let tt = this.CK[--Lt];
          Rt -= ht.from - tt.to, ht = tt
        }
        for (; pt < 0 ? Rt > ht.to : Rt >= ht.to;) {
          if (Lt == this.CK.length - 1) return null;
          let tt = this.CK[++Lt];
          Rt += tt.from - ht.to, ht = tt
        }
        return Rt
      }
      clipPos(tt) {
        if (tt >= this.range.from && tt < this.range.to) return tt;
        for (let pt of this.CK)
          if (pt.to > tt) return Math.max(tt, pt.from);
        return this.end
      }
      peek(tt) {
        let pt, ht, Lt = this.chunkOff + tt;
        if (Lt >= 0 && Lt < this.chunk.length) pt = this.pos + tt, ht = this.chunk.charCodeAt(Lt);
        else {
          let Lt = this.resolveOffset(tt, 1);
          if (null == Lt) return -1;
          if (pt = Lt, pt >= this.chunk2Pos && pt < this.chunk2Pos + this.chunk2.length) ht = this.chunk2.charCodeAt(pt - this.chunk2Pos);
          else {
            let tt = this.rangeIndex,
              Lt = this.range;
            for (; Lt.to <= pt;) Lt = this.CK[++tt];
            this.chunk2 = this.input.chunk(this.chunk2Pos = pt), pt + this.chunk2.length > Lt.to && (this.chunk2 = this.chunk2.slice(0, Lt.to - pt)), ht = this.chunk2.charCodeAt(0)
          }
        }
        return pt >= this.token.lookAhead && (this.token.lookAhead = pt + 1), ht
      }
      acceptToken(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          ht = pt ? this.resolveOffset(pt, -1) : this.pos;
        if (null == ht || ht < this.token.start) throw new RangeError("Token end out of bounds");
        this.token.value = tt, this.token.end = ht
      }
      acceptTokenTo(tt, pt) {
        this.token.value = tt, this.token.end = pt
      }
      getChunk() {
        if (this.pos >= this.chunk2Pos && this.pos < this.chunk2Pos + this.chunk2.length) {
          let {
            chunk: tt,
            chunkPos: pt
          } = this;
          this.chunk = this.chunk2, this.chunkPos = this.chunk2Pos, this.chunk2 = tt, this.chunk2Pos = pt, this.chunkOff = this.pos - this.chunkPos
        } else {
          this.chunk2 = this.chunk, this.chunk2Pos = this.chunkPos;
          let tt = this.input.chunk(this.pos),
            pt = this.pos + tt.length;
          this.chunk = pt > this.range.to ? tt.slice(0, this.range.to - this.pos) : tt, this.chunkPos = this.pos, this.chunkOff = 0
        }
      }
      readNext() {
        return this.chunkOff >= this.chunk.length && (this.getChunk(), this.chunkOff == this.chunk.length) ? this.next = -1 : this.next = this.chunk.charCodeAt(this.chunkOff)
      }
      advance() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
        for (this.chunkOff += tt; this.pos + tt >= this.range.to;) {
          if (this.rangeIndex == this.CK.length - 1) return this.setDone();
          tt -= this.range.to - this.pos, this.range = this.CK[++this.rangeIndex], this.pos = this.range.from
        }
        return this.pos += tt, this.pos >= this.token.lookAhead && (this.token.lookAhead = this.pos + 1), this.readNext()
      }
      setDone() {
        return this.pos = this.chunkPos = this.end, this.range = this.CK[this.rangeIndex = this.CK.length - 1], this.chunk = "", this.next = -1
      }
      reset(tt, pt) {
        if (pt ? (this.token = pt, pt.start = tt, pt.lookAhead = tt + 1, pt.value = pt.extended = -1) : this.token = kt, this.pos != tt) {
          if (this.pos = tt, tt == this.end) return this.setDone(), this;
          for (; tt < this.range.from;) this.range = this.CK[--this.rangeIndex];
          for (; tt >= this.range.to;) this.range = this.CK[++this.rangeIndex];
          tt >= this.chunkPos && tt < this.chunkPos + this.chunk.length ? this.chunkOff = tt - this.chunkPos : (this.chunk = "", this.chunkOff = 0), this.readNext()
        }
        return this
      }
      read(tt, pt) {
        if (tt >= this.chunkPos && pt <= this.chunkPos + this.chunk.length) return this.chunk.slice(tt - this.chunkPos, pt - this.chunkPos);
        if (tt >= this.chunk2Pos && pt <= this.chunk2Pos + this.chunk2.length) return this.chunk2.slice(tt - this.chunk2Pos, pt - this.chunk2Pos);
        if (tt >= this.range.from && pt <= this.range.to) return this.input.read(tt, pt);
        let ht = "";
        for (let Lt of this.CK) {
          if (Lt.from >= pt) break;
          Lt.to > tt && (ht += this.input.read(Math.max(Lt.from, tt), Math.min(Lt.to, pt)))
        }
        return ht
      }
    }
    class Tt {
      constructor(tt, pt) {
        this.data = tt, this.id = pt
      }
      token(tt, pt) {
        let {
          parser: ht
        } = pt.p;
        ft(this.data, tt, pt, this.id, ht.data, ht.tokenPrecTable)
      }
    }
    Tt.prototype.contextual = Tt.prototype.fallback = Tt.prototype.extend = !1;
    class Ot {
      constructor(tt, pt, ht) {
        this.precTable = pt, this.elseToken = ht, this.data = "string" == typeof tt ? Gt(tt) : tt
      }
      token(tt, pt) {
        let ht = tt.pos,
          Lt = 0;
        for (;;) {
          let ht = tt.next < 0,
            Rt = tt.resolveOffset(1, 1);
          if (ft(this.data, tt, pt, 0, this.data, this.precTable), tt.token.value > -1) break;
          if (null == this.elseToken) return;
          if (ht || Lt++, null == Rt) break;
          tt.reset(Rt, tt.token)
        }
        Lt && (tt.reset(ht, tt.token), tt.acceptToken(this.elseToken, Lt))
      }
    }
    Ot.prototype.contextual = Tt.prototype.fallback = Tt.prototype.extend = !1;
    class rt {
      constructor(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.token = tt, this.contextual = !!pt.contextual, this.fallback = !!pt.fallback, this.extend = !!pt.extend
      }
    }

    function ft(tt, pt, ht, Lt, Rt, At) {
      let bt = 0,
        Ut = 1 << Lt,
        {
          dialect: Gt
        } = ht.p.parser;
      tt: for (; 0 != (Ut & tt[bt]);) {
        let ht = tt[bt + 1];
        for (let mt = bt + 3; mt < ht; mt += 2)
          if ((tt[mt + 1] & Ut) > 0) {
            let ht = tt[mt];
            if (Gt.allows(ht) && (-1 == pt.token.value || pt.token.value == ht || it(ht, pt.token.value, Rt, At))) {
              pt.acceptToken(ht);
              break
            }
          } let Lt = pt.next,
          et = 0,
          kt = tt[bt + 2];
        if (!(pt.next < 0 && kt > et && 65535 == tt[ht + 3 * kt - 3])) {
          for (; et < kt;) {
            let Rt = et + kt >> 1,
              At = ht + Rt + (Rt << 1),
              Ut = tt[At],
              Gt = tt[At + 1] || 65536;
            if (Lt < Ut) kt = Rt;
            else {
              if (!(Lt >= Gt)) {
                bt = tt[At + 2], pt.advance();
                continue tt
              }
              et = Rt + 1
            }
          }
          break
        }
        bt = tt[ht + 3 * kt - 1]
      }
    }

    function Kt(tt, pt, ht) {
      for (let Lt, Rt = pt; 65535 != (Lt = tt[Rt]); Rt++)
        if (Lt == ht) return Rt - pt;
      return -1
    }

    function it(tt, pt, ht, Lt) {
      let Rt = Kt(ht, Lt, pt);
      return Rt < 0 || Kt(ht, Lt, tt) < Rt
    }
    const qt = "undefined" != typeof process && {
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
    let ot = null;

    function It(tt, pt, ht) {
      let Rt = tt.cursor(Lt.f.IncludeAnonymous);
      for (Rt.moveTo(pt);;)
        if (!(ht < 0 ? Rt.childBefore(pt) : Rt.childAfter(pt)))
          for (;;) {
            if ((ht < 0 ? Rt.to < pt : Rt.from > pt) && !Rt.type.isError) return ht < 0 ? Math.max(0, Math.min(Rt.to - 1, pt - 25)) : Math.min(tt.length, Math.max(Rt.from + 1, pt + 25));
            if (ht < 0 ? Rt.prevSibling() : Rt.nextSibling()) break;
            if (!Rt.parent()) return ht < 0 ? 0 : tt.length
          }
    }
    class Qt {
      constructor(tt, pt) {
        this.fragments = tt, this.nodeSet = pt, this.i = 0, this.fragment = null, this.safeFrom = -1, this.safeTo = -1, this.trees = [], this.start = [], this.index = [], this.nextFragment()
      }
      nextFragment() {
        let tt = this.fragment = this.i == this.fragments.length ? null : this.fragments[this.i++];
        if (tt) {
          for (this.safeFrom = tt.openStart ? It(tt.tree, tt.from + tt.offset, 1) - tt.offset : tt.from, this.safeTo = tt.openEnd ? It(tt.tree, tt.to + tt.offset, -1) - tt.offset : tt.to; this.trees.length;) this.trees.pop(), this.start.pop(), this.index.pop();
          this.trees.push(tt.tree), this.start.push(-tt.offset), this.index.push(0), this.nextStart = this.safeFrom
        } else this.nextStart = 1e9
      }
      nodeAt(tt) {
        if (tt < this.nextStart) return null;
        for (; this.fragment && this.safeTo <= tt;) this.nextFragment();
        if (!this.fragment) return null;
        for (;;) {
          let pt = this.trees.length - 1;
          if (pt < 0) return this.nextFragment(), null;
          let ht = this.trees[pt],
            Rt = this.index[pt];
          if (Rt == ht.children.length) {
            this.trees.pop(), this.start.pop(), this.index.pop();
            continue
          }
          let At = ht.children[Rt],
            bt = this.start[pt] + ht.positions[Rt];
          if (bt > tt) return this.nextStart = bt, null;
          if (At instanceof Lt.v) {
            if (bt == tt) {
              if (bt < this.safeFrom) return null;
              let tt = bt + At.length;
              if (tt <= this.safeTo) {
                let pt = At.prop(Lt.j.lookAhead);
                if (!pt || tt + pt < this.fragment.to) return At
              }
            }
            this.index[pt]++, bt + At.length >= Math.max(this.safeFrom, tt) && (this.trees.push(At), this.start.push(bt), this.index.push(0))
          } else this.index[pt]++, this.nextStart = bt + At.length
        }
      }
    }
    class Yt {
      constructor(tt, pt) {
        this.stream = pt, this.tokens = [], this.mainToken = null, this.actions = [], this.tokens = tt.tokenizers.map((tt => new et))
      }
      getActions(tt) {
        let pt = 0,
          ht = null,
          {
            parser: Lt
          } = tt.p,
          {
            tokenizers: Rt
          } = Lt,
          At = Lt.stateSlot(tt.state, 3),
          bt = tt.curContext ? tt.curContext.hash : 0,
          Ut = 0;
        for (let Gt = 0; Gt < Rt.length; Gt++) {
          if (0 == (1 << Gt & At)) continue;
          let Lt = Rt[Gt],
            et = this.tokens[Gt];
          if ((!ht || Lt.fallback) && ((Lt.contextual || et.start != tt.pos || et.mask != At || et.context != bt) && (this.updateCachedToken(et, Lt, tt), et.mask = At, et.context = bt), et.lookAhead > et.end + 25 && (Ut = Math.max(et.lookAhead, Ut)), 0 != et.value)) {
            let Rt = pt;
            if (et.extended > -1 && (pt = this.addActions(tt, et.extended, et.end, pt)), pt = this.addActions(tt, et.value, et.end, pt), !Lt.extend && (ht = et, pt > Rt)) break
          }
        }
        for (; this.actions.length > pt;) this.actions.pop();
        return Ut && tt.setLookAhead(Ut), ht || tt.pos != this.stream.end || (ht = new et, ht.value = tt.p.parser.eofTerm, ht.start = ht.end = tt.pos, pt = this.addActions(tt, ht.value, ht.end, pt)), this.mainToken = ht, this.actions
      }
      getMainToken(tt) {
        if (this.mainToken) return this.mainToken;
        let pt = new et,
          {
            pos: ht,
            p: Lt
          } = tt;
        return pt.start = ht, pt.end = Math.min(ht + 1, Lt.stream.end), pt.value = ht == Lt.stream.end ? Lt.parser.eofTerm : 0, pt
      }
      updateCachedToken(tt, pt, ht) {
        let Lt = this.stream.clipPos(ht.pos);
        if (pt.token(this.stream.reset(Lt, tt), ht), tt.value > -1) {
          let {
            parser: pt
          } = ht.p;
          for (let Lt = 0; Lt < pt.specialized.length; Lt++)
            if (pt.specialized[Lt] == tt.value) {
              let Rt = pt.specializers[Lt](this.stream.read(tt.start, tt.end), ht);
              if (Rt >= 0 && ht.p.parser.dialect.allows(Rt >> 1)) {
                0 == (1 & Rt) ? tt.value = Rt >> 1 : tt.extended = Rt >> 1;
                break
              }
            }
        } else tt.value = 0, tt.end = this.stream.clipPos(Lt + 1)
      }
      putAction(tt, pt, ht, Lt) {
        for (let Rt = 0; Rt < Lt; Rt += 3)
          if (this.actions[Rt] == tt) return Lt;
        return this.actions[Lt++] = tt, this.actions[Lt++] = pt, this.actions[Lt++] = ht, Lt
      }
      addActions(tt, pt, ht, Lt) {
        let {
          state: Rt
        } = tt, {
          parser: At
        } = tt.p, {
          data: bt
        } = At;
        for (let Ut = 0; Ut < 2; Ut++)
          for (let tt = At.stateSlot(Rt, Ut ? 2 : 1);; tt += 3) {
            if (65535 == bt[tt]) {
              if (1 != bt[tt + 1]) {
                0 == Lt && 2 == bt[tt + 1] && (Lt = this.putAction(lt(bt, tt + 2), pt, ht, Lt));
                break
              }
              tt = lt(bt, tt + 2)
            }
            bt[tt] == pt && (Lt = this.putAction(lt(bt, tt + 1), pt, ht, Lt))
          }
        return Lt
      }
    }
    class Bt {
      constructor(tt, pt, ht, Lt) {
        this.parser = tt, this.input = pt, this.CK = Lt, this.recovering = 0, this.nextStackID = 9812, this.minStackPos = 0, this.reused = [], this.stoppedAt = null, this.lastBigReductionStart = -1, this.lastBigReductionSize = 0, this.bigReductionCount = 0, this.stream = new mt(pt, Lt), this.tokens = new Yt(tt, this.stream), this.topTerm = tt.top[1];
        let {
          from: At
        } = Lt[0];
        this.stacks = [Rt.start(this, tt.top[0], At)], this.fragments = ht.length && this.stream.end - At > 4 * tt.bufferLength ? new Qt(ht, tt.nodeSet) : null
      }
      get parsedPos() {
        return this.minStackPos
      }
      advance() {
        let tt, pt, ht = this.stacks,
          Lt = this.minStackPos,
          Rt = this.stacks = [];
        if (this.bigReductionCount > 300 && 1 == ht.length) {
          let [tt] = ht;
          for (; tt.forceReduce() && tt.stack.length && tt.stack[tt.stack.length - 2] >= this.lastBigReductionStart;);
          this.bigReductionCount = this.lastBigReductionSize = 0
        }
        for (let At = 0; At < ht.length; At++) {
          let bt = ht[At];
          for (;;) {
            if (this.tokens.mainToken = null, bt.pos > Lt) Rt.push(bt);
            else {
              if (this.advanceStack(bt, Rt, ht)) continue;
              {
                tt || (tt = [], pt = []), tt.push(bt);
                let ht = this.tokens.getMainToken(bt);
                pt.push(ht.value, ht.end)
              }
            }
            break
          }
        }
        if (!Rt.length) {
          let pt = tt && function(tt) {
            let pt = null;
            for (let ht of tt) {
              let tt = ht.p.stoppedAt;
              (ht.pos == ht.p.stream.end || null != tt && ht.pos > tt) && ht.p.parser.stateFlag(ht.state, 2) && (!pt || pt.score < ht.score) && (pt = ht)
            }
            return pt
          }(tt);
          if (pt) return qt && console.log("Finish with " + this.stackID(pt)), this.stackToTree(pt);
          if (this.parser.strict) throw qt && tt && console.log("Stuck with token " + (this.tokens.mainToken ? this.parser.getName(this.tokens.mainToken.value) : "none")), new SyntaxError("No parse at " + Lt);
          this.recovering || (this.recovering = 5)
        }
        if (this.recovering && tt) {
          let ht = null != this.stoppedAt && tt[0].pos > this.stoppedAt ? tt[0] : this.runRecovery(tt, pt, Rt);
          if (ht) return qt && console.log("Force-finish " + this.stackID(ht)), this.stackToTree(ht.forceAll())
        }
        if (this.recovering) {
          let tt = 1 == this.recovering ? 1 : 3 * this.recovering;
          if (Rt.length > tt)
            for (Rt.sort(((tt, pt) => pt.score - tt.score)); Rt.length > tt;) Rt.pop();
          Rt.some((tt => tt.reducePos > Lt)) && this.recovering--
        } else if (Rt.length > 1) {
          tt: for (let tt = 0; tt < Rt.length - 1; tt++) {
            let pt = Rt[tt];
            for (let ht = tt + 1; ht < Rt.length; ht++) {
              let Lt = Rt[ht];
              if (pt.sameState(Lt) || pt.buffer.length > 500 && Lt.buffer.length > 500) {
                if (!((pt.score - Lt.score || pt.buffer.length - Lt.buffer.length) > 0)) {
                  Rt.splice(tt--, 1);
                  continue tt
                }
                Rt.splice(ht--, 1)
              }
            }
          }
          Rt.length > 12 && (Rt.sort(((tt, pt) => pt.score - tt.score)), Rt.splice(12, Rt.length - 12))
        }
        this.minStackPos = Rt[0].pos;
        for (let At = 1; At < Rt.length; At++) Rt[At].pos < this.minStackPos && (this.minStackPos = Rt[At].pos);
        return null
      }
      stopAt(tt) {
        if (null != this.stoppedAt && this.stoppedAt < tt) throw new RangeError("Can't move stoppedAt forward");
        this.stoppedAt = tt
      }
      advanceStack(tt, pt, ht) {
        let Rt = tt.pos,
          {
            parser: At
          } = this,
          bt = qt ? this.stackID(tt) + " -> " : "";
        if (null != this.stoppedAt && Rt > this.stoppedAt) return tt.forceReduce() ? tt : null;
        if (this.fragments) {
          let pt = tt.curContext && tt.curContext.tracker.strict,
            ht = pt ? tt.curContext.hash : 0;
          for (let Ut = this.fragments.nodeAt(Rt); Ut;) {
            let Rt = this.parser.nodeSet.types[Ut.type.id] == Ut.type ? At.getGoto(tt.state, Ut.type.id) : -1;
            if (Rt > -1 && Ut.length && (!pt || (Ut.prop(Lt.j.contextHash) || 0) == ht)) return tt.useNode(Ut, Rt), qt && console.log(bt + this.stackID(tt) + ` (via reuse of ${At.getName(Ut.type.id)})`), !0;
            if (!(Ut instanceof Lt.v) || 0 == Ut.children.length || Ut.positions[0] > 0) break;
            let Gt = Ut.children[0];
            if (!(Gt instanceof Lt.v && 0 == Ut.positions[0])) break;
            Ut = Gt
          }
        }
        let Ut = At.stateSlot(tt.state, 4);
        if (Ut > 0) return tt.reduce(Ut), qt && console.log(bt + this.stackID(tt) + ` (via always-reduce ${At.getName(65535&Ut)})`), !0;
        if (tt.stack.length >= 8400)
          for (; tt.stack.length > 6e3 && tt.forceReduce(););
        let Gt = this.tokens.getActions(tt);
        for (let Lt = 0; Lt < Gt.length;) {
          let Ut = Gt[Lt++],
            et = Gt[Lt++],
            kt = Gt[Lt++],
            mt = Lt == Gt.length || !ht,
            Tt = mt ? tt : tt.split(),
            Ot = this.tokens.mainToken;
          if (Tt.apply(Ut, et, Ot ? Ot.start : Tt.pos, kt), qt && console.log(bt + this.stackID(Tt) + ` (via ${0==(65536&Ut)?"shift":`reduce of ${At.getName(65535&Ut)}`} for ${At.getName(et)} @ ${Rt}${Tt==tt?"":", split"})`), mt) return !0;
          Tt.pos > Rt ? pt.push(Tt) : ht.push(Tt)
        }
        return !1
      }
      advanceFully(tt, pt) {
        let ht = tt.pos;
        for (;;) {
          if (!this.advanceStack(tt, null, null)) return !1;
          if (tt.pos > ht) return Dt(tt, pt), !0
        }
      }
      runRecovery(tt, pt, ht) {
        let Lt = null,
          Rt = !1;
        for (let At = 0; At < tt.length; At++) {
          let bt = tt[At],
            Ut = pt[At << 1],
            Gt = pt[1 + (At << 1)],
            et = qt ? this.stackID(bt) + " -> " : "";
          if (bt.deadEnd) {
            if (Rt) continue;
            if (Rt = !0, bt.restart(), qt && console.log(et + this.stackID(bt) + " (restarted)"), this.advanceFully(bt, ht)) continue
          }
          let kt = bt.split(),
            mt = et;
          for (let tt = 0; tt < 10 && kt.forceReduce(); tt++) {
            if (qt && console.log(mt + this.stackID(kt) + " (via force-reduce)"), this.advanceFully(kt, ht)) break;
            qt && (mt = this.stackID(kt) + " -> ")
          }
          for (let tt of bt.recoverByInsert(Ut)) qt && console.log(et + this.stackID(tt) + " (via recover-insert)"), this.advanceFully(tt, ht);
          this.stream.end > bt.pos ? (Gt == bt.pos && (Gt++, Ut = 0), bt.recoverByDelete(Ut, Gt), qt && console.log(et + this.stackID(bt) + ` (via recover-delete ${this.parser.getName(Ut)})`), Dt(bt, ht)) : (!Lt || Lt.score < kt.score) && (Lt = kt)
        }
        return Lt
      }
      stackToTree(tt) {
        return tt.close(), Lt.v.build({
          buffer: Ut.create(tt),
          nodeSet: this.parser.nodeSet,
          topID: this.topTerm,
          maxBufferLength: this.parser.bufferLength,
          reused: this.reused,
          start: this.CK[0].from,
          length: tt.pos - this.CK[0].from,
          minRepeatType: this.parser.minRepeatTerm
        })
      }
      stackID(tt) {
        let pt = (ot || (ot = new WeakMap)).get(tt);
        return pt || ot.set(tt, pt = String.fromCodePoint(this.nextStackID++)), pt + tt
      }
    }

    function Dt(tt, pt) {
      for (let ht = 0; ht < pt.length; ht++) {
        let Lt = pt[ht];
        if (Lt.pos == tt.pos && Lt.sameState(tt)) return void(pt[ht].score < tt.score && (pt[ht] = tt))
      }
      pt.push(tt)
    }
    class Mt {
      constructor(tt, pt, ht) {
        this.source = tt, this.flags = pt, this.disabled = ht
      }
      allows(tt) {
        return !this.disabled || 0 == this.disabled[tt]
      }
    }
    const Ct = tt => tt;
    class jt extends Lt.s {
      constructor(tt) {
        if (super(), this.wrappers = [], 14 != tt.version) throw new RangeError(`Parser version (${tt.version}) doesn't match runtime version (14)`);
        let pt = tt.nodeNames.split(" ");
        this.minRepeatTerm = pt.length;
        for (let Lt = 0; Lt < tt.repeatNodeCount; Lt++) pt.push("");
        let ht = Object.keys(tt.topRules).map((pt => tt.topRules[pt][1])),
          Rt = [];
        for (let Lt = 0; Lt < pt.length; Lt++) Rt.push([]);

        function At(tt, pt, ht) {
          Rt[tt].push([pt, pt.deserialize(String(ht))])
        }
        if (tt.nodeProps)
          for (let Ut of tt.nodeProps) {
            let tt = Ut[0];
            "string" == typeof tt && (tt = Lt.j[tt]);
            for (let pt = 1; pt < Ut.length;) {
              let ht = Ut[pt++];
              if (ht >= 0) At(ht, tt, Ut[pt++]);
              else {
                let Lt = Ut[pt + -ht];
                for (let Rt = -ht; Rt > 0; Rt--) At(Ut[pt++], tt, Lt);
                pt++
              }
            }
          }
        this.nodeSet = new Lt.m(pt.map(((pt, At) => Lt.p.define({
          name: At >= this.minRepeatTerm ? void 0 : pt,
          id: At,
          props: Rt[At],
          top: ht.indexOf(At) > -1,
          error: 0 == At,
          skipped: tt.skippedNodes && tt.skippedNodes.indexOf(At) > -1
        })))), tt.propSources && (this.nodeSet = this.nodeSet.extend(...tt.propSources)), this.strict = !1, this.bufferLength = Lt.e;
        let bt = Gt(tt.tokenData);
        this.context = tt.context, this.specializerSpecs = tt.specialized || [], this.specialized = new Uint16Array(this.specializerSpecs.length);
        for (let Lt = 0; Lt < this.specializerSpecs.length; Lt++) this.specialized[Lt] = this.specializerSpecs[Lt].term;
        this.specializers = this.specializerSpecs.map(Xt), this.states = Gt(tt.states, Uint32Array), this.data = Gt(tt.stateData), this.goto = Gt(tt.goto), this.maxTerm = tt.maxTerm, this.tokenizers = tt.tokenizers.map((tt => "number" == typeof tt ? new Tt(bt, tt) : tt)), this.topRules = tt.topRules, this.dialects = tt.dialects || {}, this.dynamicPrecedences = tt.dynamicPrecedences || null, this.tokenPrecTable = tt.tokenPrec, this.termNames = tt.termNames || null, this.maxNode = this.nodeSet.types.length - 1, this.dialect = this.parseDialect(), this.top = this.topRules[Object.keys(this.topRules)[0]]
      }
      createParse(tt, pt, ht) {
        let Lt = new Bt(this, tt, pt, ht);
        for (let Rt of this.wrappers) Lt = Rt(Lt, tt, pt, ht);
        return Lt
      }
      getGoto(tt, pt) {
        let ht = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          Lt = this.goto;
        if (pt >= Lt[0]) return -1;
        for (let Rt = Lt[pt + 1];;) {
          let pt = Lt[Rt++],
            At = 1 & pt,
            bt = Lt[Rt++];
          if (At && ht) return bt;
          for (let ht = Rt + (pt >> 1); Rt < ht; Rt++)
            if (Lt[Rt] == tt) return bt;
          if (At) return -1
        }
      }
      hasAction(tt, pt) {
        let ht = this.data;
        for (let Lt = 0; Lt < 2; Lt++)
          for (let Rt, At = this.stateSlot(tt, Lt ? 2 : 1);; At += 3) {
            if (65535 == (Rt = ht[At])) {
              if (1 != ht[At + 1]) {
                if (2 == ht[At + 1]) return lt(ht, At + 2);
                break
              }
              Rt = ht[At = lt(ht, At + 2)]
            }
            if (Rt == pt || 0 == Rt) return lt(ht, At + 1)
          }
        return 0
      }
      stateSlot(tt, pt) {
        return this.states[6 * tt + pt]
      }
      stateFlag(tt, pt) {
        return (this.stateSlot(tt, 0) & pt) > 0
      }
      validAction(tt, pt) {
        return !!this.allActions(tt, (tt => tt == pt || null))
      }
      allActions(tt, pt) {
        let ht = this.stateSlot(tt, 4),
          Lt = ht ? pt(ht) : void 0;
        for (let Rt = this.stateSlot(tt, 1); null == Lt; Rt += 3) {
          if (65535 == this.data[Rt]) {
            if (1 != this.data[Rt + 1]) break;
            Rt = lt(this.data, Rt + 2)
          }
          Lt = pt(lt(this.data, Rt + 1))
        }
        return Lt
      }
      nextStates(tt) {
        let pt = [];
        for (let ht = this.stateSlot(tt, 1);; ht += 3) {
          if (65535 == this.data[ht]) {
            if (1 != this.data[ht + 1]) break;
            ht = lt(this.data, ht + 2)
          }
          if (0 == (1 & this.data[ht + 2])) {
            let tt = this.data[ht + 1];
            pt.some(((pt, ht) => 1 & ht && pt == tt)) || pt.push(this.data[ht], tt)
          }
        }
        return pt
      }
      configure(tt) {
        let pt = Object.assign(Object.create(jt.prototype), this);
        if (tt.props && (pt.nodeSet = this.nodeSet.extend(...tt.props)), tt.top) {
          let ht = this.topRules[tt.top];
          if (!ht) throw new RangeError(`Invalid top rule name ${tt.top}`);
          pt.top = ht
        }
        return tt.tokenizers && (pt.tokenizers = this.tokenizers.map((pt => {
          let ht = tt.tokenizers.find((tt => tt.from == pt));
          return ht ? ht.to : pt
        }))), tt.specializers && (pt.specializers = this.specializers.slice(), pt.specializerSpecs = this.specializerSpecs.map(((ht, Lt) => {
          let Rt = tt.specializers.find((tt => tt.from == ht.external));
          if (!Rt) return ht;
          let At = Object.assign(Object.assign({}, ht), {
            external: Rt.to
          });
          return pt.specializers[Lt] = Xt(At), At
        }))), tt.contextTracker && (pt.context = tt.contextTracker), tt.dialect && (pt.dialect = this.parseDialect(tt.dialect)), null != tt.strict && (pt.strict = tt.strict), tt.wrap && (pt.wrappers = pt.wrappers.concat(tt.wrap)), null != tt.bufferLength && (pt.bufferLength = tt.bufferLength), pt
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
        let pt = this.dynamicPrecedences;
        return null == pt ? 0 : pt[tt] || 0
      }
      parseDialect(tt) {
        let pt = Object.keys(this.dialects),
          ht = pt.map((() => !1));
        if (tt)
          for (let Rt of tt.split(" ")) {
            let tt = pt.indexOf(Rt);
            tt >= 0 && (ht[tt] = !0)
          }
        let Lt = null;
        for (let Rt = 0; Rt < pt.length; Rt++)
          if (!ht[Rt])
            for (let tt, ht = this.dialects[pt[Rt]]; 65535 != (tt = this.data[ht++]);)(Lt || (Lt = new Uint8Array(this.maxTerm + 1)))[tt] = 1;
        return new Mt(tt, ht, Lt)
      }
      static deserialize(tt) {
        return new jt(tt)
      }
    }

    function lt(tt, pt) {
      return tt[pt] | tt[pt + 1] << 16
    }

    function Xt(tt) {
      if (tt.external) {
        let pt = tt.extend ? 1 : 0;
        return (ht, Lt) => tt.external(ht, Lt) << 1 | pt
      }
      return tt.get
    }
    var st = ht(57364);
    const dt = [9, 10, 11, 12, 13, 32, 133, 160, 5760, 8192, 8193, 8194, 8195, 8196, 8197, 8198, 8199, 8200, 8201, 8202, 8232, 8233, 8239, 8287, 12288],
      Wt = new class {
        constructor(tt) {
          this.start = tt.start, this.shift = tt.shift || Ct, this.reduce = tt.reduce || Ct, this.reuse = tt.reuse || Ct, this.hash = tt.hash || (() => 0), this.strict = !1 !== tt.strict
        }
      }({
        start: !1,
        shift: (tt, pt) => 5 == pt || 6 == pt || 320 == pt ? tt : 321 == pt,
        strict: !1
      }),
      ut = new rt(((tt, pt) => {
        let {
          next: ht
        } = tt;
        (125 == ht || -1 == ht || pt.context) && tt.acceptToken(318)
      }), {
        contextual: !0,
        fallback: !0
      }),
      Pt = new rt(((tt, pt) => {
        let ht, {
          next: Lt
        } = tt;
        dt.indexOf(Lt) > -1 || (47 != Lt || 47 != (ht = tt.peek(1)) && 42 != ht) && (125 == Lt || 59 == Lt || -1 == Lt || pt.context || tt.acceptToken(316))
      }), {
        contextual: !0
      }),
      gt = new rt(((tt, pt) => {
        91 != tt.next || pt.context || tt.acceptToken(317)
      }), {
        contextual: !0
      }),
      Ft = new rt(((tt, pt) => {
        let {
          next: ht
        } = tt;
        if (43 == ht || 45 == ht) {
          if (tt.advance(), ht == tt.next) {
            tt.advance();
            let ht = !pt.context && pt.canShift(1);
            tt.acceptToken(ht ? 1 : 2)
          }
        } else 63 == ht && 46 == tt.peek(1) && (tt.advance(), tt.advance(), (tt.next < 48 || tt.next > 57) && tt.acceptToken(3))
      }), {
        contextual: !0
      });

    function nt(tt, pt) {
      return tt >= 65 && tt <= 90 || tt >= 97 && tt <= 122 || 95 == tt || tt >= 192 || !pt && tt >= 48 && tt <= 57
    }
    const vt = new rt(((tt, pt) => {
        if (60 != tt.next || !pt.dialectEnabled(0)) return;
        if (tt.advance(), 47 == tt.next) return;
        let ht = 0;
        for (; dt.indexOf(tt.next) > -1;) tt.advance(), ht++;
        if (nt(tt.next, !0)) {
          for (tt.advance(), ht++; nt(tt.next, !1);) tt.advance(), ht++;
          for (; dt.indexOf(tt.next) > -1;) tt.advance(), ht++;
          if (44 == tt.next) return;
          for (let pt = 0;; pt++) {
            if (7 == pt) {
              if (!nt(tt.next, !0)) return;
              break
            }
            if (tt.next != "extends".charCodeAt(pt)) break;
            tt.advance(), ht++
          }
        }
        tt.acceptToken(4, -ht)
      })),
      Zt = (0, st.f)({
        "get set async static": st.i.modifier,
        "for while do if else switch try catch finally return throw break continue default case defer": st.i.controlKeyword,
        "in of await yield void typeof delete instanceof as satisfies": st.i.operatorKeyword,
        "let var const using function class extends": st.i.definitionKeyword,
        "import export from": st.i.moduleKeyword,
        "with debugger new": st.i.keyword,
        TemplateString: st.i.special(st.i.string),
        super: st.i.atom,
        BooleanLiteral: st.i.bool,
        this: st.i.self,
        null: st.i.null,
        Star: st.i.modifier,
        VariableName: st.i.variableName,
        "CallExpression/VariableName TaggedTemplateExpression/VariableName": st.i.function(st.i.variableName),
        VariableDefinition: st.i.definition(st.i.variableName),
        Label: st.i.labelName,
        PropertyName: st.i.propertyName,
        PrivatePropertyName: st.i.special(st.i.propertyName),
        "CallExpression/MemberExpression/PropertyName": st.i.function(st.i.propertyName),
        "FunctionDeclaration/VariableDefinition": st.i.function(st.i.definition(st.i.variableName)),
        "ClassDeclaration/VariableDefinition": st.i.definition(st.i.className),
        "NewExpression/VariableName": st.i.className,
        PropertyDefinition: st.i.definition(st.i.propertyName),
        PrivatePropertyDefinition: st.i.definition(st.i.special(st.i.propertyName)),
        UpdateOp: st.i.updateOperator,
        "LineComment Hashbang": st.i.lineComment,
        BlockComment: st.i.blockComment,
        Number: st.i.number,
        String: st.i.string,
        Escape: st.i.escape,
        ArithOp: st.i.arithmeticOperator,
        LogicOp: st.i.logicOperator,
        BitOp: st.i.bitwiseOperator,
        CompareOp: st.i.compareOperator,
        RegExp: st.i.regexp,
        Equals: st.i.definitionOperator,
        Arrow: st.i.function(st.i.punctuation),
        ": Spread": st.i.punctuation,
        "( )": st.i.paren,
        "[ ]": st.i.squareBracket,
        "{ }": st.i.brace,
        "InterpolationStart InterpolationEnd": st.i.special(st.i.brace),
        ".": st.i.derefOperator,
        ", ;": st.i.separator,
        "@": st.i.meta,
        TypeName: st.i.typeName,
        TypeDefinition: st.i.definition(st.i.typeName),
        "type enum interface implements namespace module declare": st.i.definitionKeyword,
        "abstract global Privacy readonly override": st.i.modifier,
        "is keyof unique infer asserts": st.i.operatorKeyword,
        JSXAttributeValue: st.i.attributeValue,
        JSXText: st.i.content,
        "JSXStartTag JSXStartCloseTag JSXSelfCloseEndTag JSXEndTag": st.i.angleBracket,
        "JSXIdentifier JSXNameSpacedName": st.i.tagName,
        "JSXAttribute/JSXIdentifier JSXAttribute/JSXNameSpacedName": st.i.attributeName,
        "JSXBuiltin/JSXIdentifier": st.i.standard(st.i.tagName)
      }),
      yt = {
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
      Nt = {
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
      wt = {
        __proto__: null,
        "<": 193
      },
      xt = jt.deserialize({
        version: 14,
        states: "$F|Q%TQlOOO%[QlOOO'_QpOOP(lO`OOO*zQ!0MxO'#CiO+RO#tO'#CjO+aO&jO'#CjO+oO#@ItO'#DaO.QQlO'#DgO.bQlO'#DrO%[QlO'#DzO0fQlO'#ESOOQ!0Lf'#E['#E[O1PQ`O'#EXOOQO'#Ep'#EpOOQO'#Il'#IlO1XQ`O'#GsO1dQ`O'#EoO1iQ`O'#EoO3hQ!0MxO'#JrO6[Q!0MxO'#JsO6uQ`O'#F]O6zQ,UO'#FtOOQ!0Lf'#Ff'#FfO7VO7dO'#FfO9XQMhO'#F|O9`Q`O'#F{OOQ!0Lf'#Js'#JsOOQ!0Lb'#Jr'#JrO9eQ`O'#GwOOQ['#K_'#K_O9pQ`O'#IYO9uQ!0LrO'#IZOOQ['#J`'#J`OOQ['#I_'#I_Q`QlOOQ`QlOOO9}Q!L^O'#DvO:UQlO'#EOO:]QlO'#EQO9kQ`O'#GsO:dQMhO'#CoO:rQ`O'#EnO:}Q`O'#EyO;hQMhO'#FeO;xQ`O'#GsOOQO'#K`'#K`O;}Q`O'#K`O<]Q`O'#G{O<]Q`O'#G|O<]Q`O'#HOO9kQ`O'#HRO=SQ`O'#HUO>kQ`O'#CeO>{Q`O'#HcO?TQ`O'#HiO?TQ`O'#HkO`QlO'#HmO?TQ`O'#HoO?TQ`O'#HrO?YQ`O'#HxO?_Q!0LsO'#IOO%[QlO'#IQO?jQ!0LsO'#ISO?uQ!0LsO'#IUO9uQ!0LrO'#IWO@QQ!0MxO'#CiOASQpO'#DlQOQ`OOO%[QlO'#EQOAjQ`O'#ETO:dQMhO'#EnOAuQ`O'#EnOBQQ!bO'#FeOOQ['#Cg'#CgOOQ!0Lb'#Dq'#DqOOQ!0Lb'#Jv'#JvO%[QlO'#JvOOQO'#Jy'#JyOOQO'#Ih'#IhOCQQpO'#EgOOQ!0Lb'#Ef'#EfOOQ!0Lb'#J}'#J}OC|Q!0MSO'#EgODWQpO'#EWOOQO'#Jx'#JxODlQpO'#JyOEyQpO'#EWODWQpO'#EgPFWO&2DjO'#CbPOOO)CD})CD}OOOO'#I`'#I`OFcO#tO,59UOOQ!0Lh,59U,59UOOOO'#Ia'#IaOFqO&jO,59UOGPQ!L^O'#DcOOOO'#Ic'#IcOGWO#@ItO,59{OOQ!0Lf,59{,59{OGfQlO'#IdOGyQ`O'#JtOIxQ!fO'#JtO+}QlO'#JtOJPQ`O,5:ROJgQ`O'#EpOJtQ`O'#KTOKPQ`O'#KSOKPQ`O'#KSOKXQ`O,5;^OK^Q`O'#KROOQ!0Ln,5:^,5:^OKeQlO,5:^OMcQ!0MxO,5:fONSQ`O,5:nONmQ!0LrO'#KQONtQ`O'#KPO9eQ`O'#KPO! YQ`O'#KPO! bQ`O,5;]O! gQ`O'#KPO!#lQ!fO'#JsOOQ!0Lh'#Ci'#CiO%[QlO'#ESO!$[Q!fO,5:sOOQS'#Jz'#JzOOQO-E<j-E<jO9kQ`O,5=_O!$rQ`O,5=_O!$wQlO,5;ZO!&zQMhO'#EkO!(eQ`O,5;ZO!(jQlO'#DyO!(tQpO,5;dO!(|QpO,5;dO%[QlO,5;dOOQ['#FT'#FTOOQ['#FV'#FVO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eOOQ['#FZ'#FZO!)[QlO,5;tOOQ!0Lf,5;y,5;yOOQ!0Lf,5;z,5;zOOQ!0Lf,5;|,5;|O%[QlO'#IpO!+_Q!0LrO,5<iO%[QlO,5;eO!&zQMhO,5;eO!+|QMhO,5;eO!-nQMhO'#E^O%[QlO,5;wOOQ!0Lf,5;{,5;{O!-uQ,UO'#FjO!.rQ,UO'#KXO!.^Q,UO'#KXO!.yQ,UO'#KXOOQO'#KX'#KXO!/_Q,UO,5<SOOOW,5<`,5<`O!/pQlO'#FvOOOW'#Io'#IoO7VO7dO,5<QO!/wQ,UO'#FxOOQ!0Lf,5<Q,5<QO!0hQ$IUO'#CyOOQ!0Lh'#C}'#C}O!0{O#@ItO'#DRO!1iQMjO,5<eO!1pQ`O,5<hO!3YQ(CWO'#GXO!3jQ`O'#GYO!3oQ`O'#GYO!5_Q(CWO'#G^O!6dQpO'#GbOOQO'#Gn'#GnO!,TQMhO'#GmOOQO'#Gp'#GpO!,TQMhO'#GoO!7VQ$IUO'#JlOOQ!0Lh'#Jl'#JlO!7aQ`O'#JkO!7oQ`O'#JjO!7wQ`O'#CuOOQ!0Lh'#C{'#C{O!8YQ`O'#C}OOQ!0Lh'#DV'#DVOOQ!0Lh'#DX'#DXO!8_Q`O,5<eO1SQ`O'#DZO!,TQMhO'#GPO!,TQMhO'#GRO!8gQ`O'#GTO!8lQ`O'#GUO!3oQ`O'#G[O!,TQMhO'#GaO<]Q`O'#JkO!8qQ`O'#EqO!9`Q`O,5<gOOQ!0Lb'#Cr'#CrO!9hQ`O'#ErO!:bQpO'#EsOOQ!0Lb'#KR'#KRO!:iQ!0LrO'#KaO9uQ!0LrO,5=cO`QlO,5>tOOQ['#Jh'#JhOOQ[,5>u,5>uOOQ[-E<]-E<]O!<hQ!0MxO,5:bO!:]QpO,5:`O!?RQ!0MxO,5:jO%[QlO,5:jO!AiQ!0MxO,5:lOOQO,5@z,5@zO!BYQMhO,5=_O!BhQ!0LrO'#JiO9`Q`O'#JiO!ByQ!0LrO,59ZO!CUQpO,59ZO!C^QMhO,59ZO:dQMhO,59ZO!CiQ`O,5;ZO!CqQ`O'#HbO!DVQ`O'#KdO%[QlO,5;}O!:]QpO,5<PO!D_Q`O,5=zO!DdQ`O,5=zO!DiQ`O,5=zO!DwQ`O,5=zO9uQ!0LrO,5=zO<]Q`O,5=jOOQO'#Cy'#CyO!EOQpO,5=gO!EWQMhO,5=hO!EcQ`O,5=jO!EhQ!bO,5=mO!EpQ`O'#K`O?YQ`O'#HWO9kQ`O'#HYO!EuQ`O'#HYO:dQMhO'#H[O!EzQ`O'#H[OOQ[,5=p,5=pO!FPQ`O'#H]O!FbQ`O'#CoO!FgQ`O,59PO!FqQ`O,59PO!HvQlO,59POOQ[,59P,59PO!IWQ!0LrO,59PO%[QlO,59PO!KcQlO'#HeOOQ['#Hf'#HfOOQ['#Hg'#HgO`QlO,5=}O!KyQ`O,5=}O`QlO,5>TO`QlO,5>VO!LOQ`O,5>XO`QlO,5>ZO!LTQ`O,5>^O!LYQlO,5>dOOQ[,5>j,5>jO%[QlO,5>jO9uQ!0LrO,5>lOOQ[,5>n,5>nO#!dQ`O,5>nOOQ[,5>p,5>pO#!dQ`O,5>pOOQ[,5>r,5>rO##QQpO'#D_O%[QlO'#JvO##sQpO'#JvO##}QpO'#DmO#$`QpO'#DmO#&qQlO'#DmO#&xQ`O'#JuO#'QQ`O,5:WO#'VQ`O'#EtO#'eQ`O'#KUO#'mQ`O,5;_O#'rQpO'#DmO#(PQpO'#EVOOQ!0Lf,5:o,5:oO%[QlO,5:oO#(WQ`O,5:oO?YQ`O,5;YO!CUQpO,5;YO!C^QMhO,5;YO:dQMhO,5;YO#(`Q`O,5@bO#(eQ07dO,5:sOOQO-E<f-E<fO#)kQ!0MSO,5;RODWQpO,5:rO#)uQpO,5:rODWQpO,5;RO!ByQ!0LrO,5:rOOQ!0Lb'#Ej'#EjOOQO,5;R,5;RO%[QlO,5;RO#*SQ!0LrO,5;RO#*_Q!0LrO,5;RO!CUQpO,5:rOOQO,5;X,5;XO#*mQ!0LrO,5;RPOOO'#I^'#I^P#+RO&2DjO,58|POOO,58|,58|OOOO-E<^-E<^OOQ!0Lh1G.p1G.pOOOO-E<_-E<_OOOO,59},59}O#+^Q!bO,59}OOOO-E<a-E<aOOQ!0Lf1G/g1G/gO#+cQ!fO,5?OO+}QlO,5?OOOQO,5?U,5?UO#+mQlO'#IdOOQO-E<b-E<bO#+zQ`O,5@`O#,SQ!fO,5@`O#,ZQ`O,5@nOOQ!0Lf1G/m1G/mO%[QlO,5@oO#,cQ`O'#IjOOQO-E<h-E<hO#,ZQ`O,5@nOOQ!0Lb1G0x1G0xOOQ!0Ln1G/x1G/xOOQ!0Ln1G0Y1G0YO%[QlO,5@lO#,wQ!0LrO,5@lO#-YQ!0LrO,5@lO#-aQ`O,5@kO9eQ`O,5@kO#-iQ`O,5@kO#-wQ`O'#ImO#-aQ`O,5@kOOQ!0Lb1G0w1G0wO!(tQpO,5:uO!)PQpO,5:uOOQS,5:w,5:wO#.iQdO,5:wO#.qQMhO1G2yO9kQ`O1G2yOOQ!0Lf1G0u1G0uO#/PQ!0MxO1G0uO#0UQ!0MvO,5;VOOQ!0Lh'#GW'#GWO#0rQ!0MzO'#JlO!$wQlO1G0uO#2}Q!fO'#JwO%[QlO'#JwO#3XQ`O,5:eOOQ!0Lh'#D_'#D_OOQ!0Lf1G1O1G1OO%[QlO1G1OOOQ!0Lf1G1f1G1fO#3^Q`O1G1OO#5rQ!0MxO1G1PO#5yQ!0MxO1G1PO#8aQ!0MxO1G1PO#8hQ!0MxO1G1PO#;OQ!0MxO1G1PO#=fQ!0MxO1G1PO#=mQ!0MxO1G1PO#=tQ!0MxO1G1PO#@[Q!0MxO1G1PO#@cQ!0MxO1G1PO#BpQ?MtO'#CiO#DkQ?MtO1G1`O#DrQ?MtO'#JsO#EVQ!0MxO,5?[OOQ!0Lb-E<n-E<nO#GdQ!0MxO1G1PO#HaQ!0MzO1G1POOQ!0Lf1G1P1G1PO#IdQMjO'#J|O#InQ`O,5:xO#IsQ!0MxO1G1cO#JgQ,UO,5<WO#JoQ,UO,5<XO#JwQ,UO'#FoO#K`Q`O'#FnOOQO'#KY'#KYOOQO'#In'#InO#KeQ,UO1G1nOOQ!0Lf1G1n1G1nOOOW1G1y1G1yO#KvQ?MtO'#JrO#LQQ`O,5<bO!)[QlO,5<bOOOW-E<m-E<mOOQ!0Lf1G1l1G1lO#LVQpO'#KXOOQ!0Lf,5<d,5<dO#L_QpO,5<dO#LdQMhO'#DTOOOO'#Ib'#IbO#LkO#@ItO,59mOOQ!0Lh,59m,59mO%[QlO1G2PO!8lQ`O'#IrO#LvQ`O,5<zOOQ!0Lh,5<w,5<wO!,TQMhO'#IuO#MdQMjO,5=XO!,TQMhO'#IwO#NVQMjO,5=ZO!&zQMhO,5=]OOQO1G2S1G2SO#NaQ!dO'#CrO#NtQ(CWO'#ErO$ |QpO'#GbO$!dQ!dO,5<sO$!kQ`O'#K[O9eQ`O'#K[O$!yQ`O,5<uO$#aQ!dO'#C{O!,TQMhO,5<tO$#kQ`O'#GZO$$PQ`O,5<tO$$UQ!dO'#GWO$$cQ!dO'#K]O$$mQ`O'#K]O!&zQMhO'#K]O$$rQ`O,5<xO$$wQlO'#JvO$%RQpO'#GcO#$`QpO'#GcO$%dQ`O'#GgO!3oQ`O'#GkO$%iQ!0LrO'#ItO$%tQpO,5<|OOQ!0Lp,5<|,5<|O$%{QpO'#GcO$&YQpO'#GdO$&kQpO'#GdO$&pQMjO,5=XO$'QQMjO,5=ZOOQ!0Lh,5=^,5=^O!,TQMhO,5@VO!,TQMhO,5@VO$'bQ`O'#IyO$'vQ`O,5@UO$(OQ`O,59aOOQ!0Lh,59i,59iO$(TQ`O,5@VO$)TQ$IYO,59uOOQ!0Lh'#Jp'#JpO$)vQMjO,5<kO$*iQMjO,5<mO@zQ`O,5<oOOQ!0Lh,5<p,5<pO$*sQ`O,5<vO$*xQMjO,5<{O$+YQ`O'#KPO!$wQlO1G2RO$+_Q`O1G2RO9eQ`O'#KSO9eQ`O'#EtO%[QlO'#EtO9eQ`O'#I{O$+dQ!0LrO,5@{OOQ[1G2}1G2}OOQ[1G4`1G4`OOQ!0Lf1G/|1G/|OOQ!0Lf1G/z1G/zO$-fQ!0MxO1G0UOOQ[1G2y1G2yO!&zQMhO1G2yO%[QlO1G2yO#.tQ`O1G2yO$/jQMhO'#EkOOQ!0Lb,5@T,5@TO$/wQ!0LrO,5@TOOQ[1G.u1G.uO!ByQ!0LrO1G.uO!CUQpO1G.uO!C^QMhO1G.uO$0YQ`O1G0uO$0_Q`O'#CiO$0jQ`O'#KeO$0rQ`O,5=|O$0wQ`O'#KeO$0|Q`O'#KeO$1[Q`O'#JRO$1jQ`O,5AOO$1rQ!fO1G1iOOQ!0Lf1G1k1G1kO9kQ`O1G3fO@zQ`O1G3fO$1yQ`O1G3fO$2OQ`O1G3fO!DiQ`O1G3fO9uQ!0LrO1G3fOOQ[1G3f1G3fO!EcQ`O1G3UO!&zQMhO1G3RO$2TQ`O1G3ROOQ[1G3S1G3SO!&zQMhO1G3SO$2YQ`O1G3SO$2bQpO'#HQOOQ[1G3U1G3UO!6_QpO'#I}O!EhQ!bO1G3XOOQ[1G3X1G3XOOQ[,5=r,5=rO$2jQMhO,5=tO9kQ`O,5=tO$%dQ`O,5=vO9`Q`O,5=vO!CUQpO,5=vO!C^QMhO,5=vO:dQMhO,5=vO$2xQ`O'#KcO$3TQ`O,5=wOOQ[1G.k1G.kO$3YQ!0LrO1G.kO@zQ`O1G.kO$3eQ`O1G.kO9uQ!0LrO1G.kO$5mQ!fO,5AQO$5zQ`O,5AQO9eQ`O,5AQO$6VQlO,5>PO$6^Q`O,5>POOQ[1G3i1G3iO`QlO1G3iOOQ[1G3o1G3oOOQ[1G3q1G3qO?TQ`O1G3sO$6cQlO1G3uO$:gQlO'#HtOOQ[1G3x1G3xO$:tQ`O'#HzO?YQ`O'#H|OOQ[1G4O1G4OO$:|QlO1G4OO9uQ!0LrO1G4UOOQ[1G4W1G4WOOQ!0Lb'#G_'#G_O9uQ!0LrO1G4YO9uQ!0LrO1G4[O$?TQ`O,5@bO!)[QlO,5;`O9eQ`O,5;`O?YQ`O,5:XO!)[QlO,5:XO!CUQpO,5:XO$?YQ?MtO,5:XOOQO,5;`,5;`O$?dQpO'#IeO$?zQ`O,5@aOOQ!0Lf1G/r1G/rO$@SQpO'#IkO$@^Q`O,5@pOOQ!0Lb1G0y1G0yO#$`QpO,5:XOOQO'#Ig'#IgO$@fQpO,5:qOOQ!0Ln,5:q,5:qO#(ZQ`O1G0ZOOQ!0Lf1G0Z1G0ZO%[QlO1G0ZOOQ!0Lf1G0t1G0tO?YQ`O1G0tO!CUQpO1G0tO!C^QMhO1G0tOOQ!0Lb1G5|1G5|O!ByQ!0LrO1G0^OOQO1G0m1G0mO%[QlO1G0mO$@mQ!0LrO1G0mO$@xQ!0LrO1G0mO!CUQpO1G0^ODWQpO1G0^O$AWQ!0LrO1G0mOOQO1G0^1G0^O$AlQ!0MxO1G0mPOOO-E<[-E<[POOO1G.h1G.hOOOO1G/i1G/iO$AvQ!bO,5<iO$BOQ!fO1G4jOOQO1G4p1G4pO%[QlO,5?OO$BYQ`O1G5zO$BbQ`O1G6YO$BjQ!fO1G6ZO9eQ`O,5?UO$BtQ!0MxO1G6WO%[QlO1G6WO$CUQ!0LrO1G6WO$CgQ`O1G6VO$CgQ`O1G6VO9eQ`O1G6VO$CoQ`O,5?XO9eQ`O,5?XOOQO,5?X,5?XO$DTQ`O,5?XO$+YQ`O,5?XOOQO-E<k-E<kOOQS1G0a1G0aOOQS1G0c1G0cO#.lQ`O1G0cOOQ[7+(e7+(eO!&zQMhO7+(eO%[QlO7+(eO$DcQ`O7+(eO$DnQMhO7+(eO$D|Q!0MzO,5=XO$GXQ!0MzO,5=ZO$IdQ!0MzO,5=XO$KuQ!0MzO,5=ZO$NWQ!0MzO,59uO%!]Q!0MzO,5<kO%$hQ!0MzO,5<mO%&sQ!0MzO,5<{OOQ!0Lf7+&a7+&aO%)UQ!0MxO7+&aO%)xQlO'#IfO%*VQ`O,5@cO%*_Q!fO,5@cOOQ!0Lf1G0P1G0PO%*iQ`O7+&jOOQ!0Lf7+&j7+&jO%*nQ?MtO,5:fO%[QlO7+&zO%*xQ?MtO,5:bO%+VQ?MtO,5:jO%+aQ?MtO,5:lO%+kQMhO'#IiO%+uQ`O,5@hOOQ!0Lh1G0d1G0dOOQO1G1r1G1rOOQO1G1s1G1sO%+}Q!jO,5<ZO!)[QlO,5<YOOQO-E<l-E<lOOQ!0Lf7+'Y7+'YOOOW7+'e7+'eOOOW1G1|1G1|O%,YQ`O1G1|OOQ!0Lf1G2O1G2OOOOO,59o,59oO%,_Q!dO,59oOOOO-E<`-E<`OOQ!0Lh1G/X1G/XO%,fQ!0MxO7+'kOOQ!0Lh,5?^,5?^O%-YQMhO1G2fP%-aQ`O'#IrPOQ!0Lh-E<p-E<pO%-}QMjO,5?aOOQ!0Lh-E<s-E<sO%.pQMjO,5?cOOQ!0Lh-E<u-E<uO%.zQ!dO1G2wO%/RQ!dO'#CrO%/iQMhO'#KSO$$wQlO'#JvOOQ!0Lh1G2_1G2_O%/sQ`O'#IqO%0[Q`O,5@vO%0[Q`O,5@vO%0dQ`O,5@vO%0oQ`O,5@vOOQO1G2a1G2aO%0}QMjO1G2`O$+YQ`O'#K[O!,TQMhO1G2`O%1_Q(CWO'#IsO%1lQ`O,5@wO!&zQMhO,5@wO%1tQ!dO,5@wOOQ!0Lh1G2d1G2dO%4UQ!fO'#CiO%4`Q`O,5=POOQ!0Lb,5<},5<}O%4hQpO,5<}OOQ!0Lb,5=O,5=OOCwQ`O,5<}O%4sQpO,5<}OOQ!0Lb,5=R,5=RO$+YQ`O,5=VOOQO,5?`,5?`OOQO-E<r-E<rOOQ!0Lp1G2h1G2hO#$`QpO,5<}O$$wQlO,5=PO%5RQ`O,5=OO%5^QpO,5=OO!,TQMhO'#IuO%6WQMjO1G2sO!,TQMhO'#IwO%6yQMjO1G2uO%7TQMjO1G5qO%7_QMjO1G5qOOQO,5?e,5?eOOQO-E<w-E<wOOQO1G.{1G.{O!,TQMhO1G5qO!,TQMhO1G5qO!:]QpO,59wO%[QlO,59wOOQ!0Lh,5<j,5<jO%7lQ`O1G2ZO!,TQMhO1G2bO%7qQ!0MxO7+'mOOQ!0Lf7+'m7+'mO!$wQlO7+'mO%8eQ`O,5;`OOQ!0Lb,5?g,5?gOOQ!0Lb-E<y-E<yO%8jQ!dO'#K^O#(ZQ`O7+(eO4UQ!fO7+(eO$DfQ`O7+(eO%8tQ!0MvO'#CiO%9XQ!0MvO,5=SO%9lQ`O,5=SO%9tQ`O,5=SOOQ!0Lb1G5o1G5oOOQ[7+$a7+$aO!ByQ!0LrO7+$aO!CUQpO7+$aO!$wQlO7+&aO%9yQ`O'#JQO%:bQ`O,5APOOQO1G3h1G3hO9kQ`O,5APO%:bQ`O,5APO%:jQ`O,5APOOQO,5?m,5?mOOQO-E=P-E=POOQ!0Lf7+'T7+'TO%:oQ`O7+)QO9uQ!0LrO7+)QO9kQ`O7+)QO@zQ`O7+)QO%:tQ`O7+)QOOQ[7+)Q7+)QOOQ[7+(p7+(pO%:yQ!0MvO7+(mO!&zQMhO7+(mO!E^Q`O7+(nOOQ[7+(n7+(nO!&zQMhO7+(nO%;TQ`O'#KbO%;`Q`O,5=lOOQO,5?i,5?iOOQO-E<{-E<{OOQ[7+(s7+(sO%<rQpO'#HZOOQ[1G3`1G3`O!&zQMhO1G3`O%[QlO1G3`O%<yQ`O1G3`O%=UQMhO1G3`O9uQ!0LrO1G3bO$%dQ`O1G3bO9`Q`O1G3bO!CUQpO1G3bO!C^QMhO1G3bO%=dQ`O'#JPO%=xQ`O,5@}O%>QQpO,5@}OOQ!0Lb1G3c1G3cOOQ[7+$V7+$VO@zQ`O7+$VO9uQ!0LrO7+$VO%>]Q`O7+$VO%[QlO1G6lO%[QlO1G6mO%>bQ!0LrO1G6lO%>lQlO1G3kO%>sQ`O1G3kO%>xQlO1G3kOOQ[7+)T7+)TO9uQ!0LrO7+)_O`QlO7+)aOOQ['#Kh'#KhOOQ['#JS'#JSO%?PQlO,5>`OOQ[,5>`,5>`O%[QlO'#HuO%?^Q`O'#HwOOQ[,5>f,5>fO9eQ`O,5>fOOQ[,5>h,5>hOOQ[7+)j7+)jOOQ[7+)p7+)pOOQ[7+)t7+)tOOQ[7+)v7+)vO%?cQpO1G5|O%?}Q?MtO1G0zO%@XQ`O1G0zOOQO1G/s1G/sO%@dQ?MtO1G/sO?YQ`O1G/sO!)[QlO'#DmOOQO,5?P,5?POOQO-E<c-E<cOOQO,5?V,5?VOOQO-E<i-E<iO!CUQpO1G/sOOQO-E<e-E<eOOQ!0Ln1G0]1G0]OOQ!0Lf7+%u7+%uO#(ZQ`O7+%uOOQ!0Lf7+&`7+&`O?YQ`O7+&`O!CUQpO7+&`OOQO7+%x7+%xO$AlQ!0MxO7+&XOOQO7+&X7+&XO%[QlO7+&XO%@nQ!0LrO7+&XO!ByQ!0LrO7+%xO!CUQpO7+%xO%@yQ!0LrO7+&XO%AXQ!0MxO7++rO%[QlO7++rO%AiQ`O7++qO%AiQ`O7++qOOQO1G4s1G4sO9eQ`O1G4sO%AqQ`O1G4sOOQS7+%}7+%}O#(ZQ`O<<LPO4UQ!fO<<LPO%BPQ`O<<LPOOQ[<<LP<<LPO!&zQMhO<<LPO%[QlO<<LPO%BXQ`O<<LPO%BdQ!0MzO,5?aO%DoQ!0MzO,5?cO%FzQ!0MzO1G2`O%I]Q!0MzO1G2sO%KhQ!0MzO1G2uO%MsQ!fO,5?QO%[QlO,5?QOOQO-E<d-E<dO%M}Q`O1G5}OOQ!0Lf<<JU<<JUO%NVQ?MtO1G0uO&!^Q?MtO1G1PO&!eQ?MtO1G1PO&$fQ?MtO1G1PO&$mQ?MtO1G1PO&&nQ?MtO1G1PO&(oQ?MtO1G1PO&(vQ?MtO1G1PO&(}Q?MtO1G1PO&+OQ?MtO1G1PO&+VQ?MtO1G1PO&+^Q!0MxO<<JfO&-UQ?MtO1G1PO&.RQ?MvO1G1PO&/UQ?MvO'#JlO&1[Q?MtO1G1cO&1iQ?MtO1G0UO&1sQMjO,5?TOOQO-E<g-E<gO!)[QlO'#FqOOQO'#KZ'#KZOOQO1G1u1G1uO&1}Q`O1G1tO&2SQ?MtO,5?[OOOW7+'h7+'hOOOO1G/Z1G/ZO&2^Q!dO1G4xOOQ!0Lh7+(Q7+(QP!&zQMhO,5?^O!,TQMhO7+(cO&2eQ`O,5?]O9eQ`O,5?]O$+YQ`O,5?]OOQO-E<o-E<oO&2sQ`O1G6bO&2sQ`O1G6bO&2{Q`O1G6bO&3WQMjO7+'zO&3hQ!dO,5?_O&3rQ`O,5?_O!&zQMhO,5?_OOQO-E<q-E<qO&3wQ!dO1G6cO&4RQ`O1G6cO&4ZQ`O1G2kO!&zQMhO1G2kOOQ!0Lb1G2i1G2iOOQ!0Lb1G2j1G2jO%4hQpO1G2iO!CUQpO1G2iOCwQ`O1G2iOOQ!0Lb1G2q1G2qO&4`QpO1G2iO&4nQ`O1G2kO$+YQ`O1G2jOCwQ`O1G2jO$$wQlO1G2kO&4vQ`O1G2jO&5jQMjO,5?aOOQ!0Lh-E<t-E<tO&6]QMjO,5?cOOQ!0Lh-E<v-E<vO!,TQMhO7++]O&6gQMjO7++]O&6qQMjO7++]OOQ!0Lh1G/c1G/cO&7OQ`O1G/cOOQ!0Lh7+'u7+'uO&7TQMjO7+'|O&7eQ!0MxO<<KXOOQ!0Lf<<KX<<KXO&8XQ`O1G0zO!&zQMhO'#IzO&8^Q`O,5@xO&:`Q!fO<<LPO!&zQMhO1G2nO&:gQ!0LrO1G2nOOQ[<<G{<<G{O!ByQ!0LrO<<G{O&:xQ!0MxO<<I{OOQ!0Lf<<I{<<I{OOQO,5?l,5?lO&;lQ`O,5?lO&;qQ`O,5?lOOQO-E=O-E=OO&<PQ`O1G6kO&<PQ`O1G6kO9kQ`O1G6kO@zQ`O<<LlOOQ[<<Ll<<LlO&<XQ`O<<LlO9uQ!0LrO<<LlO9kQ`O<<LlOOQ[<<LX<<LXO%:yQ!0MvO<<LXOOQ[<<LY<<LYO!E^Q`O<<LYO&<^QpO'#I|O&<iQ`O,5@|O!)[QlO,5@|OOQ[1G3W1G3WOOQO'#JO'#JOO9uQ!0LrO'#JOO&<qQpO,5=uOOQ[,5=u,5=uO&<xQpO'#EgO&=PQpO'#GeO&=UQ`O7+(zO&=ZQ`O7+(zOOQ[7+(z7+(zO!&zQMhO7+(zO%[QlO7+(zO&=cQ`O7+(zOOQ[7+(|7+(|O9uQ!0LrO7+(|O$%dQ`O7+(|O9`Q`O7+(|O!CUQpO7+(|O&=nQ`O,5?kOOQO-E<}-E<}OOQO'#H^'#H^O&=yQ`O1G6iO9uQ!0LrO<<GqOOQ[<<Gq<<GqO@zQ`O<<GqO&>RQ`O7+,WO&>WQ`O7+,XO%[QlO7+,WO%[QlO7+,XOOQ[7+)V7+)VO&>]Q`O7+)VO&>bQlO7+)VO&>iQ`O7+)VOOQ[<<Ly<<LyOOQ[<<L{<<L{OOQ[-E=Q-E=QOOQ[1G3z1G3zO&>nQ`O,5>aOOQ[,5>c,5>cO&>sQ`O1G4QO9eQ`O7+&fO!)[QlO7+&fOOQO7+%_7+%_O&>xQ?MtO1G6ZO?YQ`O7+%_OOQ!0Lf<<Ia<<IaOOQ!0Lf<<Iz<<IzO?YQ`O<<IzOOQO<<Is<<IsO$AlQ!0MxO<<IsO%[QlO<<IsOOQO<<Id<<IdO!ByQ!0LrO<<IdO&?SQ!0LrO<<IsO&?_Q!0MxO<= ^O&?oQ`O<= ]OOQO7+*_7+*_O9eQ`O7+*_OOQ[ANAkANAkO&?wQ!fOANAkO!&zQMhOANAkO#(ZQ`OANAkO4UQ!fOANAkO&@OQ`OANAkO%[QlOANAkO&@WQ!0MzO7+'zO&BiQ!0MzO,5?aO&DtQ!0MzO,5?cO&GPQ!0MzO7+'|O&IbQ!fO1G4lO&IlQ?MtO7+&aO&KpQ?MvO,5=XO&MwQ?MvO,5=ZO&NXQ?MvO,5=XO&NiQ?MvO,5=ZO&NyQ?MvO,59uO'#PQ?MvO,5<kO'%SQ?MvO,5<mO''hQ?MvO,5<{O')^Q?MtO7+'kO')kQ?MtO7+'mO')xQ`O,5<]OOQO7+'`7+'`OOQ!0Lh7+*d7+*dO')}QMjO<<K}OOQO1G4w1G4wO'*UQ`O1G4wO'*aQ`O1G4wO'*oQ`O7++|O'*oQ`O7++|O!&zQMhO1G4yO'*wQ!dO1G4yO'+RQ`O7++}O'+ZQ`O7+(VO'+fQ!dO7+(VOOQ!0Lb7+(T7+(TOOQ!0Lb7+(U7+(UO!CUQpO7+(TOCwQ`O7+(TO'+pQ`O7+(VO!&zQMhO7+(VO$+YQ`O7+(UO'+uQ`O7+(VOCwQ`O7+(UO'+}QMjO<<NwO!,TQMhO<<NwOOQ!0Lh7+$}7+$}O',XQ!dO,5?fOOQO-E<x-E<xO',cQ!0MvO7+(YO!&zQMhO7+(YOOQ[AN=gAN=gO9kQ`O1G5WOOQO1G5W1G5WO',sQ`O1G5WO',xQ`O7+,VO',xQ`O7+,VO9uQ!0LrOANBWO@zQ`OANBWOOQ[ANBWANBWO'-QQ`OANBWOOQ[ANAsANAsOOQ[ANAtANAtO'-VQ`O,5?hOOQO-E<z-E<zO'-bQ?MtO1G6hOOQO,5?j,5?jOOQO-E<|-E<|OOQ[1G3a1G3aO'-lQ`O,5=POOQ[<<Lf<<LfO!&zQMhO<<LfO&=UQ`O<<LfO'-qQ`O<<LfO%[QlO<<LfOOQ[<<Lh<<LhO9uQ!0LrO<<LhO$%dQ`O<<LhO9`Q`O<<LhO'-yQpO1G5VO'.UQ`O7+,TOOQ[AN=]AN=]O9uQ!0LrOAN=]OOQ[<= r<= rOOQ[<= s<= sO'.^Q`O<= rO'.cQ`O<= sOOQ[<<Lq<<LqO'.hQ`O<<LqO'.mQlO<<LqOOQ[1G3{1G3{O?YQ`O7+)lO'.tQ`O<<JQO'/PQ?MtO<<JQOOQO<<Hy<<HyOOQ!0LfAN?fAN?fOOQOAN?_AN?_O$AlQ!0MxOAN?_OOQOAN?OAN?OO%[QlOAN?_OOQO<<My<<MyOOQ[G27VG27VO!&zQMhOG27VO#(ZQ`OG27VO'/ZQ!fOG27VO4UQ!fOG27VO'/bQ`OG27VO'/jQ?MtO<<JfO'/wQ?MvO1G2`O'1mQ?MvO,5?aO'3pQ?MvO,5?cO'5sQ?MvO1G2sO'7vQ?MvO1G2uO'9yQ?MtO<<KXO':WQ?MtO<<I{OOQO1G1w1G1wO!,TQMhOANAiOOQO7+*c7+*cO':eQ`O7+*cO':pQ`O<= hO':xQ!dO7+*eOOQ!0Lb<<Kq<<KqO$+YQ`O<<KqOCwQ`O<<KqO';SQ`O<<KqO!&zQMhO<<KqOOQ!0Lb<<Ko<<KoO!CUQpO<<KoO';_Q!dO<<KqOOQ!0Lb<<Kp<<KpO';iQ`O<<KqO!&zQMhO<<KqO$+YQ`O<<KpO';nQMjOANDcO';xQ!0MvO<<KtOOQO7+*r7+*rO9kQ`O7+*rO'<YQ`O<= qOOQ[G27rG27rO9uQ!0LrOG27rO@zQ`OG27rO!)[QlO1G5SO'<bQ`O7+,SO'<jQ`O1G2kO&=UQ`OANBQOOQ[ANBQANBQO!&zQMhOANBQO'<oQ`OANBQOOQ[ANBSANBSO9uQ!0LrOANBSO$%dQ`OANBSOOQO'#H_'#H_OOQO7+*q7+*qOOQ[G22wG22wOOQ[ANE^ANE^OOQ[ANE_ANE_OOQ[ANB]ANB]O'<wQ`OANB]OOQ[<<MW<<MWO!)[QlOAN?lOOQOG24yG24yO$AlQ!0MxOG24yO#(ZQ`OLD,qOOQ[LD,qLD,qO!&zQMhOLD,qO'<|Q!fOLD,qO'=TQ?MvO7+'zO'>yQ?MvO,5?aO'@|Q?MvO,5?cO'CPQ?MvO7+'|O'DuQMjOG27TOOQO<<M}<<M}OOQ!0LbANA]ANA]O$+YQ`OANA]OCwQ`OANA]O'EVQ!dOANA]OOQ!0LbANAZANAZO'E^Q`OANA]O!&zQMhOANA]O'EiQ!dOANA]OOQ!0LbANA[ANA[OOQO<<N^<<N^OOQ[LD-^LD-^O9uQ!0LrOLD-^O'EsQ?MtO7+*nOOQO'#Gf'#GfOOQ[G27lG27lO&=UQ`OG27lO!&zQMhOG27lOOQ[G27nG27nO9uQ!0LrOG27nOOQ[G27wG27wO'E}Q?MtOG25WOOQOLD*eLD*eOOQ[!$(!]!$(!]O#(ZQ`O!$(!]O!&zQMhO!$(!]O'FXQ!0MzOG27TOOQ!0LbG26wG26wO$+YQ`OG26wO'HjQ`OG26wOCwQ`OG26wO'HuQ!dOG26wO!&zQMhOG26wOOQ[!$(!x!$(!xOOQ[LD-WLD-WO&=UQ`OLD-WOOQ[LD-YLD-YOOQ[!)9Ew!)9EwO#(ZQ`O!)9EwOOQ!0LbLD,cLD,cO$+YQ`OLD,cOCwQ`OLD,cO'H|Q`OLD,cO'IXQ!dOLD,cOOQ[!$(!r!$(!rOOQ[!.K;c!.K;cO'I`Q?MvOG27TOOQ!0Lb!$( }!$( }O$+YQ`O!$( }OCwQ`O!$( }O'KUQ`O!$( }OOQ!0Lb!)9Ei!)9EiO$+YQ`O!)9EiOCwQ`O!)9EiOOQ!0Lb!.K;T!.K;TO$+YQ`O!.K;TOOQ!0Lb!4/0o!4/0oO!)[QlO'#DzO1PQ`O'#EXO'KaQ!fO'#JrO'KhQ!L^O'#DvO'KoQlO'#EOO'KvQ!fO'#CiO'N^Q!fO'#CiO!)[QlO'#EQO'NnQlO,5;ZO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO'#IpO(!qQ`O,5<iO!)[QlO,5;eO(!yQMhO,5;eO($dQMhO,5;eO!)[QlO,5;wO!&zQMhO'#GmO(!yQMhO'#GmO!&zQMhO'#GoO(!yQMhO'#GoO1SQ`O'#DZO1SQ`O'#DZO!&zQMhO'#GPO(!yQMhO'#GPO!&zQMhO'#GRO(!yQMhO'#GRO!&zQMhO'#GaO(!yQMhO'#GaO!)[QlO,5:jO($kQpO'#D_O($uQpO'#JvO!)[QlO,5@oO'NnQlO1G0uO(%PQ?MtO'#CiO!)[QlO1G2PO!&zQMhO'#IuO(!yQMhO'#IuO!&zQMhO'#IwO(!yQMhO'#IwO(%ZQ!dO'#CrO!&zQMhO,5<tO(!yQMhO,5<tO'NnQlO1G2RO!)[QlO7+&zO!&zQMhO1G2`O(!yQMhO1G2`O!&zQMhO'#IuO(!yQMhO'#IuO!&zQMhO'#IwO(!yQMhO'#IwO!&zQMhO1G2bO(!yQMhO1G2bO'NnQlO7+'mO'NnQlO7+&aO!&zQMhOANAiO(!yQMhOANAiO(%nQ`O'#EoO(%sQ`O'#EoO(%{Q`O'#F]O(&QQ`O'#EyO(&VQ`O'#KTO(&bQ`O'#KRO(&mQ`O,5;ZO(&rQMjO,5<eO(&yQ`O'#GYO('OQ`O'#GYO('TQ`O,5<eO(']Q`O,5<gO('eQ`O,5;ZO('mQ?MtO1G1`O('tQ`O,5<tO('yQ`O,5<tO((OQ`O,5<vO((TQ`O,5<vO((YQ`O1G2RO((_Q`O1G0uO((dQMjO<<K}O((kQMjO<<K}O((rQMhO'#F|O9`Q`O'#F{OAuQ`O'#EnO!)[QlO,5;tO!3oQ`O'#GYO!3oQ`O'#GYO!3oQ`O'#G[O!3oQ`O'#G[O!,TQMhO7+(cO!,TQMhO7+(cO%.zQ!dO1G2wO%.zQ!dO1G2wO!&zQMhO,5=]O!&zQMhO,5=]",
        stateData: "()x~O'|OS'}OSTOS(ORQ~OPYOQYOSfOY!VOaqOdzOeyOl!POpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_XO!iuO!lZO!oYO!pYO!qYO!svO!uwO!xxO!|]O$W|O$niO%h}O%j!QO%l!OO%m!OO%n!OO%q!RO%s!SO%v!TO%w!TO%y!UO&W!WO&^!XO&`!YO&b!ZO&d![O&g!]O&m!^O&s!_O&u!`O&w!aO&y!bO&{!cO(TSO(VTO(YUO(aVO(o[O~OWtO~P`OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(T!dO(VTO(YUO(aVO(o[O~Oa!wOs!nO!S!oO!b!yO!c!vO!d!vO!|<VO#T!pO#U!pO#V!xO#W!pO#X!pO#[!zO#]!zO(U!lO(VTO(YUO(e!mO(o!sO~O(O!{O~OP]XR]X[]Xa]Xj]Xr]X!Q]X!S]X!]]X!l]X!p]X#R]X#S]X#`]X#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X'z]X(a]X(r]X(y]X(z]X~O!g%RX~P(qO_!}O(V#PO(W!}O(X#PO~O_#QO(X#PO(Y#PO(Z#QO~Ox#SO!U#TO(b#TO(c#VO~OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(T<ZO(VTO(YUO(aVO(o[O~O![#ZO!]#WO!Y(hP!Y(vP~P+}O!^#cO~P`OPYOQYOSfOd!jOe!iOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(VTO(YUO(aVO(o[O~Op#mO![#iO!|]O#i#lO#j#iO(T<[O!k(sP~P.iO!l#oO(T#nO~O!x#sO!|]O%h#tO~O#k#uO~O!g#vO#k#uO~OP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!]$_O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO#z$WO#{$XO(aVO(r$YO(y#|O(z#}O~Oa(fX'z(fX'w(fX!k(fX!Y(fX!_(fX%i(fX!g(fX~P1qO#S$dO#`$eO$Q$eOP(gXR(gX[(gXj(gXr(gX!Q(gX!S(gX!](gX!l(gX!p(gX#R(gX#n(gX#o(gX#p(gX#q(gX#r(gX#s(gX#t(gX#u(gX#v(gX#x(gX#z(gX#{(gX(a(gX(r(gX(y(gX(z(gX!_(gX%i(gX~Oa(gX'z(gX'w(gX!Y(gX!k(gXv(gX!g(gX~P4UO#`$eO~O$]$hO$_$gO$f$mO~OSfO!_$nO$i$oO$k$qO~Oh%VOj%dOk%dOp%WOr%XOs$tOt$tOz%YO|%ZO!O%]O!S${O!_$|O!i%bO!l$xO#j%cO$W%`O$t%^O$v%_O$y%aO(T$sO(VTO(YUO(a$uO(y$}O(z%POg(^P~Ol%[O~P7eO!l%eO~O!S%hO!_%iO(T%gO~O!g%mO~Oa%nO'z%nO~O!Q%rO~P%[O(U!lO~P%[O%n%vO~P%[Oh%VO!l%eO(T%gO(U!lO~Oe%}O!l%eO(T%gO~Oj$RO~O!_&PO(T%gO(U!lO(VTO(YUO`)WP~O!Q&SO!l&RO%j&VO&T&WO~P;SO!x#sO~O%s&YO!S)SX!_)SX(T)SX~O(T&ZO~Ol!PO!u&`O%j!QO%l!OO%m!OO%n!OO%q!RO%s!SO%v!TO%w!TO~Od&eOe&dO!x&bO%h&cO%{&aO~P<bOd&hOeyOl!PO!_&gO!u&`O!xxO!|]O%h}O%l!OO%m!OO%n!OO%q!RO%s!SO%v!TO%w!TO%y!UO~Ob&kO#`&nO%j&iO(U!lO~P=gO!l&oO!u&sO~O!l#oO~O!_XO~Oa%nO'x&{O'z%nO~Oa%nO'x'OO'z%nO~Oa%nO'x'QO'z%nO~O'w]X!Y]Xv]X!k]X&[]X!_]X%i]X!g]X~P(qO!b'_O!c'WO!d'WO(U!lO(VTO(YUO~Os'UO!S'TO!['XO(e'SO!^(iP!^(xP~P@nOn'bO!_'`O(T%gO~Oe'gO!l%eO(T%gO~O!Q&SO!l&RO~Os!nO!S!oO!|<VO#T!pO#U!pO#W!pO#X!pO(U!lO(VTO(YUO(e!mO(o!sO~O!b'mO!c'lO!d'lO#V!pO#['nO#]'nO~PBYOa%nOh%VO!g#vO!l%eO'z%nO(r'pO~O!p'tO#`'rO~PChOs!nO!S!oO(VTO(YUO(e!mO(o!sO~O!_XOs(mX!S(mX!b(mX!c(mX!d(mX!|(mX#T(mX#U(mX#V(mX#W(mX#X(mX#[(mX#](mX(U(mX(V(mX(Y(mX(e(mX(o(mX~O!c'lO!d'lO(U!lO~PDWO(P'xO(Q'xO(R'zO~O_!}O(V'|O(W!}O(X'|O~O_#QO(X'|O(Y'|O(Z#QO~Ov(OO~P%[Ox#SO!U#TO(b#TO(c(RO~O![(TO!Y'WX!Y'^X!]'WX!]'^X~P+}O!](VO!Y(hX~OP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!](VO!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO#z$WO#{$XO(aVO(r$YO(y#|O(z#}O~O!Y(hX~PHRO!Y([O~O!Y(uX!](uX!g(uX!k(uX(r(uX~O#`(uX#k#dX!^(uX~PJUO#`(]O!Y(wX!](wX~O!](^O!Y(vX~O!Y(aO~O#`$eO~PJUO!^(bO~P`OR#zO!Q#yO!S#{O!l#xO(aVOP!na[!naj!nar!na!]!na!p!na#R!na#n!na#o!na#p!na#q!na#r!na#s!na#t!na#u!na#v!na#x!na#z!na#{!na(r!na(y!na(z!na~Oa!na'z!na'w!na!Y!na!k!nav!na!_!na%i!na!g!na~PKlO!k(cO~O!g#vO#`(dO(r'pO!](tXa(tX'z(tX~O!k(tX~PNXO!S%hO!_%iO!|]O#i(iO#j(hO(T%gO~O!](jO!k(sX~O!k(lO~O!S%hO!_%iO#j(hO(T%gO~OP(gXR(gX[(gXj(gXr(gX!Q(gX!S(gX!](gX!l(gX!p(gX#R(gX#n(gX#o(gX#p(gX#q(gX#r(gX#s(gX#t(gX#u(gX#v(gX#x(gX#z(gX#{(gX(a(gX(r(gX(y(gX(z(gX~O!g#vO!k(gX~P! uOR(nO!Q(mO!l#xO#S$dO!|!{a!S!{a~O!x!{a%h!{a!_!{a#i!{a#j!{a(T!{a~P!#vO!x(rO~OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_XO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(T!dO(VTO(YUO(aVO(o[O~Oh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O<sO!S${O!_$|O!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(T(vO(VTO(YUO(a$uO(y$}O(z%PO~O#k(xO~O![(zO!k(kP~P%[O(e(|O(o[O~O!S)OO!l#xO(e(|O(o[O~OP<UOQ<UOSfOd>ROe!iOpkOr<UOskOtkOzkO|<UO!O<UO!SWO!WkO!XkO!_!eO!i<XO!lZO!o<UO!p<UO!q<UO!s<YO!u<]O!x!hO$W!kO$n>PO(T)]O(VTO(YUO(aVO(o[O~O!]$_Oa$qa'z$qa'w$qa!k$qa!Y$qa!_$qa%i$qa!g$qa~Ol)dO~P!&zOh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O%]O!S${O!_$|O!i%bO!l$xO#j%cO$W%`O$t%^O$v%_O$y%aO(T(vO(VTO(YUO(a$uO(y$}O(z%PO~Og(pP~P!,TO!Q)iO!g)hO!_$^X$Z$^X$]$^X$_$^X$f$^X~O!g)hO!_({X$Z({X$]({X$_({X$f({X~O!Q)iO~P!.^O!Q)iO!_({X$Z({X$]({X$_({X$f({X~O!_)kO$Z)oO$])jO$_)jO$f)pO~O![)sO~P!)[O$]$hO$_$gO$f)wO~On$zX!Q$zX#S$zX'y$zX(y$zX(z$zX~OgmXg$zXnmX!]mX#`mX~P!0SOx)yO(b)zO(c)|O~On*VO!Q*OO'y*PO(y$}O(z%PO~Og)}O~P!1WOg*WO~Oh%VOr%XOs$tOt$tOz%YO|%ZO!O<sO!S*YO!_*ZO!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(VTO(YUO(a$uO(y$}O(z%PO~Op*`O![*^O(T*XO!k)OP~P!1uO#k*aO~O!l*bO~Oh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O<sO!S${O!_$|O!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(T*dO(VTO(YUO(a$uO(y$}O(z%PO~O![*gO!Y)PP~P!3tOr*sOs!nO!S*iO!b*qO!c*kO!d*kO!l*bO#[*rO%`*mO(U!lO(VTO(YUO(e!mO~O!^*pO~P!5iO#S$dOn(`X!Q(`X'y(`X(y(`X(z(`X!](`X#`(`X~Og(`X$O(`X~P!6kOn*xO#`*wOg(_X!](_X~O!]*yOg(^X~Oj%dOk%dOl%dO(T&ZOg(^P~Os*|O~Og)}O(T&ZO~O!l+SO~O(T(vO~Op+WO!S%hO![#iO!_%iO!|]O#i#lO#j#iO(T%gO!k(sP~O!g#vO#k+XO~O!S%hO![+ZO!](^O!_%iO(T%gO!Y(vP~Os'[O!S+]O![+[O(VTO(YUO(e(|O~O!^(xP~P!9|O!]+^Oa)TX'z)TX~OP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO#z$WO#{$XO(aVO(r$YO(y#|O(z#}O~Oa!ja!]!ja'z!ja'w!ja!Y!ja!k!jav!ja!_!ja%i!ja!g!ja~P!:tOR#zO!Q#yO!S#{O!l#xO(aVOP!ra[!raj!rar!ra!]!ra!p!ra#R!ra#n!ra#o!ra#p!ra#q!ra#r!ra#s!ra#t!ra#u!ra#v!ra#x!ra#z!ra#{!ra(r!ra(y!ra(z!ra~Oa!ra'z!ra'w!ra!Y!ra!k!rav!ra!_!ra%i!ra!g!ra~P!=[OR#zO!Q#yO!S#{O!l#xO(aVOP!ta[!taj!tar!ta!]!ta!p!ta#R!ta#n!ta#o!ta#p!ta#q!ta#r!ta#s!ta#t!ta#u!ta#v!ta#x!ta#z!ta#{!ta(r!ta(y!ta(z!ta~Oa!ta'z!ta'w!ta!Y!ta!k!tav!ta!_!ta%i!ta!g!ta~P!?rOh%VOn+gO!_'`O%i+fO~O!g+iOa(]X!_(]X'z(]X!](]X~Oa%nO!_XO'z%nO~Oh%VO!l%eO~Oh%VO!l%eO(T%gO~O!g#vO#k(xO~Ob+tO%j+uO(T+qO(VTO(YUO!^)XP~O!]+vO`)WX~O[+zO~O`+{O~O!_&PO(T%gO(U!lO`)WP~O%j,OO~P;SOh%VO#`,SO~Oh%VOn,VO!_$|O~O!_,XO~O!Q,ZO!_XO~O%n%vO~O!x,`O~Oe,eO~Ob,fO(T#nO(VTO(YUO!^)VP~Oe%}O~O%j!QO(T&ZO~P=gO[,kO`,jO~OPYOQYOSfOdzOeyOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!iuO!lZO!oYO!pYO!qYO!svO!xxO!|]O$niO%h}O(VTO(YUO(aVO(o[O~O!_!eO!u!gO$W!kO(T!dO~P!FyO`,jOa%nO'z%nO~OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!x!hO$W!kO$niO(T!dO(VTO(YUO(aVO(o[O~Oa,pOl!OO!uwO%l!OO%m!OO%n!OO~P!IcO!l&oO~O&^,vO~O!_,xO~O&o,zO&q,{OP&laQ&laS&laY&laa&lad&lae&lal&lap&lar&las&lat&laz&la|&la!O&la!S&la!W&la!X&la!_&la!i&la!l&la!o&la!p&la!q&la!s&la!u&la!x&la!|&la$W&la$n&la%h&la%j&la%l&la%m&la%n&la%q&la%s&la%v&la%w&la%y&la&W&la&^&la&`&la&b&la&d&la&g&la&m&la&s&la&u&la&w&la&y&la&{&la'w&la(T&la(V&la(Y&la(a&la(o&la!^&la&e&lab&la&j&la~O(T-QO~Oh!eX!]!RX!^!RX!g!RX!g!eX!l!eX#`!RX~O!]!eX!^!eX~P#!iO!g-VO#`-UOh(jX!]#hX!^#hX!g(jX!l(jX~O!](jX!^(jX~P##[Oh%VO!g-XO!l%eO!]!aX!^!aX~Os!nO!S!oO(VTO(YUO(e!mO~OP<UOQ<UOSfOd>ROe!iOpkOr<UOskOtkOzkO|<UO!O<UO!SWO!WkO!XkO!_!eO!i<XO!lZO!o<UO!p<UO!q<UO!s<YO!u<]O!x!hO$W!kO$n>PO(VTO(YUO(aVO(o[O~O(T=QO~P#$qO!]-]O!^(iX~O!^-_O~O!g-VO#`-UO!]#hX!^#hX~O!]-`O!^(xX~O!^-bO~O!c-cO!d-cO(U!lO~P#$`O!^-fO~P'_On-iO!_'`O~O!Y-nO~Os!{a!b!{a!c!{a!d!{a#T!{a#U!{a#V!{a#W!{a#X!{a#[!{a#]!{a(U!{a(V!{a(Y!{a(e!{a(o!{a~P!#vO!p-sO#`-qO~PChO!c-uO!d-uO(U!lO~PDWOa%nO#`-qO'z%nO~Oa%nO!g#vO#`-qO'z%nO~Oa%nO!g#vO!p-sO#`-qO'z%nO(r'pO~O(P'xO(Q'xO(R-zO~Ov-{O~O!Y'Wa!]'Wa~P!:tO![.PO!Y'WX!]'WX~P%[O!](VO!Y(ha~O!Y(ha~PHRO!](^O!Y(va~O!S%hO![.TO!_%iO(T%gO!Y'^X!]'^X~O#`.VO!](ta!k(taa(ta'z(ta~O!g#vO~P#,wO!](jO!k(sa~O!S%hO!_%iO#j.ZO(T%gO~Op.`O!S%hO![.]O!_%iO!|]O#i._O#j.]O(T%gO!]'aX!k'aX~OR.dO!l#xO~Oh%VOn.gO!_'`O%i.fO~Oa#ci!]#ci'z#ci'w#ci!Y#ci!k#civ#ci!_#ci%i#ci!g#ci~P!:tOn>]O!Q*OO'y*PO(y$}O(z%PO~O#k#_aa#_a#`#_a'z#_a!]#_a!k#_a!_#_a!Y#_a~P#/sO#k(`XP(`XR(`X[(`Xa(`Xj(`Xr(`X!S(`X!l(`X!p(`X#R(`X#n(`X#o(`X#p(`X#q(`X#r(`X#s(`X#t(`X#u(`X#v(`X#x(`X#z(`X#{(`X'z(`X(a(`X(r(`X!k(`X!Y(`X'w(`Xv(`X!_(`X%i(`X!g(`X~P!6kO!].tO!k(kX~P!:tO!k.wO~O!Y.yO~OP$[OR#zO!Q#yO!S#{O!l#xO!p$[O(aVO[#mia#mij#mir#mi!]#mi#R#mi#o#mi#p#mi#q#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi'z#mi(r#mi(y#mi(z#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#n#mi~P#3cO#n$OO~P#3cOP$[OR#zOr$aO!Q#yO!S#{O!l#xO!p$[O#n$OO#o$PO#p$PO#q$PO(aVO[#mia#mij#mi!]#mi#R#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi'z#mi(r#mi(y#mi(z#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#r#mi~P#6QO#r$QO~P#6QOP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO(aVOa#mi!]#mi#x#mi#z#mi#{#mi'z#mi(r#mi(y#mi(z#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#v#mi~P#8oOP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO(aVO(z#}Oa#mi!]#mi#z#mi#{#mi'z#mi(r#mi(y#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#x$UO~P#;VO#x#mi~P#;VO#v$SO~P#8oOP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO(aVO(y#|O(z#}Oa#mi!]#mi#{#mi'z#mi(r#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#z#mi~P#={O#z$WO~P#={OP]XR]X[]Xj]Xr]X!Q]X!S]X!l]X!p]X#R]X#S]X#`]X#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X(a]X(r]X(y]X(z]X!]]X!^]X~O$O]X~P#@jOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO#v<cO#x<eO#z<gO#{<hO(aVO(r$YO(y#|O(z#}O~O$O.{O~P#BwO#S$dO#`<nO$Q<nO$O(gX!^(gX~P! uOa'da!]'da'z'da'w'da!k'da!Y'dav'da!_'da%i'da!g'da~P!:tO[#mia#mij#mir#mi!]#mi#R#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi'z#mi(r#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~OP$[OR#zO!Q#yO!S#{O!l#xO!p$[O#n$OO#o$PO#p$PO#q$PO(aVO(y#mi(z#mi~P#EyOn>]O!Q*OO'y*PO(y$}O(z%POP#miR#mi!S#mi!l#mi!p#mi#n#mi#o#mi#p#mi#q#mi(a#mi~P#EyO!]/POg(pX~P!1WOg/RO~Oa$Pi!]$Pi'z$Pi'w$Pi!Y$Pi!k$Piv$Pi!_$Pi%i$Pi!g$Pi~P!:tO$]/SO$_/SO~O$]/TO$_/TO~O!g)hO#`/UO!_$cX$Z$cX$]$cX$_$cX$f$cX~O![/VO~O!_)kO$Z/XO$])jO$_)jO$f/YO~O!]<iO!^(fX~P#BwO!^/ZO~O!g)hO$f({X~O$f/]O~Ov/^O~P!&zOx)yO(b)zO(c/aO~O!S/dO~O(y$}On%aa!Q%aa'y%aa(z%aa!]%aa#`%aa~Og%aa$O%aa~P#L{O(z%POn%ca!Q%ca'y%ca(y%ca!]%ca#`%ca~Og%ca$O%ca~P#MnO!]fX!gfX!kfX!k$zX(rfX~P!0SOp%WO![/mO!](^O(T/lO!Y(vP!Y)PP~P!1uOr*sO!b*qO!c*kO!d*kO!l*bO#[*rO%`*mO(U!lO(VTO(YUO~Os<}O!S/nO![+[O!^*pO(e<|O!^(xP~P$ [O!k/oO~P#/sO!]/pO!g#vO(r'pO!k)OX~O!k/uO~OnoX!QoX'yoX(yoX(zoX~O!g#vO!koX~P$#OOp/wO!S%hO![*^O!_%iO(T%gO!k)OP~O#k/xO~O!Y$zX!]$zX!g%RX~P!0SO!]/yO!Y)PX~P#/sO!g/{O~O!Y/}O~OpkO(T0OO~P.iOh%VOr0TO!g#vO!l%eO(r'pO~O!g+iO~Oa%nO!]0XO'z%nO~O!^0ZO~P!5iO!c0[O!d0[O(U!lO~P#$`Os!nO!S0]O(VTO(YUO(e!mO~O#[0_O~Og%aa!]%aa#`%aa$O%aa~P!1WOg%ca!]%ca#`%ca$O%ca~P!1WOj%dOk%dOl%dO(T&ZOg'mX!]'mX~O!]*yOg(^a~Og0hO~On0jO#`0iOg(_a!](_a~OR0kO!Q0kO!S0lO#S$dOn}a'y}a(y}a(z}a!]}a#`}a~Og}a$O}a~P$(cO!Q*OO'y*POn$sa(y$sa(z$sa!]$sa#`$sa~Og$sa$O$sa~P$)_O!Q*OO'y*POn$ua(y$ua(z$ua!]$ua#`$ua~Og$ua$O$ua~P$*QO#k0oO~Og%Ta!]%Ta#`%Ta$O%Ta~P!1WO!g#vO~O#k0rO~O!]+^Oa)Ta'z)Ta~OR#zO!Q#yO!S#{O!l#xO(aVOP!ri[!rij!rir!ri!]!ri!p!ri#R!ri#n!ri#o!ri#p!ri#q!ri#r!ri#s!ri#t!ri#u!ri#v!ri#x!ri#z!ri#{!ri(r!ri(y!ri(z!ri~Oa!ri'z!ri'w!ri!Y!ri!k!riv!ri!_!ri%i!ri!g!ri~P$+oOh%VOr%XOs$tOt$tOz%YO|%ZO!O<sO!S${O!_$|O!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(VTO(YUO(a$uO(y$}O(z%PO~Op0{O%]0|O(T0zO~P$.VO!g+iOa(]a!_(]a'z(]a!](]a~O#k1SO~O[]X!]fX!^fX~O!]1TO!^)XX~O!^1VO~O[1WO~Ob1YO(T+qO(VTO(YUO~O!_&PO(T%gO`'uX!]'uX~O!]+vO`)Wa~O!k1]O~P!:tO[1`O~O`1aO~O#`1fO~On1iO!_$|O~O(e(|O!^)UP~Oh%VOn1rO!_1oO%i1qO~O[1|O!]1zO!^)VX~O!^1}O~O`2POa%nO'z%nO~O(T#nO(VTO(YUO~O#S$dO#`$eO$Q$eOP(gXR(gX[(gXr(gX!Q(gX!S(gX!](gX!l(gX!p(gX#R(gX#n(gX#o(gX#p(gX#q(gX#r(gX#s(gX#t(gX#u(gX#v(gX#x(gX#z(gX#{(gX(a(gX(r(gX(y(gX(z(gX~Oj2SO&[2TOa(gX~P$3pOj2SO#`$eO&[2TO~Oa2VO~P%[Oa2XO~O&e2[OP&ciQ&ciS&ciY&cia&cid&cie&cil&cip&cir&cis&cit&ciz&ci|&ci!O&ci!S&ci!W&ci!X&ci!_&ci!i&ci!l&ci!o&ci!p&ci!q&ci!s&ci!u&ci!x&ci!|&ci$W&ci$n&ci%h&ci%j&ci%l&ci%m&ci%n&ci%q&ci%s&ci%v&ci%w&ci%y&ci&W&ci&^&ci&`&ci&b&ci&d&ci&g&ci&m&ci&s&ci&u&ci&w&ci&y&ci&{&ci'w&ci(T&ci(V&ci(Y&ci(a&ci(o&ci!^&cib&ci&j&ci~Ob2bO!^2`O&j2aO~P`O!_XO!l2dO~O&q,{OP&liQ&liS&liY&lia&lid&lie&lil&lip&lir&lis&lit&liz&li|&li!O&li!S&li!W&li!X&li!_&li!i&li!l&li!o&li!p&li!q&li!s&li!u&li!x&li!|&li$W&li$n&li%h&li%j&li%l&li%m&li%n&li%q&li%s&li%v&li%w&li%y&li&W&li&^&li&`&li&b&li&d&li&g&li&m&li&s&li&u&li&w&li&y&li&{&li'w&li(T&li(V&li(Y&li(a&li(o&li!^&li&e&lib&li&j&li~O!Y2jO~O!]!aa!^!aa~P#BwOs!nO!S!oO![2pO(e!mO!]'XX!^'XX~P@nO!]-]O!^(ia~O!]'_X!^'_X~P!9|O!]-`O!^(xa~O!^2wO~P'_Oa%nO#`3QO'z%nO~Oa%nO!g#vO#`3QO'z%nO~Oa%nO!g#vO!p3UO#`3QO'z%nO(r'pO~Oa%nO'z%nO~P!:tO!]$_Ov$qa~O!Y'Wi!]'Wi~P!:tO!](VO!Y(hi~O!](^O!Y(vi~O!Y(wi!](wi~P!:tO!](ti!k(tia(ti'z(ti~P!:tO#`3WO!](ti!k(tia(ti'z(ti~O!](jO!k(si~O!S%hO!_%iO!|]O#i3]O#j3[O(T%gO~O!S%hO!_%iO#j3[O(T%gO~On3dO!_'`O%i3cO~Oh%VOn3dO!_'`O%i3cO~O#k%aaP%aaR%aa[%aaa%aaj%aar%aa!S%aa!l%aa!p%aa#R%aa#n%aa#o%aa#p%aa#q%aa#r%aa#s%aa#t%aa#u%aa#v%aa#x%aa#z%aa#{%aa'z%aa(a%aa(r%aa!k%aa!Y%aa'w%aav%aa!_%aa%i%aa!g%aa~P#L{O#k%caP%caR%ca[%caa%caj%car%ca!S%ca!l%ca!p%ca#R%ca#n%ca#o%ca#p%ca#q%ca#r%ca#s%ca#t%ca#u%ca#v%ca#x%ca#z%ca#{%ca'z%ca(a%ca(r%ca!k%ca!Y%ca'w%cav%ca!_%ca%i%ca!g%ca~P#MnO#k%aaP%aaR%aa[%aaa%aaj%aar%aa!S%aa!]%aa!l%aa!p%aa#R%aa#n%aa#o%aa#p%aa#q%aa#r%aa#s%aa#t%aa#u%aa#v%aa#x%aa#z%aa#{%aa'z%aa(a%aa(r%aa!k%aa!Y%aa'w%aa#`%aav%aa!_%aa%i%aa!g%aa~P#/sO#k%caP%caR%ca[%caa%caj%car%ca!S%ca!]%ca!l%ca!p%ca#R%ca#n%ca#o%ca#p%ca#q%ca#r%ca#s%ca#t%ca#u%ca#v%ca#x%ca#z%ca#{%ca'z%ca(a%ca(r%ca!k%ca!Y%ca'w%ca#`%cav%ca!_%ca%i%ca!g%ca~P#/sO#k}aP}a[}aa}aj}ar}a!l}a!p}a#R}a#n}a#o}a#p}a#q}a#r}a#s}a#t}a#u}a#v}a#x}a#z}a#{}a'z}a(a}a(r}a!k}a!Y}a'w}av}a!_}a%i}a!g}a~P$(cO#k$saP$saR$sa[$saa$saj$sar$sa!S$sa!l$sa!p$sa#R$sa#n$sa#o$sa#p$sa#q$sa#r$sa#s$sa#t$sa#u$sa#v$sa#x$sa#z$sa#{$sa'z$sa(a$sa(r$sa!k$sa!Y$sa'w$sav$sa!_$sa%i$sa!g$sa~P$)_O#k$uaP$uaR$ua[$uaa$uaj$uar$ua!S$ua!l$ua!p$ua#R$ua#n$ua#o$ua#p$ua#q$ua#r$ua#s$ua#t$ua#u$ua#v$ua#x$ua#z$ua#{$ua'z$ua(a$ua(r$ua!k$ua!Y$ua'w$uav$ua!_$ua%i$ua!g$ua~P$*QO#k%TaP%TaR%Ta[%Taa%Taj%Tar%Ta!S%Ta!]%Ta!l%Ta!p%Ta#R%Ta#n%Ta#o%Ta#p%Ta#q%Ta#r%Ta#s%Ta#t%Ta#u%Ta#v%Ta#x%Ta#z%Ta#{%Ta'z%Ta(a%Ta(r%Ta!k%Ta!Y%Ta'w%Ta#`%Tav%Ta!_%Ta%i%Ta!g%Ta~P#/sOa#cq!]#cq'z#cq'w#cq!Y#cq!k#cqv#cq!_#cq%i#cq!g#cq~P!:tO![3lO!]'YX!k'YX~P%[O!].tO!k(ka~O!].tO!k(ka~P!:tO!Y3oO~O$O!na!^!na~PKlO$O!ja!]!ja!^!ja~P#BwO$O!ra!^!ra~P!=[O$O!ta!^!ta~P!?rOg']X!]']X~P!,TO!]/POg(pa~OSfO!_4TO$d4UO~O!^4YO~Ov4ZO~P#/sOa$mq!]$mq'z$mq'w$mq!Y$mq!k$mqv$mq!_$mq%i$mq!g$mq~P!:tO!Y4]O~P!&zO!S4^O~O!Q*OO'y*PO(z%POn'ia(y'ia!]'ia#`'ia~Og'ia$O'ia~P%-fO!Q*OO'y*POn'ka(y'ka(z'ka!]'ka#`'ka~Og'ka$O'ka~P%.XO(r$YO~P#/sO!YfX!Y$zX!]fX!]$zX!g%RX#`fX~P!0SOp%WO(T=WO~P!1uOp4bO!S%hO![4aO!_%iO(T%gO!]'eX!k'eX~O!]/pO!k)Oa~O!]/pO!g#vO!k)Oa~O!]/pO!g#vO(r'pO!k)Oa~Og$|i!]$|i#`$|i$O$|i~P!1WO![4jO!Y'gX!]'gX~P!3tO!]/yO!Y)Pa~O!]/yO!Y)Pa~P#/sOP]XR]X[]Xj]Xr]X!Q]X!S]X!Y]X!]]X!l]X!p]X#R]X#S]X#`]X#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X(a]X(r]X(y]X(z]X~Oj%YX!g%YX~P%2OOj4oO!g#vO~Oh%VO!g#vO!l%eO~Oh%VOr4tO!l%eO(r'pO~Or4yO!g#vO(r'pO~Os!nO!S4zO(VTO(YUO(e!mO~O(y$}On%ai!Q%ai'y%ai(z%ai!]%ai#`%ai~Og%ai$O%ai~P%5oO(z%POn%ci!Q%ci'y%ci(y%ci!]%ci#`%ci~Og%ci$O%ci~P%6bOg(_i!](_i~P!1WO#`5QOg(_i!](_i~P!1WO!k5VO~Oa$oq!]$oq'z$oq'w$oq!Y$oq!k$oqv$oq!_$oq%i$oq!g$oq~P!:tO!Y5ZO~O!]5[O!_)QX~P#/sOa$zX!_$zX%^]X'z$zX!]$zX~P!0SO%^5_OaoX!_oX'zoX!]oX~P$#OOp5`O(T#nO~O%^5_O~Ob5fO%j5gO(T+qO(VTO(YUO!]'tX!^'tX~O!]1TO!^)Xa~O[5kO~O`5lO~O[5pO~Oa%nO'z%nO~P#/sO!]5uO#`5wO!^)UX~O!^5xO~Or6OOs!nO!S*iO!b!yO!c!vO!d!vO!|<VO#T!pO#U!pO#V!pO#W!pO#X!pO#[5}O#]!zO(U!lO(VTO(YUO(e!mO(o!sO~O!^5|O~P%;eOn6TO!_1oO%i6SO~Oh%VOn6TO!_1oO%i6SO~Ob6[O(T#nO(VTO(YUO!]'sX!^'sX~O!]1zO!^)Va~O(VTO(YUO(e6^O~O`6bO~Oj6eO&[6fO~PNXO!k6gO~P%[Oa6iO~Oa6iO~P%[Ob2bO!^6nO&j2aO~P`O!g6pO~O!g6rOh(ji!](ji!^(ji!g(ji!l(jir(ji(r(ji~O!]#hi!^#hi~P#BwO#`6sO!]#hi!^#hi~O!]!ai!^!ai~P#BwOa%nO#`6|O'z%nO~Oa%nO!g#vO#`6|O'z%nO~O!](tq!k(tqa(tq'z(tq~P!:tO!](jO!k(sq~O!S%hO!_%iO#j7TO(T%gO~O!_'`O%i7WO~On7[O!_'`O%i7WO~O#k'iaP'iaR'ia['iaa'iaj'iar'ia!S'ia!l'ia!p'ia#R'ia#n'ia#o'ia#p'ia#q'ia#r'ia#s'ia#t'ia#u'ia#v'ia#x'ia#z'ia#{'ia'z'ia(a'ia(r'ia!k'ia!Y'ia'w'iav'ia!_'ia%i'ia!g'ia~P%-fO#k'kaP'kaR'ka['kaa'kaj'kar'ka!S'ka!l'ka!p'ka#R'ka#n'ka#o'ka#p'ka#q'ka#r'ka#s'ka#t'ka#u'ka#v'ka#x'ka#z'ka#{'ka'z'ka(a'ka(r'ka!k'ka!Y'ka'w'kav'ka!_'ka%i'ka!g'ka~P%.XO#k$|iP$|iR$|i[$|ia$|ij$|ir$|i!S$|i!]$|i!l$|i!p$|i#R$|i#n$|i#o$|i#p$|i#q$|i#r$|i#s$|i#t$|i#u$|i#v$|i#x$|i#z$|i#{$|i'z$|i(a$|i(r$|i!k$|i!Y$|i'w$|i#`$|iv$|i!_$|i%i$|i!g$|i~P#/sO#k%aiP%aiR%ai[%aia%aij%air%ai!S%ai!l%ai!p%ai#R%ai#n%ai#o%ai#p%ai#q%ai#r%ai#s%ai#t%ai#u%ai#v%ai#x%ai#z%ai#{%ai'z%ai(a%ai(r%ai!k%ai!Y%ai'w%aiv%ai!_%ai%i%ai!g%ai~P%5oO#k%ciP%ciR%ci[%cia%cij%cir%ci!S%ci!l%ci!p%ci#R%ci#n%ci#o%ci#p%ci#q%ci#r%ci#s%ci#t%ci#u%ci#v%ci#x%ci#z%ci#{%ci'z%ci(a%ci(r%ci!k%ci!Y%ci'w%civ%ci!_%ci%i%ci!g%ci~P%6bO!]'Ya!k'Ya~P!:tO!].tO!k(ki~O$O#ci!]#ci!^#ci~P#BwOP$[OR#zO!Q#yO!S#{O!l#xO!p$[O(aVO[#mij#mir#mi#R#mi#o#mi#p#mi#q#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi$O#mi(r#mi(y#mi(z#mi!]#mi!^#mi~O#n#mi~P%NdO#n<_O~P%NdOP$[OR#zOr<kO!Q#yO!S#{O!l#xO!p$[O#n<_O#o<`O#p<`O#q<`O(aVO[#mij#mi#R#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi$O#mi(r#mi(y#mi(z#mi!]#mi!^#mi~O#r#mi~P&!lO#r<aO~P&!lOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO(aVO#x#mi#z#mi#{#mi$O#mi(r#mi(y#mi(z#mi!]#mi!^#mi~O#v#mi~P&$tOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO#v<cO(aVO(z#}O#z#mi#{#mi$O#mi(r#mi(y#mi!]#mi!^#mi~O#x<eO~P&&uO#x#mi~P&&uO#v<cO~P&$tOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO#v<cO#x<eO(aVO(y#|O(z#}O#{#mi$O#mi(r#mi!]#mi!^#mi~O#z#mi~P&)UO#z<gO~P&)UOa#|y!]#|y'z#|y'w#|y!Y#|y!k#|yv#|y!_#|y%i#|y!g#|y~P!:tO[#mij#mir#mi#R#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi$O#mi(r#mi!]#mi!^#mi~OP$[OR#zO!Q#yO!S#{O!l#xO!p$[O#n<_O#o<`O#p<`O#q<`O(aVO(y#mi(z#mi~P&,QOn>^O!Q*OO'y*PO(y$}O(z%POP#miR#mi!S#mi!l#mi!p#mi#n#mi#o#mi#p#mi#q#mi(a#mi~P&,QO#S$dOP(`XR(`X[(`Xj(`Xn(`Xr(`X!Q(`X!S(`X!l(`X!p(`X#R(`X#n(`X#o(`X#p(`X#q(`X#r(`X#s(`X#t(`X#u(`X#v(`X#x(`X#z(`X#{(`X$O(`X'y(`X(a(`X(r(`X(y(`X(z(`X!](`X!^(`X~O$O$Pi!]$Pi!^$Pi~P#BwO$O!ri!^!ri~P$+oOg']a!]']a~P!1WO!^7nO~O!]'da!^'da~P#BwO!Y7oO~P#/sO!g#vO(r'pO!]'ea!k'ea~O!]/pO!k)Oi~O!]/pO!g#vO!k)Oi~Og$|q!]$|q#`$|q$O$|q~P!1WO!Y'ga!]'ga~P#/sO!g7vO~O!]/yO!Y)Pi~P#/sO!]/yO!Y)Pi~O!Y7yO~Oh%VOr8OO!l%eO(r'pO~Oj8QO!g#vO~Or8TO!g#vO(r'pO~O!Q*OO'y*PO(z%POn'ja(y'ja!]'ja#`'ja~Og'ja$O'ja~P&5RO!Q*OO'y*POn'la(y'la(z'la!]'la#`'la~Og'la$O'la~P&5tOg(_q!](_q~P!1WO#`8VOg(_q!](_q~P!1WO!Y8WO~Og%Oq!]%Oq#`%Oq$O%Oq~P!1WOa$oy!]$oy'z$oy'w$oy!Y$oy!k$oyv$oy!_$oy%i$oy!g$oy~P!:tO!g6rO~O!]5[O!_)Qa~O!_'`OP$TaR$Ta[$Taj$Tar$Ta!Q$Ta!S$Ta!]$Ta!l$Ta!p$Ta#R$Ta#n$Ta#o$Ta#p$Ta#q$Ta#r$Ta#s$Ta#t$Ta#u$Ta#v$Ta#x$Ta#z$Ta#{$Ta(a$Ta(r$Ta(y$Ta(z$Ta~O%i7WO~P&8fO%^8[Oa%[i!_%[i'z%[i!]%[i~Oa#cy!]#cy'z#cy'w#cy!Y#cy!k#cyv#cy!_#cy%i#cy!g#cy~P!:tO[8^O~Ob8`O(T+qO(VTO(YUO~O!]1TO!^)Xi~O`8dO~O(e(|O!]'pX!^'pX~O!]5uO!^)Ua~O!^8nO~P%;eO(o!sO~P$&YO#[8oO~O!_1oO~O!_1oO%i8qO~On8tO!_1oO%i8qO~O[8yO!]'sa!^'sa~O!]1zO!^)Vi~O!k8}O~O!k9OO~O!k9RO~O!k9RO~P%[Oa9TO~O!g9UO~O!k9VO~O!](wi!^(wi~P#BwOa%nO#`9_O'z%nO~O!](ty!k(tya(ty'z(ty~P!:tO!](jO!k(sy~O%i9bO~P&8fO!_'`O%i9bO~O#k$|qP$|qR$|q[$|qa$|qj$|qr$|q!S$|q!]$|q!l$|q!p$|q#R$|q#n$|q#o$|q#p$|q#q$|q#r$|q#s$|q#t$|q#u$|q#v$|q#x$|q#z$|q#{$|q'z$|q(a$|q(r$|q!k$|q!Y$|q'w$|q#`$|qv$|q!_$|q%i$|q!g$|q~P#/sO#k'jaP'jaR'ja['jaa'jaj'jar'ja!S'ja!l'ja!p'ja#R'ja#n'ja#o'ja#p'ja#q'ja#r'ja#s'ja#t'ja#u'ja#v'ja#x'ja#z'ja#{'ja'z'ja(a'ja(r'ja!k'ja!Y'ja'w'jav'ja!_'ja%i'ja!g'ja~P&5RO#k'laP'laR'la['laa'laj'lar'la!S'la!l'la!p'la#R'la#n'la#o'la#p'la#q'la#r'la#s'la#t'la#u'la#v'la#x'la#z'la#{'la'z'la(a'la(r'la!k'la!Y'la'w'lav'la!_'la%i'la!g'la~P&5tO#k%OqP%OqR%Oq[%Oqa%Oqj%Oqr%Oq!S%Oq!]%Oq!l%Oq!p%Oq#R%Oq#n%Oq#o%Oq#p%Oq#q%Oq#r%Oq#s%Oq#t%Oq#u%Oq#v%Oq#x%Oq#z%Oq#{%Oq'z%Oq(a%Oq(r%Oq!k%Oq!Y%Oq'w%Oq#`%Oqv%Oq!_%Oq%i%Oq!g%Oq~P#/sO!]'Yi!k'Yi~P!:tO$O#cq!]#cq!^#cq~P#BwO(y$}OP%aaR%aa[%aaj%aar%aa!S%aa!l%aa!p%aa#R%aa#n%aa#o%aa#p%aa#q%aa#r%aa#s%aa#t%aa#u%aa#v%aa#x%aa#z%aa#{%aa$O%aa(a%aa(r%aa!]%aa!^%aa~On%aa!Q%aa'y%aa(z%aa~P&IyO(z%POP%caR%ca[%caj%car%ca!S%ca!l%ca!p%ca#R%ca#n%ca#o%ca#p%ca#q%ca#r%ca#s%ca#t%ca#u%ca#v%ca#x%ca#z%ca#{%ca$O%ca(a%ca(r%ca!]%ca!^%ca~On%ca!Q%ca'y%ca(y%ca~P&LQOn>^O!Q*OO'y*PO(z%PO~P&IyOn>^O!Q*OO'y*PO(y$}O~P&LQOR0kO!Q0kO!S0lO#S$dOP}a[}aj}an}ar}a!l}a!p}a#R}a#n}a#o}a#p}a#q}a#r}a#s}a#t}a#u}a#v}a#x}a#z}a#{}a$O}a'y}a(a}a(r}a(y}a(z}a!]}a!^}a~O!Q*OO'y*POP$saR$sa[$saj$san$sar$sa!S$sa!l$sa!p$sa#R$sa#n$sa#o$sa#p$sa#q$sa#r$sa#s$sa#t$sa#u$sa#v$sa#x$sa#z$sa#{$sa$O$sa(a$sa(r$sa(y$sa(z$sa!]$sa!^$sa~O!Q*OO'y*POP$uaR$ua[$uaj$uan$uar$ua!S$ua!l$ua!p$ua#R$ua#n$ua#o$ua#p$ua#q$ua#r$ua#s$ua#t$ua#u$ua#v$ua#x$ua#z$ua#{$ua$O$ua(a$ua(r$ua(y$ua(z$ua!]$ua!^$ua~On>^O!Q*OO'y*PO(y$}O(z%PO~OP%TaR%Ta[%Taj%Tar%Ta!S%Ta!l%Ta!p%Ta#R%Ta#n%Ta#o%Ta#p%Ta#q%Ta#r%Ta#s%Ta#t%Ta#u%Ta#v%Ta#x%Ta#z%Ta#{%Ta$O%Ta(a%Ta(r%Ta!]%Ta!^%Ta~P''VO$O$mq!]$mq!^$mq~P#BwO$O$oq!]$oq!^$oq~P#BwO!^9oO~O$O9pO~P!1WO!g#vO!]'ei!k'ei~O!g#vO(r'pO!]'ei!k'ei~O!]/pO!k)Oq~O!Y'gi!]'gi~P#/sO!]/yO!Y)Pq~Or9wO!g#vO(r'pO~O[9yO!Y9xO~P#/sO!Y9xO~Oj:PO!g#vO~Og(_y!](_y~P!1WO!]'na!_'na~P#/sOa%[q!_%[q'z%[q!]%[q~P#/sO[:UO~O!]1TO!^)Xq~O`:YO~O#`:ZO!]'pa!^'pa~O!]5uO!^)Ui~P#BwO!S:]O~O!_1oO%i:`O~O(VTO(YUO(e:eO~O!]1zO!^)Vq~O!k:hO~O!k:iO~O!k:jO~O!k:jO~P%[O#`:mO!]#hy!^#hy~O!]#hy!^#hy~P#BwO%i:rO~P&8fO!_'`O%i:rO~O$O#|y!]#|y!^#|y~P#BwOP$|iR$|i[$|ij$|ir$|i!S$|i!l$|i!p$|i#R$|i#n$|i#o$|i#p$|i#q$|i#r$|i#s$|i#t$|i#u$|i#v$|i#x$|i#z$|i#{$|i$O$|i(a$|i(r$|i!]$|i!^$|i~P''VO!Q*OO'y*PO(z%POP'iaR'ia['iaj'ian'iar'ia!S'ia!l'ia!p'ia#R'ia#n'ia#o'ia#p'ia#q'ia#r'ia#s'ia#t'ia#u'ia#v'ia#x'ia#z'ia#{'ia$O'ia(a'ia(r'ia(y'ia!]'ia!^'ia~O!Q*OO'y*POP'kaR'ka['kaj'kan'kar'ka!S'ka!l'ka!p'ka#R'ka#n'ka#o'ka#p'ka#q'ka#r'ka#s'ka#t'ka#u'ka#v'ka#x'ka#z'ka#{'ka$O'ka(a'ka(r'ka(y'ka(z'ka!]'ka!^'ka~O(y$}OP%aiR%ai[%aij%ain%air%ai!Q%ai!S%ai!l%ai!p%ai#R%ai#n%ai#o%ai#p%ai#q%ai#r%ai#s%ai#t%ai#u%ai#v%ai#x%ai#z%ai#{%ai$O%ai'y%ai(a%ai(r%ai(z%ai!]%ai!^%ai~O(z%POP%ciR%ci[%cij%cin%cir%ci!Q%ci!S%ci!l%ci!p%ci#R%ci#n%ci#o%ci#p%ci#q%ci#r%ci#s%ci#t%ci#u%ci#v%ci#x%ci#z%ci#{%ci$O%ci'y%ci(a%ci(r%ci(y%ci!]%ci!^%ci~O$O$oy!]$oy!^$oy~P#BwO$O#cy!]#cy!^#cy~P#BwO!g#vO!]'eq!k'eq~O!]/pO!k)Oy~O!Y'gq!]'gq~P#/sOr:|O!g#vO(r'pO~O[;QO!Y;PO~P#/sO!Y;PO~Og(_!R!](_!R~P!1WOa%[y!_%[y'z%[y!]%[y~P#/sO!]1TO!^)Xy~O!]5uO!^)Uq~O(T;XO~O!_1oO%i;[O~O!k;_O~O%i;dO~P&8fOP$|qR$|q[$|qj$|qr$|q!S$|q!l$|q!p$|q#R$|q#n$|q#o$|q#p$|q#q$|q#r$|q#s$|q#t$|q#u$|q#v$|q#x$|q#z$|q#{$|q$O$|q(a$|q(r$|q!]$|q!^$|q~P''VO!Q*OO'y*PO(z%POP'jaR'ja['jaj'jan'jar'ja!S'ja!l'ja!p'ja#R'ja#n'ja#o'ja#p'ja#q'ja#r'ja#s'ja#t'ja#u'ja#v'ja#x'ja#z'ja#{'ja$O'ja(a'ja(r'ja(y'ja!]'ja!^'ja~O!Q*OO'y*POP'laR'la['laj'lan'lar'la!S'la!l'la!p'la#R'la#n'la#o'la#p'la#q'la#r'la#s'la#t'la#u'la#v'la#x'la#z'la#{'la$O'la(a'la(r'la(y'la(z'la!]'la!^'la~OP%OqR%Oq[%Oqj%Oqr%Oq!S%Oq!l%Oq!p%Oq#R%Oq#n%Oq#o%Oq#p%Oq#q%Oq#r%Oq#s%Oq#t%Oq#u%Oq#v%Oq#x%Oq#z%Oq#{%Oq$O%Oq(a%Oq(r%Oq!]%Oq!^%Oq~P''VOg%e!Z!]%e!Z#`%e!Z$O%e!Z~P!1WO!Y;hO~P#/sOr;iO!g#vO(r'pO~O[;kO!Y;hO~P#/sO!]'pq!^'pq~P#BwO!]#h!Z!^#h!Z~P#BwO#k%e!ZP%e!ZR%e!Z[%e!Za%e!Zj%e!Zr%e!Z!S%e!Z!]%e!Z!l%e!Z!p%e!Z#R%e!Z#n%e!Z#o%e!Z#p%e!Z#q%e!Z#r%e!Z#s%e!Z#t%e!Z#u%e!Z#v%e!Z#x%e!Z#z%e!Z#{%e!Z'z%e!Z(a%e!Z(r%e!Z!k%e!Z!Y%e!Z'w%e!Z#`%e!Zv%e!Z!_%e!Z%i%e!Z!g%e!Z~P#/sOr;tO!g#vO(r'pO~O!Y;uO~P#/sOr;|O!g#vO(r'pO~O!Y;}O~P#/sOP%e!ZR%e!Z[%e!Zj%e!Zr%e!Z!S%e!Z!l%e!Z!p%e!Z#R%e!Z#n%e!Z#o%e!Z#p%e!Z#q%e!Z#r%e!Z#s%e!Z#t%e!Z#u%e!Z#v%e!Z#x%e!Z#z%e!Z#{%e!Z$O%e!Z(a%e!Z(r%e!Z!]%e!Z!^%e!Z~P''VOr<QO!g#vO(r'pO~Ov(fX~P1qO!Q%rO~P!)[O(U!lO~P!)[O!YfX!]fX#`fX~P%2OOP]XR]X[]Xj]Xr]X!Q]X!S]X!]]X!]fX!l]X!p]X#R]X#S]X#`]X#`fX#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X(a]X(r]X(y]X(z]X~O!gfX!k]X!kfX(rfX~P'LTOP<UOQ<UOSfOd>ROe!iOpkOr<UOskOtkOzkO|<UO!O<UO!SWO!WkO!XkO!_XO!i<XO!lZO!o<UO!p<UO!q<UO!s<YO!u<]O!x!hO$W!kO$n>PO(T)]O(VTO(YUO(aVO(o[O~O!]<iO!^$qa~Oh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O<tO!S${O!_$|O!i>WO!l$xO#j<zO$W%`O$t<vO$v<xO$y%aO(T(vO(VTO(YUO(a$uO(y$}O(z%PO~Ol)dO~P(!yOr!eX(r!eX~P#!iOr(jX(r(jX~P##[O!^]X!^fX~P'LTO!YfX!Y$zX!]fX!]$zX#`fX~P!0SO#k<^O~O!g#vO#k<^O~O#`<nO~Oj<bO~O#`=OO!](wX!^(wX~O#`<nO!](uX!^(uX~O#k=PO~Og=RO~P!1WO#k=XO~O#k=YO~Og=RO(T&ZO~O!g#vO#k=ZO~O!g#vO#k=PO~O$O=[O~P#BwO#k=]O~O#k=^O~O#k=cO~O#k=dO~O#k=eO~O#k=fO~O$O=gO~P!1WO$O=hO~P!1WOl=sO~P7eOk#S#T#U#W#X#[#i#j#u$n$t$v$y%]%^%h%i%j%q%s%v%w%y%{~(OT#o!X'|(U#ps#n#qr!Q'}$]'}(T$_(e~",
        goto: "$9Y)]PPPPPP)^PP)aP)rP+W/]PPPP6mPP7TPP=QPPP@tPA^PA^PPPA^PCfPA^PA^PA^PCjPCoPD^PIWPPPI[PPPPI[L_PPPLeMVPI[PI[PP! eI[PPPI[PI[P!#lI[P!'S!(X!(bP!)U!)Y!)U!,gPPPPPPP!-W!(XPP!-h!/YP!2iI[I[!2n!5z!:h!:h!>gPPP!>oI[PPPPPPPPP!BOP!C]PPI[!DnPI[PI[I[I[I[I[PI[!FQP!I[P!LbP!Lf!Lp!Lt!LtP!IXP!Lx!LxP#!OP#!SI[PI[#!Y#%_CjA^PA^PA^A^P#&lA^A^#)OA^#+vA^#.SA^A^#.r#1W#1W#1]#1f#1W#1qPP#1WPA^#2ZA^#6YA^A^6mPPP#:_PPP#:x#:xP#:xP#;`#:xPP#;fP#;]P#;]#;y#;]#<e#<k#<n)aP#<q)aP#<z#<z#<zP)aP)aP)aP)aPP)aP#=Q#=TP#=T)aP#=XP#=[P)aP)aP)aP)aP)aP)a)aPP#=b#=h#=s#=y#>P#>V#>]#>k#>q#>{#?R#?]#?c#?s#?y#@k#@}#AT#AZ#Ai#BO#Cs#DR#DY#Et#FS#Gt#HS#HY#H`#Hf#Hp#Hv#H|#IW#Ij#IpPPPPPPPPPPP#IvPPPPPPP#Jk#Mx$ b$ i$ qPPP$']P$'f$*_$0x$0{$1O$1}$2Q$2X$2aP$2g$2jP$3W$3[$4S$5b$5g$5}PP$6S$6Y$6^$6a$6e$6i$7e$7|$8e$8i$8l$8o$8y$8|$9Q$9UR!|RoqOXst!Z#d%m&r&t&u&w,s,x2[2_Y!vQ'`-e1o5{Q%tvQ%|yQ&T|Q&j!VS'W!e-]Q'f!iS'l!r!yU*k$|*Z*oQ+o%}S+|&V&WQ,d&dQ-c'_Q-m'gQ-u'mQ0[*qQ1b,OQ1y,eR<{<Y%SdOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+],p,s,x-i-q.P.V.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3l4z6T6e6f6i6|8t9T9_S#q]<V!r)_$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SU+P%]<s<tQ+t&PQ,f&gQ,m&oQ0x+gQ0}+iQ1Y+uQ2R,kQ3`.gQ5`0|Q5f1TQ6[1zQ7Y3dQ8`5gR9e7['QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>S!S!nQ!r!v!y!z$|'W'_'`'l'm'n*k*o*q*r-]-c-e-u0[0_1o5{5}%[$ti#v$b$c$d$x${%O%Q%^%_%c)y*R*T*V*Y*a*g*w*x+f+i,S,V.f/P/d/m/x/y/{0`0b0i0j0o1f1i1q3c4^4_4j4o5Q5[5_6S7W7v8Q8V8[8q9b9p9y:P:`:r;Q;[;d;k<l<m<o<p<q<r<u<v<w<x<y<z=S=T=U=V=X=Y=]=^=_=`=a=b=c=d=g=h>P>X>Y>]>^Q&X|Q'U!eS'[%i-`Q+t&PQ,P&WQ,f&gQ0n+SQ1Y+uQ1_+{Q2Q,jQ2R,kQ5f1TQ5o1aQ6[1zQ6_1|Q6`2PQ8`5gQ8c5lQ8|6bQ:X8dQ:f8yQ;V:YR<}*ZrnOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_R,h&k&z^OPXYstuvwz!Z!`!g!j!o#S#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'b'r(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>R>S[#]WZ#W#Z'X(T!b%jm#h#i#l$x%e%h(^(h(i(j*Y*^*b+Z+[+^,o-V.T.Z.[.]._/m/p2d3[3]4a6r7TQ%wxQ%{yW&Q|&V&W,OQ&_!TQ'c!hQ'e!iQ(q#sS+n%|%}Q+r&PQ,_&bQ,c&dS-l'f'gQ.i(rQ1R+oQ1X+uQ1Z+vQ1^+zQ1t,`S1x,d,eQ2|-mQ5e1TQ5i1WQ5n1`Q6Z1yQ8_5gQ8b5kQ8f5pQ:T8^R;T:U!U$zi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y!^%yy!i!u%{%|%}'V'e'f'g'k'u*j+n+o-Y-l-m-t0R0U1R2u2|3T4r4s4v7}9{Q+h%wQ,T&[Q,W&]Q,b&dQ.h(qQ1s,_U1w,c,d,eQ3e.iQ6U1tS6Y1x1yQ8x6Z#f>T#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^o>U<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=hW%Ti%V*y>PS&[!Q&iQ&]!RQ&^!SU*}%[%d=sR,R&Y%]%Si#v$b$c$d$x${%O%Q%^%_%c)y*R*T*V*Y*a*g*w*x+f+i,S,V.f/P/d/m/x/y/{0`0b0i0j0o1f1i1q3c4^4_4j4o5Q5[5_6S7W7v8Q8V8[8q9b9p9y:P:`:r;Q;[;d;k<l<m<o<p<q<r<u<v<w<x<y<z=S=T=U=V=X=Y=]=^=_=`=a=b=c=d=g=h>P>X>Y>]>^T)z$u){V+P%]<s<tW'[!e%i*Z-`S(}#y#zQ+c%rQ+y&SS.b(m(nQ1j,XQ5T0kR8i5u'QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>S$i$^c#Y#e%q%s%u(S(Y(t(y)R)S)T)U)V)W)X)Y)Z)[)^)`)b)g)q+d+x-Z-x-}.S.U.s.v.z.|.}/O/b0p2k2n3O3V3k3p3q3r3s3t3u3v3w3x3y3z3{3|4P4Q4X5X5c6u6{7Q7a7b7k7l8k9X9]9g9m9n:o;W;`<W=vT#TV#U'RkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SQ'Y!eR2q-]!W!nQ!e!r!v!y!z$|'W'_'`'l'm'n*Z*k*o*q*r-]-c-e-u0[0_1o5{5}R1l,ZnqOXst!Z#d%m&r&t&u&w,s,x2[2_Q&y!^Q'v!xS(s#u<^Q+l%zQ,]&_Q,^&aQ-j'dQ-w'oS.r(x=PS0q+X=ZQ1P+mQ1n,[Q2c,zQ2e,{Q2m-WQ2z-kQ2}-oS5Y0r=eQ5a1QS5d1S=fQ6t2oQ6x2{Q6}3SQ8]5bQ9Y6vQ9Z6yQ9^7OR:l9V$d$]c#Y#e%s%u(S(Y(t(y)R)S)T)U)V)W)X)Y)Z)[)^)`)b)g)q+d+x-Z-x-}.S.U.s.v.z.}/O/b0p2k2n3O3V3k3p3q3r3s3t3u3v3w3x3y3z3{3|4P4Q4X5X5c6u6{7Q7a7b7k7l8k9X9]9g9m9n:o;W;`<W=vS(o#p'iQ)P#zS+b%q.|S.c(n(pR3^.d'QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SS#q]<VQ&t!XQ&u!YQ&w![Q&x!]R2Z,vQ'a!hQ+e%wQ-h'cS.e(q+hQ2x-gW3b.h.i0w0yQ6w2yW7U3_3a3e5^U9a7V7X7ZU:q9c9d9fS;b:p:sQ;p;cR;x;qU!wQ'`-eT5y1o5{!Q_OXZ`st!V!Z#d#h%e%m&i&k&r&t&u&w(j,s,x.[2[2_]!pQ!r'`-e1o5{T#q]<V%^{OPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_S(}#y#zS.b(m(n!s=l$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SU$fd)_,mS(p#p'iU*v%R(w4OU0m+O.n7gQ5^0xQ7V3`Q9d7YR:s9em!tQ!r!v!y!z'`'l'm'n-e-u1o5{5}Q't!uS(f#g2US-s'k'wQ/s*]Q0R*jQ3U-vQ4f/tQ4r0TQ4s0UQ4x0^Q7r4`S7}4t4vS8R4y4{Q9r7sQ9v7yQ9{8OQ:Q8TS:{9w9xS;g:|;PS;s;h;iS;{;t;uS<P;|;}R<S<QQ#wbQ's!uS(e#g2US(g#m+WQ+Y%fQ+j%xQ+p&OU-r'k't'wQ.W(fU/r*]*`/wQ0S*jQ0V*lQ1O+kQ1u,aS3R-s-vQ3Z.`S4e/s/tQ4n0PS4q0R0^Q4u0WQ6W1vQ7P3US7q4`4bQ7u4fU7|4r4x4{Q8P4wQ8v6XS9q7r7sQ9u7yQ9}8RQ:O8SQ:c8wQ:y9rS:z9v9xQ;S:QQ;^:dS;f:{;PS;r;g;hS;z;s;uS<O;{;}Q<R<PQ<T<SQ=o=jQ={=tR=|=uV!wQ'`-e%^aOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_S#wz!j!r=i$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SR=o>R%^bOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_Q%fj!^%xy!i!u%{%|%}'V'e'f'g'k'u*j+n+o-Y-l-m-t0R0U1R2u2|3T4r4s4v7}9{S&Oz!jQ+k%yQ,a&dW1v,b,c,d,eU6X1w1x1yS8w6Y6ZQ:d8x!r=j$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SQ=t>QR=u>R%QeOPXYstuvw!Z!`!g!o#S#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&r&t&u&w&{'T'b'r(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_Y#bWZ#W#Z(T!b%jm#h#i#l$x%e%h(^(h(i(j*Y*^*b+Z+[+^,o-V.T.Z.[.]._/m/p2d3[3]4a6r7TQ,n&o!p=k$Z$n)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SR=n'XU']!e%i*ZR2s-`%SdOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+],p,s,x-i-q.P.V.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3l4z6T6e6f6i6|8t9T9_!r)_$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SQ,m&oQ0x+gQ3`.gQ7Y3dR9e7[!b$Tc#Y%q(S(Y(t(y)Z)[)`)g+x-x-}.S.U.s.v/b0p3O3V3k3{5X5c6{7Q7a9]:o<W!P<d)^)q-Z.|2k2n3p3y3z4P4X6u7b7k7l8k9X9g9m9n;W;`=v!f$Vc#Y%q(S(Y(t(y)W)X)Z)[)`)g+x-x-}.S.U.s.v/b0p3O3V3k3{5X5c6{7Q7a9]:o<W!T<f)^)q-Z.|2k2n3p3v3w3y3z4P4X6u7b7k7l8k9X9g9m9n;W;`=v!^$Zc#Y%q(S(Y(t(y)`)g+x-x-}.S.U.s.v/b0p3O3V3k3{5X5c6{7Q7a9]:o<WQ4_/kz>S)^)q-Z.|2k2n3p4P4X6u7b7k7l8k9X9g9m9n;W;`=vQ>X>ZR>Y>['QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SS$oh$pR4U/U'XgOPWXYZhstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n$p%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/U/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>ST$kf$qQ$ifS)j$l)nR)v$qT$jf$qT)l$l)n'XhOPWXYZhstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n$p%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/U/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>ST$oh$pQ$rhR)u$p%^jOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_!s>Q$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>S#glOPXZst!Z!`!o#S#d#o#{$n%m&k&n&o&r&t&u&w&{'T'b)O)s*i+]+g,p,s,x-i.g/V/n0]0l1r2S2T2V2X2[2_2a3d4T4z6T6e6f6i7[8t9T!U%Ri$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y#f(w#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^Q+T%aQ/c*Oo4O<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=h!U$yi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>YQ*c$zU*l$|*Z*oQ+U%bQ0W*m#f=q#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^n=r<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=hQ=w>TQ=x>UQ=y>VR=z>W!U%Ri$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y#f(w#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^o4O<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=hnoOXst!Z#d%m&r&t&u&w,s,x2[2_S*f${*YQ-R'OQ-S'QR4i/y%[%Si#v$b$c$d$x${%O%Q%^%_%c)y*R*T*V*Y*a*g*w*x+f+i,S,V.f/P/d/m/x/y/{0`0b0i0j0o1f1i1q3c4^4_4j4o5Q5[5_6S7W7v8Q8V8[8q9b9p9y:P:`:r;Q;[;d;k<l<m<o<p<q<r<u<v<w<x<y<z=S=T=U=V=X=Y=]=^=_=`=a=b=c=d=g=h>P>X>Y>]>^Q,U&]Q1h,WQ5s1gR8h5tV*n$|*Z*oU*n$|*Z*oT5z1o5{S0P*i/nQ4w0]T8S4z:]Q+j%xQ0V*lQ1O+kQ1u,aQ6W1vQ8v6XQ:c8wR;^:d!U%Oi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Yx*R$v)e*S*u+V/v0d0e4R4g5R5S5W7p8U:R:x=p=}>OS0`*t0a#f<o#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^n<p<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=h!d=S(u)c*[*e.j.m.q/_/k/|0v1e3h4[4h4l5r7]7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[`=T3}7c7f7j9h:t:w;yS=_.l3iT=`7e9k!U%Qi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y|*T$v)e*U*t+V/g/v0d0e4R4g4|5R5S5W7p8U:R:x=p=}>OS0b*u0c#f<q#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^n<r<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=h!h=U(u)c*[*e.k.l.q/_/k/|0v1e3f3h4[4h4l5r7]7^7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[d=V3}7d7e7j9h9i:t:u:w;yS=a.m3jT=b7f9lrnOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_Q&f!UR,p&ornOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_R&f!UQ,Y&^R1d,RsnOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_Q1p,_S6R1s1tU8p6P6Q6US:_8r8sS;Y:^:aQ;m;ZR;w;nQ&m!VR,i&iR6_1|R:f8yW&Q|&V&W,OR1Z+vQ&r!WR,s&sR,y&xT2],x2_R,}&yQ,|&yR2f,}Q'y!{R-y'ySsOtQ#dXT%ps#dQ#OTR'{#OQ#RUR'}#RQ){$uR/`){Q#UVR(Q#UQ#XWU(W#X(X.QQ(X#YR.Q(YQ-^'YR2r-^Q.u(yS3m.u3nR3n.vQ-e'`R2v-eY!rQ'`-e1o5{R'j!rQ/Q)eR4S/QU#_W%h*YU(_#_(`.RQ(`#`R.R(ZQ-a']R2t-at`OXst!V!Z#d%m&i&k&r&t&u&w,s,x2[2_S#hZ%eU#r`#h.[R.[(jQ(k#jQ.X(gW.a(k.X3X7RQ3X.YR7R3YQ)n$lR/W)nQ$phR)t$pQ$`cU)a$`-|<jQ-|<WR<j)qQ/q*]W4c/q4d7t9sU4d/r/s/tS7t4e4fR9s7u$e*Q$v(u)c)e*[*e*t*u+Q+R+V.l.m.o.p.q/_/g/i/k/v/|0d0e0v1e3f3g3h3}4R4[4g4h4l4|5O5R5S5W5r7]7^7_7`7e7f7h7i7j7p7w7z8U8X8Z9h9i9j9t9|:R:S:t:u:v:w:x:};R;e;j;v;y=p=}>O>Z>[Q/z*eU4k/z4m7xQ4m/|R7x4lS*o$|*ZR0Y*ox*S$v)e*t*u+V/v0d0e4R4g5R5S5W7p8U:R:x=p=}>O!d.j(u)c*[*e.l.m.q/_/k/|0v1e3h4[4h4l5r7]7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[U/h*S.j7ca7c3}7e7f7j9h:t:w;yQ0a*tQ3i.lU4}0a3i9kR9k7e|*U$v)e*t*u+V/g/v0d0e4R4g4|5R5S5W7p8U:R:x=p=}>O!h.k(u)c*[*e.l.m.q/_/k/|0v1e3f3h4[4h4l5r7]7^7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[U/j*U.k7de7d3}7e7f7j9h9i:t:u:w;yQ0c*uQ3j.mU5P0c3j9lR9l7fQ*z%UR0g*zQ5]0vR8Y5]Q+_%kR0u+_Q5v1jS8j5v:[R:[8kQ,[&_R1m,[Q5{1oR8m5{Q1{,fS6]1{8zR8z6_Q1U+rW5h1U5j8a:VQ5j1XQ8a5iR:V8bQ+w&QR1[+wQ2_,xR6m2_YrOXst#dQ&v!ZQ+a%mQ,r&rQ,t&tQ,u&uQ,w&wQ2Y,sS2],x2_R6l2[Q%opQ&z!_Q&}!aQ'P!bQ'R!cQ'q!uQ+`%lQ+l%zQ,Q&XQ,h&mQ-P&|W-p'k's't'wQ-w'oQ0X*nQ1P+mQ1c,PS2O,i,lQ2g-OQ2h-RQ2i-SQ2}-oW3P-r-s-v-xQ5a1QQ5m1_Q5q1eQ6V1uQ6a2QQ6k2ZU6z3O3R3UQ6}3SQ8]5bQ8e5oQ8g5rQ8l5zQ8u6WQ8{6`S9[6{7PQ9^7OQ:W8cQ:b8vQ:g8|Q:n9]Q;U:XQ;]:cQ;a:oQ;l;VR;o;^Q%zyQ'd!iQ'o!uU+m%{%|%}Q-W'VU-k'e'f'gS-o'k'uQ0Q*jS1Q+n+oQ2o-YS2{-l-mQ3S-tS4p0R0UQ5b1RQ6v2uQ6y2|Q7O3TU7{4r4s4vQ9z7}R;O9{S$wi>PR*{%VU%Ui%V>PR0f*yQ$viS(u#v+iS)c$b$cQ)e$dQ*[$xS*e${*YQ*t%OQ*u%QQ+Q%^Q+R%_Q+V%cQ.l<oQ.m<qQ.o<uQ.p<wQ.q<yQ/_)yQ/g*RQ/i*TQ/k*VQ/v*aS/|*g/mQ0d*wQ0e*xl0v+f,V.f1i1q3c6S7W8q9b:`:r;[;dQ1e,SQ3f=SQ3g=UQ3h=XS3}<l<mQ4R/PS4[/d4^Q4g/xQ4h/yQ4l/{Q4|0`Q5O0bQ5R0iQ5S0jQ5W0oQ5r1fQ7]=]Q7^=_Q7_=aQ7`=cQ7e<pQ7f<rQ7h<vQ7i<xQ7j<zQ7p4_Q7w4jQ7z4oQ8U5QQ8X5[Q8Z5_Q9h=YQ9i=TQ9j=VQ9t7vQ9|8QQ:R8VQ:S8[Q:t=^Q:u=`Q:v=bQ:w=dQ:x9pQ:}9yQ;R:PQ;e=gQ;j;QQ;v;kQ;y=hQ=p>PQ=}>XQ>O>YQ>Z>]R>[>^Q+O%]Q.n<sR7g<tnpOXst!Z#d%m&r&t&u&w,s,x2[2_Q!fPS#fZ#oQ&|!`W'h!o*i0]4zQ(P#SQ)Q#{Q)r$nS,l&k&nQ,q&oQ-O&{S-T'T/nQ-g'bQ.x)OQ/[)sQ0s+]Q0y+gQ2W,pQ2y-iQ3a.gQ4W/VQ5U0lQ6Q1rQ6c2SQ6d2TQ6h2VQ6j2XQ6o2aQ7Z3dQ7m4TQ8s6TQ9P6eQ9Q6fQ9S6iQ9f7[Q:a8tR:k9T#[cOPXZst!Z!`!o#d#o#{%m&k&n&o&r&t&u&w&{'T'b)O*i+]+g,p,s,x-i.g/n0]0l1r2S2T2V2X2[2_2a3d4z6T6e6f6i7[8t9TQ#YWQ#eYQ%quQ%svS%uw!gS(S#W(VQ(Y#ZQ(t#uQ(y#xQ)R$OQ)S$PQ)T$QQ)U$RQ)V$SQ)W$TQ)X$UQ)Y$VQ)Z$WQ)[$XQ)^$ZQ)`$_Q)b$aQ)g$eW)q$n)s/V4TQ+d%tQ+x&RS-Z'X2pQ-x'rS-}(T.PQ.S(]Q.U(dQ.s(xQ.v(zQ.z<UQ.|<XQ.}<YQ/O<]Q/b)}Q0p+XQ2k-UQ2n-XQ3O-qQ3V.VQ3k.tQ3p<^Q3q<_Q3r<`Q3s<aQ3t<bQ3u<cQ3v<dQ3w<eQ3x<fQ3y<gQ3z<hQ3{.{Q3|<kQ4P<nQ4Q<{Q4X<iQ5X0rQ5c1SQ6u=OQ6{3QQ7Q3WQ7a3lQ7b=PQ7k=RQ7l=ZQ8k5wQ9X6sQ9]6|Q9g=[Q9m=eQ9n=fQ:o9_Q;W:ZQ;`:mQ<W#SR=v>SR#[WR'Z!el!tQ!r!v!y!z'`'l'm'n-e-u1o5{5}S'V!e-]U*j$|*Z*oS-Y'W'_S0U*k*qQ0^*rQ2u-cQ4v0[R4{0_R({#xQ!fQT-d'`-e]!qQ!r'`-e1o5{Q#p]R'i<VR)f$dY!uQ'`-e1o5{Q'k!rS'u!v!yS'w!z5}S-t'l'mQ-v'nR3T-uT#kZ%eS#jZ%eS%km,oU(g#h#i#lS.Y(h(iQ.^(jQ0t+^Q3Y.ZU3Z.[.]._S7S3[3]R9`7Td#^W#W#Z%h(T(^*Y+Z.T/mr#gZm#h#i#l%e(h(i(j+^.Z.[.]._3[3]7TS*]$x*bQ/t*^Q2U,oQ2l-VQ4`/pQ6q2dQ7s4aQ9W6rT=m'X+[V#aW%h*YU#`W%h*YS(U#W(^U(Z#Z+Z/mS-['X+[T.O(T.TV'^!e%i*ZQ$lfR)x$qT)m$l)nR4V/UT*_$x*bT*h${*YQ0w+fQ1g,VQ3_.fQ5t1iQ6P1qQ7X3cQ8r6SQ9c7WQ:^8qQ:p9bQ;Z:`Q;c:rQ;n;[R;q;dnqOXst!Z#d%m&r&t&u&w,s,x2[2_Q&l!VR,h&itmOXst!U!V!Z#d%m&i&r&t&u&w,s,x2[2_R,o&oT%lm,oR1k,XR,g&gQ&U|S+}&V&WR1^,OR+s&PT&p!W&sT&q!W&sT2^,x2_",
        nodeNames: "\u26a0 ArithOp ArithOp ?. JSXStartTag LineComment BlockComment Script Hashbang ExportDeclaration export Star as VariableName String Escape from ; default FunctionDeclaration async function VariableDefinition > < TypeParamList in out const TypeDefinition extends ThisType this LiteralType ArithOp Number BooleanLiteral TemplateType InterpolationEnd Interpolation InterpolationStart NullType null VoidType void TypeofType typeof MemberExpression . PropertyName [ TemplateString Escape Interpolation super RegExp ] ArrayExpression Spread , } { ObjectExpression Property async get set PropertyDefinition Block : NewTarget new NewExpression ) ( ArgList UnaryExpression delete LogicOp BitOp YieldExpression yield AwaitExpression await ParenthesizedExpression ClassExpression class ClassBody MethodDeclaration Decorator @ MemberExpression PrivatePropertyName CallExpression TypeArgList CompareOp < declare Privacy static abstract override PrivatePropertyDefinition PropertyDeclaration readonly accessor Optional TypeAnnotation Equals StaticBlock FunctionExpression ArrowFunction ParamList ParamList ArrayPattern ObjectPattern PatternProperty Privacy readonly Arrow MemberExpression BinaryExpression ArithOp ArithOp ArithOp ArithOp BitOp CompareOp instanceof satisfies CompareOp BitOp BitOp BitOp LogicOp LogicOp ConditionalExpression LogicOp LogicOp AssignmentExpression UpdateOp PostfixExpression CallExpression InstantiationExpression TaggedTemplateExpression DynamicImport import ImportMeta JSXElement JSXSelfCloseEndTag JSXSelfClosingTag JSXIdentifier JSXBuiltin JSXIdentifier JSXNamespacedName JSXMemberExpression JSXSpreadAttribute JSXAttribute JSXAttributeValue JSXEscape JSXEndTag JSXOpenTag JSXFragmentTag JSXText JSXEscape JSXStartCloseTag JSXCloseTag PrefixCast < ArrowFunction TypeParamList SequenceExpression InstantiationExpression KeyofType keyof UniqueType unique ImportType InferredType infer TypeName ParenthesizedType FunctionSignature ParamList NewSignature IndexedType TupleType Label ArrayType ReadonlyType ObjectType MethodType PropertyType IndexSignature PropertyDefinition CallSignature TypePredicate asserts is NewSignature new UnionType LogicOp IntersectionType LogicOp ConditionalType ParameterizedType ClassDeclaration abstract implements type VariableDeclaration let var using TypeAliasDeclaration InterfaceDeclaration interface EnumDeclaration enum EnumBody NamespaceDeclaration namespace module AmbientDeclaration declare GlobalDeclaration global ClassDeclaration ClassBody AmbientFunctionDeclaration ExportGroup VariableName VariableName ImportDeclaration defer ImportGroup ForStatement for ForSpec ForInSpec ForOfSpec of WhileStatement while WithStatement with DoStatement do IfStatement if else SwitchStatement switch SwitchBody CaseLabel case DefaultLabel TryStatement try CatchClause catch FinallyClause finally ReturnStatement return ThrowStatement throw BreakStatement break ContinueStatement continue DebuggerStatement debugger LabeledStatement ExpressionStatement SingleExpression SingleClassItem",
        maxTerm: 380,
        context: Wt,
        nodeProps: [
          ["isolate", -8, 5, 6, 14, 37, 39, 51, 53, 55, ""],
          ["group", -26, 9, 17, 19, 68, 207, 211, 215, 216, 218, 221, 224, 234, 237, 243, 245, 247, 249, 252, 258, 264, 266, 268, 270, 272, 274, 275, "Statement", -34, 13, 14, 32, 35, 36, 42, 51, 54, 55, 57, 62, 70, 72, 76, 80, 82, 84, 85, 110, 111, 120, 121, 136, 139, 141, 142, 143, 144, 145, 147, 148, 167, 169, 171, "Expression", -23, 31, 33, 37, 41, 43, 45, 173, 175, 177, 178, 180, 181, 182, 184, 185, 186, 188, 189, 190, 201, 203, 205, 206, "Type", -3, 88, 103, 109, "ClassItem"],
          ["openedBy", 23, "<", 38, "InterpolationStart", 56, "[", 60, "{", 73, "(", 160, "JSXStartCloseTag"],
          ["closedBy", -2, 24, 168, ">", 40, "InterpolationEnd", 50, "]", 61, "}", 74, ")", 165, "JSXEndTag"]
        ],
        propSources: [Zt],
        skippedNodes: [0, 5, 6, 278],
        repeatNodeCount: 37,
        tokenData: "$Fq07[R!bOX%ZXY+gYZ-yZ[+g[]%Z]^.c^p%Zpq+gqr/mrs3cst:_tuEruvJSvwLkwx! Yxy!'iyz!(sz{!)}{|!,q|}!.O}!O!,q!O!P!/Y!P!Q!9j!Q!R#:O!R![#<_![!]#I_!]!^#Jk!^!_#Ku!_!`$![!`!a$$v!a!b$*T!b!c$,r!c!}Er!}#O$-|#O#P$/W#P#Q$4o#Q#R$5y#R#SEr#S#T$7W#T#o$8b#o#p$<r#p#q$=h#q#r$>x#r#s$@U#s$f%Z$f$g+g$g#BYEr#BY#BZ$A`#BZ$ISEr$IS$I_$A`$I_$I|Er$I|$I}$Dk$I}$JO$Dk$JO$JTEr$JT$JU$A`$JU$KVEr$KV$KW$A`$KW&FUEr&FU&FV$A`&FV;'SEr;'S;=`I|<%l?HTEr?HT?HU$A`?HUOEr(n%d_$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z&j&hT$i&jO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c&j&zP;=`<%l&c'|'U]$i&j(Z!bOY&}YZ&cZw&}wx&cx!^&}!^!_'}!_#O&}#O#P&c#P#o&}#o#p'}#p;'S&};'S;=`(l<%lO&}!b(SU(Z!bOY'}Zw'}x#O'}#P;'S'};'S;=`(f<%lO'}!b(iP;=`<%l'}'|(oP;=`<%l&}'[(y]$i&j(WpOY(rYZ&cZr(rrs&cs!^(r!^!_)r!_#O(r#O#P&c#P#o(r#o#p)r#p;'S(r;'S;=`*a<%lO(rp)wU(WpOY)rZr)rs#O)r#P;'S)r;'S;=`*Z<%lO)rp*^P;=`<%l)r'[*dP;=`<%l(r#S*nX(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g#S+^P;=`<%l*g(n+dP;=`<%l%Z07[+rq$i&j(Wp(Z!b'|0/lOX%ZXY+gYZ&cZ[+g[p%Zpq+gqr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p$f%Z$f$g+g$g#BY%Z#BY#BZ+g#BZ$IS%Z$IS$I_+g$I_$JT%Z$JT$JU+g$JU$KV%Z$KV$KW+g$KW&FU%Z&FU&FV+g&FV;'S%Z;'S;=`+a<%l?HT%Z?HT?HU+g?HUO%Z07[.ST(X#S$i&j'}0/lO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c07[.n_$i&j(Wp(Z!b'}0/lOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z)3p/x`$i&j!p),Q(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`0z!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW1V`#v(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`2X!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW2d_#v(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'At3l_(V':f$i&j(Z!bOY4kYZ5qZr4krs7nsw4kwx5qx!^4k!^!_8p!_#O4k#O#P5q#P#o4k#o#p8p#p;'S4k;'S;=`:X<%lO4k(^4r_$i&j(Z!bOY4kYZ5qZr4krs7nsw4kwx5qx!^4k!^!_8p!_#O4k#O#P5q#P#o4k#o#p8p#p;'S4k;'S;=`:X<%lO4k&z5vX$i&jOr5qrs6cs!^5q!^!_6y!_#o5q#o#p6y#p;'S5q;'S;=`7h<%lO5q&z6jT$d`$i&jO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c`6|TOr6yrs7]s;'S6y;'S;=`7b<%lO6y`7bO$d``7eP;=`<%l6y&z7kP;=`<%l5q(^7w]$d`$i&j(Z!bOY&}YZ&cZw&}wx&cx!^&}!^!_'}!_#O&}#O#P&c#P#o&}#o#p'}#p;'S&};'S;=`(l<%lO&}!r8uZ(Z!bOY8pYZ6yZr8prs9hsw8pwx6yx#O8p#O#P6y#P;'S8p;'S;=`:R<%lO8p!r9oU$d`(Z!bOY'}Zw'}x#O'}#P;'S'};'S;=`(f<%lO'}!r:UP;=`<%l8p(^:[P;=`<%l4k%9[:hh$i&j(Wp(Z!bOY%ZYZ&cZq%Zqr<Srs&}st%ZtuCruw%Zwx(rx!^%Z!^!_*g!_!c%Z!c!}Cr!}#O%Z#O#P&c#P#R%Z#R#SCr#S#T%Z#T#oCr#o#p*g#p$g%Z$g;'SCr;'S;=`El<%lOCr(r<__WS$i&j(Wp(Z!bOY<SYZ&cZr<Srs=^sw<Swx@nx!^<S!^!_Bm!_#O<S#O#P>`#P#o<S#o#pBm#p;'S<S;'S;=`Cl<%lO<S(Q=g]WS$i&j(Z!bOY=^YZ&cZw=^wx>`x!^=^!^!_?q!_#O=^#O#P>`#P#o=^#o#p?q#p;'S=^;'S;=`@h<%lO=^&n>gXWS$i&jOY>`YZ&cZ!^>`!^!_?S!_#o>`#o#p?S#p;'S>`;'S;=`?k<%lO>`S?XSWSOY?SZ;'S?S;'S;=`?e<%lO?SS?hP;=`<%l?S&n?nP;=`<%l>`!f?xWWS(Z!bOY?qZw?qwx?Sx#O?q#O#P?S#P;'S?q;'S;=`@b<%lO?q!f@eP;=`<%l?q(Q@kP;=`<%l=^'`@w]WS$i&j(WpOY@nYZ&cZr@nrs>`s!^@n!^!_Ap!_#O@n#O#P>`#P#o@n#o#pAp#p;'S@n;'S;=`Bg<%lO@ntAwWWS(WpOYApZrAprs?Ss#OAp#O#P?S#P;'SAp;'S;=`Ba<%lOAptBdP;=`<%lAp'`BjP;=`<%l@n#WBvYWS(Wp(Z!bOYBmZrBmrs?qswBmwxApx#OBm#O#P?S#P;'SBm;'S;=`Cf<%lOBm#WCiP;=`<%lBm(rCoP;=`<%l<S%9[C}i$i&j(o%1l(Wp(Z!bOY%ZYZ&cZr%Zrs&}st%ZtuCruw%Zwx(rx!Q%Z!Q![Cr![!^%Z!^!_*g!_!c%Z!c!}Cr!}#O%Z#O#P&c#P#R%Z#R#SCr#S#T%Z#T#oCr#o#p*g#p$g%Z$g;'SCr;'S;=`El<%lOCr%9[EoP;=`<%lCr07[FRk$i&j(Wp(Z!b$]#t(T,2j(e$I[OY%ZYZ&cZr%Zrs&}st%ZtuEruw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Er![!^%Z!^!_*g!_!c%Z!c!}Er!}#O%Z#O#P&c#P#R%Z#R#SEr#S#T%Z#T#oEr#o#p*g#p$g%Z$g;'SEr;'S;=`I|<%lOEr+dHRk$i&j(Wp(Z!b$]#tOY%ZYZ&cZr%Zrs&}st%ZtuGvuw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Gv![!^%Z!^!_*g!_!c%Z!c!}Gv!}#O%Z#O#P&c#P#R%Z#R#SGv#S#T%Z#T#oGv#o#p*g#p$g%Z$g;'SGv;'S;=`Iv<%lOGv+dIyP;=`<%lGv07[JPP;=`<%lEr(KWJ_`$i&j(Wp(Z!b#p(ChOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KWKl_$i&j$Q(Ch(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z,#xLva(z+JY$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sv%ZvwM{wx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KWNW`$i&j#z(Ch(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'At! c_(Y';W$i&j(WpOY!!bYZ!#hZr!!brs!#hsw!!bwx!$xx!^!!b!^!_!%z!_#O!!b#O#P!#h#P#o!!b#o#p!%z#p;'S!!b;'S;=`!'c<%lO!!b'l!!i_$i&j(WpOY!!bYZ!#hZr!!brs!#hsw!!bwx!$xx!^!!b!^!_!%z!_#O!!b#O#P!#h#P#o!!b#o#p!%z#p;'S!!b;'S;=`!'c<%lO!!b&z!#mX$i&jOw!#hwx6cx!^!#h!^!_!$Y!_#o!#h#o#p!$Y#p;'S!#h;'S;=`!$r<%lO!#h`!$]TOw!$Ywx7]x;'S!$Y;'S;=`!$l<%lO!$Y`!$oP;=`<%l!$Y&z!$uP;=`<%l!#h'l!%R]$d`$i&j(WpOY(rYZ&cZr(rrs&cs!^(r!^!_)r!_#O(r#O#P&c#P#o(r#o#p)r#p;'S(r;'S;=`*a<%lO(r!Q!&PZ(WpOY!%zYZ!$YZr!%zrs!$Ysw!%zwx!&rx#O!%z#O#P!$Y#P;'S!%z;'S;=`!']<%lO!%z!Q!&yU$d`(WpOY)rZr)rs#O)r#P;'S)r;'S;=`*Z<%lO)r!Q!'`P;=`<%l!%z'l!'fP;=`<%l!!b/5|!'t_!l/.^$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z#&U!)O_!k!Lf$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z-!n!*[b$i&j(Wp(Z!b(U%&f#q(ChOY%ZYZ&cZr%Zrs&}sw%Zwx(rxz%Zz{!+d{!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW!+o`$i&j(Wp(Z!b#n(ChOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z+;x!,|`$i&j(Wp(Z!br+4YOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z,$U!.Z_!]+Jf$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[!/ec$i&j(Wp(Z!b!Q.2^OY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!0p!P!Q%Z!Q![!3Y![!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z#%|!0ya$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!2O!P!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z#%|!2Z_![!L^$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!3eg$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![!3Y![!^%Z!^!_*g!_!g%Z!g!h!4|!h#O%Z#O#P&c#P#R%Z#R#S!3Y#S#X%Z#X#Y!4|#Y#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!5Vg$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx{%Z{|!6n|}%Z}!O!6n!O!Q%Z!Q![!8S![!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S!8S#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!6wc$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![!8S![!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S!8S#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!8_c$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![!8S![!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S!8S#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[!9uf$i&j(Wp(Z!b#o(ChOY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcxz!;Zz{#-}{!P!;Z!P!Q#/d!Q!^!;Z!^!_#(i!_!`#7S!`!a#8i!a!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z?O!;fb$i&j(Wp(Z!b!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z>^!<w`$i&j(Z!b!X7`OY!<nYZ&cZw!<nwx!=yx!P!<n!P!Q!Eq!Q!^!<n!^!_!Gr!_!}!<n!}#O!KS#O#P!Dy#P#o!<n#o#p!Gr#p;'S!<n;'S;=`!L]<%lO!<n<z!>Q^$i&j!X7`OY!=yYZ&cZ!P!=y!P!Q!>|!Q!^!=y!^!_!@c!_!}!=y!}#O!CW#O#P!Dy#P#o!=y#o#p!@c#p;'S!=y;'S;=`!Ek<%lO!=y<z!?Td$i&j!X7`O!^&c!_#W&c#W#X!>|#X#Z&c#Z#[!>|#[#]&c#]#^!>|#^#a&c#a#b!>|#b#g&c#g#h!>|#h#i&c#i#j!>|#j#k!>|#k#m&c#m#n!>|#n#o&c#p;'S&c;'S;=`&w<%lO&c7`!@hX!X7`OY!@cZ!P!@c!P!Q!AT!Q!}!@c!}#O!Ar#O#P!Bq#P;'S!@c;'S;=`!CQ<%lO!@c7`!AYW!X7`#W#X!AT#Z#[!AT#]#^!AT#a#b!AT#g#h!AT#i#j!AT#j#k!AT#m#n!AT7`!AuVOY!ArZ#O!Ar#O#P!B[#P#Q!@c#Q;'S!Ar;'S;=`!Bk<%lO!Ar7`!B_SOY!ArZ;'S!Ar;'S;=`!Bk<%lO!Ar7`!BnP;=`<%l!Ar7`!BtSOY!@cZ;'S!@c;'S;=`!CQ<%lO!@c7`!CTP;=`<%l!@c<z!C][$i&jOY!CWYZ&cZ!^!CW!^!_!Ar!_#O!CW#O#P!DR#P#Q!=y#Q#o!CW#o#p!Ar#p;'S!CW;'S;=`!Ds<%lO!CW<z!DWX$i&jOY!CWYZ&cZ!^!CW!^!_!Ar!_#o!CW#o#p!Ar#p;'S!CW;'S;=`!Ds<%lO!CW<z!DvP;=`<%l!CW<z!EOX$i&jOY!=yYZ&cZ!^!=y!^!_!@c!_#o!=y#o#p!@c#p;'S!=y;'S;=`!Ek<%lO!=y<z!EnP;=`<%l!=y>^!Ezl$i&j(Z!b!X7`OY&}YZ&cZw&}wx&cx!^&}!^!_'}!_#O&}#O#P&c#P#W&}#W#X!Eq#X#Z&}#Z#[!Eq#[#]&}#]#^!Eq#^#a&}#a#b!Eq#b#g&}#g#h!Eq#h#i&}#i#j!Eq#j#k!Eq#k#m&}#m#n!Eq#n#o&}#o#p'}#p;'S&};'S;=`(l<%lO&}8r!GyZ(Z!b!X7`OY!GrZw!Grwx!@cx!P!Gr!P!Q!Hl!Q!}!Gr!}#O!JU#O#P!Bq#P;'S!Gr;'S;=`!J|<%lO!Gr8r!Hse(Z!b!X7`OY'}Zw'}x#O'}#P#W'}#W#X!Hl#X#Z'}#Z#[!Hl#[#]'}#]#^!Hl#^#a'}#a#b!Hl#b#g'}#g#h!Hl#h#i'}#i#j!Hl#j#k!Hl#k#m'}#m#n!Hl#n;'S'};'S;=`(f<%lO'}8r!JZX(Z!bOY!JUZw!JUwx!Arx#O!JU#O#P!B[#P#Q!Gr#Q;'S!JU;'S;=`!Jv<%lO!JU8r!JyP;=`<%l!JU8r!KPP;=`<%l!Gr>^!KZ^$i&j(Z!bOY!KSYZ&cZw!KSwx!CWx!^!KS!^!_!JU!_#O!KS#O#P!DR#P#Q!<n#Q#o!KS#o#p!JU#p;'S!KS;'S;=`!LV<%lO!KS>^!LYP;=`<%l!KS>^!L`P;=`<%l!<n=l!Ll`$i&j(Wp!X7`OY!LcYZ&cZr!Lcrs!=ys!P!Lc!P!Q!Mn!Q!^!Lc!^!_# o!_!}!Lc!}#O#%P#O#P!Dy#P#o!Lc#o#p# o#p;'S!Lc;'S;=`#&Y<%lO!Lc=l!Mwl$i&j(Wp!X7`OY(rYZ&cZr(rrs&cs!^(r!^!_)r!_#O(r#O#P&c#P#W(r#W#X!Mn#X#Z(r#Z#[!Mn#[#](r#]#^!Mn#^#a(r#a#b!Mn#b#g(r#g#h!Mn#h#i(r#i#j!Mn#j#k!Mn#k#m(r#m#n!Mn#n#o(r#o#p)r#p;'S(r;'S;=`*a<%lO(r8Q# vZ(Wp!X7`OY# oZr# ors!@cs!P# o!P!Q#!i!Q!}# o!}#O#$R#O#P!Bq#P;'S# o;'S;=`#$y<%lO# o8Q#!pe(Wp!X7`OY)rZr)rs#O)r#P#W)r#W#X#!i#X#Z)r#Z#[#!i#[#])r#]#^#!i#^#a)r#a#b#!i#b#g)r#g#h#!i#h#i)r#i#j#!i#j#k#!i#k#m)r#m#n#!i#n;'S)r;'S;=`*Z<%lO)r8Q#$WX(WpOY#$RZr#$Rrs!Ars#O#$R#O#P!B[#P#Q# o#Q;'S#$R;'S;=`#$s<%lO#$R8Q#$vP;=`<%l#$R8Q#$|P;=`<%l# o=l#%W^$i&j(WpOY#%PYZ&cZr#%Prs!CWs!^#%P!^!_#$R!_#O#%P#O#P!DR#P#Q!Lc#Q#o#%P#o#p#$R#p;'S#%P;'S;=`#&S<%lO#%P=l#&VP;=`<%l#%P=l#&]P;=`<%l!Lc?O#&kn$i&j(Wp(Z!b!X7`OY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#W%Z#W#X#&`#X#Z%Z#Z#[#&`#[#]%Z#]#^#&`#^#a%Z#a#b#&`#b#g%Z#g#h#&`#h#i%Z#i#j#&`#j#k#&`#k#m%Z#m#n#&`#n#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z9d#(r](Wp(Z!b!X7`OY#(iZr#(irs!Grsw#(iwx# ox!P#(i!P!Q#)k!Q!}#(i!}#O#+`#O#P!Bq#P;'S#(i;'S;=`#,`<%lO#(i9d#)th(Wp(Z!b!X7`OY*gZr*grs'}sw*gwx)rx#O*g#P#W*g#W#X#)k#X#Z*g#Z#[#)k#[#]*g#]#^#)k#^#a*g#a#b#)k#b#g*g#g#h#)k#h#i*g#i#j#)k#j#k#)k#k#m*g#m#n#)k#n;'S*g;'S;=`+Z<%lO*g9d#+gZ(Wp(Z!bOY#+`Zr#+`rs!JUsw#+`wx#$Rx#O#+`#O#P!B[#P#Q#(i#Q;'S#+`;'S;=`#,Y<%lO#+`9d#,]P;=`<%l#+`9d#,cP;=`<%l#(i?O#,o`$i&j(Wp(Z!bOY#,fYZ&cZr#,frs!KSsw#,fwx#%Px!^#,f!^!_#+`!_#O#,f#O#P!DR#P#Q!;Z#Q#o#,f#o#p#+`#p;'S#,f;'S;=`#-q<%lO#,f?O#-tP;=`<%l#,f?O#-zP;=`<%l!;Z07[#.[b$i&j(Wp(Z!b(O0/l!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z07[#/o_$i&j(Wp(Z!bT0/lOY#/dYZ&cZr#/drs#0nsw#/dwx#4Ox!^#/d!^!_#5}!_#O#/d#O#P#1p#P#o#/d#o#p#5}#p;'S#/d;'S;=`#6|<%lO#/d06j#0w]$i&j(Z!bT0/lOY#0nYZ&cZw#0nwx#1px!^#0n!^!_#3R!_#O#0n#O#P#1p#P#o#0n#o#p#3R#p;'S#0n;'S;=`#3x<%lO#0n05W#1wX$i&jT0/lOY#1pYZ&cZ!^#1p!^!_#2d!_#o#1p#o#p#2d#p;'S#1p;'S;=`#2{<%lO#1p0/l#2iST0/lOY#2dZ;'S#2d;'S;=`#2u<%lO#2d0/l#2xP;=`<%l#2d05W#3OP;=`<%l#1p01O#3YW(Z!bT0/lOY#3RZw#3Rwx#2dx#O#3R#O#P#2d#P;'S#3R;'S;=`#3r<%lO#3R01O#3uP;=`<%l#3R06j#3{P;=`<%l#0n05x#4X]$i&j(WpT0/lOY#4OYZ&cZr#4Ors#1ps!^#4O!^!_#5Q!_#O#4O#O#P#1p#P#o#4O#o#p#5Q#p;'S#4O;'S;=`#5w<%lO#4O00^#5XW(WpT0/lOY#5QZr#5Qrs#2ds#O#5Q#O#P#2d#P;'S#5Q;'S;=`#5q<%lO#5Q00^#5tP;=`<%l#5Q05x#5zP;=`<%l#4O01p#6WY(Wp(Z!bT0/lOY#5}Zr#5}rs#3Rsw#5}wx#5Qx#O#5}#O#P#2d#P;'S#5};'S;=`#6v<%lO#5}01p#6yP;=`<%l#5}07[#7PP;=`<%l#/d)3h#7ab$i&j$Q(Ch(Wp(Z!b!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;ZAt#8vb$Z#t$i&j(Wp(Z!b!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z'Ad#:Zp$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!3Y!P!Q%Z!Q![#<_![!^%Z!^!_*g!_!g%Z!g!h!4|!h#O%Z#O#P&c#P#R%Z#R#S#<_#S#U%Z#U#V#?i#V#X%Z#X#Y!4|#Y#b%Z#b#c#>_#c#d#Bq#d#l%Z#l#m#Es#m#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#<jk$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!3Y!P!Q%Z!Q![#<_![!^%Z!^!_*g!_!g%Z!g!h!4|!h#O%Z#O#P&c#P#R%Z#R#S#<_#S#X%Z#X#Y!4|#Y#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#>j_$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#?rd$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!R#AQ!R!S#AQ!S!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#AQ#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#A]f$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!R#AQ!R!S#AQ!S!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#AQ#S#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#Bzc$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!Y#DV!Y!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#DV#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#Dbe$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!Y#DV!Y!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#DV#S#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#E|g$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![#Ge![!^%Z!^!_*g!_!c%Z!c!i#Ge!i#O%Z#O#P&c#P#R%Z#R#S#Ge#S#T%Z#T#Z#Ge#Z#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#Gpi$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![#Ge![!^%Z!^!_*g!_!c%Z!c!i#Ge!i#O%Z#O#P&c#P#R%Z#R#S#Ge#S#T%Z#T#Z#Ge#Z#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z*)x#Il_!g$b$i&j$O)Lv(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z)[#Jv_al$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z04f#LS^h#)`#R-<U(Wp(Z!b$n7`OY*gZr*grs'}sw*gwx)rx!P*g!P!Q#MO!Q!^*g!^!_#Mt!_!`$ f!`#O*g#P;'S*g;'S;=`+Z<%lO*g(n#MXX$k&j(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g(El#M}Z#r(Ch(Wp(Z!bOY*gZr*grs'}sw*gwx)rx!_*g!_!`#Np!`#O*g#P;'S*g;'S;=`+Z<%lO*g(El#NyX$Q(Ch(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g(El$ oX#s(Ch(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g*)x$!ga#`*!Y$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`0z!`!a$#l!a#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(K[$#w_#k(Cl$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z*)x$%Vag!*r#s(Ch$f#|$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`$&[!`!a$'f!a#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$&g_#s(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$'qa#r(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`!a$(v!a#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$)R`#r(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(Kd$*`a(r(Ct$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!a%Z!a!b$+e!b#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$+p`$i&j#{(Ch(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z%#`$,}_!|$Ip$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z04f$.X_!S0,v$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(n$/]Z$i&jO!^$0O!^!_$0f!_#i$0O#i#j$0k#j#l$0O#l#m$2^#m#o$0O#o#p$0f#p;'S$0O;'S;=`$4i<%lO$0O(n$0VT_#S$i&jO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c#S$0kO_#S(n$0p[$i&jO!Q&c!Q![$1f![!^&c!_!c&c!c!i$1f!i#T&c#T#Z$1f#Z#o&c#o#p$3|#p;'S&c;'S;=`&w<%lO&c(n$1kZ$i&jO!Q&c!Q![$2^![!^&c!_!c&c!c!i$2^!i#T&c#T#Z$2^#Z#o&c#p;'S&c;'S;=`&w<%lO&c(n$2cZ$i&jO!Q&c!Q![$3U![!^&c!_!c&c!c!i$3U!i#T&c#T#Z$3U#Z#o&c#p;'S&c;'S;=`&w<%lO&c(n$3ZZ$i&jO!Q&c!Q![$0O![!^&c!_!c&c!c!i$0O!i#T&c#T#Z$0O#Z#o&c#p;'S&c;'S;=`&w<%lO&c#S$4PR!Q![$4Y!c!i$4Y#T#Z$4Y#S$4]S!Q![$4Y!c!i$4Y#T#Z$4Y#q#r$0f(n$4lP;=`<%l$0O#1[$4z_!Y#)l$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$6U`#x(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z+;p$7c_$i&j(Wp(Z!b(a+4QOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[$8qk$i&j(Wp(Z!b(T,2j$_#t(e$I[OY%ZYZ&cZr%Zrs&}st%Ztu$8buw%Zwx(rx}%Z}!O$:f!O!Q%Z!Q![$8b![!^%Z!^!_*g!_!c%Z!c!}$8b!}#O%Z#O#P&c#P#R%Z#R#S$8b#S#T%Z#T#o$8b#o#p*g#p$g%Z$g;'S$8b;'S;=`$<l<%lO$8b+d$:qk$i&j(Wp(Z!b$_#tOY%ZYZ&cZr%Zrs&}st%Ztu$:fuw%Zwx(rx}%Z}!O$:f!O!Q%Z!Q![$:f![!^%Z!^!_*g!_!c%Z!c!}$:f!}#O%Z#O#P&c#P#R%Z#R#S$:f#S#T%Z#T#o$:f#o#p*g#p$g%Z$g;'S$:f;'S;=`$<f<%lO$:f+d$<iP;=`<%l$:f07[$<oP;=`<%l$8b#Jf$<{X!_#Hb(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g,#x$=sa(y+JY$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p#q$+e#q;'S%Z;'S;=`+a<%lO%Z)>v$?V_!^(CdvBr$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z?O$@a_!q7`$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[$Aq|$i&j(Wp(Z!b'|0/l$]#t(T,2j(e$I[OX%ZXY+gYZ&cZ[+g[p%Zpq+gqr%Zrs&}st%ZtuEruw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Er![!^%Z!^!_*g!_!c%Z!c!}Er!}#O%Z#O#P&c#P#R%Z#R#SEr#S#T%Z#T#oEr#o#p*g#p$f%Z$f$g+g$g#BYEr#BY#BZ$A`#BZ$ISEr$IS$I_$A`$I_$JTEr$JT$JU$A`$JU$KVEr$KV$KW$A`$KW&FUEr&FU&FV$A`&FV;'SEr;'S;=`I|<%l?HTEr?HT?HU$A`?HUOEr07[$D|k$i&j(Wp(Z!b'}0/l$]#t(T,2j(e$I[OY%ZYZ&cZr%Zrs&}st%ZtuEruw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Er![!^%Z!^!_*g!_!c%Z!c!}Er!}#O%Z#O#P&c#P#R%Z#R#SEr#S#T%Z#T#oEr#o#p*g#p$g%Z$g;'SEr;'S;=`I|<%lOEr",
        tokenizers: [Pt, gt, Ft, vt, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, ut, new Ot("$S~RRtu[#O#Pg#S#T#|~_P#o#pb~gOx~~jVO#i!P#i#j!U#j#l!P#l#m!q#m;'S!P;'S;=`#v<%lO!P~!UO!U~~!XS!Q![!e!c!i!e#T#Z!e#o#p#Z~!hR!Q![!q!c!i!q#T#Z!q~!tR!Q![!}!c!i!}#T#Z!}~#QR!Q![!P!c!i!P#T#Z!P~#^R!Q![#g!c!i#g#T#Z#g~#jS!Q![#g!c!i#g#T#Z#g#q#r!P~#yP;=`<%l!P~$RO(c~~", 141, 340), new Ot("j~RQYZXz{^~^O(Q~~aP!P!Qd~iO(R~~", 25, 323)],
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
          get: tt => yt[tt] || -1
        }, {
          term: 343,
          get: tt => Nt[tt] || -1
        }, {
          term: 95,
          get: tt => wt[tt] || -1
        }],
        tokenPrec: 15201
      });
    var Ht = ht(57347),
      Vt = ht(57322),
      ct = ht(57327),
      zt = ht(57317);
    const Et = [(0, zt.u)("function ${name}(${params}) {\n\t${}\n}", {
        label: "function",
        detail: "definition",
        type: "keyword"
      }), (0, zt.u)("for (let ${index} = 0; ${index} < ${bound}; ${index}++) {\n\t${}\n}", {
        label: "for",
        detail: "loop",
        type: "keyword"
      }), (0, zt.u)("for (let ${name} of ${collection}) {\n\t${}\n}", {
        label: "for",
        detail: "of loop",
        type: "keyword"
      }), (0, zt.u)("do {\n\t${}\n} while (${})", {
        label: "do",
        detail: "loop",
        type: "keyword"
      }), (0, zt.u)("while (${}) {\n\t${}\n}", {
        label: "while",
        detail: "loop",
        type: "keyword"
      }), (0, zt.u)("try {\n\t${}\n} catch (${error}) {\n\t${}\n}", {
        label: "try",
        detail: "/ catch block",
        type: "keyword"
      }), (0, zt.u)("if (${}) {\n\t${}\n}", {
        label: "if",
        detail: "block",
        type: "keyword"
      }), (0, zt.u)("if (${}) {\n\t${}\n} else {\n\t${}\n}", {
        label: "if",
        detail: "/ else block",
        type: "keyword"
      }), (0, zt.u)("class ${name} {\n\tconstructor(${params}) {\n\t\t${}\n\t}\n}", {
        label: "class",
        detail: "definition",
        type: "keyword"
      }), (0, zt.u)('import {${names}} from "${module}"\n${}', {
        label: "import",
        detail: "named",
        type: "keyword"
      }), (0, zt.u)('import ${name} from "${module}"\n${}', {
        label: "import",
        detail: "default",
        type: "keyword"
      })],
      St = Et.concat([(0, zt.u)("interface ${name} {\n\t${}\n}", {
        label: "interface",
        detail: "definition",
        type: "keyword"
      }), (0, zt.u)("type ${name} = ${type}", {
        label: "type",
        detail: "definition",
        type: "keyword"
      }), (0, zt.u)("enum ${name} {\n\t${}\n}", {
        label: "enum",
        detail: "definition",
        type: "keyword"
      })]),
      Jt = new Lt.q,
      tp = new Set(["Script", "Block", "FunctionExpression", "FunctionDeclaration", "ArrowFunction", "MethodDeclaration", "ForStatement"]);

    function pp(tt) {
      return (pt, ht) => {
        let Lt = pt.node.getChild("VariableDefinition");
        return Lt && ht(Lt, tt), !0
      }
    }
    const hp = ["FunctionDeclaration"],
      Lp = {
        FunctionDeclaration: pp("function"),
        ClassDeclaration: pp("class"),
        ClassExpression: () => !0,
        EnumDeclaration: pp("constant"),
        TypeAliasDeclaration: pp("type"),
        NamespaceDeclaration: pp("namespace"),
        VariableDefinition(tt, pt) {
          tt.matchContext(hp) || pt(tt, "variable")
        },
        TypeDefinition(tt, pt) {
          pt(tt, "type")
        },
        __proto__: null
      };

    function Rp(tt, pt) {
      let ht = Jt.get(pt);
      if (ht) return ht;
      let Rt = [],
        At = !0;

      function bt(pt, ht) {
        let Lt = tt.sliceString(pt.from, pt.to);
        Rt.push({
          label: Lt,
          type: ht
        })
      }
      return pt.cursor(Lt.f.IncludeAnonymous).iterate((pt => {
        if (At) At = !1;
        else if (pt.name) {
          let tt = Lp[pt.name];
          if (tt && tt(pt, bt) || tp.has(pt.name)) return !1
        } else if (pt.to - pt.from > 8192) {
          for (let ht of Rp(tt, pt.node)) Rt.push(ht);
          return !1
        }
      })), Jt.set(pt, Rt), Rt
    }
    const Ap = /^[\w$\xa1-\uffff][\w$\d\xa1-\uffff]*$/,
      bp = ["TemplateString", "String", "RegExp", "LineComment", "BlockComment", "VariableDefinition", "TypeDefinition", "Label", "PropertyDefinition", "PropertyName", "PrivatePropertyDefinition", "PrivatePropertyName", "JSXText", "JSXAttributeValue", "JSXOpenTag", "JSXCloseTag", "JSXSelfClosingTag", ".", "?."];

    function Up(tt) {
      let pt = (0, Ht.qb)(tt.state).resolveInner(tt.pos, -1);
      if (bp.indexOf(pt.name) > -1) return null;
      let ht = "VariableName" == pt.name || pt.to - pt.from < 20 && Ap.test(tt.state.sliceDoc(pt.from, pt.to));
      if (!ht && !tt.explicit) return null;
      let Lt = [];
      for (let Rt = pt; Rt; Rt = Rt.parent) tp.has(Rt.name) && (Lt = Lt.concat(Rp(tt.state.doc, Rt)));
      return {
        options: Lt,
        from: ht ? pt.from : tt.pos,
        validFor: Ap
      }
    }
    const Gp = Ht.k.define({
        name: "javascript",
        parser: xt.configure({
          props: [Ht.W.add({
            IfStatement: (0, Ht.u)({
              except: /^\s*({|else\b)/
            }),
            TryStatement: (0, Ht.u)({
              except: /^\s*({|catch\b|finally\b)/
            }),
            LabeledStatement: Ht.B,
            SwitchBody: tt => {
              let pt = tt.textAfter,
                ht = /^\s*\}/.test(pt),
                Lt = /^\s*(case|default)\b/.test(pt);
              return tt.baseIndent + (ht ? 0 : Lt ? 1 : 2) * tt.unit
            },
            Block: (0, Ht.z)({
              closing: "}"
            }),
            ArrowFunction: tt => tt.baseIndent + tt.unit,
            "TemplateString BlockComment": () => null,
            "Statement Property": (0, Ht.u)({
              except: /^\s*{/
            }),
            JSXElement(tt) {
              let pt = /^\s*<\//.test(tt.textAfter);
              return tt.lineIndent(tt.node.from) + (pt ? 0 : tt.unit)
            },
            JSXEscape(tt) {
              let pt = /\s*\}/.test(tt.textAfter);
              return tt.lineIndent(tt.node.from) + (pt ? 0 : tt.unit)
            },
            "JSXOpenTag JSXSelfClosingTag": tt => tt.column(tt.node.from) + tt.unit
          }), Ht.K.add({
            "Block ClassBody SwitchBody EnumBody ObjectExpression ArrayExpression ObjectType": Ht.G,
            BlockComment: tt => ({
              from: tt.from + 2,
              to: tt.to - 2
            }),
            JSXElement(tt) {
              let pt = tt.firstChild;
              if (!pt || "JSXSelfClosingTag" == pt.name) return null;
              let ht = tt.lastChild;
              return {
                from: pt.to,
                to: ht.type.isError ? tt.to : ht.from
              }
            },
            "JSXSelfClosingTag JSXOpenTag"(tt) {
              var pt;
              let ht = null === (pt = tt.firstChild) || void 0 === pt ? void 0 : pt.nextSibling,
                Lt = tt.lastChild;
              return !ht || ht.type.isError ? null : {
                from: ht.to,
                to: Lt.type.isError ? tt.to : Lt.from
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
      ep = {
        test: tt => /^JSX/.test(tt.name),
        facet: (0, Ht.y)({
          commentTokens: {
            block: {
              open: "{/*",
              close: "*/}"
            }
          }
        })
      },
      kp = Gp.configure({
        dialect: "ts"
      }, "typescript"),
      mp = Gp.configure({
        dialect: "jsx",
        props: [Ht.ib.add((tt => tt.isTop ? [ep] : void 0))]
      }),
      Tp = Gp.configure({
        dialect: "jsx ts",
        props: [Ht.ib.add((tt => tt.isTop ? [ep] : void 0))]
      }, "typescript");
    let Op = tt => ({
      label: tt,
      type: "keyword"
    });
    const rp = "break case const continue default delete export extends false finally in instanceof let new return static super switch this throw true typeof var yield".split(" ").map(Op),
      fp = rp.concat(["declare", "implements", "private", "protected", "public"].map(Op));

    function Kp() {
      let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        pt = tt.jsx ? tt.typescript ? Tp : mp : tt.typescript ? kp : Gp,
        ht = tt.typescript ? St.concat(fp) : Et.concat(rp);
      return new Ht.n(pt, [Gp.data.of({
        autocomplete: (0, zt.s)(bp, (0, zt.m)(ht))
      }), Gp.data.of({
        autocomplete: Up
      }), tt.jsx ? op : []])
    }

    function ip(tt, pt) {
      let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : tt.length;
      for (let Lt = null === pt || void 0 === pt ? void 0 : pt.firstChild; Lt; Lt = Lt.nextSibling)
        if ("JSXIdentifier" == Lt.name || "JSXBuiltin" == Lt.name || "JSXNamespacedName" == Lt.name || "JSXMemberExpression" == Lt.name) return tt.sliceString(Lt.from, Math.min(Lt.to, ht));
      return ""
    }
    const qp = "object" == typeof navigator && /Android\b/.test(navigator.userAgent),
      op = ct.g.inputHandler.of(((tt, pt, ht, Lt, Rt) => {
        if ((qp ? tt.composing : tt.compositionStarted) || tt.state.readOnly || pt != ht || ">" != Lt && "/" != Lt || !Gp.isActiveAt(tt.state, pt, -1)) return !1;
        let At = Rt(),
          {
            state: bt
          } = At,
          Ut = bt.changeByRange((tt => {
            var pt;
            let ht, {
                head: Rt
              } = tt,
              At = (0, Ht.qb)(bt).resolveInner(Rt - 1, -1);
            if ("JSXStartTag" == At.name && (At = At.parent), bt.doc.sliceString(Rt - 1, Rt) != Lt || "JSXAttributeValue" == At.name && At.to > Rt);
            else {
              if (">" == Lt && "JSXFragmentTag" == At.name) return {
                range: tt,
                changes: {
                  from: Rt,
                  insert: "</>"
                }
              };
              if ("/" == Lt && "JSXStartCloseTag" == At.name) {
                let tt = At.parent,
                  Lt = tt.parent;
                if (Lt && tt.from == Rt - 2 && ((ht = ip(bt.doc, Lt.firstChild, Rt)) || "JSXFragmentTag" == (null === (pt = Lt.firstChild) || void 0 === pt ? void 0 : pt.name))) {
                  let tt = `${ht}>`;
                  return {
                    range: Vt.n.cursor(Rt + tt.length, -1),
                    changes: {
                      from: Rt,
                      insert: tt
                    }
                  }
                }
              } else if (">" == Lt) {
                let pt = function(tt) {
                  for (;;) {
                    if ("JSXOpenTag" == tt.name || "JSXSelfClosingTag" == tt.name || "JSXFragmentTag" == tt.name) return tt;
                    if ("JSXEscape" == tt.name || !tt.parent) return null;
                    tt = tt.parent
                  }
                }(At);
                if (pt && "JSXOpenTag" == pt.name && !/^\/?>|^<\//.test(bt.doc.sliceString(Rt, Rt + 2)) && (ht = ip(bt.doc, pt, Rt))) return {
                  range: tt,
                  changes: {
                    from: Rt,
                    insert: `</${ht}>`
                  }
                }
              }
            }
            return {
              range: tt
            }
          }));
        return !Ut.changes.empty && (tt.dispatch([At, bt.update(Ut, {
          userEvent: "input.complete",
          scrollIntoView: !0
        })]), !0)
      }))
  },
  57347: (tt, pt, ht) => {
    ht.d(pt, {
      $: () => dt,
      B: () => wt,
      D: () => op,
      G: () => Et,
      H: () => kp,
      K: () => zt,
      L: () => it,
      P: () => st,
      S: () => Wt,
      W: () => Pt,
      X: () => Vt,
      d: () => Qp,
      db: () => Xt,
      h: () => ut,
      hb: () => xp,
      ib: () => mt,
      jb: () => Mp,
      k: () => rt,
      n: () => jt,
      nb: () => Kt,
      qb: () => ft,
      r: () => Zp,
      u: () => xt,
      x: () => lp,
      y: () => kt,
      z: () => yt
    });
    var Lt, Rt = ht(57355),
      At = ht(57322),
      bt = ht(57327),
      Ut = ht(57364),
      Gt = ht(57330);
    const et = new Rt.j;

    function kt(tt) {
      return At.r.define({
        combine: tt ? pt => pt.concat(tt) : void 0
      })
    }
    const mt = new Rt.j;
    class Tt {
      constructor(tt, pt) {
        let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [],
          Lt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
        this.data = tt, this.name = Lt, At.q.prototype.hasOwnProperty("tree") || Object.defineProperty(At.q.prototype, "tree", {
          get() {
            return ft(this)
          }
        }), this.parser = pt, this.extension = [Ct.of(this), At.q.languageData.of(((tt, pt, ht) => {
          let Lt = Ot(tt, pt, ht),
            Rt = Lt.type.prop(et);
          if (!Rt) return [];
          let At = tt.facet(Rt),
            bt = Lt.type.prop(mt);
          if (bt) {
            let Rt = Lt.resolve(pt - Lt.from, ht);
            for (let pt of bt)
              if (pt.test(Rt, tt)) {
                let ht = tt.facet(pt.facet);
                return "replace" == pt.type ? ht : ht.concat(At)
              }
          }
          return At
        }))].concat(ht)
      }
      isActiveAt(tt, pt) {
        return Ot(tt, pt, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1).type.prop(et) == this.data
      }
      findRegions(tt) {
        let pt = tt.facet(Ct);
        if ((null === pt || void 0 === pt ? void 0 : pt.data) == this.data) return [{
          from: 0,
          to: tt.doc.length
        }];
        if (!pt || !pt.allowsNesting) return [];
        let ht = [],
          Lt = (tt, pt) => {
            if (tt.prop(et) == this.data) return void ht.push({
              from: pt,
              to: pt + tt.length
            });
            let At = tt.prop(Rt.j.mounted);
            if (At) {
              if (At.tree.prop(et) == this.data) {
                if (At.overlay)
                  for (let tt of At.overlay) ht.push({
                    from: tt.from + pt,
                    to: tt.to + pt
                  });
                else ht.push({
                  from: pt,
                  to: pt + tt.length
                });
                return
              }
              if (At.overlay) {
                let tt = ht.length;
                if (Lt(At.tree, At.overlay[0].from + pt), ht.length > tt) return
              }
            }
            for (let ht = 0; ht < tt.children.length; ht++) {
              let At = tt.children[ht];
              At instanceof Rt.v && Lt(At, tt.positions[ht] + pt)
            }
          };
        return Lt(ft(tt), 0), ht
      }
      get allowsNesting() {
        return !0
      }
    }

    function Ot(tt, pt, ht) {
      let Lt = tt.facet(Ct),
        At = ft(tt).topNode;
      if (!Lt || Lt.allowsNesting)
        for (let bt = At; bt; bt = bt.enter(pt, ht, Rt.f.ExcludeBuffers | Rt.f.EnterBracketed)) bt.type.isTop && (At = bt);
      return At
    }
    Tt.setState = At.H.define();
    class rt extends Tt {
      constructor(tt, pt, ht) {
        super(tt, pt, [], ht), this.parser = pt
      }
      static define(tt) {
        let pt = kt(tt.languageData);
        return new rt(pt, tt.parser.configure({
          props: [et.add((tt => tt.isTop ? pt : void 0))]
        }), tt.name)
      }
      configure(tt, pt) {
        return new rt(this.data, this.parser.configure(tt), pt || this.name)
      }
      get allowsNesting() {
        return this.parser.hasWrappers()
      }
    }

    function ft(tt) {
      let pt = tt.field(Tt.state, !1);
      return pt ? pt.tree : Rt.v.empty
    }

    function Kt(tt) {
      let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : tt.doc.length;
      var ht;
      return (null === (ht = tt.field(Tt.state, !1)) || void 0 === ht ? void 0 : ht.context.isDone(pt)) || !1
    }

    function it(tt) {
      let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : tt.viewport.to,
        ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 100,
        Lt = function(tt, pt) {
          let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 50;
          var Lt;
          let Rt = null === (Lt = tt.field(Tt.state, !1)) || void 0 === Lt ? void 0 : Lt.context;
          if (!Rt) return null;
          let At = Rt.viewport;
          Rt.updateViewport({
            from: 0,
            to: pt
          });
          let bt = Rt.isDone(pt) || Rt.work(ht, pt) ? Rt.tree : null;
          return Rt.updateViewport(At), bt
        }(tt.state, pt, ht);
      return Lt != ft(tt.state) && tt.dispatch({}), !!Lt
    }
    class qt {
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
      read(tt, pt) {
        let ht = this.cursorPos - this.string.length;
        return tt < ht || pt >= this.cursorPos ? this.doc.sliceString(tt, pt) : this.string.slice(tt - ht, pt - ht)
      }
    }
    let ot = null;
    class It {
      constructor(tt, pt) {
        let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [],
          Lt = arguments.length > 3 ? arguments[3] : void 0,
          Rt = arguments.length > 4 ? arguments[4] : void 0,
          At = arguments.length > 5 ? arguments[5] : void 0,
          bt = arguments.length > 6 ? arguments[6] : void 0,
          Ut = arguments.length > 7 ? arguments[7] : void 0;
        this.parser = tt, this.state = pt, this.fragments = ht, this.tree = Lt, this.treeLen = Rt, this.viewport = At, this.skipped = bt, this.scheduleOn = Ut, this.parse = null, this.tempSkipped = []
      }
      static create(tt, pt, ht) {
        return new It(tt, pt, [], Rt.v.empty, 0, ht, [], null)
      }
      startParse() {
        return this.parser.startParse(new qt(this.state.doc), this.fragments)
      }
      work(tt, pt) {
        return null != pt && pt >= this.state.doc.length && (pt = void 0), this.tree != Rt.v.empty && this.isDone(null !== pt && void 0 !== pt ? pt : this.state.doc.length) ? (this.takeTree(), !0) : this.withContext((() => {
          var ht;
          if ("number" == typeof tt) {
            let pt = Date.now() + tt;
            tt = () => Date.now() > pt
          }
          for (this.parse || (this.parse = this.startParse()), null != pt && (null == this.parse.stoppedAt || this.parse.stoppedAt > pt) && pt < this.state.doc.length && this.parse.stopAt(pt);;) {
            let Lt = this.parse.advance();
            if (Lt) {
              if (this.fragments = this.withoutTempSkipped(Rt.t.addTree(Lt, this.fragments, null != this.parse.stoppedAt)), this.treeLen = null !== (ht = this.parse.stoppedAt) && void 0 !== ht ? ht : this.state.doc.length, this.tree = Lt, this.parse = null, !(this.treeLen < (null !== pt && void 0 !== pt ? pt : this.state.doc.length))) return !0;
              this.parse = this.startParse()
            }
            if (tt()) return !1
          }
        }))
      }
      takeTree() {
        let tt, pt;
        this.parse && (tt = this.parse.parsedPos) >= this.treeLen && ((null == this.parse.stoppedAt || this.parse.stoppedAt > tt) && this.parse.stopAt(tt), this.withContext((() => {
          for (; !(pt = this.parse.advance()););
        })), this.treeLen = tt, this.tree = pt, this.fragments = this.withoutTempSkipped(Rt.t.addTree(this.tree, this.fragments, !0)), this.parse = null)
      }
      withContext(tt) {
        let pt = ot;
        ot = this;
        try {
          return tt()
        } finally {
          ot = pt
        }
      }
      withoutTempSkipped(tt) {
        for (let pt; pt = this.tempSkipped.pop();) tt = Qt(tt, pt.from, pt.to);
        return tt
      }
      changes(tt, pt) {
        let {
          fragments: ht,
          tree: Lt,
          treeLen: At,
          viewport: bt,
          skipped: Ut
        } = this;
        if (this.takeTree(), !tt.empty) {
          let pt = [];
          if (tt.iterChangedRanges(((tt, ht, Lt, Rt) => pt.push({
              fromA: tt,
              toA: ht,
              fromB: Lt,
              toB: Rt
            }))), ht = Rt.t.applyChanges(ht, pt), Lt = Rt.v.empty, At = 0, bt = {
              from: tt.mapPos(bt.from, -1),
              to: tt.mapPos(bt.to, 1)
            }, this.skipped.length) {
            Ut = [];
            for (let pt of this.skipped) {
              let ht = tt.mapPos(pt.from, 1),
                Lt = tt.mapPos(pt.to, -1);
              ht < Lt && Ut.push({
                from: ht,
                to: Lt
              })
            }
          }
        }
        return new It(this.parser, pt, ht, Lt, At, bt, Ut, this.scheduleOn)
      }
      updateViewport(tt) {
        if (this.viewport.from == tt.from && this.viewport.to == tt.to) return !1;
        this.viewport = tt;
        let pt = this.skipped.length;
        for (let ht = 0; ht < this.skipped.length; ht++) {
          let {
            from: pt,
            to: Lt
          } = this.skipped[ht];
          pt < tt.to && Lt > tt.from && (this.fragments = Qt(this.fragments, pt, Lt), this.skipped.splice(ht--, 1))
        }
        return !(this.skipped.length >= pt) && (this.reset(), !0)
      }
      reset() {
        this.parse && (this.takeTree(), this.parse = null)
      }
      skipUntilInView(tt, pt) {
        this.skipped.push({
          from: tt,
          to: pt
        })
      }
      static getSkippingParser(tt) {
        return new class extends Rt.s {
          createParse(pt, ht, Lt) {
            let At = Lt[0].from,
              bt = Lt[Lt.length - 1].to;
            return {
              parsedPos: At,
              advance() {
                let pt = ot;
                if (pt) {
                  for (let tt of Lt) pt.tempSkipped.push(tt);
                  tt && (pt.scheduleOn = pt.scheduleOn ? Promise.all([pt.scheduleOn, tt]) : tt)
                }
                return this.parsedPos = bt, new Rt.v(Rt.p.none, [], [], bt - At)
              },
              stoppedAt: null,
              stopAt() {}
            }
          }
        }
      }
      isDone(tt) {
        tt = Math.min(tt, this.state.doc.length);
        let pt = this.fragments;
        return this.treeLen >= tt && pt.length && 0 == pt[0].from && pt[0].to >= tt
      }
      static get() {
        return ot
      }
    }

    function Qt(tt, pt, ht) {
      return Rt.t.applyChanges(tt, [{
        fromA: pt,
        toA: ht,
        fromB: pt,
        toB: ht
      }])
    }
    class Yt {
      constructor(tt) {
        this.context = tt, this.tree = tt.tree
      }
      apply(tt) {
        if (!tt.docChanged && this.tree == this.context.tree) return this;
        let pt = this.context.changes(tt.changes, tt.state),
          ht = this.context.treeLen == tt.startState.doc.length ? void 0 : Math.max(tt.changes.mapPos(this.context.treeLen), pt.viewport.to);
        return pt.work(20, ht) || pt.takeTree(), new Yt(pt)
      }
      static init(tt) {
        let pt = Math.min(3e3, tt.doc.length),
          ht = It.create(tt.facet(Ct).parser, tt, {
            from: 0,
            to: pt
          });
        return ht.work(20, pt) || ht.takeTree(), new Yt(ht)
      }
    }
    Tt.state = At.K.define({
      create: Yt.init,
      update(tt, pt) {
        for (let ht of pt.effects)
          if (ht.is(Tt.setState)) return ht.value;
        return pt.startState.facet(Ct) != pt.state.facet(Ct) ? Yt.init(pt.state) : tt.apply(pt)
      }
    });
    let Bt = tt => {
      let pt = setTimeout((() => tt()), 500);
      return () => clearTimeout(pt)
    };
    "undefined" != typeof requestIdleCallback && (Bt = tt => {
      let pt = -1,
        ht = setTimeout((() => {
          pt = requestIdleCallback(tt, {
            timeout: 400
          })
        }), 100);
      return () => pt < 0 ? clearTimeout(ht) : cancelIdleCallback(pt)
    });
    const Dt = "undefined" != typeof navigator && (null === (Lt = navigator.scheduling) || void 0 === Lt ? void 0 : Lt.isInputPending) ? () => navigator.scheduling.isInputPending() : null,
      Mt = bt.l.fromClass(class {
        constructor(tt) {
          this.view = tt, this.working = null, this.workScheduled = 0, this.chunkEnd = -1, this.chunkBudget = -1, this.work = this.work.bind(this), this.scheduleWork()
        }
        update(tt) {
          let pt = this.view.state.field(Tt.state).context;
          (pt.updateViewport(tt.view.viewport) || this.view.viewport.to > pt.treeLen) && this.scheduleWork(), (tt.docChanged || tt.selectionSet) && (this.view.hasFocus && (this.chunkBudget += 50), this.scheduleWork()), this.checkAsyncSchedule(pt)
        }
        scheduleWork() {
          if (this.working) return;
          let {
            state: tt
          } = this.view, pt = tt.field(Tt.state);
          pt.tree == pt.context.tree && pt.context.isDone(tt.doc.length) || (this.working = Bt(this.work))
        }
        work(tt) {
          this.working = null;
          let pt = Date.now();
          if (this.chunkEnd < pt && (this.chunkEnd < 0 || this.view.hasFocus) && (this.chunkEnd = pt + 3e4, this.chunkBudget = 3e3), this.chunkBudget <= 0) return;
          let {
            state: ht,
            viewport: {
              to: Lt
            }
          } = this.view, Rt = ht.field(Tt.state);
          if (Rt.tree == Rt.context.tree && Rt.context.isDone(Lt + 1e5)) return;
          let At = Date.now() + Math.min(this.chunkBudget, 100, tt && !Dt ? Math.max(25, tt.timeRemaining() - 5) : 1e9),
            bt = Rt.context.treeLen < Lt && ht.doc.length > Lt + 1e3,
            Ut = Rt.context.work((() => Dt && Dt() || Date.now() > At), Lt + (bt ? 0 : 1e5));
          this.chunkBudget -= Date.now() - pt, (Ut || this.chunkBudget <= 0) && (Rt.context.takeTree(), this.view.dispatch({
            effects: Tt.setState.of(new Yt(Rt.context))
          })), this.chunkBudget > 0 && (!Ut || bt) && this.scheduleWork(), this.checkAsyncSchedule(Rt.context)
        }
        checkAsyncSchedule(tt) {
          tt.scheduleOn && (this.workScheduled++, tt.scheduleOn.then((() => this.scheduleWork())).catch((tt => (0, bt.X)(this.view.state, tt))).then((() => this.workScheduled--)), tt.scheduleOn = null)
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
      Ct = At.r.define({
        combine: tt => tt.length ? tt[0] : null,
        enables: tt => [Tt.state, Mt, bt.g.contentAttributes.compute([tt], (pt => {
          let ht = pt.facet(tt);
          return ht && ht.name ? {
            "data-language": ht.name
          } : {}
        }))]
      });
    class jt {
      constructor(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        this.language = tt, this.support = pt, this.extension = [tt, pt]
      }
    }
    const lt = At.r.define(),
      Xt = At.r.define({
        combine: tt => {
          if (!tt.length) return "  ";
          let pt = tt[0];
          if (!pt || /\S/.test(pt) || Array.from(pt).some((tt => tt != pt[0]))) throw new Error("Invalid indent unit: " + JSON.stringify(tt[0]));
          return pt
        }
      });

    function st(tt) {
      let pt = tt.facet(Xt);
      return 9 == pt.charCodeAt(0) ? tt.tabSize * pt.length : pt.length
    }

    function dt(tt, pt) {
      let ht = "",
        Lt = tt.tabSize,
        Rt = tt.facet(Xt)[0];
      if ("\t" == Rt) {
        for (; pt >= Lt;) ht += "\t", pt -= Lt;
        Rt = " "
      }
      for (let At = 0; At < pt; At++) ht += Rt;
      return ht
    }

    function Wt(tt, pt) {
      tt instanceof At.q && (tt = new ut(tt));
      for (let Lt of tt.state.facet(lt)) {
        let ht = Lt(tt, pt);
        if (void 0 !== ht) return ht
      }
      let ht = ft(tt.state);
      return ht.length >= pt ? function(tt, pt, ht) {
        let Lt = pt.resolveStack(ht),
          Rt = pt.resolveInner(ht, -1).resolve(ht, 0).enterUnfinishedNodesBefore(ht);
        if (Rt != Lt.node) {
          let tt = [];
          for (let pt = Rt; pt && !(pt.from < Lt.node.from || pt.to > Lt.node.to || pt.from == Lt.node.from && pt.type == Lt.node.type); pt = pt.parent) tt.push(pt);
          for (let pt = tt.length - 1; pt >= 0; pt--) Lt = {
            node: tt[pt],
            next: Lt
          }
        }
        return gt(Lt, tt, ht)
      }(tt, ht, pt) : null
    }
    class ut {
      constructor(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.state = tt, this.options = pt, this.unit = st(tt)
      }
      lineAt(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          ht = this.state.doc.lineAt(tt),
          {
            simulateBreak: Lt,
            simulateDoubleBreak: Rt
          } = this.options;
        return null != Lt && Lt >= ht.from && Lt <= ht.to ? Rt && Lt == tt ? {
          text: "",
          from: tt
        } : (pt < 0 ? Lt < tt : Lt <= tt) ? {
          text: ht.text.slice(Lt - ht.from),
          from: Lt
        } : {
          text: ht.text.slice(0, Lt - ht.from),
          from: ht.from
        } : ht
      }
      textAfterPos(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        if (this.options.simulateDoubleBreak && tt == this.options.simulateBreak) return "";
        let {
          text: ht,
          from: Lt
        } = this.lineAt(tt, pt);
        return ht.slice(tt - Lt, Math.min(ht.length, tt + 100 - Lt))
      }
      column(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          {
            text: ht,
            from: Lt
          } = this.lineAt(tt, pt),
          Rt = this.countColumn(ht, tt - Lt),
          At = this.options.overrideIndentation ? this.options.overrideIndentation(Lt) : -1;
        return At > -1 && (Rt += At - this.countColumn(ht, ht.search(/\S|$/))), Rt
      }
      countColumn(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : tt.length;
        return (0, At.Y)(tt, this.state.tabSize, pt)
      }
      lineIndent(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          {
            text: ht,
            from: Lt
          } = this.lineAt(tt, pt),
          Rt = this.options.overrideIndentation;
        if (Rt) {
          let tt = Rt(Lt);
          if (tt > -1) return tt
        }
        return this.countColumn(ht, ht.search(/\S|$/))
      }
      get simulatedBreak() {
        return this.options.simulateBreak || null
      }
    }
    const Pt = new Rt.j;

    function gt(tt, pt, ht) {
      for (let Lt = tt; Lt; Lt = Lt.next) {
        let tt = Ft(Lt.node);
        if (tt) return tt(vt.create(pt, ht, Lt))
      }
      return 0
    }

    function Ft(tt) {
      let pt = tt.type.prop(Pt);
      if (pt) return pt;
      let ht, Lt = tt.firstChild;
      if (Lt && (ht = Lt.type.prop(Rt.j.closedBy))) {
        let pt = tt.lastChild,
          Lt = pt && ht.indexOf(pt.name) > -1;
        return tt => Nt(tt, !0, 1, void 0, Lt && ! function(tt) {
          return tt.pos == tt.options.simulateBreak && tt.options.simulateDoubleBreak
        }(tt) ? pt.from : void 0)
      }
      return null == tt.parent ? nt : null
    }

    function nt() {
      return 0
    }
    class vt extends ut {
      constructor(tt, pt, ht) {
        super(tt.state, tt.options), this.base = tt, this.pos = pt, this.context = ht
      }
      get node() {
        return this.context.node
      }
      static create(tt, pt, ht) {
        return new vt(tt, pt, ht)
      }
      get textAfter() {
        return this.textAfterPos(this.pos)
      }
      get baseIndent() {
        return this.baseIndentFor(this.node)
      }
      baseIndentFor(tt) {
        let pt = this.state.doc.lineAt(tt.from);
        for (;;) {
          let ht = tt.resolve(pt.from);
          for (; ht.parent && ht.parent.from == ht.from;) ht = ht.parent;
          if (Zt(ht, tt)) break;
          pt = this.state.doc.lineAt(ht.from)
        }
        return this.lineIndent(pt.from)
      }
      continue () {
        return gt(this.context.next, this.base, this.pos)
      }
    }

    function Zt(tt, pt) {
      for (let ht = pt; ht; ht = ht.parent)
        if (tt == ht) return !0;
      return !1
    }

    function yt(tt) {
      let {
        closing: pt,
        align: ht = !0,
        units: Lt = 1
      } = tt;
      return tt => Nt(tt, ht, Lt, pt)
    }

    function Nt(tt, pt, ht, Lt, Rt) {
      let At = tt.textAfter,
        bt = At.match(/^\s*/)[0].length,
        Ut = Lt && At.slice(bt, bt + Lt.length) == Lt || Rt == tt.pos + bt,
        Gt = pt ? function(tt) {
          let pt = tt.node,
            ht = pt.childAfter(pt.from),
            Lt = pt.lastChild;
          if (!ht) return null;
          let Rt = tt.options.simulateBreak,
            At = tt.state.doc.lineAt(ht.from),
            bt = null == Rt || Rt <= At.from ? At.to : Math.min(At.to, Rt);
          for (let Ut = ht.to;;) {
            let tt = pt.childAfter(Ut);
            if (!tt || tt == Lt) return null;
            if (!tt.type.isSkipped) {
              if (tt.from >= bt) return null;
              let pt = /^ */.exec(At.text.slice(ht.to - At.from))[0].length;
              return {
                from: ht.from,
                to: ht.to + pt
              }
            }
            Ut = tt.to
          }
        }(tt) : null;
      return Gt ? Ut ? tt.column(Gt.from) : tt.column(Gt.to) : tt.baseIndent + (Ut ? 0 : tt.unit * ht)
    }
    const wt = tt => tt.baseIndent;

    function xt() {
      let {
        except: tt,
        units: pt = 1
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return ht => {
        let Lt = tt && tt.test(ht.textAfter);
        return ht.baseIndent + (Lt ? 0 : pt * ht.unit)
      }
    }
    const Ht = 200;

    function Vt() {
      return At.q.transactionFilter.of((tt => {
        if (!tt.docChanged || !tt.isUserEvent("input.type") && !tt.isUserEvent("input.complete")) return tt;
        let pt = tt.startState.languageDataAt("indentOnInput", tt.startState.selection.main.head);
        if (!pt.length) return tt;
        let ht = tt.newDoc,
          {
            head: Lt
          } = tt.newSelection.main,
          Rt = ht.lineAt(Lt);
        if (Lt > Rt.from + Ht) return tt;
        let At = ht.sliceString(Rt.from, Lt);
        if (!pt.some((tt => tt.test(At)))) return tt;
        let {
          state: bt
        } = tt, Ut = -1, Gt = [];
        for (let {
            head: et
          }
          of bt.selection.CK) {
          let tt = bt.doc.lineAt(et);
          if (tt.from == Ut) continue;
          Ut = tt.from;
          let pt = Wt(bt, tt.from);
          if (null == pt) continue;
          let ht = /^\s*/.exec(tt.text)[0],
            Lt = dt(bt, pt);
          ht != Lt && Gt.push({
            from: tt.from,
            to: tt.from + ht.length,
            insert: Lt
          })
        }
        return Gt.length ? [tt, {
          changes: Gt,
          sequential: !0
        }] : tt
      }))
    }
    const ct = At.r.define(),
      zt = new Rt.j;

    function Et(tt) {
      let pt = tt.firstChild,
        ht = tt.lastChild;
      return pt && pt.to < ht.from ? {
        from: pt.to,
        to: ht.type.isError ? tt.to : ht.from
      } : null
    }

    function St(tt) {
      let pt = tt.lastChild;
      return pt && pt.to == tt.to && pt.type.isError
    }

    function Jt(tt, pt, ht) {
      for (let Lt of tt.facet(ct)) {
        let Rt = Lt(tt, pt, ht);
        if (Rt) return Rt
      }
      return function(tt, pt, ht) {
        let Lt = ft(tt);
        if (Lt.length < ht) return null;
        let Rt = null;
        for (let At = Lt.resolveStack(ht, 1); At; At = At.next) {
          let bt = At.node;
          if (bt.to <= ht || bt.from > ht) continue;
          if (Rt && bt.from < pt) break;
          let Ut = bt.type.prop(zt);
          if (Ut && (bt.to < Lt.length - 50 || Lt.length == tt.doc.length || !St(bt))) {
            let Lt = Ut(bt, tt);
            Lt && Lt.from <= ht && Lt.from >= pt && Lt.to > ht && (Rt = Lt)
          }
        }
        return Rt
      }(tt, pt, ht)
    }

    function tp(tt, pt) {
      let ht = pt.mapPos(tt.from, 1),
        Lt = pt.mapPos(tt.to, -1);
      return ht >= Lt ? void 0 : {
        from: ht,
        to: Lt
      }
    }
    const pp = At.H.define({
        map: tp
      }),
      hp = At.H.define({
        map: tp
      });

    function Lp(tt) {
      let pt = [];
      for (let {
          head: ht
        }
        of tt.state.selection.CK) pt.some((tt => tt.from <= ht && tt.to >= ht)) || pt.push(tt.lineBlockAt(ht));
      return pt
    }
    const Rp = At.K.define({
      create: () => bt.c.none,
      update(tt, pt) {
        pt.isUserEvent("delete") && pt.changes.iterChangedRanges(((pt, ht) => tt = Ap(tt, pt, ht))), tt = tt.map(pt.changes);
        for (let ht of pt.effects)
          if (ht.is(pp) && !Up(tt, ht.value.from, ht.value.to)) {
            let {
              preparePlaceholder: Lt
            } = pt.state.facet(Tp), Rt = Lt ? bt.c.replace({
              widget: new Kp(Lt(pt.state, ht.value))
            }) : fp;
            tt = tt.update({
              add: [Rt.range(ht.value.from, ht.value.to)]
            })
          } else ht.is(hp) && (tt = tt.update({
            filter: (tt, pt) => ht.value.from != tt || ht.value.to != pt,
            filterFrom: ht.value.from,
            filterTo: ht.value.to
          }));
        return pt.selection && (tt = Ap(tt, pt.selection.main.head)), tt
      },
      provide: tt => bt.g.Mp.from(tt),
      toJSON(tt, pt) {
        let ht = [];
        return tt.between(0, pt.doc.length, ((tt, pt) => {
          ht.push(tt, pt)
        })), ht
      },
      fromJSON(tt) {
        if (!Array.isArray(tt) || tt.length % 2) throw new RangeError("Invalid JSON for fold state");
        let pt = [];
        for (let ht = 0; ht < tt.length;) {
          let Lt = tt[ht++],
            Rt = tt[ht++];
          if ("number" != typeof Lt || "number" != typeof Rt) throw new RangeError("Invalid JSON for fold state");
          pt.push(fp.range(Lt, Rt))
        }
        return bt.c.set(pt, !0)
      }
    });

    function Ap(tt, pt) {
      let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : pt,
        Lt = !1;
      return tt.between(pt, ht, ((tt, Rt) => {
        tt < ht && Rt > pt && (Lt = !0)
      })), Lt ? tt.update({
        filterFrom: pt,
        filterTo: ht,
        filter: (tt, Lt) => tt >= ht || Lt <= pt
      }) : tt
    }

    function bp(tt, pt, ht) {
      var Lt;
      let Rt = null;
      return null === (Lt = tt.field(Rp, !1)) || void 0 === Lt || Lt.between(pt, ht, ((tt, pt) => {
        (!Rt || Rt.from > tt) && (Rt = {
          from: tt,
          to: pt
        })
      })), Rt
    }

    function Up(tt, pt, ht) {
      let Lt = !1;
      return tt.between(pt, pt, ((tt, Rt) => {
        tt == pt && Rt == ht && (Lt = !0)
      })), Lt
    }

    function Gp(tt, pt) {
      return tt.field(Rp, !1) ? pt : pt.concat(At.H.appendConfig.of(Op()))
    }

    function ep(tt, pt) {
      let ht = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
        Lt = tt.state.doc.lineAt(pt.from).number,
        Rt = tt.state.doc.lineAt(pt.to).number;
      return bt.g.announce.of(`${tt.state.phrase(ht?"Folded lines":"Unfolded lines")} ${Lt} ${tt.state.phrase("to")} ${Rt}.`)
    }
    const kp = [{
        key: "Ctrl-Shift-[",
        mac: "Cmd-Alt-[",
        run: tt => {
          for (let pt of Lp(tt)) {
            let ht = Jt(tt.state, pt.from, pt.to);
            if (ht) return tt.dispatch({
              effects: Gp(tt.state, [pp.of(ht), ep(tt, ht)])
            }), !0
          }
          return !1
        }
      }, {
        key: "Ctrl-Shift-]",
        mac: "Cmd-Alt-]",
        run: tt => {
          if (!tt.state.field(Rp, !1)) return !1;
          let pt = [];
          for (let ht of Lp(tt)) {
            let Lt = bp(tt.state, ht.from, ht.to);
            Lt && pt.push(hp.of(Lt), ep(tt, Lt, !1))
          }
          return pt.length && tt.dispatch({
            effects: pt
          }), pt.length > 0
        }
      }, {
        key: "Ctrl-Alt-[",
        run: tt => {
          let {
            state: pt
          } = tt, ht = [];
          for (let Lt = 0; Lt < pt.doc.length;) {
            let Rt = tt.lineBlockAt(Lt),
              At = Jt(pt, Rt.from, Rt.to);
            At && ht.push(pp.of(At)), Lt = (At ? tt.lineBlockAt(At.to) : Rt).to + 1
          }
          return ht.length && tt.dispatch({
            effects: Gp(tt.state, ht)
          }), !!ht.length
        }
      }, {
        key: "Ctrl-Alt-]",
        run: tt => {
          let pt = tt.state.field(Rp, !1);
          if (!pt || !pt.size) return !1;
          let ht = [];
          return pt.between(0, tt.state.doc.length, ((tt, pt) => {
            ht.push(hp.of({
              from: tt,
              to: pt
            }))
          })), tt.dispatch({
            effects: ht
          }), !0
        }
      }],
      mp = {
        placeholderDOM: null,
        preparePlaceholder: null,
        placeholderText: "\u2026"
      },
      Tp = At.r.define({
        combine: tt => (0, At.X)(tt, mp)
      });

    function Op(tt) {
      let pt = [Rp, Ip];
      return tt && pt.push(Tp.of(tt)), pt
    }

    function rp(tt, pt) {
      let {
        state: ht
      } = tt, Lt = ht.facet(Tp), Rt = pt => {
        let ht = tt.lineBlockAt(tt.posAtDOM(pt.target)),
          Lt = bp(tt.state, ht.from, ht.to);
        Lt && tt.dispatch({
          effects: hp.of(Lt)
        }), pt.preventDefault()
      };
      if (Lt.placeholderDOM) return Lt.placeholderDOM(tt, Rt, pt);
      let At = document.createElement("span");
      return At.textContent = Lt.placeholderText, At.setAttribute("aria-label", ht.phrase("folded code")), At.title = ht.phrase("unfold"), At.className = "cm-foldPlaceholder", At.onclick = Rt, At
    }
    const fp = bt.c.replace({
      widget: new class extends bt.m {
        toDOM(tt) {
          return rp(tt, null)
        }
      }
    });
    class Kp extends bt.m {
      constructor(tt) {
        super(), this.value = tt
      }
      eq(tt) {
        return this.value == tt.value
      }
      toDOM(tt) {
        return rp(tt, this.value)
      }
    }
    const ip = {
      openText: "\u2304",
      closedText: "\u203a",
      markerDOM: null,
      domEventHandlers: {},
      foldingChanged: () => !1
    };
    class qp extends bt.k {
      constructor(tt, pt) {
        super(), this.config = tt, this.open = pt
      }
      eq(tt) {
        return this.config == tt.config && this.open == tt.open
      }
      toDOM(tt) {
        if (this.config.markerDOM) return this.config.markerDOM(this.open);
        let pt = document.createElement("span");
        return pt.textContent = this.open ? this.config.openText : this.config.closedText, pt.title = tt.state.phrase(this.open ? "Fold line" : "Unfold line"), pt
      }
    }

    function op() {
      let tt = {
          ...ip,
          ...arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}
        },
        pt = new qp(tt, !0),
        ht = new qp(tt, !1),
        Lt = bt.l.fromClass(class {
          constructor(tt) {
            this.from = tt.viewport.from, this.markers = this.buildMarkers(tt)
          }
          update(pt) {
            (pt.docChanged || pt.viewportChanged || pt.startState.facet(Ct) != pt.state.facet(Ct) || pt.startState.field(Rp, !1) != pt.state.field(Rp, !1) || ft(pt.startState) != ft(pt.state) || tt.foldingChanged(pt)) && (this.markers = this.buildMarkers(pt.view))
          }
          buildMarkers(tt) {
            let Lt = new At.A;
            for (let Rt of tt.viewportLineBlocks) {
              let At = bp(tt.state, Rt.from, Rt.to) ? ht : Jt(tt.state, Rt.from, Rt.to) ? pt : null;
              At && Lt.add(Rt.from, Rt.from, At)
            }
            return Lt.finish()
          }
        }),
        {
          domEventHandlers: Rt
        } = tt;
      return [Lt, (0, bt.F)({
        class: "cm-foldGutter",
        markers(tt) {
          var pt;
          return (null === (pt = tt.plugin(Lt)) || void 0 === pt ? void 0 : pt.markers) || At.B.empty
        },
        initialSpacer: () => new qp(tt, !1),
        domEventHandlers: {
          ...Rt,
          click: (tt, pt, ht) => {
            if (Rt.click && Rt.click(tt, pt, ht)) return !0;
            let Lt = bp(tt.state, pt.from, pt.to);
            if (Lt) return tt.dispatch({
              effects: hp.of(Lt)
            }), !0;
            let At = Jt(tt.state, pt.from, pt.to);
            return !!At && (tt.dispatch({
              effects: pp.of(At)
            }), !0)
          }
        }
      }), Op()]
    }
    const Ip = bt.g.baseTheme({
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
    class Qp {
      constructor(tt, pt) {
        let ht;

        function Lt(tt) {
          let pt = Gt.b.newName();
          return (ht || (ht = Object.create(null)))["." + pt] = tt, pt
        }
        this.specs = tt;
        const Rt = "string" == typeof pt.all ? pt.all : pt.all ? Lt(pt.all) : void 0,
          At = pt.scope;
        this.scope = At instanceof Tt ? tt => tt.prop(et) == At.data : At ? tt => tt == At : void 0, this.style = (0, Ut.g)(tt.map((tt => ({
          tag: tt.tag,
          class: tt.class || Lt(Object.assign({}, tt, {
            tag: null
          }))
        }))), {
          all: Rt
        }).style, this.module = ht ? new Gt.b(ht) : null, this.themeType = pt.themeType
      }
      static define(tt, pt) {
        return new Qp(tt, pt || {})
      }
    }
    const Yp = At.r.define(),
      Bp = At.r.define({
        combine: tt => tt.length ? [tt[0]] : null
      });

    function Dp(tt) {
      let pt = tt.facet(Yp);
      return pt.length ? pt : tt.facet(Bp)
    }

    function Mp(tt, pt) {
      let ht, Lt = [jp];
      return tt instanceof Qp && (tt.module && Lt.push(bt.g.styleModule.of(tt.module)), ht = tt.themeType), (null === pt || void 0 === pt ? void 0 : pt.fallback) ? Lt.push(Bp.of(tt)) : ht ? Lt.push(Yp.computeN([bt.g.darkTheme], (pt => pt.facet(bt.g.darkTheme) == ("dark" == ht) ? [tt] : []))) : Lt.push(Yp.of(tt)), Lt
    }
    class Cp {
      constructor(tt) {
        this.markCache = Object.create(null), this.tree = ft(tt.state), this.Mp = this.buildDeco(tt, Dp(tt.state)), this.decoratedTo = tt.viewport.to
      }
      update(tt) {
        let pt = ft(tt.state),
          ht = Dp(tt.state),
          Lt = ht != Dp(tt.startState),
          {
            viewport: Rt
          } = tt.view,
          At = tt.changes.mapPos(this.decoratedTo, 1);
        pt.length < Rt.to && !Lt && pt.type == this.tree.type && At >= Rt.to ? (this.Mp = this.Mp.map(tt.changes), this.decoratedTo = At) : (pt != this.tree || tt.viewportChanged || Lt) && (this.tree = pt, this.Mp = this.buildDeco(tt.view, ht), this.decoratedTo = Rt.to)
      }
      buildDeco(tt, pt) {
        if (!pt || !this.tree.length) return bt.c.none;
        let ht = new At.A;
        for (let {
            from: Lt,
            to: Rt
          }
          of tt.KLt)(0, Ut.e)(this.tree, pt, ((tt, pt, Lt) => {
          ht.add(tt, pt, this.markCache[Lt] || (this.markCache[Lt] = bt.c.mark({
            class: Lt
          })))
        }), Lt, Rt);
        return ht.finish()
      }
    }
    const jp = At.y.high(bt.l.fromClass(Cp, {
        Mp: tt => tt.Mp
      })),
      lp = Qp.define([{
        tag: Ut.i.meta,
        color: "#404740"
      }, {
        tag: Ut.i.link,
        textDecoration: "underline"
      }, {
        tag: Ut.i.heading,
        textDecoration: "underline",
        fontWeight: "bold"
      }, {
        tag: Ut.i.emphasis,
        fontStyle: "italic"
      }, {
        tag: Ut.i.strong,
        fontWeight: "bold"
      }, {
        tag: Ut.i.strikethrough,
        textDecoration: "line-through"
      }, {
        tag: Ut.i.keyword,
        color: "#708"
      }, {
        tag: [Ut.i.atom, Ut.i.bool, Ut.i.url, Ut.i.contentSeparator, Ut.i.labelName],
        color: "#219"
      }, {
        tag: [Ut.i.literal, Ut.i.inserted],
        color: "#164"
      }, {
        tag: [Ut.i.string, Ut.i.deleted],
        color: "#a11"
      }, {
        tag: [Ut.i.regexp, Ut.i.escape, Ut.i.special(Ut.i.string)],
        color: "#e40"
      }, {
        tag: Ut.i.definition(Ut.i.variableName),
        color: "#00f"
      }, {
        tag: Ut.i.local(Ut.i.variableName),
        color: "#30a"
      }, {
        tag: [Ut.i.typeName, Ut.i.namespace],
        color: "#085"
      }, {
        tag: Ut.i.className,
        color: "#167"
      }, {
        tag: [Ut.i.special(Ut.i.variableName), Ut.i.macroName],
        color: "#256"
      }, {
        tag: Ut.i.definition(Ut.i.propertyName),
        color: "#00c"
      }, {
        tag: Ut.i.comment,
        color: "#940"
      }, {
        tag: Ut.i.invalid,
        color: "#f00"
      }]),
      Xp = bt.g.baseTheme({
        "&.cm-focused .cm-matchingBracket": {
          backgroundColor: "#328c8252"
        },
        "&.cm-focused .cm-nonmatchingBracket": {
          backgroundColor: "#bb555544"
        }
      }),
      sp = 1e4,
      dp = "()[]{}",
      Wp = At.r.define({
        combine: tt => (0, At.X)(tt, {
          afterCursor: !0,
          brackets: dp,
          maxScanDistance: sp,
          renderMatch: Fp
        })
      }),
      Pp = bt.c.mark({
        class: "cm-matchingBracket"
      }),
      gp = bt.c.mark({
        class: "cm-nonmatchingBracket"
      });

    function Fp(tt) {
      let pt = [],
        ht = tt.matched ? Pp : gp;
      return pt.push(ht.range(tt.start.from, tt.start.to)), tt.end && pt.push(ht.range(tt.end.from, tt.end.to)), pt
    }

    function np(tt) {
      let pt = [],
        ht = tt.facet(Wp);
      for (let Lt of tt.selection.CK) {
        if (!Lt.empty) continue;
        let Rt = xp(tt, Lt.head, -1, ht) || Lt.head > 0 && xp(tt, Lt.head - 1, 1, ht) || ht.afterCursor && (xp(tt, Lt.head, 1, ht) || Lt.head < tt.doc.length && xp(tt, Lt.head + 1, -1, ht));
        Rt && (pt = pt.concat(ht.renderMatch(Rt, tt)))
      }
      return bt.c.set(pt, !0)
    }
    const vp = [bt.l.fromClass(class {
      constructor(tt) {
        this.paused = !1, this.Mp = np(tt.state)
      }
      update(tt) {
        (tt.docChanged || tt.selectionSet || this.paused) && (tt.view.composing ? (this.Mp = this.Mp.map(tt.changes), this.paused = !0) : (this.Mp = np(tt.state), this.paused = !1))
      }
    }, {
      Mp: tt => tt.Mp
    }), Xp];

    function Zp() {
      let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [Wp.of(tt), vp]
    }
    const yp = new Rt.j;

    function Np(tt, pt, ht) {
      let Lt = tt.prop(pt < 0 ? Rt.j.openedBy : Rt.j.closedBy);
      if (Lt) return Lt;
      if (1 == tt.name.length) {
        let Lt = ht.indexOf(tt.name);
        if (Lt > -1 && Lt % 2 == (pt < 0 ? 1 : 0)) return [ht[Lt + pt]]
      }
      return null
    }

    function wp(tt) {
      let pt = tt.type.prop(yp);
      return pt ? pt(tt.node) : tt
    }

    function xp(tt, pt, ht) {
      let Lt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
        Rt = Lt.maxScanDistance || sp,
        At = Lt.brackets || dp,
        bt = ft(tt),
        Ut = bt.resolveInner(pt, ht);
      for (let Gt = Ut; Gt; Gt = Gt.parent) {
        let Lt = Np(Gt.type, ht, At);
        if (Lt && Gt.from < Gt.to) {
          let Rt = wp(Gt);
          if (Rt && (ht > 0 ? pt >= Rt.from && pt < Rt.to : pt > Rt.from && pt <= Rt.to)) return Hp(tt, pt, ht, Gt, Rt, Lt, At)
        }
      }
      return function(tt, pt, ht, Lt, Rt, At, bt) {
        if (ht < 0 ? !pt : pt == tt.doc.length) return null;
        let Ut = ht < 0 ? tt.sliceDoc(pt - 1, pt) : tt.sliceDoc(pt, pt + 1),
          Gt = bt.indexOf(Ut);
        if (Gt < 0 || Gt % 2 == 0 != ht > 0) return null;
        let et = {
            from: ht < 0 ? pt - 1 : pt,
            to: ht > 0 ? pt + 1 : pt
          },
          kt = tt.doc.iterRange(pt, ht > 0 ? tt.doc.length : 0),
          mt = 0;
        for (let Tt = 0; !kt.next().done && Tt <= At;) {
          let tt = kt.value;
          ht < 0 && (Tt += tt.length);
          let At = pt + Tt * ht;
          for (let pt = ht > 0 ? 0 : tt.length - 1, Ut = ht > 0 ? tt.length : -1; pt != Ut; pt += ht) {
            let Ut = bt.indexOf(tt[pt]);
            if (!(Ut < 0 || Lt.resolveInner(At + pt, 1).type != Rt))
              if (Ut % 2 == 0 == ht > 0) mt++;
              else {
                if (1 == mt) return {
                  start: et,
                  end: {
                    from: At + pt,
                    to: At + pt + 1
                  },
                  matched: Ut >> 1 == Gt >> 1
                };
                mt--
              }
          }
          ht > 0 && (Tt += tt.length)
        }
        return kt.done ? {
          start: et,
          matched: !1
        } : null
      }(tt, pt, ht, bt, Ut.type, Rt, At)
    }

    function Hp(tt, pt, ht, Lt, Rt, At, bt) {
      let Ut = Lt.parent,
        Gt = {
          from: Rt.from,
          to: Rt.to
        },
        et = 0,
        kt = null === Ut || void 0 === Ut ? void 0 : Ut.cursor();
      if (kt && (ht < 0 ? kt.childBefore(Lt.from) : kt.childAfter(Lt.to)))
        do {
          if (ht < 0 ? kt.to <= Lt.from : kt.from >= Lt.to) {
            if (0 == et && At.indexOf(kt.type.name) > -1 && kt.from < kt.to) {
              let tt = wp(kt);
              return {
                start: Gt,
                end: tt ? {
                  from: tt.from,
                  to: tt.to
                } : void 0,
                matched: !0
              }
            }
            if (Np(kt.type, ht, bt)) et++;
            else if (Np(kt.type, -ht, bt)) {
              if (0 == et) {
                let tt = wp(kt);
                return {
                  start: Gt,
                  end: tt && tt.from < tt.to ? {
                    from: tt.from,
                    to: tt.to
                  } : void 0,
                  matched: !1
                }
              }
              et--
            }
          }
        } while (ht < 0 ? kt.prevSibling() : kt.nextSibling());
      return {
        start: Gt,
        matched: !1
      }
    }
    const Vp = Object.create(null),
      cp = [Rt.p.none],
      zp = [],
      ap = Object.create(null),
      Ep = Object.create(null);
    for (let [th, ph] of [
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
      ]) Ep[th] = Jp(Vp, ph);

    function Sp(tt, pt) {
      zp.indexOf(tt) > -1 || (zp.push(tt), console.warn(pt))
    }

    function Jp(tt, pt) {
      let ht = [];
      for (let Rt of pt.split(" ")) {
        let pt = [];
        for (let ht of Rt.split(".")) {
          let Lt = tt[ht] || Ut.i[ht];
          Lt ? "function" == typeof Lt ? pt.length ? pt = pt.map(Lt) : Sp(ht, `Modifier ${ht} used at start of tag`) : pt.length ? Sp(ht, `Tag ${ht} used as modifier`) : pt = Array.isArray(Lt) ? Lt : [Lt] : Sp(ht, `Unknown highlighting tag ${ht}`)
        }
        for (let tt of pt) ht.push(tt)
      }
      if (!ht.length) return 0;
      let Lt = pt.replace(/ /g, "_"),
        At = Lt + " " + ht.map((tt => tt.id)),
        bt = ap[At];
      if (bt) return bt.id;
      let Gt = ap[At] = Rt.p.define({
        id: cp.length,
        name: Lt,
        props: [(0, Ut.f)({
          [Lt]: ht
        })]
      });
      return cp.push(Gt), Gt.id
    }
    bt.f.RTL, bt.f.LTR
  },
  57392: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => ot,
      f: () => Bt
    });
    var Lt = ht(57327),
      Rt = ht(57322),
      At = ht(57339);
    class bt {
      constructor(tt, pt, ht) {
        this.from = tt, this.to = pt, this.diagnostic = ht
      }
    }
    class Ut {
      constructor(tt, pt, ht) {
        this.diagnostics = tt, this.panel = pt, this.selected = ht
      }
      static init(tt, pt, ht) {
        let At = ht.facet(Qt).markerFilter;
        At && (tt = At(tt, ht));
        let bt = tt.slice().sort(((tt, pt) => tt.from - pt.from || tt.to - pt.to)),
          et = new Rt.A,
          kt = [],
          mt = 0,
          Tt = ht.doc.iter(),
          Ot = 0,
          rt = ht.doc.length;
        for (let Rt = 0;;) {
          let tt, pt, ht = Rt == bt.length ? null : bt[Rt];
          if (!ht && !kt.length) break;
          if (kt.length) tt = mt, pt = kt.reduce(((tt, pt) => Math.min(tt, pt.to)), ht && ht.from > tt ? ht.from : 1e8);
          else {
            if (tt = ht.from, tt > rt) break;
            pt = ht.to, kt.push(ht), Rt++
          }
          for (; Rt < bt.length;) {
            let ht = bt[Rt];
            if (ht.from != tt || !(ht.to > ht.from || ht.to == tt)) {
              pt = Math.min(ht.from, pt);
              break
            }
            kt.push(ht), Rt++, pt = Math.min(ht.to, pt)
          }
          pt = Math.min(pt, rt);
          let At = !1;
          if (kt.some((ht => ht.from == tt && (ht.to == pt || pt == rt))) && (At = tt == pt, !At && pt - tt < 10)) {
            let ht = tt - (Ot + Tt.value.length);
            ht > 0 && (Tt.next(ht), Ot = tt);
            for (let Lt = tt;;) {
              if (Lt >= pt) {
                At = !0;
                break
              }
              if (!Tt.lineBreak && Ot + Tt.value.length > Lt) break;
              Lt = Ot + Tt.value.length, Ot += Tt.value.length, Tt.next()
            }
          }
          let Ut = ut(kt);
          if (At) et.add(tt, tt, Lt.c.widget({
            widget: new Ct(Ut),
            diagnostics: kt.slice()
          }));
          else {
            let ht = kt.reduce(((tt, pt) => pt.markClass ? tt + " " + pt.markClass : tt), "");
            et.add(tt, pt, Lt.c.mark({
              class: "cm-lintRange cm-lintRange-" + Ut + ht,
              diagnostics: kt.slice(),
              inclusiveEnd: kt.some((tt => tt.to > pt))
            }))
          }
          if (mt = pt, mt == rt) break;
          for (let Lt = 0; Lt < kt.length; Lt++) kt[Lt].to <= mt && kt.splice(Lt--, 1)
        }
        let ft = et.finish();
        return new Ut(ft, pt, Gt(ft))
      }
    }

    function Gt(tt) {
      let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        Lt = null;
      return tt.between(ht, 1e9, ((tt, ht, Rt) => {
        let {
          spec: At
        } = Rt;
        if (!(pt && At.diagnostics.indexOf(pt) < 0))
          if (Lt) {
            if (At.diagnostics.indexOf(Lt.diagnostic) < 0) return !1;
            Lt = new bt(Lt.from, ht, Lt.diagnostic)
          } else Lt = new bt(tt, ht, pt || At.diagnostics[0])
      })), Lt
    }

    function et(tt, pt) {
      let ht = pt.pos,
        Lt = pt.end || ht,
        Rt = tt.state.facet(Qt).hideOn(tt, ht, Lt);
      if (null != Rt) return Rt;
      let At = tt.startState.doc.lineAt(pt.pos);
      return !(!tt.effects.some((tt => tt.is(mt))) && !tt.changes.touchesRange(At.from, Math.max(At.to, Lt)))
    }

    function kt(tt, pt) {
      return tt.field(rt, !1) ? pt : pt.concat(Rt.H.appendConfig.of(Pt))
    }
    const mt = Rt.H.define(),
      Tt = Rt.H.define(),
      Ot = Rt.H.define(),
      rt = Rt.K.define({
        create: () => new Ut(Lt.c.none, null, null),
        update(tt, pt) {
          if (pt.docChanged && tt.diagnostics.size) {
            let ht = tt.diagnostics.map(pt.changes),
              Lt = null,
              Rt = tt.panel;
            if (tt.selected) {
              let Rt = pt.changes.mapPos(tt.selected.from, 1);
              Lt = Gt(ht, tt.selected.diagnostic, Rt) || Gt(ht, null, Rt)
            }!ht.size && Rt && pt.state.facet(Qt).autoPanel && (Rt = null), tt = new Ut(ht, Rt, Lt)
          }
          for (let ht of pt.effects)
            if (ht.is(mt)) {
              let Lt = pt.state.facet(Qt).autoPanel ? ht.value.length ? lt.open : null : tt.panel;
              tt = Ut.init(ht.value, Lt, pt.state)
            } else ht.is(Tt) ? tt = new Ut(tt.diagnostics, ht.value ? lt.open : null, tt.selected) : ht.is(Ot) && (tt = new Ut(tt.diagnostics, tt.panel, ht.value));
          return tt
        },
        provide: tt => [Lt.fb.from(tt, (tt => tt.panel)), Lt.g.Mp.from(tt, (tt => tt.diagnostics))]
      });
    const ft = Lt.c.mark({
      class: "cm-lintRange cm-lintRange-active"
    });

    function Kt(tt, pt, ht) {
      let Lt, {
          diagnostics: Rt
        } = tt.state.field(rt),
        At = -1,
        bt = -1;
      Rt.between(pt - (ht < 0 ? 1 : 0), pt + (ht > 0 ? 1 : 0), ((tt, Rt, Ut) => {
        let {
          spec: Gt
        } = Ut;
        if (pt >= tt && pt <= Rt && (tt == Rt || (pt > tt || ht > 0) && (pt < Rt || ht < 0))) return Lt = Gt.diagnostics, At = tt, bt = Rt, !1
      }));
      let Ut = tt.state.facet(Qt).tooltipFilter;
      return Lt && Ut && (Lt = Ut(Lt, tt.state)), Lt ? {
        pos: At,
        end: bt,
        above: tt.state.doc.lineAt(At).to < bt,
        create: () => ({
          dom: it(tt, Lt)
        })
      } : null
    }

    function it(tt, pt) {
      return (0, At.e)("ul", {
        class: "cm-tooltip-lint"
      }, pt.map((pt => Mt(tt, pt, !1))))
    }
    const qt = tt => {
        let pt = tt.state.field(rt, !1);
        return !(!pt || !pt.panel) && (tt.dispatch({
          effects: Tt.of(!1)
        }), !0)
      },
      ot = [{
        key: "Mod-Shift-m",
        run: tt => {
          let pt = tt.state.field(rt, !1);
          pt && pt.panel || tt.dispatch({
            effects: kt(tt.state, [Tt.of(!0)])
          });
          let ht = (0, Lt.z)(tt, lt.open);
          return ht && ht.dom.querySelector(".cm-panel-lint ul").focus(), !0
        },
        preventDefault: !0
      }, {
        key: "F8",
        run: tt => {
          let pt = tt.state.field(rt, !1);
          if (!pt) return !1;
          let ht = tt.state.selection.main,
            Lt = Gt(pt.diagnostics, null, ht.to + 1);
          return !(!Lt && (Lt = Gt(pt.diagnostics, null, 0), !Lt || Lt.from == ht.from && Lt.to == ht.to)) && (tt.dispatch({
            selection: {
              anchor: Lt.from,
              head: Lt.to
            },
            scrollIntoView: !0
          }), !0)
        }
      }],
      It = Lt.l.fromClass(class {
        constructor(tt) {
          this.view = tt, this.timeout = -1, this.set = !0;
          let {
            delay: pt
          } = tt.state.facet(Qt);
          this.lintTime = Date.now() + pt, this.run = this.run.bind(this), this.timeout = setTimeout(this.run, pt)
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
              sources: pt
            } = tt.facet(Qt);
            pt.length && function(tt, pt, ht) {
              let Lt = [],
                Rt = -1;
              for (let At of tt) At.then((ht => {
                Lt.push(ht), clearTimeout(Rt), Lt.length == tt.length ? pt(Lt) : Rt = setTimeout((() => pt(Lt)), 200)
              }), ht)
            }(pt.map((tt => Promise.resolve(tt(this.view)))), (pt => {
              this.view.state.doc == tt.doc && this.view.dispatch(function(tt, pt) {
                return {
                  effects: kt(tt, [mt.of(pt)])
                }
              }(this.view.state, pt.reduce(((tt, pt) => tt.concat(pt)))))
            }), (tt => {
              (0, Lt.X)(this.view.state, tt)
            }))
          }
        }
        update(tt) {
          let pt = tt.state.facet(Qt);
          (tt.docChanged || pt != tt.startState.facet(Qt) || pt.needsRefresh && pt.needsRefresh(tt)) && (this.lintTime = Date.now() + pt.delay, this.set || (this.set = !0, this.timeout = setTimeout(this.run, pt.delay)))
        }
        force() {
          this.set && (this.lintTime = Date.now(), this.run())
        }
        destroy() {
          clearTimeout(this.timeout)
        }
      });
    const Qt = Rt.r.define({
      combine: tt => ({
        sources: tt.map((tt => tt.source)).filter((tt => null != tt)),
        ...(0, Rt.X)(tt.map((tt => tt.config)), {
          delay: 750,
          markerFilter: null,
          tooltipFilter: null,
          needsRefresh: null,
          hideOn: () => null
        }, {
          delay: Math.max,
          markerFilter: Yt,
          tooltipFilter: Yt,
          needsRefresh: (tt, pt) => tt ? pt ? ht => tt(ht) || pt(ht) : tt : pt,
          hideOn: (tt, pt) => tt ? pt ? (ht, Lt, Rt) => tt(ht, Lt, Rt) || pt(ht, Lt, Rt) : tt : pt,
          autoPanel: (tt, pt) => tt || pt
        })
      })
    });

    function Yt(tt, pt) {
      return tt ? pt ? (ht, Lt) => pt(tt(ht, Lt), Lt) : tt : pt
    }

    function Bt(tt) {
      let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      return [Qt.of({
        source: tt,
        config: pt
      }), It, Pt]
    }

    function Dt(tt) {
      let pt = [];
      if (tt) tt: for (let {
          name: ht
        }
        of tt) {
        for (let tt = 0; tt < ht.length; tt++) {
          let Lt = ht[tt];
          if (/[a-zA-Z]/.test(Lt) && !pt.some((tt => tt.toLowerCase() == Lt.toLowerCase()))) {
            pt.push(Lt);
            continue tt
          }
        }
        pt.push("")
      }
      return pt
    }

    function Mt(tt, pt, ht) {
      var Lt;
      let Rt = ht ? Dt(pt.actions) : [];
      return (0, At.e)("li", {
        class: "cm-diagnostic cm-diagnostic-" + pt.severity
      }, (0, At.e)("span", {
        class: "cm-diagnosticText"
      }, pt.renderMessage ? pt.renderMessage(tt) : pt.message), null === (Lt = pt.actions) || void 0 === Lt ? void 0 : Lt.map(((ht, Lt) => {
        let bt = !1,
          Ut = Lt => {
            if (Lt.preventDefault(), bt) return;
            bt = !0;
            let Rt = Gt(tt.state.field(rt).diagnostics, pt);
            Rt && ht.apply(tt, Rt.from, Rt.to)
          },
          {
            name: et
          } = ht,
          kt = Rt[Lt] ? et.indexOf(Rt[Lt]) : -1,
          mt = kt < 0 ? et : [et.slice(0, kt), (0, At.e)("u", et.slice(kt, kt + 1)), et.slice(kt + 1)],
          Tt = ht.markClass ? " " + ht.markClass : "";
        return (0, At.e)("button", {
          type: "button",
          class: "cm-diagnosticAction" + Tt,
          onclick: Ut,
          onmousedown: Ut,
          "aria-label": ` Action: ${et}${kt<0?"":` (access key "${Rt[Lt]})"`}.`
        }, mt)
      })), pt.source && (0, At.e)("div", {
        class: "cm-diagnosticSource"
      }, pt.source))
    }
    class Ct extends Lt.m {
      constructor(tt) {
        super(), this.sev = tt
      }
      eq(tt) {
        return tt.sev == this.sev
      }
      toDOM() {
        return (0, At.e)("span", {
          class: "cm-lintPoint cm-lintPoint-" + this.sev
        })
      }
    }
    class jt {
      constructor(tt, pt) {
        this.diagnostic = pt, this.id = "item_" + Math.floor(4294967295 * Math.random()).toString(16), this.dom = Mt(tt, pt, !0), this.dom.id = this.id, this.dom.setAttribute("role", "option")
      }
    }
    class lt {
      constructor(tt) {
        this.view = tt, this.items = [];
        this.list = (0, At.e)("ul", {
          tabIndex: 0,
          role: "listbox",
          "aria-label": this.view.state.phrase("Diagnostics"),
          onkeydown: pt => {
            if (!(pt.ctrlKey || pt.altKey || pt.metaKey)) {
              if (27 == pt.keyCode) qt(this.view), this.view.focus();
              else if (38 == pt.keyCode || 33 == pt.keyCode) this.moveSelection((this.selectedIndex - 1 + this.items.length) % this.items.length);
              else if (40 == pt.keyCode || 34 == pt.keyCode) this.moveSelection((this.selectedIndex + 1) % this.items.length);
              else if (36 == pt.keyCode) this.moveSelection(0);
              else if (35 == pt.keyCode) this.moveSelection(this.items.length - 1);
              else if (13 == pt.keyCode) this.view.focus();
              else {
                if (!(pt.keyCode >= 65 && pt.keyCode <= 90 && this.selectedIndex >= 0)) return;
                {
                  let {
                    diagnostic: ht
                  } = this.items[this.selectedIndex], Lt = Dt(ht.actions);
                  for (let Rt = 0; Rt < Lt.length; Rt++)
                    if (Lt[Rt].toUpperCase().charCodeAt(0) == pt.keyCode) {
                      let pt = Gt(this.view.state.field(rt).diagnostics, ht);
                      pt && ht.actions[Rt].apply(tt, pt.from, pt.to)
                    }
                }
              }
              pt.preventDefault()
            }
          },
          onclick: tt => {
            for (let pt = 0; pt < this.items.length; pt++) this.items[pt].dom.contains(tt.target) && this.moveSelection(pt)
          }
        }), this.dom = (0, At.e)("div", {
          class: "cm-panel-lint"
        }, this.list, (0, At.e)("button", {
          type: "button",
          name: "close",
          "aria-label": this.view.state.phrase("close"),
          onclick: () => qt(this.view)
        }, "\xd7")), this.update()
      }
      get selectedIndex() {
        let tt = this.view.state.field(rt).selected;
        if (!tt) return -1;
        for (let pt = 0; pt < this.items.length; pt++)
          if (this.items[pt].diagnostic == tt.diagnostic) return pt;
        return -1
      }
      update() {
        let {
          diagnostics: tt,
          selected: pt
        } = this.view.state.field(rt), ht = 0, Lt = !1, Rt = null, At = new Set;
        for (tt.between(0, this.view.state.doc.length, ((tt, bt, Ut) => {
            let {
              spec: Gt
            } = Ut;
            for (let et of Gt.diagnostics) {
              if (At.has(et)) continue;
              At.add(et);
              let tt, bt = -1;
              for (let pt = ht; pt < this.items.length; pt++)
                if (this.items[pt].diagnostic == et) {
                  bt = pt;
                  break
                } bt < 0 ? (tt = new jt(this.view, et), this.items.splice(ht, 0, tt), Lt = !0) : (tt = this.items[bt], bt > ht && (this.items.splice(ht, bt - ht), Lt = !0)), pt && tt.diagnostic == pt.diagnostic ? tt.dom.hasAttribute("aria-selected") || (tt.dom.setAttribute("aria-selected", "true"), Rt = tt) : tt.dom.hasAttribute("aria-selected") && tt.dom.removeAttribute("aria-selected"), ht++
            }
          })); ht < this.items.length && !(1 == this.items.length && this.items[0].diagnostic.from < 0);) Lt = !0, this.items.pop();
        0 == this.items.length && (this.items.push(new jt(this.view, {
          from: -1,
          to: -1,
          severity: "info",
          message: this.view.state.phrase("No diagnostics")
        })), Lt = !0), Rt ? (this.list.setAttribute("aria-activedescendant", Rt.id), this.view.requestMeasure({
          key: this,
          read: () => ({
            sel: Rt.dom.getBoundingClientRect(),
            panel: this.list.getBoundingClientRect()
          }),
          write: tt => {
            let {
              sel: pt,
              panel: ht
            } = tt, Lt = ht.height / this.list.offsetHeight;
            pt.top < ht.top ? this.list.scrollTop -= (ht.top - pt.top) / Lt : pt.bottom > ht.bottom && (this.list.scrollTop += (pt.bottom - ht.bottom) / Lt)
          }
        })) : this.selectedIndex < 0 && this.list.removeAttribute("aria-activedescendant"), Lt && this.sync()
      }
      sync() {
        let tt = this.list.firstChild;

        function pt() {
          let pt = tt;
          tt = pt.nextSibling, pt.remove()
        }
        for (let ht of this.items)
          if (ht.dom.parentNode == this.list) {
            for (; tt != ht.dom;) pt();
            tt = ht.dom.nextSibling
          } else this.list.insertBefore(ht.dom, tt);
        for (; tt;) pt()
      }
      moveSelection(tt) {
        if (this.selectedIndex < 0) return;
        let pt = Gt(this.view.state.field(rt).diagnostics, this.items[tt].diagnostic);
        pt && this.view.dispatch({
          selection: {
            anchor: pt.from,
            head: pt.to
          },
          scrollIntoView: !0,
          effects: Ot.of(pt)
        })
      }
      static open(tt) {
        return new lt(tt)
      }
    }

    function Xt(tt) {
      return `url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" ${arguments.length>1&&void 0!==arguments[1]?arguments[1]:'viewBox="0 0 40 40"'}>${encodeURIComponent(tt)}</svg>')`
    }

    function st(tt) {
      return Xt(`<path d="m0 2.5 l2 -1.5 l1 0 l2 1.5 l1 0" stroke="${tt}" fill="none" stroke-width=".7"/>`, 'width="6" height="3"')
    }
    const dt = Lt.g.baseTheme({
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
        backgroundImage: st("#d11")
      },
      ".cm-lintRange-warning": {
        backgroundImage: st("orange")
      },
      ".cm-lintRange-info": {
        backgroundImage: st("#999")
      },
      ".cm-lintRange-hint": {
        backgroundImage: st("#66d")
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

    function Wt(tt) {
      return "error" == tt ? 4 : "warning" == tt ? 3 : "info" == tt ? 2 : 1
    }

    function ut(tt) {
      let pt = "hint",
        ht = 1;
      for (let Lt of tt) {
        let tt = Wt(Lt.severity);
        tt > ht && (ht = tt, pt = Lt.severity)
      }
      return pt
    }
    Lt.k;
    const Pt = [rt, Lt.g.Mp.compute([rt], (tt => {
      let {
        selected: pt,
        panel: ht
      } = tt.field(rt);
      return pt && ht && pt.from != pt.to ? Lt.c.set([ft.range(pt.from, pt.to)]) : Lt.c.none
    })), (0, Lt.Q)(Kt, {
      hideOn: et
    }), dt]
  },
  57385: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => Jt,
      e: () => it,
      g: () => tp
    });
    var Lt = ht(57327),
      Rt = ht(57322),
      At = ht(57339);
    const bt = "function" == typeof String.prototype.normalize ? tt => tt.normalize("NFKD") : tt => tt;
    class Ut {
      constructor(tt, pt) {
        let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          Lt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : tt.length,
          Rt = arguments.length > 4 ? arguments[4] : void 0,
          At = arguments.length > 5 ? arguments[5] : void 0;
        this.test = At, this.value = {
          from: 0,
          to: 0
        }, this.done = !1, this.matches = [], this.buffer = "", this.bufferPos = 0, this.iter = tt.iterRange(ht, Lt), this.bufferStart = ht, this.normalize = Rt ? tt => Rt(bt(tt)) : bt, this.query = this.normalize(pt)
      }
      peek() {
        if (this.bufferPos == this.buffer.length) {
          if (this.bufferStart += this.buffer.length, this.iter.next(), this.iter.done) return -1;
          this.bufferPos = 0, this.buffer = this.iter.value
        }
        return (0, Rt.R)(this.buffer, this.bufferPos)
      }
      next() {
        for (; this.matches.length;) this.matches.pop();
        return this.nextOverlapping()
      }
      nextOverlapping() {
        for (;;) {
          let tt = this.peek();
          if (tt < 0) return this.done = !0, this;
          let pt = (0, Rt.cb)(tt),
            ht = this.bufferStart + this.bufferPos;
          this.bufferPos += (0, Rt.U)(tt);
          let Lt = this.normalize(pt);
          if (Lt.length)
            for (let Rt = 0, At = ht;; Rt++) {
              let tt = Lt.charCodeAt(Rt),
                bt = this.match(tt, At, this.bufferPos + this.bufferStart);
              if (Rt == Lt.length - 1) {
                if (bt) return this.value = bt, this;
                break
              }
              At == ht && Rt < pt.length && pt.charCodeAt(Rt) == tt && At++
            }
        }
      }
      match(tt, pt, ht) {
        let Lt = null;
        for (let Rt = 0; Rt < this.matches.length; Rt += 2) {
          let pt = this.matches[Rt],
            At = !1;
          this.query.charCodeAt(pt) == tt && (pt == this.query.length - 1 ? Lt = {
            from: this.matches[Rt + 1],
            to: ht
          } : (this.matches[Rt]++, At = !0)), At || (this.matches.splice(Rt, 2), Rt -= 2)
        }
        return this.query.charCodeAt(0) == tt && (1 == this.query.length ? Lt = {
          from: pt,
          to: ht
        } : this.matches.push(1, pt)), Lt && this.test && !this.test(Lt.from, Lt.to, this.buffer, this.bufferStart) && (Lt = null), Lt
      }
    }
    "undefined" != typeof Symbol && (Ut.prototype[Symbol.iterator] = function() {
      return this
    });
    const Gt = {
        from: -1,
        to: -1,
        match: /.*/.exec("")
      },
      et = "gm" + (null == /x/.unicode ? "" : "u");
    class kt {
      constructor(tt, pt, ht) {
        let Lt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          Rt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : tt.length;
        if (this.text = tt, this.to = Rt, this.curLine = "", this.done = !1, this.value = Gt, /\\[sWDnr]|\n|\r|\[\^/.test(pt)) return new Ot(tt, pt, ht, Lt, Rt);
        this.re = new RegExp(pt, et + ((null === ht || void 0 === ht ? void 0 : ht.ignoreCase) ? "i" : "")), this.test = null === ht || void 0 === ht ? void 0 : ht.test, this.iter = tt.iter();
        let At = tt.lineAt(Lt);
        this.curLineStart = At.from, this.matchPos = rt(tt, Lt), this.getLine(this.curLineStart)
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
          let pt = this.matchPos <= this.to && this.re.exec(this.curLine);
          if (pt) {
            let ht = this.curLineStart + pt.index,
              Lt = ht + pt[0].length;
            if (this.matchPos = rt(this.text, Lt + (ht == Lt ? 1 : 0)), ht == this.curLineStart + this.curLine.length && this.nextLine(), (ht < Lt || ht > this.value.to) && (!this.test || this.test(ht, Lt, pt))) return this.value = {
              from: ht,
              to: Lt,
              match: pt
            }, this;
            tt = this.matchPos - this.curLineStart
          } else {
            if (!(this.curLineStart + this.curLine.length < this.to)) return this.done = !0, this;
            this.nextLine(), tt = 0
          }
        }
      }
    }
    const mt = new WeakMap;
    class Tt {
      constructor(tt, pt) {
        this.from = tt, this.text = pt
      }
      get to() {
        return this.from + this.text.length
      }
      static get(tt, pt, ht) {
        let Lt = mt.get(tt);
        if (!Lt || Lt.from >= ht || Lt.to <= pt) {
          let Lt = new Tt(pt, tt.sliceString(pt, ht));
          return mt.set(tt, Lt), Lt
        }
        if (Lt.from == pt && Lt.to == ht) return Lt;
        let {
          text: Rt,
          from: At
        } = Lt;
        return At > pt && (Rt = tt.sliceString(pt, At) + Rt, At = pt), Lt.to < ht && (Rt += tt.sliceString(Lt.to, ht)), mt.set(tt, new Tt(At, Rt)), new Tt(pt, Rt.slice(pt - At, ht - At))
      }
    }
    class Ot {
      constructor(tt, pt, ht, Lt, Rt) {
        this.text = tt, this.to = Rt, this.done = !1, this.value = Gt, this.matchPos = rt(tt, Lt), this.re = new RegExp(pt, et + ((null === ht || void 0 === ht ? void 0 : ht.ignoreCase) ? "i" : "")), this.test = null === ht || void 0 === ht ? void 0 : ht.test, this.flat = Tt.get(tt, Lt, this.chunkEnd(Lt + 5e3))
      }
      chunkEnd(tt) {
        return tt >= this.to ? this.to : this.text.lineAt(tt).to
      }
      next() {
        for (;;) {
          let tt = this.re.lastIndex = this.matchPos - this.flat.from,
            pt = this.re.exec(this.flat.text);
          if (pt && !pt[0] && pt.index == tt && (this.re.lastIndex = tt + 1, pt = this.re.exec(this.flat.text)), pt) {
            let tt = this.flat.from + pt.index,
              ht = tt + pt[0].length;
            if ((this.flat.to >= this.to || pt.index + pt[0].length <= this.flat.text.length - 10) && (!this.test || this.test(tt, ht, pt))) return this.value = {
              from: tt,
              to: ht,
              match: pt
            }, this.matchPos = rt(this.text, ht + (tt == ht ? 1 : 0)), this
          }
          if (this.flat.to == this.to) return this.done = !0, this;
          this.flat = Tt.get(this.text, this.flat.from, this.chunkEnd(this.flat.from + 2 * this.flat.text.length))
        }
      }
    }

    function rt(tt, pt) {
      if (pt >= tt.length) return pt;
      let ht, Lt = tt.lineAt(pt);
      for (; pt < Lt.to && (ht = Lt.text.charCodeAt(pt - Lt.from)) >= 56320 && ht < 57344;) pt++;
      return pt
    }
    "undefined" != typeof Symbol && (kt.prototype[Symbol.iterator] = Ot.prototype[Symbol.iterator] = function() {
      return this
    });
    const ft = {
        highlightWordAroundCursor: !1,
        minSelectionLength: 1,
        maxMatches: 100,
        wholeWords: !1
      },
      Kt = Rt.r.define({
        combine: tt => (0, Rt.X)(tt, ft, {
          highlightWordAroundCursor: (tt, pt) => tt || pt,
          minSelectionLength: Math.min,
          maxMatches: Math.min
        })
      });

    function it(tt) {
      let pt = [Yt, Qt];
      return tt && pt.push(Kt.of(tt)), pt
    }
    const qt = Lt.c.mark({
        class: "cm-selectionMatch"
      }),
      ot = Lt.c.mark({
        class: "cm-selectionMatch cm-selectionMatch-main"
      });

    function It(tt, pt, ht, Lt) {
      return (0 == ht || tt(pt.sliceDoc(ht - 1, ht)) != Rt.k.Word) && (Lt == pt.doc.length || tt(pt.sliceDoc(Lt, Lt + 1)) != Rt.k.Word)
    }
    const Qt = Lt.l.fromClass(class {
        constructor(tt) {
          this.Mp = this.getDeco(tt)
        }
        update(tt) {
          (tt.selectionSet || tt.docChanged || tt.viewportChanged) && (this.Mp = this.getDeco(tt.view))
        }
        getDeco(tt) {
          let pt = tt.state.facet(Kt),
            {
              state: ht
            } = tt,
            At = ht.selection;
          if (At.CK.length > 1) return Lt.c.none;
          let bt, Gt = At.main,
            et = null;
          if (Gt.empty) {
            if (!pt.highlightWordAroundCursor) return Lt.c.none;
            let tt = ht.wordAt(Gt.head);
            if (!tt) return Lt.c.none;
            et = ht.charCategorizer(Gt.head), bt = ht.sliceDoc(tt.from, tt.to)
          } else {
            let tt = Gt.to - Gt.from;
            if (tt < pt.minSelectionLength || tt > 200) return Lt.c.none;
            if (pt.wholeWords) {
              if (bt = ht.sliceDoc(Gt.from, Gt.to), et = ht.charCategorizer(Gt.head), !It(et, ht, Gt.from, Gt.to) || ! function(tt, pt, ht, Lt) {
                  return tt(pt.sliceDoc(ht, ht + 1)) == Rt.k.Word && tt(pt.sliceDoc(Lt - 1, Lt)) == Rt.k.Word
                }(et, ht, Gt.from, Gt.to)) return Lt.c.none
            } else if (bt = ht.sliceDoc(Gt.from, Gt.to), !bt) return Lt.c.none
          }
          let kt = [];
          for (let Rt of tt.KLt) {
            let tt = new Ut(ht.doc, bt, Rt.from, Rt.to);
            for (; !tt.next().done;) {
              let {
                from: Rt,
                to: At
              } = tt.value;
              if ((!et || It(et, ht, Rt, At)) && (Gt.empty && Rt <= Gt.from && At >= Gt.to ? kt.push(ot.range(Rt, At)) : (Rt >= Gt.to || At <= Gt.from) && kt.push(qt.range(Rt, At)), kt.length > pt.maxMatches)) return Lt.c.none
            }
          }
          return Lt.c.set(kt)
        }
      }, {
        Mp: tt => tt.Mp
      }),
      Yt = Lt.g.baseTheme({
        ".cm-selectionMatch": {
          backgroundColor: "#99ff7780"
        },
        ".cm-searchMatch .cm-selectionMatch": {
          backgroundColor: "transparent"
        }
      });
    const Bt = Rt.r.define({
      combine: tt => (0, Rt.X)(tt, {
        top: !1,
        caseSensitive: !1,
        literal: !1,
        regexp: !1,
        wholeWord: !1,
        createPanel: tt => new pp(tt),
        scrollToMatch: tt => Lt.g.scrollIntoView(tt)
      })
    });
    class Dt {
      constructor(tt) {
        this.search = tt.search, this.caseSensitive = !!tt.caseSensitive, this.literal = !!tt.literal, this.regexp = !!tt.regexp, this.replace = tt.replace || "", this.valid = !!this.search && (!this.regexp || function(tt) {
          try {
            return new RegExp(tt, et), !0
          } catch (pt) {
            return !1
          }
        }(this.search)), this.unquoted = this.unquote(this.search), this.wholeWord = !!tt.wholeWord, this.test = tt.test
      }
      unquote(tt) {
        return this.literal ? tt : tt.replace(/\\([nrt\\])/g, ((tt, pt) => "n" == pt ? "\n" : "r" == pt ? "\r" : "t" == pt ? "\t" : "\\"))
      }
      eq(tt) {
        return this.search == tt.search && this.replace == tt.replace && this.caseSensitive == tt.caseSensitive && this.regexp == tt.regexp && this.wholeWord == tt.wholeWord && this.test == tt.test
      }
      create() {
        return this.regexp ? new dt(this) : new jt(this)
      }
      getCursor(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          ht = arguments.length > 2 ? arguments[2] : void 0,
          Lt = tt.doc ? tt : Rt.q.create({
            doc: tt
          });
        return null == ht && (ht = Lt.doc.length), this.regexp ? lt(this, Lt, pt, ht) : Ct(this, Lt, pt, ht)
      }
    }
    class Mt {
      constructor(tt) {
        this.spec = tt
      }
    }

    function Ct(tt, pt, ht, Lt) {
      let At;
      var bt, Gt;
      return tt.wholeWord && (bt = pt.doc, Gt = pt.charCategorizer(pt.selection.main.head), At = (tt, pt, ht, Lt) => ((Lt > tt || Lt + ht.length < pt) && (Lt = Math.max(0, tt - 2), ht = bt.sliceString(Lt, Math.min(bt.length, pt + 2))), (Gt(Xt(ht, tt - Lt)) != Rt.k.Word || Gt(st(ht, tt - Lt)) != Rt.k.Word) && (Gt(st(ht, pt - Lt)) != Rt.k.Word || Gt(Xt(ht, pt - Lt)) != Rt.k.Word))), tt.test && (At = function(tt, pt, ht) {
        return (Lt, Rt, At, bt) => {
          if (ht && !ht(Lt, Rt, At, bt)) return !1;
          let Ut = Lt >= bt && Rt <= bt + At.length ? At.slice(Lt - bt, Rt - bt) : pt.doc.sliceString(Lt, Rt);
          return tt(Ut, pt, Lt, Rt)
        }
      }(tt.test, pt, At)), new Ut(pt.doc, tt.unquoted, ht, Lt, tt.caseSensitive ? void 0 : tt => tt.toLowerCase(), At)
    }
    class jt extends Mt {
      constructor(tt) {
        super(tt)
      }
      nextMatch(tt, pt, ht) {
        let Lt = Ct(this.spec, tt, ht, tt.doc.length).nextOverlapping();
        if (Lt.done) {
          let ht = Math.min(tt.doc.length, pt + this.spec.unquoted.length);
          Lt = Ct(this.spec, tt, 0, ht).nextOverlapping()
        }
        return Lt.done || Lt.value.from == pt && Lt.value.to == ht ? null : Lt.value
      }
      prevMatchInRange(tt, pt, ht) {
        for (let Lt = ht;;) {
          let ht = Math.max(pt, Lt - 1e4 - this.spec.unquoted.length),
            Rt = Ct(this.spec, tt, ht, Lt),
            At = null;
          for (; !Rt.nextOverlapping().done;) At = Rt.value;
          if (At) return At;
          if (ht == pt) return null;
          Lt -= 1e4
        }
      }
      prevMatch(tt, pt, ht) {
        let Lt = this.prevMatchInRange(tt, 0, pt);
        return Lt || (Lt = this.prevMatchInRange(tt, Math.max(0, ht - this.spec.unquoted.length), tt.doc.length)), !Lt || Lt.from == pt && Lt.to == ht ? null : Lt
      }
      getReplacement(tt) {
        return this.spec.unquote(this.spec.replace)
      }
      matchAll(tt, pt) {
        let ht = Ct(this.spec, tt, 0, tt.doc.length),
          Lt = [];
        for (; !ht.next().done;) {
          if (Lt.length >= pt) return null;
          Lt.push(ht.value)
        }
        return Lt
      }
      highlight(tt, pt, ht, Lt) {
        let Rt = Ct(this.spec, tt, Math.max(0, pt - this.spec.unquoted.length), Math.min(ht + this.spec.unquoted.length, tt.doc.length));
        for (; !Rt.next().done;) Lt(Rt.value.from, Rt.value.to)
      }
    }

    function lt(tt, pt, ht, Lt) {
      let At;
      var bt;
      return tt.wholeWord && (bt = pt.charCategorizer(pt.selection.main.head), At = (tt, pt, ht) => !ht[0].length || (bt(Xt(ht.input, ht.index)) != Rt.k.Word || bt(st(ht.input, ht.index)) != Rt.k.Word) && (bt(st(ht.input, ht.index + ht[0].length)) != Rt.k.Word || bt(Xt(ht.input, ht.index + ht[0].length)) != Rt.k.Word)), tt.test && (At = function(tt, pt, ht) {
        return (Lt, Rt, At) => (!ht || ht(Lt, Rt, At)) && tt(At[0], pt, Lt, Rt)
      }(tt.test, pt, At)), new kt(pt.doc, tt.search, {
        ignoreCase: !tt.caseSensitive,
        test: At
      }, ht, Lt)
    }

    function Xt(tt, pt) {
      return tt.slice((0, Rt.$)(tt, pt, !1), pt)
    }

    function st(tt, pt) {
      return tt.slice(pt, (0, Rt.$)(tt, pt))
    }
    class dt extends Mt {
      nextMatch(tt, pt, ht) {
        let Lt = lt(this.spec, tt, ht, tt.doc.length).next();
        return Lt.done && (Lt = lt(this.spec, tt, 0, pt).next()), Lt.done ? null : Lt.value
      }
      prevMatchInRange(tt, pt, ht) {
        for (let Lt = 1;; Lt++) {
          let Rt = Math.max(pt, ht - 1e4 * Lt),
            At = lt(this.spec, tt, Rt, ht),
            bt = null;
          for (; !At.next().done;) bt = At.value;
          if (bt && (Rt == pt || bt.from > Rt + 10)) return bt;
          if (Rt == pt) return null
        }
      }
      prevMatch(tt, pt, ht) {
        return this.prevMatchInRange(tt, 0, pt) || this.prevMatchInRange(tt, ht, tt.doc.length)
      }
      getReplacement(tt) {
        return this.spec.unquote(this.spec.replace).replace(/\$([$&]|\d+)/g, ((pt, ht) => {
          if ("&" == ht) return tt.match[0];
          if ("$" == ht) return "$";
          for (let Lt = ht.length; Lt > 0; Lt--) {
            let pt = +ht.slice(0, Lt);
            if (pt > 0 && pt < tt.match.length) return tt.match[pt] + ht.slice(Lt)
          }
          return pt
        }))
      }
      matchAll(tt, pt) {
        let ht = lt(this.spec, tt, 0, tt.doc.length),
          Lt = [];
        for (; !ht.next().done;) {
          if (Lt.length >= pt) return null;
          Lt.push(ht.value)
        }
        return Lt
      }
      highlight(tt, pt, ht, Lt) {
        let Rt = lt(this.spec, tt, Math.max(0, pt - 250), Math.min(ht + 250, tt.doc.length));
        for (; !Rt.next().done;) Lt(Rt.value.from, Rt.value.to)
      }
    }
    const Wt = Rt.H.define(),
      ut = Rt.H.define(),
      Pt = Rt.K.define({
        create: tt => new gt(ct(tt).create(), null),
        update(tt, pt) {
          for (let ht of pt.effects) ht.is(Wt) ? tt = new gt(ht.value.create(), tt.panel) : ht.is(ut) && (tt = new gt(tt.query, ht.value ? Vt : null));
          return tt
        },
        provide: tt => Lt.fb.from(tt, (tt => tt.panel))
      });
    class gt {
      constructor(tt, pt) {
        this.query = tt, this.panel = pt
      }
    }
    const Ft = Lt.c.mark({
        class: "cm-searchMatch"
      }),
      nt = Lt.c.mark({
        class: "cm-searchMatch cm-searchMatch-selected"
      }),
      vt = Lt.l.fromClass(class {
        constructor(tt) {
          this.view = tt, this.Mp = this.highlight(tt.state.field(Pt))
        }
        update(tt) {
          let pt = tt.state.field(Pt);
          (pt != tt.startState.field(Pt) || tt.docChanged || tt.selectionSet || tt.viewportChanged) && (this.Mp = this.highlight(pt))
        }
        highlight(tt) {
          let {
            query: pt,
            panel: ht
          } = tt;
          if (!ht || !pt.spec.valid) return Lt.c.none;
          let {
            view: At
          } = this, bt = new Rt.A;
          for (let Lt = 0, Rt = At.KLt, Ut = Rt.length; Lt < Ut; Lt++) {
            let {
              from: tt,
              to: ht
            } = Rt[Lt];
            for (; Lt < Ut - 1 && ht > Rt[Lt + 1].from - 500;) ht = Rt[++Lt].to;
            pt.highlight(At.state, tt, ht, ((tt, pt) => {
              let ht = At.state.selection.CK.some((ht => ht.from == tt && ht.to == pt));
              bt.add(tt, pt, ht ? nt : Ft)
            }))
          }
          return bt.finish()
        }
      }, {
        Mp: tt => tt.Mp
      });

    function Zt(tt) {
      return pt => {
        let ht = pt.state.field(Pt, !1);
        return ht && ht.query.spec.valid ? tt(pt, ht) : St(pt)
      }
    }
    const yt = Zt(((tt, pt) => {
        let {
          query: ht
        } = pt, {
          to: Lt
        } = tt.state.selection.main, At = ht.nextMatch(tt.state, Lt, Lt);
        if (!At) return !1;
        let bt = Rt.n.single(At.from, At.to),
          Ut = tt.state.facet(Bt);
        return tt.dispatch({
          selection: bt,
          effects: [Ap(tt, At), Ut.scrollToMatch(bt.main, tt)],
          userEvent: "select.search"
        }), Et(tt), !0
      })),
      Nt = Zt(((tt, pt) => {
        let {
          query: ht
        } = pt, {
          state: Lt
        } = tt, {
          from: At
        } = Lt.selection.main, bt = ht.prevMatch(Lt, At, At);
        if (!bt) return !1;
        let Ut = Rt.n.single(bt.from, bt.to),
          Gt = tt.state.facet(Bt);
        return tt.dispatch({
          selection: Ut,
          effects: [Ap(tt, bt), Gt.scrollToMatch(Ut.main, tt)],
          userEvent: "select.search"
        }), Et(tt), !0
      })),
      wt = Zt(((tt, pt) => {
        let {
          query: ht
        } = pt, Lt = ht.matchAll(tt.state, 1e3);
        return !(!Lt || !Lt.length) && (tt.dispatch({
          selection: Rt.n.create(Lt.map((tt => Rt.n.range(tt.from, tt.to)))),
          userEvent: "select.search.matches"
        }), !0)
      })),
      xt = Zt(((tt, pt) => {
        let {
          query: ht
        } = pt, {
          state: At
        } = tt, {
          from: bt,
          to: Ut
        } = At.selection.main;
        if (At.readOnly) return !1;
        let Gt = ht.nextMatch(At, bt, bt);
        if (!Gt) return !1;
        let et, kt, mt = Gt,
          Tt = [],
          Ot = [];
        mt.from == bt && mt.to == Ut && (kt = At.toText(ht.getReplacement(mt)), Tt.push({
          from: mt.from,
          to: mt.to,
          insert: kt
        }), mt = ht.nextMatch(At, mt.from, mt.to), Ot.push(Lt.g.announce.of(At.phrase("replaced match on line $", At.doc.lineAt(bt).number) + ".")));
        let rt = tt.state.changes(Tt);
        return mt && (et = Rt.n.single(mt.from, mt.to).map(rt), Ot.push(Ap(tt, mt)), Ot.push(At.facet(Bt).scrollToMatch(et.main, tt))), tt.dispatch({
          changes: rt,
          selection: et,
          effects: Ot,
          userEvent: "input.replace"
        }), !0
      })),
      Ht = Zt(((tt, pt) => {
        let {
          query: ht
        } = pt;
        if (tt.state.readOnly) return !1;
        let Rt = ht.matchAll(tt.state, 1e9).map((tt => {
          let {
            from: pt,
            to: Lt
          } = tt;
          return {
            from: pt,
            to: Lt,
            insert: ht.getReplacement(tt)
          }
        }));
        if (!Rt.length) return !1;
        let At = tt.state.phrase("replaced $ matches", Rt.length) + ".";
        return tt.dispatch({
          changes: Rt,
          effects: Lt.g.announce.of(At),
          userEvent: "input.replace.all"
        }), !0
      }));

    function Vt(tt) {
      return tt.state.facet(Bt).createPanel(tt)
    }

    function ct(tt, pt) {
      var ht, Lt, Rt, At, bt;
      let Ut = tt.selection.main,
        Gt = Ut.empty || Ut.to > Ut.from + 100 ? "" : tt.sliceDoc(Ut.from, Ut.to);
      if (pt && !Gt) return pt;
      let et = tt.facet(Bt);
      return new Dt({
        search: (null !== (ht = null === pt || void 0 === pt ? void 0 : pt.literal) && void 0 !== ht ? ht : et.literal) ? Gt : Gt.replace(/\n/g, "\\n"),
        caseSensitive: null !== (Lt = null === pt || void 0 === pt ? void 0 : pt.caseSensitive) && void 0 !== Lt ? Lt : et.caseSensitive,
        literal: null !== (Rt = null === pt || void 0 === pt ? void 0 : pt.literal) && void 0 !== Rt ? Rt : et.literal,
        regexp: null !== (At = null === pt || void 0 === pt ? void 0 : pt.regexp) && void 0 !== At ? At : et.regexp,
        wholeWord: null !== (bt = null === pt || void 0 === pt ? void 0 : pt.wholeWord) && void 0 !== bt ? bt : et.wholeWord
      })
    }

    function zt(tt) {
      let pt = (0, Lt.z)(tt, Vt);
      return pt && pt.dom.querySelector("[main-field]")
    }

    function Et(tt) {
      let pt = zt(tt);
      pt && pt == tt.root.activeElement && pt.select()
    }
    const St = tt => {
        let pt = tt.state.field(Pt, !1);
        if (pt && pt.panel) {
          let ht = zt(tt);
          if (ht && ht != tt.root.activeElement) {
            let Lt = ct(tt.state, pt.query.spec);
            Lt.valid && tt.dispatch({
              effects: Wt.of(Lt)
            }), ht.focus(), ht.select()
          }
        } else tt.dispatch({
          effects: [ut.of(!0), pt ? Wt.of(ct(tt.state, pt.query.spec)) : Rt.H.appendConfig.of(Up)]
        });
        return !0
      },
      Jt = tt => {
        let pt = tt.state.field(Pt, !1);
        if (!pt || !pt.panel) return !1;
        let ht = (0, Lt.z)(tt, Vt);
        return ht && ht.dom.contains(tt.root.activeElement) && tt.focus(), tt.dispatch({
          effects: ut.of(!1)
        }), !0
      },
      tp = [{
        key: "Mod-f",
        run: St,
        scope: "editor search-panel"
      }, {
        key: "F3",
        run: yt,
        shift: Nt,
        scope: "editor search-panel",
        preventDefault: !0
      }, {
        key: "Mod-g",
        run: yt,
        shift: Nt,
        scope: "editor search-panel",
        preventDefault: !0
      }, {
        key: "Escape",
        run: Jt,
        scope: "editor search-panel"
      }, {
        key: "Mod-Shift-l",
        run: tt => {
          let {
            state: pt,
            dispatch: ht
          } = tt, Lt = pt.selection;
          if (Lt.CK.length > 1 || Lt.main.empty) return !1;
          let {
            from: At,
            to: bt
          } = Lt.main, Gt = [], et = 0;
          for (let kt = new Ut(pt.doc, pt.sliceDoc(At, bt)); !kt.next().done;) {
            if (Gt.length > 1e3) return !1;
            kt.value.from == At && (et = Gt.length), Gt.push(Rt.n.range(kt.value.from, kt.value.to))
          }
          return ht(pt.update({
            selection: Rt.n.create(Gt, et),
            userEvent: "select.search.matches"
          })), !0
        }
      }, {
        key: "Mod-Alt-g",
        run: tt => {
          let {
            state: pt
          } = tt, ht = String(pt.doc.lineAt(tt.state.selection.main.head).number), {
            close: At,
            result: bt
          } = (0, Lt.eb)(tt, {
            label: pt.phrase("Go to line"),
            input: {
              type: "text",
              name: "line",
              value: ht
            },
            focus: !0,
            submitLabel: pt.phrase("go")
          });
          return bt.then((ht => {
            let bt = ht && /^([+-])?(\d+)?(:\d+)?(%)?$/.exec(ht.elements.line.value);
            if (!bt) return void tt.dispatch({
              effects: At
            });
            let Ut = pt.doc.lineAt(pt.selection.main.head),
              [, Gt, et, kt, mt] = bt,
              Tt = kt ? +kt.slice(1) : 0,
              Ot = et ? +et : Ut.number;
            if (et && mt) {
              let tt = Ot / 100;
              Gt && (tt = tt * ("-" == Gt ? -1 : 1) + Ut.number / pt.doc.lines), Ot = Math.round(pt.doc.lines * tt)
            } else et && Gt && (Ot = Ot * ("-" == Gt ? -1 : 1) + Ut.number);
            let rt = pt.doc.line(Math.max(1, Math.min(pt.doc.lines, Ot))),
              ft = Rt.n.cursor(rt.from + Math.max(0, Math.min(Tt, rt.length)));
            tt.dispatch({
              effects: [At, Lt.g.scrollIntoView(ft.from, {
                y: "center"
              })],
              selection: ft
            })
          })), !0
        }
      }, {
        key: "Mod-d",
        run: tt => {
          let {
            state: pt,
            dispatch: ht
          } = tt, {
            CK: At
          } = pt.selection;
          if (At.some((tt => tt.from === tt.to))) return (tt => {
            let {
              state: pt,
              dispatch: ht
            } = tt, {
              selection: Lt
            } = pt, At = Rt.n.create(Lt.CK.map((tt => pt.wordAt(tt.head) || Rt.n.cursor(tt.head))), Lt.mainIndex);
            return !At.eq(Lt) && (ht(pt.update({
              selection: At
            })), !0)
          })({
            state: pt,
            dispatch: ht
          });
          let bt = pt.sliceDoc(At[0].from, At[0].to);
          if (pt.selection.CK.some((tt => pt.sliceDoc(tt.from, tt.to) != bt))) return !1;
          let Gt = function(tt, pt) {
            let {
              main: ht,
              CK: Lt
            } = tt.selection, Rt = tt.wordAt(ht.head), At = Rt && Rt.from == ht.from && Rt.to == ht.to;
            for (let bt = !1, Gt = new Ut(tt.doc, pt, Lt[Lt.length - 1].to);;) {
              if (Gt.next(), !Gt.done) {
                if (bt && Lt.some((tt => tt.from == Gt.value.from))) continue;
                if (At) {
                  let pt = tt.wordAt(Gt.value.from);
                  if (!pt || pt.from != Gt.value.from || pt.to != Gt.value.to) continue
                }
                return Gt.value
              }
              if (bt) return null;
              Gt = new Ut(tt.doc, pt, 0, Math.max(0, Lt[Lt.length - 1].from - 1)), bt = !0
            }
          }(pt, bt);
          return !!Gt && (ht(pt.update({
            selection: pt.selection.addRange(Rt.n.range(Gt.from, Gt.to), !1),
            effects: Lt.g.scrollIntoView(Gt.to)
          })), !0)
        },
        preventDefault: !0
      }];
    class pp {
      constructor(tt) {
        this.view = tt;
        let pt = this.query = tt.state.field(Pt).query.spec;

        function ht(tt, pt, ht) {
          return (0, At.e)("button", {
            class: "cm-button",
            name: tt,
            onclick: pt,
            type: "button"
          }, ht)
        }
        this.commit = this.commit.bind(this), this.searchField = (0, At.e)("input", {
          value: pt.search,
          placeholder: hp(tt, "Find"),
          "aria-label": hp(tt, "Find"),
          class: "cm-textfield",
          name: "search",
          form: "",
          "main-field": "true",
          onchange: this.commit,
          onkeyup: this.commit
        }), this.replaceField = (0, At.e)("input", {
          value: pt.replace,
          placeholder: hp(tt, "Replace"),
          "aria-label": hp(tt, "Replace"),
          class: "cm-textfield",
          name: "replace",
          form: "",
          onchange: this.commit,
          onkeyup: this.commit
        }), this.caseField = (0, At.e)("input", {
          type: "checkbox",
          name: "case",
          form: "",
          checked: pt.caseSensitive,
          onchange: this.commit
        }), this.reField = (0, At.e)("input", {
          type: "checkbox",
          name: "re",
          form: "",
          checked: pt.regexp,
          onchange: this.commit
        }), this.wordField = (0, At.e)("input", {
          type: "checkbox",
          name: "word",
          form: "",
          checked: pt.wholeWord,
          onchange: this.commit
        }), this.dom = (0, At.e)("div", {
          onkeydown: tt => this.keydown(tt),
          class: "cm-search"
        }, [this.searchField, ht("next", (() => yt(tt)), [hp(tt, "next")]), ht("prev", (() => Nt(tt)), [hp(tt, "previous")]), ht("select", (() => wt(tt)), [hp(tt, "all")]), (0, At.e)("label", null, [this.caseField, hp(tt, "match case")]), (0, At.e)("label", null, [this.reField, hp(tt, "regexp")]), (0, At.e)("label", null, [this.wordField, hp(tt, "by word")]), ...tt.state.readOnly ? [] : [(0, At.e)("br"), this.replaceField, ht("replace", (() => xt(tt)), [hp(tt, "replace")]), ht("replaceAll", (() => Ht(tt)), [hp(tt, "replace all")])], (0, At.e)("button", {
          name: "close",
          onclick: () => Jt(tt),
          "aria-label": hp(tt, "close"),
          type: "button"
        }, ["\xd7"])])
      }
      commit() {
        let tt = new Dt({
          search: this.searchField.value,
          caseSensitive: this.caseField.checked,
          regexp: this.reField.checked,
          wholeWord: this.wordField.checked,
          replace: this.replaceField.value
        });
        tt.eq(this.query) || (this.query = tt, this.view.dispatch({
          effects: Wt.of(tt)
        }))
      }
      keydown(tt) {
        (0, Lt.ab)(this.view, tt, "search-panel") ? tt.preventDefault(): 13 == tt.keyCode && tt.target == this.searchField ? (tt.preventDefault(), (tt.shiftKey ? Nt : yt)(this.view)) : 13 == tt.keyCode && tt.target == this.replaceField && (tt.preventDefault(), xt(this.view))
      }
      update(tt) {
        for (let pt of tt.transactions)
          for (let tt of pt.effects) tt.is(Wt) && !tt.value.eq(this.query) && this.setQuery(tt.value)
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
        return this.view.state.facet(Bt).top
      }
    }

    function hp(tt, pt) {
      return tt.state.phrase(pt)
    }
    const Lp = 30,
      Rp = /[\s\.,:;?!]/;

    function Ap(tt, pt) {
      let {
        from: ht,
        to: Rt
      } = pt, At = tt.state.doc.lineAt(ht), bt = tt.state.doc.lineAt(Rt).to, Ut = Math.max(At.from, ht - Lp), Gt = Math.min(bt, Rt + Lp), et = tt.state.sliceDoc(Ut, Gt);
      if (Ut != At.from)
        for (let Lt = 0; Lt < Lp; Lt++)
          if (!Rp.test(et[Lt + 1]) && Rp.test(et[Lt])) {
            et = et.slice(Lt);
            break
          } if (Gt != bt)
        for (let Lt = et.length - 1; Lt > et.length - Lp; Lt--)
          if (!Rp.test(et[Lt - 1]) && Rp.test(et[Lt])) {
            et = et.slice(0, Lt);
            break
          } return Lt.g.announce.of(`${tt.state.phrase("current match")}. ${et} ${tt.state.phrase("on line")} ${At.number}.`)
    }
    const bp = Lt.g.baseTheme({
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
      Up = [Pt, Rt.y.low(vt), bp]
  },
  57327: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => dt,
      f: () => kp,
      g: () => jR,
      k: () => Ub,
      l: () => Sp,
      m: () => Xt,
      o: () => sA,
      r: () => SR,
      v: () => UA,
      z: () => SA,
      B: () => zA,
      F: () => Tb,
      K: () => oA,
      G: () => db,
      O: () => fA,
      Q: () => cA,
      S: () => gR,
      T: () => jb,
      X: () => cp,
      Y: () => BA,
      Z: () => jA,
      ab: () => vR,
      eb: () => Lb,
      fb: () => hb,
      gb: () => yA
    });
    for (var Lt = ht(57322), Rt = ht(57330), At = {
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
      }, bt = {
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
      }, Ut = "undefined" != typeof navigator && /Mac/.test(navigator.platform), Gt = "undefined" != typeof navigator && /MSIE \d|Trident\/(?:[7-9]|\d{2,})\..*rv:(\d+)/.exec(navigator.userAgent), et = 0; et < 10; et++) At[48 + et] = At[96 + et] = String(et);
    for (et = 1; et <= 24; et++) At[et + 111] = "F" + et;
    for (et = 65; et <= 90; et++) At[et] = String.fromCharCode(et + 32), bt[et] = String.fromCharCode(et);
    for (var kt in At) bt.hasOwnProperty(kt) || (bt[kt] = At[kt]);
    var mt = ht(57339);
    let Tt = "undefined" != typeof navigator ? navigator : {
        userAgent: "",
        vendor: "",
        platform: ""
      },
      Ot = "undefined" != typeof document ? document : {
        documentElement: {
          style: {}
        }
      };
    const rt = /Edge\/(\d+)/.exec(Tt.userAgent),
      ft = /MSIE \d/.test(Tt.userAgent),
      Kt = /Trident\/(?:[7-9]|\d{2,})\..*rv:(\d+)/.exec(Tt.userAgent),
      it = !!(ft || Kt || rt),
      qt = !it && /gecko\/(\d+)/i.test(Tt.userAgent),
      ot = !it && /Chrome\/(\d+)/.exec(Tt.userAgent),
      It = "webkitFontSmoothing" in Ot.documentElement.style,
      Qt = !it && /Apple Computer/.test(Tt.vendor),
      Yt = Qt && (/Mobile\/\w+/.test(Tt.userAgent) || Tt.maxTouchPoints > 2);
    var Bt = {
      mac: Yt || /Mac/.test(Tt.platform),
      windows: /Win/.test(Tt.platform),
      linux: /Linux|X11/.test(Tt.platform),
      ie: it,
      ie_version: ft ? Ot.documentMode || 6 : Kt ? +Kt[1] : rt ? +rt[1] : 0,
      gecko: qt,
      gecko_version: qt ? +(/Firefox\/(\d+)/.exec(Tt.userAgent) || [0, 0])[1] : 0,
      chrome: !!ot,
      chrome_version: ot ? +ot[1] : 0,
      ios: Yt,
      android: /Android\b/.test(Tt.userAgent),
      webkit: It,
      webkit_version: It ? +(/\bAppleWebKit\/(\d+)/.exec(Tt.userAgent) || [0, 0])[1] : 0,
      safari: Qt,
      safari_version: Qt ? +(/\bVersion\/(\d+(\.\d+)?)/.exec(Tt.userAgent) || [0, 0])[1] : 0,
      tabSize: null != Ot.documentElement.style.tabSize ? "tab-size" : "-moz-tab-size"
    };

    function Dt(tt, pt) {
      for (let ht in tt) "class" == ht && pt.class ? pt.class += " " + tt.class : "style" == ht && pt.style ? pt.style += ";" + tt.style : pt[ht] = tt[ht];
      return pt
    }
    const Mt = Object.create(null);

    function Ct(tt, pt, ht) {
      if (tt == pt) return !0;
      tt || (tt = Mt), pt || (pt = Mt);
      let Lt = Object.keys(tt),
        Rt = Object.keys(pt);
      if (Lt.length - (ht && Lt.indexOf(ht) > -1 ? 1 : 0) != Rt.length - (ht && Rt.indexOf(ht) > -1 ? 1 : 0)) return !1;
      for (let At of Lt)
        if (At != ht && (-1 == Rt.indexOf(At) || tt[At] !== pt[At])) return !1;
      return !0
    }

    function jt(tt, pt, ht) {
      let Lt = !1;
      if (pt)
        for (let Rt in pt) ht && Rt in ht || (Lt = !0, "style" == Rt ? tt.style.cssText = "" : tt.removeAttribute(Rt));
      if (ht)
        for (let Rt in ht) pt && pt[Rt] == ht[Rt] || (Lt = !0, "style" == Rt ? tt.style.cssText = ht[Rt] : tt.setAttribute(Rt, ht[Rt]));
      return Lt
    }

    function lt(tt) {
      let pt = Object.create(null);
      for (let ht = 0; ht < tt.attributes.length; ht++) {
        let Lt = tt.attributes[ht];
        pt[Lt.name] = Lt.value
      }
      return pt
    }
    class Xt {
      eq(tt) {
        return !1
      }
      updateDOM(tt, pt, ht) {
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
      coordsAt(tt, pt, ht) {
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
    var st = function(tt) {
      return tt[tt.Text = 0] = "Text", tt[tt.WidgetBefore = 1] = "WidgetBefore", tt[tt.WidgetAfter = 2] = "WidgetAfter", tt[tt.WidgetRange = 3] = "WidgetRange", tt
    }(st || (st = {}));
    class dt extends Lt.D {
      constructor(tt, pt, ht, Lt) {
        super(), this.startSide = tt, this.endSide = pt, this.widget = ht, this.spec = Lt
      }
      get heightRelevant() {
        return !1
      }
      static mark(tt) {
        return new Wt(tt)
      }
      static widget(tt) {
        let pt = Math.max(-1e4, Math.min(1e4, tt.side || 0)),
          ht = !!tt.block;
        return pt += ht && !tt.inlineOrder ? pt > 0 ? 3e8 : -4e8 : pt > 0 ? 1e8 : -1e8, new Pt(tt, pt, pt, ht, tt.widget || null, !1)
      }
      static replace(tt) {
        let pt, ht, Lt = !!tt.block;
        if (tt.isBlockGap) pt = -5e8, ht = 4e8;
        else {
          let {
            start: Rt,
            end: At
          } = gt(tt, Lt);
          pt = (Rt ? Lt ? -3e8 : -1 : 5e8) - 1, ht = 1 + (At ? Lt ? 2e8 : 1 : -6e8)
        }
        return new Pt(tt, pt, ht, Lt, tt.widget || null, !0)
      }
      static line(tt) {
        return new ut(tt)
      }
      static set(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return Lt.B.of(tt, pt)
      }
      hasHeight() {
        return !!this.widget && this.widget.estimatedHeight > -1
      }
    }
    dt.none = Lt.B.empty;
    class Wt extends dt {
      constructor(tt) {
        let {
          start: pt,
          end: ht
        } = gt(tt);
        super(pt ? -1 : 5e8, ht ? 1 : -6e8, null, tt), this.tagName = tt.tagName || "span", this.attrs = tt.class && tt.attributes ? Dt(tt.attributes, {
          class: tt.class
        }) : tt.class ? {
          class: tt.class
        } : tt.attributes || Mt
      }
      eq(tt) {
        return this == tt || tt instanceof Wt && this.tagName == tt.tagName && Ct(this.attrs, tt.attrs)
      }
      range(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : tt;
        if (tt >= pt) throw new RangeError("Mark decorations may not be empty");
        return super.range(tt, pt)
      }
    }
    Wt.prototype.point = !1;
    class ut extends dt {
      constructor(tt) {
        super(-2e8, -2e8, null, tt)
      }
      eq(tt) {
        return tt instanceof ut && this.spec.class == tt.spec.class && Ct(this.spec.attributes, tt.spec.attributes)
      }
      range(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : tt;
        if (pt != tt) throw new RangeError("Line decoration ranges must be zero-length");
        return super.range(tt, pt)
      }
    }
    ut.prototype.mapMode = Lt.u.TrackBefore, ut.prototype.point = !0;
    class Pt extends dt {
      constructor(tt, pt, ht, Rt, At, bt) {
        super(pt, ht, At, tt), this.block = Rt, this.isReplace = bt, this.mapMode = Rt ? pt <= 0 ? Lt.u.TrackBefore : Lt.u.TrackAfter : Lt.u.TrackDel
      }
      get type() {
        return this.startSide != this.endSide ? st.WidgetRange : this.startSide <= 0 ? st.WidgetBefore : st.WidgetAfter
      }
      get heightRelevant() {
        return this.block || !!this.widget && (this.widget.estimatedHeight >= 5 || this.widget.lineBreaks > 0)
      }
      eq(tt) {
        return tt instanceof Pt && (pt = this.widget, ht = tt.widget, pt == ht || !!(pt && ht && pt.compare(ht))) && this.block == tt.block && this.startSide == tt.startSide && this.endSide == tt.endSide;
        var pt, ht
      }
      range(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : tt;
        if (this.isReplace && (tt > pt || tt == pt && this.startSide > 0 && this.endSide <= 0)) throw new RangeError("Invalid range for replacement decoration");
        if (!this.isReplace && pt != tt) throw new RangeError("Widget decorations can only have zero-length ranges");
        return super.range(tt, pt)
      }
    }

    function gt(tt) {
      let pt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
        {
          inclusiveStart: ht,
          inclusiveEnd: Lt
        } = tt;
      return null == ht && (ht = tt.inclusive), null == Lt && (Lt = tt.inclusive), {
        start: null !== ht && void 0 !== ht ? ht : pt,
        end: null !== Lt && void 0 !== Lt ? Lt : pt
      }
    }

    function Ft(tt, pt, ht) {
      let Lt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        Rt = ht.length - 1;
      Rt >= 0 && ht[Rt] + Lt >= tt ? ht[Rt] = Math.max(ht[Rt], pt) : ht.push(tt, pt)
    }
    Pt.prototype.point = !0;
    class nt extends Lt.D {
      constructor(tt, pt) {
        super(), this.tagName = tt, this.attributes = pt
      }
      eq(tt) {
        return tt == this || tt instanceof nt && this.tagName == tt.tagName && Ct(this.attributes, tt.attributes)
      }
      static create(tt) {
        return new nt(tt.tagName, tt.attributes || Mt)
      }
      static set(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return Lt.B.of(tt, pt)
      }
    }

    function vt(tt) {
      let pt;
      return pt = 11 == tt.nodeType ? tt.getSelection ? tt : tt.ownerDocument : tt, pt.getSelection()
    }

    function Zt(tt, pt) {
      return !!pt && (tt == pt || tt.contains(1 != pt.nodeType ? pt.parentNode : pt))
    }

    function yt(tt, pt) {
      if (!pt.anchorNode) return !1;
      try {
        return Zt(tt, pt.anchorNode)
      } catch (ht) {
        return !1
      }
    }

    function Nt(tt) {
      return 3 == tt.nodeType ? Rp(tt, 0, tt.nodeValue.length).getClientRects() : 1 == tt.nodeType ? tt.getClientRects() : []
    }

    function wt(tt, pt, ht, Lt) {
      return !!ht && (Vt(tt, pt, ht, Lt, -1) || Vt(tt, pt, ht, Lt, 1))
    }

    function xt(tt) {
      for (var pt = 0;; pt++)
        if (!(tt = tt.previousSibling)) return pt
    }

    function Ht(tt) {
      return 1 == tt.nodeType && /^(DIV|P|LI|UL|OL|BLOCKQUOTE|DD|DT|H\d|SECTION|PRE)$/.test(tt.nodeName)
    }

    function Vt(tt, pt, ht, Lt, Rt) {
      for (;;) {
        if (tt == ht && pt == Lt) return !0;
        if (pt == (Rt < 0 ? 0 : ct(tt))) {
          if ("DIV" == tt.nodeName) return !1;
          let ht = tt.parentNode;
          if (!ht || 1 != ht.nodeType) return !1;
          pt = xt(tt) + (Rt < 0 ? 0 : 1), tt = ht
        } else {
          if (1 != tt.nodeType) return !1;
          if (1 == (tt = tt.childNodes[pt + (Rt < 0 ? -1 : 0)]).nodeType && "false" == tt.contentEditable) return !1;
          pt = Rt < 0 ? ct(tt) : 0
        }
      }
    }

    function ct(tt) {
      return 3 == tt.nodeType ? tt.nodeValue.length : tt.childNodes.length
    }

    function zt(tt, pt) {
      let ht = pt ? tt.left : tt.right;
      return {
        left: ht,
        right: ht,
        top: tt.top,
        bottom: tt.bottom
      }
    }

    function Et(tt) {
      let pt = tt.visualViewport;
      return pt ? {
        left: 0,
        right: pt.width,
        top: 0,
        bottom: pt.height
      } : {
        left: 0,
        right: tt.innerWidth,
        top: 0,
        bottom: tt.innerHeight
      }
    }

    function St(tt, pt) {
      let ht = pt.width / tt.offsetWidth,
        Lt = pt.height / tt.offsetHeight;
      return (ht > .995 && ht < 1.005 || !isFinite(ht) || Math.abs(pt.width - tt.offsetWidth) < 1) && (ht = 1), (Lt > .995 && Lt < 1.005 || !isFinite(Lt) || Math.abs(pt.height - tt.offsetHeight) < 1) && (Lt = 1), {
        scaleX: ht,
        scaleY: Lt
      }
    }

    function Jt(tt) {
      let pt = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
        ht = tt.ownerDocument,
        Lt = null,
        Rt = null;
      for (let At = tt.parentNode; At && (At != ht.body && (pt && !Lt || !Rt));)
        if (1 == At.nodeType) !Rt && At.scrollHeight > At.clientHeight && (Rt = At), pt && !Lt && At.scrollWidth > At.clientWidth && (Lt = At), At = At.assignedSlot || At.parentNode;
        else {
          if (11 != At.nodeType) break;
          At = At.host
        } return {
        x: Lt,
        y: Rt
      }
    }
    nt.prototype.startSide = nt.prototype.endSide = -1;
    class tp {
      constructor() {
        this.anchorNode = null, this.anchorOffset = 0, this.focusNode = null, this.focusOffset = 0
      }
      eq(tt) {
        return this.anchorNode == tt.anchorNode && this.anchorOffset == tt.anchorOffset && this.focusNode == tt.focusNode && this.focusOffset == tt.focusOffset
      }
      setRange(tt) {
        let {
          anchorNode: pt,
          focusNode: ht
        } = tt;
        this.set(pt, Math.min(tt.anchorOffset, pt ? ct(pt) : 0), ht, Math.min(tt.focusOffset, ht ? ct(ht) : 0))
      }
      set(tt, pt, ht, Lt) {
        this.anchorNode = tt, this.anchorOffset = pt, this.focusNode = ht, this.focusOffset = Lt
      }
    }
    let pp, hp = null;

    function Lp(tt) {
      if (tt.setActive) return tt.setActive();
      if (hp) return tt.focus(hp);
      let pt = [];
      for (let ht = tt; ht && (pt.push(ht, ht.scrollTop, ht.scrollLeft), ht != ht.ownerDocument); ht = ht.parentNode);
      if (tt.focus(null == hp ? {
          get preventScroll() {
            return hp = {
              preventScroll: !0
            }, !0
          }
        } : void 0), !hp) {
        hp = !1;
        for (let tt = 0; tt < pt.length;) {
          let ht = pt[tt++],
            Lt = pt[tt++],
            Rt = pt[tt++];
          ht.scrollTop != Lt && (ht.scrollTop = Lt), ht.scrollLeft != Rt && (ht.scrollLeft = Rt)
        }
      }
    }

    function Rp(tt, pt) {
      let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : pt,
        Lt = pp || (pp = document.createRange());
      return Lt.setEnd(tt, ht), Lt.setStart(tt, pt), Lt
    }

    function Ap(tt, pt, ht, Lt) {
      let Rt = {
        key: pt,
        code: pt,
        keyCode: ht,
        which: ht,
        cancelable: !0
      };
      Lt && ({
        altKey: Rt.altKey,
        ctrlKey: Rt.ctrlKey,
        shiftKey: Rt.shiftKey,
        metaKey: Rt.metaKey
      } = Lt);
      let At = new KeyboardEvent("keydown", Rt);
      At.synthetic = !0, tt.dispatchEvent(At);
      let bt = new KeyboardEvent("keyup", Rt);
      return bt.synthetic = !0, tt.dispatchEvent(bt), At.defaultPrevented || bt.defaultPrevented
    }

    function bp(tt) {
      return tt instanceof Window ? tt.pageYOffset > Math.max(0, tt.document.documentElement.scrollHeight - tt.innerHeight - 4) : tt.scrollTop > Math.max(1, tt.scrollHeight - tt.clientHeight - 4)
    }

    function Up(tt, pt) {
      for (let ht = tt, Lt = pt;;) {
        if (3 == ht.nodeType && Lt > 0) return {
          node: ht,
          offset: Lt
        };
        if (1 == ht.nodeType && Lt > 0) {
          if ("false" == ht.contentEditable) return null;
          ht = ht.childNodes[Lt - 1], Lt = ct(ht)
        } else {
          if (!ht.parentNode || Ht(ht)) return null;
          Lt = xt(ht), ht = ht.parentNode
        }
      }
    }

    function Gp(tt, pt) {
      for (let ht = tt, Lt = pt;;) {
        if (3 == ht.nodeType && Lt < ht.nodeValue.length) return {
          node: ht,
          offset: Lt
        };
        if (1 == ht.nodeType && Lt < ht.childNodes.length) {
          if ("false" == ht.contentEditable) return null;
          ht = ht.childNodes[Lt], Lt = 0
        } else {
          if (!ht.parentNode || Ht(ht)) return null;
          Lt = xt(ht) + 1, ht = ht.parentNode
        }
      }
    }
    Bt.safari && Bt.safari_version >= 26 && (hp = !1);
    class ep {
      constructor(tt, pt) {
        let ht = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        this.node = tt, this.offset = pt, this.precise = ht
      }
      static before(tt, pt) {
        return new ep(tt.parentNode, xt(tt), pt)
      }
      static after(tt, pt) {
        return new ep(tt.parentNode, xt(tt) + 1, pt)
      }
    }
    var kp = function(tt) {
      return tt[tt.LTR = 0] = "LTR", tt[tt.RTL = 1] = "RTL", tt
    }(kp || (kp = {}));
    const mp = kp.LTR,
      Tp = kp.RTL;

    function Op(tt) {
      let pt = [];
      for (let ht = 0; ht < tt.length; ht++) pt.push(1 << +tt[ht]);
      return pt
    }
    const rp = Op("88888888888888888888888888888888888666888888787833333333337888888000000000000000000000000008888880000000000000000000000000088888888888888888888888888888888888887866668888088888663380888308888800000000000000000000000800000000000000000000000000000008"),
      fp = Op("4444448826627288999999999992222222222222222222222222222222222222222222222229999999999999999999994444444444644222822222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222999999949999999229989999223333333333"),
      Kp = Object.create(null),
      ip = [];
    for (let Wb of ["()", "[]", "{}"]) {
      let tt = Wb.charCodeAt(0),
        pt = Wb.charCodeAt(1);
      Kp[tt] = pt, Kp[pt] = -tt
    }

    function qp(tt) {
      return tt <= 247 ? rp[tt] : 1424 <= tt && tt <= 1524 ? 2 : 1536 <= tt && tt <= 1785 ? fp[tt - 1536] : 1774 <= tt && tt <= 2220 ? 4 : 8192 <= tt && tt <= 8204 ? 256 : 64336 <= tt && tt <= 65023 ? 4 : 1
    }
    const op = /[\u0590-\u05f4\u0600-\u06ff\u0700-\u08ac\ufb50-\ufdff]/;
    class Ip {
      get dir() {
        return this.level % 2 ? Tp : mp
      }
      constructor(tt, pt, ht) {
        this.from = tt, this.to = pt, this.level = ht
      }
      side(tt, pt) {
        return this.dir == pt == tt ? this.to : this.from
      }
      forward(tt, pt) {
        return tt == (this.dir == pt)
      }
      static find(tt, pt, ht, Lt) {
        let Rt = -1;
        for (let At = 0; At < tt.length; At++) {
          let bt = tt[At];
          if (bt.from <= pt && bt.to >= pt) {
            if (bt.level == ht) return At;
            (Rt < 0 || (0 != Lt ? Lt < 0 ? bt.from < pt : bt.to > pt : tt[Rt].level > bt.level)) && (Rt = At)
          }
        }
        if (Rt < 0) throw new RangeError("Index out of range");
        return Rt
      }
    }

    function Qp(tt, pt) {
      if (tt.length != pt.length) return !1;
      for (let ht = 0; ht < tt.length; ht++) {
        let Lt = tt[ht],
          Rt = pt[ht];
        if (Lt.from != Rt.from || Lt.to != Rt.to || Lt.direction != Rt.direction || !Qp(Lt.inner, Rt.inner)) return !1
      }
      return !0
    }
    const Yp = [];

    function Bp(tt, pt, ht, Lt, Rt, At, bt) {
      let Ut = Lt % 2 ? 2 : 1;
      if (Lt % 2 == Rt % 2)
        for (let Gt = pt, et = 0; Gt < ht;) {
          let pt = !0,
            kt = !1;
          if (et == At.length || Gt < At[et].from) {
            let tt = Yp[Gt];
            tt != Ut && (pt = !1, kt = 16 == tt)
          }
          let mt = pt || 1 != Ut ? null : [],
            Tt = pt ? Lt : Lt + 1,
            Ot = Gt;
          tt: for (;;)
            if (et < At.length && Ot == At[et].from) {
              if (kt) break tt;
              let rt = At[et];
              if (!pt)
                for (let tt = rt.to, pt = et + 1;;) {
                  if (tt == ht) break tt;
                  if (!(pt < At.length && At[pt].from == tt)) {
                    if (Yp[tt] == Ut) break tt;
                    break
                  }
                  tt = At[pt++].to
                }
              if (et++, mt) mt.push(rt);
              else {
                rt.from > Gt && bt.push(new Ip(Gt, rt.from, Tt)), Dp(tt, rt.direction == mp != !(Tt % 2) ? Lt + 1 : Lt, Rt, rt.inner, rt.from, rt.to, bt), Gt = rt.to
              }
              Ot = rt.to
            } else {
              if (Ot == ht || (pt ? Yp[Ot] != Ut : Yp[Ot] == Ut)) break;
              Ot++
            } mt ? Bp(tt, Gt, Ot, Lt + 1, Rt, mt, bt) : Gt < Ot && bt.push(new Ip(Gt, Ot, Tt)), Gt = Ot
        } else
          for (let Gt = ht, et = At.length; Gt > pt;) {
            let ht = !0,
              kt = !1;
            if (!et || Gt > At[et - 1].to) {
              let tt = Yp[Gt - 1];
              tt != Ut && (ht = !1, kt = 16 == tt)
            }
            let mt = ht || 1 != Ut ? null : [],
              Tt = ht ? Lt : Lt + 1,
              Ot = Gt;
            tt: for (;;)
              if (et && Ot == At[et - 1].to) {
                if (kt) break tt;
                let rt = At[--et];
                if (!ht)
                  for (let tt = rt.from, ht = et;;) {
                    if (tt == pt) break tt;
                    if (!ht || At[ht - 1].to != tt) {
                      if (Yp[tt - 1] == Ut) break tt;
                      break
                    }
                    tt = At[--ht].from
                  }
                if (mt) mt.push(rt);
                else {
                  rt.to < Gt && bt.push(new Ip(rt.to, Gt, Tt)), Dp(tt, rt.direction == mp != !(Tt % 2) ? Lt + 1 : Lt, Rt, rt.inner, rt.from, rt.to, bt), Gt = rt.from
                }
                Ot = rt.from
              } else {
                if (Ot == pt || (ht ? Yp[Ot - 1] != Ut : Yp[Ot - 1] == Ut)) break;
                Ot--
              } mt ? Bp(tt, Ot, Gt, Lt + 1, Rt, mt, bt) : Ot < Gt && bt.push(new Ip(Ot, Gt, Tt)), Gt = Ot
          }
    }

    function Dp(tt, pt, ht, Lt, Rt, At, bt) {
      let Ut = pt % 2 ? 2 : 1;
      ! function(tt, pt, ht, Lt, Rt) {
        for (let At = 0; At <= Lt.length; At++) {
          let bt = At ? Lt[At - 1].to : pt,
            Ut = At < Lt.length ? Lt[At].from : ht,
            Gt = At ? 256 : Rt;
          for (let pt = bt, ht = Gt, Lt = Gt; pt < Ut; pt++) {
            let Rt = qp(tt.charCodeAt(pt));
            512 == Rt ? Rt = ht : 8 == Rt && 4 == Lt && (Rt = 16), Yp[pt] = 4 == Rt ? 2 : Rt, 7 & Rt && (Lt = Rt), ht = Rt
          }
          for (let tt = bt, pt = Gt, Lt = Gt; tt < Ut; tt++) {
            let Rt = Yp[tt];
            if (128 == Rt) tt < Ut - 1 && pt == Yp[tt + 1] && 24 & pt ? Rt = Yp[tt] = pt : Yp[tt] = 256;
            else if (64 == Rt) {
              let Rt = tt + 1;
              for (; Rt < Ut && 64 == Yp[Rt];) Rt++;
              let At = tt && 8 == pt || Rt < ht && 8 == Yp[Rt] ? 1 == Lt ? 1 : 8 : 256;
              for (let pt = tt; pt < Rt; pt++) Yp[pt] = At;
              tt = Rt - 1
            } else 8 == Rt && 1 == Lt && (Yp[tt] = 1);
            pt = Rt, 7 & Rt && (Lt = Rt)
          }
        }
      }(tt, Rt, At, Lt, Ut),
      function(tt, pt, ht, Lt, Rt) {
        let At = 1 == Rt ? 2 : 1;
        for (let bt = 0, Ut = 0, Gt = 0; bt <= Lt.length; bt++) {
          let et = bt ? Lt[bt - 1].to : pt,
            kt = bt < Lt.length ? Lt[bt].from : ht;
          for (let pt, ht, Lt, bt = et; bt < kt; bt++)
            if (ht = Kp[pt = tt.charCodeAt(bt)])
              if (ht < 0) {
                for (let tt = Ut - 3; tt >= 0; tt -= 3)
                  if (ip[tt + 1] == -ht) {
                    let pt = ip[tt + 2],
                      ht = 2 & pt ? Rt : 4 & pt ? 1 & pt ? At : Rt : 0;
                    ht && (Yp[bt] = Yp[ip[tt]] = ht), Ut = tt;
                    break
                  }
              } else {
                if (189 == ip.length) break;
                ip[Ut++] = bt, ip[Ut++] = pt, ip[Ut++] = Gt
              }
          else if (2 == (Lt = Yp[bt]) || 1 == Lt) {
            let tt = Lt == Rt;
            Gt = tt ? 0 : 1;
            for (let pt = Ut - 3; pt >= 0; pt -= 3) {
              let ht = ip[pt + 2];
              if (2 & ht) break;
              if (tt) ip[pt + 2] |= 2;
              else {
                if (4 & ht) break;
                ip[pt + 2] |= 4
              }
            }
          }
        }
      }(tt, Rt, At, Lt, Ut),
      function(tt, pt, ht, Lt) {
        for (let Rt = 0, At = Lt; Rt <= ht.length; Rt++) {
          let bt = Rt ? ht[Rt - 1].to : tt,
            Ut = Rt < ht.length ? ht[Rt].from : pt;
          for (let Gt = bt; Gt < Ut;) {
            let bt = Yp[Gt];
            if (256 == bt) {
              let bt = Gt + 1;
              for (;;)
                if (bt == Ut) {
                  if (Rt == ht.length) break;
                  bt = ht[Rt++].to, Ut = Rt < ht.length ? ht[Rt].from : pt
                } else {
                  if (256 != Yp[bt]) break;
                  bt++
                } let et = 1 == At,
                kt = et == (1 == (bt < pt ? Yp[bt] : Lt)) ? et ? 1 : 2 : Lt;
              for (let pt = bt, Lt = Rt, At = Lt ? ht[Lt - 1].to : tt; pt > Gt;) pt == At && (pt = ht[--Lt].from, At = Lt ? ht[Lt - 1].to : tt), Yp[--pt] = kt;
              Gt = bt
            } else At = bt, Gt++
          }
        }
      }(Rt, At, Lt, Ut), Bp(tt, Rt, At, pt, ht, Lt, bt)
    }

    function Mp(tt, pt, ht) {
      if (!tt) return [new Ip(0, 0, pt == Tp ? 1 : 0)];
      if (pt == mp && !ht.length && !op.test(tt)) return Cp(tt.length);
      if (ht.length)
        for (; tt.length > Yp.length;) Yp[Yp.length] = 256;
      let Lt = [],
        Rt = pt == mp ? 0 : 1;
      return Dp(tt, Rt, Rt, ht, 0, tt.length, Lt), Lt
    }

    function Cp(tt) {
      return [new Ip(0, tt, 0)]
    }
    let jp = "";

    function lp(tt, pt, ht, Rt, At) {
      var bt;
      let Ut = Rt.head - tt.from,
        Gt = Ip.find(pt, Ut, null !== (bt = Rt.bidiLevel) && void 0 !== bt ? bt : -1, Rt.assoc),
        et = pt[Gt],
        kt = et.side(At, ht);
      if (Ut == kt) {
        let tt = Gt += At ? 1 : -1;
        if (tt < 0 || tt >= pt.length) return null;
        et = pt[Gt = tt], Ut = et.side(!At, ht), kt = et.side(At, ht)
      }
      let mt = (0, Lt.$)(tt.text, Ut, et.forward(At, ht));
      (mt < et.from || mt > et.to) && (mt = kt), jp = tt.text.slice(Math.min(Ut, mt), Math.max(Ut, mt));
      let Tt = Gt == (At ? pt.length - 1 : 0) ? null : pt[Gt + (At ? 1 : -1)];
      return Tt && mt == kt && Tt.level + (At ? 0 : 1) < et.level ? Lt.n.cursor(Tt.side(!At, ht) + tt.from, Tt.forward(At, ht) ? 1 : -1, Tt.level) : Lt.n.cursor(mt + tt.from, et.forward(At, ht) ? -1 : 1, et.level)
    }

    function Xp(tt, pt, ht) {
      for (let Lt = pt; Lt < ht; Lt++) {
        let pt = qp(tt.charCodeAt(Lt));
        if (1 == pt) return mp;
        if (2 == pt || 4 == pt) return Tp
      }
      return mp
    }
    const sp = Lt.r.define(),
      dp = Lt.r.define(),
      Wp = Lt.r.define(),
      Pp = Lt.r.define(),
      gp = Lt.r.define(),
      Fp = Lt.r.define(),
      np = Lt.r.define(),
      vp = Lt.r.define(),
      Zp = Lt.r.define(),
      yp = Lt.r.define({
        combine: tt => tt.some((tt => tt))
      }),
      Np = Lt.r.define({
        combine: tt => tt.some((tt => tt))
      }),
      wp = Lt.r.define();
    class xp {
      constructor(tt, pt, ht, Lt, Rt) {
        let At = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        this.range = tt, this.y = pt, this.x = ht, this.yMargin = Lt, this.xMargin = Rt, this.isSnapshot = At
      }
      map(tt) {
        return tt.empty ? this : new xp(this.range.map(tt), this.y, this.x, this.yMargin, this.xMargin, this.isSnapshot)
      }
      clip(tt) {
        return this.range.to <= tt.doc.length ? this : new xp(Lt.n.cursor(tt.doc.length), this.y, this.x, this.yMargin, this.xMargin, this.isSnapshot)
      }
    }
    const Hp = Lt.H.define({
        map: (tt, pt) => tt.map(pt)
      }),
      Vp = Lt.H.define();

    function cp(tt, pt, ht) {
      let Lt = tt.facet(Pp);
      Lt.length ? Lt[0](pt) : window.onerror && window.onerror(String(pt), ht, void 0, void 0, pt) || (ht ? console.error(ht + ":", pt) : console.error(pt))
    }
    const zp = Lt.r.define({
      combine: tt => !tt.length || tt[0]
    });
    let ap = 0;
    const Ep = Lt.r.define({
      combine: tt => tt.filter(((pt, ht) => {
        for (let Lt = 0; Lt < ht; Lt++)
          if (tt[Lt].plugin == pt.plugin) return !1;
        return !0
      }))
    });
    class Sp {
      constructor(tt, pt, ht, Lt, Rt) {
        this.id = tt, this.create = pt, this.domEventHandlers = ht, this.domEventObservers = Lt, this.baseExtensions = Rt(this), this.extension = this.baseExtensions.concat(Ep.of({
          plugin: this,
          arg: void 0
        }))
      }
      of(tt) {
        return this.baseExtensions.concat(Ep.of({
          plugin: this,
          arg: tt
        }))
      }
      static define(tt, pt) {
        const {
          eventHandlers: ht,
          eventObservers: Lt,
          provide: Rt,
          Mp: At
        } = pt || {};
        return new Sp(ap++, tt, ht, Lt, (tt => {
          let pt = [];
          return At && pt.push(hh.of((pt => {
            let ht = pt.plugin(tt);
            return ht ? At(ht) : dt.none
          }))), Rt && pt.push(Rt(tt)), pt
        }))
      }
      static fromClass(tt, pt) {
        return Sp.define(((pt, ht) => new tt(pt, ht)), pt)
      }
    }
    class Jp {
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
            } catch (pt) {
              if (cp(tt.state, pt, "CodeMirror plugin crashed"), this.value.destroy) try {
                this.value.destroy()
              } catch (ht) {}
              this.deactivate()
            }
          }
        } else if (this.spec) try {
          this.value = this.spec.plugin.create(tt, this.spec.arg)
        } catch (pt) {
          cp(tt.state, pt, "CodeMirror plugin crashed"), this.deactivate()
        }
        return this
      }
      destroy(tt) {
        var pt;
        if (null === (pt = this.value) || void 0 === pt ? void 0 : pt.destroy) try {
          this.value.destroy()
        } catch (ht) {
          cp(tt.state, ht, "CodeMirror plugin crashed")
        }
      }
      deactivate() {
        this.spec = this.value = null
      }
    }
    const th = Lt.r.define(),
      ph = Lt.r.define(),
      hh = Lt.r.define(),
      Lh = Lt.r.define(),
      Rh = Lt.r.define(),
      Ah = Lt.r.define(),
      bh = Lt.r.define();

    function Uh(tt, pt) {
      let ht = tt.state.facet(bh);
      if (!ht.length) return ht;
      let Rt = ht.map((pt => pt instanceof Function ? pt(tt) : pt)),
        At = [];
      return Lt.B.spans(Rt, pt.from, pt.to, {
        point() {},
        span(tt, ht, Lt, Rt) {
          let bt = tt - pt.from,
            Ut = ht - pt.from,
            Gt = At;
          for (let At = Lt.length - 1; At >= 0; At--, Rt--) {
            let tt, ht = Lt[At].spec.bidiIsolate;
            if (null == ht && (ht = Xp(pt.text, bt, Ut)), Rt > 0 && Gt.length && (tt = Gt[Gt.length - 1]).to == bt && tt.direction == ht) tt.to = Ut, Gt = tt.inner;
            else {
              let tt = {
                from: bt,
                to: Ut,
                direction: ht,
                inner: []
              };
              Gt.push(tt), Gt = tt.inner
            }
          }
        }
      }), At
    }
    const Gh = Lt.r.define();

    function eh(tt) {
      let pt = 0,
        ht = 0,
        Lt = 0,
        Rt = 0;
      for (let At of tt.state.facet(Gh)) {
        let bt = At(tt);
        bt && (null != bt.left && (pt = Math.max(pt, bt.left)), null != bt.right && (ht = Math.max(ht, bt.right)), null != bt.top && (Lt = Math.max(Lt, bt.top)), null != bt.bottom && (Rt = Math.max(Rt, bt.bottom)))
      }
      return {
        left: pt,
        right: ht,
        top: Lt,
        bottom: Rt
      }
    }
    const kh = Lt.r.define();
    class mh {
      constructor(tt, pt, ht, Lt) {
        this.fromA = tt, this.toA = pt, this.fromB = ht, this.toB = Lt
      }
      join(tt) {
        return new mh(Math.min(this.fromA, tt.fromA), Math.max(this.toA, tt.toA), Math.min(this.fromB, tt.fromB), Math.max(this.toB, tt.toB))
      }
      addToSet(tt) {
        let pt = tt.length,
          ht = this;
        for (; pt > 0; pt--) {
          let Lt = tt[pt - 1];
          if (!(Lt.fromA > ht.toA)) {
            if (Lt.toA < ht.fromA) break;
            ht = ht.join(Lt), tt.splice(pt - 1, 1)
          }
        }
        return tt.splice(pt, 0, ht), tt
      }
      static extendWithRanges(tt, pt) {
        if (0 == pt.length) return tt;
        let ht = [];
        for (let Lt = 0, Rt = 0, At = 0;;) {
          let bt = Lt < tt.length ? tt[Lt].fromB : 1e9,
            Ut = Rt < pt.length ? pt[Rt] : 1e9,
            Gt = Math.min(bt, Ut);
          if (1e9 == Gt) break;
          let et = Gt + At,
            kt = Gt,
            mt = et;
          for (;;)
            if (Rt < pt.length && pt[Rt] <= kt) {
              let ht = pt[Rt + 1];
              Rt += 2, kt = Math.max(kt, ht);
              for (let pt = Lt; pt < tt.length && tt[pt].fromB <= kt; pt++) At = tt[pt].toA - tt[pt].toB;
              mt = Math.max(mt, ht + At)
            } else {
              if (!(Lt < tt.length && tt[Lt].fromB <= kt)) break;
              {
                let pt = tt[Lt++];
                kt = Math.max(kt, pt.toB), mt = Math.max(mt, pt.toA), At = pt.toA - pt.toB
              }
            } ht.push(new mh(et, mt, Gt, kt))
        }
        return ht
      }
    }
    class Th {
      constructor(tt, pt, ht) {
        this.view = tt, this.state = pt, this.transactions = ht, this.flags = 0, this.startState = tt.state, this.changes = Lt.ChangeSet.empty(this.startState.doc.length);
        for (let Lt of ht) this.changes = this.changes.compose(Lt.changes);
        let Rt = [];
        this.changes.iterChangedRanges(((tt, pt, ht, Lt) => Rt.push(new mh(tt, pt, ht, Lt)))), this.changedRanges = Rt
      }
      static create(tt, pt, ht) {
        return new Th(tt, pt, ht)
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
    const Oh = [];
    class rh {
      constructor(tt, pt) {
        let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this.dom = tt, this.length = pt, this.flags = ht, this.parent = null, tt.cmTile = this
      }
      get breakAfter() {
        return 1 & this.flags
      }
      get children() {
        return Oh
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
          tt && function(tt, pt) {
            for (let ht = tt.attributes.length - 1; ht >= 0; ht--) {
              let Lt = tt.attributes[ht].name;
              null == pt[Lt] && tt.removeAttribute(Lt)
            }
            for (let ht in pt) {
              let Lt = pt[ht];
              "style" == ht ? tt.style.cssText = Lt : tt.getAttribute(ht) != Lt && tt.setAttribute(ht, Lt)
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
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.posAtStart;
        for (let ht of this.children) {
          if (ht == tt) return pt;
          pt += ht.length + ht.breakAfter
        }
        throw new RangeError("Invalid child in posBefore")
      }
      posAfter(tt) {
        return this.posBefore(tt) + tt.length
      }
      covers(tt) {
        return !0
      }
      coordsIn(tt, pt) {
        return null
      }
      domPosFor(tt, pt) {
        let ht = xt(this.dom),
          Lt = this.length ? tt > 0 : pt > 0;
        return new ep(this.parent.dom, ht + (Lt ? 1 : 0), 0 == tt || tt == this.length)
      }
      markDirty(tt) {
        this.flags &= -3, tt && (this.flags |= 4), this.parent && 2 & this.parent.flags && this.parent.markDirty(!1)
      }
      get overrideDOMText() {
        return null
      }
      get root() {
        for (let tt = this; tt; tt = tt.parent)
          if (tt instanceof ih) return tt;
        return null
      }
      static get(tt) {
        return tt.cmTile
      }
    }
    class fh extends rh {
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
        let pt, ht = this.dom,
          Lt = null,
          Rt = (null === tt || void 0 === tt ? void 0 : tt.node) == ht ? tt : null,
          At = 0;
        for (let bt of this.children) {
          if (bt.sync(tt), At += bt.length + bt.breakAfter, pt = Lt ? Lt.nextSibling : ht.firstChild, Rt && pt != bt.dom && (Rt.written = !0), bt.dom.parentNode == ht)
            for (; pt && pt != bt.dom;) pt = Kh(pt);
          else ht.insertBefore(bt.dom, pt);
          Lt = bt.dom
        }
        for (pt = Lt ? Lt.nextSibling : ht.firstChild, Rt && pt && (Rt.written = !0); pt;) pt = Kh(pt);
        this.length = At
      }
    }

    function Kh(tt) {
      let pt = tt.nextSibling;
      return tt.parentNode.removeChild(tt), pt
    }
    class ih extends fh {
      constructor(tt, pt) {
        super(pt), this.view = tt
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
          let pt = rh.get(tt);
          if (pt && this.owns(pt)) return pt;
          tt = tt.parentNode
        }
      }
      blockTiles(tt) {
        for (let pt = [], ht = this, Lt = 0, Rt = 0;;)
          if (Lt == ht.children.length) {
            if (!pt.length) return;
            ht = ht.parent, ht.breakAfter && Rt++, Lt = pt.pop()
          } else {
            let At = ht.children[Lt++];
            if (At instanceof qh) pt.push(Lt), ht = At, Lt = 0;
            else {
              let pt = Rt + At.length,
                ht = tt(At, Rt);
              if (void 0 !== ht) return ht;
              Rt = pt + At.breakAfter
            }
          }
      }
      resolveBlock(tt, pt) {
        let ht, Lt, Rt = -1,
          At = -1;
        if (this.blockTiles(((bt, Ut) => {
            let Gt = Ut + bt.length;
            if (tt >= Ut && tt <= Gt) {
              if (bt.isWidget() && pt >= -1 && pt <= 1) {
                if (32 & bt.flags) return !0;
                16 & bt.flags && (ht = void 0)
              }(Ut < tt || tt == Gt && (pt < -1 ? bt.length : bt.covers(1))) && (!ht || !bt.isWidget() && ht.isWidget()) && (ht = bt, Rt = tt - Ut), (Gt > tt || tt == Ut && (pt > 1 ? bt.length : bt.covers(-1))) && (!Lt || !bt.isWidget() && Lt.isWidget()) && (Lt = bt, At = tt - Ut)
            }
          })), !ht && !Lt) throw new Error("No tile at position " + tt);
        return ht && pt < 0 || !Lt ? {
          tile: ht,
          offset: Rt
        } : {
          tile: Lt,
          offset: At
        }
      }
    }
    class qh extends fh {
      constructor(tt, pt) {
        super(tt), this.wrapper = pt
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
      static of (tt, pt) {
        let ht = new qh(pt || document.createElement(tt.tagName), tt);
        return pt || (ht.flags |= 4), ht
      }
    }
    class oh extends fh {
      constructor(tt, pt) {
        super(tt), this.attrs = pt
      }
      isLine() {
        return !0
      }
      static start(tt, pt, ht) {
        let Lt = new oh(pt || document.createElement("div"), tt);
        return pt && ht || (Lt.flags |= 4), Lt
      }
      get domAttrs() {
        return this.attrs
      }
      resolveInline(tt, pt, ht) {
        let Lt = null,
          Rt = -1,
          At = null,
          bt = -1;
        ! function tt(Ut, Gt) {
          for (let et = 0, kt = 0; et < Ut.children.length && kt <= Gt; et++) {
            let mt = Ut.children[et],
              Tt = kt + mt.length;
            Tt >= Gt && (mt.isComposite() ? tt(mt, Gt - kt) : (!At || At.isHidden && (pt > 0 || ht && Ih(At, mt))) && (Tt > Gt || 32 & mt.flags) ? (At = mt, bt = Gt - kt) : (kt < Gt || 16 & mt.flags && !mt.isHidden) && (Lt = mt, Rt = Gt - kt)), kt = Tt
          }
        }(this, tt);
        let Ut = (pt < 0 ? Lt : At) || Lt || At;
        return Ut ? {
          tile: Ut,
          offset: Ut == Lt ? Rt : bt
        } : null
      }
      coordsIn(tt, pt) {
        let ht = this.resolveInline(tt, pt, !0);
        return ht ? ht.tile.coordsIn(Math.max(0, ht.offset), pt) : function(tt) {
          let pt = tt.dom.lastChild;
          if (!pt) return tt.dom.getBoundingClientRect();
          let ht = Nt(pt);
          return ht[ht.length - 1] || null
        }(this)
      }
      domIn(tt, pt) {
        let ht = this.resolveInline(tt, pt);
        if (ht) {
          let {
            tile: tt,
            offset: Lt
          } = ht;
          if (this.dom.contains(tt.dom)) return tt.isText() ? new ep(tt.dom, Math.min(tt.dom.nodeValue.length, Lt)) : tt.domPosFor(Lt, 16 & tt.flags ? 1 : 32 & tt.flags ? -1 : pt);
          let Rt = ht.tile.parent,
            At = !1;
          for (let pt of Rt.children) {
            if (At) return new ep(pt.dom, 0);
            pt == ht.tile && (At = !0)
          }
        }
        return new ep(this.dom, 0)
      }
    }

    function Ih(tt, pt) {
      let ht = tt.coordsIn(0, 1),
        Lt = pt.coordsIn(0, 1);
      return ht && Lt && Lt.top < ht.bottom
    }
    class Qh extends fh {
      constructor(tt, pt) {
        super(tt), this.mark = pt
      }
      get domAttrs() {
        return this.mark.attrs
      }
      static of (tt, pt) {
        let ht = new Qh(pt || document.createElement(tt.tagName), tt);
        return pt || (ht.flags |= 4), ht
      }
    }
    class Yh extends rh {
      constructor(tt, pt) {
        super(tt, pt.length), this.text = pt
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
      coordsIn(tt, pt) {
        let ht = this.dom.nodeValue.length;
        tt > ht && (tt = ht);
        let Lt = tt,
          Rt = tt,
          At = 0;
        0 == tt && pt < 0 || tt == ht && pt >= 0 ? Bt.chrome || Bt.gecko || (tt ? (Lt--, At = 1) : Rt < ht && (Rt++, At = -1)) : pt < 0 ? Lt-- : Rt < ht && Rt++;
        let bt = Rp(this.dom, Lt, Rt).getClientRects();
        if (!bt.length) return null;
        let Ut = bt[(At ? At < 0 : pt >= 0) ? 0 : bt.length - 1];
        return Bt.safari && !At && 0 == Ut.width && (Ut = Array.prototype.find.call(bt, (tt => tt.width)) || Ut), At ? zt(Ut, At < 0) : Ut || null
      }
      static of (tt, pt) {
        let ht = new Yh(pt || document.createTextNode(tt), tt);
        return pt || (ht.flags |= 2), ht
      }
    }
    class Bh extends rh {
      constructor(tt, pt, ht, Lt) {
        super(tt, pt, Lt), this.widget = ht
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
      coordsIn(tt, pt) {
        return this.coordsInWidget(tt, pt, !1)
      }
      coordsInWidget(tt, pt, ht) {
        let Lt = this.widget.coordsAt(this.dom, tt, pt);
        if (Lt) return Lt;
        if (ht) return zt(this.dom.getBoundingClientRect(), this.length ? 0 == tt : pt <= 0);
        {
          let pt = this.dom.getClientRects(),
            ht = null;
          if (!pt.length) return null;
          let Lt = !!(16 & this.flags) || !(32 & this.flags) && tt > 0;
          for (let Rt = Lt ? pt.length - 1 : 0; ht = pt[Rt], !(tt > 0 ? 0 == Rt : Rt == pt.length - 1 || ht.top < ht.bottom); Rt += Lt ? -1 : 1);
          return zt(ht, !Lt)
        }
      }
      get overrideDOMText() {
        if (!this.length) return Lt.O.empty;
        let {
          root: tt
        } = this;
        if (!tt) return Lt.O.empty;
        let pt = this.posAtStart;
        return tt.view.state.doc.slice(pt, pt + this.length)
      }
      destroy() {
        super.destroy(), this.widget.destroy(this.dom)
      }
      static of (tt, pt, ht, Lt, Rt) {
        return Rt || (Rt = tt.toDOM(pt), tt.editable || (Rt.contentEditable = "false")), new Bh(Rt, ht, tt, Lt)
      }
    }
    class Dh extends rh {
      constructor(tt) {
        let pt = document.createElement("img");
        pt.className = "cm-widgetBuffer", pt.setAttribute("aria-hidden", "true"), super(pt, 0, tt)
      }
      get isHidden() {
        return !0
      }
      get overrideDOMText() {
        return Lt.O.empty
      }
      coordsIn(tt) {
        return this.dom.getBoundingClientRect()
      }
    }
    class Mh {
      constructor(tt) {
        this.index = 0, this.beforeBreak = !1, this.parents = [], this.tile = tt
      }
      advance(tt, pt, ht) {
        let {
          tile: Lt,
          index: Rt,
          beforeBreak: At,
          parents: bt
        } = this;
        for (; tt || pt > 0;)
          if (Lt.isComposite())
            if (At) {
              if (!tt) break;
              ht && ht.break(), tt--, At = !1
            } else if (Rt == Lt.children.length) {
          if (!tt && !bt.length) break;
          ht && ht.leave(Lt), At = !!Lt.breakAfter, ({
            tile: Lt,
            index: Rt
          } = bt.pop()), Rt++
        } else {
          let Ut = Lt.children[Rt],
            Gt = Ut.breakAfter;
          !(pt > 0 ? Ut.length <= tt : Ut.length < tt) || ht && !1 === ht.skip(Ut, 0, Ut.length) && Ut.isComposite ? (bt.push({
            tile: Lt,
            index: Rt
          }), Lt = Ut, Rt = 0, ht && Ut.isComposite() && ht.enter(Ut)) : (At = !!Gt, Rt++, tt -= Ut.length)
        } else if (Rt == Lt.length) At = !!Lt.breakAfter, ({
          tile: Lt,
          index: Rt
        } = bt.pop()), Rt++;
        else {
          if (!tt) break;
          {
            let pt = Math.min(tt, Lt.length - Rt);
            ht && ht.skip(Lt, Rt, Rt + pt), tt -= pt, Rt += pt
          }
        }
        return this.tile = Lt, this.index = Rt, this.beforeBreak = At, this
      }
      get root() {
        return this.parents.length ? this.parents[0].tile : this.tile
      }
    }
    class Ch {
      constructor(tt, pt, ht, Lt) {
        this.from = tt, this.to = pt, this.wrapper = ht, this.rank = Lt
      }
    }
    class jh {
      constructor(tt, pt, ht) {
        this.cache = tt, this.root = pt, this.blockWrappers = ht, this.curLine = null, this.lastBlock = null, this.afterWidget = null, this.pos = 0, this.wrappers = [], this.wrapperPos = 0
      }
      addText(tt, pt, ht, Lt) {
        var Rt;
        this.flushBuffer();
        let At = this.ensureMarks(pt, ht),
          bt = At.lastChild;
        if (bt && bt.isText() && !(8 & bt.flags) && bt.length + tt.length < 512) {
          this.cache.reused.set(bt, 2), (At.children[At.children.length - 1] = new Yh(bt.dom, bt.text + tt)).parent = At
        } else At.append(Lt || Yh.of(tt, null === (Rt = this.cache.find(Yh)) || void 0 === Rt ? void 0 : Rt.dom));
        this.pos += tt.length, this.afterWidget = null
      }
      addComposition(tt, pt) {
        let ht = this.curLine;
        ht.dom != pt.line.dom && (ht.setDOM(this.cache.reused.has(pt.line) ? Ph(pt.line.dom) : pt.line.dom), this.cache.reused.set(pt.line, 2));
        let Lt = ht;
        for (let bt = pt.marks.length - 1; bt >= 0; bt--) {
          let tt = pt.marks[bt],
            ht = Lt.lastChild;
          if (ht instanceof Qh && ht.mark.eq(tt.mark)) ht.dom != tt.dom && ht.setDOM(Ph(tt.dom)), Lt = ht;
          else {
            if (this.cache.reused.get(tt)) {
              let pt = rh.get(tt.dom);
              pt && pt.setDOM(Ph(tt.dom))
            }
            let pt = Qh.of(tt.mark, tt.dom);
            Lt.append(pt), Lt = pt
          }
          this.cache.reused.set(tt, 2)
        }
        let Rt = rh.get(tt.text);
        Rt && this.cache.reused.set(Rt, 2);
        let At = new Yh(tt.text, tt.text.nodeValue);
        At.flags |= 8, Lt.append(At)
      }
      addInlineWidget(tt, pt, ht) {
        let Lt = this.afterWidget && 48 & tt.flags && (48 & this.afterWidget.flags) == (48 & tt.flags);
        Lt || this.flushBuffer();
        let Rt = this.ensureMarks(pt, ht);
        Lt || 16 & tt.flags || Rt.append(this.getBuffer(1)), Rt.append(tt), this.pos += tt.length, this.afterWidget = tt
      }
      addMark(tt, pt, ht) {
        this.flushBuffer(), this.ensureMarks(pt, ht).append(tt), this.pos += tt.length, this.afterWidget = null
      }
      addBlockWidget(tt) {
        this.getBlockPos().append(tt), this.pos += tt.length, this.lastBlock = tt, this.endLine()
      }
      continueWidget(tt) {
        (this.afterWidget || this.lastBlock).length += tt, this.pos += tt
      }
      addLineStart(tt, pt) {
        var ht;
        tt || (tt = uh);
        let Lt = oh.start(tt, pt || (null === (ht = this.cache.find(oh)) || void 0 === ht ? void 0 : ht.dom), !!pt);
        this.getBlockPos().append(this.lastBlock = this.curLine = Lt)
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
      ensureMarks(tt, pt) {
        var ht;
        let Lt = this.curLine;
        for (let Rt = tt.length - 1; Rt >= 0; Rt--) {
          let At, bt = tt[Rt];
          if (pt > 0 && (At = Lt.lastChild) && At instanceof Qh && At.mark.eq(bt)) Lt = At, pt--;
          else {
            let tt = Qh.of(bt, null === (ht = this.cache.find(Qh, (tt => tt.mark.eq(bt)))) || void 0 === ht ? void 0 : ht.dom);
            Lt.append(tt), Lt = tt, pt = 0
          }
        }
        return Lt
      }
      endLine() {
        if (this.curLine) {
          this.flushBuffer();
          let tt = this.curLine.lastChild;
          tt && Wh(this.curLine, !1) && ("BR" == tt.dom.nodeName || !tt.isWidget() || Bt.ios && Wh(this.curLine, !0)) || this.curLine.append(this.cache.findWidget(Fh, 0, 32) || new Bh(Fh.toDOM(), 0, Fh, 32)), this.curLine = this.afterWidget = null
        }
      }
      updateBlockWrappers() {
        this.wrapperPos > this.pos + 1e4 && (this.blockWrappers.goto(this.pos), this.wrappers.length = 0);
        for (let tt = this.wrappers.length - 1; tt >= 0; tt--) this.wrappers[tt].to < this.pos && this.wrappers.splice(tt, 1);
        for (let tt = this.blockWrappers; tt.value && tt.from <= this.pos; tt.next())
          if (tt.to >= this.pos) {
            let pt = new Ch(tt.from, tt.to, tt.value, tt.rank),
              ht = this.wrappers.length;
            for (; ht > 0 && (this.wrappers[ht - 1].rank - pt.rank || this.wrappers[ht - 1].to - pt.to) < 0;) ht--;
            this.wrappers.splice(ht, 0, pt)
          } this.wrapperPos = this.pos
      }
      getBlockPos() {
        var tt;
        this.updateBlockWrappers();
        let pt = this.root;
        for (let ht of this.wrappers) {
          let Lt = pt.lastChild;
          if (ht.from < this.pos && Lt instanceof qh && Lt.wrapper.eq(ht.wrapper)) pt = Lt;
          else {
            let Lt = qh.of(ht.wrapper, null === (tt = this.cache.find(qh, (tt => tt.wrapper.eq(ht.wrapper)))) || void 0 === tt ? void 0 : tt.dom);
            pt.append(Lt), pt = Lt
          }
        }
        return pt
      }
      blockPosCovered() {
        let tt = this.lastBlock;
        return null != tt && !tt.breakAfter && (!tt.isWidget() || (160 & tt.flags) > 0)
      }
      getBuffer(tt) {
        let pt = 2 | (tt < 0 ? 16 : 32),
          ht = this.cache.find(Dh, void 0, 1);
        return ht && (ht.flags = pt), ht || new Dh(pt)
      }
      flushBuffer() {
        !this.afterWidget || 32 & this.afterWidget.flags || (this.afterWidget.parent.append(this.getBuffer(-1)), this.afterWidget = null)
      }
    }
    class lh {
      constructor(tt) {
        this.skipCount = 0, this.text = "", this.textOff = 0, this.cursor = tt.iter()
      }
      skip(tt) {
        this.textOff + tt <= this.text.length ? this.textOff += tt : (this.skipCount += tt - (this.text.length - this.textOff), this.text = "", this.textOff = 0)
      }
      next(tt) {
        if (this.textOff == this.text.length) {
          let {
            value: pt,
            lineBreak: ht,
            done: Lt
          } = this.cursor.next(this.skipCount);
          if (this.skipCount = 0, Lt) throw new Error("Ran out of text content when drawing inline views");
          this.text = pt;
          let Rt = this.textOff = Math.min(tt, pt.length);
          return ht ? null : pt.slice(0, Rt)
        }
        let pt = Math.min(this.text.length, this.textOff + tt),
          ht = this.text.slice(this.textOff, pt);
        return this.textOff = pt, ht
      }
    }
    const Xh = [Bh, oh, Yh, Qh, Dh, qh, ih];
    for (let Wb = 0; Wb < Xh.length; Wb++) Xh[Wb].bucket = Wb;
    class sh {
      constructor(tt) {
        this.view = tt, this.buckets = Xh.map((() => [])), this.index = Xh.map((() => 0)), this.reused = new Map
      }
      add(tt) {
        let pt = tt.constructor.bucket,
          ht = this.buckets[pt];
        ht.length < 6 ? ht.push(tt) : ht[this.index[pt] = (this.index[pt] + 1) % 6] = tt
      }
      find(tt, pt) {
        let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2,
          Lt = tt.bucket,
          Rt = this.buckets[Lt],
          At = this.index[Lt];
        for (let bt = Rt.length - 1; bt >= 0; bt--) {
          let tt = (bt + At) % Rt.length,
            Ut = Rt[tt];
          if ((!pt || pt(Ut)) && !this.reused.has(Ut)) return Rt.splice(tt, 1), tt < At && this.index[Lt]--, this.reused.set(Ut, ht), Ut
        }
        return null
      }
      findWidget(tt, pt, ht) {
        let Lt = this.buckets[0];
        if (Lt.length)
          for (let Rt = 0, At = 0;; Rt++) {
            if (Rt == Lt.length) {
              if (At) return null;
              At = 1, Rt = 0
            }
            let bt = Lt[Rt];
            if (!this.reused.has(bt) && (0 == At ? bt.widget.compare(tt) : bt.widget.constructor == tt.constructor && tt.updateDOM(bt.dom, this.view, bt.widget))) return Lt.splice(Rt, 1), Rt < this.index[0] && this.index[0]--, bt.widget == tt && bt.length == pt && (497 & bt.flags) == ht ? (this.reused.set(bt, 1), bt) : (this.reused.set(bt, 2), new Bh(bt.dom, pt, tt, -498 & bt.flags | ht))
          }
      }
      reuse(tt) {
        return this.reused.set(tt, 1), tt
      }
      maybeReuse(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
        if (!this.reused.has(tt)) return this.reused.set(tt, pt), tt.dom
      }
      clear() {
        for (let tt = 0; tt < this.buckets.length; tt++) this.buckets[tt].length = this.index[tt] = 0
      }
    }
    class dh {
      constructor(tt, pt, ht, Rt, At) {
        this.view = tt, this.Mp = Rt, this.disallowBlockEffectsFor = At, this.openWidget = !1, this.openMarks = 0, this.cache = new sh(tt), this.text = new lh(tt.state.doc), this.builder = new jh(this.cache, new ih(tt, tt.contentDOM), Lt.B.iter(ht)), this.cache.reused.set(pt, 2), this.old = new Mh(pt), this.reuseWalker = {
          skip: (tt, pt, ht) => {
            if (this.cache.add(tt), tt.isComposite()) return !1
          },
          enter: tt => this.cache.add(tt),
          leave: () => {},
          break: () => {}
        }
      }
      run(tt, pt) {
        let ht = pt && this.getCompositionContext(pt.text);
        for (let Lt = 0, Rt = 0, At = 0;;) {
          let bt = At < tt.length ? tt[At++] : null,
            Ut = bt ? bt.fromA : this.old.root.length;
          if (Ut > Lt) {
            let tt = Ut - Lt;
            this.preserve(tt, !At, !bt), Lt = Ut, Rt += tt
          }
          if (!bt) break;
          pt && bt.fromA <= pt.range.fromA && bt.toA >= pt.range.toA ? (this.forward(bt.fromA, pt.range.fromA, pt.range.fromA < pt.range.toA ? 1 : -1), this.emit(Rt, pt.range.fromB), this.cache.clear(), this.builder.addComposition(pt, ht), this.text.skip(pt.range.toB - pt.range.fromB), this.forward(pt.range.fromA, bt.toA), this.emit(pt.range.toB, bt.toB)) : (this.forward(bt.fromA, bt.toA), this.emit(Rt, bt.toB)), Rt = bt.toB, Lt = bt.toA
        }
        return this.builder.curLine && this.builder.endLine(), this.builder.root
      }
      preserve(tt, pt, ht) {
        let Lt = function(tt) {
            let pt = [];
            for (let ht = tt.parents.length; ht > 1; ht--) {
              let Lt = ht == tt.parents.length ? tt.tile : tt.parents[ht].tile;
              Lt instanceof Qh && pt.push(Lt.mark)
            }
            return pt
          }(this.old),
          Rt = this.openMarks;
        this.old.advance(tt, ht ? 1 : -1, {
          skip: (tt, pt, ht) => {
            if (tt.isWidget())
              if (this.openWidget) this.builder.continueWidget(ht - pt);
              else {
                let At = ht > 0 || pt < tt.length ? Bh.of(tt.widget, this.view, ht - pt, 496 & tt.flags, this.cache.maybeReuse(tt)) : this.cache.reuse(tt);
                256 & At.flags ? (At.flags &= -2, this.builder.addBlockWidget(At)) : (this.builder.ensureLine(null), this.builder.addInlineWidget(At, Lt, Rt), Rt = Lt.length)
              }
            else if (tt.isText()) this.builder.ensureLine(null), pt || ht != tt.length || this.cache.reused.has(tt) ? (this.cache.add(tt), this.builder.addText(tt.text.slice(pt, ht), Lt, Rt)) : this.builder.addText(tt.text, Lt, Rt, this.cache.reuse(tt)), Rt = Lt.length;
            else if (tt.isLine()) tt.flags &= -2, this.cache.reused.set(tt, 1), this.builder.addLine(tt);
            else if (tt instanceof Dh) this.cache.add(tt);
            else {
              if (!(tt instanceof Qh)) return !1;
              this.builder.ensureLine(null), this.builder.addMark(tt, Lt, Rt), this.cache.reused.set(tt, 1), Rt = Lt.length
            }
            this.openWidget = !1
          },
          enter: tt => {
            tt.isLine() ? this.builder.addLineStart(tt.attrs, this.cache.maybeReuse(tt)) : (this.cache.add(tt), tt instanceof Qh && Lt.unshift(tt.mark)), this.openWidget = !1
          },
          leave: tt => {
            tt.isLine() ? Lt.length && (Lt.length = Rt = 0) : tt instanceof Qh && (Lt.shift(), Rt = Math.min(Rt, Lt.length))
          },
          break: () => {
            this.builder.addBreak(), this.openWidget = !1
          }
        }), this.text.skip(tt)
      }
      emit(tt, pt) {
        let ht = null,
          Rt = this.builder,
          At = 0,
          bt = Lt.B.spans(this.Mp, tt, pt, {
            point: (tt, pt, Lt, bt, Ut, Gt) => {
              if (Lt instanceof Pt) {
                if (this.disallowBlockEffectsFor[Gt]) {
                  if (Lt.block) throw new RangeError("Block decorations may not be specified via plugins");
                  if (pt > this.view.state.doc.lineAt(tt).to) throw new RangeError("Decorations that replace line breaks may not be specified via plugins")
                }
                if (At = bt.length, Ut > bt.length) Rt.continueWidget(pt - tt);
                else {
                  let At = Lt.widget || (Lt.block ? gh.block : gh.inline),
                    Gt = function(tt) {
                      let pt = tt.isReplace ? (tt.startSide < 0 ? 64 : 0) | (tt.endSide > 0 ? 128 : 0) : tt.startSide > 0 ? 32 : 16;
                      tt.block && (pt |= 256);
                      return pt
                    }(Lt),
                    et = this.cache.findWidget(At, pt - tt, Gt) || Bh.of(At, this.view, pt - tt, Gt);
                  Lt.block ? (Lt.startSide > 0 && Rt.addLineStartIfNotCovered(ht), Rt.addBlockWidget(et)) : (Rt.ensureLine(ht), Rt.addInlineWidget(et, bt, Ut))
                }
                ht = null
              } else ht = function(tt, pt) {
                let ht = pt.spec.attributes,
                  Lt = pt.spec.class;
                if (!ht && !Lt) return tt;
                tt || (tt = {
                  class: "cm-line"
                });
                ht && Dt(ht, tt);
                Lt && (tt.class += " " + Lt);
                return tt
              }(ht, Lt);
              pt > tt && this.text.skip(pt - tt)
            },
            span: (tt, pt, Lt, At) => {
              for (let bt = tt; bt < pt;) {
                let Ut = this.text.next(Math.min(512, pt - bt));
                null == Ut ? (Rt.addLineStartIfNotCovered(ht), Rt.addBreak(), bt++) : (Rt.ensureLine(ht), Rt.addText(Ut, Lt, bt == tt ? At : Lt.length), bt += Ut.length), ht = null
              }
            }
          });
        Rt.addLineStartIfNotCovered(ht), this.openWidget = bt > At, this.openMarks = bt
      }
      forward(tt, pt) {
        let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
        pt - tt <= 10 ? this.old.advance(pt - tt, ht, this.reuseWalker) : (this.old.advance(5, -1, this.reuseWalker), this.old.advance(pt - tt - 10, -1), this.old.advance(5, ht, this.reuseWalker))
      }
      getCompositionContext(tt) {
        let pt = [],
          ht = null;
        for (let Lt = tt.parentNode;; Lt = Lt.parentNode) {
          let tt = rh.get(Lt);
          if (Lt == this.view.contentDOM) break;
          tt instanceof Qh ? pt.push(tt) : (null === tt || void 0 === tt ? void 0 : tt.isLine()) ? ht = tt : tt instanceof qh || ("DIV" != Lt.nodeName || ht || Lt == this.view.contentDOM ? ht || pt.push(Qh.of(new Wt({
            tagName: Lt.nodeName.toLowerCase(),
            attributes: lt(Lt)
          }), Lt)) : ht = new oh(Lt, uh))
        }
        return {
          line: ht,
          marks: pt
        }
      }
    }

    function Wh(tt, pt) {
      let ht = tt => {
        for (let Lt of tt.children)
          if ((pt ? Lt.isText() : Lt.length) || ht(Lt)) return !0;
        return !1
      };
      return ht(tt)
    }
    const uh = {
      class: "cm-line"
    };

    function Ph(tt) {
      let pt = rh.get(tt);
      return pt && pt.setDOM(tt.cloneNode()), tt
    }
    class gh extends Xt {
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
    gh.inline = new gh("span"), gh.block = new gh("div");
    const Fh = new class extends Xt {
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
    class nh {
      constructor(tt) {
        this.view = tt, this.Mp = [], this.blockWrappers = [], this.dynamicDecorationMap = [!1], this.domChanged = null, this.hasComposition = null, this.editContextFormatting = dt.none, this.lastCompositionAfterCursor = !1, this.minWidth = 0, this.minWidthFrom = 0, this.minWidthTo = 0, this.impreciseAnchor = null, this.impreciseHead = null, this.forceSelection = !1, this.lastUpdate = Date.now(), this.updateDeco(), this.tile = new ih(tt, tt.contentDOM), this.updateInner([new mh(0, 0, 0, tt.state.doc.length)], null)
      }
      update(tt) {
        var pt;
        let ht = tt.changedRanges;
        this.minWidth > 0 && ht.length && (ht.every((tt => {
          let {
            fromA: pt,
            toA: ht
          } = tt;
          return ht < this.minWidthFrom || pt > this.minWidthTo
        })) ? (this.minWidthFrom = tt.changes.mapPos(this.minWidthFrom, 1), this.minWidthTo = tt.changes.mapPos(this.minWidthTo, 1)) : this.minWidth = this.minWidthFrom = this.minWidthTo = 0), this.updateEditContextFormatting(tt);
        let Rt = -1;
        this.view.inputState.composing >= 0 && !this.view.observer.editContext && ((null === (pt = this.domChanged) || void 0 === pt ? void 0 : pt.newSel) ? Rt = this.domChanged.newSel.head : function(tt, pt) {
          let ht = !1;
          pt && tt.iterChangedRanges(((tt, Lt) => {
            tt < pt.to && Lt > pt.from && (ht = !0)
          }));
          return ht
        }(tt.changes, this.hasComposition) || tt.selectionSet || (Rt = tt.state.selection.main.head));
        let At = Rt > -1 ? function(tt, pt, ht) {
          let Lt = Zh(tt, ht);
          if (!Lt) return null;
          let {
            node: Rt,
            from: At,
            to: bt
          } = Lt, Ut = Rt.nodeValue;
          if (/[\n\r]/.test(Ut)) return null;
          if (tt.state.doc.sliceString(Lt.from, Lt.to) != Ut) return null;
          let Gt = pt.invertedDesc;
          return {
            range: new mh(Gt.mapPos(At), Gt.mapPos(bt), At, bt),
            text: Rt
          }
        }(this.view, tt.changes, Rt) : null;
        if (this.domChanged = null, this.hasComposition) {
          let {
            from: pt,
            to: Lt
          } = this.hasComposition;
          ht = new mh(pt, Lt, tt.changes.mapPos(pt, -1), tt.changes.mapPos(Lt, 1)).addToSet(ht.slice())
        }
        this.hasComposition = At ? {
          from: At.range.fromB,
          to: At.range.toB
        } : null, (Bt.ie || Bt.chrome) && !At && tt && tt.state.doc.lines != tt.startState.doc.lines && (this.forceSelection = !0);
        let bt = this.Mp,
          Ut = this.blockWrappers;
        this.updateDeco();
        let Gt = function(tt, pt, ht) {
          let Rt = new yh;
          return Lt.B.compare(tt, pt, ht, Rt), Rt.changes
        }(bt, this.Mp, tt.changes);
        Gt.length && (ht = mh.extendWithRanges(ht, Gt));
        let et = function(tt, pt, ht) {
          let Rt = new Nh;
          return Lt.B.compare(tt, pt, ht, Rt), Rt.changes
        }(Ut, this.blockWrappers, tt.changes);
        return et.length && (ht = mh.extendWithRanges(ht, et)), At && !ht.some((tt => tt.fromA <= At.range.fromA && tt.toA >= At.range.toA)) && (ht = At.range.addToSet(ht.slice())), !(2 & this.tile.flags && 0 == ht.length) && (this.updateInner(ht, At), tt.transactions.length && (this.lastUpdate = Date.now()), !0)
      }
      updateInner(tt, pt) {
        this.view.viewState.mustMeasureContent = !0;
        let {
          observer: ht
        } = this.view;
        ht.ignore((() => {
          if (pt || tt.length) {
            let ht = this.tile,
              Lt = new dh(this.view, ht, this.blockWrappers, this.Mp, this.dynamicDecorationMap);
            pt && rh.get(pt.text) && Lt.cache.reused.set(rh.get(pt.text), 2), this.tile = Lt.run(tt, pt), vh(ht, Lt.cache.reused)
          }
          this.tile.dom.style.height = this.view.viewState.contentHeight / this.view.scaleY + "px", this.tile.dom.style.flexBasis = this.minWidth ? this.minWidth + "px" : "";
          let Lt = Bt.chrome || Bt.ios ? {
            node: ht.selectionRange.focusNode,
            written: !1
          } : void 0;
          this.tile.sync(Lt), !Lt || !Lt.written && ht.selectionRange.focusNode == Lt.node && this.tile.dom.contains(Lt.node) || (this.forceSelection = !0), this.tile.dom.style.height = ""
        }));
        let Lt = [];
        if (this.view.viewport.from || this.view.viewport.to < this.view.state.doc.length)
          for (let Rt of this.tile.children) Rt.isWidget() && Rt.widget instanceof wh && Lt.push(Rt.dom);
        ht.updateGaps(Lt)
      }
      updateEditContextFormatting(tt) {
        this.editContextFormatting = this.editContextFormatting.map(tt.changes);
        for (let pt of tt.transactions)
          for (let tt of pt.effects) tt.is(Vp) && (this.editContextFormatting = tt.value)
      }
      updateSelection() {
        let tt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        !(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && this.view.observer.selectionRange.focusNode || this.view.observer.readSelectionRange();
        let {
          dom: pt
        } = this.tile, ht = this.view.root.activeElement, Lt = ht == pt, Rt = !Lt && !(this.view.state.facet(zp) || pt.tabIndex > -1) && yt(pt, this.view.observer.selectionRange) && !(ht && pt.contains(ht));
        if (!(Lt || tt || Rt)) return;
        let At = this.forceSelection;
        this.forceSelection = !1;
        let bt, Ut, Gt = this.view.state.selection.main;
        if (Gt.empty ? Ut = bt = this.inlineDOMNearPos(Gt.anchor, Gt.assoc || 1) : (Ut = this.inlineDOMNearPos(Gt.head, Gt.head == Gt.from ? 1 : -1), bt = this.inlineDOMNearPos(Gt.anchor, Gt.anchor == Gt.from ? 1 : -1)), Bt.gecko && Gt.empty && !this.hasComposition && (1 == (et = bt).node.nodeType && et.node.firstChild && (0 == et.offset || "false" == et.node.childNodes[et.offset - 1].contentEditable) && (et.offset == et.node.childNodes.length || "false" == et.node.childNodes[et.offset].contentEditable))) {
          let tt = document.createTextNode("");
          this.view.observer.ignore((() => bt.node.insertBefore(tt, bt.node.childNodes[bt.offset] || null))), bt = Ut = new ep(tt, 0), At = !0
        }
        var et;
        let kt = this.view.observer.selectionRange;
        !At && kt.focusNode && (wt(bt.node, bt.offset, kt.anchorNode, kt.anchorOffset) && wt(Ut.node, Ut.offset, kt.focusNode, kt.focusOffset) || this.suppressWidgetCursorChange(kt, Gt)) || (this.view.observer.ignore((() => {
          Bt.android && Bt.chrome && pt.contains(kt.focusNode) && function(tt, pt) {
            for (let ht = tt; ht && ht != pt; ht = ht.assignedSlot || ht.parentNode)
              if (1 == ht.nodeType && "false" == ht.contentEditable) return !0;
            return !1
          }(kt.focusNode, pt) && (pt.blur(), pt.focus({
            preventScroll: !0
          }));
          let tt = vt(this.view.root);
          if (tt)
            if (Gt.empty) {
              if (Bt.gecko) {
                let tt = (Lt = bt.node, At = bt.offset, 1 != Lt.nodeType ? 0 : (At && "false" == Lt.childNodes[At - 1].contentEditable ? 1 : 0) | (At < Lt.childNodes.length && "false" == Lt.childNodes[At].contentEditable ? 2 : 0));
                if (tt && 3 != tt) {
                  let pt = (1 == tt ? Up : Gp)(bt.node, bt.offset);
                  pt && (bt = new ep(pt.node, pt.offset))
                }
              }
              tt.collapse(bt.node, bt.offset), null != Gt.bidiLevel && void 0 !== tt.caretBidiLevel && (tt.caretBidiLevel = Gt.bidiLevel)
            } else if (tt.extend) {
            tt.collapse(bt.node, bt.offset);
            try {
              tt.extend(Ut.node, Ut.offset)
            } catch (et) {}
          } else {
            let pt = document.createRange();
            Gt.anchor > Gt.head && ([bt, Ut] = [Ut, bt]), pt.setEnd(Ut.node, Ut.offset), pt.setStart(bt.node, bt.offset), tt.removeAllRanges(), tt.addRange(pt)
          } else;
          var Lt, At;
          Rt && this.view.root.activeElement == pt && (pt.blur(), ht && ht.focus())
        })), this.view.observer.setSelectionRange(bt, Ut)), this.impreciseAnchor = bt.precise ? null : new ep(kt.anchorNode, kt.anchorOffset), this.impreciseHead = Ut.precise ? null : new ep(kt.focusNode, kt.focusOffset)
      }
      suppressWidgetCursorChange(tt, pt) {
        return this.hasComposition && pt.empty && wt(tt.focusNode, tt.focusOffset, tt.anchorNode, tt.anchorOffset) && this.posFromDOM(tt.focusNode, tt.focusOffset) == pt.head
      }
      enforceCursorAssoc() {
        if (this.hasComposition) return;
        let {
          view: tt
        } = this, pt = tt.state.selection.main, ht = vt(tt.root), {
          anchorNode: Lt,
          anchorOffset: Rt
        } = tt.observer.selectionRange;
        if (!ht || !pt.empty || !pt.assoc || !ht.modify) return;
        let At = this.lineAt(pt.head, pt.assoc);
        if (!At) return;
        let bt = At.posAtStart;
        if (pt.head == bt || pt.head == bt + At.length) return;
        let Ut = this.coordsAt(pt.head, -1),
          Gt = this.coordsAt(pt.head, 1);
        if (!Ut || !Gt || Ut.bottom > Gt.top) return;
        let et = this.domAtPos(pt.head + pt.assoc, pt.assoc);
        ht.collapse(et.node, et.offset), ht.modify("move", pt.assoc < 0 ? "forward" : "backward", "lineboundary"), tt.observer.readSelectionRange();
        let kt = tt.observer.selectionRange;
        tt.docView.posFromDOM(kt.anchorNode, kt.anchorOffset) != pt.from && ht.collapse(Lt, Rt)
      }
      posFromDOM(tt, pt) {
        let ht = this.tile.nearest(tt);
        if (!ht) return 2 & this.tile.dom.compareDocumentPosition(tt) ? 0 : this.view.state.doc.length;
        let Lt = ht.posAtStart;
        if (!ht.isComposite()) return ht.isText() ? tt == ht.dom ? Lt + pt : Lt + (pt ? ht.length : 0) : Lt;
        {
          let Rt;
          if (tt == ht.dom) Rt = ht.dom.childNodes[pt];
          else {
            let Lt = 0 == ct(tt) ? 0 : 0 == pt ? -1 : 1;
            for (;;) {
              let pt = tt.parentNode;
              if (pt == ht.dom) break;
              0 == Lt && pt.firstChild != pt.lastChild && (Lt = tt == pt.firstChild ? -1 : 1), tt = pt
            }
            Rt = Lt < 0 ? tt : tt.nextSibling
          }
          if (Rt == ht.dom.firstChild) return Lt;
          for (; Rt && !rh.get(Rt);) Rt = Rt.nextSibling;
          if (!Rt) return Lt + ht.length;
          for (let tt = 0, pt = Lt;; tt++) {
            let Lt = ht.children[tt];
            if (Lt.dom == Rt) return pt;
            pt += Lt.length + Lt.breakAfter
          }
        }
      }
      domAtPos(tt, pt) {
        let {
          tile: ht,
          offset: Lt
        } = this.tile.resolveBlock(tt, pt);
        return ht.isWidget() ? ht.domPosFor(tt, pt) : ht.domIn(Lt, pt)
      }
      inlineDOMNearPos(tt, pt) {
        let ht, Lt, Rt = -1,
          At = !1,
          bt = -1,
          Ut = !1;
        return this.tile.blockTiles(((pt, Gt) => {
          if (pt.isWidget()) {
            if (32 & pt.flags && Gt >= tt) return !0;
            16 & pt.flags && (At = !0)
          } else {
            let et = Gt + pt.length;
            if (Gt <= tt && (ht = pt, Rt = tt - Gt, At = et < tt), et >= tt && !Lt && (Lt = pt, bt = tt - Gt, Ut = Gt > tt), Gt > tt && Lt) return !0
          }
        })), ht || Lt ? (At && Lt ? ht = null : Ut && ht && (Lt = null), ht && pt < 0 || !Lt ? ht.domIn(Rt, pt) : Lt.domIn(bt, pt)) : this.domAtPos(tt, pt)
      }
      coordsAt(tt, pt) {
        let {
          tile: ht,
          offset: Lt
        } = this.tile.resolveBlock(tt, pt);
        return ht.isWidget() ? ht.widget instanceof wh ? null : ht.coordsInWidget(Lt, pt, !0) : ht.coordsIn(Lt, pt)
      }
      lineAt(tt, pt) {
        let {
          tile: ht
        } = this.tile.resolveBlock(tt, pt);
        return ht.isLine() ? ht : null
      }
      coordsForChar(tt) {
        let {
          tile: pt,
          offset: ht
        } = this.tile.resolveBlock(tt, 1);
        if (!pt.isLine()) return null;
        return function tt(pt, ht) {
          if (pt.isComposite())
            for (let Lt of pt.children) {
              if (Lt.length >= ht) {
                let pt = tt(Lt, ht);
                if (pt) return pt
              }
              if ((ht -= Lt.length) < 0) break
            } else if (pt.isText() && ht < pt.length) {
              let tt = (0, Lt.$)(pt.text, ht);
              if (tt == ht) return null;
              let Rt = Rp(pt.dom, ht, tt).getClientRects();
              for (let pt = 0; pt < Rt.length; pt++) {
                let tt = Rt[pt];
                if (pt == Rt.length - 1 || tt.top < tt.bottom && tt.left < tt.right) return tt
              }
            } return null
        }(pt, ht)
      }
      measureVisibleLineHeights(tt) {
        let pt = [],
          {
            from: ht,
            to: Lt
          } = tt,
          Rt = this.view.contentDOM.clientWidth,
          At = Rt > Math.max(this.view.scrollDOM.clientWidth, this.minWidth) + 1,
          bt = -1,
          Ut = this.view.textDirection == kp.LTR,
          Gt = 0,
          et = (tt, kt, mt) => {
            for (let Tt = 0; Tt < tt.children.length && !(kt > Lt); Tt++) {
              let Lt = tt.children[Tt],
                Ot = kt + Lt.length,
                rt = Lt.dom.getBoundingClientRect(),
                {
                  height: ft
                } = rt;
              if (mt && !Tt && (Gt += rt.top - mt.top), Lt instanceof qh) Ot > ht && et(Lt, kt, rt);
              else if (kt >= ht && (Gt > 0 && pt.push(-Gt), pt.push(ft + Gt), Gt = 0, At)) {
                let tt = Lt.dom.lastChild,
                  pt = tt ? Nt(tt) : [];
                if (pt.length) {
                  let tt = pt[pt.length - 1],
                    ht = Ut ? tt.right - rt.left : rt.right - tt.left;
                  ht > bt && (bt = ht, this.minWidth = Rt, this.minWidthFrom = kt, this.minWidthTo = Ot)
                }
              }
              mt && Tt == tt.children.length - 1 && (Gt += mt.bottom - rt.bottom), kt = Ot + Lt.breakAfter
            }
          };
        return et(this.tile, 0, null), pt
      }
      textDirectionAt(tt) {
        let {
          tile: pt
        } = this.tile.resolveBlock(tt, 1);
        return "rtl" == getComputedStyle(pt.dom).direction ? kp.RTL : kp.LTR
      }
      measureTextSize() {
        let tt = this.tile.blockTiles((tt => {
          if (tt.isLine() && tt.children.length && tt.length <= 20) {
            let pt, ht = 0;
            for (let Lt of tt.children) {
              if (!Lt.isText() || /[^ -~]/.test(Lt.text)) return;
              let tt = Nt(Lt.dom);
              if (1 != tt.length) return;
              ht += tt[0].width, pt = tt[0].height
            }
            if (ht) return {
              lineHeight: tt.dom.getBoundingClientRect().height,
              charWidth: ht / tt.length,
              textHeight: pt
            }
          }
        }));
        if (tt) return tt;
        let pt, ht, Lt, Rt = document.createElement("div");
        return Rt.className = "cm-line", Rt.style.width = "99999px", Rt.style.position = "absolute", Rt.textContent = "abc def ghi jkl mno pqr stu", this.view.observer.ignore((() => {
          this.tile.dom.appendChild(Rt);
          let tt = Nt(Rt.firstChild)[0];
          pt = Rt.getBoundingClientRect().height, ht = tt && tt.width ? tt.width / 27 : 7, Lt = tt && tt.height ? tt.height : pt, Rt.remove()
        })), {
          lineHeight: pt,
          charWidth: ht,
          textHeight: Lt
        }
      }
      computeBlockGapDeco() {
        let tt = [],
          pt = this.view.viewState;
        for (let ht = 0, Lt = 0;; Lt++) {
          let Rt = Lt == pt.viewports.length ? null : pt.viewports[Lt],
            At = Rt ? Rt.from - 1 : this.view.state.doc.length;
          if (At > ht) {
            let Lt = (pt.lineBlockAt(At).bottom - pt.lineBlockAt(ht).top) / this.view.scaleY;
            tt.push(dt.replace({
              widget: new wh(Lt),
              block: !0,
              inclusive: !0,
              isBlockGap: !0
            }).range(ht, At))
          }
          if (!Rt) break;
          ht = Rt.to + 1
        }
        return dt.set(tt)
      }
      updateDeco() {
        let tt = 1,
          pt = this.view.state.facet(hh).map((pt => (this.dynamicDecorationMap[tt++] = "function" == typeof pt) ? pt(this.view) : pt)),
          ht = !1,
          Rt = this.view.state.facet(Rh).map(((tt, pt) => {
            let Lt = "function" == typeof tt;
            return Lt && (ht = !0), Lt ? tt(this.view) : tt
          }));
        for (Rt.length && (this.dynamicDecorationMap[tt++] = ht, pt.push(Lt.B.join(Rt))), this.Mp = [this.editContextFormatting, ...pt, this.computeBlockGapDeco(), this.view.viewState.lineGapDeco]; tt < this.Mp.length;) this.dynamicDecorationMap[tt++] = !1;
        this.blockWrappers = this.view.state.facet(Lh).map((tt => "function" == typeof tt ? tt(this.view) : tt))
      }
      scrollIntoView(tt) {
        var pt;
        if (tt.isSnapshot) {
          let pt = this.view.viewState.lineBlockAt(tt.range.head);
          return this.view.scrollDOM.scrollTop = pt.top - tt.yMargin, void(this.view.scrollDOM.scrollLeft = tt.xMargin)
        }
        for (let kt of this.view.state.facet(wp)) try {
          if (kt(this.view, tt.range, tt)) return !0
        } catch (et) {
          cp(this.view.state, et, "scroll handler")
        }
        let ht, {
            range: Lt
          } = tt,
          Rt = this.coordsAt(Lt.head, null !== (pt = Lt.assoc) && void 0 !== pt ? pt : Lt.empty ? 0 : Lt.head > Lt.anchor ? -1 : 1);
        if (!Rt) return;
        !Lt.empty && (ht = this.coordsAt(Lt.anchor, Lt.anchor > Lt.head ? -1 : 1)) && (Rt = {
          left: Math.min(Rt.left, ht.left),
          top: Math.min(Rt.top, ht.top),
          right: Math.max(Rt.right, ht.right),
          bottom: Math.max(Rt.bottom, ht.bottom)
        });
        let At = eh(this.view),
          bt = {
            left: Rt.left - At.left,
            top: Rt.top - At.top,
            right: Rt.right + At.right,
            bottom: Rt.bottom + At.bottom
          },
          {
            offsetWidth: Ut,
            offsetHeight: Gt
          } = this.view.scrollDOM;
        if (function(tt, pt, ht, Lt, Rt, At, bt, Ut) {
            let Gt = tt.ownerDocument,
              et = Gt.defaultView || window;
            for (let kt = tt, mt = !1; kt && !mt;)
              if (1 == kt.nodeType) {
                let tt, Tt = kt == Gt.body,
                  Ot = 1,
                  rt = 1;
                if (Tt) tt = Et(et);
                else {
                  if (/^(fixed|sticky)$/.test(getComputedStyle(kt).position) && (mt = !0), kt.scrollHeight <= kt.clientHeight && kt.scrollWidth <= kt.clientWidth) {
                    kt = kt.assignedSlot || kt.parentNode;
                    continue
                  }
                  let pt = kt.getBoundingClientRect();
                  ({
                    scaleX: Ot,
                    scaleY: rt
                  } = St(kt, pt)), tt = {
                    left: pt.left,
                    right: pt.left + kt.clientWidth * Ot,
                    top: pt.top,
                    bottom: pt.top + kt.clientHeight * rt
                  }
                }
                let ft = 0,
                  Kt = 0;
                if ("nearest" == Rt) pt.top < tt.top + bt ? (Kt = pt.top - (tt.top + bt), ht > 0 && pt.bottom > tt.bottom + Kt && (Kt = pt.bottom - tt.bottom + bt)) : pt.bottom > tt.bottom - bt && (Kt = pt.bottom - tt.bottom + bt, ht < 0 && pt.top - Kt < tt.top && (Kt = pt.top - (tt.top + bt)));
                else {
                  let Lt = pt.bottom - pt.top,
                    At = tt.bottom - tt.top;
                  Kt = ("center" == Rt && Lt <= At ? pt.top + Lt / 2 - At / 2 : "start" == Rt || "center" == Rt && ht < 0 ? pt.top - bt : pt.bottom - At + bt) - tt.top
                }
                if ("nearest" == Lt ? pt.left < tt.left + At ? (ft = pt.left - (tt.left + At), ht > 0 && pt.right > tt.right + ft && (ft = pt.right - tt.right + At)) : pt.right > tt.right - At && (ft = pt.right - tt.right + At, ht < 0 && pt.left < tt.left + ft && (ft = pt.left - (tt.left + At))) : ft = ("center" == Lt ? pt.left + (pt.right - pt.left) / 2 - (tt.right - tt.left) / 2 : "start" == Lt == Ut ? pt.left - At : pt.right - (tt.right - tt.left) + At) - tt.left, ft || Kt)
                  if (Tt) et.scrollBy(ft, Kt);
                  else {
                    let tt = 0,
                      ht = 0;
                    if (Kt) {
                      let tt = kt.scrollTop;
                      kt.scrollTop += Kt / rt, ht = (kt.scrollTop - tt) * rt
                    }
                    if (ft) {
                      let pt = kt.scrollLeft;
                      kt.scrollLeft += ft / Ot, tt = (kt.scrollLeft - pt) * Ot
                    }
                    pt = {
                      left: pt.left - tt,
                      top: pt.top - ht,
                      right: pt.right - tt,
                      bottom: pt.bottom - ht
                    }, tt && Math.abs(tt - ft) < 1 && (Lt = "nearest"), ht && Math.abs(ht - Kt) < 1 && (Rt = "nearest")
                  } if (Tt) break;
                (pt.top < tt.top || pt.bottom > tt.bottom || pt.left < tt.left || pt.right > tt.right) && (pt = {
                  left: Math.max(pt.left, tt.left),
                  right: Math.min(pt.right, tt.right),
                  top: Math.max(pt.top, tt.top),
                  bottom: Math.min(pt.bottom, tt.bottom)
                }), kt = kt.assignedSlot || kt.parentNode
              } else {
                if (11 != kt.nodeType) break;
                kt = kt.host
              }
          }(this.view.scrollDOM, bt, Lt.head < Lt.anchor ? -1 : 1, tt.x, tt.y, Math.max(Math.min(tt.xMargin, Ut), -Ut), Math.max(Math.min(tt.yMargin, Gt), -Gt), this.view.textDirection == kp.LTR), window.visualViewport && window.innerHeight - window.visualViewport.height > 1 && (Rt.top > window.pageYOffset + window.visualViewport.offsetTop + window.visualViewport.height || Rt.bottom < window.pageYOffset + window.visualViewport.offsetTop)) {
          let tt = this.view.docView.lineAt(Lt.head, 1);
          tt && tt.dom.scrollIntoView({
            block: "nearest"
          })
        }
      }
      lineHasWidget(tt) {
        let pt = tt => tt.isWidget() || tt.children.some(pt);
        return pt(this.tile.resolveBlock(tt, 1).tile)
      }
      destroy() {
        vh(this.tile)
      }
    }

    function vh(tt, pt) {
      let ht = null === pt || void 0 === pt ? void 0 : pt.get(tt);
      if (1 != ht) {
        null == ht && tt.destroy();
        for (let ht of tt.children) vh(ht, pt)
      }
    }

    function Zh(tt, pt) {
      let ht = tt.observer.selectionRange;
      if (!ht.focusNode) return null;
      let Lt = Up(ht.focusNode, ht.focusOffset),
        Rt = Gp(ht.focusNode, ht.focusOffset),
        At = Lt || Rt;
      if (Rt && Lt && Rt.node != Lt.node) {
        let pt = rh.get(Rt.node);
        if (!pt || pt.isText() && pt.text != Rt.node.nodeValue) At = Rt;
        else if (tt.docView.lastCompositionAfterCursor) {
          let tt = rh.get(Lt.node);
          !tt || tt.isText() && tt.text != Lt.node.nodeValue || (At = Rt)
        }
      }
      if (tt.docView.lastCompositionAfterCursor = At != Lt, !At) return null;
      let bt = pt - At.offset;
      return {
        from: bt,
        to: bt + At.node.nodeValue.length,
        node: At.node
      }
    }
    let yh = class {
      constructor() {
        this.changes = []
      }
      compareRange(tt, pt) {
        Ft(tt, pt, this.changes)
      }
      comparePoint(tt, pt) {
        Ft(tt, pt, this.changes)
      }
      boundChange(tt) {
        Ft(tt, tt, this.changes)
      }
    };
    class Nh {
      constructor() {
        this.changes = []
      }
      compareRange(tt, pt) {
        Ft(tt, pt, this.changes)
      }
      comparePoint() {}
      boundChange(tt) {
        Ft(tt, tt, this.changes)
      }
    }
    class wh extends Xt {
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

    function xh(tt, pt, ht) {
      let Lt = tt.lineBlockAt(pt);
      if (Array.isArray(Lt.type)) {
        let tt;
        for (let Rt of Lt.type) {
          if (Rt.from > pt) break;
          if (!(Rt.to < pt)) {
            if (Rt.from < pt && Rt.to > pt) return Rt;
            tt && (Rt.type != st.Text || tt.type == Rt.type && !(ht < 0 ? Rt.from < pt : Rt.to > pt)) || (tt = Rt)
          }
        }
        return tt || Lt
      }
      return Lt
    }

    function Hh(tt, pt, ht, Lt) {
      let Rt = tt.state.doc.lineAt(pt.head),
        At = tt.bidiSpans(Rt),
        bt = tt.textDirectionAt(Rt.from);
      for (let Ut = pt, Gt = null;;) {
        let pt = lp(Rt, At, bt, Ut, ht),
          et = jp;
        if (!pt) {
          if (Rt.number == (ht ? tt.state.doc.lines : 1)) return Ut;
          et = "\n", Rt = tt.state.doc.line(Rt.number + (ht ? 1 : -1)), At = tt.bidiSpans(Rt), pt = tt.visualLineSide(Rt, !ht)
        }
        if (Gt) {
          if (!Gt(et)) return Ut
        } else {
          if (!Lt) return pt;
          Gt = Lt(et)
        }
        Ut = pt
      }
    }

    function Vh(tt, pt, ht) {
      for (;;) {
        let Lt = 0;
        for (let Rt of tt) Rt.between(pt - 1, pt + 1, ((tt, Rt, At) => {
          if (pt > tt && pt < Rt) {
            let At = Lt || ht || (pt - tt < Rt - pt ? -1 : 1);
            pt = At < 0 ? tt : Rt, Lt = At
          }
        }));
        if (!Lt) return pt
      }
    }

    function ch(tt, pt) {
      let ht = null;
      for (let Rt = 0; Rt < pt.CK.length; Rt++) {
        let At = pt.CK[Rt],
          bt = null;
        if (At.empty) {
          let pt = Vh(tt, At.from, 0);
          pt != At.from && (bt = Lt.n.cursor(pt, -1))
        } else {
          let pt = Vh(tt, At.from, -1),
            ht = Vh(tt, At.to, 1);
          pt == At.from && ht == At.to || (bt = Lt.n.range(At.from == At.anchor ? pt : ht, At.from == At.head ? pt : ht))
        }
        bt && (ht || (ht = pt.CK.slice()), ht[Rt] = bt)
      }
      return ht ? Lt.n.create(ht, pt.mainIndex) : pt
    }

    function zh(tt, pt, ht) {
      let Rt = Vh(tt.state.facet(Ah).map((pt => pt(tt))), ht.from, pt.head > ht.from ? -1 : 1);
      return Rt == ht.from ? ht : Lt.n.cursor(Rt, Rt < ht.from ? 1 : -1)
    }
    class ah {
      constructor(tt, pt) {
        this.pos = tt, this.assoc = pt
      }
    }

    function Eh(tt, pt, ht, Rt) {
      let At, bt = tt.contentDOM.getBoundingClientRect(),
        Ut = bt.top + tt.viewState.paddingTop,
        {
          x: Gt,
          y: et
        } = pt,
        kt = et - Ut;
      for (;;) {
        if (kt < 0) return new ah(0, 1);
        if (kt > tt.viewState.docHeight) return new ah(tt.state.doc.length, -1);
        if (At = tt.elementAtHeight(kt), null == Rt) break;
        if (At.type == st.Text) {
          if (Rt < 0 ? At.to < tt.viewport.from : At.from > tt.viewport.to) break;
          let pt = tt.docView.coordsAt(Rt < 0 ? At.from : At.to, Rt > 0 ? -1 : 1);
          if (pt && (Rt < 0 ? pt.top <= kt + Ut : pt.bottom >= kt + Ut)) break
        }
        let pt = tt.viewState.heightOracle.textHeight / 2;
        kt = Rt > 0 ? At.bottom + pt : At.top - pt
      }
      if (tt.viewport.from >= At.to || tt.viewport.to <= At.from) {
        if (ht) return null;
        if (At.type == st.Text) {
          let pt = function(tt, pt, ht, Rt, At) {
            let bt = Math.round((Rt - pt.left) * tt.defaultCharacterWidth);
            if (tt.lineWrapping && ht.height > 1.5 * tt.defaultLineHeight) {
              let pt = tt.viewState.heightOracle.textHeight;
              bt += Math.floor((At - ht.top - .5 * (tt.defaultLineHeight - pt)) / pt) * tt.viewState.heightOracle.lineLength
            }
            let Ut = tt.state.sliceDoc(ht.from, ht.to);
            return ht.from + (0, Lt.bb)(Ut, bt, tt.state.tabSize)
          }(tt, bt, At, Gt, et);
          return new ah(pt, pt == At.from ? 1 : -1)
        }
      }
      if (At.type != st.Text) return kt < (At.top + At.bottom) / 2 ? new ah(At.from, 1) : new ah(At.to, -1);
      let mt = tt.docView.lineAt(At.from, 2);
      return mt && mt.length == At.length || (mt = tt.docView.lineAt(At.from, -2)), new Sh(tt, Gt, et, tt.textDirectionAt(At.from)).scanTile(mt, At.from)
    }
    class Sh {
      constructor(tt, pt, ht, Lt) {
        this.view = tt, this.x = pt, this.y = ht, this.baseDir = Lt, this.line = null, this.spans = null
      }
      bidiSpansAt(tt) {
        return (!this.line || this.line.from > tt || this.line.to < tt) && (this.line = this.view.state.doc.lineAt(tt), this.spans = this.view.bidiSpans(this.line)), this
      }
      baseDirAt(tt, pt) {
        let {
          line: ht,
          spans: Lt
        } = this.bidiSpansAt(tt);
        return Lt[Ip.find(Lt, tt - ht.from, -1, pt)].level == this.baseDir
      }
      dirAt(tt, pt) {
        let {
          line: ht,
          spans: Lt
        } = this.bidiSpansAt(tt);
        return Lt[Ip.find(Lt, tt - ht.from, -1, pt)].dir
      }
      bidiIn(tt, pt) {
        let {
          spans: ht,
          line: Lt
        } = this.bidiSpansAt(tt);
        return ht.length > 1 || ht.length && (ht[0].level != this.baseDir || ht[0].to + Lt.from < pt)
      }
      scan(tt, pt) {
        let ht, Lt, Rt, At = 0,
          bt = tt.length - 1,
          Ut = new Set,
          Gt = this.bidiIn(tt[0], tt[bt]),
          et = -1,
          kt = 1e9;
        tt: for (; At < bt;) {
          let mt = bt - At,
            Tt = At + bt >> 1;
          pt: if (Ut.has(Tt)) {
            let tt = At + Math.floor(Math.random() * mt);
            for (let pt = 0; pt < mt; pt++) {
              if (!Ut.has(tt)) {
                Tt = tt;
                break pt
              }
              tt++, tt == bt && (tt = At)
            }
            break tt
          } Ut.add(Tt);
          let Ot = pt(Tt);
          if (Ot)
            for (let pt = 0; pt < Ot.length; pt++) {
              let Ut = Ot[pt],
                mt = 0;
              if (!(0 == Ut.width && Ot.length > 1)) {
                if (Ut.bottom < this.y)(!ht || ht.bottom < Ut.bottom) && (ht = Ut), mt = 1;
                else if (Ut.top > this.y)(!Lt || Lt.top > Ut.top) && (Lt = Ut), mt = -1;
                else {
                  let tt = Ut.left > this.x ? this.x - Ut.left : Ut.right < this.x ? this.x - Ut.right : 0,
                    pt = Math.abs(tt);
                  pt < kt && (et = Tt, kt = pt, Rt = Ut), tt && (mt = tt < 0 == (this.baseDir == kp.LTR) ? -1 : 1)
                } - 1 != mt || Gt && !this.baseDirAt(tt[Tt], 1) ? 1 != mt || Gt && !this.baseDirAt(tt[Tt + 1], -1) || (At = Tt + 1) : bt = Tt
              }
            }
        }
        if (!Rt) {
          let Rt = ht && (!Lt || this.y - ht.bottom < Lt.top - this.y) ? ht : Lt;
          return this.y = (Rt.top + Rt.bottom) / 2, this.scan(tt, pt)
        }
        if (kt) {
          if (ht && ht.bottom > Rt.top) return this.y = ht.bottom - 1, this.scan(tt, pt);
          if (Lt && Lt.top < Rt.bottom) return this.y = Lt.top + 1, this.scan(tt, pt)
        }
        let mt = (Gt ? this.dirAt(tt[et], 1) : this.baseDir) == kp.LTR;
        return {
          i: et,
          after: this.x > (Rt.left + Rt.right) / 2 == mt
        }
      }
      scanText(tt, pt) {
        let ht = [];
        for (let At = 0; At < tt.length; At = (0, Lt.$)(tt.text, At)) ht.push(pt + At);
        ht.push(pt + tt.length);
        let Rt = this.scan(ht, (Lt => {
          let Rt = ht[Lt] - pt,
            At = ht[Lt + 1] - pt;
          return Rp(tt.dom, Rt, At).getClientRects()
        }));
        return Rt.after ? new ah(ht[Rt.i + 1], -1) : new ah(ht[Rt.i], 1)
      }
      scanTile(tt, pt) {
        if (!tt.length) return new ah(pt, 1);
        if (1 == tt.children.length) {
          let ht = tt.children[0];
          if (ht.isText()) return this.scanText(ht, pt);
          if (ht.isComposite()) return this.scanTile(ht, pt)
        }
        let ht = [pt];
        for (let bt = 0, Ut = pt; bt < tt.children.length; bt++) ht.push(Ut += tt.children[bt].length);
        let Lt = this.scan(ht, (pt => {
            let ht = tt.children[pt];
            return 48 & ht.flags ? null : (1 == ht.dom.nodeType ? ht.dom : Rp(ht.dom, 0, ht.length)).getClientRects()
          })),
          Rt = tt.children[Lt.i],
          At = ht[Lt.i];
        return Rt.isText() ? this.scanText(Rt, At) : Rt.isComposite() ? this.scanTile(Rt, At) : Lt.after ? new ah(ht[Lt.i + 1], -1) : new ah(At, 1)
      }
    }
    const Jh = "\uffff";
    class tL {
      constructor(tt, pt) {
        this.points = tt, this.view = pt, this.text = "", this.lineSeparator = pt.state.facet(Lt.q.lineSeparator)
      }
      append(tt) {
        this.text += tt
      }
      lineBreak() {
        this.text += Jh
      }
      readRange(tt, pt) {
        if (!tt) return this;
        let ht = tt.parentNode;
        for (let Lt = tt;;) {
          this.findPointBefore(ht, Lt);
          let tt = this.text.length;
          this.readNode(Lt);
          let Rt = rh.get(Lt),
            At = Lt.nextSibling;
          if (At == pt) {
            (null === Rt || void 0 === Rt ? void 0 : Rt.breakAfter) && !At && ht != this.view.contentDOM && this.lineBreak();
            break
          }
          let bt = rh.get(At);
          (Rt && bt ? Rt.breakAfter : (Rt ? Rt.breakAfter : Ht(Lt)) || Ht(At) && ("BR" != Lt.nodeName || (null === Rt || void 0 === Rt ? void 0 : Rt.isWidget())) && this.text.length > tt) && !hL(At, pt) && this.lineBreak(), Lt = At
        }
        return this.findPointBefore(ht, pt), this
      }
      readTextNode(tt) {
        let pt = tt.nodeValue;
        for (let ht of this.points) ht.node == tt && (ht.pos = this.text.length + Math.min(ht.offset, pt.length));
        for (let ht = 0, Lt = this.lineSeparator ? null : /\r\n?|\n/g;;) {
          let Rt, At = -1,
            bt = 1;
          if (this.lineSeparator ? (At = pt.indexOf(this.lineSeparator, ht), bt = this.lineSeparator.length) : (Rt = Lt.exec(pt)) && (At = Rt.index, bt = Rt[0].length), this.append(pt.slice(ht, At < 0 ? pt.length : At)), At < 0) break;
          if (this.lineBreak(), bt > 1)
            for (let pt of this.points) pt.node == tt && pt.pos > this.text.length && (pt.pos -= bt - 1);
          ht = At + bt
        }
      }
      readNode(tt) {
        let pt = rh.get(tt),
          ht = pt && pt.overrideDOMText;
        if (null != ht) {
          this.findPointInside(tt, ht.length);
          for (let tt = ht.iter(); !tt.next().done;) tt.lineBreak ? this.lineBreak() : this.append(tt.value)
        } else 3 == tt.nodeType ? this.readTextNode(tt) : "BR" == tt.nodeName ? tt.nextSibling && this.lineBreak() : 1 == tt.nodeType && this.readRange(tt.firstChild, null)
      }
      findPointBefore(tt, pt) {
        for (let ht of this.points) ht.node == tt && tt.childNodes[ht.offset] == pt && (ht.pos = this.text.length)
      }
      findPointInside(tt, pt) {
        for (let ht of this.points)(3 == tt.nodeType ? ht.node == tt : tt.contains(ht.node)) && (ht.pos = this.text.length + (pL(tt, ht.node, ht.offset) ? pt : 0))
      }
    }

    function pL(tt, pt, ht) {
      for (;;) {
        if (!pt || ht < ct(pt)) return !1;
        if (pt == tt) return !0;
        ht = xt(pt) + 1, pt = pt.parentNode
      }
    }

    function hL(tt, pt) {
      let ht;
      for (; tt != pt && tt; tt = tt.nextSibling) {
        let pt = rh.get(tt);
        if (!(null === pt || void 0 === pt ? void 0 : pt.isWidget())) return !1;
        pt && (ht || (ht = [])).push(pt)
      }
      if (ht)
        for (let Lt of ht) {
          let tt = Lt.overrideDOMText;
          if (null === tt || void 0 === tt ? void 0 : tt.length) return !1
        }
      return !0
    }
    class LL {
      constructor(tt, pt) {
        this.node = tt, this.offset = pt, this.pos = -1
      }
    }
    class RL {
      constructor(tt, pt, ht, Rt) {
        this.typeOver = Rt, this.bounds = null, this.text = "", this.domChanged = pt > -1;
        let {
          impreciseHead: At,
          impreciseAnchor: bt
        } = tt.docView, Ut = tt.state.selection;
        if (tt.state.readOnly && pt > -1) this.newSel = null;
        else if (pt > -1 && (this.bounds = AL(tt.docView.tile, pt, ht, 0))) {
          let pt = At || bt ? [] : function(tt) {
              let pt = [];
              if (tt.root.activeElement != tt.contentDOM) return pt;
              let {
                anchorNode: ht,
                anchorOffset: Lt,
                focusNode: Rt,
                focusOffset: At
              } = tt.observer.selectionRange;
              ht && (pt.push(new LL(ht, Lt)), Rt == ht && At == Lt || pt.push(new LL(Rt, At)));
              return pt
            }(tt),
            ht = new tL(pt, tt);
          ht.readRange(this.bounds.startDOM, this.bounds.endDOM), this.text = ht.text, this.newSel = function(tt, pt) {
            if (0 == tt.length) return null;
            let ht = tt[0].pos,
              Rt = 2 == tt.length ? tt[1].pos : ht;
            return ht > -1 && Rt > -1 ? Lt.n.single(ht + pt, Rt + pt) : null
          }(pt, this.bounds.from)
        } else {
          let pt = tt.observer.selectionRange,
            ht = At && At.node == pt.focusNode && At.offset == pt.focusOffset || !Zt(tt.contentDOM, pt.focusNode) ? Ut.main.head : tt.docView.posFromDOM(pt.focusNode, pt.focusOffset),
            Rt = bt && bt.node == pt.anchorNode && bt.offset == pt.anchorOffset || !Zt(tt.contentDOM, pt.anchorNode) ? Ut.main.anchor : tt.docView.posFromDOM(pt.anchorNode, pt.anchorOffset),
            Gt = tt.viewport;
          if ((Bt.ios || Bt.chrome) && Ut.main.empty && ht != Rt && (Gt.from > 0 || Gt.to < tt.state.doc.length)) {
            let pt = Math.min(ht, Rt),
              Lt = Math.max(ht, Rt),
              At = Gt.from - pt,
              bt = Gt.to - Lt;
            0 != At && 1 != At && 0 != pt || 0 != bt && -1 != bt && Lt != tt.state.doc.length || (ht = 0, Rt = tt.state.doc.length)
          }
          if (tt.inputState.composing > -1 && Ut.CK.length > 1) this.newSel = Ut.replaceRange(Lt.n.range(Rt, ht));
          else if (tt.lineWrapping && Rt == ht && (!Ut.main.empty || Ut.main.head != ht) && tt.inputState.lastTouchTime > Date.now() - 100) {
            let pt = tt.coordsAtPos(ht, -1),
              Rt = 0;
            pt && (Rt = tt.inputState.lastTouchY <= pt.bottom ? -1 : 1), this.newSel = Lt.n.create([Lt.n.cursor(ht, Rt)])
          } else this.newSel = Lt.n.single(Rt, ht)
        }
      }
    }

    function AL(tt, pt, ht, Lt) {
      if (tt.isComposite()) {
        let Rt = -1,
          At = -1,
          bt = -1,
          Ut = -1;
        for (let Gt = 0, et = Lt, kt = Lt; Gt < tt.children.length; Gt++) {
          let Lt = tt.children[Gt],
            mt = et + Lt.length;
          if (et < pt && mt > ht) return AL(Lt, pt, ht, et);
          if (mt >= pt && -1 == Rt && (Rt = Gt, At = et), et > ht && Lt.dom.parentNode == tt.dom) {
            bt = Gt, Ut = kt;
            break
          }
          kt = mt, et = mt + Lt.breakAfter
        }
        return {
          from: At,
          to: Ut < 0 ? Lt + tt.length : Ut,
          startDOM: (Rt ? tt.children[Rt - 1].dom.nextSibling : null) || tt.dom.firstChild,
          endDOM: bt < tt.children.length && bt >= 0 ? tt.children[bt].dom : null
        }
      }
      return tt.isText() ? {
        from: Lt,
        to: Lt + tt.length,
        startDOM: tt.dom,
        endDOM: tt.dom.nextSibling
      } : null
    }

    function bL(tt, pt) {
      let ht, {
          newSel: Rt
        } = pt,
        {
          state: At
        } = tt,
        bt = At.selection.main,
        Ut = tt.inputState.lastKeyTime > Date.now() - 100 ? tt.inputState.lastKeyCode : -1;
      if (pt.bounds) {
        let {
          from: tt,
          to: Rt
        } = pt.bounds, Gt = bt.from, et = null;
        (8 === Ut || Bt.android && pt.text.length < Rt - tt) && (Gt = bt.to, et = "end");
        let kt, mt, Tt = At.doc.sliceString(tt, Rt, Jh);
        !bt.empty && bt.from >= tt && bt.to <= Rt && (pt.typeOver || Tt != pt.text) && Tt.slice(0, bt.from - tt) == pt.text.slice(0, bt.from - tt) && Tt.slice(bt.to - tt) == pt.text.slice(kt = pt.text.length - (Tt.length - (bt.to - tt))) ? ht = {
          from: bt.from,
          to: bt.to,
          insert: Lt.O.of(pt.text.slice(bt.from - tt, kt).split(Jh))
        } : (mt = GL(Tt, pt.text, Gt - tt, et)) && (Bt.chrome && 13 == Ut && mt.toB == mt.from + 2 && pt.text.slice(mt.from, mt.toB) == Jh + Jh && mt.toB--, ht = {
          from: tt + mt.from,
          to: tt + mt.toA,
          insert: Lt.O.of(pt.text.slice(mt.from, mt.toB).split(Jh))
        })
      } else Rt && (!tt.hasFocus && At.facet(zp) || eL(Rt, bt)) && (Rt = null);
      if (!ht && !Rt) return !1;
      if ((Bt.mac || Bt.android) && ht && ht.from == ht.to && ht.from == bt.head - 1 && /^\. ?$/.test(ht.insert.toString()) && "off" == tt.contentDOM.getAttribute("autocorrect") ? (Rt && 2 == ht.insert.length && (Rt = Lt.n.single(Rt.main.anchor - 1, Rt.main.head - 1)), ht = {
          from: ht.from,
          to: ht.to,
          insert: Lt.O.of([ht.insert.toString().replace(".", " ")])
        }) : At.doc.lineAt(bt.from).to < bt.to && tt.docView.lineHasWidget(bt.to) && tt.inputState.insertingTextAt > Date.now() - 50 ? ht = {
          from: bt.from,
          to: bt.to,
          insert: At.toText(tt.inputState.insertingText)
        } : Bt.chrome && ht && ht.from == ht.to && ht.from == bt.head && "\n " == ht.insert.toString() && tt.lineWrapping && (Rt && (Rt = Lt.n.single(Rt.main.anchor - 1, Rt.main.head - 1)), ht = {
          from: bt.from,
          to: bt.to,
          insert: Lt.O.of([" "])
        }), ht) return UL(tt, ht, Rt, Ut);
      if (Rt && !eL(Rt, bt)) {
        let pt = !1,
          ht = "select";
        return tt.inputState.lastSelectionTime > Date.now() - 50 && ("select" == tt.inputState.lastSelectionOrigin && (pt = !0), ht = tt.inputState.lastSelectionOrigin, "select.pointer" == ht && (Rt = ch(At.facet(Ah).map((pt => pt(tt))), Rt))), tt.dispatch({
          selection: Rt,
          scrollIntoView: pt,
          userEvent: ht
        }), !0
      }
      return !1
    }

    function UL(tt, pt, ht) {
      let Rt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : -1;
      if (Bt.ios && tt.inputState.flushIOSKey(pt)) return !0;
      let At = tt.state.selection.main;
      if (Bt.android && (pt.to == At.to && (pt.from == At.from || pt.from == At.from - 1 && " " == tt.state.sliceDoc(pt.from, At.from)) && 1 == pt.insert.length && 2 == pt.insert.lines && Ap(tt.contentDOM, "Enter", 13) || (pt.from == At.from - 1 && pt.to == At.to && 0 == pt.insert.length || 8 == Rt && pt.insert.length < pt.to - pt.from && pt.to > At.head) && Ap(tt.contentDOM, "Backspace", 8) || pt.from == At.from && pt.to == At.to + 1 && 0 == pt.insert.length && Ap(tt.contentDOM, "Delete", 46))) return !0;
      let bt, Ut = pt.insert.toString();
      tt.inputState.composing >= 0 && tt.inputState.composing++;
      let Gt = () => bt || (bt = function(tt, pt, ht) {
        let Rt, At = tt.state,
          bt = At.selection.main,
          Ut = -1;
        if (pt.from == pt.to && pt.from < bt.from || pt.from > bt.to) {
          let ht = pt.from < bt.from ? -1 : 1,
            Lt = ht < 0 ? bt.from : bt.to,
            Rt = Vh(At.facet(Ah).map((pt => pt(tt))), Lt, ht);
          pt.from == Rt && (Ut = Rt)
        }
        if (Ut > -1) Rt = {
          changes: pt,
          selection: Lt.n.cursor(pt.from + pt.insert.length, -1)
        };
        else if (pt.from >= bt.from && pt.to <= bt.to && pt.to - pt.from >= (bt.to - bt.from) / 3 && (!ht || ht.main.empty && ht.main.from == pt.from + pt.insert.length) && tt.inputState.composing < 0) {
          let ht = bt.from < pt.from ? At.sliceDoc(bt.from, pt.from) : "",
            Lt = bt.to > pt.to ? At.sliceDoc(pt.to, bt.to) : "";
          Rt = At.replaceSelection(tt.state.toText(ht + pt.insert.sliceString(0, void 0, tt.state.lineBreak) + Lt))
        } else {
          let Ut = At.changes(pt),
            Gt = ht && ht.main.to <= Ut.newLength ? ht.main : void 0;
          if (At.selection.CK.length > 1 && (tt.inputState.composing >= 0 || tt.inputState.compositionPendingChange) && pt.to <= bt.to + 10 && pt.to >= bt.to - 10) {
            let et, kt = tt.state.sliceDoc(pt.from, pt.to),
              mt = ht && Zh(tt, ht.main.head);
            if (mt) {
              let tt = pt.insert.length - (pt.to - pt.from);
              et = {
                from: mt.from,
                to: mt.to - tt
              }
            } else et = tt.state.doc.lineAt(bt.head);
            let Tt = bt.to - pt.to;
            Rt = At.changeByRange((ht => {
              if (ht.from == bt.from && ht.to == bt.to) return {
                changes: Ut,
                range: Gt || ht.map(Ut)
              };
              let Rt = ht.to - Tt,
                mt = Rt - kt.length;
              if (tt.state.sliceDoc(mt, Rt) != kt || Rt >= et.from && mt <= et.to) return {
                range: ht
              };
              let Ot = At.changes({
                  from: mt,
                  to: Rt,
                  insert: pt.insert
                }),
                rt = ht.to - bt.to;
              return {
                changes: Ot,
                range: Gt ? Lt.n.range(Math.max(0, Gt.anchor + rt), Math.max(0, Gt.head + rt)) : ht.map(Ot)
              }
            }))
          } else Rt = {
            changes: Ut,
            selection: Gt && At.selection.replaceRange(Gt)
          }
        }
        let Gt = "input.type";
        (tt.composing || tt.inputState.compositionPendingChange && tt.inputState.compositionEndedAt > Date.now() - 50) && (tt.inputState.compositionPendingChange = !1, Gt += ".compose", tt.inputState.compositionFirstChange && (Gt += ".start", tt.inputState.compositionFirstChange = !1));
        return At.update(Rt, {
          userEvent: Gt,
          scrollIntoView: !0
        })
      }(tt, pt, ht));
      return tt.state.facet(Fp).some((ht => ht(tt, pt.from, pt.to, Ut, Gt))) || tt.dispatch(Gt()), !0
    }

    function GL(tt, pt, ht, Lt) {
      let Rt = Math.min(tt.length, pt.length),
        At = 0;
      for (; At < Rt && tt.charCodeAt(At) == pt.charCodeAt(At);) At++;
      if (At == Rt && tt.length == pt.length) return null;
      let bt = tt.length,
        Ut = pt.length;
      for (; bt > 0 && Ut > 0 && tt.charCodeAt(bt - 1) == pt.charCodeAt(Ut - 1);) bt--, Ut--;
      if ("end" == Lt) {
        ht -= bt + Math.max(0, At - Math.min(bt, Ut)) - At
      }
      if (bt < At && tt.length < pt.length) {
        At -= ht <= At && ht >= bt ? At - ht : 0, Ut = At + (Ut - bt), bt = At
      } else if (Ut < At) {
        At -= ht <= At && ht >= Ut ? At - ht : 0, bt = At + (bt - Ut), Ut = At
      }
      return {
        from: At,
        toA: bt,
        toB: Ut
      }
    }

    function eL(tt, pt) {
      return pt.head == tt.main.head && pt.anchor == tt.main.anchor
    }
    class kL {
      setSelectionOrigin(tt) {
        this.lastSelectionOrigin = tt, this.lastSelectionTime = Date.now()
      }
      constructor(tt) {
        this.view = tt, this.lastKeyCode = 0, this.lastKeyTime = 0, this.lastTouchTime = 0, this.lastTouchX = 0, this.lastTouchY = 0, this.lastFocusTime = 0, this.lastScrollTop = 0, this.lastScrollLeft = 0, this.lastWheelEvent = 0, this.pendingIOSKey = void 0, this.tabFocusMode = -1, this.lastSelectionOrigin = null, this.lastSelectionTime = 0, this.lastContextMenu = 0, this.scrollHandlers = [], this.handlers = Object.create(null), this.composing = -1, this.compositionFirstChange = null, this.compositionEndedAt = 0, this.compositionPendingKey = !1, this.compositionPendingChange = !1, this.insertingText = "", this.insertingTextAt = 0, this.mouseSelection = null, this.draggedContent = null, this.handleEvent = this.handleEvent.bind(this), this.notifiedFocused = tt.hasFocus, Bt.safari && tt.contentDOM.addEventListener("input", (() => null)), Bt.gecko && function(tt) {
          PL.has(tt) || (PL.add(tt), tt.addEventListener("copy", (() => {})), tt.addEventListener("cut", (() => {})))
        }(tt.contentDOM.ownerDocument)
      }
      handleEvent(tt) {
        (function(tt, pt) {
          if (!pt.bubbles) return !0;
          if (pt.defaultPrevented) return !1;
          for (let ht, Lt = pt.target; Lt != tt.contentDOM; Lt = Lt.parentNode)
            if (!Lt || 11 == Lt.nodeType || (ht = rh.get(Lt)) && ht.isWidget() && !ht.isHidden && ht.widget.ignoreEvent(pt)) return !1;
          return !0
        })(this.view, tt) && !this.ignoreDuringComposition(tt) && ("keydown" == tt.type && this.keydown(tt) || (0 != this.view.updateState ? Promise.resolve().then((() => this.runHandlers(tt.type, tt))) : this.runHandlers(tt.type, tt)))
      }
      runHandlers(tt, pt) {
        let ht = this.handlers[tt];
        if (ht) {
          for (let tt of ht.observers) tt(this.view, pt);
          for (let tt of ht.handlers) {
            if (pt.defaultPrevented) break;
            if (tt(this.view, pt)) {
              pt.preventDefault();
              break
            }
          }
        }
      }
      ensureHandlers(tt) {
        let pt = TL(tt),
          ht = this.handlers,
          Lt = this.view.contentDOM;
        for (let Rt in pt)
          if ("scroll" != Rt) {
            let tt = !pt[Rt].handlers.length,
              At = ht[Rt];
            At && tt != !At.handlers.length && (Lt.removeEventListener(Rt, this.handleEvent), At = null), At || Lt.addEventListener(Rt, this.handleEvent, {
              passive: tt
            })
          } for (let Rt in ht) "scroll" == Rt || pt[Rt] || Lt.removeEventListener(Rt, this.handleEvent);
        this.handlers = pt
      }
      keydown(tt) {
        if (this.lastKeyCode = tt.keyCode, this.lastKeyTime = Date.now(), 9 == tt.keyCode && this.tabFocusMode > -1 && (!this.tabFocusMode || Date.now() <= this.tabFocusMode)) return !0;
        if (this.tabFocusMode > 0 && 27 != tt.keyCode && fL.indexOf(tt.keyCode) < 0 && (this.tabFocusMode = -1), Bt.android && Bt.chrome && !tt.synthetic && (13 == tt.keyCode || 8 == tt.keyCode)) return this.view.observer.delayAndroidKey(tt.key, tt.keyCode), !0;
        let pt;
        return !Bt.ios || tt.synthetic || tt.altKey || tt.metaKey || tt.shiftKey || !((pt = OL.find((pt => pt.keyCode == tt.keyCode))) && !tt.ctrlKey || rL.indexOf(tt.key) > -1 && tt.ctrlKey) ? (229 != tt.keyCode && this.view.observer.forceFlush(), !1) : (this.pendingIOSKey = pt || tt, setTimeout((() => this.flushIOSKey()), 250), !0)
      }
      flushIOSKey(tt) {
        let pt = this.pendingIOSKey;
        return !!pt && (!("Enter" == pt.key && tt && tt.from < tt.to && /^\S+$/.test(tt.insert.toString())) && (this.pendingIOSKey = void 0, Ap(this.view.contentDOM, pt.key, pt.keyCode, pt instanceof KeyboardEvent ? pt : void 0)))
      }
      ignoreDuringComposition(tt) {
        return !(!/^key/.test(tt.type) || tt.synthetic) && (this.composing > 0 || !!(Bt.safari && !Bt.ios && this.compositionPendingKey && Date.now() - this.compositionEndedAt < 100) && (this.compositionPendingKey = !1, !0))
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

    function mL(tt, pt) {
      return (ht, Lt) => {
        try {
          return pt.call(tt, Lt, ht)
        } catch (Rt) {
          cp(ht.state, Rt)
        }
      }
    }

    function TL(tt) {
      let pt = Object.create(null);

      function ht(tt) {
        return pt[tt] || (pt[tt] = {
          observers: [],
          handlers: []
        })
      }
      for (let Lt of tt) {
        let tt = Lt.spec,
          pt = tt && tt.plugin.domEventHandlers,
          Rt = tt && tt.plugin.domEventObservers;
        if (pt)
          for (let At in pt) {
            let tt = pt[At];
            tt && ht(At).handlers.push(mL(Lt.value, tt))
          }
        if (Rt)
          for (let At in Rt) {
            let tt = Rt[At];
            tt && ht(At).observers.push(mL(Lt.value, tt))
          }
      }
      for (let Lt in qL) ht(Lt).handlers.push(qL[Lt]);
      for (let Lt in oL) ht(Lt).observers.push(oL[Lt]);
      return pt
    }
    const OL = [{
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
      rL = "dthko",
      fL = [16, 17, 18, 20, 91, 92, 224, 225];

    function KL(tt) {
      return .7 * Math.max(0, tt) + 8
    }
    class iL {
      constructor(tt, pt, ht, Rt) {
        this.view = tt, this.startEvent = pt, this.style = ht, this.mustSelect = Rt, this.scrollSpeed = {
          x: 0,
          y: 0
        }, this.scrolling = -1, this.lastEvent = pt, this.scrollParents = Jt(tt.contentDOM), this.atoms = tt.state.facet(Ah).map((pt => pt(tt)));
        let At = tt.contentDOM.ownerDocument;
        At.addEventListener("mousemove", this.move = this.move.bind(this)), At.addEventListener("mouseup", this.up = this.up.bind(this)), this.extend = pt.shiftKey, this.multiple = tt.state.facet(Lt.q.allowMultipleSelections) && function(tt, pt) {
          let ht = tt.state.facet(sp);
          return ht.length ? ht[0](pt) : Bt.mac ? pt.metaKey : pt.ctrlKey
        }(tt, pt), this.dragging = !(! function(tt, pt) {
          let {
            main: ht
          } = tt.state.selection;
          if (ht.empty) return !1;
          let Lt = vt(tt.root);
          if (!Lt || 0 == Lt.rangeCount) return !0;
          let Rt = Lt.getRangeAt(0).getClientRects();
          for (let At = 0; At < Rt.length; At++) {
            let tt = Rt[At];
            if (tt.left <= pt.clientX && tt.right >= pt.clientX && tt.top <= pt.clientY && tt.bottom >= pt.clientY) return !0
          }
          return !1
        }(tt, pt) || 1 != lL(pt)) && null
      }
      start(tt) {
        !1 === this.dragging && this.select(tt)
      }
      move(tt) {
        if (0 == tt.buttons) return this.destroy();
        if (this.dragging || null == this.dragging && (pt = this.startEvent, ht = tt, Math.max(Math.abs(pt.clientX - ht.clientX), Math.abs(pt.clientY - ht.clientY)) < 10)) return;
        var pt, ht;
        this.select(this.lastEvent = tt);
        let Lt = 0,
          Rt = 0,
          At = 0,
          bt = 0,
          Ut = this.view.win.innerWidth,
          Gt = this.view.win.innerHeight;
        this.scrollParents.x && ({
          left: At,
          right: Ut
        } = this.scrollParents.x.getBoundingClientRect()), this.scrollParents.y && ({
          top: bt,
          bottom: Gt
        } = this.scrollParents.y.getBoundingClientRect());
        let et = eh(this.view);
        tt.clientX - et.left <= At + 6 ? Lt = -KL(At - tt.clientX) : tt.clientX + et.right >= Ut - 6 && (Lt = KL(tt.clientX - Ut)), tt.clientY - et.top <= bt + 6 ? Rt = -KL(bt - tt.clientY) : tt.clientY + et.bottom >= Gt - 6 && (Rt = KL(tt.clientY - Gt)), this.setScrollSpeed(Lt, Rt)
      }
      up(tt) {
        null == this.dragging && this.select(this.lastEvent), this.dragging || tt.preventDefault(), this.destroy()
      }
      destroy() {
        this.setScrollSpeed(0, 0);
        let tt = this.view.contentDOM.ownerDocument;
        tt.removeEventListener("mousemove", this.move), tt.removeEventListener("mouseup", this.up), this.view.inputState.mouseSelection = this.view.inputState.draggedContent = null
      }
      setScrollSpeed(tt, pt) {
        this.scrollSpeed = {
          x: tt,
          y: pt
        }, tt || pt ? this.scrolling < 0 && (this.scrolling = setInterval((() => this.scroll()), 50)) : this.scrolling > -1 && (clearInterval(this.scrolling), this.scrolling = -1)
      }
      scroll() {
        let {
          x: tt,
          y: pt
        } = this.scrollSpeed;
        tt && this.scrollParents.x && (this.scrollParents.x.scrollLeft += tt, tt = 0), pt && this.scrollParents.y && (this.scrollParents.y.scrollTop += pt, pt = 0), (tt || pt) && this.view.win.scrollBy(tt, pt), !1 === this.dragging && this.select(this.lastEvent)
      }
      select(tt) {
        let {
          view: pt
        } = this, ht = ch(this.atoms, this.style.get(tt, this.extend, this.multiple));
        !this.mustSelect && ht.eq(pt.state.selection, !1 === this.dragging) || this.view.dispatch({
          selection: ht,
          userEvent: "select.pointer"
        }), this.mustSelect = !1
      }
      update(tt) {
        tt.transactions.some((tt => tt.isUserEvent("input.type"))) ? this.destroy() : this.style.update(tt) && setTimeout((() => this.select(this.lastEvent)), 20)
      }
    }
    const qL = Object.create(null),
      oL = Object.create(null),
      IL = Bt.ie && Bt.ie_version < 15 || Bt.ios && Bt.webkit_version < 604;

    function QL(tt, pt, ht) {
      for (let Lt of tt.facet(pt)) ht = Lt(ht, tt);
      return ht
    }

    function YL(tt, pt) {
      pt = QL(tt.state, vp, pt);
      let ht, {
          state: Rt
        } = tt,
        At = 1,
        bt = Rt.toText(pt),
        Ut = bt.lines == Rt.selection.CK.length;
      if (null != sL && Rt.selection.CK.every((tt => tt.empty)) && sL == bt.toString()) {
        let tt = -1;
        ht = Rt.changeByRange((ht => {
          let Gt = Rt.doc.lineAt(ht.from);
          if (Gt.from == tt) return {
            range: ht
          };
          tt = Gt.from;
          let et = Rt.toText((Ut ? bt.line(At++).text : pt) + Rt.lineBreak);
          return {
            changes: {
              from: Gt.from,
              insert: et
            },
            range: Lt.n.cursor(ht.from + et.length)
          }
        }))
      } else ht = Ut ? Rt.changeByRange((tt => {
        let pt = bt.line(At++);
        return {
          changes: {
            from: tt.from,
            to: tt.to,
            insert: pt.text
          },
          range: Lt.n.cursor(tt.from + pt.length)
        }
      })) : Rt.replaceSelection(bt);
      tt.dispatch(ht, {
        userEvent: "input.paste",
        scrollIntoView: !0
      })
    }

    function BL(tt, pt, ht, Rt) {
      if (1 == Rt) return Lt.n.cursor(pt, ht);
      if (2 == Rt) return function(tt, pt) {
        let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          Rt = tt.charCategorizer(pt),
          At = tt.doc.lineAt(pt),
          bt = pt - At.from;
        if (0 == At.length) return Lt.n.cursor(pt);
        0 == bt ? ht = 1 : bt == At.length && (ht = -1);
        let Ut = bt,
          Gt = bt;
        ht < 0 ? Ut = (0, Lt.$)(At.text, bt, !1) : Gt = (0, Lt.$)(At.text, bt);
        let et = Rt(At.text.slice(Ut, Gt));
        for (; Ut > 0;) {
          let tt = (0, Lt.$)(At.text, Ut, !1);
          if (Rt(At.text.slice(tt, Ut)) != et) break;
          Ut = tt
        }
        for (; Gt < At.length;) {
          let tt = (0, Lt.$)(At.text, Gt);
          if (Rt(At.text.slice(Gt, tt)) != et) break;
          Gt = tt
        }
        return Lt.n.range(Ut + At.from, Gt + At.from)
      }(tt.state, pt, ht);
      {
        let Rt = tt.docView.lineAt(pt, ht),
          At = tt.state.doc.lineAt(Rt ? Rt.posAtEnd : pt),
          bt = Rt ? Rt.posAtStart : At.from,
          Ut = Rt ? Rt.posAtEnd : At.to;
        return Ut < tt.state.doc.length && Ut == At.to && Ut++, Lt.n.range(bt, Ut)
      }
    }
    oL.scroll = tt => {
      tt.inputState.lastScrollTop = tt.scrollDOM.scrollTop, tt.inputState.lastScrollLeft = tt.scrollDOM.scrollLeft
    }, oL.wheel = oL.mousewheel = tt => {
      tt.inputState.lastWheelEvent = Date.now()
    }, qL.keydown = (tt, pt) => (tt.inputState.setSelectionOrigin("select"), 27 == pt.keyCode && 0 != tt.inputState.tabFocusMode && (tt.inputState.tabFocusMode = Date.now() + 2e3), !1), oL.touchstart = (tt, pt) => {
      let ht = tt.inputState,
        Lt = pt.targetTouches[0];
      ht.lastTouchTime = Date.now(), Lt && (ht.lastTouchX = Lt.clientX, ht.lastTouchY = Lt.clientY), ht.setSelectionOrigin("select.pointer")
    }, oL.touchmove = tt => {
      tt.inputState.setSelectionOrigin("select.pointer")
    }, qL.mousedown = (tt, pt) => {
      if (tt.observer.flush(), tt.inputState.lastTouchTime > Date.now() - 2e3) return !1;
      let ht = null;
      for (let Lt of tt.state.facet(Wp))
        if (ht = Lt(tt, pt), ht) break;
      if (ht || 0 != pt.button || (ht = function(tt, pt) {
          let ht = tt.posAndSideAtCoords({
              x: pt.clientX,
              y: pt.clientY
            }, !1),
            Rt = lL(pt),
            At = tt.state.selection;
          return {
            update(tt) {
              tt.docChanged && (ht.pos = tt.changes.mapPos(ht.pos), At = At.map(tt.changes))
            },
            get(pt, bt, Ut) {
              let Gt, et = tt.posAndSideAtCoords({
                  x: pt.clientX,
                  y: pt.clientY
                }, !1),
                kt = BL(tt, et.pos, et.assoc, Rt);
              if (ht.pos != et.pos && !bt) {
                let pt = BL(tt, ht.pos, ht.assoc, Rt),
                  At = Math.min(pt.from, kt.from),
                  bt = Math.max(pt.to, kt.to);
                kt = At < kt.from ? Lt.n.range(At, bt, kt.assoc) : Lt.n.range(bt, At, kt.assoc)
              }
              return bt ? At.replaceRange(At.main.extend(kt.from, kt.to, kt.assoc)) : Ut && 1 == Rt && At.CK.length > 1 && (Gt = function(tt, pt) {
                for (let ht = 0; ht < tt.CK.length; ht++) {
                  let {
                    from: Rt,
                    to: At
                  } = tt.CK[ht];
                  if (Rt <= pt && At >= pt) return Lt.n.create(tt.CK.slice(0, ht).concat(tt.CK.slice(ht + 1)), tt.mainIndex == ht ? 0 : tt.mainIndex - (tt.mainIndex > ht ? 1 : 0))
                }
                return null
              }(At, et.pos)) ? Gt : Ut ? At.addRange(kt) : Lt.n.create([kt])
            }
          }
        }(tt, pt)), ht) {
        let Lt = !tt.hasFocus;
        tt.inputState.startMouseSelection(new iL(tt, pt, ht, Lt)), Lt && tt.observer.ignore((() => {
          Lp(tt.contentDOM);
          let pt = tt.root.activeElement;
          pt && !pt.contains(tt.contentDOM) && pt.blur()
        }));
        let Rt = tt.inputState.mouseSelection;
        if (Rt) return Rt.start(pt), !1 === Rt.dragging
      } else tt.inputState.setSelectionOrigin("select.pointer");
      return !1
    };
    const DL = Bt.ie && Bt.ie_version <= 11;
    let ML = null,
      CL = 0,
      jL = 0;

    function lL(tt) {
      if (!DL) return tt.detail;
      let pt = ML,
        ht = jL;
      return ML = tt, jL = Date.now(), CL = !pt || ht > Date.now() - 400 && Math.abs(pt.clientX - tt.clientX) < 2 && Math.abs(pt.clientY - tt.clientY) < 2 ? (CL + 1) % 3 : 1
    }

    function XL(tt, pt, ht, Lt) {
      if (!(ht = QL(tt.state, vp, ht))) return;
      let Rt = tt.posAtCoords({
          x: pt.clientX,
          y: pt.clientY
        }, !1),
        {
          draggedContent: At
        } = tt.inputState,
        bt = Lt && At && function(tt, pt) {
          let ht = tt.state.facet(dp);
          return ht.length ? ht[0](pt) : Bt.mac ? !pt.altKey : !pt.ctrlKey
        }(tt, pt) ? {
          from: At.from,
          to: At.to
        } : null,
        Ut = {
          from: Rt,
          insert: ht
        },
        Gt = tt.state.changes(bt ? [bt, Ut] : Ut);
      tt.focus(), tt.dispatch({
        changes: Gt,
        selection: {
          anchor: Gt.mapPos(Rt, -1),
          head: Gt.mapPos(Rt, 1)
        },
        userEvent: bt ? "move.drop" : "input.drop"
      }), tt.inputState.draggedContent = null
    }
    qL.dragstart = (tt, pt) => {
      let {
        selection: {
          main: ht
        }
      } = tt.state;
      if (pt.target.draggable) {
        let Rt = tt.docView.tile.nearest(pt.target);
        if (Rt && Rt.isWidget()) {
          let tt = Rt.posAtStart,
            pt = tt + Rt.length;
          (tt >= ht.to || pt <= ht.from) && (ht = Lt.n.range(tt, pt))
        }
      }
      let {
        inputState: Rt
      } = tt;
      return Rt.mouseSelection && (Rt.mouseSelection.dragging = !0), Rt.draggedContent = ht, pt.dataTransfer && (pt.dataTransfer.setData("Text", QL(tt.state, Zp, tt.state.sliceDoc(ht.from, ht.to))), pt.dataTransfer.effectAllowed = "copyMove"), !1
    }, qL.dragend = tt => (tt.inputState.draggedContent = null, !1), qL.drop = (tt, pt) => {
      if (!pt.dataTransfer) return !1;
      if (tt.state.readOnly) return !0;
      let ht = pt.dataTransfer.files;
      if (ht && ht.length) {
        let Lt = Array(ht.length),
          Rt = 0,
          At = () => {
            ++Rt == ht.length && XL(tt, pt, Lt.filter((tt => null != tt)).join(tt.state.lineBreak), !1)
          };
        for (let tt = 0; tt < ht.length; tt++) {
          let pt = new FileReader;
          pt.onerror = At, pt.onload = () => {
            /[\x00-\x08\x0e-\x1f]{2}/.test(pt.result) || (Lt[tt] = pt.result), At()
          }, pt.readAsText(ht[tt])
        }
        return !0
      } {
        let ht = pt.dataTransfer.getData("Text");
        if (ht) return XL(tt, pt, ht, !0), !0
      }
      return !1
    }, qL.paste = (tt, pt) => {
      if (tt.state.readOnly) return !0;
      tt.observer.flush();
      let ht = IL ? null : pt.clipboardData;
      return ht ? (YL(tt, ht.getData("text/plain") || ht.getData("text/uri-list")), !0) : (function(tt) {
        let pt = tt.dom.parentNode;
        if (!pt) return;
        let ht = pt.appendChild(document.createElement("textarea"));
        ht.style.cssText = "position: fixed; left: -10000px; top: 10px", ht.focus(), setTimeout((() => {
          tt.focus(), ht.remove(), YL(tt, ht.value)
        }), 50)
      }(tt), !1)
    };
    let sL = null;
    qL.copy = qL.cut = (tt, pt) => {
      if (!yt(tt.contentDOM, tt.observer.selectionRange)) return !1;
      let {
        text: ht,
        CK: Lt,
        linewise: Rt
      } = function(tt) {
        let pt = [],
          ht = [],
          Lt = !1;
        for (let Rt of tt.selection.CK) Rt.empty || (pt.push(tt.sliceDoc(Rt.from, Rt.to)), ht.push(Rt));
        if (!pt.length) {
          let Rt = -1;
          for (let {
              from: Lt
            }
            of tt.selection.CK) {
            let At = tt.doc.lineAt(Lt);
            At.number > Rt && (pt.push(At.text), ht.push({
              from: At.from,
              to: Math.min(tt.doc.length, At.to + 1)
            })), Rt = At.number
          }
          Lt = !0
        }
        return {
          text: QL(tt, Zp, pt.join(tt.lineBreak)),
          CK: ht,
          linewise: Lt
        }
      }(tt.state);
      if (!ht && !Rt) return !1;
      sL = Rt ? ht : null, "cut" != pt.type || tt.state.readOnly || tt.dispatch({
        changes: Lt,
        scrollIntoView: !0,
        userEvent: "delete.cut"
      });
      let At = IL ? null : pt.clipboardData;
      return At ? (At.clearData(), At.setData("text/plain", ht), !0) : (function(tt, pt) {
        let ht = tt.dom.parentNode;
        if (!ht) return;
        let Lt = ht.appendChild(document.createElement("textarea"));
        Lt.style.cssText = "position: fixed; left: -10000px; top: 10px", Lt.value = pt, Lt.focus(), Lt.selectionEnd = pt.length, Lt.selectionStart = 0, setTimeout((() => {
          Lt.remove(), tt.focus()
        }), 50)
      }(tt, ht), !1)
    };
    const dL = Lt.d.define();

    function WL(tt, pt) {
      let ht = [];
      for (let Lt of tt.facet(np)) {
        let Rt = Lt(tt, pt);
        Rt && ht.push(Rt)
      }
      return ht.length ? tt.update({
        effects: ht,
        annotations: dL.of(!0)
      }) : null
    }

    function uL(tt) {
      setTimeout((() => {
        let pt = tt.hasFocus;
        if (pt != tt.inputState.notifiedFocused) {
          let ht = WL(tt.state, pt);
          ht ? tt.dispatch(ht) : tt.update([])
        }
      }), 10)
    }
    oL.focus = tt => {
      tt.inputState.lastFocusTime = Date.now(), tt.scrollDOM.scrollTop || !tt.inputState.lastScrollTop && !tt.inputState.lastScrollLeft || (tt.scrollDOM.scrollTop = tt.inputState.lastScrollTop, tt.scrollDOM.scrollLeft = tt.inputState.lastScrollLeft), uL(tt)
    }, oL.blur = tt => {
      tt.observer.clearSelectionRange(), uL(tt)
    }, oL.compositionstart = oL.compositionupdate = tt => {
      tt.observer.editContext || (null == tt.inputState.compositionFirstChange && (tt.inputState.compositionFirstChange = !0), tt.inputState.composing < 0 && (tt.inputState.composing = 0))
    }, oL.compositionend = tt => {
      tt.observer.editContext || (tt.inputState.composing = -1, tt.inputState.compositionEndedAt = Date.now(), tt.inputState.compositionPendingKey = !0, tt.inputState.compositionPendingChange = tt.observer.pendingRecords().length > 0, tt.inputState.compositionFirstChange = null, Bt.chrome && Bt.android ? tt.observer.flushSoon() : tt.inputState.compositionPendingChange ? Promise.resolve().then((() => tt.observer.flush())) : setTimeout((() => {
        tt.inputState.composing < 0 && tt.docView.hasComposition && tt.update([])
      }), 50))
    }, oL.contextmenu = tt => {
      tt.inputState.lastContextMenu = Date.now()
    }, qL.beforeinput = (tt, pt) => {
      var ht, Lt;
      if ("insertText" != pt.inputType && "insertCompositionText" != pt.inputType || (tt.inputState.insertingText = pt.data, tt.inputState.insertingTextAt = Date.now()), "insertReplacementText" == pt.inputType && tt.observer.editContext) {
        let Lt = null === (ht = pt.dataTransfer) || void 0 === ht ? void 0 : ht.getData("text/plain"),
          Rt = pt.getTargetRanges();
        if (Lt && Rt.length) {
          let pt = Rt[0],
            ht = tt.posAtDOM(pt.startContainer, pt.startOffset),
            At = tt.posAtDOM(pt.endContainer, pt.endOffset);
          return UL(tt, {
            from: ht,
            to: At,
            insert: tt.state.toText(Lt)
          }, null), !0
        }
      }
      let Rt;
      if (Bt.chrome && Bt.android && (Rt = OL.find((tt => tt.inputType == pt.inputType))) && (tt.observer.delayAndroidKey(Rt.key, Rt.keyCode), "Backspace" == Rt.key || "Delete" == Rt.key)) {
        let pt = (null === (Lt = window.visualViewport) || void 0 === Lt ? void 0 : Lt.height) || 0;
        setTimeout((() => {
          var ht;
          ((null === (ht = window.visualViewport) || void 0 === ht ? void 0 : ht.height) || 0) > pt + 10 && tt.hasFocus && (tt.contentDOM.blur(), tt.focus())
        }), 100)
      }
      return Bt.ios && "deleteContentForward" == pt.inputType && tt.observer.flushSoon(), Bt.safari && "insertText" == pt.inputType && tt.inputState.composing >= 0 && setTimeout((() => oL.compositionend(tt, pt)), 20), !1
    };
    const PL = new Set;
    const gL = ["pre-wrap", "normal", "pre-line", "break-spaces"];
    let FL = !1;

    function nL() {
      FL = !1
    }
    class vL {
      constructor(tt) {
        this.lineWrapping = tt, this.doc = Lt.O.empty, this.heightSamples = {}, this.lineHeight = 14, this.charWidth = 7, this.textHeight = 14, this.lineLength = 30
      }
      heightForGap(tt, pt) {
        let ht = this.doc.lineAt(pt).number - this.doc.lineAt(tt).number + 1;
        return this.lineWrapping && (ht += Math.max(0, Math.ceil((pt - tt - ht * this.lineLength * .5) / this.lineLength))), this.lineHeight * ht
      }
      heightForLine(tt) {
        if (!this.lineWrapping) return this.lineHeight;
        return (1 + Math.max(0, Math.ceil((tt - this.lineLength) / Math.max(1, this.lineLength - 5)))) * this.lineHeight
      }
      setDoc(tt) {
        return this.doc = tt, this
      }
      mustRefreshForWrapping(tt) {
        return gL.indexOf(tt) > -1 != this.lineWrapping
      }
      mustRefreshForHeights(tt) {
        let pt = !1;
        for (let ht = 0; ht < tt.length; ht++) {
          let Lt = tt[ht];
          Lt < 0 ? ht++ : this.heightSamples[Math.floor(10 * Lt)] || (pt = !0, this.heightSamples[Math.floor(10 * Lt)] = !0)
        }
        return pt
      }
      refresh(tt, pt, ht, Lt, Rt, At) {
        let bt = gL.indexOf(tt) > -1,
          Ut = Math.abs(pt - this.lineHeight) > .3 || this.lineWrapping != bt || Math.abs(ht - this.charWidth) > .1;
        if (this.lineWrapping = bt, this.lineHeight = pt, this.charWidth = ht, this.textHeight = Lt, this.lineLength = Rt, Ut) {
          this.heightSamples = {};
          for (let tt = 0; tt < At.length; tt++) {
            let pt = At[tt];
            pt < 0 ? tt++ : this.heightSamples[Math.floor(10 * pt)] = !0
          }
        }
        return Ut
      }
    }
    class ZL {
      constructor(tt, pt) {
        this.from = tt, this.heights = pt, this.index = 0
      }
      get more() {
        return this.index < this.heights.length
      }
    }
    class yL {
      constructor(tt, pt, ht, Lt, Rt) {
        this.from = tt, this.length = pt, this.top = ht, this.height = Lt, this._content = Rt
      }
      get type() {
        return "number" == typeof this._content ? st.Text : Array.isArray(this._content) ? this._content : this._content.type
      }
      get to() {
        return this.from + this.length
      }
      get bottom() {
        return this.top + this.height
      }
      get widget() {
        return this._content instanceof Pt ? this._content.widget : null
      }
      get widgetLineBreaks() {
        return "number" == typeof this._content ? this._content : 0
      }
      join(tt) {
        let pt = (Array.isArray(this._content) ? this._content : [this]).concat(Array.isArray(tt._content) ? tt._content : [tt]);
        return new yL(this.from, this.length + tt.length, this.top, this.height + tt.height, pt)
      }
    }
    var NL = function(tt) {
      return tt[tt.ByPos = 0] = "ByPos", tt[tt.ByHeight = 1] = "ByHeight", tt[tt.ByPosNoHeight = 2] = "ByPosNoHeight", tt
    }(NL || (NL = {}));
    const wL = .001;
    class xL {
      constructor(tt, pt) {
        let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2;
        this.length = tt, this.height = pt, this.flags = ht
      }
      get outdated() {
        return (2 & this.flags) > 0
      }
      set outdated(tt) {
        this.flags = (tt ? 2 : 0) | -3 & this.flags
      }
      setHeight(tt) {
        this.height != tt && (Math.abs(this.height - tt) > wL && (FL = !0), this.height = tt)
      }
      replace(tt, pt, ht) {
        return xL.of(ht)
      }
      decomposeLeft(tt, pt) {
        pt.push(this)
      }
      decomposeRight(tt, pt) {
        pt.push(this)
      }
      applyChanges(tt, pt, ht, Lt) {
        let Rt = this,
          At = ht.doc;
        for (let bt = Lt.length - 1; bt >= 0; bt--) {
          let {
            fromA: Ut,
            toA: Gt,
            fromB: et,
            toB: kt
          } = Lt[bt], mt = Rt.lineAt(Ut, NL.ByPosNoHeight, ht.setDoc(pt), 0, 0), Tt = mt.to >= Gt ? mt : Rt.lineAt(Gt, NL.ByPosNoHeight, ht, 0, 0);
          for (kt += Tt.to - Gt, Gt = Tt.to; bt > 0 && mt.from <= Lt[bt - 1].toA;) Ut = Lt[bt - 1].fromA, et = Lt[bt - 1].fromB, bt--, Ut < mt.from && (mt = Rt.lineAt(Ut, NL.ByPosNoHeight, ht, 0, 0));
          et += mt.from - Ut, Ut = mt.from;
          let Ot = JL.build(ht.setDoc(At), tt, et, kt);
          Rt = HL(Rt, Rt.replace(Ut, Gt, Ot))
        }
        return Rt.updateHeight(ht, 0)
      }
      static empty() {
        return new zL(0, 0, 0)
      }
      static of (tt) {
        if (1 == tt.length) return tt[0];
        let pt = 0,
          ht = tt.length,
          Lt = 0,
          Rt = 0;
        for (;;)
          if (pt == ht)
            if (Lt > 2 * Rt) {
              let Rt = tt[pt - 1];
              Rt.break ? tt.splice(--pt, 1, Rt.left, null, Rt.right) : tt.splice(--pt, 1, Rt.left, Rt.right), ht += 1 + Rt.break, Lt -= Rt.size
            } else {
              if (!(Rt > 2 * Lt)) break;
              {
                let pt = tt[ht];
                pt.break ? tt.splice(ht, 1, pt.left, null, pt.right) : tt.splice(ht, 1, pt.left, pt.right), ht += 2 + pt.break, Rt -= pt.size
              }
            }
        else if (Lt < Rt) {
          let ht = tt[pt++];
          ht && (Lt += ht.size)
        } else {
          let pt = tt[--ht];
          pt && (Rt += pt.size)
        }
        let At = 0;
        return null == tt[pt - 1] ? (At = 1, pt--) : null == tt[pt] && (At = 1, ht++), new EL(xL.of(tt.slice(0, pt)), At, xL.of(tt.slice(ht)))
      }
    }

    function HL(tt, pt) {
      return tt == pt ? tt : (tt.constructor != pt.constructor && (FL = !0), pt)
    }
    xL.prototype.size = 1;
    const VL = dt.replace({});
    class cL extends xL {
      constructor(tt, pt, ht) {
        super(tt, pt), this.deco = ht, this.spaceAbove = 0
      }
      mainBlock(tt, pt) {
        return new yL(pt, this.length, tt + this.spaceAbove, this.height - this.spaceAbove, this.deco || 0)
      }
      blockAt(tt, pt, ht, Lt) {
        return this.spaceAbove && tt < ht + this.spaceAbove ? new yL(Lt, 0, ht, this.spaceAbove, VL) : this.mainBlock(ht, Lt)
      }
      lineAt(tt, pt, ht, Lt, Rt) {
        let At = this.mainBlock(Lt, Rt);
        return this.spaceAbove ? this.blockAt(0, ht, Lt, Rt).join(At) : At
      }
      forEachLine(tt, pt, ht, Lt, Rt, At) {
        tt <= Rt + this.length && pt >= Rt && At(this.lineAt(0, NL.ByPos, ht, Lt, Rt))
      }
      setMeasuredHeight(tt) {
        let pt = tt.heights[tt.index++];
        pt < 0 ? (this.spaceAbove = -pt, pt = tt.heights[tt.index++]) : this.spaceAbove = 0, this.setHeight(pt)
      }
      updateHeight(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          ht = arguments.length > 3 ? arguments[3] : void 0;
        return ht && ht.from <= pt && ht.more && this.setMeasuredHeight(ht), this.outdated = !1, this
      }
      toString() {
        return `block(${this.length})`
      }
    }
    class zL extends cL {
      constructor(tt, pt, ht) {
        super(tt, pt, null), this.collapsed = 0, this.widgetHeight = 0, this.breaks = 0, this.spaceAbove = ht
      }
      mainBlock(tt, pt) {
        return new yL(pt, this.length, tt + this.spaceAbove, this.height - this.spaceAbove, this.breaks)
      }
      replace(tt, pt, ht) {
        let Lt = ht[0];
        return 1 == ht.length && (Lt instanceof zL || Lt instanceof aL && 4 & Lt.flags) && Math.abs(this.length - Lt.length) < 10 ? (Lt instanceof aL ? Lt = new zL(Lt.length, this.height, this.spaceAbove) : Lt.height = this.height, this.outdated || (Lt.outdated = !1), Lt) : xL.of(ht)
      }
      updateHeight(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          ht = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          Lt = arguments.length > 3 ? arguments[3] : void 0;
        return Lt && Lt.from <= pt && Lt.more ? this.setMeasuredHeight(Lt) : (ht || this.outdated) && (this.spaceAbove = 0, this.setHeight(Math.max(this.widgetHeight, tt.heightForLine(this.length - this.collapsed)) + this.breaks * tt.lineHeight)), this.outdated = !1, this
      }
      toString() {
        return `line(${this.length}${this.collapsed?-this.collapsed:""}${this.widgetHeight?":"+this.widgetHeight:""})`
      }
    }
    class aL extends xL {
      constructor(tt) {
        super(tt, 0)
      }
      heightMetrics(tt, pt) {
        let ht, Lt = tt.doc.lineAt(pt).number,
          Rt = tt.doc.lineAt(pt + this.length).number,
          At = Rt - Lt + 1,
          bt = 0;
        if (tt.lineWrapping) {
          let pt = Math.min(this.height, tt.lineHeight * At);
          ht = pt / At, this.length > At + 1 && (bt = (this.height - pt) / (this.length - At - 1))
        } else ht = this.height / At;
        return {
          firstLine: Lt,
          lastLine: Rt,
          perLine: ht,
          perChar: bt
        }
      }
      blockAt(tt, pt, ht, Lt) {
        let {
          firstLine: Rt,
          lastLine: At,
          perLine: bt,
          perChar: Ut
        } = this.heightMetrics(pt, Lt);
        if (pt.lineWrapping) {
          let Rt = Lt + (tt < pt.lineHeight ? 0 : Math.round(Math.max(0, Math.min(1, (tt - ht) / this.height)) * this.length)),
            At = pt.doc.lineAt(Rt),
            Gt = bt + At.length * Ut,
            et = Math.max(ht, tt - Gt / 2);
          return new yL(At.from, At.length, et, Gt, 0)
        } {
          let Lt = Math.max(0, Math.min(At - Rt, Math.floor((tt - ht) / bt))),
            {
              from: Ut,
              length: Gt
            } = pt.doc.line(Rt + Lt);
          return new yL(Ut, Gt, ht + bt * Lt, bt, 0)
        }
      }
      lineAt(tt, pt, ht, Lt, Rt) {
        if (pt == NL.ByHeight) return this.blockAt(tt, ht, Lt, Rt);
        if (pt == NL.ByPosNoHeight) {
          let {
            from: pt,
            to: Lt
          } = ht.doc.lineAt(tt);
          return new yL(pt, Lt - pt, 0, 0, 0)
        }
        let {
          firstLine: At,
          perLine: bt,
          perChar: Ut
        } = this.heightMetrics(ht, Rt), Gt = ht.doc.lineAt(tt), et = bt + Gt.length * Ut, kt = Gt.number - At, mt = Lt + bt * kt + Ut * (Gt.from - Rt - kt);
        return new yL(Gt.from, Gt.length, Math.max(Lt, Math.min(mt, Lt + this.height - et)), et, 0)
      }
      forEachLine(tt, pt, ht, Lt, Rt, At) {
        tt = Math.max(tt, Rt), pt = Math.min(pt, Rt + this.length);
        let {
          firstLine: bt,
          perLine: Ut,
          perChar: Gt
        } = this.heightMetrics(ht, Rt);
        for (let et = tt, kt = Lt; et <= pt;) {
          let pt = ht.doc.lineAt(et);
          if (et == tt) {
            let ht = pt.number - bt;
            kt += Ut * ht + Gt * (tt - Rt - ht)
          }
          let Lt = Ut + Gt * pt.length;
          At(new yL(pt.from, pt.length, kt, Lt, 0)), kt += Lt, et = pt.to + 1
        }
      }
      replace(tt, pt, ht) {
        let Lt = this.length - pt;
        if (Lt > 0) {
          let tt = ht[ht.length - 1];
          tt instanceof aL ? ht[ht.length - 1] = new aL(tt.length + Lt) : ht.push(null, new aL(Lt - 1))
        }
        if (tt > 0) {
          let pt = ht[0];
          pt instanceof aL ? ht[0] = new aL(tt + pt.length) : ht.unshift(new aL(tt - 1), null)
        }
        return xL.of(ht)
      }
      decomposeLeft(tt, pt) {
        pt.push(new aL(tt - 1), null)
      }
      decomposeRight(tt, pt) {
        pt.push(null, new aL(this.length - tt - 1))
      }
      updateHeight(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          ht = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          Lt = arguments.length > 3 ? arguments[3] : void 0,
          Rt = pt + this.length;
        if (Lt && Lt.from <= pt + this.length && Lt.more) {
          let ht = [],
            At = Math.max(pt, Lt.from),
            bt = -1;
          for (Lt.from > pt && ht.push(new aL(Lt.from - pt - 1).updateHeight(tt, pt)); At <= Rt && Lt.more;) {
            let pt = tt.doc.lineAt(At).length;
            ht.length && ht.push(null);
            let Rt = Lt.heights[Lt.index++],
              Ut = 0;
            Rt < 0 && (Ut = -Rt, Rt = Lt.heights[Lt.index++]), -1 == bt ? bt = Rt : Math.abs(Rt - bt) >= wL && (bt = -2);
            let Gt = new zL(pt, Rt, Ut);
            Gt.outdated = !1, ht.push(Gt), At += pt + 1
          }
          At <= Rt && ht.push(null, new aL(Rt - At).updateHeight(tt, At));
          let Ut = xL.of(ht);
          return (bt < 0 || Math.abs(Ut.height - this.height) >= wL || Math.abs(bt - this.heightMetrics(tt, pt).perLine) >= wL) && (FL = !0), HL(this, Ut)
        }
        return (ht || this.outdated) && (this.setHeight(tt.heightForGap(pt, pt + this.length)), this.outdated = !1), this
      }
      toString() {
        return `gap(${this.length})`
      }
    }
    class EL extends xL {
      constructor(tt, pt, ht) {
        super(tt.length + pt + ht.length, tt.height + ht.height, pt | (tt.outdated || ht.outdated ? 2 : 0)), this.left = tt, this.right = ht, this.size = tt.size + ht.size
      }
      get break() {
        return 1 & this.flags
      }
      blockAt(tt, pt, ht, Lt) {
        let Rt = ht + this.left.height;
        return tt < Rt ? this.left.blockAt(tt, pt, ht, Lt) : this.right.blockAt(tt, pt, Rt, Lt + this.left.length + this.break)
      }
      lineAt(tt, pt, ht, Lt, Rt) {
        let At = Lt + this.left.height,
          bt = Rt + this.left.length + this.break,
          Ut = pt == NL.ByHeight ? tt < At : tt < bt,
          Gt = Ut ? this.left.lineAt(tt, pt, ht, Lt, Rt) : this.right.lineAt(tt, pt, ht, At, bt);
        if (this.break || (Ut ? Gt.to < bt : Gt.from > bt)) return Gt;
        let et = pt == NL.ByPosNoHeight ? NL.ByPosNoHeight : NL.ByPos;
        return Ut ? Gt.join(this.right.lineAt(bt, et, ht, At, bt)) : this.left.lineAt(bt, et, ht, Lt, Rt).join(Gt)
      }
      forEachLine(tt, pt, ht, Lt, Rt, At) {
        let bt = Lt + this.left.height,
          Ut = Rt + this.left.length + this.break;
        if (this.break) tt < Ut && this.left.forEachLine(tt, pt, ht, Lt, Rt, At), pt >= Ut && this.right.forEachLine(tt, pt, ht, bt, Ut, At);
        else {
          let Gt = this.lineAt(Ut, NL.ByPos, ht, Lt, Rt);
          tt < Gt.from && this.left.forEachLine(tt, Gt.from - 1, ht, Lt, Rt, At), Gt.to >= tt && Gt.from <= pt && At(Gt), pt > Gt.to && this.right.forEachLine(Gt.to + 1, pt, ht, bt, Ut, At)
        }
      }
      replace(tt, pt, ht) {
        let Lt = this.left.length + this.break;
        if (pt < Lt) return this.balanced(this.left.replace(tt, pt, ht), this.right);
        if (tt > this.left.length) return this.balanced(this.left, this.right.replace(tt - Lt, pt - Lt, ht));
        let Rt = [];
        tt > 0 && this.decomposeLeft(tt, Rt);
        let At = Rt.length;
        for (let bt of ht) Rt.push(bt);
        if (tt > 0 && SL(Rt, At - 1), pt < this.length) {
          let tt = Rt.length;
          this.decomposeRight(pt, Rt), SL(Rt, tt)
        }
        return xL.of(Rt)
      }
      decomposeLeft(tt, pt) {
        let ht = this.left.length;
        if (tt <= ht) return this.left.decomposeLeft(tt, pt);
        pt.push(this.left), this.break && (ht++, tt >= ht && pt.push(null)), tt > ht && this.right.decomposeLeft(tt - ht, pt)
      }
      decomposeRight(tt, pt) {
        let ht = this.left.length,
          Lt = ht + this.break;
        if (tt >= Lt) return this.right.decomposeRight(tt - Lt, pt);
        tt < ht && this.left.decomposeRight(tt, pt), this.break && tt < Lt && pt.push(null), pt.push(this.right)
      }
      balanced(tt, pt) {
        return tt.size > 2 * pt.size || pt.size > 2 * tt.size ? xL.of(this.break ? [tt, null, pt] : [tt, pt]) : (this.left = HL(this.left, tt), this.right = HL(this.right, pt), this.setHeight(tt.height + pt.height), this.outdated = tt.outdated || pt.outdated, this.size = tt.size + pt.size, this.length = tt.length + this.break+pt.length, this)
      }
      updateHeight(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          ht = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          Lt = arguments.length > 3 ? arguments[3] : void 0,
          {
            left: Rt,
            right: At
          } = this,
          bt = pt + Rt.length + this.break,
          Ut = null;
        return Lt && Lt.from <= pt + Rt.length && Lt.more ? Ut = Rt = Rt.updateHeight(tt, pt, ht, Lt) : Rt.updateHeight(tt, pt, ht), Lt && Lt.from <= bt + At.length && Lt.more ? Ut = At = At.updateHeight(tt, bt, ht, Lt) : At.updateHeight(tt, bt, ht), Ut ? this.balanced(Rt, At) : (this.height = this.left.height + this.right.height, this.outdated = !1, this)
      }
      toString() {
        return this.left + (this.break ? " " : "-") + this.right
      }
    }

    function SL(tt, pt) {
      let ht, Lt;
      null == tt[pt] && (ht = tt[pt - 1]) instanceof aL && (Lt = tt[pt + 1]) instanceof aL && tt.splice(pt - 1, 3, new aL(ht.length + 1 + Lt.length))
    }
    class JL {
      constructor(tt, pt) {
        this.pos = tt, this.oracle = pt, this.nodes = [], this.lineStart = -1, this.lineEnd = -1, this.covering = null, this.writtenTo = tt
      }
      get isCovered() {
        return this.covering && this.nodes[this.nodes.length - 1] == this.covering
      }
      span(tt, pt) {
        if (this.lineStart > -1) {
          let tt = Math.min(pt, this.lineEnd),
            ht = this.nodes[this.nodes.length - 1];
          ht instanceof zL ? ht.length += tt - this.pos : (tt > this.pos || !this.isCovered) && this.nodes.push(new zL(tt - this.pos, -1, 0)), this.writtenTo = tt, pt > tt && (this.nodes.push(null), this.writtenTo++, this.lineStart = -1)
        }
        this.pos = pt
      }
      point(tt, pt, ht) {
        if (tt < pt || ht.heightRelevant) {
          let Lt = ht.widget ? ht.widget.estimatedHeight : 0,
            Rt = ht.widget ? ht.widget.lineBreaks : 0;
          Lt < 0 && (Lt = this.oracle.lineHeight);
          let At = pt - tt;
          ht.block ? this.nRt(new cL(At, Lt, ht)) : (At || Rt || Lt >= 5) && this.addLineDeco(Lt, Rt, At)
        } else pt > tt && this.span(tt, pt);
        this.lineEnd > -1 && this.lineEnd < this.pos && (this.lineEnd = this.oracle.doc.lineAt(this.pos).to)
      }
      enterLine() {
        if (this.lineStart > -1) return;
        let {
          from: tt,
          to: pt
        } = this.oracle.doc.lineAt(this.pos);
        this.lineStart = tt, this.lineEnd = pt, this.writtenTo < tt && ((this.writtenTo < tt - 1 || null == this.nodes[this.nodes.length - 1]) && this.nodes.push(this.blankContent(this.writtenTo, tt - 1)), this.nodes.push(null)), this.pos > tt && this.nodes.push(new zL(this.pos - tt, -1, 0)), this.writtenTo = this.pos
      }
      blankContent(tt, pt) {
        let ht = new aL(pt - tt);
        return this.oracle.doc.lineAt(tt).to == pt && (ht.flags |= 4), ht
      }
      ensureLine() {
        this.enterLine();
        let tt = this.nodes.length ? this.nodes[this.nodes.length - 1] : null;
        if (tt instanceof zL) return tt;
        let pt = new zL(0, -1, 0);
        return this.nodes.push(pt), pt
      }
      nRt(tt) {
        this.enterLine();
        let pt = tt.deco;
        pt && pt.startSide > 0 && !this.isCovered && this.ensureLine(), this.nodes.push(tt), this.writtenTo = this.pos = this.pos + tt.length, pt && pt.endSide > 0 && (this.covering = tt)
      }
      addLineDeco(tt, pt, ht) {
        let Lt = this.ensureLine();
        Lt.length += ht, Lt.collapsed += ht, Lt.widgetHeight = Math.max(Lt.widgetHeight, tt), Lt.breaks += pt, this.writtenTo = this.pos = this.pos + ht
      }
      finish(tt) {
        let pt = 0 == this.nodes.length ? null : this.nodes[this.nodes.length - 1];
        !(this.lineStart > -1) || pt instanceof zL || this.isCovered ? (this.writtenTo < this.pos || null == pt) && this.nodes.push(this.blankContent(this.writtenTo, this.pos)) : this.nodes.push(new zL(0, -1, 0));
        let ht = tt;
        for (let Lt of this.nodes) Lt instanceof zL && Lt.updateHeight(this.oracle, ht), ht += Lt ? Lt.length : 1;
        return this.nodes
      }
      static build(tt, pt, ht, Rt) {
        let At = new JL(ht, tt);
        return Lt.B.spans(pt, ht, Rt, At, 0), At.finish(ht)
      }
    }
    class tR {
      constructor() {
        this.changes = []
      }
      compareRange() {}
      comparePoint(tt, pt, ht, Lt) {
        (tt < pt || ht && ht.heightRelevant || Lt && Lt.heightRelevant) && Ft(tt, pt, this.changes, 5)
      }
    }

    function pR(tt, pt) {
      let ht = tt.getBoundingClientRect(),
        Lt = tt.ownerDocument,
        Rt = Lt.defaultView || window,
        At = Math.max(0, ht.left),
        bt = Math.min(Rt.innerWidth, ht.right),
        Ut = Math.max(0, ht.top),
        Gt = Math.min(Rt.innerHeight, ht.bottom);
      for (let et = tt.parentNode; et && et != Lt.body;)
        if (1 == et.nodeType) {
          let pt = et,
            ht = window.getComputedStyle(pt);
          if ((pt.scrollHeight > pt.clientHeight || pt.scrollWidth > pt.clientWidth) && "visible" != ht.overflow) {
            let ht = pt.getBoundingClientRect();
            At = Math.max(At, ht.left), bt = Math.min(bt, ht.right), Ut = Math.max(Ut, ht.top), Gt = Math.min(et == tt.parentNode ? Rt.innerHeight : Gt, ht.bottom)
          }
          et = "absolute" == ht.position || "fixed" == ht.position ? pt.offsetParent : pt.parentNode
        } else {
          if (11 != et.nodeType) break;
          et = et.host
        } return {
        left: At - ht.left,
        right: Math.max(At, bt) - ht.left,
        top: Ut - (ht.top + pt),
        bottom: Math.max(Ut, Gt) - (ht.top + pt)
      }
    }

    function hR(tt, pt) {
      let ht = tt.getBoundingClientRect();
      return {
        left: 0,
        right: ht.right - ht.left,
        top: pt,
        bottom: ht.bottom - (ht.top + pt)
      }
    }
    class LR {
      constructor(tt, pt, ht, Lt) {
        this.from = tt, this.to = pt, this.size = ht, this.displaySize = Lt
      }
      static same(tt, pt) {
        if (tt.length != pt.length) return !1;
        for (let ht = 0; ht < tt.length; ht++) {
          let Lt = tt[ht],
            Rt = pt[ht];
          if (Lt.from != Rt.from || Lt.to != Rt.to || Lt.size != Rt.size) return !1
        }
        return !0
      }
      draw(tt, pt) {
        return dt.replace({
          widget: new RR(this.displaySize * (pt ? tt.scaleY : tt.scaleX), pt)
        }).range(this.from, this.to)
      }
    }
    class RR extends Xt {
      constructor(tt, pt) {
        super(), this.size = tt, this.vertical = pt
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
    class AR {
      constructor(tt, pt) {
        this.view = tt, this.state = pt, this.pixelViewport = {
          left: 0,
          right: window.innerWidth,
          top: 0,
          bottom: 0
        }, this.inView = !0, this.paddingTop = 0, this.paddingBottom = 0, this.contentDOMWidth = 0, this.contentDOMHeight = 0, this.editorHeight = 0, this.editorWidth = 0, this.scaleX = 1, this.scaleY = 1, this.scrollOffset = 0, this.scrolledToBottom = !1, this.scrollAnchorPos = 0, this.scrollAnchorHeight = -1, this.scaler = eR, this.scrollTarget = null, this.printing = !1, this.mustMeasureContent = !0, this.defaultTextDirection = kp.LTR, this.KLt = [], this.mustEnforceCursorAssoc = !1;
        let ht = pt.facet(ph).some((tt => "function" != typeof tt && "cm-lineWrapping" == tt.class));
        this.heightOracle = new vL(ht), this.stateDeco = kR(pt), this.heightMap = xL.empty().applyChanges(this.stateDeco, Lt.O.empty, this.heightOracle.setDoc(pt.doc), [new mh(0, 0, 0, pt.doc.length)]);
        for (let Lt = 0; Lt < 2 && (this.viewport = this.getViewport(0, null), this.updateForViewport()); Lt++);
        this.updateViewportLines(), this.lineGaps = this.ensureLineGaps([]), this.lineGapDeco = dt.set(this.lineGaps.map((tt => tt.draw(this, !1)))), this.scrollParent = tt.scrollDOM, this.computeVisibleRanges()
      }
      updateForViewport() {
        let tt = [this.viewport],
          {
            main: pt
          } = this.state.selection;
        for (let ht = 0; ht <= 1; ht++) {
          let Lt = ht ? pt.head : pt.anchor;
          if (!tt.some((tt => {
              let {
                from: pt,
                to: ht
              } = tt;
              return Lt >= pt && Lt <= ht
            }))) {
            let {
              from: pt,
              to: ht
            } = this.lineBlockAt(Lt);
            tt.push(new bR(pt, ht))
          }
        }
        return this.viewports = tt.sort(((tt, pt) => tt.from - pt.from)), this.updateScaler()
      }
      updateScaler() {
        let tt = this.scaler;
        return this.scaler = this.heightMap.height <= 7e6 ? eR : new mR(this.heightOracle, this.heightMap, this.viewports), tt.eq(this.scaler) ? 0 : 2
      }
      updateViewportLines() {
        this.viewportLines = [], this.heightMap.forEachLine(this.viewport.from, this.viewport.to, this.heightOracle.setDoc(this.state.doc), 0, 0, (tt => {
          this.viewportLines.push(TR(tt, this.scaler))
        }))
      }
      update(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.state = tt.state;
        let ht = this.stateDeco;
        this.stateDeco = kR(this.state);
        let Rt = tt.changedRanges,
          At = mh.extendWithRanges(Rt, function(tt, pt, ht) {
            let Rt = new tR;
            return Lt.B.compare(tt, pt, ht, Rt, 0), Rt.changes
          }(ht, this.stateDeco, tt ? tt.changes : Lt.ChangeSet.empty(this.state.doc.length))),
          bt = this.heightMap.height,
          Ut = this.scrolledToBottom ? null : this.scrollAnchorAt(this.scrollOffset);
        nL(), this.heightMap = this.heightMap.applyChanges(this.stateDeco, tt.startState.doc, this.heightOracle.setDoc(this.state.doc), At), (this.heightMap.height != bt || FL) && (tt.flags |= 2), Ut ? (this.scrollAnchorPos = tt.changes.mapPos(Ut.from, -1), this.scrollAnchorHeight = Ut.top) : (this.scrollAnchorPos = -1, this.scrollAnchorHeight = bt);
        let Gt = At.length ? this.mapViewport(this.viewport, tt.changes) : this.viewport;
        (pt && (pt.range.head < Gt.from || pt.range.head > Gt.to) || !this.viewportIsAppropriate(Gt)) && (Gt = this.getViewport(0, pt));
        let et = Gt.from != this.viewport.from || Gt.to != this.viewport.to;
        this.viewport = Gt, tt.flags |= this.updateForViewport(), (et || !tt.changes.empty || 2 & tt.flags) && this.updateViewportLines(), (this.lineGaps.length || this.viewport.to - this.viewport.from > 4e3) && this.updateLineGaps(this.ensureLineGaps(this.mapLineGaps(this.lineGaps, tt.changes))), tt.flags |= this.computeVisibleRanges(tt.changes), pt && (this.scrollTarget = pt), !this.mustEnforceCursorAssoc && (tt.selectionSet || tt.focusChanged) && tt.view.lineWrapping && tt.state.selection.main.empty && tt.state.selection.main.assoc && !tt.state.facet(Np) && (this.mustEnforceCursorAssoc = !0)
      }
      measure() {
        let {
          view: tt
        } = this, pt = tt.contentDOM, ht = window.getComputedStyle(pt), Rt = this.heightOracle, At = ht.whiteSpace;
        this.defaultTextDirection = "rtl" == ht.direction ? kp.RTL : kp.LTR;
        let bt = this.heightOracle.mustRefreshForWrapping(At) || "refresh" === this.mustMeasureContent,
          Ut = pt.getBoundingClientRect(),
          Gt = bt || this.mustMeasureContent || this.contentDOMHeight != Ut.height;
        this.contentDOMHeight = Ut.height, this.mustMeasureContent = !1;
        let et = 0,
          kt = 0;
        if (Ut.width && Ut.height) {
          let {
            scaleX: tt,
            scaleY: ht
          } = St(pt, Ut);
          (tt > .005 && Math.abs(this.scaleX - tt) > .005 || ht > .005 && Math.abs(this.scaleY - ht) > .005) && (this.scaleX = tt, this.scaleY = ht, et |= 16, bt = Gt = !0)
        }
        let mt = (parseInt(ht.paddingTop) || 0) * this.scaleY,
          Tt = (parseInt(ht.paddingBottom) || 0) * this.scaleY;
        this.paddingTop == mt && this.paddingBottom == Tt || (this.paddingTop = mt, this.paddingBottom = Tt, et |= 18), this.editorWidth != tt.scrollDOM.clientWidth && (Rt.lineWrapping && (Gt = !0), this.editorWidth = tt.scrollDOM.clientWidth, et |= 16);
        let Ot = Jt(this.view.contentDOM, !1).y;
        Ot != this.scrollParent && (this.scrollParent = Ot, this.scrollAnchorHeight = -1, this.scrollOffset = 0);
        let rt = this.getScrollOffset();
        this.scrollOffset != rt && (this.scrollAnchorHeight = -1, this.scrollOffset = rt), this.scrolledToBottom = bp(this.scrollParent || tt.win);
        let ft = (this.printing ? hR : pR)(pt, this.paddingTop),
          Kt = ft.top - this.pixelViewport.top,
          it = ft.bottom - this.pixelViewport.bottom;
        this.pixelViewport = ft;
        let qt = this.pixelViewport.bottom > this.pixelViewport.top && this.pixelViewport.right > this.pixelViewport.left;
        if (qt != this.inView && (this.inView = qt, qt && (Gt = !0)), !this.inView && !this.scrollTarget && ! function(tt) {
            let pt = tt.getBoundingClientRect(),
              ht = tt.ownerDocument.defaultView || window;
            return pt.left < ht.innerWidth && pt.right > 0 && pt.top < ht.innerHeight && pt.bottom > 0
          }(tt.dom)) return 0;
        let ot = Ut.width;
        if (this.contentDOMWidth == ot && this.editorHeight == tt.scrollDOM.clientHeight || (this.contentDOMWidth = Ut.width, this.editorHeight = tt.scrollDOM.clientHeight, et |= 16), Gt) {
          let pt = tt.docView.measureVisibleLineHeights(this.viewport);
          if (Rt.mustRefreshForHeights(pt) && (bt = !0), bt || Rt.lineWrapping && Math.abs(ot - this.contentDOMWidth) > Rt.charWidth) {
            let {
              lineHeight: ht,
              charWidth: Lt,
              textHeight: Ut
            } = tt.docView.measureTextSize();
            bt = ht > 0 && Rt.refresh(At, ht, Lt, Ut, Math.max(5, ot / Lt), pt), bt && (tt.docView.minWidth = 0, et |= 16)
          }
          Kt > 0 && it > 0 ? kt = Math.max(Kt, it) : Kt < 0 && it < 0 && (kt = Math.min(Kt, it)), nL();
          for (let ht of this.viewports) {
            let At = ht.from == this.viewport.from ? pt : tt.docView.measureVisibleLineHeights(ht);
            this.heightMap = (bt ? xL.empty().applyChanges(this.stateDeco, Lt.O.empty, this.heightOracle, [new mh(0, 0, 0, tt.state.doc.length)]) : this.heightMap).updateHeight(Rt, 0, bt, new ZL(ht.from, At))
          }
          FL && (et |= 2)
        }
        let It = !this.viewportIsAppropriate(this.viewport, kt) || this.scrollTarget && (this.scrollTarget.range.head < this.viewport.from || this.scrollTarget.range.head > this.viewport.to);
        return It && (2 & et && (et |= this.updateScaler()), this.viewport = this.getViewport(kt, this.scrollTarget), et |= this.updateForViewport()), (2 & et || It) && this.updateViewportLines(), (this.lineGaps.length || this.viewport.to - this.viewport.from > 4e3) && this.updateLineGaps(this.ensureLineGaps(bt ? [] : this.lineGaps, tt)), et |= this.computeVisibleRanges(), this.mustEnforceCursorAssoc && (this.mustEnforceCursorAssoc = !1, tt.docView.enforceCursorAssoc()), et
      }
      get visibleTop() {
        return this.scaler.fromDOM(this.pixelViewport.top)
      }
      get visibleBottom() {
        return this.scaler.fromDOM(this.pixelViewport.bottom)
      }
      getViewport(tt, pt) {
        let ht = .5 - Math.max(-.5, Math.min(.5, tt / 1e3 / 2)),
          Lt = this.heightMap,
          Rt = this.heightOracle,
          {
            visibleTop: At,
            visibleBottom: bt
          } = this,
          Ut = new bR(Lt.lineAt(At - 1e3 * ht, NL.ByHeight, Rt, 0, 0).from, Lt.lineAt(bt + 1e3 * (1 - ht), NL.ByHeight, Rt, 0, 0).to);
        if (pt) {
          let {
            head: tt
          } = pt.range;
          if (tt < Ut.from || tt > Ut.to) {
            let ht, At = Math.min(this.editorHeight, this.pixelViewport.bottom - this.pixelViewport.top),
              bt = Lt.lineAt(tt, NL.ByPos, Rt, 0, 0);
            ht = "center" == pt.y ? (bt.top + bt.bottom) / 2 - At / 2 : "start" == pt.y || "nearest" == pt.y && tt < Ut.from ? bt.top : bt.bottom - At, Ut = new bR(Lt.lineAt(ht - 500, NL.ByHeight, Rt, 0, 0).from, Lt.lineAt(ht + At + 500, NL.ByHeight, Rt, 0, 0).to)
          }
        }
        return Ut
      }
      mapViewport(tt, pt) {
        let ht = pt.mapPos(tt.from, -1),
          Lt = pt.mapPos(tt.to, 1);
        return new bR(this.heightMap.lineAt(ht, NL.ByPos, this.heightOracle, 0, 0).from, this.heightMap.lineAt(Lt, NL.ByPos, this.heightOracle, 0, 0).to)
      }
      viewportIsAppropriate(tt) {
        let {
          from: pt,
          to: ht
        } = tt, Lt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (!this.inView) return !0;
        let {
          top: Rt
        } = this.heightMap.lineAt(pt, NL.ByPos, this.heightOracle, 0, 0), {
          bottom: At
        } = this.heightMap.lineAt(ht, NL.ByPos, this.heightOracle, 0, 0), {
          visibleTop: bt,
          visibleBottom: Ut
        } = this;
        return (0 == pt || Rt <= bt - Math.max(10, Math.min(-Lt, 250))) && (ht == this.state.doc.length || At >= Ut + Math.max(10, Math.min(Lt, 250))) && Rt > bt - 2e3 && At < Ut + 2e3
      }
      mapLineGaps(tt, pt) {
        if (!tt.length || pt.empty) return tt;
        let ht = [];
        for (let Lt of tt) pt.touchesRange(Lt.from, Lt.to) || ht.push(new LR(pt.mapPos(Lt.from), pt.mapPos(Lt.to), Lt.size, Lt.displaySize));
        return ht
      }
      ensureLineGaps(tt, pt) {
        let ht = this.heightOracle.lineWrapping,
          Rt = ht ? 1e4 : 2e3,
          At = Rt >> 1,
          bt = Rt << 1;
        if (this.defaultTextDirection != kp.LTR && !ht) return [];
        let Ut = [],
          Gt = (Rt, bt, et, kt) => {
            if (bt - Rt < At) return;
            let mt = this.state.selection.main,
              Tt = [mt.from];
            mt.empty || Tt.push(mt.to);
            for (let tt of Tt)
              if (tt > Rt && tt < bt) return Gt(Rt, tt - 10, et, kt), void Gt(tt + 10, bt, et, kt);
            let Ot = function(tt, pt) {
              for (let ht of tt)
                if (pt(ht)) return ht;
              return
            }(tt, (tt => tt.from >= et.from && tt.to <= et.to && Math.abs(tt.from - Rt) < At && Math.abs(tt.to - bt) < At && !Tt.some((pt => tt.from < pt && tt.to > pt))));
            if (!Ot) {
              if (bt < et.to && pt && ht && pt.KLt.some((tt => tt.from <= bt && tt.to >= bt))) {
                let tt = pt.moveToLineBoundary(Lt.n.cursor(bt), !1, !0).head;
                tt > Rt && (bt = tt)
              }
              let tt = this.gapSize(et, Rt, bt, kt);
              Ot = new LR(Rt, bt, tt, ht || tt < 2e6 ? tt : 2e6)
            }
            Ut.push(Ot)
          },
          et = pt => {
            if (pt.length < bt || pt.type != st.Text) return;
            let At = function(tt, pt, ht) {
              let Rt = [],
                At = tt,
                bt = 0;
              Lt.B.spans(ht, tt, pt, {
                span() {},
                point(tt, pt) {
                  tt > At && (Rt.push({
                    from: At,
                    to: tt
                  }), bt += tt - At), At = pt
                }
              }, 20), At < pt && (Rt.push({
                from: At,
                to: pt
              }), bt += pt - At);
              return {
                total: bt,
                CK: Rt
              }
            }(pt.from, pt.to, this.stateDeco);
            if (At.total < bt) return;
            let Ut, et, kt = this.scrollTarget ? this.scrollTarget.range.head : null;
            if (ht) {
              let tt, ht, Lt = Rt / this.heightOracle.lineLength * this.heightOracle.lineHeight;
              if (null != kt) {
                let Rt = GR(At, kt),
                  bt = ((this.visibleBottom - this.visibleTop) / 2 + Lt) / pt.height;
                tt = Rt - bt, ht = Rt + bt
              } else tt = (this.visibleTop - pt.top - Lt) / pt.height, ht = (this.visibleBottom - pt.top + Lt) / pt.height;
              Ut = UR(At, tt), et = UR(At, ht)
            } else {
              let ht = At.total * this.heightOracle.charWidth,
                Lt = Rt * this.heightOracle.charWidth,
                bt = 0;
              if (ht > 2e6)
                for (let Rt of tt) Rt.from >= pt.from && Rt.from < pt.to && Rt.size != Rt.displaySize && Rt.from * this.heightOracle.charWidth + bt < this.pixelViewport.left && (bt = Rt.size - Rt.displaySize);
              let Gt, mt, Tt = this.pixelViewport.left + bt,
                Ot = this.pixelViewport.right + bt;
              if (null != kt) {
                let tt = GR(At, kt),
                  pt = ((Ot - Tt) / 2 + Lt) / ht;
                Gt = tt - pt, mt = tt + pt
              } else Gt = (Tt - Lt) / ht, mt = (Ot + Lt) / ht;
              Ut = UR(At, Gt), et = UR(At, mt)
            }
            Ut > pt.from && Gt(pt.from, Ut, pt, At), et < pt.to && Gt(et, pt.to, pt, At)
          };
        for (let Lt of this.viewportLines) Array.isArray(Lt.type) ? Lt.type.forEach(et) : et(Lt);
        return Ut
      }
      gapSize(tt, pt, ht, Lt) {
        let Rt = GR(Lt, ht) - GR(Lt, pt);
        return this.heightOracle.lineWrapping ? tt.height * Rt : Lt.total * this.heightOracle.charWidth * Rt
      }
      updateLineGaps(tt) {
        LR.same(tt, this.lineGaps) || (this.lineGaps = tt, this.lineGapDeco = dt.set(tt.map((tt => tt.draw(this, this.heightOracle.lineWrapping)))))
      }
      computeVisibleRanges(tt) {
        let pt = this.stateDeco;
        this.lineGaps.length && (pt = pt.concat(this.lineGapDeco));
        let ht = [];
        Lt.B.spans(pt, this.viewport.from, this.viewport.to, {
          span(tt, pt) {
            ht.push({
              from: tt,
              to: pt
            })
          },
          point() {}
        }, 20);
        let Rt = 0;
        if (ht.length != this.KLt.length) Rt = 12;
        else
          for (let Lt = 0; Lt < ht.length && !(8 & Rt); Lt++) {
            let pt = this.KLt[Lt],
              At = ht[Lt];
            pt.from == At.from && pt.to == At.to || (Rt |= 4, tt && tt.mapPos(pt.from, -1) == At.from && tt.mapPos(pt.to, 1) == At.to || (Rt |= 8))
          }
        return this.KLt = ht, Rt
      }
      lineBlockAt(tt) {
        return tt >= this.viewport.from && tt <= this.viewport.to && this.viewportLines.find((pt => pt.from <= tt && pt.to >= tt)) || TR(this.heightMap.lineAt(tt, NL.ByPos, this.heightOracle, 0, 0), this.scaler)
      }
      lineBlockAtHeight(tt) {
        return tt >= this.viewportLines[0].top && tt <= this.viewportLines[this.viewportLines.length - 1].bottom && this.viewportLines.find((pt => pt.top <= tt && pt.bottom >= tt)) || TR(this.heightMap.lineAt(this.scaler.fromDOM(tt), NL.ByHeight, this.heightOracle, 0, 0), this.scaler)
      }
      getScrollOffset() {
        return (this.scrollParent == this.view.scrollDOM ? this.scrollParent.scrollTop : (this.scrollParent ? this.scrollParent.getBoundingClientRect().top : 0) - this.view.contentDOM.getBoundingClientRect().top) * this.scaleY
      }
      scrollAnchorAt(tt) {
        let pt = this.lineBlockAtHeight(tt + 8);
        return pt.from >= this.viewport.from || this.viewportLines[0].top - tt > 200 ? pt : this.viewportLines[0]
      }
      elementAtHeight(tt) {
        return TR(this.heightMap.blockAt(this.scaler.fromDOM(tt), this.heightOracle, 0, 0), this.scaler)
      }
      get docHeight() {
        return this.scaler.toDOM(this.heightMap.height)
      }
      get contentHeight() {
        return this.docHeight + this.paddingTop + this.paddingBottom
      }
    }
    class bR {
      constructor(tt, pt) {
        this.from = tt, this.to = pt
      }
    }

    function UR(tt, pt) {
      let {
        total: ht,
        CK: Lt
      } = tt;
      if (pt <= 0) return Lt[0].from;
      if (pt >= 1) return Lt[Lt.length - 1].to;
      let Rt = Math.floor(ht * pt);
      for (let At = 0;; At++) {
        let {
          from: tt,
          to: pt
        } = Lt[At], ht = pt - tt;
        if (Rt <= ht) return tt + Rt;
        Rt -= ht
      }
    }

    function GR(tt, pt) {
      let ht = 0;
      for (let {
          from: Lt,
          to: Rt
        }
        of tt.CK) {
        if (pt <= Rt) {
          ht += pt - Lt;
          break
        }
        ht += Rt - Lt
      }
      return ht / tt.total
    }
    const eR = {
      toDOM: tt => tt,
      fromDOM: tt => tt,
      scale: 1,
      eq(tt) {
        return tt == this
      }
    };

    function kR(tt) {
      let pt = tt.facet(hh).filter((tt => "function" != typeof tt)),
        ht = tt.facet(Rh).filter((tt => "function" != typeof tt));
      return ht.length && pt.push(Lt.B.join(ht)), pt
    }
    class mR {
      constructor(tt, pt, ht) {
        let Lt = 0,
          Rt = 0,
          At = 0;
        this.viewports = ht.map((ht => {
          let {
            from: Rt,
            to: At
          } = ht, bt = pt.lineAt(Rt, NL.ByPos, tt, 0, 0).top, Ut = pt.lineAt(At, NL.ByPos, tt, 0, 0).bottom;
          return Lt += Ut - bt, {
            from: Rt,
            to: At,
            top: bt,
            bottom: Ut,
            domTop: 0,
            domBottom: 0
          }
        })), this.scale = (7e6 - Lt) / (pt.height - Lt);
        for (let bt of this.viewports) bt.domTop = At + (bt.top - Rt) * this.scale, At = bt.domBottom = bt.domTop + (bt.bottom - bt.top), Rt = bt.bottom
      }
      toDOM(tt) {
        for (let pt = 0, ht = 0, Lt = 0;; pt++) {
          let Rt = pt < this.viewports.length ? this.viewports[pt] : null;
          if (!Rt || tt < Rt.top) return Lt + (tt - ht) * this.scale;
          if (tt <= Rt.bottom) return Rt.domTop + (tt - Rt.top);
          ht = Rt.bottom, Lt = Rt.domBottom
        }
      }
      fromDOM(tt) {
        for (let pt = 0, ht = 0, Lt = 0;; pt++) {
          let Rt = pt < this.viewports.length ? this.viewports[pt] : null;
          if (!Rt || tt < Rt.domTop) return ht + (tt - Lt) / this.scale;
          if (tt <= Rt.domBottom) return Rt.top + (tt - Rt.domTop);
          ht = Rt.bottom, Lt = Rt.domBottom
        }
      }
      eq(tt) {
        return tt instanceof mR && (this.scale == tt.scale && this.viewports.length == tt.viewports.length && this.viewports.every(((pt, ht) => pt.from == tt.viewports[ht].from && pt.to == tt.viewports[ht].to)))
      }
    }

    function TR(tt, pt) {
      if (1 == pt.scale) return tt;
      let ht = pt.toDOM(tt.top),
        Lt = pt.toDOM(tt.bottom);
      return new yL(tt.from, tt.length, ht, Lt - ht, Array.isArray(tt._content) ? tt._content.map((tt => TR(tt, pt))) : tt._content)
    }
    const OR = Lt.r.define({
        combine: tt => tt.join(" ")
      }),
      rR = Lt.r.define({
        combine: tt => tt.indexOf(!0) > -1
      }),
      fR = Rt.b.newName(),
      KR = Rt.b.newName(),
      iR = Rt.b.newName(),
      qR = {
        "&light": "." + KR,
        "&dark": "." + iR
      };

    function oR(tt, pt, ht) {
      return new Rt.b(pt, {
        finish: pt => /&/.test(pt) ? pt.replace(/&\w*/, (pt => {
          if ("&" == pt) return tt;
          if (!ht || !ht[pt]) throw new RangeError(`Unsupported selector: ${pt}`);
          return ht[pt]
        })) : tt + " " + pt
      })
    }
    const IR = oR("." + fR, {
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
      }, qR),
      QR = {
        childList: !0,
        characterData: !0,
        subtree: !0,
        attributes: !0,
        characterDataOldValue: !0
      },
      YR = Bt.ie && Bt.ie_version <= 11;
    class BR {
      constructor(tt) {
        this.view = tt, this.active = !1, this.editContext = null, this.selectionRange = new tp, this.selectionChanged = !1, this.delayedFlush = -1, this.resizeTimeout = -1, this.queue = [], this.delayedAndroidKey = null, this.flushingAndroidKey = -1, this.lastChange = 0, this.scrollTargets = [], this.intersection = null, this.resizeScroll = null, this.intersecting = !1, this.gapIntersection = null, this.gaps = [], this.printQuery = null, this.parentCheck = -1, this.dom = tt.contentDOM, this.observer = new MutationObserver((pt => {
          for (let tt of pt) this.queue.push(tt);
          (Bt.ie && Bt.ie_version <= 11 || Bt.ios && tt.composing) && pt.some((tt => "childList" == tt.type && tt.removedNodes.length || "characterData" == tt.type && tt.oldValue.length > tt.target.nodeValue.length)) ? this.flushSoon() : this.flush()
        })), !window.EditContext || !Bt.android || !1 === tt.constructor.EDIT_CONTEXT || Bt.chrome && Bt.chrome_version < 126 || (this.editContext = new CR(tt), tt.state.facet(zp) && (tt.contentDOM.editContext = this.editContext.editContext)), YR && (this.onCharData = tt => {
          this.queue.push({
            target: tt.target,
            type: "characterData",
            oldValue: tt.prevValue
          }), this.flushSoon()
        }), this.onSelectionChange = this.onSelectionChange.bind(this), this.FY = this.FY.bind(this), this.onPrint = this.onPrint.bind(this), this.onScroll = this.onScroll.bind(this), window.matchMedia && (this.printQuery = window.matchMedia("print")), "function" == typeof ResizeObserver && (this.resizeScroll = new ResizeObserver((() => {
          var tt;
          (null === (tt = this.view.docView) || void 0 === tt ? void 0 : tt.lastUpdate) < Date.now() - 75 && this.FY()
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
      FY() {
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
        if (this.gapIntersection && (tt.length != this.gaps.length || this.gaps.some(((pt, ht) => pt != tt[ht])))) {
          this.gapIntersection.disconnect();
          for (let pt of tt) this.gapIntersection.observe(pt);
          this.gaps = tt
        }
      }
      onSelectionChange(tt) {
        let pt = this.selectionChanged;
        if (!this.readSelectionRange() || this.delayedAndroidKey) return;
        let {
          view: ht
        } = this, Lt = this.selectionRange;
        if (ht.state.facet(zp) ? ht.root.activeElement != this.dom : !yt(this.dom, Lt)) return;
        let Rt = Lt.anchorNode && ht.docView.tile.nearest(Lt.anchorNode);
        Rt && Rt.isWidget() && Rt.widget.ignoreEvent(tt) ? pt || (this.selectionChanged = !1) : (Bt.ie && Bt.ie_version <= 11 || Bt.android && Bt.chrome) && !ht.state.selection.main.empty && Lt.focusNode && wt(Lt.focusNode, Lt.focusOffset, Lt.anchorNode, Lt.anchorOffset) ? this.flushSoon() : this.flush(!1)
      }
      readSelectionRange() {
        let {
          view: tt
        } = this, pt = vt(tt.root);
        if (!pt) return !1;
        let ht = Bt.safari && 11 == tt.root.nodeType && tt.root.activeElement == this.dom && function(tt, pt) {
          if (pt.getComposedRanges) {
            let ht = pt.getComposedRanges(tt.root)[0];
            if (ht) return MR(tt, ht)
          }
          let ht = null;

          function Lt(tt) {
            tt.preventDefault(), tt.stopImmediatePropagation(), ht = tt.getTargetRanges()[0]
          }
          return tt.contentDOM.addEventListener("beforeinput", Lt, !0), tt.dom.ownerDocument.execCommand("indent"), tt.contentDOM.removeEventListener("beforeinput", Lt, !0), ht ? MR(tt, ht) : null
        }(this.view, pt) || pt;
        if (!ht || this.selectionRange.eq(ht)) return !1;
        let Lt = yt(this.dom, ht);
        return Lt && !this.selectionChanged && tt.inputState.lastFocusTime > Date.now() - 200 && tt.inputState.lastTouchTime < Date.now() - 300 && function(tt, pt) {
          let ht = pt.focusNode,
            Lt = pt.focusOffset;
          if (!ht || pt.anchorNode != ht || pt.anchorOffset != Lt) return !1;
          for (Lt = Math.min(Lt, ct(ht));;)
            if (Lt) {
              if (1 != ht.nodeType) return !1;
              let tt = ht.childNodes[Lt - 1];
              "false" == tt.contentEditable ? Lt-- : (ht = tt, Lt = ct(ht))
            } else {
              if (ht == tt) return !0;
              Lt = xt(ht), ht = ht.parentNode
            }
        }(this.dom, ht) ? (this.view.inputState.lastFocusTime = 0, tt.docView.updateSelection(), !1) : (this.selectionRange.setRange(ht), Lt && (this.selectionChanged = !0), !0)
      }
      setSelectionRange(tt, pt) {
        this.selectionRange.set(tt.node, tt.offset, pt.node, pt.offset), this.selectionChanged = !1
      }
      clearSelectionRange() {
        this.selectionRange.set(null, 0, null, 0)
      }
      listenForScroll() {
        this.parentCheck = -1;
        let tt = 0,
          pt = null;
        for (let ht = this.dom; ht;)
          if (1 == ht.nodeType) !pt && tt < this.scrollTargets.length && this.scrollTargets[tt] == ht ? tt++ : pt || (pt = this.scrollTargets.slice(0, tt)), pt && pt.push(ht), ht = ht.assignedSlot || ht.parentNode;
          else {
            if (11 != ht.nodeType) break;
            ht = ht.host
          } if (tt < this.scrollTargets.length && !pt && (pt = this.scrollTargets.slice(0, tt)), pt) {
          for (let tt of this.scrollTargets) tt.removeEventListener("scroll", this.onScroll);
          for (let tt of this.scrollTargets = pt) tt.addEventListener("scroll", this.onScroll)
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
        this.active || (this.observer.observe(this.dom, QR), YR && this.dom.addEventListener("DOMCharacterDataModified", this.onCharData), this.active = !0)
      }
      stop() {
        this.active && (this.active = !1, this.observer.disconnect(), YR && this.dom.removeEventListener("DOMCharacterDataModified", this.onCharData))
      }
      clear() {
        this.processRecords(), this.queue.length = 0, this.selectionChanged = !1
      }
      delayAndroidKey(tt, pt) {
        var ht;
        if (!this.delayedAndroidKey) {
          let tt = () => {
            let tt = this.delayedAndroidKey;
            if (tt) {
              this.clearDelayedAndroidKey(), this.view.inputState.lastKeyCode = tt.keyCode, this.view.inputState.lastKeyTime = Date.now(), !this.flush() && tt.force && Ap(this.dom, tt.key, tt.keyCode)
            }
          };
          this.flushingAndroidKey = this.view.win.requestAnimationFrame(tt)
        }
        this.delayedAndroidKey && "Enter" != tt || (this.delayedAndroidKey = {
          key: tt,
          keyCode: pt,
          force: this.lastChange < Date.now() - 50 || !!(null === (ht = this.delayedAndroidKey) || void 0 === ht ? void 0 : ht.force)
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
        let pt = -1,
          ht = -1,
          Lt = !1;
        for (let Rt of tt) {
          let tt = this.readMutation(Rt);
          tt && (tt.typeOver && (Lt = !0), -1 == pt ? ({
            from: pt,
            to: ht
          } = tt) : (pt = Math.min(tt.from, pt), ht = Math.max(tt.to, ht)))
        }
        return {
          from: pt,
          to: ht,
          typeOver: Lt
        }
      }
      readChange() {
        let {
          from: tt,
          to: pt,
          typeOver: ht
        } = this.processRecords(), Lt = this.selectionChanged && yt(this.dom, this.selectionRange);
        if (tt < 0 && !Lt) return null;
        tt > -1 && (this.lastChange = Date.now()), this.view.inputState.lastFocusTime = 0, this.selectionChanged = !1;
        let Rt = new RL(this.view, tt, pt, ht);
        return this.view.docView.domChanged = {
          newSel: Rt.newSel ? Rt.newSel.main : null
        }, Rt
      }
      flush() {
        let tt = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        if (this.delayedFlush >= 0 || this.delayedAndroidKey) return !1;
        tt && this.readSelectionRange();
        let pt = this.readChange();
        if (!pt) return this.view.requestMeasure(), !1;
        let ht = this.view.state,
          Lt = bL(this.view, pt);
        return this.view.state == ht && (pt.domChanged || pt.newSel && !eL(this.view.state.selection, pt.newSel.main)) && this.view.update([]), Lt
      }
      readMutation(tt) {
        let pt = this.view.docView.tile.nearest(tt.target);
        if (!pt || pt.isWidget()) return null;
        if (pt.markDirty("attributes" == tt.type), "childList" == tt.type) {
          let ht = DR(pt, tt.previousSibling || tt.target.previousSibling, -1),
            Lt = DR(pt, tt.nextSibling || tt.target.nextSibling, 1);
          return {
            from: ht ? pt.posAfter(ht) : pt.posAtStart,
            to: Lt ? pt.posBefore(Lt) : pt.posAtEnd,
            typeOver: !1
          }
        }
        return "characterData" == tt.type ? {
          from: pt.posAtStart,
          to: pt.posAtEnd,
          typeOver: tt.target.nodeValue == tt.oldValue
        } : null
      }
      setWindow(tt) {
        tt != this.win && (this.removeWindowListeners(this.win), this.win = tt, this.addWindowListeners(this.win))
      }
      addWindowListeners(tt) {
        tt.addEventListener("resize", this.FY), this.printQuery ? this.printQuery.addEventListener ? this.printQuery.addEventListener("change", this.onPrint) : this.printQuery.addListener(this.onPrint) : tt.addEventListener("beforeprint", this.onPrint), tt.addEventListener("scroll", this.onScroll), tt.document.addEventListener("selectionchange", this.onSelectionChange)
      }
      removeWindowListeners(tt) {
        tt.removeEventListener("scroll", this.onScroll), tt.removeEventListener("resize", this.FY), this.printQuery ? this.printQuery.removeEventListener ? this.printQuery.removeEventListener("change", this.onPrint) : this.printQuery.removeListener(this.onPrint) : tt.removeEventListener("beforeprint", this.onPrint), tt.document.removeEventListener("selectionchange", this.onSelectionChange)
      }
      update(tt) {
        this.editContext && (this.editContext.update(tt), tt.startState.facet(zp) != tt.state.facet(zp) && (tt.view.contentDOM.editContext = tt.state.facet(zp) ? this.editContext.editContext : null))
      }
      destroy() {
        var tt, pt, ht;
        this.stop(), null === (tt = this.intersection) || void 0 === tt || tt.disconnect(), null === (pt = this.gapIntersection) || void 0 === pt || pt.disconnect(), null === (ht = this.resizeScroll) || void 0 === ht || ht.disconnect();
        for (let Lt of this.scrollTargets) Lt.removeEventListener("scroll", this.onScroll);
        this.removeWindowListeners(this.win), clearTimeout(this.parentCheck), clearTimeout(this.resizeTimeout), this.win.cancelAnimationFrame(this.delayedFlush), this.win.cancelAnimationFrame(this.flushingAndroidKey), this.editContext && (this.view.contentDOM.editContext = null, this.editContext.destroy())
      }
    }

    function DR(tt, pt, ht) {
      for (; pt;) {
        let Lt = rh.get(pt);
        if (Lt && Lt.parent == tt) return Lt;
        let Rt = pt.parentNode;
        pt = Rt != tt.dom ? Rt : ht > 0 ? pt.nextSibling : pt.previousSibling
      }
      return null
    }

    function MR(tt, pt) {
      let ht = pt.startContainer,
        Lt = pt.startOffset,
        Rt = pt.endContainer,
        At = pt.endOffset,
        bt = tt.docView.domAtPos(tt.state.selection.main.anchor, 1);
      return wt(bt.node, bt.offset, Rt, At) && ([ht, Lt, Rt, At] = [Rt, At, ht, Lt]), {
        anchorNode: ht,
        anchorOffset: Lt,
        focusNode: Rt,
        focusOffset: At
      }
    }
    class CR {
      constructor(tt) {
        this.from = 0, this.to = 0, this.pendingContextChange = null, this.handlers = Object.create(null), this.composing = null, this.resetRange(tt.state);
        let pt = this.editContext = new window.EditContext({
          text: tt.state.doc.sliceString(this.from, this.to),
          selectionStart: this.toContextPos(Math.max(this.from, Math.min(this.to, tt.state.selection.main.anchor))),
          selectionEnd: this.toContextPos(tt.state.selection.main.head)
        });
        this.handlers.textupdate = ht => {
          let Rt = tt.state.selection.main,
            {
              anchor: At,
              head: bt
            } = Rt,
            Ut = this.toEditorPos(ht.updateRangeStart),
            Gt = this.toEditorPos(ht.updateRangeEnd);
          tt.inputState.composing >= 0 && !this.composing && (this.composing = {
            contextBase: ht.updateRangeStart,
            editorBase: Ut,
            drifted: !1
          });
          let et = Gt - Ut > ht.text.length;
          Ut == this.from && At < this.from ? Ut = At : Gt == this.to && At > this.to && (Gt = At);
          let kt = GL(tt.state.sliceDoc(Ut, Gt), ht.text, (et ? Rt.from : Rt.to) - Ut, et ? "end" : null);
          if (!kt) {
            let pt = Lt.n.single(this.toEditorPos(ht.selectionStart), this.toEditorPos(ht.selectionEnd));
            return void(eL(pt, Rt) || tt.dispatch({
              selection: pt,
              userEvent: "select"
            }))
          }
          let mt = {
            from: kt.from + Ut,
            to: kt.toA + Ut,
            insert: Lt.O.of(ht.text.slice(kt.from, kt.toB).split("\n"))
          };
          if ((Bt.mac || Bt.android) && mt.from == bt - 1 && /^\. ?$/.test(ht.text) && "off" == tt.contentDOM.getAttribute("autocorrect") && (mt = {
              from: Ut,
              to: Gt,
              insert: Lt.O.of([ht.text.replace(".", " ")])
            }), this.pendingContextChange = mt, !tt.state.readOnly) {
            let pt = this.to - this.from + (mt.to - mt.from + mt.insert.length);
            UL(tt, mt, Lt.n.single(this.toEditorPos(ht.selectionStart, pt), this.toEditorPos(ht.selectionEnd, pt)))
          }
          this.pendingContextChange && (this.revertPending(tt.state), this.setSelection(tt.state)), mt.from < mt.to && !mt.insert.length && tt.inputState.composing >= 0 && !/[\\p{Alphabetic}\\p{Number}_]/.test(pt.text.slice(Math.max(0, ht.updateRangeStart - 1), Math.min(pt.text.length, ht.updateRangeStart + 1))) && this.handlers.compositionend(ht)
        }, this.handlers.characterboundsupdate = ht => {
          let Lt = [],
            Rt = null;
          for (let pt = this.toEditorPos(ht.rangeStart), At = this.toEditorPos(ht.rangeEnd); pt < At; pt++) {
            let ht = tt.coordsForChar(pt);
            Rt = ht && new DOMRect(ht.left, ht.top, ht.right - ht.left, ht.bottom - ht.top) || Rt || new DOMRect, Lt.push(Rt)
          }
          pt.updateCharacterBounds(ht.rangeStart, Lt)
        }, this.handlers.textformatupdate = pt => {
          let ht = [];
          for (let tt of pt.getTextFormats()) {
            let pt = tt.underlineStyle,
              Lt = tt.underlineThickness;
            if (!/none/i.test(pt) && !/none/i.test(Lt)) {
              let Rt = this.toEditorPos(tt.rangeStart),
                At = this.toEditorPos(tt.rangeEnd);
              if (Rt < At) {
                let tt = `text-decoration: underline ${/^[a-z]/.test(pt)?pt+" ":"Dashed"==pt?"dashed ":"Squiggle"==pt?"wavy ":""}${/thin/i.test(Lt)?1:2}px`;
                ht.push(dt.mark({
                  attributes: {
                    style: tt
                  }
                }).range(Rt, At))
              }
            }
          }
          tt.dispatch({
            effects: Vp.of(dt.set(ht))
          })
        }, this.handlers.compositionstart = () => {
          tt.inputState.composing < 0 && (tt.inputState.composing = 0, tt.inputState.compositionFirstChange = !0)
        }, this.handlers.compositionend = () => {
          if (tt.inputState.composing = -1, tt.inputState.compositionFirstChange = null, this.composing) {
            let {
              drifted: pt
            } = this.composing;
            this.composing = null, pt && this.reset(tt.state)
          }
        };
        for (let ht in this.handlers) pt.addEventListener(ht, this.handlers[ht]);
        this.measureReq = {
          read: tt => {
            this.editContext.updateControlBounds(tt.contentDOM.getBoundingClientRect());
            let pt = vt(tt.root);
            pt && pt.rangeCount && this.editContext.updateSelectionBounds(pt.getRangeAt(0).getBoundingClientRect())
          }
        }
      }
      applyEdits(tt) {
        let pt = 0,
          ht = !1,
          Lt = this.pendingContextChange;
        return tt.changes.iterChanges(((Rt, At, bt, Ut, Gt) => {
          if (ht) return;
          let et = Gt.length - (At - Rt);
          if (Lt && At >= Lt.to) {
            if (Lt.from == Rt && Lt.to == At && Lt.insert.eq(Gt)) return Lt = this.pendingContextChange = null, pt += et, void(this.to += et);
            Lt = null, this.revertPending(tt.state)
          }
          if (Rt += pt, (At += pt) <= this.from) this.from += et, this.to += et;
          else if (Rt < this.to) {
            if (Rt < this.from || At > this.to || this.to - this.from + Gt.length > 3e4) return void(ht = !0);
            this.editContext.updateText(this.toContextPos(Rt), this.toContextPos(At), Gt.toString()), this.to += et
          }
          pt += et
        })), Lt && !ht && this.revertPending(tt.state), !ht
      }
      update(tt) {
        let pt = this.pendingContextChange,
          ht = tt.startState.selection.main;
        this.composing && (this.composing.drifted || !tt.changes.touchesRange(ht.from, ht.to) && tt.transactions.some((tt => !tt.isUserEvent("input.type") && tt.changes.touchesRange(this.from, this.to)))) ? (this.composing.drifted = !0, this.composing.editorBase = tt.changes.mapPos(this.composing.editorBase)) : this.applyEdits(tt) && this.rangeIsValid(tt.state) ? (tt.docChanged || tt.selectionSet || pt) && this.setSelection(tt.state) : (this.pendingContextChange = null, this.reset(tt.state)), (tt.geometryChanged || tt.docChanged || tt.selectionSet) && tt.view.requestMeasure(this.measureReq)
      }
      resetRange(tt) {
        let {
          head: pt
        } = tt.selection.main;
        this.from = Math.max(0, pt - 1e4), this.to = Math.min(tt.doc.length, pt + 1e4)
      }
      reset(tt) {
        this.resetRange(tt), this.editContext.updateText(0, this.editContext.text.length, tt.doc.sliceString(this.from, this.to)), this.setSelection(tt)
      }
      revertPending(tt) {
        let pt = this.pendingContextChange;
        this.pendingContextChange = null, this.editContext.updateText(this.toContextPos(pt.from), this.toContextPos(pt.from + pt.insert.length), tt.doc.sliceString(pt.from, pt.to))
      }
      setSelection(tt) {
        let {
          main: pt
        } = tt.selection, ht = this.toContextPos(Math.max(this.from, Math.min(this.to, pt.anchor))), Lt = this.toContextPos(pt.head);
        this.editContext.selectionStart == ht && this.editContext.selectionEnd == Lt || this.editContext.updateSelection(ht, Lt)
      }
      rangeIsValid(tt) {
        let {
          head: pt
        } = tt.selection.main;
        return !(this.from > 0 && pt - this.from < 500 || this.to < tt.doc.length && this.to - pt < 500 || this.to - this.from > 3e4)
      }
      toEditorPos(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.to - this.from;
        tt = Math.min(tt, pt);
        let ht = this.composing;
        return ht && ht.drifted ? ht.editorBase + (tt - ht.contextBase) : tt + this.from
      }
      toContextPos(tt) {
        let pt = this.composing;
        return pt && pt.drifted ? pt.contextBase + (tt - pt.editorBase) : tt - this.from
      }
      destroy() {
        for (let tt in this.handlers) this.editContext.removeEventListener(tt, this.handlers[tt])
      }
    }
    class jR {
      get state() {
        return this.viewState.state
      }
      get viewport() {
        return this.viewState.viewport
      }
      get KLt() {
        return this.viewState.KLt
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
        var pt;
        this.plugins = [], this.pluginMap = new Map, this.editorAttrs = {}, this.contentAttrs = {}, this.bidiCache = [], this.destroyed = !1, this.updateState = 2, this.measureScheduled = -1, this.measureRequests = [], this.contentDOM = document.createElement("div"), this.scrollDOM = document.createElement("div"), this.scrollDOM.tabIndex = -1, this.scrollDOM.className = "cm-scroller", this.scrollDOM.appendChild(this.contentDOM), this.announceDOM = document.createElement("div"), this.announceDOM.className = "cm-announced", this.announceDOM.setAttribute("aria-live", "polite"), this.dom = document.createElement("div"), this.dom.appendChild(this.announceDOM), this.dom.appendChild(this.scrollDOM), tt.parent && tt.parent.appendChild(this.dom);
        let {
          dispatch: ht
        } = tt;
        this.dispatchTransactions = tt.dispatchTransactions || ht && (tt => tt.forEach((tt => ht(tt, this)))) || (tt => this.update(tt)), this.dispatch = this.dispatch.bind(this), this._root = tt.root || function(tt) {
          for (; tt;) {
            if (tt && (9 == tt.nodeType || 11 == tt.nodeType && tt.host)) return tt;
            tt = tt.assignedSlot || tt.parentNode
          }
          return null
        }(tt.parent) || document, this.viewState = new AR(this, tt.state || Lt.q.create(tt)), tt.scrollTo && tt.scrollTo.is(Hp) && (this.viewState.scrollTarget = tt.scrollTo.value.clip(this.viewState.state)), this.plugins = this.state.facet(Ep).map((tt => new Jp(tt)));
        for (let Lt of this.plugins) Lt.update(this);
        this.observer = new BR(this), this.inputState = new kL(this), this.inputState.ensureHandlers(this.plugins), this.docView = new nh(this), this.mountStyles(), this.updateAttrs(), this.updateState = 0, this.requestMeasure(), (null === (pt = document.fonts) || void 0 === pt ? void 0 : pt.ready) && document.fonts.ready.then((() => {
          this.viewState.mustMeasureContent = "refresh", this.requestMeasure()
        }))
      }
      dispatch() {
        for (var tt = arguments.length, pt = new Array(tt), ht = 0; ht < tt; ht++) pt[ht] = arguments[ht];
        let Rt = 1 == pt.length && pt[0] instanceof Lt.Q ? pt : 1 == pt.length && Array.isArray(pt[0]) ? pt[0] : [this.state.update(...pt)];
        this.dispatchTransactions(Rt, this)
      }
      update(tt) {
        if (0 != this.updateState) throw new Error("Calls to EditorView.update are not allowed while an update is in progress");
        let pt, ht = !1,
          Rt = !1,
          At = this.state;
        for (let Lt of tt) {
          if (Lt.startState != At) throw new RangeError("Trying to update state with a transaction that doesn't start from the previous state.");
          At = Lt.state
        }
        if (this.destroyed) return void(this.viewState.state = At);
        let bt = this.hasFocus,
          Ut = 0,
          Gt = null;
        tt.some((tt => tt.annotation(dL))) ? (this.inputState.notifiedFocused = bt, Ut = 1) : bt != this.inputState.notifiedFocused && (this.inputState.notifiedFocused = bt, Gt = WL(At, bt), Gt || (Ut = 1));
        let et = this.observer.delayedAndroidKey,
          kt = null;
        if (et ? (this.observer.clearDelayedAndroidKey(), kt = this.observer.readChange(), (kt && !this.state.doc.eq(At.doc) || !this.state.selection.eq(At.selection)) && (kt = null)) : this.observer.clear(), At.facet(Lt.q.phrases) != this.state.facet(Lt.q.phrases)) return this.setState(At);
        pt = Th.create(this, At, tt), pt.flags |= Ut;
        let mt = this.viewState.scrollTarget;
        try {
          this.updateState = 2;
          for (let pt of tt) {
            if (mt && (mt = mt.map(pt.changes)), pt.scrollIntoView) {
              let {
                main: tt
              } = pt.state.selection, {
                x: ht,
                y: Rt
              } = this.state.facet(jR.cursorScrollMargin);
              mt = new xp(tt.empty ? tt : Lt.n.cursor(tt.head, tt.head > tt.anchor ? -1 : 1), "nearest", "nearest", Rt, ht)
            }
            for (let tt of pt.effects) tt.is(Hp) && (mt = tt.value.clip(this.state))
          }
          this.viewState.update(pt, mt), this.bidiCache = sR.update(this.bidiCache, pt.changes), pt.empty || (this.updatePlugins(pt), this.inputState.update(pt)), ht = this.docView.update(pt), this.state.facet(kh) != this.styleModules && this.mountStyles(), Rt = this.updateAttrs(), this.showAnnouncements(tt), this.docView.updateSelection(ht, tt.some((tt => tt.isUserEvent("select.pointer"))))
        } finally {
          this.updateState = 0
        }
        if (pt.startState.facet(OR) != pt.state.facet(OR) && (this.viewState.mustMeasureContent = !0), (ht || Rt || mt || this.viewState.mustEnforceCursorAssoc || this.viewState.mustMeasureContent) && this.requestMeasure(), ht && this.docViewUpdate(), !pt.empty)
          for (let Lt of this.state.facet(gp)) try {
            Lt(pt)
          } catch (Tt) {
            cp(this.state, Tt, "update listener")
          }(Gt || kt) && Promise.resolve().then((() => {
            Gt && this.state == Gt.startState && this.dispatch(Gt), kt && !bL(this, kt) && et.force && Ap(this.contentDOM, et.key, et.keyCode)
          }))
      }
      setState(tt) {
        if (0 != this.updateState) throw new Error("Calls to EditorView.setState are not allowed while an update is in progress");
        if (this.destroyed) return void(this.viewState.state = tt);
        this.updateState = 2;
        let pt = this.hasFocus;
        try {
          for (let tt of this.plugins) tt.destroy(this);
          this.viewState = new AR(this, tt), this.plugins = tt.facet(Ep).map((tt => new Jp(tt))), this.pluginMap.clear();
          for (let tt of this.plugins) tt.update(this);
          this.docView.destroy(), this.docView = new nh(this), this.inputState.ensureHandlers(this.plugins), this.mountStyles(), this.updateAttrs(), this.bidiCache = []
        } finally {
          this.updateState = 0
        }
        pt && this.focus(), this.requestMeasure()
      }
      updatePlugins(tt) {
        let pt = tt.startState.facet(Ep),
          ht = tt.state.facet(Ep);
        if (pt != ht) {
          let Lt = [];
          for (let Rt of ht) {
            let ht = pt.indexOf(Rt);
            if (ht < 0) Lt.push(new Jp(Rt));
            else {
              let pt = this.plugins[ht];
              pt.mustUpdate = tt, Lt.push(pt)
            }
          }
          for (let pt of this.plugins) pt.mustUpdate != tt && pt.destroy(this);
          this.plugins = Lt, this.pluginMap.clear()
        } else
          for (let Lt of this.plugins) Lt.mustUpdate = tt;
        for (let Lt = 0; Lt < this.plugins.length; Lt++) this.plugins[Lt].update(this);
        pt != ht && this.inputState.ensureHandlers(this.plugins)
      }
      docViewUpdate() {
        for (let pt of this.plugins) {
          let ht = pt.value;
          if (ht && ht.docViewUpdate) try {
            ht.docViewUpdate(this)
          } catch (tt) {
            cp(this.state, tt, "doc view update listener")
          }
        }
      }
      measure() {
        let tt = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        if (this.destroyed) return;
        if (this.measureScheduled > -1 && this.win.cancelAnimationFrame(this.measureScheduled), this.observer.delayedAndroidKey) return this.measureScheduled = -1, void this.requestMeasure();
        this.measureScheduled = 0, tt && this.observer.forceFlush();
        let pt = null,
          ht = this.viewState.scrollParent,
          Lt = this.viewState.getScrollOffset(),
          {
            scrollAnchorPos: Rt,
            scrollAnchorHeight: At
          } = this.viewState;
        Math.abs(Lt - this.viewState.scrollOffset) > 1 && (At = -1), this.viewState.scrollAnchorHeight = -1;
        try {
          for (let tt = 0;; tt++) {
            if (At < 0)
              if (bp(ht || this.win)) Rt = -1, At = this.viewState.heightMap.height;
              else {
                let tt = this.viewState.scrollAnchorAt(Lt);
                Rt = tt.from, At = tt.top
              } this.updateState = 1;
            let Ut = this.viewState.measure();
            if (!Ut && !this.measureRequests.length && null == this.viewState.scrollTarget) break;
            if (tt > 5) {
              console.warn(this.measureRequests.length ? "Measure loop restarted more than 5 times" : "Viewport failed to stabilize");
              break
            }
            let Gt = [];
            4 & Ut || ([this.measureRequests, Gt] = [Gt, this.measureRequests]);
            let et = Gt.map((tt => {
                try {
                  return tt.read(this)
                } catch (pt) {
                  return cp(this.state, pt), XR
                }
              })),
              kt = Th.create(this, this.state, []),
              mt = !1;
            kt.flags |= Ut, pt ? pt.flags |= Ut : pt = kt, this.updateState = 2, kt.empty || (this.updatePlugins(kt), this.inputState.update(kt), this.updateAttrs(), mt = this.docView.update(kt), mt && this.docViewUpdate());
            for (let tt = 0; tt < Gt.length; tt++)
              if (et[tt] != XR) try {
                let pt = Gt[tt];
                pt.write && pt.write(et[tt], this)
              } catch (bt) {
                cp(this.state, bt)
              }
            if (mt && this.docView.updateSelection(!0), !kt.viewportChanged && 0 == this.measureRequests.length) {
              if (this.viewState.editorHeight) {
                if (this.viewState.scrollTarget) {
                  this.docView.scrollIntoView(this.viewState.scrollTarget), this.viewState.scrollTarget = null, At = -1;
                  continue
                } {
                  let tt = ((Rt < 0 ? this.viewState.heightMap.height : this.viewState.lineBlockAt(Rt).top) - At) / this.scaleY;
                  if ((tt > 1 || tt < -1) && (ht == this.scrollDOM || this.hasFocus || Math.max(this.inputState.lastWheelEvent, this.inputState.lastTouchTime) > Date.now() - 100)) {
                    Lt += tt, ht ? ht.scrollTop += tt : this.win.scrollBy(0, tt), At = -1;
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
        if (pt && !pt.empty)
          for (let Ut of this.state.facet(gp)) Ut(pt)
      }
      get themeClasses() {
        return fR + " " + (this.state.facet(rR) ? iR : KR) + " " + this.state.facet(OR)
      }
      updateAttrs() {
        let tt = dR(this, th, {
            class: "cm-editor" + (this.hasFocus ? " cm-focused " : " ") + this.themeClasses
          }),
          pt = {
            spellcheck: "false",
            autocorrect: "off",
            autocapitalize: "off",
            writingsuggestions: "false",
            translate: "no",
            contenteditable: this.state.facet(zp) ? "true" : "false",
            class: "cm-content",
            style: `${Bt.tabSize}: ${this.state.tabSize}`,
            role: "textbox",
            "aria-multiline": "true"
          };
        this.state.readOnly && (pt["aria-readonly"] = "true"), dR(this, ph, pt);
        let ht = this.observer.ignore((() => {
          let ht = jt(this.contentDOM, this.contentAttrs, pt),
            Lt = jt(this.dom, this.editorAttrs, tt);
          return ht || Lt
        }));
        return this.editorAttrs = tt, this.contentAttrs = pt, ht
      }
      showAnnouncements(tt) {
        let pt = !0;
        for (let ht of tt)
          for (let tt of ht.effects)
            if (tt.is(jR.announce)) {
              pt && (this.announceDOM.textContent = ""), pt = !1, this.announceDOM.appendChild(document.createElement("div")).textContent = tt.value
            }
      }
      mountStyles() {
        this.styleModules = this.state.facet(kh);
        let tt = this.state.facet(jR.cspNonce);
        Rt.b.mount(this.root, this.styleModules.concat(IR).reverse(), tt ? {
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
            for (let pt = 0; pt < this.measureRequests.length; pt++)
              if (this.measureRequests[pt].key === tt.key) return void(this.measureRequests[pt] = tt);
          this.measureRequests.push(tt)
        }
      }
      plugin(tt) {
        let pt = this.pluginMap.get(tt);
        return (void 0 === pt || pt && pt.plugin != tt) && this.pluginMap.set(tt, pt = this.plugins.find((pt => pt.plugin == tt)) || null), pt && pt.update(this).value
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
      moveByChar(tt, pt, ht) {
        return zh(this, tt, Hh(this, tt, pt, ht))
      }
      moveByGroup(tt, pt) {
        return zh(this, tt, Hh(this, tt, pt, (pt => function(tt, pt, ht) {
          let Rt = tt.state.charCategorizer(pt),
            At = Rt(ht);
          return tt => {
            let pt = Rt(tt);
            return At == Lt.k.Space && (At = pt), At == pt
          }
        }(this, tt.head, pt))))
      }
      visualLineSide(tt, pt) {
        let ht = this.bidiSpans(tt),
          Rt = this.textDirectionAt(tt.from),
          At = ht[pt ? ht.length - 1 : 0];
        return Lt.n.cursor(At.side(pt, Rt) + tt.from, At.forward(!pt, Rt) ? 1 : -1)
      }
      moveToLineBoundary(tt, pt) {
        return function(tt, pt, ht, Rt) {
          let At = xh(tt, pt.head, pt.assoc || -1),
            bt = Rt && At.type == st.Text && (tt.lineWrapping || At.widgetLineBreaks) ? tt.coordsAtPos(pt.assoc < 0 && pt.head > At.from ? pt.head - 1 : pt.head) : null;
          if (bt) {
            let pt = tt.dom.getBoundingClientRect(),
              Rt = tt.textDirectionAt(At.from),
              Ut = tt.posAtCoords({
                x: ht == (Rt == kp.LTR) ? pt.right - 1 : pt.left + 1,
                y: (bt.top + bt.bottom) / 2
              });
            if (null != Ut) return Lt.n.cursor(Ut, ht ? -1 : 1)
          }
          return Lt.n.cursor(ht ? At.to : At.from, ht ? -1 : 1)
        }(this, tt, pt, !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2])
      }
      moveVertically(tt, pt, ht) {
        return zh(this, tt, function(tt, pt, ht, Rt) {
          let At = pt.head,
            bt = ht ? 1 : -1;
          if (At == (ht ? tt.state.doc.length : 0)) return Lt.n.cursor(At, pt.assoc);
          let Ut, Gt = pt.goalColumn,
            et = tt.contentDOM.getBoundingClientRect(),
            kt = tt.coordsAtPos(At, pt.assoc || ((pt.empty ? ht : pt.head == pt.from) ? 1 : -1)),
            mt = tt.documentTop;
          if (kt) null == Gt && (Gt = kt.left - et.left), Ut = bt < 0 ? kt.top : kt.bottom;
          else {
            let pt = tt.viewState.lineBlockAt(At);
            null == Gt && (Gt = Math.min(et.right - et.left, tt.defaultCharacterWidth * (At - pt.from))), Ut = (bt < 0 ? pt.top : pt.bottom) + mt
          }
          let Tt = et.left + Gt,
            Ot = tt.viewState.heightOracle.textHeight >> 1,
            rt = null !== Rt && void 0 !== Rt ? Rt : Ot;
          for (let ft = 0;; ft += Ot) {
            let pt = Ut + (rt + ft) * bt,
              Rt = Eh(tt, {
                x: Tt,
                y: pt
              }, !1, bt);
            if (ht ? pt > et.bottom : pt < et.top) return Lt.n.cursor(Rt.pos, Rt.assoc);
            let At = tt.coordsAtPos(Rt.pos, Rt.assoc),
              kt = At ? (At.top + At.bottom) / 2 : 0;
            if (!At || (ht ? kt > Ut : kt < Ut)) return Lt.n.cursor(Rt.pos, Rt.assoc, void 0, Gt)
          }
        }(this, tt, pt, ht))
      }
      domAtPos(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return this.docView.domAtPos(tt, pt)
      }
      posAtDOM(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.docView.posFromDOM(tt, pt)
      }
      posAtCoords(tt) {
        let pt = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this.readMeasured();
        let ht = Eh(this, tt, pt);
        return ht && ht.pos
      }
      posAndSideAtCoords(tt) {
        let pt = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        return this.readMeasured(), Eh(this, tt, pt)
      }
      coordsAtPos(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.readMeasured();
        let ht = this.docView.coordsAt(tt, pt);
        if (!ht || ht.left == ht.right) return ht;
        let Lt = this.state.doc.lineAt(tt),
          Rt = this.bidiSpans(Lt);
        return zt(ht, Rt[Ip.find(Rt, tt - Lt.from, -1, pt)].dir == kp.LTR == pt > 0)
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
        return !this.state.facet(yp) || tt < this.viewport.from || tt > this.viewport.to ? this.textDirection : (this.readMeasured(), this.docView.textDirectionAt(tt))
      }
      get lineWrapping() {
        return this.viewState.heightOracle.lineWrapping
      }
      bidiSpans(tt) {
        if (tt.length > lR) return Cp(tt.length);
        let pt, ht = this.textDirectionAt(tt.from);
        for (let Rt of this.bidiCache)
          if (Rt.from == tt.from && Rt.dir == ht && (Rt.fresh || Qp(Rt.isolates, pt = Uh(this, tt)))) return Rt.order;
        pt || (pt = Uh(this, tt));
        let Lt = Mp(tt.text, ht, pt);
        return this.bidiCache.push(new sR(tt.from, tt.to, ht, pt, !0, Lt)), Lt
      }
      get hasFocus() {
        var tt;
        return (this.dom.ownerDocument.hasFocus() || Bt.safari && (null === (tt = this.inputState) || void 0 === tt ? void 0 : tt.lastContextMenu) > Date.now() - 3e4) && this.root.activeElement == this.contentDOM
      }
      focus() {
        this.observer.ignore((() => {
          Lp(this.contentDOM), this.docView.updateSelection()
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
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        var ht, Rt, At, bt;
        return Hp.of(new xp("number" == typeof tt ? Lt.n.cursor(tt) : tt, null !== (ht = pt.y) && void 0 !== ht ? ht : "nearest", null !== (Rt = pt.x) && void 0 !== Rt ? Rt : "nearest", null !== (At = pt.yMargin) && void 0 !== At ? At : 5, null !== (bt = pt.xMargin) && void 0 !== bt ? bt : 5))
      }
      scrollSnapshot() {
        let {
          scrollTop: tt,
          scrollLeft: pt
        } = this.scrollDOM, ht = this.viewState.scrollAnchorAt(tt);
        return Hp.of(new xp(Lt.n.cursor(ht.from), "start", "start", ht.top - tt, pt, !0))
      }
      setTabFocusMode(tt) {
        null == tt ? this.inputState.tabFocusMode = this.inputState.tabFocusMode < 0 ? 0 : -1 : "boolean" == typeof tt ? this.inputState.tabFocusMode = tt ? 0 : -1 : 0 != this.inputState.tabFocusMode && (this.inputState.tabFocusMode = Date.now() + tt)
      }
      static domEventHandlers(tt) {
        return Sp.define((() => ({})), {
          eventHandlers: tt
        })
      }
      static domEventObservers(tt) {
        return Sp.define((() => ({})), {
          eventObservers: tt
        })
      }
      static theme(tt, pt) {
        let ht = Rt.b.newName(),
          Lt = [OR.of(ht), kh.of(oR(`.${ht}`, tt))];
        return pt && pt.dark && Lt.push(rR.of(!0)), Lt
      }
      static baseTheme(tt) {
        return Lt.y.lowest(kh.of(oR("." + fR, tt, qR)))
      }
      static findFromDOM(tt) {
        var pt;
        let ht = tt.querySelector(".cm-content"),
          Lt = ht && rh.get(ht) || rh.get(tt);
        return (null === (pt = null === Lt || void 0 === Lt ? void 0 : Lt.root) || void 0 === pt ? void 0 : pt.view) || null
      }
    }
    jR.styleModule = kh, jR.inputHandler = Fp, jR.clipboardInputFilter = vp, jR.clipboardOutputFilter = Zp, jR.scrollHandler = wp, jR.focusChangeEffect = np, jR.perLineTextDirection = yp, jR.exceptionSink = Pp, jR.updateListener = gp, jR.editable = zp, jR.mouseSelectionStyle = Wp, jR.dragMovesSelection = dp, jR.clickAddsSelectionRange = sp, jR.Mp = hh, jR.blockWrappers = Lh, jR.outerDecorations = Rh, jR.atomicRanges = Ah, jR.bidiIsolatedRanges = bh, jR.cursorScrollMargin = Lt.r.define({
      combine: tt => {
        let pt = 5,
          ht = 5;
        for (let Lt of tt) "number" == typeof Lt ? pt = ht = Lt : ({
          x: pt,
          y: ht
        } = Lt);
        return {
          x: pt,
          y: ht
        }
      }
    }), jR.scrollMargins = Gh, jR.darkTheme = rR, jR.cspNonce = Lt.r.define({
      combine: tt => tt.length ? tt[0] : ""
    }), jR.contentAttributes = ph, jR.editorAttributes = th, jR.lineWrapping = jR.contentAttributes.of({
      class: "cm-lineWrapping"
    }), jR.announce = Lt.H.define();
    const lR = 4096,
      XR = {};
    class sR {
      constructor(tt, pt, ht, Lt, Rt, At) {
        this.from = tt, this.to = pt, this.dir = ht, this.isolates = Lt, this.fresh = Rt, this.order = At
      }
      static update(tt, pt) {
        if (pt.empty && !tt.some((tt => tt.fresh))) return tt;
        let ht = [],
          Lt = tt.length ? tt[tt.length - 1].dir : kp.LTR;
        for (let Rt = Math.max(0, tt.length - 10); Rt < tt.length; Rt++) {
          let At = tt[Rt];
          At.dir != Lt || pt.touchesRange(At.from, At.to) || ht.push(new sR(pt.mapPos(At.from, 1), pt.mapPos(At.to, -1), At.dir, At.isolates, !1, At.order))
        }
        return ht
      }
    }

    function dR(tt, pt, ht) {
      for (let Lt = tt.state.facet(pt), Rt = Lt.length - 1; Rt >= 0; Rt--) {
        let pt = Lt[Rt],
          At = "function" == typeof pt ? pt(tt) : pt;
        At && Dt(At, ht)
      }
      return ht
    }
    const WR = Bt.mac ? "mac" : Bt.windows ? "win" : Bt.linux ? "linux" : "key";

    function uR(tt, pt, ht) {
      return pt.altKey && (tt = "Alt-" + tt), pt.ctrlKey && (tt = "Ctrl-" + tt), pt.metaKey && (tt = "Meta-" + tt), !1 !== ht && pt.shiftKey && (tt = "Shift-" + tt), tt
    }
    const PR = Lt.y.default(jR.domEventHandlers({
        keydown: (tt, pt) => wR(nR(pt.state), tt, pt, "editor")
      })),
      gR = Lt.r.define({
        enables: PR
      }),
      FR = new WeakMap;

    function nR(tt) {
      let pt = tt.facet(gR),
        ht = FR.get(pt);
      return ht || FR.set(pt, ht = function(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : WR,
          ht = Object.create(null),
          Lt = Object.create(null),
          Rt = (tt, pt) => {
            let ht = Lt[tt];
            if (null == ht) Lt[tt] = pt;
            else if (ht != pt) throw new Error("Key binding " + tt + " is used both as a regular binding and as a multi-stroke prefix")
          },
          At = (tt, Lt, At, bt, Ut) => {
            var Gt, et;
            let kt = ht[tt] || (ht[tt] = Object.create(null)),
              mt = Lt.split(/ (?!$)/).map((tt => function(tt, pt) {
                const ht = tt.split(/-(?!$)/);
                let Lt, Rt, At, bt, Ut = ht[ht.length - 1];
                "Space" == Ut && (Ut = " ");
                for (let Gt = 0; Gt < ht.length - 1; ++Gt) {
                  const tt = ht[Gt];
                  if (/^(cmd|meta|m)$/i.test(tt)) bt = !0;
                  else if (/^a(lt)?$/i.test(tt)) Lt = !0;
                  else if (/^(c|ctrl|control)$/i.test(tt)) Rt = !0;
                  else if (/^s(hift)?$/i.test(tt)) At = !0;
                  else {
                    if (!/^mod$/i.test(tt)) throw new Error("Unrecognized modifier name: " + tt);
                    "mac" == pt ? bt = !0 : Rt = !0
                  }
                }
                return Lt && (Ut = "Alt-" + Ut), Rt && (Ut = "Ctrl-" + Ut), bt && (Ut = "Meta-" + Ut), At && (Ut = "Shift-" + Ut), Ut
              }(tt, pt)));
            for (let pt = 1; pt < mt.length; pt++) {
              let ht = mt.slice(0, pt).join(" ");
              Rt(ht, !0), kt[ht] || (kt[ht] = {
                preventDefault: !0,
                stopPropagation: !1,
                run: [pt => {
                  let Lt = ZR = {
                    view: pt,
                    prefix: ht,
                    scope: tt
                  };
                  return setTimeout((() => {
                    ZR == Lt && (ZR = null)
                  }), yR), !0
                }]
              })
            }
            let Tt = mt.join(" ");
            Rt(Tt, !1);
            let Ot = kt[Tt] || (kt[Tt] = {
              preventDefault: !1,
              stopPropagation: !1,
              run: (null === (et = null === (Gt = kt._any) || void 0 === Gt ? void 0 : Gt.run) || void 0 === et ? void 0 : et.slice()) || []
            });
            At && Ot.run.push(At), bt && (Ot.preventDefault = !0), Ut && (Ot.stopPropagation = !0)
          };
        for (let bt of tt) {
          let tt = bt.scope ? bt.scope.split(" ") : ["editor"];
          if (bt.any)
            for (let pt of tt) {
              let tt = ht[pt] || (ht[pt] = Object.create(null));
              tt._any || (tt._any = {
                preventDefault: !1,
                stopPropagation: !1,
                run: []
              });
              let {
                any: Lt
              } = bt;
              for (let pt in tt) tt[pt].run.push((tt => Lt(tt, NR)))
            }
          let Lt = bt[pt] || bt.key;
          if (Lt)
            for (let pt of tt) At(pt, Lt, bt.run, bt.preventDefault, bt.stopPropagation), bt.shift && At(pt, "Shift-" + Lt, bt.shift, bt.preventDefault, bt.stopPropagation)
        }
        return ht
      }(pt.reduce(((tt, pt) => tt.concat(pt)), []))), ht
    }

    function vR(tt, pt, ht) {
      return wR(nR(tt.state), pt, tt, ht)
    }
    let ZR = null;
    const yR = 4e3;
    let NR = null;

    function wR(tt, pt, ht, Rt) {
      NR = pt;
      let et = function(tt) {
          var pt = !(Ut && tt.metaKey && tt.shiftKey && !tt.ctrlKey && !tt.altKey || Gt && tt.shiftKey && tt.key && 1 == tt.key.length || "Unidentified" == tt.key) && tt.key || (tt.shiftKey ? bt : At)[tt.keyCode] || tt.key || "Unidentified";
          return "Esc" == pt && (pt = "Escape"), "Del" == pt && (pt = "Delete"), "Left" == pt && (pt = "ArrowLeft"), "Up" == pt && (pt = "ArrowUp"), "Right" == pt && (pt = "ArrowRight"), "Down" == pt && (pt = "ArrowDown"), pt
        }(pt),
        kt = (0, Lt.R)(et, 0),
        mt = (0, Lt.U)(kt) == et.length && " " != et,
        Tt = "",
        Ot = !1,
        rt = !1,
        ft = !1;
      ZR && ZR.view == ht && ZR.scope == Rt && (Tt = ZR.prefix + " ", fL.indexOf(pt.keyCode) < 0 && (rt = !0, ZR = null));
      let Kt, it, qt = new Set,
        ot = tt => {
          if (tt) {
            for (let pt of tt.run)
              if (!qt.has(pt) && (qt.add(pt), pt(ht))) return tt.stopPropagation && (ft = !0), !0;
            tt.preventDefault && (tt.stopPropagation && (ft = !0), rt = !0)
          }
          return !1
        },
        It = tt[Rt];
      return It && (ot(It[Tt + uR(et, pt, !mt)]) ? Ot = !0 : !mt || !(pt.altKey || pt.metaKey || pt.ctrlKey) || Bt.windows && pt.ctrlKey && pt.altKey || Bt.mac && pt.altKey && !pt.ctrlKey && !pt.metaKey || !(Kt = At[pt.keyCode]) || Kt == et ? mt && pt.shiftKey && ot(It[Tt + uR(et, pt, !0)]) && (Ot = !0) : (ot(It[Tt + uR(Kt, pt, !0)]) || pt.shiftKey && (it = bt[pt.keyCode]) != et && it != Kt && ot(It[Tt + uR(it, pt, !1)])) && (Ot = !0), !Ot && ot(It._any) && (Ot = !0)), rt && (Ot = !0), Ot && ft && pt.stopPropagation(), NR = null, Ot
    }
    class xR {
      constructor(tt, pt, ht, Lt, Rt) {
        this.className = tt, this.left = pt, this.top = ht, this.width = Lt, this.height = Rt
      }
      draw() {
        let tt = document.createElement("div");
        return tt.className = this.className, this.adjust(tt), tt
      }
      update(tt, pt) {
        return pt.className == this.className && (this.adjust(tt), !0)
      }
      adjust(tt) {
        tt.style.left = this.left + "px", tt.style.top = this.top + "px", null != this.width && (tt.style.width = this.width + "px"), tt.style.height = this.height + "px"
      }
      eq(tt) {
        return this.left == tt.left && this.top == tt.top && this.width == tt.width && this.height == tt.height && this.className == tt.className
      }
      static forRange(tt, pt, ht) {
        if (ht.empty) {
          let Lt = tt.coordsAtPos(ht.head, ht.assoc || 1);
          if (!Lt) return [];
          let Rt = HR(tt);
          return [new xR(pt, Lt.left - Rt.left, Lt.top - Rt.top, null, Lt.bottom - Lt.top)]
        }
        return function(tt, pt, ht) {
          if (ht.to <= tt.viewport.from || ht.from >= tt.viewport.to) return [];
          let Lt = Math.max(ht.from, tt.viewport.from),
            Rt = Math.min(ht.to, tt.viewport.to),
            At = tt.textDirection == kp.LTR,
            bt = tt.contentDOM,
            Ut = bt.getBoundingClientRect(),
            Gt = HR(tt),
            et = bt.querySelector(".cm-line"),
            kt = et && window.getComputedStyle(et),
            mt = Ut.left + (kt ? parseInt(kt.paddingLeft) + Math.min(0, parseInt(kt.textIndent)) : 0),
            Tt = Ut.right - (kt ? parseInt(kt.paddingRight) : 0),
            Ot = xh(tt, Lt, 1),
            rt = xh(tt, Rt, -1),
            ft = Ot.type == st.Text ? Ot : null,
            Kt = rt.type == st.Text ? rt : null;
          ft && (tt.lineWrapping || Ot.widgetLineBreaks) && (ft = VR(tt, Lt, 1, ft));
          Kt && (tt.lineWrapping || rt.widgetLineBreaks) && (Kt = VR(tt, Rt, -1, Kt));
          if (ft && Kt && ft.from == Kt.from && ft.to == Kt.to) return qt(ot(ht.from, ht.to, ft));
          {
            let pt = ft ? ot(ht.from, null, ft) : It(Ot, !1),
              Lt = Kt ? ot(null, ht.to, Kt) : It(rt, !0),
              Rt = [];
            return (ft || Ot).to < (Kt || rt).from - (ft && Kt ? 1 : 0) || Ot.widgetLineBreaks > 1 && pt.bottom + tt.defaultLineHeight / 2 < Lt.top ? Rt.push(it(mt, pt.bottom, Tt, Lt.top)) : pt.bottom < Lt.top && tt.elementAtHeight((pt.bottom + Lt.top) / 2).type == st.Text && (pt.bottom = Lt.top = (pt.bottom + Lt.top) / 2), qt(pt).concat(Rt).concat(qt(Lt))
          }

          function it(tt, ht, Lt, Rt) {
            return new xR(pt, tt - Gt.left, ht - Gt.top, Math.max(0, Lt - tt), Rt - ht)
          }

          function qt(tt) {
            let {
              top: pt,
              bottom: ht,
              horizontal: Lt
            } = tt, Rt = [];
            for (let At = 0; At < Lt.length; At += 2) Rt.push(it(Lt[At], pt, Lt[At + 1], ht));
            return Rt
          }

          function ot(pt, ht, Lt) {
            let Rt = 1e9,
              bt = -1e9,
              Ut = [];

            function Gt(pt, ht, Gt, et, kt) {
              let Ot = tt.coordsAtPos(pt, pt == Lt.to ? -2 : 2),
                rt = tt.coordsAtPos(Gt, Gt == Lt.from ? 2 : -2);
              Ot && rt && (Rt = Math.min(Ot.top, rt.top, Rt), bt = Math.max(Ot.bottom, rt.bottom, bt), kt == kp.LTR ? Ut.push(At && ht ? mt : Ot.left, At && et ? Tt : rt.right) : Ut.push(!At && et ? mt : rt.left, !At && ht ? Tt : Ot.right))
            }
            let et = null !== pt && void 0 !== pt ? pt : Lt.from,
              kt = null !== ht && void 0 !== ht ? ht : Lt.to;
            for (let At of tt.KLt)
              if (At.to > et && At.from < kt)
                for (let Lt = Math.max(At.from, et), Rt = Math.min(At.to, kt);;) {
                  let At = tt.state.doc.lineAt(Lt);
                  for (let bt of tt.bidiSpans(At)) {
                    let tt = bt.from + At.from,
                      Ut = bt.to + At.from;
                    if (tt >= Rt) break;
                    Ut > Lt && Gt(Math.max(tt, Lt), null == pt && tt <= et, Math.min(Ut, Rt), null == ht && Ut >= kt, bt.dir)
                  }
                  if (Lt = At.to + 1, Lt >= Rt) break
                }
            return 0 == Ut.length && Gt(et, null == pt, kt, null == ht, tt.textDirection), {
              top: Rt,
              bottom: bt,
              horizontal: Ut
            }
          }

          function It(tt, pt) {
            let ht = Ut.top + (pt ? tt.top : tt.bottom);
            return {
              top: ht,
              bottom: ht,
              horizontal: []
            }
          }
        }(tt, pt, ht)
      }
    }

    function HR(tt) {
      let pt = tt.scrollDOM.getBoundingClientRect();
      return {
        left: (tt.textDirection == kp.LTR ? pt.left : pt.right - tt.scrollDOM.clientWidth * tt.scaleX) - tt.scrollDOM.scrollLeft * tt.scaleX,
        top: pt.top - tt.scrollDOM.scrollTop * tt.scaleY
      }
    }

    function VR(tt, pt, ht, Lt) {
      let Rt = tt.coordsAtPos(pt, 2 * ht);
      if (!Rt) return Lt;
      let At = tt.dom.getBoundingClientRect(),
        bt = (Rt.top + Rt.bottom) / 2,
        Ut = tt.posAtCoords({
          x: At.left + 1,
          y: bt
        }),
        Gt = tt.posAtCoords({
          x: At.right - 1,
          y: bt
        });
      return null == Ut || null == Gt ? Lt : {
        from: Math.max(Lt.from, Math.min(Ut, Gt)),
        to: Math.min(Lt.to, Math.max(Ut, Gt))
      }
    }
    class cR {
      constructor(tt, pt) {
        this.view = tt, this.layer = pt, this.drawn = [], this.scaleX = 1, this.scaleY = 1, this.measureReq = {
          read: this.measure.bind(this),
          write: this.draw.bind(this)
        }, this.dom = tt.scrollDOM.appendChild(document.createElement("div")), this.dom.classList.add("cm-layer"), pt.above && this.dom.classList.add("cm-layer-above"), pt.class && this.dom.classList.add(pt.class), this.scale(), this.dom.setAttribute("aria-hidden", "true"), this.setOrder(tt.state), tt.requestMeasure(this.measureReq), pt.mount && pt.mount(this.dom, tt)
      }
      update(tt) {
        tt.startState.facet(zR) != tt.state.facet(zR) && this.setOrder(tt.state), (this.layer.update(tt, this.dom) || tt.geometryChanged) && (this.scale(), tt.view.requestMeasure(this.measureReq))
      }
      docViewUpdate(tt) {
        !1 !== this.layer.updateOnDocViewUpdate && tt.requestMeasure(this.measureReq)
      }
      setOrder(tt) {
        let pt = 0,
          ht = tt.facet(zR);
        for (; pt < ht.length && ht[pt] != this.layer;) pt++;
        this.dom.style.zIndex = String((this.layer.above ? 150 : -1) - pt)
      }
      measure() {
        return this.layer.markers(this.view)
      }
      scale() {
        let {
          scaleX: tt,
          scaleY: pt
        } = this.view;
        tt == this.scaleX && pt == this.scaleY || (this.scaleX = tt, this.scaleY = pt, this.dom.style.transform = `scale(${1/tt}, ${1/pt})`)
      }
      draw(tt) {
        if (tt.length != this.drawn.length || tt.some(((tt, pt) => {
            return ht = tt, Lt = this.drawn[pt], !(ht.constructor == Lt.constructor && ht.eq(Lt));
            var ht, Lt
          }))) {
          let pt = this.dom.firstChild,
            ht = 0;
          for (let Lt of tt) Lt.update && pt && Lt.constructor && this.drawn[ht].constructor && Lt.update(pt, this.drawn[ht]) ? (pt = pt.nextSibling, ht++) : this.dom.insertBefore(Lt.draw(), pt);
          for (; pt;) {
            let tt = pt.nextSibling;
            pt.remove(), pt = tt
          }
          this.drawn = tt, Bt.webkit && (this.dom.style.display = this.dom.firstChild ? "" : "none")
        }
      }
      destroy() {
        this.layer.destroy && this.layer.destroy(this.dom, this.view), this.dom.remove()
      }
    }
    const zR = Lt.r.define();

    function aR(tt) {
      return [Sp.define((pt => new cR(pt, tt))), zR.of(tt)]
    }
    const ER = Lt.r.define({
      combine: tt => (0, Lt.X)(tt, {
        cursorBlinkRate: 1200,
        drawRangeCursor: !0,
        iosSelectionHandles: !0
      }, {
        cursorBlinkRate: (tt, pt) => Math.min(tt, pt),
        drawRangeCursor: (tt, pt) => tt || pt
      })
    });

    function SR() {
      let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [ER.of(tt), tA, hA, LA, Np.of(!0)]
    }

    function JR(tt) {
      return tt.startState.facet(ER) != tt.state.facet(ER)
    }
    const tA = aR({
      above: !0,
      markers(tt) {
        let {
          state: pt
        } = tt, ht = pt.facet(ER), Rt = [];
        for (let At of pt.selection.CK) {
          let bt = At == pt.selection.main;
          if (At.empty || ht.drawRangeCursor && !(bt && Bt.ios && ht.iosSelectionHandles)) {
            let pt = bt ? "cm-cursor cm-cursor-primary" : "cm-cursor cm-cursor-secondary",
              ht = At.empty ? At : Lt.n.cursor(At.head, At.assoc);
            for (let Lt of xR.forRange(tt, pt, ht)) Rt.push(Lt)
          }
        }
        return Rt
      },
      update(tt, pt) {
        tt.transactions.some((tt => tt.selection)) && (pt.style.animationName = "cm-blink" == pt.style.animationName ? "cm-blink2" : "cm-blink");
        let ht = JR(tt);
        return ht && pA(tt.state, pt), tt.docChanged || tt.selectionSet || ht
      },
      mount(tt, pt) {
        pA(pt.state, tt)
      },
      class: "cm-cursorLayer"
    });

    function pA(tt, pt) {
      pt.style.animationDuration = tt.facet(ER).cursorBlinkRate + "ms"
    }
    const hA = aR({
        above: !1,
        markers(tt) {
          let pt = [],
            {
              main: ht,
              CK: Rt
            } = tt.state.selection;
          for (let Lt of Rt)
            if (!Lt.empty)
              for (let ht of xR.forRange(tt, "cm-selectionBackground", Lt)) pt.push(ht);
          if (Bt.ios && !ht.empty && tt.state.facet(ER).iosSelectionHandles) {
            for (let Rt of xR.forRange(tt, "cm-selectionHandle cm-selectionHandle-start", Lt.n.cursor(ht.from, 1))) pt.push(Rt);
            for (let Rt of xR.forRange(tt, "cm-selectionHandle cm-selectionHandle-end", Lt.n.cursor(ht.to, 1))) pt.push(Rt)
          }
          return pt
        },
        update: (tt, pt) => tt.docChanged || tt.selectionSet || tt.viewportChanged || JR(tt),
        class: "cm-selectionLayer"
      }),
      LA = Lt.y.highest(jR.theme({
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
      RA = Lt.H.define({
        map: (tt, pt) => null == tt ? null : pt.mapPos(tt)
      }),
      AA = Lt.K.define({
        create: () => null,
        update: (tt, pt) => (null != tt && (tt = pt.changes.mapPos(tt)), pt.effects.reduce(((tt, pt) => pt.is(RA) ? pt.value : tt), tt))
      }),
      bA = Sp.fromClass(class {
        constructor(tt) {
          this.view = tt, this.cursor = null, this.measureReq = {
            read: this.readPos.bind(this),
            write: this.drawCursor.bind(this)
          }
        }
        update(tt) {
          var pt;
          let ht = tt.state.field(AA);
          null == ht ? null != this.cursor && (null === (pt = this.cursor) || void 0 === pt || pt.remove(), this.cursor = null) : (this.cursor || (this.cursor = this.view.scrollDOM.appendChild(document.createElement("div")), this.cursor.className = "cm-dropCursor"), (tt.startState.field(AA) != ht || tt.docChanged || tt.geometryChanged) && this.view.requestMeasure(this.measureReq))
        }
        readPos() {
          let {
            view: tt
          } = this, pt = tt.state.field(AA), ht = null != pt && tt.coordsAtPos(pt);
          if (!ht) return null;
          let Lt = tt.scrollDOM.getBoundingClientRect();
          return {
            left: ht.left - Lt.left + tt.scrollDOM.scrollLeft * tt.scaleX,
            top: ht.top - Lt.top + tt.scrollDOM.scrollTop * tt.scaleY,
            height: ht.bottom - ht.top
          }
        }
        drawCursor(tt) {
          if (this.cursor) {
            let {
              scaleX: pt,
              scaleY: ht
            } = this.view;
            tt ? (this.cursor.style.left = tt.left / pt + "px", this.cursor.style.top = tt.top / ht + "px", this.cursor.style.height = tt.height / ht + "px") : this.cursor.style.left = "-100000px"
          }
        }
        destroy() {
          this.cursor && this.cursor.remove()
        }
        setDropPos(tt) {
          this.view.state.field(AA) != tt && this.view.dispatch({
            effects: RA.of(tt)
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

    function UA() {
      return [AA, bA]
    }

    function GA(tt, pt, ht, Lt, Rt) {
      pt.lastIndex = 0;
      for (let At, bt = tt.iterRange(ht, Lt), Ut = ht; !bt.next().done; Ut += bt.value.length)
        if (!bt.lineBreak)
          for (; At = pt.exec(bt.value);) Rt(Ut + At.index, At)
    }
    class eA {
      constructor(tt) {
        const {
          regexp: pt,
          decoration: ht,
          decorate: Lt,
          boundary: Rt,
          maxLength: At = 1e3
        } = tt;
        if (!pt.global) throw new RangeError("The regular expression given to MatchDecorator should have its 'g' flag set");
        if (this.regexp = pt, Lt) this.addMatch = (tt, pt, ht, Rt) => Lt(Rt, ht, ht + tt[0].length, tt, pt);
        else if ("function" == typeof ht) this.addMatch = (tt, pt, Lt, Rt) => {
          let At = ht(tt, pt, Lt);
          At && Rt(Lt, Lt + tt[0].length, At)
        };
        else {
          if (!ht) throw new RangeError("Either 'decorate' or 'decoration' should be provided to MatchDecorator");
          this.addMatch = (tt, pt, Lt, Rt) => Rt(Lt, Lt + tt[0].length, ht)
        }
        this.boundary = Rt, this.maxLength = At
      }
      createDeco(tt) {
        let pt = new Lt.A,
          ht = pt.add.bind(pt);
        for (let {
            from: Lt,
            to: Rt
          }
          of
          function(tt, pt) {
            let ht = tt.KLt;
            if (1 == ht.length && ht[0].from == tt.viewport.from && ht[0].to == tt.viewport.to) return ht;
            let Lt = [];
            for (let {
                from: Rt,
                to: At
              }
              of ht) Rt = Math.max(tt.state.doc.lineAt(Rt).from, Rt - pt), At = Math.min(tt.state.doc.lineAt(At).to, At + pt), Lt.length && Lt[Lt.length - 1].to >= Rt ? Lt[Lt.length - 1].to = At : Lt.push({
              from: Rt,
              to: At
            });
            return Lt
          }(tt, this.maxLength)) GA(tt.state.doc, this.regexp, Lt, Rt, ((pt, Lt) => this.addMatch(Lt, tt, pt, ht)));
        return pt.finish()
      }
      updateDeco(tt, pt) {
        let ht = 1e9,
          Lt = -1;
        return tt.docChanged && tt.changes.iterChanges(((pt, Rt, At, bt) => {
          bt >= tt.view.viewport.from && At <= tt.view.viewport.to && (ht = Math.min(At, ht), Lt = Math.max(bt, Lt))
        })), tt.viewportMoved || Lt - ht > 1e3 ? this.createDeco(tt.view) : Lt > -1 ? this.updateRange(tt.view, pt.map(tt.changes), ht, Lt) : pt
      }
      updateRange(tt, pt, ht, Lt) {
        for (let Rt of tt.KLt) {
          let At = Math.max(Rt.from, ht),
            bt = Math.min(Rt.to, Lt);
          if (bt >= At) {
            let ht = tt.state.doc.lineAt(At),
              Lt = ht.to < bt ? tt.state.doc.lineAt(bt) : ht,
              Ut = Math.max(Rt.from, ht.from),
              Gt = Math.min(Rt.to, Lt.to);
            if (this.boundary) {
              for (; At > ht.from; At--)
                if (this.boundary.test(ht.text[At - 1 - ht.from])) {
                  Ut = At;
                  break
                } for (; bt < Lt.to; bt++)
                if (this.boundary.test(Lt.text[bt - Lt.from])) {
                  Gt = bt;
                  break
                }
            }
            let et, kt = [],
              mt = (tt, pt, ht) => kt.push(ht.range(tt, pt));
            if (ht == Lt)
              for (this.regexp.lastIndex = Ut - ht.from;
                (et = this.regexp.exec(ht.text)) && et.index < Gt - ht.from;) this.addMatch(et, tt, et.index + ht.from, mt);
            else GA(tt.state.doc, this.regexp, Ut, Gt, ((pt, ht) => this.addMatch(ht, tt, pt, mt)));
            pt = pt.update({
              filterFrom: Ut,
              filterTo: Gt,
              filter: (tt, pt) => tt < Ut || pt > Gt,
              add: kt
            })
          }
        }
        return pt
      }
    }
    const kA = null != /x/.unicode ? "gu" : "g",
      mA = new RegExp("[\0-\b\n-\x1f\x7f-\x9f\xad\u061c\u200b\u200e\u200f\u2028\u2029\u202d\u202e\u2066\u2067\u2069\ufeff\ufff9-\ufffc]", kA),
      TA = {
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
    let OA = null;
    const rA = Lt.r.define({
      combine(tt) {
        let pt = (0, Lt.X)(tt, {
          render: null,
          specialChars: mA,
          addSpecialChars: null
        });
        return (pt.replaceTabs = ! function() {
          var tt;
          if (null == OA && "undefined" != typeof document && document.body) {
            let pt = document.body.style;
            OA = null != (null !== (tt = pt.tabSize) && void 0 !== tt ? tt : pt.MozTabSize)
          }
          return OA || !1
        }()) && (pt.specialChars = new RegExp("\t|" + pt.specialChars.source, kA)), pt.addSpecialChars && (pt.specialChars = new RegExp(pt.specialChars.source + "|" + pt.addSpecialChars.source, kA)), pt
      }
    });

    function fA() {
      let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [rA.of(tt), KA || (KA = Sp.fromClass(class {
        constructor(tt) {
          this.view = tt, this.Mp = dt.none, this.decorationCache = Object.create(null), this.decorator = this.makeDecorator(tt.state.facet(rA)), this.Mp = this.decorator.createDeco(tt)
        }
        makeDecorator(tt) {
          return new eA({
            regexp: tt.specialChars,
            decoration: (pt, ht, Rt) => {
              let {
                doc: At
              } = ht.state, bt = (0, Lt.R)(pt[0], 0);
              if (9 == bt) {
                let tt = At.lineAt(Rt),
                  pt = ht.state.tabSize,
                  bt = (0, Lt.Y)(tt.text, pt, Rt - tt.from);
                return dt.replace({
                  widget: new qA((pt - bt % pt) * this.view.defaultCharacterWidth / this.view.scaleX)
                })
              }
              return this.decorationCache[bt] || (this.decorationCache[bt] = dt.replace({
                widget: new iA(tt, bt)
              }))
            },
            boundary: tt.replaceTabs ? void 0 : /[^]/
          })
        }
        update(tt) {
          let pt = tt.state.facet(rA);
          tt.startState.facet(rA) != pt ? (this.decorator = this.makeDecorator(pt), this.Mp = this.decorator.createDeco(tt.view)) : this.Mp = this.decorator.updateDeco(tt, this.Mp)
        }
      }, {
        Mp: tt => tt.Mp
      }))]
    }
    let KA = null;
    class iA extends Xt {
      constructor(tt, pt) {
        super(), this.options = tt, this.code = pt
      }
      eq(tt) {
        return tt.code == this.code
      }
      toDOM(tt) {
        let pt = function(tt) {
            return tt >= 32 ? "\u2022" : 10 == tt ? "\u2424" : String.fromCharCode(9216 + tt)
          }(this.code),
          ht = tt.state.phrase("Control character") + " " + (TA[this.code] || "0x" + this.code.toString(16)),
          Lt = this.options.render && this.options.render(this.code, ht, pt);
        if (Lt) return Lt;
        let Rt = document.createElement("span");
        return Rt.textContent = pt, Rt.title = ht, Rt.setAttribute("aria-label", ht), Rt.className = "cm-specialChar", Rt
      }
      ignoreEvent() {
        return !1
      }
    }
    class qA extends Xt {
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

    function oA() {
      return QA
    }
    const IA = dt.line({
        class: "cm-activeLine"
      }),
      QA = Sp.fromClass(class {
        constructor(tt) {
          this.Mp = this.getDeco(tt)
        }
        update(tt) {
          (tt.docChanged || tt.selectionSet) && (this.Mp = this.getDeco(tt.view))
        }
        getDeco(tt) {
          let pt = -1,
            ht = [];
          for (let Lt of tt.state.selection.CK) {
            let Rt = tt.lineBlockAt(Lt.head);
            Rt.from > pt && (ht.push(IA.range(Rt.from)), pt = Rt.from)
          }
          return dt.set(ht)
        }
      }, {
        Mp: tt => tt.Mp
      });
    class YA extends Xt {
      constructor(tt) {
        super(), this.content = tt
      }
      toDOM(tt) {
        let pt = document.createElement("span");
        return pt.className = "cm-placeholder", pt.style.pointerEvents = "none", pt.appendChild("string" == typeof this.content ? document.createTextNode(this.content) : "function" == typeof this.content ? this.content(tt) : this.content.cloneNode(!0)), pt.setAttribute("aria-hidden", "true"), pt
      }
      coordsAt(tt) {
        let pt = tt.firstChild ? Nt(tt.firstChild) : [];
        if (!pt.length) return null;
        let ht = window.getComputedStyle(tt.parentNode),
          Lt = zt(pt[0], "rtl" != ht.direction),
          Rt = parseInt(ht.lineHeight);
        return Lt.bottom - Lt.top > 1.5 * Rt ? {
          left: Lt.left,
          right: Lt.right,
          top: Lt.top,
          bottom: Lt.top + Rt
        } : Lt
      }
      ignoreEvent() {
        return !1
      }
    }

    function BA(tt) {
      let pt = Sp.fromClass(class {
        constructor(pt) {
          this.view = pt, this.placeholder = tt ? dt.set([dt.widget({
            widget: new YA(tt),
            side: 1
          }).range(0)]) : dt.none
        }
        get Mp() {
          return this.view.state.doc.length ? dt.none : this.placeholder
        }
      }, {
        Mp: tt => tt.Mp
      });
      return "string" == typeof tt ? [pt, jR.contentAttributes.of({
        "aria-placeholder": tt
      })] : pt
    }
    const DA = 2e3;

    function MA(tt, pt) {
      let ht = tt.posAtCoords({
          x: pt.clientX,
          y: pt.clientY
        }, !1),
        Rt = tt.state.doc.lineAt(ht),
        At = ht - Rt.from,
        bt = At > DA ? -1 : At == Rt.length ? function(tt, pt) {
          let ht = tt.coordsAtPos(tt.viewport.from);
          return ht ? Math.round(Math.abs((ht.left - pt) / tt.defaultCharacterWidth)) : -1
        }(tt, pt.clientX) : (0, Lt.Y)(Rt.text, tt.state.tabSize, ht - Rt.from);
      return {
        line: Rt.number,
        col: bt,
        off: At
      }
    }

    function CA(tt, pt) {
      let ht = MA(tt, pt),
        Rt = tt.state.selection;
      return ht ? {
        update(tt) {
          if (tt.docChanged) {
            let pt = tt.changes.mapPos(tt.startState.doc.line(ht.line).from),
              Lt = tt.state.doc.lineAt(pt);
            ht = {
              line: Lt.number,
              col: ht.col,
              off: Math.min(ht.off, Lt.length)
            }, Rt = Rt.map(tt.changes)
          }
        },
        get(pt, At, bt) {
          let Ut = MA(tt, pt);
          if (!Ut) return Rt;
          let Gt = function(tt, pt, ht) {
            let Rt = Math.min(pt.line, ht.line),
              At = Math.max(pt.line, ht.line),
              bt = [];
            if (pt.off > DA || ht.off > DA || pt.col < 0 || ht.col < 0) {
              let Ut = Math.min(pt.off, ht.off),
                Gt = Math.max(pt.off, ht.off);
              for (let pt = Rt; pt <= At; pt++) {
                let ht = tt.doc.line(pt);
                ht.length <= Gt && bt.push(Lt.n.range(ht.from + Ut, ht.to + Gt))
              }
            } else {
              let Ut = Math.min(pt.col, ht.col),
                Gt = Math.max(pt.col, ht.col);
              for (let pt = Rt; pt <= At; pt++) {
                let ht = tt.doc.line(pt),
                  Rt = (0, Lt.bb)(ht.text, Ut, tt.tabSize, !0);
                if (Rt < 0) bt.push(Lt.n.cursor(ht.to));
                else {
                  let pt = (0, Lt.bb)(ht.text, Gt, tt.tabSize);
                  bt.push(Lt.n.range(ht.from + Rt, ht.from + pt))
                }
              }
            }
            return bt
          }(tt.state, ht, Ut);
          return Gt.length ? bt ? Lt.n.create(Gt.concat(Rt.CK)) : Lt.n.create(Gt) : Rt
        }
      } : null
    }

    function jA(tt) {
      let pt = (null === tt || void 0 === tt ? void 0 : tt.eventFilter) || (tt => tt.altKey && 0 == tt.button);
      return jR.mouseSelectionStyle.of(((tt, ht) => pt(ht) ? CA(tt, ht) : null))
    }
    const lA = {
        Alt: [18, tt => !!tt.altKey],
        Control: [17, tt => !!tt.ctrlKey],
        Shift: [16, tt => !!tt.shiftKey],
        Meta: [91, tt => !!tt.metaKey]
      },
      XA = {
        style: "cursor: crosshair"
      };

    function sA() {
      let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        [pt, ht] = lA[tt.key || "Alt"],
        Lt = Sp.fromClass(class {
          constructor(tt) {
            this.view = tt, this.isDown = !1
          }
          set(tt) {
            this.isDown != tt && (this.isDown = tt, this.view.update([]))
          }
        }, {
          eventObservers: {
            keydown(tt) {
              this.set(tt.keyCode == pt || ht(tt))
            },
            keyup(tt) {
              tt.keyCode != pt && ht(tt) || this.set(!1)
            },
            mousemove(tt) {
              this.set(ht(tt))
            }
          }
        });
      return [Lt, jR.contentAttributes.of((tt => {
        var pt;
        return (null === (pt = tt.plugin(Lt)) || void 0 === pt ? void 0 : pt.isDown) ? XA : null
      }))]
    }
    const dA = "-10000px";
    class WA {
      constructor(tt, pt, ht, Lt) {
        this.facet = pt, this.createTooltipView = ht, this.removeTooltipView = Lt, this.input = tt.state.facet(pt), this.tooltips = this.input.filter((tt => tt));
        let Rt = null;
        this.tooltipViews = this.tooltips.map((tt => Rt = ht(tt, Rt)))
      }
      update(tt, pt) {
        var ht;
        let Lt = tt.state.facet(this.facet),
          Rt = Lt.filter((tt => tt));
        if (Lt === this.input) {
          for (let pt of this.tooltipViews) pt.update && pt.update(tt);
          return !1
        }
        let At = [],
          bt = pt ? [] : null;
        for (let Ut = 0; Ut < Rt.length; Ut++) {
          let ht = Rt[Ut],
            Lt = -1;
          if (ht) {
            for (let tt = 0; tt < this.tooltips.length; tt++) {
              let pt = this.tooltips[tt];
              pt && pt.create == ht.create && (Lt = tt)
            }
            if (Lt < 0) At[Ut] = this.createTooltipView(ht, Ut ? At[Ut - 1] : null), bt && (bt[Ut] = !!ht.above);
            else {
              let ht = At[Ut] = this.tooltipViews[Lt];
              bt && (bt[Ut] = pt[Lt]), ht.update && ht.update(tt)
            }
          }
        }
        for (let Ut of this.tooltipViews) At.indexOf(Ut) < 0 && (this.removeTooltipView(Ut), null === (ht = Ut.destroy) || void 0 === ht || ht.call(Ut));
        return pt && (bt.forEach(((tt, ht) => pt[ht] = tt)), pt.length = bt.length), this.input = Lt, this.tooltips = Rt, this.tooltipViews = At, !0
      }
    }

    function uA(tt) {
      let pt = tt.dom.ownerDocument.documentElement;
      return {
        top: 0,
        left: 0,
        bottom: pt.clientHeight,
        right: pt.clientWidth
      }
    }
    const PA = Lt.r.define({
        combine: tt => {
          var pt, ht, Lt;
          return {
            position: Bt.ios ? "absolute" : (null === (pt = tt.find((tt => tt.position))) || void 0 === pt ? void 0 : pt.position) || "fixed",
            parent: (null === (ht = tt.find((tt => tt.parent))) || void 0 === ht ? void 0 : ht.parent) || null,
            tooltipSpace: (null === (Lt = tt.find((tt => tt.tooltipSpace))) || void 0 === Lt ? void 0 : Lt.tooltipSpace) || uA
          }
        }
      }),
      gA = new WeakMap,
      FA = Sp.fromClass(class {
        constructor(tt) {
          this.view = tt, this.above = [], this.inView = !0, this.madeAbsolute = !1, this.lastTransaction = 0, this.measureTimeout = -1;
          let pt = tt.state.facet(PA);
          this.position = pt.position, this.parent = pt.parent, this.classes = tt.themeClasses, this.createContainer(), this.measureReq = {
            read: this.readMeasure.bind(this),
            write: this.writeMeasure.bind(this),
            key: this
          }, this.resizeObserver = "function" == typeof ResizeObserver ? new ResizeObserver((() => this.measureSoon())) : null, this.manager = new WA(tt, yA, ((tt, pt) => this.createTooltip(tt, pt)), (tt => {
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
          let pt = this.manager.update(tt, this.above);
          pt && this.observeIntersection();
          let ht = pt || tt.geometryChanged,
            Lt = tt.state.facet(PA);
          if (Lt.position != this.position && !this.madeAbsolute) {
            this.position = Lt.position;
            for (let tt of this.manager.tooltipViews) tt.dom.style.position = this.position;
            ht = !0
          }
          if (Lt.parent != this.parent) {
            this.parent && this.container.remove(), this.parent = Lt.parent, this.createContainer();
            for (let tt of this.manager.tooltipViews) this.container.appendChild(tt.dom);
            ht = !0
          } else this.parent && this.view.themeClasses != this.classes && (this.classes = this.container.className = this.view.themeClasses);
          ht && this.maybeMeasure()
        }
        createTooltip(tt, pt) {
          let ht = tt.create(this.view),
            Lt = pt ? pt.dom : null;
          if (ht.dom.classList.add("cm-tooltip"), tt.arrow && !ht.dom.querySelector(".cm-tooltip > .cm-tooltip-arrow")) {
            let tt = document.createElement("div");
            tt.className = "cm-tooltip-arrow", ht.dom.appendChild(tt)
          }
          return ht.dom.style.position = this.position, ht.dom.style.top = dA, ht.dom.style.left = "0px", this.container.insertBefore(ht.dom, Lt), ht.mount && ht.mount(this.view), this.resizeObserver && this.resizeObserver.observe(ht.dom), ht
        }
        destroy() {
          var tt, pt, ht;
          this.view.win.removeEventListener("resize", this.measureSoon);
          for (let Lt of this.manager.tooltipViews) Lt.dom.remove(), null === (tt = Lt.destroy) || void 0 === tt || tt.call(Lt);
          this.parent && this.container.remove(), null === (pt = this.resizeObserver) || void 0 === pt || pt.disconnect(), null === (ht = this.intersectionObserver) || void 0 === ht || ht.disconnect(), clearTimeout(this.measureTimeout)
        }
        readMeasure() {
          let tt = 1,
            pt = 1,
            ht = !1;
          if ("fixed" == this.position && this.manager.tooltipViews.length) {
            let {
              dom: tt
            } = this.manager.tooltipViews[0];
            if (Bt.safari) {
              let pt = tt.getBoundingClientRect();
              ht = Math.abs(pt.top + 1e4) > 1 || Math.abs(pt.left) > 1
            } else ht = !!tt.offsetParent && tt.offsetParent != this.container.ownerDocument.body
          }
          if (ht || "absolute" == this.position)
            if (this.parent) {
              let ht = this.parent.getBoundingClientRect();
              ht.width && ht.height && (tt = ht.width / this.parent.offsetWidth, pt = ht.height / this.parent.offsetHeight)
            } else({
              scaleX: tt,
              scaleY: pt
            } = this.view.viewState);
          let Lt = this.view.scrollDOM.getBoundingClientRect(),
            Rt = eh(this.view);
          return {
            visible: {
              left: Lt.left + Rt.left,
              top: Lt.top + Rt.top,
              right: Lt.right - Rt.right,
              bottom: Lt.bottom - Rt.bottom
            },
            parent: this.parent ? this.container.getBoundingClientRect() : this.view.dom.getBoundingClientRect(),
            pos: this.manager.tooltips.map(((tt, pt) => {
              let ht = this.manager.tooltipViews[pt];
              return ht.getCoords ? ht.getCoords(tt.pos) : this.view.coordsAtPos(tt.pos)
            })),
            size: this.manager.tooltipViews.map((tt => {
              let {
                dom: pt
              } = tt;
              return pt.getBoundingClientRect()
            })),
            space: this.view.state.facet(PA).tooltipSpace(this.view),
            scaleX: tt,
            scaleY: pt,
            makeAbsolute: ht
          }
        }
        writeMeasure(tt) {
          var pt;
          if (tt.makeAbsolute) {
            this.madeAbsolute = !0, this.position = "absolute";
            for (let tt of this.manager.tooltipViews) tt.dom.style.position = "absolute"
          }
          let {
            visible: ht,
            space: Lt,
            scaleX: Rt,
            scaleY: At
          } = tt, bt = [];
          for (let Ut = 0; Ut < this.manager.tooltips.length; Ut++) {
            let Gt = this.manager.tooltips[Ut],
              et = this.manager.tooltipViews[Ut],
              {
                dom: kt
              } = et,
              mt = tt.pos[Ut],
              Tt = tt.size[Ut];
            if (!mt || !1 !== Gt.clip && (mt.bottom <= Math.max(ht.top, Lt.top) || mt.top >= Math.min(ht.bottom, Lt.bottom) || mt.right < Math.max(ht.left, Lt.left) - .1 || mt.left > Math.min(ht.right, Lt.right) + .1)) {
              kt.style.top = dA;
              continue
            }
            let Ot = Gt.arrow ? et.dom.querySelector(".cm-tooltip-arrow") : null,
              rt = Ot ? 7 : 0,
              ft = Tt.right - Tt.left,
              Kt = null !== (pt = gA.get(et)) && void 0 !== pt ? pt : Tt.bottom - Tt.top,
              it = et.offset || ZA,
              qt = this.view.textDirection == kp.LTR,
              ot = Tt.width > Lt.right - Lt.left ? qt ? Lt.left : Lt.right - Tt.width : qt ? Math.max(Lt.left, Math.min(mt.left - (Ot ? 14 : 0) + it.x, Lt.right - ft)) : Math.min(Math.max(Lt.left, mt.left - ft + (Ot ? 14 : 0) - it.x), Lt.right - ft),
              It = this.above[Ut];
            !Gt.strictSide && (It ? mt.top - Kt - rt - it.y < Lt.top : mt.bottom + Kt + rt + it.y > Lt.bottom) && It == Lt.bottom - mt.bottom > mt.top - Lt.top && (It = this.above[Ut] = !It);
            let Qt = (It ? mt.top - Lt.top : Lt.bottom - mt.bottom) - rt;
            if (Qt < Kt && !1 !== et.resize) {
              if (Qt < this.view.defaultLineHeight) {
                kt.style.top = dA;
                continue
              }
              gA.set(et, Kt), kt.style.height = (Kt = Qt) / At + "px"
            } else kt.style.height && (kt.style.height = "");
            let Yt = It ? mt.top - Kt - rt - it.y : mt.bottom + rt + it.y,
              Bt = ot + ft;
            if (!0 !== et.overlap)
              for (let tt of bt) tt.left < Bt && tt.right > ot && tt.top < Yt + Kt && tt.bottom > Yt && (Yt = It ? tt.top - Kt - 2 - rt : tt.bottom + rt + 2);
            if ("absolute" == this.position ? (kt.style.top = (Yt - tt.parent.top) / At + "px", nA(kt, (ot - tt.parent.left) / Rt)) : (kt.style.top = Yt / At + "px", nA(kt, ot / Rt)), Ot) {
              let tt = mt.left + (qt ? it.x : -it.x) - (ot + 14 - 7);
              Ot.style.left = tt / Rt + "px"
            }!0 !== et.overlap && bt.push({
              left: ot,
              top: Yt,
              right: Bt,
              bottom: Yt + Kt
            }), kt.classList.toggle("cm-tooltip-above", It), kt.classList.toggle("cm-tooltip-below", !It), et.positioned && et.positioned(tt.space)
          }
        }
        maybeMeasure() {
          if (this.manager.tooltips.length && (this.view.inView && this.view.requestMeasure(this.measureReq), this.inView != this.view.inView && (this.inView = this.view.inView, !this.inView)))
            for (let tt of this.manager.tooltipViews) tt.dom.style.top = dA
        }
      }, {
        eventObservers: {
          scroll() {
            this.maybeMeasure()
          }
        }
      });

    function nA(tt, pt) {
      let ht = parseInt(tt.style.left, 10);
      (isNaN(ht) || Math.abs(pt - ht) > 1) && (tt.style.left = pt + "px")
    }
    const vA = jR.baseTheme({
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
      ZA = {
        x: 0,
        y: 0
      },
      yA = Lt.r.define({
        enables: [FA, vA]
      }),
      NA = Lt.r.define({
        combine: tt => tt.reduce(((tt, pt) => tt.concat(pt)), [])
      });
    class wA {
      static create(tt) {
        return new wA(tt)
      }
      constructor(tt) {
        this.view = tt, this.mounted = !1, this.dom = document.createElement("div"), this.dom.classList.add("cm-tooltip-hover"), this.manager = new WA(tt, NA, ((tt, pt) => this.createHostedView(tt, pt)), (tt => tt.dom.remove()))
      }
      createHostedView(tt, pt) {
        let ht = tt.create(this.view);
        return ht.dom.classList.add("cm-tooltip-section"), this.dom.insertBefore(ht.dom, pt ? pt.dom.nextSibling : this.dom.firstChild), this.mounted && ht.mount && ht.mount(this.view), ht
      }
      mount(tt) {
        for (let pt of this.manager.tooltipViews) pt.mount && pt.mount(tt);
        this.mounted = !0
      }
      positioned(tt) {
        for (let pt of this.manager.tooltipViews) pt.positioned && pt.positioned(tt)
      }
      update(tt) {
        this.manager.update(tt)
      }
      destroy() {
        var tt;
        for (let pt of this.manager.tooltipViews) null === (tt = pt.destroy) || void 0 === tt || tt.call(pt)
      }
      passProp(tt) {
        let pt;
        for (let ht of this.manager.tooltipViews) {
          let Lt = ht[tt];
          if (void 0 !== Lt)
            if (void 0 === pt) pt = Lt;
            else if (pt !== Lt) return
        }
        return pt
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
    const xA = yA.compute([NA], (tt => {
      let pt = tt.facet(NA);
      return 0 === pt.length ? null : {
        pos: Math.min(...pt.map((tt => tt.pos))),
        end: Math.max(...pt.map((tt => {
          var pt;
          return null !== (pt = tt.end) && void 0 !== pt ? pt : tt.pos
        }))),
        create: wA.create,
        above: pt[0].above,
        arrow: pt.some((tt => tt.arrow))
      }
    }));
    class HA {
      constructor(tt, pt, ht, Lt, Rt) {
        this.view = tt, this.source = pt, this.field = ht, this.setHover = Lt, this.hoverTime = Rt, this.hoverTimeout = -1, this.restartTimeout = -1, this.pending = null, this.lastMove = {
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
          lastMove: pt
        } = this, ht = tt.docView.tile.nearest(pt.target);
        if (!ht) return;
        let Lt, Rt = 1;
        if (ht.isWidget()) Lt = ht.posAtStart;
        else {
          if (Lt = tt.posAtCoords(pt), null == Lt) return;
          let ht = tt.coordsAtPos(Lt);
          if (!ht || pt.y < ht.top || pt.y > ht.bottom || pt.x < ht.left - tt.defaultCharacterWidth || pt.x > ht.right + tt.defaultCharacterWidth) return;
          let At = tt.bidiSpans(tt.state.doc.lineAt(Lt)).find((tt => tt.from <= Lt && tt.to >= Lt)),
            bt = At && At.dir == kp.RTL ? -1 : 1;
          Rt = pt.x < ht.left ? -bt : bt
        }
        let At = this.source(tt, Lt, Rt);
        if (null === At || void 0 === At ? void 0 : At.then) {
          let pt = this.pending = {
            pos: Lt
          };
          At.then((ht => {
            this.pending == pt && (this.pending = null, !ht || Array.isArray(ht) && !ht.length || tt.dispatch({
              effects: this.setHover.of(Array.isArray(ht) ? ht : [ht])
            }))
          }), (pt => cp(tt.state, pt, "hover tooltip")))
        } else !At || Array.isArray(At) && !At.length || tt.dispatch({
          effects: this.setHover.of(Array.isArray(At) ? At : [At])
        })
      }
      get tooltip() {
        let tt = this.view.plugin(FA),
          pt = tt ? tt.manager.tooltips.findIndex((tt => tt.create == wA.create)) : -1;
        return pt > -1 ? tt.manager.tooltipViews[pt] : null
      }
      mousemove(tt) {
        var pt, ht;
        this.lastMove = {
          x: tt.clientX,
          y: tt.clientY,
          target: tt.target,
          time: Date.now()
        }, this.hoverTimeout < 0 && (this.hoverTimeout = setTimeout(this.checkHover, this.hoverTime));
        let {
          active: Lt,
          tooltip: Rt
        } = this;
        if (Lt.length && Rt && ! function(tt, pt) {
            let ht, {
              left: Lt,
              right: Rt,
              top: At,
              bottom: bt
            } = tt.getBoundingClientRect();
            if (ht = tt.querySelector(".cm-tooltip-arrow")) {
              let tt = ht.getBoundingClientRect();
              At = Math.min(tt.top, At), bt = Math.max(tt.bottom, bt)
            }
            return pt.clientX >= Lt - VA && pt.clientX <= Rt + VA && pt.clientY >= At - VA && pt.clientY <= bt + VA
          }(Rt.dom, tt) || this.pending) {
          let {
            pos: Rt
          } = Lt[0] || this.pending, At = null !== (ht = null === (pt = Lt[0]) || void 0 === pt ? void 0 : pt.end) && void 0 !== ht ? ht : Rt;
          (Rt == At ? this.view.posAtCoords(this.lastMove) == Rt : function(tt, pt, ht, Lt, Rt) {
            let At = tt.scrollDOM.getBoundingClientRect(),
              bt = tt.documentTop + tt.documentPadding.top + tt.contentHeight;
            if (At.left > Lt || At.right < Lt || At.top > Rt || Math.min(At.bottom, bt) < Rt) return !1;
            let Ut = tt.posAtCoords({
              x: Lt,
              y: Rt
            }, !1);
            return Ut >= pt && Ut <= ht
          }(this.view, Rt, At, tt.clientX, tt.clientY)) || (this.view.dispatch({
            effects: this.setHover.of([])
          }), this.pending = null)
        }
      }
      mouseleave(tt) {
        clearTimeout(this.hoverTimeout), this.hoverTimeout = -1;
        let {
          active: pt
        } = this;
        if (pt.length) {
          let {
            tooltip: pt
          } = this;
          pt && pt.dom.contains(tt.relatedTarget) ? this.watchTooltipLeave(pt.dom) : this.view.dispatch({
            effects: this.setHover.of([])
          })
        }
      }
      watchTooltipLeave(tt) {
        let pt = ht => {
          tt.removeEventListener("mouseleave", pt), this.active.length && !this.view.dom.contains(ht.relatedTarget) && this.view.dispatch({
            effects: this.setHover.of([])
          })
        };
        tt.addEventListener("mouseleave", pt)
      }
      destroy() {
        clearTimeout(this.hoverTimeout), clearTimeout(this.restartTimeout), this.view.dom.removeEventListener("mouseleave", this.mouseleave), this.view.dom.removeEventListener("mousemove", this.mousemove)
      }
    }
    const VA = 4;

    function cA(tt) {
      let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        ht = Lt.H.define(),
        Rt = Lt.K.define({
          create: () => [],
          update(tt, Rt) {
            if (tt.length && (pt.hideOnChange && (Rt.docChanged || Rt.selection) ? tt = [] : pt.hideOn && (tt = tt.filter((tt => !pt.hideOn(Rt, tt)))), Rt.docChanged)) {
              let pt = [];
              for (let ht of tt) {
                let tt = Rt.changes.mapPos(ht.pos, -1, Lt.u.TrackDel);
                if (null != tt) {
                  let Lt = Object.assign(Object.create(null), ht);
                  Lt.pos = tt, null != Lt.end && (Lt.end = Rt.changes.mapPos(Lt.end)), pt.push(Lt)
                }
              }
              tt = pt
            }
            for (let pt of Rt.effects) pt.is(ht) && (tt = pt.value), pt.is(aA) && (tt = []);
            return tt
          },
          provide: tt => NA.from(tt)
        });
      return {
        active: Rt,
        extension: [Rt, Sp.define((Lt => new HA(Lt, tt, Rt, ht, pt.hoverTime || 300))), xA]
      }
    }

    function zA(tt, pt) {
      let ht = tt.plugin(FA);
      if (!ht) return null;
      let Lt = ht.manager.tooltips.indexOf(pt);
      return Lt < 0 ? null : ht.manager.tooltipViews[Lt]
    }
    const aA = Lt.H.define();
    const EA = Lt.r.define({
      combine(tt) {
        let pt, ht;
        for (let Lt of tt) pt = pt || Lt.topContainer, ht = ht || Lt.bottomContainer;
        return {
          topContainer: pt,
          bottomContainer: ht
        }
      }
    });

    function SA(tt, pt) {
      let ht = tt.plugin(JA),
        Lt = ht ? ht.specs.indexOf(pt) : -1;
      return Lt > -1 ? ht.panels[Lt] : null
    }
    const JA = Sp.fromClass(class {
      constructor(tt) {
        this.input = tt.state.facet(hb), this.specs = this.input.filter((tt => tt)), this.panels = this.specs.map((pt => pt(tt)));
        let pt = tt.state.facet(EA);
        this.top = new tb(tt, !0, pt.topContainer), this.bottom = new tb(tt, !1, pt.bottomContainer), this.top.sync(this.panels.filter((tt => tt.top))), this.bottom.sync(this.panels.filter((tt => !tt.top)));
        for (let ht of this.panels) ht.dom.classList.add("cm-panel"), ht.mount && ht.mount()
      }
      update(tt) {
        let pt = tt.state.facet(EA);
        this.top.container != pt.topContainer && (this.top.sync([]), this.top = new tb(tt.view, !0, pt.topContainer)), this.bottom.container != pt.bottomContainer && (this.bottom.sync([]), this.bottom = new tb(tt.view, !1, pt.bottomContainer)), this.top.syncClasses(), this.bottom.syncClasses();
        let ht = tt.state.facet(hb);
        if (ht != this.input) {
          let pt = ht.filter((tt => tt)),
            Lt = [],
            Rt = [],
            At = [],
            bt = [];
          for (let ht of pt) {
            let pt, Ut = this.specs.indexOf(ht);
            Ut < 0 ? (pt = ht(tt.view), bt.push(pt)) : (pt = this.panels[Ut], pt.update && pt.update(tt)), Lt.push(pt), (pt.top ? Rt : At).push(pt)
          }
          this.specs = pt, this.panels = Lt, this.top.sync(Rt), this.bottom.sync(At);
          for (let tt of bt) tt.dom.classList.add("cm-panel"), tt.mount && tt.mount()
        } else
          for (let Lt of this.panels) Lt.update && Lt.update(tt)
      }
      destroy() {
        this.top.sync([]), this.bottom.sync([])
      }
    }, {
      provide: tt => jR.scrollMargins.of((pt => {
        let ht = pt.plugin(tt);
        return ht && {
          top: ht.top.scrollMargin(),
          bottom: ht.bottom.scrollMargin()
        }
      }))
    });
    class tb {
      constructor(tt, pt, ht) {
        this.view = tt, this.top = pt, this.container = ht, this.dom = void 0, this.classes = "", this.panels = [], this.syncClasses()
      }
      sync(tt) {
        for (let pt of this.panels) pt.destroy && tt.indexOf(pt) < 0 && pt.destroy();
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
        for (let pt of this.panels)
          if (pt.dom.parentNode == this.dom) {
            for (; tt != pt.dom;) tt = pb(tt);
            tt = tt.nextSibling
          } else this.dom.insertBefore(pt.dom, tt);
        for (; tt;) tt = pb(tt)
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

    function pb(tt) {
      let pt = tt.nextSibling;
      return tt.remove(), pt
    }
    const hb = Lt.r.define({
      enables: JA
    });

    function Lb(tt, pt) {
      let ht, Rt = new Promise((tt => ht = tt)),
        At = tt => function(tt, pt, ht) {
          let Lt = pt.content ? pt.content(tt, (() => bt(null))) : null;
          if (!Lt) {
            if (Lt = (0, mt.e)("form"), pt.input) {
              let tt = (0, mt.e)("input", pt.input);
              /^(text|password|number|email|tel|url)$/.test(tt.type) && tt.classList.add("cm-textfield"), tt.name || (tt.name = "input"), Lt.appendChild((0, mt.e)("label", (pt.label || "") + ": ", tt))
            } else Lt.appendChild(document.createTextNode(pt.label || ""));
            Lt.appendChild(document.createTextNode(" ")), Lt.appendChild((0, mt.e)("button", {
              class: "cm-button",
              type: "submit"
            }, pt.submitLabel || "OK"))
          }
          let Rt = "FORM" == Lt.nodeName ? [Lt] : Lt.querySelectorAll("form");
          for (let Ut = 0; Ut < Rt.length; Ut++) {
            let tt = Rt[Ut];
            tt.addEventListener("keydown", (pt => {
              27 == pt.keyCode ? (pt.preventDefault(), bt(null)) : 13 == pt.keyCode && (pt.preventDefault(), bt(tt))
            })), tt.addEventListener("submit", (pt => {
              pt.preventDefault(), bt(tt)
            }))
          }
          let At = (0, mt.e)("div", Lt, (0, mt.e)("button", {
            onclick: () => bt(null),
            "aria-label": tt.state.phrase("close"),
            class: "cm-dialog-close",
            type: "button"
          }, ["\xd7"]));
          pt.class && (At.className = pt.class);

          function bt(pt) {
            At.contains(At.ownerDocument.activeElement) && tt.focus(), ht(pt)
          }
          return At.classList.add("cm-dialog"), {
            dom: At,
            top: pt.top,
            mount: () => {
              if (pt.focus) {
                let tt;
                tt = "string" == typeof pt.focus ? Lt.querySelector(pt.focus) : Lt.querySelector("input") || Lt.querySelector("button"), tt && "select" in tt ? tt.select() : tt && "focus" in tt && tt.focus()
              }
            }
          }
        }(tt, pt, ht);
      tt.state.field(Rb, !1) ? tt.dispatch({
        effects: Ab.of(At)
      }) : tt.dispatch({
        effects: Lt.H.appendConfig.of(Rb.init((() => [At])))
      });
      let bt = bb.of(At);
      return {
        close: bt,
        result: Rt.then((pt => ((tt.win.queueMicrotask || (pt => tt.win.setTimeout(pt, 10)))((() => {
          tt.state.field(Rb).indexOf(At) > -1 && tt.dispatch({
            effects: bt
          })
        })), pt)))
      }
    }
    const Rb = Lt.K.define({
        create: () => [],
        update(tt, pt) {
          for (let ht of pt.effects) ht.is(Ab) ? tt = [ht.value].concat(tt) : ht.is(bb) && (tt = tt.filter((tt => tt != ht.value)));
          return tt
        },
        provide: tt => hb.computeN([tt], (pt => pt.field(tt)))
      }),
      Ab = Lt.H.define(),
      bb = Lt.H.define();
    class Ub extends Lt.D {
      compare(tt) {
        return this == tt || this.constructor == tt.constructor && this.eq(tt)
      }
      eq(tt) {
        return !1
      }
      destroy(tt) {}
    }
    Ub.prototype.elementClass = "", Ub.prototype.toDOM = void 0, Ub.prototype.mapMode = Lt.u.TrackBefore, Ub.prototype.startSide = Ub.prototype.endSide = -1, Ub.prototype.point = !0;
    const Gb = Lt.r.define(),
      eb = Lt.r.define(),
      kb = {
        class: "",
        renderEmptyElements: !1,
        elementStyle: "",
        markers: () => Lt.B.empty,
        lineMarker: () => null,
        widgetMarker: () => null,
        lineMarkerChange: null,
        initialSpacer: null,
        updateSpacer: null,
        domEventHandlers: {},
        side: "before"
      },
      mb = Lt.r.define();

    function Tb(tt) {
      return [rb(), mb.of({
        ...kb,
        ...tt
      })]
    }
    const Ob = Lt.r.define({
      combine: tt => tt.some((tt => tt))
    });

    function rb(tt) {
      let pt = [fb];
      return tt && !1 === tt.fixed && pt.push(Ob.of(!0)), pt
    }
    const fb = Sp.fromClass(class {
      constructor(tt) {
        this.view = tt, this.domAfter = null, this.prevViewport = tt.viewport, this.dom = document.createElement("div"), this.dom.className = "cm-gutters cm-gutters-before", this.dom.setAttribute("aria-hidden", "true"), this.dom.style.minHeight = this.view.contentHeight / this.view.scaleY + "px", this.gutters = tt.state.facet(mb).map((pt => new ob(tt, pt))), this.fixed = !tt.state.facet(Ob);
        for (let pt of this.gutters) "after" == pt.config.side ? this.getDOMAfter().appendChild(pt.dom) : this.dom.appendChild(pt.dom);
        this.fixed && (this.dom.style.position = "sticky"), this.syncGutters(!1), tt.scrollDOM.insertBefore(this.dom, tt.contentDOM)
      }
      getDOMAfter() {
        return this.domAfter || (this.domAfter = document.createElement("div"), this.domAfter.className = "cm-gutters cm-gutters-after", this.domAfter.setAttribute("aria-hidden", "true"), this.domAfter.style.minHeight = this.view.contentHeight / this.view.scaleY + "px", this.domAfter.style.position = this.fixed ? "sticky" : "", this.view.scrollDOM.appendChild(this.domAfter)), this.domAfter
      }
      update(tt) {
        if (this.updateGutters(tt)) {
          let pt = this.prevViewport,
            ht = tt.view.viewport,
            Lt = Math.min(pt.to, ht.to) - Math.max(pt.from, ht.from);
          this.syncGutters(Lt < .8 * (ht.to - ht.from))
        }
        if (tt.geometryChanged) {
          let tt = this.view.contentHeight / this.view.scaleY + "px";
          this.dom.style.minHeight = tt, this.domAfter && (this.domAfter.style.minHeight = tt)
        }
        this.view.state.facet(Ob) != !this.fixed && (this.fixed = !this.fixed, this.dom.style.position = this.fixed ? "sticky" : "", this.domAfter && (this.domAfter.style.position = this.fixed ? "sticky" : "")), this.prevViewport = tt.view.viewport
      }
      syncGutters(tt) {
        let pt = this.dom.nextSibling;
        tt && (this.dom.remove(), this.domAfter && this.domAfter.remove());
        let ht = Lt.B.iter(this.view.state.facet(Gb), this.view.viewport.from),
          Rt = [],
          At = this.gutters.map((tt => new qb(tt, this.view.viewport, -this.view.documentPadding.top)));
        for (let Lt of this.view.viewportLineBlocks)
          if (Rt.length && (Rt = []), Array.isArray(Lt.type)) {
            let tt = !0;
            for (let pt of Lt.type)
              if (pt.type == st.Text && tt) {
                ib(ht, Rt, pt.from);
                for (let tt of At) tt.line(this.view, pt, Rt);
                tt = !1
              } else if (pt.widget)
              for (let tt of At) tt.widget(this.view, pt)
          } else if (Lt.type == st.Text) {
          ib(ht, Rt, Lt.from);
          for (let tt of At) tt.line(this.view, Lt, Rt)
        } else if (Lt.widget)
          for (let tt of At) tt.widget(this.view, Lt);
        for (let Lt of At) Lt.finish();
        tt && (this.view.scrollDOM.insertBefore(this.dom, pt), this.domAfter && this.view.scrollDOM.appendChild(this.domAfter))
      }
      updateGutters(tt) {
        let pt = tt.startState.facet(mb),
          ht = tt.state.facet(mb),
          Rt = tt.docChanged || tt.heightChanged || tt.viewportChanged || !Lt.B.eq(tt.startState.facet(Gb), tt.state.facet(Gb), tt.view.viewport.from, tt.view.viewport.to);
        if (pt == ht)
          for (let Lt of this.gutters) Lt.update(tt) && (Rt = !0);
        else {
          Rt = !0;
          let Lt = [];
          for (let Rt of ht) {
            let ht = pt.indexOf(Rt);
            ht < 0 ? Lt.push(new ob(this.view, Rt)) : (this.gutters[ht].update(tt), Lt.push(this.gutters[ht]))
          }
          for (let tt of this.gutters) tt.dom.remove(), Lt.indexOf(tt) < 0 && tt.destroy();
          for (let tt of Lt) "after" == tt.config.side ? this.getDOMAfter().appendChild(tt.dom) : this.dom.appendChild(tt.dom);
          this.gutters = Lt
        }
        return Rt
      }
      destroy() {
        for (let tt of this.gutters) tt.destroy();
        this.dom.remove(), this.domAfter && this.domAfter.remove()
      }
    }, {
      provide: tt => jR.scrollMargins.of((pt => {
        let ht = pt.plugin(tt);
        if (!ht || 0 == ht.gutters.length || !ht.fixed) return null;
        let Lt = ht.dom.offsetWidth * pt.scaleX,
          Rt = ht.domAfter ? ht.domAfter.offsetWidth * pt.scaleX : 0;
        return pt.textDirection == kp.LTR ? {
          left: Lt,
          right: Rt
        } : {
          right: Lt,
          left: Rt
        }
      }))
    });

    function Kb(tt) {
      return Array.isArray(tt) ? tt : [tt]
    }

    function ib(tt, pt, ht) {
      for (; tt.value && tt.from <= ht;) tt.from == ht && pt.push(tt.value), tt.next()
    }
    class qb {
      constructor(tt, pt, ht) {
        this.gutter = tt, this.height = ht, this.i = 0, this.cursor = Lt.B.iter(tt.markers, pt.from)
      }
      addElement(tt, pt, ht) {
        let {
          gutter: Lt
        } = this, Rt = (pt.top - this.height) / tt.scaleY, At = pt.height / tt.scaleY;
        if (this.i == Lt.elements.length) {
          let pt = new Ib(tt, At, Rt, ht);
          Lt.elements.push(pt), Lt.dom.appendChild(pt.dom)
        } else Lt.elements[this.i].update(tt, At, Rt, ht);
        this.height = pt.bottom, this.i++
      }
      line(tt, pt, ht) {
        let Lt = [];
        ib(this.cursor, Lt, pt.from), ht.length && (Lt = Lt.concat(ht));
        let Rt = this.gutter.config.lineMarker(tt, pt, Lt);
        Rt && Lt.unshift(Rt);
        let At = this.gutter;
        (0 != Lt.length || At.config.renderEmptyElements) && this.addElement(tt, pt, Lt)
      }
      widget(tt, pt) {
        let ht = this.gutter.config.widgetMarker(tt, pt.widget, pt),
          Lt = ht ? [ht] : null;
        for (let Rt of tt.state.facet(eb)) {
          let ht = Rt(tt, pt.widget, pt);
          ht && (Lt || (Lt = [])).push(ht)
        }
        Lt && this.addElement(tt, pt, Lt)
      }
      finish() {
        let tt = this.gutter;
        for (; tt.elements.length > this.i;) {
          let pt = tt.elements.pop();
          tt.dom.removeChild(pt.dom), pt.destroy()
        }
      }
    }
    class ob {
      constructor(tt, pt) {
        this.view = tt, this.config = pt, this.elements = [], this.spacer = null, this.dom = document.createElement("div"), this.dom.className = "cm-gutter" + (this.config.class ? " " + this.config.class : "");
        for (let ht in pt.domEventHandlers) this.dom.addEventListener(ht, (Lt => {
          let Rt, At = Lt.target;
          if (At != this.dom && this.dom.contains(At)) {
            for (; At.parentNode != this.dom;) At = At.parentNode;
            let tt = At.getBoundingClientRect();
            Rt = (tt.top + tt.bottom) / 2
          } else Rt = Lt.clientY;
          let bt = tt.lineBlockAtHeight(Rt - tt.documentTop);
          pt.domEventHandlers[ht](tt, bt, Lt) && Lt.preventDefault()
        }));
        this.markers = Kb(pt.markers(tt)), pt.initialSpacer && (this.spacer = new Ib(tt, 0, 0, [pt.initialSpacer(tt)]), this.dom.appendChild(this.spacer.dom), this.spacer.dom.style.cssText += "visibility: hidden; pointer-events: none")
      }
      update(tt) {
        let pt = this.markers;
        if (this.markers = Kb(this.config.markers(tt.view)), this.spacer && this.config.updateSpacer) {
          let pt = this.config.updateSpacer(this.spacer.markers[0], tt);
          pt != this.spacer.markers[0] && this.spacer.update(tt.view, 0, 0, [pt])
        }
        let ht = tt.view.viewport;
        return !Lt.B.eq(this.markers, pt, ht.from, ht.to) || !!this.config.lineMarkerChange && this.config.lineMarkerChange(tt)
      }
      destroy() {
        for (let tt of this.elements) tt.destroy()
      }
    }
    class Ib {
      constructor(tt, pt, ht, Lt) {
        this.height = -1, this.above = 0, this.markers = [], this.dom = document.createElement("div"), this.dom.className = "cm-gutterElement", this.update(tt, pt, ht, Lt)
      }
      update(tt, pt, ht, Lt) {
        this.height != pt && (this.height = pt, this.dom.style.height = pt + "px"), this.above != ht && (this.dom.style.marginTop = (this.above = ht) ? ht + "px" : ""),
          function(tt, pt) {
            if (tt.length != pt.length) return !1;
            for (let ht = 0; ht < tt.length; ht++)
              if (!tt[ht].compare(pt[ht])) return !1;
            return !0
          }(this.markers, Lt) || this.setMarkers(tt, Lt)
      }
      setMarkers(tt, pt) {
        let ht = "cm-gutterElement",
          Lt = this.dom.firstChild;
        for (let Rt = 0, At = 0;;) {
          let bt = At,
            Ut = Rt < pt.length ? pt[Rt++] : null,
            Gt = !1;
          if (Ut) {
            let tt = Ut.elementClass;
            tt && (ht += " " + tt);
            for (let pt = At; pt < this.markers.length; pt++)
              if (this.markers[pt].compare(Ut)) {
                bt = pt, Gt = !0;
                break
              }
          } else bt = this.markers.length;
          for (; At < bt;) {
            let tt = this.markers[At++];
            if (tt.toDOM) {
              tt.destroy(Lt);
              let pt = Lt.nextSibling;
              Lt.remove(), Lt = pt
            }
          }
          if (!Ut) break;
          Ut.toDOM && (Gt ? Lt = Lt.nextSibling : this.dom.insertBefore(Ut.toDOM(tt), Lt)), Gt && At++
        }
        this.dom.className = ht, this.markers = pt
      }
      destroy() {
        this.setMarkers(null, [])
      }
    }
    const Qb = Lt.r.define(),
      Yb = Lt.r.define(),
      Bb = Lt.r.define({
        combine: tt => (0, Lt.X)(tt, {
          formatNumber: String,
          domEventHandlers: {}
        }, {
          domEventHandlers(tt, pt) {
            let ht = Object.assign({}, tt);
            for (let Lt in pt) {
              let tt = ht[Lt],
                Rt = pt[Lt];
              ht[Lt] = tt ? (pt, ht, Lt) => tt(pt, ht, Lt) || Rt(pt, ht, Lt) : Rt
            }
            return ht
          }
        })
      });
    class Db extends Ub {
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

    function Mb(tt, pt) {
      return tt.state.facet(Bb).formatNumber(pt, tt.state)
    }
    const Cb = mb.compute([Bb], (tt => ({
      class: "cm-lineNumbers",
      renderEmptyElements: !1,
      markers: tt => tt.state.facet(Qb),
      lineMarker: (tt, pt, ht) => ht.some((tt => tt.toDOM)) ? null : new Db(Mb(tt, tt.state.doc.lineAt(pt.from).number)),
      widgetMarker: (tt, pt, ht) => {
        for (let Lt of tt.state.facet(Yb)) {
          let Rt = Lt(tt, pt, ht);
          if (Rt) return Rt
        }
        return null
      },
      lineMarkerChange: tt => tt.startState.facet(Bb) != tt.state.facet(Bb),
      initialSpacer: tt => new Db(Mb(tt, lb(tt.state.doc.lines))),
      updateSpacer(tt, pt) {
        let ht = Mb(pt.view, lb(pt.view.state.doc.lines));
        return ht == tt.number ? tt : new Db(ht)
      },
      domEventHandlers: tt.facet(Bb).domEventHandlers,
      side: "before"
    })));

    function jb() {
      let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [Bb.of(tt), rb(), Cb]
    }

    function lb(tt) {
      let pt = 9;
      for (; pt < tt;) pt = 10 * pt + 9;
      return pt
    }
    const Xb = new class extends Ub {
        constructor() {
          super(...arguments), this.elementClass = "cm-activeLineGutter"
        }
      },
      sb = Gb.compute(["selection"], (tt => {
        let pt = [],
          ht = -1;
        for (let Lt of tt.selection.CK) {
          let Rt = tt.doc.lineAt(Lt.head).from;
          Rt > ht && (ht = Rt, pt.push(Xb.range(Rt)))
        }
        return Lt.B.of(pt)
      }));

    function db() {
      return sb
    }
  },
  57355: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => Lt,
      f: () => Ot,
      j: () => bt,
      m: () => kt,
      p: () => et,
      q: () => Wt,
      s: () => Pt,
      t: () => ut,
      v: () => rt
    });
    const Lt = 1024;
    let Rt = 0;
    class At {
      constructor(tt, pt) {
        this.from = tt, this.to = pt
      }
    }
    class bt {
      constructor() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        this.id = Rt++, this.perNode = !!tt.perNode, this.deserialize = tt.deserialize || (() => {
          throw new Error("This node type doesn't define a deserialize function")
        }), this.combine = tt.combine || null
      }
      add(tt) {
        if (this.perNode) throw new RangeError("Can't add per-node props to node types");
        return "function" != typeof tt && (tt = et.match(tt)), pt => {
          let ht = tt(pt);
          return void 0 === ht ? null : [this, ht]
        }
      }
    }
    bt.closedBy = new bt({
      deserialize: tt => tt.split(" ")
    }), bt.openedBy = new bt({
      deserialize: tt => tt.split(" ")
    }), bt.group = new bt({
      deserialize: tt => tt.split(" ")
    }), bt.isolate = new bt({
      deserialize: tt => {
        if (tt && "rtl" != tt && "ltr" != tt && "auto" != tt) throw new RangeError("Invalid value for isolate: " + tt);
        return tt || "auto"
      }
    }), bt.contextHash = new bt({
      perNode: !0
    }), bt.lookAhead = new bt({
      perNode: !0
    }), bt.mounted = new bt({
      perNode: !0
    });
    class Ut {
      constructor(tt, pt, ht) {
        let Lt = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        this.tree = tt, this.overlay = pt, this.parser = ht, this.bracketed = Lt
      }
      static get(tt) {
        return tt && tt.props && tt.props[bt.mounted.id]
      }
    }
    const Gt = Object.create(null);
    class et {
      constructor(tt, pt, ht) {
        let Lt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        this.name = tt, this.props = pt, this.id = ht, this.flags = Lt
      }
      static define(tt) {
        let pt = tt.props && tt.props.length ? Object.create(null) : Gt,
          ht = (tt.top ? 1 : 0) | (tt.skipped ? 2 : 0) | (tt.error ? 4 : 0) | (null == tt.name ? 8 : 0),
          Lt = new et(tt.name || "", pt, tt.id, ht);
        if (tt.props)
          for (let Rt of tt.props)
            if (Array.isArray(Rt) || (Rt = Rt(Lt)), Rt) {
              if (Rt[0].perNode) throw new RangeError("Can't store a per-node prop on a node type");
              pt[Rt[0].id] = Rt[1]
            } return Lt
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
          let pt = this.prop(bt.group);
          return !!pt && pt.indexOf(tt) > -1
        }
        return this.id == tt
      }
      static match(tt) {
        let pt = Object.create(null);
        for (let ht in tt)
          for (let Lt of ht.split(" ")) pt[Lt] = tt[ht];
        return tt => {
          for (let ht = tt.prop(bt.group), Lt = -1; Lt < (ht ? ht.length : 0); Lt++) {
            let Rt = pt[Lt < 0 ? tt.name : ht[Lt]];
            if (Rt) return Rt
          }
        }
      }
    }
    et.none = new et("", Object.create(null), 0, 8);
    class kt {
      constructor(tt) {
        this.types = tt;
        for (let pt = 0; pt < tt.length; pt++)
          if (tt[pt].id != pt) throw new RangeError("Node type ids should correspond to array positions when creating a node set")
      }
      extend() {
        let tt = [];
        for (var pt = arguments.length, ht = new Array(pt), Lt = 0; Lt < pt; Lt++) ht[Lt] = arguments[Lt];
        for (let Rt of this.types) {
          let pt = null;
          for (let tt of ht) {
            let ht = tt(Rt);
            if (ht) {
              pt || (pt = Object.assign({}, Rt.props));
              let tt = ht[1],
                Lt = ht[0];
              Lt.combine && Lt.id in pt && (tt = Lt.combine(pt[Lt.id], tt)), pt[Lt.id] = tt
            }
          }
          tt.push(pt ? new et(Rt.name, pt, Rt.id, Rt.flags) : Rt)
        }
        return new kt(tt)
      }
    }
    const mt = new WeakMap,
      Tt = new WeakMap;
    var Ot;
    ! function(tt) {
      tt[tt.ExcludeBuffers = 1] = "ExcludeBuffers", tt[tt.IncludeAnonymous = 2] = "IncludeAnonymous", tt[tt.IgnoreMounts = 4] = "IgnoreMounts", tt[tt.IgnoreOverlays = 8] = "IgnoreOverlays", tt[tt.EnterBracketed = 16] = "EnterBracketed"
    }(Ot || (Ot = {}));
    class rt {
      constructor(tt, pt, ht, Lt, Rt) {
        if (this.type = tt, this.children = pt, this.positions = ht, this.length = Lt, this.props = null, Rt && Rt.length) {
          this.props = Object.create(null);
          for (let [tt, pt] of Rt) this.props["number" == typeof tt ? tt : tt.id] = pt
        }
      }
      toString() {
        let tt = Ut.get(this);
        if (tt && !tt.overlay) return tt.tree.toString();
        let pt = "";
        for (let ht of this.children) {
          let tt = ht.toString();
          tt && (pt && (pt += ","), pt += tt)
        }
        return this.type.name ? (/\W/.test(this.type.name) && !this.type.isError ? JSON.stringify(this.type.name) : this.type.name) + (pt.length ? "(" + pt + ")" : "") : pt
      }
      cursor() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return new jt(this.topNode, tt)
      }
      cursorAt(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          ht = mt.get(this) || this.topNode,
          Lt = new jt(ht);
        return Lt.moveTo(tt, pt), mt.set(this, Lt._tree), Lt
      }
      get topNode() {
        return new It(this, 0, 0, null)
      }
      resolve(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          ht = qt(mt.get(this) || this.topNode, tt, pt, !1);
        return mt.set(this, ht), ht
      }
      resolveInner(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          ht = qt(Tt.get(this) || this.topNode, tt, pt, !0);
        return Tt.set(this, ht), ht
      }
      resolveStack(tt) {
        return function(tt, pt, ht) {
          let Lt = tt.resolveInner(pt, ht),
            Rt = null;
          for (let At = Lt instanceof It ? Lt : Lt.context.parent; At; At = At.parent)
            if (At.index < 0) {
              let tt = At.parent;
              (Rt || (Rt = [Lt])).push(tt.resolve(pt, ht)), At = tt
            } else {
              let tt = Ut.get(At.tree);
              if (tt && tt.overlay && tt.overlay[0].from <= pt && tt.overlay[tt.overlay.length - 1].to >= pt) {
                let bt = new It(tt.tree, tt.overlay[0].from + At.from, -1, At);
                (Rt || (Rt = [Lt])).push(qt(bt, pt, ht, !1))
              }
            } return Rt ? Mt(Rt) : Lt
        }(this, tt, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0)
      }
      iterate(tt) {
        let {
          enter: pt,
          leave: ht,
          from: Lt = 0,
          to: Rt = this.length
        } = tt, At = tt.mode || 0, bt = (At & Ot.IncludeAnonymous) > 0;
        for (let Ut = this.cursor(At | Ot.IncludeAnonymous);;) {
          let tt = !1;
          if (Ut.from <= Rt && Ut.to >= Lt && (!bt && Ut.type.isAnonymous || !1 !== pt(Ut))) {
            if (Ut.firstChild()) continue;
            tt = !0
          }
          for (; tt && ht && (bt || !Ut.type.isAnonymous) && ht(Ut), !Ut.nextSibling();) {
            if (!Ut.parent()) return;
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
          for (let pt in this.props) tt.push([+pt, this.props[pt]]);
        return tt
      }
      balance() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        return this.children.length <= 8 ? this : dt(et.none, this.children, this.positions, 0, this.children.length, 0, this.length, ((tt, pt, ht) => new rt(this.type, tt, pt, ht, this.propValues)), tt.makeTree || ((tt, pt, ht) => new rt(et.none, tt, pt, ht)))
      }
      static build(tt) {
        return function(tt) {
          var pt;
          let {
            buffer: ht,
            nodeSet: Rt,
            maxBufferLength: At = Lt,
            reused: Ut = [],
            minRepeatType: Gt = Rt.types.length
          } = tt, et = Array.isArray(ht) ? new ft(ht, ht.length) : ht, kt = Rt.types, mt = 0, Tt = 0;

          function Ot(tt, pt, ht, Lt, bt, rt) {
            let {
              id: ft,
              start: Bt,
              end: Dt,
              size: Mt
            } = et, Ct = Tt, jt = mt;
            if (Mt < 0) {
              if (et.next(), -1 == Mt) {
                let pt = Ut[ft];
                return ht.push(pt), void Lt.push(Bt - tt)
              }
              if (-3 == Mt) return void(mt = ft);
              if (-4 == Mt) return void(Tt = ft);
              throw new RangeError(`Unrecognized record size: ${Mt}`)
            }
            let lt, Xt, st = kt[ft],
              Wt = Bt - tt;
            if (Dt - Bt <= At && (Xt = Qt(et.pos - pt, bt))) {
              let pt = new Uint16Array(Xt.size - Xt.skip),
                ht = et.pos - Xt.size,
                Lt = pt.length;
              for (; et.pos > ht;) Lt = Yt(Xt.start, pt, Lt);
              lt = new Kt(pt, Dt - Xt.start, Rt), Wt = Xt.start - tt
            } else {
              let tt = et.pos - Mt;
              et.next();
              let pt = [],
                ht = [],
                Lt = ft >= Gt ? ft : -1,
                Rt = 0,
                bt = Dt;
              for (; et.pos > tt;) Lt >= 0 && et.id == Lt && et.size >= 0 ? (et.end <= bt - At && (ot(pt, ht, Bt, Rt, et.end, bt, Lt, Ct, jt), Rt = pt.length, bt = et.end), et.next()) : rt > 2500 ? it(Bt, tt, pt, ht) : Ot(Bt, tt, pt, ht, Lt, rt + 1);
              if (Lt >= 0 && Rt > 0 && Rt < pt.length && ot(pt, ht, Bt, Rt, Bt, bt, Lt, Ct, jt), pt.reverse(), ht.reverse(), Lt > -1 && Rt > 0) {
                let tt = qt(st, jt);
                lt = dt(st, pt, ht, 0, pt.length, 0, Dt - Bt, tt, tt)
              } else lt = It(st, pt, ht, Dt - Bt, Ct - Dt, jt)
            }
            ht.push(lt), Lt.push(Wt)
          }

          function it(tt, pt, ht, Lt) {
            let bt = [],
              Ut = 0,
              Gt = -1;
            for (; et.pos > pt;) {
              let {
                id: tt,
                start: pt,
                end: ht,
                size: Lt
              } = et;
              if (Lt > 4) et.next();
              else {
                if (Gt > -1 && pt < Gt) break;
                Gt < 0 && (Gt = ht - At), bt.push(tt, pt, ht), Ut++, et.next()
              }
            }
            if (Ut) {
              let pt = new Uint16Array(4 * Ut),
                At = bt[bt.length - 2];
              for (let tt = bt.length - 3, ht = 0; tt >= 0; tt -= 3) pt[ht++] = bt[tt], pt[ht++] = bt[tt + 1] - At, pt[ht++] = bt[tt + 2] - At, pt[ht++] = ht;
              ht.push(new Kt(pt, bt[2] - At, Rt)), Lt.push(At - tt)
            }
          }

          function qt(tt, pt) {
            return (ht, Lt, Rt) => {
              let At, Ut, Gt = 0,
                et = ht.length - 1;
              if (et >= 0 && (At = ht[et]) instanceof rt) {
                if (!et && At.type == tt && At.length == Rt) return At;
                (Ut = At.prop(bt.lookAhead)) && (Gt = Lt[et] + At.length + Ut)
              }
              return It(tt, ht, Lt, Rt, Gt, pt)
            }
          }

          function ot(tt, pt, ht, Lt, At, bt, Ut, Gt, et) {
            let kt = [],
              mt = [];
            for (; tt.length > Lt;) kt.push(tt.pop()), mt.push(pt.pop() + ht - At);
            tt.push(It(Rt.types[Ut], kt, mt, bt - At, Gt - bt, et)), pt.push(At - ht)
          }

          function It(tt, pt, ht, Lt, Rt, At, Ut) {
            if (At) {
              let tt = [bt.contextHash, At];
              Ut = Ut ? [tt].concat(Ut) : [tt]
            }
            if (Rt > 25) {
              let tt = [bt.lookAhead, Rt];
              Ut = Ut ? [tt].concat(Ut) : [tt]
            }
            return new rt(tt, pt, ht, Lt, Ut)
          }

          function Qt(tt, pt) {
            let ht = et.fork(),
              Lt = 0,
              Rt = 0,
              bt = 0,
              Ut = ht.end - At,
              kt = {
                size: 0,
                start: 0,
                skip: 0
              };
            tt: for (let At = ht.pos - tt; ht.pos > At;) {
              let tt = ht.size;
              if (ht.id == pt && tt >= 0) {
                kt.size = Lt, kt.start = Rt, kt.skip = bt, bt += 4, Lt += 4, ht.next();
                continue
              }
              let et = ht.pos - tt;
              if (tt < 0 || et < At || ht.start < Ut) break;
              let mt = ht.id >= Gt ? 4 : 0,
                Tt = ht.start;
              for (ht.next(); ht.pos > et;) {
                if (ht.size < 0) {
                  if (-3 != ht.size && -4 != ht.size) break tt;
                  mt += 4
                } else ht.id >= Gt && (mt += 4);
                ht.next()
              }
              Rt = Tt, Lt += tt, bt += mt
            }
            return (pt < 0 || Lt == tt) && (kt.size = Lt, kt.start = Rt, kt.skip = bt), kt.size > 4 ? kt : void 0
          }

          function Yt(tt, pt, ht) {
            let {
              id: Lt,
              start: Rt,
              end: At,
              size: bt
            } = et;
            if (et.next(), bt >= 0 && Lt < Gt) {
              let Ut = ht;
              if (bt > 4) {
                let Lt = et.pos - (bt - 4);
                for (; et.pos > Lt;) ht = Yt(tt, pt, ht)
              }
              pt[--ht] = Ut, pt[--ht] = At - tt, pt[--ht] = Rt - tt, pt[--ht] = Lt
            } else - 3 == bt ? mt = Lt : -4 == bt && (Tt = Lt);
            return ht
          }
          let Bt = [],
            Dt = [];
          for (; et.pos > 0;) Ot(tt.start || 0, tt.bufferStart || 0, Bt, Dt, -1, 0);
          let Mt = null !== (pt = tt.length) && void 0 !== pt ? pt : Bt.length ? Dt[0] + Bt[0].length : 0;
          return new rt(kt[tt.topID], Bt.reverse(), Dt.reverse(), Mt)
        }(tt)
      }
    }
    rt.empty = new rt(et.none, [], [], 0);
    class ft {
      constructor(tt, pt) {
        this.buffer = tt, this.index = pt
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
        return new ft(this.buffer, this.index)
      }
    }
    class Kt {
      constructor(tt, pt, ht) {
        this.buffer = tt, this.length = pt, this.set = ht
      }
      get type() {
        return et.none
      }
      toString() {
        let tt = [];
        for (let pt = 0; pt < this.buffer.length;) tt.push(this.childString(pt)), pt = this.buffer[pt + 3];
        return tt.join(",")
      }
      childString(tt) {
        let pt = this.buffer[tt],
          ht = this.buffer[tt + 3],
          Lt = this.set.types[pt],
          Rt = Lt.name;
        if (/\W/.test(Rt) && !Lt.isError && (Rt = JSON.stringify(Rt)), ht == (tt += 4)) return Rt;
        let At = [];
        for (; tt < ht;) At.push(this.childString(tt)), tt = this.buffer[tt + 3];
        return Rt + "(" + At.join(",") + ")"
      }
      findChild(tt, pt, ht, Lt, Rt) {
        let {
          buffer: At
        } = this, bt = -1;
        for (let Ut = tt; Ut != pt && !(it(Rt, Lt, At[Ut + 1], At[Ut + 2]) && (bt = Ut, ht > 0)); Ut = At[Ut + 3]);
        return bt
      }
      slice(tt, pt, ht) {
        let Lt = this.buffer,
          Rt = new Uint16Array(pt - tt),
          At = 0;
        for (let bt = tt, Ut = 0; bt < pt;) {
          Rt[Ut++] = Lt[bt++], Rt[Ut++] = Lt[bt++] - ht;
          let pt = Rt[Ut++] = Lt[bt++] - ht;
          Rt[Ut++] = Lt[bt++] - tt, At = Math.max(At, pt)
        }
        return new Kt(Rt, At, this.set)
      }
    }

    function it(tt, pt, ht, Lt) {
      switch (tt) {
        case -2:
          return ht < pt;
        case -1:
          return Lt >= pt && ht < pt;
        case 0:
          return ht < pt && Lt > pt;
        case 1:
          return ht <= pt && Lt > pt;
        case 2:
          return Lt > pt;
        case 4:
          return !0
      }
    }

    function qt(tt, pt, ht, Lt) {
      for (var Rt; tt.from == tt.to || (ht < 1 ? tt.from >= pt : tt.from > pt) || (ht > -1 ? tt.to <= pt : tt.to < pt);) {
        let pt = !Lt && tt instanceof It && tt.index < 0 ? null : tt.parent;
        if (!pt) return tt;
        tt = pt
      }
      let At = Lt ? 0 : Ot.IgnoreOverlays;
      if (Lt)
        for (let bt = tt, Ut = bt.parent; Ut; bt = Ut, Ut = bt.parent) bt instanceof It && bt.index < 0 && (null === (Rt = Ut.enter(pt, ht, At)) || void 0 === Rt ? void 0 : Rt.from) != bt.from && (tt = Ut);
      for (;;) {
        let Lt = tt.enter(pt, ht, At);
        if (!Lt) return tt;
        tt = Lt
      }
    }
    class ot {
      cursor() {
        return new jt(this, arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0)
      }
      getChild(tt) {
        let pt = Qt(this, tt, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null);
        return pt.length ? pt[0] : null
      }
      getChildren(tt) {
        return Qt(this, tt, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
      }
      resolve(tt) {
        return qt(this, tt, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0, !1)
      }
      resolveInner(tt) {
        return qt(this, tt, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0, !0)
      }
      matchContext(tt) {
        return Yt(this.parent, tt)
      }
      enterUnfinishedNodesBefore(tt) {
        let pt = this.childBefore(tt),
          ht = this;
        for (; pt;) {
          let tt = pt.lastChild;
          if (!tt || tt.to != pt.to) break;
          tt.type.isError && tt.from == tt.to ? (ht = pt, pt = tt.prevSibling) : pt = tt
        }
        return ht
      }
      get node() {
        return this
      }
      get next() {
        return this.parent
      }
    }
    class It extends ot {
      constructor(tt, pt, ht, Lt) {
        super(), this._tree = tt, this.from = pt, this.index = ht, this._parent = Lt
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
      nextChild(tt, pt, ht, Lt) {
        let Rt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
        for (let At = this;;) {
          for (let {
              children: bt,
              positions: Gt
            } = At._tree, et = pt > 0 ? bt.length : -1; tt != et; tt += pt) {
            let et, kt = bt[tt],
              mt = Gt[tt] + At.from;
            if (Rt & Ot.EnterBracketed && kt instanceof rt && (et = Ut.get(kt)) && !et.overlay && et.bracketed && ht >= mt && ht <= mt + kt.length || it(Lt, ht, mt, mt + kt.length))
              if (kt instanceof Kt) {
                if (Rt & Ot.ExcludeBuffers) continue;
                let bt = kt.findChild(0, kt.buffer.length, pt, ht - mt, Lt);
                if (bt > -1) return new Dt(new Bt(At, kt, tt, mt), null, bt)
              } else if (Rt & Ot.IncludeAnonymous || !kt.type.isAnonymous || lt(kt)) {
              let bt;
              if (!(Rt & Ot.IgnoreMounts) && (bt = Ut.get(kt)) && !bt.overlay) return new It(bt.tree, mt, tt, At);
              let Gt = new It(kt, mt, tt, At);
              return Rt & Ot.IncludeAnonymous || !Gt.type.isAnonymous ? Gt : Gt.nextChild(pt < 0 ? kt.children.length - 1 : 0, pt, ht, Lt, Rt)
            }
          }
          if (Rt & Ot.IncludeAnonymous || !At.type.isAnonymous) return null;
          if (tt = At.index >= 0 ? At.index + pt : pt < 0 ? -1 : At._parent._tree.children.length, At = At._parent, !At) return null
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
      enter(tt, pt) {
        let ht, Lt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        if (!(Lt & Ot.IgnoreOverlays) && (ht = Ut.get(this._tree)) && ht.overlay) {
          let Rt = tt - this.from,
            At = Lt & Ot.EnterBracketed && ht.bracketed;
          for (let {
              from: tt,
              to: Lt
            }
            of ht.overlay)
            if ((pt > 0 || At ? tt <= Rt : tt < Rt) && (pt < 0 || At ? Lt >= Rt : Lt > Rt)) return new It(ht.tree, ht.overlay[0].from + this.from, -1, this)
        }
        return this.nextChild(0, 1, tt, pt, Lt)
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

    function Qt(tt, pt, ht, Lt) {
      let Rt = tt.cursor(),
        At = [];
      if (!Rt.firstChild()) return At;
      if (null != ht)
        for (let bt = !1; !bt;)
          if (bt = Rt.type.is(ht), !Rt.nextSibling()) return At;
      for (;;) {
        if (null != Lt && Rt.type.is(Lt)) return At;
        if (Rt.type.is(pt) && At.push(Rt.node), !Rt.nextSibling()) return null == Lt ? At : []
      }
    }

    function Yt(tt, pt) {
      let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : pt.length - 1;
      for (let Lt = tt; ht >= 0; Lt = Lt.parent) {
        if (!Lt) return !1;
        if (!Lt.type.isAnonymous) {
          if (pt[ht] && pt[ht] != Lt.name) return !1;
          ht--
        }
      }
      return !0
    }
    class Bt {
      constructor(tt, pt, ht, Lt) {
        this.parent = tt, this.buffer = pt, this.index = ht, this.start = Lt
      }
    }
    class Dt extends ot {
      get name() {
        return this.type.name
      }
      get from() {
        return this.context.start + this.context.buffer.buffer[this.index + 1]
      }
      get to() {
        return this.context.start + this.context.buffer.buffer[this.index + 2]
      }
      constructor(tt, pt, ht) {
        super(), this.context = tt, this._parent = pt, this.index = ht, this.type = tt.buffer.set.types[tt.buffer.buffer[ht]]
      }
      child(tt, pt, ht) {
        let {
          buffer: Lt
        } = this.context, Rt = Lt.findChild(this.index + 4, Lt.buffer[this.index + 3], tt, pt - this.context.start, ht);
        return Rt < 0 ? null : new Dt(this.context, this, Rt)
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
      enter(tt, pt) {
        if ((arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0) & Ot.ExcludeBuffers) return null;
        let {
          buffer: ht
        } = this.context, Lt = ht.findChild(this.index + 4, ht.buffer[this.index + 3], pt > 0 ? 1 : -1, tt - this.context.start, pt);
        return Lt < 0 ? null : new Dt(this.context, this, Lt)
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
        } = this.context, pt = tt.buffer[this.index + 3];
        return pt < (this._parent ? tt.buffer[this._parent.index + 3] : tt.buffer.length) ? new Dt(this.context, this._parent, pt) : this.externalSibling(1)
      }
      get prevSibling() {
        let {
          buffer: tt
        } = this.context, pt = this._parent ? this._parent.index + 4 : 0;
        return this.index == pt ? this.externalSibling(-1) : new Dt(this.context, this._parent, tt.findChild(pt, this.index, -1, 0, 4))
      }
      get tree() {
        return null
      }
      toTree() {
        let tt = [],
          pt = [],
          {
            buffer: ht
          } = this.context,
          Lt = this.index + 4,
          Rt = ht.buffer[this.index + 3];
        if (Rt > Lt) {
          let At = ht.buffer[this.index + 1];
          tt.push(ht.slice(Lt, Rt, At)), pt.push(0)
        }
        return new rt(this.type, tt, pt, this.to - this.from)
      }
      toString() {
        return this.context.buffer.childString(this.index)
      }
    }

    function Mt(tt) {
      if (!tt.length) return null;
      let pt = 0,
        ht = tt[0];
      for (let At = 1; At < tt.length; At++) {
        let Lt = tt[At];
        (Lt.from > ht.from || Lt.to < ht.to) && (ht = Lt, pt = At)
      }
      let Lt = ht instanceof It && ht.index < 0 ? null : ht.parent,
        Rt = tt.slice();
      return Lt ? Rt[pt] = Lt : Rt.splice(pt, 1), new Ct(Rt, ht)
    }
    class Ct {
      constructor(tt, pt) {
        this.heads = tt, this.node = pt
      }
      get next() {
        return Mt(this.heads)
      }
    }
    class jt {
      get name() {
        return this.type.name
      }
      constructor(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (this.buffer = null, this.stack = [], this.index = 0, this.bufferNode = null, this.mode = pt & ~Ot.EnterBracketed, tt instanceof It) this.yieldNode(tt);
        else {
          this._tree = tt.context.parent, this.buffer = tt.context;
          for (let pt = tt._parent; pt; pt = pt._parent) this.stack.unshift(pt.index);
          this.bufferNode = tt, this.yieldBuf(tt.index)
        }
      }
      yieldNode(tt) {
        return !!tt && (this._tree = tt, this.type = tt.type, this.from = tt.from, this.to = tt.to, !0)
      }
      yieldBuf(tt, pt) {
        this.index = tt;
        let {
          start: ht,
          buffer: Lt
        } = this.buffer;
        return this.type = pt || Lt.set.types[Lt.buffer[tt]], this.from = ht + Lt.buffer[tt + 1], this.to = ht + Lt.buffer[tt + 2], !0
      }
      yield(tt) {
        return !!tt && (tt instanceof It ? (this.buffer = null, this.yieldNode(tt)) : (this.buffer = tt.context, this.yieldBuf(tt.index, tt.type)))
      }
      toString() {
        return this.buffer ? this.buffer.buffer.childString(this.index) : this._tree.toString()
      }
      enterChild(tt, pt, ht) {
        if (!this.buffer) return this.yield(this._tree.nextChild(tt < 0 ? this._tree._tree.children.length - 1 : 0, tt, pt, ht, this.mode));
        let {
          buffer: Lt
        } = this.buffer, Rt = Lt.findChild(this.index + 4, Lt.buffer[this.index + 3], tt, pt - this.buffer.start, ht);
        return !(Rt < 0) && (this.stack.push(this.index), this.yieldBuf(Rt))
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
      enter(tt, pt) {
        let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.mode;
        return this.buffer ? !(ht & Ot.ExcludeBuffers) && this.enterChild(1, tt, pt) : this.yield(this._tree.enter(tt, pt, ht))
      }
      parent() {
        if (!this.buffer) return this.yieldNode(this.mode & Ot.IncludeAnonymous ? this._tree._parent : this._tree.parent);
        if (this.stack.length) return this.yieldBuf(this.stack.pop());
        let tt = this.mode & Ot.IncludeAnonymous ? this.buffer.parent : this.buffer.parent.nextSignificantParent();
        return this.buffer = null, this.yieldNode(tt)
      }
      sibling(tt) {
        if (!this.buffer) return !!this._tree._parent && this.yield(this._tree.index < 0 ? null : this._tree._parent.nextChild(this._tree.index + tt, tt, 0, 4, this.mode));
        let {
          buffer: pt
        } = this.buffer, ht = this.stack.length - 1;
        if (tt < 0) {
          let tt = ht < 0 ? 0 : this.stack[ht] + 4;
          if (this.index != tt) return this.yieldBuf(pt.findChild(tt, this.index, -1, 0, 4))
        } else {
          let tt = pt.buffer[this.index + 3];
          if (tt < (ht < 0 ? pt.buffer.length : pt.buffer[this.stack[ht] + 3])) return this.yieldBuf(tt)
        }
        return ht < 0 && this.yield(this.buffer.parent.nextChild(this.buffer.index + tt, tt, 0, 4, this.mode))
      }
      nextSibling() {
        return this.sibling(1)
      }
      prevSibling() {
        return this.sibling(-1)
      }
      atLastNode(tt) {
        let pt, ht, {
          buffer: Lt
        } = this;
        if (Lt) {
          if (tt > 0) {
            if (this.index < Lt.buffer.buffer.length) return !1
          } else
            for (let tt = 0; tt < this.index; tt++)
              if (Lt.buffer.buffer[tt + 3] < this.index) return !1;
          ({
            index: pt,
            parent: ht
          } = Lt)
        } else({
          index: pt,
          _parent: ht
        } = this._tree);
        for (; ht;
          ({
            index: pt,
            _parent: ht
          } = ht))
          if (pt > -1)
            for (let Lt = pt + tt, Rt = tt < 0 ? -1 : ht._tree.children.length; Lt != Rt; Lt += tt) {
              let tt = ht._tree.children[Lt];
              if (this.mode & Ot.IncludeAnonymous || tt instanceof Kt || !tt.type.isAnonymous || lt(tt)) return !1
            }
        return !0
      }
      move(tt, pt) {
        if (pt && this.enterChild(tt, 0, 4)) return !0;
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
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        for (;
          (this.from == this.to || (pt < 1 ? this.from >= tt : this.from > tt) || (pt > -1 ? this.to <= tt : this.to < tt)) && this.parent(););
        for (; this.enterChild(1, tt, pt););
        return this
      }
      get node() {
        if (!this.buffer) return this._tree;
        let tt = this.bufferNode,
          pt = null,
          ht = 0;
        if (tt && tt.context == this.buffer) tt: for (let Lt = this.index, Rt = this.stack.length; Rt >= 0;) {
          for (let At = tt; At; At = At._parent)
            if (At.index == Lt) {
              if (Lt == this.index) return At;
              pt = At, ht = Rt + 1;
              break tt
            } Lt = this.stack[--Rt]
        }
        for (let Lt = ht; Lt < this.stack.length; Lt++) pt = new Dt(this.buffer, pt, this.stack[Lt]);
        return this.bufferNode = new Dt(this.buffer, pt, this.index)
      }
      get tree() {
        return this.buffer ? null : this._tree._tree
      }
      iterate(tt, pt) {
        for (let ht = 0;;) {
          let Lt = !1;
          if (this.type.isAnonymous || !1 !== tt(this)) {
            if (this.firstChild()) {
              ht++;
              continue
            }
            this.type.isAnonymous || (Lt = !0)
          }
          for (;;) {
            if (Lt && pt && pt(this), Lt = this.type.isAnonymous, !ht) return;
            if (this.nextSibling()) break;
            this.parent(), ht--, Lt = !0
          }
        }
      }
      matchContext(tt) {
        if (!this.buffer) return Yt(this.node.parent, tt);
        let {
          buffer: pt
        } = this.buffer, {
          types: ht
        } = pt.set;
        for (let Lt = tt.length - 1, Rt = this.stack.length - 1; Lt >= 0; Rt--) {
          if (Rt < 0) return Yt(this._tree, tt, Lt);
          let At = ht[pt.buffer[this.stack[Rt]]];
          if (!At.isAnonymous) {
            if (tt[Lt] && tt[Lt] != At.name) return !1;
            Lt--
          }
        }
        return !0
      }
    }

    function lt(tt) {
      return tt.children.some((tt => tt instanceof Kt || !tt.type.isAnonymous || lt(tt)))
    }
    const Xt = new WeakMap;

    function st(tt, pt) {
      if (!tt.isAnonymous || pt instanceof Kt || pt.type != tt) return 1;
      let ht = Xt.get(pt);
      if (null == ht) {
        ht = 1;
        for (let Lt of pt.children) {
          if (Lt.type != tt || !(Lt instanceof rt)) {
            ht = 1;
            break
          }
          ht += st(tt, Lt)
        }
        Xt.set(pt, ht)
      }
      return ht
    }

    function dt(tt, pt, ht, Lt, Rt, At, bt, Ut, Gt) {
      let et = 0;
      for (let Ot = Lt; Ot < Rt; Ot++) et += st(tt, pt[Ot]);
      let kt = Math.ceil(1.5 * et / 8),
        mt = [],
        Tt = [];
      return function pt(ht, Lt, Rt, bt, Ut) {
        for (let et = Rt; et < bt;) {
          let Rt = et,
            Ot = Lt[et],
            rt = st(tt, ht[et]);
          for (et++; et < bt; et++) {
            let pt = st(tt, ht[et]);
            if (rt + pt >= kt) break;
            rt += pt
          }
          if (et == Rt + 1) {
            if (rt > kt) {
              let tt = ht[Rt];
              pt(tt.children, tt.positions, 0, tt.children.length, Lt[Rt] + Ut);
              continue
            }
            mt.push(ht[Rt])
          } else {
            let pt = Lt[et - 1] + ht[et - 1].length - Ot;
            mt.push(dt(tt, ht, Lt, Rt, et, Ot, pt, null, Gt))
          }
          Tt.push(Ot + Ut - At)
        }
      }(pt, ht, Lt, Rt, 0), (Ut || Gt)(mt, Tt, bt)
    }
    class Wt {
      constructor() {
        this.map = new WeakMap
      }
      setBuffer(tt, pt, ht) {
        let Lt = this.map.get(tt);
        Lt || this.map.set(tt, Lt = new Map), Lt.set(pt, ht)
      }
      getBuffer(tt, pt) {
        let ht = this.map.get(tt);
        return ht && ht.get(pt)
      }
      set(tt, pt) {
        tt instanceof Dt ? this.setBuffer(tt.context.buffer, tt.index, pt) : tt instanceof It && this.map.set(tt.tree, pt)
      }
      get(tt) {
        return tt instanceof Dt ? this.getBuffer(tt.context.buffer, tt.index) : tt instanceof It ? this.map.get(tt.tree) : void 0
      }
      cursorSet(tt, pt) {
        tt.buffer ? this.setBuffer(tt.buffer.buffer, tt.index, pt) : this.map.set(tt.tree, pt)
      }
      cursorGet(tt) {
        return tt.buffer ? this.getBuffer(tt.buffer.buffer, tt.index) : this.map.get(tt.tree)
      }
    }
    class ut {
      constructor(tt, pt, ht, Lt) {
        let Rt = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          At = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        this.from = tt, this.to = pt, this.tree = ht, this.offset = Lt, this.open = (Rt ? 1 : 0) | (At ? 2 : 0)
      }
      get openStart() {
        return (1 & this.open) > 0
      }
      get openEnd() {
        return (2 & this.open) > 0
      }
      static addTree(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
          ht = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          Lt = [new ut(0, tt.length, tt, 0, !1, ht)];
        for (let Rt of pt) Rt.to > tt.length && Lt.push(Rt);
        return Lt
      }
      static applyChanges(tt, pt) {
        let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 128;
        if (!pt.length) return tt;
        let Lt = [],
          Rt = 1,
          At = tt.length ? tt[0] : null;
        for (let bt = 0, Ut = 0, Gt = 0;; bt++) {
          let et = bt < pt.length ? pt[bt] : null,
            kt = et ? et.fromA : 1e9;
          if (kt - Ut >= ht)
            for (; At && At.from < kt;) {
              let pt = At;
              if (Ut >= pt.from || kt <= pt.to || Gt) {
                let tt = Math.max(pt.from, Ut) - Gt,
                  ht = Math.min(pt.to, kt) - Gt;
                pt = tt >= ht ? null : new ut(tt, ht, pt.tree, pt.offset + Gt, bt > 0, !!et)
              }
              if (pt && Lt.push(pt), At.to > kt) break;
              At = Rt < tt.length ? tt[Rt++] : null
            }
          if (!et) break;
          Ut = et.toA, Gt = et.toA - et.toB
        }
        return Lt
      }
    }
    class Pt {
      startParse(tt, pt, ht) {
        return "string" == typeof tt && (tt = new gt(tt)), ht = ht ? ht.length ? ht.map((tt => new At(tt.from, tt.to))) : [new At(0, 0)] : [new At(0, tt.length)], this.createParse(tt, pt || [], ht)
      }
      parse(tt, pt, ht) {
        let Lt = this.startParse(tt, pt, ht);
        for (;;) {
          let tt = Lt.advance();
          if (tt) return tt
        }
      }
    }
    class gt {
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
      read(tt, pt) {
        return this.string.slice(tt, pt)
      }
    }
    new bt({
      perNode: !0
    })
  },
  57364: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => Tt,
      f: () => Gt,
      g: () => mt,
      i: () => Xt
    });
    var Lt = ht(57355);
    let Rt = 0;
    class At {
      constructor(tt, pt, ht, Lt) {
        this.name = tt, this.set = pt, this.base = ht, this.modified = Lt, this.id = Rt++
      }
      toString() {
        let {
          name: tt
        } = this;
        for (let pt of this.modified) pt.name && (tt = `${pt.name}(${tt})`);
        return tt
      }
      static define(tt, pt) {
        let ht = "string" == typeof tt ? tt : "?";
        if (tt instanceof At && (pt = tt), null === pt || void 0 === pt ? void 0 : pt.base) throw new Error("Can not derive from a modified tag");
        let Lt = new At(ht, [], null, []);
        if (Lt.set.push(Lt), pt)
          for (let Rt of pt.set) Lt.set.push(Rt);
        return Lt
      }
      static defineModifier(tt) {
        let pt = new Ut(tt);
        return tt => tt.modified.indexOf(pt) > -1 ? tt : Ut.get(tt.base || tt, tt.modified.concat(pt).sort(((tt, pt) => tt.id - pt.id)))
      }
    }
    let bt = 0;
    class Ut {
      constructor(tt) {
        this.name = tt, this.instances = [], this.id = bt++
      }
      static get(tt, pt) {
        if (!pt.length) return tt;
        let ht = pt[0].instances.find((ht => {
          return ht.base == tt && (Lt = pt, Rt = ht.modified, Lt.length == Rt.length && Lt.every(((tt, pt) => tt == Rt[pt])));
          var Lt, Rt
        }));
        if (ht) return ht;
        let Lt = [],
          Rt = new At(tt.name, Lt, tt, pt);
        for (let At of pt) At.instances.push(Rt);
        let bt = function(tt) {
          let pt = [
            []
          ];
          for (let ht = 0; ht < tt.length; ht++)
            for (let Lt = 0, Rt = pt.length; Lt < Rt; Lt++) pt.push(pt[Lt].concat(tt[ht]));
          return pt.sort(((tt, pt) => pt.length - tt.length))
        }(pt);
        for (let At of tt.set)
          if (!At.modified.length)
            for (let tt of bt) Lt.push(Ut.get(At, tt));
        return Rt
      }
    }

    function Gt(tt) {
      let pt = Object.create(null);
      for (let ht in tt) {
        let Lt = tt[ht];
        Array.isArray(Lt) || (Lt = [Lt]);
        for (let tt of ht.split(" "))
          if (tt) {
            let ht = [],
              Rt = 2,
              At = tt;
            for (let pt = 0;;) {
              if ("..." == At && pt > 0 && pt + 3 == tt.length) {
                Rt = 1;
                break
              }
              let Lt = /^"(?:[^"\\]|\\.)*?"|[^\/!]+/.exec(At);
              if (!Lt) throw new RangeError("Invalid path: " + tt);
              if (ht.push("*" == Lt[0] ? "" : '"' == Lt[0][0] ? JSON.parse(Lt[0]) : Lt[0]), pt += Lt[0].length, pt == tt.length) break;
              let bt = tt[pt++];
              if (pt == tt.length && "!" == bt) {
                Rt = 0;
                break
              }
              if ("/" != bt) throw new RangeError("Invalid path: " + tt);
              At = tt.slice(pt)
            }
            let bt = ht.length - 1,
              Ut = ht[bt];
            if (!Ut) throw new RangeError("Invalid path: " + tt);
            let Gt = new kt(Lt, Rt, bt > 0 ? ht.slice(0, bt) : null);
            pt[Ut] = Gt.sort(pt[Ut])
          }
      }
      return et.add(pt)
    }
    const et = new Lt.j({
      combine(tt, pt) {
        let ht, Lt, Rt;
        for (; tt || pt;) {
          if (!tt || pt && tt.depth >= pt.depth ? (Rt = pt, pt = pt.next) : (Rt = tt, tt = tt.next), ht && ht.mode == Rt.mode && !Rt.context && !ht.context) continue;
          let At = new kt(Rt.tags, Rt.mode, Rt.context);
          ht ? ht.next = At : Lt = At, ht = At
        }
        return Lt
      }
    });
    class kt {
      constructor(tt, pt, ht, Lt) {
        this.tags = tt, this.mode = pt, this.context = ht, this.next = Lt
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

    function mt(tt, pt) {
      let ht = Object.create(null);
      for (let At of tt)
        if (Array.isArray(At.tag))
          for (let tt of At.tag) ht[tt.id] = At.class;
        else ht[At.tag.id] = At.class;
      let {
        scope: Lt,
        all: Rt = null
      } = pt || {};
      return {
        style: tt => {
          let pt = Rt;
          for (let Lt of tt)
            for (let tt of Lt.set) {
              let Lt = ht[tt.id];
              if (Lt) {
                pt = pt ? pt + " " + Lt : Lt;
                break
              }
            }
          return pt
        },
        scope: Lt
      }
    }

    function Tt(tt, pt, ht) {
      let Lt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        Rt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : tt.length,
        At = new Ot(Lt, Array.isArray(pt) ? pt : [pt], ht);
      At.highlightRange(tt.cursor(), Lt, Rt, "", At.highlighters), At.flush(Rt)
    }
    kt.empty = new kt([], 2, null);
    class Ot {
      constructor(tt, pt, ht) {
        this.at = tt, this.highlighters = pt, this.span = ht, this.class = ""
      }
      startSpan(tt, pt) {
        pt != this.class && (this.flush(tt), tt > this.at && (this.at = tt), this.class = pt)
      }
      flush(tt) {
        tt > this.at && this.class && this.span(this.at, tt, this.class)
      }
      highlightRange(tt, pt, ht, Rt, At) {
        let {
          type: bt,
          from: Ut,
          to: Gt
        } = tt;
        if (Ut >= ht || Gt <= pt) return;
        bt.isTop && (At = this.highlighters.filter((tt => !tt.scope || tt.scope(bt))));
        let mt = Rt,
          Tt = function(tt) {
            let pt = tt.type.prop(et);
            for (; pt && pt.context && !tt.matchContext(pt.context);) pt = pt.next;
            return pt || null
          }(tt) || kt.empty,
          Ot = function(tt, pt) {
            let ht = null;
            for (let Lt of tt) {
              let tt = Lt.style(pt);
              tt && (ht = ht ? ht + " " + tt : tt)
            }
            return ht
          }(At, Tt.tags);
        if (Ot && (mt && (mt += " "), mt += Ot, 1 == Tt.mode && (Rt += (Rt ? " " : "") + Ot)), this.startSpan(Math.max(pt, Ut), mt), Tt.opaque) return;
        let rt = tt.tree && tt.tree.prop(Lt.j.mounted);
        if (rt && rt.overlay) {
          let Lt = tt.node.enter(rt.overlay[0].from + Ut, 1),
            bt = this.highlighters.filter((tt => !tt.scope || tt.scope(rt.tree.type))),
            et = tt.firstChild();
          for (let kt = 0, Tt = Ut;; kt++) {
            let Ot = kt < rt.overlay.length ? rt.overlay[kt] : null,
              ft = Ot ? Ot.from + Ut : Gt,
              Kt = Math.max(pt, Tt),
              it = Math.min(ht, ft);
            if (Kt < it && et)
              for (; tt.from < it && (this.highlightRange(tt, Kt, it, Rt, At), this.startSpan(Math.min(it, tt.to), mt), !(tt.to >= ft) && tt.nextSibling()););
            if (!Ot || ft > ht) break;
            Tt = Ot.to + Ut, Tt > pt && (this.highlightRange(Lt.cursor(), Math.max(pt, Ot.from + Ut), Math.min(ht, Tt), "", bt), this.startSpan(Math.min(ht, Tt), mt))
          }
          et && tt.parent()
        } else if (tt.firstChild()) {
          rt && (Rt = "");
          do {
            if (!(tt.to <= pt)) {
              if (tt.from >= ht) break;
              this.highlightRange(tt, pt, ht, Rt, At), this.startSpan(Math.min(ht, tt.to), mt)
            }
          } while (tt.nextSibling());
          tt.parent()
        }
      }
    }
    const rt = At.define,
      ft = rt(),
      Kt = rt(),
      it = rt(Kt),
      qt = rt(Kt),
      ot = rt(),
      It = rt(ot),
      Qt = rt(ot),
      Yt = rt(),
      Bt = rt(Yt),
      Dt = rt(),
      Mt = rt(),
      Ct = rt(),
      jt = rt(Ct),
      lt = rt(),
      Xt = {
        comment: ft,
        lineComment: rt(ft),
        blockComment: rt(ft),
        docComment: rt(ft),
        name: Kt,
        variableName: rt(Kt),
        typeName: it,
        tagName: rt(it),
        propertyName: qt,
        attributeName: rt(qt),
        className: rt(Kt),
        labelName: rt(Kt),
        namespace: rt(Kt),
        macroName: rt(Kt),
        literal: ot,
        string: It,
        docString: rt(It),
        character: rt(It),
        attributeValue: rt(It),
        number: Qt,
        integer: rt(Qt),
        float: rt(Qt),
        bool: rt(ot),
        regexp: rt(ot),
        escape: rt(ot),
        color: rt(ot),
        url: rt(ot),
        keyword: Dt,
        self: rt(Dt),
        null: rt(Dt),
        atom: rt(Dt),
        unit: rt(Dt),
        modifier: rt(Dt),
        operatorKeyword: rt(Dt),
        controlKeyword: rt(Dt),
        definitionKeyword: rt(Dt),
        moduleKeyword: rt(Dt),
        operator: Mt,
        derefOperator: rt(Mt),
        arithmeticOperator: rt(Mt),
        logicOperator: rt(Mt),
        bitwiseOperator: rt(Mt),
        compareOperator: rt(Mt),
        updateOperator: rt(Mt),
        definitionOperator: rt(Mt),
        typeOperator: rt(Mt),
        controlOperator: rt(Mt),
        punctuation: Ct,
        separator: rt(Ct),
        bracket: jt,
        angleBracket: rt(jt),
        squareBracket: rt(jt),
        paren: rt(jt),
        brace: rt(jt),
        content: Yt,
        heading: Bt,
        heading1: rt(Bt),
        heading2: rt(Bt),
        heading3: rt(Bt),
        heading4: rt(Bt),
        heading5: rt(Bt),
        heading6: rt(Bt),
        contentSeparator: rt(Yt),
        list: rt(Yt),
        quote: rt(Yt),
        emphasis: rt(Yt),
        strong: rt(Yt),
        link: rt(Yt),
        monospace: rt(Yt),
        strikethrough: rt(Yt),
        inserted: rt(),
        deleted: rt(),
        changed: rt(),
        invalid: rt(),
        meta: lt,
        documentMeta: rt(lt),
        annotation: rt(lt),
        processingInstruction: rt(lt),
        definition: At.defineModifier("definition"),
        constant: At.defineModifier("constant"),
        function: At.defineModifier("function"),
        standard: At.defineModifier("standard"),
        local: At.defineModifier("local"),
        special: At.defineModifier("special")
      };
    for (let st in Xt) {
      let tt = Xt[st];
      tt instanceof At && (tt.name = st)
    }
    mt([{
      tag: Xt.link,
      class: "tok-link"
    }, {
      tag: Xt.heading,
      class: "tok-heading"
    }, {
      tag: Xt.emphasis,
      class: "tok-emphasis"
    }, {
      tag: Xt.strong,
      class: "tok-strong"
    }, {
      tag: Xt.keyword,
      class: "tok-keyword"
    }, {
      tag: Xt.atom,
      class: "tok-atom"
    }, {
      tag: Xt.bool,
      class: "tok-bool"
    }, {
      tag: Xt.url,
      class: "tok-url"
    }, {
      tag: Xt.labelName,
      class: "tok-labelName"
    }, {
      tag: Xt.inserted,
      class: "tok-inserted"
    }, {
      tag: Xt.deleted,
      class: "tok-deleted"
    }, {
      tag: Xt.literal,
      class: "tok-literal"
    }, {
      tag: Xt.string,
      class: "tok-string"
    }, {
      tag: Xt.number,
      class: "tok-number"
    }, {
      tag: [Xt.regexp, Xt.escape, Xt.special(Xt.string)],
      class: "tok-string2"
    }, {
      tag: Xt.variableName,
      class: "tok-variableName"
    }, {
      tag: Xt.local(Xt.variableName),
      class: "tok-variableName tok-local"
    }, {
      tag: Xt.definition(Xt.variableName),
      class: "tok-variableName tok-definition"
    }, {
      tag: Xt.special(Xt.variableName),
      class: "tok-variableName2"
    }, {
      tag: Xt.definition(Xt.propertyName),
      class: "tok-propertyName tok-definition"
    }, {
      tag: Xt.typeName,
      class: "tok-typeName"
    }, {
      tag: Xt.namespace,
      class: "tok-namespace"
    }, {
      tag: Xt.className,
      class: "tok-className"
    }, {
      tag: Xt.macroName,
      class: "tok-macroName"
    }, {
      tag: Xt.propertyName,
      class: "tok-propertyName"
    }, {
      tag: Xt.operator,
      class: "tok-operator"
    }, {
      tag: Xt.comment,
      class: "tok-comment"
    }, {
      tag: Xt.meta,
      class: "tok-meta"
    }, {
      tag: Xt.invalid,
      class: "tok-invalid"
    }, {
      tag: Xt.punctuation,
      class: "tok-punctuation"
    }])
  },
  57381: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => Ut.g,
      d: () => bt.y,
      e: () => bt.H,
      f: () => bt.K,
      h: () => Ut.l,
      j: () => Mh,
      n: () => Ut.Q,
      p: () => Ut.gb
    });
    var Lt = ht(1662),
      Rt = ht(1656),
      At = ht(64),
      bt = ht(57322),
      Ut = ht(57327),
      Gt = ht(57347),
      et = ht(57355);

    function kt(tt, pt) {
      return ht => {
        let {
          state: Lt,
          dispatch: Rt
        } = ht;
        if (Lt.readOnly) return !1;
        let At = tt(pt, Lt);
        return !!At && (Rt(Lt.update(At)), !0)
      }
    }
    const mt = kt(it, 0),
      Tt = kt(Kt, 0),
      Ot = kt(((tt, pt) => Kt(tt, pt, function(tt) {
        let pt = [];
        for (let ht of tt.selection.CK) {
          let Lt = tt.doc.lineAt(ht.from),
            Rt = ht.to <= Lt.to ? Lt : tt.doc.lineAt(ht.to);
          Rt.from > Lt.from && Rt.from == ht.to && (Rt = ht.to == Lt.to + 1 ? Lt : tt.doc.lineAt(ht.to - 1));
          let At = pt.length - 1;
          At >= 0 && pt[At].to > Lt.from ? pt[At].to = Rt.to : pt.push({
            from: Lt.from + /^\s*/.exec(Lt.text)[0].length,
            to: Rt.to
          })
        }
        return pt
      }(pt))), 0);

    function rt(tt, pt) {
      let ht = tt.languageDataAt("commentTokens", pt, 1);
      return ht.length ? ht[0] : {}
    }
    const ft = 50;

    function Kt(tt, pt) {
      let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : pt.selection.CK,
        Lt = ht.map((tt => rt(pt, tt.from).block));
      if (!Lt.every((tt => tt))) return null;
      let Rt = ht.map(((tt, ht) => function(tt, pt, ht, Lt) {
        let Rt, At, {
            open: bt,
            close: Ut
          } = pt,
          Gt = tt.sliceDoc(ht - ft, ht),
          et = tt.sliceDoc(Lt, Lt + ft),
          kt = /\s*$/.exec(Gt)[0].length,
          mt = /^\s*/.exec(et)[0].length,
          Tt = Gt.length - kt;
        if (Gt.slice(Tt - bt.length, Tt) == bt && et.slice(mt, mt + Ut.length) == Ut) return {
          open: {
            pos: ht - kt,
            margin: kt && 1
          },
          close: {
            pos: Lt + mt,
            margin: mt && 1
          }
        };
        Lt - ht <= 2 * ft ? Rt = At = tt.sliceDoc(ht, Lt) : (Rt = tt.sliceDoc(ht, ht + ft), At = tt.sliceDoc(Lt - ft, Lt));
        let Ot = /^\s*/.exec(Rt)[0].length,
          rt = /\s*$/.exec(At)[0].length,
          Kt = At.length - rt - Ut.length;
        return Rt.slice(Ot, Ot + bt.length) == bt && At.slice(Kt, Kt + Ut.length) == Ut ? {
          open: {
            pos: ht + Ot + bt.length,
            margin: /\s/.test(Rt.charAt(Ot + bt.length)) ? 1 : 0
          },
          close: {
            pos: Lt - rt - Ut.length,
            margin: /\s/.test(At.charAt(Kt - 1)) ? 1 : 0
          }
        } : null
      }(pt, Lt[ht], tt.from, tt.to)));
      if (2 != tt && !Rt.every((tt => tt))) return {
        changes: pt.changes(ht.map(((tt, pt) => Rt[pt] ? [] : [{
          from: tt.from,
          insert: Lt[pt].open + " "
        }, {
          from: tt.to,
          insert: " " + Lt[pt].close
        }])))
      };
      if (1 != tt && Rt.some((tt => tt))) {
        let tt = [];
        for (let pt, ht = 0; ht < Rt.length; ht++)
          if (pt = Rt[ht]) {
            let Rt = Lt[ht],
              {
                open: At,
                close: bt
              } = pt;
            tt.push({
              from: At.pos - Rt.open.length,
              to: At.pos + At.margin
            }, {
              from: bt.pos - bt.margin,
              to: bt.pos + Rt.close.length
            })
          } return {
          changes: tt
        }
      }
      return null
    }

    function it(tt, pt) {
      let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : pt.selection.CK,
        Lt = [],
        Rt = -1;
      tt: for (let {
          from: At,
          to: bt
        }
        of ht) {
        let tt, ht = Lt.length,
          Ut = 1e9;
        for (let Gt = At; Gt <= bt;) {
          let ht = pt.doc.lineAt(Gt);
          if (void 0 == tt && (tt = rt(pt, ht.from).line, !tt)) continue tt;
          if (ht.from > Rt && (At == bt || bt > ht.from)) {
            Rt = ht.from;
            let pt = /^\s*/.exec(ht.text)[0].length,
              At = pt == ht.length,
              bt = ht.text.slice(pt, pt + tt.length) == tt ? pt : -1;
            pt < ht.text.length && pt < Ut && (Ut = pt), Lt.push({
              line: ht,
              comment: bt,
              token: tt,
              indent: pt,
              empty: At,
              single: !1
            })
          }
          Gt = ht.to + 1
        }
        if (Ut < 1e9)
          for (let pt = ht; pt < Lt.length; pt++) Lt[pt].indent < Lt[pt].line.text.length && (Lt[pt].indent = Ut);
        Lt.length == ht + 1 && (Lt[ht].single = !0)
      }
      if (2 != tt && Lt.some((tt => tt.comment < 0 && (!tt.empty || tt.single)))) {
        let tt = [];
        for (let {
            line: pt,
            token: Rt,
            indent: At,
            empty: bt,
            single: Ut
          }
          of Lt) !Ut && bt || tt.push({
          from: pt.from + At,
          insert: Rt + " "
        });
        let ht = pt.changes(tt);
        return {
          changes: ht,
          selection: pt.selection.map(ht, 1)
        }
      }
      if (1 != tt && Lt.some((tt => tt.comment >= 0))) {
        let tt = [];
        for (let {
            line: pt,
            comment: ht,
            token: Rt
          }
          of Lt)
          if (ht >= 0) {
            let Lt = pt.from + ht,
              At = Lt + Rt.length;
            " " == pt.text[At - pt.from] && At++, tt.push({
              from: Lt,
              to: At
            })
          } return {
          changes: tt
        }
      }
      return null
    }
    const qt = bt.d.define(),
      ot = bt.d.define(),
      It = bt.r.define(),
      Qt = bt.r.define({
        combine: tt => (0, bt.X)(tt, {
          minDepth: 100,
          newGroupDelay: 500,
          joinToEvent: (tt, pt) => pt
        }, {
          minDepth: Math.max,
          newGroupDelay: Math.min,
          joinToEvent: (tt, pt) => (ht, Lt) => tt(ht, Lt) || pt(ht, Lt)
        })
      }),
      Yt = bt.K.define({
        create: () => vt.empty,
        update(tt, pt) {
          let ht = pt.state.facet(Qt),
            Lt = pt.annotation(qt);
          if (Lt) {
            let Rt = lt.fromTransaction(pt, Lt.selection),
              At = Lt.side,
              bt = 0 == At ? tt.undone : tt.done;
            return bt = Rt ? Xt(bt, bt.length, ht.minDepth, Rt) : ut(bt, pt.startState.selection), new vt(0 == At ? Lt.rest : bt, 0 == At ? bt : Lt.rest)
          }
          let Rt = pt.annotation(ot);
          if ("full" != Rt && "before" != Rt || (tt = tt.isolate()), !1 === pt.annotation(bt.Q.addToHistory)) return pt.changes.empty ? tt : tt.addMapping(pt.changes.desc);
          let At = lt.fromTransaction(pt),
            Ut = pt.annotation(bt.Q.time),
            Gt = pt.annotation(bt.Q.userEvent);
          return At ? tt = tt.addChanges(At, Ut, Gt, ht, pt) : pt.selection && (tt = tt.addSelection(pt.startState.selection, Ut, Gt, ht.newGroupDelay)), "full" != Rt && "after" != Rt || (tt = tt.isolate()), tt
        },
        toJSON: tt => ({
          done: tt.done.map((tt => tt.toJSON())),
          undone: tt.undone.map((tt => tt.toJSON()))
        }),
        fromJSON: tt => new vt(tt.done.map(lt.fromJSON), tt.undone.map(lt.fromJSON))
      });

    function Bt(tt, pt) {
      return function(ht) {
        let {
          state: Lt,
          dispatch: Rt
        } = ht;
        if (!pt && Lt.readOnly) return !1;
        let At = Lt.field(Yt, !1);
        if (!At) return !1;
        let bt = At.pop(tt, Lt, pt);
        return !!bt && (Rt(bt), !0)
      }
    }
    const Dt = Bt(0, !1),
      Mt = Bt(1, !1),
      Ct = Bt(0, !0),
      jt = Bt(1, !0);
    class lt {
      constructor(tt, pt, ht, Lt, Rt) {
        this.changes = tt, this.effects = pt, this.mapped = ht, this.startSelection = Lt, this.selectionsAfter = Rt
      }
      setSelAfter(tt) {
        return new lt(this.changes, this.effects, this.mapped, this.startSelection, tt)
      }
      toJSON() {
        var tt, pt, ht;
        return {
          changes: null === (tt = this.changes) || void 0 === tt ? void 0 : tt.toJSON(),
          mapped: null === (pt = this.mapped) || void 0 === pt ? void 0 : pt.toJSON(),
          startSelection: null === (ht = this.startSelection) || void 0 === ht ? void 0 : ht.toJSON(),
          selectionsAfter: this.selectionsAfter.map((tt => tt.toJSON()))
        }
      }
      static fromJSON(tt) {
        return new lt(tt.changes && bt.ChangeSet.fromJSON(tt.changes), [], tt.mapped && bt.h.fromJSON(tt.mapped), tt.startSelection && bt.n.fromJSON(tt.startSelection), tt.selectionsAfter.map(bt.n.fromJSON))
      }
      static fromTransaction(tt, pt) {
        let ht = dt;
        for (let Lt of tt.startState.facet(It)) {
          let pt = Lt(tt);
          pt.length && (ht = ht.concat(pt))
        }
        return !ht.length && tt.changes.empty ? null : new lt(tt.changes.invert(tt.startState.doc), ht, void 0, pt || tt.startState.selection, dt)
      }
      static selection(tt) {
        return new lt(void 0, dt, void 0, void 0, tt)
      }
    }

    function Xt(tt, pt, ht, Lt) {
      let Rt = pt + 1 > ht + 20 ? pt - ht - 1 : 0,
        At = tt.slice(Rt, pt);
      return At.push(Lt), At
    }

    function st(tt, pt) {
      return tt.length ? pt.length ? tt.concat(pt) : tt : pt
    }
    const dt = [],
      Wt = 200;

    function ut(tt, pt) {
      if (tt.length) {
        let ht = tt[tt.length - 1],
          Lt = ht.selectionsAfter.slice(Math.max(0, ht.selectionsAfter.length - Wt));
        return Lt.length && Lt[Lt.length - 1].eq(pt) ? tt : (Lt.push(pt), Xt(tt, tt.length - 1, 1e9, ht.setSelAfter(Lt)))
      }
      return [lt.selection([pt])]
    }

    function Pt(tt) {
      let pt = tt[tt.length - 1],
        ht = tt.slice();
      return ht[tt.length - 1] = pt.setSelAfter(pt.selectionsAfter.slice(0, pt.selectionsAfter.length - 1)), ht
    }

    function gt(tt, pt) {
      if (!tt.length) return tt;
      let ht = tt.length,
        Lt = dt;
      for (; ht;) {
        let Rt = Ft(tt[ht - 1], pt, Lt);
        if (Rt.changes && !Rt.changes.empty || Rt.effects.length) {
          let pt = tt.slice(0, ht);
          return pt[ht - 1] = Rt, pt
        }
        pt = Rt.mapped, ht--, Lt = Rt.selectionsAfter
      }
      return Lt.length ? [lt.selection(Lt)] : dt
    }

    function Ft(tt, pt, ht) {
      let Lt = st(tt.selectionsAfter.length ? tt.selectionsAfter.map((tt => tt.map(pt))) : dt, ht);
      if (!tt.changes) return lt.selection(Lt);
      let Rt = tt.changes.map(pt),
        At = pt.mapDesc(tt.changes, !0),
        Ut = tt.mapped ? tt.mapped.composeDesc(At) : At;
      return new lt(Rt, bt.H.mapEffects(tt.effects, pt), Ut, tt.startSelection.map(At), Lt)
    }
    const nt = /^(input\.type|delete)($|\.)/;
    class vt {
      constructor(tt, pt) {
        let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          Lt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : void 0;
        this.done = tt, this.undone = pt, this.prevTime = ht, this.prevUserEvent = Lt
      }
      isolate() {
        return this.prevTime ? new vt(this.done, this.undone) : this
      }
      addChanges(tt, pt, ht, Lt, Rt) {
        let At = this.done,
          Ut = At[At.length - 1];
        return At = Ut && Ut.changes && !Ut.changes.empty && tt.changes && (!ht || nt.test(ht)) && (!Ut.selectionsAfter.length && pt - this.prevTime < Lt.newGroupDelay && Lt.joinToEvent(Rt, function(tt, pt) {
          let ht = [],
            Lt = !1;
          return tt.iterChangedRanges(((tt, pt) => ht.push(tt, pt))), pt.iterChangedRanges(((tt, pt, Rt, At) => {
            for (let bt = 0; bt < ht.length;) {
              let tt = ht[bt++],
                pt = ht[bt++];
              At >= tt && Rt <= pt && (Lt = !0)
            }
          })), Lt
        }(Ut.changes, tt.changes)) || "input.type.compose" == ht) ? Xt(At, At.length - 1, Lt.minDepth, new lt(tt.changes.compose(Ut.changes), st(bt.H.mapEffects(tt.effects, Ut.changes), Ut.effects), Ut.mapped, Ut.startSelection, dt)) : Xt(At, At.length, Lt.minDepth, tt), new vt(At, dt, pt, ht)
      }
      addSelection(tt, pt, ht, Lt) {
        let Rt = this.done.length ? this.done[this.done.length - 1].selectionsAfter : dt;
        return Rt.length > 0 && pt - this.prevTime < Lt && ht == this.prevUserEvent && ht && /^select($|\.)/.test(ht) && (At = Rt[Rt.length - 1], bt = tt, At.CK.length == bt.CK.length && 0 === At.CK.filter(((tt, pt) => tt.empty != bt.CK[pt].empty)).length) ? this : new vt(ut(this.done, tt), this.undone, pt, ht);
        var At, bt
      }
      addMapping(tt) {
        return new vt(gt(this.done, tt), gt(this.undone, tt), this.prevTime, this.prevUserEvent)
      }
      pop(tt, pt, ht) {
        let Lt = 0 == tt ? this.done : this.undone;
        if (0 == Lt.length) return null;
        let Rt = Lt[Lt.length - 1],
          At = Rt.selectionsAfter[0] || (Rt.startSelection ? Rt.startSelection.map(Rt.changes.invertedDesc, 1) : pt.selection);
        if (ht && Rt.selectionsAfter.length) return pt.update({
          selection: Rt.selectionsAfter[Rt.selectionsAfter.length - 1],
          annotations: qt.of({
            side: tt,
            rest: Pt(Lt),
            selection: At
          }),
          userEvent: 0 == tt ? "select.undo" : "select.redo",
          scrollIntoView: !0
        });
        if (Rt.changes) {
          let ht = 1 == Lt.length ? dt : Lt.slice(0, Lt.length - 1);
          return Rt.mapped && (ht = gt(ht, Rt.mapped)), pt.update({
            changes: Rt.changes,
            selection: Rt.startSelection,
            effects: Rt.effects,
            annotations: qt.of({
              side: tt,
              rest: ht,
              selection: At
            }),
            filter: !1,
            userEvent: 0 == tt ? "undo" : "redo",
            scrollIntoView: !0
          })
        }
        return null
      }
    }
    vt.empty = new vt(dt, dt);
    const Zt = [{
      key: "Mod-z",
      run: Dt,
      preventDefault: !0
    }, {
      key: "Mod-y",
      mac: "Mod-Shift-z",
      run: Mt,
      preventDefault: !0
    }, {
      linux: "Ctrl-Shift-z",
      run: Mt,
      preventDefault: !0
    }, {
      key: "Mod-u",
      run: Ct,
      preventDefault: !0
    }, {
      key: "Alt-u",
      mac: "Mod-Shift-u",
      run: jt,
      preventDefault: !0
    }];

    function yt(tt, pt) {
      return bt.n.create(tt.CK.map(pt), tt.mainIndex)
    }

    function Nt(tt, pt) {
      return tt.update({
        selection: pt,
        scrollIntoView: !0,
        userEvent: "select"
      })
    }

    function wt(tt, pt) {
      let {
        state: ht,
        dispatch: Lt
      } = tt, Rt = yt(ht.selection, pt);
      return !Rt.eq(ht.selection, !0) && (Lt(Nt(ht, Rt)), !0)
    }

    function xt(tt, pt) {
      return bt.n.cursor(pt ? tt.to : tt.from)
    }

    function Ht(tt, pt) {
      return wt(tt, (ht => ht.empty ? tt.moveByChar(ht, pt) : xt(ht, pt)))
    }

    function Vt(tt) {
      return tt.textDirectionAt(tt.state.selection.main.head) == Ut.f.LTR
    }
    const ct = tt => Ht(tt, !Vt(tt)),
      zt = tt => Ht(tt, Vt(tt));

    function Et(tt, pt) {
      return wt(tt, (ht => ht.empty ? tt.moveByGroup(ht, pt) : xt(ht, pt)))
    }
    "undefined" != typeof Intl && Intl.Segmenter;

    function St(tt, pt, ht) {
      if (pt.type.prop(ht)) return !0;
      let Lt = pt.to - pt.from;
      return Lt && (Lt > 2 || /[^\s,.;:]/.test(tt.sliceDoc(pt.from, pt.to))) || pt.firstChild
    }

    function Jt(tt, pt, ht) {
      let Lt, Rt, At = (0, Gt.qb)(tt).resolveInner(pt.head),
        Ut = ht ? et.j.closedBy : et.j.openedBy;
      for (let bt = pt.head;;) {
        let pt = ht ? At.childAfter(bt) : At.childBefore(bt);
        if (!pt) break;
        St(tt, pt, Ut) ? At = pt : bt = ht ? pt.to : pt.from
      }
      return Rt = At.type.prop(Ut) && (Lt = ht ? (0, Gt.hb)(tt, At.from, 1) : (0, Gt.hb)(tt, At.to, -1)) && Lt.matched ? ht ? Lt.end.to : Lt.end.from : ht ? At.to : At.from, bt.n.cursor(Rt, ht ? -1 : 1)
    }

    function tp(tt, pt) {
      return wt(tt, (ht => {
        if (!ht.empty) return xt(ht, pt);
        let Lt = tt.moveVertically(ht, pt);
        return Lt.head != ht.head ? Lt : tt.moveToLineBoundary(ht, pt)
      }))
    }
    const pp = tt => tp(tt, !1),
      hp = tt => tp(tt, !0);

    function Lp(tt) {
      let pt, ht = tt.scrollDOM.clientHeight < tt.scrollDOM.scrollHeight - 2,
        Lt = 0,
        Rt = 0;
      if (ht) {
        for (let pt of tt.state.facet(Ut.g.scrollMargins)) {
          let ht = pt(tt);
          (null === ht || void 0 === ht ? void 0 : ht.top) && (Lt = Math.max(null === ht || void 0 === ht ? void 0 : ht.top, Lt)), (null === ht || void 0 === ht ? void 0 : ht.bottom) && (Rt = Math.max(null === ht || void 0 === ht ? void 0 : ht.bottom, Rt))
        }
        pt = tt.scrollDOM.clientHeight - Lt - Rt
      } else pt = (tt.dom.ownerDocument.defaultView || window).innerHeight;
      return {
        marginTop: Lt,
        marginBottom: Rt,
        selfScroll: ht,
        height: Math.max(tt.defaultLineHeight, pt - 5)
      }
    }

    function Rp(tt, pt) {
      let ht, Lt = Lp(tt),
        {
          state: Rt
        } = tt,
        At = yt(Rt.selection, (ht => ht.empty ? tt.moveVertically(ht, pt, Lt.height) : xt(ht, pt)));
      if (At.eq(Rt.selection)) return !1;
      if (Lt.selfScroll) {
        let pt = tt.coordsAtPos(Rt.selection.main.head),
          bt = tt.scrollDOM.getBoundingClientRect(),
          Gt = bt.top + Lt.marginTop,
          et = bt.bottom - Lt.marginBottom;
        pt && pt.top > Gt && pt.bottom < et && (ht = Ut.g.scrollIntoView(At.main.head, {
          y: "start",
          yMargin: pt.top - Gt
        }))
      }
      return tt.dispatch(Nt(Rt, At), {
        effects: ht
      }), !0
    }
    const Ap = tt => Rp(tt, !1),
      bp = tt => Rp(tt, !0);

    function Up(tt, pt, ht) {
      let Lt = tt.lineBlockAt(pt.head),
        Rt = tt.moveToLineBoundary(pt, ht);
      if (Rt.head == pt.head && Rt.head != (ht ? Lt.to : Lt.from) && (Rt = tt.moveToLineBoundary(pt, ht, !1)), !ht && Rt.head == Lt.from && Lt.length) {
        let ht = /^\s*/.exec(tt.state.sliceDoc(Lt.from, Math.min(Lt.from + 100, Lt.to)))[0].length;
        ht && pt.head != Lt.from + ht && (Rt = bt.n.cursor(Lt.from + ht))
      }
      return Rt
    }

    function Gp(tt, pt, ht) {
      let Lt = !1,
        Rt = yt(tt.selection, (pt => {
          let Rt = (0, Gt.hb)(tt, pt.head, -1) || (0, Gt.hb)(tt, pt.head, 1) || pt.head > 0 && (0, Gt.hb)(tt, pt.head - 1, 1) || pt.head < tt.doc.length && (0, Gt.hb)(tt, pt.head + 1, -1);
          if (!Rt || !Rt.end) return pt;
          Lt = !0;
          let At = Rt.start.from == pt.head ? Rt.end.to : Rt.end.from;
          return ht ? bt.n.range(pt.anchor, At) : bt.n.cursor(At)
        }));
      return !!Lt && (pt(Nt(tt, Rt)), !0)
    }

    function ep(tt, pt) {
      let ht = yt(tt.state.selection, (tt => {
        let ht = pt(tt);
        return bt.n.range(tt.anchor, ht.head, ht.goalColumn, ht.bidiLevel || void 0, ht.assoc)
      }));
      return !ht.eq(tt.state.selection) && (tt.dispatch(Nt(tt.state, ht)), !0)
    }

    function kp(tt, pt) {
      return ep(tt, (ht => tt.moveByChar(ht, pt)))
    }
    const mp = tt => kp(tt, !Vt(tt)),
      Tp = tt => kp(tt, Vt(tt));

    function Op(tt, pt) {
      return ep(tt, (ht => tt.moveByGroup(ht, pt)))
    }

    function rp(tt, pt) {
      return ep(tt, (ht => tt.moveVertically(ht, pt)))
    }
    const fp = tt => rp(tt, !1),
      Kp = tt => rp(tt, !0);

    function ip(tt, pt) {
      return ep(tt, (ht => tt.moveVertically(ht, pt, Lp(tt).height)))
    }
    const qp = tt => ip(tt, !1),
      op = tt => ip(tt, !0),
      Ip = tt => {
        let {
          state: pt,
          dispatch: ht
        } = tt;
        return ht(Nt(pt, {
          anchor: 0
        })), !0
      },
      Qp = tt => {
        let {
          state: pt,
          dispatch: ht
        } = tt;
        return ht(Nt(pt, {
          anchor: pt.doc.length
        })), !0
      },
      Yp = tt => {
        let {
          state: pt,
          dispatch: ht
        } = tt;
        return ht(Nt(pt, {
          anchor: pt.selection.main.anchor,
          head: 0
        })), !0
      },
      Bp = tt => {
        let {
          state: pt,
          dispatch: ht
        } = tt;
        return ht(Nt(pt, {
          anchor: pt.selection.main.anchor,
          head: pt.doc.length
        })), !0
      };

    function Dp(tt, pt) {
      let {
        state: ht
      } = tt, Lt = ht.selection, Rt = ht.selection.CK.slice();
      for (let At of ht.selection.CK) {
        let Lt = ht.doc.lineAt(At.head);
        if (pt ? Lt.to < tt.state.doc.length : Lt.from > 0)
          for (let ht = At;;) {
            let At = tt.moveVertically(ht, pt);
            if (At.head < Lt.from || At.head > Lt.to) {
              Rt.some((tt => tt.head == At.head)) || Rt.push(At);
              break
            }
            if (At.head == ht.head) break;
            ht = At
          }
      }
      return Rt.length != Lt.CK.length && (tt.dispatch(Nt(ht, bt.n.create(Rt, Rt.length - 1))), !0)
    }

    function Mp(tt, pt) {
      if (tt.state.readOnly) return !1;
      let ht = "delete.selection",
        {
          state: Lt
        } = tt,
        Rt = Lt.changeByRange((Lt => {
          let {
            from: Rt,
            to: At
          } = Lt;
          if (Rt == At) {
            let bt = pt(Lt);
            bt < Rt ? (ht = "delete.backward", bt = Cp(tt, bt, !1)) : bt > Rt && (ht = "delete.forward", bt = Cp(tt, bt, !0)), Rt = Math.min(Rt, bt), At = Math.max(At, bt)
          } else Rt = Cp(tt, Rt, !1), At = Cp(tt, At, !0);
          return Rt == At ? {
            range: Lt
          } : {
            changes: {
              from: Rt,
              to: At
            },
            range: bt.n.cursor(Rt, Rt < Lt.head ? -1 : 1)
          }
        }));
      return !Rt.changes.empty && (tt.dispatch(Lt.update(Rt, {
        scrollIntoView: !0,
        userEvent: ht,
        effects: "delete.selection" == ht ? Ut.g.announce.of(Lt.phrase("Selection deleted")) : void 0
      })), !0)
    }

    function Cp(tt, pt, ht) {
      if (tt instanceof Ut.g)
        for (let Lt of tt.state.facet(Ut.g.atomicRanges).map((pt => pt(tt)))) Lt.between(pt, pt, ((tt, Lt) => {
          tt < pt && Lt > pt && (pt = ht ? Lt : tt)
        }));
      return pt
    }
    const jp = (tt, pt, ht) => Mp(tt, (Lt => {
        let Rt, At, Ut = Lt.from,
          {
            state: et
          } = tt,
          kt = et.doc.lineAt(Ut);
        if (ht && !pt && Ut > kt.from && Ut < kt.from + 200 && !/[^ \t]/.test(Rt = kt.text.slice(0, Ut - kt.from))) {
          if ("\t" == Rt[Rt.length - 1]) return Ut - 1;
          let tt = (0, bt.Y)(Rt, et.tabSize) % (0, Gt.P)(et) || (0, Gt.P)(et);
          for (let pt = 0; pt < tt && " " == Rt[Rt.length - 1 - pt]; pt++) Ut--;
          At = Ut
        } else At = (0, bt.$)(kt.text, Ut - kt.from, pt, pt) + kt.from, At == Ut && kt.number != (pt ? et.doc.lines : 1) ? At += pt ? 1 : -1 : !pt && /[\ufe00-\ufe0f]/.test(kt.text.slice(At - kt.from, Ut - kt.from)) && (At = (0, bt.$)(kt.text, At - kt.from, !1, !1) + kt.from);
        return At
      })),
      lp = tt => jp(tt, !1, !0),
      Xp = tt => jp(tt, !0, !1),
      sp = (tt, pt) => Mp(tt, (ht => {
        let Lt = ht.head,
          {
            state: Rt
          } = tt,
          At = Rt.doc.lineAt(Lt),
          Ut = Rt.charCategorizer(Lt);
        for (let tt = null;;) {
          if (Lt == (pt ? At.to : At.from)) {
            Lt == ht.head && At.number != (pt ? Rt.doc.lines : 1) && (Lt += pt ? 1 : -1);
            break
          }
          let Gt = (0, bt.$)(At.text, Lt - At.from, pt) + At.from,
            et = At.text.slice(Math.min(Lt, Gt) - At.from, Math.max(Lt, Gt) - At.from),
            kt = Ut(et);
          if (null != tt && kt != tt) break;
          " " == et && Lt == ht.head || (tt = kt), Lt = Gt
        }
        return Lt
      })),
      dp = tt => sp(tt, !1);

    function Wp(tt) {
      let pt = [],
        ht = -1;
      for (let Lt of tt.selection.CK) {
        let Rt = tt.doc.lineAt(Lt.from),
          At = tt.doc.lineAt(Lt.to);
        if (Lt.empty || Lt.to != At.from || (At = tt.doc.lineAt(Lt.to - 1)), ht >= Rt.number) {
          let tt = pt[pt.length - 1];
          tt.to = At.to, tt.CK.push(Lt)
        } else pt.push({
          from: Rt.from,
          to: At.to,
          CK: [Lt]
        });
        ht = At.number + 1
      }
      return pt
    }

    function Pp(tt, pt, ht) {
      if (tt.readOnly) return !1;
      let Lt = [],
        Rt = [];
      for (let At of Wp(tt)) {
        if (ht ? At.to == tt.doc.length : 0 == At.from) continue;
        let pt = tt.doc.lineAt(ht ? At.to + 1 : At.from - 1),
          Ut = pt.length + 1;
        if (ht) {
          Lt.push({
            from: At.to,
            to: pt.to
          }, {
            from: At.from,
            insert: pt.text + tt.lineBreak
          });
          for (let pt of At.CK) Rt.push(bt.n.range(Math.min(tt.doc.length, pt.anchor + Ut), Math.min(tt.doc.length, pt.head + Ut)))
        } else {
          Lt.push({
            from: pt.from,
            to: At.from
          }, {
            from: At.to,
            insert: tt.lineBreak + pt.text
          });
          for (let tt of At.CK) Rt.push(bt.n.range(tt.anchor - Ut, tt.head - Ut))
        }
      }
      return !!Lt.length && (pt(tt.update({
        changes: Lt,
        scrollIntoView: !0,
        selection: bt.n.create(Rt, tt.selection.mainIndex),
        userEvent: "move.line"
      })), !0)
    }

    function gp(tt, pt, ht) {
      if (tt.readOnly) return !1;
      let Lt = [];
      for (let At of Wp(tt)) ht ? Lt.push({
        from: At.from,
        insert: tt.doc.slice(At.from, At.to) + tt.lineBreak
      }) : Lt.push({
        from: At.to,
        insert: tt.lineBreak + tt.doc.slice(At.from, At.to)
      });
      let Rt = tt.changes(Lt);
      return pt(tt.update({
        changes: Rt,
        selection: tt.selection.map(Rt, ht ? 1 : -1),
        scrollIntoView: !0,
        userEvent: "input.copyline"
      })), !0
    }
    const Fp = np(!1);

    function np(tt) {
      return pt => {
        let {
          state: ht,
          dispatch: Lt
        } = pt;
        if (ht.readOnly) return !1;
        let Rt = ht.changeByRange((pt => {
          let {
            from: Lt,
            to: Rt
          } = pt, At = ht.doc.lineAt(Lt), Ut = !tt && Lt == Rt && function(tt, pt) {
            if (/\(\)|\[\]|\{\}/.test(tt.sliceDoc(pt - 1, pt + 1))) return {
              from: pt,
              to: pt
            };
            let ht, Lt = (0, Gt.qb)(tt).resolveInner(pt),
              Rt = Lt.childBefore(pt),
              At = Lt.childAfter(pt);
            return Rt && At && Rt.to <= pt && At.from >= pt && (ht = Rt.type.prop(et.j.closedBy)) && ht.indexOf(At.name) > -1 && tt.doc.lineAt(Rt.to).from == tt.doc.lineAt(At.from).from && !/\S/.test(tt.sliceDoc(Rt.to, At.from)) ? {
              from: Rt.to,
              to: At.from
            } : null
          }(ht, Lt);
          tt && (Lt = Rt = (Rt <= At.to ? At : ht.doc.lineAt(Rt)).to);
          let kt = new Gt.h(ht, {
              simulateBreak: Lt,
              simulateDoubleBreak: !!Ut
            }),
            mt = (0, Gt.S)(kt, Lt);
          for (null == mt && (mt = (0, bt.Y)(/^\s*/.exec(ht.doc.lineAt(Lt).text)[0], ht.tabSize)); Rt < At.to && /\s/.test(At.text[Rt - At.from]);) Rt++;
          Ut ? ({
            from: Lt,
            to: Rt
          } = Ut) : Lt > At.from && Lt < At.from + 100 && !/\S/.test(At.text.slice(0, Lt)) && (Lt = At.from);
          let Tt = ["", (0, Gt.$)(ht, mt)];
          return Ut && Tt.push((0, Gt.$)(ht, kt.lineIndent(At.from, -1))), {
            changes: {
              from: Lt,
              to: Rt,
              insert: bt.O.of(Tt)
            },
            range: bt.n.cursor(Lt + 1 + Tt[1].length)
          }
        }));
        return Lt(ht.update(Rt, {
          scrollIntoView: !0,
          userEvent: "input"
        })), !0
      }
    }

    function vp(tt, pt) {
      let ht = -1;
      return tt.changeByRange((Lt => {
        let Rt = [];
        for (let bt = Lt.from; bt <= Lt.to;) {
          let At = tt.doc.lineAt(bt);
          At.number > ht && (Lt.empty || Lt.to > At.from) && (pt(At, Rt, Lt), ht = At.number), bt = At.to + 1
        }
        let At = tt.changes(Rt);
        return {
          changes: Rt,
          range: bt.n.range(At.mapPos(Lt.anchor, 1), At.mapPos(Lt.head, 1))
        }
      }))
    }
    const Zp = tt => {
        let {
          state: pt,
          dispatch: ht
        } = tt;
        return !pt.readOnly && (ht(pt.update(vp(pt, ((tt, ht) => {
          ht.push({
            from: tt.from,
            insert: pt.facet(Gt.db)
          })
        })), {
          userEvent: "input.indent"
        })), !0)
      },
      yp = tt => {
        let {
          state: pt,
          dispatch: ht
        } = tt;
        return !pt.readOnly && (ht(pt.update(vp(pt, ((tt, ht) => {
          let Lt = /^\s*/.exec(tt.text)[0];
          if (!Lt) return;
          let Rt = (0, bt.Y)(Lt, pt.tabSize),
            At = 0,
            Ut = (0, Gt.$)(pt, Math.max(0, Rt - (0, Gt.P)(pt)));
          for (; At < Lt.length && At < Ut.length && Lt.charCodeAt(At) == Ut.charCodeAt(At);) At++;
          ht.push({
            from: tt.from + At,
            to: tt.from + Lt.length,
            insert: Ut.slice(At)
          })
        })), {
          userEvent: "delete.dedent"
        })), !0)
      },
      Np = [{
        key: "Alt-ArrowLeft",
        mac: "Ctrl-ArrowLeft",
        run: tt => wt(tt, (pt => Jt(tt.state, pt, !Vt(tt)))),
        shift: tt => ep(tt, (pt => Jt(tt.state, pt, !Vt(tt))))
      }, {
        key: "Alt-ArrowRight",
        mac: "Ctrl-ArrowRight",
        run: tt => wt(tt, (pt => Jt(tt.state, pt, Vt(tt)))),
        shift: tt => ep(tt, (pt => Jt(tt.state, pt, Vt(tt))))
      }, {
        key: "Alt-ArrowUp",
        run: tt => {
          let {
            state: pt,
            dispatch: ht
          } = tt;
          return Pp(pt, ht, !1)
        }
      }, {
        key: "Shift-Alt-ArrowUp",
        run: tt => {
          let {
            state: pt,
            dispatch: ht
          } = tt;
          return gp(pt, ht, !1)
        }
      }, {
        key: "Alt-ArrowDown",
        run: tt => {
          let {
            state: pt,
            dispatch: ht
          } = tt;
          return Pp(pt, ht, !0)
        }
      }, {
        key: "Shift-Alt-ArrowDown",
        run: tt => {
          let {
            state: pt,
            dispatch: ht
          } = tt;
          return gp(pt, ht, !0)
        }
      }, {
        key: "Mod-Alt-ArrowUp",
        run: tt => Dp(tt, !1)
      }, {
        key: "Mod-Alt-ArrowDown",
        run: tt => Dp(tt, !0)
      }, {
        key: "Escape",
        run: tt => {
          let {
            state: pt,
            dispatch: ht
          } = tt, Lt = pt.selection, Rt = null;
          return Lt.CK.length > 1 ? Rt = bt.n.create([Lt.main]) : Lt.main.empty || (Rt = bt.n.create([bt.n.cursor(Lt.main.head)])), !!Rt && (ht(Nt(pt, Rt)), !0)
        }
      }, {
        key: "Mod-Enter",
        run: np(!0)
      }, {
        key: "Alt-l",
        mac: "Ctrl-l",
        run: tt => {
          let {
            state: pt,
            dispatch: ht
          } = tt, Lt = Wp(pt).map((tt => {
            let {
              from: ht,
              to: Lt
            } = tt;
            return bt.n.range(ht, Math.min(Lt + 1, pt.doc.length))
          }));
          return ht(pt.update({
            selection: bt.n.create(Lt),
            userEvent: "select"
          })), !0
        }
      }, {
        key: "Mod-i",
        run: tt => {
          let {
            state: pt,
            dispatch: ht
          } = tt, Lt = yt(pt.selection, (tt => {
            let ht = (0, Gt.qb)(pt),
              Lt = ht.resolveStack(tt.from, 1);
            if (tt.empty) {
              let pt = ht.resolveStack(tt.from, -1);
              pt.node.from >= Lt.node.from && pt.node.to <= Lt.node.to && (Lt = pt)
            }
            for (let pt = Lt; pt; pt = pt.next) {
              let {
                node: ht
              } = pt;
              if ((ht.from < tt.from && ht.to >= tt.to || ht.to > tt.to && ht.from <= tt.from) && pt.next) return bt.n.range(ht.to, ht.from)
            }
            return tt
          }));
          return !Lt.eq(pt.selection) && (ht(Nt(pt, Lt)), !0)
        },
        preventDefault: !0
      }, {
        key: "Mod-[",
        run: yp
      }, {
        key: "Mod-]",
        run: Zp
      }, {
        key: "Mod-Alt-\\",
        run: tt => {
          let {
            state: pt,
            dispatch: ht
          } = tt;
          if (pt.readOnly) return !1;
          let Lt = Object.create(null),
            Rt = new Gt.h(pt, {
              overrideIndentation: tt => {
                let pt = Lt[tt];
                return null == pt ? -1 : pt
              }
            }),
            At = vp(pt, ((tt, ht, At) => {
              let bt = (0, Gt.S)(Rt, tt.from);
              if (null == bt) return;
              /\S/.test(tt.text) || (bt = 0);
              let Ut = /^\s*/.exec(tt.text)[0],
                et = (0, Gt.$)(pt, bt);
              (Ut != et || At.from < tt.from + Ut.length) && (Lt[tt.from] = bt, ht.push({
                from: tt.from,
                to: tt.from + Ut.length,
                insert: et
              }))
            }));
          return At.changes.empty || ht(pt.update(At, {
            userEvent: "indent"
          })), !0
        }
      }, {
        key: "Shift-Mod-k",
        run: tt => {
          if (tt.state.readOnly) return !1;
          let {
            state: pt
          } = tt, ht = pt.changes(Wp(pt).map((tt => {
            let {
              from: ht,
              to: Lt
            } = tt;
            return ht > 0 ? ht-- : Lt < pt.doc.length && Lt++, {
              from: ht,
              to: Lt
            }
          }))), Lt = yt(pt.selection, (pt => {
            let ht;
            if (tt.lineWrapping) {
              let Lt = tt.lineBlockAt(pt.head),
                Rt = tt.coordsAtPos(pt.head, pt.assoc || 1);
              Rt && (ht = Lt.bottom + tt.documentTop - Rt.bottom + tt.defaultLineHeight / 2)
            }
            return tt.moveVertically(pt, !0, ht)
          })).map(ht);
          return tt.dispatch({
            changes: ht,
            selection: Lt,
            scrollIntoView: !0,
            userEvent: "delete.line"
          }), !0
        }
      }, {
        key: "Shift-Mod-\\",
        run: tt => {
          let {
            state: pt,
            dispatch: ht
          } = tt;
          return Gp(pt, ht, !1)
        }
      }, {
        key: "Mod-/",
        run: tt => {
          let {
            state: pt
          } = tt, ht = pt.doc.lineAt(pt.selection.main.from), Lt = rt(tt.state, ht.from);
          return Lt.line ? mt(tt) : !!Lt.block && Ot(tt)
        }
      }, {
        key: "Alt-A",
        run: Tt
      }, {
        key: "Ctrl-m",
        mac: "Shift-Alt-m",
        run: tt => (tt.setTabFocusMode(), !0)
      }].concat([{
        key: "ArrowLeft",
        run: ct,
        shift: mp,
        preventDefault: !0
      }, {
        key: "Mod-ArrowLeft",
        mac: "Alt-ArrowLeft",
        run: tt => Et(tt, !Vt(tt)),
        shift: tt => Op(tt, !Vt(tt)),
        preventDefault: !0
      }, {
        mac: "Cmd-ArrowLeft",
        run: tt => wt(tt, (pt => Up(tt, pt, !Vt(tt)))),
        shift: tt => ep(tt, (pt => Up(tt, pt, !Vt(tt)))),
        preventDefault: !0
      }, {
        key: "ArrowRight",
        run: zt,
        shift: Tp,
        preventDefault: !0
      }, {
        key: "Mod-ArrowRight",
        mac: "Alt-ArrowRight",
        run: tt => Et(tt, Vt(tt)),
        shift: tt => Op(tt, Vt(tt)),
        preventDefault: !0
      }, {
        mac: "Cmd-ArrowRight",
        run: tt => wt(tt, (pt => Up(tt, pt, Vt(tt)))),
        shift: tt => ep(tt, (pt => Up(tt, pt, Vt(tt)))),
        preventDefault: !0
      }, {
        key: "ArrowUp",
        run: pp,
        shift: fp,
        preventDefault: !0
      }, {
        mac: "Cmd-ArrowUp",
        run: Ip,
        shift: Yp
      }, {
        mac: "Ctrl-ArrowUp",
        run: Ap,
        shift: qp
      }, {
        key: "ArrowDown",
        run: hp,
        shift: Kp,
        preventDefault: !0
      }, {
        mac: "Cmd-ArrowDown",
        run: Qp,
        shift: Bp
      }, {
        mac: "Ctrl-ArrowDown",
        run: bp,
        shift: op
      }, {
        key: "PageUp",
        run: Ap,
        shift: qp
      }, {
        key: "PageDown",
        run: bp,
        shift: op
      }, {
        key: "Home",
        run: tt => wt(tt, (pt => Up(tt, pt, !1))),
        shift: tt => ep(tt, (pt => Up(tt, pt, !1))),
        preventDefault: !0
      }, {
        key: "Mod-Home",
        run: Ip,
        shift: Yp
      }, {
        key: "End",
        run: tt => wt(tt, (pt => Up(tt, pt, !0))),
        shift: tt => ep(tt, (pt => Up(tt, pt, !0))),
        preventDefault: !0
      }, {
        key: "Mod-End",
        run: Qp,
        shift: Bp
      }, {
        key: "Enter",
        run: Fp,
        shift: Fp
      }, {
        key: "Mod-a",
        run: tt => {
          let {
            state: pt,
            dispatch: ht
          } = tt;
          return ht(pt.update({
            selection: {
              anchor: 0,
              head: pt.doc.length
            },
            userEvent: "select"
          })), !0
        }
      }, {
        key: "Backspace",
        run: lp,
        shift: lp,
        preventDefault: !0
      }, {
        key: "Delete",
        run: Xp,
        preventDefault: !0
      }, {
        key: "Mod-Backspace",
        mac: "Alt-Backspace",
        run: dp,
        preventDefault: !0
      }, {
        key: "Mod-Delete",
        mac: "Alt-Delete",
        run: tt => sp(tt, !0),
        preventDefault: !0
      }, {
        mac: "Mod-Backspace",
        run: tt => Mp(tt, (pt => {
          let ht = tt.moveToLineBoundary(pt, !1).head;
          return pt.head > ht ? ht : Math.max(0, pt.head - 1)
        })),
        preventDefault: !0
      }, {
        mac: "Mod-Delete",
        run: tt => Mp(tt, (pt => {
          let ht = tt.moveToLineBoundary(pt, !0).head;
          return pt.head < ht ? ht : Math.min(tt.state.doc.length, pt.head + 1)
        })),
        preventDefault: !0
      }].concat([{
        key: "Ctrl-b",
        run: ct,
        shift: mp,
        preventDefault: !0
      }, {
        key: "Ctrl-f",
        run: zt,
        shift: Tp
      }, {
        key: "Ctrl-p",
        run: pp,
        shift: fp
      }, {
        key: "Ctrl-n",
        run: hp,
        shift: Kp
      }, {
        key: "Ctrl-a",
        run: tt => wt(tt, (pt => bt.n.cursor(tt.lineBlockAt(pt.head).from, 1))),
        shift: tt => ep(tt, (pt => bt.n.cursor(tt.lineBlockAt(pt.head).from)))
      }, {
        key: "Ctrl-e",
        run: tt => wt(tt, (pt => bt.n.cursor(tt.lineBlockAt(pt.head).to, -1))),
        shift: tt => ep(tt, (pt => bt.n.cursor(tt.lineBlockAt(pt.head).to)))
      }, {
        key: "Ctrl-d",
        run: Xp
      }, {
        key: "Ctrl-h",
        run: lp
      }, {
        key: "Ctrl-k",
        run: tt => Mp(tt, (pt => {
          let ht = tt.lineBlockAt(pt.head).to;
          return pt.head < ht ? ht : Math.min(tt.state.doc.length, pt.head + 1)
        }))
      }, {
        key: "Ctrl-Alt-h",
        run: dp
      }, {
        key: "Ctrl-o",
        run: tt => {
          let {
            state: pt,
            dispatch: ht
          } = tt;
          if (pt.readOnly) return !1;
          let Lt = pt.changeByRange((tt => ({
            changes: {
              from: tt.from,
              to: tt.to,
              insert: bt.O.of(["", ""])
            },
            range: bt.n.cursor(tt.from)
          })));
          return ht(pt.update(Lt, {
            scrollIntoView: !0,
            userEvent: "input"
          })), !0
        }
      }, {
        key: "Ctrl-t",
        run: tt => {
          let {
            state: pt,
            dispatch: ht
          } = tt;
          if (pt.readOnly) return !1;
          let Lt = pt.changeByRange((tt => {
            if (!tt.empty || 0 == tt.from || tt.from == pt.doc.length) return {
              range: tt
            };
            let ht = tt.from,
              Lt = pt.doc.lineAt(ht),
              Rt = ht == Lt.from ? ht - 1 : (0, bt.$)(Lt.text, ht - Lt.from, !1) + Lt.from,
              At = ht == Lt.to ? ht + 1 : (0, bt.$)(Lt.text, ht - Lt.from, !0) + Lt.from;
            return {
              changes: {
                from: Rt,
                to: At,
                insert: pt.doc.slice(ht, At).append(pt.doc.slice(Rt, ht))
              },
              range: bt.n.cursor(At)
            }
          }));
          return !Lt.changes.empty && (ht(pt.update(Lt, {
            scrollIntoView: !0,
            userEvent: "move.character"
          })), !0)
        }
      }, {
        key: "Ctrl-v",
        run: bp
      }].map((tt => ({
        mac: tt.key,
        run: tt.run,
        shift: tt.shift
      }))))),
      wp = {
        key: "Tab",
        run: Zp,
        shift: yp
      };
    var xp = ht(57385),
      Hp = ht(57317),
      Vp = ht(57392),
      cp = function(tt) {
        void 0 === tt && (tt = {});
        var {
          crosshairCursor: pt = !1
        } = tt, ht = [];
        !1 !== tt.closeBracketsKeymap && (ht = ht.concat(Hp.h)), !1 !== tt.defaultKeymap && (ht = ht.concat(Np)), !1 !== tt.searchKeymap && (ht = ht.concat(xp.g)), !1 !== tt.historyKeymap && (ht = ht.concat(Zt)), !1 !== tt.foldKeymap && (ht = ht.concat(Gt.H)), !1 !== tt.completionKeymap && (ht = ht.concat(Hp.p)), !1 !== tt.lintKeymap && (ht = ht.concat(Vp.e));
        var Lt = [];
        return !1 !== tt.lineNumbers && Lt.push((0, Ut.T)()), !1 !== tt.highlightActiveLineGutter && Lt.push((0, Ut.G)()), !1 !== tt.highlightSpecialChars && Lt.push((0, Ut.O)()), !1 !== tt.history && Lt.push(function() {
          let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return [Yt, Qt.of(tt), Ut.g.domEventHandlers({
            beforeinput(tt, pt) {
              let ht = "historyUndo" == tt.inputType ? Dt : "historyRedo" == tt.inputType ? Mt : null;
              return !!ht && (tt.preventDefault(), ht(pt))
            }
          })]
        }()), !1 !== tt.foldGutter && Lt.push((0, Gt.D)()), !1 !== tt.drawSelection && Lt.push((0, Ut.r)()), !1 !== tt.dropCursor && Lt.push((0, Ut.v)()), !1 !== tt.allowMultipleSelections && Lt.push(bt.q.allowMultipleSelections.of(!0)), !1 !== tt.indentOnInput && Lt.push((0, Gt.X)()), !1 !== tt.syntaxHighlighting && Lt.push((0, Gt.jb)(Gt.x, {
          fallback: !0
        })), !1 !== tt.bracketMatching && Lt.push((0, Gt.r)()), !1 !== tt.closeBrackets && Lt.push((0, Hp.j)()), !1 !== tt.autocompletion && Lt.push((0, Hp.e)()), !1 !== tt.rectangularSelection && Lt.push((0, Ut.Z)()), !1 !== pt && Lt.push((0, Ut.o)()), !1 !== tt.highlightActiveLine && Lt.push((0, Ut.K)()), !1 !== tt.highlightSelectionMatches && Lt.push((0, xp.e)()), tt.tabSize && "number" === typeof tt.tabSize && Lt.push(Gt.db.of(" ".repeat(tt.tabSize))), Lt.concat([Ut.S.of(ht.flat())]).filter(Boolean)
      },
      zp = ht(57364);
    const ap = "#e5c07b",
      Ep = "#e06c75",
      Sp = "#56b6c2",
      Jp = "#ffffff",
      th = "#abb2bf",
      ph = "#7d8799",
      hh = "#61afef",
      Lh = "#98c379",
      Rh = "#d19a66",
      Ah = "#c678dd",
      bh = "#21252b",
      Uh = "#2c313a",
      Gh = "#282c34",
      eh = "#353a42",
      kh = "#3E4451",
      mh = "#528bff",
      Th = Ut.g.theme({
        "&": {
          color: th,
          backgroundColor: Gh
        },
        ".cm-content": {
          caretColor: mh
        },
        ".cm-cursor, .cm-dropCursor": {
          borderLeftColor: mh
        },
        "&.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionBackground, .cm-selectionBackground, .cm-content ::selection": {
          backgroundColor: kh
        },
        ".cm-panels": {
          backgroundColor: bh,
          color: th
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
          backgroundColor: Gh,
          color: ph,
          border: "none"
        },
        ".cm-activeLineGutter": {
          backgroundColor: Uh
        },
        ".cm-foldPlaceholder": {
          backgroundColor: "transparent",
          border: "none",
          color: "#ddd"
        },
        ".cm-tooltip": {
          border: "none",
          backgroundColor: eh
        },
        ".cm-tooltip .cm-tooltip-arrow:before": {
          borderTopColor: "transparent",
          borderBottomColor: "transparent"
        },
        ".cm-tooltip .cm-tooltip-arrow:after": {
          borderTopColor: eh,
          borderBottomColor: eh
        },
        ".cm-tooltip-autocomplete": {
          "& > ul > li[aria-selected]": {
            backgroundColor: Uh,
            color: th
          }
        }
      }, {
        dark: !0
      }),
      Oh = Gt.d.define([{
        tag: zp.i.keyword,
        color: Ah
      }, {
        tag: [zp.i.name, zp.i.deleted, zp.i.character, zp.i.propertyName, zp.i.macroName],
        color: Ep
      }, {
        tag: [zp.i.function(zp.i.variableName), zp.i.labelName],
        color: hh
      }, {
        tag: [zp.i.color, zp.i.constant(zp.i.name), zp.i.standard(zp.i.name)],
        color: Rh
      }, {
        tag: [zp.i.definition(zp.i.name), zp.i.separator],
        color: th
      }, {
        tag: [zp.i.typeName, zp.i.className, zp.i.number, zp.i.changed, zp.i.annotation, zp.i.modifier, zp.i.self, zp.i.namespace],
        color: ap
      }, {
        tag: [zp.i.operator, zp.i.operatorKeyword, zp.i.url, zp.i.escape, zp.i.regexp, zp.i.link, zp.i.special(zp.i.string)],
        color: Sp
      }, {
        tag: [zp.i.meta, zp.i.comment],
        color: ph
      }, {
        tag: zp.i.strong,
        fontWeight: "bold"
      }, {
        tag: zp.i.emphasis,
        fontStyle: "italic"
      }, {
        tag: zp.i.strikethrough,
        textDecoration: "line-through"
      }, {
        tag: zp.i.link,
        color: ph,
        textDecoration: "underline"
      }, {
        tag: zp.i.heading,
        fontWeight: "bold",
        color: Ep
      }, {
        tag: [zp.i.atom, zp.i.bool, zp.i.special(zp.i.variableName)],
        color: Rh
      }, {
        tag: [zp.i.processingInstruction, zp.i.string, zp.i.inserted],
        color: Lh
      }, {
        tag: zp.i.invalid,
        color: Jp
      }]),
      rh = [Th, (0, Gt.jb)(Oh)];
    var fh = Ut.g.theme({
      "&": {
        backgroundColor: "#fff"
      }
    }, {
      dark: !1
    });
    class Kh {
      constructor(tt, pt) {
        this.timeLeftMS = void 0, this.timeoutMS = void 0, this.isCancelled = !1, this.isTimeExhausted = !1, this.callbacks = [], this.timeLeftMS = pt, this.timeoutMS = pt, this.callbacks.push(tt)
      }
      Pm() {
        if (!this.isCancelled && !this.isTimeExhausted && (this.timeLeftMS--, this.timeLeftMS <= 0)) {
          this.isTimeExhausted = !0;
          var tt = this.callbacks.slice();
          this.callbacks.length = 0, tt.forEach((tt => {
            try {
              tt()
            } catch (pt) {
              console.error("TimeoutLatch callback error:", pt)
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
    class ih {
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
            tt.Pm(), tt.isDone && this.remove(tt)
          }))
        }), 1))
      }
      stop() {
        null !== this.interval && (clearInterval(this.interval), this.interval = null)
      }
    }
    var qh = null,
      oh = bt.d.define(),
      Ih = [];

    function Qh(tt) {
      var {
        value: pt,
        selection: ht,
        onChange: Lt,
        onStatistics: Rt,
        onCreateEditor: Gt,
        onUpdate: et,
        extensions: kt = Ih,
        autoFocus: mt,
        theme: Tt = "light",
        height: Ot = null,
        minHeight: rt = null,
        maxHeight: ft = null,
        width: Kt = null,
        minWidth: it = null,
        maxWidth: qt = null,
        placeholder: ot = "",
        editable: It = !0,
        readOnly: Qt = !1,
        indentWithTab: Yt = !0,
        basicSetup: Bt = !0,
        root: Dt,
        initialState: Mt
      } = tt, [Ct, jt] = (0, At.useState)(), [lt, Xt] = (0, At.useState)(), [st, dt] = (0, At.useState)(), Wt = (0, At.useState)((() => ({
        current: null
      })))[0], ut = (0, At.useState)((() => ({
        current: null
      })))[0], Pt = Ut.g.theme({
        "&": {
          height: Ot,
          minHeight: rt,
          maxHeight: ft,
          width: Kt,
          minWidth: it,
          maxWidth: qt
        },
        "& .cm-scroller": {
          height: "100% !important"
        }
      }), gt = Ut.g.updateListener.of((tt => {
        if (tt.docChanged && "function" === typeof Lt && !tt.transactions.some((tt => tt.annotation(oh)))) {
          Wt.current ? Wt.current.reset() : (Wt.current = new Kh((() => {
            if (ut.current) {
              var tt = ut.current;
              ut.current = null, tt()
            }
            Wt.current = null
          }), 200), ("undefined" === typeof window ? new ih : (qh || (qh = new ih), qh)).add(Wt.current));
          var pt = tt.state.doc.toString();
          Lt(pt, tt)
        }
        Rt && Rt((tt => ({
          line: tt.state.doc.lineAt(tt.state.selection.main.from),
          lineCount: tt.state.doc.lines,
          lineBreak: tt.state.lineBreak,
          length: tt.state.doc.length,
          readOnly: tt.state.readOnly,
          tabSize: tt.state.tabSize,
          selection: tt.state.selection,
          selectionAsSingle: tt.state.selection.asSingle().main,
          CK: tt.state.selection.CK,
          selectionCode: tt.state.sliceDoc(tt.state.selection.main.from, tt.state.selection.main.to),
          selections: tt.state.selection.CK.map((pt => tt.state.sliceDoc(pt.from, pt.to))),
          selectedText: tt.state.selection.CK.some((tt => !tt.empty))
        }))(tt))
      })), Ft = function(tt) {
        void 0 === tt && (tt = {});
        var {
          indentWithTab: pt = !0,
          editable: ht = !0,
          readOnly: Lt = !1,
          theme: Rt = "light",
          placeholder: At = "",
          basicSetup: Gt = !0
        } = tt, et = [];
        switch (pt && et.unshift(Ut.S.of([wp])), Gt && ("boolean" === typeof Gt ? et.unshift(cp()) : et.unshift(cp(Gt))), At && et.unshift((0, Ut.Y)(At)), Rt) {
          case "light":
            et.push(fh);
            break;
          case "dark":
            et.push(rh);
            break;
          case "none":
            break;
          default:
            et.push(Rt)
        }
        return !1 === ht && et.push(Ut.g.editable.of(!1)), Lt && et.push(bt.q.readOnly.of(!0)), [...et]
      }({
        theme: Tt,
        editable: It,
        readOnly: Qt,
        placeholder: ot,
        indentWithTab: Yt,
        basicSetup: Bt
      }), nt = [gt, Pt, ...Ft];
      return et && "function" === typeof et && nt.push(Ut.g.updateListener.of(et)), nt = nt.concat(kt), (0, At.useLayoutEffect)((() => {
        if (Ct && !st) {
          var tt = {
              doc: pt,
              selection: ht,
              extensions: nt
            },
            Lt = Mt ? bt.q.fromJSON(Mt.json, tt, Mt.fields) : bt.q.create(tt);
          if (dt(Lt), !lt) {
            var Rt = new Ut.g({
              state: Lt,
              parent: Ct,
              root: Dt
            });
            Xt(Rt), Gt && Gt(Rt, Lt)
          }
        }
        return () => {
          lt && (dt(void 0), Xt(void 0))
        }
      }), [Ct, st]), (0, At.useEffect)((() => {
        tt.container && jt(tt.container)
      }), [tt.container]), (0, At.useEffect)((() => () => {
        lt && (lt.destroy(), Xt(void 0)), Wt.current && (Wt.current.cancel(), Wt.current = null)
      }), [lt]), (0, At.useEffect)((() => {
        mt && lt && lt.focus()
      }), [mt, lt]), (0, At.useEffect)((() => {
        lt && lt.dispatch({
          effects: bt.H.reconfigure.of(nt)
        })
      }), [Tt, kt, Ot, rt, ft, Kt, it, qt, ot, It, Qt, Yt, Bt, Lt, et]), (0, At.useEffect)((() => {
        if (void 0 !== pt) {
          var tt = lt ? lt.state.doc.toString() : "";
          if (lt && pt !== tt) {
            var ht = () => {
              lt && pt !== lt.state.doc.toString() && lt.dispatch({
                changes: {
                  from: 0,
                  to: lt.state.doc.toString().length,
                  insert: pt || ""
                },
                annotations: [oh.of(!0)]
              })
            };
            Wt.current && !Wt.current.isDone ? ut.current = ht : ht()
          }
        }
      }), [pt, lt]), {
        state: st,
        setState: dt,
        view: lt,
        setView: Xt,
        container: Ct,
        setContainer: jt
      }
    }
    var Yh = ht(1504),
      Bh = ["className", "value", "selection", "extensions", "onChange", "onStatistics", "onCreateEditor", "onUpdate", "autoFocus", "theme", "height", "minHeight", "maxHeight", "width", "minWidth", "maxWidth", "basicSetup", "placeholder", "indentWithTab", "editable", "readOnly", "root", "initialState"],
      Dh = (0, At.forwardRef)(((tt, pt) => {
        var {
          className: ht,
          value: bt = "",
          selection: Ut,
          extensions: Gt = [],
          onChange: et,
          onStatistics: kt,
          onCreateEditor: mt,
          onUpdate: Tt,
          autoFocus: Ot,
          theme: rt = "light",
          height: ft,
          minHeight: Kt,
          maxHeight: it,
          width: qt,
          minWidth: ot,
          maxWidth: It,
          basicSetup: Qt,
          placeholder: Yt,
          indentWithTab: Bt,
          editable: Dt,
          readOnly: Mt,
          root: Ct,
          initialState: jt
        } = tt, lt = (0, Rt.e)(tt, Bh), Xt = (0, At.useRef)(null), {
          state: st,
          view: dt,
          container: Wt,
          setContainer: ut
        } = Qh({
          root: Ct,
          value: bt,
          autoFocus: Ot,
          theme: rt,
          height: ft,
          minHeight: Kt,
          maxHeight: it,
          width: qt,
          minWidth: ot,
          maxWidth: It,
          basicSetup: Qt,
          placeholder: Yt,
          indentWithTab: Bt,
          editable: Dt,
          readOnly: Mt,
          selection: Ut,
          onChange: et,
          onStatistics: kt,
          onCreateEditor: mt,
          onUpdate: Tt,
          extensions: Gt,
          initialState: jt
        });
        (0, At.useImperativeHandle)(pt, (() => ({
          editor: Xt.current,
          state: st,
          view: dt
        })), [Xt, Wt, st, dt]);
        var Pt = (0, At.useCallback)((tt => {
          Xt.current = tt, ut(tt)
        }), [ut]);
        if ("string" !== typeof bt) throw new Error("value must be typeof string but got " + typeof bt);
        var gt = "string" === typeof rt ? "cm-theme-" + rt : "cm-theme";
        return (0, Yh.jsx)("div", (0, Lt.e)({
          ref: Pt,
          className: gt + (ht ? " " + ht : "")
        }, lt))
      }));
    Dh.displayName = "CodeMirror";
    const Mh = Dh
  },
  57339: (tt, pt, ht) => {
    function Lt() {
      var tt = arguments[0];
      "string" == typeof tt && (tt = document.createElement(tt));
      var pt = 1,
        ht = arguments[1];
      if (ht && "object" == typeof ht && null == ht.nodeType && !Array.isArray(ht)) {
        for (var Lt in ht)
          if (Object.prototype.hasOwnProperty.call(ht, Lt)) {
            var At = ht[Lt];
            "string" == typeof At ? tt.setAttribute(Lt, At) : null != At && (tt[Lt] = At)
          } pt++
      }
      for (; pt < arguments.length; pt++) Rt(tt, arguments[pt]);
      return tt
    }

    function Rt(tt, pt) {
      if ("string" == typeof pt) tt.appendChild(document.createTextNode(pt));
      else if (null == pt);
      else if (null != pt.nodeType) tt.appendChild(pt);
      else {
        if (!Array.isArray(pt)) throw new RangeError("Unsupported child node: " + pt);
        for (var ht = 0; ht < pt.length; ht++) Rt(tt, pt[ht])
      }
    }
    ht.d(pt, {
      e: () => Lt
    })
  },
  57330: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => bt
    });
    const Lt = "undefined" == typeof Symbol ? "__\u037c" : Symbol.for("\u037c"),
      Rt = "undefined" == typeof Symbol ? "__styleSet" + Math.floor(1e8 * Math.random()) : Symbol("styleSet"),
      At = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : {};
    class bt {
      constructor(tt, pt) {
        this.rules = [];
        let {
          finish: ht
        } = pt || {};

        function Lt(tt) {
          return /^@/.test(tt) ? [tt] : tt.split(/,\s*/)
        }

        function Rt(tt, pt, At, bt) {
          let Ut = [],
            Gt = /^@(\w+)\b/.exec(tt[0]),
            et = Gt && "keyframes" == Gt[1];
          if (Gt && null == pt) return At.push(tt[0] + ";");
          for (let ht in pt) {
            let bt = pt[ht];
            if (/&/.test(ht)) Rt(ht.split(/,\s*/).map((pt => tt.map((tt => pt.replace(/&/, tt))))).reduce(((tt, pt) => tt.concat(pt))), bt, At);
            else if (bt && "object" == typeof bt) {
              if (!Gt) throw new RangeError("The value of a property (" + ht + ") should be a primitive value.");
              Rt(Lt(ht), bt, Ut, et)
            } else null != bt && Ut.push(ht.replace(/_.*/, "").replace(/[A-Z]/g, (tt => "-" + tt.toLowerCase())) + ": " + bt + ";")
          }(Ut.length || et) && At.push((!ht || Gt || bt ? tt : tt.map(ht)).join(", ") + " {" + Ut.join(" ") + "}")
        }
        for (let At in tt) Rt(Lt(At), tt[At], this.rules)
      }
      getRules() {
        return this.rules.join("\n")
      }
      static newName() {
        let tt = At[Lt] || 1;
        return At[Lt] = tt + 1, "\u037c" + tt.toString(36)
      }
      static mount(tt, pt, ht) {
        let Lt = tt[Rt],
          At = ht && ht.nonce;
        Lt ? At && Lt.setNonce(At) : Lt = new Gt(tt, At), Lt.mount(Array.isArray(pt) ? pt : [pt], tt)
      }
    }
    let Ut = new Map;
    class Gt {
      constructor(tt, pt) {
        let ht = tt.ownerDocument || tt,
          Lt = ht.defaultView;
        if (!tt.head && tt.adoptedStyleSheets && Lt.CSSStyleSheet) {
          let pt = Ut.get(ht);
          if (pt) return tt[Rt] = pt;
          this.sheet = new Lt.CSSStyleSheet, Ut.set(ht, this)
        } else this.styleTag = ht.createElement("style"), pt && this.styleTag.setAttribute("nonce", pt);
        this.modules = [], tt[Rt] = this
      }
      mount(tt, pt) {
        let ht = this.sheet,
          Lt = 0,
          Rt = 0;
        for (let At = 0; At < tt.length; At++) {
          let pt = tt[At],
            bt = this.modules.indexOf(pt);
          if (bt < Rt && bt > -1 && (this.modules.splice(bt, 1), Rt--, bt = -1), -1 == bt) {
            if (this.modules.splice(Rt++, 0, pt), ht)
              for (let tt = 0; tt < pt.rules.length; tt++) ht.insertRule(pt.rules[tt], Lt++)
          } else {
            for (; Rt < bt;) Lt += this.modules[Rt++].rules.length;
            Lt += pt.rules.length, Rt++
          }
        }
        if (ht) pt.adoptedStyleSheets.indexOf(this.sheet) < 0 && (pt.adoptedStyleSheets = [this.sheet, ...pt.adoptedStyleSheets]);
        else {
          let tt = "";
          for (let pt = 0; pt < this.modules.length; pt++) tt += this.modules[pt].getRules() + "\n";
          this.styleTag.textContent = tt;
          let ht = pt.head || pt;
          this.styleTag.parentNode != ht && ht.insertBefore(this.styleTag, ht.firstChild)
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