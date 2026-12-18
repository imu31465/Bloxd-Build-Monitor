export const id = 369;
export const ids = [369];
export const modules = {
  55056: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => pP,
      e: () => jP,
      i: () => XP,
      j: () => le,
      m: () => AP,
      p: () => se,
      r: () => RP
    });
    var Me = Ne(55060),
      qe = Ne(55064),
      ye = Ne(55088);
    class Ye {
      constructor(ee, Pe, Ne, Me) {
        this.state = ee, this.pos = Pe, this.explicit = Ne, this.view = Me, this.abortListeners = [], this.abortOnDocChange = !1
      }
      tokenBefore(ee) {
        let Pe = (0, ye.nb)(this.state).resolveInner(this.pos, -1);
        for (; Pe && ee.indexOf(Pe.name) < 0;) Pe = Pe.parent;
        return Pe ? {
          from: Pe.from,
          to: this.pos,
          text: this.state.sliceDoc(Pe.from, this.pos),
          type: Pe.type
        } : null
      }
      matchBefore(ee) {
        let Pe = this.state.doc.lineAt(this.pos),
          Ne = Math.max(Pe.from, this.pos - 250),
          Me = Pe.text.slice(Ne - Pe.from, this.pos - Pe.from),
          qe = Me.search(Re(ee, !1));
        return qe < 0 ? null : {
          from: Ne + qe,
          to: this.pos,
          text: Me.slice(qe)
        }
      }
      get aborted() {
        return null == this.abortListeners
      }
      addEventListener(ee, Pe, Ne) {
        "abort" == ee && this.abortListeners && (this.abortListeners.push(Pe), Ne && Ne.onDocChange && (this.abortOnDocChange = !0))
      }
    }

    function te(ee) {
      let Pe = Object.keys(ee).join(""),
        Ne = /\w/.test(Pe);
      return Ne && (Pe = Pe.replace(/\w/g, "")), `[${Ne?"\\w":""}${Pe.replace(/[^\w\s]/g,"\\$&")}]`
    }

    function le(ee) {
      let Pe = ee.map((ee => "string" == typeof ee ? {
          label: ee
        } : ee)),
        [Ne, Me] = Pe.every((ee => /^\w+$/.test(ee.label))) ? [/\w*$/, /\w+$/] : function(ee) {
          let Pe = Object.create(null),
            Ne = Object.create(null);
          for (let {
              label: qe
            }
            of ee) {
            Pe[qe[0]] = !0;
            for (let ee = 1; ee < qe.length; ee++) Ne[qe[ee]] = !0
          }
          let Me = te(Pe) + te(Ne) + "*$";
          return [new RegExp("^" + Me), new RegExp(Me)]
        }(Pe);
      return ee => {
        let qe = ee.matchBefore(Me);
        return qe || ee.explicit ? {
          from: qe ? qe.from : ee.pos,
          options: Pe,
          validFor: Ne
        } : null
      }
    }

    function se(ee, Pe) {
      return Ne => {
        for (let Pe = (0, ye.nb)(Ne.state).resolveInner(Ne.pos, -1); Pe; Pe = Pe.parent) {
          if (ee.indexOf(Pe.name) > -1) return null;
          if (Pe.type.isTop) break
        }
        return Pe(Ne)
      }
    }
    class Qe {
      constructor(ee, Pe, Ne, Me) {
        this.completion = ee, this.source = Pe, this.match = Ne, this.score = Me
      }
    }

    function xe(ee) {
      return ee.selection.main.from
    }

    function Re(ee, Pe) {
      var Ne;
      let {
        source: Me
      } = ee, qe = Pe && "^" != Me[0], ye = "$" != Me[Me.length - 1];
      return qe || ye ? new RegExp(`${qe?"^":""}(?:${Me})${ye?"$":""}`, null !== (Ne = ee.flags) && void 0 !== Ne ? Ne : ee.ignoreCase ? "i" : "") : ee
    }
    const Le = Me.e.define();

    function me(ee, Pe, Ne, qe) {
      let {
        main: ye
      } = ee.selection, Ye = Ne - ye.from, te = qe - ye.from;
      return {
        ...ee.changeByRange((le => {
          if (le != ye && Ne != qe && ee.sliceDoc(le.from + Ye, le.from + te) != ee.sliceDoc(Ne, qe)) return {
            range: le
          };
          let se = ee.toText(Pe);
          return {
            changes: {
              from: le.from + Ye,
              to: qe == ye.from ? le.to : le.from + te,
              insert: se
            },
            range: Me.q.cursor(le.from + Ye + se.length)
          }
        })),
        scrollIntoView: !0,
        userEvent: "input.complete"
      }
    }
    const he = new WeakMap;

    function ue(ee) {
      if (!Array.isArray(ee)) return ee;
      let Pe = he.get(ee);
      return Pe || he.set(ee, Pe = le(ee)), Pe
    }
    const He = Me.L.define(),
      Xe = Me.L.define();
    class de {
      constructor(ee) {
        this.pattern = ee, this.chars = [], this.folded = [], this.any = [], this.precise = [], this.byWord = [], this.score = 0, this.matched = [];
        for (let Pe = 0; Pe < ee.length;) {
          let Ne = (0, Me.W)(ee, Pe),
            qe = (0, Me.Y)(Ne);
          this.chars.push(Ne);
          let ye = ee.slice(Pe, Pe + qe),
            Ye = ye.toUpperCase();
          this.folded.push((0, Me.W)(Ye == ye ? ye.toLowerCase() : Ye, 0)), Pe += qe
        }
        this.astral = ee.length != this.chars.length
      }
      ret(ee, Pe) {
        return this.score = ee, this.matched = Pe, this
      }
      match(ee) {
        if (0 == this.pattern.length) return this.ret(-100, []);
        if (ee.length < this.pattern.length) return null;
        let {
          chars: Pe,
          folded: Ne,
          any: qe,
          precise: ye,
          byWord: Ye
        } = this;
        if (1 == Pe.length) {
          let qe = (0, Me.W)(ee, 0),
            ye = (0, Me.Y)(qe),
            Ye = ye == ee.length ? 0 : -100;
          if (qe == Pe[0]);
          else {
            if (qe != Ne[0]) return null;
            Ye += -200
          }
          return this.ret(Ye, [0, ye])
        }
        let te = ee.indexOf(this.pattern);
        if (0 == te) return this.ret(ee.length == this.pattern.length ? 0 : -100, [0, this.pattern.length]);
        let le = Pe.length,
          se = 0;
        if (te < 0) {
          for (let ye = 0, Ye = Math.min(ee.length, 200); ye < Ye && se < le;) {
            let Ye = (0, Me.W)(ee, ye);
            Ye != Pe[se] && Ye != Ne[se] || (qe[se++] = ye), ye += (0, Me.Y)(Ye)
          }
          if (se < le) return null
        }
        let Qe = 0,
          xe = 0,
          Re = !1,
          Le = 0,
          me = -1,
          he = -1,
          ue = /[a-z]/.test(ee),
          He = !0;
        for (let Xe = 0, de = Math.min(ee.length, 200), Ve = 0; Xe < de && xe < le;) {
          let qe = (0, Me.W)(ee, Xe);
          te < 0 && (Qe < le && qe == Pe[Qe] && (ye[Qe++] = Xe), Le < le && (qe == Pe[Le] || qe == Ne[Le] ? (0 == Le && (me = Xe), he = Xe + 1, Le++) : Le = 0));
          let se, de = qe < 255 ? qe >= 48 && qe <= 57 || qe >= 97 && qe <= 122 ? 2 : qe >= 65 && qe <= 90 ? 1 : 0 : (se = (0, Me.kb)(qe)) != se.toLowerCase() ? 1 : se != se.toUpperCase() ? 2 : 0;
          (!Xe || 1 == de && ue || 0 == Ve && 0 != de) && (Pe[xe] == qe || Ne[xe] == qe && (Re = !0) ? Ye[xe++] = Xe : Ye.length && (He = !1)), Ve = de, Xe += (0, Me.Y)(qe)
        }
        return xe == le && 0 == Ye[0] && He ? this.result((Re ? -200 : 0) - 100, Ye, ee) : Le == le && 0 == me ? this.ret(-200 - ee.length + (he == ee.length ? 0 : -100), [0, he]) : te > -1 ? this.ret(-700 - ee.length, [te, te + this.pattern.length]) : Le == le ? this.ret(-900 - ee.length, [me, he]) : xe == le ? this.result((Re ? -200 : 0) - 100 - 700 + (He ? 0 : -1100), Ye, ee) : 2 == Pe.length ? null : this.result((qe[0] ? -700 : 0) - 200 - 1100, qe, ee)
      }
      result(ee, Pe, Ne) {
        let qe = [],
          ye = 0;
        for (let Ye of Pe) {
          let ee = Ye + (this.astral ? (0, Me.Y)((0, Me.W)(Ne, Ye)) : 1);
          ye && qe[ye - 1] == Ye ? qe[ye - 1] = ee : (qe[ye++] = Ye, qe[ye++] = ee)
        }
        return this.ret(ee - Ne.length, qe)
      }
    }
    class Ve {
      constructor(ee) {
        this.pattern = ee, this.matched = [], this.score = 0, this.folded = ee.toLowerCase()
      }
      match(ee) {
        if (ee.length < this.pattern.length) return null;
        let Pe = ee.slice(0, this.pattern.length),
          Ne = Pe == this.pattern ? 0 : Pe.toLowerCase() == this.folded ? -200 : null;
        return null == Ne ? null : (this.matched = [0, Pe.length], this.score = Ne + (ee.length == this.pattern.length ? 0 : -100), this)
      }
    }
    const Fe = Me.y.define({
      combine: ee => (0, Me.ab)(ee, {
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
        positionInfo: Ze,
        filterStrict: !1,
        compareCompletions: (ee, Pe) => (ee.sortText || ee.label).localeCompare(Pe.sortText || Pe.label),
        interactionDelay: 75,
        updateSyncTime: 100
      }, {
        defaultKeymap: (ee, Pe) => ee && Pe,
        closeOnBlur: (ee, Pe) => ee && Pe,
        icons: (ee, Pe) => ee && Pe,
        tooltipClass: (ee, Pe) => Ne => Se(ee(Ne), Pe(Ne)),
        optionClass: (ee, Pe) => Ne => Se(ee(Ne), Pe(Ne)),
        addToOptions: (ee, Pe) => ee.concat(Pe),
        filterStrict: (ee, Pe) => ee || Pe
      })
    });

    function Se(ee, Pe) {
      return ee ? Pe ? ee + " " + Pe : ee : Pe
    }

    function Ze(ee, Pe, Ne, Me, ye, Ye) {
      let te, le, se = ee.textDirection == qe.e.RTL,
        Qe = se,
        xe = !1,
        Re = "top",
        Le = Pe.left - ye.left,
        me = ye.right - Pe.right,
        he = Me.right - Me.left,
        ue = Me.bottom - Me.top;
      if (Qe && Le < Math.min(he, me) ? Qe = !1 : !Qe && me < Math.min(he, Le) && (Qe = !0), he <= (Qe ? Le : me)) te = Math.max(ye.top, Math.min(Ne.top, ye.bottom - ue)) - Pe.top, le = Math.min(400, Qe ? Le : me);
      else {
        xe = !0, le = Math.min(400, (se ? Pe.right : ye.right - Pe.left) - 30);
        let ee = ye.bottom - Pe.bottom;
        ee >= ue || ee > Pe.top ? te = Ne.bottom - Pe.top : (Re = "bottom", te = Pe.bottom - Ne.top)
      }
      return {
        style: `${Re}: ${te/((Pe.bottom-Pe.top)/Ye.offsetHeight)}px; max-width: ${le/((Pe.right-Pe.left)/Ye.offsetWidth)}px`,
        class: "cm-completionInfo-" + (xe ? se ? "left-narrow" : "right-narrow" : Qe ? "left" : "right")
      }
    }
    const je = Me.L.define();

    function Ke(ee, Pe, Ne) {
      if (ee <= Ne) return {
        from: 0,
        to: ee
      };
      if (Pe < 0 && (Pe = 0), Pe <= ee >> 1) {
        let ee = Math.floor(Pe / Ne);
        return {
          from: ee * Ne,
          to: (ee + 1) * Ne
        }
      }
      let Me = Math.floor((ee - Pe) / Ne);
      return {
        from: ee - (Me + 1) * Ne,
        to: ee - Me * Ne
      }
    }
    class ze {
      constructor(ee, Pe, Ne) {
        this.view = ee, this.stateField = Pe, this.applyCompletion = Ne, this.info = null, this.infoDestroy = null, this.placeInfoReq = {
          read: () => this.measureInfo(),
          write: ee => this.placeInfo(ee),
          key: this
        }, this.space = null, this.currentClass = "";
        let Me = ee.state.field(Pe),
          {
            options: qe,
            selected: ye
          } = Me.open,
          Ye = ee.state.facet(Fe);
        this.optionContent = function(ee) {
          let Pe = ee.addToOptions.slice();
          return ee.icons && Pe.push({
            render(ee) {
              let Pe = document.createElement("div");
              return Pe.classList.add("cm-completionIcon"), ee.type && Pe.classList.add(...ee.type.split(/\s+/g).map((ee => "cm-completionIcon-" + ee))), Pe.setAttribute("aria-hidden", "true"), Pe
            },
            position: 20
          }), Pe.push({
            render(ee, Pe, Ne, Me) {
              let qe = document.createElement("span");
              qe.className = "cm-completionLabel";
              let ye = ee.displayLabel || ee.label,
                Ye = 0;
              for (let te = 0; te < Me.length;) {
                let ee = Me[te++],
                  Pe = Me[te++];
                ee > Ye && qe.appendChild(document.createTextNode(ye.slice(Ye, ee)));
                let Ne = qe.appendChild(document.createElement("span"));
                Ne.appendChild(document.createTextNode(ye.slice(ee, Pe))), Ne.className = "cm-completionMatchedText", Ye = Pe
              }
              return Ye < ye.length && qe.appendChild(document.createTextNode(ye.slice(Ye))), qe
            },
            position: 50
          }, {
            render(ee) {
              if (!ee.detail) return null;
              let Pe = document.createElement("span");
              return Pe.className = "cm-completionDetail", Pe.textContent = ee.detail, Pe
            },
            position: 80
          }), Pe.sort(((ee, Pe) => ee.position - Pe.position)).map((ee => ee.render))
        }(Ye), this.optionClass = Ye.optionClass, this.tooltipClass = Ye.tooltipClass, this.range = Ke(qe.length, ye, Ye.maxRenderedOptions), this.dom = document.createElement("div"), this.dom.className = "cm-tooltip-autocomplete", this.updateTooltipClass(ee.state), this.dom.addEventListener("mousedown", (Ne => {
          let {
            options: Me
          } = ee.state.field(Pe).open;
          for (let Pe, qe = Ne.target; qe && qe != this.dom; qe = qe.parentNode)
            if ("LI" == qe.nodeName && (Pe = /-(\d+)$/.exec(qe.id)) && +Pe[1] < Me.length) return this.applyCompletion(ee, Me[+Pe[1]]), void Ne.preventDefault();
          if (Ne.target == this.list) {
            let Pe = this.list.classList.contains("cm-completionListIncompleteTop") && Ne.clientY < this.list.firstChild.getBoundingClientRect().top ? this.range.from - 1 : this.list.classList.contains("cm-completionListIncompleteBottom") && Ne.clientY > this.list.lastChild.getBoundingClientRect().bottom ? this.range.to : null;
            null != Pe && (ee.dispatch({
              effects: je.of(Pe)
            }), Ne.preventDefault())
          }
        })), this.dom.addEventListener("focusout", (Pe => {
          let Ne = ee.state.field(this.stateField, !1);
          Ne && Ne.tooltip && ee.state.facet(Fe).closeOnBlur && Pe.relatedTarget != ee.contentDOM && ee.dispatch({
            effects: Xe.of(null)
          })
        })), this.showOptions(qe, Me.id)
      }
      mount() {
        this.updateSel()
      }
      showOptions(ee, Pe) {
        this.list && this.list.remove(), this.list = this.dom.appendChild(this.createListBox(ee, Pe, this.range)), this.list.addEventListener("scroll", (() => {
          this.info && this.view.requestMeasure(this.placeInfoReq)
        }))
      }
      update(ee) {
        var Pe;
        let Ne = ee.state.field(this.stateField),
          Me = ee.startState.field(this.stateField);
        if (this.updateTooltipClass(ee.state), Ne != Me) {
          let {
            options: qe,
            selected: ye,
            disabled: Ye
          } = Ne.open;
          Me.open && Me.open.options == qe || (this.range = Ke(qe.length, ye, ee.state.facet(Fe).maxRenderedOptions), this.showOptions(qe, Ne.id)), this.updateSel(), Ye != (null === (Pe = Me.open) || void 0 === Pe ? void 0 : Pe.disabled) && this.dom.classList.toggle("cm-tooltip-autocomplete-disabled", !!Ye)
        }
      }
      updateTooltipClass(ee) {
        let Pe = this.tooltipClass(ee);
        if (Pe != this.currentClass) {
          for (let ee of this.currentClass.split(" ")) ee && this.dom.classList.remove(ee);
          for (let ee of Pe.split(" ")) ee && this.dom.classList.add(ee);
          this.currentClass = Pe
        }
      }
      positioned(ee) {
        this.space = ee, this.info && this.view.requestMeasure(this.placeInfoReq)
      }
      updateSel() {
        let ee = this.view.state.field(this.stateField),
          Pe = ee.open;
        (Pe.selected > -1 && Pe.selected < this.range.from || Pe.selected >= this.range.to) && (this.range = Ke(Pe.options.length, Pe.selected, this.view.state.facet(Fe).maxRenderedOptions), this.showOptions(Pe.options, ee.id));
        let Ne = this.updateSelectedOption(Pe.selected);
        if (Ne) {
          this.destroyInfo();
          let {
            completion: Me
          } = Pe.options[Pe.selected], {
            info: ye
          } = Me;
          if (!ye) return;
          let Ye = "string" === typeof ye ? document.createTextNode(ye) : ye(Me);
          if (!Ye) return;
          "then" in Ye ? Ye.then((Pe => {
            Pe && this.view.state.field(this.stateField, !1) == ee && this.addInfoPane(Pe, Me)
          })).catch((ee => (0, qe.V)(this.view.state, ee, "completion info"))) : (this.addInfoPane(Ye, Me), Ne.setAttribute("aria-describedby", this.info.id))
        }
      }
      addInfoPane(ee, Pe) {
        this.destroyInfo();
        let Ne = this.info = document.createElement("div");
        if (Ne.className = "cm-tooltip cm-completionInfo", Ne.id = "cm-completionInfo-" + Math.floor(65535 * Math.random()).toString(16), null != ee.nodeType) Ne.appendChild(ee), this.infoDestroy = null;
        else {
          let {
            dom: Pe,
            destroy: Me
          } = ee;
          Ne.appendChild(Pe), this.infoDestroy = Me || null
        }
        this.dom.appendChild(Ne), this.view.requestMeasure(this.placeInfoReq)
      }
      updateSelectedOption(ee) {
        let Pe = null;
        for (let Ne = this.list.firstChild, Me = this.range.from; Ne; Ne = Ne.nextSibling, Me++) "LI" == Ne.nodeName && Ne.id ? Me == ee ? Ne.hasAttribute("aria-selected") || (Ne.setAttribute("aria-selected", "true"), Pe = Ne) : Ne.hasAttribute("aria-selected") && (Ne.removeAttribute("aria-selected"), Ne.removeAttribute("aria-describedby")) : Me--;
        return Pe && function(ee, Pe) {
          let Ne = ee.getBoundingClientRect(),
            Me = Pe.getBoundingClientRect(),
            qe = Ne.height / ee.offsetHeight;
          Me.top < Ne.top ? ee.scrollTop -= (Ne.top - Me.top) / qe : Me.bottom > Ne.bottom && (ee.scrollTop += (Me.bottom - Ne.bottom) / qe)
        }(this.list, Pe), Pe
      }
      measureInfo() {
        let ee = this.dom.querySelector("[aria-selected]");
        if (!ee || !this.info) return null;
        let Pe = this.dom.getBoundingClientRect(),
          Ne = this.info.getBoundingClientRect(),
          Me = ee.getBoundingClientRect(),
          qe = this.space;
        if (!qe) {
          let ee = this.dom.ownerDocument.documentElement;
          qe = {
            left: 0,
            top: 0,
            right: ee.clientWidth,
            bottom: ee.clientHeight
          }
        }
        return Me.top > Math.min(qe.bottom, Pe.bottom) - 10 || Me.bottom < Math.max(qe.top, Pe.top) + 10 ? null : this.view.state.facet(Fe).positionInfo(this.view, Pe, Me, Ne, qe, this.dom)
      }
      placeInfo(ee) {
        this.info && (ee ? (ee.style && (this.info.style.cssText = ee.style), this.info.className = "cm-tooltip cm-completionInfo " + (ee.class || "")) : this.info.style.cssText = "top: -1e6px")
      }
      createListBox(ee, Pe, Ne) {
        const Me = document.createElement("ul");
        Me.id = Pe, Me.setAttribute("role", "listbox"), Me.setAttribute("aria-expanded", "true"), Me.setAttribute("aria-label", this.view.state.phrase("Completions")), Me.addEventListener("mousedown", (ee => {
          ee.target == Me && ee.preventDefault()
        }));
        let qe = null;
        for (let ye = Ne.from; ye < Ne.to; ye++) {
          let {
            completion: Ye,
            match: te
          } = ee[ye], {
            section: le
          } = Ye;
          if (le) {
            let ee = "string" == typeof le ? le : le.name;
            if (ee != qe && (ye > Ne.from || 0 == Ne.from))
              if (qe = ee, "string" != typeof le && le.header) Me.appendChild(le.header(le));
              else {
                Me.appendChild(document.createElement("completion-section")).textContent = ee
              }
          }
          const se = Me.appendChild(document.createElement("li"));
          se.id = Pe + "-" + ye, se.setAttribute("role", "option");
          let Qe = this.optionClass(Ye);
          Qe && (se.className = Qe);
          for (let ee of this.optionContent) {
            let Pe = ee(Ye, this.view.state, this.view, te);
            Pe && se.appendChild(Pe)
          }
        }
        return Ne.from && Me.classList.add("cm-completionListIncompleteTop"), Ne.to < ee.length && Me.classList.add("cm-completionListIncompleteBottom"), Me
      }
      destroyInfo() {
        this.info && (this.infoDestroy && this.infoDestroy(), this.info.remove(), this.info = null)
      }
      destroy() {
        this.destroyInfo()
      }
    }

    function We(ee, Pe) {
      return Ne => new ze(Ne, ee, Pe)
    }

    function ke(ee) {
      return 100 * (ee.boost || 0) + (ee.apply ? 10 : 0) + (ee.info ? 5 : 0) + (ee.type ? 1 : 0)
    }
    class De {
      constructor(ee, Pe, Ne, Me, qe, ye) {
        this.options = ee, this.attrs = Pe, this.tooltip = Ne, this.timestamp = Me, this.selected = qe, this.disabled = ye
      }
      setSelected(ee, Pe) {
        return ee == this.selected || ee >= this.options.length ? this : new De(this.options, Ae(Pe, ee), this.tooltip, this.timestamp, ee, this.disabled)
      }
      static build(ee, Pe, Ne, Me, qe, ye) {
        if (Me && !ye && ee.some((ee => ee.isPending))) return Me.setDisabled();
        let Ye = function(ee, Pe) {
          let Ne = [],
            Me = null,
            qe = null,
            ye = ee => {
              Ne.push(ee);
              let {
                section: Pe
              } = ee.completion;
              if (Pe) {
                Me || (Me = []);
                let ee = "string" == typeof Pe ? Pe : Pe.name;
                Me.some((Pe => Pe.name == ee)) || Me.push("string" == typeof Pe ? {
                  name: ee
                } : Pe)
              }
            },
            Ye = Pe.facet(Fe);
          for (let xe of ee)
            if (xe.hasResult()) {
              let ee = xe.result.getMatch;
              if (!1 === xe.result.filter)
                for (let Pe of xe.result.options) ye(new Qe(Pe, xe.source, ee ? ee(Pe) : [], 1e9 - Ne.length));
              else {
                let Ne, Me = Pe.sliceDoc(xe.from, xe.to),
                  te = Ye.filterStrict ? new Ve(Me) : new de(Me);
                for (let Pe of xe.result.options)
                  if (Ne = te.match(Pe.label)) {
                    let Me = Pe.displayLabel ? ee ? ee(Pe, Ne.matched) : [] : Ne.matched,
                      Ye = Ne.score + (Pe.boost || 0);
                    if (ye(new Qe(Pe, xe.source, Me, Ye)), "object" == typeof Pe.section && "dynamic" === Pe.section.rank) {
                      let {
                        name: ee
                      } = Pe.section;
                      qe || (qe = Object.create(null)), qe[ee] = Math.max(Ye, qe[ee] || -1e9)
                    }
                  }
              }
            } if (Me) {
            let ee = Object.create(null),
              Pe = 0,
              ye = (ee, Pe) => ("dynamic" === ee.rank && "dynamic" === Pe.rank ? qe[Pe.name] - qe[ee.name] : 0) || ("number" == typeof ee.rank ? ee.rank : 1e9) - ("number" == typeof Pe.rank ? Pe.rank : 1e9) || (ee.name < Pe.name ? -1 : 1);
            for (let Ne of Me.sort(ye)) Pe -= 1e5, ee[Ne.name] = Pe;
            for (let Me of Ne) {
              let {
                section: Pe
              } = Me.completion;
              Pe && (Me.score += ee["string" == typeof Pe ? Pe : Pe.name])
            }
          }
          let te = [],
            le = null,
            se = Ye.compareCompletions;
          for (let Qe of Ne.sort(((ee, Pe) => Pe.score - ee.score || se(ee.completion, Pe.completion)))) {
            let ee = Qe.completion;
            !le || le.label != ee.label || le.detail != ee.detail || null != le.type && null != ee.type && le.type != ee.type || le.apply != ee.apply || le.boost != ee.boost ? te.push(Qe) : ke(Qe.completion) > ke(le) && (te[te.length - 1] = Qe), le = Qe.completion
          }
          return te
        }(ee, Pe);
        if (!Ye.length) return Me && ee.some((ee => ee.isPending)) ? Me.setDisabled() : null;
        let te = Pe.facet(Fe).selectOnOpen ? 0 : -1;
        if (Me && Me.selected != te && -1 != Me.selected) {
          let ee = Me.options[Me.selected].completion;
          for (let Pe = 0; Pe < Ye.length; Pe++)
            if (Ye[Pe].completion == ee) {
              te = Pe;
              break
            }
        }
        return new De(Ye, Ae(Ne, te), {
          pos: ee.reduce(((ee, Pe) => Pe.hasResult() ? Math.min(ee, Pe.from) : ee), 1e8),
          create: Ge,
          above: qe.aboveCursor
        }, Me ? Me.timestamp : Date.now(), te, !1)
      }
      map(ee) {
        return new De(this.options, this.attrs, {
          ...this.tooltip,
          pos: ee.mapPos(this.tooltip.pos)
        }, this.timestamp, this.selected, this.disabled)
      }
      setDisabled() {
        return new De(this.options, this.attrs, this.tooltip, this.timestamp, this.selected, !0)
      }
    }
    class Je {
      constructor(ee, Pe, Ne) {
        this.active = ee, this.id = Pe, this.open = Ne
      }
      static start() {
        return new Je(ne, "cm-ac-" + Math.floor(2e6 * Math.random()).toString(36), null)
      }
      update(ee) {
        let {
          state: Pe
        } = ee, Ne = Pe.facet(Fe), Me = (Ne.override || Pe.languageDataAt("autocomplete", xe(Pe)).map(ue)).map((Pe => (this.active.find((ee => ee.source == Pe)) || new we(Pe, this.active.some((ee => 0 != ee.state)) ? 1 : 0)).update(ee, Ne)));
        Me.length == this.active.length && Me.every(((ee, Pe) => ee == this.active[Pe])) && (Me = this.active);
        let qe = this.open,
          ye = ee.effects.some((ee => ee.is(Te)));
        qe && ee.docChanged && (qe = qe.map(ee.changes)), ee.selection || Me.some((Pe => Pe.hasResult() && ee.changes.touchesRange(Pe.from, Pe.to))) || ! function(ee, Pe) {
          if (ee == Pe) return !0;
          for (let Ne = 0, Me = 0;;) {
            for (; Ne < ee.length && !ee[Ne].hasResult();) Ne++;
            for (; Me < Pe.length && !Pe[Me].hasResult();) Me++;
            let qe = Ne == ee.length,
              ye = Me == Pe.length;
            if (qe || ye) return qe == ye;
            if (ee[Ne++].result != Pe[Me++].result) return !1
          }
        }(Me, this.active) || ye ? qe = De.build(Me, Pe, this.id, qe, Ne, ye) : qe && qe.disabled && !Me.some((ee => ee.isPending)) && (qe = null), !qe && Me.every((ee => !ee.isPending)) && Me.some((ee => ee.hasResult())) && (Me = Me.map((ee => ee.hasResult() ? new we(ee.source, 0) : ee)));
        for (let Ye of ee.effects) Ye.is(je) && (qe = qe && qe.setSelected(Ye.value, this.id));
        return Me == this.active && qe == this.open ? this : new Je(Me, this.id, qe)
      }
      get tooltip() {
        return this.open ? this.open.tooltip : null
      }
      get attrs() {
        return this.open ? this.open.attrs : this.active.length ? ve : pe
      }
    }
    const ve = {
        "aria-autocomplete": "list"
      },
      pe = {};

    function Ae(ee, Pe) {
      let Ne = {
        "aria-autocomplete": "list",
        "aria-haspopup": "listbox",
        "aria-controls": ee
      };
      return Pe > -1 && (Ne["aria-activedescendant"] = ee + "-" + Pe), Ne
    }
    const ne = [];

    function Ue(ee, Pe) {
      if (ee.isUserEvent("input.complete")) {
        let Ne = ee.annotation(Le);
        if (Ne && Pe.activateOnCompletion(Ne)) return 12
      }
      let Ne = ee.isUserEvent("input.type");
      return Ne && Pe.activateOnTyping ? 5 : Ne ? 1 : ee.isUserEvent("delete.backward") ? 2 : ee.selection ? 8 : ee.docChanged ? 16 : 0
    }
    class we {
      constructor(ee, Pe) {
        let Ne = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this.source = ee, this.state = Pe, this.explicit = Ne
      }
      hasResult() {
        return !1
      }
      get isPending() {
        return 1 == this.state
      }
      update(ee, Pe) {
        let Ne = Ue(ee, Pe),
          Me = this;
        (8 & Ne || 16 & Ne && this.touches(ee)) && (Me = new we(Me.source, 0)), 4 & Ne && 0 == Me.state && (Me = new we(this.source, 1)), Me = Me.updateFor(ee, Ne);
        for (let qe of ee.effects)
          if (qe.is(He)) Me = new we(Me.source, 1, qe.value);
          else if (qe.is(Xe)) Me = new we(Me.source, 0);
        else if (qe.is(Te))
          for (let ee of qe.value) ee.source == Me.source && (Me = ee);
        return Me
      }
      updateFor(ee, Pe) {
        return this.map(ee.changes)
      }
      map(ee) {
        return this
      }
      touches(ee) {
        return ee.changes.touchesRange(xe(ee.state))
      }
    }
    class Ee extends we {
      constructor(ee, Pe, Ne, Me, qe, ye) {
        super(ee, 3, Pe), this.limit = Ne, this.result = Me, this.from = qe, this.to = ye
      }
      hasResult() {
        return !0
      }
      updateFor(ee, Pe) {
        var Ne;
        if (!(3 & Pe)) return this.map(ee.changes);
        let Me = this.result;
        Me.map && !ee.changes.empty && (Me = Me.map(Me, ee.changes));
        let qe = ee.changes.mapPos(this.from),
          ye = ee.changes.mapPos(this.to, 1),
          te = xe(ee.state);
        if (te > ye || !Me || 2 & Pe && (xe(ee.startState) == this.from || te < this.limit)) return new we(this.source, 4 & Pe ? 1 : 0);
        let le = ee.changes.mapPos(this.limit);
        return function(ee, Pe, Ne, Me) {
          if (!ee) return !1;
          let qe = Pe.sliceDoc(Ne, Me);
          return "function" == typeof ee ? ee(qe, Ne, Me, Pe) : Re(ee, !0).test(qe)
        }(Me.validFor, ee.state, qe, ye) ? new Ee(this.source, this.explicit, le, Me, qe, ye) : Me.update && (Me = Me.update(Me, qe, ye, new Ye(ee.state, te, !1))) ? new Ee(this.source, this.explicit, le, Me, Me.from, null !== (Ne = Me.to) && void 0 !== Ne ? Ne : xe(ee.state)) : new we(this.source, 1, this.explicit)
      }
      map(ee) {
        if (ee.empty) return this;
        return (this.result.map ? this.result.map(this.result, ee) : this.result) ? new Ee(this.source, this.explicit, ee.mapPos(this.limit), this.result, ee.mapPos(this.from), ee.mapPos(this.to, 1)) : new we(this.source, 0)
      }
      touches(ee) {
        return ee.changes.touchesRange(this.from, this.to)
      }
    }
    const Te = Me.L.define({
        map: (ee, Pe) => ee.map((ee => ee.map(Pe)))
      }),
      oe = Me.M.define({
        create: () => Je.start(),
        update: (ee, Pe) => ee.update(Pe),
        provide: ee => [qe.hb.from(ee, (ee => ee.tooltip)), qe.i.contentAttributes.from(ee, (ee => ee.attrs))]
      });

    function ge(ee, Pe) {
      const Ne = Pe.completion.apply || Pe.completion.label;
      let Me = ee.state.field(oe).active.find((ee => ee.source == Pe.source));
      return Me instanceof Ee && ("string" == typeof Ne ? ee.dispatch({
        ...me(ee.state, Ne, Me.from, Me.to),
        annotations: Le.of(Pe.completion)
      }) : Ne(ee, Pe.completion, Me.from, Me.to), !0)
    }
    const Ge = We(oe, ge);

    function re(ee) {
      let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "option";
      return Ne => {
        let Me = Ne.state.field(oe, !1);
        if (!Me || !Me.open || Me.open.disabled || Date.now() - Me.open.timestamp < Ne.state.facet(Fe).interactionDelay) return !1;
        let ye, Ye = 1;
        "page" == Pe && (ye = (0, qe.z)(Ne, Me.open.tooltip)) && (Ye = Math.max(2, Math.floor(ye.dom.offsetHeight / ye.dom.querySelector("li").offsetHeight) - 1));
        let {
          length: te
        } = Me.open.options, le = Me.open.selected > -1 ? Me.open.selected + Ye * (ee ? 1 : -1) : ee ? 0 : te - 1;
        return le < 0 ? le = "page" == Pe ? 0 : te - 1 : le >= te && (le = "page" == Pe ? te - 1 : 0), Ne.dispatch({
          effects: je.of(le)
        }), !0
      }
    }
    const Be = ee => !!ee.state.field(oe, !1) && (ee.dispatch({
      effects: He.of(!0)
    }), !0);
    class Ce {
      constructor(ee, Pe) {
        this.active = ee, this.context = Pe, this.time = Date.now(), this.updates = [], this.done = void 0
      }
    }
    const fe = qe.n.fromClass(class {
        constructor(ee) {
          this.view = ee, this.debounceUpdate = -1, this.running = [], this.debounceAccept = -1, this.pendingStart = !1, this.composing = 0;
          for (let Pe of ee.state.field(oe).active) Pe.isPending && this.startQuery(Pe)
        }
        update(ee) {
          let Pe = ee.state.field(oe),
            Ne = ee.state.facet(Fe);
          if (!ee.selectionSet && !ee.docChanged && ee.startState.field(oe) == Pe) return;
          let Me = ee.transactions.some((ee => {
            let Pe = Ue(ee, Ne);
            return 8 & Pe || (ee.selection || ee.docChanged) && !(3 & Pe)
          }));
          for (let te = 0; te < this.running.length; te++) {
            let Pe = this.running[te];
            if (Me || Pe.context.abortOnDocChange && ee.docChanged || Pe.updates.length + ee.transactions.length > 50 && Date.now() - Pe.time > 1e3) {
              for (let ee of Pe.context.abortListeners) try {
                ee()
              } catch (Ye) {
                (0, qe.V)(this.view.state, Ye)
              }
              Pe.context.abortListeners = null, this.running.splice(te--, 1)
            } else Pe.updates.push(...ee.transactions)
          }
          this.debounceUpdate > -1 && clearTimeout(this.debounceUpdate), ee.transactions.some((ee => ee.effects.some((ee => ee.is(He))))) && (this.pendingStart = !0);
          let ye = this.pendingStart ? 50 : Ne.activateOnTypingDelay;
          if (this.debounceUpdate = Pe.active.some((ee => ee.isPending && !this.running.some((Pe => Pe.active.source == ee.source)))) ? setTimeout((() => this.startUpdate()), ye) : -1, 0 != this.composing)
            for (let qe of ee.transactions) qe.isUserEvent("input.type") ? this.composing = 2 : 2 == this.composing && qe.selection && (this.composing = 3)
        }
        startUpdate() {
          this.debounceUpdate = -1, this.pendingStart = !1;
          let {
            state: ee
          } = this.view, Pe = ee.field(oe);
          for (let Ne of Pe.active) Ne.isPending && !this.running.some((ee => ee.active.source == Ne.source)) && this.startQuery(Ne);
          this.running.length && Pe.open && Pe.open.disabled && (this.debounceAccept = setTimeout((() => this.accept()), this.view.state.facet(Fe).updateSyncTime))
        }
        startQuery(ee) {
          let {
            state: Pe
          } = this.view, Ne = xe(Pe), Me = new Ye(Pe, Ne, ee.explicit, this.view), ye = new Ce(ee, Me);
          this.running.push(ye), Promise.resolve(ee.source(Me)).then((ee => {
            ye.context.aborted || (ye.done = ee || null, this.scheduleAccept())
          }), (ee => {
            this.view.dispatch({
              effects: Xe.of(null)
            }), (0, qe.V)(this.view.state, ee)
          }))
        }
        scheduleAccept() {
          this.running.every((ee => void 0 !== ee.done)) ? this.accept() : this.debounceAccept < 0 && (this.debounceAccept = setTimeout((() => this.accept()), this.view.state.facet(Fe).updateSyncTime))
        }
        accept() {
          var ee;
          this.debounceAccept > -1 && clearTimeout(this.debounceAccept), this.debounceAccept = -1;
          let Pe = [],
            Ne = this.view.state.facet(Fe),
            Me = this.view.state.field(oe);
          for (let qe = 0; qe < this.running.length; qe++) {
            let ye = this.running[qe];
            if (void 0 === ye.done) continue;
            if (this.running.splice(qe--, 1), ye.done) {
              let Me = xe(ye.updates.length ? ye.updates[0].startState : this.view.state),
                qe = Math.min(Me, ye.done.from + (ye.active.explicit ? 0 : 1)),
                Ye = new Ee(ye.active.source, ye.active.explicit, qe, ye.done, ye.done.from, null !== (ee = ye.done.to) && void 0 !== ee ? ee : Me);
              for (let ee of ye.updates) Ye = Ye.update(ee, Ne);
              if (Ye.hasResult()) {
                Pe.push(Ye);
                continue
              }
            }
            let Ye = Me.active.find((ee => ee.source == ye.active.source));
            if (Ye && Ye.isPending)
              if (null == ye.done) {
                let ee = new we(ye.active.source, 0);
                for (let Pe of ye.updates) ee = ee.update(Pe, Ne);
                ee.isPending || Pe.push(ee)
              } else this.startQuery(Ye)
          }(Pe.length || Me.open && Me.open.disabled) && this.view.dispatch({
            effects: Te.of(Pe)
          })
        }
      }, {
        eventHandlers: {
          blur(ee) {
            let Pe = this.view.state.field(oe, !1);
            if (Pe && Pe.tooltip && this.view.state.facet(Fe).closeOnBlur) {
              let Ne = Pe.open && (0, qe.z)(this.view, Pe.open.tooltip);
              Ne && Ne.dom.contains(ee.relatedTarget) || setTimeout((() => this.view.dispatch({
                effects: Xe.of(null)
              })), 10)
            }
          },
          compositionstart() {
            this.composing = 1
          },
          compositionend() {
            3 == this.composing && setTimeout((() => this.view.dispatch({
              effects: He.of(!1)
            })), 20), this.composing = 0
          }
        }
      }),
      Ie = "object" == typeof navigator && /Win/.test(navigator.platform),
      ie = Me.D.highest(qe.i.domEventHandlers({
        keydown(ee, Pe) {
          let Ne = Pe.state.field(oe, !1);
          if (!Ne || !Ne.open || Ne.open.disabled || Ne.open.selected < 0 || ee.key.length > 1 || ee.ctrlKey && (!Ie || !ee.altKey) || ee.metaKey) return !1;
          let Me = Ne.open.options[Ne.open.selected],
            qe = Ne.active.find((ee => ee.source == Me.source)),
            ye = Me.completion.commitCharacters || qe.result.commitCharacters;
          return ye && ye.indexOf(ee.key) > -1 && ge(Pe, Me), !1
        }
      })),
      Oe = qe.i.baseTheme({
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
    class ce {
      constructor(ee, Pe, Ne, Me) {
        this.field = ee, this.line = Pe, this.from = Ne, this.to = Me
      }
    }
    class ae {
      constructor(ee, Pe, Ne) {
        this.field = ee, this.from = Pe, this.to = Ne
      }
      map(ee) {
        let Pe = ee.mapPos(this.from, -1, Me.B.TrackDel),
          Ne = ee.mapPos(this.to, 1, Me.B.TrackDel);
        return null == Pe || null == Ne ? null : new ae(this.field, Pe, Ne)
      }
    }
    class be {
      constructor(ee, Pe) {
        this.lines = ee, this.fieldPositions = Pe
      }
      instantiate(ee, Pe) {
        let Ne = [],
          Me = [Pe],
          qe = ee.doc.lineAt(Pe),
          Ye = /^\s*/.exec(qe.text)[0];
        for (let le of this.lines) {
          if (Ne.length) {
            let Ne = Ye,
              qe = /^\t*/.exec(le)[0].length;
            for (let Pe = 0; Pe < qe; Pe++) Ne += ee.facet(ye.bb);
            Me.push(Pe + Ne.length - qe), le = Ne + le.slice(qe)
          }
          Ne.push(le), Pe += le.length + 1
        }
        let te = this.fieldPositions.map((ee => new ae(ee.field, Me[ee.line] + ee.from, Me[ee.line] + ee.to)));
        return {
          text: Ne,
          FR: te
        }
      }
      static parse(ee) {
        let Pe, Ne = [],
          Me = [],
          qe = [];
        for (let ye of ee.split(/\r\n?|\n/)) {
          for (; Pe = /[#$]\{(?:(\d+)(?::([^{}]*))?|((?:\\[{}]|[^{}])*))\}/.exec(ye);) {
            let ee = Pe[1] ? +Pe[1] : null,
              Ye = Pe[2] || Pe[3] || "",
              te = -1,
              le = Ye.replace(/\\[{}]/g, (ee => ee[1]));
            for (let Pe = 0; Pe < Ne.length; Pe++)(null != ee ? Ne[Pe].seq == ee : le && Ne[Pe].name == le) && (te = Pe);
            if (te < 0) {
              let Pe = 0;
              for (; Pe < Ne.length && (null == ee || null != Ne[Pe].seq && Ne[Pe].seq < ee);) Pe++;
              Ne.splice(Pe, 0, {
                seq: ee,
                name: le
              }), te = Pe;
              for (let ee of qe) ee.field >= te && ee.field++
            }
            for (let Ne of qe)
              if (Ne.line == Me.length && Ne.from > Pe.index) {
                let ee = Pe[2] ? 3 + (Pe[1] || "").length : 2;
                Ne.from -= ee, Ne.to -= ee
              } qe.push(new ce(te, Me.length, Pe.index, Pe.index + le.length)), ye = ye.slice(0, Pe.index) + Ye + ye.slice(Pe.index + Pe[0].length)
          }
          ye = ye.replace(/\\([{}])/g, ((ee, Pe, Ne) => {
            for (let ye of qe) ye.line == Me.length && ye.from > Ne && (ye.from--, ye.to--);
            return Pe
          })), Me.push(ye)
        }
        return new be(Me, qe)
      }
    }
    let eP = qe.c.widget({
        widget: new class extends qe.q {
          toDOM() {
            let ee = document.createElement("span");
            return ee.className = "cm-snippetFieldPosition", ee
          }
          ignoreEvent() {
            return !1
          }
        }
      }),
      PP = qe.c.mark({
        class: "cm-snippetField"
      });
    class NP {
      constructor(ee, Pe) {
        this.FR = ee, this.active = Pe, this.deco = qe.c.set(ee.map((ee => (ee.from == ee.to ? eP : PP).range(ee.from, ee.to))), !0)
      }
      map(ee) {
        let Pe = [];
        for (let Ne of this.FR) {
          let Me = Ne.map(ee);
          if (!Me) return null;
          Pe.push(Me)
        }
        return new NP(Pe, this.active)
      }
      selectionInsideField(ee) {
        return ee.FR.every((ee => this.FR.some((Pe => Pe.field == this.active && Pe.from <= ee.from && Pe.to >= ee.to))))
      }
    }
    const MP = Me.L.define({
        map: (ee, Pe) => ee && ee.map(Pe)
      }),
      qP = Me.L.define(),
      yP = Me.M.define({
        create: () => null,
        update(ee, Pe) {
          for (let Ne of Pe.effects) {
            if (Ne.is(MP)) return Ne.value;
            if (Ne.is(qP) && ee) return new NP(ee.FR, Ne.value)
          }
          return ee && Pe.docChanged && (ee = ee.map(Pe.changes)), ee && Pe.selection && !ee.selectionInsideField(Pe.selection) && (ee = null), ee
        },
        provide: ee => qe.i.IP.from(ee, (ee => ee ? ee.deco : qe.c.none))
      });

    function YP(ee, Pe) {
      return Me.q.create(ee.filter((ee => ee.field == Pe)).map((ee => Me.q.range(ee.from, ee.to))))
    }

    function tP(ee) {
      let Pe = be.parse(ee);
      return (ee, Ne, qe, ye) => {
        let {
          text: Ye,
          FR: te
        } = Pe.instantiate(ee.state, qe), {
          main: le
        } = ee.state.selection, se = {
          changes: {
            from: qe,
            to: ye == le.from ? le.to : ye,
            insert: Me.Q.of(Ye)
          },
          scrollIntoView: !0,
          annotations: Ne ? [Le.of(Ne), Me.S.userEvent.of("input.complete")] : void 0
        };
        if (te.length && (se.selection = YP(te, 0)), te.some((ee => ee.field > 0))) {
          let Pe = new NP(te, 0),
            Ne = se.effects = [MP.of(Pe)];
          void 0 === ee.state.field(yP, !1) && Ne.push(Me.L.appendConfig.of([yP, xP, LP, Oe]))
        }
        ee.dispatch(ee.state.update(se))
      }
    }

    function lP(ee) {
      return Pe => {
        let {
          state: Ne,
          dispatch: Me
        } = Pe, qe = Ne.field(yP, !1);
        if (!qe || ee < 0 && 0 == qe.active) return !1;
        let ye = qe.active + ee,
          Ye = ee > 0 && !qe.FR.some((Pe => Pe.field == ye + ee));
        return Me(Ne.update({
          selection: YP(qe.FR, ye),
          effects: MP.of(Ye ? null : new NP(qe.FR, ye)),
          scrollIntoView: !0
        })), !0
      }
    }
    const sP = [{
        key: "Tab",
        run: lP(1),
        shift: lP(-1)
      }, {
        key: "Escape",
        run: ee => {
          let {
            state: Pe,
            dispatch: Ne
          } = ee;
          return !!Pe.field(yP, !1) && (Ne(Pe.update({
            effects: MP.of(null)
          })), !0)
        }
      }],
      QP = Me.y.define({
        combine: ee => ee.length ? ee[0] : sP
      }),
      xP = Me.D.highest(qe.P.compute([QP], (ee => ee.facet(QP))));

    function RP(ee, Pe) {
      return {
        ...Pe,
        apply: tP(ee)
      }
    }
    const LP = qe.i.domEventHandlers({
      mousedown(ee, Pe) {
        let Ne, Me = Pe.state.field(yP, !1);
        if (!Me || null == (Ne = Pe.posAtCoords({
            x: ee.clientX,
            y: ee.clientY
          }))) return !1;
        let qe = Me.FR.find((ee => ee.from <= Ne && ee.to >= Ne));
        return !(!qe || qe.field == Me.active) && (Pe.dispatch({
          selection: YP(Me.FR, qe.field),
          effects: MP.of(Me.FR.some((ee => ee.field > qe.field)) ? new NP(Me.FR, qe.field) : null),
          scrollIntoView: !0
        }), !0)
      }
    });
    const mP = {
        brackets: ["(", "[", "{", "'", '"'],
        before: ")]}:;>",
        stringPrefixes: []
      },
      hP = Me.L.define({
        map(ee, Pe) {
          let Ne = Pe.mapPos(ee, -1, Me.B.TrackAfter);
          return null == Ne ? void 0 : Ne
        }
      }),
      uP = new class extends Me.I {};
    uP.startSide = 1, uP.endSide = -1;
    const HP = Me.M.define({
      create: () => Me.H.empty,
      update(ee, Pe) {
        if (ee = ee.map(Pe.changes), Pe.selection) {
          let Ne = Pe.state.doc.lineAt(Pe.selection.main.head);
          ee = ee.update({
            filter: ee => ee >= Ne.from && ee <= Ne.to
          })
        }
        for (let Ne of Pe.effects) Ne.is(hP) && (ee = ee.update({
          add: [uP.range(Ne.value, Ne.value + 1)]
        }));
        return ee
      }
    });

    function XP() {
      return [ZP, HP]
    }
    const dP = "()[]{}<>\xab\xbb\xbb\xab\uff3b\uff3d\uff5b\uff5d";

    function VP(ee) {
      for (let Pe = 0; Pe < 16; Pe += 2)
        if (dP.charCodeAt(Pe) == ee) return dP.charAt(Pe + 1);
      return (0, Me.kb)(ee < 128 ? ee : ee + 1)
    }

    function FP(ee, Pe) {
      return ee.languageDataAt("closeBrackets", Pe)[0] || mP
    }
    const SP = "object" == typeof navigator && /Android\b/.test(navigator.userAgent),
      ZP = qe.i.inputHandler.of(((ee, Pe, Ne, qe) => {
        if ((SP ? ee.composing : ee.compositionStarted) || ee.state.readOnly) return !1;
        let ye = ee.state.selection.main;
        if (qe.length > 2 || 2 == qe.length && 1 == (0, Me.Y)((0, Me.W)(qe, 0)) || Pe != ye.from || Ne != ye.to) return !1;
        let Ye = function(ee, Pe) {
          let Ne = FP(ee, ee.selection.main.head),
            qe = Ne.brackets || mP.brackets;
          for (let ye of qe) {
            let Ye = VP((0, Me.W)(ye, 0));
            if (Pe == ye) return Ye == ye ? DP(ee, ye, qe.indexOf(ye + ye + ye) > -1, Ne) : WP(ee, ye, Ye, Ne.before || mP.before);
            if (Pe == Ye && KP(ee, ee.selection.main.from)) return kP(ee, ye, Ye)
          }
          return null
        }(ee.state, qe);
        return !!Ye && (ee.dispatch(Ye), !0)
      })),
      jP = [{
        key: "Backspace",
        run: ee => {
          let {
            state: Pe,
            dispatch: Ne
          } = ee;
          if (Pe.readOnly) return !1;
          let qe = FP(Pe, Pe.selection.main.head).brackets || mP.brackets,
            ye = null,
            Ye = Pe.changeByRange((ee => {
              if (ee.empty) {
                let Ne = function(ee, Pe) {
                  let Ne = ee.sliceString(Pe - 2, Pe);
                  return (0, Me.Y)((0, Me.W)(Ne, 0)) == Ne.length ? Ne : Ne.slice(1)
                }(Pe.doc, ee.head);
                for (let ye of qe)
                  if (ye == Ne && zP(Pe.doc, ee.head) == VP((0, Me.W)(ye, 0))) return {
                    changes: {
                      from: ee.head - ye.length,
                      to: ee.head + ye.length
                    },
                    range: Me.q.cursor(ee.head - ye.length)
                  }
              }
              return {
                range: ye = ee
              }
            }));
          return ye || Ne(Pe.update(Ye, {
            scrollIntoView: !0,
            userEvent: "delete.backward"
          })), !ye
        }
      }];

    function KP(ee, Pe) {
      let Ne = !1;
      return ee.field(HP).between(0, ee.doc.length, (ee => {
        ee == Pe && (Ne = !0)
      })), Ne
    }

    function zP(ee, Pe) {
      let Ne = ee.sliceString(Pe, Pe + 2);
      return Ne.slice(0, (0, Me.Y)((0, Me.W)(Ne, 0)))
    }

    function WP(ee, Pe, Ne, qe) {
      let ye = null,
        Ye = ee.changeByRange((Ye => {
          if (!Ye.empty) return {
            changes: [{
              insert: Pe,
              from: Ye.from
            }, {
              insert: Ne,
              from: Ye.to
            }],
            effects: hP.of(Ye.to + Pe.length),
            range: Me.q.range(Ye.anchor + Pe.length, Ye.head + Pe.length)
          };
          let te = zP(ee.doc, Ye.head);
          return !te || /\s/.test(te) || qe.indexOf(te) > -1 ? {
            changes: {
              insert: Pe + Ne,
              from: Ye.head
            },
            effects: hP.of(Ye.head + Pe.length),
            range: Me.q.cursor(Ye.head + Pe.length)
          } : {
            range: ye = Ye
          }
        }));
      return ye ? null : ee.update(Ye, {
        scrollIntoView: !0,
        userEvent: "input.type"
      })
    }

    function kP(ee, Pe, Ne) {
      let qe = null,
        ye = ee.changeByRange((Pe => Pe.empty && zP(ee.doc, Pe.head) == Ne ? {
          changes: {
            from: Pe.head,
            to: Pe.head + Ne.length,
            insert: Ne
          },
          range: Me.q.cursor(Pe.head + Ne.length)
        } : qe = {
          range: Pe
        }));
      return qe ? null : ee.update(ye, {
        scrollIntoView: !0,
        userEvent: "input.type"
      })
    }

    function DP(ee, Pe, Ne, qe) {
      let Ye = qe.stringPrefixes || mP.stringPrefixes,
        te = null,
        le = ee.changeByRange((qe => {
          if (!qe.empty) return {
            changes: [{
              insert: Pe,
              from: qe.from
            }, {
              insert: Pe,
              from: qe.to
            }],
            effects: hP.of(qe.to + Pe.length),
            range: Me.q.range(qe.anchor + Pe.length, qe.head + Pe.length)
          };
          let le, se = qe.head,
            Qe = zP(ee.doc, se);
          if (Qe == Pe) {
            if (JP(ee, se)) return {
              changes: {
                insert: Pe + Pe,
                from: se
              },
              effects: hP.of(se + Pe.length),
              range: Me.q.cursor(se + Pe.length)
            };
            if (KP(ee, se)) {
              let qe = Ne && ee.sliceDoc(se, se + 3 * Pe.length) == Pe + Pe + Pe ? Pe + Pe + Pe : Pe;
              return {
                changes: {
                  from: se,
                  to: se + qe.length,
                  insert: qe
                },
                range: Me.q.cursor(se + qe.length)
              }
            }
          } else {
            if (Ne && ee.sliceDoc(se - 2 * Pe.length, se) == Pe + Pe && (le = vP(ee, se - 2 * Pe.length, Ye)) > -1 && JP(ee, le)) return {
              changes: {
                insert: Pe + Pe + Pe + Pe,
                from: se
              },
              effects: hP.of(se + Pe.length),
              range: Me.q.cursor(se + Pe.length)
            };
            if (ee.charCategorizer(se)(Qe) != Me.m.Word && vP(ee, se, Ye) > -1 && ! function(ee, Pe, Ne, Me) {
                let qe = (0, ye.nb)(ee).resolveInner(Pe, -1),
                  Ye = Me.reduce(((ee, Pe) => Math.max(ee, Pe.length)), 0);
                for (let ye = 0; ye < 5; ye++) {
                  let ye = ee.sliceDoc(qe.from, Math.min(qe.to, qe.from + Ne.length + Ye)),
                    te = ye.indexOf(Ne);
                  if (!te || te > -1 && Me.indexOf(ye.slice(0, te)) > -1) {
                    let Pe = qe.firstChild;
                    for (; Pe && Pe.from == qe.from && Pe.to - Pe.from > Ne.length + te;) {
                      if (ee.sliceDoc(Pe.to - Ne.length, Pe.to) == Ne) return !1;
                      Pe = Pe.firstChild
                    }
                    return !0
                  }
                  let le = qe.to == Pe && qe.parent;
                  if (!le) break;
                  qe = le
                }
                return !1
              }(ee, se, Pe, Ye)) return {
              changes: {
                insert: Pe + Pe,
                from: se
              },
              effects: hP.of(se + Pe.length),
              range: Me.q.cursor(se + Pe.length)
            }
          }
          return {
            range: te = qe
          }
        }));
      return te ? null : ee.update(le, {
        scrollIntoView: !0,
        userEvent: "input.type"
      })
    }

    function JP(ee, Pe) {
      let Ne = (0, ye.nb)(ee).resolveInner(Pe + 1);
      return Ne.parent && Ne.from == Pe
    }

    function vP(ee, Pe, Ne) {
      let qe = ee.charCategorizer(Pe);
      if (qe(ee.sliceDoc(Pe - 1, Pe)) != Me.m.Word) return Pe;
      for (let ye of Ne) {
        let Ne = Pe - ye.length;
        if (ee.sliceDoc(Ne, Pe) == ye && qe(ee.sliceDoc(Ne - 1, Ne)) != Me.m.Word) return Ne
      }
      return -1
    }

    function pP() {
      let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [ie, oe, Fe.of(ee), fe, nP, Oe]
    }
    const AP = [{
        key: "Ctrl-Space",
        run: Be
      }, {
        mac: "Alt-`",
        run: Be
      }, {
        mac: "Alt-i",
        run: Be
      }, {
        key: "Escape",
        run: ee => {
          let Pe = ee.state.field(oe, !1);
          return !(!Pe || !Pe.active.some((ee => 0 != ee.state))) && (ee.dispatch({
            effects: Xe.of(null)
          }), !0)
        }
      }, {
        key: "ArrowDown",
        run: re(!0)
      }, {
        key: "ArrowUp",
        run: re(!1)
      }, {
        key: "PageDown",
        run: re(!0, "page")
      }, {
        key: "PageUp",
        run: re(!1, "page")
      }, {
        key: "Enter",
        run: ee => {
          let Pe = ee.state.field(oe, !1);
          return !(ee.state.readOnly || !Pe || !Pe.open || Pe.open.selected < 0 || Pe.open.disabled || Date.now() - Pe.open.timestamp < ee.state.facet(Fe).interactionDelay) && ge(ee, Pe.open.options[Pe.open.selected])
        }
      }],
      nP = Me.D.highest(qe.P.computeN([Fe], (ee => ee.facet(Fe).defaultKeymap ? [AP] : [])))
  },
  55214: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => se,
      e: () => Re,
      g: () => Qe,
      k: () => xe
    });
    var Me = Ne(55060);
    class qe {
      constructor(ee, Pe, Ne, Me) {
        this.origin = ee, this.changes = Pe, this.effects = Ne, this.clientID = Me
      }
    }
    class ye {
      constructor(ee, Pe) {
        this.version = ee, this.unconfirmed = Pe
      }
    }
    const Ye = Me.y.define({
        combine(ee) {
          let Pe = (0, Me.ab)(ee, {
            startVersion: 0,
            clientID: null,
            sharedEffects: () => []
          }, {
            generatedID: ee => ee
          });
          return null == Pe.clientID && (Pe.clientID = ee.length && ee[0].generatedID || ""), Pe
        }
      }),
      te = Me.e.define(),
      le = Me.M.define({
        create: ee => new ye(ee.facet(Ye).startVersion, []),
        update(ee, Pe) {
          let Ne = Pe.annotation(te);
          if (Ne) return Ne;
          let {
            sharedEffects: Me,
            clientID: le
          } = Pe.startState.facet(Ye), se = Me(Pe);
          return se.length || !Pe.changes.empty ? new ye(ee.version, ee.unconfirmed.concat(new qe(Pe, Pe.changes, se, le))) : ee
        }
      });

    function se() {
      let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [le, Ye.of(Object.assign({
        generatedID: Math.floor(1e9 * Math.random()).toString(36)
      }, ee))]
    }

    function Qe(ee, Pe) {
      let {
        version: Ne,
        unconfirmed: se
      } = ee.field(le), {
        clientID: Qe
      } = ee.facet(Ye);
      Ne += Pe.length;
      let xe = [],
        Re = null,
        Le = 0;
      for (let qe of Pe) {
        let ee = Le < se.length ? se[Le] : null;
        ee && ee.clientID == qe.clientID ? (Re && (Re = Re.map(ee.changes, !0)), xe = Me.L.mapEffects(xe, qe.changes), Le++) : (xe = Me.L.mapEffects(xe, qe.changes), qe.effects && (xe = xe.concat(qe.effects)), Re = Re ? Re.compose(qe.changes) : qe.changes)
      }
      if (Le && (se = se.slice(Le)), se.length && (Re && (se = se.map((ee => {
          let Pe = ee.changes.map(Re);
          return Re = Re.map(ee.changes, !0), new qe(ee.origin, Pe, Me.L.mapEffects(ee.effects, Re), Qe)
        }))), xe.length)) {
        let ee = se.reduce(((ee, Pe) => ee.compose(Pe.changes)), Me.ChangeSet.empty(se[0].changes.length));
        xe = Me.L.mapEffects(xe, ee)
      }
      return Re ? ee.update({
        changes: Re,
        effects: xe,
        annotations: [Me.S.addToHistory.of(!1), Me.S.remote.of(!0), te.of(new ye(Ne, se))],
        filter: !1
      }) : ee.update({
        annotations: [te.of(new ye(Ne, se))]
      })
    }

    function xe(ee) {
      return ee.field(le).unconfirmed
    }

    function Re(ee) {
      return ee.field(le).version
    }
  },
  55097: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => hP
    });
    var Me = Ne(55092);
    class qe {
      constructor(ee, Pe, Ne, Me, qe, ye, Ye, te, le) {
        let se = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0,
          Qe = arguments.length > 10 ? arguments[10] : void 0;
        this.p = ee, this.stack = Pe, this.state = Ne, this.reducePos = Me, this.pos = qe, this.score = ye, this.buffer = Ye, this.bufferBase = te, this.curContext = le, this.lookAhead = se, this.parent = Qe
      }
      toString() {
        return `[${this.stack.filter(((ee,Pe)=>Pe%3==0)).concat(this.state)}]@${this.pos}${this.score?"!"+this.score:""}`
      }
      static start(ee, Pe) {
        let Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          Me = ee.parser.context;
        return new qe(ee, [], Pe, Ne, Ne, 0, [], 0, Me ? new ye(Me, Me.start) : null, 0, null)
      }
      get context() {
        return this.curContext ? this.curContext.context : null
      }
      pushState(ee, Pe) {
        this.stack.push(this.state, Pe, this.bufferBase + this.buffer.length), this.state = ee
      }
      reduce(ee) {
        var Pe;
        let Ne = ee >> 19,
          Me = 65535 & ee,
          {
            parser: qe
          } = this.p,
          ye = this.reducePos < this.pos - 25 && this.setLookAhead(this.pos),
          Ye = qe.dynamicPrecedence(Me);
        if (Ye && (this.score += Ye), 0 == Ne) return this.pushState(qe.getGoto(this.state, Me, !0), this.reducePos), Me < qe.minRepeatTerm && this.storeNode(Me, this.reducePos, this.reducePos, ye ? 8 : 4, !0), void this.reduceContext(Me, this.reducePos);
        let te = this.stack.length - 3 * (Ne - 1) - (262144 & ee ? 6 : 0),
          le = te ? this.stack[te - 2] : this.p.FR[0].from,
          se = this.reducePos - le;
        se >= 2e3 && !(null === (Pe = this.p.parser.nodeSet.types[Me]) || void 0 === Pe ? void 0 : Pe.isAnonymous) && (le == this.p.lastBigReductionStart ? (this.p.bigReductionCount++, this.p.lastBigReductionSize = se) : this.p.lastBigReductionSize < se && (this.p.bigReductionCount = 1, this.p.lastBigReductionStart = le, this.p.lastBigReductionSize = se));
        let Qe = te ? this.stack[te - 1] : 0,
          xe = this.bufferBase + this.buffer.length - Qe;
        if (Me < qe.minRepeatTerm || 131072 & ee) {
          let ee = qe.stateFlag(this.state, 1) ? this.pos : this.reducePos;
          this.storeNode(Me, le, ee, xe + 4, !0)
        }
        if (262144 & ee) this.state = this.stack[te];
        else {
          let ee = this.stack[te - 3];
          this.state = qe.getGoto(ee, Me, !0)
        }
        for (; this.stack.length > te;) this.stack.pop();
        this.reduceContext(Me, le)
      }
      storeNode(ee, Pe, Ne) {
        let Me = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 4,
          qe = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        if (0 == ee && (!this.stack.length || this.stack[this.stack.length - 1] < this.buffer.length + this.bufferBase)) {
          let ee = this,
            Me = this.buffer.length;
          if (0 == Me && ee.parent && (Me = ee.bufferBase - ee.parent.bufferBase, ee = ee.parent), Me > 0 && 0 == ee.buffer[Me - 4] && ee.buffer[Me - 1] > -1) {
            if (Pe == Ne) return;
            if (ee.buffer[Me - 2] >= Pe) return void(ee.buffer[Me - 2] = Ne)
          }
        }
        if (qe && this.pos != Ne) {
          let qe = this.buffer.length;
          if (qe > 0 && (0 != this.buffer[qe - 4] || this.buffer[qe - 1] < 0)) {
            let ee = !1;
            for (let Pe = qe; Pe > 0 && this.buffer[Pe - 2] > Ne; Pe -= 4)
              if (this.buffer[Pe - 1] >= 0) {
                ee = !0;
                break
              } if (ee)
              for (; qe > 0 && this.buffer[qe - 2] > Ne;) this.buffer[qe] = this.buffer[qe - 4], this.buffer[qe + 1] = this.buffer[qe - 3], this.buffer[qe + 2] = this.buffer[qe - 2], this.buffer[qe + 3] = this.buffer[qe - 1], qe -= 4, Me > 4 && (Me -= 4)
          }
          this.buffer[qe] = ee, this.buffer[qe + 1] = Pe, this.buffer[qe + 2] = Ne, this.buffer[qe + 3] = Me
        } else this.buffer.push(ee, Pe, Ne, Me)
      }
      shift(ee, Pe, Ne, Me) {
        if (131072 & ee) this.pushState(65535 & ee, this.pos);
        else if (0 == (262144 & ee)) {
          let qe = ee,
            {
              parser: ye
            } = this.p;
          this.pos = Me;
          let Ye = ye.stateFlag(qe, 1);
          !Ye && (Me > Ne || Pe <= ye.maxNode) && (this.reducePos = Me), this.pushState(qe, Ye ? Ne : Math.min(Ne, this.reducePos)), this.shiftContext(Pe, Ne), Pe <= ye.maxNode && this.buffer.push(Pe, Ne, Me, 4)
        } else this.pos = Me, this.shiftContext(Pe, Ne), Pe <= this.p.parser.maxNode && this.buffer.push(Pe, Ne, Me, 4)
      }
      apply(ee, Pe, Ne, Me) {
        65536 & ee ? this.reduce(ee) : this.shift(ee, Pe, Ne, Me)
      }
      useNode(ee, Pe) {
        let Ne = this.p.reused.length - 1;
        (Ne < 0 || this.p.reused[Ne] != ee) && (this.p.reused.push(ee), Ne++);
        let Me = this.pos;
        this.reducePos = this.pos = Me + ee.length, this.pushState(Pe, Me), this.buffer.push(Ne, Me, this.reducePos, -1), this.curContext && this.updateContext(this.curContext.tracker.reuse(this.curContext.context, ee, this, this.p.stream.reset(this.pos - ee.length)))
      }
      split() {
        let ee = this,
          Pe = ee.buffer.length;
        for (; Pe > 0 && ee.buffer[Pe - 2] > ee.reducePos;) Pe -= 4;
        let Ne = ee.buffer.slice(Pe),
          Me = ee.bufferBase + Pe;
        for (; ee && Me == ee.bufferBase;) ee = ee.parent;
        return new qe(this.p, this.stack.slice(), this.state, this.reducePos, this.pos, this.score, Ne, Me, this.curContext, this.lookAhead, ee)
      }
      recoverByDelete(ee, Pe) {
        let Ne = ee <= this.p.parser.maxNode;
        Ne && this.storeNode(ee, this.pos, Pe, 4), this.storeNode(0, this.pos, Pe, Ne ? 8 : 4), this.pos = this.reducePos = Pe, this.score -= 190
      }
      canShift(ee) {
        for (let Pe = new Ye(this);;) {
          let Ne = this.p.parser.stateSlot(Pe.state, 4) || this.p.parser.hasAction(Pe.state, ee);
          if (0 == Ne) return !1;
          if (0 == (65536 & Ne)) return !0;
          Pe.reduce(Ne)
        }
      }
      recoverByInsert(ee) {
        if (this.stack.length >= 300) return [];
        let Pe = this.p.parser.nextStates(this.state);
        if (Pe.length > 8 || this.stack.length >= 120) {
          let Ne = [];
          for (let Me, qe = 0; qe < Pe.length; qe += 2)(Me = Pe[qe + 1]) != this.state && this.p.parser.hasAction(Me, ee) && Ne.push(Pe[qe], Me);
          if (this.stack.length < 120)
            for (let ee = 0; Ne.length < 8 && ee < Pe.length; ee += 2) {
              let Me = Pe[ee + 1];
              Ne.some(((ee, Pe) => 1 & Pe && ee == Me)) || Ne.push(Pe[ee], Me)
            }
          Pe = Ne
        }
        let Ne = [];
        for (let Me = 0; Me < Pe.length && Ne.length < 4; Me += 2) {
          let ee = Pe[Me + 1];
          if (ee == this.state) continue;
          let qe = this.split();
          qe.pushState(ee, this.pos), qe.storeNode(0, qe.pos, qe.pos, 4, !0), qe.shiftContext(Pe[Me], this.pos), qe.reducePos = this.pos, qe.score -= 200, Ne.push(qe)
        }
        return Ne
      }
      forceReduce() {
        let {
          parser: ee
        } = this.p, Pe = ee.stateSlot(this.state, 5);
        if (0 == (65536 & Pe)) return !1;
        if (!ee.validAction(this.state, Pe)) {
          let Ne = Pe >> 19,
            Me = 65535 & Pe,
            qe = this.stack.length - 3 * Ne;
          if (qe < 0 || ee.getGoto(this.stack[qe], Me, !1) < 0) {
            let ee = this.findForcedReduction();
            if (null == ee) return !1;
            Pe = ee
          }
          this.storeNode(0, this.pos, this.pos, 4, !0), this.score -= 100
        }
        return this.reducePos = this.pos, this.reduce(Pe), !0
      }
      findForcedReduction() {
        let {
          parser: ee
        } = this.p, Pe = [], Ne = (Me, qe) => {
          if (!Pe.includes(Me)) return Pe.push(Me), ee.allActions(Me, (Pe => {
            if (393216 & Pe);
            else if (65536 & Pe) {
              let Ne = (Pe >> 19) - qe;
              if (Ne > 1) {
                let Me = 65535 & Pe,
                  qe = this.stack.length - 3 * Ne;
                if (qe >= 0 && ee.getGoto(this.stack[qe], Me, !1) >= 0) return Ne << 19 | 65536 | Me
              }
            } else {
              let ee = Ne(Pe, qe + 1);
              if (null != ee) return ee
            }
          }))
        };
        return Ne(this.state, 0)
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
          parser: ee
        } = this.p;
        return 65535 == ee.data[ee.stateSlot(this.state, 1)] && !ee.stateSlot(this.state, 4)
      }
      restart() {
        this.storeNode(0, this.pos, this.pos, 4, !0), this.state = this.stack[0], this.stack.length = 0
      }
      sameState(ee) {
        if (this.state != ee.state || this.stack.length != ee.stack.length) return !1;
        for (let Pe = 0; Pe < this.stack.length; Pe += 3)
          if (this.stack[Pe] != ee.stack[Pe]) return !1;
        return !0
      }
      get parser() {
        return this.p.parser
      }
      dialectEnabled(ee) {
        return this.p.parser.dialect.flags[ee]
      }
      shiftContext(ee, Pe) {
        this.curContext && this.updateContext(this.curContext.tracker.shift(this.curContext.context, ee, this, this.p.stream.reset(Pe)))
      }
      reduceContext(ee, Pe) {
        this.curContext && this.updateContext(this.curContext.tracker.reduce(this.curContext.context, ee, this, this.p.stream.reset(Pe)))
      }
      emitContext() {
        let ee = this.buffer.length - 1;
        (ee < 0 || -3 != this.buffer[ee]) && this.buffer.push(this.curContext.hash, this.pos, this.pos, -3)
      }
      emitLookAhead() {
        let ee = this.buffer.length - 1;
        (ee < 0 || -4 != this.buffer[ee]) && this.buffer.push(this.lookAhead, this.pos, this.pos, -4)
      }
      updateContext(ee) {
        if (ee != this.curContext.context) {
          let Pe = new ye(this.curContext.tracker, ee);
          Pe.hash != this.curContext.hash && this.emitContext(), this.curContext = Pe
        }
      }
      setLookAhead(ee) {
        return !(ee <= this.lookAhead) && (this.emitLookAhead(), this.lookAhead = ee, !0)
      }
      close() {
        this.curContext && this.curContext.tracker.strict && this.emitContext(), this.lookAhead > 0 && this.emitLookAhead()
      }
    }
    class ye {
      constructor(ee, Pe) {
        this.tracker = ee, this.context = Pe, this.hash = ee.strict ? ee.hash(Pe) : 0
      }
    }
    class Ye {
      constructor(ee) {
        this.start = ee, this.state = ee.state, this.stack = ee.stack, this.base = this.stack.length
      }
      reduce(ee) {
        let Pe = 65535 & ee,
          Ne = ee >> 19;
        0 == Ne ? (this.stack == this.start.stack && (this.stack = this.stack.slice()), this.stack.push(this.state, 0, 0), this.base += 3) : this.base -= 3 * (Ne - 1);
        let Me = this.start.p.parser.getGoto(this.stack[this.base - 3], Pe, !0);
        this.state = Me
      }
    }
    class te {
      constructor(ee, Pe, Ne) {
        this.stack = ee, this.pos = Pe, this.index = Ne, this.buffer = ee.buffer, 0 == this.index && this.maybeNext()
      }
      static create(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ee.bufferBase + ee.buffer.length;
        return new te(ee, Pe, Pe - ee.bufferBase)
      }
      maybeNext() {
        let ee = this.stack.parent;
        null != ee && (this.index = this.stack.bufferBase - ee.bufferBase, this.stack = ee, this.buffer = ee.buffer)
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
        return new te(this.stack, this.pos, this.index)
      }
    }

    function le(ee) {
      let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Uint16Array;
      if ("string" != typeof ee) return ee;
      let Ne = null;
      for (let Me = 0, qe = 0; Me < ee.length;) {
        let ye = 0;
        for (;;) {
          let Pe = ee.charCodeAt(Me++),
            Ne = !1;
          if (126 == Pe) {
            ye = 65535;
            break
          }
          Pe >= 92 && Pe--, Pe >= 34 && Pe--;
          let qe = Pe - 32;
          if (qe >= 46 && (qe -= 46, Ne = !0), ye += qe, Ne) break;
          ye *= 46
        }
        Ne ? Ne[qe++] = ye : Ne = new Pe(ye)
      }
      return Ne
    }
    class se {
      constructor() {
        this.start = -1, this.value = -1, this.end = -1, this.extended = -1, this.lookAhead = 0, this.mask = 0, this.context = 0
      }
    }
    const Qe = new se;
    class xe {
      constructor(ee, Pe) {
        this.input = ee, this.FR = Pe, this.chunk = "", this.chunkOff = 0, this.chunk2 = "", this.chunk2Pos = 0, this.next = -1, this.token = Qe, this.rangeIndex = 0, this.pos = this.chunkPos = Pe[0].from, this.range = Pe[0], this.end = Pe[Pe.length - 1].to, this.readNext()
      }
      resolveOffset(ee, Pe) {
        let Ne = this.range,
          Me = this.rangeIndex,
          qe = this.pos + ee;
        for (; qe < Ne.from;) {
          if (!Me) return null;
          let ee = this.FR[--Me];
          qe -= Ne.from - ee.to, Ne = ee
        }
        for (; Pe < 0 ? qe > Ne.to : qe >= Ne.to;) {
          if (Me == this.FR.length - 1) return null;
          let ee = this.FR[++Me];
          qe += ee.from - Ne.to, Ne = ee
        }
        return qe
      }
      clipPos(ee) {
        if (ee >= this.range.from && ee < this.range.to) return ee;
        for (let Pe of this.FR)
          if (Pe.to > ee) return Math.max(ee, Pe.from);
        return this.end
      }
      peek(ee) {
        let Pe, Ne, Me = this.chunkOff + ee;
        if (Me >= 0 && Me < this.chunk.length) Pe = this.pos + ee, Ne = this.chunk.charCodeAt(Me);
        else {
          let Me = this.resolveOffset(ee, 1);
          if (null == Me) return -1;
          if (Pe = Me, Pe >= this.chunk2Pos && Pe < this.chunk2Pos + this.chunk2.length) Ne = this.chunk2.charCodeAt(Pe - this.chunk2Pos);
          else {
            let ee = this.rangeIndex,
              Me = this.range;
            for (; Me.to <= Pe;) Me = this.FR[++ee];
            this.chunk2 = this.input.chunk(this.chunk2Pos = Pe), Pe + this.chunk2.length > Me.to && (this.chunk2 = this.chunk2.slice(0, Me.to - Pe)), Ne = this.chunk2.charCodeAt(0)
          }
        }
        return Pe >= this.token.lookAhead && (this.token.lookAhead = Pe + 1), Ne
      }
      acceptToken(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Ne = Pe ? this.resolveOffset(Pe, -1) : this.pos;
        if (null == Ne || Ne < this.token.start) throw new RangeError("Token end out of bounds");
        this.token.value = ee, this.token.end = Ne
      }
      acceptTokenTo(ee, Pe) {
        this.token.value = ee, this.token.end = Pe
      }
      getChunk() {
        if (this.pos >= this.chunk2Pos && this.pos < this.chunk2Pos + this.chunk2.length) {
          let {
            chunk: ee,
            chunkPos: Pe
          } = this;
          this.chunk = this.chunk2, this.chunkPos = this.chunk2Pos, this.chunk2 = ee, this.chunk2Pos = Pe, this.chunkOff = this.pos - this.chunkPos
        } else {
          this.chunk2 = this.chunk, this.chunk2Pos = this.chunkPos;
          let ee = this.input.chunk(this.pos),
            Pe = this.pos + ee.length;
          this.chunk = Pe > this.range.to ? ee.slice(0, this.range.to - this.pos) : ee, this.chunkPos = this.pos, this.chunkOff = 0
        }
      }
      readNext() {
        return this.chunkOff >= this.chunk.length && (this.getChunk(), this.chunkOff == this.chunk.length) ? this.next = -1 : this.next = this.chunk.charCodeAt(this.chunkOff)
      }
      advance() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
        for (this.chunkOff += ee; this.pos + ee >= this.range.to;) {
          if (this.rangeIndex == this.FR.length - 1) return this.setDone();
          ee -= this.range.to - this.pos, this.range = this.FR[++this.rangeIndex], this.pos = this.range.from
        }
        return this.pos += ee, this.pos >= this.token.lookAhead && (this.token.lookAhead = this.pos + 1), this.readNext()
      }
      setDone() {
        return this.pos = this.chunkPos = this.end, this.range = this.FR[this.rangeIndex = this.FR.length - 1], this.chunk = "", this.next = -1
      }
      reset(ee, Pe) {
        if (Pe ? (this.token = Pe, Pe.start = ee, Pe.lookAhead = ee + 1, Pe.value = Pe.extended = -1) : this.token = Qe, this.pos != ee) {
          if (this.pos = ee, ee == this.end) return this.setDone(), this;
          for (; ee < this.range.from;) this.range = this.FR[--this.rangeIndex];
          for (; ee >= this.range.to;) this.range = this.FR[++this.rangeIndex];
          ee >= this.chunkPos && ee < this.chunkPos + this.chunk.length ? this.chunkOff = ee - this.chunkPos : (this.chunk = "", this.chunkOff = 0), this.readNext()
        }
        return this
      }
      read(ee, Pe) {
        if (ee >= this.chunkPos && Pe <= this.chunkPos + this.chunk.length) return this.chunk.slice(ee - this.chunkPos, Pe - this.chunkPos);
        if (ee >= this.chunk2Pos && Pe <= this.chunk2Pos + this.chunk2.length) return this.chunk2.slice(ee - this.chunk2Pos, Pe - this.chunk2Pos);
        if (ee >= this.range.from && Pe <= this.range.to) return this.input.read(ee, Pe);
        let Ne = "";
        for (let Me of this.FR) {
          if (Me.from >= Pe) break;
          Me.to > ee && (Ne += this.input.read(Math.max(Me.from, ee), Math.min(Me.to, Pe)))
        }
        return Ne
      }
    }
    class Re {
      constructor(ee, Pe) {
        this.data = ee, this.id = Pe
      }
      token(ee, Pe) {
        let {
          parser: Ne
        } = Pe.p;
        he(this.data, ee, Pe, this.id, Ne.data, Ne.tokenPrecTable)
      }
    }
    Re.prototype.contextual = Re.prototype.fallback = Re.prototype.extend = !1;
    class Le {
      constructor(ee, Pe, Ne) {
        this.precTable = Pe, this.elseToken = Ne, this.data = "string" == typeof ee ? le(ee) : ee
      }
      token(ee, Pe) {
        let Ne = ee.pos,
          Me = 0;
        for (;;) {
          let Ne = ee.next < 0,
            qe = ee.resolveOffset(1, 1);
          if (he(this.data, ee, Pe, 0, this.data, this.precTable), ee.token.value > -1) break;
          if (null == this.elseToken) return;
          if (Ne || Me++, null == qe) break;
          ee.reset(qe, ee.token)
        }
        Me && (ee.reset(Ne, ee.token), ee.acceptToken(this.elseToken, Me))
      }
    }
    Le.prototype.contextual = Re.prototype.fallback = Re.prototype.extend = !1;
    class me {
      constructor(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.token = ee, this.contextual = !!Pe.contextual, this.fallback = !!Pe.fallback, this.extend = !!Pe.extend
      }
    }

    function he(ee, Pe, Ne, Me, qe, ye) {
      let Ye = 0,
        te = 1 << Me,
        {
          dialect: le
        } = Ne.p.parser;
      ee: for (; 0 != (te & ee[Ye]);) {
        let Ne = ee[Ye + 1];
        for (let xe = Ye + 3; xe < Ne; xe += 2)
          if ((ee[xe + 1] & te) > 0) {
            let Ne = ee[xe];
            if (le.allows(Ne) && (-1 == Pe.token.value || Pe.token.value == Ne || He(Ne, Pe.token.value, qe, ye))) {
              Pe.acceptToken(Ne);
              break
            }
          } let Me = Pe.next,
          se = 0,
          Qe = ee[Ye + 2];
        if (!(Pe.next < 0 && Qe > se && 65535 == ee[Ne + 3 * Qe - 3])) {
          for (; se < Qe;) {
            let qe = se + Qe >> 1,
              ye = Ne + qe + (qe << 1),
              te = ee[ye],
              le = ee[ye + 1] || 65536;
            if (Me < te) Qe = qe;
            else {
              if (!(Me >= le)) {
                Ye = ee[ye + 2], Pe.advance();
                continue ee
              }
              se = qe + 1
            }
          }
          break
        }
        Ye = ee[Ne + 3 * Qe - 1]
      }
    }

    function ue(ee, Pe, Ne) {
      for (let Me, qe = Pe; 65535 != (Me = ee[qe]); qe++)
        if (Me == Ne) return qe - Pe;
      return -1
    }

    function He(ee, Pe, Ne, Me) {
      let qe = ue(Ne, Me, Pe);
      return qe < 0 || ue(Ne, Me, ee) < qe
    }
    const Xe = "undefined" != typeof process && {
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
    let de = null;

    function Ve(ee, Pe, Ne) {
      let qe = ee.cursor(Me.e.IncludeAnonymous);
      for (qe.moveTo(Pe);;)
        if (!(Ne < 0 ? qe.childBefore(Pe) : qe.childAfter(Pe)))
          for (;;) {
            if ((Ne < 0 ? qe.to < Pe : qe.from > Pe) && !qe.type.isError) return Ne < 0 ? Math.max(0, Math.min(qe.to - 1, Pe - 25)) : Math.min(ee.length, Math.max(qe.from + 1, Pe + 25));
            if (Ne < 0 ? qe.prevSibling() : qe.nextSibling()) break;
            if (!qe.parent()) return Ne < 0 ? 0 : ee.length
          }
    }
    class Fe {
      constructor(ee, Pe) {
        this.fragments = ee, this.nodeSet = Pe, this.i = 0, this.fragment = null, this.safeFrom = -1, this.safeTo = -1, this.trees = [], this.start = [], this.index = [], this.nextFragment()
      }
      nextFragment() {
        let ee = this.fragment = this.i == this.fragments.length ? null : this.fragments[this.i++];
        if (ee) {
          for (this.safeFrom = ee.openStart ? Ve(ee.tree, ee.from + ee.offset, 1) - ee.offset : ee.from, this.safeTo = ee.openEnd ? Ve(ee.tree, ee.to + ee.offset, -1) - ee.offset : ee.to; this.trees.length;) this.trees.pop(), this.start.pop(), this.index.pop();
          this.trees.push(ee.tree), this.start.push(-ee.offset), this.index.push(0), this.nextStart = this.safeFrom
        } else this.nextStart = 1e9
      }
      nodeAt(ee) {
        if (ee < this.nextStart) return null;
        for (; this.fragment && this.safeTo <= ee;) this.nextFragment();
        if (!this.fragment) return null;
        for (;;) {
          let Pe = this.trees.length - 1;
          if (Pe < 0) return this.nextFragment(), null;
          let Ne = this.trees[Pe],
            qe = this.index[Pe];
          if (qe == Ne.children.length) {
            this.trees.pop(), this.start.pop(), this.index.pop();
            continue
          }
          let ye = Ne.children[qe],
            Ye = this.start[Pe] + Ne.positions[qe];
          if (Ye > ee) return this.nextStart = Ye, null;
          if (ye instanceof Me.x) {
            if (Ye == ee) {
              if (Ye < this.safeFrom) return null;
              let ee = Ye + ye.length;
              if (ee <= this.safeTo) {
                let Pe = ye.prop(Me.i.lookAhead);
                if (!Pe || ee + Pe < this.fragment.to) return ye
              }
            }
            this.index[Pe]++, Ye + ye.length >= Math.max(this.safeFrom, ee) && (this.trees.push(ye), this.start.push(Ye), this.index.push(0))
          } else this.index[Pe]++, this.nextStart = Ye + ye.length
        }
      }
    }
    class Se {
      constructor(ee, Pe) {
        this.stream = Pe, this.tokens = [], this.mainToken = null, this.actions = [], this.tokens = ee.tokenizers.map((ee => new se))
      }
      getActions(ee) {
        let Pe = 0,
          Ne = null,
          {
            parser: Me
          } = ee.p,
          {
            tokenizers: qe
          } = Me,
          ye = Me.stateSlot(ee.state, 3),
          Ye = ee.curContext ? ee.curContext.hash : 0,
          te = 0;
        for (let le = 0; le < qe.length; le++) {
          if (0 == (1 << le & ye)) continue;
          let Me = qe[le],
            se = this.tokens[le];
          if ((!Ne || Me.fallback) && ((Me.contextual || se.start != ee.pos || se.mask != ye || se.context != Ye) && (this.updateCachedToken(se, Me, ee), se.mask = ye, se.context = Ye), se.lookAhead > se.end + 25 && (te = Math.max(se.lookAhead, te)), 0 != se.value)) {
            let qe = Pe;
            if (se.extended > -1 && (Pe = this.addActions(ee, se.extended, se.end, Pe)), Pe = this.addActions(ee, se.value, se.end, Pe), !Me.extend && (Ne = se, Pe > qe)) break
          }
        }
        for (; this.actions.length > Pe;) this.actions.pop();
        return te && ee.setLookAhead(te), Ne || ee.pos != this.stream.end || (Ne = new se, Ne.value = ee.p.parser.eofTerm, Ne.start = Ne.end = ee.pos, Pe = this.addActions(ee, Ne.value, Ne.end, Pe)), this.mainToken = Ne, this.actions
      }
      getMainToken(ee) {
        if (this.mainToken) return this.mainToken;
        let Pe = new se,
          {
            pos: Ne,
            p: Me
          } = ee;
        return Pe.start = Ne, Pe.end = Math.min(Ne + 1, Me.stream.end), Pe.value = Ne == Me.stream.end ? Me.parser.eofTerm : 0, Pe
      }
      updateCachedToken(ee, Pe, Ne) {
        let Me = this.stream.clipPos(Ne.pos);
        if (Pe.token(this.stream.reset(Me, ee), Ne), ee.value > -1) {
          let {
            parser: Pe
          } = Ne.p;
          for (let Me = 0; Me < Pe.specialized.length; Me++)
            if (Pe.specialized[Me] == ee.value) {
              let qe = Pe.specializers[Me](this.stream.read(ee.start, ee.end), Ne);
              if (qe >= 0 && Ne.p.parser.dialect.allows(qe >> 1)) {
                0 == (1 & qe) ? ee.value = qe >> 1 : ee.extended = qe >> 1;
                break
              }
            }
        } else ee.value = 0, ee.end = this.stream.clipPos(Me + 1)
      }
      putAction(ee, Pe, Ne, Me) {
        for (let qe = 0; qe < Me; qe += 3)
          if (this.actions[qe] == ee) return Me;
        return this.actions[Me++] = ee, this.actions[Me++] = Pe, this.actions[Me++] = Ne, Me
      }
      addActions(ee, Pe, Ne, Me) {
        let {
          state: qe
        } = ee, {
          parser: ye
        } = ee.p, {
          data: Ye
        } = ye;
        for (let te = 0; te < 2; te++)
          for (let ee = ye.stateSlot(qe, te ? 2 : 1);; ee += 3) {
            if (65535 == Ye[ee]) {
              if (1 != Ye[ee + 1]) {
                0 == Me && 2 == Ye[ee + 1] && (Me = this.putAction(ke(Ye, ee + 2), Pe, Ne, Me));
                break
              }
              ee = ke(Ye, ee + 2)
            }
            Ye[ee] == Pe && (Me = this.putAction(ke(Ye, ee + 1), Pe, Ne, Me))
          }
        return Me
      }
    }
    class Ze {
      constructor(ee, Pe, Ne, Me) {
        this.parser = ee, this.input = Pe, this.FR = Me, this.recovering = 0, this.nextStackID = 9812, this.minStackPos = 0, this.reused = [], this.stoppedAt = null, this.lastBigReductionStart = -1, this.lastBigReductionSize = 0, this.bigReductionCount = 0, this.stream = new xe(Pe, Me), this.tokens = new Se(ee, this.stream), this.topTerm = ee.top[1];
        let {
          from: ye
        } = Me[0];
        this.stacks = [qe.start(this, ee.top[0], ye)], this.fragments = Ne.length && this.stream.end - ye > 4 * ee.bufferLength ? new Fe(Ne, ee.nodeSet) : null
      }
      get parsedPos() {
        return this.minStackPos
      }
      advance() {
        let ee, Pe, Ne = this.stacks,
          Me = this.minStackPos,
          qe = this.stacks = [];
        if (this.bigReductionCount > 300 && 1 == Ne.length) {
          let [ee] = Ne;
          for (; ee.forceReduce() && ee.stack.length && ee.stack[ee.stack.length - 2] >= this.lastBigReductionStart;);
          this.bigReductionCount = this.lastBigReductionSize = 0
        }
        for (let ye = 0; ye < Ne.length; ye++) {
          let Ye = Ne[ye];
          for (;;) {
            if (this.tokens.mainToken = null, Ye.pos > Me) qe.push(Ye);
            else {
              if (this.advanceStack(Ye, qe, Ne)) continue;
              {
                ee || (ee = [], Pe = []), ee.push(Ye);
                let Ne = this.tokens.getMainToken(Ye);
                Pe.push(Ne.value, Ne.end)
              }
            }
            break
          }
        }
        if (!qe.length) {
          let Pe = ee && function(ee) {
            let Pe = null;
            for (let Ne of ee) {
              let ee = Ne.p.stoppedAt;
              (Ne.pos == Ne.p.stream.end || null != ee && Ne.pos > ee) && Ne.p.parser.stateFlag(Ne.state, 2) && (!Pe || Pe.score < Ne.score) && (Pe = Ne)
            }
            return Pe
          }(ee);
          if (Pe) return Xe && console.log("Finish with " + this.stackID(Pe)), this.stackToTree(Pe);
          if (this.parser.strict) throw Xe && ee && console.log("Stuck with token " + (this.tokens.mainToken ? this.parser.getName(this.tokens.mainToken.value) : "none")), new SyntaxError("No parse at " + Me);
          this.recovering || (this.recovering = 5)
        }
        if (this.recovering && ee) {
          let Ne = null != this.stoppedAt && ee[0].pos > this.stoppedAt ? ee[0] : this.runRecovery(ee, Pe, qe);
          if (Ne) return Xe && console.log("Force-finish " + this.stackID(Ne)), this.stackToTree(Ne.forceAll())
        }
        if (this.recovering) {
          let ee = 1 == this.recovering ? 1 : 3 * this.recovering;
          if (qe.length > ee)
            for (qe.sort(((ee, Pe) => Pe.score - ee.score)); qe.length > ee;) qe.pop();
          qe.some((ee => ee.reducePos > Me)) && this.recovering--
        } else if (qe.length > 1) {
          ee: for (let ee = 0; ee < qe.length - 1; ee++) {
            let Pe = qe[ee];
            for (let Ne = ee + 1; Ne < qe.length; Ne++) {
              let Me = qe[Ne];
              if (Pe.sameState(Me) || Pe.buffer.length > 500 && Me.buffer.length > 500) {
                if (!((Pe.score - Me.score || Pe.buffer.length - Me.buffer.length) > 0)) {
                  qe.splice(ee--, 1);
                  continue ee
                }
                qe.splice(Ne--, 1)
              }
            }
          }
          qe.length > 12 && (qe.sort(((ee, Pe) => Pe.score - ee.score)), qe.splice(12, qe.length - 12))
        }
        this.minStackPos = qe[0].pos;
        for (let ye = 1; ye < qe.length; ye++) qe[ye].pos < this.minStackPos && (this.minStackPos = qe[ye].pos);
        return null
      }
      stopAt(ee) {
        if (null != this.stoppedAt && this.stoppedAt < ee) throw new RangeError("Can't move stoppedAt forward");
        this.stoppedAt = ee
      }
      advanceStack(ee, Pe, Ne) {
        let qe = ee.pos,
          {
            parser: ye
          } = this,
          Ye = Xe ? this.stackID(ee) + " -> " : "";
        if (null != this.stoppedAt && qe > this.stoppedAt) return ee.forceReduce() ? ee : null;
        if (this.fragments) {
          let Pe = ee.curContext && ee.curContext.tracker.strict,
            Ne = Pe ? ee.curContext.hash : 0;
          for (let te = this.fragments.nodeAt(qe); te;) {
            let qe = this.parser.nodeSet.types[te.type.id] == te.type ? ye.getGoto(ee.state, te.type.id) : -1;
            if (qe > -1 && te.length && (!Pe || (te.prop(Me.i.contextHash) || 0) == Ne)) return ee.useNode(te, qe), Xe && console.log(Ye + this.stackID(ee) + ` (via reuse of ${ye.getName(te.type.id)})`), !0;
            if (!(te instanceof Me.x) || 0 == te.children.length || te.positions[0] > 0) break;
            let le = te.children[0];
            if (!(le instanceof Me.x && 0 == te.positions[0])) break;
            te = le
          }
        }
        let te = ye.stateSlot(ee.state, 4);
        if (te > 0) return ee.reduce(te), Xe && console.log(Ye + this.stackID(ee) + ` (via always-reduce ${ye.getName(65535&te)})`), !0;
        if (ee.stack.length >= 8400)
          for (; ee.stack.length > 6e3 && ee.forceReduce(););
        let le = this.tokens.getActions(ee);
        for (let Me = 0; Me < le.length;) {
          let te = le[Me++],
            se = le[Me++],
            Qe = le[Me++],
            xe = Me == le.length || !Ne,
            Re = xe ? ee : ee.split(),
            Le = this.tokens.mainToken;
          if (Re.apply(te, se, Le ? Le.start : Re.pos, Qe), Xe && console.log(Ye + this.stackID(Re) + ` (via ${0==(65536&te)?"shift":`reduce of ${ye.getName(65535&te)}`} for ${ye.getName(se)} @ ${qe}${Re==ee?"":", split"})`), xe) return !0;
          Re.pos > qe ? Pe.push(Re) : Ne.push(Re)
        }
        return !1
      }
      advanceFully(ee, Pe) {
        let Ne = ee.pos;
        for (;;) {
          if (!this.advanceStack(ee, null, null)) return !1;
          if (ee.pos > Ne) return je(ee, Pe), !0
        }
      }
      runRecovery(ee, Pe, Ne) {
        let Me = null,
          qe = !1;
        for (let ye = 0; ye < ee.length; ye++) {
          let Ye = ee[ye],
            te = Pe[ye << 1],
            le = Pe[1 + (ye << 1)],
            se = Xe ? this.stackID(Ye) + " -> " : "";
          if (Ye.deadEnd) {
            if (qe) continue;
            if (qe = !0, Ye.restart(), Xe && console.log(se + this.stackID(Ye) + " (restarted)"), this.advanceFully(Ye, Ne)) continue
          }
          let Qe = Ye.split(),
            xe = se;
          for (let ee = 0; ee < 10 && Qe.forceReduce(); ee++) {
            if (Xe && console.log(xe + this.stackID(Qe) + " (via force-reduce)"), this.advanceFully(Qe, Ne)) break;
            Xe && (xe = this.stackID(Qe) + " -> ")
          }
          for (let ee of Ye.recoverByInsert(te)) Xe && console.log(se + this.stackID(ee) + " (via recover-insert)"), this.advanceFully(ee, Ne);
          this.stream.end > Ye.pos ? (le == Ye.pos && (le++, te = 0), Ye.recoverByDelete(te, le), Xe && console.log(se + this.stackID(Ye) + ` (via recover-delete ${this.parser.getName(te)})`), je(Ye, Ne)) : (!Me || Me.score < Qe.score) && (Me = Qe)
        }
        return Me
      }
      stackToTree(ee) {
        return ee.close(), Me.x.build({
          buffer: te.create(ee),
          nodeSet: this.parser.nodeSet,
          topID: this.topTerm,
          maxBufferLength: this.parser.bufferLength,
          reused: this.reused,
          start: this.FR[0].from,
          length: ee.pos - this.FR[0].from,
          minRepeatType: this.parser.minRepeatTerm
        })
      }
      stackID(ee) {
        let Pe = (de || (de = new WeakMap)).get(ee);
        return Pe || de.set(ee, Pe = String.fromCodePoint(this.nextStackID++)), Pe + ee
      }
    }

    function je(ee, Pe) {
      for (let Ne = 0; Ne < Pe.length; Ne++) {
        let Me = Pe[Ne];
        if (Me.pos == ee.pos && Me.sameState(ee)) return void(Pe[Ne].score < ee.score && (Pe[Ne] = ee))
      }
      Pe.push(ee)
    }
    class Ke {
      constructor(ee, Pe, Ne) {
        this.source = ee, this.flags = Pe, this.disabled = Ne
      }
      allows(ee) {
        return !this.disabled || 0 == this.disabled[ee]
      }
    }
    const ze = ee => ee;
    class We extends Me.s {
      constructor(ee) {
        if (super(), this.wrappers = [], 14 != ee.version) throw new RangeError(`Parser version (${ee.version}) doesn't match runtime version (14)`);
        let Pe = ee.nodeNames.split(" ");
        this.minRepeatTerm = Pe.length;
        for (let Me = 0; Me < ee.repeatNodeCount; Me++) Pe.push("");
        let Ne = Object.keys(ee.topRules).map((Pe => ee.topRules[Pe][1])),
          qe = [];
        for (let Me = 0; Me < Pe.length; Me++) qe.push([]);

        function ye(ee, Pe, Ne) {
          qe[ee].push([Pe, Pe.deserialize(String(Ne))])
        }
        if (ee.nodeProps)
          for (let te of ee.nodeProps) {
            let ee = te[0];
            "string" == typeof ee && (ee = Me.i[ee]);
            for (let Pe = 1; Pe < te.length;) {
              let Ne = te[Pe++];
              if (Ne >= 0) ye(Ne, ee, te[Pe++]);
              else {
                let Me = te[Pe + -Ne];
                for (let qe = -Ne; qe > 0; qe--) ye(te[Pe++], ee, Me);
                Pe++
              }
            }
          }
        this.nodeSet = new Me.j(Pe.map(((Pe, ye) => Me.n.define({
          name: ye >= this.minRepeatTerm ? void 0 : Pe,
          id: ye,
          props: qe[ye],
          top: Ne.indexOf(ye) > -1,
          error: 0 == ye,
          skipped: ee.skippedNodes && ee.skippedNodes.indexOf(ye) > -1
        })))), ee.propSources && (this.nodeSet = this.nodeSet.extend(...ee.propSources)), this.strict = !1, this.bufferLength = Me.d;
        let Ye = le(ee.tokenData);
        this.context = ee.context, this.specializerSpecs = ee.specialized || [], this.specialized = new Uint16Array(this.specializerSpecs.length);
        for (let Me = 0; Me < this.specializerSpecs.length; Me++) this.specialized[Me] = this.specializerSpecs[Me].term;
        this.specializers = this.specializerSpecs.map(De), this.states = le(ee.states, Uint32Array), this.data = le(ee.stateData), this.goto = le(ee.goto), this.maxTerm = ee.maxTerm, this.tokenizers = ee.tokenizers.map((ee => "number" == typeof ee ? new Re(Ye, ee) : ee)), this.topRules = ee.topRules, this.dialects = ee.dialects || {}, this.dynamicPrecedences = ee.dynamicPrecedences || null, this.tokenPrecTable = ee.tokenPrec, this.termNames = ee.termNames || null, this.maxNode = this.nodeSet.types.length - 1, this.dialect = this.parseDialect(), this.top = this.topRules[Object.keys(this.topRules)[0]]
      }
      createParse(ee, Pe, Ne) {
        let Me = new Ze(this, ee, Pe, Ne);
        for (let qe of this.wrappers) Me = qe(Me, ee, Pe, Ne);
        return Me
      }
      getGoto(ee, Pe) {
        let Ne = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          Me = this.goto;
        if (Pe >= Me[0]) return -1;
        for (let qe = Me[Pe + 1];;) {
          let Pe = Me[qe++],
            ye = 1 & Pe,
            Ye = Me[qe++];
          if (ye && Ne) return Ye;
          for (let Ne = qe + (Pe >> 1); qe < Ne; qe++)
            if (Me[qe] == ee) return Ye;
          if (ye) return -1
        }
      }
      hasAction(ee, Pe) {
        let Ne = this.data;
        for (let Me = 0; Me < 2; Me++)
          for (let qe, ye = this.stateSlot(ee, Me ? 2 : 1);; ye += 3) {
            if (65535 == (qe = Ne[ye])) {
              if (1 != Ne[ye + 1]) {
                if (2 == Ne[ye + 1]) return ke(Ne, ye + 2);
                break
              }
              qe = Ne[ye = ke(Ne, ye + 2)]
            }
            if (qe == Pe || 0 == qe) return ke(Ne, ye + 1)
          }
        return 0
      }
      stateSlot(ee, Pe) {
        return this.states[6 * ee + Pe]
      }
      stateFlag(ee, Pe) {
        return (this.stateSlot(ee, 0) & Pe) > 0
      }
      validAction(ee, Pe) {
        return !!this.allActions(ee, (ee => ee == Pe || null))
      }
      allActions(ee, Pe) {
        let Ne = this.stateSlot(ee, 4),
          Me = Ne ? Pe(Ne) : void 0;
        for (let qe = this.stateSlot(ee, 1); null == Me; qe += 3) {
          if (65535 == this.data[qe]) {
            if (1 != this.data[qe + 1]) break;
            qe = ke(this.data, qe + 2)
          }
          Me = Pe(ke(this.data, qe + 1))
        }
        return Me
      }
      nextStates(ee) {
        let Pe = [];
        for (let Ne = this.stateSlot(ee, 1);; Ne += 3) {
          if (65535 == this.data[Ne]) {
            if (1 != this.data[Ne + 1]) break;
            Ne = ke(this.data, Ne + 2)
          }
          if (0 == (1 & this.data[Ne + 2])) {
            let ee = this.data[Ne + 1];
            Pe.some(((Pe, Ne) => 1 & Ne && Pe == ee)) || Pe.push(this.data[Ne], ee)
          }
        }
        return Pe
      }
      configure(ee) {
        let Pe = Object.assign(Object.create(We.prototype), this);
        if (ee.props && (Pe.nodeSet = this.nodeSet.extend(...ee.props)), ee.top) {
          let Ne = this.topRules[ee.top];
          if (!Ne) throw new RangeError(`Invalid top rule name ${ee.top}`);
          Pe.top = Ne
        }
        return ee.tokenizers && (Pe.tokenizers = this.tokenizers.map((Pe => {
          let Ne = ee.tokenizers.find((ee => ee.from == Pe));
          return Ne ? Ne.to : Pe
        }))), ee.specializers && (Pe.specializers = this.specializers.slice(), Pe.specializerSpecs = this.specializerSpecs.map(((Ne, Me) => {
          let qe = ee.specializers.find((ee => ee.from == Ne.external));
          if (!qe) return Ne;
          let ye = Object.assign(Object.assign({}, Ne), {
            external: qe.to
          });
          return Pe.specializers[Me] = De(ye), ye
        }))), ee.contextTracker && (Pe.context = ee.contextTracker), ee.dialect && (Pe.dialect = this.parseDialect(ee.dialect)), null != ee.strict && (Pe.strict = ee.strict), ee.wrap && (Pe.wrappers = Pe.wrappers.concat(ee.wrap)), null != ee.bufferLength && (Pe.bufferLength = ee.bufferLength), Pe
      }
      hasWrappers() {
        return this.wrappers.length > 0
      }
      getName(ee) {
        return this.termNames ? this.termNames[ee] : String(ee <= this.maxNode && this.nodeSet.types[ee].name || ee)
      }
      get eofTerm() {
        return this.maxNode + 1
      }
      get topNode() {
        return this.nodeSet.types[this.top[1]]
      }
      dynamicPrecedence(ee) {
        let Pe = this.dynamicPrecedences;
        return null == Pe ? 0 : Pe[ee] || 0
      }
      parseDialect(ee) {
        let Pe = Object.keys(this.dialects),
          Ne = Pe.map((() => !1));
        if (ee)
          for (let qe of ee.split(" ")) {
            let ee = Pe.indexOf(qe);
            ee >= 0 && (Ne[ee] = !0)
          }
        let Me = null;
        for (let qe = 0; qe < Pe.length; qe++)
          if (!Ne[qe])
            for (let ee, Ne = this.dialects[Pe[qe]]; 65535 != (ee = this.data[Ne++]);)(Me || (Me = new Uint8Array(this.maxTerm + 1)))[ee] = 1;
        return new Ke(ee, Ne, Me)
      }
      static deserialize(ee) {
        return new We(ee)
      }
    }

    function ke(ee, Pe) {
      return ee[Pe] | ee[Pe + 1] << 16
    }

    function De(ee) {
      if (ee.external) {
        let Pe = ee.extend ? 1 : 0;
        return (Ne, Me) => ee.external(Ne, Me) << 1 | Pe
      }
      return ee.get
    }
    var Je = Ne(55095);
    const ve = [9, 10, 11, 12, 13, 32, 133, 160, 5760, 8192, 8193, 8194, 8195, 8196, 8197, 8198, 8199, 8200, 8201, 8202, 8232, 8233, 8239, 8287, 12288],
      pe = new class {
        constructor(ee) {
          this.start = ee.start, this.shift = ee.shift || ze, this.reduce = ee.reduce || ze, this.reuse = ee.reuse || ze, this.hash = ee.hash || (() => 0), this.strict = !1 !== ee.strict
        }
      }({
        start: !1,
        shift: (ee, Pe) => 5 == Pe || 6 == Pe || 320 == Pe ? ee : 321 == Pe,
        strict: !1
      }),
      Ae = new me(((ee, Pe) => {
        let {
          next: Ne
        } = ee;
        (125 == Ne || -1 == Ne || Pe.context) && ee.acceptToken(318)
      }), {
        contextual: !0,
        fallback: !0
      }),
      ne = new me(((ee, Pe) => {
        let Ne, {
          next: Me
        } = ee;
        ve.indexOf(Me) > -1 || (47 != Me || 47 != (Ne = ee.peek(1)) && 42 != Ne) && (125 == Me || 59 == Me || -1 == Me || Pe.context || ee.acceptToken(316))
      }), {
        contextual: !0
      }),
      Ue = new me(((ee, Pe) => {
        91 != ee.next || Pe.context || ee.acceptToken(317)
      }), {
        contextual: !0
      }),
      we = new me(((ee, Pe) => {
        let {
          next: Ne
        } = ee;
        if (43 == Ne || 45 == Ne) {
          if (ee.advance(), Ne == ee.next) {
            ee.advance();
            let Ne = !Pe.context && Pe.canShift(1);
            ee.acceptToken(Ne ? 1 : 2)
          }
        } else 63 == Ne && 46 == ee.peek(1) && (ee.advance(), ee.advance(), (ee.next < 48 || ee.next > 57) && ee.acceptToken(3))
      }), {
        contextual: !0
      });

    function Ee(ee, Pe) {
      return ee >= 65 && ee <= 90 || ee >= 97 && ee <= 122 || 95 == ee || ee >= 192 || !Pe && ee >= 48 && ee <= 57
    }
    const Te = new me(((ee, Pe) => {
        if (60 != ee.next || !Pe.dialectEnabled(0)) return;
        if (ee.advance(), 47 == ee.next) return;
        let Ne = 0;
        for (; ve.indexOf(ee.next) > -1;) ee.advance(), Ne++;
        if (Ee(ee.next, !0)) {
          for (ee.advance(), Ne++; Ee(ee.next, !1);) ee.advance(), Ne++;
          for (; ve.indexOf(ee.next) > -1;) ee.advance(), Ne++;
          if (44 == ee.next) return;
          for (let Pe = 0;; Pe++) {
            if (7 == Pe) {
              if (!Ee(ee.next, !0)) return;
              break
            }
            if (ee.next != "extends".charCodeAt(Pe)) break;
            ee.advance(), Ne++
          }
        }
        ee.acceptToken(4, -Ne)
      })),
      oe = (0, Je.f)({
        "get set async static": Je.l.modifier,
        "for while do if else switch try catch finally return throw break continue default case defer": Je.l.controlKeyword,
        "in of await yield void typeof delete instanceof as satisfies": Je.l.operatorKeyword,
        "let var const using function class extends": Je.l.definitionKeyword,
        "import export from": Je.l.moduleKeyword,
        "with debugger new": Je.l.keyword,
        TemplateString: Je.l.special(Je.l.string),
        super: Je.l.atom,
        BooleanLiteral: Je.l.bool,
        this: Je.l.self,
        null: Je.l.null,
        Star: Je.l.modifier,
        VariableName: Je.l.variableName,
        "CallExpression/VariableName TaggedTemplateExpression/VariableName": Je.l.function(Je.l.variableName),
        VariableDefinition: Je.l.definition(Je.l.variableName),
        Label: Je.l.labelName,
        PropertyName: Je.l.propertyName,
        PrivatePropertyName: Je.l.special(Je.l.propertyName),
        "CallExpression/MemberExpression/PropertyName": Je.l.function(Je.l.propertyName),
        "FunctionDeclaration/VariableDefinition": Je.l.function(Je.l.definition(Je.l.variableName)),
        "ClassDeclaration/VariableDefinition": Je.l.definition(Je.l.className),
        "NewExpression/VariableName": Je.l.className,
        PropertyDefinition: Je.l.definition(Je.l.propertyName),
        PrivatePropertyDefinition: Je.l.definition(Je.l.special(Je.l.propertyName)),
        UpdateOp: Je.l.updateOperator,
        "LineComment Hashbang": Je.l.lineComment,
        BlockComment: Je.l.blockComment,
        Number: Je.l.number,
        String: Je.l.string,
        Escape: Je.l.escape,
        ArithOp: Je.l.arithmeticOperator,
        LogicOp: Je.l.logicOperator,
        BitOp: Je.l.bitwiseOperator,
        CompareOp: Je.l.compareOperator,
        RegExp: Je.l.regexp,
        Equals: Je.l.definitionOperator,
        Arrow: Je.l.function(Je.l.punctuation),
        ": Spread": Je.l.punctuation,
        "( )": Je.l.paren,
        "[ ]": Je.l.squareBracket,
        "{ }": Je.l.brace,
        "InterpolationStart InterpolationEnd": Je.l.special(Je.l.brace),
        ".": Je.l.derefOperator,
        ", ;": Je.l.separator,
        "@": Je.l.meta,
        TypeName: Je.l.typeName,
        TypeDefinition: Je.l.definition(Je.l.typeName),
        "type enum interface implements namespace module declare": Je.l.definitionKeyword,
        "abstract global Privacy readonly override": Je.l.modifier,
        "is keyof unique infer asserts": Je.l.operatorKeyword,
        JSXAttributeValue: Je.l.attributeValue,
        JSXText: Je.l.content,
        "JSXStartTag JSXStartCloseTag JSXSelfCloseEndTag JSXEndTag": Je.l.angleBracket,
        "JSXIdentifier JSXNameSpacedName": Je.l.tagName,
        "JSXAttribute/JSXIdentifier JSXAttribute/JSXNameSpacedName": Je.l.attributeName,
        "JSXBuiltin/JSXIdentifier": Je.l.standard(Je.l.tagName)
      }),
      ge = {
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
      Ge = {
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
      re = {
        __proto__: null,
        "<": 193
      },
      Be = We.deserialize({
        version: 14,
        states: "$F|Q%TQlOOO%[QlOOO'_QpOOP(lO`OOO*zQ!0MxO'#CiO+RO#tO'#CjO+aO&jO'#CjO+oO#@ItO'#DaO.QQlO'#DgO.bQlO'#DrO%[QlO'#DzO0fQlO'#ESOOQ!0Lf'#E['#E[O1PQ`O'#EXOOQO'#Ep'#EpOOQO'#Il'#IlO1XQ`O'#GsO1dQ`O'#EoO1iQ`O'#EoO3hQ!0MxO'#JrO6[Q!0MxO'#JsO6uQ`O'#F]O6zQ,UO'#FtOOQ!0Lf'#Ff'#FfO7VO7dO'#FfO9XQMhO'#F|O9`Q`O'#F{OOQ!0Lf'#Js'#JsOOQ!0Lb'#Jr'#JrO9eQ`O'#GwOOQ['#K_'#K_O9pQ`O'#IYO9uQ!0LrO'#IZOOQ['#J`'#J`OOQ['#I_'#I_Q`QlOOQ`QlOOO9}Q!L^O'#DvO:UQlO'#EOO:]QlO'#EQO9kQ`O'#GsO:dQMhO'#CoO:rQ`O'#EnO:}Q`O'#EyO;hQMhO'#FeO;xQ`O'#GsOOQO'#K`'#K`O;}Q`O'#K`O<]Q`O'#G{O<]Q`O'#G|O<]Q`O'#HOO9kQ`O'#HRO=SQ`O'#HUO>kQ`O'#CeO>{Q`O'#HcO?TQ`O'#HiO?TQ`O'#HkO`QlO'#HmO?TQ`O'#HoO?TQ`O'#HrO?YQ`O'#HxO?_Q!0LsO'#IOO%[QlO'#IQO?jQ!0LsO'#ISO?uQ!0LsO'#IUO9uQ!0LrO'#IWO@QQ!0MxO'#CiOASQpO'#DlQOQ`OOO%[QlO'#EQOAjQ`O'#ETO:dQMhO'#EnOAuQ`O'#EnOBQQ!bO'#FeOOQ['#Cg'#CgOOQ!0Lb'#Dq'#DqOOQ!0Lb'#Jv'#JvO%[QlO'#JvOOQO'#Jy'#JyOOQO'#Ih'#IhOCQQpO'#EgOOQ!0Lb'#Ef'#EfOOQ!0Lb'#J}'#J}OC|Q!0MSO'#EgODWQpO'#EWOOQO'#Jx'#JxODlQpO'#JyOEyQpO'#EWODWQpO'#EgPFWO&2DjO'#CbPOOO)CD})CD}OOOO'#I`'#I`OFcO#tO,59UOOQ!0Lh,59U,59UOOOO'#Ia'#IaOFqO&jO,59UOGPQ!L^O'#DcOOOO'#Ic'#IcOGWO#@ItO,59{OOQ!0Lf,59{,59{OGfQlO'#IdOGyQ`O'#JtOIxQ!fO'#JtO+}QlO'#JtOJPQ`O,5:ROJgQ`O'#EpOJtQ`O'#KTOKPQ`O'#KSOKPQ`O'#KSOKXQ`O,5;^OK^Q`O'#KROOQ!0Ln,5:^,5:^OKeQlO,5:^OMcQ!0MxO,5:fONSQ`O,5:nONmQ!0LrO'#KQONtQ`O'#KPO9eQ`O'#KPO! YQ`O'#KPO! bQ`O,5;]O! gQ`O'#KPO!#lQ!fO'#JsOOQ!0Lh'#Ci'#CiO%[QlO'#ESO!$[Q!fO,5:sOOQS'#Jz'#JzOOQO-E<j-E<jO9kQ`O,5=_O!$rQ`O,5=_O!$wQlO,5;ZO!&zQMhO'#EkO!(eQ`O,5;ZO!(jQlO'#DyO!(tQpO,5;dO!(|QpO,5;dO%[QlO,5;dOOQ['#FT'#FTOOQ['#FV'#FVO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eOOQ['#FZ'#FZO!)[QlO,5;tOOQ!0Lf,5;y,5;yOOQ!0Lf,5;z,5;zOOQ!0Lf,5;|,5;|O%[QlO'#IpO!+_Q!0LrO,5<iO%[QlO,5;eO!&zQMhO,5;eO!+|QMhO,5;eO!-nQMhO'#E^O%[QlO,5;wOOQ!0Lf,5;{,5;{O!-uQ,UO'#FjO!.rQ,UO'#KXO!.^Q,UO'#KXO!.yQ,UO'#KXOOQO'#KX'#KXO!/_Q,UO,5<SOOOW,5<`,5<`O!/pQlO'#FvOOOW'#Io'#IoO7VO7dO,5<QO!/wQ,UO'#FxOOQ!0Lf,5<Q,5<QO!0hQ$IUO'#CyOOQ!0Lh'#C}'#C}O!0{O#@ItO'#DRO!1iQMjO,5<eO!1pQ`O,5<hO!3YQ(CWO'#GXO!3jQ`O'#GYO!3oQ`O'#GYO!5_Q(CWO'#G^O!6dQpO'#GbOOQO'#Gn'#GnO!,TQMhO'#GmOOQO'#Gp'#GpO!,TQMhO'#GoO!7VQ$IUO'#JlOOQ!0Lh'#Jl'#JlO!7aQ`O'#JkO!7oQ`O'#JjO!7wQ`O'#CuOOQ!0Lh'#C{'#C{O!8YQ`O'#C}OOQ!0Lh'#DV'#DVOOQ!0Lh'#DX'#DXO!8_Q`O,5<eO1SQ`O'#DZO!,TQMhO'#GPO!,TQMhO'#GRO!8gQ`O'#GTO!8lQ`O'#GUO!3oQ`O'#G[O!,TQMhO'#GaO<]Q`O'#JkO!8qQ`O'#EqO!9`Q`O,5<gOOQ!0Lb'#Cr'#CrO!9hQ`O'#ErO!:bQpO'#EsOOQ!0Lb'#KR'#KRO!:iQ!0LrO'#KaO9uQ!0LrO,5=cO`QlO,5>tOOQ['#Jh'#JhOOQ[,5>u,5>uOOQ[-E<]-E<]O!<hQ!0MxO,5:bO!:]QpO,5:`O!?RQ!0MxO,5:jO%[QlO,5:jO!AiQ!0MxO,5:lOOQO,5@z,5@zO!BYQMhO,5=_O!BhQ!0LrO'#JiO9`Q`O'#JiO!ByQ!0LrO,59ZO!CUQpO,59ZO!C^QMhO,59ZO:dQMhO,59ZO!CiQ`O,5;ZO!CqQ`O'#HbO!DVQ`O'#KdO%[QlO,5;}O!:]QpO,5<PO!D_Q`O,5=zO!DdQ`O,5=zO!DiQ`O,5=zO!DwQ`O,5=zO9uQ!0LrO,5=zO<]Q`O,5=jOOQO'#Cy'#CyO!EOQpO,5=gO!EWQMhO,5=hO!EcQ`O,5=jO!EhQ!bO,5=mO!EpQ`O'#K`O?YQ`O'#HWO9kQ`O'#HYO!EuQ`O'#HYO:dQMhO'#H[O!EzQ`O'#H[OOQ[,5=p,5=pO!FPQ`O'#H]O!FbQ`O'#CoO!FgQ`O,59PO!FqQ`O,59PO!HvQlO,59POOQ[,59P,59PO!IWQ!0LrO,59PO%[QlO,59PO!KcQlO'#HeOOQ['#Hf'#HfOOQ['#Hg'#HgO`QlO,5=}O!KyQ`O,5=}O`QlO,5>TO`QlO,5>VO!LOQ`O,5>XO`QlO,5>ZO!LTQ`O,5>^O!LYQlO,5>dOOQ[,5>j,5>jO%[QlO,5>jO9uQ!0LrO,5>lOOQ[,5>n,5>nO#!dQ`O,5>nOOQ[,5>p,5>pO#!dQ`O,5>pOOQ[,5>r,5>rO##QQpO'#D_O%[QlO'#JvO##sQpO'#JvO##}QpO'#DmO#$`QpO'#DmO#&qQlO'#DmO#&xQ`O'#JuO#'QQ`O,5:WO#'VQ`O'#EtO#'eQ`O'#KUO#'mQ`O,5;_O#'rQpO'#DmO#(PQpO'#EVOOQ!0Lf,5:o,5:oO%[QlO,5:oO#(WQ`O,5:oO?YQ`O,5;YO!CUQpO,5;YO!C^QMhO,5;YO:dQMhO,5;YO#(`Q`O,5@bO#(eQ07dO,5:sOOQO-E<f-E<fO#)kQ!0MSO,5;RODWQpO,5:rO#)uQpO,5:rODWQpO,5;RO!ByQ!0LrO,5:rOOQ!0Lb'#Ej'#EjOOQO,5;R,5;RO%[QlO,5;RO#*SQ!0LrO,5;RO#*_Q!0LrO,5;RO!CUQpO,5:rOOQO,5;X,5;XO#*mQ!0LrO,5;RPOOO'#I^'#I^P#+RO&2DjO,58|POOO,58|,58|OOOO-E<^-E<^OOQ!0Lh1G.p1G.pOOOO-E<_-E<_OOOO,59},59}O#+^Q!bO,59}OOOO-E<a-E<aOOQ!0Lf1G/g1G/gO#+cQ!fO,5?OO+}QlO,5?OOOQO,5?U,5?UO#+mQlO'#IdOOQO-E<b-E<bO#+zQ`O,5@`O#,SQ!fO,5@`O#,ZQ`O,5@nOOQ!0Lf1G/m1G/mO%[QlO,5@oO#,cQ`O'#IjOOQO-E<h-E<hO#,ZQ`O,5@nOOQ!0Lb1G0x1G0xOOQ!0Ln1G/x1G/xOOQ!0Ln1G0Y1G0YO%[QlO,5@lO#,wQ!0LrO,5@lO#-YQ!0LrO,5@lO#-aQ`O,5@kO9eQ`O,5@kO#-iQ`O,5@kO#-wQ`O'#ImO#-aQ`O,5@kOOQ!0Lb1G0w1G0wO!(tQpO,5:uO!)PQpO,5:uOOQS,5:w,5:wO#.iQdO,5:wO#.qQMhO1G2yO9kQ`O1G2yOOQ!0Lf1G0u1G0uO#/PQ!0MxO1G0uO#0UQ!0MvO,5;VOOQ!0Lh'#GW'#GWO#0rQ!0MzO'#JlO!$wQlO1G0uO#2}Q!fO'#JwO%[QlO'#JwO#3XQ`O,5:eOOQ!0Lh'#D_'#D_OOQ!0Lf1G1O1G1OO%[QlO1G1OOOQ!0Lf1G1f1G1fO#3^Q`O1G1OO#5rQ!0MxO1G1PO#5yQ!0MxO1G1PO#8aQ!0MxO1G1PO#8hQ!0MxO1G1PO#;OQ!0MxO1G1PO#=fQ!0MxO1G1PO#=mQ!0MxO1G1PO#=tQ!0MxO1G1PO#@[Q!0MxO1G1PO#@cQ!0MxO1G1PO#BpQ?MtO'#CiO#DkQ?MtO1G1`O#DrQ?MtO'#JsO#EVQ!0MxO,5?[OOQ!0Lb-E<n-E<nO#GdQ!0MxO1G1PO#HaQ!0MzO1G1POOQ!0Lf1G1P1G1PO#IdQMjO'#J|O#InQ`O,5:xO#IsQ!0MxO1G1cO#JgQ,UO,5<WO#JoQ,UO,5<XO#JwQ,UO'#FoO#K`Q`O'#FnOOQO'#KY'#KYOOQO'#In'#InO#KeQ,UO1G1nOOQ!0Lf1G1n1G1nOOOW1G1y1G1yO#KvQ?MtO'#JrO#LQQ`O,5<bO!)[QlO,5<bOOOW-E<m-E<mOOQ!0Lf1G1l1G1lO#LVQpO'#KXOOQ!0Lf,5<d,5<dO#L_QpO,5<dO#LdQMhO'#DTOOOO'#Ib'#IbO#LkO#@ItO,59mOOQ!0Lh,59m,59mO%[QlO1G2PO!8lQ`O'#IrO#LvQ`O,5<zOOQ!0Lh,5<w,5<wO!,TQMhO'#IuO#MdQMjO,5=XO!,TQMhO'#IwO#NVQMjO,5=ZO!&zQMhO,5=]OOQO1G2S1G2SO#NaQ!dO'#CrO#NtQ(CWO'#ErO$ |QpO'#GbO$!dQ!dO,5<sO$!kQ`O'#K[O9eQ`O'#K[O$!yQ`O,5<uO$#aQ!dO'#C{O!,TQMhO,5<tO$#kQ`O'#GZO$$PQ`O,5<tO$$UQ!dO'#GWO$$cQ!dO'#K]O$$mQ`O'#K]O!&zQMhO'#K]O$$rQ`O,5<xO$$wQlO'#JvO$%RQpO'#GcO#$`QpO'#GcO$%dQ`O'#GgO!3oQ`O'#GkO$%iQ!0LrO'#ItO$%tQpO,5<|OOQ!0Lp,5<|,5<|O$%{QpO'#GcO$&YQpO'#GdO$&kQpO'#GdO$&pQMjO,5=XO$'QQMjO,5=ZOOQ!0Lh,5=^,5=^O!,TQMhO,5@VO!,TQMhO,5@VO$'bQ`O'#IyO$'vQ`O,5@UO$(OQ`O,59aOOQ!0Lh,59i,59iO$(TQ`O,5@VO$)TQ$IYO,59uOOQ!0Lh'#Jp'#JpO$)vQMjO,5<kO$*iQMjO,5<mO@zQ`O,5<oOOQ!0Lh,5<p,5<pO$*sQ`O,5<vO$*xQMjO,5<{O$+YQ`O'#KPO!$wQlO1G2RO$+_Q`O1G2RO9eQ`O'#KSO9eQ`O'#EtO%[QlO'#EtO9eQ`O'#I{O$+dQ!0LrO,5@{OOQ[1G2}1G2}OOQ[1G4`1G4`OOQ!0Lf1G/|1G/|OOQ!0Lf1G/z1G/zO$-fQ!0MxO1G0UOOQ[1G2y1G2yO!&zQMhO1G2yO%[QlO1G2yO#.tQ`O1G2yO$/jQMhO'#EkOOQ!0Lb,5@T,5@TO$/wQ!0LrO,5@TOOQ[1G.u1G.uO!ByQ!0LrO1G.uO!CUQpO1G.uO!C^QMhO1G.uO$0YQ`O1G0uO$0_Q`O'#CiO$0jQ`O'#KeO$0rQ`O,5=|O$0wQ`O'#KeO$0|Q`O'#KeO$1[Q`O'#JRO$1jQ`O,5AOO$1rQ!fO1G1iOOQ!0Lf1G1k1G1kO9kQ`O1G3fO@zQ`O1G3fO$1yQ`O1G3fO$2OQ`O1G3fO!DiQ`O1G3fO9uQ!0LrO1G3fOOQ[1G3f1G3fO!EcQ`O1G3UO!&zQMhO1G3RO$2TQ`O1G3ROOQ[1G3S1G3SO!&zQMhO1G3SO$2YQ`O1G3SO$2bQpO'#HQOOQ[1G3U1G3UO!6_QpO'#I}O!EhQ!bO1G3XOOQ[1G3X1G3XOOQ[,5=r,5=rO$2jQMhO,5=tO9kQ`O,5=tO$%dQ`O,5=vO9`Q`O,5=vO!CUQpO,5=vO!C^QMhO,5=vO:dQMhO,5=vO$2xQ`O'#KcO$3TQ`O,5=wOOQ[1G.k1G.kO$3YQ!0LrO1G.kO@zQ`O1G.kO$3eQ`O1G.kO9uQ!0LrO1G.kO$5mQ!fO,5AQO$5zQ`O,5AQO9eQ`O,5AQO$6VQlO,5>PO$6^Q`O,5>POOQ[1G3i1G3iO`QlO1G3iOOQ[1G3o1G3oOOQ[1G3q1G3qO?TQ`O1G3sO$6cQlO1G3uO$:gQlO'#HtOOQ[1G3x1G3xO$:tQ`O'#HzO?YQ`O'#H|OOQ[1G4O1G4OO$:|QlO1G4OO9uQ!0LrO1G4UOOQ[1G4W1G4WOOQ!0Lb'#G_'#G_O9uQ!0LrO1G4YO9uQ!0LrO1G4[O$?TQ`O,5@bO!)[QlO,5;`O9eQ`O,5;`O?YQ`O,5:XO!)[QlO,5:XO!CUQpO,5:XO$?YQ?MtO,5:XOOQO,5;`,5;`O$?dQpO'#IeO$?zQ`O,5@aOOQ!0Lf1G/r1G/rO$@SQpO'#IkO$@^Q`O,5@pOOQ!0Lb1G0y1G0yO#$`QpO,5:XOOQO'#Ig'#IgO$@fQpO,5:qOOQ!0Ln,5:q,5:qO#(ZQ`O1G0ZOOQ!0Lf1G0Z1G0ZO%[QlO1G0ZOOQ!0Lf1G0t1G0tO?YQ`O1G0tO!CUQpO1G0tO!C^QMhO1G0tOOQ!0Lb1G5|1G5|O!ByQ!0LrO1G0^OOQO1G0m1G0mO%[QlO1G0mO$@mQ!0LrO1G0mO$@xQ!0LrO1G0mO!CUQpO1G0^ODWQpO1G0^O$AWQ!0LrO1G0mOOQO1G0^1G0^O$AlQ!0MxO1G0mPOOO-E<[-E<[POOO1G.h1G.hOOOO1G/i1G/iO$AvQ!bO,5<iO$BOQ!fO1G4jOOQO1G4p1G4pO%[QlO,5?OO$BYQ`O1G5zO$BbQ`O1G6YO$BjQ!fO1G6ZO9eQ`O,5?UO$BtQ!0MxO1G6WO%[QlO1G6WO$CUQ!0LrO1G6WO$CgQ`O1G6VO$CgQ`O1G6VO9eQ`O1G6VO$CoQ`O,5?XO9eQ`O,5?XOOQO,5?X,5?XO$DTQ`O,5?XO$+YQ`O,5?XOOQO-E<k-E<kOOQS1G0a1G0aOOQS1G0c1G0cO#.lQ`O1G0cOOQ[7+(e7+(eO!&zQMhO7+(eO%[QlO7+(eO$DcQ`O7+(eO$DnQMhO7+(eO$D|Q!0MzO,5=XO$GXQ!0MzO,5=ZO$IdQ!0MzO,5=XO$KuQ!0MzO,5=ZO$NWQ!0MzO,59uO%!]Q!0MzO,5<kO%$hQ!0MzO,5<mO%&sQ!0MzO,5<{OOQ!0Lf7+&a7+&aO%)UQ!0MxO7+&aO%)xQlO'#IfO%*VQ`O,5@cO%*_Q!fO,5@cOOQ!0Lf1G0P1G0PO%*iQ`O7+&jOOQ!0Lf7+&j7+&jO%*nQ?MtO,5:fO%[QlO7+&zO%*xQ?MtO,5:bO%+VQ?MtO,5:jO%+aQ?MtO,5:lO%+kQMhO'#IiO%+uQ`O,5@hOOQ!0Lh1G0d1G0dOOQO1G1r1G1rOOQO1G1s1G1sO%+}Q!jO,5<ZO!)[QlO,5<YOOQO-E<l-E<lOOQ!0Lf7+'Y7+'YOOOW7+'e7+'eOOOW1G1|1G1|O%,YQ`O1G1|OOQ!0Lf1G2O1G2OOOOO,59o,59oO%,_Q!dO,59oOOOO-E<`-E<`OOQ!0Lh1G/X1G/XO%,fQ!0MxO7+'kOOQ!0Lh,5?^,5?^O%-YQMhO1G2fP%-aQ`O'#IrPOQ!0Lh-E<p-E<pO%-}QMjO,5?aOOQ!0Lh-E<s-E<sO%.pQMjO,5?cOOQ!0Lh-E<u-E<uO%.zQ!dO1G2wO%/RQ!dO'#CrO%/iQMhO'#KSO$$wQlO'#JvOOQ!0Lh1G2_1G2_O%/sQ`O'#IqO%0[Q`O,5@vO%0[Q`O,5@vO%0dQ`O,5@vO%0oQ`O,5@vOOQO1G2a1G2aO%0}QMjO1G2`O$+YQ`O'#K[O!,TQMhO1G2`O%1_Q(CWO'#IsO%1lQ`O,5@wO!&zQMhO,5@wO%1tQ!dO,5@wOOQ!0Lh1G2d1G2dO%4UQ!fO'#CiO%4`Q`O,5=POOQ!0Lb,5<},5<}O%4hQpO,5<}OOQ!0Lb,5=O,5=OOCwQ`O,5<}O%4sQpO,5<}OOQ!0Lb,5=R,5=RO$+YQ`O,5=VOOQO,5?`,5?`OOQO-E<r-E<rOOQ!0Lp1G2h1G2hO#$`QpO,5<}O$$wQlO,5=PO%5RQ`O,5=OO%5^QpO,5=OO!,TQMhO'#IuO%6WQMjO1G2sO!,TQMhO'#IwO%6yQMjO1G2uO%7TQMjO1G5qO%7_QMjO1G5qOOQO,5?e,5?eOOQO-E<w-E<wOOQO1G.{1G.{O!,TQMhO1G5qO!,TQMhO1G5qO!:]QpO,59wO%[QlO,59wOOQ!0Lh,5<j,5<jO%7lQ`O1G2ZO!,TQMhO1G2bO%7qQ!0MxO7+'mOOQ!0Lf7+'m7+'mO!$wQlO7+'mO%8eQ`O,5;`OOQ!0Lb,5?g,5?gOOQ!0Lb-E<y-E<yO%8jQ!dO'#K^O#(ZQ`O7+(eO4UQ!fO7+(eO$DfQ`O7+(eO%8tQ!0MvO'#CiO%9XQ!0MvO,5=SO%9lQ`O,5=SO%9tQ`O,5=SOOQ!0Lb1G5o1G5oOOQ[7+$a7+$aO!ByQ!0LrO7+$aO!CUQpO7+$aO!$wQlO7+&aO%9yQ`O'#JQO%:bQ`O,5APOOQO1G3h1G3hO9kQ`O,5APO%:bQ`O,5APO%:jQ`O,5APOOQO,5?m,5?mOOQO-E=P-E=POOQ!0Lf7+'T7+'TO%:oQ`O7+)QO9uQ!0LrO7+)QO9kQ`O7+)QO@zQ`O7+)QO%:tQ`O7+)QOOQ[7+)Q7+)QOOQ[7+(p7+(pO%:yQ!0MvO7+(mO!&zQMhO7+(mO!E^Q`O7+(nOOQ[7+(n7+(nO!&zQMhO7+(nO%;TQ`O'#KbO%;`Q`O,5=lOOQO,5?i,5?iOOQO-E<{-E<{OOQ[7+(s7+(sO%<rQpO'#HZOOQ[1G3`1G3`O!&zQMhO1G3`O%[QlO1G3`O%<yQ`O1G3`O%=UQMhO1G3`O9uQ!0LrO1G3bO$%dQ`O1G3bO9`Q`O1G3bO!CUQpO1G3bO!C^QMhO1G3bO%=dQ`O'#JPO%=xQ`O,5@}O%>QQpO,5@}OOQ!0Lb1G3c1G3cOOQ[7+$V7+$VO@zQ`O7+$VO9uQ!0LrO7+$VO%>]Q`O7+$VO%[QlO1G6lO%[QlO1G6mO%>bQ!0LrO1G6lO%>lQlO1G3kO%>sQ`O1G3kO%>xQlO1G3kOOQ[7+)T7+)TO9uQ!0LrO7+)_O`QlO7+)aOOQ['#Kh'#KhOOQ['#JS'#JSO%?PQlO,5>`OOQ[,5>`,5>`O%[QlO'#HuO%?^Q`O'#HwOOQ[,5>f,5>fO9eQ`O,5>fOOQ[,5>h,5>hOOQ[7+)j7+)jOOQ[7+)p7+)pOOQ[7+)t7+)tOOQ[7+)v7+)vO%?cQpO1G5|O%?}Q?MtO1G0zO%@XQ`O1G0zOOQO1G/s1G/sO%@dQ?MtO1G/sO?YQ`O1G/sO!)[QlO'#DmOOQO,5?P,5?POOQO-E<c-E<cOOQO,5?V,5?VOOQO-E<i-E<iO!CUQpO1G/sOOQO-E<e-E<eOOQ!0Ln1G0]1G0]OOQ!0Lf7+%u7+%uO#(ZQ`O7+%uOOQ!0Lf7+&`7+&`O?YQ`O7+&`O!CUQpO7+&`OOQO7+%x7+%xO$AlQ!0MxO7+&XOOQO7+&X7+&XO%[QlO7+&XO%@nQ!0LrO7+&XO!ByQ!0LrO7+%xO!CUQpO7+%xO%@yQ!0LrO7+&XO%AXQ!0MxO7++rO%[QlO7++rO%AiQ`O7++qO%AiQ`O7++qOOQO1G4s1G4sO9eQ`O1G4sO%AqQ`O1G4sOOQS7+%}7+%}O#(ZQ`O<<LPO4UQ!fO<<LPO%BPQ`O<<LPOOQ[<<LP<<LPO!&zQMhO<<LPO%[QlO<<LPO%BXQ`O<<LPO%BdQ!0MzO,5?aO%DoQ!0MzO,5?cO%FzQ!0MzO1G2`O%I]Q!0MzO1G2sO%KhQ!0MzO1G2uO%MsQ!fO,5?QO%[QlO,5?QOOQO-E<d-E<dO%M}Q`O1G5}OOQ!0Lf<<JU<<JUO%NVQ?MtO1G0uO&!^Q?MtO1G1PO&!eQ?MtO1G1PO&$fQ?MtO1G1PO&$mQ?MtO1G1PO&&nQ?MtO1G1PO&(oQ?MtO1G1PO&(vQ?MtO1G1PO&(}Q?MtO1G1PO&+OQ?MtO1G1PO&+VQ?MtO1G1PO&+^Q!0MxO<<JfO&-UQ?MtO1G1PO&.RQ?MvO1G1PO&/UQ?MvO'#JlO&1[Q?MtO1G1cO&1iQ?MtO1G0UO&1sQMjO,5?TOOQO-E<g-E<gO!)[QlO'#FqOOQO'#KZ'#KZOOQO1G1u1G1uO&1}Q`O1G1tO&2SQ?MtO,5?[OOOW7+'h7+'hOOOO1G/Z1G/ZO&2^Q!dO1G4xOOQ!0Lh7+(Q7+(QP!&zQMhO,5?^O!,TQMhO7+(cO&2eQ`O,5?]O9eQ`O,5?]O$+YQ`O,5?]OOQO-E<o-E<oO&2sQ`O1G6bO&2sQ`O1G6bO&2{Q`O1G6bO&3WQMjO7+'zO&3hQ!dO,5?_O&3rQ`O,5?_O!&zQMhO,5?_OOQO-E<q-E<qO&3wQ!dO1G6cO&4RQ`O1G6cO&4ZQ`O1G2kO!&zQMhO1G2kOOQ!0Lb1G2i1G2iOOQ!0Lb1G2j1G2jO%4hQpO1G2iO!CUQpO1G2iOCwQ`O1G2iOOQ!0Lb1G2q1G2qO&4`QpO1G2iO&4nQ`O1G2kO$+YQ`O1G2jOCwQ`O1G2jO$$wQlO1G2kO&4vQ`O1G2jO&5jQMjO,5?aOOQ!0Lh-E<t-E<tO&6]QMjO,5?cOOQ!0Lh-E<v-E<vO!,TQMhO7++]O&6gQMjO7++]O&6qQMjO7++]OOQ!0Lh1G/c1G/cO&7OQ`O1G/cOOQ!0Lh7+'u7+'uO&7TQMjO7+'|O&7eQ!0MxO<<KXOOQ!0Lf<<KX<<KXO&8XQ`O1G0zO!&zQMhO'#IzO&8^Q`O,5@xO&:`Q!fO<<LPO!&zQMhO1G2nO&:gQ!0LrO1G2nOOQ[<<G{<<G{O!ByQ!0LrO<<G{O&:xQ!0MxO<<I{OOQ!0Lf<<I{<<I{OOQO,5?l,5?lO&;lQ`O,5?lO&;qQ`O,5?lOOQO-E=O-E=OO&<PQ`O1G6kO&<PQ`O1G6kO9kQ`O1G6kO@zQ`O<<LlOOQ[<<Ll<<LlO&<XQ`O<<LlO9uQ!0LrO<<LlO9kQ`O<<LlOOQ[<<LX<<LXO%:yQ!0MvO<<LXOOQ[<<LY<<LYO!E^Q`O<<LYO&<^QpO'#I|O&<iQ`O,5@|O!)[QlO,5@|OOQ[1G3W1G3WOOQO'#JO'#JOO9uQ!0LrO'#JOO&<qQpO,5=uOOQ[,5=u,5=uO&<xQpO'#EgO&=PQpO'#GeO&=UQ`O7+(zO&=ZQ`O7+(zOOQ[7+(z7+(zO!&zQMhO7+(zO%[QlO7+(zO&=cQ`O7+(zOOQ[7+(|7+(|O9uQ!0LrO7+(|O$%dQ`O7+(|O9`Q`O7+(|O!CUQpO7+(|O&=nQ`O,5?kOOQO-E<}-E<}OOQO'#H^'#H^O&=yQ`O1G6iO9uQ!0LrO<<GqOOQ[<<Gq<<GqO@zQ`O<<GqO&>RQ`O7+,WO&>WQ`O7+,XO%[QlO7+,WO%[QlO7+,XOOQ[7+)V7+)VO&>]Q`O7+)VO&>bQlO7+)VO&>iQ`O7+)VOOQ[<<Ly<<LyOOQ[<<L{<<L{OOQ[-E=Q-E=QOOQ[1G3z1G3zO&>nQ`O,5>aOOQ[,5>c,5>cO&>sQ`O1G4QO9eQ`O7+&fO!)[QlO7+&fOOQO7+%_7+%_O&>xQ?MtO1G6ZO?YQ`O7+%_OOQ!0Lf<<Ia<<IaOOQ!0Lf<<Iz<<IzO?YQ`O<<IzOOQO<<Is<<IsO$AlQ!0MxO<<IsO%[QlO<<IsOOQO<<Id<<IdO!ByQ!0LrO<<IdO&?SQ!0LrO<<IsO&?_Q!0MxO<= ^O&?oQ`O<= ]OOQO7+*_7+*_O9eQ`O7+*_OOQ[ANAkANAkO&?wQ!fOANAkO!&zQMhOANAkO#(ZQ`OANAkO4UQ!fOANAkO&@OQ`OANAkO%[QlOANAkO&@WQ!0MzO7+'zO&BiQ!0MzO,5?aO&DtQ!0MzO,5?cO&GPQ!0MzO7+'|O&IbQ!fO1G4lO&IlQ?MtO7+&aO&KpQ?MvO,5=XO&MwQ?MvO,5=ZO&NXQ?MvO,5=XO&NiQ?MvO,5=ZO&NyQ?MvO,59uO'#PQ?MvO,5<kO'%SQ?MvO,5<mO''hQ?MvO,5<{O')^Q?MtO7+'kO')kQ?MtO7+'mO')xQ`O,5<]OOQO7+'`7+'`OOQ!0Lh7+*d7+*dO')}QMjO<<K}OOQO1G4w1G4wO'*UQ`O1G4wO'*aQ`O1G4wO'*oQ`O7++|O'*oQ`O7++|O!&zQMhO1G4yO'*wQ!dO1G4yO'+RQ`O7++}O'+ZQ`O7+(VO'+fQ!dO7+(VOOQ!0Lb7+(T7+(TOOQ!0Lb7+(U7+(UO!CUQpO7+(TOCwQ`O7+(TO'+pQ`O7+(VO!&zQMhO7+(VO$+YQ`O7+(UO'+uQ`O7+(VOCwQ`O7+(UO'+}QMjO<<NwO!,TQMhO<<NwOOQ!0Lh7+$}7+$}O',XQ!dO,5?fOOQO-E<x-E<xO',cQ!0MvO7+(YO!&zQMhO7+(YOOQ[AN=gAN=gO9kQ`O1G5WOOQO1G5W1G5WO',sQ`O1G5WO',xQ`O7+,VO',xQ`O7+,VO9uQ!0LrOANBWO@zQ`OANBWOOQ[ANBWANBWO'-QQ`OANBWOOQ[ANAsANAsOOQ[ANAtANAtO'-VQ`O,5?hOOQO-E<z-E<zO'-bQ?MtO1G6hOOQO,5?j,5?jOOQO-E<|-E<|OOQ[1G3a1G3aO'-lQ`O,5=POOQ[<<Lf<<LfO!&zQMhO<<LfO&=UQ`O<<LfO'-qQ`O<<LfO%[QlO<<LfOOQ[<<Lh<<LhO9uQ!0LrO<<LhO$%dQ`O<<LhO9`Q`O<<LhO'-yQpO1G5VO'.UQ`O7+,TOOQ[AN=]AN=]O9uQ!0LrOAN=]OOQ[<= r<= rOOQ[<= s<= sO'.^Q`O<= rO'.cQ`O<= sOOQ[<<Lq<<LqO'.hQ`O<<LqO'.mQlO<<LqOOQ[1G3{1G3{O?YQ`O7+)lO'.tQ`O<<JQO'/PQ?MtO<<JQOOQO<<Hy<<HyOOQ!0LfAN?fAN?fOOQOAN?_AN?_O$AlQ!0MxOAN?_OOQOAN?OAN?OO%[QlOAN?_OOQO<<My<<MyOOQ[G27VG27VO!&zQMhOG27VO#(ZQ`OG27VO'/ZQ!fOG27VO4UQ!fOG27VO'/bQ`OG27VO'/jQ?MtO<<JfO'/wQ?MvO1G2`O'1mQ?MvO,5?aO'3pQ?MvO,5?cO'5sQ?MvO1G2sO'7vQ?MvO1G2uO'9yQ?MtO<<KXO':WQ?MtO<<I{OOQO1G1w1G1wO!,TQMhOANAiOOQO7+*c7+*cO':eQ`O7+*cO':pQ`O<= hO':xQ!dO7+*eOOQ!0Lb<<Kq<<KqO$+YQ`O<<KqOCwQ`O<<KqO';SQ`O<<KqO!&zQMhO<<KqOOQ!0Lb<<Ko<<KoO!CUQpO<<KoO';_Q!dO<<KqOOQ!0Lb<<Kp<<KpO';iQ`O<<KqO!&zQMhO<<KqO$+YQ`O<<KpO';nQMjOANDcO';xQ!0MvO<<KtOOQO7+*r7+*rO9kQ`O7+*rO'<YQ`O<= qOOQ[G27rG27rO9uQ!0LrOG27rO@zQ`OG27rO!)[QlO1G5SO'<bQ`O7+,SO'<jQ`O1G2kO&=UQ`OANBQOOQ[ANBQANBQO!&zQMhOANBQO'<oQ`OANBQOOQ[ANBSANBSO9uQ!0LrOANBSO$%dQ`OANBSOOQO'#H_'#H_OOQO7+*q7+*qOOQ[G22wG22wOOQ[ANE^ANE^OOQ[ANE_ANE_OOQ[ANB]ANB]O'<wQ`OANB]OOQ[<<MW<<MWO!)[QlOAN?lOOQOG24yG24yO$AlQ!0MxOG24yO#(ZQ`OLD,qOOQ[LD,qLD,qO!&zQMhOLD,qO'<|Q!fOLD,qO'=TQ?MvO7+'zO'>yQ?MvO,5?aO'@|Q?MvO,5?cO'CPQ?MvO7+'|O'DuQMjOG27TOOQO<<M}<<M}OOQ!0LbANA]ANA]O$+YQ`OANA]OCwQ`OANA]O'EVQ!dOANA]OOQ!0LbANAZANAZO'E^Q`OANA]O!&zQMhOANA]O'EiQ!dOANA]OOQ!0LbANA[ANA[OOQO<<N^<<N^OOQ[LD-^LD-^O9uQ!0LrOLD-^O'EsQ?MtO7+*nOOQO'#Gf'#GfOOQ[G27lG27lO&=UQ`OG27lO!&zQMhOG27lOOQ[G27nG27nO9uQ!0LrOG27nOOQ[G27wG27wO'E}Q?MtOG25WOOQOLD*eLD*eOOQ[!$(!]!$(!]O#(ZQ`O!$(!]O!&zQMhO!$(!]O'FXQ!0MzOG27TOOQ!0LbG26wG26wO$+YQ`OG26wO'HjQ`OG26wOCwQ`OG26wO'HuQ!dOG26wO!&zQMhOG26wOOQ[!$(!x!$(!xOOQ[LD-WLD-WO&=UQ`OLD-WOOQ[LD-YLD-YOOQ[!)9Ew!)9EwO#(ZQ`O!)9EwOOQ!0LbLD,cLD,cO$+YQ`OLD,cOCwQ`OLD,cO'H|Q`OLD,cO'IXQ!dOLD,cOOQ[!$(!r!$(!rOOQ[!.K;c!.K;cO'I`Q?MvOG27TOOQ!0Lb!$( }!$( }O$+YQ`O!$( }OCwQ`O!$( }O'KUQ`O!$( }OOQ!0Lb!)9Ei!)9EiO$+YQ`O!)9EiOCwQ`O!)9EiOOQ!0Lb!.K;T!.K;TO$+YQ`O!.K;TOOQ!0Lb!4/0o!4/0oO!)[QlO'#DzO1PQ`O'#EXO'KaQ!fO'#JrO'KhQ!L^O'#DvO'KoQlO'#EOO'KvQ!fO'#CiO'N^Q!fO'#CiO!)[QlO'#EQO'NnQlO,5;ZO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO'#IpO(!qQ`O,5<iO!)[QlO,5;eO(!yQMhO,5;eO($dQMhO,5;eO!)[QlO,5;wO!&zQMhO'#GmO(!yQMhO'#GmO!&zQMhO'#GoO(!yQMhO'#GoO1SQ`O'#DZO1SQ`O'#DZO!&zQMhO'#GPO(!yQMhO'#GPO!&zQMhO'#GRO(!yQMhO'#GRO!&zQMhO'#GaO(!yQMhO'#GaO!)[QlO,5:jO($kQpO'#D_O($uQpO'#JvO!)[QlO,5@oO'NnQlO1G0uO(%PQ?MtO'#CiO!)[QlO1G2PO!&zQMhO'#IuO(!yQMhO'#IuO!&zQMhO'#IwO(!yQMhO'#IwO(%ZQ!dO'#CrO!&zQMhO,5<tO(!yQMhO,5<tO'NnQlO1G2RO!)[QlO7+&zO!&zQMhO1G2`O(!yQMhO1G2`O!&zQMhO'#IuO(!yQMhO'#IuO!&zQMhO'#IwO(!yQMhO'#IwO!&zQMhO1G2bO(!yQMhO1G2bO'NnQlO7+'mO'NnQlO7+&aO!&zQMhOANAiO(!yQMhOANAiO(%nQ`O'#EoO(%sQ`O'#EoO(%{Q`O'#F]O(&QQ`O'#EyO(&VQ`O'#KTO(&bQ`O'#KRO(&mQ`O,5;ZO(&rQMjO,5<eO(&yQ`O'#GYO('OQ`O'#GYO('TQ`O,5<eO(']Q`O,5<gO('eQ`O,5;ZO('mQ?MtO1G1`O('tQ`O,5<tO('yQ`O,5<tO((OQ`O,5<vO((TQ`O,5<vO((YQ`O1G2RO((_Q`O1G0uO((dQMjO<<K}O((kQMjO<<K}O((rQMhO'#F|O9`Q`O'#F{OAuQ`O'#EnO!)[QlO,5;tO!3oQ`O'#GYO!3oQ`O'#GYO!3oQ`O'#G[O!3oQ`O'#G[O!,TQMhO7+(cO!,TQMhO7+(cO%.zQ!dO1G2wO%.zQ!dO1G2wO!&zQMhO,5=]O!&zQMhO,5=]",
        stateData: "()x~O'|OS'}OSTOS(ORQ~OPYOQYOSfOY!VOaqOdzOeyOl!POpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_XO!iuO!lZO!oYO!pYO!qYO!svO!uwO!xxO!|]O$W|O$niO%h}O%j!QO%l!OO%m!OO%n!OO%q!RO%s!SO%v!TO%w!TO%y!UO&W!WO&^!XO&`!YO&b!ZO&d![O&g!]O&m!^O&s!_O&u!`O&w!aO&y!bO&{!cO(TSO(VTO(YUO(aVO(o[O~OWtO~P`OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(T!dO(VTO(YUO(aVO(o[O~Oa!wOs!nO!S!oO!b!yO!c!vO!d!vO!|<VO#T!pO#U!pO#V!xO#W!pO#X!pO#[!zO#]!zO(U!lO(VTO(YUO(e!mO(o!sO~O(O!{O~OP]XR]X[]Xa]Xj]Xr]X!Q]X!S]X!]]X!l]X!p]X#R]X#S]X#`]X#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X'z]X(a]X(r]X(y]X(z]X~O!g%RX~P(qO_!}O(V#PO(W!}O(X#PO~O_#QO(X#PO(Y#PO(Z#QO~Ox#SO!U#TO(b#TO(c#VO~OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(T<ZO(VTO(YUO(aVO(o[O~O![#ZO!]#WO!Y(hP!Y(vP~P+}O!^#cO~P`OPYOQYOSfOd!jOe!iOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(VTO(YUO(aVO(o[O~Op#mO![#iO!|]O#i#lO#j#iO(T<[O!k(sP~P.iO!l#oO(T#nO~O!x#sO!|]O%h#tO~O#k#uO~O!g#vO#k#uO~OP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!]$_O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO#z$WO#{$XO(aVO(r$YO(y#|O(z#}O~Oa(fX'z(fX'w(fX!k(fX!Y(fX!_(fX%i(fX!g(fX~P1qO#S$dO#`$eO$Q$eOP(gXR(gX[(gXj(gXr(gX!Q(gX!S(gX!](gX!l(gX!p(gX#R(gX#n(gX#o(gX#p(gX#q(gX#r(gX#s(gX#t(gX#u(gX#v(gX#x(gX#z(gX#{(gX(a(gX(r(gX(y(gX(z(gX!_(gX%i(gX~Oa(gX'z(gX'w(gX!Y(gX!k(gXv(gX!g(gX~P4UO#`$eO~O$]$hO$_$gO$f$mO~OSfO!_$nO$i$oO$k$qO~Oh%VOj%dOk%dOp%WOr%XOs$tOt$tOz%YO|%ZO!O%]O!S${O!_$|O!i%bO!l$xO#j%cO$W%`O$t%^O$v%_O$y%aO(T$sO(VTO(YUO(a$uO(y$}O(z%POg(^P~Ol%[O~P7eO!l%eO~O!S%hO!_%iO(T%gO~O!g%mO~Oa%nO'z%nO~O!Q%rO~P%[O(U!lO~P%[O%n%vO~P%[Oh%VO!l%eO(T%gO(U!lO~Oe%}O!l%eO(T%gO~Oj$RO~O!_&PO(T%gO(U!lO(VTO(YUO`)WP~O!Q&SO!l&RO%j&VO&T&WO~P;SO!x#sO~O%s&YO!S)SX!_)SX(T)SX~O(T&ZO~Ol!PO!u&`O%j!QO%l!OO%m!OO%n!OO%q!RO%s!SO%v!TO%w!TO~Od&eOe&dO!x&bO%h&cO%{&aO~P<bOd&hOeyOl!PO!_&gO!u&`O!xxO!|]O%h}O%l!OO%m!OO%n!OO%q!RO%s!SO%v!TO%w!TO%y!UO~Ob&kO#`&nO%j&iO(U!lO~P=gO!l&oO!u&sO~O!l#oO~O!_XO~Oa%nO'x&{O'z%nO~Oa%nO'x'OO'z%nO~Oa%nO'x'QO'z%nO~O'w]X!Y]Xv]X!k]X&[]X!_]X%i]X!g]X~P(qO!b'_O!c'WO!d'WO(U!lO(VTO(YUO~Os'UO!S'TO!['XO(e'SO!^(iP!^(xP~P@nOn'bO!_'`O(T%gO~Oe'gO!l%eO(T%gO~O!Q&SO!l&RO~Os!nO!S!oO!|<VO#T!pO#U!pO#W!pO#X!pO(U!lO(VTO(YUO(e!mO(o!sO~O!b'mO!c'lO!d'lO#V!pO#['nO#]'nO~PBYOa%nOh%VO!g#vO!l%eO'z%nO(r'pO~O!p'tO#`'rO~PChOs!nO!S!oO(VTO(YUO(e!mO(o!sO~O!_XOs(mX!S(mX!b(mX!c(mX!d(mX!|(mX#T(mX#U(mX#V(mX#W(mX#X(mX#[(mX#](mX(U(mX(V(mX(Y(mX(e(mX(o(mX~O!c'lO!d'lO(U!lO~PDWO(P'xO(Q'xO(R'zO~O_!}O(V'|O(W!}O(X'|O~O_#QO(X'|O(Y'|O(Z#QO~Ov(OO~P%[Ox#SO!U#TO(b#TO(c(RO~O![(TO!Y'WX!Y'^X!]'WX!]'^X~P+}O!](VO!Y(hX~OP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!](VO!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO#z$WO#{$XO(aVO(r$YO(y#|O(z#}O~O!Y(hX~PHRO!Y([O~O!Y(uX!](uX!g(uX!k(uX(r(uX~O#`(uX#k#dX!^(uX~PJUO#`(]O!Y(wX!](wX~O!](^O!Y(vX~O!Y(aO~O#`$eO~PJUO!^(bO~P`OR#zO!Q#yO!S#{O!l#xO(aVOP!na[!naj!nar!na!]!na!p!na#R!na#n!na#o!na#p!na#q!na#r!na#s!na#t!na#u!na#v!na#x!na#z!na#{!na(r!na(y!na(z!na~Oa!na'z!na'w!na!Y!na!k!nav!na!_!na%i!na!g!na~PKlO!k(cO~O!g#vO#`(dO(r'pO!](tXa(tX'z(tX~O!k(tX~PNXO!S%hO!_%iO!|]O#i(iO#j(hO(T%gO~O!](jO!k(sX~O!k(lO~O!S%hO!_%iO#j(hO(T%gO~OP(gXR(gX[(gXj(gXr(gX!Q(gX!S(gX!](gX!l(gX!p(gX#R(gX#n(gX#o(gX#p(gX#q(gX#r(gX#s(gX#t(gX#u(gX#v(gX#x(gX#z(gX#{(gX(a(gX(r(gX(y(gX(z(gX~O!g#vO!k(gX~P! uOR(nO!Q(mO!l#xO#S$dO!|!{a!S!{a~O!x!{a%h!{a!_!{a#i!{a#j!{a(T!{a~P!#vO!x(rO~OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_XO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(T!dO(VTO(YUO(aVO(o[O~Oh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O<sO!S${O!_$|O!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(T(vO(VTO(YUO(a$uO(y$}O(z%PO~O#k(xO~O![(zO!k(kP~P%[O(e(|O(o[O~O!S)OO!l#xO(e(|O(o[O~OP<UOQ<UOSfOd>ROe!iOpkOr<UOskOtkOzkO|<UO!O<UO!SWO!WkO!XkO!_!eO!i<XO!lZO!o<UO!p<UO!q<UO!s<YO!u<]O!x!hO$W!kO$n>PO(T)]O(VTO(YUO(aVO(o[O~O!]$_Oa$qa'z$qa'w$qa!k$qa!Y$qa!_$qa%i$qa!g$qa~Ol)dO~P!&zOh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O%]O!S${O!_$|O!i%bO!l$xO#j%cO$W%`O$t%^O$v%_O$y%aO(T(vO(VTO(YUO(a$uO(y$}O(z%PO~Og(pP~P!,TO!Q)iO!g)hO!_$^X$Z$^X$]$^X$_$^X$f$^X~O!g)hO!_({X$Z({X$]({X$_({X$f({X~O!Q)iO~P!.^O!Q)iO!_({X$Z({X$]({X$_({X$f({X~O!_)kO$Z)oO$])jO$_)jO$f)pO~O![)sO~P!)[O$]$hO$_$gO$f)wO~On$zX!Q$zX#S$zX'y$zX(y$zX(z$zX~OgmXg$zXnmX!]mX#`mX~P!0SOx)yO(b)zO(c)|O~On*VO!Q*OO'y*PO(y$}O(z%PO~Og)}O~P!1WOg*WO~Oh%VOr%XOs$tOt$tOz%YO|%ZO!O<sO!S*YO!_*ZO!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(VTO(YUO(a$uO(y$}O(z%PO~Op*`O![*^O(T*XO!k)OP~P!1uO#k*aO~O!l*bO~Oh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O<sO!S${O!_$|O!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(T*dO(VTO(YUO(a$uO(y$}O(z%PO~O![*gO!Y)PP~P!3tOr*sOs!nO!S*iO!b*qO!c*kO!d*kO!l*bO#[*rO%`*mO(U!lO(VTO(YUO(e!mO~O!^*pO~P!5iO#S$dOn(`X!Q(`X'y(`X(y(`X(z(`X!](`X#`(`X~Og(`X$O(`X~P!6kOn*xO#`*wOg(_X!](_X~O!]*yOg(^X~Oj%dOk%dOl%dO(T&ZOg(^P~Os*|O~Og)}O(T&ZO~O!l+SO~O(T(vO~Op+WO!S%hO![#iO!_%iO!|]O#i#lO#j#iO(T%gO!k(sP~O!g#vO#k+XO~O!S%hO![+ZO!](^O!_%iO(T%gO!Y(vP~Os'[O!S+]O![+[O(VTO(YUO(e(|O~O!^(xP~P!9|O!]+^Oa)TX'z)TX~OP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO#z$WO#{$XO(aVO(r$YO(y#|O(z#}O~Oa!ja!]!ja'z!ja'w!ja!Y!ja!k!jav!ja!_!ja%i!ja!g!ja~P!:tOR#zO!Q#yO!S#{O!l#xO(aVOP!ra[!raj!rar!ra!]!ra!p!ra#R!ra#n!ra#o!ra#p!ra#q!ra#r!ra#s!ra#t!ra#u!ra#v!ra#x!ra#z!ra#{!ra(r!ra(y!ra(z!ra~Oa!ra'z!ra'w!ra!Y!ra!k!rav!ra!_!ra%i!ra!g!ra~P!=[OR#zO!Q#yO!S#{O!l#xO(aVOP!ta[!taj!tar!ta!]!ta!p!ta#R!ta#n!ta#o!ta#p!ta#q!ta#r!ta#s!ta#t!ta#u!ta#v!ta#x!ta#z!ta#{!ta(r!ta(y!ta(z!ta~Oa!ta'z!ta'w!ta!Y!ta!k!tav!ta!_!ta%i!ta!g!ta~P!?rOh%VOn+gO!_'`O%i+fO~O!g+iOa(]X!_(]X'z(]X!](]X~Oa%nO!_XO'z%nO~Oh%VO!l%eO~Oh%VO!l%eO(T%gO~O!g#vO#k(xO~Ob+tO%j+uO(T+qO(VTO(YUO!^)XP~O!]+vO`)WX~O[+zO~O`+{O~O!_&PO(T%gO(U!lO`)WP~O%j,OO~P;SOh%VO#`,SO~Oh%VOn,VO!_$|O~O!_,XO~O!Q,ZO!_XO~O%n%vO~O!x,`O~Oe,eO~Ob,fO(T#nO(VTO(YUO!^)VP~Oe%}O~O%j!QO(T&ZO~P=gO[,kO`,jO~OPYOQYOSfOdzOeyOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!iuO!lZO!oYO!pYO!qYO!svO!xxO!|]O$niO%h}O(VTO(YUO(aVO(o[O~O!_!eO!u!gO$W!kO(T!dO~P!FyO`,jOa%nO'z%nO~OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!x!hO$W!kO$niO(T!dO(VTO(YUO(aVO(o[O~Oa,pOl!OO!uwO%l!OO%m!OO%n!OO~P!IcO!l&oO~O&^,vO~O!_,xO~O&o,zO&q,{OP&laQ&laS&laY&laa&lad&lae&lal&lap&lar&las&lat&laz&la|&la!O&la!S&la!W&la!X&la!_&la!i&la!l&la!o&la!p&la!q&la!s&la!u&la!x&la!|&la$W&la$n&la%h&la%j&la%l&la%m&la%n&la%q&la%s&la%v&la%w&la%y&la&W&la&^&la&`&la&b&la&d&la&g&la&m&la&s&la&u&la&w&la&y&la&{&la'w&la(T&la(V&la(Y&la(a&la(o&la!^&la&e&lab&la&j&la~O(T-QO~Oh!eX!]!RX!^!RX!g!RX!g!eX!l!eX#`!RX~O!]!eX!^!eX~P#!iO!g-VO#`-UOh(jX!]#hX!^#hX!g(jX!l(jX~O!](jX!^(jX~P##[Oh%VO!g-XO!l%eO!]!aX!^!aX~Os!nO!S!oO(VTO(YUO(e!mO~OP<UOQ<UOSfOd>ROe!iOpkOr<UOskOtkOzkO|<UO!O<UO!SWO!WkO!XkO!_!eO!i<XO!lZO!o<UO!p<UO!q<UO!s<YO!u<]O!x!hO$W!kO$n>PO(VTO(YUO(aVO(o[O~O(T=QO~P#$qO!]-]O!^(iX~O!^-_O~O!g-VO#`-UO!]#hX!^#hX~O!]-`O!^(xX~O!^-bO~O!c-cO!d-cO(U!lO~P#$`O!^-fO~P'_On-iO!_'`O~O!Y-nO~Os!{a!b!{a!c!{a!d!{a#T!{a#U!{a#V!{a#W!{a#X!{a#[!{a#]!{a(U!{a(V!{a(Y!{a(e!{a(o!{a~P!#vO!p-sO#`-qO~PChO!c-uO!d-uO(U!lO~PDWOa%nO#`-qO'z%nO~Oa%nO!g#vO#`-qO'z%nO~Oa%nO!g#vO!p-sO#`-qO'z%nO(r'pO~O(P'xO(Q'xO(R-zO~Ov-{O~O!Y'Wa!]'Wa~P!:tO![.PO!Y'WX!]'WX~P%[O!](VO!Y(ha~O!Y(ha~PHRO!](^O!Y(va~O!S%hO![.TO!_%iO(T%gO!Y'^X!]'^X~O#`.VO!](ta!k(taa(ta'z(ta~O!g#vO~P#,wO!](jO!k(sa~O!S%hO!_%iO#j.ZO(T%gO~Op.`O!S%hO![.]O!_%iO!|]O#i._O#j.]O(T%gO!]'aX!k'aX~OR.dO!l#xO~Oh%VOn.gO!_'`O%i.fO~Oa#ci!]#ci'z#ci'w#ci!Y#ci!k#civ#ci!_#ci%i#ci!g#ci~P!:tOn>]O!Q*OO'y*PO(y$}O(z%PO~O#k#_aa#_a#`#_a'z#_a!]#_a!k#_a!_#_a!Y#_a~P#/sO#k(`XP(`XR(`X[(`Xa(`Xj(`Xr(`X!S(`X!l(`X!p(`X#R(`X#n(`X#o(`X#p(`X#q(`X#r(`X#s(`X#t(`X#u(`X#v(`X#x(`X#z(`X#{(`X'z(`X(a(`X(r(`X!k(`X!Y(`X'w(`Xv(`X!_(`X%i(`X!g(`X~P!6kO!].tO!k(kX~P!:tO!k.wO~O!Y.yO~OP$[OR#zO!Q#yO!S#{O!l#xO!p$[O(aVO[#mia#mij#mir#mi!]#mi#R#mi#o#mi#p#mi#q#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi'z#mi(r#mi(y#mi(z#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#n#mi~P#3cO#n$OO~P#3cOP$[OR#zOr$aO!Q#yO!S#{O!l#xO!p$[O#n$OO#o$PO#p$PO#q$PO(aVO[#mia#mij#mi!]#mi#R#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi'z#mi(r#mi(y#mi(z#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#r#mi~P#6QO#r$QO~P#6QOP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO(aVOa#mi!]#mi#x#mi#z#mi#{#mi'z#mi(r#mi(y#mi(z#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#v#mi~P#8oOP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO(aVO(z#}Oa#mi!]#mi#z#mi#{#mi'z#mi(r#mi(y#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#x$UO~P#;VO#x#mi~P#;VO#v$SO~P#8oOP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO(aVO(y#|O(z#}Oa#mi!]#mi#{#mi'z#mi(r#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#z#mi~P#={O#z$WO~P#={OP]XR]X[]Xj]Xr]X!Q]X!S]X!l]X!p]X#R]X#S]X#`]X#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X(a]X(r]X(y]X(z]X!]]X!^]X~O$O]X~P#@jOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO#v<cO#x<eO#z<gO#{<hO(aVO(r$YO(y#|O(z#}O~O$O.{O~P#BwO#S$dO#`<nO$Q<nO$O(gX!^(gX~P! uOa'da!]'da'z'da'w'da!k'da!Y'dav'da!_'da%i'da!g'da~P!:tO[#mia#mij#mir#mi!]#mi#R#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi'z#mi(r#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~OP$[OR#zO!Q#yO!S#{O!l#xO!p$[O#n$OO#o$PO#p$PO#q$PO(aVO(y#mi(z#mi~P#EyOn>]O!Q*OO'y*PO(y$}O(z%POP#miR#mi!S#mi!l#mi!p#mi#n#mi#o#mi#p#mi#q#mi(a#mi~P#EyO!]/POg(pX~P!1WOg/RO~Oa$Pi!]$Pi'z$Pi'w$Pi!Y$Pi!k$Piv$Pi!_$Pi%i$Pi!g$Pi~P!:tO$]/SO$_/SO~O$]/TO$_/TO~O!g)hO#`/UO!_$cX$Z$cX$]$cX$_$cX$f$cX~O![/VO~O!_)kO$Z/XO$])jO$_)jO$f/YO~O!]<iO!^(fX~P#BwO!^/ZO~O!g)hO$f({X~O$f/]O~Ov/^O~P!&zOx)yO(b)zO(c/aO~O!S/dO~O(y$}On%aa!Q%aa'y%aa(z%aa!]%aa#`%aa~Og%aa$O%aa~P#L{O(z%POn%ca!Q%ca'y%ca(y%ca!]%ca#`%ca~Og%ca$O%ca~P#MnO!]fX!gfX!kfX!k$zX(rfX~P!0SOp%WO![/mO!](^O(T/lO!Y(vP!Y)PP~P!1uOr*sO!b*qO!c*kO!d*kO!l*bO#[*rO%`*mO(U!lO(VTO(YUO~Os<}O!S/nO![+[O!^*pO(e<|O!^(xP~P$ [O!k/oO~P#/sO!]/pO!g#vO(r'pO!k)OX~O!k/uO~OnoX!QoX'yoX(yoX(zoX~O!g#vO!koX~P$#OOp/wO!S%hO![*^O!_%iO(T%gO!k)OP~O#k/xO~O!Y$zX!]$zX!g%RX~P!0SO!]/yO!Y)PX~P#/sO!g/{O~O!Y/}O~OpkO(T0OO~P.iOh%VOr0TO!g#vO!l%eO(r'pO~O!g+iO~Oa%nO!]0XO'z%nO~O!^0ZO~P!5iO!c0[O!d0[O(U!lO~P#$`Os!nO!S0]O(VTO(YUO(e!mO~O#[0_O~Og%aa!]%aa#`%aa$O%aa~P!1WOg%ca!]%ca#`%ca$O%ca~P!1WOj%dOk%dOl%dO(T&ZOg'mX!]'mX~O!]*yOg(^a~Og0hO~On0jO#`0iOg(_a!](_a~OR0kO!Q0kO!S0lO#S$dOn}a'y}a(y}a(z}a!]}a#`}a~Og}a$O}a~P$(cO!Q*OO'y*POn$sa(y$sa(z$sa!]$sa#`$sa~Og$sa$O$sa~P$)_O!Q*OO'y*POn$ua(y$ua(z$ua!]$ua#`$ua~Og$ua$O$ua~P$*QO#k0oO~Og%Ta!]%Ta#`%Ta$O%Ta~P!1WO!g#vO~O#k0rO~O!]+^Oa)Ta'z)Ta~OR#zO!Q#yO!S#{O!l#xO(aVOP!ri[!rij!rir!ri!]!ri!p!ri#R!ri#n!ri#o!ri#p!ri#q!ri#r!ri#s!ri#t!ri#u!ri#v!ri#x!ri#z!ri#{!ri(r!ri(y!ri(z!ri~Oa!ri'z!ri'w!ri!Y!ri!k!riv!ri!_!ri%i!ri!g!ri~P$+oOh%VOr%XOs$tOt$tOz%YO|%ZO!O<sO!S${O!_$|O!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(VTO(YUO(a$uO(y$}O(z%PO~Op0{O%]0|O(T0zO~P$.VO!g+iOa(]a!_(]a'z(]a!](]a~O#k1SO~O[]X!]fX!^fX~O!]1TO!^)XX~O!^1VO~O[1WO~Ob1YO(T+qO(VTO(YUO~O!_&PO(T%gO`'uX!]'uX~O!]+vO`)Wa~O!k1]O~P!:tO[1`O~O`1aO~O#`1fO~On1iO!_$|O~O(e(|O!^)UP~Oh%VOn1rO!_1oO%i1qO~O[1|O!]1zO!^)VX~O!^1}O~O`2POa%nO'z%nO~O(T#nO(VTO(YUO~O#S$dO#`$eO$Q$eOP(gXR(gX[(gXr(gX!Q(gX!S(gX!](gX!l(gX!p(gX#R(gX#n(gX#o(gX#p(gX#q(gX#r(gX#s(gX#t(gX#u(gX#v(gX#x(gX#z(gX#{(gX(a(gX(r(gX(y(gX(z(gX~Oj2SO&[2TOa(gX~P$3pOj2SO#`$eO&[2TO~Oa2VO~P%[Oa2XO~O&e2[OP&ciQ&ciS&ciY&cia&cid&cie&cil&cip&cir&cis&cit&ciz&ci|&ci!O&ci!S&ci!W&ci!X&ci!_&ci!i&ci!l&ci!o&ci!p&ci!q&ci!s&ci!u&ci!x&ci!|&ci$W&ci$n&ci%h&ci%j&ci%l&ci%m&ci%n&ci%q&ci%s&ci%v&ci%w&ci%y&ci&W&ci&^&ci&`&ci&b&ci&d&ci&g&ci&m&ci&s&ci&u&ci&w&ci&y&ci&{&ci'w&ci(T&ci(V&ci(Y&ci(a&ci(o&ci!^&cib&ci&j&ci~Ob2bO!^2`O&j2aO~P`O!_XO!l2dO~O&q,{OP&liQ&liS&liY&lia&lid&lie&lil&lip&lir&lis&lit&liz&li|&li!O&li!S&li!W&li!X&li!_&li!i&li!l&li!o&li!p&li!q&li!s&li!u&li!x&li!|&li$W&li$n&li%h&li%j&li%l&li%m&li%n&li%q&li%s&li%v&li%w&li%y&li&W&li&^&li&`&li&b&li&d&li&g&li&m&li&s&li&u&li&w&li&y&li&{&li'w&li(T&li(V&li(Y&li(a&li(o&li!^&li&e&lib&li&j&li~O!Y2jO~O!]!aa!^!aa~P#BwOs!nO!S!oO![2pO(e!mO!]'XX!^'XX~P@nO!]-]O!^(ia~O!]'_X!^'_X~P!9|O!]-`O!^(xa~O!^2wO~P'_Oa%nO#`3QO'z%nO~Oa%nO!g#vO#`3QO'z%nO~Oa%nO!g#vO!p3UO#`3QO'z%nO(r'pO~Oa%nO'z%nO~P!:tO!]$_Ov$qa~O!Y'Wi!]'Wi~P!:tO!](VO!Y(hi~O!](^O!Y(vi~O!Y(wi!](wi~P!:tO!](ti!k(tia(ti'z(ti~P!:tO#`3WO!](ti!k(tia(ti'z(ti~O!](jO!k(si~O!S%hO!_%iO!|]O#i3]O#j3[O(T%gO~O!S%hO!_%iO#j3[O(T%gO~On3dO!_'`O%i3cO~Oh%VOn3dO!_'`O%i3cO~O#k%aaP%aaR%aa[%aaa%aaj%aar%aa!S%aa!l%aa!p%aa#R%aa#n%aa#o%aa#p%aa#q%aa#r%aa#s%aa#t%aa#u%aa#v%aa#x%aa#z%aa#{%aa'z%aa(a%aa(r%aa!k%aa!Y%aa'w%aav%aa!_%aa%i%aa!g%aa~P#L{O#k%caP%caR%ca[%caa%caj%car%ca!S%ca!l%ca!p%ca#R%ca#n%ca#o%ca#p%ca#q%ca#r%ca#s%ca#t%ca#u%ca#v%ca#x%ca#z%ca#{%ca'z%ca(a%ca(r%ca!k%ca!Y%ca'w%cav%ca!_%ca%i%ca!g%ca~P#MnO#k%aaP%aaR%aa[%aaa%aaj%aar%aa!S%aa!]%aa!l%aa!p%aa#R%aa#n%aa#o%aa#p%aa#q%aa#r%aa#s%aa#t%aa#u%aa#v%aa#x%aa#z%aa#{%aa'z%aa(a%aa(r%aa!k%aa!Y%aa'w%aa#`%aav%aa!_%aa%i%aa!g%aa~P#/sO#k%caP%caR%ca[%caa%caj%car%ca!S%ca!]%ca!l%ca!p%ca#R%ca#n%ca#o%ca#p%ca#q%ca#r%ca#s%ca#t%ca#u%ca#v%ca#x%ca#z%ca#{%ca'z%ca(a%ca(r%ca!k%ca!Y%ca'w%ca#`%cav%ca!_%ca%i%ca!g%ca~P#/sO#k}aP}a[}aa}aj}ar}a!l}a!p}a#R}a#n}a#o}a#p}a#q}a#r}a#s}a#t}a#u}a#v}a#x}a#z}a#{}a'z}a(a}a(r}a!k}a!Y}a'w}av}a!_}a%i}a!g}a~P$(cO#k$saP$saR$sa[$saa$saj$sar$sa!S$sa!l$sa!p$sa#R$sa#n$sa#o$sa#p$sa#q$sa#r$sa#s$sa#t$sa#u$sa#v$sa#x$sa#z$sa#{$sa'z$sa(a$sa(r$sa!k$sa!Y$sa'w$sav$sa!_$sa%i$sa!g$sa~P$)_O#k$uaP$uaR$ua[$uaa$uaj$uar$ua!S$ua!l$ua!p$ua#R$ua#n$ua#o$ua#p$ua#q$ua#r$ua#s$ua#t$ua#u$ua#v$ua#x$ua#z$ua#{$ua'z$ua(a$ua(r$ua!k$ua!Y$ua'w$uav$ua!_$ua%i$ua!g$ua~P$*QO#k%TaP%TaR%Ta[%Taa%Taj%Tar%Ta!S%Ta!]%Ta!l%Ta!p%Ta#R%Ta#n%Ta#o%Ta#p%Ta#q%Ta#r%Ta#s%Ta#t%Ta#u%Ta#v%Ta#x%Ta#z%Ta#{%Ta'z%Ta(a%Ta(r%Ta!k%Ta!Y%Ta'w%Ta#`%Tav%Ta!_%Ta%i%Ta!g%Ta~P#/sOa#cq!]#cq'z#cq'w#cq!Y#cq!k#cqv#cq!_#cq%i#cq!g#cq~P!:tO![3lO!]'YX!k'YX~P%[O!].tO!k(ka~O!].tO!k(ka~P!:tO!Y3oO~O$O!na!^!na~PKlO$O!ja!]!ja!^!ja~P#BwO$O!ra!^!ra~P!=[O$O!ta!^!ta~P!?rOg']X!]']X~P!,TO!]/POg(pa~OSfO!_4TO$d4UO~O!^4YO~Ov4ZO~P#/sOa$mq!]$mq'z$mq'w$mq!Y$mq!k$mqv$mq!_$mq%i$mq!g$mq~P!:tO!Y4]O~P!&zO!S4^O~O!Q*OO'y*PO(z%POn'ia(y'ia!]'ia#`'ia~Og'ia$O'ia~P%-fO!Q*OO'y*POn'ka(y'ka(z'ka!]'ka#`'ka~Og'ka$O'ka~P%.XO(r$YO~P#/sO!YfX!Y$zX!]fX!]$zX!g%RX#`fX~P!0SOp%WO(T=WO~P!1uOp4bO!S%hO![4aO!_%iO(T%gO!]'eX!k'eX~O!]/pO!k)Oa~O!]/pO!g#vO!k)Oa~O!]/pO!g#vO(r'pO!k)Oa~Og$|i!]$|i#`$|i$O$|i~P!1WO![4jO!Y'gX!]'gX~P!3tO!]/yO!Y)Pa~O!]/yO!Y)Pa~P#/sOP]XR]X[]Xj]Xr]X!Q]X!S]X!Y]X!]]X!l]X!p]X#R]X#S]X#`]X#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X(a]X(r]X(y]X(z]X~Oj%YX!g%YX~P%2OOj4oO!g#vO~Oh%VO!g#vO!l%eO~Oh%VOr4tO!l%eO(r'pO~Or4yO!g#vO(r'pO~Os!nO!S4zO(VTO(YUO(e!mO~O(y$}On%ai!Q%ai'y%ai(z%ai!]%ai#`%ai~Og%ai$O%ai~P%5oO(z%POn%ci!Q%ci'y%ci(y%ci!]%ci#`%ci~Og%ci$O%ci~P%6bOg(_i!](_i~P!1WO#`5QOg(_i!](_i~P!1WO!k5VO~Oa$oq!]$oq'z$oq'w$oq!Y$oq!k$oqv$oq!_$oq%i$oq!g$oq~P!:tO!Y5ZO~O!]5[O!_)QX~P#/sOa$zX!_$zX%^]X'z$zX!]$zX~P!0SO%^5_OaoX!_oX'zoX!]oX~P$#OOp5`O(T#nO~O%^5_O~Ob5fO%j5gO(T+qO(VTO(YUO!]'tX!^'tX~O!]1TO!^)Xa~O[5kO~O`5lO~O[5pO~Oa%nO'z%nO~P#/sO!]5uO#`5wO!^)UX~O!^5xO~Or6OOs!nO!S*iO!b!yO!c!vO!d!vO!|<VO#T!pO#U!pO#V!pO#W!pO#X!pO#[5}O#]!zO(U!lO(VTO(YUO(e!mO(o!sO~O!^5|O~P%;eOn6TO!_1oO%i6SO~Oh%VOn6TO!_1oO%i6SO~Ob6[O(T#nO(VTO(YUO!]'sX!^'sX~O!]1zO!^)Va~O(VTO(YUO(e6^O~O`6bO~Oj6eO&[6fO~PNXO!k6gO~P%[Oa6iO~Oa6iO~P%[Ob2bO!^6nO&j2aO~P`O!g6pO~O!g6rOh(ji!](ji!^(ji!g(ji!l(jir(ji(r(ji~O!]#hi!^#hi~P#BwO#`6sO!]#hi!^#hi~O!]!ai!^!ai~P#BwOa%nO#`6|O'z%nO~Oa%nO!g#vO#`6|O'z%nO~O!](tq!k(tqa(tq'z(tq~P!:tO!](jO!k(sq~O!S%hO!_%iO#j7TO(T%gO~O!_'`O%i7WO~On7[O!_'`O%i7WO~O#k'iaP'iaR'ia['iaa'iaj'iar'ia!S'ia!l'ia!p'ia#R'ia#n'ia#o'ia#p'ia#q'ia#r'ia#s'ia#t'ia#u'ia#v'ia#x'ia#z'ia#{'ia'z'ia(a'ia(r'ia!k'ia!Y'ia'w'iav'ia!_'ia%i'ia!g'ia~P%-fO#k'kaP'kaR'ka['kaa'kaj'kar'ka!S'ka!l'ka!p'ka#R'ka#n'ka#o'ka#p'ka#q'ka#r'ka#s'ka#t'ka#u'ka#v'ka#x'ka#z'ka#{'ka'z'ka(a'ka(r'ka!k'ka!Y'ka'w'kav'ka!_'ka%i'ka!g'ka~P%.XO#k$|iP$|iR$|i[$|ia$|ij$|ir$|i!S$|i!]$|i!l$|i!p$|i#R$|i#n$|i#o$|i#p$|i#q$|i#r$|i#s$|i#t$|i#u$|i#v$|i#x$|i#z$|i#{$|i'z$|i(a$|i(r$|i!k$|i!Y$|i'w$|i#`$|iv$|i!_$|i%i$|i!g$|i~P#/sO#k%aiP%aiR%ai[%aia%aij%air%ai!S%ai!l%ai!p%ai#R%ai#n%ai#o%ai#p%ai#q%ai#r%ai#s%ai#t%ai#u%ai#v%ai#x%ai#z%ai#{%ai'z%ai(a%ai(r%ai!k%ai!Y%ai'w%aiv%ai!_%ai%i%ai!g%ai~P%5oO#k%ciP%ciR%ci[%cia%cij%cir%ci!S%ci!l%ci!p%ci#R%ci#n%ci#o%ci#p%ci#q%ci#r%ci#s%ci#t%ci#u%ci#v%ci#x%ci#z%ci#{%ci'z%ci(a%ci(r%ci!k%ci!Y%ci'w%civ%ci!_%ci%i%ci!g%ci~P%6bO!]'Ya!k'Ya~P!:tO!].tO!k(ki~O$O#ci!]#ci!^#ci~P#BwOP$[OR#zO!Q#yO!S#{O!l#xO!p$[O(aVO[#mij#mir#mi#R#mi#o#mi#p#mi#q#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi$O#mi(r#mi(y#mi(z#mi!]#mi!^#mi~O#n#mi~P%NdO#n<_O~P%NdOP$[OR#zOr<kO!Q#yO!S#{O!l#xO!p$[O#n<_O#o<`O#p<`O#q<`O(aVO[#mij#mi#R#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi$O#mi(r#mi(y#mi(z#mi!]#mi!^#mi~O#r#mi~P&!lO#r<aO~P&!lOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO(aVO#x#mi#z#mi#{#mi$O#mi(r#mi(y#mi(z#mi!]#mi!^#mi~O#v#mi~P&$tOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO#v<cO(aVO(z#}O#z#mi#{#mi$O#mi(r#mi(y#mi!]#mi!^#mi~O#x<eO~P&&uO#x#mi~P&&uO#v<cO~P&$tOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO#v<cO#x<eO(aVO(y#|O(z#}O#{#mi$O#mi(r#mi!]#mi!^#mi~O#z#mi~P&)UO#z<gO~P&)UOa#|y!]#|y'z#|y'w#|y!Y#|y!k#|yv#|y!_#|y%i#|y!g#|y~P!:tO[#mij#mir#mi#R#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi$O#mi(r#mi!]#mi!^#mi~OP$[OR#zO!Q#yO!S#{O!l#xO!p$[O#n<_O#o<`O#p<`O#q<`O(aVO(y#mi(z#mi~P&,QOn>^O!Q*OO'y*PO(y$}O(z%POP#miR#mi!S#mi!l#mi!p#mi#n#mi#o#mi#p#mi#q#mi(a#mi~P&,QO#S$dOP(`XR(`X[(`Xj(`Xn(`Xr(`X!Q(`X!S(`X!l(`X!p(`X#R(`X#n(`X#o(`X#p(`X#q(`X#r(`X#s(`X#t(`X#u(`X#v(`X#x(`X#z(`X#{(`X$O(`X'y(`X(a(`X(r(`X(y(`X(z(`X!](`X!^(`X~O$O$Pi!]$Pi!^$Pi~P#BwO$O!ri!^!ri~P$+oOg']a!]']a~P!1WO!^7nO~O!]'da!^'da~P#BwO!Y7oO~P#/sO!g#vO(r'pO!]'ea!k'ea~O!]/pO!k)Oi~O!]/pO!g#vO!k)Oi~Og$|q!]$|q#`$|q$O$|q~P!1WO!Y'ga!]'ga~P#/sO!g7vO~O!]/yO!Y)Pi~P#/sO!]/yO!Y)Pi~O!Y7yO~Oh%VOr8OO!l%eO(r'pO~Oj8QO!g#vO~Or8TO!g#vO(r'pO~O!Q*OO'y*PO(z%POn'ja(y'ja!]'ja#`'ja~Og'ja$O'ja~P&5RO!Q*OO'y*POn'la(y'la(z'la!]'la#`'la~Og'la$O'la~P&5tOg(_q!](_q~P!1WO#`8VOg(_q!](_q~P!1WO!Y8WO~Og%Oq!]%Oq#`%Oq$O%Oq~P!1WOa$oy!]$oy'z$oy'w$oy!Y$oy!k$oyv$oy!_$oy%i$oy!g$oy~P!:tO!g6rO~O!]5[O!_)Qa~O!_'`OP$TaR$Ta[$Taj$Tar$Ta!Q$Ta!S$Ta!]$Ta!l$Ta!p$Ta#R$Ta#n$Ta#o$Ta#p$Ta#q$Ta#r$Ta#s$Ta#t$Ta#u$Ta#v$Ta#x$Ta#z$Ta#{$Ta(a$Ta(r$Ta(y$Ta(z$Ta~O%i7WO~P&8fO%^8[Oa%[i!_%[i'z%[i!]%[i~Oa#cy!]#cy'z#cy'w#cy!Y#cy!k#cyv#cy!_#cy%i#cy!g#cy~P!:tO[8^O~Ob8`O(T+qO(VTO(YUO~O!]1TO!^)Xi~O`8dO~O(e(|O!]'pX!^'pX~O!]5uO!^)Ua~O!^8nO~P%;eO(o!sO~P$&YO#[8oO~O!_1oO~O!_1oO%i8qO~On8tO!_1oO%i8qO~O[8yO!]'sa!^'sa~O!]1zO!^)Vi~O!k8}O~O!k9OO~O!k9RO~O!k9RO~P%[Oa9TO~O!g9UO~O!k9VO~O!](wi!^(wi~P#BwOa%nO#`9_O'z%nO~O!](ty!k(tya(ty'z(ty~P!:tO!](jO!k(sy~O%i9bO~P&8fO!_'`O%i9bO~O#k$|qP$|qR$|q[$|qa$|qj$|qr$|q!S$|q!]$|q!l$|q!p$|q#R$|q#n$|q#o$|q#p$|q#q$|q#r$|q#s$|q#t$|q#u$|q#v$|q#x$|q#z$|q#{$|q'z$|q(a$|q(r$|q!k$|q!Y$|q'w$|q#`$|qv$|q!_$|q%i$|q!g$|q~P#/sO#k'jaP'jaR'ja['jaa'jaj'jar'ja!S'ja!l'ja!p'ja#R'ja#n'ja#o'ja#p'ja#q'ja#r'ja#s'ja#t'ja#u'ja#v'ja#x'ja#z'ja#{'ja'z'ja(a'ja(r'ja!k'ja!Y'ja'w'jav'ja!_'ja%i'ja!g'ja~P&5RO#k'laP'laR'la['laa'laj'lar'la!S'la!l'la!p'la#R'la#n'la#o'la#p'la#q'la#r'la#s'la#t'la#u'la#v'la#x'la#z'la#{'la'z'la(a'la(r'la!k'la!Y'la'w'lav'la!_'la%i'la!g'la~P&5tO#k%OqP%OqR%Oq[%Oqa%Oqj%Oqr%Oq!S%Oq!]%Oq!l%Oq!p%Oq#R%Oq#n%Oq#o%Oq#p%Oq#q%Oq#r%Oq#s%Oq#t%Oq#u%Oq#v%Oq#x%Oq#z%Oq#{%Oq'z%Oq(a%Oq(r%Oq!k%Oq!Y%Oq'w%Oq#`%Oqv%Oq!_%Oq%i%Oq!g%Oq~P#/sO!]'Yi!k'Yi~P!:tO$O#cq!]#cq!^#cq~P#BwO(y$}OP%aaR%aa[%aaj%aar%aa!S%aa!l%aa!p%aa#R%aa#n%aa#o%aa#p%aa#q%aa#r%aa#s%aa#t%aa#u%aa#v%aa#x%aa#z%aa#{%aa$O%aa(a%aa(r%aa!]%aa!^%aa~On%aa!Q%aa'y%aa(z%aa~P&IyO(z%POP%caR%ca[%caj%car%ca!S%ca!l%ca!p%ca#R%ca#n%ca#o%ca#p%ca#q%ca#r%ca#s%ca#t%ca#u%ca#v%ca#x%ca#z%ca#{%ca$O%ca(a%ca(r%ca!]%ca!^%ca~On%ca!Q%ca'y%ca(y%ca~P&LQOn>^O!Q*OO'y*PO(z%PO~P&IyOn>^O!Q*OO'y*PO(y$}O~P&LQOR0kO!Q0kO!S0lO#S$dOP}a[}aj}an}ar}a!l}a!p}a#R}a#n}a#o}a#p}a#q}a#r}a#s}a#t}a#u}a#v}a#x}a#z}a#{}a$O}a'y}a(a}a(r}a(y}a(z}a!]}a!^}a~O!Q*OO'y*POP$saR$sa[$saj$san$sar$sa!S$sa!l$sa!p$sa#R$sa#n$sa#o$sa#p$sa#q$sa#r$sa#s$sa#t$sa#u$sa#v$sa#x$sa#z$sa#{$sa$O$sa(a$sa(r$sa(y$sa(z$sa!]$sa!^$sa~O!Q*OO'y*POP$uaR$ua[$uaj$uan$uar$ua!S$ua!l$ua!p$ua#R$ua#n$ua#o$ua#p$ua#q$ua#r$ua#s$ua#t$ua#u$ua#v$ua#x$ua#z$ua#{$ua$O$ua(a$ua(r$ua(y$ua(z$ua!]$ua!^$ua~On>^O!Q*OO'y*PO(y$}O(z%PO~OP%TaR%Ta[%Taj%Tar%Ta!S%Ta!l%Ta!p%Ta#R%Ta#n%Ta#o%Ta#p%Ta#q%Ta#r%Ta#s%Ta#t%Ta#u%Ta#v%Ta#x%Ta#z%Ta#{%Ta$O%Ta(a%Ta(r%Ta!]%Ta!^%Ta~P''VO$O$mq!]$mq!^$mq~P#BwO$O$oq!]$oq!^$oq~P#BwO!^9oO~O$O9pO~P!1WO!g#vO!]'ei!k'ei~O!g#vO(r'pO!]'ei!k'ei~O!]/pO!k)Oq~O!Y'gi!]'gi~P#/sO!]/yO!Y)Pq~Or9wO!g#vO(r'pO~O[9yO!Y9xO~P#/sO!Y9xO~Oj:PO!g#vO~Og(_y!](_y~P!1WO!]'na!_'na~P#/sOa%[q!_%[q'z%[q!]%[q~P#/sO[:UO~O!]1TO!^)Xq~O`:YO~O#`:ZO!]'pa!^'pa~O!]5uO!^)Ui~P#BwO!S:]O~O!_1oO%i:`O~O(VTO(YUO(e:eO~O!]1zO!^)Vq~O!k:hO~O!k:iO~O!k:jO~O!k:jO~P%[O#`:mO!]#hy!^#hy~O!]#hy!^#hy~P#BwO%i:rO~P&8fO!_'`O%i:rO~O$O#|y!]#|y!^#|y~P#BwOP$|iR$|i[$|ij$|ir$|i!S$|i!l$|i!p$|i#R$|i#n$|i#o$|i#p$|i#q$|i#r$|i#s$|i#t$|i#u$|i#v$|i#x$|i#z$|i#{$|i$O$|i(a$|i(r$|i!]$|i!^$|i~P''VO!Q*OO'y*PO(z%POP'iaR'ia['iaj'ian'iar'ia!S'ia!l'ia!p'ia#R'ia#n'ia#o'ia#p'ia#q'ia#r'ia#s'ia#t'ia#u'ia#v'ia#x'ia#z'ia#{'ia$O'ia(a'ia(r'ia(y'ia!]'ia!^'ia~O!Q*OO'y*POP'kaR'ka['kaj'kan'kar'ka!S'ka!l'ka!p'ka#R'ka#n'ka#o'ka#p'ka#q'ka#r'ka#s'ka#t'ka#u'ka#v'ka#x'ka#z'ka#{'ka$O'ka(a'ka(r'ka(y'ka(z'ka!]'ka!^'ka~O(y$}OP%aiR%ai[%aij%ain%air%ai!Q%ai!S%ai!l%ai!p%ai#R%ai#n%ai#o%ai#p%ai#q%ai#r%ai#s%ai#t%ai#u%ai#v%ai#x%ai#z%ai#{%ai$O%ai'y%ai(a%ai(r%ai(z%ai!]%ai!^%ai~O(z%POP%ciR%ci[%cij%cin%cir%ci!Q%ci!S%ci!l%ci!p%ci#R%ci#n%ci#o%ci#p%ci#q%ci#r%ci#s%ci#t%ci#u%ci#v%ci#x%ci#z%ci#{%ci$O%ci'y%ci(a%ci(r%ci(y%ci!]%ci!^%ci~O$O$oy!]$oy!^$oy~P#BwO$O#cy!]#cy!^#cy~P#BwO!g#vO!]'eq!k'eq~O!]/pO!k)Oy~O!Y'gq!]'gq~P#/sOr:|O!g#vO(r'pO~O[;QO!Y;PO~P#/sO!Y;PO~Og(_!R!](_!R~P!1WOa%[y!_%[y'z%[y!]%[y~P#/sO!]1TO!^)Xy~O!]5uO!^)Uq~O(T;XO~O!_1oO%i;[O~O!k;_O~O%i;dO~P&8fOP$|qR$|q[$|qj$|qr$|q!S$|q!l$|q!p$|q#R$|q#n$|q#o$|q#p$|q#q$|q#r$|q#s$|q#t$|q#u$|q#v$|q#x$|q#z$|q#{$|q$O$|q(a$|q(r$|q!]$|q!^$|q~P''VO!Q*OO'y*PO(z%POP'jaR'ja['jaj'jan'jar'ja!S'ja!l'ja!p'ja#R'ja#n'ja#o'ja#p'ja#q'ja#r'ja#s'ja#t'ja#u'ja#v'ja#x'ja#z'ja#{'ja$O'ja(a'ja(r'ja(y'ja!]'ja!^'ja~O!Q*OO'y*POP'laR'la['laj'lan'lar'la!S'la!l'la!p'la#R'la#n'la#o'la#p'la#q'la#r'la#s'la#t'la#u'la#v'la#x'la#z'la#{'la$O'la(a'la(r'la(y'la(z'la!]'la!^'la~OP%OqR%Oq[%Oqj%Oqr%Oq!S%Oq!l%Oq!p%Oq#R%Oq#n%Oq#o%Oq#p%Oq#q%Oq#r%Oq#s%Oq#t%Oq#u%Oq#v%Oq#x%Oq#z%Oq#{%Oq$O%Oq(a%Oq(r%Oq!]%Oq!^%Oq~P''VOg%e!Z!]%e!Z#`%e!Z$O%e!Z~P!1WO!Y;hO~P#/sOr;iO!g#vO(r'pO~O[;kO!Y;hO~P#/sO!]'pq!^'pq~P#BwO!]#h!Z!^#h!Z~P#BwO#k%e!ZP%e!ZR%e!Z[%e!Za%e!Zj%e!Zr%e!Z!S%e!Z!]%e!Z!l%e!Z!p%e!Z#R%e!Z#n%e!Z#o%e!Z#p%e!Z#q%e!Z#r%e!Z#s%e!Z#t%e!Z#u%e!Z#v%e!Z#x%e!Z#z%e!Z#{%e!Z'z%e!Z(a%e!Z(r%e!Z!k%e!Z!Y%e!Z'w%e!Z#`%e!Zv%e!Z!_%e!Z%i%e!Z!g%e!Z~P#/sOr;tO!g#vO(r'pO~O!Y;uO~P#/sOr;|O!g#vO(r'pO~O!Y;}O~P#/sOP%e!ZR%e!Z[%e!Zj%e!Zr%e!Z!S%e!Z!l%e!Z!p%e!Z#R%e!Z#n%e!Z#o%e!Z#p%e!Z#q%e!Z#r%e!Z#s%e!Z#t%e!Z#u%e!Z#v%e!Z#x%e!Z#z%e!Z#{%e!Z$O%e!Z(a%e!Z(r%e!Z!]%e!Z!^%e!Z~P''VOr<QO!g#vO(r'pO~Ov(fX~P1qO!Q%rO~P!)[O(U!lO~P!)[O!YfX!]fX#`fX~P%2OOP]XR]X[]Xj]Xr]X!Q]X!S]X!]]X!]fX!l]X!p]X#R]X#S]X#`]X#`fX#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X(a]X(r]X(y]X(z]X~O!gfX!k]X!kfX(rfX~P'LTOP<UOQ<UOSfOd>ROe!iOpkOr<UOskOtkOzkO|<UO!O<UO!SWO!WkO!XkO!_XO!i<XO!lZO!o<UO!p<UO!q<UO!s<YO!u<]O!x!hO$W!kO$n>PO(T)]O(VTO(YUO(aVO(o[O~O!]<iO!^$qa~Oh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O<tO!S${O!_$|O!i>WO!l$xO#j<zO$W%`O$t<vO$v<xO$y%aO(T(vO(VTO(YUO(a$uO(y$}O(z%PO~Ol)dO~P(!yOr!eX(r!eX~P#!iOr(jX(r(jX~P##[O!^]X!^fX~P'LTO!YfX!Y$zX!]fX!]$zX#`fX~P!0SO#k<^O~O!g#vO#k<^O~O#`<nO~Oj<bO~O#`=OO!](wX!^(wX~O#`<nO!](uX!^(uX~O#k=PO~Og=RO~P!1WO#k=XO~O#k=YO~Og=RO(T&ZO~O!g#vO#k=ZO~O!g#vO#k=PO~O$O=[O~P#BwO#k=]O~O#k=^O~O#k=cO~O#k=dO~O#k=eO~O#k=fO~O$O=gO~P!1WO$O=hO~P!1WOl=sO~P7eOk#S#T#U#W#X#[#i#j#u$n$t$v$y%]%^%h%i%j%q%s%v%w%y%{~(OT#o!X'|(U#ps#n#qr!Q'}$]'}(T$_(e~",
        goto: "$9Y)]PPPPPP)^PP)aP)rP+W/]PPPP6mPP7TPP=QPPP@tPA^PA^PPPA^PCfPA^PA^PA^PCjPCoPD^PIWPPPI[PPPPI[L_PPPLeMVPI[PI[PP! eI[PPPI[PI[P!#lI[P!'S!(X!(bP!)U!)Y!)U!,gPPPPPPP!-W!(XPP!-h!/YP!2iI[I[!2n!5z!:h!:h!>gPPP!>oI[PPPPPPPPP!BOP!C]PPI[!DnPI[PI[I[I[I[I[PI[!FQP!I[P!LbP!Lf!Lp!Lt!LtP!IXP!Lx!LxP#!OP#!SI[PI[#!Y#%_CjA^PA^PA^A^P#&lA^A^#)OA^#+vA^#.SA^A^#.r#1W#1W#1]#1f#1W#1qPP#1WPA^#2ZA^#6YA^A^6mPPP#:_PPP#:x#:xP#:xP#;`#:xPP#;fP#;]P#;]#;y#;]#<e#<k#<n)aP#<q)aP#<z#<z#<zP)aP)aP)aP)aPP)aP#=Q#=TP#=T)aP#=XP#=[P)aP)aP)aP)aP)aP)a)aPP#=b#=h#=s#=y#>P#>V#>]#>k#>q#>{#?R#?]#?c#?s#?y#@k#@}#AT#AZ#Ai#BO#Cs#DR#DY#Et#FS#Gt#HS#HY#H`#Hf#Hp#Hv#H|#IW#Ij#IpPPPPPPPPPPP#IvPPPPPPP#Jk#Mx$ b$ i$ qPPP$']P$'f$*_$0x$0{$1O$1}$2Q$2X$2aP$2g$2jP$3W$3[$4S$5b$5g$5}PP$6S$6Y$6^$6a$6e$6i$7e$7|$8e$8i$8l$8o$8y$8|$9Q$9UR!|RoqOXst!Z#d%m&r&t&u&w,s,x2[2_Y!vQ'`-e1o5{Q%tvQ%|yQ&T|Q&j!VS'W!e-]Q'f!iS'l!r!yU*k$|*Z*oQ+o%}S+|&V&WQ,d&dQ-c'_Q-m'gQ-u'mQ0[*qQ1b,OQ1y,eR<{<Y%SdOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+],p,s,x-i-q.P.V.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3l4z6T6e6f6i6|8t9T9_S#q]<V!r)_$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SU+P%]<s<tQ+t&PQ,f&gQ,m&oQ0x+gQ0}+iQ1Y+uQ2R,kQ3`.gQ5`0|Q5f1TQ6[1zQ7Y3dQ8`5gR9e7['QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>S!S!nQ!r!v!y!z$|'W'_'`'l'm'n*k*o*q*r-]-c-e-u0[0_1o5{5}%[$ti#v$b$c$d$x${%O%Q%^%_%c)y*R*T*V*Y*a*g*w*x+f+i,S,V.f/P/d/m/x/y/{0`0b0i0j0o1f1i1q3c4^4_4j4o5Q5[5_6S7W7v8Q8V8[8q9b9p9y:P:`:r;Q;[;d;k<l<m<o<p<q<r<u<v<w<x<y<z=S=T=U=V=X=Y=]=^=_=`=a=b=c=d=g=h>P>X>Y>]>^Q&X|Q'U!eS'[%i-`Q+t&PQ,P&WQ,f&gQ0n+SQ1Y+uQ1_+{Q2Q,jQ2R,kQ5f1TQ5o1aQ6[1zQ6_1|Q6`2PQ8`5gQ8c5lQ8|6bQ:X8dQ:f8yQ;V:YR<}*ZrnOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_R,h&k&z^OPXYstuvwz!Z!`!g!j!o#S#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'b'r(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>R>S[#]WZ#W#Z'X(T!b%jm#h#i#l$x%e%h(^(h(i(j*Y*^*b+Z+[+^,o-V.T.Z.[.]._/m/p2d3[3]4a6r7TQ%wxQ%{yW&Q|&V&W,OQ&_!TQ'c!hQ'e!iQ(q#sS+n%|%}Q+r&PQ,_&bQ,c&dS-l'f'gQ.i(rQ1R+oQ1X+uQ1Z+vQ1^+zQ1t,`S1x,d,eQ2|-mQ5e1TQ5i1WQ5n1`Q6Z1yQ8_5gQ8b5kQ8f5pQ:T8^R;T:U!U$zi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y!^%yy!i!u%{%|%}'V'e'f'g'k'u*j+n+o-Y-l-m-t0R0U1R2u2|3T4r4s4v7}9{Q+h%wQ,T&[Q,W&]Q,b&dQ.h(qQ1s,_U1w,c,d,eQ3e.iQ6U1tS6Y1x1yQ8x6Z#f>T#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^o>U<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=hW%Ti%V*y>PS&[!Q&iQ&]!RQ&^!SU*}%[%d=sR,R&Y%]%Si#v$b$c$d$x${%O%Q%^%_%c)y*R*T*V*Y*a*g*w*x+f+i,S,V.f/P/d/m/x/y/{0`0b0i0j0o1f1i1q3c4^4_4j4o5Q5[5_6S7W7v8Q8V8[8q9b9p9y:P:`:r;Q;[;d;k<l<m<o<p<q<r<u<v<w<x<y<z=S=T=U=V=X=Y=]=^=_=`=a=b=c=d=g=h>P>X>Y>]>^T)z$u){V+P%]<s<tW'[!e%i*Z-`S(}#y#zQ+c%rQ+y&SS.b(m(nQ1j,XQ5T0kR8i5u'QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>S$i$^c#Y#e%q%s%u(S(Y(t(y)R)S)T)U)V)W)X)Y)Z)[)^)`)b)g)q+d+x-Z-x-}.S.U.s.v.z.|.}/O/b0p2k2n3O3V3k3p3q3r3s3t3u3v3w3x3y3z3{3|4P4Q4X5X5c6u6{7Q7a7b7k7l8k9X9]9g9m9n:o;W;`<W=vT#TV#U'RkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SQ'Y!eR2q-]!W!nQ!e!r!v!y!z$|'W'_'`'l'm'n*Z*k*o*q*r-]-c-e-u0[0_1o5{5}R1l,ZnqOXst!Z#d%m&r&t&u&w,s,x2[2_Q&y!^Q'v!xS(s#u<^Q+l%zQ,]&_Q,^&aQ-j'dQ-w'oS.r(x=PS0q+X=ZQ1P+mQ1n,[Q2c,zQ2e,{Q2m-WQ2z-kQ2}-oS5Y0r=eQ5a1QS5d1S=fQ6t2oQ6x2{Q6}3SQ8]5bQ9Y6vQ9Z6yQ9^7OR:l9V$d$]c#Y#e%s%u(S(Y(t(y)R)S)T)U)V)W)X)Y)Z)[)^)`)b)g)q+d+x-Z-x-}.S.U.s.v.z.}/O/b0p2k2n3O3V3k3p3q3r3s3t3u3v3w3x3y3z3{3|4P4Q4X5X5c6u6{7Q7a7b7k7l8k9X9]9g9m9n:o;W;`<W=vS(o#p'iQ)P#zS+b%q.|S.c(n(pR3^.d'QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SS#q]<VQ&t!XQ&u!YQ&w![Q&x!]R2Z,vQ'a!hQ+e%wQ-h'cS.e(q+hQ2x-gW3b.h.i0w0yQ6w2yW7U3_3a3e5^U9a7V7X7ZU:q9c9d9fS;b:p:sQ;p;cR;x;qU!wQ'`-eT5y1o5{!Q_OXZ`st!V!Z#d#h%e%m&i&k&r&t&u&w(j,s,x.[2[2_]!pQ!r'`-e1o5{T#q]<V%^{OPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_S(}#y#zS.b(m(n!s=l$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SU$fd)_,mS(p#p'iU*v%R(w4OU0m+O.n7gQ5^0xQ7V3`Q9d7YR:s9em!tQ!r!v!y!z'`'l'm'n-e-u1o5{5}Q't!uS(f#g2US-s'k'wQ/s*]Q0R*jQ3U-vQ4f/tQ4r0TQ4s0UQ4x0^Q7r4`S7}4t4vS8R4y4{Q9r7sQ9v7yQ9{8OQ:Q8TS:{9w9xS;g:|;PS;s;h;iS;{;t;uS<P;|;}R<S<QQ#wbQ's!uS(e#g2US(g#m+WQ+Y%fQ+j%xQ+p&OU-r'k't'wQ.W(fU/r*]*`/wQ0S*jQ0V*lQ1O+kQ1u,aS3R-s-vQ3Z.`S4e/s/tQ4n0PS4q0R0^Q4u0WQ6W1vQ7P3US7q4`4bQ7u4fU7|4r4x4{Q8P4wQ8v6XS9q7r7sQ9u7yQ9}8RQ:O8SQ:c8wQ:y9rS:z9v9xQ;S:QQ;^:dS;f:{;PS;r;g;hS;z;s;uS<O;{;}Q<R<PQ<T<SQ=o=jQ={=tR=|=uV!wQ'`-e%^aOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_S#wz!j!r=i$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SR=o>R%^bOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_Q%fj!^%xy!i!u%{%|%}'V'e'f'g'k'u*j+n+o-Y-l-m-t0R0U1R2u2|3T4r4s4v7}9{S&Oz!jQ+k%yQ,a&dW1v,b,c,d,eU6X1w1x1yS8w6Y6ZQ:d8x!r=j$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SQ=t>QR=u>R%QeOPXYstuvw!Z!`!g!o#S#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&r&t&u&w&{'T'b'r(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_Y#bWZ#W#Z(T!b%jm#h#i#l$x%e%h(^(h(i(j*Y*^*b+Z+[+^,o-V.T.Z.[.]._/m/p2d3[3]4a6r7TQ,n&o!p=k$Z$n)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SR=n'XU']!e%i*ZR2s-`%SdOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+],p,s,x-i-q.P.V.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3l4z6T6e6f6i6|8t9T9_!r)_$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SQ,m&oQ0x+gQ3`.gQ7Y3dR9e7[!b$Tc#Y%q(S(Y(t(y)Z)[)`)g+x-x-}.S.U.s.v/b0p3O3V3k3{5X5c6{7Q7a9]:o<W!P<d)^)q-Z.|2k2n3p3y3z4P4X6u7b7k7l8k9X9g9m9n;W;`=v!f$Vc#Y%q(S(Y(t(y)W)X)Z)[)`)g+x-x-}.S.U.s.v/b0p3O3V3k3{5X5c6{7Q7a9]:o<W!T<f)^)q-Z.|2k2n3p3v3w3y3z4P4X6u7b7k7l8k9X9g9m9n;W;`=v!^$Zc#Y%q(S(Y(t(y)`)g+x-x-}.S.U.s.v/b0p3O3V3k3{5X5c6{7Q7a9]:o<WQ4_/kz>S)^)q-Z.|2k2n3p4P4X6u7b7k7l8k9X9g9m9n;W;`=vQ>X>ZR>Y>['QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SS$oh$pR4U/U'XgOPWXYZhstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n$p%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/U/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>ST$kf$qQ$ifS)j$l)nR)v$qT$jf$qT)l$l)n'XhOPWXYZhstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n$p%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/U/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>ST$oh$pQ$rhR)u$p%^jOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_!s>Q$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>S#glOPXZst!Z!`!o#S#d#o#{$n%m&k&n&o&r&t&u&w&{'T'b)O)s*i+]+g,p,s,x-i.g/V/n0]0l1r2S2T2V2X2[2_2a3d4T4z6T6e6f6i7[8t9T!U%Ri$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y#f(w#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^Q+T%aQ/c*Oo4O<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=h!U$yi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>YQ*c$zU*l$|*Z*oQ+U%bQ0W*m#f=q#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^n=r<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=hQ=w>TQ=x>UQ=y>VR=z>W!U%Ri$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y#f(w#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^o4O<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=hnoOXst!Z#d%m&r&t&u&w,s,x2[2_S*f${*YQ-R'OQ-S'QR4i/y%[%Si#v$b$c$d$x${%O%Q%^%_%c)y*R*T*V*Y*a*g*w*x+f+i,S,V.f/P/d/m/x/y/{0`0b0i0j0o1f1i1q3c4^4_4j4o5Q5[5_6S7W7v8Q8V8[8q9b9p9y:P:`:r;Q;[;d;k<l<m<o<p<q<r<u<v<w<x<y<z=S=T=U=V=X=Y=]=^=_=`=a=b=c=d=g=h>P>X>Y>]>^Q,U&]Q1h,WQ5s1gR8h5tV*n$|*Z*oU*n$|*Z*oT5z1o5{S0P*i/nQ4w0]T8S4z:]Q+j%xQ0V*lQ1O+kQ1u,aQ6W1vQ8v6XQ:c8wR;^:d!U%Oi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Yx*R$v)e*S*u+V/v0d0e4R4g5R5S5W7p8U:R:x=p=}>OS0`*t0a#f<o#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^n<p<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=h!d=S(u)c*[*e.j.m.q/_/k/|0v1e3h4[4h4l5r7]7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[`=T3}7c7f7j9h:t:w;yS=_.l3iT=`7e9k!U%Qi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y|*T$v)e*U*t+V/g/v0d0e4R4g4|5R5S5W7p8U:R:x=p=}>OS0b*u0c#f<q#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^n<r<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=h!h=U(u)c*[*e.k.l.q/_/k/|0v1e3f3h4[4h4l5r7]7^7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[d=V3}7d7e7j9h9i:t:u:w;yS=a.m3jT=b7f9lrnOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_Q&f!UR,p&ornOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_R&f!UQ,Y&^R1d,RsnOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_Q1p,_S6R1s1tU8p6P6Q6US:_8r8sS;Y:^:aQ;m;ZR;w;nQ&m!VR,i&iR6_1|R:f8yW&Q|&V&W,OR1Z+vQ&r!WR,s&sR,y&xT2],x2_R,}&yQ,|&yR2f,}Q'y!{R-y'ySsOtQ#dXT%ps#dQ#OTR'{#OQ#RUR'}#RQ){$uR/`){Q#UVR(Q#UQ#XWU(W#X(X.QQ(X#YR.Q(YQ-^'YR2r-^Q.u(yS3m.u3nR3n.vQ-e'`R2v-eY!rQ'`-e1o5{R'j!rQ/Q)eR4S/QU#_W%h*YU(_#_(`.RQ(`#`R.R(ZQ-a']R2t-at`OXst!V!Z#d%m&i&k&r&t&u&w,s,x2[2_S#hZ%eU#r`#h.[R.[(jQ(k#jQ.X(gW.a(k.X3X7RQ3X.YR7R3YQ)n$lR/W)nQ$phR)t$pQ$`cU)a$`-|<jQ-|<WR<j)qQ/q*]W4c/q4d7t9sU4d/r/s/tS7t4e4fR9s7u$e*Q$v(u)c)e*[*e*t*u+Q+R+V.l.m.o.p.q/_/g/i/k/v/|0d0e0v1e3f3g3h3}4R4[4g4h4l4|5O5R5S5W5r7]7^7_7`7e7f7h7i7j7p7w7z8U8X8Z9h9i9j9t9|:R:S:t:u:v:w:x:};R;e;j;v;y=p=}>O>Z>[Q/z*eU4k/z4m7xQ4m/|R7x4lS*o$|*ZR0Y*ox*S$v)e*t*u+V/v0d0e4R4g5R5S5W7p8U:R:x=p=}>O!d.j(u)c*[*e.l.m.q/_/k/|0v1e3h4[4h4l5r7]7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[U/h*S.j7ca7c3}7e7f7j9h:t:w;yQ0a*tQ3i.lU4}0a3i9kR9k7e|*U$v)e*t*u+V/g/v0d0e4R4g4|5R5S5W7p8U:R:x=p=}>O!h.k(u)c*[*e.l.m.q/_/k/|0v1e3f3h4[4h4l5r7]7^7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[U/j*U.k7de7d3}7e7f7j9h9i:t:u:w;yQ0c*uQ3j.mU5P0c3j9lR9l7fQ*z%UR0g*zQ5]0vR8Y5]Q+_%kR0u+_Q5v1jS8j5v:[R:[8kQ,[&_R1m,[Q5{1oR8m5{Q1{,fS6]1{8zR8z6_Q1U+rW5h1U5j8a:VQ5j1XQ8a5iR:V8bQ+w&QR1[+wQ2_,xR6m2_YrOXst#dQ&v!ZQ+a%mQ,r&rQ,t&tQ,u&uQ,w&wQ2Y,sS2],x2_R6l2[Q%opQ&z!_Q&}!aQ'P!bQ'R!cQ'q!uQ+`%lQ+l%zQ,Q&XQ,h&mQ-P&|W-p'k's't'wQ-w'oQ0X*nQ1P+mQ1c,PS2O,i,lQ2g-OQ2h-RQ2i-SQ2}-oW3P-r-s-v-xQ5a1QQ5m1_Q5q1eQ6V1uQ6a2QQ6k2ZU6z3O3R3UQ6}3SQ8]5bQ8e5oQ8g5rQ8l5zQ8u6WQ8{6`S9[6{7PQ9^7OQ:W8cQ:b8vQ:g8|Q:n9]Q;U:XQ;]:cQ;a:oQ;l;VR;o;^Q%zyQ'd!iQ'o!uU+m%{%|%}Q-W'VU-k'e'f'gS-o'k'uQ0Q*jS1Q+n+oQ2o-YS2{-l-mQ3S-tS4p0R0UQ5b1RQ6v2uQ6y2|Q7O3TU7{4r4s4vQ9z7}R;O9{S$wi>PR*{%VU%Ui%V>PR0f*yQ$viS(u#v+iS)c$b$cQ)e$dQ*[$xS*e${*YQ*t%OQ*u%QQ+Q%^Q+R%_Q+V%cQ.l<oQ.m<qQ.o<uQ.p<wQ.q<yQ/_)yQ/g*RQ/i*TQ/k*VQ/v*aS/|*g/mQ0d*wQ0e*xl0v+f,V.f1i1q3c6S7W8q9b:`:r;[;dQ1e,SQ3f=SQ3g=UQ3h=XS3}<l<mQ4R/PS4[/d4^Q4g/xQ4h/yQ4l/{Q4|0`Q5O0bQ5R0iQ5S0jQ5W0oQ5r1fQ7]=]Q7^=_Q7_=aQ7`=cQ7e<pQ7f<rQ7h<vQ7i<xQ7j<zQ7p4_Q7w4jQ7z4oQ8U5QQ8X5[Q8Z5_Q9h=YQ9i=TQ9j=VQ9t7vQ9|8QQ:R8VQ:S8[Q:t=^Q:u=`Q:v=bQ:w=dQ:x9pQ:}9yQ;R:PQ;e=gQ;j;QQ;v;kQ;y=hQ=p>PQ=}>XQ>O>YQ>Z>]R>[>^Q+O%]Q.n<sR7g<tnpOXst!Z#d%m&r&t&u&w,s,x2[2_Q!fPS#fZ#oQ&|!`W'h!o*i0]4zQ(P#SQ)Q#{Q)r$nS,l&k&nQ,q&oQ-O&{S-T'T/nQ-g'bQ.x)OQ/[)sQ0s+]Q0y+gQ2W,pQ2y-iQ3a.gQ4W/VQ5U0lQ6Q1rQ6c2SQ6d2TQ6h2VQ6j2XQ6o2aQ7Z3dQ7m4TQ8s6TQ9P6eQ9Q6fQ9S6iQ9f7[Q:a8tR:k9T#[cOPXZst!Z!`!o#d#o#{%m&k&n&o&r&t&u&w&{'T'b)O*i+]+g,p,s,x-i.g/n0]0l1r2S2T2V2X2[2_2a3d4z6T6e6f6i7[8t9TQ#YWQ#eYQ%quQ%svS%uw!gS(S#W(VQ(Y#ZQ(t#uQ(y#xQ)R$OQ)S$PQ)T$QQ)U$RQ)V$SQ)W$TQ)X$UQ)Y$VQ)Z$WQ)[$XQ)^$ZQ)`$_Q)b$aQ)g$eW)q$n)s/V4TQ+d%tQ+x&RS-Z'X2pQ-x'rS-}(T.PQ.S(]Q.U(dQ.s(xQ.v(zQ.z<UQ.|<XQ.}<YQ/O<]Q/b)}Q0p+XQ2k-UQ2n-XQ3O-qQ3V.VQ3k.tQ3p<^Q3q<_Q3r<`Q3s<aQ3t<bQ3u<cQ3v<dQ3w<eQ3x<fQ3y<gQ3z<hQ3{.{Q3|<kQ4P<nQ4Q<{Q4X<iQ5X0rQ5c1SQ6u=OQ6{3QQ7Q3WQ7a3lQ7b=PQ7k=RQ7l=ZQ8k5wQ9X6sQ9]6|Q9g=[Q9m=eQ9n=fQ:o9_Q;W:ZQ;`:mQ<W#SR=v>SR#[WR'Z!el!tQ!r!v!y!z'`'l'm'n-e-u1o5{5}S'V!e-]U*j$|*Z*oS-Y'W'_S0U*k*qQ0^*rQ2u-cQ4v0[R4{0_R({#xQ!fQT-d'`-e]!qQ!r'`-e1o5{Q#p]R'i<VR)f$dY!uQ'`-e1o5{Q'k!rS'u!v!yS'w!z5}S-t'l'mQ-v'nR3T-uT#kZ%eS#jZ%eS%km,oU(g#h#i#lS.Y(h(iQ.^(jQ0t+^Q3Y.ZU3Z.[.]._S7S3[3]R9`7Td#^W#W#Z%h(T(^*Y+Z.T/mr#gZm#h#i#l%e(h(i(j+^.Z.[.]._3[3]7TS*]$x*bQ/t*^Q2U,oQ2l-VQ4`/pQ6q2dQ7s4aQ9W6rT=m'X+[V#aW%h*YU#`W%h*YS(U#W(^U(Z#Z+Z/mS-['X+[T.O(T.TV'^!e%i*ZQ$lfR)x$qT)m$l)nR4V/UT*_$x*bT*h${*YQ0w+fQ1g,VQ3_.fQ5t1iQ6P1qQ7X3cQ8r6SQ9c7WQ:^8qQ:p9bQ;Z:`Q;c:rQ;n;[R;q;dnqOXst!Z#d%m&r&t&u&w,s,x2[2_Q&l!VR,h&itmOXst!U!V!Z#d%m&i&r&t&u&w,s,x2[2_R,o&oT%lm,oR1k,XR,g&gQ&U|S+}&V&WR1^,OR+s&PT&p!W&sT&q!W&sT2^,x2_",
        nodeNames: "\u26a0 ArithOp ArithOp ?. JSXStartTag LineComment BlockComment Script Hashbang ExportDeclaration export Star as VariableName String Escape from ; default FunctionDeclaration async function VariableDefinition > < TypeParamList in out const TypeDefinition extends ThisType this LiteralType ArithOp Number BooleanLiteral TemplateType InterpolationEnd Interpolation InterpolationStart NullType null VoidType void TypeofType typeof MemberExpression . PropertyName [ TemplateString Escape Interpolation super RegExp ] ArrayExpression Spread , } { ObjectExpression Property async get set PropertyDefinition Block : NewTarget new NewExpression ) ( ArgList UnaryExpression delete LogicOp BitOp YieldExpression yield AwaitExpression await ParenthesizedExpression ClassExpression class ClassBody MethodDeclaration Decorator @ MemberExpression PrivatePropertyName CallExpression TypeArgList CompareOp < declare Privacy static abstract override PrivatePropertyDefinition PropertyDeclaration readonly accessor Optional TypeAnnotation Equals StaticBlock FunctionExpression ArrowFunction ParamList ParamList ArrayPattern ObjectPattern PatternProperty Privacy readonly Arrow MemberExpression BinaryExpression ArithOp ArithOp ArithOp ArithOp BitOp CompareOp instanceof satisfies CompareOp BitOp BitOp BitOp LogicOp LogicOp ConditionalExpression LogicOp LogicOp AssignmentExpression UpdateOp PostfixExpression CallExpression InstantiationExpression TaggedTemplateExpression DynamicImport import ImportMeta JSXElement JSXSelfCloseEndTag JSXSelfClosingTag JSXIdentifier JSXBuiltin JSXIdentifier JSXNamespacedName JSXMemberExpression JSXSpreadAttribute JSXAttribute JSXAttributeValue JSXEscape JSXEndTag JSXOpenTag JSXFragmentTag JSXText JSXEscape JSXStartCloseTag JSXCloseTag PrefixCast < ArrowFunction TypeParamList SequenceExpression InstantiationExpression KeyofType keyof UniqueType unique ImportType InferredType infer TypeName ParenthesizedType FunctionSignature ParamList NewSignature IndexedType TupleType Label ArrayType ReadonlyType ObjectType MethodType PropertyType IndexSignature PropertyDefinition CallSignature TypePredicate asserts is NewSignature new UnionType LogicOp IntersectionType LogicOp ConditionalType ParameterizedType ClassDeclaration abstract implements type VariableDeclaration let var using TypeAliasDeclaration InterfaceDeclaration interface EnumDeclaration enum EnumBody NamespaceDeclaration namespace module AmbientDeclaration declare GlobalDeclaration global ClassDeclaration ClassBody AmbientFunctionDeclaration ExportGroup VariableName VariableName ImportDeclaration defer ImportGroup ForStatement for ForSpec ForInSpec ForOfSpec of WhileStatement while WithStatement with DoStatement do IfStatement if else SwitchStatement switch SwitchBody CaseLabel case DefaultLabel TryStatement try CatchClause catch FinallyClause finally ReturnStatement return ThrowStatement throw BreakStatement break ContinueStatement continue DebuggerStatement debugger LabeledStatement ExpressionStatement SingleExpression SingleClassItem",
        maxTerm: 380,
        context: pe,
        nodeProps: [
          ["isolate", -8, 5, 6, 14, 37, 39, 51, 53, 55, ""],
          ["group", -26, 9, 17, 19, 68, 207, 211, 215, 216, 218, 221, 224, 234, 237, 243, 245, 247, 249, 252, 258, 264, 266, 268, 270, 272, 274, 275, "Statement", -34, 13, 14, 32, 35, 36, 42, 51, 54, 55, 57, 62, 70, 72, 76, 80, 82, 84, 85, 110, 111, 120, 121, 136, 139, 141, 142, 143, 144, 145, 147, 148, 167, 169, 171, "Expression", -23, 31, 33, 37, 41, 43, 45, 173, 175, 177, 178, 180, 181, 182, 184, 185, 186, 188, 189, 190, 201, 203, 205, 206, "Type", -3, 88, 103, 109, "ClassItem"],
          ["openedBy", 23, "<", 38, "InterpolationStart", 56, "[", 60, "{", 73, "(", 160, "JSXStartCloseTag"],
          ["closedBy", -2, 24, 168, ">", 40, "InterpolationEnd", 50, "]", 61, "}", 74, ")", 165, "JSXEndTag"]
        ],
        propSources: [oe],
        skippedNodes: [0, 5, 6, 278],
        repeatNodeCount: 37,
        tokenData: "$Fq07[R!bOX%ZXY+gYZ-yZ[+g[]%Z]^.c^p%Zpq+gqr/mrs3cst:_tuEruvJSvwLkwx! Yxy!'iyz!(sz{!)}{|!,q|}!.O}!O!,q!O!P!/Y!P!Q!9j!Q!R#:O!R![#<_![!]#I_!]!^#Jk!^!_#Ku!_!`$![!`!a$$v!a!b$*T!b!c$,r!c!}Er!}#O$-|#O#P$/W#P#Q$4o#Q#R$5y#R#SEr#S#T$7W#T#o$8b#o#p$<r#p#q$=h#q#r$>x#r#s$@U#s$f%Z$f$g+g$g#BYEr#BY#BZ$A`#BZ$ISEr$IS$I_$A`$I_$I|Er$I|$I}$Dk$I}$JO$Dk$JO$JTEr$JT$JU$A`$JU$KVEr$KV$KW$A`$KW&FUEr&FU&FV$A`&FV;'SEr;'S;=`I|<%l?HTEr?HT?HU$A`?HUOEr(n%d_$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z&j&hT$i&jO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c&j&zP;=`<%l&c'|'U]$i&j(Z!bOY&}YZ&cZw&}wx&cx!^&}!^!_'}!_#O&}#O#P&c#P#o&}#o#p'}#p;'S&};'S;=`(l<%lO&}!b(SU(Z!bOY'}Zw'}x#O'}#P;'S'};'S;=`(f<%lO'}!b(iP;=`<%l'}'|(oP;=`<%l&}'[(y]$i&j(WpOY(rYZ&cZr(rrs&cs!^(r!^!_)r!_#O(r#O#P&c#P#o(r#o#p)r#p;'S(r;'S;=`*a<%lO(rp)wU(WpOY)rZr)rs#O)r#P;'S)r;'S;=`*Z<%lO)rp*^P;=`<%l)r'[*dP;=`<%l(r#S*nX(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g#S+^P;=`<%l*g(n+dP;=`<%l%Z07[+rq$i&j(Wp(Z!b'|0/lOX%ZXY+gYZ&cZ[+g[p%Zpq+gqr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p$f%Z$f$g+g$g#BY%Z#BY#BZ+g#BZ$IS%Z$IS$I_+g$I_$JT%Z$JT$JU+g$JU$KV%Z$KV$KW+g$KW&FU%Z&FU&FV+g&FV;'S%Z;'S;=`+a<%l?HT%Z?HT?HU+g?HUO%Z07[.ST(X#S$i&j'}0/lO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c07[.n_$i&j(Wp(Z!b'}0/lOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z)3p/x`$i&j!p),Q(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`0z!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW1V`#v(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`2X!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW2d_#v(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'At3l_(V':f$i&j(Z!bOY4kYZ5qZr4krs7nsw4kwx5qx!^4k!^!_8p!_#O4k#O#P5q#P#o4k#o#p8p#p;'S4k;'S;=`:X<%lO4k(^4r_$i&j(Z!bOY4kYZ5qZr4krs7nsw4kwx5qx!^4k!^!_8p!_#O4k#O#P5q#P#o4k#o#p8p#p;'S4k;'S;=`:X<%lO4k&z5vX$i&jOr5qrs6cs!^5q!^!_6y!_#o5q#o#p6y#p;'S5q;'S;=`7h<%lO5q&z6jT$d`$i&jO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c`6|TOr6yrs7]s;'S6y;'S;=`7b<%lO6y`7bO$d``7eP;=`<%l6y&z7kP;=`<%l5q(^7w]$d`$i&j(Z!bOY&}YZ&cZw&}wx&cx!^&}!^!_'}!_#O&}#O#P&c#P#o&}#o#p'}#p;'S&};'S;=`(l<%lO&}!r8uZ(Z!bOY8pYZ6yZr8prs9hsw8pwx6yx#O8p#O#P6y#P;'S8p;'S;=`:R<%lO8p!r9oU$d`(Z!bOY'}Zw'}x#O'}#P;'S'};'S;=`(f<%lO'}!r:UP;=`<%l8p(^:[P;=`<%l4k%9[:hh$i&j(Wp(Z!bOY%ZYZ&cZq%Zqr<Srs&}st%ZtuCruw%Zwx(rx!^%Z!^!_*g!_!c%Z!c!}Cr!}#O%Z#O#P&c#P#R%Z#R#SCr#S#T%Z#T#oCr#o#p*g#p$g%Z$g;'SCr;'S;=`El<%lOCr(r<__WS$i&j(Wp(Z!bOY<SYZ&cZr<Srs=^sw<Swx@nx!^<S!^!_Bm!_#O<S#O#P>`#P#o<S#o#pBm#p;'S<S;'S;=`Cl<%lO<S(Q=g]WS$i&j(Z!bOY=^YZ&cZw=^wx>`x!^=^!^!_?q!_#O=^#O#P>`#P#o=^#o#p?q#p;'S=^;'S;=`@h<%lO=^&n>gXWS$i&jOY>`YZ&cZ!^>`!^!_?S!_#o>`#o#p?S#p;'S>`;'S;=`?k<%lO>`S?XSWSOY?SZ;'S?S;'S;=`?e<%lO?SS?hP;=`<%l?S&n?nP;=`<%l>`!f?xWWS(Z!bOY?qZw?qwx?Sx#O?q#O#P?S#P;'S?q;'S;=`@b<%lO?q!f@eP;=`<%l?q(Q@kP;=`<%l=^'`@w]WS$i&j(WpOY@nYZ&cZr@nrs>`s!^@n!^!_Ap!_#O@n#O#P>`#P#o@n#o#pAp#p;'S@n;'S;=`Bg<%lO@ntAwWWS(WpOYApZrAprs?Ss#OAp#O#P?S#P;'SAp;'S;=`Ba<%lOAptBdP;=`<%lAp'`BjP;=`<%l@n#WBvYWS(Wp(Z!bOYBmZrBmrs?qswBmwxApx#OBm#O#P?S#P;'SBm;'S;=`Cf<%lOBm#WCiP;=`<%lBm(rCoP;=`<%l<S%9[C}i$i&j(o%1l(Wp(Z!bOY%ZYZ&cZr%Zrs&}st%ZtuCruw%Zwx(rx!Q%Z!Q![Cr![!^%Z!^!_*g!_!c%Z!c!}Cr!}#O%Z#O#P&c#P#R%Z#R#SCr#S#T%Z#T#oCr#o#p*g#p$g%Z$g;'SCr;'S;=`El<%lOCr%9[EoP;=`<%lCr07[FRk$i&j(Wp(Z!b$]#t(T,2j(e$I[OY%ZYZ&cZr%Zrs&}st%ZtuEruw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Er![!^%Z!^!_*g!_!c%Z!c!}Er!}#O%Z#O#P&c#P#R%Z#R#SEr#S#T%Z#T#oEr#o#p*g#p$g%Z$g;'SEr;'S;=`I|<%lOEr+dHRk$i&j(Wp(Z!b$]#tOY%ZYZ&cZr%Zrs&}st%ZtuGvuw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Gv![!^%Z!^!_*g!_!c%Z!c!}Gv!}#O%Z#O#P&c#P#R%Z#R#SGv#S#T%Z#T#oGv#o#p*g#p$g%Z$g;'SGv;'S;=`Iv<%lOGv+dIyP;=`<%lGv07[JPP;=`<%lEr(KWJ_`$i&j(Wp(Z!b#p(ChOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KWKl_$i&j$Q(Ch(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z,#xLva(z+JY$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sv%ZvwM{wx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KWNW`$i&j#z(Ch(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'At! c_(Y';W$i&j(WpOY!!bYZ!#hZr!!brs!#hsw!!bwx!$xx!^!!b!^!_!%z!_#O!!b#O#P!#h#P#o!!b#o#p!%z#p;'S!!b;'S;=`!'c<%lO!!b'l!!i_$i&j(WpOY!!bYZ!#hZr!!brs!#hsw!!bwx!$xx!^!!b!^!_!%z!_#O!!b#O#P!#h#P#o!!b#o#p!%z#p;'S!!b;'S;=`!'c<%lO!!b&z!#mX$i&jOw!#hwx6cx!^!#h!^!_!$Y!_#o!#h#o#p!$Y#p;'S!#h;'S;=`!$r<%lO!#h`!$]TOw!$Ywx7]x;'S!$Y;'S;=`!$l<%lO!$Y`!$oP;=`<%l!$Y&z!$uP;=`<%l!#h'l!%R]$d`$i&j(WpOY(rYZ&cZr(rrs&cs!^(r!^!_)r!_#O(r#O#P&c#P#o(r#o#p)r#p;'S(r;'S;=`*a<%lO(r!Q!&PZ(WpOY!%zYZ!$YZr!%zrs!$Ysw!%zwx!&rx#O!%z#O#P!$Y#P;'S!%z;'S;=`!']<%lO!%z!Q!&yU$d`(WpOY)rZr)rs#O)r#P;'S)r;'S;=`*Z<%lO)r!Q!'`P;=`<%l!%z'l!'fP;=`<%l!!b/5|!'t_!l/.^$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z#&U!)O_!k!Lf$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z-!n!*[b$i&j(Wp(Z!b(U%&f#q(ChOY%ZYZ&cZr%Zrs&}sw%Zwx(rxz%Zz{!+d{!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW!+o`$i&j(Wp(Z!b#n(ChOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z+;x!,|`$i&j(Wp(Z!br+4YOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z,$U!.Z_!]+Jf$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[!/ec$i&j(Wp(Z!b!Q.2^OY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!0p!P!Q%Z!Q![!3Y![!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z#%|!0ya$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!2O!P!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z#%|!2Z_![!L^$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!3eg$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![!3Y![!^%Z!^!_*g!_!g%Z!g!h!4|!h#O%Z#O#P&c#P#R%Z#R#S!3Y#S#X%Z#X#Y!4|#Y#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!5Vg$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx{%Z{|!6n|}%Z}!O!6n!O!Q%Z!Q![!8S![!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S!8S#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!6wc$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![!8S![!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S!8S#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!8_c$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![!8S![!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S!8S#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[!9uf$i&j(Wp(Z!b#o(ChOY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcxz!;Zz{#-}{!P!;Z!P!Q#/d!Q!^!;Z!^!_#(i!_!`#7S!`!a#8i!a!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z?O!;fb$i&j(Wp(Z!b!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z>^!<w`$i&j(Z!b!X7`OY!<nYZ&cZw!<nwx!=yx!P!<n!P!Q!Eq!Q!^!<n!^!_!Gr!_!}!<n!}#O!KS#O#P!Dy#P#o!<n#o#p!Gr#p;'S!<n;'S;=`!L]<%lO!<n<z!>Q^$i&j!X7`OY!=yYZ&cZ!P!=y!P!Q!>|!Q!^!=y!^!_!@c!_!}!=y!}#O!CW#O#P!Dy#P#o!=y#o#p!@c#p;'S!=y;'S;=`!Ek<%lO!=y<z!?Td$i&j!X7`O!^&c!_#W&c#W#X!>|#X#Z&c#Z#[!>|#[#]&c#]#^!>|#^#a&c#a#b!>|#b#g&c#g#h!>|#h#i&c#i#j!>|#j#k!>|#k#m&c#m#n!>|#n#o&c#p;'S&c;'S;=`&w<%lO&c7`!@hX!X7`OY!@cZ!P!@c!P!Q!AT!Q!}!@c!}#O!Ar#O#P!Bq#P;'S!@c;'S;=`!CQ<%lO!@c7`!AYW!X7`#W#X!AT#Z#[!AT#]#^!AT#a#b!AT#g#h!AT#i#j!AT#j#k!AT#m#n!AT7`!AuVOY!ArZ#O!Ar#O#P!B[#P#Q!@c#Q;'S!Ar;'S;=`!Bk<%lO!Ar7`!B_SOY!ArZ;'S!Ar;'S;=`!Bk<%lO!Ar7`!BnP;=`<%l!Ar7`!BtSOY!@cZ;'S!@c;'S;=`!CQ<%lO!@c7`!CTP;=`<%l!@c<z!C][$i&jOY!CWYZ&cZ!^!CW!^!_!Ar!_#O!CW#O#P!DR#P#Q!=y#Q#o!CW#o#p!Ar#p;'S!CW;'S;=`!Ds<%lO!CW<z!DWX$i&jOY!CWYZ&cZ!^!CW!^!_!Ar!_#o!CW#o#p!Ar#p;'S!CW;'S;=`!Ds<%lO!CW<z!DvP;=`<%l!CW<z!EOX$i&jOY!=yYZ&cZ!^!=y!^!_!@c!_#o!=y#o#p!@c#p;'S!=y;'S;=`!Ek<%lO!=y<z!EnP;=`<%l!=y>^!Ezl$i&j(Z!b!X7`OY&}YZ&cZw&}wx&cx!^&}!^!_'}!_#O&}#O#P&c#P#W&}#W#X!Eq#X#Z&}#Z#[!Eq#[#]&}#]#^!Eq#^#a&}#a#b!Eq#b#g&}#g#h!Eq#h#i&}#i#j!Eq#j#k!Eq#k#m&}#m#n!Eq#n#o&}#o#p'}#p;'S&};'S;=`(l<%lO&}8r!GyZ(Z!b!X7`OY!GrZw!Grwx!@cx!P!Gr!P!Q!Hl!Q!}!Gr!}#O!JU#O#P!Bq#P;'S!Gr;'S;=`!J|<%lO!Gr8r!Hse(Z!b!X7`OY'}Zw'}x#O'}#P#W'}#W#X!Hl#X#Z'}#Z#[!Hl#[#]'}#]#^!Hl#^#a'}#a#b!Hl#b#g'}#g#h!Hl#h#i'}#i#j!Hl#j#k!Hl#k#m'}#m#n!Hl#n;'S'};'S;=`(f<%lO'}8r!JZX(Z!bOY!JUZw!JUwx!Arx#O!JU#O#P!B[#P#Q!Gr#Q;'S!JU;'S;=`!Jv<%lO!JU8r!JyP;=`<%l!JU8r!KPP;=`<%l!Gr>^!KZ^$i&j(Z!bOY!KSYZ&cZw!KSwx!CWx!^!KS!^!_!JU!_#O!KS#O#P!DR#P#Q!<n#Q#o!KS#o#p!JU#p;'S!KS;'S;=`!LV<%lO!KS>^!LYP;=`<%l!KS>^!L`P;=`<%l!<n=l!Ll`$i&j(Wp!X7`OY!LcYZ&cZr!Lcrs!=ys!P!Lc!P!Q!Mn!Q!^!Lc!^!_# o!_!}!Lc!}#O#%P#O#P!Dy#P#o!Lc#o#p# o#p;'S!Lc;'S;=`#&Y<%lO!Lc=l!Mwl$i&j(Wp!X7`OY(rYZ&cZr(rrs&cs!^(r!^!_)r!_#O(r#O#P&c#P#W(r#W#X!Mn#X#Z(r#Z#[!Mn#[#](r#]#^!Mn#^#a(r#a#b!Mn#b#g(r#g#h!Mn#h#i(r#i#j!Mn#j#k!Mn#k#m(r#m#n!Mn#n#o(r#o#p)r#p;'S(r;'S;=`*a<%lO(r8Q# vZ(Wp!X7`OY# oZr# ors!@cs!P# o!P!Q#!i!Q!}# o!}#O#$R#O#P!Bq#P;'S# o;'S;=`#$y<%lO# o8Q#!pe(Wp!X7`OY)rZr)rs#O)r#P#W)r#W#X#!i#X#Z)r#Z#[#!i#[#])r#]#^#!i#^#a)r#a#b#!i#b#g)r#g#h#!i#h#i)r#i#j#!i#j#k#!i#k#m)r#m#n#!i#n;'S)r;'S;=`*Z<%lO)r8Q#$WX(WpOY#$RZr#$Rrs!Ars#O#$R#O#P!B[#P#Q# o#Q;'S#$R;'S;=`#$s<%lO#$R8Q#$vP;=`<%l#$R8Q#$|P;=`<%l# o=l#%W^$i&j(WpOY#%PYZ&cZr#%Prs!CWs!^#%P!^!_#$R!_#O#%P#O#P!DR#P#Q!Lc#Q#o#%P#o#p#$R#p;'S#%P;'S;=`#&S<%lO#%P=l#&VP;=`<%l#%P=l#&]P;=`<%l!Lc?O#&kn$i&j(Wp(Z!b!X7`OY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#W%Z#W#X#&`#X#Z%Z#Z#[#&`#[#]%Z#]#^#&`#^#a%Z#a#b#&`#b#g%Z#g#h#&`#h#i%Z#i#j#&`#j#k#&`#k#m%Z#m#n#&`#n#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z9d#(r](Wp(Z!b!X7`OY#(iZr#(irs!Grsw#(iwx# ox!P#(i!P!Q#)k!Q!}#(i!}#O#+`#O#P!Bq#P;'S#(i;'S;=`#,`<%lO#(i9d#)th(Wp(Z!b!X7`OY*gZr*grs'}sw*gwx)rx#O*g#P#W*g#W#X#)k#X#Z*g#Z#[#)k#[#]*g#]#^#)k#^#a*g#a#b#)k#b#g*g#g#h#)k#h#i*g#i#j#)k#j#k#)k#k#m*g#m#n#)k#n;'S*g;'S;=`+Z<%lO*g9d#+gZ(Wp(Z!bOY#+`Zr#+`rs!JUsw#+`wx#$Rx#O#+`#O#P!B[#P#Q#(i#Q;'S#+`;'S;=`#,Y<%lO#+`9d#,]P;=`<%l#+`9d#,cP;=`<%l#(i?O#,o`$i&j(Wp(Z!bOY#,fYZ&cZr#,frs!KSsw#,fwx#%Px!^#,f!^!_#+`!_#O#,f#O#P!DR#P#Q!;Z#Q#o#,f#o#p#+`#p;'S#,f;'S;=`#-q<%lO#,f?O#-tP;=`<%l#,f?O#-zP;=`<%l!;Z07[#.[b$i&j(Wp(Z!b(O0/l!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z07[#/o_$i&j(Wp(Z!bT0/lOY#/dYZ&cZr#/drs#0nsw#/dwx#4Ox!^#/d!^!_#5}!_#O#/d#O#P#1p#P#o#/d#o#p#5}#p;'S#/d;'S;=`#6|<%lO#/d06j#0w]$i&j(Z!bT0/lOY#0nYZ&cZw#0nwx#1px!^#0n!^!_#3R!_#O#0n#O#P#1p#P#o#0n#o#p#3R#p;'S#0n;'S;=`#3x<%lO#0n05W#1wX$i&jT0/lOY#1pYZ&cZ!^#1p!^!_#2d!_#o#1p#o#p#2d#p;'S#1p;'S;=`#2{<%lO#1p0/l#2iST0/lOY#2dZ;'S#2d;'S;=`#2u<%lO#2d0/l#2xP;=`<%l#2d05W#3OP;=`<%l#1p01O#3YW(Z!bT0/lOY#3RZw#3Rwx#2dx#O#3R#O#P#2d#P;'S#3R;'S;=`#3r<%lO#3R01O#3uP;=`<%l#3R06j#3{P;=`<%l#0n05x#4X]$i&j(WpT0/lOY#4OYZ&cZr#4Ors#1ps!^#4O!^!_#5Q!_#O#4O#O#P#1p#P#o#4O#o#p#5Q#p;'S#4O;'S;=`#5w<%lO#4O00^#5XW(WpT0/lOY#5QZr#5Qrs#2ds#O#5Q#O#P#2d#P;'S#5Q;'S;=`#5q<%lO#5Q00^#5tP;=`<%l#5Q05x#5zP;=`<%l#4O01p#6WY(Wp(Z!bT0/lOY#5}Zr#5}rs#3Rsw#5}wx#5Qx#O#5}#O#P#2d#P;'S#5};'S;=`#6v<%lO#5}01p#6yP;=`<%l#5}07[#7PP;=`<%l#/d)3h#7ab$i&j$Q(Ch(Wp(Z!b!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;ZAt#8vb$Z#t$i&j(Wp(Z!b!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z'Ad#:Zp$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!3Y!P!Q%Z!Q![#<_![!^%Z!^!_*g!_!g%Z!g!h!4|!h#O%Z#O#P&c#P#R%Z#R#S#<_#S#U%Z#U#V#?i#V#X%Z#X#Y!4|#Y#b%Z#b#c#>_#c#d#Bq#d#l%Z#l#m#Es#m#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#<jk$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!3Y!P!Q%Z!Q![#<_![!^%Z!^!_*g!_!g%Z!g!h!4|!h#O%Z#O#P&c#P#R%Z#R#S#<_#S#X%Z#X#Y!4|#Y#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#>j_$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#?rd$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!R#AQ!R!S#AQ!S!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#AQ#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#A]f$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!R#AQ!R!S#AQ!S!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#AQ#S#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#Bzc$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!Y#DV!Y!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#DV#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#Dbe$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!Y#DV!Y!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#DV#S#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#E|g$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![#Ge![!^%Z!^!_*g!_!c%Z!c!i#Ge!i#O%Z#O#P&c#P#R%Z#R#S#Ge#S#T%Z#T#Z#Ge#Z#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#Gpi$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![#Ge![!^%Z!^!_*g!_!c%Z!c!i#Ge!i#O%Z#O#P&c#P#R%Z#R#S#Ge#S#T%Z#T#Z#Ge#Z#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z*)x#Il_!g$b$i&j$O)Lv(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z)[#Jv_al$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z04f#LS^h#)`#R-<U(Wp(Z!b$n7`OY*gZr*grs'}sw*gwx)rx!P*g!P!Q#MO!Q!^*g!^!_#Mt!_!`$ f!`#O*g#P;'S*g;'S;=`+Z<%lO*g(n#MXX$k&j(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g(El#M}Z#r(Ch(Wp(Z!bOY*gZr*grs'}sw*gwx)rx!_*g!_!`#Np!`#O*g#P;'S*g;'S;=`+Z<%lO*g(El#NyX$Q(Ch(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g(El$ oX#s(Ch(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g*)x$!ga#`*!Y$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`0z!`!a$#l!a#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(K[$#w_#k(Cl$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z*)x$%Vag!*r#s(Ch$f#|$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`$&[!`!a$'f!a#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$&g_#s(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$'qa#r(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`!a$(v!a#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$)R`#r(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(Kd$*`a(r(Ct$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!a%Z!a!b$+e!b#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$+p`$i&j#{(Ch(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z%#`$,}_!|$Ip$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z04f$.X_!S0,v$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(n$/]Z$i&jO!^$0O!^!_$0f!_#i$0O#i#j$0k#j#l$0O#l#m$2^#m#o$0O#o#p$0f#p;'S$0O;'S;=`$4i<%lO$0O(n$0VT_#S$i&jO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c#S$0kO_#S(n$0p[$i&jO!Q&c!Q![$1f![!^&c!_!c&c!c!i$1f!i#T&c#T#Z$1f#Z#o&c#o#p$3|#p;'S&c;'S;=`&w<%lO&c(n$1kZ$i&jO!Q&c!Q![$2^![!^&c!_!c&c!c!i$2^!i#T&c#T#Z$2^#Z#o&c#p;'S&c;'S;=`&w<%lO&c(n$2cZ$i&jO!Q&c!Q![$3U![!^&c!_!c&c!c!i$3U!i#T&c#T#Z$3U#Z#o&c#p;'S&c;'S;=`&w<%lO&c(n$3ZZ$i&jO!Q&c!Q![$0O![!^&c!_!c&c!c!i$0O!i#T&c#T#Z$0O#Z#o&c#p;'S&c;'S;=`&w<%lO&c#S$4PR!Q![$4Y!c!i$4Y#T#Z$4Y#S$4]S!Q![$4Y!c!i$4Y#T#Z$4Y#q#r$0f(n$4lP;=`<%l$0O#1[$4z_!Y#)l$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$6U`#x(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z+;p$7c_$i&j(Wp(Z!b(a+4QOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[$8qk$i&j(Wp(Z!b(T,2j$_#t(e$I[OY%ZYZ&cZr%Zrs&}st%Ztu$8buw%Zwx(rx}%Z}!O$:f!O!Q%Z!Q![$8b![!^%Z!^!_*g!_!c%Z!c!}$8b!}#O%Z#O#P&c#P#R%Z#R#S$8b#S#T%Z#T#o$8b#o#p*g#p$g%Z$g;'S$8b;'S;=`$<l<%lO$8b+d$:qk$i&j(Wp(Z!b$_#tOY%ZYZ&cZr%Zrs&}st%Ztu$:fuw%Zwx(rx}%Z}!O$:f!O!Q%Z!Q![$:f![!^%Z!^!_*g!_!c%Z!c!}$:f!}#O%Z#O#P&c#P#R%Z#R#S$:f#S#T%Z#T#o$:f#o#p*g#p$g%Z$g;'S$:f;'S;=`$<f<%lO$:f+d$<iP;=`<%l$:f07[$<oP;=`<%l$8b#Jf$<{X!_#Hb(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g,#x$=sa(y+JY$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p#q$+e#q;'S%Z;'S;=`+a<%lO%Z)>v$?V_!^(CdvBr$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z?O$@a_!q7`$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[$Aq|$i&j(Wp(Z!b'|0/l$]#t(T,2j(e$I[OX%ZXY+gYZ&cZ[+g[p%Zpq+gqr%Zrs&}st%ZtuEruw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Er![!^%Z!^!_*g!_!c%Z!c!}Er!}#O%Z#O#P&c#P#R%Z#R#SEr#S#T%Z#T#oEr#o#p*g#p$f%Z$f$g+g$g#BYEr#BY#BZ$A`#BZ$ISEr$IS$I_$A`$I_$JTEr$JT$JU$A`$JU$KVEr$KV$KW$A`$KW&FUEr&FU&FV$A`&FV;'SEr;'S;=`I|<%l?HTEr?HT?HU$A`?HUOEr07[$D|k$i&j(Wp(Z!b'}0/l$]#t(T,2j(e$I[OY%ZYZ&cZr%Zrs&}st%ZtuEruw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Er![!^%Z!^!_*g!_!c%Z!c!}Er!}#O%Z#O#P&c#P#R%Z#R#SEr#S#T%Z#T#oEr#o#p*g#p$g%Z$g;'SEr;'S;=`I|<%lOEr",
        tokenizers: [ne, Ue, we, Te, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, Ae, new Le("$S~RRtu[#O#Pg#S#T#|~_P#o#pb~gOx~~jVO#i!P#i#j!U#j#l!P#l#m!q#m;'S!P;'S;=`#v<%lO!P~!UO!U~~!XS!Q![!e!c!i!e#T#Z!e#o#p#Z~!hR!Q![!q!c!i!q#T#Z!q~!tR!Q![!}!c!i!}#T#Z!}~#QR!Q![!P!c!i!P#T#Z!P~#^R!Q![#g!c!i#g#T#Z#g~#jS!Q![#g!c!i#g#T#Z#g#q#r!P~#yP;=`<%l!P~$RO(c~~", 141, 340), new Le("j~RQYZXz{^~^O(Q~~aP!P!Qd~iO(R~~", 25, 323)],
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
          get: ee => ge[ee] || -1
        }, {
          term: 343,
          get: ee => Ge[ee] || -1
        }, {
          term: 95,
          get: ee => re[ee] || -1
        }],
        tokenPrec: 15201
      });
    var Ce = Ne(55088),
      fe = Ne(55060),
      Ie = Ne(55064),
      ie = Ne(55056);
    const Oe = [(0, ie.r)("function ${name}(${params}) {\n\t${}\n}", {
        label: "function",
        detail: "definition",
        type: "keyword"
      }), (0, ie.r)("for (let ${index} = 0; ${index} < ${bound}; ${index}++) {\n\t${}\n}", {
        label: "for",
        detail: "loop",
        type: "keyword"
      }), (0, ie.r)("for (let ${name} of ${collection}) {\n\t${}\n}", {
        label: "for",
        detail: "of loop",
        type: "keyword"
      }), (0, ie.r)("do {\n\t${}\n} while (${})", {
        label: "do",
        detail: "loop",
        type: "keyword"
      }), (0, ie.r)("while (${}) {\n\t${}\n}", {
        label: "while",
        detail: "loop",
        type: "keyword"
      }), (0, ie.r)("try {\n\t${}\n} catch (${error}) {\n\t${}\n}", {
        label: "try",
        detail: "/ catch block",
        type: "keyword"
      }), (0, ie.r)("if (${}) {\n\t${}\n}", {
        label: "if",
        detail: "block",
        type: "keyword"
      }), (0, ie.r)("if (${}) {\n\t${}\n} else {\n\t${}\n}", {
        label: "if",
        detail: "/ else block",
        type: "keyword"
      }), (0, ie.r)("class ${name} {\n\tconstructor(${params}) {\n\t\t${}\n\t}\n}", {
        label: "class",
        detail: "definition",
        type: "keyword"
      }), (0, ie.r)('import {${names}} from "${module}"\n${}', {
        label: "import",
        detail: "named",
        type: "keyword"
      }), (0, ie.r)('import ${name} from "${module}"\n${}', {
        label: "import",
        detail: "default",
        type: "keyword"
      })],
      ce = Oe.concat([(0, ie.r)("interface ${name} {\n\t${}\n}", {
        label: "interface",
        detail: "definition",
        type: "keyword"
      }), (0, ie.r)("type ${name} = ${type}", {
        label: "type",
        detail: "definition",
        type: "keyword"
      }), (0, ie.r)("enum ${name} {\n\t${}\n}", {
        label: "enum",
        detail: "definition",
        type: "keyword"
      })]),
      ae = new Me.o,
      be = new Set(["Script", "Block", "FunctionExpression", "FunctionDeclaration", "ArrowFunction", "MethodDeclaration", "ForStatement"]);

    function eP(ee) {
      return (Pe, Ne) => {
        let Me = Pe.node.getChild("VariableDefinition");
        return Me && Ne(Me, ee), !0
      }
    }
    const PP = ["FunctionDeclaration"],
      NP = {
        FunctionDeclaration: eP("function"),
        ClassDeclaration: eP("class"),
        ClassExpression: () => !0,
        EnumDeclaration: eP("constant"),
        TypeAliasDeclaration: eP("type"),
        NamespaceDeclaration: eP("namespace"),
        VariableDefinition(ee, Pe) {
          ee.matchContext(PP) || Pe(ee, "variable")
        },
        TypeDefinition(ee, Pe) {
          Pe(ee, "type")
        },
        __proto__: null
      };

    function MP(ee, Pe) {
      let Ne = ae.get(Pe);
      if (Ne) return Ne;
      let qe = [],
        ye = !0;

      function Ye(Pe, Ne) {
        let Me = ee.sliceString(Pe.from, Pe.to);
        qe.push({
          label: Me,
          type: Ne
        })
      }
      return Pe.cursor(Me.e.IncludeAnonymous).iterate((Pe => {
        if (ye) ye = !1;
        else if (Pe.name) {
          let ee = NP[Pe.name];
          if (ee && ee(Pe, Ye) || be.has(Pe.name)) return !1
        } else if (Pe.to - Pe.from > 8192) {
          for (let Ne of MP(ee, Pe.node)) qe.push(Ne);
          return !1
        }
      })), ae.set(Pe, qe), qe
    }
    const qP = /^[\w$\xa1-\uffff][\w$\d\xa1-\uffff]*$/,
      yP = ["TemplateString", "String", "RegExp", "LineComment", "BlockComment", "VariableDefinition", "TypeDefinition", "Label", "PropertyDefinition", "PropertyName", "PrivatePropertyDefinition", "PrivatePropertyName", "JSXText", "JSXAttributeValue", "JSXOpenTag", "JSXCloseTag", "JSXSelfClosingTag", ".", "?."];

    function YP(ee) {
      let Pe = (0, Ce.nb)(ee.state).resolveInner(ee.pos, -1);
      if (yP.indexOf(Pe.name) > -1) return null;
      let Ne = "VariableName" == Pe.name || Pe.to - Pe.from < 20 && qP.test(ee.state.sliceDoc(Pe.from, Pe.to));
      if (!Ne && !ee.explicit) return null;
      let Me = [];
      for (let qe = Pe; qe; qe = qe.parent) be.has(qe.name) && (Me = Me.concat(MP(ee.state.doc, qe)));
      return {
        options: Me,
        from: Ne ? Pe.from : ee.pos,
        validFor: qP
      }
    }
    const tP = Ce.g.define({
        name: "javascript",
        parser: Be.configure({
          props: [Ce.W.add({
            IfStatement: (0, Ce.l)({
              except: /^\s*({|else\b)/
            }),
            TryStatement: (0, Ce.l)({
              except: /^\s*({|catch\b|finally\b)/
            }),
            LabeledStatement: Ce.t,
            SwitchBody: ee => {
              let Pe = ee.textAfter,
                Ne = /^\s*\}/.test(Pe),
                Me = /^\s*(case|default)\b/.test(Pe);
              return ee.baseIndent + (Ne ? 0 : Me ? 1 : 2) * ee.unit
            },
            Block: (0, Ce.r)({
              closing: "}"
            }),
            ArrowFunction: ee => ee.baseIndent + ee.unit,
            "TemplateString BlockComment": () => null,
            "Statement Property": (0, Ce.l)({
              except: /^\s*{/
            }),
            JSXElement(ee) {
              let Pe = /^\s*<\//.test(ee.textAfter);
              return ee.lineIndent(ee.node.from) + (Pe ? 0 : ee.unit)
            },
            JSXEscape(ee) {
              let Pe = /\s*\}/.test(ee.textAfter);
              return ee.lineIndent(ee.node.from) + (Pe ? 0 : ee.unit)
            },
            "JSXOpenTag JSXSelfClosingTag": ee => ee.column(ee.node.from) + ee.unit
          }), Ce.G.add({
            "Block ClassBody SwitchBody EnumBody ObjectExpression ArrayExpression ObjectType": Ce.z,
            BlockComment: ee => ({
              from: ee.from + 2,
              to: ee.to - 2
            }),
            JSXElement(ee) {
              let Pe = ee.firstChild;
              if (!Pe || "JSXSelfClosingTag" == Pe.name) return null;
              let Ne = ee.lastChild;
              return {
                from: Pe.to,
                to: Ne.type.isError ? ee.to : Ne.from
              }
            },
            "JSXSelfClosingTag JSXOpenTag"(ee) {
              var Pe;
              let Ne = null === (Pe = ee.firstChild) || void 0 === Pe ? void 0 : Pe.nextSibling,
                Me = ee.lastChild;
              return !Ne || Ne.type.isError ? null : {
                from: Ne.to,
                to: Me.type.isError ? ee.to : Me.from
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
      lP = {
        test: ee => /^JSX/.test(ee.name),
        facet: (0, Ce.p)({
          commentTokens: {
            block: {
              open: "{/*",
              close: "*/}"
            }
          }
        })
      },
      sP = tP.configure({
        dialect: "ts"
      }, "typescript"),
      QP = tP.configure({
        dialect: "jsx",
        props: [Ce.hb.add((ee => ee.isTop ? [lP] : void 0))]
      }),
      xP = tP.configure({
        dialect: "jsx ts",
        props: [Ce.hb.add((ee => ee.isTop ? [lP] : void 0))]
      }, "typescript");
    let RP = ee => ({
      label: ee,
      type: "keyword"
    });
    const LP = "break case const continue default delete export extends false finally in instanceof let new return static super switch this throw true typeof var yield".split(" ").map(RP),
      mP = LP.concat(["declare", "implements", "private", "protected", "public"].map(RP));

    function hP() {
      let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        Pe = ee.jsx ? ee.typescript ? xP : QP : ee.typescript ? sP : tP,
        Ne = ee.typescript ? ce.concat(mP) : Oe.concat(LP);
      return new Ce.h(Pe, [tP.data.of({
        autocomplete: (0, ie.p)(yP, (0, ie.j)(Ne))
      }), tP.data.of({
        autocomplete: YP
      }), ee.jsx ? XP : []])
    }

    function uP(ee, Pe) {
      let Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ee.length;
      for (let Me = null === Pe || void 0 === Pe ? void 0 : Pe.firstChild; Me; Me = Me.nextSibling)
        if ("JSXIdentifier" == Me.name || "JSXBuiltin" == Me.name || "JSXNamespacedName" == Me.name || "JSXMemberExpression" == Me.name) return ee.sliceString(Me.from, Math.min(Me.to, Ne));
      return ""
    }
    const HP = "object" == typeof navigator && /Android\b/.test(navigator.userAgent),
      XP = Ie.i.inputHandler.of(((ee, Pe, Ne, Me, qe) => {
        if ((HP ? ee.composing : ee.compositionStarted) || ee.state.readOnly || Pe != Ne || ">" != Me && "/" != Me || !tP.isActiveAt(ee.state, Pe, -1)) return !1;
        let ye = qe(),
          {
            state: Ye
          } = ye,
          te = Ye.changeByRange((ee => {
            var Pe;
            let Ne, {
                head: qe
              } = ee,
              ye = (0, Ce.nb)(Ye).resolveInner(qe - 1, -1);
            if ("JSXStartTag" == ye.name && (ye = ye.parent), Ye.doc.sliceString(qe - 1, qe) != Me || "JSXAttributeValue" == ye.name && ye.to > qe);
            else {
              if (">" == Me && "JSXFragmentTag" == ye.name) return {
                range: ee,
                changes: {
                  from: qe,
                  insert: "</>"
                }
              };
              if ("/" == Me && "JSXStartCloseTag" == ye.name) {
                let ee = ye.parent,
                  Me = ee.parent;
                if (Me && ee.from == qe - 2 && ((Ne = uP(Ye.doc, Me.firstChild, qe)) || "JSXFragmentTag" == (null === (Pe = Me.firstChild) || void 0 === Pe ? void 0 : Pe.name))) {
                  let ee = `${Ne}>`;
                  return {
                    range: fe.q.cursor(qe + ee.length, -1),
                    changes: {
                      from: qe,
                      insert: ee
                    }
                  }
                }
              } else if (">" == Me) {
                let Pe = function(ee) {
                  for (;;) {
                    if ("JSXOpenTag" == ee.name || "JSXSelfClosingTag" == ee.name || "JSXFragmentTag" == ee.name) return ee;
                    if ("JSXEscape" == ee.name || !ee.parent) return null;
                    ee = ee.parent
                  }
                }(ye);
                if (Pe && "JSXOpenTag" == Pe.name && !/^\/?>|^<\//.test(Ye.doc.sliceString(qe, qe + 2)) && (Ne = uP(Ye.doc, Pe, qe))) return {
                  range: ee,
                  changes: {
                    from: qe,
                    insert: `</${Ne}>`
                  }
                }
              }
            }
            return {
              range: ee
            }
          }));
        return !te.changes.empty && (ee.dispatch([ye, Ye.update(te, {
          userEvent: "input.complete",
          scrollIntoView: !0
        })]), !0)
      }))
  },
  55088: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      D: () => sP,
      G: () => ie,
      K: () => He,
      O: () => Je,
      S: () => pe,
      W: () => ne,
      Z: () => fe,
      _: () => ve,
      bb: () => De,
      c: () => VP,
      d: () => Ae,
      db: () => GP,
      g: () => me,
      h: () => We,
      hb: () => xe,
      jb: () => jP,
      k: () => EP,
      l: () => Be,
      lb: () => ue,
      n: () => WP,
      nb: () => he,
      p: () => Qe,
      r: () => ge,
      t: () => re,
      w: () => XP,
      z: () => Oe
    });
    var Me, qe = Ne(55092),
      ye = Ne(55060),
      Ye = Ne(55064),
      te = Ne(55095),
      le = Ne(55072);
    const se = new qe.i;

    function Qe(ee) {
      return ye.y.define({
        combine: ee ? Pe => Pe.concat(ee) : void 0
      })
    }
    const xe = new qe.i;
    class Re {
      constructor(ee, Pe) {
        let Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [],
          Me = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
        this.data = ee, this.name = Me, ye.u.prototype.hasOwnProperty("tree") || Object.defineProperty(ye.u.prototype, "tree", {
          get() {
            return he(this)
          }
        }), this.parser = Pe, this.extension = [ze.of(this), ye.u.languageData.of(((ee, Pe, Ne) => {
          let Me = Le(ee, Pe, Ne),
            qe = Me.type.prop(se);
          if (!qe) return [];
          let ye = ee.facet(qe),
            Ye = Me.type.prop(xe);
          if (Ye) {
            let qe = Me.resolve(Pe - Me.from, Ne);
            for (let Pe of Ye)
              if (Pe.test(qe, ee)) {
                let Ne = ee.facet(Pe.facet);
                return "replace" == Pe.type ? Ne : Ne.concat(ye)
              }
          }
          return ye
        }))].concat(Ne)
      }
      isActiveAt(ee, Pe) {
        return Le(ee, Pe, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1).type.prop(se) == this.data
      }
      findRegions(ee) {
        let Pe = ee.facet(ze);
        if ((null === Pe || void 0 === Pe ? void 0 : Pe.data) == this.data) return [{
          from: 0,
          to: ee.doc.length
        }];
        if (!Pe || !Pe.allowsNesting) return [];
        let Ne = [],
          Me = (ee, Pe) => {
            if (ee.prop(se) == this.data) return void Ne.push({
              from: Pe,
              to: Pe + ee.length
            });
            let ye = ee.prop(qe.i.mounted);
            if (ye) {
              if (ye.tree.prop(se) == this.data) {
                if (ye.overlay)
                  for (let ee of ye.overlay) Ne.push({
                    from: ee.from + Pe,
                    to: ee.to + Pe
                  });
                else Ne.push({
                  from: Pe,
                  to: Pe + ee.length
                });
                return
              }
              if (ye.overlay) {
                let ee = Ne.length;
                if (Me(ye.tree, ye.overlay[0].from + Pe), Ne.length > ee) return
              }
            }
            for (let Ne = 0; Ne < ee.children.length; Ne++) {
              let ye = ee.children[Ne];
              ye instanceof qe.x && Me(ye, ee.positions[Ne] + Pe)
            }
          };
        return Me(he(ee), 0), Ne
      }
      get allowsNesting() {
        return !0
      }
    }

    function Le(ee, Pe, Ne) {
      let Me = ee.facet(ze),
        ye = he(ee).topNode;
      if (!Me || Me.allowsNesting)
        for (let Ye = ye; Ye; Ye = Ye.enter(Pe, Ne, qe.e.ExcludeBuffers | qe.e.EnterBracketed)) Ye.type.isTop && (ye = Ye);
      return ye
    }
    Re.setState = ye.L.define();
    class me extends Re {
      constructor(ee, Pe, Ne) {
        super(ee, Pe, [], Ne), this.parser = Pe
      }
      static define(ee) {
        let Pe = Qe(ee.languageData);
        return new me(Pe, ee.parser.configure({
          props: [se.add((ee => ee.isTop ? Pe : void 0))]
        }), ee.name)
      }
      configure(ee, Pe) {
        return new me(this.data, this.parser.configure(ee), Pe || this.name)
      }
      get allowsNesting() {
        return this.parser.hasWrappers()
      }
    }

    function he(ee) {
      let Pe = ee.field(Re.state, !1);
      return Pe ? Pe.tree : qe.x.empty
    }

    function ue(ee) {
      let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ee.doc.length;
      var Ne;
      return (null === (Ne = ee.field(Re.state, !1)) || void 0 === Ne ? void 0 : Ne.context.isDone(Pe)) || !1
    }

    function He(ee) {
      let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ee.viewport.to,
        Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 100,
        Me = function(ee, Pe) {
          let Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 50;
          var Me;
          let qe = null === (Me = ee.field(Re.state, !1)) || void 0 === Me ? void 0 : Me.context;
          if (!qe) return null;
          let ye = qe.viewport;
          qe.updateViewport({
            from: 0,
            to: Pe
          });
          let Ye = qe.isDone(Pe) || qe.work(Ne, Pe) ? qe.tree : null;
          return qe.updateViewport(ye), Ye
        }(ee.state, Pe, Ne);
      return Me != he(ee.state) && ee.dispatch({}), !!Me
    }
    class Xe {
      constructor(ee) {
        this.doc = ee, this.cursorPos = 0, this.string = "", this.cursor = ee.iter()
      }
      get length() {
        return this.doc.length
      }
      syncTo(ee) {
        return this.string = this.cursor.next(ee - this.cursorPos).value, this.cursorPos = ee + this.string.length, this.cursorPos - this.string.length
      }
      chunk(ee) {
        return this.syncTo(ee), this.string
      }
      get lineChunks() {
        return !0
      }
      read(ee, Pe) {
        let Ne = this.cursorPos - this.string.length;
        return ee < Ne || Pe >= this.cursorPos ? this.doc.sliceString(ee, Pe) : this.string.slice(ee - Ne, Pe - Ne)
      }
    }
    let de = null;
    class Ve {
      constructor(ee, Pe) {
        let Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [],
          Me = arguments.length > 3 ? arguments[3] : void 0,
          qe = arguments.length > 4 ? arguments[4] : void 0,
          ye = arguments.length > 5 ? arguments[5] : void 0,
          Ye = arguments.length > 6 ? arguments[6] : void 0,
          te = arguments.length > 7 ? arguments[7] : void 0;
        this.parser = ee, this.state = Pe, this.fragments = Ne, this.tree = Me, this.treeLen = qe, this.viewport = ye, this.skipped = Ye, this.scheduleOn = te, this.parse = null, this.tempSkipped = []
      }
      static create(ee, Pe, Ne) {
        return new Ve(ee, Pe, [], qe.x.empty, 0, Ne, [], null)
      }
      startParse() {
        return this.parser.startParse(new Xe(this.state.doc), this.fragments)
      }
      work(ee, Pe) {
        return null != Pe && Pe >= this.state.doc.length && (Pe = void 0), this.tree != qe.x.empty && this.isDone(null !== Pe && void 0 !== Pe ? Pe : this.state.doc.length) ? (this.takeTree(), !0) : this.withContext((() => {
          var Ne;
          if ("number" == typeof ee) {
            let Pe = Date.now() + ee;
            ee = () => Date.now() > Pe
          }
          for (this.parse || (this.parse = this.startParse()), null != Pe && (null == this.parse.stoppedAt || this.parse.stoppedAt > Pe) && Pe < this.state.doc.length && this.parse.stopAt(Pe);;) {
            let Me = this.parse.advance();
            if (Me) {
              if (this.fragments = this.withoutTempSkipped(qe.t.addTree(Me, this.fragments, null != this.parse.stoppedAt)), this.treeLen = null !== (Ne = this.parse.stoppedAt) && void 0 !== Ne ? Ne : this.state.doc.length, this.tree = Me, this.parse = null, !(this.treeLen < (null !== Pe && void 0 !== Pe ? Pe : this.state.doc.length))) return !0;
              this.parse = this.startParse()
            }
            if (ee()) return !1
          }
        }))
      }
      takeTree() {
        let ee, Pe;
        this.parse && (ee = this.parse.parsedPos) >= this.treeLen && ((null == this.parse.stoppedAt || this.parse.stoppedAt > ee) && this.parse.stopAt(ee), this.withContext((() => {
          for (; !(Pe = this.parse.advance()););
        })), this.treeLen = ee, this.tree = Pe, this.fragments = this.withoutTempSkipped(qe.t.addTree(this.tree, this.fragments, !0)), this.parse = null)
      }
      withContext(ee) {
        let Pe = de;
        de = this;
        try {
          return ee()
        } finally {
          de = Pe
        }
      }
      withoutTempSkipped(ee) {
        for (let Pe; Pe = this.tempSkipped.pop();) ee = Fe(ee, Pe.from, Pe.to);
        return ee
      }
      changes(ee, Pe) {
        let {
          fragments: Ne,
          tree: Me,
          treeLen: ye,
          viewport: Ye,
          skipped: te
        } = this;
        if (this.takeTree(), !ee.empty) {
          let Pe = [];
          if (ee.iterChangedRanges(((ee, Ne, Me, qe) => Pe.push({
              fromA: ee,
              toA: Ne,
              fromB: Me,
              toB: qe
            }))), Ne = qe.t.applyChanges(Ne, Pe), Me = qe.x.empty, ye = 0, Ye = {
              from: ee.mapPos(Ye.from, -1),
              to: ee.mapPos(Ye.to, 1)
            }, this.skipped.length) {
            te = [];
            for (let Pe of this.skipped) {
              let Ne = ee.mapPos(Pe.from, 1),
                Me = ee.mapPos(Pe.to, -1);
              Ne < Me && te.push({
                from: Ne,
                to: Me
              })
            }
          }
        }
        return new Ve(this.parser, Pe, Ne, Me, ye, Ye, te, this.scheduleOn)
      }
      updateViewport(ee) {
        if (this.viewport.from == ee.from && this.viewport.to == ee.to) return !1;
        this.viewport = ee;
        let Pe = this.skipped.length;
        for (let Ne = 0; Ne < this.skipped.length; Ne++) {
          let {
            from: Pe,
            to: Me
          } = this.skipped[Ne];
          Pe < ee.to && Me > ee.from && (this.fragments = Fe(this.fragments, Pe, Me), this.skipped.splice(Ne--, 1))
        }
        return !(this.skipped.length >= Pe) && (this.reset(), !0)
      }
      reset() {
        this.parse && (this.takeTree(), this.parse = null)
      }
      skipUntilInView(ee, Pe) {
        this.skipped.push({
          from: ee,
          to: Pe
        })
      }
      static getSkippingParser(ee) {
        return new class extends qe.s {
          createParse(Pe, Ne, Me) {
            let ye = Me[0].from,
              Ye = Me[Me.length - 1].to;
            return {
              parsedPos: ye,
              advance() {
                let Pe = de;
                if (Pe) {
                  for (let ee of Me) Pe.tempSkipped.push(ee);
                  ee && (Pe.scheduleOn = Pe.scheduleOn ? Promise.all([Pe.scheduleOn, ee]) : ee)
                }
                return this.parsedPos = Ye, new qe.x(qe.n.none, [], [], Ye - ye)
              },
              stoppedAt: null,
              stopAt() {}
            }
          }
        }
      }
      isDone(ee) {
        ee = Math.min(ee, this.state.doc.length);
        let Pe = this.fragments;
        return this.treeLen >= ee && Pe.length && 0 == Pe[0].from && Pe[0].to >= ee
      }
      static get() {
        return de
      }
    }

    function Fe(ee, Pe, Ne) {
      return qe.t.applyChanges(ee, [{
        fromA: Pe,
        toA: Ne,
        fromB: Pe,
        toB: Ne
      }])
    }
    class Se {
      constructor(ee) {
        this.context = ee, this.tree = ee.tree
      }
      apply(ee) {
        if (!ee.docChanged && this.tree == this.context.tree) return this;
        let Pe = this.context.changes(ee.changes, ee.state),
          Ne = this.context.treeLen == ee.startState.doc.length ? void 0 : Math.max(ee.changes.mapPos(this.context.treeLen), Pe.viewport.to);
        return Pe.work(20, Ne) || Pe.takeTree(), new Se(Pe)
      }
      static init(ee) {
        let Pe = Math.min(3e3, ee.doc.length),
          Ne = Ve.create(ee.facet(ze).parser, ee, {
            from: 0,
            to: Pe
          });
        return Ne.work(20, Pe) || Ne.takeTree(), new Se(Ne)
      }
    }
    Re.state = ye.M.define({
      create: Se.init,
      update(ee, Pe) {
        for (let Ne of Pe.effects)
          if (Ne.is(Re.setState)) return Ne.value;
        return Pe.startState.facet(ze) != Pe.state.facet(ze) ? Se.init(Pe.state) : ee.apply(Pe)
      }
    });
    let Ze = ee => {
      let Pe = setTimeout((() => ee()), 500);
      return () => clearTimeout(Pe)
    };
    "undefined" != typeof requestIdleCallback && (Ze = ee => {
      let Pe = -1,
        Ne = setTimeout((() => {
          Pe = requestIdleCallback(ee, {
            timeout: 400
          })
        }), 100);
      return () => Pe < 0 ? clearTimeout(Ne) : cancelIdleCallback(Pe)
    });
    const je = "undefined" != typeof navigator && (null === (Me = navigator.scheduling) || void 0 === Me ? void 0 : Me.isInputPending) ? () => navigator.scheduling.isInputPending() : null,
      Ke = Ye.n.fromClass(class {
        constructor(ee) {
          this.view = ee, this.working = null, this.workScheduled = 0, this.chunkEnd = -1, this.chunkBudget = -1, this.work = this.work.bind(this), this.scheduleWork()
        }
        update(ee) {
          let Pe = this.view.state.field(Re.state).context;
          (Pe.updateViewport(ee.view.viewport) || this.view.viewport.to > Pe.treeLen) && this.scheduleWork(), (ee.docChanged || ee.selectionSet) && (this.view.hasFocus && (this.chunkBudget += 50), this.scheduleWork()), this.checkAsyncSchedule(Pe)
        }
        scheduleWork() {
          if (this.working) return;
          let {
            state: ee
          } = this.view, Pe = ee.field(Re.state);
          Pe.tree == Pe.context.tree && Pe.context.isDone(ee.doc.length) || (this.working = Ze(this.work))
        }
        work(ee) {
          this.working = null;
          let Pe = Date.now();
          if (this.chunkEnd < Pe && (this.chunkEnd < 0 || this.view.hasFocus) && (this.chunkEnd = Pe + 3e4, this.chunkBudget = 3e3), this.chunkBudget <= 0) return;
          let {
            state: Ne,
            viewport: {
              to: Me
            }
          } = this.view, qe = Ne.field(Re.state);
          if (qe.tree == qe.context.tree && qe.context.isDone(Me + 1e5)) return;
          let ye = Date.now() + Math.min(this.chunkBudget, 100, ee && !je ? Math.max(25, ee.timeRemaining() - 5) : 1e9),
            Ye = qe.context.treeLen < Me && Ne.doc.length > Me + 1e3,
            te = qe.context.work((() => je && je() || Date.now() > ye), Me + (Ye ? 0 : 1e5));
          this.chunkBudget -= Date.now() - Pe, (te || this.chunkBudget <= 0) && (qe.context.takeTree(), this.view.dispatch({
            effects: Re.setState.of(new Se(qe.context))
          })), this.chunkBudget > 0 && (!te || Ye) && this.scheduleWork(), this.checkAsyncSchedule(qe.context)
        }
        checkAsyncSchedule(ee) {
          ee.scheduleOn && (this.workScheduled++, ee.scheduleOn.then((() => this.scheduleWork())).catch((ee => (0, Ye.V)(this.view.state, ee))).then((() => this.workScheduled--)), ee.scheduleOn = null)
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
      ze = ye.y.define({
        combine: ee => ee.length ? ee[0] : null,
        enables: ee => [Re.state, Ke, Ye.i.contentAttributes.compute([ee], (Pe => {
          let Ne = Pe.facet(ee);
          return Ne && Ne.name ? {
            "data-language": Ne.name
          } : {}
        }))]
      });
    class We {
      constructor(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        this.language = ee, this.support = Pe, this.extension = [ee, Pe]
      }
    }
    const ke = ye.y.define(),
      De = ye.y.define({
        combine: ee => {
          if (!ee.length) return "  ";
          let Pe = ee[0];
          if (!Pe || /\S/.test(Pe) || Array.from(Pe).some((ee => ee != Pe[0]))) throw new Error("Invalid indent unit: " + JSON.stringify(ee[0]));
          return Pe
        }
      });

    function Je(ee) {
      let Pe = ee.facet(De);
      return 9 == Pe.charCodeAt(0) ? ee.tabSize * Pe.length : Pe.length
    }

    function ve(ee, Pe) {
      let Ne = "",
        Me = ee.tabSize,
        qe = ee.facet(De)[0];
      if ("\t" == qe) {
        for (; Pe >= Me;) Ne += "\t", Pe -= Me;
        qe = " "
      }
      for (let ye = 0; ye < Pe; ye++) Ne += qe;
      return Ne
    }

    function pe(ee, Pe) {
      ee instanceof ye.u && (ee = new Ae(ee));
      for (let Me of ee.state.facet(ke)) {
        let Ne = Me(ee, Pe);
        if (void 0 !== Ne) return Ne
      }
      let Ne = he(ee.state);
      return Ne.length >= Pe ? function(ee, Pe, Ne) {
        let Me = Pe.resolveStack(Ne),
          qe = Pe.resolveInner(Ne, -1).resolve(Ne, 0).enterUnfinishedNodesBefore(Ne);
        if (qe != Me.node) {
          let ee = [];
          for (let Pe = qe; Pe && !(Pe.from < Me.node.from || Pe.to > Me.node.to || Pe.from == Me.node.from && Pe.type == Me.node.type); Pe = Pe.parent) ee.push(Pe);
          for (let Pe = ee.length - 1; Pe >= 0; Pe--) Me = {
            node: ee[Pe],
            next: Me
          }
        }
        return Ue(Me, ee, Ne)
      }(ee, Ne, Pe) : null
    }
    class Ae {
      constructor(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.state = ee, this.options = Pe, this.unit = Je(ee)
      }
      lineAt(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          Ne = this.state.doc.lineAt(ee),
          {
            simulateBreak: Me,
            simulateDoubleBreak: qe
          } = this.options;
        return null != Me && Me >= Ne.from && Me <= Ne.to ? qe && Me == ee ? {
          text: "",
          from: ee
        } : (Pe < 0 ? Me < ee : Me <= ee) ? {
          text: Ne.text.slice(Me - Ne.from),
          from: Me
        } : {
          text: Ne.text.slice(0, Me - Ne.from),
          from: Ne.from
        } : Ne
      }
      textAfterPos(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        if (this.options.simulateDoubleBreak && ee == this.options.simulateBreak) return "";
        let {
          text: Ne,
          from: Me
        } = this.lineAt(ee, Pe);
        return Ne.slice(ee - Me, Math.min(Ne.length, ee + 100 - Me))
      }
      column(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          {
            text: Ne,
            from: Me
          } = this.lineAt(ee, Pe),
          qe = this.countColumn(Ne, ee - Me),
          ye = this.options.overrideIndentation ? this.options.overrideIndentation(Me) : -1;
        return ye > -1 && (qe += ye - this.countColumn(Ne, Ne.search(/\S|$/))), qe
      }
      countColumn(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ee.length;
        return (0, ye.db)(ee, this.state.tabSize, Pe)
      }
      lineIndent(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          {
            text: Ne,
            from: Me
          } = this.lineAt(ee, Pe),
          qe = this.options.overrideIndentation;
        if (qe) {
          let ee = qe(Me);
          if (ee > -1) return ee
        }
        return this.countColumn(Ne, Ne.search(/\S|$/))
      }
      get simulatedBreak() {
        return this.options.simulateBreak || null
      }
    }
    const ne = new qe.i;

    function Ue(ee, Pe, Ne) {
      for (let Me = ee; Me; Me = Me.next) {
        let ee = we(Me.node);
        if (ee) return ee(Te.create(Pe, Ne, Me))
      }
      return 0
    }

    function we(ee) {
      let Pe = ee.type.prop(ne);
      if (Pe) return Pe;
      let Ne, Me = ee.firstChild;
      if (Me && (Ne = Me.type.prop(qe.i.closedBy))) {
        let Pe = ee.lastChild,
          Me = Pe && Ne.indexOf(Pe.name) > -1;
        return ee => Ge(ee, !0, 1, void 0, Me && ! function(ee) {
          return ee.pos == ee.options.simulateBreak && ee.options.simulateDoubleBreak
        }(ee) ? Pe.from : void 0)
      }
      return null == ee.parent ? Ee : null
    }

    function Ee() {
      return 0
    }
    class Te extends Ae {
      constructor(ee, Pe, Ne) {
        super(ee.state, ee.options), this.base = ee, this.pos = Pe, this.context = Ne
      }
      get node() {
        return this.context.node
      }
      static create(ee, Pe, Ne) {
        return new Te(ee, Pe, Ne)
      }
      get textAfter() {
        return this.textAfterPos(this.pos)
      }
      get baseIndent() {
        return this.baseIndentFor(this.node)
      }
      baseIndentFor(ee) {
        let Pe = this.state.doc.lineAt(ee.from);
        for (;;) {
          let Ne = ee.resolve(Pe.from);
          for (; Ne.parent && Ne.parent.from == Ne.from;) Ne = Ne.parent;
          if (oe(Ne, ee)) break;
          Pe = this.state.doc.lineAt(Ne.from)
        }
        return this.lineIndent(Pe.from)
      }
      continue () {
        return Ue(this.context.next, this.base, this.pos)
      }
    }

    function oe(ee, Pe) {
      for (let Ne = Pe; Ne; Ne = Ne.parent)
        if (ee == Ne) return !0;
      return !1
    }

    function ge(ee) {
      let {
        closing: Pe,
        align: Ne = !0,
        units: Me = 1
      } = ee;
      return ee => Ge(ee, Ne, Me, Pe)
    }

    function Ge(ee, Pe, Ne, Me, qe) {
      let ye = ee.textAfter,
        Ye = ye.match(/^\s*/)[0].length,
        te = Me && ye.slice(Ye, Ye + Me.length) == Me || qe == ee.pos + Ye,
        le = Pe ? function(ee) {
          let Pe = ee.node,
            Ne = Pe.childAfter(Pe.from),
            Me = Pe.lastChild;
          if (!Ne) return null;
          let qe = ee.options.simulateBreak,
            ye = ee.state.doc.lineAt(Ne.from),
            Ye = null == qe || qe <= ye.from ? ye.to : Math.min(ye.to, qe);
          for (let te = Ne.to;;) {
            let ee = Pe.childAfter(te);
            if (!ee || ee == Me) return null;
            if (!ee.type.isSkipped) {
              if (ee.from >= Ye) return null;
              let Pe = /^ */.exec(ye.text.slice(Ne.to - ye.from))[0].length;
              return {
                from: Ne.from,
                to: Ne.to + Pe
              }
            }
            te = ee.to
          }
        }(ee) : null;
      return le ? te ? ee.column(le.from) : ee.column(le.to) : ee.baseIndent + (te ? 0 : ee.unit * Ne)
    }
    const re = ee => ee.baseIndent;

    function Be() {
      let {
        except: ee,
        units: Pe = 1
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return Ne => {
        let Me = ee && ee.test(Ne.textAfter);
        return Ne.baseIndent + (Me ? 0 : Pe * Ne.unit)
      }
    }
    const Ce = 200;

    function fe() {
      return ye.u.transactionFilter.of((ee => {
        if (!ee.docChanged || !ee.isUserEvent("input.type") && !ee.isUserEvent("input.complete")) return ee;
        let Pe = ee.startState.languageDataAt("indentOnInput", ee.startState.selection.main.head);
        if (!Pe.length) return ee;
        let Ne = ee.newDoc,
          {
            head: Me
          } = ee.newSelection.main,
          qe = Ne.lineAt(Me);
        if (Me > qe.from + Ce) return ee;
        let ye = Ne.sliceString(qe.from, Me);
        if (!Pe.some((ee => ee.test(ye)))) return ee;
        let {
          state: Ye
        } = ee, te = -1, le = [];
        for (let {
            head: se
          }
          of Ye.selection.FR) {
          let ee = Ye.doc.lineAt(se);
          if (ee.from == te) continue;
          te = ee.from;
          let Pe = pe(Ye, ee.from);
          if (null == Pe) continue;
          let Ne = /^\s*/.exec(ee.text)[0],
            Me = ve(Ye, Pe);
          Ne != Me && le.push({
            from: ee.from,
            to: ee.from + Ne.length,
            insert: Me
          })
        }
        return le.length ? [ee, {
          changes: le,
          sequential: !0
        }] : ee
      }))
    }
    const Ie = ye.y.define(),
      ie = new qe.i;

    function Oe(ee) {
      let Pe = ee.firstChild,
        Ne = ee.lastChild;
      return Pe && Pe.to < Ne.from ? {
        from: Pe.to,
        to: Ne.type.isError ? ee.to : Ne.from
      } : null
    }

    function ce(ee) {
      let Pe = ee.lastChild;
      return Pe && Pe.to == ee.to && Pe.type.isError
    }

    function ae(ee, Pe, Ne) {
      for (let Me of ee.facet(Ie)) {
        let qe = Me(ee, Pe, Ne);
        if (qe) return qe
      }
      return function(ee, Pe, Ne) {
        let Me = he(ee);
        if (Me.length < Ne) return null;
        let qe = null;
        for (let ye = Me.resolveStack(Ne, 1); ye; ye = ye.next) {
          let Ye = ye.node;
          if (Ye.to <= Ne || Ye.from > Ne) continue;
          if (qe && Ye.from < Pe) break;
          let te = Ye.type.prop(ie);
          if (te && (Ye.to < Me.length - 50 || Me.length == ee.doc.length || !ce(Ye))) {
            let Me = te(Ye, ee);
            Me && Me.from <= Ne && Me.from >= Pe && Me.to > Ne && (qe = Me)
          }
        }
        return qe
      }(ee, Pe, Ne)
    }

    function be(ee, Pe) {
      let Ne = Pe.mapPos(ee.from, 1),
        Me = Pe.mapPos(ee.to, -1);
      return Ne >= Me ? void 0 : {
        from: Ne,
        to: Me
      }
    }
    const eP = ye.L.define({
        map: be
      }),
      PP = ye.L.define({
        map: be
      });

    function NP(ee) {
      let Pe = [];
      for (let {
          head: Ne
        }
        of ee.state.selection.FR) Pe.some((ee => ee.from <= Ne && ee.to >= Ne)) || Pe.push(ee.lineBlockAt(Ne));
      return Pe
    }
    const MP = ye.M.define({
      create: () => Ye.c.none,
      update(ee, Pe) {
        Pe.isUserEvent("delete") && Pe.changes.iterChangedRanges(((Pe, Ne) => ee = qP(ee, Pe, Ne))), ee = ee.map(Pe.changes);
        for (let Ne of Pe.effects)
          if (Ne.is(eP) && !YP(ee, Ne.value.from, Ne.value.to)) {
            let {
              preparePlaceholder: Me
            } = Pe.state.facet(xP), qe = Me ? Ye.c.replace({
              widget: new hP(Me(Pe.state, Ne.value))
            }) : mP;
            ee = ee.update({
              add: [qe.range(Ne.value.from, Ne.value.to)]
            })
          } else Ne.is(PP) && (ee = ee.update({
            filter: (ee, Pe) => Ne.value.from != ee || Ne.value.to != Pe,
            filterFrom: Ne.value.from,
            filterTo: Ne.value.to
          }));
        return Pe.selection && (ee = qP(ee, Pe.selection.main.head)), ee
      },
      provide: ee => Ye.i.IP.from(ee),
      toJSON(ee, Pe) {
        let Ne = [];
        return ee.between(0, Pe.doc.length, ((ee, Pe) => {
          Ne.push(ee, Pe)
        })), Ne
      },
      fromJSON(ee) {
        if (!Array.isArray(ee) || ee.length % 2) throw new RangeError("Invalid JSON for fold state");
        let Pe = [];
        for (let Ne = 0; Ne < ee.length;) {
          let Me = ee[Ne++],
            qe = ee[Ne++];
          if ("number" != typeof Me || "number" != typeof qe) throw new RangeError("Invalid JSON for fold state");
          Pe.push(mP.range(Me, qe))
        }
        return Ye.c.set(Pe, !0)
      }
    });

    function qP(ee, Pe) {
      let Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Pe,
        Me = !1;
      return ee.between(Pe, Ne, ((ee, qe) => {
        ee < Ne && qe > Pe && (Me = !0)
      })), Me ? ee.update({
        filterFrom: Pe,
        filterTo: Ne,
        filter: (ee, Me) => ee >= Ne || Me <= Pe
      }) : ee
    }

    function yP(ee, Pe, Ne) {
      var Me;
      let qe = null;
      return null === (Me = ee.field(MP, !1)) || void 0 === Me || Me.between(Pe, Ne, ((ee, Pe) => {
        (!qe || qe.from > ee) && (qe = {
          from: ee,
          to: Pe
        })
      })), qe
    }

    function YP(ee, Pe, Ne) {
      let Me = !1;
      return ee.between(Pe, Pe, ((ee, qe) => {
        ee == Pe && qe == Ne && (Me = !0)
      })), Me
    }

    function tP(ee, Pe) {
      return ee.field(MP, !1) ? Pe : Pe.concat(ye.L.appendConfig.of(RP()))
    }

    function lP(ee, Pe) {
      let Ne = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
        Me = ee.state.doc.lineAt(Pe.from).number,
        qe = ee.state.doc.lineAt(Pe.to).number;
      return Ye.i.announce.of(`${ee.state.phrase(Ne?"Folded lines":"Unfolded lines")} ${Me} ${ee.state.phrase("to")} ${qe}.`)
    }
    const sP = [{
        key: "Ctrl-Shift-[",
        mac: "Cmd-Alt-[",
        run: ee => {
          for (let Pe of NP(ee)) {
            let Ne = ae(ee.state, Pe.from, Pe.to);
            if (Ne) return ee.dispatch({
              effects: tP(ee.state, [eP.of(Ne), lP(ee, Ne)])
            }), !0
          }
          return !1
        }
      }, {
        key: "Ctrl-Shift-]",
        mac: "Cmd-Alt-]",
        run: ee => {
          if (!ee.state.field(MP, !1)) return !1;
          let Pe = [];
          for (let Ne of NP(ee)) {
            let Me = yP(ee.state, Ne.from, Ne.to);
            Me && Pe.push(PP.of(Me), lP(ee, Me, !1))
          }
          return Pe.length && ee.dispatch({
            effects: Pe
          }), Pe.length > 0
        }
      }, {
        key: "Ctrl-Alt-[",
        run: ee => {
          let {
            state: Pe
          } = ee, Ne = [];
          for (let Me = 0; Me < Pe.doc.length;) {
            let qe = ee.lineBlockAt(Me),
              ye = ae(Pe, qe.from, qe.to);
            ye && Ne.push(eP.of(ye)), Me = (ye ? ee.lineBlockAt(ye.to) : qe).to + 1
          }
          return Ne.length && ee.dispatch({
            effects: tP(ee.state, Ne)
          }), !!Ne.length
        }
      }, {
        key: "Ctrl-Alt-]",
        run: ee => {
          let Pe = ee.state.field(MP, !1);
          if (!Pe || !Pe.size) return !1;
          let Ne = [];
          return Pe.between(0, ee.state.doc.length, ((ee, Pe) => {
            Ne.push(PP.of({
              from: ee,
              to: Pe
            }))
          })), ee.dispatch({
            effects: Ne
          }), !0
        }
      }],
      QP = {
        placeholderDOM: null,
        preparePlaceholder: null,
        placeholderText: "\u2026"
      },
      xP = ye.y.define({
        combine: ee => (0, ye.ab)(ee, QP)
      });

    function RP(ee) {
      let Pe = [MP, dP];
      return ee && Pe.push(xP.of(ee)), Pe
    }

    function LP(ee, Pe) {
      let {
        state: Ne
      } = ee, Me = Ne.facet(xP), qe = Pe => {
        let Ne = ee.lineBlockAt(ee.posAtDOM(Pe.target)),
          Me = yP(ee.state, Ne.from, Ne.to);
        Me && ee.dispatch({
          effects: PP.of(Me)
        }), Pe.preventDefault()
      };
      if (Me.placeholderDOM) return Me.placeholderDOM(ee, qe, Pe);
      let ye = document.createElement("span");
      return ye.textContent = Me.placeholderText, ye.setAttribute("aria-label", Ne.phrase("folded code")), ye.title = Ne.phrase("unfold"), ye.className = "cm-foldPlaceholder", ye.onclick = qe, ye
    }
    const mP = Ye.c.replace({
      widget: new class extends Ye.q {
        toDOM(ee) {
          return LP(ee, null)
        }
      }
    });
    class hP extends Ye.q {
      constructor(ee) {
        super(), this.value = ee
      }
      eq(ee) {
        return this.value == ee.value
      }
      toDOM(ee) {
        return LP(ee, this.value)
      }
    }
    const uP = {
      openText: "\u2304",
      closedText: "\u203a",
      markerDOM: null,
      domEventHandlers: {},
      foldingChanged: () => !1
    };
    class HP extends Ye.j {
      constructor(ee, Pe) {
        super(), this.config = ee, this.open = Pe
      }
      eq(ee) {
        return this.config == ee.config && this.open == ee.open
      }
      toDOM(ee) {
        if (this.config.markerDOM) return this.config.markerDOM(this.open);
        let Pe = document.createElement("span");
        return Pe.textContent = this.open ? this.config.openText : this.config.closedText, Pe.title = ee.state.phrase(this.open ? "Fold line" : "Unfold line"), Pe
      }
    }

    function XP() {
      let ee = {
          ...uP,
          ...arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}
        },
        Pe = new HP(ee, !0),
        Ne = new HP(ee, !1),
        Me = Ye.n.fromClass(class {
          constructor(ee) {
            this.from = ee.viewport.from, this.markers = this.buildMarkers(ee)
          }
          update(Pe) {
            (Pe.docChanged || Pe.viewportChanged || Pe.startState.facet(ze) != Pe.state.facet(ze) || Pe.startState.field(MP, !1) != Pe.state.field(MP, !1) || he(Pe.startState) != he(Pe.state) || ee.foldingChanged(Pe)) && (this.markers = this.buildMarkers(Pe.view))
          }
          buildMarkers(ee) {
            let Me = new ye.E;
            for (let qe of ee.viewportLineBlocks) {
              let ye = yP(ee.state, qe.from, qe.to) ? Ne : ae(ee.state, qe.from, qe.to) ? Pe : null;
              ye && Me.add(qe.from, qe.from, ye)
            }
            return Me.finish()
          }
        }),
        {
          domEventHandlers: qe
        } = ee;
      return [Me, (0, Ye.D)({
        class: "cm-foldGutter",
        markers(ee) {
          var Pe;
          return (null === (Pe = ee.plugin(Me)) || void 0 === Pe ? void 0 : Pe.markers) || ye.H.empty
        },
        initialSpacer: () => new HP(ee, !1),
        domEventHandlers: {
          ...qe,
          click: (ee, Pe, Ne) => {
            if (qe.click && qe.click(ee, Pe, Ne)) return !0;
            let Me = yP(ee.state, Pe.from, Pe.to);
            if (Me) return ee.dispatch({
              effects: PP.of(Me)
            }), !0;
            let ye = ae(ee.state, Pe.from, Pe.to);
            return !!ye && (ee.dispatch({
              effects: eP.of(ye)
            }), !0)
          }
        }
      }), RP()]
    }
    const dP = Ye.i.baseTheme({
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
    class VP {
      constructor(ee, Pe) {
        let Ne;

        function Me(ee) {
          let Pe = le.e.newName();
          return (Ne || (Ne = Object.create(null)))["." + Pe] = ee, Pe
        }
        this.specs = ee;
        const qe = "string" == typeof Pe.all ? Pe.all : Pe.all ? Me(Pe.all) : void 0,
          ye = Pe.scope;
        this.scope = ye instanceof Re ? ee => ee.prop(se) == ye.data : ye ? ee => ee == ye : void 0, this.style = (0, te.j)(ee.map((ee => ({
          tag: ee.tag,
          class: ee.class || Me(Object.assign({}, ee, {
            tag: null
          }))
        }))), {
          all: qe
        }).style, this.module = Ne ? new le.e(Ne) : null, this.themeType = Pe.themeType
      }
      static define(ee, Pe) {
        return new VP(ee, Pe || {})
      }
    }
    const FP = ye.y.define(),
      SP = ye.y.define({
        combine: ee => ee.length ? [ee[0]] : null
      });

    function ZP(ee) {
      let Pe = ee.facet(FP);
      return Pe.length ? Pe : ee.facet(SP)
    }

    function jP(ee, Pe) {
      let Ne, Me = [zP];
      return ee instanceof VP && (ee.module && Me.push(Ye.i.styleModule.of(ee.module)), Ne = ee.themeType), (null === Pe || void 0 === Pe ? void 0 : Pe.fallback) ? Me.push(SP.of(ee)) : Ne ? Me.push(FP.computeN([Ye.i.darkTheme], (Pe => Pe.facet(Ye.i.darkTheme) == ("dark" == Ne) ? [ee] : []))) : Me.push(FP.of(ee)), Me
    }
    class KP {
      constructor(ee) {
        this.markCache = Object.create(null), this.tree = he(ee.state), this.IP = this.buildDeco(ee, ZP(ee.state)), this.decoratedTo = ee.viewport.to
      }
      update(ee) {
        let Pe = he(ee.state),
          Ne = ZP(ee.state),
          Me = Ne != ZP(ee.startState),
          {
            viewport: qe
          } = ee.view,
          ye = ee.changes.mapPos(this.decoratedTo, 1);
        Pe.length < qe.to && !Me && Pe.type == this.tree.type && ye >= qe.to ? (this.IP = this.IP.map(ee.changes), this.decoratedTo = ye) : (Pe != this.tree || ee.viewportChanged || Me) && (this.tree = Pe, this.IP = this.buildDeco(ee.view, Ne), this.decoratedTo = qe.to)
      }
      buildDeco(ee, Pe) {
        if (!Pe || !this.tree.length) return Ye.c.none;
        let Ne = new ye.E;
        for (let {
            from: Me,
            to: qe
          }
          of ee.pNe)(0, te.d)(this.tree, Pe, ((ee, Pe, Me) => {
          Ne.add(ee, Pe, this.markCache[Me] || (this.markCache[Me] = Ye.c.mark({
            class: Me
          })))
        }), Me, qe);
        return Ne.finish()
      }
    }
    const zP = ye.D.high(Ye.n.fromClass(KP, {
        IP: ee => ee.IP
      })),
      WP = VP.define([{
        tag: te.l.meta,
        color: "#404740"
      }, {
        tag: te.l.link,
        textDecoration: "underline"
      }, {
        tag: te.l.heading,
        textDecoration: "underline",
        fontWeight: "bold"
      }, {
        tag: te.l.emphasis,
        fontStyle: "italic"
      }, {
        tag: te.l.strong,
        fontWeight: "bold"
      }, {
        tag: te.l.strikethrough,
        textDecoration: "line-through"
      }, {
        tag: te.l.keyword,
        color: "#708"
      }, {
        tag: [te.l.atom, te.l.bool, te.l.url, te.l.contentSeparator, te.l.labelName],
        color: "#219"
      }, {
        tag: [te.l.literal, te.l.inserted],
        color: "#164"
      }, {
        tag: [te.l.string, te.l.deleted],
        color: "#a11"
      }, {
        tag: [te.l.regexp, te.l.escape, te.l.special(te.l.string)],
        color: "#e40"
      }, {
        tag: te.l.definition(te.l.variableName),
        color: "#00f"
      }, {
        tag: te.l.local(te.l.variableName),
        color: "#30a"
      }, {
        tag: [te.l.typeName, te.l.namespace],
        color: "#085"
      }, {
        tag: te.l.className,
        color: "#167"
      }, {
        tag: [te.l.special(te.l.variableName), te.l.macroName],
        color: "#256"
      }, {
        tag: te.l.definition(te.l.propertyName),
        color: "#00c"
      }, {
        tag: te.l.comment,
        color: "#940"
      }, {
        tag: te.l.invalid,
        color: "#f00"
      }]),
      kP = Ye.i.baseTheme({
        "&.cm-focused .cm-matchingBracket": {
          backgroundColor: "#328c8252"
        },
        "&.cm-focused .cm-nonmatchingBracket": {
          backgroundColor: "#bb555544"
        }
      }),
      DP = 1e4,
      JP = "()[]{}",
      vP = ye.y.define({
        combine: ee => (0, ye.ab)(ee, {
          afterCursor: !0,
          brackets: JP,
          maxScanDistance: DP,
          renderMatch: nP
        })
      }),
      pP = Ye.c.mark({
        class: "cm-matchingBracket"
      }),
      AP = Ye.c.mark({
        class: "cm-nonmatchingBracket"
      });

    function nP(ee) {
      let Pe = [],
        Ne = ee.matched ? pP : AP;
      return Pe.push(Ne.range(ee.start.from, ee.start.to)), ee.end && Pe.push(Ne.range(ee.end.from, ee.end.to)), Pe
    }

    function UP(ee) {
      let Pe = [],
        Ne = ee.facet(vP);
      for (let Me of ee.selection.FR) {
        if (!Me.empty) continue;
        let qe = GP(ee, Me.head, -1, Ne) || Me.head > 0 && GP(ee, Me.head - 1, 1, Ne) || Ne.afterCursor && (GP(ee, Me.head, 1, Ne) || Me.head < ee.doc.length && GP(ee, Me.head + 1, -1, Ne));
        qe && (Pe = Pe.concat(Ne.renderMatch(qe, ee)))
      }
      return Ye.c.set(Pe, !0)
    }
    const wP = [Ye.n.fromClass(class {
      constructor(ee) {
        this.paused = !1, this.IP = UP(ee.state)
      }
      update(ee) {
        (ee.docChanged || ee.selectionSet || this.paused) && (ee.view.composing ? (this.IP = this.IP.map(ee.changes), this.paused = !0) : (this.IP = UP(ee.state), this.paused = !1))
      }
    }, {
      IP: ee => ee.IP
    }), kP];

    function EP() {
      let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [vP.of(ee), wP]
    }
    const TP = new qe.i;

    function oP(ee, Pe, Ne) {
      let Me = ee.prop(Pe < 0 ? qe.i.openedBy : qe.i.closedBy);
      if (Me) return Me;
      if (1 == ee.name.length) {
        let Me = Ne.indexOf(ee.name);
        if (Me > -1 && Me % 2 == (Pe < 0 ? 1 : 0)) return [Ne[Me + Pe]]
      }
      return null
    }

    function gP(ee) {
      let Pe = ee.type.prop(TP);
      return Pe ? Pe(ee.node) : ee
    }

    function GP(ee, Pe, Ne) {
      let Me = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
        qe = Me.maxScanDistance || DP,
        ye = Me.brackets || JP,
        Ye = he(ee),
        te = Ye.resolveInner(Pe, Ne);
      for (let le = te; le; le = le.parent) {
        let Me = oP(le.type, Ne, ye);
        if (Me && le.from < le.to) {
          let qe = gP(le);
          if (qe && (Ne > 0 ? Pe >= qe.from && Pe < qe.to : Pe > qe.from && Pe <= qe.to)) return rP(ee, Pe, Ne, le, qe, Me, ye)
        }
      }
      return function(ee, Pe, Ne, Me, qe, ye, Ye) {
        if (Ne < 0 ? !Pe : Pe == ee.doc.length) return null;
        let te = Ne < 0 ? ee.sliceDoc(Pe - 1, Pe) : ee.sliceDoc(Pe, Pe + 1),
          le = Ye.indexOf(te);
        if (le < 0 || le % 2 == 0 != Ne > 0) return null;
        let se = {
            from: Ne < 0 ? Pe - 1 : Pe,
            to: Ne > 0 ? Pe + 1 : Pe
          },
          Qe = ee.doc.iterRange(Pe, Ne > 0 ? ee.doc.length : 0),
          xe = 0;
        for (let Re = 0; !Qe.next().done && Re <= ye;) {
          let ee = Qe.value;
          Ne < 0 && (Re += ee.length);
          let ye = Pe + Re * Ne;
          for (let Pe = Ne > 0 ? 0 : ee.length - 1, te = Ne > 0 ? ee.length : -1; Pe != te; Pe += Ne) {
            let te = Ye.indexOf(ee[Pe]);
            if (!(te < 0 || Me.resolveInner(ye + Pe, 1).type != qe))
              if (te % 2 == 0 == Ne > 0) xe++;
              else {
                if (1 == xe) return {
                  start: se,
                  end: {
                    from: ye + Pe,
                    to: ye + Pe + 1
                  },
                  matched: te >> 1 == le >> 1
                };
                xe--
              }
          }
          Ne > 0 && (Re += ee.length)
        }
        return Qe.done ? {
          start: se,
          matched: !1
        } : null
      }(ee, Pe, Ne, Ye, te.type, qe, ye)
    }

    function rP(ee, Pe, Ne, Me, qe, ye, Ye) {
      let te = Me.parent,
        le = {
          from: qe.from,
          to: qe.to
        },
        se = 0,
        Qe = null === te || void 0 === te ? void 0 : te.cursor();
      if (Qe && (Ne < 0 ? Qe.childBefore(Me.from) : Qe.childAfter(Me.to)))
        do {
          if (Ne < 0 ? Qe.to <= Me.from : Qe.from >= Me.to) {
            if (0 == se && ye.indexOf(Qe.type.name) > -1 && Qe.from < Qe.to) {
              let ee = gP(Qe);
              return {
                start: le,
                end: ee ? {
                  from: ee.from,
                  to: ee.to
                } : void 0,
                matched: !0
              }
            }
            if (oP(Qe.type, Ne, Ye)) se++;
            else if (oP(Qe.type, -Ne, Ye)) {
              if (0 == se) {
                let ee = gP(Qe);
                return {
                  start: le,
                  end: ee && ee.from < ee.to ? {
                    from: ee.from,
                    to: ee.to
                  } : void 0,
                  matched: !1
                }
              }
              se--
            }
          }
        } while (Ne < 0 ? Qe.prevSibling() : Qe.nextSibling());
      return {
        start: le,
        matched: !1
      }
    }
    const BP = Object.create(null),
      CP = [qe.n.none],
      fP = [],
      IP = Object.create(null),
      iP = Object.create(null);
    for (let [aP, bP] of [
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
      ]) iP[aP] = cP(BP, bP);

    function OP(ee, Pe) {
      fP.indexOf(ee) > -1 || (fP.push(ee), console.warn(Pe))
    }

    function cP(ee, Pe) {
      let Ne = [];
      for (let qe of Pe.split(" ")) {
        let Pe = [];
        for (let Ne of qe.split(".")) {
          let Me = ee[Ne] || te.l[Ne];
          Me ? "function" == typeof Me ? Pe.length ? Pe = Pe.map(Me) : OP(Ne, `Modifier ${Ne} used at start of tag`) : Pe.length ? OP(Ne, `Tag ${Ne} used as modifier`) : Pe = Array.isArray(Me) ? Me : [Me] : OP(Ne, `Unknown highlighting tag ${Ne}`)
        }
        for (let ee of Pe) Ne.push(ee)
      }
      if (!Ne.length) return 0;
      let Me = Pe.replace(/ /g, "_"),
        ye = Me + " " + Ne.map((ee => ee.id)),
        Ye = IP[ye];
      if (Ye) return Ye.id;
      let le = IP[ye] = qe.n.define({
        id: CP.length,
        name: Me,
        props: [(0, te.f)({
          [Me]: Ne
        })]
      });
      return CP.push(le), le.id
    }
    Ye.e.RTL, Ye.e.LTR
  },
  55115: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => de,
      c: () => Ze
    });
    var Me = Ne(55064),
      qe = Ne(55060),
      ye = Ne(55080);
    class Ye {
      constructor(ee, Pe, Ne) {
        this.from = ee, this.to = Pe, this.diagnostic = Ne
      }
    }
    class te {
      constructor(ee, Pe, Ne) {
        this.diagnostics = ee, this.panel = Pe, this.selected = Ne
      }
      static init(ee, Pe, Ne) {
        let ye = Ne.facet(Fe).markerFilter;
        ye && (ee = ye(ee, Ne));
        let Ye = ee.slice().sort(((ee, Pe) => ee.from - Pe.from || ee.to - Pe.to)),
          se = new qe.E,
          Qe = [],
          xe = 0,
          Re = Ne.doc.iter(),
          Le = 0,
          me = Ne.doc.length;
        for (let qe = 0;;) {
          let ee, Pe, Ne = qe == Ye.length ? null : Ye[qe];
          if (!Ne && !Qe.length) break;
          if (Qe.length) ee = xe, Pe = Qe.reduce(((ee, Pe) => Math.min(ee, Pe.to)), Ne && Ne.from > ee ? Ne.from : 1e8);
          else {
            if (ee = Ne.from, ee > me) break;
            Pe = Ne.to, Qe.push(Ne), qe++
          }
          for (; qe < Ye.length;) {
            let Ne = Ye[qe];
            if (Ne.from != ee || !(Ne.to > Ne.from || Ne.to == ee)) {
              Pe = Math.min(Ne.from, Pe);
              break
            }
            Qe.push(Ne), qe++, Pe = Math.min(Ne.to, Pe)
          }
          Pe = Math.min(Pe, me);
          let ye = !1;
          if (Qe.some((Ne => Ne.from == ee && (Ne.to == Pe || Pe == me))) && (ye = ee == Pe, !ye && Pe - ee < 10)) {
            let Ne = ee - (Le + Re.value.length);
            Ne > 0 && (Re.next(Ne), Le = ee);
            for (let Me = ee;;) {
              if (Me >= Pe) {
                ye = !0;
                break
              }
              if (!Re.lineBreak && Le + Re.value.length > Me) break;
              Me = Le + Re.value.length, Le += Re.value.length, Re.next()
            }
          }
          let te = Ae(Qe);
          if (ye) se.add(ee, ee, Me.c.widget({
            widget: new ze(te),
            diagnostics: Qe.slice()
          }));
          else {
            let Ne = Qe.reduce(((ee, Pe) => Pe.markClass ? ee + " " + Pe.markClass : ee), "");
            se.add(ee, Pe, Me.c.mark({
              class: "cm-lintRange cm-lintRange-" + te + Ne,
              diagnostics: Qe.slice(),
              inclusiveEnd: Qe.some((ee => ee.to > Pe))
            }))
          }
          if (xe = Pe, xe == me) break;
          for (let Me = 0; Me < Qe.length; Me++) Qe[Me].to <= xe && Qe.splice(Me--, 1)
        }
        let he = se.finish();
        return new te(he, Pe, le(he))
      }
    }

    function le(ee) {
      let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        Me = null;
      return ee.between(Ne, 1e9, ((ee, Ne, qe) => {
        let {
          spec: ye
        } = qe;
        if (!(Pe && ye.diagnostics.indexOf(Pe) < 0))
          if (Me) {
            if (ye.diagnostics.indexOf(Me.diagnostic) < 0) return !1;
            Me = new Ye(Me.from, Ne, Me.diagnostic)
          } else Me = new Ye(ee, Ne, Pe || ye.diagnostics[0])
      })), Me
    }

    function se(ee, Pe) {
      let Ne = Pe.pos,
        Me = Pe.end || Ne,
        qe = ee.state.facet(Fe).hideOn(ee, Ne, Me);
      if (null != qe) return qe;
      let ye = ee.startState.doc.lineAt(Pe.pos);
      return !(!ee.effects.some((ee => ee.is(xe))) && !ee.changes.touchesRange(ye.from, Math.max(ye.to, Me)))
    }

    function Qe(ee, Pe) {
      return ee.field(me, !1) ? Pe : Pe.concat(qe.L.appendConfig.of(ne))
    }
    const xe = qe.L.define(),
      Re = qe.L.define(),
      Le = qe.L.define(),
      me = qe.M.define({
        create: () => new te(Me.c.none, null, null),
        update(ee, Pe) {
          if (Pe.docChanged && ee.diagnostics.size) {
            let Ne = ee.diagnostics.map(Pe.changes),
              Me = null,
              qe = ee.panel;
            if (ee.selected) {
              let qe = Pe.changes.mapPos(ee.selected.from, 1);
              Me = le(Ne, ee.selected.diagnostic, qe) || le(Ne, null, qe)
            }!Ne.size && qe && Pe.state.facet(Fe).autoPanel && (qe = null), ee = new te(Ne, qe, Me)
          }
          for (let Ne of Pe.effects)
            if (Ne.is(xe)) {
              let Me = Pe.state.facet(Fe).autoPanel ? Ne.value.length ? ke.open : null : ee.panel;
              ee = te.init(Ne.value, Me, Pe.state)
            } else Ne.is(Re) ? ee = new te(ee.diagnostics, Ne.value ? ke.open : null, ee.selected) : Ne.is(Le) && (ee = new te(ee.diagnostics, ee.panel, Ne.value));
          return ee
        },
        provide: ee => [Me.gb.from(ee, (ee => ee.panel)), Me.i.IP.from(ee, (ee => ee.diagnostics))]
      });
    const he = Me.c.mark({
      class: "cm-lintRange cm-lintRange-active"
    });

    function ue(ee, Pe, Ne) {
      let Me, {
          diagnostics: qe
        } = ee.state.field(me),
        ye = -1,
        Ye = -1;
      qe.between(Pe - (Ne < 0 ? 1 : 0), Pe + (Ne > 0 ? 1 : 0), ((ee, qe, te) => {
        let {
          spec: le
        } = te;
        if (Pe >= ee && Pe <= qe && (ee == qe || (Pe > ee || Ne > 0) && (Pe < qe || Ne < 0))) return Me = le.diagnostics, ye = ee, Ye = qe, !1
      }));
      let te = ee.state.facet(Fe).tooltipFilter;
      return Me && te && (Me = te(Me, ee.state)), Me ? {
        pos: ye,
        end: Ye,
        above: ee.state.doc.lineAt(ye).to < Ye,
        create: () => ({
          dom: He(ee, Me)
        })
      } : null
    }

    function He(ee, Pe) {
      return (0, ye.e)("ul", {
        class: "cm-tooltip-lint"
      }, Pe.map((Pe => Ke(ee, Pe, !1))))
    }
    const Xe = ee => {
        let Pe = ee.state.field(me, !1);
        return !(!Pe || !Pe.panel) && (ee.dispatch({
          effects: Re.of(!1)
        }), !0)
      },
      de = [{
        key: "Mod-Shift-m",
        run: ee => {
          let Pe = ee.state.field(me, !1);
          Pe && Pe.panel || ee.dispatch({
            effects: Qe(ee.state, [Re.of(!0)])
          });
          let Ne = (0, Me.y)(ee, ke.open);
          return Ne && Ne.dom.querySelector(".cm-panel-lint ul").focus(), !0
        },
        preventDefault: !0
      }, {
        key: "F8",
        run: ee => {
          let Pe = ee.state.field(me, !1);
          if (!Pe) return !1;
          let Ne = ee.state.selection.main,
            Me = le(Pe.diagnostics, null, Ne.to + 1);
          return !(!Me && (Me = le(Pe.diagnostics, null, 0), !Me || Me.from == Ne.from && Me.to == Ne.to)) && (ee.dispatch({
            selection: {
              anchor: Me.from,
              head: Me.to
            },
            scrollIntoView: !0
          }), !0)
        }
      }],
      Ve = Me.n.fromClass(class {
        constructor(ee) {
          this.view = ee, this.timeout = -1, this.set = !0;
          let {
            delay: Pe
          } = ee.state.facet(Fe);
          this.lintTime = Date.now() + Pe, this.run = this.run.bind(this), this.timeout = setTimeout(this.run, Pe)
        }
        run() {
          clearTimeout(this.timeout);
          let ee = Date.now();
          if (ee < this.lintTime - 10) this.timeout = setTimeout(this.run, this.lintTime - ee);
          else {
            this.set = !1;
            let {
              state: ee
            } = this.view, {
              sources: Pe
            } = ee.facet(Fe);
            Pe.length && function(ee, Pe, Ne) {
              let Me = [],
                qe = -1;
              for (let ye of ee) ye.then((Ne => {
                Me.push(Ne), clearTimeout(qe), Me.length == ee.length ? Pe(Me) : qe = setTimeout((() => Pe(Me)), 200)
              }), Ne)
            }(Pe.map((ee => Promise.resolve(ee(this.view)))), (Pe => {
              this.view.state.doc == ee.doc && this.view.dispatch(function(ee, Pe) {
                return {
                  effects: Qe(ee, [xe.of(Pe)])
                }
              }(this.view.state, Pe.reduce(((ee, Pe) => ee.concat(Pe)))))
            }), (ee => {
              (0, Me.V)(this.view.state, ee)
            }))
          }
        }
        update(ee) {
          let Pe = ee.state.facet(Fe);
          (ee.docChanged || Pe != ee.startState.facet(Fe) || Pe.needsRefresh && Pe.needsRefresh(ee)) && (this.lintTime = Date.now() + Pe.delay, this.set || (this.set = !0, this.timeout = setTimeout(this.run, Pe.delay)))
        }
        force() {
          this.set && (this.lintTime = Date.now(), this.run())
        }
        destroy() {
          clearTimeout(this.timeout)
        }
      });
    const Fe = qe.y.define({
      combine: ee => ({
        sources: ee.map((ee => ee.source)).filter((ee => null != ee)),
        ...(0, qe.ab)(ee.map((ee => ee.config)), {
          delay: 750,
          markerFilter: null,
          tooltipFilter: null,
          needsRefresh: null,
          hideOn: () => null
        }, {
          delay: Math.max,
          markerFilter: Se,
          tooltipFilter: Se,
          needsRefresh: (ee, Pe) => ee ? Pe ? Ne => ee(Ne) || Pe(Ne) : ee : Pe,
          hideOn: (ee, Pe) => ee ? Pe ? (Ne, Me, qe) => ee(Ne, Me, qe) || Pe(Ne, Me, qe) : ee : Pe,
          autoPanel: (ee, Pe) => ee || Pe
        })
      })
    });

    function Se(ee, Pe) {
      return ee ? Pe ? (Ne, Me) => Pe(ee(Ne, Me), Me) : ee : Pe
    }

    function Ze(ee) {
      let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      return [Fe.of({
        source: ee,
        config: Pe
      }), Ve, ne]
    }

    function je(ee) {
      let Pe = [];
      if (ee) ee: for (let {
          name: Ne
        }
        of ee) {
        for (let ee = 0; ee < Ne.length; ee++) {
          let Me = Ne[ee];
          if (/[a-zA-Z]/.test(Me) && !Pe.some((ee => ee.toLowerCase() == Me.toLowerCase()))) {
            Pe.push(Me);
            continue ee
          }
        }
        Pe.push("")
      }
      return Pe
    }

    function Ke(ee, Pe, Ne) {
      var Me;
      let qe = Ne ? je(Pe.actions) : [];
      return (0, ye.e)("li", {
        class: "cm-diagnostic cm-diagnostic-" + Pe.severity
      }, (0, ye.e)("span", {
        class: "cm-diagnosticText"
      }, Pe.renderMessage ? Pe.renderMessage(ee) : Pe.message), null === (Me = Pe.actions) || void 0 === Me ? void 0 : Me.map(((Ne, Me) => {
        let Ye = !1,
          te = Me => {
            if (Me.preventDefault(), Ye) return;
            Ye = !0;
            let qe = le(ee.state.field(me).diagnostics, Pe);
            qe && Ne.apply(ee, qe.from, qe.to)
          },
          {
            name: se
          } = Ne,
          Qe = qe[Me] ? se.indexOf(qe[Me]) : -1,
          xe = Qe < 0 ? se : [se.slice(0, Qe), (0, ye.e)("u", se.slice(Qe, Qe + 1)), se.slice(Qe + 1)],
          Re = Ne.markClass ? " " + Ne.markClass : "";
        return (0, ye.e)("button", {
          type: "button",
          class: "cm-diagnosticAction" + Re,
          onclick: te,
          onmousedown: te,
          "aria-label": ` Action: ${se}${Qe<0?"":` (access key "${qe[Me]})"`}.`
        }, xe)
      })), Pe.source && (0, ye.e)("div", {
        class: "cm-diagnosticSource"
      }, Pe.source))
    }
    class ze extends Me.q {
      constructor(ee) {
        super(), this.sev = ee
      }
      eq(ee) {
        return ee.sev == this.sev
      }
      toDOM() {
        return (0, ye.e)("span", {
          class: "cm-lintPoint cm-lintPoint-" + this.sev
        })
      }
    }
    class We {
      constructor(ee, Pe) {
        this.diagnostic = Pe, this.id = "item_" + Math.floor(4294967295 * Math.random()).toString(16), this.dom = Ke(ee, Pe, !0), this.dom.id = this.id, this.dom.setAttribute("role", "option")
      }
    }
    class ke {
      constructor(ee) {
        this.view = ee, this.items = [];
        this.list = (0, ye.e)("ul", {
          tabIndex: 0,
          role: "listbox",
          "aria-label": this.view.state.phrase("Diagnostics"),
          onkeydown: Pe => {
            if (!(Pe.ctrlKey || Pe.altKey || Pe.metaKey)) {
              if (27 == Pe.keyCode) Xe(this.view), this.view.focus();
              else if (38 == Pe.keyCode || 33 == Pe.keyCode) this.moveSelection((this.selectedIndex - 1 + this.items.length) % this.items.length);
              else if (40 == Pe.keyCode || 34 == Pe.keyCode) this.moveSelection((this.selectedIndex + 1) % this.items.length);
              else if (36 == Pe.keyCode) this.moveSelection(0);
              else if (35 == Pe.keyCode) this.moveSelection(this.items.length - 1);
              else if (13 == Pe.keyCode) this.view.focus();
              else {
                if (!(Pe.keyCode >= 65 && Pe.keyCode <= 90 && this.selectedIndex >= 0)) return;
                {
                  let {
                    diagnostic: Ne
                  } = this.items[this.selectedIndex], Me = je(Ne.actions);
                  for (let qe = 0; qe < Me.length; qe++)
                    if (Me[qe].toUpperCase().charCodeAt(0) == Pe.keyCode) {
                      let Pe = le(this.view.state.field(me).diagnostics, Ne);
                      Pe && Ne.actions[qe].apply(ee, Pe.from, Pe.to)
                    }
                }
              }
              Pe.preventDefault()
            }
          },
          onclick: ee => {
            for (let Pe = 0; Pe < this.items.length; Pe++) this.items[Pe].dom.contains(ee.target) && this.moveSelection(Pe)
          }
        }), this.dom = (0, ye.e)("div", {
          class: "cm-panel-lint"
        }, this.list, (0, ye.e)("button", {
          type: "button",
          name: "close",
          "aria-label": this.view.state.phrase("close"),
          onclick: () => Xe(this.view)
        }, "\xd7")), this.update()
      }
      get selectedIndex() {
        let ee = this.view.state.field(me).selected;
        if (!ee) return -1;
        for (let Pe = 0; Pe < this.items.length; Pe++)
          if (this.items[Pe].diagnostic == ee.diagnostic) return Pe;
        return -1
      }
      update() {
        let {
          diagnostics: ee,
          selected: Pe
        } = this.view.state.field(me), Ne = 0, Me = !1, qe = null, ye = new Set;
        for (ee.between(0, this.view.state.doc.length, ((ee, Ye, te) => {
            let {
              spec: le
            } = te;
            for (let se of le.diagnostics) {
              if (ye.has(se)) continue;
              ye.add(se);
              let ee, Ye = -1;
              for (let Pe = Ne; Pe < this.items.length; Pe++)
                if (this.items[Pe].diagnostic == se) {
                  Ye = Pe;
                  break
                } Ye < 0 ? (ee = new We(this.view, se), this.items.splice(Ne, 0, ee), Me = !0) : (ee = this.items[Ye], Ye > Ne && (this.items.splice(Ne, Ye - Ne), Me = !0)), Pe && ee.diagnostic == Pe.diagnostic ? ee.dom.hasAttribute("aria-selected") || (ee.dom.setAttribute("aria-selected", "true"), qe = ee) : ee.dom.hasAttribute("aria-selected") && ee.dom.removeAttribute("aria-selected"), Ne++
            }
          })); Ne < this.items.length && !(1 == this.items.length && this.items[0].diagnostic.from < 0);) Me = !0, this.items.pop();
        0 == this.items.length && (this.items.push(new We(this.view, {
          from: -1,
          to: -1,
          severity: "info",
          message: this.view.state.phrase("No diagnostics")
        })), Me = !0), qe ? (this.list.setAttribute("aria-activedescendant", qe.id), this.view.requestMeasure({
          key: this,
          read: () => ({
            sel: qe.dom.getBoundingClientRect(),
            panel: this.list.getBoundingClientRect()
          }),
          write: ee => {
            let {
              sel: Pe,
              panel: Ne
            } = ee, Me = Ne.height / this.list.offsetHeight;
            Pe.top < Ne.top ? this.list.scrollTop -= (Ne.top - Pe.top) / Me : Pe.bottom > Ne.bottom && (this.list.scrollTop += (Pe.bottom - Ne.bottom) / Me)
          }
        })) : this.selectedIndex < 0 && this.list.removeAttribute("aria-activedescendant"), Me && this.sync()
      }
      sync() {
        let ee = this.list.firstChild;

        function Pe() {
          let Pe = ee;
          ee = Pe.nextSibling, Pe.remove()
        }
        for (let Ne of this.items)
          if (Ne.dom.parentNode == this.list) {
            for (; ee != Ne.dom;) Pe();
            ee = Ne.dom.nextSibling
          } else this.list.insertBefore(Ne.dom, ee);
        for (; ee;) Pe()
      }
      moveSelection(ee) {
        if (this.selectedIndex < 0) return;
        let Pe = le(this.view.state.field(me).diagnostics, this.items[ee].diagnostic);
        Pe && this.view.dispatch({
          selection: {
            anchor: Pe.from,
            head: Pe.to
          },
          scrollIntoView: !0,
          effects: Le.of(Pe)
        })
      }
      static open(ee) {
        return new ke(ee)
      }
    }

    function De(ee) {
      return `url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" ${arguments.length>1&&void 0!==arguments[1]?arguments[1]:'viewBox="0 0 40 40"'}>${encodeURIComponent(ee)}</svg>')`
    }

    function Je(ee) {
      return De(`<path d="m0 2.5 l2 -1.5 l1 0 l2 1.5 l1 0" stroke="${ee}" fill="none" stroke-width=".7"/>`, 'width="6" height="3"')
    }
    const ve = Me.i.baseTheme({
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
        backgroundImage: Je("#d11")
      },
      ".cm-lintRange-warning": {
        backgroundImage: Je("orange")
      },
      ".cm-lintRange-info": {
        backgroundImage: Je("#999")
      },
      ".cm-lintRange-hint": {
        backgroundImage: Je("#66d")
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

    function pe(ee) {
      return "error" == ee ? 4 : "warning" == ee ? 3 : "info" == ee ? 2 : 1
    }

    function Ae(ee) {
      let Pe = "hint",
        Ne = 1;
      for (let Me of ee) {
        let ee = pe(Me.severity);
        ee > Ne && (Ne = ee, Pe = Me.severity)
      }
      return Pe
    }
    Me.j;
    const ne = [me, Me.i.IP.compute([me], (ee => {
      let {
        selected: Pe,
        panel: Ne
      } = ee.field(me);
      return Pe && Ne && Pe.from != Pe.to ? Me.c.set([he.range(Pe.from, Pe.to)]) : Me.c.none
    })), (0, Me.M)(ue, {
      hideOn: se
    }), ve]
  },
  55107: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => ae,
      d: () => He,
      e: () => be
    });
    var Me = Ne(55064),
      qe = Ne(55060),
      ye = Ne(55080);
    const Ye = "function" == typeof String.prototype.normalize ? ee => ee.normalize("NFKD") : ee => ee;
    class te {
      constructor(ee, Pe) {
        let Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          Me = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ee.length,
          qe = arguments.length > 4 ? arguments[4] : void 0,
          ye = arguments.length > 5 ? arguments[5] : void 0;
        this.test = ye, this.value = {
          from: 0,
          to: 0
        }, this.done = !1, this.matches = [], this.buffer = "", this.bufferPos = 0, this.iter = ee.iterRange(Ne, Me), this.bufferStart = Ne, this.normalize = qe ? ee => qe(Ye(ee)) : Ye, this.query = this.normalize(Pe)
      }
      peek() {
        if (this.bufferPos == this.buffer.length) {
          if (this.bufferStart += this.buffer.length, this.iter.next(), this.iter.done) return -1;
          this.bufferPos = 0, this.buffer = this.iter.value
        }
        return (0, qe.W)(this.buffer, this.bufferPos)
      }
      next() {
        for (; this.matches.length;) this.matches.pop();
        return this.nextOverlapping()
      }
      nextOverlapping() {
        for (;;) {
          let ee = this.peek();
          if (ee < 0) return this.done = !0, this;
          let Pe = (0, qe.kb)(ee),
            Ne = this.bufferStart + this.bufferPos;
          this.bufferPos += (0, qe.Y)(ee);
          let Me = this.normalize(Pe);
          if (Me.length)
            for (let qe = 0, ye = Ne;; qe++) {
              let ee = Me.charCodeAt(qe),
                Ye = this.match(ee, ye, this.bufferPos + this.bufferStart);
              if (qe == Me.length - 1) {
                if (Ye) return this.value = Ye, this;
                break
              }
              ye == Ne && qe < Pe.length && Pe.charCodeAt(qe) == ee && ye++
            }
        }
      }
      match(ee, Pe, Ne) {
        let Me = null;
        for (let qe = 0; qe < this.matches.length; qe += 2) {
          let Pe = this.matches[qe],
            ye = !1;
          this.query.charCodeAt(Pe) == ee && (Pe == this.query.length - 1 ? Me = {
            from: this.matches[qe + 1],
            to: Ne
          } : (this.matches[qe]++, ye = !0)), ye || (this.matches.splice(qe, 2), qe -= 2)
        }
        return this.query.charCodeAt(0) == ee && (1 == this.query.length ? Me = {
          from: Pe,
          to: Ne
        } : this.matches.push(1, Pe)), Me && this.test && !this.test(Me.from, Me.to, this.buffer, this.bufferStart) && (Me = null), Me
      }
    }
    "undefined" != typeof Symbol && (te.prototype[Symbol.iterator] = function() {
      return this
    });
    const le = {
        from: -1,
        to: -1,
        match: /.*/.exec("")
      },
      se = "gm" + (null == /x/.unicode ? "" : "u");
    class Qe {
      constructor(ee, Pe, Ne) {
        let Me = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          qe = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : ee.length;
        if (this.text = ee, this.to = qe, this.curLine = "", this.done = !1, this.value = le, /\\[sWDnr]|\n|\r|\[\^/.test(Pe)) return new Le(ee, Pe, Ne, Me, qe);
        this.re = new RegExp(Pe, se + ((null === Ne || void 0 === Ne ? void 0 : Ne.ignoreCase) ? "i" : "")), this.test = null === Ne || void 0 === Ne ? void 0 : Ne.test, this.iter = ee.iter();
        let ye = ee.lineAt(Me);
        this.curLineStart = ye.from, this.matchPos = me(ee, Me), this.getLine(this.curLineStart)
      }
      getLine(ee) {
        this.iter.next(ee), this.iter.lineBreak ? this.curLine = "" : (this.curLine = this.iter.value, this.curLineStart + this.curLine.length > this.to && (this.curLine = this.curLine.slice(0, this.to - this.curLineStart)), this.iter.next())
      }
      nextLine() {
        this.curLineStart = this.curLineStart + this.curLine.length + 1, this.curLineStart > this.to ? this.curLine = "" : this.getLine(0)
      }
      next() {
        for (let ee = this.matchPos - this.curLineStart;;) {
          this.re.lastIndex = ee;
          let Pe = this.matchPos <= this.to && this.re.exec(this.curLine);
          if (Pe) {
            let Ne = this.curLineStart + Pe.index,
              Me = Ne + Pe[0].length;
            if (this.matchPos = me(this.text, Me + (Ne == Me ? 1 : 0)), Ne == this.curLineStart + this.curLine.length && this.nextLine(), (Ne < Me || Ne > this.value.to) && (!this.test || this.test(Ne, Me, Pe))) return this.value = {
              from: Ne,
              to: Me,
              match: Pe
            }, this;
            ee = this.matchPos - this.curLineStart
          } else {
            if (!(this.curLineStart + this.curLine.length < this.to)) return this.done = !0, this;
            this.nextLine(), ee = 0
          }
        }
      }
    }
    const xe = new WeakMap;
    class Re {
      constructor(ee, Pe) {
        this.from = ee, this.text = Pe
      }
      get to() {
        return this.from + this.text.length
      }
      static get(ee, Pe, Ne) {
        let Me = xe.get(ee);
        if (!Me || Me.from >= Ne || Me.to <= Pe) {
          let Me = new Re(Pe, ee.sliceString(Pe, Ne));
          return xe.set(ee, Me), Me
        }
        if (Me.from == Pe && Me.to == Ne) return Me;
        let {
          text: qe,
          from: ye
        } = Me;
        return ye > Pe && (qe = ee.sliceString(Pe, ye) + qe, ye = Pe), Me.to < Ne && (qe += ee.sliceString(Me.to, Ne)), xe.set(ee, new Re(ye, qe)), new Re(Pe, qe.slice(Pe - ye, Ne - ye))
      }
    }
    class Le {
      constructor(ee, Pe, Ne, Me, qe) {
        this.text = ee, this.to = qe, this.done = !1, this.value = le, this.matchPos = me(ee, Me), this.re = new RegExp(Pe, se + ((null === Ne || void 0 === Ne ? void 0 : Ne.ignoreCase) ? "i" : "")), this.test = null === Ne || void 0 === Ne ? void 0 : Ne.test, this.flat = Re.get(ee, Me, this.chunkEnd(Me + 5e3))
      }
      chunkEnd(ee) {
        return ee >= this.to ? this.to : this.text.lineAt(ee).to
      }
      next() {
        for (;;) {
          let ee = this.re.lastIndex = this.matchPos - this.flat.from,
            Pe = this.re.exec(this.flat.text);
          if (Pe && !Pe[0] && Pe.index == ee && (this.re.lastIndex = ee + 1, Pe = this.re.exec(this.flat.text)), Pe) {
            let ee = this.flat.from + Pe.index,
              Ne = ee + Pe[0].length;
            if ((this.flat.to >= this.to || Pe.index + Pe[0].length <= this.flat.text.length - 10) && (!this.test || this.test(ee, Ne, Pe))) return this.value = {
              from: ee,
              to: Ne,
              match: Pe
            }, this.matchPos = me(this.text, Ne + (ee == Ne ? 1 : 0)), this
          }
          if (this.flat.to == this.to) return this.done = !0, this;
          this.flat = Re.get(this.text, this.flat.from, this.chunkEnd(this.flat.from + 2 * this.flat.text.length))
        }
      }
    }

    function me(ee, Pe) {
      if (Pe >= ee.length) return Pe;
      let Ne, Me = ee.lineAt(Pe);
      for (; Pe < Me.to && (Ne = Me.text.charCodeAt(Pe - Me.from)) >= 56320 && Ne < 57344;) Pe++;
      return Pe
    }
    "undefined" != typeof Symbol && (Qe.prototype[Symbol.iterator] = Le.prototype[Symbol.iterator] = function() {
      return this
    });
    const he = {
        highlightWordAroundCursor: !1,
        minSelectionLength: 1,
        maxMatches: 100,
        wholeWords: !1
      },
      ue = qe.y.define({
        combine: ee => (0, qe.ab)(ee, he, {
          highlightWordAroundCursor: (ee, Pe) => ee || Pe,
          minSelectionLength: Math.min,
          maxMatches: Math.min
        })
      });

    function He(ee) {
      let Pe = [Se, Fe];
      return ee && Pe.push(ue.of(ee)), Pe
    }
    const Xe = Me.c.mark({
        class: "cm-selectionMatch"
      }),
      de = Me.c.mark({
        class: "cm-selectionMatch cm-selectionMatch-main"
      });

    function Ve(ee, Pe, Ne, Me) {
      return (0 == Ne || ee(Pe.sliceDoc(Ne - 1, Ne)) != qe.m.Word) && (Me == Pe.doc.length || ee(Pe.sliceDoc(Me, Me + 1)) != qe.m.Word)
    }
    const Fe = Me.n.fromClass(class {
        constructor(ee) {
          this.IP = this.getDeco(ee)
        }
        update(ee) {
          (ee.selectionSet || ee.docChanged || ee.viewportChanged) && (this.IP = this.getDeco(ee.view))
        }
        getDeco(ee) {
          let Pe = ee.state.facet(ue),
            {
              state: Ne
            } = ee,
            ye = Ne.selection;
          if (ye.FR.length > 1) return Me.c.none;
          let Ye, le = ye.main,
            se = null;
          if (le.empty) {
            if (!Pe.highlightWordAroundCursor) return Me.c.none;
            let ee = Ne.wordAt(le.head);
            if (!ee) return Me.c.none;
            se = Ne.charCategorizer(le.head), Ye = Ne.sliceDoc(ee.from, ee.to)
          } else {
            let ee = le.to - le.from;
            if (ee < Pe.minSelectionLength || ee > 200) return Me.c.none;
            if (Pe.wholeWords) {
              if (Ye = Ne.sliceDoc(le.from, le.to), se = Ne.charCategorizer(le.head), !Ve(se, Ne, le.from, le.to) || ! function(ee, Pe, Ne, Me) {
                  return ee(Pe.sliceDoc(Ne, Ne + 1)) == qe.m.Word && ee(Pe.sliceDoc(Me - 1, Me)) == qe.m.Word
                }(se, Ne, le.from, le.to)) return Me.c.none
            } else if (Ye = Ne.sliceDoc(le.from, le.to), !Ye) return Me.c.none
          }
          let Qe = [];
          for (let qe of ee.pNe) {
            let ee = new te(Ne.doc, Ye, qe.from, qe.to);
            for (; !ee.next().done;) {
              let {
                from: qe,
                to: ye
              } = ee.value;
              if ((!se || Ve(se, Ne, qe, ye)) && (le.empty && qe <= le.from && ye >= le.to ? Qe.push(de.range(qe, ye)) : (qe >= le.to || ye <= le.from) && Qe.push(Xe.range(qe, ye)), Qe.length > Pe.maxMatches)) return Me.c.none
            }
          }
          return Me.c.set(Qe)
        }
      }, {
        IP: ee => ee.IP
      }),
      Se = Me.i.baseTheme({
        ".cm-selectionMatch": {
          backgroundColor: "#99ff7780"
        },
        ".cm-searchMatch .cm-selectionMatch": {
          backgroundColor: "transparent"
        }
      });
    const Ze = qe.y.define({
      combine: ee => (0, qe.ab)(ee, {
        top: !1,
        caseSensitive: !1,
        literal: !1,
        regexp: !1,
        wholeWord: !1,
        createPanel: ee => new eP(ee),
        scrollToMatch: ee => Me.i.scrollIntoView(ee)
      })
    });
    class je {
      constructor(ee) {
        this.search = ee.search, this.caseSensitive = !!ee.caseSensitive, this.literal = !!ee.literal, this.regexp = !!ee.regexp, this.replace = ee.replace || "", this.valid = !!this.search && (!this.regexp || function(ee) {
          try {
            return new RegExp(ee, se), !0
          } catch (Pe) {
            return !1
          }
        }(this.search)), this.unquoted = this.unquote(this.search), this.wholeWord = !!ee.wholeWord, this.test = ee.test
      }
      unquote(ee) {
        return this.literal ? ee : ee.replace(/\\([nrt\\])/g, ((ee, Pe) => "n" == Pe ? "\n" : "r" == Pe ? "\r" : "t" == Pe ? "\t" : "\\"))
      }
      eq(ee) {
        return this.search == ee.search && this.replace == ee.replace && this.caseSensitive == ee.caseSensitive && this.regexp == ee.regexp && this.wholeWord == ee.wholeWord && this.test == ee.test
      }
      create() {
        return this.regexp ? new ve(this) : new We(this)
      }
      getCursor(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Ne = arguments.length > 2 ? arguments[2] : void 0,
          Me = ee.doc ? ee : qe.u.create({
            doc: ee
          });
        return null == Ne && (Ne = Me.doc.length), this.regexp ? ke(this, Me, Pe, Ne) : ze(this, Me, Pe, Ne)
      }
    }
    class Ke {
      constructor(ee) {
        this.spec = ee
      }
    }

    function ze(ee, Pe, Ne, Me) {
      let ye;
      var Ye, le;
      return ee.wholeWord && (Ye = Pe.doc, le = Pe.charCategorizer(Pe.selection.main.head), ye = (ee, Pe, Ne, Me) => ((Me > ee || Me + Ne.length < Pe) && (Me = Math.max(0, ee - 2), Ne = Ye.sliceString(Me, Math.min(Ye.length, Pe + 2))), (le(De(Ne, ee - Me)) != qe.m.Word || le(Je(Ne, ee - Me)) != qe.m.Word) && (le(Je(Ne, Pe - Me)) != qe.m.Word || le(De(Ne, Pe - Me)) != qe.m.Word))), ee.test && (ye = function(ee, Pe, Ne) {
        return (Me, qe, ye, Ye) => {
          if (Ne && !Ne(Me, qe, ye, Ye)) return !1;
          let te = Me >= Ye && qe <= Ye + ye.length ? ye.slice(Me - Ye, qe - Ye) : Pe.doc.sliceString(Me, qe);
          return ee(te, Pe, Me, qe)
        }
      }(ee.test, Pe, ye)), new te(Pe.doc, ee.unquoted, Ne, Me, ee.caseSensitive ? void 0 : ee => ee.toLowerCase(), ye)
    }
    class We extends Ke {
      constructor(ee) {
        super(ee)
      }
      nextMatch(ee, Pe, Ne) {
        let Me = ze(this.spec, ee, Ne, ee.doc.length).nextOverlapping();
        if (Me.done) {
          let Ne = Math.min(ee.doc.length, Pe + this.spec.unquoted.length);
          Me = ze(this.spec, ee, 0, Ne).nextOverlapping()
        }
        return Me.done || Me.value.from == Pe && Me.value.to == Ne ? null : Me.value
      }
      prevMatchInRange(ee, Pe, Ne) {
        for (let Me = Ne;;) {
          let Ne = Math.max(Pe, Me - 1e4 - this.spec.unquoted.length),
            qe = ze(this.spec, ee, Ne, Me),
            ye = null;
          for (; !qe.nextOverlapping().done;) ye = qe.value;
          if (ye) return ye;
          if (Ne == Pe) return null;
          Me -= 1e4
        }
      }
      prevMatch(ee, Pe, Ne) {
        let Me = this.prevMatchInRange(ee, 0, Pe);
        return Me || (Me = this.prevMatchInRange(ee, Math.max(0, Ne - this.spec.unquoted.length), ee.doc.length)), !Me || Me.from == Pe && Me.to == Ne ? null : Me
      }
      getReplacement(ee) {
        return this.spec.unquote(this.spec.replace)
      }
      matchAll(ee, Pe) {
        let Ne = ze(this.spec, ee, 0, ee.doc.length),
          Me = [];
        for (; !Ne.next().done;) {
          if (Me.length >= Pe) return null;
          Me.push(Ne.value)
        }
        return Me
      }
      highlight(ee, Pe, Ne, Me) {
        let qe = ze(this.spec, ee, Math.max(0, Pe - this.spec.unquoted.length), Math.min(Ne + this.spec.unquoted.length, ee.doc.length));
        for (; !qe.next().done;) Me(qe.value.from, qe.value.to)
      }
    }

    function ke(ee, Pe, Ne, Me) {
      let ye;
      var Ye;
      return ee.wholeWord && (Ye = Pe.charCategorizer(Pe.selection.main.head), ye = (ee, Pe, Ne) => !Ne[0].length || (Ye(De(Ne.input, Ne.index)) != qe.m.Word || Ye(Je(Ne.input, Ne.index)) != qe.m.Word) && (Ye(Je(Ne.input, Ne.index + Ne[0].length)) != qe.m.Word || Ye(De(Ne.input, Ne.index + Ne[0].length)) != qe.m.Word)), ee.test && (ye = function(ee, Pe, Ne) {
        return (Me, qe, ye) => (!Ne || Ne(Me, qe, ye)) && ee(ye[0], Pe, Me, qe)
      }(ee.test, Pe, ye)), new Qe(Pe.doc, ee.search, {
        ignoreCase: !ee.caseSensitive,
        test: ye
      }, Ne, Me)
    }

    function De(ee, Pe) {
      return ee.slice((0, qe.fb)(ee, Pe, !1), Pe)
    }

    function Je(ee, Pe) {
      return ee.slice(Pe, (0, qe.fb)(ee, Pe))
    }
    class ve extends Ke {
      nextMatch(ee, Pe, Ne) {
        let Me = ke(this.spec, ee, Ne, ee.doc.length).next();
        return Me.done && (Me = ke(this.spec, ee, 0, Pe).next()), Me.done ? null : Me.value
      }
      prevMatchInRange(ee, Pe, Ne) {
        for (let Me = 1;; Me++) {
          let qe = Math.max(Pe, Ne - 1e4 * Me),
            ye = ke(this.spec, ee, qe, Ne),
            Ye = null;
          for (; !ye.next().done;) Ye = ye.value;
          if (Ye && (qe == Pe || Ye.from > qe + 10)) return Ye;
          if (qe == Pe) return null
        }
      }
      prevMatch(ee, Pe, Ne) {
        return this.prevMatchInRange(ee, 0, Pe) || this.prevMatchInRange(ee, Ne, ee.doc.length)
      }
      getReplacement(ee) {
        return this.spec.unquote(this.spec.replace).replace(/\$([$&]|\d+)/g, ((Pe, Ne) => {
          if ("&" == Ne) return ee.match[0];
          if ("$" == Ne) return "$";
          for (let Me = Ne.length; Me > 0; Me--) {
            let Pe = +Ne.slice(0, Me);
            if (Pe > 0 && Pe < ee.match.length) return ee.match[Pe] + Ne.slice(Me)
          }
          return Pe
        }))
      }
      matchAll(ee, Pe) {
        let Ne = ke(this.spec, ee, 0, ee.doc.length),
          Me = [];
        for (; !Ne.next().done;) {
          if (Me.length >= Pe) return null;
          Me.push(Ne.value)
        }
        return Me
      }
      highlight(ee, Pe, Ne, Me) {
        let qe = ke(this.spec, ee, Math.max(0, Pe - 250), Math.min(Ne + 250, ee.doc.length));
        for (; !qe.next().done;) Me(qe.value.from, qe.value.to)
      }
    }
    const pe = qe.L.define(),
      Ae = qe.L.define(),
      ne = qe.M.define({
        create: ee => new Ue(Ie(ee).create(), null),
        update(ee, Pe) {
          for (let Ne of Pe.effects) Ne.is(pe) ? ee = new Ue(Ne.value.create(), ee.panel) : Ne.is(Ae) && (ee = new Ue(ee.query, Ne.value ? fe : null));
          return ee
        },
        provide: ee => Me.gb.from(ee, (ee => ee.panel))
      });
    class Ue {
      constructor(ee, Pe) {
        this.query = ee, this.panel = Pe
      }
    }
    const we = Me.c.mark({
        class: "cm-searchMatch"
      }),
      Ee = Me.c.mark({
        class: "cm-searchMatch cm-searchMatch-selected"
      }),
      Te = Me.n.fromClass(class {
        constructor(ee) {
          this.view = ee, this.IP = this.highlight(ee.state.field(ne))
        }
        update(ee) {
          let Pe = ee.state.field(ne);
          (Pe != ee.startState.field(ne) || ee.docChanged || ee.selectionSet || ee.viewportChanged) && (this.IP = this.highlight(Pe))
        }
        highlight(ee) {
          let {
            query: Pe,
            panel: Ne
          } = ee;
          if (!Ne || !Pe.spec.valid) return Me.c.none;
          let {
            view: ye
          } = this, Ye = new qe.E;
          for (let Me = 0, qe = ye.pNe, te = qe.length; Me < te; Me++) {
            let {
              from: ee,
              to: Ne
            } = qe[Me];
            for (; Me < te - 1 && Ne > qe[Me + 1].from - 500;) Ne = qe[++Me].to;
            Pe.highlight(ye.state, ee, Ne, ((ee, Pe) => {
              let Ne = ye.state.selection.FR.some((Ne => Ne.from == ee && Ne.to == Pe));
              Ye.add(ee, Pe, Ne ? Ee : we)
            }))
          }
          return Ye.finish()
        }
      }, {
        IP: ee => ee.IP
      });

    function oe(ee) {
      return Pe => {
        let Ne = Pe.state.field(ne, !1);
        return Ne && Ne.query.spec.valid ? ee(Pe, Ne) : ce(Pe)
      }
    }
    const ge = oe(((ee, Pe) => {
        let {
          query: Ne
        } = Pe, {
          to: Me
        } = ee.state.selection.main, ye = Ne.nextMatch(ee.state, Me, Me);
        if (!ye) return !1;
        let Ye = qe.q.single(ye.from, ye.to),
          te = ee.state.facet(Ze);
        return ee.dispatch({
          selection: Ye,
          effects: [qP(ee, ye), te.scrollToMatch(Ye.main, ee)],
          userEvent: "select.search"
        }), Oe(ee), !0
      })),
      Ge = oe(((ee, Pe) => {
        let {
          query: Ne
        } = Pe, {
          state: Me
        } = ee, {
          from: ye
        } = Me.selection.main, Ye = Ne.prevMatch(Me, ye, ye);
        if (!Ye) return !1;
        let te = qe.q.single(Ye.from, Ye.to),
          le = ee.state.facet(Ze);
        return ee.dispatch({
          selection: te,
          effects: [qP(ee, Ye), le.scrollToMatch(te.main, ee)],
          userEvent: "select.search"
        }), Oe(ee), !0
      })),
      re = oe(((ee, Pe) => {
        let {
          query: Ne
        } = Pe, Me = Ne.matchAll(ee.state, 1e3);
        return !(!Me || !Me.length) && (ee.dispatch({
          selection: qe.q.create(Me.map((ee => qe.q.range(ee.from, ee.to)))),
          userEvent: "select.search.matches"
        }), !0)
      })),
      Be = oe(((ee, Pe) => {
        let {
          query: Ne
        } = Pe, {
          state: ye
        } = ee, {
          from: Ye,
          to: te
        } = ye.selection.main;
        if (ye.readOnly) return !1;
        let le = Ne.nextMatch(ye, Ye, Ye);
        if (!le) return !1;
        let se, Qe, xe = le,
          Re = [],
          Le = [];
        xe.from == Ye && xe.to == te && (Qe = ye.toText(Ne.getReplacement(xe)), Re.push({
          from: xe.from,
          to: xe.to,
          insert: Qe
        }), xe = Ne.nextMatch(ye, xe.from, xe.to), Le.push(Me.i.announce.of(ye.phrase("replaced match on line $", ye.doc.lineAt(Ye).number) + ".")));
        let me = ee.state.changes(Re);
        return xe && (se = qe.q.single(xe.from, xe.to).map(me), Le.push(qP(ee, xe)), Le.push(ye.facet(Ze).scrollToMatch(se.main, ee))), ee.dispatch({
          changes: me,
          selection: se,
          effects: Le,
          userEvent: "input.replace"
        }), !0
      })),
      Ce = oe(((ee, Pe) => {
        let {
          query: Ne
        } = Pe;
        if (ee.state.readOnly) return !1;
        let qe = Ne.matchAll(ee.state, 1e9).map((ee => {
          let {
            from: Pe,
            to: Me
          } = ee;
          return {
            from: Pe,
            to: Me,
            insert: Ne.getReplacement(ee)
          }
        }));
        if (!qe.length) return !1;
        let ye = ee.state.phrase("replaced $ matches", qe.length) + ".";
        return ee.dispatch({
          changes: qe,
          effects: Me.i.announce.of(ye),
          userEvent: "input.replace.all"
        }), !0
      }));

    function fe(ee) {
      return ee.state.facet(Ze).createPanel(ee)
    }

    function Ie(ee, Pe) {
      var Ne, Me, qe, ye, Ye;
      let te = ee.selection.main,
        le = te.empty || te.to > te.from + 100 ? "" : ee.sliceDoc(te.from, te.to);
      if (Pe && !le) return Pe;
      let se = ee.facet(Ze);
      return new je({
        search: (null !== (Ne = null === Pe || void 0 === Pe ? void 0 : Pe.literal) && void 0 !== Ne ? Ne : se.literal) ? le : le.replace(/\n/g, "\\n"),
        caseSensitive: null !== (Me = null === Pe || void 0 === Pe ? void 0 : Pe.caseSensitive) && void 0 !== Me ? Me : se.caseSensitive,
        literal: null !== (qe = null === Pe || void 0 === Pe ? void 0 : Pe.literal) && void 0 !== qe ? qe : se.literal,
        regexp: null !== (ye = null === Pe || void 0 === Pe ? void 0 : Pe.regexp) && void 0 !== ye ? ye : se.regexp,
        wholeWord: null !== (Ye = null === Pe || void 0 === Pe ? void 0 : Pe.wholeWord) && void 0 !== Ye ? Ye : se.wholeWord
      })
    }

    function ie(ee) {
      let Pe = (0, Me.y)(ee, fe);
      return Pe && Pe.dom.querySelector("[main-field]")
    }

    function Oe(ee) {
      let Pe = ie(ee);
      Pe && Pe == ee.root.activeElement && Pe.select()
    }
    const ce = ee => {
        let Pe = ee.state.field(ne, !1);
        if (Pe && Pe.panel) {
          let Ne = ie(ee);
          if (Ne && Ne != ee.root.activeElement) {
            let Me = Ie(ee.state, Pe.query.spec);
            Me.valid && ee.dispatch({
              effects: pe.of(Me)
            }), Ne.focus(), Ne.select()
          }
        } else ee.dispatch({
          effects: [Ae.of(!0), Pe ? pe.of(Ie(ee.state, Pe.query.spec)) : qe.L.appendConfig.of(YP)]
        });
        return !0
      },
      ae = ee => {
        let Pe = ee.state.field(ne, !1);
        if (!Pe || !Pe.panel) return !1;
        let Ne = (0, Me.y)(ee, fe);
        return Ne && Ne.dom.contains(ee.root.activeElement) && ee.focus(), ee.dispatch({
          effects: Ae.of(!1)
        }), !0
      },
      be = [{
        key: "Mod-f",
        run: ce,
        scope: "editor search-panel"
      }, {
        key: "F3",
        run: ge,
        shift: Ge,
        scope: "editor search-panel",
        preventDefault: !0
      }, {
        key: "Mod-g",
        run: ge,
        shift: Ge,
        scope: "editor search-panel",
        preventDefault: !0
      }, {
        key: "Escape",
        run: ae,
        scope: "editor search-panel"
      }, {
        key: "Mod-Shift-l",
        run: ee => {
          let {
            state: Pe,
            dispatch: Ne
          } = ee, Me = Pe.selection;
          if (Me.FR.length > 1 || Me.main.empty) return !1;
          let {
            from: ye,
            to: Ye
          } = Me.main, le = [], se = 0;
          for (let Qe = new te(Pe.doc, Pe.sliceDoc(ye, Ye)); !Qe.next().done;) {
            if (le.length > 1e3) return !1;
            Qe.value.from == ye && (se = le.length), le.push(qe.q.range(Qe.value.from, Qe.value.to))
          }
          return Ne(Pe.update({
            selection: qe.q.create(le, se),
            userEvent: "select.search.matches"
          })), !0
        }
      }, {
        key: "Mod-Alt-g",
        run: ee => {
          let {
            state: Pe
          } = ee, Ne = String(Pe.doc.lineAt(ee.state.selection.main.head).number), {
            close: ye,
            result: Ye
          } = (0, Me.db)(ee, {
            label: Pe.phrase("Go to line"),
            input: {
              type: "text",
              name: "line",
              value: Ne
            },
            focus: !0,
            submitLabel: Pe.phrase("go")
          });
          return Ye.then((Ne => {
            let Ye = Ne && /^([+-])?(\d+)?(:\d+)?(%)?$/.exec(Ne.elements.line.value);
            if (!Ye) return void ee.dispatch({
              effects: ye
            });
            let te = Pe.doc.lineAt(Pe.selection.main.head),
              [, le, se, Qe, xe] = Ye,
              Re = Qe ? +Qe.slice(1) : 0,
              Le = se ? +se : te.number;
            if (se && xe) {
              let ee = Le / 100;
              le && (ee = ee * ("-" == le ? -1 : 1) + te.number / Pe.doc.lines), Le = Math.round(Pe.doc.lines * ee)
            } else se && le && (Le = Le * ("-" == le ? -1 : 1) + te.number);
            let me = Pe.doc.line(Math.max(1, Math.min(Pe.doc.lines, Le))),
              he = qe.q.cursor(me.from + Math.max(0, Math.min(Re, me.length)));
            ee.dispatch({
              effects: [ye, Me.i.scrollIntoView(he.from, {
                y: "center"
              })],
              selection: he
            })
          })), !0
        }
      }, {
        key: "Mod-d",
        run: ee => {
          let {
            state: Pe,
            dispatch: Ne
          } = ee, {
            FR: ye
          } = Pe.selection;
          if (ye.some((ee => ee.from === ee.to))) return (ee => {
            let {
              state: Pe,
              dispatch: Ne
            } = ee, {
              selection: Me
            } = Pe, ye = qe.q.create(Me.FR.map((ee => Pe.wordAt(ee.head) || qe.q.cursor(ee.head))), Me.mainIndex);
            return !ye.eq(Me) && (Ne(Pe.update({
              selection: ye
            })), !0)
          })({
            state: Pe,
            dispatch: Ne
          });
          let Ye = Pe.sliceDoc(ye[0].from, ye[0].to);
          if (Pe.selection.FR.some((ee => Pe.sliceDoc(ee.from, ee.to) != Ye))) return !1;
          let le = function(ee, Pe) {
            let {
              main: Ne,
              FR: Me
            } = ee.selection, qe = ee.wordAt(Ne.head), ye = qe && qe.from == Ne.from && qe.to == Ne.to;
            for (let Ye = !1, le = new te(ee.doc, Pe, Me[Me.length - 1].to);;) {
              if (le.next(), !le.done) {
                if (Ye && Me.some((ee => ee.from == le.value.from))) continue;
                if (ye) {
                  let Pe = ee.wordAt(le.value.from);
                  if (!Pe || Pe.from != le.value.from || Pe.to != le.value.to) continue
                }
                return le.value
              }
              if (Ye) return null;
              le = new te(ee.doc, Pe, 0, Math.max(0, Me[Me.length - 1].from - 1)), Ye = !0
            }
          }(Pe, Ye);
          return !!le && (Ne(Pe.update({
            selection: Pe.selection.addRange(qe.q.range(le.from, le.to), !1),
            effects: Me.i.scrollIntoView(le.to)
          })), !0)
        },
        preventDefault: !0
      }];
    class eP {
      constructor(ee) {
        this.view = ee;
        let Pe = this.query = ee.state.field(ne).query.spec;

        function Ne(ee, Pe, Ne) {
          return (0, ye.e)("button", {
            class: "cm-button",
            name: ee,
            onclick: Pe,
            type: "button"
          }, Ne)
        }
        this.commit = this.commit.bind(this), this.searchField = (0, ye.e)("input", {
          value: Pe.search,
          placeholder: PP(ee, "Find"),
          "aria-label": PP(ee, "Find"),
          class: "cm-textfield",
          name: "search",
          form: "",
          "main-field": "true",
          onchange: this.commit,
          onkeyup: this.commit
        }), this.replaceField = (0, ye.e)("input", {
          value: Pe.replace,
          placeholder: PP(ee, "Replace"),
          "aria-label": PP(ee, "Replace"),
          class: "cm-textfield",
          name: "replace",
          form: "",
          onchange: this.commit,
          onkeyup: this.commit
        }), this.caseField = (0, ye.e)("input", {
          type: "checkbox",
          name: "case",
          form: "",
          checked: Pe.caseSensitive,
          onchange: this.commit
        }), this.reField = (0, ye.e)("input", {
          type: "checkbox",
          name: "re",
          form: "",
          checked: Pe.regexp,
          onchange: this.commit
        }), this.wordField = (0, ye.e)("input", {
          type: "checkbox",
          name: "word",
          form: "",
          checked: Pe.wholeWord,
          onchange: this.commit
        }), this.dom = (0, ye.e)("div", {
          onkeydown: ee => this.keydown(ee),
          class: "cm-search"
        }, [this.searchField, Ne("next", (() => ge(ee)), [PP(ee, "next")]), Ne("prev", (() => Ge(ee)), [PP(ee, "previous")]), Ne("select", (() => re(ee)), [PP(ee, "all")]), (0, ye.e)("label", null, [this.caseField, PP(ee, "match case")]), (0, ye.e)("label", null, [this.reField, PP(ee, "regexp")]), (0, ye.e)("label", null, [this.wordField, PP(ee, "by word")]), ...ee.state.readOnly ? [] : [(0, ye.e)("br"), this.replaceField, Ne("replace", (() => Be(ee)), [PP(ee, "replace")]), Ne("replaceAll", (() => Ce(ee)), [PP(ee, "replace all")])], (0, ye.e)("button", {
          name: "close",
          onclick: () => ae(ee),
          "aria-label": PP(ee, "close"),
          type: "button"
        }, ["\xd7"])])
      }
      commit() {
        let ee = new je({
          search: this.searchField.value,
          caseSensitive: this.caseField.checked,
          regexp: this.reField.checked,
          wholeWord: this.wordField.checked,
          replace: this.replaceField.value
        });
        ee.eq(this.query) || (this.query = ee, this.view.dispatch({
          effects: pe.of(ee)
        }))
      }
      keydown(ee) {
        (0, Me.bb)(this.view, ee, "search-panel") ? ee.preventDefault(): 13 == ee.keyCode && ee.target == this.searchField ? (ee.preventDefault(), (ee.shiftKey ? Ge : ge)(this.view)) : 13 == ee.keyCode && ee.target == this.replaceField && (ee.preventDefault(), Be(this.view))
      }
      update(ee) {
        for (let Pe of ee.transactions)
          for (let ee of Pe.effects) ee.is(pe) && !ee.value.eq(this.query) && this.setQuery(ee.value)
      }
      setQuery(ee) {
        this.query = ee, this.searchField.value = ee.search, this.replaceField.value = ee.replace, this.caseField.checked = ee.caseSensitive, this.reField.checked = ee.regexp, this.wordField.checked = ee.wholeWord
      }
      mount() {
        this.searchField.select()
      }
      get pos() {
        return 80
      }
      get top() {
        return this.view.state.facet(Ze).top
      }
    }

    function PP(ee, Pe) {
      return ee.state.phrase(Pe)
    }
    const NP = 30,
      MP = /[\s\.,:;?!]/;

    function qP(ee, Pe) {
      let {
        from: Ne,
        to: qe
      } = Pe, ye = ee.state.doc.lineAt(Ne), Ye = ee.state.doc.lineAt(qe).to, te = Math.max(ye.from, Ne - NP), le = Math.min(Ye, qe + NP), se = ee.state.sliceDoc(te, le);
      if (te != ye.from)
        for (let Me = 0; Me < NP; Me++)
          if (!MP.test(se[Me + 1]) && MP.test(se[Me])) {
            se = se.slice(Me);
            break
          } if (le != Ye)
        for (let Me = se.length - 1; Me > se.length - NP; Me--)
          if (!MP.test(se[Me - 1]) && MP.test(se[Me])) {
            se = se.slice(0, Me);
            break
          } return Me.i.announce.of(`${ee.state.phrase("current match")}. ${se} ${ee.state.phrase("on line")} ${ye.number}.`)
    }
    const yP = Me.i.baseTheme({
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
      YP = [ne, qe.D.low(Te), yP]
  },
  55064: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => ve,
      e: () => sP,
      i: () => Kq,
      j: () => yY,
      n: () => OP,
      q: () => De,
      u: () => ky,
      v: () => Oq,
      w: () => yy,
      y: () => Oy,
      z: () => fy,
      D: () => QY,
      F: () => Hy,
      E: () => DY,
      I: () => Ly,
      M: () => Cy,
      P: () => Aq,
      R: () => KY,
      V: () => CP,
      Z: () => Fy,
      ab: () => Ky,
      bb: () => wq,
      db: () => PY,
      gb: () => eY,
      hb: () => Ty
    });
    for (var Me = Ne(55060), qe = Ne(55072), ye = {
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
      }, Ye = {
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
      }, te = "undefined" != typeof navigator && /Mac/.test(navigator.platform), le = "undefined" != typeof navigator && /MSIE \d|Trident\/(?:[7-9]|\d{2,})\..*rv:(\d+)/.exec(navigator.userAgent), se = 0; se < 10; se++) ye[48 + se] = ye[96 + se] = String(se);
    for (se = 1; se <= 24; se++) ye[se + 111] = "F" + se;
    for (se = 65; se <= 90; se++) ye[se] = String.fromCharCode(se + 32), Ye[se] = String.fromCharCode(se);
    for (var Qe in ye) Ye.hasOwnProperty(Qe) || (Ye[Qe] = ye[Qe]);
    var xe = Ne(55080);
    let Re = "undefined" != typeof navigator ? navigator : {
        userAgent: "",
        vendor: "",
        platform: ""
      },
      Le = "undefined" != typeof document ? document : {
        documentElement: {
          style: {}
        }
      };
    const me = /Edge\/(\d+)/.exec(Re.userAgent),
      he = /MSIE \d/.test(Re.userAgent),
      ue = /Trident\/(?:[7-9]|\d{2,})\..*rv:(\d+)/.exec(Re.userAgent),
      He = !!(he || ue || me),
      Xe = !He && /gecko\/(\d+)/i.test(Re.userAgent),
      de = !He && /Chrome\/(\d+)/.exec(Re.userAgent),
      Ve = "webkitFontSmoothing" in Le.documentElement.style,
      Fe = !He && /Apple Computer/.test(Re.vendor),
      Se = Fe && (/Mobile\/\w+/.test(Re.userAgent) || Re.maxTouchPoints > 2);
    var Ze = {
      mac: Se || /Mac/.test(Re.platform),
      windows: /Win/.test(Re.platform),
      linux: /Linux|X11/.test(Re.platform),
      ie: He,
      ie_version: he ? Le.documentMode || 6 : ue ? +ue[1] : me ? +me[1] : 0,
      gecko: Xe,
      gecko_version: Xe ? +(/Firefox\/(\d+)/.exec(Re.userAgent) || [0, 0])[1] : 0,
      chrome: !!de,
      chrome_version: de ? +de[1] : 0,
      ios: Se,
      android: /Android\b/.test(Re.userAgent),
      webkit: Ve,
      webkit_version: Ve ? +(/\bAppleWebKit\/(\d+)/.exec(Re.userAgent) || [0, 0])[1] : 0,
      safari: Fe,
      safari_version: Fe ? +(/\bVersion\/(\d+(\.\d+)?)/.exec(Re.userAgent) || [0, 0])[1] : 0,
      tabSize: null != Le.documentElement.style.tabSize ? "tab-size" : "-moz-tab-size"
    };

    function je(ee, Pe) {
      for (let Ne in ee) "class" == Ne && Pe.class ? Pe.class += " " + ee.class : "style" == Ne && Pe.style ? Pe.style += ";" + ee.style : Pe[Ne] = ee[Ne];
      return Pe
    }
    const Ke = Object.create(null);

    function ze(ee, Pe, Ne) {
      if (ee == Pe) return !0;
      ee || (ee = Ke), Pe || (Pe = Ke);
      let Me = Object.keys(ee),
        qe = Object.keys(Pe);
      if (Me.length - (Ne && Me.indexOf(Ne) > -1 ? 1 : 0) != qe.length - (Ne && qe.indexOf(Ne) > -1 ? 1 : 0)) return !1;
      for (let ye of Me)
        if (ye != Ne && (-1 == qe.indexOf(ye) || ee[ye] !== Pe[ye])) return !1;
      return !0
    }

    function We(ee, Pe, Ne) {
      let Me = !1;
      if (Pe)
        for (let qe in Pe) Ne && qe in Ne || (Me = !0, "style" == qe ? ee.style.cssText = "" : ee.removeAttribute(qe));
      if (Ne)
        for (let qe in Ne) Pe && Pe[qe] == Ne[qe] || (Me = !0, "style" == qe ? ee.style.cssText = Ne[qe] : ee.setAttribute(qe, Ne[qe]));
      return Me
    }

    function ke(ee) {
      let Pe = Object.create(null);
      for (let Ne = 0; Ne < ee.attributes.length; Ne++) {
        let Me = ee.attributes[Ne];
        Pe[Me.name] = Me.value
      }
      return Pe
    }
    class De {
      eq(ee) {
        return !1
      }
      updateDOM(ee, Pe, Ne) {
        return !1
      }
      compare(ee) {
        return this == ee || this.constructor == ee.constructor && this.eq(ee)
      }
      get estimatedHeight() {
        return -1
      }
      get lineBreaks() {
        return 0
      }
      ignoreEvent(ee) {
        return !0
      }
      coordsAt(ee, Pe, Ne) {
        return null
      }
      get isHidden() {
        return !1
      }
      get editable() {
        return !1
      }
      destroy(ee) {}
    }
    var Je = function(ee) {
      return ee[ee.Text = 0] = "Text", ee[ee.WidgetBefore = 1] = "WidgetBefore", ee[ee.WidgetAfter = 2] = "WidgetAfter", ee[ee.WidgetRange = 3] = "WidgetRange", ee
    }(Je || (Je = {}));
    class ve extends Me.I {
      constructor(ee, Pe, Ne, Me) {
        super(), this.startSide = ee, this.endSide = Pe, this.widget = Ne, this.spec = Me
      }
      get heightRelevant() {
        return !1
      }
      static mark(ee) {
        return new pe(ee)
      }
      static widget(ee) {
        let Pe = Math.max(-1e4, Math.min(1e4, ee.side || 0)),
          Ne = !!ee.block;
        return Pe += Ne && !ee.inlineOrder ? Pe > 0 ? 3e8 : -4e8 : Pe > 0 ? 1e8 : -1e8, new ne(ee, Pe, Pe, Ne, ee.widget || null, !1)
      }
      static replace(ee) {
        let Pe, Ne, Me = !!ee.block;
        if (ee.isBlockGap) Pe = -5e8, Ne = 4e8;
        else {
          let {
            start: qe,
            end: ye
          } = Ue(ee, Me);
          Pe = (qe ? Me ? -3e8 : -1 : 5e8) - 1, Ne = 1 + (ye ? Me ? 2e8 : 1 : -6e8)
        }
        return new ne(ee, Pe, Ne, Me, ee.widget || null, !0)
      }
      static line(ee) {
        return new Ae(ee)
      }
      static set(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return Me.H.of(ee, Pe)
      }
      hasHeight() {
        return !!this.widget && this.widget.estimatedHeight > -1
      }
    }
    ve.none = Me.H.empty;
    class pe extends ve {
      constructor(ee) {
        let {
          start: Pe,
          end: Ne
        } = Ue(ee);
        super(Pe ? -1 : 5e8, Ne ? 1 : -6e8, null, ee), this.tagName = ee.tagName || "span", this.attrs = ee.class && ee.attributes ? je(ee.attributes, {
          class: ee.class
        }) : ee.class ? {
          class: ee.class
        } : ee.attributes || Ke
      }
      eq(ee) {
        return this == ee || ee instanceof pe && this.tagName == ee.tagName && ze(this.attrs, ee.attrs)
      }
      range(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ee;
        if (ee >= Pe) throw new RangeError("Mark decorations may not be empty");
        return super.range(ee, Pe)
      }
    }
    pe.prototype.point = !1;
    class Ae extends ve {
      constructor(ee) {
        super(-2e8, -2e8, null, ee)
      }
      eq(ee) {
        return ee instanceof Ae && this.spec.class == ee.spec.class && ze(this.spec.attributes, ee.spec.attributes)
      }
      range(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ee;
        if (Pe != ee) throw new RangeError("Line decoration ranges must be zero-length");
        return super.range(ee, Pe)
      }
    }
    Ae.prototype.mapMode = Me.B.TrackBefore, Ae.prototype.point = !0;
    class ne extends ve {
      constructor(ee, Pe, Ne, qe, ye, Ye) {
        super(Pe, Ne, ye, ee), this.block = qe, this.isReplace = Ye, this.mapMode = qe ? Pe <= 0 ? Me.B.TrackBefore : Me.B.TrackAfter : Me.B.TrackDel
      }
      get type() {
        return this.startSide != this.endSide ? Je.WidgetRange : this.startSide <= 0 ? Je.WidgetBefore : Je.WidgetAfter
      }
      get heightRelevant() {
        return this.block || !!this.widget && (this.widget.estimatedHeight >= 5 || this.widget.lineBreaks > 0)
      }
      eq(ee) {
        return ee instanceof ne && (Pe = this.widget, Ne = ee.widget, Pe == Ne || !!(Pe && Ne && Pe.compare(Ne))) && this.block == ee.block && this.startSide == ee.startSide && this.endSide == ee.endSide;
        var Pe, Ne
      }
      range(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ee;
        if (this.isReplace && (ee > Pe || ee == Pe && this.startSide > 0 && this.endSide <= 0)) throw new RangeError("Invalid range for replacement decoration");
        if (!this.isReplace && Pe != ee) throw new RangeError("Widget decorations can only have zero-length ranges");
        return super.range(ee, Pe)
      }
    }

    function Ue(ee) {
      let Pe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
        {
          inclusiveStart: Ne,
          inclusiveEnd: Me
        } = ee;
      return null == Ne && (Ne = ee.inclusive), null == Me && (Me = ee.inclusive), {
        start: null !== Ne && void 0 !== Ne ? Ne : Pe,
        end: null !== Me && void 0 !== Me ? Me : Pe
      }
    }

    function we(ee, Pe, Ne) {
      let Me = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        qe = Ne.length - 1;
      qe >= 0 && Ne[qe] + Me >= ee ? Ne[qe] = Math.max(Ne[qe], Pe) : Ne.push(ee, Pe)
    }
    ne.prototype.point = !0;
    class Ee extends Me.I {
      constructor(ee, Pe) {
        super(), this.tagName = ee, this.attributes = Pe
      }
      eq(ee) {
        return ee == this || ee instanceof Ee && this.tagName == ee.tagName && ze(this.attributes, ee.attributes)
      }
      static create(ee) {
        return new Ee(ee.tagName, ee.attributes || Ke)
      }
      static set(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return Me.H.of(ee, Pe)
      }
    }

    function Te(ee) {
      let Pe;
      return Pe = 11 == ee.nodeType ? ee.getSelection ? ee : ee.ownerDocument : ee, Pe.getSelection()
    }

    function oe(ee, Pe) {
      return !!Pe && (ee == Pe || ee.contains(1 != Pe.nodeType ? Pe.parentNode : Pe))
    }

    function ge(ee, Pe) {
      if (!Pe.anchorNode) return !1;
      try {
        return oe(ee, Pe.anchorNode)
      } catch (Ne) {
        return !1
      }
    }

    function Ge(ee) {
      return 3 == ee.nodeType ? MP(ee, 0, ee.nodeValue.length).getClientRects() : 1 == ee.nodeType ? ee.getClientRects() : []
    }

    function re(ee, Pe, Ne, Me) {
      return !!Ne && (fe(ee, Pe, Ne, Me, -1) || fe(ee, Pe, Ne, Me, 1))
    }

    function Be(ee) {
      for (var Pe = 0;; Pe++)
        if (!(ee = ee.previousSibling)) return Pe
    }

    function Ce(ee) {
      return 1 == ee.nodeType && /^(DIV|P|LI|UL|OL|BLOCKQUOTE|DD|DT|H\d|SECTION|PRE)$/.test(ee.nodeName)
    }

    function fe(ee, Pe, Ne, Me, qe) {
      for (;;) {
        if (ee == Ne && Pe == Me) return !0;
        if (Pe == (qe < 0 ? 0 : Ie(ee))) {
          if ("DIV" == ee.nodeName) return !1;
          let Ne = ee.parentNode;
          if (!Ne || 1 != Ne.nodeType) return !1;
          Pe = Be(ee) + (qe < 0 ? 0 : 1), ee = Ne
        } else {
          if (1 != ee.nodeType) return !1;
          if (1 == (ee = ee.childNodes[Pe + (qe < 0 ? -1 : 0)]).nodeType && "false" == ee.contentEditable) return !1;
          Pe = qe < 0 ? Ie(ee) : 0
        }
      }
    }

    function Ie(ee) {
      return 3 == ee.nodeType ? ee.nodeValue.length : ee.childNodes.length
    }

    function ie(ee, Pe) {
      let Ne = Pe ? ee.left : ee.right;
      return {
        left: Ne,
        right: Ne,
        top: ee.top,
        bottom: ee.bottom
      }
    }

    function Oe(ee) {
      let Pe = ee.visualViewport;
      return Pe ? {
        left: 0,
        right: Pe.width,
        top: 0,
        bottom: Pe.height
      } : {
        left: 0,
        right: ee.innerWidth,
        top: 0,
        bottom: ee.innerHeight
      }
    }

    function ce(ee, Pe) {
      let Ne = Pe.width / ee.offsetWidth,
        Me = Pe.height / ee.offsetHeight;
      return (Ne > .995 && Ne < 1.005 || !isFinite(Ne) || Math.abs(Pe.width - ee.offsetWidth) < 1) && (Ne = 1), (Me > .995 && Me < 1.005 || !isFinite(Me) || Math.abs(Pe.height - ee.offsetHeight) < 1) && (Me = 1), {
        scaleX: Ne,
        scaleY: Me
      }
    }

    function ae(ee) {
      let Pe = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
        Ne = ee.ownerDocument,
        Me = null,
        qe = null;
      for (let ye = ee.parentNode; ye && (ye != Ne.body && (Pe && !Me || !qe));)
        if (1 == ye.nodeType) !qe && ye.scrollHeight > ye.clientHeight && (qe = ye), Pe && !Me && ye.scrollWidth > ye.clientWidth && (Me = ye), ye = ye.assignedSlot || ye.parentNode;
        else {
          if (11 != ye.nodeType) break;
          ye = ye.host
        } return {
        x: Me,
        y: qe
      }
    }
    Ee.prototype.startSide = Ee.prototype.endSide = -1;
    class be {
      constructor() {
        this.anchorNode = null, this.anchorOffset = 0, this.focusNode = null, this.focusOffset = 0
      }
      eq(ee) {
        return this.anchorNode == ee.anchorNode && this.anchorOffset == ee.anchorOffset && this.focusNode == ee.focusNode && this.focusOffset == ee.focusOffset
      }
      setRange(ee) {
        let {
          anchorNode: Pe,
          focusNode: Ne
        } = ee;
        this.set(Pe, Math.min(ee.anchorOffset, Pe ? Ie(Pe) : 0), Ne, Math.min(ee.focusOffset, Ne ? Ie(Ne) : 0))
      }
      set(ee, Pe, Ne, Me) {
        this.anchorNode = ee, this.anchorOffset = Pe, this.focusNode = Ne, this.focusOffset = Me
      }
    }
    let eP, PP = null;

    function NP(ee) {
      if (ee.setActive) return ee.setActive();
      if (PP) return ee.focus(PP);
      let Pe = [];
      for (let Ne = ee; Ne && (Pe.push(Ne, Ne.scrollTop, Ne.scrollLeft), Ne != Ne.ownerDocument); Ne = Ne.parentNode);
      if (ee.focus(null == PP ? {
          get preventScroll() {
            return PP = {
              preventScroll: !0
            }, !0
          }
        } : void 0), !PP) {
        PP = !1;
        for (let ee = 0; ee < Pe.length;) {
          let Ne = Pe[ee++],
            Me = Pe[ee++],
            qe = Pe[ee++];
          Ne.scrollTop != Me && (Ne.scrollTop = Me), Ne.scrollLeft != qe && (Ne.scrollLeft = qe)
        }
      }
    }

    function MP(ee, Pe) {
      let Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Pe,
        Me = eP || (eP = document.createRange());
      return Me.setEnd(ee, Ne), Me.setStart(ee, Pe), Me
    }

    function qP(ee, Pe, Ne, Me) {
      let qe = {
        key: Pe,
        code: Pe,
        keyCode: Ne,
        which: Ne,
        cancelable: !0
      };
      Me && ({
        altKey: qe.altKey,
        ctrlKey: qe.ctrlKey,
        shiftKey: qe.shiftKey,
        metaKey: qe.metaKey
      } = Me);
      let ye = new KeyboardEvent("keydown", qe);
      ye.synthetic = !0, ee.dispatchEvent(ye);
      let Ye = new KeyboardEvent("keyup", qe);
      return Ye.synthetic = !0, ee.dispatchEvent(Ye), ye.defaultPrevented || Ye.defaultPrevented
    }

    function yP(ee) {
      return ee instanceof Window ? ee.pageYOffset > Math.max(0, ee.document.documentElement.scrollHeight - ee.innerHeight - 4) : ee.scrollTop > Math.max(1, ee.scrollHeight - ee.clientHeight - 4)
    }

    function YP(ee, Pe) {
      for (let Ne = ee, Me = Pe;;) {
        if (3 == Ne.nodeType && Me > 0) return {
          node: Ne,
          offset: Me
        };
        if (1 == Ne.nodeType && Me > 0) {
          if ("false" == Ne.contentEditable) return null;
          Ne = Ne.childNodes[Me - 1], Me = Ie(Ne)
        } else {
          if (!Ne.parentNode || Ce(Ne)) return null;
          Me = Be(Ne), Ne = Ne.parentNode
        }
      }
    }

    function tP(ee, Pe) {
      for (let Ne = ee, Me = Pe;;) {
        if (3 == Ne.nodeType && Me < Ne.nodeValue.length) return {
          node: Ne,
          offset: Me
        };
        if (1 == Ne.nodeType && Me < Ne.childNodes.length) {
          if ("false" == Ne.contentEditable) return null;
          Ne = Ne.childNodes[Me], Me = 0
        } else {
          if (!Ne.parentNode || Ce(Ne)) return null;
          Me = Be(Ne) + 1, Ne = Ne.parentNode
        }
      }
    }
    Ze.safari && Ze.safari_version >= 26 && (PP = !1);
    class lP {
      constructor(ee, Pe) {
        let Ne = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        this.node = ee, this.offset = Pe, this.precise = Ne
      }
      static before(ee, Pe) {
        return new lP(ee.parentNode, Be(ee), Pe)
      }
      static after(ee, Pe) {
        return new lP(ee.parentNode, Be(ee) + 1, Pe)
      }
    }
    var sP = function(ee) {
      return ee[ee.LTR = 0] = "LTR", ee[ee.RTL = 1] = "RTL", ee
    }(sP || (sP = {}));
    const QP = sP.LTR,
      xP = sP.RTL;

    function RP(ee) {
      let Pe = [];
      for (let Ne = 0; Ne < ee.length; Ne++) Pe.push(1 << +ee[Ne]);
      return Pe
    }
    const LP = RP("88888888888888888888888888888888888666888888787833333333337888888000000000000000000000000008888880000000000000000000000000088888888888888888888888888888888888887866668888088888663380888308888800000000000000000000000800000000000000000000000000000008"),
      mP = RP("4444448826627288999999999992222222222222222222222222222222222222222222222229999999999999999999994444444444644222822222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222999999949999999229989999223333333333"),
      hP = Object.create(null),
      uP = [];
    for (let JY of ["()", "[]", "{}"]) {
      let ee = JY.charCodeAt(0),
        Pe = JY.charCodeAt(1);
      hP[ee] = Pe, hP[Pe] = -ee
    }

    function HP(ee) {
      return ee <= 247 ? LP[ee] : 1424 <= ee && ee <= 1524 ? 2 : 1536 <= ee && ee <= 1785 ? mP[ee - 1536] : 1774 <= ee && ee <= 2220 ? 4 : 8192 <= ee && ee <= 8204 ? 256 : 64336 <= ee && ee <= 65023 ? 4 : 1
    }
    const XP = /[\u0590-\u05f4\u0600-\u06ff\u0700-\u08ac\ufb50-\ufdff]/;
    class dP {
      get dir() {
        return this.level % 2 ? xP : QP
      }
      constructor(ee, Pe, Ne) {
        this.from = ee, this.to = Pe, this.level = Ne
      }
      side(ee, Pe) {
        return this.dir == Pe == ee ? this.to : this.from
      }
      forward(ee, Pe) {
        return ee == (this.dir == Pe)
      }
      static find(ee, Pe, Ne, Me) {
        let qe = -1;
        for (let ye = 0; ye < ee.length; ye++) {
          let Ye = ee[ye];
          if (Ye.from <= Pe && Ye.to >= Pe) {
            if (Ye.level == Ne) return ye;
            (qe < 0 || (0 != Me ? Me < 0 ? Ye.from < Pe : Ye.to > Pe : ee[qe].level > Ye.level)) && (qe = ye)
          }
        }
        if (qe < 0) throw new RangeError("Index out of range");
        return qe
      }
    }

    function VP(ee, Pe) {
      if (ee.length != Pe.length) return !1;
      for (let Ne = 0; Ne < ee.length; Ne++) {
        let Me = ee[Ne],
          qe = Pe[Ne];
        if (Me.from != qe.from || Me.to != qe.to || Me.direction != qe.direction || !VP(Me.inner, qe.inner)) return !1
      }
      return !0
    }
    const FP = [];

    function SP(ee, Pe, Ne, Me, qe, ye, Ye) {
      let te = Me % 2 ? 2 : 1;
      if (Me % 2 == qe % 2)
        for (let le = Pe, se = 0; le < Ne;) {
          let Pe = !0,
            Qe = !1;
          if (se == ye.length || le < ye[se].from) {
            let ee = FP[le];
            ee != te && (Pe = !1, Qe = 16 == ee)
          }
          let xe = Pe || 1 != te ? null : [],
            Re = Pe ? Me : Me + 1,
            Le = le;
          ee: for (;;)
            if (se < ye.length && Le == ye[se].from) {
              if (Qe) break ee;
              let me = ye[se];
              if (!Pe)
                for (let ee = me.to, Pe = se + 1;;) {
                  if (ee == Ne) break ee;
                  if (!(Pe < ye.length && ye[Pe].from == ee)) {
                    if (FP[ee] == te) break ee;
                    break
                  }
                  ee = ye[Pe++].to
                }
              if (se++, xe) xe.push(me);
              else {
                me.from > le && Ye.push(new dP(le, me.from, Re)), ZP(ee, me.direction == QP != !(Re % 2) ? Me + 1 : Me, qe, me.inner, me.from, me.to, Ye), le = me.to
              }
              Le = me.to
            } else {
              if (Le == Ne || (Pe ? FP[Le] != te : FP[Le] == te)) break;
              Le++
            } xe ? SP(ee, le, Le, Me + 1, qe, xe, Ye) : le < Le && Ye.push(new dP(le, Le, Re)), le = Le
        } else
          for (let le = Ne, se = ye.length; le > Pe;) {
            let Ne = !0,
              Qe = !1;
            if (!se || le > ye[se - 1].to) {
              let ee = FP[le - 1];
              ee != te && (Ne = !1, Qe = 16 == ee)
            }
            let xe = Ne || 1 != te ? null : [],
              Re = Ne ? Me : Me + 1,
              Le = le;
            ee: for (;;)
              if (se && Le == ye[se - 1].to) {
                if (Qe) break ee;
                let me = ye[--se];
                if (!Ne)
                  for (let ee = me.from, Ne = se;;) {
                    if (ee == Pe) break ee;
                    if (!Ne || ye[Ne - 1].to != ee) {
                      if (FP[ee - 1] == te) break ee;
                      break
                    }
                    ee = ye[--Ne].from
                  }
                if (xe) xe.push(me);
                else {
                  me.to < le && Ye.push(new dP(me.to, le, Re)), ZP(ee, me.direction == QP != !(Re % 2) ? Me + 1 : Me, qe, me.inner, me.from, me.to, Ye), le = me.from
                }
                Le = me.from
              } else {
                if (Le == Pe || (Ne ? FP[Le - 1] != te : FP[Le - 1] == te)) break;
                Le--
              } xe ? SP(ee, Le, le, Me + 1, qe, xe, Ye) : Le < le && Ye.push(new dP(Le, le, Re)), le = Le
          }
    }

    function ZP(ee, Pe, Ne, Me, qe, ye, Ye) {
      let te = Pe % 2 ? 2 : 1;
      ! function(ee, Pe, Ne, Me, qe) {
        for (let ye = 0; ye <= Me.length; ye++) {
          let Ye = ye ? Me[ye - 1].to : Pe,
            te = ye < Me.length ? Me[ye].from : Ne,
            le = ye ? 256 : qe;
          for (let Pe = Ye, Ne = le, Me = le; Pe < te; Pe++) {
            let qe = HP(ee.charCodeAt(Pe));
            512 == qe ? qe = Ne : 8 == qe && 4 == Me && (qe = 16), FP[Pe] = 4 == qe ? 2 : qe, 7 & qe && (Me = qe), Ne = qe
          }
          for (let ee = Ye, Pe = le, Me = le; ee < te; ee++) {
            let qe = FP[ee];
            if (128 == qe) ee < te - 1 && Pe == FP[ee + 1] && 24 & Pe ? qe = FP[ee] = Pe : FP[ee] = 256;
            else if (64 == qe) {
              let qe = ee + 1;
              for (; qe < te && 64 == FP[qe];) qe++;
              let ye = ee && 8 == Pe || qe < Ne && 8 == FP[qe] ? 1 == Me ? 1 : 8 : 256;
              for (let Pe = ee; Pe < qe; Pe++) FP[Pe] = ye;
              ee = qe - 1
            } else 8 == qe && 1 == Me && (FP[ee] = 1);
            Pe = qe, 7 & qe && (Me = qe)
          }
        }
      }(ee, qe, ye, Me, te),
      function(ee, Pe, Ne, Me, qe) {
        let ye = 1 == qe ? 2 : 1;
        for (let Ye = 0, te = 0, le = 0; Ye <= Me.length; Ye++) {
          let se = Ye ? Me[Ye - 1].to : Pe,
            Qe = Ye < Me.length ? Me[Ye].from : Ne;
          for (let Pe, Ne, Me, Ye = se; Ye < Qe; Ye++)
            if (Ne = hP[Pe = ee.charCodeAt(Ye)])
              if (Ne < 0) {
                for (let ee = te - 3; ee >= 0; ee -= 3)
                  if (uP[ee + 1] == -Ne) {
                    let Pe = uP[ee + 2],
                      Ne = 2 & Pe ? qe : 4 & Pe ? 1 & Pe ? ye : qe : 0;
                    Ne && (FP[Ye] = FP[uP[ee]] = Ne), te = ee;
                    break
                  }
              } else {
                if (189 == uP.length) break;
                uP[te++] = Ye, uP[te++] = Pe, uP[te++] = le
              }
          else if (2 == (Me = FP[Ye]) || 1 == Me) {
            let ee = Me == qe;
            le = ee ? 0 : 1;
            for (let Pe = te - 3; Pe >= 0; Pe -= 3) {
              let Ne = uP[Pe + 2];
              if (2 & Ne) break;
              if (ee) uP[Pe + 2] |= 2;
              else {
                if (4 & Ne) break;
                uP[Pe + 2] |= 4
              }
            }
          }
        }
      }(ee, qe, ye, Me, te),
      function(ee, Pe, Ne, Me) {
        for (let qe = 0, ye = Me; qe <= Ne.length; qe++) {
          let Ye = qe ? Ne[qe - 1].to : ee,
            te = qe < Ne.length ? Ne[qe].from : Pe;
          for (let le = Ye; le < te;) {
            let Ye = FP[le];
            if (256 == Ye) {
              let Ye = le + 1;
              for (;;)
                if (Ye == te) {
                  if (qe == Ne.length) break;
                  Ye = Ne[qe++].to, te = qe < Ne.length ? Ne[qe].from : Pe
                } else {
                  if (256 != FP[Ye]) break;
                  Ye++
                } let se = 1 == ye,
                Qe = se == (1 == (Ye < Pe ? FP[Ye] : Me)) ? se ? 1 : 2 : Me;
              for (let Pe = Ye, Me = qe, ye = Me ? Ne[Me - 1].to : ee; Pe > le;) Pe == ye && (Pe = Ne[--Me].from, ye = Me ? Ne[Me - 1].to : ee), FP[--Pe] = Qe;
              le = Ye
            } else ye = Ye, le++
          }
        }
      }(qe, ye, Me, te), SP(ee, qe, ye, Pe, Ne, Me, Ye)
    }

    function jP(ee, Pe, Ne) {
      if (!ee) return [new dP(0, 0, Pe == xP ? 1 : 0)];
      if (Pe == QP && !Ne.length && !XP.test(ee)) return KP(ee.length);
      if (Ne.length)
        for (; ee.length > FP.length;) FP[FP.length] = 256;
      let Me = [],
        qe = Pe == QP ? 0 : 1;
      return ZP(ee, qe, qe, Ne, 0, ee.length, Me), Me
    }

    function KP(ee) {
      return [new dP(0, ee, 0)]
    }
    let zP = "";

    function WP(ee, Pe, Ne, qe, ye) {
      var Ye;
      let te = qe.head - ee.from,
        le = dP.find(Pe, te, null !== (Ye = qe.bidiLevel) && void 0 !== Ye ? Ye : -1, qe.assoc),
        se = Pe[le],
        Qe = se.side(ye, Ne);
      if (te == Qe) {
        let ee = le += ye ? 1 : -1;
        if (ee < 0 || ee >= Pe.length) return null;
        se = Pe[le = ee], te = se.side(!ye, Ne), Qe = se.side(ye, Ne)
      }
      let xe = (0, Me.fb)(ee.text, te, se.forward(ye, Ne));
      (xe < se.from || xe > se.to) && (xe = Qe), zP = ee.text.slice(Math.min(te, xe), Math.max(te, xe));
      let Re = le == (ye ? Pe.length - 1 : 0) ? null : Pe[le + (ye ? 1 : -1)];
      return Re && xe == Qe && Re.level + (ye ? 0 : 1) < se.level ? Me.q.cursor(Re.side(!ye, Ne) + ee.from, Re.forward(ye, Ne) ? 1 : -1, Re.level) : Me.q.cursor(xe + ee.from, se.forward(ye, Ne) ? -1 : 1, se.level)
    }

    function kP(ee, Pe, Ne) {
      for (let Me = Pe; Me < Ne; Me++) {
        let Pe = HP(ee.charCodeAt(Me));
        if (1 == Pe) return QP;
        if (2 == Pe || 4 == Pe) return xP
      }
      return QP
    }
    const DP = Me.y.define(),
      JP = Me.y.define(),
      vP = Me.y.define(),
      pP = Me.y.define(),
      AP = Me.y.define(),
      nP = Me.y.define(),
      UP = Me.y.define(),
      wP = Me.y.define(),
      EP = Me.y.define(),
      TP = Me.y.define({
        combine: ee => ee.some((ee => ee))
      }),
      oP = Me.y.define({
        combine: ee => ee.some((ee => ee))
      }),
      gP = Me.y.define();
    class GP {
      constructor(ee, Pe, Ne, Me, qe) {
        let ye = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        this.range = ee, this.y = Pe, this.x = Ne, this.yMargin = Me, this.xMargin = qe, this.isSnapshot = ye
      }
      map(ee) {
        return ee.empty ? this : new GP(this.range.map(ee), this.y, this.x, this.yMargin, this.xMargin, this.isSnapshot)
      }
      clip(ee) {
        return this.range.to <= ee.doc.length ? this : new GP(Me.q.cursor(ee.doc.length), this.y, this.x, this.yMargin, this.xMargin, this.isSnapshot)
      }
    }
    const rP = Me.L.define({
        map: (ee, Pe) => ee.map(Pe)
      }),
      BP = Me.L.define();

    function CP(ee, Pe, Ne) {
      let Me = ee.facet(pP);
      Me.length ? Me[0](Pe) : window.onerror && window.onerror(String(Pe), Ne, void 0, void 0, Pe) || (Ne ? console.error(Ne + ":", Pe) : console.error(Pe))
    }
    const fP = Me.y.define({
      combine: ee => !ee.length || ee[0]
    });
    let IP = 0;
    const iP = Me.y.define({
      combine: ee => ee.filter(((Pe, Ne) => {
        for (let Me = 0; Me < Ne; Me++)
          if (ee[Me].plugin == Pe.plugin) return !1;
        return !0
      }))
    });
    class OP {
      constructor(ee, Pe, Ne, Me, qe) {
        this.id = ee, this.create = Pe, this.domEventHandlers = Ne, this.domEventObservers = Me, this.baseExtensions = qe(this), this.extension = this.baseExtensions.concat(iP.of({
          plugin: this,
          arg: void 0
        }))
      }
      of(ee) {
        return this.baseExtensions.concat(iP.of({
          plugin: this,
          arg: ee
        }))
      }
      static define(ee, Pe) {
        const {
          eventHandlers: Ne,
          eventObservers: Me,
          provide: qe,
          IP: ye
        } = Pe || {};
        return new OP(IP++, ee, Ne, Me, (ee => {
          let Pe = [];
          return ye && Pe.push(eN.of((Pe => {
            let Ne = Pe.plugin(ee);
            return Ne ? ye(Ne) : ve.none
          }))), qe && Pe.push(qe(ee)), Pe
        }))
      }
      static fromClass(ee, Pe) {
        return OP.define(((Pe, Ne) => new ee(Pe, Ne)), Pe)
      }
    }
    class cP {
      constructor(ee) {
        this.spec = ee, this.mustUpdate = null, this.value = null
      }
      get plugin() {
        return this.spec && this.spec.plugin
      }
      update(ee) {
        if (this.value) {
          if (this.mustUpdate) {
            let ee = this.mustUpdate;
            if (this.mustUpdate = null, this.value.update) try {
              this.value.update(ee)
            } catch (Pe) {
              if (CP(ee.state, Pe, "CodeMirror plugin crashed"), this.value.destroy) try {
                this.value.destroy()
              } catch (Ne) {}
              this.deactivate()
            }
          }
        } else if (this.spec) try {
          this.value = this.spec.plugin.create(ee, this.spec.arg)
        } catch (Pe) {
          CP(ee.state, Pe, "CodeMirror plugin crashed"), this.deactivate()
        }
        return this
      }
      destroy(ee) {
        var Pe;
        if (null === (Pe = this.value) || void 0 === Pe ? void 0 : Pe.destroy) try {
          this.value.destroy()
        } catch (Ne) {
          CP(ee.state, Ne, "CodeMirror plugin crashed")
        }
      }
      deactivate() {
        this.spec = this.value = null
      }
    }
    const aP = Me.y.define(),
      bP = Me.y.define(),
      eN = Me.y.define(),
      PN = Me.y.define(),
      NN = Me.y.define(),
      MN = Me.y.define(),
      qN = Me.y.define();

    function yN(ee, Pe) {
      let Ne = ee.state.facet(qN);
      if (!Ne.length) return Ne;
      let qe = Ne.map((Pe => Pe instanceof Function ? Pe(ee) : Pe)),
        ye = [];
      return Me.H.spans(qe, Pe.from, Pe.to, {
        point() {},
        span(ee, Ne, Me, qe) {
          let Ye = ee - Pe.from,
            te = Ne - Pe.from,
            le = ye;
          for (let ye = Me.length - 1; ye >= 0; ye--, qe--) {
            let ee, Ne = Me[ye].spec.bidiIsolate;
            if (null == Ne && (Ne = kP(Pe.text, Ye, te)), qe > 0 && le.length && (ee = le[le.length - 1]).to == Ye && ee.direction == Ne) ee.to = te, le = ee.inner;
            else {
              let ee = {
                from: Ye,
                to: te,
                direction: Ne,
                inner: []
              };
              le.push(ee), le = ee.inner
            }
          }
        }
      }), ye
    }
    const YN = Me.y.define();

    function tN(ee) {
      let Pe = 0,
        Ne = 0,
        Me = 0,
        qe = 0;
      for (let ye of ee.state.facet(YN)) {
        let Ye = ye(ee);
        Ye && (null != Ye.left && (Pe = Math.max(Pe, Ye.left)), null != Ye.right && (Ne = Math.max(Ne, Ye.right)), null != Ye.top && (Me = Math.max(Me, Ye.top)), null != Ye.bottom && (qe = Math.max(qe, Ye.bottom)))
      }
      return {
        left: Pe,
        right: Ne,
        top: Me,
        bottom: qe
      }
    }
    const lN = Me.y.define();
    class sN {
      constructor(ee, Pe, Ne, Me) {
        this.fromA = ee, this.toA = Pe, this.fromB = Ne, this.toB = Me
      }
      join(ee) {
        return new sN(Math.min(this.fromA, ee.fromA), Math.max(this.toA, ee.toA), Math.min(this.fromB, ee.fromB), Math.max(this.toB, ee.toB))
      }
      addToSet(ee) {
        let Pe = ee.length,
          Ne = this;
        for (; Pe > 0; Pe--) {
          let Me = ee[Pe - 1];
          if (!(Me.fromA > Ne.toA)) {
            if (Me.toA < Ne.fromA) break;
            Ne = Ne.join(Me), ee.splice(Pe - 1, 1)
          }
        }
        return ee.splice(Pe, 0, Ne), ee
      }
      static extendWithRanges(ee, Pe) {
        if (0 == Pe.length) return ee;
        let Ne = [];
        for (let Me = 0, qe = 0, ye = 0;;) {
          let Ye = Me < ee.length ? ee[Me].fromB : 1e9,
            te = qe < Pe.length ? Pe[qe] : 1e9,
            le = Math.min(Ye, te);
          if (1e9 == le) break;
          let se = le + ye,
            Qe = le,
            xe = se;
          for (;;)
            if (qe < Pe.length && Pe[qe] <= Qe) {
              let Ne = Pe[qe + 1];
              qe += 2, Qe = Math.max(Qe, Ne);
              for (let Pe = Me; Pe < ee.length && ee[Pe].fromB <= Qe; Pe++) ye = ee[Pe].toA - ee[Pe].toB;
              xe = Math.max(xe, Ne + ye)
            } else {
              if (!(Me < ee.length && ee[Me].fromB <= Qe)) break;
              {
                let Pe = ee[Me++];
                Qe = Math.max(Qe, Pe.toB), xe = Math.max(xe, Pe.toA), ye = Pe.toA - Pe.toB
              }
            } Ne.push(new sN(se, xe, le, Qe))
        }
        return Ne
      }
    }
    class QN {
      constructor(ee, Pe, Ne) {
        this.view = ee, this.state = Pe, this.transactions = Ne, this.flags = 0, this.startState = ee.state, this.changes = Me.ChangeSet.empty(this.startState.doc.length);
        for (let Me of Ne) this.changes = this.changes.compose(Me.changes);
        let qe = [];
        this.changes.iterChangedRanges(((ee, Pe, Ne, Me) => qe.push(new sN(ee, Pe, Ne, Me)))), this.changedRanges = qe
      }
      static create(ee, Pe, Ne) {
        return new QN(ee, Pe, Ne)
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
        return this.transactions.some((ee => ee.selection))
      }
      get empty() {
        return 0 == this.flags && 0 == this.transactions.length
      }
    }
    const xN = [];
    class RN {
      constructor(ee, Pe) {
        let Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this.dom = ee, this.length = Pe, this.flags = Ne, this.parent = null, ee.cmTile = this
      }
      get breakAfter() {
        return 1 & this.flags
      }
      get children() {
        return xN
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
      sync(ee) {
        if (this.flags |= 2, 4 & this.flags) {
          this.flags &= -5;
          let ee = this.domAttrs;
          ee && function(ee, Pe) {
            for (let Ne = ee.attributes.length - 1; Ne >= 0; Ne--) {
              let Me = ee.attributes[Ne].name;
              null == Pe[Me] && ee.removeAttribute(Me)
            }
            for (let Ne in Pe) {
              let Me = Pe[Ne];
              "style" == Ne ? ee.style.cssText = Me : ee.getAttribute(Ne) != Me && ee.setAttribute(Ne, Me)
            }
          }(this.dom, ee)
        }
      }
      toString() {
        return this.constructor.name + (this.children.length ? `(${this.children})` : "") + (this.breakAfter ? "#" : "")
      }
      destroy() {
        this.parent = null
      }
      setDOM(ee) {
        this.dom = ee, ee.cmTile = this
      }
      get posAtStart() {
        return this.parent ? this.parent.posBefore(this) : 0
      }
      get posAtEnd() {
        return this.posAtStart + this.length
      }
      posBefore(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.posAtStart;
        for (let Ne of this.children) {
          if (Ne == ee) return Pe;
          Pe += Ne.length + Ne.breakAfter
        }
        throw new RangeError("Invalid child in posBefore")
      }
      posAfter(ee) {
        return this.posBefore(ee) + ee.length
      }
      covers(ee) {
        return !0
      }
      coordsIn(ee, Pe) {
        return null
      }
      domPosFor(ee, Pe) {
        let Ne = Be(this.dom),
          Me = this.length ? ee > 0 : Pe > 0;
        return new lP(this.parent.dom, Ne + (Me ? 1 : 0), 0 == ee || ee == this.length)
      }
      markDirty(ee) {
        this.flags &= -3, ee && (this.flags |= 4), this.parent && 2 & this.parent.flags && this.parent.markDirty(!1)
      }
      get overrideDOMText() {
        return null
      }
      get root() {
        for (let ee = this; ee; ee = ee.parent)
          if (ee instanceof hN) return ee;
        return null
      }
      static get(ee) {
        return ee.cmTile
      }
    }
    class LN extends RN {
      constructor(ee) {
        super(ee, 0), this._children = []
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
      append(ee) {
        this.children.push(ee), ee.parent = this
      }
      sync(ee) {
        if (2 & this.flags) return;
        super.sync(ee);
        let Pe, Ne = this.dom,
          Me = null,
          qe = (null === ee || void 0 === ee ? void 0 : ee.node) == Ne ? ee : null,
          ye = 0;
        for (let Ye of this.children) {
          if (Ye.sync(ee), ye += Ye.length + Ye.breakAfter, Pe = Me ? Me.nextSibling : Ne.firstChild, qe && Pe != Ye.dom && (qe.written = !0), Ye.dom.parentNode == Ne)
            for (; Pe && Pe != Ye.dom;) Pe = mN(Pe);
          else Ne.insertBefore(Ye.dom, Pe);
          Me = Ye.dom
        }
        for (Pe = Me ? Me.nextSibling : Ne.firstChild, qe && Pe && (qe.written = !0); Pe;) Pe = mN(Pe);
        this.length = ye
      }
    }

    function mN(ee) {
      let Pe = ee.nextSibling;
      return ee.parentNode.removeChild(ee), Pe
    }
    class hN extends LN {
      constructor(ee, Pe) {
        super(Pe), this.view = ee
      }
      owns(ee) {
        for (; ee; ee = ee.parent)
          if (ee == this) return !0;
        return !1
      }
      isBlock() {
        return !0
      }
      nearest(ee) {
        for (;;) {
          if (!ee) return null;
          let Pe = RN.get(ee);
          if (Pe && this.owns(Pe)) return Pe;
          ee = ee.parentNode
        }
      }
      blockTiles(ee) {
        for (let Pe = [], Ne = this, Me = 0, qe = 0;;)
          if (Me == Ne.children.length) {
            if (!Pe.length) return;
            Ne = Ne.parent, Ne.breakAfter && qe++, Me = Pe.pop()
          } else {
            let ye = Ne.children[Me++];
            if (ye instanceof uN) Pe.push(Me), Ne = ye, Me = 0;
            else {
              let Pe = qe + ye.length,
                Ne = ee(ye, qe);
              if (void 0 !== Ne) return Ne;
              qe = Pe + ye.breakAfter
            }
          }
      }
      resolveBlock(ee, Pe) {
        let Ne, Me, qe = -1,
          ye = -1;
        if (this.blockTiles(((Ye, te) => {
            let le = te + Ye.length;
            if (ee >= te && ee <= le) {
              if (Ye.isWidget() && Pe >= -1 && Pe <= 1) {
                if (32 & Ye.flags) return !0;
                16 & Ye.flags && (Ne = void 0)
              }(te < ee || ee == le && (Pe < -1 ? Ye.length : Ye.covers(1))) && (!Ne || !Ye.isWidget() && Ne.isWidget()) && (Ne = Ye, qe = ee - te), (le > ee || ee == te && (Pe > 1 ? Ye.length : Ye.covers(-1))) && (!Me || !Ye.isWidget() && Me.isWidget()) && (Me = Ye, ye = ee - te)
            }
          })), !Ne && !Me) throw new Error("No tile at position " + ee);
        return Ne && Pe < 0 || !Me ? {
          tile: Ne,
          offset: qe
        } : {
          tile: Me,
          offset: ye
        }
      }
    }
    class uN extends LN {
      constructor(ee, Pe) {
        super(ee), this.wrapper = Pe
      }
      isBlock() {
        return !0
      }
      covers(ee) {
        return !!this.children.length && (ee < 0 ? this.children[0].covers(-1) : this.lastChild.covers(1))
      }
      get domAttrs() {
        return this.wrapper.attributes
      }
      static of (ee, Pe) {
        let Ne = new uN(Pe || document.createElement(ee.tagName), ee);
        return Pe || (Ne.flags |= 4), Ne
      }
    }
    class HN extends LN {
      constructor(ee, Pe) {
        super(ee), this.attrs = Pe
      }
      isLine() {
        return !0
      }
      static start(ee, Pe, Ne) {
        let Me = new HN(Pe || document.createElement("div"), ee);
        return Pe && Ne || (Me.flags |= 4), Me
      }
      get domAttrs() {
        return this.attrs
      }
      resolveInline(ee, Pe, Ne) {
        let Me = null,
          qe = -1,
          ye = null,
          Ye = -1;
        ! function ee(te, le) {
          for (let se = 0, Qe = 0; se < te.children.length && Qe <= le; se++) {
            let xe = te.children[se],
              Re = Qe + xe.length;
            Re >= le && (xe.isComposite() ? ee(xe, le - Qe) : (!ye || ye.isHidden && (Pe > 0 || Ne && XN(ye, xe))) && (Re > le || 32 & xe.flags) ? (ye = xe, Ye = le - Qe) : (Qe < le || 16 & xe.flags && !xe.isHidden) && (Me = xe, qe = le - Qe)), Qe = Re
          }
        }(this, ee);
        let te = (Pe < 0 ? Me : ye) || Me || ye;
        return te ? {
          tile: te,
          offset: te == Me ? qe : Ye
        } : null
      }
      coordsIn(ee, Pe) {
        let Ne = this.resolveInline(ee, Pe, !0);
        return Ne ? Ne.tile.coordsIn(Math.max(0, Ne.offset), Pe) : function(ee) {
          let Pe = ee.dom.lastChild;
          if (!Pe) return ee.dom.getBoundingClientRect();
          let Ne = Ge(Pe);
          return Ne[Ne.length - 1] || null
        }(this)
      }
      domIn(ee, Pe) {
        let Ne = this.resolveInline(ee, Pe);
        if (Ne) {
          let {
            tile: ee,
            offset: Me
          } = Ne;
          if (this.dom.contains(ee.dom)) return ee.isText() ? new lP(ee.dom, Math.min(ee.dom.nodeValue.length, Me)) : ee.domPosFor(Me, 16 & ee.flags ? 1 : 32 & ee.flags ? -1 : Pe);
          let qe = Ne.tile.parent,
            ye = !1;
          for (let Pe of qe.children) {
            if (ye) return new lP(Pe.dom, 0);
            Pe == Ne.tile && (ye = !0)
          }
        }
        return new lP(this.dom, 0)
      }
    }

    function XN(ee, Pe) {
      let Ne = ee.coordsIn(0, 1),
        Me = Pe.coordsIn(0, 1);
      return Ne && Me && Me.top < Ne.bottom
    }
    class dN extends LN {
      constructor(ee, Pe) {
        super(ee), this.mark = Pe
      }
      get domAttrs() {
        return this.mark.attrs
      }
      static of (ee, Pe) {
        let Ne = new dN(Pe || document.createElement(ee.tagName), ee);
        return Pe || (Ne.flags |= 4), Ne
      }
    }
    class VN extends RN {
      constructor(ee, Pe) {
        super(ee, Pe.length), this.text = Pe
      }
      sync(ee) {
        2 & this.flags || (super.sync(ee), this.dom.nodeValue != this.text && (ee && ee.node == this.dom && (ee.written = !0), this.dom.nodeValue = this.text))
      }
      isText() {
        return !0
      }
      toString() {
        return JSON.stringify(this.text)
      }
      coordsIn(ee, Pe) {
        let Ne = this.dom.nodeValue.length;
        ee > Ne && (ee = Ne);
        let Me = ee,
          qe = ee,
          ye = 0;
        0 == ee && Pe < 0 || ee == Ne && Pe >= 0 ? Ze.chrome || Ze.gecko || (ee ? (Me--, ye = 1) : qe < Ne && (qe++, ye = -1)) : Pe < 0 ? Me-- : qe < Ne && qe++;
        let Ye = MP(this.dom, Me, qe).getClientRects();
        if (!Ye.length) return null;
        let te = Ye[(ye ? ye < 0 : Pe >= 0) ? 0 : Ye.length - 1];
        return Ze.safari && !ye && 0 == te.width && (te = Array.prototype.find.call(Ye, (ee => ee.width)) || te), ye ? ie(te, ye < 0) : te || null
      }
      static of (ee, Pe) {
        let Ne = new VN(Pe || document.createTextNode(ee), ee);
        return Pe || (Ne.flags |= 2), Ne
      }
    }
    class FN extends RN {
      constructor(ee, Pe, Ne, Me) {
        super(ee, Pe, Me), this.widget = Ne
      }
      isWidget() {
        return !0
      }
      get isHidden() {
        return this.widget.isHidden
      }
      covers(ee) {
        return !(48 & this.flags) && (this.flags & (ee < 0 ? 64 : 128)) > 0
      }
      coordsIn(ee, Pe) {
        return this.coordsInWidget(ee, Pe, !1)
      }
      coordsInWidget(ee, Pe, Ne) {
        let Me = this.widget.coordsAt(this.dom, ee, Pe);
        if (Me) return Me;
        if (Ne) return ie(this.dom.getBoundingClientRect(), this.length ? 0 == ee : Pe <= 0);
        {
          let Pe = this.dom.getClientRects(),
            Ne = null;
          if (!Pe.length) return null;
          let Me = !!(16 & this.flags) || !(32 & this.flags) && ee > 0;
          for (let qe = Me ? Pe.length - 1 : 0; Ne = Pe[qe], !(ee > 0 ? 0 == qe : qe == Pe.length - 1 || Ne.top < Ne.bottom); qe += Me ? -1 : 1);
          return ie(Ne, !Me)
        }
      }
      get overrideDOMText() {
        if (!this.length) return Me.Q.empty;
        let {
          root: ee
        } = this;
        if (!ee) return Me.Q.empty;
        let Pe = this.posAtStart;
        return ee.view.state.doc.slice(Pe, Pe + this.length)
      }
      destroy() {
        super.destroy(), this.widget.destroy(this.dom)
      }
      static of (ee, Pe, Ne, Me, qe) {
        return qe || (qe = ee.toDOM(Pe), ee.editable || (qe.contentEditable = "false")), new FN(qe, Ne, ee, Me)
      }
    }
    class SN extends RN {
      constructor(ee) {
        let Pe = document.createElement("img");
        Pe.className = "cm-widgetBuffer", Pe.setAttribute("aria-hidden", "true"), super(Pe, 0, ee)
      }
      get isHidden() {
        return !0
      }
      get overrideDOMText() {
        return Me.Q.empty
      }
      coordsIn(ee) {
        return this.dom.getBoundingClientRect()
      }
    }
    class ZN {
      constructor(ee) {
        this.index = 0, this.beforeBreak = !1, this.parents = [], this.tile = ee
      }
      advance(ee, Pe, Ne) {
        let {
          tile: Me,
          index: qe,
          beforeBreak: ye,
          parents: Ye
        } = this;
        for (; ee || Pe > 0;)
          if (Me.isComposite())
            if (ye) {
              if (!ee) break;
              Ne && Ne.break(), ee--, ye = !1
            } else if (qe == Me.children.length) {
          if (!ee && !Ye.length) break;
          Ne && Ne.leave(Me), ye = !!Me.breakAfter, ({
            tile: Me,
            index: qe
          } = Ye.pop()), qe++
        } else {
          let te = Me.children[qe],
            le = te.breakAfter;
          !(Pe > 0 ? te.length <= ee : te.length < ee) || Ne && !1 === Ne.skip(te, 0, te.length) && te.isComposite ? (Ye.push({
            tile: Me,
            index: qe
          }), Me = te, qe = 0, Ne && te.isComposite() && Ne.enter(te)) : (ye = !!le, qe++, ee -= te.length)
        } else if (qe == Me.length) ye = !!Me.breakAfter, ({
          tile: Me,
          index: qe
        } = Ye.pop()), qe++;
        else {
          if (!ee) break;
          {
            let Pe = Math.min(ee, Me.length - qe);
            Ne && Ne.skip(Me, qe, qe + Pe), ee -= Pe, qe += Pe
          }
        }
        return this.tile = Me, this.index = qe, this.beforeBreak = ye, this
      }
      get root() {
        return this.parents.length ? this.parents[0].tile : this.tile
      }
    }
    class jN {
      constructor(ee, Pe, Ne, Me) {
        this.from = ee, this.to = Pe, this.wrapper = Ne, this.rank = Me
      }
    }
    class KN {
      constructor(ee, Pe, Ne) {
        this.cache = ee, this.root = Pe, this.blockWrappers = Ne, this.curLine = null, this.lastBlock = null, this.afterWidget = null, this.pos = 0, this.wrappers = [], this.wrapperPos = 0
      }
      addText(ee, Pe, Ne, Me) {
        var qe;
        this.flushBuffer();
        let ye = this.ensureMarks(Pe, Ne),
          Ye = ye.lastChild;
        if (Ye && Ye.isText() && !(8 & Ye.flags) && Ye.length + ee.length < 512) {
          this.cache.reused.set(Ye, 2), (ye.children[ye.children.length - 1] = new VN(Ye.dom, Ye.text + ee)).parent = ye
        } else ye.append(Me || VN.of(ee, null === (qe = this.cache.find(VN)) || void 0 === qe ? void 0 : qe.dom));
        this.pos += ee.length, this.afterWidget = null
      }
      addComposition(ee, Pe) {
        let Ne = this.curLine;
        Ne.dom != Pe.line.dom && (Ne.setDOM(this.cache.reused.has(Pe.line) ? pN(Pe.line.dom) : Pe.line.dom), this.cache.reused.set(Pe.line, 2));
        let Me = Ne;
        for (let Ye = Pe.marks.length - 1; Ye >= 0; Ye--) {
          let ee = Pe.marks[Ye],
            Ne = Me.lastChild;
          if (Ne instanceof dN && Ne.mark.eq(ee.mark)) Ne.dom != ee.dom && Ne.setDOM(pN(ee.dom)), Me = Ne;
          else {
            if (this.cache.reused.get(ee)) {
              let Pe = RN.get(ee.dom);
              Pe && Pe.setDOM(pN(ee.dom))
            }
            let Pe = dN.of(ee.mark, ee.dom);
            Me.append(Pe), Me = Pe
          }
          this.cache.reused.set(ee, 2)
        }
        let qe = RN.get(ee.text);
        qe && this.cache.reused.set(qe, 2);
        let ye = new VN(ee.text, ee.text.nodeValue);
        ye.flags |= 8, Me.append(ye)
      }
      addInlineWidget(ee, Pe, Ne) {
        let Me = this.afterWidget && 48 & ee.flags && (48 & this.afterWidget.flags) == (48 & ee.flags);
        Me || this.flushBuffer();
        let qe = this.ensureMarks(Pe, Ne);
        Me || 16 & ee.flags || qe.append(this.getBuffer(1)), qe.append(ee), this.pos += ee.length, this.afterWidget = ee
      }
      addMark(ee, Pe, Ne) {
        this.flushBuffer(), this.ensureMarks(Pe, Ne).append(ee), this.pos += ee.length, this.afterWidget = null
      }
      addBlockWidget(ee) {
        this.getBlockPos().append(ee), this.pos += ee.length, this.lastBlock = ee, this.endLine()
      }
      continueWidget(ee) {
        (this.afterWidget || this.lastBlock).length += ee, this.pos += ee
      }
      addLineStart(ee, Pe) {
        var Ne;
        ee || (ee = vN);
        let Me = HN.start(ee, Pe || (null === (Ne = this.cache.find(HN)) || void 0 === Ne ? void 0 : Ne.dom), !!Pe);
        this.getBlockPos().append(this.lastBlock = this.curLine = Me)
      }
      addLine(ee) {
        this.getBlockPos().append(ee), this.pos += ee.length, this.lastBlock = ee, this.endLine()
      }
      addBreak() {
        this.lastBlock.flags |= 1, this.endLine(), this.pos++
      }
      addLineStartIfNotCovered(ee) {
        this.blockPosCovered() || this.addLineStart(ee)
      }
      ensureLine(ee) {
        this.curLine || this.addLineStart(ee)
      }
      ensureMarks(ee, Pe) {
        var Ne;
        let Me = this.curLine;
        for (let qe = ee.length - 1; qe >= 0; qe--) {
          let ye, Ye = ee[qe];
          if (Pe > 0 && (ye = Me.lastChild) && ye instanceof dN && ye.mark.eq(Ye)) Me = ye, Pe--;
          else {
            let ee = dN.of(Ye, null === (Ne = this.cache.find(dN, (ee => ee.mark.eq(Ye)))) || void 0 === Ne ? void 0 : Ne.dom);
            Me.append(ee), Me = ee, Pe = 0
          }
        }
        return Me
      }
      endLine() {
        if (this.curLine) {
          this.flushBuffer();
          let ee = this.curLine.lastChild;
          ee && JN(this.curLine, !1) && ("BR" == ee.dom.nodeName || !ee.isWidget() || Ze.ios && JN(this.curLine, !0)) || this.curLine.append(this.cache.findWidget(nN, 0, 32) || new FN(nN.toDOM(), 0, nN, 32)), this.curLine = this.afterWidget = null
        }
      }
      updateBlockWrappers() {
        this.wrapperPos > this.pos + 1e4 && (this.blockWrappers.goto(this.pos), this.wrappers.length = 0);
        for (let ee = this.wrappers.length - 1; ee >= 0; ee--) this.wrappers[ee].to < this.pos && this.wrappers.splice(ee, 1);
        for (let ee = this.blockWrappers; ee.value && ee.from <= this.pos; ee.next())
          if (ee.to >= this.pos) {
            let Pe = new jN(ee.from, ee.to, ee.value, ee.rank),
              Ne = this.wrappers.length;
            for (; Ne > 0 && (this.wrappers[Ne - 1].rank - Pe.rank || this.wrappers[Ne - 1].to - Pe.to) < 0;) Ne--;
            this.wrappers.splice(Ne, 0, Pe)
          } this.wrapperPos = this.pos
      }
      getBlockPos() {
        var ee;
        this.updateBlockWrappers();
        let Pe = this.root;
        for (let Ne of this.wrappers) {
          let Me = Pe.lastChild;
          if (Ne.from < this.pos && Me instanceof uN && Me.wrapper.eq(Ne.wrapper)) Pe = Me;
          else {
            let Me = uN.of(Ne.wrapper, null === (ee = this.cache.find(uN, (ee => ee.wrapper.eq(Ne.wrapper)))) || void 0 === ee ? void 0 : ee.dom);
            Pe.append(Me), Pe = Me
          }
        }
        return Pe
      }
      blockPosCovered() {
        let ee = this.lastBlock;
        return null != ee && !ee.breakAfter && (!ee.isWidget() || (160 & ee.flags) > 0)
      }
      getBuffer(ee) {
        let Pe = 2 | (ee < 0 ? 16 : 32),
          Ne = this.cache.find(SN, void 0, 1);
        return Ne && (Ne.flags = Pe), Ne || new SN(Pe)
      }
      flushBuffer() {
        !this.afterWidget || 32 & this.afterWidget.flags || (this.afterWidget.parent.append(this.getBuffer(-1)), this.afterWidget = null)
      }
    }
    class zN {
      constructor(ee) {
        this.skipCount = 0, this.text = "", this.textOff = 0, this.cursor = ee.iter()
      }
      skip(ee) {
        this.textOff + ee <= this.text.length ? this.textOff += ee : (this.skipCount += ee - (this.text.length - this.textOff), this.text = "", this.textOff = 0)
      }
      next(ee) {
        if (this.textOff == this.text.length) {
          let {
            value: Pe,
            lineBreak: Ne,
            done: Me
          } = this.cursor.next(this.skipCount);
          if (this.skipCount = 0, Me) throw new Error("Ran out of text content when drawing inline views");
          this.text = Pe;
          let qe = this.textOff = Math.min(ee, Pe.length);
          return Ne ? null : Pe.slice(0, qe)
        }
        let Pe = Math.min(this.text.length, this.textOff + ee),
          Ne = this.text.slice(this.textOff, Pe);
        return this.textOff = Pe, Ne
      }
    }
    const WN = [FN, HN, VN, dN, SN, uN, hN];
    for (let JY = 0; JY < WN.length; JY++) WN[JY].bucket = JY;
    class kN {
      constructor(ee) {
        this.view = ee, this.buckets = WN.map((() => [])), this.index = WN.map((() => 0)), this.reused = new Map
      }
      add(ee) {
        let Pe = ee.constructor.bucket,
          Ne = this.buckets[Pe];
        Ne.length < 6 ? Ne.push(ee) : Ne[this.index[Pe] = (this.index[Pe] + 1) % 6] = ee
      }
      find(ee, Pe) {
        let Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2,
          Me = ee.bucket,
          qe = this.buckets[Me],
          ye = this.index[Me];
        for (let Ye = qe.length - 1; Ye >= 0; Ye--) {
          let ee = (Ye + ye) % qe.length,
            te = qe[ee];
          if ((!Pe || Pe(te)) && !this.reused.has(te)) return qe.splice(ee, 1), ee < ye && this.index[Me]--, this.reused.set(te, Ne), te
        }
        return null
      }
      findWidget(ee, Pe, Ne) {
        let Me = this.buckets[0];
        if (Me.length)
          for (let qe = 0, ye = 0;; qe++) {
            if (qe == Me.length) {
              if (ye) return null;
              ye = 1, qe = 0
            }
            let Ye = Me[qe];
            if (!this.reused.has(Ye) && (0 == ye ? Ye.widget.compare(ee) : Ye.widget.constructor == ee.constructor && ee.updateDOM(Ye.dom, this.view, Ye.widget))) return Me.splice(qe, 1), qe < this.index[0] && this.index[0]--, Ye.widget == ee && Ye.length == Pe && (497 & Ye.flags) == Ne ? (this.reused.set(Ye, 1), Ye) : (this.reused.set(Ye, 2), new FN(Ye.dom, Pe, ee, -498 & Ye.flags | Ne))
          }
      }
      reuse(ee) {
        return this.reused.set(ee, 1), ee
      }
      maybeReuse(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
        if (!this.reused.has(ee)) return this.reused.set(ee, Pe), ee.dom
      }
      clear() {
        for (let ee = 0; ee < this.buckets.length; ee++) this.buckets[ee].length = this.index[ee] = 0
      }
    }
    class DN {
      constructor(ee, Pe, Ne, qe, ye) {
        this.view = ee, this.IP = qe, this.disallowBlockEffectsFor = ye, this.openWidget = !1, this.openMarks = 0, this.cache = new kN(ee), this.text = new zN(ee.state.doc), this.builder = new KN(this.cache, new hN(ee, ee.contentDOM), Me.H.iter(Ne)), this.cache.reused.set(Pe, 2), this.old = new ZN(Pe), this.reuseWalker = {
          skip: (ee, Pe, Ne) => {
            if (this.cache.add(ee), ee.isComposite()) return !1
          },
          enter: ee => this.cache.add(ee),
          leave: () => {},
          break: () => {}
        }
      }
      run(ee, Pe) {
        let Ne = Pe && this.getCompositionContext(Pe.text);
        for (let Me = 0, qe = 0, ye = 0;;) {
          let Ye = ye < ee.length ? ee[ye++] : null,
            te = Ye ? Ye.fromA : this.old.root.length;
          if (te > Me) {
            let ee = te - Me;
            this.preserve(ee, !ye, !Ye), Me = te, qe += ee
          }
          if (!Ye) break;
          Pe && Ye.fromA <= Pe.range.fromA && Ye.toA >= Pe.range.toA ? (this.forward(Ye.fromA, Pe.range.fromA, Pe.range.fromA < Pe.range.toA ? 1 : -1), this.emit(qe, Pe.range.fromB), this.cache.clear(), this.builder.addComposition(Pe, Ne), this.text.skip(Pe.range.toB - Pe.range.fromB), this.forward(Pe.range.fromA, Ye.toA), this.emit(Pe.range.toB, Ye.toB)) : (this.forward(Ye.fromA, Ye.toA), this.emit(qe, Ye.toB)), qe = Ye.toB, Me = Ye.toA
        }
        return this.builder.curLine && this.builder.endLine(), this.builder.root
      }
      preserve(ee, Pe, Ne) {
        let Me = function(ee) {
            let Pe = [];
            for (let Ne = ee.parents.length; Ne > 1; Ne--) {
              let Me = Ne == ee.parents.length ? ee.tile : ee.parents[Ne].tile;
              Me instanceof dN && Pe.push(Me.mark)
            }
            return Pe
          }(this.old),
          qe = this.openMarks;
        this.old.advance(ee, Ne ? 1 : -1, {
          skip: (ee, Pe, Ne) => {
            if (ee.isWidget())
              if (this.openWidget) this.builder.continueWidget(Ne - Pe);
              else {
                let ye = Ne > 0 || Pe < ee.length ? FN.of(ee.widget, this.view, Ne - Pe, 496 & ee.flags, this.cache.maybeReuse(ee)) : this.cache.reuse(ee);
                256 & ye.flags ? (ye.flags &= -2, this.builder.addBlockWidget(ye)) : (this.builder.ensureLine(null), this.builder.addInlineWidget(ye, Me, qe), qe = Me.length)
              }
            else if (ee.isText()) this.builder.ensureLine(null), Pe || Ne != ee.length || this.cache.reused.has(ee) ? (this.cache.add(ee), this.builder.addText(ee.text.slice(Pe, Ne), Me, qe)) : this.builder.addText(ee.text, Me, qe, this.cache.reuse(ee)), qe = Me.length;
            else if (ee.isLine()) ee.flags &= -2, this.cache.reused.set(ee, 1), this.builder.addLine(ee);
            else if (ee instanceof SN) this.cache.add(ee);
            else {
              if (!(ee instanceof dN)) return !1;
              this.builder.ensureLine(null), this.builder.addMark(ee, Me, qe), this.cache.reused.set(ee, 1), qe = Me.length
            }
            this.openWidget = !1
          },
          enter: ee => {
            ee.isLine() ? this.builder.addLineStart(ee.attrs, this.cache.maybeReuse(ee)) : (this.cache.add(ee), ee instanceof dN && Me.unshift(ee.mark)), this.openWidget = !1
          },
          leave: ee => {
            ee.isLine() ? Me.length && (Me.length = qe = 0) : ee instanceof dN && (Me.shift(), qe = Math.min(qe, Me.length))
          },
          break: () => {
            this.builder.addBreak(), this.openWidget = !1
          }
        }), this.text.skip(ee)
      }
      emit(ee, Pe) {
        let Ne = null,
          qe = this.builder,
          ye = 0,
          Ye = Me.H.spans(this.IP, ee, Pe, {
            point: (ee, Pe, Me, Ye, te, le) => {
              if (Me instanceof ne) {
                if (this.disallowBlockEffectsFor[le]) {
                  if (Me.block) throw new RangeError("Block decorations may not be specified via plugins");
                  if (Pe > this.view.state.doc.lineAt(ee).to) throw new RangeError("Decorations that replace line breaks may not be specified via plugins")
                }
                if (ye = Ye.length, te > Ye.length) qe.continueWidget(Pe - ee);
                else {
                  let ye = Me.widget || (Me.block ? AN.block : AN.inline),
                    le = function(ee) {
                      let Pe = ee.isReplace ? (ee.startSide < 0 ? 64 : 0) | (ee.endSide > 0 ? 128 : 0) : ee.startSide > 0 ? 32 : 16;
                      ee.block && (Pe |= 256);
                      return Pe
                    }(Me),
                    se = this.cache.findWidget(ye, Pe - ee, le) || FN.of(ye, this.view, Pe - ee, le);
                  Me.block ? (Me.startSide > 0 && qe.addLineStartIfNotCovered(Ne), qe.addBlockWidget(se)) : (qe.ensureLine(Ne), qe.addInlineWidget(se, Ye, te))
                }
                Ne = null
              } else Ne = function(ee, Pe) {
                let Ne = Pe.spec.attributes,
                  Me = Pe.spec.class;
                if (!Ne && !Me) return ee;
                ee || (ee = {
                  class: "cm-line"
                });
                Ne && je(Ne, ee);
                Me && (ee.class += " " + Me);
                return ee
              }(Ne, Me);
              Pe > ee && this.text.skip(Pe - ee)
            },
            span: (ee, Pe, Me, ye) => {
              for (let Ye = ee; Ye < Pe;) {
                let te = this.text.next(Math.min(512, Pe - Ye));
                null == te ? (qe.addLineStartIfNotCovered(Ne), qe.addBreak(), Ye++) : (qe.ensureLine(Ne), qe.addText(te, Me, Ye == ee ? ye : Me.length), Ye += te.length), Ne = null
              }
            }
          });
        qe.addLineStartIfNotCovered(Ne), this.openWidget = Ye > ye, this.openMarks = Ye
      }
      forward(ee, Pe) {
        let Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
        Pe - ee <= 10 ? this.old.advance(Pe - ee, Ne, this.reuseWalker) : (this.old.advance(5, -1, this.reuseWalker), this.old.advance(Pe - ee - 10, -1), this.old.advance(5, Ne, this.reuseWalker))
      }
      getCompositionContext(ee) {
        let Pe = [],
          Ne = null;
        for (let Me = ee.parentNode;; Me = Me.parentNode) {
          let ee = RN.get(Me);
          if (Me == this.view.contentDOM) break;
          ee instanceof dN ? Pe.push(ee) : (null === ee || void 0 === ee ? void 0 : ee.isLine()) ? Ne = ee : ee instanceof uN || ("DIV" != Me.nodeName || Ne || Me == this.view.contentDOM ? Ne || Pe.push(dN.of(new pe({
            tagName: Me.nodeName.toLowerCase(),
            attributes: ke(Me)
          }), Me)) : Ne = new HN(Me, vN))
        }
        return {
          line: Ne,
          marks: Pe
        }
      }
    }

    function JN(ee, Pe) {
      let Ne = ee => {
        for (let Me of ee.children)
          if ((Pe ? Me.isText() : Me.length) || Ne(Me)) return !0;
        return !1
      };
      return Ne(ee)
    }
    const vN = {
      class: "cm-line"
    };

    function pN(ee) {
      let Pe = RN.get(ee);
      return Pe && Pe.setDOM(ee.cloneNode()), ee
    }
    class AN extends De {
      constructor(ee) {
        super(), this.tag = ee
      }
      eq(ee) {
        return ee.tag == this.tag
      }
      toDOM() {
        return document.createElement(this.tag)
      }
      updateDOM(ee) {
        return ee.nodeName.toLowerCase() == this.tag
      }
      get isHidden() {
        return !0
      }
    }
    AN.inline = new AN("span"), AN.block = new AN("div");
    const nN = new class extends De {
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
    class UN {
      constructor(ee) {
        this.view = ee, this.IP = [], this.blockWrappers = [], this.dynamicDecorationMap = [!1], this.domChanged = null, this.hasComposition = null, this.editContextFormatting = ve.none, this.lastCompositionAfterCursor = !1, this.minWidth = 0, this.minWidthFrom = 0, this.minWidthTo = 0, this.impreciseAnchor = null, this.impreciseHead = null, this.forceSelection = !1, this.lastUpdate = Date.now(), this.updateDeco(), this.tile = new hN(ee, ee.contentDOM), this.updateInner([new sN(0, 0, 0, ee.state.doc.length)], null)
      }
      update(ee) {
        var Pe;
        let Ne = ee.changedRanges;
        this.minWidth > 0 && Ne.length && (Ne.every((ee => {
          let {
            fromA: Pe,
            toA: Ne
          } = ee;
          return Ne < this.minWidthFrom || Pe > this.minWidthTo
        })) ? (this.minWidthFrom = ee.changes.mapPos(this.minWidthFrom, 1), this.minWidthTo = ee.changes.mapPos(this.minWidthTo, 1)) : this.minWidth = this.minWidthFrom = this.minWidthTo = 0), this.updateEditContextFormatting(ee);
        let qe = -1;
        this.view.inputState.composing >= 0 && !this.view.observer.editContext && ((null === (Pe = this.domChanged) || void 0 === Pe ? void 0 : Pe.newSel) ? qe = this.domChanged.newSel.head : function(ee, Pe) {
          let Ne = !1;
          Pe && ee.iterChangedRanges(((ee, Me) => {
            ee < Pe.to && Me > Pe.from && (Ne = !0)
          }));
          return Ne
        }(ee.changes, this.hasComposition) || ee.selectionSet || (qe = ee.state.selection.main.head));
        let ye = qe > -1 ? function(ee, Pe, Ne) {
          let Me = EN(ee, Ne);
          if (!Me) return null;
          let {
            node: qe,
            from: ye,
            to: Ye
          } = Me, te = qe.nodeValue;
          if (/[\n\r]/.test(te)) return null;
          if (ee.state.doc.sliceString(Me.from, Me.to) != te) return null;
          let le = Pe.invertedDesc;
          return {
            range: new sN(le.mapPos(ye), le.mapPos(Ye), ye, Ye),
            text: qe
          }
        }(this.view, ee.changes, qe) : null;
        if (this.domChanged = null, this.hasComposition) {
          let {
            from: Pe,
            to: Me
          } = this.hasComposition;
          Ne = new sN(Pe, Me, ee.changes.mapPos(Pe, -1), ee.changes.mapPos(Me, 1)).addToSet(Ne.slice())
        }
        this.hasComposition = ye ? {
          from: ye.range.fromB,
          to: ye.range.toB
        } : null, (Ze.ie || Ze.chrome) && !ye && ee && ee.state.doc.lines != ee.startState.doc.lines && (this.forceSelection = !0);
        let Ye = this.IP,
          te = this.blockWrappers;
        this.updateDeco();
        let le = function(ee, Pe, Ne) {
          let qe = new TN;
          return Me.H.compare(ee, Pe, Ne, qe), qe.changes
        }(Ye, this.IP, ee.changes);
        le.length && (Ne = sN.extendWithRanges(Ne, le));
        let se = function(ee, Pe, Ne) {
          let qe = new oN;
          return Me.H.compare(ee, Pe, Ne, qe), qe.changes
        }(te, this.blockWrappers, ee.changes);
        return se.length && (Ne = sN.extendWithRanges(Ne, se)), ye && !Ne.some((ee => ee.fromA <= ye.range.fromA && ee.toA >= ye.range.toA)) && (Ne = ye.range.addToSet(Ne.slice())), !(2 & this.tile.flags && 0 == Ne.length) && (this.updateInner(Ne, ye), ee.transactions.length && (this.lastUpdate = Date.now()), !0)
      }
      updateInner(ee, Pe) {
        this.view.viewState.mustMeasureContent = !0;
        let {
          observer: Ne
        } = this.view;
        Ne.ignore((() => {
          if (Pe || ee.length) {
            let Ne = this.tile,
              Me = new DN(this.view, Ne, this.blockWrappers, this.IP, this.dynamicDecorationMap);
            Pe && RN.get(Pe.text) && Me.cache.reused.set(RN.get(Pe.text), 2), this.tile = Me.run(ee, Pe), wN(Ne, Me.cache.reused)
          }
          this.tile.dom.style.height = this.view.viewState.contentHeight / this.view.scaleY + "px", this.tile.dom.style.flexBasis = this.minWidth ? this.minWidth + "px" : "";
          let Me = Ze.chrome || Ze.ios ? {
            node: Ne.selectionRange.focusNode,
            written: !1
          } : void 0;
          this.tile.sync(Me), !Me || !Me.written && Ne.selectionRange.focusNode == Me.node && this.tile.dom.contains(Me.node) || (this.forceSelection = !0), this.tile.dom.style.height = ""
        }));
        let Me = [];
        if (this.view.viewport.from || this.view.viewport.to < this.view.state.doc.length)
          for (let qe of this.tile.children) qe.isWidget() && qe.widget instanceof gN && Me.push(qe.dom);
        Ne.updateGaps(Me)
      }
      updateEditContextFormatting(ee) {
        this.editContextFormatting = this.editContextFormatting.map(ee.changes);
        for (let Pe of ee.transactions)
          for (let ee of Pe.effects) ee.is(BP) && (this.editContextFormatting = ee.value)
      }
      updateSelection() {
        let ee = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        !(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && this.view.observer.selectionRange.focusNode || this.view.observer.readSelectionRange();
        let {
          dom: Pe
        } = this.tile, Ne = this.view.root.activeElement, Me = Ne == Pe, qe = !Me && !(this.view.state.facet(fP) || Pe.tabIndex > -1) && ge(Pe, this.view.observer.selectionRange) && !(Ne && Pe.contains(Ne));
        if (!(Me || ee || qe)) return;
        let ye = this.forceSelection;
        this.forceSelection = !1;
        let Ye, te, le = this.view.state.selection.main;
        if (le.empty ? te = Ye = this.inlineDOMNearPos(le.anchor, le.assoc || 1) : (te = this.inlineDOMNearPos(le.head, le.head == le.from ? 1 : -1), Ye = this.inlineDOMNearPos(le.anchor, le.anchor == le.from ? 1 : -1)), Ze.gecko && le.empty && !this.hasComposition && (1 == (se = Ye).node.nodeType && se.node.firstChild && (0 == se.offset || "false" == se.node.childNodes[se.offset - 1].contentEditable) && (se.offset == se.node.childNodes.length || "false" == se.node.childNodes[se.offset].contentEditable))) {
          let ee = document.createTextNode("");
          this.view.observer.ignore((() => Ye.node.insertBefore(ee, Ye.node.childNodes[Ye.offset] || null))), Ye = te = new lP(ee, 0), ye = !0
        }
        var se;
        let Qe = this.view.observer.selectionRange;
        !ye && Qe.focusNode && (re(Ye.node, Ye.offset, Qe.anchorNode, Qe.anchorOffset) && re(te.node, te.offset, Qe.focusNode, Qe.focusOffset) || this.suppressWidgetCursorChange(Qe, le)) || (this.view.observer.ignore((() => {
          Ze.android && Ze.chrome && Pe.contains(Qe.focusNode) && function(ee, Pe) {
            for (let Ne = ee; Ne && Ne != Pe; Ne = Ne.assignedSlot || Ne.parentNode)
              if (1 == Ne.nodeType && "false" == Ne.contentEditable) return !0;
            return !1
          }(Qe.focusNode, Pe) && (Pe.blur(), Pe.focus({
            preventScroll: !0
          }));
          let ee = Te(this.view.root);
          if (ee)
            if (le.empty) {
              if (Ze.gecko) {
                let ee = (Me = Ye.node, ye = Ye.offset, 1 != Me.nodeType ? 0 : (ye && "false" == Me.childNodes[ye - 1].contentEditable ? 1 : 0) | (ye < Me.childNodes.length && "false" == Me.childNodes[ye].contentEditable ? 2 : 0));
                if (ee && 3 != ee) {
                  let Pe = (1 == ee ? YP : tP)(Ye.node, Ye.offset);
                  Pe && (Ye = new lP(Pe.node, Pe.offset))
                }
              }
              ee.collapse(Ye.node, Ye.offset), null != le.bidiLevel && void 0 !== ee.caretBidiLevel && (ee.caretBidiLevel = le.bidiLevel)
            } else if (ee.extend) {
            ee.collapse(Ye.node, Ye.offset);
            try {
              ee.extend(te.node, te.offset)
            } catch (se) {}
          } else {
            let Pe = document.createRange();
            le.anchor > le.head && ([Ye, te] = [te, Ye]), Pe.setEnd(te.node, te.offset), Pe.setStart(Ye.node, Ye.offset), ee.removeAllRanges(), ee.addRange(Pe)
          } else;
          var Me, ye;
          qe && this.view.root.activeElement == Pe && (Pe.blur(), Ne && Ne.focus())
        })), this.view.observer.setSelectionRange(Ye, te)), this.impreciseAnchor = Ye.precise ? null : new lP(Qe.anchorNode, Qe.anchorOffset), this.impreciseHead = te.precise ? null : new lP(Qe.focusNode, Qe.focusOffset)
      }
      suppressWidgetCursorChange(ee, Pe) {
        return this.hasComposition && Pe.empty && re(ee.focusNode, ee.focusOffset, ee.anchorNode, ee.anchorOffset) && this.posFromDOM(ee.focusNode, ee.focusOffset) == Pe.head
      }
      enforceCursorAssoc() {
        if (this.hasComposition) return;
        let {
          view: ee
        } = this, Pe = ee.state.selection.main, Ne = Te(ee.root), {
          anchorNode: Me,
          anchorOffset: qe
        } = ee.observer.selectionRange;
        if (!Ne || !Pe.empty || !Pe.assoc || !Ne.modify) return;
        let ye = this.lineAt(Pe.head, Pe.assoc);
        if (!ye) return;
        let Ye = ye.posAtStart;
        if (Pe.head == Ye || Pe.head == Ye + ye.length) return;
        let te = this.coordsAt(Pe.head, -1),
          le = this.coordsAt(Pe.head, 1);
        if (!te || !le || te.bottom > le.top) return;
        let se = this.domAtPos(Pe.head + Pe.assoc, Pe.assoc);
        Ne.collapse(se.node, se.offset), Ne.modify("move", Pe.assoc < 0 ? "forward" : "backward", "lineboundary"), ee.observer.readSelectionRange();
        let Qe = ee.observer.selectionRange;
        ee.docView.posFromDOM(Qe.anchorNode, Qe.anchorOffset) != Pe.from && Ne.collapse(Me, qe)
      }
      posFromDOM(ee, Pe) {
        let Ne = this.tile.nearest(ee);
        if (!Ne) return 2 & this.tile.dom.compareDocumentPosition(ee) ? 0 : this.view.state.doc.length;
        let Me = Ne.posAtStart;
        if (!Ne.isComposite()) return Ne.isText() ? ee == Ne.dom ? Me + Pe : Me + (Pe ? Ne.length : 0) : Me;
        {
          let qe;
          if (ee == Ne.dom) qe = Ne.dom.childNodes[Pe];
          else {
            let Me = 0 == Ie(ee) ? 0 : 0 == Pe ? -1 : 1;
            for (;;) {
              let Pe = ee.parentNode;
              if (Pe == Ne.dom) break;
              0 == Me && Pe.firstChild != Pe.lastChild && (Me = ee == Pe.firstChild ? -1 : 1), ee = Pe
            }
            qe = Me < 0 ? ee : ee.nextSibling
          }
          if (qe == Ne.dom.firstChild) return Me;
          for (; qe && !RN.get(qe);) qe = qe.nextSibling;
          if (!qe) return Me + Ne.length;
          for (let ee = 0, Pe = Me;; ee++) {
            let Me = Ne.children[ee];
            if (Me.dom == qe) return Pe;
            Pe += Me.length + Me.breakAfter
          }
        }
      }
      domAtPos(ee, Pe) {
        let {
          tile: Ne,
          offset: Me
        } = this.tile.resolveBlock(ee, Pe);
        return Ne.isWidget() ? Ne.domPosFor(ee, Pe) : Ne.domIn(Me, Pe)
      }
      inlineDOMNearPos(ee, Pe) {
        let Ne, Me, qe = -1,
          ye = !1,
          Ye = -1,
          te = !1;
        return this.tile.blockTiles(((Pe, le) => {
          if (Pe.isWidget()) {
            if (32 & Pe.flags && le >= ee) return !0;
            16 & Pe.flags && (ye = !0)
          } else {
            let se = le + Pe.length;
            if (le <= ee && (Ne = Pe, qe = ee - le, ye = se < ee), se >= ee && !Me && (Me = Pe, Ye = ee - le, te = le > ee), le > ee && Me) return !0
          }
        })), Ne || Me ? (ye && Me ? Ne = null : te && Ne && (Me = null), Ne && Pe < 0 || !Me ? Ne.domIn(qe, Pe) : Me.domIn(Ye, Pe)) : this.domAtPos(ee, Pe)
      }
      coordsAt(ee, Pe) {
        let {
          tile: Ne,
          offset: Me
        } = this.tile.resolveBlock(ee, Pe);
        return Ne.isWidget() ? Ne.widget instanceof gN ? null : Ne.coordsInWidget(Me, Pe, !0) : Ne.coordsIn(Me, Pe)
      }
      lineAt(ee, Pe) {
        let {
          tile: Ne
        } = this.tile.resolveBlock(ee, Pe);
        return Ne.isLine() ? Ne : null
      }
      coordsForChar(ee) {
        let {
          tile: Pe,
          offset: Ne
        } = this.tile.resolveBlock(ee, 1);
        if (!Pe.isLine()) return null;
        return function ee(Pe, Ne) {
          if (Pe.isComposite())
            for (let Me of Pe.children) {
              if (Me.length >= Ne) {
                let Pe = ee(Me, Ne);
                if (Pe) return Pe
              }
              if ((Ne -= Me.length) < 0) break
            } else if (Pe.isText() && Ne < Pe.length) {
              let ee = (0, Me.fb)(Pe.text, Ne);
              if (ee == Ne) return null;
              let qe = MP(Pe.dom, Ne, ee).getClientRects();
              for (let Pe = 0; Pe < qe.length; Pe++) {
                let ee = qe[Pe];
                if (Pe == qe.length - 1 || ee.top < ee.bottom && ee.left < ee.right) return ee
              }
            } return null
        }(Pe, Ne)
      }
      measureVisibleLineHeights(ee) {
        let Pe = [],
          {
            from: Ne,
            to: Me
          } = ee,
          qe = this.view.contentDOM.clientWidth,
          ye = qe > Math.max(this.view.scrollDOM.clientWidth, this.minWidth) + 1,
          Ye = -1,
          te = this.view.textDirection == sP.LTR,
          le = 0,
          se = (ee, Qe, xe) => {
            for (let Re = 0; Re < ee.children.length && !(Qe > Me); Re++) {
              let Me = ee.children[Re],
                Le = Qe + Me.length,
                me = Me.dom.getBoundingClientRect(),
                {
                  height: he
                } = me;
              if (xe && !Re && (le += me.top - xe.top), Me instanceof uN) Le > Ne && se(Me, Qe, me);
              else if (Qe >= Ne && (le > 0 && Pe.push(-le), Pe.push(he + le), le = 0, ye)) {
                let ee = Me.dom.lastChild,
                  Pe = ee ? Ge(ee) : [];
                if (Pe.length) {
                  let ee = Pe[Pe.length - 1],
                    Ne = te ? ee.right - me.left : me.right - ee.left;
                  Ne > Ye && (Ye = Ne, this.minWidth = qe, this.minWidthFrom = Qe, this.minWidthTo = Le)
                }
              }
              xe && Re == ee.children.length - 1 && (le += xe.bottom - me.bottom), Qe = Le + Me.breakAfter
            }
          };
        return se(this.tile, 0, null), Pe
      }
      textDirectionAt(ee) {
        let {
          tile: Pe
        } = this.tile.resolveBlock(ee, 1);
        return "rtl" == getComputedStyle(Pe.dom).direction ? sP.RTL : sP.LTR
      }
      measureTextSize() {
        let ee = this.tile.blockTiles((ee => {
          if (ee.isLine() && ee.children.length && ee.length <= 20) {
            let Pe, Ne = 0;
            for (let Me of ee.children) {
              if (!Me.isText() || /[^ -~]/.test(Me.text)) return;
              let ee = Ge(Me.dom);
              if (1 != ee.length) return;
              Ne += ee[0].width, Pe = ee[0].height
            }
            if (Ne) return {
              lineHeight: ee.dom.getBoundingClientRect().height,
              charWidth: Ne / ee.length,
              textHeight: Pe
            }
          }
        }));
        if (ee) return ee;
        let Pe, Ne, Me, qe = document.createElement("div");
        return qe.className = "cm-line", qe.style.width = "99999px", qe.style.position = "absolute", qe.textContent = "abc def ghi jkl mno pqr stu", this.view.observer.ignore((() => {
          this.tile.dom.appendChild(qe);
          let ee = Ge(qe.firstChild)[0];
          Pe = qe.getBoundingClientRect().height, Ne = ee && ee.width ? ee.width / 27 : 7, Me = ee && ee.height ? ee.height : Pe, qe.remove()
        })), {
          lineHeight: Pe,
          charWidth: Ne,
          textHeight: Me
        }
      }
      computeBlockGapDeco() {
        let ee = [],
          Pe = this.view.viewState;
        for (let Ne = 0, Me = 0;; Me++) {
          let qe = Me == Pe.viewports.length ? null : Pe.viewports[Me],
            ye = qe ? qe.from - 1 : this.view.state.doc.length;
          if (ye > Ne) {
            let Me = (Pe.lineBlockAt(ye).bottom - Pe.lineBlockAt(Ne).top) / this.view.scaleY;
            ee.push(ve.replace({
              widget: new gN(Me),
              block: !0,
              inclusive: !0,
              isBlockGap: !0
            }).range(Ne, ye))
          }
          if (!qe) break;
          Ne = qe.to + 1
        }
        return ve.set(ee)
      }
      updateDeco() {
        let ee = 1,
          Pe = this.view.state.facet(eN).map((Pe => (this.dynamicDecorationMap[ee++] = "function" == typeof Pe) ? Pe(this.view) : Pe)),
          Ne = !1,
          qe = this.view.state.facet(NN).map(((ee, Pe) => {
            let Me = "function" == typeof ee;
            return Me && (Ne = !0), Me ? ee(this.view) : ee
          }));
        for (qe.length && (this.dynamicDecorationMap[ee++] = Ne, Pe.push(Me.H.join(qe))), this.IP = [this.editContextFormatting, ...Pe, this.computeBlockGapDeco(), this.view.viewState.lineGapDeco]; ee < this.IP.length;) this.dynamicDecorationMap[ee++] = !1;
        this.blockWrappers = this.view.state.facet(PN).map((ee => "function" == typeof ee ? ee(this.view) : ee))
      }
      scrollIntoView(ee) {
        var Pe;
        if (ee.isSnapshot) {
          let Pe = this.view.viewState.lineBlockAt(ee.range.head);
          return this.view.scrollDOM.scrollTop = Pe.top - ee.yMargin, void(this.view.scrollDOM.scrollLeft = ee.xMargin)
        }
        for (let Qe of this.view.state.facet(gP)) try {
          if (Qe(this.view, ee.range, ee)) return !0
        } catch (se) {
          CP(this.view.state, se, "scroll handler")
        }
        let Ne, {
            range: Me
          } = ee,
          qe = this.coordsAt(Me.head, null !== (Pe = Me.assoc) && void 0 !== Pe ? Pe : Me.empty ? 0 : Me.head > Me.anchor ? -1 : 1);
        if (!qe) return;
        !Me.empty && (Ne = this.coordsAt(Me.anchor, Me.anchor > Me.head ? -1 : 1)) && (qe = {
          left: Math.min(qe.left, Ne.left),
          top: Math.min(qe.top, Ne.top),
          right: Math.max(qe.right, Ne.right),
          bottom: Math.max(qe.bottom, Ne.bottom)
        });
        let ye = tN(this.view),
          Ye = {
            left: qe.left - ye.left,
            top: qe.top - ye.top,
            right: qe.right + ye.right,
            bottom: qe.bottom + ye.bottom
          },
          {
            offsetWidth: te,
            offsetHeight: le
          } = this.view.scrollDOM;
        if (function(ee, Pe, Ne, Me, qe, ye, Ye, te) {
            let le = ee.ownerDocument,
              se = le.defaultView || window;
            for (let Qe = ee, xe = !1; Qe && !xe;)
              if (1 == Qe.nodeType) {
                let ee, Re = Qe == le.body,
                  Le = 1,
                  me = 1;
                if (Re) ee = Oe(se);
                else {
                  if (/^(fixed|sticky)$/.test(getComputedStyle(Qe).position) && (xe = !0), Qe.scrollHeight <= Qe.clientHeight && Qe.scrollWidth <= Qe.clientWidth) {
                    Qe = Qe.assignedSlot || Qe.parentNode;
                    continue
                  }
                  let Pe = Qe.getBoundingClientRect();
                  ({
                    scaleX: Le,
                    scaleY: me
                  } = ce(Qe, Pe)), ee = {
                    left: Pe.left,
                    right: Pe.left + Qe.clientWidth * Le,
                    top: Pe.top,
                    bottom: Pe.top + Qe.clientHeight * me
                  }
                }
                let he = 0,
                  ue = 0;
                if ("nearest" == qe) Pe.top < ee.top + Ye ? (ue = Pe.top - (ee.top + Ye), Ne > 0 && Pe.bottom > ee.bottom + ue && (ue = Pe.bottom - ee.bottom + Ye)) : Pe.bottom > ee.bottom - Ye && (ue = Pe.bottom - ee.bottom + Ye, Ne < 0 && Pe.top - ue < ee.top && (ue = Pe.top - (ee.top + Ye)));
                else {
                  let Me = Pe.bottom - Pe.top,
                    ye = ee.bottom - ee.top;
                  ue = ("center" == qe && Me <= ye ? Pe.top + Me / 2 - ye / 2 : "start" == qe || "center" == qe && Ne < 0 ? Pe.top - Ye : Pe.bottom - ye + Ye) - ee.top
                }
                if ("nearest" == Me ? Pe.left < ee.left + ye ? (he = Pe.left - (ee.left + ye), Ne > 0 && Pe.right > ee.right + he && (he = Pe.right - ee.right + ye)) : Pe.right > ee.right - ye && (he = Pe.right - ee.right + ye, Ne < 0 && Pe.left < ee.left + he && (he = Pe.left - (ee.left + ye))) : he = ("center" == Me ? Pe.left + (Pe.right - Pe.left) / 2 - (ee.right - ee.left) / 2 : "start" == Me == te ? Pe.left - ye : Pe.right - (ee.right - ee.left) + ye) - ee.left, he || ue)
                  if (Re) se.scrollBy(he, ue);
                  else {
                    let ee = 0,
                      Ne = 0;
                    if (ue) {
                      let ee = Qe.scrollTop;
                      Qe.scrollTop += ue / me, Ne = (Qe.scrollTop - ee) * me
                    }
                    if (he) {
                      let Pe = Qe.scrollLeft;
                      Qe.scrollLeft += he / Le, ee = (Qe.scrollLeft - Pe) * Le
                    }
                    Pe = {
                      left: Pe.left - ee,
                      top: Pe.top - Ne,
                      right: Pe.right - ee,
                      bottom: Pe.bottom - Ne
                    }, ee && Math.abs(ee - he) < 1 && (Me = "nearest"), Ne && Math.abs(Ne - ue) < 1 && (qe = "nearest")
                  } if (Re) break;
                (Pe.top < ee.top || Pe.bottom > ee.bottom || Pe.left < ee.left || Pe.right > ee.right) && (Pe = {
                  left: Math.max(Pe.left, ee.left),
                  right: Math.min(Pe.right, ee.right),
                  top: Math.max(Pe.top, ee.top),
                  bottom: Math.min(Pe.bottom, ee.bottom)
                }), Qe = Qe.assignedSlot || Qe.parentNode
              } else {
                if (11 != Qe.nodeType) break;
                Qe = Qe.host
              }
          }(this.view.scrollDOM, Ye, Me.head < Me.anchor ? -1 : 1, ee.x, ee.y, Math.max(Math.min(ee.xMargin, te), -te), Math.max(Math.min(ee.yMargin, le), -le), this.view.textDirection == sP.LTR), window.visualViewport && window.innerHeight - window.visualViewport.height > 1 && (qe.top > window.pageYOffset + window.visualViewport.offsetTop + window.visualViewport.height || qe.bottom < window.pageYOffset + window.visualViewport.offsetTop)) {
          let ee = this.view.docView.lineAt(Me.head, 1);
          ee && ee.dom.scrollIntoView({
            block: "nearest"
          })
        }
      }
      lineHasWidget(ee) {
        let Pe = ee => ee.isWidget() || ee.children.some(Pe);
        return Pe(this.tile.resolveBlock(ee, 1).tile)
      }
      destroy() {
        wN(this.tile)
      }
    }

    function wN(ee, Pe) {
      let Ne = null === Pe || void 0 === Pe ? void 0 : Pe.get(ee);
      if (1 != Ne) {
        null == Ne && ee.destroy();
        for (let Ne of ee.children) wN(Ne, Pe)
      }
    }

    function EN(ee, Pe) {
      let Ne = ee.observer.selectionRange;
      if (!Ne.focusNode) return null;
      let Me = YP(Ne.focusNode, Ne.focusOffset),
        qe = tP(Ne.focusNode, Ne.focusOffset),
        ye = Me || qe;
      if (qe && Me && qe.node != Me.node) {
        let Pe = RN.get(qe.node);
        if (!Pe || Pe.isText() && Pe.text != qe.node.nodeValue) ye = qe;
        else if (ee.docView.lastCompositionAfterCursor) {
          let ee = RN.get(Me.node);
          !ee || ee.isText() && ee.text != Me.node.nodeValue || (ye = qe)
        }
      }
      if (ee.docView.lastCompositionAfterCursor = ye != Me, !ye) return null;
      let Ye = Pe - ye.offset;
      return {
        from: Ye,
        to: Ye + ye.node.nodeValue.length,
        node: ye.node
      }
    }
    let TN = class {
      constructor() {
        this.changes = []
      }
      compareRange(ee, Pe) {
        we(ee, Pe, this.changes)
      }
      comparePoint(ee, Pe) {
        we(ee, Pe, this.changes)
      }
      boundChange(ee) {
        we(ee, ee, this.changes)
      }
    };
    class oN {
      constructor() {
        this.changes = []
      }
      compareRange(ee, Pe) {
        we(ee, Pe, this.changes)
      }
      comparePoint() {}
      boundChange(ee) {
        we(ee, ee, this.changes)
      }
    }
    class gN extends De {
      constructor(ee) {
        super(), this.height = ee
      }
      toDOM() {
        let ee = document.createElement("div");
        return ee.className = "cm-gap", this.updateDOM(ee), ee
      }
      eq(ee) {
        return ee.height == this.height
      }
      updateDOM(ee) {
        return ee.style.height = this.height + "px", !0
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

    function GN(ee, Pe, Ne) {
      let Me = ee.lineBlockAt(Pe);
      if (Array.isArray(Me.type)) {
        let ee;
        for (let qe of Me.type) {
          if (qe.from > Pe) break;
          if (!(qe.to < Pe)) {
            if (qe.from < Pe && qe.to > Pe) return qe;
            ee && (qe.type != Je.Text || ee.type == qe.type && !(Ne < 0 ? qe.from < Pe : qe.to > Pe)) || (ee = qe)
          }
        }
        return ee || Me
      }
      return Me
    }

    function rN(ee, Pe, Ne, Me) {
      let qe = ee.state.doc.lineAt(Pe.head),
        ye = ee.bidiSpans(qe),
        Ye = ee.textDirectionAt(qe.from);
      for (let te = Pe, le = null;;) {
        let Pe = WP(qe, ye, Ye, te, Ne),
          se = zP;
        if (!Pe) {
          if (qe.number == (Ne ? ee.state.doc.lines : 1)) return te;
          se = "\n", qe = ee.state.doc.line(qe.number + (Ne ? 1 : -1)), ye = ee.bidiSpans(qe), Pe = ee.visualLineSide(qe, !Ne)
        }
        if (le) {
          if (!le(se)) return te
        } else {
          if (!Me) return Pe;
          le = Me(se)
        }
        te = Pe
      }
    }

    function BN(ee, Pe, Ne) {
      for (;;) {
        let Me = 0;
        for (let qe of ee) qe.between(Pe - 1, Pe + 1, ((ee, qe, ye) => {
          if (Pe > ee && Pe < qe) {
            let ye = Me || Ne || (Pe - ee < qe - Pe ? -1 : 1);
            Pe = ye < 0 ? ee : qe, Me = ye
          }
        }));
        if (!Me) return Pe
      }
    }

    function CN(ee, Pe) {
      let Ne = null;
      for (let qe = 0; qe < Pe.FR.length; qe++) {
        let ye = Pe.FR[qe],
          Ye = null;
        if (ye.empty) {
          let Pe = BN(ee, ye.from, 0);
          Pe != ye.from && (Ye = Me.q.cursor(Pe, -1))
        } else {
          let Pe = BN(ee, ye.from, -1),
            Ne = BN(ee, ye.to, 1);
          Pe == ye.from && Ne == ye.to || (Ye = Me.q.range(ye.from == ye.anchor ? Pe : Ne, ye.from == ye.head ? Pe : Ne))
        }
        Ye && (Ne || (Ne = Pe.FR.slice()), Ne[qe] = Ye)
      }
      return Ne ? Me.q.create(Ne, Pe.mainIndex) : Pe
    }

    function fN(ee, Pe, Ne) {
      let qe = BN(ee.state.facet(MN).map((Pe => Pe(ee))), Ne.from, Pe.head > Ne.from ? -1 : 1);
      return qe == Ne.from ? Ne : Me.q.cursor(qe, qe < Ne.from ? 1 : -1)
    }
    class IN {
      constructor(ee, Pe) {
        this.pos = ee, this.assoc = Pe
      }
    }

    function iN(ee, Pe, Ne, qe) {
      let ye, Ye = ee.contentDOM.getBoundingClientRect(),
        te = Ye.top + ee.viewState.paddingTop,
        {
          x: le,
          y: se
        } = Pe,
        Qe = se - te;
      for (;;) {
        if (Qe < 0) return new IN(0, 1);
        if (Qe > ee.viewState.docHeight) return new IN(ee.state.doc.length, -1);
        if (ye = ee.elementAtHeight(Qe), null == qe) break;
        if (ye.type == Je.Text) {
          if (qe < 0 ? ye.to < ee.viewport.from : ye.from > ee.viewport.to) break;
          let Pe = ee.docView.coordsAt(qe < 0 ? ye.from : ye.to, qe > 0 ? -1 : 1);
          if (Pe && (qe < 0 ? Pe.top <= Qe + te : Pe.bottom >= Qe + te)) break
        }
        let Pe = ee.viewState.heightOracle.textHeight / 2;
        Qe = qe > 0 ? ye.bottom + Pe : ye.top - Pe
      }
      if (ee.viewport.from >= ye.to || ee.viewport.to <= ye.from) {
        if (Ne) return null;
        if (ye.type == Je.Text) {
          let Pe = function(ee, Pe, Ne, qe, ye) {
            let Ye = Math.round((qe - Pe.left) * ee.defaultCharacterWidth);
            if (ee.lineWrapping && Ne.height > 1.5 * ee.defaultLineHeight) {
              let Pe = ee.viewState.heightOracle.textHeight;
              Ye += Math.floor((ye - Ne.top - .5 * (ee.defaultLineHeight - Pe)) / Pe) * ee.viewState.heightOracle.lineLength
            }
            let te = ee.state.sliceDoc(Ne.from, Ne.to);
            return Ne.from + (0, Me.jb)(te, Ye, ee.state.tabSize)
          }(ee, Ye, ye, le, se);
          return new IN(Pe, Pe == ye.from ? 1 : -1)
        }
      }
      if (ye.type != Je.Text) return Qe < (ye.top + ye.bottom) / 2 ? new IN(ye.from, 1) : new IN(ye.to, -1);
      let xe = ee.docView.lineAt(ye.from, 2);
      return xe && xe.length == ye.length || (xe = ee.docView.lineAt(ye.from, -2)), new ON(ee, le, se, ee.textDirectionAt(ye.from)).scanTile(xe, ye.from)
    }
    class ON {
      constructor(ee, Pe, Ne, Me) {
        this.view = ee, this.x = Pe, this.y = Ne, this.baseDir = Me, this.line = null, this.spans = null
      }
      bidiSpansAt(ee) {
        return (!this.line || this.line.from > ee || this.line.to < ee) && (this.line = this.view.state.doc.lineAt(ee), this.spans = this.view.bidiSpans(this.line)), this
      }
      baseDirAt(ee, Pe) {
        let {
          line: Ne,
          spans: Me
        } = this.bidiSpansAt(ee);
        return Me[dP.find(Me, ee - Ne.from, -1, Pe)].level == this.baseDir
      }
      dirAt(ee, Pe) {
        let {
          line: Ne,
          spans: Me
        } = this.bidiSpansAt(ee);
        return Me[dP.find(Me, ee - Ne.from, -1, Pe)].dir
      }
      bidiIn(ee, Pe) {
        let {
          spans: Ne,
          line: Me
        } = this.bidiSpansAt(ee);
        return Ne.length > 1 || Ne.length && (Ne[0].level != this.baseDir || Ne[0].to + Me.from < Pe)
      }
      scan(ee, Pe) {
        let Ne, Me, qe, ye = 0,
          Ye = ee.length - 1,
          te = new Set,
          le = this.bidiIn(ee[0], ee[Ye]),
          se = -1,
          Qe = 1e9;
        ee: for (; ye < Ye;) {
          let xe = Ye - ye,
            Re = ye + Ye >> 1;
          Pe: if (te.has(Re)) {
            let ee = ye + Math.floor(Math.random() * xe);
            for (let Pe = 0; Pe < xe; Pe++) {
              if (!te.has(ee)) {
                Re = ee;
                break Pe
              }
              ee++, ee == Ye && (ee = ye)
            }
            break ee
          } te.add(Re);
          let Le = Pe(Re);
          if (Le)
            for (let Pe = 0; Pe < Le.length; Pe++) {
              let te = Le[Pe],
                xe = 0;
              if (!(0 == te.width && Le.length > 1)) {
                if (te.bottom < this.y)(!Ne || Ne.bottom < te.bottom) && (Ne = te), xe = 1;
                else if (te.top > this.y)(!Me || Me.top > te.top) && (Me = te), xe = -1;
                else {
                  let ee = te.left > this.x ? this.x - te.left : te.right < this.x ? this.x - te.right : 0,
                    Pe = Math.abs(ee);
                  Pe < Qe && (se = Re, Qe = Pe, qe = te), ee && (xe = ee < 0 == (this.baseDir == sP.LTR) ? -1 : 1)
                } - 1 != xe || le && !this.baseDirAt(ee[Re], 1) ? 1 != xe || le && !this.baseDirAt(ee[Re + 1], -1) || (ye = Re + 1) : Ye = Re
              }
            }
        }
        if (!qe) {
          let qe = Ne && (!Me || this.y - Ne.bottom < Me.top - this.y) ? Ne : Me;
          return this.y = (qe.top + qe.bottom) / 2, this.scan(ee, Pe)
        }
        if (Qe) {
          if (Ne && Ne.bottom > qe.top) return this.y = Ne.bottom - 1, this.scan(ee, Pe);
          if (Me && Me.top < qe.bottom) return this.y = Me.top + 1, this.scan(ee, Pe)
        }
        let xe = (le ? this.dirAt(ee[se], 1) : this.baseDir) == sP.LTR;
        return {
          i: se,
          after: this.x > (qe.left + qe.right) / 2 == xe
        }
      }
      scanText(ee, Pe) {
        let Ne = [];
        for (let ye = 0; ye < ee.length; ye = (0, Me.fb)(ee.text, ye)) Ne.push(Pe + ye);
        Ne.push(Pe + ee.length);
        let qe = this.scan(Ne, (Me => {
          let qe = Ne[Me] - Pe,
            ye = Ne[Me + 1] - Pe;
          return MP(ee.dom, qe, ye).getClientRects()
        }));
        return qe.after ? new IN(Ne[qe.i + 1], -1) : new IN(Ne[qe.i], 1)
      }
      scanTile(ee, Pe) {
        if (!ee.length) return new IN(Pe, 1);
        if (1 == ee.children.length) {
          let Ne = ee.children[0];
          if (Ne.isText()) return this.scanText(Ne, Pe);
          if (Ne.isComposite()) return this.scanTile(Ne, Pe)
        }
        let Ne = [Pe];
        for (let Ye = 0, te = Pe; Ye < ee.children.length; Ye++) Ne.push(te += ee.children[Ye].length);
        let Me = this.scan(Ne, (Pe => {
            let Ne = ee.children[Pe];
            return 48 & Ne.flags ? null : (1 == Ne.dom.nodeType ? Ne.dom : MP(Ne.dom, 0, Ne.length)).getClientRects()
          })),
          qe = ee.children[Me.i],
          ye = Ne[Me.i];
        return qe.isText() ? this.scanText(qe, ye) : qe.isComposite() ? this.scanTile(qe, ye) : Me.after ? new IN(Ne[Me.i + 1], -1) : new IN(ye, 1)
      }
    }
    const cN = "\uffff";
    class aN {
      constructor(ee, Pe) {
        this.points = ee, this.view = Pe, this.text = "", this.lineSeparator = Pe.state.facet(Me.u.lineSeparator)
      }
      append(ee) {
        this.text += ee
      }
      lineBreak() {
        this.text += cN
      }
      readRange(ee, Pe) {
        if (!ee) return this;
        let Ne = ee.parentNode;
        for (let Me = ee;;) {
          this.findPointBefore(Ne, Me);
          let ee = this.text.length;
          this.readNode(Me);
          let qe = RN.get(Me),
            ye = Me.nextSibling;
          if (ye == Pe) {
            (null === qe || void 0 === qe ? void 0 : qe.breakAfter) && !ye && Ne != this.view.contentDOM && this.lineBreak();
            break
          }
          let Ye = RN.get(ye);
          (qe && Ye ? qe.breakAfter : (qe ? qe.breakAfter : Ce(Me)) || Ce(ye) && ("BR" != Me.nodeName || (null === qe || void 0 === qe ? void 0 : qe.isWidget())) && this.text.length > ee) && !eM(ye, Pe) && this.lineBreak(), Me = ye
        }
        return this.findPointBefore(Ne, Pe), this
      }
      readTextNode(ee) {
        let Pe = ee.nodeValue;
        for (let Ne of this.points) Ne.node == ee && (Ne.pos = this.text.length + Math.min(Ne.offset, Pe.length));
        for (let Ne = 0, Me = this.lineSeparator ? null : /\r\n?|\n/g;;) {
          let qe, ye = -1,
            Ye = 1;
          if (this.lineSeparator ? (ye = Pe.indexOf(this.lineSeparator, Ne), Ye = this.lineSeparator.length) : (qe = Me.exec(Pe)) && (ye = qe.index, Ye = qe[0].length), this.append(Pe.slice(Ne, ye < 0 ? Pe.length : ye)), ye < 0) break;
          if (this.lineBreak(), Ye > 1)
            for (let Pe of this.points) Pe.node == ee && Pe.pos > this.text.length && (Pe.pos -= Ye - 1);
          Ne = ye + Ye
        }
      }
      readNode(ee) {
        let Pe = RN.get(ee),
          Ne = Pe && Pe.overrideDOMText;
        if (null != Ne) {
          this.findPointInside(ee, Ne.length);
          for (let ee = Ne.iter(); !ee.next().done;) ee.lineBreak ? this.lineBreak() : this.append(ee.value)
        } else 3 == ee.nodeType ? this.readTextNode(ee) : "BR" == ee.nodeName ? ee.nextSibling && this.lineBreak() : 1 == ee.nodeType && this.readRange(ee.firstChild, null)
      }
      findPointBefore(ee, Pe) {
        for (let Ne of this.points) Ne.node == ee && ee.childNodes[Ne.offset] == Pe && (Ne.pos = this.text.length)
      }
      findPointInside(ee, Pe) {
        for (let Ne of this.points)(3 == ee.nodeType ? Ne.node == ee : ee.contains(Ne.node)) && (Ne.pos = this.text.length + (bN(ee, Ne.node, Ne.offset) ? Pe : 0))
      }
    }

    function bN(ee, Pe, Ne) {
      for (;;) {
        if (!Pe || Ne < Ie(Pe)) return !1;
        if (Pe == ee) return !0;
        Ne = Be(Pe) + 1, Pe = Pe.parentNode
      }
    }

    function eM(ee, Pe) {
      let Ne;
      for (; ee != Pe && ee; ee = ee.nextSibling) {
        let Pe = RN.get(ee);
        if (!(null === Pe || void 0 === Pe ? void 0 : Pe.isWidget())) return !1;
        Pe && (Ne || (Ne = [])).push(Pe)
      }
      if (Ne)
        for (let Me of Ne) {
          let ee = Me.overrideDOMText;
          if (null === ee || void 0 === ee ? void 0 : ee.length) return !1
        }
      return !0
    }
    class PM {
      constructor(ee, Pe) {
        this.node = ee, this.offset = Pe, this.pos = -1
      }
    }
    class NM {
      constructor(ee, Pe, Ne, qe) {
        this.typeOver = qe, this.bounds = null, this.text = "", this.domChanged = Pe > -1;
        let {
          impreciseHead: ye,
          impreciseAnchor: Ye
        } = ee.docView, te = ee.state.selection;
        if (ee.state.readOnly && Pe > -1) this.newSel = null;
        else if (Pe > -1 && (this.bounds = MM(ee.docView.tile, Pe, Ne, 0))) {
          let Pe = ye || Ye ? [] : function(ee) {
              let Pe = [];
              if (ee.root.activeElement != ee.contentDOM) return Pe;
              let {
                anchorNode: Ne,
                anchorOffset: Me,
                focusNode: qe,
                focusOffset: ye
              } = ee.observer.selectionRange;
              Ne && (Pe.push(new PM(Ne, Me)), qe == Ne && ye == Me || Pe.push(new PM(qe, ye)));
              return Pe
            }(ee),
            Ne = new aN(Pe, ee);
          Ne.readRange(this.bounds.startDOM, this.bounds.endDOM), this.text = Ne.text, this.newSel = function(ee, Pe) {
            if (0 == ee.length) return null;
            let Ne = ee[0].pos,
              qe = 2 == ee.length ? ee[1].pos : Ne;
            return Ne > -1 && qe > -1 ? Me.q.single(Ne + Pe, qe + Pe) : null
          }(Pe, this.bounds.from)
        } else {
          let Pe = ee.observer.selectionRange,
            Ne = ye && ye.node == Pe.focusNode && ye.offset == Pe.focusOffset || !oe(ee.contentDOM, Pe.focusNode) ? te.main.head : ee.docView.posFromDOM(Pe.focusNode, Pe.focusOffset),
            qe = Ye && Ye.node == Pe.anchorNode && Ye.offset == Pe.anchorOffset || !oe(ee.contentDOM, Pe.anchorNode) ? te.main.anchor : ee.docView.posFromDOM(Pe.anchorNode, Pe.anchorOffset),
            le = ee.viewport;
          if ((Ze.ios || Ze.chrome) && te.main.empty && Ne != qe && (le.from > 0 || le.to < ee.state.doc.length)) {
            let Pe = Math.min(Ne, qe),
              Me = Math.max(Ne, qe),
              ye = le.from - Pe,
              Ye = le.to - Me;
            0 != ye && 1 != ye && 0 != Pe || 0 != Ye && -1 != Ye && Me != ee.state.doc.length || (Ne = 0, qe = ee.state.doc.length)
          }
          if (ee.inputState.composing > -1 && te.FR.length > 1) this.newSel = te.replaceRange(Me.q.range(qe, Ne));
          else if (ee.lineWrapping && qe == Ne && (!te.main.empty || te.main.head != Ne) && ee.inputState.lastTouchTime > Date.now() - 100) {
            let Pe = ee.coordsAtPos(Ne, -1),
              qe = 0;
            Pe && (qe = ee.inputState.lastTouchY <= Pe.bottom ? -1 : 1), this.newSel = Me.q.create([Me.q.cursor(Ne, qe)])
          } else this.newSel = Me.q.single(qe, Ne)
        }
      }
    }

    function MM(ee, Pe, Ne, Me) {
      if (ee.isComposite()) {
        let qe = -1,
          ye = -1,
          Ye = -1,
          te = -1;
        for (let le = 0, se = Me, Qe = Me; le < ee.children.length; le++) {
          let Me = ee.children[le],
            xe = se + Me.length;
          if (se < Pe && xe > Ne) return MM(Me, Pe, Ne, se);
          if (xe >= Pe && -1 == qe && (qe = le, ye = se), se > Ne && Me.dom.parentNode == ee.dom) {
            Ye = le, te = Qe;
            break
          }
          Qe = xe, se = xe + Me.breakAfter
        }
        return {
          from: ye,
          to: te < 0 ? Me + ee.length : te,
          startDOM: (qe ? ee.children[qe - 1].dom.nextSibling : null) || ee.dom.firstChild,
          endDOM: Ye < ee.children.length && Ye >= 0 ? ee.children[Ye].dom : null
        }
      }
      return ee.isText() ? {
        from: Me,
        to: Me + ee.length,
        startDOM: ee.dom,
        endDOM: ee.dom.nextSibling
      } : null
    }

    function qM(ee, Pe) {
      let Ne, {
          newSel: qe
        } = Pe,
        {
          state: ye
        } = ee,
        Ye = ye.selection.main,
        te = ee.inputState.lastKeyTime > Date.now() - 100 ? ee.inputState.lastKeyCode : -1;
      if (Pe.bounds) {
        let {
          from: ee,
          to: qe
        } = Pe.bounds, le = Ye.from, se = null;
        (8 === te || Ze.android && Pe.text.length < qe - ee) && (le = Ye.to, se = "end");
        let Qe, xe, Re = ye.doc.sliceString(ee, qe, cN);
        !Ye.empty && Ye.from >= ee && Ye.to <= qe && (Pe.typeOver || Re != Pe.text) && Re.slice(0, Ye.from - ee) == Pe.text.slice(0, Ye.from - ee) && Re.slice(Ye.to - ee) == Pe.text.slice(Qe = Pe.text.length - (Re.length - (Ye.to - ee))) ? Ne = {
          from: Ye.from,
          to: Ye.to,
          insert: Me.Q.of(Pe.text.slice(Ye.from - ee, Qe).split(cN))
        } : (xe = YM(Re, Pe.text, le - ee, se)) && (Ze.chrome && 13 == te && xe.toB == xe.from + 2 && Pe.text.slice(xe.from, xe.toB) == cN + cN && xe.toB--, Ne = {
          from: ee + xe.from,
          to: ee + xe.toA,
          insert: Me.Q.of(Pe.text.slice(xe.from, xe.toB).split(cN))
        })
      } else qe && (!ee.hasFocus && ye.facet(fP) || tM(qe, Ye)) && (qe = null);
      if (!Ne && !qe) return !1;
      if ((Ze.mac || Ze.android) && Ne && Ne.from == Ne.to && Ne.from == Ye.head - 1 && /^\. ?$/.test(Ne.insert.toString()) && "off" == ee.contentDOM.getAttribute("autocorrect") ? (qe && 2 == Ne.insert.length && (qe = Me.q.single(qe.main.anchor - 1, qe.main.head - 1)), Ne = {
          from: Ne.from,
          to: Ne.to,
          insert: Me.Q.of([Ne.insert.toString().replace(".", " ")])
        }) : ye.doc.lineAt(Ye.from).to < Ye.to && ee.docView.lineHasWidget(Ye.to) && ee.inputState.insertingTextAt > Date.now() - 50 ? Ne = {
          from: Ye.from,
          to: Ye.to,
          insert: ye.toText(ee.inputState.insertingText)
        } : Ze.chrome && Ne && Ne.from == Ne.to && Ne.from == Ye.head && "\n " == Ne.insert.toString() && ee.lineWrapping && (qe && (qe = Me.q.single(qe.main.anchor - 1, qe.main.head - 1)), Ne = {
          from: Ye.from,
          to: Ye.to,
          insert: Me.Q.of([" "])
        }), Ne) return yM(ee, Ne, qe, te);
      if (qe && !tM(qe, Ye)) {
        let Pe = !1,
          Ne = "select";
        return ee.inputState.lastSelectionTime > Date.now() - 50 && ("select" == ee.inputState.lastSelectionOrigin && (Pe = !0), Ne = ee.inputState.lastSelectionOrigin, "select.pointer" == Ne && (qe = CN(ye.facet(MN).map((Pe => Pe(ee))), qe))), ee.dispatch({
          selection: qe,
          scrollIntoView: Pe,
          userEvent: Ne
        }), !0
      }
      return !1
    }

    function yM(ee, Pe, Ne) {
      let qe = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : -1;
      if (Ze.ios && ee.inputState.flushIOSKey(Pe)) return !0;
      let ye = ee.state.selection.main;
      if (Ze.android && (Pe.to == ye.to && (Pe.from == ye.from || Pe.from == ye.from - 1 && " " == ee.state.sliceDoc(Pe.from, ye.from)) && 1 == Pe.insert.length && 2 == Pe.insert.lines && qP(ee.contentDOM, "Enter", 13) || (Pe.from == ye.from - 1 && Pe.to == ye.to && 0 == Pe.insert.length || 8 == qe && Pe.insert.length < Pe.to - Pe.from && Pe.to > ye.head) && qP(ee.contentDOM, "Backspace", 8) || Pe.from == ye.from && Pe.to == ye.to + 1 && 0 == Pe.insert.length && qP(ee.contentDOM, "Delete", 46))) return !0;
      let Ye, te = Pe.insert.toString();
      ee.inputState.composing >= 0 && ee.inputState.composing++;
      let le = () => Ye || (Ye = function(ee, Pe, Ne) {
        let qe, ye = ee.state,
          Ye = ye.selection.main,
          te = -1;
        if (Pe.from == Pe.to && Pe.from < Ye.from || Pe.from > Ye.to) {
          let Ne = Pe.from < Ye.from ? -1 : 1,
            Me = Ne < 0 ? Ye.from : Ye.to,
            qe = BN(ye.facet(MN).map((Pe => Pe(ee))), Me, Ne);
          Pe.from == qe && (te = qe)
        }
        if (te > -1) qe = {
          changes: Pe,
          selection: Me.q.cursor(Pe.from + Pe.insert.length, -1)
        };
        else if (Pe.from >= Ye.from && Pe.to <= Ye.to && Pe.to - Pe.from >= (Ye.to - Ye.from) / 3 && (!Ne || Ne.main.empty && Ne.main.from == Pe.from + Pe.insert.length) && ee.inputState.composing < 0) {
          let Ne = Ye.from < Pe.from ? ye.sliceDoc(Ye.from, Pe.from) : "",
            Me = Ye.to > Pe.to ? ye.sliceDoc(Pe.to, Ye.to) : "";
          qe = ye.replaceSelection(ee.state.toText(Ne + Pe.insert.sliceString(0, void 0, ee.state.lineBreak) + Me))
        } else {
          let te = ye.changes(Pe),
            le = Ne && Ne.main.to <= te.newLength ? Ne.main : void 0;
          if (ye.selection.FR.length > 1 && (ee.inputState.composing >= 0 || ee.inputState.compositionPendingChange) && Pe.to <= Ye.to + 10 && Pe.to >= Ye.to - 10) {
            let se, Qe = ee.state.sliceDoc(Pe.from, Pe.to),
              xe = Ne && EN(ee, Ne.main.head);
            if (xe) {
              let ee = Pe.insert.length - (Pe.to - Pe.from);
              se = {
                from: xe.from,
                to: xe.to - ee
              }
            } else se = ee.state.doc.lineAt(Ye.head);
            let Re = Ye.to - Pe.to;
            qe = ye.changeByRange((Ne => {
              if (Ne.from == Ye.from && Ne.to == Ye.to) return {
                changes: te,
                range: le || Ne.map(te)
              };
              let qe = Ne.to - Re,
                xe = qe - Qe.length;
              if (ee.state.sliceDoc(xe, qe) != Qe || qe >= se.from && xe <= se.to) return {
                range: Ne
              };
              let Le = ye.changes({
                  from: xe,
                  to: qe,
                  insert: Pe.insert
                }),
                me = Ne.to - Ye.to;
              return {
                changes: Le,
                range: le ? Me.q.range(Math.max(0, le.anchor + me), Math.max(0, le.head + me)) : Ne.map(Le)
              }
            }))
          } else qe = {
            changes: te,
            selection: le && ye.selection.replaceRange(le)
          }
        }
        let le = "input.type";
        (ee.composing || ee.inputState.compositionPendingChange && ee.inputState.compositionEndedAt > Date.now() - 50) && (ee.inputState.compositionPendingChange = !1, le += ".compose", ee.inputState.compositionFirstChange && (le += ".start", ee.inputState.compositionFirstChange = !1));
        return ye.update(qe, {
          userEvent: le,
          scrollIntoView: !0
        })
      }(ee, Pe, Ne));
      return ee.state.facet(nP).some((Ne => Ne(ee, Pe.from, Pe.to, te, le))) || ee.dispatch(le()), !0
    }

    function YM(ee, Pe, Ne, Me) {
      let qe = Math.min(ee.length, Pe.length),
        ye = 0;
      for (; ye < qe && ee.charCodeAt(ye) == Pe.charCodeAt(ye);) ye++;
      if (ye == qe && ee.length == Pe.length) return null;
      let Ye = ee.length,
        te = Pe.length;
      for (; Ye > 0 && te > 0 && ee.charCodeAt(Ye - 1) == Pe.charCodeAt(te - 1);) Ye--, te--;
      if ("end" == Me) {
        Ne -= Ye + Math.max(0, ye - Math.min(Ye, te)) - ye
      }
      if (Ye < ye && ee.length < Pe.length) {
        ye -= Ne <= ye && Ne >= Ye ? ye - Ne : 0, te = ye + (te - Ye), Ye = ye
      } else if (te < ye) {
        ye -= Ne <= ye && Ne >= te ? ye - Ne : 0, Ye = ye + (Ye - te), te = ye
      }
      return {
        from: ye,
        toA: Ye,
        toB: te
      }
    }

    function tM(ee, Pe) {
      return Pe.head == ee.main.head && Pe.anchor == ee.main.anchor
    }
    class lM {
      setSelectionOrigin(ee) {
        this.lastSelectionOrigin = ee, this.lastSelectionTime = Date.now()
      }
      constructor(ee) {
        this.view = ee, this.lastKeyCode = 0, this.lastKeyTime = 0, this.lastTouchTime = 0, this.lastTouchX = 0, this.lastTouchY = 0, this.lastFocusTime = 0, this.lastScrollTop = 0, this.lastScrollLeft = 0, this.lastWheelEvent = 0, this.pendingIOSKey = void 0, this.tabFocusMode = -1, this.lastSelectionOrigin = null, this.lastSelectionTime = 0, this.lastContextMenu = 0, this.scrollHandlers = [], this.handlers = Object.create(null), this.composing = -1, this.compositionFirstChange = null, this.compositionEndedAt = 0, this.compositionPendingKey = !1, this.compositionPendingChange = !1, this.insertingText = "", this.insertingTextAt = 0, this.mouseSelection = null, this.draggedContent = null, this.handleEvent = this.handleEvent.bind(this), this.notifiedFocused = ee.hasFocus, Ze.safari && ee.contentDOM.addEventListener("input", (() => null)), Ze.gecko && function(ee) {
          pM.has(ee) || (pM.add(ee), ee.addEventListener("copy", (() => {})), ee.addEventListener("cut", (() => {})))
        }(ee.contentDOM.ownerDocument)
      }
      handleEvent(ee) {
        (function(ee, Pe) {
          if (!Pe.bubbles) return !0;
          if (Pe.defaultPrevented) return !1;
          for (let Ne, Me = Pe.target; Me != ee.contentDOM; Me = Me.parentNode)
            if (!Me || 11 == Me.nodeType || (Ne = RN.get(Me)) && Ne.isWidget() && !Ne.isHidden && Ne.widget.ignoreEvent(Pe)) return !1;
          return !0
        })(this.view, ee) && !this.ignoreDuringComposition(ee) && ("keydown" == ee.type && this.keydown(ee) || (0 != this.view.updateState ? Promise.resolve().then((() => this.runHandlers(ee.type, ee))) : this.runHandlers(ee.type, ee)))
      }
      runHandlers(ee, Pe) {
        let Ne = this.handlers[ee];
        if (Ne) {
          for (let ee of Ne.observers) ee(this.view, Pe);
          for (let ee of Ne.handlers) {
            if (Pe.defaultPrevented) break;
            if (ee(this.view, Pe)) {
              Pe.preventDefault();
              break
            }
          }
        }
      }
      ensureHandlers(ee) {
        let Pe = QM(ee),
          Ne = this.handlers,
          Me = this.view.contentDOM;
        for (let qe in Pe)
          if ("scroll" != qe) {
            let ee = !Pe[qe].handlers.length,
              ye = Ne[qe];
            ye && ee != !ye.handlers.length && (Me.removeEventListener(qe, this.handleEvent), ye = null), ye || Me.addEventListener(qe, this.handleEvent, {
              passive: ee
            })
          } for (let qe in Ne) "scroll" == qe || Pe[qe] || Me.removeEventListener(qe, this.handleEvent);
        this.handlers = Pe
      }
      keydown(ee) {
        if (this.lastKeyCode = ee.keyCode, this.lastKeyTime = Date.now(), 9 == ee.keyCode && this.tabFocusMode > -1 && (!this.tabFocusMode || Date.now() <= this.tabFocusMode)) return !0;
        if (this.tabFocusMode > 0 && 27 != ee.keyCode && LM.indexOf(ee.keyCode) < 0 && (this.tabFocusMode = -1), Ze.android && Ze.chrome && !ee.synthetic && (13 == ee.keyCode || 8 == ee.keyCode)) return this.view.observer.delayAndroidKey(ee.key, ee.keyCode), !0;
        let Pe;
        return !Ze.ios || ee.synthetic || ee.altKey || ee.metaKey || ee.shiftKey || !((Pe = xM.find((Pe => Pe.keyCode == ee.keyCode))) && !ee.ctrlKey || RM.indexOf(ee.key) > -1 && ee.ctrlKey) ? (229 != ee.keyCode && this.view.observer.forceFlush(), !1) : (this.pendingIOSKey = Pe || ee, setTimeout((() => this.flushIOSKey()), 250), !0)
      }
      flushIOSKey(ee) {
        let Pe = this.pendingIOSKey;
        return !!Pe && (!("Enter" == Pe.key && ee && ee.from < ee.to && /^\S+$/.test(ee.insert.toString())) && (this.pendingIOSKey = void 0, qP(this.view.contentDOM, Pe.key, Pe.keyCode, Pe instanceof KeyboardEvent ? Pe : void 0)))
      }
      ignoreDuringComposition(ee) {
        return !(!/^key/.test(ee.type) || ee.synthetic) && (this.composing > 0 || !!(Ze.safari && !Ze.ios && this.compositionPendingKey && Date.now() - this.compositionEndedAt < 100) && (this.compositionPendingKey = !1, !0))
      }
      startMouseSelection(ee) {
        this.mouseSelection && this.mouseSelection.destroy(), this.mouseSelection = ee
      }
      update(ee) {
        this.view.observer.update(ee), this.mouseSelection && this.mouseSelection.update(ee), this.draggedContent && ee.docChanged && (this.draggedContent = this.draggedContent.map(ee.changes)), ee.transactions.length && (this.lastKeyCode = this.lastSelectionTime = 0)
      }
      destroy() {
        this.mouseSelection && this.mouseSelection.destroy()
      }
    }

    function sM(ee, Pe) {
      return (Ne, Me) => {
        try {
          return Pe.call(ee, Me, Ne)
        } catch (qe) {
          CP(Ne.state, qe)
        }
      }
    }

    function QM(ee) {
      let Pe = Object.create(null);

      function Ne(ee) {
        return Pe[ee] || (Pe[ee] = {
          observers: [],
          handlers: []
        })
      }
      for (let Me of ee) {
        let ee = Me.spec,
          Pe = ee && ee.plugin.domEventHandlers,
          qe = ee && ee.plugin.domEventObservers;
        if (Pe)
          for (let ye in Pe) {
            let ee = Pe[ye];
            ee && Ne(ye).handlers.push(sM(Me.value, ee))
          }
        if (qe)
          for (let ye in qe) {
            let ee = qe[ye];
            ee && Ne(ye).observers.push(sM(Me.value, ee))
          }
      }
      for (let Me in uM) Ne(Me).handlers.push(uM[Me]);
      for (let Me in HM) Ne(Me).observers.push(HM[Me]);
      return Pe
    }
    const xM = [{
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
      RM = "dthko",
      LM = [16, 17, 18, 20, 91, 92, 224, 225];

    function mM(ee) {
      return .7 * Math.max(0, ee) + 8
    }
    class hM {
      constructor(ee, Pe, Ne, qe) {
        this.view = ee, this.startEvent = Pe, this.style = Ne, this.mustSelect = qe, this.scrollSpeed = {
          x: 0,
          y: 0
        }, this.scrolling = -1, this.lastEvent = Pe, this.scrollParents = ae(ee.contentDOM), this.atoms = ee.state.facet(MN).map((Pe => Pe(ee)));
        let ye = ee.contentDOM.ownerDocument;
        ye.addEventListener("mousemove", this.move = this.move.bind(this)), ye.addEventListener("mouseup", this.up = this.up.bind(this)), this.extend = Pe.shiftKey, this.multiple = ee.state.facet(Me.u.allowMultipleSelections) && function(ee, Pe) {
          let Ne = ee.state.facet(DP);
          return Ne.length ? Ne[0](Pe) : Ze.mac ? Pe.metaKey : Pe.ctrlKey
        }(ee, Pe), this.dragging = !(! function(ee, Pe) {
          let {
            main: Ne
          } = ee.state.selection;
          if (Ne.empty) return !1;
          let Me = Te(ee.root);
          if (!Me || 0 == Me.rangeCount) return !0;
          let qe = Me.getRangeAt(0).getClientRects();
          for (let ye = 0; ye < qe.length; ye++) {
            let ee = qe[ye];
            if (ee.left <= Pe.clientX && ee.right >= Pe.clientX && ee.top <= Pe.clientY && ee.bottom >= Pe.clientY) return !0
          }
          return !1
        }(ee, Pe) || 1 != zM(Pe)) && null
      }
      start(ee) {
        !1 === this.dragging && this.select(ee)
      }
      move(ee) {
        if (0 == ee.buttons) return this.destroy();
        if (this.dragging || null == this.dragging && (Pe = this.startEvent, Ne = ee, Math.max(Math.abs(Pe.clientX - Ne.clientX), Math.abs(Pe.clientY - Ne.clientY)) < 10)) return;
        var Pe, Ne;
        this.select(this.lastEvent = ee);
        let Me = 0,
          qe = 0,
          ye = 0,
          Ye = 0,
          te = this.view.win.innerWidth,
          le = this.view.win.innerHeight;
        this.scrollParents.x && ({
          left: ye,
          right: te
        } = this.scrollParents.x.getBoundingClientRect()), this.scrollParents.y && ({
          top: Ye,
          bottom: le
        } = this.scrollParents.y.getBoundingClientRect());
        let se = tN(this.view);
        ee.clientX - se.left <= ye + 6 ? Me = -mM(ye - ee.clientX) : ee.clientX + se.right >= te - 6 && (Me = mM(ee.clientX - te)), ee.clientY - se.top <= Ye + 6 ? qe = -mM(Ye - ee.clientY) : ee.clientY + se.bottom >= le - 6 && (qe = mM(ee.clientY - le)), this.setScrollSpeed(Me, qe)
      }
      up(ee) {
        null == this.dragging && this.select(this.lastEvent), this.dragging || ee.preventDefault(), this.destroy()
      }
      destroy() {
        this.setScrollSpeed(0, 0);
        let ee = this.view.contentDOM.ownerDocument;
        ee.removeEventListener("mousemove", this.move), ee.removeEventListener("mouseup", this.up), this.view.inputState.mouseSelection = this.view.inputState.draggedContent = null
      }
      setScrollSpeed(ee, Pe) {
        this.scrollSpeed = {
          x: ee,
          y: Pe
        }, ee || Pe ? this.scrolling < 0 && (this.scrolling = setInterval((() => this.scroll()), 50)) : this.scrolling > -1 && (clearInterval(this.scrolling), this.scrolling = -1)
      }
      scroll() {
        let {
          x: ee,
          y: Pe
        } = this.scrollSpeed;
        ee && this.scrollParents.x && (this.scrollParents.x.scrollLeft += ee, ee = 0), Pe && this.scrollParents.y && (this.scrollParents.y.scrollTop += Pe, Pe = 0), (ee || Pe) && this.view.win.scrollBy(ee, Pe), !1 === this.dragging && this.select(this.lastEvent)
      }
      select(ee) {
        let {
          view: Pe
        } = this, Ne = CN(this.atoms, this.style.get(ee, this.extend, this.multiple));
        !this.mustSelect && Ne.eq(Pe.state.selection, !1 === this.dragging) || this.view.dispatch({
          selection: Ne,
          userEvent: "select.pointer"
        }), this.mustSelect = !1
      }
      update(ee) {
        ee.transactions.some((ee => ee.isUserEvent("input.type"))) ? this.destroy() : this.style.update(ee) && setTimeout((() => this.select(this.lastEvent)), 20)
      }
    }
    const uM = Object.create(null),
      HM = Object.create(null),
      XM = Ze.ie && Ze.ie_version < 15 || Ze.ios && Ze.webkit_version < 604;

    function dM(ee, Pe, Ne) {
      for (let Me of ee.facet(Pe)) Ne = Me(Ne, ee);
      return Ne
    }

    function VM(ee, Pe) {
      Pe = dM(ee.state, wP, Pe);
      let Ne, {
          state: qe
        } = ee,
        ye = 1,
        Ye = qe.toText(Pe),
        te = Ye.lines == qe.selection.FR.length;
      if (null != kM && qe.selection.FR.every((ee => ee.empty)) && kM == Ye.toString()) {
        let ee = -1;
        Ne = qe.changeByRange((Ne => {
          let le = qe.doc.lineAt(Ne.from);
          if (le.from == ee) return {
            range: Ne
          };
          ee = le.from;
          let se = qe.toText((te ? Ye.line(ye++).text : Pe) + qe.lineBreak);
          return {
            changes: {
              from: le.from,
              insert: se
            },
            range: Me.q.cursor(Ne.from + se.length)
          }
        }))
      } else Ne = te ? qe.changeByRange((ee => {
        let Pe = Ye.line(ye++);
        return {
          changes: {
            from: ee.from,
            to: ee.to,
            insert: Pe.text
          },
          range: Me.q.cursor(ee.from + Pe.length)
        }
      })) : qe.replaceSelection(Ye);
      ee.dispatch(Ne, {
        userEvent: "input.paste",
        scrollIntoView: !0
      })
    }

    function FM(ee, Pe, Ne, qe) {
      if (1 == qe) return Me.q.cursor(Pe, Ne);
      if (2 == qe) return function(ee, Pe) {
        let Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          qe = ee.charCategorizer(Pe),
          ye = ee.doc.lineAt(Pe),
          Ye = Pe - ye.from;
        if (0 == ye.length) return Me.q.cursor(Pe);
        0 == Ye ? Ne = 1 : Ye == ye.length && (Ne = -1);
        let te = Ye,
          le = Ye;
        Ne < 0 ? te = (0, Me.fb)(ye.text, Ye, !1) : le = (0, Me.fb)(ye.text, Ye);
        let se = qe(ye.text.slice(te, le));
        for (; te > 0;) {
          let ee = (0, Me.fb)(ye.text, te, !1);
          if (qe(ye.text.slice(ee, te)) != se) break;
          te = ee
        }
        for (; le < ye.length;) {
          let ee = (0, Me.fb)(ye.text, le);
          if (qe(ye.text.slice(le, ee)) != se) break;
          le = ee
        }
        return Me.q.range(te + ye.from, le + ye.from)
      }(ee.state, Pe, Ne);
      {
        let qe = ee.docView.lineAt(Pe, Ne),
          ye = ee.state.doc.lineAt(qe ? qe.posAtEnd : Pe),
          Ye = qe ? qe.posAtStart : ye.from,
          te = qe ? qe.posAtEnd : ye.to;
        return te < ee.state.doc.length && te == ye.to && te++, Me.q.range(Ye, te)
      }
    }
    HM.scroll = ee => {
      ee.inputState.lastScrollTop = ee.scrollDOM.scrollTop, ee.inputState.lastScrollLeft = ee.scrollDOM.scrollLeft
    }, HM.wheel = HM.mousewheel = ee => {
      ee.inputState.lastWheelEvent = Date.now()
    }, uM.keydown = (ee, Pe) => (ee.inputState.setSelectionOrigin("select"), 27 == Pe.keyCode && 0 != ee.inputState.tabFocusMode && (ee.inputState.tabFocusMode = Date.now() + 2e3), !1), HM.touchstart = (ee, Pe) => {
      let Ne = ee.inputState,
        Me = Pe.targetTouches[0];
      Ne.lastTouchTime = Date.now(), Me && (Ne.lastTouchX = Me.clientX, Ne.lastTouchY = Me.clientY), Ne.setSelectionOrigin("select.pointer")
    }, HM.touchmove = ee => {
      ee.inputState.setSelectionOrigin("select.pointer")
    }, uM.mousedown = (ee, Pe) => {
      if (ee.observer.flush(), ee.inputState.lastTouchTime > Date.now() - 2e3) return !1;
      let Ne = null;
      for (let Me of ee.state.facet(vP))
        if (Ne = Me(ee, Pe), Ne) break;
      if (Ne || 0 != Pe.button || (Ne = function(ee, Pe) {
          let Ne = ee.posAndSideAtCoords({
              x: Pe.clientX,
              y: Pe.clientY
            }, !1),
            qe = zM(Pe),
            ye = ee.state.selection;
          return {
            update(ee) {
              ee.docChanged && (Ne.pos = ee.changes.mapPos(Ne.pos), ye = ye.map(ee.changes))
            },
            get(Pe, Ye, te) {
              let le, se = ee.posAndSideAtCoords({
                  x: Pe.clientX,
                  y: Pe.clientY
                }, !1),
                Qe = FM(ee, se.pos, se.assoc, qe);
              if (Ne.pos != se.pos && !Ye) {
                let Pe = FM(ee, Ne.pos, Ne.assoc, qe),
                  ye = Math.min(Pe.from, Qe.from),
                  Ye = Math.max(Pe.to, Qe.to);
                Qe = ye < Qe.from ? Me.q.range(ye, Ye, Qe.assoc) : Me.q.range(Ye, ye, Qe.assoc)
              }
              return Ye ? ye.replaceRange(ye.main.extend(Qe.from, Qe.to, Qe.assoc)) : te && 1 == qe && ye.FR.length > 1 && (le = function(ee, Pe) {
                for (let Ne = 0; Ne < ee.FR.length; Ne++) {
                  let {
                    from: qe,
                    to: ye
                  } = ee.FR[Ne];
                  if (qe <= Pe && ye >= Pe) return Me.q.create(ee.FR.slice(0, Ne).concat(ee.FR.slice(Ne + 1)), ee.mainIndex == Ne ? 0 : ee.mainIndex - (ee.mainIndex > Ne ? 1 : 0))
                }
                return null
              }(ye, se.pos)) ? le : te ? ye.addRange(Qe) : Me.q.create([Qe])
            }
          }
        }(ee, Pe)), Ne) {
        let Me = !ee.hasFocus;
        ee.inputState.startMouseSelection(new hM(ee, Pe, Ne, Me)), Me && ee.observer.ignore((() => {
          NP(ee.contentDOM);
          let Pe = ee.root.activeElement;
          Pe && !Pe.contains(ee.contentDOM) && Pe.blur()
        }));
        let qe = ee.inputState.mouseSelection;
        if (qe) return qe.start(Pe), !1 === qe.dragging
      } else ee.inputState.setSelectionOrigin("select.pointer");
      return !1
    };
    const SM = Ze.ie && Ze.ie_version <= 11;
    let ZM = null,
      jM = 0,
      KM = 0;

    function zM(ee) {
      if (!SM) return ee.detail;
      let Pe = ZM,
        Ne = KM;
      return ZM = ee, KM = Date.now(), jM = !Pe || Ne > Date.now() - 400 && Math.abs(Pe.clientX - ee.clientX) < 2 && Math.abs(Pe.clientY - ee.clientY) < 2 ? (jM + 1) % 3 : 1
    }

    function WM(ee, Pe, Ne, Me) {
      if (!(Ne = dM(ee.state, wP, Ne))) return;
      let qe = ee.posAtCoords({
          x: Pe.clientX,
          y: Pe.clientY
        }, !1),
        {
          draggedContent: ye
        } = ee.inputState,
        Ye = Me && ye && function(ee, Pe) {
          let Ne = ee.state.facet(JP);
          return Ne.length ? Ne[0](Pe) : Ze.mac ? !Pe.altKey : !Pe.ctrlKey
        }(ee, Pe) ? {
          from: ye.from,
          to: ye.to
        } : null,
        te = {
          from: qe,
          insert: Ne
        },
        le = ee.state.changes(Ye ? [Ye, te] : te);
      ee.focus(), ee.dispatch({
        changes: le,
        selection: {
          anchor: le.mapPos(qe, -1),
          head: le.mapPos(qe, 1)
        },
        userEvent: Ye ? "move.drop" : "input.drop"
      }), ee.inputState.draggedContent = null
    }
    uM.dragstart = (ee, Pe) => {
      let {
        selection: {
          main: Ne
        }
      } = ee.state;
      if (Pe.target.draggable) {
        let qe = ee.docView.tile.nearest(Pe.target);
        if (qe && qe.isWidget()) {
          let ee = qe.posAtStart,
            Pe = ee + qe.length;
          (ee >= Ne.to || Pe <= Ne.from) && (Ne = Me.q.range(ee, Pe))
        }
      }
      let {
        inputState: qe
      } = ee;
      return qe.mouseSelection && (qe.mouseSelection.dragging = !0), qe.draggedContent = Ne, Pe.dataTransfer && (Pe.dataTransfer.setData("Text", dM(ee.state, EP, ee.state.sliceDoc(Ne.from, Ne.to))), Pe.dataTransfer.effectAllowed = "copyMove"), !1
    }, uM.dragend = ee => (ee.inputState.draggedContent = null, !1), uM.drop = (ee, Pe) => {
      if (!Pe.dataTransfer) return !1;
      if (ee.state.readOnly) return !0;
      let Ne = Pe.dataTransfer.files;
      if (Ne && Ne.length) {
        let Me = Array(Ne.length),
          qe = 0,
          ye = () => {
            ++qe == Ne.length && WM(ee, Pe, Me.filter((ee => null != ee)).join(ee.state.lineBreak), !1)
          };
        for (let ee = 0; ee < Ne.length; ee++) {
          let Pe = new FileReader;
          Pe.onerror = ye, Pe.onload = () => {
            /[\x00-\x08\x0e-\x1f]{2}/.test(Pe.result) || (Me[ee] = Pe.result), ye()
          }, Pe.readAsText(Ne[ee])
        }
        return !0
      } {
        let Ne = Pe.dataTransfer.getData("Text");
        if (Ne) return WM(ee, Pe, Ne, !0), !0
      }
      return !1
    }, uM.paste = (ee, Pe) => {
      if (ee.state.readOnly) return !0;
      ee.observer.flush();
      let Ne = XM ? null : Pe.clipboardData;
      return Ne ? (VM(ee, Ne.getData("text/plain") || Ne.getData("text/uri-list")), !0) : (function(ee) {
        let Pe = ee.dom.parentNode;
        if (!Pe) return;
        let Ne = Pe.appendChild(document.createElement("textarea"));
        Ne.style.cssText = "position: fixed; left: -10000px; top: 10px", Ne.focus(), setTimeout((() => {
          ee.focus(), Ne.remove(), VM(ee, Ne.value)
        }), 50)
      }(ee), !1)
    };
    let kM = null;
    uM.copy = uM.cut = (ee, Pe) => {
      if (!ge(ee.contentDOM, ee.observer.selectionRange)) return !1;
      let {
        text: Ne,
        FR: Me,
        linewise: qe
      } = function(ee) {
        let Pe = [],
          Ne = [],
          Me = !1;
        for (let qe of ee.selection.FR) qe.empty || (Pe.push(ee.sliceDoc(qe.from, qe.to)), Ne.push(qe));
        if (!Pe.length) {
          let qe = -1;
          for (let {
              from: Me
            }
            of ee.selection.FR) {
            let ye = ee.doc.lineAt(Me);
            ye.number > qe && (Pe.push(ye.text), Ne.push({
              from: ye.from,
              to: Math.min(ee.doc.length, ye.to + 1)
            })), qe = ye.number
          }
          Me = !0
        }
        return {
          text: dM(ee, EP, Pe.join(ee.lineBreak)),
          FR: Ne,
          linewise: Me
        }
      }(ee.state);
      if (!Ne && !qe) return !1;
      kM = qe ? Ne : null, "cut" != Pe.type || ee.state.readOnly || ee.dispatch({
        changes: Me,
        scrollIntoView: !0,
        userEvent: "delete.cut"
      });
      let ye = XM ? null : Pe.clipboardData;
      return ye ? (ye.clearData(), ye.setData("text/plain", Ne), !0) : (function(ee, Pe) {
        let Ne = ee.dom.parentNode;
        if (!Ne) return;
        let Me = Ne.appendChild(document.createElement("textarea"));
        Me.style.cssText = "position: fixed; left: -10000px; top: 10px", Me.value = Pe, Me.focus(), Me.selectionEnd = Pe.length, Me.selectionStart = 0, setTimeout((() => {
          Me.remove(), ee.focus()
        }), 50)
      }(ee, Ne), !1)
    };
    const DM = Me.e.define();

    function JM(ee, Pe) {
      let Ne = [];
      for (let Me of ee.facet(UP)) {
        let qe = Me(ee, Pe);
        qe && Ne.push(qe)
      }
      return Ne.length ? ee.update({
        effects: Ne,
        annotations: DM.of(!0)
      }) : null
    }

    function vM(ee) {
      setTimeout((() => {
        let Pe = ee.hasFocus;
        if (Pe != ee.inputState.notifiedFocused) {
          let Ne = JM(ee.state, Pe);
          Ne ? ee.dispatch(Ne) : ee.update([])
        }
      }), 10)
    }
    HM.focus = ee => {
      ee.inputState.lastFocusTime = Date.now(), ee.scrollDOM.scrollTop || !ee.inputState.lastScrollTop && !ee.inputState.lastScrollLeft || (ee.scrollDOM.scrollTop = ee.inputState.lastScrollTop, ee.scrollDOM.scrollLeft = ee.inputState.lastScrollLeft), vM(ee)
    }, HM.blur = ee => {
      ee.observer.clearSelectionRange(), vM(ee)
    }, HM.compositionstart = HM.compositionupdate = ee => {
      ee.observer.editContext || (null == ee.inputState.compositionFirstChange && (ee.inputState.compositionFirstChange = !0), ee.inputState.composing < 0 && (ee.inputState.composing = 0))
    }, HM.compositionend = ee => {
      ee.observer.editContext || (ee.inputState.composing = -1, ee.inputState.compositionEndedAt = Date.now(), ee.inputState.compositionPendingKey = !0, ee.inputState.compositionPendingChange = ee.observer.pendingRecords().length > 0, ee.inputState.compositionFirstChange = null, Ze.chrome && Ze.android ? ee.observer.flushSoon() : ee.inputState.compositionPendingChange ? Promise.resolve().then((() => ee.observer.flush())) : setTimeout((() => {
        ee.inputState.composing < 0 && ee.docView.hasComposition && ee.update([])
      }), 50))
    }, HM.contextmenu = ee => {
      ee.inputState.lastContextMenu = Date.now()
    }, uM.beforeinput = (ee, Pe) => {
      var Ne, Me;
      if ("insertText" != Pe.inputType && "insertCompositionText" != Pe.inputType || (ee.inputState.insertingText = Pe.data, ee.inputState.insertingTextAt = Date.now()), "insertReplacementText" == Pe.inputType && ee.observer.editContext) {
        let Me = null === (Ne = Pe.dataTransfer) || void 0 === Ne ? void 0 : Ne.getData("text/plain"),
          qe = Pe.getTargetRanges();
        if (Me && qe.length) {
          let Pe = qe[0],
            Ne = ee.posAtDOM(Pe.startContainer, Pe.startOffset),
            ye = ee.posAtDOM(Pe.endContainer, Pe.endOffset);
          return yM(ee, {
            from: Ne,
            to: ye,
            insert: ee.state.toText(Me)
          }, null), !0
        }
      }
      let qe;
      if (Ze.chrome && Ze.android && (qe = xM.find((ee => ee.inputType == Pe.inputType))) && (ee.observer.delayAndroidKey(qe.key, qe.keyCode), "Backspace" == qe.key || "Delete" == qe.key)) {
        let Pe = (null === (Me = window.visualViewport) || void 0 === Me ? void 0 : Me.height) || 0;
        setTimeout((() => {
          var Ne;
          ((null === (Ne = window.visualViewport) || void 0 === Ne ? void 0 : Ne.height) || 0) > Pe + 10 && ee.hasFocus && (ee.contentDOM.blur(), ee.focus())
        }), 100)
      }
      return Ze.ios && "deleteContentForward" == Pe.inputType && ee.observer.flushSoon(), Ze.safari && "insertText" == Pe.inputType && ee.inputState.composing >= 0 && setTimeout((() => HM.compositionend(ee, Pe)), 20), !1
    };
    const pM = new Set;
    const AM = ["pre-wrap", "normal", "pre-line", "break-spaces"];
    let nM = !1;

    function UM() {
      nM = !1
    }
    class wM {
      constructor(ee) {
        this.lineWrapping = ee, this.doc = Me.Q.empty, this.heightSamples = {}, this.lineHeight = 14, this.charWidth = 7, this.textHeight = 14, this.lineLength = 30
      }
      heightForGap(ee, Pe) {
        let Ne = this.doc.lineAt(Pe).number - this.doc.lineAt(ee).number + 1;
        return this.lineWrapping && (Ne += Math.max(0, Math.ceil((Pe - ee - Ne * this.lineLength * .5) / this.lineLength))), this.lineHeight * Ne
      }
      heightForLine(ee) {
        if (!this.lineWrapping) return this.lineHeight;
        return (1 + Math.max(0, Math.ceil((ee - this.lineLength) / Math.max(1, this.lineLength - 5)))) * this.lineHeight
      }
      setDoc(ee) {
        return this.doc = ee, this
      }
      mustRefreshForWrapping(ee) {
        return AM.indexOf(ee) > -1 != this.lineWrapping
      }
      mustRefreshForHeights(ee) {
        let Pe = !1;
        for (let Ne = 0; Ne < ee.length; Ne++) {
          let Me = ee[Ne];
          Me < 0 ? Ne++ : this.heightSamples[Math.floor(10 * Me)] || (Pe = !0, this.heightSamples[Math.floor(10 * Me)] = !0)
        }
        return Pe
      }
      refresh(ee, Pe, Ne, Me, qe, ye) {
        let Ye = AM.indexOf(ee) > -1,
          te = Math.abs(Pe - this.lineHeight) > .3 || this.lineWrapping != Ye || Math.abs(Ne - this.charWidth) > .1;
        if (this.lineWrapping = Ye, this.lineHeight = Pe, this.charWidth = Ne, this.textHeight = Me, this.lineLength = qe, te) {
          this.heightSamples = {};
          for (let ee = 0; ee < ye.length; ee++) {
            let Pe = ye[ee];
            Pe < 0 ? ee++ : this.heightSamples[Math.floor(10 * Pe)] = !0
          }
        }
        return te
      }
    }
    class EM {
      constructor(ee, Pe) {
        this.from = ee, this.heights = Pe, this.index = 0
      }
      get more() {
        return this.index < this.heights.length
      }
    }
    class TM {
      constructor(ee, Pe, Ne, Me, qe) {
        this.from = ee, this.length = Pe, this.top = Ne, this.height = Me, this._content = qe
      }
      get type() {
        return "number" == typeof this._content ? Je.Text : Array.isArray(this._content) ? this._content : this._content.type
      }
      get to() {
        return this.from + this.length
      }
      get bottom() {
        return this.top + this.height
      }
      get widget() {
        return this._content instanceof ne ? this._content.widget : null
      }
      get widgetLineBreaks() {
        return "number" == typeof this._content ? this._content : 0
      }
      join(ee) {
        let Pe = (Array.isArray(this._content) ? this._content : [this]).concat(Array.isArray(ee._content) ? ee._content : [ee]);
        return new TM(this.from, this.length + ee.length, this.top, this.height + ee.height, Pe)
      }
    }
    var oM = function(ee) {
      return ee[ee.ByPos = 0] = "ByPos", ee[ee.ByHeight = 1] = "ByHeight", ee[ee.ByPosNoHeight = 2] = "ByPosNoHeight", ee
    }(oM || (oM = {}));
    const gM = .001;
    class GM {
      constructor(ee, Pe) {
        let Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2;
        this.length = ee, this.height = Pe, this.flags = Ne
      }
      get outdated() {
        return (2 & this.flags) > 0
      }
      set outdated(ee) {
        this.flags = (ee ? 2 : 0) | -3 & this.flags
      }
      setHeight(ee) {
        this.height != ee && (Math.abs(this.height - ee) > gM && (nM = !0), this.height = ee)
      }
      replace(ee, Pe, Ne) {
        return GM.of(Ne)
      }
      decomposeLeft(ee, Pe) {
        Pe.push(this)
      }
      decomposeRight(ee, Pe) {
        Pe.push(this)
      }
      applyChanges(ee, Pe, Ne, Me) {
        let qe = this,
          ye = Ne.doc;
        for (let Ye = Me.length - 1; Ye >= 0; Ye--) {
          let {
            fromA: te,
            toA: le,
            fromB: se,
            toB: Qe
          } = Me[Ye], xe = qe.lineAt(te, oM.ByPosNoHeight, Ne.setDoc(Pe), 0, 0), Re = xe.to >= le ? xe : qe.lineAt(le, oM.ByPosNoHeight, Ne, 0, 0);
          for (Qe += Re.to - le, le = Re.to; Ye > 0 && xe.from <= Me[Ye - 1].toA;) te = Me[Ye - 1].fromA, se = Me[Ye - 1].fromB, Ye--, te < xe.from && (xe = qe.lineAt(te, oM.ByPosNoHeight, Ne, 0, 0));
          se += xe.from - te, te = xe.from;
          let Le = cM.build(Ne.setDoc(ye), ee, se, Qe);
          qe = rM(qe, qe.replace(te, le, Le))
        }
        return qe.updateHeight(Ne, 0)
      }
      static empty() {
        return new fM(0, 0, 0)
      }
      static of (ee) {
        if (1 == ee.length) return ee[0];
        let Pe = 0,
          Ne = ee.length,
          Me = 0,
          qe = 0;
        for (;;)
          if (Pe == Ne)
            if (Me > 2 * qe) {
              let qe = ee[Pe - 1];
              qe.break ? ee.splice(--Pe, 1, qe.left, null, qe.right) : ee.splice(--Pe, 1, qe.left, qe.right), Ne += 1 + qe.break, Me -= qe.size
            } else {
              if (!(qe > 2 * Me)) break;
              {
                let Pe = ee[Ne];
                Pe.break ? ee.splice(Ne, 1, Pe.left, null, Pe.right) : ee.splice(Ne, 1, Pe.left, Pe.right), Ne += 2 + Pe.break, qe -= Pe.size
              }
            }
        else if (Me < qe) {
          let Ne = ee[Pe++];
          Ne && (Me += Ne.size)
        } else {
          let Pe = ee[--Ne];
          Pe && (qe += Pe.size)
        }
        let ye = 0;
        return null == ee[Pe - 1] ? (ye = 1, Pe--) : null == ee[Pe] && (ye = 1, Ne++), new iM(GM.of(ee.slice(0, Pe)), ye, GM.of(ee.slice(Ne)))
      }
    }

    function rM(ee, Pe) {
      return ee == Pe ? ee : (ee.constructor != Pe.constructor && (nM = !0), Pe)
    }
    GM.prototype.size = 1;
    const BM = ve.replace({});
    class CM extends GM {
      constructor(ee, Pe, Ne) {
        super(ee, Pe), this.deco = Ne, this.spaceAbove = 0
      }
      mainBlock(ee, Pe) {
        return new TM(Pe, this.length, ee + this.spaceAbove, this.height - this.spaceAbove, this.deco || 0)
      }
      blockAt(ee, Pe, Ne, Me) {
        return this.spaceAbove && ee < Ne + this.spaceAbove ? new TM(Me, 0, Ne, this.spaceAbove, BM) : this.mainBlock(Ne, Me)
      }
      lineAt(ee, Pe, Ne, Me, qe) {
        let ye = this.mainBlock(Me, qe);
        return this.spaceAbove ? this.blockAt(0, Ne, Me, qe).join(ye) : ye
      }
      forEachLine(ee, Pe, Ne, Me, qe, ye) {
        ee <= qe + this.length && Pe >= qe && ye(this.lineAt(0, oM.ByPos, Ne, Me, qe))
      }
      setMeasuredHeight(ee) {
        let Pe = ee.heights[ee.index++];
        Pe < 0 ? (this.spaceAbove = -Pe, Pe = ee.heights[ee.index++]) : this.spaceAbove = 0, this.setHeight(Pe)
      }
      updateHeight(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Ne = arguments.length > 3 ? arguments[3] : void 0;
        return Ne && Ne.from <= Pe && Ne.more && this.setMeasuredHeight(Ne), this.outdated = !1, this
      }
      toString() {
        return `block(${this.length})`
      }
    }
    class fM extends CM {
      constructor(ee, Pe, Ne) {
        super(ee, Pe, null), this.collapsed = 0, this.widgetHeight = 0, this.breaks = 0, this.spaceAbove = Ne
      }
      mainBlock(ee, Pe) {
        return new TM(Pe, this.length, ee + this.spaceAbove, this.height - this.spaceAbove, this.breaks)
      }
      replace(ee, Pe, Ne) {
        let Me = Ne[0];
        return 1 == Ne.length && (Me instanceof fM || Me instanceof IM && 4 & Me.flags) && Math.abs(this.length - Me.length) < 10 ? (Me instanceof IM ? Me = new fM(Me.length, this.height, this.spaceAbove) : Me.height = this.height, this.outdated || (Me.outdated = !1), Me) : GM.of(Ne)
      }
      updateHeight(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Ne = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          Me = arguments.length > 3 ? arguments[3] : void 0;
        return Me && Me.from <= Pe && Me.more ? this.setMeasuredHeight(Me) : (Ne || this.outdated) && (this.spaceAbove = 0, this.setHeight(Math.max(this.widgetHeight, ee.heightForLine(this.length - this.collapsed)) + this.breaks * ee.lineHeight)), this.outdated = !1, this
      }
      toString() {
        return `line(${this.length}${this.collapsed?-this.collapsed:""}${this.widgetHeight?":"+this.widgetHeight:""})`
      }
    }
    class IM extends GM {
      constructor(ee) {
        super(ee, 0)
      }
      heightMetrics(ee, Pe) {
        let Ne, Me = ee.doc.lineAt(Pe).number,
          qe = ee.doc.lineAt(Pe + this.length).number,
          ye = qe - Me + 1,
          Ye = 0;
        if (ee.lineWrapping) {
          let Pe = Math.min(this.height, ee.lineHeight * ye);
          Ne = Pe / ye, this.length > ye + 1 && (Ye = (this.height - Pe) / (this.length - ye - 1))
        } else Ne = this.height / ye;
        return {
          firstLine: Me,
          lastLine: qe,
          perLine: Ne,
          perChar: Ye
        }
      }
      blockAt(ee, Pe, Ne, Me) {
        let {
          firstLine: qe,
          lastLine: ye,
          perLine: Ye,
          perChar: te
        } = this.heightMetrics(Pe, Me);
        if (Pe.lineWrapping) {
          let qe = Me + (ee < Pe.lineHeight ? 0 : Math.round(Math.max(0, Math.min(1, (ee - Ne) / this.height)) * this.length)),
            ye = Pe.doc.lineAt(qe),
            le = Ye + ye.length * te,
            se = Math.max(Ne, ee - le / 2);
          return new TM(ye.from, ye.length, se, le, 0)
        } {
          let Me = Math.max(0, Math.min(ye - qe, Math.floor((ee - Ne) / Ye))),
            {
              from: te,
              length: le
            } = Pe.doc.line(qe + Me);
          return new TM(te, le, Ne + Ye * Me, Ye, 0)
        }
      }
      lineAt(ee, Pe, Ne, Me, qe) {
        if (Pe == oM.ByHeight) return this.blockAt(ee, Ne, Me, qe);
        if (Pe == oM.ByPosNoHeight) {
          let {
            from: Pe,
            to: Me
          } = Ne.doc.lineAt(ee);
          return new TM(Pe, Me - Pe, 0, 0, 0)
        }
        let {
          firstLine: ye,
          perLine: Ye,
          perChar: te
        } = this.heightMetrics(Ne, qe), le = Ne.doc.lineAt(ee), se = Ye + le.length * te, Qe = le.number - ye, xe = Me + Ye * Qe + te * (le.from - qe - Qe);
        return new TM(le.from, le.length, Math.max(Me, Math.min(xe, Me + this.height - se)), se, 0)
      }
      forEachLine(ee, Pe, Ne, Me, qe, ye) {
        ee = Math.max(ee, qe), Pe = Math.min(Pe, qe + this.length);
        let {
          firstLine: Ye,
          perLine: te,
          perChar: le
        } = this.heightMetrics(Ne, qe);
        for (let se = ee, Qe = Me; se <= Pe;) {
          let Pe = Ne.doc.lineAt(se);
          if (se == ee) {
            let Ne = Pe.number - Ye;
            Qe += te * Ne + le * (ee - qe - Ne)
          }
          let Me = te + le * Pe.length;
          ye(new TM(Pe.from, Pe.length, Qe, Me, 0)), Qe += Me, se = Pe.to + 1
        }
      }
      replace(ee, Pe, Ne) {
        let Me = this.length - Pe;
        if (Me > 0) {
          let ee = Ne[Ne.length - 1];
          ee instanceof IM ? Ne[Ne.length - 1] = new IM(ee.length + Me) : Ne.push(null, new IM(Me - 1))
        }
        if (ee > 0) {
          let Pe = Ne[0];
          Pe instanceof IM ? Ne[0] = new IM(ee + Pe.length) : Ne.unshift(new IM(ee - 1), null)
        }
        return GM.of(Ne)
      }
      decomposeLeft(ee, Pe) {
        Pe.push(new IM(ee - 1), null)
      }
      decomposeRight(ee, Pe) {
        Pe.push(null, new IM(this.length - ee - 1))
      }
      updateHeight(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Ne = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          Me = arguments.length > 3 ? arguments[3] : void 0,
          qe = Pe + this.length;
        if (Me && Me.from <= Pe + this.length && Me.more) {
          let Ne = [],
            ye = Math.max(Pe, Me.from),
            Ye = -1;
          for (Me.from > Pe && Ne.push(new IM(Me.from - Pe - 1).updateHeight(ee, Pe)); ye <= qe && Me.more;) {
            let Pe = ee.doc.lineAt(ye).length;
            Ne.length && Ne.push(null);
            let qe = Me.heights[Me.index++],
              te = 0;
            qe < 0 && (te = -qe, qe = Me.heights[Me.index++]), -1 == Ye ? Ye = qe : Math.abs(qe - Ye) >= gM && (Ye = -2);
            let le = new fM(Pe, qe, te);
            le.outdated = !1, Ne.push(le), ye += Pe + 1
          }
          ye <= qe && Ne.push(null, new IM(qe - ye).updateHeight(ee, ye));
          let te = GM.of(Ne);
          return (Ye < 0 || Math.abs(te.height - this.height) >= gM || Math.abs(Ye - this.heightMetrics(ee, Pe).perLine) >= gM) && (nM = !0), rM(this, te)
        }
        return (Ne || this.outdated) && (this.setHeight(ee.heightForGap(Pe, Pe + this.length)), this.outdated = !1), this
      }
      toString() {
        return `gap(${this.length})`
      }
    }
    class iM extends GM {
      constructor(ee, Pe, Ne) {
        super(ee.length + Pe + Ne.length, ee.height + Ne.height, Pe | (ee.outdated || Ne.outdated ? 2 : 0)), this.left = ee, this.right = Ne, this.size = ee.size + Ne.size
      }
      get break() {
        return 1 & this.flags
      }
      blockAt(ee, Pe, Ne, Me) {
        let qe = Ne + this.left.height;
        return ee < qe ? this.left.blockAt(ee, Pe, Ne, Me) : this.right.blockAt(ee, Pe, qe, Me + this.left.length + this.break)
      }
      lineAt(ee, Pe, Ne, Me, qe) {
        let ye = Me + this.left.height,
          Ye = qe + this.left.length + this.break,
          te = Pe == oM.ByHeight ? ee < ye : ee < Ye,
          le = te ? this.left.lineAt(ee, Pe, Ne, Me, qe) : this.right.lineAt(ee, Pe, Ne, ye, Ye);
        if (this.break || (te ? le.to < Ye : le.from > Ye)) return le;
        let se = Pe == oM.ByPosNoHeight ? oM.ByPosNoHeight : oM.ByPos;
        return te ? le.join(this.right.lineAt(Ye, se, Ne, ye, Ye)) : this.left.lineAt(Ye, se, Ne, Me, qe).join(le)
      }
      forEachLine(ee, Pe, Ne, Me, qe, ye) {
        let Ye = Me + this.left.height,
          te = qe + this.left.length + this.break;
        if (this.break) ee < te && this.left.forEachLine(ee, Pe, Ne, Me, qe, ye), Pe >= te && this.right.forEachLine(ee, Pe, Ne, Ye, te, ye);
        else {
          let le = this.lineAt(te, oM.ByPos, Ne, Me, qe);
          ee < le.from && this.left.forEachLine(ee, le.from - 1, Ne, Me, qe, ye), le.to >= ee && le.from <= Pe && ye(le), Pe > le.to && this.right.forEachLine(le.to + 1, Pe, Ne, Ye, te, ye)
        }
      }
      replace(ee, Pe, Ne) {
        let Me = this.left.length + this.break;
        if (Pe < Me) return this.balanced(this.left.replace(ee, Pe, Ne), this.right);
        if (ee > this.left.length) return this.balanced(this.left, this.right.replace(ee - Me, Pe - Me, Ne));
        let qe = [];
        ee > 0 && this.decomposeLeft(ee, qe);
        let ye = qe.length;
        for (let Ye of Ne) qe.push(Ye);
        if (ee > 0 && OM(qe, ye - 1), Pe < this.length) {
          let ee = qe.length;
          this.decomposeRight(Pe, qe), OM(qe, ee)
        }
        return GM.of(qe)
      }
      decomposeLeft(ee, Pe) {
        let Ne = this.left.length;
        if (ee <= Ne) return this.left.decomposeLeft(ee, Pe);
        Pe.push(this.left), this.break && (Ne++, ee >= Ne && Pe.push(null)), ee > Ne && this.right.decomposeLeft(ee - Ne, Pe)
      }
      decomposeRight(ee, Pe) {
        let Ne = this.left.length,
          Me = Ne + this.break;
        if (ee >= Me) return this.right.decomposeRight(ee - Me, Pe);
        ee < Ne && this.left.decomposeRight(ee, Pe), this.break && ee < Me && Pe.push(null), Pe.push(this.right)
      }
      balanced(ee, Pe) {
        return ee.size > 2 * Pe.size || Pe.size > 2 * ee.size ? GM.of(this.break ? [ee, null, Pe] : [ee, Pe]) : (this.left = rM(this.left, ee), this.right = rM(this.right, Pe), this.setHeight(ee.height + Pe.height), this.outdated = ee.outdated || Pe.outdated, this.size = ee.size + Pe.size, this.length = ee.length + this.break+Pe.length, this)
      }
      updateHeight(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Ne = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          Me = arguments.length > 3 ? arguments[3] : void 0,
          {
            left: qe,
            right: ye
          } = this,
          Ye = Pe + qe.length + this.break,
          te = null;
        return Me && Me.from <= Pe + qe.length && Me.more ? te = qe = qe.updateHeight(ee, Pe, Ne, Me) : qe.updateHeight(ee, Pe, Ne), Me && Me.from <= Ye + ye.length && Me.more ? te = ye = ye.updateHeight(ee, Ye, Ne, Me) : ye.updateHeight(ee, Ye, Ne), te ? this.balanced(qe, ye) : (this.height = this.left.height + this.right.height, this.outdated = !1, this)
      }
      toString() {
        return this.left + (this.break ? " " : "-") + this.right
      }
    }

    function OM(ee, Pe) {
      let Ne, Me;
      null == ee[Pe] && (Ne = ee[Pe - 1]) instanceof IM && (Me = ee[Pe + 1]) instanceof IM && ee.splice(Pe - 1, 3, new IM(Ne.length + 1 + Me.length))
    }
    class cM {
      constructor(ee, Pe) {
        this.pos = ee, this.oracle = Pe, this.nodes = [], this.lineStart = -1, this.lineEnd = -1, this.covering = null, this.writtenTo = ee
      }
      get isCovered() {
        return this.covering && this.nodes[this.nodes.length - 1] == this.covering
      }
      span(ee, Pe) {
        if (this.lineStart > -1) {
          let ee = Math.min(Pe, this.lineEnd),
            Ne = this.nodes[this.nodes.length - 1];
          Ne instanceof fM ? Ne.length += ee - this.pos : (ee > this.pos || !this.isCovered) && this.nodes.push(new fM(ee - this.pos, -1, 0)), this.writtenTo = ee, Pe > ee && (this.nodes.push(null), this.writtenTo++, this.lineStart = -1)
        }
        this.pos = Pe
      }
      point(ee, Pe, Ne) {
        if (ee < Pe || Ne.heightRelevant) {
          let Me = Ne.widget ? Ne.widget.estimatedHeight : 0,
            qe = Ne.widget ? Ne.widget.lineBreaks : 0;
          Me < 0 && (Me = this.oracle.lineHeight);
          let ye = Pe - ee;
          Ne.block ? this.wqe(new CM(ye, Me, Ne)) : (ye || qe || Me >= 5) && this.addLineDeco(Me, qe, ye)
        } else Pe > ee && this.span(ee, Pe);
        this.lineEnd > -1 && this.lineEnd < this.pos && (this.lineEnd = this.oracle.doc.lineAt(this.pos).to)
      }
      enterLine() {
        if (this.lineStart > -1) return;
        let {
          from: ee,
          to: Pe
        } = this.oracle.doc.lineAt(this.pos);
        this.lineStart = ee, this.lineEnd = Pe, this.writtenTo < ee && ((this.writtenTo < ee - 1 || null == this.nodes[this.nodes.length - 1]) && this.nodes.push(this.blankContent(this.writtenTo, ee - 1)), this.nodes.push(null)), this.pos > ee && this.nodes.push(new fM(this.pos - ee, -1, 0)), this.writtenTo = this.pos
      }
      blankContent(ee, Pe) {
        let Ne = new IM(Pe - ee);
        return this.oracle.doc.lineAt(ee).to == Pe && (Ne.flags |= 4), Ne
      }
      ensureLine() {
        this.enterLine();
        let ee = this.nodes.length ? this.nodes[this.nodes.length - 1] : null;
        if (ee instanceof fM) return ee;
        let Pe = new fM(0, -1, 0);
        return this.nodes.push(Pe), Pe
      }
      wqe(ee) {
        this.enterLine();
        let Pe = ee.deco;
        Pe && Pe.startSide > 0 && !this.isCovered && this.ensureLine(), this.nodes.push(ee), this.writtenTo = this.pos = this.pos + ee.length, Pe && Pe.endSide > 0 && (this.covering = ee)
      }
      addLineDeco(ee, Pe, Ne) {
        let Me = this.ensureLine();
        Me.length += Ne, Me.collapsed += Ne, Me.widgetHeight = Math.max(Me.widgetHeight, ee), Me.breaks += Pe, this.writtenTo = this.pos = this.pos + Ne
      }
      finish(ee) {
        let Pe = 0 == this.nodes.length ? null : this.nodes[this.nodes.length - 1];
        !(this.lineStart > -1) || Pe instanceof fM || this.isCovered ? (this.writtenTo < this.pos || null == Pe) && this.nodes.push(this.blankContent(this.writtenTo, this.pos)) : this.nodes.push(new fM(0, -1, 0));
        let Ne = ee;
        for (let Me of this.nodes) Me instanceof fM && Me.updateHeight(this.oracle, Ne), Ne += Me ? Me.length : 1;
        return this.nodes
      }
      static build(ee, Pe, Ne, qe) {
        let ye = new cM(Ne, ee);
        return Me.H.spans(Pe, Ne, qe, ye, 0), ye.finish(Ne)
      }
    }
    class aM {
      constructor() {
        this.changes = []
      }
      compareRange() {}
      comparePoint(ee, Pe, Ne, Me) {
        (ee < Pe || Ne && Ne.heightRelevant || Me && Me.heightRelevant) && we(ee, Pe, this.changes, 5)
      }
    }

    function bM(ee, Pe) {
      let Ne = ee.getBoundingClientRect(),
        Me = ee.ownerDocument,
        qe = Me.defaultView || window,
        ye = Math.max(0, Ne.left),
        Ye = Math.min(qe.innerWidth, Ne.right),
        te = Math.max(0, Ne.top),
        le = Math.min(qe.innerHeight, Ne.bottom);
      for (let se = ee.parentNode; se && se != Me.body;)
        if (1 == se.nodeType) {
          let Pe = se,
            Ne = window.getComputedStyle(Pe);
          if ((Pe.scrollHeight > Pe.clientHeight || Pe.scrollWidth > Pe.clientWidth) && "visible" != Ne.overflow) {
            let Ne = Pe.getBoundingClientRect();
            ye = Math.max(ye, Ne.left), Ye = Math.min(Ye, Ne.right), te = Math.max(te, Ne.top), le = Math.min(se == ee.parentNode ? qe.innerHeight : le, Ne.bottom)
          }
          se = "absolute" == Ne.position || "fixed" == Ne.position ? Pe.offsetParent : Pe.parentNode
        } else {
          if (11 != se.nodeType) break;
          se = se.host
        } return {
        left: ye - Ne.left,
        right: Math.max(ye, Ye) - Ne.left,
        top: te - (Ne.top + Pe),
        bottom: Math.max(te, le) - (Ne.top + Pe)
      }
    }

    function eq(ee, Pe) {
      let Ne = ee.getBoundingClientRect();
      return {
        left: 0,
        right: Ne.right - Ne.left,
        top: Pe,
        bottom: Ne.bottom - (Ne.top + Pe)
      }
    }
    class Pq {
      constructor(ee, Pe, Ne, Me) {
        this.from = ee, this.to = Pe, this.size = Ne, this.displaySize = Me
      }
      static same(ee, Pe) {
        if (ee.length != Pe.length) return !1;
        for (let Ne = 0; Ne < ee.length; Ne++) {
          let Me = ee[Ne],
            qe = Pe[Ne];
          if (Me.from != qe.from || Me.to != qe.to || Me.size != qe.size) return !1
        }
        return !0
      }
      draw(ee, Pe) {
        return ve.replace({
          widget: new Nq(this.displaySize * (Pe ? ee.scaleY : ee.scaleX), Pe)
        }).range(this.from, this.to)
      }
    }
    class Nq extends De {
      constructor(ee, Pe) {
        super(), this.size = ee, this.vertical = Pe
      }
      eq(ee) {
        return ee.size == this.size && ee.vertical == this.vertical
      }
      toDOM() {
        let ee = document.createElement("div");
        return this.vertical ? ee.style.height = this.size + "px" : (ee.style.width = this.size + "px", ee.style.height = "2px", ee.style.display = "inline-block"), ee
      }
      get estimatedHeight() {
        return this.vertical ? this.size : -1
      }
    }
    class Mq {
      constructor(ee, Pe) {
        this.view = ee, this.state = Pe, this.pixelViewport = {
          left: 0,
          right: window.innerWidth,
          top: 0,
          bottom: 0
        }, this.inView = !0, this.paddingTop = 0, this.paddingBottom = 0, this.contentDOMWidth = 0, this.contentDOMHeight = 0, this.editorHeight = 0, this.editorWidth = 0, this.scaleX = 1, this.scaleY = 1, this.scrollOffset = 0, this.scrolledToBottom = !1, this.scrollAnchorPos = 0, this.scrollAnchorHeight = -1, this.scaler = tq, this.scrollTarget = null, this.printing = !1, this.mustMeasureContent = !0, this.defaultTextDirection = sP.LTR, this.pNe = [], this.mustEnforceCursorAssoc = !1;
        let Ne = Pe.facet(bP).some((ee => "function" != typeof ee && "cm-lineWrapping" == ee.class));
        this.heightOracle = new wM(Ne), this.stateDeco = lq(Pe), this.heightMap = GM.empty().applyChanges(this.stateDeco, Me.Q.empty, this.heightOracle.setDoc(Pe.doc), [new sN(0, 0, 0, Pe.doc.length)]);
        for (let Me = 0; Me < 2 && (this.viewport = this.getViewport(0, null), this.updateForViewport()); Me++);
        this.updateViewportLines(), this.lineGaps = this.ensureLineGaps([]), this.lineGapDeco = ve.set(this.lineGaps.map((ee => ee.draw(this, !1)))), this.scrollParent = ee.scrollDOM, this.computeVisibleRanges()
      }
      updateForViewport() {
        let ee = [this.viewport],
          {
            main: Pe
          } = this.state.selection;
        for (let Ne = 0; Ne <= 1; Ne++) {
          let Me = Ne ? Pe.head : Pe.anchor;
          if (!ee.some((ee => {
              let {
                from: Pe,
                to: Ne
              } = ee;
              return Me >= Pe && Me <= Ne
            }))) {
            let {
              from: Pe,
              to: Ne
            } = this.lineBlockAt(Me);
            ee.push(new qq(Pe, Ne))
          }
        }
        return this.viewports = ee.sort(((ee, Pe) => ee.from - Pe.from)), this.updateScaler()
      }
      updateScaler() {
        let ee = this.scaler;
        return this.scaler = this.heightMap.height <= 7e6 ? tq : new sq(this.heightOracle, this.heightMap, this.viewports), ee.eq(this.scaler) ? 0 : 2
      }
      updateViewportLines() {
        this.viewportLines = [], this.heightMap.forEachLine(this.viewport.from, this.viewport.to, this.heightOracle.setDoc(this.state.doc), 0, 0, (ee => {
          this.viewportLines.push(Qq(ee, this.scaler))
        }))
      }
      update(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.state = ee.state;
        let Ne = this.stateDeco;
        this.stateDeco = lq(this.state);
        let qe = ee.changedRanges,
          ye = sN.extendWithRanges(qe, function(ee, Pe, Ne) {
            let qe = new aM;
            return Me.H.compare(ee, Pe, Ne, qe, 0), qe.changes
          }(Ne, this.stateDeco, ee ? ee.changes : Me.ChangeSet.empty(this.state.doc.length))),
          Ye = this.heightMap.height,
          te = this.scrolledToBottom ? null : this.scrollAnchorAt(this.scrollOffset);
        UM(), this.heightMap = this.heightMap.applyChanges(this.stateDeco, ee.startState.doc, this.heightOracle.setDoc(this.state.doc), ye), (this.heightMap.height != Ye || nM) && (ee.flags |= 2), te ? (this.scrollAnchorPos = ee.changes.mapPos(te.from, -1), this.scrollAnchorHeight = te.top) : (this.scrollAnchorPos = -1, this.scrollAnchorHeight = Ye);
        let le = ye.length ? this.mapViewport(this.viewport, ee.changes) : this.viewport;
        (Pe && (Pe.range.head < le.from || Pe.range.head > le.to) || !this.viewportIsAppropriate(le)) && (le = this.getViewport(0, Pe));
        let se = le.from != this.viewport.from || le.to != this.viewport.to;
        this.viewport = le, ee.flags |= this.updateForViewport(), (se || !ee.changes.empty || 2 & ee.flags) && this.updateViewportLines(), (this.lineGaps.length || this.viewport.to - this.viewport.from > 4e3) && this.updateLineGaps(this.ensureLineGaps(this.mapLineGaps(this.lineGaps, ee.changes))), ee.flags |= this.computeVisibleRanges(ee.changes), Pe && (this.scrollTarget = Pe), !this.mustEnforceCursorAssoc && (ee.selectionSet || ee.focusChanged) && ee.view.lineWrapping && ee.state.selection.main.empty && ee.state.selection.main.assoc && !ee.state.facet(oP) && (this.mustEnforceCursorAssoc = !0)
      }
      measure() {
        let {
          view: ee
        } = this, Pe = ee.contentDOM, Ne = window.getComputedStyle(Pe), qe = this.heightOracle, ye = Ne.whiteSpace;
        this.defaultTextDirection = "rtl" == Ne.direction ? sP.RTL : sP.LTR;
        let Ye = this.heightOracle.mustRefreshForWrapping(ye) || "refresh" === this.mustMeasureContent,
          te = Pe.getBoundingClientRect(),
          le = Ye || this.mustMeasureContent || this.contentDOMHeight != te.height;
        this.contentDOMHeight = te.height, this.mustMeasureContent = !1;
        let se = 0,
          Qe = 0;
        if (te.width && te.height) {
          let {
            scaleX: ee,
            scaleY: Ne
          } = ce(Pe, te);
          (ee > .005 && Math.abs(this.scaleX - ee) > .005 || Ne > .005 && Math.abs(this.scaleY - Ne) > .005) && (this.scaleX = ee, this.scaleY = Ne, se |= 16, Ye = le = !0)
        }
        let xe = (parseInt(Ne.paddingTop) || 0) * this.scaleY,
          Re = (parseInt(Ne.paddingBottom) || 0) * this.scaleY;
        this.paddingTop == xe && this.paddingBottom == Re || (this.paddingTop = xe, this.paddingBottom = Re, se |= 18), this.editorWidth != ee.scrollDOM.clientWidth && (qe.lineWrapping && (le = !0), this.editorWidth = ee.scrollDOM.clientWidth, se |= 16);
        let Le = ae(this.view.contentDOM, !1).y;
        Le != this.scrollParent && (this.scrollParent = Le, this.scrollAnchorHeight = -1, this.scrollOffset = 0);
        let me = this.getScrollOffset();
        this.scrollOffset != me && (this.scrollAnchorHeight = -1, this.scrollOffset = me), this.scrolledToBottom = yP(this.scrollParent || ee.win);
        let he = (this.printing ? eq : bM)(Pe, this.paddingTop),
          ue = he.top - this.pixelViewport.top,
          He = he.bottom - this.pixelViewport.bottom;
        this.pixelViewport = he;
        let Xe = this.pixelViewport.bottom > this.pixelViewport.top && this.pixelViewport.right > this.pixelViewport.left;
        if (Xe != this.inView && (this.inView = Xe, Xe && (le = !0)), !this.inView && !this.scrollTarget && ! function(ee) {
            let Pe = ee.getBoundingClientRect(),
              Ne = ee.ownerDocument.defaultView || window;
            return Pe.left < Ne.innerWidth && Pe.right > 0 && Pe.top < Ne.innerHeight && Pe.bottom > 0
          }(ee.dom)) return 0;
        let de = te.width;
        if (this.contentDOMWidth == de && this.editorHeight == ee.scrollDOM.clientHeight || (this.contentDOMWidth = te.width, this.editorHeight = ee.scrollDOM.clientHeight, se |= 16), le) {
          let Pe = ee.docView.measureVisibleLineHeights(this.viewport);
          if (qe.mustRefreshForHeights(Pe) && (Ye = !0), Ye || qe.lineWrapping && Math.abs(de - this.contentDOMWidth) > qe.charWidth) {
            let {
              lineHeight: Ne,
              charWidth: Me,
              textHeight: te
            } = ee.docView.measureTextSize();
            Ye = Ne > 0 && qe.refresh(ye, Ne, Me, te, Math.max(5, de / Me), Pe), Ye && (ee.docView.minWidth = 0, se |= 16)
          }
          ue > 0 && He > 0 ? Qe = Math.max(ue, He) : ue < 0 && He < 0 && (Qe = Math.min(ue, He)), UM();
          for (let Ne of this.viewports) {
            let ye = Ne.from == this.viewport.from ? Pe : ee.docView.measureVisibleLineHeights(Ne);
            this.heightMap = (Ye ? GM.empty().applyChanges(this.stateDeco, Me.Q.empty, this.heightOracle, [new sN(0, 0, 0, ee.state.doc.length)]) : this.heightMap).updateHeight(qe, 0, Ye, new EM(Ne.from, ye))
          }
          nM && (se |= 2)
        }
        let Ve = !this.viewportIsAppropriate(this.viewport, Qe) || this.scrollTarget && (this.scrollTarget.range.head < this.viewport.from || this.scrollTarget.range.head > this.viewport.to);
        return Ve && (2 & se && (se |= this.updateScaler()), this.viewport = this.getViewport(Qe, this.scrollTarget), se |= this.updateForViewport()), (2 & se || Ve) && this.updateViewportLines(), (this.lineGaps.length || this.viewport.to - this.viewport.from > 4e3) && this.updateLineGaps(this.ensureLineGaps(Ye ? [] : this.lineGaps, ee)), se |= this.computeVisibleRanges(), this.mustEnforceCursorAssoc && (this.mustEnforceCursorAssoc = !1, ee.docView.enforceCursorAssoc()), se
      }
      get visibleTop() {
        return this.scaler.fromDOM(this.pixelViewport.top)
      }
      get visibleBottom() {
        return this.scaler.fromDOM(this.pixelViewport.bottom)
      }
      getViewport(ee, Pe) {
        let Ne = .5 - Math.max(-.5, Math.min(.5, ee / 1e3 / 2)),
          Me = this.heightMap,
          qe = this.heightOracle,
          {
            visibleTop: ye,
            visibleBottom: Ye
          } = this,
          te = new qq(Me.lineAt(ye - 1e3 * Ne, oM.ByHeight, qe, 0, 0).from, Me.lineAt(Ye + 1e3 * (1 - Ne), oM.ByHeight, qe, 0, 0).to);
        if (Pe) {
          let {
            head: ee
          } = Pe.range;
          if (ee < te.from || ee > te.to) {
            let Ne, ye = Math.min(this.editorHeight, this.pixelViewport.bottom - this.pixelViewport.top),
              Ye = Me.lineAt(ee, oM.ByPos, qe, 0, 0);
            Ne = "center" == Pe.y ? (Ye.top + Ye.bottom) / 2 - ye / 2 : "start" == Pe.y || "nearest" == Pe.y && ee < te.from ? Ye.top : Ye.bottom - ye, te = new qq(Me.lineAt(Ne - 500, oM.ByHeight, qe, 0, 0).from, Me.lineAt(Ne + ye + 500, oM.ByHeight, qe, 0, 0).to)
          }
        }
        return te
      }
      mapViewport(ee, Pe) {
        let Ne = Pe.mapPos(ee.from, -1),
          Me = Pe.mapPos(ee.to, 1);
        return new qq(this.heightMap.lineAt(Ne, oM.ByPos, this.heightOracle, 0, 0).from, this.heightMap.lineAt(Me, oM.ByPos, this.heightOracle, 0, 0).to)
      }
      viewportIsAppropriate(ee) {
        let {
          from: Pe,
          to: Ne
        } = ee, Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (!this.inView) return !0;
        let {
          top: qe
        } = this.heightMap.lineAt(Pe, oM.ByPos, this.heightOracle, 0, 0), {
          bottom: ye
        } = this.heightMap.lineAt(Ne, oM.ByPos, this.heightOracle, 0, 0), {
          visibleTop: Ye,
          visibleBottom: te
        } = this;
        return (0 == Pe || qe <= Ye - Math.max(10, Math.min(-Me, 250))) && (Ne == this.state.doc.length || ye >= te + Math.max(10, Math.min(Me, 250))) && qe > Ye - 2e3 && ye < te + 2e3
      }
      mapLineGaps(ee, Pe) {
        if (!ee.length || Pe.empty) return ee;
        let Ne = [];
        for (let Me of ee) Pe.touchesRange(Me.from, Me.to) || Ne.push(new Pq(Pe.mapPos(Me.from), Pe.mapPos(Me.to), Me.size, Me.displaySize));
        return Ne
      }
      ensureLineGaps(ee, Pe) {
        let Ne = this.heightOracle.lineWrapping,
          qe = Ne ? 1e4 : 2e3,
          ye = qe >> 1,
          Ye = qe << 1;
        if (this.defaultTextDirection != sP.LTR && !Ne) return [];
        let te = [],
          le = (qe, Ye, se, Qe) => {
            if (Ye - qe < ye) return;
            let xe = this.state.selection.main,
              Re = [xe.from];
            xe.empty || Re.push(xe.to);
            for (let ee of Re)
              if (ee > qe && ee < Ye) return le(qe, ee - 10, se, Qe), void le(ee + 10, Ye, se, Qe);
            let Le = function(ee, Pe) {
              for (let Ne of ee)
                if (Pe(Ne)) return Ne;
              return
            }(ee, (ee => ee.from >= se.from && ee.to <= se.to && Math.abs(ee.from - qe) < ye && Math.abs(ee.to - Ye) < ye && !Re.some((Pe => ee.from < Pe && ee.to > Pe))));
            if (!Le) {
              if (Ye < se.to && Pe && Ne && Pe.pNe.some((ee => ee.from <= Ye && ee.to >= Ye))) {
                let ee = Pe.moveToLineBoundary(Me.q.cursor(Ye), !1, !0).head;
                ee > qe && (Ye = ee)
              }
              let ee = this.gapSize(se, qe, Ye, Qe);
              Le = new Pq(qe, Ye, ee, Ne || ee < 2e6 ? ee : 2e6)
            }
            te.push(Le)
          },
          se = Pe => {
            if (Pe.length < Ye || Pe.type != Je.Text) return;
            let ye = function(ee, Pe, Ne) {
              let qe = [],
                ye = ee,
                Ye = 0;
              Me.H.spans(Ne, ee, Pe, {
                span() {},
                point(ee, Pe) {
                  ee > ye && (qe.push({
                    from: ye,
                    to: ee
                  }), Ye += ee - ye), ye = Pe
                }
              }, 20), ye < Pe && (qe.push({
                from: ye,
                to: Pe
              }), Ye += Pe - ye);
              return {
                total: Ye,
                FR: qe
              }
            }(Pe.from, Pe.to, this.stateDeco);
            if (ye.total < Ye) return;
            let te, se, Qe = this.scrollTarget ? this.scrollTarget.range.head : null;
            if (Ne) {
              let ee, Ne, Me = qe / this.heightOracle.lineLength * this.heightOracle.lineHeight;
              if (null != Qe) {
                let qe = Yq(ye, Qe),
                  Ye = ((this.visibleBottom - this.visibleTop) / 2 + Me) / Pe.height;
                ee = qe - Ye, Ne = qe + Ye
              } else ee = (this.visibleTop - Pe.top - Me) / Pe.height, Ne = (this.visibleBottom - Pe.top + Me) / Pe.height;
              te = yq(ye, ee), se = yq(ye, Ne)
            } else {
              let Ne = ye.total * this.heightOracle.charWidth,
                Me = qe * this.heightOracle.charWidth,
                Ye = 0;
              if (Ne > 2e6)
                for (let qe of ee) qe.from >= Pe.from && qe.from < Pe.to && qe.size != qe.displaySize && qe.from * this.heightOracle.charWidth + Ye < this.pixelViewport.left && (Ye = qe.size - qe.displaySize);
              let le, xe, Re = this.pixelViewport.left + Ye,
                Le = this.pixelViewport.right + Ye;
              if (null != Qe) {
                let ee = Yq(ye, Qe),
                  Pe = ((Le - Re) / 2 + Me) / Ne;
                le = ee - Pe, xe = ee + Pe
              } else le = (Re - Me) / Ne, xe = (Le + Me) / Ne;
              te = yq(ye, le), se = yq(ye, xe)
            }
            te > Pe.from && le(Pe.from, te, Pe, ye), se < Pe.to && le(se, Pe.to, Pe, ye)
          };
        for (let Me of this.viewportLines) Array.isArray(Me.type) ? Me.type.forEach(se) : se(Me);
        return te
      }
      gapSize(ee, Pe, Ne, Me) {
        let qe = Yq(Me, Ne) - Yq(Me, Pe);
        return this.heightOracle.lineWrapping ? ee.height * qe : Me.total * this.heightOracle.charWidth * qe
      }
      updateLineGaps(ee) {
        Pq.same(ee, this.lineGaps) || (this.lineGaps = ee, this.lineGapDeco = ve.set(ee.map((ee => ee.draw(this, this.heightOracle.lineWrapping)))))
      }
      computeVisibleRanges(ee) {
        let Pe = this.stateDeco;
        this.lineGaps.length && (Pe = Pe.concat(this.lineGapDeco));
        let Ne = [];
        Me.H.spans(Pe, this.viewport.from, this.viewport.to, {
          span(ee, Pe) {
            Ne.push({
              from: ee,
              to: Pe
            })
          },
          point() {}
        }, 20);
        let qe = 0;
        if (Ne.length != this.pNe.length) qe = 12;
        else
          for (let Me = 0; Me < Ne.length && !(8 & qe); Me++) {
            let Pe = this.pNe[Me],
              ye = Ne[Me];
            Pe.from == ye.from && Pe.to == ye.to || (qe |= 4, ee && ee.mapPos(Pe.from, -1) == ye.from && ee.mapPos(Pe.to, 1) == ye.to || (qe |= 8))
          }
        return this.pNe = Ne, qe
      }
      lineBlockAt(ee) {
        return ee >= this.viewport.from && ee <= this.viewport.to && this.viewportLines.find((Pe => Pe.from <= ee && Pe.to >= ee)) || Qq(this.heightMap.lineAt(ee, oM.ByPos, this.heightOracle, 0, 0), this.scaler)
      }
      lineBlockAtHeight(ee) {
        return ee >= this.viewportLines[0].top && ee <= this.viewportLines[this.viewportLines.length - 1].bottom && this.viewportLines.find((Pe => Pe.top <= ee && Pe.bottom >= ee)) || Qq(this.heightMap.lineAt(this.scaler.fromDOM(ee), oM.ByHeight, this.heightOracle, 0, 0), this.scaler)
      }
      getScrollOffset() {
        return (this.scrollParent == this.view.scrollDOM ? this.scrollParent.scrollTop : (this.scrollParent ? this.scrollParent.getBoundingClientRect().top : 0) - this.view.contentDOM.getBoundingClientRect().top) * this.scaleY
      }
      scrollAnchorAt(ee) {
        let Pe = this.lineBlockAtHeight(ee + 8);
        return Pe.from >= this.viewport.from || this.viewportLines[0].top - ee > 200 ? Pe : this.viewportLines[0]
      }
      elementAtHeight(ee) {
        return Qq(this.heightMap.blockAt(this.scaler.fromDOM(ee), this.heightOracle, 0, 0), this.scaler)
      }
      get docHeight() {
        return this.scaler.toDOM(this.heightMap.height)
      }
      get contentHeight() {
        return this.docHeight + this.paddingTop + this.paddingBottom
      }
    }
    class qq {
      constructor(ee, Pe) {
        this.from = ee, this.to = Pe
      }
    }

    function yq(ee, Pe) {
      let {
        total: Ne,
        FR: Me
      } = ee;
      if (Pe <= 0) return Me[0].from;
      if (Pe >= 1) return Me[Me.length - 1].to;
      let qe = Math.floor(Ne * Pe);
      for (let ye = 0;; ye++) {
        let {
          from: ee,
          to: Pe
        } = Me[ye], Ne = Pe - ee;
        if (qe <= Ne) return ee + qe;
        qe -= Ne
      }
    }

    function Yq(ee, Pe) {
      let Ne = 0;
      for (let {
          from: Me,
          to: qe
        }
        of ee.FR) {
        if (Pe <= qe) {
          Ne += Pe - Me;
          break
        }
        Ne += qe - Me
      }
      return Ne / ee.total
    }
    const tq = {
      toDOM: ee => ee,
      fromDOM: ee => ee,
      scale: 1,
      eq(ee) {
        return ee == this
      }
    };

    function lq(ee) {
      let Pe = ee.facet(eN).filter((ee => "function" != typeof ee)),
        Ne = ee.facet(NN).filter((ee => "function" != typeof ee));
      return Ne.length && Pe.push(Me.H.join(Ne)), Pe
    }
    class sq {
      constructor(ee, Pe, Ne) {
        let Me = 0,
          qe = 0,
          ye = 0;
        this.viewports = Ne.map((Ne => {
          let {
            from: qe,
            to: ye
          } = Ne, Ye = Pe.lineAt(qe, oM.ByPos, ee, 0, 0).top, te = Pe.lineAt(ye, oM.ByPos, ee, 0, 0).bottom;
          return Me += te - Ye, {
            from: qe,
            to: ye,
            top: Ye,
            bottom: te,
            domTop: 0,
            domBottom: 0
          }
        })), this.scale = (7e6 - Me) / (Pe.height - Me);
        for (let Ye of this.viewports) Ye.domTop = ye + (Ye.top - qe) * this.scale, ye = Ye.domBottom = Ye.domTop + (Ye.bottom - Ye.top), qe = Ye.bottom
      }
      toDOM(ee) {
        for (let Pe = 0, Ne = 0, Me = 0;; Pe++) {
          let qe = Pe < this.viewports.length ? this.viewports[Pe] : null;
          if (!qe || ee < qe.top) return Me + (ee - Ne) * this.scale;
          if (ee <= qe.bottom) return qe.domTop + (ee - qe.top);
          Ne = qe.bottom, Me = qe.domBottom
        }
      }
      fromDOM(ee) {
        for (let Pe = 0, Ne = 0, Me = 0;; Pe++) {
          let qe = Pe < this.viewports.length ? this.viewports[Pe] : null;
          if (!qe || ee < qe.domTop) return Ne + (ee - Me) / this.scale;
          if (ee <= qe.domBottom) return qe.top + (ee - qe.domTop);
          Ne = qe.bottom, Me = qe.domBottom
        }
      }
      eq(ee) {
        return ee instanceof sq && (this.scale == ee.scale && this.viewports.length == ee.viewports.length && this.viewports.every(((Pe, Ne) => Pe.from == ee.viewports[Ne].from && Pe.to == ee.viewports[Ne].to)))
      }
    }

    function Qq(ee, Pe) {
      if (1 == Pe.scale) return ee;
      let Ne = Pe.toDOM(ee.top),
        Me = Pe.toDOM(ee.bottom);
      return new TM(ee.from, ee.length, Ne, Me - Ne, Array.isArray(ee._content) ? ee._content.map((ee => Qq(ee, Pe))) : ee._content)
    }
    const xq = Me.y.define({
        combine: ee => ee.join(" ")
      }),
      Rq = Me.y.define({
        combine: ee => ee.indexOf(!0) > -1
      }),
      Lq = qe.e.newName(),
      mq = qe.e.newName(),
      hq = qe.e.newName(),
      uq = {
        "&light": "." + mq,
        "&dark": "." + hq
      };

    function Hq(ee, Pe, Ne) {
      return new qe.e(Pe, {
        finish: Pe => /&/.test(Pe) ? Pe.replace(/&\w*/, (Pe => {
          if ("&" == Pe) return ee;
          if (!Ne || !Ne[Pe]) throw new RangeError(`Unsupported selector: ${Pe}`);
          return Ne[Pe]
        })) : ee + " " + Pe
      })
    }
    const Xq = Hq("." + Lq, {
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
      }, uq),
      dq = {
        childList: !0,
        characterData: !0,
        subtree: !0,
        attributes: !0,
        characterDataOldValue: !0
      },
      Vq = Ze.ie && Ze.ie_version <= 11;
    class Fq {
      constructor(ee) {
        this.view = ee, this.active = !1, this.editContext = null, this.selectionRange = new be, this.selectionChanged = !1, this.delayedFlush = -1, this.resizeTimeout = -1, this.queue = [], this.delayedAndroidKey = null, this.flushingAndroidKey = -1, this.lastChange = 0, this.scrollTargets = [], this.intersection = null, this.resizeScroll = null, this.intersecting = !1, this.gapIntersection = null, this.gaps = [], this.printQuery = null, this.parentCheck = -1, this.dom = ee.contentDOM, this.observer = new MutationObserver((Pe => {
          for (let ee of Pe) this.queue.push(ee);
          (Ze.ie && Ze.ie_version <= 11 || Ze.ios && ee.composing) && Pe.some((ee => "childList" == ee.type && ee.removedNodes.length || "characterData" == ee.type && ee.oldValue.length > ee.target.nodeValue.length)) ? this.flushSoon() : this.flush()
        })), !window.EditContext || !Ze.android || !1 === ee.constructor.EDIT_CONTEXT || Ze.chrome && Ze.chrome_version < 126 || (this.editContext = new jq(ee), ee.state.facet(fP) && (ee.contentDOM.editContext = this.editContext.editContext)), Vq && (this.onCharData = ee => {
          this.queue.push({
            target: ee.target,
            type: "characterData",
            oldValue: ee.prevValue
          }), this.flushSoon()
        }), this.onSelectionChange = this.onSelectionChange.bind(this), this.cX = this.cX.bind(this), this.onPrint = this.onPrint.bind(this), this.onScroll = this.onScroll.bind(this), window.matchMedia && (this.printQuery = window.matchMedia("print")), "function" == typeof ResizeObserver && (this.resizeScroll = new ResizeObserver((() => {
          var ee;
          (null === (ee = this.view.docView) || void 0 === ee ? void 0 : ee.lastUpdate) < Date.now() - 75 && this.cX()
        })), this.resizeScroll.observe(ee.scrollDOM)), this.addWindowListeners(this.win = ee.win), this.start(), "function" == typeof IntersectionObserver && (this.intersection = new IntersectionObserver((ee => {
          this.parentCheck < 0 && (this.parentCheck = setTimeout(this.listenForScroll.bind(this), 1e3)), ee.length > 0 && ee[ee.length - 1].intersectionRatio > 0 != this.intersecting && (this.intersecting = !this.intersecting, this.intersecting != this.view.inView && this.onScrollChanged(document.createEvent("Event")))
        }), {
          threshold: [0, .001]
        }), this.intersection.observe(this.dom), this.gapIntersection = new IntersectionObserver((ee => {
          ee.length > 0 && ee[ee.length - 1].intersectionRatio > 0 && this.onScrollChanged(document.createEvent("Event"))
        }), {})), this.listenForScroll(), this.readSelectionRange()
      }
      onScrollChanged(ee) {
        this.view.inputState.runHandlers("scroll", ee), this.intersecting && this.view.measure()
      }
      onScroll(ee) {
        this.intersecting && this.flush(!1), this.editContext && this.view.requestMeasure(this.editContext.measureReq), this.onScrollChanged(ee)
      }
      cX() {
        this.resizeTimeout < 0 && (this.resizeTimeout = setTimeout((() => {
          this.resizeTimeout = -1, this.view.requestMeasure()
        }), 50))
      }
      onPrint(ee) {
        ("change" != ee.type && ee.type || ee.matches) && (this.view.viewState.printing = !0, this.view.measure(), setTimeout((() => {
          this.view.viewState.printing = !1, this.view.requestMeasure()
        }), 500))
      }
      updateGaps(ee) {
        if (this.gapIntersection && (ee.length != this.gaps.length || this.gaps.some(((Pe, Ne) => Pe != ee[Ne])))) {
          this.gapIntersection.disconnect();
          for (let Pe of ee) this.gapIntersection.observe(Pe);
          this.gaps = ee
        }
      }
      onSelectionChange(ee) {
        let Pe = this.selectionChanged;
        if (!this.readSelectionRange() || this.delayedAndroidKey) return;
        let {
          view: Ne
        } = this, Me = this.selectionRange;
        if (Ne.state.facet(fP) ? Ne.root.activeElement != this.dom : !ge(this.dom, Me)) return;
        let qe = Me.anchorNode && Ne.docView.tile.nearest(Me.anchorNode);
        qe && qe.isWidget() && qe.widget.ignoreEvent(ee) ? Pe || (this.selectionChanged = !1) : (Ze.ie && Ze.ie_version <= 11 || Ze.android && Ze.chrome) && !Ne.state.selection.main.empty && Me.focusNode && re(Me.focusNode, Me.focusOffset, Me.anchorNode, Me.anchorOffset) ? this.flushSoon() : this.flush(!1)
      }
      readSelectionRange() {
        let {
          view: ee
        } = this, Pe = Te(ee.root);
        if (!Pe) return !1;
        let Ne = Ze.safari && 11 == ee.root.nodeType && ee.root.activeElement == this.dom && function(ee, Pe) {
          if (Pe.getComposedRanges) {
            let Ne = Pe.getComposedRanges(ee.root)[0];
            if (Ne) return Zq(ee, Ne)
          }
          let Ne = null;

          function Me(ee) {
            ee.preventDefault(), ee.stopImmediatePropagation(), Ne = ee.getTargetRanges()[0]
          }
          return ee.contentDOM.addEventListener("beforeinput", Me, !0), ee.dom.ownerDocument.execCommand("indent"), ee.contentDOM.removeEventListener("beforeinput", Me, !0), Ne ? Zq(ee, Ne) : null
        }(this.view, Pe) || Pe;
        if (!Ne || this.selectionRange.eq(Ne)) return !1;
        let Me = ge(this.dom, Ne);
        return Me && !this.selectionChanged && ee.inputState.lastFocusTime > Date.now() - 200 && ee.inputState.lastTouchTime < Date.now() - 300 && function(ee, Pe) {
          let Ne = Pe.focusNode,
            Me = Pe.focusOffset;
          if (!Ne || Pe.anchorNode != Ne || Pe.anchorOffset != Me) return !1;
          for (Me = Math.min(Me, Ie(Ne));;)
            if (Me) {
              if (1 != Ne.nodeType) return !1;
              let ee = Ne.childNodes[Me - 1];
              "false" == ee.contentEditable ? Me-- : (Ne = ee, Me = Ie(Ne))
            } else {
              if (Ne == ee) return !0;
              Me = Be(Ne), Ne = Ne.parentNode
            }
        }(this.dom, Ne) ? (this.view.inputState.lastFocusTime = 0, ee.docView.updateSelection(), !1) : (this.selectionRange.setRange(Ne), Me && (this.selectionChanged = !0), !0)
      }
      setSelectionRange(ee, Pe) {
        this.selectionRange.set(ee.node, ee.offset, Pe.node, Pe.offset), this.selectionChanged = !1
      }
      clearSelectionRange() {
        this.selectionRange.set(null, 0, null, 0)
      }
      listenForScroll() {
        this.parentCheck = -1;
        let ee = 0,
          Pe = null;
        for (let Ne = this.dom; Ne;)
          if (1 == Ne.nodeType) !Pe && ee < this.scrollTargets.length && this.scrollTargets[ee] == Ne ? ee++ : Pe || (Pe = this.scrollTargets.slice(0, ee)), Pe && Pe.push(Ne), Ne = Ne.assignedSlot || Ne.parentNode;
          else {
            if (11 != Ne.nodeType) break;
            Ne = Ne.host
          } if (ee < this.scrollTargets.length && !Pe && (Pe = this.scrollTargets.slice(0, ee)), Pe) {
          for (let ee of this.scrollTargets) ee.removeEventListener("scroll", this.onScroll);
          for (let ee of this.scrollTargets = Pe) ee.addEventListener("scroll", this.onScroll)
        }
      }
      ignore(ee) {
        if (!this.active) return ee();
        try {
          return this.stop(), ee()
        } finally {
          this.start(), this.clear()
        }
      }
      start() {
        this.active || (this.observer.observe(this.dom, dq), Vq && this.dom.addEventListener("DOMCharacterDataModified", this.onCharData), this.active = !0)
      }
      stop() {
        this.active && (this.active = !1, this.observer.disconnect(), Vq && this.dom.removeEventListener("DOMCharacterDataModified", this.onCharData))
      }
      clear() {
        this.processRecords(), this.queue.length = 0, this.selectionChanged = !1
      }
      delayAndroidKey(ee, Pe) {
        var Ne;
        if (!this.delayedAndroidKey) {
          let ee = () => {
            let ee = this.delayedAndroidKey;
            if (ee) {
              this.clearDelayedAndroidKey(), this.view.inputState.lastKeyCode = ee.keyCode, this.view.inputState.lastKeyTime = Date.now(), !this.flush() && ee.force && qP(this.dom, ee.key, ee.keyCode)
            }
          };
          this.flushingAndroidKey = this.view.win.requestAnimationFrame(ee)
        }
        this.delayedAndroidKey && "Enter" != ee || (this.delayedAndroidKey = {
          key: ee,
          keyCode: Pe,
          force: this.lastChange < Date.now() - 50 || !!(null === (Ne = this.delayedAndroidKey) || void 0 === Ne ? void 0 : Ne.force)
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
        for (let ee of this.observer.takeRecords()) this.queue.push(ee);
        return this.queue
      }
      processRecords() {
        let ee = this.pendingRecords();
        ee.length && (this.queue = []);
        let Pe = -1,
          Ne = -1,
          Me = !1;
        for (let qe of ee) {
          let ee = this.readMutation(qe);
          ee && (ee.typeOver && (Me = !0), -1 == Pe ? ({
            from: Pe,
            to: Ne
          } = ee) : (Pe = Math.min(ee.from, Pe), Ne = Math.max(ee.to, Ne)))
        }
        return {
          from: Pe,
          to: Ne,
          typeOver: Me
        }
      }
      readChange() {
        let {
          from: ee,
          to: Pe,
          typeOver: Ne
        } = this.processRecords(), Me = this.selectionChanged && ge(this.dom, this.selectionRange);
        if (ee < 0 && !Me) return null;
        ee > -1 && (this.lastChange = Date.now()), this.view.inputState.lastFocusTime = 0, this.selectionChanged = !1;
        let qe = new NM(this.view, ee, Pe, Ne);
        return this.view.docView.domChanged = {
          newSel: qe.newSel ? qe.newSel.main : null
        }, qe
      }
      flush() {
        let ee = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        if (this.delayedFlush >= 0 || this.delayedAndroidKey) return !1;
        ee && this.readSelectionRange();
        let Pe = this.readChange();
        if (!Pe) return this.view.requestMeasure(), !1;
        let Ne = this.view.state,
          Me = qM(this.view, Pe);
        return this.view.state == Ne && (Pe.domChanged || Pe.newSel && !tM(this.view.state.selection, Pe.newSel.main)) && this.view.update([]), Me
      }
      readMutation(ee) {
        let Pe = this.view.docView.tile.nearest(ee.target);
        if (!Pe || Pe.isWidget()) return null;
        if (Pe.markDirty("attributes" == ee.type), "childList" == ee.type) {
          let Ne = Sq(Pe, ee.previousSibling || ee.target.previousSibling, -1),
            Me = Sq(Pe, ee.nextSibling || ee.target.nextSibling, 1);
          return {
            from: Ne ? Pe.posAfter(Ne) : Pe.posAtStart,
            to: Me ? Pe.posBefore(Me) : Pe.posAtEnd,
            typeOver: !1
          }
        }
        return "characterData" == ee.type ? {
          from: Pe.posAtStart,
          to: Pe.posAtEnd,
          typeOver: ee.target.nodeValue == ee.oldValue
        } : null
      }
      setWindow(ee) {
        ee != this.win && (this.removeWindowListeners(this.win), this.win = ee, this.addWindowListeners(this.win))
      }
      addWindowListeners(ee) {
        ee.addEventListener("resize", this.cX), this.printQuery ? this.printQuery.addEventListener ? this.printQuery.addEventListener("change", this.onPrint) : this.printQuery.addListener(this.onPrint) : ee.addEventListener("beforeprint", this.onPrint), ee.addEventListener("scroll", this.onScroll), ee.document.addEventListener("selectionchange", this.onSelectionChange)
      }
      removeWindowListeners(ee) {
        ee.removeEventListener("scroll", this.onScroll), ee.removeEventListener("resize", this.cX), this.printQuery ? this.printQuery.removeEventListener ? this.printQuery.removeEventListener("change", this.onPrint) : this.printQuery.removeListener(this.onPrint) : ee.removeEventListener("beforeprint", this.onPrint), ee.document.removeEventListener("selectionchange", this.onSelectionChange)
      }
      update(ee) {
        this.editContext && (this.editContext.update(ee), ee.startState.facet(fP) != ee.state.facet(fP) && (ee.view.contentDOM.editContext = ee.state.facet(fP) ? this.editContext.editContext : null))
      }
      destroy() {
        var ee, Pe, Ne;
        this.stop(), null === (ee = this.intersection) || void 0 === ee || ee.disconnect(), null === (Pe = this.gapIntersection) || void 0 === Pe || Pe.disconnect(), null === (Ne = this.resizeScroll) || void 0 === Ne || Ne.disconnect();
        for (let Me of this.scrollTargets) Me.removeEventListener("scroll", this.onScroll);
        this.removeWindowListeners(this.win), clearTimeout(this.parentCheck), clearTimeout(this.resizeTimeout), this.win.cancelAnimationFrame(this.delayedFlush), this.win.cancelAnimationFrame(this.flushingAndroidKey), this.editContext && (this.view.contentDOM.editContext = null, this.editContext.destroy())
      }
    }

    function Sq(ee, Pe, Ne) {
      for (; Pe;) {
        let Me = RN.get(Pe);
        if (Me && Me.parent == ee) return Me;
        let qe = Pe.parentNode;
        Pe = qe != ee.dom ? qe : Ne > 0 ? Pe.nextSibling : Pe.previousSibling
      }
      return null
    }

    function Zq(ee, Pe) {
      let Ne = Pe.startContainer,
        Me = Pe.startOffset,
        qe = Pe.endContainer,
        ye = Pe.endOffset,
        Ye = ee.docView.domAtPos(ee.state.selection.main.anchor, 1);
      return re(Ye.node, Ye.offset, qe, ye) && ([Ne, Me, qe, ye] = [qe, ye, Ne, Me]), {
        anchorNode: Ne,
        anchorOffset: Me,
        focusNode: qe,
        focusOffset: ye
      }
    }
    class jq {
      constructor(ee) {
        this.from = 0, this.to = 0, this.pendingContextChange = null, this.handlers = Object.create(null), this.composing = null, this.resetRange(ee.state);
        let Pe = this.editContext = new window.EditContext({
          text: ee.state.doc.sliceString(this.from, this.to),
          selectionStart: this.toContextPos(Math.max(this.from, Math.min(this.to, ee.state.selection.main.anchor))),
          selectionEnd: this.toContextPos(ee.state.selection.main.head)
        });
        this.handlers.textupdate = Ne => {
          let qe = ee.state.selection.main,
            {
              anchor: ye,
              head: Ye
            } = qe,
            te = this.toEditorPos(Ne.updateRangeStart),
            le = this.toEditorPos(Ne.updateRangeEnd);
          ee.inputState.composing >= 0 && !this.composing && (this.composing = {
            contextBase: Ne.updateRangeStart,
            editorBase: te,
            drifted: !1
          });
          let se = le - te > Ne.text.length;
          te == this.from && ye < this.from ? te = ye : le == this.to && ye > this.to && (le = ye);
          let Qe = YM(ee.state.sliceDoc(te, le), Ne.text, (se ? qe.from : qe.to) - te, se ? "end" : null);
          if (!Qe) {
            let Pe = Me.q.single(this.toEditorPos(Ne.selectionStart), this.toEditorPos(Ne.selectionEnd));
            return void(tM(Pe, qe) || ee.dispatch({
              selection: Pe,
              userEvent: "select"
            }))
          }
          let xe = {
            from: Qe.from + te,
            to: Qe.toA + te,
            insert: Me.Q.of(Ne.text.slice(Qe.from, Qe.toB).split("\n"))
          };
          if ((Ze.mac || Ze.android) && xe.from == Ye - 1 && /^\. ?$/.test(Ne.text) && "off" == ee.contentDOM.getAttribute("autocorrect") && (xe = {
              from: te,
              to: le,
              insert: Me.Q.of([Ne.text.replace(".", " ")])
            }), this.pendingContextChange = xe, !ee.state.readOnly) {
            let Pe = this.to - this.from + (xe.to - xe.from + xe.insert.length);
            yM(ee, xe, Me.q.single(this.toEditorPos(Ne.selectionStart, Pe), this.toEditorPos(Ne.selectionEnd, Pe)))
          }
          this.pendingContextChange && (this.revertPending(ee.state), this.setSelection(ee.state)), xe.from < xe.to && !xe.insert.length && ee.inputState.composing >= 0 && !/[\\p{Alphabetic}\\p{Number}_]/.test(Pe.text.slice(Math.max(0, Ne.updateRangeStart - 1), Math.min(Pe.text.length, Ne.updateRangeStart + 1))) && this.handlers.compositionend(Ne)
        }, this.handlers.characterboundsupdate = Ne => {
          let Me = [],
            qe = null;
          for (let Pe = this.toEditorPos(Ne.rangeStart), ye = this.toEditorPos(Ne.rangeEnd); Pe < ye; Pe++) {
            let Ne = ee.coordsForChar(Pe);
            qe = Ne && new DOMRect(Ne.left, Ne.top, Ne.right - Ne.left, Ne.bottom - Ne.top) || qe || new DOMRect, Me.push(qe)
          }
          Pe.updateCharacterBounds(Ne.rangeStart, Me)
        }, this.handlers.textformatupdate = Pe => {
          let Ne = [];
          for (let ee of Pe.getTextFormats()) {
            let Pe = ee.underlineStyle,
              Me = ee.underlineThickness;
            if (!/none/i.test(Pe) && !/none/i.test(Me)) {
              let qe = this.toEditorPos(ee.rangeStart),
                ye = this.toEditorPos(ee.rangeEnd);
              if (qe < ye) {
                let ee = `text-decoration: underline ${/^[a-z]/.test(Pe)?Pe+" ":"Dashed"==Pe?"dashed ":"Squiggle"==Pe?"wavy ":""}${/thin/i.test(Me)?1:2}px`;
                Ne.push(ve.mark({
                  attributes: {
                    style: ee
                  }
                }).range(qe, ye))
              }
            }
          }
          ee.dispatch({
            effects: BP.of(ve.set(Ne))
          })
        }, this.handlers.compositionstart = () => {
          ee.inputState.composing < 0 && (ee.inputState.composing = 0, ee.inputState.compositionFirstChange = !0)
        }, this.handlers.compositionend = () => {
          if (ee.inputState.composing = -1, ee.inputState.compositionFirstChange = null, this.composing) {
            let {
              drifted: Pe
            } = this.composing;
            this.composing = null, Pe && this.reset(ee.state)
          }
        };
        for (let Ne in this.handlers) Pe.addEventListener(Ne, this.handlers[Ne]);
        this.measureReq = {
          read: ee => {
            this.editContext.updateControlBounds(ee.contentDOM.getBoundingClientRect());
            let Pe = Te(ee.root);
            Pe && Pe.rangeCount && this.editContext.updateSelectionBounds(Pe.getRangeAt(0).getBoundingClientRect())
          }
        }
      }
      applyEdits(ee) {
        let Pe = 0,
          Ne = !1,
          Me = this.pendingContextChange;
        return ee.changes.iterChanges(((qe, ye, Ye, te, le) => {
          if (Ne) return;
          let se = le.length - (ye - qe);
          if (Me && ye >= Me.to) {
            if (Me.from == qe && Me.to == ye && Me.insert.eq(le)) return Me = this.pendingContextChange = null, Pe += se, void(this.to += se);
            Me = null, this.revertPending(ee.state)
          }
          if (qe += Pe, (ye += Pe) <= this.from) this.from += se, this.to += se;
          else if (qe < this.to) {
            if (qe < this.from || ye > this.to || this.to - this.from + le.length > 3e4) return void(Ne = !0);
            this.editContext.updateText(this.toContextPos(qe), this.toContextPos(ye), le.toString()), this.to += se
          }
          Pe += se
        })), Me && !Ne && this.revertPending(ee.state), !Ne
      }
      update(ee) {
        let Pe = this.pendingContextChange,
          Ne = ee.startState.selection.main;
        this.composing && (this.composing.drifted || !ee.changes.touchesRange(Ne.from, Ne.to) && ee.transactions.some((ee => !ee.isUserEvent("input.type") && ee.changes.touchesRange(this.from, this.to)))) ? (this.composing.drifted = !0, this.composing.editorBase = ee.changes.mapPos(this.composing.editorBase)) : this.applyEdits(ee) && this.rangeIsValid(ee.state) ? (ee.docChanged || ee.selectionSet || Pe) && this.setSelection(ee.state) : (this.pendingContextChange = null, this.reset(ee.state)), (ee.geometryChanged || ee.docChanged || ee.selectionSet) && ee.view.requestMeasure(this.measureReq)
      }
      resetRange(ee) {
        let {
          head: Pe
        } = ee.selection.main;
        this.from = Math.max(0, Pe - 1e4), this.to = Math.min(ee.doc.length, Pe + 1e4)
      }
      reset(ee) {
        this.resetRange(ee), this.editContext.updateText(0, this.editContext.text.length, ee.doc.sliceString(this.from, this.to)), this.setSelection(ee)
      }
      revertPending(ee) {
        let Pe = this.pendingContextChange;
        this.pendingContextChange = null, this.editContext.updateText(this.toContextPos(Pe.from), this.toContextPos(Pe.from + Pe.insert.length), ee.doc.sliceString(Pe.from, Pe.to))
      }
      setSelection(ee) {
        let {
          main: Pe
        } = ee.selection, Ne = this.toContextPos(Math.max(this.from, Math.min(this.to, Pe.anchor))), Me = this.toContextPos(Pe.head);
        this.editContext.selectionStart == Ne && this.editContext.selectionEnd == Me || this.editContext.updateSelection(Ne, Me)
      }
      rangeIsValid(ee) {
        let {
          head: Pe
        } = ee.selection.main;
        return !(this.from > 0 && Pe - this.from < 500 || this.to < ee.doc.length && this.to - Pe < 500 || this.to - this.from > 3e4)
      }
      toEditorPos(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.to - this.from;
        ee = Math.min(ee, Pe);
        let Ne = this.composing;
        return Ne && Ne.drifted ? Ne.editorBase + (ee - Ne.contextBase) : ee + this.from
      }
      toContextPos(ee) {
        let Pe = this.composing;
        return Pe && Pe.drifted ? Pe.contextBase + (ee - Pe.editorBase) : ee - this.from
      }
      destroy() {
        for (let ee in this.handlers) this.editContext.removeEventListener(ee, this.handlers[ee])
      }
    }
    class Kq {
      get state() {
        return this.viewState.state
      }
      get viewport() {
        return this.viewState.viewport
      }
      get pNe() {
        return this.viewState.pNe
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
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        var Pe;
        this.plugins = [], this.pluginMap = new Map, this.editorAttrs = {}, this.contentAttrs = {}, this.bidiCache = [], this.destroyed = !1, this.updateState = 2, this.measureScheduled = -1, this.measureRequests = [], this.contentDOM = document.createElement("div"), this.scrollDOM = document.createElement("div"), this.scrollDOM.tabIndex = -1, this.scrollDOM.className = "cm-scroller", this.scrollDOM.appendChild(this.contentDOM), this.announceDOM = document.createElement("div"), this.announceDOM.className = "cm-announced", this.announceDOM.setAttribute("aria-live", "polite"), this.dom = document.createElement("div"), this.dom.appendChild(this.announceDOM), this.dom.appendChild(this.scrollDOM), ee.parent && ee.parent.appendChild(this.dom);
        let {
          dispatch: Ne
        } = ee;
        this.dispatchTransactions = ee.dispatchTransactions || Ne && (ee => ee.forEach((ee => Ne(ee, this)))) || (ee => this.update(ee)), this.dispatch = this.dispatch.bind(this), this._root = ee.root || function(ee) {
          for (; ee;) {
            if (ee && (9 == ee.nodeType || 11 == ee.nodeType && ee.host)) return ee;
            ee = ee.assignedSlot || ee.parentNode
          }
          return null
        }(ee.parent) || document, this.viewState = new Mq(this, ee.state || Me.u.create(ee)), ee.scrollTo && ee.scrollTo.is(rP) && (this.viewState.scrollTarget = ee.scrollTo.value.clip(this.viewState.state)), this.plugins = this.state.facet(iP).map((ee => new cP(ee)));
        for (let Me of this.plugins) Me.update(this);
        this.observer = new Fq(this), this.inputState = new lM(this), this.inputState.ensureHandlers(this.plugins), this.docView = new UN(this), this.mountStyles(), this.updateAttrs(), this.updateState = 0, this.requestMeasure(), (null === (Pe = document.fonts) || void 0 === Pe ? void 0 : Pe.ready) && document.fonts.ready.then((() => {
          this.viewState.mustMeasureContent = "refresh", this.requestMeasure()
        }))
      }
      dispatch() {
        for (var ee = arguments.length, Pe = new Array(ee), Ne = 0; Ne < ee; Ne++) Pe[Ne] = arguments[Ne];
        let qe = 1 == Pe.length && Pe[0] instanceof Me.S ? Pe : 1 == Pe.length && Array.isArray(Pe[0]) ? Pe[0] : [this.state.update(...Pe)];
        this.dispatchTransactions(qe, this)
      }
      update(ee) {
        if (0 != this.updateState) throw new Error("Calls to EditorView.update are not allowed while an update is in progress");
        let Pe, Ne = !1,
          qe = !1,
          ye = this.state;
        for (let Me of ee) {
          if (Me.startState != ye) throw new RangeError("Trying to update state with a transaction that doesn't start from the previous state.");
          ye = Me.state
        }
        if (this.destroyed) return void(this.viewState.state = ye);
        let Ye = this.hasFocus,
          te = 0,
          le = null;
        ee.some((ee => ee.annotation(DM))) ? (this.inputState.notifiedFocused = Ye, te = 1) : Ye != this.inputState.notifiedFocused && (this.inputState.notifiedFocused = Ye, le = JM(ye, Ye), le || (te = 1));
        let se = this.observer.delayedAndroidKey,
          Qe = null;
        if (se ? (this.observer.clearDelayedAndroidKey(), Qe = this.observer.readChange(), (Qe && !this.state.doc.eq(ye.doc) || !this.state.selection.eq(ye.selection)) && (Qe = null)) : this.observer.clear(), ye.facet(Me.u.phrases) != this.state.facet(Me.u.phrases)) return this.setState(ye);
        Pe = QN.create(this, ye, ee), Pe.flags |= te;
        let xe = this.viewState.scrollTarget;
        try {
          this.updateState = 2;
          for (let Pe of ee) {
            if (xe && (xe = xe.map(Pe.changes)), Pe.scrollIntoView) {
              let {
                main: ee
              } = Pe.state.selection, {
                x: Ne,
                y: qe
              } = this.state.facet(Kq.cursorScrollMargin);
              xe = new GP(ee.empty ? ee : Me.q.cursor(ee.head, ee.head > ee.anchor ? -1 : 1), "nearest", "nearest", qe, Ne)
            }
            for (let ee of Pe.effects) ee.is(rP) && (xe = ee.value.clip(this.state))
          }
          this.viewState.update(Pe, xe), this.bidiCache = kq.update(this.bidiCache, Pe.changes), Pe.empty || (this.updatePlugins(Pe), this.inputState.update(Pe)), Ne = this.docView.update(Pe), this.state.facet(lN) != this.styleModules && this.mountStyles(), qe = this.updateAttrs(), this.showAnnouncements(ee), this.docView.updateSelection(Ne, ee.some((ee => ee.isUserEvent("select.pointer"))))
        } finally {
          this.updateState = 0
        }
        if (Pe.startState.facet(xq) != Pe.state.facet(xq) && (this.viewState.mustMeasureContent = !0), (Ne || qe || xe || this.viewState.mustEnforceCursorAssoc || this.viewState.mustMeasureContent) && this.requestMeasure(), Ne && this.docViewUpdate(), !Pe.empty)
          for (let Me of this.state.facet(AP)) try {
            Me(Pe)
          } catch (Re) {
            CP(this.state, Re, "update listener")
          }(le || Qe) && Promise.resolve().then((() => {
            le && this.state == le.startState && this.dispatch(le), Qe && !qM(this, Qe) && se.force && qP(this.contentDOM, se.key, se.keyCode)
          }))
      }
      setState(ee) {
        if (0 != this.updateState) throw new Error("Calls to EditorView.setState are not allowed while an update is in progress");
        if (this.destroyed) return void(this.viewState.state = ee);
        this.updateState = 2;
        let Pe = this.hasFocus;
        try {
          for (let ee of this.plugins) ee.destroy(this);
          this.viewState = new Mq(this, ee), this.plugins = ee.facet(iP).map((ee => new cP(ee))), this.pluginMap.clear();
          for (let ee of this.plugins) ee.update(this);
          this.docView.destroy(), this.docView = new UN(this), this.inputState.ensureHandlers(this.plugins), this.mountStyles(), this.updateAttrs(), this.bidiCache = []
        } finally {
          this.updateState = 0
        }
        Pe && this.focus(), this.requestMeasure()
      }
      updatePlugins(ee) {
        let Pe = ee.startState.facet(iP),
          Ne = ee.state.facet(iP);
        if (Pe != Ne) {
          let Me = [];
          for (let qe of Ne) {
            let Ne = Pe.indexOf(qe);
            if (Ne < 0) Me.push(new cP(qe));
            else {
              let Pe = this.plugins[Ne];
              Pe.mustUpdate = ee, Me.push(Pe)
            }
          }
          for (let Pe of this.plugins) Pe.mustUpdate != ee && Pe.destroy(this);
          this.plugins = Me, this.pluginMap.clear()
        } else
          for (let Me of this.plugins) Me.mustUpdate = ee;
        for (let Me = 0; Me < this.plugins.length; Me++) this.plugins[Me].update(this);
        Pe != Ne && this.inputState.ensureHandlers(this.plugins)
      }
      docViewUpdate() {
        for (let Pe of this.plugins) {
          let Ne = Pe.value;
          if (Ne && Ne.docViewUpdate) try {
            Ne.docViewUpdate(this)
          } catch (ee) {
            CP(this.state, ee, "doc view update listener")
          }
        }
      }
      measure() {
        let ee = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        if (this.destroyed) return;
        if (this.measureScheduled > -1 && this.win.cancelAnimationFrame(this.measureScheduled), this.observer.delayedAndroidKey) return this.measureScheduled = -1, void this.requestMeasure();
        this.measureScheduled = 0, ee && this.observer.forceFlush();
        let Pe = null,
          Ne = this.viewState.scrollParent,
          Me = this.viewState.getScrollOffset(),
          {
            scrollAnchorPos: qe,
            scrollAnchorHeight: ye
          } = this.viewState;
        Math.abs(Me - this.viewState.scrollOffset) > 1 && (ye = -1), this.viewState.scrollAnchorHeight = -1;
        try {
          for (let ee = 0;; ee++) {
            if (ye < 0)
              if (yP(Ne || this.win)) qe = -1, ye = this.viewState.heightMap.height;
              else {
                let ee = this.viewState.scrollAnchorAt(Me);
                qe = ee.from, ye = ee.top
              } this.updateState = 1;
            let te = this.viewState.measure();
            if (!te && !this.measureRequests.length && null == this.viewState.scrollTarget) break;
            if (ee > 5) {
              console.warn(this.measureRequests.length ? "Measure loop restarted more than 5 times" : "Viewport failed to stabilize");
              break
            }
            let le = [];
            4 & te || ([this.measureRequests, le] = [le, this.measureRequests]);
            let se = le.map((ee => {
                try {
                  return ee.read(this)
                } catch (Pe) {
                  return CP(this.state, Pe), Wq
                }
              })),
              Qe = QN.create(this, this.state, []),
              xe = !1;
            Qe.flags |= te, Pe ? Pe.flags |= te : Pe = Qe, this.updateState = 2, Qe.empty || (this.updatePlugins(Qe), this.inputState.update(Qe), this.updateAttrs(), xe = this.docView.update(Qe), xe && this.docViewUpdate());
            for (let ee = 0; ee < le.length; ee++)
              if (se[ee] != Wq) try {
                let Pe = le[ee];
                Pe.write && Pe.write(se[ee], this)
              } catch (Ye) {
                CP(this.state, Ye)
              }
            if (xe && this.docView.updateSelection(!0), !Qe.viewportChanged && 0 == this.measureRequests.length) {
              if (this.viewState.editorHeight) {
                if (this.viewState.scrollTarget) {
                  this.docView.scrollIntoView(this.viewState.scrollTarget), this.viewState.scrollTarget = null, ye = -1;
                  continue
                } {
                  let ee = ((qe < 0 ? this.viewState.heightMap.height : this.viewState.lineBlockAt(qe).top) - ye) / this.scaleY;
                  if ((ee > 1 || ee < -1) && (Ne == this.scrollDOM || this.hasFocus || Math.max(this.inputState.lastWheelEvent, this.inputState.lastTouchTime) > Date.now() - 100)) {
                    Me += ee, Ne ? Ne.scrollTop += ee : this.win.scrollBy(0, ee), ye = -1;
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
        if (Pe && !Pe.empty)
          for (let te of this.state.facet(AP)) te(Pe)
      }
      get themeClasses() {
        return Lq + " " + (this.state.facet(Rq) ? hq : mq) + " " + this.state.facet(xq)
      }
      updateAttrs() {
        let ee = Dq(this, aP, {
            class: "cm-editor" + (this.hasFocus ? " cm-focused " : " ") + this.themeClasses
          }),
          Pe = {
            spellcheck: "false",
            autocorrect: "off",
            autocapitalize: "off",
            writingsuggestions: "false",
            translate: "no",
            contenteditable: this.state.facet(fP) ? "true" : "false",
            class: "cm-content",
            style: `${Ze.tabSize}: ${this.state.tabSize}`,
            role: "textbox",
            "aria-multiline": "true"
          };
        this.state.readOnly && (Pe["aria-readonly"] = "true"), Dq(this, bP, Pe);
        let Ne = this.observer.ignore((() => {
          let Ne = We(this.contentDOM, this.contentAttrs, Pe),
            Me = We(this.dom, this.editorAttrs, ee);
          return Ne || Me
        }));
        return this.editorAttrs = ee, this.contentAttrs = Pe, Ne
      }
      showAnnouncements(ee) {
        let Pe = !0;
        for (let Ne of ee)
          for (let ee of Ne.effects)
            if (ee.is(Kq.announce)) {
              Pe && (this.announceDOM.textContent = ""), Pe = !1, this.announceDOM.appendChild(document.createElement("div")).textContent = ee.value
            }
      }
      mountStyles() {
        this.styleModules = this.state.facet(lN);
        let ee = this.state.facet(Kq.cspNonce);
        qe.e.mount(this.root, this.styleModules.concat(Xq).reverse(), ee ? {
          nonce: ee
        } : void 0)
      }
      readMeasured() {
        if (2 == this.updateState) throw new Error("Reading the editor layout isn't allowed during an update");
        0 == this.updateState && this.measureScheduled > -1 && this.measure(!1)
      }
      requestMeasure(ee) {
        if (this.measureScheduled < 0 && (this.measureScheduled = this.win.requestAnimationFrame((() => this.measure()))), ee) {
          if (this.measureRequests.indexOf(ee) > -1) return;
          if (null != ee.key)
            for (let Pe = 0; Pe < this.measureRequests.length; Pe++)
              if (this.measureRequests[Pe].key === ee.key) return void(this.measureRequests[Pe] = ee);
          this.measureRequests.push(ee)
        }
      }
      plugin(ee) {
        let Pe = this.pluginMap.get(ee);
        return (void 0 === Pe || Pe && Pe.plugin != ee) && this.pluginMap.set(ee, Pe = this.plugins.find((Pe => Pe.plugin == ee)) || null), Pe && Pe.update(this).value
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
      elementAtHeight(ee) {
        return this.readMeasured(), this.viewState.elementAtHeight(ee)
      }
      lineBlockAtHeight(ee) {
        return this.readMeasured(), this.viewState.lineBlockAtHeight(ee)
      }
      get viewportLineBlocks() {
        return this.viewState.viewportLines
      }
      lineBlockAt(ee) {
        return this.viewState.lineBlockAt(ee)
      }
      get contentHeight() {
        return this.viewState.contentHeight
      }
      moveByChar(ee, Pe, Ne) {
        return fN(this, ee, rN(this, ee, Pe, Ne))
      }
      moveByGroup(ee, Pe) {
        return fN(this, ee, rN(this, ee, Pe, (Pe => function(ee, Pe, Ne) {
          let qe = ee.state.charCategorizer(Pe),
            ye = qe(Ne);
          return ee => {
            let Pe = qe(ee);
            return ye == Me.m.Space && (ye = Pe), ye == Pe
          }
        }(this, ee.head, Pe))))
      }
      visualLineSide(ee, Pe) {
        let Ne = this.bidiSpans(ee),
          qe = this.textDirectionAt(ee.from),
          ye = Ne[Pe ? Ne.length - 1 : 0];
        return Me.q.cursor(ye.side(Pe, qe) + ee.from, ye.forward(!Pe, qe) ? 1 : -1)
      }
      moveToLineBoundary(ee, Pe) {
        return function(ee, Pe, Ne, qe) {
          let ye = GN(ee, Pe.head, Pe.assoc || -1),
            Ye = qe && ye.type == Je.Text && (ee.lineWrapping || ye.widgetLineBreaks) ? ee.coordsAtPos(Pe.assoc < 0 && Pe.head > ye.from ? Pe.head - 1 : Pe.head) : null;
          if (Ye) {
            let Pe = ee.dom.getBoundingClientRect(),
              qe = ee.textDirectionAt(ye.from),
              te = ee.posAtCoords({
                x: Ne == (qe == sP.LTR) ? Pe.right - 1 : Pe.left + 1,
                y: (Ye.top + Ye.bottom) / 2
              });
            if (null != te) return Me.q.cursor(te, Ne ? -1 : 1)
          }
          return Me.q.cursor(Ne ? ye.to : ye.from, Ne ? -1 : 1)
        }(this, ee, Pe, !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2])
      }
      moveVertically(ee, Pe, Ne) {
        return fN(this, ee, function(ee, Pe, Ne, qe) {
          let ye = Pe.head,
            Ye = Ne ? 1 : -1;
          if (ye == (Ne ? ee.state.doc.length : 0)) return Me.q.cursor(ye, Pe.assoc);
          let te, le = Pe.goalColumn,
            se = ee.contentDOM.getBoundingClientRect(),
            Qe = ee.coordsAtPos(ye, Pe.assoc || ((Pe.empty ? Ne : Pe.head == Pe.from) ? 1 : -1)),
            xe = ee.documentTop;
          if (Qe) null == le && (le = Qe.left - se.left), te = Ye < 0 ? Qe.top : Qe.bottom;
          else {
            let Pe = ee.viewState.lineBlockAt(ye);
            null == le && (le = Math.min(se.right - se.left, ee.defaultCharacterWidth * (ye - Pe.from))), te = (Ye < 0 ? Pe.top : Pe.bottom) + xe
          }
          let Re = se.left + le,
            Le = ee.viewState.heightOracle.textHeight >> 1,
            me = null !== qe && void 0 !== qe ? qe : Le;
          for (let he = 0;; he += Le) {
            let Pe = te + (me + he) * Ye,
              qe = iN(ee, {
                x: Re,
                y: Pe
              }, !1, Ye);
            if (Ne ? Pe > se.bottom : Pe < se.top) return Me.q.cursor(qe.pos, qe.assoc);
            let ye = ee.coordsAtPos(qe.pos, qe.assoc),
              Qe = ye ? (ye.top + ye.bottom) / 2 : 0;
            if (!ye || (Ne ? Qe > te : Qe < te)) return Me.q.cursor(qe.pos, qe.assoc, void 0, le)
          }
        }(this, ee, Pe, Ne))
      }
      domAtPos(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return this.docView.domAtPos(ee, Pe)
      }
      posAtDOM(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.docView.posFromDOM(ee, Pe)
      }
      posAtCoords(ee) {
        let Pe = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this.readMeasured();
        let Ne = iN(this, ee, Pe);
        return Ne && Ne.pos
      }
      posAndSideAtCoords(ee) {
        let Pe = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        return this.readMeasured(), iN(this, ee, Pe)
      }
      coordsAtPos(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.readMeasured();
        let Ne = this.docView.coordsAt(ee, Pe);
        if (!Ne || Ne.left == Ne.right) return Ne;
        let Me = this.state.doc.lineAt(ee),
          qe = this.bidiSpans(Me);
        return ie(Ne, qe[dP.find(qe, ee - Me.from, -1, Pe)].dir == sP.LTR == Pe > 0)
      }
      coordsForChar(ee) {
        return this.readMeasured(), this.docView.coordsForChar(ee)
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
      textDirectionAt(ee) {
        return !this.state.facet(TP) || ee < this.viewport.from || ee > this.viewport.to ? this.textDirection : (this.readMeasured(), this.docView.textDirectionAt(ee))
      }
      get lineWrapping() {
        return this.viewState.heightOracle.lineWrapping
      }
      bidiSpans(ee) {
        if (ee.length > zq) return KP(ee.length);
        let Pe, Ne = this.textDirectionAt(ee.from);
        for (let qe of this.bidiCache)
          if (qe.from == ee.from && qe.dir == Ne && (qe.fresh || VP(qe.isolates, Pe = yN(this, ee)))) return qe.order;
        Pe || (Pe = yN(this, ee));
        let Me = jP(ee.text, Ne, Pe);
        return this.bidiCache.push(new kq(ee.from, ee.to, Ne, Pe, !0, Me)), Me
      }
      get hasFocus() {
        var ee;
        return (this.dom.ownerDocument.hasFocus() || Ze.safari && (null === (ee = this.inputState) || void 0 === ee ? void 0 : ee.lastContextMenu) > Date.now() - 3e4) && this.root.activeElement == this.contentDOM
      }
      focus() {
        this.observer.ignore((() => {
          NP(this.contentDOM), this.docView.updateSelection()
        }))
      }
      setRoot(ee) {
        this._root != ee && (this._root = ee, this.observer.setWindow((9 == ee.nodeType ? ee : ee.ownerDocument).defaultView || window), this.mountStyles())
      }
      destroy() {
        this.root.activeElement == this.contentDOM && this.contentDOM.blur();
        for (let ee of this.plugins) ee.destroy(this);
        this.plugins = [], this.inputState.destroy(), this.docView.destroy(), this.dom.remove(), this.observer.destroy(), this.measureScheduled > -1 && this.win.cancelAnimationFrame(this.measureScheduled), this.destroyed = !0
      }
      static scrollIntoView(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        var Ne, qe, ye, Ye;
        return rP.of(new GP("number" == typeof ee ? Me.q.cursor(ee) : ee, null !== (Ne = Pe.y) && void 0 !== Ne ? Ne : "nearest", null !== (qe = Pe.x) && void 0 !== qe ? qe : "nearest", null !== (ye = Pe.yMargin) && void 0 !== ye ? ye : 5, null !== (Ye = Pe.xMargin) && void 0 !== Ye ? Ye : 5))
      }
      scrollSnapshot() {
        let {
          scrollTop: ee,
          scrollLeft: Pe
        } = this.scrollDOM, Ne = this.viewState.scrollAnchorAt(ee);
        return rP.of(new GP(Me.q.cursor(Ne.from), "start", "start", Ne.top - ee, Pe, !0))
      }
      setTabFocusMode(ee) {
        null == ee ? this.inputState.tabFocusMode = this.inputState.tabFocusMode < 0 ? 0 : -1 : "boolean" == typeof ee ? this.inputState.tabFocusMode = ee ? 0 : -1 : 0 != this.inputState.tabFocusMode && (this.inputState.tabFocusMode = Date.now() + ee)
      }
      static domEventHandlers(ee) {
        return OP.define((() => ({})), {
          eventHandlers: ee
        })
      }
      static domEventObservers(ee) {
        return OP.define((() => ({})), {
          eventObservers: ee
        })
      }
      static theme(ee, Pe) {
        let Ne = qe.e.newName(),
          Me = [xq.of(Ne), lN.of(Hq(`.${Ne}`, ee))];
        return Pe && Pe.dark && Me.push(Rq.of(!0)), Me
      }
      static baseTheme(ee) {
        return Me.D.lowest(lN.of(Hq("." + Lq, ee, uq)))
      }
      static findFromDOM(ee) {
        var Pe;
        let Ne = ee.querySelector(".cm-content"),
          Me = Ne && RN.get(Ne) || RN.get(ee);
        return (null === (Pe = null === Me || void 0 === Me ? void 0 : Me.root) || void 0 === Pe ? void 0 : Pe.view) || null
      }
    }
    Kq.styleModule = lN, Kq.inputHandler = nP, Kq.clipboardInputFilter = wP, Kq.clipboardOutputFilter = EP, Kq.scrollHandler = gP, Kq.focusChangeEffect = UP, Kq.perLineTextDirection = TP, Kq.exceptionSink = pP, Kq.updateListener = AP, Kq.editable = fP, Kq.mouseSelectionStyle = vP, Kq.dragMovesSelection = JP, Kq.clickAddsSelectionRange = DP, Kq.IP = eN, Kq.blockWrappers = PN, Kq.outerDecorations = NN, Kq.atomicRanges = MN, Kq.bidiIsolatedRanges = qN, Kq.cursorScrollMargin = Me.y.define({
      combine: ee => {
        let Pe = 5,
          Ne = 5;
        for (let Me of ee) "number" == typeof Me ? Pe = Ne = Me : ({
          x: Pe,
          y: Ne
        } = Me);
        return {
          x: Pe,
          y: Ne
        }
      }
    }), Kq.scrollMargins = YN, Kq.darkTheme = Rq, Kq.cspNonce = Me.y.define({
      combine: ee => ee.length ? ee[0] : ""
    }), Kq.contentAttributes = bP, Kq.editorAttributes = aP, Kq.lineWrapping = Kq.contentAttributes.of({
      class: "cm-lineWrapping"
    }), Kq.announce = Me.L.define();
    const zq = 4096,
      Wq = {};
    class kq {
      constructor(ee, Pe, Ne, Me, qe, ye) {
        this.from = ee, this.to = Pe, this.dir = Ne, this.isolates = Me, this.fresh = qe, this.order = ye
      }
      static update(ee, Pe) {
        if (Pe.empty && !ee.some((ee => ee.fresh))) return ee;
        let Ne = [],
          Me = ee.length ? ee[ee.length - 1].dir : sP.LTR;
        for (let qe = Math.max(0, ee.length - 10); qe < ee.length; qe++) {
          let ye = ee[qe];
          ye.dir != Me || Pe.touchesRange(ye.from, ye.to) || Ne.push(new kq(Pe.mapPos(ye.from, 1), Pe.mapPos(ye.to, -1), ye.dir, ye.isolates, !1, ye.order))
        }
        return Ne
      }
    }

    function Dq(ee, Pe, Ne) {
      for (let Me = ee.state.facet(Pe), qe = Me.length - 1; qe >= 0; qe--) {
        let Pe = Me[qe],
          ye = "function" == typeof Pe ? Pe(ee) : Pe;
        ye && je(ye, Ne)
      }
      return Ne
    }
    const Jq = Ze.mac ? "mac" : Ze.windows ? "win" : Ze.linux ? "linux" : "key";

    function vq(ee, Pe, Ne) {
      return Pe.altKey && (ee = "Alt-" + ee), Pe.ctrlKey && (ee = "Ctrl-" + ee), Pe.metaKey && (ee = "Meta-" + ee), !1 !== Ne && Pe.shiftKey && (ee = "Shift-" + ee), ee
    }
    const pq = Me.D.default(Kq.domEventHandlers({
        keydown: (ee, Pe) => gq(Uq(Pe.state), ee, Pe, "editor")
      })),
      Aq = Me.y.define({
        enables: pq
      }),
      nq = new WeakMap;

    function Uq(ee) {
      let Pe = ee.facet(Aq),
        Ne = nq.get(Pe);
      return Ne || nq.set(Pe, Ne = function(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Jq,
          Ne = Object.create(null),
          Me = Object.create(null),
          qe = (ee, Pe) => {
            let Ne = Me[ee];
            if (null == Ne) Me[ee] = Pe;
            else if (Ne != Pe) throw new Error("Key binding " + ee + " is used both as a regular binding and as a multi-stroke prefix")
          },
          ye = (ee, Me, ye, Ye, te) => {
            var le, se;
            let Qe = Ne[ee] || (Ne[ee] = Object.create(null)),
              xe = Me.split(/ (?!$)/).map((ee => function(ee, Pe) {
                const Ne = ee.split(/-(?!$)/);
                let Me, qe, ye, Ye, te = Ne[Ne.length - 1];
                "Space" == te && (te = " ");
                for (let le = 0; le < Ne.length - 1; ++le) {
                  const ee = Ne[le];
                  if (/^(cmd|meta|m)$/i.test(ee)) Ye = !0;
                  else if (/^a(lt)?$/i.test(ee)) Me = !0;
                  else if (/^(c|ctrl|control)$/i.test(ee)) qe = !0;
                  else if (/^s(hift)?$/i.test(ee)) ye = !0;
                  else {
                    if (!/^mod$/i.test(ee)) throw new Error("Unrecognized modifier name: " + ee);
                    "mac" == Pe ? Ye = !0 : qe = !0
                  }
                }
                return Me && (te = "Alt-" + te), qe && (te = "Ctrl-" + te), Ye && (te = "Meta-" + te), ye && (te = "Shift-" + te), te
              }(ee, Pe)));
            for (let Pe = 1; Pe < xe.length; Pe++) {
              let Ne = xe.slice(0, Pe).join(" ");
              qe(Ne, !0), Qe[Ne] || (Qe[Ne] = {
                preventDefault: !0,
                stopPropagation: !1,
                run: [Pe => {
                  let Me = Eq = {
                    view: Pe,
                    prefix: Ne,
                    scope: ee
                  };
                  return setTimeout((() => {
                    Eq == Me && (Eq = null)
                  }), Tq), !0
                }]
              })
            }
            let Re = xe.join(" ");
            qe(Re, !1);
            let Le = Qe[Re] || (Qe[Re] = {
              preventDefault: !1,
              stopPropagation: !1,
              run: (null === (se = null === (le = Qe._any) || void 0 === le ? void 0 : le.run) || void 0 === se ? void 0 : se.slice()) || []
            });
            ye && Le.run.push(ye), Ye && (Le.preventDefault = !0), te && (Le.stopPropagation = !0)
          };
        for (let Ye of ee) {
          let ee = Ye.scope ? Ye.scope.split(" ") : ["editor"];
          if (Ye.any)
            for (let Pe of ee) {
              let ee = Ne[Pe] || (Ne[Pe] = Object.create(null));
              ee._any || (ee._any = {
                preventDefault: !1,
                stopPropagation: !1,
                run: []
              });
              let {
                any: Me
              } = Ye;
              for (let Pe in ee) ee[Pe].run.push((ee => Me(ee, oq)))
            }
          let Me = Ye[Pe] || Ye.key;
          if (Me)
            for (let Pe of ee) ye(Pe, Me, Ye.run, Ye.preventDefault, Ye.stopPropagation), Ye.shift && ye(Pe, "Shift-" + Me, Ye.shift, Ye.preventDefault, Ye.stopPropagation)
        }
        return Ne
      }(Pe.reduce(((ee, Pe) => ee.concat(Pe)), []))), Ne
    }

    function wq(ee, Pe, Ne) {
      return gq(Uq(ee.state), Pe, ee, Ne)
    }
    let Eq = null;
    const Tq = 4e3;
    let oq = null;

    function gq(ee, Pe, Ne, qe) {
      oq = Pe;
      let se = function(ee) {
          var Pe = !(te && ee.metaKey && ee.shiftKey && !ee.ctrlKey && !ee.altKey || le && ee.shiftKey && ee.key && 1 == ee.key.length || "Unidentified" == ee.key) && ee.key || (ee.shiftKey ? Ye : ye)[ee.keyCode] || ee.key || "Unidentified";
          return "Esc" == Pe && (Pe = "Escape"), "Del" == Pe && (Pe = "Delete"), "Left" == Pe && (Pe = "ArrowLeft"), "Up" == Pe && (Pe = "ArrowUp"), "Right" == Pe && (Pe = "ArrowRight"), "Down" == Pe && (Pe = "ArrowDown"), Pe
        }(Pe),
        Qe = (0, Me.W)(se, 0),
        xe = (0, Me.Y)(Qe) == se.length && " " != se,
        Re = "",
        Le = !1,
        me = !1,
        he = !1;
      Eq && Eq.view == Ne && Eq.scope == qe && (Re = Eq.prefix + " ", LM.indexOf(Pe.keyCode) < 0 && (me = !0, Eq = null));
      let ue, He, Xe = new Set,
        de = ee => {
          if (ee) {
            for (let Pe of ee.run)
              if (!Xe.has(Pe) && (Xe.add(Pe), Pe(Ne))) return ee.stopPropagation && (he = !0), !0;
            ee.preventDefault && (ee.stopPropagation && (he = !0), me = !0)
          }
          return !1
        },
        Ve = ee[qe];
      return Ve && (de(Ve[Re + vq(se, Pe, !xe)]) ? Le = !0 : !xe || !(Pe.altKey || Pe.metaKey || Pe.ctrlKey) || Ze.windows && Pe.ctrlKey && Pe.altKey || Ze.mac && Pe.altKey && !Pe.ctrlKey && !Pe.metaKey || !(ue = ye[Pe.keyCode]) || ue == se ? xe && Pe.shiftKey && de(Ve[Re + vq(se, Pe, !0)]) && (Le = !0) : (de(Ve[Re + vq(ue, Pe, !0)]) || Pe.shiftKey && (He = Ye[Pe.keyCode]) != se && He != ue && de(Ve[Re + vq(He, Pe, !1)])) && (Le = !0), !Le && de(Ve._any) && (Le = !0)), me && (Le = !0), Le && he && Pe.stopPropagation(), oq = null, Le
    }
    class Gq {
      constructor(ee, Pe, Ne, Me, qe) {
        this.className = ee, this.left = Pe, this.top = Ne, this.width = Me, this.height = qe
      }
      draw() {
        let ee = document.createElement("div");
        return ee.className = this.className, this.adjust(ee), ee
      }
      update(ee, Pe) {
        return Pe.className == this.className && (this.adjust(ee), !0)
      }
      adjust(ee) {
        ee.style.left = this.left + "px", ee.style.top = this.top + "px", null != this.width && (ee.style.width = this.width + "px"), ee.style.height = this.height + "px"
      }
      eq(ee) {
        return this.left == ee.left && this.top == ee.top && this.width == ee.width && this.height == ee.height && this.className == ee.className
      }
      static forRange(ee, Pe, Ne) {
        if (Ne.empty) {
          let Me = ee.coordsAtPos(Ne.head, Ne.assoc || 1);
          if (!Me) return [];
          let qe = rq(ee);
          return [new Gq(Pe, Me.left - qe.left, Me.top - qe.top, null, Me.bottom - Me.top)]
        }
        return function(ee, Pe, Ne) {
          if (Ne.to <= ee.viewport.from || Ne.from >= ee.viewport.to) return [];
          let Me = Math.max(Ne.from, ee.viewport.from),
            qe = Math.min(Ne.to, ee.viewport.to),
            ye = ee.textDirection == sP.LTR,
            Ye = ee.contentDOM,
            te = Ye.getBoundingClientRect(),
            le = rq(ee),
            se = Ye.querySelector(".cm-line"),
            Qe = se && window.getComputedStyle(se),
            xe = te.left + (Qe ? parseInt(Qe.paddingLeft) + Math.min(0, parseInt(Qe.textIndent)) : 0),
            Re = te.right - (Qe ? parseInt(Qe.paddingRight) : 0),
            Le = GN(ee, Me, 1),
            me = GN(ee, qe, -1),
            he = Le.type == Je.Text ? Le : null,
            ue = me.type == Je.Text ? me : null;
          he && (ee.lineWrapping || Le.widgetLineBreaks) && (he = Bq(ee, Me, 1, he));
          ue && (ee.lineWrapping || me.widgetLineBreaks) && (ue = Bq(ee, qe, -1, ue));
          if (he && ue && he.from == ue.from && he.to == ue.to) return Xe(de(Ne.from, Ne.to, he));
          {
            let Pe = he ? de(Ne.from, null, he) : Ve(Le, !1),
              Me = ue ? de(null, Ne.to, ue) : Ve(me, !0),
              qe = [];
            return (he || Le).to < (ue || me).from - (he && ue ? 1 : 0) || Le.widgetLineBreaks > 1 && Pe.bottom + ee.defaultLineHeight / 2 < Me.top ? qe.push(He(xe, Pe.bottom, Re, Me.top)) : Pe.bottom < Me.top && ee.elementAtHeight((Pe.bottom + Me.top) / 2).type == Je.Text && (Pe.bottom = Me.top = (Pe.bottom + Me.top) / 2), Xe(Pe).concat(qe).concat(Xe(Me))
          }

          function He(ee, Ne, Me, qe) {
            return new Gq(Pe, ee - le.left, Ne - le.top, Math.max(0, Me - ee), qe - Ne)
          }

          function Xe(ee) {
            let {
              top: Pe,
              bottom: Ne,
              horizontal: Me
            } = ee, qe = [];
            for (let ye = 0; ye < Me.length; ye += 2) qe.push(He(Me[ye], Pe, Me[ye + 1], Ne));
            return qe
          }

          function de(Pe, Ne, Me) {
            let qe = 1e9,
              Ye = -1e9,
              te = [];

            function le(Pe, Ne, le, se, Qe) {
              let Le = ee.coordsAtPos(Pe, Pe == Me.to ? -2 : 2),
                me = ee.coordsAtPos(le, le == Me.from ? 2 : -2);
              Le && me && (qe = Math.min(Le.top, me.top, qe), Ye = Math.max(Le.bottom, me.bottom, Ye), Qe == sP.LTR ? te.push(ye && Ne ? xe : Le.left, ye && se ? Re : me.right) : te.push(!ye && se ? xe : me.left, !ye && Ne ? Re : Le.right))
            }
            let se = null !== Pe && void 0 !== Pe ? Pe : Me.from,
              Qe = null !== Ne && void 0 !== Ne ? Ne : Me.to;
            for (let ye of ee.pNe)
              if (ye.to > se && ye.from < Qe)
                for (let Me = Math.max(ye.from, se), qe = Math.min(ye.to, Qe);;) {
                  let ye = ee.state.doc.lineAt(Me);
                  for (let Ye of ee.bidiSpans(ye)) {
                    let ee = Ye.from + ye.from,
                      te = Ye.to + ye.from;
                    if (ee >= qe) break;
                    te > Me && le(Math.max(ee, Me), null == Pe && ee <= se, Math.min(te, qe), null == Ne && te >= Qe, Ye.dir)
                  }
                  if (Me = ye.to + 1, Me >= qe) break
                }
            return 0 == te.length && le(se, null == Pe, Qe, null == Ne, ee.textDirection), {
              top: qe,
              bottom: Ye,
              horizontal: te
            }
          }

          function Ve(ee, Pe) {
            let Ne = te.top + (Pe ? ee.top : ee.bottom);
            return {
              top: Ne,
              bottom: Ne,
              horizontal: []
            }
          }
        }(ee, Pe, Ne)
      }
    }

    function rq(ee) {
      let Pe = ee.scrollDOM.getBoundingClientRect();
      return {
        left: (ee.textDirection == sP.LTR ? Pe.left : Pe.right - ee.scrollDOM.clientWidth * ee.scaleX) - ee.scrollDOM.scrollLeft * ee.scaleX,
        top: Pe.top - ee.scrollDOM.scrollTop * ee.scaleY
      }
    }

    function Bq(ee, Pe, Ne, Me) {
      let qe = ee.coordsAtPos(Pe, 2 * Ne);
      if (!qe) return Me;
      let ye = ee.dom.getBoundingClientRect(),
        Ye = (qe.top + qe.bottom) / 2,
        te = ee.posAtCoords({
          x: ye.left + 1,
          y: Ye
        }),
        le = ee.posAtCoords({
          x: ye.right - 1,
          y: Ye
        });
      return null == te || null == le ? Me : {
        from: Math.max(Me.from, Math.min(te, le)),
        to: Math.min(Me.to, Math.max(te, le))
      }
    }
    class Cq {
      constructor(ee, Pe) {
        this.view = ee, this.layer = Pe, this.drawn = [], this.scaleX = 1, this.scaleY = 1, this.measureReq = {
          read: this.measure.bind(this),
          write: this.draw.bind(this)
        }, this.dom = ee.scrollDOM.appendChild(document.createElement("div")), this.dom.classList.add("cm-layer"), Pe.above && this.dom.classList.add("cm-layer-above"), Pe.class && this.dom.classList.add(Pe.class), this.scale(), this.dom.setAttribute("aria-hidden", "true"), this.setOrder(ee.state), ee.requestMeasure(this.measureReq), Pe.mount && Pe.mount(this.dom, ee)
      }
      update(ee) {
        ee.startState.facet(fq) != ee.state.facet(fq) && this.setOrder(ee.state), (this.layer.update(ee, this.dom) || ee.geometryChanged) && (this.scale(), ee.view.requestMeasure(this.measureReq))
      }
      docViewUpdate(ee) {
        !1 !== this.layer.updateOnDocViewUpdate && ee.requestMeasure(this.measureReq)
      }
      setOrder(ee) {
        let Pe = 0,
          Ne = ee.facet(fq);
        for (; Pe < Ne.length && Ne[Pe] != this.layer;) Pe++;
        this.dom.style.zIndex = String((this.layer.above ? 150 : -1) - Pe)
      }
      measure() {
        return this.layer.markers(this.view)
      }
      scale() {
        let {
          scaleX: ee,
          scaleY: Pe
        } = this.view;
        ee == this.scaleX && Pe == this.scaleY || (this.scaleX = ee, this.scaleY = Pe, this.dom.style.transform = `scale(${1/ee}, ${1/Pe})`)
      }
      draw(ee) {
        if (ee.length != this.drawn.length || ee.some(((ee, Pe) => {
            return Ne = ee, Me = this.drawn[Pe], !(Ne.constructor == Me.constructor && Ne.eq(Me));
            var Ne, Me
          }))) {
          let Pe = this.dom.firstChild,
            Ne = 0;
          for (let Me of ee) Me.update && Pe && Me.constructor && this.drawn[Ne].constructor && Me.update(Pe, this.drawn[Ne]) ? (Pe = Pe.nextSibling, Ne++) : this.dom.insertBefore(Me.draw(), Pe);
          for (; Pe;) {
            let ee = Pe.nextSibling;
            Pe.remove(), Pe = ee
          }
          this.drawn = ee, Ze.webkit && (this.dom.style.display = this.dom.firstChild ? "" : "none")
        }
      }
      destroy() {
        this.layer.destroy && this.layer.destroy(this.dom, this.view), this.dom.remove()
      }
    }
    const fq = Me.y.define();

    function Iq(ee) {
      return [OP.define((Pe => new Cq(Pe, ee))), fq.of(ee)]
    }
    const iq = Me.y.define({
      combine: ee => (0, Me.ab)(ee, {
        cursorBlinkRate: 1200,
        drawRangeCursor: !0,
        iosSelectionHandles: !0
      }, {
        cursorBlinkRate: (ee, Pe) => Math.min(ee, Pe),
        drawRangeCursor: (ee, Pe) => ee || Pe
      })
    });

    function Oq() {
      let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [iq.of(ee), aq, ey, Py, oP.of(!0)]
    }

    function cq(ee) {
      return ee.startState.facet(iq) != ee.state.facet(iq)
    }
    const aq = Iq({
      above: !0,
      markers(ee) {
        let {
          state: Pe
        } = ee, Ne = Pe.facet(iq), qe = [];
        for (let ye of Pe.selection.FR) {
          let Ye = ye == Pe.selection.main;
          if (ye.empty || Ne.drawRangeCursor && !(Ye && Ze.ios && Ne.iosSelectionHandles)) {
            let Pe = Ye ? "cm-cursor cm-cursor-primary" : "cm-cursor cm-cursor-secondary",
              Ne = ye.empty ? ye : Me.q.cursor(ye.head, ye.assoc);
            for (let Me of Gq.forRange(ee, Pe, Ne)) qe.push(Me)
          }
        }
        return qe
      },
      update(ee, Pe) {
        ee.transactions.some((ee => ee.selection)) && (Pe.style.animationName = "cm-blink" == Pe.style.animationName ? "cm-blink2" : "cm-blink");
        let Ne = cq(ee);
        return Ne && bq(ee.state, Pe), ee.docChanged || ee.selectionSet || Ne
      },
      mount(ee, Pe) {
        bq(Pe.state, ee)
      },
      class: "cm-cursorLayer"
    });

    function bq(ee, Pe) {
      Pe.style.animationDuration = ee.facet(iq).cursorBlinkRate + "ms"
    }
    const ey = Iq({
        above: !1,
        markers(ee) {
          let Pe = [],
            {
              main: Ne,
              FR: qe
            } = ee.state.selection;
          for (let Me of qe)
            if (!Me.empty)
              for (let Ne of Gq.forRange(ee, "cm-selectionBackground", Me)) Pe.push(Ne);
          if (Ze.ios && !Ne.empty && ee.state.facet(iq).iosSelectionHandles) {
            for (let qe of Gq.forRange(ee, "cm-selectionHandle cm-selectionHandle-start", Me.q.cursor(Ne.from, 1))) Pe.push(qe);
            for (let qe of Gq.forRange(ee, "cm-selectionHandle cm-selectionHandle-end", Me.q.cursor(Ne.to, 1))) Pe.push(qe)
          }
          return Pe
        },
        update: (ee, Pe) => ee.docChanged || ee.selectionSet || ee.viewportChanged || cq(ee),
        class: "cm-selectionLayer"
      }),
      Py = Me.D.highest(Kq.theme({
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
      Ny = Me.L.define({
        map: (ee, Pe) => null == ee ? null : Pe.mapPos(ee)
      }),
      My = Me.M.define({
        create: () => null,
        update: (ee, Pe) => (null != ee && (ee = Pe.changes.mapPos(ee)), Pe.effects.reduce(((ee, Pe) => Pe.is(Ny) ? Pe.value : ee), ee))
      }),
      qy = OP.fromClass(class {
        constructor(ee) {
          this.view = ee, this.cursor = null, this.measureReq = {
            read: this.readPos.bind(this),
            write: this.drawCursor.bind(this)
          }
        }
        update(ee) {
          var Pe;
          let Ne = ee.state.field(My);
          null == Ne ? null != this.cursor && (null === (Pe = this.cursor) || void 0 === Pe || Pe.remove(), this.cursor = null) : (this.cursor || (this.cursor = this.view.scrollDOM.appendChild(document.createElement("div")), this.cursor.className = "cm-dropCursor"), (ee.startState.field(My) != Ne || ee.docChanged || ee.geometryChanged) && this.view.requestMeasure(this.measureReq))
        }
        readPos() {
          let {
            view: ee
          } = this, Pe = ee.state.field(My), Ne = null != Pe && ee.coordsAtPos(Pe);
          if (!Ne) return null;
          let Me = ee.scrollDOM.getBoundingClientRect();
          return {
            left: Ne.left - Me.left + ee.scrollDOM.scrollLeft * ee.scaleX,
            top: Ne.top - Me.top + ee.scrollDOM.scrollTop * ee.scaleY,
            height: Ne.bottom - Ne.top
          }
        }
        drawCursor(ee) {
          if (this.cursor) {
            let {
              scaleX: Pe,
              scaleY: Ne
            } = this.view;
            ee ? (this.cursor.style.left = ee.left / Pe + "px", this.cursor.style.top = ee.top / Ne + "px", this.cursor.style.height = ee.height / Ne + "px") : this.cursor.style.left = "-100000px"
          }
        }
        destroy() {
          this.cursor && this.cursor.remove()
        }
        setDropPos(ee) {
          this.view.state.field(My) != ee && this.view.dispatch({
            effects: Ny.of(ee)
          })
        }
      }, {
        eventObservers: {
          dragover(ee) {
            this.setDropPos(this.view.posAtCoords({
              x: ee.clientX,
              y: ee.clientY
            }))
          },
          dragleave(ee) {
            ee.target != this.view.contentDOM && this.view.contentDOM.contains(ee.relatedTarget) || this.setDropPos(null)
          },
          dragend() {
            this.setDropPos(null)
          },
          drop() {
            this.setDropPos(null)
          }
        }
      });

    function yy() {
      return [My, qy]
    }

    function Yy(ee, Pe, Ne, Me, qe) {
      Pe.lastIndex = 0;
      for (let ye, Ye = ee.iterRange(Ne, Me), te = Ne; !Ye.next().done; te += Ye.value.length)
        if (!Ye.lineBreak)
          for (; ye = Pe.exec(Ye.value);) qe(te + ye.index, ye)
    }
    class ty {
      constructor(ee) {
        const {
          regexp: Pe,
          decoration: Ne,
          decorate: Me,
          boundary: qe,
          maxLength: ye = 1e3
        } = ee;
        if (!Pe.global) throw new RangeError("The regular expression given to MatchDecorator should have its 'g' flag set");
        if (this.regexp = Pe, Me) this.addMatch = (ee, Pe, Ne, qe) => Me(qe, Ne, Ne + ee[0].length, ee, Pe);
        else if ("function" == typeof Ne) this.addMatch = (ee, Pe, Me, qe) => {
          let ye = Ne(ee, Pe, Me);
          ye && qe(Me, Me + ee[0].length, ye)
        };
        else {
          if (!Ne) throw new RangeError("Either 'decorate' or 'decoration' should be provided to MatchDecorator");
          this.addMatch = (ee, Pe, Me, qe) => qe(Me, Me + ee[0].length, Ne)
        }
        this.boundary = qe, this.maxLength = ye
      }
      createDeco(ee) {
        let Pe = new Me.E,
          Ne = Pe.add.bind(Pe);
        for (let {
            from: Me,
            to: qe
          }
          of
          function(ee, Pe) {
            let Ne = ee.pNe;
            if (1 == Ne.length && Ne[0].from == ee.viewport.from && Ne[0].to == ee.viewport.to) return Ne;
            let Me = [];
            for (let {
                from: qe,
                to: ye
              }
              of Ne) qe = Math.max(ee.state.doc.lineAt(qe).from, qe - Pe), ye = Math.min(ee.state.doc.lineAt(ye).to, ye + Pe), Me.length && Me[Me.length - 1].to >= qe ? Me[Me.length - 1].to = ye : Me.push({
              from: qe,
              to: ye
            });
            return Me
          }(ee, this.maxLength)) Yy(ee.state.doc, this.regexp, Me, qe, ((Pe, Me) => this.addMatch(Me, ee, Pe, Ne)));
        return Pe.finish()
      }
      updateDeco(ee, Pe) {
        let Ne = 1e9,
          Me = -1;
        return ee.docChanged && ee.changes.iterChanges(((Pe, qe, ye, Ye) => {
          Ye >= ee.view.viewport.from && ye <= ee.view.viewport.to && (Ne = Math.min(ye, Ne), Me = Math.max(Ye, Me))
        })), ee.viewportMoved || Me - Ne > 1e3 ? this.createDeco(ee.view) : Me > -1 ? this.updateRange(ee.view, Pe.map(ee.changes), Ne, Me) : Pe
      }
      updateRange(ee, Pe, Ne, Me) {
        for (let qe of ee.pNe) {
          let ye = Math.max(qe.from, Ne),
            Ye = Math.min(qe.to, Me);
          if (Ye >= ye) {
            let Ne = ee.state.doc.lineAt(ye),
              Me = Ne.to < Ye ? ee.state.doc.lineAt(Ye) : Ne,
              te = Math.max(qe.from, Ne.from),
              le = Math.min(qe.to, Me.to);
            if (this.boundary) {
              for (; ye > Ne.from; ye--)
                if (this.boundary.test(Ne.text[ye - 1 - Ne.from])) {
                  te = ye;
                  break
                } for (; Ye < Me.to; Ye++)
                if (this.boundary.test(Me.text[Ye - Me.from])) {
                  le = Ye;
                  break
                }
            }
            let se, Qe = [],
              xe = (ee, Pe, Ne) => Qe.push(Ne.range(ee, Pe));
            if (Ne == Me)
              for (this.regexp.lastIndex = te - Ne.from;
                (se = this.regexp.exec(Ne.text)) && se.index < le - Ne.from;) this.addMatch(se, ee, se.index + Ne.from, xe);
            else Yy(ee.state.doc, this.regexp, te, le, ((Pe, Ne) => this.addMatch(Ne, ee, Pe, xe)));
            Pe = Pe.update({
              filterFrom: te,
              filterTo: le,
              filter: (ee, Pe) => ee < te || Pe > le,
              add: Qe
            })
          }
        }
        return Pe
      }
    }
    const ly = null != /x/.unicode ? "gu" : "g",
      sy = new RegExp("[\0-\b\n-\x1f\x7f-\x9f\xad\u061c\u200b\u200e\u200f\u2028\u2029\u202d\u202e\u2066\u2067\u2069\ufeff\ufff9-\ufffc]", ly),
      Qy = {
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
    let xy = null;
    const Ry = Me.y.define({
      combine(ee) {
        let Pe = (0, Me.ab)(ee, {
          render: null,
          specialChars: sy,
          addSpecialChars: null
        });
        return (Pe.replaceTabs = ! function() {
          var ee;
          if (null == xy && "undefined" != typeof document && document.body) {
            let Pe = document.body.style;
            xy = null != (null !== (ee = Pe.tabSize) && void 0 !== ee ? ee : Pe.MozTabSize)
          }
          return xy || !1
        }()) && (Pe.specialChars = new RegExp("\t|" + Pe.specialChars.source, ly)), Pe.addSpecialChars && (Pe.specialChars = new RegExp(Pe.specialChars.source + "|" + Pe.addSpecialChars.source, ly)), Pe
      }
    });

    function Ly() {
      let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [Ry.of(ee), my || (my = OP.fromClass(class {
        constructor(ee) {
          this.view = ee, this.IP = ve.none, this.decorationCache = Object.create(null), this.decorator = this.makeDecorator(ee.state.facet(Ry)), this.IP = this.decorator.createDeco(ee)
        }
        makeDecorator(ee) {
          return new ty({
            regexp: ee.specialChars,
            decoration: (Pe, Ne, qe) => {
              let {
                doc: ye
              } = Ne.state, Ye = (0, Me.W)(Pe[0], 0);
              if (9 == Ye) {
                let ee = ye.lineAt(qe),
                  Pe = Ne.state.tabSize,
                  Ye = (0, Me.db)(ee.text, Pe, qe - ee.from);
                return ve.replace({
                  widget: new uy((Pe - Ye % Pe) * this.view.defaultCharacterWidth / this.view.scaleX)
                })
              }
              return this.decorationCache[Ye] || (this.decorationCache[Ye] = ve.replace({
                widget: new hy(ee, Ye)
              }))
            },
            boundary: ee.replaceTabs ? void 0 : /[^]/
          })
        }
        update(ee) {
          let Pe = ee.state.facet(Ry);
          ee.startState.facet(Ry) != Pe ? (this.decorator = this.makeDecorator(Pe), this.IP = this.decorator.createDeco(ee.view)) : this.IP = this.decorator.updateDeco(ee, this.IP)
        }
      }, {
        IP: ee => ee.IP
      }))]
    }
    let my = null;
    class hy extends De {
      constructor(ee, Pe) {
        super(), this.options = ee, this.code = Pe
      }
      eq(ee) {
        return ee.code == this.code
      }
      toDOM(ee) {
        let Pe = function(ee) {
            return ee >= 32 ? "\u2022" : 10 == ee ? "\u2424" : String.fromCharCode(9216 + ee)
          }(this.code),
          Ne = ee.state.phrase("Control character") + " " + (Qy[this.code] || "0x" + this.code.toString(16)),
          Me = this.options.render && this.options.render(this.code, Ne, Pe);
        if (Me) return Me;
        let qe = document.createElement("span");
        return qe.textContent = Pe, qe.title = Ne, qe.setAttribute("aria-label", Ne), qe.className = "cm-specialChar", qe
      }
      ignoreEvent() {
        return !1
      }
    }
    class uy extends De {
      constructor(ee) {
        super(), this.width = ee
      }
      eq(ee) {
        return ee.width == this.width
      }
      toDOM() {
        let ee = document.createElement("span");
        return ee.textContent = "\t", ee.className = "cm-tab", ee.style.width = this.width + "px", ee
      }
      ignoreEvent() {
        return !1
      }
    }

    function Hy() {
      return dy
    }
    const Xy = ve.line({
        class: "cm-activeLine"
      }),
      dy = OP.fromClass(class {
        constructor(ee) {
          this.IP = this.getDeco(ee)
        }
        update(ee) {
          (ee.docChanged || ee.selectionSet) && (this.IP = this.getDeco(ee.view))
        }
        getDeco(ee) {
          let Pe = -1,
            Ne = [];
          for (let Me of ee.state.selection.FR) {
            let qe = ee.lineBlockAt(Me.head);
            qe.from > Pe && (Ne.push(Xy.range(qe.from)), Pe = qe.from)
          }
          return ve.set(Ne)
        }
      }, {
        IP: ee => ee.IP
      });
    class Vy extends De {
      constructor(ee) {
        super(), this.content = ee
      }
      toDOM(ee) {
        let Pe = document.createElement("span");
        return Pe.className = "cm-placeholder", Pe.style.pointerEvents = "none", Pe.appendChild("string" == typeof this.content ? document.createTextNode(this.content) : "function" == typeof this.content ? this.content(ee) : this.content.cloneNode(!0)), Pe.setAttribute("aria-hidden", "true"), Pe
      }
      coordsAt(ee) {
        let Pe = ee.firstChild ? Ge(ee.firstChild) : [];
        if (!Pe.length) return null;
        let Ne = window.getComputedStyle(ee.parentNode),
          Me = ie(Pe[0], "rtl" != Ne.direction),
          qe = parseInt(Ne.lineHeight);
        return Me.bottom - Me.top > 1.5 * qe ? {
          left: Me.left,
          right: Me.right,
          top: Me.top,
          bottom: Me.top + qe
        } : Me
      }
      ignoreEvent() {
        return !1
      }
    }

    function Fy(ee) {
      let Pe = OP.fromClass(class {
        constructor(Pe) {
          this.view = Pe, this.placeholder = ee ? ve.set([ve.widget({
            widget: new Vy(ee),
            side: 1
          }).range(0)]) : ve.none
        }
        get IP() {
          return this.view.state.doc.length ? ve.none : this.placeholder
        }
      }, {
        IP: ee => ee.IP
      });
      return "string" == typeof ee ? [Pe, Kq.contentAttributes.of({
        "aria-placeholder": ee
      })] : Pe
    }
    const Sy = 2e3;

    function Zy(ee, Pe) {
      let Ne = ee.posAtCoords({
          x: Pe.clientX,
          y: Pe.clientY
        }, !1),
        qe = ee.state.doc.lineAt(Ne),
        ye = Ne - qe.from,
        Ye = ye > Sy ? -1 : ye == qe.length ? function(ee, Pe) {
          let Ne = ee.coordsAtPos(ee.viewport.from);
          return Ne ? Math.round(Math.abs((Ne.left - Pe) / ee.defaultCharacterWidth)) : -1
        }(ee, Pe.clientX) : (0, Me.db)(qe.text, ee.state.tabSize, Ne - qe.from);
      return {
        line: qe.number,
        col: Ye,
        off: ye
      }
    }

    function jy(ee, Pe) {
      let Ne = Zy(ee, Pe),
        qe = ee.state.selection;
      return Ne ? {
        update(ee) {
          if (ee.docChanged) {
            let Pe = ee.changes.mapPos(ee.startState.doc.line(Ne.line).from),
              Me = ee.state.doc.lineAt(Pe);
            Ne = {
              line: Me.number,
              col: Ne.col,
              off: Math.min(Ne.off, Me.length)
            }, qe = qe.map(ee.changes)
          }
        },
        get(Pe, ye, Ye) {
          let te = Zy(ee, Pe);
          if (!te) return qe;
          let le = function(ee, Pe, Ne) {
            let qe = Math.min(Pe.line, Ne.line),
              ye = Math.max(Pe.line, Ne.line),
              Ye = [];
            if (Pe.off > Sy || Ne.off > Sy || Pe.col < 0 || Ne.col < 0) {
              let te = Math.min(Pe.off, Ne.off),
                le = Math.max(Pe.off, Ne.off);
              for (let Pe = qe; Pe <= ye; Pe++) {
                let Ne = ee.doc.line(Pe);
                Ne.length <= le && Ye.push(Me.q.range(Ne.from + te, Ne.to + le))
              }
            } else {
              let te = Math.min(Pe.col, Ne.col),
                le = Math.max(Pe.col, Ne.col);
              for (let Pe = qe; Pe <= ye; Pe++) {
                let Ne = ee.doc.line(Pe),
                  qe = (0, Me.jb)(Ne.text, te, ee.tabSize, !0);
                if (qe < 0) Ye.push(Me.q.cursor(Ne.to));
                else {
                  let Pe = (0, Me.jb)(Ne.text, le, ee.tabSize);
                  Ye.push(Me.q.range(Ne.from + qe, Ne.from + Pe))
                }
              }
            }
            return Ye
          }(ee.state, Ne, te);
          return le.length ? Ye ? Me.q.create(le.concat(qe.FR)) : Me.q.create(le) : qe
        }
      } : null
    }

    function Ky(ee) {
      let Pe = (null === ee || void 0 === ee ? void 0 : ee.eventFilter) || (ee => ee.altKey && 0 == ee.button);
      return Kq.mouseSelectionStyle.of(((ee, Ne) => Pe(Ne) ? jy(ee, Ne) : null))
    }
    const zy = {
        Alt: [18, ee => !!ee.altKey],
        Control: [17, ee => !!ee.ctrlKey],
        Shift: [16, ee => !!ee.shiftKey],
        Meta: [91, ee => !!ee.metaKey]
      },
      Wy = {
        style: "cursor: crosshair"
      };

    function ky() {
      let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        [Pe, Ne] = zy[ee.key || "Alt"],
        Me = OP.fromClass(class {
          constructor(ee) {
            this.view = ee, this.isDown = !1
          }
          set(ee) {
            this.isDown != ee && (this.isDown = ee, this.view.update([]))
          }
        }, {
          eventObservers: {
            keydown(ee) {
              this.set(ee.keyCode == Pe || Ne(ee))
            },
            keyup(ee) {
              ee.keyCode != Pe && Ne(ee) || this.set(!1)
            },
            mousemove(ee) {
              this.set(Ne(ee))
            }
          }
        });
      return [Me, Kq.contentAttributes.of((ee => {
        var Pe;
        return (null === (Pe = ee.plugin(Me)) || void 0 === Pe ? void 0 : Pe.isDown) ? Wy : null
      }))]
    }
    const Dy = "-10000px";
    class Jy {
      constructor(ee, Pe, Ne, Me) {
        this.facet = Pe, this.createTooltipView = Ne, this.removeTooltipView = Me, this.input = ee.state.facet(Pe), this.tooltips = this.input.filter((ee => ee));
        let qe = null;
        this.tooltipViews = this.tooltips.map((ee => qe = Ne(ee, qe)))
      }
      update(ee, Pe) {
        var Ne;
        let Me = ee.state.facet(this.facet),
          qe = Me.filter((ee => ee));
        if (Me === this.input) {
          for (let Pe of this.tooltipViews) Pe.update && Pe.update(ee);
          return !1
        }
        let ye = [],
          Ye = Pe ? [] : null;
        for (let te = 0; te < qe.length; te++) {
          let Ne = qe[te],
            Me = -1;
          if (Ne) {
            for (let ee = 0; ee < this.tooltips.length; ee++) {
              let Pe = this.tooltips[ee];
              Pe && Pe.create == Ne.create && (Me = ee)
            }
            if (Me < 0) ye[te] = this.createTooltipView(Ne, te ? ye[te - 1] : null), Ye && (Ye[te] = !!Ne.above);
            else {
              let Ne = ye[te] = this.tooltipViews[Me];
              Ye && (Ye[te] = Pe[Me]), Ne.update && Ne.update(ee)
            }
          }
        }
        for (let te of this.tooltipViews) ye.indexOf(te) < 0 && (this.removeTooltipView(te), null === (Ne = te.destroy) || void 0 === Ne || Ne.call(te));
        return Pe && (Ye.forEach(((ee, Ne) => Pe[Ne] = ee)), Pe.length = Ye.length), this.input = Me, this.tooltips = qe, this.tooltipViews = ye, !0
      }
    }

    function vy(ee) {
      let Pe = ee.dom.ownerDocument.documentElement;
      return {
        top: 0,
        left: 0,
        bottom: Pe.clientHeight,
        right: Pe.clientWidth
      }
    }
    const py = Me.y.define({
        combine: ee => {
          var Pe, Ne, Me;
          return {
            position: Ze.ios ? "absolute" : (null === (Pe = ee.find((ee => ee.position))) || void 0 === Pe ? void 0 : Pe.position) || "fixed",
            parent: (null === (Ne = ee.find((ee => ee.parent))) || void 0 === Ne ? void 0 : Ne.parent) || null,
            tooltipSpace: (null === (Me = ee.find((ee => ee.tooltipSpace))) || void 0 === Me ? void 0 : Me.tooltipSpace) || vy
          }
        }
      }),
      Ay = new WeakMap,
      ny = OP.fromClass(class {
        constructor(ee) {
          this.view = ee, this.above = [], this.inView = !0, this.madeAbsolute = !1, this.lastTransaction = 0, this.measureTimeout = -1;
          let Pe = ee.state.facet(py);
          this.position = Pe.position, this.parent = Pe.parent, this.classes = ee.themeClasses, this.createContainer(), this.measureReq = {
            read: this.readMeasure.bind(this),
            write: this.writeMeasure.bind(this),
            key: this
          }, this.resizeObserver = "function" == typeof ResizeObserver ? new ResizeObserver((() => this.measureSoon())) : null, this.manager = new Jy(ee, Ty, ((ee, Pe) => this.createTooltip(ee, Pe)), (ee => {
            this.resizeObserver && this.resizeObserver.unobserve(ee.dom), ee.dom.remove()
          })), this.above = this.manager.tooltips.map((ee => !!ee.above)), this.intersectionObserver = "function" == typeof IntersectionObserver ? new IntersectionObserver((ee => {
            Date.now() > this.lastTransaction - 50 && ee.length > 0 && ee[ee.length - 1].intersectionRatio < 1 && this.measureSoon()
          }), {
            threshold: [1]
          }) : null, this.observeIntersection(), ee.win.addEventListener("resize", this.measureSoon = this.measureSoon.bind(this)), this.maybeMeasure()
        }
        createContainer() {
          this.parent ? (this.container = document.createElement("div"), this.container.style.position = "relative", this.container.className = this.view.themeClasses, this.parent.appendChild(this.container)) : this.container = this.view.dom
        }
        observeIntersection() {
          if (this.intersectionObserver) {
            this.intersectionObserver.disconnect();
            for (let ee of this.manager.tooltipViews) this.intersectionObserver.observe(ee.dom)
          }
        }
        measureSoon() {
          this.measureTimeout < 0 && (this.measureTimeout = setTimeout((() => {
            this.measureTimeout = -1, this.maybeMeasure()
          }), 50))
        }
        update(ee) {
          ee.transactions.length && (this.lastTransaction = Date.now());
          let Pe = this.manager.update(ee, this.above);
          Pe && this.observeIntersection();
          let Ne = Pe || ee.geometryChanged,
            Me = ee.state.facet(py);
          if (Me.position != this.position && !this.madeAbsolute) {
            this.position = Me.position;
            for (let ee of this.manager.tooltipViews) ee.dom.style.position = this.position;
            Ne = !0
          }
          if (Me.parent != this.parent) {
            this.parent && this.container.remove(), this.parent = Me.parent, this.createContainer();
            for (let ee of this.manager.tooltipViews) this.container.appendChild(ee.dom);
            Ne = !0
          } else this.parent && this.view.themeClasses != this.classes && (this.classes = this.container.className = this.view.themeClasses);
          Ne && this.maybeMeasure()
        }
        createTooltip(ee, Pe) {
          let Ne = ee.create(this.view),
            Me = Pe ? Pe.dom : null;
          if (Ne.dom.classList.add("cm-tooltip"), ee.arrow && !Ne.dom.querySelector(".cm-tooltip > .cm-tooltip-arrow")) {
            let ee = document.createElement("div");
            ee.className = "cm-tooltip-arrow", Ne.dom.appendChild(ee)
          }
          return Ne.dom.style.position = this.position, Ne.dom.style.top = Dy, Ne.dom.style.left = "0px", this.container.insertBefore(Ne.dom, Me), Ne.mount && Ne.mount(this.view), this.resizeObserver && this.resizeObserver.observe(Ne.dom), Ne
        }
        destroy() {
          var ee, Pe, Ne;
          this.view.win.removeEventListener("resize", this.measureSoon);
          for (let Me of this.manager.tooltipViews) Me.dom.remove(), null === (ee = Me.destroy) || void 0 === ee || ee.call(Me);
          this.parent && this.container.remove(), null === (Pe = this.resizeObserver) || void 0 === Pe || Pe.disconnect(), null === (Ne = this.intersectionObserver) || void 0 === Ne || Ne.disconnect(), clearTimeout(this.measureTimeout)
        }
        readMeasure() {
          let ee = 1,
            Pe = 1,
            Ne = !1;
          if ("fixed" == this.position && this.manager.tooltipViews.length) {
            let {
              dom: ee
            } = this.manager.tooltipViews[0];
            if (Ze.safari) {
              let Pe = ee.getBoundingClientRect();
              Ne = Math.abs(Pe.top + 1e4) > 1 || Math.abs(Pe.left) > 1
            } else Ne = !!ee.offsetParent && ee.offsetParent != this.container.ownerDocument.body
          }
          if (Ne || "absolute" == this.position)
            if (this.parent) {
              let Ne = this.parent.getBoundingClientRect();
              Ne.width && Ne.height && (ee = Ne.width / this.parent.offsetWidth, Pe = Ne.height / this.parent.offsetHeight)
            } else({
              scaleX: ee,
              scaleY: Pe
            } = this.view.viewState);
          let Me = this.view.scrollDOM.getBoundingClientRect(),
            qe = tN(this.view);
          return {
            visible: {
              left: Me.left + qe.left,
              top: Me.top + qe.top,
              right: Me.right - qe.right,
              bottom: Me.bottom - qe.bottom
            },
            parent: this.parent ? this.container.getBoundingClientRect() : this.view.dom.getBoundingClientRect(),
            pos: this.manager.tooltips.map(((ee, Pe) => {
              let Ne = this.manager.tooltipViews[Pe];
              return Ne.getCoords ? Ne.getCoords(ee.pos) : this.view.coordsAtPos(ee.pos)
            })),
            size: this.manager.tooltipViews.map((ee => {
              let {
                dom: Pe
              } = ee;
              return Pe.getBoundingClientRect()
            })),
            space: this.view.state.facet(py).tooltipSpace(this.view),
            scaleX: ee,
            scaleY: Pe,
            makeAbsolute: Ne
          }
        }
        writeMeasure(ee) {
          var Pe;
          if (ee.makeAbsolute) {
            this.madeAbsolute = !0, this.position = "absolute";
            for (let ee of this.manager.tooltipViews) ee.dom.style.position = "absolute"
          }
          let {
            visible: Ne,
            space: Me,
            scaleX: qe,
            scaleY: ye
          } = ee, Ye = [];
          for (let te = 0; te < this.manager.tooltips.length; te++) {
            let le = this.manager.tooltips[te],
              se = this.manager.tooltipViews[te],
              {
                dom: Qe
              } = se,
              xe = ee.pos[te],
              Re = ee.size[te];
            if (!xe || !1 !== le.clip && (xe.bottom <= Math.max(Ne.top, Me.top) || xe.top >= Math.min(Ne.bottom, Me.bottom) || xe.right < Math.max(Ne.left, Me.left) - .1 || xe.left > Math.min(Ne.right, Me.right) + .1)) {
              Qe.style.top = Dy;
              continue
            }
            let Le = le.arrow ? se.dom.querySelector(".cm-tooltip-arrow") : null,
              me = Le ? 7 : 0,
              he = Re.right - Re.left,
              ue = null !== (Pe = Ay.get(se)) && void 0 !== Pe ? Pe : Re.bottom - Re.top,
              He = se.offset || Ey,
              Xe = this.view.textDirection == sP.LTR,
              de = Re.width > Me.right - Me.left ? Xe ? Me.left : Me.right - Re.width : Xe ? Math.max(Me.left, Math.min(xe.left - (Le ? 14 : 0) + He.x, Me.right - he)) : Math.min(Math.max(Me.left, xe.left - he + (Le ? 14 : 0) - He.x), Me.right - he),
              Ve = this.above[te];
            !le.strictSide && (Ve ? xe.top - ue - me - He.y < Me.top : xe.bottom + ue + me + He.y > Me.bottom) && Ve == Me.bottom - xe.bottom > xe.top - Me.top && (Ve = this.above[te] = !Ve);
            let Fe = (Ve ? xe.top - Me.top : Me.bottom - xe.bottom) - me;
            if (Fe < ue && !1 !== se.resize) {
              if (Fe < this.view.defaultLineHeight) {
                Qe.style.top = Dy;
                continue
              }
              Ay.set(se, ue), Qe.style.height = (ue = Fe) / ye + "px"
            } else Qe.style.height && (Qe.style.height = "");
            let Se = Ve ? xe.top - ue - me - He.y : xe.bottom + me + He.y,
              Ze = de + he;
            if (!0 !== se.overlap)
              for (let ee of Ye) ee.left < Ze && ee.right > de && ee.top < Se + ue && ee.bottom > Se && (Se = Ve ? ee.top - ue - 2 - me : ee.bottom + me + 2);
            if ("absolute" == this.position ? (Qe.style.top = (Se - ee.parent.top) / ye + "px", Uy(Qe, (de - ee.parent.left) / qe)) : (Qe.style.top = Se / ye + "px", Uy(Qe, de / qe)), Le) {
              let ee = xe.left + (Xe ? He.x : -He.x) - (de + 14 - 7);
              Le.style.left = ee / qe + "px"
            }!0 !== se.overlap && Ye.push({
              left: de,
              top: Se,
              right: Ze,
              bottom: Se + ue
            }), Qe.classList.toggle("cm-tooltip-above", Ve), Qe.classList.toggle("cm-tooltip-below", !Ve), se.positioned && se.positioned(ee.space)
          }
        }
        maybeMeasure() {
          if (this.manager.tooltips.length && (this.view.inView && this.view.requestMeasure(this.measureReq), this.inView != this.view.inView && (this.inView = this.view.inView, !this.inView)))
            for (let ee of this.manager.tooltipViews) ee.dom.style.top = Dy
        }
      }, {
        eventObservers: {
          scroll() {
            this.maybeMeasure()
          }
        }
      });

    function Uy(ee, Pe) {
      let Ne = parseInt(ee.style.left, 10);
      (isNaN(Ne) || Math.abs(Pe - Ne) > 1) && (ee.style.left = Pe + "px")
    }
    const wy = Kq.baseTheme({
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
      Ey = {
        x: 0,
        y: 0
      },
      Ty = Me.y.define({
        enables: [ny, wy]
      }),
      oy = Me.y.define({
        combine: ee => ee.reduce(((ee, Pe) => ee.concat(Pe)), [])
      });
    class gy {
      static create(ee) {
        return new gy(ee)
      }
      constructor(ee) {
        this.view = ee, this.mounted = !1, this.dom = document.createElement("div"), this.dom.classList.add("cm-tooltip-hover"), this.manager = new Jy(ee, oy, ((ee, Pe) => this.createHostedView(ee, Pe)), (ee => ee.dom.remove()))
      }
      createHostedView(ee, Pe) {
        let Ne = ee.create(this.view);
        return Ne.dom.classList.add("cm-tooltip-section"), this.dom.insertBefore(Ne.dom, Pe ? Pe.dom.nextSibling : this.dom.firstChild), this.mounted && Ne.mount && Ne.mount(this.view), Ne
      }
      mount(ee) {
        for (let Pe of this.manager.tooltipViews) Pe.mount && Pe.mount(ee);
        this.mounted = !0
      }
      positioned(ee) {
        for (let Pe of this.manager.tooltipViews) Pe.positioned && Pe.positioned(ee)
      }
      update(ee) {
        this.manager.update(ee)
      }
      destroy() {
        var ee;
        for (let Pe of this.manager.tooltipViews) null === (ee = Pe.destroy) || void 0 === ee || ee.call(Pe)
      }
      passProp(ee) {
        let Pe;
        for (let Ne of this.manager.tooltipViews) {
          let Me = Ne[ee];
          if (void 0 !== Me)
            if (void 0 === Pe) Pe = Me;
            else if (Pe !== Me) return
        }
        return Pe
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
    const Gy = Ty.compute([oy], (ee => {
      let Pe = ee.facet(oy);
      return 0 === Pe.length ? null : {
        pos: Math.min(...Pe.map((ee => ee.pos))),
        end: Math.max(...Pe.map((ee => {
          var Pe;
          return null !== (Pe = ee.end) && void 0 !== Pe ? Pe : ee.pos
        }))),
        create: gy.create,
        above: Pe[0].above,
        arrow: Pe.some((ee => ee.arrow))
      }
    }));
    class ry {
      constructor(ee, Pe, Ne, Me, qe) {
        this.view = ee, this.source = Pe, this.field = Ne, this.setHover = Me, this.hoverTime = qe, this.hoverTimeout = -1, this.restartTimeout = -1, this.pending = null, this.lastMove = {
          x: 0,
          y: 0,
          target: ee.dom,
          time: 0
        }, this.checkHover = this.checkHover.bind(this), ee.dom.addEventListener("mouseleave", this.mouseleave = this.mouseleave.bind(this)), ee.dom.addEventListener("mousemove", this.mousemove = this.mousemove.bind(this))
      }
      update() {
        this.pending && (this.pending = null, clearTimeout(this.restartTimeout), this.restartTimeout = setTimeout((() => this.startHover()), 20))
      }
      get active() {
        return this.view.state.field(this.field)
      }
      checkHover() {
        if (this.hoverTimeout = -1, this.active.length) return;
        let ee = Date.now() - this.lastMove.time;
        ee < this.hoverTime ? this.hoverTimeout = setTimeout(this.checkHover, this.hoverTime - ee) : this.startHover()
      }
      startHover() {
        clearTimeout(this.restartTimeout);
        let {
          view: ee,
          lastMove: Pe
        } = this, Ne = ee.docView.tile.nearest(Pe.target);
        if (!Ne) return;
        let Me, qe = 1;
        if (Ne.isWidget()) Me = Ne.posAtStart;
        else {
          if (Me = ee.posAtCoords(Pe), null == Me) return;
          let Ne = ee.coordsAtPos(Me);
          if (!Ne || Pe.y < Ne.top || Pe.y > Ne.bottom || Pe.x < Ne.left - ee.defaultCharacterWidth || Pe.x > Ne.right + ee.defaultCharacterWidth) return;
          let ye = ee.bidiSpans(ee.state.doc.lineAt(Me)).find((ee => ee.from <= Me && ee.to >= Me)),
            Ye = ye && ye.dir == sP.RTL ? -1 : 1;
          qe = Pe.x < Ne.left ? -Ye : Ye
        }
        let ye = this.source(ee, Me, qe);
        if (null === ye || void 0 === ye ? void 0 : ye.then) {
          let Pe = this.pending = {
            pos: Me
          };
          ye.then((Ne => {
            this.pending == Pe && (this.pending = null, !Ne || Array.isArray(Ne) && !Ne.length || ee.dispatch({
              effects: this.setHover.of(Array.isArray(Ne) ? Ne : [Ne])
            }))
          }), (Pe => CP(ee.state, Pe, "hover tooltip")))
        } else !ye || Array.isArray(ye) && !ye.length || ee.dispatch({
          effects: this.setHover.of(Array.isArray(ye) ? ye : [ye])
        })
      }
      get tooltip() {
        let ee = this.view.plugin(ny),
          Pe = ee ? ee.manager.tooltips.findIndex((ee => ee.create == gy.create)) : -1;
        return Pe > -1 ? ee.manager.tooltipViews[Pe] : null
      }
      mousemove(ee) {
        var Pe, Ne;
        this.lastMove = {
          x: ee.clientX,
          y: ee.clientY,
          target: ee.target,
          time: Date.now()
        }, this.hoverTimeout < 0 && (this.hoverTimeout = setTimeout(this.checkHover, this.hoverTime));
        let {
          active: Me,
          tooltip: qe
        } = this;
        if (Me.length && qe && ! function(ee, Pe) {
            let Ne, {
              left: Me,
              right: qe,
              top: ye,
              bottom: Ye
            } = ee.getBoundingClientRect();
            if (Ne = ee.querySelector(".cm-tooltip-arrow")) {
              let ee = Ne.getBoundingClientRect();
              ye = Math.min(ee.top, ye), Ye = Math.max(ee.bottom, Ye)
            }
            return Pe.clientX >= Me - By && Pe.clientX <= qe + By && Pe.clientY >= ye - By && Pe.clientY <= Ye + By
          }(qe.dom, ee) || this.pending) {
          let {
            pos: qe
          } = Me[0] || this.pending, ye = null !== (Ne = null === (Pe = Me[0]) || void 0 === Pe ? void 0 : Pe.end) && void 0 !== Ne ? Ne : qe;
          (qe == ye ? this.view.posAtCoords(this.lastMove) == qe : function(ee, Pe, Ne, Me, qe) {
            let ye = ee.scrollDOM.getBoundingClientRect(),
              Ye = ee.documentTop + ee.documentPadding.top + ee.contentHeight;
            if (ye.left > Me || ye.right < Me || ye.top > qe || Math.min(ye.bottom, Ye) < qe) return !1;
            let te = ee.posAtCoords({
              x: Me,
              y: qe
            }, !1);
            return te >= Pe && te <= Ne
          }(this.view, qe, ye, ee.clientX, ee.clientY)) || (this.view.dispatch({
            effects: this.setHover.of([])
          }), this.pending = null)
        }
      }
      mouseleave(ee) {
        clearTimeout(this.hoverTimeout), this.hoverTimeout = -1;
        let {
          active: Pe
        } = this;
        if (Pe.length) {
          let {
            tooltip: Pe
          } = this;
          Pe && Pe.dom.contains(ee.relatedTarget) ? this.watchTooltipLeave(Pe.dom) : this.view.dispatch({
            effects: this.setHover.of([])
          })
        }
      }
      watchTooltipLeave(ee) {
        let Pe = Ne => {
          ee.removeEventListener("mouseleave", Pe), this.active.length && !this.view.dom.contains(Ne.relatedTarget) && this.view.dispatch({
            effects: this.setHover.of([])
          })
        };
        ee.addEventListener("mouseleave", Pe)
      }
      destroy() {
        clearTimeout(this.hoverTimeout), clearTimeout(this.restartTimeout), this.view.dom.removeEventListener("mouseleave", this.mouseleave), this.view.dom.removeEventListener("mousemove", this.mousemove)
      }
    }
    const By = 4;

    function Cy(ee) {
      let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        Ne = Me.L.define(),
        qe = Me.M.define({
          create: () => [],
          update(ee, qe) {
            if (ee.length && (Pe.hideOnChange && (qe.docChanged || qe.selection) ? ee = [] : Pe.hideOn && (ee = ee.filter((ee => !Pe.hideOn(qe, ee)))), qe.docChanged)) {
              let Pe = [];
              for (let Ne of ee) {
                let ee = qe.changes.mapPos(Ne.pos, -1, Me.B.TrackDel);
                if (null != ee) {
                  let Me = Object.assign(Object.create(null), Ne);
                  Me.pos = ee, null != Me.end && (Me.end = qe.changes.mapPos(Me.end)), Pe.push(Me)
                }
              }
              ee = Pe
            }
            for (let Pe of qe.effects) Pe.is(Ne) && (ee = Pe.value), Pe.is(Iy) && (ee = []);
            return ee
          },
          provide: ee => oy.from(ee)
        });
      return {
        active: qe,
        extension: [qe, OP.define((Me => new ry(Me, ee, qe, Ne, Pe.hoverTime || 300))), Gy]
      }
    }

    function fy(ee, Pe) {
      let Ne = ee.plugin(ny);
      if (!Ne) return null;
      let Me = Ne.manager.tooltips.indexOf(Pe);
      return Me < 0 ? null : Ne.manager.tooltipViews[Me]
    }
    const Iy = Me.L.define();
    const iy = Me.y.define({
      combine(ee) {
        let Pe, Ne;
        for (let Me of ee) Pe = Pe || Me.topContainer, Ne = Ne || Me.bottomContainer;
        return {
          topContainer: Pe,
          bottomContainer: Ne
        }
      }
    });

    function Oy(ee, Pe) {
      let Ne = ee.plugin(cy),
        Me = Ne ? Ne.specs.indexOf(Pe) : -1;
      return Me > -1 ? Ne.panels[Me] : null
    }
    const cy = OP.fromClass(class {
      constructor(ee) {
        this.input = ee.state.facet(eY), this.specs = this.input.filter((ee => ee)), this.panels = this.specs.map((Pe => Pe(ee)));
        let Pe = ee.state.facet(iy);
        this.top = new ay(ee, !0, Pe.topContainer), this.bottom = new ay(ee, !1, Pe.bottomContainer), this.top.sync(this.panels.filter((ee => ee.top))), this.bottom.sync(this.panels.filter((ee => !ee.top)));
        for (let Ne of this.panels) Ne.dom.classList.add("cm-panel"), Ne.mount && Ne.mount()
      }
      update(ee) {
        let Pe = ee.state.facet(iy);
        this.top.container != Pe.topContainer && (this.top.sync([]), this.top = new ay(ee.view, !0, Pe.topContainer)), this.bottom.container != Pe.bottomContainer && (this.bottom.sync([]), this.bottom = new ay(ee.view, !1, Pe.bottomContainer)), this.top.syncClasses(), this.bottom.syncClasses();
        let Ne = ee.state.facet(eY);
        if (Ne != this.input) {
          let Pe = Ne.filter((ee => ee)),
            Me = [],
            qe = [],
            ye = [],
            Ye = [];
          for (let Ne of Pe) {
            let Pe, te = this.specs.indexOf(Ne);
            te < 0 ? (Pe = Ne(ee.view), Ye.push(Pe)) : (Pe = this.panels[te], Pe.update && Pe.update(ee)), Me.push(Pe), (Pe.top ? qe : ye).push(Pe)
          }
          this.specs = Pe, this.panels = Me, this.top.sync(qe), this.bottom.sync(ye);
          for (let ee of Ye) ee.dom.classList.add("cm-panel"), ee.mount && ee.mount()
        } else
          for (let Me of this.panels) Me.update && Me.update(ee)
      }
      destroy() {
        this.top.sync([]), this.bottom.sync([])
      }
    }, {
      provide: ee => Kq.scrollMargins.of((Pe => {
        let Ne = Pe.plugin(ee);
        return Ne && {
          top: Ne.top.scrollMargin(),
          bottom: Ne.bottom.scrollMargin()
        }
      }))
    });
    class ay {
      constructor(ee, Pe, Ne) {
        this.view = ee, this.top = Pe, this.container = Ne, this.dom = void 0, this.classes = "", this.panels = [], this.syncClasses()
      }
      sync(ee) {
        for (let Pe of this.panels) Pe.destroy && ee.indexOf(Pe) < 0 && Pe.destroy();
        this.panels = ee, this.syncDOM()
      }
      syncDOM() {
        if (0 == this.panels.length) return void(this.dom && (this.dom.remove(), this.dom = void 0));
        if (!this.dom) {
          this.dom = document.createElement("div"), this.dom.className = this.top ? "cm-panels cm-panels-top" : "cm-panels cm-panels-bottom", this.dom.style[this.top ? "top" : "bottom"] = "0";
          let ee = this.container || this.view.dom;
          ee.insertBefore(this.dom, this.top ? ee.firstChild : null)
        }
        let ee = this.dom.firstChild;
        for (let Pe of this.panels)
          if (Pe.dom.parentNode == this.dom) {
            for (; ee != Pe.dom;) ee = by(ee);
            ee = ee.nextSibling
          } else this.dom.insertBefore(Pe.dom, ee);
        for (; ee;) ee = by(ee)
      }
      scrollMargin() {
        return !this.dom || this.container ? 0 : Math.max(0, this.top ? this.dom.getBoundingClientRect().bottom - Math.max(0, this.view.scrollDOM.getBoundingClientRect().top) : Math.min(innerHeight, this.view.scrollDOM.getBoundingClientRect().bottom) - this.dom.getBoundingClientRect().top)
      }
      syncClasses() {
        if (this.container && this.classes != this.view.themeClasses) {
          for (let ee of this.classes.split(" ")) ee && this.container.classList.remove(ee);
          for (let ee of (this.classes = this.view.themeClasses).split(" ")) ee && this.container.classList.add(ee)
        }
      }
    }

    function by(ee) {
      let Pe = ee.nextSibling;
      return ee.remove(), Pe
    }
    const eY = Me.y.define({
      enables: cy
    });

    function PY(ee, Pe) {
      let Ne, qe = new Promise((ee => Ne = ee)),
        ye = ee => function(ee, Pe, Ne) {
          let Me = Pe.content ? Pe.content(ee, (() => Ye(null))) : null;
          if (!Me) {
            if (Me = (0, xe.e)("form"), Pe.input) {
              let ee = (0, xe.e)("input", Pe.input);
              /^(text|password|number|email|tel|url)$/.test(ee.type) && ee.classList.add("cm-textfield"), ee.name || (ee.name = "input"), Me.appendChild((0, xe.e)("label", (Pe.label || "") + ": ", ee))
            } else Me.appendChild(document.createTextNode(Pe.label || ""));
            Me.appendChild(document.createTextNode(" ")), Me.appendChild((0, xe.e)("button", {
              class: "cm-button",
              type: "submit"
            }, Pe.submitLabel || "OK"))
          }
          let qe = "FORM" == Me.nodeName ? [Me] : Me.querySelectorAll("form");
          for (let te = 0; te < qe.length; te++) {
            let ee = qe[te];
            ee.addEventListener("keydown", (Pe => {
              27 == Pe.keyCode ? (Pe.preventDefault(), Ye(null)) : 13 == Pe.keyCode && (Pe.preventDefault(), Ye(ee))
            })), ee.addEventListener("submit", (Pe => {
              Pe.preventDefault(), Ye(ee)
            }))
          }
          let ye = (0, xe.e)("div", Me, (0, xe.e)("button", {
            onclick: () => Ye(null),
            "aria-label": ee.state.phrase("close"),
            class: "cm-dialog-close",
            type: "button"
          }, ["\xd7"]));
          Pe.class && (ye.className = Pe.class);

          function Ye(Pe) {
            ye.contains(ye.ownerDocument.activeElement) && ee.focus(), Ne(Pe)
          }
          return ye.classList.add("cm-dialog"), {
            dom: ye,
            top: Pe.top,
            mount: () => {
              if (Pe.focus) {
                let ee;
                ee = "string" == typeof Pe.focus ? Me.querySelector(Pe.focus) : Me.querySelector("input") || Me.querySelector("button"), ee && "select" in ee ? ee.select() : ee && "focus" in ee && ee.focus()
              }
            }
          }
        }(ee, Pe, Ne);
      ee.state.field(NY, !1) ? ee.dispatch({
        effects: MY.of(ye)
      }) : ee.dispatch({
        effects: Me.L.appendConfig.of(NY.init((() => [ye])))
      });
      let Ye = qY.of(ye);
      return {
        close: Ye,
        result: qe.then((Pe => ((ee.win.queueMicrotask || (Pe => ee.win.setTimeout(Pe, 10)))((() => {
          ee.state.field(NY).indexOf(ye) > -1 && ee.dispatch({
            effects: Ye
          })
        })), Pe)))
      }
    }
    const NY = Me.M.define({
        create: () => [],
        update(ee, Pe) {
          for (let Ne of Pe.effects) Ne.is(MY) ? ee = [Ne.value].concat(ee) : Ne.is(qY) && (ee = ee.filter((ee => ee != Ne.value)));
          return ee
        },
        provide: ee => eY.computeN([ee], (Pe => Pe.field(ee)))
      }),
      MY = Me.L.define(),
      qY = Me.L.define();
    class yY extends Me.I {
      compare(ee) {
        return this == ee || this.constructor == ee.constructor && this.eq(ee)
      }
      eq(ee) {
        return !1
      }
      destroy(ee) {}
    }
    yY.prototype.elementClass = "", yY.prototype.toDOM = void 0, yY.prototype.mapMode = Me.B.TrackBefore, yY.prototype.startSide = yY.prototype.endSide = -1, yY.prototype.point = !0;
    const YY = Me.y.define(),
      tY = Me.y.define(),
      lY = {
        class: "",
        renderEmptyElements: !1,
        elementStyle: "",
        markers: () => Me.H.empty,
        lineMarker: () => null,
        widgetMarker: () => null,
        lineMarkerChange: null,
        initialSpacer: null,
        updateSpacer: null,
        domEventHandlers: {},
        side: "before"
      },
      sY = Me.y.define();

    function QY(ee) {
      return [RY(), sY.of({
        ...lY,
        ...ee
      })]
    }
    const xY = Me.y.define({
      combine: ee => ee.some((ee => ee))
    });

    function RY(ee) {
      let Pe = [LY];
      return ee && !1 === ee.fixed && Pe.push(xY.of(!0)), Pe
    }
    const LY = OP.fromClass(class {
      constructor(ee) {
        this.view = ee, this.domAfter = null, this.prevViewport = ee.viewport, this.dom = document.createElement("div"), this.dom.className = "cm-gutters cm-gutters-before", this.dom.setAttribute("aria-hidden", "true"), this.dom.style.minHeight = this.view.contentHeight / this.view.scaleY + "px", this.gutters = ee.state.facet(sY).map((Pe => new HY(ee, Pe))), this.fixed = !ee.state.facet(xY);
        for (let Pe of this.gutters) "after" == Pe.config.side ? this.getDOMAfter().appendChild(Pe.dom) : this.dom.appendChild(Pe.dom);
        this.fixed && (this.dom.style.position = "sticky"), this.syncGutters(!1), ee.scrollDOM.insertBefore(this.dom, ee.contentDOM)
      }
      getDOMAfter() {
        return this.domAfter || (this.domAfter = document.createElement("div"), this.domAfter.className = "cm-gutters cm-gutters-after", this.domAfter.setAttribute("aria-hidden", "true"), this.domAfter.style.minHeight = this.view.contentHeight / this.view.scaleY + "px", this.domAfter.style.position = this.fixed ? "sticky" : "", this.view.scrollDOM.appendChild(this.domAfter)), this.domAfter
      }
      update(ee) {
        if (this.updateGutters(ee)) {
          let Pe = this.prevViewport,
            Ne = ee.view.viewport,
            Me = Math.min(Pe.to, Ne.to) - Math.max(Pe.from, Ne.from);
          this.syncGutters(Me < .8 * (Ne.to - Ne.from))
        }
        if (ee.geometryChanged) {
          let ee = this.view.contentHeight / this.view.scaleY + "px";
          this.dom.style.minHeight = ee, this.domAfter && (this.domAfter.style.minHeight = ee)
        }
        this.view.state.facet(xY) != !this.fixed && (this.fixed = !this.fixed, this.dom.style.position = this.fixed ? "sticky" : "", this.domAfter && (this.domAfter.style.position = this.fixed ? "sticky" : "")), this.prevViewport = ee.view.viewport
      }
      syncGutters(ee) {
        let Pe = this.dom.nextSibling;
        ee && (this.dom.remove(), this.domAfter && this.domAfter.remove());
        let Ne = Me.H.iter(this.view.state.facet(YY), this.view.viewport.from),
          qe = [],
          ye = this.gutters.map((ee => new uY(ee, this.view.viewport, -this.view.documentPadding.top)));
        for (let Me of this.view.viewportLineBlocks)
          if (qe.length && (qe = []), Array.isArray(Me.type)) {
            let ee = !0;
            for (let Pe of Me.type)
              if (Pe.type == Je.Text && ee) {
                hY(Ne, qe, Pe.from);
                for (let ee of ye) ee.line(this.view, Pe, qe);
                ee = !1
              } else if (Pe.widget)
              for (let ee of ye) ee.widget(this.view, Pe)
          } else if (Me.type == Je.Text) {
          hY(Ne, qe, Me.from);
          for (let ee of ye) ee.line(this.view, Me, qe)
        } else if (Me.widget)
          for (let ee of ye) ee.widget(this.view, Me);
        for (let Me of ye) Me.finish();
        ee && (this.view.scrollDOM.insertBefore(this.dom, Pe), this.domAfter && this.view.scrollDOM.appendChild(this.domAfter))
      }
      updateGutters(ee) {
        let Pe = ee.startState.facet(sY),
          Ne = ee.state.facet(sY),
          qe = ee.docChanged || ee.heightChanged || ee.viewportChanged || !Me.H.eq(ee.startState.facet(YY), ee.state.facet(YY), ee.view.viewport.from, ee.view.viewport.to);
        if (Pe == Ne)
          for (let Me of this.gutters) Me.update(ee) && (qe = !0);
        else {
          qe = !0;
          let Me = [];
          for (let qe of Ne) {
            let Ne = Pe.indexOf(qe);
            Ne < 0 ? Me.push(new HY(this.view, qe)) : (this.gutters[Ne].update(ee), Me.push(this.gutters[Ne]))
          }
          for (let ee of this.gutters) ee.dom.remove(), Me.indexOf(ee) < 0 && ee.destroy();
          for (let ee of Me) "after" == ee.config.side ? this.getDOMAfter().appendChild(ee.dom) : this.dom.appendChild(ee.dom);
          this.gutters = Me
        }
        return qe
      }
      destroy() {
        for (let ee of this.gutters) ee.destroy();
        this.dom.remove(), this.domAfter && this.domAfter.remove()
      }
    }, {
      provide: ee => Kq.scrollMargins.of((Pe => {
        let Ne = Pe.plugin(ee);
        if (!Ne || 0 == Ne.gutters.length || !Ne.fixed) return null;
        let Me = Ne.dom.offsetWidth * Pe.scaleX,
          qe = Ne.domAfter ? Ne.domAfter.offsetWidth * Pe.scaleX : 0;
        return Pe.textDirection == sP.LTR ? {
          left: Me,
          right: qe
        } : {
          right: Me,
          left: qe
        }
      }))
    });

    function mY(ee) {
      return Array.isArray(ee) ? ee : [ee]
    }

    function hY(ee, Pe, Ne) {
      for (; ee.value && ee.from <= Ne;) ee.from == Ne && Pe.push(ee.value), ee.next()
    }
    class uY {
      constructor(ee, Pe, Ne) {
        this.gutter = ee, this.height = Ne, this.i = 0, this.cursor = Me.H.iter(ee.markers, Pe.from)
      }
      addElement(ee, Pe, Ne) {
        let {
          gutter: Me
        } = this, qe = (Pe.top - this.height) / ee.scaleY, ye = Pe.height / ee.scaleY;
        if (this.i == Me.elements.length) {
          let Pe = new XY(ee, ye, qe, Ne);
          Me.elements.push(Pe), Me.dom.appendChild(Pe.dom)
        } else Me.elements[this.i].update(ee, ye, qe, Ne);
        this.height = Pe.bottom, this.i++
      }
      line(ee, Pe, Ne) {
        let Me = [];
        hY(this.cursor, Me, Pe.from), Ne.length && (Me = Me.concat(Ne));
        let qe = this.gutter.config.lineMarker(ee, Pe, Me);
        qe && Me.unshift(qe);
        let ye = this.gutter;
        (0 != Me.length || ye.config.renderEmptyElements) && this.addElement(ee, Pe, Me)
      }
      widget(ee, Pe) {
        let Ne = this.gutter.config.widgetMarker(ee, Pe.widget, Pe),
          Me = Ne ? [Ne] : null;
        for (let qe of ee.state.facet(tY)) {
          let Ne = qe(ee, Pe.widget, Pe);
          Ne && (Me || (Me = [])).push(Ne)
        }
        Me && this.addElement(ee, Pe, Me)
      }
      finish() {
        let ee = this.gutter;
        for (; ee.elements.length > this.i;) {
          let Pe = ee.elements.pop();
          ee.dom.removeChild(Pe.dom), Pe.destroy()
        }
      }
    }
    class HY {
      constructor(ee, Pe) {
        this.view = ee, this.config = Pe, this.elements = [], this.spacer = null, this.dom = document.createElement("div"), this.dom.className = "cm-gutter" + (this.config.class ? " " + this.config.class : "");
        for (let Ne in Pe.domEventHandlers) this.dom.addEventListener(Ne, (Me => {
          let qe, ye = Me.target;
          if (ye != this.dom && this.dom.contains(ye)) {
            for (; ye.parentNode != this.dom;) ye = ye.parentNode;
            let ee = ye.getBoundingClientRect();
            qe = (ee.top + ee.bottom) / 2
          } else qe = Me.clientY;
          let Ye = ee.lineBlockAtHeight(qe - ee.documentTop);
          Pe.domEventHandlers[Ne](ee, Ye, Me) && Me.preventDefault()
        }));
        this.markers = mY(Pe.markers(ee)), Pe.initialSpacer && (this.spacer = new XY(ee, 0, 0, [Pe.initialSpacer(ee)]), this.dom.appendChild(this.spacer.dom), this.spacer.dom.style.cssText += "visibility: hidden; pointer-events: none")
      }
      update(ee) {
        let Pe = this.markers;
        if (this.markers = mY(this.config.markers(ee.view)), this.spacer && this.config.updateSpacer) {
          let Pe = this.config.updateSpacer(this.spacer.markers[0], ee);
          Pe != this.spacer.markers[0] && this.spacer.update(ee.view, 0, 0, [Pe])
        }
        let Ne = ee.view.viewport;
        return !Me.H.eq(this.markers, Pe, Ne.from, Ne.to) || !!this.config.lineMarkerChange && this.config.lineMarkerChange(ee)
      }
      destroy() {
        for (let ee of this.elements) ee.destroy()
      }
    }
    class XY {
      constructor(ee, Pe, Ne, Me) {
        this.height = -1, this.above = 0, this.markers = [], this.dom = document.createElement("div"), this.dom.className = "cm-gutterElement", this.update(ee, Pe, Ne, Me)
      }
      update(ee, Pe, Ne, Me) {
        this.height != Pe && (this.height = Pe, this.dom.style.height = Pe + "px"), this.above != Ne && (this.dom.style.marginTop = (this.above = Ne) ? Ne + "px" : ""),
          function(ee, Pe) {
            if (ee.length != Pe.length) return !1;
            for (let Ne = 0; Ne < ee.length; Ne++)
              if (!ee[Ne].compare(Pe[Ne])) return !1;
            return !0
          }(this.markers, Me) || this.setMarkers(ee, Me)
      }
      setMarkers(ee, Pe) {
        let Ne = "cm-gutterElement",
          Me = this.dom.firstChild;
        for (let qe = 0, ye = 0;;) {
          let Ye = ye,
            te = qe < Pe.length ? Pe[qe++] : null,
            le = !1;
          if (te) {
            let ee = te.elementClass;
            ee && (Ne += " " + ee);
            for (let Pe = ye; Pe < this.markers.length; Pe++)
              if (this.markers[Pe].compare(te)) {
                Ye = Pe, le = !0;
                break
              }
          } else Ye = this.markers.length;
          for (; ye < Ye;) {
            let ee = this.markers[ye++];
            if (ee.toDOM) {
              ee.destroy(Me);
              let Pe = Me.nextSibling;
              Me.remove(), Me = Pe
            }
          }
          if (!te) break;
          te.toDOM && (le ? Me = Me.nextSibling : this.dom.insertBefore(te.toDOM(ee), Me)), le && ye++
        }
        this.dom.className = Ne, this.markers = Pe
      }
      destroy() {
        this.setMarkers(null, [])
      }
    }
    const dY = Me.y.define(),
      VY = Me.y.define(),
      FY = Me.y.define({
        combine: ee => (0, Me.ab)(ee, {
          formatNumber: String,
          domEventHandlers: {}
        }, {
          domEventHandlers(ee, Pe) {
            let Ne = Object.assign({}, ee);
            for (let Me in Pe) {
              let ee = Ne[Me],
                qe = Pe[Me];
              Ne[Me] = ee ? (Pe, Ne, Me) => ee(Pe, Ne, Me) || qe(Pe, Ne, Me) : qe
            }
            return Ne
          }
        })
      });
    class SY extends yY {
      constructor(ee) {
        super(), this.number = ee
      }
      eq(ee) {
        return this.number == ee.number
      }
      toDOM() {
        return document.createTextNode(this.number)
      }
    }

    function ZY(ee, Pe) {
      return ee.state.facet(FY).formatNumber(Pe, ee.state)
    }
    const jY = sY.compute([FY], (ee => ({
      class: "cm-lineNumbers",
      renderEmptyElements: !1,
      markers: ee => ee.state.facet(dY),
      lineMarker: (ee, Pe, Ne) => Ne.some((ee => ee.toDOM)) ? null : new SY(ZY(ee, ee.state.doc.lineAt(Pe.from).number)),
      widgetMarker: (ee, Pe, Ne) => {
        for (let Me of ee.state.facet(VY)) {
          let qe = Me(ee, Pe, Ne);
          if (qe) return qe
        }
        return null
      },
      lineMarkerChange: ee => ee.startState.facet(FY) != ee.state.facet(FY),
      initialSpacer: ee => new SY(ZY(ee, zY(ee.state.doc.lines))),
      updateSpacer(ee, Pe) {
        let Ne = ZY(Pe.view, zY(Pe.view.state.doc.lines));
        return Ne == ee.number ? ee : new SY(Ne)
      },
      domEventHandlers: ee.facet(FY).domEventHandlers,
      side: "before"
    })));

    function KY() {
      let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [FY.of(ee), RY(), jY]
    }

    function zY(ee) {
      let Pe = 9;
      for (; Pe < ee;) Pe = 10 * Pe + 9;
      return Pe
    }
    const WY = new class extends yY {
        constructor() {
          super(...arguments), this.elementClass = "cm-activeLineGutter"
        }
      },
      kY = YY.compute(["selection"], (ee => {
        let Pe = [],
          Ne = -1;
        for (let Me of ee.selection.FR) {
          let qe = ee.doc.lineAt(Me.head).from;
          qe > Ne && (Ne = qe, Pe.push(WY.range(qe)))
        }
        return Me.H.of(Pe)
      }));

    function DY() {
      return kY
    }
  },
  55092: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => Me,
      e: () => Le,
      i: () => Ye,
      j: () => Qe,
      n: () => se,
      o: () => pe,
      s: () => ne,
      t: () => Ae,
      x: () => me
    });
    const Me = 1024;
    let qe = 0;
    class ye {
      constructor(ee, Pe) {
        this.from = ee, this.to = Pe
      }
    }
    class Ye {
      constructor() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        this.id = qe++, this.perNode = !!ee.perNode, this.deserialize = ee.deserialize || (() => {
          throw new Error("This node type doesn't define a deserialize function")
        }), this.combine = ee.combine || null
      }
      add(ee) {
        if (this.perNode) throw new RangeError("Can't add per-node props to node types");
        return "function" != typeof ee && (ee = se.match(ee)), Pe => {
          let Ne = ee(Pe);
          return void 0 === Ne ? null : [this, Ne]
        }
      }
    }
    Ye.closedBy = new Ye({
      deserialize: ee => ee.split(" ")
    }), Ye.openedBy = new Ye({
      deserialize: ee => ee.split(" ")
    }), Ye.group = new Ye({
      deserialize: ee => ee.split(" ")
    }), Ye.isolate = new Ye({
      deserialize: ee => {
        if (ee && "rtl" != ee && "ltr" != ee && "auto" != ee) throw new RangeError("Invalid value for isolate: " + ee);
        return ee || "auto"
      }
    }), Ye.contextHash = new Ye({
      perNode: !0
    }), Ye.lookAhead = new Ye({
      perNode: !0
    }), Ye.mounted = new Ye({
      perNode: !0
    });
    class te {
      constructor(ee, Pe, Ne) {
        let Me = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        this.tree = ee, this.overlay = Pe, this.parser = Ne, this.bracketed = Me
      }
      static get(ee) {
        return ee && ee.props && ee.props[Ye.mounted.id]
      }
    }
    const le = Object.create(null);
    class se {
      constructor(ee, Pe, Ne) {
        let Me = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        this.name = ee, this.props = Pe, this.id = Ne, this.flags = Me
      }
      static define(ee) {
        let Pe = ee.props && ee.props.length ? Object.create(null) : le,
          Ne = (ee.top ? 1 : 0) | (ee.skipped ? 2 : 0) | (ee.error ? 4 : 0) | (null == ee.name ? 8 : 0),
          Me = new se(ee.name || "", Pe, ee.id, Ne);
        if (ee.props)
          for (let qe of ee.props)
            if (Array.isArray(qe) || (qe = qe(Me)), qe) {
              if (qe[0].perNode) throw new RangeError("Can't store a per-node prop on a node type");
              Pe[qe[0].id] = qe[1]
            } return Me
      }
      prop(ee) {
        return this.props[ee.id]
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
      is(ee) {
        if ("string" == typeof ee) {
          if (this.name == ee) return !0;
          let Pe = this.prop(Ye.group);
          return !!Pe && Pe.indexOf(ee) > -1
        }
        return this.id == ee
      }
      static match(ee) {
        let Pe = Object.create(null);
        for (let Ne in ee)
          for (let Me of Ne.split(" ")) Pe[Me] = ee[Ne];
        return ee => {
          for (let Ne = ee.prop(Ye.group), Me = -1; Me < (Ne ? Ne.length : 0); Me++) {
            let qe = Pe[Me < 0 ? ee.name : Ne[Me]];
            if (qe) return qe
          }
        }
      }
    }
    se.none = new se("", Object.create(null), 0, 8);
    class Qe {
      constructor(ee) {
        this.types = ee;
        for (let Pe = 0; Pe < ee.length; Pe++)
          if (ee[Pe].id != Pe) throw new RangeError("Node type ids should correspond to array positions when creating a node set")
      }
      extend() {
        let ee = [];
        for (var Pe = arguments.length, Ne = new Array(Pe), Me = 0; Me < Pe; Me++) Ne[Me] = arguments[Me];
        for (let qe of this.types) {
          let Pe = null;
          for (let ee of Ne) {
            let Ne = ee(qe);
            if (Ne) {
              Pe || (Pe = Object.assign({}, qe.props));
              let ee = Ne[1],
                Me = Ne[0];
              Me.combine && Me.id in Pe && (ee = Me.combine(Pe[Me.id], ee)), Pe[Me.id] = ee
            }
          }
          ee.push(Pe ? new se(qe.name, Pe, qe.id, qe.flags) : qe)
        }
        return new Qe(ee)
      }
    }
    const xe = new WeakMap,
      Re = new WeakMap;
    var Le;
    ! function(ee) {
      ee[ee.ExcludeBuffers = 1] = "ExcludeBuffers", ee[ee.IncludeAnonymous = 2] = "IncludeAnonymous", ee[ee.IgnoreMounts = 4] = "IgnoreMounts", ee[ee.IgnoreOverlays = 8] = "IgnoreOverlays", ee[ee.EnterBracketed = 16] = "EnterBracketed"
    }(Le || (Le = {}));
    class me {
      constructor(ee, Pe, Ne, Me, qe) {
        if (this.type = ee, this.children = Pe, this.positions = Ne, this.length = Me, this.props = null, qe && qe.length) {
          this.props = Object.create(null);
          for (let [ee, Pe] of qe) this.props["number" == typeof ee ? ee : ee.id] = Pe
        }
      }
      toString() {
        let ee = te.get(this);
        if (ee && !ee.overlay) return ee.tree.toString();
        let Pe = "";
        for (let Ne of this.children) {
          let ee = Ne.toString();
          ee && (Pe && (Pe += ","), Pe += ee)
        }
        return this.type.name ? (/\W/.test(this.type.name) && !this.type.isError ? JSON.stringify(this.type.name) : this.type.name) + (Pe.length ? "(" + Pe + ")" : "") : Pe
      }
      cursor() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return new We(this.topNode, ee)
      }
      cursorAt(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Ne = xe.get(this) || this.topNode,
          Me = new We(Ne);
        return Me.moveTo(ee, Pe), xe.set(this, Me._tree), Me
      }
      get topNode() {
        return new Ve(this, 0, 0, null)
      }
      resolve(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Ne = Xe(xe.get(this) || this.topNode, ee, Pe, !1);
        return xe.set(this, Ne), Ne
      }
      resolveInner(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Ne = Xe(Re.get(this) || this.topNode, ee, Pe, !0);
        return Re.set(this, Ne), Ne
      }
      resolveStack(ee) {
        return function(ee, Pe, Ne) {
          let Me = ee.resolveInner(Pe, Ne),
            qe = null;
          for (let ye = Me instanceof Ve ? Me : Me.context.parent; ye; ye = ye.parent)
            if (ye.index < 0) {
              let ee = ye.parent;
              (qe || (qe = [Me])).push(ee.resolve(Pe, Ne)), ye = ee
            } else {
              let ee = te.get(ye.tree);
              if (ee && ee.overlay && ee.overlay[0].from <= Pe && ee.overlay[ee.overlay.length - 1].to >= Pe) {
                let Ye = new Ve(ee.tree, ee.overlay[0].from + ye.from, -1, ye);
                (qe || (qe = [Me])).push(Xe(Ye, Pe, Ne, !1))
              }
            } return qe ? Ke(qe) : Me
        }(this, ee, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0)
      }
      iterate(ee) {
        let {
          enter: Pe,
          leave: Ne,
          from: Me = 0,
          to: qe = this.length
        } = ee, ye = ee.mode || 0, Ye = (ye & Le.IncludeAnonymous) > 0;
        for (let te = this.cursor(ye | Le.IncludeAnonymous);;) {
          let ee = !1;
          if (te.from <= qe && te.to >= Me && (!Ye && te.type.isAnonymous || !1 !== Pe(te))) {
            if (te.firstChild()) continue;
            ee = !0
          }
          for (; ee && Ne && (Ye || !te.type.isAnonymous) && Ne(te), !te.nextSibling();) {
            if (!te.parent()) return;
            ee = !0
          }
        }
      }
      prop(ee) {
        return ee.perNode ? this.props ? this.props[ee.id] : void 0 : this.type.prop(ee)
      }
      get propValues() {
        let ee = [];
        if (this.props)
          for (let Pe in this.props) ee.push([+Pe, this.props[Pe]]);
        return ee
      }
      balance() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        return this.children.length <= 8 ? this : ve(se.none, this.children, this.positions, 0, this.children.length, 0, this.length, ((ee, Pe, Ne) => new me(this.type, ee, Pe, Ne, this.propValues)), ee.makeTree || ((ee, Pe, Ne) => new me(se.none, ee, Pe, Ne)))
      }
      static build(ee) {
        return function(ee) {
          var Pe;
          let {
            buffer: Ne,
            nodeSet: qe,
            maxBufferLength: ye = Me,
            reused: te = [],
            minRepeatType: le = qe.types.length
          } = ee, se = Array.isArray(Ne) ? new he(Ne, Ne.length) : Ne, Qe = qe.types, xe = 0, Re = 0;

          function Le(ee, Pe, Ne, Me, Ye, me) {
            let {
              id: he,
              start: Ze,
              end: je,
              size: Ke
            } = se, ze = Re, We = xe;
            if (Ke < 0) {
              if (se.next(), -1 == Ke) {
                let Pe = te[he];
                return Ne.push(Pe), void Me.push(Ze - ee)
              }
              if (-3 == Ke) return void(xe = he);
              if (-4 == Ke) return void(Re = he);
              throw new RangeError(`Unrecognized record size: ${Ke}`)
            }
            let ke, De, Je = Qe[he],
              pe = Ze - ee;
            if (je - Ze <= ye && (De = Fe(se.pos - Pe, Ye))) {
              let Pe = new Uint16Array(De.size - De.skip),
                Ne = se.pos - De.size,
                Me = Pe.length;
              for (; se.pos > Ne;) Me = Se(De.start, Pe, Me);
              ke = new ue(Pe, je - De.start, qe), pe = De.start - ee
            } else {
              let ee = se.pos - Ke;
              se.next();
              let Pe = [],
                Ne = [],
                Me = he >= le ? he : -1,
                qe = 0,
                Ye = je;
              for (; se.pos > ee;) Me >= 0 && se.id == Me && se.size >= 0 ? (se.end <= Ye - ye && (de(Pe, Ne, Ze, qe, se.end, Ye, Me, ze, We), qe = Pe.length, Ye = se.end), se.next()) : me > 2500 ? He(Ze, ee, Pe, Ne) : Le(Ze, ee, Pe, Ne, Me, me + 1);
              if (Me >= 0 && qe > 0 && qe < Pe.length && de(Pe, Ne, Ze, qe, Ze, Ye, Me, ze, We), Pe.reverse(), Ne.reverse(), Me > -1 && qe > 0) {
                let ee = Xe(Je, We);
                ke = ve(Je, Pe, Ne, 0, Pe.length, 0, je - Ze, ee, ee)
              } else ke = Ve(Je, Pe, Ne, je - Ze, ze - je, We)
            }
            Ne.push(ke), Me.push(pe)
          }

          function He(ee, Pe, Ne, Me) {
            let Ye = [],
              te = 0,
              le = -1;
            for (; se.pos > Pe;) {
              let {
                id: ee,
                start: Pe,
                end: Ne,
                size: Me
              } = se;
              if (Me > 4) se.next();
              else {
                if (le > -1 && Pe < le) break;
                le < 0 && (le = Ne - ye), Ye.push(ee, Pe, Ne), te++, se.next()
              }
            }
            if (te) {
              let Pe = new Uint16Array(4 * te),
                ye = Ye[Ye.length - 2];
              for (let ee = Ye.length - 3, Ne = 0; ee >= 0; ee -= 3) Pe[Ne++] = Ye[ee], Pe[Ne++] = Ye[ee + 1] - ye, Pe[Ne++] = Ye[ee + 2] - ye, Pe[Ne++] = Ne;
              Ne.push(new ue(Pe, Ye[2] - ye, qe)), Me.push(ye - ee)
            }
          }

          function Xe(ee, Pe) {
            return (Ne, Me, qe) => {
              let ye, te, le = 0,
                se = Ne.length - 1;
              if (se >= 0 && (ye = Ne[se]) instanceof me) {
                if (!se && ye.type == ee && ye.length == qe) return ye;
                (te = ye.prop(Ye.lookAhead)) && (le = Me[se] + ye.length + te)
              }
              return Ve(ee, Ne, Me, qe, le, Pe)
            }
          }

          function de(ee, Pe, Ne, Me, ye, Ye, te, le, se) {
            let Qe = [],
              xe = [];
            for (; ee.length > Me;) Qe.push(ee.pop()), xe.push(Pe.pop() + Ne - ye);
            ee.push(Ve(qe.types[te], Qe, xe, Ye - ye, le - Ye, se)), Pe.push(ye - Ne)
          }

          function Ve(ee, Pe, Ne, Me, qe, ye, te) {
            if (ye) {
              let ee = [Ye.contextHash, ye];
              te = te ? [ee].concat(te) : [ee]
            }
            if (qe > 25) {
              let ee = [Ye.lookAhead, qe];
              te = te ? [ee].concat(te) : [ee]
            }
            return new me(ee, Pe, Ne, Me, te)
          }

          function Fe(ee, Pe) {
            let Ne = se.fork(),
              Me = 0,
              qe = 0,
              Ye = 0,
              te = Ne.end - ye,
              Qe = {
                size: 0,
                start: 0,
                skip: 0
              };
            ee: for (let ye = Ne.pos - ee; Ne.pos > ye;) {
              let ee = Ne.size;
              if (Ne.id == Pe && ee >= 0) {
                Qe.size = Me, Qe.start = qe, Qe.skip = Ye, Ye += 4, Me += 4, Ne.next();
                continue
              }
              let se = Ne.pos - ee;
              if (ee < 0 || se < ye || Ne.start < te) break;
              let xe = Ne.id >= le ? 4 : 0,
                Re = Ne.start;
              for (Ne.next(); Ne.pos > se;) {
                if (Ne.size < 0) {
                  if (-3 != Ne.size && -4 != Ne.size) break ee;
                  xe += 4
                } else Ne.id >= le && (xe += 4);
                Ne.next()
              }
              qe = Re, Me += ee, Ye += xe
            }
            return (Pe < 0 || Me == ee) && (Qe.size = Me, Qe.start = qe, Qe.skip = Ye), Qe.size > 4 ? Qe : void 0
          }

          function Se(ee, Pe, Ne) {
            let {
              id: Me,
              start: qe,
              end: ye,
              size: Ye
            } = se;
            if (se.next(), Ye >= 0 && Me < le) {
              let te = Ne;
              if (Ye > 4) {
                let Me = se.pos - (Ye - 4);
                for (; se.pos > Me;) Ne = Se(ee, Pe, Ne)
              }
              Pe[--Ne] = te, Pe[--Ne] = ye - ee, Pe[--Ne] = qe - ee, Pe[--Ne] = Me
            } else - 3 == Ye ? xe = Me : -4 == Ye && (Re = Me);
            return Ne
          }
          let Ze = [],
            je = [];
          for (; se.pos > 0;) Le(ee.start || 0, ee.bufferStart || 0, Ze, je, -1, 0);
          let Ke = null !== (Pe = ee.length) && void 0 !== Pe ? Pe : Ze.length ? je[0] + Ze[0].length : 0;
          return new me(Qe[ee.topID], Ze.reverse(), je.reverse(), Ke)
        }(ee)
      }
    }
    me.empty = new me(se.none, [], [], 0);
    class he {
      constructor(ee, Pe) {
        this.buffer = ee, this.index = Pe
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
        return new he(this.buffer, this.index)
      }
    }
    class ue {
      constructor(ee, Pe, Ne) {
        this.buffer = ee, this.length = Pe, this.set = Ne
      }
      get type() {
        return se.none
      }
      toString() {
        let ee = [];
        for (let Pe = 0; Pe < this.buffer.length;) ee.push(this.childString(Pe)), Pe = this.buffer[Pe + 3];
        return ee.join(",")
      }
      childString(ee) {
        let Pe = this.buffer[ee],
          Ne = this.buffer[ee + 3],
          Me = this.set.types[Pe],
          qe = Me.name;
        if (/\W/.test(qe) && !Me.isError && (qe = JSON.stringify(qe)), Ne == (ee += 4)) return qe;
        let ye = [];
        for (; ee < Ne;) ye.push(this.childString(ee)), ee = this.buffer[ee + 3];
        return qe + "(" + ye.join(",") + ")"
      }
      findChild(ee, Pe, Ne, Me, qe) {
        let {
          buffer: ye
        } = this, Ye = -1;
        for (let te = ee; te != Pe && !(He(qe, Me, ye[te + 1], ye[te + 2]) && (Ye = te, Ne > 0)); te = ye[te + 3]);
        return Ye
      }
      slice(ee, Pe, Ne) {
        let Me = this.buffer,
          qe = new Uint16Array(Pe - ee),
          ye = 0;
        for (let Ye = ee, te = 0; Ye < Pe;) {
          qe[te++] = Me[Ye++], qe[te++] = Me[Ye++] - Ne;
          let Pe = qe[te++] = Me[Ye++] - Ne;
          qe[te++] = Me[Ye++] - ee, ye = Math.max(ye, Pe)
        }
        return new ue(qe, ye, this.set)
      }
    }

    function He(ee, Pe, Ne, Me) {
      switch (ee) {
        case -2:
          return Ne < Pe;
        case -1:
          return Me >= Pe && Ne < Pe;
        case 0:
          return Ne < Pe && Me > Pe;
        case 1:
          return Ne <= Pe && Me > Pe;
        case 2:
          return Me > Pe;
        case 4:
          return !0
      }
    }

    function Xe(ee, Pe, Ne, Me) {
      for (var qe; ee.from == ee.to || (Ne < 1 ? ee.from >= Pe : ee.from > Pe) || (Ne > -1 ? ee.to <= Pe : ee.to < Pe);) {
        let Pe = !Me && ee instanceof Ve && ee.index < 0 ? null : ee.parent;
        if (!Pe) return ee;
        ee = Pe
      }
      let ye = Me ? 0 : Le.IgnoreOverlays;
      if (Me)
        for (let Ye = ee, te = Ye.parent; te; Ye = te, te = Ye.parent) Ye instanceof Ve && Ye.index < 0 && (null === (qe = te.enter(Pe, Ne, ye)) || void 0 === qe ? void 0 : qe.from) != Ye.from && (ee = te);
      for (;;) {
        let Me = ee.enter(Pe, Ne, ye);
        if (!Me) return ee;
        ee = Me
      }
    }
    class de {
      cursor() {
        return new We(this, arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0)
      }
      getChild(ee) {
        let Pe = Fe(this, ee, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null);
        return Pe.length ? Pe[0] : null
      }
      getChildren(ee) {
        return Fe(this, ee, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
      }
      resolve(ee) {
        return Xe(this, ee, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0, !1)
      }
      resolveInner(ee) {
        return Xe(this, ee, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0, !0)
      }
      matchContext(ee) {
        return Se(this.parent, ee)
      }
      enterUnfinishedNodesBefore(ee) {
        let Pe = this.childBefore(ee),
          Ne = this;
        for (; Pe;) {
          let ee = Pe.lastChild;
          if (!ee || ee.to != Pe.to) break;
          ee.type.isError && ee.from == ee.to ? (Ne = Pe, Pe = ee.prevSibling) : Pe = ee
        }
        return Ne
      }
      get node() {
        return this
      }
      get next() {
        return this.parent
      }
    }
    class Ve extends de {
      constructor(ee, Pe, Ne, Me) {
        super(), this._tree = ee, this.from = Pe, this.index = Ne, this._parent = Me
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
      nextChild(ee, Pe, Ne, Me) {
        let qe = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
        for (let ye = this;;) {
          for (let {
              children: Ye,
              positions: le
            } = ye._tree, se = Pe > 0 ? Ye.length : -1; ee != se; ee += Pe) {
            let se, Qe = Ye[ee],
              xe = le[ee] + ye.from;
            if (qe & Le.EnterBracketed && Qe instanceof me && (se = te.get(Qe)) && !se.overlay && se.bracketed && Ne >= xe && Ne <= xe + Qe.length || He(Me, Ne, xe, xe + Qe.length))
              if (Qe instanceof ue) {
                if (qe & Le.ExcludeBuffers) continue;
                let Ye = Qe.findChild(0, Qe.buffer.length, Pe, Ne - xe, Me);
                if (Ye > -1) return new je(new Ze(ye, Qe, ee, xe), null, Ye)
              } else if (qe & Le.IncludeAnonymous || !Qe.type.isAnonymous || ke(Qe)) {
              let Ye;
              if (!(qe & Le.IgnoreMounts) && (Ye = te.get(Qe)) && !Ye.overlay) return new Ve(Ye.tree, xe, ee, ye);
              let le = new Ve(Qe, xe, ee, ye);
              return qe & Le.IncludeAnonymous || !le.type.isAnonymous ? le : le.nextChild(Pe < 0 ? Qe.children.length - 1 : 0, Pe, Ne, Me, qe)
            }
          }
          if (qe & Le.IncludeAnonymous || !ye.type.isAnonymous) return null;
          if (ee = ye.index >= 0 ? ye.index + Pe : Pe < 0 ? -1 : ye._parent._tree.children.length, ye = ye._parent, !ye) return null
        }
      }
      get firstChild() {
        return this.nextChild(0, 1, 0, 4)
      }
      get lastChild() {
        return this.nextChild(this._tree.children.length - 1, -1, 0, 4)
      }
      childAfter(ee) {
        return this.nextChild(0, 1, ee, 2)
      }
      childBefore(ee) {
        return this.nextChild(this._tree.children.length - 1, -1, ee, -2)
      }
      prop(ee) {
        return this._tree.prop(ee)
      }
      enter(ee, Pe) {
        let Ne, Me = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        if (!(Me & Le.IgnoreOverlays) && (Ne = te.get(this._tree)) && Ne.overlay) {
          let qe = ee - this.from,
            ye = Me & Le.EnterBracketed && Ne.bracketed;
          for (let {
              from: ee,
              to: Me
            }
            of Ne.overlay)
            if ((Pe > 0 || ye ? ee <= qe : ee < qe) && (Pe < 0 || ye ? Me >= qe : Me > qe)) return new Ve(Ne.tree, Ne.overlay[0].from + this.from, -1, this)
        }
        return this.nextChild(0, 1, ee, Pe, Me)
      }
      nextSignificantParent() {
        let ee = this;
        for (; ee.type.isAnonymous && ee._parent;) ee = ee._parent;
        return ee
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

    function Fe(ee, Pe, Ne, Me) {
      let qe = ee.cursor(),
        ye = [];
      if (!qe.firstChild()) return ye;
      if (null != Ne)
        for (let Ye = !1; !Ye;)
          if (Ye = qe.type.is(Ne), !qe.nextSibling()) return ye;
      for (;;) {
        if (null != Me && qe.type.is(Me)) return ye;
        if (qe.type.is(Pe) && ye.push(qe.node), !qe.nextSibling()) return null == Me ? ye : []
      }
    }

    function Se(ee, Pe) {
      let Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Pe.length - 1;
      for (let Me = ee; Ne >= 0; Me = Me.parent) {
        if (!Me) return !1;
        if (!Me.type.isAnonymous) {
          if (Pe[Ne] && Pe[Ne] != Me.name) return !1;
          Ne--
        }
      }
      return !0
    }
    class Ze {
      constructor(ee, Pe, Ne, Me) {
        this.parent = ee, this.buffer = Pe, this.index = Ne, this.start = Me
      }
    }
    class je extends de {
      get name() {
        return this.type.name
      }
      get from() {
        return this.context.start + this.context.buffer.buffer[this.index + 1]
      }
      get to() {
        return this.context.start + this.context.buffer.buffer[this.index + 2]
      }
      constructor(ee, Pe, Ne) {
        super(), this.context = ee, this._parent = Pe, this.index = Ne, this.type = ee.buffer.set.types[ee.buffer.buffer[Ne]]
      }
      child(ee, Pe, Ne) {
        let {
          buffer: Me
        } = this.context, qe = Me.findChild(this.index + 4, Me.buffer[this.index + 3], ee, Pe - this.context.start, Ne);
        return qe < 0 ? null : new je(this.context, this, qe)
      }
      get firstChild() {
        return this.child(1, 0, 4)
      }
      get lastChild() {
        return this.child(-1, 0, 4)
      }
      childAfter(ee) {
        return this.child(1, ee, 2)
      }
      childBefore(ee) {
        return this.child(-1, ee, -2)
      }
      prop(ee) {
        return this.type.prop(ee)
      }
      enter(ee, Pe) {
        if ((arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0) & Le.ExcludeBuffers) return null;
        let {
          buffer: Ne
        } = this.context, Me = Ne.findChild(this.index + 4, Ne.buffer[this.index + 3], Pe > 0 ? 1 : -1, ee - this.context.start, Pe);
        return Me < 0 ? null : new je(this.context, this, Me)
      }
      get parent() {
        return this._parent || this.context.parent.nextSignificantParent()
      }
      externalSibling(ee) {
        return this._parent ? null : this.context.parent.nextChild(this.context.index + ee, ee, 0, 4)
      }
      get nextSibling() {
        let {
          buffer: ee
        } = this.context, Pe = ee.buffer[this.index + 3];
        return Pe < (this._parent ? ee.buffer[this._parent.index + 3] : ee.buffer.length) ? new je(this.context, this._parent, Pe) : this.externalSibling(1)
      }
      get prevSibling() {
        let {
          buffer: ee
        } = this.context, Pe = this._parent ? this._parent.index + 4 : 0;
        return this.index == Pe ? this.externalSibling(-1) : new je(this.context, this._parent, ee.findChild(Pe, this.index, -1, 0, 4))
      }
      get tree() {
        return null
      }
      toTree() {
        let ee = [],
          Pe = [],
          {
            buffer: Ne
          } = this.context,
          Me = this.index + 4,
          qe = Ne.buffer[this.index + 3];
        if (qe > Me) {
          let ye = Ne.buffer[this.index + 1];
          ee.push(Ne.slice(Me, qe, ye)), Pe.push(0)
        }
        return new me(this.type, ee, Pe, this.to - this.from)
      }
      toString() {
        return this.context.buffer.childString(this.index)
      }
    }

    function Ke(ee) {
      if (!ee.length) return null;
      let Pe = 0,
        Ne = ee[0];
      for (let ye = 1; ye < ee.length; ye++) {
        let Me = ee[ye];
        (Me.from > Ne.from || Me.to < Ne.to) && (Ne = Me, Pe = ye)
      }
      let Me = Ne instanceof Ve && Ne.index < 0 ? null : Ne.parent,
        qe = ee.slice();
      return Me ? qe[Pe] = Me : qe.splice(Pe, 1), new ze(qe, Ne)
    }
    class ze {
      constructor(ee, Pe) {
        this.heads = ee, this.node = Pe
      }
      get next() {
        return Ke(this.heads)
      }
    }
    class We {
      get name() {
        return this.type.name
      }
      constructor(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (this.buffer = null, this.stack = [], this.index = 0, this.bufferNode = null, this.mode = Pe & ~Le.EnterBracketed, ee instanceof Ve) this.yieldNode(ee);
        else {
          this._tree = ee.context.parent, this.buffer = ee.context;
          for (let Pe = ee._parent; Pe; Pe = Pe._parent) this.stack.unshift(Pe.index);
          this.bufferNode = ee, this.yieldBuf(ee.index)
        }
      }
      yieldNode(ee) {
        return !!ee && (this._tree = ee, this.type = ee.type, this.from = ee.from, this.to = ee.to, !0)
      }
      yieldBuf(ee, Pe) {
        this.index = ee;
        let {
          start: Ne,
          buffer: Me
        } = this.buffer;
        return this.type = Pe || Me.set.types[Me.buffer[ee]], this.from = Ne + Me.buffer[ee + 1], this.to = Ne + Me.buffer[ee + 2], !0
      }
      yield(ee) {
        return !!ee && (ee instanceof Ve ? (this.buffer = null, this.yieldNode(ee)) : (this.buffer = ee.context, this.yieldBuf(ee.index, ee.type)))
      }
      toString() {
        return this.buffer ? this.buffer.buffer.childString(this.index) : this._tree.toString()
      }
      enterChild(ee, Pe, Ne) {
        if (!this.buffer) return this.yield(this._tree.nextChild(ee < 0 ? this._tree._tree.children.length - 1 : 0, ee, Pe, Ne, this.mode));
        let {
          buffer: Me
        } = this.buffer, qe = Me.findChild(this.index + 4, Me.buffer[this.index + 3], ee, Pe - this.buffer.start, Ne);
        return !(qe < 0) && (this.stack.push(this.index), this.yieldBuf(qe))
      }
      firstChild() {
        return this.enterChild(1, 0, 4)
      }
      lastChild() {
        return this.enterChild(-1, 0, 4)
      }
      childAfter(ee) {
        return this.enterChild(1, ee, 2)
      }
      childBefore(ee) {
        return this.enterChild(-1, ee, -2)
      }
      enter(ee, Pe) {
        let Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.mode;
        return this.buffer ? !(Ne & Le.ExcludeBuffers) && this.enterChild(1, ee, Pe) : this.yield(this._tree.enter(ee, Pe, Ne))
      }
      parent() {
        if (!this.buffer) return this.yieldNode(this.mode & Le.IncludeAnonymous ? this._tree._parent : this._tree.parent);
        if (this.stack.length) return this.yieldBuf(this.stack.pop());
        let ee = this.mode & Le.IncludeAnonymous ? this.buffer.parent : this.buffer.parent.nextSignificantParent();
        return this.buffer = null, this.yieldNode(ee)
      }
      sibling(ee) {
        if (!this.buffer) return !!this._tree._parent && this.yield(this._tree.index < 0 ? null : this._tree._parent.nextChild(this._tree.index + ee, ee, 0, 4, this.mode));
        let {
          buffer: Pe
        } = this.buffer, Ne = this.stack.length - 1;
        if (ee < 0) {
          let ee = Ne < 0 ? 0 : this.stack[Ne] + 4;
          if (this.index != ee) return this.yieldBuf(Pe.findChild(ee, this.index, -1, 0, 4))
        } else {
          let ee = Pe.buffer[this.index + 3];
          if (ee < (Ne < 0 ? Pe.buffer.length : Pe.buffer[this.stack[Ne] + 3])) return this.yieldBuf(ee)
        }
        return Ne < 0 && this.yield(this.buffer.parent.nextChild(this.buffer.index + ee, ee, 0, 4, this.mode))
      }
      nextSibling() {
        return this.sibling(1)
      }
      prevSibling() {
        return this.sibling(-1)
      }
      atLastNode(ee) {
        let Pe, Ne, {
          buffer: Me
        } = this;
        if (Me) {
          if (ee > 0) {
            if (this.index < Me.buffer.buffer.length) return !1
          } else
            for (let ee = 0; ee < this.index; ee++)
              if (Me.buffer.buffer[ee + 3] < this.index) return !1;
          ({
            index: Pe,
            parent: Ne
          } = Me)
        } else({
          index: Pe,
          _parent: Ne
        } = this._tree);
        for (; Ne;
          ({
            index: Pe,
            _parent: Ne
          } = Ne))
          if (Pe > -1)
            for (let Me = Pe + ee, qe = ee < 0 ? -1 : Ne._tree.children.length; Me != qe; Me += ee) {
              let ee = Ne._tree.children[Me];
              if (this.mode & Le.IncludeAnonymous || ee instanceof ue || !ee.type.isAnonymous || ke(ee)) return !1
            }
        return !0
      }
      move(ee, Pe) {
        if (Pe && this.enterChild(ee, 0, 4)) return !0;
        for (;;) {
          if (this.sibling(ee)) return !0;
          if (this.atLastNode(ee) || !this.parent()) return !1
        }
      }
      next() {
        let ee = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return this.move(1, ee)
      }
      prev() {
        let ee = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return this.move(-1, ee)
      }
      moveTo(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        for (;
          (this.from == this.to || (Pe < 1 ? this.from >= ee : this.from > ee) || (Pe > -1 ? this.to <= ee : this.to < ee)) && this.parent(););
        for (; this.enterChild(1, ee, Pe););
        return this
      }
      get node() {
        if (!this.buffer) return this._tree;
        let ee = this.bufferNode,
          Pe = null,
          Ne = 0;
        if (ee && ee.context == this.buffer) ee: for (let Me = this.index, qe = this.stack.length; qe >= 0;) {
          for (let ye = ee; ye; ye = ye._parent)
            if (ye.index == Me) {
              if (Me == this.index) return ye;
              Pe = ye, Ne = qe + 1;
              break ee
            } Me = this.stack[--qe]
        }
        for (let Me = Ne; Me < this.stack.length; Me++) Pe = new je(this.buffer, Pe, this.stack[Me]);
        return this.bufferNode = new je(this.buffer, Pe, this.index)
      }
      get tree() {
        return this.buffer ? null : this._tree._tree
      }
      iterate(ee, Pe) {
        for (let Ne = 0;;) {
          let Me = !1;
          if (this.type.isAnonymous || !1 !== ee(this)) {
            if (this.firstChild()) {
              Ne++;
              continue
            }
            this.type.isAnonymous || (Me = !0)
          }
          for (;;) {
            if (Me && Pe && Pe(this), Me = this.type.isAnonymous, !Ne) return;
            if (this.nextSibling()) break;
            this.parent(), Ne--, Me = !0
          }
        }
      }
      matchContext(ee) {
        if (!this.buffer) return Se(this.node.parent, ee);
        let {
          buffer: Pe
        } = this.buffer, {
          types: Ne
        } = Pe.set;
        for (let Me = ee.length - 1, qe = this.stack.length - 1; Me >= 0; qe--) {
          if (qe < 0) return Se(this._tree, ee, Me);
          let ye = Ne[Pe.buffer[this.stack[qe]]];
          if (!ye.isAnonymous) {
            if (ee[Me] && ee[Me] != ye.name) return !1;
            Me--
          }
        }
        return !0
      }
    }

    function ke(ee) {
      return ee.children.some((ee => ee instanceof ue || !ee.type.isAnonymous || ke(ee)))
    }
    const De = new WeakMap;

    function Je(ee, Pe) {
      if (!ee.isAnonymous || Pe instanceof ue || Pe.type != ee) return 1;
      let Ne = De.get(Pe);
      if (null == Ne) {
        Ne = 1;
        for (let Me of Pe.children) {
          if (Me.type != ee || !(Me instanceof me)) {
            Ne = 1;
            break
          }
          Ne += Je(ee, Me)
        }
        De.set(Pe, Ne)
      }
      return Ne
    }

    function ve(ee, Pe, Ne, Me, qe, ye, Ye, te, le) {
      let se = 0;
      for (let Le = Me; Le < qe; Le++) se += Je(ee, Pe[Le]);
      let Qe = Math.ceil(1.5 * se / 8),
        xe = [],
        Re = [];
      return function Pe(Ne, Me, qe, Ye, te) {
        for (let se = qe; se < Ye;) {
          let qe = se,
            Le = Me[se],
            me = Je(ee, Ne[se]);
          for (se++; se < Ye; se++) {
            let Pe = Je(ee, Ne[se]);
            if (me + Pe >= Qe) break;
            me += Pe
          }
          if (se == qe + 1) {
            if (me > Qe) {
              let ee = Ne[qe];
              Pe(ee.children, ee.positions, 0, ee.children.length, Me[qe] + te);
              continue
            }
            xe.push(Ne[qe])
          } else {
            let Pe = Me[se - 1] + Ne[se - 1].length - Le;
            xe.push(ve(ee, Ne, Me, qe, se, Le, Pe, null, le))
          }
          Re.push(Le + te - ye)
        }
      }(Pe, Ne, Me, qe, 0), (te || le)(xe, Re, Ye)
    }
    class pe {
      constructor() {
        this.map = new WeakMap
      }
      setBuffer(ee, Pe, Ne) {
        let Me = this.map.get(ee);
        Me || this.map.set(ee, Me = new Map), Me.set(Pe, Ne)
      }
      getBuffer(ee, Pe) {
        let Ne = this.map.get(ee);
        return Ne && Ne.get(Pe)
      }
      set(ee, Pe) {
        ee instanceof je ? this.setBuffer(ee.context.buffer, ee.index, Pe) : ee instanceof Ve && this.map.set(ee.tree, Pe)
      }
      get(ee) {
        return ee instanceof je ? this.getBuffer(ee.context.buffer, ee.index) : ee instanceof Ve ? this.map.get(ee.tree) : void 0
      }
      cursorSet(ee, Pe) {
        ee.buffer ? this.setBuffer(ee.buffer.buffer, ee.index, Pe) : this.map.set(ee.tree, Pe)
      }
      cursorGet(ee) {
        return ee.buffer ? this.getBuffer(ee.buffer.buffer, ee.index) : this.map.get(ee.tree)
      }
    }
    class Ae {
      constructor(ee, Pe, Ne, Me) {
        let qe = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          ye = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        this.from = ee, this.to = Pe, this.tree = Ne, this.offset = Me, this.open = (qe ? 1 : 0) | (ye ? 2 : 0)
      }
      get openStart() {
        return (1 & this.open) > 0
      }
      get openEnd() {
        return (2 & this.open) > 0
      }
      static addTree(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
          Ne = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          Me = [new Ae(0, ee.length, ee, 0, !1, Ne)];
        for (let qe of Pe) qe.to > ee.length && Me.push(qe);
        return Me
      }
      static applyChanges(ee, Pe) {
        let Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 128;
        if (!Pe.length) return ee;
        let Me = [],
          qe = 1,
          ye = ee.length ? ee[0] : null;
        for (let Ye = 0, te = 0, le = 0;; Ye++) {
          let se = Ye < Pe.length ? Pe[Ye] : null,
            Qe = se ? se.fromA : 1e9;
          if (Qe - te >= Ne)
            for (; ye && ye.from < Qe;) {
              let Pe = ye;
              if (te >= Pe.from || Qe <= Pe.to || le) {
                let ee = Math.max(Pe.from, te) - le,
                  Ne = Math.min(Pe.to, Qe) - le;
                Pe = ee >= Ne ? null : new Ae(ee, Ne, Pe.tree, Pe.offset + le, Ye > 0, !!se)
              }
              if (Pe && Me.push(Pe), ye.to > Qe) break;
              ye = qe < ee.length ? ee[qe++] : null
            }
          if (!se) break;
          te = se.toA, le = se.toA - se.toB
        }
        return Me
      }
    }
    class ne {
      startParse(ee, Pe, Ne) {
        return "string" == typeof ee && (ee = new Ue(ee)), Ne = Ne ? Ne.length ? Ne.map((ee => new ye(ee.from, ee.to))) : [new ye(0, 0)] : [new ye(0, ee.length)], this.createParse(ee, Pe || [], Ne)
      }
      parse(ee, Pe, Ne) {
        let Me = this.startParse(ee, Pe, Ne);
        for (;;) {
          let ee = Me.advance();
          if (ee) return ee
        }
      }
    }
    class Ue {
      constructor(ee) {
        this.string = ee
      }
      get length() {
        return this.string.length
      }
      chunk(ee) {
        return this.string.slice(ee)
      }
      get lineChunks() {
        return !1
      }
      read(ee, Pe) {
        return this.string.slice(ee, Pe)
      }
    }
    new Ye({
      perNode: !0
    })
  },
  55095: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => Re,
      f: () => le,
      j: () => xe,
      l: () => De
    });
    var Me = Ne(55092);
    let qe = 0;
    class ye {
      constructor(ee, Pe, Ne, Me) {
        this.name = ee, this.set = Pe, this.base = Ne, this.modified = Me, this.id = qe++
      }
      toString() {
        let {
          name: ee
        } = this;
        for (let Pe of this.modified) Pe.name && (ee = `${Pe.name}(${ee})`);
        return ee
      }
      static define(ee, Pe) {
        let Ne = "string" == typeof ee ? ee : "?";
        if (ee instanceof ye && (Pe = ee), null === Pe || void 0 === Pe ? void 0 : Pe.base) throw new Error("Can not derive from a modified tag");
        let Me = new ye(Ne, [], null, []);
        if (Me.set.push(Me), Pe)
          for (let qe of Pe.set) Me.set.push(qe);
        return Me
      }
      static defineModifier(ee) {
        let Pe = new te(ee);
        return ee => ee.modified.indexOf(Pe) > -1 ? ee : te.get(ee.base || ee, ee.modified.concat(Pe).sort(((ee, Pe) => ee.id - Pe.id)))
      }
    }
    let Ye = 0;
    class te {
      constructor(ee) {
        this.name = ee, this.instances = [], this.id = Ye++
      }
      static get(ee, Pe) {
        if (!Pe.length) return ee;
        let Ne = Pe[0].instances.find((Ne => {
          return Ne.base == ee && (Me = Pe, qe = Ne.modified, Me.length == qe.length && Me.every(((ee, Pe) => ee == qe[Pe])));
          var Me, qe
        }));
        if (Ne) return Ne;
        let Me = [],
          qe = new ye(ee.name, Me, ee, Pe);
        for (let ye of Pe) ye.instances.push(qe);
        let Ye = function(ee) {
          let Pe = [
            []
          ];
          for (let Ne = 0; Ne < ee.length; Ne++)
            for (let Me = 0, qe = Pe.length; Me < qe; Me++) Pe.push(Pe[Me].concat(ee[Ne]));
          return Pe.sort(((ee, Pe) => Pe.length - ee.length))
        }(Pe);
        for (let ye of ee.set)
          if (!ye.modified.length)
            for (let ee of Ye) Me.push(te.get(ye, ee));
        return qe
      }
    }

    function le(ee) {
      let Pe = Object.create(null);
      for (let Ne in ee) {
        let Me = ee[Ne];
        Array.isArray(Me) || (Me = [Me]);
        for (let ee of Ne.split(" "))
          if (ee) {
            let Ne = [],
              qe = 2,
              ye = ee;
            for (let Pe = 0;;) {
              if ("..." == ye && Pe > 0 && Pe + 3 == ee.length) {
                qe = 1;
                break
              }
              let Me = /^"(?:[^"\\]|\\.)*?"|[^\/!]+/.exec(ye);
              if (!Me) throw new RangeError("Invalid path: " + ee);
              if (Ne.push("*" == Me[0] ? "" : '"' == Me[0][0] ? JSON.parse(Me[0]) : Me[0]), Pe += Me[0].length, Pe == ee.length) break;
              let Ye = ee[Pe++];
              if (Pe == ee.length && "!" == Ye) {
                qe = 0;
                break
              }
              if ("/" != Ye) throw new RangeError("Invalid path: " + ee);
              ye = ee.slice(Pe)
            }
            let Ye = Ne.length - 1,
              te = Ne[Ye];
            if (!te) throw new RangeError("Invalid path: " + ee);
            let le = new Qe(Me, qe, Ye > 0 ? Ne.slice(0, Ye) : null);
            Pe[te] = le.sort(Pe[te])
          }
      }
      return se.add(Pe)
    }
    const se = new Me.i({
      combine(ee, Pe) {
        let Ne, Me, qe;
        for (; ee || Pe;) {
          if (!ee || Pe && ee.depth >= Pe.depth ? (qe = Pe, Pe = Pe.next) : (qe = ee, ee = ee.next), Ne && Ne.mode == qe.mode && !qe.context && !Ne.context) continue;
          let ye = new Qe(qe.tags, qe.mode, qe.context);
          Ne ? Ne.next = ye : Me = ye, Ne = ye
        }
        return Me
      }
    });
    class Qe {
      constructor(ee, Pe, Ne, Me) {
        this.tags = ee, this.mode = Pe, this.context = Ne, this.next = Me
      }
      get opaque() {
        return 0 == this.mode
      }
      get inherit() {
        return 1 == this.mode
      }
      sort(ee) {
        return !ee || ee.depth < this.depth ? (this.next = ee, this) : (ee.next = this.sort(ee.next), ee)
      }
      get depth() {
        return this.context ? this.context.length : 0
      }
    }

    function xe(ee, Pe) {
      let Ne = Object.create(null);
      for (let ye of ee)
        if (Array.isArray(ye.tag))
          for (let ee of ye.tag) Ne[ee.id] = ye.class;
        else Ne[ye.tag.id] = ye.class;
      let {
        scope: Me,
        all: qe = null
      } = Pe || {};
      return {
        style: ee => {
          let Pe = qe;
          for (let Me of ee)
            for (let ee of Me.set) {
              let Me = Ne[ee.id];
              if (Me) {
                Pe = Pe ? Pe + " " + Me : Me;
                break
              }
            }
          return Pe
        },
        scope: Me
      }
    }

    function Re(ee, Pe, Ne) {
      let Me = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        qe = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : ee.length,
        ye = new Le(Me, Array.isArray(Pe) ? Pe : [Pe], Ne);
      ye.highlightRange(ee.cursor(), Me, qe, "", ye.highlighters), ye.flush(qe)
    }
    Qe.empty = new Qe([], 2, null);
    class Le {
      constructor(ee, Pe, Ne) {
        this.at = ee, this.highlighters = Pe, this.span = Ne, this.class = ""
      }
      startSpan(ee, Pe) {
        Pe != this.class && (this.flush(ee), ee > this.at && (this.at = ee), this.class = Pe)
      }
      flush(ee) {
        ee > this.at && this.class && this.span(this.at, ee, this.class)
      }
      highlightRange(ee, Pe, Ne, qe, ye) {
        let {
          type: Ye,
          from: te,
          to: le
        } = ee;
        if (te >= Ne || le <= Pe) return;
        Ye.isTop && (ye = this.highlighters.filter((ee => !ee.scope || ee.scope(Ye))));
        let xe = qe,
          Re = function(ee) {
            let Pe = ee.type.prop(se);
            for (; Pe && Pe.context && !ee.matchContext(Pe.context);) Pe = Pe.next;
            return Pe || null
          }(ee) || Qe.empty,
          Le = function(ee, Pe) {
            let Ne = null;
            for (let Me of ee) {
              let ee = Me.style(Pe);
              ee && (Ne = Ne ? Ne + " " + ee : ee)
            }
            return Ne
          }(ye, Re.tags);
        if (Le && (xe && (xe += " "), xe += Le, 1 == Re.mode && (qe += (qe ? " " : "") + Le)), this.startSpan(Math.max(Pe, te), xe), Re.opaque) return;
        let me = ee.tree && ee.tree.prop(Me.i.mounted);
        if (me && me.overlay) {
          let Me = ee.node.enter(me.overlay[0].from + te, 1),
            Ye = this.highlighters.filter((ee => !ee.scope || ee.scope(me.tree.type))),
            se = ee.firstChild();
          for (let Qe = 0, Re = te;; Qe++) {
            let Le = Qe < me.overlay.length ? me.overlay[Qe] : null,
              he = Le ? Le.from + te : le,
              ue = Math.max(Pe, Re),
              He = Math.min(Ne, he);
            if (ue < He && se)
              for (; ee.from < He && (this.highlightRange(ee, ue, He, qe, ye), this.startSpan(Math.min(He, ee.to), xe), !(ee.to >= he) && ee.nextSibling()););
            if (!Le || he > Ne) break;
            Re = Le.to + te, Re > Pe && (this.highlightRange(Me.cursor(), Math.max(Pe, Le.from + te), Math.min(Ne, Re), "", Ye), this.startSpan(Math.min(Ne, Re), xe))
          }
          se && ee.parent()
        } else if (ee.firstChild()) {
          me && (qe = "");
          do {
            if (!(ee.to <= Pe)) {
              if (ee.from >= Ne) break;
              this.highlightRange(ee, Pe, Ne, qe, ye), this.startSpan(Math.min(Ne, ee.to), xe)
            }
          } while (ee.nextSibling());
          ee.parent()
        }
      }
    }
    const me = ye.define,
      he = me(),
      ue = me(),
      He = me(ue),
      Xe = me(ue),
      de = me(),
      Ve = me(de),
      Fe = me(de),
      Se = me(),
      Ze = me(Se),
      je = me(),
      Ke = me(),
      ze = me(),
      We = me(ze),
      ke = me(),
      De = {
        comment: he,
        lineComment: me(he),
        blockComment: me(he),
        docComment: me(he),
        name: ue,
        variableName: me(ue),
        typeName: He,
        tagName: me(He),
        propertyName: Xe,
        attributeName: me(Xe),
        className: me(ue),
        labelName: me(ue),
        namespace: me(ue),
        macroName: me(ue),
        literal: de,
        string: Ve,
        docString: me(Ve),
        character: me(Ve),
        attributeValue: me(Ve),
        number: Fe,
        integer: me(Fe),
        float: me(Fe),
        bool: me(de),
        regexp: me(de),
        escape: me(de),
        color: me(de),
        url: me(de),
        keyword: je,
        self: me(je),
        null: me(je),
        atom: me(je),
        unit: me(je),
        modifier: me(je),
        operatorKeyword: me(je),
        controlKeyword: me(je),
        definitionKeyword: me(je),
        moduleKeyword: me(je),
        operator: Ke,
        derefOperator: me(Ke),
        arithmeticOperator: me(Ke),
        logicOperator: me(Ke),
        bitwiseOperator: me(Ke),
        compareOperator: me(Ke),
        updateOperator: me(Ke),
        definitionOperator: me(Ke),
        typeOperator: me(Ke),
        controlOperator: me(Ke),
        punctuation: ze,
        separator: me(ze),
        bracket: We,
        angleBracket: me(We),
        squareBracket: me(We),
        paren: me(We),
        brace: me(We),
        content: Se,
        heading: Ze,
        heading1: me(Ze),
        heading2: me(Ze),
        heading3: me(Ze),
        heading4: me(Ze),
        heading5: me(Ze),
        heading6: me(Ze),
        contentSeparator: me(Se),
        list: me(Se),
        quote: me(Se),
        emphasis: me(Se),
        strong: me(Se),
        link: me(Se),
        monospace: me(Se),
        strikethrough: me(Se),
        inserted: me(),
        deleted: me(),
        changed: me(),
        invalid: me(),
        meta: ke,
        documentMeta: me(ke),
        annotation: me(ke),
        processingInstruction: me(ke),
        definition: ye.defineModifier("definition"),
        constant: ye.defineModifier("constant"),
        function: ye.defineModifier("function"),
        standard: ye.defineModifier("standard"),
        local: ye.defineModifier("local"),
        special: ye.defineModifier("special")
      };
    for (let Je in De) {
      let ee = De[Je];
      ee instanceof ye && (ee.name = Je)
    }
    xe([{
      tag: De.link,
      class: "tok-link"
    }, {
      tag: De.heading,
      class: "tok-heading"
    }, {
      tag: De.emphasis,
      class: "tok-emphasis"
    }, {
      tag: De.strong,
      class: "tok-strong"
    }, {
      tag: De.keyword,
      class: "tok-keyword"
    }, {
      tag: De.atom,
      class: "tok-atom"
    }, {
      tag: De.bool,
      class: "tok-bool"
    }, {
      tag: De.url,
      class: "tok-url"
    }, {
      tag: De.labelName,
      class: "tok-labelName"
    }, {
      tag: De.inserted,
      class: "tok-inserted"
    }, {
      tag: De.deleted,
      class: "tok-deleted"
    }, {
      tag: De.literal,
      class: "tok-literal"
    }, {
      tag: De.string,
      class: "tok-string"
    }, {
      tag: De.number,
      class: "tok-number"
    }, {
      tag: [De.regexp, De.escape, De.special(De.string)],
      class: "tok-string2"
    }, {
      tag: De.variableName,
      class: "tok-variableName"
    }, {
      tag: De.local(De.variableName),
      class: "tok-variableName tok-local"
    }, {
      tag: De.definition(De.variableName),
      class: "tok-variableName tok-definition"
    }, {
      tag: De.special(De.variableName),
      class: "tok-variableName2"
    }, {
      tag: De.definition(De.propertyName),
      class: "tok-propertyName tok-definition"
    }, {
      tag: De.typeName,
      class: "tok-typeName"
    }, {
      tag: De.namespace,
      class: "tok-namespace"
    }, {
      tag: De.className,
      class: "tok-className"
    }, {
      tag: De.macroName,
      class: "tok-macroName"
    }, {
      tag: De.propertyName,
      class: "tok-propertyName"
    }, {
      tag: De.operator,
      class: "tok-operator"
    }, {
      tag: De.comment,
      class: "tok-comment"
    }, {
      tag: De.meta,
      class: "tok-meta"
    }, {
      tag: De.invalid,
      class: "tok-invalid"
    }, {
      tag: De.punctuation,
      class: "tok-punctuation"
    }])
  },
  55105: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => te.i,
      d: () => Ye.D,
      g: () => Ye.L,
      h: () => Ye.M,
      j: () => te.n,
      m: () => ZN,
      o: () => te.M,
      p: () => te.hb
    });
    var Me = Ne(1870),
      qe = Ne(1863),
      ye = Ne(64),
      Ye = Ne(55060),
      te = Ne(55064),
      le = Ne(55088),
      se = Ne(55092);

    function Qe(ee, Pe) {
      return Ne => {
        let {
          state: Me,
          dispatch: qe
        } = Ne;
        if (Me.readOnly) return !1;
        let ye = ee(Pe, Me);
        return !!ye && (qe(Me.update(ye)), !0)
      }
    }
    const xe = Qe(He, 0),
      Re = Qe(ue, 0),
      Le = Qe(((ee, Pe) => ue(ee, Pe, function(ee) {
        let Pe = [];
        for (let Ne of ee.selection.FR) {
          let Me = ee.doc.lineAt(Ne.from),
            qe = Ne.to <= Me.to ? Me : ee.doc.lineAt(Ne.to);
          qe.from > Me.from && qe.from == Ne.to && (qe = Ne.to == Me.to + 1 ? Me : ee.doc.lineAt(Ne.to - 1));
          let ye = Pe.length - 1;
          ye >= 0 && Pe[ye].to > Me.from ? Pe[ye].to = qe.to : Pe.push({
            from: Me.from + /^\s*/.exec(Me.text)[0].length,
            to: qe.to
          })
        }
        return Pe
      }(Pe))), 0);

    function me(ee, Pe) {
      let Ne = ee.languageDataAt("commentTokens", Pe, 1);
      return Ne.length ? Ne[0] : {}
    }
    const he = 50;

    function ue(ee, Pe) {
      let Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Pe.selection.FR,
        Me = Ne.map((ee => me(Pe, ee.from).block));
      if (!Me.every((ee => ee))) return null;
      let qe = Ne.map(((ee, Ne) => function(ee, Pe, Ne, Me) {
        let qe, ye, {
            open: Ye,
            close: te
          } = Pe,
          le = ee.sliceDoc(Ne - he, Ne),
          se = ee.sliceDoc(Me, Me + he),
          Qe = /\s*$/.exec(le)[0].length,
          xe = /^\s*/.exec(se)[0].length,
          Re = le.length - Qe;
        if (le.slice(Re - Ye.length, Re) == Ye && se.slice(xe, xe + te.length) == te) return {
          open: {
            pos: Ne - Qe,
            margin: Qe && 1
          },
          close: {
            pos: Me + xe,
            margin: xe && 1
          }
        };
        Me - Ne <= 2 * he ? qe = ye = ee.sliceDoc(Ne, Me) : (qe = ee.sliceDoc(Ne, Ne + he), ye = ee.sliceDoc(Me - he, Me));
        let Le = /^\s*/.exec(qe)[0].length,
          me = /\s*$/.exec(ye)[0].length,
          ue = ye.length - me - te.length;
        return qe.slice(Le, Le + Ye.length) == Ye && ye.slice(ue, ue + te.length) == te ? {
          open: {
            pos: Ne + Le + Ye.length,
            margin: /\s/.test(qe.charAt(Le + Ye.length)) ? 1 : 0
          },
          close: {
            pos: Me - me - te.length,
            margin: /\s/.test(ye.charAt(ue - 1)) ? 1 : 0
          }
        } : null
      }(Pe, Me[Ne], ee.from, ee.to)));
      if (2 != ee && !qe.every((ee => ee))) return {
        changes: Pe.changes(Ne.map(((ee, Pe) => qe[Pe] ? [] : [{
          from: ee.from,
          insert: Me[Pe].open + " "
        }, {
          from: ee.to,
          insert: " " + Me[Pe].close
        }])))
      };
      if (1 != ee && qe.some((ee => ee))) {
        let ee = [];
        for (let Pe, Ne = 0; Ne < qe.length; Ne++)
          if (Pe = qe[Ne]) {
            let qe = Me[Ne],
              {
                open: ye,
                close: Ye
              } = Pe;
            ee.push({
              from: ye.pos - qe.open.length,
              to: ye.pos + ye.margin
            }, {
              from: Ye.pos - Ye.margin,
              to: Ye.pos + qe.close.length
            })
          } return {
          changes: ee
        }
      }
      return null
    }

    function He(ee, Pe) {
      let Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Pe.selection.FR,
        Me = [],
        qe = -1;
      ee: for (let {
          from: ye,
          to: Ye
        }
        of Ne) {
        let ee, Ne = Me.length,
          te = 1e9;
        for (let le = ye; le <= Ye;) {
          let Ne = Pe.doc.lineAt(le);
          if (void 0 == ee && (ee = me(Pe, Ne.from).line, !ee)) continue ee;
          if (Ne.from > qe && (ye == Ye || Ye > Ne.from)) {
            qe = Ne.from;
            let Pe = /^\s*/.exec(Ne.text)[0].length,
              ye = Pe == Ne.length,
              Ye = Ne.text.slice(Pe, Pe + ee.length) == ee ? Pe : -1;
            Pe < Ne.text.length && Pe < te && (te = Pe), Me.push({
              line: Ne,
              comment: Ye,
              token: ee,
              indent: Pe,
              empty: ye,
              single: !1
            })
          }
          le = Ne.to + 1
        }
        if (te < 1e9)
          for (let Pe = Ne; Pe < Me.length; Pe++) Me[Pe].indent < Me[Pe].line.text.length && (Me[Pe].indent = te);
        Me.length == Ne + 1 && (Me[Ne].single = !0)
      }
      if (2 != ee && Me.some((ee => ee.comment < 0 && (!ee.empty || ee.single)))) {
        let ee = [];
        for (let {
            line: Pe,
            token: qe,
            indent: ye,
            empty: Ye,
            single: te
          }
          of Me) !te && Ye || ee.push({
          from: Pe.from + ye,
          insert: qe + " "
        });
        let Ne = Pe.changes(ee);
        return {
          changes: Ne,
          selection: Pe.selection.map(Ne, 1)
        }
      }
      if (1 != ee && Me.some((ee => ee.comment >= 0))) {
        let ee = [];
        for (let {
            line: Pe,
            comment: Ne,
            token: qe
          }
          of Me)
          if (Ne >= 0) {
            let Me = Pe.from + Ne,
              ye = Me + qe.length;
            " " == Pe.text[ye - Pe.from] && ye++, ee.push({
              from: Me,
              to: ye
            })
          } return {
          changes: ee
        }
      }
      return null
    }
    const Xe = Ye.e.define(),
      de = Ye.e.define(),
      Ve = Ye.y.define(),
      Fe = Ye.y.define({
        combine: ee => (0, Ye.ab)(ee, {
          minDepth: 100,
          newGroupDelay: 500,
          joinToEvent: (ee, Pe) => Pe
        }, {
          minDepth: Math.max,
          newGroupDelay: Math.min,
          joinToEvent: (ee, Pe) => (Ne, Me) => ee(Ne, Me) || Pe(Ne, Me)
        })
      }),
      Se = Ye.M.define({
        create: () => Te.empty,
        update(ee, Pe) {
          let Ne = Pe.state.facet(Fe),
            Me = Pe.annotation(Xe);
          if (Me) {
            let qe = ke.fromTransaction(Pe, Me.selection),
              ye = Me.side,
              Ye = 0 == ye ? ee.undone : ee.done;
            return Ye = qe ? De(Ye, Ye.length, Ne.minDepth, qe) : Ae(Ye, Pe.startState.selection), new Te(0 == ye ? Me.rest : Ye, 0 == ye ? Ye : Me.rest)
          }
          let qe = Pe.annotation(de);
          if ("full" != qe && "before" != qe || (ee = ee.isolate()), !1 === Pe.annotation(Ye.S.addToHistory)) return Pe.changes.empty ? ee : ee.addMapping(Pe.changes.desc);
          let ye = ke.fromTransaction(Pe),
            te = Pe.annotation(Ye.S.time),
            le = Pe.annotation(Ye.S.userEvent);
          return ye ? ee = ee.addChanges(ye, te, le, Ne, Pe) : Pe.selection && (ee = ee.addSelection(Pe.startState.selection, te, le, Ne.newGroupDelay)), "full" != qe && "after" != qe || (ee = ee.isolate()), ee
        },
        toJSON: ee => ({
          done: ee.done.map((ee => ee.toJSON())),
          undone: ee.undone.map((ee => ee.toJSON()))
        }),
        fromJSON: ee => new Te(ee.done.map(ke.fromJSON), ee.undone.map(ke.fromJSON))
      });

    function Ze(ee, Pe) {
      return function(Ne) {
        let {
          state: Me,
          dispatch: qe
        } = Ne;
        if (!Pe && Me.readOnly) return !1;
        let ye = Me.field(Se, !1);
        if (!ye) return !1;
        let Ye = ye.pop(ee, Me, Pe);
        return !!Ye && (qe(Ye), !0)
      }
    }
    const je = Ze(0, !1),
      Ke = Ze(1, !1),
      ze = Ze(0, !0),
      We = Ze(1, !0);
    class ke {
      constructor(ee, Pe, Ne, Me, qe) {
        this.changes = ee, this.effects = Pe, this.mapped = Ne, this.startSelection = Me, this.selectionsAfter = qe
      }
      setSelAfter(ee) {
        return new ke(this.changes, this.effects, this.mapped, this.startSelection, ee)
      }
      toJSON() {
        var ee, Pe, Ne;
        return {
          changes: null === (ee = this.changes) || void 0 === ee ? void 0 : ee.toJSON(),
          mapped: null === (Pe = this.mapped) || void 0 === Pe ? void 0 : Pe.toJSON(),
          startSelection: null === (Ne = this.startSelection) || void 0 === Ne ? void 0 : Ne.toJSON(),
          selectionsAfter: this.selectionsAfter.map((ee => ee.toJSON()))
        }
      }
      static fromJSON(ee) {
        return new ke(ee.changes && Ye.ChangeSet.fromJSON(ee.changes), [], ee.mapped && Ye.i.fromJSON(ee.mapped), ee.startSelection && Ye.q.fromJSON(ee.startSelection), ee.selectionsAfter.map(Ye.q.fromJSON))
      }
      static fromTransaction(ee, Pe) {
        let Ne = ve;
        for (let Me of ee.startState.facet(Ve)) {
          let Pe = Me(ee);
          Pe.length && (Ne = Ne.concat(Pe))
        }
        return !Ne.length && ee.changes.empty ? null : new ke(ee.changes.invert(ee.startState.doc), Ne, void 0, Pe || ee.startState.selection, ve)
      }
      static selection(ee) {
        return new ke(void 0, ve, void 0, void 0, ee)
      }
    }

    function De(ee, Pe, Ne, Me) {
      let qe = Pe + 1 > Ne + 20 ? Pe - Ne - 1 : 0,
        ye = ee.slice(qe, Pe);
      return ye.push(Me), ye
    }

    function Je(ee, Pe) {
      return ee.length ? Pe.length ? ee.concat(Pe) : ee : Pe
    }
    const ve = [],
      pe = 200;

    function Ae(ee, Pe) {
      if (ee.length) {
        let Ne = ee[ee.length - 1],
          Me = Ne.selectionsAfter.slice(Math.max(0, Ne.selectionsAfter.length - pe));
        return Me.length && Me[Me.length - 1].eq(Pe) ? ee : (Me.push(Pe), De(ee, ee.length - 1, 1e9, Ne.setSelAfter(Me)))
      }
      return [ke.selection([Pe])]
    }

    function ne(ee) {
      let Pe = ee[ee.length - 1],
        Ne = ee.slice();
      return Ne[ee.length - 1] = Pe.setSelAfter(Pe.selectionsAfter.slice(0, Pe.selectionsAfter.length - 1)), Ne
    }

    function Ue(ee, Pe) {
      if (!ee.length) return ee;
      let Ne = ee.length,
        Me = ve;
      for (; Ne;) {
        let qe = we(ee[Ne - 1], Pe, Me);
        if (qe.changes && !qe.changes.empty || qe.effects.length) {
          let Pe = ee.slice(0, Ne);
          return Pe[Ne - 1] = qe, Pe
        }
        Pe = qe.mapped, Ne--, Me = qe.selectionsAfter
      }
      return Me.length ? [ke.selection(Me)] : ve
    }

    function we(ee, Pe, Ne) {
      let Me = Je(ee.selectionsAfter.length ? ee.selectionsAfter.map((ee => ee.map(Pe))) : ve, Ne);
      if (!ee.changes) return ke.selection(Me);
      let qe = ee.changes.map(Pe),
        ye = Pe.mapDesc(ee.changes, !0),
        te = ee.mapped ? ee.mapped.composeDesc(ye) : ye;
      return new ke(qe, Ye.L.mapEffects(ee.effects, Pe), te, ee.startSelection.map(ye), Me)
    }
    const Ee = /^(input\.type|delete)($|\.)/;
    class Te {
      constructor(ee, Pe) {
        let Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          Me = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : void 0;
        this.done = ee, this.undone = Pe, this.prevTime = Ne, this.prevUserEvent = Me
      }
      isolate() {
        return this.prevTime ? new Te(this.done, this.undone) : this
      }
      addChanges(ee, Pe, Ne, Me, qe) {
        let ye = this.done,
          te = ye[ye.length - 1];
        return ye = te && te.changes && !te.changes.empty && ee.changes && (!Ne || Ee.test(Ne)) && (!te.selectionsAfter.length && Pe - this.prevTime < Me.newGroupDelay && Me.joinToEvent(qe, function(ee, Pe) {
          let Ne = [],
            Me = !1;
          return ee.iterChangedRanges(((ee, Pe) => Ne.push(ee, Pe))), Pe.iterChangedRanges(((ee, Pe, qe, ye) => {
            for (let Ye = 0; Ye < Ne.length;) {
              let ee = Ne[Ye++],
                Pe = Ne[Ye++];
              ye >= ee && qe <= Pe && (Me = !0)
            }
          })), Me
        }(te.changes, ee.changes)) || "input.type.compose" == Ne) ? De(ye, ye.length - 1, Me.minDepth, new ke(ee.changes.compose(te.changes), Je(Ye.L.mapEffects(ee.effects, te.changes), te.effects), te.mapped, te.startSelection, ve)) : De(ye, ye.length, Me.minDepth, ee), new Te(ye, ve, Pe, Ne)
      }
      addSelection(ee, Pe, Ne, Me) {
        let qe = this.done.length ? this.done[this.done.length - 1].selectionsAfter : ve;
        return qe.length > 0 && Pe - this.prevTime < Me && Ne == this.prevUserEvent && Ne && /^select($|\.)/.test(Ne) && (ye = qe[qe.length - 1], Ye = ee, ye.FR.length == Ye.FR.length && 0 === ye.FR.filter(((ee, Pe) => ee.empty != Ye.FR[Pe].empty)).length) ? this : new Te(Ae(this.done, ee), this.undone, Pe, Ne);
        var ye, Ye
      }
      addMapping(ee) {
        return new Te(Ue(this.done, ee), Ue(this.undone, ee), this.prevTime, this.prevUserEvent)
      }
      pop(ee, Pe, Ne) {
        let Me = 0 == ee ? this.done : this.undone;
        if (0 == Me.length) return null;
        let qe = Me[Me.length - 1],
          ye = qe.selectionsAfter[0] || (qe.startSelection ? qe.startSelection.map(qe.changes.invertedDesc, 1) : Pe.selection);
        if (Ne && qe.selectionsAfter.length) return Pe.update({
          selection: qe.selectionsAfter[qe.selectionsAfter.length - 1],
          annotations: Xe.of({
            side: ee,
            rest: ne(Me),
            selection: ye
          }),
          userEvent: 0 == ee ? "select.undo" : "select.redo",
          scrollIntoView: !0
        });
        if (qe.changes) {
          let Ne = 1 == Me.length ? ve : Me.slice(0, Me.length - 1);
          return qe.mapped && (Ne = Ue(Ne, qe.mapped)), Pe.update({
            changes: qe.changes,
            selection: qe.startSelection,
            effects: qe.effects,
            annotations: Xe.of({
              side: ee,
              rest: Ne,
              selection: ye
            }),
            filter: !1,
            userEvent: 0 == ee ? "undo" : "redo",
            scrollIntoView: !0
          })
        }
        return null
      }
    }
    Te.empty = new Te(ve, ve);
    const oe = [{
      key: "Mod-z",
      run: je,
      preventDefault: !0
    }, {
      key: "Mod-y",
      mac: "Mod-Shift-z",
      run: Ke,
      preventDefault: !0
    }, {
      linux: "Ctrl-Shift-z",
      run: Ke,
      preventDefault: !0
    }, {
      key: "Mod-u",
      run: ze,
      preventDefault: !0
    }, {
      key: "Alt-u",
      mac: "Mod-Shift-u",
      run: We,
      preventDefault: !0
    }];

    function ge(ee, Pe) {
      return Ye.q.create(ee.FR.map(Pe), ee.mainIndex)
    }

    function Ge(ee, Pe) {
      return ee.update({
        selection: Pe,
        scrollIntoView: !0,
        userEvent: "select"
      })
    }

    function re(ee, Pe) {
      let {
        state: Ne,
        dispatch: Me
      } = ee, qe = ge(Ne.selection, Pe);
      return !qe.eq(Ne.selection, !0) && (Me(Ge(Ne, qe)), !0)
    }

    function Be(ee, Pe) {
      return Ye.q.cursor(Pe ? ee.to : ee.from)
    }

    function Ce(ee, Pe) {
      return re(ee, (Ne => Ne.empty ? ee.moveByChar(Ne, Pe) : Be(Ne, Pe)))
    }

    function fe(ee) {
      return ee.textDirectionAt(ee.state.selection.main.head) == te.e.LTR
    }
    const Ie = ee => Ce(ee, !fe(ee)),
      ie = ee => Ce(ee, fe(ee));

    function Oe(ee, Pe) {
      return re(ee, (Ne => Ne.empty ? ee.moveByGroup(Ne, Pe) : Be(Ne, Pe)))
    }
    "undefined" != typeof Intl && Intl.Segmenter;

    function ce(ee, Pe, Ne) {
      if (Pe.type.prop(Ne)) return !0;
      let Me = Pe.to - Pe.from;
      return Me && (Me > 2 || /[^\s,.;:]/.test(ee.sliceDoc(Pe.from, Pe.to))) || Pe.firstChild
    }

    function ae(ee, Pe, Ne) {
      let Me, qe, ye = (0, le.nb)(ee).resolveInner(Pe.head),
        te = Ne ? se.i.closedBy : se.i.openedBy;
      for (let Ye = Pe.head;;) {
        let Pe = Ne ? ye.childAfter(Ye) : ye.childBefore(Ye);
        if (!Pe) break;
        ce(ee, Pe, te) ? ye = Pe : Ye = Ne ? Pe.to : Pe.from
      }
      return qe = ye.type.prop(te) && (Me = Ne ? (0, le.db)(ee, ye.from, 1) : (0, le.db)(ee, ye.to, -1)) && Me.matched ? Ne ? Me.end.to : Me.end.from : Ne ? ye.to : ye.from, Ye.q.cursor(qe, Ne ? -1 : 1)
    }

    function be(ee, Pe) {
      return re(ee, (Ne => {
        if (!Ne.empty) return Be(Ne, Pe);
        let Me = ee.moveVertically(Ne, Pe);
        return Me.head != Ne.head ? Me : ee.moveToLineBoundary(Ne, Pe)
      }))
    }
    const eP = ee => be(ee, !1),
      PP = ee => be(ee, !0);

    function NP(ee) {
      let Pe, Ne = ee.scrollDOM.clientHeight < ee.scrollDOM.scrollHeight - 2,
        Me = 0,
        qe = 0;
      if (Ne) {
        for (let Pe of ee.state.facet(te.i.scrollMargins)) {
          let Ne = Pe(ee);
          (null === Ne || void 0 === Ne ? void 0 : Ne.top) && (Me = Math.max(null === Ne || void 0 === Ne ? void 0 : Ne.top, Me)), (null === Ne || void 0 === Ne ? void 0 : Ne.bottom) && (qe = Math.max(null === Ne || void 0 === Ne ? void 0 : Ne.bottom, qe))
        }
        Pe = ee.scrollDOM.clientHeight - Me - qe
      } else Pe = (ee.dom.ownerDocument.defaultView || window).innerHeight;
      return {
        marginTop: Me,
        marginBottom: qe,
        selfScroll: Ne,
        height: Math.max(ee.defaultLineHeight, Pe - 5)
      }
    }

    function MP(ee, Pe) {
      let Ne, Me = NP(ee),
        {
          state: qe
        } = ee,
        ye = ge(qe.selection, (Ne => Ne.empty ? ee.moveVertically(Ne, Pe, Me.height) : Be(Ne, Pe)));
      if (ye.eq(qe.selection)) return !1;
      if (Me.selfScroll) {
        let Pe = ee.coordsAtPos(qe.selection.main.head),
          Ye = ee.scrollDOM.getBoundingClientRect(),
          le = Ye.top + Me.marginTop,
          se = Ye.bottom - Me.marginBottom;
        Pe && Pe.top > le && Pe.bottom < se && (Ne = te.i.scrollIntoView(ye.main.head, {
          y: "start",
          yMargin: Pe.top - le
        }))
      }
      return ee.dispatch(Ge(qe, ye), {
        effects: Ne
      }), !0
    }
    const qP = ee => MP(ee, !1),
      yP = ee => MP(ee, !0);

    function YP(ee, Pe, Ne) {
      let Me = ee.lineBlockAt(Pe.head),
        qe = ee.moveToLineBoundary(Pe, Ne);
      if (qe.head == Pe.head && qe.head != (Ne ? Me.to : Me.from) && (qe = ee.moveToLineBoundary(Pe, Ne, !1)), !Ne && qe.head == Me.from && Me.length) {
        let Ne = /^\s*/.exec(ee.state.sliceDoc(Me.from, Math.min(Me.from + 100, Me.to)))[0].length;
        Ne && Pe.head != Me.from + Ne && (qe = Ye.q.cursor(Me.from + Ne))
      }
      return qe
    }

    function tP(ee, Pe, Ne) {
      let Me = !1,
        qe = ge(ee.selection, (Pe => {
          let qe = (0, le.db)(ee, Pe.head, -1) || (0, le.db)(ee, Pe.head, 1) || Pe.head > 0 && (0, le.db)(ee, Pe.head - 1, 1) || Pe.head < ee.doc.length && (0, le.db)(ee, Pe.head + 1, -1);
          if (!qe || !qe.end) return Pe;
          Me = !0;
          let ye = qe.start.from == Pe.head ? qe.end.to : qe.end.from;
          return Ne ? Ye.q.range(Pe.anchor, ye) : Ye.q.cursor(ye)
        }));
      return !!Me && (Pe(Ge(ee, qe)), !0)
    }

    function lP(ee, Pe) {
      let Ne = ge(ee.state.selection, (ee => {
        let Ne = Pe(ee);
        return Ye.q.range(ee.anchor, Ne.head, Ne.goalColumn, Ne.bidiLevel || void 0, Ne.assoc)
      }));
      return !Ne.eq(ee.state.selection) && (ee.dispatch(Ge(ee.state, Ne)), !0)
    }

    function sP(ee, Pe) {
      return lP(ee, (Ne => ee.moveByChar(Ne, Pe)))
    }
    const QP = ee => sP(ee, !fe(ee)),
      xP = ee => sP(ee, fe(ee));

    function RP(ee, Pe) {
      return lP(ee, (Ne => ee.moveByGroup(Ne, Pe)))
    }

    function LP(ee, Pe) {
      return lP(ee, (Ne => ee.moveVertically(Ne, Pe)))
    }
    const mP = ee => LP(ee, !1),
      hP = ee => LP(ee, !0);

    function uP(ee, Pe) {
      return lP(ee, (Ne => ee.moveVertically(Ne, Pe, NP(ee).height)))
    }
    const HP = ee => uP(ee, !1),
      XP = ee => uP(ee, !0),
      dP = ee => {
        let {
          state: Pe,
          dispatch: Ne
        } = ee;
        return Ne(Ge(Pe, {
          anchor: 0
        })), !0
      },
      VP = ee => {
        let {
          state: Pe,
          dispatch: Ne
        } = ee;
        return Ne(Ge(Pe, {
          anchor: Pe.doc.length
        })), !0
      },
      FP = ee => {
        let {
          state: Pe,
          dispatch: Ne
        } = ee;
        return Ne(Ge(Pe, {
          anchor: Pe.selection.main.anchor,
          head: 0
        })), !0
      },
      SP = ee => {
        let {
          state: Pe,
          dispatch: Ne
        } = ee;
        return Ne(Ge(Pe, {
          anchor: Pe.selection.main.anchor,
          head: Pe.doc.length
        })), !0
      };

    function ZP(ee, Pe) {
      let {
        state: Ne
      } = ee, Me = Ne.selection, qe = Ne.selection.FR.slice();
      for (let ye of Ne.selection.FR) {
        let Me = Ne.doc.lineAt(ye.head);
        if (Pe ? Me.to < ee.state.doc.length : Me.from > 0)
          for (let Ne = ye;;) {
            let ye = ee.moveVertically(Ne, Pe);
            if (ye.head < Me.from || ye.head > Me.to) {
              qe.some((ee => ee.head == ye.head)) || qe.push(ye);
              break
            }
            if (ye.head == Ne.head) break;
            Ne = ye
          }
      }
      return qe.length != Me.FR.length && (ee.dispatch(Ge(Ne, Ye.q.create(qe, qe.length - 1))), !0)
    }

    function jP(ee, Pe) {
      if (ee.state.readOnly) return !1;
      let Ne = "delete.selection",
        {
          state: Me
        } = ee,
        qe = Me.changeByRange((Me => {
          let {
            from: qe,
            to: ye
          } = Me;
          if (qe == ye) {
            let Ye = Pe(Me);
            Ye < qe ? (Ne = "delete.backward", Ye = KP(ee, Ye, !1)) : Ye > qe && (Ne = "delete.forward", Ye = KP(ee, Ye, !0)), qe = Math.min(qe, Ye), ye = Math.max(ye, Ye)
          } else qe = KP(ee, qe, !1), ye = KP(ee, ye, !0);
          return qe == ye ? {
            range: Me
          } : {
            changes: {
              from: qe,
              to: ye
            },
            range: Ye.q.cursor(qe, qe < Me.head ? -1 : 1)
          }
        }));
      return !qe.changes.empty && (ee.dispatch(Me.update(qe, {
        scrollIntoView: !0,
        userEvent: Ne,
        effects: "delete.selection" == Ne ? te.i.announce.of(Me.phrase("Selection deleted")) : void 0
      })), !0)
    }

    function KP(ee, Pe, Ne) {
      if (ee instanceof te.i)
        for (let Me of ee.state.facet(te.i.atomicRanges).map((Pe => Pe(ee)))) Me.between(Pe, Pe, ((ee, Me) => {
          ee < Pe && Me > Pe && (Pe = Ne ? Me : ee)
        }));
      return Pe
    }
    const zP = (ee, Pe, Ne) => jP(ee, (Me => {
        let qe, ye, te = Me.from,
          {
            state: se
          } = ee,
          Qe = se.doc.lineAt(te);
        if (Ne && !Pe && te > Qe.from && te < Qe.from + 200 && !/[^ \t]/.test(qe = Qe.text.slice(0, te - Qe.from))) {
          if ("\t" == qe[qe.length - 1]) return te - 1;
          let ee = (0, Ye.db)(qe, se.tabSize) % (0, le.O)(se) || (0, le.O)(se);
          for (let Pe = 0; Pe < ee && " " == qe[qe.length - 1 - Pe]; Pe++) te--;
          ye = te
        } else ye = (0, Ye.fb)(Qe.text, te - Qe.from, Pe, Pe) + Qe.from, ye == te && Qe.number != (Pe ? se.doc.lines : 1) ? ye += Pe ? 1 : -1 : !Pe && /[\ufe00-\ufe0f]/.test(Qe.text.slice(ye - Qe.from, te - Qe.from)) && (ye = (0, Ye.fb)(Qe.text, ye - Qe.from, !1, !1) + Qe.from);
        return ye
      })),
      WP = ee => zP(ee, !1, !0),
      kP = ee => zP(ee, !0, !1),
      DP = (ee, Pe) => jP(ee, (Ne => {
        let Me = Ne.head,
          {
            state: qe
          } = ee,
          ye = qe.doc.lineAt(Me),
          te = qe.charCategorizer(Me);
        for (let ee = null;;) {
          if (Me == (Pe ? ye.to : ye.from)) {
            Me == Ne.head && ye.number != (Pe ? qe.doc.lines : 1) && (Me += Pe ? 1 : -1);
            break
          }
          let le = (0, Ye.fb)(ye.text, Me - ye.from, Pe) + ye.from,
            se = ye.text.slice(Math.min(Me, le) - ye.from, Math.max(Me, le) - ye.from),
            Qe = te(se);
          if (null != ee && Qe != ee) break;
          " " == se && Me == Ne.head || (ee = Qe), Me = le
        }
        return Me
      })),
      JP = ee => DP(ee, !1);

    function vP(ee) {
      let Pe = [],
        Ne = -1;
      for (let Me of ee.selection.FR) {
        let qe = ee.doc.lineAt(Me.from),
          ye = ee.doc.lineAt(Me.to);
        if (Me.empty || Me.to != ye.from || (ye = ee.doc.lineAt(Me.to - 1)), Ne >= qe.number) {
          let ee = Pe[Pe.length - 1];
          ee.to = ye.to, ee.FR.push(Me)
        } else Pe.push({
          from: qe.from,
          to: ye.to,
          FR: [Me]
        });
        Ne = ye.number + 1
      }
      return Pe
    }

    function pP(ee, Pe, Ne) {
      if (ee.readOnly) return !1;
      let Me = [],
        qe = [];
      for (let ye of vP(ee)) {
        if (Ne ? ye.to == ee.doc.length : 0 == ye.from) continue;
        let Pe = ee.doc.lineAt(Ne ? ye.to + 1 : ye.from - 1),
          te = Pe.length + 1;
        if (Ne) {
          Me.push({
            from: ye.to,
            to: Pe.to
          }, {
            from: ye.from,
            insert: Pe.text + ee.lineBreak
          });
          for (let Pe of ye.FR) qe.push(Ye.q.range(Math.min(ee.doc.length, Pe.anchor + te), Math.min(ee.doc.length, Pe.head + te)))
        } else {
          Me.push({
            from: Pe.from,
            to: ye.from
          }, {
            from: ye.to,
            insert: ee.lineBreak + Pe.text
          });
          for (let ee of ye.FR) qe.push(Ye.q.range(ee.anchor - te, ee.head - te))
        }
      }
      return !!Me.length && (Pe(ee.update({
        changes: Me,
        scrollIntoView: !0,
        selection: Ye.q.create(qe, ee.selection.mainIndex),
        userEvent: "move.line"
      })), !0)
    }

    function AP(ee, Pe, Ne) {
      if (ee.readOnly) return !1;
      let Me = [];
      for (let ye of vP(ee)) Ne ? Me.push({
        from: ye.from,
        insert: ee.doc.slice(ye.from, ye.to) + ee.lineBreak
      }) : Me.push({
        from: ye.to,
        insert: ee.lineBreak + ee.doc.slice(ye.from, ye.to)
      });
      let qe = ee.changes(Me);
      return Pe(ee.update({
        changes: qe,
        selection: ee.selection.map(qe, Ne ? 1 : -1),
        scrollIntoView: !0,
        userEvent: "input.copyline"
      })), !0
    }
    const nP = UP(!1);

    function UP(ee) {
      return Pe => {
        let {
          state: Ne,
          dispatch: Me
        } = Pe;
        if (Ne.readOnly) return !1;
        let qe = Ne.changeByRange((Pe => {
          let {
            from: Me,
            to: qe
          } = Pe, ye = Ne.doc.lineAt(Me), te = !ee && Me == qe && function(ee, Pe) {
            if (/\(\)|\[\]|\{\}/.test(ee.sliceDoc(Pe - 1, Pe + 1))) return {
              from: Pe,
              to: Pe
            };
            let Ne, Me = (0, le.nb)(ee).resolveInner(Pe),
              qe = Me.childBefore(Pe),
              ye = Me.childAfter(Pe);
            return qe && ye && qe.to <= Pe && ye.from >= Pe && (Ne = qe.type.prop(se.i.closedBy)) && Ne.indexOf(ye.name) > -1 && ee.doc.lineAt(qe.to).from == ee.doc.lineAt(ye.from).from && !/\S/.test(ee.sliceDoc(qe.to, ye.from)) ? {
              from: qe.to,
              to: ye.from
            } : null
          }(Ne, Me);
          ee && (Me = qe = (qe <= ye.to ? ye : Ne.doc.lineAt(qe)).to);
          let Qe = new le.d(Ne, {
              simulateBreak: Me,
              simulateDoubleBreak: !!te
            }),
            xe = (0, le.S)(Qe, Me);
          for (null == xe && (xe = (0, Ye.db)(/^\s*/.exec(Ne.doc.lineAt(Me).text)[0], Ne.tabSize)); qe < ye.to && /\s/.test(ye.text[qe - ye.from]);) qe++;
          te ? ({
            from: Me,
            to: qe
          } = te) : Me > ye.from && Me < ye.from + 100 && !/\S/.test(ye.text.slice(0, Me)) && (Me = ye.from);
          let Re = ["", (0, le._)(Ne, xe)];
          return te && Re.push((0, le._)(Ne, Qe.lineIndent(ye.from, -1))), {
            changes: {
              from: Me,
              to: qe,
              insert: Ye.Q.of(Re)
            },
            range: Ye.q.cursor(Me + 1 + Re[1].length)
          }
        }));
        return Me(Ne.update(qe, {
          scrollIntoView: !0,
          userEvent: "input"
        })), !0
      }
    }

    function wP(ee, Pe) {
      let Ne = -1;
      return ee.changeByRange((Me => {
        let qe = [];
        for (let Ye = Me.from; Ye <= Me.to;) {
          let ye = ee.doc.lineAt(Ye);
          ye.number > Ne && (Me.empty || Me.to > ye.from) && (Pe(ye, qe, Me), Ne = ye.number), Ye = ye.to + 1
        }
        let ye = ee.changes(qe);
        return {
          changes: qe,
          range: Ye.q.range(ye.mapPos(Me.anchor, 1), ye.mapPos(Me.head, 1))
        }
      }))
    }
    const EP = ee => {
        let {
          state: Pe,
          dispatch: Ne
        } = ee;
        return !Pe.readOnly && (Ne(Pe.update(wP(Pe, ((ee, Ne) => {
          Ne.push({
            from: ee.from,
            insert: Pe.facet(le.bb)
          })
        })), {
          userEvent: "input.indent"
        })), !0)
      },
      TP = ee => {
        let {
          state: Pe,
          dispatch: Ne
        } = ee;
        return !Pe.readOnly && (Ne(Pe.update(wP(Pe, ((ee, Ne) => {
          let Me = /^\s*/.exec(ee.text)[0];
          if (!Me) return;
          let qe = (0, Ye.db)(Me, Pe.tabSize),
            ye = 0,
            te = (0, le._)(Pe, Math.max(0, qe - (0, le.O)(Pe)));
          for (; ye < Me.length && ye < te.length && Me.charCodeAt(ye) == te.charCodeAt(ye);) ye++;
          Ne.push({
            from: ee.from + ye,
            to: ee.from + Me.length,
            insert: te.slice(ye)
          })
        })), {
          userEvent: "delete.dedent"
        })), !0)
      },
      oP = [{
        key: "Alt-ArrowLeft",
        mac: "Ctrl-ArrowLeft",
        run: ee => re(ee, (Pe => ae(ee.state, Pe, !fe(ee)))),
        shift: ee => lP(ee, (Pe => ae(ee.state, Pe, !fe(ee))))
      }, {
        key: "Alt-ArrowRight",
        mac: "Ctrl-ArrowRight",
        run: ee => re(ee, (Pe => ae(ee.state, Pe, fe(ee)))),
        shift: ee => lP(ee, (Pe => ae(ee.state, Pe, fe(ee))))
      }, {
        key: "Alt-ArrowUp",
        run: ee => {
          let {
            state: Pe,
            dispatch: Ne
          } = ee;
          return pP(Pe, Ne, !1)
        }
      }, {
        key: "Shift-Alt-ArrowUp",
        run: ee => {
          let {
            state: Pe,
            dispatch: Ne
          } = ee;
          return AP(Pe, Ne, !1)
        }
      }, {
        key: "Alt-ArrowDown",
        run: ee => {
          let {
            state: Pe,
            dispatch: Ne
          } = ee;
          return pP(Pe, Ne, !0)
        }
      }, {
        key: "Shift-Alt-ArrowDown",
        run: ee => {
          let {
            state: Pe,
            dispatch: Ne
          } = ee;
          return AP(Pe, Ne, !0)
        }
      }, {
        key: "Mod-Alt-ArrowUp",
        run: ee => ZP(ee, !1)
      }, {
        key: "Mod-Alt-ArrowDown",
        run: ee => ZP(ee, !0)
      }, {
        key: "Escape",
        run: ee => {
          let {
            state: Pe,
            dispatch: Ne
          } = ee, Me = Pe.selection, qe = null;
          return Me.FR.length > 1 ? qe = Ye.q.create([Me.main]) : Me.main.empty || (qe = Ye.q.create([Ye.q.cursor(Me.main.head)])), !!qe && (Ne(Ge(Pe, qe)), !0)
        }
      }, {
        key: "Mod-Enter",
        run: UP(!0)
      }, {
        key: "Alt-l",
        mac: "Ctrl-l",
        run: ee => {
          let {
            state: Pe,
            dispatch: Ne
          } = ee, Me = vP(Pe).map((ee => {
            let {
              from: Ne,
              to: Me
            } = ee;
            return Ye.q.range(Ne, Math.min(Me + 1, Pe.doc.length))
          }));
          return Ne(Pe.update({
            selection: Ye.q.create(Me),
            userEvent: "select"
          })), !0
        }
      }, {
        key: "Mod-i",
        run: ee => {
          let {
            state: Pe,
            dispatch: Ne
          } = ee, Me = ge(Pe.selection, (ee => {
            let Ne = (0, le.nb)(Pe),
              Me = Ne.resolveStack(ee.from, 1);
            if (ee.empty) {
              let Pe = Ne.resolveStack(ee.from, -1);
              Pe.node.from >= Me.node.from && Pe.node.to <= Me.node.to && (Me = Pe)
            }
            for (let Pe = Me; Pe; Pe = Pe.next) {
              let {
                node: Ne
              } = Pe;
              if ((Ne.from < ee.from && Ne.to >= ee.to || Ne.to > ee.to && Ne.from <= ee.from) && Pe.next) return Ye.q.range(Ne.to, Ne.from)
            }
            return ee
          }));
          return !Me.eq(Pe.selection) && (Ne(Ge(Pe, Me)), !0)
        },
        preventDefault: !0
      }, {
        key: "Mod-[",
        run: TP
      }, {
        key: "Mod-]",
        run: EP
      }, {
        key: "Mod-Alt-\\",
        run: ee => {
          let {
            state: Pe,
            dispatch: Ne
          } = ee;
          if (Pe.readOnly) return !1;
          let Me = Object.create(null),
            qe = new le.d(Pe, {
              overrideIndentation: ee => {
                let Pe = Me[ee];
                return null == Pe ? -1 : Pe
              }
            }),
            ye = wP(Pe, ((ee, Ne, ye) => {
              let Ye = (0, le.S)(qe, ee.from);
              if (null == Ye) return;
              /\S/.test(ee.text) || (Ye = 0);
              let te = /^\s*/.exec(ee.text)[0],
                se = (0, le._)(Pe, Ye);
              (te != se || ye.from < ee.from + te.length) && (Me[ee.from] = Ye, Ne.push({
                from: ee.from,
                to: ee.from + te.length,
                insert: se
              }))
            }));
          return ye.changes.empty || Ne(Pe.update(ye, {
            userEvent: "indent"
          })), !0
        }
      }, {
        key: "Shift-Mod-k",
        run: ee => {
          if (ee.state.readOnly) return !1;
          let {
            state: Pe
          } = ee, Ne = Pe.changes(vP(Pe).map((ee => {
            let {
              from: Ne,
              to: Me
            } = ee;
            return Ne > 0 ? Ne-- : Me < Pe.doc.length && Me++, {
              from: Ne,
              to: Me
            }
          }))), Me = ge(Pe.selection, (Pe => {
            let Ne;
            if (ee.lineWrapping) {
              let Me = ee.lineBlockAt(Pe.head),
                qe = ee.coordsAtPos(Pe.head, Pe.assoc || 1);
              qe && (Ne = Me.bottom + ee.documentTop - qe.bottom + ee.defaultLineHeight / 2)
            }
            return ee.moveVertically(Pe, !0, Ne)
          })).map(Ne);
          return ee.dispatch({
            changes: Ne,
            selection: Me,
            scrollIntoView: !0,
            userEvent: "delete.line"
          }), !0
        }
      }, {
        key: "Shift-Mod-\\",
        run: ee => {
          let {
            state: Pe,
            dispatch: Ne
          } = ee;
          return tP(Pe, Ne, !1)
        }
      }, {
        key: "Mod-/",
        run: ee => {
          let {
            state: Pe
          } = ee, Ne = Pe.doc.lineAt(Pe.selection.main.from), Me = me(ee.state, Ne.from);
          return Me.line ? xe(ee) : !!Me.block && Le(ee)
        }
      }, {
        key: "Alt-A",
        run: Re
      }, {
        key: "Ctrl-m",
        mac: "Shift-Alt-m",
        run: ee => (ee.setTabFocusMode(), !0)
      }].concat([{
        key: "ArrowLeft",
        run: Ie,
        shift: QP,
        preventDefault: !0
      }, {
        key: "Mod-ArrowLeft",
        mac: "Alt-ArrowLeft",
        run: ee => Oe(ee, !fe(ee)),
        shift: ee => RP(ee, !fe(ee)),
        preventDefault: !0
      }, {
        mac: "Cmd-ArrowLeft",
        run: ee => re(ee, (Pe => YP(ee, Pe, !fe(ee)))),
        shift: ee => lP(ee, (Pe => YP(ee, Pe, !fe(ee)))),
        preventDefault: !0
      }, {
        key: "ArrowRight",
        run: ie,
        shift: xP,
        preventDefault: !0
      }, {
        key: "Mod-ArrowRight",
        mac: "Alt-ArrowRight",
        run: ee => Oe(ee, fe(ee)),
        shift: ee => RP(ee, fe(ee)),
        preventDefault: !0
      }, {
        mac: "Cmd-ArrowRight",
        run: ee => re(ee, (Pe => YP(ee, Pe, fe(ee)))),
        shift: ee => lP(ee, (Pe => YP(ee, Pe, fe(ee)))),
        preventDefault: !0
      }, {
        key: "ArrowUp",
        run: eP,
        shift: mP,
        preventDefault: !0
      }, {
        mac: "Cmd-ArrowUp",
        run: dP,
        shift: FP
      }, {
        mac: "Ctrl-ArrowUp",
        run: qP,
        shift: HP
      }, {
        key: "ArrowDown",
        run: PP,
        shift: hP,
        preventDefault: !0
      }, {
        mac: "Cmd-ArrowDown",
        run: VP,
        shift: SP
      }, {
        mac: "Ctrl-ArrowDown",
        run: yP,
        shift: XP
      }, {
        key: "PageUp",
        run: qP,
        shift: HP
      }, {
        key: "PageDown",
        run: yP,
        shift: XP
      }, {
        key: "Home",
        run: ee => re(ee, (Pe => YP(ee, Pe, !1))),
        shift: ee => lP(ee, (Pe => YP(ee, Pe, !1))),
        preventDefault: !0
      }, {
        key: "Mod-Home",
        run: dP,
        shift: FP
      }, {
        key: "End",
        run: ee => re(ee, (Pe => YP(ee, Pe, !0))),
        shift: ee => lP(ee, (Pe => YP(ee, Pe, !0))),
        preventDefault: !0
      }, {
        key: "Mod-End",
        run: VP,
        shift: SP
      }, {
        key: "Enter",
        run: nP,
        shift: nP
      }, {
        key: "Mod-a",
        run: ee => {
          let {
            state: Pe,
            dispatch: Ne
          } = ee;
          return Ne(Pe.update({
            selection: {
              anchor: 0,
              head: Pe.doc.length
            },
            userEvent: "select"
          })), !0
        }
      }, {
        key: "Backspace",
        run: WP,
        shift: WP,
        preventDefault: !0
      }, {
        key: "Delete",
        run: kP,
        preventDefault: !0
      }, {
        key: "Mod-Backspace",
        mac: "Alt-Backspace",
        run: JP,
        preventDefault: !0
      }, {
        key: "Mod-Delete",
        mac: "Alt-Delete",
        run: ee => DP(ee, !0),
        preventDefault: !0
      }, {
        mac: "Mod-Backspace",
        run: ee => jP(ee, (Pe => {
          let Ne = ee.moveToLineBoundary(Pe, !1).head;
          return Pe.head > Ne ? Ne : Math.max(0, Pe.head - 1)
        })),
        preventDefault: !0
      }, {
        mac: "Mod-Delete",
        run: ee => jP(ee, (Pe => {
          let Ne = ee.moveToLineBoundary(Pe, !0).head;
          return Pe.head < Ne ? Ne : Math.min(ee.state.doc.length, Pe.head + 1)
        })),
        preventDefault: !0
      }].concat([{
        key: "Ctrl-b",
        run: Ie,
        shift: QP,
        preventDefault: !0
      }, {
        key: "Ctrl-f",
        run: ie,
        shift: xP
      }, {
        key: "Ctrl-p",
        run: eP,
        shift: mP
      }, {
        key: "Ctrl-n",
        run: PP,
        shift: hP
      }, {
        key: "Ctrl-a",
        run: ee => re(ee, (Pe => Ye.q.cursor(ee.lineBlockAt(Pe.head).from, 1))),
        shift: ee => lP(ee, (Pe => Ye.q.cursor(ee.lineBlockAt(Pe.head).from)))
      }, {
        key: "Ctrl-e",
        run: ee => re(ee, (Pe => Ye.q.cursor(ee.lineBlockAt(Pe.head).to, -1))),
        shift: ee => lP(ee, (Pe => Ye.q.cursor(ee.lineBlockAt(Pe.head).to)))
      }, {
        key: "Ctrl-d",
        run: kP
      }, {
        key: "Ctrl-h",
        run: WP
      }, {
        key: "Ctrl-k",
        run: ee => jP(ee, (Pe => {
          let Ne = ee.lineBlockAt(Pe.head).to;
          return Pe.head < Ne ? Ne : Math.min(ee.state.doc.length, Pe.head + 1)
        }))
      }, {
        key: "Ctrl-Alt-h",
        run: JP
      }, {
        key: "Ctrl-o",
        run: ee => {
          let {
            state: Pe,
            dispatch: Ne
          } = ee;
          if (Pe.readOnly) return !1;
          let Me = Pe.changeByRange((ee => ({
            changes: {
              from: ee.from,
              to: ee.to,
              insert: Ye.Q.of(["", ""])
            },
            range: Ye.q.cursor(ee.from)
          })));
          return Ne(Pe.update(Me, {
            scrollIntoView: !0,
            userEvent: "input"
          })), !0
        }
      }, {
        key: "Ctrl-t",
        run: ee => {
          let {
            state: Pe,
            dispatch: Ne
          } = ee;
          if (Pe.readOnly) return !1;
          let Me = Pe.changeByRange((ee => {
            if (!ee.empty || 0 == ee.from || ee.from == Pe.doc.length) return {
              range: ee
            };
            let Ne = ee.from,
              Me = Pe.doc.lineAt(Ne),
              qe = Ne == Me.from ? Ne - 1 : (0, Ye.fb)(Me.text, Ne - Me.from, !1) + Me.from,
              ye = Ne == Me.to ? Ne + 1 : (0, Ye.fb)(Me.text, Ne - Me.from, !0) + Me.from;
            return {
              changes: {
                from: qe,
                to: ye,
                insert: Pe.doc.slice(Ne, ye).append(Pe.doc.slice(qe, Ne))
              },
              range: Ye.q.cursor(ye)
            }
          }));
          return !Me.changes.empty && (Ne(Pe.update(Me, {
            scrollIntoView: !0,
            userEvent: "move.character"
          })), !0)
        }
      }, {
        key: "Ctrl-v",
        run: yP
      }].map((ee => ({
        mac: ee.key,
        run: ee.run,
        shift: ee.shift
      }))))),
      gP = {
        key: "Tab",
        run: EP,
        shift: TP
      };
    var GP = Ne(55107),
      rP = Ne(55056),
      BP = Ne(55115),
      CP = function(ee) {
        void 0 === ee && (ee = {});
        var {
          crosshairCursor: Pe = !1
        } = ee, Ne = [];
        !1 !== ee.closeBracketsKeymap && (Ne = Ne.concat(rP.e)), !1 !== ee.defaultKeymap && (Ne = Ne.concat(oP)), !1 !== ee.searchKeymap && (Ne = Ne.concat(GP.e)), !1 !== ee.historyKeymap && (Ne = Ne.concat(oe)), !1 !== ee.foldKeymap && (Ne = Ne.concat(le.D)), !1 !== ee.completionKeymap && (Ne = Ne.concat(rP.m)), !1 !== ee.lintKeymap && (Ne = Ne.concat(BP.b));
        var Me = [];
        return !1 !== ee.lineNumbers && Me.push((0, te.R)()), !1 !== ee.highlightActiveLineGutter && Me.push((0, te.E)()), !1 !== ee.highlightSpecialChars && Me.push((0, te.I)()), !1 !== ee.history && Me.push(function() {
          let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return [Se, Fe.of(ee), te.i.domEventHandlers({
            beforeinput(ee, Pe) {
              let Ne = "historyUndo" == ee.inputType ? je : "historyRedo" == ee.inputType ? Ke : null;
              return !!Ne && (ee.preventDefault(), Ne(Pe))
            }
          })]
        }()), !1 !== ee.foldGutter && Me.push((0, le.w)()), !1 !== ee.drawSelection && Me.push((0, te.v)()), !1 !== ee.dropCursor && Me.push((0, te.w)()), !1 !== ee.allowMultipleSelections && Me.push(Ye.u.allowMultipleSelections.of(!0)), !1 !== ee.indentOnInput && Me.push((0, le.Z)()), !1 !== ee.syntaxHighlighting && Me.push((0, le.jb)(le.n, {
          fallback: !0
        })), !1 !== ee.bracketMatching && Me.push((0, le.k)()), !1 !== ee.closeBrackets && Me.push((0, rP.i)()), !1 !== ee.autocompletion && Me.push((0, rP.d)()), !1 !== ee.rectangularSelection && Me.push((0, te.ab)()), !1 !== Pe && Me.push((0, te.u)()), !1 !== ee.highlightActiveLine && Me.push((0, te.F)()), !1 !== ee.highlightSelectionMatches && Me.push((0, GP.d)()), ee.tabSize && "number" === typeof ee.tabSize && Me.push(le.bb.of(" ".repeat(ee.tabSize))), Me.concat([te.P.of(Ne.flat())]).filter(Boolean)
      },
      fP = Ne(55095);
    const IP = "#e5c07b",
      iP = "#e06c75",
      OP = "#56b6c2",
      cP = "#ffffff",
      aP = "#abb2bf",
      bP = "#7d8799",
      eN = "#61afef",
      PN = "#98c379",
      NN = "#d19a66",
      MN = "#c678dd",
      qN = "#21252b",
      yN = "#2c313a",
      YN = "#282c34",
      tN = "#353a42",
      lN = "#3E4451",
      sN = "#528bff",
      QN = te.i.theme({
        "&": {
          color: aP,
          backgroundColor: YN
        },
        ".cm-content": {
          caretColor: sN
        },
        ".cm-cursor, .cm-dropCursor": {
          borderLeftColor: sN
        },
        "&.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionBackground, .cm-selectionBackground, .cm-content ::selection": {
          backgroundColor: lN
        },
        ".cm-panels": {
          backgroundColor: qN,
          color: aP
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
          backgroundColor: YN,
          color: bP,
          border: "none"
        },
        ".cm-activeLineGutter": {
          backgroundColor: yN
        },
        ".cm-foldPlaceholder": {
          backgroundColor: "transparent",
          border: "none",
          color: "#ddd"
        },
        ".cm-tooltip": {
          border: "none",
          backgroundColor: tN
        },
        ".cm-tooltip .cm-tooltip-arrow:before": {
          borderTopColor: "transparent",
          borderBottomColor: "transparent"
        },
        ".cm-tooltip .cm-tooltip-arrow:after": {
          borderTopColor: tN,
          borderBottomColor: tN
        },
        ".cm-tooltip-autocomplete": {
          "& > ul > li[aria-selected]": {
            backgroundColor: yN,
            color: aP
          }
        }
      }, {
        dark: !0
      }),
      xN = le.c.define([{
        tag: fP.l.keyword,
        color: MN
      }, {
        tag: [fP.l.name, fP.l.deleted, fP.l.character, fP.l.propertyName, fP.l.macroName],
        color: iP
      }, {
        tag: [fP.l.function(fP.l.variableName), fP.l.labelName],
        color: eN
      }, {
        tag: [fP.l.color, fP.l.constant(fP.l.name), fP.l.standard(fP.l.name)],
        color: NN
      }, {
        tag: [fP.l.definition(fP.l.name), fP.l.separator],
        color: aP
      }, {
        tag: [fP.l.typeName, fP.l.className, fP.l.number, fP.l.changed, fP.l.annotation, fP.l.modifier, fP.l.self, fP.l.namespace],
        color: IP
      }, {
        tag: [fP.l.operator, fP.l.operatorKeyword, fP.l.url, fP.l.escape, fP.l.regexp, fP.l.link, fP.l.special(fP.l.string)],
        color: OP
      }, {
        tag: [fP.l.meta, fP.l.comment],
        color: bP
      }, {
        tag: fP.l.strong,
        fontWeight: "bold"
      }, {
        tag: fP.l.emphasis,
        fontStyle: "italic"
      }, {
        tag: fP.l.strikethrough,
        textDecoration: "line-through"
      }, {
        tag: fP.l.link,
        color: bP,
        textDecoration: "underline"
      }, {
        tag: fP.l.heading,
        fontWeight: "bold",
        color: iP
      }, {
        tag: [fP.l.atom, fP.l.bool, fP.l.special(fP.l.variableName)],
        color: NN
      }, {
        tag: [fP.l.processingInstruction, fP.l.string, fP.l.inserted],
        color: PN
      }, {
        tag: fP.l.invalid,
        color: cP
      }]),
      RN = [QN, (0, le.jb)(xN)];
    var LN = te.i.theme({
      "&": {
        backgroundColor: "#fff"
      }
    }, {
      dark: !1
    });
    class mN {
      constructor(ee, Pe) {
        this.timeLeftMS = void 0, this.timeoutMS = void 0, this.isCancelled = !1, this.isTimeExhausted = !1, this.callbacks = [], this.timeLeftMS = Pe, this.timeoutMS = Pe, this.callbacks.push(ee)
      }
      tR() {
        if (!this.isCancelled && !this.isTimeExhausted && (this.timeLeftMS--, this.timeLeftMS <= 0)) {
          this.isTimeExhausted = !0;
          var ee = this.callbacks.slice();
          this.callbacks.length = 0, ee.forEach((ee => {
            try {
              ee()
            } catch (Pe) {
              console.error("TimeoutLatch callback error:", Pe)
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
    class hN {
      constructor() {
        this.interval = null, this.latches = new Set
      }
      add(ee) {
        this.latches.add(ee), this.start()
      }
      remove(ee) {
        this.latches.delete(ee), 0 === this.latches.size && this.stop()
      }
      start() {
        null === this.interval && (this.interval = setInterval((() => {
          this.latches.forEach((ee => {
            ee.tR(), ee.isDone && this.remove(ee)
          }))
        }), 1))
      }
      stop() {
        null !== this.interval && (clearInterval(this.interval), this.interval = null)
      }
    }
    var uN = null,
      HN = Ye.e.define(),
      XN = [];

    function dN(ee) {
      var {
        value: Pe,
        selection: Ne,
        onChange: Me,
        onStatistics: qe,
        onCreateEditor: le,
        onUpdate: se,
        extensions: Qe = XN,
        autoFocus: xe,
        theme: Re = "light",
        height: Le = null,
        minHeight: me = null,
        maxHeight: he = null,
        width: ue = null,
        minWidth: He = null,
        maxWidth: Xe = null,
        placeholder: de = "",
        editable: Ve = !0,
        readOnly: Fe = !1,
        indentWithTab: Se = !0,
        basicSetup: Ze = !0,
        root: je,
        initialState: Ke
      } = ee, [ze, We] = (0, ye.useState)(), [ke, De] = (0, ye.useState)(), [Je, ve] = (0, ye.useState)(), pe = (0, ye.useState)((() => ({
        current: null
      })))[0], Ae = (0, ye.useState)((() => ({
        current: null
      })))[0], ne = te.i.theme({
        "&": {
          height: Le,
          minHeight: me,
          maxHeight: he,
          width: ue,
          minWidth: He,
          maxWidth: Xe
        },
        "& .cm-scroller": {
          height: "100% !important"
        }
      }), Ue = te.i.updateListener.of((ee => {
        if (ee.docChanged && "function" === typeof Me && !ee.transactions.some((ee => ee.annotation(HN)))) {
          pe.current ? pe.current.reset() : (pe.current = new mN((() => {
            if (Ae.current) {
              var ee = Ae.current;
              Ae.current = null, ee()
            }
            pe.current = null
          }), 200), ("undefined" === typeof window ? new hN : (uN || (uN = new hN), uN)).add(pe.current));
          var Pe = ee.state.doc.toString();
          Me(Pe, ee)
        }
        qe && qe((ee => ({
          line: ee.state.doc.lineAt(ee.state.selection.main.from),
          lineCount: ee.state.doc.lines,
          lineBreak: ee.state.lineBreak,
          length: ee.state.doc.length,
          readOnly: ee.state.readOnly,
          tabSize: ee.state.tabSize,
          selection: ee.state.selection,
          selectionAsSingle: ee.state.selection.asSingle().main,
          FR: ee.state.selection.FR,
          selectionCode: ee.state.sliceDoc(ee.state.selection.main.from, ee.state.selection.main.to),
          selections: ee.state.selection.FR.map((Pe => ee.state.sliceDoc(Pe.from, Pe.to))),
          selectedText: ee.state.selection.FR.some((ee => !ee.empty))
        }))(ee))
      })), we = function(ee) {
        void 0 === ee && (ee = {});
        var {
          indentWithTab: Pe = !0,
          editable: Ne = !0,
          readOnly: Me = !1,
          theme: qe = "light",
          placeholder: ye = "",
          basicSetup: le = !0
        } = ee, se = [];
        switch (Pe && se.unshift(te.P.of([gP])), le && ("boolean" === typeof le ? se.unshift(CP()) : se.unshift(CP(le))), ye && se.unshift((0, te.Z)(ye)), qe) {
          case "light":
            se.push(LN);
            break;
          case "dark":
            se.push(RN);
            break;
          case "none":
            break;
          default:
            se.push(qe)
        }
        return !1 === Ne && se.push(te.i.editable.of(!1)), Me && se.push(Ye.u.readOnly.of(!0)), [...se]
      }({
        theme: Re,
        editable: Ve,
        readOnly: Fe,
        placeholder: de,
        indentWithTab: Se,
        basicSetup: Ze
      }), Ee = [Ue, ne, ...we];
      return se && "function" === typeof se && Ee.push(te.i.updateListener.of(se)), Ee = Ee.concat(Qe), (0, ye.useLayoutEffect)((() => {
        if (ze && !Je) {
          var ee = {
              doc: Pe,
              selection: Ne,
              extensions: Ee
            },
            Me = Ke ? Ye.u.fromJSON(Ke.json, ee, Ke.fields) : Ye.u.create(ee);
          if (ve(Me), !ke) {
            var qe = new te.i({
              state: Me,
              parent: ze,
              root: je
            });
            De(qe), le && le(qe, Me)
          }
        }
        return () => {
          ke && (ve(void 0), De(void 0))
        }
      }), [ze, Je]), (0, ye.useEffect)((() => {
        ee.container && We(ee.container)
      }), [ee.container]), (0, ye.useEffect)((() => () => {
        ke && (ke.destroy(), De(void 0)), pe.current && (pe.current.cancel(), pe.current = null)
      }), [ke]), (0, ye.useEffect)((() => {
        xe && ke && ke.focus()
      }), [xe, ke]), (0, ye.useEffect)((() => {
        ke && ke.dispatch({
          effects: Ye.L.reconfigure.of(Ee)
        })
      }), [Re, Qe, Le, me, he, ue, He, Xe, de, Ve, Fe, Se, Ze, Me, se]), (0, ye.useEffect)((() => {
        if (void 0 !== Pe) {
          var ee = ke ? ke.state.doc.toString() : "";
          if (ke && Pe !== ee) {
            var Ne = () => {
              ke && Pe !== ke.state.doc.toString() && ke.dispatch({
                changes: {
                  from: 0,
                  to: ke.state.doc.toString().length,
                  insert: Pe || ""
                },
                annotations: [HN.of(!0)]
              })
            };
            pe.current && !pe.current.isDone ? Ae.current = Ne : Ne()
          }
        }
      }), [Pe, ke]), {
        state: Je,
        setState: ve,
        view: ke,
        setView: De,
        container: ze,
        setContainer: We
      }
    }
    var VN = Ne(1411),
      FN = ["className", "value", "selection", "extensions", "onChange", "onStatistics", "onCreateEditor", "onUpdate", "autoFocus", "theme", "height", "minHeight", "maxHeight", "width", "minWidth", "maxWidth", "basicSetup", "placeholder", "indentWithTab", "editable", "readOnly", "root", "initialState"],
      SN = (0, ye.forwardRef)(((ee, Pe) => {
        var {
          className: Ne,
          value: Ye = "",
          selection: te,
          extensions: le = [],
          onChange: se,
          onStatistics: Qe,
          onCreateEditor: xe,
          onUpdate: Re,
          autoFocus: Le,
          theme: me = "light",
          height: he,
          minHeight: ue,
          maxHeight: He,
          width: Xe,
          minWidth: de,
          maxWidth: Ve,
          basicSetup: Fe,
          placeholder: Se,
          indentWithTab: Ze,
          editable: je,
          readOnly: Ke,
          root: ze,
          initialState: We
        } = ee, ke = (0, qe.e)(ee, FN), De = (0, ye.useRef)(null), {
          state: Je,
          view: ve,
          container: pe,
          setContainer: Ae
        } = dN({
          root: ze,
          value: Ye,
          autoFocus: Le,
          theme: me,
          height: he,
          minHeight: ue,
          maxHeight: He,
          width: Xe,
          minWidth: de,
          maxWidth: Ve,
          basicSetup: Fe,
          placeholder: Se,
          indentWithTab: Ze,
          editable: je,
          readOnly: Ke,
          selection: te,
          onChange: se,
          onStatistics: Qe,
          onCreateEditor: xe,
          onUpdate: Re,
          extensions: le,
          initialState: We
        });
        (0, ye.useImperativeHandle)(Pe, (() => ({
          editor: De.current,
          state: Je,
          view: ve
        })), [De, pe, Je, ve]);
        var ne = (0, ye.useCallback)((ee => {
          De.current = ee, Ae(ee)
        }), [Ae]);
        if ("string" !== typeof Ye) throw new Error("value must be typeof string but got " + typeof Ye);
        var Ue = "string" === typeof me ? "cm-theme-" + me : "cm-theme";
        return (0, VN.jsx)("div", (0, Me.c)({
          ref: ne,
          className: Ue + (Ne ? " " + Ne : "")
        }, ke))
      }));
    SN.displayName = "CodeMirror";
    const ZN = SN
  },
  55080: (ee, Pe, Ne) => {
    function Me() {
      var ee = arguments[0];
      "string" == typeof ee && (ee = document.createElement(ee));
      var Pe = 1,
        Ne = arguments[1];
      if (Ne && "object" == typeof Ne && null == Ne.nodeType && !Array.isArray(Ne)) {
        for (var Me in Ne)
          if (Object.prototype.hasOwnProperty.call(Ne, Me)) {
            var ye = Ne[Me];
            "string" == typeof ye ? ee.setAttribute(Me, ye) : null != ye && (ee[Me] = ye)
          } Pe++
      }
      for (; Pe < arguments.length; Pe++) qe(ee, arguments[Pe]);
      return ee
    }

    function qe(ee, Pe) {
      if ("string" == typeof Pe) ee.appendChild(document.createTextNode(Pe));
      else if (null == Pe);
      else if (null != Pe.nodeType) ee.appendChild(Pe);
      else {
        if (!Array.isArray(Pe)) throw new RangeError("Unsupported child node: " + Pe);
        for (var Ne = 0; Ne < Pe.length; Ne++) qe(ee, Pe[Ne])
      }
    }
    Ne.d(Pe, {
      e: () => Me
    })
  },
  55072: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => Ye
    });
    const Me = "undefined" == typeof Symbol ? "__\u037c" : Symbol.for("\u037c"),
      qe = "undefined" == typeof Symbol ? "__styleSet" + Math.floor(1e8 * Math.random()) : Symbol("styleSet"),
      ye = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : {};
    class Ye {
      constructor(ee, Pe) {
        this.rules = [];
        let {
          finish: Ne
        } = Pe || {};

        function Me(ee) {
          return /^@/.test(ee) ? [ee] : ee.split(/,\s*/)
        }

        function qe(ee, Pe, ye, Ye) {
          let te = [],
            le = /^@(\w+)\b/.exec(ee[0]),
            se = le && "keyframes" == le[1];
          if (le && null == Pe) return ye.push(ee[0] + ";");
          for (let Ne in Pe) {
            let Ye = Pe[Ne];
            if (/&/.test(Ne)) qe(Ne.split(/,\s*/).map((Pe => ee.map((ee => Pe.replace(/&/, ee))))).reduce(((ee, Pe) => ee.concat(Pe))), Ye, ye);
            else if (Ye && "object" == typeof Ye) {
              if (!le) throw new RangeError("The value of a property (" + Ne + ") should be a primitive value.");
              qe(Me(Ne), Ye, te, se)
            } else null != Ye && te.push(Ne.replace(/_.*/, "").replace(/[A-Z]/g, (ee => "-" + ee.toLowerCase())) + ": " + Ye + ";")
          }(te.length || se) && ye.push((!Ne || le || Ye ? ee : ee.map(Ne)).join(", ") + " {" + te.join(" ") + "}")
        }
        for (let ye in ee) qe(Me(ye), ee[ye], this.rules)
      }
      getRules() {
        return this.rules.join("\n")
      }
      static newName() {
        let ee = ye[Me] || 1;
        return ye[Me] = ee + 1, "\u037c" + ee.toString(36)
      }
      static mount(ee, Pe, Ne) {
        let Me = ee[qe],
          ye = Ne && Ne.nonce;
        Me ? ye && Me.setNonce(ye) : Me = new le(ee, ye), Me.mount(Array.isArray(Pe) ? Pe : [Pe], ee)
      }
    }
    let te = new Map;
    class le {
      constructor(ee, Pe) {
        let Ne = ee.ownerDocument || ee,
          Me = Ne.defaultView;
        if (!ee.head && ee.adoptedStyleSheets && Me.CSSStyleSheet) {
          let Pe = te.get(Ne);
          if (Pe) return ee[qe] = Pe;
          this.sheet = new Me.CSSStyleSheet, te.set(Ne, this)
        } else this.styleTag = Ne.createElement("style"), Pe && this.styleTag.setAttribute("nonce", Pe);
        this.modules = [], ee[qe] = this
      }
      mount(ee, Pe) {
        let Ne = this.sheet,
          Me = 0,
          qe = 0;
        for (let ye = 0; ye < ee.length; ye++) {
          let Pe = ee[ye],
            Ye = this.modules.indexOf(Pe);
          if (Ye < qe && Ye > -1 && (this.modules.splice(Ye, 1), qe--, Ye = -1), -1 == Ye) {
            if (this.modules.splice(qe++, 0, Pe), Ne)
              for (let ee = 0; ee < Pe.rules.length; ee++) Ne.insertRule(Pe.rules[ee], Me++)
          } else {
            for (; qe < Ye;) Me += this.modules[qe++].rules.length;
            Me += Pe.rules.length, qe++
          }
        }
        if (Ne) Pe.adoptedStyleSheets.indexOf(this.sheet) < 0 && (Pe.adoptedStyleSheets = [this.sheet, ...Pe.adoptedStyleSheets]);
        else {
          let ee = "";
          for (let Pe = 0; Pe < this.modules.length; Pe++) ee += this.modules[Pe].getRules() + "\n";
          this.styleTag.textContent = ee;
          let Ne = Pe.head || Pe;
          this.styleTag.parentNode != Ne && Ne.insertBefore(this.styleTag, Ne.firstChild)
        }
      }
      setNonce(ee) {
        this.styleTag && this.styleTag.getAttribute("nonce") != ee && this.styleTag.setAttribute("nonce", ee)
      }
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);