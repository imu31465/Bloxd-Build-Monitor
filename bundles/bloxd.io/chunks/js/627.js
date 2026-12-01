export const id = 627;
export const ids = [627];
export const modules = {
  54969: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => XM,
      e: () => bM,
      f: () => uM,
      j: () => Fe,
      l: () => lM,
      n: () => ge,
      p: () => kM
    });
    var Be = Pe(54978),
      fe = Pe(54986),
      Ee = Pe(55002);
    class Ne {
      constructor(ee, Me, Pe, Be) {
        this.state = ee, this.pos = Me, this.explicit = Pe, this.view = Be, this.abortListeners = [], this.abortOnDocChange = !1
      }
      tokenBefore(ee) {
        let Me = (0, Ee.kb)(this.state).resolveInner(this.pos, -1);
        for (; Me && ee.indexOf(Me.name) < 0;) Me = Me.parent;
        return Me ? {
          from: Me.from,
          to: this.pos,
          text: this.state.sliceDoc(Me.from, this.pos),
          type: Me.type
        } : null
      }
      matchBefore(ee) {
        let Me = this.state.doc.lineAt(this.pos),
          Pe = Math.max(Me.from, this.pos - 250),
          Be = Me.text.slice(Pe - Me.from, this.pos - Me.from),
          fe = Be.search(ke(ee, !1));
        return fe < 0 ? null : {
          from: Pe + fe,
          to: this.pos,
          text: Be.slice(fe)
        }
      }
      get aborted() {
        return null == this.abortListeners
      }
      addEventListener(ee, Me, Pe) {
        "abort" == ee && this.abortListeners && (this.abortListeners.push(Me), Pe && Pe.onDocChange && (this.abortOnDocChange = !0))
      }
    }

    function Qe(ee) {
      let Me = Object.keys(ee).join(""),
        Pe = /\w/.test(Me);
      return Pe && (Me = Me.replace(/\w/g, "")), `[${Pe?"\\w":""}${Me.replace(/[^\w\s]/g,"\\$&")}]`
    }

    function Fe(ee) {
      let Me = ee.map((ee => "string" == typeof ee ? {
          label: ee
        } : ee)),
        [Pe, Be] = Me.every((ee => /^\w+$/.test(ee.label))) ? [/\w*$/, /\w+$/] : function(ee) {
          let Me = Object.create(null),
            Pe = Object.create(null);
          for (let {
              label: fe
            }
            of ee) {
            Me[fe[0]] = !0;
            for (let ee = 1; ee < fe.length; ee++) Pe[fe[ee]] = !0
          }
          let Be = Qe(Me) + Qe(Pe) + "*$";
          return [new RegExp("^" + Be), new RegExp(Be)]
        }(Me);
      return ee => {
        let fe = ee.matchBefore(Be);
        return fe || ee.explicit ? {
          from: fe ? fe.from : ee.pos,
          options: Me,
          validFor: Pe
        } : null
      }
    }

    function ge(ee, Me) {
      return Pe => {
        for (let Me = (0, Ee.kb)(Pe.state).resolveInner(Pe.pos, -1); Me; Me = Me.parent) {
          if (ee.indexOf(Me.name) > -1) return null;
          if (Me.type.isTop) break
        }
        return Me(Pe)
      }
    }
    class Ue {
      constructor(ee, Me, Pe, Be) {
        this.completion = ee, this.source = Me, this.match = Pe, this.score = Be
      }
    }

    function Ke(ee) {
      return ee.selection.main.from
    }

    function ke(ee, Me) {
      var Pe;
      let {
        source: Be
      } = ee, fe = Me && "^" != Be[0], Ee = "$" != Be[Be.length - 1];
      return fe || Ee ? new RegExp(`${fe?"^":""}(?:${Be})${Ee?"$":""}`, null !== (Pe = ee.flags) && void 0 !== Pe ? Pe : ee.ignoreCase ? "i" : "") : ee
    }
    const ie = Be.e.define();

    function de(ee, Me, Pe, fe) {
      let {
        main: Ee
      } = ee.selection, Ne = Pe - Ee.from, Qe = fe - Ee.from;
      return {
        ...ee.changeByRange((Fe => {
          if (Fe != Ee && Pe != fe && ee.sliceDoc(Fe.from + Ne, Fe.from + Qe) != ee.sliceDoc(Pe, fe)) return {
            range: Fe
          };
          let ge = ee.toText(Me);
          return {
            changes: {
              from: Fe.from + Ne,
              to: fe == Ee.from ? Fe.to : Fe.from + Qe,
              insert: ge
            },
            range: Be.k.cursor(Fe.from + Ne + ge.length)
          }
        })),
        scrollIntoView: !0,
        userEvent: "input.complete"
      }
    }
    const me = new WeakMap;

    function Oe(ee) {
      if (!Array.isArray(ee)) return ee;
      let Me = me.get(ee);
      return Me || me.set(ee, Me = Fe(ee)), Me
    }
    const Re = Be.G.define(),
      ue = Be.G.define();
    class Ze {
      constructor(ee) {
        this.pattern = ee, this.chars = [], this.folded = [], this.any = [], this.precise = [], this.byWord = [], this.score = 0, this.matched = [];
        for (let Me = 0; Me < ee.length;) {
          let Pe = (0, Be.P)(ee, Me),
            fe = (0, Be.T)(Pe);
          this.chars.push(Pe);
          let Ee = ee.slice(Me, Me + fe),
            Ne = Ee.toUpperCase();
          this.folded.push((0, Be.P)(Ne == Ee ? Ee.toLowerCase() : Ne, 0)), Me += fe
        }
        this.astral = ee.length != this.chars.length
      }
      ret(ee, Me) {
        return this.score = ee, this.matched = Me, this
      }
      match(ee) {
        if (0 == this.pattern.length) return this.ret(-100, []);
        if (ee.length < this.pattern.length) return null;
        let {
          chars: Me,
          folded: Pe,
          any: fe,
          precise: Ee,
          byWord: Ne
        } = this;
        if (1 == Me.length) {
          let fe = (0, Be.P)(ee, 0),
            Ee = (0, Be.T)(fe),
            Ne = Ee == ee.length ? 0 : -100;
          if (fe == Me[0]);
          else {
            if (fe != Pe[0]) return null;
            Ne += -200
          }
          return this.ret(Ne, [0, Ee])
        }
        let Qe = ee.indexOf(this.pattern);
        if (0 == Qe) return this.ret(ee.length == this.pattern.length ? 0 : -100, [0, this.pattern.length]);
        let Fe = Me.length,
          ge = 0;
        if (Qe < 0) {
          for (let Ee = 0, Ne = Math.min(ee.length, 200); Ee < Ne && ge < Fe;) {
            let Ne = (0, Be.P)(ee, Ee);
            Ne != Me[ge] && Ne != Pe[ge] || (fe[ge++] = Ee), Ee += (0, Be.T)(Ne)
          }
          if (ge < Fe) return null
        }
        let Ue = 0,
          Ke = 0,
          ke = !1,
          ie = 0,
          de = -1,
          me = -1,
          Oe = /[a-z]/.test(ee),
          Re = !0;
        for (let ue = 0, Ze = Math.min(ee.length, 200), Se = 0; ue < Ze && Ke < Fe;) {
          let fe = (0, Be.P)(ee, ue);
          Qe < 0 && (Ue < Fe && fe == Me[Ue] && (Ee[Ue++] = ue), ie < Fe && (fe == Me[ie] || fe == Pe[ie] ? (0 == ie && (de = ue), me = ue + 1, ie++) : ie = 0));
          let ge, Ze = fe < 255 ? fe >= 48 && fe <= 57 || fe >= 97 && fe <= 122 ? 2 : fe >= 65 && fe <= 90 ? 1 : 0 : (ge = (0, Be.gb)(fe)) != ge.toLowerCase() ? 1 : ge != ge.toUpperCase() ? 2 : 0;
          (!ue || 1 == Ze && Oe || 0 == Se && 0 != Ze) && (Me[Ke] == fe || Pe[Ke] == fe && (ke = !0) ? Ne[Ke++] = ue : Ne.length && (Re = !1)), Se = Ze, ue += (0, Be.T)(fe)
        }
        return Ke == Fe && 0 == Ne[0] && Re ? this.result((ke ? -200 : 0) - 100, Ne, ee) : ie == Fe && 0 == de ? this.ret(-200 - ee.length + (me == ee.length ? 0 : -100), [0, me]) : Qe > -1 ? this.ret(-700 - ee.length, [Qe, Qe + this.pattern.length]) : ie == Fe ? this.ret(-900 - ee.length, [de, me]) : Ke == Fe ? this.result((ke ? -200 : 0) - 100 - 700 + (Re ? 0 : -1100), Ne, ee) : 2 == Me.length ? null : this.result((fe[0] ? -700 : 0) - 200 - 1100, fe, ee)
      }
      result(ee, Me, Pe) {
        let fe = [],
          Ee = 0;
        for (let Ne of Me) {
          let ee = Ne + (this.astral ? (0, Be.T)((0, Be.P)(Pe, Ne)) : 1);
          Ee && fe[Ee - 1] == Ne ? fe[Ee - 1] = ee : (fe[Ee++] = Ne, fe[Ee++] = ee)
        }
        return this.ret(ee - Pe.length, fe)
      }
    }
    class Se {
      constructor(ee) {
        this.pattern = ee, this.matched = [], this.score = 0, this.folded = ee.toLowerCase()
      }
      match(ee) {
        if (ee.length < this.pattern.length) return null;
        let Me = ee.slice(0, this.pattern.length),
          Pe = Me == this.pattern ? 0 : Me.toLowerCase() == this.folded ? -200 : null;
        return null == Pe ? null : (this.matched = [0, Me.length], this.score = Pe + (ee.length == this.pattern.length ? 0 : -100), this)
      }
    }
    const re = Be.q.define({
      combine: ee => (0, Be.V)(ee, {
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
        positionInfo: De,
        filterStrict: !1,
        compareCompletions: (ee, Me) => (ee.sortText || ee.label).localeCompare(Me.sortText || Me.label),
        interactionDelay: 75,
        updateSyncTime: 100
      }, {
        defaultKeymap: (ee, Me) => ee && Me,
        closeOnBlur: (ee, Me) => ee && Me,
        icons: (ee, Me) => ee && Me,
        tooltipClass: (ee, Me) => Pe => Ie(ee(Pe), Me(Pe)),
        optionClass: (ee, Me) => Pe => Ie(ee(Pe), Me(Pe)),
        addToOptions: (ee, Me) => ee.concat(Me),
        filterStrict: (ee, Me) => ee || Me
      })
    });

    function Ie(ee, Me) {
      return ee ? Me ? ee + " " + Me : ee : Me
    }

    function De(ee, Me, Pe, Be, Ee, Ne) {
      let Qe, Fe, ge = ee.textDirection == fe.i.RTL,
        Ue = ge,
        Ke = !1,
        ke = "top",
        ie = Me.left - Ee.left,
        de = Ee.right - Me.right,
        me = Be.right - Be.left,
        Oe = Be.bottom - Be.top;
      if (Ue && ie < Math.min(me, de) ? Ue = !1 : !Ue && de < Math.min(me, ie) && (Ue = !0), me <= (Ue ? ie : de)) Qe = Math.max(Ee.top, Math.min(Pe.top, Ee.bottom - Oe)) - Me.top, Fe = Math.min(400, Ue ? ie : de);
      else {
        Ke = !0, Fe = Math.min(400, (ge ? Me.right : Ee.right - Me.left) - 30);
        let ee = Ee.bottom - Me.bottom;
        ee >= Oe || ee > Me.top ? Qe = Pe.bottom - Me.top : (ke = "bottom", Qe = Me.bottom - Pe.top)
      }
      return {
        style: `${ke}: ${Qe/((Me.bottom-Me.top)/Ne.offsetHeight)}px; max-width: ${Fe/((Me.right-Me.left)/Ne.offsetWidth)}px`,
        class: "cm-completionInfo-" + (Ke ? ge ? "left-narrow" : "right-narrow" : Ue ? "left" : "right")
      }
    }
    const be = Be.G.define();

    function ve(ee, Me, Pe) {
      if (ee <= Pe) return {
        from: 0,
        to: ee
      };
      if (Me < 0 && (Me = 0), Me <= ee >> 1) {
        let ee = Math.floor(Me / Pe);
        return {
          from: ee * Pe,
          to: (ee + 1) * Pe
        }
      }
      let Be = Math.floor((ee - Me) / Pe);
      return {
        from: ee - (Be + 1) * Pe,
        to: ee - Be * Pe
      }
    }
    class ne {
      constructor(ee, Me, Pe) {
        this.view = ee, this.stateField = Me, this.applyCompletion = Pe, this.info = null, this.infoDestroy = null, this.placeInfoReq = {
          read: () => this.measureInfo(),
          write: ee => this.placeInfo(ee),
          key: this
        }, this.space = null, this.currentClass = "";
        let Be = ee.state.field(Me),
          {
            options: fe,
            selected: Ee
          } = Be.open,
          Ne = ee.state.facet(re);
        this.optionContent = function(ee) {
          let Me = ee.addToOptions.slice();
          return ee.icons && Me.push({
            render(ee) {
              let Me = document.createElement("div");
              return Me.classList.add("cm-completionIcon"), ee.type && Me.classList.add(...ee.type.split(/\s+/g).map((ee => "cm-completionIcon-" + ee))), Me.setAttribute("aria-hidden", "true"), Me
            },
            position: 20
          }), Me.push({
            render(ee, Me, Pe, Be) {
              let fe = document.createElement("span");
              fe.className = "cm-completionLabel";
              let Ee = ee.displayLabel || ee.label,
                Ne = 0;
              for (let Qe = 0; Qe < Be.length;) {
                let ee = Be[Qe++],
                  Me = Be[Qe++];
                ee > Ne && fe.appendChild(document.createTextNode(Ee.slice(Ne, ee)));
                let Pe = fe.appendChild(document.createElement("span"));
                Pe.appendChild(document.createTextNode(Ee.slice(ee, Me))), Pe.className = "cm-completionMatchedText", Ne = Me
              }
              return Ne < Ee.length && fe.appendChild(document.createTextNode(Ee.slice(Ne))), fe
            },
            position: 50
          }, {
            render(ee) {
              if (!ee.detail) return null;
              let Me = document.createElement("span");
              return Me.className = "cm-completionDetail", Me.textContent = ee.detail, Me
            },
            position: 80
          }), Me.sort(((ee, Me) => ee.position - Me.position)).map((ee => ee.render))
        }(Ne), this.optionClass = Ne.optionClass, this.tooltipClass = Ne.tooltipClass, this.range = ve(fe.length, Ee, Ne.maxRenderedOptions), this.dom = document.createElement("div"), this.dom.className = "cm-tooltip-autocomplete", this.updateTooltipClass(ee.state), this.dom.addEventListener("mousedown", (Pe => {
          let {
            options: Be
          } = ee.state.field(Me).open;
          for (let Me, fe = Pe.target; fe && fe != this.dom; fe = fe.parentNode)
            if ("LI" == fe.nodeName && (Me = /-(\d+)$/.exec(fe.id)) && +Me[1] < Be.length) return this.applyCompletion(ee, Be[+Me[1]]), void Pe.preventDefault();
          if (Pe.target == this.list) {
            let Me = this.list.classList.contains("cm-completionListIncompleteTop") && Pe.clientY < this.list.firstChild.getBoundingClientRect().top ? this.range.from - 1 : this.list.classList.contains("cm-completionListIncompleteBottom") && Pe.clientY > this.list.lastChild.getBoundingClientRect().bottom ? this.range.to : null;
            null != Me && (ee.dispatch({
              effects: be.of(Me)
            }), Pe.preventDefault())
          }
        })), this.dom.addEventListener("focusout", (Me => {
          let Pe = ee.state.field(this.stateField, !1);
          Pe && Pe.tooltip && ee.state.facet(re).closeOnBlur && Me.relatedTarget != ee.contentDOM && ee.dispatch({
            effects: ue.of(null)
          })
        })), this.showOptions(fe, Be.id)
      }
      mount() {
        this.updateSel()
      }
      showOptions(ee, Me) {
        this.list && this.list.remove(), this.list = this.dom.appendChild(this.createListBox(ee, Me, this.range)), this.list.addEventListener("scroll", (() => {
          this.info && this.view.requestMeasure(this.placeInfoReq)
        }))
      }
      update(ee) {
        var Me;
        let Pe = ee.state.field(this.stateField),
          Be = ee.startState.field(this.stateField);
        if (this.updateTooltipClass(ee.state), Pe != Be) {
          let {
            options: fe,
            selected: Ee,
            disabled: Ne
          } = Pe.open;
          Be.open && Be.open.options == fe || (this.range = ve(fe.length, Ee, ee.state.facet(re).maxRenderedOptions), this.showOptions(fe, Pe.id)), this.updateSel(), Ne != (null === (Me = Be.open) || void 0 === Me ? void 0 : Me.disabled) && this.dom.classList.toggle("cm-tooltip-autocomplete-disabled", !!Ne)
        }
      }
      updateTooltipClass(ee) {
        let Me = this.tooltipClass(ee);
        if (Me != this.currentClass) {
          for (let ee of this.currentClass.split(" ")) ee && this.dom.classList.remove(ee);
          for (let ee of Me.split(" ")) ee && this.dom.classList.add(ee);
          this.currentClass = Me
        }
      }
      positioned(ee) {
        this.space = ee, this.info && this.view.requestMeasure(this.placeInfoReq)
      }
      updateSel() {
        let ee = this.view.state.field(this.stateField),
          Me = ee.open;
        (Me.selected > -1 && Me.selected < this.range.from || Me.selected >= this.range.to) && (this.range = ve(Me.options.length, Me.selected, this.view.state.facet(re).maxRenderedOptions), this.showOptions(Me.options, ee.id));
        let Pe = this.updateSelectedOption(Me.selected);
        if (Pe) {
          this.destroyInfo();
          let {
            completion: Be
          } = Me.options[Me.selected], {
            info: Ee
          } = Be;
          if (!Ee) return;
          let Ne = "string" === typeof Ee ? document.createTextNode(Ee) : Ee(Be);
          if (!Ne) return;
          "then" in Ne ? Ne.then((Me => {
            Me && this.view.state.field(this.stateField, !1) == ee && this.addInfoPane(Me, Be)
          })).catch((ee => (0, fe.W)(this.view.state, ee, "completion info"))) : (this.addInfoPane(Ne, Be), Pe.setAttribute("aria-describedby", this.info.id))
        }
      }
      addInfoPane(ee, Me) {
        this.destroyInfo();
        let Pe = this.info = document.createElement("div");
        if (Pe.className = "cm-tooltip cm-completionInfo", Pe.id = "cm-completionInfo-" + Math.floor(65535 * Math.random()).toString(16), null != ee.nodeType) Pe.appendChild(ee), this.infoDestroy = null;
        else {
          let {
            dom: Me,
            destroy: Be
          } = ee;
          Pe.appendChild(Me), this.infoDestroy = Be || null
        }
        this.dom.appendChild(Pe), this.view.requestMeasure(this.placeInfoReq)
      }
      updateSelectedOption(ee) {
        let Me = null;
        for (let Pe = this.list.firstChild, Be = this.range.from; Pe; Pe = Pe.nextSibling, Be++) "LI" == Pe.nodeName && Pe.id ? Be == ee ? Pe.hasAttribute("aria-selected") || (Pe.setAttribute("aria-selected", "true"), Me = Pe) : Pe.hasAttribute("aria-selected") && (Pe.removeAttribute("aria-selected"), Pe.removeAttribute("aria-describedby")) : Be--;
        return Me && function(ee, Me) {
          let Pe = ee.getBoundingClientRect(),
            Be = Me.getBoundingClientRect(),
            fe = Pe.height / ee.offsetHeight;
          Be.top < Pe.top ? ee.scrollTop -= (Pe.top - Be.top) / fe : Be.bottom > Pe.bottom && (ee.scrollTop += (Be.bottom - Pe.bottom) / fe)
        }(this.list, Me), Me
      }
      measureInfo() {
        let ee = this.dom.querySelector("[aria-selected]");
        if (!ee || !this.info) return null;
        let Me = this.dom.getBoundingClientRect(),
          Pe = this.info.getBoundingClientRect(),
          Be = ee.getBoundingClientRect(),
          fe = this.space;
        if (!fe) {
          let ee = this.dom.ownerDocument.documentElement;
          fe = {
            left: 0,
            top: 0,
            right: ee.clientWidth,
            bottom: ee.clientHeight
          }
        }
        return Be.top > Math.min(fe.bottom, Me.bottom) - 10 || Be.bottom < Math.max(fe.top, Me.top) + 10 ? null : this.view.state.facet(re).positionInfo(this.view, Me, Be, Pe, fe, this.dom)
      }
      placeInfo(ee) {
        this.info && (ee ? (ee.style && (this.info.style.cssText = ee.style), this.info.className = "cm-tooltip cm-completionInfo " + (ee.class || "")) : this.info.style.cssText = "top: -1e6px")
      }
      createListBox(ee, Me, Pe) {
        const Be = document.createElement("ul");
        Be.id = Me, Be.setAttribute("role", "listbox"), Be.setAttribute("aria-expanded", "true"), Be.setAttribute("aria-label", this.view.state.phrase("Completions")), Be.addEventListener("mousedown", (ee => {
          ee.target == Be && ee.preventDefault()
        }));
        let fe = null;
        for (let Ee = Pe.from; Ee < Pe.to; Ee++) {
          let {
            completion: Ne,
            match: Qe
          } = ee[Ee], {
            section: Fe
          } = Ne;
          if (Fe) {
            let ee = "string" == typeof Fe ? Fe : Fe.name;
            if (ee != fe && (Ee > Pe.from || 0 == Pe.from))
              if (fe = ee, "string" != typeof Fe && Fe.header) Be.appendChild(Fe.header(Fe));
              else {
                Be.appendChild(document.createElement("completion-section")).textContent = ee
              }
          }
          const ge = Be.appendChild(document.createElement("li"));
          ge.id = Me + "-" + Ee, ge.setAttribute("role", "option");
          let Ue = this.optionClass(Ne);
          Ue && (ge.className = Ue);
          for (let ee of this.optionContent) {
            let Me = ee(Ne, this.view.state, this.view, Qe);
            Me && ge.appendChild(Me)
          }
        }
        return Pe.from && Be.classList.add("cm-completionListIncompleteTop"), Pe.to < ee.length && Be.classList.add("cm-completionListIncompleteBottom"), Be
      }
      destroyInfo() {
        this.info && (this.infoDestroy && this.infoDestroy(), this.info.remove(), this.info = null)
      }
      destroy() {
        this.destroyInfo()
      }
    }

    function Ae(ee, Me) {
      return Pe => new ne(Pe, ee, Me)
    }

    function ae(ee) {
      return 100 * (ee.boost || 0) + (ee.apply ? 10 : 0) + (ee.info ? 5 : 0) + (ee.type ? 1 : 0)
    }
    class oe {
      constructor(ee, Me, Pe, Be, fe, Ee) {
        this.options = ee, this.attrs = Me, this.tooltip = Pe, this.timestamp = Be, this.selected = fe, this.disabled = Ee
      }
      setSelected(ee, Me) {
        return ee == this.selected || ee >= this.options.length ? this : new oe(this.options, le(Me, ee), this.tooltip, this.timestamp, ee, this.disabled)
      }
      static build(ee, Me, Pe, Be, fe, Ee) {
        if (Be && !Ee && ee.some((ee => ee.isPending))) return Be.setDisabled();
        let Ne = function(ee, Me) {
          let Pe = [],
            Be = null,
            fe = null,
            Ee = ee => {
              Pe.push(ee);
              let {
                section: Me
              } = ee.completion;
              if (Me) {
                Be || (Be = []);
                let ee = "string" == typeof Me ? Me : Me.name;
                Be.some((Me => Me.name == ee)) || Be.push("string" == typeof Me ? {
                  name: ee
                } : Me)
              }
            },
            Ne = Me.facet(re);
          for (let Ke of ee)
            if (Ke.hasResult()) {
              let ee = Ke.result.getMatch;
              if (!1 === Ke.result.filter)
                for (let Me of Ke.result.options) Ee(new Ue(Me, Ke.source, ee ? ee(Me) : [], 1e9 - Pe.length));
              else {
                let Pe, Be = Me.sliceDoc(Ke.from, Ke.to),
                  Qe = Ne.filterStrict ? new Se(Be) : new Ze(Be);
                for (let Me of Ke.result.options)
                  if (Pe = Qe.match(Me.label)) {
                    let Be = Me.displayLabel ? ee ? ee(Me, Pe.matched) : [] : Pe.matched,
                      Ne = Pe.score + (Me.boost || 0);
                    if (Ee(new Ue(Me, Ke.source, Be, Ne)), "object" == typeof Me.section && "dynamic" === Me.section.rank) {
                      let {
                        name: ee
                      } = Me.section;
                      fe || (fe = Object.create(null)), fe[ee] = Math.max(Ne, fe[ee] || -1e9)
                    }
                  }
              }
            } if (Be) {
            let ee = Object.create(null),
              Me = 0,
              Ee = (ee, Me) => ("dynamic" === ee.rank && "dynamic" === Me.rank ? fe[Me.name] - fe[ee.name] : 0) || ("number" == typeof ee.rank ? ee.rank : 1e9) - ("number" == typeof Me.rank ? Me.rank : 1e9) || (ee.name < Me.name ? -1 : 1);
            for (let Pe of Be.sort(Ee)) Me -= 1e5, ee[Pe.name] = Me;
            for (let Be of Pe) {
              let {
                section: Me
              } = Be.completion;
              Me && (Be.score += ee["string" == typeof Me ? Me : Me.name])
            }
          }
          let Qe = [],
            Fe = null,
            ge = Ne.compareCompletions;
          for (let Ue of Pe.sort(((ee, Me) => Me.score - ee.score || ge(ee.completion, Me.completion)))) {
            let ee = Ue.completion;
            !Fe || Fe.label != ee.label || Fe.detail != ee.detail || null != Fe.type && null != ee.type && Fe.type != ee.type || Fe.apply != ee.apply || Fe.boost != ee.boost ? Qe.push(Ue) : ae(Ue.completion) > ae(Fe) && (Qe[Qe.length - 1] = Ue), Fe = Ue.completion
          }
          return Qe
        }(ee, Me);
        if (!Ne.length) return Be && ee.some((ee => ee.isPending)) ? Be.setDisabled() : null;
        let Qe = Me.facet(re).selectOnOpen ? 0 : -1;
        if (Be && Be.selected != Qe && -1 != Be.selected) {
          let ee = Be.options[Be.selected].completion;
          for (let Me = 0; Me < Ne.length; Me++)
            if (Ne[Me].completion == ee) {
              Qe = Me;
              break
            }
        }
        return new oe(Ne, le(Pe, Qe), {
          pos: ee.reduce(((ee, Me) => Me.hasResult() ? Math.min(ee, Me.from) : ee), 1e8),
          create: Te,
          above: fe.aboveCursor
        }, Be ? Be.timestamp : Date.now(), Qe, !1)
      }
      map(ee) {
        return new oe(this.options, this.attrs, {
          ...this.tooltip,
          pos: ee.mapPos(this.tooltip.pos)
        }, this.timestamp, this.selected, this.disabled)
      }
      setDisabled() {
        return new oe(this.options, this.attrs, this.tooltip, this.timestamp, this.selected, !0)
      }
    }
    class we {
      constructor(ee, Me, Pe) {
        this.active = ee, this.id = Me, this.open = Pe
      }
      static start() {
        return new we(Ge, "cm-ac-" + Math.floor(2e6 * Math.random()).toString(36), null)
      }
      update(ee) {
        let {
          state: Me
        } = ee, Pe = Me.facet(re), Be = (Pe.override || Me.languageDataAt("autocomplete", Ke(Me)).map(Oe)).map((Me => (this.active.find((ee => ee.source == Me)) || new ye(Me, this.active.some((ee => 0 != ee.state)) ? 1 : 0)).update(ee, Pe)));
        Be.length == this.active.length && Be.every(((ee, Me) => ee == this.active[Me])) && (Be = this.active);
        let fe = this.open,
          Ee = ee.effects.some((ee => ee.is(Ce)));
        fe && ee.docChanged && (fe = fe.map(ee.changes)), ee.selection || Be.some((Me => Me.hasResult() && ee.changes.touchesRange(Me.from, Me.to))) || ! function(ee, Me) {
          if (ee == Me) return !0;
          for (let Pe = 0, Be = 0;;) {
            for (; Pe < ee.length && !ee[Pe].hasResult();) Pe++;
            for (; Be < Me.length && !Me[Be].hasResult();) Be++;
            let fe = Pe == ee.length,
              Ee = Be == Me.length;
            if (fe || Ee) return fe == Ee;
            if (ee[Pe++].result != Me[Be++].result) return !1
          }
        }(Be, this.active) || Ee ? fe = oe.build(Be, Me, this.id, fe, Pe, Ee) : fe && fe.disabled && !Be.some((ee => ee.isPending)) && (fe = null), !fe && Be.every((ee => !ee.isPending)) && Be.some((ee => ee.hasResult())) && (Be = Be.map((ee => ee.hasResult() ? new ye(ee.source, 0) : ee)));
        for (let Ne of ee.effects) Ne.is(be) && (fe = fe && fe.setSelected(Ne.value, this.id));
        return Be == this.active && fe == this.open ? this : new we(Be, this.id, fe)
      }
      get tooltip() {
        return this.open ? this.open.tooltip : null
      }
      get attrs() {
        return this.open ? this.open.attrs : this.active.length ? Je : Xe
      }
    }
    const Je = {
        "aria-autocomplete": "list"
      },
      Xe = {};

    function le(ee, Me) {
      let Pe = {
        "aria-autocomplete": "list",
        "aria-haspopup": "listbox",
        "aria-controls": ee
      };
      return Me > -1 && (Pe["aria-activedescendant"] = ee + "-" + Me), Pe
    }
    const Ge = [];

    function Ve(ee, Me) {
      if (ee.isUserEvent("input.complete")) {
        let Pe = ee.annotation(ie);
        if (Pe && Me.activateOnCompletion(Pe)) return 12
      }
      let Pe = ee.isUserEvent("input.type");
      return Pe && Me.activateOnTyping ? 5 : Pe ? 1 : ee.isUserEvent("delete.backward") ? 2 : ee.selection ? 8 : ee.docChanged ? 16 : 0
    }
    class ye {
      constructor(ee, Me) {
        let Pe = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this.source = ee, this.state = Me, this.explicit = Pe
      }
      hasResult() {
        return !1
      }
      get isPending() {
        return 1 == this.state
      }
      update(ee, Me) {
        let Pe = Ve(ee, Me),
          Be = this;
        (8 & Pe || 16 & Pe && this.touches(ee)) && (Be = new ye(Be.source, 0)), 4 & Pe && 0 == Be.state && (Be = new ye(this.source, 1)), Be = Be.updateFor(ee, Pe);
        for (let fe of ee.effects)
          if (fe.is(Re)) Be = new ye(Be.source, 1, fe.value);
          else if (fe.is(ue)) Be = new ye(Be.source, 0);
        else if (fe.is(Ce))
          for (let ee of fe.value) ee.source == Be.source && (Be = ee);
        return Be
      }
      updateFor(ee, Me) {
        return this.map(ee.changes)
      }
      map(ee) {
        return this
      }
      touches(ee) {
        return ee.changes.touchesRange(Ke(ee.state))
      }
    }
    class Le extends ye {
      constructor(ee, Me, Pe, Be, fe, Ee) {
        super(ee, 3, Me), this.limit = Pe, this.result = Be, this.from = fe, this.to = Ee
      }
      hasResult() {
        return !0
      }
      updateFor(ee, Me) {
        var Pe;
        if (!(3 & Me)) return this.map(ee.changes);
        let Be = this.result;
        Be.map && !ee.changes.empty && (Be = Be.map(Be, ee.changes));
        let fe = ee.changes.mapPos(this.from),
          Ee = ee.changes.mapPos(this.to, 1),
          Qe = Ke(ee.state);
        if (Qe > Ee || !Be || 2 & Me && (Ke(ee.startState) == this.from || Qe < this.limit)) return new ye(this.source, 4 & Me ? 1 : 0);
        let Fe = ee.changes.mapPos(this.limit);
        return function(ee, Me, Pe, Be) {
          if (!ee) return !1;
          let fe = Me.sliceDoc(Pe, Be);
          return "function" == typeof ee ? ee(fe, Pe, Be, Me) : ke(ee, !0).test(fe)
        }(Be.validFor, ee.state, fe, Ee) ? new Le(this.source, this.explicit, Fe, Be, fe, Ee) : Be.update && (Be = Be.update(Be, fe, Ee, new Ne(ee.state, Qe, !1))) ? new Le(this.source, this.explicit, Fe, Be, Be.from, null !== (Pe = Be.to) && void 0 !== Pe ? Pe : Ke(ee.state)) : new ye(this.source, 1, this.explicit)
      }
      map(ee) {
        if (ee.empty) return this;
        return (this.result.map ? this.result.map(this.result, ee) : this.result) ? new Le(this.source, this.explicit, ee.mapPos(this.limit), this.result, ee.mapPos(this.from), ee.mapPos(this.to, 1)) : new ye(this.source, 0)
      }
      touches(ee) {
        return ee.changes.touchesRange(this.from, this.to)
      }
    }
    const Ce = Be.G.define({
        map: (ee, Me) => ee.map((ee => ee.map(Me)))
      }),
      We = Be.J.define({
        create: () => we.start(),
        update: (ee, Me) => ee.update(Me),
        provide: ee => [fe.mb.from(ee, (ee => ee.tooltip)), fe.l.contentAttributes.from(ee, (ee => ee.attrs))]
      });

    function Ye(ee, Me) {
      const Pe = Me.completion.apply || Me.completion.label;
      let Be = ee.state.field(We).active.find((ee => ee.source == Me.source));
      return Be instanceof Le && ("string" == typeof Pe ? ee.dispatch({
        ...de(ee.state, Pe, Be.from, Be.to),
        annotations: ie.of(Me.completion)
      }) : Pe(ee, Me.completion, Be.from, Be.to), !0)
    }
    const Te = Ae(We, Ye);

    function xe(ee) {
      let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "option";
      return Pe => {
        let Be = Pe.state.field(We, !1);
        if (!Be || !Be.open || Be.open.disabled || Date.now() - Be.open.timestamp < Pe.state.facet(re).interactionDelay) return !1;
        let Ee, Ne = 1;
        "page" == Me && (Ee = (0, fe.E)(Pe, Be.open.tooltip)) && (Ne = Math.max(2, Math.floor(Ee.dom.offsetHeight / Ee.dom.querySelector("li").offsetHeight) - 1));
        let {
          length: Qe
        } = Be.open.options, Fe = Be.open.selected > -1 ? Be.open.selected + Ne * (ee ? 1 : -1) : ee ? 0 : Qe - 1;
        return Fe < 0 ? Fe = "page" == Me ? 0 : Qe - 1 : Fe >= Qe && (Fe = "page" == Me ? Qe - 1 : 0), Pe.dispatch({
          effects: be.of(Fe)
        }), !0
      }
    }
    const He = ee => !!ee.state.field(We, !1) && (ee.dispatch({
      effects: Re.of(!0)
    }), !0);
    class qe {
      constructor(ee, Me) {
        this.active = ee, this.context = Me, this.time = Date.now(), this.updates = [], this.done = void 0
      }
    }
    const ze = fe.q.fromClass(class {
        constructor(ee) {
          this.view = ee, this.debounceUpdate = -1, this.running = [], this.debounceAccept = -1, this.pendingStart = !1, this.composing = 0;
          for (let Me of ee.state.field(We).active) Me.isPending && this.startQuery(Me)
        }
        update(ee) {
          let Me = ee.state.field(We),
            Pe = ee.state.facet(re);
          if (!ee.selectionSet && !ee.docChanged && ee.startState.field(We) == Me) return;
          let Be = ee.transactions.some((ee => {
            let Me = Ve(ee, Pe);
            return 8 & Me || (ee.selection || ee.docChanged) && !(3 & Me)
          }));
          for (let Qe = 0; Qe < this.running.length; Qe++) {
            let Me = this.running[Qe];
            if (Be || Me.context.abortOnDocChange && ee.docChanged || Me.updates.length + ee.transactions.length > 50 && Date.now() - Me.time > 1e3) {
              for (let ee of Me.context.abortListeners) try {
                ee()
              } catch (Ne) {
                (0, fe.W)(this.view.state, Ne)
              }
              Me.context.abortListeners = null, this.running.splice(Qe--, 1)
            } else Me.updates.push(...ee.transactions)
          }
          this.debounceUpdate > -1 && clearTimeout(this.debounceUpdate), ee.transactions.some((ee => ee.effects.some((ee => ee.is(Re))))) && (this.pendingStart = !0);
          let Ee = this.pendingStart ? 50 : Pe.activateOnTypingDelay;
          if (this.debounceUpdate = Me.active.some((ee => ee.isPending && !this.running.some((Me => Me.active.source == ee.source)))) ? setTimeout((() => this.startUpdate()), Ee) : -1, 0 != this.composing)
            for (let fe of ee.transactions) fe.isUserEvent("input.type") ? this.composing = 2 : 2 == this.composing && fe.selection && (this.composing = 3)
        }
        startUpdate() {
          this.debounceUpdate = -1, this.pendingStart = !1;
          let {
            state: ee
          } = this.view, Me = ee.field(We);
          for (let Pe of Me.active) Pe.isPending && !this.running.some((ee => ee.active.source == Pe.source)) && this.startQuery(Pe);
          this.running.length && Me.open && Me.open.disabled && (this.debounceAccept = setTimeout((() => this.accept()), this.view.state.facet(re).updateSyncTime))
        }
        startQuery(ee) {
          let {
            state: Me
          } = this.view, Pe = Ke(Me), Be = new Ne(Me, Pe, ee.explicit, this.view), Ee = new qe(ee, Be);
          this.running.push(Ee), Promise.resolve(ee.source(Be)).then((ee => {
            Ee.context.aborted || (Ee.done = ee || null, this.scheduleAccept())
          }), (ee => {
            this.view.dispatch({
              effects: ue.of(null)
            }), (0, fe.W)(this.view.state, ee)
          }))
        }
        scheduleAccept() {
          this.running.every((ee => void 0 !== ee.done)) ? this.accept() : this.debounceAccept < 0 && (this.debounceAccept = setTimeout((() => this.accept()), this.view.state.facet(re).updateSyncTime))
        }
        accept() {
          var ee;
          this.debounceAccept > -1 && clearTimeout(this.debounceAccept), this.debounceAccept = -1;
          let Me = [],
            Pe = this.view.state.facet(re),
            Be = this.view.state.field(We);
          for (let fe = 0; fe < this.running.length; fe++) {
            let Ee = this.running[fe];
            if (void 0 === Ee.done) continue;
            if (this.running.splice(fe--, 1), Ee.done) {
              let Be = Ke(Ee.updates.length ? Ee.updates[0].startState : this.view.state),
                fe = Math.min(Be, Ee.done.from + (Ee.active.explicit ? 0 : 1)),
                Ne = new Le(Ee.active.source, Ee.active.explicit, fe, Ee.done, Ee.done.from, null !== (ee = Ee.done.to) && void 0 !== ee ? ee : Be);
              for (let ee of Ee.updates) Ne = Ne.update(ee, Pe);
              if (Ne.hasResult()) {
                Me.push(Ne);
                continue
              }
            }
            let Ne = Be.active.find((ee => ee.source == Ee.active.source));
            if (Ne && Ne.isPending)
              if (null == Ee.done) {
                let ee = new ye(Ee.active.source, 0);
                for (let Me of Ee.updates) ee = ee.update(Me, Pe);
                ee.isPending || Me.push(ee)
              } else this.startQuery(Ne)
          }(Me.length || Be.open && Be.open.disabled) && this.view.dispatch({
            effects: Ce.of(Me)
          })
        }
      }, {
        eventHandlers: {
          blur(ee) {
            let Me = this.view.state.field(We, !1);
            if (Me && Me.tooltip && this.view.state.facet(re).closeOnBlur) {
              let Pe = Me.open && (0, fe.E)(this.view, Me.open.tooltip);
              Pe && Pe.dom.contains(ee.relatedTarget) || setTimeout((() => this.view.dispatch({
                effects: ue.of(null)
              })), 10)
            }
          },
          compositionstart() {
            this.composing = 1
          },
          compositionend() {
            3 == this.composing && setTimeout((() => this.view.dispatch({
              effects: Re.of(!1)
            })), 20), this.composing = 0
          }
        }
      }),
      pe = "object" == typeof navigator && /Win/.test(navigator.platform),
      ce = Be.v.highest(fe.l.domEventHandlers({
        keydown(ee, Me) {
          let Pe = Me.state.field(We, !1);
          if (!Pe || !Pe.open || Pe.open.disabled || Pe.open.selected < 0 || ee.key.length > 1 || ee.ctrlKey && (!pe || !ee.altKey) || ee.metaKey) return !1;
          let Be = Pe.open.options[Pe.open.selected],
            fe = Pe.active.find((ee => ee.source == Be.source)),
            Ee = Be.completion.commitCharacters || fe.result.commitCharacters;
          return Ee && Ee.indexOf(ee.key) > -1 && Ye(Me, Be), !1
        }
      })),
      je = fe.l.baseTheme({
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
    class se {
      constructor(ee, Me, Pe, Be) {
        this.field = ee, this.line = Me, this.from = Pe, this.to = Be
      }
    }
    class he {
      constructor(ee, Me, Pe) {
        this.field = ee, this.from = Me, this.to = Pe
      }
      map(ee) {
        let Me = ee.mapPos(this.from, -1, Be.r.TrackDel),
          Pe = ee.mapPos(this.to, 1, Be.r.TrackDel);
        return null == Me || null == Pe ? null : new he(this.field, Me, Pe)
      }
    }
    class te {
      constructor(ee, Me) {
        this.lines = ee, this.fieldPositions = Me
      }
      instantiate(ee, Me) {
        let Pe = [],
          Be = [Me],
          fe = ee.doc.lineAt(Me),
          Ne = /^\s*/.exec(fe.text)[0];
        for (let Fe of this.lines) {
          if (Pe.length) {
            let Pe = Ne,
              fe = /^\t*/.exec(Fe)[0].length;
            for (let Me = 0; Me < fe; Me++) Pe += ee.facet(Ee.X);
            Be.push(Me + Pe.length - fe), Fe = Pe + Fe.slice(fe)
          }
          Pe.push(Fe), Me += Fe.length + 1
        }
        let Qe = this.fieldPositions.map((ee => new he(ee.field, Be[ee.line] + ee.from, Be[ee.line] + ee.to)));
        return {
          text: Pe,
          OO: Qe
        }
      }
      static parse(ee) {
        let Me, Pe = [],
          Be = [],
          fe = [];
        for (let Ee of ee.split(/\r\n?|\n/)) {
          for (; Me = /[#$]\{(?:(\d+)(?::([^{}]*))?|((?:\\[{}]|[^{}])*))\}/.exec(Ee);) {
            let ee = Me[1] ? +Me[1] : null,
              Ne = Me[2] || Me[3] || "",
              Qe = -1,
              Fe = Ne.replace(/\\[{}]/g, (ee => ee[1]));
            for (let Me = 0; Me < Pe.length; Me++)(null != ee ? Pe[Me].seq == ee : Fe && Pe[Me].name == Fe) && (Qe = Me);
            if (Qe < 0) {
              let Me = 0;
              for (; Me < Pe.length && (null == ee || null != Pe[Me].seq && Pe[Me].seq < ee);) Me++;
              Pe.splice(Me, 0, {
                seq: ee,
                name: Fe
              }), Qe = Me;
              for (let ee of fe) ee.field >= Qe && ee.field++
            }
            for (let Pe of fe)
              if (Pe.line == Be.length && Pe.from > Me.index) {
                let ee = Me[2] ? 3 + (Me[1] || "").length : 2;
                Pe.from -= ee, Pe.to -= ee
              } fe.push(new se(Qe, Be.length, Me.index, Me.index + Fe.length)), Ee = Ee.slice(0, Me.index) + Ne + Ee.slice(Me.index + Me[0].length)
          }
          Ee = Ee.replace(/\\([{}])/g, ((ee, Me, Pe) => {
            for (let Ee of fe) Ee.line == Be.length && Ee.from > Pe && (Ee.from--, Ee.to--);
            return Me
          })), Be.push(Ee)
        }
        return new te(Be, fe)
      }
    }
    let eM = fe.e.widget({
        widget: new class extends fe.t {
          toDOM() {
            let ee = document.createElement("span");
            return ee.className = "cm-snippetFieldPosition", ee
          }
          ignoreEvent() {
            return !1
          }
        }
      }),
      MM = fe.e.mark({
        class: "cm-snippetField"
      });
    class PM {
      constructor(ee, Me) {
        this.OO = ee, this.active = Me, this.deco = fe.e.set(ee.map((ee => (ee.from == ee.to ? eM : MM).range(ee.from, ee.to))), !0)
      }
      map(ee) {
        let Me = [];
        for (let Pe of this.OO) {
          let Be = Pe.map(ee);
          if (!Be) return null;
          Me.push(Be)
        }
        return new PM(Me, this.active)
      }
      selectionInsideField(ee) {
        return ee.OO.every((ee => this.OO.some((Me => Me.field == this.active && Me.from <= ee.from && Me.to >= ee.to))))
      }
    }
    const BM = Be.G.define({
        map: (ee, Me) => ee && ee.map(Me)
      }),
      fM = Be.G.define(),
      EM = Be.J.define({
        create: () => null,
        update(ee, Me) {
          for (let Pe of Me.effects) {
            if (Pe.is(BM)) return Pe.value;
            if (Pe.is(fM) && ee) return new PM(ee.OO, Pe.value)
          }
          return ee && Me.docChanged && (ee = ee.map(Me.changes)), ee && Me.selection && !ee.selectionInsideField(Me.selection) && (ee = null), ee
        },
        provide: ee => fe.l.AM.from(ee, (ee => ee ? ee.deco : fe.e.none))
      });

    function NM(ee, Me) {
      return Be.k.create(ee.filter((ee => ee.field == Me)).map((ee => Be.k.range(ee.from, ee.to))))
    }

    function QM(ee) {
      let Me = te.parse(ee);
      return (ee, Pe, fe, Ee) => {
        let {
          text: Ne,
          OO: Qe
        } = Me.instantiate(ee.state, fe), {
          main: Fe
        } = ee.state.selection, ge = {
          changes: {
            from: fe,
            to: Ee == Fe.from ? Fe.to : Ee,
            insert: Be.K.of(Ne)
          },
          scrollIntoView: !0,
          annotations: Pe ? [ie.of(Pe), Be.O.userEvent.of("input.complete")] : void 0
        };
        if (Qe.length && (ge.selection = NM(Qe, 0)), Qe.some((ee => ee.field > 0))) {
          let Me = new PM(Qe, 0),
            Pe = ge.effects = [BM.of(Me)];
          void 0 === ee.state.field(EM, !1) && Pe.push(Be.G.appendConfig.of([EM, KM, iM, je]))
        }
        ee.dispatch(ee.state.update(ge))
      }
    }

    function FM(ee) {
      return Me => {
        let {
          state: Pe,
          dispatch: Be
        } = Me, fe = Pe.field(EM, !1);
        if (!fe || ee < 0 && 0 == fe.active) return !1;
        let Ee = fe.active + ee,
          Ne = ee > 0 && !fe.OO.some((Me => Me.field == Ee + ee));
        return Be(Pe.update({
          selection: NM(fe.OO, Ee),
          effects: BM.of(Ne ? null : new PM(fe.OO, Ee)),
          scrollIntoView: !0
        })), !0
      }
    }
    const gM = [{
        key: "Tab",
        run: FM(1),
        shift: FM(-1)
      }, {
        key: "Escape",
        run: ee => {
          let {
            state: Me,
            dispatch: Pe
          } = ee;
          return !!Me.field(EM, !1) && (Pe(Me.update({
            effects: BM.of(null)
          })), !0)
        }
      }],
      UM = Be.q.define({
        combine: ee => ee.length ? ee[0] : gM
      }),
      KM = Be.v.highest(fe.S.compute([UM], (ee => ee.facet(UM))));

    function kM(ee, Me) {
      return {
        ...Me,
        apply: QM(ee)
      }
    }
    const iM = fe.l.domEventHandlers({
      mousedown(ee, Me) {
        let Pe, Be = Me.state.field(EM, !1);
        if (!Be || null == (Pe = Me.posAtCoords({
            x: ee.clientX,
            y: ee.clientY
          }))) return !1;
        let fe = Be.OO.find((ee => ee.from <= Pe && ee.to >= Pe));
        return !(!fe || fe.field == Be.active) && (Me.dispatch({
          selection: NM(Be.OO, fe.field),
          effects: BM.of(Be.OO.some((ee => ee.field > fe.field)) ? new PM(Be.OO, fe.field) : null),
          scrollIntoView: !0
        }), !0)
      }
    });
    const dM = {
        brackets: ["(", "[", "{", "'", '"'],
        before: ")]}:;>",
        stringPrefixes: []
      },
      mM = Be.G.define({
        map(ee, Me) {
          let Pe = Me.mapPos(ee, -1, Be.r.TrackAfter);
          return null == Pe ? void 0 : Pe
        }
      }),
      OM = new class extends Be.D {};
    OM.startSide = 1, OM.endSide = -1;
    const RM = Be.J.define({
      create: () => Be.A.empty,
      update(ee, Me) {
        if (ee = ee.map(Me.changes), Me.selection) {
          let Pe = Me.state.doc.lineAt(Me.selection.main.head);
          ee = ee.update({
            filter: ee => ee >= Pe.from && ee <= Pe.to
          })
        }
        for (let Pe of Me.effects) Pe.is(mM) && (ee = ee.update({
          add: [OM.range(Pe.value, Pe.value + 1)]
        }));
        return ee
      }
    });

    function uM() {
      return [DM, RM]
    }
    const ZM = "()[]{}<>\xab\xbb\xbb\xab\uff3b\uff3d\uff5b\uff5d";

    function SM(ee) {
      for (let Me = 0; Me < 16; Me += 2)
        if (ZM.charCodeAt(Me) == ee) return ZM.charAt(Me + 1);
      return (0, Be.gb)(ee < 128 ? ee : ee + 1)
    }

    function rM(ee, Me) {
      return ee.languageDataAt("closeBrackets", Me)[0] || dM
    }
    const IM = "object" == typeof navigator && /Android\b/.test(navigator.userAgent),
      DM = fe.l.inputHandler.of(((ee, Me, Pe, fe) => {
        if ((IM ? ee.composing : ee.compositionStarted) || ee.state.readOnly) return !1;
        let Ee = ee.state.selection.main;
        if (fe.length > 2 || 2 == fe.length && 1 == (0, Be.T)((0, Be.P)(fe, 0)) || Me != Ee.from || Pe != Ee.to) return !1;
        let Ne = function(ee, Me) {
          let Pe = rM(ee, ee.selection.main.head),
            fe = Pe.brackets || dM.brackets;
          for (let Ee of fe) {
            let Ne = SM((0, Be.P)(Ee, 0));
            if (Me == Ee) return Ne == Ee ? oM(ee, Ee, fe.indexOf(Ee + Ee + Ee) > -1, Pe) : AM(ee, Ee, Ne, Pe.before || dM.before);
            if (Me == Ne && vM(ee, ee.selection.main.from)) return aM(ee, Ee, Ne)
          }
          return null
        }(ee.state, fe);
        return !!Ne && (ee.dispatch(Ne), !0)
      })),
      bM = [{
        key: "Backspace",
        run: ee => {
          let {
            state: Me,
            dispatch: Pe
          } = ee;
          if (Me.readOnly) return !1;
          let fe = rM(Me, Me.selection.main.head).brackets || dM.brackets,
            Ee = null,
            Ne = Me.changeByRange((ee => {
              if (ee.empty) {
                let Pe = function(ee, Me) {
                  let Pe = ee.sliceString(Me - 2, Me);
                  return (0, Be.T)((0, Be.P)(Pe, 0)) == Pe.length ? Pe : Pe.slice(1)
                }(Me.doc, ee.head);
                for (let Ee of fe)
                  if (Ee == Pe && nM(Me.doc, ee.head) == SM((0, Be.P)(Ee, 0))) return {
                    changes: {
                      from: ee.head - Ee.length,
                      to: ee.head + Ee.length
                    },
                    range: Be.k.cursor(ee.head - Ee.length)
                  }
              }
              return {
                range: Ee = ee
              }
            }));
          return Ee || Pe(Me.update(Ne, {
            scrollIntoView: !0,
            userEvent: "delete.backward"
          })), !Ee
        }
      }];

    function vM(ee, Me) {
      let Pe = !1;
      return ee.field(RM).between(0, ee.doc.length, (ee => {
        ee == Me && (Pe = !0)
      })), Pe
    }

    function nM(ee, Me) {
      let Pe = ee.sliceString(Me, Me + 2);
      return Pe.slice(0, (0, Be.T)((0, Be.P)(Pe, 0)))
    }

    function AM(ee, Me, Pe, fe) {
      let Ee = null,
        Ne = ee.changeByRange((Ne => {
          if (!Ne.empty) return {
            changes: [{
              insert: Me,
              from: Ne.from
            }, {
              insert: Pe,
              from: Ne.to
            }],
            effects: mM.of(Ne.to + Me.length),
            range: Be.k.range(Ne.anchor + Me.length, Ne.head + Me.length)
          };
          let Qe = nM(ee.doc, Ne.head);
          return !Qe || /\s/.test(Qe) || fe.indexOf(Qe) > -1 ? {
            changes: {
              insert: Me + Pe,
              from: Ne.head
            },
            effects: mM.of(Ne.head + Me.length),
            range: Be.k.cursor(Ne.head + Me.length)
          } : {
            range: Ee = Ne
          }
        }));
      return Ee ? null : ee.update(Ne, {
        scrollIntoView: !0,
        userEvent: "input.type"
      })
    }

    function aM(ee, Me, Pe) {
      let fe = null,
        Ee = ee.changeByRange((Me => Me.empty && nM(ee.doc, Me.head) == Pe ? {
          changes: {
            from: Me.head,
            to: Me.head + Pe.length,
            insert: Pe
          },
          range: Be.k.cursor(Me.head + Pe.length)
        } : fe = {
          range: Me
        }));
      return fe ? null : ee.update(Ee, {
        scrollIntoView: !0,
        userEvent: "input.type"
      })
    }

    function oM(ee, Me, Pe, fe) {
      let Ne = fe.stringPrefixes || dM.stringPrefixes,
        Qe = null,
        Fe = ee.changeByRange((fe => {
          if (!fe.empty) return {
            changes: [{
              insert: Me,
              from: fe.from
            }, {
              insert: Me,
              from: fe.to
            }],
            effects: mM.of(fe.to + Me.length),
            range: Be.k.range(fe.anchor + Me.length, fe.head + Me.length)
          };
          let Fe, ge = fe.head,
            Ue = nM(ee.doc, ge);
          if (Ue == Me) {
            if (wM(ee, ge)) return {
              changes: {
                insert: Me + Me,
                from: ge
              },
              effects: mM.of(ge + Me.length),
              range: Be.k.cursor(ge + Me.length)
            };
            if (vM(ee, ge)) {
              let fe = Pe && ee.sliceDoc(ge, ge + 3 * Me.length) == Me + Me + Me ? Me + Me + Me : Me;
              return {
                changes: {
                  from: ge,
                  to: ge + fe.length,
                  insert: fe
                },
                range: Be.k.cursor(ge + fe.length)
              }
            }
          } else {
            if (Pe && ee.sliceDoc(ge - 2 * Me.length, ge) == Me + Me && (Fe = JM(ee, ge - 2 * Me.length, Ne)) > -1 && wM(ee, Fe)) return {
              changes: {
                insert: Me + Me + Me + Me,
                from: ge
              },
              effects: mM.of(ge + Me.length),
              range: Be.k.cursor(ge + Me.length)
            };
            if (ee.charCategorizer(ge)(Ue) != Be.j.Word && JM(ee, ge, Ne) > -1 && ! function(ee, Me, Pe, Be) {
                let fe = (0, Ee.kb)(ee).resolveInner(Me, -1),
                  Ne = Be.reduce(((ee, Me) => Math.max(ee, Me.length)), 0);
                for (let Ee = 0; Ee < 5; Ee++) {
                  let Ee = ee.sliceDoc(fe.from, Math.min(fe.to, fe.from + Pe.length + Ne)),
                    Qe = Ee.indexOf(Pe);
                  if (!Qe || Qe > -1 && Be.indexOf(Ee.slice(0, Qe)) > -1) {
                    let Me = fe.firstChild;
                    for (; Me && Me.from == fe.from && Me.to - Me.from > Pe.length + Qe;) {
                      if (ee.sliceDoc(Me.to - Pe.length, Me.to) == Pe) return !1;
                      Me = Me.firstChild
                    }
                    return !0
                  }
                  let Fe = fe.to == Me && fe.parent;
                  if (!Fe) break;
                  fe = Fe
                }
                return !1
              }(ee, ge, Me, Ne)) return {
              changes: {
                insert: Me + Me,
                from: ge
              },
              effects: mM.of(ge + Me.length),
              range: Be.k.cursor(ge + Me.length)
            }
          }
          return {
            range: Qe = fe
          }
        }));
      return Qe ? null : ee.update(Fe, {
        scrollIntoView: !0,
        userEvent: "input.type"
      })
    }

    function wM(ee, Me) {
      let Pe = (0, Ee.kb)(ee).resolveInner(Me + 1);
      return Pe.parent && Pe.from == Me
    }

    function JM(ee, Me, Pe) {
      let fe = ee.charCategorizer(Me);
      if (fe(ee.sliceDoc(Me - 1, Me)) != Be.j.Word) return Me;
      for (let Ee of Pe) {
        let Pe = Me - Ee.length;
        if (ee.sliceDoc(Pe, Me) == Ee && fe(ee.sliceDoc(Pe - 1, Pe)) != Be.j.Word) return Pe
      }
      return -1
    }

    function XM() {
      let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [ce, We, re.of(ee), ze, GM, je]
    }
    const lM = [{
        key: "Ctrl-Space",
        run: He
      }, {
        mac: "Alt-`",
        run: He
      }, {
        mac: "Alt-i",
        run: He
      }, {
        key: "Escape",
        run: ee => {
          let Me = ee.state.field(We, !1);
          return !(!Me || !Me.active.some((ee => 0 != ee.state))) && (ee.dispatch({
            effects: ue.of(null)
          }), !0)
        }
      }, {
        key: "ArrowDown",
        run: xe(!0)
      }, {
        key: "ArrowUp",
        run: xe(!1)
      }, {
        key: "PageDown",
        run: xe(!0, "page")
      }, {
        key: "PageUp",
        run: xe(!1, "page")
      }, {
        key: "Enter",
        run: ee => {
          let Me = ee.state.field(We, !1);
          return !(ee.state.readOnly || !Me || !Me.open || Me.open.selected < 0 || Me.open.disabled || Date.now() - Me.open.timestamp < ee.state.facet(re).interactionDelay) && Ye(ee, Me.open.options[Me.open.selected])
        }
      }],
      GM = Be.v.highest(fe.S.computeN([re], (ee => ee.facet(re).defaultKeymap ? [lM] : [])))
  },
  55126: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => ge,
      f: () => ke,
      i: () => Ue,
      m: () => Ke
    });
    var Be = Pe(54978);
    class fe {
      constructor(ee, Me, Pe, Be) {
        this.origin = ee, this.changes = Me, this.effects = Pe, this.clientID = Be
      }
    }
    class Ee {
      constructor(ee, Me) {
        this.version = ee, this.unconfirmed = Me
      }
    }
    const Ne = Be.q.define({
        combine(ee) {
          let Me = (0, Be.V)(ee, {
            startVersion: 0,
            clientID: null,
            sharedEffects: () => []
          }, {
            generatedID: ee => ee
          });
          return null == Me.clientID && (Me.clientID = ee.length && ee[0].generatedID || ""), Me
        }
      }),
      Qe = Be.e.define(),
      Fe = Be.J.define({
        create: ee => new Ee(ee.facet(Ne).startVersion, []),
        update(ee, Me) {
          let Pe = Me.annotation(Qe);
          if (Pe) return Pe;
          let {
            sharedEffects: Be,
            clientID: Fe
          } = Me.startState.facet(Ne), ge = Be(Me);
          return ge.length || !Me.changes.empty ? new Ee(ee.version, ee.unconfirmed.concat(new fe(Me, Me.changes, ge, Fe))) : ee
        }
      });

    function ge() {
      let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [Fe, Ne.of(Object.assign({
        generatedID: Math.floor(1e9 * Math.random()).toString(36)
      }, ee))]
    }

    function Ue(ee, Me) {
      let {
        version: Pe,
        unconfirmed: ge
      } = ee.field(Fe), {
        clientID: Ue
      } = ee.facet(Ne);
      Pe += Me.length;
      let Ke = [],
        ke = null,
        ie = 0;
      for (let fe of Me) {
        let ee = ie < ge.length ? ge[ie] : null;
        ee && ee.clientID == fe.clientID ? (ke && (ke = ke.map(ee.changes, !0)), Ke = Be.G.mapEffects(Ke, fe.changes), ie++) : (Ke = Be.G.mapEffects(Ke, fe.changes), fe.effects && (Ke = Ke.concat(fe.effects)), ke = ke ? ke.compose(fe.changes) : fe.changes)
      }
      if (ie && (ge = ge.slice(ie)), ge.length && (ke && (ge = ge.map((ee => {
          let Me = ee.changes.map(ke);
          return ke = ke.map(ee.changes, !0), new fe(ee.origin, Me, Be.G.mapEffects(ee.effects, ke), Ue)
        }))), Ke.length)) {
        let ee = ge.reduce(((ee, Me) => ee.compose(Me.changes)), Be.ChangeSet.empty(ge[0].changes.length));
        Ke = Be.G.mapEffects(Ke, ee)
      }
      return ke ? ee.update({
        changes: ke,
        effects: Ke,
        annotations: [Be.O.addToHistory.of(!1), Be.O.remote.of(!0), Qe.of(new Ee(Pe, ge))],
        filter: !1
      }) : ee.update({
        annotations: [Qe.of(new Ee(Pe, ge))]
      })
    }

    function Ke(ee) {
      return ee.field(Fe).unconfirmed
    }

    function ke(ee) {
      return ee.field(Fe).version
    }
  },
  55017: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => mM
    });
    var Be = Pe(55008);
    class fe {
      constructor(ee, Me, Pe, Be, fe, Ee, Ne, Qe, Fe) {
        let ge = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0,
          Ue = arguments.length > 10 ? arguments[10] : void 0;
        this.p = ee, this.stack = Me, this.state = Pe, this.reducePos = Be, this.pos = fe, this.score = Ee, this.buffer = Ne, this.bufferBase = Qe, this.curContext = Fe, this.lookAhead = ge, this.parent = Ue
      }
      toString() {
        return `[${this.stack.filter(((ee,Me)=>Me%3==0)).concat(this.state)}]@${this.pos}${this.score?"!"+this.score:""}`
      }
      static start(ee, Me) {
        let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          Be = ee.parser.context;
        return new fe(ee, [], Me, Pe, Pe, 0, [], 0, Be ? new Ee(Be, Be.start) : null, 0, null)
      }
      get context() {
        return this.curContext ? this.curContext.context : null
      }
      pushState(ee, Me) {
        this.stack.push(this.state, Me, this.bufferBase + this.buffer.length), this.state = ee
      }
      reduce(ee) {
        var Me;
        let Pe = ee >> 19,
          Be = 65535 & ee,
          {
            parser: fe
          } = this.p,
          Ee = this.reducePos < this.pos - 25 && this.setLookAhead(this.pos),
          Ne = fe.dynamicPrecedence(Be);
        if (Ne && (this.score += Ne), 0 == Pe) return this.pushState(fe.getGoto(this.state, Be, !0), this.reducePos), Be < fe.minRepeatTerm && this.storeNode(Be, this.reducePos, this.reducePos, Ee ? 8 : 4, !0), void this.reduceContext(Be, this.reducePos);
        let Qe = this.stack.length - 3 * (Pe - 1) - (262144 & ee ? 6 : 0),
          Fe = Qe ? this.stack[Qe - 2] : this.p.OO[0].from,
          ge = this.reducePos - Fe;
        ge >= 2e3 && !(null === (Me = this.p.parser.nodeSet.types[Be]) || void 0 === Me ? void 0 : Me.isAnonymous) && (Fe == this.p.lastBigReductionStart ? (this.p.bigReductionCount++, this.p.lastBigReductionSize = ge) : this.p.lastBigReductionSize < ge && (this.p.bigReductionCount = 1, this.p.lastBigReductionStart = Fe, this.p.lastBigReductionSize = ge));
        let Ue = Qe ? this.stack[Qe - 1] : 0,
          Ke = this.bufferBase + this.buffer.length - Ue;
        if (Be < fe.minRepeatTerm || 131072 & ee) {
          let ee = fe.stateFlag(this.state, 1) ? this.pos : this.reducePos;
          this.storeNode(Be, Fe, ee, Ke + 4, !0)
        }
        if (262144 & ee) this.state = this.stack[Qe];
        else {
          let ee = this.stack[Qe - 3];
          this.state = fe.getGoto(ee, Be, !0)
        }
        for (; this.stack.length > Qe;) this.stack.pop();
        this.reduceContext(Be, Fe)
      }
      storeNode(ee, Me, Pe) {
        let Be = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 4,
          fe = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        if (0 == ee && (!this.stack.length || this.stack[this.stack.length - 1] < this.buffer.length + this.bufferBase)) {
          let ee = this,
            Be = this.buffer.length;
          if (0 == Be && ee.parent && (Be = ee.bufferBase - ee.parent.bufferBase, ee = ee.parent), Be > 0 && 0 == ee.buffer[Be - 4] && ee.buffer[Be - 1] > -1) {
            if (Me == Pe) return;
            if (ee.buffer[Be - 2] >= Me) return void(ee.buffer[Be - 2] = Pe)
          }
        }
        if (fe && this.pos != Pe) {
          let fe = this.buffer.length;
          if (fe > 0 && (0 != this.buffer[fe - 4] || this.buffer[fe - 1] < 0)) {
            let ee = !1;
            for (let Me = fe; Me > 0 && this.buffer[Me - 2] > Pe; Me -= 4)
              if (this.buffer[Me - 1] >= 0) {
                ee = !0;
                break
              } if (ee)
              for (; fe > 0 && this.buffer[fe - 2] > Pe;) this.buffer[fe] = this.buffer[fe - 4], this.buffer[fe + 1] = this.buffer[fe - 3], this.buffer[fe + 2] = this.buffer[fe - 2], this.buffer[fe + 3] = this.buffer[fe - 1], fe -= 4, Be > 4 && (Be -= 4)
          }
          this.buffer[fe] = ee, this.buffer[fe + 1] = Me, this.buffer[fe + 2] = Pe, this.buffer[fe + 3] = Be
        } else this.buffer.push(ee, Me, Pe, Be)
      }
      shift(ee, Me, Pe, Be) {
        if (131072 & ee) this.pushState(65535 & ee, this.pos);
        else if (0 == (262144 & ee)) {
          let fe = ee,
            {
              parser: Ee
            } = this.p;
          this.pos = Be;
          let Ne = Ee.stateFlag(fe, 1);
          !Ne && (Be > Pe || Me <= Ee.maxNode) && (this.reducePos = Be), this.pushState(fe, Ne ? Pe : Math.min(Pe, this.reducePos)), this.shiftContext(Me, Pe), Me <= Ee.maxNode && this.buffer.push(Me, Pe, Be, 4)
        } else this.pos = Be, this.shiftContext(Me, Pe), Me <= this.p.parser.maxNode && this.buffer.push(Me, Pe, Be, 4)
      }
      apply(ee, Me, Pe, Be) {
        65536 & ee ? this.reduce(ee) : this.shift(ee, Me, Pe, Be)
      }
      useNode(ee, Me) {
        let Pe = this.p.reused.length - 1;
        (Pe < 0 || this.p.reused[Pe] != ee) && (this.p.reused.push(ee), Pe++);
        let Be = this.pos;
        this.reducePos = this.pos = Be + ee.length, this.pushState(Me, Be), this.buffer.push(Pe, Be, this.reducePos, -1), this.curContext && this.updateContext(this.curContext.tracker.reuse(this.curContext.context, ee, this, this.p.stream.reset(this.pos - ee.length)))
      }
      split() {
        let ee = this,
          Me = ee.buffer.length;
        for (; Me > 0 && ee.buffer[Me - 2] > ee.reducePos;) Me -= 4;
        let Pe = ee.buffer.slice(Me),
          Be = ee.bufferBase + Me;
        for (; ee && Be == ee.bufferBase;) ee = ee.parent;
        return new fe(this.p, this.stack.slice(), this.state, this.reducePos, this.pos, this.score, Pe, Be, this.curContext, this.lookAhead, ee)
      }
      recoverByDelete(ee, Me) {
        let Pe = ee <= this.p.parser.maxNode;
        Pe && this.storeNode(ee, this.pos, Me, 4), this.storeNode(0, this.pos, Me, Pe ? 8 : 4), this.pos = this.reducePos = Me, this.score -= 190
      }
      canShift(ee) {
        for (let Me = new Ne(this);;) {
          let Pe = this.p.parser.stateSlot(Me.state, 4) || this.p.parser.hasAction(Me.state, ee);
          if (0 == Pe) return !1;
          if (0 == (65536 & Pe)) return !0;
          Me.reduce(Pe)
        }
      }
      recoverByInsert(ee) {
        if (this.stack.length >= 300) return [];
        let Me = this.p.parser.nextStates(this.state);
        if (Me.length > 8 || this.stack.length >= 120) {
          let Pe = [];
          for (let Be, fe = 0; fe < Me.length; fe += 2)(Be = Me[fe + 1]) != this.state && this.p.parser.hasAction(Be, ee) && Pe.push(Me[fe], Be);
          if (this.stack.length < 120)
            for (let ee = 0; Pe.length < 8 && ee < Me.length; ee += 2) {
              let Be = Me[ee + 1];
              Pe.some(((ee, Me) => 1 & Me && ee == Be)) || Pe.push(Me[ee], Be)
            }
          Me = Pe
        }
        let Pe = [];
        for (let Be = 0; Be < Me.length && Pe.length < 4; Be += 2) {
          let ee = Me[Be + 1];
          if (ee == this.state) continue;
          let fe = this.split();
          fe.pushState(ee, this.pos), fe.storeNode(0, fe.pos, fe.pos, 4, !0), fe.shiftContext(Me[Be], this.pos), fe.reducePos = this.pos, fe.score -= 200, Pe.push(fe)
        }
        return Pe
      }
      forceReduce() {
        let {
          parser: ee
        } = this.p, Me = ee.stateSlot(this.state, 5);
        if (0 == (65536 & Me)) return !1;
        if (!ee.validAction(this.state, Me)) {
          let Pe = Me >> 19,
            Be = 65535 & Me,
            fe = this.stack.length - 3 * Pe;
          if (fe < 0 || ee.getGoto(this.stack[fe], Be, !1) < 0) {
            let ee = this.findForcedReduction();
            if (null == ee) return !1;
            Me = ee
          }
          this.storeNode(0, this.pos, this.pos, 4, !0), this.score -= 100
        }
        return this.reducePos = this.pos, this.reduce(Me), !0
      }
      findForcedReduction() {
        let {
          parser: ee
        } = this.p, Me = [], Pe = (Be, fe) => {
          if (!Me.includes(Be)) return Me.push(Be), ee.allActions(Be, (Me => {
            if (393216 & Me);
            else if (65536 & Me) {
              let Pe = (Me >> 19) - fe;
              if (Pe > 1) {
                let Be = 65535 & Me,
                  fe = this.stack.length - 3 * Pe;
                if (fe >= 0 && ee.getGoto(this.stack[fe], Be, !1) >= 0) return Pe << 19 | 65536 | Be
              }
            } else {
              let ee = Pe(Me, fe + 1);
              if (null != ee) return ee
            }
          }))
        };
        return Pe(this.state, 0)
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
        for (let Me = 0; Me < this.stack.length; Me += 3)
          if (this.stack[Me] != ee.stack[Me]) return !1;
        return !0
      }
      get parser() {
        return this.p.parser
      }
      dialectEnabled(ee) {
        return this.p.parser.dialect.flags[ee]
      }
      shiftContext(ee, Me) {
        this.curContext && this.updateContext(this.curContext.tracker.shift(this.curContext.context, ee, this, this.p.stream.reset(Me)))
      }
      reduceContext(ee, Me) {
        this.curContext && this.updateContext(this.curContext.tracker.reduce(this.curContext.context, ee, this, this.p.stream.reset(Me)))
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
          let Me = new Ee(this.curContext.tracker, ee);
          Me.hash != this.curContext.hash && this.emitContext(), this.curContext = Me
        }
      }
      setLookAhead(ee) {
        return !(ee <= this.lookAhead) && (this.emitLookAhead(), this.lookAhead = ee, !0)
      }
      close() {
        this.curContext && this.curContext.tracker.strict && this.emitContext(), this.lookAhead > 0 && this.emitLookAhead()
      }
    }
    class Ee {
      constructor(ee, Me) {
        this.tracker = ee, this.context = Me, this.hash = ee.strict ? ee.hash(Me) : 0
      }
    }
    class Ne {
      constructor(ee) {
        this.start = ee, this.state = ee.state, this.stack = ee.stack, this.base = this.stack.length
      }
      reduce(ee) {
        let Me = 65535 & ee,
          Pe = ee >> 19;
        0 == Pe ? (this.stack == this.start.stack && (this.stack = this.stack.slice()), this.stack.push(this.state, 0, 0), this.base += 3) : this.base -= 3 * (Pe - 1);
        let Be = this.start.p.parser.getGoto(this.stack[this.base - 3], Me, !0);
        this.state = Be
      }
    }
    class Qe {
      constructor(ee, Me, Pe) {
        this.stack = ee, this.pos = Me, this.index = Pe, this.buffer = ee.buffer, 0 == this.index && this.maybeNext()
      }
      static create(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ee.bufferBase + ee.buffer.length;
        return new Qe(ee, Me, Me - ee.bufferBase)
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
        return new Qe(this.stack, this.pos, this.index)
      }
    }

    function Fe(ee) {
      let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Uint16Array;
      if ("string" != typeof ee) return ee;
      let Pe = null;
      for (let Be = 0, fe = 0; Be < ee.length;) {
        let Ee = 0;
        for (;;) {
          let Me = ee.charCodeAt(Be++),
            Pe = !1;
          if (126 == Me) {
            Ee = 65535;
            break
          }
          Me >= 92 && Me--, Me >= 34 && Me--;
          let fe = Me - 32;
          if (fe >= 46 && (fe -= 46, Pe = !0), Ee += fe, Pe) break;
          Ee *= 46
        }
        Pe ? Pe[fe++] = Ee : Pe = new Me(Ee)
      }
      return Pe
    }
    class ge {
      constructor() {
        this.start = -1, this.value = -1, this.end = -1, this.extended = -1, this.lookAhead = 0, this.mask = 0, this.context = 0
      }
    }
    const Ue = new ge;
    class Ke {
      constructor(ee, Me) {
        this.input = ee, this.OO = Me, this.chunk = "", this.chunkOff = 0, this.chunk2 = "", this.chunk2Pos = 0, this.next = -1, this.token = Ue, this.rangeIndex = 0, this.pos = this.chunkPos = Me[0].from, this.range = Me[0], this.end = Me[Me.length - 1].to, this.readNext()
      }
      resolveOffset(ee, Me) {
        let Pe = this.range,
          Be = this.rangeIndex,
          fe = this.pos + ee;
        for (; fe < Pe.from;) {
          if (!Be) return null;
          let ee = this.OO[--Be];
          fe -= Pe.from - ee.to, Pe = ee
        }
        for (; Me < 0 ? fe > Pe.to : fe >= Pe.to;) {
          if (Be == this.OO.length - 1) return null;
          let ee = this.OO[++Be];
          fe += ee.from - Pe.to, Pe = ee
        }
        return fe
      }
      clipPos(ee) {
        if (ee >= this.range.from && ee < this.range.to) return ee;
        for (let Me of this.OO)
          if (Me.to > ee) return Math.max(ee, Me.from);
        return this.end
      }
      peek(ee) {
        let Me, Pe, Be = this.chunkOff + ee;
        if (Be >= 0 && Be < this.chunk.length) Me = this.pos + ee, Pe = this.chunk.charCodeAt(Be);
        else {
          let Be = this.resolveOffset(ee, 1);
          if (null == Be) return -1;
          if (Me = Be, Me >= this.chunk2Pos && Me < this.chunk2Pos + this.chunk2.length) Pe = this.chunk2.charCodeAt(Me - this.chunk2Pos);
          else {
            let ee = this.rangeIndex,
              Be = this.range;
            for (; Be.to <= Me;) Be = this.OO[++ee];
            this.chunk2 = this.input.chunk(this.chunk2Pos = Me), Me + this.chunk2.length > Be.to && (this.chunk2 = this.chunk2.slice(0, Be.to - Me)), Pe = this.chunk2.charCodeAt(0)
          }
        }
        return Me >= this.token.lookAhead && (this.token.lookAhead = Me + 1), Pe
      }
      acceptToken(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Pe = Me ? this.resolveOffset(Me, -1) : this.pos;
        if (null == Pe || Pe < this.token.start) throw new RangeError("Token end out of bounds");
        this.token.value = ee, this.token.end = Pe
      }
      acceptTokenTo(ee, Me) {
        this.token.value = ee, this.token.end = Me
      }
      getChunk() {
        if (this.pos >= this.chunk2Pos && this.pos < this.chunk2Pos + this.chunk2.length) {
          let {
            chunk: ee,
            chunkPos: Me
          } = this;
          this.chunk = this.chunk2, this.chunkPos = this.chunk2Pos, this.chunk2 = ee, this.chunk2Pos = Me, this.chunkOff = this.pos - this.chunkPos
        } else {
          this.chunk2 = this.chunk, this.chunk2Pos = this.chunkPos;
          let ee = this.input.chunk(this.pos),
            Me = this.pos + ee.length;
          this.chunk = Me > this.range.to ? ee.slice(0, this.range.to - this.pos) : ee, this.chunkPos = this.pos, this.chunkOff = 0
        }
      }
      readNext() {
        return this.chunkOff >= this.chunk.length && (this.getChunk(), this.chunkOff == this.chunk.length) ? this.next = -1 : this.next = this.chunk.charCodeAt(this.chunkOff)
      }
      advance() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
        for (this.chunkOff += ee; this.pos + ee >= this.range.to;) {
          if (this.rangeIndex == this.OO.length - 1) return this.setDone();
          ee -= this.range.to - this.pos, this.range = this.OO[++this.rangeIndex], this.pos = this.range.from
        }
        return this.pos += ee, this.pos >= this.token.lookAhead && (this.token.lookAhead = this.pos + 1), this.readNext()
      }
      setDone() {
        return this.pos = this.chunkPos = this.end, this.range = this.OO[this.rangeIndex = this.OO.length - 1], this.chunk = "", this.next = -1
      }
      reset(ee, Me) {
        if (Me ? (this.token = Me, Me.start = ee, Me.lookAhead = ee + 1, Me.value = Me.extended = -1) : this.token = Ue, this.pos != ee) {
          if (this.pos = ee, ee == this.end) return this.setDone(), this;
          for (; ee < this.range.from;) this.range = this.OO[--this.rangeIndex];
          for (; ee >= this.range.to;) this.range = this.OO[++this.rangeIndex];
          ee >= this.chunkPos && ee < this.chunkPos + this.chunk.length ? this.chunkOff = ee - this.chunkPos : (this.chunk = "", this.chunkOff = 0), this.readNext()
        }
        return this
      }
      read(ee, Me) {
        if (ee >= this.chunkPos && Me <= this.chunkPos + this.chunk.length) return this.chunk.slice(ee - this.chunkPos, Me - this.chunkPos);
        if (ee >= this.chunk2Pos && Me <= this.chunk2Pos + this.chunk2.length) return this.chunk2.slice(ee - this.chunk2Pos, Me - this.chunk2Pos);
        if (ee >= this.range.from && Me <= this.range.to) return this.input.read(ee, Me);
        let Pe = "";
        for (let Be of this.OO) {
          if (Be.from >= Me) break;
          Be.to > ee && (Pe += this.input.read(Math.max(Be.from, ee), Math.min(Be.to, Me)))
        }
        return Pe
      }
    }
    class ke {
      constructor(ee, Me) {
        this.data = ee, this.id = Me
      }
      token(ee, Me) {
        let {
          parser: Pe
        } = Me.p;
        me(this.data, ee, Me, this.id, Pe.data, Pe.tokenPrecTable)
      }
    }
    ke.prototype.contextual = ke.prototype.fallback = ke.prototype.extend = !1;
    class ie {
      constructor(ee, Me, Pe) {
        this.precTable = Me, this.elseToken = Pe, this.data = "string" == typeof ee ? Fe(ee) : ee
      }
      token(ee, Me) {
        let Pe = ee.pos,
          Be = 0;
        for (;;) {
          let Pe = ee.next < 0,
            fe = ee.resolveOffset(1, 1);
          if (me(this.data, ee, Me, 0, this.data, this.precTable), ee.token.value > -1) break;
          if (null == this.elseToken) return;
          if (Pe || Be++, null == fe) break;
          ee.reset(fe, ee.token)
        }
        Be && (ee.reset(Pe, ee.token), ee.acceptToken(this.elseToken, Be))
      }
    }
    ie.prototype.contextual = ke.prototype.fallback = ke.prototype.extend = !1;
    class de {
      constructor(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.token = ee, this.contextual = !!Me.contextual, this.fallback = !!Me.fallback, this.extend = !!Me.extend
      }
    }

    function me(ee, Me, Pe, Be, fe, Ee) {
      let Ne = 0,
        Qe = 1 << Be,
        {
          dialect: Fe
        } = Pe.p.parser;
      ee: for (; 0 != (Qe & ee[Ne]);) {
        let Pe = ee[Ne + 1];
        for (let Ke = Ne + 3; Ke < Pe; Ke += 2)
          if ((ee[Ke + 1] & Qe) > 0) {
            let Pe = ee[Ke];
            if (Fe.allows(Pe) && (-1 == Me.token.value || Me.token.value == Pe || Re(Pe, Me.token.value, fe, Ee))) {
              Me.acceptToken(Pe);
              break
            }
          } let Be = Me.next,
          ge = 0,
          Ue = ee[Ne + 2];
        if (!(Me.next < 0 && Ue > ge && 65535 == ee[Pe + 3 * Ue - 3])) {
          for (; ge < Ue;) {
            let fe = ge + Ue >> 1,
              Ee = Pe + fe + (fe << 1),
              Qe = ee[Ee],
              Fe = ee[Ee + 1] || 65536;
            if (Be < Qe) Ue = fe;
            else {
              if (!(Be >= Fe)) {
                Ne = ee[Ee + 2], Me.advance();
                continue ee
              }
              ge = fe + 1
            }
          }
          break
        }
        Ne = ee[Pe + 3 * Ue - 1]
      }
    }

    function Oe(ee, Me, Pe) {
      for (let Be, fe = Me; 65535 != (Be = ee[fe]); fe++)
        if (Be == Pe) return fe - Me;
      return -1
    }

    function Re(ee, Me, Pe, Be) {
      let fe = Oe(Pe, Be, Me);
      return fe < 0 || Oe(Pe, Be, ee) < fe
    }
    const ue = "undefined" != typeof process && {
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
    let Ze = null;

    function Se(ee, Me, Pe) {
      let fe = ee.cursor(Be.h.IncludeAnonymous);
      for (fe.moveTo(Me);;)
        if (!(Pe < 0 ? fe.childBefore(Me) : fe.childAfter(Me)))
          for (;;) {
            if ((Pe < 0 ? fe.to < Me : fe.from > Me) && !fe.type.isError) return Pe < 0 ? Math.max(0, Math.min(fe.to - 1, Me - 25)) : Math.min(ee.length, Math.max(fe.from + 1, Me + 25));
            if (Pe < 0 ? fe.prevSibling() : fe.nextSibling()) break;
            if (!fe.parent()) return Pe < 0 ? 0 : ee.length
          }
    }
    class re {
      constructor(ee, Me) {
        this.fragments = ee, this.nodeSet = Me, this.i = 0, this.fragment = null, this.safeFrom = -1, this.safeTo = -1, this.trees = [], this.start = [], this.index = [], this.nextFragment()
      }
      nextFragment() {
        let ee = this.fragment = this.i == this.fragments.length ? null : this.fragments[this.i++];
        if (ee) {
          for (this.safeFrom = ee.openStart ? Se(ee.tree, ee.from + ee.offset, 1) - ee.offset : ee.from, this.safeTo = ee.openEnd ? Se(ee.tree, ee.to + ee.offset, -1) - ee.offset : ee.to; this.trees.length;) this.trees.pop(), this.start.pop(), this.index.pop();
          this.trees.push(ee.tree), this.start.push(-ee.offset), this.index.push(0), this.nextStart = this.safeFrom
        } else this.nextStart = 1e9
      }
      nodeAt(ee) {
        if (ee < this.nextStart) return null;
        for (; this.fragment && this.safeTo <= ee;) this.nextFragment();
        if (!this.fragment) return null;
        for (;;) {
          let Me = this.trees.length - 1;
          if (Me < 0) return this.nextFragment(), null;
          let Pe = this.trees[Me],
            fe = this.index[Me];
          if (fe == Pe.children.length) {
            this.trees.pop(), this.start.pop(), this.index.pop();
            continue
          }
          let Ee = Pe.children[fe],
            Ne = this.start[Me] + Pe.positions[fe];
          if (Ne > ee) return this.nextStart = Ne, null;
          if (Ee instanceof Be.w) {
            if (Ne == ee) {
              if (Ne < this.safeFrom) return null;
              let ee = Ne + Ee.length;
              if (ee <= this.safeTo) {
                let Me = Ee.prop(Be.k.lookAhead);
                if (!Me || ee + Me < this.fragment.to) return Ee
              }
            }
            this.index[Me]++, Ne + Ee.length >= Math.max(this.safeFrom, ee) && (this.trees.push(Ee), this.start.push(Ne), this.index.push(0))
          } else this.index[Me]++, this.nextStart = Ne + Ee.length
        }
      }
    }
    class Ie {
      constructor(ee, Me) {
        this.stream = Me, this.tokens = [], this.mainToken = null, this.actions = [], this.tokens = ee.tokenizers.map((ee => new ge))
      }
      getActions(ee) {
        let Me = 0,
          Pe = null,
          {
            parser: Be
          } = ee.p,
          {
            tokenizers: fe
          } = Be,
          Ee = Be.stateSlot(ee.state, 3),
          Ne = ee.curContext ? ee.curContext.hash : 0,
          Qe = 0;
        for (let Fe = 0; Fe < fe.length; Fe++) {
          if (0 == (1 << Fe & Ee)) continue;
          let Be = fe[Fe],
            ge = this.tokens[Fe];
          if ((!Pe || Be.fallback) && ((Be.contextual || ge.start != ee.pos || ge.mask != Ee || ge.context != Ne) && (this.updateCachedToken(ge, Be, ee), ge.mask = Ee, ge.context = Ne), ge.lookAhead > ge.end + 25 && (Qe = Math.max(ge.lookAhead, Qe)), 0 != ge.value)) {
            let fe = Me;
            if (ge.extended > -1 && (Me = this.addActions(ee, ge.extended, ge.end, Me)), Me = this.addActions(ee, ge.value, ge.end, Me), !Be.extend && (Pe = ge, Me > fe)) break
          }
        }
        for (; this.actions.length > Me;) this.actions.pop();
        return Qe && ee.setLookAhead(Qe), Pe || ee.pos != this.stream.end || (Pe = new ge, Pe.value = ee.p.parser.eofTerm, Pe.start = Pe.end = ee.pos, Me = this.addActions(ee, Pe.value, Pe.end, Me)), this.mainToken = Pe, this.actions
      }
      getMainToken(ee) {
        if (this.mainToken) return this.mainToken;
        let Me = new ge,
          {
            pos: Pe,
            p: Be
          } = ee;
        return Me.start = Pe, Me.end = Math.min(Pe + 1, Be.stream.end), Me.value = Pe == Be.stream.end ? Be.parser.eofTerm : 0, Me
      }
      updateCachedToken(ee, Me, Pe) {
        let Be = this.stream.clipPos(Pe.pos);
        if (Me.token(this.stream.reset(Be, ee), Pe), ee.value > -1) {
          let {
            parser: Me
          } = Pe.p;
          for (let Be = 0; Be < Me.specialized.length; Be++)
            if (Me.specialized[Be] == ee.value) {
              let fe = Me.specializers[Be](this.stream.read(ee.start, ee.end), Pe);
              if (fe >= 0 && Pe.p.parser.dialect.allows(fe >> 1)) {
                0 == (1 & fe) ? ee.value = fe >> 1 : ee.extended = fe >> 1;
                break
              }
            }
        } else ee.value = 0, ee.end = this.stream.clipPos(Be + 1)
      }
      putAction(ee, Me, Pe, Be) {
        for (let fe = 0; fe < Be; fe += 3)
          if (this.actions[fe] == ee) return Be;
        return this.actions[Be++] = ee, this.actions[Be++] = Me, this.actions[Be++] = Pe, Be
      }
      addActions(ee, Me, Pe, Be) {
        let {
          state: fe
        } = ee, {
          parser: Ee
        } = ee.p, {
          data: Ne
        } = Ee;
        for (let Qe = 0; Qe < 2; Qe++)
          for (let ee = Ee.stateSlot(fe, Qe ? 2 : 1);; ee += 3) {
            if (65535 == Ne[ee]) {
              if (1 != Ne[ee + 1]) {
                0 == Be && 2 == Ne[ee + 1] && (Be = this.putAction(ae(Ne, ee + 2), Me, Pe, Be));
                break
              }
              ee = ae(Ne, ee + 2)
            }
            Ne[ee] == Me && (Be = this.putAction(ae(Ne, ee + 1), Me, Pe, Be))
          }
        return Be
      }
    }
    class De {
      constructor(ee, Me, Pe, Be) {
        this.parser = ee, this.input = Me, this.OO = Be, this.recovering = 0, this.nextStackID = 9812, this.minStackPos = 0, this.reused = [], this.stoppedAt = null, this.lastBigReductionStart = -1, this.lastBigReductionSize = 0, this.bigReductionCount = 0, this.stream = new Ke(Me, Be), this.tokens = new Ie(ee, this.stream), this.topTerm = ee.top[1];
        let {
          from: Ee
        } = Be[0];
        this.stacks = [fe.start(this, ee.top[0], Ee)], this.fragments = Pe.length && this.stream.end - Ee > 4 * ee.bufferLength ? new re(Pe, ee.nodeSet) : null
      }
      get parsedPos() {
        return this.minStackPos
      }
      advance() {
        let ee, Me, Pe = this.stacks,
          Be = this.minStackPos,
          fe = this.stacks = [];
        if (this.bigReductionCount > 300 && 1 == Pe.length) {
          let [ee] = Pe;
          for (; ee.forceReduce() && ee.stack.length && ee.stack[ee.stack.length - 2] >= this.lastBigReductionStart;);
          this.bigReductionCount = this.lastBigReductionSize = 0
        }
        for (let Ee = 0; Ee < Pe.length; Ee++) {
          let Ne = Pe[Ee];
          for (;;) {
            if (this.tokens.mainToken = null, Ne.pos > Be) fe.push(Ne);
            else {
              if (this.advanceStack(Ne, fe, Pe)) continue;
              {
                ee || (ee = [], Me = []), ee.push(Ne);
                let Pe = this.tokens.getMainToken(Ne);
                Me.push(Pe.value, Pe.end)
              }
            }
            break
          }
        }
        if (!fe.length) {
          let Me = ee && function(ee) {
            let Me = null;
            for (let Pe of ee) {
              let ee = Pe.p.stoppedAt;
              (Pe.pos == Pe.p.stream.end || null != ee && Pe.pos > ee) && Pe.p.parser.stateFlag(Pe.state, 2) && (!Me || Me.score < Pe.score) && (Me = Pe)
            }
            return Me
          }(ee);
          if (Me) return ue && console.log("Finish with " + this.stackID(Me)), this.stackToTree(Me);
          if (this.parser.strict) throw ue && ee && console.log("Stuck with token " + (this.tokens.mainToken ? this.parser.getName(this.tokens.mainToken.value) : "none")), new SyntaxError("No parse at " + Be);
          this.recovering || (this.recovering = 5)
        }
        if (this.recovering && ee) {
          let Pe = null != this.stoppedAt && ee[0].pos > this.stoppedAt ? ee[0] : this.runRecovery(ee, Me, fe);
          if (Pe) return ue && console.log("Force-finish " + this.stackID(Pe)), this.stackToTree(Pe.forceAll())
        }
        if (this.recovering) {
          let ee = 1 == this.recovering ? 1 : 3 * this.recovering;
          if (fe.length > ee)
            for (fe.sort(((ee, Me) => Me.score - ee.score)); fe.length > ee;) fe.pop();
          fe.some((ee => ee.reducePos > Be)) && this.recovering--
        } else if (fe.length > 1) {
          ee: for (let ee = 0; ee < fe.length - 1; ee++) {
            let Me = fe[ee];
            for (let Pe = ee + 1; Pe < fe.length; Pe++) {
              let Be = fe[Pe];
              if (Me.sameState(Be) || Me.buffer.length > 500 && Be.buffer.length > 500) {
                if (!((Me.score - Be.score || Me.buffer.length - Be.buffer.length) > 0)) {
                  fe.splice(ee--, 1);
                  continue ee
                }
                fe.splice(Pe--, 1)
              }
            }
          }
          fe.length > 12 && (fe.sort(((ee, Me) => Me.score - ee.score)), fe.splice(12, fe.length - 12))
        }
        this.minStackPos = fe[0].pos;
        for (let Ee = 1; Ee < fe.length; Ee++) fe[Ee].pos < this.minStackPos && (this.minStackPos = fe[Ee].pos);
        return null
      }
      stopAt(ee) {
        if (null != this.stoppedAt && this.stoppedAt < ee) throw new RangeError("Can't move stoppedAt forward");
        this.stoppedAt = ee
      }
      advanceStack(ee, Me, Pe) {
        let fe = ee.pos,
          {
            parser: Ee
          } = this,
          Ne = ue ? this.stackID(ee) + " -> " : "";
        if (null != this.stoppedAt && fe > this.stoppedAt) return ee.forceReduce() ? ee : null;
        if (this.fragments) {
          let Me = ee.curContext && ee.curContext.tracker.strict,
            Pe = Me ? ee.curContext.hash : 0;
          for (let Qe = this.fragments.nodeAt(fe); Qe;) {
            let fe = this.parser.nodeSet.types[Qe.type.id] == Qe.type ? Ee.getGoto(ee.state, Qe.type.id) : -1;
            if (fe > -1 && Qe.length && (!Me || (Qe.prop(Be.k.contextHash) || 0) == Pe)) return ee.useNode(Qe, fe), ue && console.log(Ne + this.stackID(ee) + ` (via reuse of ${Ee.getName(Qe.type.id)})`), !0;
            if (!(Qe instanceof Be.w) || 0 == Qe.children.length || Qe.positions[0] > 0) break;
            let Fe = Qe.children[0];
            if (!(Fe instanceof Be.w && 0 == Qe.positions[0])) break;
            Qe = Fe
          }
        }
        let Qe = Ee.stateSlot(ee.state, 4);
        if (Qe > 0) return ee.reduce(Qe), ue && console.log(Ne + this.stackID(ee) + ` (via always-reduce ${Ee.getName(65535&Qe)})`), !0;
        if (ee.stack.length >= 8400)
          for (; ee.stack.length > 6e3 && ee.forceReduce(););
        let Fe = this.tokens.getActions(ee);
        for (let Be = 0; Be < Fe.length;) {
          let Qe = Fe[Be++],
            ge = Fe[Be++],
            Ue = Fe[Be++],
            Ke = Be == Fe.length || !Pe,
            ke = Ke ? ee : ee.split(),
            ie = this.tokens.mainToken;
          if (ke.apply(Qe, ge, ie ? ie.start : ke.pos, Ue), ue && console.log(Ne + this.stackID(ke) + ` (via ${0==(65536&Qe)?"shift":`reduce of ${Ee.getName(65535&Qe)}`} for ${Ee.getName(ge)} @ ${fe}${ke==ee?"":", split"})`), Ke) return !0;
          ke.pos > fe ? Me.push(ke) : Pe.push(ke)
        }
        return !1
      }
      advanceFully(ee, Me) {
        let Pe = ee.pos;
        for (;;) {
          if (!this.advanceStack(ee, null, null)) return !1;
          if (ee.pos > Pe) return be(ee, Me), !0
        }
      }
      runRecovery(ee, Me, Pe) {
        let Be = null,
          fe = !1;
        for (let Ee = 0; Ee < ee.length; Ee++) {
          let Ne = ee[Ee],
            Qe = Me[Ee << 1],
            Fe = Me[1 + (Ee << 1)],
            ge = ue ? this.stackID(Ne) + " -> " : "";
          if (Ne.deadEnd) {
            if (fe) continue;
            if (fe = !0, Ne.restart(), ue && console.log(ge + this.stackID(Ne) + " (restarted)"), this.advanceFully(Ne, Pe)) continue
          }
          let Ue = Ne.split(),
            Ke = ge;
          for (let ee = 0; ee < 10 && Ue.forceReduce(); ee++) {
            if (ue && console.log(Ke + this.stackID(Ue) + " (via force-reduce)"), this.advanceFully(Ue, Pe)) break;
            ue && (Ke = this.stackID(Ue) + " -> ")
          }
          for (let ee of Ne.recoverByInsert(Qe)) ue && console.log(ge + this.stackID(ee) + " (via recover-insert)"), this.advanceFully(ee, Pe);
          this.stream.end > Ne.pos ? (Fe == Ne.pos && (Fe++, Qe = 0), Ne.recoverByDelete(Qe, Fe), ue && console.log(ge + this.stackID(Ne) + ` (via recover-delete ${this.parser.getName(Qe)})`), be(Ne, Pe)) : (!Be || Be.score < Ue.score) && (Be = Ue)
        }
        return Be
      }
      stackToTree(ee) {
        return ee.close(), Be.w.build({
          buffer: Qe.create(ee),
          nodeSet: this.parser.nodeSet,
          topID: this.topTerm,
          maxBufferLength: this.parser.bufferLength,
          reused: this.reused,
          start: this.OO[0].from,
          length: ee.pos - this.OO[0].from,
          minRepeatType: this.parser.minRepeatTerm
        })
      }
      stackID(ee) {
        let Me = (Ze || (Ze = new WeakMap)).get(ee);
        return Me || Ze.set(ee, Me = String.fromCodePoint(this.nextStackID++)), Me + ee
      }
    }

    function be(ee, Me) {
      for (let Pe = 0; Pe < Me.length; Pe++) {
        let Be = Me[Pe];
        if (Be.pos == ee.pos && Be.sameState(ee)) return void(Me[Pe].score < ee.score && (Me[Pe] = ee))
      }
      Me.push(ee)
    }
    class ve {
      constructor(ee, Me, Pe) {
        this.source = ee, this.flags = Me, this.disabled = Pe
      }
      allows(ee) {
        return !this.disabled || 0 == this.disabled[ee]
      }
    }
    const ne = ee => ee;
    class Ae extends Be.s {
      constructor(ee) {
        if (super(), this.wrappers = [], 14 != ee.version) throw new RangeError(`Parser version (${ee.version}) doesn't match runtime version (14)`);
        let Me = ee.nodeNames.split(" ");
        this.minRepeatTerm = Me.length;
        for (let Be = 0; Be < ee.repeatNodeCount; Be++) Me.push("");
        let Pe = Object.keys(ee.topRules).map((Me => ee.topRules[Me][1])),
          fe = [];
        for (let Be = 0; Be < Me.length; Be++) fe.push([]);

        function Ee(ee, Me, Pe) {
          fe[ee].push([Me, Me.deserialize(String(Pe))])
        }
        if (ee.nodeProps)
          for (let Qe of ee.nodeProps) {
            let ee = Qe[0];
            "string" == typeof ee && (ee = Be.k[ee]);
            for (let Me = 1; Me < Qe.length;) {
              let Pe = Qe[Me++];
              if (Pe >= 0) Ee(Pe, ee, Qe[Me++]);
              else {
                let Be = Qe[Me + -Pe];
                for (let fe = -Pe; fe > 0; fe--) Ee(Qe[Me++], ee, Be);
                Me++
              }
            }
          }
        this.nodeSet = new Be.l(Me.map(((Me, Ee) => Be.o.define({
          name: Ee >= this.minRepeatTerm ? void 0 : Me,
          id: Ee,
          props: fe[Ee],
          top: Pe.indexOf(Ee) > -1,
          error: 0 == Ee,
          skipped: ee.skippedNodes && ee.skippedNodes.indexOf(Ee) > -1
        })))), ee.propSources && (this.nodeSet = this.nodeSet.extend(...ee.propSources)), this.strict = !1, this.bufferLength = Be.e;
        let Ne = Fe(ee.tokenData);
        this.context = ee.context, this.specializerSpecs = ee.specialized || [], this.specialized = new Uint16Array(this.specializerSpecs.length);
        for (let Be = 0; Be < this.specializerSpecs.length; Be++) this.specialized[Be] = this.specializerSpecs[Be].term;
        this.specializers = this.specializerSpecs.map(oe), this.states = Fe(ee.states, Uint32Array), this.data = Fe(ee.stateData), this.goto = Fe(ee.goto), this.maxTerm = ee.maxTerm, this.tokenizers = ee.tokenizers.map((ee => "number" == typeof ee ? new ke(Ne, ee) : ee)), this.topRules = ee.topRules, this.dialects = ee.dialects || {}, this.dynamicPrecedences = ee.dynamicPrecedences || null, this.tokenPrecTable = ee.tokenPrec, this.termNames = ee.termNames || null, this.maxNode = this.nodeSet.types.length - 1, this.dialect = this.parseDialect(), this.top = this.topRules[Object.keys(this.topRules)[0]]
      }
      createParse(ee, Me, Pe) {
        let Be = new De(this, ee, Me, Pe);
        for (let fe of this.wrappers) Be = fe(Be, ee, Me, Pe);
        return Be
      }
      getGoto(ee, Me) {
        let Pe = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          Be = this.goto;
        if (Me >= Be[0]) return -1;
        for (let fe = Be[Me + 1];;) {
          let Me = Be[fe++],
            Ee = 1 & Me,
            Ne = Be[fe++];
          if (Ee && Pe) return Ne;
          for (let Pe = fe + (Me >> 1); fe < Pe; fe++)
            if (Be[fe] == ee) return Ne;
          if (Ee) return -1
        }
      }
      hasAction(ee, Me) {
        let Pe = this.data;
        for (let Be = 0; Be < 2; Be++)
          for (let fe, Ee = this.stateSlot(ee, Be ? 2 : 1);; Ee += 3) {
            if (65535 == (fe = Pe[Ee])) {
              if (1 != Pe[Ee + 1]) {
                if (2 == Pe[Ee + 1]) return ae(Pe, Ee + 2);
                break
              }
              fe = Pe[Ee = ae(Pe, Ee + 2)]
            }
            if (fe == Me || 0 == fe) return ae(Pe, Ee + 1)
          }
        return 0
      }
      stateSlot(ee, Me) {
        return this.states[6 * ee + Me]
      }
      stateFlag(ee, Me) {
        return (this.stateSlot(ee, 0) & Me) > 0
      }
      validAction(ee, Me) {
        return !!this.allActions(ee, (ee => ee == Me || null))
      }
      allActions(ee, Me) {
        let Pe = this.stateSlot(ee, 4),
          Be = Pe ? Me(Pe) : void 0;
        for (let fe = this.stateSlot(ee, 1); null == Be; fe += 3) {
          if (65535 == this.data[fe]) {
            if (1 != this.data[fe + 1]) break;
            fe = ae(this.data, fe + 2)
          }
          Be = Me(ae(this.data, fe + 1))
        }
        return Be
      }
      nextStates(ee) {
        let Me = [];
        for (let Pe = this.stateSlot(ee, 1);; Pe += 3) {
          if (65535 == this.data[Pe]) {
            if (1 != this.data[Pe + 1]) break;
            Pe = ae(this.data, Pe + 2)
          }
          if (0 == (1 & this.data[Pe + 2])) {
            let ee = this.data[Pe + 1];
            Me.some(((Me, Pe) => 1 & Pe && Me == ee)) || Me.push(this.data[Pe], ee)
          }
        }
        return Me
      }
      configure(ee) {
        let Me = Object.assign(Object.create(Ae.prototype), this);
        if (ee.props && (Me.nodeSet = this.nodeSet.extend(...ee.props)), ee.top) {
          let Pe = this.topRules[ee.top];
          if (!Pe) throw new RangeError(`Invalid top rule name ${ee.top}`);
          Me.top = Pe
        }
        return ee.tokenizers && (Me.tokenizers = this.tokenizers.map((Me => {
          let Pe = ee.tokenizers.find((ee => ee.from == Me));
          return Pe ? Pe.to : Me
        }))), ee.specializers && (Me.specializers = this.specializers.slice(), Me.specializerSpecs = this.specializerSpecs.map(((Pe, Be) => {
          let fe = ee.specializers.find((ee => ee.from == Pe.external));
          if (!fe) return Pe;
          let Ee = Object.assign(Object.assign({}, Pe), {
            external: fe.to
          });
          return Me.specializers[Be] = oe(Ee), Ee
        }))), ee.contextTracker && (Me.context = ee.contextTracker), ee.dialect && (Me.dialect = this.parseDialect(ee.dialect)), null != ee.strict && (Me.strict = ee.strict), ee.wrap && (Me.wrappers = Me.wrappers.concat(ee.wrap)), null != ee.bufferLength && (Me.bufferLength = ee.bufferLength), Me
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
        let Me = this.dynamicPrecedences;
        return null == Me ? 0 : Me[ee] || 0
      }
      parseDialect(ee) {
        let Me = Object.keys(this.dialects),
          Pe = Me.map((() => !1));
        if (ee)
          for (let fe of ee.split(" ")) {
            let ee = Me.indexOf(fe);
            ee >= 0 && (Pe[ee] = !0)
          }
        let Be = null;
        for (let fe = 0; fe < Me.length; fe++)
          if (!Pe[fe])
            for (let ee, Pe = this.dialects[Me[fe]]; 65535 != (ee = this.data[Pe++]);)(Be || (Be = new Uint8Array(this.maxTerm + 1)))[ee] = 1;
        return new ve(ee, Pe, Be)
      }
      static deserialize(ee) {
        return new Ae(ee)
      }
    }

    function ae(ee, Me) {
      return ee[Me] | ee[Me + 1] << 16
    }

    function oe(ee) {
      if (ee.external) {
        let Me = ee.extend ? 1 : 0;
        return (Pe, Be) => ee.external(Pe, Be) << 1 | Me
      }
      return ee.get
    }
    var we = Pe(55014);
    const Je = [9, 10, 11, 12, 13, 32, 133, 160, 5760, 8192, 8193, 8194, 8195, 8196, 8197, 8198, 8199, 8200, 8201, 8202, 8232, 8233, 8239, 8287, 12288],
      Xe = new class {
        constructor(ee) {
          this.start = ee.start, this.shift = ee.shift || ne, this.reduce = ee.reduce || ne, this.reuse = ee.reuse || ne, this.hash = ee.hash || (() => 0), this.strict = !1 !== ee.strict
        }
      }({
        start: !1,
        shift: (ee, Me) => 5 == Me || 6 == Me || 320 == Me ? ee : 321 == Me,
        strict: !1
      }),
      le = new de(((ee, Me) => {
        let {
          next: Pe
        } = ee;
        (125 == Pe || -1 == Pe || Me.context) && ee.acceptToken(318)
      }), {
        contextual: !0,
        fallback: !0
      }),
      Ge = new de(((ee, Me) => {
        let Pe, {
          next: Be
        } = ee;
        Je.indexOf(Be) > -1 || (47 != Be || 47 != (Pe = ee.peek(1)) && 42 != Pe) && (125 == Be || 59 == Be || -1 == Be || Me.context || ee.acceptToken(316))
      }), {
        contextual: !0
      }),
      Ve = new de(((ee, Me) => {
        91 != ee.next || Me.context || ee.acceptToken(317)
      }), {
        contextual: !0
      }),
      ye = new de(((ee, Me) => {
        let {
          next: Pe
        } = ee;
        if (43 == Pe || 45 == Pe) {
          if (ee.advance(), Pe == ee.next) {
            ee.advance();
            let Pe = !Me.context && Me.canShift(1);
            ee.acceptToken(Pe ? 1 : 2)
          }
        } else 63 == Pe && 46 == ee.peek(1) && (ee.advance(), ee.advance(), (ee.next < 48 || ee.next > 57) && ee.acceptToken(3))
      }), {
        contextual: !0
      });

    function Le(ee, Me) {
      return ee >= 65 && ee <= 90 || ee >= 97 && ee <= 122 || 95 == ee || ee >= 192 || !Me && ee >= 48 && ee <= 57
    }
    const Ce = new de(((ee, Me) => {
        if (60 != ee.next || !Me.dialectEnabled(0)) return;
        if (ee.advance(), 47 == ee.next) return;
        let Pe = 0;
        for (; Je.indexOf(ee.next) > -1;) ee.advance(), Pe++;
        if (Le(ee.next, !0)) {
          for (ee.advance(), Pe++; Le(ee.next, !1);) ee.advance(), Pe++;
          for (; Je.indexOf(ee.next) > -1;) ee.advance(), Pe++;
          if (44 == ee.next) return;
          for (let Me = 0;; Me++) {
            if (7 == Me) {
              if (!Le(ee.next, !0)) return;
              break
            }
            if (ee.next != "extends".charCodeAt(Me)) break;
            ee.advance(), Pe++
          }
        }
        ee.acceptToken(4, -Pe)
      })),
      We = (0, we.h)({
        "get set async static": we.l.modifier,
        "for while do if else switch try catch finally return throw break continue default case defer": we.l.controlKeyword,
        "in of await yield void typeof delete instanceof as satisfies": we.l.operatorKeyword,
        "let var const using function class extends": we.l.definitionKeyword,
        "import export from": we.l.moduleKeyword,
        "with debugger new": we.l.keyword,
        TemplateString: we.l.special(we.l.string),
        super: we.l.atom,
        BooleanLiteral: we.l.bool,
        this: we.l.self,
        null: we.l.null,
        Star: we.l.modifier,
        VariableName: we.l.variableName,
        "CallExpression/VariableName TaggedTemplateExpression/VariableName": we.l.function(we.l.variableName),
        VariableDefinition: we.l.definition(we.l.variableName),
        Label: we.l.labelName,
        PropertyName: we.l.propertyName,
        PrivatePropertyName: we.l.special(we.l.propertyName),
        "CallExpression/MemberExpression/PropertyName": we.l.function(we.l.propertyName),
        "FunctionDeclaration/VariableDefinition": we.l.function(we.l.definition(we.l.variableName)),
        "ClassDeclaration/VariableDefinition": we.l.definition(we.l.className),
        "NewExpression/VariableName": we.l.className,
        PropertyDefinition: we.l.definition(we.l.propertyName),
        PrivatePropertyDefinition: we.l.definition(we.l.special(we.l.propertyName)),
        UpdateOp: we.l.updateOperator,
        "LineComment Hashbang": we.l.lineComment,
        BlockComment: we.l.blockComment,
        Number: we.l.number,
        String: we.l.string,
        Escape: we.l.escape,
        ArithOp: we.l.arithmeticOperator,
        LogicOp: we.l.logicOperator,
        BitOp: we.l.bitwiseOperator,
        CompareOp: we.l.compareOperator,
        RegExp: we.l.regexp,
        Equals: we.l.definitionOperator,
        Arrow: we.l.function(we.l.punctuation),
        ": Spread": we.l.punctuation,
        "( )": we.l.paren,
        "[ ]": we.l.squareBracket,
        "{ }": we.l.brace,
        "InterpolationStart InterpolationEnd": we.l.special(we.l.brace),
        ".": we.l.derefOperator,
        ", ;": we.l.separator,
        "@": we.l.meta,
        TypeName: we.l.typeName,
        TypeDefinition: we.l.definition(we.l.typeName),
        "type enum interface implements namespace module declare": we.l.definitionKeyword,
        "abstract global Privacy readonly override": we.l.modifier,
        "is keyof unique infer asserts": we.l.operatorKeyword,
        JSXAttributeValue: we.l.attributeValue,
        JSXText: we.l.content,
        "JSXStartTag JSXStartCloseTag JSXSelfCloseEndTag JSXEndTag": we.l.angleBracket,
        "JSXIdentifier JSXNameSpacedName": we.l.tagName,
        "JSXAttribute/JSXIdentifier JSXAttribute/JSXNameSpacedName": we.l.attributeName,
        "JSXBuiltin/JSXIdentifier": we.l.standard(we.l.tagName)
      }),
      Ye = {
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
      Te = {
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
      xe = {
        __proto__: null,
        "<": 193
      },
      He = Ae.deserialize({
        version: 14,
        states: "$F|Q%TQlOOO%[QlOOO'_QpOOP(lO`OOO*zQ!0MxO'#CiO+RO#tO'#CjO+aO&jO'#CjO+oO#@ItO'#DaO.QQlO'#DgO.bQlO'#DrO%[QlO'#DzO0fQlO'#ESOOQ!0Lf'#E['#E[O1PQ`O'#EXOOQO'#Ep'#EpOOQO'#Il'#IlO1XQ`O'#GsO1dQ`O'#EoO1iQ`O'#EoO3hQ!0MxO'#JrO6[Q!0MxO'#JsO6uQ`O'#F]O6zQ,UO'#FtOOQ!0Lf'#Ff'#FfO7VO7dO'#FfO9XQMhO'#F|O9`Q`O'#F{OOQ!0Lf'#Js'#JsOOQ!0Lb'#Jr'#JrO9eQ`O'#GwOOQ['#K_'#K_O9pQ`O'#IYO9uQ!0LrO'#IZOOQ['#J`'#J`OOQ['#I_'#I_Q`QlOOQ`QlOOO9}Q!L^O'#DvO:UQlO'#EOO:]QlO'#EQO9kQ`O'#GsO:dQMhO'#CoO:rQ`O'#EnO:}Q`O'#EyO;hQMhO'#FeO;xQ`O'#GsOOQO'#K`'#K`O;}Q`O'#K`O<]Q`O'#G{O<]Q`O'#G|O<]Q`O'#HOO9kQ`O'#HRO=SQ`O'#HUO>kQ`O'#CeO>{Q`O'#HcO?TQ`O'#HiO?TQ`O'#HkO`QlO'#HmO?TQ`O'#HoO?TQ`O'#HrO?YQ`O'#HxO?_Q!0LsO'#IOO%[QlO'#IQO?jQ!0LsO'#ISO?uQ!0LsO'#IUO9uQ!0LrO'#IWO@QQ!0MxO'#CiOASQpO'#DlQOQ`OOO%[QlO'#EQOAjQ`O'#ETO:dQMhO'#EnOAuQ`O'#EnOBQQ!bO'#FeOOQ['#Cg'#CgOOQ!0Lb'#Dq'#DqOOQ!0Lb'#Jv'#JvO%[QlO'#JvOOQO'#Jy'#JyOOQO'#Ih'#IhOCQQpO'#EgOOQ!0Lb'#Ef'#EfOOQ!0Lb'#J}'#J}OC|Q!0MSO'#EgODWQpO'#EWOOQO'#Jx'#JxODlQpO'#JyOEyQpO'#EWODWQpO'#EgPFWO&2DjO'#CbPOOO)CD})CD}OOOO'#I`'#I`OFcO#tO,59UOOQ!0Lh,59U,59UOOOO'#Ia'#IaOFqO&jO,59UOGPQ!L^O'#DcOOOO'#Ic'#IcOGWO#@ItO,59{OOQ!0Lf,59{,59{OGfQlO'#IdOGyQ`O'#JtOIxQ!fO'#JtO+}QlO'#JtOJPQ`O,5:ROJgQ`O'#EpOJtQ`O'#KTOKPQ`O'#KSOKPQ`O'#KSOKXQ`O,5;^OK^Q`O'#KROOQ!0Ln,5:^,5:^OKeQlO,5:^OMcQ!0MxO,5:fONSQ`O,5:nONmQ!0LrO'#KQONtQ`O'#KPO9eQ`O'#KPO! YQ`O'#KPO! bQ`O,5;]O! gQ`O'#KPO!#lQ!fO'#JsOOQ!0Lh'#Ci'#CiO%[QlO'#ESO!$[Q!fO,5:sOOQS'#Jz'#JzOOQO-E<j-E<jO9kQ`O,5=_O!$rQ`O,5=_O!$wQlO,5;ZO!&zQMhO'#EkO!(eQ`O,5;ZO!(jQlO'#DyO!(tQpO,5;dO!(|QpO,5;dO%[QlO,5;dOOQ['#FT'#FTOOQ['#FV'#FVO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eOOQ['#FZ'#FZO!)[QlO,5;tOOQ!0Lf,5;y,5;yOOQ!0Lf,5;z,5;zOOQ!0Lf,5;|,5;|O%[QlO'#IpO!+_Q!0LrO,5<iO%[QlO,5;eO!&zQMhO,5;eO!+|QMhO,5;eO!-nQMhO'#E^O%[QlO,5;wOOQ!0Lf,5;{,5;{O!-uQ,UO'#FjO!.rQ,UO'#KXO!.^Q,UO'#KXO!.yQ,UO'#KXOOQO'#KX'#KXO!/_Q,UO,5<SOOOW,5<`,5<`O!/pQlO'#FvOOOW'#Io'#IoO7VO7dO,5<QO!/wQ,UO'#FxOOQ!0Lf,5<Q,5<QO!0hQ$IUO'#CyOOQ!0Lh'#C}'#C}O!0{O#@ItO'#DRO!1iQMjO,5<eO!1pQ`O,5<hO!3YQ(CWO'#GXO!3jQ`O'#GYO!3oQ`O'#GYO!5_Q(CWO'#G^O!6dQpO'#GbOOQO'#Gn'#GnO!,TQMhO'#GmOOQO'#Gp'#GpO!,TQMhO'#GoO!7VQ$IUO'#JlOOQ!0Lh'#Jl'#JlO!7aQ`O'#JkO!7oQ`O'#JjO!7wQ`O'#CuOOQ!0Lh'#C{'#C{O!8YQ`O'#C}OOQ!0Lh'#DV'#DVOOQ!0Lh'#DX'#DXO!8_Q`O,5<eO1SQ`O'#DZO!,TQMhO'#GPO!,TQMhO'#GRO!8gQ`O'#GTO!8lQ`O'#GUO!3oQ`O'#G[O!,TQMhO'#GaO<]Q`O'#JkO!8qQ`O'#EqO!9`Q`O,5<gOOQ!0Lb'#Cr'#CrO!9hQ`O'#ErO!:bQpO'#EsOOQ!0Lb'#KR'#KRO!:iQ!0LrO'#KaO9uQ!0LrO,5=cO`QlO,5>tOOQ['#Jh'#JhOOQ[,5>u,5>uOOQ[-E<]-E<]O!<hQ!0MxO,5:bO!:]QpO,5:`O!?RQ!0MxO,5:jO%[QlO,5:jO!AiQ!0MxO,5:lOOQO,5@z,5@zO!BYQMhO,5=_O!BhQ!0LrO'#JiO9`Q`O'#JiO!ByQ!0LrO,59ZO!CUQpO,59ZO!C^QMhO,59ZO:dQMhO,59ZO!CiQ`O,5;ZO!CqQ`O'#HbO!DVQ`O'#KdO%[QlO,5;}O!:]QpO,5<PO!D_Q`O,5=zO!DdQ`O,5=zO!DiQ`O,5=zO!DwQ`O,5=zO9uQ!0LrO,5=zO<]Q`O,5=jOOQO'#Cy'#CyO!EOQpO,5=gO!EWQMhO,5=hO!EcQ`O,5=jO!EhQ!bO,5=mO!EpQ`O'#K`O?YQ`O'#HWO9kQ`O'#HYO!EuQ`O'#HYO:dQMhO'#H[O!EzQ`O'#H[OOQ[,5=p,5=pO!FPQ`O'#H]O!FbQ`O'#CoO!FgQ`O,59PO!FqQ`O,59PO!HvQlO,59POOQ[,59P,59PO!IWQ!0LrO,59PO%[QlO,59PO!KcQlO'#HeOOQ['#Hf'#HfOOQ['#Hg'#HgO`QlO,5=}O!KyQ`O,5=}O`QlO,5>TO`QlO,5>VO!LOQ`O,5>XO`QlO,5>ZO!LTQ`O,5>^O!LYQlO,5>dOOQ[,5>j,5>jO%[QlO,5>jO9uQ!0LrO,5>lOOQ[,5>n,5>nO#!dQ`O,5>nOOQ[,5>p,5>pO#!dQ`O,5>pOOQ[,5>r,5>rO##QQpO'#D_O%[QlO'#JvO##sQpO'#JvO##}QpO'#DmO#$`QpO'#DmO#&qQlO'#DmO#&xQ`O'#JuO#'QQ`O,5:WO#'VQ`O'#EtO#'eQ`O'#KUO#'mQ`O,5;_O#'rQpO'#DmO#(PQpO'#EVOOQ!0Lf,5:o,5:oO%[QlO,5:oO#(WQ`O,5:oO?YQ`O,5;YO!CUQpO,5;YO!C^QMhO,5;YO:dQMhO,5;YO#(`Q`O,5@bO#(eQ07dO,5:sOOQO-E<f-E<fO#)kQ!0MSO,5;RODWQpO,5:rO#)uQpO,5:rODWQpO,5;RO!ByQ!0LrO,5:rOOQ!0Lb'#Ej'#EjOOQO,5;R,5;RO%[QlO,5;RO#*SQ!0LrO,5;RO#*_Q!0LrO,5;RO!CUQpO,5:rOOQO,5;X,5;XO#*mQ!0LrO,5;RPOOO'#I^'#I^P#+RO&2DjO,58|POOO,58|,58|OOOO-E<^-E<^OOQ!0Lh1G.p1G.pOOOO-E<_-E<_OOOO,59},59}O#+^Q!bO,59}OOOO-E<a-E<aOOQ!0Lf1G/g1G/gO#+cQ!fO,5?OO+}QlO,5?OOOQO,5?U,5?UO#+mQlO'#IdOOQO-E<b-E<bO#+zQ`O,5@`O#,SQ!fO,5@`O#,ZQ`O,5@nOOQ!0Lf1G/m1G/mO%[QlO,5@oO#,cQ`O'#IjOOQO-E<h-E<hO#,ZQ`O,5@nOOQ!0Lb1G0x1G0xOOQ!0Ln1G/x1G/xOOQ!0Ln1G0Y1G0YO%[QlO,5@lO#,wQ!0LrO,5@lO#-YQ!0LrO,5@lO#-aQ`O,5@kO9eQ`O,5@kO#-iQ`O,5@kO#-wQ`O'#ImO#-aQ`O,5@kOOQ!0Lb1G0w1G0wO!(tQpO,5:uO!)PQpO,5:uOOQS,5:w,5:wO#.iQdO,5:wO#.qQMhO1G2yO9kQ`O1G2yOOQ!0Lf1G0u1G0uO#/PQ!0MxO1G0uO#0UQ!0MvO,5;VOOQ!0Lh'#GW'#GWO#0rQ!0MzO'#JlO!$wQlO1G0uO#2}Q!fO'#JwO%[QlO'#JwO#3XQ`O,5:eOOQ!0Lh'#D_'#D_OOQ!0Lf1G1O1G1OO%[QlO1G1OOOQ!0Lf1G1f1G1fO#3^Q`O1G1OO#5rQ!0MxO1G1PO#5yQ!0MxO1G1PO#8aQ!0MxO1G1PO#8hQ!0MxO1G1PO#;OQ!0MxO1G1PO#=fQ!0MxO1G1PO#=mQ!0MxO1G1PO#=tQ!0MxO1G1PO#@[Q!0MxO1G1PO#@cQ!0MxO1G1PO#BpQ?MtO'#CiO#DkQ?MtO1G1`O#DrQ?MtO'#JsO#EVQ!0MxO,5?[OOQ!0Lb-E<n-E<nO#GdQ!0MxO1G1PO#HaQ!0MzO1G1POOQ!0Lf1G1P1G1PO#IdQMjO'#J|O#InQ`O,5:xO#IsQ!0MxO1G1cO#JgQ,UO,5<WO#JoQ,UO,5<XO#JwQ,UO'#FoO#K`Q`O'#FnOOQO'#KY'#KYOOQO'#In'#InO#KeQ,UO1G1nOOQ!0Lf1G1n1G1nOOOW1G1y1G1yO#KvQ?MtO'#JrO#LQQ`O,5<bO!)[QlO,5<bOOOW-E<m-E<mOOQ!0Lf1G1l1G1lO#LVQpO'#KXOOQ!0Lf,5<d,5<dO#L_QpO,5<dO#LdQMhO'#DTOOOO'#Ib'#IbO#LkO#@ItO,59mOOQ!0Lh,59m,59mO%[QlO1G2PO!8lQ`O'#IrO#LvQ`O,5<zOOQ!0Lh,5<w,5<wO!,TQMhO'#IuO#MdQMjO,5=XO!,TQMhO'#IwO#NVQMjO,5=ZO!&zQMhO,5=]OOQO1G2S1G2SO#NaQ!dO'#CrO#NtQ(CWO'#ErO$ |QpO'#GbO$!dQ!dO,5<sO$!kQ`O'#K[O9eQ`O'#K[O$!yQ`O,5<uO$#aQ!dO'#C{O!,TQMhO,5<tO$#kQ`O'#GZO$$PQ`O,5<tO$$UQ!dO'#GWO$$cQ!dO'#K]O$$mQ`O'#K]O!&zQMhO'#K]O$$rQ`O,5<xO$$wQlO'#JvO$%RQpO'#GcO#$`QpO'#GcO$%dQ`O'#GgO!3oQ`O'#GkO$%iQ!0LrO'#ItO$%tQpO,5<|OOQ!0Lp,5<|,5<|O$%{QpO'#GcO$&YQpO'#GdO$&kQpO'#GdO$&pQMjO,5=XO$'QQMjO,5=ZOOQ!0Lh,5=^,5=^O!,TQMhO,5@VO!,TQMhO,5@VO$'bQ`O'#IyO$'vQ`O,5@UO$(OQ`O,59aOOQ!0Lh,59i,59iO$(TQ`O,5@VO$)TQ$IYO,59uOOQ!0Lh'#Jp'#JpO$)vQMjO,5<kO$*iQMjO,5<mO@zQ`O,5<oOOQ!0Lh,5<p,5<pO$*sQ`O,5<vO$*xQMjO,5<{O$+YQ`O'#KPO!$wQlO1G2RO$+_Q`O1G2RO9eQ`O'#KSO9eQ`O'#EtO%[QlO'#EtO9eQ`O'#I{O$+dQ!0LrO,5@{OOQ[1G2}1G2}OOQ[1G4`1G4`OOQ!0Lf1G/|1G/|OOQ!0Lf1G/z1G/zO$-fQ!0MxO1G0UOOQ[1G2y1G2yO!&zQMhO1G2yO%[QlO1G2yO#.tQ`O1G2yO$/jQMhO'#EkOOQ!0Lb,5@T,5@TO$/wQ!0LrO,5@TOOQ[1G.u1G.uO!ByQ!0LrO1G.uO!CUQpO1G.uO!C^QMhO1G.uO$0YQ`O1G0uO$0_Q`O'#CiO$0jQ`O'#KeO$0rQ`O,5=|O$0wQ`O'#KeO$0|Q`O'#KeO$1[Q`O'#JRO$1jQ`O,5AOO$1rQ!fO1G1iOOQ!0Lf1G1k1G1kO9kQ`O1G3fO@zQ`O1G3fO$1yQ`O1G3fO$2OQ`O1G3fO!DiQ`O1G3fO9uQ!0LrO1G3fOOQ[1G3f1G3fO!EcQ`O1G3UO!&zQMhO1G3RO$2TQ`O1G3ROOQ[1G3S1G3SO!&zQMhO1G3SO$2YQ`O1G3SO$2bQpO'#HQOOQ[1G3U1G3UO!6_QpO'#I}O!EhQ!bO1G3XOOQ[1G3X1G3XOOQ[,5=r,5=rO$2jQMhO,5=tO9kQ`O,5=tO$%dQ`O,5=vO9`Q`O,5=vO!CUQpO,5=vO!C^QMhO,5=vO:dQMhO,5=vO$2xQ`O'#KcO$3TQ`O,5=wOOQ[1G.k1G.kO$3YQ!0LrO1G.kO@zQ`O1G.kO$3eQ`O1G.kO9uQ!0LrO1G.kO$5mQ!fO,5AQO$5zQ`O,5AQO9eQ`O,5AQO$6VQlO,5>PO$6^Q`O,5>POOQ[1G3i1G3iO`QlO1G3iOOQ[1G3o1G3oOOQ[1G3q1G3qO?TQ`O1G3sO$6cQlO1G3uO$:gQlO'#HtOOQ[1G3x1G3xO$:tQ`O'#HzO?YQ`O'#H|OOQ[1G4O1G4OO$:|QlO1G4OO9uQ!0LrO1G4UOOQ[1G4W1G4WOOQ!0Lb'#G_'#G_O9uQ!0LrO1G4YO9uQ!0LrO1G4[O$?TQ`O,5@bO!)[QlO,5;`O9eQ`O,5;`O?YQ`O,5:XO!)[QlO,5:XO!CUQpO,5:XO$?YQ?MtO,5:XOOQO,5;`,5;`O$?dQpO'#IeO$?zQ`O,5@aOOQ!0Lf1G/r1G/rO$@SQpO'#IkO$@^Q`O,5@pOOQ!0Lb1G0y1G0yO#$`QpO,5:XOOQO'#Ig'#IgO$@fQpO,5:qOOQ!0Ln,5:q,5:qO#(ZQ`O1G0ZOOQ!0Lf1G0Z1G0ZO%[QlO1G0ZOOQ!0Lf1G0t1G0tO?YQ`O1G0tO!CUQpO1G0tO!C^QMhO1G0tOOQ!0Lb1G5|1G5|O!ByQ!0LrO1G0^OOQO1G0m1G0mO%[QlO1G0mO$@mQ!0LrO1G0mO$@xQ!0LrO1G0mO!CUQpO1G0^ODWQpO1G0^O$AWQ!0LrO1G0mOOQO1G0^1G0^O$AlQ!0MxO1G0mPOOO-E<[-E<[POOO1G.h1G.hOOOO1G/i1G/iO$AvQ!bO,5<iO$BOQ!fO1G4jOOQO1G4p1G4pO%[QlO,5?OO$BYQ`O1G5zO$BbQ`O1G6YO$BjQ!fO1G6ZO9eQ`O,5?UO$BtQ!0MxO1G6WO%[QlO1G6WO$CUQ!0LrO1G6WO$CgQ`O1G6VO$CgQ`O1G6VO9eQ`O1G6VO$CoQ`O,5?XO9eQ`O,5?XOOQO,5?X,5?XO$DTQ`O,5?XO$+YQ`O,5?XOOQO-E<k-E<kOOQS1G0a1G0aOOQS1G0c1G0cO#.lQ`O1G0cOOQ[7+(e7+(eO!&zQMhO7+(eO%[QlO7+(eO$DcQ`O7+(eO$DnQMhO7+(eO$D|Q!0MzO,5=XO$GXQ!0MzO,5=ZO$IdQ!0MzO,5=XO$KuQ!0MzO,5=ZO$NWQ!0MzO,59uO%!]Q!0MzO,5<kO%$hQ!0MzO,5<mO%&sQ!0MzO,5<{OOQ!0Lf7+&a7+&aO%)UQ!0MxO7+&aO%)xQlO'#IfO%*VQ`O,5@cO%*_Q!fO,5@cOOQ!0Lf1G0P1G0PO%*iQ`O7+&jOOQ!0Lf7+&j7+&jO%*nQ?MtO,5:fO%[QlO7+&zO%*xQ?MtO,5:bO%+VQ?MtO,5:jO%+aQ?MtO,5:lO%+kQMhO'#IiO%+uQ`O,5@hOOQ!0Lh1G0d1G0dOOQO1G1r1G1rOOQO1G1s1G1sO%+}Q!jO,5<ZO!)[QlO,5<YOOQO-E<l-E<lOOQ!0Lf7+'Y7+'YOOOW7+'e7+'eOOOW1G1|1G1|O%,YQ`O1G1|OOQ!0Lf1G2O1G2OOOOO,59o,59oO%,_Q!dO,59oOOOO-E<`-E<`OOQ!0Lh1G/X1G/XO%,fQ!0MxO7+'kOOQ!0Lh,5?^,5?^O%-YQMhO1G2fP%-aQ`O'#IrPOQ!0Lh-E<p-E<pO%-}QMjO,5?aOOQ!0Lh-E<s-E<sO%.pQMjO,5?cOOQ!0Lh-E<u-E<uO%.zQ!dO1G2wO%/RQ!dO'#CrO%/iQMhO'#KSO$$wQlO'#JvOOQ!0Lh1G2_1G2_O%/sQ`O'#IqO%0[Q`O,5@vO%0[Q`O,5@vO%0dQ`O,5@vO%0oQ`O,5@vOOQO1G2a1G2aO%0}QMjO1G2`O$+YQ`O'#K[O!,TQMhO1G2`O%1_Q(CWO'#IsO%1lQ`O,5@wO!&zQMhO,5@wO%1tQ!dO,5@wOOQ!0Lh1G2d1G2dO%4UQ!fO'#CiO%4`Q`O,5=POOQ!0Lb,5<},5<}O%4hQpO,5<}OOQ!0Lb,5=O,5=OOCwQ`O,5<}O%4sQpO,5<}OOQ!0Lb,5=R,5=RO$+YQ`O,5=VOOQO,5?`,5?`OOQO-E<r-E<rOOQ!0Lp1G2h1G2hO#$`QpO,5<}O$$wQlO,5=PO%5RQ`O,5=OO%5^QpO,5=OO!,TQMhO'#IuO%6WQMjO1G2sO!,TQMhO'#IwO%6yQMjO1G2uO%7TQMjO1G5qO%7_QMjO1G5qOOQO,5?e,5?eOOQO-E<w-E<wOOQO1G.{1G.{O!,TQMhO1G5qO!,TQMhO1G5qO!:]QpO,59wO%[QlO,59wOOQ!0Lh,5<j,5<jO%7lQ`O1G2ZO!,TQMhO1G2bO%7qQ!0MxO7+'mOOQ!0Lf7+'m7+'mO!$wQlO7+'mO%8eQ`O,5;`OOQ!0Lb,5?g,5?gOOQ!0Lb-E<y-E<yO%8jQ!dO'#K^O#(ZQ`O7+(eO4UQ!fO7+(eO$DfQ`O7+(eO%8tQ!0MvO'#CiO%9XQ!0MvO,5=SO%9lQ`O,5=SO%9tQ`O,5=SOOQ!0Lb1G5o1G5oOOQ[7+$a7+$aO!ByQ!0LrO7+$aO!CUQpO7+$aO!$wQlO7+&aO%9yQ`O'#JQO%:bQ`O,5APOOQO1G3h1G3hO9kQ`O,5APO%:bQ`O,5APO%:jQ`O,5APOOQO,5?m,5?mOOQO-E=P-E=POOQ!0Lf7+'T7+'TO%:oQ`O7+)QO9uQ!0LrO7+)QO9kQ`O7+)QO@zQ`O7+)QO%:tQ`O7+)QOOQ[7+)Q7+)QOOQ[7+(p7+(pO%:yQ!0MvO7+(mO!&zQMhO7+(mO!E^Q`O7+(nOOQ[7+(n7+(nO!&zQMhO7+(nO%;TQ`O'#KbO%;`Q`O,5=lOOQO,5?i,5?iOOQO-E<{-E<{OOQ[7+(s7+(sO%<rQpO'#HZOOQ[1G3`1G3`O!&zQMhO1G3`O%[QlO1G3`O%<yQ`O1G3`O%=UQMhO1G3`O9uQ!0LrO1G3bO$%dQ`O1G3bO9`Q`O1G3bO!CUQpO1G3bO!C^QMhO1G3bO%=dQ`O'#JPO%=xQ`O,5@}O%>QQpO,5@}OOQ!0Lb1G3c1G3cOOQ[7+$V7+$VO@zQ`O7+$VO9uQ!0LrO7+$VO%>]Q`O7+$VO%[QlO1G6lO%[QlO1G6mO%>bQ!0LrO1G6lO%>lQlO1G3kO%>sQ`O1G3kO%>xQlO1G3kOOQ[7+)T7+)TO9uQ!0LrO7+)_O`QlO7+)aOOQ['#Kh'#KhOOQ['#JS'#JSO%?PQlO,5>`OOQ[,5>`,5>`O%[QlO'#HuO%?^Q`O'#HwOOQ[,5>f,5>fO9eQ`O,5>fOOQ[,5>h,5>hOOQ[7+)j7+)jOOQ[7+)p7+)pOOQ[7+)t7+)tOOQ[7+)v7+)vO%?cQpO1G5|O%?}Q?MtO1G0zO%@XQ`O1G0zOOQO1G/s1G/sO%@dQ?MtO1G/sO?YQ`O1G/sO!)[QlO'#DmOOQO,5?P,5?POOQO-E<c-E<cOOQO,5?V,5?VOOQO-E<i-E<iO!CUQpO1G/sOOQO-E<e-E<eOOQ!0Ln1G0]1G0]OOQ!0Lf7+%u7+%uO#(ZQ`O7+%uOOQ!0Lf7+&`7+&`O?YQ`O7+&`O!CUQpO7+&`OOQO7+%x7+%xO$AlQ!0MxO7+&XOOQO7+&X7+&XO%[QlO7+&XO%@nQ!0LrO7+&XO!ByQ!0LrO7+%xO!CUQpO7+%xO%@yQ!0LrO7+&XO%AXQ!0MxO7++rO%[QlO7++rO%AiQ`O7++qO%AiQ`O7++qOOQO1G4s1G4sO9eQ`O1G4sO%AqQ`O1G4sOOQS7+%}7+%}O#(ZQ`O<<LPO4UQ!fO<<LPO%BPQ`O<<LPOOQ[<<LP<<LPO!&zQMhO<<LPO%[QlO<<LPO%BXQ`O<<LPO%BdQ!0MzO,5?aO%DoQ!0MzO,5?cO%FzQ!0MzO1G2`O%I]Q!0MzO1G2sO%KhQ!0MzO1G2uO%MsQ!fO,5?QO%[QlO,5?QOOQO-E<d-E<dO%M}Q`O1G5}OOQ!0Lf<<JU<<JUO%NVQ?MtO1G0uO&!^Q?MtO1G1PO&!eQ?MtO1G1PO&$fQ?MtO1G1PO&$mQ?MtO1G1PO&&nQ?MtO1G1PO&(oQ?MtO1G1PO&(vQ?MtO1G1PO&(}Q?MtO1G1PO&+OQ?MtO1G1PO&+VQ?MtO1G1PO&+^Q!0MxO<<JfO&-UQ?MtO1G1PO&.RQ?MvO1G1PO&/UQ?MvO'#JlO&1[Q?MtO1G1cO&1iQ?MtO1G0UO&1sQMjO,5?TOOQO-E<g-E<gO!)[QlO'#FqOOQO'#KZ'#KZOOQO1G1u1G1uO&1}Q`O1G1tO&2SQ?MtO,5?[OOOW7+'h7+'hOOOO1G/Z1G/ZO&2^Q!dO1G4xOOQ!0Lh7+(Q7+(QP!&zQMhO,5?^O!,TQMhO7+(cO&2eQ`O,5?]O9eQ`O,5?]O$+YQ`O,5?]OOQO-E<o-E<oO&2sQ`O1G6bO&2sQ`O1G6bO&2{Q`O1G6bO&3WQMjO7+'zO&3hQ!dO,5?_O&3rQ`O,5?_O!&zQMhO,5?_OOQO-E<q-E<qO&3wQ!dO1G6cO&4RQ`O1G6cO&4ZQ`O1G2kO!&zQMhO1G2kOOQ!0Lb1G2i1G2iOOQ!0Lb1G2j1G2jO%4hQpO1G2iO!CUQpO1G2iOCwQ`O1G2iOOQ!0Lb1G2q1G2qO&4`QpO1G2iO&4nQ`O1G2kO$+YQ`O1G2jOCwQ`O1G2jO$$wQlO1G2kO&4vQ`O1G2jO&5jQMjO,5?aOOQ!0Lh-E<t-E<tO&6]QMjO,5?cOOQ!0Lh-E<v-E<vO!,TQMhO7++]O&6gQMjO7++]O&6qQMjO7++]OOQ!0Lh1G/c1G/cO&7OQ`O1G/cOOQ!0Lh7+'u7+'uO&7TQMjO7+'|O&7eQ!0MxO<<KXOOQ!0Lf<<KX<<KXO&8XQ`O1G0zO!&zQMhO'#IzO&8^Q`O,5@xO&:`Q!fO<<LPO!&zQMhO1G2nO&:gQ!0LrO1G2nOOQ[<<G{<<G{O!ByQ!0LrO<<G{O&:xQ!0MxO<<I{OOQ!0Lf<<I{<<I{OOQO,5?l,5?lO&;lQ`O,5?lO&;qQ`O,5?lOOQO-E=O-E=OO&<PQ`O1G6kO&<PQ`O1G6kO9kQ`O1G6kO@zQ`O<<LlOOQ[<<Ll<<LlO&<XQ`O<<LlO9uQ!0LrO<<LlO9kQ`O<<LlOOQ[<<LX<<LXO%:yQ!0MvO<<LXOOQ[<<LY<<LYO!E^Q`O<<LYO&<^QpO'#I|O&<iQ`O,5@|O!)[QlO,5@|OOQ[1G3W1G3WOOQO'#JO'#JOO9uQ!0LrO'#JOO&<qQpO,5=uOOQ[,5=u,5=uO&<xQpO'#EgO&=PQpO'#GeO&=UQ`O7+(zO&=ZQ`O7+(zOOQ[7+(z7+(zO!&zQMhO7+(zO%[QlO7+(zO&=cQ`O7+(zOOQ[7+(|7+(|O9uQ!0LrO7+(|O$%dQ`O7+(|O9`Q`O7+(|O!CUQpO7+(|O&=nQ`O,5?kOOQO-E<}-E<}OOQO'#H^'#H^O&=yQ`O1G6iO9uQ!0LrO<<GqOOQ[<<Gq<<GqO@zQ`O<<GqO&>RQ`O7+,WO&>WQ`O7+,XO%[QlO7+,WO%[QlO7+,XOOQ[7+)V7+)VO&>]Q`O7+)VO&>bQlO7+)VO&>iQ`O7+)VOOQ[<<Ly<<LyOOQ[<<L{<<L{OOQ[-E=Q-E=QOOQ[1G3z1G3zO&>nQ`O,5>aOOQ[,5>c,5>cO&>sQ`O1G4QO9eQ`O7+&fO!)[QlO7+&fOOQO7+%_7+%_O&>xQ?MtO1G6ZO?YQ`O7+%_OOQ!0Lf<<Ia<<IaOOQ!0Lf<<Iz<<IzO?YQ`O<<IzOOQO<<Is<<IsO$AlQ!0MxO<<IsO%[QlO<<IsOOQO<<Id<<IdO!ByQ!0LrO<<IdO&?SQ!0LrO<<IsO&?_Q!0MxO<= ^O&?oQ`O<= ]OOQO7+*_7+*_O9eQ`O7+*_OOQ[ANAkANAkO&?wQ!fOANAkO!&zQMhOANAkO#(ZQ`OANAkO4UQ!fOANAkO&@OQ`OANAkO%[QlOANAkO&@WQ!0MzO7+'zO&BiQ!0MzO,5?aO&DtQ!0MzO,5?cO&GPQ!0MzO7+'|O&IbQ!fO1G4lO&IlQ?MtO7+&aO&KpQ?MvO,5=XO&MwQ?MvO,5=ZO&NXQ?MvO,5=XO&NiQ?MvO,5=ZO&NyQ?MvO,59uO'#PQ?MvO,5<kO'%SQ?MvO,5<mO''hQ?MvO,5<{O')^Q?MtO7+'kO')kQ?MtO7+'mO')xQ`O,5<]OOQO7+'`7+'`OOQ!0Lh7+*d7+*dO')}QMjO<<K}OOQO1G4w1G4wO'*UQ`O1G4wO'*aQ`O1G4wO'*oQ`O7++|O'*oQ`O7++|O!&zQMhO1G4yO'*wQ!dO1G4yO'+RQ`O7++}O'+ZQ`O7+(VO'+fQ!dO7+(VOOQ!0Lb7+(T7+(TOOQ!0Lb7+(U7+(UO!CUQpO7+(TOCwQ`O7+(TO'+pQ`O7+(VO!&zQMhO7+(VO$+YQ`O7+(UO'+uQ`O7+(VOCwQ`O7+(UO'+}QMjO<<NwO!,TQMhO<<NwOOQ!0Lh7+$}7+$}O',XQ!dO,5?fOOQO-E<x-E<xO',cQ!0MvO7+(YO!&zQMhO7+(YOOQ[AN=gAN=gO9kQ`O1G5WOOQO1G5W1G5WO',sQ`O1G5WO',xQ`O7+,VO',xQ`O7+,VO9uQ!0LrOANBWO@zQ`OANBWOOQ[ANBWANBWO'-QQ`OANBWOOQ[ANAsANAsOOQ[ANAtANAtO'-VQ`O,5?hOOQO-E<z-E<zO'-bQ?MtO1G6hOOQO,5?j,5?jOOQO-E<|-E<|OOQ[1G3a1G3aO'-lQ`O,5=POOQ[<<Lf<<LfO!&zQMhO<<LfO&=UQ`O<<LfO'-qQ`O<<LfO%[QlO<<LfOOQ[<<Lh<<LhO9uQ!0LrO<<LhO$%dQ`O<<LhO9`Q`O<<LhO'-yQpO1G5VO'.UQ`O7+,TOOQ[AN=]AN=]O9uQ!0LrOAN=]OOQ[<= r<= rOOQ[<= s<= sO'.^Q`O<= rO'.cQ`O<= sOOQ[<<Lq<<LqO'.hQ`O<<LqO'.mQlO<<LqOOQ[1G3{1G3{O?YQ`O7+)lO'.tQ`O<<JQO'/PQ?MtO<<JQOOQO<<Hy<<HyOOQ!0LfAN?fAN?fOOQOAN?_AN?_O$AlQ!0MxOAN?_OOQOAN?OAN?OO%[QlOAN?_OOQO<<My<<MyOOQ[G27VG27VO!&zQMhOG27VO#(ZQ`OG27VO'/ZQ!fOG27VO4UQ!fOG27VO'/bQ`OG27VO'/jQ?MtO<<JfO'/wQ?MvO1G2`O'1mQ?MvO,5?aO'3pQ?MvO,5?cO'5sQ?MvO1G2sO'7vQ?MvO1G2uO'9yQ?MtO<<KXO':WQ?MtO<<I{OOQO1G1w1G1wO!,TQMhOANAiOOQO7+*c7+*cO':eQ`O7+*cO':pQ`O<= hO':xQ!dO7+*eOOQ!0Lb<<Kq<<KqO$+YQ`O<<KqOCwQ`O<<KqO';SQ`O<<KqO!&zQMhO<<KqOOQ!0Lb<<Ko<<KoO!CUQpO<<KoO';_Q!dO<<KqOOQ!0Lb<<Kp<<KpO';iQ`O<<KqO!&zQMhO<<KqO$+YQ`O<<KpO';nQMjOANDcO';xQ!0MvO<<KtOOQO7+*r7+*rO9kQ`O7+*rO'<YQ`O<= qOOQ[G27rG27rO9uQ!0LrOG27rO@zQ`OG27rO!)[QlO1G5SO'<bQ`O7+,SO'<jQ`O1G2kO&=UQ`OANBQOOQ[ANBQANBQO!&zQMhOANBQO'<oQ`OANBQOOQ[ANBSANBSO9uQ!0LrOANBSO$%dQ`OANBSOOQO'#H_'#H_OOQO7+*q7+*qOOQ[G22wG22wOOQ[ANE^ANE^OOQ[ANE_ANE_OOQ[ANB]ANB]O'<wQ`OANB]OOQ[<<MW<<MWO!)[QlOAN?lOOQOG24yG24yO$AlQ!0MxOG24yO#(ZQ`OLD,qOOQ[LD,qLD,qO!&zQMhOLD,qO'<|Q!fOLD,qO'=TQ?MvO7+'zO'>yQ?MvO,5?aO'@|Q?MvO,5?cO'CPQ?MvO7+'|O'DuQMjOG27TOOQO<<M}<<M}OOQ!0LbANA]ANA]O$+YQ`OANA]OCwQ`OANA]O'EVQ!dOANA]OOQ!0LbANAZANAZO'E^Q`OANA]O!&zQMhOANA]O'EiQ!dOANA]OOQ!0LbANA[ANA[OOQO<<N^<<N^OOQ[LD-^LD-^O9uQ!0LrOLD-^O'EsQ?MtO7+*nOOQO'#Gf'#GfOOQ[G27lG27lO&=UQ`OG27lO!&zQMhOG27lOOQ[G27nG27nO9uQ!0LrOG27nOOQ[G27wG27wO'E}Q?MtOG25WOOQOLD*eLD*eOOQ[!$(!]!$(!]O#(ZQ`O!$(!]O!&zQMhO!$(!]O'FXQ!0MzOG27TOOQ!0LbG26wG26wO$+YQ`OG26wO'HjQ`OG26wOCwQ`OG26wO'HuQ!dOG26wO!&zQMhOG26wOOQ[!$(!x!$(!xOOQ[LD-WLD-WO&=UQ`OLD-WOOQ[LD-YLD-YOOQ[!)9Ew!)9EwO#(ZQ`O!)9EwOOQ!0LbLD,cLD,cO$+YQ`OLD,cOCwQ`OLD,cO'H|Q`OLD,cO'IXQ!dOLD,cOOQ[!$(!r!$(!rOOQ[!.K;c!.K;cO'I`Q?MvOG27TOOQ!0Lb!$( }!$( }O$+YQ`O!$( }OCwQ`O!$( }O'KUQ`O!$( }OOQ!0Lb!)9Ei!)9EiO$+YQ`O!)9EiOCwQ`O!)9EiOOQ!0Lb!.K;T!.K;TO$+YQ`O!.K;TOOQ!0Lb!4/0o!4/0oO!)[QlO'#DzO1PQ`O'#EXO'KaQ!fO'#JrO'KhQ!L^O'#DvO'KoQlO'#EOO'KvQ!fO'#CiO'N^Q!fO'#CiO!)[QlO'#EQO'NnQlO,5;ZO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO'#IpO(!qQ`O,5<iO!)[QlO,5;eO(!yQMhO,5;eO($dQMhO,5;eO!)[QlO,5;wO!&zQMhO'#GmO(!yQMhO'#GmO!&zQMhO'#GoO(!yQMhO'#GoO1SQ`O'#DZO1SQ`O'#DZO!&zQMhO'#GPO(!yQMhO'#GPO!&zQMhO'#GRO(!yQMhO'#GRO!&zQMhO'#GaO(!yQMhO'#GaO!)[QlO,5:jO($kQpO'#D_O($uQpO'#JvO!)[QlO,5@oO'NnQlO1G0uO(%PQ?MtO'#CiO!)[QlO1G2PO!&zQMhO'#IuO(!yQMhO'#IuO!&zQMhO'#IwO(!yQMhO'#IwO(%ZQ!dO'#CrO!&zQMhO,5<tO(!yQMhO,5<tO'NnQlO1G2RO!)[QlO7+&zO!&zQMhO1G2`O(!yQMhO1G2`O!&zQMhO'#IuO(!yQMhO'#IuO!&zQMhO'#IwO(!yQMhO'#IwO!&zQMhO1G2bO(!yQMhO1G2bO'NnQlO7+'mO'NnQlO7+&aO!&zQMhOANAiO(!yQMhOANAiO(%nQ`O'#EoO(%sQ`O'#EoO(%{Q`O'#F]O(&QQ`O'#EyO(&VQ`O'#KTO(&bQ`O'#KRO(&mQ`O,5;ZO(&rQMjO,5<eO(&yQ`O'#GYO('OQ`O'#GYO('TQ`O,5<eO(']Q`O,5<gO('eQ`O,5;ZO('mQ?MtO1G1`O('tQ`O,5<tO('yQ`O,5<tO((OQ`O,5<vO((TQ`O,5<vO((YQ`O1G2RO((_Q`O1G0uO((dQMjO<<K}O((kQMjO<<K}O((rQMhO'#F|O9`Q`O'#F{OAuQ`O'#EnO!)[QlO,5;tO!3oQ`O'#GYO!3oQ`O'#GYO!3oQ`O'#G[O!3oQ`O'#G[O!,TQMhO7+(cO!,TQMhO7+(cO%.zQ!dO1G2wO%.zQ!dO1G2wO!&zQMhO,5=]O!&zQMhO,5=]",
        stateData: "()x~O'|OS'}OSTOS(ORQ~OPYOQYOSfOY!VOaqOdzOeyOl!POpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_XO!iuO!lZO!oYO!pYO!qYO!svO!uwO!xxO!|]O$W|O$niO%h}O%j!QO%l!OO%m!OO%n!OO%q!RO%s!SO%v!TO%w!TO%y!UO&W!WO&^!XO&`!YO&b!ZO&d![O&g!]O&m!^O&s!_O&u!`O&w!aO&y!bO&{!cO(TSO(VTO(YUO(aVO(o[O~OWtO~P`OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(T!dO(VTO(YUO(aVO(o[O~Oa!wOs!nO!S!oO!b!yO!c!vO!d!vO!|<VO#T!pO#U!pO#V!xO#W!pO#X!pO#[!zO#]!zO(U!lO(VTO(YUO(e!mO(o!sO~O(O!{O~OP]XR]X[]Xa]Xj]Xr]X!Q]X!S]X!]]X!l]X!p]X#R]X#S]X#`]X#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X'z]X(a]X(r]X(y]X(z]X~O!g%RX~P(qO_!}O(V#PO(W!}O(X#PO~O_#QO(X#PO(Y#PO(Z#QO~Ox#SO!U#TO(b#TO(c#VO~OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(T<ZO(VTO(YUO(aVO(o[O~O![#ZO!]#WO!Y(hP!Y(vP~P+}O!^#cO~P`OPYOQYOSfOd!jOe!iOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(VTO(YUO(aVO(o[O~Op#mO![#iO!|]O#i#lO#j#iO(T<[O!k(sP~P.iO!l#oO(T#nO~O!x#sO!|]O%h#tO~O#k#uO~O!g#vO#k#uO~OP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!]$_O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO#z$WO#{$XO(aVO(r$YO(y#|O(z#}O~Oa(fX'z(fX'w(fX!k(fX!Y(fX!_(fX%i(fX!g(fX~P1qO#S$dO#`$eO$Q$eOP(gXR(gX[(gXj(gXr(gX!Q(gX!S(gX!](gX!l(gX!p(gX#R(gX#n(gX#o(gX#p(gX#q(gX#r(gX#s(gX#t(gX#u(gX#v(gX#x(gX#z(gX#{(gX(a(gX(r(gX(y(gX(z(gX!_(gX%i(gX~Oa(gX'z(gX'w(gX!Y(gX!k(gXv(gX!g(gX~P4UO#`$eO~O$]$hO$_$gO$f$mO~OSfO!_$nO$i$oO$k$qO~Oh%VOj%dOk%dOp%WOr%XOs$tOt$tOz%YO|%ZO!O%]O!S${O!_$|O!i%bO!l$xO#j%cO$W%`O$t%^O$v%_O$y%aO(T$sO(VTO(YUO(a$uO(y$}O(z%POg(^P~Ol%[O~P7eO!l%eO~O!S%hO!_%iO(T%gO~O!g%mO~Oa%nO'z%nO~O!Q%rO~P%[O(U!lO~P%[O%n%vO~P%[Oh%VO!l%eO(T%gO(U!lO~Oe%}O!l%eO(T%gO~Oj$RO~O!_&PO(T%gO(U!lO(VTO(YUO`)WP~O!Q&SO!l&RO%j&VO&T&WO~P;SO!x#sO~O%s&YO!S)SX!_)SX(T)SX~O(T&ZO~Ol!PO!u&`O%j!QO%l!OO%m!OO%n!OO%q!RO%s!SO%v!TO%w!TO~Od&eOe&dO!x&bO%h&cO%{&aO~P<bOd&hOeyOl!PO!_&gO!u&`O!xxO!|]O%h}O%l!OO%m!OO%n!OO%q!RO%s!SO%v!TO%w!TO%y!UO~Ob&kO#`&nO%j&iO(U!lO~P=gO!l&oO!u&sO~O!l#oO~O!_XO~Oa%nO'x&{O'z%nO~Oa%nO'x'OO'z%nO~Oa%nO'x'QO'z%nO~O'w]X!Y]Xv]X!k]X&[]X!_]X%i]X!g]X~P(qO!b'_O!c'WO!d'WO(U!lO(VTO(YUO~Os'UO!S'TO!['XO(e'SO!^(iP!^(xP~P@nOn'bO!_'`O(T%gO~Oe'gO!l%eO(T%gO~O!Q&SO!l&RO~Os!nO!S!oO!|<VO#T!pO#U!pO#W!pO#X!pO(U!lO(VTO(YUO(e!mO(o!sO~O!b'mO!c'lO!d'lO#V!pO#['nO#]'nO~PBYOa%nOh%VO!g#vO!l%eO'z%nO(r'pO~O!p'tO#`'rO~PChOs!nO!S!oO(VTO(YUO(e!mO(o!sO~O!_XOs(mX!S(mX!b(mX!c(mX!d(mX!|(mX#T(mX#U(mX#V(mX#W(mX#X(mX#[(mX#](mX(U(mX(V(mX(Y(mX(e(mX(o(mX~O!c'lO!d'lO(U!lO~PDWO(P'xO(Q'xO(R'zO~O_!}O(V'|O(W!}O(X'|O~O_#QO(X'|O(Y'|O(Z#QO~Ov(OO~P%[Ox#SO!U#TO(b#TO(c(RO~O![(TO!Y'WX!Y'^X!]'WX!]'^X~P+}O!](VO!Y(hX~OP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!](VO!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO#z$WO#{$XO(aVO(r$YO(y#|O(z#}O~O!Y(hX~PHRO!Y([O~O!Y(uX!](uX!g(uX!k(uX(r(uX~O#`(uX#k#dX!^(uX~PJUO#`(]O!Y(wX!](wX~O!](^O!Y(vX~O!Y(aO~O#`$eO~PJUO!^(bO~P`OR#zO!Q#yO!S#{O!l#xO(aVOP!na[!naj!nar!na!]!na!p!na#R!na#n!na#o!na#p!na#q!na#r!na#s!na#t!na#u!na#v!na#x!na#z!na#{!na(r!na(y!na(z!na~Oa!na'z!na'w!na!Y!na!k!nav!na!_!na%i!na!g!na~PKlO!k(cO~O!g#vO#`(dO(r'pO!](tXa(tX'z(tX~O!k(tX~PNXO!S%hO!_%iO!|]O#i(iO#j(hO(T%gO~O!](jO!k(sX~O!k(lO~O!S%hO!_%iO#j(hO(T%gO~OP(gXR(gX[(gXj(gXr(gX!Q(gX!S(gX!](gX!l(gX!p(gX#R(gX#n(gX#o(gX#p(gX#q(gX#r(gX#s(gX#t(gX#u(gX#v(gX#x(gX#z(gX#{(gX(a(gX(r(gX(y(gX(z(gX~O!g#vO!k(gX~P! uOR(nO!Q(mO!l#xO#S$dO!|!{a!S!{a~O!x!{a%h!{a!_!{a#i!{a#j!{a(T!{a~P!#vO!x(rO~OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_XO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(T!dO(VTO(YUO(aVO(o[O~Oh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O<sO!S${O!_$|O!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(T(vO(VTO(YUO(a$uO(y$}O(z%PO~O#k(xO~O![(zO!k(kP~P%[O(e(|O(o[O~O!S)OO!l#xO(e(|O(o[O~OP<UOQ<UOSfOd>ROe!iOpkOr<UOskOtkOzkO|<UO!O<UO!SWO!WkO!XkO!_!eO!i<XO!lZO!o<UO!p<UO!q<UO!s<YO!u<]O!x!hO$W!kO$n>PO(T)]O(VTO(YUO(aVO(o[O~O!]$_Oa$qa'z$qa'w$qa!k$qa!Y$qa!_$qa%i$qa!g$qa~Ol)dO~P!&zOh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O%]O!S${O!_$|O!i%bO!l$xO#j%cO$W%`O$t%^O$v%_O$y%aO(T(vO(VTO(YUO(a$uO(y$}O(z%PO~Og(pP~P!,TO!Q)iO!g)hO!_$^X$Z$^X$]$^X$_$^X$f$^X~O!g)hO!_({X$Z({X$]({X$_({X$f({X~O!Q)iO~P!.^O!Q)iO!_({X$Z({X$]({X$_({X$f({X~O!_)kO$Z)oO$])jO$_)jO$f)pO~O![)sO~P!)[O$]$hO$_$gO$f)wO~On$zX!Q$zX#S$zX'y$zX(y$zX(z$zX~OgmXg$zXnmX!]mX#`mX~P!0SOx)yO(b)zO(c)|O~On*VO!Q*OO'y*PO(y$}O(z%PO~Og)}O~P!1WOg*WO~Oh%VOr%XOs$tOt$tOz%YO|%ZO!O<sO!S*YO!_*ZO!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(VTO(YUO(a$uO(y$}O(z%PO~Op*`O![*^O(T*XO!k)OP~P!1uO#k*aO~O!l*bO~Oh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O<sO!S${O!_$|O!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(T*dO(VTO(YUO(a$uO(y$}O(z%PO~O![*gO!Y)PP~P!3tOr*sOs!nO!S*iO!b*qO!c*kO!d*kO!l*bO#[*rO%`*mO(U!lO(VTO(YUO(e!mO~O!^*pO~P!5iO#S$dOn(`X!Q(`X'y(`X(y(`X(z(`X!](`X#`(`X~Og(`X$O(`X~P!6kOn*xO#`*wOg(_X!](_X~O!]*yOg(^X~Oj%dOk%dOl%dO(T&ZOg(^P~Os*|O~Og)}O(T&ZO~O!l+SO~O(T(vO~Op+WO!S%hO![#iO!_%iO!|]O#i#lO#j#iO(T%gO!k(sP~O!g#vO#k+XO~O!S%hO![+ZO!](^O!_%iO(T%gO!Y(vP~Os'[O!S+]O![+[O(VTO(YUO(e(|O~O!^(xP~P!9|O!]+^Oa)TX'z)TX~OP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO#z$WO#{$XO(aVO(r$YO(y#|O(z#}O~Oa!ja!]!ja'z!ja'w!ja!Y!ja!k!jav!ja!_!ja%i!ja!g!ja~P!:tOR#zO!Q#yO!S#{O!l#xO(aVOP!ra[!raj!rar!ra!]!ra!p!ra#R!ra#n!ra#o!ra#p!ra#q!ra#r!ra#s!ra#t!ra#u!ra#v!ra#x!ra#z!ra#{!ra(r!ra(y!ra(z!ra~Oa!ra'z!ra'w!ra!Y!ra!k!rav!ra!_!ra%i!ra!g!ra~P!=[OR#zO!Q#yO!S#{O!l#xO(aVOP!ta[!taj!tar!ta!]!ta!p!ta#R!ta#n!ta#o!ta#p!ta#q!ta#r!ta#s!ta#t!ta#u!ta#v!ta#x!ta#z!ta#{!ta(r!ta(y!ta(z!ta~Oa!ta'z!ta'w!ta!Y!ta!k!tav!ta!_!ta%i!ta!g!ta~P!?rOh%VOn+gO!_'`O%i+fO~O!g+iOa(]X!_(]X'z(]X!](]X~Oa%nO!_XO'z%nO~Oh%VO!l%eO~Oh%VO!l%eO(T%gO~O!g#vO#k(xO~Ob+tO%j+uO(T+qO(VTO(YUO!^)XP~O!]+vO`)WX~O[+zO~O`+{O~O!_&PO(T%gO(U!lO`)WP~O%j,OO~P;SOh%VO#`,SO~Oh%VOn,VO!_$|O~O!_,XO~O!Q,ZO!_XO~O%n%vO~O!x,`O~Oe,eO~Ob,fO(T#nO(VTO(YUO!^)VP~Oe%}O~O%j!QO(T&ZO~P=gO[,kO`,jO~OPYOQYOSfOdzOeyOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!iuO!lZO!oYO!pYO!qYO!svO!xxO!|]O$niO%h}O(VTO(YUO(aVO(o[O~O!_!eO!u!gO$W!kO(T!dO~P!FyO`,jOa%nO'z%nO~OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!x!hO$W!kO$niO(T!dO(VTO(YUO(aVO(o[O~Oa,pOl!OO!uwO%l!OO%m!OO%n!OO~P!IcO!l&oO~O&^,vO~O!_,xO~O&o,zO&q,{OP&laQ&laS&laY&laa&lad&lae&lal&lap&lar&las&lat&laz&la|&la!O&la!S&la!W&la!X&la!_&la!i&la!l&la!o&la!p&la!q&la!s&la!u&la!x&la!|&la$W&la$n&la%h&la%j&la%l&la%m&la%n&la%q&la%s&la%v&la%w&la%y&la&W&la&^&la&`&la&b&la&d&la&g&la&m&la&s&la&u&la&w&la&y&la&{&la'w&la(T&la(V&la(Y&la(a&la(o&la!^&la&e&lab&la&j&la~O(T-QO~Oh!eX!]!RX!^!RX!g!RX!g!eX!l!eX#`!RX~O!]!eX!^!eX~P#!iO!g-VO#`-UOh(jX!]#hX!^#hX!g(jX!l(jX~O!](jX!^(jX~P##[Oh%VO!g-XO!l%eO!]!aX!^!aX~Os!nO!S!oO(VTO(YUO(e!mO~OP<UOQ<UOSfOd>ROe!iOpkOr<UOskOtkOzkO|<UO!O<UO!SWO!WkO!XkO!_!eO!i<XO!lZO!o<UO!p<UO!q<UO!s<YO!u<]O!x!hO$W!kO$n>PO(VTO(YUO(aVO(o[O~O(T=QO~P#$qO!]-]O!^(iX~O!^-_O~O!g-VO#`-UO!]#hX!^#hX~O!]-`O!^(xX~O!^-bO~O!c-cO!d-cO(U!lO~P#$`O!^-fO~P'_On-iO!_'`O~O!Y-nO~Os!{a!b!{a!c!{a!d!{a#T!{a#U!{a#V!{a#W!{a#X!{a#[!{a#]!{a(U!{a(V!{a(Y!{a(e!{a(o!{a~P!#vO!p-sO#`-qO~PChO!c-uO!d-uO(U!lO~PDWOa%nO#`-qO'z%nO~Oa%nO!g#vO#`-qO'z%nO~Oa%nO!g#vO!p-sO#`-qO'z%nO(r'pO~O(P'xO(Q'xO(R-zO~Ov-{O~O!Y'Wa!]'Wa~P!:tO![.PO!Y'WX!]'WX~P%[O!](VO!Y(ha~O!Y(ha~PHRO!](^O!Y(va~O!S%hO![.TO!_%iO(T%gO!Y'^X!]'^X~O#`.VO!](ta!k(taa(ta'z(ta~O!g#vO~P#,wO!](jO!k(sa~O!S%hO!_%iO#j.ZO(T%gO~Op.`O!S%hO![.]O!_%iO!|]O#i._O#j.]O(T%gO!]'aX!k'aX~OR.dO!l#xO~Oh%VOn.gO!_'`O%i.fO~Oa#ci!]#ci'z#ci'w#ci!Y#ci!k#civ#ci!_#ci%i#ci!g#ci~P!:tOn>]O!Q*OO'y*PO(y$}O(z%PO~O#k#_aa#_a#`#_a'z#_a!]#_a!k#_a!_#_a!Y#_a~P#/sO#k(`XP(`XR(`X[(`Xa(`Xj(`Xr(`X!S(`X!l(`X!p(`X#R(`X#n(`X#o(`X#p(`X#q(`X#r(`X#s(`X#t(`X#u(`X#v(`X#x(`X#z(`X#{(`X'z(`X(a(`X(r(`X!k(`X!Y(`X'w(`Xv(`X!_(`X%i(`X!g(`X~P!6kO!].tO!k(kX~P!:tO!k.wO~O!Y.yO~OP$[OR#zO!Q#yO!S#{O!l#xO!p$[O(aVO[#mia#mij#mir#mi!]#mi#R#mi#o#mi#p#mi#q#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi'z#mi(r#mi(y#mi(z#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#n#mi~P#3cO#n$OO~P#3cOP$[OR#zOr$aO!Q#yO!S#{O!l#xO!p$[O#n$OO#o$PO#p$PO#q$PO(aVO[#mia#mij#mi!]#mi#R#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi'z#mi(r#mi(y#mi(z#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#r#mi~P#6QO#r$QO~P#6QOP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO(aVOa#mi!]#mi#x#mi#z#mi#{#mi'z#mi(r#mi(y#mi(z#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#v#mi~P#8oOP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO(aVO(z#}Oa#mi!]#mi#z#mi#{#mi'z#mi(r#mi(y#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#x$UO~P#;VO#x#mi~P#;VO#v$SO~P#8oOP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO(aVO(y#|O(z#}Oa#mi!]#mi#{#mi'z#mi(r#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#z#mi~P#={O#z$WO~P#={OP]XR]X[]Xj]Xr]X!Q]X!S]X!l]X!p]X#R]X#S]X#`]X#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X(a]X(r]X(y]X(z]X!]]X!^]X~O$O]X~P#@jOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO#v<cO#x<eO#z<gO#{<hO(aVO(r$YO(y#|O(z#}O~O$O.{O~P#BwO#S$dO#`<nO$Q<nO$O(gX!^(gX~P! uOa'da!]'da'z'da'w'da!k'da!Y'dav'da!_'da%i'da!g'da~P!:tO[#mia#mij#mir#mi!]#mi#R#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi'z#mi(r#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~OP$[OR#zO!Q#yO!S#{O!l#xO!p$[O#n$OO#o$PO#p$PO#q$PO(aVO(y#mi(z#mi~P#EyOn>]O!Q*OO'y*PO(y$}O(z%POP#miR#mi!S#mi!l#mi!p#mi#n#mi#o#mi#p#mi#q#mi(a#mi~P#EyO!]/POg(pX~P!1WOg/RO~Oa$Pi!]$Pi'z$Pi'w$Pi!Y$Pi!k$Piv$Pi!_$Pi%i$Pi!g$Pi~P!:tO$]/SO$_/SO~O$]/TO$_/TO~O!g)hO#`/UO!_$cX$Z$cX$]$cX$_$cX$f$cX~O![/VO~O!_)kO$Z/XO$])jO$_)jO$f/YO~O!]<iO!^(fX~P#BwO!^/ZO~O!g)hO$f({X~O$f/]O~Ov/^O~P!&zOx)yO(b)zO(c/aO~O!S/dO~O(y$}On%aa!Q%aa'y%aa(z%aa!]%aa#`%aa~Og%aa$O%aa~P#L{O(z%POn%ca!Q%ca'y%ca(y%ca!]%ca#`%ca~Og%ca$O%ca~P#MnO!]fX!gfX!kfX!k$zX(rfX~P!0SOp%WO![/mO!](^O(T/lO!Y(vP!Y)PP~P!1uOr*sO!b*qO!c*kO!d*kO!l*bO#[*rO%`*mO(U!lO(VTO(YUO~Os<}O!S/nO![+[O!^*pO(e<|O!^(xP~P$ [O!k/oO~P#/sO!]/pO!g#vO(r'pO!k)OX~O!k/uO~OnoX!QoX'yoX(yoX(zoX~O!g#vO!koX~P$#OOp/wO!S%hO![*^O!_%iO(T%gO!k)OP~O#k/xO~O!Y$zX!]$zX!g%RX~P!0SO!]/yO!Y)PX~P#/sO!g/{O~O!Y/}O~OpkO(T0OO~P.iOh%VOr0TO!g#vO!l%eO(r'pO~O!g+iO~Oa%nO!]0XO'z%nO~O!^0ZO~P!5iO!c0[O!d0[O(U!lO~P#$`Os!nO!S0]O(VTO(YUO(e!mO~O#[0_O~Og%aa!]%aa#`%aa$O%aa~P!1WOg%ca!]%ca#`%ca$O%ca~P!1WOj%dOk%dOl%dO(T&ZOg'mX!]'mX~O!]*yOg(^a~Og0hO~On0jO#`0iOg(_a!](_a~OR0kO!Q0kO!S0lO#S$dOn}a'y}a(y}a(z}a!]}a#`}a~Og}a$O}a~P$(cO!Q*OO'y*POn$sa(y$sa(z$sa!]$sa#`$sa~Og$sa$O$sa~P$)_O!Q*OO'y*POn$ua(y$ua(z$ua!]$ua#`$ua~Og$ua$O$ua~P$*QO#k0oO~Og%Ta!]%Ta#`%Ta$O%Ta~P!1WO!g#vO~O#k0rO~O!]+^Oa)Ta'z)Ta~OR#zO!Q#yO!S#{O!l#xO(aVOP!ri[!rij!rir!ri!]!ri!p!ri#R!ri#n!ri#o!ri#p!ri#q!ri#r!ri#s!ri#t!ri#u!ri#v!ri#x!ri#z!ri#{!ri(r!ri(y!ri(z!ri~Oa!ri'z!ri'w!ri!Y!ri!k!riv!ri!_!ri%i!ri!g!ri~P$+oOh%VOr%XOs$tOt$tOz%YO|%ZO!O<sO!S${O!_$|O!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(VTO(YUO(a$uO(y$}O(z%PO~Op0{O%]0|O(T0zO~P$.VO!g+iOa(]a!_(]a'z(]a!](]a~O#k1SO~O[]X!]fX!^fX~O!]1TO!^)XX~O!^1VO~O[1WO~Ob1YO(T+qO(VTO(YUO~O!_&PO(T%gO`'uX!]'uX~O!]+vO`)Wa~O!k1]O~P!:tO[1`O~O`1aO~O#`1fO~On1iO!_$|O~O(e(|O!^)UP~Oh%VOn1rO!_1oO%i1qO~O[1|O!]1zO!^)VX~O!^1}O~O`2POa%nO'z%nO~O(T#nO(VTO(YUO~O#S$dO#`$eO$Q$eOP(gXR(gX[(gXr(gX!Q(gX!S(gX!](gX!l(gX!p(gX#R(gX#n(gX#o(gX#p(gX#q(gX#r(gX#s(gX#t(gX#u(gX#v(gX#x(gX#z(gX#{(gX(a(gX(r(gX(y(gX(z(gX~Oj2SO&[2TOa(gX~P$3pOj2SO#`$eO&[2TO~Oa2VO~P%[Oa2XO~O&e2[OP&ciQ&ciS&ciY&cia&cid&cie&cil&cip&cir&cis&cit&ciz&ci|&ci!O&ci!S&ci!W&ci!X&ci!_&ci!i&ci!l&ci!o&ci!p&ci!q&ci!s&ci!u&ci!x&ci!|&ci$W&ci$n&ci%h&ci%j&ci%l&ci%m&ci%n&ci%q&ci%s&ci%v&ci%w&ci%y&ci&W&ci&^&ci&`&ci&b&ci&d&ci&g&ci&m&ci&s&ci&u&ci&w&ci&y&ci&{&ci'w&ci(T&ci(V&ci(Y&ci(a&ci(o&ci!^&cib&ci&j&ci~Ob2bO!^2`O&j2aO~P`O!_XO!l2dO~O&q,{OP&liQ&liS&liY&lia&lid&lie&lil&lip&lir&lis&lit&liz&li|&li!O&li!S&li!W&li!X&li!_&li!i&li!l&li!o&li!p&li!q&li!s&li!u&li!x&li!|&li$W&li$n&li%h&li%j&li%l&li%m&li%n&li%q&li%s&li%v&li%w&li%y&li&W&li&^&li&`&li&b&li&d&li&g&li&m&li&s&li&u&li&w&li&y&li&{&li'w&li(T&li(V&li(Y&li(a&li(o&li!^&li&e&lib&li&j&li~O!Y2jO~O!]!aa!^!aa~P#BwOs!nO!S!oO![2pO(e!mO!]'XX!^'XX~P@nO!]-]O!^(ia~O!]'_X!^'_X~P!9|O!]-`O!^(xa~O!^2wO~P'_Oa%nO#`3QO'z%nO~Oa%nO!g#vO#`3QO'z%nO~Oa%nO!g#vO!p3UO#`3QO'z%nO(r'pO~Oa%nO'z%nO~P!:tO!]$_Ov$qa~O!Y'Wi!]'Wi~P!:tO!](VO!Y(hi~O!](^O!Y(vi~O!Y(wi!](wi~P!:tO!](ti!k(tia(ti'z(ti~P!:tO#`3WO!](ti!k(tia(ti'z(ti~O!](jO!k(si~O!S%hO!_%iO!|]O#i3]O#j3[O(T%gO~O!S%hO!_%iO#j3[O(T%gO~On3dO!_'`O%i3cO~Oh%VOn3dO!_'`O%i3cO~O#k%aaP%aaR%aa[%aaa%aaj%aar%aa!S%aa!l%aa!p%aa#R%aa#n%aa#o%aa#p%aa#q%aa#r%aa#s%aa#t%aa#u%aa#v%aa#x%aa#z%aa#{%aa'z%aa(a%aa(r%aa!k%aa!Y%aa'w%aav%aa!_%aa%i%aa!g%aa~P#L{O#k%caP%caR%ca[%caa%caj%car%ca!S%ca!l%ca!p%ca#R%ca#n%ca#o%ca#p%ca#q%ca#r%ca#s%ca#t%ca#u%ca#v%ca#x%ca#z%ca#{%ca'z%ca(a%ca(r%ca!k%ca!Y%ca'w%cav%ca!_%ca%i%ca!g%ca~P#MnO#k%aaP%aaR%aa[%aaa%aaj%aar%aa!S%aa!]%aa!l%aa!p%aa#R%aa#n%aa#o%aa#p%aa#q%aa#r%aa#s%aa#t%aa#u%aa#v%aa#x%aa#z%aa#{%aa'z%aa(a%aa(r%aa!k%aa!Y%aa'w%aa#`%aav%aa!_%aa%i%aa!g%aa~P#/sO#k%caP%caR%ca[%caa%caj%car%ca!S%ca!]%ca!l%ca!p%ca#R%ca#n%ca#o%ca#p%ca#q%ca#r%ca#s%ca#t%ca#u%ca#v%ca#x%ca#z%ca#{%ca'z%ca(a%ca(r%ca!k%ca!Y%ca'w%ca#`%cav%ca!_%ca%i%ca!g%ca~P#/sO#k}aP}a[}aa}aj}ar}a!l}a!p}a#R}a#n}a#o}a#p}a#q}a#r}a#s}a#t}a#u}a#v}a#x}a#z}a#{}a'z}a(a}a(r}a!k}a!Y}a'w}av}a!_}a%i}a!g}a~P$(cO#k$saP$saR$sa[$saa$saj$sar$sa!S$sa!l$sa!p$sa#R$sa#n$sa#o$sa#p$sa#q$sa#r$sa#s$sa#t$sa#u$sa#v$sa#x$sa#z$sa#{$sa'z$sa(a$sa(r$sa!k$sa!Y$sa'w$sav$sa!_$sa%i$sa!g$sa~P$)_O#k$uaP$uaR$ua[$uaa$uaj$uar$ua!S$ua!l$ua!p$ua#R$ua#n$ua#o$ua#p$ua#q$ua#r$ua#s$ua#t$ua#u$ua#v$ua#x$ua#z$ua#{$ua'z$ua(a$ua(r$ua!k$ua!Y$ua'w$uav$ua!_$ua%i$ua!g$ua~P$*QO#k%TaP%TaR%Ta[%Taa%Taj%Tar%Ta!S%Ta!]%Ta!l%Ta!p%Ta#R%Ta#n%Ta#o%Ta#p%Ta#q%Ta#r%Ta#s%Ta#t%Ta#u%Ta#v%Ta#x%Ta#z%Ta#{%Ta'z%Ta(a%Ta(r%Ta!k%Ta!Y%Ta'w%Ta#`%Tav%Ta!_%Ta%i%Ta!g%Ta~P#/sOa#cq!]#cq'z#cq'w#cq!Y#cq!k#cqv#cq!_#cq%i#cq!g#cq~P!:tO![3lO!]'YX!k'YX~P%[O!].tO!k(ka~O!].tO!k(ka~P!:tO!Y3oO~O$O!na!^!na~PKlO$O!ja!]!ja!^!ja~P#BwO$O!ra!^!ra~P!=[O$O!ta!^!ta~P!?rOg']X!]']X~P!,TO!]/POg(pa~OSfO!_4TO$d4UO~O!^4YO~Ov4ZO~P#/sOa$mq!]$mq'z$mq'w$mq!Y$mq!k$mqv$mq!_$mq%i$mq!g$mq~P!:tO!Y4]O~P!&zO!S4^O~O!Q*OO'y*PO(z%POn'ia(y'ia!]'ia#`'ia~Og'ia$O'ia~P%-fO!Q*OO'y*POn'ka(y'ka(z'ka!]'ka#`'ka~Og'ka$O'ka~P%.XO(r$YO~P#/sO!YfX!Y$zX!]fX!]$zX!g%RX#`fX~P!0SOp%WO(T=WO~P!1uOp4bO!S%hO![4aO!_%iO(T%gO!]'eX!k'eX~O!]/pO!k)Oa~O!]/pO!g#vO!k)Oa~O!]/pO!g#vO(r'pO!k)Oa~Og$|i!]$|i#`$|i$O$|i~P!1WO![4jO!Y'gX!]'gX~P!3tO!]/yO!Y)Pa~O!]/yO!Y)Pa~P#/sOP]XR]X[]Xj]Xr]X!Q]X!S]X!Y]X!]]X!l]X!p]X#R]X#S]X#`]X#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X(a]X(r]X(y]X(z]X~Oj%YX!g%YX~P%2OOj4oO!g#vO~Oh%VO!g#vO!l%eO~Oh%VOr4tO!l%eO(r'pO~Or4yO!g#vO(r'pO~Os!nO!S4zO(VTO(YUO(e!mO~O(y$}On%ai!Q%ai'y%ai(z%ai!]%ai#`%ai~Og%ai$O%ai~P%5oO(z%POn%ci!Q%ci'y%ci(y%ci!]%ci#`%ci~Og%ci$O%ci~P%6bOg(_i!](_i~P!1WO#`5QOg(_i!](_i~P!1WO!k5VO~Oa$oq!]$oq'z$oq'w$oq!Y$oq!k$oqv$oq!_$oq%i$oq!g$oq~P!:tO!Y5ZO~O!]5[O!_)QX~P#/sOa$zX!_$zX%^]X'z$zX!]$zX~P!0SO%^5_OaoX!_oX'zoX!]oX~P$#OOp5`O(T#nO~O%^5_O~Ob5fO%j5gO(T+qO(VTO(YUO!]'tX!^'tX~O!]1TO!^)Xa~O[5kO~O`5lO~O[5pO~Oa%nO'z%nO~P#/sO!]5uO#`5wO!^)UX~O!^5xO~Or6OOs!nO!S*iO!b!yO!c!vO!d!vO!|<VO#T!pO#U!pO#V!pO#W!pO#X!pO#[5}O#]!zO(U!lO(VTO(YUO(e!mO(o!sO~O!^5|O~P%;eOn6TO!_1oO%i6SO~Oh%VOn6TO!_1oO%i6SO~Ob6[O(T#nO(VTO(YUO!]'sX!^'sX~O!]1zO!^)Va~O(VTO(YUO(e6^O~O`6bO~Oj6eO&[6fO~PNXO!k6gO~P%[Oa6iO~Oa6iO~P%[Ob2bO!^6nO&j2aO~P`O!g6pO~O!g6rOh(ji!](ji!^(ji!g(ji!l(jir(ji(r(ji~O!]#hi!^#hi~P#BwO#`6sO!]#hi!^#hi~O!]!ai!^!ai~P#BwOa%nO#`6|O'z%nO~Oa%nO!g#vO#`6|O'z%nO~O!](tq!k(tqa(tq'z(tq~P!:tO!](jO!k(sq~O!S%hO!_%iO#j7TO(T%gO~O!_'`O%i7WO~On7[O!_'`O%i7WO~O#k'iaP'iaR'ia['iaa'iaj'iar'ia!S'ia!l'ia!p'ia#R'ia#n'ia#o'ia#p'ia#q'ia#r'ia#s'ia#t'ia#u'ia#v'ia#x'ia#z'ia#{'ia'z'ia(a'ia(r'ia!k'ia!Y'ia'w'iav'ia!_'ia%i'ia!g'ia~P%-fO#k'kaP'kaR'ka['kaa'kaj'kar'ka!S'ka!l'ka!p'ka#R'ka#n'ka#o'ka#p'ka#q'ka#r'ka#s'ka#t'ka#u'ka#v'ka#x'ka#z'ka#{'ka'z'ka(a'ka(r'ka!k'ka!Y'ka'w'kav'ka!_'ka%i'ka!g'ka~P%.XO#k$|iP$|iR$|i[$|ia$|ij$|ir$|i!S$|i!]$|i!l$|i!p$|i#R$|i#n$|i#o$|i#p$|i#q$|i#r$|i#s$|i#t$|i#u$|i#v$|i#x$|i#z$|i#{$|i'z$|i(a$|i(r$|i!k$|i!Y$|i'w$|i#`$|iv$|i!_$|i%i$|i!g$|i~P#/sO#k%aiP%aiR%ai[%aia%aij%air%ai!S%ai!l%ai!p%ai#R%ai#n%ai#o%ai#p%ai#q%ai#r%ai#s%ai#t%ai#u%ai#v%ai#x%ai#z%ai#{%ai'z%ai(a%ai(r%ai!k%ai!Y%ai'w%aiv%ai!_%ai%i%ai!g%ai~P%5oO#k%ciP%ciR%ci[%cia%cij%cir%ci!S%ci!l%ci!p%ci#R%ci#n%ci#o%ci#p%ci#q%ci#r%ci#s%ci#t%ci#u%ci#v%ci#x%ci#z%ci#{%ci'z%ci(a%ci(r%ci!k%ci!Y%ci'w%civ%ci!_%ci%i%ci!g%ci~P%6bO!]'Ya!k'Ya~P!:tO!].tO!k(ki~O$O#ci!]#ci!^#ci~P#BwOP$[OR#zO!Q#yO!S#{O!l#xO!p$[O(aVO[#mij#mir#mi#R#mi#o#mi#p#mi#q#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi$O#mi(r#mi(y#mi(z#mi!]#mi!^#mi~O#n#mi~P%NdO#n<_O~P%NdOP$[OR#zOr<kO!Q#yO!S#{O!l#xO!p$[O#n<_O#o<`O#p<`O#q<`O(aVO[#mij#mi#R#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi$O#mi(r#mi(y#mi(z#mi!]#mi!^#mi~O#r#mi~P&!lO#r<aO~P&!lOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO(aVO#x#mi#z#mi#{#mi$O#mi(r#mi(y#mi(z#mi!]#mi!^#mi~O#v#mi~P&$tOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO#v<cO(aVO(z#}O#z#mi#{#mi$O#mi(r#mi(y#mi!]#mi!^#mi~O#x<eO~P&&uO#x#mi~P&&uO#v<cO~P&$tOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO#v<cO#x<eO(aVO(y#|O(z#}O#{#mi$O#mi(r#mi!]#mi!^#mi~O#z#mi~P&)UO#z<gO~P&)UOa#|y!]#|y'z#|y'w#|y!Y#|y!k#|yv#|y!_#|y%i#|y!g#|y~P!:tO[#mij#mir#mi#R#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi$O#mi(r#mi!]#mi!^#mi~OP$[OR#zO!Q#yO!S#{O!l#xO!p$[O#n<_O#o<`O#p<`O#q<`O(aVO(y#mi(z#mi~P&,QOn>^O!Q*OO'y*PO(y$}O(z%POP#miR#mi!S#mi!l#mi!p#mi#n#mi#o#mi#p#mi#q#mi(a#mi~P&,QO#S$dOP(`XR(`X[(`Xj(`Xn(`Xr(`X!Q(`X!S(`X!l(`X!p(`X#R(`X#n(`X#o(`X#p(`X#q(`X#r(`X#s(`X#t(`X#u(`X#v(`X#x(`X#z(`X#{(`X$O(`X'y(`X(a(`X(r(`X(y(`X(z(`X!](`X!^(`X~O$O$Pi!]$Pi!^$Pi~P#BwO$O!ri!^!ri~P$+oOg']a!]']a~P!1WO!^7nO~O!]'da!^'da~P#BwO!Y7oO~P#/sO!g#vO(r'pO!]'ea!k'ea~O!]/pO!k)Oi~O!]/pO!g#vO!k)Oi~Og$|q!]$|q#`$|q$O$|q~P!1WO!Y'ga!]'ga~P#/sO!g7vO~O!]/yO!Y)Pi~P#/sO!]/yO!Y)Pi~O!Y7yO~Oh%VOr8OO!l%eO(r'pO~Oj8QO!g#vO~Or8TO!g#vO(r'pO~O!Q*OO'y*PO(z%POn'ja(y'ja!]'ja#`'ja~Og'ja$O'ja~P&5RO!Q*OO'y*POn'la(y'la(z'la!]'la#`'la~Og'la$O'la~P&5tOg(_q!](_q~P!1WO#`8VOg(_q!](_q~P!1WO!Y8WO~Og%Oq!]%Oq#`%Oq$O%Oq~P!1WOa$oy!]$oy'z$oy'w$oy!Y$oy!k$oyv$oy!_$oy%i$oy!g$oy~P!:tO!g6rO~O!]5[O!_)Qa~O!_'`OP$TaR$Ta[$Taj$Tar$Ta!Q$Ta!S$Ta!]$Ta!l$Ta!p$Ta#R$Ta#n$Ta#o$Ta#p$Ta#q$Ta#r$Ta#s$Ta#t$Ta#u$Ta#v$Ta#x$Ta#z$Ta#{$Ta(a$Ta(r$Ta(y$Ta(z$Ta~O%i7WO~P&8fO%^8[Oa%[i!_%[i'z%[i!]%[i~Oa#cy!]#cy'z#cy'w#cy!Y#cy!k#cyv#cy!_#cy%i#cy!g#cy~P!:tO[8^O~Ob8`O(T+qO(VTO(YUO~O!]1TO!^)Xi~O`8dO~O(e(|O!]'pX!^'pX~O!]5uO!^)Ua~O!^8nO~P%;eO(o!sO~P$&YO#[8oO~O!_1oO~O!_1oO%i8qO~On8tO!_1oO%i8qO~O[8yO!]'sa!^'sa~O!]1zO!^)Vi~O!k8}O~O!k9OO~O!k9RO~O!k9RO~P%[Oa9TO~O!g9UO~O!k9VO~O!](wi!^(wi~P#BwOa%nO#`9_O'z%nO~O!](ty!k(tya(ty'z(ty~P!:tO!](jO!k(sy~O%i9bO~P&8fO!_'`O%i9bO~O#k$|qP$|qR$|q[$|qa$|qj$|qr$|q!S$|q!]$|q!l$|q!p$|q#R$|q#n$|q#o$|q#p$|q#q$|q#r$|q#s$|q#t$|q#u$|q#v$|q#x$|q#z$|q#{$|q'z$|q(a$|q(r$|q!k$|q!Y$|q'w$|q#`$|qv$|q!_$|q%i$|q!g$|q~P#/sO#k'jaP'jaR'ja['jaa'jaj'jar'ja!S'ja!l'ja!p'ja#R'ja#n'ja#o'ja#p'ja#q'ja#r'ja#s'ja#t'ja#u'ja#v'ja#x'ja#z'ja#{'ja'z'ja(a'ja(r'ja!k'ja!Y'ja'w'jav'ja!_'ja%i'ja!g'ja~P&5RO#k'laP'laR'la['laa'laj'lar'la!S'la!l'la!p'la#R'la#n'la#o'la#p'la#q'la#r'la#s'la#t'la#u'la#v'la#x'la#z'la#{'la'z'la(a'la(r'la!k'la!Y'la'w'lav'la!_'la%i'la!g'la~P&5tO#k%OqP%OqR%Oq[%Oqa%Oqj%Oqr%Oq!S%Oq!]%Oq!l%Oq!p%Oq#R%Oq#n%Oq#o%Oq#p%Oq#q%Oq#r%Oq#s%Oq#t%Oq#u%Oq#v%Oq#x%Oq#z%Oq#{%Oq'z%Oq(a%Oq(r%Oq!k%Oq!Y%Oq'w%Oq#`%Oqv%Oq!_%Oq%i%Oq!g%Oq~P#/sO!]'Yi!k'Yi~P!:tO$O#cq!]#cq!^#cq~P#BwO(y$}OP%aaR%aa[%aaj%aar%aa!S%aa!l%aa!p%aa#R%aa#n%aa#o%aa#p%aa#q%aa#r%aa#s%aa#t%aa#u%aa#v%aa#x%aa#z%aa#{%aa$O%aa(a%aa(r%aa!]%aa!^%aa~On%aa!Q%aa'y%aa(z%aa~P&IyO(z%POP%caR%ca[%caj%car%ca!S%ca!l%ca!p%ca#R%ca#n%ca#o%ca#p%ca#q%ca#r%ca#s%ca#t%ca#u%ca#v%ca#x%ca#z%ca#{%ca$O%ca(a%ca(r%ca!]%ca!^%ca~On%ca!Q%ca'y%ca(y%ca~P&LQOn>^O!Q*OO'y*PO(z%PO~P&IyOn>^O!Q*OO'y*PO(y$}O~P&LQOR0kO!Q0kO!S0lO#S$dOP}a[}aj}an}ar}a!l}a!p}a#R}a#n}a#o}a#p}a#q}a#r}a#s}a#t}a#u}a#v}a#x}a#z}a#{}a$O}a'y}a(a}a(r}a(y}a(z}a!]}a!^}a~O!Q*OO'y*POP$saR$sa[$saj$san$sar$sa!S$sa!l$sa!p$sa#R$sa#n$sa#o$sa#p$sa#q$sa#r$sa#s$sa#t$sa#u$sa#v$sa#x$sa#z$sa#{$sa$O$sa(a$sa(r$sa(y$sa(z$sa!]$sa!^$sa~O!Q*OO'y*POP$uaR$ua[$uaj$uan$uar$ua!S$ua!l$ua!p$ua#R$ua#n$ua#o$ua#p$ua#q$ua#r$ua#s$ua#t$ua#u$ua#v$ua#x$ua#z$ua#{$ua$O$ua(a$ua(r$ua(y$ua(z$ua!]$ua!^$ua~On>^O!Q*OO'y*PO(y$}O(z%PO~OP%TaR%Ta[%Taj%Tar%Ta!S%Ta!l%Ta!p%Ta#R%Ta#n%Ta#o%Ta#p%Ta#q%Ta#r%Ta#s%Ta#t%Ta#u%Ta#v%Ta#x%Ta#z%Ta#{%Ta$O%Ta(a%Ta(r%Ta!]%Ta!^%Ta~P''VO$O$mq!]$mq!^$mq~P#BwO$O$oq!]$oq!^$oq~P#BwO!^9oO~O$O9pO~P!1WO!g#vO!]'ei!k'ei~O!g#vO(r'pO!]'ei!k'ei~O!]/pO!k)Oq~O!Y'gi!]'gi~P#/sO!]/yO!Y)Pq~Or9wO!g#vO(r'pO~O[9yO!Y9xO~P#/sO!Y9xO~Oj:PO!g#vO~Og(_y!](_y~P!1WO!]'na!_'na~P#/sOa%[q!_%[q'z%[q!]%[q~P#/sO[:UO~O!]1TO!^)Xq~O`:YO~O#`:ZO!]'pa!^'pa~O!]5uO!^)Ui~P#BwO!S:]O~O!_1oO%i:`O~O(VTO(YUO(e:eO~O!]1zO!^)Vq~O!k:hO~O!k:iO~O!k:jO~O!k:jO~P%[O#`:mO!]#hy!^#hy~O!]#hy!^#hy~P#BwO%i:rO~P&8fO!_'`O%i:rO~O$O#|y!]#|y!^#|y~P#BwOP$|iR$|i[$|ij$|ir$|i!S$|i!l$|i!p$|i#R$|i#n$|i#o$|i#p$|i#q$|i#r$|i#s$|i#t$|i#u$|i#v$|i#x$|i#z$|i#{$|i$O$|i(a$|i(r$|i!]$|i!^$|i~P''VO!Q*OO'y*PO(z%POP'iaR'ia['iaj'ian'iar'ia!S'ia!l'ia!p'ia#R'ia#n'ia#o'ia#p'ia#q'ia#r'ia#s'ia#t'ia#u'ia#v'ia#x'ia#z'ia#{'ia$O'ia(a'ia(r'ia(y'ia!]'ia!^'ia~O!Q*OO'y*POP'kaR'ka['kaj'kan'kar'ka!S'ka!l'ka!p'ka#R'ka#n'ka#o'ka#p'ka#q'ka#r'ka#s'ka#t'ka#u'ka#v'ka#x'ka#z'ka#{'ka$O'ka(a'ka(r'ka(y'ka(z'ka!]'ka!^'ka~O(y$}OP%aiR%ai[%aij%ain%air%ai!Q%ai!S%ai!l%ai!p%ai#R%ai#n%ai#o%ai#p%ai#q%ai#r%ai#s%ai#t%ai#u%ai#v%ai#x%ai#z%ai#{%ai$O%ai'y%ai(a%ai(r%ai(z%ai!]%ai!^%ai~O(z%POP%ciR%ci[%cij%cin%cir%ci!Q%ci!S%ci!l%ci!p%ci#R%ci#n%ci#o%ci#p%ci#q%ci#r%ci#s%ci#t%ci#u%ci#v%ci#x%ci#z%ci#{%ci$O%ci'y%ci(a%ci(r%ci(y%ci!]%ci!^%ci~O$O$oy!]$oy!^$oy~P#BwO$O#cy!]#cy!^#cy~P#BwO!g#vO!]'eq!k'eq~O!]/pO!k)Oy~O!Y'gq!]'gq~P#/sOr:|O!g#vO(r'pO~O[;QO!Y;PO~P#/sO!Y;PO~Og(_!R!](_!R~P!1WOa%[y!_%[y'z%[y!]%[y~P#/sO!]1TO!^)Xy~O!]5uO!^)Uq~O(T;XO~O!_1oO%i;[O~O!k;_O~O%i;dO~P&8fOP$|qR$|q[$|qj$|qr$|q!S$|q!l$|q!p$|q#R$|q#n$|q#o$|q#p$|q#q$|q#r$|q#s$|q#t$|q#u$|q#v$|q#x$|q#z$|q#{$|q$O$|q(a$|q(r$|q!]$|q!^$|q~P''VO!Q*OO'y*PO(z%POP'jaR'ja['jaj'jan'jar'ja!S'ja!l'ja!p'ja#R'ja#n'ja#o'ja#p'ja#q'ja#r'ja#s'ja#t'ja#u'ja#v'ja#x'ja#z'ja#{'ja$O'ja(a'ja(r'ja(y'ja!]'ja!^'ja~O!Q*OO'y*POP'laR'la['laj'lan'lar'la!S'la!l'la!p'la#R'la#n'la#o'la#p'la#q'la#r'la#s'la#t'la#u'la#v'la#x'la#z'la#{'la$O'la(a'la(r'la(y'la(z'la!]'la!^'la~OP%OqR%Oq[%Oqj%Oqr%Oq!S%Oq!l%Oq!p%Oq#R%Oq#n%Oq#o%Oq#p%Oq#q%Oq#r%Oq#s%Oq#t%Oq#u%Oq#v%Oq#x%Oq#z%Oq#{%Oq$O%Oq(a%Oq(r%Oq!]%Oq!^%Oq~P''VOg%e!Z!]%e!Z#`%e!Z$O%e!Z~P!1WO!Y;hO~P#/sOr;iO!g#vO(r'pO~O[;kO!Y;hO~P#/sO!]'pq!^'pq~P#BwO!]#h!Z!^#h!Z~P#BwO#k%e!ZP%e!ZR%e!Z[%e!Za%e!Zj%e!Zr%e!Z!S%e!Z!]%e!Z!l%e!Z!p%e!Z#R%e!Z#n%e!Z#o%e!Z#p%e!Z#q%e!Z#r%e!Z#s%e!Z#t%e!Z#u%e!Z#v%e!Z#x%e!Z#z%e!Z#{%e!Z'z%e!Z(a%e!Z(r%e!Z!k%e!Z!Y%e!Z'w%e!Z#`%e!Zv%e!Z!_%e!Z%i%e!Z!g%e!Z~P#/sOr;tO!g#vO(r'pO~O!Y;uO~P#/sOr;|O!g#vO(r'pO~O!Y;}O~P#/sOP%e!ZR%e!Z[%e!Zj%e!Zr%e!Z!S%e!Z!l%e!Z!p%e!Z#R%e!Z#n%e!Z#o%e!Z#p%e!Z#q%e!Z#r%e!Z#s%e!Z#t%e!Z#u%e!Z#v%e!Z#x%e!Z#z%e!Z#{%e!Z$O%e!Z(a%e!Z(r%e!Z!]%e!Z!^%e!Z~P''VOr<QO!g#vO(r'pO~Ov(fX~P1qO!Q%rO~P!)[O(U!lO~P!)[O!YfX!]fX#`fX~P%2OOP]XR]X[]Xj]Xr]X!Q]X!S]X!]]X!]fX!l]X!p]X#R]X#S]X#`]X#`fX#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X(a]X(r]X(y]X(z]X~O!gfX!k]X!kfX(rfX~P'LTOP<UOQ<UOSfOd>ROe!iOpkOr<UOskOtkOzkO|<UO!O<UO!SWO!WkO!XkO!_XO!i<XO!lZO!o<UO!p<UO!q<UO!s<YO!u<]O!x!hO$W!kO$n>PO(T)]O(VTO(YUO(aVO(o[O~O!]<iO!^$qa~Oh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O<tO!S${O!_$|O!i>WO!l$xO#j<zO$W%`O$t<vO$v<xO$y%aO(T(vO(VTO(YUO(a$uO(y$}O(z%PO~Ol)dO~P(!yOr!eX(r!eX~P#!iOr(jX(r(jX~P##[O!^]X!^fX~P'LTO!YfX!Y$zX!]fX!]$zX#`fX~P!0SO#k<^O~O!g#vO#k<^O~O#`<nO~Oj<bO~O#`=OO!](wX!^(wX~O#`<nO!](uX!^(uX~O#k=PO~Og=RO~P!1WO#k=XO~O#k=YO~Og=RO(T&ZO~O!g#vO#k=ZO~O!g#vO#k=PO~O$O=[O~P#BwO#k=]O~O#k=^O~O#k=cO~O#k=dO~O#k=eO~O#k=fO~O$O=gO~P!1WO$O=hO~P!1WOl=sO~P7eOk#S#T#U#W#X#[#i#j#u$n$t$v$y%]%^%h%i%j%q%s%v%w%y%{~(OT#o!X'|(U#ps#n#qr!Q'}$]'}(T$_(e~",
        goto: "$9Y)]PPPPPP)^PP)aP)rP+W/]PPPP6mPP7TPP=QPPP@tPA^PA^PPPA^PCfPA^PA^PA^PCjPCoPD^PIWPPPI[PPPPI[L_PPPLeMVPI[PI[PP! eI[PPPI[PI[P!#lI[P!'S!(X!(bP!)U!)Y!)U!,gPPPPPPP!-W!(XPP!-h!/YP!2iI[I[!2n!5z!:h!:h!>gPPP!>oI[PPPPPPPPP!BOP!C]PPI[!DnPI[PI[I[I[I[I[PI[!FQP!I[P!LbP!Lf!Lp!Lt!LtP!IXP!Lx!LxP#!OP#!SI[PI[#!Y#%_CjA^PA^PA^A^P#&lA^A^#)OA^#+vA^#.SA^A^#.r#1W#1W#1]#1f#1W#1qPP#1WPA^#2ZA^#6YA^A^6mPPP#:_PPP#:x#:xP#:xP#;`#:xPP#;fP#;]P#;]#;y#;]#<e#<k#<n)aP#<q)aP#<z#<z#<zP)aP)aP)aP)aPP)aP#=Q#=TP#=T)aP#=XP#=[P)aP)aP)aP)aP)aP)a)aPP#=b#=h#=s#=y#>P#>V#>]#>k#>q#>{#?R#?]#?c#?s#?y#@k#@}#AT#AZ#Ai#BO#Cs#DR#DY#Et#FS#Gt#HS#HY#H`#Hf#Hp#Hv#H|#IW#Ij#IpPPPPPPPPPPP#IvPPPPPPP#Jk#Mx$ b$ i$ qPPP$']P$'f$*_$0x$0{$1O$1}$2Q$2X$2aP$2g$2jP$3W$3[$4S$5b$5g$5}PP$6S$6Y$6^$6a$6e$6i$7e$7|$8e$8i$8l$8o$8y$8|$9Q$9UR!|RoqOXst!Z#d%m&r&t&u&w,s,x2[2_Y!vQ'`-e1o5{Q%tvQ%|yQ&T|Q&j!VS'W!e-]Q'f!iS'l!r!yU*k$|*Z*oQ+o%}S+|&V&WQ,d&dQ-c'_Q-m'gQ-u'mQ0[*qQ1b,OQ1y,eR<{<Y%SdOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+],p,s,x-i-q.P.V.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3l4z6T6e6f6i6|8t9T9_S#q]<V!r)_$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SU+P%]<s<tQ+t&PQ,f&gQ,m&oQ0x+gQ0}+iQ1Y+uQ2R,kQ3`.gQ5`0|Q5f1TQ6[1zQ7Y3dQ8`5gR9e7['QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>S!S!nQ!r!v!y!z$|'W'_'`'l'm'n*k*o*q*r-]-c-e-u0[0_1o5{5}%[$ti#v$b$c$d$x${%O%Q%^%_%c)y*R*T*V*Y*a*g*w*x+f+i,S,V.f/P/d/m/x/y/{0`0b0i0j0o1f1i1q3c4^4_4j4o5Q5[5_6S7W7v8Q8V8[8q9b9p9y:P:`:r;Q;[;d;k<l<m<o<p<q<r<u<v<w<x<y<z=S=T=U=V=X=Y=]=^=_=`=a=b=c=d=g=h>P>X>Y>]>^Q&X|Q'U!eS'[%i-`Q+t&PQ,P&WQ,f&gQ0n+SQ1Y+uQ1_+{Q2Q,jQ2R,kQ5f1TQ5o1aQ6[1zQ6_1|Q6`2PQ8`5gQ8c5lQ8|6bQ:X8dQ:f8yQ;V:YR<}*ZrnOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_R,h&k&z^OPXYstuvwz!Z!`!g!j!o#S#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'b'r(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>R>S[#]WZ#W#Z'X(T!b%jm#h#i#l$x%e%h(^(h(i(j*Y*^*b+Z+[+^,o-V.T.Z.[.]._/m/p2d3[3]4a6r7TQ%wxQ%{yW&Q|&V&W,OQ&_!TQ'c!hQ'e!iQ(q#sS+n%|%}Q+r&PQ,_&bQ,c&dS-l'f'gQ.i(rQ1R+oQ1X+uQ1Z+vQ1^+zQ1t,`S1x,d,eQ2|-mQ5e1TQ5i1WQ5n1`Q6Z1yQ8_5gQ8b5kQ8f5pQ:T8^R;T:U!U$zi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y!^%yy!i!u%{%|%}'V'e'f'g'k'u*j+n+o-Y-l-m-t0R0U1R2u2|3T4r4s4v7}9{Q+h%wQ,T&[Q,W&]Q,b&dQ.h(qQ1s,_U1w,c,d,eQ3e.iQ6U1tS6Y1x1yQ8x6Z#f>T#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^o>U<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=hW%Ti%V*y>PS&[!Q&iQ&]!RQ&^!SU*}%[%d=sR,R&Y%]%Si#v$b$c$d$x${%O%Q%^%_%c)y*R*T*V*Y*a*g*w*x+f+i,S,V.f/P/d/m/x/y/{0`0b0i0j0o1f1i1q3c4^4_4j4o5Q5[5_6S7W7v8Q8V8[8q9b9p9y:P:`:r;Q;[;d;k<l<m<o<p<q<r<u<v<w<x<y<z=S=T=U=V=X=Y=]=^=_=`=a=b=c=d=g=h>P>X>Y>]>^T)z$u){V+P%]<s<tW'[!e%i*Z-`S(}#y#zQ+c%rQ+y&SS.b(m(nQ1j,XQ5T0kR8i5u'QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>S$i$^c#Y#e%q%s%u(S(Y(t(y)R)S)T)U)V)W)X)Y)Z)[)^)`)b)g)q+d+x-Z-x-}.S.U.s.v.z.|.}/O/b0p2k2n3O3V3k3p3q3r3s3t3u3v3w3x3y3z3{3|4P4Q4X5X5c6u6{7Q7a7b7k7l8k9X9]9g9m9n:o;W;`<W=vT#TV#U'RkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SQ'Y!eR2q-]!W!nQ!e!r!v!y!z$|'W'_'`'l'm'n*Z*k*o*q*r-]-c-e-u0[0_1o5{5}R1l,ZnqOXst!Z#d%m&r&t&u&w,s,x2[2_Q&y!^Q'v!xS(s#u<^Q+l%zQ,]&_Q,^&aQ-j'dQ-w'oS.r(x=PS0q+X=ZQ1P+mQ1n,[Q2c,zQ2e,{Q2m-WQ2z-kQ2}-oS5Y0r=eQ5a1QS5d1S=fQ6t2oQ6x2{Q6}3SQ8]5bQ9Y6vQ9Z6yQ9^7OR:l9V$d$]c#Y#e%s%u(S(Y(t(y)R)S)T)U)V)W)X)Y)Z)[)^)`)b)g)q+d+x-Z-x-}.S.U.s.v.z.}/O/b0p2k2n3O3V3k3p3q3r3s3t3u3v3w3x3y3z3{3|4P4Q4X5X5c6u6{7Q7a7b7k7l8k9X9]9g9m9n:o;W;`<W=vS(o#p'iQ)P#zS+b%q.|S.c(n(pR3^.d'QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SS#q]<VQ&t!XQ&u!YQ&w![Q&x!]R2Z,vQ'a!hQ+e%wQ-h'cS.e(q+hQ2x-gW3b.h.i0w0yQ6w2yW7U3_3a3e5^U9a7V7X7ZU:q9c9d9fS;b:p:sQ;p;cR;x;qU!wQ'`-eT5y1o5{!Q_OXZ`st!V!Z#d#h%e%m&i&k&r&t&u&w(j,s,x.[2[2_]!pQ!r'`-e1o5{T#q]<V%^{OPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_S(}#y#zS.b(m(n!s=l$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SU$fd)_,mS(p#p'iU*v%R(w4OU0m+O.n7gQ5^0xQ7V3`Q9d7YR:s9em!tQ!r!v!y!z'`'l'm'n-e-u1o5{5}Q't!uS(f#g2US-s'k'wQ/s*]Q0R*jQ3U-vQ4f/tQ4r0TQ4s0UQ4x0^Q7r4`S7}4t4vS8R4y4{Q9r7sQ9v7yQ9{8OQ:Q8TS:{9w9xS;g:|;PS;s;h;iS;{;t;uS<P;|;}R<S<QQ#wbQ's!uS(e#g2US(g#m+WQ+Y%fQ+j%xQ+p&OU-r'k't'wQ.W(fU/r*]*`/wQ0S*jQ0V*lQ1O+kQ1u,aS3R-s-vQ3Z.`S4e/s/tQ4n0PS4q0R0^Q4u0WQ6W1vQ7P3US7q4`4bQ7u4fU7|4r4x4{Q8P4wQ8v6XS9q7r7sQ9u7yQ9}8RQ:O8SQ:c8wQ:y9rS:z9v9xQ;S:QQ;^:dS;f:{;PS;r;g;hS;z;s;uS<O;{;}Q<R<PQ<T<SQ=o=jQ={=tR=|=uV!wQ'`-e%^aOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_S#wz!j!r=i$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SR=o>R%^bOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_Q%fj!^%xy!i!u%{%|%}'V'e'f'g'k'u*j+n+o-Y-l-m-t0R0U1R2u2|3T4r4s4v7}9{S&Oz!jQ+k%yQ,a&dW1v,b,c,d,eU6X1w1x1yS8w6Y6ZQ:d8x!r=j$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SQ=t>QR=u>R%QeOPXYstuvw!Z!`!g!o#S#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&r&t&u&w&{'T'b'r(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_Y#bWZ#W#Z(T!b%jm#h#i#l$x%e%h(^(h(i(j*Y*^*b+Z+[+^,o-V.T.Z.[.]._/m/p2d3[3]4a6r7TQ,n&o!p=k$Z$n)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SR=n'XU']!e%i*ZR2s-`%SdOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+],p,s,x-i-q.P.V.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3l4z6T6e6f6i6|8t9T9_!r)_$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SQ,m&oQ0x+gQ3`.gQ7Y3dR9e7[!b$Tc#Y%q(S(Y(t(y)Z)[)`)g+x-x-}.S.U.s.v/b0p3O3V3k3{5X5c6{7Q7a9]:o<W!P<d)^)q-Z.|2k2n3p3y3z4P4X6u7b7k7l8k9X9g9m9n;W;`=v!f$Vc#Y%q(S(Y(t(y)W)X)Z)[)`)g+x-x-}.S.U.s.v/b0p3O3V3k3{5X5c6{7Q7a9]:o<W!T<f)^)q-Z.|2k2n3p3v3w3y3z4P4X6u7b7k7l8k9X9g9m9n;W;`=v!^$Zc#Y%q(S(Y(t(y)`)g+x-x-}.S.U.s.v/b0p3O3V3k3{5X5c6{7Q7a9]:o<WQ4_/kz>S)^)q-Z.|2k2n3p4P4X6u7b7k7l8k9X9g9m9n;W;`=vQ>X>ZR>Y>['QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SS$oh$pR4U/U'XgOPWXYZhstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n$p%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/U/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>ST$kf$qQ$ifS)j$l)nR)v$qT$jf$qT)l$l)n'XhOPWXYZhstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n$p%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/U/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>ST$oh$pQ$rhR)u$p%^jOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_!s>Q$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>S#glOPXZst!Z!`!o#S#d#o#{$n%m&k&n&o&r&t&u&w&{'T'b)O)s*i+]+g,p,s,x-i.g/V/n0]0l1r2S2T2V2X2[2_2a3d4T4z6T6e6f6i7[8t9T!U%Ri$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y#f(w#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^Q+T%aQ/c*Oo4O<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=h!U$yi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>YQ*c$zU*l$|*Z*oQ+U%bQ0W*m#f=q#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^n=r<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=hQ=w>TQ=x>UQ=y>VR=z>W!U%Ri$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y#f(w#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^o4O<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=hnoOXst!Z#d%m&r&t&u&w,s,x2[2_S*f${*YQ-R'OQ-S'QR4i/y%[%Si#v$b$c$d$x${%O%Q%^%_%c)y*R*T*V*Y*a*g*w*x+f+i,S,V.f/P/d/m/x/y/{0`0b0i0j0o1f1i1q3c4^4_4j4o5Q5[5_6S7W7v8Q8V8[8q9b9p9y:P:`:r;Q;[;d;k<l<m<o<p<q<r<u<v<w<x<y<z=S=T=U=V=X=Y=]=^=_=`=a=b=c=d=g=h>P>X>Y>]>^Q,U&]Q1h,WQ5s1gR8h5tV*n$|*Z*oU*n$|*Z*oT5z1o5{S0P*i/nQ4w0]T8S4z:]Q+j%xQ0V*lQ1O+kQ1u,aQ6W1vQ8v6XQ:c8wR;^:d!U%Oi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Yx*R$v)e*S*u+V/v0d0e4R4g5R5S5W7p8U:R:x=p=}>OS0`*t0a#f<o#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^n<p<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=h!d=S(u)c*[*e.j.m.q/_/k/|0v1e3h4[4h4l5r7]7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[`=T3}7c7f7j9h:t:w;yS=_.l3iT=`7e9k!U%Qi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y|*T$v)e*U*t+V/g/v0d0e4R4g4|5R5S5W7p8U:R:x=p=}>OS0b*u0c#f<q#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^n<r<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=h!h=U(u)c*[*e.k.l.q/_/k/|0v1e3f3h4[4h4l5r7]7^7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[d=V3}7d7e7j9h9i:t:u:w;yS=a.m3jT=b7f9lrnOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_Q&f!UR,p&ornOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_R&f!UQ,Y&^R1d,RsnOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_Q1p,_S6R1s1tU8p6P6Q6US:_8r8sS;Y:^:aQ;m;ZR;w;nQ&m!VR,i&iR6_1|R:f8yW&Q|&V&W,OR1Z+vQ&r!WR,s&sR,y&xT2],x2_R,}&yQ,|&yR2f,}Q'y!{R-y'ySsOtQ#dXT%ps#dQ#OTR'{#OQ#RUR'}#RQ){$uR/`){Q#UVR(Q#UQ#XWU(W#X(X.QQ(X#YR.Q(YQ-^'YR2r-^Q.u(yS3m.u3nR3n.vQ-e'`R2v-eY!rQ'`-e1o5{R'j!rQ/Q)eR4S/QU#_W%h*YU(_#_(`.RQ(`#`R.R(ZQ-a']R2t-at`OXst!V!Z#d%m&i&k&r&t&u&w,s,x2[2_S#hZ%eU#r`#h.[R.[(jQ(k#jQ.X(gW.a(k.X3X7RQ3X.YR7R3YQ)n$lR/W)nQ$phR)t$pQ$`cU)a$`-|<jQ-|<WR<j)qQ/q*]W4c/q4d7t9sU4d/r/s/tS7t4e4fR9s7u$e*Q$v(u)c)e*[*e*t*u+Q+R+V.l.m.o.p.q/_/g/i/k/v/|0d0e0v1e3f3g3h3}4R4[4g4h4l4|5O5R5S5W5r7]7^7_7`7e7f7h7i7j7p7w7z8U8X8Z9h9i9j9t9|:R:S:t:u:v:w:x:};R;e;j;v;y=p=}>O>Z>[Q/z*eU4k/z4m7xQ4m/|R7x4lS*o$|*ZR0Y*ox*S$v)e*t*u+V/v0d0e4R4g5R5S5W7p8U:R:x=p=}>O!d.j(u)c*[*e.l.m.q/_/k/|0v1e3h4[4h4l5r7]7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[U/h*S.j7ca7c3}7e7f7j9h:t:w;yQ0a*tQ3i.lU4}0a3i9kR9k7e|*U$v)e*t*u+V/g/v0d0e4R4g4|5R5S5W7p8U:R:x=p=}>O!h.k(u)c*[*e.l.m.q/_/k/|0v1e3f3h4[4h4l5r7]7^7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[U/j*U.k7de7d3}7e7f7j9h9i:t:u:w;yQ0c*uQ3j.mU5P0c3j9lR9l7fQ*z%UR0g*zQ5]0vR8Y5]Q+_%kR0u+_Q5v1jS8j5v:[R:[8kQ,[&_R1m,[Q5{1oR8m5{Q1{,fS6]1{8zR8z6_Q1U+rW5h1U5j8a:VQ5j1XQ8a5iR:V8bQ+w&QR1[+wQ2_,xR6m2_YrOXst#dQ&v!ZQ+a%mQ,r&rQ,t&tQ,u&uQ,w&wQ2Y,sS2],x2_R6l2[Q%opQ&z!_Q&}!aQ'P!bQ'R!cQ'q!uQ+`%lQ+l%zQ,Q&XQ,h&mQ-P&|W-p'k's't'wQ-w'oQ0X*nQ1P+mQ1c,PS2O,i,lQ2g-OQ2h-RQ2i-SQ2}-oW3P-r-s-v-xQ5a1QQ5m1_Q5q1eQ6V1uQ6a2QQ6k2ZU6z3O3R3UQ6}3SQ8]5bQ8e5oQ8g5rQ8l5zQ8u6WQ8{6`S9[6{7PQ9^7OQ:W8cQ:b8vQ:g8|Q:n9]Q;U:XQ;]:cQ;a:oQ;l;VR;o;^Q%zyQ'd!iQ'o!uU+m%{%|%}Q-W'VU-k'e'f'gS-o'k'uQ0Q*jS1Q+n+oQ2o-YS2{-l-mQ3S-tS4p0R0UQ5b1RQ6v2uQ6y2|Q7O3TU7{4r4s4vQ9z7}R;O9{S$wi>PR*{%VU%Ui%V>PR0f*yQ$viS(u#v+iS)c$b$cQ)e$dQ*[$xS*e${*YQ*t%OQ*u%QQ+Q%^Q+R%_Q+V%cQ.l<oQ.m<qQ.o<uQ.p<wQ.q<yQ/_)yQ/g*RQ/i*TQ/k*VQ/v*aS/|*g/mQ0d*wQ0e*xl0v+f,V.f1i1q3c6S7W8q9b:`:r;[;dQ1e,SQ3f=SQ3g=UQ3h=XS3}<l<mQ4R/PS4[/d4^Q4g/xQ4h/yQ4l/{Q4|0`Q5O0bQ5R0iQ5S0jQ5W0oQ5r1fQ7]=]Q7^=_Q7_=aQ7`=cQ7e<pQ7f<rQ7h<vQ7i<xQ7j<zQ7p4_Q7w4jQ7z4oQ8U5QQ8X5[Q8Z5_Q9h=YQ9i=TQ9j=VQ9t7vQ9|8QQ:R8VQ:S8[Q:t=^Q:u=`Q:v=bQ:w=dQ:x9pQ:}9yQ;R:PQ;e=gQ;j;QQ;v;kQ;y=hQ=p>PQ=}>XQ>O>YQ>Z>]R>[>^Q+O%]Q.n<sR7g<tnpOXst!Z#d%m&r&t&u&w,s,x2[2_Q!fPS#fZ#oQ&|!`W'h!o*i0]4zQ(P#SQ)Q#{Q)r$nS,l&k&nQ,q&oQ-O&{S-T'T/nQ-g'bQ.x)OQ/[)sQ0s+]Q0y+gQ2W,pQ2y-iQ3a.gQ4W/VQ5U0lQ6Q1rQ6c2SQ6d2TQ6h2VQ6j2XQ6o2aQ7Z3dQ7m4TQ8s6TQ9P6eQ9Q6fQ9S6iQ9f7[Q:a8tR:k9T#[cOPXZst!Z!`!o#d#o#{%m&k&n&o&r&t&u&w&{'T'b)O*i+]+g,p,s,x-i.g/n0]0l1r2S2T2V2X2[2_2a3d4z6T6e6f6i7[8t9TQ#YWQ#eYQ%quQ%svS%uw!gS(S#W(VQ(Y#ZQ(t#uQ(y#xQ)R$OQ)S$PQ)T$QQ)U$RQ)V$SQ)W$TQ)X$UQ)Y$VQ)Z$WQ)[$XQ)^$ZQ)`$_Q)b$aQ)g$eW)q$n)s/V4TQ+d%tQ+x&RS-Z'X2pQ-x'rS-}(T.PQ.S(]Q.U(dQ.s(xQ.v(zQ.z<UQ.|<XQ.}<YQ/O<]Q/b)}Q0p+XQ2k-UQ2n-XQ3O-qQ3V.VQ3k.tQ3p<^Q3q<_Q3r<`Q3s<aQ3t<bQ3u<cQ3v<dQ3w<eQ3x<fQ3y<gQ3z<hQ3{.{Q3|<kQ4P<nQ4Q<{Q4X<iQ5X0rQ5c1SQ6u=OQ6{3QQ7Q3WQ7a3lQ7b=PQ7k=RQ7l=ZQ8k5wQ9X6sQ9]6|Q9g=[Q9m=eQ9n=fQ:o9_Q;W:ZQ;`:mQ<W#SR=v>SR#[WR'Z!el!tQ!r!v!y!z'`'l'm'n-e-u1o5{5}S'V!e-]U*j$|*Z*oS-Y'W'_S0U*k*qQ0^*rQ2u-cQ4v0[R4{0_R({#xQ!fQT-d'`-e]!qQ!r'`-e1o5{Q#p]R'i<VR)f$dY!uQ'`-e1o5{Q'k!rS'u!v!yS'w!z5}S-t'l'mQ-v'nR3T-uT#kZ%eS#jZ%eS%km,oU(g#h#i#lS.Y(h(iQ.^(jQ0t+^Q3Y.ZU3Z.[.]._S7S3[3]R9`7Td#^W#W#Z%h(T(^*Y+Z.T/mr#gZm#h#i#l%e(h(i(j+^.Z.[.]._3[3]7TS*]$x*bQ/t*^Q2U,oQ2l-VQ4`/pQ6q2dQ7s4aQ9W6rT=m'X+[V#aW%h*YU#`W%h*YS(U#W(^U(Z#Z+Z/mS-['X+[T.O(T.TV'^!e%i*ZQ$lfR)x$qT)m$l)nR4V/UT*_$x*bT*h${*YQ0w+fQ1g,VQ3_.fQ5t1iQ6P1qQ7X3cQ8r6SQ9c7WQ:^8qQ:p9bQ;Z:`Q;c:rQ;n;[R;q;dnqOXst!Z#d%m&r&t&u&w,s,x2[2_Q&l!VR,h&itmOXst!U!V!Z#d%m&i&r&t&u&w,s,x2[2_R,o&oT%lm,oR1k,XR,g&gQ&U|S+}&V&WR1^,OR+s&PT&p!W&sT&q!W&sT2^,x2_",
        nodeNames: "\u26a0 ArithOp ArithOp ?. JSXStartTag LineComment BlockComment Script Hashbang ExportDeclaration export Star as VariableName String Escape from ; default FunctionDeclaration async function VariableDefinition > < TypeParamList in out const TypeDefinition extends ThisType this LiteralType ArithOp Number BooleanLiteral TemplateType InterpolationEnd Interpolation InterpolationStart NullType null VoidType void TypeofType typeof MemberExpression . PropertyName [ TemplateString Escape Interpolation super RegExp ] ArrayExpression Spread , } { ObjectExpression Property async get set PropertyDefinition Block : NewTarget new NewExpression ) ( ArgList UnaryExpression delete LogicOp BitOp YieldExpression yield AwaitExpression await ParenthesizedExpression ClassExpression class ClassBody MethodDeclaration Decorator @ MemberExpression PrivatePropertyName CallExpression TypeArgList CompareOp < declare Privacy static abstract override PrivatePropertyDefinition PropertyDeclaration readonly accessor Optional TypeAnnotation Equals StaticBlock FunctionExpression ArrowFunction ParamList ParamList ArrayPattern ObjectPattern PatternProperty Privacy readonly Arrow MemberExpression BinaryExpression ArithOp ArithOp ArithOp ArithOp BitOp CompareOp instanceof satisfies CompareOp BitOp BitOp BitOp LogicOp LogicOp ConditionalExpression LogicOp LogicOp AssignmentExpression UpdateOp PostfixExpression CallExpression InstantiationExpression TaggedTemplateExpression DynamicImport import ImportMeta JSXElement JSXSelfCloseEndTag JSXSelfClosingTag JSXIdentifier JSXBuiltin JSXIdentifier JSXNamespacedName JSXMemberExpression JSXSpreadAttribute JSXAttribute JSXAttributeValue JSXEscape JSXEndTag JSXOpenTag JSXFragmentTag JSXText JSXEscape JSXStartCloseTag JSXCloseTag PrefixCast < ArrowFunction TypeParamList SequenceExpression InstantiationExpression KeyofType keyof UniqueType unique ImportType InferredType infer TypeName ParenthesizedType FunctionSignature ParamList NewSignature IndexedType TupleType Label ArrayType ReadonlyType ObjectType MethodType PropertyType IndexSignature PropertyDefinition CallSignature TypePredicate asserts is NewSignature new UnionType LogicOp IntersectionType LogicOp ConditionalType ParameterizedType ClassDeclaration abstract implements type VariableDeclaration let var using TypeAliasDeclaration InterfaceDeclaration interface EnumDeclaration enum EnumBody NamespaceDeclaration namespace module AmbientDeclaration declare GlobalDeclaration global ClassDeclaration ClassBody AmbientFunctionDeclaration ExportGroup VariableName VariableName ImportDeclaration defer ImportGroup ForStatement for ForSpec ForInSpec ForOfSpec of WhileStatement while WithStatement with DoStatement do IfStatement if else SwitchStatement switch SwitchBody CaseLabel case DefaultLabel TryStatement try CatchClause catch FinallyClause finally ReturnStatement return ThrowStatement throw BreakStatement break ContinueStatement continue DebuggerStatement debugger LabeledStatement ExpressionStatement SingleExpression SingleClassItem",
        maxTerm: 380,
        context: Xe,
        nodeProps: [
          ["isolate", -8, 5, 6, 14, 37, 39, 51, 53, 55, ""],
          ["group", -26, 9, 17, 19, 68, 207, 211, 215, 216, 218, 221, 224, 234, 237, 243, 245, 247, 249, 252, 258, 264, 266, 268, 270, 272, 274, 275, "Statement", -34, 13, 14, 32, 35, 36, 42, 51, 54, 55, 57, 62, 70, 72, 76, 80, 82, 84, 85, 110, 111, 120, 121, 136, 139, 141, 142, 143, 144, 145, 147, 148, 167, 169, 171, "Expression", -23, 31, 33, 37, 41, 43, 45, 173, 175, 177, 178, 180, 181, 182, 184, 185, 186, 188, 189, 190, 201, 203, 205, 206, "Type", -3, 88, 103, 109, "ClassItem"],
          ["openedBy", 23, "<", 38, "InterpolationStart", 56, "[", 60, "{", 73, "(", 160, "JSXStartCloseTag"],
          ["closedBy", -2, 24, 168, ">", 40, "InterpolationEnd", 50, "]", 61, "}", 74, ")", 165, "JSXEndTag"]
        ],
        propSources: [We],
        skippedNodes: [0, 5, 6, 278],
        repeatNodeCount: 37,
        tokenData: "$Fq07[R!bOX%ZXY+gYZ-yZ[+g[]%Z]^.c^p%Zpq+gqr/mrs3cst:_tuEruvJSvwLkwx! Yxy!'iyz!(sz{!)}{|!,q|}!.O}!O!,q!O!P!/Y!P!Q!9j!Q!R#:O!R![#<_![!]#I_!]!^#Jk!^!_#Ku!_!`$![!`!a$$v!a!b$*T!b!c$,r!c!}Er!}#O$-|#O#P$/W#P#Q$4o#Q#R$5y#R#SEr#S#T$7W#T#o$8b#o#p$<r#p#q$=h#q#r$>x#r#s$@U#s$f%Z$f$g+g$g#BYEr#BY#BZ$A`#BZ$ISEr$IS$I_$A`$I_$I|Er$I|$I}$Dk$I}$JO$Dk$JO$JTEr$JT$JU$A`$JU$KVEr$KV$KW$A`$KW&FUEr&FU&FV$A`&FV;'SEr;'S;=`I|<%l?HTEr?HT?HU$A`?HUOEr(n%d_$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z&j&hT$i&jO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c&j&zP;=`<%l&c'|'U]$i&j(Z!bOY&}YZ&cZw&}wx&cx!^&}!^!_'}!_#O&}#O#P&c#P#o&}#o#p'}#p;'S&};'S;=`(l<%lO&}!b(SU(Z!bOY'}Zw'}x#O'}#P;'S'};'S;=`(f<%lO'}!b(iP;=`<%l'}'|(oP;=`<%l&}'[(y]$i&j(WpOY(rYZ&cZr(rrs&cs!^(r!^!_)r!_#O(r#O#P&c#P#o(r#o#p)r#p;'S(r;'S;=`*a<%lO(rp)wU(WpOY)rZr)rs#O)r#P;'S)r;'S;=`*Z<%lO)rp*^P;=`<%l)r'[*dP;=`<%l(r#S*nX(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g#S+^P;=`<%l*g(n+dP;=`<%l%Z07[+rq$i&j(Wp(Z!b'|0/lOX%ZXY+gYZ&cZ[+g[p%Zpq+gqr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p$f%Z$f$g+g$g#BY%Z#BY#BZ+g#BZ$IS%Z$IS$I_+g$I_$JT%Z$JT$JU+g$JU$KV%Z$KV$KW+g$KW&FU%Z&FU&FV+g&FV;'S%Z;'S;=`+a<%l?HT%Z?HT?HU+g?HUO%Z07[.ST(X#S$i&j'}0/lO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c07[.n_$i&j(Wp(Z!b'}0/lOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z)3p/x`$i&j!p),Q(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`0z!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW1V`#v(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`2X!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW2d_#v(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'At3l_(V':f$i&j(Z!bOY4kYZ5qZr4krs7nsw4kwx5qx!^4k!^!_8p!_#O4k#O#P5q#P#o4k#o#p8p#p;'S4k;'S;=`:X<%lO4k(^4r_$i&j(Z!bOY4kYZ5qZr4krs7nsw4kwx5qx!^4k!^!_8p!_#O4k#O#P5q#P#o4k#o#p8p#p;'S4k;'S;=`:X<%lO4k&z5vX$i&jOr5qrs6cs!^5q!^!_6y!_#o5q#o#p6y#p;'S5q;'S;=`7h<%lO5q&z6jT$d`$i&jO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c`6|TOr6yrs7]s;'S6y;'S;=`7b<%lO6y`7bO$d``7eP;=`<%l6y&z7kP;=`<%l5q(^7w]$d`$i&j(Z!bOY&}YZ&cZw&}wx&cx!^&}!^!_'}!_#O&}#O#P&c#P#o&}#o#p'}#p;'S&};'S;=`(l<%lO&}!r8uZ(Z!bOY8pYZ6yZr8prs9hsw8pwx6yx#O8p#O#P6y#P;'S8p;'S;=`:R<%lO8p!r9oU$d`(Z!bOY'}Zw'}x#O'}#P;'S'};'S;=`(f<%lO'}!r:UP;=`<%l8p(^:[P;=`<%l4k%9[:hh$i&j(Wp(Z!bOY%ZYZ&cZq%Zqr<Srs&}st%ZtuCruw%Zwx(rx!^%Z!^!_*g!_!c%Z!c!}Cr!}#O%Z#O#P&c#P#R%Z#R#SCr#S#T%Z#T#oCr#o#p*g#p$g%Z$g;'SCr;'S;=`El<%lOCr(r<__WS$i&j(Wp(Z!bOY<SYZ&cZr<Srs=^sw<Swx@nx!^<S!^!_Bm!_#O<S#O#P>`#P#o<S#o#pBm#p;'S<S;'S;=`Cl<%lO<S(Q=g]WS$i&j(Z!bOY=^YZ&cZw=^wx>`x!^=^!^!_?q!_#O=^#O#P>`#P#o=^#o#p?q#p;'S=^;'S;=`@h<%lO=^&n>gXWS$i&jOY>`YZ&cZ!^>`!^!_?S!_#o>`#o#p?S#p;'S>`;'S;=`?k<%lO>`S?XSWSOY?SZ;'S?S;'S;=`?e<%lO?SS?hP;=`<%l?S&n?nP;=`<%l>`!f?xWWS(Z!bOY?qZw?qwx?Sx#O?q#O#P?S#P;'S?q;'S;=`@b<%lO?q!f@eP;=`<%l?q(Q@kP;=`<%l=^'`@w]WS$i&j(WpOY@nYZ&cZr@nrs>`s!^@n!^!_Ap!_#O@n#O#P>`#P#o@n#o#pAp#p;'S@n;'S;=`Bg<%lO@ntAwWWS(WpOYApZrAprs?Ss#OAp#O#P?S#P;'SAp;'S;=`Ba<%lOAptBdP;=`<%lAp'`BjP;=`<%l@n#WBvYWS(Wp(Z!bOYBmZrBmrs?qswBmwxApx#OBm#O#P?S#P;'SBm;'S;=`Cf<%lOBm#WCiP;=`<%lBm(rCoP;=`<%l<S%9[C}i$i&j(o%1l(Wp(Z!bOY%ZYZ&cZr%Zrs&}st%ZtuCruw%Zwx(rx!Q%Z!Q![Cr![!^%Z!^!_*g!_!c%Z!c!}Cr!}#O%Z#O#P&c#P#R%Z#R#SCr#S#T%Z#T#oCr#o#p*g#p$g%Z$g;'SCr;'S;=`El<%lOCr%9[EoP;=`<%lCr07[FRk$i&j(Wp(Z!b$]#t(T,2j(e$I[OY%ZYZ&cZr%Zrs&}st%ZtuEruw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Er![!^%Z!^!_*g!_!c%Z!c!}Er!}#O%Z#O#P&c#P#R%Z#R#SEr#S#T%Z#T#oEr#o#p*g#p$g%Z$g;'SEr;'S;=`I|<%lOEr+dHRk$i&j(Wp(Z!b$]#tOY%ZYZ&cZr%Zrs&}st%ZtuGvuw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Gv![!^%Z!^!_*g!_!c%Z!c!}Gv!}#O%Z#O#P&c#P#R%Z#R#SGv#S#T%Z#T#oGv#o#p*g#p$g%Z$g;'SGv;'S;=`Iv<%lOGv+dIyP;=`<%lGv07[JPP;=`<%lEr(KWJ_`$i&j(Wp(Z!b#p(ChOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KWKl_$i&j$Q(Ch(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z,#xLva(z+JY$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sv%ZvwM{wx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KWNW`$i&j#z(Ch(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'At! c_(Y';W$i&j(WpOY!!bYZ!#hZr!!brs!#hsw!!bwx!$xx!^!!b!^!_!%z!_#O!!b#O#P!#h#P#o!!b#o#p!%z#p;'S!!b;'S;=`!'c<%lO!!b'l!!i_$i&j(WpOY!!bYZ!#hZr!!brs!#hsw!!bwx!$xx!^!!b!^!_!%z!_#O!!b#O#P!#h#P#o!!b#o#p!%z#p;'S!!b;'S;=`!'c<%lO!!b&z!#mX$i&jOw!#hwx6cx!^!#h!^!_!$Y!_#o!#h#o#p!$Y#p;'S!#h;'S;=`!$r<%lO!#h`!$]TOw!$Ywx7]x;'S!$Y;'S;=`!$l<%lO!$Y`!$oP;=`<%l!$Y&z!$uP;=`<%l!#h'l!%R]$d`$i&j(WpOY(rYZ&cZr(rrs&cs!^(r!^!_)r!_#O(r#O#P&c#P#o(r#o#p)r#p;'S(r;'S;=`*a<%lO(r!Q!&PZ(WpOY!%zYZ!$YZr!%zrs!$Ysw!%zwx!&rx#O!%z#O#P!$Y#P;'S!%z;'S;=`!']<%lO!%z!Q!&yU$d`(WpOY)rZr)rs#O)r#P;'S)r;'S;=`*Z<%lO)r!Q!'`P;=`<%l!%z'l!'fP;=`<%l!!b/5|!'t_!l/.^$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z#&U!)O_!k!Lf$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z-!n!*[b$i&j(Wp(Z!b(U%&f#q(ChOY%ZYZ&cZr%Zrs&}sw%Zwx(rxz%Zz{!+d{!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW!+o`$i&j(Wp(Z!b#n(ChOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z+;x!,|`$i&j(Wp(Z!br+4YOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z,$U!.Z_!]+Jf$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[!/ec$i&j(Wp(Z!b!Q.2^OY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!0p!P!Q%Z!Q![!3Y![!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z#%|!0ya$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!2O!P!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z#%|!2Z_![!L^$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!3eg$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![!3Y![!^%Z!^!_*g!_!g%Z!g!h!4|!h#O%Z#O#P&c#P#R%Z#R#S!3Y#S#X%Z#X#Y!4|#Y#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!5Vg$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx{%Z{|!6n|}%Z}!O!6n!O!Q%Z!Q![!8S![!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S!8S#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!6wc$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![!8S![!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S!8S#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!8_c$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![!8S![!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S!8S#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[!9uf$i&j(Wp(Z!b#o(ChOY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcxz!;Zz{#-}{!P!;Z!P!Q#/d!Q!^!;Z!^!_#(i!_!`#7S!`!a#8i!a!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z?O!;fb$i&j(Wp(Z!b!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z>^!<w`$i&j(Z!b!X7`OY!<nYZ&cZw!<nwx!=yx!P!<n!P!Q!Eq!Q!^!<n!^!_!Gr!_!}!<n!}#O!KS#O#P!Dy#P#o!<n#o#p!Gr#p;'S!<n;'S;=`!L]<%lO!<n<z!>Q^$i&j!X7`OY!=yYZ&cZ!P!=y!P!Q!>|!Q!^!=y!^!_!@c!_!}!=y!}#O!CW#O#P!Dy#P#o!=y#o#p!@c#p;'S!=y;'S;=`!Ek<%lO!=y<z!?Td$i&j!X7`O!^&c!_#W&c#W#X!>|#X#Z&c#Z#[!>|#[#]&c#]#^!>|#^#a&c#a#b!>|#b#g&c#g#h!>|#h#i&c#i#j!>|#j#k!>|#k#m&c#m#n!>|#n#o&c#p;'S&c;'S;=`&w<%lO&c7`!@hX!X7`OY!@cZ!P!@c!P!Q!AT!Q!}!@c!}#O!Ar#O#P!Bq#P;'S!@c;'S;=`!CQ<%lO!@c7`!AYW!X7`#W#X!AT#Z#[!AT#]#^!AT#a#b!AT#g#h!AT#i#j!AT#j#k!AT#m#n!AT7`!AuVOY!ArZ#O!Ar#O#P!B[#P#Q!@c#Q;'S!Ar;'S;=`!Bk<%lO!Ar7`!B_SOY!ArZ;'S!Ar;'S;=`!Bk<%lO!Ar7`!BnP;=`<%l!Ar7`!BtSOY!@cZ;'S!@c;'S;=`!CQ<%lO!@c7`!CTP;=`<%l!@c<z!C][$i&jOY!CWYZ&cZ!^!CW!^!_!Ar!_#O!CW#O#P!DR#P#Q!=y#Q#o!CW#o#p!Ar#p;'S!CW;'S;=`!Ds<%lO!CW<z!DWX$i&jOY!CWYZ&cZ!^!CW!^!_!Ar!_#o!CW#o#p!Ar#p;'S!CW;'S;=`!Ds<%lO!CW<z!DvP;=`<%l!CW<z!EOX$i&jOY!=yYZ&cZ!^!=y!^!_!@c!_#o!=y#o#p!@c#p;'S!=y;'S;=`!Ek<%lO!=y<z!EnP;=`<%l!=y>^!Ezl$i&j(Z!b!X7`OY&}YZ&cZw&}wx&cx!^&}!^!_'}!_#O&}#O#P&c#P#W&}#W#X!Eq#X#Z&}#Z#[!Eq#[#]&}#]#^!Eq#^#a&}#a#b!Eq#b#g&}#g#h!Eq#h#i&}#i#j!Eq#j#k!Eq#k#m&}#m#n!Eq#n#o&}#o#p'}#p;'S&};'S;=`(l<%lO&}8r!GyZ(Z!b!X7`OY!GrZw!Grwx!@cx!P!Gr!P!Q!Hl!Q!}!Gr!}#O!JU#O#P!Bq#P;'S!Gr;'S;=`!J|<%lO!Gr8r!Hse(Z!b!X7`OY'}Zw'}x#O'}#P#W'}#W#X!Hl#X#Z'}#Z#[!Hl#[#]'}#]#^!Hl#^#a'}#a#b!Hl#b#g'}#g#h!Hl#h#i'}#i#j!Hl#j#k!Hl#k#m'}#m#n!Hl#n;'S'};'S;=`(f<%lO'}8r!JZX(Z!bOY!JUZw!JUwx!Arx#O!JU#O#P!B[#P#Q!Gr#Q;'S!JU;'S;=`!Jv<%lO!JU8r!JyP;=`<%l!JU8r!KPP;=`<%l!Gr>^!KZ^$i&j(Z!bOY!KSYZ&cZw!KSwx!CWx!^!KS!^!_!JU!_#O!KS#O#P!DR#P#Q!<n#Q#o!KS#o#p!JU#p;'S!KS;'S;=`!LV<%lO!KS>^!LYP;=`<%l!KS>^!L`P;=`<%l!<n=l!Ll`$i&j(Wp!X7`OY!LcYZ&cZr!Lcrs!=ys!P!Lc!P!Q!Mn!Q!^!Lc!^!_# o!_!}!Lc!}#O#%P#O#P!Dy#P#o!Lc#o#p# o#p;'S!Lc;'S;=`#&Y<%lO!Lc=l!Mwl$i&j(Wp!X7`OY(rYZ&cZr(rrs&cs!^(r!^!_)r!_#O(r#O#P&c#P#W(r#W#X!Mn#X#Z(r#Z#[!Mn#[#](r#]#^!Mn#^#a(r#a#b!Mn#b#g(r#g#h!Mn#h#i(r#i#j!Mn#j#k!Mn#k#m(r#m#n!Mn#n#o(r#o#p)r#p;'S(r;'S;=`*a<%lO(r8Q# vZ(Wp!X7`OY# oZr# ors!@cs!P# o!P!Q#!i!Q!}# o!}#O#$R#O#P!Bq#P;'S# o;'S;=`#$y<%lO# o8Q#!pe(Wp!X7`OY)rZr)rs#O)r#P#W)r#W#X#!i#X#Z)r#Z#[#!i#[#])r#]#^#!i#^#a)r#a#b#!i#b#g)r#g#h#!i#h#i)r#i#j#!i#j#k#!i#k#m)r#m#n#!i#n;'S)r;'S;=`*Z<%lO)r8Q#$WX(WpOY#$RZr#$Rrs!Ars#O#$R#O#P!B[#P#Q# o#Q;'S#$R;'S;=`#$s<%lO#$R8Q#$vP;=`<%l#$R8Q#$|P;=`<%l# o=l#%W^$i&j(WpOY#%PYZ&cZr#%Prs!CWs!^#%P!^!_#$R!_#O#%P#O#P!DR#P#Q!Lc#Q#o#%P#o#p#$R#p;'S#%P;'S;=`#&S<%lO#%P=l#&VP;=`<%l#%P=l#&]P;=`<%l!Lc?O#&kn$i&j(Wp(Z!b!X7`OY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#W%Z#W#X#&`#X#Z%Z#Z#[#&`#[#]%Z#]#^#&`#^#a%Z#a#b#&`#b#g%Z#g#h#&`#h#i%Z#i#j#&`#j#k#&`#k#m%Z#m#n#&`#n#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z9d#(r](Wp(Z!b!X7`OY#(iZr#(irs!Grsw#(iwx# ox!P#(i!P!Q#)k!Q!}#(i!}#O#+`#O#P!Bq#P;'S#(i;'S;=`#,`<%lO#(i9d#)th(Wp(Z!b!X7`OY*gZr*grs'}sw*gwx)rx#O*g#P#W*g#W#X#)k#X#Z*g#Z#[#)k#[#]*g#]#^#)k#^#a*g#a#b#)k#b#g*g#g#h#)k#h#i*g#i#j#)k#j#k#)k#k#m*g#m#n#)k#n;'S*g;'S;=`+Z<%lO*g9d#+gZ(Wp(Z!bOY#+`Zr#+`rs!JUsw#+`wx#$Rx#O#+`#O#P!B[#P#Q#(i#Q;'S#+`;'S;=`#,Y<%lO#+`9d#,]P;=`<%l#+`9d#,cP;=`<%l#(i?O#,o`$i&j(Wp(Z!bOY#,fYZ&cZr#,frs!KSsw#,fwx#%Px!^#,f!^!_#+`!_#O#,f#O#P!DR#P#Q!;Z#Q#o#,f#o#p#+`#p;'S#,f;'S;=`#-q<%lO#,f?O#-tP;=`<%l#,f?O#-zP;=`<%l!;Z07[#.[b$i&j(Wp(Z!b(O0/l!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z07[#/o_$i&j(Wp(Z!bT0/lOY#/dYZ&cZr#/drs#0nsw#/dwx#4Ox!^#/d!^!_#5}!_#O#/d#O#P#1p#P#o#/d#o#p#5}#p;'S#/d;'S;=`#6|<%lO#/d06j#0w]$i&j(Z!bT0/lOY#0nYZ&cZw#0nwx#1px!^#0n!^!_#3R!_#O#0n#O#P#1p#P#o#0n#o#p#3R#p;'S#0n;'S;=`#3x<%lO#0n05W#1wX$i&jT0/lOY#1pYZ&cZ!^#1p!^!_#2d!_#o#1p#o#p#2d#p;'S#1p;'S;=`#2{<%lO#1p0/l#2iST0/lOY#2dZ;'S#2d;'S;=`#2u<%lO#2d0/l#2xP;=`<%l#2d05W#3OP;=`<%l#1p01O#3YW(Z!bT0/lOY#3RZw#3Rwx#2dx#O#3R#O#P#2d#P;'S#3R;'S;=`#3r<%lO#3R01O#3uP;=`<%l#3R06j#3{P;=`<%l#0n05x#4X]$i&j(WpT0/lOY#4OYZ&cZr#4Ors#1ps!^#4O!^!_#5Q!_#O#4O#O#P#1p#P#o#4O#o#p#5Q#p;'S#4O;'S;=`#5w<%lO#4O00^#5XW(WpT0/lOY#5QZr#5Qrs#2ds#O#5Q#O#P#2d#P;'S#5Q;'S;=`#5q<%lO#5Q00^#5tP;=`<%l#5Q05x#5zP;=`<%l#4O01p#6WY(Wp(Z!bT0/lOY#5}Zr#5}rs#3Rsw#5}wx#5Qx#O#5}#O#P#2d#P;'S#5};'S;=`#6v<%lO#5}01p#6yP;=`<%l#5}07[#7PP;=`<%l#/d)3h#7ab$i&j$Q(Ch(Wp(Z!b!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;ZAt#8vb$Z#t$i&j(Wp(Z!b!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z'Ad#:Zp$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!3Y!P!Q%Z!Q![#<_![!^%Z!^!_*g!_!g%Z!g!h!4|!h#O%Z#O#P&c#P#R%Z#R#S#<_#S#U%Z#U#V#?i#V#X%Z#X#Y!4|#Y#b%Z#b#c#>_#c#d#Bq#d#l%Z#l#m#Es#m#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#<jk$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!3Y!P!Q%Z!Q![#<_![!^%Z!^!_*g!_!g%Z!g!h!4|!h#O%Z#O#P&c#P#R%Z#R#S#<_#S#X%Z#X#Y!4|#Y#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#>j_$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#?rd$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!R#AQ!R!S#AQ!S!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#AQ#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#A]f$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!R#AQ!R!S#AQ!S!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#AQ#S#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#Bzc$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!Y#DV!Y!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#DV#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#Dbe$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!Y#DV!Y!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#DV#S#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#E|g$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![#Ge![!^%Z!^!_*g!_!c%Z!c!i#Ge!i#O%Z#O#P&c#P#R%Z#R#S#Ge#S#T%Z#T#Z#Ge#Z#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#Gpi$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![#Ge![!^%Z!^!_*g!_!c%Z!c!i#Ge!i#O%Z#O#P&c#P#R%Z#R#S#Ge#S#T%Z#T#Z#Ge#Z#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z*)x#Il_!g$b$i&j$O)Lv(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z)[#Jv_al$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z04f#LS^h#)`#R-<U(Wp(Z!b$n7`OY*gZr*grs'}sw*gwx)rx!P*g!P!Q#MO!Q!^*g!^!_#Mt!_!`$ f!`#O*g#P;'S*g;'S;=`+Z<%lO*g(n#MXX$k&j(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g(El#M}Z#r(Ch(Wp(Z!bOY*gZr*grs'}sw*gwx)rx!_*g!_!`#Np!`#O*g#P;'S*g;'S;=`+Z<%lO*g(El#NyX$Q(Ch(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g(El$ oX#s(Ch(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g*)x$!ga#`*!Y$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`0z!`!a$#l!a#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(K[$#w_#k(Cl$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z*)x$%Vag!*r#s(Ch$f#|$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`$&[!`!a$'f!a#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$&g_#s(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$'qa#r(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`!a$(v!a#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$)R`#r(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(Kd$*`a(r(Ct$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!a%Z!a!b$+e!b#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$+p`$i&j#{(Ch(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z%#`$,}_!|$Ip$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z04f$.X_!S0,v$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(n$/]Z$i&jO!^$0O!^!_$0f!_#i$0O#i#j$0k#j#l$0O#l#m$2^#m#o$0O#o#p$0f#p;'S$0O;'S;=`$4i<%lO$0O(n$0VT_#S$i&jO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c#S$0kO_#S(n$0p[$i&jO!Q&c!Q![$1f![!^&c!_!c&c!c!i$1f!i#T&c#T#Z$1f#Z#o&c#o#p$3|#p;'S&c;'S;=`&w<%lO&c(n$1kZ$i&jO!Q&c!Q![$2^![!^&c!_!c&c!c!i$2^!i#T&c#T#Z$2^#Z#o&c#p;'S&c;'S;=`&w<%lO&c(n$2cZ$i&jO!Q&c!Q![$3U![!^&c!_!c&c!c!i$3U!i#T&c#T#Z$3U#Z#o&c#p;'S&c;'S;=`&w<%lO&c(n$3ZZ$i&jO!Q&c!Q![$0O![!^&c!_!c&c!c!i$0O!i#T&c#T#Z$0O#Z#o&c#p;'S&c;'S;=`&w<%lO&c#S$4PR!Q![$4Y!c!i$4Y#T#Z$4Y#S$4]S!Q![$4Y!c!i$4Y#T#Z$4Y#q#r$0f(n$4lP;=`<%l$0O#1[$4z_!Y#)l$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$6U`#x(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z+;p$7c_$i&j(Wp(Z!b(a+4QOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[$8qk$i&j(Wp(Z!b(T,2j$_#t(e$I[OY%ZYZ&cZr%Zrs&}st%Ztu$8buw%Zwx(rx}%Z}!O$:f!O!Q%Z!Q![$8b![!^%Z!^!_*g!_!c%Z!c!}$8b!}#O%Z#O#P&c#P#R%Z#R#S$8b#S#T%Z#T#o$8b#o#p*g#p$g%Z$g;'S$8b;'S;=`$<l<%lO$8b+d$:qk$i&j(Wp(Z!b$_#tOY%ZYZ&cZr%Zrs&}st%Ztu$:fuw%Zwx(rx}%Z}!O$:f!O!Q%Z!Q![$:f![!^%Z!^!_*g!_!c%Z!c!}$:f!}#O%Z#O#P&c#P#R%Z#R#S$:f#S#T%Z#T#o$:f#o#p*g#p$g%Z$g;'S$:f;'S;=`$<f<%lO$:f+d$<iP;=`<%l$:f07[$<oP;=`<%l$8b#Jf$<{X!_#Hb(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g,#x$=sa(y+JY$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p#q$+e#q;'S%Z;'S;=`+a<%lO%Z)>v$?V_!^(CdvBr$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z?O$@a_!q7`$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[$Aq|$i&j(Wp(Z!b'|0/l$]#t(T,2j(e$I[OX%ZXY+gYZ&cZ[+g[p%Zpq+gqr%Zrs&}st%ZtuEruw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Er![!^%Z!^!_*g!_!c%Z!c!}Er!}#O%Z#O#P&c#P#R%Z#R#SEr#S#T%Z#T#oEr#o#p*g#p$f%Z$f$g+g$g#BYEr#BY#BZ$A`#BZ$ISEr$IS$I_$A`$I_$JTEr$JT$JU$A`$JU$KVEr$KV$KW$A`$KW&FUEr&FU&FV$A`&FV;'SEr;'S;=`I|<%l?HTEr?HT?HU$A`?HUOEr07[$D|k$i&j(Wp(Z!b'}0/l$]#t(T,2j(e$I[OY%ZYZ&cZr%Zrs&}st%ZtuEruw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Er![!^%Z!^!_*g!_!c%Z!c!}Er!}#O%Z#O#P&c#P#R%Z#R#SEr#S#T%Z#T#oEr#o#p*g#p$g%Z$g;'SEr;'S;=`I|<%lOEr",
        tokenizers: [Ge, Ve, ye, Ce, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, le, new ie("$S~RRtu[#O#Pg#S#T#|~_P#o#pb~gOx~~jVO#i!P#i#j!U#j#l!P#l#m!q#m;'S!P;'S;=`#v<%lO!P~!UO!U~~!XS!Q![!e!c!i!e#T#Z!e#o#p#Z~!hR!Q![!q!c!i!q#T#Z!q~!tR!Q![!}!c!i!}#T#Z!}~#QR!Q![!P!c!i!P#T#Z!P~#^R!Q![#g!c!i#g#T#Z#g~#jS!Q![#g!c!i#g#T#Z#g#q#r!P~#yP;=`<%l!P~$RO(c~~", 141, 340), new ie("j~RQYZXz{^~^O(Q~~aP!P!Qd~iO(R~~", 25, 323)],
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
          get: ee => Ye[ee] || -1
        }, {
          term: 343,
          get: ee => Te[ee] || -1
        }, {
          term: 95,
          get: ee => xe[ee] || -1
        }],
        tokenPrec: 15201
      });
    var qe = Pe(55002),
      ze = Pe(54978),
      pe = Pe(54986),
      ce = Pe(54969);
    const je = [(0, ce.p)("function ${name}(${params}) {\n\t${}\n}", {
        label: "function",
        detail: "definition",
        type: "keyword"
      }), (0, ce.p)("for (let ${index} = 0; ${index} < ${bound}; ${index}++) {\n\t${}\n}", {
        label: "for",
        detail: "loop",
        type: "keyword"
      }), (0, ce.p)("for (let ${name} of ${collection}) {\n\t${}\n}", {
        label: "for",
        detail: "of loop",
        type: "keyword"
      }), (0, ce.p)("do {\n\t${}\n} while (${})", {
        label: "do",
        detail: "loop",
        type: "keyword"
      }), (0, ce.p)("while (${}) {\n\t${}\n}", {
        label: "while",
        detail: "loop",
        type: "keyword"
      }), (0, ce.p)("try {\n\t${}\n} catch (${error}) {\n\t${}\n}", {
        label: "try",
        detail: "/ catch block",
        type: "keyword"
      }), (0, ce.p)("if (${}) {\n\t${}\n}", {
        label: "if",
        detail: "block",
        type: "keyword"
      }), (0, ce.p)("if (${}) {\n\t${}\n} else {\n\t${}\n}", {
        label: "if",
        detail: "/ else block",
        type: "keyword"
      }), (0, ce.p)("class ${name} {\n\tconstructor(${params}) {\n\t\t${}\n\t}\n}", {
        label: "class",
        detail: "definition",
        type: "keyword"
      }), (0, ce.p)('import {${names}} from "${module}"\n${}', {
        label: "import",
        detail: "named",
        type: "keyword"
      }), (0, ce.p)('import ${name} from "${module}"\n${}', {
        label: "import",
        detail: "default",
        type: "keyword"
      })],
      se = je.concat([(0, ce.p)("interface ${name} {\n\t${}\n}", {
        label: "interface",
        detail: "definition",
        type: "keyword"
      }), (0, ce.p)("type ${name} = ${type}", {
        label: "type",
        detail: "definition",
        type: "keyword"
      }), (0, ce.p)("enum ${name} {\n\t${}\n}", {
        label: "enum",
        detail: "definition",
        type: "keyword"
      })]),
      he = new Be.r,
      te = new Set(["Script", "Block", "FunctionExpression", "FunctionDeclaration", "ArrowFunction", "MethodDeclaration", "ForStatement"]);

    function eM(ee) {
      return (Me, Pe) => {
        let Be = Me.node.getChild("VariableDefinition");
        return Be && Pe(Be, ee), !0
      }
    }
    const MM = ["FunctionDeclaration"],
      PM = {
        FunctionDeclaration: eM("function"),
        ClassDeclaration: eM("class"),
        ClassExpression: () => !0,
        EnumDeclaration: eM("constant"),
        TypeAliasDeclaration: eM("type"),
        NamespaceDeclaration: eM("namespace"),
        VariableDefinition(ee, Me) {
          ee.matchContext(MM) || Me(ee, "variable")
        },
        TypeDefinition(ee, Me) {
          Me(ee, "type")
        },
        __proto__: null
      };

    function BM(ee, Me) {
      let Pe = he.get(Me);
      if (Pe) return Pe;
      let fe = [],
        Ee = !0;

      function Ne(Me, Pe) {
        let Be = ee.sliceString(Me.from, Me.to);
        fe.push({
          label: Be,
          type: Pe
        })
      }
      return Me.cursor(Be.h.IncludeAnonymous).iterate((Me => {
        if (Ee) Ee = !1;
        else if (Me.name) {
          let ee = PM[Me.name];
          if (ee && ee(Me, Ne) || te.has(Me.name)) return !1
        } else if (Me.to - Me.from > 8192) {
          for (let Pe of BM(ee, Me.node)) fe.push(Pe);
          return !1
        }
      })), he.set(Me, fe), fe
    }
    const fM = /^[\w$\xa1-\uffff][\w$\d\xa1-\uffff]*$/,
      EM = ["TemplateString", "String", "RegExp", "LineComment", "BlockComment", "VariableDefinition", "TypeDefinition", "Label", "PropertyDefinition", "PropertyName", "PrivatePropertyDefinition", "PrivatePropertyName", "JSXText", "JSXAttributeValue", "JSXOpenTag", "JSXCloseTag", "JSXSelfClosingTag", ".", "?."];

    function NM(ee) {
      let Me = (0, qe.kb)(ee.state).resolveInner(ee.pos, -1);
      if (EM.indexOf(Me.name) > -1) return null;
      let Pe = "VariableName" == Me.name || Me.to - Me.from < 20 && fM.test(ee.state.sliceDoc(Me.from, Me.to));
      if (!Pe && !ee.explicit) return null;
      let Be = [];
      for (let fe = Me; fe; fe = fe.parent) te.has(fe.name) && (Be = Be.concat(BM(ee.state.doc, fe)));
      return {
        options: Be,
        from: Pe ? Me.from : ee.pos,
        validFor: fM
      }
    }
    const QM = qe.i.define({
        name: "javascript",
        parser: He.configure({
          props: [qe.T.add({
            IfStatement: (0, qe.p)({
              except: /^\s*({|else\b)/
            }),
            TryStatement: (0, qe.p)({
              except: /^\s*({|catch\b|finally\b)/
            }),
            LabeledStatement: qe.y,
            SwitchBody: ee => {
              let Me = ee.textAfter,
                Pe = /^\s*\}/.test(Me),
                Be = /^\s*(case|default)\b/.test(Me);
              return ee.baseIndent + (Pe ? 0 : Be ? 1 : 2) * ee.unit
            },
            Block: (0, qe.v)({
              closing: "}"
            }),
            ArrowFunction: ee => ee.baseIndent + ee.unit,
            "TemplateString BlockComment": () => null,
            "Statement Property": (0, qe.p)({
              except: /^\s*{/
            }),
            JSXElement(ee) {
              let Me = /^\s*<\//.test(ee.textAfter);
              return ee.lineIndent(ee.node.from) + (Me ? 0 : ee.unit)
            },
            JSXEscape(ee) {
              let Me = /\s*\}/.test(ee.textAfter);
              return ee.lineIndent(ee.node.from) + (Me ? 0 : ee.unit)
            },
            "JSXOpenTag JSXSelfClosingTag": ee => ee.column(ee.node.from) + ee.unit
          }), qe.L.add({
            "Block ClassBody SwitchBody EnumBody ObjectExpression ArrayExpression ObjectType": qe.E,
            BlockComment: ee => ({
              from: ee.from + 2,
              to: ee.to - 2
            }),
            JSXElement(ee) {
              let Me = ee.firstChild;
              if (!Me || "JSXSelfClosingTag" == Me.name) return null;
              let Pe = ee.lastChild;
              return {
                from: Me.to,
                to: Pe.type.isError ? ee.to : Pe.from
              }
            },
            "JSXSelfClosingTag JSXOpenTag"(ee) {
              var Me;
              let Pe = null === (Me = ee.firstChild) || void 0 === Me ? void 0 : Me.nextSibling,
                Be = ee.lastChild;
              return !Pe || Pe.type.isError ? null : {
                from: Pe.to,
                to: Be.type.isError ? ee.to : Be.from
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
      FM = {
        test: ee => /^JSX/.test(ee.name),
        facet: (0, qe.u)({
          commentTokens: {
            block: {
              open: "{/*",
              close: "*/}"
            }
          }
        })
      },
      gM = QM.configure({
        dialect: "ts"
      }, "typescript"),
      UM = QM.configure({
        dialect: "jsx",
        props: [qe.ab.add((ee => ee.isTop ? [FM] : void 0))]
      }),
      KM = QM.configure({
        dialect: "jsx ts",
        props: [qe.ab.add((ee => ee.isTop ? [FM] : void 0))]
      }, "typescript");
    let kM = ee => ({
      label: ee,
      type: "keyword"
    });
    const iM = "break case const continue default delete export extends false finally in instanceof let new return static super switch this throw true typeof var yield".split(" ").map(kM),
      dM = iM.concat(["declare", "implements", "private", "protected", "public"].map(kM));

    function mM() {
      let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        Me = ee.jsx ? ee.typescript ? KM : UM : ee.typescript ? gM : QM,
        Pe = ee.typescript ? se.concat(dM) : je.concat(iM);
      return new qe.j(Me, [QM.data.of({
        autocomplete: (0, ce.n)(EM, (0, ce.j)(Pe))
      }), QM.data.of({
        autocomplete: NM
      }), ee.jsx ? uM : []])
    }

    function OM(ee, Me) {
      let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ee.length;
      for (let Be = null === Me || void 0 === Me ? void 0 : Me.firstChild; Be; Be = Be.nextSibling)
        if ("JSXIdentifier" == Be.name || "JSXBuiltin" == Be.name || "JSXNamespacedName" == Be.name || "JSXMemberExpression" == Be.name) return ee.sliceString(Be.from, Math.min(Be.to, Pe));
      return ""
    }
    const RM = "object" == typeof navigator && /Android\b/.test(navigator.userAgent),
      uM = pe.l.inputHandler.of(((ee, Me, Pe, Be, fe) => {
        if ((RM ? ee.composing : ee.compositionStarted) || ee.state.readOnly || Me != Pe || ">" != Be && "/" != Be || !QM.isActiveAt(ee.state, Me, -1)) return !1;
        let Ee = fe(),
          {
            state: Ne
          } = Ee,
          Qe = Ne.changeByRange((ee => {
            var Me;
            let Pe, {
                head: fe
              } = ee,
              Ee = (0, qe.kb)(Ne).resolveInner(fe - 1, -1);
            if ("JSXStartTag" == Ee.name && (Ee = Ee.parent), Ne.doc.sliceString(fe - 1, fe) != Be || "JSXAttributeValue" == Ee.name && Ee.to > fe);
            else {
              if (">" == Be && "JSXFragmentTag" == Ee.name) return {
                range: ee,
                changes: {
                  from: fe,
                  insert: "</>"
                }
              };
              if ("/" == Be && "JSXStartCloseTag" == Ee.name) {
                let ee = Ee.parent,
                  Be = ee.parent;
                if (Be && ee.from == fe - 2 && ((Pe = OM(Ne.doc, Be.firstChild, fe)) || "JSXFragmentTag" == (null === (Me = Be.firstChild) || void 0 === Me ? void 0 : Me.name))) {
                  let ee = `${Pe}>`;
                  return {
                    range: ze.k.cursor(fe + ee.length, -1),
                    changes: {
                      from: fe,
                      insert: ee
                    }
                  }
                }
              } else if (">" == Be) {
                let Me = function(ee) {
                  for (;;) {
                    if ("JSXOpenTag" == ee.name || "JSXSelfClosingTag" == ee.name || "JSXFragmentTag" == ee.name) return ee;
                    if ("JSXEscape" == ee.name || !ee.parent) return null;
                    ee = ee.parent
                  }
                }(Ee);
                if (Me && "JSXOpenTag" == Me.name && !/^\/?>|^<\//.test(Ne.doc.sliceString(fe, fe + 2)) && (Pe = OM(Ne.doc, Me, fe))) return {
                  range: ee,
                  changes: {
                    from: fe,
                    insert: `</${Pe}>`
                  }
                }
              }
            }
            return {
              range: ee
            }
          }));
        return !Qe.changes.empty && (ee.dispatch([Ee, Ne.update(Qe, {
          userEvent: "input.complete",
          scrollIntoView: !0
        })]), !0)
      }))
  },
  55002: (ee, Me, Pe) => {
    Pe.d(Me, {
      B: () => uM,
      E: () => je,
      H: () => gM,
      L: () => ce,
      M: () => Re,
      N: () => we,
      R: () => Xe,
      T: () => Ge,
      V: () => ze,
      W: () => Je,
      X: () => oe,
      Z: () => TM,
      ab: () => Ke,
      c: () => SM,
      db: () => bM,
      e: () => le,
      hb: () => Oe,
      i: () => de,
      j: () => Ae,
      kb: () => me,
      m: () => LM,
      p: () => He,
      s: () => AM,
      u: () => Ue,
      v: () => Ye,
      y: () => xe
    });
    var Be, fe = Pe(55008),
      Ee = Pe(54978),
      Ne = Pe(54986),
      Qe = Pe(55014),
      Fe = Pe(54989);
    const ge = new fe.k;

    function Ue(ee) {
      return Ee.q.define({
        combine: ee ? Me => Me.concat(ee) : void 0
      })
    }
    const Ke = new fe.k;
    class ke {
      constructor(ee, Me) {
        let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [],
          Be = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
        this.data = ee, this.name = Be, Ee.o.prototype.hasOwnProperty("tree") || Object.defineProperty(Ee.o.prototype, "tree", {
          get() {
            return me(this)
          }
        }), this.parser = Me, this.extension = [ne.of(this), Ee.o.languageData.of(((ee, Me, Pe) => {
          let Be = ie(ee, Me, Pe),
            fe = Be.type.prop(ge);
          if (!fe) return [];
          let Ee = ee.facet(fe),
            Ne = Be.type.prop(Ke);
          if (Ne) {
            let fe = Be.resolve(Me - Be.from, Pe);
            for (let Me of Ne)
              if (Me.test(fe, ee)) {
                let Pe = ee.facet(Me.facet);
                return "replace" == Me.type ? Pe : Pe.concat(Ee)
              }
          }
          return Ee
        }))].concat(Pe)
      }
      isActiveAt(ee, Me) {
        return ie(ee, Me, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1).type.prop(ge) == this.data
      }
      findRegions(ee) {
        let Me = ee.facet(ne);
        if ((null === Me || void 0 === Me ? void 0 : Me.data) == this.data) return [{
          from: 0,
          to: ee.doc.length
        }];
        if (!Me || !Me.allowsNesting) return [];
        let Pe = [],
          Be = (ee, Me) => {
            if (ee.prop(ge) == this.data) return void Pe.push({
              from: Me,
              to: Me + ee.length
            });
            let Ee = ee.prop(fe.k.mounted);
            if (Ee) {
              if (Ee.tree.prop(ge) == this.data) {
                if (Ee.overlay)
                  for (let ee of Ee.overlay) Pe.push({
                    from: ee.from + Me,
                    to: ee.to + Me
                  });
                else Pe.push({
                  from: Me,
                  to: Me + ee.length
                });
                return
              }
              if (Ee.overlay) {
                let ee = Pe.length;
                if (Be(Ee.tree, Ee.overlay[0].from + Me), Pe.length > ee) return
              }
            }
            for (let Pe = 0; Pe < ee.children.length; Pe++) {
              let Ee = ee.children[Pe];
              Ee instanceof fe.w && Be(Ee, ee.positions[Pe] + Me)
            }
          };
        return Be(me(ee), 0), Pe
      }
      get allowsNesting() {
        return !0
      }
    }

    function ie(ee, Me, Pe) {
      let Be = ee.facet(ne),
        Ee = me(ee).topNode;
      if (!Be || Be.allowsNesting)
        for (let Ne = Ee; Ne; Ne = Ne.enter(Me, Pe, fe.h.ExcludeBuffers | fe.h.EnterBracketed)) Ne.type.isTop && (Ee = Ne);
      return Ee
    }
    ke.setState = Ee.G.define();
    class de extends ke {
      constructor(ee, Me, Pe) {
        super(ee, Me, [], Pe), this.parser = Me
      }
      static define(ee) {
        let Me = Ue(ee.languageData);
        return new de(Me, ee.parser.configure({
          props: [ge.add((ee => ee.isTop ? Me : void 0))]
        }), ee.name)
      }
      configure(ee, Me) {
        return new de(this.data, this.parser.configure(ee), Me || this.name)
      }
      get allowsNesting() {
        return this.parser.hasWrappers()
      }
    }

    function me(ee) {
      let Me = ee.field(ke.state, !1);
      return Me ? Me.tree : fe.w.empty
    }

    function Oe(ee) {
      let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ee.doc.length;
      var Pe;
      return (null === (Pe = ee.field(ke.state, !1)) || void 0 === Pe ? void 0 : Pe.context.isDone(Me)) || !1
    }

    function Re(ee) {
      let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ee.viewport.to,
        Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 100,
        Be = function(ee, Me) {
          let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 50;
          var Be;
          let fe = null === (Be = ee.field(ke.state, !1)) || void 0 === Be ? void 0 : Be.context;
          if (!fe) return null;
          let Ee = fe.viewport;
          fe.updateViewport({
            from: 0,
            to: Me
          });
          let Ne = fe.isDone(Me) || fe.work(Pe, Me) ? fe.tree : null;
          return fe.updateViewport(Ee), Ne
        }(ee.state, Me, Pe);
      return Be != me(ee.state) && ee.dispatch({}), !!Be
    }
    class ue {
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
      read(ee, Me) {
        let Pe = this.cursorPos - this.string.length;
        return ee < Pe || Me >= this.cursorPos ? this.doc.sliceString(ee, Me) : this.string.slice(ee - Pe, Me - Pe)
      }
    }
    let Ze = null;
    class Se {
      constructor(ee, Me) {
        let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [],
          Be = arguments.length > 3 ? arguments[3] : void 0,
          fe = arguments.length > 4 ? arguments[4] : void 0,
          Ee = arguments.length > 5 ? arguments[5] : void 0,
          Ne = arguments.length > 6 ? arguments[6] : void 0,
          Qe = arguments.length > 7 ? arguments[7] : void 0;
        this.parser = ee, this.state = Me, this.fragments = Pe, this.tree = Be, this.treeLen = fe, this.viewport = Ee, this.skipped = Ne, this.scheduleOn = Qe, this.parse = null, this.tempSkipped = []
      }
      static create(ee, Me, Pe) {
        return new Se(ee, Me, [], fe.w.empty, 0, Pe, [], null)
      }
      startParse() {
        return this.parser.startParse(new ue(this.state.doc), this.fragments)
      }
      work(ee, Me) {
        return null != Me && Me >= this.state.doc.length && (Me = void 0), this.tree != fe.w.empty && this.isDone(null !== Me && void 0 !== Me ? Me : this.state.doc.length) ? (this.takeTree(), !0) : this.withContext((() => {
          var Pe;
          if ("number" == typeof ee) {
            let Me = Date.now() + ee;
            ee = () => Date.now() > Me
          }
          for (this.parse || (this.parse = this.startParse()), null != Me && (null == this.parse.stoppedAt || this.parse.stoppedAt > Me) && Me < this.state.doc.length && this.parse.stopAt(Me);;) {
            let Be = this.parse.advance();
            if (Be) {
              if (this.fragments = this.withoutTempSkipped(fe.u.addTree(Be, this.fragments, null != this.parse.stoppedAt)), this.treeLen = null !== (Pe = this.parse.stoppedAt) && void 0 !== Pe ? Pe : this.state.doc.length, this.tree = Be, this.parse = null, !(this.treeLen < (null !== Me && void 0 !== Me ? Me : this.state.doc.length))) return !0;
              this.parse = this.startParse()
            }
            if (ee()) return !1
          }
        }))
      }
      takeTree() {
        let ee, Me;
        this.parse && (ee = this.parse.parsedPos) >= this.treeLen && ((null == this.parse.stoppedAt || this.parse.stoppedAt > ee) && this.parse.stopAt(ee), this.withContext((() => {
          for (; !(Me = this.parse.advance()););
        })), this.treeLen = ee, this.tree = Me, this.fragments = this.withoutTempSkipped(fe.u.addTree(this.tree, this.fragments, !0)), this.parse = null)
      }
      withContext(ee) {
        let Me = Ze;
        Ze = this;
        try {
          return ee()
        } finally {
          Ze = Me
        }
      }
      withoutTempSkipped(ee) {
        for (let Me; Me = this.tempSkipped.pop();) ee = re(ee, Me.from, Me.to);
        return ee
      }
      changes(ee, Me) {
        let {
          fragments: Pe,
          tree: Be,
          treeLen: Ee,
          viewport: Ne,
          skipped: Qe
        } = this;
        if (this.takeTree(), !ee.empty) {
          let Me = [];
          if (ee.iterChangedRanges(((ee, Pe, Be, fe) => Me.push({
              fromA: ee,
              toA: Pe,
              fromB: Be,
              toB: fe
            }))), Pe = fe.u.applyChanges(Pe, Me), Be = fe.w.empty, Ee = 0, Ne = {
              from: ee.mapPos(Ne.from, -1),
              to: ee.mapPos(Ne.to, 1)
            }, this.skipped.length) {
            Qe = [];
            for (let Me of this.skipped) {
              let Pe = ee.mapPos(Me.from, 1),
                Be = ee.mapPos(Me.to, -1);
              Pe < Be && Qe.push({
                from: Pe,
                to: Be
              })
            }
          }
        }
        return new Se(this.parser, Me, Pe, Be, Ee, Ne, Qe, this.scheduleOn)
      }
      updateViewport(ee) {
        if (this.viewport.from == ee.from && this.viewport.to == ee.to) return !1;
        this.viewport = ee;
        let Me = this.skipped.length;
        for (let Pe = 0; Pe < this.skipped.length; Pe++) {
          let {
            from: Me,
            to: Be
          } = this.skipped[Pe];
          Me < ee.to && Be > ee.from && (this.fragments = re(this.fragments, Me, Be), this.skipped.splice(Pe--, 1))
        }
        return !(this.skipped.length >= Me) && (this.reset(), !0)
      }
      reset() {
        this.parse && (this.takeTree(), this.parse = null)
      }
      skipUntilInView(ee, Me) {
        this.skipped.push({
          from: ee,
          to: Me
        })
      }
      static getSkippingParser(ee) {
        return new class extends fe.s {
          createParse(Me, Pe, Be) {
            let Ee = Be[0].from,
              Ne = Be[Be.length - 1].to;
            return {
              parsedPos: Ee,
              advance() {
                let Me = Ze;
                if (Me) {
                  for (let ee of Be) Me.tempSkipped.push(ee);
                  ee && (Me.scheduleOn = Me.scheduleOn ? Promise.all([Me.scheduleOn, ee]) : ee)
                }
                return this.parsedPos = Ne, new fe.w(fe.o.none, [], [], Ne - Ee)
              },
              stoppedAt: null,
              stopAt() {}
            }
          }
        }
      }
      isDone(ee) {
        ee = Math.min(ee, this.state.doc.length);
        let Me = this.fragments;
        return this.treeLen >= ee && Me.length && 0 == Me[0].from && Me[0].to >= ee
      }
      static get() {
        return Ze
      }
    }

    function re(ee, Me, Pe) {
      return fe.u.applyChanges(ee, [{
        fromA: Me,
        toA: Pe,
        fromB: Me,
        toB: Pe
      }])
    }
    class Ie {
      constructor(ee) {
        this.context = ee, this.tree = ee.tree
      }
      apply(ee) {
        if (!ee.docChanged && this.tree == this.context.tree) return this;
        let Me = this.context.changes(ee.changes, ee.state),
          Pe = this.context.treeLen == ee.startState.doc.length ? void 0 : Math.max(ee.changes.mapPos(this.context.treeLen), Me.viewport.to);
        return Me.work(20, Pe) || Me.takeTree(), new Ie(Me)
      }
      static init(ee) {
        let Me = Math.min(3e3, ee.doc.length),
          Pe = Se.create(ee.facet(ne).parser, ee, {
            from: 0,
            to: Me
          });
        return Pe.work(20, Me) || Pe.takeTree(), new Ie(Pe)
      }
    }
    ke.state = Ee.J.define({
      create: Ie.init,
      update(ee, Me) {
        for (let Pe of Me.effects)
          if (Pe.is(ke.setState)) return Pe.value;
        return Me.startState.facet(ne) != Me.state.facet(ne) ? Ie.init(Me.state) : ee.apply(Me)
      }
    });
    let De = ee => {
      let Me = setTimeout((() => ee()), 500);
      return () => clearTimeout(Me)
    };
    "undefined" != typeof requestIdleCallback && (De = ee => {
      let Me = -1,
        Pe = setTimeout((() => {
          Me = requestIdleCallback(ee, {
            timeout: 400
          })
        }), 100);
      return () => Me < 0 ? clearTimeout(Pe) : cancelIdleCallback(Me)
    });
    const be = "undefined" != typeof navigator && (null === (Be = navigator.scheduling) || void 0 === Be ? void 0 : Be.isInputPending) ? () => navigator.scheduling.isInputPending() : null,
      ve = Ne.q.fromClass(class {
        constructor(ee) {
          this.view = ee, this.working = null, this.workScheduled = 0, this.chunkEnd = -1, this.chunkBudget = -1, this.work = this.work.bind(this), this.scheduleWork()
        }
        update(ee) {
          let Me = this.view.state.field(ke.state).context;
          (Me.updateViewport(ee.view.viewport) || this.view.viewport.to > Me.treeLen) && this.scheduleWork(), (ee.docChanged || ee.selectionSet) && (this.view.hasFocus && (this.chunkBudget += 50), this.scheduleWork()), this.checkAsyncSchedule(Me)
        }
        scheduleWork() {
          if (this.working) return;
          let {
            state: ee
          } = this.view, Me = ee.field(ke.state);
          Me.tree == Me.context.tree && Me.context.isDone(ee.doc.length) || (this.working = De(this.work))
        }
        work(ee) {
          this.working = null;
          let Me = Date.now();
          if (this.chunkEnd < Me && (this.chunkEnd < 0 || this.view.hasFocus) && (this.chunkEnd = Me + 3e4, this.chunkBudget = 3e3), this.chunkBudget <= 0) return;
          let {
            state: Pe,
            viewport: {
              to: Be
            }
          } = this.view, fe = Pe.field(ke.state);
          if (fe.tree == fe.context.tree && fe.context.isDone(Be + 1e5)) return;
          let Ee = Date.now() + Math.min(this.chunkBudget, 100, ee && !be ? Math.max(25, ee.timeRemaining() - 5) : 1e9),
            Ne = fe.context.treeLen < Be && Pe.doc.length > Be + 1e3,
            Qe = fe.context.work((() => be && be() || Date.now() > Ee), Be + (Ne ? 0 : 1e5));
          this.chunkBudget -= Date.now() - Me, (Qe || this.chunkBudget <= 0) && (fe.context.takeTree(), this.view.dispatch({
            effects: ke.setState.of(new Ie(fe.context))
          })), this.chunkBudget > 0 && (!Qe || Ne) && this.scheduleWork(), this.checkAsyncSchedule(fe.context)
        }
        checkAsyncSchedule(ee) {
          ee.scheduleOn && (this.workScheduled++, ee.scheduleOn.then((() => this.scheduleWork())).catch((ee => (0, Ne.W)(this.view.state, ee))).then((() => this.workScheduled--)), ee.scheduleOn = null)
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
      ne = Ee.q.define({
        combine: ee => ee.length ? ee[0] : null,
        enables: ee => [ke.state, ve, Ne.l.contentAttributes.compute([ee], (Me => {
          let Pe = Me.facet(ee);
          return Pe && Pe.name ? {
            "data-language": Pe.name
          } : {}
        }))]
      });
    class Ae {
      constructor(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        this.language = ee, this.support = Me, this.extension = [ee, Me]
      }
    }
    const ae = Ee.q.define(),
      oe = Ee.q.define({
        combine: ee => {
          if (!ee.length) return "  ";
          let Me = ee[0];
          if (!Me || /\S/.test(Me) || Array.from(Me).some((ee => ee != Me[0]))) throw new Error("Invalid indent unit: " + JSON.stringify(ee[0]));
          return Me
        }
      });

    function we(ee) {
      let Me = ee.facet(oe);
      return 9 == Me.charCodeAt(0) ? ee.tabSize * Me.length : Me.length
    }

    function Je(ee, Me) {
      let Pe = "",
        Be = ee.tabSize,
        fe = ee.facet(oe)[0];
      if ("\t" == fe) {
        for (; Me >= Be;) Pe += "\t", Me -= Be;
        fe = " "
      }
      for (let Ee = 0; Ee < Me; Ee++) Pe += fe;
      return Pe
    }

    function Xe(ee, Me) {
      ee instanceof Ee.o && (ee = new le(ee));
      for (let Be of ee.state.facet(ae)) {
        let Pe = Be(ee, Me);
        if (void 0 !== Pe) return Pe
      }
      let Pe = me(ee.state);
      return Pe.length >= Me ? function(ee, Me, Pe) {
        let Be = Me.resolveStack(Pe),
          fe = Me.resolveInner(Pe, -1).resolve(Pe, 0).enterUnfinishedNodesBefore(Pe);
        if (fe != Be.node) {
          let ee = [];
          for (let Me = fe; Me && !(Me.from < Be.node.from || Me.to > Be.node.to || Me.from == Be.node.from && Me.type == Be.node.type); Me = Me.parent) ee.push(Me);
          for (let Me = ee.length - 1; Me >= 0; Me--) Be = {
            node: ee[Me],
            next: Be
          }
        }
        return Ve(Be, ee, Pe)
      }(ee, Pe, Me) : null
    }
    class le {
      constructor(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.state = ee, this.options = Me, this.unit = we(ee)
      }
      lineAt(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          Pe = this.state.doc.lineAt(ee),
          {
            simulateBreak: Be,
            simulateDoubleBreak: fe
          } = this.options;
        return null != Be && Be >= Pe.from && Be <= Pe.to ? fe && Be == ee ? {
          text: "",
          from: ee
        } : (Me < 0 ? Be < ee : Be <= ee) ? {
          text: Pe.text.slice(Be - Pe.from),
          from: Be
        } : {
          text: Pe.text.slice(0, Be - Pe.from),
          from: Pe.from
        } : Pe
      }
      textAfterPos(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        if (this.options.simulateDoubleBreak && ee == this.options.simulateBreak) return "";
        let {
          text: Pe,
          from: Be
        } = this.lineAt(ee, Me);
        return Pe.slice(ee - Be, Math.min(Pe.length, ee + 100 - Be))
      }
      column(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          {
            text: Pe,
            from: Be
          } = this.lineAt(ee, Me),
          fe = this.countColumn(Pe, ee - Be),
          Ee = this.options.overrideIndentation ? this.options.overrideIndentation(Be) : -1;
        return Ee > -1 && (fe += Ee - this.countColumn(Pe, Pe.search(/\S|$/))), fe
      }
      countColumn(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ee.length;
        return (0, Ee.Z)(ee, this.state.tabSize, Me)
      }
      lineIndent(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          {
            text: Pe,
            from: Be
          } = this.lineAt(ee, Me),
          fe = this.options.overrideIndentation;
        if (fe) {
          let ee = fe(Be);
          if (ee > -1) return ee
        }
        return this.countColumn(Pe, Pe.search(/\S|$/))
      }
      get simulatedBreak() {
        return this.options.simulateBreak || null
      }
    }
    const Ge = new fe.k;

    function Ve(ee, Me, Pe) {
      for (let Be = ee; Be; Be = Be.next) {
        let ee = ye(Be.node);
        if (ee) return ee(Ce.create(Me, Pe, Be))
      }
      return 0
    }

    function ye(ee) {
      let Me = ee.type.prop(Ge);
      if (Me) return Me;
      let Pe, Be = ee.firstChild;
      if (Be && (Pe = Be.type.prop(fe.k.closedBy))) {
        let Me = ee.lastChild,
          Be = Me && Pe.indexOf(Me.name) > -1;
        return ee => Te(ee, !0, 1, void 0, Be && ! function(ee) {
          return ee.pos == ee.options.simulateBreak && ee.options.simulateDoubleBreak
        }(ee) ? Me.from : void 0)
      }
      return null == ee.parent ? Le : null
    }

    function Le() {
      return 0
    }
    class Ce extends le {
      constructor(ee, Me, Pe) {
        super(ee.state, ee.options), this.base = ee, this.pos = Me, this.context = Pe
      }
      get node() {
        return this.context.node
      }
      static create(ee, Me, Pe) {
        return new Ce(ee, Me, Pe)
      }
      get textAfter() {
        return this.textAfterPos(this.pos)
      }
      get baseIndent() {
        return this.baseIndentFor(this.node)
      }
      baseIndentFor(ee) {
        let Me = this.state.doc.lineAt(ee.from);
        for (;;) {
          let Pe = ee.resolve(Me.from);
          for (; Pe.parent && Pe.parent.from == Pe.from;) Pe = Pe.parent;
          if (We(Pe, ee)) break;
          Me = this.state.doc.lineAt(Pe.from)
        }
        return this.lineIndent(Me.from)
      }
      continue () {
        return Ve(this.context.next, this.base, this.pos)
      }
    }

    function We(ee, Me) {
      for (let Pe = Me; Pe; Pe = Pe.parent)
        if (ee == Pe) return !0;
      return !1
    }

    function Ye(ee) {
      let {
        closing: Me,
        align: Pe = !0,
        units: Be = 1
      } = ee;
      return ee => Te(ee, Pe, Be, Me)
    }

    function Te(ee, Me, Pe, Be, fe) {
      let Ee = ee.textAfter,
        Ne = Ee.match(/^\s*/)[0].length,
        Qe = Be && Ee.slice(Ne, Ne + Be.length) == Be || fe == ee.pos + Ne,
        Fe = Me ? function(ee) {
          let Me = ee.node,
            Pe = Me.childAfter(Me.from),
            Be = Me.lastChild;
          if (!Pe) return null;
          let fe = ee.options.simulateBreak,
            Ee = ee.state.doc.lineAt(Pe.from),
            Ne = null == fe || fe <= Ee.from ? Ee.to : Math.min(Ee.to, fe);
          for (let Qe = Pe.to;;) {
            let ee = Me.childAfter(Qe);
            if (!ee || ee == Be) return null;
            if (!ee.type.isSkipped) {
              if (ee.from >= Ne) return null;
              let Me = /^ */.exec(Ee.text.slice(Pe.to - Ee.from))[0].length;
              return {
                from: Pe.from,
                to: Pe.to + Me
              }
            }
            Qe = ee.to
          }
        }(ee) : null;
      return Fe ? Qe ? ee.column(Fe.from) : ee.column(Fe.to) : ee.baseIndent + (Qe ? 0 : ee.unit * Pe)
    }
    const xe = ee => ee.baseIndent;

    function He() {
      let {
        except: ee,
        units: Me = 1
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return Pe => {
        let Be = ee && ee.test(Pe.textAfter);
        return Pe.baseIndent + (Be ? 0 : Me * Pe.unit)
      }
    }
    const qe = 200;

    function ze() {
      return Ee.o.transactionFilter.of((ee => {
        if (!ee.docChanged || !ee.isUserEvent("input.type") && !ee.isUserEvent("input.complete")) return ee;
        let Me = ee.startState.languageDataAt("indentOnInput", ee.startState.selection.main.head);
        if (!Me.length) return ee;
        let Pe = ee.newDoc,
          {
            head: Be
          } = ee.newSelection.main,
          fe = Pe.lineAt(Be);
        if (Be > fe.from + qe) return ee;
        let Ee = Pe.sliceString(fe.from, Be);
        if (!Me.some((ee => ee.test(Ee)))) return ee;
        let {
          state: Ne
        } = ee, Qe = -1, Fe = [];
        for (let {
            head: ge
          }
          of Ne.selection.OO) {
          let ee = Ne.doc.lineAt(ge);
          if (ee.from == Qe) continue;
          Qe = ee.from;
          let Me = Xe(Ne, ee.from);
          if (null == Me) continue;
          let Pe = /^\s*/.exec(ee.text)[0],
            Be = Je(Ne, Me);
          Pe != Be && Fe.push({
            from: ee.from,
            to: ee.from + Pe.length,
            insert: Be
          })
        }
        return Fe.length ? [ee, {
          changes: Fe,
          sequential: !0
        }] : ee
      }))
    }
    const pe = Ee.q.define(),
      ce = new fe.k;

    function je(ee) {
      let Me = ee.firstChild,
        Pe = ee.lastChild;
      return Me && Me.to < Pe.from ? {
        from: Me.to,
        to: Pe.type.isError ? ee.to : Pe.from
      } : null
    }

    function se(ee) {
      let Me = ee.lastChild;
      return Me && Me.to == ee.to && Me.type.isError
    }

    function he(ee, Me, Pe) {
      for (let Be of ee.facet(pe)) {
        let fe = Be(ee, Me, Pe);
        if (fe) return fe
      }
      return function(ee, Me, Pe) {
        let Be = me(ee);
        if (Be.length < Pe) return null;
        let fe = null;
        for (let Ee = Be.resolveStack(Pe, 1); Ee; Ee = Ee.next) {
          let Ne = Ee.node;
          if (Ne.to <= Pe || Ne.from > Pe) continue;
          if (fe && Ne.from < Me) break;
          let Qe = Ne.type.prop(ce);
          if (Qe && (Ne.to < Be.length - 50 || Be.length == ee.doc.length || !se(Ne))) {
            let Be = Qe(Ne, ee);
            Be && Be.from <= Pe && Be.from >= Me && Be.to > Pe && (fe = Be)
          }
        }
        return fe
      }(ee, Me, Pe)
    }

    function te(ee, Me) {
      let Pe = Me.mapPos(ee.from, 1),
        Be = Me.mapPos(ee.to, -1);
      return Pe >= Be ? void 0 : {
        from: Pe,
        to: Be
      }
    }
    const eM = Ee.G.define({
        map: te
      }),
      MM = Ee.G.define({
        map: te
      });

    function PM(ee) {
      let Me = [];
      for (let {
          head: Pe
        }
        of ee.state.selection.OO) Me.some((ee => ee.from <= Pe && ee.to >= Pe)) || Me.push(ee.lineBlockAt(Pe));
      return Me
    }
    const BM = Ee.J.define({
      create: () => Ne.e.none,
      update(ee, Me) {
        Me.isUserEvent("delete") && Me.changes.iterChangedRanges(((Me, Pe) => ee = fM(ee, Me, Pe))), ee = ee.map(Me.changes);
        for (let Pe of Me.effects)
          if (Pe.is(eM) && !NM(ee, Pe.value.from, Pe.value.to)) {
            let {
              preparePlaceholder: Be
            } = Me.state.facet(KM), fe = Be ? Ne.e.replace({
              widget: new mM(Be(Me.state, Pe.value))
            }) : dM;
            ee = ee.update({
              add: [fe.range(Pe.value.from, Pe.value.to)]
            })
          } else Pe.is(MM) && (ee = ee.update({
            filter: (ee, Me) => Pe.value.from != ee || Pe.value.to != Me,
            filterFrom: Pe.value.from,
            filterTo: Pe.value.to
          }));
        return Me.selection && (ee = fM(ee, Me.selection.main.head)), ee
      },
      provide: ee => Ne.l.AM.from(ee),
      toJSON(ee, Me) {
        let Pe = [];
        return ee.between(0, Me.doc.length, ((ee, Me) => {
          Pe.push(ee, Me)
        })), Pe
      },
      fromJSON(ee) {
        if (!Array.isArray(ee) || ee.length % 2) throw new RangeError("Invalid JSON for fold state");
        let Me = [];
        for (let Pe = 0; Pe < ee.length;) {
          let Be = ee[Pe++],
            fe = ee[Pe++];
          if ("number" != typeof Be || "number" != typeof fe) throw new RangeError("Invalid JSON for fold state");
          Me.push(dM.range(Be, fe))
        }
        return Ne.e.set(Me, !0)
      }
    });

    function fM(ee, Me) {
      let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Me,
        Be = !1;
      return ee.between(Me, Pe, ((ee, fe) => {
        ee < Pe && fe > Me && (Be = !0)
      })), Be ? ee.update({
        filterFrom: Me,
        filterTo: Pe,
        filter: (ee, Be) => ee >= Pe || Be <= Me
      }) : ee
    }

    function EM(ee, Me, Pe) {
      var Be;
      let fe = null;
      return null === (Be = ee.field(BM, !1)) || void 0 === Be || Be.between(Me, Pe, ((ee, Me) => {
        (!fe || fe.from > ee) && (fe = {
          from: ee,
          to: Me
        })
      })), fe
    }

    function NM(ee, Me, Pe) {
      let Be = !1;
      return ee.between(Me, Me, ((ee, fe) => {
        ee == Me && fe == Pe && (Be = !0)
      })), Be
    }

    function QM(ee, Me) {
      return ee.field(BM, !1) ? Me : Me.concat(Ee.G.appendConfig.of(kM()))
    }

    function FM(ee, Me) {
      let Pe = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
        Be = ee.state.doc.lineAt(Me.from).number,
        fe = ee.state.doc.lineAt(Me.to).number;
      return Ne.l.announce.of(`${ee.state.phrase(Pe?"Folded lines":"Unfolded lines")} ${Be} ${ee.state.phrase("to")} ${fe}.`)
    }
    const gM = [{
        key: "Ctrl-Shift-[",
        mac: "Cmd-Alt-[",
        run: ee => {
          for (let Me of PM(ee)) {
            let Pe = he(ee.state, Me.from, Me.to);
            if (Pe) return ee.dispatch({
              effects: QM(ee.state, [eM.of(Pe), FM(ee, Pe)])
            }), !0
          }
          return !1
        }
      }, {
        key: "Ctrl-Shift-]",
        mac: "Cmd-Alt-]",
        run: ee => {
          if (!ee.state.field(BM, !1)) return !1;
          let Me = [];
          for (let Pe of PM(ee)) {
            let Be = EM(ee.state, Pe.from, Pe.to);
            Be && Me.push(MM.of(Be), FM(ee, Be, !1))
          }
          return Me.length && ee.dispatch({
            effects: Me
          }), Me.length > 0
        }
      }, {
        key: "Ctrl-Alt-[",
        run: ee => {
          let {
            state: Me
          } = ee, Pe = [];
          for (let Be = 0; Be < Me.doc.length;) {
            let fe = ee.lineBlockAt(Be),
              Ee = he(Me, fe.from, fe.to);
            Ee && Pe.push(eM.of(Ee)), Be = (Ee ? ee.lineBlockAt(Ee.to) : fe).to + 1
          }
          return Pe.length && ee.dispatch({
            effects: QM(ee.state, Pe)
          }), !!Pe.length
        }
      }, {
        key: "Ctrl-Alt-]",
        run: ee => {
          let Me = ee.state.field(BM, !1);
          if (!Me || !Me.size) return !1;
          let Pe = [];
          return Me.between(0, ee.state.doc.length, ((ee, Me) => {
            Pe.push(MM.of({
              from: ee,
              to: Me
            }))
          })), ee.dispatch({
            effects: Pe
          }), !0
        }
      }],
      UM = {
        placeholderDOM: null,
        preparePlaceholder: null,
        placeholderText: "\u2026"
      },
      KM = Ee.q.define({
        combine: ee => (0, Ee.V)(ee, UM)
      });

    function kM(ee) {
      let Me = [BM, ZM];
      return ee && Me.push(KM.of(ee)), Me
    }

    function iM(ee, Me) {
      let {
        state: Pe
      } = ee, Be = Pe.facet(KM), fe = Me => {
        let Pe = ee.lineBlockAt(ee.posAtDOM(Me.target)),
          Be = EM(ee.state, Pe.from, Pe.to);
        Be && ee.dispatch({
          effects: MM.of(Be)
        }), Me.preventDefault()
      };
      if (Be.placeholderDOM) return Be.placeholderDOM(ee, fe, Me);
      let Ee = document.createElement("span");
      return Ee.textContent = Be.placeholderText, Ee.setAttribute("aria-label", Pe.phrase("folded code")), Ee.title = Pe.phrase("unfold"), Ee.className = "cm-foldPlaceholder", Ee.onclick = fe, Ee
    }
    const dM = Ne.e.replace({
      widget: new class extends Ne.t {
        toDOM(ee) {
          return iM(ee, null)
        }
      }
    });
    class mM extends Ne.t {
      constructor(ee) {
        super(), this.value = ee
      }
      eq(ee) {
        return this.value == ee.value
      }
      toDOM(ee) {
        return iM(ee, this.value)
      }
    }
    const OM = {
      openText: "\u2304",
      closedText: "\u203a",
      markerDOM: null,
      domEventHandlers: {},
      foldingChanged: () => !1
    };
    class RM extends Ne.n {
      constructor(ee, Me) {
        super(), this.config = ee, this.open = Me
      }
      eq(ee) {
        return this.config == ee.config && this.open == ee.open
      }
      toDOM(ee) {
        if (this.config.markerDOM) return this.config.markerDOM(this.open);
        let Me = document.createElement("span");
        return Me.textContent = this.open ? this.config.openText : this.config.closedText, Me.title = ee.state.phrase(this.open ? "Fold line" : "Unfold line"), Me
      }
    }

    function uM() {
      let ee = {
          ...OM,
          ...arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}
        },
        Me = new RM(ee, !0),
        Pe = new RM(ee, !1),
        Be = Ne.q.fromClass(class {
          constructor(ee) {
            this.from = ee.viewport.from, this.markers = this.buildMarkers(ee)
          }
          update(Me) {
            (Me.docChanged || Me.viewportChanged || Me.startState.facet(ne) != Me.state.facet(ne) || Me.startState.field(BM, !1) != Me.state.field(BM, !1) || me(Me.startState) != me(Me.state) || ee.foldingChanged(Me)) && (this.markers = this.buildMarkers(Me.view))
          }
          buildMarkers(ee) {
            let Be = new Ee.y;
            for (let fe of ee.viewportLineBlocks) {
              let Ee = EM(ee.state, fe.from, fe.to) ? Pe : he(ee.state, fe.from, fe.to) ? Me : null;
              Ee && Be.add(fe.from, fe.from, Ee)
            }
            return Be.finish()
          }
        }),
        {
          domEventHandlers: fe
        } = ee;
      return [Be, (0, Ne.H)({
        class: "cm-foldGutter",
        markers(ee) {
          var Me;
          return (null === (Me = ee.plugin(Be)) || void 0 === Me ? void 0 : Me.markers) || Ee.A.empty
        },
        initialSpacer: () => new RM(ee, !1),
        domEventHandlers: {
          ...fe,
          click: (ee, Me, Pe) => {
            if (fe.click && fe.click(ee, Me, Pe)) return !0;
            let Be = EM(ee.state, Me.from, Me.to);
            if (Be) return ee.dispatch({
              effects: MM.of(Be)
            }), !0;
            let Ee = he(ee.state, Me.from, Me.to);
            return !!Ee && (ee.dispatch({
              effects: eM.of(Ee)
            }), !0)
          }
        }
      }), kM()]
    }
    const ZM = Ne.l.baseTheme({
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
    class SM {
      constructor(ee, Me) {
        let Pe;

        function Be(ee) {
          let Me = Fe.b.newName();
          return (Pe || (Pe = Object.create(null)))["." + Me] = ee, Me
        }
        this.specs = ee;
        const fe = "string" == typeof Me.all ? Me.all : Me.all ? Be(Me.all) : void 0,
          Ee = Me.scope;
        this.scope = Ee instanceof ke ? ee => ee.prop(ge) == Ee.data : Ee ? ee => ee == Ee : void 0, this.style = (0, Qe.i)(ee.map((ee => ({
          tag: ee.tag,
          class: ee.class || Be(Object.assign({}, ee, {
            tag: null
          }))
        }))), {
          all: fe
        }).style, this.module = Pe ? new Fe.b(Pe) : null, this.themeType = Me.themeType
      }
      static define(ee, Me) {
        return new SM(ee, Me || {})
      }
    }
    const rM = Ee.q.define(),
      IM = Ee.q.define({
        combine: ee => ee.length ? [ee[0]] : null
      });

    function DM(ee) {
      let Me = ee.facet(rM);
      return Me.length ? Me : ee.facet(IM)
    }

    function bM(ee, Me) {
      let Pe, Be = [nM];
      return ee instanceof SM && (ee.module && Be.push(Ne.l.styleModule.of(ee.module)), Pe = ee.themeType), (null === Me || void 0 === Me ? void 0 : Me.fallback) ? Be.push(IM.of(ee)) : Pe ? Be.push(rM.computeN([Ne.l.darkTheme], (Me => Me.facet(Ne.l.darkTheme) == ("dark" == Pe) ? [ee] : []))) : Be.push(rM.of(ee)), Be
    }
    class vM {
      constructor(ee) {
        this.markCache = Object.create(null), this.tree = me(ee.state), this.AM = this.buildDeco(ee, DM(ee.state)), this.decoratedTo = ee.viewport.to
      }
      update(ee) {
        let Me = me(ee.state),
          Pe = DM(ee.state),
          Be = Pe != DM(ee.startState),
          {
            viewport: fe
          } = ee.view,
          Ee = ee.changes.mapPos(this.decoratedTo, 1);
        Me.length < fe.to && !Be && Me.type == this.tree.type && Ee >= fe.to ? (this.AM = this.AM.map(ee.changes), this.decoratedTo = Ee) : (Me != this.tree || ee.viewportChanged || Be) && (this.tree = Me, this.AM = this.buildDeco(ee.view, Pe), this.decoratedTo = fe.to)
      }
      buildDeco(ee, Me) {
        if (!Me || !this.tree.length) return Ne.e.none;
        let Pe = new Ee.y;
        for (let {
            from: Be,
            to: fe
          }
          of ee.ePe)(0, Qe.e)(this.tree, Me, ((ee, Me, Be) => {
          Pe.add(ee, Me, this.markCache[Be] || (this.markCache[Be] = Ne.e.mark({
            class: Be
          })))
        }), Be, fe);
        return Pe.finish()
      }
    }
    const nM = Ee.v.high(Ne.q.fromClass(vM, {
        AM: ee => ee.AM
      })),
      AM = SM.define([{
        tag: Qe.l.meta,
        color: "#404740"
      }, {
        tag: Qe.l.link,
        textDecoration: "underline"
      }, {
        tag: Qe.l.heading,
        textDecoration: "underline",
        fontWeight: "bold"
      }, {
        tag: Qe.l.emphasis,
        fontStyle: "italic"
      }, {
        tag: Qe.l.strong,
        fontWeight: "bold"
      }, {
        tag: Qe.l.strikethrough,
        textDecoration: "line-through"
      }, {
        tag: Qe.l.keyword,
        color: "#708"
      }, {
        tag: [Qe.l.atom, Qe.l.bool, Qe.l.url, Qe.l.contentSeparator, Qe.l.labelName],
        color: "#219"
      }, {
        tag: [Qe.l.literal, Qe.l.inserted],
        color: "#164"
      }, {
        tag: [Qe.l.string, Qe.l.deleted],
        color: "#a11"
      }, {
        tag: [Qe.l.regexp, Qe.l.escape, Qe.l.special(Qe.l.string)],
        color: "#e40"
      }, {
        tag: Qe.l.definition(Qe.l.variableName),
        color: "#00f"
      }, {
        tag: Qe.l.local(Qe.l.variableName),
        color: "#30a"
      }, {
        tag: [Qe.l.typeName, Qe.l.namespace],
        color: "#085"
      }, {
        tag: Qe.l.className,
        color: "#167"
      }, {
        tag: [Qe.l.special(Qe.l.variableName), Qe.l.macroName],
        color: "#256"
      }, {
        tag: Qe.l.definition(Qe.l.propertyName),
        color: "#00c"
      }, {
        tag: Qe.l.comment,
        color: "#940"
      }, {
        tag: Qe.l.invalid,
        color: "#f00"
      }]),
      aM = Ne.l.baseTheme({
        "&.cm-focused .cm-matchingBracket": {
          backgroundColor: "#328c8252"
        },
        "&.cm-focused .cm-nonmatchingBracket": {
          backgroundColor: "#bb555544"
        }
      }),
      oM = 1e4,
      wM = "()[]{}",
      JM = Ee.q.define({
        combine: ee => (0, Ee.V)(ee, {
          afterCursor: !0,
          brackets: wM,
          maxScanDistance: oM,
          renderMatch: GM
        })
      }),
      XM = Ne.e.mark({
        class: "cm-matchingBracket"
      }),
      lM = Ne.e.mark({
        class: "cm-nonmatchingBracket"
      });

    function GM(ee) {
      let Me = [],
        Pe = ee.matched ? XM : lM;
      return Me.push(Pe.range(ee.start.from, ee.start.to)), ee.end && Me.push(Pe.range(ee.end.from, ee.end.to)), Me
    }

    function VM(ee) {
      let Me = [],
        Pe = ee.facet(JM);
      for (let Be of ee.selection.OO) {
        if (!Be.empty) continue;
        let fe = TM(ee, Be.head, -1, Pe) || Be.head > 0 && TM(ee, Be.head - 1, 1, Pe) || Pe.afterCursor && (TM(ee, Be.head, 1, Pe) || Be.head < ee.doc.length && TM(ee, Be.head + 1, -1, Pe));
        fe && (Me = Me.concat(Pe.renderMatch(fe, ee)))
      }
      return Ne.e.set(Me, !0)
    }
    const yM = [Ne.q.fromClass(class {
      constructor(ee) {
        this.paused = !1, this.AM = VM(ee.state)
      }
      update(ee) {
        (ee.docChanged || ee.selectionSet || this.paused) && (ee.view.composing ? (this.AM = this.AM.map(ee.changes), this.paused = !0) : (this.AM = VM(ee.state), this.paused = !1))
      }
    }, {
      AM: ee => ee.AM
    }), aM];

    function LM() {
      let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [JM.of(ee), yM]
    }
    const CM = new fe.k;

    function WM(ee, Me, Pe) {
      let Be = ee.prop(Me < 0 ? fe.k.openedBy : fe.k.closedBy);
      if (Be) return Be;
      if (1 == ee.name.length) {
        let Be = Pe.indexOf(ee.name);
        if (Be > -1 && Be % 2 == (Me < 0 ? 1 : 0)) return [Pe[Be + Me]]
      }
      return null
    }

    function YM(ee) {
      let Me = ee.type.prop(CM);
      return Me ? Me(ee.node) : ee
    }

    function TM(ee, Me, Pe) {
      let Be = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
        fe = Be.maxScanDistance || oM,
        Ee = Be.brackets || wM,
        Ne = me(ee),
        Qe = Ne.resolveInner(Me, Pe);
      for (let Fe = Qe; Fe; Fe = Fe.parent) {
        let Be = WM(Fe.type, Pe, Ee);
        if (Be && Fe.from < Fe.to) {
          let fe = YM(Fe);
          if (fe && (Pe > 0 ? Me >= fe.from && Me < fe.to : Me > fe.from && Me <= fe.to)) return xM(ee, Me, Pe, Fe, fe, Be, Ee)
        }
      }
      return function(ee, Me, Pe, Be, fe, Ee, Ne) {
        if (Pe < 0 ? !Me : Me == ee.doc.length) return null;
        let Qe = Pe < 0 ? ee.sliceDoc(Me - 1, Me) : ee.sliceDoc(Me, Me + 1),
          Fe = Ne.indexOf(Qe);
        if (Fe < 0 || Fe % 2 == 0 != Pe > 0) return null;
        let ge = {
            from: Pe < 0 ? Me - 1 : Me,
            to: Pe > 0 ? Me + 1 : Me
          },
          Ue = ee.doc.iterRange(Me, Pe > 0 ? ee.doc.length : 0),
          Ke = 0;
        for (let ke = 0; !Ue.next().done && ke <= Ee;) {
          let ee = Ue.value;
          Pe < 0 && (ke += ee.length);
          let Ee = Me + ke * Pe;
          for (let Me = Pe > 0 ? 0 : ee.length - 1, Qe = Pe > 0 ? ee.length : -1; Me != Qe; Me += Pe) {
            let Qe = Ne.indexOf(ee[Me]);
            if (!(Qe < 0 || Be.resolveInner(Ee + Me, 1).type != fe))
              if (Qe % 2 == 0 == Pe > 0) Ke++;
              else {
                if (1 == Ke) return {
                  start: ge,
                  end: {
                    from: Ee + Me,
                    to: Ee + Me + 1
                  },
                  matched: Qe >> 1 == Fe >> 1
                };
                Ke--
              }
          }
          Pe > 0 && (ke += ee.length)
        }
        return Ue.done ? {
          start: ge,
          matched: !1
        } : null
      }(ee, Me, Pe, Ne, Qe.type, fe, Ee)
    }

    function xM(ee, Me, Pe, Be, fe, Ee, Ne) {
      let Qe = Be.parent,
        Fe = {
          from: fe.from,
          to: fe.to
        },
        ge = 0,
        Ue = null === Qe || void 0 === Qe ? void 0 : Qe.cursor();
      if (Ue && (Pe < 0 ? Ue.childBefore(Be.from) : Ue.childAfter(Be.to)))
        do {
          if (Pe < 0 ? Ue.to <= Be.from : Ue.from >= Be.to) {
            if (0 == ge && Ee.indexOf(Ue.type.name) > -1 && Ue.from < Ue.to) {
              let ee = YM(Ue);
              return {
                start: Fe,
                end: ee ? {
                  from: ee.from,
                  to: ee.to
                } : void 0,
                matched: !0
              }
            }
            if (WM(Ue.type, Pe, Ne)) ge++;
            else if (WM(Ue.type, -Pe, Ne)) {
              if (0 == ge) {
                let ee = YM(Ue);
                return {
                  start: Fe,
                  end: ee && ee.from < ee.to ? {
                    from: ee.from,
                    to: ee.to
                  } : void 0,
                  matched: !1
                }
              }
              ge--
            }
          }
        } while (Pe < 0 ? Ue.prevSibling() : Ue.nextSibling());
      return {
        start: Fe,
        matched: !1
      }
    }
    const HM = Object.create(null),
      qM = [fe.o.none],
      zM = [],
      pM = Object.create(null),
      cM = Object.create(null);
    for (let [hM, tM] of [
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
      ]) cM[hM] = sM(HM, tM);

    function jM(ee, Me) {
      zM.indexOf(ee) > -1 || (zM.push(ee), console.warn(Me))
    }

    function sM(ee, Me) {
      let Pe = [];
      for (let fe of Me.split(" ")) {
        let Me = [];
        for (let Pe of fe.split(".")) {
          let Be = ee[Pe] || Qe.l[Pe];
          Be ? "function" == typeof Be ? Me.length ? Me = Me.map(Be) : jM(Pe, `Modifier ${Pe} used at start of tag`) : Me.length ? jM(Pe, `Tag ${Pe} used as modifier`) : Me = Array.isArray(Be) ? Be : [Be] : jM(Pe, `Unknown highlighting tag ${Pe}`)
        }
        for (let ee of Me) Pe.push(ee)
      }
      if (!Pe.length) return 0;
      let Be = Me.replace(/ /g, "_"),
        Ee = Be + " " + Pe.map((ee => ee.id)),
        Ne = pM[Ee];
      if (Ne) return Ne.id;
      let Fe = pM[Ee] = fe.o.define({
        id: qM.length,
        name: Be,
        props: [(0, Qe.h)({
          [Be]: Pe
        })]
      });
      return qM.push(Fe), Fe.id
    }
    Ne.i.RTL, Ne.i.LTR
  },
  55033: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => Ze,
      e: () => De
    });
    var Be = Pe(54986),
      fe = Pe(54978),
      Ee = Pe(54996);
    class Ne {
      constructor(ee, Me, Pe) {
        this.from = ee, this.to = Me, this.diagnostic = Pe
      }
    }
    class Qe {
      constructor(ee, Me, Pe) {
        this.diagnostics = ee, this.panel = Me, this.selected = Pe
      }
      static init(ee, Me, Pe) {
        let Ee = Pe.facet(re).markerFilter;
        Ee && (ee = Ee(ee, Pe));
        let Ne = ee.slice().sort(((ee, Me) => ee.from - Me.from || ee.to - Me.to)),
          ge = new fe.y,
          Ue = [],
          Ke = 0,
          ke = Pe.doc.iter(),
          ie = 0,
          de = Pe.doc.length;
        for (let fe = 0;;) {
          let ee, Me, Pe = fe == Ne.length ? null : Ne[fe];
          if (!Pe && !Ue.length) break;
          if (Ue.length) ee = Ke, Me = Ue.reduce(((ee, Me) => Math.min(ee, Me.to)), Pe && Pe.from > ee ? Pe.from : 1e8);
          else {
            if (ee = Pe.from, ee > de) break;
            Me = Pe.to, Ue.push(Pe), fe++
          }
          for (; fe < Ne.length;) {
            let Pe = Ne[fe];
            if (Pe.from != ee || !(Pe.to > Pe.from || Pe.to == ee)) {
              Me = Math.min(Pe.from, Me);
              break
            }
            Ue.push(Pe), fe++, Me = Math.min(Pe.to, Me)
          }
          Me = Math.min(Me, de);
          let Ee = !1;
          if (Ue.some((Pe => Pe.from == ee && (Pe.to == Me || Me == de))) && (Ee = ee == Me, !Ee && Me - ee < 10)) {
            let Pe = ee - (ie + ke.value.length);
            Pe > 0 && (ke.next(Pe), ie = ee);
            for (let Be = ee;;) {
              if (Be >= Me) {
                Ee = !0;
                break
              }
              if (!ke.lineBreak && ie + ke.value.length > Be) break;
              Be = ie + ke.value.length, ie += ke.value.length, ke.next()
            }
          }
          let Qe = le(Ue);
          if (Ee) ge.add(ee, ee, Be.e.widget({
            widget: new ne(Qe),
            diagnostics: Ue.slice()
          }));
          else {
            let Pe = Ue.reduce(((ee, Me) => Me.markClass ? ee + " " + Me.markClass : ee), "");
            ge.add(ee, Me, Be.e.mark({
              class: "cm-lintRange cm-lintRange-" + Qe + Pe,
              diagnostics: Ue.slice(),
              inclusiveEnd: Ue.some((ee => ee.to > Me))
            }))
          }
          if (Ke = Me, Ke == de) break;
          for (let Be = 0; Be < Ue.length; Be++) Ue[Be].to <= Ke && Ue.splice(Be--, 1)
        }
        let me = ge.finish();
        return new Qe(me, Me, Fe(me))
      }
    }

    function Fe(ee) {
      let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        Be = null;
      return ee.between(Pe, 1e9, ((ee, Pe, fe) => {
        let {
          spec: Ee
        } = fe;
        if (!(Me && Ee.diagnostics.indexOf(Me) < 0))
          if (Be) {
            if (Ee.diagnostics.indexOf(Be.diagnostic) < 0) return !1;
            Be = new Ne(Be.from, Pe, Be.diagnostic)
          } else Be = new Ne(ee, Pe, Me || Ee.diagnostics[0])
      })), Be
    }

    function ge(ee, Me) {
      let Pe = Me.pos,
        Be = Me.end || Pe,
        fe = ee.state.facet(re).hideOn(ee, Pe, Be);
      if (null != fe) return fe;
      let Ee = ee.startState.doc.lineAt(Me.pos);
      return !(!ee.effects.some((ee => ee.is(Ke))) && !ee.changes.touchesRange(Ee.from, Math.max(Ee.to, Be)))
    }

    function Ue(ee, Me) {
      return ee.field(de, !1) ? Me : Me.concat(fe.G.appendConfig.of(Ge))
    }
    const Ke = fe.G.define(),
      ke = fe.G.define(),
      ie = fe.G.define(),
      de = fe.J.define({
        create: () => new Qe(Be.e.none, null, null),
        update(ee, Me) {
          if (Me.docChanged && ee.diagnostics.size) {
            let Pe = ee.diagnostics.map(Me.changes),
              Be = null,
              fe = ee.panel;
            if (ee.selected) {
              let fe = Me.changes.mapPos(ee.selected.from, 1);
              Be = Fe(Pe, ee.selected.diagnostic, fe) || Fe(Pe, null, fe)
            }!Pe.size && fe && Me.state.facet(re).autoPanel && (fe = null), ee = new Qe(Pe, fe, Be)
          }
          for (let Pe of Me.effects)
            if (Pe.is(Ke)) {
              let Be = Me.state.facet(re).autoPanel ? Pe.value.length ? ae.open : null : ee.panel;
              ee = Qe.init(Pe.value, Be, Me.state)
            } else Pe.is(ke) ? ee = new Qe(ee.diagnostics, Pe.value ? ae.open : null, ee.selected) : Pe.is(ie) && (ee = new Qe(ee.diagnostics, ee.panel, Pe.value));
          return ee
        },
        provide: ee => [Be.lb.from(ee, (ee => ee.panel)), Be.l.AM.from(ee, (ee => ee.diagnostics))]
      });
    const me = Be.e.mark({
      class: "cm-lintRange cm-lintRange-active"
    });

    function Oe(ee, Me, Pe) {
      let Be, {
          diagnostics: fe
        } = ee.state.field(de),
        Ee = -1,
        Ne = -1;
      fe.between(Me - (Pe < 0 ? 1 : 0), Me + (Pe > 0 ? 1 : 0), ((ee, fe, Qe) => {
        let {
          spec: Fe
        } = Qe;
        if (Me >= ee && Me <= fe && (ee == fe || (Me > ee || Pe > 0) && (Me < fe || Pe < 0))) return Be = Fe.diagnostics, Ee = ee, Ne = fe, !1
      }));
      let Qe = ee.state.facet(re).tooltipFilter;
      return Be && Qe && (Be = Qe(Be, ee.state)), Be ? {
        pos: Ee,
        end: Ne,
        above: ee.state.doc.lineAt(Ee).to < Ne,
        create: () => ({
          dom: Re(ee, Be)
        })
      } : null
    }

    function Re(ee, Me) {
      return (0, Ee.e)("ul", {
        class: "cm-tooltip-lint"
      }, Me.map((Me => ve(ee, Me, !1))))
    }
    const ue = ee => {
        let Me = ee.state.field(de, !1);
        return !(!Me || !Me.panel) && (ee.dispatch({
          effects: ke.of(!1)
        }), !0)
      },
      Ze = [{
        key: "Mod-Shift-m",
        run: ee => {
          let Me = ee.state.field(de, !1);
          Me && Me.panel || ee.dispatch({
            effects: Ue(ee.state, [ke.of(!0)])
          });
          let Pe = (0, Be.C)(ee, ae.open);
          return Pe && Pe.dom.querySelector(".cm-panel-lint ul").focus(), !0
        },
        preventDefault: !0
      }, {
        key: "F8",
        run: ee => {
          let Me = ee.state.field(de, !1);
          if (!Me) return !1;
          let Pe = ee.state.selection.main,
            Be = Fe(Me.diagnostics, null, Pe.to + 1);
          return !(!Be && (Be = Fe(Me.diagnostics, null, 0), !Be || Be.from == Pe.from && Be.to == Pe.to)) && (ee.dispatch({
            selection: {
              anchor: Be.from,
              head: Be.to
            },
            scrollIntoView: !0
          }), !0)
        }
      }],
      Se = Be.q.fromClass(class {
        constructor(ee) {
          this.view = ee, this.timeout = -1, this.set = !0;
          let {
            delay: Me
          } = ee.state.facet(re);
          this.lintTime = Date.now() + Me, this.run = this.run.bind(this), this.timeout = setTimeout(this.run, Me)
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
              sources: Me
            } = ee.facet(re);
            Me.length && function(ee, Me, Pe) {
              let Be = [],
                fe = -1;
              for (let Ee of ee) Ee.then((Pe => {
                Be.push(Pe), clearTimeout(fe), Be.length == ee.length ? Me(Be) : fe = setTimeout((() => Me(Be)), 200)
              }), Pe)
            }(Me.map((ee => Promise.resolve(ee(this.view)))), (Me => {
              this.view.state.doc == ee.doc && this.view.dispatch(function(ee, Me) {
                return {
                  effects: Ue(ee, [Ke.of(Me)])
                }
              }(this.view.state, Me.reduce(((ee, Me) => ee.concat(Me)))))
            }), (ee => {
              (0, Be.W)(this.view.state, ee)
            }))
          }
        }
        update(ee) {
          let Me = ee.state.facet(re);
          (ee.docChanged || Me != ee.startState.facet(re) || Me.needsRefresh && Me.needsRefresh(ee)) && (this.lintTime = Date.now() + Me.delay, this.set || (this.set = !0, this.timeout = setTimeout(this.run, Me.delay)))
        }
        force() {
          this.set && (this.lintTime = Date.now(), this.run())
        }
        destroy() {
          clearTimeout(this.timeout)
        }
      });
    const re = fe.q.define({
      combine: ee => ({
        sources: ee.map((ee => ee.source)).filter((ee => null != ee)),
        ...(0, fe.V)(ee.map((ee => ee.config)), {
          delay: 750,
          markerFilter: null,
          tooltipFilter: null,
          needsRefresh: null,
          hideOn: () => null
        }, {
          delay: Math.max,
          markerFilter: Ie,
          tooltipFilter: Ie,
          needsRefresh: (ee, Me) => ee ? Me ? Pe => ee(Pe) || Me(Pe) : ee : Me,
          hideOn: (ee, Me) => ee ? Me ? (Pe, Be, fe) => ee(Pe, Be, fe) || Me(Pe, Be, fe) : ee : Me,
          autoPanel: (ee, Me) => ee || Me
        })
      })
    });

    function Ie(ee, Me) {
      return ee ? Me ? (Pe, Be) => Me(ee(Pe, Be), Be) : ee : Me
    }

    function De(ee) {
      let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      return [re.of({
        source: ee,
        config: Me
      }), Se, Ge]
    }

    function be(ee) {
      let Me = [];
      if (ee) ee: for (let {
          name: Pe
        }
        of ee) {
        for (let ee = 0; ee < Pe.length; ee++) {
          let Be = Pe[ee];
          if (/[a-zA-Z]/.test(Be) && !Me.some((ee => ee.toLowerCase() == Be.toLowerCase()))) {
            Me.push(Be);
            continue ee
          }
        }
        Me.push("")
      }
      return Me
    }

    function ve(ee, Me, Pe) {
      var Be;
      let fe = Pe ? be(Me.actions) : [];
      return (0, Ee.e)("li", {
        class: "cm-diagnostic cm-diagnostic-" + Me.severity
      }, (0, Ee.e)("span", {
        class: "cm-diagnosticText"
      }, Me.renderMessage ? Me.renderMessage(ee) : Me.message), null === (Be = Me.actions) || void 0 === Be ? void 0 : Be.map(((Pe, Be) => {
        let Ne = !1,
          Qe = Be => {
            if (Be.preventDefault(), Ne) return;
            Ne = !0;
            let fe = Fe(ee.state.field(de).diagnostics, Me);
            fe && Pe.apply(ee, fe.from, fe.to)
          },
          {
            name: ge
          } = Pe,
          Ue = fe[Be] ? ge.indexOf(fe[Be]) : -1,
          Ke = Ue < 0 ? ge : [ge.slice(0, Ue), (0, Ee.e)("u", ge.slice(Ue, Ue + 1)), ge.slice(Ue + 1)],
          ke = Pe.markClass ? " " + Pe.markClass : "";
        return (0, Ee.e)("button", {
          type: "button",
          class: "cm-diagnosticAction" + ke,
          onclick: Qe,
          onmousedown: Qe,
          "aria-label": ` Action: ${ge}${Ue<0?"":` (access key "${fe[Be]})"`}.`
        }, Ke)
      })), Me.source && (0, Ee.e)("div", {
        class: "cm-diagnosticSource"
      }, Me.source))
    }
    class ne extends Be.t {
      constructor(ee) {
        super(), this.sev = ee
      }
      eq(ee) {
        return ee.sev == this.sev
      }
      toDOM() {
        return (0, Ee.e)("span", {
          class: "cm-lintPoint cm-lintPoint-" + this.sev
        })
      }
    }
    class Ae {
      constructor(ee, Me) {
        this.diagnostic = Me, this.id = "item_" + Math.floor(4294967295 * Math.random()).toString(16), this.dom = ve(ee, Me, !0), this.dom.id = this.id, this.dom.setAttribute("role", "option")
      }
    }
    class ae {
      constructor(ee) {
        this.view = ee, this.items = [];
        this.list = (0, Ee.e)("ul", {
          tabIndex: 0,
          role: "listbox",
          "aria-label": this.view.state.phrase("Diagnostics"),
          onkeydown: Me => {
            if (!(Me.ctrlKey || Me.altKey || Me.metaKey)) {
              if (27 == Me.keyCode) ue(this.view), this.view.focus();
              else if (38 == Me.keyCode || 33 == Me.keyCode) this.moveSelection((this.selectedIndex - 1 + this.items.length) % this.items.length);
              else if (40 == Me.keyCode || 34 == Me.keyCode) this.moveSelection((this.selectedIndex + 1) % this.items.length);
              else if (36 == Me.keyCode) this.moveSelection(0);
              else if (35 == Me.keyCode) this.moveSelection(this.items.length - 1);
              else if (13 == Me.keyCode) this.view.focus();
              else {
                if (!(Me.keyCode >= 65 && Me.keyCode <= 90 && this.selectedIndex >= 0)) return;
                {
                  let {
                    diagnostic: Pe
                  } = this.items[this.selectedIndex], Be = be(Pe.actions);
                  for (let fe = 0; fe < Be.length; fe++)
                    if (Be[fe].toUpperCase().charCodeAt(0) == Me.keyCode) {
                      let Me = Fe(this.view.state.field(de).diagnostics, Pe);
                      Me && Pe.actions[fe].apply(ee, Me.from, Me.to)
                    }
                }
              }
              Me.preventDefault()
            }
          },
          onclick: ee => {
            for (let Me = 0; Me < this.items.length; Me++) this.items[Me].dom.contains(ee.target) && this.moveSelection(Me)
          }
        }), this.dom = (0, Ee.e)("div", {
          class: "cm-panel-lint"
        }, this.list, (0, Ee.e)("button", {
          type: "button",
          name: "close",
          "aria-label": this.view.state.phrase("close"),
          onclick: () => ue(this.view)
        }, "\xd7")), this.update()
      }
      get selectedIndex() {
        let ee = this.view.state.field(de).selected;
        if (!ee) return -1;
        for (let Me = 0; Me < this.items.length; Me++)
          if (this.items[Me].diagnostic == ee.diagnostic) return Me;
        return -1
      }
      update() {
        let {
          diagnostics: ee,
          selected: Me
        } = this.view.state.field(de), Pe = 0, Be = !1, fe = null, Ee = new Set;
        for (ee.between(0, this.view.state.doc.length, ((ee, Ne, Qe) => {
            let {
              spec: Fe
            } = Qe;
            for (let ge of Fe.diagnostics) {
              if (Ee.has(ge)) continue;
              Ee.add(ge);
              let ee, Ne = -1;
              for (let Me = Pe; Me < this.items.length; Me++)
                if (this.items[Me].diagnostic == ge) {
                  Ne = Me;
                  break
                } Ne < 0 ? (ee = new Ae(this.view, ge), this.items.splice(Pe, 0, ee), Be = !0) : (ee = this.items[Ne], Ne > Pe && (this.items.splice(Pe, Ne - Pe), Be = !0)), Me && ee.diagnostic == Me.diagnostic ? ee.dom.hasAttribute("aria-selected") || (ee.dom.setAttribute("aria-selected", "true"), fe = ee) : ee.dom.hasAttribute("aria-selected") && ee.dom.removeAttribute("aria-selected"), Pe++
            }
          })); Pe < this.items.length && !(1 == this.items.length && this.items[0].diagnostic.from < 0);) Be = !0, this.items.pop();
        0 == this.items.length && (this.items.push(new Ae(this.view, {
          from: -1,
          to: -1,
          severity: "info",
          message: this.view.state.phrase("No diagnostics")
        })), Be = !0), fe ? (this.list.setAttribute("aria-activedescendant", fe.id), this.view.requestMeasure({
          key: this,
          read: () => ({
            sel: fe.dom.getBoundingClientRect(),
            panel: this.list.getBoundingClientRect()
          }),
          write: ee => {
            let {
              sel: Me,
              panel: Pe
            } = ee, Be = Pe.height / this.list.offsetHeight;
            Me.top < Pe.top ? this.list.scrollTop -= (Pe.top - Me.top) / Be : Me.bottom > Pe.bottom && (this.list.scrollTop += (Me.bottom - Pe.bottom) / Be)
          }
        })) : this.selectedIndex < 0 && this.list.removeAttribute("aria-activedescendant"), Be && this.sync()
      }
      sync() {
        let ee = this.list.firstChild;

        function Me() {
          let Me = ee;
          ee = Me.nextSibling, Me.remove()
        }
        for (let Pe of this.items)
          if (Pe.dom.parentNode == this.list) {
            for (; ee != Pe.dom;) Me();
            ee = Pe.dom.nextSibling
          } else this.list.insertBefore(Pe.dom, ee);
        for (; ee;) Me()
      }
      moveSelection(ee) {
        if (this.selectedIndex < 0) return;
        let Me = Fe(this.view.state.field(de).diagnostics, this.items[ee].diagnostic);
        Me && this.view.dispatch({
          selection: {
            anchor: Me.from,
            head: Me.to
          },
          scrollIntoView: !0,
          effects: ie.of(Me)
        })
      }
      static open(ee) {
        return new ae(ee)
      }
    }

    function oe(ee) {
      return `url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" ${arguments.length>1&&void 0!==arguments[1]?arguments[1]:'viewBox="0 0 40 40"'}>${encodeURIComponent(ee)}</svg>')`
    }

    function we(ee) {
      return oe(`<path d="m0 2.5 l2 -1.5 l1 0 l2 1.5 l1 0" stroke="${ee}" fill="none" stroke-width=".7"/>`, 'width="6" height="3"')
    }
    const Je = Be.l.baseTheme({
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
        backgroundImage: we("#d11")
      },
      ".cm-lintRange-warning": {
        backgroundImage: we("orange")
      },
      ".cm-lintRange-info": {
        backgroundImage: we("#999")
      },
      ".cm-lintRange-hint": {
        backgroundImage: we("#66d")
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

    function Xe(ee) {
      return "error" == ee ? 4 : "warning" == ee ? 3 : "info" == ee ? 2 : 1
    }

    function le(ee) {
      let Me = "hint",
        Pe = 1;
      for (let Be of ee) {
        let ee = Xe(Be.severity);
        ee > Pe && (Pe = ee, Me = Be.severity)
      }
      return Me
    }
    Be.n;
    const Ge = [de, Be.l.AM.compute([de], (ee => {
      let {
        selected: Me,
        panel: Pe
      } = ee.field(de);
      return Me && Pe && Me.from != Me.to ? Be.e.set([me.range(Me.from, Me.to)]) : Be.e.none
    })), (0, Be.Q)(Oe, {
      hideOn: ge
    }), Je]
  },
  55026: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => he,
      f: () => Re,
      h: () => te
    });
    var Be = Pe(54986),
      fe = Pe(54978),
      Ee = Pe(54996);
    const Ne = "function" == typeof String.prototype.normalize ? ee => ee.normalize("NFKD") : ee => ee;
    class Qe {
      constructor(ee, Me) {
        let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          Be = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ee.length,
          fe = arguments.length > 4 ? arguments[4] : void 0,
          Ee = arguments.length > 5 ? arguments[5] : void 0;
        this.test = Ee, this.value = {
          from: 0,
          to: 0
        }, this.done = !1, this.matches = [], this.buffer = "", this.bufferPos = 0, this.iter = ee.iterRange(Pe, Be), this.bufferStart = Pe, this.normalize = fe ? ee => fe(Ne(ee)) : Ne, this.query = this.normalize(Me)
      }
      peek() {
        if (this.bufferPos == this.buffer.length) {
          if (this.bufferStart += this.buffer.length, this.iter.next(), this.iter.done) return -1;
          this.bufferPos = 0, this.buffer = this.iter.value
        }
        return (0, fe.P)(this.buffer, this.bufferPos)
      }
      next() {
        for (; this.matches.length;) this.matches.pop();
        return this.nextOverlapping()
      }
      nextOverlapping() {
        for (;;) {
          let ee = this.peek();
          if (ee < 0) return this.done = !0, this;
          let Me = (0, fe.gb)(ee),
            Pe = this.bufferStart + this.bufferPos;
          this.bufferPos += (0, fe.T)(ee);
          let Be = this.normalize(Me);
          if (Be.length)
            for (let fe = 0, Ee = Pe;; fe++) {
              let ee = Be.charCodeAt(fe),
                Ne = this.match(ee, Ee, this.bufferPos + this.bufferStart);
              if (fe == Be.length - 1) {
                if (Ne) return this.value = Ne, this;
                break
              }
              Ee == Pe && fe < Me.length && Me.charCodeAt(fe) == ee && Ee++
            }
        }
      }
      match(ee, Me, Pe) {
        let Be = null;
        for (let fe = 0; fe < this.matches.length; fe += 2) {
          let Me = this.matches[fe],
            Ee = !1;
          this.query.charCodeAt(Me) == ee && (Me == this.query.length - 1 ? Be = {
            from: this.matches[fe + 1],
            to: Pe
          } : (this.matches[fe]++, Ee = !0)), Ee || (this.matches.splice(fe, 2), fe -= 2)
        }
        return this.query.charCodeAt(0) == ee && (1 == this.query.length ? Be = {
          from: Me,
          to: Pe
        } : this.matches.push(1, Me)), Be && this.test && !this.test(Be.from, Be.to, this.buffer, this.bufferStart) && (Be = null), Be
      }
    }
    "undefined" != typeof Symbol && (Qe.prototype[Symbol.iterator] = function() {
      return this
    });
    const Fe = {
        from: -1,
        to: -1,
        match: /.*/.exec("")
      },
      ge = "gm" + (null == /x/.unicode ? "" : "u");
    class Ue {
      constructor(ee, Me, Pe) {
        let Be = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          fe = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : ee.length;
        if (this.text = ee, this.to = fe, this.curLine = "", this.done = !1, this.value = Fe, /\\[sWDnr]|\n|\r|\[\^/.test(Me)) return new ie(ee, Me, Pe, Be, fe);
        this.re = new RegExp(Me, ge + ((null === Pe || void 0 === Pe ? void 0 : Pe.ignoreCase) ? "i" : "")), this.test = null === Pe || void 0 === Pe ? void 0 : Pe.test, this.iter = ee.iter();
        let Ee = ee.lineAt(Be);
        this.curLineStart = Ee.from, this.matchPos = de(ee, Be), this.getLine(this.curLineStart)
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
          let Me = this.matchPos <= this.to && this.re.exec(this.curLine);
          if (Me) {
            let Pe = this.curLineStart + Me.index,
              Be = Pe + Me[0].length;
            if (this.matchPos = de(this.text, Be + (Pe == Be ? 1 : 0)), Pe == this.curLineStart + this.curLine.length && this.nextLine(), (Pe < Be || Pe > this.value.to) && (!this.test || this.test(Pe, Be, Me))) return this.value = {
              from: Pe,
              to: Be,
              match: Me
            }, this;
            ee = this.matchPos - this.curLineStart
          } else {
            if (!(this.curLineStart + this.curLine.length < this.to)) return this.done = !0, this;
            this.nextLine(), ee = 0
          }
        }
      }
    }
    const Ke = new WeakMap;
    class ke {
      constructor(ee, Me) {
        this.from = ee, this.text = Me
      }
      get to() {
        return this.from + this.text.length
      }
      static get(ee, Me, Pe) {
        let Be = Ke.get(ee);
        if (!Be || Be.from >= Pe || Be.to <= Me) {
          let Be = new ke(Me, ee.sliceString(Me, Pe));
          return Ke.set(ee, Be), Be
        }
        if (Be.from == Me && Be.to == Pe) return Be;
        let {
          text: fe,
          from: Ee
        } = Be;
        return Ee > Me && (fe = ee.sliceString(Me, Ee) + fe, Ee = Me), Be.to < Pe && (fe += ee.sliceString(Be.to, Pe)), Ke.set(ee, new ke(Ee, fe)), new ke(Me, fe.slice(Me - Ee, Pe - Ee))
      }
    }
    class ie {
      constructor(ee, Me, Pe, Be, fe) {
        this.text = ee, this.to = fe, this.done = !1, this.value = Fe, this.matchPos = de(ee, Be), this.re = new RegExp(Me, ge + ((null === Pe || void 0 === Pe ? void 0 : Pe.ignoreCase) ? "i" : "")), this.test = null === Pe || void 0 === Pe ? void 0 : Pe.test, this.flat = ke.get(ee, Be, this.chunkEnd(Be + 5e3))
      }
      chunkEnd(ee) {
        return ee >= this.to ? this.to : this.text.lineAt(ee).to
      }
      next() {
        for (;;) {
          let ee = this.re.lastIndex = this.matchPos - this.flat.from,
            Me = this.re.exec(this.flat.text);
          if (Me && !Me[0] && Me.index == ee && (this.re.lastIndex = ee + 1, Me = this.re.exec(this.flat.text)), Me) {
            let ee = this.flat.from + Me.index,
              Pe = ee + Me[0].length;
            if ((this.flat.to >= this.to || Me.index + Me[0].length <= this.flat.text.length - 10) && (!this.test || this.test(ee, Pe, Me))) return this.value = {
              from: ee,
              to: Pe,
              match: Me
            }, this.matchPos = de(this.text, Pe + (ee == Pe ? 1 : 0)), this
          }
          if (this.flat.to == this.to) return this.done = !0, this;
          this.flat = ke.get(this.text, this.flat.from, this.chunkEnd(this.flat.from + 2 * this.flat.text.length))
        }
      }
    }

    function de(ee, Me) {
      if (Me >= ee.length) return Me;
      let Pe, Be = ee.lineAt(Me);
      for (; Me < Be.to && (Pe = Be.text.charCodeAt(Me - Be.from)) >= 56320 && Pe < 57344;) Me++;
      return Me
    }
    "undefined" != typeof Symbol && (Ue.prototype[Symbol.iterator] = ie.prototype[Symbol.iterator] = function() {
      return this
    });
    const me = {
        highlightWordAroundCursor: !1,
        minSelectionLength: 1,
        maxMatches: 100,
        wholeWords: !1
      },
      Oe = fe.q.define({
        combine: ee => (0, fe.V)(ee, me, {
          highlightWordAroundCursor: (ee, Me) => ee || Me,
          minSelectionLength: Math.min,
          maxMatches: Math.min
        })
      });

    function Re(ee) {
      let Me = [Ie, re];
      return ee && Me.push(Oe.of(ee)), Me
    }
    const ue = Be.e.mark({
        class: "cm-selectionMatch"
      }),
      Ze = Be.e.mark({
        class: "cm-selectionMatch cm-selectionMatch-main"
      });

    function Se(ee, Me, Pe, Be) {
      return (0 == Pe || ee(Me.sliceDoc(Pe - 1, Pe)) != fe.j.Word) && (Be == Me.doc.length || ee(Me.sliceDoc(Be, Be + 1)) != fe.j.Word)
    }
    const re = Be.q.fromClass(class {
        constructor(ee) {
          this.AM = this.getDeco(ee)
        }
        update(ee) {
          (ee.selectionSet || ee.docChanged || ee.viewportChanged) && (this.AM = this.getDeco(ee.view))
        }
        getDeco(ee) {
          let Me = ee.state.facet(Oe),
            {
              state: Pe
            } = ee,
            Ee = Pe.selection;
          if (Ee.OO.length > 1) return Be.e.none;
          let Ne, Fe = Ee.main,
            ge = null;
          if (Fe.empty) {
            if (!Me.highlightWordAroundCursor) return Be.e.none;
            let ee = Pe.wordAt(Fe.head);
            if (!ee) return Be.e.none;
            ge = Pe.charCategorizer(Fe.head), Ne = Pe.sliceDoc(ee.from, ee.to)
          } else {
            let ee = Fe.to - Fe.from;
            if (ee < Me.minSelectionLength || ee > 200) return Be.e.none;
            if (Me.wholeWords) {
              if (Ne = Pe.sliceDoc(Fe.from, Fe.to), ge = Pe.charCategorizer(Fe.head), !Se(ge, Pe, Fe.from, Fe.to) || ! function(ee, Me, Pe, Be) {
                  return ee(Me.sliceDoc(Pe, Pe + 1)) == fe.j.Word && ee(Me.sliceDoc(Be - 1, Be)) == fe.j.Word
                }(ge, Pe, Fe.from, Fe.to)) return Be.e.none
            } else if (Ne = Pe.sliceDoc(Fe.from, Fe.to), !Ne) return Be.e.none
          }
          let Ue = [];
          for (let fe of ee.ePe) {
            let ee = new Qe(Pe.doc, Ne, fe.from, fe.to);
            for (; !ee.next().done;) {
              let {
                from: fe,
                to: Ee
              } = ee.value;
              if ((!ge || Se(ge, Pe, fe, Ee)) && (Fe.empty && fe <= Fe.from && Ee >= Fe.to ? Ue.push(Ze.range(fe, Ee)) : (fe >= Fe.to || Ee <= Fe.from) && Ue.push(ue.range(fe, Ee)), Ue.length > Me.maxMatches)) return Be.e.none
            }
          }
          return Be.e.set(Ue)
        }
      }, {
        AM: ee => ee.AM
      }),
      Ie = Be.l.baseTheme({
        ".cm-selectionMatch": {
          backgroundColor: "#99ff7780"
        },
        ".cm-searchMatch .cm-selectionMatch": {
          backgroundColor: "transparent"
        }
      });
    const De = fe.q.define({
      combine: ee => (0, fe.V)(ee, {
        top: !1,
        caseSensitive: !1,
        literal: !1,
        regexp: !1,
        wholeWord: !1,
        createPanel: ee => new eM(ee),
        scrollToMatch: ee => Be.l.scrollIntoView(ee)
      })
    });
    class be {
      constructor(ee) {
        this.search = ee.search, this.caseSensitive = !!ee.caseSensitive, this.literal = !!ee.literal, this.regexp = !!ee.regexp, this.replace = ee.replace || "", this.valid = !!this.search && (!this.regexp || function(ee) {
          try {
            return new RegExp(ee, ge), !0
          } catch (Me) {
            return !1
          }
        }(this.search)), this.unquoted = this.unquote(this.search), this.wholeWord = !!ee.wholeWord, this.test = ee.test
      }
      unquote(ee) {
        return this.literal ? ee : ee.replace(/\\([nrt\\])/g, ((ee, Me) => "n" == Me ? "\n" : "r" == Me ? "\r" : "t" == Me ? "\t" : "\\"))
      }
      eq(ee) {
        return this.search == ee.search && this.replace == ee.replace && this.caseSensitive == ee.caseSensitive && this.regexp == ee.regexp && this.wholeWord == ee.wholeWord && this.test == ee.test
      }
      create() {
        return this.regexp ? new Je(this) : new Ae(this)
      }
      getCursor(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Pe = arguments.length > 2 ? arguments[2] : void 0,
          Be = ee.doc ? ee : fe.o.create({
            doc: ee
          });
        return null == Pe && (Pe = Be.doc.length), this.regexp ? ae(this, Be, Me, Pe) : ne(this, Be, Me, Pe)
      }
    }
    class ve {
      constructor(ee) {
        this.spec = ee
      }
    }

    function ne(ee, Me, Pe, Be) {
      let Ee;
      var Ne, Fe;
      return ee.wholeWord && (Ne = Me.doc, Fe = Me.charCategorizer(Me.selection.main.head), Ee = (ee, Me, Pe, Be) => ((Be > ee || Be + Pe.length < Me) && (Be = Math.max(0, ee - 2), Pe = Ne.sliceString(Be, Math.min(Ne.length, Me + 2))), (Fe(oe(Pe, ee - Be)) != fe.j.Word || Fe(we(Pe, ee - Be)) != fe.j.Word) && (Fe(we(Pe, Me - Be)) != fe.j.Word || Fe(oe(Pe, Me - Be)) != fe.j.Word))), ee.test && (Ee = function(ee, Me, Pe) {
        return (Be, fe, Ee, Ne) => {
          if (Pe && !Pe(Be, fe, Ee, Ne)) return !1;
          let Qe = Be >= Ne && fe <= Ne + Ee.length ? Ee.slice(Be - Ne, fe - Ne) : Me.doc.sliceString(Be, fe);
          return ee(Qe, Me, Be, fe)
        }
      }(ee.test, Me, Ee)), new Qe(Me.doc, ee.unquoted, Pe, Be, ee.caseSensitive ? void 0 : ee => ee.toLowerCase(), Ee)
    }
    class Ae extends ve {
      constructor(ee) {
        super(ee)
      }
      nextMatch(ee, Me, Pe) {
        let Be = ne(this.spec, ee, Pe, ee.doc.length).nextOverlapping();
        if (Be.done) {
          let Pe = Math.min(ee.doc.length, Me + this.spec.unquoted.length);
          Be = ne(this.spec, ee, 0, Pe).nextOverlapping()
        }
        return Be.done || Be.value.from == Me && Be.value.to == Pe ? null : Be.value
      }
      prevMatchInRange(ee, Me, Pe) {
        for (let Be = Pe;;) {
          let Pe = Math.max(Me, Be - 1e4 - this.spec.unquoted.length),
            fe = ne(this.spec, ee, Pe, Be),
            Ee = null;
          for (; !fe.nextOverlapping().done;) Ee = fe.value;
          if (Ee) return Ee;
          if (Pe == Me) return null;
          Be -= 1e4
        }
      }
      prevMatch(ee, Me, Pe) {
        let Be = this.prevMatchInRange(ee, 0, Me);
        return Be || (Be = this.prevMatchInRange(ee, Math.max(0, Pe - this.spec.unquoted.length), ee.doc.length)), !Be || Be.from == Me && Be.to == Pe ? null : Be
      }
      getReplacement(ee) {
        return this.spec.unquote(this.spec.replace)
      }
      matchAll(ee, Me) {
        let Pe = ne(this.spec, ee, 0, ee.doc.length),
          Be = [];
        for (; !Pe.next().done;) {
          if (Be.length >= Me) return null;
          Be.push(Pe.value)
        }
        return Be
      }
      highlight(ee, Me, Pe, Be) {
        let fe = ne(this.spec, ee, Math.max(0, Me - this.spec.unquoted.length), Math.min(Pe + this.spec.unquoted.length, ee.doc.length));
        for (; !fe.next().done;) Be(fe.value.from, fe.value.to)
      }
    }

    function ae(ee, Me, Pe, Be) {
      let Ee;
      var Ne;
      return ee.wholeWord && (Ne = Me.charCategorizer(Me.selection.main.head), Ee = (ee, Me, Pe) => !Pe[0].length || (Ne(oe(Pe.input, Pe.index)) != fe.j.Word || Ne(we(Pe.input, Pe.index)) != fe.j.Word) && (Ne(we(Pe.input, Pe.index + Pe[0].length)) != fe.j.Word || Ne(oe(Pe.input, Pe.index + Pe[0].length)) != fe.j.Word)), ee.test && (Ee = function(ee, Me, Pe) {
        return (Be, fe, Ee) => (!Pe || Pe(Be, fe, Ee)) && ee(Ee[0], Me, Be, fe)
      }(ee.test, Me, Ee)), new Ue(Me.doc, ee.search, {
        ignoreCase: !ee.caseSensitive,
        test: Ee
      }, Pe, Be)
    }

    function oe(ee, Me) {
      return ee.slice((0, fe.bb)(ee, Me, !1), Me)
    }

    function we(ee, Me) {
      return ee.slice(Me, (0, fe.bb)(ee, Me))
    }
    class Je extends ve {
      nextMatch(ee, Me, Pe) {
        let Be = ae(this.spec, ee, Pe, ee.doc.length).next();
        return Be.done && (Be = ae(this.spec, ee, 0, Me).next()), Be.done ? null : Be.value
      }
      prevMatchInRange(ee, Me, Pe) {
        for (let Be = 1;; Be++) {
          let fe = Math.max(Me, Pe - 1e4 * Be),
            Ee = ae(this.spec, ee, fe, Pe),
            Ne = null;
          for (; !Ee.next().done;) Ne = Ee.value;
          if (Ne && (fe == Me || Ne.from > fe + 10)) return Ne;
          if (fe == Me) return null
        }
      }
      prevMatch(ee, Me, Pe) {
        return this.prevMatchInRange(ee, 0, Me) || this.prevMatchInRange(ee, Pe, ee.doc.length)
      }
      getReplacement(ee) {
        return this.spec.unquote(this.spec.replace).replace(/\$([$&]|\d+)/g, ((Me, Pe) => {
          if ("&" == Pe) return ee.match[0];
          if ("$" == Pe) return "$";
          for (let Be = Pe.length; Be > 0; Be--) {
            let Me = +Pe.slice(0, Be);
            if (Me > 0 && Me < ee.match.length) return ee.match[Me] + Pe.slice(Be)
          }
          return Me
        }))
      }
      matchAll(ee, Me) {
        let Pe = ae(this.spec, ee, 0, ee.doc.length),
          Be = [];
        for (; !Pe.next().done;) {
          if (Be.length >= Me) return null;
          Be.push(Pe.value)
        }
        return Be
      }
      highlight(ee, Me, Pe, Be) {
        let fe = ae(this.spec, ee, Math.max(0, Me - 250), Math.min(Pe + 250, ee.doc.length));
        for (; !fe.next().done;) Be(fe.value.from, fe.value.to)
      }
    }
    const Xe = fe.G.define(),
      le = fe.G.define(),
      Ge = fe.J.define({
        create: ee => new Ve(pe(ee).create(), null),
        update(ee, Me) {
          for (let Pe of Me.effects) Pe.is(Xe) ? ee = new Ve(Pe.value.create(), ee.panel) : Pe.is(le) && (ee = new Ve(ee.query, Pe.value ? ze : null));
          return ee
        },
        provide: ee => Be.lb.from(ee, (ee => ee.panel))
      });
    class Ve {
      constructor(ee, Me) {
        this.query = ee, this.panel = Me
      }
    }
    const ye = Be.e.mark({
        class: "cm-searchMatch"
      }),
      Le = Be.e.mark({
        class: "cm-searchMatch cm-searchMatch-selected"
      }),
      Ce = Be.q.fromClass(class {
        constructor(ee) {
          this.view = ee, this.AM = this.highlight(ee.state.field(Ge))
        }
        update(ee) {
          let Me = ee.state.field(Ge);
          (Me != ee.startState.field(Ge) || ee.docChanged || ee.selectionSet || ee.viewportChanged) && (this.AM = this.highlight(Me))
        }
        highlight(ee) {
          let {
            query: Me,
            panel: Pe
          } = ee;
          if (!Pe || !Me.spec.valid) return Be.e.none;
          let {
            view: Ee
          } = this, Ne = new fe.y;
          for (let Be = 0, fe = Ee.ePe, Qe = fe.length; Be < Qe; Be++) {
            let {
              from: ee,
              to: Pe
            } = fe[Be];
            for (; Be < Qe - 1 && Pe > fe[Be + 1].from - 500;) Pe = fe[++Be].to;
            Me.highlight(Ee.state, ee, Pe, ((ee, Me) => {
              let Pe = Ee.state.selection.OO.some((Pe => Pe.from == ee && Pe.to == Me));
              Ne.add(ee, Me, Pe ? Le : ye)
            }))
          }
          return Ne.finish()
        }
      }, {
        AM: ee => ee.AM
      });

    function We(ee) {
      return Me => {
        let Pe = Me.state.field(Ge, !1);
        return Pe && Pe.query.spec.valid ? ee(Me, Pe) : se(Me)
      }
    }
    const Ye = We(((ee, Me) => {
        let {
          query: Pe
        } = Me, {
          to: Be
        } = ee.state.selection.main, Ee = Pe.nextMatch(ee.state, Be, Be);
        if (!Ee) return !1;
        let Ne = fe.k.single(Ee.from, Ee.to),
          Qe = ee.state.facet(De);
        return ee.dispatch({
          selection: Ne,
          effects: [fM(ee, Ee), Qe.scrollToMatch(Ne.main, ee)],
          userEvent: "select.search"
        }), je(ee), !0
      })),
      Te = We(((ee, Me) => {
        let {
          query: Pe
        } = Me, {
          state: Be
        } = ee, {
          from: Ee
        } = Be.selection.main, Ne = Pe.prevMatch(Be, Ee, Ee);
        if (!Ne) return !1;
        let Qe = fe.k.single(Ne.from, Ne.to),
          Fe = ee.state.facet(De);
        return ee.dispatch({
          selection: Qe,
          effects: [fM(ee, Ne), Fe.scrollToMatch(Qe.main, ee)],
          userEvent: "select.search"
        }), je(ee), !0
      })),
      xe = We(((ee, Me) => {
        let {
          query: Pe
        } = Me, Be = Pe.matchAll(ee.state, 1e3);
        return !(!Be || !Be.length) && (ee.dispatch({
          selection: fe.k.create(Be.map((ee => fe.k.range(ee.from, ee.to)))),
          userEvent: "select.search.matches"
        }), !0)
      })),
      He = We(((ee, Me) => {
        let {
          query: Pe
        } = Me, {
          state: Ee
        } = ee, {
          from: Ne,
          to: Qe
        } = Ee.selection.main;
        if (Ee.readOnly) return !1;
        let Fe = Pe.nextMatch(Ee, Ne, Ne);
        if (!Fe) return !1;
        let ge, Ue, Ke = Fe,
          ke = [],
          ie = [];
        Ke.from == Ne && Ke.to == Qe && (Ue = Ee.toText(Pe.getReplacement(Ke)), ke.push({
          from: Ke.from,
          to: Ke.to,
          insert: Ue
        }), Ke = Pe.nextMatch(Ee, Ke.from, Ke.to), ie.push(Be.l.announce.of(Ee.phrase("replaced match on line $", Ee.doc.lineAt(Ne).number) + ".")));
        let de = ee.state.changes(ke);
        return Ke && (ge = fe.k.single(Ke.from, Ke.to).map(de), ie.push(fM(ee, Ke)), ie.push(Ee.facet(De).scrollToMatch(ge.main, ee))), ee.dispatch({
          changes: de,
          selection: ge,
          effects: ie,
          userEvent: "input.replace"
        }), !0
      })),
      qe = We(((ee, Me) => {
        let {
          query: Pe
        } = Me;
        if (ee.state.readOnly) return !1;
        let fe = Pe.matchAll(ee.state, 1e9).map((ee => {
          let {
            from: Me,
            to: Be
          } = ee;
          return {
            from: Me,
            to: Be,
            insert: Pe.getReplacement(ee)
          }
        }));
        if (!fe.length) return !1;
        let Ee = ee.state.phrase("replaced $ matches", fe.length) + ".";
        return ee.dispatch({
          changes: fe,
          effects: Be.l.announce.of(Ee),
          userEvent: "input.replace.all"
        }), !0
      }));

    function ze(ee) {
      return ee.state.facet(De).createPanel(ee)
    }

    function pe(ee, Me) {
      var Pe, Be, fe, Ee, Ne;
      let Qe = ee.selection.main,
        Fe = Qe.empty || Qe.to > Qe.from + 100 ? "" : ee.sliceDoc(Qe.from, Qe.to);
      if (Me && !Fe) return Me;
      let ge = ee.facet(De);
      return new be({
        search: (null !== (Pe = null === Me || void 0 === Me ? void 0 : Me.literal) && void 0 !== Pe ? Pe : ge.literal) ? Fe : Fe.replace(/\n/g, "\\n"),
        caseSensitive: null !== (Be = null === Me || void 0 === Me ? void 0 : Me.caseSensitive) && void 0 !== Be ? Be : ge.caseSensitive,
        literal: null !== (fe = null === Me || void 0 === Me ? void 0 : Me.literal) && void 0 !== fe ? fe : ge.literal,
        regexp: null !== (Ee = null === Me || void 0 === Me ? void 0 : Me.regexp) && void 0 !== Ee ? Ee : ge.regexp,
        wholeWord: null !== (Ne = null === Me || void 0 === Me ? void 0 : Me.wholeWord) && void 0 !== Ne ? Ne : ge.wholeWord
      })
    }

    function ce(ee) {
      let Me = (0, Be.C)(ee, ze);
      return Me && Me.dom.querySelector("[main-field]")
    }

    function je(ee) {
      let Me = ce(ee);
      Me && Me == ee.root.activeElement && Me.select()
    }
    const se = ee => {
        let Me = ee.state.field(Ge, !1);
        if (Me && Me.panel) {
          let Pe = ce(ee);
          if (Pe && Pe != ee.root.activeElement) {
            let Be = pe(ee.state, Me.query.spec);
            Be.valid && ee.dispatch({
              effects: Xe.of(Be)
            }), Pe.focus(), Pe.select()
          }
        } else ee.dispatch({
          effects: [le.of(!0), Me ? Xe.of(pe(ee.state, Me.query.spec)) : fe.G.appendConfig.of(NM)]
        });
        return !0
      },
      he = ee => {
        let Me = ee.state.field(Ge, !1);
        if (!Me || !Me.panel) return !1;
        let Pe = (0, Be.C)(ee, ze);
        return Pe && Pe.dom.contains(ee.root.activeElement) && ee.focus(), ee.dispatch({
          effects: le.of(!1)
        }), !0
      },
      te = [{
        key: "Mod-f",
        run: se,
        scope: "editor search-panel"
      }, {
        key: "F3",
        run: Ye,
        shift: Te,
        scope: "editor search-panel",
        preventDefault: !0
      }, {
        key: "Mod-g",
        run: Ye,
        shift: Te,
        scope: "editor search-panel",
        preventDefault: !0
      }, {
        key: "Escape",
        run: he,
        scope: "editor search-panel"
      }, {
        key: "Mod-Shift-l",
        run: ee => {
          let {
            state: Me,
            dispatch: Pe
          } = ee, Be = Me.selection;
          if (Be.OO.length > 1 || Be.main.empty) return !1;
          let {
            from: Ee,
            to: Ne
          } = Be.main, Fe = [], ge = 0;
          for (let Ue = new Qe(Me.doc, Me.sliceDoc(Ee, Ne)); !Ue.next().done;) {
            if (Fe.length > 1e3) return !1;
            Ue.value.from == Ee && (ge = Fe.length), Fe.push(fe.k.range(Ue.value.from, Ue.value.to))
          }
          return Pe(Me.update({
            selection: fe.k.create(Fe, ge),
            userEvent: "select.search.matches"
          })), !0
        }
      }, {
        key: "Mod-Alt-g",
        run: ee => {
          let {
            state: Me
          } = ee, Pe = String(Me.doc.lineAt(ee.state.selection.main.head).number), {
            close: Ee,
            result: Ne
          } = (0, Be.hb)(ee, {
            label: Me.phrase("Go to line"),
            input: {
              type: "text",
              name: "line",
              value: Pe
            },
            focus: !0,
            submitLabel: Me.phrase("go")
          });
          return Ne.then((Pe => {
            let Ne = Pe && /^([+-])?(\d+)?(:\d+)?(%)?$/.exec(Pe.elements.line.value);
            if (!Ne) return void ee.dispatch({
              effects: Ee
            });
            let Qe = Me.doc.lineAt(Me.selection.main.head),
              [, Fe, ge, Ue, Ke] = Ne,
              ke = Ue ? +Ue.slice(1) : 0,
              ie = ge ? +ge : Qe.number;
            if (ge && Ke) {
              let ee = ie / 100;
              Fe && (ee = ee * ("-" == Fe ? -1 : 1) + Qe.number / Me.doc.lines), ie = Math.round(Me.doc.lines * ee)
            } else ge && Fe && (ie = ie * ("-" == Fe ? -1 : 1) + Qe.number);
            let de = Me.doc.line(Math.max(1, Math.min(Me.doc.lines, ie))),
              me = fe.k.cursor(de.from + Math.max(0, Math.min(ke, de.length)));
            ee.dispatch({
              effects: [Ee, Be.l.scrollIntoView(me.from, {
                y: "center"
              })],
              selection: me
            })
          })), !0
        }
      }, {
        key: "Mod-d",
        run: ee => {
          let {
            state: Me,
            dispatch: Pe
          } = ee, {
            OO: Ee
          } = Me.selection;
          if (Ee.some((ee => ee.from === ee.to))) return (ee => {
            let {
              state: Me,
              dispatch: Pe
            } = ee, {
              selection: Be
            } = Me, Ee = fe.k.create(Be.OO.map((ee => Me.wordAt(ee.head) || fe.k.cursor(ee.head))), Be.mainIndex);
            return !Ee.eq(Be) && (Pe(Me.update({
              selection: Ee
            })), !0)
          })({
            state: Me,
            dispatch: Pe
          });
          let Ne = Me.sliceDoc(Ee[0].from, Ee[0].to);
          if (Me.selection.OO.some((ee => Me.sliceDoc(ee.from, ee.to) != Ne))) return !1;
          let Fe = function(ee, Me) {
            let {
              main: Pe,
              OO: Be
            } = ee.selection, fe = ee.wordAt(Pe.head), Ee = fe && fe.from == Pe.from && fe.to == Pe.to;
            for (let Ne = !1, Fe = new Qe(ee.doc, Me, Be[Be.length - 1].to);;) {
              if (Fe.next(), !Fe.done) {
                if (Ne && Be.some((ee => ee.from == Fe.value.from))) continue;
                if (Ee) {
                  let Me = ee.wordAt(Fe.value.from);
                  if (!Me || Me.from != Fe.value.from || Me.to != Fe.value.to) continue
                }
                return Fe.value
              }
              if (Ne) return null;
              Fe = new Qe(ee.doc, Me, 0, Math.max(0, Be[Be.length - 1].from - 1)), Ne = !0
            }
          }(Me, Ne);
          return !!Fe && (Pe(Me.update({
            selection: Me.selection.addRange(fe.k.range(Fe.from, Fe.to), !1),
            effects: Be.l.scrollIntoView(Fe.to)
          })), !0)
        },
        preventDefault: !0
      }];
    class eM {
      constructor(ee) {
        this.view = ee;
        let Me = this.query = ee.state.field(Ge).query.spec;

        function Pe(ee, Me, Pe) {
          return (0, Ee.e)("button", {
            class: "cm-button",
            name: ee,
            onclick: Me,
            type: "button"
          }, Pe)
        }
        this.commit = this.commit.bind(this), this.searchField = (0, Ee.e)("input", {
          value: Me.search,
          placeholder: MM(ee, "Find"),
          "aria-label": MM(ee, "Find"),
          class: "cm-textfield",
          name: "search",
          form: "",
          "main-field": "true",
          onchange: this.commit,
          onkeyup: this.commit
        }), this.replaceField = (0, Ee.e)("input", {
          value: Me.replace,
          placeholder: MM(ee, "Replace"),
          "aria-label": MM(ee, "Replace"),
          class: "cm-textfield",
          name: "replace",
          form: "",
          onchange: this.commit,
          onkeyup: this.commit
        }), this.caseField = (0, Ee.e)("input", {
          type: "checkbox",
          name: "case",
          form: "",
          checked: Me.caseSensitive,
          onchange: this.commit
        }), this.reField = (0, Ee.e)("input", {
          type: "checkbox",
          name: "re",
          form: "",
          checked: Me.regexp,
          onchange: this.commit
        }), this.wordField = (0, Ee.e)("input", {
          type: "checkbox",
          name: "word",
          form: "",
          checked: Me.wholeWord,
          onchange: this.commit
        }), this.dom = (0, Ee.e)("div", {
          onkeydown: ee => this.keydown(ee),
          class: "cm-search"
        }, [this.searchField, Pe("next", (() => Ye(ee)), [MM(ee, "next")]), Pe("prev", (() => Te(ee)), [MM(ee, "previous")]), Pe("select", (() => xe(ee)), [MM(ee, "all")]), (0, Ee.e)("label", null, [this.caseField, MM(ee, "match case")]), (0, Ee.e)("label", null, [this.reField, MM(ee, "regexp")]), (0, Ee.e)("label", null, [this.wordField, MM(ee, "by word")]), ...ee.state.readOnly ? [] : [(0, Ee.e)("br"), this.replaceField, Pe("replace", (() => He(ee)), [MM(ee, "replace")]), Pe("replaceAll", (() => qe(ee)), [MM(ee, "replace all")])], (0, Ee.e)("button", {
          name: "close",
          onclick: () => he(ee),
          "aria-label": MM(ee, "close"),
          type: "button"
        }, ["\xd7"])])
      }
      commit() {
        let ee = new be({
          search: this.searchField.value,
          caseSensitive: this.caseField.checked,
          regexp: this.reField.checked,
          wholeWord: this.wordField.checked,
          replace: this.replaceField.value
        });
        ee.eq(this.query) || (this.query = ee, this.view.dispatch({
          effects: Xe.of(ee)
        }))
      }
      keydown(ee) {
        (0, Be.eb)(this.view, ee, "search-panel") ? ee.preventDefault(): 13 == ee.keyCode && ee.target == this.searchField ? (ee.preventDefault(), (ee.shiftKey ? Te : Ye)(this.view)) : 13 == ee.keyCode && ee.target == this.replaceField && (ee.preventDefault(), He(this.view))
      }
      update(ee) {
        for (let Me of ee.transactions)
          for (let ee of Me.effects) ee.is(Xe) && !ee.value.eq(this.query) && this.setQuery(ee.value)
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
        return this.view.state.facet(De).top
      }
    }

    function MM(ee, Me) {
      return ee.state.phrase(Me)
    }
    const PM = 30,
      BM = /[\s\.,:;?!]/;

    function fM(ee, Me) {
      let {
        from: Pe,
        to: fe
      } = Me, Ee = ee.state.doc.lineAt(Pe), Ne = ee.state.doc.lineAt(fe).to, Qe = Math.max(Ee.from, Pe - PM), Fe = Math.min(Ne, fe + PM), ge = ee.state.sliceDoc(Qe, Fe);
      if (Qe != Ee.from)
        for (let Be = 0; Be < PM; Be++)
          if (!BM.test(ge[Be + 1]) && BM.test(ge[Be])) {
            ge = ge.slice(Be);
            break
          } if (Fe != Ne)
        for (let Be = ge.length - 1; Be > ge.length - PM; Be--)
          if (!BM.test(ge[Be - 1]) && BM.test(ge[Be])) {
            ge = ge.slice(0, Be);
            break
          } return Be.l.announce.of(`${ee.state.phrase("current match")}. ${ge} ${ee.state.phrase("on line")} ${Ee.number}.`)
    }
    const EM = Be.l.baseTheme({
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
      NM = [Ge, fe.v.low(Ce), EM]
  },
  54986: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => Je,
      i: () => gM,
      l: () => nf,
      n: () => QN,
      q: () => jM,
      t: () => oe,
      u: () => wE,
      y: () => hf,
      A: () => QE,
      C: () => hE,
      E: () => cE,
      H: () => kN,
      N: () => ZE,
      L: () => JN,
      O: () => mE,
      Q: () => pE,
      S: () => Gf,
      T: () => AN,
      W: () => qM,
      Z: () => DE,
      bb: () => AE,
      eb: () => Lf,
      hb: () => BN,
      lb: () => PN,
      mb: () => YE
    });
    for (var Be = Pe(54978), fe = Pe(54989), Ee = {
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
      }, Ne = {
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
      }, Qe = "undefined" != typeof navigator && /Mac/.test(navigator.platform), Fe = "undefined" != typeof navigator && /MSIE \d|Trident\/(?:[7-9]|\d{2,})\..*rv:(\d+)/.exec(navigator.userAgent), ge = 0; ge < 10; ge++) Ee[48 + ge] = Ee[96 + ge] = String(ge);
    for (ge = 1; ge <= 24; ge++) Ee[ge + 111] = "F" + ge;
    for (ge = 65; ge <= 90; ge++) Ee[ge] = String.fromCharCode(ge + 32), Ne[ge] = String.fromCharCode(ge);
    for (var Ue in Ee) Ne.hasOwnProperty(Ue) || (Ne[Ue] = Ee[Ue]);
    var Ke = Pe(54996);
    let ke = "undefined" != typeof navigator ? navigator : {
        userAgent: "",
        vendor: "",
        platform: ""
      },
      ie = "undefined" != typeof document ? document : {
        documentElement: {
          style: {}
        }
      };
    const de = /Edge\/(\d+)/.exec(ke.userAgent),
      me = /MSIE \d/.test(ke.userAgent),
      Oe = /Trident\/(?:[7-9]|\d{2,})\..*rv:(\d+)/.exec(ke.userAgent),
      Re = !!(me || Oe || de),
      ue = !Re && /gecko\/(\d+)/i.test(ke.userAgent),
      Ze = !Re && /Chrome\/(\d+)/.exec(ke.userAgent),
      Se = "webkitFontSmoothing" in ie.documentElement.style,
      re = !Re && /Apple Computer/.test(ke.vendor),
      Ie = re && (/Mobile\/\w+/.test(ke.userAgent) || ke.maxTouchPoints > 2);
    var De = {
      mac: Ie || /Mac/.test(ke.platform),
      windows: /Win/.test(ke.platform),
      linux: /Linux|X11/.test(ke.platform),
      ie: Re,
      ie_version: me ? ie.documentMode || 6 : Oe ? +Oe[1] : de ? +de[1] : 0,
      gecko: ue,
      gecko_version: ue ? +(/Firefox\/(\d+)/.exec(ke.userAgent) || [0, 0])[1] : 0,
      chrome: !!Ze,
      chrome_version: Ze ? +Ze[1] : 0,
      ios: Ie,
      android: /Android\b/.test(ke.userAgent),
      webkit: Se,
      webkit_version: Se ? +(/\bAppleWebKit\/(\d+)/.exec(ke.userAgent) || [0, 0])[1] : 0,
      safari: re,
      safari_version: re ? +(/\bVersion\/(\d+(\.\d+)?)/.exec(ke.userAgent) || [0, 0])[1] : 0,
      tabSize: null != ie.documentElement.style.tabSize ? "tab-size" : "-moz-tab-size"
    };

    function be(ee, Me) {
      for (let Pe in ee) "class" == Pe && Me.class ? Me.class += " " + ee.class : "style" == Pe && Me.style ? Me.style += ";" + ee.style : Me[Pe] = ee[Pe];
      return Me
    }
    const ve = Object.create(null);

    function ne(ee, Me, Pe) {
      if (ee == Me) return !0;
      ee || (ee = ve), Me || (Me = ve);
      let Be = Object.keys(ee),
        fe = Object.keys(Me);
      if (Be.length - (Pe && Be.indexOf(Pe) > -1 ? 1 : 0) != fe.length - (Pe && fe.indexOf(Pe) > -1 ? 1 : 0)) return !1;
      for (let Ee of Be)
        if (Ee != Pe && (-1 == fe.indexOf(Ee) || ee[Ee] !== Me[Ee])) return !1;
      return !0
    }

    function Ae(ee, Me, Pe) {
      let Be = !1;
      if (Me)
        for (let fe in Me) Pe && fe in Pe || (Be = !0, "style" == fe ? ee.style.cssText = "" : ee.removeAttribute(fe));
      if (Pe)
        for (let fe in Pe) Me && Me[fe] == Pe[fe] || (Be = !0, "style" == fe ? ee.style.cssText = Pe[fe] : ee.setAttribute(fe, Pe[fe]));
      return Be
    }

    function ae(ee) {
      let Me = Object.create(null);
      for (let Pe = 0; Pe < ee.attributes.length; Pe++) {
        let Be = ee.attributes[Pe];
        Me[Be.name] = Be.value
      }
      return Me
    }
    class oe {
      eq(ee) {
        return !1
      }
      updateDOM(ee, Me, Pe) {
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
      coordsAt(ee, Me, Pe) {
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
    var we = function(ee) {
      return ee[ee.Text = 0] = "Text", ee[ee.WidgetBefore = 1] = "WidgetBefore", ee[ee.WidgetAfter = 2] = "WidgetAfter", ee[ee.WidgetRange = 3] = "WidgetRange", ee
    }(we || (we = {}));
    class Je extends Be.D {
      constructor(ee, Me, Pe, Be) {
        super(), this.startSide = ee, this.endSide = Me, this.widget = Pe, this.spec = Be
      }
      get heightRelevant() {
        return !1
      }
      static mark(ee) {
        return new Xe(ee)
      }
      static widget(ee) {
        let Me = Math.max(-1e4, Math.min(1e4, ee.side || 0)),
          Pe = !!ee.block;
        return Me += Pe && !ee.inlineOrder ? Me > 0 ? 3e8 : -4e8 : Me > 0 ? 1e8 : -1e8, new Ge(ee, Me, Me, Pe, ee.widget || null, !1)
      }
      static replace(ee) {
        let Me, Pe, Be = !!ee.block;
        if (ee.isBlockGap) Me = -5e8, Pe = 4e8;
        else {
          let {
            start: fe,
            end: Ee
          } = Ve(ee, Be);
          Me = (fe ? Be ? -3e8 : -1 : 5e8) - 1, Pe = 1 + (Ee ? Be ? 2e8 : 1 : -6e8)
        }
        return new Ge(ee, Me, Pe, Be, ee.widget || null, !0)
      }
      static line(ee) {
        return new le(ee)
      }
      static set(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return Be.A.of(ee, Me)
      }
      hasHeight() {
        return !!this.widget && this.widget.estimatedHeight > -1
      }
    }
    Je.none = Be.A.empty;
    class Xe extends Je {
      constructor(ee) {
        let {
          start: Me,
          end: Pe
        } = Ve(ee);
        super(Me ? -1 : 5e8, Pe ? 1 : -6e8, null, ee), this.tagName = ee.tagName || "span", this.attrs = ee.class && ee.attributes ? be(ee.attributes, {
          class: ee.class
        }) : ee.class ? {
          class: ee.class
        } : ee.attributes || ve
      }
      eq(ee) {
        return this == ee || ee instanceof Xe && this.tagName == ee.tagName && ne(this.attrs, ee.attrs)
      }
      range(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ee;
        if (ee >= Me) throw new RangeError("Mark decorations may not be empty");
        return super.range(ee, Me)
      }
    }
    Xe.prototype.point = !1;
    class le extends Je {
      constructor(ee) {
        super(-2e8, -2e8, null, ee)
      }
      eq(ee) {
        return ee instanceof le && this.spec.class == ee.spec.class && ne(this.spec.attributes, ee.spec.attributes)
      }
      range(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ee;
        if (Me != ee) throw new RangeError("Line decoration ranges must be zero-length");
        return super.range(ee, Me)
      }
    }
    le.prototype.mapMode = Be.r.TrackBefore, le.prototype.point = !0;
    class Ge extends Je {
      constructor(ee, Me, Pe, fe, Ee, Ne) {
        super(Me, Pe, Ee, ee), this.block = fe, this.isReplace = Ne, this.mapMode = fe ? Me <= 0 ? Be.r.TrackBefore : Be.r.TrackAfter : Be.r.TrackDel
      }
      get type() {
        return this.startSide != this.endSide ? we.WidgetRange : this.startSide <= 0 ? we.WidgetBefore : we.WidgetAfter
      }
      get heightRelevant() {
        return this.block || !!this.widget && (this.widget.estimatedHeight >= 5 || this.widget.lineBreaks > 0)
      }
      eq(ee) {
        return ee instanceof Ge && (Me = this.widget, Pe = ee.widget, Me == Pe || !!(Me && Pe && Me.compare(Pe))) && this.block == ee.block && this.startSide == ee.startSide && this.endSide == ee.endSide;
        var Me, Pe
      }
      range(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ee;
        if (this.isReplace && (ee > Me || ee == Me && this.startSide > 0 && this.endSide <= 0)) throw new RangeError("Invalid range for replacement decoration");
        if (!this.isReplace && Me != ee) throw new RangeError("Widget decorations can only have zero-length ranges");
        return super.range(ee, Me)
      }
    }

    function Ve(ee) {
      let Me = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
        {
          inclusiveStart: Pe,
          inclusiveEnd: Be
        } = ee;
      return null == Pe && (Pe = ee.inclusive), null == Be && (Be = ee.inclusive), {
        start: null !== Pe && void 0 !== Pe ? Pe : Me,
        end: null !== Be && void 0 !== Be ? Be : Me
      }
    }

    function ye(ee, Me, Pe) {
      let Be = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        fe = Pe.length - 1;
      fe >= 0 && Pe[fe] + Be >= ee ? Pe[fe] = Math.max(Pe[fe], Me) : Pe.push(ee, Me)
    }
    Ge.prototype.point = !0;
    class Le extends Be.D {
      constructor(ee, Me) {
        super(), this.tagName = ee, this.attributes = Me
      }
      eq(ee) {
        return ee == this || ee instanceof Le && this.tagName == ee.tagName && ne(this.attributes, ee.attributes)
      }
      static create(ee) {
        return new Le(ee.tagName, ee.attributes || ve)
      }
      static set(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return Be.A.of(ee, Me)
      }
    }

    function Ce(ee) {
      let Me;
      return Me = 11 == ee.nodeType ? ee.getSelection ? ee : ee.ownerDocument : ee, Me.getSelection()
    }

    function We(ee, Me) {
      return !!Me && (ee == Me || ee.contains(1 != Me.nodeType ? Me.parentNode : Me))
    }

    function Ye(ee, Me) {
      if (!Me.anchorNode) return !1;
      try {
        return We(ee, Me.anchorNode)
      } catch (Pe) {
        return !1
      }
    }

    function Te(ee) {
      return 3 == ee.nodeType ? BM(ee, 0, ee.nodeValue.length).getClientRects() : 1 == ee.nodeType ? ee.getClientRects() : []
    }

    function xe(ee, Me, Pe, Be) {
      return !!Pe && (ze(ee, Me, Pe, Be, -1) || ze(ee, Me, Pe, Be, 1))
    }

    function He(ee) {
      for (var Me = 0;; Me++)
        if (!(ee = ee.previousSibling)) return Me
    }

    function qe(ee) {
      return 1 == ee.nodeType && /^(DIV|P|LI|UL|OL|BLOCKQUOTE|DD|DT|H\d|SECTION|PRE)$/.test(ee.nodeName)
    }

    function ze(ee, Me, Pe, Be, fe) {
      for (;;) {
        if (ee == Pe && Me == Be) return !0;
        if (Me == (fe < 0 ? 0 : pe(ee))) {
          if ("DIV" == ee.nodeName) return !1;
          let Pe = ee.parentNode;
          if (!Pe || 1 != Pe.nodeType) return !1;
          Me = He(ee) + (fe < 0 ? 0 : 1), ee = Pe
        } else {
          if (1 != ee.nodeType) return !1;
          if (1 == (ee = ee.childNodes[Me + (fe < 0 ? -1 : 0)]).nodeType && "false" == ee.contentEditable) return !1;
          Me = fe < 0 ? pe(ee) : 0
        }
      }
    }

    function pe(ee) {
      return 3 == ee.nodeType ? ee.nodeValue.length : ee.childNodes.length
    }

    function ce(ee, Me) {
      let Pe = Me ? ee.left : ee.right;
      return {
        left: Pe,
        right: Pe,
        top: ee.top,
        bottom: ee.bottom
      }
    }

    function je(ee) {
      let Me = ee.visualViewport;
      return Me ? {
        left: 0,
        right: Me.width,
        top: 0,
        bottom: Me.height
      } : {
        left: 0,
        right: ee.innerWidth,
        top: 0,
        bottom: ee.innerHeight
      }
    }

    function se(ee, Me) {
      let Pe = Me.width / ee.offsetWidth,
        Be = Me.height / ee.offsetHeight;
      return (Pe > .995 && Pe < 1.005 || !isFinite(Pe) || Math.abs(Me.width - ee.offsetWidth) < 1) && (Pe = 1), (Be > .995 && Be < 1.005 || !isFinite(Be) || Math.abs(Me.height - ee.offsetHeight) < 1) && (Be = 1), {
        scaleX: Pe,
        scaleY: Be
      }
    }

    function he(ee) {
      let Me = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
        Pe = ee.ownerDocument,
        Be = null,
        fe = null;
      for (let Ee = ee.parentNode; Ee && (Ee != Pe.body && (Me && !Be || !fe));)
        if (1 == Ee.nodeType) !fe && Ee.scrollHeight > Ee.clientHeight && (fe = Ee), Me && !Be && Ee.scrollWidth > Ee.clientWidth && (Be = Ee), Ee = Ee.assignedSlot || Ee.parentNode;
        else {
          if (11 != Ee.nodeType) break;
          Ee = Ee.host
        } return {
        x: Be,
        y: fe
      }
    }
    Le.prototype.startSide = Le.prototype.endSide = -1;
    class te {
      constructor() {
        this.anchorNode = null, this.anchorOffset = 0, this.focusNode = null, this.focusOffset = 0
      }
      eq(ee) {
        return this.anchorNode == ee.anchorNode && this.anchorOffset == ee.anchorOffset && this.focusNode == ee.focusNode && this.focusOffset == ee.focusOffset
      }
      setRange(ee) {
        let {
          anchorNode: Me,
          focusNode: Pe
        } = ee;
        this.set(Me, Math.min(ee.anchorOffset, Me ? pe(Me) : 0), Pe, Math.min(ee.focusOffset, Pe ? pe(Pe) : 0))
      }
      set(ee, Me, Pe, Be) {
        this.anchorNode = ee, this.anchorOffset = Me, this.focusNode = Pe, this.focusOffset = Be
      }
    }
    let eM, MM = null;

    function PM(ee) {
      if (ee.setActive) return ee.setActive();
      if (MM) return ee.focus(MM);
      let Me = [];
      for (let Pe = ee; Pe && (Me.push(Pe, Pe.scrollTop, Pe.scrollLeft), Pe != Pe.ownerDocument); Pe = Pe.parentNode);
      if (ee.focus(null == MM ? {
          get preventScroll() {
            return MM = {
              preventScroll: !0
            }, !0
          }
        } : void 0), !MM) {
        MM = !1;
        for (let ee = 0; ee < Me.length;) {
          let Pe = Me[ee++],
            Be = Me[ee++],
            fe = Me[ee++];
          Pe.scrollTop != Be && (Pe.scrollTop = Be), Pe.scrollLeft != fe && (Pe.scrollLeft = fe)
        }
      }
    }

    function BM(ee, Me) {
      let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Me,
        Be = eM || (eM = document.createRange());
      return Be.setEnd(ee, Pe), Be.setStart(ee, Me), Be
    }

    function fM(ee, Me, Pe, Be) {
      let fe = {
        key: Me,
        code: Me,
        keyCode: Pe,
        which: Pe,
        cancelable: !0
      };
      Be && ({
        altKey: fe.altKey,
        ctrlKey: fe.ctrlKey,
        shiftKey: fe.shiftKey,
        metaKey: fe.metaKey
      } = Be);
      let Ee = new KeyboardEvent("keydown", fe);
      Ee.synthetic = !0, ee.dispatchEvent(Ee);
      let Ne = new KeyboardEvent("keyup", fe);
      return Ne.synthetic = !0, ee.dispatchEvent(Ne), Ee.defaultPrevented || Ne.defaultPrevented
    }

    function EM(ee) {
      return ee instanceof Window ? ee.pageYOffset > Math.max(0, ee.document.documentElement.scrollHeight - ee.innerHeight - 4) : ee.scrollTop > Math.max(1, ee.scrollHeight - ee.clientHeight - 4)
    }

    function NM(ee, Me) {
      for (let Pe = ee, Be = Me;;) {
        if (3 == Pe.nodeType && Be > 0) return {
          node: Pe,
          offset: Be
        };
        if (1 == Pe.nodeType && Be > 0) {
          if ("false" == Pe.contentEditable) return null;
          Pe = Pe.childNodes[Be - 1], Be = pe(Pe)
        } else {
          if (!Pe.parentNode || qe(Pe)) return null;
          Be = He(Pe), Pe = Pe.parentNode
        }
      }
    }

    function QM(ee, Me) {
      for (let Pe = ee, Be = Me;;) {
        if (3 == Pe.nodeType && Be < Pe.nodeValue.length) return {
          node: Pe,
          offset: Be
        };
        if (1 == Pe.nodeType && Be < Pe.childNodes.length) {
          if ("false" == Pe.contentEditable) return null;
          Pe = Pe.childNodes[Be], Be = 0
        } else {
          if (!Pe.parentNode || qe(Pe)) return null;
          Be = He(Pe) + 1, Pe = Pe.parentNode
        }
      }
    }
    De.safari && De.safari_version >= 26 && (MM = !1);
    class FM {
      constructor(ee, Me) {
        let Pe = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        this.node = ee, this.offset = Me, this.precise = Pe
      }
      static before(ee, Me) {
        return new FM(ee.parentNode, He(ee), Me)
      }
      static after(ee, Me) {
        return new FM(ee.parentNode, He(ee) + 1, Me)
      }
    }
    var gM = function(ee) {
      return ee[ee.LTR = 0] = "LTR", ee[ee.RTL = 1] = "RTL", ee
    }(gM || (gM = {}));
    const UM = gM.LTR,
      KM = gM.RTL;

    function kM(ee) {
      let Me = [];
      for (let Pe = 0; Pe < ee.length; Pe++) Me.push(1 << +ee[Pe]);
      return Me
    }
    const iM = kM("88888888888888888888888888888888888666888888787833333333337888888000000000000000000000000008888880000000000000000000000000088888888888888888888888888888888888887866668888088888663380888308888800000000000000000000000800000000000000000000000000000008"),
      dM = kM("4444448826627288999999999992222222222222222222222222222222222222222222222229999999999999999999994444444444644222822222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222999999949999999229989999223333333333"),
      mM = Object.create(null),
      OM = [];
    for (let XN of ["()", "[]", "{}"]) {
      let ee = XN.charCodeAt(0),
        Me = XN.charCodeAt(1);
      mM[ee] = Me, mM[Me] = -ee
    }

    function RM(ee) {
      return ee <= 247 ? iM[ee] : 1424 <= ee && ee <= 1524 ? 2 : 1536 <= ee && ee <= 1785 ? dM[ee - 1536] : 1774 <= ee && ee <= 2220 ? 4 : 8192 <= ee && ee <= 8204 ? 256 : 64336 <= ee && ee <= 65023 ? 4 : 1
    }
    const uM = /[\u0590-\u05f4\u0600-\u06ff\u0700-\u08ac\ufb50-\ufdff]/;
    class ZM {
      get dir() {
        return this.level % 2 ? KM : UM
      }
      constructor(ee, Me, Pe) {
        this.from = ee, this.to = Me, this.level = Pe
      }
      side(ee, Me) {
        return this.dir == Me == ee ? this.to : this.from
      }
      forward(ee, Me) {
        return ee == (this.dir == Me)
      }
      static find(ee, Me, Pe, Be) {
        let fe = -1;
        for (let Ee = 0; Ee < ee.length; Ee++) {
          let Ne = ee[Ee];
          if (Ne.from <= Me && Ne.to >= Me) {
            if (Ne.level == Pe) return Ee;
            (fe < 0 || (0 != Be ? Be < 0 ? Ne.from < Me : Ne.to > Me : ee[fe].level > Ne.level)) && (fe = Ee)
          }
        }
        if (fe < 0) throw new RangeError("Index out of range");
        return fe
      }
    }

    function SM(ee, Me) {
      if (ee.length != Me.length) return !1;
      for (let Pe = 0; Pe < ee.length; Pe++) {
        let Be = ee[Pe],
          fe = Me[Pe];
        if (Be.from != fe.from || Be.to != fe.to || Be.direction != fe.direction || !SM(Be.inner, fe.inner)) return !1
      }
      return !0
    }
    const rM = [];

    function IM(ee, Me, Pe, Be, fe, Ee, Ne) {
      let Qe = Be % 2 ? 2 : 1;
      if (Be % 2 == fe % 2)
        for (let Fe = Me, ge = 0; Fe < Pe;) {
          let Me = !0,
            Ue = !1;
          if (ge == Ee.length || Fe < Ee[ge].from) {
            let ee = rM[Fe];
            ee != Qe && (Me = !1, Ue = 16 == ee)
          }
          let Ke = Me || 1 != Qe ? null : [],
            ke = Me ? Be : Be + 1,
            ie = Fe;
          ee: for (;;)
            if (ge < Ee.length && ie == Ee[ge].from) {
              if (Ue) break ee;
              let de = Ee[ge];
              if (!Me)
                for (let ee = de.to, Me = ge + 1;;) {
                  if (ee == Pe) break ee;
                  if (!(Me < Ee.length && Ee[Me].from == ee)) {
                    if (rM[ee] == Qe) break ee;
                    break
                  }
                  ee = Ee[Me++].to
                }
              if (ge++, Ke) Ke.push(de);
              else {
                de.from > Fe && Ne.push(new ZM(Fe, de.from, ke)), DM(ee, de.direction == UM != !(ke % 2) ? Be + 1 : Be, fe, de.inner, de.from, de.to, Ne), Fe = de.to
              }
              ie = de.to
            } else {
              if (ie == Pe || (Me ? rM[ie] != Qe : rM[ie] == Qe)) break;
              ie++
            } Ke ? IM(ee, Fe, ie, Be + 1, fe, Ke, Ne) : Fe < ie && Ne.push(new ZM(Fe, ie, ke)), Fe = ie
        } else
          for (let Fe = Pe, ge = Ee.length; Fe > Me;) {
            let Pe = !0,
              Ue = !1;
            if (!ge || Fe > Ee[ge - 1].to) {
              let ee = rM[Fe - 1];
              ee != Qe && (Pe = !1, Ue = 16 == ee)
            }
            let Ke = Pe || 1 != Qe ? null : [],
              ke = Pe ? Be : Be + 1,
              ie = Fe;
            ee: for (;;)
              if (ge && ie == Ee[ge - 1].to) {
                if (Ue) break ee;
                let de = Ee[--ge];
                if (!Pe)
                  for (let ee = de.from, Pe = ge;;) {
                    if (ee == Me) break ee;
                    if (!Pe || Ee[Pe - 1].to != ee) {
                      if (rM[ee - 1] == Qe) break ee;
                      break
                    }
                    ee = Ee[--Pe].from
                  }
                if (Ke) Ke.push(de);
                else {
                  de.to < Fe && Ne.push(new ZM(de.to, Fe, ke)), DM(ee, de.direction == UM != !(ke % 2) ? Be + 1 : Be, fe, de.inner, de.from, de.to, Ne), Fe = de.from
                }
                ie = de.from
              } else {
                if (ie == Me || (Pe ? rM[ie - 1] != Qe : rM[ie - 1] == Qe)) break;
                ie--
              } Ke ? IM(ee, ie, Fe, Be + 1, fe, Ke, Ne) : ie < Fe && Ne.push(new ZM(ie, Fe, ke)), Fe = ie
          }
    }

    function DM(ee, Me, Pe, Be, fe, Ee, Ne) {
      let Qe = Me % 2 ? 2 : 1;
      ! function(ee, Me, Pe, Be, fe) {
        for (let Ee = 0; Ee <= Be.length; Ee++) {
          let Ne = Ee ? Be[Ee - 1].to : Me,
            Qe = Ee < Be.length ? Be[Ee].from : Pe,
            Fe = Ee ? 256 : fe;
          for (let Me = Ne, Pe = Fe, Be = Fe; Me < Qe; Me++) {
            let fe = RM(ee.charCodeAt(Me));
            512 == fe ? fe = Pe : 8 == fe && 4 == Be && (fe = 16), rM[Me] = 4 == fe ? 2 : fe, 7 & fe && (Be = fe), Pe = fe
          }
          for (let ee = Ne, Me = Fe, Be = Fe; ee < Qe; ee++) {
            let fe = rM[ee];
            if (128 == fe) ee < Qe - 1 && Me == rM[ee + 1] && 24 & Me ? fe = rM[ee] = Me : rM[ee] = 256;
            else if (64 == fe) {
              let fe = ee + 1;
              for (; fe < Qe && 64 == rM[fe];) fe++;
              let Ee = ee && 8 == Me || fe < Pe && 8 == rM[fe] ? 1 == Be ? 1 : 8 : 256;
              for (let Me = ee; Me < fe; Me++) rM[Me] = Ee;
              ee = fe - 1
            } else 8 == fe && 1 == Be && (rM[ee] = 1);
            Me = fe, 7 & fe && (Be = fe)
          }
        }
      }(ee, fe, Ee, Be, Qe),
      function(ee, Me, Pe, Be, fe) {
        let Ee = 1 == fe ? 2 : 1;
        for (let Ne = 0, Qe = 0, Fe = 0; Ne <= Be.length; Ne++) {
          let ge = Ne ? Be[Ne - 1].to : Me,
            Ue = Ne < Be.length ? Be[Ne].from : Pe;
          for (let Me, Pe, Be, Ne = ge; Ne < Ue; Ne++)
            if (Pe = mM[Me = ee.charCodeAt(Ne)])
              if (Pe < 0) {
                for (let ee = Qe - 3; ee >= 0; ee -= 3)
                  if (OM[ee + 1] == -Pe) {
                    let Me = OM[ee + 2],
                      Pe = 2 & Me ? fe : 4 & Me ? 1 & Me ? Ee : fe : 0;
                    Pe && (rM[Ne] = rM[OM[ee]] = Pe), Qe = ee;
                    break
                  }
              } else {
                if (189 == OM.length) break;
                OM[Qe++] = Ne, OM[Qe++] = Me, OM[Qe++] = Fe
              }
          else if (2 == (Be = rM[Ne]) || 1 == Be) {
            let ee = Be == fe;
            Fe = ee ? 0 : 1;
            for (let Me = Qe - 3; Me >= 0; Me -= 3) {
              let Pe = OM[Me + 2];
              if (2 & Pe) break;
              if (ee) OM[Me + 2] |= 2;
              else {
                if (4 & Pe) break;
                OM[Me + 2] |= 4
              }
            }
          }
        }
      }(ee, fe, Ee, Be, Qe),
      function(ee, Me, Pe, Be) {
        for (let fe = 0, Ee = Be; fe <= Pe.length; fe++) {
          let Ne = fe ? Pe[fe - 1].to : ee,
            Qe = fe < Pe.length ? Pe[fe].from : Me;
          for (let Fe = Ne; Fe < Qe;) {
            let Ne = rM[Fe];
            if (256 == Ne) {
              let Ne = Fe + 1;
              for (;;)
                if (Ne == Qe) {
                  if (fe == Pe.length) break;
                  Ne = Pe[fe++].to, Qe = fe < Pe.length ? Pe[fe].from : Me
                } else {
                  if (256 != rM[Ne]) break;
                  Ne++
                } let ge = 1 == Ee,
                Ue = ge == (1 == (Ne < Me ? rM[Ne] : Be)) ? ge ? 1 : 2 : Be;
              for (let Me = Ne, Be = fe, Ee = Be ? Pe[Be - 1].to : ee; Me > Fe;) Me == Ee && (Me = Pe[--Be].from, Ee = Be ? Pe[Be - 1].to : ee), rM[--Me] = Ue;
              Fe = Ne
            } else Ee = Ne, Fe++
          }
        }
      }(fe, Ee, Be, Qe), IM(ee, fe, Ee, Me, Pe, Be, Ne)
    }

    function bM(ee, Me, Pe) {
      if (!ee) return [new ZM(0, 0, Me == KM ? 1 : 0)];
      if (Me == UM && !Pe.length && !uM.test(ee)) return vM(ee.length);
      if (Pe.length)
        for (; ee.length > rM.length;) rM[rM.length] = 256;
      let Be = [],
        fe = Me == UM ? 0 : 1;
      return DM(ee, fe, fe, Pe, 0, ee.length, Be), Be
    }

    function vM(ee) {
      return [new ZM(0, ee, 0)]
    }
    let nM = "";

    function AM(ee, Me, Pe, fe, Ee) {
      var Ne;
      let Qe = fe.head - ee.from,
        Fe = ZM.find(Me, Qe, null !== (Ne = fe.bidiLevel) && void 0 !== Ne ? Ne : -1, fe.assoc),
        ge = Me[Fe],
        Ue = ge.side(Ee, Pe);
      if (Qe == Ue) {
        let ee = Fe += Ee ? 1 : -1;
        if (ee < 0 || ee >= Me.length) return null;
        ge = Me[Fe = ee], Qe = ge.side(!Ee, Pe), Ue = ge.side(Ee, Pe)
      }
      let Ke = (0, Be.bb)(ee.text, Qe, ge.forward(Ee, Pe));
      (Ke < ge.from || Ke > ge.to) && (Ke = Ue), nM = ee.text.slice(Math.min(Qe, Ke), Math.max(Qe, Ke));
      let ke = Fe == (Ee ? Me.length - 1 : 0) ? null : Me[Fe + (Ee ? 1 : -1)];
      return ke && Ke == Ue && ke.level + (Ee ? 0 : 1) < ge.level ? Be.k.cursor(ke.side(!Ee, Pe) + ee.from, ke.forward(Ee, Pe) ? 1 : -1, ke.level) : Be.k.cursor(Ke + ee.from, ge.forward(Ee, Pe) ? -1 : 1, ge.level)
    }

    function aM(ee, Me, Pe) {
      for (let Be = Me; Be < Pe; Be++) {
        let Me = RM(ee.charCodeAt(Be));
        if (1 == Me) return UM;
        if (2 == Me || 4 == Me) return KM
      }
      return UM
    }
    const oM = Be.q.define(),
      wM = Be.q.define(),
      JM = Be.q.define(),
      XM = Be.q.define(),
      lM = Be.q.define(),
      GM = Be.q.define(),
      VM = Be.q.define(),
      yM = Be.q.define(),
      LM = Be.q.define(),
      CM = Be.q.define({
        combine: ee => ee.some((ee => ee))
      }),
      WM = Be.q.define({
        combine: ee => ee.some((ee => ee))
      }),
      YM = Be.q.define();
    class TM {
      constructor(ee, Me, Pe, Be, fe) {
        let Ee = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        this.range = ee, this.y = Me, this.x = Pe, this.yMargin = Be, this.xMargin = fe, this.isSnapshot = Ee
      }
      map(ee) {
        return ee.empty ? this : new TM(this.range.map(ee), this.y, this.x, this.yMargin, this.xMargin, this.isSnapshot)
      }
      clip(ee) {
        return this.range.to <= ee.doc.length ? this : new TM(Be.k.cursor(ee.doc.length), this.y, this.x, this.yMargin, this.xMargin, this.isSnapshot)
      }
    }
    const xM = Be.G.define({
        map: (ee, Me) => ee.map(Me)
      }),
      HM = Be.G.define();

    function qM(ee, Me, Pe) {
      let Be = ee.facet(XM);
      Be.length ? Be[0](Me) : window.onerror && window.onerror(String(Me), Pe, void 0, void 0, Me) || (Pe ? console.error(Pe + ":", Me) : console.error(Me))
    }
    const zM = Be.q.define({
      combine: ee => !ee.length || ee[0]
    });
    let pM = 0;
    const cM = Be.q.define({
      combine: ee => ee.filter(((Me, Pe) => {
        for (let Be = 0; Be < Pe; Be++)
          if (ee[Be].plugin == Me.plugin) return !1;
        return !0
      }))
    });
    class jM {
      constructor(ee, Me, Pe, Be, fe) {
        this.id = ee, this.create = Me, this.domEventHandlers = Pe, this.domEventObservers = Be, this.baseExtensions = fe(this), this.extension = this.baseExtensions.concat(cM.of({
          plugin: this,
          arg: void 0
        }))
      }
      of(ee) {
        return this.baseExtensions.concat(cM.of({
          plugin: this,
          arg: ee
        }))
      }
      static define(ee, Me) {
        const {
          eventHandlers: Pe,
          eventObservers: Be,
          provide: fe,
          AM: Ee
        } = Me || {};
        return new jM(pM++, ee, Pe, Be, (ee => {
          let Me = [];
          return Ee && Me.push(eP.of((Me => {
            let Pe = Me.plugin(ee);
            return Pe ? Ee(Pe) : Je.none
          }))), fe && Me.push(fe(ee)), Me
        }))
      }
      static fromClass(ee, Me) {
        return jM.define(((Me, Pe) => new ee(Me, Pe)), Me)
      }
    }
    class sM {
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
            } catch (Me) {
              if (qM(ee.state, Me, "CodeMirror plugin crashed"), this.value.destroy) try {
                this.value.destroy()
              } catch (Pe) {}
              this.deactivate()
            }
          }
        } else if (this.spec) try {
          this.value = this.spec.plugin.create(ee, this.spec.arg)
        } catch (Me) {
          qM(ee.state, Me, "CodeMirror plugin crashed"), this.deactivate()
        }
        return this
      }
      destroy(ee) {
        var Me;
        if (null === (Me = this.value) || void 0 === Me ? void 0 : Me.destroy) try {
          this.value.destroy()
        } catch (Pe) {
          qM(ee.state, Pe, "CodeMirror plugin crashed")
        }
      }
      deactivate() {
        this.spec = this.value = null
      }
    }
    const hM = Be.q.define(),
      tM = Be.q.define(),
      eP = Be.q.define(),
      MP = Be.q.define(),
      PP = Be.q.define(),
      BP = Be.q.define(),
      fP = Be.q.define();

    function EP(ee, Me) {
      let Pe = ee.state.facet(fP);
      if (!Pe.length) return Pe;
      let fe = Pe.map((Me => Me instanceof Function ? Me(ee) : Me)),
        Ee = [];
      return Be.A.spans(fe, Me.from, Me.to, {
        point() {},
        span(ee, Pe, Be, fe) {
          let Ne = ee - Me.from,
            Qe = Pe - Me.from,
            Fe = Ee;
          for (let Ee = Be.length - 1; Ee >= 0; Ee--, fe--) {
            let ee, Pe = Be[Ee].spec.bidiIsolate;
            if (null == Pe && (Pe = aM(Me.text, Ne, Qe)), fe > 0 && Fe.length && (ee = Fe[Fe.length - 1]).to == Ne && ee.direction == Pe) ee.to = Qe, Fe = ee.inner;
            else {
              let ee = {
                from: Ne,
                to: Qe,
                direction: Pe,
                inner: []
              };
              Fe.push(ee), Fe = ee.inner
            }
          }
        }
      }), Ee
    }
    const NP = Be.q.define();

    function QP(ee) {
      let Me = 0,
        Pe = 0,
        Be = 0,
        fe = 0;
      for (let Ee of ee.state.facet(NP)) {
        let Ne = Ee(ee);
        Ne && (null != Ne.left && (Me = Math.max(Me, Ne.left)), null != Ne.right && (Pe = Math.max(Pe, Ne.right)), null != Ne.top && (Be = Math.max(Be, Ne.top)), null != Ne.bottom && (fe = Math.max(fe, Ne.bottom)))
      }
      return {
        left: Me,
        right: Pe,
        top: Be,
        bottom: fe
      }
    }
    const FP = Be.q.define();
    class gP {
      constructor(ee, Me, Pe, Be) {
        this.fromA = ee, this.toA = Me, this.fromB = Pe, this.toB = Be
      }
      join(ee) {
        return new gP(Math.min(this.fromA, ee.fromA), Math.max(this.toA, ee.toA), Math.min(this.fromB, ee.fromB), Math.max(this.toB, ee.toB))
      }
      addToSet(ee) {
        let Me = ee.length,
          Pe = this;
        for (; Me > 0; Me--) {
          let Be = ee[Me - 1];
          if (!(Be.fromA > Pe.toA)) {
            if (Be.toA < Pe.fromA) break;
            Pe = Pe.join(Be), ee.splice(Me - 1, 1)
          }
        }
        return ee.splice(Me, 0, Pe), ee
      }
      static extendWithRanges(ee, Me) {
        if (0 == Me.length) return ee;
        let Pe = [];
        for (let Be = 0, fe = 0, Ee = 0;;) {
          let Ne = Be < ee.length ? ee[Be].fromB : 1e9,
            Qe = fe < Me.length ? Me[fe] : 1e9,
            Fe = Math.min(Ne, Qe);
          if (1e9 == Fe) break;
          let ge = Fe + Ee,
            Ue = Fe,
            Ke = ge;
          for (;;)
            if (fe < Me.length && Me[fe] <= Ue) {
              let Pe = Me[fe + 1];
              fe += 2, Ue = Math.max(Ue, Pe);
              for (let Me = Be; Me < ee.length && ee[Me].fromB <= Ue; Me++) Ee = ee[Me].toA - ee[Me].toB;
              Ke = Math.max(Ke, Pe + Ee)
            } else {
              if (!(Be < ee.length && ee[Be].fromB <= Ue)) break;
              {
                let Me = ee[Be++];
                Ue = Math.max(Ue, Me.toB), Ke = Math.max(Ke, Me.toA), Ee = Me.toA - Me.toB
              }
            } Pe.push(new gP(ge, Ke, Fe, Ue))
        }
        return Pe
      }
    }
    class UP {
      constructor(ee, Me, Pe) {
        this.view = ee, this.state = Me, this.transactions = Pe, this.flags = 0, this.startState = ee.state, this.changes = Be.ChangeSet.empty(this.startState.doc.length);
        for (let Be of Pe) this.changes = this.changes.compose(Be.changes);
        let fe = [];
        this.changes.iterChangedRanges(((ee, Me, Pe, Be) => fe.push(new gP(ee, Me, Pe, Be)))), this.changedRanges = fe
      }
      static create(ee, Me, Pe) {
        return new UP(ee, Me, Pe)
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
    const KP = [];
    class kP {
      constructor(ee, Me) {
        let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this.dom = ee, this.length = Me, this.flags = Pe, this.parent = null, ee.cmTile = this
      }
      get breakAfter() {
        return 1 & this.flags
      }
      get children() {
        return KP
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
          ee && function(ee, Me) {
            for (let Pe = ee.attributes.length - 1; Pe >= 0; Pe--) {
              let Be = ee.attributes[Pe].name;
              null == Me[Be] && ee.removeAttribute(Be)
            }
            for (let Pe in Me) {
              let Be = Me[Pe];
              "style" == Pe ? ee.style.cssText = Be : ee.getAttribute(Pe) != Be && ee.setAttribute(Pe, Be)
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
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.posAtStart;
        for (let Pe of this.children) {
          if (Pe == ee) return Me;
          Me += Pe.length + Pe.breakAfter
        }
        throw new RangeError("Invalid child in posBefore")
      }
      posAfter(ee) {
        return this.posBefore(ee) + ee.length
      }
      covers(ee) {
        return !0
      }
      coordsIn(ee, Me) {
        return null
      }
      domPosFor(ee, Me) {
        let Pe = He(this.dom),
          Be = this.length ? ee > 0 : Me > 0;
        return new FM(this.parent.dom, Pe + (Be ? 1 : 0), 0 == ee || ee == this.length)
      }
      markDirty(ee) {
        this.flags &= -3, ee && (this.flags |= 4), this.parent && 2 & this.parent.flags && this.parent.markDirty(!1)
      }
      get overrideDOMText() {
        return null
      }
      get root() {
        for (let ee = this; ee; ee = ee.parent)
          if (ee instanceof mP) return ee;
        return null
      }
      static get(ee) {
        return ee.cmTile
      }
    }
    class iP extends kP {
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
        let Me, Pe = this.dom,
          Be = null,
          fe = (null === ee || void 0 === ee ? void 0 : ee.node) == Pe ? ee : null,
          Ee = 0;
        for (let Ne of this.children) {
          if (Ne.sync(ee), Ee += Ne.length + Ne.breakAfter, Me = Be ? Be.nextSibling : Pe.firstChild, fe && Me != Ne.dom && (fe.written = !0), Ne.dom.parentNode == Pe)
            for (; Me && Me != Ne.dom;) Me = dP(Me);
          else Pe.insertBefore(Ne.dom, Me);
          Be = Ne.dom
        }
        for (Me = Be ? Be.nextSibling : Pe.firstChild, fe && Me && (fe.written = !0); Me;) Me = dP(Me);
        this.length = Ee
      }
    }

    function dP(ee) {
      let Me = ee.nextSibling;
      return ee.parentNode.removeChild(ee), Me
    }
    class mP extends iP {
      constructor(ee, Me) {
        super(Me), this.view = ee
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
          let Me = kP.get(ee);
          if (Me && this.owns(Me)) return Me;
          ee = ee.parentNode
        }
      }
      blockTiles(ee) {
        for (let Me = [], Pe = this, Be = 0, fe = 0;;)
          if (Be == Pe.children.length) {
            if (!Me.length) return;
            Pe = Pe.parent, Pe.breakAfter && fe++, Be = Me.pop()
          } else {
            let Ee = Pe.children[Be++];
            if (Ee instanceof OP) Me.push(Be), Pe = Ee, Be = 0;
            else {
              let Me = fe + Ee.length,
                Pe = ee(Ee, fe);
              if (void 0 !== Pe) return Pe;
              fe = Me + Ee.breakAfter
            }
          }
      }
      resolveBlock(ee, Me) {
        let Pe, Be, fe = -1,
          Ee = -1;
        if (this.blockTiles(((Ne, Qe) => {
            let Fe = Qe + Ne.length;
            if (ee >= Qe && ee <= Fe) {
              if (Ne.isWidget() && Me >= -1 && Me <= 1) {
                if (32 & Ne.flags) return !0;
                16 & Ne.flags && (Pe = void 0)
              }(Qe < ee || ee == Fe && (Me < -1 ? Ne.length : Ne.covers(1))) && (!Pe || !Ne.isWidget() && Pe.isWidget()) && (Pe = Ne, fe = ee - Qe), (Fe > ee || ee == Qe && (Me > 1 ? Ne.length : Ne.covers(-1))) && (!Be || !Ne.isWidget() && Be.isWidget()) && (Be = Ne, Ee = ee - Qe)
            }
          })), !Pe && !Be) throw new Error("No tile at position " + ee);
        return Pe && Me < 0 || !Be ? {
          tile: Pe,
          offset: fe
        } : {
          tile: Be,
          offset: Ee
        }
      }
    }
    class OP extends iP {
      constructor(ee, Me) {
        super(ee), this.wrapper = Me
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
      static of (ee, Me) {
        let Pe = new OP(Me || document.createElement(ee.tagName), ee);
        return Me || (Pe.flags |= 4), Pe
      }
    }
    class RP extends iP {
      constructor(ee, Me) {
        super(ee), this.attrs = Me
      }
      isLine() {
        return !0
      }
      static start(ee, Me, Pe) {
        let Be = new RP(Me || document.createElement("div"), ee);
        return Me && Pe || (Be.flags |= 4), Be
      }
      get domAttrs() {
        return this.attrs
      }
      resolveInline(ee, Me, Pe) {
        let Be = null,
          fe = -1,
          Ee = null,
          Ne = -1;
        ! function ee(Qe, Fe) {
          for (let ge = 0, Ue = 0; ge < Qe.children.length && Ue <= Fe; ge++) {
            let Ke = Qe.children[ge],
              ke = Ue + Ke.length;
            ke >= Fe && (Ke.isComposite() ? ee(Ke, Fe - Ue) : (!Ee || Ee.isHidden && (Me > 0 || Pe && uP(Ee, Ke))) && (ke > Fe || 32 & Ke.flags) ? (Ee = Ke, Ne = Fe - Ue) : (Ue < Fe || 16 & Ke.flags && !Ke.isHidden) && (Be = Ke, fe = Fe - Ue)), Ue = ke
          }
        }(this, ee);
        let Qe = (Me < 0 ? Be : Ee) || Be || Ee;
        return Qe ? {
          tile: Qe,
          offset: Qe == Be ? fe : Ne
        } : null
      }
      coordsIn(ee, Me) {
        let Pe = this.resolveInline(ee, Me, !0);
        return Pe ? Pe.tile.coordsIn(Math.max(0, Pe.offset), Me) : function(ee) {
          let Me = ee.dom.lastChild;
          if (!Me) return ee.dom.getBoundingClientRect();
          let Pe = Te(Me);
          return Pe[Pe.length - 1] || null
        }(this)
      }
      domIn(ee, Me) {
        let Pe = this.resolveInline(ee, Me);
        if (Pe) {
          let {
            tile: ee,
            offset: Be
          } = Pe;
          if (this.dom.contains(ee.dom)) return ee.isText() ? new FM(ee.dom, Math.min(ee.dom.nodeValue.length, Be)) : ee.domPosFor(Be, 16 & ee.flags ? 1 : 32 & ee.flags ? -1 : Me);
          let fe = Pe.tile.parent,
            Ee = !1;
          for (let Me of fe.children) {
            if (Ee) return new FM(Me.dom, 0);
            Me == Pe.tile && (Ee = !0)
          }
        }
        return new FM(this.dom, 0)
      }
    }

    function uP(ee, Me) {
      let Pe = ee.coordsIn(0, 1),
        Be = Me.coordsIn(0, 1);
      return Pe && Be && Be.top < Pe.bottom
    }
    class ZP extends iP {
      constructor(ee, Me) {
        super(ee), this.mark = Me
      }
      get domAttrs() {
        return this.mark.attrs
      }
      static of (ee, Me) {
        let Pe = new ZP(Me || document.createElement(ee.tagName), ee);
        return Me || (Pe.flags |= 4), Pe
      }
    }
    class SP extends kP {
      constructor(ee, Me) {
        super(ee, Me.length), this.text = Me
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
      coordsIn(ee, Me) {
        let Pe = this.dom.nodeValue.length;
        ee > Pe && (ee = Pe);
        let Be = ee,
          fe = ee,
          Ee = 0;
        0 == ee && Me < 0 || ee == Pe && Me >= 0 ? De.chrome || De.gecko || (ee ? (Be--, Ee = 1) : fe < Pe && (fe++, Ee = -1)) : Me < 0 ? Be-- : fe < Pe && fe++;
        let Ne = BM(this.dom, Be, fe).getClientRects();
        if (!Ne.length) return null;
        let Qe = Ne[(Ee ? Ee < 0 : Me >= 0) ? 0 : Ne.length - 1];
        return De.safari && !Ee && 0 == Qe.width && (Qe = Array.prototype.find.call(Ne, (ee => ee.width)) || Qe), Ee ? ce(Qe, Ee < 0) : Qe || null
      }
      static of (ee, Me) {
        let Pe = new SP(Me || document.createTextNode(ee), ee);
        return Me || (Pe.flags |= 2), Pe
      }
    }
    class rP extends kP {
      constructor(ee, Me, Pe, Be) {
        super(ee, Me, Be), this.widget = Pe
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
      coordsIn(ee, Me) {
        return this.coordsInWidget(ee, Me, !1)
      }
      coordsInWidget(ee, Me, Pe) {
        let Be = this.widget.coordsAt(this.dom, ee, Me);
        if (Be) return Be;
        if (Pe) return ce(this.dom.getBoundingClientRect(), this.length ? 0 == ee : Me <= 0);
        {
          let Me = this.dom.getClientRects(),
            Pe = null;
          if (!Me.length) return null;
          let Be = !!(16 & this.flags) || !(32 & this.flags) && ee > 0;
          for (let fe = Be ? Me.length - 1 : 0; Pe = Me[fe], !(ee > 0 ? 0 == fe : fe == Me.length - 1 || Pe.top < Pe.bottom); fe += Be ? -1 : 1);
          return ce(Pe, !Be)
        }
      }
      get overrideDOMText() {
        if (!this.length) return Be.K.empty;
        let {
          root: ee
        } = this;
        if (!ee) return Be.K.empty;
        let Me = this.posAtStart;
        return ee.view.state.doc.slice(Me, Me + this.length)
      }
      destroy() {
        super.destroy(), this.widget.destroy(this.dom)
      }
      static of (ee, Me, Pe, Be, fe) {
        return fe || (fe = ee.toDOM(Me), ee.editable || (fe.contentEditable = "false")), new rP(fe, Pe, ee, Be)
      }
    }
    class IP extends kP {
      constructor(ee) {
        let Me = document.createElement("img");
        Me.className = "cm-widgetBuffer", Me.setAttribute("aria-hidden", "true"), super(Me, 0, ee)
      }
      get isHidden() {
        return !0
      }
      get overrideDOMText() {
        return Be.K.empty
      }
      coordsIn(ee) {
        return this.dom.getBoundingClientRect()
      }
    }
    class DP {
      constructor(ee) {
        this.index = 0, this.beforeBreak = !1, this.parents = [], this.tile = ee
      }
      advance(ee, Me, Pe) {
        let {
          tile: Be,
          index: fe,
          beforeBreak: Ee,
          parents: Ne
        } = this;
        for (; ee || Me > 0;)
          if (Be.isComposite())
            if (Ee) {
              if (!ee) break;
              Pe && Pe.break(), ee--, Ee = !1
            } else if (fe == Be.children.length) {
          if (!ee && !Ne.length) break;
          Pe && Pe.leave(Be), Ee = !!Be.breakAfter, ({
            tile: Be,
            index: fe
          } = Ne.pop()), fe++
        } else {
          let Qe = Be.children[fe],
            Fe = Qe.breakAfter;
          !(Me > 0 ? Qe.length <= ee : Qe.length < ee) || Pe && !1 === Pe.skip(Qe, 0, Qe.length) && Qe.isComposite ? (Ne.push({
            tile: Be,
            index: fe
          }), Be = Qe, fe = 0, Pe && Qe.isComposite() && Pe.enter(Qe)) : (Ee = !!Fe, fe++, ee -= Qe.length)
        } else if (fe == Be.length) Ee = !!Be.breakAfter, ({
          tile: Be,
          index: fe
        } = Ne.pop()), fe++;
        else {
          if (!ee) break;
          {
            let Me = Math.min(ee, Be.length - fe);
            Pe && Pe.skip(Be, fe, fe + Me), ee -= Me, fe += Me
          }
        }
        return this.tile = Be, this.index = fe, this.beforeBreak = Ee, this
      }
      get root() {
        return this.parents.length ? this.parents[0].tile : this.tile
      }
    }
    class bP {
      constructor(ee, Me, Pe, Be) {
        this.from = ee, this.to = Me, this.wrapper = Pe, this.rank = Be
      }
    }
    class vP {
      constructor(ee, Me, Pe) {
        this.cache = ee, this.root = Me, this.blockWrappers = Pe, this.curLine = null, this.lastBlock = null, this.afterWidget = null, this.pos = 0, this.wrappers = [], this.wrapperPos = 0
      }
      addText(ee, Me, Pe, Be) {
        var fe;
        this.flushBuffer();
        let Ee = this.ensureMarks(Me, Pe),
          Ne = Ee.lastChild;
        if (Ne && Ne.isText() && !(8 & Ne.flags) && Ne.length + ee.length < 512) {
          this.cache.reused.set(Ne, 2), (Ee.children[Ee.children.length - 1] = new SP(Ne.dom, Ne.text + ee)).parent = Ee
        } else Ee.append(Be || SP.of(ee, null === (fe = this.cache.find(SP)) || void 0 === fe ? void 0 : fe.dom));
        this.pos += ee.length, this.afterWidget = null
      }
      addComposition(ee, Me) {
        let Pe = this.curLine;
        Pe.dom != Me.line.dom && (Pe.setDOM(this.cache.reused.has(Me.line) ? XP(Me.line.dom) : Me.line.dom), this.cache.reused.set(Me.line, 2));
        let Be = Pe;
        for (let Ne = Me.marks.length - 1; Ne >= 0; Ne--) {
          let ee = Me.marks[Ne],
            Pe = Be.lastChild;
          if (Pe instanceof ZP && Pe.mark.eq(ee.mark)) Pe.dom != ee.dom && Pe.setDOM(XP(ee.dom)), Be = Pe;
          else {
            if (this.cache.reused.get(ee)) {
              let Me = kP.get(ee.dom);
              Me && Me.setDOM(XP(ee.dom))
            }
            let Me = ZP.of(ee.mark, ee.dom);
            Be.append(Me), Be = Me
          }
          this.cache.reused.set(ee, 2)
        }
        let fe = kP.get(ee.text);
        fe && this.cache.reused.set(fe, 2);
        let Ee = new SP(ee.text, ee.text.nodeValue);
        Ee.flags |= 8, Be.append(Ee)
      }
      addInlineWidget(ee, Me, Pe) {
        let Be = this.afterWidget && 48 & ee.flags && (48 & this.afterWidget.flags) == (48 & ee.flags);
        Be || this.flushBuffer();
        let fe = this.ensureMarks(Me, Pe);
        Be || 16 & ee.flags || fe.append(this.getBuffer(1)), fe.append(ee), this.pos += ee.length, this.afterWidget = ee
      }
      addMark(ee, Me, Pe) {
        this.flushBuffer(), this.ensureMarks(Me, Pe).append(ee), this.pos += ee.length, this.afterWidget = null
      }
      addBlockWidget(ee) {
        this.getBlockPos().append(ee), this.pos += ee.length, this.lastBlock = ee, this.endLine()
      }
      continueWidget(ee) {
        (this.afterWidget || this.lastBlock).length += ee, this.pos += ee
      }
      addLineStart(ee, Me) {
        var Pe;
        ee || (ee = JP);
        let Be = RP.start(ee, Me || (null === (Pe = this.cache.find(RP)) || void 0 === Pe ? void 0 : Pe.dom), !!Me);
        this.getBlockPos().append(this.lastBlock = this.curLine = Be)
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
      ensureMarks(ee, Me) {
        var Pe;
        let Be = this.curLine;
        for (let fe = ee.length - 1; fe >= 0; fe--) {
          let Ee, Ne = ee[fe];
          if (Me > 0 && (Ee = Be.lastChild) && Ee instanceof ZP && Ee.mark.eq(Ne)) Be = Ee, Me--;
          else {
            let ee = ZP.of(Ne, null === (Pe = this.cache.find(ZP, (ee => ee.mark.eq(Ne)))) || void 0 === Pe ? void 0 : Pe.dom);
            Be.append(ee), Be = ee, Me = 0
          }
        }
        return Be
      }
      endLine() {
        if (this.curLine) {
          this.flushBuffer();
          let ee = this.curLine.lastChild;
          ee && wP(this.curLine, !1) && ("BR" == ee.dom.nodeName || !ee.isWidget() || De.ios && wP(this.curLine, !0)) || this.curLine.append(this.cache.findWidget(GP, 0, 32) || new rP(GP.toDOM(), 0, GP, 32)), this.curLine = this.afterWidget = null
        }
      }
      updateBlockWrappers() {
        this.wrapperPos > this.pos + 1e4 && (this.blockWrappers.goto(this.pos), this.wrappers.length = 0);
        for (let ee = this.wrappers.length - 1; ee >= 0; ee--) this.wrappers[ee].to < this.pos && this.wrappers.splice(ee, 1);
        for (let ee = this.blockWrappers; ee.value && ee.from <= this.pos; ee.next())
          if (ee.to >= this.pos) {
            let Me = new bP(ee.from, ee.to, ee.value, ee.rank),
              Pe = this.wrappers.length;
            for (; Pe > 0 && (this.wrappers[Pe - 1].rank - Me.rank || this.wrappers[Pe - 1].to - Me.to) < 0;) Pe--;
            this.wrappers.splice(Pe, 0, Me)
          } this.wrapperPos = this.pos
      }
      getBlockPos() {
        var ee;
        this.updateBlockWrappers();
        let Me = this.root;
        for (let Pe of this.wrappers) {
          let Be = Me.lastChild;
          if (Pe.from < this.pos && Be instanceof OP && Be.wrapper.eq(Pe.wrapper)) Me = Be;
          else {
            let Be = OP.of(Pe.wrapper, null === (ee = this.cache.find(OP, (ee => ee.wrapper.eq(Pe.wrapper)))) || void 0 === ee ? void 0 : ee.dom);
            Me.append(Be), Me = Be
          }
        }
        return Me
      }
      blockPosCovered() {
        let ee = this.lastBlock;
        return null != ee && !ee.breakAfter && (!ee.isWidget() || (160 & ee.flags) > 0)
      }
      getBuffer(ee) {
        let Me = 2 | (ee < 0 ? 16 : 32),
          Pe = this.cache.find(IP, void 0, 1);
        return Pe && (Pe.flags = Me), Pe || new IP(Me)
      }
      flushBuffer() {
        !this.afterWidget || 32 & this.afterWidget.flags || (this.afterWidget.parent.append(this.getBuffer(-1)), this.afterWidget = null)
      }
    }
    class nP {
      constructor(ee) {
        this.skipCount = 0, this.text = "", this.textOff = 0, this.cursor = ee.iter()
      }
      skip(ee) {
        this.textOff + ee <= this.text.length ? this.textOff += ee : (this.skipCount += ee - (this.text.length - this.textOff), this.text = "", this.textOff = 0)
      }
      next(ee) {
        if (this.textOff == this.text.length) {
          let {
            value: Me,
            lineBreak: Pe,
            done: Be
          } = this.cursor.next(this.skipCount);
          if (this.skipCount = 0, Be) throw new Error("Ran out of text content when drawing inline views");
          this.text = Me;
          let fe = this.textOff = Math.min(ee, Me.length);
          return Pe ? null : Me.slice(0, fe)
        }
        let Me = Math.min(this.text.length, this.textOff + ee),
          Pe = this.text.slice(this.textOff, Me);
        return this.textOff = Me, Pe
      }
    }
    const AP = [rP, RP, SP, ZP, IP, OP, mP];
    for (let XN = 0; XN < AP.length; XN++) AP[XN].bucket = XN;
    class aP {
      constructor(ee) {
        this.view = ee, this.buckets = AP.map((() => [])), this.index = AP.map((() => 0)), this.reused = new Map
      }
      add(ee) {
        let Me = ee.constructor.bucket,
          Pe = this.buckets[Me];
        Pe.length < 6 ? Pe.push(ee) : Pe[this.index[Me] = (this.index[Me] + 1) % 6] = ee
      }
      find(ee, Me) {
        let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2,
          Be = ee.bucket,
          fe = this.buckets[Be],
          Ee = this.index[Be];
        for (let Ne = fe.length - 1; Ne >= 0; Ne--) {
          let ee = (Ne + Ee) % fe.length,
            Qe = fe[ee];
          if ((!Me || Me(Qe)) && !this.reused.has(Qe)) return fe.splice(ee, 1), ee < Ee && this.index[Be]--, this.reused.set(Qe, Pe), Qe
        }
        return null
      }
      findWidget(ee, Me, Pe) {
        let Be = this.buckets[0];
        if (Be.length)
          for (let fe = 0, Ee = 0;; fe++) {
            if (fe == Be.length) {
              if (Ee) return null;
              Ee = 1, fe = 0
            }
            let Ne = Be[fe];
            if (!this.reused.has(Ne) && (0 == Ee ? Ne.widget.compare(ee) : Ne.widget.constructor == ee.constructor && ee.updateDOM(Ne.dom, this.view, Ne.widget))) return Be.splice(fe, 1), fe < this.index[0] && this.index[0]--, Ne.widget == ee && Ne.length == Me && (497 & Ne.flags) == Pe ? (this.reused.set(Ne, 1), Ne) : (this.reused.set(Ne, 2), new rP(Ne.dom, Me, ee, -498 & Ne.flags | Pe))
          }
      }
      reuse(ee) {
        return this.reused.set(ee, 1), ee
      }
      maybeReuse(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
        if (!this.reused.has(ee)) return this.reused.set(ee, Me), ee.dom
      }
      clear() {
        for (let ee = 0; ee < this.buckets.length; ee++) this.buckets[ee].length = this.index[ee] = 0
      }
    }
    class oP {
      constructor(ee, Me, Pe, fe, Ee) {
        this.view = ee, this.AM = fe, this.disallowBlockEffectsFor = Ee, this.openWidget = !1, this.openMarks = 0, this.cache = new aP(ee), this.text = new nP(ee.state.doc), this.builder = new vP(this.cache, new mP(ee, ee.contentDOM), Be.A.iter(Pe)), this.cache.reused.set(Me, 2), this.old = new DP(Me), this.reuseWalker = {
          skip: (ee, Me, Pe) => {
            if (this.cache.add(ee), ee.isComposite()) return !1
          },
          enter: ee => this.cache.add(ee),
          leave: () => {},
          break: () => {}
        }
      }
      run(ee, Me) {
        let Pe = Me && this.getCompositionContext(Me.text);
        for (let Be = 0, fe = 0, Ee = 0;;) {
          let Ne = Ee < ee.length ? ee[Ee++] : null,
            Qe = Ne ? Ne.fromA : this.old.root.length;
          if (Qe > Be) {
            let ee = Qe - Be;
            this.preserve(ee, !Ee, !Ne), Be = Qe, fe += ee
          }
          if (!Ne) break;
          Me && Ne.fromA <= Me.range.fromA && Ne.toA >= Me.range.toA ? (this.forward(Ne.fromA, Me.range.fromA, Me.range.fromA < Me.range.toA ? 1 : -1), this.emit(fe, Me.range.fromB), this.cache.clear(), this.builder.addComposition(Me, Pe), this.text.skip(Me.range.toB - Me.range.fromB), this.forward(Me.range.fromA, Ne.toA), this.emit(Me.range.toB, Ne.toB)) : (this.forward(Ne.fromA, Ne.toA), this.emit(fe, Ne.toB)), fe = Ne.toB, Be = Ne.toA
        }
        return this.builder.curLine && this.builder.endLine(), this.builder.root
      }
      preserve(ee, Me, Pe) {
        let Be = function(ee) {
            let Me = [];
            for (let Pe = ee.parents.length; Pe > 1; Pe--) {
              let Be = Pe == ee.parents.length ? ee.tile : ee.parents[Pe].tile;
              Be instanceof ZP && Me.push(Be.mark)
            }
            return Me
          }(this.old),
          fe = this.openMarks;
        this.old.advance(ee, Pe ? 1 : -1, {
          skip: (ee, Me, Pe) => {
            if (ee.isWidget())
              if (this.openWidget) this.builder.continueWidget(Pe - Me);
              else {
                let Ee = Pe > 0 || Me < ee.length ? rP.of(ee.widget, this.view, Pe - Me, 496 & ee.flags, this.cache.maybeReuse(ee)) : this.cache.reuse(ee);
                256 & Ee.flags ? (Ee.flags &= -2, this.builder.addBlockWidget(Ee)) : (this.builder.ensureLine(null), this.builder.addInlineWidget(Ee, Be, fe), fe = Be.length)
              }
            else if (ee.isText()) this.builder.ensureLine(null), Me || Pe != ee.length || this.cache.reused.has(ee) ? (this.cache.add(ee), this.builder.addText(ee.text.slice(Me, Pe), Be, fe)) : this.builder.addText(ee.text, Be, fe, this.cache.reuse(ee)), fe = Be.length;
            else if (ee.isLine()) ee.flags &= -2, this.cache.reused.set(ee, 1), this.builder.addLine(ee);
            else if (ee instanceof IP) this.cache.add(ee);
            else {
              if (!(ee instanceof ZP)) return !1;
              this.builder.ensureLine(null), this.builder.addMark(ee, Be, fe), this.cache.reused.set(ee, 1), fe = Be.length
            }
            this.openWidget = !1
          },
          enter: ee => {
            ee.isLine() ? this.builder.addLineStart(ee.attrs, this.cache.maybeReuse(ee)) : (this.cache.add(ee), ee instanceof ZP && Be.unshift(ee.mark)), this.openWidget = !1
          },
          leave: ee => {
            ee.isLine() ? Be.length && (Be.length = fe = 0) : ee instanceof ZP && (Be.shift(), fe = Math.min(fe, Be.length))
          },
          break: () => {
            this.builder.addBreak(), this.openWidget = !1
          }
        }), this.text.skip(ee)
      }
      emit(ee, Me) {
        let Pe = null,
          fe = this.builder,
          Ee = 0,
          Ne = Be.A.spans(this.AM, ee, Me, {
            point: (ee, Me, Be, Ne, Qe, Fe) => {
              if (Be instanceof Ge) {
                if (this.disallowBlockEffectsFor[Fe]) {
                  if (Be.block) throw new RangeError("Block decorations may not be specified via plugins");
                  if (Me > this.view.state.doc.lineAt(ee).to) throw new RangeError("Decorations that replace line breaks may not be specified via plugins")
                }
                if (Ee = Ne.length, Qe > Ne.length) fe.continueWidget(Me - ee);
                else {
                  let Ee = Be.widget || (Be.block ? lP.block : lP.inline),
                    Fe = function(ee) {
                      let Me = ee.isReplace ? (ee.startSide < 0 ? 64 : 0) | (ee.endSide > 0 ? 128 : 0) : ee.startSide > 0 ? 32 : 16;
                      ee.block && (Me |= 256);
                      return Me
                    }(Be),
                    ge = this.cache.findWidget(Ee, Me - ee, Fe) || rP.of(Ee, this.view, Me - ee, Fe);
                  Be.block ? (Be.startSide > 0 && fe.addLineStartIfNotCovered(Pe), fe.addBlockWidget(ge)) : (fe.ensureLine(Pe), fe.addInlineWidget(ge, Ne, Qe))
                }
                Pe = null
              } else Pe = function(ee, Me) {
                let Pe = Me.spec.attributes,
                  Be = Me.spec.class;
                if (!Pe && !Be) return ee;
                ee || (ee = {
                  class: "cm-line"
                });
                Pe && be(Pe, ee);
                Be && (ee.class += " " + Be);
                return ee
              }(Pe, Be);
              Me > ee && this.text.skip(Me - ee)
            },
            span: (ee, Me, Be, Ee) => {
              for (let Ne = ee; Ne < Me;) {
                let Qe = this.text.next(Math.min(512, Me - Ne));
                null == Qe ? (fe.addLineStartIfNotCovered(Pe), fe.addBreak(), Ne++) : (fe.ensureLine(Pe), fe.addText(Qe, Be, Ne == ee ? Ee : Be.length), Ne += Qe.length), Pe = null
              }
            }
          });
        fe.addLineStartIfNotCovered(Pe), this.openWidget = Ne > Ee, this.openMarks = Ne
      }
      forward(ee, Me) {
        let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
        Me - ee <= 10 ? this.old.advance(Me - ee, Pe, this.reuseWalker) : (this.old.advance(5, -1, this.reuseWalker), this.old.advance(Me - ee - 10, -1), this.old.advance(5, Pe, this.reuseWalker))
      }
      getCompositionContext(ee) {
        let Me = [],
          Pe = null;
        for (let Be = ee.parentNode;; Be = Be.parentNode) {
          let ee = kP.get(Be);
          if (Be == this.view.contentDOM) break;
          ee instanceof ZP ? Me.push(ee) : (null === ee || void 0 === ee ? void 0 : ee.isLine()) ? Pe = ee : ee instanceof OP || ("DIV" != Be.nodeName || Pe || Be == this.view.contentDOM ? Pe || Me.push(ZP.of(new Xe({
            tagName: Be.nodeName.toLowerCase(),
            attributes: ae(Be)
          }), Be)) : Pe = new RP(Be, JP))
        }
        return {
          line: Pe,
          marks: Me
        }
      }
    }

    function wP(ee, Me) {
      let Pe = ee => {
        for (let Be of ee.children)
          if ((Me ? Be.isText() : Be.length) || Pe(Be)) return !0;
        return !1
      };
      return Pe(ee)
    }
    const JP = {
      class: "cm-line"
    };

    function XP(ee) {
      let Me = kP.get(ee);
      return Me && Me.setDOM(ee.cloneNode()), ee
    }
    class lP extends oe {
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
    lP.inline = new lP("span"), lP.block = new lP("div");
    const GP = new class extends oe {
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
    class VP {
      constructor(ee) {
        this.view = ee, this.AM = [], this.blockWrappers = [], this.dynamicDecorationMap = [!1], this.domChanged = null, this.hasComposition = null, this.editContextFormatting = Je.none, this.lastCompositionAfterCursor = !1, this.minWidth = 0, this.minWidthFrom = 0, this.minWidthTo = 0, this.impreciseAnchor = null, this.impreciseHead = null, this.forceSelection = !1, this.lastUpdate = Date.now(), this.updateDeco(), this.tile = new mP(ee, ee.contentDOM), this.updateInner([new gP(0, 0, 0, ee.state.doc.length)], null)
      }
      update(ee) {
        var Me;
        let Pe = ee.changedRanges;
        this.minWidth > 0 && Pe.length && (Pe.every((ee => {
          let {
            fromA: Me,
            toA: Pe
          } = ee;
          return Pe < this.minWidthFrom || Me > this.minWidthTo
        })) ? (this.minWidthFrom = ee.changes.mapPos(this.minWidthFrom, 1), this.minWidthTo = ee.changes.mapPos(this.minWidthTo, 1)) : this.minWidth = this.minWidthFrom = this.minWidthTo = 0), this.updateEditContextFormatting(ee);
        let fe = -1;
        this.view.inputState.composing >= 0 && !this.view.observer.editContext && ((null === (Me = this.domChanged) || void 0 === Me ? void 0 : Me.newSel) ? fe = this.domChanged.newSel.head : function(ee, Me) {
          let Pe = !1;
          Me && ee.iterChangedRanges(((ee, Be) => {
            ee < Me.to && Be > Me.from && (Pe = !0)
          }));
          return Pe
        }(ee.changes, this.hasComposition) || ee.selectionSet || (fe = ee.state.selection.main.head));
        let Ee = fe > -1 ? function(ee, Me, Pe) {
          let Be = LP(ee, Pe);
          if (!Be) return null;
          let {
            node: fe,
            from: Ee,
            to: Ne
          } = Be, Qe = fe.nodeValue;
          if (/[\n\r]/.test(Qe)) return null;
          if (ee.state.doc.sliceString(Be.from, Be.to) != Qe) return null;
          let Fe = Me.invertedDesc;
          return {
            range: new gP(Fe.mapPos(Ee), Fe.mapPos(Ne), Ee, Ne),
            text: fe
          }
        }(this.view, ee.changes, fe) : null;
        if (this.domChanged = null, this.hasComposition) {
          let {
            from: Me,
            to: Be
          } = this.hasComposition;
          Pe = new gP(Me, Be, ee.changes.mapPos(Me, -1), ee.changes.mapPos(Be, 1)).addToSet(Pe.slice())
        }
        this.hasComposition = Ee ? {
          from: Ee.range.fromB,
          to: Ee.range.toB
        } : null, (De.ie || De.chrome) && !Ee && ee && ee.state.doc.lines != ee.startState.doc.lines && (this.forceSelection = !0);
        let Ne = this.AM,
          Qe = this.blockWrappers;
        this.updateDeco();
        let Fe = function(ee, Me, Pe) {
          let fe = new CP;
          return Be.A.compare(ee, Me, Pe, fe), fe.changes
        }(Ne, this.AM, ee.changes);
        Fe.length && (Pe = gP.extendWithRanges(Pe, Fe));
        let ge = function(ee, Me, Pe) {
          let fe = new WP;
          return Be.A.compare(ee, Me, Pe, fe), fe.changes
        }(Qe, this.blockWrappers, ee.changes);
        return ge.length && (Pe = gP.extendWithRanges(Pe, ge)), Ee && !Pe.some((ee => ee.fromA <= Ee.range.fromA && ee.toA >= Ee.range.toA)) && (Pe = Ee.range.addToSet(Pe.slice())), !(2 & this.tile.flags && 0 == Pe.length) && (this.updateInner(Pe, Ee), ee.transactions.length && (this.lastUpdate = Date.now()), !0)
      }
      updateInner(ee, Me) {
        this.view.viewState.mustMeasureContent = !0;
        let {
          observer: Pe
        } = this.view;
        Pe.ignore((() => {
          if (Me || ee.length) {
            let Pe = this.tile,
              Be = new oP(this.view, Pe, this.blockWrappers, this.AM, this.dynamicDecorationMap);
            Me && kP.get(Me.text) && Be.cache.reused.set(kP.get(Me.text), 2), this.tile = Be.run(ee, Me), yP(Pe, Be.cache.reused)
          }
          this.tile.dom.style.height = this.view.viewState.contentHeight / this.view.scaleY + "px", this.tile.dom.style.flexBasis = this.minWidth ? this.minWidth + "px" : "";
          let Be = De.chrome || De.ios ? {
            node: Pe.selectionRange.focusNode,
            written: !1
          } : void 0;
          this.tile.sync(Be), !Be || !Be.written && Pe.selectionRange.focusNode == Be.node && this.tile.dom.contains(Be.node) || (this.forceSelection = !0), this.tile.dom.style.height = ""
        }));
        let Be = [];
        if (this.view.viewport.from || this.view.viewport.to < this.view.state.doc.length)
          for (let fe of this.tile.children) fe.isWidget() && fe.widget instanceof YP && Be.push(fe.dom);
        Pe.updateGaps(Be)
      }
      updateEditContextFormatting(ee) {
        this.editContextFormatting = this.editContextFormatting.map(ee.changes);
        for (let Me of ee.transactions)
          for (let ee of Me.effects) ee.is(HM) && (this.editContextFormatting = ee.value)
      }
      updateSelection() {
        let ee = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        !(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && this.view.observer.selectionRange.focusNode || this.view.observer.readSelectionRange();
        let {
          dom: Me
        } = this.tile, Pe = this.view.root.activeElement, Be = Pe == Me, fe = !Be && !(this.view.state.facet(zM) || Me.tabIndex > -1) && Ye(Me, this.view.observer.selectionRange) && !(Pe && Me.contains(Pe));
        if (!(Be || ee || fe)) return;
        let Ee = this.forceSelection;
        this.forceSelection = !1;
        let Ne, Qe, Fe = this.view.state.selection.main;
        if (Fe.empty ? Qe = Ne = this.inlineDOMNearPos(Fe.anchor, Fe.assoc || 1) : (Qe = this.inlineDOMNearPos(Fe.head, Fe.head == Fe.from ? 1 : -1), Ne = this.inlineDOMNearPos(Fe.anchor, Fe.anchor == Fe.from ? 1 : -1)), De.gecko && Fe.empty && !this.hasComposition && (1 == (ge = Ne).node.nodeType && ge.node.firstChild && (0 == ge.offset || "false" == ge.node.childNodes[ge.offset - 1].contentEditable) && (ge.offset == ge.node.childNodes.length || "false" == ge.node.childNodes[ge.offset].contentEditable))) {
          let ee = document.createTextNode("");
          this.view.observer.ignore((() => Ne.node.insertBefore(ee, Ne.node.childNodes[Ne.offset] || null))), Ne = Qe = new FM(ee, 0), Ee = !0
        }
        var ge;
        let Ue = this.view.observer.selectionRange;
        !Ee && Ue.focusNode && (xe(Ne.node, Ne.offset, Ue.anchorNode, Ue.anchorOffset) && xe(Qe.node, Qe.offset, Ue.focusNode, Ue.focusOffset) || this.suppressWidgetCursorChange(Ue, Fe)) || (this.view.observer.ignore((() => {
          De.android && De.chrome && Me.contains(Ue.focusNode) && function(ee, Me) {
            for (let Pe = ee; Pe && Pe != Me; Pe = Pe.assignedSlot || Pe.parentNode)
              if (1 == Pe.nodeType && "false" == Pe.contentEditable) return !0;
            return !1
          }(Ue.focusNode, Me) && (Me.blur(), Me.focus({
            preventScroll: !0
          }));
          let ee = Ce(this.view.root);
          if (ee)
            if (Fe.empty) {
              if (De.gecko) {
                let ee = (Be = Ne.node, Ee = Ne.offset, 1 != Be.nodeType ? 0 : (Ee && "false" == Be.childNodes[Ee - 1].contentEditable ? 1 : 0) | (Ee < Be.childNodes.length && "false" == Be.childNodes[Ee].contentEditable ? 2 : 0));
                if (ee && 3 != ee) {
                  let Me = (1 == ee ? NM : QM)(Ne.node, Ne.offset);
                  Me && (Ne = new FM(Me.node, Me.offset))
                }
              }
              ee.collapse(Ne.node, Ne.offset), null != Fe.bidiLevel && void 0 !== ee.caretBidiLevel && (ee.caretBidiLevel = Fe.bidiLevel)
            } else if (ee.extend) {
            ee.collapse(Ne.node, Ne.offset);
            try {
              ee.extend(Qe.node, Qe.offset)
            } catch (ge) {}
          } else {
            let Me = document.createRange();
            Fe.anchor > Fe.head && ([Ne, Qe] = [Qe, Ne]), Me.setEnd(Qe.node, Qe.offset), Me.setStart(Ne.node, Ne.offset), ee.removeAllRanges(), ee.addRange(Me)
          } else;
          var Be, Ee;
          fe && this.view.root.activeElement == Me && (Me.blur(), Pe && Pe.focus())
        })), this.view.observer.setSelectionRange(Ne, Qe)), this.impreciseAnchor = Ne.precise ? null : new FM(Ue.anchorNode, Ue.anchorOffset), this.impreciseHead = Qe.precise ? null : new FM(Ue.focusNode, Ue.focusOffset)
      }
      suppressWidgetCursorChange(ee, Me) {
        return this.hasComposition && Me.empty && xe(ee.focusNode, ee.focusOffset, ee.anchorNode, ee.anchorOffset) && this.posFromDOM(ee.focusNode, ee.focusOffset) == Me.head
      }
      enforceCursorAssoc() {
        if (this.hasComposition) return;
        let {
          view: ee
        } = this, Me = ee.state.selection.main, Pe = Ce(ee.root), {
          anchorNode: Be,
          anchorOffset: fe
        } = ee.observer.selectionRange;
        if (!Pe || !Me.empty || !Me.assoc || !Pe.modify) return;
        let Ee = this.lineAt(Me.head, Me.assoc);
        if (!Ee) return;
        let Ne = Ee.posAtStart;
        if (Me.head == Ne || Me.head == Ne + Ee.length) return;
        let Qe = this.coordsAt(Me.head, -1),
          Fe = this.coordsAt(Me.head, 1);
        if (!Qe || !Fe || Qe.bottom > Fe.top) return;
        let ge = this.domAtPos(Me.head + Me.assoc, Me.assoc);
        Pe.collapse(ge.node, ge.offset), Pe.modify("move", Me.assoc < 0 ? "forward" : "backward", "lineboundary"), ee.observer.readSelectionRange();
        let Ue = ee.observer.selectionRange;
        ee.docView.posFromDOM(Ue.anchorNode, Ue.anchorOffset) != Me.from && Pe.collapse(Be, fe)
      }
      posFromDOM(ee, Me) {
        let Pe = this.tile.nearest(ee);
        if (!Pe) return 2 & this.tile.dom.compareDocumentPosition(ee) ? 0 : this.view.state.doc.length;
        let Be = Pe.posAtStart;
        if (!Pe.isComposite()) return Pe.isText() ? ee == Pe.dom ? Be + Me : Be + (Me ? Pe.length : 0) : Be;
        {
          let fe;
          if (ee == Pe.dom) fe = Pe.dom.childNodes[Me];
          else {
            let Be = 0 == pe(ee) ? 0 : 0 == Me ? -1 : 1;
            for (;;) {
              let Me = ee.parentNode;
              if (Me == Pe.dom) break;
              0 == Be && Me.firstChild != Me.lastChild && (Be = ee == Me.firstChild ? -1 : 1), ee = Me
            }
            fe = Be < 0 ? ee : ee.nextSibling
          }
          if (fe == Pe.dom.firstChild) return Be;
          for (; fe && !kP.get(fe);) fe = fe.nextSibling;
          if (!fe) return Be + Pe.length;
          for (let ee = 0, Me = Be;; ee++) {
            let Be = Pe.children[ee];
            if (Be.dom == fe) return Me;
            Me += Be.length + Be.breakAfter
          }
        }
      }
      domAtPos(ee, Me) {
        let {
          tile: Pe,
          offset: Be
        } = this.tile.resolveBlock(ee, Me);
        return Pe.isWidget() ? Pe.domPosFor(ee, Me) : Pe.domIn(Be, Me)
      }
      inlineDOMNearPos(ee, Me) {
        let Pe, Be, fe = -1,
          Ee = !1,
          Ne = -1,
          Qe = !1;
        return this.tile.blockTiles(((Me, Fe) => {
          if (Me.isWidget()) {
            if (32 & Me.flags && Fe >= ee) return !0;
            16 & Me.flags && (Ee = !0)
          } else {
            let ge = Fe + Me.length;
            if (Fe <= ee && (Pe = Me, fe = ee - Fe, Ee = ge < ee), ge >= ee && !Be && (Be = Me, Ne = ee - Fe, Qe = Fe > ee), Fe > ee && Be) return !0
          }
        })), Pe || Be ? (Ee && Be ? Pe = null : Qe && Pe && (Be = null), Pe && Me < 0 || !Be ? Pe.domIn(fe, Me) : Be.domIn(Ne, Me)) : this.domAtPos(ee, Me)
      }
      coordsAt(ee, Me) {
        let {
          tile: Pe,
          offset: Be
        } = this.tile.resolveBlock(ee, Me);
        return Pe.isWidget() ? Pe.widget instanceof YP ? null : Pe.coordsInWidget(Be, Me, !0) : Pe.coordsIn(Be, Me)
      }
      lineAt(ee, Me) {
        let {
          tile: Pe
        } = this.tile.resolveBlock(ee, Me);
        return Pe.isLine() ? Pe : null
      }
      coordsForChar(ee) {
        let {
          tile: Me,
          offset: Pe
        } = this.tile.resolveBlock(ee, 1);
        if (!Me.isLine()) return null;
        return function ee(Me, Pe) {
          if (Me.isComposite())
            for (let Be of Me.children) {
              if (Be.length >= Pe) {
                let Me = ee(Be, Pe);
                if (Me) return Me
              }
              if ((Pe -= Be.length) < 0) break
            } else if (Me.isText() && Pe < Me.length) {
              let ee = (0, Be.bb)(Me.text, Pe);
              if (ee == Pe) return null;
              let fe = BM(Me.dom, Pe, ee).getClientRects();
              for (let Me = 0; Me < fe.length; Me++) {
                let ee = fe[Me];
                if (Me == fe.length - 1 || ee.top < ee.bottom && ee.left < ee.right) return ee
              }
            } return null
        }(Me, Pe)
      }
      measureVisibleLineHeights(ee) {
        let Me = [],
          {
            from: Pe,
            to: Be
          } = ee,
          fe = this.view.contentDOM.clientWidth,
          Ee = fe > Math.max(this.view.scrollDOM.clientWidth, this.minWidth) + 1,
          Ne = -1,
          Qe = this.view.textDirection == gM.LTR,
          Fe = 0,
          ge = (ee, Ue, Ke) => {
            for (let ke = 0; ke < ee.children.length && !(Ue > Be); ke++) {
              let Be = ee.children[ke],
                ie = Ue + Be.length,
                de = Be.dom.getBoundingClientRect(),
                {
                  height: me
                } = de;
              if (Ke && !ke && (Fe += de.top - Ke.top), Be instanceof OP) ie > Pe && ge(Be, Ue, de);
              else if (Ue >= Pe && (Fe > 0 && Me.push(-Fe), Me.push(me + Fe), Fe = 0, Ee)) {
                let ee = Be.dom.lastChild,
                  Me = ee ? Te(ee) : [];
                if (Me.length) {
                  let ee = Me[Me.length - 1],
                    Pe = Qe ? ee.right - de.left : de.right - ee.left;
                  Pe > Ne && (Ne = Pe, this.minWidth = fe, this.minWidthFrom = Ue, this.minWidthTo = ie)
                }
              }
              Ke && ke == ee.children.length - 1 && (Fe += Ke.bottom - de.bottom), Ue = ie + Be.breakAfter
            }
          };
        return ge(this.tile, 0, null), Me
      }
      textDirectionAt(ee) {
        let {
          tile: Me
        } = this.tile.resolveBlock(ee, 1);
        return "rtl" == getComputedStyle(Me.dom).direction ? gM.RTL : gM.LTR
      }
      measureTextSize() {
        let ee = this.tile.blockTiles((ee => {
          if (ee.isLine() && ee.children.length && ee.length <= 20) {
            let Me, Pe = 0;
            for (let Be of ee.children) {
              if (!Be.isText() || /[^ -~]/.test(Be.text)) return;
              let ee = Te(Be.dom);
              if (1 != ee.length) return;
              Pe += ee[0].width, Me = ee[0].height
            }
            if (Pe) return {
              lineHeight: ee.dom.getBoundingClientRect().height,
              charWidth: Pe / ee.length,
              textHeight: Me
            }
          }
        }));
        if (ee) return ee;
        let Me, Pe, Be, fe = document.createElement("div");
        return fe.className = "cm-line", fe.style.width = "99999px", fe.style.position = "absolute", fe.textContent = "abc def ghi jkl mno pqr stu", this.view.observer.ignore((() => {
          this.tile.dom.appendChild(fe);
          let ee = Te(fe.firstChild)[0];
          Me = fe.getBoundingClientRect().height, Pe = ee && ee.width ? ee.width / 27 : 7, Be = ee && ee.height ? ee.height : Me, fe.remove()
        })), {
          lineHeight: Me,
          charWidth: Pe,
          textHeight: Be
        }
      }
      computeBlockGapDeco() {
        let ee = [],
          Me = this.view.viewState;
        for (let Pe = 0, Be = 0;; Be++) {
          let fe = Be == Me.viewports.length ? null : Me.viewports[Be],
            Ee = fe ? fe.from - 1 : this.view.state.doc.length;
          if (Ee > Pe) {
            let Be = (Me.lineBlockAt(Ee).bottom - Me.lineBlockAt(Pe).top) / this.view.scaleY;
            ee.push(Je.replace({
              widget: new YP(Be),
              block: !0,
              inclusive: !0,
              isBlockGap: !0
            }).range(Pe, Ee))
          }
          if (!fe) break;
          Pe = fe.to + 1
        }
        return Je.set(ee)
      }
      updateDeco() {
        let ee = 1,
          Me = this.view.state.facet(eP).map((Me => (this.dynamicDecorationMap[ee++] = "function" == typeof Me) ? Me(this.view) : Me)),
          Pe = !1,
          fe = this.view.state.facet(PP).map(((ee, Me) => {
            let Be = "function" == typeof ee;
            return Be && (Pe = !0), Be ? ee(this.view) : ee
          }));
        for (fe.length && (this.dynamicDecorationMap[ee++] = Pe, Me.push(Be.A.join(fe))), this.AM = [this.editContextFormatting, ...Me, this.computeBlockGapDeco(), this.view.viewState.lineGapDeco]; ee < this.AM.length;) this.dynamicDecorationMap[ee++] = !1;
        this.blockWrappers = this.view.state.facet(MP).map((ee => "function" == typeof ee ? ee(this.view) : ee))
      }
      scrollIntoView(ee) {
        var Me;
        if (ee.isSnapshot) {
          let Me = this.view.viewState.lineBlockAt(ee.range.head);
          return this.view.scrollDOM.scrollTop = Me.top - ee.yMargin, void(this.view.scrollDOM.scrollLeft = ee.xMargin)
        }
        for (let Ue of this.view.state.facet(YM)) try {
          if (Ue(this.view, ee.range, ee)) return !0
        } catch (ge) {
          qM(this.view.state, ge, "scroll handler")
        }
        let Pe, {
            range: Be
          } = ee,
          fe = this.coordsAt(Be.head, null !== (Me = Be.assoc) && void 0 !== Me ? Me : Be.empty ? 0 : Be.head > Be.anchor ? -1 : 1);
        if (!fe) return;
        !Be.empty && (Pe = this.coordsAt(Be.anchor, Be.anchor > Be.head ? -1 : 1)) && (fe = {
          left: Math.min(fe.left, Pe.left),
          top: Math.min(fe.top, Pe.top),
          right: Math.max(fe.right, Pe.right),
          bottom: Math.max(fe.bottom, Pe.bottom)
        });
        let Ee = QP(this.view),
          Ne = {
            left: fe.left - Ee.left,
            top: fe.top - Ee.top,
            right: fe.right + Ee.right,
            bottom: fe.bottom + Ee.bottom
          },
          {
            offsetWidth: Qe,
            offsetHeight: Fe
          } = this.view.scrollDOM;
        if (function(ee, Me, Pe, Be, fe, Ee, Ne, Qe) {
            let Fe = ee.ownerDocument,
              ge = Fe.defaultView || window;
            for (let Ue = ee, Ke = !1; Ue && !Ke;)
              if (1 == Ue.nodeType) {
                let ee, ke = Ue == Fe.body,
                  ie = 1,
                  de = 1;
                if (ke) ee = je(ge);
                else {
                  if (/^(fixed|sticky)$/.test(getComputedStyle(Ue).position) && (Ke = !0), Ue.scrollHeight <= Ue.clientHeight && Ue.scrollWidth <= Ue.clientWidth) {
                    Ue = Ue.assignedSlot || Ue.parentNode;
                    continue
                  }
                  let Me = Ue.getBoundingClientRect();
                  ({
                    scaleX: ie,
                    scaleY: de
                  } = se(Ue, Me)), ee = {
                    left: Me.left,
                    right: Me.left + Ue.clientWidth * ie,
                    top: Me.top,
                    bottom: Me.top + Ue.clientHeight * de
                  }
                }
                let me = 0,
                  Oe = 0;
                if ("nearest" == fe) Me.top < ee.top + Ne ? (Oe = Me.top - (ee.top + Ne), Pe > 0 && Me.bottom > ee.bottom + Oe && (Oe = Me.bottom - ee.bottom + Ne)) : Me.bottom > ee.bottom - Ne && (Oe = Me.bottom - ee.bottom + Ne, Pe < 0 && Me.top - Oe < ee.top && (Oe = Me.top - (ee.top + Ne)));
                else {
                  let Be = Me.bottom - Me.top,
                    Ee = ee.bottom - ee.top;
                  Oe = ("center" == fe && Be <= Ee ? Me.top + Be / 2 - Ee / 2 : "start" == fe || "center" == fe && Pe < 0 ? Me.top - Ne : Me.bottom - Ee + Ne) - ee.top
                }
                if ("nearest" == Be ? Me.left < ee.left + Ee ? (me = Me.left - (ee.left + Ee), Pe > 0 && Me.right > ee.right + me && (me = Me.right - ee.right + Ee)) : Me.right > ee.right - Ee && (me = Me.right - ee.right + Ee, Pe < 0 && Me.left < ee.left + me && (me = Me.left - (ee.left + Ee))) : me = ("center" == Be ? Me.left + (Me.right - Me.left) / 2 - (ee.right - ee.left) / 2 : "start" == Be == Qe ? Me.left - Ee : Me.right - (ee.right - ee.left) + Ee) - ee.left, me || Oe)
                  if (ke) ge.scrollBy(me, Oe);
                  else {
                    let ee = 0,
                      Pe = 0;
                    if (Oe) {
                      let ee = Ue.scrollTop;
                      Ue.scrollTop += Oe / de, Pe = (Ue.scrollTop - ee) * de
                    }
                    if (me) {
                      let Me = Ue.scrollLeft;
                      Ue.scrollLeft += me / ie, ee = (Ue.scrollLeft - Me) * ie
                    }
                    Me = {
                      left: Me.left - ee,
                      top: Me.top - Pe,
                      right: Me.right - ee,
                      bottom: Me.bottom - Pe
                    }, ee && Math.abs(ee - me) < 1 && (Be = "nearest"), Pe && Math.abs(Pe - Oe) < 1 && (fe = "nearest")
                  } if (ke) break;
                (Me.top < ee.top || Me.bottom > ee.bottom || Me.left < ee.left || Me.right > ee.right) && (Me = {
                  left: Math.max(Me.left, ee.left),
                  right: Math.min(Me.right, ee.right),
                  top: Math.max(Me.top, ee.top),
                  bottom: Math.min(Me.bottom, ee.bottom)
                }), Ue = Ue.assignedSlot || Ue.parentNode
              } else {
                if (11 != Ue.nodeType) break;
                Ue = Ue.host
              }
          }(this.view.scrollDOM, Ne, Be.head < Be.anchor ? -1 : 1, ee.x, ee.y, Math.max(Math.min(ee.xMargin, Qe), -Qe), Math.max(Math.min(ee.yMargin, Fe), -Fe), this.view.textDirection == gM.LTR), window.visualViewport && window.innerHeight - window.visualViewport.height > 1 && (fe.top > window.pageYOffset + window.visualViewport.offsetTop + window.visualViewport.height || fe.bottom < window.pageYOffset + window.visualViewport.offsetTop)) {
          let ee = this.view.docView.lineAt(Be.head, 1);
          ee && ee.dom.scrollIntoView({
            block: "nearest"
          })
        }
      }
      lineHasWidget(ee) {
        let Me = ee => ee.isWidget() || ee.children.some(Me);
        return Me(this.tile.resolveBlock(ee, 1).tile)
      }
      destroy() {
        yP(this.tile)
      }
    }

    function yP(ee, Me) {
      let Pe = null === Me || void 0 === Me ? void 0 : Me.get(ee);
      if (1 != Pe) {
        null == Pe && ee.destroy();
        for (let Pe of ee.children) yP(Pe, Me)
      }
    }

    function LP(ee, Me) {
      let Pe = ee.observer.selectionRange;
      if (!Pe.focusNode) return null;
      let Be = NM(Pe.focusNode, Pe.focusOffset),
        fe = QM(Pe.focusNode, Pe.focusOffset),
        Ee = Be || fe;
      if (fe && Be && fe.node != Be.node) {
        let Me = kP.get(fe.node);
        if (!Me || Me.isText() && Me.text != fe.node.nodeValue) Ee = fe;
        else if (ee.docView.lastCompositionAfterCursor) {
          let ee = kP.get(Be.node);
          !ee || ee.isText() && ee.text != Be.node.nodeValue || (Ee = fe)
        }
      }
      if (ee.docView.lastCompositionAfterCursor = Ee != Be, !Ee) return null;
      let Ne = Me - Ee.offset;
      return {
        from: Ne,
        to: Ne + Ee.node.nodeValue.length,
        node: Ee.node
      }
    }
    let CP = class {
      constructor() {
        this.changes = []
      }
      compareRange(ee, Me) {
        ye(ee, Me, this.changes)
      }
      comparePoint(ee, Me) {
        ye(ee, Me, this.changes)
      }
      boundChange(ee) {
        ye(ee, ee, this.changes)
      }
    };
    class WP {
      constructor() {
        this.changes = []
      }
      compareRange(ee, Me) {
        ye(ee, Me, this.changes)
      }
      comparePoint() {}
      boundChange(ee) {
        ye(ee, ee, this.changes)
      }
    }
    class YP extends oe {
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

    function TP(ee, Me, Pe) {
      let Be = ee.lineBlockAt(Me);
      if (Array.isArray(Be.type)) {
        let ee;
        for (let fe of Be.type) {
          if (fe.from > Me) break;
          if (!(fe.to < Me)) {
            if (fe.from < Me && fe.to > Me) return fe;
            ee && (fe.type != we.Text || ee.type == fe.type && !(Pe < 0 ? fe.from < Me : fe.to > Me)) || (ee = fe)
          }
        }
        return ee || Be
      }
      return Be
    }

    function xP(ee, Me, Pe, Be) {
      let fe = ee.state.doc.lineAt(Me.head),
        Ee = ee.bidiSpans(fe),
        Ne = ee.textDirectionAt(fe.from);
      for (let Qe = Me, Fe = null;;) {
        let Me = AM(fe, Ee, Ne, Qe, Pe),
          ge = nM;
        if (!Me) {
          if (fe.number == (Pe ? ee.state.doc.lines : 1)) return Qe;
          ge = "\n", fe = ee.state.doc.line(fe.number + (Pe ? 1 : -1)), Ee = ee.bidiSpans(fe), Me = ee.visualLineSide(fe, !Pe)
        }
        if (Fe) {
          if (!Fe(ge)) return Qe
        } else {
          if (!Be) return Me;
          Fe = Be(ge)
        }
        Qe = Me
      }
    }

    function HP(ee, Me, Pe) {
      for (;;) {
        let Be = 0;
        for (let fe of ee) fe.between(Me - 1, Me + 1, ((ee, fe, Ee) => {
          if (Me > ee && Me < fe) {
            let Ee = Be || Pe || (Me - ee < fe - Me ? -1 : 1);
            Me = Ee < 0 ? ee : fe, Be = Ee
          }
        }));
        if (!Be) return Me
      }
    }

    function qP(ee, Me) {
      let Pe = null;
      for (let fe = 0; fe < Me.OO.length; fe++) {
        let Ee = Me.OO[fe],
          Ne = null;
        if (Ee.empty) {
          let Me = HP(ee, Ee.from, 0);
          Me != Ee.from && (Ne = Be.k.cursor(Me, -1))
        } else {
          let Me = HP(ee, Ee.from, -1),
            Pe = HP(ee, Ee.to, 1);
          Me == Ee.from && Pe == Ee.to || (Ne = Be.k.range(Ee.from == Ee.anchor ? Me : Pe, Ee.from == Ee.head ? Me : Pe))
        }
        Ne && (Pe || (Pe = Me.OO.slice()), Pe[fe] = Ne)
      }
      return Pe ? Be.k.create(Pe, Me.mainIndex) : Me
    }

    function zP(ee, Me, Pe) {
      let fe = HP(ee.state.facet(BP).map((Me => Me(ee))), Pe.from, Me.head > Pe.from ? -1 : 1);
      return fe == Pe.from ? Pe : Be.k.cursor(fe, fe < Pe.from ? 1 : -1)
    }
    class pP {
      constructor(ee, Me) {
        this.pos = ee, this.assoc = Me
      }
    }

    function cP(ee, Me, Pe, fe) {
      let Ee, Ne = ee.contentDOM.getBoundingClientRect(),
        Qe = Ne.top + ee.viewState.paddingTop,
        {
          x: Fe,
          y: ge
        } = Me,
        Ue = ge - Qe;
      for (;;) {
        if (Ue < 0) return new pP(0, 1);
        if (Ue > ee.viewState.docHeight) return new pP(ee.state.doc.length, -1);
        if (Ee = ee.elementAtHeight(Ue), null == fe) break;
        if (Ee.type == we.Text) {
          if (fe < 0 ? Ee.to < ee.viewport.from : Ee.from > ee.viewport.to) break;
          let Me = ee.docView.coordsAt(fe < 0 ? Ee.from : Ee.to, fe > 0 ? -1 : 1);
          if (Me && (fe < 0 ? Me.top <= Ue + Qe : Me.bottom >= Ue + Qe)) break
        }
        let Me = ee.viewState.heightOracle.textHeight / 2;
        Ue = fe > 0 ? Ee.bottom + Me : Ee.top - Me
      }
      if (ee.viewport.from >= Ee.to || ee.viewport.to <= Ee.from) {
        if (Pe) return null;
        if (Ee.type == we.Text) {
          let Me = function(ee, Me, Pe, fe, Ee) {
            let Ne = Math.round((fe - Me.left) * ee.defaultCharacterWidth);
            if (ee.lineWrapping && Pe.height > 1.5 * ee.defaultLineHeight) {
              let Me = ee.viewState.heightOracle.textHeight;
              Ne += Math.floor((Ee - Pe.top - .5 * (ee.defaultLineHeight - Me)) / Me) * ee.viewState.heightOracle.lineLength
            }
            let Qe = ee.state.sliceDoc(Pe.from, Pe.to);
            return Pe.from + (0, Be.fb)(Qe, Ne, ee.state.tabSize)
          }(ee, Ne, Ee, Fe, ge);
          return new pP(Me, Me == Ee.from ? 1 : -1)
        }
      }
      if (Ee.type != we.Text) return Ue < (Ee.top + Ee.bottom) / 2 ? new pP(Ee.from, 1) : new pP(Ee.to, -1);
      let Ke = ee.docView.lineAt(Ee.from, 2);
      return Ke && Ke.length == Ee.length || (Ke = ee.docView.lineAt(Ee.from, -2)), new jP(ee, Fe, ge, ee.textDirectionAt(Ee.from)).scanTile(Ke, Ee.from)
    }
    class jP {
      constructor(ee, Me, Pe, Be) {
        this.view = ee, this.x = Me, this.y = Pe, this.baseDir = Be, this.line = null, this.spans = null
      }
      bidiSpansAt(ee) {
        return (!this.line || this.line.from > ee || this.line.to < ee) && (this.line = this.view.state.doc.lineAt(ee), this.spans = this.view.bidiSpans(this.line)), this
      }
      baseDirAt(ee, Me) {
        let {
          line: Pe,
          spans: Be
        } = this.bidiSpansAt(ee);
        return Be[ZM.find(Be, ee - Pe.from, -1, Me)].level == this.baseDir
      }
      dirAt(ee, Me) {
        let {
          line: Pe,
          spans: Be
        } = this.bidiSpansAt(ee);
        return Be[ZM.find(Be, ee - Pe.from, -1, Me)].dir
      }
      bidiIn(ee, Me) {
        let {
          spans: Pe,
          line: Be
        } = this.bidiSpansAt(ee);
        return Pe.length > 1 || Pe.length && (Pe[0].level != this.baseDir || Pe[0].to + Be.from < Me)
      }
      scan(ee, Me) {
        let Pe, Be, fe, Ee = 0,
          Ne = ee.length - 1,
          Qe = new Set,
          Fe = this.bidiIn(ee[0], ee[Ne]),
          ge = -1,
          Ue = 1e9;
        ee: for (; Ee < Ne;) {
          let Ke = Ne - Ee,
            ke = Ee + Ne >> 1;
          Me: if (Qe.has(ke)) {
            let ee = Ee + Math.floor(Math.random() * Ke);
            for (let Me = 0; Me < Ke; Me++) {
              if (!Qe.has(ee)) {
                ke = ee;
                break Me
              }
              ee++, ee == Ne && (ee = Ee)
            }
            break ee
          } Qe.add(ke);
          let ie = Me(ke);
          if (ie)
            for (let Me = 0; Me < ie.length; Me++) {
              let Qe = ie[Me],
                Ke = 0;
              if (!(0 == Qe.width && ie.length > 1)) {
                if (Qe.bottom < this.y)(!Pe || Pe.bottom < Qe.bottom) && (Pe = Qe), Ke = 1;
                else if (Qe.top > this.y)(!Be || Be.top > Qe.top) && (Be = Qe), Ke = -1;
                else {
                  let ee = Qe.left > this.x ? this.x - Qe.left : Qe.right < this.x ? this.x - Qe.right : 0,
                    Me = Math.abs(ee);
                  Me < Ue && (ge = ke, Ue = Me, fe = Qe), ee && (Ke = ee < 0 == (this.baseDir == gM.LTR) ? -1 : 1)
                } - 1 != Ke || Fe && !this.baseDirAt(ee[ke], 1) ? 1 != Ke || Fe && !this.baseDirAt(ee[ke + 1], -1) || (Ee = ke + 1) : Ne = ke
              }
            }
        }
        if (!fe) {
          let fe = Pe && (!Be || this.y - Pe.bottom < Be.top - this.y) ? Pe : Be;
          return this.y = (fe.top + fe.bottom) / 2, this.scan(ee, Me)
        }
        if (Ue) {
          if (Pe && Pe.bottom > fe.top) return this.y = Pe.bottom - 1, this.scan(ee, Me);
          if (Be && Be.top < fe.bottom) return this.y = Be.top + 1, this.scan(ee, Me)
        }
        let Ke = (Fe ? this.dirAt(ee[ge], 1) : this.baseDir) == gM.LTR;
        return {
          i: ge,
          after: this.x > (fe.left + fe.right) / 2 == Ke
        }
      }
      scanText(ee, Me) {
        let Pe = [];
        for (let Ee = 0; Ee < ee.length; Ee = (0, Be.bb)(ee.text, Ee)) Pe.push(Me + Ee);
        Pe.push(Me + ee.length);
        let fe = this.scan(Pe, (Be => {
          let fe = Pe[Be] - Me,
            Ee = Pe[Be + 1] - Me;
          return BM(ee.dom, fe, Ee).getClientRects()
        }));
        return fe.after ? new pP(Pe[fe.i + 1], -1) : new pP(Pe[fe.i], 1)
      }
      scanTile(ee, Me) {
        if (!ee.length) return new pP(Me, 1);
        if (1 == ee.children.length) {
          let Pe = ee.children[0];
          if (Pe.isText()) return this.scanText(Pe, Me);
          if (Pe.isComposite()) return this.scanTile(Pe, Me)
        }
        let Pe = [Me];
        for (let Ne = 0, Qe = Me; Ne < ee.children.length; Ne++) Pe.push(Qe += ee.children[Ne].length);
        let Be = this.scan(Pe, (Me => {
            let Pe = ee.children[Me];
            return 48 & Pe.flags ? null : (1 == Pe.dom.nodeType ? Pe.dom : BM(Pe.dom, 0, Pe.length)).getClientRects()
          })),
          fe = ee.children[Be.i],
          Ee = Pe[Be.i];
        return fe.isText() ? this.scanText(fe, Ee) : fe.isComposite() ? this.scanTile(fe, Ee) : Be.after ? new pP(Pe[Be.i + 1], -1) : new pP(Ee, 1)
      }
    }
    const sP = "\uffff";
    class hP {
      constructor(ee, Me) {
        this.points = ee, this.view = Me, this.text = "", this.lineSeparator = Me.state.facet(Be.o.lineSeparator)
      }
      append(ee) {
        this.text += ee
      }
      lineBreak() {
        this.text += sP
      }
      readRange(ee, Me) {
        if (!ee) return this;
        let Pe = ee.parentNode;
        for (let Be = ee;;) {
          this.findPointBefore(Pe, Be);
          let ee = this.text.length;
          this.readNode(Be);
          let fe = kP.get(Be),
            Ee = Be.nextSibling;
          if (Ee == Me) {
            (null === fe || void 0 === fe ? void 0 : fe.breakAfter) && !Ee && Pe != this.view.contentDOM && this.lineBreak();
            break
          }
          let Ne = kP.get(Ee);
          (fe && Ne ? fe.breakAfter : (fe ? fe.breakAfter : qe(Be)) || qe(Ee) && ("BR" != Be.nodeName || (null === fe || void 0 === fe ? void 0 : fe.isWidget())) && this.text.length > ee) && !eB(Ee, Me) && this.lineBreak(), Be = Ee
        }
        return this.findPointBefore(Pe, Me), this
      }
      readTextNode(ee) {
        let Me = ee.nodeValue;
        for (let Pe of this.points) Pe.node == ee && (Pe.pos = this.text.length + Math.min(Pe.offset, Me.length));
        for (let Pe = 0, Be = this.lineSeparator ? null : /\r\n?|\n/g;;) {
          let fe, Ee = -1,
            Ne = 1;
          if (this.lineSeparator ? (Ee = Me.indexOf(this.lineSeparator, Pe), Ne = this.lineSeparator.length) : (fe = Be.exec(Me)) && (Ee = fe.index, Ne = fe[0].length), this.append(Me.slice(Pe, Ee < 0 ? Me.length : Ee)), Ee < 0) break;
          if (this.lineBreak(), Ne > 1)
            for (let Me of this.points) Me.node == ee && Me.pos > this.text.length && (Me.pos -= Ne - 1);
          Pe = Ee + Ne
        }
      }
      readNode(ee) {
        let Me = kP.get(ee),
          Pe = Me && Me.overrideDOMText;
        if (null != Pe) {
          this.findPointInside(ee, Pe.length);
          for (let ee = Pe.iter(); !ee.next().done;) ee.lineBreak ? this.lineBreak() : this.append(ee.value)
        } else 3 == ee.nodeType ? this.readTextNode(ee) : "BR" == ee.nodeName ? ee.nextSibling && this.lineBreak() : 1 == ee.nodeType && this.readRange(ee.firstChild, null)
      }
      findPointBefore(ee, Me) {
        for (let Pe of this.points) Pe.node == ee && ee.childNodes[Pe.offset] == Me && (Pe.pos = this.text.length)
      }
      findPointInside(ee, Me) {
        for (let Pe of this.points)(3 == ee.nodeType ? Pe.node == ee : ee.contains(Pe.node)) && (Pe.pos = this.text.length + (tP(ee, Pe.node, Pe.offset) ? Me : 0))
      }
    }

    function tP(ee, Me, Pe) {
      for (;;) {
        if (!Me || Pe < pe(Me)) return !1;
        if (Me == ee) return !0;
        Pe = He(Me) + 1, Me = Me.parentNode
      }
    }

    function eB(ee, Me) {
      let Pe;
      for (; ee != Me && ee; ee = ee.nextSibling) {
        let Me = kP.get(ee);
        if (!(null === Me || void 0 === Me ? void 0 : Me.isWidget())) return !1;
        Me && (Pe || (Pe = [])).push(Me)
      }
      if (Pe)
        for (let Be of Pe) {
          let ee = Be.overrideDOMText;
          if (null === ee || void 0 === ee ? void 0 : ee.length) return !1
        }
      return !0
    }
    class MB {
      constructor(ee, Me) {
        this.node = ee, this.offset = Me, this.pos = -1
      }
    }
    class PB {
      constructor(ee, Me, Pe, fe) {
        this.typeOver = fe, this.bounds = null, this.text = "", this.domChanged = Me > -1;
        let {
          impreciseHead: Ee,
          impreciseAnchor: Ne
        } = ee.docView, Qe = ee.state.selection;
        if (ee.state.readOnly && Me > -1) this.newSel = null;
        else if (Me > -1 && (this.bounds = BB(ee.docView.tile, Me, Pe, 0))) {
          let Me = Ee || Ne ? [] : function(ee) {
              let Me = [];
              if (ee.root.activeElement != ee.contentDOM) return Me;
              let {
                anchorNode: Pe,
                anchorOffset: Be,
                focusNode: fe,
                focusOffset: Ee
              } = ee.observer.selectionRange;
              Pe && (Me.push(new MB(Pe, Be)), fe == Pe && Ee == Be || Me.push(new MB(fe, Ee)));
              return Me
            }(ee),
            Pe = new hP(Me, ee);
          Pe.readRange(this.bounds.startDOM, this.bounds.endDOM), this.text = Pe.text, this.newSel = function(ee, Me) {
            if (0 == ee.length) return null;
            let Pe = ee[0].pos,
              fe = 2 == ee.length ? ee[1].pos : Pe;
            return Pe > -1 && fe > -1 ? Be.k.single(Pe + Me, fe + Me) : null
          }(Me, this.bounds.from)
        } else {
          let Me = ee.observer.selectionRange,
            Pe = Ee && Ee.node == Me.focusNode && Ee.offset == Me.focusOffset || !We(ee.contentDOM, Me.focusNode) ? Qe.main.head : ee.docView.posFromDOM(Me.focusNode, Me.focusOffset),
            fe = Ne && Ne.node == Me.anchorNode && Ne.offset == Me.anchorOffset || !We(ee.contentDOM, Me.anchorNode) ? Qe.main.anchor : ee.docView.posFromDOM(Me.anchorNode, Me.anchorOffset),
            Fe = ee.viewport;
          if ((De.ios || De.chrome) && Qe.main.empty && Pe != fe && (Fe.from > 0 || Fe.to < ee.state.doc.length)) {
            let Me = Math.min(Pe, fe),
              Be = Math.max(Pe, fe),
              Ee = Fe.from - Me,
              Ne = Fe.to - Be;
            0 != Ee && 1 != Ee && 0 != Me || 0 != Ne && -1 != Ne && Be != ee.state.doc.length || (Pe = 0, fe = ee.state.doc.length)
          }
          if (ee.inputState.composing > -1 && Qe.OO.length > 1) this.newSel = Qe.replaceRange(Be.k.range(fe, Pe));
          else if (ee.lineWrapping && fe == Pe && (!Qe.main.empty || Qe.main.head != Pe) && ee.inputState.lastTouchTime > Date.now() - 100) {
            let Me = ee.coordsAtPos(Pe, -1),
              fe = 0;
            Me && (fe = ee.inputState.lastTouchY <= Me.bottom ? -1 : 1), this.newSel = Be.k.create([Be.k.cursor(Pe, fe)])
          } else this.newSel = Be.k.single(fe, Pe)
        }
      }
    }

    function BB(ee, Me, Pe, Be) {
      if (ee.isComposite()) {
        let fe = -1,
          Ee = -1,
          Ne = -1,
          Qe = -1;
        for (let Fe = 0, ge = Be, Ue = Be; Fe < ee.children.length; Fe++) {
          let Be = ee.children[Fe],
            Ke = ge + Be.length;
          if (ge < Me && Ke > Pe) return BB(Be, Me, Pe, ge);
          if (Ke >= Me && -1 == fe && (fe = Fe, Ee = ge), ge > Pe && Be.dom.parentNode == ee.dom) {
            Ne = Fe, Qe = Ue;
            break
          }
          Ue = Ke, ge = Ke + Be.breakAfter
        }
        return {
          from: Ee,
          to: Qe < 0 ? Be + ee.length : Qe,
          startDOM: (fe ? ee.children[fe - 1].dom.nextSibling : null) || ee.dom.firstChild,
          endDOM: Ne < ee.children.length && Ne >= 0 ? ee.children[Ne].dom : null
        }
      }
      return ee.isText() ? {
        from: Be,
        to: Be + ee.length,
        startDOM: ee.dom,
        endDOM: ee.dom.nextSibling
      } : null
    }

    function fB(ee, Me) {
      let Pe, {
          newSel: fe
        } = Me,
        {
          state: Ee
        } = ee,
        Ne = Ee.selection.main,
        Qe = ee.inputState.lastKeyTime > Date.now() - 100 ? ee.inputState.lastKeyCode : -1;
      if (Me.bounds) {
        let {
          from: ee,
          to: fe
        } = Me.bounds, Fe = Ne.from, ge = null;
        (8 === Qe || De.android && Me.text.length < fe - ee) && (Fe = Ne.to, ge = "end");
        let Ue, Ke, ke = Ee.doc.sliceString(ee, fe, sP);
        !Ne.empty && Ne.from >= ee && Ne.to <= fe && (Me.typeOver || ke != Me.text) && ke.slice(0, Ne.from - ee) == Me.text.slice(0, Ne.from - ee) && ke.slice(Ne.to - ee) == Me.text.slice(Ue = Me.text.length - (ke.length - (Ne.to - ee))) ? Pe = {
          from: Ne.from,
          to: Ne.to,
          insert: Be.K.of(Me.text.slice(Ne.from - ee, Ue).split(sP))
        } : (Ke = NB(ke, Me.text, Fe - ee, ge)) && (De.chrome && 13 == Qe && Ke.toB == Ke.from + 2 && Me.text.slice(Ke.from, Ke.toB) == sP + sP && Ke.toB--, Pe = {
          from: ee + Ke.from,
          to: ee + Ke.toA,
          insert: Be.K.of(Me.text.slice(Ke.from, Ke.toB).split(sP))
        })
      } else fe && (!ee.hasFocus && Ee.facet(zM) || QB(fe, Ne)) && (fe = null);
      if (!Pe && !fe) return !1;
      if ((De.mac || De.android) && Pe && Pe.from == Pe.to && Pe.from == Ne.head - 1 && /^\. ?$/.test(Pe.insert.toString()) && "off" == ee.contentDOM.getAttribute("autocorrect") ? (fe && 2 == Pe.insert.length && (fe = Be.k.single(fe.main.anchor - 1, fe.main.head - 1)), Pe = {
          from: Pe.from,
          to: Pe.to,
          insert: Be.K.of([Pe.insert.toString().replace(".", " ")])
        }) : Ee.doc.lineAt(Ne.from).to < Ne.to && ee.docView.lineHasWidget(Ne.to) && ee.inputState.insertingTextAt > Date.now() - 50 ? Pe = {
          from: Ne.from,
          to: Ne.to,
          insert: Ee.toText(ee.inputState.insertingText)
        } : De.chrome && Pe && Pe.from == Pe.to && Pe.from == Ne.head && "\n " == Pe.insert.toString() && ee.lineWrapping && (fe && (fe = Be.k.single(fe.main.anchor - 1, fe.main.head - 1)), Pe = {
          from: Ne.from,
          to: Ne.to,
          insert: Be.K.of([" "])
        }), Pe) return EB(ee, Pe, fe, Qe);
      if (fe && !QB(fe, Ne)) {
        let Me = !1,
          Pe = "select";
        return ee.inputState.lastSelectionTime > Date.now() - 50 && ("select" == ee.inputState.lastSelectionOrigin && (Me = !0), Pe = ee.inputState.lastSelectionOrigin, "select.pointer" == Pe && (fe = qP(Ee.facet(BP).map((Me => Me(ee))), fe))), ee.dispatch({
          selection: fe,
          scrollIntoView: Me,
          userEvent: Pe
        }), !0
      }
      return !1
    }

    function EB(ee, Me, Pe) {
      let fe = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : -1;
      if (De.ios && ee.inputState.flushIOSKey(Me)) return !0;
      let Ee = ee.state.selection.main;
      if (De.android && (Me.to == Ee.to && (Me.from == Ee.from || Me.from == Ee.from - 1 && " " == ee.state.sliceDoc(Me.from, Ee.from)) && 1 == Me.insert.length && 2 == Me.insert.lines && fM(ee.contentDOM, "Enter", 13) || (Me.from == Ee.from - 1 && Me.to == Ee.to && 0 == Me.insert.length || 8 == fe && Me.insert.length < Me.to - Me.from && Me.to > Ee.head) && fM(ee.contentDOM, "Backspace", 8) || Me.from == Ee.from && Me.to == Ee.to + 1 && 0 == Me.insert.length && fM(ee.contentDOM, "Delete", 46))) return !0;
      let Ne, Qe = Me.insert.toString();
      ee.inputState.composing >= 0 && ee.inputState.composing++;
      let Fe = () => Ne || (Ne = function(ee, Me, Pe) {
        let fe, Ee = ee.state,
          Ne = Ee.selection.main,
          Qe = -1;
        if (Me.from == Me.to && Me.from < Ne.from || Me.from > Ne.to) {
          let Pe = Me.from < Ne.from ? -1 : 1,
            Be = Pe < 0 ? Ne.from : Ne.to,
            fe = HP(Ee.facet(BP).map((Me => Me(ee))), Be, Pe);
          Me.from == fe && (Qe = fe)
        }
        if (Qe > -1) fe = {
          changes: Me,
          selection: Be.k.cursor(Me.from + Me.insert.length, -1)
        };
        else if (Me.from >= Ne.from && Me.to <= Ne.to && Me.to - Me.from >= (Ne.to - Ne.from) / 3 && (!Pe || Pe.main.empty && Pe.main.from == Me.from + Me.insert.length) && ee.inputState.composing < 0) {
          let Pe = Ne.from < Me.from ? Ee.sliceDoc(Ne.from, Me.from) : "",
            Be = Ne.to > Me.to ? Ee.sliceDoc(Me.to, Ne.to) : "";
          fe = Ee.replaceSelection(ee.state.toText(Pe + Me.insert.sliceString(0, void 0, ee.state.lineBreak) + Be))
        } else {
          let Qe = Ee.changes(Me),
            Fe = Pe && Pe.main.to <= Qe.newLength ? Pe.main : void 0;
          if (Ee.selection.OO.length > 1 && (ee.inputState.composing >= 0 || ee.inputState.compositionPendingChange) && Me.to <= Ne.to + 10 && Me.to >= Ne.to - 10) {
            let ge, Ue = ee.state.sliceDoc(Me.from, Me.to),
              Ke = Pe && LP(ee, Pe.main.head);
            if (Ke) {
              let ee = Me.insert.length - (Me.to - Me.from);
              ge = {
                from: Ke.from,
                to: Ke.to - ee
              }
            } else ge = ee.state.doc.lineAt(Ne.head);
            let ke = Ne.to - Me.to;
            fe = Ee.changeByRange((Pe => {
              if (Pe.from == Ne.from && Pe.to == Ne.to) return {
                changes: Qe,
                range: Fe || Pe.map(Qe)
              };
              let fe = Pe.to - ke,
                Ke = fe - Ue.length;
              if (ee.state.sliceDoc(Ke, fe) != Ue || fe >= ge.from && Ke <= ge.to) return {
                range: Pe
              };
              let ie = Ee.changes({
                  from: Ke,
                  to: fe,
                  insert: Me.insert
                }),
                de = Pe.to - Ne.to;
              return {
                changes: ie,
                range: Fe ? Be.k.range(Math.max(0, Fe.anchor + de), Math.max(0, Fe.head + de)) : Pe.map(ie)
              }
            }))
          } else fe = {
            changes: Qe,
            selection: Fe && Ee.selection.replaceRange(Fe)
          }
        }
        let Fe = "input.type";
        (ee.composing || ee.inputState.compositionPendingChange && ee.inputState.compositionEndedAt > Date.now() - 50) && (ee.inputState.compositionPendingChange = !1, Fe += ".compose", ee.inputState.compositionFirstChange && (Fe += ".start", ee.inputState.compositionFirstChange = !1));
        return Ee.update(fe, {
          userEvent: Fe,
          scrollIntoView: !0
        })
      }(ee, Me, Pe));
      return ee.state.facet(GM).some((Pe => Pe(ee, Me.from, Me.to, Qe, Fe))) || ee.dispatch(Fe()), !0
    }

    function NB(ee, Me, Pe, Be) {
      let fe = Math.min(ee.length, Me.length),
        Ee = 0;
      for (; Ee < fe && ee.charCodeAt(Ee) == Me.charCodeAt(Ee);) Ee++;
      if (Ee == fe && ee.length == Me.length) return null;
      let Ne = ee.length,
        Qe = Me.length;
      for (; Ne > 0 && Qe > 0 && ee.charCodeAt(Ne - 1) == Me.charCodeAt(Qe - 1);) Ne--, Qe--;
      if ("end" == Be) {
        Pe -= Ne + Math.max(0, Ee - Math.min(Ne, Qe)) - Ee
      }
      if (Ne < Ee && ee.length < Me.length) {
        Ee -= Pe <= Ee && Pe >= Ne ? Ee - Pe : 0, Qe = Ee + (Qe - Ne), Ne = Ee
      } else if (Qe < Ee) {
        Ee -= Pe <= Ee && Pe >= Qe ? Ee - Pe : 0, Ne = Ee + (Ne - Qe), Qe = Ee
      }
      return {
        from: Ee,
        toA: Ne,
        toB: Qe
      }
    }

    function QB(ee, Me) {
      return Me.head == ee.main.head && Me.anchor == ee.main.anchor
    }
    class FB {
      setSelectionOrigin(ee) {
        this.lastSelectionOrigin = ee, this.lastSelectionTime = Date.now()
      }
      constructor(ee) {
        this.view = ee, this.lastKeyCode = 0, this.lastKeyTime = 0, this.lastTouchTime = 0, this.lastTouchX = 0, this.lastTouchY = 0, this.lastFocusTime = 0, this.lastScrollTop = 0, this.lastScrollLeft = 0, this.lastWheelEvent = 0, this.pendingIOSKey = void 0, this.tabFocusMode = -1, this.lastSelectionOrigin = null, this.lastSelectionTime = 0, this.lastContextMenu = 0, this.scrollHandlers = [], this.handlers = Object.create(null), this.composing = -1, this.compositionFirstChange = null, this.compositionEndedAt = 0, this.compositionPendingKey = !1, this.compositionPendingChange = !1, this.insertingText = "", this.insertingTextAt = 0, this.mouseSelection = null, this.draggedContent = null, this.handleEvent = this.handleEvent.bind(this), this.notifiedFocused = ee.hasFocus, De.safari && ee.contentDOM.addEventListener("input", (() => null)), De.gecko && function(ee) {
          XB.has(ee) || (XB.add(ee), ee.addEventListener("copy", (() => {})), ee.addEventListener("cut", (() => {})))
        }(ee.contentDOM.ownerDocument)
      }
      handleEvent(ee) {
        (function(ee, Me) {
          if (!Me.bubbles) return !0;
          if (Me.defaultPrevented) return !1;
          for (let Pe, Be = Me.target; Be != ee.contentDOM; Be = Be.parentNode)
            if (!Be || 11 == Be.nodeType || (Pe = kP.get(Be)) && Pe.isWidget() && !Pe.isHidden && Pe.widget.ignoreEvent(Me)) return !1;
          return !0
        })(this.view, ee) && !this.ignoreDuringComposition(ee) && ("keydown" == ee.type && this.keydown(ee) || (0 != this.view.updateState ? Promise.resolve().then((() => this.runHandlers(ee.type, ee))) : this.runHandlers(ee.type, ee)))
      }
      runHandlers(ee, Me) {
        let Pe = this.handlers[ee];
        if (Pe) {
          for (let ee of Pe.observers) ee(this.view, Me);
          for (let ee of Pe.handlers) {
            if (Me.defaultPrevented) break;
            if (ee(this.view, Me)) {
              Me.preventDefault();
              break
            }
          }
        }
      }
      ensureHandlers(ee) {
        let Me = UB(ee),
          Pe = this.handlers,
          Be = this.view.contentDOM;
        for (let fe in Me)
          if ("scroll" != fe) {
            let ee = !Me[fe].handlers.length,
              Ee = Pe[fe];
            Ee && ee != !Ee.handlers.length && (Be.removeEventListener(fe, this.handleEvent), Ee = null), Ee || Be.addEventListener(fe, this.handleEvent, {
              passive: ee
            })
          } for (let fe in Pe) "scroll" == fe || Me[fe] || Be.removeEventListener(fe, this.handleEvent);
        this.handlers = Me
      }
      keydown(ee) {
        if (this.lastKeyCode = ee.keyCode, this.lastKeyTime = Date.now(), 9 == ee.keyCode && this.tabFocusMode > -1 && (!this.tabFocusMode || Date.now() <= this.tabFocusMode)) return !0;
        if (this.tabFocusMode > 0 && 27 != ee.keyCode && iB.indexOf(ee.keyCode) < 0 && (this.tabFocusMode = -1), De.android && De.chrome && !ee.synthetic && (13 == ee.keyCode || 8 == ee.keyCode)) return this.view.observer.delayAndroidKey(ee.key, ee.keyCode), !0;
        let Me;
        return !De.ios || ee.synthetic || ee.altKey || ee.metaKey || ee.shiftKey || !((Me = KB.find((Me => Me.keyCode == ee.keyCode))) && !ee.ctrlKey || kB.indexOf(ee.key) > -1 && ee.ctrlKey) ? (229 != ee.keyCode && this.view.observer.forceFlush(), !1) : (this.pendingIOSKey = Me || ee, setTimeout((() => this.flushIOSKey()), 250), !0)
      }
      flushIOSKey(ee) {
        let Me = this.pendingIOSKey;
        return !!Me && (!("Enter" == Me.key && ee && ee.from < ee.to && /^\S+$/.test(ee.insert.toString())) && (this.pendingIOSKey = void 0, fM(this.view.contentDOM, Me.key, Me.keyCode, Me instanceof KeyboardEvent ? Me : void 0)))
      }
      ignoreDuringComposition(ee) {
        return !(!/^key/.test(ee.type) || ee.synthetic) && (this.composing > 0 || !!(De.safari && !De.ios && this.compositionPendingKey && Date.now() - this.compositionEndedAt < 100) && (this.compositionPendingKey = !1, !0))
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

    function gB(ee, Me) {
      return (Pe, Be) => {
        try {
          return Me.call(ee, Be, Pe)
        } catch (fe) {
          qM(Pe.state, fe)
        }
      }
    }

    function UB(ee) {
      let Me = Object.create(null);

      function Pe(ee) {
        return Me[ee] || (Me[ee] = {
          observers: [],
          handlers: []
        })
      }
      for (let Be of ee) {
        let ee = Be.spec,
          Me = ee && ee.plugin.domEventHandlers,
          fe = ee && ee.plugin.domEventObservers;
        if (Me)
          for (let Ee in Me) {
            let ee = Me[Ee];
            ee && Pe(Ee).handlers.push(gB(Be.value, ee))
          }
        if (fe)
          for (let Ee in fe) {
            let ee = fe[Ee];
            ee && Pe(Ee).observers.push(gB(Be.value, ee))
          }
      }
      for (let Be in OB) Pe(Be).handlers.push(OB[Be]);
      for (let Be in RB) Pe(Be).observers.push(RB[Be]);
      return Me
    }
    const KB = [{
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
      kB = "dthko",
      iB = [16, 17, 18, 20, 91, 92, 224, 225];

    function dB(ee) {
      return .7 * Math.max(0, ee) + 8
    }
    class mB {
      constructor(ee, Me, Pe, fe) {
        this.view = ee, this.startEvent = Me, this.style = Pe, this.mustSelect = fe, this.scrollSpeed = {
          x: 0,
          y: 0
        }, this.scrolling = -1, this.lastEvent = Me, this.scrollParents = he(ee.contentDOM), this.atoms = ee.state.facet(BP).map((Me => Me(ee)));
        let Ee = ee.contentDOM.ownerDocument;
        Ee.addEventListener("mousemove", this.move = this.move.bind(this)), Ee.addEventListener("mouseup", this.up = this.up.bind(this)), this.extend = Me.shiftKey, this.multiple = ee.state.facet(Be.o.allowMultipleSelections) && function(ee, Me) {
          let Pe = ee.state.facet(oM);
          return Pe.length ? Pe[0](Me) : De.mac ? Me.metaKey : Me.ctrlKey
        }(ee, Me), this.dragging = !(! function(ee, Me) {
          let {
            main: Pe
          } = ee.state.selection;
          if (Pe.empty) return !1;
          let Be = Ce(ee.root);
          if (!Be || 0 == Be.rangeCount) return !0;
          let fe = Be.getRangeAt(0).getClientRects();
          for (let Ee = 0; Ee < fe.length; Ee++) {
            let ee = fe[Ee];
            if (ee.left <= Me.clientX && ee.right >= Me.clientX && ee.top <= Me.clientY && ee.bottom >= Me.clientY) return !0
          }
          return !1
        }(ee, Me) || 1 != nB(Me)) && null
      }
      start(ee) {
        !1 === this.dragging && this.select(ee)
      }
      move(ee) {
        if (0 == ee.buttons) return this.destroy();
        if (this.dragging || null == this.dragging && (Me = this.startEvent, Pe = ee, Math.max(Math.abs(Me.clientX - Pe.clientX), Math.abs(Me.clientY - Pe.clientY)) < 10)) return;
        var Me, Pe;
        this.select(this.lastEvent = ee);
        let Be = 0,
          fe = 0,
          Ee = 0,
          Ne = 0,
          Qe = this.view.win.innerWidth,
          Fe = this.view.win.innerHeight;
        this.scrollParents.x && ({
          left: Ee,
          right: Qe
        } = this.scrollParents.x.getBoundingClientRect()), this.scrollParents.y && ({
          top: Ne,
          bottom: Fe
        } = this.scrollParents.y.getBoundingClientRect());
        let ge = QP(this.view);
        ee.clientX - ge.left <= Ee + 6 ? Be = -dB(Ee - ee.clientX) : ee.clientX + ge.right >= Qe - 6 && (Be = dB(ee.clientX - Qe)), ee.clientY - ge.top <= Ne + 6 ? fe = -dB(Ne - ee.clientY) : ee.clientY + ge.bottom >= Fe - 6 && (fe = dB(ee.clientY - Fe)), this.setScrollSpeed(Be, fe)
      }
      up(ee) {
        null == this.dragging && this.select(this.lastEvent), this.dragging || ee.preventDefault(), this.destroy()
      }
      destroy() {
        this.setScrollSpeed(0, 0);
        let ee = this.view.contentDOM.ownerDocument;
        ee.removeEventListener("mousemove", this.move), ee.removeEventListener("mouseup", this.up), this.view.inputState.mouseSelection = this.view.inputState.draggedContent = null
      }
      setScrollSpeed(ee, Me) {
        this.scrollSpeed = {
          x: ee,
          y: Me
        }, ee || Me ? this.scrolling < 0 && (this.scrolling = setInterval((() => this.scroll()), 50)) : this.scrolling > -1 && (clearInterval(this.scrolling), this.scrolling = -1)
      }
      scroll() {
        let {
          x: ee,
          y: Me
        } = this.scrollSpeed;
        ee && this.scrollParents.x && (this.scrollParents.x.scrollLeft += ee, ee = 0), Me && this.scrollParents.y && (this.scrollParents.y.scrollTop += Me, Me = 0), (ee || Me) && this.view.win.scrollBy(ee, Me), !1 === this.dragging && this.select(this.lastEvent)
      }
      select(ee) {
        let {
          view: Me
        } = this, Pe = qP(this.atoms, this.style.get(ee, this.extend, this.multiple));
        !this.mustSelect && Pe.eq(Me.state.selection, !1 === this.dragging) || this.view.dispatch({
          selection: Pe,
          userEvent: "select.pointer"
        }), this.mustSelect = !1
      }
      update(ee) {
        ee.transactions.some((ee => ee.isUserEvent("input.type"))) ? this.destroy() : this.style.update(ee) && setTimeout((() => this.select(this.lastEvent)), 20)
      }
    }
    const OB = Object.create(null),
      RB = Object.create(null),
      uB = De.ie && De.ie_version < 15 || De.ios && De.webkit_version < 604;

    function ZB(ee, Me, Pe) {
      for (let Be of ee.facet(Me)) Pe = Be(Pe, ee);
      return Pe
    }

    function SB(ee, Me) {
      Me = ZB(ee.state, yM, Me);
      let Pe, {
          state: fe
        } = ee,
        Ee = 1,
        Ne = fe.toText(Me),
        Qe = Ne.lines == fe.selection.OO.length;
      if (null != aB && fe.selection.OO.every((ee => ee.empty)) && aB == Ne.toString()) {
        let ee = -1;
        Pe = fe.changeByRange((Pe => {
          let Fe = fe.doc.lineAt(Pe.from);
          if (Fe.from == ee) return {
            range: Pe
          };
          ee = Fe.from;
          let ge = fe.toText((Qe ? Ne.line(Ee++).text : Me) + fe.lineBreak);
          return {
            changes: {
              from: Fe.from,
              insert: ge
            },
            range: Be.k.cursor(Pe.from + ge.length)
          }
        }))
      } else Pe = Qe ? fe.changeByRange((ee => {
        let Me = Ne.line(Ee++);
        return {
          changes: {
            from: ee.from,
            to: ee.to,
            insert: Me.text
          },
          range: Be.k.cursor(ee.from + Me.length)
        }
      })) : fe.replaceSelection(Ne);
      ee.dispatch(Pe, {
        userEvent: "input.paste",
        scrollIntoView: !0
      })
    }

    function rB(ee, Me, Pe, fe) {
      if (1 == fe) return Be.k.cursor(Me, Pe);
      if (2 == fe) return function(ee, Me) {
        let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          fe = ee.charCategorizer(Me),
          Ee = ee.doc.lineAt(Me),
          Ne = Me - Ee.from;
        if (0 == Ee.length) return Be.k.cursor(Me);
        0 == Ne ? Pe = 1 : Ne == Ee.length && (Pe = -1);
        let Qe = Ne,
          Fe = Ne;
        Pe < 0 ? Qe = (0, Be.bb)(Ee.text, Ne, !1) : Fe = (0, Be.bb)(Ee.text, Ne);
        let ge = fe(Ee.text.slice(Qe, Fe));
        for (; Qe > 0;) {
          let ee = (0, Be.bb)(Ee.text, Qe, !1);
          if (fe(Ee.text.slice(ee, Qe)) != ge) break;
          Qe = ee
        }
        for (; Fe < Ee.length;) {
          let ee = (0, Be.bb)(Ee.text, Fe);
          if (fe(Ee.text.slice(Fe, ee)) != ge) break;
          Fe = ee
        }
        return Be.k.range(Qe + Ee.from, Fe + Ee.from)
      }(ee.state, Me, Pe);
      {
        let fe = ee.docView.lineAt(Me, Pe),
          Ee = ee.state.doc.lineAt(fe ? fe.posAtEnd : Me),
          Ne = fe ? fe.posAtStart : Ee.from,
          Qe = fe ? fe.posAtEnd : Ee.to;
        return Qe < ee.state.doc.length && Qe == Ee.to && Qe++, Be.k.range(Ne, Qe)
      }
    }
    RB.scroll = ee => {
      ee.inputState.lastScrollTop = ee.scrollDOM.scrollTop, ee.inputState.lastScrollLeft = ee.scrollDOM.scrollLeft
    }, RB.wheel = RB.mousewheel = ee => {
      ee.inputState.lastWheelEvent = Date.now()
    }, OB.keydown = (ee, Me) => (ee.inputState.setSelectionOrigin("select"), 27 == Me.keyCode && 0 != ee.inputState.tabFocusMode && (ee.inputState.tabFocusMode = Date.now() + 2e3), !1), RB.touchstart = (ee, Me) => {
      let Pe = ee.inputState,
        Be = Me.targetTouches[0];
      Pe.lastTouchTime = Date.now(), Be && (Pe.lastTouchX = Be.clientX, Pe.lastTouchY = Be.clientY), Pe.setSelectionOrigin("select.pointer")
    }, RB.touchmove = ee => {
      ee.inputState.setSelectionOrigin("select.pointer")
    }, OB.mousedown = (ee, Me) => {
      if (ee.observer.flush(), ee.inputState.lastTouchTime > Date.now() - 2e3) return !1;
      let Pe = null;
      for (let Be of ee.state.facet(JM))
        if (Pe = Be(ee, Me), Pe) break;
      if (Pe || 0 != Me.button || (Pe = function(ee, Me) {
          let Pe = ee.posAndSideAtCoords({
              x: Me.clientX,
              y: Me.clientY
            }, !1),
            fe = nB(Me),
            Ee = ee.state.selection;
          return {
            update(ee) {
              ee.docChanged && (Pe.pos = ee.changes.mapPos(Pe.pos), Ee = Ee.map(ee.changes))
            },
            get(Me, Ne, Qe) {
              let Fe, ge = ee.posAndSideAtCoords({
                  x: Me.clientX,
                  y: Me.clientY
                }, !1),
                Ue = rB(ee, ge.pos, ge.assoc, fe);
              if (Pe.pos != ge.pos && !Ne) {
                let Me = rB(ee, Pe.pos, Pe.assoc, fe),
                  Ee = Math.min(Me.from, Ue.from),
                  Ne = Math.max(Me.to, Ue.to);
                Ue = Ee < Ue.from ? Be.k.range(Ee, Ne, Ue.assoc) : Be.k.range(Ne, Ee, Ue.assoc)
              }
              return Ne ? Ee.replaceRange(Ee.main.extend(Ue.from, Ue.to, Ue.assoc)) : Qe && 1 == fe && Ee.OO.length > 1 && (Fe = function(ee, Me) {
                for (let Pe = 0; Pe < ee.OO.length; Pe++) {
                  let {
                    from: fe,
                    to: Ee
                  } = ee.OO[Pe];
                  if (fe <= Me && Ee >= Me) return Be.k.create(ee.OO.slice(0, Pe).concat(ee.OO.slice(Pe + 1)), ee.mainIndex == Pe ? 0 : ee.mainIndex - (ee.mainIndex > Pe ? 1 : 0))
                }
                return null
              }(Ee, ge.pos)) ? Fe : Qe ? Ee.addRange(Ue) : Be.k.create([Ue])
            }
          }
        }(ee, Me)), Pe) {
        let Be = !ee.hasFocus;
        ee.inputState.startMouseSelection(new mB(ee, Me, Pe, Be)), Be && ee.observer.ignore((() => {
          PM(ee.contentDOM);
          let Me = ee.root.activeElement;
          Me && !Me.contains(ee.contentDOM) && Me.blur()
        }));
        let fe = ee.inputState.mouseSelection;
        if (fe) return fe.start(Me), !1 === fe.dragging
      } else ee.inputState.setSelectionOrigin("select.pointer");
      return !1
    };
    const IB = De.ie && De.ie_version <= 11;
    let DB = null,
      bB = 0,
      vB = 0;

    function nB(ee) {
      if (!IB) return ee.detail;
      let Me = DB,
        Pe = vB;
      return DB = ee, vB = Date.now(), bB = !Me || Pe > Date.now() - 400 && Math.abs(Me.clientX - ee.clientX) < 2 && Math.abs(Me.clientY - ee.clientY) < 2 ? (bB + 1) % 3 : 1
    }

    function AB(ee, Me, Pe, Be) {
      if (!(Pe = ZB(ee.state, yM, Pe))) return;
      let fe = ee.posAtCoords({
          x: Me.clientX,
          y: Me.clientY
        }, !1),
        {
          draggedContent: Ee
        } = ee.inputState,
        Ne = Be && Ee && function(ee, Me) {
          let Pe = ee.state.facet(wM);
          return Pe.length ? Pe[0](Me) : De.mac ? !Me.altKey : !Me.ctrlKey
        }(ee, Me) ? {
          from: Ee.from,
          to: Ee.to
        } : null,
        Qe = {
          from: fe,
          insert: Pe
        },
        Fe = ee.state.changes(Ne ? [Ne, Qe] : Qe);
      ee.focus(), ee.dispatch({
        changes: Fe,
        selection: {
          anchor: Fe.mapPos(fe, -1),
          head: Fe.mapPos(fe, 1)
        },
        userEvent: Ne ? "move.drop" : "input.drop"
      }), ee.inputState.draggedContent = null
    }
    OB.dragstart = (ee, Me) => {
      let {
        selection: {
          main: Pe
        }
      } = ee.state;
      if (Me.target.draggable) {
        let fe = ee.docView.tile.nearest(Me.target);
        if (fe && fe.isWidget()) {
          let ee = fe.posAtStart,
            Me = ee + fe.length;
          (ee >= Pe.to || Me <= Pe.from) && (Pe = Be.k.range(ee, Me))
        }
      }
      let {
        inputState: fe
      } = ee;
      return fe.mouseSelection && (fe.mouseSelection.dragging = !0), fe.draggedContent = Pe, Me.dataTransfer && (Me.dataTransfer.setData("Text", ZB(ee.state, LM, ee.state.sliceDoc(Pe.from, Pe.to))), Me.dataTransfer.effectAllowed = "copyMove"), !1
    }, OB.dragend = ee => (ee.inputState.draggedContent = null, !1), OB.drop = (ee, Me) => {
      if (!Me.dataTransfer) return !1;
      if (ee.state.readOnly) return !0;
      let Pe = Me.dataTransfer.files;
      if (Pe && Pe.length) {
        let Be = Array(Pe.length),
          fe = 0,
          Ee = () => {
            ++fe == Pe.length && AB(ee, Me, Be.filter((ee => null != ee)).join(ee.state.lineBreak), !1)
          };
        for (let ee = 0; ee < Pe.length; ee++) {
          let Me = new FileReader;
          Me.onerror = Ee, Me.onload = () => {
            /[\x00-\x08\x0e-\x1f]{2}/.test(Me.result) || (Be[ee] = Me.result), Ee()
          }, Me.readAsText(Pe[ee])
        }
        return !0
      } {
        let Pe = Me.dataTransfer.getData("Text");
        if (Pe) return AB(ee, Me, Pe, !0), !0
      }
      return !1
    }, OB.paste = (ee, Me) => {
      if (ee.state.readOnly) return !0;
      ee.observer.flush();
      let Pe = uB ? null : Me.clipboardData;
      return Pe ? (SB(ee, Pe.getData("text/plain") || Pe.getData("text/uri-list")), !0) : (function(ee) {
        let Me = ee.dom.parentNode;
        if (!Me) return;
        let Pe = Me.appendChild(document.createElement("textarea"));
        Pe.style.cssText = "position: fixed; left: -10000px; top: 10px", Pe.focus(), setTimeout((() => {
          ee.focus(), Pe.remove(), SB(ee, Pe.value)
        }), 50)
      }(ee), !1)
    };
    let aB = null;
    OB.copy = OB.cut = (ee, Me) => {
      if (!Ye(ee.contentDOM, ee.observer.selectionRange)) return !1;
      let {
        text: Pe,
        OO: Be,
        linewise: fe
      } = function(ee) {
        let Me = [],
          Pe = [],
          Be = !1;
        for (let fe of ee.selection.OO) fe.empty || (Me.push(ee.sliceDoc(fe.from, fe.to)), Pe.push(fe));
        if (!Me.length) {
          let fe = -1;
          for (let {
              from: Be
            }
            of ee.selection.OO) {
            let Ee = ee.doc.lineAt(Be);
            Ee.number > fe && (Me.push(Ee.text), Pe.push({
              from: Ee.from,
              to: Math.min(ee.doc.length, Ee.to + 1)
            })), fe = Ee.number
          }
          Be = !0
        }
        return {
          text: ZB(ee, LM, Me.join(ee.lineBreak)),
          OO: Pe,
          linewise: Be
        }
      }(ee.state);
      if (!Pe && !fe) return !1;
      aB = fe ? Pe : null, "cut" != Me.type || ee.state.readOnly || ee.dispatch({
        changes: Be,
        scrollIntoView: !0,
        userEvent: "delete.cut"
      });
      let Ee = uB ? null : Me.clipboardData;
      return Ee ? (Ee.clearData(), Ee.setData("text/plain", Pe), !0) : (function(ee, Me) {
        let Pe = ee.dom.parentNode;
        if (!Pe) return;
        let Be = Pe.appendChild(document.createElement("textarea"));
        Be.style.cssText = "position: fixed; left: -10000px; top: 10px", Be.value = Me, Be.focus(), Be.selectionEnd = Me.length, Be.selectionStart = 0, setTimeout((() => {
          Be.remove(), ee.focus()
        }), 50)
      }(ee, Pe), !1)
    };
    const oB = Be.e.define();

    function wB(ee, Me) {
      let Pe = [];
      for (let Be of ee.facet(VM)) {
        let fe = Be(ee, Me);
        fe && Pe.push(fe)
      }
      return Pe.length ? ee.update({
        effects: Pe,
        annotations: oB.of(!0)
      }) : null
    }

    function JB(ee) {
      setTimeout((() => {
        let Me = ee.hasFocus;
        if (Me != ee.inputState.notifiedFocused) {
          let Pe = wB(ee.state, Me);
          Pe ? ee.dispatch(Pe) : ee.update([])
        }
      }), 10)
    }
    RB.focus = ee => {
      ee.inputState.lastFocusTime = Date.now(), ee.scrollDOM.scrollTop || !ee.inputState.lastScrollTop && !ee.inputState.lastScrollLeft || (ee.scrollDOM.scrollTop = ee.inputState.lastScrollTop, ee.scrollDOM.scrollLeft = ee.inputState.lastScrollLeft), JB(ee)
    }, RB.blur = ee => {
      ee.observer.clearSelectionRange(), JB(ee)
    }, RB.compositionstart = RB.compositionupdate = ee => {
      ee.observer.editContext || (null == ee.inputState.compositionFirstChange && (ee.inputState.compositionFirstChange = !0), ee.inputState.composing < 0 && (ee.inputState.composing = 0))
    }, RB.compositionend = ee => {
      ee.observer.editContext || (ee.inputState.composing = -1, ee.inputState.compositionEndedAt = Date.now(), ee.inputState.compositionPendingKey = !0, ee.inputState.compositionPendingChange = ee.observer.pendingRecords().length > 0, ee.inputState.compositionFirstChange = null, De.chrome && De.android ? ee.observer.flushSoon() : ee.inputState.compositionPendingChange ? Promise.resolve().then((() => ee.observer.flush())) : setTimeout((() => {
        ee.inputState.composing < 0 && ee.docView.hasComposition && ee.update([])
      }), 50))
    }, RB.contextmenu = ee => {
      ee.inputState.lastContextMenu = Date.now()
    }, OB.beforeinput = (ee, Me) => {
      var Pe, Be;
      if ("insertText" != Me.inputType && "insertCompositionText" != Me.inputType || (ee.inputState.insertingText = Me.data, ee.inputState.insertingTextAt = Date.now()), "insertReplacementText" == Me.inputType && ee.observer.editContext) {
        let Be = null === (Pe = Me.dataTransfer) || void 0 === Pe ? void 0 : Pe.getData("text/plain"),
          fe = Me.getTargetRanges();
        if (Be && fe.length) {
          let Me = fe[0],
            Pe = ee.posAtDOM(Me.startContainer, Me.startOffset),
            Ee = ee.posAtDOM(Me.endContainer, Me.endOffset);
          return EB(ee, {
            from: Pe,
            to: Ee,
            insert: ee.state.toText(Be)
          }, null), !0
        }
      }
      let fe;
      if (De.chrome && De.android && (fe = KB.find((ee => ee.inputType == Me.inputType))) && (ee.observer.delayAndroidKey(fe.key, fe.keyCode), "Backspace" == fe.key || "Delete" == fe.key)) {
        let Me = (null === (Be = window.visualViewport) || void 0 === Be ? void 0 : Be.height) || 0;
        setTimeout((() => {
          var Pe;
          ((null === (Pe = window.visualViewport) || void 0 === Pe ? void 0 : Pe.height) || 0) > Me + 10 && ee.hasFocus && (ee.contentDOM.blur(), ee.focus())
        }), 100)
      }
      return De.ios && "deleteContentForward" == Me.inputType && ee.observer.flushSoon(), De.safari && "insertText" == Me.inputType && ee.inputState.composing >= 0 && setTimeout((() => RB.compositionend(ee, Me)), 20), !1
    };
    const XB = new Set;
    const lB = ["pre-wrap", "normal", "pre-line", "break-spaces"];
    let GB = !1;

    function VB() {
      GB = !1
    }
    class yB {
      constructor(ee) {
        this.lineWrapping = ee, this.doc = Be.K.empty, this.heightSamples = {}, this.lineHeight = 14, this.charWidth = 7, this.textHeight = 14, this.lineLength = 30
      }
      heightForGap(ee, Me) {
        let Pe = this.doc.lineAt(Me).number - this.doc.lineAt(ee).number + 1;
        return this.lineWrapping && (Pe += Math.max(0, Math.ceil((Me - ee - Pe * this.lineLength * .5) / this.lineLength))), this.lineHeight * Pe
      }
      heightForLine(ee) {
        if (!this.lineWrapping) return this.lineHeight;
        return (1 + Math.max(0, Math.ceil((ee - this.lineLength) / Math.max(1, this.lineLength - 5)))) * this.lineHeight
      }
      setDoc(ee) {
        return this.doc = ee, this
      }
      mustRefreshForWrapping(ee) {
        return lB.indexOf(ee) > -1 != this.lineWrapping
      }
      mustRefreshForHeights(ee) {
        let Me = !1;
        for (let Pe = 0; Pe < ee.length; Pe++) {
          let Be = ee[Pe];
          Be < 0 ? Pe++ : this.heightSamples[Math.floor(10 * Be)] || (Me = !0, this.heightSamples[Math.floor(10 * Be)] = !0)
        }
        return Me
      }
      refresh(ee, Me, Pe, Be, fe, Ee) {
        let Ne = lB.indexOf(ee) > -1,
          Qe = Math.abs(Me - this.lineHeight) > .3 || this.lineWrapping != Ne || Math.abs(Pe - this.charWidth) > .1;
        if (this.lineWrapping = Ne, this.lineHeight = Me, this.charWidth = Pe, this.textHeight = Be, this.lineLength = fe, Qe) {
          this.heightSamples = {};
          for (let ee = 0; ee < Ee.length; ee++) {
            let Me = Ee[ee];
            Me < 0 ? ee++ : this.heightSamples[Math.floor(10 * Me)] = !0
          }
        }
        return Qe
      }
    }
    class LB {
      constructor(ee, Me) {
        this.from = ee, this.heights = Me, this.index = 0
      }
      get more() {
        return this.index < this.heights.length
      }
    }
    class CB {
      constructor(ee, Me, Pe, Be, fe) {
        this.from = ee, this.length = Me, this.top = Pe, this.height = Be, this._content = fe
      }
      get type() {
        return "number" == typeof this._content ? we.Text : Array.isArray(this._content) ? this._content : this._content.type
      }
      get to() {
        return this.from + this.length
      }
      get bottom() {
        return this.top + this.height
      }
      get widget() {
        return this._content instanceof Ge ? this._content.widget : null
      }
      get widgetLineBreaks() {
        return "number" == typeof this._content ? this._content : 0
      }
      join(ee) {
        let Me = (Array.isArray(this._content) ? this._content : [this]).concat(Array.isArray(ee._content) ? ee._content : [ee]);
        return new CB(this.from, this.length + ee.length, this.top, this.height + ee.height, Me)
      }
    }
    var WB = function(ee) {
      return ee[ee.ByPos = 0] = "ByPos", ee[ee.ByHeight = 1] = "ByHeight", ee[ee.ByPosNoHeight = 2] = "ByPosNoHeight", ee
    }(WB || (WB = {}));
    const YB = .001;
    class TB {
      constructor(ee, Me) {
        let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2;
        this.length = ee, this.height = Me, this.flags = Pe
      }
      get outdated() {
        return (2 & this.flags) > 0
      }
      set outdated(ee) {
        this.flags = (ee ? 2 : 0) | -3 & this.flags
      }
      setHeight(ee) {
        this.height != ee && (Math.abs(this.height - ee) > YB && (GB = !0), this.height = ee)
      }
      replace(ee, Me, Pe) {
        return TB.of(Pe)
      }
      decomposeLeft(ee, Me) {
        Me.push(this)
      }
      decomposeRight(ee, Me) {
        Me.push(this)
      }
      applyChanges(ee, Me, Pe, Be) {
        let fe = this,
          Ee = Pe.doc;
        for (let Ne = Be.length - 1; Ne >= 0; Ne--) {
          let {
            fromA: Qe,
            toA: Fe,
            fromB: ge,
            toB: Ue
          } = Be[Ne], Ke = fe.lineAt(Qe, WB.ByPosNoHeight, Pe.setDoc(Me), 0, 0), ke = Ke.to >= Fe ? Ke : fe.lineAt(Fe, WB.ByPosNoHeight, Pe, 0, 0);
          for (Ue += ke.to - Fe, Fe = ke.to; Ne > 0 && Ke.from <= Be[Ne - 1].toA;) Qe = Be[Ne - 1].fromA, ge = Be[Ne - 1].fromB, Ne--, Qe < Ke.from && (Ke = fe.lineAt(Qe, WB.ByPosNoHeight, Pe, 0, 0));
          ge += Ke.from - Qe, Qe = Ke.from;
          let ie = sB.build(Pe.setDoc(Ee), ee, ge, Ue);
          fe = xB(fe, fe.replace(Qe, Fe, ie))
        }
        return fe.updateHeight(Pe, 0)
      }
      static empty() {
        return new zB(0, 0, 0)
      }
      static of (ee) {
        if (1 == ee.length) return ee[0];
        let Me = 0,
          Pe = ee.length,
          Be = 0,
          fe = 0;
        for (;;)
          if (Me == Pe)
            if (Be > 2 * fe) {
              let fe = ee[Me - 1];
              fe.break ? ee.splice(--Me, 1, fe.left, null, fe.right) : ee.splice(--Me, 1, fe.left, fe.right), Pe += 1 + fe.break, Be -= fe.size
            } else {
              if (!(fe > 2 * Be)) break;
              {
                let Me = ee[Pe];
                Me.break ? ee.splice(Pe, 1, Me.left, null, Me.right) : ee.splice(Pe, 1, Me.left, Me.right), Pe += 2 + Me.break, fe -= Me.size
              }
            }
        else if (Be < fe) {
          let Pe = ee[Me++];
          Pe && (Be += Pe.size)
        } else {
          let Me = ee[--Pe];
          Me && (fe += Me.size)
        }
        let Ee = 0;
        return null == ee[Me - 1] ? (Ee = 1, Me--) : null == ee[Me] && (Ee = 1, Pe++), new cB(TB.of(ee.slice(0, Me)), Ee, TB.of(ee.slice(Pe)))
      }
    }

    function xB(ee, Me) {
      return ee == Me ? ee : (ee.constructor != Me.constructor && (GB = !0), Me)
    }
    TB.prototype.size = 1;
    const HB = Je.replace({});
    class qB extends TB {
      constructor(ee, Me, Pe) {
        super(ee, Me), this.deco = Pe, this.spaceAbove = 0
      }
      mainBlock(ee, Me) {
        return new CB(Me, this.length, ee + this.spaceAbove, this.height - this.spaceAbove, this.deco || 0)
      }
      blockAt(ee, Me, Pe, Be) {
        return this.spaceAbove && ee < Pe + this.spaceAbove ? new CB(Be, 0, Pe, this.spaceAbove, HB) : this.mainBlock(Pe, Be)
      }
      lineAt(ee, Me, Pe, Be, fe) {
        let Ee = this.mainBlock(Be, fe);
        return this.spaceAbove ? this.blockAt(0, Pe, Be, fe).join(Ee) : Ee
      }
      forEachLine(ee, Me, Pe, Be, fe, Ee) {
        ee <= fe + this.length && Me >= fe && Ee(this.lineAt(0, WB.ByPos, Pe, Be, fe))
      }
      setMeasuredHeight(ee) {
        let Me = ee.heights[ee.index++];
        Me < 0 ? (this.spaceAbove = -Me, Me = ee.heights[ee.index++]) : this.spaceAbove = 0, this.setHeight(Me)
      }
      updateHeight(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Pe = arguments.length > 3 ? arguments[3] : void 0;
        return Pe && Pe.from <= Me && Pe.more && this.setMeasuredHeight(Pe), this.outdated = !1, this
      }
      toString() {
        return `block(${this.length})`
      }
    }
    class zB extends qB {
      constructor(ee, Me, Pe) {
        super(ee, Me, null), this.collapsed = 0, this.widgetHeight = 0, this.breaks = 0, this.spaceAbove = Pe
      }
      mainBlock(ee, Me) {
        return new CB(Me, this.length, ee + this.spaceAbove, this.height - this.spaceAbove, this.breaks)
      }
      replace(ee, Me, Pe) {
        let Be = Pe[0];
        return 1 == Pe.length && (Be instanceof zB || Be instanceof pB && 4 & Be.flags) && Math.abs(this.length - Be.length) < 10 ? (Be instanceof pB ? Be = new zB(Be.length, this.height, this.spaceAbove) : Be.height = this.height, this.outdated || (Be.outdated = !1), Be) : TB.of(Pe)
      }
      updateHeight(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Pe = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          Be = arguments.length > 3 ? arguments[3] : void 0;
        return Be && Be.from <= Me && Be.more ? this.setMeasuredHeight(Be) : (Pe || this.outdated) && (this.spaceAbove = 0, this.setHeight(Math.max(this.widgetHeight, ee.heightForLine(this.length - this.collapsed)) + this.breaks * ee.lineHeight)), this.outdated = !1, this
      }
      toString() {
        return `line(${this.length}${this.collapsed?-this.collapsed:""}${this.widgetHeight?":"+this.widgetHeight:""})`
      }
    }
    class pB extends TB {
      constructor(ee) {
        super(ee, 0)
      }
      heightMetrics(ee, Me) {
        let Pe, Be = ee.doc.lineAt(Me).number,
          fe = ee.doc.lineAt(Me + this.length).number,
          Ee = fe - Be + 1,
          Ne = 0;
        if (ee.lineWrapping) {
          let Me = Math.min(this.height, ee.lineHeight * Ee);
          Pe = Me / Ee, this.length > Ee + 1 && (Ne = (this.height - Me) / (this.length - Ee - 1))
        } else Pe = this.height / Ee;
        return {
          firstLine: Be,
          lastLine: fe,
          perLine: Pe,
          perChar: Ne
        }
      }
      blockAt(ee, Me, Pe, Be) {
        let {
          firstLine: fe,
          lastLine: Ee,
          perLine: Ne,
          perChar: Qe
        } = this.heightMetrics(Me, Be);
        if (Me.lineWrapping) {
          let fe = Be + (ee < Me.lineHeight ? 0 : Math.round(Math.max(0, Math.min(1, (ee - Pe) / this.height)) * this.length)),
            Ee = Me.doc.lineAt(fe),
            Fe = Ne + Ee.length * Qe,
            ge = Math.max(Pe, ee - Fe / 2);
          return new CB(Ee.from, Ee.length, ge, Fe, 0)
        } {
          let Be = Math.max(0, Math.min(Ee - fe, Math.floor((ee - Pe) / Ne))),
            {
              from: Qe,
              length: Fe
            } = Me.doc.line(fe + Be);
          return new CB(Qe, Fe, Pe + Ne * Be, Ne, 0)
        }
      }
      lineAt(ee, Me, Pe, Be, fe) {
        if (Me == WB.ByHeight) return this.blockAt(ee, Pe, Be, fe);
        if (Me == WB.ByPosNoHeight) {
          let {
            from: Me,
            to: Be
          } = Pe.doc.lineAt(ee);
          return new CB(Me, Be - Me, 0, 0, 0)
        }
        let {
          firstLine: Ee,
          perLine: Ne,
          perChar: Qe
        } = this.heightMetrics(Pe, fe), Fe = Pe.doc.lineAt(ee), ge = Ne + Fe.length * Qe, Ue = Fe.number - Ee, Ke = Be + Ne * Ue + Qe * (Fe.from - fe - Ue);
        return new CB(Fe.from, Fe.length, Math.max(Be, Math.min(Ke, Be + this.height - ge)), ge, 0)
      }
      forEachLine(ee, Me, Pe, Be, fe, Ee) {
        ee = Math.max(ee, fe), Me = Math.min(Me, fe + this.length);
        let {
          firstLine: Ne,
          perLine: Qe,
          perChar: Fe
        } = this.heightMetrics(Pe, fe);
        for (let ge = ee, Ue = Be; ge <= Me;) {
          let Me = Pe.doc.lineAt(ge);
          if (ge == ee) {
            let Pe = Me.number - Ne;
            Ue += Qe * Pe + Fe * (ee - fe - Pe)
          }
          let Be = Qe + Fe * Me.length;
          Ee(new CB(Me.from, Me.length, Ue, Be, 0)), Ue += Be, ge = Me.to + 1
        }
      }
      replace(ee, Me, Pe) {
        let Be = this.length - Me;
        if (Be > 0) {
          let ee = Pe[Pe.length - 1];
          ee instanceof pB ? Pe[Pe.length - 1] = new pB(ee.length + Be) : Pe.push(null, new pB(Be - 1))
        }
        if (ee > 0) {
          let Me = Pe[0];
          Me instanceof pB ? Pe[0] = new pB(ee + Me.length) : Pe.unshift(new pB(ee - 1), null)
        }
        return TB.of(Pe)
      }
      decomposeLeft(ee, Me) {
        Me.push(new pB(ee - 1), null)
      }
      decomposeRight(ee, Me) {
        Me.push(null, new pB(this.length - ee - 1))
      }
      updateHeight(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Pe = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          Be = arguments.length > 3 ? arguments[3] : void 0,
          fe = Me + this.length;
        if (Be && Be.from <= Me + this.length && Be.more) {
          let Pe = [],
            Ee = Math.max(Me, Be.from),
            Ne = -1;
          for (Be.from > Me && Pe.push(new pB(Be.from - Me - 1).updateHeight(ee, Me)); Ee <= fe && Be.more;) {
            let Me = ee.doc.lineAt(Ee).length;
            Pe.length && Pe.push(null);
            let fe = Be.heights[Be.index++],
              Qe = 0;
            fe < 0 && (Qe = -fe, fe = Be.heights[Be.index++]), -1 == Ne ? Ne = fe : Math.abs(fe - Ne) >= YB && (Ne = -2);
            let Fe = new zB(Me, fe, Qe);
            Fe.outdated = !1, Pe.push(Fe), Ee += Me + 1
          }
          Ee <= fe && Pe.push(null, new pB(fe - Ee).updateHeight(ee, Ee));
          let Qe = TB.of(Pe);
          return (Ne < 0 || Math.abs(Qe.height - this.height) >= YB || Math.abs(Ne - this.heightMetrics(ee, Me).perLine) >= YB) && (GB = !0), xB(this, Qe)
        }
        return (Pe || this.outdated) && (this.setHeight(ee.heightForGap(Me, Me + this.length)), this.outdated = !1), this
      }
      toString() {
        return `gap(${this.length})`
      }
    }
    class cB extends TB {
      constructor(ee, Me, Pe) {
        super(ee.length + Me + Pe.length, ee.height + Pe.height, Me | (ee.outdated || Pe.outdated ? 2 : 0)), this.left = ee, this.right = Pe, this.size = ee.size + Pe.size
      }
      get break() {
        return 1 & this.flags
      }
      blockAt(ee, Me, Pe, Be) {
        let fe = Pe + this.left.height;
        return ee < fe ? this.left.blockAt(ee, Me, Pe, Be) : this.right.blockAt(ee, Me, fe, Be + this.left.length + this.break)
      }
      lineAt(ee, Me, Pe, Be, fe) {
        let Ee = Be + this.left.height,
          Ne = fe + this.left.length + this.break,
          Qe = Me == WB.ByHeight ? ee < Ee : ee < Ne,
          Fe = Qe ? this.left.lineAt(ee, Me, Pe, Be, fe) : this.right.lineAt(ee, Me, Pe, Ee, Ne);
        if (this.break || (Qe ? Fe.to < Ne : Fe.from > Ne)) return Fe;
        let ge = Me == WB.ByPosNoHeight ? WB.ByPosNoHeight : WB.ByPos;
        return Qe ? Fe.join(this.right.lineAt(Ne, ge, Pe, Ee, Ne)) : this.left.lineAt(Ne, ge, Pe, Be, fe).join(Fe)
      }
      forEachLine(ee, Me, Pe, Be, fe, Ee) {
        let Ne = Be + this.left.height,
          Qe = fe + this.left.length + this.break;
        if (this.break) ee < Qe && this.left.forEachLine(ee, Me, Pe, Be, fe, Ee), Me >= Qe && this.right.forEachLine(ee, Me, Pe, Ne, Qe, Ee);
        else {
          let Fe = this.lineAt(Qe, WB.ByPos, Pe, Be, fe);
          ee < Fe.from && this.left.forEachLine(ee, Fe.from - 1, Pe, Be, fe, Ee), Fe.to >= ee && Fe.from <= Me && Ee(Fe), Me > Fe.to && this.right.forEachLine(Fe.to + 1, Me, Pe, Ne, Qe, Ee)
        }
      }
      replace(ee, Me, Pe) {
        let Be = this.left.length + this.break;
        if (Me < Be) return this.balanced(this.left.replace(ee, Me, Pe), this.right);
        if (ee > this.left.length) return this.balanced(this.left, this.right.replace(ee - Be, Me - Be, Pe));
        let fe = [];
        ee > 0 && this.decomposeLeft(ee, fe);
        let Ee = fe.length;
        for (let Ne of Pe) fe.push(Ne);
        if (ee > 0 && jB(fe, Ee - 1), Me < this.length) {
          let ee = fe.length;
          this.decomposeRight(Me, fe), jB(fe, ee)
        }
        return TB.of(fe)
      }
      decomposeLeft(ee, Me) {
        let Pe = this.left.length;
        if (ee <= Pe) return this.left.decomposeLeft(ee, Me);
        Me.push(this.left), this.break && (Pe++, ee >= Pe && Me.push(null)), ee > Pe && this.right.decomposeLeft(ee - Pe, Me)
      }
      decomposeRight(ee, Me) {
        let Pe = this.left.length,
          Be = Pe + this.break;
        if (ee >= Be) return this.right.decomposeRight(ee - Be, Me);
        ee < Pe && this.left.decomposeRight(ee, Me), this.break && ee < Be && Me.push(null), Me.push(this.right)
      }
      balanced(ee, Me) {
        return ee.size > 2 * Me.size || Me.size > 2 * ee.size ? TB.of(this.break ? [ee, null, Me] : [ee, Me]) : (this.left = xB(this.left, ee), this.right = xB(this.right, Me), this.setHeight(ee.height + Me.height), this.outdated = ee.outdated || Me.outdated, this.size = ee.size + Me.size, this.length = ee.length + this.break+Me.length, this)
      }
      updateHeight(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Pe = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          Be = arguments.length > 3 ? arguments[3] : void 0,
          {
            left: fe,
            right: Ee
          } = this,
          Ne = Me + fe.length + this.break,
          Qe = null;
        return Be && Be.from <= Me + fe.length && Be.more ? Qe = fe = fe.updateHeight(ee, Me, Pe, Be) : fe.updateHeight(ee, Me, Pe), Be && Be.from <= Ne + Ee.length && Be.more ? Qe = Ee = Ee.updateHeight(ee, Ne, Pe, Be) : Ee.updateHeight(ee, Ne, Pe), Qe ? this.balanced(fe, Ee) : (this.height = this.left.height + this.right.height, this.outdated = !1, this)
      }
      toString() {
        return this.left + (this.break ? " " : "-") + this.right
      }
    }

    function jB(ee, Me) {
      let Pe, Be;
      null == ee[Me] && (Pe = ee[Me - 1]) instanceof pB && (Be = ee[Me + 1]) instanceof pB && ee.splice(Me - 1, 3, new pB(Pe.length + 1 + Be.length))
    }
    class sB {
      constructor(ee, Me) {
        this.pos = ee, this.oracle = Me, this.nodes = [], this.lineStart = -1, this.lineEnd = -1, this.covering = null, this.writtenTo = ee
      }
      get isCovered() {
        return this.covering && this.nodes[this.nodes.length - 1] == this.covering
      }
      span(ee, Me) {
        if (this.lineStart > -1) {
          let ee = Math.min(Me, this.lineEnd),
            Pe = this.nodes[this.nodes.length - 1];
          Pe instanceof zB ? Pe.length += ee - this.pos : (ee > this.pos || !this.isCovered) && this.nodes.push(new zB(ee - this.pos, -1, 0)), this.writtenTo = ee, Me > ee && (this.nodes.push(null), this.writtenTo++, this.lineStart = -1)
        }
        this.pos = Me
      }
      point(ee, Me, Pe) {
        if (ee < Me || Pe.heightRelevant) {
          let Be = Pe.widget ? Pe.widget.estimatedHeight : 0,
            fe = Pe.widget ? Pe.widget.lineBreaks : 0;
          Be < 0 && (Be = this.oracle.lineHeight);
          let Ee = Me - ee;
          Pe.block ? this.IBe(new qB(Ee, Be, Pe)) : (Ee || fe || Be >= 5) && this.addLineDeco(Be, fe, Ee)
        } else Me > ee && this.span(ee, Me);
        this.lineEnd > -1 && this.lineEnd < this.pos && (this.lineEnd = this.oracle.doc.lineAt(this.pos).to)
      }
      enterLine() {
        if (this.lineStart > -1) return;
        let {
          from: ee,
          to: Me
        } = this.oracle.doc.lineAt(this.pos);
        this.lineStart = ee, this.lineEnd = Me, this.writtenTo < ee && ((this.writtenTo < ee - 1 || null == this.nodes[this.nodes.length - 1]) && this.nodes.push(this.blankContent(this.writtenTo, ee - 1)), this.nodes.push(null)), this.pos > ee && this.nodes.push(new zB(this.pos - ee, -1, 0)), this.writtenTo = this.pos
      }
      blankContent(ee, Me) {
        let Pe = new pB(Me - ee);
        return this.oracle.doc.lineAt(ee).to == Me && (Pe.flags |= 4), Pe
      }
      ensureLine() {
        this.enterLine();
        let ee = this.nodes.length ? this.nodes[this.nodes.length - 1] : null;
        if (ee instanceof zB) return ee;
        let Me = new zB(0, -1, 0);
        return this.nodes.push(Me), Me
      }
      IBe(ee) {
        this.enterLine();
        let Me = ee.deco;
        Me && Me.startSide > 0 && !this.isCovered && this.ensureLine(), this.nodes.push(ee), this.writtenTo = this.pos = this.pos + ee.length, Me && Me.endSide > 0 && (this.covering = ee)
      }
      addLineDeco(ee, Me, Pe) {
        let Be = this.ensureLine();
        Be.length += Pe, Be.collapsed += Pe, Be.widgetHeight = Math.max(Be.widgetHeight, ee), Be.breaks += Me, this.writtenTo = this.pos = this.pos + Pe
      }
      finish(ee) {
        let Me = 0 == this.nodes.length ? null : this.nodes[this.nodes.length - 1];
        !(this.lineStart > -1) || Me instanceof zB || this.isCovered ? (this.writtenTo < this.pos || null == Me) && this.nodes.push(this.blankContent(this.writtenTo, this.pos)) : this.nodes.push(new zB(0, -1, 0));
        let Pe = ee;
        for (let Be of this.nodes) Be instanceof zB && Be.updateHeight(this.oracle, Pe), Pe += Be ? Be.length : 1;
        return this.nodes
      }
      static build(ee, Me, Pe, fe) {
        let Ee = new sB(Pe, ee);
        return Be.A.spans(Me, Pe, fe, Ee, 0), Ee.finish(Pe)
      }
    }
    class hB {
      constructor() {
        this.changes = []
      }
      compareRange() {}
      comparePoint(ee, Me, Pe, Be) {
        (ee < Me || Pe && Pe.heightRelevant || Be && Be.heightRelevant) && ye(ee, Me, this.changes, 5)
      }
    }

    function tB(ee, Me) {
      let Pe = ee.getBoundingClientRect(),
        Be = ee.ownerDocument,
        fe = Be.defaultView || window,
        Ee = Math.max(0, Pe.left),
        Ne = Math.min(fe.innerWidth, Pe.right),
        Qe = Math.max(0, Pe.top),
        Fe = Math.min(fe.innerHeight, Pe.bottom);
      for (let ge = ee.parentNode; ge && ge != Be.body;)
        if (1 == ge.nodeType) {
          let Me = ge,
            Pe = window.getComputedStyle(Me);
          if ((Me.scrollHeight > Me.clientHeight || Me.scrollWidth > Me.clientWidth) && "visible" != Pe.overflow) {
            let Pe = Me.getBoundingClientRect();
            Ee = Math.max(Ee, Pe.left), Ne = Math.min(Ne, Pe.right), Qe = Math.max(Qe, Pe.top), Fe = Math.min(ge == ee.parentNode ? fe.innerHeight : Fe, Pe.bottom)
          }
          ge = "absolute" == Pe.position || "fixed" == Pe.position ? Me.offsetParent : Me.parentNode
        } else {
          if (11 != ge.nodeType) break;
          ge = ge.host
        } return {
        left: Ee - Pe.left,
        right: Math.max(Ee, Ne) - Pe.left,
        top: Qe - (Pe.top + Me),
        bottom: Math.max(Qe, Fe) - (Pe.top + Me)
      }
    }

    function ef(ee, Me) {
      let Pe = ee.getBoundingClientRect();
      return {
        left: 0,
        right: Pe.right - Pe.left,
        top: Me,
        bottom: Pe.bottom - (Pe.top + Me)
      }
    }
    class Mf {
      constructor(ee, Me, Pe, Be) {
        this.from = ee, this.to = Me, this.size = Pe, this.displaySize = Be
      }
      static same(ee, Me) {
        if (ee.length != Me.length) return !1;
        for (let Pe = 0; Pe < ee.length; Pe++) {
          let Be = ee[Pe],
            fe = Me[Pe];
          if (Be.from != fe.from || Be.to != fe.to || Be.size != fe.size) return !1
        }
        return !0
      }
      draw(ee, Me) {
        return Je.replace({
          widget: new Pf(this.displaySize * (Me ? ee.scaleY : ee.scaleX), Me)
        }).range(this.from, this.to)
      }
    }
    class Pf extends oe {
      constructor(ee, Me) {
        super(), this.size = ee, this.vertical = Me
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
    class Bf {
      constructor(ee, Me) {
        this.view = ee, this.state = Me, this.pixelViewport = {
          left: 0,
          right: window.innerWidth,
          top: 0,
          bottom: 0
        }, this.inView = !0, this.paddingTop = 0, this.paddingBottom = 0, this.contentDOMWidth = 0, this.contentDOMHeight = 0, this.editorHeight = 0, this.editorWidth = 0, this.scaleX = 1, this.scaleY = 1, this.scrollOffset = 0, this.scrolledToBottom = !1, this.scrollAnchorPos = 0, this.scrollAnchorHeight = -1, this.scaler = Qf, this.scrollTarget = null, this.printing = !1, this.mustMeasureContent = !0, this.defaultTextDirection = gM.LTR, this.ePe = [], this.mustEnforceCursorAssoc = !1;
        let Pe = Me.facet(tM).some((ee => "function" != typeof ee && "cm-lineWrapping" == ee.class));
        this.heightOracle = new yB(Pe), this.stateDeco = Ff(Me), this.heightMap = TB.empty().applyChanges(this.stateDeco, Be.K.empty, this.heightOracle.setDoc(Me.doc), [new gP(0, 0, 0, Me.doc.length)]);
        for (let Be = 0; Be < 2 && (this.viewport = this.getViewport(0, null), this.updateForViewport()); Be++);
        this.updateViewportLines(), this.lineGaps = this.ensureLineGaps([]), this.lineGapDeco = Je.set(this.lineGaps.map((ee => ee.draw(this, !1)))), this.scrollParent = ee.scrollDOM, this.computeVisibleRanges()
      }
      updateForViewport() {
        let ee = [this.viewport],
          {
            main: Me
          } = this.state.selection;
        for (let Pe = 0; Pe <= 1; Pe++) {
          let Be = Pe ? Me.head : Me.anchor;
          if (!ee.some((ee => {
              let {
                from: Me,
                to: Pe
              } = ee;
              return Be >= Me && Be <= Pe
            }))) {
            let {
              from: Me,
              to: Pe
            } = this.lineBlockAt(Be);
            ee.push(new ff(Me, Pe))
          }
        }
        return this.viewports = ee.sort(((ee, Me) => ee.from - Me.from)), this.updateScaler()
      }
      updateScaler() {
        let ee = this.scaler;
        return this.scaler = this.heightMap.height <= 7e6 ? Qf : new gf(this.heightOracle, this.heightMap, this.viewports), ee.eq(this.scaler) ? 0 : 2
      }
      updateViewportLines() {
        this.viewportLines = [], this.heightMap.forEachLine(this.viewport.from, this.viewport.to, this.heightOracle.setDoc(this.state.doc), 0, 0, (ee => {
          this.viewportLines.push(Uf(ee, this.scaler))
        }))
      }
      update(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.state = ee.state;
        let Pe = this.stateDeco;
        this.stateDeco = Ff(this.state);
        let fe = ee.changedRanges,
          Ee = gP.extendWithRanges(fe, function(ee, Me, Pe) {
            let fe = new hB;
            return Be.A.compare(ee, Me, Pe, fe, 0), fe.changes
          }(Pe, this.stateDeco, ee ? ee.changes : Be.ChangeSet.empty(this.state.doc.length))),
          Ne = this.heightMap.height,
          Qe = this.scrolledToBottom ? null : this.scrollAnchorAt(this.scrollOffset);
        VB(), this.heightMap = this.heightMap.applyChanges(this.stateDeco, ee.startState.doc, this.heightOracle.setDoc(this.state.doc), Ee), (this.heightMap.height != Ne || GB) && (ee.flags |= 2), Qe ? (this.scrollAnchorPos = ee.changes.mapPos(Qe.from, -1), this.scrollAnchorHeight = Qe.top) : (this.scrollAnchorPos = -1, this.scrollAnchorHeight = Ne);
        let Fe = Ee.length ? this.mapViewport(this.viewport, ee.changes) : this.viewport;
        (Me && (Me.range.head < Fe.from || Me.range.head > Fe.to) || !this.viewportIsAppropriate(Fe)) && (Fe = this.getViewport(0, Me));
        let ge = Fe.from != this.viewport.from || Fe.to != this.viewport.to;
        this.viewport = Fe, ee.flags |= this.updateForViewport(), (ge || !ee.changes.empty || 2 & ee.flags) && this.updateViewportLines(), (this.lineGaps.length || this.viewport.to - this.viewport.from > 4e3) && this.updateLineGaps(this.ensureLineGaps(this.mapLineGaps(this.lineGaps, ee.changes))), ee.flags |= this.computeVisibleRanges(ee.changes), Me && (this.scrollTarget = Me), !this.mustEnforceCursorAssoc && (ee.selectionSet || ee.focusChanged) && ee.view.lineWrapping && ee.state.selection.main.empty && ee.state.selection.main.assoc && !ee.state.facet(WM) && (this.mustEnforceCursorAssoc = !0)
      }
      measure() {
        let {
          view: ee
        } = this, Me = ee.contentDOM, Pe = window.getComputedStyle(Me), fe = this.heightOracle, Ee = Pe.whiteSpace;
        this.defaultTextDirection = "rtl" == Pe.direction ? gM.RTL : gM.LTR;
        let Ne = this.heightOracle.mustRefreshForWrapping(Ee) || "refresh" === this.mustMeasureContent,
          Qe = Me.getBoundingClientRect(),
          Fe = Ne || this.mustMeasureContent || this.contentDOMHeight != Qe.height;
        this.contentDOMHeight = Qe.height, this.mustMeasureContent = !1;
        let ge = 0,
          Ue = 0;
        if (Qe.width && Qe.height) {
          let {
            scaleX: ee,
            scaleY: Pe
          } = se(Me, Qe);
          (ee > .005 && Math.abs(this.scaleX - ee) > .005 || Pe > .005 && Math.abs(this.scaleY - Pe) > .005) && (this.scaleX = ee, this.scaleY = Pe, ge |= 16, Ne = Fe = !0)
        }
        let Ke = (parseInt(Pe.paddingTop) || 0) * this.scaleY,
          ke = (parseInt(Pe.paddingBottom) || 0) * this.scaleY;
        this.paddingTop == Ke && this.paddingBottom == ke || (this.paddingTop = Ke, this.paddingBottom = ke, ge |= 18), this.editorWidth != ee.scrollDOM.clientWidth && (fe.lineWrapping && (Fe = !0), this.editorWidth = ee.scrollDOM.clientWidth, ge |= 16);
        let ie = he(this.view.contentDOM, !1).y;
        ie != this.scrollParent && (this.scrollParent = ie, this.scrollAnchorHeight = -1, this.scrollOffset = 0);
        let de = this.getScrollOffset();
        this.scrollOffset != de && (this.scrollAnchorHeight = -1, this.scrollOffset = de), this.scrolledToBottom = EM(this.scrollParent || ee.win);
        let me = (this.printing ? ef : tB)(Me, this.paddingTop),
          Oe = me.top - this.pixelViewport.top,
          Re = me.bottom - this.pixelViewport.bottom;
        this.pixelViewport = me;
        let ue = this.pixelViewport.bottom > this.pixelViewport.top && this.pixelViewport.right > this.pixelViewport.left;
        if (ue != this.inView && (this.inView = ue, ue && (Fe = !0)), !this.inView && !this.scrollTarget && ! function(ee) {
            let Me = ee.getBoundingClientRect(),
              Pe = ee.ownerDocument.defaultView || window;
            return Me.left < Pe.innerWidth && Me.right > 0 && Me.top < Pe.innerHeight && Me.bottom > 0
          }(ee.dom)) return 0;
        let Ze = Qe.width;
        if (this.contentDOMWidth == Ze && this.editorHeight == ee.scrollDOM.clientHeight || (this.contentDOMWidth = Qe.width, this.editorHeight = ee.scrollDOM.clientHeight, ge |= 16), Fe) {
          let Me = ee.docView.measureVisibleLineHeights(this.viewport);
          if (fe.mustRefreshForHeights(Me) && (Ne = !0), Ne || fe.lineWrapping && Math.abs(Ze - this.contentDOMWidth) > fe.charWidth) {
            let {
              lineHeight: Pe,
              charWidth: Be,
              textHeight: Qe
            } = ee.docView.measureTextSize();
            Ne = Pe > 0 && fe.refresh(Ee, Pe, Be, Qe, Math.max(5, Ze / Be), Me), Ne && (ee.docView.minWidth = 0, ge |= 16)
          }
          Oe > 0 && Re > 0 ? Ue = Math.max(Oe, Re) : Oe < 0 && Re < 0 && (Ue = Math.min(Oe, Re)), VB();
          for (let Pe of this.viewports) {
            let Ee = Pe.from == this.viewport.from ? Me : ee.docView.measureVisibleLineHeights(Pe);
            this.heightMap = (Ne ? TB.empty().applyChanges(this.stateDeco, Be.K.empty, this.heightOracle, [new gP(0, 0, 0, ee.state.doc.length)]) : this.heightMap).updateHeight(fe, 0, Ne, new LB(Pe.from, Ee))
          }
          GB && (ge |= 2)
        }
        let Se = !this.viewportIsAppropriate(this.viewport, Ue) || this.scrollTarget && (this.scrollTarget.range.head < this.viewport.from || this.scrollTarget.range.head > this.viewport.to);
        return Se && (2 & ge && (ge |= this.updateScaler()), this.viewport = this.getViewport(Ue, this.scrollTarget), ge |= this.updateForViewport()), (2 & ge || Se) && this.updateViewportLines(), (this.lineGaps.length || this.viewport.to - this.viewport.from > 4e3) && this.updateLineGaps(this.ensureLineGaps(Ne ? [] : this.lineGaps, ee)), ge |= this.computeVisibleRanges(), this.mustEnforceCursorAssoc && (this.mustEnforceCursorAssoc = !1, ee.docView.enforceCursorAssoc()), ge
      }
      get visibleTop() {
        return this.scaler.fromDOM(this.pixelViewport.top)
      }
      get visibleBottom() {
        return this.scaler.fromDOM(this.pixelViewport.bottom)
      }
      getViewport(ee, Me) {
        let Pe = .5 - Math.max(-.5, Math.min(.5, ee / 1e3 / 2)),
          Be = this.heightMap,
          fe = this.heightOracle,
          {
            visibleTop: Ee,
            visibleBottom: Ne
          } = this,
          Qe = new ff(Be.lineAt(Ee - 1e3 * Pe, WB.ByHeight, fe, 0, 0).from, Be.lineAt(Ne + 1e3 * (1 - Pe), WB.ByHeight, fe, 0, 0).to);
        if (Me) {
          let {
            head: ee
          } = Me.range;
          if (ee < Qe.from || ee > Qe.to) {
            let Pe, Ee = Math.min(this.editorHeight, this.pixelViewport.bottom - this.pixelViewport.top),
              Ne = Be.lineAt(ee, WB.ByPos, fe, 0, 0);
            Pe = "center" == Me.y ? (Ne.top + Ne.bottom) / 2 - Ee / 2 : "start" == Me.y || "nearest" == Me.y && ee < Qe.from ? Ne.top : Ne.bottom - Ee, Qe = new ff(Be.lineAt(Pe - 500, WB.ByHeight, fe, 0, 0).from, Be.lineAt(Pe + Ee + 500, WB.ByHeight, fe, 0, 0).to)
          }
        }
        return Qe
      }
      mapViewport(ee, Me) {
        let Pe = Me.mapPos(ee.from, -1),
          Be = Me.mapPos(ee.to, 1);
        return new ff(this.heightMap.lineAt(Pe, WB.ByPos, this.heightOracle, 0, 0).from, this.heightMap.lineAt(Be, WB.ByPos, this.heightOracle, 0, 0).to)
      }
      viewportIsAppropriate(ee) {
        let {
          from: Me,
          to: Pe
        } = ee, Be = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (!this.inView) return !0;
        let {
          top: fe
        } = this.heightMap.lineAt(Me, WB.ByPos, this.heightOracle, 0, 0), {
          bottom: Ee
        } = this.heightMap.lineAt(Pe, WB.ByPos, this.heightOracle, 0, 0), {
          visibleTop: Ne,
          visibleBottom: Qe
        } = this;
        return (0 == Me || fe <= Ne - Math.max(10, Math.min(-Be, 250))) && (Pe == this.state.doc.length || Ee >= Qe + Math.max(10, Math.min(Be, 250))) && fe > Ne - 2e3 && Ee < Qe + 2e3
      }
      mapLineGaps(ee, Me) {
        if (!ee.length || Me.empty) return ee;
        let Pe = [];
        for (let Be of ee) Me.touchesRange(Be.from, Be.to) || Pe.push(new Mf(Me.mapPos(Be.from), Me.mapPos(Be.to), Be.size, Be.displaySize));
        return Pe
      }
      ensureLineGaps(ee, Me) {
        let Pe = this.heightOracle.lineWrapping,
          fe = Pe ? 1e4 : 2e3,
          Ee = fe >> 1,
          Ne = fe << 1;
        if (this.defaultTextDirection != gM.LTR && !Pe) return [];
        let Qe = [],
          Fe = (fe, Ne, ge, Ue) => {
            if (Ne - fe < Ee) return;
            let Ke = this.state.selection.main,
              ke = [Ke.from];
            Ke.empty || ke.push(Ke.to);
            for (let ee of ke)
              if (ee > fe && ee < Ne) return Fe(fe, ee - 10, ge, Ue), void Fe(ee + 10, Ne, ge, Ue);
            let ie = function(ee, Me) {
              for (let Pe of ee)
                if (Me(Pe)) return Pe;
              return
            }(ee, (ee => ee.from >= ge.from && ee.to <= ge.to && Math.abs(ee.from - fe) < Ee && Math.abs(ee.to - Ne) < Ee && !ke.some((Me => ee.from < Me && ee.to > Me))));
            if (!ie) {
              if (Ne < ge.to && Me && Pe && Me.ePe.some((ee => ee.from <= Ne && ee.to >= Ne))) {
                let ee = Me.moveToLineBoundary(Be.k.cursor(Ne), !1, !0).head;
                ee > fe && (Ne = ee)
              }
              let ee = this.gapSize(ge, fe, Ne, Ue);
              ie = new Mf(fe, Ne, ee, Pe || ee < 2e6 ? ee : 2e6)
            }
            Qe.push(ie)
          },
          ge = Me => {
            if (Me.length < Ne || Me.type != we.Text) return;
            let Ee = function(ee, Me, Pe) {
              let fe = [],
                Ee = ee,
                Ne = 0;
              Be.A.spans(Pe, ee, Me, {
                span() {},
                point(ee, Me) {
                  ee > Ee && (fe.push({
                    from: Ee,
                    to: ee
                  }), Ne += ee - Ee), Ee = Me
                }
              }, 20), Ee < Me && (fe.push({
                from: Ee,
                to: Me
              }), Ne += Me - Ee);
              return {
                total: Ne,
                OO: fe
              }
            }(Me.from, Me.to, this.stateDeco);
            if (Ee.total < Ne) return;
            let Qe, ge, Ue = this.scrollTarget ? this.scrollTarget.range.head : null;
            if (Pe) {
              let ee, Pe, Be = fe / this.heightOracle.lineLength * this.heightOracle.lineHeight;
              if (null != Ue) {
                let fe = Nf(Ee, Ue),
                  Ne = ((this.visibleBottom - this.visibleTop) / 2 + Be) / Me.height;
                ee = fe - Ne, Pe = fe + Ne
              } else ee = (this.visibleTop - Me.top - Be) / Me.height, Pe = (this.visibleBottom - Me.top + Be) / Me.height;
              Qe = Ef(Ee, ee), ge = Ef(Ee, Pe)
            } else {
              let Pe = Ee.total * this.heightOracle.charWidth,
                Be = fe * this.heightOracle.charWidth,
                Ne = 0;
              if (Pe > 2e6)
                for (let fe of ee) fe.from >= Me.from && fe.from < Me.to && fe.size != fe.displaySize && fe.from * this.heightOracle.charWidth + Ne < this.pixelViewport.left && (Ne = fe.size - fe.displaySize);
              let Fe, Ke, ke = this.pixelViewport.left + Ne,
                ie = this.pixelViewport.right + Ne;
              if (null != Ue) {
                let ee = Nf(Ee, Ue),
                  Me = ((ie - ke) / 2 + Be) / Pe;
                Fe = ee - Me, Ke = ee + Me
              } else Fe = (ke - Be) / Pe, Ke = (ie + Be) / Pe;
              Qe = Ef(Ee, Fe), ge = Ef(Ee, Ke)
            }
            Qe > Me.from && Fe(Me.from, Qe, Me, Ee), ge < Me.to && Fe(ge, Me.to, Me, Ee)
          };
        for (let Be of this.viewportLines) Array.isArray(Be.type) ? Be.type.forEach(ge) : ge(Be);
        return Qe
      }
      gapSize(ee, Me, Pe, Be) {
        let fe = Nf(Be, Pe) - Nf(Be, Me);
        return this.heightOracle.lineWrapping ? ee.height * fe : Be.total * this.heightOracle.charWidth * fe
      }
      updateLineGaps(ee) {
        Mf.same(ee, this.lineGaps) || (this.lineGaps = ee, this.lineGapDeco = Je.set(ee.map((ee => ee.draw(this, this.heightOracle.lineWrapping)))))
      }
      computeVisibleRanges(ee) {
        let Me = this.stateDeco;
        this.lineGaps.length && (Me = Me.concat(this.lineGapDeco));
        let Pe = [];
        Be.A.spans(Me, this.viewport.from, this.viewport.to, {
          span(ee, Me) {
            Pe.push({
              from: ee,
              to: Me
            })
          },
          point() {}
        }, 20);
        let fe = 0;
        if (Pe.length != this.ePe.length) fe = 12;
        else
          for (let Be = 0; Be < Pe.length && !(8 & fe); Be++) {
            let Me = this.ePe[Be],
              Ee = Pe[Be];
            Me.from == Ee.from && Me.to == Ee.to || (fe |= 4, ee && ee.mapPos(Me.from, -1) == Ee.from && ee.mapPos(Me.to, 1) == Ee.to || (fe |= 8))
          }
        return this.ePe = Pe, fe
      }
      lineBlockAt(ee) {
        return ee >= this.viewport.from && ee <= this.viewport.to && this.viewportLines.find((Me => Me.from <= ee && Me.to >= ee)) || Uf(this.heightMap.lineAt(ee, WB.ByPos, this.heightOracle, 0, 0), this.scaler)
      }
      lineBlockAtHeight(ee) {
        return ee >= this.viewportLines[0].top && ee <= this.viewportLines[this.viewportLines.length - 1].bottom && this.viewportLines.find((Me => Me.top <= ee && Me.bottom >= ee)) || Uf(this.heightMap.lineAt(this.scaler.fromDOM(ee), WB.ByHeight, this.heightOracle, 0, 0), this.scaler)
      }
      getScrollOffset() {
        return (this.scrollParent == this.view.scrollDOM ? this.scrollParent.scrollTop : (this.scrollParent ? this.scrollParent.getBoundingClientRect().top : 0) - this.view.contentDOM.getBoundingClientRect().top) * this.scaleY
      }
      scrollAnchorAt(ee) {
        let Me = this.lineBlockAtHeight(ee + 8);
        return Me.from >= this.viewport.from || this.viewportLines[0].top - ee > 200 ? Me : this.viewportLines[0]
      }
      elementAtHeight(ee) {
        return Uf(this.heightMap.blockAt(this.scaler.fromDOM(ee), this.heightOracle, 0, 0), this.scaler)
      }
      get docHeight() {
        return this.scaler.toDOM(this.heightMap.height)
      }
      get contentHeight() {
        return this.docHeight + this.paddingTop + this.paddingBottom
      }
    }
    class ff {
      constructor(ee, Me) {
        this.from = ee, this.to = Me
      }
    }

    function Ef(ee, Me) {
      let {
        total: Pe,
        OO: Be
      } = ee;
      if (Me <= 0) return Be[0].from;
      if (Me >= 1) return Be[Be.length - 1].to;
      let fe = Math.floor(Pe * Me);
      for (let Ee = 0;; Ee++) {
        let {
          from: ee,
          to: Me
        } = Be[Ee], Pe = Me - ee;
        if (fe <= Pe) return ee + fe;
        fe -= Pe
      }
    }

    function Nf(ee, Me) {
      let Pe = 0;
      for (let {
          from: Be,
          to: fe
        }
        of ee.OO) {
        if (Me <= fe) {
          Pe += Me - Be;
          break
        }
        Pe += fe - Be
      }
      return Pe / ee.total
    }
    const Qf = {
      toDOM: ee => ee,
      fromDOM: ee => ee,
      scale: 1,
      eq(ee) {
        return ee == this
      }
    };

    function Ff(ee) {
      let Me = ee.facet(eP).filter((ee => "function" != typeof ee)),
        Pe = ee.facet(PP).filter((ee => "function" != typeof ee));
      return Pe.length && Me.push(Be.A.join(Pe)), Me
    }
    class gf {
      constructor(ee, Me, Pe) {
        let Be = 0,
          fe = 0,
          Ee = 0;
        this.viewports = Pe.map((Pe => {
          let {
            from: fe,
            to: Ee
          } = Pe, Ne = Me.lineAt(fe, WB.ByPos, ee, 0, 0).top, Qe = Me.lineAt(Ee, WB.ByPos, ee, 0, 0).bottom;
          return Be += Qe - Ne, {
            from: fe,
            to: Ee,
            top: Ne,
            bottom: Qe,
            domTop: 0,
            domBottom: 0
          }
        })), this.scale = (7e6 - Be) / (Me.height - Be);
        for (let Ne of this.viewports) Ne.domTop = Ee + (Ne.top - fe) * this.scale, Ee = Ne.domBottom = Ne.domTop + (Ne.bottom - Ne.top), fe = Ne.bottom
      }
      toDOM(ee) {
        for (let Me = 0, Pe = 0, Be = 0;; Me++) {
          let fe = Me < this.viewports.length ? this.viewports[Me] : null;
          if (!fe || ee < fe.top) return Be + (ee - Pe) * this.scale;
          if (ee <= fe.bottom) return fe.domTop + (ee - fe.top);
          Pe = fe.bottom, Be = fe.domBottom
        }
      }
      fromDOM(ee) {
        for (let Me = 0, Pe = 0, Be = 0;; Me++) {
          let fe = Me < this.viewports.length ? this.viewports[Me] : null;
          if (!fe || ee < fe.domTop) return Pe + (ee - Be) / this.scale;
          if (ee <= fe.domBottom) return fe.top + (ee - fe.domTop);
          Pe = fe.bottom, Be = fe.domBottom
        }
      }
      eq(ee) {
        return ee instanceof gf && (this.scale == ee.scale && this.viewports.length == ee.viewports.length && this.viewports.every(((Me, Pe) => Me.from == ee.viewports[Pe].from && Me.to == ee.viewports[Pe].to)))
      }
    }

    function Uf(ee, Me) {
      if (1 == Me.scale) return ee;
      let Pe = Me.toDOM(ee.top),
        Be = Me.toDOM(ee.bottom);
      return new CB(ee.from, ee.length, Pe, Be - Pe, Array.isArray(ee._content) ? ee._content.map((ee => Uf(ee, Me))) : ee._content)
    }
    const Kf = Be.q.define({
        combine: ee => ee.join(" ")
      }),
      kf = Be.q.define({
        combine: ee => ee.indexOf(!0) > -1
      }),
      df = fe.b.newName(),
      mf = fe.b.newName(),
      Of = fe.b.newName(),
      Rf = {
        "&light": "." + mf,
        "&dark": "." + Of
      };

    function uf(ee, Me, Pe) {
      return new fe.b(Me, {
        finish: Me => /&/.test(Me) ? Me.replace(/&\w*/, (Me => {
          if ("&" == Me) return ee;
          if (!Pe || !Pe[Me]) throw new RangeError(`Unsupported selector: ${Me}`);
          return Pe[Me]
        })) : ee + " " + Me
      })
    }
    const Zf = uf("." + df, {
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
      }, Rf),
      Sf = {
        childList: !0,
        characterData: !0,
        subtree: !0,
        attributes: !0,
        characterDataOldValue: !0
      },
      rf = De.ie && De.ie_version <= 11;
    class If {
      constructor(ee) {
        this.view = ee, this.active = !1, this.editContext = null, this.selectionRange = new te, this.selectionChanged = !1, this.delayedFlush = -1, this.resizeTimeout = -1, this.queue = [], this.delayedAndroidKey = null, this.flushingAndroidKey = -1, this.lastChange = 0, this.scrollTargets = [], this.intersection = null, this.resizeScroll = null, this.intersecting = !1, this.gapIntersection = null, this.gaps = [], this.printQuery = null, this.parentCheck = -1, this.dom = ee.contentDOM, this.observer = new MutationObserver((Me => {
          for (let ee of Me) this.queue.push(ee);
          (De.ie && De.ie_version <= 11 || De.ios && ee.composing) && Me.some((ee => "childList" == ee.type && ee.removedNodes.length || "characterData" == ee.type && ee.oldValue.length > ee.target.nodeValue.length)) ? this.flushSoon() : this.flush()
        })), !window.EditContext || !De.android || !1 === ee.constructor.EDIT_CONTEXT || De.chrome && De.chrome_version < 126 || (this.editContext = new vf(ee), ee.state.facet(zM) && (ee.contentDOM.editContext = this.editContext.editContext)), rf && (this.onCharData = ee => {
          this.queue.push({
            target: ee.target,
            type: "characterData",
            oldValue: ee.prevValue
          }), this.flushSoon()
        }), this.onSelectionChange = this.onSelectionChange.bind(this), this.nS = this.nS.bind(this), this.onPrint = this.onPrint.bind(this), this.onScroll = this.onScroll.bind(this), window.matchMedia && (this.printQuery = window.matchMedia("print")), "function" == typeof ResizeObserver && (this.resizeScroll = new ResizeObserver((() => {
          var ee;
          (null === (ee = this.view.docView) || void 0 === ee ? void 0 : ee.lastUpdate) < Date.now() - 75 && this.nS()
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
      nS() {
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
        if (this.gapIntersection && (ee.length != this.gaps.length || this.gaps.some(((Me, Pe) => Me != ee[Pe])))) {
          this.gapIntersection.disconnect();
          for (let Me of ee) this.gapIntersection.observe(Me);
          this.gaps = ee
        }
      }
      onSelectionChange(ee) {
        let Me = this.selectionChanged;
        if (!this.readSelectionRange() || this.delayedAndroidKey) return;
        let {
          view: Pe
        } = this, Be = this.selectionRange;
        if (Pe.state.facet(zM) ? Pe.root.activeElement != this.dom : !Ye(this.dom, Be)) return;
        let fe = Be.anchorNode && Pe.docView.tile.nearest(Be.anchorNode);
        fe && fe.isWidget() && fe.widget.ignoreEvent(ee) ? Me || (this.selectionChanged = !1) : (De.ie && De.ie_version <= 11 || De.android && De.chrome) && !Pe.state.selection.main.empty && Be.focusNode && xe(Be.focusNode, Be.focusOffset, Be.anchorNode, Be.anchorOffset) ? this.flushSoon() : this.flush(!1)
      }
      readSelectionRange() {
        let {
          view: ee
        } = this, Me = Ce(ee.root);
        if (!Me) return !1;
        let Pe = De.safari && 11 == ee.root.nodeType && ee.root.activeElement == this.dom && function(ee, Me) {
          if (Me.getComposedRanges) {
            let Pe = Me.getComposedRanges(ee.root)[0];
            if (Pe) return bf(ee, Pe)
          }
          let Pe = null;

          function Be(ee) {
            ee.preventDefault(), ee.stopImmediatePropagation(), Pe = ee.getTargetRanges()[0]
          }
          return ee.contentDOM.addEventListener("beforeinput", Be, !0), ee.dom.ownerDocument.execCommand("indent"), ee.contentDOM.removeEventListener("beforeinput", Be, !0), Pe ? bf(ee, Pe) : null
        }(this.view, Me) || Me;
        if (!Pe || this.selectionRange.eq(Pe)) return !1;
        let Be = Ye(this.dom, Pe);
        return Be && !this.selectionChanged && ee.inputState.lastFocusTime > Date.now() - 200 && ee.inputState.lastTouchTime < Date.now() - 300 && function(ee, Me) {
          let Pe = Me.focusNode,
            Be = Me.focusOffset;
          if (!Pe || Me.anchorNode != Pe || Me.anchorOffset != Be) return !1;
          for (Be = Math.min(Be, pe(Pe));;)
            if (Be) {
              if (1 != Pe.nodeType) return !1;
              let ee = Pe.childNodes[Be - 1];
              "false" == ee.contentEditable ? Be-- : (Pe = ee, Be = pe(Pe))
            } else {
              if (Pe == ee) return !0;
              Be = He(Pe), Pe = Pe.parentNode
            }
        }(this.dom, Pe) ? (this.view.inputState.lastFocusTime = 0, ee.docView.updateSelection(), !1) : (this.selectionRange.setRange(Pe), Be && (this.selectionChanged = !0), !0)
      }
      setSelectionRange(ee, Me) {
        this.selectionRange.set(ee.node, ee.offset, Me.node, Me.offset), this.selectionChanged = !1
      }
      clearSelectionRange() {
        this.selectionRange.set(null, 0, null, 0)
      }
      listenForScroll() {
        this.parentCheck = -1;
        let ee = 0,
          Me = null;
        for (let Pe = this.dom; Pe;)
          if (1 == Pe.nodeType) !Me && ee < this.scrollTargets.length && this.scrollTargets[ee] == Pe ? ee++ : Me || (Me = this.scrollTargets.slice(0, ee)), Me && Me.push(Pe), Pe = Pe.assignedSlot || Pe.parentNode;
          else {
            if (11 != Pe.nodeType) break;
            Pe = Pe.host
          } if (ee < this.scrollTargets.length && !Me && (Me = this.scrollTargets.slice(0, ee)), Me) {
          for (let ee of this.scrollTargets) ee.removeEventListener("scroll", this.onScroll);
          for (let ee of this.scrollTargets = Me) ee.addEventListener("scroll", this.onScroll)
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
        this.active || (this.observer.observe(this.dom, Sf), rf && this.dom.addEventListener("DOMCharacterDataModified", this.onCharData), this.active = !0)
      }
      stop() {
        this.active && (this.active = !1, this.observer.disconnect(), rf && this.dom.removeEventListener("DOMCharacterDataModified", this.onCharData))
      }
      clear() {
        this.processRecords(), this.queue.length = 0, this.selectionChanged = !1
      }
      delayAndroidKey(ee, Me) {
        var Pe;
        if (!this.delayedAndroidKey) {
          let ee = () => {
            let ee = this.delayedAndroidKey;
            if (ee) {
              this.clearDelayedAndroidKey(), this.view.inputState.lastKeyCode = ee.keyCode, this.view.inputState.lastKeyTime = Date.now(), !this.flush() && ee.force && fM(this.dom, ee.key, ee.keyCode)
            }
          };
          this.flushingAndroidKey = this.view.win.requestAnimationFrame(ee)
        }
        this.delayedAndroidKey && "Enter" != ee || (this.delayedAndroidKey = {
          key: ee,
          keyCode: Me,
          force: this.lastChange < Date.now() - 50 || !!(null === (Pe = this.delayedAndroidKey) || void 0 === Pe ? void 0 : Pe.force)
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
        let Me = -1,
          Pe = -1,
          Be = !1;
        for (let fe of ee) {
          let ee = this.readMutation(fe);
          ee && (ee.typeOver && (Be = !0), -1 == Me ? ({
            from: Me,
            to: Pe
          } = ee) : (Me = Math.min(ee.from, Me), Pe = Math.max(ee.to, Pe)))
        }
        return {
          from: Me,
          to: Pe,
          typeOver: Be
        }
      }
      readChange() {
        let {
          from: ee,
          to: Me,
          typeOver: Pe
        } = this.processRecords(), Be = this.selectionChanged && Ye(this.dom, this.selectionRange);
        if (ee < 0 && !Be) return null;
        ee > -1 && (this.lastChange = Date.now()), this.view.inputState.lastFocusTime = 0, this.selectionChanged = !1;
        let fe = new PB(this.view, ee, Me, Pe);
        return this.view.docView.domChanged = {
          newSel: fe.newSel ? fe.newSel.main : null
        }, fe
      }
      flush() {
        let ee = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        if (this.delayedFlush >= 0 || this.delayedAndroidKey) return !1;
        ee && this.readSelectionRange();
        let Me = this.readChange();
        if (!Me) return this.view.requestMeasure(), !1;
        let Pe = this.view.state,
          Be = fB(this.view, Me);
        return this.view.state == Pe && (Me.domChanged || Me.newSel && !QB(this.view.state.selection, Me.newSel.main)) && this.view.update([]), Be
      }
      readMutation(ee) {
        let Me = this.view.docView.tile.nearest(ee.target);
        if (!Me || Me.isWidget()) return null;
        if (Me.markDirty("attributes" == ee.type), "childList" == ee.type) {
          let Pe = Df(Me, ee.previousSibling || ee.target.previousSibling, -1),
            Be = Df(Me, ee.nextSibling || ee.target.nextSibling, 1);
          return {
            from: Pe ? Me.posAfter(Pe) : Me.posAtStart,
            to: Be ? Me.posBefore(Be) : Me.posAtEnd,
            typeOver: !1
          }
        }
        return "characterData" == ee.type ? {
          from: Me.posAtStart,
          to: Me.posAtEnd,
          typeOver: ee.target.nodeValue == ee.oldValue
        } : null
      }
      setWindow(ee) {
        ee != this.win && (this.removeWindowListeners(this.win), this.win = ee, this.addWindowListeners(this.win))
      }
      addWindowListeners(ee) {
        ee.addEventListener("resize", this.nS), this.printQuery ? this.printQuery.addEventListener ? this.printQuery.addEventListener("change", this.onPrint) : this.printQuery.addListener(this.onPrint) : ee.addEventListener("beforeprint", this.onPrint), ee.addEventListener("scroll", this.onScroll), ee.document.addEventListener("selectionchange", this.onSelectionChange)
      }
      removeWindowListeners(ee) {
        ee.removeEventListener("scroll", this.onScroll), ee.removeEventListener("resize", this.nS), this.printQuery ? this.printQuery.removeEventListener ? this.printQuery.removeEventListener("change", this.onPrint) : this.printQuery.removeListener(this.onPrint) : ee.removeEventListener("beforeprint", this.onPrint), ee.document.removeEventListener("selectionchange", this.onSelectionChange)
      }
      update(ee) {
        this.editContext && (this.editContext.update(ee), ee.startState.facet(zM) != ee.state.facet(zM) && (ee.view.contentDOM.editContext = ee.state.facet(zM) ? this.editContext.editContext : null))
      }
      destroy() {
        var ee, Me, Pe;
        this.stop(), null === (ee = this.intersection) || void 0 === ee || ee.disconnect(), null === (Me = this.gapIntersection) || void 0 === Me || Me.disconnect(), null === (Pe = this.resizeScroll) || void 0 === Pe || Pe.disconnect();
        for (let Be of this.scrollTargets) Be.removeEventListener("scroll", this.onScroll);
        this.removeWindowListeners(this.win), clearTimeout(this.parentCheck), clearTimeout(this.resizeTimeout), this.win.cancelAnimationFrame(this.delayedFlush), this.win.cancelAnimationFrame(this.flushingAndroidKey), this.editContext && (this.view.contentDOM.editContext = null, this.editContext.destroy())
      }
    }

    function Df(ee, Me, Pe) {
      for (; Me;) {
        let Be = kP.get(Me);
        if (Be && Be.parent == ee) return Be;
        let fe = Me.parentNode;
        Me = fe != ee.dom ? fe : Pe > 0 ? Me.nextSibling : Me.previousSibling
      }
      return null
    }

    function bf(ee, Me) {
      let Pe = Me.startContainer,
        Be = Me.startOffset,
        fe = Me.endContainer,
        Ee = Me.endOffset,
        Ne = ee.docView.domAtPos(ee.state.selection.main.anchor, 1);
      return xe(Ne.node, Ne.offset, fe, Ee) && ([Pe, Be, fe, Ee] = [fe, Ee, Pe, Be]), {
        anchorNode: Pe,
        anchorOffset: Be,
        focusNode: fe,
        focusOffset: Ee
      }
    }
    class vf {
      constructor(ee) {
        this.from = 0, this.to = 0, this.pendingContextChange = null, this.handlers = Object.create(null), this.composing = null, this.resetRange(ee.state);
        let Me = this.editContext = new window.EditContext({
          text: ee.state.doc.sliceString(this.from, this.to),
          selectionStart: this.toContextPos(Math.max(this.from, Math.min(this.to, ee.state.selection.main.anchor))),
          selectionEnd: this.toContextPos(ee.state.selection.main.head)
        });
        this.handlers.textupdate = Pe => {
          let fe = ee.state.selection.main,
            {
              anchor: Ee,
              head: Ne
            } = fe,
            Qe = this.toEditorPos(Pe.updateRangeStart),
            Fe = this.toEditorPos(Pe.updateRangeEnd);
          ee.inputState.composing >= 0 && !this.composing && (this.composing = {
            contextBase: Pe.updateRangeStart,
            editorBase: Qe,
            drifted: !1
          });
          let ge = Fe - Qe > Pe.text.length;
          Qe == this.from && Ee < this.from ? Qe = Ee : Fe == this.to && Ee > this.to && (Fe = Ee);
          let Ue = NB(ee.state.sliceDoc(Qe, Fe), Pe.text, (ge ? fe.from : fe.to) - Qe, ge ? "end" : null);
          if (!Ue) {
            let Me = Be.k.single(this.toEditorPos(Pe.selectionStart), this.toEditorPos(Pe.selectionEnd));
            return void(QB(Me, fe) || ee.dispatch({
              selection: Me,
              userEvent: "select"
            }))
          }
          let Ke = {
            from: Ue.from + Qe,
            to: Ue.toA + Qe,
            insert: Be.K.of(Pe.text.slice(Ue.from, Ue.toB).split("\n"))
          };
          if ((De.mac || De.android) && Ke.from == Ne - 1 && /^\. ?$/.test(Pe.text) && "off" == ee.contentDOM.getAttribute("autocorrect") && (Ke = {
              from: Qe,
              to: Fe,
              insert: Be.K.of([Pe.text.replace(".", " ")])
            }), this.pendingContextChange = Ke, !ee.state.readOnly) {
            let Me = this.to - this.from + (Ke.to - Ke.from + Ke.insert.length);
            EB(ee, Ke, Be.k.single(this.toEditorPos(Pe.selectionStart, Me), this.toEditorPos(Pe.selectionEnd, Me)))
          }
          this.pendingContextChange && (this.revertPending(ee.state), this.setSelection(ee.state)), Ke.from < Ke.to && !Ke.insert.length && ee.inputState.composing >= 0 && !/[\\p{Alphabetic}\\p{Number}_]/.test(Me.text.slice(Math.max(0, Pe.updateRangeStart - 1), Math.min(Me.text.length, Pe.updateRangeStart + 1))) && this.handlers.compositionend(Pe)
        }, this.handlers.characterboundsupdate = Pe => {
          let Be = [],
            fe = null;
          for (let Me = this.toEditorPos(Pe.rangeStart), Ee = this.toEditorPos(Pe.rangeEnd); Me < Ee; Me++) {
            let Pe = ee.coordsForChar(Me);
            fe = Pe && new DOMRect(Pe.left, Pe.top, Pe.right - Pe.left, Pe.bottom - Pe.top) || fe || new DOMRect, Be.push(fe)
          }
          Me.updateCharacterBounds(Pe.rangeStart, Be)
        }, this.handlers.textformatupdate = Me => {
          let Pe = [];
          for (let ee of Me.getTextFormats()) {
            let Me = ee.underlineStyle,
              Be = ee.underlineThickness;
            if (!/none/i.test(Me) && !/none/i.test(Be)) {
              let fe = this.toEditorPos(ee.rangeStart),
                Ee = this.toEditorPos(ee.rangeEnd);
              if (fe < Ee) {
                let ee = `text-decoration: underline ${/^[a-z]/.test(Me)?Me+" ":"Dashed"==Me?"dashed ":"Squiggle"==Me?"wavy ":""}${/thin/i.test(Be)?1:2}px`;
                Pe.push(Je.mark({
                  attributes: {
                    style: ee
                  }
                }).range(fe, Ee))
              }
            }
          }
          ee.dispatch({
            effects: HM.of(Je.set(Pe))
          })
        }, this.handlers.compositionstart = () => {
          ee.inputState.composing < 0 && (ee.inputState.composing = 0, ee.inputState.compositionFirstChange = !0)
        }, this.handlers.compositionend = () => {
          if (ee.inputState.composing = -1, ee.inputState.compositionFirstChange = null, this.composing) {
            let {
              drifted: Me
            } = this.composing;
            this.composing = null, Me && this.reset(ee.state)
          }
        };
        for (let Pe in this.handlers) Me.addEventListener(Pe, this.handlers[Pe]);
        this.measureReq = {
          read: ee => {
            this.editContext.updateControlBounds(ee.contentDOM.getBoundingClientRect());
            let Me = Ce(ee.root);
            Me && Me.rangeCount && this.editContext.updateSelectionBounds(Me.getRangeAt(0).getBoundingClientRect())
          }
        }
      }
      applyEdits(ee) {
        let Me = 0,
          Pe = !1,
          Be = this.pendingContextChange;
        return ee.changes.iterChanges(((fe, Ee, Ne, Qe, Fe) => {
          if (Pe) return;
          let ge = Fe.length - (Ee - fe);
          if (Be && Ee >= Be.to) {
            if (Be.from == fe && Be.to == Ee && Be.insert.eq(Fe)) return Be = this.pendingContextChange = null, Me += ge, void(this.to += ge);
            Be = null, this.revertPending(ee.state)
          }
          if (fe += Me, (Ee += Me) <= this.from) this.from += ge, this.to += ge;
          else if (fe < this.to) {
            if (fe < this.from || Ee > this.to || this.to - this.from + Fe.length > 3e4) return void(Pe = !0);
            this.editContext.updateText(this.toContextPos(fe), this.toContextPos(Ee), Fe.toString()), this.to += ge
          }
          Me += ge
        })), Be && !Pe && this.revertPending(ee.state), !Pe
      }
      update(ee) {
        let Me = this.pendingContextChange,
          Pe = ee.startState.selection.main;
        this.composing && (this.composing.drifted || !ee.changes.touchesRange(Pe.from, Pe.to) && ee.transactions.some((ee => !ee.isUserEvent("input.type") && ee.changes.touchesRange(this.from, this.to)))) ? (this.composing.drifted = !0, this.composing.editorBase = ee.changes.mapPos(this.composing.editorBase)) : this.applyEdits(ee) && this.rangeIsValid(ee.state) ? (ee.docChanged || ee.selectionSet || Me) && this.setSelection(ee.state) : (this.pendingContextChange = null, this.reset(ee.state)), (ee.geometryChanged || ee.docChanged || ee.selectionSet) && ee.view.requestMeasure(this.measureReq)
      }
      resetRange(ee) {
        let {
          head: Me
        } = ee.selection.main;
        this.from = Math.max(0, Me - 1e4), this.to = Math.min(ee.doc.length, Me + 1e4)
      }
      reset(ee) {
        this.resetRange(ee), this.editContext.updateText(0, this.editContext.text.length, ee.doc.sliceString(this.from, this.to)), this.setSelection(ee)
      }
      revertPending(ee) {
        let Me = this.pendingContextChange;
        this.pendingContextChange = null, this.editContext.updateText(this.toContextPos(Me.from), this.toContextPos(Me.from + Me.insert.length), ee.doc.sliceString(Me.from, Me.to))
      }
      setSelection(ee) {
        let {
          main: Me
        } = ee.selection, Pe = this.toContextPos(Math.max(this.from, Math.min(this.to, Me.anchor))), Be = this.toContextPos(Me.head);
        this.editContext.selectionStart == Pe && this.editContext.selectionEnd == Be || this.editContext.updateSelection(Pe, Be)
      }
      rangeIsValid(ee) {
        let {
          head: Me
        } = ee.selection.main;
        return !(this.from > 0 && Me - this.from < 500 || this.to < ee.doc.length && this.to - Me < 500 || this.to - this.from > 3e4)
      }
      toEditorPos(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.to - this.from;
        ee = Math.min(ee, Me);
        let Pe = this.composing;
        return Pe && Pe.drifted ? Pe.editorBase + (ee - Pe.contextBase) : ee + this.from
      }
      toContextPos(ee) {
        let Me = this.composing;
        return Me && Me.drifted ? Me.contextBase + (ee - Me.editorBase) : ee - this.from
      }
      destroy() {
        for (let ee in this.handlers) this.editContext.removeEventListener(ee, this.handlers[ee])
      }
    }
    class nf {
      get state() {
        return this.viewState.state
      }
      get viewport() {
        return this.viewState.viewport
      }
      get ePe() {
        return this.viewState.ePe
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
        var Me;
        this.plugins = [], this.pluginMap = new Map, this.editorAttrs = {}, this.contentAttrs = {}, this.bidiCache = [], this.destroyed = !1, this.updateState = 2, this.measureScheduled = -1, this.measureRequests = [], this.contentDOM = document.createElement("div"), this.scrollDOM = document.createElement("div"), this.scrollDOM.tabIndex = -1, this.scrollDOM.className = "cm-scroller", this.scrollDOM.appendChild(this.contentDOM), this.announceDOM = document.createElement("div"), this.announceDOM.className = "cm-announced", this.announceDOM.setAttribute("aria-live", "polite"), this.dom = document.createElement("div"), this.dom.appendChild(this.announceDOM), this.dom.appendChild(this.scrollDOM), ee.parent && ee.parent.appendChild(this.dom);
        let {
          dispatch: Pe
        } = ee;
        this.dispatchTransactions = ee.dispatchTransactions || Pe && (ee => ee.forEach((ee => Pe(ee, this)))) || (ee => this.update(ee)), this.dispatch = this.dispatch.bind(this), this._root = ee.root || function(ee) {
          for (; ee;) {
            if (ee && (9 == ee.nodeType || 11 == ee.nodeType && ee.host)) return ee;
            ee = ee.assignedSlot || ee.parentNode
          }
          return null
        }(ee.parent) || document, this.viewState = new Bf(this, ee.state || Be.o.create(ee)), ee.scrollTo && ee.scrollTo.is(xM) && (this.viewState.scrollTarget = ee.scrollTo.value.clip(this.viewState.state)), this.plugins = this.state.facet(cM).map((ee => new sM(ee)));
        for (let Be of this.plugins) Be.update(this);
        this.observer = new If(this), this.inputState = new FB(this), this.inputState.ensureHandlers(this.plugins), this.docView = new VP(this), this.mountStyles(), this.updateAttrs(), this.updateState = 0, this.requestMeasure(), (null === (Me = document.fonts) || void 0 === Me ? void 0 : Me.ready) && document.fonts.ready.then((() => {
          this.viewState.mustMeasureContent = "refresh", this.requestMeasure()
        }))
      }
      dispatch() {
        for (var ee = arguments.length, Me = new Array(ee), Pe = 0; Pe < ee; Pe++) Me[Pe] = arguments[Pe];
        let fe = 1 == Me.length && Me[0] instanceof Be.O ? Me : 1 == Me.length && Array.isArray(Me[0]) ? Me[0] : [this.state.update(...Me)];
        this.dispatchTransactions(fe, this)
      }
      update(ee) {
        if (0 != this.updateState) throw new Error("Calls to EditorView.update are not allowed while an update is in progress");
        let Me, Pe = !1,
          fe = !1,
          Ee = this.state;
        for (let Be of ee) {
          if (Be.startState != Ee) throw new RangeError("Trying to update state with a transaction that doesn't start from the previous state.");
          Ee = Be.state
        }
        if (this.destroyed) return void(this.viewState.state = Ee);
        let Ne = this.hasFocus,
          Qe = 0,
          Fe = null;
        ee.some((ee => ee.annotation(oB))) ? (this.inputState.notifiedFocused = Ne, Qe = 1) : Ne != this.inputState.notifiedFocused && (this.inputState.notifiedFocused = Ne, Fe = wB(Ee, Ne), Fe || (Qe = 1));
        let ge = this.observer.delayedAndroidKey,
          Ue = null;
        if (ge ? (this.observer.clearDelayedAndroidKey(), Ue = this.observer.readChange(), (Ue && !this.state.doc.eq(Ee.doc) || !this.state.selection.eq(Ee.selection)) && (Ue = null)) : this.observer.clear(), Ee.facet(Be.o.phrases) != this.state.facet(Be.o.phrases)) return this.setState(Ee);
        Me = UP.create(this, Ee, ee), Me.flags |= Qe;
        let Ke = this.viewState.scrollTarget;
        try {
          this.updateState = 2;
          for (let Me of ee) {
            if (Ke && (Ke = Ke.map(Me.changes)), Me.scrollIntoView) {
              let {
                main: ee
              } = Me.state.selection, {
                x: Pe,
                y: fe
              } = this.state.facet(nf.cursorScrollMargin);
              Ke = new TM(ee.empty ? ee : Be.k.cursor(ee.head, ee.head > ee.anchor ? -1 : 1), "nearest", "nearest", fe, Pe)
            }
            for (let ee of Me.effects) ee.is(xM) && (Ke = ee.value.clip(this.state))
          }
          this.viewState.update(Me, Ke), this.bidiCache = of.update(this.bidiCache, Me.changes), Me.empty || (this.updatePlugins(Me), this.inputState.update(Me)), Pe = this.docView.update(Me), this.state.facet(FP) != this.styleModules && this.mountStyles(), fe = this.updateAttrs(), this.showAnnouncements(ee), this.docView.updateSelection(Pe, ee.some((ee => ee.isUserEvent("select.pointer"))))
        } finally {
          this.updateState = 0
        }
        if (Me.startState.facet(Kf) != Me.state.facet(Kf) && (this.viewState.mustMeasureContent = !0), (Pe || fe || Ke || this.viewState.mustEnforceCursorAssoc || this.viewState.mustMeasureContent) && this.requestMeasure(), Pe && this.docViewUpdate(), !Me.empty)
          for (let Be of this.state.facet(lM)) try {
            Be(Me)
          } catch (ke) {
            qM(this.state, ke, "update listener")
          }(Fe || Ue) && Promise.resolve().then((() => {
            Fe && this.state == Fe.startState && this.dispatch(Fe), Ue && !fB(this, Ue) && ge.force && fM(this.contentDOM, ge.key, ge.keyCode)
          }))
      }
      setState(ee) {
        if (0 != this.updateState) throw new Error("Calls to EditorView.setState are not allowed while an update is in progress");
        if (this.destroyed) return void(this.viewState.state = ee);
        this.updateState = 2;
        let Me = this.hasFocus;
        try {
          for (let ee of this.plugins) ee.destroy(this);
          this.viewState = new Bf(this, ee), this.plugins = ee.facet(cM).map((ee => new sM(ee))), this.pluginMap.clear();
          for (let ee of this.plugins) ee.update(this);
          this.docView.destroy(), this.docView = new VP(this), this.inputState.ensureHandlers(this.plugins), this.mountStyles(), this.updateAttrs(), this.bidiCache = []
        } finally {
          this.updateState = 0
        }
        Me && this.focus(), this.requestMeasure()
      }
      updatePlugins(ee) {
        let Me = ee.startState.facet(cM),
          Pe = ee.state.facet(cM);
        if (Me != Pe) {
          let Be = [];
          for (let fe of Pe) {
            let Pe = Me.indexOf(fe);
            if (Pe < 0) Be.push(new sM(fe));
            else {
              let Me = this.plugins[Pe];
              Me.mustUpdate = ee, Be.push(Me)
            }
          }
          for (let Me of this.plugins) Me.mustUpdate != ee && Me.destroy(this);
          this.plugins = Be, this.pluginMap.clear()
        } else
          for (let Be of this.plugins) Be.mustUpdate = ee;
        for (let Be = 0; Be < this.plugins.length; Be++) this.plugins[Be].update(this);
        Me != Pe && this.inputState.ensureHandlers(this.plugins)
      }
      docViewUpdate() {
        for (let Me of this.plugins) {
          let Pe = Me.value;
          if (Pe && Pe.docViewUpdate) try {
            Pe.docViewUpdate(this)
          } catch (ee) {
            qM(this.state, ee, "doc view update listener")
          }
        }
      }
      measure() {
        let ee = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        if (this.destroyed) return;
        if (this.measureScheduled > -1 && this.win.cancelAnimationFrame(this.measureScheduled), this.observer.delayedAndroidKey) return this.measureScheduled = -1, void this.requestMeasure();
        this.measureScheduled = 0, ee && this.observer.forceFlush();
        let Me = null,
          Pe = this.viewState.scrollParent,
          Be = this.viewState.getScrollOffset(),
          {
            scrollAnchorPos: fe,
            scrollAnchorHeight: Ee
          } = this.viewState;
        Math.abs(Be - this.viewState.scrollOffset) > 1 && (Ee = -1), this.viewState.scrollAnchorHeight = -1;
        try {
          for (let ee = 0;; ee++) {
            if (Ee < 0)
              if (EM(Pe || this.win)) fe = -1, Ee = this.viewState.heightMap.height;
              else {
                let ee = this.viewState.scrollAnchorAt(Be);
                fe = ee.from, Ee = ee.top
              } this.updateState = 1;
            let Qe = this.viewState.measure();
            if (!Qe && !this.measureRequests.length && null == this.viewState.scrollTarget) break;
            if (ee > 5) {
              console.warn(this.measureRequests.length ? "Measure loop restarted more than 5 times" : "Viewport failed to stabilize");
              break
            }
            let Fe = [];
            4 & Qe || ([this.measureRequests, Fe] = [Fe, this.measureRequests]);
            let ge = Fe.map((ee => {
                try {
                  return ee.read(this)
                } catch (Me) {
                  return qM(this.state, Me), af
                }
              })),
              Ue = UP.create(this, this.state, []),
              Ke = !1;
            Ue.flags |= Qe, Me ? Me.flags |= Qe : Me = Ue, this.updateState = 2, Ue.empty || (this.updatePlugins(Ue), this.inputState.update(Ue), this.updateAttrs(), Ke = this.docView.update(Ue), Ke && this.docViewUpdate());
            for (let ee = 0; ee < Fe.length; ee++)
              if (ge[ee] != af) try {
                let Me = Fe[ee];
                Me.write && Me.write(ge[ee], this)
              } catch (Ne) {
                qM(this.state, Ne)
              }
            if (Ke && this.docView.updateSelection(!0), !Ue.viewportChanged && 0 == this.measureRequests.length) {
              if (this.viewState.editorHeight) {
                if (this.viewState.scrollTarget) {
                  this.docView.scrollIntoView(this.viewState.scrollTarget), this.viewState.scrollTarget = null, Ee = -1;
                  continue
                } {
                  let ee = ((fe < 0 ? this.viewState.heightMap.height : this.viewState.lineBlockAt(fe).top) - Ee) / this.scaleY;
                  if ((ee > 1 || ee < -1) && (Pe == this.scrollDOM || this.hasFocus || Math.max(this.inputState.lastWheelEvent, this.inputState.lastTouchTime) > Date.now() - 100)) {
                    Be += ee, Pe ? Pe.scrollTop += ee : this.win.scrollBy(0, ee), Ee = -1;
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
        if (Me && !Me.empty)
          for (let Qe of this.state.facet(lM)) Qe(Me)
      }
      get themeClasses() {
        return df + " " + (this.state.facet(kf) ? Of : mf) + " " + this.state.facet(Kf)
      }
      updateAttrs() {
        let ee = wf(this, hM, {
            class: "cm-editor" + (this.hasFocus ? " cm-focused " : " ") + this.themeClasses
          }),
          Me = {
            spellcheck: "false",
            autocorrect: "off",
            autocapitalize: "off",
            writingsuggestions: "false",
            translate: "no",
            contenteditable: this.state.facet(zM) ? "true" : "false",
            class: "cm-content",
            style: `${De.tabSize}: ${this.state.tabSize}`,
            role: "textbox",
            "aria-multiline": "true"
          };
        this.state.readOnly && (Me["aria-readonly"] = "true"), wf(this, tM, Me);
        let Pe = this.observer.ignore((() => {
          let Pe = Ae(this.contentDOM, this.contentAttrs, Me),
            Be = Ae(this.dom, this.editorAttrs, ee);
          return Pe || Be
        }));
        return this.editorAttrs = ee, this.contentAttrs = Me, Pe
      }
      showAnnouncements(ee) {
        let Me = !0;
        for (let Pe of ee)
          for (let ee of Pe.effects)
            if (ee.is(nf.announce)) {
              Me && (this.announceDOM.textContent = ""), Me = !1, this.announceDOM.appendChild(document.createElement("div")).textContent = ee.value
            }
      }
      mountStyles() {
        this.styleModules = this.state.facet(FP);
        let ee = this.state.facet(nf.cspNonce);
        fe.b.mount(this.root, this.styleModules.concat(Zf).reverse(), ee ? {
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
            for (let Me = 0; Me < this.measureRequests.length; Me++)
              if (this.measureRequests[Me].key === ee.key) return void(this.measureRequests[Me] = ee);
          this.measureRequests.push(ee)
        }
      }
      plugin(ee) {
        let Me = this.pluginMap.get(ee);
        return (void 0 === Me || Me && Me.plugin != ee) && this.pluginMap.set(ee, Me = this.plugins.find((Me => Me.plugin == ee)) || null), Me && Me.update(this).value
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
      moveByChar(ee, Me, Pe) {
        return zP(this, ee, xP(this, ee, Me, Pe))
      }
      moveByGroup(ee, Me) {
        return zP(this, ee, xP(this, ee, Me, (Me => function(ee, Me, Pe) {
          let fe = ee.state.charCategorizer(Me),
            Ee = fe(Pe);
          return ee => {
            let Me = fe(ee);
            return Ee == Be.j.Space && (Ee = Me), Ee == Me
          }
        }(this, ee.head, Me))))
      }
      visualLineSide(ee, Me) {
        let Pe = this.bidiSpans(ee),
          fe = this.textDirectionAt(ee.from),
          Ee = Pe[Me ? Pe.length - 1 : 0];
        return Be.k.cursor(Ee.side(Me, fe) + ee.from, Ee.forward(!Me, fe) ? 1 : -1)
      }
      moveToLineBoundary(ee, Me) {
        return function(ee, Me, Pe, fe) {
          let Ee = TP(ee, Me.head, Me.assoc || -1),
            Ne = fe && Ee.type == we.Text && (ee.lineWrapping || Ee.widgetLineBreaks) ? ee.coordsAtPos(Me.assoc < 0 && Me.head > Ee.from ? Me.head - 1 : Me.head) : null;
          if (Ne) {
            let Me = ee.dom.getBoundingClientRect(),
              fe = ee.textDirectionAt(Ee.from),
              Qe = ee.posAtCoords({
                x: Pe == (fe == gM.LTR) ? Me.right - 1 : Me.left + 1,
                y: (Ne.top + Ne.bottom) / 2
              });
            if (null != Qe) return Be.k.cursor(Qe, Pe ? -1 : 1)
          }
          return Be.k.cursor(Pe ? Ee.to : Ee.from, Pe ? -1 : 1)
        }(this, ee, Me, !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2])
      }
      moveVertically(ee, Me, Pe) {
        return zP(this, ee, function(ee, Me, Pe, fe) {
          let Ee = Me.head,
            Ne = Pe ? 1 : -1;
          if (Ee == (Pe ? ee.state.doc.length : 0)) return Be.k.cursor(Ee, Me.assoc);
          let Qe, Fe = Me.goalColumn,
            ge = ee.contentDOM.getBoundingClientRect(),
            Ue = ee.coordsAtPos(Ee, Me.assoc || ((Me.empty ? Pe : Me.head == Me.from) ? 1 : -1)),
            Ke = ee.documentTop;
          if (Ue) null == Fe && (Fe = Ue.left - ge.left), Qe = Ne < 0 ? Ue.top : Ue.bottom;
          else {
            let Me = ee.viewState.lineBlockAt(Ee);
            null == Fe && (Fe = Math.min(ge.right - ge.left, ee.defaultCharacterWidth * (Ee - Me.from))), Qe = (Ne < 0 ? Me.top : Me.bottom) + Ke
          }
          let ke = ge.left + Fe,
            ie = ee.viewState.heightOracle.textHeight >> 1,
            de = null !== fe && void 0 !== fe ? fe : ie;
          for (let me = 0;; me += ie) {
            let Me = Qe + (de + me) * Ne,
              fe = cP(ee, {
                x: ke,
                y: Me
              }, !1, Ne);
            if (Pe ? Me > ge.bottom : Me < ge.top) return Be.k.cursor(fe.pos, fe.assoc);
            let Ee = ee.coordsAtPos(fe.pos, fe.assoc),
              Ue = Ee ? (Ee.top + Ee.bottom) / 2 : 0;
            if (!Ee || (Pe ? Ue > Qe : Ue < Qe)) return Be.k.cursor(fe.pos, fe.assoc, void 0, Fe)
          }
        }(this, ee, Me, Pe))
      }
      domAtPos(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return this.docView.domAtPos(ee, Me)
      }
      posAtDOM(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.docView.posFromDOM(ee, Me)
      }
      posAtCoords(ee) {
        let Me = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this.readMeasured();
        let Pe = cP(this, ee, Me);
        return Pe && Pe.pos
      }
      posAndSideAtCoords(ee) {
        let Me = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        return this.readMeasured(), cP(this, ee, Me)
      }
      coordsAtPos(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.readMeasured();
        let Pe = this.docView.coordsAt(ee, Me);
        if (!Pe || Pe.left == Pe.right) return Pe;
        let Be = this.state.doc.lineAt(ee),
          fe = this.bidiSpans(Be);
        return ce(Pe, fe[ZM.find(fe, ee - Be.from, -1, Me)].dir == gM.LTR == Me > 0)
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
        return !this.state.facet(CM) || ee < this.viewport.from || ee > this.viewport.to ? this.textDirection : (this.readMeasured(), this.docView.textDirectionAt(ee))
      }
      get lineWrapping() {
        return this.viewState.heightOracle.lineWrapping
      }
      bidiSpans(ee) {
        if (ee.length > Af) return vM(ee.length);
        let Me, Pe = this.textDirectionAt(ee.from);
        for (let fe of this.bidiCache)
          if (fe.from == ee.from && fe.dir == Pe && (fe.fresh || SM(fe.isolates, Me = EP(this, ee)))) return fe.order;
        Me || (Me = EP(this, ee));
        let Be = bM(ee.text, Pe, Me);
        return this.bidiCache.push(new of(ee.from, ee.to, Pe, Me, !0, Be)), Be
      }
      get hasFocus() {
        var ee;
        return (this.dom.ownerDocument.hasFocus() || De.safari && (null === (ee = this.inputState) || void 0 === ee ? void 0 : ee.lastContextMenu) > Date.now() - 3e4) && this.root.activeElement == this.contentDOM
      }
      focus() {
        this.observer.ignore((() => {
          PM(this.contentDOM), this.docView.updateSelection()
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
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        var Pe, fe, Ee, Ne;
        return xM.of(new TM("number" == typeof ee ? Be.k.cursor(ee) : ee, null !== (Pe = Me.y) && void 0 !== Pe ? Pe : "nearest", null !== (fe = Me.x) && void 0 !== fe ? fe : "nearest", null !== (Ee = Me.yMargin) && void 0 !== Ee ? Ee : 5, null !== (Ne = Me.xMargin) && void 0 !== Ne ? Ne : 5))
      }
      scrollSnapshot() {
        let {
          scrollTop: ee,
          scrollLeft: Me
        } = this.scrollDOM, Pe = this.viewState.scrollAnchorAt(ee);
        return xM.of(new TM(Be.k.cursor(Pe.from), "start", "start", Pe.top - ee, Me, !0))
      }
      setTabFocusMode(ee) {
        null == ee ? this.inputState.tabFocusMode = this.inputState.tabFocusMode < 0 ? 0 : -1 : "boolean" == typeof ee ? this.inputState.tabFocusMode = ee ? 0 : -1 : 0 != this.inputState.tabFocusMode && (this.inputState.tabFocusMode = Date.now() + ee)
      }
      static domEventHandlers(ee) {
        return jM.define((() => ({})), {
          eventHandlers: ee
        })
      }
      static domEventObservers(ee) {
        return jM.define((() => ({})), {
          eventObservers: ee
        })
      }
      static theme(ee, Me) {
        let Pe = fe.b.newName(),
          Be = [Kf.of(Pe), FP.of(uf(`.${Pe}`, ee))];
        return Me && Me.dark && Be.push(kf.of(!0)), Be
      }
      static baseTheme(ee) {
        return Be.v.lowest(FP.of(uf("." + df, ee, Rf)))
      }
      static findFromDOM(ee) {
        var Me;
        let Pe = ee.querySelector(".cm-content"),
          Be = Pe && kP.get(Pe) || kP.get(ee);
        return (null === (Me = null === Be || void 0 === Be ? void 0 : Be.root) || void 0 === Me ? void 0 : Me.view) || null
      }
    }
    nf.styleModule = FP, nf.inputHandler = GM, nf.clipboardInputFilter = yM, nf.clipboardOutputFilter = LM, nf.scrollHandler = YM, nf.focusChangeEffect = VM, nf.perLineTextDirection = CM, nf.exceptionSink = XM, nf.updateListener = lM, nf.editable = zM, nf.mouseSelectionStyle = JM, nf.dragMovesSelection = wM, nf.clickAddsSelectionRange = oM, nf.AM = eP, nf.blockWrappers = MP, nf.outerDecorations = PP, nf.atomicRanges = BP, nf.bidiIsolatedRanges = fP, nf.cursorScrollMargin = Be.q.define({
      combine: ee => {
        let Me = 5,
          Pe = 5;
        for (let Be of ee) "number" == typeof Be ? Me = Pe = Be : ({
          x: Me,
          y: Pe
        } = Be);
        return {
          x: Me,
          y: Pe
        }
      }
    }), nf.scrollMargins = NP, nf.darkTheme = kf, nf.cspNonce = Be.q.define({
      combine: ee => ee.length ? ee[0] : ""
    }), nf.contentAttributes = tM, nf.editorAttributes = hM, nf.lineWrapping = nf.contentAttributes.of({
      class: "cm-lineWrapping"
    }), nf.announce = Be.G.define();
    const Af = 4096,
      af = {};
    class of {
      constructor(ee, Me, Pe, Be, fe, Ee) {
        this.from = ee, this.to = Me, this.dir = Pe, this.isolates = Be, this.fresh = fe, this.order = Ee
      }
      static update(ee, Me) {
        if (Me.empty && !ee.some((ee => ee.fresh))) return ee;
        let Pe = [],
          Be = ee.length ? ee[ee.length - 1].dir : gM.LTR;
        for (let fe = Math.max(0, ee.length - 10); fe < ee.length; fe++) {
          let Ee = ee[fe];
          Ee.dir != Be || Me.touchesRange(Ee.from, Ee.to) || Pe.push(new of(Me.mapPos(Ee.from, 1), Me.mapPos(Ee.to, -1), Ee.dir, Ee.isolates, !1, Ee.order))
        }
        return Pe
      }
    }

    function wf(ee, Me, Pe) {
      for (let Be = ee.state.facet(Me), fe = Be.length - 1; fe >= 0; fe--) {
        let Me = Be[fe],
          Ee = "function" == typeof Me ? Me(ee) : Me;
        Ee && be(Ee, Pe)
      }
      return Pe
    }
    const Jf = De.mac ? "mac" : De.windows ? "win" : De.linux ? "linux" : "key";

    function Xf(ee, Me, Pe) {
      return Me.altKey && (ee = "Alt-" + ee), Me.ctrlKey && (ee = "Ctrl-" + ee), Me.metaKey && (ee = "Meta-" + ee), !1 !== Pe && Me.shiftKey && (ee = "Shift-" + ee), ee
    }
    const lf = Be.v.default(nf.domEventHandlers({
        keydown: (ee, Me) => Tf(yf(Me.state), ee, Me, "editor")
      })),
      Gf = Be.q.define({
        enables: lf
      }),
      Vf = new WeakMap;

    function yf(ee) {
      let Me = ee.facet(Gf),
        Pe = Vf.get(Me);
      return Pe || Vf.set(Me, Pe = function(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Jf,
          Pe = Object.create(null),
          Be = Object.create(null),
          fe = (ee, Me) => {
            let Pe = Be[ee];
            if (null == Pe) Be[ee] = Me;
            else if (Pe != Me) throw new Error("Key binding " + ee + " is used both as a regular binding and as a multi-stroke prefix")
          },
          Ee = (ee, Be, Ee, Ne, Qe) => {
            var Fe, ge;
            let Ue = Pe[ee] || (Pe[ee] = Object.create(null)),
              Ke = Be.split(/ (?!$)/).map((ee => function(ee, Me) {
                const Pe = ee.split(/-(?!$)/);
                let Be, fe, Ee, Ne, Qe = Pe[Pe.length - 1];
                "Space" == Qe && (Qe = " ");
                for (let Fe = 0; Fe < Pe.length - 1; ++Fe) {
                  const ee = Pe[Fe];
                  if (/^(cmd|meta|m)$/i.test(ee)) Ne = !0;
                  else if (/^a(lt)?$/i.test(ee)) Be = !0;
                  else if (/^(c|ctrl|control)$/i.test(ee)) fe = !0;
                  else if (/^s(hift)?$/i.test(ee)) Ee = !0;
                  else {
                    if (!/^mod$/i.test(ee)) throw new Error("Unrecognized modifier name: " + ee);
                    "mac" == Me ? Ne = !0 : fe = !0
                  }
                }
                return Be && (Qe = "Alt-" + Qe), fe && (Qe = "Ctrl-" + Qe), Ne && (Qe = "Meta-" + Qe), Ee && (Qe = "Shift-" + Qe), Qe
              }(ee, Me)));
            for (let Me = 1; Me < Ke.length; Me++) {
              let Pe = Ke.slice(0, Me).join(" ");
              fe(Pe, !0), Ue[Pe] || (Ue[Pe] = {
                preventDefault: !0,
                stopPropagation: !1,
                run: [Me => {
                  let Be = Cf = {
                    view: Me,
                    prefix: Pe,
                    scope: ee
                  };
                  return setTimeout((() => {
                    Cf == Be && (Cf = null)
                  }), Wf), !0
                }]
              })
            }
            let ke = Ke.join(" ");
            fe(ke, !1);
            let ie = Ue[ke] || (Ue[ke] = {
              preventDefault: !1,
              stopPropagation: !1,
              run: (null === (ge = null === (Fe = Ue._any) || void 0 === Fe ? void 0 : Fe.run) || void 0 === ge ? void 0 : ge.slice()) || []
            });
            Ee && ie.run.push(Ee), Ne && (ie.preventDefault = !0), Qe && (ie.stopPropagation = !0)
          };
        for (let Ne of ee) {
          let ee = Ne.scope ? Ne.scope.split(" ") : ["editor"];
          if (Ne.any)
            for (let Me of ee) {
              let ee = Pe[Me] || (Pe[Me] = Object.create(null));
              ee._any || (ee._any = {
                preventDefault: !1,
                stopPropagation: !1,
                run: []
              });
              let {
                any: Be
              } = Ne;
              for (let Me in ee) ee[Me].run.push((ee => Be(ee, Yf)))
            }
          let Be = Ne[Me] || Ne.key;
          if (Be)
            for (let Me of ee) Ee(Me, Be, Ne.run, Ne.preventDefault, Ne.stopPropagation), Ne.shift && Ee(Me, "Shift-" + Be, Ne.shift, Ne.preventDefault, Ne.stopPropagation)
        }
        return Pe
      }(Me.reduce(((ee, Me) => ee.concat(Me)), []))), Pe
    }

    function Lf(ee, Me, Pe) {
      return Tf(yf(ee.state), Me, ee, Pe)
    }
    let Cf = null;
    const Wf = 4e3;
    let Yf = null;

    function Tf(ee, Me, Pe, fe) {
      Yf = Me;
      let ge = function(ee) {
          var Me = !(Qe && ee.metaKey && ee.shiftKey && !ee.ctrlKey && !ee.altKey || Fe && ee.shiftKey && ee.key && 1 == ee.key.length || "Unidentified" == ee.key) && ee.key || (ee.shiftKey ? Ne : Ee)[ee.keyCode] || ee.key || "Unidentified";
          return "Esc" == Me && (Me = "Escape"), "Del" == Me && (Me = "Delete"), "Left" == Me && (Me = "ArrowLeft"), "Up" == Me && (Me = "ArrowUp"), "Right" == Me && (Me = "ArrowRight"), "Down" == Me && (Me = "ArrowDown"), Me
        }(Me),
        Ue = (0, Be.P)(ge, 0),
        Ke = (0, Be.T)(Ue) == ge.length && " " != ge,
        ke = "",
        ie = !1,
        de = !1,
        me = !1;
      Cf && Cf.view == Pe && Cf.scope == fe && (ke = Cf.prefix + " ", iB.indexOf(Me.keyCode) < 0 && (de = !0, Cf = null));
      let Oe, Re, ue = new Set,
        Ze = ee => {
          if (ee) {
            for (let Me of ee.run)
              if (!ue.has(Me) && (ue.add(Me), Me(Pe))) return ee.stopPropagation && (me = !0), !0;
            ee.preventDefault && (ee.stopPropagation && (me = !0), de = !0)
          }
          return !1
        },
        Se = ee[fe];
      return Se && (Ze(Se[ke + Xf(ge, Me, !Ke)]) ? ie = !0 : !Ke || !(Me.altKey || Me.metaKey || Me.ctrlKey) || De.windows && Me.ctrlKey && Me.altKey || De.mac && Me.altKey && !Me.ctrlKey && !Me.metaKey || !(Oe = Ee[Me.keyCode]) || Oe == ge ? Ke && Me.shiftKey && Ze(Se[ke + Xf(ge, Me, !0)]) && (ie = !0) : (Ze(Se[ke + Xf(Oe, Me, !0)]) || Me.shiftKey && (Re = Ne[Me.keyCode]) != ge && Re != Oe && Ze(Se[ke + Xf(Re, Me, !1)])) && (ie = !0), !ie && Ze(Se._any) && (ie = !0)), de && (ie = !0), ie && me && Me.stopPropagation(), Yf = null, ie
    }
    class xf {
      constructor(ee, Me, Pe, Be, fe) {
        this.className = ee, this.left = Me, this.top = Pe, this.width = Be, this.height = fe
      }
      draw() {
        let ee = document.createElement("div");
        return ee.className = this.className, this.adjust(ee), ee
      }
      update(ee, Me) {
        return Me.className == this.className && (this.adjust(ee), !0)
      }
      adjust(ee) {
        ee.style.left = this.left + "px", ee.style.top = this.top + "px", null != this.width && (ee.style.width = this.width + "px"), ee.style.height = this.height + "px"
      }
      eq(ee) {
        return this.left == ee.left && this.top == ee.top && this.width == ee.width && this.height == ee.height && this.className == ee.className
      }
      static forRange(ee, Me, Pe) {
        if (Pe.empty) {
          let Be = ee.coordsAtPos(Pe.head, Pe.assoc || 1);
          if (!Be) return [];
          let fe = Hf(ee);
          return [new xf(Me, Be.left - fe.left, Be.top - fe.top, null, Be.bottom - Be.top)]
        }
        return function(ee, Me, Pe) {
          if (Pe.to <= ee.viewport.from || Pe.from >= ee.viewport.to) return [];
          let Be = Math.max(Pe.from, ee.viewport.from),
            fe = Math.min(Pe.to, ee.viewport.to),
            Ee = ee.textDirection == gM.LTR,
            Ne = ee.contentDOM,
            Qe = Ne.getBoundingClientRect(),
            Fe = Hf(ee),
            ge = Ne.querySelector(".cm-line"),
            Ue = ge && window.getComputedStyle(ge),
            Ke = Qe.left + (Ue ? parseInt(Ue.paddingLeft) + Math.min(0, parseInt(Ue.textIndent)) : 0),
            ke = Qe.right - (Ue ? parseInt(Ue.paddingRight) : 0),
            ie = TP(ee, Be, 1),
            de = TP(ee, fe, -1),
            me = ie.type == we.Text ? ie : null,
            Oe = de.type == we.Text ? de : null;
          me && (ee.lineWrapping || ie.widgetLineBreaks) && (me = qf(ee, Be, 1, me));
          Oe && (ee.lineWrapping || de.widgetLineBreaks) && (Oe = qf(ee, fe, -1, Oe));
          if (me && Oe && me.from == Oe.from && me.to == Oe.to) return ue(Ze(Pe.from, Pe.to, me));
          {
            let Me = me ? Ze(Pe.from, null, me) : Se(ie, !1),
              Be = Oe ? Ze(null, Pe.to, Oe) : Se(de, !0),
              fe = [];
            return (me || ie).to < (Oe || de).from - (me && Oe ? 1 : 0) || ie.widgetLineBreaks > 1 && Me.bottom + ee.defaultLineHeight / 2 < Be.top ? fe.push(Re(Ke, Me.bottom, ke, Be.top)) : Me.bottom < Be.top && ee.elementAtHeight((Me.bottom + Be.top) / 2).type == we.Text && (Me.bottom = Be.top = (Me.bottom + Be.top) / 2), ue(Me).concat(fe).concat(ue(Be))
          }

          function Re(ee, Pe, Be, fe) {
            return new xf(Me, ee - Fe.left, Pe - Fe.top, Math.max(0, Be - ee), fe - Pe)
          }

          function ue(ee) {
            let {
              top: Me,
              bottom: Pe,
              horizontal: Be
            } = ee, fe = [];
            for (let Ee = 0; Ee < Be.length; Ee += 2) fe.push(Re(Be[Ee], Me, Be[Ee + 1], Pe));
            return fe
          }

          function Ze(Me, Pe, Be) {
            let fe = 1e9,
              Ne = -1e9,
              Qe = [];

            function Fe(Me, Pe, Fe, ge, Ue) {
              let ie = ee.coordsAtPos(Me, Me == Be.to ? -2 : 2),
                de = ee.coordsAtPos(Fe, Fe == Be.from ? 2 : -2);
              ie && de && (fe = Math.min(ie.top, de.top, fe), Ne = Math.max(ie.bottom, de.bottom, Ne), Ue == gM.LTR ? Qe.push(Ee && Pe ? Ke : ie.left, Ee && ge ? ke : de.right) : Qe.push(!Ee && ge ? Ke : de.left, !Ee && Pe ? ke : ie.right))
            }
            let ge = null !== Me && void 0 !== Me ? Me : Be.from,
              Ue = null !== Pe && void 0 !== Pe ? Pe : Be.to;
            for (let Ee of ee.ePe)
              if (Ee.to > ge && Ee.from < Ue)
                for (let Be = Math.max(Ee.from, ge), fe = Math.min(Ee.to, Ue);;) {
                  let Ee = ee.state.doc.lineAt(Be);
                  for (let Ne of ee.bidiSpans(Ee)) {
                    let ee = Ne.from + Ee.from,
                      Qe = Ne.to + Ee.from;
                    if (ee >= fe) break;
                    Qe > Be && Fe(Math.max(ee, Be), null == Me && ee <= ge, Math.min(Qe, fe), null == Pe && Qe >= Ue, Ne.dir)
                  }
                  if (Be = Ee.to + 1, Be >= fe) break
                }
            return 0 == Qe.length && Fe(ge, null == Me, Ue, null == Pe, ee.textDirection), {
              top: fe,
              bottom: Ne,
              horizontal: Qe
            }
          }

          function Se(ee, Me) {
            let Pe = Qe.top + (Me ? ee.top : ee.bottom);
            return {
              top: Pe,
              bottom: Pe,
              horizontal: []
            }
          }
        }(ee, Me, Pe)
      }
    }

    function Hf(ee) {
      let Me = ee.scrollDOM.getBoundingClientRect();
      return {
        left: (ee.textDirection == gM.LTR ? Me.left : Me.right - ee.scrollDOM.clientWidth * ee.scaleX) - ee.scrollDOM.scrollLeft * ee.scaleX,
        top: Me.top - ee.scrollDOM.scrollTop * ee.scaleY
      }
    }

    function qf(ee, Me, Pe, Be) {
      let fe = ee.coordsAtPos(Me, 2 * Pe);
      if (!fe) return Be;
      let Ee = ee.dom.getBoundingClientRect(),
        Ne = (fe.top + fe.bottom) / 2,
        Qe = ee.posAtCoords({
          x: Ee.left + 1,
          y: Ne
        }),
        Fe = ee.posAtCoords({
          x: Ee.right - 1,
          y: Ne
        });
      return null == Qe || null == Fe ? Be : {
        from: Math.max(Be.from, Math.min(Qe, Fe)),
        to: Math.min(Be.to, Math.max(Qe, Fe))
      }
    }
    class zf {
      constructor(ee, Me) {
        this.view = ee, this.layer = Me, this.drawn = [], this.scaleX = 1, this.scaleY = 1, this.measureReq = {
          read: this.measure.bind(this),
          write: this.draw.bind(this)
        }, this.dom = ee.scrollDOM.appendChild(document.createElement("div")), this.dom.classList.add("cm-layer"), Me.above && this.dom.classList.add("cm-layer-above"), Me.class && this.dom.classList.add(Me.class), this.scale(), this.dom.setAttribute("aria-hidden", "true"), this.setOrder(ee.state), ee.requestMeasure(this.measureReq), Me.mount && Me.mount(this.dom, ee)
      }
      update(ee) {
        ee.startState.facet(pf) != ee.state.facet(pf) && this.setOrder(ee.state), (this.layer.update(ee, this.dom) || ee.geometryChanged) && (this.scale(), ee.view.requestMeasure(this.measureReq))
      }
      docViewUpdate(ee) {
        !1 !== this.layer.updateOnDocViewUpdate && ee.requestMeasure(this.measureReq)
      }
      setOrder(ee) {
        let Me = 0,
          Pe = ee.facet(pf);
        for (; Me < Pe.length && Pe[Me] != this.layer;) Me++;
        this.dom.style.zIndex = String((this.layer.above ? 150 : -1) - Me)
      }
      measure() {
        return this.layer.markers(this.view)
      }
      scale() {
        let {
          scaleX: ee,
          scaleY: Me
        } = this.view;
        ee == this.scaleX && Me == this.scaleY || (this.scaleX = ee, this.scaleY = Me, this.dom.style.transform = `scale(${1/ee}, ${1/Me})`)
      }
      draw(ee) {
        if (ee.length != this.drawn.length || ee.some(((ee, Me) => {
            return Pe = ee, Be = this.drawn[Me], !(Pe.constructor == Be.constructor && Pe.eq(Be));
            var Pe, Be
          }))) {
          let Me = this.dom.firstChild,
            Pe = 0;
          for (let Be of ee) Be.update && Me && Be.constructor && this.drawn[Pe].constructor && Be.update(Me, this.drawn[Pe]) ? (Me = Me.nextSibling, Pe++) : this.dom.insertBefore(Be.draw(), Me);
          for (; Me;) {
            let ee = Me.nextSibling;
            Me.remove(), Me = ee
          }
          this.drawn = ee, De.webkit && (this.dom.style.display = this.dom.firstChild ? "" : "none")
        }
      }
      destroy() {
        this.layer.destroy && this.layer.destroy(this.dom, this.view), this.dom.remove()
      }
    }
    const pf = Be.q.define();

    function jf(ee) {
      return [jM.define((Me => new zf(Me, ee))), pf.of(ee)]
    }
    const sf = Be.q.define({
      combine: ee => (0, Be.V)(ee, {
        cursorBlinkRate: 1200,
        drawRangeCursor: !0,
        iosSelectionHandles: !0
      }, {
        cursorBlinkRate: (ee, Me) => Math.min(ee, Me),
        drawRangeCursor: (ee, Me) => ee || Me
      })
    });

    function hf() {
      let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [sf.of(ee), eE, PE, BE, WM.of(!0)]
    }

    function tf(ee) {
      return ee.startState.facet(sf) != ee.state.facet(sf)
    }
    const eE = jf({
      above: !0,
      markers(ee) {
        let {
          state: Me
        } = ee, Pe = Me.facet(sf), fe = [];
        for (let Ee of Me.selection.OO) {
          let Ne = Ee == Me.selection.main;
          if (Ee.empty || Pe.drawRangeCursor && !(Ne && De.ios && Pe.iosSelectionHandles)) {
            let Me = Ne ? "cm-cursor cm-cursor-primary" : "cm-cursor cm-cursor-secondary",
              Pe = Ee.empty ? Ee : Be.k.cursor(Ee.head, Ee.assoc);
            for (let Be of xf.forRange(ee, Me, Pe)) fe.push(Be)
          }
        }
        return fe
      },
      update(ee, Me) {
        ee.transactions.some((ee => ee.selection)) && (Me.style.animationName = "cm-blink" == Me.style.animationName ? "cm-blink2" : "cm-blink");
        let Pe = tf(ee);
        return Pe && ME(ee.state, Me), ee.docChanged || ee.selectionSet || Pe
      },
      mount(ee, Me) {
        ME(Me.state, ee)
      },
      class: "cm-cursorLayer"
    });

    function ME(ee, Me) {
      Me.style.animationDuration = ee.facet(sf).cursorBlinkRate + "ms"
    }
    const PE = jf({
        above: !1,
        markers(ee) {
          let Me = [],
            {
              main: Pe,
              OO: fe
            } = ee.state.selection;
          for (let Be of fe)
            if (!Be.empty)
              for (let Pe of xf.forRange(ee, "cm-selectionBackground", Be)) Me.push(Pe);
          if (De.ios && !Pe.empty && ee.state.facet(sf).iosSelectionHandles) {
            for (let fe of xf.forRange(ee, "cm-selectionHandle cm-selectionHandle-start", Be.k.cursor(Pe.from, 1))) Me.push(fe);
            for (let fe of xf.forRange(ee, "cm-selectionHandle cm-selectionHandle-end", Be.k.cursor(Pe.to, 1))) Me.push(fe)
          }
          return Me
        },
        update: (ee, Me) => ee.docChanged || ee.selectionSet || ee.viewportChanged || tf(ee),
        class: "cm-selectionLayer"
      }),
      BE = Be.v.highest(nf.theme({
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
      fE = Be.G.define({
        map: (ee, Me) => null == ee ? null : Me.mapPos(ee)
      }),
      EE = Be.J.define({
        create: () => null,
        update: (ee, Me) => (null != ee && (ee = Me.changes.mapPos(ee)), Me.effects.reduce(((ee, Me) => Me.is(fE) ? Me.value : ee), ee))
      }),
      NE = jM.fromClass(class {
        constructor(ee) {
          this.view = ee, this.cursor = null, this.measureReq = {
            read: this.readPos.bind(this),
            write: this.drawCursor.bind(this)
          }
        }
        update(ee) {
          var Me;
          let Pe = ee.state.field(EE);
          null == Pe ? null != this.cursor && (null === (Me = this.cursor) || void 0 === Me || Me.remove(), this.cursor = null) : (this.cursor || (this.cursor = this.view.scrollDOM.appendChild(document.createElement("div")), this.cursor.className = "cm-dropCursor"), (ee.startState.field(EE) != Pe || ee.docChanged || ee.geometryChanged) && this.view.requestMeasure(this.measureReq))
        }
        readPos() {
          let {
            view: ee
          } = this, Me = ee.state.field(EE), Pe = null != Me && ee.coordsAtPos(Me);
          if (!Pe) return null;
          let Be = ee.scrollDOM.getBoundingClientRect();
          return {
            left: Pe.left - Be.left + ee.scrollDOM.scrollLeft * ee.scaleX,
            top: Pe.top - Be.top + ee.scrollDOM.scrollTop * ee.scaleY,
            height: Pe.bottom - Pe.top
          }
        }
        drawCursor(ee) {
          if (this.cursor) {
            let {
              scaleX: Me,
              scaleY: Pe
            } = this.view;
            ee ? (this.cursor.style.left = ee.left / Me + "px", this.cursor.style.top = ee.top / Pe + "px", this.cursor.style.height = ee.height / Pe + "px") : this.cursor.style.left = "-100000px"
          }
        }
        destroy() {
          this.cursor && this.cursor.remove()
        }
        setDropPos(ee) {
          this.view.state.field(EE) != ee && this.view.dispatch({
            effects: fE.of(ee)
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

    function QE() {
      return [EE, NE]
    }

    function FE(ee, Me, Pe, Be, fe) {
      Me.lastIndex = 0;
      for (let Ee, Ne = ee.iterRange(Pe, Be), Qe = Pe; !Ne.next().done; Qe += Ne.value.length)
        if (!Ne.lineBreak)
          for (; Ee = Me.exec(Ne.value);) fe(Qe + Ee.index, Ee)
    }
    class gE {
      constructor(ee) {
        const {
          regexp: Me,
          decoration: Pe,
          decorate: Be,
          boundary: fe,
          maxLength: Ee = 1e3
        } = ee;
        if (!Me.global) throw new RangeError("The regular expression given to MatchDecorator should have its 'g' flag set");
        if (this.regexp = Me, Be) this.addMatch = (ee, Me, Pe, fe) => Be(fe, Pe, Pe + ee[0].length, ee, Me);
        else if ("function" == typeof Pe) this.addMatch = (ee, Me, Be, fe) => {
          let Ee = Pe(ee, Me, Be);
          Ee && fe(Be, Be + ee[0].length, Ee)
        };
        else {
          if (!Pe) throw new RangeError("Either 'decorate' or 'decoration' should be provided to MatchDecorator");
          this.addMatch = (ee, Me, Be, fe) => fe(Be, Be + ee[0].length, Pe)
        }
        this.boundary = fe, this.maxLength = Ee
      }
      createDeco(ee) {
        let Me = new Be.y,
          Pe = Me.add.bind(Me);
        for (let {
            from: Be,
            to: fe
          }
          of
          function(ee, Me) {
            let Pe = ee.ePe;
            if (1 == Pe.length && Pe[0].from == ee.viewport.from && Pe[0].to == ee.viewport.to) return Pe;
            let Be = [];
            for (let {
                from: fe,
                to: Ee
              }
              of Pe) fe = Math.max(ee.state.doc.lineAt(fe).from, fe - Me), Ee = Math.min(ee.state.doc.lineAt(Ee).to, Ee + Me), Be.length && Be[Be.length - 1].to >= fe ? Be[Be.length - 1].to = Ee : Be.push({
              from: fe,
              to: Ee
            });
            return Be
          }(ee, this.maxLength)) FE(ee.state.doc, this.regexp, Be, fe, ((Me, Be) => this.addMatch(Be, ee, Me, Pe)));
        return Me.finish()
      }
      updateDeco(ee, Me) {
        let Pe = 1e9,
          Be = -1;
        return ee.docChanged && ee.changes.iterChanges(((Me, fe, Ee, Ne) => {
          Ne >= ee.view.viewport.from && Ee <= ee.view.viewport.to && (Pe = Math.min(Ee, Pe), Be = Math.max(Ne, Be))
        })), ee.viewportMoved || Be - Pe > 1e3 ? this.createDeco(ee.view) : Be > -1 ? this.updateRange(ee.view, Me.map(ee.changes), Pe, Be) : Me
      }
      updateRange(ee, Me, Pe, Be) {
        for (let fe of ee.ePe) {
          let Ee = Math.max(fe.from, Pe),
            Ne = Math.min(fe.to, Be);
          if (Ne >= Ee) {
            let Pe = ee.state.doc.lineAt(Ee),
              Be = Pe.to < Ne ? ee.state.doc.lineAt(Ne) : Pe,
              Qe = Math.max(fe.from, Pe.from),
              Fe = Math.min(fe.to, Be.to);
            if (this.boundary) {
              for (; Ee > Pe.from; Ee--)
                if (this.boundary.test(Pe.text[Ee - 1 - Pe.from])) {
                  Qe = Ee;
                  break
                } for (; Ne < Be.to; Ne++)
                if (this.boundary.test(Be.text[Ne - Be.from])) {
                  Fe = Ne;
                  break
                }
            }
            let ge, Ue = [],
              Ke = (ee, Me, Pe) => Ue.push(Pe.range(ee, Me));
            if (Pe == Be)
              for (this.regexp.lastIndex = Qe - Pe.from;
                (ge = this.regexp.exec(Pe.text)) && ge.index < Fe - Pe.from;) this.addMatch(ge, ee, ge.index + Pe.from, Ke);
            else FE(ee.state.doc, this.regexp, Qe, Fe, ((Me, Pe) => this.addMatch(Pe, ee, Me, Ke)));
            Me = Me.update({
              filterFrom: Qe,
              filterTo: Fe,
              filter: (ee, Me) => ee < Qe || Me > Fe,
              add: Ue
            })
          }
        }
        return Me
      }
    }
    const UE = null != /x/.unicode ? "gu" : "g",
      KE = new RegExp("[\0-\b\n-\x1f\x7f-\x9f\xad\u061c\u200b\u200e\u200f\u2028\u2029\u202d\u202e\u2066\u2067\u2069\ufeff\ufff9-\ufffc]", UE),
      kE = {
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
    let iE = null;
    const dE = Be.q.define({
      combine(ee) {
        let Me = (0, Be.V)(ee, {
          render: null,
          specialChars: KE,
          addSpecialChars: null
        });
        return (Me.replaceTabs = ! function() {
          var ee;
          if (null == iE && "undefined" != typeof document && document.body) {
            let Me = document.body.style;
            iE = null != (null !== (ee = Me.tabSize) && void 0 !== ee ? ee : Me.MozTabSize)
          }
          return iE || !1
        }()) && (Me.specialChars = new RegExp("\t|" + Me.specialChars.source, UE)), Me.addSpecialChars && (Me.specialChars = new RegExp(Me.specialChars.source + "|" + Me.addSpecialChars.source, UE)), Me
      }
    });

    function mE() {
      let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [dE.of(ee), OE || (OE = jM.fromClass(class {
        constructor(ee) {
          this.view = ee, this.AM = Je.none, this.decorationCache = Object.create(null), this.decorator = this.makeDecorator(ee.state.facet(dE)), this.AM = this.decorator.createDeco(ee)
        }
        makeDecorator(ee) {
          return new gE({
            regexp: ee.specialChars,
            decoration: (Me, Pe, fe) => {
              let {
                doc: Ee
              } = Pe.state, Ne = (0, Be.P)(Me[0], 0);
              if (9 == Ne) {
                let ee = Ee.lineAt(fe),
                  Me = Pe.state.tabSize,
                  Ne = (0, Be.Z)(ee.text, Me, fe - ee.from);
                return Je.replace({
                  widget: new uE((Me - Ne % Me) * this.view.defaultCharacterWidth / this.view.scaleX)
                })
              }
              return this.decorationCache[Ne] || (this.decorationCache[Ne] = Je.replace({
                widget: new RE(ee, Ne)
              }))
            },
            boundary: ee.replaceTabs ? void 0 : /[^]/
          })
        }
        update(ee) {
          let Me = ee.state.facet(dE);
          ee.startState.facet(dE) != Me ? (this.decorator = this.makeDecorator(Me), this.AM = this.decorator.createDeco(ee.view)) : this.AM = this.decorator.updateDeco(ee, this.AM)
        }
      }, {
        AM: ee => ee.AM
      }))]
    }
    let OE = null;
    class RE extends oe {
      constructor(ee, Me) {
        super(), this.options = ee, this.code = Me
      }
      eq(ee) {
        return ee.code == this.code
      }
      toDOM(ee) {
        let Me = function(ee) {
            return ee >= 32 ? "\u2022" : 10 == ee ? "\u2424" : String.fromCharCode(9216 + ee)
          }(this.code),
          Pe = ee.state.phrase("Control character") + " " + (kE[this.code] || "0x" + this.code.toString(16)),
          Be = this.options.render && this.options.render(this.code, Pe, Me);
        if (Be) return Be;
        let fe = document.createElement("span");
        return fe.textContent = Me, fe.title = Pe, fe.setAttribute("aria-label", Pe), fe.className = "cm-specialChar", fe
      }
      ignoreEvent() {
        return !1
      }
    }
    class uE extends oe {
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

    function ZE() {
      return rE
    }
    const SE = Je.line({
        class: "cm-activeLine"
      }),
      rE = jM.fromClass(class {
        constructor(ee) {
          this.AM = this.getDeco(ee)
        }
        update(ee) {
          (ee.docChanged || ee.selectionSet) && (this.AM = this.getDeco(ee.view))
        }
        getDeco(ee) {
          let Me = -1,
            Pe = [];
          for (let Be of ee.state.selection.OO) {
            let fe = ee.lineBlockAt(Be.head);
            fe.from > Me && (Pe.push(SE.range(fe.from)), Me = fe.from)
          }
          return Je.set(Pe)
        }
      }, {
        AM: ee => ee.AM
      });
    class IE extends oe {
      constructor(ee) {
        super(), this.content = ee
      }
      toDOM(ee) {
        let Me = document.createElement("span");
        return Me.className = "cm-placeholder", Me.style.pointerEvents = "none", Me.appendChild("string" == typeof this.content ? document.createTextNode(this.content) : "function" == typeof this.content ? this.content(ee) : this.content.cloneNode(!0)), Me.setAttribute("aria-hidden", "true"), Me
      }
      coordsAt(ee) {
        let Me = ee.firstChild ? Te(ee.firstChild) : [];
        if (!Me.length) return null;
        let Pe = window.getComputedStyle(ee.parentNode),
          Be = ce(Me[0], "rtl" != Pe.direction),
          fe = parseInt(Pe.lineHeight);
        return Be.bottom - Be.top > 1.5 * fe ? {
          left: Be.left,
          right: Be.right,
          top: Be.top,
          bottom: Be.top + fe
        } : Be
      }
      ignoreEvent() {
        return !1
      }
    }

    function DE(ee) {
      let Me = jM.fromClass(class {
        constructor(Me) {
          this.view = Me, this.placeholder = ee ? Je.set([Je.widget({
            widget: new IE(ee),
            side: 1
          }).range(0)]) : Je.none
        }
        get AM() {
          return this.view.state.doc.length ? Je.none : this.placeholder
        }
      }, {
        AM: ee => ee.AM
      });
      return "string" == typeof ee ? [Me, nf.contentAttributes.of({
        "aria-placeholder": ee
      })] : Me
    }
    const bE = 2e3;

    function vE(ee, Me) {
      let Pe = ee.posAtCoords({
          x: Me.clientX,
          y: Me.clientY
        }, !1),
        fe = ee.state.doc.lineAt(Pe),
        Ee = Pe - fe.from,
        Ne = Ee > bE ? -1 : Ee == fe.length ? function(ee, Me) {
          let Pe = ee.coordsAtPos(ee.viewport.from);
          return Pe ? Math.round(Math.abs((Pe.left - Me) / ee.defaultCharacterWidth)) : -1
        }(ee, Me.clientX) : (0, Be.Z)(fe.text, ee.state.tabSize, Pe - fe.from);
      return {
        line: fe.number,
        col: Ne,
        off: Ee
      }
    }

    function nE(ee, Me) {
      let Pe = vE(ee, Me),
        fe = ee.state.selection;
      return Pe ? {
        update(ee) {
          if (ee.docChanged) {
            let Me = ee.changes.mapPos(ee.startState.doc.line(Pe.line).from),
              Be = ee.state.doc.lineAt(Me);
            Pe = {
              line: Be.number,
              col: Pe.col,
              off: Math.min(Pe.off, Be.length)
            }, fe = fe.map(ee.changes)
          }
        },
        get(Me, Ee, Ne) {
          let Qe = vE(ee, Me);
          if (!Qe) return fe;
          let Fe = function(ee, Me, Pe) {
            let fe = Math.min(Me.line, Pe.line),
              Ee = Math.max(Me.line, Pe.line),
              Ne = [];
            if (Me.off > bE || Pe.off > bE || Me.col < 0 || Pe.col < 0) {
              let Qe = Math.min(Me.off, Pe.off),
                Fe = Math.max(Me.off, Pe.off);
              for (let Me = fe; Me <= Ee; Me++) {
                let Pe = ee.doc.line(Me);
                Pe.length <= Fe && Ne.push(Be.k.range(Pe.from + Qe, Pe.to + Fe))
              }
            } else {
              let Qe = Math.min(Me.col, Pe.col),
                Fe = Math.max(Me.col, Pe.col);
              for (let Me = fe; Me <= Ee; Me++) {
                let Pe = ee.doc.line(Me),
                  fe = (0, Be.fb)(Pe.text, Qe, ee.tabSize, !0);
                if (fe < 0) Ne.push(Be.k.cursor(Pe.to));
                else {
                  let Me = (0, Be.fb)(Pe.text, Fe, ee.tabSize);
                  Ne.push(Be.k.range(Pe.from + fe, Pe.from + Me))
                }
              }
            }
            return Ne
          }(ee.state, Pe, Qe);
          return Fe.length ? Ne ? Be.k.create(Fe.concat(fe.OO)) : Be.k.create(Fe) : fe
        }
      } : null
    }

    function AE(ee) {
      let Me = (null === ee || void 0 === ee ? void 0 : ee.eventFilter) || (ee => ee.altKey && 0 == ee.button);
      return nf.mouseSelectionStyle.of(((ee, Pe) => Me(Pe) ? nE(ee, Pe) : null))
    }
    const aE = {
        Alt: [18, ee => !!ee.altKey],
        Control: [17, ee => !!ee.ctrlKey],
        Shift: [16, ee => !!ee.shiftKey],
        Meta: [91, ee => !!ee.metaKey]
      },
      oE = {
        style: "cursor: crosshair"
      };

    function wE() {
      let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        [Me, Pe] = aE[ee.key || "Alt"],
        Be = jM.fromClass(class {
          constructor(ee) {
            this.view = ee, this.isDown = !1
          }
          set(ee) {
            this.isDown != ee && (this.isDown = ee, this.view.update([]))
          }
        }, {
          eventObservers: {
            keydown(ee) {
              this.set(ee.keyCode == Me || Pe(ee))
            },
            keyup(ee) {
              ee.keyCode != Me && Pe(ee) || this.set(!1)
            },
            mousemove(ee) {
              this.set(Pe(ee))
            }
          }
        });
      return [Be, nf.contentAttributes.of((ee => {
        var Me;
        return (null === (Me = ee.plugin(Be)) || void 0 === Me ? void 0 : Me.isDown) ? oE : null
      }))]
    }
    const JE = "-10000px";
    class XE {
      constructor(ee, Me, Pe, Be) {
        this.facet = Me, this.createTooltipView = Pe, this.removeTooltipView = Be, this.input = ee.state.facet(Me), this.tooltips = this.input.filter((ee => ee));
        let fe = null;
        this.tooltipViews = this.tooltips.map((ee => fe = Pe(ee, fe)))
      }
      update(ee, Me) {
        var Pe;
        let Be = ee.state.facet(this.facet),
          fe = Be.filter((ee => ee));
        if (Be === this.input) {
          for (let Me of this.tooltipViews) Me.update && Me.update(ee);
          return !1
        }
        let Ee = [],
          Ne = Me ? [] : null;
        for (let Qe = 0; Qe < fe.length; Qe++) {
          let Pe = fe[Qe],
            Be = -1;
          if (Pe) {
            for (let ee = 0; ee < this.tooltips.length; ee++) {
              let Me = this.tooltips[ee];
              Me && Me.create == Pe.create && (Be = ee)
            }
            if (Be < 0) Ee[Qe] = this.createTooltipView(Pe, Qe ? Ee[Qe - 1] : null), Ne && (Ne[Qe] = !!Pe.above);
            else {
              let Pe = Ee[Qe] = this.tooltipViews[Be];
              Ne && (Ne[Qe] = Me[Be]), Pe.update && Pe.update(ee)
            }
          }
        }
        for (let Qe of this.tooltipViews) Ee.indexOf(Qe) < 0 && (this.removeTooltipView(Qe), null === (Pe = Qe.destroy) || void 0 === Pe || Pe.call(Qe));
        return Me && (Ne.forEach(((ee, Pe) => Me[Pe] = ee)), Me.length = Ne.length), this.input = Be, this.tooltips = fe, this.tooltipViews = Ee, !0
      }
    }

    function lE(ee) {
      let Me = ee.dom.ownerDocument.documentElement;
      return {
        top: 0,
        left: 0,
        bottom: Me.clientHeight,
        right: Me.clientWidth
      }
    }
    const GE = Be.q.define({
        combine: ee => {
          var Me, Pe, Be;
          return {
            position: De.ios ? "absolute" : (null === (Me = ee.find((ee => ee.position))) || void 0 === Me ? void 0 : Me.position) || "fixed",
            parent: (null === (Pe = ee.find((ee => ee.parent))) || void 0 === Pe ? void 0 : Pe.parent) || null,
            tooltipSpace: (null === (Be = ee.find((ee => ee.tooltipSpace))) || void 0 === Be ? void 0 : Be.tooltipSpace) || lE
          }
        }
      }),
      VE = new WeakMap,
      yE = jM.fromClass(class {
        constructor(ee) {
          this.view = ee, this.above = [], this.inView = !0, this.madeAbsolute = !1, this.lastTransaction = 0, this.measureTimeout = -1;
          let Me = ee.state.facet(GE);
          this.position = Me.position, this.parent = Me.parent, this.classes = ee.themeClasses, this.createContainer(), this.measureReq = {
            read: this.readMeasure.bind(this),
            write: this.writeMeasure.bind(this),
            key: this
          }, this.resizeObserver = "function" == typeof ResizeObserver ? new ResizeObserver((() => this.measureSoon())) : null, this.manager = new XE(ee, YE, ((ee, Me) => this.createTooltip(ee, Me)), (ee => {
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
          let Me = this.manager.update(ee, this.above);
          Me && this.observeIntersection();
          let Pe = Me || ee.geometryChanged,
            Be = ee.state.facet(GE);
          if (Be.position != this.position && !this.madeAbsolute) {
            this.position = Be.position;
            for (let ee of this.manager.tooltipViews) ee.dom.style.position = this.position;
            Pe = !0
          }
          if (Be.parent != this.parent) {
            this.parent && this.container.remove(), this.parent = Be.parent, this.createContainer();
            for (let ee of this.manager.tooltipViews) this.container.appendChild(ee.dom);
            Pe = !0
          } else this.parent && this.view.themeClasses != this.classes && (this.classes = this.container.className = this.view.themeClasses);
          Pe && this.maybeMeasure()
        }
        createTooltip(ee, Me) {
          let Pe = ee.create(this.view),
            Be = Me ? Me.dom : null;
          if (Pe.dom.classList.add("cm-tooltip"), ee.arrow && !Pe.dom.querySelector(".cm-tooltip > .cm-tooltip-arrow")) {
            let ee = document.createElement("div");
            ee.className = "cm-tooltip-arrow", Pe.dom.appendChild(ee)
          }
          return Pe.dom.style.position = this.position, Pe.dom.style.top = JE, Pe.dom.style.left = "0px", this.container.insertBefore(Pe.dom, Be), Pe.mount && Pe.mount(this.view), this.resizeObserver && this.resizeObserver.observe(Pe.dom), Pe
        }
        destroy() {
          var ee, Me, Pe;
          this.view.win.removeEventListener("resize", this.measureSoon);
          for (let Be of this.manager.tooltipViews) Be.dom.remove(), null === (ee = Be.destroy) || void 0 === ee || ee.call(Be);
          this.parent && this.container.remove(), null === (Me = this.resizeObserver) || void 0 === Me || Me.disconnect(), null === (Pe = this.intersectionObserver) || void 0 === Pe || Pe.disconnect(), clearTimeout(this.measureTimeout)
        }
        readMeasure() {
          let ee = 1,
            Me = 1,
            Pe = !1;
          if ("fixed" == this.position && this.manager.tooltipViews.length) {
            let {
              dom: ee
            } = this.manager.tooltipViews[0];
            if (De.safari) {
              let Me = ee.getBoundingClientRect();
              Pe = Math.abs(Me.top + 1e4) > 1 || Math.abs(Me.left) > 1
            } else Pe = !!ee.offsetParent && ee.offsetParent != this.container.ownerDocument.body
          }
          if (Pe || "absolute" == this.position)
            if (this.parent) {
              let Pe = this.parent.getBoundingClientRect();
              Pe.width && Pe.height && (ee = Pe.width / this.parent.offsetWidth, Me = Pe.height / this.parent.offsetHeight)
            } else({
              scaleX: ee,
              scaleY: Me
            } = this.view.viewState);
          let Be = this.view.scrollDOM.getBoundingClientRect(),
            fe = QP(this.view);
          return {
            visible: {
              left: Be.left + fe.left,
              top: Be.top + fe.top,
              right: Be.right - fe.right,
              bottom: Be.bottom - fe.bottom
            },
            parent: this.parent ? this.container.getBoundingClientRect() : this.view.dom.getBoundingClientRect(),
            pos: this.manager.tooltips.map(((ee, Me) => {
              let Pe = this.manager.tooltipViews[Me];
              return Pe.getCoords ? Pe.getCoords(ee.pos) : this.view.coordsAtPos(ee.pos)
            })),
            size: this.manager.tooltipViews.map((ee => {
              let {
                dom: Me
              } = ee;
              return Me.getBoundingClientRect()
            })),
            space: this.view.state.facet(GE).tooltipSpace(this.view),
            scaleX: ee,
            scaleY: Me,
            makeAbsolute: Pe
          }
        }
        writeMeasure(ee) {
          var Me;
          if (ee.makeAbsolute) {
            this.madeAbsolute = !0, this.position = "absolute";
            for (let ee of this.manager.tooltipViews) ee.dom.style.position = "absolute"
          }
          let {
            visible: Pe,
            space: Be,
            scaleX: fe,
            scaleY: Ee
          } = ee, Ne = [];
          for (let Qe = 0; Qe < this.manager.tooltips.length; Qe++) {
            let Fe = this.manager.tooltips[Qe],
              ge = this.manager.tooltipViews[Qe],
              {
                dom: Ue
              } = ge,
              Ke = ee.pos[Qe],
              ke = ee.size[Qe];
            if (!Ke || !1 !== Fe.clip && (Ke.bottom <= Math.max(Pe.top, Be.top) || Ke.top >= Math.min(Pe.bottom, Be.bottom) || Ke.right < Math.max(Pe.left, Be.left) - .1 || Ke.left > Math.min(Pe.right, Be.right) + .1)) {
              Ue.style.top = JE;
              continue
            }
            let ie = Fe.arrow ? ge.dom.querySelector(".cm-tooltip-arrow") : null,
              de = ie ? 7 : 0,
              me = ke.right - ke.left,
              Oe = null !== (Me = VE.get(ge)) && void 0 !== Me ? Me : ke.bottom - ke.top,
              Re = ge.offset || WE,
              ue = this.view.textDirection == gM.LTR,
              Ze = ke.width > Be.right - Be.left ? ue ? Be.left : Be.right - ke.width : ue ? Math.max(Be.left, Math.min(Ke.left - (ie ? 14 : 0) + Re.x, Be.right - me)) : Math.min(Math.max(Be.left, Ke.left - me + (ie ? 14 : 0) - Re.x), Be.right - me),
              Se = this.above[Qe];
            !Fe.strictSide && (Se ? Ke.top - Oe - de - Re.y < Be.top : Ke.bottom + Oe + de + Re.y > Be.bottom) && Se == Be.bottom - Ke.bottom > Ke.top - Be.top && (Se = this.above[Qe] = !Se);
            let re = (Se ? Ke.top - Be.top : Be.bottom - Ke.bottom) - de;
            if (re < Oe && !1 !== ge.resize) {
              if (re < this.view.defaultLineHeight) {
                Ue.style.top = JE;
                continue
              }
              VE.set(ge, Oe), Ue.style.height = (Oe = re) / Ee + "px"
            } else Ue.style.height && (Ue.style.height = "");
            let Ie = Se ? Ke.top - Oe - de - Re.y : Ke.bottom + de + Re.y,
              De = Ze + me;
            if (!0 !== ge.overlap)
              for (let ee of Ne) ee.left < De && ee.right > Ze && ee.top < Ie + Oe && ee.bottom > Ie && (Ie = Se ? ee.top - Oe - 2 - de : ee.bottom + de + 2);
            if ("absolute" == this.position ? (Ue.style.top = (Ie - ee.parent.top) / Ee + "px", LE(Ue, (Ze - ee.parent.left) / fe)) : (Ue.style.top = Ie / Ee + "px", LE(Ue, Ze / fe)), ie) {
              let ee = Ke.left + (ue ? Re.x : -Re.x) - (Ze + 14 - 7);
              ie.style.left = ee / fe + "px"
            }!0 !== ge.overlap && Ne.push({
              left: Ze,
              top: Ie,
              right: De,
              bottom: Ie + Oe
            }), Ue.classList.toggle("cm-tooltip-above", Se), Ue.classList.toggle("cm-tooltip-below", !Se), ge.positioned && ge.positioned(ee.space)
          }
        }
        maybeMeasure() {
          if (this.manager.tooltips.length && (this.view.inView && this.view.requestMeasure(this.measureReq), this.inView != this.view.inView && (this.inView = this.view.inView, !this.inView)))
            for (let ee of this.manager.tooltipViews) ee.dom.style.top = JE
        }
      }, {
        eventObservers: {
          scroll() {
            this.maybeMeasure()
          }
        }
      });

    function LE(ee, Me) {
      let Pe = parseInt(ee.style.left, 10);
      (isNaN(Pe) || Math.abs(Me - Pe) > 1) && (ee.style.left = Me + "px")
    }
    const CE = nf.baseTheme({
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
      WE = {
        x: 0,
        y: 0
      },
      YE = Be.q.define({
        enables: [yE, CE]
      }),
      TE = Be.q.define({
        combine: ee => ee.reduce(((ee, Me) => ee.concat(Me)), [])
      });
    class xE {
      static create(ee) {
        return new xE(ee)
      }
      constructor(ee) {
        this.view = ee, this.mounted = !1, this.dom = document.createElement("div"), this.dom.classList.add("cm-tooltip-hover"), this.manager = new XE(ee, TE, ((ee, Me) => this.createHostedView(ee, Me)), (ee => ee.dom.remove()))
      }
      createHostedView(ee, Me) {
        let Pe = ee.create(this.view);
        return Pe.dom.classList.add("cm-tooltip-section"), this.dom.insertBefore(Pe.dom, Me ? Me.dom.nextSibling : this.dom.firstChild), this.mounted && Pe.mount && Pe.mount(this.view), Pe
      }
      mount(ee) {
        for (let Me of this.manager.tooltipViews) Me.mount && Me.mount(ee);
        this.mounted = !0
      }
      positioned(ee) {
        for (let Me of this.manager.tooltipViews) Me.positioned && Me.positioned(ee)
      }
      update(ee) {
        this.manager.update(ee)
      }
      destroy() {
        var ee;
        for (let Me of this.manager.tooltipViews) null === (ee = Me.destroy) || void 0 === ee || ee.call(Me)
      }
      passProp(ee) {
        let Me;
        for (let Pe of this.manager.tooltipViews) {
          let Be = Pe[ee];
          if (void 0 !== Be)
            if (void 0 === Me) Me = Be;
            else if (Me !== Be) return
        }
        return Me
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
    const HE = YE.compute([TE], (ee => {
      let Me = ee.facet(TE);
      return 0 === Me.length ? null : {
        pos: Math.min(...Me.map((ee => ee.pos))),
        end: Math.max(...Me.map((ee => {
          var Me;
          return null !== (Me = ee.end) && void 0 !== Me ? Me : ee.pos
        }))),
        create: xE.create,
        above: Me[0].above,
        arrow: Me.some((ee => ee.arrow))
      }
    }));
    class qE {
      constructor(ee, Me, Pe, Be, fe) {
        this.view = ee, this.source = Me, this.field = Pe, this.setHover = Be, this.hoverTime = fe, this.hoverTimeout = -1, this.restartTimeout = -1, this.pending = null, this.lastMove = {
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
          lastMove: Me
        } = this, Pe = ee.docView.tile.nearest(Me.target);
        if (!Pe) return;
        let Be, fe = 1;
        if (Pe.isWidget()) Be = Pe.posAtStart;
        else {
          if (Be = ee.posAtCoords(Me), null == Be) return;
          let Pe = ee.coordsAtPos(Be);
          if (!Pe || Me.y < Pe.top || Me.y > Pe.bottom || Me.x < Pe.left - ee.defaultCharacterWidth || Me.x > Pe.right + ee.defaultCharacterWidth) return;
          let Ee = ee.bidiSpans(ee.state.doc.lineAt(Be)).find((ee => ee.from <= Be && ee.to >= Be)),
            Ne = Ee && Ee.dir == gM.RTL ? -1 : 1;
          fe = Me.x < Pe.left ? -Ne : Ne
        }
        let Ee = this.source(ee, Be, fe);
        if (null === Ee || void 0 === Ee ? void 0 : Ee.then) {
          let Me = this.pending = {
            pos: Be
          };
          Ee.then((Pe => {
            this.pending == Me && (this.pending = null, !Pe || Array.isArray(Pe) && !Pe.length || ee.dispatch({
              effects: this.setHover.of(Array.isArray(Pe) ? Pe : [Pe])
            }))
          }), (Me => qM(ee.state, Me, "hover tooltip")))
        } else !Ee || Array.isArray(Ee) && !Ee.length || ee.dispatch({
          effects: this.setHover.of(Array.isArray(Ee) ? Ee : [Ee])
        })
      }
      get tooltip() {
        let ee = this.view.plugin(yE),
          Me = ee ? ee.manager.tooltips.findIndex((ee => ee.create == xE.create)) : -1;
        return Me > -1 ? ee.manager.tooltipViews[Me] : null
      }
      mousemove(ee) {
        var Me, Pe;
        this.lastMove = {
          x: ee.clientX,
          y: ee.clientY,
          target: ee.target,
          time: Date.now()
        }, this.hoverTimeout < 0 && (this.hoverTimeout = setTimeout(this.checkHover, this.hoverTime));
        let {
          active: Be,
          tooltip: fe
        } = this;
        if (Be.length && fe && ! function(ee, Me) {
            let Pe, {
              left: Be,
              right: fe,
              top: Ee,
              bottom: Ne
            } = ee.getBoundingClientRect();
            if (Pe = ee.querySelector(".cm-tooltip-arrow")) {
              let ee = Pe.getBoundingClientRect();
              Ee = Math.min(ee.top, Ee), Ne = Math.max(ee.bottom, Ne)
            }
            return Me.clientX >= Be - zE && Me.clientX <= fe + zE && Me.clientY >= Ee - zE && Me.clientY <= Ne + zE
          }(fe.dom, ee) || this.pending) {
          let {
            pos: fe
          } = Be[0] || this.pending, Ee = null !== (Pe = null === (Me = Be[0]) || void 0 === Me ? void 0 : Me.end) && void 0 !== Pe ? Pe : fe;
          (fe == Ee ? this.view.posAtCoords(this.lastMove) == fe : function(ee, Me, Pe, Be, fe) {
            let Ee = ee.scrollDOM.getBoundingClientRect(),
              Ne = ee.documentTop + ee.documentPadding.top + ee.contentHeight;
            if (Ee.left > Be || Ee.right < Be || Ee.top > fe || Math.min(Ee.bottom, Ne) < fe) return !1;
            let Qe = ee.posAtCoords({
              x: Be,
              y: fe
            }, !1);
            return Qe >= Me && Qe <= Pe
          }(this.view, fe, Ee, ee.clientX, ee.clientY)) || (this.view.dispatch({
            effects: this.setHover.of([])
          }), this.pending = null)
        }
      }
      mouseleave(ee) {
        clearTimeout(this.hoverTimeout), this.hoverTimeout = -1;
        let {
          active: Me
        } = this;
        if (Me.length) {
          let {
            tooltip: Me
          } = this;
          Me && Me.dom.contains(ee.relatedTarget) ? this.watchTooltipLeave(Me.dom) : this.view.dispatch({
            effects: this.setHover.of([])
          })
        }
      }
      watchTooltipLeave(ee) {
        let Me = Pe => {
          ee.removeEventListener("mouseleave", Me), this.active.length && !this.view.dom.contains(Pe.relatedTarget) && this.view.dispatch({
            effects: this.setHover.of([])
          })
        };
        ee.addEventListener("mouseleave", Me)
      }
      destroy() {
        clearTimeout(this.hoverTimeout), clearTimeout(this.restartTimeout), this.view.dom.removeEventListener("mouseleave", this.mouseleave), this.view.dom.removeEventListener("mousemove", this.mousemove)
      }
    }
    const zE = 4;

    function pE(ee) {
      let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        Pe = Be.G.define(),
        fe = Be.J.define({
          create: () => [],
          update(ee, fe) {
            if (ee.length && (Me.hideOnChange && (fe.docChanged || fe.selection) ? ee = [] : Me.hideOn && (ee = ee.filter((ee => !Me.hideOn(fe, ee)))), fe.docChanged)) {
              let Me = [];
              for (let Pe of ee) {
                let ee = fe.changes.mapPos(Pe.pos, -1, Be.r.TrackDel);
                if (null != ee) {
                  let Be = Object.assign(Object.create(null), Pe);
                  Be.pos = ee, null != Be.end && (Be.end = fe.changes.mapPos(Be.end)), Me.push(Be)
                }
              }
              ee = Me
            }
            for (let Me of fe.effects) Me.is(Pe) && (ee = Me.value), Me.is(jE) && (ee = []);
            return ee
          },
          provide: ee => TE.from(ee)
        });
      return {
        active: fe,
        extension: [fe, jM.define((Be => new qE(Be, ee, fe, Pe, Me.hoverTime || 300))), HE]
      }
    }

    function cE(ee, Me) {
      let Pe = ee.plugin(yE);
      if (!Pe) return null;
      let Be = Pe.manager.tooltips.indexOf(Me);
      return Be < 0 ? null : Pe.manager.tooltipViews[Be]
    }
    const jE = Be.G.define();
    const sE = Be.q.define({
      combine(ee) {
        let Me, Pe;
        for (let Be of ee) Me = Me || Be.topContainer, Pe = Pe || Be.bottomContainer;
        return {
          topContainer: Me,
          bottomContainer: Pe
        }
      }
    });

    function hE(ee, Me) {
      let Pe = ee.plugin(tE),
        Be = Pe ? Pe.specs.indexOf(Me) : -1;
      return Be > -1 ? Pe.panels[Be] : null
    }
    const tE = jM.fromClass(class {
      constructor(ee) {
        this.input = ee.state.facet(PN), this.specs = this.input.filter((ee => ee)), this.panels = this.specs.map((Me => Me(ee)));
        let Me = ee.state.facet(sE);
        this.top = new eN(ee, !0, Me.topContainer), this.bottom = new eN(ee, !1, Me.bottomContainer), this.top.sync(this.panels.filter((ee => ee.top))), this.bottom.sync(this.panels.filter((ee => !ee.top)));
        for (let Pe of this.panels) Pe.dom.classList.add("cm-panel"), Pe.mount && Pe.mount()
      }
      update(ee) {
        let Me = ee.state.facet(sE);
        this.top.container != Me.topContainer && (this.top.sync([]), this.top = new eN(ee.view, !0, Me.topContainer)), this.bottom.container != Me.bottomContainer && (this.bottom.sync([]), this.bottom = new eN(ee.view, !1, Me.bottomContainer)), this.top.syncClasses(), this.bottom.syncClasses();
        let Pe = ee.state.facet(PN);
        if (Pe != this.input) {
          let Me = Pe.filter((ee => ee)),
            Be = [],
            fe = [],
            Ee = [],
            Ne = [];
          for (let Pe of Me) {
            let Me, Qe = this.specs.indexOf(Pe);
            Qe < 0 ? (Me = Pe(ee.view), Ne.push(Me)) : (Me = this.panels[Qe], Me.update && Me.update(ee)), Be.push(Me), (Me.top ? fe : Ee).push(Me)
          }
          this.specs = Me, this.panels = Be, this.top.sync(fe), this.bottom.sync(Ee);
          for (let ee of Ne) ee.dom.classList.add("cm-panel"), ee.mount && ee.mount()
        } else
          for (let Be of this.panels) Be.update && Be.update(ee)
      }
      destroy() {
        this.top.sync([]), this.bottom.sync([])
      }
    }, {
      provide: ee => nf.scrollMargins.of((Me => {
        let Pe = Me.plugin(ee);
        return Pe && {
          top: Pe.top.scrollMargin(),
          bottom: Pe.bottom.scrollMargin()
        }
      }))
    });
    class eN {
      constructor(ee, Me, Pe) {
        this.view = ee, this.top = Me, this.container = Pe, this.dom = void 0, this.classes = "", this.panels = [], this.syncClasses()
      }
      sync(ee) {
        for (let Me of this.panels) Me.destroy && ee.indexOf(Me) < 0 && Me.destroy();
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
        for (let Me of this.panels)
          if (Me.dom.parentNode == this.dom) {
            for (; ee != Me.dom;) ee = MN(ee);
            ee = ee.nextSibling
          } else this.dom.insertBefore(Me.dom, ee);
        for (; ee;) ee = MN(ee)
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

    function MN(ee) {
      let Me = ee.nextSibling;
      return ee.remove(), Me
    }
    const PN = Be.q.define({
      enables: tE
    });

    function BN(ee, Me) {
      let Pe, fe = new Promise((ee => Pe = ee)),
        Ee = ee => function(ee, Me, Pe) {
          let Be = Me.content ? Me.content(ee, (() => Ne(null))) : null;
          if (!Be) {
            if (Be = (0, Ke.e)("form"), Me.input) {
              let ee = (0, Ke.e)("input", Me.input);
              /^(text|password|number|email|tel|url)$/.test(ee.type) && ee.classList.add("cm-textfield"), ee.name || (ee.name = "input"), Be.appendChild((0, Ke.e)("label", (Me.label || "") + ": ", ee))
            } else Be.appendChild(document.createTextNode(Me.label || ""));
            Be.appendChild(document.createTextNode(" ")), Be.appendChild((0, Ke.e)("button", {
              class: "cm-button",
              type: "submit"
            }, Me.submitLabel || "OK"))
          }
          let fe = "FORM" == Be.nodeName ? [Be] : Be.querySelectorAll("form");
          for (let Qe = 0; Qe < fe.length; Qe++) {
            let ee = fe[Qe];
            ee.addEventListener("keydown", (Me => {
              27 == Me.keyCode ? (Me.preventDefault(), Ne(null)) : 13 == Me.keyCode && (Me.preventDefault(), Ne(ee))
            })), ee.addEventListener("submit", (Me => {
              Me.preventDefault(), Ne(ee)
            }))
          }
          let Ee = (0, Ke.e)("div", Be, (0, Ke.e)("button", {
            onclick: () => Ne(null),
            "aria-label": ee.state.phrase("close"),
            class: "cm-dialog-close",
            type: "button"
          }, ["\xd7"]));
          Me.class && (Ee.className = Me.class);

          function Ne(Me) {
            Ee.contains(Ee.ownerDocument.activeElement) && ee.focus(), Pe(Me)
          }
          return Ee.classList.add("cm-dialog"), {
            dom: Ee,
            top: Me.top,
            mount: () => {
              if (Me.focus) {
                let ee;
                ee = "string" == typeof Me.focus ? Be.querySelector(Me.focus) : Be.querySelector("input") || Be.querySelector("button"), ee && "select" in ee ? ee.select() : ee && "focus" in ee && ee.focus()
              }
            }
          }
        }(ee, Me, Pe);
      ee.state.field(fN, !1) ? ee.dispatch({
        effects: EN.of(Ee)
      }) : ee.dispatch({
        effects: Be.G.appendConfig.of(fN.init((() => [Ee])))
      });
      let Ne = NN.of(Ee);
      return {
        close: Ne,
        result: fe.then((Me => ((ee.win.queueMicrotask || (Me => ee.win.setTimeout(Me, 10)))((() => {
          ee.state.field(fN).indexOf(Ee) > -1 && ee.dispatch({
            effects: Ne
          })
        })), Me)))
      }
    }
    const fN = Be.J.define({
        create: () => [],
        update(ee, Me) {
          for (let Pe of Me.effects) Pe.is(EN) ? ee = [Pe.value].concat(ee) : Pe.is(NN) && (ee = ee.filter((ee => ee != Pe.value)));
          return ee
        },
        provide: ee => PN.computeN([ee], (Me => Me.field(ee)))
      }),
      EN = Be.G.define(),
      NN = Be.G.define();
    class QN extends Be.D {
      compare(ee) {
        return this == ee || this.constructor == ee.constructor && this.eq(ee)
      }
      eq(ee) {
        return !1
      }
      destroy(ee) {}
    }
    QN.prototype.elementClass = "", QN.prototype.toDOM = void 0, QN.prototype.mapMode = Be.r.TrackBefore, QN.prototype.startSide = QN.prototype.endSide = -1, QN.prototype.point = !0;
    const FN = Be.q.define(),
      gN = Be.q.define(),
      UN = {
        class: "",
        renderEmptyElements: !1,
        elementStyle: "",
        markers: () => Be.A.empty,
        lineMarker: () => null,
        widgetMarker: () => null,
        lineMarkerChange: null,
        initialSpacer: null,
        updateSpacer: null,
        domEventHandlers: {},
        side: "before"
      },
      KN = Be.q.define();

    function kN(ee) {
      return [dN(), KN.of({
        ...UN,
        ...ee
      })]
    }
    const iN = Be.q.define({
      combine: ee => ee.some((ee => ee))
    });

    function dN(ee) {
      let Me = [mN];
      return ee && !1 === ee.fixed && Me.push(iN.of(!0)), Me
    }
    const mN = jM.fromClass(class {
      constructor(ee) {
        this.view = ee, this.domAfter = null, this.prevViewport = ee.viewport, this.dom = document.createElement("div"), this.dom.className = "cm-gutters cm-gutters-before", this.dom.setAttribute("aria-hidden", "true"), this.dom.style.minHeight = this.view.contentHeight / this.view.scaleY + "px", this.gutters = ee.state.facet(KN).map((Me => new ZN(ee, Me))), this.fixed = !ee.state.facet(iN);
        for (let Me of this.gutters) "after" == Me.config.side ? this.getDOMAfter().appendChild(Me.dom) : this.dom.appendChild(Me.dom);
        this.fixed && (this.dom.style.position = "sticky"), this.syncGutters(!1), ee.scrollDOM.insertBefore(this.dom, ee.contentDOM)
      }
      getDOMAfter() {
        return this.domAfter || (this.domAfter = document.createElement("div"), this.domAfter.className = "cm-gutters cm-gutters-after", this.domAfter.setAttribute("aria-hidden", "true"), this.domAfter.style.minHeight = this.view.contentHeight / this.view.scaleY + "px", this.domAfter.style.position = this.fixed ? "sticky" : "", this.view.scrollDOM.appendChild(this.domAfter)), this.domAfter
      }
      update(ee) {
        if (this.updateGutters(ee)) {
          let Me = this.prevViewport,
            Pe = ee.view.viewport,
            Be = Math.min(Me.to, Pe.to) - Math.max(Me.from, Pe.from);
          this.syncGutters(Be < .8 * (Pe.to - Pe.from))
        }
        if (ee.geometryChanged) {
          let ee = this.view.contentHeight / this.view.scaleY + "px";
          this.dom.style.minHeight = ee, this.domAfter && (this.domAfter.style.minHeight = ee)
        }
        this.view.state.facet(iN) != !this.fixed && (this.fixed = !this.fixed, this.dom.style.position = this.fixed ? "sticky" : "", this.domAfter && (this.domAfter.style.position = this.fixed ? "sticky" : "")), this.prevViewport = ee.view.viewport
      }
      syncGutters(ee) {
        let Me = this.dom.nextSibling;
        ee && (this.dom.remove(), this.domAfter && this.domAfter.remove());
        let Pe = Be.A.iter(this.view.state.facet(FN), this.view.viewport.from),
          fe = [],
          Ee = this.gutters.map((ee => new uN(ee, this.view.viewport, -this.view.documentPadding.top)));
        for (let Be of this.view.viewportLineBlocks)
          if (fe.length && (fe = []), Array.isArray(Be.type)) {
            let ee = !0;
            for (let Me of Be.type)
              if (Me.type == we.Text && ee) {
                RN(Pe, fe, Me.from);
                for (let ee of Ee) ee.line(this.view, Me, fe);
                ee = !1
              } else if (Me.widget)
              for (let ee of Ee) ee.widget(this.view, Me)
          } else if (Be.type == we.Text) {
          RN(Pe, fe, Be.from);
          for (let ee of Ee) ee.line(this.view, Be, fe)
        } else if (Be.widget)
          for (let ee of Ee) ee.widget(this.view, Be);
        for (let Be of Ee) Be.finish();
        ee && (this.view.scrollDOM.insertBefore(this.dom, Me), this.domAfter && this.view.scrollDOM.appendChild(this.domAfter))
      }
      updateGutters(ee) {
        let Me = ee.startState.facet(KN),
          Pe = ee.state.facet(KN),
          fe = ee.docChanged || ee.heightChanged || ee.viewportChanged || !Be.A.eq(ee.startState.facet(FN), ee.state.facet(FN), ee.view.viewport.from, ee.view.viewport.to);
        if (Me == Pe)
          for (let Be of this.gutters) Be.update(ee) && (fe = !0);
        else {
          fe = !0;
          let Be = [];
          for (let fe of Pe) {
            let Pe = Me.indexOf(fe);
            Pe < 0 ? Be.push(new ZN(this.view, fe)) : (this.gutters[Pe].update(ee), Be.push(this.gutters[Pe]))
          }
          for (let ee of this.gutters) ee.dom.remove(), Be.indexOf(ee) < 0 && ee.destroy();
          for (let ee of Be) "after" == ee.config.side ? this.getDOMAfter().appendChild(ee.dom) : this.dom.appendChild(ee.dom);
          this.gutters = Be
        }
        return fe
      }
      destroy() {
        for (let ee of this.gutters) ee.destroy();
        this.dom.remove(), this.domAfter && this.domAfter.remove()
      }
    }, {
      provide: ee => nf.scrollMargins.of((Me => {
        let Pe = Me.plugin(ee);
        if (!Pe || 0 == Pe.gutters.length || !Pe.fixed) return null;
        let Be = Pe.dom.offsetWidth * Me.scaleX,
          fe = Pe.domAfter ? Pe.domAfter.offsetWidth * Me.scaleX : 0;
        return Me.textDirection == gM.LTR ? {
          left: Be,
          right: fe
        } : {
          right: Be,
          left: fe
        }
      }))
    });

    function ON(ee) {
      return Array.isArray(ee) ? ee : [ee]
    }

    function RN(ee, Me, Pe) {
      for (; ee.value && ee.from <= Pe;) ee.from == Pe && Me.push(ee.value), ee.next()
    }
    class uN {
      constructor(ee, Me, Pe) {
        this.gutter = ee, this.height = Pe, this.i = 0, this.cursor = Be.A.iter(ee.markers, Me.from)
      }
      addElement(ee, Me, Pe) {
        let {
          gutter: Be
        } = this, fe = (Me.top - this.height) / ee.scaleY, Ee = Me.height / ee.scaleY;
        if (this.i == Be.elements.length) {
          let Me = new SN(ee, Ee, fe, Pe);
          Be.elements.push(Me), Be.dom.appendChild(Me.dom)
        } else Be.elements[this.i].update(ee, Ee, fe, Pe);
        this.height = Me.bottom, this.i++
      }
      line(ee, Me, Pe) {
        let Be = [];
        RN(this.cursor, Be, Me.from), Pe.length && (Be = Be.concat(Pe));
        let fe = this.gutter.config.lineMarker(ee, Me, Be);
        fe && Be.unshift(fe);
        let Ee = this.gutter;
        (0 != Be.length || Ee.config.renderEmptyElements) && this.addElement(ee, Me, Be)
      }
      widget(ee, Me) {
        let Pe = this.gutter.config.widgetMarker(ee, Me.widget, Me),
          Be = Pe ? [Pe] : null;
        for (let fe of ee.state.facet(gN)) {
          let Pe = fe(ee, Me.widget, Me);
          Pe && (Be || (Be = [])).push(Pe)
        }
        Be && this.addElement(ee, Me, Be)
      }
      finish() {
        let ee = this.gutter;
        for (; ee.elements.length > this.i;) {
          let Me = ee.elements.pop();
          ee.dom.removeChild(Me.dom), Me.destroy()
        }
      }
    }
    class ZN {
      constructor(ee, Me) {
        this.view = ee, this.config = Me, this.elements = [], this.spacer = null, this.dom = document.createElement("div"), this.dom.className = "cm-gutter" + (this.config.class ? " " + this.config.class : "");
        for (let Pe in Me.domEventHandlers) this.dom.addEventListener(Pe, (Be => {
          let fe, Ee = Be.target;
          if (Ee != this.dom && this.dom.contains(Ee)) {
            for (; Ee.parentNode != this.dom;) Ee = Ee.parentNode;
            let ee = Ee.getBoundingClientRect();
            fe = (ee.top + ee.bottom) / 2
          } else fe = Be.clientY;
          let Ne = ee.lineBlockAtHeight(fe - ee.documentTop);
          Me.domEventHandlers[Pe](ee, Ne, Be) && Be.preventDefault()
        }));
        this.markers = ON(Me.markers(ee)), Me.initialSpacer && (this.spacer = new SN(ee, 0, 0, [Me.initialSpacer(ee)]), this.dom.appendChild(this.spacer.dom), this.spacer.dom.style.cssText += "visibility: hidden; pointer-events: none")
      }
      update(ee) {
        let Me = this.markers;
        if (this.markers = ON(this.config.markers(ee.view)), this.spacer && this.config.updateSpacer) {
          let Me = this.config.updateSpacer(this.spacer.markers[0], ee);
          Me != this.spacer.markers[0] && this.spacer.update(ee.view, 0, 0, [Me])
        }
        let Pe = ee.view.viewport;
        return !Be.A.eq(this.markers, Me, Pe.from, Pe.to) || !!this.config.lineMarkerChange && this.config.lineMarkerChange(ee)
      }
      destroy() {
        for (let ee of this.elements) ee.destroy()
      }
    }
    class SN {
      constructor(ee, Me, Pe, Be) {
        this.height = -1, this.above = 0, this.markers = [], this.dom = document.createElement("div"), this.dom.className = "cm-gutterElement", this.update(ee, Me, Pe, Be)
      }
      update(ee, Me, Pe, Be) {
        this.height != Me && (this.height = Me, this.dom.style.height = Me + "px"), this.above != Pe && (this.dom.style.marginTop = (this.above = Pe) ? Pe + "px" : ""),
          function(ee, Me) {
            if (ee.length != Me.length) return !1;
            for (let Pe = 0; Pe < ee.length; Pe++)
              if (!ee[Pe].compare(Me[Pe])) return !1;
            return !0
          }(this.markers, Be) || this.setMarkers(ee, Be)
      }
      setMarkers(ee, Me) {
        let Pe = "cm-gutterElement",
          Be = this.dom.firstChild;
        for (let fe = 0, Ee = 0;;) {
          let Ne = Ee,
            Qe = fe < Me.length ? Me[fe++] : null,
            Fe = !1;
          if (Qe) {
            let ee = Qe.elementClass;
            ee && (Pe += " " + ee);
            for (let Me = Ee; Me < this.markers.length; Me++)
              if (this.markers[Me].compare(Qe)) {
                Ne = Me, Fe = !0;
                break
              }
          } else Ne = this.markers.length;
          for (; Ee < Ne;) {
            let ee = this.markers[Ee++];
            if (ee.toDOM) {
              ee.destroy(Be);
              let Me = Be.nextSibling;
              Be.remove(), Be = Me
            }
          }
          if (!Qe) break;
          Qe.toDOM && (Fe ? Be = Be.nextSibling : this.dom.insertBefore(Qe.toDOM(ee), Be)), Fe && Ee++
        }
        this.dom.className = Pe, this.markers = Me
      }
      destroy() {
        this.setMarkers(null, [])
      }
    }
    const rN = Be.q.define(),
      IN = Be.q.define(),
      DN = Be.q.define({
        combine: ee => (0, Be.V)(ee, {
          formatNumber: String,
          domEventHandlers: {}
        }, {
          domEventHandlers(ee, Me) {
            let Pe = Object.assign({}, ee);
            for (let Be in Me) {
              let ee = Pe[Be],
                fe = Me[Be];
              Pe[Be] = ee ? (Me, Pe, Be) => ee(Me, Pe, Be) || fe(Me, Pe, Be) : fe
            }
            return Pe
          }
        })
      });
    class bN extends QN {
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

    function vN(ee, Me) {
      return ee.state.facet(DN).formatNumber(Me, ee.state)
    }
    const nN = KN.compute([DN], (ee => ({
      class: "cm-lineNumbers",
      renderEmptyElements: !1,
      markers: ee => ee.state.facet(rN),
      lineMarker: (ee, Me, Pe) => Pe.some((ee => ee.toDOM)) ? null : new bN(vN(ee, ee.state.doc.lineAt(Me.from).number)),
      widgetMarker: (ee, Me, Pe) => {
        for (let Be of ee.state.facet(IN)) {
          let fe = Be(ee, Me, Pe);
          if (fe) return fe
        }
        return null
      },
      lineMarkerChange: ee => ee.startState.facet(DN) != ee.state.facet(DN),
      initialSpacer: ee => new bN(vN(ee, aN(ee.state.doc.lines))),
      updateSpacer(ee, Me) {
        let Pe = vN(Me.view, aN(Me.view.state.doc.lines));
        return Pe == ee.number ? ee : new bN(Pe)
      },
      domEventHandlers: ee.facet(DN).domEventHandlers,
      side: "before"
    })));

    function AN() {
      let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [DN.of(ee), dN(), nN]
    }

    function aN(ee) {
      let Me = 9;
      for (; Me < ee;) Me = 10 * Me + 9;
      return Me
    }
    const oN = new class extends QN {
        constructor() {
          super(...arguments), this.elementClass = "cm-activeLineGutter"
        }
      },
      wN = FN.compute(["selection"], (ee => {
        let Me = [],
          Pe = -1;
        for (let Be of ee.selection.OO) {
          let fe = ee.doc.lineAt(Be.head).from;
          fe > Pe && (Pe = fe, Me.push(oN.range(fe)))
        }
        return Be.A.of(Me)
      }));

    function JN() {
      return wN
    }
  },
  55008: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => Be,
      h: () => ie,
      k: () => Ne,
      l: () => Ue,
      o: () => ge,
      r: () => Xe,
      s: () => Ge,
      u: () => le,
      w: () => de
    });
    const Be = 1024;
    let fe = 0;
    class Ee {
      constructor(ee, Me) {
        this.from = ee, this.to = Me
      }
    }
    class Ne {
      constructor() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        this.id = fe++, this.perNode = !!ee.perNode, this.deserialize = ee.deserialize || (() => {
          throw new Error("This node type doesn't define a deserialize function")
        }), this.combine = ee.combine || null
      }
      add(ee) {
        if (this.perNode) throw new RangeError("Can't add per-node props to node types");
        return "function" != typeof ee && (ee = ge.match(ee)), Me => {
          let Pe = ee(Me);
          return void 0 === Pe ? null : [this, Pe]
        }
      }
    }
    Ne.closedBy = new Ne({
      deserialize: ee => ee.split(" ")
    }), Ne.openedBy = new Ne({
      deserialize: ee => ee.split(" ")
    }), Ne.group = new Ne({
      deserialize: ee => ee.split(" ")
    }), Ne.isolate = new Ne({
      deserialize: ee => {
        if (ee && "rtl" != ee && "ltr" != ee && "auto" != ee) throw new RangeError("Invalid value for isolate: " + ee);
        return ee || "auto"
      }
    }), Ne.contextHash = new Ne({
      perNode: !0
    }), Ne.lookAhead = new Ne({
      perNode: !0
    }), Ne.mounted = new Ne({
      perNode: !0
    });
    class Qe {
      constructor(ee, Me, Pe) {
        let Be = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        this.tree = ee, this.overlay = Me, this.parser = Pe, this.bracketed = Be
      }
      static get(ee) {
        return ee && ee.props && ee.props[Ne.mounted.id]
      }
    }
    const Fe = Object.create(null);
    class ge {
      constructor(ee, Me, Pe) {
        let Be = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        this.name = ee, this.props = Me, this.id = Pe, this.flags = Be
      }
      static define(ee) {
        let Me = ee.props && ee.props.length ? Object.create(null) : Fe,
          Pe = (ee.top ? 1 : 0) | (ee.skipped ? 2 : 0) | (ee.error ? 4 : 0) | (null == ee.name ? 8 : 0),
          Be = new ge(ee.name || "", Me, ee.id, Pe);
        if (ee.props)
          for (let fe of ee.props)
            if (Array.isArray(fe) || (fe = fe(Be)), fe) {
              if (fe[0].perNode) throw new RangeError("Can't store a per-node prop on a node type");
              Me[fe[0].id] = fe[1]
            } return Be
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
          let Me = this.prop(Ne.group);
          return !!Me && Me.indexOf(ee) > -1
        }
        return this.id == ee
      }
      static match(ee) {
        let Me = Object.create(null);
        for (let Pe in ee)
          for (let Be of Pe.split(" ")) Me[Be] = ee[Pe];
        return ee => {
          for (let Pe = ee.prop(Ne.group), Be = -1; Be < (Pe ? Pe.length : 0); Be++) {
            let fe = Me[Be < 0 ? ee.name : Pe[Be]];
            if (fe) return fe
          }
        }
      }
    }
    ge.none = new ge("", Object.create(null), 0, 8);
    class Ue {
      constructor(ee) {
        this.types = ee;
        for (let Me = 0; Me < ee.length; Me++)
          if (ee[Me].id != Me) throw new RangeError("Node type ids should correspond to array positions when creating a node set")
      }
      extend() {
        let ee = [];
        for (var Me = arguments.length, Pe = new Array(Me), Be = 0; Be < Me; Be++) Pe[Be] = arguments[Be];
        for (let fe of this.types) {
          let Me = null;
          for (let ee of Pe) {
            let Pe = ee(fe);
            if (Pe) {
              Me || (Me = Object.assign({}, fe.props));
              let ee = Pe[1],
                Be = Pe[0];
              Be.combine && Be.id in Me && (ee = Be.combine(Me[Be.id], ee)), Me[Be.id] = ee
            }
          }
          ee.push(Me ? new ge(fe.name, Me, fe.id, fe.flags) : fe)
        }
        return new Ue(ee)
      }
    }
    const Ke = new WeakMap,
      ke = new WeakMap;
    var ie;
    ! function(ee) {
      ee[ee.ExcludeBuffers = 1] = "ExcludeBuffers", ee[ee.IncludeAnonymous = 2] = "IncludeAnonymous", ee[ee.IgnoreMounts = 4] = "IgnoreMounts", ee[ee.IgnoreOverlays = 8] = "IgnoreOverlays", ee[ee.EnterBracketed = 16] = "EnterBracketed"
    }(ie || (ie = {}));
    class de {
      constructor(ee, Me, Pe, Be, fe) {
        if (this.type = ee, this.children = Me, this.positions = Pe, this.length = Be, this.props = null, fe && fe.length) {
          this.props = Object.create(null);
          for (let [ee, Me] of fe) this.props["number" == typeof ee ? ee : ee.id] = Me
        }
      }
      toString() {
        let ee = Qe.get(this);
        if (ee && !ee.overlay) return ee.tree.toString();
        let Me = "";
        for (let Pe of this.children) {
          let ee = Pe.toString();
          ee && (Me && (Me += ","), Me += ee)
        }
        return this.type.name ? (/\W/.test(this.type.name) && !this.type.isError ? JSON.stringify(this.type.name) : this.type.name) + (Me.length ? "(" + Me + ")" : "") : Me
      }
      cursor() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return new Ae(this.topNode, ee)
      }
      cursorAt(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Pe = Ke.get(this) || this.topNode,
          Be = new Ae(Pe);
        return Be.moveTo(ee, Me), Ke.set(this, Be._tree), Be
      }
      get topNode() {
        return new Se(this, 0, 0, null)
      }
      resolve(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Pe = ue(Ke.get(this) || this.topNode, ee, Me, !1);
        return Ke.set(this, Pe), Pe
      }
      resolveInner(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Pe = ue(ke.get(this) || this.topNode, ee, Me, !0);
        return ke.set(this, Pe), Pe
      }
      resolveStack(ee) {
        return function(ee, Me, Pe) {
          let Be = ee.resolveInner(Me, Pe),
            fe = null;
          for (let Ee = Be instanceof Se ? Be : Be.context.parent; Ee; Ee = Ee.parent)
            if (Ee.index < 0) {
              let ee = Ee.parent;
              (fe || (fe = [Be])).push(ee.resolve(Me, Pe)), Ee = ee
            } else {
              let ee = Qe.get(Ee.tree);
              if (ee && ee.overlay && ee.overlay[0].from <= Me && ee.overlay[ee.overlay.length - 1].to >= Me) {
                let Ne = new Se(ee.tree, ee.overlay[0].from + Ee.from, -1, Ee);
                (fe || (fe = [Be])).push(ue(Ne, Me, Pe, !1))
              }
            } return fe ? ve(fe) : Be
        }(this, ee, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0)
      }
      iterate(ee) {
        let {
          enter: Me,
          leave: Pe,
          from: Be = 0,
          to: fe = this.length
        } = ee, Ee = ee.mode || 0, Ne = (Ee & ie.IncludeAnonymous) > 0;
        for (let Qe = this.cursor(Ee | ie.IncludeAnonymous);;) {
          let ee = !1;
          if (Qe.from <= fe && Qe.to >= Be && (!Ne && Qe.type.isAnonymous || !1 !== Me(Qe))) {
            if (Qe.firstChild()) continue;
            ee = !0
          }
          for (; ee && Pe && (Ne || !Qe.type.isAnonymous) && Pe(Qe), !Qe.nextSibling();) {
            if (!Qe.parent()) return;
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
          for (let Me in this.props) ee.push([+Me, this.props[Me]]);
        return ee
      }
      balance() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        return this.children.length <= 8 ? this : Je(ge.none, this.children, this.positions, 0, this.children.length, 0, this.length, ((ee, Me, Pe) => new de(this.type, ee, Me, Pe, this.propValues)), ee.makeTree || ((ee, Me, Pe) => new de(ge.none, ee, Me, Pe)))
      }
      static build(ee) {
        return function(ee) {
          var Me;
          let {
            buffer: Pe,
            nodeSet: fe,
            maxBufferLength: Ee = Be,
            reused: Qe = [],
            minRepeatType: Fe = fe.types.length
          } = ee, ge = Array.isArray(Pe) ? new me(Pe, Pe.length) : Pe, Ue = fe.types, Ke = 0, ke = 0;

          function ie(ee, Me, Pe, Be, Ne, de) {
            let {
              id: me,
              start: De,
              end: be,
              size: ve
            } = ge, ne = ke, Ae = Ke;
            if (ve < 0) {
              if (ge.next(), -1 == ve) {
                let Me = Qe[me];
                return Pe.push(Me), void Be.push(De - ee)
              }
              if (-3 == ve) return void(Ke = me);
              if (-4 == ve) return void(ke = me);
              throw new RangeError(`Unrecognized record size: ${ve}`)
            }
            let ae, oe, we = Ue[me],
              Xe = De - ee;
            if (be - De <= Ee && (oe = re(ge.pos - Me, Ne))) {
              let Me = new Uint16Array(oe.size - oe.skip),
                Pe = ge.pos - oe.size,
                Be = Me.length;
              for (; ge.pos > Pe;) Be = Ie(oe.start, Me, Be);
              ae = new Oe(Me, be - oe.start, fe), Xe = oe.start - ee
            } else {
              let ee = ge.pos - ve;
              ge.next();
              let Me = [],
                Pe = [],
                Be = me >= Fe ? me : -1,
                fe = 0,
                Ne = be;
              for (; ge.pos > ee;) Be >= 0 && ge.id == Be && ge.size >= 0 ? (ge.end <= Ne - Ee && (Ze(Me, Pe, De, fe, ge.end, Ne, Be, ne, Ae), fe = Me.length, Ne = ge.end), ge.next()) : de > 2500 ? Re(De, ee, Me, Pe) : ie(De, ee, Me, Pe, Be, de + 1);
              if (Be >= 0 && fe > 0 && fe < Me.length && Ze(Me, Pe, De, fe, De, Ne, Be, ne, Ae), Me.reverse(), Pe.reverse(), Be > -1 && fe > 0) {
                let ee = ue(we, Ae);
                ae = Je(we, Me, Pe, 0, Me.length, 0, be - De, ee, ee)
              } else ae = Se(we, Me, Pe, be - De, ne - be, Ae)
            }
            Pe.push(ae), Be.push(Xe)
          }

          function Re(ee, Me, Pe, Be) {
            let Ne = [],
              Qe = 0,
              Fe = -1;
            for (; ge.pos > Me;) {
              let {
                id: ee,
                start: Me,
                end: Pe,
                size: Be
              } = ge;
              if (Be > 4) ge.next();
              else {
                if (Fe > -1 && Me < Fe) break;
                Fe < 0 && (Fe = Pe - Ee), Ne.push(ee, Me, Pe), Qe++, ge.next()
              }
            }
            if (Qe) {
              let Me = new Uint16Array(4 * Qe),
                Ee = Ne[Ne.length - 2];
              for (let ee = Ne.length - 3, Pe = 0; ee >= 0; ee -= 3) Me[Pe++] = Ne[ee], Me[Pe++] = Ne[ee + 1] - Ee, Me[Pe++] = Ne[ee + 2] - Ee, Me[Pe++] = Pe;
              Pe.push(new Oe(Me, Ne[2] - Ee, fe)), Be.push(Ee - ee)
            }
          }

          function ue(ee, Me) {
            return (Pe, Be, fe) => {
              let Ee, Qe, Fe = 0,
                ge = Pe.length - 1;
              if (ge >= 0 && (Ee = Pe[ge]) instanceof de) {
                if (!ge && Ee.type == ee && Ee.length == fe) return Ee;
                (Qe = Ee.prop(Ne.lookAhead)) && (Fe = Be[ge] + Ee.length + Qe)
              }
              return Se(ee, Pe, Be, fe, Fe, Me)
            }
          }

          function Ze(ee, Me, Pe, Be, Ee, Ne, Qe, Fe, ge) {
            let Ue = [],
              Ke = [];
            for (; ee.length > Be;) Ue.push(ee.pop()), Ke.push(Me.pop() + Pe - Ee);
            ee.push(Se(fe.types[Qe], Ue, Ke, Ne - Ee, Fe - Ne, ge)), Me.push(Ee - Pe)
          }

          function Se(ee, Me, Pe, Be, fe, Ee, Qe) {
            if (Ee) {
              let ee = [Ne.contextHash, Ee];
              Qe = Qe ? [ee].concat(Qe) : [ee]
            }
            if (fe > 25) {
              let ee = [Ne.lookAhead, fe];
              Qe = Qe ? [ee].concat(Qe) : [ee]
            }
            return new de(ee, Me, Pe, Be, Qe)
          }

          function re(ee, Me) {
            let Pe = ge.fork(),
              Be = 0,
              fe = 0,
              Ne = 0,
              Qe = Pe.end - Ee,
              Ue = {
                size: 0,
                start: 0,
                skip: 0
              };
            ee: for (let Ee = Pe.pos - ee; Pe.pos > Ee;) {
              let ee = Pe.size;
              if (Pe.id == Me && ee >= 0) {
                Ue.size = Be, Ue.start = fe, Ue.skip = Ne, Ne += 4, Be += 4, Pe.next();
                continue
              }
              let ge = Pe.pos - ee;
              if (ee < 0 || ge < Ee || Pe.start < Qe) break;
              let Ke = Pe.id >= Fe ? 4 : 0,
                ke = Pe.start;
              for (Pe.next(); Pe.pos > ge;) {
                if (Pe.size < 0) {
                  if (-3 != Pe.size && -4 != Pe.size) break ee;
                  Ke += 4
                } else Pe.id >= Fe && (Ke += 4);
                Pe.next()
              }
              fe = ke, Be += ee, Ne += Ke
            }
            return (Me < 0 || Be == ee) && (Ue.size = Be, Ue.start = fe, Ue.skip = Ne), Ue.size > 4 ? Ue : void 0
          }

          function Ie(ee, Me, Pe) {
            let {
              id: Be,
              start: fe,
              end: Ee,
              size: Ne
            } = ge;
            if (ge.next(), Ne >= 0 && Be < Fe) {
              let Qe = Pe;
              if (Ne > 4) {
                let Be = ge.pos - (Ne - 4);
                for (; ge.pos > Be;) Pe = Ie(ee, Me, Pe)
              }
              Me[--Pe] = Qe, Me[--Pe] = Ee - ee, Me[--Pe] = fe - ee, Me[--Pe] = Be
            } else - 3 == Ne ? Ke = Be : -4 == Ne && (ke = Be);
            return Pe
          }
          let De = [],
            be = [];
          for (; ge.pos > 0;) ie(ee.start || 0, ee.bufferStart || 0, De, be, -1, 0);
          let ve = null !== (Me = ee.length) && void 0 !== Me ? Me : De.length ? be[0] + De[0].length : 0;
          return new de(Ue[ee.topID], De.reverse(), be.reverse(), ve)
        }(ee)
      }
    }
    de.empty = new de(ge.none, [], [], 0);
    class me {
      constructor(ee, Me) {
        this.buffer = ee, this.index = Me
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
        return new me(this.buffer, this.index)
      }
    }
    class Oe {
      constructor(ee, Me, Pe) {
        this.buffer = ee, this.length = Me, this.set = Pe
      }
      get type() {
        return ge.none
      }
      toString() {
        let ee = [];
        for (let Me = 0; Me < this.buffer.length;) ee.push(this.childString(Me)), Me = this.buffer[Me + 3];
        return ee.join(",")
      }
      childString(ee) {
        let Me = this.buffer[ee],
          Pe = this.buffer[ee + 3],
          Be = this.set.types[Me],
          fe = Be.name;
        if (/\W/.test(fe) && !Be.isError && (fe = JSON.stringify(fe)), Pe == (ee += 4)) return fe;
        let Ee = [];
        for (; ee < Pe;) Ee.push(this.childString(ee)), ee = this.buffer[ee + 3];
        return fe + "(" + Ee.join(",") + ")"
      }
      findChild(ee, Me, Pe, Be, fe) {
        let {
          buffer: Ee
        } = this, Ne = -1;
        for (let Qe = ee; Qe != Me && !(Re(fe, Be, Ee[Qe + 1], Ee[Qe + 2]) && (Ne = Qe, Pe > 0)); Qe = Ee[Qe + 3]);
        return Ne
      }
      slice(ee, Me, Pe) {
        let Be = this.buffer,
          fe = new Uint16Array(Me - ee),
          Ee = 0;
        for (let Ne = ee, Qe = 0; Ne < Me;) {
          fe[Qe++] = Be[Ne++], fe[Qe++] = Be[Ne++] - Pe;
          let Me = fe[Qe++] = Be[Ne++] - Pe;
          fe[Qe++] = Be[Ne++] - ee, Ee = Math.max(Ee, Me)
        }
        return new Oe(fe, Ee, this.set)
      }
    }

    function Re(ee, Me, Pe, Be) {
      switch (ee) {
        case -2:
          return Pe < Me;
        case -1:
          return Be >= Me && Pe < Me;
        case 0:
          return Pe < Me && Be > Me;
        case 1:
          return Pe <= Me && Be > Me;
        case 2:
          return Be > Me;
        case 4:
          return !0
      }
    }

    function ue(ee, Me, Pe, Be) {
      for (var fe; ee.from == ee.to || (Pe < 1 ? ee.from >= Me : ee.from > Me) || (Pe > -1 ? ee.to <= Me : ee.to < Me);) {
        let Me = !Be && ee instanceof Se && ee.index < 0 ? null : ee.parent;
        if (!Me) return ee;
        ee = Me
      }
      let Ee = Be ? 0 : ie.IgnoreOverlays;
      if (Be)
        for (let Ne = ee, Qe = Ne.parent; Qe; Ne = Qe, Qe = Ne.parent) Ne instanceof Se && Ne.index < 0 && (null === (fe = Qe.enter(Me, Pe, Ee)) || void 0 === fe ? void 0 : fe.from) != Ne.from && (ee = Qe);
      for (;;) {
        let Be = ee.enter(Me, Pe, Ee);
        if (!Be) return ee;
        ee = Be
      }
    }
    class Ze {
      cursor() {
        return new Ae(this, arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0)
      }
      getChild(ee) {
        let Me = re(this, ee, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null);
        return Me.length ? Me[0] : null
      }
      getChildren(ee) {
        return re(this, ee, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
      }
      resolve(ee) {
        return ue(this, ee, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0, !1)
      }
      resolveInner(ee) {
        return ue(this, ee, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0, !0)
      }
      matchContext(ee) {
        return Ie(this.parent, ee)
      }
      enterUnfinishedNodesBefore(ee) {
        let Me = this.childBefore(ee),
          Pe = this;
        for (; Me;) {
          let ee = Me.lastChild;
          if (!ee || ee.to != Me.to) break;
          ee.type.isError && ee.from == ee.to ? (Pe = Me, Me = ee.prevSibling) : Me = ee
        }
        return Pe
      }
      get node() {
        return this
      }
      get next() {
        return this.parent
      }
    }
    class Se extends Ze {
      constructor(ee, Me, Pe, Be) {
        super(), this._tree = ee, this.from = Me, this.index = Pe, this._parent = Be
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
      nextChild(ee, Me, Pe, Be) {
        let fe = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
        for (let Ee = this;;) {
          for (let {
              children: Ne,
              positions: Fe
            } = Ee._tree, ge = Me > 0 ? Ne.length : -1; ee != ge; ee += Me) {
            let ge, Ue = Ne[ee],
              Ke = Fe[ee] + Ee.from;
            if (fe & ie.EnterBracketed && Ue instanceof de && (ge = Qe.get(Ue)) && !ge.overlay && ge.bracketed && Pe >= Ke && Pe <= Ke + Ue.length || Re(Be, Pe, Ke, Ke + Ue.length))
              if (Ue instanceof Oe) {
                if (fe & ie.ExcludeBuffers) continue;
                let Ne = Ue.findChild(0, Ue.buffer.length, Me, Pe - Ke, Be);
                if (Ne > -1) return new be(new De(Ee, Ue, ee, Ke), null, Ne)
              } else if (fe & ie.IncludeAnonymous || !Ue.type.isAnonymous || ae(Ue)) {
              let Ne;
              if (!(fe & ie.IgnoreMounts) && (Ne = Qe.get(Ue)) && !Ne.overlay) return new Se(Ne.tree, Ke, ee, Ee);
              let Fe = new Se(Ue, Ke, ee, Ee);
              return fe & ie.IncludeAnonymous || !Fe.type.isAnonymous ? Fe : Fe.nextChild(Me < 0 ? Ue.children.length - 1 : 0, Me, Pe, Be, fe)
            }
          }
          if (fe & ie.IncludeAnonymous || !Ee.type.isAnonymous) return null;
          if (ee = Ee.index >= 0 ? Ee.index + Me : Me < 0 ? -1 : Ee._parent._tree.children.length, Ee = Ee._parent, !Ee) return null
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
      enter(ee, Me) {
        let Pe, Be = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        if (!(Be & ie.IgnoreOverlays) && (Pe = Qe.get(this._tree)) && Pe.overlay) {
          let fe = ee - this.from,
            Ee = Be & ie.EnterBracketed && Pe.bracketed;
          for (let {
              from: ee,
              to: Be
            }
            of Pe.overlay)
            if ((Me > 0 || Ee ? ee <= fe : ee < fe) && (Me < 0 || Ee ? Be >= fe : Be > fe)) return new Se(Pe.tree, Pe.overlay[0].from + this.from, -1, this)
        }
        return this.nextChild(0, 1, ee, Me, Be)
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

    function re(ee, Me, Pe, Be) {
      let fe = ee.cursor(),
        Ee = [];
      if (!fe.firstChild()) return Ee;
      if (null != Pe)
        for (let Ne = !1; !Ne;)
          if (Ne = fe.type.is(Pe), !fe.nextSibling()) return Ee;
      for (;;) {
        if (null != Be && fe.type.is(Be)) return Ee;
        if (fe.type.is(Me) && Ee.push(fe.node), !fe.nextSibling()) return null == Be ? Ee : []
      }
    }

    function Ie(ee, Me) {
      let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Me.length - 1;
      for (let Be = ee; Pe >= 0; Be = Be.parent) {
        if (!Be) return !1;
        if (!Be.type.isAnonymous) {
          if (Me[Pe] && Me[Pe] != Be.name) return !1;
          Pe--
        }
      }
      return !0
    }
    class De {
      constructor(ee, Me, Pe, Be) {
        this.parent = ee, this.buffer = Me, this.index = Pe, this.start = Be
      }
    }
    class be extends Ze {
      get name() {
        return this.type.name
      }
      get from() {
        return this.context.start + this.context.buffer.buffer[this.index + 1]
      }
      get to() {
        return this.context.start + this.context.buffer.buffer[this.index + 2]
      }
      constructor(ee, Me, Pe) {
        super(), this.context = ee, this._parent = Me, this.index = Pe, this.type = ee.buffer.set.types[ee.buffer.buffer[Pe]]
      }
      child(ee, Me, Pe) {
        let {
          buffer: Be
        } = this.context, fe = Be.findChild(this.index + 4, Be.buffer[this.index + 3], ee, Me - this.context.start, Pe);
        return fe < 0 ? null : new be(this.context, this, fe)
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
      enter(ee, Me) {
        if ((arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0) & ie.ExcludeBuffers) return null;
        let {
          buffer: Pe
        } = this.context, Be = Pe.findChild(this.index + 4, Pe.buffer[this.index + 3], Me > 0 ? 1 : -1, ee - this.context.start, Me);
        return Be < 0 ? null : new be(this.context, this, Be)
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
        } = this.context, Me = ee.buffer[this.index + 3];
        return Me < (this._parent ? ee.buffer[this._parent.index + 3] : ee.buffer.length) ? new be(this.context, this._parent, Me) : this.externalSibling(1)
      }
      get prevSibling() {
        let {
          buffer: ee
        } = this.context, Me = this._parent ? this._parent.index + 4 : 0;
        return this.index == Me ? this.externalSibling(-1) : new be(this.context, this._parent, ee.findChild(Me, this.index, -1, 0, 4))
      }
      get tree() {
        return null
      }
      toTree() {
        let ee = [],
          Me = [],
          {
            buffer: Pe
          } = this.context,
          Be = this.index + 4,
          fe = Pe.buffer[this.index + 3];
        if (fe > Be) {
          let Ee = Pe.buffer[this.index + 1];
          ee.push(Pe.slice(Be, fe, Ee)), Me.push(0)
        }
        return new de(this.type, ee, Me, this.to - this.from)
      }
      toString() {
        return this.context.buffer.childString(this.index)
      }
    }

    function ve(ee) {
      if (!ee.length) return null;
      let Me = 0,
        Pe = ee[0];
      for (let Ee = 1; Ee < ee.length; Ee++) {
        let Be = ee[Ee];
        (Be.from > Pe.from || Be.to < Pe.to) && (Pe = Be, Me = Ee)
      }
      let Be = Pe instanceof Se && Pe.index < 0 ? null : Pe.parent,
        fe = ee.slice();
      return Be ? fe[Me] = Be : fe.splice(Me, 1), new ne(fe, Pe)
    }
    class ne {
      constructor(ee, Me) {
        this.heads = ee, this.node = Me
      }
      get next() {
        return ve(this.heads)
      }
    }
    class Ae {
      get name() {
        return this.type.name
      }
      constructor(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (this.buffer = null, this.stack = [], this.index = 0, this.bufferNode = null, this.mode = Me & ~ie.EnterBracketed, ee instanceof Se) this.yieldNode(ee);
        else {
          this._tree = ee.context.parent, this.buffer = ee.context;
          for (let Me = ee._parent; Me; Me = Me._parent) this.stack.unshift(Me.index);
          this.bufferNode = ee, this.yieldBuf(ee.index)
        }
      }
      yieldNode(ee) {
        return !!ee && (this._tree = ee, this.type = ee.type, this.from = ee.from, this.to = ee.to, !0)
      }
      yieldBuf(ee, Me) {
        this.index = ee;
        let {
          start: Pe,
          buffer: Be
        } = this.buffer;
        return this.type = Me || Be.set.types[Be.buffer[ee]], this.from = Pe + Be.buffer[ee + 1], this.to = Pe + Be.buffer[ee + 2], !0
      }
      yield(ee) {
        return !!ee && (ee instanceof Se ? (this.buffer = null, this.yieldNode(ee)) : (this.buffer = ee.context, this.yieldBuf(ee.index, ee.type)))
      }
      toString() {
        return this.buffer ? this.buffer.buffer.childString(this.index) : this._tree.toString()
      }
      enterChild(ee, Me, Pe) {
        if (!this.buffer) return this.yield(this._tree.nextChild(ee < 0 ? this._tree._tree.children.length - 1 : 0, ee, Me, Pe, this.mode));
        let {
          buffer: Be
        } = this.buffer, fe = Be.findChild(this.index + 4, Be.buffer[this.index + 3], ee, Me - this.buffer.start, Pe);
        return !(fe < 0) && (this.stack.push(this.index), this.yieldBuf(fe))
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
      enter(ee, Me) {
        let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.mode;
        return this.buffer ? !(Pe & ie.ExcludeBuffers) && this.enterChild(1, ee, Me) : this.yield(this._tree.enter(ee, Me, Pe))
      }
      parent() {
        if (!this.buffer) return this.yieldNode(this.mode & ie.IncludeAnonymous ? this._tree._parent : this._tree.parent);
        if (this.stack.length) return this.yieldBuf(this.stack.pop());
        let ee = this.mode & ie.IncludeAnonymous ? this.buffer.parent : this.buffer.parent.nextSignificantParent();
        return this.buffer = null, this.yieldNode(ee)
      }
      sibling(ee) {
        if (!this.buffer) return !!this._tree._parent && this.yield(this._tree.index < 0 ? null : this._tree._parent.nextChild(this._tree.index + ee, ee, 0, 4, this.mode));
        let {
          buffer: Me
        } = this.buffer, Pe = this.stack.length - 1;
        if (ee < 0) {
          let ee = Pe < 0 ? 0 : this.stack[Pe] + 4;
          if (this.index != ee) return this.yieldBuf(Me.findChild(ee, this.index, -1, 0, 4))
        } else {
          let ee = Me.buffer[this.index + 3];
          if (ee < (Pe < 0 ? Me.buffer.length : Me.buffer[this.stack[Pe] + 3])) return this.yieldBuf(ee)
        }
        return Pe < 0 && this.yield(this.buffer.parent.nextChild(this.buffer.index + ee, ee, 0, 4, this.mode))
      }
      nextSibling() {
        return this.sibling(1)
      }
      prevSibling() {
        return this.sibling(-1)
      }
      atLastNode(ee) {
        let Me, Pe, {
          buffer: Be
        } = this;
        if (Be) {
          if (ee > 0) {
            if (this.index < Be.buffer.buffer.length) return !1
          } else
            for (let ee = 0; ee < this.index; ee++)
              if (Be.buffer.buffer[ee + 3] < this.index) return !1;
          ({
            index: Me,
            parent: Pe
          } = Be)
        } else({
          index: Me,
          _parent: Pe
        } = this._tree);
        for (; Pe;
          ({
            index: Me,
            _parent: Pe
          } = Pe))
          if (Me > -1)
            for (let Be = Me + ee, fe = ee < 0 ? -1 : Pe._tree.children.length; Be != fe; Be += ee) {
              let ee = Pe._tree.children[Be];
              if (this.mode & ie.IncludeAnonymous || ee instanceof Oe || !ee.type.isAnonymous || ae(ee)) return !1
            }
        return !0
      }
      move(ee, Me) {
        if (Me && this.enterChild(ee, 0, 4)) return !0;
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
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        for (;
          (this.from == this.to || (Me < 1 ? this.from >= ee : this.from > ee) || (Me > -1 ? this.to <= ee : this.to < ee)) && this.parent(););
        for (; this.enterChild(1, ee, Me););
        return this
      }
      get node() {
        if (!this.buffer) return this._tree;
        let ee = this.bufferNode,
          Me = null,
          Pe = 0;
        if (ee && ee.context == this.buffer) ee: for (let Be = this.index, fe = this.stack.length; fe >= 0;) {
          for (let Ee = ee; Ee; Ee = Ee._parent)
            if (Ee.index == Be) {
              if (Be == this.index) return Ee;
              Me = Ee, Pe = fe + 1;
              break ee
            } Be = this.stack[--fe]
        }
        for (let Be = Pe; Be < this.stack.length; Be++) Me = new be(this.buffer, Me, this.stack[Be]);
        return this.bufferNode = new be(this.buffer, Me, this.index)
      }
      get tree() {
        return this.buffer ? null : this._tree._tree
      }
      iterate(ee, Me) {
        for (let Pe = 0;;) {
          let Be = !1;
          if (this.type.isAnonymous || !1 !== ee(this)) {
            if (this.firstChild()) {
              Pe++;
              continue
            }
            this.type.isAnonymous || (Be = !0)
          }
          for (;;) {
            if (Be && Me && Me(this), Be = this.type.isAnonymous, !Pe) return;
            if (this.nextSibling()) break;
            this.parent(), Pe--, Be = !0
          }
        }
      }
      matchContext(ee) {
        if (!this.buffer) return Ie(this.node.parent, ee);
        let {
          buffer: Me
        } = this.buffer, {
          types: Pe
        } = Me.set;
        for (let Be = ee.length - 1, fe = this.stack.length - 1; Be >= 0; fe--) {
          if (fe < 0) return Ie(this._tree, ee, Be);
          let Ee = Pe[Me.buffer[this.stack[fe]]];
          if (!Ee.isAnonymous) {
            if (ee[Be] && ee[Be] != Ee.name) return !1;
            Be--
          }
        }
        return !0
      }
    }

    function ae(ee) {
      return ee.children.some((ee => ee instanceof Oe || !ee.type.isAnonymous || ae(ee)))
    }
    const oe = new WeakMap;

    function we(ee, Me) {
      if (!ee.isAnonymous || Me instanceof Oe || Me.type != ee) return 1;
      let Pe = oe.get(Me);
      if (null == Pe) {
        Pe = 1;
        for (let Be of Me.children) {
          if (Be.type != ee || !(Be instanceof de)) {
            Pe = 1;
            break
          }
          Pe += we(ee, Be)
        }
        oe.set(Me, Pe)
      }
      return Pe
    }

    function Je(ee, Me, Pe, Be, fe, Ee, Ne, Qe, Fe) {
      let ge = 0;
      for (let ie = Be; ie < fe; ie++) ge += we(ee, Me[ie]);
      let Ue = Math.ceil(1.5 * ge / 8),
        Ke = [],
        ke = [];
      return function Me(Pe, Be, fe, Ne, Qe) {
        for (let ge = fe; ge < Ne;) {
          let fe = ge,
            ie = Be[ge],
            de = we(ee, Pe[ge]);
          for (ge++; ge < Ne; ge++) {
            let Me = we(ee, Pe[ge]);
            if (de + Me >= Ue) break;
            de += Me
          }
          if (ge == fe + 1) {
            if (de > Ue) {
              let ee = Pe[fe];
              Me(ee.children, ee.positions, 0, ee.children.length, Be[fe] + Qe);
              continue
            }
            Ke.push(Pe[fe])
          } else {
            let Me = Be[ge - 1] + Pe[ge - 1].length - ie;
            Ke.push(Je(ee, Pe, Be, fe, ge, ie, Me, null, Fe))
          }
          ke.push(ie + Qe - Ee)
        }
      }(Me, Pe, Be, fe, 0), (Qe || Fe)(Ke, ke, Ne)
    }
    class Xe {
      constructor() {
        this.map = new WeakMap
      }
      setBuffer(ee, Me, Pe) {
        let Be = this.map.get(ee);
        Be || this.map.set(ee, Be = new Map), Be.set(Me, Pe)
      }
      getBuffer(ee, Me) {
        let Pe = this.map.get(ee);
        return Pe && Pe.get(Me)
      }
      set(ee, Me) {
        ee instanceof be ? this.setBuffer(ee.context.buffer, ee.index, Me) : ee instanceof Se && this.map.set(ee.tree, Me)
      }
      get(ee) {
        return ee instanceof be ? this.getBuffer(ee.context.buffer, ee.index) : ee instanceof Se ? this.map.get(ee.tree) : void 0
      }
      cursorSet(ee, Me) {
        ee.buffer ? this.setBuffer(ee.buffer.buffer, ee.index, Me) : this.map.set(ee.tree, Me)
      }
      cursorGet(ee) {
        return ee.buffer ? this.getBuffer(ee.buffer.buffer, ee.index) : this.map.get(ee.tree)
      }
    }
    class le {
      constructor(ee, Me, Pe, Be) {
        let fe = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          Ee = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        this.from = ee, this.to = Me, this.tree = Pe, this.offset = Be, this.open = (fe ? 1 : 0) | (Ee ? 2 : 0)
      }
      get openStart() {
        return (1 & this.open) > 0
      }
      get openEnd() {
        return (2 & this.open) > 0
      }
      static addTree(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
          Pe = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          Be = [new le(0, ee.length, ee, 0, !1, Pe)];
        for (let fe of Me) fe.to > ee.length && Be.push(fe);
        return Be
      }
      static applyChanges(ee, Me) {
        let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 128;
        if (!Me.length) return ee;
        let Be = [],
          fe = 1,
          Ee = ee.length ? ee[0] : null;
        for (let Ne = 0, Qe = 0, Fe = 0;; Ne++) {
          let ge = Ne < Me.length ? Me[Ne] : null,
            Ue = ge ? ge.fromA : 1e9;
          if (Ue - Qe >= Pe)
            for (; Ee && Ee.from < Ue;) {
              let Me = Ee;
              if (Qe >= Me.from || Ue <= Me.to || Fe) {
                let ee = Math.max(Me.from, Qe) - Fe,
                  Pe = Math.min(Me.to, Ue) - Fe;
                Me = ee >= Pe ? null : new le(ee, Pe, Me.tree, Me.offset + Fe, Ne > 0, !!ge)
              }
              if (Me && Be.push(Me), Ee.to > Ue) break;
              Ee = fe < ee.length ? ee[fe++] : null
            }
          if (!ge) break;
          Qe = ge.toA, Fe = ge.toA - ge.toB
        }
        return Be
      }
    }
    class Ge {
      startParse(ee, Me, Pe) {
        return "string" == typeof ee && (ee = new Ve(ee)), Pe = Pe ? Pe.length ? Pe.map((ee => new Ee(ee.from, ee.to))) : [new Ee(0, 0)] : [new Ee(0, ee.length)], this.createParse(ee, Me || [], Pe)
      }
      parse(ee, Me, Pe) {
        let Be = this.startParse(ee, Me, Pe);
        for (;;) {
          let ee = Be.advance();
          if (ee) return ee
        }
      }
    }
    class Ve {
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
      read(ee, Me) {
        return this.string.slice(ee, Me)
      }
    }
    new Ne({
      perNode: !0
    })
  },
  55014: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => ke,
      h: () => Fe,
      i: () => Ke,
      l: () => oe
    });
    var Be = Pe(55008);
    let fe = 0;
    class Ee {
      constructor(ee, Me, Pe, Be) {
        this.name = ee, this.set = Me, this.base = Pe, this.modified = Be, this.id = fe++
      }
      toString() {
        let {
          name: ee
        } = this;
        for (let Me of this.modified) Me.name && (ee = `${Me.name}(${ee})`);
        return ee
      }
      static define(ee, Me) {
        let Pe = "string" == typeof ee ? ee : "?";
        if (ee instanceof Ee && (Me = ee), null === Me || void 0 === Me ? void 0 : Me.base) throw new Error("Can not derive from a modified tag");
        let Be = new Ee(Pe, [], null, []);
        if (Be.set.push(Be), Me)
          for (let fe of Me.set) Be.set.push(fe);
        return Be
      }
      static defineModifier(ee) {
        let Me = new Qe(ee);
        return ee => ee.modified.indexOf(Me) > -1 ? ee : Qe.get(ee.base || ee, ee.modified.concat(Me).sort(((ee, Me) => ee.id - Me.id)))
      }
    }
    let Ne = 0;
    class Qe {
      constructor(ee) {
        this.name = ee, this.instances = [], this.id = Ne++
      }
      static get(ee, Me) {
        if (!Me.length) return ee;
        let Pe = Me[0].instances.find((Pe => {
          return Pe.base == ee && (Be = Me, fe = Pe.modified, Be.length == fe.length && Be.every(((ee, Me) => ee == fe[Me])));
          var Be, fe
        }));
        if (Pe) return Pe;
        let Be = [],
          fe = new Ee(ee.name, Be, ee, Me);
        for (let Ee of Me) Ee.instances.push(fe);
        let Ne = function(ee) {
          let Me = [
            []
          ];
          for (let Pe = 0; Pe < ee.length; Pe++)
            for (let Be = 0, fe = Me.length; Be < fe; Be++) Me.push(Me[Be].concat(ee[Pe]));
          return Me.sort(((ee, Me) => Me.length - ee.length))
        }(Me);
        for (let Ee of ee.set)
          if (!Ee.modified.length)
            for (let ee of Ne) Be.push(Qe.get(Ee, ee));
        return fe
      }
    }

    function Fe(ee) {
      let Me = Object.create(null);
      for (let Pe in ee) {
        let Be = ee[Pe];
        Array.isArray(Be) || (Be = [Be]);
        for (let ee of Pe.split(" "))
          if (ee) {
            let Pe = [],
              fe = 2,
              Ee = ee;
            for (let Me = 0;;) {
              if ("..." == Ee && Me > 0 && Me + 3 == ee.length) {
                fe = 1;
                break
              }
              let Be = /^"(?:[^"\\]|\\.)*?"|[^\/!]+/.exec(Ee);
              if (!Be) throw new RangeError("Invalid path: " + ee);
              if (Pe.push("*" == Be[0] ? "" : '"' == Be[0][0] ? JSON.parse(Be[0]) : Be[0]), Me += Be[0].length, Me == ee.length) break;
              let Ne = ee[Me++];
              if (Me == ee.length && "!" == Ne) {
                fe = 0;
                break
              }
              if ("/" != Ne) throw new RangeError("Invalid path: " + ee);
              Ee = ee.slice(Me)
            }
            let Ne = Pe.length - 1,
              Qe = Pe[Ne];
            if (!Qe) throw new RangeError("Invalid path: " + ee);
            let Fe = new Ue(Be, fe, Ne > 0 ? Pe.slice(0, Ne) : null);
            Me[Qe] = Fe.sort(Me[Qe])
          }
      }
      return ge.add(Me)
    }
    const ge = new Be.k({
      combine(ee, Me) {
        let Pe, Be, fe;
        for (; ee || Me;) {
          if (!ee || Me && ee.depth >= Me.depth ? (fe = Me, Me = Me.next) : (fe = ee, ee = ee.next), Pe && Pe.mode == fe.mode && !fe.context && !Pe.context) continue;
          let Ee = new Ue(fe.tags, fe.mode, fe.context);
          Pe ? Pe.next = Ee : Be = Ee, Pe = Ee
        }
        return Be
      }
    });
    class Ue {
      constructor(ee, Me, Pe, Be) {
        this.tags = ee, this.mode = Me, this.context = Pe, this.next = Be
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

    function Ke(ee, Me) {
      let Pe = Object.create(null);
      for (let Ee of ee)
        if (Array.isArray(Ee.tag))
          for (let ee of Ee.tag) Pe[ee.id] = Ee.class;
        else Pe[Ee.tag.id] = Ee.class;
      let {
        scope: Be,
        all: fe = null
      } = Me || {};
      return {
        style: ee => {
          let Me = fe;
          for (let Be of ee)
            for (let ee of Be.set) {
              let Be = Pe[ee.id];
              if (Be) {
                Me = Me ? Me + " " + Be : Be;
                break
              }
            }
          return Me
        },
        scope: Be
      }
    }

    function ke(ee, Me, Pe) {
      let Be = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        fe = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : ee.length,
        Ee = new ie(Be, Array.isArray(Me) ? Me : [Me], Pe);
      Ee.highlightRange(ee.cursor(), Be, fe, "", Ee.highlighters), Ee.flush(fe)
    }
    Ue.empty = new Ue([], 2, null);
    class ie {
      constructor(ee, Me, Pe) {
        this.at = ee, this.highlighters = Me, this.span = Pe, this.class = ""
      }
      startSpan(ee, Me) {
        Me != this.class && (this.flush(ee), ee > this.at && (this.at = ee), this.class = Me)
      }
      flush(ee) {
        ee > this.at && this.class && this.span(this.at, ee, this.class)
      }
      highlightRange(ee, Me, Pe, fe, Ee) {
        let {
          type: Ne,
          from: Qe,
          to: Fe
        } = ee;
        if (Qe >= Pe || Fe <= Me) return;
        Ne.isTop && (Ee = this.highlighters.filter((ee => !ee.scope || ee.scope(Ne))));
        let Ke = fe,
          ke = function(ee) {
            let Me = ee.type.prop(ge);
            for (; Me && Me.context && !ee.matchContext(Me.context);) Me = Me.next;
            return Me || null
          }(ee) || Ue.empty,
          ie = function(ee, Me) {
            let Pe = null;
            for (let Be of ee) {
              let ee = Be.style(Me);
              ee && (Pe = Pe ? Pe + " " + ee : ee)
            }
            return Pe
          }(Ee, ke.tags);
        if (ie && (Ke && (Ke += " "), Ke += ie, 1 == ke.mode && (fe += (fe ? " " : "") + ie)), this.startSpan(Math.max(Me, Qe), Ke), ke.opaque) return;
        let de = ee.tree && ee.tree.prop(Be.k.mounted);
        if (de && de.overlay) {
          let Be = ee.node.enter(de.overlay[0].from + Qe, 1),
            Ne = this.highlighters.filter((ee => !ee.scope || ee.scope(de.tree.type))),
            ge = ee.firstChild();
          for (let Ue = 0, ke = Qe;; Ue++) {
            let ie = Ue < de.overlay.length ? de.overlay[Ue] : null,
              me = ie ? ie.from + Qe : Fe,
              Oe = Math.max(Me, ke),
              Re = Math.min(Pe, me);
            if (Oe < Re && ge)
              for (; ee.from < Re && (this.highlightRange(ee, Oe, Re, fe, Ee), this.startSpan(Math.min(Re, ee.to), Ke), !(ee.to >= me) && ee.nextSibling()););
            if (!ie || me > Pe) break;
            ke = ie.to + Qe, ke > Me && (this.highlightRange(Be.cursor(), Math.max(Me, ie.from + Qe), Math.min(Pe, ke), "", Ne), this.startSpan(Math.min(Pe, ke), Ke))
          }
          ge && ee.parent()
        } else if (ee.firstChild()) {
          de && (fe = "");
          do {
            if (!(ee.to <= Me)) {
              if (ee.from >= Pe) break;
              this.highlightRange(ee, Me, Pe, fe, Ee), this.startSpan(Math.min(Pe, ee.to), Ke)
            }
          } while (ee.nextSibling());
          ee.parent()
        }
      }
    }
    const de = Ee.define,
      me = de(),
      Oe = de(),
      Re = de(Oe),
      ue = de(Oe),
      Ze = de(),
      Se = de(Ze),
      re = de(Ze),
      Ie = de(),
      De = de(Ie),
      be = de(),
      ve = de(),
      ne = de(),
      Ae = de(ne),
      ae = de(),
      oe = {
        comment: me,
        lineComment: de(me),
        blockComment: de(me),
        docComment: de(me),
        name: Oe,
        variableName: de(Oe),
        typeName: Re,
        tagName: de(Re),
        propertyName: ue,
        attributeName: de(ue),
        className: de(Oe),
        labelName: de(Oe),
        namespace: de(Oe),
        macroName: de(Oe),
        literal: Ze,
        string: Se,
        docString: de(Se),
        character: de(Se),
        attributeValue: de(Se),
        number: re,
        integer: de(re),
        float: de(re),
        bool: de(Ze),
        regexp: de(Ze),
        escape: de(Ze),
        color: de(Ze),
        url: de(Ze),
        keyword: be,
        self: de(be),
        null: de(be),
        atom: de(be),
        unit: de(be),
        modifier: de(be),
        operatorKeyword: de(be),
        controlKeyword: de(be),
        definitionKeyword: de(be),
        moduleKeyword: de(be),
        operator: ve,
        derefOperator: de(ve),
        arithmeticOperator: de(ve),
        logicOperator: de(ve),
        bitwiseOperator: de(ve),
        compareOperator: de(ve),
        updateOperator: de(ve),
        definitionOperator: de(ve),
        typeOperator: de(ve),
        controlOperator: de(ve),
        punctuation: ne,
        separator: de(ne),
        bracket: Ae,
        angleBracket: de(Ae),
        squareBracket: de(Ae),
        paren: de(Ae),
        brace: de(Ae),
        content: Ie,
        heading: De,
        heading1: de(De),
        heading2: de(De),
        heading3: de(De),
        heading4: de(De),
        heading5: de(De),
        heading6: de(De),
        contentSeparator: de(Ie),
        list: de(Ie),
        quote: de(Ie),
        emphasis: de(Ie),
        strong: de(Ie),
        link: de(Ie),
        monospace: de(Ie),
        strikethrough: de(Ie),
        inserted: de(),
        deleted: de(),
        changed: de(),
        invalid: de(),
        meta: ae,
        documentMeta: de(ae),
        annotation: de(ae),
        processingInstruction: de(ae),
        definition: Ee.defineModifier("definition"),
        constant: Ee.defineModifier("constant"),
        function: Ee.defineModifier("function"),
        standard: Ee.defineModifier("standard"),
        local: Ee.defineModifier("local"),
        special: Ee.defineModifier("special")
      };
    for (let we in oe) {
      let ee = oe[we];
      ee instanceof Ee && (ee.name = we)
    }
    Ke([{
      tag: oe.link,
      class: "tok-link"
    }, {
      tag: oe.heading,
      class: "tok-heading"
    }, {
      tag: oe.emphasis,
      class: "tok-emphasis"
    }, {
      tag: oe.strong,
      class: "tok-strong"
    }, {
      tag: oe.keyword,
      class: "tok-keyword"
    }, {
      tag: oe.atom,
      class: "tok-atom"
    }, {
      tag: oe.bool,
      class: "tok-bool"
    }, {
      tag: oe.url,
      class: "tok-url"
    }, {
      tag: oe.labelName,
      class: "tok-labelName"
    }, {
      tag: oe.inserted,
      class: "tok-inserted"
    }, {
      tag: oe.deleted,
      class: "tok-deleted"
    }, {
      tag: oe.literal,
      class: "tok-literal"
    }, {
      tag: oe.string,
      class: "tok-string"
    }, {
      tag: oe.number,
      class: "tok-number"
    }, {
      tag: [oe.regexp, oe.escape, oe.special(oe.string)],
      class: "tok-string2"
    }, {
      tag: oe.variableName,
      class: "tok-variableName"
    }, {
      tag: oe.local(oe.variableName),
      class: "tok-variableName tok-local"
    }, {
      tag: oe.definition(oe.variableName),
      class: "tok-variableName tok-definition"
    }, {
      tag: oe.special(oe.variableName),
      class: "tok-variableName2"
    }, {
      tag: oe.definition(oe.propertyName),
      class: "tok-propertyName tok-definition"
    }, {
      tag: oe.typeName,
      class: "tok-typeName"
    }, {
      tag: oe.namespace,
      class: "tok-namespace"
    }, {
      tag: oe.className,
      class: "tok-className"
    }, {
      tag: oe.macroName,
      class: "tok-macroName"
    }, {
      tag: oe.propertyName,
      class: "tok-propertyName"
    }, {
      tag: oe.operator,
      class: "tok-operator"
    }, {
      tag: oe.comment,
      class: "tok-comment"
    }, {
      tag: oe.meta,
      class: "tok-meta"
    }, {
      tag: oe.invalid,
      class: "tok-invalid"
    }, {
      tag: oe.punctuation,
      class: "tok-punctuation"
    }])
  },
  55023: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => Qe.l,
      g: () => Ne.v,
      k: () => Ne.G,
      l: () => Ne.J,
      p: () => Qe.q,
      q: () => DP,
      u: () => Qe.Q,
      y: () => Qe.mb
    });
    var Be = Pe(1635),
      fe = Pe(1632),
      Ee = Pe(59),
      Ne = Pe(54978),
      Qe = Pe(54986),
      Fe = Pe(55002),
      ge = Pe(55008);

    function Ue(ee, Me) {
      return Pe => {
        let {
          state: Be,
          dispatch: fe
        } = Pe;
        if (Be.readOnly) return !1;
        let Ee = ee(Me, Be);
        return !!Ee && (fe(Be.update(Ee)), !0)
      }
    }
    const Ke = Ue(Re, 0),
      ke = Ue(Oe, 0),
      ie = Ue(((ee, Me) => Oe(ee, Me, function(ee) {
        let Me = [];
        for (let Pe of ee.selection.OO) {
          let Be = ee.doc.lineAt(Pe.from),
            fe = Pe.to <= Be.to ? Be : ee.doc.lineAt(Pe.to);
          fe.from > Be.from && fe.from == Pe.to && (fe = Pe.to == Be.to + 1 ? Be : ee.doc.lineAt(Pe.to - 1));
          let Ee = Me.length - 1;
          Ee >= 0 && Me[Ee].to > Be.from ? Me[Ee].to = fe.to : Me.push({
            from: Be.from + /^\s*/.exec(Be.text)[0].length,
            to: fe.to
          })
        }
        return Me
      }(Me))), 0);

    function de(ee, Me) {
      let Pe = ee.languageDataAt("commentTokens", Me, 1);
      return Pe.length ? Pe[0] : {}
    }
    const me = 50;

    function Oe(ee, Me) {
      let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Me.selection.OO,
        Be = Pe.map((ee => de(Me, ee.from).block));
      if (!Be.every((ee => ee))) return null;
      let fe = Pe.map(((ee, Pe) => function(ee, Me, Pe, Be) {
        let fe, Ee, {
            open: Ne,
            close: Qe
          } = Me,
          Fe = ee.sliceDoc(Pe - me, Pe),
          ge = ee.sliceDoc(Be, Be + me),
          Ue = /\s*$/.exec(Fe)[0].length,
          Ke = /^\s*/.exec(ge)[0].length,
          ke = Fe.length - Ue;
        if (Fe.slice(ke - Ne.length, ke) == Ne && ge.slice(Ke, Ke + Qe.length) == Qe) return {
          open: {
            pos: Pe - Ue,
            margin: Ue && 1
          },
          close: {
            pos: Be + Ke,
            margin: Ke && 1
          }
        };
        Be - Pe <= 2 * me ? fe = Ee = ee.sliceDoc(Pe, Be) : (fe = ee.sliceDoc(Pe, Pe + me), Ee = ee.sliceDoc(Be - me, Be));
        let ie = /^\s*/.exec(fe)[0].length,
          de = /\s*$/.exec(Ee)[0].length,
          Oe = Ee.length - de - Qe.length;
        return fe.slice(ie, ie + Ne.length) == Ne && Ee.slice(Oe, Oe + Qe.length) == Qe ? {
          open: {
            pos: Pe + ie + Ne.length,
            margin: /\s/.test(fe.charAt(ie + Ne.length)) ? 1 : 0
          },
          close: {
            pos: Be - de - Qe.length,
            margin: /\s/.test(Ee.charAt(Oe - 1)) ? 1 : 0
          }
        } : null
      }(Me, Be[Pe], ee.from, ee.to)));
      if (2 != ee && !fe.every((ee => ee))) return {
        changes: Me.changes(Pe.map(((ee, Me) => fe[Me] ? [] : [{
          from: ee.from,
          insert: Be[Me].open + " "
        }, {
          from: ee.to,
          insert: " " + Be[Me].close
        }])))
      };
      if (1 != ee && fe.some((ee => ee))) {
        let ee = [];
        for (let Me, Pe = 0; Pe < fe.length; Pe++)
          if (Me = fe[Pe]) {
            let fe = Be[Pe],
              {
                open: Ee,
                close: Ne
              } = Me;
            ee.push({
              from: Ee.pos - fe.open.length,
              to: Ee.pos + Ee.margin
            }, {
              from: Ne.pos - Ne.margin,
              to: Ne.pos + fe.close.length
            })
          } return {
          changes: ee
        }
      }
      return null
    }

    function Re(ee, Me) {
      let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Me.selection.OO,
        Be = [],
        fe = -1;
      ee: for (let {
          from: Ee,
          to: Ne
        }
        of Pe) {
        let ee, Pe = Be.length,
          Qe = 1e9;
        for (let Fe = Ee; Fe <= Ne;) {
          let Pe = Me.doc.lineAt(Fe);
          if (void 0 == ee && (ee = de(Me, Pe.from).line, !ee)) continue ee;
          if (Pe.from > fe && (Ee == Ne || Ne > Pe.from)) {
            fe = Pe.from;
            let Me = /^\s*/.exec(Pe.text)[0].length,
              Ee = Me == Pe.length,
              Ne = Pe.text.slice(Me, Me + ee.length) == ee ? Me : -1;
            Me < Pe.text.length && Me < Qe && (Qe = Me), Be.push({
              line: Pe,
              comment: Ne,
              token: ee,
              indent: Me,
              empty: Ee,
              single: !1
            })
          }
          Fe = Pe.to + 1
        }
        if (Qe < 1e9)
          for (let Me = Pe; Me < Be.length; Me++) Be[Me].indent < Be[Me].line.text.length && (Be[Me].indent = Qe);
        Be.length == Pe + 1 && (Be[Pe].single = !0)
      }
      if (2 != ee && Be.some((ee => ee.comment < 0 && (!ee.empty || ee.single)))) {
        let ee = [];
        for (let {
            line: Me,
            token: fe,
            indent: Ee,
            empty: Ne,
            single: Qe
          }
          of Be) !Qe && Ne || ee.push({
          from: Me.from + Ee,
          insert: fe + " "
        });
        let Pe = Me.changes(ee);
        return {
          changes: Pe,
          selection: Me.selection.map(Pe, 1)
        }
      }
      if (1 != ee && Be.some((ee => ee.comment >= 0))) {
        let ee = [];
        for (let {
            line: Me,
            comment: Pe,
            token: fe
          }
          of Be)
          if (Pe >= 0) {
            let Be = Me.from + Pe,
              Ee = Be + fe.length;
            " " == Me.text[Ee - Me.from] && Ee++, ee.push({
              from: Be,
              to: Ee
            })
          } return {
          changes: ee
        }
      }
      return null
    }
    const ue = Ne.e.define(),
      Ze = Ne.e.define(),
      Se = Ne.q.define(),
      re = Ne.q.define({
        combine: ee => (0, Ne.V)(ee, {
          minDepth: 100,
          newGroupDelay: 500,
          joinToEvent: (ee, Me) => Me
        }, {
          minDepth: Math.max,
          newGroupDelay: Math.min,
          joinToEvent: (ee, Me) => (Pe, Be) => ee(Pe, Be) || Me(Pe, Be)
        })
      }),
      Ie = Ne.J.define({
        create: () => Ce.empty,
        update(ee, Me) {
          let Pe = Me.state.facet(re),
            Be = Me.annotation(ue);
          if (Be) {
            let fe = ae.fromTransaction(Me, Be.selection),
              Ee = Be.side,
              Ne = 0 == Ee ? ee.undone : ee.done;
            return Ne = fe ? oe(Ne, Ne.length, Pe.minDepth, fe) : le(Ne, Me.startState.selection), new Ce(0 == Ee ? Be.rest : Ne, 0 == Ee ? Ne : Be.rest)
          }
          let fe = Me.annotation(Ze);
          if ("full" != fe && "before" != fe || (ee = ee.isolate()), !1 === Me.annotation(Ne.O.addToHistory)) return Me.changes.empty ? ee : ee.addMapping(Me.changes.desc);
          let Ee = ae.fromTransaction(Me),
            Qe = Me.annotation(Ne.O.time),
            Fe = Me.annotation(Ne.O.userEvent);
          return Ee ? ee = ee.addChanges(Ee, Qe, Fe, Pe, Me) : Me.selection && (ee = ee.addSelection(Me.startState.selection, Qe, Fe, Pe.newGroupDelay)), "full" != fe && "after" != fe || (ee = ee.isolate()), ee
        },
        toJSON: ee => ({
          done: ee.done.map((ee => ee.toJSON())),
          undone: ee.undone.map((ee => ee.toJSON()))
        }),
        fromJSON: ee => new Ce(ee.done.map(ae.fromJSON), ee.undone.map(ae.fromJSON))
      });

    function De(ee, Me) {
      return function(Pe) {
        let {
          state: Be,
          dispatch: fe
        } = Pe;
        if (!Me && Be.readOnly) return !1;
        let Ee = Be.field(Ie, !1);
        if (!Ee) return !1;
        let Ne = Ee.pop(ee, Be, Me);
        return !!Ne && (fe(Ne), !0)
      }
    }
    const be = De(0, !1),
      ve = De(1, !1),
      ne = De(0, !0),
      Ae = De(1, !0);
    class ae {
      constructor(ee, Me, Pe, Be, fe) {
        this.changes = ee, this.effects = Me, this.mapped = Pe, this.startSelection = Be, this.selectionsAfter = fe
      }
      setSelAfter(ee) {
        return new ae(this.changes, this.effects, this.mapped, this.startSelection, ee)
      }
      toJSON() {
        var ee, Me, Pe;
        return {
          changes: null === (ee = this.changes) || void 0 === ee ? void 0 : ee.toJSON(),
          mapped: null === (Me = this.mapped) || void 0 === Me ? void 0 : Me.toJSON(),
          startSelection: null === (Pe = this.startSelection) || void 0 === Pe ? void 0 : Pe.toJSON(),
          selectionsAfter: this.selectionsAfter.map((ee => ee.toJSON()))
        }
      }
      static fromJSON(ee) {
        return new ae(ee.changes && Ne.ChangeSet.fromJSON(ee.changes), [], ee.mapped && Ne.g.fromJSON(ee.mapped), ee.startSelection && Ne.k.fromJSON(ee.startSelection), ee.selectionsAfter.map(Ne.k.fromJSON))
      }
      static fromTransaction(ee, Me) {
        let Pe = Je;
        for (let Be of ee.startState.facet(Se)) {
          let Me = Be(ee);
          Me.length && (Pe = Pe.concat(Me))
        }
        return !Pe.length && ee.changes.empty ? null : new ae(ee.changes.invert(ee.startState.doc), Pe, void 0, Me || ee.startState.selection, Je)
      }
      static selection(ee) {
        return new ae(void 0, Je, void 0, void 0, ee)
      }
    }

    function oe(ee, Me, Pe, Be) {
      let fe = Me + 1 > Pe + 20 ? Me - Pe - 1 : 0,
        Ee = ee.slice(fe, Me);
      return Ee.push(Be), Ee
    }

    function we(ee, Me) {
      return ee.length ? Me.length ? ee.concat(Me) : ee : Me
    }
    const Je = [],
      Xe = 200;

    function le(ee, Me) {
      if (ee.length) {
        let Pe = ee[ee.length - 1],
          Be = Pe.selectionsAfter.slice(Math.max(0, Pe.selectionsAfter.length - Xe));
        return Be.length && Be[Be.length - 1].eq(Me) ? ee : (Be.push(Me), oe(ee, ee.length - 1, 1e9, Pe.setSelAfter(Be)))
      }
      return [ae.selection([Me])]
    }

    function Ge(ee) {
      let Me = ee[ee.length - 1],
        Pe = ee.slice();
      return Pe[ee.length - 1] = Me.setSelAfter(Me.selectionsAfter.slice(0, Me.selectionsAfter.length - 1)), Pe
    }

    function Ve(ee, Me) {
      if (!ee.length) return ee;
      let Pe = ee.length,
        Be = Je;
      for (; Pe;) {
        let fe = ye(ee[Pe - 1], Me, Be);
        if (fe.changes && !fe.changes.empty || fe.effects.length) {
          let Me = ee.slice(0, Pe);
          return Me[Pe - 1] = fe, Me
        }
        Me = fe.mapped, Pe--, Be = fe.selectionsAfter
      }
      return Be.length ? [ae.selection(Be)] : Je
    }

    function ye(ee, Me, Pe) {
      let Be = we(ee.selectionsAfter.length ? ee.selectionsAfter.map((ee => ee.map(Me))) : Je, Pe);
      if (!ee.changes) return ae.selection(Be);
      let fe = ee.changes.map(Me),
        Ee = Me.mapDesc(ee.changes, !0),
        Qe = ee.mapped ? ee.mapped.composeDesc(Ee) : Ee;
      return new ae(fe, Ne.G.mapEffects(ee.effects, Me), Qe, ee.startSelection.map(Ee), Be)
    }
    const Le = /^(input\.type|delete)($|\.)/;
    class Ce {
      constructor(ee, Me) {
        let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          Be = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : void 0;
        this.done = ee, this.undone = Me, this.prevTime = Pe, this.prevUserEvent = Be
      }
      isolate() {
        return this.prevTime ? new Ce(this.done, this.undone) : this
      }
      addChanges(ee, Me, Pe, Be, fe) {
        let Ee = this.done,
          Qe = Ee[Ee.length - 1];
        return Ee = Qe && Qe.changes && !Qe.changes.empty && ee.changes && (!Pe || Le.test(Pe)) && (!Qe.selectionsAfter.length && Me - this.prevTime < Be.newGroupDelay && Be.joinToEvent(fe, function(ee, Me) {
          let Pe = [],
            Be = !1;
          return ee.iterChangedRanges(((ee, Me) => Pe.push(ee, Me))), Me.iterChangedRanges(((ee, Me, fe, Ee) => {
            for (let Ne = 0; Ne < Pe.length;) {
              let ee = Pe[Ne++],
                Me = Pe[Ne++];
              Ee >= ee && fe <= Me && (Be = !0)
            }
          })), Be
        }(Qe.changes, ee.changes)) || "input.type.compose" == Pe) ? oe(Ee, Ee.length - 1, Be.minDepth, new ae(ee.changes.compose(Qe.changes), we(Ne.G.mapEffects(ee.effects, Qe.changes), Qe.effects), Qe.mapped, Qe.startSelection, Je)) : oe(Ee, Ee.length, Be.minDepth, ee), new Ce(Ee, Je, Me, Pe)
      }
      addSelection(ee, Me, Pe, Be) {
        let fe = this.done.length ? this.done[this.done.length - 1].selectionsAfter : Je;
        return fe.length > 0 && Me - this.prevTime < Be && Pe == this.prevUserEvent && Pe && /^select($|\.)/.test(Pe) && (Ee = fe[fe.length - 1], Ne = ee, Ee.OO.length == Ne.OO.length && 0 === Ee.OO.filter(((ee, Me) => ee.empty != Ne.OO[Me].empty)).length) ? this : new Ce(le(this.done, ee), this.undone, Me, Pe);
        var Ee, Ne
      }
      addMapping(ee) {
        return new Ce(Ve(this.done, ee), Ve(this.undone, ee), this.prevTime, this.prevUserEvent)
      }
      pop(ee, Me, Pe) {
        let Be = 0 == ee ? this.done : this.undone;
        if (0 == Be.length) return null;
        let fe = Be[Be.length - 1],
          Ee = fe.selectionsAfter[0] || (fe.startSelection ? fe.startSelection.map(fe.changes.invertedDesc, 1) : Me.selection);
        if (Pe && fe.selectionsAfter.length) return Me.update({
          selection: fe.selectionsAfter[fe.selectionsAfter.length - 1],
          annotations: ue.of({
            side: ee,
            rest: Ge(Be),
            selection: Ee
          }),
          userEvent: 0 == ee ? "select.undo" : "select.redo",
          scrollIntoView: !0
        });
        if (fe.changes) {
          let Pe = 1 == Be.length ? Je : Be.slice(0, Be.length - 1);
          return fe.mapped && (Pe = Ve(Pe, fe.mapped)), Me.update({
            changes: fe.changes,
            selection: fe.startSelection,
            effects: fe.effects,
            annotations: ue.of({
              side: ee,
              rest: Pe,
              selection: Ee
            }),
            filter: !1,
            userEvent: 0 == ee ? "undo" : "redo",
            scrollIntoView: !0
          })
        }
        return null
      }
    }
    Ce.empty = new Ce(Je, Je);
    const We = [{
      key: "Mod-z",
      run: be,
      preventDefault: !0
    }, {
      key: "Mod-y",
      mac: "Mod-Shift-z",
      run: ve,
      preventDefault: !0
    }, {
      linux: "Ctrl-Shift-z",
      run: ve,
      preventDefault: !0
    }, {
      key: "Mod-u",
      run: ne,
      preventDefault: !0
    }, {
      key: "Alt-u",
      mac: "Mod-Shift-u",
      run: Ae,
      preventDefault: !0
    }];

    function Ye(ee, Me) {
      return Ne.k.create(ee.OO.map(Me), ee.mainIndex)
    }

    function Te(ee, Me) {
      return ee.update({
        selection: Me,
        scrollIntoView: !0,
        userEvent: "select"
      })
    }

    function xe(ee, Me) {
      let {
        state: Pe,
        dispatch: Be
      } = ee, fe = Ye(Pe.selection, Me);
      return !fe.eq(Pe.selection, !0) && (Be(Te(Pe, fe)), !0)
    }

    function He(ee, Me) {
      return Ne.k.cursor(Me ? ee.to : ee.from)
    }

    function qe(ee, Me) {
      return xe(ee, (Pe => Pe.empty ? ee.moveByChar(Pe, Me) : He(Pe, Me)))
    }

    function ze(ee) {
      return ee.textDirectionAt(ee.state.selection.main.head) == Qe.i.LTR
    }
    const pe = ee => qe(ee, !ze(ee)),
      ce = ee => qe(ee, ze(ee));

    function je(ee, Me) {
      return xe(ee, (Pe => Pe.empty ? ee.moveByGroup(Pe, Me) : He(Pe, Me)))
    }
    "undefined" != typeof Intl && Intl.Segmenter;

    function se(ee, Me, Pe) {
      if (Me.type.prop(Pe)) return !0;
      let Be = Me.to - Me.from;
      return Be && (Be > 2 || /[^\s,.;:]/.test(ee.sliceDoc(Me.from, Me.to))) || Me.firstChild
    }

    function he(ee, Me, Pe) {
      let Be, fe, Ee = (0, Fe.kb)(ee).resolveInner(Me.head),
        Qe = Pe ? ge.k.closedBy : ge.k.openedBy;
      for (let Ne = Me.head;;) {
        let Me = Pe ? Ee.childAfter(Ne) : Ee.childBefore(Ne);
        if (!Me) break;
        se(ee, Me, Qe) ? Ee = Me : Ne = Pe ? Me.to : Me.from
      }
      return fe = Ee.type.prop(Qe) && (Be = Pe ? (0, Fe.Z)(ee, Ee.from, 1) : (0, Fe.Z)(ee, Ee.to, -1)) && Be.matched ? Pe ? Be.end.to : Be.end.from : Pe ? Ee.to : Ee.from, Ne.k.cursor(fe, Pe ? -1 : 1)
    }

    function te(ee, Me) {
      return xe(ee, (Pe => {
        if (!Pe.empty) return He(Pe, Me);
        let Be = ee.moveVertically(Pe, Me);
        return Be.head != Pe.head ? Be : ee.moveToLineBoundary(Pe, Me)
      }))
    }
    const eM = ee => te(ee, !1),
      MM = ee => te(ee, !0);

    function PM(ee) {
      let Me, Pe = ee.scrollDOM.clientHeight < ee.scrollDOM.scrollHeight - 2,
        Be = 0,
        fe = 0;
      if (Pe) {
        for (let Me of ee.state.facet(Qe.l.scrollMargins)) {
          let Pe = Me(ee);
          (null === Pe || void 0 === Pe ? void 0 : Pe.top) && (Be = Math.max(null === Pe || void 0 === Pe ? void 0 : Pe.top, Be)), (null === Pe || void 0 === Pe ? void 0 : Pe.bottom) && (fe = Math.max(null === Pe || void 0 === Pe ? void 0 : Pe.bottom, fe))
        }
        Me = ee.scrollDOM.clientHeight - Be - fe
      } else Me = (ee.dom.ownerDocument.defaultView || window).innerHeight;
      return {
        marginTop: Be,
        marginBottom: fe,
        selfScroll: Pe,
        height: Math.max(ee.defaultLineHeight, Me - 5)
      }
    }

    function BM(ee, Me) {
      let Pe, Be = PM(ee),
        {
          state: fe
        } = ee,
        Ee = Ye(fe.selection, (Pe => Pe.empty ? ee.moveVertically(Pe, Me, Be.height) : He(Pe, Me)));
      if (Ee.eq(fe.selection)) return !1;
      if (Be.selfScroll) {
        let Me = ee.coordsAtPos(fe.selection.main.head),
          Ne = ee.scrollDOM.getBoundingClientRect(),
          Fe = Ne.top + Be.marginTop,
          ge = Ne.bottom - Be.marginBottom;
        Me && Me.top > Fe && Me.bottom < ge && (Pe = Qe.l.scrollIntoView(Ee.main.head, {
          y: "start",
          yMargin: Me.top - Fe
        }))
      }
      return ee.dispatch(Te(fe, Ee), {
        effects: Pe
      }), !0
    }
    const fM = ee => BM(ee, !1),
      EM = ee => BM(ee, !0);

    function NM(ee, Me, Pe) {
      let Be = ee.lineBlockAt(Me.head),
        fe = ee.moveToLineBoundary(Me, Pe);
      if (fe.head == Me.head && fe.head != (Pe ? Be.to : Be.from) && (fe = ee.moveToLineBoundary(Me, Pe, !1)), !Pe && fe.head == Be.from && Be.length) {
        let Pe = /^\s*/.exec(ee.state.sliceDoc(Be.from, Math.min(Be.from + 100, Be.to)))[0].length;
        Pe && Me.head != Be.from + Pe && (fe = Ne.k.cursor(Be.from + Pe))
      }
      return fe
    }

    function QM(ee, Me, Pe) {
      let Be = !1,
        fe = Ye(ee.selection, (Me => {
          let fe = (0, Fe.Z)(ee, Me.head, -1) || (0, Fe.Z)(ee, Me.head, 1) || Me.head > 0 && (0, Fe.Z)(ee, Me.head - 1, 1) || Me.head < ee.doc.length && (0, Fe.Z)(ee, Me.head + 1, -1);
          if (!fe || !fe.end) return Me;
          Be = !0;
          let Ee = fe.start.from == Me.head ? fe.end.to : fe.end.from;
          return Pe ? Ne.k.range(Me.anchor, Ee) : Ne.k.cursor(Ee)
        }));
      return !!Be && (Me(Te(ee, fe)), !0)
    }

    function FM(ee, Me) {
      let Pe = Ye(ee.state.selection, (ee => {
        let Pe = Me(ee);
        return Ne.k.range(ee.anchor, Pe.head, Pe.goalColumn, Pe.bidiLevel || void 0, Pe.assoc)
      }));
      return !Pe.eq(ee.state.selection) && (ee.dispatch(Te(ee.state, Pe)), !0)
    }

    function gM(ee, Me) {
      return FM(ee, (Pe => ee.moveByChar(Pe, Me)))
    }
    const UM = ee => gM(ee, !ze(ee)),
      KM = ee => gM(ee, ze(ee));

    function kM(ee, Me) {
      return FM(ee, (Pe => ee.moveByGroup(Pe, Me)))
    }

    function iM(ee, Me) {
      return FM(ee, (Pe => ee.moveVertically(Pe, Me)))
    }
    const dM = ee => iM(ee, !1),
      mM = ee => iM(ee, !0);

    function OM(ee, Me) {
      return FM(ee, (Pe => ee.moveVertically(Pe, Me, PM(ee).height)))
    }
    const RM = ee => OM(ee, !1),
      uM = ee => OM(ee, !0),
      ZM = ee => {
        let {
          state: Me,
          dispatch: Pe
        } = ee;
        return Pe(Te(Me, {
          anchor: 0
        })), !0
      },
      SM = ee => {
        let {
          state: Me,
          dispatch: Pe
        } = ee;
        return Pe(Te(Me, {
          anchor: Me.doc.length
        })), !0
      },
      rM = ee => {
        let {
          state: Me,
          dispatch: Pe
        } = ee;
        return Pe(Te(Me, {
          anchor: Me.selection.main.anchor,
          head: 0
        })), !0
      },
      IM = ee => {
        let {
          state: Me,
          dispatch: Pe
        } = ee;
        return Pe(Te(Me, {
          anchor: Me.selection.main.anchor,
          head: Me.doc.length
        })), !0
      };

    function DM(ee, Me) {
      let {
        state: Pe
      } = ee, Be = Pe.selection, fe = Pe.selection.OO.slice();
      for (let Ee of Pe.selection.OO) {
        let Be = Pe.doc.lineAt(Ee.head);
        if (Me ? Be.to < ee.state.doc.length : Be.from > 0)
          for (let Pe = Ee;;) {
            let Ee = ee.moveVertically(Pe, Me);
            if (Ee.head < Be.from || Ee.head > Be.to) {
              fe.some((ee => ee.head == Ee.head)) || fe.push(Ee);
              break
            }
            if (Ee.head == Pe.head) break;
            Pe = Ee
          }
      }
      return fe.length != Be.OO.length && (ee.dispatch(Te(Pe, Ne.k.create(fe, fe.length - 1))), !0)
    }

    function bM(ee, Me) {
      if (ee.state.readOnly) return !1;
      let Pe = "delete.selection",
        {
          state: Be
        } = ee,
        fe = Be.changeByRange((Be => {
          let {
            from: fe,
            to: Ee
          } = Be;
          if (fe == Ee) {
            let Ne = Me(Be);
            Ne < fe ? (Pe = "delete.backward", Ne = vM(ee, Ne, !1)) : Ne > fe && (Pe = "delete.forward", Ne = vM(ee, Ne, !0)), fe = Math.min(fe, Ne), Ee = Math.max(Ee, Ne)
          } else fe = vM(ee, fe, !1), Ee = vM(ee, Ee, !0);
          return fe == Ee ? {
            range: Be
          } : {
            changes: {
              from: fe,
              to: Ee
            },
            range: Ne.k.cursor(fe, fe < Be.head ? -1 : 1)
          }
        }));
      return !fe.changes.empty && (ee.dispatch(Be.update(fe, {
        scrollIntoView: !0,
        userEvent: Pe,
        effects: "delete.selection" == Pe ? Qe.l.announce.of(Be.phrase("Selection deleted")) : void 0
      })), !0)
    }

    function vM(ee, Me, Pe) {
      if (ee instanceof Qe.l)
        for (let Be of ee.state.facet(Qe.l.atomicRanges).map((Me => Me(ee)))) Be.between(Me, Me, ((ee, Be) => {
          ee < Me && Be > Me && (Me = Pe ? Be : ee)
        }));
      return Me
    }
    const nM = (ee, Me, Pe) => bM(ee, (Be => {
        let fe, Ee, Qe = Be.from,
          {
            state: ge
          } = ee,
          Ue = ge.doc.lineAt(Qe);
        if (Pe && !Me && Qe > Ue.from && Qe < Ue.from + 200 && !/[^ \t]/.test(fe = Ue.text.slice(0, Qe - Ue.from))) {
          if ("\t" == fe[fe.length - 1]) return Qe - 1;
          let ee = (0, Ne.Z)(fe, ge.tabSize) % (0, Fe.N)(ge) || (0, Fe.N)(ge);
          for (let Me = 0; Me < ee && " " == fe[fe.length - 1 - Me]; Me++) Qe--;
          Ee = Qe
        } else Ee = (0, Ne.bb)(Ue.text, Qe - Ue.from, Me, Me) + Ue.from, Ee == Qe && Ue.number != (Me ? ge.doc.lines : 1) ? Ee += Me ? 1 : -1 : !Me && /[\ufe00-\ufe0f]/.test(Ue.text.slice(Ee - Ue.from, Qe - Ue.from)) && (Ee = (0, Ne.bb)(Ue.text, Ee - Ue.from, !1, !1) + Ue.from);
        return Ee
      })),
      AM = ee => nM(ee, !1, !0),
      aM = ee => nM(ee, !0, !1),
      oM = (ee, Me) => bM(ee, (Pe => {
        let Be = Pe.head,
          {
            state: fe
          } = ee,
          Ee = fe.doc.lineAt(Be),
          Qe = fe.charCategorizer(Be);
        for (let ee = null;;) {
          if (Be == (Me ? Ee.to : Ee.from)) {
            Be == Pe.head && Ee.number != (Me ? fe.doc.lines : 1) && (Be += Me ? 1 : -1);
            break
          }
          let Fe = (0, Ne.bb)(Ee.text, Be - Ee.from, Me) + Ee.from,
            ge = Ee.text.slice(Math.min(Be, Fe) - Ee.from, Math.max(Be, Fe) - Ee.from),
            Ue = Qe(ge);
          if (null != ee && Ue != ee) break;
          " " == ge && Be == Pe.head || (ee = Ue), Be = Fe
        }
        return Be
      })),
      wM = ee => oM(ee, !1);

    function JM(ee) {
      let Me = [],
        Pe = -1;
      for (let Be of ee.selection.OO) {
        let fe = ee.doc.lineAt(Be.from),
          Ee = ee.doc.lineAt(Be.to);
        if (Be.empty || Be.to != Ee.from || (Ee = ee.doc.lineAt(Be.to - 1)), Pe >= fe.number) {
          let ee = Me[Me.length - 1];
          ee.to = Ee.to, ee.OO.push(Be)
        } else Me.push({
          from: fe.from,
          to: Ee.to,
          OO: [Be]
        });
        Pe = Ee.number + 1
      }
      return Me
    }

    function XM(ee, Me, Pe) {
      if (ee.readOnly) return !1;
      let Be = [],
        fe = [];
      for (let Ee of JM(ee)) {
        if (Pe ? Ee.to == ee.doc.length : 0 == Ee.from) continue;
        let Me = ee.doc.lineAt(Pe ? Ee.to + 1 : Ee.from - 1),
          Qe = Me.length + 1;
        if (Pe) {
          Be.push({
            from: Ee.to,
            to: Me.to
          }, {
            from: Ee.from,
            insert: Me.text + ee.lineBreak
          });
          for (let Me of Ee.OO) fe.push(Ne.k.range(Math.min(ee.doc.length, Me.anchor + Qe), Math.min(ee.doc.length, Me.head + Qe)))
        } else {
          Be.push({
            from: Me.from,
            to: Ee.from
          }, {
            from: Ee.to,
            insert: ee.lineBreak + Me.text
          });
          for (let ee of Ee.OO) fe.push(Ne.k.range(ee.anchor - Qe, ee.head - Qe))
        }
      }
      return !!Be.length && (Me(ee.update({
        changes: Be,
        scrollIntoView: !0,
        selection: Ne.k.create(fe, ee.selection.mainIndex),
        userEvent: "move.line"
      })), !0)
    }

    function lM(ee, Me, Pe) {
      if (ee.readOnly) return !1;
      let Be = [];
      for (let Ee of JM(ee)) Pe ? Be.push({
        from: Ee.from,
        insert: ee.doc.slice(Ee.from, Ee.to) + ee.lineBreak
      }) : Be.push({
        from: Ee.to,
        insert: ee.lineBreak + ee.doc.slice(Ee.from, Ee.to)
      });
      let fe = ee.changes(Be);
      return Me(ee.update({
        changes: fe,
        selection: ee.selection.map(fe, Pe ? 1 : -1),
        scrollIntoView: !0,
        userEvent: "input.copyline"
      })), !0
    }
    const GM = VM(!1);

    function VM(ee) {
      return Me => {
        let {
          state: Pe,
          dispatch: Be
        } = Me;
        if (Pe.readOnly) return !1;
        let fe = Pe.changeByRange((Me => {
          let {
            from: Be,
            to: fe
          } = Me, Ee = Pe.doc.lineAt(Be), Qe = !ee && Be == fe && function(ee, Me) {
            if (/\(\)|\[\]|\{\}/.test(ee.sliceDoc(Me - 1, Me + 1))) return {
              from: Me,
              to: Me
            };
            let Pe, Be = (0, Fe.kb)(ee).resolveInner(Me),
              fe = Be.childBefore(Me),
              Ee = Be.childAfter(Me);
            return fe && Ee && fe.to <= Me && Ee.from >= Me && (Pe = fe.type.prop(ge.k.closedBy)) && Pe.indexOf(Ee.name) > -1 && ee.doc.lineAt(fe.to).from == ee.doc.lineAt(Ee.from).from && !/\S/.test(ee.sliceDoc(fe.to, Ee.from)) ? {
              from: fe.to,
              to: Ee.from
            } : null
          }(Pe, Be);
          ee && (Be = fe = (fe <= Ee.to ? Ee : Pe.doc.lineAt(fe)).to);
          let Ue = new Fe.e(Pe, {
              simulateBreak: Be,
              simulateDoubleBreak: !!Qe
            }),
            Ke = (0, Fe.R)(Ue, Be);
          for (null == Ke && (Ke = (0, Ne.Z)(/^\s*/.exec(Pe.doc.lineAt(Be).text)[0], Pe.tabSize)); fe < Ee.to && /\s/.test(Ee.text[fe - Ee.from]);) fe++;
          Qe ? ({
            from: Be,
            to: fe
          } = Qe) : Be > Ee.from && Be < Ee.from + 100 && !/\S/.test(Ee.text.slice(0, Be)) && (Be = Ee.from);
          let ke = ["", (0, Fe.W)(Pe, Ke)];
          return Qe && ke.push((0, Fe.W)(Pe, Ue.lineIndent(Ee.from, -1))), {
            changes: {
              from: Be,
              to: fe,
              insert: Ne.K.of(ke)
            },
            range: Ne.k.cursor(Be + 1 + ke[1].length)
          }
        }));
        return Be(Pe.update(fe, {
          scrollIntoView: !0,
          userEvent: "input"
        })), !0
      }
    }

    function yM(ee, Me) {
      let Pe = -1;
      return ee.changeByRange((Be => {
        let fe = [];
        for (let Ne = Be.from; Ne <= Be.to;) {
          let Ee = ee.doc.lineAt(Ne);
          Ee.number > Pe && (Be.empty || Be.to > Ee.from) && (Me(Ee, fe, Be), Pe = Ee.number), Ne = Ee.to + 1
        }
        let Ee = ee.changes(fe);
        return {
          changes: fe,
          range: Ne.k.range(Ee.mapPos(Be.anchor, 1), Ee.mapPos(Be.head, 1))
        }
      }))
    }
    const LM = ee => {
        let {
          state: Me,
          dispatch: Pe
        } = ee;
        return !Me.readOnly && (Pe(Me.update(yM(Me, ((ee, Pe) => {
          Pe.push({
            from: ee.from,
            insert: Me.facet(Fe.X)
          })
        })), {
          userEvent: "input.indent"
        })), !0)
      },
      CM = ee => {
        let {
          state: Me,
          dispatch: Pe
        } = ee;
        return !Me.readOnly && (Pe(Me.update(yM(Me, ((ee, Pe) => {
          let Be = /^\s*/.exec(ee.text)[0];
          if (!Be) return;
          let fe = (0, Ne.Z)(Be, Me.tabSize),
            Ee = 0,
            Qe = (0, Fe.W)(Me, Math.max(0, fe - (0, Fe.N)(Me)));
          for (; Ee < Be.length && Ee < Qe.length && Be.charCodeAt(Ee) == Qe.charCodeAt(Ee);) Ee++;
          Pe.push({
            from: ee.from + Ee,
            to: ee.from + Be.length,
            insert: Qe.slice(Ee)
          })
        })), {
          userEvent: "delete.dedent"
        })), !0)
      },
      WM = [{
        key: "Alt-ArrowLeft",
        mac: "Ctrl-ArrowLeft",
        run: ee => xe(ee, (Me => he(ee.state, Me, !ze(ee)))),
        shift: ee => FM(ee, (Me => he(ee.state, Me, !ze(ee))))
      }, {
        key: "Alt-ArrowRight",
        mac: "Ctrl-ArrowRight",
        run: ee => xe(ee, (Me => he(ee.state, Me, ze(ee)))),
        shift: ee => FM(ee, (Me => he(ee.state, Me, ze(ee))))
      }, {
        key: "Alt-ArrowUp",
        run: ee => {
          let {
            state: Me,
            dispatch: Pe
          } = ee;
          return XM(Me, Pe, !1)
        }
      }, {
        key: "Shift-Alt-ArrowUp",
        run: ee => {
          let {
            state: Me,
            dispatch: Pe
          } = ee;
          return lM(Me, Pe, !1)
        }
      }, {
        key: "Alt-ArrowDown",
        run: ee => {
          let {
            state: Me,
            dispatch: Pe
          } = ee;
          return XM(Me, Pe, !0)
        }
      }, {
        key: "Shift-Alt-ArrowDown",
        run: ee => {
          let {
            state: Me,
            dispatch: Pe
          } = ee;
          return lM(Me, Pe, !0)
        }
      }, {
        key: "Mod-Alt-ArrowUp",
        run: ee => DM(ee, !1)
      }, {
        key: "Mod-Alt-ArrowDown",
        run: ee => DM(ee, !0)
      }, {
        key: "Escape",
        run: ee => {
          let {
            state: Me,
            dispatch: Pe
          } = ee, Be = Me.selection, fe = null;
          return Be.OO.length > 1 ? fe = Ne.k.create([Be.main]) : Be.main.empty || (fe = Ne.k.create([Ne.k.cursor(Be.main.head)])), !!fe && (Pe(Te(Me, fe)), !0)
        }
      }, {
        key: "Mod-Enter",
        run: VM(!0)
      }, {
        key: "Alt-l",
        mac: "Ctrl-l",
        run: ee => {
          let {
            state: Me,
            dispatch: Pe
          } = ee, Be = JM(Me).map((ee => {
            let {
              from: Pe,
              to: Be
            } = ee;
            return Ne.k.range(Pe, Math.min(Be + 1, Me.doc.length))
          }));
          return Pe(Me.update({
            selection: Ne.k.create(Be),
            userEvent: "select"
          })), !0
        }
      }, {
        key: "Mod-i",
        run: ee => {
          let {
            state: Me,
            dispatch: Pe
          } = ee, Be = Ye(Me.selection, (ee => {
            let Pe = (0, Fe.kb)(Me),
              Be = Pe.resolveStack(ee.from, 1);
            if (ee.empty) {
              let Me = Pe.resolveStack(ee.from, -1);
              Me.node.from >= Be.node.from && Me.node.to <= Be.node.to && (Be = Me)
            }
            for (let Me = Be; Me; Me = Me.next) {
              let {
                node: Pe
              } = Me;
              if ((Pe.from < ee.from && Pe.to >= ee.to || Pe.to > ee.to && Pe.from <= ee.from) && Me.next) return Ne.k.range(Pe.to, Pe.from)
            }
            return ee
          }));
          return !Be.eq(Me.selection) && (Pe(Te(Me, Be)), !0)
        },
        preventDefault: !0
      }, {
        key: "Mod-[",
        run: CM
      }, {
        key: "Mod-]",
        run: LM
      }, {
        key: "Mod-Alt-\\",
        run: ee => {
          let {
            state: Me,
            dispatch: Pe
          } = ee;
          if (Me.readOnly) return !1;
          let Be = Object.create(null),
            fe = new Fe.e(Me, {
              overrideIndentation: ee => {
                let Me = Be[ee];
                return null == Me ? -1 : Me
              }
            }),
            Ee = yM(Me, ((ee, Pe, Ee) => {
              let Ne = (0, Fe.R)(fe, ee.from);
              if (null == Ne) return;
              /\S/.test(ee.text) || (Ne = 0);
              let Qe = /^\s*/.exec(ee.text)[0],
                ge = (0, Fe.W)(Me, Ne);
              (Qe != ge || Ee.from < ee.from + Qe.length) && (Be[ee.from] = Ne, Pe.push({
                from: ee.from,
                to: ee.from + Qe.length,
                insert: ge
              }))
            }));
          return Ee.changes.empty || Pe(Me.update(Ee, {
            userEvent: "indent"
          })), !0
        }
      }, {
        key: "Shift-Mod-k",
        run: ee => {
          if (ee.state.readOnly) return !1;
          let {
            state: Me
          } = ee, Pe = Me.changes(JM(Me).map((ee => {
            let {
              from: Pe,
              to: Be
            } = ee;
            return Pe > 0 ? Pe-- : Be < Me.doc.length && Be++, {
              from: Pe,
              to: Be
            }
          }))), Be = Ye(Me.selection, (Me => {
            let Pe;
            if (ee.lineWrapping) {
              let Be = ee.lineBlockAt(Me.head),
                fe = ee.coordsAtPos(Me.head, Me.assoc || 1);
              fe && (Pe = Be.bottom + ee.documentTop - fe.bottom + ee.defaultLineHeight / 2)
            }
            return ee.moveVertically(Me, !0, Pe)
          })).map(Pe);
          return ee.dispatch({
            changes: Pe,
            selection: Be,
            scrollIntoView: !0,
            userEvent: "delete.line"
          }), !0
        }
      }, {
        key: "Shift-Mod-\\",
        run: ee => {
          let {
            state: Me,
            dispatch: Pe
          } = ee;
          return QM(Me, Pe, !1)
        }
      }, {
        key: "Mod-/",
        run: ee => {
          let {
            state: Me
          } = ee, Pe = Me.doc.lineAt(Me.selection.main.from), Be = de(ee.state, Pe.from);
          return Be.line ? Ke(ee) : !!Be.block && ie(ee)
        }
      }, {
        key: "Alt-A",
        run: ke
      }, {
        key: "Ctrl-m",
        mac: "Shift-Alt-m",
        run: ee => (ee.setTabFocusMode(), !0)
      }].concat([{
        key: "ArrowLeft",
        run: pe,
        shift: UM,
        preventDefault: !0
      }, {
        key: "Mod-ArrowLeft",
        mac: "Alt-ArrowLeft",
        run: ee => je(ee, !ze(ee)),
        shift: ee => kM(ee, !ze(ee)),
        preventDefault: !0
      }, {
        mac: "Cmd-ArrowLeft",
        run: ee => xe(ee, (Me => NM(ee, Me, !ze(ee)))),
        shift: ee => FM(ee, (Me => NM(ee, Me, !ze(ee)))),
        preventDefault: !0
      }, {
        key: "ArrowRight",
        run: ce,
        shift: KM,
        preventDefault: !0
      }, {
        key: "Mod-ArrowRight",
        mac: "Alt-ArrowRight",
        run: ee => je(ee, ze(ee)),
        shift: ee => kM(ee, ze(ee)),
        preventDefault: !0
      }, {
        mac: "Cmd-ArrowRight",
        run: ee => xe(ee, (Me => NM(ee, Me, ze(ee)))),
        shift: ee => FM(ee, (Me => NM(ee, Me, ze(ee)))),
        preventDefault: !0
      }, {
        key: "ArrowUp",
        run: eM,
        shift: dM,
        preventDefault: !0
      }, {
        mac: "Cmd-ArrowUp",
        run: ZM,
        shift: rM
      }, {
        mac: "Ctrl-ArrowUp",
        run: fM,
        shift: RM
      }, {
        key: "ArrowDown",
        run: MM,
        shift: mM,
        preventDefault: !0
      }, {
        mac: "Cmd-ArrowDown",
        run: SM,
        shift: IM
      }, {
        mac: "Ctrl-ArrowDown",
        run: EM,
        shift: uM
      }, {
        key: "PageUp",
        run: fM,
        shift: RM
      }, {
        key: "PageDown",
        run: EM,
        shift: uM
      }, {
        key: "Home",
        run: ee => xe(ee, (Me => NM(ee, Me, !1))),
        shift: ee => FM(ee, (Me => NM(ee, Me, !1))),
        preventDefault: !0
      }, {
        key: "Mod-Home",
        run: ZM,
        shift: rM
      }, {
        key: "End",
        run: ee => xe(ee, (Me => NM(ee, Me, !0))),
        shift: ee => FM(ee, (Me => NM(ee, Me, !0))),
        preventDefault: !0
      }, {
        key: "Mod-End",
        run: SM,
        shift: IM
      }, {
        key: "Enter",
        run: GM,
        shift: GM
      }, {
        key: "Mod-a",
        run: ee => {
          let {
            state: Me,
            dispatch: Pe
          } = ee;
          return Pe(Me.update({
            selection: {
              anchor: 0,
              head: Me.doc.length
            },
            userEvent: "select"
          })), !0
        }
      }, {
        key: "Backspace",
        run: AM,
        shift: AM,
        preventDefault: !0
      }, {
        key: "Delete",
        run: aM,
        preventDefault: !0
      }, {
        key: "Mod-Backspace",
        mac: "Alt-Backspace",
        run: wM,
        preventDefault: !0
      }, {
        key: "Mod-Delete",
        mac: "Alt-Delete",
        run: ee => oM(ee, !0),
        preventDefault: !0
      }, {
        mac: "Mod-Backspace",
        run: ee => bM(ee, (Me => {
          let Pe = ee.moveToLineBoundary(Me, !1).head;
          return Me.head > Pe ? Pe : Math.max(0, Me.head - 1)
        })),
        preventDefault: !0
      }, {
        mac: "Mod-Delete",
        run: ee => bM(ee, (Me => {
          let Pe = ee.moveToLineBoundary(Me, !0).head;
          return Me.head < Pe ? Pe : Math.min(ee.state.doc.length, Me.head + 1)
        })),
        preventDefault: !0
      }].concat([{
        key: "Ctrl-b",
        run: pe,
        shift: UM,
        preventDefault: !0
      }, {
        key: "Ctrl-f",
        run: ce,
        shift: KM
      }, {
        key: "Ctrl-p",
        run: eM,
        shift: dM
      }, {
        key: "Ctrl-n",
        run: MM,
        shift: mM
      }, {
        key: "Ctrl-a",
        run: ee => xe(ee, (Me => Ne.k.cursor(ee.lineBlockAt(Me.head).from, 1))),
        shift: ee => FM(ee, (Me => Ne.k.cursor(ee.lineBlockAt(Me.head).from)))
      }, {
        key: "Ctrl-e",
        run: ee => xe(ee, (Me => Ne.k.cursor(ee.lineBlockAt(Me.head).to, -1))),
        shift: ee => FM(ee, (Me => Ne.k.cursor(ee.lineBlockAt(Me.head).to)))
      }, {
        key: "Ctrl-d",
        run: aM
      }, {
        key: "Ctrl-h",
        run: AM
      }, {
        key: "Ctrl-k",
        run: ee => bM(ee, (Me => {
          let Pe = ee.lineBlockAt(Me.head).to;
          return Me.head < Pe ? Pe : Math.min(ee.state.doc.length, Me.head + 1)
        }))
      }, {
        key: "Ctrl-Alt-h",
        run: wM
      }, {
        key: "Ctrl-o",
        run: ee => {
          let {
            state: Me,
            dispatch: Pe
          } = ee;
          if (Me.readOnly) return !1;
          let Be = Me.changeByRange((ee => ({
            changes: {
              from: ee.from,
              to: ee.to,
              insert: Ne.K.of(["", ""])
            },
            range: Ne.k.cursor(ee.from)
          })));
          return Pe(Me.update(Be, {
            scrollIntoView: !0,
            userEvent: "input"
          })), !0
        }
      }, {
        key: "Ctrl-t",
        run: ee => {
          let {
            state: Me,
            dispatch: Pe
          } = ee;
          if (Me.readOnly) return !1;
          let Be = Me.changeByRange((ee => {
            if (!ee.empty || 0 == ee.from || ee.from == Me.doc.length) return {
              range: ee
            };
            let Pe = ee.from,
              Be = Me.doc.lineAt(Pe),
              fe = Pe == Be.from ? Pe - 1 : (0, Ne.bb)(Be.text, Pe - Be.from, !1) + Be.from,
              Ee = Pe == Be.to ? Pe + 1 : (0, Ne.bb)(Be.text, Pe - Be.from, !0) + Be.from;
            return {
              changes: {
                from: fe,
                to: Ee,
                insert: Me.doc.slice(Pe, Ee).append(Me.doc.slice(fe, Pe))
              },
              range: Ne.k.cursor(Ee)
            }
          }));
          return !Be.changes.empty && (Pe(Me.update(Be, {
            scrollIntoView: !0,
            userEvent: "move.character"
          })), !0)
        }
      }, {
        key: "Ctrl-v",
        run: EM
      }].map((ee => ({
        mac: ee.key,
        run: ee.run,
        shift: ee.shift
      }))))),
      YM = {
        key: "Tab",
        run: LM,
        shift: CM
      };
    var TM = Pe(55026),
      xM = Pe(54969),
      HM = Pe(55033),
      qM = function(ee) {
        void 0 === ee && (ee = {});
        var {
          crosshairCursor: Me = !1
        } = ee, Pe = [];
        !1 !== ee.closeBracketsKeymap && (Pe = Pe.concat(xM.e)), !1 !== ee.defaultKeymap && (Pe = Pe.concat(WM)), !1 !== ee.searchKeymap && (Pe = Pe.concat(TM.h)), !1 !== ee.historyKeymap && (Pe = Pe.concat(We)), !1 !== ee.foldKeymap && (Pe = Pe.concat(Fe.H)), !1 !== ee.completionKeymap && (Pe = Pe.concat(xM.l)), !1 !== ee.lintKeymap && (Pe = Pe.concat(HM.d));
        var Be = [];
        return !1 !== ee.lineNumbers && Be.push((0, Qe.T)()), !1 !== ee.highlightActiveLineGutter && Be.push((0, Qe.L)()), !1 !== ee.highlightSpecialChars && Be.push((0, Qe.O)()), !1 !== ee.history && Be.push(function() {
          let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return [Ie, re.of(ee), Qe.l.domEventHandlers({
            beforeinput(ee, Me) {
              let Pe = "historyUndo" == ee.inputType ? be : "historyRedo" == ee.inputType ? ve : null;
              return !!Pe && (ee.preventDefault(), Pe(Me))
            }
          })]
        }()), !1 !== ee.foldGutter && Be.push((0, Fe.B)()), !1 !== ee.drawSelection && Be.push((0, Qe.y)()), !1 !== ee.dropCursor && Be.push((0, Qe.A)()), !1 !== ee.allowMultipleSelections && Be.push(Ne.o.allowMultipleSelections.of(!0)), !1 !== ee.indentOnInput && Be.push((0, Fe.V)()), !1 !== ee.syntaxHighlighting && Be.push((0, Fe.db)(Fe.s, {
          fallback: !0
        })), !1 !== ee.bracketMatching && Be.push((0, Fe.m)()), !1 !== ee.closeBrackets && Be.push((0, xM.f)()), !1 !== ee.autocompletion && Be.push((0, xM.c)()), !1 !== ee.rectangularSelection && Be.push((0, Qe.bb)()), !1 !== Me && Be.push((0, Qe.u)()), !1 !== ee.highlightActiveLine && Be.push((0, Qe.N)()), !1 !== ee.highlightSelectionMatches && Be.push((0, TM.f)()), ee.tabSize && "number" === typeof ee.tabSize && Be.push(Fe.X.of(" ".repeat(ee.tabSize))), Be.concat([Qe.S.of(Pe.flat())]).filter(Boolean)
      },
      zM = Pe(55014);
    const pM = "#e5c07b",
      cM = "#e06c75",
      jM = "#56b6c2",
      sM = "#ffffff",
      hM = "#abb2bf",
      tM = "#7d8799",
      eP = "#61afef",
      MP = "#98c379",
      PP = "#d19a66",
      BP = "#c678dd",
      fP = "#21252b",
      EP = "#2c313a",
      NP = "#282c34",
      QP = "#353a42",
      FP = "#3E4451",
      gP = "#528bff",
      UP = Qe.l.theme({
        "&": {
          color: hM,
          backgroundColor: NP
        },
        ".cm-content": {
          caretColor: gP
        },
        ".cm-cursor, .cm-dropCursor": {
          borderLeftColor: gP
        },
        "&.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionBackground, .cm-selectionBackground, .cm-content ::selection": {
          backgroundColor: FP
        },
        ".cm-panels": {
          backgroundColor: fP,
          color: hM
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
          backgroundColor: NP,
          color: tM,
          border: "none"
        },
        ".cm-activeLineGutter": {
          backgroundColor: EP
        },
        ".cm-foldPlaceholder": {
          backgroundColor: "transparent",
          border: "none",
          color: "#ddd"
        },
        ".cm-tooltip": {
          border: "none",
          backgroundColor: QP
        },
        ".cm-tooltip .cm-tooltip-arrow:before": {
          borderTopColor: "transparent",
          borderBottomColor: "transparent"
        },
        ".cm-tooltip .cm-tooltip-arrow:after": {
          borderTopColor: QP,
          borderBottomColor: QP
        },
        ".cm-tooltip-autocomplete": {
          "& > ul > li[aria-selected]": {
            backgroundColor: EP,
            color: hM
          }
        }
      }, {
        dark: !0
      }),
      KP = Fe.c.define([{
        tag: zM.l.keyword,
        color: BP
      }, {
        tag: [zM.l.name, zM.l.deleted, zM.l.character, zM.l.propertyName, zM.l.macroName],
        color: cM
      }, {
        tag: [zM.l.function(zM.l.variableName), zM.l.labelName],
        color: eP
      }, {
        tag: [zM.l.color, zM.l.constant(zM.l.name), zM.l.standard(zM.l.name)],
        color: PP
      }, {
        tag: [zM.l.definition(zM.l.name), zM.l.separator],
        color: hM
      }, {
        tag: [zM.l.typeName, zM.l.className, zM.l.number, zM.l.changed, zM.l.annotation, zM.l.modifier, zM.l.self, zM.l.namespace],
        color: pM
      }, {
        tag: [zM.l.operator, zM.l.operatorKeyword, zM.l.url, zM.l.escape, zM.l.regexp, zM.l.link, zM.l.special(zM.l.string)],
        color: jM
      }, {
        tag: [zM.l.meta, zM.l.comment],
        color: tM
      }, {
        tag: zM.l.strong,
        fontWeight: "bold"
      }, {
        tag: zM.l.emphasis,
        fontStyle: "italic"
      }, {
        tag: zM.l.strikethrough,
        textDecoration: "line-through"
      }, {
        tag: zM.l.link,
        color: tM,
        textDecoration: "underline"
      }, {
        tag: zM.l.heading,
        fontWeight: "bold",
        color: cM
      }, {
        tag: [zM.l.atom, zM.l.bool, zM.l.special(zM.l.variableName)],
        color: PP
      }, {
        tag: [zM.l.processingInstruction, zM.l.string, zM.l.inserted],
        color: MP
      }, {
        tag: zM.l.invalid,
        color: sM
      }]),
      kP = [UP, (0, Fe.db)(KP)];
    var iP = Qe.l.theme({
      "&": {
        backgroundColor: "#fff"
      }
    }, {
      dark: !1
    });
    class dP {
      constructor(ee, Me) {
        this.timeLeftMS = void 0, this.timeoutMS = void 0, this.isCancelled = !1, this.isTimeExhausted = !1, this.callbacks = [], this.timeLeftMS = Me, this.timeoutMS = Me, this.callbacks.push(ee)
      }
      IK() {
        if (!this.isCancelled && !this.isTimeExhausted && (this.timeLeftMS--, this.timeLeftMS <= 0)) {
          this.isTimeExhausted = !0;
          var ee = this.callbacks.slice();
          this.callbacks.length = 0, ee.forEach((ee => {
            try {
              ee()
            } catch (Me) {
              console.error("TimeoutLatch callback error:", Me)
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
    class mP {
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
            ee.IK(), ee.isDone && this.remove(ee)
          }))
        }), 1))
      }
      stop() {
        null !== this.interval && (clearInterval(this.interval), this.interval = null)
      }
    }
    var OP = null,
      RP = Ne.e.define(),
      uP = [];

    function ZP(ee) {
      var {
        value: Me,
        selection: Pe,
        onChange: Be,
        onStatistics: fe,
        onCreateEditor: Fe,
        onUpdate: ge,
        extensions: Ue = uP,
        autoFocus: Ke,
        theme: ke = "light",
        height: ie = null,
        minHeight: de = null,
        maxHeight: me = null,
        width: Oe = null,
        minWidth: Re = null,
        maxWidth: ue = null,
        placeholder: Ze = "",
        editable: Se = !0,
        readOnly: re = !1,
        indentWithTab: Ie = !0,
        basicSetup: De = !0,
        root: be,
        initialState: ve
      } = ee, [ne, Ae] = (0, Ee.useState)(), [ae, oe] = (0, Ee.useState)(), [we, Je] = (0, Ee.useState)(), Xe = (0, Ee.useState)((() => ({
        current: null
      })))[0], le = (0, Ee.useState)((() => ({
        current: null
      })))[0], Ge = Qe.l.theme({
        "&": {
          height: ie,
          minHeight: de,
          maxHeight: me,
          width: Oe,
          minWidth: Re,
          maxWidth: ue
        },
        "& .cm-scroller": {
          height: "100% !important"
        }
      }), Ve = Qe.l.updateListener.of((ee => {
        if (ee.docChanged && "function" === typeof Be && !ee.transactions.some((ee => ee.annotation(RP)))) {
          Xe.current ? Xe.current.reset() : (Xe.current = new dP((() => {
            if (le.current) {
              var ee = le.current;
              le.current = null, ee()
            }
            Xe.current = null
          }), 200), ("undefined" === typeof window ? new mP : (OP || (OP = new mP), OP)).add(Xe.current));
          var Me = ee.state.doc.toString();
          Be(Me, ee)
        }
        fe && fe((ee => ({
          line: ee.state.doc.lineAt(ee.state.selection.main.from),
          lineCount: ee.state.doc.lines,
          lineBreak: ee.state.lineBreak,
          length: ee.state.doc.length,
          readOnly: ee.state.readOnly,
          tabSize: ee.state.tabSize,
          selection: ee.state.selection,
          selectionAsSingle: ee.state.selection.asSingle().main,
          OO: ee.state.selection.OO,
          selectionCode: ee.state.sliceDoc(ee.state.selection.main.from, ee.state.selection.main.to),
          selections: ee.state.selection.OO.map((Me => ee.state.sliceDoc(Me.from, Me.to))),
          selectedText: ee.state.selection.OO.some((ee => !ee.empty))
        }))(ee))
      })), ye = function(ee) {
        void 0 === ee && (ee = {});
        var {
          indentWithTab: Me = !0,
          editable: Pe = !0,
          readOnly: Be = !1,
          theme: fe = "light",
          placeholder: Ee = "",
          basicSetup: Fe = !0
        } = ee, ge = [];
        switch (Me && ge.unshift(Qe.S.of([YM])), Fe && ("boolean" === typeof Fe ? ge.unshift(qM()) : ge.unshift(qM(Fe))), Ee && ge.unshift((0, Qe.Z)(Ee)), fe) {
          case "light":
            ge.push(iP);
            break;
          case "dark":
            ge.push(kP);
            break;
          case "none":
            break;
          default:
            ge.push(fe)
        }
        return !1 === Pe && ge.push(Qe.l.editable.of(!1)), Be && ge.push(Ne.o.readOnly.of(!0)), [...ge]
      }({
        theme: ke,
        editable: Se,
        readOnly: re,
        placeholder: Ze,
        indentWithTab: Ie,
        basicSetup: De
      }), Le = [Ve, Ge, ...ye];
      return ge && "function" === typeof ge && Le.push(Qe.l.updateListener.of(ge)), Le = Le.concat(Ue), (0, Ee.useLayoutEffect)((() => {
        if (ne && !we) {
          var ee = {
              doc: Me,
              selection: Pe,
              extensions: Le
            },
            Be = ve ? Ne.o.fromJSON(ve.json, ee, ve.fields) : Ne.o.create(ee);
          if (Je(Be), !ae) {
            var fe = new Qe.l({
              state: Be,
              parent: ne,
              root: be
            });
            oe(fe), Fe && Fe(fe, Be)
          }
        }
        return () => {
          ae && (Je(void 0), oe(void 0))
        }
      }), [ne, we]), (0, Ee.useEffect)((() => {
        ee.container && Ae(ee.container)
      }), [ee.container]), (0, Ee.useEffect)((() => () => {
        ae && (ae.destroy(), oe(void 0)), Xe.current && (Xe.current.cancel(), Xe.current = null)
      }), [ae]), (0, Ee.useEffect)((() => {
        Ke && ae && ae.focus()
      }), [Ke, ae]), (0, Ee.useEffect)((() => {
        ae && ae.dispatch({
          effects: Ne.G.reconfigure.of(Le)
        })
      }), [ke, Ue, ie, de, me, Oe, Re, ue, Ze, Se, re, Ie, De, Be, ge]), (0, Ee.useEffect)((() => {
        if (void 0 !== Me) {
          var ee = ae ? ae.state.doc.toString() : "";
          if (ae && Me !== ee) {
            var Pe = () => {
              ae && Me !== ae.state.doc.toString() && ae.dispatch({
                changes: {
                  from: 0,
                  to: ae.state.doc.toString().length,
                  insert: Me || ""
                },
                annotations: [RP.of(!0)]
              })
            };
            Xe.current && !Xe.current.isDone ? le.current = Pe : Pe()
          }
        }
      }), [Me, ae]), {
        state: we,
        setState: Je,
        view: ae,
        setView: oe,
        container: ne,
        setContainer: Ae
      }
    }
    var SP = Pe(1456),
      rP = ["className", "value", "selection", "extensions", "onChange", "onStatistics", "onCreateEditor", "onUpdate", "autoFocus", "theme", "height", "minHeight", "maxHeight", "width", "minWidth", "maxWidth", "basicSetup", "placeholder", "indentWithTab", "editable", "readOnly", "root", "initialState"],
      IP = (0, Ee.forwardRef)(((ee, Me) => {
        var {
          className: Pe,
          value: Ne = "",
          selection: Qe,
          extensions: Fe = [],
          onChange: ge,
          onStatistics: Ue,
          onCreateEditor: Ke,
          onUpdate: ke,
          autoFocus: ie,
          theme: de = "light",
          height: me,
          minHeight: Oe,
          maxHeight: Re,
          width: ue,
          minWidth: Ze,
          maxWidth: Se,
          basicSetup: re,
          placeholder: Ie,
          indentWithTab: De,
          editable: be,
          readOnly: ve,
          root: ne,
          initialState: Ae
        } = ee, ae = (0, fe.e)(ee, rP), oe = (0, Ee.useRef)(null), {
          state: we,
          view: Je,
          container: Xe,
          setContainer: le
        } = ZP({
          root: ne,
          value: Ne,
          autoFocus: ie,
          theme: de,
          height: me,
          minHeight: Oe,
          maxHeight: Re,
          width: ue,
          minWidth: Ze,
          maxWidth: Se,
          basicSetup: re,
          placeholder: Ie,
          indentWithTab: De,
          editable: be,
          readOnly: ve,
          selection: Qe,
          onChange: ge,
          onStatistics: Ue,
          onCreateEditor: Ke,
          onUpdate: ke,
          extensions: Fe,
          initialState: Ae
        });
        (0, Ee.useImperativeHandle)(Me, (() => ({
          editor: oe.current,
          state: we,
          view: Je
        })), [oe, Xe, we, Je]);
        var Ge = (0, Ee.useCallback)((ee => {
          oe.current = ee, le(ee)
        }), [le]);
        if ("string" !== typeof Ne) throw new Error("value must be typeof string but got " + typeof Ne);
        var Ve = "string" === typeof de ? "cm-theme-" + de : "cm-theme";
        return (0, SP.jsx)("div", (0, Be.e)({
          ref: Ge,
          className: Ve + (Pe ? " " + Pe : "")
        }, ae))
      }));
    IP.displayName = "CodeMirror";
    const DP = IP
  },
  54996: (ee, Me, Pe) => {
    function Be() {
      var ee = arguments[0];
      "string" == typeof ee && (ee = document.createElement(ee));
      var Me = 1,
        Pe = arguments[1];
      if (Pe && "object" == typeof Pe && null == Pe.nodeType && !Array.isArray(Pe)) {
        for (var Be in Pe)
          if (Object.prototype.hasOwnProperty.call(Pe, Be)) {
            var Ee = Pe[Be];
            "string" == typeof Ee ? ee.setAttribute(Be, Ee) : null != Ee && (ee[Be] = Ee)
          } Me++
      }
      for (; Me < arguments.length; Me++) fe(ee, arguments[Me]);
      return ee
    }

    function fe(ee, Me) {
      if ("string" == typeof Me) ee.appendChild(document.createTextNode(Me));
      else if (null == Me);
      else if (null != Me.nodeType) ee.appendChild(Me);
      else {
        if (!Array.isArray(Me)) throw new RangeError("Unsupported child node: " + Me);
        for (var Pe = 0; Pe < Me.length; Pe++) fe(ee, Me[Pe])
      }
    }
    Pe.d(Me, {
      e: () => Be
    })
  },
  54989: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => Ne
    });
    const Be = "undefined" == typeof Symbol ? "__\u037c" : Symbol.for("\u037c"),
      fe = "undefined" == typeof Symbol ? "__styleSet" + Math.floor(1e8 * Math.random()) : Symbol("styleSet"),
      Ee = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : {};
    class Ne {
      constructor(ee, Me) {
        this.rules = [];
        let {
          finish: Pe
        } = Me || {};

        function Be(ee) {
          return /^@/.test(ee) ? [ee] : ee.split(/,\s*/)
        }

        function fe(ee, Me, Ee, Ne) {
          let Qe = [],
            Fe = /^@(\w+)\b/.exec(ee[0]),
            ge = Fe && "keyframes" == Fe[1];
          if (Fe && null == Me) return Ee.push(ee[0] + ";");
          for (let Pe in Me) {
            let Ne = Me[Pe];
            if (/&/.test(Pe)) fe(Pe.split(/,\s*/).map((Me => ee.map((ee => Me.replace(/&/, ee))))).reduce(((ee, Me) => ee.concat(Me))), Ne, Ee);
            else if (Ne && "object" == typeof Ne) {
              if (!Fe) throw new RangeError("The value of a property (" + Pe + ") should be a primitive value.");
              fe(Be(Pe), Ne, Qe, ge)
            } else null != Ne && Qe.push(Pe.replace(/_.*/, "").replace(/[A-Z]/g, (ee => "-" + ee.toLowerCase())) + ": " + Ne + ";")
          }(Qe.length || ge) && Ee.push((!Pe || Fe || Ne ? ee : ee.map(Pe)).join(", ") + " {" + Qe.join(" ") + "}")
        }
        for (let Ee in ee) fe(Be(Ee), ee[Ee], this.rules)
      }
      getRules() {
        return this.rules.join("\n")
      }
      static newName() {
        let ee = Ee[Be] || 1;
        return Ee[Be] = ee + 1, "\u037c" + ee.toString(36)
      }
      static mount(ee, Me, Pe) {
        let Be = ee[fe],
          Ee = Pe && Pe.nonce;
        Be ? Ee && Be.setNonce(Ee) : Be = new Fe(ee, Ee), Be.mount(Array.isArray(Me) ? Me : [Me], ee)
      }
    }
    let Qe = new Map;
    class Fe {
      constructor(ee, Me) {
        let Pe = ee.ownerDocument || ee,
          Be = Pe.defaultView;
        if (!ee.head && ee.adoptedStyleSheets && Be.CSSStyleSheet) {
          let Me = Qe.get(Pe);
          if (Me) return ee[fe] = Me;
          this.sheet = new Be.CSSStyleSheet, Qe.set(Pe, this)
        } else this.styleTag = Pe.createElement("style"), Me && this.styleTag.setAttribute("nonce", Me);
        this.modules = [], ee[fe] = this
      }
      mount(ee, Me) {
        let Pe = this.sheet,
          Be = 0,
          fe = 0;
        for (let Ee = 0; Ee < ee.length; Ee++) {
          let Me = ee[Ee],
            Ne = this.modules.indexOf(Me);
          if (Ne < fe && Ne > -1 && (this.modules.splice(Ne, 1), fe--, Ne = -1), -1 == Ne) {
            if (this.modules.splice(fe++, 0, Me), Pe)
              for (let ee = 0; ee < Me.rules.length; ee++) Pe.insertRule(Me.rules[ee], Be++)
          } else {
            for (; fe < Ne;) Be += this.modules[fe++].rules.length;
            Be += Me.rules.length, fe++
          }
        }
        if (Pe) Me.adoptedStyleSheets.indexOf(this.sheet) < 0 && (Me.adoptedStyleSheets = [this.sheet, ...Me.adoptedStyleSheets]);
        else {
          let ee = "";
          for (let Me = 0; Me < this.modules.length; Me++) ee += this.modules[Me].getRules() + "\n";
          this.styleTag.textContent = ee;
          let Pe = Me.head || Me;
          this.styleTag.parentNode != Pe && Pe.insertBefore(this.styleTag, Pe.firstChild)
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