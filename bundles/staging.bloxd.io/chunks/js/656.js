export const id = 656;
export const ids = [656];
export const modules = {
  56949: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => UQ,
      e: () => GQ,
      g: () => mQ,
      k: () => Ye,
      l: () => qQ,
      n: () => re,
      o: () => iQ
    });
    var le = je(56957),
      Me = je(56960),
      ae = je(56977);
    class Re {
      constructor(ee, Qe, je, le) {
        this.state = ee, this.pos = Qe, this.explicit = je, this.view = le, this.abortListeners = [], this.abortOnDocChange = !1
      }
      tokenBefore(ee) {
        let Qe = (0, ae.ib)(this.state).resolveInner(this.pos, -1);
        for (; Qe && ee.indexOf(Qe.name) < 0;) Qe = Qe.parent;
        return Qe ? {
          from: Qe.from,
          to: this.pos,
          text: this.state.sliceDoc(Qe.from, this.pos),
          type: Qe.type
        } : null
      }
      matchBefore(ee) {
        let Qe = this.state.doc.lineAt(this.pos),
          je = Math.max(Qe.from, this.pos - 250),
          le = Qe.text.slice(je - Qe.from, this.pos - Qe.from),
          Me = le.search(ie(ee, !1));
        return Me < 0 ? null : {
          from: je + Me,
          to: this.pos,
          text: le.slice(Me)
        }
      }
      get aborted() {
        return null == this.abortListeners
      }
      addEventListener(ee, Qe, je) {
        "abort" == ee && this.abortListeners && (this.abortListeners.push(Qe), je && je.onDocChange && (this.abortOnDocChange = !0))
      }
    }

    function ne(ee) {
      let Qe = Object.keys(ee).join(""),
        je = /\w/.test(Qe);
      return je && (Qe = Qe.replace(/\w/g, "")), `[${je?"\\w":""}${Qe.replace(/[^\w\s]/g,"\\$&")}]`
    }

    function Ye(ee) {
      let Qe = ee.map((ee => "string" == typeof ee ? {
          label: ee
        } : ee)),
        [je, le] = Qe.every((ee => /^\w+$/.test(ee.label))) ? [/\w*$/, /\w+$/] : function(ee) {
          let Qe = Object.create(null),
            je = Object.create(null);
          for (let {
              label: Me
            }
            of ee) {
            Qe[Me[0]] = !0;
            for (let ee = 1; ee < Me.length; ee++) je[Me[ee]] = !0
          }
          let le = ne(Qe) + ne(je) + "*$";
          return [new RegExp("^" + le), new RegExp(le)]
        }(Qe);
      return ee => {
        let Me = ee.matchBefore(le);
        return Me || ee.explicit ? {
          from: Me ? Me.from : ee.pos,
          options: Qe,
          validFor: je
        } : null
      }
    }

    function re(ee, Qe) {
      return je => {
        for (let Qe = (0, ae.ib)(je.state).resolveInner(je.pos, -1); Qe; Qe = Qe.parent) {
          if (ee.indexOf(Qe.name) > -1) return null;
          if (Qe.type.isTop) break
        }
        return Qe(je)
      }
    }
    class oe {
      constructor(ee, Qe, je, le) {
        this.completion = ee, this.source = Qe, this.match = je, this.score = le
      }
    }

    function Ke(ee) {
      return ee.selection.main.from
    }

    function ie(ee, Qe) {
      var je;
      let {
        source: le
      } = ee, Me = Qe && "^" != le[0], ae = "$" != le[le.length - 1];
      return Me || ae ? new RegExp(`${Me?"^":""}(?:${le})${ae?"$":""}`, null !== (je = ee.flags) && void 0 !== je ? je : ee.ignoreCase ? "i" : "") : ee
    }
    const Ae = le.e.define();

    function we(ee, Qe, je, Me) {
      let {
        main: ae
      } = ee.selection, Re = je - ae.from, ne = Me - ae.from;
      return {
        ...ee.changeByRange((Ye => {
          if (Ye != ae && je != Me && ee.sliceDoc(Ye.from + Re, Ye.from + ne) != ee.sliceDoc(je, Me)) return {
            range: Ye
          };
          let re = ee.toText(Qe);
          return {
            changes: {
              from: Ye.from + Re,
              to: Me == ae.from ? Ye.to : Ye.from + ne,
              insert: re
            },
            range: le.m.cursor(Ye.from + Re + re.length)
          }
        })),
        scrollIntoView: !0,
        userEvent: "input.complete"
      }
    }
    const fe = new WeakMap;

    function Ne(ee) {
      if (!Array.isArray(ee)) return ee;
      let Qe = fe.get(ee);
      return Qe || fe.set(ee, Qe = Ye(ee)), Qe
    }
    const Pe = le.K.define(),
      me = le.K.define();
    class pe {
      constructor(ee) {
        this.pattern = ee, this.chars = [], this.folded = [], this.any = [], this.precise = [], this.byWord = [], this.score = 0, this.matched = [];
        for (let Qe = 0; Qe < ee.length;) {
          let je = (0, le.R)(ee, Qe),
            Me = (0, le.V)(je);
          this.chars.push(je);
          let ae = ee.slice(Qe, Qe + Me),
            Re = ae.toUpperCase();
          this.folded.push((0, le.R)(Re == ae ? ae.toLowerCase() : Re, 0)), Qe += Me
        }
        this.astral = ee.length != this.chars.length
      }
      ret(ee, Qe) {
        return this.score = ee, this.matched = Qe, this
      }
      match(ee) {
        if (0 == this.pattern.length) return this.ret(-100, []);
        if (ee.length < this.pattern.length) return null;
        let {
          chars: Qe,
          folded: je,
          any: Me,
          precise: ae,
          byWord: Re
        } = this;
        if (1 == Qe.length) {
          let Me = (0, le.R)(ee, 0),
            ae = (0, le.V)(Me),
            Re = ae == ee.length ? 0 : -100;
          if (Me == Qe[0]);
          else {
            if (Me != je[0]) return null;
            Re += -200
          }
          return this.ret(Re, [0, ae])
        }
        let ne = ee.indexOf(this.pattern);
        if (0 == ne) return this.ret(ee.length == this.pattern.length ? 0 : -100, [0, this.pattern.length]);
        let Ye = Qe.length,
          re = 0;
        if (ne < 0) {
          for (let ae = 0, Re = Math.min(ee.length, 200); ae < Re && re < Ye;) {
            let Re = (0, le.R)(ee, ae);
            Re != Qe[re] && Re != je[re] || (Me[re++] = ae), ae += (0, le.V)(Re)
          }
          if (re < Ye) return null
        }
        let oe = 0,
          Ke = 0,
          ie = !1,
          Ae = 0,
          we = -1,
          fe = -1,
          Ne = /[a-z]/.test(ee),
          Pe = !0;
        for (let me = 0, pe = Math.min(ee.length, 200), ce = 0; me < pe && Ke < Ye;) {
          let Me = (0, le.R)(ee, me);
          ne < 0 && (oe < Ye && Me == Qe[oe] && (ae[oe++] = me), Ae < Ye && (Me == Qe[Ae] || Me == je[Ae] ? (0 == Ae && (we = me), fe = me + 1, Ae++) : Ae = 0));
          let re, pe = Me < 255 ? Me >= 48 && Me <= 57 || Me >= 97 && Me <= 122 ? 2 : Me >= 65 && Me <= 90 ? 1 : 0 : (re = (0, le.db)(Me)) != re.toLowerCase() ? 1 : re != re.toUpperCase() ? 2 : 0;
          (!me || 1 == pe && Ne || 0 == ce && 0 != pe) && (Qe[Ke] == Me || je[Ke] == Me && (ie = !0) ? Re[Ke++] = me : Re.length && (Pe = !1)), ce = pe, me += (0, le.V)(Me)
        }
        return Ke == Ye && 0 == Re[0] && Pe ? this.result((ie ? -200 : 0) - 100, Re, ee) : Ae == Ye && 0 == we ? this.ret(-200 - ee.length + (fe == ee.length ? 0 : -100), [0, fe]) : ne > -1 ? this.ret(-700 - ee.length, [ne, ne + this.pattern.length]) : Ae == Ye ? this.ret(-900 - ee.length, [we, fe]) : Ke == Ye ? this.result((ie ? -200 : 0) - 100 - 700 + (Pe ? 0 : -1100), Re, ee) : 2 == Qe.length ? null : this.result((Me[0] ? -700 : 0) - 200 - 1100, Me, ee)
      }
      result(ee, Qe, je) {
        let Me = [],
          ae = 0;
        for (let Re of Qe) {
          let ee = Re + (this.astral ? (0, le.V)((0, le.R)(je, Re)) : 1);
          ae && Me[ae - 1] == Re ? Me[ae - 1] = ee : (Me[ae++] = Re, Me[ae++] = ee)
        }
        return this.ret(ee - je.length, Me)
      }
    }
    class ce {
      constructor(ee) {
        this.pattern = ee, this.matched = [], this.score = 0, this.folded = ee.toLowerCase()
      }
      match(ee) {
        if (ee.length < this.pattern.length) return null;
        let Qe = ee.slice(0, this.pattern.length),
          je = Qe == this.pattern ? 0 : Qe.toLowerCase() == this.folded ? -200 : null;
        return null == je ? null : (this.matched = [0, Qe.length], this.score = je + (ee.length == this.pattern.length ? 0 : -100), this)
      }
    }
    const ve = le.u.define({
      combine: ee => (0, le.X)(ee, {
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
        positionInfo: he,
        filterStrict: !1,
        compareCompletions: (ee, Qe) => (ee.sortText || ee.label).localeCompare(Qe.sortText || Qe.label),
        interactionDelay: 75,
        updateSyncTime: 100
      }, {
        defaultKeymap: (ee, Qe) => ee && Qe,
        closeOnBlur: (ee, Qe) => ee && Qe,
        icons: (ee, Qe) => ee && Qe,
        tooltipClass: (ee, Qe) => je => Se(ee(je), Qe(je)),
        optionClass: (ee, Qe) => je => Se(ee(je), Qe(je)),
        addToOptions: (ee, Qe) => ee.concat(Qe),
        filterStrict: (ee, Qe) => ee || Qe
      })
    });

    function Se(ee, Qe) {
      return ee ? Qe ? ee + " " + Qe : ee : Qe
    }

    function he(ee, Qe, je, le, ae, Re) {
      let ne, Ye, re = ee.textDirection == Me.i.RTL,
        oe = re,
        Ke = !1,
        ie = "top",
        Ae = Qe.left - ae.left,
        we = ae.right - Qe.right,
        fe = le.right - le.left,
        Ne = le.bottom - le.top;
      if (oe && Ae < Math.min(fe, we) ? oe = !1 : !oe && we < Math.min(fe, Ae) && (oe = !0), fe <= (oe ? Ae : we)) ne = Math.max(ae.top, Math.min(je.top, ae.bottom - Ne)) - Qe.top, Ye = Math.min(400, oe ? Ae : we);
      else {
        Ke = !0, Ye = Math.min(400, (re ? Qe.right : ae.right - Qe.left) - 30);
        let ee = ae.bottom - Qe.bottom;
        ee >= Ne || ee > Qe.top ? ne = je.bottom - Qe.top : (ie = "bottom", ne = Qe.bottom - je.top)
      }
      return {
        style: `${ie}: ${ne/((Qe.bottom-Qe.top)/Re.offsetHeight)}px; max-width: ${Ye/((Qe.right-Qe.left)/Re.offsetWidth)}px`,
        class: "cm-completionInfo-" + (Ke ? re ? "left-narrow" : "right-narrow" : oe ? "left" : "right")
      }
    }
    const Ge = le.K.define();

    function Fe(ee, Qe, je) {
      if (ee <= je) return {
        from: 0,
        to: ee
      };
      if (Qe < 0 && (Qe = 0), Qe <= ee >> 1) {
        let ee = Math.floor(Qe / je);
        return {
          from: ee * je,
          to: (ee + 1) * je
        }
      }
      let le = Math.floor((ee - Qe) / je);
      return {
        from: ee - (le + 1) * je,
        to: ee - le * je
      }
    }
    class ge {
      constructor(ee, Qe, je) {
        this.view = ee, this.stateField = Qe, this.applyCompletion = je, this.info = null, this.infoDestroy = null, this.placeInfoReq = {
          read: () => this.measureInfo(),
          write: ee => this.placeInfo(ee),
          key: this
        }, this.space = null, this.currentClass = "";
        let le = ee.state.field(Qe),
          {
            options: Me,
            selected: ae
          } = le.open,
          Re = ee.state.facet(ve);
        this.optionContent = function(ee) {
          let Qe = ee.addToOptions.slice();
          return ee.icons && Qe.push({
            render(ee) {
              let Qe = document.createElement("div");
              return Qe.classList.add("cm-completionIcon"), ee.type && Qe.classList.add(...ee.type.split(/\s+/g).map((ee => "cm-completionIcon-" + ee))), Qe.setAttribute("aria-hidden", "true"), Qe
            },
            position: 20
          }), Qe.push({
            render(ee, Qe, je, le) {
              let Me = document.createElement("span");
              Me.className = "cm-completionLabel";
              let ae = ee.displayLabel || ee.label,
                Re = 0;
              for (let ne = 0; ne < le.length;) {
                let ee = le[ne++],
                  Qe = le[ne++];
                ee > Re && Me.appendChild(document.createTextNode(ae.slice(Re, ee)));
                let je = Me.appendChild(document.createElement("span"));
                je.appendChild(document.createTextNode(ae.slice(ee, Qe))), je.className = "cm-completionMatchedText", Re = Qe
              }
              return Re < ae.length && Me.appendChild(document.createTextNode(ae.slice(Re))), Me
            },
            position: 50
          }, {
            render(ee) {
              if (!ee.detail) return null;
              let Qe = document.createElement("span");
              return Qe.className = "cm-completionDetail", Qe.textContent = ee.detail, Qe
            },
            position: 80
          }), Qe.sort(((ee, Qe) => ee.position - Qe.position)).map((ee => ee.render))
        }(Re), this.optionClass = Re.optionClass, this.tooltipClass = Re.tooltipClass, this.range = Fe(Me.length, ae, Re.maxRenderedOptions), this.dom = document.createElement("div"), this.dom.className = "cm-tooltip-autocomplete", this.updateTooltipClass(ee.state), this.dom.addEventListener("mousedown", (je => {
          let {
            options: le
          } = ee.state.field(Qe).open;
          for (let Qe, Me = je.target; Me && Me != this.dom; Me = Me.parentNode)
            if ("LI" == Me.nodeName && (Qe = /-(\d+)$/.exec(Me.id)) && +Qe[1] < le.length) return this.applyCompletion(ee, le[+Qe[1]]), void je.preventDefault();
          if (je.target == this.list) {
            let Qe = this.list.classList.contains("cm-completionListIncompleteTop") && je.clientY < this.list.firstChild.getBoundingClientRect().top ? this.range.from - 1 : this.list.classList.contains("cm-completionListIncompleteBottom") && je.clientY > this.list.lastChild.getBoundingClientRect().bottom ? this.range.to : null;
            null != Qe && (ee.dispatch({
              effects: Ge.of(Qe)
            }), je.preventDefault())
          }
        })), this.dom.addEventListener("focusout", (Qe => {
          let je = ee.state.field(this.stateField, !1);
          je && je.tooltip && ee.state.facet(ve).closeOnBlur && Qe.relatedTarget != ee.contentDOM && ee.dispatch({
            effects: me.of(null)
          })
        })), this.showOptions(Me, le.id)
      }
      mount() {
        this.updateSel()
      }
      showOptions(ee, Qe) {
        this.list && this.list.remove(), this.list = this.dom.appendChild(this.createListBox(ee, Qe, this.range)), this.list.addEventListener("scroll", (() => {
          this.info && this.view.requestMeasure(this.placeInfoReq)
        }))
      }
      update(ee) {
        var Qe;
        let je = ee.state.field(this.stateField),
          le = ee.startState.field(this.stateField);
        if (this.updateTooltipClass(ee.state), je != le) {
          let {
            options: Me,
            selected: ae,
            disabled: Re
          } = je.open;
          le.open && le.open.options == Me || (this.range = Fe(Me.length, ae, ee.state.facet(ve).maxRenderedOptions), this.showOptions(Me, je.id)), this.updateSel(), Re != (null === (Qe = le.open) || void 0 === Qe ? void 0 : Qe.disabled) && this.dom.classList.toggle("cm-tooltip-autocomplete-disabled", !!Re)
        }
      }
      updateTooltipClass(ee) {
        let Qe = this.tooltipClass(ee);
        if (Qe != this.currentClass) {
          for (let ee of this.currentClass.split(" ")) ee && this.dom.classList.remove(ee);
          for (let ee of Qe.split(" ")) ee && this.dom.classList.add(ee);
          this.currentClass = Qe
        }
      }
      positioned(ee) {
        this.space = ee, this.info && this.view.requestMeasure(this.placeInfoReq)
      }
      updateSel() {
        let ee = this.view.state.field(this.stateField),
          Qe = ee.open;
        (Qe.selected > -1 && Qe.selected < this.range.from || Qe.selected >= this.range.to) && (this.range = Fe(Qe.options.length, Qe.selected, this.view.state.facet(ve).maxRenderedOptions), this.showOptions(Qe.options, ee.id));
        let je = this.updateSelectedOption(Qe.selected);
        if (je) {
          this.destroyInfo();
          let {
            completion: le
          } = Qe.options[Qe.selected], {
            info: ae
          } = le;
          if (!ae) return;
          let Re = "string" === typeof ae ? document.createTextNode(ae) : ae(le);
          if (!Re) return;
          "then" in Re ? Re.then((Qe => {
            Qe && this.view.state.field(this.stateField, !1) == ee && this.addInfoPane(Qe, le)
          })).catch((ee => (0, Me._)(this.view.state, ee, "completion info"))) : (this.addInfoPane(Re, le), je.setAttribute("aria-describedby", this.info.id))
        }
      }
      addInfoPane(ee, Qe) {
        this.destroyInfo();
        let je = this.info = document.createElement("div");
        if (je.className = "cm-tooltip cm-completionInfo", je.id = "cm-completionInfo-" + Math.floor(65535 * Math.random()).toString(16), null != ee.nodeType) je.appendChild(ee), this.infoDestroy = null;
        else {
          let {
            dom: Qe,
            destroy: le
          } = ee;
          je.appendChild(Qe), this.infoDestroy = le || null
        }
        this.dom.appendChild(je), this.view.requestMeasure(this.placeInfoReq)
      }
      updateSelectedOption(ee) {
        let Qe = null;
        for (let je = this.list.firstChild, le = this.range.from; je; je = je.nextSibling, le++) "LI" == je.nodeName && je.id ? le == ee ? je.hasAttribute("aria-selected") || (je.setAttribute("aria-selected", "true"), Qe = je) : je.hasAttribute("aria-selected") && (je.removeAttribute("aria-selected"), je.removeAttribute("aria-describedby")) : le--;
        return Qe && function(ee, Qe) {
          let je = ee.getBoundingClientRect(),
            le = Qe.getBoundingClientRect(),
            Me = je.height / ee.offsetHeight;
          le.top < je.top ? ee.scrollTop -= (je.top - le.top) / Me : le.bottom > je.bottom && (ee.scrollTop += (le.bottom - je.bottom) / Me)
        }(this.list, Qe), Qe
      }
      measureInfo() {
        let ee = this.dom.querySelector("[aria-selected]");
        if (!ee || !this.info) return null;
        let Qe = this.dom.getBoundingClientRect(),
          je = this.info.getBoundingClientRect(),
          le = ee.getBoundingClientRect(),
          Me = this.space;
        if (!Me) {
          let ee = this.dom.ownerDocument.documentElement;
          Me = {
            left: 0,
            top: 0,
            right: ee.clientWidth,
            bottom: ee.clientHeight
          }
        }
        return le.top > Math.min(Me.bottom, Qe.bottom) - 10 || le.bottom < Math.max(Me.top, Qe.top) + 10 ? null : this.view.state.facet(ve).positionInfo(this.view, Qe, le, je, Me, this.dom)
      }
      placeInfo(ee) {
        this.info && (ee ? (ee.style && (this.info.style.cssText = ee.style), this.info.className = "cm-tooltip cm-completionInfo " + (ee.class || "")) : this.info.style.cssText = "top: -1e6px")
      }
      createListBox(ee, Qe, je) {
        const le = document.createElement("ul");
        le.id = Qe, le.setAttribute("role", "listbox"), le.setAttribute("aria-expanded", "true"), le.setAttribute("aria-label", this.view.state.phrase("Completions")), le.addEventListener("mousedown", (ee => {
          ee.target == le && ee.preventDefault()
        }));
        let Me = null;
        for (let ae = je.from; ae < je.to; ae++) {
          let {
            completion: Re,
            match: ne
          } = ee[ae], {
            section: Ye
          } = Re;
          if (Ye) {
            let ee = "string" == typeof Ye ? Ye : Ye.name;
            if (ee != Me && (ae > je.from || 0 == je.from))
              if (Me = ee, "string" != typeof Ye && Ye.header) le.appendChild(Ye.header(Ye));
              else {
                le.appendChild(document.createElement("completion-section")).textContent = ee
              }
          }
          const re = le.appendChild(document.createElement("li"));
          re.id = Qe + "-" + ae, re.setAttribute("role", "option");
          let oe = this.optionClass(Re);
          oe && (re.className = oe);
          for (let ee of this.optionContent) {
            let Qe = ee(Re, this.view.state, this.view, ne);
            Qe && re.appendChild(Qe)
          }
        }
        return je.from && le.classList.add("cm-completionListIncompleteTop"), je.to < ee.length && le.classList.add("cm-completionListIncompleteBottom"), le
      }
      destroyInfo() {
        this.info && (this.infoDestroy && this.infoDestroy(), this.info.remove(), this.info = null)
      }
      destroy() {
        this.destroyInfo()
      }
    }

    function te(ee, Qe) {
      return je => new ge(je, ee, Qe)
    }

    function Be(ee) {
      return 100 * (ee.boost || 0) + (ee.apply ? 10 : 0) + (ee.info ? 5 : 0) + (ee.type ? 1 : 0)
    }
    class ze {
      constructor(ee, Qe, je, le, Me, ae) {
        this.options = ee, this.attrs = Qe, this.tooltip = je, this.timestamp = le, this.selected = Me, this.disabled = ae
      }
      setSelected(ee, Qe) {
        return ee == this.selected || ee >= this.options.length ? this : new ze(this.options, qe(Qe, ee), this.tooltip, this.timestamp, ee, this.disabled)
      }
      static build(ee, Qe, je, le, Me, ae) {
        if (le && !ae && ee.some((ee => ee.isPending))) return le.setDisabled();
        let Re = function(ee, Qe) {
          let je = [],
            le = null,
            Me = null,
            ae = ee => {
              je.push(ee);
              let {
                section: Qe
              } = ee.completion;
              if (Qe) {
                le || (le = []);
                let ee = "string" == typeof Qe ? Qe : Qe.name;
                le.some((Qe => Qe.name == ee)) || le.push("string" == typeof Qe ? {
                  name: ee
                } : Qe)
              }
            },
            Re = Qe.facet(ve);
          for (let Ke of ee)
            if (Ke.hasResult()) {
              let ee = Ke.result.getMatch;
              if (!1 === Ke.result.filter)
                for (let Qe of Ke.result.options) ae(new oe(Qe, Ke.source, ee ? ee(Qe) : [], 1e9 - je.length));
              else {
                let je, le = Qe.sliceDoc(Ke.from, Ke.to),
                  ne = Re.filterStrict ? new ce(le) : new pe(le);
                for (let Qe of Ke.result.options)
                  if (je = ne.match(Qe.label)) {
                    let le = Qe.displayLabel ? ee ? ee(Qe, je.matched) : [] : je.matched,
                      Re = je.score + (Qe.boost || 0);
                    if (ae(new oe(Qe, Ke.source, le, Re)), "object" == typeof Qe.section && "dynamic" === Qe.section.rank) {
                      let {
                        name: ee
                      } = Qe.section;
                      Me || (Me = Object.create(null)), Me[ee] = Math.max(Re, Me[ee] || -1e9)
                    }
                  }
              }
            } if (le) {
            let ee = Object.create(null),
              Qe = 0,
              ae = (ee, Qe) => ("dynamic" === ee.rank && "dynamic" === Qe.rank ? Me[Qe.name] - Me[ee.name] : 0) || ("number" == typeof ee.rank ? ee.rank : 1e9) - ("number" == typeof Qe.rank ? Qe.rank : 1e9) || (ee.name < Qe.name ? -1 : 1);
            for (let je of le.sort(ae)) Qe -= 1e5, ee[je.name] = Qe;
            for (let le of je) {
              let {
                section: Qe
              } = le.completion;
              Qe && (le.score += ee["string" == typeof Qe ? Qe : Qe.name])
            }
          }
          let ne = [],
            Ye = null,
            re = Re.compareCompletions;
          for (let oe of je.sort(((ee, Qe) => Qe.score - ee.score || re(ee.completion, Qe.completion)))) {
            let ee = oe.completion;
            !Ye || Ye.label != ee.label || Ye.detail != ee.detail || null != Ye.type && null != ee.type && Ye.type != ee.type || Ye.apply != ee.apply || Ye.boost != ee.boost ? ne.push(oe) : Be(oe.completion) > Be(Ye) && (ne[ne.length - 1] = oe), Ye = oe.completion
          }
          return ne
        }(ee, Qe);
        if (!Re.length) return le && ee.some((ee => ee.isPending)) ? le.setDisabled() : null;
        let ne = Qe.facet(ve).selectOnOpen ? 0 : -1;
        if (le && le.selected != ne && -1 != le.selected) {
          let ee = le.options[le.selected].completion;
          for (let Qe = 0; Qe < Re.length; Qe++)
            if (Re[Qe].completion == ee) {
              ne = Qe;
              break
            }
        }
        return new ze(Re, qe(je, ne), {
          pos: ee.reduce(((ee, Qe) => Qe.hasResult() ? Math.min(ee, Qe.from) : ee), 1e8),
          create: be,
          above: Me.aboveCursor
        }, le ? le.timestamp : Date.now(), ne, !1)
      }
      map(ee) {
        return new ze(this.options, this.attrs, {
          ...this.tooltip,
          pos: ee.mapPos(this.tooltip.pos)
        }, this.timestamp, this.selected, this.disabled)
      }
      setDisabled() {
        return new ze(this.options, this.attrs, this.tooltip, this.timestamp, this.selected, !0)
      }
    }
    class Le {
      constructor(ee, Qe, je) {
        this.active = ee, this.id = Qe, this.open = je
      }
      static start() {
        return new Le(Je, "cm-ac-" + Math.floor(2e6 * Math.random()).toString(36), null)
      }
      update(ee) {
        let {
          state: Qe
        } = ee, je = Qe.facet(ve), le = (je.override || Qe.languageDataAt("autocomplete", Ke(Qe)).map(Ne)).map((Qe => (this.active.find((ee => ee.source == Qe)) || new Ce(Qe, this.active.some((ee => 0 != ee.state)) ? 1 : 0)).update(ee, je)));
        le.length == this.active.length && le.every(((ee, Qe) => ee == this.active[Qe])) && (le = this.active);
        let Me = this.open,
          ae = ee.effects.some((ee => ee.is(Ie)));
        Me && ee.docChanged && (Me = Me.map(ee.changes)), ee.selection || le.some((Qe => Qe.hasResult() && ee.changes.touchesRange(Qe.from, Qe.to))) || ! function(ee, Qe) {
          if (ee == Qe) return !0;
          for (let je = 0, le = 0;;) {
            for (; je < ee.length && !ee[je].hasResult();) je++;
            for (; le < Qe.length && !Qe[le].hasResult();) le++;
            let Me = je == ee.length,
              ae = le == Qe.length;
            if (Me || ae) return Me == ae;
            if (ee[je++].result != Qe[le++].result) return !1
          }
        }(le, this.active) || ae ? Me = ze.build(le, Qe, this.id, Me, je, ae) : Me && Me.disabled && !le.some((ee => ee.isPending)) && (Me = null), !Me && le.every((ee => !ee.isPending)) && le.some((ee => ee.hasResult())) && (le = le.map((ee => ee.hasResult() ? new Ce(ee.source, 0) : ee)));
        for (let Re of ee.effects) Re.is(Ge) && (Me = Me && Me.setSelected(Re.value, this.id));
        return le == this.active && Me == this.open ? this : new Le(le, this.id, Me)
      }
      get tooltip() {
        return this.open ? this.open.tooltip : null
      }
      get attrs() {
        return this.open ? this.open.attrs : this.active.length ? Te : Ue
      }
    }
    const Te = {
        "aria-autocomplete": "list"
      },
      Ue = {};

    function qe(ee, Qe) {
      let je = {
        "aria-autocomplete": "list",
        "aria-haspopup": "listbox",
        "aria-controls": ee
      };
      return Qe > -1 && (je["aria-activedescendant"] = ee + "-" + Qe), je
    }
    const Je = [];

    function We(ee, Qe) {
      if (ee.isUserEvent("input.complete")) {
        let je = ee.annotation(Ae);
        if (je && Qe.activateOnCompletion(je)) return 12
      }
      let je = ee.isUserEvent("input.type");
      return je && Qe.activateOnTyping ? 5 : je ? 1 : ee.isUserEvent("delete.backward") ? 2 : ee.selection ? 8 : ee.docChanged ? 16 : 0
    }
    class Ce {
      constructor(ee, Qe) {
        let je = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this.source = ee, this.state = Qe, this.explicit = je
      }
      hasResult() {
        return !1
      }
      get isPending() {
        return 1 == this.state
      }
      update(ee, Qe) {
        let je = We(ee, Qe),
          le = this;
        (8 & je || 16 & je && this.touches(ee)) && (le = new Ce(le.source, 0)), 4 & je && 0 == le.state && (le = new Ce(this.source, 1)), le = le.updateFor(ee, je);
        for (let Me of ee.effects)
          if (Me.is(Pe)) le = new Ce(le.source, 1, Me.value);
          else if (Me.is(me)) le = new Ce(le.source, 0);
        else if (Me.is(Ie))
          for (let ee of Me.value) ee.source == le.source && (le = ee);
        return le
      }
      updateFor(ee, Qe) {
        return this.map(ee.changes)
      }
      map(ee) {
        return this
      }
      touches(ee) {
        return ee.changes.touchesRange(Ke(ee.state))
      }
    }
    class ye extends Ce {
      constructor(ee, Qe, je, le, Me, ae) {
        super(ee, 3, Qe), this.limit = je, this.result = le, this.from = Me, this.to = ae
      }
      hasResult() {
        return !0
      }
      updateFor(ee, Qe) {
        var je;
        if (!(3 & Qe)) return this.map(ee.changes);
        let le = this.result;
        le.map && !ee.changes.empty && (le = le.map(le, ee.changes));
        let Me = ee.changes.mapPos(this.from),
          ae = ee.changes.mapPos(this.to, 1),
          ne = Ke(ee.state);
        if (ne > ae || !le || 2 & Qe && (Ke(ee.startState) == this.from || ne < this.limit)) return new Ce(this.source, 4 & Qe ? 1 : 0);
        let Ye = ee.changes.mapPos(this.limit);
        return function(ee, Qe, je, le) {
          if (!ee) return !1;
          let Me = Qe.sliceDoc(je, le);
          return "function" == typeof ee ? ee(Me, je, le, Qe) : ie(ee, !0).test(Me)
        }(le.validFor, ee.state, Me, ae) ? new ye(this.source, this.explicit, Ye, le, Me, ae) : le.update && (le = le.update(le, Me, ae, new Re(ee.state, ne, !1))) ? new ye(this.source, this.explicit, Ye, le, le.from, null !== (je = le.to) && void 0 !== je ? je : Ke(ee.state)) : new Ce(this.source, 1, this.explicit)
      }
      map(ee) {
        if (ee.empty) return this;
        return (this.result.map ? this.result.map(this.result, ee) : this.result) ? new ye(this.source, this.explicit, ee.mapPos(this.limit), this.result, ee.mapPos(this.from), ee.mapPos(this.to, 1)) : new Ce(this.source, 0)
      }
      touches(ee) {
        return ee.changes.touchesRange(this.from, this.to)
      }
    }
    const Ie = le.K.define({
        map: (ee, Qe) => ee.map((ee => ee.map(Qe)))
      }),
      He = le.L.define({
        create: () => Le.start(),
        update: (ee, Qe) => ee.update(Qe),
        provide: ee => [Me.nb.from(ee, (ee => ee.tooltip)), Me.m.contentAttributes.from(ee, (ee => ee.attrs))]
      });

    function se(ee, Qe) {
      const je = Qe.completion.apply || Qe.completion.label;
      let le = ee.state.field(He).active.find((ee => ee.source == Qe.source));
      return le instanceof ye && ("string" == typeof je ? ee.dispatch({
        ...we(ee.state, je, le.from, le.to),
        annotations: Ae.of(Qe.completion)
      }) : je(ee, Qe.completion, le.from, le.to), !0)
    }
    const be = te(He, se);

    function de(ee) {
      let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "option";
      return je => {
        let le = je.state.field(He, !1);
        if (!le || !le.open || le.open.disabled || Date.now() - le.open.timestamp < je.state.facet(ve).interactionDelay) return !1;
        let ae, Re = 1;
        "page" == Qe && (ae = (0, Me.K)(je, le.open.tooltip)) && (Re = Math.max(2, Math.floor(ae.dom.offsetHeight / ae.dom.querySelector("li").offsetHeight) - 1));
        let {
          length: ne
        } = le.open.options, Ye = le.open.selected > -1 ? le.open.selected + Re * (ee ? 1 : -1) : ee ? 0 : ne - 1;
        return Ye < 0 ? Ye = "page" == Qe ? 0 : ne - 1 : Ye >= ne && (Ye = "page" == Qe ? ne - 1 : 0), je.dispatch({
          effects: Ge.of(Ye)
        }), !0
      }
    }
    const ke = ee => !!ee.state.field(He, !1) && (ee.dispatch({
      effects: Pe.of(!0)
    }), !0);
    class Oe {
      constructor(ee, Qe) {
        this.active = ee, this.context = Qe, this.time = Date.now(), this.updates = [], this.done = void 0
      }
    }
    const Xe = Me.u.fromClass(class {
        constructor(ee) {
          this.view = ee, this.debounceUpdate = -1, this.running = [], this.debounceAccept = -1, this.pendingStart = !1, this.composing = 0;
          for (let Qe of ee.state.field(He).active) Qe.isPending && this.startQuery(Qe)
        }
        update(ee) {
          let Qe = ee.state.field(He),
            je = ee.state.facet(ve);
          if (!ee.selectionSet && !ee.docChanged && ee.startState.field(He) == Qe) return;
          let le = ee.transactions.some((ee => {
            let Qe = We(ee, je);
            return 8 & Qe || (ee.selection || ee.docChanged) && !(3 & Qe)
          }));
          for (let ne = 0; ne < this.running.length; ne++) {
            let Qe = this.running[ne];
            if (le || Qe.context.abortOnDocChange && ee.docChanged || Qe.updates.length + ee.transactions.length > 50 && Date.now() - Qe.time > 1e3) {
              for (let ee of Qe.context.abortListeners) try {
                ee()
              } catch (Re) {
                (0, Me._)(this.view.state, Re)
              }
              Qe.context.abortListeners = null, this.running.splice(ne--, 1)
            } else Qe.updates.push(...ee.transactions)
          }
          this.debounceUpdate > -1 && clearTimeout(this.debounceUpdate), ee.transactions.some((ee => ee.effects.some((ee => ee.is(Pe))))) && (this.pendingStart = !0);
          let ae = this.pendingStart ? 50 : je.activateOnTypingDelay;
          if (this.debounceUpdate = Qe.active.some((ee => ee.isPending && !this.running.some((Qe => Qe.active.source == ee.source)))) ? setTimeout((() => this.startUpdate()), ae) : -1, 0 != this.composing)
            for (let Me of ee.transactions) Me.isUserEvent("input.type") ? this.composing = 2 : 2 == this.composing && Me.selection && (this.composing = 3)
        }
        startUpdate() {
          this.debounceUpdate = -1, this.pendingStart = !1;
          let {
            state: ee
          } = this.view, Qe = ee.field(He);
          for (let je of Qe.active) je.isPending && !this.running.some((ee => ee.active.source == je.source)) && this.startQuery(je);
          this.running.length && Qe.open && Qe.open.disabled && (this.debounceAccept = setTimeout((() => this.accept()), this.view.state.facet(ve).updateSyncTime))
        }
        startQuery(ee) {
          let {
            state: Qe
          } = this.view, je = Ke(Qe), le = new Re(Qe, je, ee.explicit, this.view), ae = new Oe(ee, le);
          this.running.push(ae), Promise.resolve(ee.source(le)).then((ee => {
            ae.context.aborted || (ae.done = ee || null, this.scheduleAccept())
          }), (ee => {
            this.view.dispatch({
              effects: me.of(null)
            }), (0, Me._)(this.view.state, ee)
          }))
        }
        scheduleAccept() {
          this.running.every((ee => void 0 !== ee.done)) ? this.accept() : this.debounceAccept < 0 && (this.debounceAccept = setTimeout((() => this.accept()), this.view.state.facet(ve).updateSyncTime))
        }
        accept() {
          var ee;
          this.debounceAccept > -1 && clearTimeout(this.debounceAccept), this.debounceAccept = -1;
          let Qe = [],
            je = this.view.state.facet(ve),
            le = this.view.state.field(He);
          for (let Me = 0; Me < this.running.length; Me++) {
            let ae = this.running[Me];
            if (void 0 === ae.done) continue;
            if (this.running.splice(Me--, 1), ae.done) {
              let le = Ke(ae.updates.length ? ae.updates[0].startState : this.view.state),
                Me = Math.min(le, ae.done.from + (ae.active.explicit ? 0 : 1)),
                Re = new ye(ae.active.source, ae.active.explicit, Me, ae.done, ae.done.from, null !== (ee = ae.done.to) && void 0 !== ee ? ee : le);
              for (let ee of ae.updates) Re = Re.update(ee, je);
              if (Re.hasResult()) {
                Qe.push(Re);
                continue
              }
            }
            let Re = le.active.find((ee => ee.source == ae.active.source));
            if (Re && Re.isPending)
              if (null == ae.done) {
                let ee = new Ce(ae.active.source, 0);
                for (let Qe of ae.updates) ee = ee.update(Qe, je);
                ee.isPending || Qe.push(ee)
              } else this.startQuery(Re)
          }(Qe.length || le.open && le.open.disabled) && this.view.dispatch({
            effects: Ie.of(Qe)
          })
        }
      }, {
        eventHandlers: {
          blur(ee) {
            let Qe = this.view.state.field(He, !1);
            if (Qe && Qe.tooltip && this.view.state.facet(ve).closeOnBlur) {
              let je = Qe.open && (0, Me.K)(this.view, Qe.open.tooltip);
              je && je.dom.contains(ee.relatedTarget) || setTimeout((() => this.view.dispatch({
                effects: me.of(null)
              })), 10)
            }
          },
          compositionstart() {
            this.composing = 1
          },
          compositionend() {
            3 == this.composing && setTimeout((() => this.view.dispatch({
              effects: Pe.of(!1)
            })), 20), this.composing = 0
          }
        }
      }),
      xe = "object" == typeof navigator && /Win/.test(navigator.platform),
      Ee = le.y.highest(Me.m.domEventHandlers({
        keydown(ee, Qe) {
          let je = Qe.state.field(He, !1);
          if (!je || !je.open || je.open.disabled || je.open.selected < 0 || ee.key.length > 1 || ee.ctrlKey && (!xe || !ee.altKey) || ee.metaKey) return !1;
          let le = je.open.options[je.open.selected],
            Me = je.active.find((ee => ee.source == le.source)),
            ae = le.completion.commitCharacters || Me.result.commitCharacters;
          return ae && ae.indexOf(ee.key) > -1 && se(Qe, le), !1
        }
      })),
      Ve = Me.m.baseTheme({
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
    class ue {
      constructor(ee, Qe, je, le) {
        this.field = ee, this.line = Qe, this.from = je, this.to = le
      }
    }
    class Ze {
      constructor(ee, Qe, je) {
        this.field = ee, this.from = Qe, this.to = je
      }
      map(ee) {
        let Qe = ee.mapPos(this.from, -1, le.v.TrackDel),
          je = ee.mapPos(this.to, 1, le.v.TrackDel);
        return null == Qe || null == je ? null : new Ze(this.field, Qe, je)
      }
    }
    class De {
      constructor(ee, Qe) {
        this.lines = ee, this.fieldPositions = Qe
      }
      instantiate(ee, Qe) {
        let je = [],
          le = [Qe],
          Me = ee.doc.lineAt(Qe),
          Re = /^\s*/.exec(Me.text)[0];
        for (let Ye of this.lines) {
          if (je.length) {
            let je = Re,
              Me = /^\t*/.exec(Ye)[0].length;
            for (let Qe = 0; Qe < Me; Qe++) je += ee.facet(ae.T);
            le.push(Qe + je.length - Me), Ye = je + Ye.slice(Me)
          }
          je.push(Ye), Qe += Ye.length + 1
        }
        let ne = this.fieldPositions.map((ee => new Ze(ee.field, le[ee.line] + ee.from, le[ee.line] + ee.to)));
        return {
          text: je,
          tN: ne
        }
      }
      static parse(ee) {
        let Qe, je = [],
          le = [],
          Me = [];
        for (let ae of ee.split(/\r\n?|\n/)) {
          for (; Qe = /[#$]\{(?:(\d+)(?::([^{}]*))?|((?:\\[{}]|[^{}])*))\}/.exec(ae);) {
            let ee = Qe[1] ? +Qe[1] : null,
              Re = Qe[2] || Qe[3] || "",
              ne = -1,
              Ye = Re.replace(/\\[{}]/g, (ee => ee[1]));
            for (let Qe = 0; Qe < je.length; Qe++)(null != ee ? je[Qe].seq == ee : Ye && je[Qe].name == Ye) && (ne = Qe);
            if (ne < 0) {
              let Qe = 0;
              for (; Qe < je.length && (null == ee || null != je[Qe].seq && je[Qe].seq < ee);) Qe++;
              je.splice(Qe, 0, {
                seq: ee,
                name: Ye
              }), ne = Qe;
              for (let ee of Me) ee.field >= ne && ee.field++
            }
            for (let je of Me)
              if (je.line == le.length && je.from > Qe.index) {
                let ee = Qe[2] ? 3 + (Qe[1] || "").length : 2;
                je.from -= ee, je.to -= ee
              } Me.push(new ue(ne, le.length, Qe.index, Qe.index + Ye.length)), ae = ae.slice(0, Qe.index) + Re + ae.slice(Qe.index + Qe[0].length)
          }
          ae = ae.replace(/\\([{}])/g, ((ee, Qe, je) => {
            for (let ae of Me) ae.line == le.length && ae.from > je && (ae.from--, ae.to--);
            return Qe
          })), le.push(ae)
        }
        return new De(le, Me)
      }
    }
    let eQ = Me.e.widget({
        widget: new class extends Me.w {
          toDOM() {
            let ee = document.createElement("span");
            return ee.className = "cm-snippetFieldPosition", ee
          }
          ignoreEvent() {
            return !1
          }
        }
      }),
      QQ = Me.e.mark({
        class: "cm-snippetField"
      });
    class jQ {
      constructor(ee, Qe) {
        this.tN = ee, this.active = Qe, this.deco = Me.e.set(ee.map((ee => (ee.from == ee.to ? eQ : QQ).range(ee.from, ee.to))), !0)
      }
      map(ee) {
        let Qe = [];
        for (let je of this.tN) {
          let le = je.map(ee);
          if (!le) return null;
          Qe.push(le)
        }
        return new jQ(Qe, this.active)
      }
      selectionInsideField(ee) {
        return ee.tN.every((ee => this.tN.some((Qe => Qe.field == this.active && Qe.from <= ee.from && Qe.to >= ee.to))))
      }
    }
    const lQ = le.K.define({
        map: (ee, Qe) => ee && ee.map(Qe)
      }),
      MQ = le.K.define(),
      aQ = le.L.define({
        create: () => null,
        update(ee, Qe) {
          for (let je of Qe.effects) {
            if (je.is(lQ)) return je.value;
            if (je.is(MQ) && ee) return new jQ(ee.tN, je.value)
          }
          return ee && Qe.docChanged && (ee = ee.map(Qe.changes)), ee && Qe.selection && !ee.selectionInsideField(Qe.selection) && (ee = null), ee
        },
        provide: ee => Me.m.Vl.from(ee, (ee => ee ? ee.deco : Me.e.none))
      });

    function RQ(ee, Qe) {
      return le.m.create(ee.filter((ee => ee.field == Qe)).map((ee => le.m.range(ee.from, ee.to))))
    }

    function nQ(ee) {
      let Qe = De.parse(ee);
      return (ee, je, Me, ae) => {
        let {
          text: Re,
          tN: ne
        } = Qe.instantiate(ee.state, Me), {
          main: Ye
        } = ee.state.selection, re = {
          changes: {
            from: Me,
            to: ae == Ye.from ? Ye.to : ae,
            insert: le.M.of(Re)
          },
          scrollIntoView: !0,
          annotations: je ? [Ae.of(je), le.O.userEvent.of("input.complete")] : void 0
        };
        if (ne.length && (re.selection = RQ(ne, 0)), ne.some((ee => ee.field > 0))) {
          let Qe = new jQ(ne, 0),
            je = re.effects = [lQ.of(Qe)];
          void 0 === ee.state.field(aQ, !1) && je.push(le.K.appendConfig.of([aQ, KQ, AQ, Ve]))
        }
        ee.dispatch(ee.state.update(re))
      }
    }

    function YQ(ee) {
      return Qe => {
        let {
          state: je,
          dispatch: le
        } = Qe, Me = je.field(aQ, !1);
        if (!Me || ee < 0 && 0 == Me.active) return !1;
        let ae = Me.active + ee,
          Re = ee > 0 && !Me.tN.some((Qe => Qe.field == ae + ee));
        return le(je.update({
          selection: RQ(Me.tN, ae),
          effects: lQ.of(Re ? null : new jQ(Me.tN, ae)),
          scrollIntoView: !0
        })), !0
      }
    }
    const rQ = [{
        key: "Tab",
        run: YQ(1),
        shift: YQ(-1)
      }, {
        key: "Escape",
        run: ee => {
          let {
            state: Qe,
            dispatch: je
          } = ee;
          return !!Qe.field(aQ, !1) && (je(Qe.update({
            effects: lQ.of(null)
          })), !0)
        }
      }],
      oQ = le.u.define({
        combine: ee => ee.length ? ee[0] : rQ
      }),
      KQ = le.y.highest(Me.Y.compute([oQ], (ee => ee.facet(oQ))));

    function iQ(ee, Qe) {
      return {
        ...Qe,
        apply: nQ(ee)
      }
    }
    const AQ = Me.m.domEventHandlers({
      mousedown(ee, Qe) {
        let je, le = Qe.state.field(aQ, !1);
        if (!le || null == (je = Qe.posAtCoords({
            x: ee.clientX,
            y: ee.clientY
          }))) return !1;
        let Me = le.tN.find((ee => ee.from <= je && ee.to >= je));
        return !(!Me || Me.field == le.active) && (Qe.dispatch({
          selection: RQ(le.tN, Me.field),
          effects: lQ.of(le.tN.some((ee => ee.field > Me.field)) ? new jQ(le.tN, Me.field) : null),
          scrollIntoView: !0
        }), !0)
      }
    });
    const wQ = {
        brackets: ["(", "[", "{", "'", '"'],
        before: ")]}:;>",
        stringPrefixes: []
      },
      fQ = le.K.define({
        map(ee, Qe) {
          let je = Qe.mapPos(ee, -1, le.v.TrackAfter);
          return null == je ? void 0 : je
        }
      }),
      NQ = new class extends le.G {};
    NQ.startSide = 1, NQ.endSide = -1;
    const PQ = le.L.define({
      create: () => le.D.empty,
      update(ee, Qe) {
        if (ee = ee.map(Qe.changes), Qe.selection) {
          let je = Qe.state.doc.lineAt(Qe.selection.main.head);
          ee = ee.update({
            filter: ee => ee >= je.from && ee <= je.to
          })
        }
        for (let je of Qe.effects) je.is(fQ) && (ee = ee.update({
          add: [NQ.range(je.value, je.value + 1)]
        }));
        return ee
      }
    });

    function mQ() {
      return [hQ, PQ]
    }
    const pQ = "()[]{}<>\xab\xbb\xbb\xab\uff3b\uff3d\uff5b\uff5d";

    function cQ(ee) {
      for (let Qe = 0; Qe < 16; Qe += 2)
        if (pQ.charCodeAt(Qe) == ee) return pQ.charAt(Qe + 1);
      return (0, le.db)(ee < 128 ? ee : ee + 1)
    }

    function vQ(ee, Qe) {
      return ee.languageDataAt("closeBrackets", Qe)[0] || wQ
    }
    const SQ = "object" == typeof navigator && /Android\b/.test(navigator.userAgent),
      hQ = Me.m.inputHandler.of(((ee, Qe, je, Me) => {
        if ((SQ ? ee.composing : ee.compositionStarted) || ee.state.readOnly) return !1;
        let ae = ee.state.selection.main;
        if (Me.length > 2 || 2 == Me.length && 1 == (0, le.V)((0, le.R)(Me, 0)) || Qe != ae.from || je != ae.to) return !1;
        let Re = function(ee, Qe) {
          let je = vQ(ee, ee.selection.main.head),
            Me = je.brackets || wQ.brackets;
          for (let ae of Me) {
            let Re = cQ((0, le.R)(ae, 0));
            if (Qe == ae) return Re == ae ? zQ(ee, ae, Me.indexOf(ae + ae + ae) > -1, je) : tQ(ee, ae, Re, je.before || wQ.before);
            if (Qe == Re && FQ(ee, ee.selection.main.from)) return BQ(ee, ae, Re)
          }
          return null
        }(ee.state, Me);
        return !!Re && (ee.dispatch(Re), !0)
      })),
      GQ = [{
        key: "Backspace",
        run: ee => {
          let {
            state: Qe,
            dispatch: je
          } = ee;
          if (Qe.readOnly) return !1;
          let Me = vQ(Qe, Qe.selection.main.head).brackets || wQ.brackets,
            ae = null,
            Re = Qe.changeByRange((ee => {
              if (ee.empty) {
                let je = function(ee, Qe) {
                  let je = ee.sliceString(Qe - 2, Qe);
                  return (0, le.V)((0, le.R)(je, 0)) == je.length ? je : je.slice(1)
                }(Qe.doc, ee.head);
                for (let ae of Me)
                  if (ae == je && gQ(Qe.doc, ee.head) == cQ((0, le.R)(ae, 0))) return {
                    changes: {
                      from: ee.head - ae.length,
                      to: ee.head + ae.length
                    },
                    range: le.m.cursor(ee.head - ae.length)
                  }
              }
              return {
                range: ae = ee
              }
            }));
          return ae || je(Qe.update(Re, {
            scrollIntoView: !0,
            userEvent: "delete.backward"
          })), !ae
        }
      }];

    function FQ(ee, Qe) {
      let je = !1;
      return ee.field(PQ).between(0, ee.doc.length, (ee => {
        ee == Qe && (je = !0)
      })), je
    }

    function gQ(ee, Qe) {
      let je = ee.sliceString(Qe, Qe + 2);
      return je.slice(0, (0, le.V)((0, le.R)(je, 0)))
    }

    function tQ(ee, Qe, je, Me) {
      let ae = null,
        Re = ee.changeByRange((Re => {
          if (!Re.empty) return {
            changes: [{
              insert: Qe,
              from: Re.from
            }, {
              insert: je,
              from: Re.to
            }],
            effects: fQ.of(Re.to + Qe.length),
            range: le.m.range(Re.anchor + Qe.length, Re.head + Qe.length)
          };
          let ne = gQ(ee.doc, Re.head);
          return !ne || /\s/.test(ne) || Me.indexOf(ne) > -1 ? {
            changes: {
              insert: Qe + je,
              from: Re.head
            },
            effects: fQ.of(Re.head + Qe.length),
            range: le.m.cursor(Re.head + Qe.length)
          } : {
            range: ae = Re
          }
        }));
      return ae ? null : ee.update(Re, {
        scrollIntoView: !0,
        userEvent: "input.type"
      })
    }

    function BQ(ee, Qe, je) {
      let Me = null,
        ae = ee.changeByRange((Qe => Qe.empty && gQ(ee.doc, Qe.head) == je ? {
          changes: {
            from: Qe.head,
            to: Qe.head + je.length,
            insert: je
          },
          range: le.m.cursor(Qe.head + je.length)
        } : Me = {
          range: Qe
        }));
      return Me ? null : ee.update(ae, {
        scrollIntoView: !0,
        userEvent: "input.type"
      })
    }

    function zQ(ee, Qe, je, Me) {
      let Re = Me.stringPrefixes || wQ.stringPrefixes,
        ne = null,
        Ye = ee.changeByRange((Me => {
          if (!Me.empty) return {
            changes: [{
              insert: Qe,
              from: Me.from
            }, {
              insert: Qe,
              from: Me.to
            }],
            effects: fQ.of(Me.to + Qe.length),
            range: le.m.range(Me.anchor + Qe.length, Me.head + Qe.length)
          };
          let Ye, re = Me.head,
            oe = gQ(ee.doc, re);
          if (oe == Qe) {
            if (LQ(ee, re)) return {
              changes: {
                insert: Qe + Qe,
                from: re
              },
              effects: fQ.of(re + Qe.length),
              range: le.m.cursor(re + Qe.length)
            };
            if (FQ(ee, re)) {
              let Me = je && ee.sliceDoc(re, re + 3 * Qe.length) == Qe + Qe + Qe ? Qe + Qe + Qe : Qe;
              return {
                changes: {
                  from: re,
                  to: re + Me.length,
                  insert: Me
                },
                range: le.m.cursor(re + Me.length)
              }
            }
          } else {
            if (je && ee.sliceDoc(re - 2 * Qe.length, re) == Qe + Qe && (Ye = TQ(ee, re - 2 * Qe.length, Re)) > -1 && LQ(ee, Ye)) return {
              changes: {
                insert: Qe + Qe + Qe + Qe,
                from: re
              },
              effects: fQ.of(re + Qe.length),
              range: le.m.cursor(re + Qe.length)
            };
            if (ee.charCategorizer(re)(oe) != le.j.Word && TQ(ee, re, Re) > -1 && ! function(ee, Qe, je, le) {
                let Me = (0, ae.ib)(ee).resolveInner(Qe, -1),
                  Re = le.reduce(((ee, Qe) => Math.max(ee, Qe.length)), 0);
                for (let ae = 0; ae < 5; ae++) {
                  let ae = ee.sliceDoc(Me.from, Math.min(Me.to, Me.from + je.length + Re)),
                    ne = ae.indexOf(je);
                  if (!ne || ne > -1 && le.indexOf(ae.slice(0, ne)) > -1) {
                    let Qe = Me.firstChild;
                    for (; Qe && Qe.from == Me.from && Qe.to - Qe.from > je.length + ne;) {
                      if (ee.sliceDoc(Qe.to - je.length, Qe.to) == je) return !1;
                      Qe = Qe.firstChild
                    }
                    return !0
                  }
                  let Ye = Me.to == Qe && Me.parent;
                  if (!Ye) break;
                  Me = Ye
                }
                return !1
              }(ee, re, Qe, Re)) return {
              changes: {
                insert: Qe + Qe,
                from: re
              },
              effects: fQ.of(re + Qe.length),
              range: le.m.cursor(re + Qe.length)
            }
          }
          return {
            range: ne = Me
          }
        }));
      return ne ? null : ee.update(Ye, {
        scrollIntoView: !0,
        userEvent: "input.type"
      })
    }

    function LQ(ee, Qe) {
      let je = (0, ae.ib)(ee).resolveInner(Qe + 1);
      return je.parent && je.from == Qe
    }

    function TQ(ee, Qe, je) {
      let Me = ee.charCategorizer(Qe);
      if (Me(ee.sliceDoc(Qe - 1, Qe)) != le.j.Word) return Qe;
      for (let ae of je) {
        let je = Qe - ae.length;
        if (ee.sliceDoc(je, Qe) == ae && Me(ee.sliceDoc(je - 1, je)) != le.j.Word) return je
      }
      return -1
    }

    function UQ() {
      let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [Ee, He, ve.of(ee), Xe, JQ, Ve]
    }
    const qQ = [{
        key: "Ctrl-Space",
        run: ke
      }, {
        mac: "Alt-`",
        run: ke
      }, {
        mac: "Alt-i",
        run: ke
      }, {
        key: "Escape",
        run: ee => {
          let Qe = ee.state.field(He, !1);
          return !(!Qe || !Qe.active.some((ee => 0 != ee.state))) && (ee.dispatch({
            effects: me.of(null)
          }), !0)
        }
      }, {
        key: "ArrowDown",
        run: de(!0)
      }, {
        key: "ArrowUp",
        run: de(!1)
      }, {
        key: "PageDown",
        run: de(!0, "page")
      }, {
        key: "PageUp",
        run: de(!1, "page")
      }, {
        key: "Enter",
        run: ee => {
          let Qe = ee.state.field(He, !1);
          return !(ee.state.readOnly || !Qe || !Qe.open || Qe.open.selected < 0 || Qe.open.disabled || Date.now() - Qe.open.timestamp < ee.state.facet(ve).interactionDelay) && se(ee, Qe.open.options[Qe.open.selected])
        }
      }],
      JQ = le.y.highest(Me.Y.computeN([ve], (ee => ee.facet(ve).defaultKeymap ? [qQ] : [])))
  },
  57105: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => re,
      e: () => ie,
      g: () => oe,
      i: () => Ke
    });
    var le = je(56957);
    class Me {
      constructor(ee, Qe, je, le) {
        this.origin = ee, this.changes = Qe, this.effects = je, this.clientID = le
      }
    }
    class ae {
      constructor(ee, Qe) {
        this.version = ee, this.unconfirmed = Qe
      }
    }
    const Re = le.u.define({
        combine(ee) {
          let Qe = (0, le.X)(ee, {
            startVersion: 0,
            clientID: null,
            sharedEffects: () => []
          }, {
            generatedID: ee => ee
          });
          return null == Qe.clientID && (Qe.clientID = ee.length && ee[0].generatedID || ""), Qe
        }
      }),
      ne = le.e.define(),
      Ye = le.L.define({
        create: ee => new ae(ee.facet(Re).startVersion, []),
        update(ee, Qe) {
          let je = Qe.annotation(ne);
          if (je) return je;
          let {
            sharedEffects: le,
            clientID: Ye
          } = Qe.startState.facet(Re), re = le(Qe);
          return re.length || !Qe.changes.empty ? new ae(ee.version, ee.unconfirmed.concat(new Me(Qe, Qe.changes, re, Ye))) : ee
        }
      });

    function re() {
      let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [Ye, Re.of(Object.assign({
        generatedID: Math.floor(1e9 * Math.random()).toString(36)
      }, ee))]
    }

    function oe(ee, Qe) {
      let {
        version: je,
        unconfirmed: re
      } = ee.field(Ye), {
        clientID: oe
      } = ee.facet(Re);
      je += Qe.length;
      let Ke = [],
        ie = null,
        Ae = 0;
      for (let Me of Qe) {
        let ee = Ae < re.length ? re[Ae] : null;
        ee && ee.clientID == Me.clientID ? (ie && (ie = ie.map(ee.changes, !0)), Ke = le.K.mapEffects(Ke, Me.changes), Ae++) : (Ke = le.K.mapEffects(Ke, Me.changes), Me.effects && (Ke = Ke.concat(Me.effects)), ie = ie ? ie.compose(Me.changes) : Me.changes)
      }
      if (Ae && (re = re.slice(Ae)), re.length && (ie && (re = re.map((ee => {
          let Qe = ee.changes.map(ie);
          return ie = ie.map(ee.changes, !0), new Me(ee.origin, Qe, le.K.mapEffects(ee.effects, ie), oe)
        }))), Ke.length)) {
        let ee = re.reduce(((ee, Qe) => ee.compose(Qe.changes)), le.ChangeSet.empty(re[0].changes.length));
        Ke = le.K.mapEffects(Ke, ee)
      }
      return ie ? ee.update({
        changes: ie,
        effects: Ke,
        annotations: [le.O.addToHistory.of(!1), le.O.remote.of(!0), ne.of(new ae(je, re))],
        filter: !1
      }) : ee.update({
        annotations: [ne.of(new ae(je, re))]
      })
    }

    function Ke(ee) {
      return ee.field(Ye).unconfirmed
    }

    function ie(ee) {
      return ee.field(Ye).version
    }
  },
  57e3: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => fQ
    });
    var le = je(56982);
    class Me {
      constructor(ee, Qe, je, le, Me, ae, Re, ne, Ye) {
        let re = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0,
          oe = arguments.length > 10 ? arguments[10] : void 0;
        this.p = ee, this.stack = Qe, this.state = je, this.reducePos = le, this.pos = Me, this.score = ae, this.buffer = Re, this.bufferBase = ne, this.curContext = Ye, this.lookAhead = re, this.parent = oe
      }
      toString() {
        return `[${this.stack.filter(((ee,Qe)=>Qe%3==0)).concat(this.state)}]@${this.pos}${this.score?"!"+this.score:""}`
      }
      static start(ee, Qe) {
        let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          le = ee.parser.context;
        return new Me(ee, [], Qe, je, je, 0, [], 0, le ? new ae(le, le.start) : null, 0, null)
      }
      get context() {
        return this.curContext ? this.curContext.context : null
      }
      pushState(ee, Qe) {
        this.stack.push(this.state, Qe, this.bufferBase + this.buffer.length), this.state = ee
      }
      reduce(ee) {
        var Qe;
        let je = ee >> 19,
          le = 65535 & ee,
          {
            parser: Me
          } = this.p,
          ae = this.reducePos < this.pos - 25 && this.setLookAhead(this.pos),
          Re = Me.dynamicPrecedence(le);
        if (Re && (this.score += Re), 0 == je) return this.pushState(Me.getGoto(this.state, le, !0), this.reducePos), le < Me.minRepeatTerm && this.storeNode(le, this.reducePos, this.reducePos, ae ? 8 : 4, !0), void this.reduceContext(le, this.reducePos);
        let ne = this.stack.length - 3 * (je - 1) - (262144 & ee ? 6 : 0),
          Ye = ne ? this.stack[ne - 2] : this.p.tN[0].from,
          re = this.reducePos - Ye;
        re >= 2e3 && !(null === (Qe = this.p.parser.nodeSet.types[le]) || void 0 === Qe ? void 0 : Qe.isAnonymous) && (Ye == this.p.lastBigReductionStart ? (this.p.bigReductionCount++, this.p.lastBigReductionSize = re) : this.p.lastBigReductionSize < re && (this.p.bigReductionCount = 1, this.p.lastBigReductionStart = Ye, this.p.lastBigReductionSize = re));
        let oe = ne ? this.stack[ne - 1] : 0,
          Ke = this.bufferBase + this.buffer.length - oe;
        if (le < Me.minRepeatTerm || 131072 & ee) {
          let ee = Me.stateFlag(this.state, 1) ? this.pos : this.reducePos;
          this.storeNode(le, Ye, ee, Ke + 4, !0)
        }
        if (262144 & ee) this.state = this.stack[ne];
        else {
          let ee = this.stack[ne - 3];
          this.state = Me.getGoto(ee, le, !0)
        }
        for (; this.stack.length > ne;) this.stack.pop();
        this.reduceContext(le, Ye)
      }
      storeNode(ee, Qe, je) {
        let le = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 4,
          Me = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        if (0 == ee && (!this.stack.length || this.stack[this.stack.length - 1] < this.buffer.length + this.bufferBase)) {
          let ee = this,
            le = this.buffer.length;
          if (0 == le && ee.parent && (le = ee.bufferBase - ee.parent.bufferBase, ee = ee.parent), le > 0 && 0 == ee.buffer[le - 4] && ee.buffer[le - 1] > -1) {
            if (Qe == je) return;
            if (ee.buffer[le - 2] >= Qe) return void(ee.buffer[le - 2] = je)
          }
        }
        if (Me && this.pos != je) {
          let Me = this.buffer.length;
          if (Me > 0 && (0 != this.buffer[Me - 4] || this.buffer[Me - 1] < 0)) {
            let ee = !1;
            for (let Qe = Me; Qe > 0 && this.buffer[Qe - 2] > je; Qe -= 4)
              if (this.buffer[Qe - 1] >= 0) {
                ee = !0;
                break
              } if (ee)
              for (; Me > 0 && this.buffer[Me - 2] > je;) this.buffer[Me] = this.buffer[Me - 4], this.buffer[Me + 1] = this.buffer[Me - 3], this.buffer[Me + 2] = this.buffer[Me - 2], this.buffer[Me + 3] = this.buffer[Me - 1], Me -= 4, le > 4 && (le -= 4)
          }
          this.buffer[Me] = ee, this.buffer[Me + 1] = Qe, this.buffer[Me + 2] = je, this.buffer[Me + 3] = le
        } else this.buffer.push(ee, Qe, je, le)
      }
      shift(ee, Qe, je, le) {
        if (131072 & ee) this.pushState(65535 & ee, this.pos);
        else if (0 == (262144 & ee)) {
          let Me = ee,
            {
              parser: ae
            } = this.p;
          this.pos = le;
          let Re = ae.stateFlag(Me, 1);
          !Re && (le > je || Qe <= ae.maxNode) && (this.reducePos = le), this.pushState(Me, Re ? je : Math.min(je, this.reducePos)), this.shiftContext(Qe, je), Qe <= ae.maxNode && this.buffer.push(Qe, je, le, 4)
        } else this.pos = le, this.shiftContext(Qe, je), Qe <= this.p.parser.maxNode && this.buffer.push(Qe, je, le, 4)
      }
      apply(ee, Qe, je, le) {
        65536 & ee ? this.reduce(ee) : this.shift(ee, Qe, je, le)
      }
      useNode(ee, Qe) {
        let je = this.p.reused.length - 1;
        (je < 0 || this.p.reused[je] != ee) && (this.p.reused.push(ee), je++);
        let le = this.pos;
        this.reducePos = this.pos = le + ee.length, this.pushState(Qe, le), this.buffer.push(je, le, this.reducePos, -1), this.curContext && this.updateContext(this.curContext.tracker.reuse(this.curContext.context, ee, this, this.p.stream.reset(this.pos - ee.length)))
      }
      split() {
        let ee = this,
          Qe = ee.buffer.length;
        for (; Qe > 0 && ee.buffer[Qe - 2] > ee.reducePos;) Qe -= 4;
        let je = ee.buffer.slice(Qe),
          le = ee.bufferBase + Qe;
        for (; ee && le == ee.bufferBase;) ee = ee.parent;
        return new Me(this.p, this.stack.slice(), this.state, this.reducePos, this.pos, this.score, je, le, this.curContext, this.lookAhead, ee)
      }
      recoverByDelete(ee, Qe) {
        let je = ee <= this.p.parser.maxNode;
        je && this.storeNode(ee, this.pos, Qe, 4), this.storeNode(0, this.pos, Qe, je ? 8 : 4), this.pos = this.reducePos = Qe, this.score -= 190
      }
      canShift(ee) {
        for (let Qe = new Re(this);;) {
          let je = this.p.parser.stateSlot(Qe.state, 4) || this.p.parser.hasAction(Qe.state, ee);
          if (0 == je) return !1;
          if (0 == (65536 & je)) return !0;
          Qe.reduce(je)
        }
      }
      recoverByInsert(ee) {
        if (this.stack.length >= 300) return [];
        let Qe = this.p.parser.nextStates(this.state);
        if (Qe.length > 8 || this.stack.length >= 120) {
          let je = [];
          for (let le, Me = 0; Me < Qe.length; Me += 2)(le = Qe[Me + 1]) != this.state && this.p.parser.hasAction(le, ee) && je.push(Qe[Me], le);
          if (this.stack.length < 120)
            for (let ee = 0; je.length < 8 && ee < Qe.length; ee += 2) {
              let le = Qe[ee + 1];
              je.some(((ee, Qe) => 1 & Qe && ee == le)) || je.push(Qe[ee], le)
            }
          Qe = je
        }
        let je = [];
        for (let le = 0; le < Qe.length && je.length < 4; le += 2) {
          let ee = Qe[le + 1];
          if (ee == this.state) continue;
          let Me = this.split();
          Me.pushState(ee, this.pos), Me.storeNode(0, Me.pos, Me.pos, 4, !0), Me.shiftContext(Qe[le], this.pos), Me.reducePos = this.pos, Me.score -= 200, je.push(Me)
        }
        return je
      }
      forceReduce() {
        let {
          parser: ee
        } = this.p, Qe = ee.stateSlot(this.state, 5);
        if (0 == (65536 & Qe)) return !1;
        if (!ee.validAction(this.state, Qe)) {
          let je = Qe >> 19,
            le = 65535 & Qe,
            Me = this.stack.length - 3 * je;
          if (Me < 0 || ee.getGoto(this.stack[Me], le, !1) < 0) {
            let ee = this.findForcedReduction();
            if (null == ee) return !1;
            Qe = ee
          }
          this.storeNode(0, this.pos, this.pos, 4, !0), this.score -= 100
        }
        return this.reducePos = this.pos, this.reduce(Qe), !0
      }
      findForcedReduction() {
        let {
          parser: ee
        } = this.p, Qe = [], je = (le, Me) => {
          if (!Qe.includes(le)) return Qe.push(le), ee.allActions(le, (Qe => {
            if (393216 & Qe);
            else if (65536 & Qe) {
              let je = (Qe >> 19) - Me;
              if (je > 1) {
                let le = 65535 & Qe,
                  Me = this.stack.length - 3 * je;
                if (Me >= 0 && ee.getGoto(this.stack[Me], le, !1) >= 0) return je << 19 | 65536 | le
              }
            } else {
              let ee = je(Qe, Me + 1);
              if (null != ee) return ee
            }
          }))
        };
        return je(this.state, 0)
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
        for (let Qe = 0; Qe < this.stack.length; Qe += 3)
          if (this.stack[Qe] != ee.stack[Qe]) return !1;
        return !0
      }
      get parser() {
        return this.p.parser
      }
      dialectEnabled(ee) {
        return this.p.parser.dialect.flags[ee]
      }
      shiftContext(ee, Qe) {
        this.curContext && this.updateContext(this.curContext.tracker.shift(this.curContext.context, ee, this, this.p.stream.reset(Qe)))
      }
      reduceContext(ee, Qe) {
        this.curContext && this.updateContext(this.curContext.tracker.reduce(this.curContext.context, ee, this, this.p.stream.reset(Qe)))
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
          let Qe = new ae(this.curContext.tracker, ee);
          Qe.hash != this.curContext.hash && this.emitContext(), this.curContext = Qe
        }
      }
      setLookAhead(ee) {
        return !(ee <= this.lookAhead) && (this.emitLookAhead(), this.lookAhead = ee, !0)
      }
      close() {
        this.curContext && this.curContext.tracker.strict && this.emitContext(), this.lookAhead > 0 && this.emitLookAhead()
      }
    }
    class ae {
      constructor(ee, Qe) {
        this.tracker = ee, this.context = Qe, this.hash = ee.strict ? ee.hash(Qe) : 0
      }
    }
    class Re {
      constructor(ee) {
        this.start = ee, this.state = ee.state, this.stack = ee.stack, this.base = this.stack.length
      }
      reduce(ee) {
        let Qe = 65535 & ee,
          je = ee >> 19;
        0 == je ? (this.stack == this.start.stack && (this.stack = this.stack.slice()), this.stack.push(this.state, 0, 0), this.base += 3) : this.base -= 3 * (je - 1);
        let le = this.start.p.parser.getGoto(this.stack[this.base - 3], Qe, !0);
        this.state = le
      }
    }
    class ne {
      constructor(ee, Qe, je) {
        this.stack = ee, this.pos = Qe, this.index = je, this.buffer = ee.buffer, 0 == this.index && this.maybeNext()
      }
      static create(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ee.bufferBase + ee.buffer.length;
        return new ne(ee, Qe, Qe - ee.bufferBase)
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
        return new ne(this.stack, this.pos, this.index)
      }
    }

    function Ye(ee) {
      let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Uint16Array;
      if ("string" != typeof ee) return ee;
      let je = null;
      for (let le = 0, Me = 0; le < ee.length;) {
        let ae = 0;
        for (;;) {
          let Qe = ee.charCodeAt(le++),
            je = !1;
          if (126 == Qe) {
            ae = 65535;
            break
          }
          Qe >= 92 && Qe--, Qe >= 34 && Qe--;
          let Me = Qe - 32;
          if (Me >= 46 && (Me -= 46, je = !0), ae += Me, je) break;
          ae *= 46
        }
        je ? je[Me++] = ae : je = new Qe(ae)
      }
      return je
    }
    class re {
      constructor() {
        this.start = -1, this.value = -1, this.end = -1, this.extended = -1, this.lookAhead = 0, this.mask = 0, this.context = 0
      }
    }
    const oe = new re;
    class Ke {
      constructor(ee, Qe) {
        this.input = ee, this.tN = Qe, this.chunk = "", this.chunkOff = 0, this.chunk2 = "", this.chunk2Pos = 0, this.next = -1, this.token = oe, this.rangeIndex = 0, this.pos = this.chunkPos = Qe[0].from, this.range = Qe[0], this.end = Qe[Qe.length - 1].to, this.readNext()
      }
      resolveOffset(ee, Qe) {
        let je = this.range,
          le = this.rangeIndex,
          Me = this.pos + ee;
        for (; Me < je.from;) {
          if (!le) return null;
          let ee = this.tN[--le];
          Me -= je.from - ee.to, je = ee
        }
        for (; Qe < 0 ? Me > je.to : Me >= je.to;) {
          if (le == this.tN.length - 1) return null;
          let ee = this.tN[++le];
          Me += ee.from - je.to, je = ee
        }
        return Me
      }
      clipPos(ee) {
        if (ee >= this.range.from && ee < this.range.to) return ee;
        for (let Qe of this.tN)
          if (Qe.to > ee) return Math.max(ee, Qe.from);
        return this.end
      }
      peek(ee) {
        let Qe, je, le = this.chunkOff + ee;
        if (le >= 0 && le < this.chunk.length) Qe = this.pos + ee, je = this.chunk.charCodeAt(le);
        else {
          let le = this.resolveOffset(ee, 1);
          if (null == le) return -1;
          if (Qe = le, Qe >= this.chunk2Pos && Qe < this.chunk2Pos + this.chunk2.length) je = this.chunk2.charCodeAt(Qe - this.chunk2Pos);
          else {
            let ee = this.rangeIndex,
              le = this.range;
            for (; le.to <= Qe;) le = this.tN[++ee];
            this.chunk2 = this.input.chunk(this.chunk2Pos = Qe), Qe + this.chunk2.length > le.to && (this.chunk2 = this.chunk2.slice(0, le.to - Qe)), je = this.chunk2.charCodeAt(0)
          }
        }
        return Qe >= this.token.lookAhead && (this.token.lookAhead = Qe + 1), je
      }
      acceptToken(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          je = Qe ? this.resolveOffset(Qe, -1) : this.pos;
        if (null == je || je < this.token.start) throw new RangeError("Token end out of bounds");
        this.token.value = ee, this.token.end = je
      }
      acceptTokenTo(ee, Qe) {
        this.token.value = ee, this.token.end = Qe
      }
      getChunk() {
        if (this.pos >= this.chunk2Pos && this.pos < this.chunk2Pos + this.chunk2.length) {
          let {
            chunk: ee,
            chunkPos: Qe
          } = this;
          this.chunk = this.chunk2, this.chunkPos = this.chunk2Pos, this.chunk2 = ee, this.chunk2Pos = Qe, this.chunkOff = this.pos - this.chunkPos
        } else {
          this.chunk2 = this.chunk, this.chunk2Pos = this.chunkPos;
          let ee = this.input.chunk(this.pos),
            Qe = this.pos + ee.length;
          this.chunk = Qe > this.range.to ? ee.slice(0, this.range.to - this.pos) : ee, this.chunkPos = this.pos, this.chunkOff = 0
        }
      }
      readNext() {
        return this.chunkOff >= this.chunk.length && (this.getChunk(), this.chunkOff == this.chunk.length) ? this.next = -1 : this.next = this.chunk.charCodeAt(this.chunkOff)
      }
      advance() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
        for (this.chunkOff += ee; this.pos + ee >= this.range.to;) {
          if (this.rangeIndex == this.tN.length - 1) return this.setDone();
          ee -= this.range.to - this.pos, this.range = this.tN[++this.rangeIndex], this.pos = this.range.from
        }
        return this.pos += ee, this.pos >= this.token.lookAhead && (this.token.lookAhead = this.pos + 1), this.readNext()
      }
      setDone() {
        return this.pos = this.chunkPos = this.end, this.range = this.tN[this.rangeIndex = this.tN.length - 1], this.chunk = "", this.next = -1
      }
      reset(ee, Qe) {
        if (Qe ? (this.token = Qe, Qe.start = ee, Qe.lookAhead = ee + 1, Qe.value = Qe.extended = -1) : this.token = oe, this.pos != ee) {
          if (this.pos = ee, ee == this.end) return this.setDone(), this;
          for (; ee < this.range.from;) this.range = this.tN[--this.rangeIndex];
          for (; ee >= this.range.to;) this.range = this.tN[++this.rangeIndex];
          ee >= this.chunkPos && ee < this.chunkPos + this.chunk.length ? this.chunkOff = ee - this.chunkPos : (this.chunk = "", this.chunkOff = 0), this.readNext()
        }
        return this
      }
      read(ee, Qe) {
        if (ee >= this.chunkPos && Qe <= this.chunkPos + this.chunk.length) return this.chunk.slice(ee - this.chunkPos, Qe - this.chunkPos);
        if (ee >= this.chunk2Pos && Qe <= this.chunk2Pos + this.chunk2.length) return this.chunk2.slice(ee - this.chunk2Pos, Qe - this.chunk2Pos);
        if (ee >= this.range.from && Qe <= this.range.to) return this.input.read(ee, Qe);
        let je = "";
        for (let le of this.tN) {
          if (le.from >= Qe) break;
          le.to > ee && (je += this.input.read(Math.max(le.from, ee), Math.min(le.to, Qe)))
        }
        return je
      }
    }
    class ie {
      constructor(ee, Qe) {
        this.data = ee, this.id = Qe
      }
      token(ee, Qe) {
        let {
          parser: je
        } = Qe.p;
        fe(this.data, ee, Qe, this.id, je.data, je.tokenPrecTable)
      }
    }
    ie.prototype.contextual = ie.prototype.fallback = ie.prototype.extend = !1;
    class Ae {
      constructor(ee, Qe, je) {
        this.precTable = Qe, this.elseToken = je, this.data = "string" == typeof ee ? Ye(ee) : ee
      }
      token(ee, Qe) {
        let je = ee.pos,
          le = 0;
        for (;;) {
          let je = ee.next < 0,
            Me = ee.resolveOffset(1, 1);
          if (fe(this.data, ee, Qe, 0, this.data, this.precTable), ee.token.value > -1) break;
          if (null == this.elseToken) return;
          if (je || le++, null == Me) break;
          ee.reset(Me, ee.token)
        }
        le && (ee.reset(je, ee.token), ee.acceptToken(this.elseToken, le))
      }
    }
    Ae.prototype.contextual = ie.prototype.fallback = ie.prototype.extend = !1;
    class we {
      constructor(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.token = ee, this.contextual = !!Qe.contextual, this.fallback = !!Qe.fallback, this.extend = !!Qe.extend
      }
    }

    function fe(ee, Qe, je, le, Me, ae) {
      let Re = 0,
        ne = 1 << le,
        {
          dialect: Ye
        } = je.p.parser;
      ee: for (; 0 != (ne & ee[Re]);) {
        let je = ee[Re + 1];
        for (let Ke = Re + 3; Ke < je; Ke += 2)
          if ((ee[Ke + 1] & ne) > 0) {
            let je = ee[Ke];
            if (Ye.allows(je) && (-1 == Qe.token.value || Qe.token.value == je || Pe(je, Qe.token.value, Me, ae))) {
              Qe.acceptToken(je);
              break
            }
          } let le = Qe.next,
          re = 0,
          oe = ee[Re + 2];
        if (!(Qe.next < 0 && oe > re && 65535 == ee[je + 3 * oe - 3])) {
          for (; re < oe;) {
            let Me = re + oe >> 1,
              ae = je + Me + (Me << 1),
              ne = ee[ae],
              Ye = ee[ae + 1] || 65536;
            if (le < ne) oe = Me;
            else {
              if (!(le >= Ye)) {
                Re = ee[ae + 2], Qe.advance();
                continue ee
              }
              re = Me + 1
            }
          }
          break
        }
        Re = ee[je + 3 * oe - 1]
      }
    }

    function Ne(ee, Qe, je) {
      for (let le, Me = Qe; 65535 != (le = ee[Me]); Me++)
        if (le == je) return Me - Qe;
      return -1
    }

    function Pe(ee, Qe, je, le) {
      let Me = Ne(je, le, Qe);
      return Me < 0 || Ne(je, le, ee) < Me
    }
    const me = "undefined" != typeof process && {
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
    let pe = null;

    function ce(ee, Qe, je) {
      let Me = ee.cursor(le.g.IncludeAnonymous);
      for (Me.moveTo(Qe);;)
        if (!(je < 0 ? Me.childBefore(Qe) : Me.childAfter(Qe)))
          for (;;) {
            if ((je < 0 ? Me.to < Qe : Me.from > Qe) && !Me.type.isError) return je < 0 ? Math.max(0, Math.min(Me.to - 1, Qe - 25)) : Math.min(ee.length, Math.max(Me.from + 1, Qe + 25));
            if (je < 0 ? Me.prevSibling() : Me.nextSibling()) break;
            if (!Me.parent()) return je < 0 ? 0 : ee.length
          }
    }
    class ve {
      constructor(ee, Qe) {
        this.fragments = ee, this.nodeSet = Qe, this.i = 0, this.fragment = null, this.safeFrom = -1, this.safeTo = -1, this.trees = [], this.start = [], this.index = [], this.nextFragment()
      }
      nextFragment() {
        let ee = this.fragment = this.i == this.fragments.length ? null : this.fragments[this.i++];
        if (ee) {
          for (this.safeFrom = ee.openStart ? ce(ee.tree, ee.from + ee.offset, 1) - ee.offset : ee.from, this.safeTo = ee.openEnd ? ce(ee.tree, ee.to + ee.offset, -1) - ee.offset : ee.to; this.trees.length;) this.trees.pop(), this.start.pop(), this.index.pop();
          this.trees.push(ee.tree), this.start.push(-ee.offset), this.index.push(0), this.nextStart = this.safeFrom
        } else this.nextStart = 1e9
      }
      nodeAt(ee) {
        if (ee < this.nextStart) return null;
        for (; this.fragment && this.safeTo <= ee;) this.nextFragment();
        if (!this.fragment) return null;
        for (;;) {
          let Qe = this.trees.length - 1;
          if (Qe < 0) return this.nextFragment(), null;
          let je = this.trees[Qe],
            Me = this.index[Qe];
          if (Me == je.children.length) {
            this.trees.pop(), this.start.pop(), this.index.pop();
            continue
          }
          let ae = je.children[Me],
            Re = this.start[Qe] + je.positions[Me];
          if (Re > ee) return this.nextStart = Re, null;
          if (ae instanceof le.A) {
            if (Re == ee) {
              if (Re < this.safeFrom) return null;
              let ee = Re + ae.length;
              if (ee <= this.safeTo) {
                let Qe = ae.prop(le.k.lookAhead);
                if (!Qe || ee + Qe < this.fragment.to) return ae
              }
            }
            this.index[Qe]++, Re + ae.length >= Math.max(this.safeFrom, ee) && (this.trees.push(ae), this.start.push(Re), this.index.push(0))
          } else this.index[Qe]++, this.nextStart = Re + ae.length
        }
      }
    }
    class Se {
      constructor(ee, Qe) {
        this.stream = Qe, this.tokens = [], this.mainToken = null, this.actions = [], this.tokens = ee.tokenizers.map((ee => new re))
      }
      getActions(ee) {
        let Qe = 0,
          je = null,
          {
            parser: le
          } = ee.p,
          {
            tokenizers: Me
          } = le,
          ae = le.stateSlot(ee.state, 3),
          Re = ee.curContext ? ee.curContext.hash : 0,
          ne = 0;
        for (let Ye = 0; Ye < Me.length; Ye++) {
          if (0 == (1 << Ye & ae)) continue;
          let le = Me[Ye],
            re = this.tokens[Ye];
          if ((!je || le.fallback) && ((le.contextual || re.start != ee.pos || re.mask != ae || re.context != Re) && (this.updateCachedToken(re, le, ee), re.mask = ae, re.context = Re), re.lookAhead > re.end + 25 && (ne = Math.max(re.lookAhead, ne)), 0 != re.value)) {
            let Me = Qe;
            if (re.extended > -1 && (Qe = this.addActions(ee, re.extended, re.end, Qe)), Qe = this.addActions(ee, re.value, re.end, Qe), !le.extend && (je = re, Qe > Me)) break
          }
        }
        for (; this.actions.length > Qe;) this.actions.pop();
        return ne && ee.setLookAhead(ne), je || ee.pos != this.stream.end || (je = new re, je.value = ee.p.parser.eofTerm, je.start = je.end = ee.pos, Qe = this.addActions(ee, je.value, je.end, Qe)), this.mainToken = je, this.actions
      }
      getMainToken(ee) {
        if (this.mainToken) return this.mainToken;
        let Qe = new re,
          {
            pos: je,
            p: le
          } = ee;
        return Qe.start = je, Qe.end = Math.min(je + 1, le.stream.end), Qe.value = je == le.stream.end ? le.parser.eofTerm : 0, Qe
      }
      updateCachedToken(ee, Qe, je) {
        let le = this.stream.clipPos(je.pos);
        if (Qe.token(this.stream.reset(le, ee), je), ee.value > -1) {
          let {
            parser: Qe
          } = je.p;
          for (let le = 0; le < Qe.specialized.length; le++)
            if (Qe.specialized[le] == ee.value) {
              let Me = Qe.specializers[le](this.stream.read(ee.start, ee.end), je);
              if (Me >= 0 && je.p.parser.dialect.allows(Me >> 1)) {
                0 == (1 & Me) ? ee.value = Me >> 1 : ee.extended = Me >> 1;
                break
              }
            }
        } else ee.value = 0, ee.end = this.stream.clipPos(le + 1)
      }
      putAction(ee, Qe, je, le) {
        for (let Me = 0; Me < le; Me += 3)
          if (this.actions[Me] == ee) return le;
        return this.actions[le++] = ee, this.actions[le++] = Qe, this.actions[le++] = je, le
      }
      addActions(ee, Qe, je, le) {
        let {
          state: Me
        } = ee, {
          parser: ae
        } = ee.p, {
          data: Re
        } = ae;
        for (let ne = 0; ne < 2; ne++)
          for (let ee = ae.stateSlot(Me, ne ? 2 : 1);; ee += 3) {
            if (65535 == Re[ee]) {
              if (1 != Re[ee + 1]) {
                0 == le && 2 == Re[ee + 1] && (le = this.putAction(Be(Re, ee + 2), Qe, je, le));
                break
              }
              ee = Be(Re, ee + 2)
            }
            Re[ee] == Qe && (le = this.putAction(Be(Re, ee + 1), Qe, je, le))
          }
        return le
      }
    }
    class he {
      constructor(ee, Qe, je, le) {
        this.parser = ee, this.input = Qe, this.tN = le, this.recovering = 0, this.nextStackID = 9812, this.minStackPos = 0, this.reused = [], this.stoppedAt = null, this.lastBigReductionStart = -1, this.lastBigReductionSize = 0, this.bigReductionCount = 0, this.stream = new Ke(Qe, le), this.tokens = new Se(ee, this.stream), this.topTerm = ee.top[1];
        let {
          from: ae
        } = le[0];
        this.stacks = [Me.start(this, ee.top[0], ae)], this.fragments = je.length && this.stream.end - ae > 4 * ee.bufferLength ? new ve(je, ee.nodeSet) : null
      }
      get parsedPos() {
        return this.minStackPos
      }
      advance() {
        let ee, Qe, je = this.stacks,
          le = this.minStackPos,
          Me = this.stacks = [];
        if (this.bigReductionCount > 300 && 1 == je.length) {
          let [ee] = je;
          for (; ee.forceReduce() && ee.stack.length && ee.stack[ee.stack.length - 2] >= this.lastBigReductionStart;);
          this.bigReductionCount = this.lastBigReductionSize = 0
        }
        for (let ae = 0; ae < je.length; ae++) {
          let Re = je[ae];
          for (;;) {
            if (this.tokens.mainToken = null, Re.pos > le) Me.push(Re);
            else {
              if (this.advanceStack(Re, Me, je)) continue;
              {
                ee || (ee = [], Qe = []), ee.push(Re);
                let je = this.tokens.getMainToken(Re);
                Qe.push(je.value, je.end)
              }
            }
            break
          }
        }
        if (!Me.length) {
          let Qe = ee && function(ee) {
            let Qe = null;
            for (let je of ee) {
              let ee = je.p.stoppedAt;
              (je.pos == je.p.stream.end || null != ee && je.pos > ee) && je.p.parser.stateFlag(je.state, 2) && (!Qe || Qe.score < je.score) && (Qe = je)
            }
            return Qe
          }(ee);
          if (Qe) return me && console.log("Finish with " + this.stackID(Qe)), this.stackToTree(Qe);
          if (this.parser.strict) throw me && ee && console.log("Stuck with token " + (this.tokens.mainToken ? this.parser.getName(this.tokens.mainToken.value) : "none")), new SyntaxError("No parse at " + le);
          this.recovering || (this.recovering = 5)
        }
        if (this.recovering && ee) {
          let je = null != this.stoppedAt && ee[0].pos > this.stoppedAt ? ee[0] : this.runRecovery(ee, Qe, Me);
          if (je) return me && console.log("Force-finish " + this.stackID(je)), this.stackToTree(je.forceAll())
        }
        if (this.recovering) {
          let ee = 1 == this.recovering ? 1 : 3 * this.recovering;
          if (Me.length > ee)
            for (Me.sort(((ee, Qe) => Qe.score - ee.score)); Me.length > ee;) Me.pop();
          Me.some((ee => ee.reducePos > le)) && this.recovering--
        } else if (Me.length > 1) {
          ee: for (let ee = 0; ee < Me.length - 1; ee++) {
            let Qe = Me[ee];
            for (let je = ee + 1; je < Me.length; je++) {
              let le = Me[je];
              if (Qe.sameState(le) || Qe.buffer.length > 500 && le.buffer.length > 500) {
                if (!((Qe.score - le.score || Qe.buffer.length - le.buffer.length) > 0)) {
                  Me.splice(ee--, 1);
                  continue ee
                }
                Me.splice(je--, 1)
              }
            }
          }
          Me.length > 12 && (Me.sort(((ee, Qe) => Qe.score - ee.score)), Me.splice(12, Me.length - 12))
        }
        this.minStackPos = Me[0].pos;
        for (let ae = 1; ae < Me.length; ae++) Me[ae].pos < this.minStackPos && (this.minStackPos = Me[ae].pos);
        return null
      }
      stopAt(ee) {
        if (null != this.stoppedAt && this.stoppedAt < ee) throw new RangeError("Can't move stoppedAt forward");
        this.stoppedAt = ee
      }
      advanceStack(ee, Qe, je) {
        let Me = ee.pos,
          {
            parser: ae
          } = this,
          Re = me ? this.stackID(ee) + " -> " : "";
        if (null != this.stoppedAt && Me > this.stoppedAt) return ee.forceReduce() ? ee : null;
        if (this.fragments) {
          let Qe = ee.curContext && ee.curContext.tracker.strict,
            je = Qe ? ee.curContext.hash : 0;
          for (let ne = this.fragments.nodeAt(Me); ne;) {
            let Me = this.parser.nodeSet.types[ne.type.id] == ne.type ? ae.getGoto(ee.state, ne.type.id) : -1;
            if (Me > -1 && ne.length && (!Qe || (ne.prop(le.k.contextHash) || 0) == je)) return ee.useNode(ne, Me), me && console.log(Re + this.stackID(ee) + ` (via reuse of ${ae.getName(ne.type.id)})`), !0;
            if (!(ne instanceof le.A) || 0 == ne.children.length || ne.positions[0] > 0) break;
            let Ye = ne.children[0];
            if (!(Ye instanceof le.A && 0 == ne.positions[0])) break;
            ne = Ye
          }
        }
        let ne = ae.stateSlot(ee.state, 4);
        if (ne > 0) return ee.reduce(ne), me && console.log(Re + this.stackID(ee) + ` (via always-reduce ${ae.getName(65535&ne)})`), !0;
        if (ee.stack.length >= 8400)
          for (; ee.stack.length > 6e3 && ee.forceReduce(););
        let Ye = this.tokens.getActions(ee);
        for (let le = 0; le < Ye.length;) {
          let ne = Ye[le++],
            re = Ye[le++],
            oe = Ye[le++],
            Ke = le == Ye.length || !je,
            ie = Ke ? ee : ee.split(),
            Ae = this.tokens.mainToken;
          if (ie.apply(ne, re, Ae ? Ae.start : ie.pos, oe), me && console.log(Re + this.stackID(ie) + ` (via ${0==(65536&ne)?"shift":`reduce of ${ae.getName(65535&ne)}`} for ${ae.getName(re)} @ ${Me}${ie==ee?"":", split"})`), Ke) return !0;
          ie.pos > Me ? Qe.push(ie) : je.push(ie)
        }
        return !1
      }
      advanceFully(ee, Qe) {
        let je = ee.pos;
        for (;;) {
          if (!this.advanceStack(ee, null, null)) return !1;
          if (ee.pos > je) return Ge(ee, Qe), !0
        }
      }
      runRecovery(ee, Qe, je) {
        let le = null,
          Me = !1;
        for (let ae = 0; ae < ee.length; ae++) {
          let Re = ee[ae],
            ne = Qe[ae << 1],
            Ye = Qe[1 + (ae << 1)],
            re = me ? this.stackID(Re) + " -> " : "";
          if (Re.deadEnd) {
            if (Me) continue;
            if (Me = !0, Re.restart(), me && console.log(re + this.stackID(Re) + " (restarted)"), this.advanceFully(Re, je)) continue
          }
          let oe = Re.split(),
            Ke = re;
          for (let ee = 0; ee < 10 && oe.forceReduce(); ee++) {
            if (me && console.log(Ke + this.stackID(oe) + " (via force-reduce)"), this.advanceFully(oe, je)) break;
            me && (Ke = this.stackID(oe) + " -> ")
          }
          for (let ee of Re.recoverByInsert(ne)) me && console.log(re + this.stackID(ee) + " (via recover-insert)"), this.advanceFully(ee, je);
          this.stream.end > Re.pos ? (Ye == Re.pos && (Ye++, ne = 0), Re.recoverByDelete(ne, Ye), me && console.log(re + this.stackID(Re) + ` (via recover-delete ${this.parser.getName(ne)})`), Ge(Re, je)) : (!le || le.score < oe.score) && (le = oe)
        }
        return le
      }
      stackToTree(ee) {
        return ee.close(), le.A.build({
          buffer: ne.create(ee),
          nodeSet: this.parser.nodeSet,
          topID: this.topTerm,
          maxBufferLength: this.parser.bufferLength,
          reused: this.reused,
          start: this.tN[0].from,
          length: ee.pos - this.tN[0].from,
          minRepeatType: this.parser.minRepeatTerm
        })
      }
      stackID(ee) {
        let Qe = (pe || (pe = new WeakMap)).get(ee);
        return Qe || pe.set(ee, Qe = String.fromCodePoint(this.nextStackID++)), Qe + ee
      }
    }

    function Ge(ee, Qe) {
      for (let je = 0; je < Qe.length; je++) {
        let le = Qe[je];
        if (le.pos == ee.pos && le.sameState(ee)) return void(Qe[je].score < ee.score && (Qe[je] = ee))
      }
      Qe.push(ee)
    }
    class Fe {
      constructor(ee, Qe, je) {
        this.source = ee, this.flags = Qe, this.disabled = je
      }
      allows(ee) {
        return !this.disabled || 0 == this.disabled[ee]
      }
    }
    const ge = ee => ee;
    class te extends le.u {
      constructor(ee) {
        if (super(), this.wrappers = [], 14 != ee.version) throw new RangeError(`Parser version (${ee.version}) doesn't match runtime version (14)`);
        let Qe = ee.nodeNames.split(" ");
        this.minRepeatTerm = Qe.length;
        for (let le = 0; le < ee.repeatNodeCount; le++) Qe.push("");
        let je = Object.keys(ee.topRules).map((Qe => ee.topRules[Qe][1])),
          Me = [];
        for (let le = 0; le < Qe.length; le++) Me.push([]);

        function ae(ee, Qe, je) {
          Me[ee].push([Qe, Qe.deserialize(String(je))])
        }
        if (ee.nodeProps)
          for (let ne of ee.nodeProps) {
            let ee = ne[0];
            "string" == typeof ee && (ee = le.k[ee]);
            for (let Qe = 1; Qe < ne.length;) {
              let je = ne[Qe++];
              if (je >= 0) ae(je, ee, ne[Qe++]);
              else {
                let le = ne[Qe + -je];
                for (let Me = -je; Me > 0; Me--) ae(ne[Qe++], ee, le);
                Qe++
              }
            }
          }
        this.nodeSet = new le.o(Qe.map(((Qe, ae) => le.s.define({
          name: ae >= this.minRepeatTerm ? void 0 : Qe,
          id: ae,
          props: Me[ae],
          top: je.indexOf(ae) > -1,
          error: 0 == ae,
          skipped: ee.skippedNodes && ee.skippedNodes.indexOf(ae) > -1
        })))), ee.propSources && (this.nodeSet = this.nodeSet.extend(...ee.propSources)), this.strict = !1, this.bufferLength = le.e;
        let Re = Ye(ee.tokenData);
        this.context = ee.context, this.specializerSpecs = ee.specialized || [], this.specialized = new Uint16Array(this.specializerSpecs.length);
        for (let le = 0; le < this.specializerSpecs.length; le++) this.specialized[le] = this.specializerSpecs[le].term;
        this.specializers = this.specializerSpecs.map(ze), this.states = Ye(ee.states, Uint32Array), this.data = Ye(ee.stateData), this.goto = Ye(ee.goto), this.maxTerm = ee.maxTerm, this.tokenizers = ee.tokenizers.map((ee => "number" == typeof ee ? new ie(Re, ee) : ee)), this.topRules = ee.topRules, this.dialects = ee.dialects || {}, this.dynamicPrecedences = ee.dynamicPrecedences || null, this.tokenPrecTable = ee.tokenPrec, this.termNames = ee.termNames || null, this.maxNode = this.nodeSet.types.length - 1, this.dialect = this.parseDialect(), this.top = this.topRules[Object.keys(this.topRules)[0]]
      }
      createParse(ee, Qe, je) {
        let le = new he(this, ee, Qe, je);
        for (let Me of this.wrappers) le = Me(le, ee, Qe, je);
        return le
      }
      getGoto(ee, Qe) {
        let je = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          le = this.goto;
        if (Qe >= le[0]) return -1;
        for (let Me = le[Qe + 1];;) {
          let Qe = le[Me++],
            ae = 1 & Qe,
            Re = le[Me++];
          if (ae && je) return Re;
          for (let je = Me + (Qe >> 1); Me < je; Me++)
            if (le[Me] == ee) return Re;
          if (ae) return -1
        }
      }
      hasAction(ee, Qe) {
        let je = this.data;
        for (let le = 0; le < 2; le++)
          for (let Me, ae = this.stateSlot(ee, le ? 2 : 1);; ae += 3) {
            if (65535 == (Me = je[ae])) {
              if (1 != je[ae + 1]) {
                if (2 == je[ae + 1]) return Be(je, ae + 2);
                break
              }
              Me = je[ae = Be(je, ae + 2)]
            }
            if (Me == Qe || 0 == Me) return Be(je, ae + 1)
          }
        return 0
      }
      stateSlot(ee, Qe) {
        return this.states[6 * ee + Qe]
      }
      stateFlag(ee, Qe) {
        return (this.stateSlot(ee, 0) & Qe) > 0
      }
      validAction(ee, Qe) {
        return !!this.allActions(ee, (ee => ee == Qe || null))
      }
      allActions(ee, Qe) {
        let je = this.stateSlot(ee, 4),
          le = je ? Qe(je) : void 0;
        for (let Me = this.stateSlot(ee, 1); null == le; Me += 3) {
          if (65535 == this.data[Me]) {
            if (1 != this.data[Me + 1]) break;
            Me = Be(this.data, Me + 2)
          }
          le = Qe(Be(this.data, Me + 1))
        }
        return le
      }
      nextStates(ee) {
        let Qe = [];
        for (let je = this.stateSlot(ee, 1);; je += 3) {
          if (65535 == this.data[je]) {
            if (1 != this.data[je + 1]) break;
            je = Be(this.data, je + 2)
          }
          if (0 == (1 & this.data[je + 2])) {
            let ee = this.data[je + 1];
            Qe.some(((Qe, je) => 1 & je && Qe == ee)) || Qe.push(this.data[je], ee)
          }
        }
        return Qe
      }
      configure(ee) {
        let Qe = Object.assign(Object.create(te.prototype), this);
        if (ee.props && (Qe.nodeSet = this.nodeSet.extend(...ee.props)), ee.top) {
          let je = this.topRules[ee.top];
          if (!je) throw new RangeError(`Invalid top rule name ${ee.top}`);
          Qe.top = je
        }
        return ee.tokenizers && (Qe.tokenizers = this.tokenizers.map((Qe => {
          let je = ee.tokenizers.find((ee => ee.from == Qe));
          return je ? je.to : Qe
        }))), ee.specializers && (Qe.specializers = this.specializers.slice(), Qe.specializerSpecs = this.specializerSpecs.map(((je, le) => {
          let Me = ee.specializers.find((ee => ee.from == je.external));
          if (!Me) return je;
          let ae = Object.assign(Object.assign({}, je), {
            external: Me.to
          });
          return Qe.specializers[le] = ze(ae), ae
        }))), ee.contextTracker && (Qe.context = ee.contextTracker), ee.dialect && (Qe.dialect = this.parseDialect(ee.dialect)), null != ee.strict && (Qe.strict = ee.strict), ee.wrap && (Qe.wrappers = Qe.wrappers.concat(ee.wrap)), null != ee.bufferLength && (Qe.bufferLength = ee.bufferLength), Qe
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
        let Qe = this.dynamicPrecedences;
        return null == Qe ? 0 : Qe[ee] || 0
      }
      parseDialect(ee) {
        let Qe = Object.keys(this.dialects),
          je = Qe.map((() => !1));
        if (ee)
          for (let Me of ee.split(" ")) {
            let ee = Qe.indexOf(Me);
            ee >= 0 && (je[ee] = !0)
          }
        let le = null;
        for (let Me = 0; Me < Qe.length; Me++)
          if (!je[Me])
            for (let ee, je = this.dialects[Qe[Me]]; 65535 != (ee = this.data[je++]);)(le || (le = new Uint8Array(this.maxTerm + 1)))[ee] = 1;
        return new Fe(ee, je, le)
      }
      static deserialize(ee) {
        return new te(ee)
      }
    }

    function Be(ee, Qe) {
      return ee[Qe] | ee[Qe + 1] << 16
    }

    function ze(ee) {
      if (ee.external) {
        let Qe = ee.extend ? 1 : 0;
        return (je, le) => ee.external(je, le) << 1 | Qe
      }
      return ee.get
    }
    var Le = je(56991);
    const Te = [9, 10, 11, 12, 13, 32, 133, 160, 5760, 8192, 8193, 8194, 8195, 8196, 8197, 8198, 8199, 8200, 8201, 8202, 8232, 8233, 8239, 8287, 12288],
      Ue = new class {
        constructor(ee) {
          this.start = ee.start, this.shift = ee.shift || ge, this.reduce = ee.reduce || ge, this.reuse = ee.reuse || ge, this.hash = ee.hash || (() => 0), this.strict = !1 !== ee.strict
        }
      }({
        start: !1,
        shift: (ee, Qe) => 5 == Qe || 6 == Qe || 320 == Qe ? ee : 321 == Qe,
        strict: !1
      }),
      qe = new we(((ee, Qe) => {
        let {
          next: je
        } = ee;
        (125 == je || -1 == je || Qe.context) && ee.acceptToken(318)
      }), {
        contextual: !0,
        fallback: !0
      }),
      Je = new we(((ee, Qe) => {
        let je, {
          next: le
        } = ee;
        Te.indexOf(le) > -1 || (47 != le || 47 != (je = ee.peek(1)) && 42 != je) && (125 == le || 59 == le || -1 == le || Qe.context || ee.acceptToken(316))
      }), {
        contextual: !0
      }),
      We = new we(((ee, Qe) => {
        91 != ee.next || Qe.context || ee.acceptToken(317)
      }), {
        contextual: !0
      }),
      Ce = new we(((ee, Qe) => {
        let {
          next: je
        } = ee;
        if (43 == je || 45 == je) {
          if (ee.advance(), je == ee.next) {
            ee.advance();
            let je = !Qe.context && Qe.canShift(1);
            ee.acceptToken(je ? 1 : 2)
          }
        } else 63 == je && 46 == ee.peek(1) && (ee.advance(), ee.advance(), (ee.next < 48 || ee.next > 57) && ee.acceptToken(3))
      }), {
        contextual: !0
      });

    function ye(ee, Qe) {
      return ee >= 65 && ee <= 90 || ee >= 97 && ee <= 122 || 95 == ee || ee >= 192 || !Qe && ee >= 48 && ee <= 57
    }
    const Ie = new we(((ee, Qe) => {
        if (60 != ee.next || !Qe.dialectEnabled(0)) return;
        if (ee.advance(), 47 == ee.next) return;
        let je = 0;
        for (; Te.indexOf(ee.next) > -1;) ee.advance(), je++;
        if (ye(ee.next, !0)) {
          for (ee.advance(), je++; ye(ee.next, !1);) ee.advance(), je++;
          for (; Te.indexOf(ee.next) > -1;) ee.advance(), je++;
          if (44 == ee.next) return;
          for (let Qe = 0;; Qe++) {
            if (7 == Qe) {
              if (!ye(ee.next, !0)) return;
              break
            }
            if (ee.next != "extends".charCodeAt(Qe)) break;
            ee.advance(), je++
          }
        }
        ee.acceptToken(4, -je)
      })),
      He = (0, Le.g)({
        "get set async static": Le.k.modifier,
        "for while do if else switch try catch finally return throw break continue default case defer": Le.k.controlKeyword,
        "in of await yield void typeof delete instanceof as satisfies": Le.k.operatorKeyword,
        "let var const using function class extends": Le.k.definitionKeyword,
        "import export from": Le.k.moduleKeyword,
        "with debugger new": Le.k.keyword,
        TemplateString: Le.k.special(Le.k.string),
        super: Le.k.atom,
        BooleanLiteral: Le.k.bool,
        this: Le.k.self,
        null: Le.k.null,
        Star: Le.k.modifier,
        VariableName: Le.k.variableName,
        "CallExpression/VariableName TaggedTemplateExpression/VariableName": Le.k.function(Le.k.variableName),
        VariableDefinition: Le.k.definition(Le.k.variableName),
        Label: Le.k.labelName,
        PropertyName: Le.k.propertyName,
        PrivatePropertyName: Le.k.special(Le.k.propertyName),
        "CallExpression/MemberExpression/PropertyName": Le.k.function(Le.k.propertyName),
        "FunctionDeclaration/VariableDefinition": Le.k.function(Le.k.definition(Le.k.variableName)),
        "ClassDeclaration/VariableDefinition": Le.k.definition(Le.k.className),
        "NewExpression/VariableName": Le.k.className,
        PropertyDefinition: Le.k.definition(Le.k.propertyName),
        PrivatePropertyDefinition: Le.k.definition(Le.k.special(Le.k.propertyName)),
        UpdateOp: Le.k.updateOperator,
        "LineComment Hashbang": Le.k.lineComment,
        BlockComment: Le.k.blockComment,
        Number: Le.k.number,
        String: Le.k.string,
        Escape: Le.k.escape,
        ArithOp: Le.k.arithmeticOperator,
        LogicOp: Le.k.logicOperator,
        BitOp: Le.k.bitwiseOperator,
        CompareOp: Le.k.compareOperator,
        RegExp: Le.k.regexp,
        Equals: Le.k.definitionOperator,
        Arrow: Le.k.function(Le.k.punctuation),
        ": Spread": Le.k.punctuation,
        "( )": Le.k.paren,
        "[ ]": Le.k.squareBracket,
        "{ }": Le.k.brace,
        "InterpolationStart InterpolationEnd": Le.k.special(Le.k.brace),
        ".": Le.k.derefOperator,
        ", ;": Le.k.separator,
        "@": Le.k.meta,
        TypeName: Le.k.typeName,
        TypeDefinition: Le.k.definition(Le.k.typeName),
        "type enum interface implements namespace module declare": Le.k.definitionKeyword,
        "abstract global Privacy readonly override": Le.k.modifier,
        "is keyof unique infer asserts": Le.k.operatorKeyword,
        JSXAttributeValue: Le.k.attributeValue,
        JSXText: Le.k.content,
        "JSXStartTag JSXStartCloseTag JSXSelfCloseEndTag JSXEndTag": Le.k.angleBracket,
        "JSXIdentifier JSXNameSpacedName": Le.k.tagName,
        "JSXAttribute/JSXIdentifier JSXAttribute/JSXNameSpacedName": Le.k.attributeName,
        "JSXBuiltin/JSXIdentifier": Le.k.standard(Le.k.tagName)
      }),
      se = {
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
      be = {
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
      de = {
        __proto__: null,
        "<": 193
      },
      ke = te.deserialize({
        version: 14,
        states: "$F|Q%TQlOOO%[QlOOO'_QpOOP(lO`OOO*zQ!0MxO'#CiO+RO#tO'#CjO+aO&jO'#CjO+oO#@ItO'#DaO.QQlO'#DgO.bQlO'#DrO%[QlO'#DzO0fQlO'#ESOOQ!0Lf'#E['#E[O1PQ`O'#EXOOQO'#Ep'#EpOOQO'#Il'#IlO1XQ`O'#GsO1dQ`O'#EoO1iQ`O'#EoO3hQ!0MxO'#JrO6[Q!0MxO'#JsO6uQ`O'#F]O6zQ,UO'#FtOOQ!0Lf'#Ff'#FfO7VO7dO'#FfO9XQMhO'#F|O9`Q`O'#F{OOQ!0Lf'#Js'#JsOOQ!0Lb'#Jr'#JrO9eQ`O'#GwOOQ['#K_'#K_O9pQ`O'#IYO9uQ!0LrO'#IZOOQ['#J`'#J`OOQ['#I_'#I_Q`QlOOQ`QlOOO9}Q!L^O'#DvO:UQlO'#EOO:]QlO'#EQO9kQ`O'#GsO:dQMhO'#CoO:rQ`O'#EnO:}Q`O'#EyO;hQMhO'#FeO;xQ`O'#GsOOQO'#K`'#K`O;}Q`O'#K`O<]Q`O'#G{O<]Q`O'#G|O<]Q`O'#HOO9kQ`O'#HRO=SQ`O'#HUO>kQ`O'#CeO>{Q`O'#HcO?TQ`O'#HiO?TQ`O'#HkO`QlO'#HmO?TQ`O'#HoO?TQ`O'#HrO?YQ`O'#HxO?_Q!0LsO'#IOO%[QlO'#IQO?jQ!0LsO'#ISO?uQ!0LsO'#IUO9uQ!0LrO'#IWO@QQ!0MxO'#CiOASQpO'#DlQOQ`OOO%[QlO'#EQOAjQ`O'#ETO:dQMhO'#EnOAuQ`O'#EnOBQQ!bO'#FeOOQ['#Cg'#CgOOQ!0Lb'#Dq'#DqOOQ!0Lb'#Jv'#JvO%[QlO'#JvOOQO'#Jy'#JyOOQO'#Ih'#IhOCQQpO'#EgOOQ!0Lb'#Ef'#EfOOQ!0Lb'#J}'#J}OC|Q!0MSO'#EgODWQpO'#EWOOQO'#Jx'#JxODlQpO'#JyOEyQpO'#EWODWQpO'#EgPFWO&2DjO'#CbPOOO)CD})CD}OOOO'#I`'#I`OFcO#tO,59UOOQ!0Lh,59U,59UOOOO'#Ia'#IaOFqO&jO,59UOGPQ!L^O'#DcOOOO'#Ic'#IcOGWO#@ItO,59{OOQ!0Lf,59{,59{OGfQlO'#IdOGyQ`O'#JtOIxQ!fO'#JtO+}QlO'#JtOJPQ`O,5:ROJgQ`O'#EpOJtQ`O'#KTOKPQ`O'#KSOKPQ`O'#KSOKXQ`O,5;^OK^Q`O'#KROOQ!0Ln,5:^,5:^OKeQlO,5:^OMcQ!0MxO,5:fONSQ`O,5:nONmQ!0LrO'#KQONtQ`O'#KPO9eQ`O'#KPO! YQ`O'#KPO! bQ`O,5;]O! gQ`O'#KPO!#lQ!fO'#JsOOQ!0Lh'#Ci'#CiO%[QlO'#ESO!$[Q!fO,5:sOOQS'#Jz'#JzOOQO-E<j-E<jO9kQ`O,5=_O!$rQ`O,5=_O!$wQlO,5;ZO!&zQMhO'#EkO!(eQ`O,5;ZO!(jQlO'#DyO!(tQpO,5;dO!(|QpO,5;dO%[QlO,5;dOOQ['#FT'#FTOOQ['#FV'#FVO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eOOQ['#FZ'#FZO!)[QlO,5;tOOQ!0Lf,5;y,5;yOOQ!0Lf,5;z,5;zOOQ!0Lf,5;|,5;|O%[QlO'#IpO!+_Q!0LrO,5<iO%[QlO,5;eO!&zQMhO,5;eO!+|QMhO,5;eO!-nQMhO'#E^O%[QlO,5;wOOQ!0Lf,5;{,5;{O!-uQ,UO'#FjO!.rQ,UO'#KXO!.^Q,UO'#KXO!.yQ,UO'#KXOOQO'#KX'#KXO!/_Q,UO,5<SOOOW,5<`,5<`O!/pQlO'#FvOOOW'#Io'#IoO7VO7dO,5<QO!/wQ,UO'#FxOOQ!0Lf,5<Q,5<QO!0hQ$IUO'#CyOOQ!0Lh'#C}'#C}O!0{O#@ItO'#DRO!1iQMjO,5<eO!1pQ`O,5<hO!3YQ(CWO'#GXO!3jQ`O'#GYO!3oQ`O'#GYO!5_Q(CWO'#G^O!6dQpO'#GbOOQO'#Gn'#GnO!,TQMhO'#GmOOQO'#Gp'#GpO!,TQMhO'#GoO!7VQ$IUO'#JlOOQ!0Lh'#Jl'#JlO!7aQ`O'#JkO!7oQ`O'#JjO!7wQ`O'#CuOOQ!0Lh'#C{'#C{O!8YQ`O'#C}OOQ!0Lh'#DV'#DVOOQ!0Lh'#DX'#DXO!8_Q`O,5<eO1SQ`O'#DZO!,TQMhO'#GPO!,TQMhO'#GRO!8gQ`O'#GTO!8lQ`O'#GUO!3oQ`O'#G[O!,TQMhO'#GaO<]Q`O'#JkO!8qQ`O'#EqO!9`Q`O,5<gOOQ!0Lb'#Cr'#CrO!9hQ`O'#ErO!:bQpO'#EsOOQ!0Lb'#KR'#KRO!:iQ!0LrO'#KaO9uQ!0LrO,5=cO`QlO,5>tOOQ['#Jh'#JhOOQ[,5>u,5>uOOQ[-E<]-E<]O!<hQ!0MxO,5:bO!:]QpO,5:`O!?RQ!0MxO,5:jO%[QlO,5:jO!AiQ!0MxO,5:lOOQO,5@z,5@zO!BYQMhO,5=_O!BhQ!0LrO'#JiO9`Q`O'#JiO!ByQ!0LrO,59ZO!CUQpO,59ZO!C^QMhO,59ZO:dQMhO,59ZO!CiQ`O,5;ZO!CqQ`O'#HbO!DVQ`O'#KdO%[QlO,5;}O!:]QpO,5<PO!D_Q`O,5=zO!DdQ`O,5=zO!DiQ`O,5=zO!DwQ`O,5=zO9uQ!0LrO,5=zO<]Q`O,5=jOOQO'#Cy'#CyO!EOQpO,5=gO!EWQMhO,5=hO!EcQ`O,5=jO!EhQ!bO,5=mO!EpQ`O'#K`O?YQ`O'#HWO9kQ`O'#HYO!EuQ`O'#HYO:dQMhO'#H[O!EzQ`O'#H[OOQ[,5=p,5=pO!FPQ`O'#H]O!FbQ`O'#CoO!FgQ`O,59PO!FqQ`O,59PO!HvQlO,59POOQ[,59P,59PO!IWQ!0LrO,59PO%[QlO,59PO!KcQlO'#HeOOQ['#Hf'#HfOOQ['#Hg'#HgO`QlO,5=}O!KyQ`O,5=}O`QlO,5>TO`QlO,5>VO!LOQ`O,5>XO`QlO,5>ZO!LTQ`O,5>^O!LYQlO,5>dOOQ[,5>j,5>jO%[QlO,5>jO9uQ!0LrO,5>lOOQ[,5>n,5>nO#!dQ`O,5>nOOQ[,5>p,5>pO#!dQ`O,5>pOOQ[,5>r,5>rO##QQpO'#D_O%[QlO'#JvO##sQpO'#JvO##}QpO'#DmO#$`QpO'#DmO#&qQlO'#DmO#&xQ`O'#JuO#'QQ`O,5:WO#'VQ`O'#EtO#'eQ`O'#KUO#'mQ`O,5;_O#'rQpO'#DmO#(PQpO'#EVOOQ!0Lf,5:o,5:oO%[QlO,5:oO#(WQ`O,5:oO?YQ`O,5;YO!CUQpO,5;YO!C^QMhO,5;YO:dQMhO,5;YO#(`Q`O,5@bO#(eQ07dO,5:sOOQO-E<f-E<fO#)kQ!0MSO,5;RODWQpO,5:rO#)uQpO,5:rODWQpO,5;RO!ByQ!0LrO,5:rOOQ!0Lb'#Ej'#EjOOQO,5;R,5;RO%[QlO,5;RO#*SQ!0LrO,5;RO#*_Q!0LrO,5;RO!CUQpO,5:rOOQO,5;X,5;XO#*mQ!0LrO,5;RPOOO'#I^'#I^P#+RO&2DjO,58|POOO,58|,58|OOOO-E<^-E<^OOQ!0Lh1G.p1G.pOOOO-E<_-E<_OOOO,59},59}O#+^Q!bO,59}OOOO-E<a-E<aOOQ!0Lf1G/g1G/gO#+cQ!fO,5?OO+}QlO,5?OOOQO,5?U,5?UO#+mQlO'#IdOOQO-E<b-E<bO#+zQ`O,5@`O#,SQ!fO,5@`O#,ZQ`O,5@nOOQ!0Lf1G/m1G/mO%[QlO,5@oO#,cQ`O'#IjOOQO-E<h-E<hO#,ZQ`O,5@nOOQ!0Lb1G0x1G0xOOQ!0Ln1G/x1G/xOOQ!0Ln1G0Y1G0YO%[QlO,5@lO#,wQ!0LrO,5@lO#-YQ!0LrO,5@lO#-aQ`O,5@kO9eQ`O,5@kO#-iQ`O,5@kO#-wQ`O'#ImO#-aQ`O,5@kOOQ!0Lb1G0w1G0wO!(tQpO,5:uO!)PQpO,5:uOOQS,5:w,5:wO#.iQdO,5:wO#.qQMhO1G2yO9kQ`O1G2yOOQ!0Lf1G0u1G0uO#/PQ!0MxO1G0uO#0UQ!0MvO,5;VOOQ!0Lh'#GW'#GWO#0rQ!0MzO'#JlO!$wQlO1G0uO#2}Q!fO'#JwO%[QlO'#JwO#3XQ`O,5:eOOQ!0Lh'#D_'#D_OOQ!0Lf1G1O1G1OO%[QlO1G1OOOQ!0Lf1G1f1G1fO#3^Q`O1G1OO#5rQ!0MxO1G1PO#5yQ!0MxO1G1PO#8aQ!0MxO1G1PO#8hQ!0MxO1G1PO#;OQ!0MxO1G1PO#=fQ!0MxO1G1PO#=mQ!0MxO1G1PO#=tQ!0MxO1G1PO#@[Q!0MxO1G1PO#@cQ!0MxO1G1PO#BpQ?MtO'#CiO#DkQ?MtO1G1`O#DrQ?MtO'#JsO#EVQ!0MxO,5?[OOQ!0Lb-E<n-E<nO#GdQ!0MxO1G1PO#HaQ!0MzO1G1POOQ!0Lf1G1P1G1PO#IdQMjO'#J|O#InQ`O,5:xO#IsQ!0MxO1G1cO#JgQ,UO,5<WO#JoQ,UO,5<XO#JwQ,UO'#FoO#K`Q`O'#FnOOQO'#KY'#KYOOQO'#In'#InO#KeQ,UO1G1nOOQ!0Lf1G1n1G1nOOOW1G1y1G1yO#KvQ?MtO'#JrO#LQQ`O,5<bO!)[QlO,5<bOOOW-E<m-E<mOOQ!0Lf1G1l1G1lO#LVQpO'#KXOOQ!0Lf,5<d,5<dO#L_QpO,5<dO#LdQMhO'#DTOOOO'#Ib'#IbO#LkO#@ItO,59mOOQ!0Lh,59m,59mO%[QlO1G2PO!8lQ`O'#IrO#LvQ`O,5<zOOQ!0Lh,5<w,5<wO!,TQMhO'#IuO#MdQMjO,5=XO!,TQMhO'#IwO#NVQMjO,5=ZO!&zQMhO,5=]OOQO1G2S1G2SO#NaQ!dO'#CrO#NtQ(CWO'#ErO$ |QpO'#GbO$!dQ!dO,5<sO$!kQ`O'#K[O9eQ`O'#K[O$!yQ`O,5<uO$#aQ!dO'#C{O!,TQMhO,5<tO$#kQ`O'#GZO$$PQ`O,5<tO$$UQ!dO'#GWO$$cQ!dO'#K]O$$mQ`O'#K]O!&zQMhO'#K]O$$rQ`O,5<xO$$wQlO'#JvO$%RQpO'#GcO#$`QpO'#GcO$%dQ`O'#GgO!3oQ`O'#GkO$%iQ!0LrO'#ItO$%tQpO,5<|OOQ!0Lp,5<|,5<|O$%{QpO'#GcO$&YQpO'#GdO$&kQpO'#GdO$&pQMjO,5=XO$'QQMjO,5=ZOOQ!0Lh,5=^,5=^O!,TQMhO,5@VO!,TQMhO,5@VO$'bQ`O'#IyO$'vQ`O,5@UO$(OQ`O,59aOOQ!0Lh,59i,59iO$(TQ`O,5@VO$)TQ$IYO,59uOOQ!0Lh'#Jp'#JpO$)vQMjO,5<kO$*iQMjO,5<mO@zQ`O,5<oOOQ!0Lh,5<p,5<pO$*sQ`O,5<vO$*xQMjO,5<{O$+YQ`O'#KPO!$wQlO1G2RO$+_Q`O1G2RO9eQ`O'#KSO9eQ`O'#EtO%[QlO'#EtO9eQ`O'#I{O$+dQ!0LrO,5@{OOQ[1G2}1G2}OOQ[1G4`1G4`OOQ!0Lf1G/|1G/|OOQ!0Lf1G/z1G/zO$-fQ!0MxO1G0UOOQ[1G2y1G2yO!&zQMhO1G2yO%[QlO1G2yO#.tQ`O1G2yO$/jQMhO'#EkOOQ!0Lb,5@T,5@TO$/wQ!0LrO,5@TOOQ[1G.u1G.uO!ByQ!0LrO1G.uO!CUQpO1G.uO!C^QMhO1G.uO$0YQ`O1G0uO$0_Q`O'#CiO$0jQ`O'#KeO$0rQ`O,5=|O$0wQ`O'#KeO$0|Q`O'#KeO$1[Q`O'#JRO$1jQ`O,5AOO$1rQ!fO1G1iOOQ!0Lf1G1k1G1kO9kQ`O1G3fO@zQ`O1G3fO$1yQ`O1G3fO$2OQ`O1G3fO!DiQ`O1G3fO9uQ!0LrO1G3fOOQ[1G3f1G3fO!EcQ`O1G3UO!&zQMhO1G3RO$2TQ`O1G3ROOQ[1G3S1G3SO!&zQMhO1G3SO$2YQ`O1G3SO$2bQpO'#HQOOQ[1G3U1G3UO!6_QpO'#I}O!EhQ!bO1G3XOOQ[1G3X1G3XOOQ[,5=r,5=rO$2jQMhO,5=tO9kQ`O,5=tO$%dQ`O,5=vO9`Q`O,5=vO!CUQpO,5=vO!C^QMhO,5=vO:dQMhO,5=vO$2xQ`O'#KcO$3TQ`O,5=wOOQ[1G.k1G.kO$3YQ!0LrO1G.kO@zQ`O1G.kO$3eQ`O1G.kO9uQ!0LrO1G.kO$5mQ!fO,5AQO$5zQ`O,5AQO9eQ`O,5AQO$6VQlO,5>PO$6^Q`O,5>POOQ[1G3i1G3iO`QlO1G3iOOQ[1G3o1G3oOOQ[1G3q1G3qO?TQ`O1G3sO$6cQlO1G3uO$:gQlO'#HtOOQ[1G3x1G3xO$:tQ`O'#HzO?YQ`O'#H|OOQ[1G4O1G4OO$:|QlO1G4OO9uQ!0LrO1G4UOOQ[1G4W1G4WOOQ!0Lb'#G_'#G_O9uQ!0LrO1G4YO9uQ!0LrO1G4[O$?TQ`O,5@bO!)[QlO,5;`O9eQ`O,5;`O?YQ`O,5:XO!)[QlO,5:XO!CUQpO,5:XO$?YQ?MtO,5:XOOQO,5;`,5;`O$?dQpO'#IeO$?zQ`O,5@aOOQ!0Lf1G/r1G/rO$@SQpO'#IkO$@^Q`O,5@pOOQ!0Lb1G0y1G0yO#$`QpO,5:XOOQO'#Ig'#IgO$@fQpO,5:qOOQ!0Ln,5:q,5:qO#(ZQ`O1G0ZOOQ!0Lf1G0Z1G0ZO%[QlO1G0ZOOQ!0Lf1G0t1G0tO?YQ`O1G0tO!CUQpO1G0tO!C^QMhO1G0tOOQ!0Lb1G5|1G5|O!ByQ!0LrO1G0^OOQO1G0m1G0mO%[QlO1G0mO$@mQ!0LrO1G0mO$@xQ!0LrO1G0mO!CUQpO1G0^ODWQpO1G0^O$AWQ!0LrO1G0mOOQO1G0^1G0^O$AlQ!0MxO1G0mPOOO-E<[-E<[POOO1G.h1G.hOOOO1G/i1G/iO$AvQ!bO,5<iO$BOQ!fO1G4jOOQO1G4p1G4pO%[QlO,5?OO$BYQ`O1G5zO$BbQ`O1G6YO$BjQ!fO1G6ZO9eQ`O,5?UO$BtQ!0MxO1G6WO%[QlO1G6WO$CUQ!0LrO1G6WO$CgQ`O1G6VO$CgQ`O1G6VO9eQ`O1G6VO$CoQ`O,5?XO9eQ`O,5?XOOQO,5?X,5?XO$DTQ`O,5?XO$+YQ`O,5?XOOQO-E<k-E<kOOQS1G0a1G0aOOQS1G0c1G0cO#.lQ`O1G0cOOQ[7+(e7+(eO!&zQMhO7+(eO%[QlO7+(eO$DcQ`O7+(eO$DnQMhO7+(eO$D|Q!0MzO,5=XO$GXQ!0MzO,5=ZO$IdQ!0MzO,5=XO$KuQ!0MzO,5=ZO$NWQ!0MzO,59uO%!]Q!0MzO,5<kO%$hQ!0MzO,5<mO%&sQ!0MzO,5<{OOQ!0Lf7+&a7+&aO%)UQ!0MxO7+&aO%)xQlO'#IfO%*VQ`O,5@cO%*_Q!fO,5@cOOQ!0Lf1G0P1G0PO%*iQ`O7+&jOOQ!0Lf7+&j7+&jO%*nQ?MtO,5:fO%[QlO7+&zO%*xQ?MtO,5:bO%+VQ?MtO,5:jO%+aQ?MtO,5:lO%+kQMhO'#IiO%+uQ`O,5@hOOQ!0Lh1G0d1G0dOOQO1G1r1G1rOOQO1G1s1G1sO%+}Q!jO,5<ZO!)[QlO,5<YOOQO-E<l-E<lOOQ!0Lf7+'Y7+'YOOOW7+'e7+'eOOOW1G1|1G1|O%,YQ`O1G1|OOQ!0Lf1G2O1G2OOOOO,59o,59oO%,_Q!dO,59oOOOO-E<`-E<`OOQ!0Lh1G/X1G/XO%,fQ!0MxO7+'kOOQ!0Lh,5?^,5?^O%-YQMhO1G2fP%-aQ`O'#IrPOQ!0Lh-E<p-E<pO%-}QMjO,5?aOOQ!0Lh-E<s-E<sO%.pQMjO,5?cOOQ!0Lh-E<u-E<uO%.zQ!dO1G2wO%/RQ!dO'#CrO%/iQMhO'#KSO$$wQlO'#JvOOQ!0Lh1G2_1G2_O%/sQ`O'#IqO%0[Q`O,5@vO%0[Q`O,5@vO%0dQ`O,5@vO%0oQ`O,5@vOOQO1G2a1G2aO%0}QMjO1G2`O$+YQ`O'#K[O!,TQMhO1G2`O%1_Q(CWO'#IsO%1lQ`O,5@wO!&zQMhO,5@wO%1tQ!dO,5@wOOQ!0Lh1G2d1G2dO%4UQ!fO'#CiO%4`Q`O,5=POOQ!0Lb,5<},5<}O%4hQpO,5<}OOQ!0Lb,5=O,5=OOCwQ`O,5<}O%4sQpO,5<}OOQ!0Lb,5=R,5=RO$+YQ`O,5=VOOQO,5?`,5?`OOQO-E<r-E<rOOQ!0Lp1G2h1G2hO#$`QpO,5<}O$$wQlO,5=PO%5RQ`O,5=OO%5^QpO,5=OO!,TQMhO'#IuO%6WQMjO1G2sO!,TQMhO'#IwO%6yQMjO1G2uO%7TQMjO1G5qO%7_QMjO1G5qOOQO,5?e,5?eOOQO-E<w-E<wOOQO1G.{1G.{O!,TQMhO1G5qO!,TQMhO1G5qO!:]QpO,59wO%[QlO,59wOOQ!0Lh,5<j,5<jO%7lQ`O1G2ZO!,TQMhO1G2bO%7qQ!0MxO7+'mOOQ!0Lf7+'m7+'mO!$wQlO7+'mO%8eQ`O,5;`OOQ!0Lb,5?g,5?gOOQ!0Lb-E<y-E<yO%8jQ!dO'#K^O#(ZQ`O7+(eO4UQ!fO7+(eO$DfQ`O7+(eO%8tQ!0MvO'#CiO%9XQ!0MvO,5=SO%9lQ`O,5=SO%9tQ`O,5=SOOQ!0Lb1G5o1G5oOOQ[7+$a7+$aO!ByQ!0LrO7+$aO!CUQpO7+$aO!$wQlO7+&aO%9yQ`O'#JQO%:bQ`O,5APOOQO1G3h1G3hO9kQ`O,5APO%:bQ`O,5APO%:jQ`O,5APOOQO,5?m,5?mOOQO-E=P-E=POOQ!0Lf7+'T7+'TO%:oQ`O7+)QO9uQ!0LrO7+)QO9kQ`O7+)QO@zQ`O7+)QO%:tQ`O7+)QOOQ[7+)Q7+)QOOQ[7+(p7+(pO%:yQ!0MvO7+(mO!&zQMhO7+(mO!E^Q`O7+(nOOQ[7+(n7+(nO!&zQMhO7+(nO%;TQ`O'#KbO%;`Q`O,5=lOOQO,5?i,5?iOOQO-E<{-E<{OOQ[7+(s7+(sO%<rQpO'#HZOOQ[1G3`1G3`O!&zQMhO1G3`O%[QlO1G3`O%<yQ`O1G3`O%=UQMhO1G3`O9uQ!0LrO1G3bO$%dQ`O1G3bO9`Q`O1G3bO!CUQpO1G3bO!C^QMhO1G3bO%=dQ`O'#JPO%=xQ`O,5@}O%>QQpO,5@}OOQ!0Lb1G3c1G3cOOQ[7+$V7+$VO@zQ`O7+$VO9uQ!0LrO7+$VO%>]Q`O7+$VO%[QlO1G6lO%[QlO1G6mO%>bQ!0LrO1G6lO%>lQlO1G3kO%>sQ`O1G3kO%>xQlO1G3kOOQ[7+)T7+)TO9uQ!0LrO7+)_O`QlO7+)aOOQ['#Kh'#KhOOQ['#JS'#JSO%?PQlO,5>`OOQ[,5>`,5>`O%[QlO'#HuO%?^Q`O'#HwOOQ[,5>f,5>fO9eQ`O,5>fOOQ[,5>h,5>hOOQ[7+)j7+)jOOQ[7+)p7+)pOOQ[7+)t7+)tOOQ[7+)v7+)vO%?cQpO1G5|O%?}Q?MtO1G0zO%@XQ`O1G0zOOQO1G/s1G/sO%@dQ?MtO1G/sO?YQ`O1G/sO!)[QlO'#DmOOQO,5?P,5?POOQO-E<c-E<cOOQO,5?V,5?VOOQO-E<i-E<iO!CUQpO1G/sOOQO-E<e-E<eOOQ!0Ln1G0]1G0]OOQ!0Lf7+%u7+%uO#(ZQ`O7+%uOOQ!0Lf7+&`7+&`O?YQ`O7+&`O!CUQpO7+&`OOQO7+%x7+%xO$AlQ!0MxO7+&XOOQO7+&X7+&XO%[QlO7+&XO%@nQ!0LrO7+&XO!ByQ!0LrO7+%xO!CUQpO7+%xO%@yQ!0LrO7+&XO%AXQ!0MxO7++rO%[QlO7++rO%AiQ`O7++qO%AiQ`O7++qOOQO1G4s1G4sO9eQ`O1G4sO%AqQ`O1G4sOOQS7+%}7+%}O#(ZQ`O<<LPO4UQ!fO<<LPO%BPQ`O<<LPOOQ[<<LP<<LPO!&zQMhO<<LPO%[QlO<<LPO%BXQ`O<<LPO%BdQ!0MzO,5?aO%DoQ!0MzO,5?cO%FzQ!0MzO1G2`O%I]Q!0MzO1G2sO%KhQ!0MzO1G2uO%MsQ!fO,5?QO%[QlO,5?QOOQO-E<d-E<dO%M}Q`O1G5}OOQ!0Lf<<JU<<JUO%NVQ?MtO1G0uO&!^Q?MtO1G1PO&!eQ?MtO1G1PO&$fQ?MtO1G1PO&$mQ?MtO1G1PO&&nQ?MtO1G1PO&(oQ?MtO1G1PO&(vQ?MtO1G1PO&(}Q?MtO1G1PO&+OQ?MtO1G1PO&+VQ?MtO1G1PO&+^Q!0MxO<<JfO&-UQ?MtO1G1PO&.RQ?MvO1G1PO&/UQ?MvO'#JlO&1[Q?MtO1G1cO&1iQ?MtO1G0UO&1sQMjO,5?TOOQO-E<g-E<gO!)[QlO'#FqOOQO'#KZ'#KZOOQO1G1u1G1uO&1}Q`O1G1tO&2SQ?MtO,5?[OOOW7+'h7+'hOOOO1G/Z1G/ZO&2^Q!dO1G4xOOQ!0Lh7+(Q7+(QP!&zQMhO,5?^O!,TQMhO7+(cO&2eQ`O,5?]O9eQ`O,5?]O$+YQ`O,5?]OOQO-E<o-E<oO&2sQ`O1G6bO&2sQ`O1G6bO&2{Q`O1G6bO&3WQMjO7+'zO&3hQ!dO,5?_O&3rQ`O,5?_O!&zQMhO,5?_OOQO-E<q-E<qO&3wQ!dO1G6cO&4RQ`O1G6cO&4ZQ`O1G2kO!&zQMhO1G2kOOQ!0Lb1G2i1G2iOOQ!0Lb1G2j1G2jO%4hQpO1G2iO!CUQpO1G2iOCwQ`O1G2iOOQ!0Lb1G2q1G2qO&4`QpO1G2iO&4nQ`O1G2kO$+YQ`O1G2jOCwQ`O1G2jO$$wQlO1G2kO&4vQ`O1G2jO&5jQMjO,5?aOOQ!0Lh-E<t-E<tO&6]QMjO,5?cOOQ!0Lh-E<v-E<vO!,TQMhO7++]O&6gQMjO7++]O&6qQMjO7++]OOQ!0Lh1G/c1G/cO&7OQ`O1G/cOOQ!0Lh7+'u7+'uO&7TQMjO7+'|O&7eQ!0MxO<<KXOOQ!0Lf<<KX<<KXO&8XQ`O1G0zO!&zQMhO'#IzO&8^Q`O,5@xO&:`Q!fO<<LPO!&zQMhO1G2nO&:gQ!0LrO1G2nOOQ[<<G{<<G{O!ByQ!0LrO<<G{O&:xQ!0MxO<<I{OOQ!0Lf<<I{<<I{OOQO,5?l,5?lO&;lQ`O,5?lO&;qQ`O,5?lOOQO-E=O-E=OO&<PQ`O1G6kO&<PQ`O1G6kO9kQ`O1G6kO@zQ`O<<LlOOQ[<<Ll<<LlO&<XQ`O<<LlO9uQ!0LrO<<LlO9kQ`O<<LlOOQ[<<LX<<LXO%:yQ!0MvO<<LXOOQ[<<LY<<LYO!E^Q`O<<LYO&<^QpO'#I|O&<iQ`O,5@|O!)[QlO,5@|OOQ[1G3W1G3WOOQO'#JO'#JOO9uQ!0LrO'#JOO&<qQpO,5=uOOQ[,5=u,5=uO&<xQpO'#EgO&=PQpO'#GeO&=UQ`O7+(zO&=ZQ`O7+(zOOQ[7+(z7+(zO!&zQMhO7+(zO%[QlO7+(zO&=cQ`O7+(zOOQ[7+(|7+(|O9uQ!0LrO7+(|O$%dQ`O7+(|O9`Q`O7+(|O!CUQpO7+(|O&=nQ`O,5?kOOQO-E<}-E<}OOQO'#H^'#H^O&=yQ`O1G6iO9uQ!0LrO<<GqOOQ[<<Gq<<GqO@zQ`O<<GqO&>RQ`O7+,WO&>WQ`O7+,XO%[QlO7+,WO%[QlO7+,XOOQ[7+)V7+)VO&>]Q`O7+)VO&>bQlO7+)VO&>iQ`O7+)VOOQ[<<Ly<<LyOOQ[<<L{<<L{OOQ[-E=Q-E=QOOQ[1G3z1G3zO&>nQ`O,5>aOOQ[,5>c,5>cO&>sQ`O1G4QO9eQ`O7+&fO!)[QlO7+&fOOQO7+%_7+%_O&>xQ?MtO1G6ZO?YQ`O7+%_OOQ!0Lf<<Ia<<IaOOQ!0Lf<<Iz<<IzO?YQ`O<<IzOOQO<<Is<<IsO$AlQ!0MxO<<IsO%[QlO<<IsOOQO<<Id<<IdO!ByQ!0LrO<<IdO&?SQ!0LrO<<IsO&?_Q!0MxO<= ^O&?oQ`O<= ]OOQO7+*_7+*_O9eQ`O7+*_OOQ[ANAkANAkO&?wQ!fOANAkO!&zQMhOANAkO#(ZQ`OANAkO4UQ!fOANAkO&@OQ`OANAkO%[QlOANAkO&@WQ!0MzO7+'zO&BiQ!0MzO,5?aO&DtQ!0MzO,5?cO&GPQ!0MzO7+'|O&IbQ!fO1G4lO&IlQ?MtO7+&aO&KpQ?MvO,5=XO&MwQ?MvO,5=ZO&NXQ?MvO,5=XO&NiQ?MvO,5=ZO&NyQ?MvO,59uO'#PQ?MvO,5<kO'%SQ?MvO,5<mO''hQ?MvO,5<{O')^Q?MtO7+'kO')kQ?MtO7+'mO')xQ`O,5<]OOQO7+'`7+'`OOQ!0Lh7+*d7+*dO')}QMjO<<K}OOQO1G4w1G4wO'*UQ`O1G4wO'*aQ`O1G4wO'*oQ`O7++|O'*oQ`O7++|O!&zQMhO1G4yO'*wQ!dO1G4yO'+RQ`O7++}O'+ZQ`O7+(VO'+fQ!dO7+(VOOQ!0Lb7+(T7+(TOOQ!0Lb7+(U7+(UO!CUQpO7+(TOCwQ`O7+(TO'+pQ`O7+(VO!&zQMhO7+(VO$+YQ`O7+(UO'+uQ`O7+(VOCwQ`O7+(UO'+}QMjO<<NwO!,TQMhO<<NwOOQ!0Lh7+$}7+$}O',XQ!dO,5?fOOQO-E<x-E<xO',cQ!0MvO7+(YO!&zQMhO7+(YOOQ[AN=gAN=gO9kQ`O1G5WOOQO1G5W1G5WO',sQ`O1G5WO',xQ`O7+,VO',xQ`O7+,VO9uQ!0LrOANBWO@zQ`OANBWOOQ[ANBWANBWO'-QQ`OANBWOOQ[ANAsANAsOOQ[ANAtANAtO'-VQ`O,5?hOOQO-E<z-E<zO'-bQ?MtO1G6hOOQO,5?j,5?jOOQO-E<|-E<|OOQ[1G3a1G3aO'-lQ`O,5=POOQ[<<Lf<<LfO!&zQMhO<<LfO&=UQ`O<<LfO'-qQ`O<<LfO%[QlO<<LfOOQ[<<Lh<<LhO9uQ!0LrO<<LhO$%dQ`O<<LhO9`Q`O<<LhO'-yQpO1G5VO'.UQ`O7+,TOOQ[AN=]AN=]O9uQ!0LrOAN=]OOQ[<= r<= rOOQ[<= s<= sO'.^Q`O<= rO'.cQ`O<= sOOQ[<<Lq<<LqO'.hQ`O<<LqO'.mQlO<<LqOOQ[1G3{1G3{O?YQ`O7+)lO'.tQ`O<<JQO'/PQ?MtO<<JQOOQO<<Hy<<HyOOQ!0LfAN?fAN?fOOQOAN?_AN?_O$AlQ!0MxOAN?_OOQOAN?OAN?OO%[QlOAN?_OOQO<<My<<MyOOQ[G27VG27VO!&zQMhOG27VO#(ZQ`OG27VO'/ZQ!fOG27VO4UQ!fOG27VO'/bQ`OG27VO'/jQ?MtO<<JfO'/wQ?MvO1G2`O'1mQ?MvO,5?aO'3pQ?MvO,5?cO'5sQ?MvO1G2sO'7vQ?MvO1G2uO'9yQ?MtO<<KXO':WQ?MtO<<I{OOQO1G1w1G1wO!,TQMhOANAiOOQO7+*c7+*cO':eQ`O7+*cO':pQ`O<= hO':xQ!dO7+*eOOQ!0Lb<<Kq<<KqO$+YQ`O<<KqOCwQ`O<<KqO';SQ`O<<KqO!&zQMhO<<KqOOQ!0Lb<<Ko<<KoO!CUQpO<<KoO';_Q!dO<<KqOOQ!0Lb<<Kp<<KpO';iQ`O<<KqO!&zQMhO<<KqO$+YQ`O<<KpO';nQMjOANDcO';xQ!0MvO<<KtOOQO7+*r7+*rO9kQ`O7+*rO'<YQ`O<= qOOQ[G27rG27rO9uQ!0LrOG27rO@zQ`OG27rO!)[QlO1G5SO'<bQ`O7+,SO'<jQ`O1G2kO&=UQ`OANBQOOQ[ANBQANBQO!&zQMhOANBQO'<oQ`OANBQOOQ[ANBSANBSO9uQ!0LrOANBSO$%dQ`OANBSOOQO'#H_'#H_OOQO7+*q7+*qOOQ[G22wG22wOOQ[ANE^ANE^OOQ[ANE_ANE_OOQ[ANB]ANB]O'<wQ`OANB]OOQ[<<MW<<MWO!)[QlOAN?lOOQOG24yG24yO$AlQ!0MxOG24yO#(ZQ`OLD,qOOQ[LD,qLD,qO!&zQMhOLD,qO'<|Q!fOLD,qO'=TQ?MvO7+'zO'>yQ?MvO,5?aO'@|Q?MvO,5?cO'CPQ?MvO7+'|O'DuQMjOG27TOOQO<<M}<<M}OOQ!0LbANA]ANA]O$+YQ`OANA]OCwQ`OANA]O'EVQ!dOANA]OOQ!0LbANAZANAZO'E^Q`OANA]O!&zQMhOANA]O'EiQ!dOANA]OOQ!0LbANA[ANA[OOQO<<N^<<N^OOQ[LD-^LD-^O9uQ!0LrOLD-^O'EsQ?MtO7+*nOOQO'#Gf'#GfOOQ[G27lG27lO&=UQ`OG27lO!&zQMhOG27lOOQ[G27nG27nO9uQ!0LrOG27nOOQ[G27wG27wO'E}Q?MtOG25WOOQOLD*eLD*eOOQ[!$(!]!$(!]O#(ZQ`O!$(!]O!&zQMhO!$(!]O'FXQ!0MzOG27TOOQ!0LbG26wG26wO$+YQ`OG26wO'HjQ`OG26wOCwQ`OG26wO'HuQ!dOG26wO!&zQMhOG26wOOQ[!$(!x!$(!xOOQ[LD-WLD-WO&=UQ`OLD-WOOQ[LD-YLD-YOOQ[!)9Ew!)9EwO#(ZQ`O!)9EwOOQ!0LbLD,cLD,cO$+YQ`OLD,cOCwQ`OLD,cO'H|Q`OLD,cO'IXQ!dOLD,cOOQ[!$(!r!$(!rOOQ[!.K;c!.K;cO'I`Q?MvOG27TOOQ!0Lb!$( }!$( }O$+YQ`O!$( }OCwQ`O!$( }O'KUQ`O!$( }OOQ!0Lb!)9Ei!)9EiO$+YQ`O!)9EiOCwQ`O!)9EiOOQ!0Lb!.K;T!.K;TO$+YQ`O!.K;TOOQ!0Lb!4/0o!4/0oO!)[QlO'#DzO1PQ`O'#EXO'KaQ!fO'#JrO'KhQ!L^O'#DvO'KoQlO'#EOO'KvQ!fO'#CiO'N^Q!fO'#CiO!)[QlO'#EQO'NnQlO,5;ZO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO'#IpO(!qQ`O,5<iO!)[QlO,5;eO(!yQMhO,5;eO($dQMhO,5;eO!)[QlO,5;wO!&zQMhO'#GmO(!yQMhO'#GmO!&zQMhO'#GoO(!yQMhO'#GoO1SQ`O'#DZO1SQ`O'#DZO!&zQMhO'#GPO(!yQMhO'#GPO!&zQMhO'#GRO(!yQMhO'#GRO!&zQMhO'#GaO(!yQMhO'#GaO!)[QlO,5:jO($kQpO'#D_O($uQpO'#JvO!)[QlO,5@oO'NnQlO1G0uO(%PQ?MtO'#CiO!)[QlO1G2PO!&zQMhO'#IuO(!yQMhO'#IuO!&zQMhO'#IwO(!yQMhO'#IwO(%ZQ!dO'#CrO!&zQMhO,5<tO(!yQMhO,5<tO'NnQlO1G2RO!)[QlO7+&zO!&zQMhO1G2`O(!yQMhO1G2`O!&zQMhO'#IuO(!yQMhO'#IuO!&zQMhO'#IwO(!yQMhO'#IwO!&zQMhO1G2bO(!yQMhO1G2bO'NnQlO7+'mO'NnQlO7+&aO!&zQMhOANAiO(!yQMhOANAiO(%nQ`O'#EoO(%sQ`O'#EoO(%{Q`O'#F]O(&QQ`O'#EyO(&VQ`O'#KTO(&bQ`O'#KRO(&mQ`O,5;ZO(&rQMjO,5<eO(&yQ`O'#GYO('OQ`O'#GYO('TQ`O,5<eO(']Q`O,5<gO('eQ`O,5;ZO('mQ?MtO1G1`O('tQ`O,5<tO('yQ`O,5<tO((OQ`O,5<vO((TQ`O,5<vO((YQ`O1G2RO((_Q`O1G0uO((dQMjO<<K}O((kQMjO<<K}O((rQMhO'#F|O9`Q`O'#F{OAuQ`O'#EnO!)[QlO,5;tO!3oQ`O'#GYO!3oQ`O'#GYO!3oQ`O'#G[O!3oQ`O'#G[O!,TQMhO7+(cO!,TQMhO7+(cO%.zQ!dO1G2wO%.zQ!dO1G2wO!&zQMhO,5=]O!&zQMhO,5=]",
        stateData: "()x~O'|OS'}OSTOS(ORQ~OPYOQYOSfOY!VOaqOdzOeyOl!POpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_XO!iuO!lZO!oYO!pYO!qYO!svO!uwO!xxO!|]O$W|O$niO%h}O%j!QO%l!OO%m!OO%n!OO%q!RO%s!SO%v!TO%w!TO%y!UO&W!WO&^!XO&`!YO&b!ZO&d![O&g!]O&m!^O&s!_O&u!`O&w!aO&y!bO&{!cO(TSO(VTO(YUO(aVO(o[O~OWtO~P`OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(T!dO(VTO(YUO(aVO(o[O~Oa!wOs!nO!S!oO!b!yO!c!vO!d!vO!|<VO#T!pO#U!pO#V!xO#W!pO#X!pO#[!zO#]!zO(U!lO(VTO(YUO(e!mO(o!sO~O(O!{O~OP]XR]X[]Xa]Xj]Xr]X!Q]X!S]X!]]X!l]X!p]X#R]X#S]X#`]X#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X'z]X(a]X(r]X(y]X(z]X~O!g%RX~P(qO_!}O(V#PO(W!}O(X#PO~O_#QO(X#PO(Y#PO(Z#QO~Ox#SO!U#TO(b#TO(c#VO~OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(T<ZO(VTO(YUO(aVO(o[O~O![#ZO!]#WO!Y(hP!Y(vP~P+}O!^#cO~P`OPYOQYOSfOd!jOe!iOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(VTO(YUO(aVO(o[O~Op#mO![#iO!|]O#i#lO#j#iO(T<[O!k(sP~P.iO!l#oO(T#nO~O!x#sO!|]O%h#tO~O#k#uO~O!g#vO#k#uO~OP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!]$_O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO#z$WO#{$XO(aVO(r$YO(y#|O(z#}O~Oa(fX'z(fX'w(fX!k(fX!Y(fX!_(fX%i(fX!g(fX~P1qO#S$dO#`$eO$Q$eOP(gXR(gX[(gXj(gXr(gX!Q(gX!S(gX!](gX!l(gX!p(gX#R(gX#n(gX#o(gX#p(gX#q(gX#r(gX#s(gX#t(gX#u(gX#v(gX#x(gX#z(gX#{(gX(a(gX(r(gX(y(gX(z(gX!_(gX%i(gX~Oa(gX'z(gX'w(gX!Y(gX!k(gXv(gX!g(gX~P4UO#`$eO~O$]$hO$_$gO$f$mO~OSfO!_$nO$i$oO$k$qO~Oh%VOj%dOk%dOp%WOr%XOs$tOt$tOz%YO|%ZO!O%]O!S${O!_$|O!i%bO!l$xO#j%cO$W%`O$t%^O$v%_O$y%aO(T$sO(VTO(YUO(a$uO(y$}O(z%POg(^P~Ol%[O~P7eO!l%eO~O!S%hO!_%iO(T%gO~O!g%mO~Oa%nO'z%nO~O!Q%rO~P%[O(U!lO~P%[O%n%vO~P%[Oh%VO!l%eO(T%gO(U!lO~Oe%}O!l%eO(T%gO~Oj$RO~O!_&PO(T%gO(U!lO(VTO(YUO`)WP~O!Q&SO!l&RO%j&VO&T&WO~P;SO!x#sO~O%s&YO!S)SX!_)SX(T)SX~O(T&ZO~Ol!PO!u&`O%j!QO%l!OO%m!OO%n!OO%q!RO%s!SO%v!TO%w!TO~Od&eOe&dO!x&bO%h&cO%{&aO~P<bOd&hOeyOl!PO!_&gO!u&`O!xxO!|]O%h}O%l!OO%m!OO%n!OO%q!RO%s!SO%v!TO%w!TO%y!UO~Ob&kO#`&nO%j&iO(U!lO~P=gO!l&oO!u&sO~O!l#oO~O!_XO~Oa%nO'x&{O'z%nO~Oa%nO'x'OO'z%nO~Oa%nO'x'QO'z%nO~O'w]X!Y]Xv]X!k]X&[]X!_]X%i]X!g]X~P(qO!b'_O!c'WO!d'WO(U!lO(VTO(YUO~Os'UO!S'TO!['XO(e'SO!^(iP!^(xP~P@nOn'bO!_'`O(T%gO~Oe'gO!l%eO(T%gO~O!Q&SO!l&RO~Os!nO!S!oO!|<VO#T!pO#U!pO#W!pO#X!pO(U!lO(VTO(YUO(e!mO(o!sO~O!b'mO!c'lO!d'lO#V!pO#['nO#]'nO~PBYOa%nOh%VO!g#vO!l%eO'z%nO(r'pO~O!p'tO#`'rO~PChOs!nO!S!oO(VTO(YUO(e!mO(o!sO~O!_XOs(mX!S(mX!b(mX!c(mX!d(mX!|(mX#T(mX#U(mX#V(mX#W(mX#X(mX#[(mX#](mX(U(mX(V(mX(Y(mX(e(mX(o(mX~O!c'lO!d'lO(U!lO~PDWO(P'xO(Q'xO(R'zO~O_!}O(V'|O(W!}O(X'|O~O_#QO(X'|O(Y'|O(Z#QO~Ov(OO~P%[Ox#SO!U#TO(b#TO(c(RO~O![(TO!Y'WX!Y'^X!]'WX!]'^X~P+}O!](VO!Y(hX~OP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!](VO!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO#z$WO#{$XO(aVO(r$YO(y#|O(z#}O~O!Y(hX~PHRO!Y([O~O!Y(uX!](uX!g(uX!k(uX(r(uX~O#`(uX#k#dX!^(uX~PJUO#`(]O!Y(wX!](wX~O!](^O!Y(vX~O!Y(aO~O#`$eO~PJUO!^(bO~P`OR#zO!Q#yO!S#{O!l#xO(aVOP!na[!naj!nar!na!]!na!p!na#R!na#n!na#o!na#p!na#q!na#r!na#s!na#t!na#u!na#v!na#x!na#z!na#{!na(r!na(y!na(z!na~Oa!na'z!na'w!na!Y!na!k!nav!na!_!na%i!na!g!na~PKlO!k(cO~O!g#vO#`(dO(r'pO!](tXa(tX'z(tX~O!k(tX~PNXO!S%hO!_%iO!|]O#i(iO#j(hO(T%gO~O!](jO!k(sX~O!k(lO~O!S%hO!_%iO#j(hO(T%gO~OP(gXR(gX[(gXj(gXr(gX!Q(gX!S(gX!](gX!l(gX!p(gX#R(gX#n(gX#o(gX#p(gX#q(gX#r(gX#s(gX#t(gX#u(gX#v(gX#x(gX#z(gX#{(gX(a(gX(r(gX(y(gX(z(gX~O!g#vO!k(gX~P! uOR(nO!Q(mO!l#xO#S$dO!|!{a!S!{a~O!x!{a%h!{a!_!{a#i!{a#j!{a(T!{a~P!#vO!x(rO~OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_XO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(T!dO(VTO(YUO(aVO(o[O~Oh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O<sO!S${O!_$|O!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(T(vO(VTO(YUO(a$uO(y$}O(z%PO~O#k(xO~O![(zO!k(kP~P%[O(e(|O(o[O~O!S)OO!l#xO(e(|O(o[O~OP<UOQ<UOSfOd>ROe!iOpkOr<UOskOtkOzkO|<UO!O<UO!SWO!WkO!XkO!_!eO!i<XO!lZO!o<UO!p<UO!q<UO!s<YO!u<]O!x!hO$W!kO$n>PO(T)]O(VTO(YUO(aVO(o[O~O!]$_Oa$qa'z$qa'w$qa!k$qa!Y$qa!_$qa%i$qa!g$qa~Ol)dO~P!&zOh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O%]O!S${O!_$|O!i%bO!l$xO#j%cO$W%`O$t%^O$v%_O$y%aO(T(vO(VTO(YUO(a$uO(y$}O(z%PO~Og(pP~P!,TO!Q)iO!g)hO!_$^X$Z$^X$]$^X$_$^X$f$^X~O!g)hO!_({X$Z({X$]({X$_({X$f({X~O!Q)iO~P!.^O!Q)iO!_({X$Z({X$]({X$_({X$f({X~O!_)kO$Z)oO$])jO$_)jO$f)pO~O![)sO~P!)[O$]$hO$_$gO$f)wO~On$zX!Q$zX#S$zX'y$zX(y$zX(z$zX~OgmXg$zXnmX!]mX#`mX~P!0SOx)yO(b)zO(c)|O~On*VO!Q*OO'y*PO(y$}O(z%PO~Og)}O~P!1WOg*WO~Oh%VOr%XOs$tOt$tOz%YO|%ZO!O<sO!S*YO!_*ZO!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(VTO(YUO(a$uO(y$}O(z%PO~Op*`O![*^O(T*XO!k)OP~P!1uO#k*aO~O!l*bO~Oh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O<sO!S${O!_$|O!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(T*dO(VTO(YUO(a$uO(y$}O(z%PO~O![*gO!Y)PP~P!3tOr*sOs!nO!S*iO!b*qO!c*kO!d*kO!l*bO#[*rO%`*mO(U!lO(VTO(YUO(e!mO~O!^*pO~P!5iO#S$dOn(`X!Q(`X'y(`X(y(`X(z(`X!](`X#`(`X~Og(`X$O(`X~P!6kOn*xO#`*wOg(_X!](_X~O!]*yOg(^X~Oj%dOk%dOl%dO(T&ZOg(^P~Os*|O~Og)}O(T&ZO~O!l+SO~O(T(vO~Op+WO!S%hO![#iO!_%iO!|]O#i#lO#j#iO(T%gO!k(sP~O!g#vO#k+XO~O!S%hO![+ZO!](^O!_%iO(T%gO!Y(vP~Os'[O!S+]O![+[O(VTO(YUO(e(|O~O!^(xP~P!9|O!]+^Oa)TX'z)TX~OP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO#z$WO#{$XO(aVO(r$YO(y#|O(z#}O~Oa!ja!]!ja'z!ja'w!ja!Y!ja!k!jav!ja!_!ja%i!ja!g!ja~P!:tOR#zO!Q#yO!S#{O!l#xO(aVOP!ra[!raj!rar!ra!]!ra!p!ra#R!ra#n!ra#o!ra#p!ra#q!ra#r!ra#s!ra#t!ra#u!ra#v!ra#x!ra#z!ra#{!ra(r!ra(y!ra(z!ra~Oa!ra'z!ra'w!ra!Y!ra!k!rav!ra!_!ra%i!ra!g!ra~P!=[OR#zO!Q#yO!S#{O!l#xO(aVOP!ta[!taj!tar!ta!]!ta!p!ta#R!ta#n!ta#o!ta#p!ta#q!ta#r!ta#s!ta#t!ta#u!ta#v!ta#x!ta#z!ta#{!ta(r!ta(y!ta(z!ta~Oa!ta'z!ta'w!ta!Y!ta!k!tav!ta!_!ta%i!ta!g!ta~P!?rOh%VOn+gO!_'`O%i+fO~O!g+iOa(]X!_(]X'z(]X!](]X~Oa%nO!_XO'z%nO~Oh%VO!l%eO~Oh%VO!l%eO(T%gO~O!g#vO#k(xO~Ob+tO%j+uO(T+qO(VTO(YUO!^)XP~O!]+vO`)WX~O[+zO~O`+{O~O!_&PO(T%gO(U!lO`)WP~O%j,OO~P;SOh%VO#`,SO~Oh%VOn,VO!_$|O~O!_,XO~O!Q,ZO!_XO~O%n%vO~O!x,`O~Oe,eO~Ob,fO(T#nO(VTO(YUO!^)VP~Oe%}O~O%j!QO(T&ZO~P=gO[,kO`,jO~OPYOQYOSfOdzOeyOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!iuO!lZO!oYO!pYO!qYO!svO!xxO!|]O$niO%h}O(VTO(YUO(aVO(o[O~O!_!eO!u!gO$W!kO(T!dO~P!FyO`,jOa%nO'z%nO~OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!x!hO$W!kO$niO(T!dO(VTO(YUO(aVO(o[O~Oa,pOl!OO!uwO%l!OO%m!OO%n!OO~P!IcO!l&oO~O&^,vO~O!_,xO~O&o,zO&q,{OP&laQ&laS&laY&laa&lad&lae&lal&lap&lar&las&lat&laz&la|&la!O&la!S&la!W&la!X&la!_&la!i&la!l&la!o&la!p&la!q&la!s&la!u&la!x&la!|&la$W&la$n&la%h&la%j&la%l&la%m&la%n&la%q&la%s&la%v&la%w&la%y&la&W&la&^&la&`&la&b&la&d&la&g&la&m&la&s&la&u&la&w&la&y&la&{&la'w&la(T&la(V&la(Y&la(a&la(o&la!^&la&e&lab&la&j&la~O(T-QO~Oh!eX!]!RX!^!RX!g!RX!g!eX!l!eX#`!RX~O!]!eX!^!eX~P#!iO!g-VO#`-UOh(jX!]#hX!^#hX!g(jX!l(jX~O!](jX!^(jX~P##[Oh%VO!g-XO!l%eO!]!aX!^!aX~Os!nO!S!oO(VTO(YUO(e!mO~OP<UOQ<UOSfOd>ROe!iOpkOr<UOskOtkOzkO|<UO!O<UO!SWO!WkO!XkO!_!eO!i<XO!lZO!o<UO!p<UO!q<UO!s<YO!u<]O!x!hO$W!kO$n>PO(VTO(YUO(aVO(o[O~O(T=QO~P#$qO!]-]O!^(iX~O!^-_O~O!g-VO#`-UO!]#hX!^#hX~O!]-`O!^(xX~O!^-bO~O!c-cO!d-cO(U!lO~P#$`O!^-fO~P'_On-iO!_'`O~O!Y-nO~Os!{a!b!{a!c!{a!d!{a#T!{a#U!{a#V!{a#W!{a#X!{a#[!{a#]!{a(U!{a(V!{a(Y!{a(e!{a(o!{a~P!#vO!p-sO#`-qO~PChO!c-uO!d-uO(U!lO~PDWOa%nO#`-qO'z%nO~Oa%nO!g#vO#`-qO'z%nO~Oa%nO!g#vO!p-sO#`-qO'z%nO(r'pO~O(P'xO(Q'xO(R-zO~Ov-{O~O!Y'Wa!]'Wa~P!:tO![.PO!Y'WX!]'WX~P%[O!](VO!Y(ha~O!Y(ha~PHRO!](^O!Y(va~O!S%hO![.TO!_%iO(T%gO!Y'^X!]'^X~O#`.VO!](ta!k(taa(ta'z(ta~O!g#vO~P#,wO!](jO!k(sa~O!S%hO!_%iO#j.ZO(T%gO~Op.`O!S%hO![.]O!_%iO!|]O#i._O#j.]O(T%gO!]'aX!k'aX~OR.dO!l#xO~Oh%VOn.gO!_'`O%i.fO~Oa#ci!]#ci'z#ci'w#ci!Y#ci!k#civ#ci!_#ci%i#ci!g#ci~P!:tOn>]O!Q*OO'y*PO(y$}O(z%PO~O#k#_aa#_a#`#_a'z#_a!]#_a!k#_a!_#_a!Y#_a~P#/sO#k(`XP(`XR(`X[(`Xa(`Xj(`Xr(`X!S(`X!l(`X!p(`X#R(`X#n(`X#o(`X#p(`X#q(`X#r(`X#s(`X#t(`X#u(`X#v(`X#x(`X#z(`X#{(`X'z(`X(a(`X(r(`X!k(`X!Y(`X'w(`Xv(`X!_(`X%i(`X!g(`X~P!6kO!].tO!k(kX~P!:tO!k.wO~O!Y.yO~OP$[OR#zO!Q#yO!S#{O!l#xO!p$[O(aVO[#mia#mij#mir#mi!]#mi#R#mi#o#mi#p#mi#q#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi'z#mi(r#mi(y#mi(z#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#n#mi~P#3cO#n$OO~P#3cOP$[OR#zOr$aO!Q#yO!S#{O!l#xO!p$[O#n$OO#o$PO#p$PO#q$PO(aVO[#mia#mij#mi!]#mi#R#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi'z#mi(r#mi(y#mi(z#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#r#mi~P#6QO#r$QO~P#6QOP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO(aVOa#mi!]#mi#x#mi#z#mi#{#mi'z#mi(r#mi(y#mi(z#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#v#mi~P#8oOP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO(aVO(z#}Oa#mi!]#mi#z#mi#{#mi'z#mi(r#mi(y#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#x$UO~P#;VO#x#mi~P#;VO#v$SO~P#8oOP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO(aVO(y#|O(z#}Oa#mi!]#mi#{#mi'z#mi(r#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#z#mi~P#={O#z$WO~P#={OP]XR]X[]Xj]Xr]X!Q]X!S]X!l]X!p]X#R]X#S]X#`]X#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X(a]X(r]X(y]X(z]X!]]X!^]X~O$O]X~P#@jOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO#v<cO#x<eO#z<gO#{<hO(aVO(r$YO(y#|O(z#}O~O$O.{O~P#BwO#S$dO#`<nO$Q<nO$O(gX!^(gX~P! uOa'da!]'da'z'da'w'da!k'da!Y'dav'da!_'da%i'da!g'da~P!:tO[#mia#mij#mir#mi!]#mi#R#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi'z#mi(r#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~OP$[OR#zO!Q#yO!S#{O!l#xO!p$[O#n$OO#o$PO#p$PO#q$PO(aVO(y#mi(z#mi~P#EyOn>]O!Q*OO'y*PO(y$}O(z%POP#miR#mi!S#mi!l#mi!p#mi#n#mi#o#mi#p#mi#q#mi(a#mi~P#EyO!]/POg(pX~P!1WOg/RO~Oa$Pi!]$Pi'z$Pi'w$Pi!Y$Pi!k$Piv$Pi!_$Pi%i$Pi!g$Pi~P!:tO$]/SO$_/SO~O$]/TO$_/TO~O!g)hO#`/UO!_$cX$Z$cX$]$cX$_$cX$f$cX~O![/VO~O!_)kO$Z/XO$])jO$_)jO$f/YO~O!]<iO!^(fX~P#BwO!^/ZO~O!g)hO$f({X~O$f/]O~Ov/^O~P!&zOx)yO(b)zO(c/aO~O!S/dO~O(y$}On%aa!Q%aa'y%aa(z%aa!]%aa#`%aa~Og%aa$O%aa~P#L{O(z%POn%ca!Q%ca'y%ca(y%ca!]%ca#`%ca~Og%ca$O%ca~P#MnO!]fX!gfX!kfX!k$zX(rfX~P!0SOp%WO![/mO!](^O(T/lO!Y(vP!Y)PP~P!1uOr*sO!b*qO!c*kO!d*kO!l*bO#[*rO%`*mO(U!lO(VTO(YUO~Os<}O!S/nO![+[O!^*pO(e<|O!^(xP~P$ [O!k/oO~P#/sO!]/pO!g#vO(r'pO!k)OX~O!k/uO~OnoX!QoX'yoX(yoX(zoX~O!g#vO!koX~P$#OOp/wO!S%hO![*^O!_%iO(T%gO!k)OP~O#k/xO~O!Y$zX!]$zX!g%RX~P!0SO!]/yO!Y)PX~P#/sO!g/{O~O!Y/}O~OpkO(T0OO~P.iOh%VOr0TO!g#vO!l%eO(r'pO~O!g+iO~Oa%nO!]0XO'z%nO~O!^0ZO~P!5iO!c0[O!d0[O(U!lO~P#$`Os!nO!S0]O(VTO(YUO(e!mO~O#[0_O~Og%aa!]%aa#`%aa$O%aa~P!1WOg%ca!]%ca#`%ca$O%ca~P!1WOj%dOk%dOl%dO(T&ZOg'mX!]'mX~O!]*yOg(^a~Og0hO~On0jO#`0iOg(_a!](_a~OR0kO!Q0kO!S0lO#S$dOn}a'y}a(y}a(z}a!]}a#`}a~Og}a$O}a~P$(cO!Q*OO'y*POn$sa(y$sa(z$sa!]$sa#`$sa~Og$sa$O$sa~P$)_O!Q*OO'y*POn$ua(y$ua(z$ua!]$ua#`$ua~Og$ua$O$ua~P$*QO#k0oO~Og%Ta!]%Ta#`%Ta$O%Ta~P!1WO!g#vO~O#k0rO~O!]+^Oa)Ta'z)Ta~OR#zO!Q#yO!S#{O!l#xO(aVOP!ri[!rij!rir!ri!]!ri!p!ri#R!ri#n!ri#o!ri#p!ri#q!ri#r!ri#s!ri#t!ri#u!ri#v!ri#x!ri#z!ri#{!ri(r!ri(y!ri(z!ri~Oa!ri'z!ri'w!ri!Y!ri!k!riv!ri!_!ri%i!ri!g!ri~P$+oOh%VOr%XOs$tOt$tOz%YO|%ZO!O<sO!S${O!_$|O!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(VTO(YUO(a$uO(y$}O(z%PO~Op0{O%]0|O(T0zO~P$.VO!g+iOa(]a!_(]a'z(]a!](]a~O#k1SO~O[]X!]fX!^fX~O!]1TO!^)XX~O!^1VO~O[1WO~Ob1YO(T+qO(VTO(YUO~O!_&PO(T%gO`'uX!]'uX~O!]+vO`)Wa~O!k1]O~P!:tO[1`O~O`1aO~O#`1fO~On1iO!_$|O~O(e(|O!^)UP~Oh%VOn1rO!_1oO%i1qO~O[1|O!]1zO!^)VX~O!^1}O~O`2POa%nO'z%nO~O(T#nO(VTO(YUO~O#S$dO#`$eO$Q$eOP(gXR(gX[(gXr(gX!Q(gX!S(gX!](gX!l(gX!p(gX#R(gX#n(gX#o(gX#p(gX#q(gX#r(gX#s(gX#t(gX#u(gX#v(gX#x(gX#z(gX#{(gX(a(gX(r(gX(y(gX(z(gX~Oj2SO&[2TOa(gX~P$3pOj2SO#`$eO&[2TO~Oa2VO~P%[Oa2XO~O&e2[OP&ciQ&ciS&ciY&cia&cid&cie&cil&cip&cir&cis&cit&ciz&ci|&ci!O&ci!S&ci!W&ci!X&ci!_&ci!i&ci!l&ci!o&ci!p&ci!q&ci!s&ci!u&ci!x&ci!|&ci$W&ci$n&ci%h&ci%j&ci%l&ci%m&ci%n&ci%q&ci%s&ci%v&ci%w&ci%y&ci&W&ci&^&ci&`&ci&b&ci&d&ci&g&ci&m&ci&s&ci&u&ci&w&ci&y&ci&{&ci'w&ci(T&ci(V&ci(Y&ci(a&ci(o&ci!^&cib&ci&j&ci~Ob2bO!^2`O&j2aO~P`O!_XO!l2dO~O&q,{OP&liQ&liS&liY&lia&lid&lie&lil&lip&lir&lis&lit&liz&li|&li!O&li!S&li!W&li!X&li!_&li!i&li!l&li!o&li!p&li!q&li!s&li!u&li!x&li!|&li$W&li$n&li%h&li%j&li%l&li%m&li%n&li%q&li%s&li%v&li%w&li%y&li&W&li&^&li&`&li&b&li&d&li&g&li&m&li&s&li&u&li&w&li&y&li&{&li'w&li(T&li(V&li(Y&li(a&li(o&li!^&li&e&lib&li&j&li~O!Y2jO~O!]!aa!^!aa~P#BwOs!nO!S!oO![2pO(e!mO!]'XX!^'XX~P@nO!]-]O!^(ia~O!]'_X!^'_X~P!9|O!]-`O!^(xa~O!^2wO~P'_Oa%nO#`3QO'z%nO~Oa%nO!g#vO#`3QO'z%nO~Oa%nO!g#vO!p3UO#`3QO'z%nO(r'pO~Oa%nO'z%nO~P!:tO!]$_Ov$qa~O!Y'Wi!]'Wi~P!:tO!](VO!Y(hi~O!](^O!Y(vi~O!Y(wi!](wi~P!:tO!](ti!k(tia(ti'z(ti~P!:tO#`3WO!](ti!k(tia(ti'z(ti~O!](jO!k(si~O!S%hO!_%iO!|]O#i3]O#j3[O(T%gO~O!S%hO!_%iO#j3[O(T%gO~On3dO!_'`O%i3cO~Oh%VOn3dO!_'`O%i3cO~O#k%aaP%aaR%aa[%aaa%aaj%aar%aa!S%aa!l%aa!p%aa#R%aa#n%aa#o%aa#p%aa#q%aa#r%aa#s%aa#t%aa#u%aa#v%aa#x%aa#z%aa#{%aa'z%aa(a%aa(r%aa!k%aa!Y%aa'w%aav%aa!_%aa%i%aa!g%aa~P#L{O#k%caP%caR%ca[%caa%caj%car%ca!S%ca!l%ca!p%ca#R%ca#n%ca#o%ca#p%ca#q%ca#r%ca#s%ca#t%ca#u%ca#v%ca#x%ca#z%ca#{%ca'z%ca(a%ca(r%ca!k%ca!Y%ca'w%cav%ca!_%ca%i%ca!g%ca~P#MnO#k%aaP%aaR%aa[%aaa%aaj%aar%aa!S%aa!]%aa!l%aa!p%aa#R%aa#n%aa#o%aa#p%aa#q%aa#r%aa#s%aa#t%aa#u%aa#v%aa#x%aa#z%aa#{%aa'z%aa(a%aa(r%aa!k%aa!Y%aa'w%aa#`%aav%aa!_%aa%i%aa!g%aa~P#/sO#k%caP%caR%ca[%caa%caj%car%ca!S%ca!]%ca!l%ca!p%ca#R%ca#n%ca#o%ca#p%ca#q%ca#r%ca#s%ca#t%ca#u%ca#v%ca#x%ca#z%ca#{%ca'z%ca(a%ca(r%ca!k%ca!Y%ca'w%ca#`%cav%ca!_%ca%i%ca!g%ca~P#/sO#k}aP}a[}aa}aj}ar}a!l}a!p}a#R}a#n}a#o}a#p}a#q}a#r}a#s}a#t}a#u}a#v}a#x}a#z}a#{}a'z}a(a}a(r}a!k}a!Y}a'w}av}a!_}a%i}a!g}a~P$(cO#k$saP$saR$sa[$saa$saj$sar$sa!S$sa!l$sa!p$sa#R$sa#n$sa#o$sa#p$sa#q$sa#r$sa#s$sa#t$sa#u$sa#v$sa#x$sa#z$sa#{$sa'z$sa(a$sa(r$sa!k$sa!Y$sa'w$sav$sa!_$sa%i$sa!g$sa~P$)_O#k$uaP$uaR$ua[$uaa$uaj$uar$ua!S$ua!l$ua!p$ua#R$ua#n$ua#o$ua#p$ua#q$ua#r$ua#s$ua#t$ua#u$ua#v$ua#x$ua#z$ua#{$ua'z$ua(a$ua(r$ua!k$ua!Y$ua'w$uav$ua!_$ua%i$ua!g$ua~P$*QO#k%TaP%TaR%Ta[%Taa%Taj%Tar%Ta!S%Ta!]%Ta!l%Ta!p%Ta#R%Ta#n%Ta#o%Ta#p%Ta#q%Ta#r%Ta#s%Ta#t%Ta#u%Ta#v%Ta#x%Ta#z%Ta#{%Ta'z%Ta(a%Ta(r%Ta!k%Ta!Y%Ta'w%Ta#`%Tav%Ta!_%Ta%i%Ta!g%Ta~P#/sOa#cq!]#cq'z#cq'w#cq!Y#cq!k#cqv#cq!_#cq%i#cq!g#cq~P!:tO![3lO!]'YX!k'YX~P%[O!].tO!k(ka~O!].tO!k(ka~P!:tO!Y3oO~O$O!na!^!na~PKlO$O!ja!]!ja!^!ja~P#BwO$O!ra!^!ra~P!=[O$O!ta!^!ta~P!?rOg']X!]']X~P!,TO!]/POg(pa~OSfO!_4TO$d4UO~O!^4YO~Ov4ZO~P#/sOa$mq!]$mq'z$mq'w$mq!Y$mq!k$mqv$mq!_$mq%i$mq!g$mq~P!:tO!Y4]O~P!&zO!S4^O~O!Q*OO'y*PO(z%POn'ia(y'ia!]'ia#`'ia~Og'ia$O'ia~P%-fO!Q*OO'y*POn'ka(y'ka(z'ka!]'ka#`'ka~Og'ka$O'ka~P%.XO(r$YO~P#/sO!YfX!Y$zX!]fX!]$zX!g%RX#`fX~P!0SOp%WO(T=WO~P!1uOp4bO!S%hO![4aO!_%iO(T%gO!]'eX!k'eX~O!]/pO!k)Oa~O!]/pO!g#vO!k)Oa~O!]/pO!g#vO(r'pO!k)Oa~Og$|i!]$|i#`$|i$O$|i~P!1WO![4jO!Y'gX!]'gX~P!3tO!]/yO!Y)Pa~O!]/yO!Y)Pa~P#/sOP]XR]X[]Xj]Xr]X!Q]X!S]X!Y]X!]]X!l]X!p]X#R]X#S]X#`]X#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X(a]X(r]X(y]X(z]X~Oj%YX!g%YX~P%2OOj4oO!g#vO~Oh%VO!g#vO!l%eO~Oh%VOr4tO!l%eO(r'pO~Or4yO!g#vO(r'pO~Os!nO!S4zO(VTO(YUO(e!mO~O(y$}On%ai!Q%ai'y%ai(z%ai!]%ai#`%ai~Og%ai$O%ai~P%5oO(z%POn%ci!Q%ci'y%ci(y%ci!]%ci#`%ci~Og%ci$O%ci~P%6bOg(_i!](_i~P!1WO#`5QOg(_i!](_i~P!1WO!k5VO~Oa$oq!]$oq'z$oq'w$oq!Y$oq!k$oqv$oq!_$oq%i$oq!g$oq~P!:tO!Y5ZO~O!]5[O!_)QX~P#/sOa$zX!_$zX%^]X'z$zX!]$zX~P!0SO%^5_OaoX!_oX'zoX!]oX~P$#OOp5`O(T#nO~O%^5_O~Ob5fO%j5gO(T+qO(VTO(YUO!]'tX!^'tX~O!]1TO!^)Xa~O[5kO~O`5lO~O[5pO~Oa%nO'z%nO~P#/sO!]5uO#`5wO!^)UX~O!^5xO~Or6OOs!nO!S*iO!b!yO!c!vO!d!vO!|<VO#T!pO#U!pO#V!pO#W!pO#X!pO#[5}O#]!zO(U!lO(VTO(YUO(e!mO(o!sO~O!^5|O~P%;eOn6TO!_1oO%i6SO~Oh%VOn6TO!_1oO%i6SO~Ob6[O(T#nO(VTO(YUO!]'sX!^'sX~O!]1zO!^)Va~O(VTO(YUO(e6^O~O`6bO~Oj6eO&[6fO~PNXO!k6gO~P%[Oa6iO~Oa6iO~P%[Ob2bO!^6nO&j2aO~P`O!g6pO~O!g6rOh(ji!](ji!^(ji!g(ji!l(jir(ji(r(ji~O!]#hi!^#hi~P#BwO#`6sO!]#hi!^#hi~O!]!ai!^!ai~P#BwOa%nO#`6|O'z%nO~Oa%nO!g#vO#`6|O'z%nO~O!](tq!k(tqa(tq'z(tq~P!:tO!](jO!k(sq~O!S%hO!_%iO#j7TO(T%gO~O!_'`O%i7WO~On7[O!_'`O%i7WO~O#k'iaP'iaR'ia['iaa'iaj'iar'ia!S'ia!l'ia!p'ia#R'ia#n'ia#o'ia#p'ia#q'ia#r'ia#s'ia#t'ia#u'ia#v'ia#x'ia#z'ia#{'ia'z'ia(a'ia(r'ia!k'ia!Y'ia'w'iav'ia!_'ia%i'ia!g'ia~P%-fO#k'kaP'kaR'ka['kaa'kaj'kar'ka!S'ka!l'ka!p'ka#R'ka#n'ka#o'ka#p'ka#q'ka#r'ka#s'ka#t'ka#u'ka#v'ka#x'ka#z'ka#{'ka'z'ka(a'ka(r'ka!k'ka!Y'ka'w'kav'ka!_'ka%i'ka!g'ka~P%.XO#k$|iP$|iR$|i[$|ia$|ij$|ir$|i!S$|i!]$|i!l$|i!p$|i#R$|i#n$|i#o$|i#p$|i#q$|i#r$|i#s$|i#t$|i#u$|i#v$|i#x$|i#z$|i#{$|i'z$|i(a$|i(r$|i!k$|i!Y$|i'w$|i#`$|iv$|i!_$|i%i$|i!g$|i~P#/sO#k%aiP%aiR%ai[%aia%aij%air%ai!S%ai!l%ai!p%ai#R%ai#n%ai#o%ai#p%ai#q%ai#r%ai#s%ai#t%ai#u%ai#v%ai#x%ai#z%ai#{%ai'z%ai(a%ai(r%ai!k%ai!Y%ai'w%aiv%ai!_%ai%i%ai!g%ai~P%5oO#k%ciP%ciR%ci[%cia%cij%cir%ci!S%ci!l%ci!p%ci#R%ci#n%ci#o%ci#p%ci#q%ci#r%ci#s%ci#t%ci#u%ci#v%ci#x%ci#z%ci#{%ci'z%ci(a%ci(r%ci!k%ci!Y%ci'w%civ%ci!_%ci%i%ci!g%ci~P%6bO!]'Ya!k'Ya~P!:tO!].tO!k(ki~O$O#ci!]#ci!^#ci~P#BwOP$[OR#zO!Q#yO!S#{O!l#xO!p$[O(aVO[#mij#mir#mi#R#mi#o#mi#p#mi#q#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi$O#mi(r#mi(y#mi(z#mi!]#mi!^#mi~O#n#mi~P%NdO#n<_O~P%NdOP$[OR#zOr<kO!Q#yO!S#{O!l#xO!p$[O#n<_O#o<`O#p<`O#q<`O(aVO[#mij#mi#R#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi$O#mi(r#mi(y#mi(z#mi!]#mi!^#mi~O#r#mi~P&!lO#r<aO~P&!lOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO(aVO#x#mi#z#mi#{#mi$O#mi(r#mi(y#mi(z#mi!]#mi!^#mi~O#v#mi~P&$tOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO#v<cO(aVO(z#}O#z#mi#{#mi$O#mi(r#mi(y#mi!]#mi!^#mi~O#x<eO~P&&uO#x#mi~P&&uO#v<cO~P&$tOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO#v<cO#x<eO(aVO(y#|O(z#}O#{#mi$O#mi(r#mi!]#mi!^#mi~O#z#mi~P&)UO#z<gO~P&)UOa#|y!]#|y'z#|y'w#|y!Y#|y!k#|yv#|y!_#|y%i#|y!g#|y~P!:tO[#mij#mir#mi#R#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi$O#mi(r#mi!]#mi!^#mi~OP$[OR#zO!Q#yO!S#{O!l#xO!p$[O#n<_O#o<`O#p<`O#q<`O(aVO(y#mi(z#mi~P&,QOn>^O!Q*OO'y*PO(y$}O(z%POP#miR#mi!S#mi!l#mi!p#mi#n#mi#o#mi#p#mi#q#mi(a#mi~P&,QO#S$dOP(`XR(`X[(`Xj(`Xn(`Xr(`X!Q(`X!S(`X!l(`X!p(`X#R(`X#n(`X#o(`X#p(`X#q(`X#r(`X#s(`X#t(`X#u(`X#v(`X#x(`X#z(`X#{(`X$O(`X'y(`X(a(`X(r(`X(y(`X(z(`X!](`X!^(`X~O$O$Pi!]$Pi!^$Pi~P#BwO$O!ri!^!ri~P$+oOg']a!]']a~P!1WO!^7nO~O!]'da!^'da~P#BwO!Y7oO~P#/sO!g#vO(r'pO!]'ea!k'ea~O!]/pO!k)Oi~O!]/pO!g#vO!k)Oi~Og$|q!]$|q#`$|q$O$|q~P!1WO!Y'ga!]'ga~P#/sO!g7vO~O!]/yO!Y)Pi~P#/sO!]/yO!Y)Pi~O!Y7yO~Oh%VOr8OO!l%eO(r'pO~Oj8QO!g#vO~Or8TO!g#vO(r'pO~O!Q*OO'y*PO(z%POn'ja(y'ja!]'ja#`'ja~Og'ja$O'ja~P&5RO!Q*OO'y*POn'la(y'la(z'la!]'la#`'la~Og'la$O'la~P&5tOg(_q!](_q~P!1WO#`8VOg(_q!](_q~P!1WO!Y8WO~Og%Oq!]%Oq#`%Oq$O%Oq~P!1WOa$oy!]$oy'z$oy'w$oy!Y$oy!k$oyv$oy!_$oy%i$oy!g$oy~P!:tO!g6rO~O!]5[O!_)Qa~O!_'`OP$TaR$Ta[$Taj$Tar$Ta!Q$Ta!S$Ta!]$Ta!l$Ta!p$Ta#R$Ta#n$Ta#o$Ta#p$Ta#q$Ta#r$Ta#s$Ta#t$Ta#u$Ta#v$Ta#x$Ta#z$Ta#{$Ta(a$Ta(r$Ta(y$Ta(z$Ta~O%i7WO~P&8fO%^8[Oa%[i!_%[i'z%[i!]%[i~Oa#cy!]#cy'z#cy'w#cy!Y#cy!k#cyv#cy!_#cy%i#cy!g#cy~P!:tO[8^O~Ob8`O(T+qO(VTO(YUO~O!]1TO!^)Xi~O`8dO~O(e(|O!]'pX!^'pX~O!]5uO!^)Ua~O!^8nO~P%;eO(o!sO~P$&YO#[8oO~O!_1oO~O!_1oO%i8qO~On8tO!_1oO%i8qO~O[8yO!]'sa!^'sa~O!]1zO!^)Vi~O!k8}O~O!k9OO~O!k9RO~O!k9RO~P%[Oa9TO~O!g9UO~O!k9VO~O!](wi!^(wi~P#BwOa%nO#`9_O'z%nO~O!](ty!k(tya(ty'z(ty~P!:tO!](jO!k(sy~O%i9bO~P&8fO!_'`O%i9bO~O#k$|qP$|qR$|q[$|qa$|qj$|qr$|q!S$|q!]$|q!l$|q!p$|q#R$|q#n$|q#o$|q#p$|q#q$|q#r$|q#s$|q#t$|q#u$|q#v$|q#x$|q#z$|q#{$|q'z$|q(a$|q(r$|q!k$|q!Y$|q'w$|q#`$|qv$|q!_$|q%i$|q!g$|q~P#/sO#k'jaP'jaR'ja['jaa'jaj'jar'ja!S'ja!l'ja!p'ja#R'ja#n'ja#o'ja#p'ja#q'ja#r'ja#s'ja#t'ja#u'ja#v'ja#x'ja#z'ja#{'ja'z'ja(a'ja(r'ja!k'ja!Y'ja'w'jav'ja!_'ja%i'ja!g'ja~P&5RO#k'laP'laR'la['laa'laj'lar'la!S'la!l'la!p'la#R'la#n'la#o'la#p'la#q'la#r'la#s'la#t'la#u'la#v'la#x'la#z'la#{'la'z'la(a'la(r'la!k'la!Y'la'w'lav'la!_'la%i'la!g'la~P&5tO#k%OqP%OqR%Oq[%Oqa%Oqj%Oqr%Oq!S%Oq!]%Oq!l%Oq!p%Oq#R%Oq#n%Oq#o%Oq#p%Oq#q%Oq#r%Oq#s%Oq#t%Oq#u%Oq#v%Oq#x%Oq#z%Oq#{%Oq'z%Oq(a%Oq(r%Oq!k%Oq!Y%Oq'w%Oq#`%Oqv%Oq!_%Oq%i%Oq!g%Oq~P#/sO!]'Yi!k'Yi~P!:tO$O#cq!]#cq!^#cq~P#BwO(y$}OP%aaR%aa[%aaj%aar%aa!S%aa!l%aa!p%aa#R%aa#n%aa#o%aa#p%aa#q%aa#r%aa#s%aa#t%aa#u%aa#v%aa#x%aa#z%aa#{%aa$O%aa(a%aa(r%aa!]%aa!^%aa~On%aa!Q%aa'y%aa(z%aa~P&IyO(z%POP%caR%ca[%caj%car%ca!S%ca!l%ca!p%ca#R%ca#n%ca#o%ca#p%ca#q%ca#r%ca#s%ca#t%ca#u%ca#v%ca#x%ca#z%ca#{%ca$O%ca(a%ca(r%ca!]%ca!^%ca~On%ca!Q%ca'y%ca(y%ca~P&LQOn>^O!Q*OO'y*PO(z%PO~P&IyOn>^O!Q*OO'y*PO(y$}O~P&LQOR0kO!Q0kO!S0lO#S$dOP}a[}aj}an}ar}a!l}a!p}a#R}a#n}a#o}a#p}a#q}a#r}a#s}a#t}a#u}a#v}a#x}a#z}a#{}a$O}a'y}a(a}a(r}a(y}a(z}a!]}a!^}a~O!Q*OO'y*POP$saR$sa[$saj$san$sar$sa!S$sa!l$sa!p$sa#R$sa#n$sa#o$sa#p$sa#q$sa#r$sa#s$sa#t$sa#u$sa#v$sa#x$sa#z$sa#{$sa$O$sa(a$sa(r$sa(y$sa(z$sa!]$sa!^$sa~O!Q*OO'y*POP$uaR$ua[$uaj$uan$uar$ua!S$ua!l$ua!p$ua#R$ua#n$ua#o$ua#p$ua#q$ua#r$ua#s$ua#t$ua#u$ua#v$ua#x$ua#z$ua#{$ua$O$ua(a$ua(r$ua(y$ua(z$ua!]$ua!^$ua~On>^O!Q*OO'y*PO(y$}O(z%PO~OP%TaR%Ta[%Taj%Tar%Ta!S%Ta!l%Ta!p%Ta#R%Ta#n%Ta#o%Ta#p%Ta#q%Ta#r%Ta#s%Ta#t%Ta#u%Ta#v%Ta#x%Ta#z%Ta#{%Ta$O%Ta(a%Ta(r%Ta!]%Ta!^%Ta~P''VO$O$mq!]$mq!^$mq~P#BwO$O$oq!]$oq!^$oq~P#BwO!^9oO~O$O9pO~P!1WO!g#vO!]'ei!k'ei~O!g#vO(r'pO!]'ei!k'ei~O!]/pO!k)Oq~O!Y'gi!]'gi~P#/sO!]/yO!Y)Pq~Or9wO!g#vO(r'pO~O[9yO!Y9xO~P#/sO!Y9xO~Oj:PO!g#vO~Og(_y!](_y~P!1WO!]'na!_'na~P#/sOa%[q!_%[q'z%[q!]%[q~P#/sO[:UO~O!]1TO!^)Xq~O`:YO~O#`:ZO!]'pa!^'pa~O!]5uO!^)Ui~P#BwO!S:]O~O!_1oO%i:`O~O(VTO(YUO(e:eO~O!]1zO!^)Vq~O!k:hO~O!k:iO~O!k:jO~O!k:jO~P%[O#`:mO!]#hy!^#hy~O!]#hy!^#hy~P#BwO%i:rO~P&8fO!_'`O%i:rO~O$O#|y!]#|y!^#|y~P#BwOP$|iR$|i[$|ij$|ir$|i!S$|i!l$|i!p$|i#R$|i#n$|i#o$|i#p$|i#q$|i#r$|i#s$|i#t$|i#u$|i#v$|i#x$|i#z$|i#{$|i$O$|i(a$|i(r$|i!]$|i!^$|i~P''VO!Q*OO'y*PO(z%POP'iaR'ia['iaj'ian'iar'ia!S'ia!l'ia!p'ia#R'ia#n'ia#o'ia#p'ia#q'ia#r'ia#s'ia#t'ia#u'ia#v'ia#x'ia#z'ia#{'ia$O'ia(a'ia(r'ia(y'ia!]'ia!^'ia~O!Q*OO'y*POP'kaR'ka['kaj'kan'kar'ka!S'ka!l'ka!p'ka#R'ka#n'ka#o'ka#p'ka#q'ka#r'ka#s'ka#t'ka#u'ka#v'ka#x'ka#z'ka#{'ka$O'ka(a'ka(r'ka(y'ka(z'ka!]'ka!^'ka~O(y$}OP%aiR%ai[%aij%ain%air%ai!Q%ai!S%ai!l%ai!p%ai#R%ai#n%ai#o%ai#p%ai#q%ai#r%ai#s%ai#t%ai#u%ai#v%ai#x%ai#z%ai#{%ai$O%ai'y%ai(a%ai(r%ai(z%ai!]%ai!^%ai~O(z%POP%ciR%ci[%cij%cin%cir%ci!Q%ci!S%ci!l%ci!p%ci#R%ci#n%ci#o%ci#p%ci#q%ci#r%ci#s%ci#t%ci#u%ci#v%ci#x%ci#z%ci#{%ci$O%ci'y%ci(a%ci(r%ci(y%ci!]%ci!^%ci~O$O$oy!]$oy!^$oy~P#BwO$O#cy!]#cy!^#cy~P#BwO!g#vO!]'eq!k'eq~O!]/pO!k)Oy~O!Y'gq!]'gq~P#/sOr:|O!g#vO(r'pO~O[;QO!Y;PO~P#/sO!Y;PO~Og(_!R!](_!R~P!1WOa%[y!_%[y'z%[y!]%[y~P#/sO!]1TO!^)Xy~O!]5uO!^)Uq~O(T;XO~O!_1oO%i;[O~O!k;_O~O%i;dO~P&8fOP$|qR$|q[$|qj$|qr$|q!S$|q!l$|q!p$|q#R$|q#n$|q#o$|q#p$|q#q$|q#r$|q#s$|q#t$|q#u$|q#v$|q#x$|q#z$|q#{$|q$O$|q(a$|q(r$|q!]$|q!^$|q~P''VO!Q*OO'y*PO(z%POP'jaR'ja['jaj'jan'jar'ja!S'ja!l'ja!p'ja#R'ja#n'ja#o'ja#p'ja#q'ja#r'ja#s'ja#t'ja#u'ja#v'ja#x'ja#z'ja#{'ja$O'ja(a'ja(r'ja(y'ja!]'ja!^'ja~O!Q*OO'y*POP'laR'la['laj'lan'lar'la!S'la!l'la!p'la#R'la#n'la#o'la#p'la#q'la#r'la#s'la#t'la#u'la#v'la#x'la#z'la#{'la$O'la(a'la(r'la(y'la(z'la!]'la!^'la~OP%OqR%Oq[%Oqj%Oqr%Oq!S%Oq!l%Oq!p%Oq#R%Oq#n%Oq#o%Oq#p%Oq#q%Oq#r%Oq#s%Oq#t%Oq#u%Oq#v%Oq#x%Oq#z%Oq#{%Oq$O%Oq(a%Oq(r%Oq!]%Oq!^%Oq~P''VOg%e!Z!]%e!Z#`%e!Z$O%e!Z~P!1WO!Y;hO~P#/sOr;iO!g#vO(r'pO~O[;kO!Y;hO~P#/sO!]'pq!^'pq~P#BwO!]#h!Z!^#h!Z~P#BwO#k%e!ZP%e!ZR%e!Z[%e!Za%e!Zj%e!Zr%e!Z!S%e!Z!]%e!Z!l%e!Z!p%e!Z#R%e!Z#n%e!Z#o%e!Z#p%e!Z#q%e!Z#r%e!Z#s%e!Z#t%e!Z#u%e!Z#v%e!Z#x%e!Z#z%e!Z#{%e!Z'z%e!Z(a%e!Z(r%e!Z!k%e!Z!Y%e!Z'w%e!Z#`%e!Zv%e!Z!_%e!Z%i%e!Z!g%e!Z~P#/sOr;tO!g#vO(r'pO~O!Y;uO~P#/sOr;|O!g#vO(r'pO~O!Y;}O~P#/sOP%e!ZR%e!Z[%e!Zj%e!Zr%e!Z!S%e!Z!l%e!Z!p%e!Z#R%e!Z#n%e!Z#o%e!Z#p%e!Z#q%e!Z#r%e!Z#s%e!Z#t%e!Z#u%e!Z#v%e!Z#x%e!Z#z%e!Z#{%e!Z$O%e!Z(a%e!Z(r%e!Z!]%e!Z!^%e!Z~P''VOr<QO!g#vO(r'pO~Ov(fX~P1qO!Q%rO~P!)[O(U!lO~P!)[O!YfX!]fX#`fX~P%2OOP]XR]X[]Xj]Xr]X!Q]X!S]X!]]X!]fX!l]X!p]X#R]X#S]X#`]X#`fX#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X(a]X(r]X(y]X(z]X~O!gfX!k]X!kfX(rfX~P'LTOP<UOQ<UOSfOd>ROe!iOpkOr<UOskOtkOzkO|<UO!O<UO!SWO!WkO!XkO!_XO!i<XO!lZO!o<UO!p<UO!q<UO!s<YO!u<]O!x!hO$W!kO$n>PO(T)]O(VTO(YUO(aVO(o[O~O!]<iO!^$qa~Oh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O<tO!S${O!_$|O!i>WO!l$xO#j<zO$W%`O$t<vO$v<xO$y%aO(T(vO(VTO(YUO(a$uO(y$}O(z%PO~Ol)dO~P(!yOr!eX(r!eX~P#!iOr(jX(r(jX~P##[O!^]X!^fX~P'LTO!YfX!Y$zX!]fX!]$zX#`fX~P!0SO#k<^O~O!g#vO#k<^O~O#`<nO~Oj<bO~O#`=OO!](wX!^(wX~O#`<nO!](uX!^(uX~O#k=PO~Og=RO~P!1WO#k=XO~O#k=YO~Og=RO(T&ZO~O!g#vO#k=ZO~O!g#vO#k=PO~O$O=[O~P#BwO#k=]O~O#k=^O~O#k=cO~O#k=dO~O#k=eO~O#k=fO~O$O=gO~P!1WO$O=hO~P!1WOl=sO~P7eOk#S#T#U#W#X#[#i#j#u$n$t$v$y%]%^%h%i%j%q%s%v%w%y%{~(OT#o!X'|(U#ps#n#qr!Q'}$]'}(T$_(e~",
        goto: "$9Y)]PPPPPP)^PP)aP)rP+W/]PPPP6mPP7TPP=QPPP@tPA^PA^PPPA^PCfPA^PA^PA^PCjPCoPD^PIWPPPI[PPPPI[L_PPPLeMVPI[PI[PP! eI[PPPI[PI[P!#lI[P!'S!(X!(bP!)U!)Y!)U!,gPPPPPPP!-W!(XPP!-h!/YP!2iI[I[!2n!5z!:h!:h!>gPPP!>oI[PPPPPPPPP!BOP!C]PPI[!DnPI[PI[I[I[I[I[PI[!FQP!I[P!LbP!Lf!Lp!Lt!LtP!IXP!Lx!LxP#!OP#!SI[PI[#!Y#%_CjA^PA^PA^A^P#&lA^A^#)OA^#+vA^#.SA^A^#.r#1W#1W#1]#1f#1W#1qPP#1WPA^#2ZA^#6YA^A^6mPPP#:_PPP#:x#:xP#:xP#;`#:xPP#;fP#;]P#;]#;y#;]#<e#<k#<n)aP#<q)aP#<z#<z#<zP)aP)aP)aP)aPP)aP#=Q#=TP#=T)aP#=XP#=[P)aP)aP)aP)aP)aP)a)aPP#=b#=h#=s#=y#>P#>V#>]#>k#>q#>{#?R#?]#?c#?s#?y#@k#@}#AT#AZ#Ai#BO#Cs#DR#DY#Et#FS#Gt#HS#HY#H`#Hf#Hp#Hv#H|#IW#Ij#IpPPPPPPPPPPP#IvPPPPPPP#Jk#Mx$ b$ i$ qPPP$']P$'f$*_$0x$0{$1O$1}$2Q$2X$2aP$2g$2jP$3W$3[$4S$5b$5g$5}PP$6S$6Y$6^$6a$6e$6i$7e$7|$8e$8i$8l$8o$8y$8|$9Q$9UR!|RoqOXst!Z#d%m&r&t&u&w,s,x2[2_Y!vQ'`-e1o5{Q%tvQ%|yQ&T|Q&j!VS'W!e-]Q'f!iS'l!r!yU*k$|*Z*oQ+o%}S+|&V&WQ,d&dQ-c'_Q-m'gQ-u'mQ0[*qQ1b,OQ1y,eR<{<Y%SdOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+],p,s,x-i-q.P.V.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3l4z6T6e6f6i6|8t9T9_S#q]<V!r)_$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SU+P%]<s<tQ+t&PQ,f&gQ,m&oQ0x+gQ0}+iQ1Y+uQ2R,kQ3`.gQ5`0|Q5f1TQ6[1zQ7Y3dQ8`5gR9e7['QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>S!S!nQ!r!v!y!z$|'W'_'`'l'm'n*k*o*q*r-]-c-e-u0[0_1o5{5}%[$ti#v$b$c$d$x${%O%Q%^%_%c)y*R*T*V*Y*a*g*w*x+f+i,S,V.f/P/d/m/x/y/{0`0b0i0j0o1f1i1q3c4^4_4j4o5Q5[5_6S7W7v8Q8V8[8q9b9p9y:P:`:r;Q;[;d;k<l<m<o<p<q<r<u<v<w<x<y<z=S=T=U=V=X=Y=]=^=_=`=a=b=c=d=g=h>P>X>Y>]>^Q&X|Q'U!eS'[%i-`Q+t&PQ,P&WQ,f&gQ0n+SQ1Y+uQ1_+{Q2Q,jQ2R,kQ5f1TQ5o1aQ6[1zQ6_1|Q6`2PQ8`5gQ8c5lQ8|6bQ:X8dQ:f8yQ;V:YR<}*ZrnOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_R,h&k&z^OPXYstuvwz!Z!`!g!j!o#S#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'b'r(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>R>S[#]WZ#W#Z'X(T!b%jm#h#i#l$x%e%h(^(h(i(j*Y*^*b+Z+[+^,o-V.T.Z.[.]._/m/p2d3[3]4a6r7TQ%wxQ%{yW&Q|&V&W,OQ&_!TQ'c!hQ'e!iQ(q#sS+n%|%}Q+r&PQ,_&bQ,c&dS-l'f'gQ.i(rQ1R+oQ1X+uQ1Z+vQ1^+zQ1t,`S1x,d,eQ2|-mQ5e1TQ5i1WQ5n1`Q6Z1yQ8_5gQ8b5kQ8f5pQ:T8^R;T:U!U$zi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y!^%yy!i!u%{%|%}'V'e'f'g'k'u*j+n+o-Y-l-m-t0R0U1R2u2|3T4r4s4v7}9{Q+h%wQ,T&[Q,W&]Q,b&dQ.h(qQ1s,_U1w,c,d,eQ3e.iQ6U1tS6Y1x1yQ8x6Z#f>T#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^o>U<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=hW%Ti%V*y>PS&[!Q&iQ&]!RQ&^!SU*}%[%d=sR,R&Y%]%Si#v$b$c$d$x${%O%Q%^%_%c)y*R*T*V*Y*a*g*w*x+f+i,S,V.f/P/d/m/x/y/{0`0b0i0j0o1f1i1q3c4^4_4j4o5Q5[5_6S7W7v8Q8V8[8q9b9p9y:P:`:r;Q;[;d;k<l<m<o<p<q<r<u<v<w<x<y<z=S=T=U=V=X=Y=]=^=_=`=a=b=c=d=g=h>P>X>Y>]>^T)z$u){V+P%]<s<tW'[!e%i*Z-`S(}#y#zQ+c%rQ+y&SS.b(m(nQ1j,XQ5T0kR8i5u'QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>S$i$^c#Y#e%q%s%u(S(Y(t(y)R)S)T)U)V)W)X)Y)Z)[)^)`)b)g)q+d+x-Z-x-}.S.U.s.v.z.|.}/O/b0p2k2n3O3V3k3p3q3r3s3t3u3v3w3x3y3z3{3|4P4Q4X5X5c6u6{7Q7a7b7k7l8k9X9]9g9m9n:o;W;`<W=vT#TV#U'RkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SQ'Y!eR2q-]!W!nQ!e!r!v!y!z$|'W'_'`'l'm'n*Z*k*o*q*r-]-c-e-u0[0_1o5{5}R1l,ZnqOXst!Z#d%m&r&t&u&w,s,x2[2_Q&y!^Q'v!xS(s#u<^Q+l%zQ,]&_Q,^&aQ-j'dQ-w'oS.r(x=PS0q+X=ZQ1P+mQ1n,[Q2c,zQ2e,{Q2m-WQ2z-kQ2}-oS5Y0r=eQ5a1QS5d1S=fQ6t2oQ6x2{Q6}3SQ8]5bQ9Y6vQ9Z6yQ9^7OR:l9V$d$]c#Y#e%s%u(S(Y(t(y)R)S)T)U)V)W)X)Y)Z)[)^)`)b)g)q+d+x-Z-x-}.S.U.s.v.z.}/O/b0p2k2n3O3V3k3p3q3r3s3t3u3v3w3x3y3z3{3|4P4Q4X5X5c6u6{7Q7a7b7k7l8k9X9]9g9m9n:o;W;`<W=vS(o#p'iQ)P#zS+b%q.|S.c(n(pR3^.d'QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SS#q]<VQ&t!XQ&u!YQ&w![Q&x!]R2Z,vQ'a!hQ+e%wQ-h'cS.e(q+hQ2x-gW3b.h.i0w0yQ6w2yW7U3_3a3e5^U9a7V7X7ZU:q9c9d9fS;b:p:sQ;p;cR;x;qU!wQ'`-eT5y1o5{!Q_OXZ`st!V!Z#d#h%e%m&i&k&r&t&u&w(j,s,x.[2[2_]!pQ!r'`-e1o5{T#q]<V%^{OPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_S(}#y#zS.b(m(n!s=l$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SU$fd)_,mS(p#p'iU*v%R(w4OU0m+O.n7gQ5^0xQ7V3`Q9d7YR:s9em!tQ!r!v!y!z'`'l'm'n-e-u1o5{5}Q't!uS(f#g2US-s'k'wQ/s*]Q0R*jQ3U-vQ4f/tQ4r0TQ4s0UQ4x0^Q7r4`S7}4t4vS8R4y4{Q9r7sQ9v7yQ9{8OQ:Q8TS:{9w9xS;g:|;PS;s;h;iS;{;t;uS<P;|;}R<S<QQ#wbQ's!uS(e#g2US(g#m+WQ+Y%fQ+j%xQ+p&OU-r'k't'wQ.W(fU/r*]*`/wQ0S*jQ0V*lQ1O+kQ1u,aS3R-s-vQ3Z.`S4e/s/tQ4n0PS4q0R0^Q4u0WQ6W1vQ7P3US7q4`4bQ7u4fU7|4r4x4{Q8P4wQ8v6XS9q7r7sQ9u7yQ9}8RQ:O8SQ:c8wQ:y9rS:z9v9xQ;S:QQ;^:dS;f:{;PS;r;g;hS;z;s;uS<O;{;}Q<R<PQ<T<SQ=o=jQ={=tR=|=uV!wQ'`-e%^aOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_S#wz!j!r=i$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SR=o>R%^bOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_Q%fj!^%xy!i!u%{%|%}'V'e'f'g'k'u*j+n+o-Y-l-m-t0R0U1R2u2|3T4r4s4v7}9{S&Oz!jQ+k%yQ,a&dW1v,b,c,d,eU6X1w1x1yS8w6Y6ZQ:d8x!r=j$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SQ=t>QR=u>R%QeOPXYstuvw!Z!`!g!o#S#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&r&t&u&w&{'T'b'r(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_Y#bWZ#W#Z(T!b%jm#h#i#l$x%e%h(^(h(i(j*Y*^*b+Z+[+^,o-V.T.Z.[.]._/m/p2d3[3]4a6r7TQ,n&o!p=k$Z$n)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SR=n'XU']!e%i*ZR2s-`%SdOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+],p,s,x-i-q.P.V.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3l4z6T6e6f6i6|8t9T9_!r)_$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SQ,m&oQ0x+gQ3`.gQ7Y3dR9e7[!b$Tc#Y%q(S(Y(t(y)Z)[)`)g+x-x-}.S.U.s.v/b0p3O3V3k3{5X5c6{7Q7a9]:o<W!P<d)^)q-Z.|2k2n3p3y3z4P4X6u7b7k7l8k9X9g9m9n;W;`=v!f$Vc#Y%q(S(Y(t(y)W)X)Z)[)`)g+x-x-}.S.U.s.v/b0p3O3V3k3{5X5c6{7Q7a9]:o<W!T<f)^)q-Z.|2k2n3p3v3w3y3z4P4X6u7b7k7l8k9X9g9m9n;W;`=v!^$Zc#Y%q(S(Y(t(y)`)g+x-x-}.S.U.s.v/b0p3O3V3k3{5X5c6{7Q7a9]:o<WQ4_/kz>S)^)q-Z.|2k2n3p4P4X6u7b7k7l8k9X9g9m9n;W;`=vQ>X>ZR>Y>['QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SS$oh$pR4U/U'XgOPWXYZhstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n$p%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/U/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>ST$kf$qQ$ifS)j$l)nR)v$qT$jf$qT)l$l)n'XhOPWXYZhstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n$p%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/U/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>ST$oh$pQ$rhR)u$p%^jOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_!s>Q$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>S#glOPXZst!Z!`!o#S#d#o#{$n%m&k&n&o&r&t&u&w&{'T'b)O)s*i+]+g,p,s,x-i.g/V/n0]0l1r2S2T2V2X2[2_2a3d4T4z6T6e6f6i7[8t9T!U%Ri$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y#f(w#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^Q+T%aQ/c*Oo4O<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=h!U$yi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>YQ*c$zU*l$|*Z*oQ+U%bQ0W*m#f=q#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^n=r<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=hQ=w>TQ=x>UQ=y>VR=z>W!U%Ri$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y#f(w#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^o4O<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=hnoOXst!Z#d%m&r&t&u&w,s,x2[2_S*f${*YQ-R'OQ-S'QR4i/y%[%Si#v$b$c$d$x${%O%Q%^%_%c)y*R*T*V*Y*a*g*w*x+f+i,S,V.f/P/d/m/x/y/{0`0b0i0j0o1f1i1q3c4^4_4j4o5Q5[5_6S7W7v8Q8V8[8q9b9p9y:P:`:r;Q;[;d;k<l<m<o<p<q<r<u<v<w<x<y<z=S=T=U=V=X=Y=]=^=_=`=a=b=c=d=g=h>P>X>Y>]>^Q,U&]Q1h,WQ5s1gR8h5tV*n$|*Z*oU*n$|*Z*oT5z1o5{S0P*i/nQ4w0]T8S4z:]Q+j%xQ0V*lQ1O+kQ1u,aQ6W1vQ8v6XQ:c8wR;^:d!U%Oi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Yx*R$v)e*S*u+V/v0d0e4R4g5R5S5W7p8U:R:x=p=}>OS0`*t0a#f<o#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^n<p<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=h!d=S(u)c*[*e.j.m.q/_/k/|0v1e3h4[4h4l5r7]7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[`=T3}7c7f7j9h:t:w;yS=_.l3iT=`7e9k!U%Qi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y|*T$v)e*U*t+V/g/v0d0e4R4g4|5R5S5W7p8U:R:x=p=}>OS0b*u0c#f<q#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^n<r<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=h!h=U(u)c*[*e.k.l.q/_/k/|0v1e3f3h4[4h4l5r7]7^7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[d=V3}7d7e7j9h9i:t:u:w;yS=a.m3jT=b7f9lrnOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_Q&f!UR,p&ornOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_R&f!UQ,Y&^R1d,RsnOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_Q1p,_S6R1s1tU8p6P6Q6US:_8r8sS;Y:^:aQ;m;ZR;w;nQ&m!VR,i&iR6_1|R:f8yW&Q|&V&W,OR1Z+vQ&r!WR,s&sR,y&xT2],x2_R,}&yQ,|&yR2f,}Q'y!{R-y'ySsOtQ#dXT%ps#dQ#OTR'{#OQ#RUR'}#RQ){$uR/`){Q#UVR(Q#UQ#XWU(W#X(X.QQ(X#YR.Q(YQ-^'YR2r-^Q.u(yS3m.u3nR3n.vQ-e'`R2v-eY!rQ'`-e1o5{R'j!rQ/Q)eR4S/QU#_W%h*YU(_#_(`.RQ(`#`R.R(ZQ-a']R2t-at`OXst!V!Z#d%m&i&k&r&t&u&w,s,x2[2_S#hZ%eU#r`#h.[R.[(jQ(k#jQ.X(gW.a(k.X3X7RQ3X.YR7R3YQ)n$lR/W)nQ$phR)t$pQ$`cU)a$`-|<jQ-|<WR<j)qQ/q*]W4c/q4d7t9sU4d/r/s/tS7t4e4fR9s7u$e*Q$v(u)c)e*[*e*t*u+Q+R+V.l.m.o.p.q/_/g/i/k/v/|0d0e0v1e3f3g3h3}4R4[4g4h4l4|5O5R5S5W5r7]7^7_7`7e7f7h7i7j7p7w7z8U8X8Z9h9i9j9t9|:R:S:t:u:v:w:x:};R;e;j;v;y=p=}>O>Z>[Q/z*eU4k/z4m7xQ4m/|R7x4lS*o$|*ZR0Y*ox*S$v)e*t*u+V/v0d0e4R4g5R5S5W7p8U:R:x=p=}>O!d.j(u)c*[*e.l.m.q/_/k/|0v1e3h4[4h4l5r7]7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[U/h*S.j7ca7c3}7e7f7j9h:t:w;yQ0a*tQ3i.lU4}0a3i9kR9k7e|*U$v)e*t*u+V/g/v0d0e4R4g4|5R5S5W7p8U:R:x=p=}>O!h.k(u)c*[*e.l.m.q/_/k/|0v1e3f3h4[4h4l5r7]7^7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[U/j*U.k7de7d3}7e7f7j9h9i:t:u:w;yQ0c*uQ3j.mU5P0c3j9lR9l7fQ*z%UR0g*zQ5]0vR8Y5]Q+_%kR0u+_Q5v1jS8j5v:[R:[8kQ,[&_R1m,[Q5{1oR8m5{Q1{,fS6]1{8zR8z6_Q1U+rW5h1U5j8a:VQ5j1XQ8a5iR:V8bQ+w&QR1[+wQ2_,xR6m2_YrOXst#dQ&v!ZQ+a%mQ,r&rQ,t&tQ,u&uQ,w&wQ2Y,sS2],x2_R6l2[Q%opQ&z!_Q&}!aQ'P!bQ'R!cQ'q!uQ+`%lQ+l%zQ,Q&XQ,h&mQ-P&|W-p'k's't'wQ-w'oQ0X*nQ1P+mQ1c,PS2O,i,lQ2g-OQ2h-RQ2i-SQ2}-oW3P-r-s-v-xQ5a1QQ5m1_Q5q1eQ6V1uQ6a2QQ6k2ZU6z3O3R3UQ6}3SQ8]5bQ8e5oQ8g5rQ8l5zQ8u6WQ8{6`S9[6{7PQ9^7OQ:W8cQ:b8vQ:g8|Q:n9]Q;U:XQ;]:cQ;a:oQ;l;VR;o;^Q%zyQ'd!iQ'o!uU+m%{%|%}Q-W'VU-k'e'f'gS-o'k'uQ0Q*jS1Q+n+oQ2o-YS2{-l-mQ3S-tS4p0R0UQ5b1RQ6v2uQ6y2|Q7O3TU7{4r4s4vQ9z7}R;O9{S$wi>PR*{%VU%Ui%V>PR0f*yQ$viS(u#v+iS)c$b$cQ)e$dQ*[$xS*e${*YQ*t%OQ*u%QQ+Q%^Q+R%_Q+V%cQ.l<oQ.m<qQ.o<uQ.p<wQ.q<yQ/_)yQ/g*RQ/i*TQ/k*VQ/v*aS/|*g/mQ0d*wQ0e*xl0v+f,V.f1i1q3c6S7W8q9b:`:r;[;dQ1e,SQ3f=SQ3g=UQ3h=XS3}<l<mQ4R/PS4[/d4^Q4g/xQ4h/yQ4l/{Q4|0`Q5O0bQ5R0iQ5S0jQ5W0oQ5r1fQ7]=]Q7^=_Q7_=aQ7`=cQ7e<pQ7f<rQ7h<vQ7i<xQ7j<zQ7p4_Q7w4jQ7z4oQ8U5QQ8X5[Q8Z5_Q9h=YQ9i=TQ9j=VQ9t7vQ9|8QQ:R8VQ:S8[Q:t=^Q:u=`Q:v=bQ:w=dQ:x9pQ:}9yQ;R:PQ;e=gQ;j;QQ;v;kQ;y=hQ=p>PQ=}>XQ>O>YQ>Z>]R>[>^Q+O%]Q.n<sR7g<tnpOXst!Z#d%m&r&t&u&w,s,x2[2_Q!fPS#fZ#oQ&|!`W'h!o*i0]4zQ(P#SQ)Q#{Q)r$nS,l&k&nQ,q&oQ-O&{S-T'T/nQ-g'bQ.x)OQ/[)sQ0s+]Q0y+gQ2W,pQ2y-iQ3a.gQ4W/VQ5U0lQ6Q1rQ6c2SQ6d2TQ6h2VQ6j2XQ6o2aQ7Z3dQ7m4TQ8s6TQ9P6eQ9Q6fQ9S6iQ9f7[Q:a8tR:k9T#[cOPXZst!Z!`!o#d#o#{%m&k&n&o&r&t&u&w&{'T'b)O*i+]+g,p,s,x-i.g/n0]0l1r2S2T2V2X2[2_2a3d4z6T6e6f6i7[8t9TQ#YWQ#eYQ%quQ%svS%uw!gS(S#W(VQ(Y#ZQ(t#uQ(y#xQ)R$OQ)S$PQ)T$QQ)U$RQ)V$SQ)W$TQ)X$UQ)Y$VQ)Z$WQ)[$XQ)^$ZQ)`$_Q)b$aQ)g$eW)q$n)s/V4TQ+d%tQ+x&RS-Z'X2pQ-x'rS-}(T.PQ.S(]Q.U(dQ.s(xQ.v(zQ.z<UQ.|<XQ.}<YQ/O<]Q/b)}Q0p+XQ2k-UQ2n-XQ3O-qQ3V.VQ3k.tQ3p<^Q3q<_Q3r<`Q3s<aQ3t<bQ3u<cQ3v<dQ3w<eQ3x<fQ3y<gQ3z<hQ3{.{Q3|<kQ4P<nQ4Q<{Q4X<iQ5X0rQ5c1SQ6u=OQ6{3QQ7Q3WQ7a3lQ7b=PQ7k=RQ7l=ZQ8k5wQ9X6sQ9]6|Q9g=[Q9m=eQ9n=fQ:o9_Q;W:ZQ;`:mQ<W#SR=v>SR#[WR'Z!el!tQ!r!v!y!z'`'l'm'n-e-u1o5{5}S'V!e-]U*j$|*Z*oS-Y'W'_S0U*k*qQ0^*rQ2u-cQ4v0[R4{0_R({#xQ!fQT-d'`-e]!qQ!r'`-e1o5{Q#p]R'i<VR)f$dY!uQ'`-e1o5{Q'k!rS'u!v!yS'w!z5}S-t'l'mQ-v'nR3T-uT#kZ%eS#jZ%eS%km,oU(g#h#i#lS.Y(h(iQ.^(jQ0t+^Q3Y.ZU3Z.[.]._S7S3[3]R9`7Td#^W#W#Z%h(T(^*Y+Z.T/mr#gZm#h#i#l%e(h(i(j+^.Z.[.]._3[3]7TS*]$x*bQ/t*^Q2U,oQ2l-VQ4`/pQ6q2dQ7s4aQ9W6rT=m'X+[V#aW%h*YU#`W%h*YS(U#W(^U(Z#Z+Z/mS-['X+[T.O(T.TV'^!e%i*ZQ$lfR)x$qT)m$l)nR4V/UT*_$x*bT*h${*YQ0w+fQ1g,VQ3_.fQ5t1iQ6P1qQ7X3cQ8r6SQ9c7WQ:^8qQ:p9bQ;Z:`Q;c:rQ;n;[R;q;dnqOXst!Z#d%m&r&t&u&w,s,x2[2_Q&l!VR,h&itmOXst!U!V!Z#d%m&i&r&t&u&w,s,x2[2_R,o&oT%lm,oR1k,XR,g&gQ&U|S+}&V&WR1^,OR+s&PT&p!W&sT&q!W&sT2^,x2_",
        nodeNames: "\u26a0 ArithOp ArithOp ?. JSXStartTag LineComment BlockComment Script Hashbang ExportDeclaration export Star as VariableName String Escape from ; default FunctionDeclaration async function VariableDefinition > < TypeParamList in out const TypeDefinition extends ThisType this LiteralType ArithOp Number BooleanLiteral TemplateType InterpolationEnd Interpolation InterpolationStart NullType null VoidType void TypeofType typeof MemberExpression . PropertyName [ TemplateString Escape Interpolation super RegExp ] ArrayExpression Spread , } { ObjectExpression Property async get set PropertyDefinition Block : NewTarget new NewExpression ) ( ArgList UnaryExpression delete LogicOp BitOp YieldExpression yield AwaitExpression await ParenthesizedExpression ClassExpression class ClassBody MethodDeclaration Decorator @ MemberExpression PrivatePropertyName CallExpression TypeArgList CompareOp < declare Privacy static abstract override PrivatePropertyDefinition PropertyDeclaration readonly accessor Optional TypeAnnotation Equals StaticBlock FunctionExpression ArrowFunction ParamList ParamList ArrayPattern ObjectPattern PatternProperty Privacy readonly Arrow MemberExpression BinaryExpression ArithOp ArithOp ArithOp ArithOp BitOp CompareOp instanceof satisfies CompareOp BitOp BitOp BitOp LogicOp LogicOp ConditionalExpression LogicOp LogicOp AssignmentExpression UpdateOp PostfixExpression CallExpression InstantiationExpression TaggedTemplateExpression DynamicImport import ImportMeta JSXElement JSXSelfCloseEndTag JSXSelfClosingTag JSXIdentifier JSXBuiltin JSXIdentifier JSXNamespacedName JSXMemberExpression JSXSpreadAttribute JSXAttribute JSXAttributeValue JSXEscape JSXEndTag JSXOpenTag JSXFragmentTag JSXText JSXEscape JSXStartCloseTag JSXCloseTag PrefixCast < ArrowFunction TypeParamList SequenceExpression InstantiationExpression KeyofType keyof UniqueType unique ImportType InferredType infer TypeName ParenthesizedType FunctionSignature ParamList NewSignature IndexedType TupleType Label ArrayType ReadonlyType ObjectType MethodType PropertyType IndexSignature PropertyDefinition CallSignature TypePredicate asserts is NewSignature new UnionType LogicOp IntersectionType LogicOp ConditionalType ParameterizedType ClassDeclaration abstract implements type VariableDeclaration let var using TypeAliasDeclaration InterfaceDeclaration interface EnumDeclaration enum EnumBody NamespaceDeclaration namespace module AmbientDeclaration declare GlobalDeclaration global ClassDeclaration ClassBody AmbientFunctionDeclaration ExportGroup VariableName VariableName ImportDeclaration defer ImportGroup ForStatement for ForSpec ForInSpec ForOfSpec of WhileStatement while WithStatement with DoStatement do IfStatement if else SwitchStatement switch SwitchBody CaseLabel case DefaultLabel TryStatement try CatchClause catch FinallyClause finally ReturnStatement return ThrowStatement throw BreakStatement break ContinueStatement continue DebuggerStatement debugger LabeledStatement ExpressionStatement SingleExpression SingleClassItem",
        maxTerm: 380,
        context: Ue,
        nodeProps: [
          ["isolate", -8, 5, 6, 14, 37, 39, 51, 53, 55, ""],
          ["group", -26, 9, 17, 19, 68, 207, 211, 215, 216, 218, 221, 224, 234, 237, 243, 245, 247, 249, 252, 258, 264, 266, 268, 270, 272, 274, 275, "Statement", -34, 13, 14, 32, 35, 36, 42, 51, 54, 55, 57, 62, 70, 72, 76, 80, 82, 84, 85, 110, 111, 120, 121, 136, 139, 141, 142, 143, 144, 145, 147, 148, 167, 169, 171, "Expression", -23, 31, 33, 37, 41, 43, 45, 173, 175, 177, 178, 180, 181, 182, 184, 185, 186, 188, 189, 190, 201, 203, 205, 206, "Type", -3, 88, 103, 109, "ClassItem"],
          ["openedBy", 23, "<", 38, "InterpolationStart", 56, "[", 60, "{", 73, "(", 160, "JSXStartCloseTag"],
          ["closedBy", -2, 24, 168, ">", 40, "InterpolationEnd", 50, "]", 61, "}", 74, ")", 165, "JSXEndTag"]
        ],
        propSources: [He],
        skippedNodes: [0, 5, 6, 278],
        repeatNodeCount: 37,
        tokenData: "$Fq07[R!bOX%ZXY+gYZ-yZ[+g[]%Z]^.c^p%Zpq+gqr/mrs3cst:_tuEruvJSvwLkwx! Yxy!'iyz!(sz{!)}{|!,q|}!.O}!O!,q!O!P!/Y!P!Q!9j!Q!R#:O!R![#<_![!]#I_!]!^#Jk!^!_#Ku!_!`$![!`!a$$v!a!b$*T!b!c$,r!c!}Er!}#O$-|#O#P$/W#P#Q$4o#Q#R$5y#R#SEr#S#T$7W#T#o$8b#o#p$<r#p#q$=h#q#r$>x#r#s$@U#s$f%Z$f$g+g$g#BYEr#BY#BZ$A`#BZ$ISEr$IS$I_$A`$I_$I|Er$I|$I}$Dk$I}$JO$Dk$JO$JTEr$JT$JU$A`$JU$KVEr$KV$KW$A`$KW&FUEr&FU&FV$A`&FV;'SEr;'S;=`I|<%l?HTEr?HT?HU$A`?HUOEr(n%d_$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z&j&hT$i&jO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c&j&zP;=`<%l&c'|'U]$i&j(Z!bOY&}YZ&cZw&}wx&cx!^&}!^!_'}!_#O&}#O#P&c#P#o&}#o#p'}#p;'S&};'S;=`(l<%lO&}!b(SU(Z!bOY'}Zw'}x#O'}#P;'S'};'S;=`(f<%lO'}!b(iP;=`<%l'}'|(oP;=`<%l&}'[(y]$i&j(WpOY(rYZ&cZr(rrs&cs!^(r!^!_)r!_#O(r#O#P&c#P#o(r#o#p)r#p;'S(r;'S;=`*a<%lO(rp)wU(WpOY)rZr)rs#O)r#P;'S)r;'S;=`*Z<%lO)rp*^P;=`<%l)r'[*dP;=`<%l(r#S*nX(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g#S+^P;=`<%l*g(n+dP;=`<%l%Z07[+rq$i&j(Wp(Z!b'|0/lOX%ZXY+gYZ&cZ[+g[p%Zpq+gqr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p$f%Z$f$g+g$g#BY%Z#BY#BZ+g#BZ$IS%Z$IS$I_+g$I_$JT%Z$JT$JU+g$JU$KV%Z$KV$KW+g$KW&FU%Z&FU&FV+g&FV;'S%Z;'S;=`+a<%l?HT%Z?HT?HU+g?HUO%Z07[.ST(X#S$i&j'}0/lO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c07[.n_$i&j(Wp(Z!b'}0/lOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z)3p/x`$i&j!p),Q(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`0z!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW1V`#v(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`2X!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW2d_#v(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'At3l_(V':f$i&j(Z!bOY4kYZ5qZr4krs7nsw4kwx5qx!^4k!^!_8p!_#O4k#O#P5q#P#o4k#o#p8p#p;'S4k;'S;=`:X<%lO4k(^4r_$i&j(Z!bOY4kYZ5qZr4krs7nsw4kwx5qx!^4k!^!_8p!_#O4k#O#P5q#P#o4k#o#p8p#p;'S4k;'S;=`:X<%lO4k&z5vX$i&jOr5qrs6cs!^5q!^!_6y!_#o5q#o#p6y#p;'S5q;'S;=`7h<%lO5q&z6jT$d`$i&jO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c`6|TOr6yrs7]s;'S6y;'S;=`7b<%lO6y`7bO$d``7eP;=`<%l6y&z7kP;=`<%l5q(^7w]$d`$i&j(Z!bOY&}YZ&cZw&}wx&cx!^&}!^!_'}!_#O&}#O#P&c#P#o&}#o#p'}#p;'S&};'S;=`(l<%lO&}!r8uZ(Z!bOY8pYZ6yZr8prs9hsw8pwx6yx#O8p#O#P6y#P;'S8p;'S;=`:R<%lO8p!r9oU$d`(Z!bOY'}Zw'}x#O'}#P;'S'};'S;=`(f<%lO'}!r:UP;=`<%l8p(^:[P;=`<%l4k%9[:hh$i&j(Wp(Z!bOY%ZYZ&cZq%Zqr<Srs&}st%ZtuCruw%Zwx(rx!^%Z!^!_*g!_!c%Z!c!}Cr!}#O%Z#O#P&c#P#R%Z#R#SCr#S#T%Z#T#oCr#o#p*g#p$g%Z$g;'SCr;'S;=`El<%lOCr(r<__WS$i&j(Wp(Z!bOY<SYZ&cZr<Srs=^sw<Swx@nx!^<S!^!_Bm!_#O<S#O#P>`#P#o<S#o#pBm#p;'S<S;'S;=`Cl<%lO<S(Q=g]WS$i&j(Z!bOY=^YZ&cZw=^wx>`x!^=^!^!_?q!_#O=^#O#P>`#P#o=^#o#p?q#p;'S=^;'S;=`@h<%lO=^&n>gXWS$i&jOY>`YZ&cZ!^>`!^!_?S!_#o>`#o#p?S#p;'S>`;'S;=`?k<%lO>`S?XSWSOY?SZ;'S?S;'S;=`?e<%lO?SS?hP;=`<%l?S&n?nP;=`<%l>`!f?xWWS(Z!bOY?qZw?qwx?Sx#O?q#O#P?S#P;'S?q;'S;=`@b<%lO?q!f@eP;=`<%l?q(Q@kP;=`<%l=^'`@w]WS$i&j(WpOY@nYZ&cZr@nrs>`s!^@n!^!_Ap!_#O@n#O#P>`#P#o@n#o#pAp#p;'S@n;'S;=`Bg<%lO@ntAwWWS(WpOYApZrAprs?Ss#OAp#O#P?S#P;'SAp;'S;=`Ba<%lOAptBdP;=`<%lAp'`BjP;=`<%l@n#WBvYWS(Wp(Z!bOYBmZrBmrs?qswBmwxApx#OBm#O#P?S#P;'SBm;'S;=`Cf<%lOBm#WCiP;=`<%lBm(rCoP;=`<%l<S%9[C}i$i&j(o%1l(Wp(Z!bOY%ZYZ&cZr%Zrs&}st%ZtuCruw%Zwx(rx!Q%Z!Q![Cr![!^%Z!^!_*g!_!c%Z!c!}Cr!}#O%Z#O#P&c#P#R%Z#R#SCr#S#T%Z#T#oCr#o#p*g#p$g%Z$g;'SCr;'S;=`El<%lOCr%9[EoP;=`<%lCr07[FRk$i&j(Wp(Z!b$]#t(T,2j(e$I[OY%ZYZ&cZr%Zrs&}st%ZtuEruw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Er![!^%Z!^!_*g!_!c%Z!c!}Er!}#O%Z#O#P&c#P#R%Z#R#SEr#S#T%Z#T#oEr#o#p*g#p$g%Z$g;'SEr;'S;=`I|<%lOEr+dHRk$i&j(Wp(Z!b$]#tOY%ZYZ&cZr%Zrs&}st%ZtuGvuw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Gv![!^%Z!^!_*g!_!c%Z!c!}Gv!}#O%Z#O#P&c#P#R%Z#R#SGv#S#T%Z#T#oGv#o#p*g#p$g%Z$g;'SGv;'S;=`Iv<%lOGv+dIyP;=`<%lGv07[JPP;=`<%lEr(KWJ_`$i&j(Wp(Z!b#p(ChOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KWKl_$i&j$Q(Ch(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z,#xLva(z+JY$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sv%ZvwM{wx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KWNW`$i&j#z(Ch(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'At! c_(Y';W$i&j(WpOY!!bYZ!#hZr!!brs!#hsw!!bwx!$xx!^!!b!^!_!%z!_#O!!b#O#P!#h#P#o!!b#o#p!%z#p;'S!!b;'S;=`!'c<%lO!!b'l!!i_$i&j(WpOY!!bYZ!#hZr!!brs!#hsw!!bwx!$xx!^!!b!^!_!%z!_#O!!b#O#P!#h#P#o!!b#o#p!%z#p;'S!!b;'S;=`!'c<%lO!!b&z!#mX$i&jOw!#hwx6cx!^!#h!^!_!$Y!_#o!#h#o#p!$Y#p;'S!#h;'S;=`!$r<%lO!#h`!$]TOw!$Ywx7]x;'S!$Y;'S;=`!$l<%lO!$Y`!$oP;=`<%l!$Y&z!$uP;=`<%l!#h'l!%R]$d`$i&j(WpOY(rYZ&cZr(rrs&cs!^(r!^!_)r!_#O(r#O#P&c#P#o(r#o#p)r#p;'S(r;'S;=`*a<%lO(r!Q!&PZ(WpOY!%zYZ!$YZr!%zrs!$Ysw!%zwx!&rx#O!%z#O#P!$Y#P;'S!%z;'S;=`!']<%lO!%z!Q!&yU$d`(WpOY)rZr)rs#O)r#P;'S)r;'S;=`*Z<%lO)r!Q!'`P;=`<%l!%z'l!'fP;=`<%l!!b/5|!'t_!l/.^$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z#&U!)O_!k!Lf$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z-!n!*[b$i&j(Wp(Z!b(U%&f#q(ChOY%ZYZ&cZr%Zrs&}sw%Zwx(rxz%Zz{!+d{!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW!+o`$i&j(Wp(Z!b#n(ChOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z+;x!,|`$i&j(Wp(Z!br+4YOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z,$U!.Z_!]+Jf$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[!/ec$i&j(Wp(Z!b!Q.2^OY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!0p!P!Q%Z!Q![!3Y![!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z#%|!0ya$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!2O!P!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z#%|!2Z_![!L^$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!3eg$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![!3Y![!^%Z!^!_*g!_!g%Z!g!h!4|!h#O%Z#O#P&c#P#R%Z#R#S!3Y#S#X%Z#X#Y!4|#Y#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!5Vg$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx{%Z{|!6n|}%Z}!O!6n!O!Q%Z!Q![!8S![!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S!8S#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!6wc$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![!8S![!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S!8S#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!8_c$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![!8S![!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S!8S#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[!9uf$i&j(Wp(Z!b#o(ChOY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcxz!;Zz{#-}{!P!;Z!P!Q#/d!Q!^!;Z!^!_#(i!_!`#7S!`!a#8i!a!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z?O!;fb$i&j(Wp(Z!b!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z>^!<w`$i&j(Z!b!X7`OY!<nYZ&cZw!<nwx!=yx!P!<n!P!Q!Eq!Q!^!<n!^!_!Gr!_!}!<n!}#O!KS#O#P!Dy#P#o!<n#o#p!Gr#p;'S!<n;'S;=`!L]<%lO!<n<z!>Q^$i&j!X7`OY!=yYZ&cZ!P!=y!P!Q!>|!Q!^!=y!^!_!@c!_!}!=y!}#O!CW#O#P!Dy#P#o!=y#o#p!@c#p;'S!=y;'S;=`!Ek<%lO!=y<z!?Td$i&j!X7`O!^&c!_#W&c#W#X!>|#X#Z&c#Z#[!>|#[#]&c#]#^!>|#^#a&c#a#b!>|#b#g&c#g#h!>|#h#i&c#i#j!>|#j#k!>|#k#m&c#m#n!>|#n#o&c#p;'S&c;'S;=`&w<%lO&c7`!@hX!X7`OY!@cZ!P!@c!P!Q!AT!Q!}!@c!}#O!Ar#O#P!Bq#P;'S!@c;'S;=`!CQ<%lO!@c7`!AYW!X7`#W#X!AT#Z#[!AT#]#^!AT#a#b!AT#g#h!AT#i#j!AT#j#k!AT#m#n!AT7`!AuVOY!ArZ#O!Ar#O#P!B[#P#Q!@c#Q;'S!Ar;'S;=`!Bk<%lO!Ar7`!B_SOY!ArZ;'S!Ar;'S;=`!Bk<%lO!Ar7`!BnP;=`<%l!Ar7`!BtSOY!@cZ;'S!@c;'S;=`!CQ<%lO!@c7`!CTP;=`<%l!@c<z!C][$i&jOY!CWYZ&cZ!^!CW!^!_!Ar!_#O!CW#O#P!DR#P#Q!=y#Q#o!CW#o#p!Ar#p;'S!CW;'S;=`!Ds<%lO!CW<z!DWX$i&jOY!CWYZ&cZ!^!CW!^!_!Ar!_#o!CW#o#p!Ar#p;'S!CW;'S;=`!Ds<%lO!CW<z!DvP;=`<%l!CW<z!EOX$i&jOY!=yYZ&cZ!^!=y!^!_!@c!_#o!=y#o#p!@c#p;'S!=y;'S;=`!Ek<%lO!=y<z!EnP;=`<%l!=y>^!Ezl$i&j(Z!b!X7`OY&}YZ&cZw&}wx&cx!^&}!^!_'}!_#O&}#O#P&c#P#W&}#W#X!Eq#X#Z&}#Z#[!Eq#[#]&}#]#^!Eq#^#a&}#a#b!Eq#b#g&}#g#h!Eq#h#i&}#i#j!Eq#j#k!Eq#k#m&}#m#n!Eq#n#o&}#o#p'}#p;'S&};'S;=`(l<%lO&}8r!GyZ(Z!b!X7`OY!GrZw!Grwx!@cx!P!Gr!P!Q!Hl!Q!}!Gr!}#O!JU#O#P!Bq#P;'S!Gr;'S;=`!J|<%lO!Gr8r!Hse(Z!b!X7`OY'}Zw'}x#O'}#P#W'}#W#X!Hl#X#Z'}#Z#[!Hl#[#]'}#]#^!Hl#^#a'}#a#b!Hl#b#g'}#g#h!Hl#h#i'}#i#j!Hl#j#k!Hl#k#m'}#m#n!Hl#n;'S'};'S;=`(f<%lO'}8r!JZX(Z!bOY!JUZw!JUwx!Arx#O!JU#O#P!B[#P#Q!Gr#Q;'S!JU;'S;=`!Jv<%lO!JU8r!JyP;=`<%l!JU8r!KPP;=`<%l!Gr>^!KZ^$i&j(Z!bOY!KSYZ&cZw!KSwx!CWx!^!KS!^!_!JU!_#O!KS#O#P!DR#P#Q!<n#Q#o!KS#o#p!JU#p;'S!KS;'S;=`!LV<%lO!KS>^!LYP;=`<%l!KS>^!L`P;=`<%l!<n=l!Ll`$i&j(Wp!X7`OY!LcYZ&cZr!Lcrs!=ys!P!Lc!P!Q!Mn!Q!^!Lc!^!_# o!_!}!Lc!}#O#%P#O#P!Dy#P#o!Lc#o#p# o#p;'S!Lc;'S;=`#&Y<%lO!Lc=l!Mwl$i&j(Wp!X7`OY(rYZ&cZr(rrs&cs!^(r!^!_)r!_#O(r#O#P&c#P#W(r#W#X!Mn#X#Z(r#Z#[!Mn#[#](r#]#^!Mn#^#a(r#a#b!Mn#b#g(r#g#h!Mn#h#i(r#i#j!Mn#j#k!Mn#k#m(r#m#n!Mn#n#o(r#o#p)r#p;'S(r;'S;=`*a<%lO(r8Q# vZ(Wp!X7`OY# oZr# ors!@cs!P# o!P!Q#!i!Q!}# o!}#O#$R#O#P!Bq#P;'S# o;'S;=`#$y<%lO# o8Q#!pe(Wp!X7`OY)rZr)rs#O)r#P#W)r#W#X#!i#X#Z)r#Z#[#!i#[#])r#]#^#!i#^#a)r#a#b#!i#b#g)r#g#h#!i#h#i)r#i#j#!i#j#k#!i#k#m)r#m#n#!i#n;'S)r;'S;=`*Z<%lO)r8Q#$WX(WpOY#$RZr#$Rrs!Ars#O#$R#O#P!B[#P#Q# o#Q;'S#$R;'S;=`#$s<%lO#$R8Q#$vP;=`<%l#$R8Q#$|P;=`<%l# o=l#%W^$i&j(WpOY#%PYZ&cZr#%Prs!CWs!^#%P!^!_#$R!_#O#%P#O#P!DR#P#Q!Lc#Q#o#%P#o#p#$R#p;'S#%P;'S;=`#&S<%lO#%P=l#&VP;=`<%l#%P=l#&]P;=`<%l!Lc?O#&kn$i&j(Wp(Z!b!X7`OY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#W%Z#W#X#&`#X#Z%Z#Z#[#&`#[#]%Z#]#^#&`#^#a%Z#a#b#&`#b#g%Z#g#h#&`#h#i%Z#i#j#&`#j#k#&`#k#m%Z#m#n#&`#n#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z9d#(r](Wp(Z!b!X7`OY#(iZr#(irs!Grsw#(iwx# ox!P#(i!P!Q#)k!Q!}#(i!}#O#+`#O#P!Bq#P;'S#(i;'S;=`#,`<%lO#(i9d#)th(Wp(Z!b!X7`OY*gZr*grs'}sw*gwx)rx#O*g#P#W*g#W#X#)k#X#Z*g#Z#[#)k#[#]*g#]#^#)k#^#a*g#a#b#)k#b#g*g#g#h#)k#h#i*g#i#j#)k#j#k#)k#k#m*g#m#n#)k#n;'S*g;'S;=`+Z<%lO*g9d#+gZ(Wp(Z!bOY#+`Zr#+`rs!JUsw#+`wx#$Rx#O#+`#O#P!B[#P#Q#(i#Q;'S#+`;'S;=`#,Y<%lO#+`9d#,]P;=`<%l#+`9d#,cP;=`<%l#(i?O#,o`$i&j(Wp(Z!bOY#,fYZ&cZr#,frs!KSsw#,fwx#%Px!^#,f!^!_#+`!_#O#,f#O#P!DR#P#Q!;Z#Q#o#,f#o#p#+`#p;'S#,f;'S;=`#-q<%lO#,f?O#-tP;=`<%l#,f?O#-zP;=`<%l!;Z07[#.[b$i&j(Wp(Z!b(O0/l!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z07[#/o_$i&j(Wp(Z!bT0/lOY#/dYZ&cZr#/drs#0nsw#/dwx#4Ox!^#/d!^!_#5}!_#O#/d#O#P#1p#P#o#/d#o#p#5}#p;'S#/d;'S;=`#6|<%lO#/d06j#0w]$i&j(Z!bT0/lOY#0nYZ&cZw#0nwx#1px!^#0n!^!_#3R!_#O#0n#O#P#1p#P#o#0n#o#p#3R#p;'S#0n;'S;=`#3x<%lO#0n05W#1wX$i&jT0/lOY#1pYZ&cZ!^#1p!^!_#2d!_#o#1p#o#p#2d#p;'S#1p;'S;=`#2{<%lO#1p0/l#2iST0/lOY#2dZ;'S#2d;'S;=`#2u<%lO#2d0/l#2xP;=`<%l#2d05W#3OP;=`<%l#1p01O#3YW(Z!bT0/lOY#3RZw#3Rwx#2dx#O#3R#O#P#2d#P;'S#3R;'S;=`#3r<%lO#3R01O#3uP;=`<%l#3R06j#3{P;=`<%l#0n05x#4X]$i&j(WpT0/lOY#4OYZ&cZr#4Ors#1ps!^#4O!^!_#5Q!_#O#4O#O#P#1p#P#o#4O#o#p#5Q#p;'S#4O;'S;=`#5w<%lO#4O00^#5XW(WpT0/lOY#5QZr#5Qrs#2ds#O#5Q#O#P#2d#P;'S#5Q;'S;=`#5q<%lO#5Q00^#5tP;=`<%l#5Q05x#5zP;=`<%l#4O01p#6WY(Wp(Z!bT0/lOY#5}Zr#5}rs#3Rsw#5}wx#5Qx#O#5}#O#P#2d#P;'S#5};'S;=`#6v<%lO#5}01p#6yP;=`<%l#5}07[#7PP;=`<%l#/d)3h#7ab$i&j$Q(Ch(Wp(Z!b!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;ZAt#8vb$Z#t$i&j(Wp(Z!b!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z'Ad#:Zp$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!3Y!P!Q%Z!Q![#<_![!^%Z!^!_*g!_!g%Z!g!h!4|!h#O%Z#O#P&c#P#R%Z#R#S#<_#S#U%Z#U#V#?i#V#X%Z#X#Y!4|#Y#b%Z#b#c#>_#c#d#Bq#d#l%Z#l#m#Es#m#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#<jk$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!3Y!P!Q%Z!Q![#<_![!^%Z!^!_*g!_!g%Z!g!h!4|!h#O%Z#O#P&c#P#R%Z#R#S#<_#S#X%Z#X#Y!4|#Y#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#>j_$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#?rd$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!R#AQ!R!S#AQ!S!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#AQ#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#A]f$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!R#AQ!R!S#AQ!S!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#AQ#S#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#Bzc$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!Y#DV!Y!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#DV#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#Dbe$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!Y#DV!Y!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#DV#S#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#E|g$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![#Ge![!^%Z!^!_*g!_!c%Z!c!i#Ge!i#O%Z#O#P&c#P#R%Z#R#S#Ge#S#T%Z#T#Z#Ge#Z#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#Gpi$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![#Ge![!^%Z!^!_*g!_!c%Z!c!i#Ge!i#O%Z#O#P&c#P#R%Z#R#S#Ge#S#T%Z#T#Z#Ge#Z#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z*)x#Il_!g$b$i&j$O)Lv(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z)[#Jv_al$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z04f#LS^h#)`#R-<U(Wp(Z!b$n7`OY*gZr*grs'}sw*gwx)rx!P*g!P!Q#MO!Q!^*g!^!_#Mt!_!`$ f!`#O*g#P;'S*g;'S;=`+Z<%lO*g(n#MXX$k&j(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g(El#M}Z#r(Ch(Wp(Z!bOY*gZr*grs'}sw*gwx)rx!_*g!_!`#Np!`#O*g#P;'S*g;'S;=`+Z<%lO*g(El#NyX$Q(Ch(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g(El$ oX#s(Ch(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g*)x$!ga#`*!Y$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`0z!`!a$#l!a#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(K[$#w_#k(Cl$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z*)x$%Vag!*r#s(Ch$f#|$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`$&[!`!a$'f!a#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$&g_#s(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$'qa#r(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`!a$(v!a#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$)R`#r(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(Kd$*`a(r(Ct$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!a%Z!a!b$+e!b#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$+p`$i&j#{(Ch(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z%#`$,}_!|$Ip$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z04f$.X_!S0,v$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(n$/]Z$i&jO!^$0O!^!_$0f!_#i$0O#i#j$0k#j#l$0O#l#m$2^#m#o$0O#o#p$0f#p;'S$0O;'S;=`$4i<%lO$0O(n$0VT_#S$i&jO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c#S$0kO_#S(n$0p[$i&jO!Q&c!Q![$1f![!^&c!_!c&c!c!i$1f!i#T&c#T#Z$1f#Z#o&c#o#p$3|#p;'S&c;'S;=`&w<%lO&c(n$1kZ$i&jO!Q&c!Q![$2^![!^&c!_!c&c!c!i$2^!i#T&c#T#Z$2^#Z#o&c#p;'S&c;'S;=`&w<%lO&c(n$2cZ$i&jO!Q&c!Q![$3U![!^&c!_!c&c!c!i$3U!i#T&c#T#Z$3U#Z#o&c#p;'S&c;'S;=`&w<%lO&c(n$3ZZ$i&jO!Q&c!Q![$0O![!^&c!_!c&c!c!i$0O!i#T&c#T#Z$0O#Z#o&c#p;'S&c;'S;=`&w<%lO&c#S$4PR!Q![$4Y!c!i$4Y#T#Z$4Y#S$4]S!Q![$4Y!c!i$4Y#T#Z$4Y#q#r$0f(n$4lP;=`<%l$0O#1[$4z_!Y#)l$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$6U`#x(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z+;p$7c_$i&j(Wp(Z!b(a+4QOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[$8qk$i&j(Wp(Z!b(T,2j$_#t(e$I[OY%ZYZ&cZr%Zrs&}st%Ztu$8buw%Zwx(rx}%Z}!O$:f!O!Q%Z!Q![$8b![!^%Z!^!_*g!_!c%Z!c!}$8b!}#O%Z#O#P&c#P#R%Z#R#S$8b#S#T%Z#T#o$8b#o#p*g#p$g%Z$g;'S$8b;'S;=`$<l<%lO$8b+d$:qk$i&j(Wp(Z!b$_#tOY%ZYZ&cZr%Zrs&}st%Ztu$:fuw%Zwx(rx}%Z}!O$:f!O!Q%Z!Q![$:f![!^%Z!^!_*g!_!c%Z!c!}$:f!}#O%Z#O#P&c#P#R%Z#R#S$:f#S#T%Z#T#o$:f#o#p*g#p$g%Z$g;'S$:f;'S;=`$<f<%lO$:f+d$<iP;=`<%l$:f07[$<oP;=`<%l$8b#Jf$<{X!_#Hb(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g,#x$=sa(y+JY$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p#q$+e#q;'S%Z;'S;=`+a<%lO%Z)>v$?V_!^(CdvBr$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z?O$@a_!q7`$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[$Aq|$i&j(Wp(Z!b'|0/l$]#t(T,2j(e$I[OX%ZXY+gYZ&cZ[+g[p%Zpq+gqr%Zrs&}st%ZtuEruw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Er![!^%Z!^!_*g!_!c%Z!c!}Er!}#O%Z#O#P&c#P#R%Z#R#SEr#S#T%Z#T#oEr#o#p*g#p$f%Z$f$g+g$g#BYEr#BY#BZ$A`#BZ$ISEr$IS$I_$A`$I_$JTEr$JT$JU$A`$JU$KVEr$KV$KW$A`$KW&FUEr&FU&FV$A`&FV;'SEr;'S;=`I|<%l?HTEr?HT?HU$A`?HUOEr07[$D|k$i&j(Wp(Z!b'}0/l$]#t(T,2j(e$I[OY%ZYZ&cZr%Zrs&}st%ZtuEruw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Er![!^%Z!^!_*g!_!c%Z!c!}Er!}#O%Z#O#P&c#P#R%Z#R#SEr#S#T%Z#T#oEr#o#p*g#p$g%Z$g;'SEr;'S;=`I|<%lOEr",
        tokenizers: [Je, We, Ce, Ie, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, qe, new Ae("$S~RRtu[#O#Pg#S#T#|~_P#o#pb~gOx~~jVO#i!P#i#j!U#j#l!P#l#m!q#m;'S!P;'S;=`#v<%lO!P~!UO!U~~!XS!Q![!e!c!i!e#T#Z!e#o#p#Z~!hR!Q![!q!c!i!q#T#Z!q~!tR!Q![!}!c!i!}#T#Z!}~#QR!Q![!P!c!i!P#T#Z!P~#^R!Q![#g!c!i#g#T#Z#g~#jS!Q![#g!c!i#g#T#Z#g#q#r!P~#yP;=`<%l!P~$RO(c~~", 141, 340), new Ae("j~RQYZXz{^~^O(Q~~aP!P!Qd~iO(R~~", 25, 323)],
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
          get: ee => se[ee] || -1
        }, {
          term: 343,
          get: ee => be[ee] || -1
        }, {
          term: 95,
          get: ee => de[ee] || -1
        }],
        tokenPrec: 15201
      });
    var Oe = je(56977),
      Xe = je(56957),
      xe = je(56960),
      Ee = je(56949);
    const Ve = [(0, Ee.o)("function ${name}(${params}) {\n\t${}\n}", {
        label: "function",
        detail: "definition",
        type: "keyword"
      }), (0, Ee.o)("for (let ${index} = 0; ${index} < ${bound}; ${index}++) {\n\t${}\n}", {
        label: "for",
        detail: "loop",
        type: "keyword"
      }), (0, Ee.o)("for (let ${name} of ${collection}) {\n\t${}\n}", {
        label: "for",
        detail: "of loop",
        type: "keyword"
      }), (0, Ee.o)("do {\n\t${}\n} while (${})", {
        label: "do",
        detail: "loop",
        type: "keyword"
      }), (0, Ee.o)("while (${}) {\n\t${}\n}", {
        label: "while",
        detail: "loop",
        type: "keyword"
      }), (0, Ee.o)("try {\n\t${}\n} catch (${error}) {\n\t${}\n}", {
        label: "try",
        detail: "/ catch block",
        type: "keyword"
      }), (0, Ee.o)("if (${}) {\n\t${}\n}", {
        label: "if",
        detail: "block",
        type: "keyword"
      }), (0, Ee.o)("if (${}) {\n\t${}\n} else {\n\t${}\n}", {
        label: "if",
        detail: "/ else block",
        type: "keyword"
      }), (0, Ee.o)("class ${name} {\n\tconstructor(${params}) {\n\t\t${}\n\t}\n}", {
        label: "class",
        detail: "definition",
        type: "keyword"
      }), (0, Ee.o)('import {${names}} from "${module}"\n${}', {
        label: "import",
        detail: "named",
        type: "keyword"
      }), (0, Ee.o)('import ${name} from "${module}"\n${}', {
        label: "import",
        detail: "default",
        type: "keyword"
      })],
      ue = Ve.concat([(0, Ee.o)("interface ${name} {\n\t${}\n}", {
        label: "interface",
        detail: "definition",
        type: "keyword"
      }), (0, Ee.o)("type ${name} = ${type}", {
        label: "type",
        detail: "definition",
        type: "keyword"
      }), (0, Ee.o)("enum ${name} {\n\t${}\n}", {
        label: "enum",
        detail: "definition",
        type: "keyword"
      })]),
      Ze = new le.t,
      De = new Set(["Script", "Block", "FunctionExpression", "FunctionDeclaration", "ArrowFunction", "MethodDeclaration", "ForStatement"]);

    function eQ(ee) {
      return (Qe, je) => {
        let le = Qe.node.getChild("VariableDefinition");
        return le && je(le, ee), !0
      }
    }
    const QQ = ["FunctionDeclaration"],
      jQ = {
        FunctionDeclaration: eQ("function"),
        ClassDeclaration: eQ("class"),
        ClassExpression: () => !0,
        EnumDeclaration: eQ("constant"),
        TypeAliasDeclaration: eQ("type"),
        NamespaceDeclaration: eQ("namespace"),
        VariableDefinition(ee, Qe) {
          ee.matchContext(QQ) || Qe(ee, "variable")
        },
        TypeDefinition(ee, Qe) {
          Qe(ee, "type")
        },
        __proto__: null
      };

    function lQ(ee, Qe) {
      let je = Ze.get(Qe);
      if (je) return je;
      let Me = [],
        ae = !0;

      function Re(Qe, je) {
        let le = ee.sliceString(Qe.from, Qe.to);
        Me.push({
          label: le,
          type: je
        })
      }
      return Qe.cursor(le.g.IncludeAnonymous).iterate((Qe => {
        if (ae) ae = !1;
        else if (Qe.name) {
          let ee = jQ[Qe.name];
          if (ee && ee(Qe, Re) || De.has(Qe.name)) return !1
        } else if (Qe.to - Qe.from > 8192) {
          for (let je of lQ(ee, Qe.node)) Me.push(je);
          return !1
        }
      })), Ze.set(Qe, Me), Me
    }
    const MQ = /^[\w$\xa1-\uffff][\w$\d\xa1-\uffff]*$/,
      aQ = ["TemplateString", "String", "RegExp", "LineComment", "BlockComment", "VariableDefinition", "TypeDefinition", "Label", "PropertyDefinition", "PropertyName", "PrivatePropertyDefinition", "PrivatePropertyName", "JSXText", "JSXAttributeValue", "JSXOpenTag", "JSXCloseTag", "JSXSelfClosingTag", ".", "?."];

    function RQ(ee) {
      let Qe = (0, Oe.ib)(ee.state).resolveInner(ee.pos, -1);
      if (aQ.indexOf(Qe.name) > -1) return null;
      let je = "VariableName" == Qe.name || Qe.to - Qe.from < 20 && MQ.test(ee.state.sliceDoc(Qe.from, Qe.to));
      if (!je && !ee.explicit) return null;
      let le = [];
      for (let Me = Qe; Me; Me = Me.parent) De.has(Me.name) && (le = le.concat(lQ(ee.state.doc, Me)));
      return {
        options: le,
        from: je ? Qe.from : ee.pos,
        validFor: MQ
      }
    }
    const nQ = Oe.j.define({
        name: "javascript",
        parser: ke.configure({
          props: [Oe.Q.add({
            IfStatement: (0, Oe.q)({
              except: /^\s*({|else\b)/
            }),
            TryStatement: (0, Oe.q)({
              except: /^\s*({|catch\b|finally\b)/
            }),
            LabeledStatement: Oe.A,
            SwitchBody: ee => {
              let Qe = ee.textAfter,
                je = /^\s*\}/.test(Qe),
                le = /^\s*(case|default)\b/.test(Qe);
              return ee.baseIndent + (je ? 0 : le ? 1 : 2) * ee.unit
            },
            Block: (0, Oe.y)({
              closing: "}"
            }),
            ArrowFunction: ee => ee.baseIndent + ee.unit,
            "TemplateString BlockComment": () => null,
            "Statement Property": (0, Oe.q)({
              except: /^\s*{/
            }),
            JSXElement(ee) {
              let Qe = /^\s*<\//.test(ee.textAfter);
              return ee.lineIndent(ee.node.from) + (Qe ? 0 : ee.unit)
            },
            JSXEscape(ee) {
              let Qe = /\s*\}/.test(ee.textAfter);
              return ee.lineIndent(ee.node.from) + (Qe ? 0 : ee.unit)
            },
            "JSXOpenTag JSXSelfClosingTag": ee => ee.column(ee.node.from) + ee.unit
          }), Oe.G.add({
            "Block ClassBody SwitchBody EnumBody ObjectExpression ArrayExpression ObjectType": Oe.C,
            BlockComment: ee => ({
              from: ee.from + 2,
              to: ee.to - 2
            }),
            JSXElement(ee) {
              let Qe = ee.firstChild;
              if (!Qe || "JSXSelfClosingTag" == Qe.name) return null;
              let je = ee.lastChild;
              return {
                from: Qe.to,
                to: je.type.isError ? ee.to : je.from
              }
            },
            "JSXSelfClosingTag JSXOpenTag"(ee) {
              var Qe;
              let je = null === (Qe = ee.firstChild) || void 0 === Qe ? void 0 : Qe.nextSibling,
                le = ee.lastChild;
              return !je || je.type.isError ? null : {
                from: je.to,
                to: le.type.isError ? ee.to : le.from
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
      YQ = {
        test: ee => /^JSX/.test(ee.name),
        facet: (0, Oe.v)({
          commentTokens: {
            block: {
              open: "{/*",
              close: "*/}"
            }
          }
        })
      },
      rQ = nQ.configure({
        dialect: "ts"
      }, "typescript"),
      oQ = nQ.configure({
        dialect: "jsx",
        props: [Oe.Z.add((ee => ee.isTop ? [YQ] : void 0))]
      }),
      KQ = nQ.configure({
        dialect: "jsx ts",
        props: [Oe.Z.add((ee => ee.isTop ? [YQ] : void 0))]
      }, "typescript");
    let iQ = ee => ({
      label: ee,
      type: "keyword"
    });
    const AQ = "break case const continue default delete export extends false finally in instanceof let new return static super switch this throw true typeof var yield".split(" ").map(iQ),
      wQ = AQ.concat(["declare", "implements", "private", "protected", "public"].map(iQ));

    function fQ() {
      let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        Qe = ee.jsx ? ee.typescript ? KQ : oQ : ee.typescript ? rQ : nQ,
        je = ee.typescript ? ue.concat(wQ) : Ve.concat(AQ);
      return new Oe.k(Qe, [nQ.data.of({
        autocomplete: (0, Ee.n)(aQ, (0, Ee.k)(je))
      }), nQ.data.of({
        autocomplete: RQ
      }), ee.jsx ? mQ : []])
    }

    function NQ(ee, Qe) {
      let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ee.length;
      for (let le = null === Qe || void 0 === Qe ? void 0 : Qe.firstChild; le; le = le.nextSibling)
        if ("JSXIdentifier" == le.name || "JSXBuiltin" == le.name || "JSXNamespacedName" == le.name || "JSXMemberExpression" == le.name) return ee.sliceString(le.from, Math.min(le.to, je));
      return ""
    }
    const PQ = "object" == typeof navigator && /Android\b/.test(navigator.userAgent),
      mQ = xe.m.inputHandler.of(((ee, Qe, je, le, Me) => {
        if ((PQ ? ee.composing : ee.compositionStarted) || ee.state.readOnly || Qe != je || ">" != le && "/" != le || !nQ.isActiveAt(ee.state, Qe, -1)) return !1;
        let ae = Me(),
          {
            state: Re
          } = ae,
          ne = Re.changeByRange((ee => {
            var Qe;
            let je, {
                head: Me
              } = ee,
              ae = (0, Oe.ib)(Re).resolveInner(Me - 1, -1);
            if ("JSXStartTag" == ae.name && (ae = ae.parent), Re.doc.sliceString(Me - 1, Me) != le || "JSXAttributeValue" == ae.name && ae.to > Me);
            else {
              if (">" == le && "JSXFragmentTag" == ae.name) return {
                range: ee,
                changes: {
                  from: Me,
                  insert: "</>"
                }
              };
              if ("/" == le && "JSXStartCloseTag" == ae.name) {
                let ee = ae.parent,
                  le = ee.parent;
                if (le && ee.from == Me - 2 && ((je = NQ(Re.doc, le.firstChild, Me)) || "JSXFragmentTag" == (null === (Qe = le.firstChild) || void 0 === Qe ? void 0 : Qe.name))) {
                  let ee = `${je}>`;
                  return {
                    range: Xe.m.cursor(Me + ee.length, -1),
                    changes: {
                      from: Me,
                      insert: ee
                    }
                  }
                }
              } else if (">" == le) {
                let Qe = function(ee) {
                  for (;;) {
                    if ("JSXOpenTag" == ee.name || "JSXSelfClosingTag" == ee.name || "JSXFragmentTag" == ee.name) return ee;
                    if ("JSXEscape" == ee.name || !ee.parent) return null;
                    ee = ee.parent
                  }
                }(ae);
                if (Qe && "JSXOpenTag" == Qe.name && !/^\/?>|^<\//.test(Re.doc.sliceString(Me, Me + 2)) && (je = NQ(Re.doc, Qe, Me))) return {
                  range: ee,
                  changes: {
                    from: Me,
                    insert: `</${je}>`
                  }
                }
              }
            }
            return {
              range: ee
            }
          }));
        return !ne.changes.empty && (ee.dispatch([ae, Re.update(ne, {
          userEvent: "input.complete",
          scrollIntoView: !0
        })]), !0)
      }))
  },
  56977: (ee, Qe, je) => {
    je.d(Qe, {
      A: () => de,
      B: () => mQ,
      C: () => Ve,
      E: () => rQ,
      G: () => Ee,
      K: () => Pe,
      L: () => Le,
      O: () => Ue,
      Q: () => Je,
      R: () => Xe,
      S: () => Te,
      T: () => ze,
      W: () => bQ,
      Z: () => Ke,
      bb: () => GQ,
      c: () => cQ,
      fb: () => Ne,
      g: () => qe,
      ib: () => fe,
      j: () => we,
      k: () => te,
      n: () => yQ,
      q: () => ke,
      s: () => tQ,
      v: () => oe,
      y: () => se
    });
    var le, Me = je(56982),
      ae = je(56957),
      Re = je(56960),
      ne = je(56991),
      Ye = je(56967);
    const re = new Me.k;

    function oe(ee) {
      return ae.u.define({
        combine: ee ? Qe => Qe.concat(ee) : void 0
      })
    }
    const Ke = new Me.k;
    class ie {
      constructor(ee, Qe) {
        let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [],
          le = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
        this.data = ee, this.name = le, ae.q.prototype.hasOwnProperty("tree") || Object.defineProperty(ae.q.prototype, "tree", {
          get() {
            return fe(this)
          }
        }), this.parser = Qe, this.extension = [ge.of(this), ae.q.languageData.of(((ee, Qe, je) => {
          let le = Ae(ee, Qe, je),
            Me = le.type.prop(re);
          if (!Me) return [];
          let ae = ee.facet(Me),
            Re = le.type.prop(Ke);
          if (Re) {
            let Me = le.resolve(Qe - le.from, je);
            for (let Qe of Re)
              if (Qe.test(Me, ee)) {
                let je = ee.facet(Qe.facet);
                return "replace" == Qe.type ? je : je.concat(ae)
              }
          }
          return ae
        }))].concat(je)
      }
      isActiveAt(ee, Qe) {
        return Ae(ee, Qe, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1).type.prop(re) == this.data
      }
      findRegions(ee) {
        let Qe = ee.facet(ge);
        if ((null === Qe || void 0 === Qe ? void 0 : Qe.data) == this.data) return [{
          from: 0,
          to: ee.doc.length
        }];
        if (!Qe || !Qe.allowsNesting) return [];
        let je = [],
          le = (ee, Qe) => {
            if (ee.prop(re) == this.data) return void je.push({
              from: Qe,
              to: Qe + ee.length
            });
            let ae = ee.prop(Me.k.mounted);
            if (ae) {
              if (ae.tree.prop(re) == this.data) {
                if (ae.overlay)
                  for (let ee of ae.overlay) je.push({
                    from: ee.from + Qe,
                    to: ee.to + Qe
                  });
                else je.push({
                  from: Qe,
                  to: Qe + ee.length
                });
                return
              }
              if (ae.overlay) {
                let ee = je.length;
                if (le(ae.tree, ae.overlay[0].from + Qe), je.length > ee) return
              }
            }
            for (let je = 0; je < ee.children.length; je++) {
              let ae = ee.children[je];
              ae instanceof Me.A && le(ae, ee.positions[je] + Qe)
            }
          };
        return le(fe(ee), 0), je
      }
      get allowsNesting() {
        return !0
      }
    }

    function Ae(ee, Qe, je) {
      let le = ee.facet(ge),
        ae = fe(ee).topNode;
      if (!le || le.allowsNesting)
        for (let Re = ae; Re; Re = Re.enter(Qe, je, Me.g.ExcludeBuffers | Me.g.EnterBracketed)) Re.type.isTop && (ae = Re);
      return ae
    }
    ie.setState = ae.K.define();
    class we extends ie {
      constructor(ee, Qe, je) {
        super(ee, Qe, [], je), this.parser = Qe
      }
      static define(ee) {
        let Qe = oe(ee.languageData);
        return new we(Qe, ee.parser.configure({
          props: [re.add((ee => ee.isTop ? Qe : void 0))]
        }), ee.name)
      }
      configure(ee, Qe) {
        return new we(this.data, this.parser.configure(ee), Qe || this.name)
      }
      get allowsNesting() {
        return this.parser.hasWrappers()
      }
    }

    function fe(ee) {
      let Qe = ee.field(ie.state, !1);
      return Qe ? Qe.tree : Me.A.empty
    }

    function Ne(ee) {
      let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ee.doc.length;
      var je;
      return (null === (je = ee.field(ie.state, !1)) || void 0 === je ? void 0 : je.context.isDone(Qe)) || !1
    }

    function Pe(ee) {
      let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ee.viewport.to,
        je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 100,
        le = function(ee, Qe) {
          let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 50;
          var le;
          let Me = null === (le = ee.field(ie.state, !1)) || void 0 === le ? void 0 : le.context;
          if (!Me) return null;
          let ae = Me.viewport;
          Me.updateViewport({
            from: 0,
            to: Qe
          });
          let Re = Me.isDone(Qe) || Me.work(je, Qe) ? Me.tree : null;
          return Me.updateViewport(ae), Re
        }(ee.state, Qe, je);
      return le != fe(ee.state) && ee.dispatch({}), !!le
    }
    class me {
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
      read(ee, Qe) {
        let je = this.cursorPos - this.string.length;
        return ee < je || Qe >= this.cursorPos ? this.doc.sliceString(ee, Qe) : this.string.slice(ee - je, Qe - je)
      }
    }
    let pe = null;
    class ce {
      constructor(ee, Qe) {
        let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [],
          le = arguments.length > 3 ? arguments[3] : void 0,
          Me = arguments.length > 4 ? arguments[4] : void 0,
          ae = arguments.length > 5 ? arguments[5] : void 0,
          Re = arguments.length > 6 ? arguments[6] : void 0,
          ne = arguments.length > 7 ? arguments[7] : void 0;
        this.parser = ee, this.state = Qe, this.fragments = je, this.tree = le, this.treeLen = Me, this.viewport = ae, this.skipped = Re, this.scheduleOn = ne, this.parse = null, this.tempSkipped = []
      }
      static create(ee, Qe, je) {
        return new ce(ee, Qe, [], Me.A.empty, 0, je, [], null)
      }
      startParse() {
        return this.parser.startParse(new me(this.state.doc), this.fragments)
      }
      work(ee, Qe) {
        return null != Qe && Qe >= this.state.doc.length && (Qe = void 0), this.tree != Me.A.empty && this.isDone(null !== Qe && void 0 !== Qe ? Qe : this.state.doc.length) ? (this.takeTree(), !0) : this.withContext((() => {
          var je;
          if ("number" == typeof ee) {
            let Qe = Date.now() + ee;
            ee = () => Date.now() > Qe
          }
          for (this.parse || (this.parse = this.startParse()), null != Qe && (null == this.parse.stoppedAt || this.parse.stoppedAt > Qe) && Qe < this.state.doc.length && this.parse.stopAt(Qe);;) {
            let le = this.parse.advance();
            if (le) {
              if (this.fragments = this.withoutTempSkipped(Me.x.addTree(le, this.fragments, null != this.parse.stoppedAt)), this.treeLen = null !== (je = this.parse.stoppedAt) && void 0 !== je ? je : this.state.doc.length, this.tree = le, this.parse = null, !(this.treeLen < (null !== Qe && void 0 !== Qe ? Qe : this.state.doc.length))) return !0;
              this.parse = this.startParse()
            }
            if (ee()) return !1
          }
        }))
      }
      takeTree() {
        let ee, Qe;
        this.parse && (ee = this.parse.parsedPos) >= this.treeLen && ((null == this.parse.stoppedAt || this.parse.stoppedAt > ee) && this.parse.stopAt(ee), this.withContext((() => {
          for (; !(Qe = this.parse.advance()););
        })), this.treeLen = ee, this.tree = Qe, this.fragments = this.withoutTempSkipped(Me.x.addTree(this.tree, this.fragments, !0)), this.parse = null)
      }
      withContext(ee) {
        let Qe = pe;
        pe = this;
        try {
          return ee()
        } finally {
          pe = Qe
        }
      }
      withoutTempSkipped(ee) {
        for (let Qe; Qe = this.tempSkipped.pop();) ee = ve(ee, Qe.from, Qe.to);
        return ee
      }
      changes(ee, Qe) {
        let {
          fragments: je,
          tree: le,
          treeLen: ae,
          viewport: Re,
          skipped: ne
        } = this;
        if (this.takeTree(), !ee.empty) {
          let Qe = [];
          if (ee.iterChangedRanges(((ee, je, le, Me) => Qe.push({
              fromA: ee,
              toA: je,
              fromB: le,
              toB: Me
            }))), je = Me.x.applyChanges(je, Qe), le = Me.A.empty, ae = 0, Re = {
              from: ee.mapPos(Re.from, -1),
              to: ee.mapPos(Re.to, 1)
            }, this.skipped.length) {
            ne = [];
            for (let Qe of this.skipped) {
              let je = ee.mapPos(Qe.from, 1),
                le = ee.mapPos(Qe.to, -1);
              je < le && ne.push({
                from: je,
                to: le
              })
            }
          }
        }
        return new ce(this.parser, Qe, je, le, ae, Re, ne, this.scheduleOn)
      }
      updateViewport(ee) {
        if (this.viewport.from == ee.from && this.viewport.to == ee.to) return !1;
        this.viewport = ee;
        let Qe = this.skipped.length;
        for (let je = 0; je < this.skipped.length; je++) {
          let {
            from: Qe,
            to: le
          } = this.skipped[je];
          Qe < ee.to && le > ee.from && (this.fragments = ve(this.fragments, Qe, le), this.skipped.splice(je--, 1))
        }
        return !(this.skipped.length >= Qe) && (this.reset(), !0)
      }
      reset() {
        this.parse && (this.takeTree(), this.parse = null)
      }
      skipUntilInView(ee, Qe) {
        this.skipped.push({
          from: ee,
          to: Qe
        })
      }
      static getSkippingParser(ee) {
        return new class extends Me.u {
          createParse(Qe, je, le) {
            let ae = le[0].from,
              Re = le[le.length - 1].to;
            return {
              parsedPos: ae,
              advance() {
                let Qe = pe;
                if (Qe) {
                  for (let ee of le) Qe.tempSkipped.push(ee);
                  ee && (Qe.scheduleOn = Qe.scheduleOn ? Promise.all([Qe.scheduleOn, ee]) : ee)
                }
                return this.parsedPos = Re, new Me.A(Me.s.none, [], [], Re - ae)
              },
              stoppedAt: null,
              stopAt() {}
            }
          }
        }
      }
      isDone(ee) {
        ee = Math.min(ee, this.state.doc.length);
        let Qe = this.fragments;
        return this.treeLen >= ee && Qe.length && 0 == Qe[0].from && Qe[0].to >= ee
      }
      static get() {
        return pe
      }
    }

    function ve(ee, Qe, je) {
      return Me.x.applyChanges(ee, [{
        fromA: Qe,
        toA: je,
        fromB: Qe,
        toB: je
      }])
    }
    class Se {
      constructor(ee) {
        this.context = ee, this.tree = ee.tree
      }
      apply(ee) {
        if (!ee.docChanged && this.tree == this.context.tree) return this;
        let Qe = this.context.changes(ee.changes, ee.state),
          je = this.context.treeLen == ee.startState.doc.length ? void 0 : Math.max(ee.changes.mapPos(this.context.treeLen), Qe.viewport.to);
        return Qe.work(20, je) || Qe.takeTree(), new Se(Qe)
      }
      static init(ee) {
        let Qe = Math.min(3e3, ee.doc.length),
          je = ce.create(ee.facet(ge).parser, ee, {
            from: 0,
            to: Qe
          });
        return je.work(20, Qe) || je.takeTree(), new Se(je)
      }
    }
    ie.state = ae.L.define({
      create: Se.init,
      update(ee, Qe) {
        for (let je of Qe.effects)
          if (je.is(ie.setState)) return je.value;
        return Qe.startState.facet(ge) != Qe.state.facet(ge) ? Se.init(Qe.state) : ee.apply(Qe)
      }
    });
    let he = ee => {
      let Qe = setTimeout((() => ee()), 500);
      return () => clearTimeout(Qe)
    };
    "undefined" != typeof requestIdleCallback && (he = ee => {
      let Qe = -1,
        je = setTimeout((() => {
          Qe = requestIdleCallback(ee, {
            timeout: 400
          })
        }), 100);
      return () => Qe < 0 ? clearTimeout(je) : cancelIdleCallback(Qe)
    });
    const Ge = "undefined" != typeof navigator && (null === (le = navigator.scheduling) || void 0 === le ? void 0 : le.isInputPending) ? () => navigator.scheduling.isInputPending() : null,
      Fe = Re.u.fromClass(class {
        constructor(ee) {
          this.view = ee, this.working = null, this.workScheduled = 0, this.chunkEnd = -1, this.chunkBudget = -1, this.work = this.work.bind(this), this.scheduleWork()
        }
        update(ee) {
          let Qe = this.view.state.field(ie.state).context;
          (Qe.updateViewport(ee.view.viewport) || this.view.viewport.to > Qe.treeLen) && this.scheduleWork(), (ee.docChanged || ee.selectionSet) && (this.view.hasFocus && (this.chunkBudget += 50), this.scheduleWork()), this.checkAsyncSchedule(Qe)
        }
        scheduleWork() {
          if (this.working) return;
          let {
            state: ee
          } = this.view, Qe = ee.field(ie.state);
          Qe.tree == Qe.context.tree && Qe.context.isDone(ee.doc.length) || (this.working = he(this.work))
        }
        work(ee) {
          this.working = null;
          let Qe = Date.now();
          if (this.chunkEnd < Qe && (this.chunkEnd < 0 || this.view.hasFocus) && (this.chunkEnd = Qe + 3e4, this.chunkBudget = 3e3), this.chunkBudget <= 0) return;
          let {
            state: je,
            viewport: {
              to: le
            }
          } = this.view, Me = je.field(ie.state);
          if (Me.tree == Me.context.tree && Me.context.isDone(le + 1e5)) return;
          let ae = Date.now() + Math.min(this.chunkBudget, 100, ee && !Ge ? Math.max(25, ee.timeRemaining() - 5) : 1e9),
            Re = Me.context.treeLen < le && je.doc.length > le + 1e3,
            ne = Me.context.work((() => Ge && Ge() || Date.now() > ae), le + (Re ? 0 : 1e5));
          this.chunkBudget -= Date.now() - Qe, (ne || this.chunkBudget <= 0) && (Me.context.takeTree(), this.view.dispatch({
            effects: ie.setState.of(new Se(Me.context))
          })), this.chunkBudget > 0 && (!ne || Re) && this.scheduleWork(), this.checkAsyncSchedule(Me.context)
        }
        checkAsyncSchedule(ee) {
          ee.scheduleOn && (this.workScheduled++, ee.scheduleOn.then((() => this.scheduleWork())).catch((ee => (0, Re._)(this.view.state, ee))).then((() => this.workScheduled--)), ee.scheduleOn = null)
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
      ge = ae.u.define({
        combine: ee => ee.length ? ee[0] : null,
        enables: ee => [ie.state, Fe, Re.m.contentAttributes.compute([ee], (Qe => {
          let je = Qe.facet(ee);
          return je && je.name ? {
            "data-language": je.name
          } : {}
        }))]
      });
    class te {
      constructor(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        this.language = ee, this.support = Qe, this.extension = [ee, Qe]
      }
    }
    const Be = ae.u.define(),
      ze = ae.u.define({
        combine: ee => {
          if (!ee.length) return "  ";
          let Qe = ee[0];
          if (!Qe || /\S/.test(Qe) || Array.from(Qe).some((ee => ee != Qe[0]))) throw new Error("Invalid indent unit: " + JSON.stringify(ee[0]));
          return Qe
        }
      });

    function Le(ee) {
      let Qe = ee.facet(ze);
      return 9 == Qe.charCodeAt(0) ? ee.tabSize * Qe.length : Qe.length
    }

    function Te(ee, Qe) {
      let je = "",
        le = ee.tabSize,
        Me = ee.facet(ze)[0];
      if ("\t" == Me) {
        for (; Qe >= le;) je += "\t", Qe -= le;
        Me = " "
      }
      for (let ae = 0; ae < Qe; ae++) je += Me;
      return je
    }

    function Ue(ee, Qe) {
      ee instanceof ae.q && (ee = new qe(ee));
      for (let le of ee.state.facet(Be)) {
        let je = le(ee, Qe);
        if (void 0 !== je) return je
      }
      let je = fe(ee.state);
      return je.length >= Qe ? function(ee, Qe, je) {
        let le = Qe.resolveStack(je),
          Me = Qe.resolveInner(je, -1).resolve(je, 0).enterUnfinishedNodesBefore(je);
        if (Me != le.node) {
          let ee = [];
          for (let Qe = Me; Qe && !(Qe.from < le.node.from || Qe.to > le.node.to || Qe.from == le.node.from && Qe.type == le.node.type); Qe = Qe.parent) ee.push(Qe);
          for (let Qe = ee.length - 1; Qe >= 0; Qe--) le = {
            node: ee[Qe],
            next: le
          }
        }
        return We(le, ee, je)
      }(ee, je, Qe) : null
    }
    class qe {
      constructor(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.state = ee, this.options = Qe, this.unit = Le(ee)
      }
      lineAt(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          je = this.state.doc.lineAt(ee),
          {
            simulateBreak: le,
            simulateDoubleBreak: Me
          } = this.options;
        return null != le && le >= je.from && le <= je.to ? Me && le == ee ? {
          text: "",
          from: ee
        } : (Qe < 0 ? le < ee : le <= ee) ? {
          text: je.text.slice(le - je.from),
          from: le
        } : {
          text: je.text.slice(0, le - je.from),
          from: je.from
        } : je
      }
      textAfterPos(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        if (this.options.simulateDoubleBreak && ee == this.options.simulateBreak) return "";
        let {
          text: je,
          from: le
        } = this.lineAt(ee, Qe);
        return je.slice(ee - le, Math.min(je.length, ee + 100 - le))
      }
      column(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          {
            text: je,
            from: le
          } = this.lineAt(ee, Qe),
          Me = this.countColumn(je, ee - le),
          ae = this.options.overrideIndentation ? this.options.overrideIndentation(le) : -1;
        return ae > -1 && (Me += ae - this.countColumn(je, je.search(/\S|$/))), Me
      }
      countColumn(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ee.length;
        return (0, ae.Z)(ee, this.state.tabSize, Qe)
      }
      lineIndent(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          {
            text: je,
            from: le
          } = this.lineAt(ee, Qe),
          Me = this.options.overrideIndentation;
        if (Me) {
          let ee = Me(le);
          if (ee > -1) return ee
        }
        return this.countColumn(je, je.search(/\S|$/))
      }
      get simulatedBreak() {
        return this.options.simulateBreak || null
      }
    }
    const Je = new Me.k;

    function We(ee, Qe, je) {
      for (let le = ee; le; le = le.next) {
        let ee = Ce(le.node);
        if (ee) return ee(Ie.create(Qe, je, le))
      }
      return 0
    }

    function Ce(ee) {
      let Qe = ee.type.prop(Je);
      if (Qe) return Qe;
      let je, le = ee.firstChild;
      if (le && (je = le.type.prop(Me.k.closedBy))) {
        let Qe = ee.lastChild,
          le = Qe && je.indexOf(Qe.name) > -1;
        return ee => be(ee, !0, 1, void 0, le && ! function(ee) {
          return ee.pos == ee.options.simulateBreak && ee.options.simulateDoubleBreak
        }(ee) ? Qe.from : void 0)
      }
      return null == ee.parent ? ye : null
    }

    function ye() {
      return 0
    }
    class Ie extends qe {
      constructor(ee, Qe, je) {
        super(ee.state, ee.options), this.base = ee, this.pos = Qe, this.context = je
      }
      get node() {
        return this.context.node
      }
      static create(ee, Qe, je) {
        return new Ie(ee, Qe, je)
      }
      get textAfter() {
        return this.textAfterPos(this.pos)
      }
      get baseIndent() {
        return this.baseIndentFor(this.node)
      }
      baseIndentFor(ee) {
        let Qe = this.state.doc.lineAt(ee.from);
        for (;;) {
          let je = ee.resolve(Qe.from);
          for (; je.parent && je.parent.from == je.from;) je = je.parent;
          if (He(je, ee)) break;
          Qe = this.state.doc.lineAt(je.from)
        }
        return this.lineIndent(Qe.from)
      }
      continue () {
        return We(this.context.next, this.base, this.pos)
      }
    }

    function He(ee, Qe) {
      for (let je = Qe; je; je = je.parent)
        if (ee == je) return !0;
      return !1
    }

    function se(ee) {
      let {
        closing: Qe,
        align: je = !0,
        units: le = 1
      } = ee;
      return ee => be(ee, je, le, Qe)
    }

    function be(ee, Qe, je, le, Me) {
      let ae = ee.textAfter,
        Re = ae.match(/^\s*/)[0].length,
        ne = le && ae.slice(Re, Re + le.length) == le || Me == ee.pos + Re,
        Ye = Qe ? function(ee) {
          let Qe = ee.node,
            je = Qe.childAfter(Qe.from),
            le = Qe.lastChild;
          if (!je) return null;
          let Me = ee.options.simulateBreak,
            ae = ee.state.doc.lineAt(je.from),
            Re = null == Me || Me <= ae.from ? ae.to : Math.min(ae.to, Me);
          for (let ne = je.to;;) {
            let ee = Qe.childAfter(ne);
            if (!ee || ee == le) return null;
            if (!ee.type.isSkipped) {
              if (ee.from >= Re) return null;
              let Qe = /^ */.exec(ae.text.slice(je.to - ae.from))[0].length;
              return {
                from: je.from,
                to: je.to + Qe
              }
            }
            ne = ee.to
          }
        }(ee) : null;
      return Ye ? ne ? ee.column(Ye.from) : ee.column(Ye.to) : ee.baseIndent + (ne ? 0 : ee.unit * je)
    }
    const de = ee => ee.baseIndent;

    function ke() {
      let {
        except: ee,
        units: Qe = 1
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return je => {
        let le = ee && ee.test(je.textAfter);
        return je.baseIndent + (le ? 0 : Qe * je.unit)
      }
    }
    const Oe = 200;

    function Xe() {
      return ae.q.transactionFilter.of((ee => {
        if (!ee.docChanged || !ee.isUserEvent("input.type") && !ee.isUserEvent("input.complete")) return ee;
        let Qe = ee.startState.languageDataAt("indentOnInput", ee.startState.selection.main.head);
        if (!Qe.length) return ee;
        let je = ee.newDoc,
          {
            head: le
          } = ee.newSelection.main,
          Me = je.lineAt(le);
        if (le > Me.from + Oe) return ee;
        let ae = je.sliceString(Me.from, le);
        if (!Qe.some((ee => ee.test(ae)))) return ee;
        let {
          state: Re
        } = ee, ne = -1, Ye = [];
        for (let {
            head: re
          }
          of Re.selection.tN) {
          let ee = Re.doc.lineAt(re);
          if (ee.from == ne) continue;
          ne = ee.from;
          let Qe = Ue(Re, ee.from);
          if (null == Qe) continue;
          let je = /^\s*/.exec(ee.text)[0],
            le = Te(Re, Qe);
          je != le && Ye.push({
            from: ee.from,
            to: ee.from + je.length,
            insert: le
          })
        }
        return Ye.length ? [ee, {
          changes: Ye,
          sequential: !0
        }] : ee
      }))
    }
    const xe = ae.u.define(),
      Ee = new Me.k;

    function Ve(ee) {
      let Qe = ee.firstChild,
        je = ee.lastChild;
      return Qe && Qe.to < je.from ? {
        from: Qe.to,
        to: je.type.isError ? ee.to : je.from
      } : null
    }

    function ue(ee) {
      let Qe = ee.lastChild;
      return Qe && Qe.to == ee.to && Qe.type.isError
    }

    function Ze(ee, Qe, je) {
      for (let le of ee.facet(xe)) {
        let Me = le(ee, Qe, je);
        if (Me) return Me
      }
      return function(ee, Qe, je) {
        let le = fe(ee);
        if (le.length < je) return null;
        let Me = null;
        for (let ae = le.resolveStack(je, 1); ae; ae = ae.next) {
          let Re = ae.node;
          if (Re.to <= je || Re.from > je) continue;
          if (Me && Re.from < Qe) break;
          let ne = Re.type.prop(Ee);
          if (ne && (Re.to < le.length - 50 || le.length == ee.doc.length || !ue(Re))) {
            let le = ne(Re, ee);
            le && le.from <= je && le.from >= Qe && le.to > je && (Me = le)
          }
        }
        return Me
      }(ee, Qe, je)
    }

    function De(ee, Qe) {
      let je = Qe.mapPos(ee.from, 1),
        le = Qe.mapPos(ee.to, -1);
      return je >= le ? void 0 : {
        from: je,
        to: le
      }
    }
    const eQ = ae.K.define({
        map: De
      }),
      QQ = ae.K.define({
        map: De
      });

    function jQ(ee) {
      let Qe = [];
      for (let {
          head: je
        }
        of ee.state.selection.tN) Qe.some((ee => ee.from <= je && ee.to >= je)) || Qe.push(ee.lineBlockAt(je));
      return Qe
    }
    const lQ = ae.L.define({
      create: () => Re.e.none,
      update(ee, Qe) {
        Qe.isUserEvent("delete") && Qe.changes.iterChangedRanges(((Qe, je) => ee = MQ(ee, Qe, je))), ee = ee.map(Qe.changes);
        for (let je of Qe.effects)
          if (je.is(eQ) && !RQ(ee, je.value.from, je.value.to)) {
            let {
              preparePlaceholder: le
            } = Qe.state.facet(KQ), Me = le ? Re.e.replace({
              widget: new fQ(le(Qe.state, je.value))
            }) : wQ;
            ee = ee.update({
              add: [Me.range(je.value.from, je.value.to)]
            })
          } else je.is(QQ) && (ee = ee.update({
            filter: (ee, Qe) => je.value.from != ee || je.value.to != Qe,
            filterFrom: je.value.from,
            filterTo: je.value.to
          }));
        return Qe.selection && (ee = MQ(ee, Qe.selection.main.head)), ee
      },
      provide: ee => Re.m.Vl.from(ee),
      toJSON(ee, Qe) {
        let je = [];
        return ee.between(0, Qe.doc.length, ((ee, Qe) => {
          je.push(ee, Qe)
        })), je
      },
      fromJSON(ee) {
        if (!Array.isArray(ee) || ee.length % 2) throw new RangeError("Invalid JSON for fold state");
        let Qe = [];
        for (let je = 0; je < ee.length;) {
          let le = ee[je++],
            Me = ee[je++];
          if ("number" != typeof le || "number" != typeof Me) throw new RangeError("Invalid JSON for fold state");
          Qe.push(wQ.range(le, Me))
        }
        return Re.e.set(Qe, !0)
      }
    });

    function MQ(ee, Qe) {
      let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Qe,
        le = !1;
      return ee.between(Qe, je, ((ee, Me) => {
        ee < je && Me > Qe && (le = !0)
      })), le ? ee.update({
        filterFrom: Qe,
        filterTo: je,
        filter: (ee, le) => ee >= je || le <= Qe
      }) : ee
    }

    function aQ(ee, Qe, je) {
      var le;
      let Me = null;
      return null === (le = ee.field(lQ, !1)) || void 0 === le || le.between(Qe, je, ((ee, Qe) => {
        (!Me || Me.from > ee) && (Me = {
          from: ee,
          to: Qe
        })
      })), Me
    }

    function RQ(ee, Qe, je) {
      let le = !1;
      return ee.between(Qe, Qe, ((ee, Me) => {
        ee == Qe && Me == je && (le = !0)
      })), le
    }

    function nQ(ee, Qe) {
      return ee.field(lQ, !1) ? Qe : Qe.concat(ae.K.appendConfig.of(iQ()))
    }

    function YQ(ee, Qe) {
      let je = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
        le = ee.state.doc.lineAt(Qe.from).number,
        Me = ee.state.doc.lineAt(Qe.to).number;
      return Re.m.announce.of(`${ee.state.phrase(je?"Folded lines":"Unfolded lines")} ${le} ${ee.state.phrase("to")} ${Me}.`)
    }
    const rQ = [{
        key: "Ctrl-Shift-[",
        mac: "Cmd-Alt-[",
        run: ee => {
          for (let Qe of jQ(ee)) {
            let je = Ze(ee.state, Qe.from, Qe.to);
            if (je) return ee.dispatch({
              effects: nQ(ee.state, [eQ.of(je), YQ(ee, je)])
            }), !0
          }
          return !1
        }
      }, {
        key: "Ctrl-Shift-]",
        mac: "Cmd-Alt-]",
        run: ee => {
          if (!ee.state.field(lQ, !1)) return !1;
          let Qe = [];
          for (let je of jQ(ee)) {
            let le = aQ(ee.state, je.from, je.to);
            le && Qe.push(QQ.of(le), YQ(ee, le, !1))
          }
          return Qe.length && ee.dispatch({
            effects: Qe
          }), Qe.length > 0
        }
      }, {
        key: "Ctrl-Alt-[",
        run: ee => {
          let {
            state: Qe
          } = ee, je = [];
          for (let le = 0; le < Qe.doc.length;) {
            let Me = ee.lineBlockAt(le),
              ae = Ze(Qe, Me.from, Me.to);
            ae && je.push(eQ.of(ae)), le = (ae ? ee.lineBlockAt(ae.to) : Me).to + 1
          }
          return je.length && ee.dispatch({
            effects: nQ(ee.state, je)
          }), !!je.length
        }
      }, {
        key: "Ctrl-Alt-]",
        run: ee => {
          let Qe = ee.state.field(lQ, !1);
          if (!Qe || !Qe.size) return !1;
          let je = [];
          return Qe.between(0, ee.state.doc.length, ((ee, Qe) => {
            je.push(QQ.of({
              from: ee,
              to: Qe
            }))
          })), ee.dispatch({
            effects: je
          }), !0
        }
      }],
      oQ = {
        placeholderDOM: null,
        preparePlaceholder: null,
        placeholderText: "\u2026"
      },
      KQ = ae.u.define({
        combine: ee => (0, ae.X)(ee, oQ)
      });

    function iQ(ee) {
      let Qe = [lQ, pQ];
      return ee && Qe.push(KQ.of(ee)), Qe
    }

    function AQ(ee, Qe) {
      let {
        state: je
      } = ee, le = je.facet(KQ), Me = Qe => {
        let je = ee.lineBlockAt(ee.posAtDOM(Qe.target)),
          le = aQ(ee.state, je.from, je.to);
        le && ee.dispatch({
          effects: QQ.of(le)
        }), Qe.preventDefault()
      };
      if (le.placeholderDOM) return le.placeholderDOM(ee, Me, Qe);
      let ae = document.createElement("span");
      return ae.textContent = le.placeholderText, ae.setAttribute("aria-label", je.phrase("folded code")), ae.title = je.phrase("unfold"), ae.className = "cm-foldPlaceholder", ae.onclick = Me, ae
    }
    const wQ = Re.e.replace({
      widget: new class extends Re.w {
        toDOM(ee) {
          return AQ(ee, null)
        }
      }
    });
    class fQ extends Re.w {
      constructor(ee) {
        super(), this.value = ee
      }
      eq(ee) {
        return this.value == ee.value
      }
      toDOM(ee) {
        return AQ(ee, this.value)
      }
    }
    const NQ = {
      openText: "\u2304",
      closedText: "\u203a",
      markerDOM: null,
      domEventHandlers: {},
      foldingChanged: () => !1
    };
    class PQ extends Re.q {
      constructor(ee, Qe) {
        super(), this.config = ee, this.open = Qe
      }
      eq(ee) {
        return this.config == ee.config && this.open == ee.open
      }
      toDOM(ee) {
        if (this.config.markerDOM) return this.config.markerDOM(this.open);
        let Qe = document.createElement("span");
        return Qe.textContent = this.open ? this.config.openText : this.config.closedText, Qe.title = ee.state.phrase(this.open ? "Fold line" : "Unfold line"), Qe
      }
    }

    function mQ() {
      let ee = {
          ...NQ,
          ...arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}
        },
        Qe = new PQ(ee, !0),
        je = new PQ(ee, !1),
        le = Re.u.fromClass(class {
          constructor(ee) {
            this.from = ee.viewport.from, this.markers = this.buildMarkers(ee)
          }
          update(Qe) {
            (Qe.docChanged || Qe.viewportChanged || Qe.startState.facet(ge) != Qe.state.facet(ge) || Qe.startState.field(lQ, !1) != Qe.state.field(lQ, !1) || fe(Qe.startState) != fe(Qe.state) || ee.foldingChanged(Qe)) && (this.markers = this.buildMarkers(Qe.view))
          }
          buildMarkers(ee) {
            let le = new ae.B;
            for (let Me of ee.viewportLineBlocks) {
              let ae = aQ(ee.state, Me.from, Me.to) ? je : Ze(ee.state, Me.from, Me.to) ? Qe : null;
              ae && le.add(Me.from, Me.from, ae)
            }
            return le.finish()
          }
        }),
        {
          domEventHandlers: Me
        } = ee;
      return [le, (0, Re.O)({
        class: "cm-foldGutter",
        markers(ee) {
          var Qe;
          return (null === (Qe = ee.plugin(le)) || void 0 === Qe ? void 0 : Qe.markers) || ae.D.empty
        },
        initialSpacer: () => new PQ(ee, !1),
        domEventHandlers: {
          ...Me,
          click: (ee, Qe, je) => {
            if (Me.click && Me.click(ee, Qe, je)) return !0;
            let le = aQ(ee.state, Qe.from, Qe.to);
            if (le) return ee.dispatch({
              effects: QQ.of(le)
            }), !0;
            let ae = Ze(ee.state, Qe.from, Qe.to);
            return !!ae && (ee.dispatch({
              effects: eQ.of(ae)
            }), !0)
          }
        }
      }), iQ()]
    }
    const pQ = Re.m.baseTheme({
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
    class cQ {
      constructor(ee, Qe) {
        let je;

        function le(ee) {
          let Qe = Ye.d.newName();
          return (je || (je = Object.create(null)))["." + Qe] = ee, Qe
        }
        this.specs = ee;
        const Me = "string" == typeof Qe.all ? Qe.all : Qe.all ? le(Qe.all) : void 0,
          ae = Qe.scope;
        this.scope = ae instanceof ie ? ee => ee.prop(re) == ae.data : ae ? ee => ee == ae : void 0, this.style = (0, ne.j)(ee.map((ee => ({
          tag: ee.tag,
          class: ee.class || le(Object.assign({}, ee, {
            tag: null
          }))
        }))), {
          all: Me
        }).style, this.module = je ? new Ye.d(je) : null, this.themeType = Qe.themeType
      }
      static define(ee, Qe) {
        return new cQ(ee, Qe || {})
      }
    }
    const vQ = ae.u.define(),
      SQ = ae.u.define({
        combine: ee => ee.length ? [ee[0]] : null
      });

    function hQ(ee) {
      let Qe = ee.facet(vQ);
      return Qe.length ? Qe : ee.facet(SQ)
    }

    function GQ(ee, Qe) {
      let je, le = [gQ];
      return ee instanceof cQ && (ee.module && le.push(Re.m.styleModule.of(ee.module)), je = ee.themeType), (null === Qe || void 0 === Qe ? void 0 : Qe.fallback) ? le.push(SQ.of(ee)) : je ? le.push(vQ.computeN([Re.m.darkTheme], (Qe => Qe.facet(Re.m.darkTheme) == ("dark" == je) ? [ee] : []))) : le.push(vQ.of(ee)), le
    }
    class FQ {
      constructor(ee) {
        this.markCache = Object.create(null), this.tree = fe(ee.state), this.Vl = this.buildDeco(ee, hQ(ee.state)), this.decoratedTo = ee.viewport.to
      }
      update(ee) {
        let Qe = fe(ee.state),
          je = hQ(ee.state),
          le = je != hQ(ee.startState),
          {
            viewport: Me
          } = ee.view,
          ae = ee.changes.mapPos(this.decoratedTo, 1);
        Qe.length < Me.to && !le && Qe.type == this.tree.type && ae >= Me.to ? (this.Vl = this.Vl.map(ee.changes), this.decoratedTo = ae) : (Qe != this.tree || ee.viewportChanged || le) && (this.tree = Qe, this.Vl = this.buildDeco(ee.view, je), this.decoratedTo = Me.to)
      }
      buildDeco(ee, Qe) {
        if (!Qe || !this.tree.length) return Re.e.none;
        let je = new ae.B;
        for (let {
            from: le,
            to: Me
          }
          of ee.ale)(0, ne.d)(this.tree, Qe, ((ee, Qe, le) => {
          je.add(ee, Qe, this.markCache[le] || (this.markCache[le] = Re.e.mark({
            class: le
          })))
        }), le, Me);
        return je.finish()
      }
    }
    const gQ = ae.y.high(Re.u.fromClass(FQ, {
        Vl: ee => ee.Vl
      })),
      tQ = cQ.define([{
        tag: ne.k.meta,
        color: "#404740"
      }, {
        tag: ne.k.link,
        textDecoration: "underline"
      }, {
        tag: ne.k.heading,
        textDecoration: "underline",
        fontWeight: "bold"
      }, {
        tag: ne.k.emphasis,
        fontStyle: "italic"
      }, {
        tag: ne.k.strong,
        fontWeight: "bold"
      }, {
        tag: ne.k.strikethrough,
        textDecoration: "line-through"
      }, {
        tag: ne.k.keyword,
        color: "#708"
      }, {
        tag: [ne.k.atom, ne.k.bool, ne.k.url, ne.k.contentSeparator, ne.k.labelName],
        color: "#219"
      }, {
        tag: [ne.k.literal, ne.k.inserted],
        color: "#164"
      }, {
        tag: [ne.k.string, ne.k.deleted],
        color: "#a11"
      }, {
        tag: [ne.k.regexp, ne.k.escape, ne.k.special(ne.k.string)],
        color: "#e40"
      }, {
        tag: ne.k.definition(ne.k.variableName),
        color: "#00f"
      }, {
        tag: ne.k.local(ne.k.variableName),
        color: "#30a"
      }, {
        tag: [ne.k.typeName, ne.k.namespace],
        color: "#085"
      }, {
        tag: ne.k.className,
        color: "#167"
      }, {
        tag: [ne.k.special(ne.k.variableName), ne.k.macroName],
        color: "#256"
      }, {
        tag: ne.k.definition(ne.k.propertyName),
        color: "#00c"
      }, {
        tag: ne.k.comment,
        color: "#940"
      }, {
        tag: ne.k.invalid,
        color: "#f00"
      }]),
      BQ = Re.m.baseTheme({
        "&.cm-focused .cm-matchingBracket": {
          backgroundColor: "#328c8252"
        },
        "&.cm-focused .cm-nonmatchingBracket": {
          backgroundColor: "#bb555544"
        }
      }),
      zQ = 1e4,
      LQ = "()[]{}",
      TQ = ae.u.define({
        combine: ee => (0, ae.X)(ee, {
          afterCursor: !0,
          brackets: LQ,
          maxScanDistance: zQ,
          renderMatch: JQ
        })
      }),
      UQ = Re.e.mark({
        class: "cm-matchingBracket"
      }),
      qQ = Re.e.mark({
        class: "cm-nonmatchingBracket"
      });

    function JQ(ee) {
      let Qe = [],
        je = ee.matched ? UQ : qQ;
      return Qe.push(je.range(ee.start.from, ee.start.to)), ee.end && Qe.push(je.range(ee.end.from, ee.end.to)), Qe
    }

    function WQ(ee) {
      let Qe = [],
        je = ee.facet(TQ);
      for (let le of ee.selection.tN) {
        if (!le.empty) continue;
        let Me = bQ(ee, le.head, -1, je) || le.head > 0 && bQ(ee, le.head - 1, 1, je) || je.afterCursor && (bQ(ee, le.head, 1, je) || le.head < ee.doc.length && bQ(ee, le.head + 1, -1, je));
        Me && (Qe = Qe.concat(je.renderMatch(Me, ee)))
      }
      return Re.e.set(Qe, !0)
    }
    const CQ = [Re.u.fromClass(class {
      constructor(ee) {
        this.paused = !1, this.Vl = WQ(ee.state)
      }
      update(ee) {
        (ee.docChanged || ee.selectionSet || this.paused) && (ee.view.composing ? (this.Vl = this.Vl.map(ee.changes), this.paused = !0) : (this.Vl = WQ(ee.state), this.paused = !1))
      }
    }, {
      Vl: ee => ee.Vl
    }), BQ];

    function yQ() {
      let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [TQ.of(ee), CQ]
    }
    const IQ = new Me.k;

    function HQ(ee, Qe, je) {
      let le = ee.prop(Qe < 0 ? Me.k.openedBy : Me.k.closedBy);
      if (le) return le;
      if (1 == ee.name.length) {
        let le = je.indexOf(ee.name);
        if (le > -1 && le % 2 == (Qe < 0 ? 1 : 0)) return [je[le + Qe]]
      }
      return null
    }

    function sQ(ee) {
      let Qe = ee.type.prop(IQ);
      return Qe ? Qe(ee.node) : ee
    }

    function bQ(ee, Qe, je) {
      let le = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
        Me = le.maxScanDistance || zQ,
        ae = le.brackets || LQ,
        Re = fe(ee),
        ne = Re.resolveInner(Qe, je);
      for (let Ye = ne; Ye; Ye = Ye.parent) {
        let le = HQ(Ye.type, je, ae);
        if (le && Ye.from < Ye.to) {
          let Me = sQ(Ye);
          if (Me && (je > 0 ? Qe >= Me.from && Qe < Me.to : Qe > Me.from && Qe <= Me.to)) return dQ(ee, Qe, je, Ye, Me, le, ae)
        }
      }
      return function(ee, Qe, je, le, Me, ae, Re) {
        if (je < 0 ? !Qe : Qe == ee.doc.length) return null;
        let ne = je < 0 ? ee.sliceDoc(Qe - 1, Qe) : ee.sliceDoc(Qe, Qe + 1),
          Ye = Re.indexOf(ne);
        if (Ye < 0 || Ye % 2 == 0 != je > 0) return null;
        let re = {
            from: je < 0 ? Qe - 1 : Qe,
            to: je > 0 ? Qe + 1 : Qe
          },
          oe = ee.doc.iterRange(Qe, je > 0 ? ee.doc.length : 0),
          Ke = 0;
        for (let ie = 0; !oe.next().done && ie <= ae;) {
          let ee = oe.value;
          je < 0 && (ie += ee.length);
          let ae = Qe + ie * je;
          for (let Qe = je > 0 ? 0 : ee.length - 1, ne = je > 0 ? ee.length : -1; Qe != ne; Qe += je) {
            let ne = Re.indexOf(ee[Qe]);
            if (!(ne < 0 || le.resolveInner(ae + Qe, 1).type != Me))
              if (ne % 2 == 0 == je > 0) Ke++;
              else {
                if (1 == Ke) return {
                  start: re,
                  end: {
                    from: ae + Qe,
                    to: ae + Qe + 1
                  },
                  matched: ne >> 1 == Ye >> 1
                };
                Ke--
              }
          }
          je > 0 && (ie += ee.length)
        }
        return oe.done ? {
          start: re,
          matched: !1
        } : null
      }(ee, Qe, je, Re, ne.type, Me, ae)
    }

    function dQ(ee, Qe, je, le, Me, ae, Re) {
      let ne = le.parent,
        Ye = {
          from: Me.from,
          to: Me.to
        },
        re = 0,
        oe = null === ne || void 0 === ne ? void 0 : ne.cursor();
      if (oe && (je < 0 ? oe.childBefore(le.from) : oe.childAfter(le.to)))
        do {
          if (je < 0 ? oe.to <= le.from : oe.from >= le.to) {
            if (0 == re && ae.indexOf(oe.type.name) > -1 && oe.from < oe.to) {
              let ee = sQ(oe);
              return {
                start: Ye,
                end: ee ? {
                  from: ee.from,
                  to: ee.to
                } : void 0,
                matched: !0
              }
            }
            if (HQ(oe.type, je, Re)) re++;
            else if (HQ(oe.type, -je, Re)) {
              if (0 == re) {
                let ee = sQ(oe);
                return {
                  start: Ye,
                  end: ee && ee.from < ee.to ? {
                    from: ee.from,
                    to: ee.to
                  } : void 0,
                  matched: !1
                }
              }
              re--
            }
          }
        } while (je < 0 ? oe.prevSibling() : oe.nextSibling());
      return {
        start: Ye,
        matched: !1
      }
    }
    const kQ = Object.create(null),
      OQ = [Me.s.none],
      XQ = [],
      xQ = Object.create(null),
      EQ = Object.create(null);
    for (let [ZQ, DQ] of [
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
      ]) EQ[ZQ] = uQ(kQ, DQ);

    function VQ(ee, Qe) {
      XQ.indexOf(ee) > -1 || (XQ.push(ee), console.warn(Qe))
    }

    function uQ(ee, Qe) {
      let je = [];
      for (let Me of Qe.split(" ")) {
        let Qe = [];
        for (let je of Me.split(".")) {
          let le = ee[je] || ne.k[je];
          le ? "function" == typeof le ? Qe.length ? Qe = Qe.map(le) : VQ(je, `Modifier ${je} used at start of tag`) : Qe.length ? VQ(je, `Tag ${je} used as modifier`) : Qe = Array.isArray(le) ? le : [le] : VQ(je, `Unknown highlighting tag ${je}`)
        }
        for (let ee of Qe) je.push(ee)
      }
      if (!je.length) return 0;
      let le = Qe.replace(/ /g, "_"),
        ae = le + " " + je.map((ee => ee.id)),
        Re = xQ[ae];
      if (Re) return Re.id;
      let Ye = xQ[ae] = Me.s.define({
        id: OQ.length,
        name: le,
        props: [(0, ne.g)({
          [le]: je
        })]
      });
      return OQ.push(Ye), Ye.id
    }
    Re.i.RTL, Re.i.LTR
  },
  57016: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => pe,
      f: () => he
    });
    var le = je(56960),
      Me = je(56957),
      ae = je(56971);
    class Re {
      constructor(ee, Qe, je) {
        this.from = ee, this.to = Qe, this.diagnostic = je
      }
    }
    class ne {
      constructor(ee, Qe, je) {
        this.diagnostics = ee, this.panel = Qe, this.selected = je
      }
      static init(ee, Qe, je) {
        let ae = je.facet(ve).markerFilter;
        ae && (ee = ae(ee, je));
        let Re = ee.slice().sort(((ee, Qe) => ee.from - Qe.from || ee.to - Qe.to)),
          re = new Me.B,
          oe = [],
          Ke = 0,
          ie = je.doc.iter(),
          Ae = 0,
          we = je.doc.length;
        for (let Me = 0;;) {
          let ee, Qe, je = Me == Re.length ? null : Re[Me];
          if (!je && !oe.length) break;
          if (oe.length) ee = Ke, Qe = oe.reduce(((ee, Qe) => Math.min(ee, Qe.to)), je && je.from > ee ? je.from : 1e8);
          else {
            if (ee = je.from, ee > we) break;
            Qe = je.to, oe.push(je), Me++
          }
          for (; Me < Re.length;) {
            let je = Re[Me];
            if (je.from != ee || !(je.to > je.from || je.to == ee)) {
              Qe = Math.min(je.from, Qe);
              break
            }
            oe.push(je), Me++, Qe = Math.min(je.to, Qe)
          }
          Qe = Math.min(Qe, we);
          let ae = !1;
          if (oe.some((je => je.from == ee && (je.to == Qe || Qe == we))) && (ae = ee == Qe, !ae && Qe - ee < 10)) {
            let je = ee - (Ae + ie.value.length);
            je > 0 && (ie.next(je), Ae = ee);
            for (let le = ee;;) {
              if (le >= Qe) {
                ae = !0;
                break
              }
              if (!ie.lineBreak && Ae + ie.value.length > le) break;
              le = Ae + ie.value.length, Ae += ie.value.length, ie.next()
            }
          }
          let ne = qe(oe);
          if (ae) re.add(ee, ee, le.e.widget({
            widget: new ge(ne),
            diagnostics: oe.slice()
          }));
          else {
            let je = oe.reduce(((ee, Qe) => Qe.markClass ? ee + " " + Qe.markClass : ee), "");
            re.add(ee, Qe, le.e.mark({
              class: "cm-lintRange cm-lintRange-" + ne + je,
              diagnostics: oe.slice(),
              inclusiveEnd: oe.some((ee => ee.to > Qe))
            }))
          }
          if (Ke = Qe, Ke == we) break;
          for (let le = 0; le < oe.length; le++) oe[le].to <= Ke && oe.splice(le--, 1)
        }
        let fe = re.finish();
        return new ne(fe, Qe, Ye(fe))
      }
    }

    function Ye(ee) {
      let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        le = null;
      return ee.between(je, 1e9, ((ee, je, Me) => {
        let {
          spec: ae
        } = Me;
        if (!(Qe && ae.diagnostics.indexOf(Qe) < 0))
          if (le) {
            if (ae.diagnostics.indexOf(le.diagnostic) < 0) return !1;
            le = new Re(le.from, je, le.diagnostic)
          } else le = new Re(ee, je, Qe || ae.diagnostics[0])
      })), le
    }

    function re(ee, Qe) {
      let je = Qe.pos,
        le = Qe.end || je,
        Me = ee.state.facet(ve).hideOn(ee, je, le);
      if (null != Me) return Me;
      let ae = ee.startState.doc.lineAt(Qe.pos);
      return !(!ee.effects.some((ee => ee.is(Ke))) && !ee.changes.touchesRange(ae.from, Math.max(ae.to, le)))
    }

    function oe(ee, Qe) {
      return ee.field(we, !1) ? Qe : Qe.concat(Me.K.appendConfig.of(Je))
    }
    const Ke = Me.K.define(),
      ie = Me.K.define(),
      Ae = Me.K.define(),
      we = Me.L.define({
        create: () => new ne(le.e.none, null, null),
        update(ee, Qe) {
          if (Qe.docChanged && ee.diagnostics.size) {
            let je = ee.diagnostics.map(Qe.changes),
              le = null,
              Me = ee.panel;
            if (ee.selected) {
              let Me = Qe.changes.mapPos(ee.selected.from, 1);
              le = Ye(je, ee.selected.diagnostic, Me) || Ye(je, null, Me)
            }!je.size && Me && Qe.state.facet(ve).autoPanel && (Me = null), ee = new ne(je, Me, le)
          }
          for (let je of Qe.effects)
            if (je.is(Ke)) {
              let le = Qe.state.facet(ve).autoPanel ? je.value.length ? Be.open : null : ee.panel;
              ee = ne.init(je.value, le, Qe.state)
            } else je.is(ie) ? ee = new ne(ee.diagnostics, je.value ? Be.open : null, ee.selected) : je.is(Ae) && (ee = new ne(ee.diagnostics, ee.panel, je.value));
          return ee
        },
        provide: ee => [le.kb.from(ee, (ee => ee.panel)), le.m.Vl.from(ee, (ee => ee.diagnostics))]
      });
    const fe = le.e.mark({
      class: "cm-lintRange cm-lintRange-active"
    });

    function Ne(ee, Qe, je) {
      let le, {
          diagnostics: Me
        } = ee.state.field(we),
        ae = -1,
        Re = -1;
      Me.between(Qe - (je < 0 ? 1 : 0), Qe + (je > 0 ? 1 : 0), ((ee, Me, ne) => {
        let {
          spec: Ye
        } = ne;
        if (Qe >= ee && Qe <= Me && (ee == Me || (Qe > ee || je > 0) && (Qe < Me || je < 0))) return le = Ye.diagnostics, ae = ee, Re = Me, !1
      }));
      let ne = ee.state.facet(ve).tooltipFilter;
      return le && ne && (le = ne(le, ee.state)), le ? {
        pos: ae,
        end: Re,
        above: ee.state.doc.lineAt(ae).to < Re,
        create: () => ({
          dom: Pe(ee, le)
        })
      } : null
    }

    function Pe(ee, Qe) {
      return (0, ae.c)("ul", {
        class: "cm-tooltip-lint"
      }, Qe.map((Qe => Fe(ee, Qe, !1))))
    }
    const me = ee => {
        let Qe = ee.state.field(we, !1);
        return !(!Qe || !Qe.panel) && (ee.dispatch({
          effects: ie.of(!1)
        }), !0)
      },
      pe = [{
        key: "Mod-Shift-m",
        run: ee => {
          let Qe = ee.state.field(we, !1);
          Qe && Qe.panel || ee.dispatch({
            effects: oe(ee.state, [ie.of(!0)])
          });
          let je = (0, le.G)(ee, Be.open);
          return je && je.dom.querySelector(".cm-panel-lint ul").focus(), !0
        },
        preventDefault: !0
      }, {
        key: "F8",
        run: ee => {
          let Qe = ee.state.field(we, !1);
          if (!Qe) return !1;
          let je = ee.state.selection.main,
            le = Ye(Qe.diagnostics, null, je.to + 1);
          return !(!le && (le = Ye(Qe.diagnostics, null, 0), !le || le.from == je.from && le.to == je.to)) && (ee.dispatch({
            selection: {
              anchor: le.from,
              head: le.to
            },
            scrollIntoView: !0
          }), !0)
        }
      }],
      ce = le.u.fromClass(class {
        constructor(ee) {
          this.view = ee, this.timeout = -1, this.set = !0;
          let {
            delay: Qe
          } = ee.state.facet(ve);
          this.lintTime = Date.now() + Qe, this.run = this.run.bind(this), this.timeout = setTimeout(this.run, Qe)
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
              sources: Qe
            } = ee.facet(ve);
            Qe.length && function(ee, Qe, je) {
              let le = [],
                Me = -1;
              for (let ae of ee) ae.then((je => {
                le.push(je), clearTimeout(Me), le.length == ee.length ? Qe(le) : Me = setTimeout((() => Qe(le)), 200)
              }), je)
            }(Qe.map((ee => Promise.resolve(ee(this.view)))), (Qe => {
              this.view.state.doc == ee.doc && this.view.dispatch(function(ee, Qe) {
                return {
                  effects: oe(ee, [Ke.of(Qe)])
                }
              }(this.view.state, Qe.reduce(((ee, Qe) => ee.concat(Qe)))))
            }), (ee => {
              (0, le._)(this.view.state, ee)
            }))
          }
        }
        update(ee) {
          let Qe = ee.state.facet(ve);
          (ee.docChanged || Qe != ee.startState.facet(ve) || Qe.needsRefresh && Qe.needsRefresh(ee)) && (this.lintTime = Date.now() + Qe.delay, this.set || (this.set = !0, this.timeout = setTimeout(this.run, Qe.delay)))
        }
        force() {
          this.set && (this.lintTime = Date.now(), this.run())
        }
        destroy() {
          clearTimeout(this.timeout)
        }
      });
    const ve = Me.u.define({
      combine: ee => ({
        sources: ee.map((ee => ee.source)).filter((ee => null != ee)),
        ...(0, Me.X)(ee.map((ee => ee.config)), {
          delay: 750,
          markerFilter: null,
          tooltipFilter: null,
          needsRefresh: null,
          hideOn: () => null
        }, {
          delay: Math.max,
          markerFilter: Se,
          tooltipFilter: Se,
          needsRefresh: (ee, Qe) => ee ? Qe ? je => ee(je) || Qe(je) : ee : Qe,
          hideOn: (ee, Qe) => ee ? Qe ? (je, le, Me) => ee(je, le, Me) || Qe(je, le, Me) : ee : Qe,
          autoPanel: (ee, Qe) => ee || Qe
        })
      })
    });

    function Se(ee, Qe) {
      return ee ? Qe ? (je, le) => Qe(ee(je, le), le) : ee : Qe
    }

    function he(ee) {
      let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      return [ve.of({
        source: ee,
        config: Qe
      }), ce, Je]
    }

    function Ge(ee) {
      let Qe = [];
      if (ee) ee: for (let {
          name: je
        }
        of ee) {
        for (let ee = 0; ee < je.length; ee++) {
          let le = je[ee];
          if (/[a-zA-Z]/.test(le) && !Qe.some((ee => ee.toLowerCase() == le.toLowerCase()))) {
            Qe.push(le);
            continue ee
          }
        }
        Qe.push("")
      }
      return Qe
    }

    function Fe(ee, Qe, je) {
      var le;
      let Me = je ? Ge(Qe.actions) : [];
      return (0, ae.c)("li", {
        class: "cm-diagnostic cm-diagnostic-" + Qe.severity
      }, (0, ae.c)("span", {
        class: "cm-diagnosticText"
      }, Qe.renderMessage ? Qe.renderMessage(ee) : Qe.message), null === (le = Qe.actions) || void 0 === le ? void 0 : le.map(((je, le) => {
        let Re = !1,
          ne = le => {
            if (le.preventDefault(), Re) return;
            Re = !0;
            let Me = Ye(ee.state.field(we).diagnostics, Qe);
            Me && je.apply(ee, Me.from, Me.to)
          },
          {
            name: re
          } = je,
          oe = Me[le] ? re.indexOf(Me[le]) : -1,
          Ke = oe < 0 ? re : [re.slice(0, oe), (0, ae.c)("u", re.slice(oe, oe + 1)), re.slice(oe + 1)],
          ie = je.markClass ? " " + je.markClass : "";
        return (0, ae.c)("button", {
          type: "button",
          class: "cm-diagnosticAction" + ie,
          onclick: ne,
          onmousedown: ne,
          "aria-label": ` Action: ${re}${oe<0?"":` (access key "${Me[le]})"`}.`
        }, Ke)
      })), Qe.source && (0, ae.c)("div", {
        class: "cm-diagnosticSource"
      }, Qe.source))
    }
    class ge extends le.w {
      constructor(ee) {
        super(), this.sev = ee
      }
      eq(ee) {
        return ee.sev == this.sev
      }
      toDOM() {
        return (0, ae.c)("span", {
          class: "cm-lintPoint cm-lintPoint-" + this.sev
        })
      }
    }
    class te {
      constructor(ee, Qe) {
        this.diagnostic = Qe, this.id = "item_" + Math.floor(4294967295 * Math.random()).toString(16), this.dom = Fe(ee, Qe, !0), this.dom.id = this.id, this.dom.setAttribute("role", "option")
      }
    }
    class Be {
      constructor(ee) {
        this.view = ee, this.items = [];
        this.list = (0, ae.c)("ul", {
          tabIndex: 0,
          role: "listbox",
          "aria-label": this.view.state.phrase("Diagnostics"),
          onkeydown: Qe => {
            if (!(Qe.ctrlKey || Qe.altKey || Qe.metaKey)) {
              if (27 == Qe.keyCode) me(this.view), this.view.focus();
              else if (38 == Qe.keyCode || 33 == Qe.keyCode) this.moveSelection((this.selectedIndex - 1 + this.items.length) % this.items.length);
              else if (40 == Qe.keyCode || 34 == Qe.keyCode) this.moveSelection((this.selectedIndex + 1) % this.items.length);
              else if (36 == Qe.keyCode) this.moveSelection(0);
              else if (35 == Qe.keyCode) this.moveSelection(this.items.length - 1);
              else if (13 == Qe.keyCode) this.view.focus();
              else {
                if (!(Qe.keyCode >= 65 && Qe.keyCode <= 90 && this.selectedIndex >= 0)) return;
                {
                  let {
                    diagnostic: je
                  } = this.items[this.selectedIndex], le = Ge(je.actions);
                  for (let Me = 0; Me < le.length; Me++)
                    if (le[Me].toUpperCase().charCodeAt(0) == Qe.keyCode) {
                      let Qe = Ye(this.view.state.field(we).diagnostics, je);
                      Qe && je.actions[Me].apply(ee, Qe.from, Qe.to)
                    }
                }
              }
              Qe.preventDefault()
            }
          },
          onclick: ee => {
            for (let Qe = 0; Qe < this.items.length; Qe++) this.items[Qe].dom.contains(ee.target) && this.moveSelection(Qe)
          }
        }), this.dom = (0, ae.c)("div", {
          class: "cm-panel-lint"
        }, this.list, (0, ae.c)("button", {
          type: "button",
          name: "close",
          "aria-label": this.view.state.phrase("close"),
          onclick: () => me(this.view)
        }, "\xd7")), this.update()
      }
      get selectedIndex() {
        let ee = this.view.state.field(we).selected;
        if (!ee) return -1;
        for (let Qe = 0; Qe < this.items.length; Qe++)
          if (this.items[Qe].diagnostic == ee.diagnostic) return Qe;
        return -1
      }
      update() {
        let {
          diagnostics: ee,
          selected: Qe
        } = this.view.state.field(we), je = 0, le = !1, Me = null, ae = new Set;
        for (ee.between(0, this.view.state.doc.length, ((ee, Re, ne) => {
            let {
              spec: Ye
            } = ne;
            for (let re of Ye.diagnostics) {
              if (ae.has(re)) continue;
              ae.add(re);
              let ee, Re = -1;
              for (let Qe = je; Qe < this.items.length; Qe++)
                if (this.items[Qe].diagnostic == re) {
                  Re = Qe;
                  break
                } Re < 0 ? (ee = new te(this.view, re), this.items.splice(je, 0, ee), le = !0) : (ee = this.items[Re], Re > je && (this.items.splice(je, Re - je), le = !0)), Qe && ee.diagnostic == Qe.diagnostic ? ee.dom.hasAttribute("aria-selected") || (ee.dom.setAttribute("aria-selected", "true"), Me = ee) : ee.dom.hasAttribute("aria-selected") && ee.dom.removeAttribute("aria-selected"), je++
            }
          })); je < this.items.length && !(1 == this.items.length && this.items[0].diagnostic.from < 0);) le = !0, this.items.pop();
        0 == this.items.length && (this.items.push(new te(this.view, {
          from: -1,
          to: -1,
          severity: "info",
          message: this.view.state.phrase("No diagnostics")
        })), le = !0), Me ? (this.list.setAttribute("aria-activedescendant", Me.id), this.view.requestMeasure({
          key: this,
          read: () => ({
            sel: Me.dom.getBoundingClientRect(),
            panel: this.list.getBoundingClientRect()
          }),
          write: ee => {
            let {
              sel: Qe,
              panel: je
            } = ee, le = je.height / this.list.offsetHeight;
            Qe.top < je.top ? this.list.scrollTop -= (je.top - Qe.top) / le : Qe.bottom > je.bottom && (this.list.scrollTop += (Qe.bottom - je.bottom) / le)
          }
        })) : this.selectedIndex < 0 && this.list.removeAttribute("aria-activedescendant"), le && this.sync()
      }
      sync() {
        let ee = this.list.firstChild;

        function Qe() {
          let Qe = ee;
          ee = Qe.nextSibling, Qe.remove()
        }
        for (let je of this.items)
          if (je.dom.parentNode == this.list) {
            for (; ee != je.dom;) Qe();
            ee = je.dom.nextSibling
          } else this.list.insertBefore(je.dom, ee);
        for (; ee;) Qe()
      }
      moveSelection(ee) {
        if (this.selectedIndex < 0) return;
        let Qe = Ye(this.view.state.field(we).diagnostics, this.items[ee].diagnostic);
        Qe && this.view.dispatch({
          selection: {
            anchor: Qe.from,
            head: Qe.to
          },
          scrollIntoView: !0,
          effects: Ae.of(Qe)
        })
      }
      static open(ee) {
        return new Be(ee)
      }
    }

    function ze(ee) {
      return `url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" ${arguments.length>1&&void 0!==arguments[1]?arguments[1]:'viewBox="0 0 40 40"'}>${encodeURIComponent(ee)}</svg>')`
    }

    function Le(ee) {
      return ze(`<path d="m0 2.5 l2 -1.5 l1 0 l2 1.5 l1 0" stroke="${ee}" fill="none" stroke-width=".7"/>`, 'width="6" height="3"')
    }
    const Te = le.m.baseTheme({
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
        backgroundImage: Le("#d11")
      },
      ".cm-lintRange-warning": {
        backgroundImage: Le("orange")
      },
      ".cm-lintRange-info": {
        backgroundImage: Le("#999")
      },
      ".cm-lintRange-hint": {
        backgroundImage: Le("#66d")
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

    function Ue(ee) {
      return "error" == ee ? 4 : "warning" == ee ? 3 : "info" == ee ? 2 : 1
    }

    function qe(ee) {
      let Qe = "hint",
        je = 1;
      for (let le of ee) {
        let ee = Ue(le.severity);
        ee > je && (je = ee, Qe = le.severity)
      }
      return Qe
    }
    le.q;
    const Je = [we, le.m.Vl.compute([we], (ee => {
      let {
        selected: Qe,
        panel: je
      } = ee.field(we);
      return Qe && je && Qe.from != Qe.to ? le.e.set([fe.range(Qe.from, Qe.to)]) : le.e.none
    })), (0, le.V)(Ne, {
      hideOn: re
    }), Te]
  },
  57012: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => Ze,
      g: () => Pe,
      h: () => De
    });
    var le = je(56960),
      Me = je(56957),
      ae = je(56971);
    const Re = "function" == typeof String.prototype.normalize ? ee => ee.normalize("NFKD") : ee => ee;
    class ne {
      constructor(ee, Qe) {
        let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          le = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ee.length,
          Me = arguments.length > 4 ? arguments[4] : void 0,
          ae = arguments.length > 5 ? arguments[5] : void 0;
        this.test = ae, this.value = {
          from: 0,
          to: 0
        }, this.done = !1, this.matches = [], this.buffer = "", this.bufferPos = 0, this.iter = ee.iterRange(je, le), this.bufferStart = je, this.normalize = Me ? ee => Me(Re(ee)) : Re, this.query = this.normalize(Qe)
      }
      peek() {
        if (this.bufferPos == this.buffer.length) {
          if (this.bufferStart += this.buffer.length, this.iter.next(), this.iter.done) return -1;
          this.bufferPos = 0, this.buffer = this.iter.value
        }
        return (0, Me.R)(this.buffer, this.bufferPos)
      }
      next() {
        for (; this.matches.length;) this.matches.pop();
        return this.nextOverlapping()
      }
      nextOverlapping() {
        for (;;) {
          let ee = this.peek();
          if (ee < 0) return this.done = !0, this;
          let Qe = (0, Me.db)(ee),
            je = this.bufferStart + this.bufferPos;
          this.bufferPos += (0, Me.V)(ee);
          let le = this.normalize(Qe);
          if (le.length)
            for (let Me = 0, ae = je;; Me++) {
              let ee = le.charCodeAt(Me),
                Re = this.match(ee, ae, this.bufferPos + this.bufferStart);
              if (Me == le.length - 1) {
                if (Re) return this.value = Re, this;
                break
              }
              ae == je && Me < Qe.length && Qe.charCodeAt(Me) == ee && ae++
            }
        }
      }
      match(ee, Qe, je) {
        let le = null;
        for (let Me = 0; Me < this.matches.length; Me += 2) {
          let Qe = this.matches[Me],
            ae = !1;
          this.query.charCodeAt(Qe) == ee && (Qe == this.query.length - 1 ? le = {
            from: this.matches[Me + 1],
            to: je
          } : (this.matches[Me]++, ae = !0)), ae || (this.matches.splice(Me, 2), Me -= 2)
        }
        return this.query.charCodeAt(0) == ee && (1 == this.query.length ? le = {
          from: Qe,
          to: je
        } : this.matches.push(1, Qe)), le && this.test && !this.test(le.from, le.to, this.buffer, this.bufferStart) && (le = null), le
      }
    }
    "undefined" != typeof Symbol && (ne.prototype[Symbol.iterator] = function() {
      return this
    });
    const Ye = {
        from: -1,
        to: -1,
        match: /.*/.exec("")
      },
      re = "gm" + (null == /x/.unicode ? "" : "u");
    class oe {
      constructor(ee, Qe, je) {
        let le = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          Me = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : ee.length;
        if (this.text = ee, this.to = Me, this.curLine = "", this.done = !1, this.value = Ye, /\\[sWDnr]|\n|\r|\[\^/.test(Qe)) return new Ae(ee, Qe, je, le, Me);
        this.re = new RegExp(Qe, re + ((null === je || void 0 === je ? void 0 : je.ignoreCase) ? "i" : "")), this.test = null === je || void 0 === je ? void 0 : je.test, this.iter = ee.iter();
        let ae = ee.lineAt(le);
        this.curLineStart = ae.from, this.matchPos = we(ee, le), this.getLine(this.curLineStart)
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
          let Qe = this.matchPos <= this.to && this.re.exec(this.curLine);
          if (Qe) {
            let je = this.curLineStart + Qe.index,
              le = je + Qe[0].length;
            if (this.matchPos = we(this.text, le + (je == le ? 1 : 0)), je == this.curLineStart + this.curLine.length && this.nextLine(), (je < le || je > this.value.to) && (!this.test || this.test(je, le, Qe))) return this.value = {
              from: je,
              to: le,
              match: Qe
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
    class ie {
      constructor(ee, Qe) {
        this.from = ee, this.text = Qe
      }
      get to() {
        return this.from + this.text.length
      }
      static get(ee, Qe, je) {
        let le = Ke.get(ee);
        if (!le || le.from >= je || le.to <= Qe) {
          let le = new ie(Qe, ee.sliceString(Qe, je));
          return Ke.set(ee, le), le
        }
        if (le.from == Qe && le.to == je) return le;
        let {
          text: Me,
          from: ae
        } = le;
        return ae > Qe && (Me = ee.sliceString(Qe, ae) + Me, ae = Qe), le.to < je && (Me += ee.sliceString(le.to, je)), Ke.set(ee, new ie(ae, Me)), new ie(Qe, Me.slice(Qe - ae, je - ae))
      }
    }
    class Ae {
      constructor(ee, Qe, je, le, Me) {
        this.text = ee, this.to = Me, this.done = !1, this.value = Ye, this.matchPos = we(ee, le), this.re = new RegExp(Qe, re + ((null === je || void 0 === je ? void 0 : je.ignoreCase) ? "i" : "")), this.test = null === je || void 0 === je ? void 0 : je.test, this.flat = ie.get(ee, le, this.chunkEnd(le + 5e3))
      }
      chunkEnd(ee) {
        return ee >= this.to ? this.to : this.text.lineAt(ee).to
      }
      next() {
        for (;;) {
          let ee = this.re.lastIndex = this.matchPos - this.flat.from,
            Qe = this.re.exec(this.flat.text);
          if (Qe && !Qe[0] && Qe.index == ee && (this.re.lastIndex = ee + 1, Qe = this.re.exec(this.flat.text)), Qe) {
            let ee = this.flat.from + Qe.index,
              je = ee + Qe[0].length;
            if ((this.flat.to >= this.to || Qe.index + Qe[0].length <= this.flat.text.length - 10) && (!this.test || this.test(ee, je, Qe))) return this.value = {
              from: ee,
              to: je,
              match: Qe
            }, this.matchPos = we(this.text, je + (ee == je ? 1 : 0)), this
          }
          if (this.flat.to == this.to) return this.done = !0, this;
          this.flat = ie.get(this.text, this.flat.from, this.chunkEnd(this.flat.from + 2 * this.flat.text.length))
        }
      }
    }

    function we(ee, Qe) {
      if (Qe >= ee.length) return Qe;
      let je, le = ee.lineAt(Qe);
      for (; Qe < le.to && (je = le.text.charCodeAt(Qe - le.from)) >= 56320 && je < 57344;) Qe++;
      return Qe
    }
    "undefined" != typeof Symbol && (oe.prototype[Symbol.iterator] = Ae.prototype[Symbol.iterator] = function() {
      return this
    });
    const fe = {
        highlightWordAroundCursor: !1,
        minSelectionLength: 1,
        maxMatches: 100,
        wholeWords: !1
      },
      Ne = Me.u.define({
        combine: ee => (0, Me.X)(ee, fe, {
          highlightWordAroundCursor: (ee, Qe) => ee || Qe,
          minSelectionLength: Math.min,
          maxMatches: Math.min
        })
      });

    function Pe(ee) {
      let Qe = [Se, ve];
      return ee && Qe.push(Ne.of(ee)), Qe
    }
    const me = le.e.mark({
        class: "cm-selectionMatch"
      }),
      pe = le.e.mark({
        class: "cm-selectionMatch cm-selectionMatch-main"
      });

    function ce(ee, Qe, je, le) {
      return (0 == je || ee(Qe.sliceDoc(je - 1, je)) != Me.j.Word) && (le == Qe.doc.length || ee(Qe.sliceDoc(le, le + 1)) != Me.j.Word)
    }
    const ve = le.u.fromClass(class {
        constructor(ee) {
          this.Vl = this.getDeco(ee)
        }
        update(ee) {
          (ee.selectionSet || ee.docChanged || ee.viewportChanged) && (this.Vl = this.getDeco(ee.view))
        }
        getDeco(ee) {
          let Qe = ee.state.facet(Ne),
            {
              state: je
            } = ee,
            ae = je.selection;
          if (ae.tN.length > 1) return le.e.none;
          let Re, Ye = ae.main,
            re = null;
          if (Ye.empty) {
            if (!Qe.highlightWordAroundCursor) return le.e.none;
            let ee = je.wordAt(Ye.head);
            if (!ee) return le.e.none;
            re = je.charCategorizer(Ye.head), Re = je.sliceDoc(ee.from, ee.to)
          } else {
            let ee = Ye.to - Ye.from;
            if (ee < Qe.minSelectionLength || ee > 200) return le.e.none;
            if (Qe.wholeWords) {
              if (Re = je.sliceDoc(Ye.from, Ye.to), re = je.charCategorizer(Ye.head), !ce(re, je, Ye.from, Ye.to) || ! function(ee, Qe, je, le) {
                  return ee(Qe.sliceDoc(je, je + 1)) == Me.j.Word && ee(Qe.sliceDoc(le - 1, le)) == Me.j.Word
                }(re, je, Ye.from, Ye.to)) return le.e.none
            } else if (Re = je.sliceDoc(Ye.from, Ye.to), !Re) return le.e.none
          }
          let oe = [];
          for (let Me of ee.ale) {
            let ee = new ne(je.doc, Re, Me.from, Me.to);
            for (; !ee.next().done;) {
              let {
                from: Me,
                to: ae
              } = ee.value;
              if ((!re || ce(re, je, Me, ae)) && (Ye.empty && Me <= Ye.from && ae >= Ye.to ? oe.push(pe.range(Me, ae)) : (Me >= Ye.to || ae <= Ye.from) && oe.push(me.range(Me, ae)), oe.length > Qe.maxMatches)) return le.e.none
            }
          }
          return le.e.set(oe)
        }
      }, {
        Vl: ee => ee.Vl
      }),
      Se = le.m.baseTheme({
        ".cm-selectionMatch": {
          backgroundColor: "#99ff7780"
        },
        ".cm-searchMatch .cm-selectionMatch": {
          backgroundColor: "transparent"
        }
      });
    const he = Me.u.define({
      combine: ee => (0, Me.X)(ee, {
        top: !1,
        caseSensitive: !1,
        literal: !1,
        regexp: !1,
        wholeWord: !1,
        createPanel: ee => new eQ(ee),
        scrollToMatch: ee => le.m.scrollIntoView(ee)
      })
    });
    class Ge {
      constructor(ee) {
        this.search = ee.search, this.caseSensitive = !!ee.caseSensitive, this.literal = !!ee.literal, this.regexp = !!ee.regexp, this.replace = ee.replace || "", this.valid = !!this.search && (!this.regexp || function(ee) {
          try {
            return new RegExp(ee, re), !0
          } catch (Qe) {
            return !1
          }
        }(this.search)), this.unquoted = this.unquote(this.search), this.wholeWord = !!ee.wholeWord, this.test = ee.test
      }
      unquote(ee) {
        return this.literal ? ee : ee.replace(/\\([nrt\\])/g, ((ee, Qe) => "n" == Qe ? "\n" : "r" == Qe ? "\r" : "t" == Qe ? "\t" : "\\"))
      }
      eq(ee) {
        return this.search == ee.search && this.replace == ee.replace && this.caseSensitive == ee.caseSensitive && this.regexp == ee.regexp && this.wholeWord == ee.wholeWord && this.test == ee.test
      }
      create() {
        return this.regexp ? new Te(this) : new te(this)
      }
      getCursor(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          je = arguments.length > 2 ? arguments[2] : void 0,
          le = ee.doc ? ee : Me.q.create({
            doc: ee
          });
        return null == je && (je = le.doc.length), this.regexp ? Be(this, le, Qe, je) : ge(this, le, Qe, je)
      }
    }
    class Fe {
      constructor(ee) {
        this.spec = ee
      }
    }

    function ge(ee, Qe, je, le) {
      let ae;
      var Re, Ye;
      return ee.wholeWord && (Re = Qe.doc, Ye = Qe.charCategorizer(Qe.selection.main.head), ae = (ee, Qe, je, le) => ((le > ee || le + je.length < Qe) && (le = Math.max(0, ee - 2), je = Re.sliceString(le, Math.min(Re.length, Qe + 2))), (Ye(ze(je, ee - le)) != Me.j.Word || Ye(Le(je, ee - le)) != Me.j.Word) && (Ye(Le(je, Qe - le)) != Me.j.Word || Ye(ze(je, Qe - le)) != Me.j.Word))), ee.test && (ae = function(ee, Qe, je) {
        return (le, Me, ae, Re) => {
          if (je && !je(le, Me, ae, Re)) return !1;
          let ne = le >= Re && Me <= Re + ae.length ? ae.slice(le - Re, Me - Re) : Qe.doc.sliceString(le, Me);
          return ee(ne, Qe, le, Me)
        }
      }(ee.test, Qe, ae)), new ne(Qe.doc, ee.unquoted, je, le, ee.caseSensitive ? void 0 : ee => ee.toLowerCase(), ae)
    }
    class te extends Fe {
      constructor(ee) {
        super(ee)
      }
      nextMatch(ee, Qe, je) {
        let le = ge(this.spec, ee, je, ee.doc.length).nextOverlapping();
        if (le.done) {
          let je = Math.min(ee.doc.length, Qe + this.spec.unquoted.length);
          le = ge(this.spec, ee, 0, je).nextOverlapping()
        }
        return le.done || le.value.from == Qe && le.value.to == je ? null : le.value
      }
      prevMatchInRange(ee, Qe, je) {
        for (let le = je;;) {
          let je = Math.max(Qe, le - 1e4 - this.spec.unquoted.length),
            Me = ge(this.spec, ee, je, le),
            ae = null;
          for (; !Me.nextOverlapping().done;) ae = Me.value;
          if (ae) return ae;
          if (je == Qe) return null;
          le -= 1e4
        }
      }
      prevMatch(ee, Qe, je) {
        let le = this.prevMatchInRange(ee, 0, Qe);
        return le || (le = this.prevMatchInRange(ee, Math.max(0, je - this.spec.unquoted.length), ee.doc.length)), !le || le.from == Qe && le.to == je ? null : le
      }
      getReplacement(ee) {
        return this.spec.unquote(this.spec.replace)
      }
      matchAll(ee, Qe) {
        let je = ge(this.spec, ee, 0, ee.doc.length),
          le = [];
        for (; !je.next().done;) {
          if (le.length >= Qe) return null;
          le.push(je.value)
        }
        return le
      }
      highlight(ee, Qe, je, le) {
        let Me = ge(this.spec, ee, Math.max(0, Qe - this.spec.unquoted.length), Math.min(je + this.spec.unquoted.length, ee.doc.length));
        for (; !Me.next().done;) le(Me.value.from, Me.value.to)
      }
    }

    function Be(ee, Qe, je, le) {
      let ae;
      var Re;
      return ee.wholeWord && (Re = Qe.charCategorizer(Qe.selection.main.head), ae = (ee, Qe, je) => !je[0].length || (Re(ze(je.input, je.index)) != Me.j.Word || Re(Le(je.input, je.index)) != Me.j.Word) && (Re(Le(je.input, je.index + je[0].length)) != Me.j.Word || Re(ze(je.input, je.index + je[0].length)) != Me.j.Word)), ee.test && (ae = function(ee, Qe, je) {
        return (le, Me, ae) => (!je || je(le, Me, ae)) && ee(ae[0], Qe, le, Me)
      }(ee.test, Qe, ae)), new oe(Qe.doc, ee.search, {
        ignoreCase: !ee.caseSensitive,
        test: ae
      }, je, le)
    }

    function ze(ee, Qe) {
      return ee.slice((0, Me._)(ee, Qe, !1), Qe)
    }

    function Le(ee, Qe) {
      return ee.slice(Qe, (0, Me._)(ee, Qe))
    }
    class Te extends Fe {
      nextMatch(ee, Qe, je) {
        let le = Be(this.spec, ee, je, ee.doc.length).next();
        return le.done && (le = Be(this.spec, ee, 0, Qe).next()), le.done ? null : le.value
      }
      prevMatchInRange(ee, Qe, je) {
        for (let le = 1;; le++) {
          let Me = Math.max(Qe, je - 1e4 * le),
            ae = Be(this.spec, ee, Me, je),
            Re = null;
          for (; !ae.next().done;) Re = ae.value;
          if (Re && (Me == Qe || Re.from > Me + 10)) return Re;
          if (Me == Qe) return null
        }
      }
      prevMatch(ee, Qe, je) {
        return this.prevMatchInRange(ee, 0, Qe) || this.prevMatchInRange(ee, je, ee.doc.length)
      }
      getReplacement(ee) {
        return this.spec.unquote(this.spec.replace).replace(/\$([$&]|\d+)/g, ((Qe, je) => {
          if ("&" == je) return ee.match[0];
          if ("$" == je) return "$";
          for (let le = je.length; le > 0; le--) {
            let Qe = +je.slice(0, le);
            if (Qe > 0 && Qe < ee.match.length) return ee.match[Qe] + je.slice(le)
          }
          return Qe
        }))
      }
      matchAll(ee, Qe) {
        let je = Be(this.spec, ee, 0, ee.doc.length),
          le = [];
        for (; !je.next().done;) {
          if (le.length >= Qe) return null;
          le.push(je.value)
        }
        return le
      }
      highlight(ee, Qe, je, le) {
        let Me = Be(this.spec, ee, Math.max(0, Qe - 250), Math.min(je + 250, ee.doc.length));
        for (; !Me.next().done;) le(Me.value.from, Me.value.to)
      }
    }
    const Ue = Me.K.define(),
      qe = Me.K.define(),
      Je = Me.L.define({
        create: ee => new We(xe(ee).create(), null),
        update(ee, Qe) {
          for (let je of Qe.effects) je.is(Ue) ? ee = new We(je.value.create(), ee.panel) : je.is(qe) && (ee = new We(ee.query, je.value ? Xe : null));
          return ee
        },
        provide: ee => le.kb.from(ee, (ee => ee.panel))
      });
    class We {
      constructor(ee, Qe) {
        this.query = ee, this.panel = Qe
      }
    }
    const Ce = le.e.mark({
        class: "cm-searchMatch"
      }),
      ye = le.e.mark({
        class: "cm-searchMatch cm-searchMatch-selected"
      }),
      Ie = le.u.fromClass(class {
        constructor(ee) {
          this.view = ee, this.Vl = this.highlight(ee.state.field(Je))
        }
        update(ee) {
          let Qe = ee.state.field(Je);
          (Qe != ee.startState.field(Je) || ee.docChanged || ee.selectionSet || ee.viewportChanged) && (this.Vl = this.highlight(Qe))
        }
        highlight(ee) {
          let {
            query: Qe,
            panel: je
          } = ee;
          if (!je || !Qe.spec.valid) return le.e.none;
          let {
            view: ae
          } = this, Re = new Me.B;
          for (let le = 0, Me = ae.ale, ne = Me.length; le < ne; le++) {
            let {
              from: ee,
              to: je
            } = Me[le];
            for (; le < ne - 1 && je > Me[le + 1].from - 500;) je = Me[++le].to;
            Qe.highlight(ae.state, ee, je, ((ee, Qe) => {
              let je = ae.state.selection.tN.some((je => je.from == ee && je.to == Qe));
              Re.add(ee, Qe, je ? ye : Ce)
            }))
          }
          return Re.finish()
        }
      }, {
        Vl: ee => ee.Vl
      });

    function He(ee) {
      return Qe => {
        let je = Qe.state.field(Je, !1);
        return je && je.query.spec.valid ? ee(Qe, je) : ue(Qe)
      }
    }
    const se = He(((ee, Qe) => {
        let {
          query: je
        } = Qe, {
          to: le
        } = ee.state.selection.main, ae = je.nextMatch(ee.state, le, le);
        if (!ae) return !1;
        let Re = Me.m.single(ae.from, ae.to),
          ne = ee.state.facet(he);
        return ee.dispatch({
          selection: Re,
          effects: [MQ(ee, ae), ne.scrollToMatch(Re.main, ee)],
          userEvent: "select.search"
        }), Ve(ee), !0
      })),
      be = He(((ee, Qe) => {
        let {
          query: je
        } = Qe, {
          state: le
        } = ee, {
          from: ae
        } = le.selection.main, Re = je.prevMatch(le, ae, ae);
        if (!Re) return !1;
        let ne = Me.m.single(Re.from, Re.to),
          Ye = ee.state.facet(he);
        return ee.dispatch({
          selection: ne,
          effects: [MQ(ee, Re), Ye.scrollToMatch(ne.main, ee)],
          userEvent: "select.search"
        }), Ve(ee), !0
      })),
      de = He(((ee, Qe) => {
        let {
          query: je
        } = Qe, le = je.matchAll(ee.state, 1e3);
        return !(!le || !le.length) && (ee.dispatch({
          selection: Me.m.create(le.map((ee => Me.m.range(ee.from, ee.to)))),
          userEvent: "select.search.matches"
        }), !0)
      })),
      ke = He(((ee, Qe) => {
        let {
          query: je
        } = Qe, {
          state: ae
        } = ee, {
          from: Re,
          to: ne
        } = ae.selection.main;
        if (ae.readOnly) return !1;
        let Ye = je.nextMatch(ae, Re, Re);
        if (!Ye) return !1;
        let re, oe, Ke = Ye,
          ie = [],
          Ae = [];
        Ke.from == Re && Ke.to == ne && (oe = ae.toText(je.getReplacement(Ke)), ie.push({
          from: Ke.from,
          to: Ke.to,
          insert: oe
        }), Ke = je.nextMatch(ae, Ke.from, Ke.to), Ae.push(le.m.announce.of(ae.phrase("replaced match on line $", ae.doc.lineAt(Re).number) + ".")));
        let we = ee.state.changes(ie);
        return Ke && (re = Me.m.single(Ke.from, Ke.to).map(we), Ae.push(MQ(ee, Ke)), Ae.push(ae.facet(he).scrollToMatch(re.main, ee))), ee.dispatch({
          changes: we,
          selection: re,
          effects: Ae,
          userEvent: "input.replace"
        }), !0
      })),
      Oe = He(((ee, Qe) => {
        let {
          query: je
        } = Qe;
        if (ee.state.readOnly) return !1;
        let Me = je.matchAll(ee.state, 1e9).map((ee => {
          let {
            from: Qe,
            to: le
          } = ee;
          return {
            from: Qe,
            to: le,
            insert: je.getReplacement(ee)
          }
        }));
        if (!Me.length) return !1;
        let ae = ee.state.phrase("replaced $ matches", Me.length) + ".";
        return ee.dispatch({
          changes: Me,
          effects: le.m.announce.of(ae),
          userEvent: "input.replace.all"
        }), !0
      }));

    function Xe(ee) {
      return ee.state.facet(he).createPanel(ee)
    }

    function xe(ee, Qe) {
      var je, le, Me, ae, Re;
      let ne = ee.selection.main,
        Ye = ne.empty || ne.to > ne.from + 100 ? "" : ee.sliceDoc(ne.from, ne.to);
      if (Qe && !Ye) return Qe;
      let re = ee.facet(he);
      return new Ge({
        search: (null !== (je = null === Qe || void 0 === Qe ? void 0 : Qe.literal) && void 0 !== je ? je : re.literal) ? Ye : Ye.replace(/\n/g, "\\n"),
        caseSensitive: null !== (le = null === Qe || void 0 === Qe ? void 0 : Qe.caseSensitive) && void 0 !== le ? le : re.caseSensitive,
        literal: null !== (Me = null === Qe || void 0 === Qe ? void 0 : Qe.literal) && void 0 !== Me ? Me : re.literal,
        regexp: null !== (ae = null === Qe || void 0 === Qe ? void 0 : Qe.regexp) && void 0 !== ae ? ae : re.regexp,
        wholeWord: null !== (Re = null === Qe || void 0 === Qe ? void 0 : Qe.wholeWord) && void 0 !== Re ? Re : re.wholeWord
      })
    }

    function Ee(ee) {
      let Qe = (0, le.G)(ee, Xe);
      return Qe && Qe.dom.querySelector("[main-field]")
    }

    function Ve(ee) {
      let Qe = Ee(ee);
      Qe && Qe == ee.root.activeElement && Qe.select()
    }
    const ue = ee => {
        let Qe = ee.state.field(Je, !1);
        if (Qe && Qe.panel) {
          let je = Ee(ee);
          if (je && je != ee.root.activeElement) {
            let le = xe(ee.state, Qe.query.spec);
            le.valid && ee.dispatch({
              effects: Ue.of(le)
            }), je.focus(), je.select()
          }
        } else ee.dispatch({
          effects: [qe.of(!0), Qe ? Ue.of(xe(ee.state, Qe.query.spec)) : Me.K.appendConfig.of(RQ)]
        });
        return !0
      },
      Ze = ee => {
        let Qe = ee.state.field(Je, !1);
        if (!Qe || !Qe.panel) return !1;
        let je = (0, le.G)(ee, Xe);
        return je && je.dom.contains(ee.root.activeElement) && ee.focus(), ee.dispatch({
          effects: qe.of(!1)
        }), !0
      },
      De = [{
        key: "Mod-f",
        run: ue,
        scope: "editor search-panel"
      }, {
        key: "F3",
        run: se,
        shift: be,
        scope: "editor search-panel",
        preventDefault: !0
      }, {
        key: "Mod-g",
        run: se,
        shift: be,
        scope: "editor search-panel",
        preventDefault: !0
      }, {
        key: "Escape",
        run: Ze,
        scope: "editor search-panel"
      }, {
        key: "Mod-Shift-l",
        run: ee => {
          let {
            state: Qe,
            dispatch: je
          } = ee, le = Qe.selection;
          if (le.tN.length > 1 || le.main.empty) return !1;
          let {
            from: ae,
            to: Re
          } = le.main, Ye = [], re = 0;
          for (let oe = new ne(Qe.doc, Qe.sliceDoc(ae, Re)); !oe.next().done;) {
            if (Ye.length > 1e3) return !1;
            oe.value.from == ae && (re = Ye.length), Ye.push(Me.m.range(oe.value.from, oe.value.to))
          }
          return je(Qe.update({
            selection: Me.m.create(Ye, re),
            userEvent: "select.search.matches"
          })), !0
        }
      }, {
        key: "Mod-Alt-g",
        run: ee => {
          let {
            state: Qe
          } = ee, je = String(Qe.doc.lineAt(ee.state.selection.main.head).number), {
            close: ae,
            result: Re
          } = (0, le.ib)(ee, {
            label: Qe.phrase("Go to line"),
            input: {
              type: "text",
              name: "line",
              value: je
            },
            focus: !0,
            submitLabel: Qe.phrase("go")
          });
          return Re.then((je => {
            let Re = je && /^([+-])?(\d+)?(:\d+)?(%)?$/.exec(je.elements.line.value);
            if (!Re) return void ee.dispatch({
              effects: ae
            });
            let ne = Qe.doc.lineAt(Qe.selection.main.head),
              [, Ye, re, oe, Ke] = Re,
              ie = oe ? +oe.slice(1) : 0,
              Ae = re ? +re : ne.number;
            if (re && Ke) {
              let ee = Ae / 100;
              Ye && (ee = ee * ("-" == Ye ? -1 : 1) + ne.number / Qe.doc.lines), Ae = Math.round(Qe.doc.lines * ee)
            } else re && Ye && (Ae = Ae * ("-" == Ye ? -1 : 1) + ne.number);
            let we = Qe.doc.line(Math.max(1, Math.min(Qe.doc.lines, Ae))),
              fe = Me.m.cursor(we.from + Math.max(0, Math.min(ie, we.length)));
            ee.dispatch({
              effects: [ae, le.m.scrollIntoView(fe.from, {
                y: "center"
              })],
              selection: fe
            })
          })), !0
        }
      }, {
        key: "Mod-d",
        run: ee => {
          let {
            state: Qe,
            dispatch: je
          } = ee, {
            tN: ae
          } = Qe.selection;
          if (ae.some((ee => ee.from === ee.to))) return (ee => {
            let {
              state: Qe,
              dispatch: je
            } = ee, {
              selection: le
            } = Qe, ae = Me.m.create(le.tN.map((ee => Qe.wordAt(ee.head) || Me.m.cursor(ee.head))), le.mainIndex);
            return !ae.eq(le) && (je(Qe.update({
              selection: ae
            })), !0)
          })({
            state: Qe,
            dispatch: je
          });
          let Re = Qe.sliceDoc(ae[0].from, ae[0].to);
          if (Qe.selection.tN.some((ee => Qe.sliceDoc(ee.from, ee.to) != Re))) return !1;
          let Ye = function(ee, Qe) {
            let {
              main: je,
              tN: le
            } = ee.selection, Me = ee.wordAt(je.head), ae = Me && Me.from == je.from && Me.to == je.to;
            for (let Re = !1, Ye = new ne(ee.doc, Qe, le[le.length - 1].to);;) {
              if (Ye.next(), !Ye.done) {
                if (Re && le.some((ee => ee.from == Ye.value.from))) continue;
                if (ae) {
                  let Qe = ee.wordAt(Ye.value.from);
                  if (!Qe || Qe.from != Ye.value.from || Qe.to != Ye.value.to) continue
                }
                return Ye.value
              }
              if (Re) return null;
              Ye = new ne(ee.doc, Qe, 0, Math.max(0, le[le.length - 1].from - 1)), Re = !0
            }
          }(Qe, Re);
          return !!Ye && (je(Qe.update({
            selection: Qe.selection.addRange(Me.m.range(Ye.from, Ye.to), !1),
            effects: le.m.scrollIntoView(Ye.to)
          })), !0)
        },
        preventDefault: !0
      }];
    class eQ {
      constructor(ee) {
        this.view = ee;
        let Qe = this.query = ee.state.field(Je).query.spec;

        function je(ee, Qe, je) {
          return (0, ae.c)("button", {
            class: "cm-button",
            name: ee,
            onclick: Qe,
            type: "button"
          }, je)
        }
        this.commit = this.commit.bind(this), this.searchField = (0, ae.c)("input", {
          value: Qe.search,
          placeholder: QQ(ee, "Find"),
          "aria-label": QQ(ee, "Find"),
          class: "cm-textfield",
          name: "search",
          form: "",
          "main-field": "true",
          onchange: this.commit,
          onkeyup: this.commit
        }), this.replaceField = (0, ae.c)("input", {
          value: Qe.replace,
          placeholder: QQ(ee, "Replace"),
          "aria-label": QQ(ee, "Replace"),
          class: "cm-textfield",
          name: "replace",
          form: "",
          onchange: this.commit,
          onkeyup: this.commit
        }), this.caseField = (0, ae.c)("input", {
          type: "checkbox",
          name: "case",
          form: "",
          checked: Qe.caseSensitive,
          onchange: this.commit
        }), this.reField = (0, ae.c)("input", {
          type: "checkbox",
          name: "re",
          form: "",
          checked: Qe.regexp,
          onchange: this.commit
        }), this.wordField = (0, ae.c)("input", {
          type: "checkbox",
          name: "word",
          form: "",
          checked: Qe.wholeWord,
          onchange: this.commit
        }), this.dom = (0, ae.c)("div", {
          onkeydown: ee => this.keydown(ee),
          class: "cm-search"
        }, [this.searchField, je("next", (() => se(ee)), [QQ(ee, "next")]), je("prev", (() => be(ee)), [QQ(ee, "previous")]), je("select", (() => de(ee)), [QQ(ee, "all")]), (0, ae.c)("label", null, [this.caseField, QQ(ee, "match case")]), (0, ae.c)("label", null, [this.reField, QQ(ee, "regexp")]), (0, ae.c)("label", null, [this.wordField, QQ(ee, "by word")]), ...ee.state.readOnly ? [] : [(0, ae.c)("br"), this.replaceField, je("replace", (() => ke(ee)), [QQ(ee, "replace")]), je("replaceAll", (() => Oe(ee)), [QQ(ee, "replace all")])], (0, ae.c)("button", {
          name: "close",
          onclick: () => Ze(ee),
          "aria-label": QQ(ee, "close"),
          type: "button"
        }, ["\xd7"])])
      }
      commit() {
        let ee = new Ge({
          search: this.searchField.value,
          caseSensitive: this.caseField.checked,
          regexp: this.reField.checked,
          wholeWord: this.wordField.checked,
          replace: this.replaceField.value
        });
        ee.eq(this.query) || (this.query = ee, this.view.dispatch({
          effects: Ue.of(ee)
        }))
      }
      keydown(ee) {
        (0, le.fb)(this.view, ee, "search-panel") ? ee.preventDefault(): 13 == ee.keyCode && ee.target == this.searchField ? (ee.preventDefault(), (ee.shiftKey ? be : se)(this.view)) : 13 == ee.keyCode && ee.target == this.replaceField && (ee.preventDefault(), ke(this.view))
      }
      update(ee) {
        for (let Qe of ee.transactions)
          for (let ee of Qe.effects) ee.is(Ue) && !ee.value.eq(this.query) && this.setQuery(ee.value)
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
        return this.view.state.facet(he).top
      }
    }

    function QQ(ee, Qe) {
      return ee.state.phrase(Qe)
    }
    const jQ = 30,
      lQ = /[\s\.,:;?!]/;

    function MQ(ee, Qe) {
      let {
        from: je,
        to: Me
      } = Qe, ae = ee.state.doc.lineAt(je), Re = ee.state.doc.lineAt(Me).to, ne = Math.max(ae.from, je - jQ), Ye = Math.min(Re, Me + jQ), re = ee.state.sliceDoc(ne, Ye);
      if (ne != ae.from)
        for (let le = 0; le < jQ; le++)
          if (!lQ.test(re[le + 1]) && lQ.test(re[le])) {
            re = re.slice(le);
            break
          } if (Ye != Re)
        for (let le = re.length - 1; le > re.length - jQ; le--)
          if (!lQ.test(re[le - 1]) && lQ.test(re[le])) {
            re = re.slice(0, le);
            break
          } return le.m.announce.of(`${ee.state.phrase("current match")}. ${re} ${ee.state.phrase("on line")} ${ae.number}.`)
    }
    const aQ = le.m.baseTheme({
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
      RQ = [Je, Me.y.low(Ie), aQ]
  },
  56960: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => Te,
      i: () => rQ,
      m: () => FM,
      q: () => aR,
      u: () => VQ,
      w: () => ze,
      A: () => Ba,
      B: () => VM,
      F: () => aa,
      G: () => Va,
      K: () => Xa,
      O: () => oR,
      R: () => Pa,
      Q: () => zR,
      U: () => Aa,
      V: () => Oa,
      Y: () => qM,
      Z: () => FR,
      _: () => OQ,
      bb: () => va,
      eb: () => Fa,
      fb: () => CM,
      ib: () => QR,
      kb: () => eR,
      nb: () => Ia
    });
    for (var le = je(56957), Me = je(56967), ae = {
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
      }, Re = {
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
      }, ne = "undefined" != typeof navigator && /Mac/.test(navigator.platform), Ye = "undefined" != typeof navigator && /MSIE \d|Trident\/(?:[7-9]|\d{2,})\..*rv:(\d+)/.exec(navigator.userAgent), re = 0; re < 10; re++) ae[48 + re] = ae[96 + re] = String(re);
    for (re = 1; re <= 24; re++) ae[re + 111] = "F" + re;
    for (re = 65; re <= 90; re++) ae[re] = String.fromCharCode(re + 32), Re[re] = String.fromCharCode(re);
    for (var oe in ae) Re.hasOwnProperty(oe) || (Re[oe] = ae[oe]);
    var Ke = je(56971);
    let ie = "undefined" != typeof navigator ? navigator : {
        userAgent: "",
        vendor: "",
        platform: ""
      },
      Ae = "undefined" != typeof document ? document : {
        documentElement: {
          style: {}
        }
      };
    const we = /Edge\/(\d+)/.exec(ie.userAgent),
      fe = /MSIE \d/.test(ie.userAgent),
      Ne = /Trident\/(?:[7-9]|\d{2,})\..*rv:(\d+)/.exec(ie.userAgent),
      Pe = !!(fe || Ne || we),
      me = !Pe && /gecko\/(\d+)/i.test(ie.userAgent),
      pe = !Pe && /Chrome\/(\d+)/.exec(ie.userAgent),
      ce = "webkitFontSmoothing" in Ae.documentElement.style,
      ve = !Pe && /Apple Computer/.test(ie.vendor),
      Se = ve && (/Mobile\/\w+/.test(ie.userAgent) || ie.maxTouchPoints > 2);
    var he = {
      mac: Se || /Mac/.test(ie.platform),
      windows: /Win/.test(ie.platform),
      linux: /Linux|X11/.test(ie.platform),
      ie: Pe,
      ie_version: fe ? Ae.documentMode || 6 : Ne ? +Ne[1] : we ? +we[1] : 0,
      gecko: me,
      gecko_version: me ? +(/Firefox\/(\d+)/.exec(ie.userAgent) || [0, 0])[1] : 0,
      chrome: !!pe,
      chrome_version: pe ? +pe[1] : 0,
      ios: Se,
      android: /Android\b/.test(ie.userAgent),
      webkit: ce,
      webkit_version: ce ? +(/\bAppleWebKit\/(\d+)/.exec(ie.userAgent) || [0, 0])[1] : 0,
      safari: ve,
      safari_version: ve ? +(/\bVersion\/(\d+(\.\d+)?)/.exec(ie.userAgent) || [0, 0])[1] : 0,
      tabSize: null != Ae.documentElement.style.tabSize ? "tab-size" : "-moz-tab-size"
    };

    function Ge(ee, Qe) {
      for (let je in ee) "class" == je && Qe.class ? Qe.class += " " + ee.class : "style" == je && Qe.style ? Qe.style += ";" + ee.style : Qe[je] = ee[je];
      return Qe
    }
    const Fe = Object.create(null);

    function ge(ee, Qe, je) {
      if (ee == Qe) return !0;
      ee || (ee = Fe), Qe || (Qe = Fe);
      let le = Object.keys(ee),
        Me = Object.keys(Qe);
      if (le.length - (je && le.indexOf(je) > -1 ? 1 : 0) != Me.length - (je && Me.indexOf(je) > -1 ? 1 : 0)) return !1;
      for (let ae of le)
        if (ae != je && (-1 == Me.indexOf(ae) || ee[ae] !== Qe[ae])) return !1;
      return !0
    }

    function te(ee, Qe, je) {
      let le = !1;
      if (Qe)
        for (let Me in Qe) je && Me in je || (le = !0, "style" == Me ? ee.style.cssText = "" : ee.removeAttribute(Me));
      if (je)
        for (let Me in je) Qe && Qe[Me] == je[Me] || (le = !0, "style" == Me ? ee.style.cssText = je[Me] : ee.setAttribute(Me, je[Me]));
      return le
    }

    function Be(ee) {
      let Qe = Object.create(null);
      for (let je = 0; je < ee.attributes.length; je++) {
        let le = ee.attributes[je];
        Qe[le.name] = le.value
      }
      return Qe
    }
    class ze {
      eq(ee) {
        return !1
      }
      updateDOM(ee, Qe, je) {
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
      coordsAt(ee, Qe, je) {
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
    var Le = function(ee) {
      return ee[ee.Text = 0] = "Text", ee[ee.WidgetBefore = 1] = "WidgetBefore", ee[ee.WidgetAfter = 2] = "WidgetAfter", ee[ee.WidgetRange = 3] = "WidgetRange", ee
    }(Le || (Le = {}));
    class Te extends le.G {
      constructor(ee, Qe, je, le) {
        super(), this.startSide = ee, this.endSide = Qe, this.widget = je, this.spec = le
      }
      get heightRelevant() {
        return !1
      }
      static mark(ee) {
        return new Ue(ee)
      }
      static widget(ee) {
        let Qe = Math.max(-1e4, Math.min(1e4, ee.side || 0)),
          je = !!ee.block;
        return Qe += je && !ee.inlineOrder ? Qe > 0 ? 3e8 : -4e8 : Qe > 0 ? 1e8 : -1e8, new Je(ee, Qe, Qe, je, ee.widget || null, !1)
      }
      static replace(ee) {
        let Qe, je, le = !!ee.block;
        if (ee.isBlockGap) Qe = -5e8, je = 4e8;
        else {
          let {
            start: Me,
            end: ae
          } = We(ee, le);
          Qe = (Me ? le ? -3e8 : -1 : 5e8) - 1, je = 1 + (ae ? le ? 2e8 : 1 : -6e8)
        }
        return new Je(ee, Qe, je, le, ee.widget || null, !0)
      }
      static line(ee) {
        return new qe(ee)
      }
      static set(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return le.D.of(ee, Qe)
      }
      hasHeight() {
        return !!this.widget && this.widget.estimatedHeight > -1
      }
    }
    Te.none = le.D.empty;
    class Ue extends Te {
      constructor(ee) {
        let {
          start: Qe,
          end: je
        } = We(ee);
        super(Qe ? -1 : 5e8, je ? 1 : -6e8, null, ee), this.tagName = ee.tagName || "span", this.attrs = ee.class && ee.attributes ? Ge(ee.attributes, {
          class: ee.class
        }) : ee.class ? {
          class: ee.class
        } : ee.attributes || Fe
      }
      eq(ee) {
        return this == ee || ee instanceof Ue && this.tagName == ee.tagName && ge(this.attrs, ee.attrs)
      }
      range(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ee;
        if (ee >= Qe) throw new RangeError("Mark decorations may not be empty");
        return super.range(ee, Qe)
      }
    }
    Ue.prototype.point = !1;
    class qe extends Te {
      constructor(ee) {
        super(-2e8, -2e8, null, ee)
      }
      eq(ee) {
        return ee instanceof qe && this.spec.class == ee.spec.class && ge(this.spec.attributes, ee.spec.attributes)
      }
      range(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ee;
        if (Qe != ee) throw new RangeError("Line decoration ranges must be zero-length");
        return super.range(ee, Qe)
      }
    }
    qe.prototype.mapMode = le.v.TrackBefore, qe.prototype.point = !0;
    class Je extends Te {
      constructor(ee, Qe, je, Me, ae, Re) {
        super(Qe, je, ae, ee), this.block = Me, this.isReplace = Re, this.mapMode = Me ? Qe <= 0 ? le.v.TrackBefore : le.v.TrackAfter : le.v.TrackDel
      }
      get type() {
        return this.startSide != this.endSide ? Le.WidgetRange : this.startSide <= 0 ? Le.WidgetBefore : Le.WidgetAfter
      }
      get heightRelevant() {
        return this.block || !!this.widget && (this.widget.estimatedHeight >= 5 || this.widget.lineBreaks > 0)
      }
      eq(ee) {
        return ee instanceof Je && (Qe = this.widget, je = ee.widget, Qe == je || !!(Qe && je && Qe.compare(je))) && this.block == ee.block && this.startSide == ee.startSide && this.endSide == ee.endSide;
        var Qe, je
      }
      range(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ee;
        if (this.isReplace && (ee > Qe || ee == Qe && this.startSide > 0 && this.endSide <= 0)) throw new RangeError("Invalid range for replacement decoration");
        if (!this.isReplace && Qe != ee) throw new RangeError("Widget decorations can only have zero-length ranges");
        return super.range(ee, Qe)
      }
    }

    function We(ee) {
      let Qe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
        {
          inclusiveStart: je,
          inclusiveEnd: le
        } = ee;
      return null == je && (je = ee.inclusive), null == le && (le = ee.inclusive), {
        start: null !== je && void 0 !== je ? je : Qe,
        end: null !== le && void 0 !== le ? le : Qe
      }
    }

    function Ce(ee, Qe, je) {
      let le = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        Me = je.length - 1;
      Me >= 0 && je[Me] + le >= ee ? je[Me] = Math.max(je[Me], Qe) : je.push(ee, Qe)
    }
    Je.prototype.point = !0;
    class ye extends le.G {
      constructor(ee, Qe) {
        super(), this.tagName = ee, this.attributes = Qe
      }
      eq(ee) {
        return ee == this || ee instanceof ye && this.tagName == ee.tagName && ge(this.attributes, ee.attributes)
      }
      static create(ee) {
        return new ye(ee.tagName, ee.attributes || Fe)
      }
      static set(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return le.D.of(ee, Qe)
      }
    }

    function Ie(ee) {
      let Qe;
      return Qe = 11 == ee.nodeType ? ee.getSelection ? ee : ee.ownerDocument : ee, Qe.getSelection()
    }

    function He(ee, Qe) {
      return !!Qe && (ee == Qe || ee.contains(1 != Qe.nodeType ? Qe.parentNode : Qe))
    }

    function se(ee, Qe) {
      if (!Qe.anchorNode) return !1;
      try {
        return He(ee, Qe.anchorNode)
      } catch (je) {
        return !1
      }
    }

    function be(ee) {
      return 3 == ee.nodeType ? lQ(ee, 0, ee.nodeValue.length).getClientRects() : 1 == ee.nodeType ? ee.getClientRects() : []
    }

    function de(ee, Qe, je, le) {
      return !!je && (Xe(ee, Qe, je, le, -1) || Xe(ee, Qe, je, le, 1))
    }

    function ke(ee) {
      for (var Qe = 0;; Qe++)
        if (!(ee = ee.previousSibling)) return Qe
    }

    function Oe(ee) {
      return 1 == ee.nodeType && /^(DIV|P|LI|UL|OL|BLOCKQUOTE|DD|DT|H\d|SECTION|PRE)$/.test(ee.nodeName)
    }

    function Xe(ee, Qe, je, le, Me) {
      for (;;) {
        if (ee == je && Qe == le) return !0;
        if (Qe == (Me < 0 ? 0 : xe(ee))) {
          if ("DIV" == ee.nodeName) return !1;
          let je = ee.parentNode;
          if (!je || 1 != je.nodeType) return !1;
          Qe = ke(ee) + (Me < 0 ? 0 : 1), ee = je
        } else {
          if (1 != ee.nodeType) return !1;
          if (1 == (ee = ee.childNodes[Qe + (Me < 0 ? -1 : 0)]).nodeType && "false" == ee.contentEditable) return !1;
          Qe = Me < 0 ? xe(ee) : 0
        }
      }
    }

    function xe(ee) {
      return 3 == ee.nodeType ? ee.nodeValue.length : ee.childNodes.length
    }

    function Ee(ee, Qe) {
      let je = Qe ? ee.left : ee.right;
      return {
        left: je,
        right: je,
        top: ee.top,
        bottom: ee.bottom
      }
    }

    function Ve(ee) {
      let Qe = ee.visualViewport;
      return Qe ? {
        left: 0,
        right: Qe.width,
        top: 0,
        bottom: Qe.height
      } : {
        left: 0,
        right: ee.innerWidth,
        top: 0,
        bottom: ee.innerHeight
      }
    }

    function ue(ee, Qe) {
      let je = Qe.width / ee.offsetWidth,
        le = Qe.height / ee.offsetHeight;
      return (je > .995 && je < 1.005 || !isFinite(je) || Math.abs(Qe.width - ee.offsetWidth) < 1) && (je = 1), (le > .995 && le < 1.005 || !isFinite(le) || Math.abs(Qe.height - ee.offsetHeight) < 1) && (le = 1), {
        scaleX: je,
        scaleY: le
      }
    }

    function Ze(ee) {
      let Qe = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
        je = ee.ownerDocument,
        le = null,
        Me = null;
      for (let ae = ee.parentNode; ae && (ae != je.body && (Qe && !le || !Me));)
        if (1 == ae.nodeType) !Me && ae.scrollHeight > ae.clientHeight && (Me = ae), Qe && !le && ae.scrollWidth > ae.clientWidth && (le = ae), ae = ae.assignedSlot || ae.parentNode;
        else {
          if (11 != ae.nodeType) break;
          ae = ae.host
        } return {
        x: le,
        y: Me
      }
    }
    ye.prototype.startSide = ye.prototype.endSide = -1;
    class De {
      constructor() {
        this.anchorNode = null, this.anchorOffset = 0, this.focusNode = null, this.focusOffset = 0
      }
      eq(ee) {
        return this.anchorNode == ee.anchorNode && this.anchorOffset == ee.anchorOffset && this.focusNode == ee.focusNode && this.focusOffset == ee.focusOffset
      }
      setRange(ee) {
        let {
          anchorNode: Qe,
          focusNode: je
        } = ee;
        this.set(Qe, Math.min(ee.anchorOffset, Qe ? xe(Qe) : 0), je, Math.min(ee.focusOffset, je ? xe(je) : 0))
      }
      set(ee, Qe, je, le) {
        this.anchorNode = ee, this.anchorOffset = Qe, this.focusNode = je, this.focusOffset = le
      }
    }
    let eQ, QQ = null;

    function jQ(ee) {
      if (ee.setActive) return ee.setActive();
      if (QQ) return ee.focus(QQ);
      let Qe = [];
      for (let je = ee; je && (Qe.push(je, je.scrollTop, je.scrollLeft), je != je.ownerDocument); je = je.parentNode);
      if (ee.focus(null == QQ ? {
          get preventScroll() {
            return QQ = {
              preventScroll: !0
            }, !0
          }
        } : void 0), !QQ) {
        QQ = !1;
        for (let ee = 0; ee < Qe.length;) {
          let je = Qe[ee++],
            le = Qe[ee++],
            Me = Qe[ee++];
          je.scrollTop != le && (je.scrollTop = le), je.scrollLeft != Me && (je.scrollLeft = Me)
        }
      }
    }

    function lQ(ee, Qe) {
      let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Qe,
        le = eQ || (eQ = document.createRange());
      return le.setEnd(ee, je), le.setStart(ee, Qe), le
    }

    function MQ(ee, Qe, je, le) {
      let Me = {
        key: Qe,
        code: Qe,
        keyCode: je,
        which: je,
        cancelable: !0
      };
      le && ({
        altKey: Me.altKey,
        ctrlKey: Me.ctrlKey,
        shiftKey: Me.shiftKey,
        metaKey: Me.metaKey
      } = le);
      let ae = new KeyboardEvent("keydown", Me);
      ae.synthetic = !0, ee.dispatchEvent(ae);
      let Re = new KeyboardEvent("keyup", Me);
      return Re.synthetic = !0, ee.dispatchEvent(Re), ae.defaultPrevented || Re.defaultPrevented
    }

    function aQ(ee) {
      return ee instanceof Window ? ee.pageYOffset > Math.max(0, ee.document.documentElement.scrollHeight - ee.innerHeight - 4) : ee.scrollTop > Math.max(1, ee.scrollHeight - ee.clientHeight - 4)
    }

    function RQ(ee, Qe) {
      for (let je = ee, le = Qe;;) {
        if (3 == je.nodeType && le > 0) return {
          node: je,
          offset: le
        };
        if (1 == je.nodeType && le > 0) {
          if ("false" == je.contentEditable) return null;
          je = je.childNodes[le - 1], le = xe(je)
        } else {
          if (!je.parentNode || Oe(je)) return null;
          le = ke(je), je = je.parentNode
        }
      }
    }

    function nQ(ee, Qe) {
      for (let je = ee, le = Qe;;) {
        if (3 == je.nodeType && le < je.nodeValue.length) return {
          node: je,
          offset: le
        };
        if (1 == je.nodeType && le < je.childNodes.length) {
          if ("false" == je.contentEditable) return null;
          je = je.childNodes[le], le = 0
        } else {
          if (!je.parentNode || Oe(je)) return null;
          le = ke(je) + 1, je = je.parentNode
        }
      }
    }
    he.safari && he.safari_version >= 26 && (QQ = !1);
    class YQ {
      constructor(ee, Qe) {
        let je = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        this.node = ee, this.offset = Qe, this.precise = je
      }
      static before(ee, Qe) {
        return new YQ(ee.parentNode, ke(ee), Qe)
      }
      static after(ee, Qe) {
        return new YQ(ee.parentNode, ke(ee) + 1, Qe)
      }
    }
    var rQ = function(ee) {
      return ee[ee.LTR = 0] = "LTR", ee[ee.RTL = 1] = "RTL", ee
    }(rQ || (rQ = {}));
    const oQ = rQ.LTR,
      KQ = rQ.RTL;

    function iQ(ee) {
      let Qe = [];
      for (let je = 0; je < ee.length; je++) Qe.push(1 << +ee[je]);
      return Qe
    }
    const AQ = iQ("88888888888888888888888888888888888666888888787833333333337888888000000000000000000000000008888880000000000000000000000000088888888888888888888888888888888888887866668888088888663380888308888800000000000000000000000800000000000000000000000000000008"),
      wQ = iQ("4444448826627288999999999992222222222222222222222222222222222222222222222229999999999999999999994444444444644222822222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222999999949999999229989999223333333333"),
      fQ = Object.create(null),
      NQ = [];
    for (let LR of ["()", "[]", "{}"]) {
      let ee = LR.charCodeAt(0),
        Qe = LR.charCodeAt(1);
      fQ[ee] = Qe, fQ[Qe] = -ee
    }

    function PQ(ee) {
      return ee <= 247 ? AQ[ee] : 1424 <= ee && ee <= 1524 ? 2 : 1536 <= ee && ee <= 1785 ? wQ[ee - 1536] : 1774 <= ee && ee <= 2220 ? 4 : 8192 <= ee && ee <= 8204 ? 256 : 64336 <= ee && ee <= 65023 ? 4 : 1
    }
    const mQ = /[\u0590-\u05f4\u0600-\u06ff\u0700-\u08ac\ufb50-\ufdff]/;
    class pQ {
      get dir() {
        return this.level % 2 ? KQ : oQ
      }
      constructor(ee, Qe, je) {
        this.from = ee, this.to = Qe, this.level = je
      }
      side(ee, Qe) {
        return this.dir == Qe == ee ? this.to : this.from
      }
      forward(ee, Qe) {
        return ee == (this.dir == Qe)
      }
      static find(ee, Qe, je, le) {
        let Me = -1;
        for (let ae = 0; ae < ee.length; ae++) {
          let Re = ee[ae];
          if (Re.from <= Qe && Re.to >= Qe) {
            if (Re.level == je) return ae;
            (Me < 0 || (0 != le ? le < 0 ? Re.from < Qe : Re.to > Qe : ee[Me].level > Re.level)) && (Me = ae)
          }
        }
        if (Me < 0) throw new RangeError("Index out of range");
        return Me
      }
    }

    function cQ(ee, Qe) {
      if (ee.length != Qe.length) return !1;
      for (let je = 0; je < ee.length; je++) {
        let le = ee[je],
          Me = Qe[je];
        if (le.from != Me.from || le.to != Me.to || le.direction != Me.direction || !cQ(le.inner, Me.inner)) return !1
      }
      return !0
    }
    const vQ = [];

    function SQ(ee, Qe, je, le, Me, ae, Re) {
      let ne = le % 2 ? 2 : 1;
      if (le % 2 == Me % 2)
        for (let Ye = Qe, re = 0; Ye < je;) {
          let Qe = !0,
            oe = !1;
          if (re == ae.length || Ye < ae[re].from) {
            let ee = vQ[Ye];
            ee != ne && (Qe = !1, oe = 16 == ee)
          }
          let Ke = Qe || 1 != ne ? null : [],
            ie = Qe ? le : le + 1,
            Ae = Ye;
          ee: for (;;)
            if (re < ae.length && Ae == ae[re].from) {
              if (oe) break ee;
              let we = ae[re];
              if (!Qe)
                for (let ee = we.to, Qe = re + 1;;) {
                  if (ee == je) break ee;
                  if (!(Qe < ae.length && ae[Qe].from == ee)) {
                    if (vQ[ee] == ne) break ee;
                    break
                  }
                  ee = ae[Qe++].to
                }
              if (re++, Ke) Ke.push(we);
              else {
                we.from > Ye && Re.push(new pQ(Ye, we.from, ie)), hQ(ee, we.direction == oQ != !(ie % 2) ? le + 1 : le, Me, we.inner, we.from, we.to, Re), Ye = we.to
              }
              Ae = we.to
            } else {
              if (Ae == je || (Qe ? vQ[Ae] != ne : vQ[Ae] == ne)) break;
              Ae++
            } Ke ? SQ(ee, Ye, Ae, le + 1, Me, Ke, Re) : Ye < Ae && Re.push(new pQ(Ye, Ae, ie)), Ye = Ae
        } else
          for (let Ye = je, re = ae.length; Ye > Qe;) {
            let je = !0,
              oe = !1;
            if (!re || Ye > ae[re - 1].to) {
              let ee = vQ[Ye - 1];
              ee != ne && (je = !1, oe = 16 == ee)
            }
            let Ke = je || 1 != ne ? null : [],
              ie = je ? le : le + 1,
              Ae = Ye;
            ee: for (;;)
              if (re && Ae == ae[re - 1].to) {
                if (oe) break ee;
                let we = ae[--re];
                if (!je)
                  for (let ee = we.from, je = re;;) {
                    if (ee == Qe) break ee;
                    if (!je || ae[je - 1].to != ee) {
                      if (vQ[ee - 1] == ne) break ee;
                      break
                    }
                    ee = ae[--je].from
                  }
                if (Ke) Ke.push(we);
                else {
                  we.to < Ye && Re.push(new pQ(we.to, Ye, ie)), hQ(ee, we.direction == oQ != !(ie % 2) ? le + 1 : le, Me, we.inner, we.from, we.to, Re), Ye = we.from
                }
                Ae = we.from
              } else {
                if (Ae == Qe || (je ? vQ[Ae - 1] != ne : vQ[Ae - 1] == ne)) break;
                Ae--
              } Ke ? SQ(ee, Ae, Ye, le + 1, Me, Ke, Re) : Ae < Ye && Re.push(new pQ(Ae, Ye, ie)), Ye = Ae
          }
    }

    function hQ(ee, Qe, je, le, Me, ae, Re) {
      let ne = Qe % 2 ? 2 : 1;
      ! function(ee, Qe, je, le, Me) {
        for (let ae = 0; ae <= le.length; ae++) {
          let Re = ae ? le[ae - 1].to : Qe,
            ne = ae < le.length ? le[ae].from : je,
            Ye = ae ? 256 : Me;
          for (let Qe = Re, je = Ye, le = Ye; Qe < ne; Qe++) {
            let Me = PQ(ee.charCodeAt(Qe));
            512 == Me ? Me = je : 8 == Me && 4 == le && (Me = 16), vQ[Qe] = 4 == Me ? 2 : Me, 7 & Me && (le = Me), je = Me
          }
          for (let ee = Re, Qe = Ye, le = Ye; ee < ne; ee++) {
            let Me = vQ[ee];
            if (128 == Me) ee < ne - 1 && Qe == vQ[ee + 1] && 24 & Qe ? Me = vQ[ee] = Qe : vQ[ee] = 256;
            else if (64 == Me) {
              let Me = ee + 1;
              for (; Me < ne && 64 == vQ[Me];) Me++;
              let ae = ee && 8 == Qe || Me < je && 8 == vQ[Me] ? 1 == le ? 1 : 8 : 256;
              for (let Qe = ee; Qe < Me; Qe++) vQ[Qe] = ae;
              ee = Me - 1
            } else 8 == Me && 1 == le && (vQ[ee] = 1);
            Qe = Me, 7 & Me && (le = Me)
          }
        }
      }(ee, Me, ae, le, ne),
      function(ee, Qe, je, le, Me) {
        let ae = 1 == Me ? 2 : 1;
        for (let Re = 0, ne = 0, Ye = 0; Re <= le.length; Re++) {
          let re = Re ? le[Re - 1].to : Qe,
            oe = Re < le.length ? le[Re].from : je;
          for (let Qe, je, le, Re = re; Re < oe; Re++)
            if (je = fQ[Qe = ee.charCodeAt(Re)])
              if (je < 0) {
                for (let ee = ne - 3; ee >= 0; ee -= 3)
                  if (NQ[ee + 1] == -je) {
                    let Qe = NQ[ee + 2],
                      je = 2 & Qe ? Me : 4 & Qe ? 1 & Qe ? ae : Me : 0;
                    je && (vQ[Re] = vQ[NQ[ee]] = je), ne = ee;
                    break
                  }
              } else {
                if (189 == NQ.length) break;
                NQ[ne++] = Re, NQ[ne++] = Qe, NQ[ne++] = Ye
              }
          else if (2 == (le = vQ[Re]) || 1 == le) {
            let ee = le == Me;
            Ye = ee ? 0 : 1;
            for (let Qe = ne - 3; Qe >= 0; Qe -= 3) {
              let je = NQ[Qe + 2];
              if (2 & je) break;
              if (ee) NQ[Qe + 2] |= 2;
              else {
                if (4 & je) break;
                NQ[Qe + 2] |= 4
              }
            }
          }
        }
      }(ee, Me, ae, le, ne),
      function(ee, Qe, je, le) {
        for (let Me = 0, ae = le; Me <= je.length; Me++) {
          let Re = Me ? je[Me - 1].to : ee,
            ne = Me < je.length ? je[Me].from : Qe;
          for (let Ye = Re; Ye < ne;) {
            let Re = vQ[Ye];
            if (256 == Re) {
              let Re = Ye + 1;
              for (;;)
                if (Re == ne) {
                  if (Me == je.length) break;
                  Re = je[Me++].to, ne = Me < je.length ? je[Me].from : Qe
                } else {
                  if (256 != vQ[Re]) break;
                  Re++
                } let re = 1 == ae,
                oe = re == (1 == (Re < Qe ? vQ[Re] : le)) ? re ? 1 : 2 : le;
              for (let Qe = Re, le = Me, ae = le ? je[le - 1].to : ee; Qe > Ye;) Qe == ae && (Qe = je[--le].from, ae = le ? je[le - 1].to : ee), vQ[--Qe] = oe;
              Ye = Re
            } else ae = Re, Ye++
          }
        }
      }(Me, ae, le, ne), SQ(ee, Me, ae, Qe, je, le, Re)
    }

    function GQ(ee, Qe, je) {
      if (!ee) return [new pQ(0, 0, Qe == KQ ? 1 : 0)];
      if (Qe == oQ && !je.length && !mQ.test(ee)) return FQ(ee.length);
      if (je.length)
        for (; ee.length > vQ.length;) vQ[vQ.length] = 256;
      let le = [],
        Me = Qe == oQ ? 0 : 1;
      return hQ(ee, Me, Me, je, 0, ee.length, le), le
    }

    function FQ(ee) {
      return [new pQ(0, ee, 0)]
    }
    let gQ = "";

    function tQ(ee, Qe, je, Me, ae) {
      var Re;
      let ne = Me.head - ee.from,
        Ye = pQ.find(Qe, ne, null !== (Re = Me.bidiLevel) && void 0 !== Re ? Re : -1, Me.assoc),
        re = Qe[Ye],
        oe = re.side(ae, je);
      if (ne == oe) {
        let ee = Ye += ae ? 1 : -1;
        if (ee < 0 || ee >= Qe.length) return null;
        re = Qe[Ye = ee], ne = re.side(!ae, je), oe = re.side(ae, je)
      }
      let Ke = (0, le._)(ee.text, ne, re.forward(ae, je));
      (Ke < re.from || Ke > re.to) && (Ke = oe), gQ = ee.text.slice(Math.min(ne, Ke), Math.max(ne, Ke));
      let ie = Ye == (ae ? Qe.length - 1 : 0) ? null : Qe[Ye + (ae ? 1 : -1)];
      return ie && Ke == oe && ie.level + (ae ? 0 : 1) < re.level ? le.m.cursor(ie.side(!ae, je) + ee.from, ie.forward(ae, je) ? 1 : -1, ie.level) : le.m.cursor(Ke + ee.from, re.forward(ae, je) ? -1 : 1, re.level)
    }

    function BQ(ee, Qe, je) {
      for (let le = Qe; le < je; le++) {
        let Qe = PQ(ee.charCodeAt(le));
        if (1 == Qe) return oQ;
        if (2 == Qe || 4 == Qe) return KQ
      }
      return oQ
    }
    const zQ = le.u.define(),
      LQ = le.u.define(),
      TQ = le.u.define(),
      UQ = le.u.define(),
      qQ = le.u.define(),
      JQ = le.u.define(),
      WQ = le.u.define(),
      CQ = le.u.define(),
      yQ = le.u.define(),
      IQ = le.u.define({
        combine: ee => ee.some((ee => ee))
      }),
      HQ = le.u.define({
        combine: ee => ee.some((ee => ee))
      }),
      sQ = le.u.define();
    class bQ {
      constructor(ee, Qe, je, le, Me) {
        let ae = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        this.range = ee, this.y = Qe, this.x = je, this.yMargin = le, this.xMargin = Me, this.isSnapshot = ae
      }
      map(ee) {
        return ee.empty ? this : new bQ(this.range.map(ee), this.y, this.x, this.yMargin, this.xMargin, this.isSnapshot)
      }
      clip(ee) {
        return this.range.to <= ee.doc.length ? this : new bQ(le.m.cursor(ee.doc.length), this.y, this.x, this.yMargin, this.xMargin, this.isSnapshot)
      }
    }
    const dQ = le.K.define({
        map: (ee, Qe) => ee.map(Qe)
      }),
      kQ = le.K.define();

    function OQ(ee, Qe, je) {
      let le = ee.facet(UQ);
      le.length ? le[0](Qe) : window.onerror && window.onerror(String(Qe), je, void 0, void 0, Qe) || (je ? console.error(je + ":", Qe) : console.error(Qe))
    }
    const XQ = le.u.define({
      combine: ee => !ee.length || ee[0]
    });
    let xQ = 0;
    const EQ = le.u.define({
      combine: ee => ee.filter(((Qe, je) => {
        for (let le = 0; le < je; le++)
          if (ee[le].plugin == Qe.plugin) return !1;
        return !0
      }))
    });
    class VQ {
      constructor(ee, Qe, je, le, Me) {
        this.id = ee, this.create = Qe, this.domEventHandlers = je, this.domEventObservers = le, this.baseExtensions = Me(this), this.extension = this.baseExtensions.concat(EQ.of({
          plugin: this,
          arg: void 0
        }))
      }
      of(ee) {
        return this.baseExtensions.concat(EQ.of({
          plugin: this,
          arg: ee
        }))
      }
      static define(ee, Qe) {
        const {
          eventHandlers: je,
          eventObservers: le,
          provide: Me,
          Vl: ae
        } = Qe || {};
        return new VQ(xQ++, ee, je, le, (ee => {
          let Qe = [];
          return ae && Qe.push(ej.of((Qe => {
            let je = Qe.plugin(ee);
            return je ? ae(je) : Te.none
          }))), Me && Qe.push(Me(ee)), Qe
        }))
      }
      static fromClass(ee, Qe) {
        return VQ.define(((Qe, je) => new ee(Qe, je)), Qe)
      }
    }
    class uQ {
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
            } catch (Qe) {
              if (OQ(ee.state, Qe, "CodeMirror plugin crashed"), this.value.destroy) try {
                this.value.destroy()
              } catch (je) {}
              this.deactivate()
            }
          }
        } else if (this.spec) try {
          this.value = this.spec.plugin.create(ee, this.spec.arg)
        } catch (Qe) {
          OQ(ee.state, Qe, "CodeMirror plugin crashed"), this.deactivate()
        }
        return this
      }
      destroy(ee) {
        var Qe;
        if (null === (Qe = this.value) || void 0 === Qe ? void 0 : Qe.destroy) try {
          this.value.destroy()
        } catch (je) {
          OQ(ee.state, je, "CodeMirror plugin crashed")
        }
      }
      deactivate() {
        this.spec = this.value = null
      }
    }
    const ZQ = le.u.define(),
      DQ = le.u.define(),
      ej = le.u.define(),
      Qj = le.u.define(),
      jj = le.u.define(),
      lj = le.u.define(),
      Mj = le.u.define();

    function aj(ee, Qe) {
      let je = ee.state.facet(Mj);
      if (!je.length) return je;
      let Me = je.map((Qe => Qe instanceof Function ? Qe(ee) : Qe)),
        ae = [];
      return le.D.spans(Me, Qe.from, Qe.to, {
        point() {},
        span(ee, je, le, Me) {
          let Re = ee - Qe.from,
            ne = je - Qe.from,
            Ye = ae;
          for (let ae = le.length - 1; ae >= 0; ae--, Me--) {
            let ee, je = le[ae].spec.bidiIsolate;
            if (null == je && (je = BQ(Qe.text, Re, ne)), Me > 0 && Ye.length && (ee = Ye[Ye.length - 1]).to == Re && ee.direction == je) ee.to = ne, Ye = ee.inner;
            else {
              let ee = {
                from: Re,
                to: ne,
                direction: je,
                inner: []
              };
              Ye.push(ee), Ye = ee.inner
            }
          }
        }
      }), ae
    }
    const Rj = le.u.define();

    function nj(ee) {
      let Qe = 0,
        je = 0,
        le = 0,
        Me = 0;
      for (let ae of ee.state.facet(Rj)) {
        let Re = ae(ee);
        Re && (null != Re.left && (Qe = Math.max(Qe, Re.left)), null != Re.right && (je = Math.max(je, Re.right)), null != Re.top && (le = Math.max(le, Re.top)), null != Re.bottom && (Me = Math.max(Me, Re.bottom)))
      }
      return {
        left: Qe,
        right: je,
        top: le,
        bottom: Me
      }
    }
    const Yj = le.u.define();
    class rj {
      constructor(ee, Qe, je, le) {
        this.fromA = ee, this.toA = Qe, this.fromB = je, this.toB = le
      }
      join(ee) {
        return new rj(Math.min(this.fromA, ee.fromA), Math.max(this.toA, ee.toA), Math.min(this.fromB, ee.fromB), Math.max(this.toB, ee.toB))
      }
      addToSet(ee) {
        let Qe = ee.length,
          je = this;
        for (; Qe > 0; Qe--) {
          let le = ee[Qe - 1];
          if (!(le.fromA > je.toA)) {
            if (le.toA < je.fromA) break;
            je = je.join(le), ee.splice(Qe - 1, 1)
          }
        }
        return ee.splice(Qe, 0, je), ee
      }
      static extendWithRanges(ee, Qe) {
        if (0 == Qe.length) return ee;
        let je = [];
        for (let le = 0, Me = 0, ae = 0;;) {
          let Re = le < ee.length ? ee[le].fromB : 1e9,
            ne = Me < Qe.length ? Qe[Me] : 1e9,
            Ye = Math.min(Re, ne);
          if (1e9 == Ye) break;
          let re = Ye + ae,
            oe = Ye,
            Ke = re;
          for (;;)
            if (Me < Qe.length && Qe[Me] <= oe) {
              let je = Qe[Me + 1];
              Me += 2, oe = Math.max(oe, je);
              for (let Qe = le; Qe < ee.length && ee[Qe].fromB <= oe; Qe++) ae = ee[Qe].toA - ee[Qe].toB;
              Ke = Math.max(Ke, je + ae)
            } else {
              if (!(le < ee.length && ee[le].fromB <= oe)) break;
              {
                let Qe = ee[le++];
                oe = Math.max(oe, Qe.toB), Ke = Math.max(Ke, Qe.toA), ae = Qe.toA - Qe.toB
              }
            } je.push(new rj(re, Ke, Ye, oe))
        }
        return je
      }
    }
    class oj {
      constructor(ee, Qe, je) {
        this.view = ee, this.state = Qe, this.transactions = je, this.flags = 0, this.startState = ee.state, this.changes = le.ChangeSet.empty(this.startState.doc.length);
        for (let le of je) this.changes = this.changes.compose(le.changes);
        let Me = [];
        this.changes.iterChangedRanges(((ee, Qe, je, le) => Me.push(new rj(ee, Qe, je, le)))), this.changedRanges = Me
      }
      static create(ee, Qe, je) {
        return new oj(ee, Qe, je)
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
    const Kj = [];
    class ij {
      constructor(ee, Qe) {
        let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this.dom = ee, this.length = Qe, this.flags = je, this.parent = null, ee.cmTile = this
      }
      get breakAfter() {
        return 1 & this.flags
      }
      get children() {
        return Kj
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
          ee && function(ee, Qe) {
            for (let je = ee.attributes.length - 1; je >= 0; je--) {
              let le = ee.attributes[je].name;
              null == Qe[le] && ee.removeAttribute(le)
            }
            for (let je in Qe) {
              let le = Qe[je];
              "style" == je ? ee.style.cssText = le : ee.getAttribute(je) != le && ee.setAttribute(je, le)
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
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.posAtStart;
        for (let je of this.children) {
          if (je == ee) return Qe;
          Qe += je.length + je.breakAfter
        }
        throw new RangeError("Invalid child in posBefore")
      }
      posAfter(ee) {
        return this.posBefore(ee) + ee.length
      }
      covers(ee) {
        return !0
      }
      coordsIn(ee, Qe) {
        return null
      }
      domPosFor(ee, Qe) {
        let je = ke(this.dom),
          le = this.length ? ee > 0 : Qe > 0;
        return new YQ(this.parent.dom, je + (le ? 1 : 0), 0 == ee || ee == this.length)
      }
      markDirty(ee) {
        this.flags &= -3, ee && (this.flags |= 4), this.parent && 2 & this.parent.flags && this.parent.markDirty(!1)
      }
      get overrideDOMText() {
        return null
      }
      get root() {
        for (let ee = this; ee; ee = ee.parent)
          if (ee instanceof fj) return ee;
        return null
      }
      static get(ee) {
        return ee.cmTile
      }
    }
    class Aj extends ij {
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
        let Qe, je = this.dom,
          le = null,
          Me = (null === ee || void 0 === ee ? void 0 : ee.node) == je ? ee : null,
          ae = 0;
        for (let Re of this.children) {
          if (Re.sync(ee), ae += Re.length + Re.breakAfter, Qe = le ? le.nextSibling : je.firstChild, Me && Qe != Re.dom && (Me.written = !0), Re.dom.parentNode == je)
            for (; Qe && Qe != Re.dom;) Qe = wj(Qe);
          else je.insertBefore(Re.dom, Qe);
          le = Re.dom
        }
        for (Qe = le ? le.nextSibling : je.firstChild, Me && Qe && (Me.written = !0); Qe;) Qe = wj(Qe);
        this.length = ae
      }
    }

    function wj(ee) {
      let Qe = ee.nextSibling;
      return ee.parentNode.removeChild(ee), Qe
    }
    class fj extends Aj {
      constructor(ee, Qe) {
        super(Qe), this.view = ee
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
          let Qe = ij.get(ee);
          if (Qe && this.owns(Qe)) return Qe;
          ee = ee.parentNode
        }
      }
      blockTiles(ee) {
        for (let Qe = [], je = this, le = 0, Me = 0;;)
          if (le == je.children.length) {
            if (!Qe.length) return;
            je = je.parent, je.breakAfter && Me++, le = Qe.pop()
          } else {
            let ae = je.children[le++];
            if (ae instanceof Nj) Qe.push(le), je = ae, le = 0;
            else {
              let Qe = Me + ae.length,
                je = ee(ae, Me);
              if (void 0 !== je) return je;
              Me = Qe + ae.breakAfter
            }
          }
      }
      resolveBlock(ee, Qe) {
        let je, le, Me = -1,
          ae = -1;
        if (this.blockTiles(((Re, ne) => {
            let Ye = ne + Re.length;
            if (ee >= ne && ee <= Ye) {
              if (Re.isWidget() && Qe >= -1 && Qe <= 1) {
                if (32 & Re.flags) return !0;
                16 & Re.flags && (je = void 0)
              }(ne < ee || ee == Ye && (Qe < -1 ? Re.length : Re.covers(1))) && (!je || !Re.isWidget() && je.isWidget()) && (je = Re, Me = ee - ne), (Ye > ee || ee == ne && (Qe > 1 ? Re.length : Re.covers(-1))) && (!le || !Re.isWidget() && le.isWidget()) && (le = Re, ae = ee - ne)
            }
          })), !je && !le) throw new Error("No tile at position " + ee);
        return je && Qe < 0 || !le ? {
          tile: je,
          offset: Me
        } : {
          tile: le,
          offset: ae
        }
      }
    }
    class Nj extends Aj {
      constructor(ee, Qe) {
        super(ee), this.wrapper = Qe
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
      static of (ee, Qe) {
        let je = new Nj(Qe || document.createElement(ee.tagName), ee);
        return Qe || (je.flags |= 4), je
      }
    }
    class Pj extends Aj {
      constructor(ee, Qe) {
        super(ee), this.attrs = Qe
      }
      isLine() {
        return !0
      }
      static start(ee, Qe, je) {
        let le = new Pj(Qe || document.createElement("div"), ee);
        return Qe && je || (le.flags |= 4), le
      }
      get domAttrs() {
        return this.attrs
      }
      resolveInline(ee, Qe, je) {
        let le = null,
          Me = -1,
          ae = null,
          Re = -1;
        ! function ee(ne, Ye) {
          for (let re = 0, oe = 0; re < ne.children.length && oe <= Ye; re++) {
            let Ke = ne.children[re],
              ie = oe + Ke.length;
            ie >= Ye && (Ke.isComposite() ? ee(Ke, Ye - oe) : (!ae || ae.isHidden && (Qe > 0 || je && mj(ae, Ke))) && (ie > Ye || 32 & Ke.flags) ? (ae = Ke, Re = Ye - oe) : (oe < Ye || 16 & Ke.flags && !Ke.isHidden) && (le = Ke, Me = Ye - oe)), oe = ie
          }
        }(this, ee);
        let ne = (Qe < 0 ? le : ae) || le || ae;
        return ne ? {
          tile: ne,
          offset: ne == le ? Me : Re
        } : null
      }
      coordsIn(ee, Qe) {
        let je = this.resolveInline(ee, Qe, !0);
        return je ? je.tile.coordsIn(Math.max(0, je.offset), Qe) : function(ee) {
          let Qe = ee.dom.lastChild;
          if (!Qe) return ee.dom.getBoundingClientRect();
          let je = be(Qe);
          return je[je.length - 1] || null
        }(this)
      }
      domIn(ee, Qe) {
        let je = this.resolveInline(ee, Qe);
        if (je) {
          let {
            tile: ee,
            offset: le
          } = je;
          if (this.dom.contains(ee.dom)) return ee.isText() ? new YQ(ee.dom, Math.min(ee.dom.nodeValue.length, le)) : ee.domPosFor(le, 16 & ee.flags ? 1 : 32 & ee.flags ? -1 : Qe);
          let Me = je.tile.parent,
            ae = !1;
          for (let Qe of Me.children) {
            if (ae) return new YQ(Qe.dom, 0);
            Qe == je.tile && (ae = !0)
          }
        }
        return new YQ(this.dom, 0)
      }
    }

    function mj(ee, Qe) {
      let je = ee.coordsIn(0, 1),
        le = Qe.coordsIn(0, 1);
      return je && le && le.top < je.bottom
    }
    class pj extends Aj {
      constructor(ee, Qe) {
        super(ee), this.mark = Qe
      }
      get domAttrs() {
        return this.mark.attrs
      }
      static of (ee, Qe) {
        let je = new pj(Qe || document.createElement(ee.tagName), ee);
        return Qe || (je.flags |= 4), je
      }
    }
    class cj extends ij {
      constructor(ee, Qe) {
        super(ee, Qe.length), this.text = Qe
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
      coordsIn(ee, Qe) {
        let je = this.dom.nodeValue.length;
        ee > je && (ee = je);
        let le = ee,
          Me = ee,
          ae = 0;
        0 == ee && Qe < 0 || ee == je && Qe >= 0 ? he.chrome || he.gecko || (ee ? (le--, ae = 1) : Me < je && (Me++, ae = -1)) : Qe < 0 ? le-- : Me < je && Me++;
        let Re = lQ(this.dom, le, Me).getClientRects();
        if (!Re.length) return null;
        let ne = Re[(ae ? ae < 0 : Qe >= 0) ? 0 : Re.length - 1];
        return he.safari && !ae && 0 == ne.width && (ne = Array.prototype.find.call(Re, (ee => ee.width)) || ne), ae ? Ee(ne, ae < 0) : ne || null
      }
      static of (ee, Qe) {
        let je = new cj(Qe || document.createTextNode(ee), ee);
        return Qe || (je.flags |= 2), je
      }
    }
    class vj extends ij {
      constructor(ee, Qe, je, le) {
        super(ee, Qe, le), this.widget = je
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
      coordsIn(ee, Qe) {
        return this.coordsInWidget(ee, Qe, !1)
      }
      coordsInWidget(ee, Qe, je) {
        let le = this.widget.coordsAt(this.dom, ee, Qe);
        if (le) return le;
        if (je) return Ee(this.dom.getBoundingClientRect(), this.length ? 0 == ee : Qe <= 0);
        {
          let Qe = this.dom.getClientRects(),
            je = null;
          if (!Qe.length) return null;
          let le = !!(16 & this.flags) || !(32 & this.flags) && ee > 0;
          for (let Me = le ? Qe.length - 1 : 0; je = Qe[Me], !(ee > 0 ? 0 == Me : Me == Qe.length - 1 || je.top < je.bottom); Me += le ? -1 : 1);
          return Ee(je, !le)
        }
      }
      get overrideDOMText() {
        if (!this.length) return le.M.empty;
        let {
          root: ee
        } = this;
        if (!ee) return le.M.empty;
        let Qe = this.posAtStart;
        return ee.view.state.doc.slice(Qe, Qe + this.length)
      }
      destroy() {
        super.destroy(), this.widget.destroy(this.dom)
      }
      static of (ee, Qe, je, le, Me) {
        return Me || (Me = ee.toDOM(Qe), ee.editable || (Me.contentEditable = "false")), new vj(Me, je, ee, le)
      }
    }
    class Sj extends ij {
      constructor(ee) {
        let Qe = document.createElement("img");
        Qe.className = "cm-widgetBuffer", Qe.setAttribute("aria-hidden", "true"), super(Qe, 0, ee)
      }
      get isHidden() {
        return !0
      }
      get overrideDOMText() {
        return le.M.empty
      }
      coordsIn(ee) {
        return this.dom.getBoundingClientRect()
      }
    }
    class hj {
      constructor(ee) {
        this.index = 0, this.beforeBreak = !1, this.parents = [], this.tile = ee
      }
      advance(ee, Qe, je) {
        let {
          tile: le,
          index: Me,
          beforeBreak: ae,
          parents: Re
        } = this;
        for (; ee || Qe > 0;)
          if (le.isComposite())
            if (ae) {
              if (!ee) break;
              je && je.break(), ee--, ae = !1
            } else if (Me == le.children.length) {
          if (!ee && !Re.length) break;
          je && je.leave(le), ae = !!le.breakAfter, ({
            tile: le,
            index: Me
          } = Re.pop()), Me++
        } else {
          let ne = le.children[Me],
            Ye = ne.breakAfter;
          !(Qe > 0 ? ne.length <= ee : ne.length < ee) || je && !1 === je.skip(ne, 0, ne.length) && ne.isComposite ? (Re.push({
            tile: le,
            index: Me
          }), le = ne, Me = 0, je && ne.isComposite() && je.enter(ne)) : (ae = !!Ye, Me++, ee -= ne.length)
        } else if (Me == le.length) ae = !!le.breakAfter, ({
          tile: le,
          index: Me
        } = Re.pop()), Me++;
        else {
          if (!ee) break;
          {
            let Qe = Math.min(ee, le.length - Me);
            je && je.skip(le, Me, Me + Qe), ee -= Qe, Me += Qe
          }
        }
        return this.tile = le, this.index = Me, this.beforeBreak = ae, this
      }
      get root() {
        return this.parents.length ? this.parents[0].tile : this.tile
      }
    }
    class Gj {
      constructor(ee, Qe, je, le) {
        this.from = ee, this.to = Qe, this.wrapper = je, this.rank = le
      }
    }
    class Fj {
      constructor(ee, Qe, je) {
        this.cache = ee, this.root = Qe, this.blockWrappers = je, this.curLine = null, this.lastBlock = null, this.afterWidget = null, this.pos = 0, this.wrappers = [], this.wrapperPos = 0
      }
      addText(ee, Qe, je, le) {
        var Me;
        this.flushBuffer();
        let ae = this.ensureMarks(Qe, je),
          Re = ae.lastChild;
        if (Re && Re.isText() && !(8 & Re.flags) && Re.length + ee.length < 512) {
          this.cache.reused.set(Re, 2), (ae.children[ae.children.length - 1] = new cj(Re.dom, Re.text + ee)).parent = ae
        } else ae.append(le || cj.of(ee, null === (Me = this.cache.find(cj)) || void 0 === Me ? void 0 : Me.dom));
        this.pos += ee.length, this.afterWidget = null
      }
      addComposition(ee, Qe) {
        let je = this.curLine;
        je.dom != Qe.line.dom && (je.setDOM(this.cache.reused.has(Qe.line) ? Uj(Qe.line.dom) : Qe.line.dom), this.cache.reused.set(Qe.line, 2));
        let le = je;
        for (let Re = Qe.marks.length - 1; Re >= 0; Re--) {
          let ee = Qe.marks[Re],
            je = le.lastChild;
          if (je instanceof pj && je.mark.eq(ee.mark)) je.dom != ee.dom && je.setDOM(Uj(ee.dom)), le = je;
          else {
            if (this.cache.reused.get(ee)) {
              let Qe = ij.get(ee.dom);
              Qe && Qe.setDOM(Uj(ee.dom))
            }
            let Qe = pj.of(ee.mark, ee.dom);
            le.append(Qe), le = Qe
          }
          this.cache.reused.set(ee, 2)
        }
        let Me = ij.get(ee.text);
        Me && this.cache.reused.set(Me, 2);
        let ae = new cj(ee.text, ee.text.nodeValue);
        ae.flags |= 8, le.append(ae)
      }
      addInlineWidget(ee, Qe, je) {
        let le = this.afterWidget && 48 & ee.flags && (48 & this.afterWidget.flags) == (48 & ee.flags);
        le || this.flushBuffer();
        let Me = this.ensureMarks(Qe, je);
        le || 16 & ee.flags || Me.append(this.getBuffer(1)), Me.append(ee), this.pos += ee.length, this.afterWidget = ee
      }
      addMark(ee, Qe, je) {
        this.flushBuffer(), this.ensureMarks(Qe, je).append(ee), this.pos += ee.length, this.afterWidget = null
      }
      addBlockWidget(ee) {
        this.getBlockPos().append(ee), this.pos += ee.length, this.lastBlock = ee, this.endLine()
      }
      continueWidget(ee) {
        (this.afterWidget || this.lastBlock).length += ee, this.pos += ee
      }
      addLineStart(ee, Qe) {
        var je;
        ee || (ee = Tj);
        let le = Pj.start(ee, Qe || (null === (je = this.cache.find(Pj)) || void 0 === je ? void 0 : je.dom), !!Qe);
        this.getBlockPos().append(this.lastBlock = this.curLine = le)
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
      ensureMarks(ee, Qe) {
        var je;
        let le = this.curLine;
        for (let Me = ee.length - 1; Me >= 0; Me--) {
          let ae, Re = ee[Me];
          if (Qe > 0 && (ae = le.lastChild) && ae instanceof pj && ae.mark.eq(Re)) le = ae, Qe--;
          else {
            let ee = pj.of(Re, null === (je = this.cache.find(pj, (ee => ee.mark.eq(Re)))) || void 0 === je ? void 0 : je.dom);
            le.append(ee), le = ee, Qe = 0
          }
        }
        return le
      }
      endLine() {
        if (this.curLine) {
          this.flushBuffer();
          let ee = this.curLine.lastChild;
          ee && Lj(this.curLine, !1) && ("BR" == ee.dom.nodeName || !ee.isWidget() || he.ios && Lj(this.curLine, !0)) || this.curLine.append(this.cache.findWidget(Jj, 0, 32) || new vj(Jj.toDOM(), 0, Jj, 32)), this.curLine = this.afterWidget = null
        }
      }
      updateBlockWrappers() {
        this.wrapperPos > this.pos + 1e4 && (this.blockWrappers.goto(this.pos), this.wrappers.length = 0);
        for (let ee = this.wrappers.length - 1; ee >= 0; ee--) this.wrappers[ee].to < this.pos && this.wrappers.splice(ee, 1);
        for (let ee = this.blockWrappers; ee.value && ee.from <= this.pos; ee.next())
          if (ee.to >= this.pos) {
            let Qe = new Gj(ee.from, ee.to, ee.value, ee.rank),
              je = this.wrappers.length;
            for (; je > 0 && (this.wrappers[je - 1].rank - Qe.rank || this.wrappers[je - 1].to - Qe.to) < 0;) je--;
            this.wrappers.splice(je, 0, Qe)
          } this.wrapperPos = this.pos
      }
      getBlockPos() {
        var ee;
        this.updateBlockWrappers();
        let Qe = this.root;
        for (let je of this.wrappers) {
          let le = Qe.lastChild;
          if (je.from < this.pos && le instanceof Nj && le.wrapper.eq(je.wrapper)) Qe = le;
          else {
            let le = Nj.of(je.wrapper, null === (ee = this.cache.find(Nj, (ee => ee.wrapper.eq(je.wrapper)))) || void 0 === ee ? void 0 : ee.dom);
            Qe.append(le), Qe = le
          }
        }
        return Qe
      }
      blockPosCovered() {
        let ee = this.lastBlock;
        return null != ee && !ee.breakAfter && (!ee.isWidget() || (160 & ee.flags) > 0)
      }
      getBuffer(ee) {
        let Qe = 2 | (ee < 0 ? 16 : 32),
          je = this.cache.find(Sj, void 0, 1);
        return je && (je.flags = Qe), je || new Sj(Qe)
      }
      flushBuffer() {
        !this.afterWidget || 32 & this.afterWidget.flags || (this.afterWidget.parent.append(this.getBuffer(-1)), this.afterWidget = null)
      }
    }
    class gj {
      constructor(ee) {
        this.skipCount = 0, this.text = "", this.textOff = 0, this.cursor = ee.iter()
      }
      skip(ee) {
        this.textOff + ee <= this.text.length ? this.textOff += ee : (this.skipCount += ee - (this.text.length - this.textOff), this.text = "", this.textOff = 0)
      }
      next(ee) {
        if (this.textOff == this.text.length) {
          let {
            value: Qe,
            lineBreak: je,
            done: le
          } = this.cursor.next(this.skipCount);
          if (this.skipCount = 0, le) throw new Error("Ran out of text content when drawing inline views");
          this.text = Qe;
          let Me = this.textOff = Math.min(ee, Qe.length);
          return je ? null : Qe.slice(0, Me)
        }
        let Qe = Math.min(this.text.length, this.textOff + ee),
          je = this.text.slice(this.textOff, Qe);
        return this.textOff = Qe, je
      }
    }
    const tj = [vj, Pj, cj, pj, Sj, Nj, fj];
    for (let LR = 0; LR < tj.length; LR++) tj[LR].bucket = LR;
    class Bj {
      constructor(ee) {
        this.view = ee, this.buckets = tj.map((() => [])), this.index = tj.map((() => 0)), this.reused = new Map
      }
      add(ee) {
        let Qe = ee.constructor.bucket,
          je = this.buckets[Qe];
        je.length < 6 ? je.push(ee) : je[this.index[Qe] = (this.index[Qe] + 1) % 6] = ee
      }
      find(ee, Qe) {
        let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2,
          le = ee.bucket,
          Me = this.buckets[le],
          ae = this.index[le];
        for (let Re = Me.length - 1; Re >= 0; Re--) {
          let ee = (Re + ae) % Me.length,
            ne = Me[ee];
          if ((!Qe || Qe(ne)) && !this.reused.has(ne)) return Me.splice(ee, 1), ee < ae && this.index[le]--, this.reused.set(ne, je), ne
        }
        return null
      }
      findWidget(ee, Qe, je) {
        let le = this.buckets[0];
        if (le.length)
          for (let Me = 0, ae = 0;; Me++) {
            if (Me == le.length) {
              if (ae) return null;
              ae = 1, Me = 0
            }
            let Re = le[Me];
            if (!this.reused.has(Re) && (0 == ae ? Re.widget.compare(ee) : Re.widget.constructor == ee.constructor && ee.updateDOM(Re.dom, this.view, Re.widget))) return le.splice(Me, 1), Me < this.index[0] && this.index[0]--, Re.widget == ee && Re.length == Qe && (497 & Re.flags) == je ? (this.reused.set(Re, 1), Re) : (this.reused.set(Re, 2), new vj(Re.dom, Qe, ee, -498 & Re.flags | je))
          }
      }
      reuse(ee) {
        return this.reused.set(ee, 1), ee
      }
      maybeReuse(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
        if (!this.reused.has(ee)) return this.reused.set(ee, Qe), ee.dom
      }
      clear() {
        for (let ee = 0; ee < this.buckets.length; ee++) this.buckets[ee].length = this.index[ee] = 0
      }
    }
    class zj {
      constructor(ee, Qe, je, Me, ae) {
        this.view = ee, this.Vl = Me, this.disallowBlockEffectsFor = ae, this.openWidget = !1, this.openMarks = 0, this.cache = new Bj(ee), this.text = new gj(ee.state.doc), this.builder = new Fj(this.cache, new fj(ee, ee.contentDOM), le.D.iter(je)), this.cache.reused.set(Qe, 2), this.old = new hj(Qe), this.reuseWalker = {
          skip: (ee, Qe, je) => {
            if (this.cache.add(ee), ee.isComposite()) return !1
          },
          enter: ee => this.cache.add(ee),
          leave: () => {},
          break: () => {}
        }
      }
      run(ee, Qe) {
        let je = Qe && this.getCompositionContext(Qe.text);
        for (let le = 0, Me = 0, ae = 0;;) {
          let Re = ae < ee.length ? ee[ae++] : null,
            ne = Re ? Re.fromA : this.old.root.length;
          if (ne > le) {
            let ee = ne - le;
            this.preserve(ee, !ae, !Re), le = ne, Me += ee
          }
          if (!Re) break;
          Qe && Re.fromA <= Qe.range.fromA && Re.toA >= Qe.range.toA ? (this.forward(Re.fromA, Qe.range.fromA, Qe.range.fromA < Qe.range.toA ? 1 : -1), this.emit(Me, Qe.range.fromB), this.cache.clear(), this.builder.addComposition(Qe, je), this.text.skip(Qe.range.toB - Qe.range.fromB), this.forward(Qe.range.fromA, Re.toA), this.emit(Qe.range.toB, Re.toB)) : (this.forward(Re.fromA, Re.toA), this.emit(Me, Re.toB)), Me = Re.toB, le = Re.toA
        }
        return this.builder.curLine && this.builder.endLine(), this.builder.root
      }
      preserve(ee, Qe, je) {
        let le = function(ee) {
            let Qe = [];
            for (let je = ee.parents.length; je > 1; je--) {
              let le = je == ee.parents.length ? ee.tile : ee.parents[je].tile;
              le instanceof pj && Qe.push(le.mark)
            }
            return Qe
          }(this.old),
          Me = this.openMarks;
        this.old.advance(ee, je ? 1 : -1, {
          skip: (ee, Qe, je) => {
            if (ee.isWidget())
              if (this.openWidget) this.builder.continueWidget(je - Qe);
              else {
                let ae = je > 0 || Qe < ee.length ? vj.of(ee.widget, this.view, je - Qe, 496 & ee.flags, this.cache.maybeReuse(ee)) : this.cache.reuse(ee);
                256 & ae.flags ? (ae.flags &= -2, this.builder.addBlockWidget(ae)) : (this.builder.ensureLine(null), this.builder.addInlineWidget(ae, le, Me), Me = le.length)
              }
            else if (ee.isText()) this.builder.ensureLine(null), Qe || je != ee.length || this.cache.reused.has(ee) ? (this.cache.add(ee), this.builder.addText(ee.text.slice(Qe, je), le, Me)) : this.builder.addText(ee.text, le, Me, this.cache.reuse(ee)), Me = le.length;
            else if (ee.isLine()) ee.flags &= -2, this.cache.reused.set(ee, 1), this.builder.addLine(ee);
            else if (ee instanceof Sj) this.cache.add(ee);
            else {
              if (!(ee instanceof pj)) return !1;
              this.builder.ensureLine(null), this.builder.addMark(ee, le, Me), this.cache.reused.set(ee, 1), Me = le.length
            }
            this.openWidget = !1
          },
          enter: ee => {
            ee.isLine() ? this.builder.addLineStart(ee.attrs, this.cache.maybeReuse(ee)) : (this.cache.add(ee), ee instanceof pj && le.unshift(ee.mark)), this.openWidget = !1
          },
          leave: ee => {
            ee.isLine() ? le.length && (le.length = Me = 0) : ee instanceof pj && (le.shift(), Me = Math.min(Me, le.length))
          },
          break: () => {
            this.builder.addBreak(), this.openWidget = !1
          }
        }), this.text.skip(ee)
      }
      emit(ee, Qe) {
        let je = null,
          Me = this.builder,
          ae = 0,
          Re = le.D.spans(this.Vl, ee, Qe, {
            point: (ee, Qe, le, Re, ne, Ye) => {
              if (le instanceof Je) {
                if (this.disallowBlockEffectsFor[Ye]) {
                  if (le.block) throw new RangeError("Block decorations may not be specified via plugins");
                  if (Qe > this.view.state.doc.lineAt(ee).to) throw new RangeError("Decorations that replace line breaks may not be specified via plugins")
                }
                if (ae = Re.length, ne > Re.length) Me.continueWidget(Qe - ee);
                else {
                  let ae = le.widget || (le.block ? qj.block : qj.inline),
                    Ye = function(ee) {
                      let Qe = ee.isReplace ? (ee.startSide < 0 ? 64 : 0) | (ee.endSide > 0 ? 128 : 0) : ee.startSide > 0 ? 32 : 16;
                      ee.block && (Qe |= 256);
                      return Qe
                    }(le),
                    re = this.cache.findWidget(ae, Qe - ee, Ye) || vj.of(ae, this.view, Qe - ee, Ye);
                  le.block ? (le.startSide > 0 && Me.addLineStartIfNotCovered(je), Me.addBlockWidget(re)) : (Me.ensureLine(je), Me.addInlineWidget(re, Re, ne))
                }
                je = null
              } else je = function(ee, Qe) {
                let je = Qe.spec.attributes,
                  le = Qe.spec.class;
                if (!je && !le) return ee;
                ee || (ee = {
                  class: "cm-line"
                });
                je && Ge(je, ee);
                le && (ee.class += " " + le);
                return ee
              }(je, le);
              Qe > ee && this.text.skip(Qe - ee)
            },
            span: (ee, Qe, le, ae) => {
              for (let Re = ee; Re < Qe;) {
                let ne = this.text.next(Math.min(512, Qe - Re));
                null == ne ? (Me.addLineStartIfNotCovered(je), Me.addBreak(), Re++) : (Me.ensureLine(je), Me.addText(ne, le, Re == ee ? ae : le.length), Re += ne.length), je = null
              }
            }
          });
        Me.addLineStartIfNotCovered(je), this.openWidget = Re > ae, this.openMarks = Re
      }
      forward(ee, Qe) {
        let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
        Qe - ee <= 10 ? this.old.advance(Qe - ee, je, this.reuseWalker) : (this.old.advance(5, -1, this.reuseWalker), this.old.advance(Qe - ee - 10, -1), this.old.advance(5, je, this.reuseWalker))
      }
      getCompositionContext(ee) {
        let Qe = [],
          je = null;
        for (let le = ee.parentNode;; le = le.parentNode) {
          let ee = ij.get(le);
          if (le == this.view.contentDOM) break;
          ee instanceof pj ? Qe.push(ee) : (null === ee || void 0 === ee ? void 0 : ee.isLine()) ? je = ee : ee instanceof Nj || ("DIV" != le.nodeName || je || le == this.view.contentDOM ? je || Qe.push(pj.of(new Ue({
            tagName: le.nodeName.toLowerCase(),
            attributes: Be(le)
          }), le)) : je = new Pj(le, Tj))
        }
        return {
          line: je,
          marks: Qe
        }
      }
    }

    function Lj(ee, Qe) {
      let je = ee => {
        for (let le of ee.children)
          if ((Qe ? le.isText() : le.length) || je(le)) return !0;
        return !1
      };
      return je(ee)
    }
    const Tj = {
      class: "cm-line"
    };

    function Uj(ee) {
      let Qe = ij.get(ee);
      return Qe && Qe.setDOM(ee.cloneNode()), ee
    }
    class qj extends ze {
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
    qj.inline = new qj("span"), qj.block = new qj("div");
    const Jj = new class extends ze {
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
    class Wj {
      constructor(ee) {
        this.view = ee, this.Vl = [], this.blockWrappers = [], this.dynamicDecorationMap = [!1], this.domChanged = null, this.hasComposition = null, this.editContextFormatting = Te.none, this.lastCompositionAfterCursor = !1, this.minWidth = 0, this.minWidthFrom = 0, this.minWidthTo = 0, this.impreciseAnchor = null, this.impreciseHead = null, this.forceSelection = !1, this.lastUpdate = Date.now(), this.updateDeco(), this.tile = new fj(ee, ee.contentDOM), this.updateInner([new rj(0, 0, 0, ee.state.doc.length)], null)
      }
      update(ee) {
        var Qe;
        let je = ee.changedRanges;
        this.minWidth > 0 && je.length && (je.every((ee => {
          let {
            fromA: Qe,
            toA: je
          } = ee;
          return je < this.minWidthFrom || Qe > this.minWidthTo
        })) ? (this.minWidthFrom = ee.changes.mapPos(this.minWidthFrom, 1), this.minWidthTo = ee.changes.mapPos(this.minWidthTo, 1)) : this.minWidth = this.minWidthFrom = this.minWidthTo = 0), this.updateEditContextFormatting(ee);
        let Me = -1;
        this.view.inputState.composing >= 0 && !this.view.observer.editContext && ((null === (Qe = this.domChanged) || void 0 === Qe ? void 0 : Qe.newSel) ? Me = this.domChanged.newSel.head : function(ee, Qe) {
          let je = !1;
          Qe && ee.iterChangedRanges(((ee, le) => {
            ee < Qe.to && le > Qe.from && (je = !0)
          }));
          return je
        }(ee.changes, this.hasComposition) || ee.selectionSet || (Me = ee.state.selection.main.head));
        let ae = Me > -1 ? function(ee, Qe, je) {
          let le = yj(ee, je);
          if (!le) return null;
          let {
            node: Me,
            from: ae,
            to: Re
          } = le, ne = Me.nodeValue;
          if (/[\n\r]/.test(ne)) return null;
          if (ee.state.doc.sliceString(le.from, le.to) != ne) return null;
          let Ye = Qe.invertedDesc;
          return {
            range: new rj(Ye.mapPos(ae), Ye.mapPos(Re), ae, Re),
            text: Me
          }
        }(this.view, ee.changes, Me) : null;
        if (this.domChanged = null, this.hasComposition) {
          let {
            from: Qe,
            to: le
          } = this.hasComposition;
          je = new rj(Qe, le, ee.changes.mapPos(Qe, -1), ee.changes.mapPos(le, 1)).addToSet(je.slice())
        }
        this.hasComposition = ae ? {
          from: ae.range.fromB,
          to: ae.range.toB
        } : null, (he.ie || he.chrome) && !ae && ee && ee.state.doc.lines != ee.startState.doc.lines && (this.forceSelection = !0);
        let Re = this.Vl,
          ne = this.blockWrappers;
        this.updateDeco();
        let Ye = function(ee, Qe, je) {
          let Me = new Ij;
          return le.D.compare(ee, Qe, je, Me), Me.changes
        }(Re, this.Vl, ee.changes);
        Ye.length && (je = rj.extendWithRanges(je, Ye));
        let re = function(ee, Qe, je) {
          let Me = new Hj;
          return le.D.compare(ee, Qe, je, Me), Me.changes
        }(ne, this.blockWrappers, ee.changes);
        return re.length && (je = rj.extendWithRanges(je, re)), ae && !je.some((ee => ee.fromA <= ae.range.fromA && ee.toA >= ae.range.toA)) && (je = ae.range.addToSet(je.slice())), !(2 & this.tile.flags && 0 == je.length) && (this.updateInner(je, ae), ee.transactions.length && (this.lastUpdate = Date.now()), !0)
      }
      updateInner(ee, Qe) {
        this.view.viewState.mustMeasureContent = !0;
        let {
          observer: je
        } = this.view;
        je.ignore((() => {
          if (Qe || ee.length) {
            let je = this.tile,
              le = new zj(this.view, je, this.blockWrappers, this.Vl, this.dynamicDecorationMap);
            Qe && ij.get(Qe.text) && le.cache.reused.set(ij.get(Qe.text), 2), this.tile = le.run(ee, Qe), Cj(je, le.cache.reused)
          }
          this.tile.dom.style.height = this.view.viewState.contentHeight / this.view.scaleY + "px", this.tile.dom.style.flexBasis = this.minWidth ? this.minWidth + "px" : "";
          let le = he.chrome || he.ios ? {
            node: je.selectionRange.focusNode,
            written: !1
          } : void 0;
          this.tile.sync(le), !le || !le.written && je.selectionRange.focusNode == le.node && this.tile.dom.contains(le.node) || (this.forceSelection = !0), this.tile.dom.style.height = ""
        }));
        let le = [];
        if (this.view.viewport.from || this.view.viewport.to < this.view.state.doc.length)
          for (let Me of this.tile.children) Me.isWidget() && Me.widget instanceof sj && le.push(Me.dom);
        je.updateGaps(le)
      }
      updateEditContextFormatting(ee) {
        this.editContextFormatting = this.editContextFormatting.map(ee.changes);
        for (let Qe of ee.transactions)
          for (let ee of Qe.effects) ee.is(kQ) && (this.editContextFormatting = ee.value)
      }
      updateSelection() {
        let ee = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        !(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && this.view.observer.selectionRange.focusNode || this.view.observer.readSelectionRange();
        let {
          dom: Qe
        } = this.tile, je = this.view.root.activeElement, le = je == Qe, Me = !le && !(this.view.state.facet(XQ) || Qe.tabIndex > -1) && se(Qe, this.view.observer.selectionRange) && !(je && Qe.contains(je));
        if (!(le || ee || Me)) return;
        let ae = this.forceSelection;
        this.forceSelection = !1;
        let Re, ne, Ye = this.view.state.selection.main;
        if (Ye.empty ? ne = Re = this.inlineDOMNearPos(Ye.anchor, Ye.assoc || 1) : (ne = this.inlineDOMNearPos(Ye.head, Ye.head == Ye.from ? 1 : -1), Re = this.inlineDOMNearPos(Ye.anchor, Ye.anchor == Ye.from ? 1 : -1)), he.gecko && Ye.empty && !this.hasComposition && (1 == (re = Re).node.nodeType && re.node.firstChild && (0 == re.offset || "false" == re.node.childNodes[re.offset - 1].contentEditable) && (re.offset == re.node.childNodes.length || "false" == re.node.childNodes[re.offset].contentEditable))) {
          let ee = document.createTextNode("");
          this.view.observer.ignore((() => Re.node.insertBefore(ee, Re.node.childNodes[Re.offset] || null))), Re = ne = new YQ(ee, 0), ae = !0
        }
        var re;
        let oe = this.view.observer.selectionRange;
        !ae && oe.focusNode && (de(Re.node, Re.offset, oe.anchorNode, oe.anchorOffset) && de(ne.node, ne.offset, oe.focusNode, oe.focusOffset) || this.suppressWidgetCursorChange(oe, Ye)) || (this.view.observer.ignore((() => {
          he.android && he.chrome && Qe.contains(oe.focusNode) && function(ee, Qe) {
            for (let je = ee; je && je != Qe; je = je.assignedSlot || je.parentNode)
              if (1 == je.nodeType && "false" == je.contentEditable) return !0;
            return !1
          }(oe.focusNode, Qe) && (Qe.blur(), Qe.focus({
            preventScroll: !0
          }));
          let ee = Ie(this.view.root);
          if (ee)
            if (Ye.empty) {
              if (he.gecko) {
                let ee = (le = Re.node, ae = Re.offset, 1 != le.nodeType ? 0 : (ae && "false" == le.childNodes[ae - 1].contentEditable ? 1 : 0) | (ae < le.childNodes.length && "false" == le.childNodes[ae].contentEditable ? 2 : 0));
                if (ee && 3 != ee) {
                  let Qe = (1 == ee ? RQ : nQ)(Re.node, Re.offset);
                  Qe && (Re = new YQ(Qe.node, Qe.offset))
                }
              }
              ee.collapse(Re.node, Re.offset), null != Ye.bidiLevel && void 0 !== ee.caretBidiLevel && (ee.caretBidiLevel = Ye.bidiLevel)
            } else if (ee.extend) {
            ee.collapse(Re.node, Re.offset);
            try {
              ee.extend(ne.node, ne.offset)
            } catch (re) {}
          } else {
            let Qe = document.createRange();
            Ye.anchor > Ye.head && ([Re, ne] = [ne, Re]), Qe.setEnd(ne.node, ne.offset), Qe.setStart(Re.node, Re.offset), ee.removeAllRanges(), ee.addRange(Qe)
          } else;
          var le, ae;
          Me && this.view.root.activeElement == Qe && (Qe.blur(), je && je.focus())
        })), this.view.observer.setSelectionRange(Re, ne)), this.impreciseAnchor = Re.precise ? null : new YQ(oe.anchorNode, oe.anchorOffset), this.impreciseHead = ne.precise ? null : new YQ(oe.focusNode, oe.focusOffset)
      }
      suppressWidgetCursorChange(ee, Qe) {
        return this.hasComposition && Qe.empty && de(ee.focusNode, ee.focusOffset, ee.anchorNode, ee.anchorOffset) && this.posFromDOM(ee.focusNode, ee.focusOffset) == Qe.head
      }
      enforceCursorAssoc() {
        if (this.hasComposition) return;
        let {
          view: ee
        } = this, Qe = ee.state.selection.main, je = Ie(ee.root), {
          anchorNode: le,
          anchorOffset: Me
        } = ee.observer.selectionRange;
        if (!je || !Qe.empty || !Qe.assoc || !je.modify) return;
        let ae = this.lineAt(Qe.head, Qe.assoc);
        if (!ae) return;
        let Re = ae.posAtStart;
        if (Qe.head == Re || Qe.head == Re + ae.length) return;
        let ne = this.coordsAt(Qe.head, -1),
          Ye = this.coordsAt(Qe.head, 1);
        if (!ne || !Ye || ne.bottom > Ye.top) return;
        let re = this.domAtPos(Qe.head + Qe.assoc, Qe.assoc);
        je.collapse(re.node, re.offset), je.modify("move", Qe.assoc < 0 ? "forward" : "backward", "lineboundary"), ee.observer.readSelectionRange();
        let oe = ee.observer.selectionRange;
        ee.docView.posFromDOM(oe.anchorNode, oe.anchorOffset) != Qe.from && je.collapse(le, Me)
      }
      posFromDOM(ee, Qe) {
        let je = this.tile.nearest(ee);
        if (!je) return 2 & this.tile.dom.compareDocumentPosition(ee) ? 0 : this.view.state.doc.length;
        let le = je.posAtStart;
        if (!je.isComposite()) return je.isText() ? ee == je.dom ? le + Qe : le + (Qe ? je.length : 0) : le;
        {
          let Me;
          if (ee == je.dom) Me = je.dom.childNodes[Qe];
          else {
            let le = 0 == xe(ee) ? 0 : 0 == Qe ? -1 : 1;
            for (;;) {
              let Qe = ee.parentNode;
              if (Qe == je.dom) break;
              0 == le && Qe.firstChild != Qe.lastChild && (le = ee == Qe.firstChild ? -1 : 1), ee = Qe
            }
            Me = le < 0 ? ee : ee.nextSibling
          }
          if (Me == je.dom.firstChild) return le;
          for (; Me && !ij.get(Me);) Me = Me.nextSibling;
          if (!Me) return le + je.length;
          for (let ee = 0, Qe = le;; ee++) {
            let le = je.children[ee];
            if (le.dom == Me) return Qe;
            Qe += le.length + le.breakAfter
          }
        }
      }
      domAtPos(ee, Qe) {
        let {
          tile: je,
          offset: le
        } = this.tile.resolveBlock(ee, Qe);
        return je.isWidget() ? je.domPosFor(ee, Qe) : je.domIn(le, Qe)
      }
      inlineDOMNearPos(ee, Qe) {
        let je, le, Me = -1,
          ae = !1,
          Re = -1,
          ne = !1;
        return this.tile.blockTiles(((Qe, Ye) => {
          if (Qe.isWidget()) {
            if (32 & Qe.flags && Ye >= ee) return !0;
            16 & Qe.flags && (ae = !0)
          } else {
            let re = Ye + Qe.length;
            if (Ye <= ee && (je = Qe, Me = ee - Ye, ae = re < ee), re >= ee && !le && (le = Qe, Re = ee - Ye, ne = Ye > ee), Ye > ee && le) return !0
          }
        })), je || le ? (ae && le ? je = null : ne && je && (le = null), je && Qe < 0 || !le ? je.domIn(Me, Qe) : le.domIn(Re, Qe)) : this.domAtPos(ee, Qe)
      }
      coordsAt(ee, Qe) {
        let {
          tile: je,
          offset: le
        } = this.tile.resolveBlock(ee, Qe);
        return je.isWidget() ? je.widget instanceof sj ? null : je.coordsInWidget(le, Qe, !0) : je.coordsIn(le, Qe)
      }
      lineAt(ee, Qe) {
        let {
          tile: je
        } = this.tile.resolveBlock(ee, Qe);
        return je.isLine() ? je : null
      }
      coordsForChar(ee) {
        let {
          tile: Qe,
          offset: je
        } = this.tile.resolveBlock(ee, 1);
        if (!Qe.isLine()) return null;
        return function ee(Qe, je) {
          if (Qe.isComposite())
            for (let le of Qe.children) {
              if (le.length >= je) {
                let Qe = ee(le, je);
                if (Qe) return Qe
              }
              if ((je -= le.length) < 0) break
            } else if (Qe.isText() && je < Qe.length) {
              let ee = (0, le._)(Qe.text, je);
              if (ee == je) return null;
              let Me = lQ(Qe.dom, je, ee).getClientRects();
              for (let Qe = 0; Qe < Me.length; Qe++) {
                let ee = Me[Qe];
                if (Qe == Me.length - 1 || ee.top < ee.bottom && ee.left < ee.right) return ee
              }
            } return null
        }(Qe, je)
      }
      measureVisibleLineHeights(ee) {
        let Qe = [],
          {
            from: je,
            to: le
          } = ee,
          Me = this.view.contentDOM.clientWidth,
          ae = Me > Math.max(this.view.scrollDOM.clientWidth, this.minWidth) + 1,
          Re = -1,
          ne = this.view.textDirection == rQ.LTR,
          Ye = 0,
          re = (ee, oe, Ke) => {
            for (let ie = 0; ie < ee.children.length && !(oe > le); ie++) {
              let le = ee.children[ie],
                Ae = oe + le.length,
                we = le.dom.getBoundingClientRect(),
                {
                  height: fe
                } = we;
              if (Ke && !ie && (Ye += we.top - Ke.top), le instanceof Nj) Ae > je && re(le, oe, we);
              else if (oe >= je && (Ye > 0 && Qe.push(-Ye), Qe.push(fe + Ye), Ye = 0, ae)) {
                let ee = le.dom.lastChild,
                  Qe = ee ? be(ee) : [];
                if (Qe.length) {
                  let ee = Qe[Qe.length - 1],
                    je = ne ? ee.right - we.left : we.right - ee.left;
                  je > Re && (Re = je, this.minWidth = Me, this.minWidthFrom = oe, this.minWidthTo = Ae)
                }
              }
              Ke && ie == ee.children.length - 1 && (Ye += Ke.bottom - we.bottom), oe = Ae + le.breakAfter
            }
          };
        return re(this.tile, 0, null), Qe
      }
      textDirectionAt(ee) {
        let {
          tile: Qe
        } = this.tile.resolveBlock(ee, 1);
        return "rtl" == getComputedStyle(Qe.dom).direction ? rQ.RTL : rQ.LTR
      }
      measureTextSize() {
        let ee = this.tile.blockTiles((ee => {
          if (ee.isLine() && ee.children.length && ee.length <= 20) {
            let Qe, je = 0;
            for (let le of ee.children) {
              if (!le.isText() || /[^ -~]/.test(le.text)) return;
              let ee = be(le.dom);
              if (1 != ee.length) return;
              je += ee[0].width, Qe = ee[0].height
            }
            if (je) return {
              lineHeight: ee.dom.getBoundingClientRect().height,
              charWidth: je / ee.length,
              textHeight: Qe
            }
          }
        }));
        if (ee) return ee;
        let Qe, je, le, Me = document.createElement("div");
        return Me.className = "cm-line", Me.style.width = "99999px", Me.style.position = "absolute", Me.textContent = "abc def ghi jkl mno pqr stu", this.view.observer.ignore((() => {
          this.tile.dom.appendChild(Me);
          let ee = be(Me.firstChild)[0];
          Qe = Me.getBoundingClientRect().height, je = ee && ee.width ? ee.width / 27 : 7, le = ee && ee.height ? ee.height : Qe, Me.remove()
        })), {
          lineHeight: Qe,
          charWidth: je,
          textHeight: le
        }
      }
      computeBlockGapDeco() {
        let ee = [],
          Qe = this.view.viewState;
        for (let je = 0, le = 0;; le++) {
          let Me = le == Qe.viewports.length ? null : Qe.viewports[le],
            ae = Me ? Me.from - 1 : this.view.state.doc.length;
          if (ae > je) {
            let le = (Qe.lineBlockAt(ae).bottom - Qe.lineBlockAt(je).top) / this.view.scaleY;
            ee.push(Te.replace({
              widget: new sj(le),
              block: !0,
              inclusive: !0,
              isBlockGap: !0
            }).range(je, ae))
          }
          if (!Me) break;
          je = Me.to + 1
        }
        return Te.set(ee)
      }
      updateDeco() {
        let ee = 1,
          Qe = this.view.state.facet(ej).map((Qe => (this.dynamicDecorationMap[ee++] = "function" == typeof Qe) ? Qe(this.view) : Qe)),
          je = !1,
          Me = this.view.state.facet(jj).map(((ee, Qe) => {
            let le = "function" == typeof ee;
            return le && (je = !0), le ? ee(this.view) : ee
          }));
        for (Me.length && (this.dynamicDecorationMap[ee++] = je, Qe.push(le.D.join(Me))), this.Vl = [this.editContextFormatting, ...Qe, this.computeBlockGapDeco(), this.view.viewState.lineGapDeco]; ee < this.Vl.length;) this.dynamicDecorationMap[ee++] = !1;
        this.blockWrappers = this.view.state.facet(Qj).map((ee => "function" == typeof ee ? ee(this.view) : ee))
      }
      scrollIntoView(ee) {
        var Qe;
        if (ee.isSnapshot) {
          let Qe = this.view.viewState.lineBlockAt(ee.range.head);
          return this.view.scrollDOM.scrollTop = Qe.top - ee.yMargin, void(this.view.scrollDOM.scrollLeft = ee.xMargin)
        }
        for (let oe of this.view.state.facet(sQ)) try {
          if (oe(this.view, ee.range, ee)) return !0
        } catch (re) {
          OQ(this.view.state, re, "scroll handler")
        }
        let je, {
            range: le
          } = ee,
          Me = this.coordsAt(le.head, null !== (Qe = le.assoc) && void 0 !== Qe ? Qe : le.empty ? 0 : le.head > le.anchor ? -1 : 1);
        if (!Me) return;
        !le.empty && (je = this.coordsAt(le.anchor, le.anchor > le.head ? -1 : 1)) && (Me = {
          left: Math.min(Me.left, je.left),
          top: Math.min(Me.top, je.top),
          right: Math.max(Me.right, je.right),
          bottom: Math.max(Me.bottom, je.bottom)
        });
        let ae = nj(this.view),
          Re = {
            left: Me.left - ae.left,
            top: Me.top - ae.top,
            right: Me.right + ae.right,
            bottom: Me.bottom + ae.bottom
          },
          {
            offsetWidth: ne,
            offsetHeight: Ye
          } = this.view.scrollDOM;
        if (function(ee, Qe, je, le, Me, ae, Re, ne) {
            let Ye = ee.ownerDocument,
              re = Ye.defaultView || window;
            for (let oe = ee, Ke = !1; oe && !Ke;)
              if (1 == oe.nodeType) {
                let ee, ie = oe == Ye.body,
                  Ae = 1,
                  we = 1;
                if (ie) ee = Ve(re);
                else {
                  if (/^(fixed|sticky)$/.test(getComputedStyle(oe).position) && (Ke = !0), oe.scrollHeight <= oe.clientHeight && oe.scrollWidth <= oe.clientWidth) {
                    oe = oe.assignedSlot || oe.parentNode;
                    continue
                  }
                  let Qe = oe.getBoundingClientRect();
                  ({
                    scaleX: Ae,
                    scaleY: we
                  } = ue(oe, Qe)), ee = {
                    left: Qe.left,
                    right: Qe.left + oe.clientWidth * Ae,
                    top: Qe.top,
                    bottom: Qe.top + oe.clientHeight * we
                  }
                }
                let fe = 0,
                  Ne = 0;
                if ("nearest" == Me) Qe.top < ee.top + Re ? (Ne = Qe.top - (ee.top + Re), je > 0 && Qe.bottom > ee.bottom + Ne && (Ne = Qe.bottom - ee.bottom + Re)) : Qe.bottom > ee.bottom - Re && (Ne = Qe.bottom - ee.bottom + Re, je < 0 && Qe.top - Ne < ee.top && (Ne = Qe.top - (ee.top + Re)));
                else {
                  let le = Qe.bottom - Qe.top,
                    ae = ee.bottom - ee.top;
                  Ne = ("center" == Me && le <= ae ? Qe.top + le / 2 - ae / 2 : "start" == Me || "center" == Me && je < 0 ? Qe.top - Re : Qe.bottom - ae + Re) - ee.top
                }
                if ("nearest" == le ? Qe.left < ee.left + ae ? (fe = Qe.left - (ee.left + ae), je > 0 && Qe.right > ee.right + fe && (fe = Qe.right - ee.right + ae)) : Qe.right > ee.right - ae && (fe = Qe.right - ee.right + ae, je < 0 && Qe.left < ee.left + fe && (fe = Qe.left - (ee.left + ae))) : fe = ("center" == le ? Qe.left + (Qe.right - Qe.left) / 2 - (ee.right - ee.left) / 2 : "start" == le == ne ? Qe.left - ae : Qe.right - (ee.right - ee.left) + ae) - ee.left, fe || Ne)
                  if (ie) re.scrollBy(fe, Ne);
                  else {
                    let ee = 0,
                      je = 0;
                    if (Ne) {
                      let ee = oe.scrollTop;
                      oe.scrollTop += Ne / we, je = (oe.scrollTop - ee) * we
                    }
                    if (fe) {
                      let Qe = oe.scrollLeft;
                      oe.scrollLeft += fe / Ae, ee = (oe.scrollLeft - Qe) * Ae
                    }
                    Qe = {
                      left: Qe.left - ee,
                      top: Qe.top - je,
                      right: Qe.right - ee,
                      bottom: Qe.bottom - je
                    }, ee && Math.abs(ee - fe) < 1 && (le = "nearest"), je && Math.abs(je - Ne) < 1 && (Me = "nearest")
                  } if (ie) break;
                (Qe.top < ee.top || Qe.bottom > ee.bottom || Qe.left < ee.left || Qe.right > ee.right) && (Qe = {
                  left: Math.max(Qe.left, ee.left),
                  right: Math.min(Qe.right, ee.right),
                  top: Math.max(Qe.top, ee.top),
                  bottom: Math.min(Qe.bottom, ee.bottom)
                }), oe = oe.assignedSlot || oe.parentNode
              } else {
                if (11 != oe.nodeType) break;
                oe = oe.host
              }
          }(this.view.scrollDOM, Re, le.head < le.anchor ? -1 : 1, ee.x, ee.y, Math.max(Math.min(ee.xMargin, ne), -ne), Math.max(Math.min(ee.yMargin, Ye), -Ye), this.view.textDirection == rQ.LTR), window.visualViewport && window.innerHeight - window.visualViewport.height > 1 && (Me.top > window.pageYOffset + window.visualViewport.offsetTop + window.visualViewport.height || Me.bottom < window.pageYOffset + window.visualViewport.offsetTop)) {
          let ee = this.view.docView.lineAt(le.head, 1);
          ee && ee.dom.scrollIntoView({
            block: "nearest"
          })
        }
      }
      lineHasWidget(ee) {
        let Qe = ee => ee.isWidget() || ee.children.some(Qe);
        return Qe(this.tile.resolveBlock(ee, 1).tile)
      }
      destroy() {
        Cj(this.tile)
      }
    }

    function Cj(ee, Qe) {
      let je = null === Qe || void 0 === Qe ? void 0 : Qe.get(ee);
      if (1 != je) {
        null == je && ee.destroy();
        for (let je of ee.children) Cj(je, Qe)
      }
    }

    function yj(ee, Qe) {
      let je = ee.observer.selectionRange;
      if (!je.focusNode) return null;
      let le = RQ(je.focusNode, je.focusOffset),
        Me = nQ(je.focusNode, je.focusOffset),
        ae = le || Me;
      if (Me && le && Me.node != le.node) {
        let Qe = ij.get(Me.node);
        if (!Qe || Qe.isText() && Qe.text != Me.node.nodeValue) ae = Me;
        else if (ee.docView.lastCompositionAfterCursor) {
          let ee = ij.get(le.node);
          !ee || ee.isText() && ee.text != le.node.nodeValue || (ae = Me)
        }
      }
      if (ee.docView.lastCompositionAfterCursor = ae != le, !ae) return null;
      let Re = Qe - ae.offset;
      return {
        from: Re,
        to: Re + ae.node.nodeValue.length,
        node: ae.node
      }
    }
    let Ij = class {
      constructor() {
        this.changes = []
      }
      compareRange(ee, Qe) {
        Ce(ee, Qe, this.changes)
      }
      comparePoint(ee, Qe) {
        Ce(ee, Qe, this.changes)
      }
      boundChange(ee) {
        Ce(ee, ee, this.changes)
      }
    };
    class Hj {
      constructor() {
        this.changes = []
      }
      compareRange(ee, Qe) {
        Ce(ee, Qe, this.changes)
      }
      comparePoint() {}
      boundChange(ee) {
        Ce(ee, ee, this.changes)
      }
    }
    class sj extends ze {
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

    function bj(ee, Qe, je) {
      let le = ee.lineBlockAt(Qe);
      if (Array.isArray(le.type)) {
        let ee;
        for (let Me of le.type) {
          if (Me.from > Qe) break;
          if (!(Me.to < Qe)) {
            if (Me.from < Qe && Me.to > Qe) return Me;
            ee && (Me.type != Le.Text || ee.type == Me.type && !(je < 0 ? Me.from < Qe : Me.to > Qe)) || (ee = Me)
          }
        }
        return ee || le
      }
      return le
    }

    function dj(ee, Qe, je, le) {
      let Me = ee.state.doc.lineAt(Qe.head),
        ae = ee.bidiSpans(Me),
        Re = ee.textDirectionAt(Me.from);
      for (let ne = Qe, Ye = null;;) {
        let Qe = tQ(Me, ae, Re, ne, je),
          re = gQ;
        if (!Qe) {
          if (Me.number == (je ? ee.state.doc.lines : 1)) return ne;
          re = "\n", Me = ee.state.doc.line(Me.number + (je ? 1 : -1)), ae = ee.bidiSpans(Me), Qe = ee.visualLineSide(Me, !je)
        }
        if (Ye) {
          if (!Ye(re)) return ne
        } else {
          if (!le) return Qe;
          Ye = le(re)
        }
        ne = Qe
      }
    }

    function kj(ee, Qe, je) {
      for (;;) {
        let le = 0;
        for (let Me of ee) Me.between(Qe - 1, Qe + 1, ((ee, Me, ae) => {
          if (Qe > ee && Qe < Me) {
            let ae = le || je || (Qe - ee < Me - Qe ? -1 : 1);
            Qe = ae < 0 ? ee : Me, le = ae
          }
        }));
        if (!le) return Qe
      }
    }

    function Oj(ee, Qe) {
      let je = null;
      for (let Me = 0; Me < Qe.tN.length; Me++) {
        let ae = Qe.tN[Me],
          Re = null;
        if (ae.empty) {
          let Qe = kj(ee, ae.from, 0);
          Qe != ae.from && (Re = le.m.cursor(Qe, -1))
        } else {
          let Qe = kj(ee, ae.from, -1),
            je = kj(ee, ae.to, 1);
          Qe == ae.from && je == ae.to || (Re = le.m.range(ae.from == ae.anchor ? Qe : je, ae.from == ae.head ? Qe : je))
        }
        Re && (je || (je = Qe.tN.slice()), je[Me] = Re)
      }
      return je ? le.m.create(je, Qe.mainIndex) : Qe
    }

    function Xj(ee, Qe, je) {
      let Me = kj(ee.state.facet(lj).map((Qe => Qe(ee))), je.from, Qe.head > je.from ? -1 : 1);
      return Me == je.from ? je : le.m.cursor(Me, Me < je.from ? 1 : -1)
    }
    class xj {
      constructor(ee, Qe) {
        this.pos = ee, this.assoc = Qe
      }
    }

    function Ej(ee, Qe, je, Me) {
      let ae, Re = ee.contentDOM.getBoundingClientRect(),
        ne = Re.top + ee.viewState.paddingTop,
        {
          x: Ye,
          y: re
        } = Qe,
        oe = re - ne;
      for (;;) {
        if (oe < 0) return new xj(0, 1);
        if (oe > ee.viewState.docHeight) return new xj(ee.state.doc.length, -1);
        if (ae = ee.elementAtHeight(oe), null == Me) break;
        if (ae.type == Le.Text) {
          if (Me < 0 ? ae.to < ee.viewport.from : ae.from > ee.viewport.to) break;
          let Qe = ee.docView.coordsAt(Me < 0 ? ae.from : ae.to, Me > 0 ? -1 : 1);
          if (Qe && (Me < 0 ? Qe.top <= oe + ne : Qe.bottom >= oe + ne)) break
        }
        let Qe = ee.viewState.heightOracle.textHeight / 2;
        oe = Me > 0 ? ae.bottom + Qe : ae.top - Qe
      }
      if (ee.viewport.from >= ae.to || ee.viewport.to <= ae.from) {
        if (je) return null;
        if (ae.type == Le.Text) {
          let Qe = function(ee, Qe, je, Me, ae) {
            let Re = Math.round((Me - Qe.left) * ee.defaultCharacterWidth);
            if (ee.lineWrapping && je.height > 1.5 * ee.defaultLineHeight) {
              let Qe = ee.viewState.heightOracle.textHeight;
              Re += Math.floor((ae - je.top - .5 * (ee.defaultLineHeight - Qe)) / Qe) * ee.viewState.heightOracle.lineLength
            }
            let ne = ee.state.sliceDoc(je.from, je.to);
            return je.from + (0, le.cb)(ne, Re, ee.state.tabSize)
          }(ee, Re, ae, Ye, re);
          return new xj(Qe, Qe == ae.from ? 1 : -1)
        }
      }
      if (ae.type != Le.Text) return oe < (ae.top + ae.bottom) / 2 ? new xj(ae.from, 1) : new xj(ae.to, -1);
      let Ke = ee.docView.lineAt(ae.from, 2);
      return Ke && Ke.length == ae.length || (Ke = ee.docView.lineAt(ae.from, -2)), new Vj(ee, Ye, re, ee.textDirectionAt(ae.from)).scanTile(Ke, ae.from)
    }
    class Vj {
      constructor(ee, Qe, je, le) {
        this.view = ee, this.x = Qe, this.y = je, this.baseDir = le, this.line = null, this.spans = null
      }
      bidiSpansAt(ee) {
        return (!this.line || this.line.from > ee || this.line.to < ee) && (this.line = this.view.state.doc.lineAt(ee), this.spans = this.view.bidiSpans(this.line)), this
      }
      baseDirAt(ee, Qe) {
        let {
          line: je,
          spans: le
        } = this.bidiSpansAt(ee);
        return le[pQ.find(le, ee - je.from, -1, Qe)].level == this.baseDir
      }
      dirAt(ee, Qe) {
        let {
          line: je,
          spans: le
        } = this.bidiSpansAt(ee);
        return le[pQ.find(le, ee - je.from, -1, Qe)].dir
      }
      bidiIn(ee, Qe) {
        let {
          spans: je,
          line: le
        } = this.bidiSpansAt(ee);
        return je.length > 1 || je.length && (je[0].level != this.baseDir || je[0].to + le.from < Qe)
      }
      scan(ee, Qe) {
        let je, le, Me, ae = 0,
          Re = ee.length - 1,
          ne = new Set,
          Ye = this.bidiIn(ee[0], ee[Re]),
          re = -1,
          oe = 1e9;
        ee: for (; ae < Re;) {
          let Ke = Re - ae,
            ie = ae + Re >> 1;
          Qe: if (ne.has(ie)) {
            let ee = ae + Math.floor(Math.random() * Ke);
            for (let Qe = 0; Qe < Ke; Qe++) {
              if (!ne.has(ee)) {
                ie = ee;
                break Qe
              }
              ee++, ee == Re && (ee = ae)
            }
            break ee
          } ne.add(ie);
          let Ae = Qe(ie);
          if (Ae)
            for (let Qe = 0; Qe < Ae.length; Qe++) {
              let ne = Ae[Qe],
                Ke = 0;
              if (!(0 == ne.width && Ae.length > 1)) {
                if (ne.bottom < this.y)(!je || je.bottom < ne.bottom) && (je = ne), Ke = 1;
                else if (ne.top > this.y)(!le || le.top > ne.top) && (le = ne), Ke = -1;
                else {
                  let ee = ne.left > this.x ? this.x - ne.left : ne.right < this.x ? this.x - ne.right : 0,
                    Qe = Math.abs(ee);
                  Qe < oe && (re = ie, oe = Qe, Me = ne), ee && (Ke = ee < 0 == (this.baseDir == rQ.LTR) ? -1 : 1)
                } - 1 != Ke || Ye && !this.baseDirAt(ee[ie], 1) ? 1 != Ke || Ye && !this.baseDirAt(ee[ie + 1], -1) || (ae = ie + 1) : Re = ie
              }
            }
        }
        if (!Me) {
          let Me = je && (!le || this.y - je.bottom < le.top - this.y) ? je : le;
          return this.y = (Me.top + Me.bottom) / 2, this.scan(ee, Qe)
        }
        if (oe) {
          if (je && je.bottom > Me.top) return this.y = je.bottom - 1, this.scan(ee, Qe);
          if (le && le.top < Me.bottom) return this.y = le.top + 1, this.scan(ee, Qe)
        }
        let Ke = (Ye ? this.dirAt(ee[re], 1) : this.baseDir) == rQ.LTR;
        return {
          i: re,
          after: this.x > (Me.left + Me.right) / 2 == Ke
        }
      }
      scanText(ee, Qe) {
        let je = [];
        for (let ae = 0; ae < ee.length; ae = (0, le._)(ee.text, ae)) je.push(Qe + ae);
        je.push(Qe + ee.length);
        let Me = this.scan(je, (le => {
          let Me = je[le] - Qe,
            ae = je[le + 1] - Qe;
          return lQ(ee.dom, Me, ae).getClientRects()
        }));
        return Me.after ? new xj(je[Me.i + 1], -1) : new xj(je[Me.i], 1)
      }
      scanTile(ee, Qe) {
        if (!ee.length) return new xj(Qe, 1);
        if (1 == ee.children.length) {
          let je = ee.children[0];
          if (je.isText()) return this.scanText(je, Qe);
          if (je.isComposite()) return this.scanTile(je, Qe)
        }
        let je = [Qe];
        for (let Re = 0, ne = Qe; Re < ee.children.length; Re++) je.push(ne += ee.children[Re].length);
        let le = this.scan(je, (Qe => {
            let je = ee.children[Qe];
            return 48 & je.flags ? null : (1 == je.dom.nodeType ? je.dom : lQ(je.dom, 0, je.length)).getClientRects()
          })),
          Me = ee.children[le.i],
          ae = je[le.i];
        return Me.isText() ? this.scanText(Me, ae) : Me.isComposite() ? this.scanTile(Me, ae) : le.after ? new xj(je[le.i + 1], -1) : new xj(ae, 1)
      }
    }
    const uj = "\uffff";
    class Zj {
      constructor(ee, Qe) {
        this.points = ee, this.view = Qe, this.text = "", this.lineSeparator = Qe.state.facet(le.q.lineSeparator)
      }
      append(ee) {
        this.text += ee
      }
      lineBreak() {
        this.text += uj
      }
      readRange(ee, Qe) {
        if (!ee) return this;
        let je = ee.parentNode;
        for (let le = ee;;) {
          this.findPointBefore(je, le);
          let ee = this.text.length;
          this.readNode(le);
          let Me = ij.get(le),
            ae = le.nextSibling;
          if (ae == Qe) {
            (null === Me || void 0 === Me ? void 0 : Me.breakAfter) && !ae && je != this.view.contentDOM && this.lineBreak();
            break
          }
          let Re = ij.get(ae);
          (Me && Re ? Me.breakAfter : (Me ? Me.breakAfter : Oe(le)) || Oe(ae) && ("BR" != le.nodeName || (null === Me || void 0 === Me ? void 0 : Me.isWidget())) && this.text.length > ee) && !el(ae, Qe) && this.lineBreak(), le = ae
        }
        return this.findPointBefore(je, Qe), this
      }
      readTextNode(ee) {
        let Qe = ee.nodeValue;
        for (let je of this.points) je.node == ee && (je.pos = this.text.length + Math.min(je.offset, Qe.length));
        for (let je = 0, le = this.lineSeparator ? null : /\r\n?|\n/g;;) {
          let Me, ae = -1,
            Re = 1;
          if (this.lineSeparator ? (ae = Qe.indexOf(this.lineSeparator, je), Re = this.lineSeparator.length) : (Me = le.exec(Qe)) && (ae = Me.index, Re = Me[0].length), this.append(Qe.slice(je, ae < 0 ? Qe.length : ae)), ae < 0) break;
          if (this.lineBreak(), Re > 1)
            for (let Qe of this.points) Qe.node == ee && Qe.pos > this.text.length && (Qe.pos -= Re - 1);
          je = ae + Re
        }
      }
      readNode(ee) {
        let Qe = ij.get(ee),
          je = Qe && Qe.overrideDOMText;
        if (null != je) {
          this.findPointInside(ee, je.length);
          for (let ee = je.iter(); !ee.next().done;) ee.lineBreak ? this.lineBreak() : this.append(ee.value)
        } else 3 == ee.nodeType ? this.readTextNode(ee) : "BR" == ee.nodeName ? ee.nextSibling && this.lineBreak() : 1 == ee.nodeType && this.readRange(ee.firstChild, null)
      }
      findPointBefore(ee, Qe) {
        for (let je of this.points) je.node == ee && ee.childNodes[je.offset] == Qe && (je.pos = this.text.length)
      }
      findPointInside(ee, Qe) {
        for (let je of this.points)(3 == ee.nodeType ? je.node == ee : ee.contains(je.node)) && (je.pos = this.text.length + (Dj(ee, je.node, je.offset) ? Qe : 0))
      }
    }

    function Dj(ee, Qe, je) {
      for (;;) {
        if (!Qe || je < xe(Qe)) return !1;
        if (Qe == ee) return !0;
        je = ke(Qe) + 1, Qe = Qe.parentNode
      }
    }

    function el(ee, Qe) {
      let je;
      for (; ee != Qe && ee; ee = ee.nextSibling) {
        let Qe = ij.get(ee);
        if (!(null === Qe || void 0 === Qe ? void 0 : Qe.isWidget())) return !1;
        Qe && (je || (je = [])).push(Qe)
      }
      if (je)
        for (let le of je) {
          let ee = le.overrideDOMText;
          if (null === ee || void 0 === ee ? void 0 : ee.length) return !1
        }
      return !0
    }
    class Ql {
      constructor(ee, Qe) {
        this.node = ee, this.offset = Qe, this.pos = -1
      }
    }
    class jl {
      constructor(ee, Qe, je, Me) {
        this.typeOver = Me, this.bounds = null, this.text = "", this.domChanged = Qe > -1;
        let {
          impreciseHead: ae,
          impreciseAnchor: Re
        } = ee.docView, ne = ee.state.selection;
        if (ee.state.readOnly && Qe > -1) this.newSel = null;
        else if (Qe > -1 && (this.bounds = ll(ee.docView.tile, Qe, je, 0))) {
          let Qe = ae || Re ? [] : function(ee) {
              let Qe = [];
              if (ee.root.activeElement != ee.contentDOM) return Qe;
              let {
                anchorNode: je,
                anchorOffset: le,
                focusNode: Me,
                focusOffset: ae
              } = ee.observer.selectionRange;
              je && (Qe.push(new Ql(je, le)), Me == je && ae == le || Qe.push(new Ql(Me, ae)));
              return Qe
            }(ee),
            je = new Zj(Qe, ee);
          je.readRange(this.bounds.startDOM, this.bounds.endDOM), this.text = je.text, this.newSel = function(ee, Qe) {
            if (0 == ee.length) return null;
            let je = ee[0].pos,
              Me = 2 == ee.length ? ee[1].pos : je;
            return je > -1 && Me > -1 ? le.m.single(je + Qe, Me + Qe) : null
          }(Qe, this.bounds.from)
        } else {
          let Qe = ee.observer.selectionRange,
            je = ae && ae.node == Qe.focusNode && ae.offset == Qe.focusOffset || !He(ee.contentDOM, Qe.focusNode) ? ne.main.head : ee.docView.posFromDOM(Qe.focusNode, Qe.focusOffset),
            Me = Re && Re.node == Qe.anchorNode && Re.offset == Qe.anchorOffset || !He(ee.contentDOM, Qe.anchorNode) ? ne.main.anchor : ee.docView.posFromDOM(Qe.anchorNode, Qe.anchorOffset),
            Ye = ee.viewport;
          if ((he.ios || he.chrome) && ne.main.empty && je != Me && (Ye.from > 0 || Ye.to < ee.state.doc.length)) {
            let Qe = Math.min(je, Me),
              le = Math.max(je, Me),
              ae = Ye.from - Qe,
              Re = Ye.to - le;
            0 != ae && 1 != ae && 0 != Qe || 0 != Re && -1 != Re && le != ee.state.doc.length || (je = 0, Me = ee.state.doc.length)
          }
          if (ee.inputState.composing > -1 && ne.tN.length > 1) this.newSel = ne.replaceRange(le.m.range(Me, je));
          else if (ee.lineWrapping && Me == je && (!ne.main.empty || ne.main.head != je) && ee.inputState.lastTouchTime > Date.now() - 100) {
            let Qe = ee.coordsAtPos(je, -1),
              Me = 0;
            Qe && (Me = ee.inputState.lastTouchY <= Qe.bottom ? -1 : 1), this.newSel = le.m.create([le.m.cursor(je, Me)])
          } else this.newSel = le.m.single(Me, je)
        }
      }
    }

    function ll(ee, Qe, je, le) {
      if (ee.isComposite()) {
        let Me = -1,
          ae = -1,
          Re = -1,
          ne = -1;
        for (let Ye = 0, re = le, oe = le; Ye < ee.children.length; Ye++) {
          let le = ee.children[Ye],
            Ke = re + le.length;
          if (re < Qe && Ke > je) return ll(le, Qe, je, re);
          if (Ke >= Qe && -1 == Me && (Me = Ye, ae = re), re > je && le.dom.parentNode == ee.dom) {
            Re = Ye, ne = oe;
            break
          }
          oe = Ke, re = Ke + le.breakAfter
        }
        return {
          from: ae,
          to: ne < 0 ? le + ee.length : ne,
          startDOM: (Me ? ee.children[Me - 1].dom.nextSibling : null) || ee.dom.firstChild,
          endDOM: Re < ee.children.length && Re >= 0 ? ee.children[Re].dom : null
        }
      }
      return ee.isText() ? {
        from: le,
        to: le + ee.length,
        startDOM: ee.dom,
        endDOM: ee.dom.nextSibling
      } : null
    }

    function Ml(ee, Qe) {
      let je, {
          newSel: Me
        } = Qe,
        {
          state: ae
        } = ee,
        Re = ae.selection.main,
        ne = ee.inputState.lastKeyTime > Date.now() - 100 ? ee.inputState.lastKeyCode : -1;
      if (Qe.bounds) {
        let {
          from: ee,
          to: Me
        } = Qe.bounds, Ye = Re.from, re = null;
        (8 === ne || he.android && Qe.text.length < Me - ee) && (Ye = Re.to, re = "end");
        let oe, Ke, ie = ae.doc.sliceString(ee, Me, uj);
        !Re.empty && Re.from >= ee && Re.to <= Me && (Qe.typeOver || ie != Qe.text) && ie.slice(0, Re.from - ee) == Qe.text.slice(0, Re.from - ee) && ie.slice(Re.to - ee) == Qe.text.slice(oe = Qe.text.length - (ie.length - (Re.to - ee))) ? je = {
          from: Re.from,
          to: Re.to,
          insert: le.M.of(Qe.text.slice(Re.from - ee, oe).split(uj))
        } : (Ke = Rl(ie, Qe.text, Ye - ee, re)) && (he.chrome && 13 == ne && Ke.toB == Ke.from + 2 && Qe.text.slice(Ke.from, Ke.toB) == uj + uj && Ke.toB--, je = {
          from: ee + Ke.from,
          to: ee + Ke.toA,
          insert: le.M.of(Qe.text.slice(Ke.from, Ke.toB).split(uj))
        })
      } else Me && (!ee.hasFocus && ae.facet(XQ) || nl(Me, Re)) && (Me = null);
      if (!je && !Me) return !1;
      if ((he.mac || he.android) && je && je.from == je.to && je.from == Re.head - 1 && /^\. ?$/.test(je.insert.toString()) && "off" == ee.contentDOM.getAttribute("autocorrect") ? (Me && 2 == je.insert.length && (Me = le.m.single(Me.main.anchor - 1, Me.main.head - 1)), je = {
          from: je.from,
          to: je.to,
          insert: le.M.of([je.insert.toString().replace(".", " ")])
        }) : ae.doc.lineAt(Re.from).to < Re.to && ee.docView.lineHasWidget(Re.to) && ee.inputState.insertingTextAt > Date.now() - 50 ? je = {
          from: Re.from,
          to: Re.to,
          insert: ae.toText(ee.inputState.insertingText)
        } : he.chrome && je && je.from == je.to && je.from == Re.head && "\n " == je.insert.toString() && ee.lineWrapping && (Me && (Me = le.m.single(Me.main.anchor - 1, Me.main.head - 1)), je = {
          from: Re.from,
          to: Re.to,
          insert: le.M.of([" "])
        }), je) return al(ee, je, Me, ne);
      if (Me && !nl(Me, Re)) {
        let Qe = !1,
          je = "select";
        return ee.inputState.lastSelectionTime > Date.now() - 50 && ("select" == ee.inputState.lastSelectionOrigin && (Qe = !0), je = ee.inputState.lastSelectionOrigin, "select.pointer" == je && (Me = Oj(ae.facet(lj).map((Qe => Qe(ee))), Me))), ee.dispatch({
          selection: Me,
          scrollIntoView: Qe,
          userEvent: je
        }), !0
      }
      return !1
    }

    function al(ee, Qe, je) {
      let Me = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : -1;
      if (he.ios && ee.inputState.flushIOSKey(Qe)) return !0;
      let ae = ee.state.selection.main;
      if (he.android && (Qe.to == ae.to && (Qe.from == ae.from || Qe.from == ae.from - 1 && " " == ee.state.sliceDoc(Qe.from, ae.from)) && 1 == Qe.insert.length && 2 == Qe.insert.lines && MQ(ee.contentDOM, "Enter", 13) || (Qe.from == ae.from - 1 && Qe.to == ae.to && 0 == Qe.insert.length || 8 == Me && Qe.insert.length < Qe.to - Qe.from && Qe.to > ae.head) && MQ(ee.contentDOM, "Backspace", 8) || Qe.from == ae.from && Qe.to == ae.to + 1 && 0 == Qe.insert.length && MQ(ee.contentDOM, "Delete", 46))) return !0;
      let Re, ne = Qe.insert.toString();
      ee.inputState.composing >= 0 && ee.inputState.composing++;
      let Ye = () => Re || (Re = function(ee, Qe, je) {
        let Me, ae = ee.state,
          Re = ae.selection.main,
          ne = -1;
        if (Qe.from == Qe.to && Qe.from < Re.from || Qe.from > Re.to) {
          let je = Qe.from < Re.from ? -1 : 1,
            le = je < 0 ? Re.from : Re.to,
            Me = kj(ae.facet(lj).map((Qe => Qe(ee))), le, je);
          Qe.from == Me && (ne = Me)
        }
        if (ne > -1) Me = {
          changes: Qe,
          selection: le.m.cursor(Qe.from + Qe.insert.length, -1)
        };
        else if (Qe.from >= Re.from && Qe.to <= Re.to && Qe.to - Qe.from >= (Re.to - Re.from) / 3 && (!je || je.main.empty && je.main.from == Qe.from + Qe.insert.length) && ee.inputState.composing < 0) {
          let je = Re.from < Qe.from ? ae.sliceDoc(Re.from, Qe.from) : "",
            le = Re.to > Qe.to ? ae.sliceDoc(Qe.to, Re.to) : "";
          Me = ae.replaceSelection(ee.state.toText(je + Qe.insert.sliceString(0, void 0, ee.state.lineBreak) + le))
        } else {
          let ne = ae.changes(Qe),
            Ye = je && je.main.to <= ne.newLength ? je.main : void 0;
          if (ae.selection.tN.length > 1 && (ee.inputState.composing >= 0 || ee.inputState.compositionPendingChange) && Qe.to <= Re.to + 10 && Qe.to >= Re.to - 10) {
            let re, oe = ee.state.sliceDoc(Qe.from, Qe.to),
              Ke = je && yj(ee, je.main.head);
            if (Ke) {
              let ee = Qe.insert.length - (Qe.to - Qe.from);
              re = {
                from: Ke.from,
                to: Ke.to - ee
              }
            } else re = ee.state.doc.lineAt(Re.head);
            let ie = Re.to - Qe.to;
            Me = ae.changeByRange((je => {
              if (je.from == Re.from && je.to == Re.to) return {
                changes: ne,
                range: Ye || je.map(ne)
              };
              let Me = je.to - ie,
                Ke = Me - oe.length;
              if (ee.state.sliceDoc(Ke, Me) != oe || Me >= re.from && Ke <= re.to) return {
                range: je
              };
              let Ae = ae.changes({
                  from: Ke,
                  to: Me,
                  insert: Qe.insert
                }),
                we = je.to - Re.to;
              return {
                changes: Ae,
                range: Ye ? le.m.range(Math.max(0, Ye.anchor + we), Math.max(0, Ye.head + we)) : je.map(Ae)
              }
            }))
          } else Me = {
            changes: ne,
            selection: Ye && ae.selection.replaceRange(Ye)
          }
        }
        let Ye = "input.type";
        (ee.composing || ee.inputState.compositionPendingChange && ee.inputState.compositionEndedAt > Date.now() - 50) && (ee.inputState.compositionPendingChange = !1, Ye += ".compose", ee.inputState.compositionFirstChange && (Ye += ".start", ee.inputState.compositionFirstChange = !1));
        return ae.update(Me, {
          userEvent: Ye,
          scrollIntoView: !0
        })
      }(ee, Qe, je));
      return ee.state.facet(JQ).some((je => je(ee, Qe.from, Qe.to, ne, Ye))) || ee.dispatch(Ye()), !0
    }

    function Rl(ee, Qe, je, le) {
      let Me = Math.min(ee.length, Qe.length),
        ae = 0;
      for (; ae < Me && ee.charCodeAt(ae) == Qe.charCodeAt(ae);) ae++;
      if (ae == Me && ee.length == Qe.length) return null;
      let Re = ee.length,
        ne = Qe.length;
      for (; Re > 0 && ne > 0 && ee.charCodeAt(Re - 1) == Qe.charCodeAt(ne - 1);) Re--, ne--;
      if ("end" == le) {
        je -= Re + Math.max(0, ae - Math.min(Re, ne)) - ae
      }
      if (Re < ae && ee.length < Qe.length) {
        ae -= je <= ae && je >= Re ? ae - je : 0, ne = ae + (ne - Re), Re = ae
      } else if (ne < ae) {
        ae -= je <= ae && je >= ne ? ae - je : 0, Re = ae + (Re - ne), ne = ae
      }
      return {
        from: ae,
        toA: Re,
        toB: ne
      }
    }

    function nl(ee, Qe) {
      return Qe.head == ee.main.head && Qe.anchor == ee.main.anchor
    }
    class Yl {
      setSelectionOrigin(ee) {
        this.lastSelectionOrigin = ee, this.lastSelectionTime = Date.now()
      }
      constructor(ee) {
        this.view = ee, this.lastKeyCode = 0, this.lastKeyTime = 0, this.lastTouchTime = 0, this.lastTouchX = 0, this.lastTouchY = 0, this.lastFocusTime = 0, this.lastScrollTop = 0, this.lastScrollLeft = 0, this.lastWheelEvent = 0, this.pendingIOSKey = void 0, this.tabFocusMode = -1, this.lastSelectionOrigin = null, this.lastSelectionTime = 0, this.lastContextMenu = 0, this.scrollHandlers = [], this.handlers = Object.create(null), this.composing = -1, this.compositionFirstChange = null, this.compositionEndedAt = 0, this.compositionPendingKey = !1, this.compositionPendingChange = !1, this.insertingText = "", this.insertingTextAt = 0, this.mouseSelection = null, this.draggedContent = null, this.handleEvent = this.handleEvent.bind(this), this.notifiedFocused = ee.hasFocus, he.safari && ee.contentDOM.addEventListener("input", (() => null)), he.gecko && function(ee) {
          Ul.has(ee) || (Ul.add(ee), ee.addEventListener("copy", (() => {})), ee.addEventListener("cut", (() => {})))
        }(ee.contentDOM.ownerDocument)
      }
      handleEvent(ee) {
        (function(ee, Qe) {
          if (!Qe.bubbles) return !0;
          if (Qe.defaultPrevented) return !1;
          for (let je, le = Qe.target; le != ee.contentDOM; le = le.parentNode)
            if (!le || 11 == le.nodeType || (je = ij.get(le)) && je.isWidget() && !je.isHidden && je.widget.ignoreEvent(Qe)) return !1;
          return !0
        })(this.view, ee) && !this.ignoreDuringComposition(ee) && ("keydown" == ee.type && this.keydown(ee) || (0 != this.view.updateState ? Promise.resolve().then((() => this.runHandlers(ee.type, ee))) : this.runHandlers(ee.type, ee)))
      }
      runHandlers(ee, Qe) {
        let je = this.handlers[ee];
        if (je) {
          for (let ee of je.observers) ee(this.view, Qe);
          for (let ee of je.handlers) {
            if (Qe.defaultPrevented) break;
            if (ee(this.view, Qe)) {
              Qe.preventDefault();
              break
            }
          }
        }
      }
      ensureHandlers(ee) {
        let Qe = ol(ee),
          je = this.handlers,
          le = this.view.contentDOM;
        for (let Me in Qe)
          if ("scroll" != Me) {
            let ee = !Qe[Me].handlers.length,
              ae = je[Me];
            ae && ee != !ae.handlers.length && (le.removeEventListener(Me, this.handleEvent), ae = null), ae || le.addEventListener(Me, this.handleEvent, {
              passive: ee
            })
          } for (let Me in je) "scroll" == Me || Qe[Me] || le.removeEventListener(Me, this.handleEvent);
        this.handlers = Qe
      }
      keydown(ee) {
        if (this.lastKeyCode = ee.keyCode, this.lastKeyTime = Date.now(), 9 == ee.keyCode && this.tabFocusMode > -1 && (!this.tabFocusMode || Date.now() <= this.tabFocusMode)) return !0;
        if (this.tabFocusMode > 0 && 27 != ee.keyCode && Al.indexOf(ee.keyCode) < 0 && (this.tabFocusMode = -1), he.android && he.chrome && !ee.synthetic && (13 == ee.keyCode || 8 == ee.keyCode)) return this.view.observer.delayAndroidKey(ee.key, ee.keyCode), !0;
        let Qe;
        return !he.ios || ee.synthetic || ee.altKey || ee.metaKey || ee.shiftKey || !((Qe = Kl.find((Qe => Qe.keyCode == ee.keyCode))) && !ee.ctrlKey || il.indexOf(ee.key) > -1 && ee.ctrlKey) ? (229 != ee.keyCode && this.view.observer.forceFlush(), !1) : (this.pendingIOSKey = Qe || ee, setTimeout((() => this.flushIOSKey()), 250), !0)
      }
      flushIOSKey(ee) {
        let Qe = this.pendingIOSKey;
        return !!Qe && (!("Enter" == Qe.key && ee && ee.from < ee.to && /^\S+$/.test(ee.insert.toString())) && (this.pendingIOSKey = void 0, MQ(this.view.contentDOM, Qe.key, Qe.keyCode, Qe instanceof KeyboardEvent ? Qe : void 0)))
      }
      ignoreDuringComposition(ee) {
        return !(!/^key/.test(ee.type) || ee.synthetic) && (this.composing > 0 || !!(he.safari && !he.ios && this.compositionPendingKey && Date.now() - this.compositionEndedAt < 100) && (this.compositionPendingKey = !1, !0))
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

    function rl(ee, Qe) {
      return (je, le) => {
        try {
          return Qe.call(ee, le, je)
        } catch (Me) {
          OQ(je.state, Me)
        }
      }
    }

    function ol(ee) {
      let Qe = Object.create(null);

      function je(ee) {
        return Qe[ee] || (Qe[ee] = {
          observers: [],
          handlers: []
        })
      }
      for (let le of ee) {
        let ee = le.spec,
          Qe = ee && ee.plugin.domEventHandlers,
          Me = ee && ee.plugin.domEventObservers;
        if (Qe)
          for (let ae in Qe) {
            let ee = Qe[ae];
            ee && je(ae).handlers.push(rl(le.value, ee))
          }
        if (Me)
          for (let ae in Me) {
            let ee = Me[ae];
            ee && je(ae).observers.push(rl(le.value, ee))
          }
      }
      for (let le in Nl) je(le).handlers.push(Nl[le]);
      for (let le in Pl) je(le).observers.push(Pl[le]);
      return Qe
    }
    const Kl = [{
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
      il = "dthko",
      Al = [16, 17, 18, 20, 91, 92, 224, 225];

    function wl(ee) {
      return .7 * Math.max(0, ee) + 8
    }
    class fl {
      constructor(ee, Qe, je, Me) {
        this.view = ee, this.startEvent = Qe, this.style = je, this.mustSelect = Me, this.scrollSpeed = {
          x: 0,
          y: 0
        }, this.scrolling = -1, this.lastEvent = Qe, this.scrollParents = Ze(ee.contentDOM), this.atoms = ee.state.facet(lj).map((Qe => Qe(ee)));
        let ae = ee.contentDOM.ownerDocument;
        ae.addEventListener("mousemove", this.move = this.move.bind(this)), ae.addEventListener("mouseup", this.up = this.up.bind(this)), this.extend = Qe.shiftKey, this.multiple = ee.state.facet(le.q.allowMultipleSelections) && function(ee, Qe) {
          let je = ee.state.facet(zQ);
          return je.length ? je[0](Qe) : he.mac ? Qe.metaKey : Qe.ctrlKey
        }(ee, Qe), this.dragging = !(! function(ee, Qe) {
          let {
            main: je
          } = ee.state.selection;
          if (je.empty) return !1;
          let le = Ie(ee.root);
          if (!le || 0 == le.rangeCount) return !0;
          let Me = le.getRangeAt(0).getClientRects();
          for (let ae = 0; ae < Me.length; ae++) {
            let ee = Me[ae];
            if (ee.left <= Qe.clientX && ee.right >= Qe.clientX && ee.top <= Qe.clientY && ee.bottom >= Qe.clientY) return !0
          }
          return !1
        }(ee, Qe) || 1 != gl(Qe)) && null
      }
      start(ee) {
        !1 === this.dragging && this.select(ee)
      }
      move(ee) {
        if (0 == ee.buttons) return this.destroy();
        if (this.dragging || null == this.dragging && (Qe = this.startEvent, je = ee, Math.max(Math.abs(Qe.clientX - je.clientX), Math.abs(Qe.clientY - je.clientY)) < 10)) return;
        var Qe, je;
        this.select(this.lastEvent = ee);
        let le = 0,
          Me = 0,
          ae = 0,
          Re = 0,
          ne = this.view.win.innerWidth,
          Ye = this.view.win.innerHeight;
        this.scrollParents.x && ({
          left: ae,
          right: ne
        } = this.scrollParents.x.getBoundingClientRect()), this.scrollParents.y && ({
          top: Re,
          bottom: Ye
        } = this.scrollParents.y.getBoundingClientRect());
        let re = nj(this.view);
        ee.clientX - re.left <= ae + 6 ? le = -wl(ae - ee.clientX) : ee.clientX + re.right >= ne - 6 && (le = wl(ee.clientX - ne)), ee.clientY - re.top <= Re + 6 ? Me = -wl(Re - ee.clientY) : ee.clientY + re.bottom >= Ye - 6 && (Me = wl(ee.clientY - Ye)), this.setScrollSpeed(le, Me)
      }
      up(ee) {
        null == this.dragging && this.select(this.lastEvent), this.dragging || ee.preventDefault(), this.destroy()
      }
      destroy() {
        this.setScrollSpeed(0, 0);
        let ee = this.view.contentDOM.ownerDocument;
        ee.removeEventListener("mousemove", this.move), ee.removeEventListener("mouseup", this.up), this.view.inputState.mouseSelection = this.view.inputState.draggedContent = null
      }
      setScrollSpeed(ee, Qe) {
        this.scrollSpeed = {
          x: ee,
          y: Qe
        }, ee || Qe ? this.scrolling < 0 && (this.scrolling = setInterval((() => this.scroll()), 50)) : this.scrolling > -1 && (clearInterval(this.scrolling), this.scrolling = -1)
      }
      scroll() {
        let {
          x: ee,
          y: Qe
        } = this.scrollSpeed;
        ee && this.scrollParents.x && (this.scrollParents.x.scrollLeft += ee, ee = 0), Qe && this.scrollParents.y && (this.scrollParents.y.scrollTop += Qe, Qe = 0), (ee || Qe) && this.view.win.scrollBy(ee, Qe), !1 === this.dragging && this.select(this.lastEvent)
      }
      select(ee) {
        let {
          view: Qe
        } = this, je = Oj(this.atoms, this.style.get(ee, this.extend, this.multiple));
        !this.mustSelect && je.eq(Qe.state.selection, !1 === this.dragging) || this.view.dispatch({
          selection: je,
          userEvent: "select.pointer"
        }), this.mustSelect = !1
      }
      update(ee) {
        ee.transactions.some((ee => ee.isUserEvent("input.type"))) ? this.destroy() : this.style.update(ee) && setTimeout((() => this.select(this.lastEvent)), 20)
      }
    }
    const Nl = Object.create(null),
      Pl = Object.create(null),
      ml = he.ie && he.ie_version < 15 || he.ios && he.webkit_version < 604;

    function pl(ee, Qe, je) {
      for (let le of ee.facet(Qe)) je = le(je, ee);
      return je
    }

    function cl(ee, Qe) {
      Qe = pl(ee.state, CQ, Qe);
      let je, {
          state: Me
        } = ee,
        ae = 1,
        Re = Me.toText(Qe),
        ne = Re.lines == Me.selection.tN.length;
      if (null != Bl && Me.selection.tN.every((ee => ee.empty)) && Bl == Re.toString()) {
        let ee = -1;
        je = Me.changeByRange((je => {
          let Ye = Me.doc.lineAt(je.from);
          if (Ye.from == ee) return {
            range: je
          };
          ee = Ye.from;
          let re = Me.toText((ne ? Re.line(ae++).text : Qe) + Me.lineBreak);
          return {
            changes: {
              from: Ye.from,
              insert: re
            },
            range: le.m.cursor(je.from + re.length)
          }
        }))
      } else je = ne ? Me.changeByRange((ee => {
        let Qe = Re.line(ae++);
        return {
          changes: {
            from: ee.from,
            to: ee.to,
            insert: Qe.text
          },
          range: le.m.cursor(ee.from + Qe.length)
        }
      })) : Me.replaceSelection(Re);
      ee.dispatch(je, {
        userEvent: "input.paste",
        scrollIntoView: !0
      })
    }

    function vl(ee, Qe, je, Me) {
      if (1 == Me) return le.m.cursor(Qe, je);
      if (2 == Me) return function(ee, Qe) {
        let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          Me = ee.charCategorizer(Qe),
          ae = ee.doc.lineAt(Qe),
          Re = Qe - ae.from;
        if (0 == ae.length) return le.m.cursor(Qe);
        0 == Re ? je = 1 : Re == ae.length && (je = -1);
        let ne = Re,
          Ye = Re;
        je < 0 ? ne = (0, le._)(ae.text, Re, !1) : Ye = (0, le._)(ae.text, Re);
        let re = Me(ae.text.slice(ne, Ye));
        for (; ne > 0;) {
          let ee = (0, le._)(ae.text, ne, !1);
          if (Me(ae.text.slice(ee, ne)) != re) break;
          ne = ee
        }
        for (; Ye < ae.length;) {
          let ee = (0, le._)(ae.text, Ye);
          if (Me(ae.text.slice(Ye, ee)) != re) break;
          Ye = ee
        }
        return le.m.range(ne + ae.from, Ye + ae.from)
      }(ee.state, Qe, je);
      {
        let Me = ee.docView.lineAt(Qe, je),
          ae = ee.state.doc.lineAt(Me ? Me.posAtEnd : Qe),
          Re = Me ? Me.posAtStart : ae.from,
          ne = Me ? Me.posAtEnd : ae.to;
        return ne < ee.state.doc.length && ne == ae.to && ne++, le.m.range(Re, ne)
      }
    }
    Pl.scroll = ee => {
      ee.inputState.lastScrollTop = ee.scrollDOM.scrollTop, ee.inputState.lastScrollLeft = ee.scrollDOM.scrollLeft
    }, Pl.wheel = Pl.mousewheel = ee => {
      ee.inputState.lastWheelEvent = Date.now()
    }, Nl.keydown = (ee, Qe) => (ee.inputState.setSelectionOrigin("select"), 27 == Qe.keyCode && 0 != ee.inputState.tabFocusMode && (ee.inputState.tabFocusMode = Date.now() + 2e3), !1), Pl.touchstart = (ee, Qe) => {
      let je = ee.inputState,
        le = Qe.targetTouches[0];
      je.lastTouchTime = Date.now(), le && (je.lastTouchX = le.clientX, je.lastTouchY = le.clientY), je.setSelectionOrigin("select.pointer")
    }, Pl.touchmove = ee => {
      ee.inputState.setSelectionOrigin("select.pointer")
    }, Nl.mousedown = (ee, Qe) => {
      if (ee.observer.flush(), ee.inputState.lastTouchTime > Date.now() - 2e3) return !1;
      let je = null;
      for (let le of ee.state.facet(TQ))
        if (je = le(ee, Qe), je) break;
      if (je || 0 != Qe.button || (je = function(ee, Qe) {
          let je = ee.posAndSideAtCoords({
              x: Qe.clientX,
              y: Qe.clientY
            }, !1),
            Me = gl(Qe),
            ae = ee.state.selection;
          return {
            update(ee) {
              ee.docChanged && (je.pos = ee.changes.mapPos(je.pos), ae = ae.map(ee.changes))
            },
            get(Qe, Re, ne) {
              let Ye, re = ee.posAndSideAtCoords({
                  x: Qe.clientX,
                  y: Qe.clientY
                }, !1),
                oe = vl(ee, re.pos, re.assoc, Me);
              if (je.pos != re.pos && !Re) {
                let Qe = vl(ee, je.pos, je.assoc, Me),
                  ae = Math.min(Qe.from, oe.from),
                  Re = Math.max(Qe.to, oe.to);
                oe = ae < oe.from ? le.m.range(ae, Re, oe.assoc) : le.m.range(Re, ae, oe.assoc)
              }
              return Re ? ae.replaceRange(ae.main.extend(oe.from, oe.to, oe.assoc)) : ne && 1 == Me && ae.tN.length > 1 && (Ye = function(ee, Qe) {
                for (let je = 0; je < ee.tN.length; je++) {
                  let {
                    from: Me,
                    to: ae
                  } = ee.tN[je];
                  if (Me <= Qe && ae >= Qe) return le.m.create(ee.tN.slice(0, je).concat(ee.tN.slice(je + 1)), ee.mainIndex == je ? 0 : ee.mainIndex - (ee.mainIndex > je ? 1 : 0))
                }
                return null
              }(ae, re.pos)) ? Ye : ne ? ae.addRange(oe) : le.m.create([oe])
            }
          }
        }(ee, Qe)), je) {
        let le = !ee.hasFocus;
        ee.inputState.startMouseSelection(new fl(ee, Qe, je, le)), le && ee.observer.ignore((() => {
          jQ(ee.contentDOM);
          let Qe = ee.root.activeElement;
          Qe && !Qe.contains(ee.contentDOM) && Qe.blur()
        }));
        let Me = ee.inputState.mouseSelection;
        if (Me) return Me.start(Qe), !1 === Me.dragging
      } else ee.inputState.setSelectionOrigin("select.pointer");
      return !1
    };
    const Sl = he.ie && he.ie_version <= 11;
    let hl = null,
      Gl = 0,
      Fl = 0;

    function gl(ee) {
      if (!Sl) return ee.detail;
      let Qe = hl,
        je = Fl;
      return hl = ee, Fl = Date.now(), Gl = !Qe || je > Date.now() - 400 && Math.abs(Qe.clientX - ee.clientX) < 2 && Math.abs(Qe.clientY - ee.clientY) < 2 ? (Gl + 1) % 3 : 1
    }

    function tl(ee, Qe, je, le) {
      if (!(je = pl(ee.state, CQ, je))) return;
      let Me = ee.posAtCoords({
          x: Qe.clientX,
          y: Qe.clientY
        }, !1),
        {
          draggedContent: ae
        } = ee.inputState,
        Re = le && ae && function(ee, Qe) {
          let je = ee.state.facet(LQ);
          return je.length ? je[0](Qe) : he.mac ? !Qe.altKey : !Qe.ctrlKey
        }(ee, Qe) ? {
          from: ae.from,
          to: ae.to
        } : null,
        ne = {
          from: Me,
          insert: je
        },
        Ye = ee.state.changes(Re ? [Re, ne] : ne);
      ee.focus(), ee.dispatch({
        changes: Ye,
        selection: {
          anchor: Ye.mapPos(Me, -1),
          head: Ye.mapPos(Me, 1)
        },
        userEvent: Re ? "move.drop" : "input.drop"
      }), ee.inputState.draggedContent = null
    }
    Nl.dragstart = (ee, Qe) => {
      let {
        selection: {
          main: je
        }
      } = ee.state;
      if (Qe.target.draggable) {
        let Me = ee.docView.tile.nearest(Qe.target);
        if (Me && Me.isWidget()) {
          let ee = Me.posAtStart,
            Qe = ee + Me.length;
          (ee >= je.to || Qe <= je.from) && (je = le.m.range(ee, Qe))
        }
      }
      let {
        inputState: Me
      } = ee;
      return Me.mouseSelection && (Me.mouseSelection.dragging = !0), Me.draggedContent = je, Qe.dataTransfer && (Qe.dataTransfer.setData("Text", pl(ee.state, yQ, ee.state.sliceDoc(je.from, je.to))), Qe.dataTransfer.effectAllowed = "copyMove"), !1
    }, Nl.dragend = ee => (ee.inputState.draggedContent = null, !1), Nl.drop = (ee, Qe) => {
      if (!Qe.dataTransfer) return !1;
      if (ee.state.readOnly) return !0;
      let je = Qe.dataTransfer.files;
      if (je && je.length) {
        let le = Array(je.length),
          Me = 0,
          ae = () => {
            ++Me == je.length && tl(ee, Qe, le.filter((ee => null != ee)).join(ee.state.lineBreak), !1)
          };
        for (let ee = 0; ee < je.length; ee++) {
          let Qe = new FileReader;
          Qe.onerror = ae, Qe.onload = () => {
            /[\x00-\x08\x0e-\x1f]{2}/.test(Qe.result) || (le[ee] = Qe.result), ae()
          }, Qe.readAsText(je[ee])
        }
        return !0
      } {
        let je = Qe.dataTransfer.getData("Text");
        if (je) return tl(ee, Qe, je, !0), !0
      }
      return !1
    }, Nl.paste = (ee, Qe) => {
      if (ee.state.readOnly) return !0;
      ee.observer.flush();
      let je = ml ? null : Qe.clipboardData;
      return je ? (cl(ee, je.getData("text/plain") || je.getData("text/uri-list")), !0) : (function(ee) {
        let Qe = ee.dom.parentNode;
        if (!Qe) return;
        let je = Qe.appendChild(document.createElement("textarea"));
        je.style.cssText = "position: fixed; left: -10000px; top: 10px", je.focus(), setTimeout((() => {
          ee.focus(), je.remove(), cl(ee, je.value)
        }), 50)
      }(ee), !1)
    };
    let Bl = null;
    Nl.copy = Nl.cut = (ee, Qe) => {
      if (!se(ee.contentDOM, ee.observer.selectionRange)) return !1;
      let {
        text: je,
        tN: le,
        linewise: Me
      } = function(ee) {
        let Qe = [],
          je = [],
          le = !1;
        for (let Me of ee.selection.tN) Me.empty || (Qe.push(ee.sliceDoc(Me.from, Me.to)), je.push(Me));
        if (!Qe.length) {
          let Me = -1;
          for (let {
              from: le
            }
            of ee.selection.tN) {
            let ae = ee.doc.lineAt(le);
            ae.number > Me && (Qe.push(ae.text), je.push({
              from: ae.from,
              to: Math.min(ee.doc.length, ae.to + 1)
            })), Me = ae.number
          }
          le = !0
        }
        return {
          text: pl(ee, yQ, Qe.join(ee.lineBreak)),
          tN: je,
          linewise: le
        }
      }(ee.state);
      if (!je && !Me) return !1;
      Bl = Me ? je : null, "cut" != Qe.type || ee.state.readOnly || ee.dispatch({
        changes: le,
        scrollIntoView: !0,
        userEvent: "delete.cut"
      });
      let ae = ml ? null : Qe.clipboardData;
      return ae ? (ae.clearData(), ae.setData("text/plain", je), !0) : (function(ee, Qe) {
        let je = ee.dom.parentNode;
        if (!je) return;
        let le = je.appendChild(document.createElement("textarea"));
        le.style.cssText = "position: fixed; left: -10000px; top: 10px", le.value = Qe, le.focus(), le.selectionEnd = Qe.length, le.selectionStart = 0, setTimeout((() => {
          le.remove(), ee.focus()
        }), 50)
      }(ee, je), !1)
    };
    const zl = le.e.define();

    function Ll(ee, Qe) {
      let je = [];
      for (let le of ee.facet(WQ)) {
        let Me = le(ee, Qe);
        Me && je.push(Me)
      }
      return je.length ? ee.update({
        effects: je,
        annotations: zl.of(!0)
      }) : null
    }

    function Tl(ee) {
      setTimeout((() => {
        let Qe = ee.hasFocus;
        if (Qe != ee.inputState.notifiedFocused) {
          let je = Ll(ee.state, Qe);
          je ? ee.dispatch(je) : ee.update([])
        }
      }), 10)
    }
    Pl.focus = ee => {
      ee.inputState.lastFocusTime = Date.now(), ee.scrollDOM.scrollTop || !ee.inputState.lastScrollTop && !ee.inputState.lastScrollLeft || (ee.scrollDOM.scrollTop = ee.inputState.lastScrollTop, ee.scrollDOM.scrollLeft = ee.inputState.lastScrollLeft), Tl(ee)
    }, Pl.blur = ee => {
      ee.observer.clearSelectionRange(), Tl(ee)
    }, Pl.compositionstart = Pl.compositionupdate = ee => {
      ee.observer.editContext || (null == ee.inputState.compositionFirstChange && (ee.inputState.compositionFirstChange = !0), ee.inputState.composing < 0 && (ee.inputState.composing = 0))
    }, Pl.compositionend = ee => {
      ee.observer.editContext || (ee.inputState.composing = -1, ee.inputState.compositionEndedAt = Date.now(), ee.inputState.compositionPendingKey = !0, ee.inputState.compositionPendingChange = ee.observer.pendingRecords().length > 0, ee.inputState.compositionFirstChange = null, he.chrome && he.android ? ee.observer.flushSoon() : ee.inputState.compositionPendingChange ? Promise.resolve().then((() => ee.observer.flush())) : setTimeout((() => {
        ee.inputState.composing < 0 && ee.docView.hasComposition && ee.update([])
      }), 50))
    }, Pl.contextmenu = ee => {
      ee.inputState.lastContextMenu = Date.now()
    }, Nl.beforeinput = (ee, Qe) => {
      var je, le;
      if ("insertText" != Qe.inputType && "insertCompositionText" != Qe.inputType || (ee.inputState.insertingText = Qe.data, ee.inputState.insertingTextAt = Date.now()), "insertReplacementText" == Qe.inputType && ee.observer.editContext) {
        let le = null === (je = Qe.dataTransfer) || void 0 === je ? void 0 : je.getData("text/plain"),
          Me = Qe.getTargetRanges();
        if (le && Me.length) {
          let Qe = Me[0],
            je = ee.posAtDOM(Qe.startContainer, Qe.startOffset),
            ae = ee.posAtDOM(Qe.endContainer, Qe.endOffset);
          return al(ee, {
            from: je,
            to: ae,
            insert: ee.state.toText(le)
          }, null), !0
        }
      }
      let Me;
      if (he.chrome && he.android && (Me = Kl.find((ee => ee.inputType == Qe.inputType))) && (ee.observer.delayAndroidKey(Me.key, Me.keyCode), "Backspace" == Me.key || "Delete" == Me.key)) {
        let Qe = (null === (le = window.visualViewport) || void 0 === le ? void 0 : le.height) || 0;
        setTimeout((() => {
          var je;
          ((null === (je = window.visualViewport) || void 0 === je ? void 0 : je.height) || 0) > Qe + 10 && ee.hasFocus && (ee.contentDOM.blur(), ee.focus())
        }), 100)
      }
      return he.ios && "deleteContentForward" == Qe.inputType && ee.observer.flushSoon(), he.safari && "insertText" == Qe.inputType && ee.inputState.composing >= 0 && setTimeout((() => Pl.compositionend(ee, Qe)), 20), !1
    };
    const Ul = new Set;
    const ql = ["pre-wrap", "normal", "pre-line", "break-spaces"];
    let Jl = !1;

    function Wl() {
      Jl = !1
    }
    class Cl {
      constructor(ee) {
        this.lineWrapping = ee, this.doc = le.M.empty, this.heightSamples = {}, this.lineHeight = 14, this.charWidth = 7, this.textHeight = 14, this.lineLength = 30
      }
      heightForGap(ee, Qe) {
        let je = this.doc.lineAt(Qe).number - this.doc.lineAt(ee).number + 1;
        return this.lineWrapping && (je += Math.max(0, Math.ceil((Qe - ee - je * this.lineLength * .5) / this.lineLength))), this.lineHeight * je
      }
      heightForLine(ee) {
        if (!this.lineWrapping) return this.lineHeight;
        return (1 + Math.max(0, Math.ceil((ee - this.lineLength) / Math.max(1, this.lineLength - 5)))) * this.lineHeight
      }
      setDoc(ee) {
        return this.doc = ee, this
      }
      mustRefreshForWrapping(ee) {
        return ql.indexOf(ee) > -1 != this.lineWrapping
      }
      mustRefreshForHeights(ee) {
        let Qe = !1;
        for (let je = 0; je < ee.length; je++) {
          let le = ee[je];
          le < 0 ? je++ : this.heightSamples[Math.floor(10 * le)] || (Qe = !0, this.heightSamples[Math.floor(10 * le)] = !0)
        }
        return Qe
      }
      refresh(ee, Qe, je, le, Me, ae) {
        let Re = ql.indexOf(ee) > -1,
          ne = Math.abs(Qe - this.lineHeight) > .3 || this.lineWrapping != Re || Math.abs(je - this.charWidth) > .1;
        if (this.lineWrapping = Re, this.lineHeight = Qe, this.charWidth = je, this.textHeight = le, this.lineLength = Me, ne) {
          this.heightSamples = {};
          for (let ee = 0; ee < ae.length; ee++) {
            let Qe = ae[ee];
            Qe < 0 ? ee++ : this.heightSamples[Math.floor(10 * Qe)] = !0
          }
        }
        return ne
      }
    }
    class yl {
      constructor(ee, Qe) {
        this.from = ee, this.heights = Qe, this.index = 0
      }
      get more() {
        return this.index < this.heights.length
      }
    }
    class Il {
      constructor(ee, Qe, je, le, Me) {
        this.from = ee, this.length = Qe, this.top = je, this.height = le, this._content = Me
      }
      get type() {
        return "number" == typeof this._content ? Le.Text : Array.isArray(this._content) ? this._content : this._content.type
      }
      get to() {
        return this.from + this.length
      }
      get bottom() {
        return this.top + this.height
      }
      get widget() {
        return this._content instanceof Je ? this._content.widget : null
      }
      get widgetLineBreaks() {
        return "number" == typeof this._content ? this._content : 0
      }
      join(ee) {
        let Qe = (Array.isArray(this._content) ? this._content : [this]).concat(Array.isArray(ee._content) ? ee._content : [ee]);
        return new Il(this.from, this.length + ee.length, this.top, this.height + ee.height, Qe)
      }
    }
    var Hl = function(ee) {
      return ee[ee.ByPos = 0] = "ByPos", ee[ee.ByHeight = 1] = "ByHeight", ee[ee.ByPosNoHeight = 2] = "ByPosNoHeight", ee
    }(Hl || (Hl = {}));
    const sl = .001;
    class bl {
      constructor(ee, Qe) {
        let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2;
        this.length = ee, this.height = Qe, this.flags = je
      }
      get outdated() {
        return (2 & this.flags) > 0
      }
      set outdated(ee) {
        this.flags = (ee ? 2 : 0) | -3 & this.flags
      }
      setHeight(ee) {
        this.height != ee && (Math.abs(this.height - ee) > sl && (Jl = !0), this.height = ee)
      }
      replace(ee, Qe, je) {
        return bl.of(je)
      }
      decomposeLeft(ee, Qe) {
        Qe.push(this)
      }
      decomposeRight(ee, Qe) {
        Qe.push(this)
      }
      applyChanges(ee, Qe, je, le) {
        let Me = this,
          ae = je.doc;
        for (let Re = le.length - 1; Re >= 0; Re--) {
          let {
            fromA: ne,
            toA: Ye,
            fromB: re,
            toB: oe
          } = le[Re], Ke = Me.lineAt(ne, Hl.ByPosNoHeight, je.setDoc(Qe), 0, 0), ie = Ke.to >= Ye ? Ke : Me.lineAt(Ye, Hl.ByPosNoHeight, je, 0, 0);
          for (oe += ie.to - Ye, Ye = ie.to; Re > 0 && Ke.from <= le[Re - 1].toA;) ne = le[Re - 1].fromA, re = le[Re - 1].fromB, Re--, ne < Ke.from && (Ke = Me.lineAt(ne, Hl.ByPosNoHeight, je, 0, 0));
          re += Ke.from - ne, ne = Ke.from;
          let Ae = ul.build(je.setDoc(ae), ee, re, oe);
          Me = dl(Me, Me.replace(ne, Ye, Ae))
        }
        return Me.updateHeight(je, 0)
      }
      static empty() {
        return new Xl(0, 0, 0)
      }
      static of (ee) {
        if (1 == ee.length) return ee[0];
        let Qe = 0,
          je = ee.length,
          le = 0,
          Me = 0;
        for (;;)
          if (Qe == je)
            if (le > 2 * Me) {
              let Me = ee[Qe - 1];
              Me.break ? ee.splice(--Qe, 1, Me.left, null, Me.right) : ee.splice(--Qe, 1, Me.left, Me.right), je += 1 + Me.break, le -= Me.size
            } else {
              if (!(Me > 2 * le)) break;
              {
                let Qe = ee[je];
                Qe.break ? ee.splice(je, 1, Qe.left, null, Qe.right) : ee.splice(je, 1, Qe.left, Qe.right), je += 2 + Qe.break, Me -= Qe.size
              }
            }
        else if (le < Me) {
          let je = ee[Qe++];
          je && (le += je.size)
        } else {
          let Qe = ee[--je];
          Qe && (Me += Qe.size)
        }
        let ae = 0;
        return null == ee[Qe - 1] ? (ae = 1, Qe--) : null == ee[Qe] && (ae = 1, je++), new El(bl.of(ee.slice(0, Qe)), ae, bl.of(ee.slice(je)))
      }
    }

    function dl(ee, Qe) {
      return ee == Qe ? ee : (ee.constructor != Qe.constructor && (Jl = !0), Qe)
    }
    bl.prototype.size = 1;
    const kl = Te.replace({});
    class Ol extends bl {
      constructor(ee, Qe, je) {
        super(ee, Qe), this.deco = je, this.spaceAbove = 0
      }
      mainBlock(ee, Qe) {
        return new Il(Qe, this.length, ee + this.spaceAbove, this.height - this.spaceAbove, this.deco || 0)
      }
      blockAt(ee, Qe, je, le) {
        return this.spaceAbove && ee < je + this.spaceAbove ? new Il(le, 0, je, this.spaceAbove, kl) : this.mainBlock(je, le)
      }
      lineAt(ee, Qe, je, le, Me) {
        let ae = this.mainBlock(le, Me);
        return this.spaceAbove ? this.blockAt(0, je, le, Me).join(ae) : ae
      }
      forEachLine(ee, Qe, je, le, Me, ae) {
        ee <= Me + this.length && Qe >= Me && ae(this.lineAt(0, Hl.ByPos, je, le, Me))
      }
      setMeasuredHeight(ee) {
        let Qe = ee.heights[ee.index++];
        Qe < 0 ? (this.spaceAbove = -Qe, Qe = ee.heights[ee.index++]) : this.spaceAbove = 0, this.setHeight(Qe)
      }
      updateHeight(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          je = arguments.length > 3 ? arguments[3] : void 0;
        return je && je.from <= Qe && je.more && this.setMeasuredHeight(je), this.outdated = !1, this
      }
      toString() {
        return `block(${this.length})`
      }
    }
    class Xl extends Ol {
      constructor(ee, Qe, je) {
        super(ee, Qe, null), this.collapsed = 0, this.widgetHeight = 0, this.breaks = 0, this.spaceAbove = je
      }
      mainBlock(ee, Qe) {
        return new Il(Qe, this.length, ee + this.spaceAbove, this.height - this.spaceAbove, this.breaks)
      }
      replace(ee, Qe, je) {
        let le = je[0];
        return 1 == je.length && (le instanceof Xl || le instanceof xl && 4 & le.flags) && Math.abs(this.length - le.length) < 10 ? (le instanceof xl ? le = new Xl(le.length, this.height, this.spaceAbove) : le.height = this.height, this.outdated || (le.outdated = !1), le) : bl.of(je)
      }
      updateHeight(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          je = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          le = arguments.length > 3 ? arguments[3] : void 0;
        return le && le.from <= Qe && le.more ? this.setMeasuredHeight(le) : (je || this.outdated) && (this.spaceAbove = 0, this.setHeight(Math.max(this.widgetHeight, ee.heightForLine(this.length - this.collapsed)) + this.breaks * ee.lineHeight)), this.outdated = !1, this
      }
      toString() {
        return `line(${this.length}${this.collapsed?-this.collapsed:""}${this.widgetHeight?":"+this.widgetHeight:""})`
      }
    }
    class xl extends bl {
      constructor(ee) {
        super(ee, 0)
      }
      heightMetrics(ee, Qe) {
        let je, le = ee.doc.lineAt(Qe).number,
          Me = ee.doc.lineAt(Qe + this.length).number,
          ae = Me - le + 1,
          Re = 0;
        if (ee.lineWrapping) {
          let Qe = Math.min(this.height, ee.lineHeight * ae);
          je = Qe / ae, this.length > ae + 1 && (Re = (this.height - Qe) / (this.length - ae - 1))
        } else je = this.height / ae;
        return {
          firstLine: le,
          lastLine: Me,
          perLine: je,
          perChar: Re
        }
      }
      blockAt(ee, Qe, je, le) {
        let {
          firstLine: Me,
          lastLine: ae,
          perLine: Re,
          perChar: ne
        } = this.heightMetrics(Qe, le);
        if (Qe.lineWrapping) {
          let Me = le + (ee < Qe.lineHeight ? 0 : Math.round(Math.max(0, Math.min(1, (ee - je) / this.height)) * this.length)),
            ae = Qe.doc.lineAt(Me),
            Ye = Re + ae.length * ne,
            re = Math.max(je, ee - Ye / 2);
          return new Il(ae.from, ae.length, re, Ye, 0)
        } {
          let le = Math.max(0, Math.min(ae - Me, Math.floor((ee - je) / Re))),
            {
              from: ne,
              length: Ye
            } = Qe.doc.line(Me + le);
          return new Il(ne, Ye, je + Re * le, Re, 0)
        }
      }
      lineAt(ee, Qe, je, le, Me) {
        if (Qe == Hl.ByHeight) return this.blockAt(ee, je, le, Me);
        if (Qe == Hl.ByPosNoHeight) {
          let {
            from: Qe,
            to: le
          } = je.doc.lineAt(ee);
          return new Il(Qe, le - Qe, 0, 0, 0)
        }
        let {
          firstLine: ae,
          perLine: Re,
          perChar: ne
        } = this.heightMetrics(je, Me), Ye = je.doc.lineAt(ee), re = Re + Ye.length * ne, oe = Ye.number - ae, Ke = le + Re * oe + ne * (Ye.from - Me - oe);
        return new Il(Ye.from, Ye.length, Math.max(le, Math.min(Ke, le + this.height - re)), re, 0)
      }
      forEachLine(ee, Qe, je, le, Me, ae) {
        ee = Math.max(ee, Me), Qe = Math.min(Qe, Me + this.length);
        let {
          firstLine: Re,
          perLine: ne,
          perChar: Ye
        } = this.heightMetrics(je, Me);
        for (let re = ee, oe = le; re <= Qe;) {
          let Qe = je.doc.lineAt(re);
          if (re == ee) {
            let je = Qe.number - Re;
            oe += ne * je + Ye * (ee - Me - je)
          }
          let le = ne + Ye * Qe.length;
          ae(new Il(Qe.from, Qe.length, oe, le, 0)), oe += le, re = Qe.to + 1
        }
      }
      replace(ee, Qe, je) {
        let le = this.length - Qe;
        if (le > 0) {
          let ee = je[je.length - 1];
          ee instanceof xl ? je[je.length - 1] = new xl(ee.length + le) : je.push(null, new xl(le - 1))
        }
        if (ee > 0) {
          let Qe = je[0];
          Qe instanceof xl ? je[0] = new xl(ee + Qe.length) : je.unshift(new xl(ee - 1), null)
        }
        return bl.of(je)
      }
      decomposeLeft(ee, Qe) {
        Qe.push(new xl(ee - 1), null)
      }
      decomposeRight(ee, Qe) {
        Qe.push(null, new xl(this.length - ee - 1))
      }
      updateHeight(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          je = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          le = arguments.length > 3 ? arguments[3] : void 0,
          Me = Qe + this.length;
        if (le && le.from <= Qe + this.length && le.more) {
          let je = [],
            ae = Math.max(Qe, le.from),
            Re = -1;
          for (le.from > Qe && je.push(new xl(le.from - Qe - 1).updateHeight(ee, Qe)); ae <= Me && le.more;) {
            let Qe = ee.doc.lineAt(ae).length;
            je.length && je.push(null);
            let Me = le.heights[le.index++],
              ne = 0;
            Me < 0 && (ne = -Me, Me = le.heights[le.index++]), -1 == Re ? Re = Me : Math.abs(Me - Re) >= sl && (Re = -2);
            let Ye = new Xl(Qe, Me, ne);
            Ye.outdated = !1, je.push(Ye), ae += Qe + 1
          }
          ae <= Me && je.push(null, new xl(Me - ae).updateHeight(ee, ae));
          let ne = bl.of(je);
          return (Re < 0 || Math.abs(ne.height - this.height) >= sl || Math.abs(Re - this.heightMetrics(ee, Qe).perLine) >= sl) && (Jl = !0), dl(this, ne)
        }
        return (je || this.outdated) && (this.setHeight(ee.heightForGap(Qe, Qe + this.length)), this.outdated = !1), this
      }
      toString() {
        return `gap(${this.length})`
      }
    }
    class El extends bl {
      constructor(ee, Qe, je) {
        super(ee.length + Qe + je.length, ee.height + je.height, Qe | (ee.outdated || je.outdated ? 2 : 0)), this.left = ee, this.right = je, this.size = ee.size + je.size
      }
      get break() {
        return 1 & this.flags
      }
      blockAt(ee, Qe, je, le) {
        let Me = je + this.left.height;
        return ee < Me ? this.left.blockAt(ee, Qe, je, le) : this.right.blockAt(ee, Qe, Me, le + this.left.length + this.break)
      }
      lineAt(ee, Qe, je, le, Me) {
        let ae = le + this.left.height,
          Re = Me + this.left.length + this.break,
          ne = Qe == Hl.ByHeight ? ee < ae : ee < Re,
          Ye = ne ? this.left.lineAt(ee, Qe, je, le, Me) : this.right.lineAt(ee, Qe, je, ae, Re);
        if (this.break || (ne ? Ye.to < Re : Ye.from > Re)) return Ye;
        let re = Qe == Hl.ByPosNoHeight ? Hl.ByPosNoHeight : Hl.ByPos;
        return ne ? Ye.join(this.right.lineAt(Re, re, je, ae, Re)) : this.left.lineAt(Re, re, je, le, Me).join(Ye)
      }
      forEachLine(ee, Qe, je, le, Me, ae) {
        let Re = le + this.left.height,
          ne = Me + this.left.length + this.break;
        if (this.break) ee < ne && this.left.forEachLine(ee, Qe, je, le, Me, ae), Qe >= ne && this.right.forEachLine(ee, Qe, je, Re, ne, ae);
        else {
          let Ye = this.lineAt(ne, Hl.ByPos, je, le, Me);
          ee < Ye.from && this.left.forEachLine(ee, Ye.from - 1, je, le, Me, ae), Ye.to >= ee && Ye.from <= Qe && ae(Ye), Qe > Ye.to && this.right.forEachLine(Ye.to + 1, Qe, je, Re, ne, ae)
        }
      }
      replace(ee, Qe, je) {
        let le = this.left.length + this.break;
        if (Qe < le) return this.balanced(this.left.replace(ee, Qe, je), this.right);
        if (ee > this.left.length) return this.balanced(this.left, this.right.replace(ee - le, Qe - le, je));
        let Me = [];
        ee > 0 && this.decomposeLeft(ee, Me);
        let ae = Me.length;
        for (let Re of je) Me.push(Re);
        if (ee > 0 && Vl(Me, ae - 1), Qe < this.length) {
          let ee = Me.length;
          this.decomposeRight(Qe, Me), Vl(Me, ee)
        }
        return bl.of(Me)
      }
      decomposeLeft(ee, Qe) {
        let je = this.left.length;
        if (ee <= je) return this.left.decomposeLeft(ee, Qe);
        Qe.push(this.left), this.break && (je++, ee >= je && Qe.push(null)), ee > je && this.right.decomposeLeft(ee - je, Qe)
      }
      decomposeRight(ee, Qe) {
        let je = this.left.length,
          le = je + this.break;
        if (ee >= le) return this.right.decomposeRight(ee - le, Qe);
        ee < je && this.left.decomposeRight(ee, Qe), this.break && ee < le && Qe.push(null), Qe.push(this.right)
      }
      balanced(ee, Qe) {
        return ee.size > 2 * Qe.size || Qe.size > 2 * ee.size ? bl.of(this.break ? [ee, null, Qe] : [ee, Qe]) : (this.left = dl(this.left, ee), this.right = dl(this.right, Qe), this.setHeight(ee.height + Qe.height), this.outdated = ee.outdated || Qe.outdated, this.size = ee.size + Qe.size, this.length = ee.length + this.break+Qe.length, this)
      }
      updateHeight(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          je = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          le = arguments.length > 3 ? arguments[3] : void 0,
          {
            left: Me,
            right: ae
          } = this,
          Re = Qe + Me.length + this.break,
          ne = null;
        return le && le.from <= Qe + Me.length && le.more ? ne = Me = Me.updateHeight(ee, Qe, je, le) : Me.updateHeight(ee, Qe, je), le && le.from <= Re + ae.length && le.more ? ne = ae = ae.updateHeight(ee, Re, je, le) : ae.updateHeight(ee, Re, je), ne ? this.balanced(Me, ae) : (this.height = this.left.height + this.right.height, this.outdated = !1, this)
      }
      toString() {
        return this.left + (this.break ? " " : "-") + this.right
      }
    }

    function Vl(ee, Qe) {
      let je, le;
      null == ee[Qe] && (je = ee[Qe - 1]) instanceof xl && (le = ee[Qe + 1]) instanceof xl && ee.splice(Qe - 1, 3, new xl(je.length + 1 + le.length))
    }
    class ul {
      constructor(ee, Qe) {
        this.pos = ee, this.oracle = Qe, this.nodes = [], this.lineStart = -1, this.lineEnd = -1, this.covering = null, this.writtenTo = ee
      }
      get isCovered() {
        return this.covering && this.nodes[this.nodes.length - 1] == this.covering
      }
      span(ee, Qe) {
        if (this.lineStart > -1) {
          let ee = Math.min(Qe, this.lineEnd),
            je = this.nodes[this.nodes.length - 1];
          je instanceof Xl ? je.length += ee - this.pos : (ee > this.pos || !this.isCovered) && this.nodes.push(new Xl(ee - this.pos, -1, 0)), this.writtenTo = ee, Qe > ee && (this.nodes.push(null), this.writtenTo++, this.lineStart = -1)
        }
        this.pos = Qe
      }
      point(ee, Qe, je) {
        if (ee < Qe || je.heightRelevant) {
          let le = je.widget ? je.widget.estimatedHeight : 0,
            Me = je.widget ? je.widget.lineBreaks : 0;
          le < 0 && (le = this.oracle.lineHeight);
          let ae = Qe - ee;
          je.block ? this.TMe(new Ol(ae, le, je)) : (ae || Me || le >= 5) && this.addLineDeco(le, Me, ae)
        } else Qe > ee && this.span(ee, Qe);
        this.lineEnd > -1 && this.lineEnd < this.pos && (this.lineEnd = this.oracle.doc.lineAt(this.pos).to)
      }
      enterLine() {
        if (this.lineStart > -1) return;
        let {
          from: ee,
          to: Qe
        } = this.oracle.doc.lineAt(this.pos);
        this.lineStart = ee, this.lineEnd = Qe, this.writtenTo < ee && ((this.writtenTo < ee - 1 || null == this.nodes[this.nodes.length - 1]) && this.nodes.push(this.blankContent(this.writtenTo, ee - 1)), this.nodes.push(null)), this.pos > ee && this.nodes.push(new Xl(this.pos - ee, -1, 0)), this.writtenTo = this.pos
      }
      blankContent(ee, Qe) {
        let je = new xl(Qe - ee);
        return this.oracle.doc.lineAt(ee).to == Qe && (je.flags |= 4), je
      }
      ensureLine() {
        this.enterLine();
        let ee = this.nodes.length ? this.nodes[this.nodes.length - 1] : null;
        if (ee instanceof Xl) return ee;
        let Qe = new Xl(0, -1, 0);
        return this.nodes.push(Qe), Qe
      }
      TMe(ee) {
        this.enterLine();
        let Qe = ee.deco;
        Qe && Qe.startSide > 0 && !this.isCovered && this.ensureLine(), this.nodes.push(ee), this.writtenTo = this.pos = this.pos + ee.length, Qe && Qe.endSide > 0 && (this.covering = ee)
      }
      addLineDeco(ee, Qe, je) {
        let le = this.ensureLine();
        le.length += je, le.collapsed += je, le.widgetHeight = Math.max(le.widgetHeight, ee), le.breaks += Qe, this.writtenTo = this.pos = this.pos + je
      }
      finish(ee) {
        let Qe = 0 == this.nodes.length ? null : this.nodes[this.nodes.length - 1];
        !(this.lineStart > -1) || Qe instanceof Xl || this.isCovered ? (this.writtenTo < this.pos || null == Qe) && this.nodes.push(this.blankContent(this.writtenTo, this.pos)) : this.nodes.push(new Xl(0, -1, 0));
        let je = ee;
        for (let le of this.nodes) le instanceof Xl && le.updateHeight(this.oracle, je), je += le ? le.length : 1;
        return this.nodes
      }
      static build(ee, Qe, je, Me) {
        let ae = new ul(je, ee);
        return le.D.spans(Qe, je, Me, ae, 0), ae.finish(je)
      }
    }
    class Zl {
      constructor() {
        this.changes = []
      }
      compareRange() {}
      comparePoint(ee, Qe, je, le) {
        (ee < Qe || je && je.heightRelevant || le && le.heightRelevant) && Ce(ee, Qe, this.changes, 5)
      }
    }

    function Dl(ee, Qe) {
      let je = ee.getBoundingClientRect(),
        le = ee.ownerDocument,
        Me = le.defaultView || window,
        ae = Math.max(0, je.left),
        Re = Math.min(Me.innerWidth, je.right),
        ne = Math.max(0, je.top),
        Ye = Math.min(Me.innerHeight, je.bottom);
      for (let re = ee.parentNode; re && re != le.body;)
        if (1 == re.nodeType) {
          let Qe = re,
            je = window.getComputedStyle(Qe);
          if ((Qe.scrollHeight > Qe.clientHeight || Qe.scrollWidth > Qe.clientWidth) && "visible" != je.overflow) {
            let je = Qe.getBoundingClientRect();
            ae = Math.max(ae, je.left), Re = Math.min(Re, je.right), ne = Math.max(ne, je.top), Ye = Math.min(re == ee.parentNode ? Me.innerHeight : Ye, je.bottom)
          }
          re = "absolute" == je.position || "fixed" == je.position ? Qe.offsetParent : Qe.parentNode
        } else {
          if (11 != re.nodeType) break;
          re = re.host
        } return {
        left: ae - je.left,
        right: Math.max(ae, Re) - je.left,
        top: ne - (je.top + Qe),
        bottom: Math.max(ne, Ye) - (je.top + Qe)
      }
    }

    function eM(ee, Qe) {
      let je = ee.getBoundingClientRect();
      return {
        left: 0,
        right: je.right - je.left,
        top: Qe,
        bottom: je.bottom - (je.top + Qe)
      }
    }
    class QM {
      constructor(ee, Qe, je, le) {
        this.from = ee, this.to = Qe, this.size = je, this.displaySize = le
      }
      static same(ee, Qe) {
        if (ee.length != Qe.length) return !1;
        for (let je = 0; je < ee.length; je++) {
          let le = ee[je],
            Me = Qe[je];
          if (le.from != Me.from || le.to != Me.to || le.size != Me.size) return !1
        }
        return !0
      }
      draw(ee, Qe) {
        return Te.replace({
          widget: new jM(this.displaySize * (Qe ? ee.scaleY : ee.scaleX), Qe)
        }).range(this.from, this.to)
      }
    }
    class jM extends ze {
      constructor(ee, Qe) {
        super(), this.size = ee, this.vertical = Qe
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
    class lM {
      constructor(ee, Qe) {
        this.view = ee, this.state = Qe, this.pixelViewport = {
          left: 0,
          right: window.innerWidth,
          top: 0,
          bottom: 0
        }, this.inView = !0, this.paddingTop = 0, this.paddingBottom = 0, this.contentDOMWidth = 0, this.contentDOMHeight = 0, this.editorHeight = 0, this.editorWidth = 0, this.scaleX = 1, this.scaleY = 1, this.scrollOffset = 0, this.scrolledToBottom = !1, this.scrollAnchorPos = 0, this.scrollAnchorHeight = -1, this.scaler = nM, this.scrollTarget = null, this.printing = !1, this.mustMeasureContent = !0, this.defaultTextDirection = rQ.LTR, this.ale = [], this.mustEnforceCursorAssoc = !1;
        let je = Qe.facet(DQ).some((ee => "function" != typeof ee && "cm-lineWrapping" == ee.class));
        this.heightOracle = new Cl(je), this.stateDeco = YM(Qe), this.heightMap = bl.empty().applyChanges(this.stateDeco, le.M.empty, this.heightOracle.setDoc(Qe.doc), [new rj(0, 0, 0, Qe.doc.length)]);
        for (let le = 0; le < 2 && (this.viewport = this.getViewport(0, null), this.updateForViewport()); le++);
        this.updateViewportLines(), this.lineGaps = this.ensureLineGaps([]), this.lineGapDeco = Te.set(this.lineGaps.map((ee => ee.draw(this, !1)))), this.scrollParent = ee.scrollDOM, this.computeVisibleRanges()
      }
      updateForViewport() {
        let ee = [this.viewport],
          {
            main: Qe
          } = this.state.selection;
        for (let je = 0; je <= 1; je++) {
          let le = je ? Qe.head : Qe.anchor;
          if (!ee.some((ee => {
              let {
                from: Qe,
                to: je
              } = ee;
              return le >= Qe && le <= je
            }))) {
            let {
              from: Qe,
              to: je
            } = this.lineBlockAt(le);
            ee.push(new MM(Qe, je))
          }
        }
        return this.viewports = ee.sort(((ee, Qe) => ee.from - Qe.from)), this.updateScaler()
      }
      updateScaler() {
        let ee = this.scaler;
        return this.scaler = this.heightMap.height <= 7e6 ? nM : new rM(this.heightOracle, this.heightMap, this.viewports), ee.eq(this.scaler) ? 0 : 2
      }
      updateViewportLines() {
        this.viewportLines = [], this.heightMap.forEachLine(this.viewport.from, this.viewport.to, this.heightOracle.setDoc(this.state.doc), 0, 0, (ee => {
          this.viewportLines.push(oM(ee, this.scaler))
        }))
      }
      update(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.state = ee.state;
        let je = this.stateDeco;
        this.stateDeco = YM(this.state);
        let Me = ee.changedRanges,
          ae = rj.extendWithRanges(Me, function(ee, Qe, je) {
            let Me = new Zl;
            return le.D.compare(ee, Qe, je, Me, 0), Me.changes
          }(je, this.stateDeco, ee ? ee.changes : le.ChangeSet.empty(this.state.doc.length))),
          Re = this.heightMap.height,
          ne = this.scrolledToBottom ? null : this.scrollAnchorAt(this.scrollOffset);
        Wl(), this.heightMap = this.heightMap.applyChanges(this.stateDeco, ee.startState.doc, this.heightOracle.setDoc(this.state.doc), ae), (this.heightMap.height != Re || Jl) && (ee.flags |= 2), ne ? (this.scrollAnchorPos = ee.changes.mapPos(ne.from, -1), this.scrollAnchorHeight = ne.top) : (this.scrollAnchorPos = -1, this.scrollAnchorHeight = Re);
        let Ye = ae.length ? this.mapViewport(this.viewport, ee.changes) : this.viewport;
        (Qe && (Qe.range.head < Ye.from || Qe.range.head > Ye.to) || !this.viewportIsAppropriate(Ye)) && (Ye = this.getViewport(0, Qe));
        let re = Ye.from != this.viewport.from || Ye.to != this.viewport.to;
        this.viewport = Ye, ee.flags |= this.updateForViewport(), (re || !ee.changes.empty || 2 & ee.flags) && this.updateViewportLines(), (this.lineGaps.length || this.viewport.to - this.viewport.from > 4e3) && this.updateLineGaps(this.ensureLineGaps(this.mapLineGaps(this.lineGaps, ee.changes))), ee.flags |= this.computeVisibleRanges(ee.changes), Qe && (this.scrollTarget = Qe), !this.mustEnforceCursorAssoc && (ee.selectionSet || ee.focusChanged) && ee.view.lineWrapping && ee.state.selection.main.empty && ee.state.selection.main.assoc && !ee.state.facet(HQ) && (this.mustEnforceCursorAssoc = !0)
      }
      measure() {
        let {
          view: ee
        } = this, Qe = ee.contentDOM, je = window.getComputedStyle(Qe), Me = this.heightOracle, ae = je.whiteSpace;
        this.defaultTextDirection = "rtl" == je.direction ? rQ.RTL : rQ.LTR;
        let Re = this.heightOracle.mustRefreshForWrapping(ae) || "refresh" === this.mustMeasureContent,
          ne = Qe.getBoundingClientRect(),
          Ye = Re || this.mustMeasureContent || this.contentDOMHeight != ne.height;
        this.contentDOMHeight = ne.height, this.mustMeasureContent = !1;
        let re = 0,
          oe = 0;
        if (ne.width && ne.height) {
          let {
            scaleX: ee,
            scaleY: je
          } = ue(Qe, ne);
          (ee > .005 && Math.abs(this.scaleX - ee) > .005 || je > .005 && Math.abs(this.scaleY - je) > .005) && (this.scaleX = ee, this.scaleY = je, re |= 16, Re = Ye = !0)
        }
        let Ke = (parseInt(je.paddingTop) || 0) * this.scaleY,
          ie = (parseInt(je.paddingBottom) || 0) * this.scaleY;
        this.paddingTop == Ke && this.paddingBottom == ie || (this.paddingTop = Ke, this.paddingBottom = ie, re |= 18), this.editorWidth != ee.scrollDOM.clientWidth && (Me.lineWrapping && (Ye = !0), this.editorWidth = ee.scrollDOM.clientWidth, re |= 16);
        let Ae = Ze(this.view.contentDOM, !1).y;
        Ae != this.scrollParent && (this.scrollParent = Ae, this.scrollAnchorHeight = -1, this.scrollOffset = 0);
        let we = this.getScrollOffset();
        this.scrollOffset != we && (this.scrollAnchorHeight = -1, this.scrollOffset = we), this.scrolledToBottom = aQ(this.scrollParent || ee.win);
        let fe = (this.printing ? eM : Dl)(Qe, this.paddingTop),
          Ne = fe.top - this.pixelViewport.top,
          Pe = fe.bottom - this.pixelViewport.bottom;
        this.pixelViewport = fe;
        let me = this.pixelViewport.bottom > this.pixelViewport.top && this.pixelViewport.right > this.pixelViewport.left;
        if (me != this.inView && (this.inView = me, me && (Ye = !0)), !this.inView && !this.scrollTarget && ! function(ee) {
            let Qe = ee.getBoundingClientRect(),
              je = ee.ownerDocument.defaultView || window;
            return Qe.left < je.innerWidth && Qe.right > 0 && Qe.top < je.innerHeight && Qe.bottom > 0
          }(ee.dom)) return 0;
        let pe = ne.width;
        if (this.contentDOMWidth == pe && this.editorHeight == ee.scrollDOM.clientHeight || (this.contentDOMWidth = ne.width, this.editorHeight = ee.scrollDOM.clientHeight, re |= 16), Ye) {
          let Qe = ee.docView.measureVisibleLineHeights(this.viewport);
          if (Me.mustRefreshForHeights(Qe) && (Re = !0), Re || Me.lineWrapping && Math.abs(pe - this.contentDOMWidth) > Me.charWidth) {
            let {
              lineHeight: je,
              charWidth: le,
              textHeight: ne
            } = ee.docView.measureTextSize();
            Re = je > 0 && Me.refresh(ae, je, le, ne, Math.max(5, pe / le), Qe), Re && (ee.docView.minWidth = 0, re |= 16)
          }
          Ne > 0 && Pe > 0 ? oe = Math.max(Ne, Pe) : Ne < 0 && Pe < 0 && (oe = Math.min(Ne, Pe)), Wl();
          for (let je of this.viewports) {
            let ae = je.from == this.viewport.from ? Qe : ee.docView.measureVisibleLineHeights(je);
            this.heightMap = (Re ? bl.empty().applyChanges(this.stateDeco, le.M.empty, this.heightOracle, [new rj(0, 0, 0, ee.state.doc.length)]) : this.heightMap).updateHeight(Me, 0, Re, new yl(je.from, ae))
          }
          Jl && (re |= 2)
        }
        let ce = !this.viewportIsAppropriate(this.viewport, oe) || this.scrollTarget && (this.scrollTarget.range.head < this.viewport.from || this.scrollTarget.range.head > this.viewport.to);
        return ce && (2 & re && (re |= this.updateScaler()), this.viewport = this.getViewport(oe, this.scrollTarget), re |= this.updateForViewport()), (2 & re || ce) && this.updateViewportLines(), (this.lineGaps.length || this.viewport.to - this.viewport.from > 4e3) && this.updateLineGaps(this.ensureLineGaps(Re ? [] : this.lineGaps, ee)), re |= this.computeVisibleRanges(), this.mustEnforceCursorAssoc && (this.mustEnforceCursorAssoc = !1, ee.docView.enforceCursorAssoc()), re
      }
      get visibleTop() {
        return this.scaler.fromDOM(this.pixelViewport.top)
      }
      get visibleBottom() {
        return this.scaler.fromDOM(this.pixelViewport.bottom)
      }
      getViewport(ee, Qe) {
        let je = .5 - Math.max(-.5, Math.min(.5, ee / 1e3 / 2)),
          le = this.heightMap,
          Me = this.heightOracle,
          {
            visibleTop: ae,
            visibleBottom: Re
          } = this,
          ne = new MM(le.lineAt(ae - 1e3 * je, Hl.ByHeight, Me, 0, 0).from, le.lineAt(Re + 1e3 * (1 - je), Hl.ByHeight, Me, 0, 0).to);
        if (Qe) {
          let {
            head: ee
          } = Qe.range;
          if (ee < ne.from || ee > ne.to) {
            let je, ae = Math.min(this.editorHeight, this.pixelViewport.bottom - this.pixelViewport.top),
              Re = le.lineAt(ee, Hl.ByPos, Me, 0, 0);
            je = "center" == Qe.y ? (Re.top + Re.bottom) / 2 - ae / 2 : "start" == Qe.y || "nearest" == Qe.y && ee < ne.from ? Re.top : Re.bottom - ae, ne = new MM(le.lineAt(je - 500, Hl.ByHeight, Me, 0, 0).from, le.lineAt(je + ae + 500, Hl.ByHeight, Me, 0, 0).to)
          }
        }
        return ne
      }
      mapViewport(ee, Qe) {
        let je = Qe.mapPos(ee.from, -1),
          le = Qe.mapPos(ee.to, 1);
        return new MM(this.heightMap.lineAt(je, Hl.ByPos, this.heightOracle, 0, 0).from, this.heightMap.lineAt(le, Hl.ByPos, this.heightOracle, 0, 0).to)
      }
      viewportIsAppropriate(ee) {
        let {
          from: Qe,
          to: je
        } = ee, le = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (!this.inView) return !0;
        let {
          top: Me
        } = this.heightMap.lineAt(Qe, Hl.ByPos, this.heightOracle, 0, 0), {
          bottom: ae
        } = this.heightMap.lineAt(je, Hl.ByPos, this.heightOracle, 0, 0), {
          visibleTop: Re,
          visibleBottom: ne
        } = this;
        return (0 == Qe || Me <= Re - Math.max(10, Math.min(-le, 250))) && (je == this.state.doc.length || ae >= ne + Math.max(10, Math.min(le, 250))) && Me > Re - 2e3 && ae < ne + 2e3
      }
      mapLineGaps(ee, Qe) {
        if (!ee.length || Qe.empty) return ee;
        let je = [];
        for (let le of ee) Qe.touchesRange(le.from, le.to) || je.push(new QM(Qe.mapPos(le.from), Qe.mapPos(le.to), le.size, le.displaySize));
        return je
      }
      ensureLineGaps(ee, Qe) {
        let je = this.heightOracle.lineWrapping,
          Me = je ? 1e4 : 2e3,
          ae = Me >> 1,
          Re = Me << 1;
        if (this.defaultTextDirection != rQ.LTR && !je) return [];
        let ne = [],
          Ye = (Me, Re, re, oe) => {
            if (Re - Me < ae) return;
            let Ke = this.state.selection.main,
              ie = [Ke.from];
            Ke.empty || ie.push(Ke.to);
            for (let ee of ie)
              if (ee > Me && ee < Re) return Ye(Me, ee - 10, re, oe), void Ye(ee + 10, Re, re, oe);
            let Ae = function(ee, Qe) {
              for (let je of ee)
                if (Qe(je)) return je;
              return
            }(ee, (ee => ee.from >= re.from && ee.to <= re.to && Math.abs(ee.from - Me) < ae && Math.abs(ee.to - Re) < ae && !ie.some((Qe => ee.from < Qe && ee.to > Qe))));
            if (!Ae) {
              if (Re < re.to && Qe && je && Qe.ale.some((ee => ee.from <= Re && ee.to >= Re))) {
                let ee = Qe.moveToLineBoundary(le.m.cursor(Re), !1, !0).head;
                ee > Me && (Re = ee)
              }
              let ee = this.gapSize(re, Me, Re, oe);
              Ae = new QM(Me, Re, ee, je || ee < 2e6 ? ee : 2e6)
            }
            ne.push(Ae)
          },
          re = Qe => {
            if (Qe.length < Re || Qe.type != Le.Text) return;
            let ae = function(ee, Qe, je) {
              let Me = [],
                ae = ee,
                Re = 0;
              le.D.spans(je, ee, Qe, {
                span() {},
                point(ee, Qe) {
                  ee > ae && (Me.push({
                    from: ae,
                    to: ee
                  }), Re += ee - ae), ae = Qe
                }
              }, 20), ae < Qe && (Me.push({
                from: ae,
                to: Qe
              }), Re += Qe - ae);
              return {
                total: Re,
                tN: Me
              }
            }(Qe.from, Qe.to, this.stateDeco);
            if (ae.total < Re) return;
            let ne, re, oe = this.scrollTarget ? this.scrollTarget.range.head : null;
            if (je) {
              let ee, je, le = Me / this.heightOracle.lineLength * this.heightOracle.lineHeight;
              if (null != oe) {
                let Me = RM(ae, oe),
                  Re = ((this.visibleBottom - this.visibleTop) / 2 + le) / Qe.height;
                ee = Me - Re, je = Me + Re
              } else ee = (this.visibleTop - Qe.top - le) / Qe.height, je = (this.visibleBottom - Qe.top + le) / Qe.height;
              ne = aM(ae, ee), re = aM(ae, je)
            } else {
              let je = ae.total * this.heightOracle.charWidth,
                le = Me * this.heightOracle.charWidth,
                Re = 0;
              if (je > 2e6)
                for (let Me of ee) Me.from >= Qe.from && Me.from < Qe.to && Me.size != Me.displaySize && Me.from * this.heightOracle.charWidth + Re < this.pixelViewport.left && (Re = Me.size - Me.displaySize);
              let Ye, Ke, ie = this.pixelViewport.left + Re,
                Ae = this.pixelViewport.right + Re;
              if (null != oe) {
                let ee = RM(ae, oe),
                  Qe = ((Ae - ie) / 2 + le) / je;
                Ye = ee - Qe, Ke = ee + Qe
              } else Ye = (ie - le) / je, Ke = (Ae + le) / je;
              ne = aM(ae, Ye), re = aM(ae, Ke)
            }
            ne > Qe.from && Ye(Qe.from, ne, Qe, ae), re < Qe.to && Ye(re, Qe.to, Qe, ae)
          };
        for (let le of this.viewportLines) Array.isArray(le.type) ? le.type.forEach(re) : re(le);
        return ne
      }
      gapSize(ee, Qe, je, le) {
        let Me = RM(le, je) - RM(le, Qe);
        return this.heightOracle.lineWrapping ? ee.height * Me : le.total * this.heightOracle.charWidth * Me
      }
      updateLineGaps(ee) {
        QM.same(ee, this.lineGaps) || (this.lineGaps = ee, this.lineGapDeco = Te.set(ee.map((ee => ee.draw(this, this.heightOracle.lineWrapping)))))
      }
      computeVisibleRanges(ee) {
        let Qe = this.stateDeco;
        this.lineGaps.length && (Qe = Qe.concat(this.lineGapDeco));
        let je = [];
        le.D.spans(Qe, this.viewport.from, this.viewport.to, {
          span(ee, Qe) {
            je.push({
              from: ee,
              to: Qe
            })
          },
          point() {}
        }, 20);
        let Me = 0;
        if (je.length != this.ale.length) Me = 12;
        else
          for (let le = 0; le < je.length && !(8 & Me); le++) {
            let Qe = this.ale[le],
              ae = je[le];
            Qe.from == ae.from && Qe.to == ae.to || (Me |= 4, ee && ee.mapPos(Qe.from, -1) == ae.from && ee.mapPos(Qe.to, 1) == ae.to || (Me |= 8))
          }
        return this.ale = je, Me
      }
      lineBlockAt(ee) {
        return ee >= this.viewport.from && ee <= this.viewport.to && this.viewportLines.find((Qe => Qe.from <= ee && Qe.to >= ee)) || oM(this.heightMap.lineAt(ee, Hl.ByPos, this.heightOracle, 0, 0), this.scaler)
      }
      lineBlockAtHeight(ee) {
        return ee >= this.viewportLines[0].top && ee <= this.viewportLines[this.viewportLines.length - 1].bottom && this.viewportLines.find((Qe => Qe.top <= ee && Qe.bottom >= ee)) || oM(this.heightMap.lineAt(this.scaler.fromDOM(ee), Hl.ByHeight, this.heightOracle, 0, 0), this.scaler)
      }
      getScrollOffset() {
        return (this.scrollParent == this.view.scrollDOM ? this.scrollParent.scrollTop : (this.scrollParent ? this.scrollParent.getBoundingClientRect().top : 0) - this.view.contentDOM.getBoundingClientRect().top) * this.scaleY
      }
      scrollAnchorAt(ee) {
        let Qe = this.lineBlockAtHeight(ee + 8);
        return Qe.from >= this.viewport.from || this.viewportLines[0].top - ee > 200 ? Qe : this.viewportLines[0]
      }
      elementAtHeight(ee) {
        return oM(this.heightMap.blockAt(this.scaler.fromDOM(ee), this.heightOracle, 0, 0), this.scaler)
      }
      get docHeight() {
        return this.scaler.toDOM(this.heightMap.height)
      }
      get contentHeight() {
        return this.docHeight + this.paddingTop + this.paddingBottom
      }
    }
    class MM {
      constructor(ee, Qe) {
        this.from = ee, this.to = Qe
      }
    }

    function aM(ee, Qe) {
      let {
        total: je,
        tN: le
      } = ee;
      if (Qe <= 0) return le[0].from;
      if (Qe >= 1) return le[le.length - 1].to;
      let Me = Math.floor(je * Qe);
      for (let ae = 0;; ae++) {
        let {
          from: ee,
          to: Qe
        } = le[ae], je = Qe - ee;
        if (Me <= je) return ee + Me;
        Me -= je
      }
    }

    function RM(ee, Qe) {
      let je = 0;
      for (let {
          from: le,
          to: Me
        }
        of ee.tN) {
        if (Qe <= Me) {
          je += Qe - le;
          break
        }
        je += Me - le
      }
      return je / ee.total
    }
    const nM = {
      toDOM: ee => ee,
      fromDOM: ee => ee,
      scale: 1,
      eq(ee) {
        return ee == this
      }
    };

    function YM(ee) {
      let Qe = ee.facet(ej).filter((ee => "function" != typeof ee)),
        je = ee.facet(jj).filter((ee => "function" != typeof ee));
      return je.length && Qe.push(le.D.join(je)), Qe
    }
    class rM {
      constructor(ee, Qe, je) {
        let le = 0,
          Me = 0,
          ae = 0;
        this.viewports = je.map((je => {
          let {
            from: Me,
            to: ae
          } = je, Re = Qe.lineAt(Me, Hl.ByPos, ee, 0, 0).top, ne = Qe.lineAt(ae, Hl.ByPos, ee, 0, 0).bottom;
          return le += ne - Re, {
            from: Me,
            to: ae,
            top: Re,
            bottom: ne,
            domTop: 0,
            domBottom: 0
          }
        })), this.scale = (7e6 - le) / (Qe.height - le);
        for (let Re of this.viewports) Re.domTop = ae + (Re.top - Me) * this.scale, ae = Re.domBottom = Re.domTop + (Re.bottom - Re.top), Me = Re.bottom
      }
      toDOM(ee) {
        for (let Qe = 0, je = 0, le = 0;; Qe++) {
          let Me = Qe < this.viewports.length ? this.viewports[Qe] : null;
          if (!Me || ee < Me.top) return le + (ee - je) * this.scale;
          if (ee <= Me.bottom) return Me.domTop + (ee - Me.top);
          je = Me.bottom, le = Me.domBottom
        }
      }
      fromDOM(ee) {
        for (let Qe = 0, je = 0, le = 0;; Qe++) {
          let Me = Qe < this.viewports.length ? this.viewports[Qe] : null;
          if (!Me || ee < Me.domTop) return je + (ee - le) / this.scale;
          if (ee <= Me.domBottom) return Me.top + (ee - Me.domTop);
          je = Me.bottom, le = Me.domBottom
        }
      }
      eq(ee) {
        return ee instanceof rM && (this.scale == ee.scale && this.viewports.length == ee.viewports.length && this.viewports.every(((Qe, je) => Qe.from == ee.viewports[je].from && Qe.to == ee.viewports[je].to)))
      }
    }

    function oM(ee, Qe) {
      if (1 == Qe.scale) return ee;
      let je = Qe.toDOM(ee.top),
        le = Qe.toDOM(ee.bottom);
      return new Il(ee.from, ee.length, je, le - je, Array.isArray(ee._content) ? ee._content.map((ee => oM(ee, Qe))) : ee._content)
    }
    const KM = le.u.define({
        combine: ee => ee.join(" ")
      }),
      iM = le.u.define({
        combine: ee => ee.indexOf(!0) > -1
      }),
      AM = Me.d.newName(),
      wM = Me.d.newName(),
      fM = Me.d.newName(),
      NM = {
        "&light": "." + wM,
        "&dark": "." + fM
      };

    function PM(ee, Qe, je) {
      return new Me.d(Qe, {
        finish: Qe => /&/.test(Qe) ? Qe.replace(/&\w*/, (Qe => {
          if ("&" == Qe) return ee;
          if (!je || !je[Qe]) throw new RangeError(`Unsupported selector: ${Qe}`);
          return je[Qe]
        })) : ee + " " + Qe
      })
    }
    const mM = PM("." + AM, {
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
      }, NM),
      pM = {
        childList: !0,
        characterData: !0,
        subtree: !0,
        attributes: !0,
        characterDataOldValue: !0
      },
      cM = he.ie && he.ie_version <= 11;
    class vM {
      constructor(ee) {
        this.view = ee, this.active = !1, this.editContext = null, this.selectionRange = new De, this.selectionChanged = !1, this.delayedFlush = -1, this.resizeTimeout = -1, this.queue = [], this.delayedAndroidKey = null, this.flushingAndroidKey = -1, this.lastChange = 0, this.scrollTargets = [], this.intersection = null, this.resizeScroll = null, this.intersecting = !1, this.gapIntersection = null, this.gaps = [], this.printQuery = null, this.parentCheck = -1, this.dom = ee.contentDOM, this.observer = new MutationObserver((Qe => {
          for (let ee of Qe) this.queue.push(ee);
          (he.ie && he.ie_version <= 11 || he.ios && ee.composing) && Qe.some((ee => "childList" == ee.type && ee.removedNodes.length || "characterData" == ee.type && ee.oldValue.length > ee.target.nodeValue.length)) ? this.flushSoon() : this.flush()
        })), !window.EditContext || !he.android || !1 === ee.constructor.EDIT_CONTEXT || he.chrome && he.chrome_version < 126 || (this.editContext = new GM(ee), ee.state.facet(XQ) && (ee.contentDOM.editContext = this.editContext.editContext)), cM && (this.onCharData = ee => {
          this.queue.push({
            target: ee.target,
            type: "characterData",
            oldValue: ee.prevValue
          }), this.flushSoon()
        }), this.onSelectionChange = this.onSelectionChange.bind(this), this.kS = this.kS.bind(this), this.onPrint = this.onPrint.bind(this), this.onScroll = this.onScroll.bind(this), window.matchMedia && (this.printQuery = window.matchMedia("print")), "function" == typeof ResizeObserver && (this.resizeScroll = new ResizeObserver((() => {
          var ee;
          (null === (ee = this.view.docView) || void 0 === ee ? void 0 : ee.lastUpdate) < Date.now() - 75 && this.kS()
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
      kS() {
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
        if (this.gapIntersection && (ee.length != this.gaps.length || this.gaps.some(((Qe, je) => Qe != ee[je])))) {
          this.gapIntersection.disconnect();
          for (let Qe of ee) this.gapIntersection.observe(Qe);
          this.gaps = ee
        }
      }
      onSelectionChange(ee) {
        let Qe = this.selectionChanged;
        if (!this.readSelectionRange() || this.delayedAndroidKey) return;
        let {
          view: je
        } = this, le = this.selectionRange;
        if (je.state.facet(XQ) ? je.root.activeElement != this.dom : !se(this.dom, le)) return;
        let Me = le.anchorNode && je.docView.tile.nearest(le.anchorNode);
        Me && Me.isWidget() && Me.widget.ignoreEvent(ee) ? Qe || (this.selectionChanged = !1) : (he.ie && he.ie_version <= 11 || he.android && he.chrome) && !je.state.selection.main.empty && le.focusNode && de(le.focusNode, le.focusOffset, le.anchorNode, le.anchorOffset) ? this.flushSoon() : this.flush(!1)
      }
      readSelectionRange() {
        let {
          view: ee
        } = this, Qe = Ie(ee.root);
        if (!Qe) return !1;
        let je = he.safari && 11 == ee.root.nodeType && ee.root.activeElement == this.dom && function(ee, Qe) {
          if (Qe.getComposedRanges) {
            let je = Qe.getComposedRanges(ee.root)[0];
            if (je) return hM(ee, je)
          }
          let je = null;

          function le(ee) {
            ee.preventDefault(), ee.stopImmediatePropagation(), je = ee.getTargetRanges()[0]
          }
          return ee.contentDOM.addEventListener("beforeinput", le, !0), ee.dom.ownerDocument.execCommand("indent"), ee.contentDOM.removeEventListener("beforeinput", le, !0), je ? hM(ee, je) : null
        }(this.view, Qe) || Qe;
        if (!je || this.selectionRange.eq(je)) return !1;
        let le = se(this.dom, je);
        return le && !this.selectionChanged && ee.inputState.lastFocusTime > Date.now() - 200 && ee.inputState.lastTouchTime < Date.now() - 300 && function(ee, Qe) {
          let je = Qe.focusNode,
            le = Qe.focusOffset;
          if (!je || Qe.anchorNode != je || Qe.anchorOffset != le) return !1;
          for (le = Math.min(le, xe(je));;)
            if (le) {
              if (1 != je.nodeType) return !1;
              let ee = je.childNodes[le - 1];
              "false" == ee.contentEditable ? le-- : (je = ee, le = xe(je))
            } else {
              if (je == ee) return !0;
              le = ke(je), je = je.parentNode
            }
        }(this.dom, je) ? (this.view.inputState.lastFocusTime = 0, ee.docView.updateSelection(), !1) : (this.selectionRange.setRange(je), le && (this.selectionChanged = !0), !0)
      }
      setSelectionRange(ee, Qe) {
        this.selectionRange.set(ee.node, ee.offset, Qe.node, Qe.offset), this.selectionChanged = !1
      }
      clearSelectionRange() {
        this.selectionRange.set(null, 0, null, 0)
      }
      listenForScroll() {
        this.parentCheck = -1;
        let ee = 0,
          Qe = null;
        for (let je = this.dom; je;)
          if (1 == je.nodeType) !Qe && ee < this.scrollTargets.length && this.scrollTargets[ee] == je ? ee++ : Qe || (Qe = this.scrollTargets.slice(0, ee)), Qe && Qe.push(je), je = je.assignedSlot || je.parentNode;
          else {
            if (11 != je.nodeType) break;
            je = je.host
          } if (ee < this.scrollTargets.length && !Qe && (Qe = this.scrollTargets.slice(0, ee)), Qe) {
          for (let ee of this.scrollTargets) ee.removeEventListener("scroll", this.onScroll);
          for (let ee of this.scrollTargets = Qe) ee.addEventListener("scroll", this.onScroll)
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
        this.active || (this.observer.observe(this.dom, pM), cM && this.dom.addEventListener("DOMCharacterDataModified", this.onCharData), this.active = !0)
      }
      stop() {
        this.active && (this.active = !1, this.observer.disconnect(), cM && this.dom.removeEventListener("DOMCharacterDataModified", this.onCharData))
      }
      clear() {
        this.processRecords(), this.queue.length = 0, this.selectionChanged = !1
      }
      delayAndroidKey(ee, Qe) {
        var je;
        if (!this.delayedAndroidKey) {
          let ee = () => {
            let ee = this.delayedAndroidKey;
            if (ee) {
              this.clearDelayedAndroidKey(), this.view.inputState.lastKeyCode = ee.keyCode, this.view.inputState.lastKeyTime = Date.now(), !this.flush() && ee.force && MQ(this.dom, ee.key, ee.keyCode)
            }
          };
          this.flushingAndroidKey = this.view.win.requestAnimationFrame(ee)
        }
        this.delayedAndroidKey && "Enter" != ee || (this.delayedAndroidKey = {
          key: ee,
          keyCode: Qe,
          force: this.lastChange < Date.now() - 50 || !!(null === (je = this.delayedAndroidKey) || void 0 === je ? void 0 : je.force)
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
        let Qe = -1,
          je = -1,
          le = !1;
        for (let Me of ee) {
          let ee = this.readMutation(Me);
          ee && (ee.typeOver && (le = !0), -1 == Qe ? ({
            from: Qe,
            to: je
          } = ee) : (Qe = Math.min(ee.from, Qe), je = Math.max(ee.to, je)))
        }
        return {
          from: Qe,
          to: je,
          typeOver: le
        }
      }
      readChange() {
        let {
          from: ee,
          to: Qe,
          typeOver: je
        } = this.processRecords(), le = this.selectionChanged && se(this.dom, this.selectionRange);
        if (ee < 0 && !le) return null;
        ee > -1 && (this.lastChange = Date.now()), this.view.inputState.lastFocusTime = 0, this.selectionChanged = !1;
        let Me = new jl(this.view, ee, Qe, je);
        return this.view.docView.domChanged = {
          newSel: Me.newSel ? Me.newSel.main : null
        }, Me
      }
      flush() {
        let ee = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        if (this.delayedFlush >= 0 || this.delayedAndroidKey) return !1;
        ee && this.readSelectionRange();
        let Qe = this.readChange();
        if (!Qe) return this.view.requestMeasure(), !1;
        let je = this.view.state,
          le = Ml(this.view, Qe);
        return this.view.state == je && (Qe.domChanged || Qe.newSel && !nl(this.view.state.selection, Qe.newSel.main)) && this.view.update([]), le
      }
      readMutation(ee) {
        let Qe = this.view.docView.tile.nearest(ee.target);
        if (!Qe || Qe.isWidget()) return null;
        if (Qe.markDirty("attributes" == ee.type), "childList" == ee.type) {
          let je = SM(Qe, ee.previousSibling || ee.target.previousSibling, -1),
            le = SM(Qe, ee.nextSibling || ee.target.nextSibling, 1);
          return {
            from: je ? Qe.posAfter(je) : Qe.posAtStart,
            to: le ? Qe.posBefore(le) : Qe.posAtEnd,
            typeOver: !1
          }
        }
        return "characterData" == ee.type ? {
          from: Qe.posAtStart,
          to: Qe.posAtEnd,
          typeOver: ee.target.nodeValue == ee.oldValue
        } : null
      }
      setWindow(ee) {
        ee != this.win && (this.removeWindowListeners(this.win), this.win = ee, this.addWindowListeners(this.win))
      }
      addWindowListeners(ee) {
        ee.addEventListener("resize", this.kS), this.printQuery ? this.printQuery.addEventListener ? this.printQuery.addEventListener("change", this.onPrint) : this.printQuery.addListener(this.onPrint) : ee.addEventListener("beforeprint", this.onPrint), ee.addEventListener("scroll", this.onScroll), ee.document.addEventListener("selectionchange", this.onSelectionChange)
      }
      removeWindowListeners(ee) {
        ee.removeEventListener("scroll", this.onScroll), ee.removeEventListener("resize", this.kS), this.printQuery ? this.printQuery.removeEventListener ? this.printQuery.removeEventListener("change", this.onPrint) : this.printQuery.removeListener(this.onPrint) : ee.removeEventListener("beforeprint", this.onPrint), ee.document.removeEventListener("selectionchange", this.onSelectionChange)
      }
      update(ee) {
        this.editContext && (this.editContext.update(ee), ee.startState.facet(XQ) != ee.state.facet(XQ) && (ee.view.contentDOM.editContext = ee.state.facet(XQ) ? this.editContext.editContext : null))
      }
      destroy() {
        var ee, Qe, je;
        this.stop(), null === (ee = this.intersection) || void 0 === ee || ee.disconnect(), null === (Qe = this.gapIntersection) || void 0 === Qe || Qe.disconnect(), null === (je = this.resizeScroll) || void 0 === je || je.disconnect();
        for (let le of this.scrollTargets) le.removeEventListener("scroll", this.onScroll);
        this.removeWindowListeners(this.win), clearTimeout(this.parentCheck), clearTimeout(this.resizeTimeout), this.win.cancelAnimationFrame(this.delayedFlush), this.win.cancelAnimationFrame(this.flushingAndroidKey), this.editContext && (this.view.contentDOM.editContext = null, this.editContext.destroy())
      }
    }

    function SM(ee, Qe, je) {
      for (; Qe;) {
        let le = ij.get(Qe);
        if (le && le.parent == ee) return le;
        let Me = Qe.parentNode;
        Qe = Me != ee.dom ? Me : je > 0 ? Qe.nextSibling : Qe.previousSibling
      }
      return null
    }

    function hM(ee, Qe) {
      let je = Qe.startContainer,
        le = Qe.startOffset,
        Me = Qe.endContainer,
        ae = Qe.endOffset,
        Re = ee.docView.domAtPos(ee.state.selection.main.anchor, 1);
      return de(Re.node, Re.offset, Me, ae) && ([je, le, Me, ae] = [Me, ae, je, le]), {
        anchorNode: je,
        anchorOffset: le,
        focusNode: Me,
        focusOffset: ae
      }
    }
    class GM {
      constructor(ee) {
        this.from = 0, this.to = 0, this.pendingContextChange = null, this.handlers = Object.create(null), this.composing = null, this.resetRange(ee.state);
        let Qe = this.editContext = new window.EditContext({
          text: ee.state.doc.sliceString(this.from, this.to),
          selectionStart: this.toContextPos(Math.max(this.from, Math.min(this.to, ee.state.selection.main.anchor))),
          selectionEnd: this.toContextPos(ee.state.selection.main.head)
        });
        this.handlers.textupdate = je => {
          let Me = ee.state.selection.main,
            {
              anchor: ae,
              head: Re
            } = Me,
            ne = this.toEditorPos(je.updateRangeStart),
            Ye = this.toEditorPos(je.updateRangeEnd);
          ee.inputState.composing >= 0 && !this.composing && (this.composing = {
            contextBase: je.updateRangeStart,
            editorBase: ne,
            drifted: !1
          });
          let re = Ye - ne > je.text.length;
          ne == this.from && ae < this.from ? ne = ae : Ye == this.to && ae > this.to && (Ye = ae);
          let oe = Rl(ee.state.sliceDoc(ne, Ye), je.text, (re ? Me.from : Me.to) - ne, re ? "end" : null);
          if (!oe) {
            let Qe = le.m.single(this.toEditorPos(je.selectionStart), this.toEditorPos(je.selectionEnd));
            return void(nl(Qe, Me) || ee.dispatch({
              selection: Qe,
              userEvent: "select"
            }))
          }
          let Ke = {
            from: oe.from + ne,
            to: oe.toA + ne,
            insert: le.M.of(je.text.slice(oe.from, oe.toB).split("\n"))
          };
          if ((he.mac || he.android) && Ke.from == Re - 1 && /^\. ?$/.test(je.text) && "off" == ee.contentDOM.getAttribute("autocorrect") && (Ke = {
              from: ne,
              to: Ye,
              insert: le.M.of([je.text.replace(".", " ")])
            }), this.pendingContextChange = Ke, !ee.state.readOnly) {
            let Qe = this.to - this.from + (Ke.to - Ke.from + Ke.insert.length);
            al(ee, Ke, le.m.single(this.toEditorPos(je.selectionStart, Qe), this.toEditorPos(je.selectionEnd, Qe)))
          }
          this.pendingContextChange && (this.revertPending(ee.state), this.setSelection(ee.state)), Ke.from < Ke.to && !Ke.insert.length && ee.inputState.composing >= 0 && !/[\\p{Alphabetic}\\p{Number}_]/.test(Qe.text.slice(Math.max(0, je.updateRangeStart - 1), Math.min(Qe.text.length, je.updateRangeStart + 1))) && this.handlers.compositionend(je)
        }, this.handlers.characterboundsupdate = je => {
          let le = [],
            Me = null;
          for (let Qe = this.toEditorPos(je.rangeStart), ae = this.toEditorPos(je.rangeEnd); Qe < ae; Qe++) {
            let je = ee.coordsForChar(Qe);
            Me = je && new DOMRect(je.left, je.top, je.right - je.left, je.bottom - je.top) || Me || new DOMRect, le.push(Me)
          }
          Qe.updateCharacterBounds(je.rangeStart, le)
        }, this.handlers.textformatupdate = Qe => {
          let je = [];
          for (let ee of Qe.getTextFormats()) {
            let Qe = ee.underlineStyle,
              le = ee.underlineThickness;
            if (!/none/i.test(Qe) && !/none/i.test(le)) {
              let Me = this.toEditorPos(ee.rangeStart),
                ae = this.toEditorPos(ee.rangeEnd);
              if (Me < ae) {
                let ee = `text-decoration: underline ${/^[a-z]/.test(Qe)?Qe+" ":"Dashed"==Qe?"dashed ":"Squiggle"==Qe?"wavy ":""}${/thin/i.test(le)?1:2}px`;
                je.push(Te.mark({
                  attributes: {
                    style: ee
                  }
                }).range(Me, ae))
              }
            }
          }
          ee.dispatch({
            effects: kQ.of(Te.set(je))
          })
        }, this.handlers.compositionstart = () => {
          ee.inputState.composing < 0 && (ee.inputState.composing = 0, ee.inputState.compositionFirstChange = !0)
        }, this.handlers.compositionend = () => {
          if (ee.inputState.composing = -1, ee.inputState.compositionFirstChange = null, this.composing) {
            let {
              drifted: Qe
            } = this.composing;
            this.composing = null, Qe && this.reset(ee.state)
          }
        };
        for (let je in this.handlers) Qe.addEventListener(je, this.handlers[je]);
        this.measureReq = {
          read: ee => {
            this.editContext.updateControlBounds(ee.contentDOM.getBoundingClientRect());
            let Qe = Ie(ee.root);
            Qe && Qe.rangeCount && this.editContext.updateSelectionBounds(Qe.getRangeAt(0).getBoundingClientRect())
          }
        }
      }
      applyEdits(ee) {
        let Qe = 0,
          je = !1,
          le = this.pendingContextChange;
        return ee.changes.iterChanges(((Me, ae, Re, ne, Ye) => {
          if (je) return;
          let re = Ye.length - (ae - Me);
          if (le && ae >= le.to) {
            if (le.from == Me && le.to == ae && le.insert.eq(Ye)) return le = this.pendingContextChange = null, Qe += re, void(this.to += re);
            le = null, this.revertPending(ee.state)
          }
          if (Me += Qe, (ae += Qe) <= this.from) this.from += re, this.to += re;
          else if (Me < this.to) {
            if (Me < this.from || ae > this.to || this.to - this.from + Ye.length > 3e4) return void(je = !0);
            this.editContext.updateText(this.toContextPos(Me), this.toContextPos(ae), Ye.toString()), this.to += re
          }
          Qe += re
        })), le && !je && this.revertPending(ee.state), !je
      }
      update(ee) {
        let Qe = this.pendingContextChange,
          je = ee.startState.selection.main;
        this.composing && (this.composing.drifted || !ee.changes.touchesRange(je.from, je.to) && ee.transactions.some((ee => !ee.isUserEvent("input.type") && ee.changes.touchesRange(this.from, this.to)))) ? (this.composing.drifted = !0, this.composing.editorBase = ee.changes.mapPos(this.composing.editorBase)) : this.applyEdits(ee) && this.rangeIsValid(ee.state) ? (ee.docChanged || ee.selectionSet || Qe) && this.setSelection(ee.state) : (this.pendingContextChange = null, this.reset(ee.state)), (ee.geometryChanged || ee.docChanged || ee.selectionSet) && ee.view.requestMeasure(this.measureReq)
      }
      resetRange(ee) {
        let {
          head: Qe
        } = ee.selection.main;
        this.from = Math.max(0, Qe - 1e4), this.to = Math.min(ee.doc.length, Qe + 1e4)
      }
      reset(ee) {
        this.resetRange(ee), this.editContext.updateText(0, this.editContext.text.length, ee.doc.sliceString(this.from, this.to)), this.setSelection(ee)
      }
      revertPending(ee) {
        let Qe = this.pendingContextChange;
        this.pendingContextChange = null, this.editContext.updateText(this.toContextPos(Qe.from), this.toContextPos(Qe.from + Qe.insert.length), ee.doc.sliceString(Qe.from, Qe.to))
      }
      setSelection(ee) {
        let {
          main: Qe
        } = ee.selection, je = this.toContextPos(Math.max(this.from, Math.min(this.to, Qe.anchor))), le = this.toContextPos(Qe.head);
        this.editContext.selectionStart == je && this.editContext.selectionEnd == le || this.editContext.updateSelection(je, le)
      }
      rangeIsValid(ee) {
        let {
          head: Qe
        } = ee.selection.main;
        return !(this.from > 0 && Qe - this.from < 500 || this.to < ee.doc.length && this.to - Qe < 500 || this.to - this.from > 3e4)
      }
      toEditorPos(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.to - this.from;
        ee = Math.min(ee, Qe);
        let je = this.composing;
        return je && je.drifted ? je.editorBase + (ee - je.contextBase) : ee + this.from
      }
      toContextPos(ee) {
        let Qe = this.composing;
        return Qe && Qe.drifted ? Qe.contextBase + (ee - Qe.editorBase) : ee - this.from
      }
      destroy() {
        for (let ee in this.handlers) this.editContext.removeEventListener(ee, this.handlers[ee])
      }
    }
    class FM {
      get state() {
        return this.viewState.state
      }
      get viewport() {
        return this.viewState.viewport
      }
      get ale() {
        return this.viewState.ale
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
        var Qe;
        this.plugins = [], this.pluginMap = new Map, this.editorAttrs = {}, this.contentAttrs = {}, this.bidiCache = [], this.destroyed = !1, this.updateState = 2, this.measureScheduled = -1, this.measureRequests = [], this.contentDOM = document.createElement("div"), this.scrollDOM = document.createElement("div"), this.scrollDOM.tabIndex = -1, this.scrollDOM.className = "cm-scroller", this.scrollDOM.appendChild(this.contentDOM), this.announceDOM = document.createElement("div"), this.announceDOM.className = "cm-announced", this.announceDOM.setAttribute("aria-live", "polite"), this.dom = document.createElement("div"), this.dom.appendChild(this.announceDOM), this.dom.appendChild(this.scrollDOM), ee.parent && ee.parent.appendChild(this.dom);
        let {
          dispatch: je
        } = ee;
        this.dispatchTransactions = ee.dispatchTransactions || je && (ee => ee.forEach((ee => je(ee, this)))) || (ee => this.update(ee)), this.dispatch = this.dispatch.bind(this), this._root = ee.root || function(ee) {
          for (; ee;) {
            if (ee && (9 == ee.nodeType || 11 == ee.nodeType && ee.host)) return ee;
            ee = ee.assignedSlot || ee.parentNode
          }
          return null
        }(ee.parent) || document, this.viewState = new lM(this, ee.state || le.q.create(ee)), ee.scrollTo && ee.scrollTo.is(dQ) && (this.viewState.scrollTarget = ee.scrollTo.value.clip(this.viewState.state)), this.plugins = this.state.facet(EQ).map((ee => new uQ(ee)));
        for (let le of this.plugins) le.update(this);
        this.observer = new vM(this), this.inputState = new Yl(this), this.inputState.ensureHandlers(this.plugins), this.docView = new Wj(this), this.mountStyles(), this.updateAttrs(), this.updateState = 0, this.requestMeasure(), (null === (Qe = document.fonts) || void 0 === Qe ? void 0 : Qe.ready) && document.fonts.ready.then((() => {
          this.viewState.mustMeasureContent = "refresh", this.requestMeasure()
        }))
      }
      dispatch() {
        for (var ee = arguments.length, Qe = new Array(ee), je = 0; je < ee; je++) Qe[je] = arguments[je];
        let Me = 1 == Qe.length && Qe[0] instanceof le.O ? Qe : 1 == Qe.length && Array.isArray(Qe[0]) ? Qe[0] : [this.state.update(...Qe)];
        this.dispatchTransactions(Me, this)
      }
      update(ee) {
        if (0 != this.updateState) throw new Error("Calls to EditorView.update are not allowed while an update is in progress");
        let Qe, je = !1,
          Me = !1,
          ae = this.state;
        for (let le of ee) {
          if (le.startState != ae) throw new RangeError("Trying to update state with a transaction that doesn't start from the previous state.");
          ae = le.state
        }
        if (this.destroyed) return void(this.viewState.state = ae);
        let Re = this.hasFocus,
          ne = 0,
          Ye = null;
        ee.some((ee => ee.annotation(zl))) ? (this.inputState.notifiedFocused = Re, ne = 1) : Re != this.inputState.notifiedFocused && (this.inputState.notifiedFocused = Re, Ye = Ll(ae, Re), Ye || (ne = 1));
        let re = this.observer.delayedAndroidKey,
          oe = null;
        if (re ? (this.observer.clearDelayedAndroidKey(), oe = this.observer.readChange(), (oe && !this.state.doc.eq(ae.doc) || !this.state.selection.eq(ae.selection)) && (oe = null)) : this.observer.clear(), ae.facet(le.q.phrases) != this.state.facet(le.q.phrases)) return this.setState(ae);
        Qe = oj.create(this, ae, ee), Qe.flags |= ne;
        let Ke = this.viewState.scrollTarget;
        try {
          this.updateState = 2;
          for (let Qe of ee) {
            if (Ke && (Ke = Ke.map(Qe.changes)), Qe.scrollIntoView) {
              let {
                main: ee
              } = Qe.state.selection, {
                x: je,
                y: Me
              } = this.state.facet(FM.cursorScrollMargin);
              Ke = new bQ(ee.empty ? ee : le.m.cursor(ee.head, ee.head > ee.anchor ? -1 : 1), "nearest", "nearest", Me, je)
            }
            for (let ee of Qe.effects) ee.is(dQ) && (Ke = ee.value.clip(this.state))
          }
          this.viewState.update(Qe, Ke), this.bidiCache = BM.update(this.bidiCache, Qe.changes), Qe.empty || (this.updatePlugins(Qe), this.inputState.update(Qe)), je = this.docView.update(Qe), this.state.facet(Yj) != this.styleModules && this.mountStyles(), Me = this.updateAttrs(), this.showAnnouncements(ee), this.docView.updateSelection(je, ee.some((ee => ee.isUserEvent("select.pointer"))))
        } finally {
          this.updateState = 0
        }
        if (Qe.startState.facet(KM) != Qe.state.facet(KM) && (this.viewState.mustMeasureContent = !0), (je || Me || Ke || this.viewState.mustEnforceCursorAssoc || this.viewState.mustMeasureContent) && this.requestMeasure(), je && this.docViewUpdate(), !Qe.empty)
          for (let le of this.state.facet(qQ)) try {
            le(Qe)
          } catch (ie) {
            OQ(this.state, ie, "update listener")
          }(Ye || oe) && Promise.resolve().then((() => {
            Ye && this.state == Ye.startState && this.dispatch(Ye), oe && !Ml(this, oe) && re.force && MQ(this.contentDOM, re.key, re.keyCode)
          }))
      }
      setState(ee) {
        if (0 != this.updateState) throw new Error("Calls to EditorView.setState are not allowed while an update is in progress");
        if (this.destroyed) return void(this.viewState.state = ee);
        this.updateState = 2;
        let Qe = this.hasFocus;
        try {
          for (let ee of this.plugins) ee.destroy(this);
          this.viewState = new lM(this, ee), this.plugins = ee.facet(EQ).map((ee => new uQ(ee))), this.pluginMap.clear();
          for (let ee of this.plugins) ee.update(this);
          this.docView.destroy(), this.docView = new Wj(this), this.inputState.ensureHandlers(this.plugins), this.mountStyles(), this.updateAttrs(), this.bidiCache = []
        } finally {
          this.updateState = 0
        }
        Qe && this.focus(), this.requestMeasure()
      }
      updatePlugins(ee) {
        let Qe = ee.startState.facet(EQ),
          je = ee.state.facet(EQ);
        if (Qe != je) {
          let le = [];
          for (let Me of je) {
            let je = Qe.indexOf(Me);
            if (je < 0) le.push(new uQ(Me));
            else {
              let Qe = this.plugins[je];
              Qe.mustUpdate = ee, le.push(Qe)
            }
          }
          for (let Qe of this.plugins) Qe.mustUpdate != ee && Qe.destroy(this);
          this.plugins = le, this.pluginMap.clear()
        } else
          for (let le of this.plugins) le.mustUpdate = ee;
        for (let le = 0; le < this.plugins.length; le++) this.plugins[le].update(this);
        Qe != je && this.inputState.ensureHandlers(this.plugins)
      }
      docViewUpdate() {
        for (let Qe of this.plugins) {
          let je = Qe.value;
          if (je && je.docViewUpdate) try {
            je.docViewUpdate(this)
          } catch (ee) {
            OQ(this.state, ee, "doc view update listener")
          }
        }
      }
      measure() {
        let ee = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        if (this.destroyed) return;
        if (this.measureScheduled > -1 && this.win.cancelAnimationFrame(this.measureScheduled), this.observer.delayedAndroidKey) return this.measureScheduled = -1, void this.requestMeasure();
        this.measureScheduled = 0, ee && this.observer.forceFlush();
        let Qe = null,
          je = this.viewState.scrollParent,
          le = this.viewState.getScrollOffset(),
          {
            scrollAnchorPos: Me,
            scrollAnchorHeight: ae
          } = this.viewState;
        Math.abs(le - this.viewState.scrollOffset) > 1 && (ae = -1), this.viewState.scrollAnchorHeight = -1;
        try {
          for (let ee = 0;; ee++) {
            if (ae < 0)
              if (aQ(je || this.win)) Me = -1, ae = this.viewState.heightMap.height;
              else {
                let ee = this.viewState.scrollAnchorAt(le);
                Me = ee.from, ae = ee.top
              } this.updateState = 1;
            let ne = this.viewState.measure();
            if (!ne && !this.measureRequests.length && null == this.viewState.scrollTarget) break;
            if (ee > 5) {
              console.warn(this.measureRequests.length ? "Measure loop restarted more than 5 times" : "Viewport failed to stabilize");
              break
            }
            let Ye = [];
            4 & ne || ([this.measureRequests, Ye] = [Ye, this.measureRequests]);
            let re = Ye.map((ee => {
                try {
                  return ee.read(this)
                } catch (Qe) {
                  return OQ(this.state, Qe), tM
                }
              })),
              oe = oj.create(this, this.state, []),
              Ke = !1;
            oe.flags |= ne, Qe ? Qe.flags |= ne : Qe = oe, this.updateState = 2, oe.empty || (this.updatePlugins(oe), this.inputState.update(oe), this.updateAttrs(), Ke = this.docView.update(oe), Ke && this.docViewUpdate());
            for (let ee = 0; ee < Ye.length; ee++)
              if (re[ee] != tM) try {
                let Qe = Ye[ee];
                Qe.write && Qe.write(re[ee], this)
              } catch (Re) {
                OQ(this.state, Re)
              }
            if (Ke && this.docView.updateSelection(!0), !oe.viewportChanged && 0 == this.measureRequests.length) {
              if (this.viewState.editorHeight) {
                if (this.viewState.scrollTarget) {
                  this.docView.scrollIntoView(this.viewState.scrollTarget), this.viewState.scrollTarget = null, ae = -1;
                  continue
                } {
                  let ee = ((Me < 0 ? this.viewState.heightMap.height : this.viewState.lineBlockAt(Me).top) - ae) / this.scaleY;
                  if ((ee > 1 || ee < -1) && (je == this.scrollDOM || this.hasFocus || Math.max(this.inputState.lastWheelEvent, this.inputState.lastTouchTime) > Date.now() - 100)) {
                    le += ee, je ? je.scrollTop += ee : this.win.scrollBy(0, ee), ae = -1;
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
        if (Qe && !Qe.empty)
          for (let ne of this.state.facet(qQ)) ne(Qe)
      }
      get themeClasses() {
        return AM + " " + (this.state.facet(iM) ? fM : wM) + " " + this.state.facet(KM)
      }
      updateAttrs() {
        let ee = zM(this, ZQ, {
            class: "cm-editor" + (this.hasFocus ? " cm-focused " : " ") + this.themeClasses
          }),
          Qe = {
            spellcheck: "false",
            autocorrect: "off",
            autocapitalize: "off",
            writingsuggestions: "false",
            translate: "no",
            contenteditable: this.state.facet(XQ) ? "true" : "false",
            class: "cm-content",
            style: `${he.tabSize}: ${this.state.tabSize}`,
            role: "textbox",
            "aria-multiline": "true"
          };
        this.state.readOnly && (Qe["aria-readonly"] = "true"), zM(this, DQ, Qe);
        let je = this.observer.ignore((() => {
          let je = te(this.contentDOM, this.contentAttrs, Qe),
            le = te(this.dom, this.editorAttrs, ee);
          return je || le
        }));
        return this.editorAttrs = ee, this.contentAttrs = Qe, je
      }
      showAnnouncements(ee) {
        let Qe = !0;
        for (let je of ee)
          for (let ee of je.effects)
            if (ee.is(FM.announce)) {
              Qe && (this.announceDOM.textContent = ""), Qe = !1, this.announceDOM.appendChild(document.createElement("div")).textContent = ee.value
            }
      }
      mountStyles() {
        this.styleModules = this.state.facet(Yj);
        let ee = this.state.facet(FM.cspNonce);
        Me.d.mount(this.root, this.styleModules.concat(mM).reverse(), ee ? {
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
            for (let Qe = 0; Qe < this.measureRequests.length; Qe++)
              if (this.measureRequests[Qe].key === ee.key) return void(this.measureRequests[Qe] = ee);
          this.measureRequests.push(ee)
        }
      }
      plugin(ee) {
        let Qe = this.pluginMap.get(ee);
        return (void 0 === Qe || Qe && Qe.plugin != ee) && this.pluginMap.set(ee, Qe = this.plugins.find((Qe => Qe.plugin == ee)) || null), Qe && Qe.update(this).value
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
      moveByChar(ee, Qe, je) {
        return Xj(this, ee, dj(this, ee, Qe, je))
      }
      moveByGroup(ee, Qe) {
        return Xj(this, ee, dj(this, ee, Qe, (Qe => function(ee, Qe, je) {
          let Me = ee.state.charCategorizer(Qe),
            ae = Me(je);
          return ee => {
            let Qe = Me(ee);
            return ae == le.j.Space && (ae = Qe), ae == Qe
          }
        }(this, ee.head, Qe))))
      }
      visualLineSide(ee, Qe) {
        let je = this.bidiSpans(ee),
          Me = this.textDirectionAt(ee.from),
          ae = je[Qe ? je.length - 1 : 0];
        return le.m.cursor(ae.side(Qe, Me) + ee.from, ae.forward(!Qe, Me) ? 1 : -1)
      }
      moveToLineBoundary(ee, Qe) {
        return function(ee, Qe, je, Me) {
          let ae = bj(ee, Qe.head, Qe.assoc || -1),
            Re = Me && ae.type == Le.Text && (ee.lineWrapping || ae.widgetLineBreaks) ? ee.coordsAtPos(Qe.assoc < 0 && Qe.head > ae.from ? Qe.head - 1 : Qe.head) : null;
          if (Re) {
            let Qe = ee.dom.getBoundingClientRect(),
              Me = ee.textDirectionAt(ae.from),
              ne = ee.posAtCoords({
                x: je == (Me == rQ.LTR) ? Qe.right - 1 : Qe.left + 1,
                y: (Re.top + Re.bottom) / 2
              });
            if (null != ne) return le.m.cursor(ne, je ? -1 : 1)
          }
          return le.m.cursor(je ? ae.to : ae.from, je ? -1 : 1)
        }(this, ee, Qe, !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2])
      }
      moveVertically(ee, Qe, je) {
        return Xj(this, ee, function(ee, Qe, je, Me) {
          let ae = Qe.head,
            Re = je ? 1 : -1;
          if (ae == (je ? ee.state.doc.length : 0)) return le.m.cursor(ae, Qe.assoc);
          let ne, Ye = Qe.goalColumn,
            re = ee.contentDOM.getBoundingClientRect(),
            oe = ee.coordsAtPos(ae, Qe.assoc || ((Qe.empty ? je : Qe.head == Qe.from) ? 1 : -1)),
            Ke = ee.documentTop;
          if (oe) null == Ye && (Ye = oe.left - re.left), ne = Re < 0 ? oe.top : oe.bottom;
          else {
            let Qe = ee.viewState.lineBlockAt(ae);
            null == Ye && (Ye = Math.min(re.right - re.left, ee.defaultCharacterWidth * (ae - Qe.from))), ne = (Re < 0 ? Qe.top : Qe.bottom) + Ke
          }
          let ie = re.left + Ye,
            Ae = ee.viewState.heightOracle.textHeight >> 1,
            we = null !== Me && void 0 !== Me ? Me : Ae;
          for (let fe = 0;; fe += Ae) {
            let Qe = ne + (we + fe) * Re,
              Me = Ej(ee, {
                x: ie,
                y: Qe
              }, !1, Re);
            if (je ? Qe > re.bottom : Qe < re.top) return le.m.cursor(Me.pos, Me.assoc);
            let ae = ee.coordsAtPos(Me.pos, Me.assoc),
              oe = ae ? (ae.top + ae.bottom) / 2 : 0;
            if (!ae || (je ? oe > ne : oe < ne)) return le.m.cursor(Me.pos, Me.assoc, void 0, Ye)
          }
        }(this, ee, Qe, je))
      }
      domAtPos(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return this.docView.domAtPos(ee, Qe)
      }
      posAtDOM(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.docView.posFromDOM(ee, Qe)
      }
      posAtCoords(ee) {
        let Qe = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this.readMeasured();
        let je = Ej(this, ee, Qe);
        return je && je.pos
      }
      posAndSideAtCoords(ee) {
        let Qe = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        return this.readMeasured(), Ej(this, ee, Qe)
      }
      coordsAtPos(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.readMeasured();
        let je = this.docView.coordsAt(ee, Qe);
        if (!je || je.left == je.right) return je;
        let le = this.state.doc.lineAt(ee),
          Me = this.bidiSpans(le);
        return Ee(je, Me[pQ.find(Me, ee - le.from, -1, Qe)].dir == rQ.LTR == Qe > 0)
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
        return !this.state.facet(IQ) || ee < this.viewport.from || ee > this.viewport.to ? this.textDirection : (this.readMeasured(), this.docView.textDirectionAt(ee))
      }
      get lineWrapping() {
        return this.viewState.heightOracle.lineWrapping
      }
      bidiSpans(ee) {
        if (ee.length > gM) return FQ(ee.length);
        let Qe, je = this.textDirectionAt(ee.from);
        for (let Me of this.bidiCache)
          if (Me.from == ee.from && Me.dir == je && (Me.fresh || cQ(Me.isolates, Qe = aj(this, ee)))) return Me.order;
        Qe || (Qe = aj(this, ee));
        let le = GQ(ee.text, je, Qe);
        return this.bidiCache.push(new BM(ee.from, ee.to, je, Qe, !0, le)), le
      }
      get hasFocus() {
        var ee;
        return (this.dom.ownerDocument.hasFocus() || he.safari && (null === (ee = this.inputState) || void 0 === ee ? void 0 : ee.lastContextMenu) > Date.now() - 3e4) && this.root.activeElement == this.contentDOM
      }
      focus() {
        this.observer.ignore((() => {
          jQ(this.contentDOM), this.docView.updateSelection()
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
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        var je, Me, ae, Re;
        return dQ.of(new bQ("number" == typeof ee ? le.m.cursor(ee) : ee, null !== (je = Qe.y) && void 0 !== je ? je : "nearest", null !== (Me = Qe.x) && void 0 !== Me ? Me : "nearest", null !== (ae = Qe.yMargin) && void 0 !== ae ? ae : 5, null !== (Re = Qe.xMargin) && void 0 !== Re ? Re : 5))
      }
      scrollSnapshot() {
        let {
          scrollTop: ee,
          scrollLeft: Qe
        } = this.scrollDOM, je = this.viewState.scrollAnchorAt(ee);
        return dQ.of(new bQ(le.m.cursor(je.from), "start", "start", je.top - ee, Qe, !0))
      }
      setTabFocusMode(ee) {
        null == ee ? this.inputState.tabFocusMode = this.inputState.tabFocusMode < 0 ? 0 : -1 : "boolean" == typeof ee ? this.inputState.tabFocusMode = ee ? 0 : -1 : 0 != this.inputState.tabFocusMode && (this.inputState.tabFocusMode = Date.now() + ee)
      }
      static domEventHandlers(ee) {
        return VQ.define((() => ({})), {
          eventHandlers: ee
        })
      }
      static domEventObservers(ee) {
        return VQ.define((() => ({})), {
          eventObservers: ee
        })
      }
      static theme(ee, Qe) {
        let je = Me.d.newName(),
          le = [KM.of(je), Yj.of(PM(`.${je}`, ee))];
        return Qe && Qe.dark && le.push(iM.of(!0)), le
      }
      static baseTheme(ee) {
        return le.y.lowest(Yj.of(PM("." + AM, ee, NM)))
      }
      static findFromDOM(ee) {
        var Qe;
        let je = ee.querySelector(".cm-content"),
          le = je && ij.get(je) || ij.get(ee);
        return (null === (Qe = null === le || void 0 === le ? void 0 : le.root) || void 0 === Qe ? void 0 : Qe.view) || null
      }
    }
    FM.styleModule = Yj, FM.inputHandler = JQ, FM.clipboardInputFilter = CQ, FM.clipboardOutputFilter = yQ, FM.scrollHandler = sQ, FM.focusChangeEffect = WQ, FM.perLineTextDirection = IQ, FM.exceptionSink = UQ, FM.updateListener = qQ, FM.editable = XQ, FM.mouseSelectionStyle = TQ, FM.dragMovesSelection = LQ, FM.clickAddsSelectionRange = zQ, FM.Vl = ej, FM.blockWrappers = Qj, FM.outerDecorations = jj, FM.atomicRanges = lj, FM.bidiIsolatedRanges = Mj, FM.cursorScrollMargin = le.u.define({
      combine: ee => {
        let Qe = 5,
          je = 5;
        for (let le of ee) "number" == typeof le ? Qe = je = le : ({
          x: Qe,
          y: je
        } = le);
        return {
          x: Qe,
          y: je
        }
      }
    }), FM.scrollMargins = Rj, FM.darkTheme = iM, FM.cspNonce = le.u.define({
      combine: ee => ee.length ? ee[0] : ""
    }), FM.contentAttributes = DQ, FM.editorAttributes = ZQ, FM.lineWrapping = FM.contentAttributes.of({
      class: "cm-lineWrapping"
    }), FM.announce = le.K.define();
    const gM = 4096,
      tM = {};
    class BM {
      constructor(ee, Qe, je, le, Me, ae) {
        this.from = ee, this.to = Qe, this.dir = je, this.isolates = le, this.fresh = Me, this.order = ae
      }
      static update(ee, Qe) {
        if (Qe.empty && !ee.some((ee => ee.fresh))) return ee;
        let je = [],
          le = ee.length ? ee[ee.length - 1].dir : rQ.LTR;
        for (let Me = Math.max(0, ee.length - 10); Me < ee.length; Me++) {
          let ae = ee[Me];
          ae.dir != le || Qe.touchesRange(ae.from, ae.to) || je.push(new BM(Qe.mapPos(ae.from, 1), Qe.mapPos(ae.to, -1), ae.dir, ae.isolates, !1, ae.order))
        }
        return je
      }
    }

    function zM(ee, Qe, je) {
      for (let le = ee.state.facet(Qe), Me = le.length - 1; Me >= 0; Me--) {
        let Qe = le[Me],
          ae = "function" == typeof Qe ? Qe(ee) : Qe;
        ae && Ge(ae, je)
      }
      return je
    }
    const LM = he.mac ? "mac" : he.windows ? "win" : he.linux ? "linux" : "key";

    function TM(ee, Qe, je) {
      return Qe.altKey && (ee = "Alt-" + ee), Qe.ctrlKey && (ee = "Ctrl-" + ee), Qe.metaKey && (ee = "Meta-" + ee), !1 !== je && Qe.shiftKey && (ee = "Shift-" + ee), ee
    }
    const UM = le.y.default(FM.domEventHandlers({
        keydown: (ee, Qe) => sM(WM(Qe.state), ee, Qe, "editor")
      })),
      qM = le.u.define({
        enables: UM
      }),
      JM = new WeakMap;

    function WM(ee) {
      let Qe = ee.facet(qM),
        je = JM.get(Qe);
      return je || JM.set(Qe, je = function(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : LM,
          je = Object.create(null),
          le = Object.create(null),
          Me = (ee, Qe) => {
            let je = le[ee];
            if (null == je) le[ee] = Qe;
            else if (je != Qe) throw new Error("Key binding " + ee + " is used both as a regular binding and as a multi-stroke prefix")
          },
          ae = (ee, le, ae, Re, ne) => {
            var Ye, re;
            let oe = je[ee] || (je[ee] = Object.create(null)),
              Ke = le.split(/ (?!$)/).map((ee => function(ee, Qe) {
                const je = ee.split(/-(?!$)/);
                let le, Me, ae, Re, ne = je[je.length - 1];
                "Space" == ne && (ne = " ");
                for (let Ye = 0; Ye < je.length - 1; ++Ye) {
                  const ee = je[Ye];
                  if (/^(cmd|meta|m)$/i.test(ee)) Re = !0;
                  else if (/^a(lt)?$/i.test(ee)) le = !0;
                  else if (/^(c|ctrl|control)$/i.test(ee)) Me = !0;
                  else if (/^s(hift)?$/i.test(ee)) ae = !0;
                  else {
                    if (!/^mod$/i.test(ee)) throw new Error("Unrecognized modifier name: " + ee);
                    "mac" == Qe ? Re = !0 : Me = !0
                  }
                }
                return le && (ne = "Alt-" + ne), Me && (ne = "Ctrl-" + ne), Re && (ne = "Meta-" + ne), ae && (ne = "Shift-" + ne), ne
              }(ee, Qe)));
            for (let Qe = 1; Qe < Ke.length; Qe++) {
              let je = Ke.slice(0, Qe).join(" ");
              Me(je, !0), oe[je] || (oe[je] = {
                preventDefault: !0,
                stopPropagation: !1,
                run: [Qe => {
                  let le = yM = {
                    view: Qe,
                    prefix: je,
                    scope: ee
                  };
                  return setTimeout((() => {
                    yM == le && (yM = null)
                  }), IM), !0
                }]
              })
            }
            let ie = Ke.join(" ");
            Me(ie, !1);
            let Ae = oe[ie] || (oe[ie] = {
              preventDefault: !1,
              stopPropagation: !1,
              run: (null === (re = null === (Ye = oe._any) || void 0 === Ye ? void 0 : Ye.run) || void 0 === re ? void 0 : re.slice()) || []
            });
            ae && Ae.run.push(ae), Re && (Ae.preventDefault = !0), ne && (Ae.stopPropagation = !0)
          };
        for (let Re of ee) {
          let ee = Re.scope ? Re.scope.split(" ") : ["editor"];
          if (Re.any)
            for (let Qe of ee) {
              let ee = je[Qe] || (je[Qe] = Object.create(null));
              ee._any || (ee._any = {
                preventDefault: !1,
                stopPropagation: !1,
                run: []
              });
              let {
                any: le
              } = Re;
              for (let Qe in ee) ee[Qe].run.push((ee => le(ee, HM)))
            }
          let le = Re[Qe] || Re.key;
          if (le)
            for (let Qe of ee) ae(Qe, le, Re.run, Re.preventDefault, Re.stopPropagation), Re.shift && ae(Qe, "Shift-" + le, Re.shift, Re.preventDefault, Re.stopPropagation)
        }
        return je
      }(Qe.reduce(((ee, Qe) => ee.concat(Qe)), []))), je
    }

    function CM(ee, Qe, je) {
      return sM(WM(ee.state), Qe, ee, je)
    }
    let yM = null;
    const IM = 4e3;
    let HM = null;

    function sM(ee, Qe, je, Me) {
      HM = Qe;
      let re = function(ee) {
          var Qe = !(ne && ee.metaKey && ee.shiftKey && !ee.ctrlKey && !ee.altKey || Ye && ee.shiftKey && ee.key && 1 == ee.key.length || "Unidentified" == ee.key) && ee.key || (ee.shiftKey ? Re : ae)[ee.keyCode] || ee.key || "Unidentified";
          return "Esc" == Qe && (Qe = "Escape"), "Del" == Qe && (Qe = "Delete"), "Left" == Qe && (Qe = "ArrowLeft"), "Up" == Qe && (Qe = "ArrowUp"), "Right" == Qe && (Qe = "ArrowRight"), "Down" == Qe && (Qe = "ArrowDown"), Qe
        }(Qe),
        oe = (0, le.R)(re, 0),
        Ke = (0, le.V)(oe) == re.length && " " != re,
        ie = "",
        Ae = !1,
        we = !1,
        fe = !1;
      yM && yM.view == je && yM.scope == Me && (ie = yM.prefix + " ", Al.indexOf(Qe.keyCode) < 0 && (we = !0, yM = null));
      let Ne, Pe, me = new Set,
        pe = ee => {
          if (ee) {
            for (let Qe of ee.run)
              if (!me.has(Qe) && (me.add(Qe), Qe(je))) return ee.stopPropagation && (fe = !0), !0;
            ee.preventDefault && (ee.stopPropagation && (fe = !0), we = !0)
          }
          return !1
        },
        ce = ee[Me];
      return ce && (pe(ce[ie + TM(re, Qe, !Ke)]) ? Ae = !0 : !Ke || !(Qe.altKey || Qe.metaKey || Qe.ctrlKey) || he.windows && Qe.ctrlKey && Qe.altKey || he.mac && Qe.altKey && !Qe.ctrlKey && !Qe.metaKey || !(Ne = ae[Qe.keyCode]) || Ne == re ? Ke && Qe.shiftKey && pe(ce[ie + TM(re, Qe, !0)]) && (Ae = !0) : (pe(ce[ie + TM(Ne, Qe, !0)]) || Qe.shiftKey && (Pe = Re[Qe.keyCode]) != re && Pe != Ne && pe(ce[ie + TM(Pe, Qe, !1)])) && (Ae = !0), !Ae && pe(ce._any) && (Ae = !0)), we && (Ae = !0), Ae && fe && Qe.stopPropagation(), HM = null, Ae
    }
    class bM {
      constructor(ee, Qe, je, le, Me) {
        this.className = ee, this.left = Qe, this.top = je, this.width = le, this.height = Me
      }
      draw() {
        let ee = document.createElement("div");
        return ee.className = this.className, this.adjust(ee), ee
      }
      update(ee, Qe) {
        return Qe.className == this.className && (this.adjust(ee), !0)
      }
      adjust(ee) {
        ee.style.left = this.left + "px", ee.style.top = this.top + "px", null != this.width && (ee.style.width = this.width + "px"), ee.style.height = this.height + "px"
      }
      eq(ee) {
        return this.left == ee.left && this.top == ee.top && this.width == ee.width && this.height == ee.height && this.className == ee.className
      }
      static forRange(ee, Qe, je) {
        if (je.empty) {
          let le = ee.coordsAtPos(je.head, je.assoc || 1);
          if (!le) return [];
          let Me = dM(ee);
          return [new bM(Qe, le.left - Me.left, le.top - Me.top, null, le.bottom - le.top)]
        }
        return function(ee, Qe, je) {
          if (je.to <= ee.viewport.from || je.from >= ee.viewport.to) return [];
          let le = Math.max(je.from, ee.viewport.from),
            Me = Math.min(je.to, ee.viewport.to),
            ae = ee.textDirection == rQ.LTR,
            Re = ee.contentDOM,
            ne = Re.getBoundingClientRect(),
            Ye = dM(ee),
            re = Re.querySelector(".cm-line"),
            oe = re && window.getComputedStyle(re),
            Ke = ne.left + (oe ? parseInt(oe.paddingLeft) + Math.min(0, parseInt(oe.textIndent)) : 0),
            ie = ne.right - (oe ? parseInt(oe.paddingRight) : 0),
            Ae = bj(ee, le, 1),
            we = bj(ee, Me, -1),
            fe = Ae.type == Le.Text ? Ae : null,
            Ne = we.type == Le.Text ? we : null;
          fe && (ee.lineWrapping || Ae.widgetLineBreaks) && (fe = kM(ee, le, 1, fe));
          Ne && (ee.lineWrapping || we.widgetLineBreaks) && (Ne = kM(ee, Me, -1, Ne));
          if (fe && Ne && fe.from == Ne.from && fe.to == Ne.to) return me(pe(je.from, je.to, fe));
          {
            let Qe = fe ? pe(je.from, null, fe) : ce(Ae, !1),
              le = Ne ? pe(null, je.to, Ne) : ce(we, !0),
              Me = [];
            return (fe || Ae).to < (Ne || we).from - (fe && Ne ? 1 : 0) || Ae.widgetLineBreaks > 1 && Qe.bottom + ee.defaultLineHeight / 2 < le.top ? Me.push(Pe(Ke, Qe.bottom, ie, le.top)) : Qe.bottom < le.top && ee.elementAtHeight((Qe.bottom + le.top) / 2).type == Le.Text && (Qe.bottom = le.top = (Qe.bottom + le.top) / 2), me(Qe).concat(Me).concat(me(le))
          }

          function Pe(ee, je, le, Me) {
            return new bM(Qe, ee - Ye.left, je - Ye.top, Math.max(0, le - ee), Me - je)
          }

          function me(ee) {
            let {
              top: Qe,
              bottom: je,
              horizontal: le
            } = ee, Me = [];
            for (let ae = 0; ae < le.length; ae += 2) Me.push(Pe(le[ae], Qe, le[ae + 1], je));
            return Me
          }

          function pe(Qe, je, le) {
            let Me = 1e9,
              Re = -1e9,
              ne = [];

            function Ye(Qe, je, Ye, re, oe) {
              let Ae = ee.coordsAtPos(Qe, Qe == le.to ? -2 : 2),
                we = ee.coordsAtPos(Ye, Ye == le.from ? 2 : -2);
              Ae && we && (Me = Math.min(Ae.top, we.top, Me), Re = Math.max(Ae.bottom, we.bottom, Re), oe == rQ.LTR ? ne.push(ae && je ? Ke : Ae.left, ae && re ? ie : we.right) : ne.push(!ae && re ? Ke : we.left, !ae && je ? ie : Ae.right))
            }
            let re = null !== Qe && void 0 !== Qe ? Qe : le.from,
              oe = null !== je && void 0 !== je ? je : le.to;
            for (let ae of ee.ale)
              if (ae.to > re && ae.from < oe)
                for (let le = Math.max(ae.from, re), Me = Math.min(ae.to, oe);;) {
                  let ae = ee.state.doc.lineAt(le);
                  for (let Re of ee.bidiSpans(ae)) {
                    let ee = Re.from + ae.from,
                      ne = Re.to + ae.from;
                    if (ee >= Me) break;
                    ne > le && Ye(Math.max(ee, le), null == Qe && ee <= re, Math.min(ne, Me), null == je && ne >= oe, Re.dir)
                  }
                  if (le = ae.to + 1, le >= Me) break
                }
            return 0 == ne.length && Ye(re, null == Qe, oe, null == je, ee.textDirection), {
              top: Me,
              bottom: Re,
              horizontal: ne
            }
          }

          function ce(ee, Qe) {
            let je = ne.top + (Qe ? ee.top : ee.bottom);
            return {
              top: je,
              bottom: je,
              horizontal: []
            }
          }
        }(ee, Qe, je)
      }
    }

    function dM(ee) {
      let Qe = ee.scrollDOM.getBoundingClientRect();
      return {
        left: (ee.textDirection == rQ.LTR ? Qe.left : Qe.right - ee.scrollDOM.clientWidth * ee.scaleX) - ee.scrollDOM.scrollLeft * ee.scaleX,
        top: Qe.top - ee.scrollDOM.scrollTop * ee.scaleY
      }
    }

    function kM(ee, Qe, je, le) {
      let Me = ee.coordsAtPos(Qe, 2 * je);
      if (!Me) return le;
      let ae = ee.dom.getBoundingClientRect(),
        Re = (Me.top + Me.bottom) / 2,
        ne = ee.posAtCoords({
          x: ae.left + 1,
          y: Re
        }),
        Ye = ee.posAtCoords({
          x: ae.right - 1,
          y: Re
        });
      return null == ne || null == Ye ? le : {
        from: Math.max(le.from, Math.min(ne, Ye)),
        to: Math.min(le.to, Math.max(ne, Ye))
      }
    }
    class OM {
      constructor(ee, Qe) {
        this.view = ee, this.layer = Qe, this.drawn = [], this.scaleX = 1, this.scaleY = 1, this.measureReq = {
          read: this.measure.bind(this),
          write: this.draw.bind(this)
        }, this.dom = ee.scrollDOM.appendChild(document.createElement("div")), this.dom.classList.add("cm-layer"), Qe.above && this.dom.classList.add("cm-layer-above"), Qe.class && this.dom.classList.add(Qe.class), this.scale(), this.dom.setAttribute("aria-hidden", "true"), this.setOrder(ee.state), ee.requestMeasure(this.measureReq), Qe.mount && Qe.mount(this.dom, ee)
      }
      update(ee) {
        ee.startState.facet(XM) != ee.state.facet(XM) && this.setOrder(ee.state), (this.layer.update(ee, this.dom) || ee.geometryChanged) && (this.scale(), ee.view.requestMeasure(this.measureReq))
      }
      docViewUpdate(ee) {
        !1 !== this.layer.updateOnDocViewUpdate && ee.requestMeasure(this.measureReq)
      }
      setOrder(ee) {
        let Qe = 0,
          je = ee.facet(XM);
        for (; Qe < je.length && je[Qe] != this.layer;) Qe++;
        this.dom.style.zIndex = String((this.layer.above ? 150 : -1) - Qe)
      }
      measure() {
        return this.layer.markers(this.view)
      }
      scale() {
        let {
          scaleX: ee,
          scaleY: Qe
        } = this.view;
        ee == this.scaleX && Qe == this.scaleY || (this.scaleX = ee, this.scaleY = Qe, this.dom.style.transform = `scale(${1/ee}, ${1/Qe})`)
      }
      draw(ee) {
        if (ee.length != this.drawn.length || ee.some(((ee, Qe) => {
            return je = ee, le = this.drawn[Qe], !(je.constructor == le.constructor && je.eq(le));
            var je, le
          }))) {
          let Qe = this.dom.firstChild,
            je = 0;
          for (let le of ee) le.update && Qe && le.constructor && this.drawn[je].constructor && le.update(Qe, this.drawn[je]) ? (Qe = Qe.nextSibling, je++) : this.dom.insertBefore(le.draw(), Qe);
          for (; Qe;) {
            let ee = Qe.nextSibling;
            Qe.remove(), Qe = ee
          }
          this.drawn = ee, he.webkit && (this.dom.style.display = this.dom.firstChild ? "" : "none")
        }
      }
      destroy() {
        this.layer.destroy && this.layer.destroy(this.dom, this.view), this.dom.remove()
      }
    }
    const XM = le.u.define();

    function xM(ee) {
      return [VQ.define((Qe => new OM(Qe, ee))), XM.of(ee)]
    }
    const EM = le.u.define({
      combine: ee => (0, le.X)(ee, {
        cursorBlinkRate: 1200,
        drawRangeCursor: !0,
        iosSelectionHandles: !0
      }, {
        cursorBlinkRate: (ee, Qe) => Math.min(ee, Qe),
        drawRangeCursor: (ee, Qe) => ee || Qe
      })
    });

    function VM() {
      let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [EM.of(ee), ZM, ea, Qa, HQ.of(!0)]
    }

    function uM(ee) {
      return ee.startState.facet(EM) != ee.state.facet(EM)
    }
    const ZM = xM({
      above: !0,
      markers(ee) {
        let {
          state: Qe
        } = ee, je = Qe.facet(EM), Me = [];
        for (let ae of Qe.selection.tN) {
          let Re = ae == Qe.selection.main;
          if (ae.empty || je.drawRangeCursor && !(Re && he.ios && je.iosSelectionHandles)) {
            let Qe = Re ? "cm-cursor cm-cursor-primary" : "cm-cursor cm-cursor-secondary",
              je = ae.empty ? ae : le.m.cursor(ae.head, ae.assoc);
            for (let le of bM.forRange(ee, Qe, je)) Me.push(le)
          }
        }
        return Me
      },
      update(ee, Qe) {
        ee.transactions.some((ee => ee.selection)) && (Qe.style.animationName = "cm-blink" == Qe.style.animationName ? "cm-blink2" : "cm-blink");
        let je = uM(ee);
        return je && DM(ee.state, Qe), ee.docChanged || ee.selectionSet || je
      },
      mount(ee, Qe) {
        DM(Qe.state, ee)
      },
      class: "cm-cursorLayer"
    });

    function DM(ee, Qe) {
      Qe.style.animationDuration = ee.facet(EM).cursorBlinkRate + "ms"
    }
    const ea = xM({
        above: !1,
        markers(ee) {
          let Qe = [],
            {
              main: je,
              tN: Me
            } = ee.state.selection;
          for (let le of Me)
            if (!le.empty)
              for (let je of bM.forRange(ee, "cm-selectionBackground", le)) Qe.push(je);
          if (he.ios && !je.empty && ee.state.facet(EM).iosSelectionHandles) {
            for (let Me of bM.forRange(ee, "cm-selectionHandle cm-selectionHandle-start", le.m.cursor(je.from, 1))) Qe.push(Me);
            for (let Me of bM.forRange(ee, "cm-selectionHandle cm-selectionHandle-end", le.m.cursor(je.to, 1))) Qe.push(Me)
          }
          return Qe
        },
        update: (ee, Qe) => ee.docChanged || ee.selectionSet || ee.viewportChanged || uM(ee),
        class: "cm-selectionLayer"
      }),
      Qa = le.y.highest(FM.theme({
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
      ja = le.K.define({
        map: (ee, Qe) => null == ee ? null : Qe.mapPos(ee)
      }),
      la = le.L.define({
        create: () => null,
        update: (ee, Qe) => (null != ee && (ee = Qe.changes.mapPos(ee)), Qe.effects.reduce(((ee, Qe) => Qe.is(ja) ? Qe.value : ee), ee))
      }),
      Ma = VQ.fromClass(class {
        constructor(ee) {
          this.view = ee, this.cursor = null, this.measureReq = {
            read: this.readPos.bind(this),
            write: this.drawCursor.bind(this)
          }
        }
        update(ee) {
          var Qe;
          let je = ee.state.field(la);
          null == je ? null != this.cursor && (null === (Qe = this.cursor) || void 0 === Qe || Qe.remove(), this.cursor = null) : (this.cursor || (this.cursor = this.view.scrollDOM.appendChild(document.createElement("div")), this.cursor.className = "cm-dropCursor"), (ee.startState.field(la) != je || ee.docChanged || ee.geometryChanged) && this.view.requestMeasure(this.measureReq))
        }
        readPos() {
          let {
            view: ee
          } = this, Qe = ee.state.field(la), je = null != Qe && ee.coordsAtPos(Qe);
          if (!je) return null;
          let le = ee.scrollDOM.getBoundingClientRect();
          return {
            left: je.left - le.left + ee.scrollDOM.scrollLeft * ee.scaleX,
            top: je.top - le.top + ee.scrollDOM.scrollTop * ee.scaleY,
            height: je.bottom - je.top
          }
        }
        drawCursor(ee) {
          if (this.cursor) {
            let {
              scaleX: Qe,
              scaleY: je
            } = this.view;
            ee ? (this.cursor.style.left = ee.left / Qe + "px", this.cursor.style.top = ee.top / je + "px", this.cursor.style.height = ee.height / je + "px") : this.cursor.style.left = "-100000px"
          }
        }
        destroy() {
          this.cursor && this.cursor.remove()
        }
        setDropPos(ee) {
          this.view.state.field(la) != ee && this.view.dispatch({
            effects: ja.of(ee)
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

    function aa() {
      return [la, Ma]
    }

    function Ra(ee, Qe, je, le, Me) {
      Qe.lastIndex = 0;
      for (let ae, Re = ee.iterRange(je, le), ne = je; !Re.next().done; ne += Re.value.length)
        if (!Re.lineBreak)
          for (; ae = Qe.exec(Re.value);) Me(ne + ae.index, ae)
    }
    class na {
      constructor(ee) {
        const {
          regexp: Qe,
          decoration: je,
          decorate: le,
          boundary: Me,
          maxLength: ae = 1e3
        } = ee;
        if (!Qe.global) throw new RangeError("The regular expression given to MatchDecorator should have its 'g' flag set");
        if (this.regexp = Qe, le) this.addMatch = (ee, Qe, je, Me) => le(Me, je, je + ee[0].length, ee, Qe);
        else if ("function" == typeof je) this.addMatch = (ee, Qe, le, Me) => {
          let ae = je(ee, Qe, le);
          ae && Me(le, le + ee[0].length, ae)
        };
        else {
          if (!je) throw new RangeError("Either 'decorate' or 'decoration' should be provided to MatchDecorator");
          this.addMatch = (ee, Qe, le, Me) => Me(le, le + ee[0].length, je)
        }
        this.boundary = Me, this.maxLength = ae
      }
      createDeco(ee) {
        let Qe = new le.B,
          je = Qe.add.bind(Qe);
        for (let {
            from: le,
            to: Me
          }
          of
          function(ee, Qe) {
            let je = ee.ale;
            if (1 == je.length && je[0].from == ee.viewport.from && je[0].to == ee.viewport.to) return je;
            let le = [];
            for (let {
                from: Me,
                to: ae
              }
              of je) Me = Math.max(ee.state.doc.lineAt(Me).from, Me - Qe), ae = Math.min(ee.state.doc.lineAt(ae).to, ae + Qe), le.length && le[le.length - 1].to >= Me ? le[le.length - 1].to = ae : le.push({
              from: Me,
              to: ae
            });
            return le
          }(ee, this.maxLength)) Ra(ee.state.doc, this.regexp, le, Me, ((Qe, le) => this.addMatch(le, ee, Qe, je)));
        return Qe.finish()
      }
      updateDeco(ee, Qe) {
        let je = 1e9,
          le = -1;
        return ee.docChanged && ee.changes.iterChanges(((Qe, Me, ae, Re) => {
          Re >= ee.view.viewport.from && ae <= ee.view.viewport.to && (je = Math.min(ae, je), le = Math.max(Re, le))
        })), ee.viewportMoved || le - je > 1e3 ? this.createDeco(ee.view) : le > -1 ? this.updateRange(ee.view, Qe.map(ee.changes), je, le) : Qe
      }
      updateRange(ee, Qe, je, le) {
        for (let Me of ee.ale) {
          let ae = Math.max(Me.from, je),
            Re = Math.min(Me.to, le);
          if (Re >= ae) {
            let je = ee.state.doc.lineAt(ae),
              le = je.to < Re ? ee.state.doc.lineAt(Re) : je,
              ne = Math.max(Me.from, je.from),
              Ye = Math.min(Me.to, le.to);
            if (this.boundary) {
              for (; ae > je.from; ae--)
                if (this.boundary.test(je.text[ae - 1 - je.from])) {
                  ne = ae;
                  break
                } for (; Re < le.to; Re++)
                if (this.boundary.test(le.text[Re - le.from])) {
                  Ye = Re;
                  break
                }
            }
            let re, oe = [],
              Ke = (ee, Qe, je) => oe.push(je.range(ee, Qe));
            if (je == le)
              for (this.regexp.lastIndex = ne - je.from;
                (re = this.regexp.exec(je.text)) && re.index < Ye - je.from;) this.addMatch(re, ee, re.index + je.from, Ke);
            else Ra(ee.state.doc, this.regexp, ne, Ye, ((Qe, je) => this.addMatch(je, ee, Qe, Ke)));
            Qe = Qe.update({
              filterFrom: ne,
              filterTo: Ye,
              filter: (ee, Qe) => ee < ne || Qe > Ye,
              add: oe
            })
          }
        }
        return Qe
      }
    }
    const Ya = null != /x/.unicode ? "gu" : "g",
      ra = new RegExp("[\0-\b\n-\x1f\x7f-\x9f\xad\u061c\u200b\u200e\u200f\u2028\u2029\u202d\u202e\u2066\u2067\u2069\ufeff\ufff9-\ufffc]", Ya),
      oa = {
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
    let Ka = null;
    const ia = le.u.define({
      combine(ee) {
        let Qe = (0, le.X)(ee, {
          render: null,
          specialChars: ra,
          addSpecialChars: null
        });
        return (Qe.replaceTabs = ! function() {
          var ee;
          if (null == Ka && "undefined" != typeof document && document.body) {
            let Qe = document.body.style;
            Ka = null != (null !== (ee = Qe.tabSize) && void 0 !== ee ? ee : Qe.MozTabSize)
          }
          return Ka || !1
        }()) && (Qe.specialChars = new RegExp("\t|" + Qe.specialChars.source, Ya)), Qe.addSpecialChars && (Qe.specialChars = new RegExp(Qe.specialChars.source + "|" + Qe.addSpecialChars.source, Ya)), Qe
      }
    });

    function Aa() {
      let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [ia.of(ee), wa || (wa = VQ.fromClass(class {
        constructor(ee) {
          this.view = ee, this.Vl = Te.none, this.decorationCache = Object.create(null), this.decorator = this.makeDecorator(ee.state.facet(ia)), this.Vl = this.decorator.createDeco(ee)
        }
        makeDecorator(ee) {
          return new na({
            regexp: ee.specialChars,
            decoration: (Qe, je, Me) => {
              let {
                doc: ae
              } = je.state, Re = (0, le.R)(Qe[0], 0);
              if (9 == Re) {
                let ee = ae.lineAt(Me),
                  Qe = je.state.tabSize,
                  Re = (0, le.Z)(ee.text, Qe, Me - ee.from);
                return Te.replace({
                  widget: new Na((Qe - Re % Qe) * this.view.defaultCharacterWidth / this.view.scaleX)
                })
              }
              return this.decorationCache[Re] || (this.decorationCache[Re] = Te.replace({
                widget: new fa(ee, Re)
              }))
            },
            boundary: ee.replaceTabs ? void 0 : /[^]/
          })
        }
        update(ee) {
          let Qe = ee.state.facet(ia);
          ee.startState.facet(ia) != Qe ? (this.decorator = this.makeDecorator(Qe), this.Vl = this.decorator.createDeco(ee.view)) : this.Vl = this.decorator.updateDeco(ee, this.Vl)
        }
      }, {
        Vl: ee => ee.Vl
      }))]
    }
    let wa = null;
    class fa extends ze {
      constructor(ee, Qe) {
        super(), this.options = ee, this.code = Qe
      }
      eq(ee) {
        return ee.code == this.code
      }
      toDOM(ee) {
        let Qe = function(ee) {
            return ee >= 32 ? "\u2022" : 10 == ee ? "\u2424" : String.fromCharCode(9216 + ee)
          }(this.code),
          je = ee.state.phrase("Control character") + " " + (oa[this.code] || "0x" + this.code.toString(16)),
          le = this.options.render && this.options.render(this.code, je, Qe);
        if (le) return le;
        let Me = document.createElement("span");
        return Me.textContent = Qe, Me.title = je, Me.setAttribute("aria-label", je), Me.className = "cm-specialChar", Me
      }
      ignoreEvent() {
        return !1
      }
    }
    class Na extends ze {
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

    function Pa() {
      return pa
    }
    const ma = Te.line({
        class: "cm-activeLine"
      }),
      pa = VQ.fromClass(class {
        constructor(ee) {
          this.Vl = this.getDeco(ee)
        }
        update(ee) {
          (ee.docChanged || ee.selectionSet) && (this.Vl = this.getDeco(ee.view))
        }
        getDeco(ee) {
          let Qe = -1,
            je = [];
          for (let le of ee.state.selection.tN) {
            let Me = ee.lineBlockAt(le.head);
            Me.from > Qe && (je.push(ma.range(Me.from)), Qe = Me.from)
          }
          return Te.set(je)
        }
      }, {
        Vl: ee => ee.Vl
      });
    class ca extends ze {
      constructor(ee) {
        super(), this.content = ee
      }
      toDOM(ee) {
        let Qe = document.createElement("span");
        return Qe.className = "cm-placeholder", Qe.style.pointerEvents = "none", Qe.appendChild("string" == typeof this.content ? document.createTextNode(this.content) : "function" == typeof this.content ? this.content(ee) : this.content.cloneNode(!0)), Qe.setAttribute("aria-hidden", "true"), Qe
      }
      coordsAt(ee) {
        let Qe = ee.firstChild ? be(ee.firstChild) : [];
        if (!Qe.length) return null;
        let je = window.getComputedStyle(ee.parentNode),
          le = Ee(Qe[0], "rtl" != je.direction),
          Me = parseInt(je.lineHeight);
        return le.bottom - le.top > 1.5 * Me ? {
          left: le.left,
          right: le.right,
          top: le.top,
          bottom: le.top + Me
        } : le
      }
      ignoreEvent() {
        return !1
      }
    }

    function va(ee) {
      let Qe = VQ.fromClass(class {
        constructor(Qe) {
          this.view = Qe, this.placeholder = ee ? Te.set([Te.widget({
            widget: new ca(ee),
            side: 1
          }).range(0)]) : Te.none
        }
        get Vl() {
          return this.view.state.doc.length ? Te.none : this.placeholder
        }
      }, {
        Vl: ee => ee.Vl
      });
      return "string" == typeof ee ? [Qe, FM.contentAttributes.of({
        "aria-placeholder": ee
      })] : Qe
    }
    const Sa = 2e3;

    function ha(ee, Qe) {
      let je = ee.posAtCoords({
          x: Qe.clientX,
          y: Qe.clientY
        }, !1),
        Me = ee.state.doc.lineAt(je),
        ae = je - Me.from,
        Re = ae > Sa ? -1 : ae == Me.length ? function(ee, Qe) {
          let je = ee.coordsAtPos(ee.viewport.from);
          return je ? Math.round(Math.abs((je.left - Qe) / ee.defaultCharacterWidth)) : -1
        }(ee, Qe.clientX) : (0, le.Z)(Me.text, ee.state.tabSize, je - Me.from);
      return {
        line: Me.number,
        col: Re,
        off: ae
      }
    }

    function Ga(ee, Qe) {
      let je = ha(ee, Qe),
        Me = ee.state.selection;
      return je ? {
        update(ee) {
          if (ee.docChanged) {
            let Qe = ee.changes.mapPos(ee.startState.doc.line(je.line).from),
              le = ee.state.doc.lineAt(Qe);
            je = {
              line: le.number,
              col: je.col,
              off: Math.min(je.off, le.length)
            }, Me = Me.map(ee.changes)
          }
        },
        get(Qe, ae, Re) {
          let ne = ha(ee, Qe);
          if (!ne) return Me;
          let Ye = function(ee, Qe, je) {
            let Me = Math.min(Qe.line, je.line),
              ae = Math.max(Qe.line, je.line),
              Re = [];
            if (Qe.off > Sa || je.off > Sa || Qe.col < 0 || je.col < 0) {
              let ne = Math.min(Qe.off, je.off),
                Ye = Math.max(Qe.off, je.off);
              for (let Qe = Me; Qe <= ae; Qe++) {
                let je = ee.doc.line(Qe);
                je.length <= Ye && Re.push(le.m.range(je.from + ne, je.to + Ye))
              }
            } else {
              let ne = Math.min(Qe.col, je.col),
                Ye = Math.max(Qe.col, je.col);
              for (let Qe = Me; Qe <= ae; Qe++) {
                let je = ee.doc.line(Qe),
                  Me = (0, le.cb)(je.text, ne, ee.tabSize, !0);
                if (Me < 0) Re.push(le.m.cursor(je.to));
                else {
                  let Qe = (0, le.cb)(je.text, Ye, ee.tabSize);
                  Re.push(le.m.range(je.from + Me, je.from + Qe))
                }
              }
            }
            return Re
          }(ee.state, je, ne);
          return Ye.length ? Re ? le.m.create(Ye.concat(Me.tN)) : le.m.create(Ye) : Me
        }
      } : null
    }

    function Fa(ee) {
      let Qe = (null === ee || void 0 === ee ? void 0 : ee.eventFilter) || (ee => ee.altKey && 0 == ee.button);
      return FM.mouseSelectionStyle.of(((ee, je) => Qe(je) ? Ga(ee, je) : null))
    }
    const ga = {
        Alt: [18, ee => !!ee.altKey],
        Control: [17, ee => !!ee.ctrlKey],
        Shift: [16, ee => !!ee.shiftKey],
        Meta: [91, ee => !!ee.metaKey]
      },
      ta = {
        style: "cursor: crosshair"
      };

    function Ba() {
      let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        [Qe, je] = ga[ee.key || "Alt"],
        le = VQ.fromClass(class {
          constructor(ee) {
            this.view = ee, this.isDown = !1
          }
          set(ee) {
            this.isDown != ee && (this.isDown = ee, this.view.update([]))
          }
        }, {
          eventObservers: {
            keydown(ee) {
              this.set(ee.keyCode == Qe || je(ee))
            },
            keyup(ee) {
              ee.keyCode != Qe && je(ee) || this.set(!1)
            },
            mousemove(ee) {
              this.set(je(ee))
            }
          }
        });
      return [le, FM.contentAttributes.of((ee => {
        var Qe;
        return (null === (Qe = ee.plugin(le)) || void 0 === Qe ? void 0 : Qe.isDown) ? ta : null
      }))]
    }
    const za = "-10000px";
    class La {
      constructor(ee, Qe, je, le) {
        this.facet = Qe, this.createTooltipView = je, this.removeTooltipView = le, this.input = ee.state.facet(Qe), this.tooltips = this.input.filter((ee => ee));
        let Me = null;
        this.tooltipViews = this.tooltips.map((ee => Me = je(ee, Me)))
      }
      update(ee, Qe) {
        var je;
        let le = ee.state.facet(this.facet),
          Me = le.filter((ee => ee));
        if (le === this.input) {
          for (let Qe of this.tooltipViews) Qe.update && Qe.update(ee);
          return !1
        }
        let ae = [],
          Re = Qe ? [] : null;
        for (let ne = 0; ne < Me.length; ne++) {
          let je = Me[ne],
            le = -1;
          if (je) {
            for (let ee = 0; ee < this.tooltips.length; ee++) {
              let Qe = this.tooltips[ee];
              Qe && Qe.create == je.create && (le = ee)
            }
            if (le < 0) ae[ne] = this.createTooltipView(je, ne ? ae[ne - 1] : null), Re && (Re[ne] = !!je.above);
            else {
              let je = ae[ne] = this.tooltipViews[le];
              Re && (Re[ne] = Qe[le]), je.update && je.update(ee)
            }
          }
        }
        for (let ne of this.tooltipViews) ae.indexOf(ne) < 0 && (this.removeTooltipView(ne), null === (je = ne.destroy) || void 0 === je || je.call(ne));
        return Qe && (Re.forEach(((ee, je) => Qe[je] = ee)), Qe.length = Re.length), this.input = le, this.tooltips = Me, this.tooltipViews = ae, !0
      }
    }

    function Ta(ee) {
      let Qe = ee.dom.ownerDocument.documentElement;
      return {
        top: 0,
        left: 0,
        bottom: Qe.clientHeight,
        right: Qe.clientWidth
      }
    }
    const Ua = le.u.define({
        combine: ee => {
          var Qe, je, le;
          return {
            position: he.ios ? "absolute" : (null === (Qe = ee.find((ee => ee.position))) || void 0 === Qe ? void 0 : Qe.position) || "fixed",
            parent: (null === (je = ee.find((ee => ee.parent))) || void 0 === je ? void 0 : je.parent) || null,
            tooltipSpace: (null === (le = ee.find((ee => ee.tooltipSpace))) || void 0 === le ? void 0 : le.tooltipSpace) || Ta
          }
        }
      }),
      qa = new WeakMap,
      Ja = VQ.fromClass(class {
        constructor(ee) {
          this.view = ee, this.above = [], this.inView = !0, this.madeAbsolute = !1, this.lastTransaction = 0, this.measureTimeout = -1;
          let Qe = ee.state.facet(Ua);
          this.position = Qe.position, this.parent = Qe.parent, this.classes = ee.themeClasses, this.createContainer(), this.measureReq = {
            read: this.readMeasure.bind(this),
            write: this.writeMeasure.bind(this),
            key: this
          }, this.resizeObserver = "function" == typeof ResizeObserver ? new ResizeObserver((() => this.measureSoon())) : null, this.manager = new La(ee, Ia, ((ee, Qe) => this.createTooltip(ee, Qe)), (ee => {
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
          let Qe = this.manager.update(ee, this.above);
          Qe && this.observeIntersection();
          let je = Qe || ee.geometryChanged,
            le = ee.state.facet(Ua);
          if (le.position != this.position && !this.madeAbsolute) {
            this.position = le.position;
            for (let ee of this.manager.tooltipViews) ee.dom.style.position = this.position;
            je = !0
          }
          if (le.parent != this.parent) {
            this.parent && this.container.remove(), this.parent = le.parent, this.createContainer();
            for (let ee of this.manager.tooltipViews) this.container.appendChild(ee.dom);
            je = !0
          } else this.parent && this.view.themeClasses != this.classes && (this.classes = this.container.className = this.view.themeClasses);
          je && this.maybeMeasure()
        }
        createTooltip(ee, Qe) {
          let je = ee.create(this.view),
            le = Qe ? Qe.dom : null;
          if (je.dom.classList.add("cm-tooltip"), ee.arrow && !je.dom.querySelector(".cm-tooltip > .cm-tooltip-arrow")) {
            let ee = document.createElement("div");
            ee.className = "cm-tooltip-arrow", je.dom.appendChild(ee)
          }
          return je.dom.style.position = this.position, je.dom.style.top = za, je.dom.style.left = "0px", this.container.insertBefore(je.dom, le), je.mount && je.mount(this.view), this.resizeObserver && this.resizeObserver.observe(je.dom), je
        }
        destroy() {
          var ee, Qe, je;
          this.view.win.removeEventListener("resize", this.measureSoon);
          for (let le of this.manager.tooltipViews) le.dom.remove(), null === (ee = le.destroy) || void 0 === ee || ee.call(le);
          this.parent && this.container.remove(), null === (Qe = this.resizeObserver) || void 0 === Qe || Qe.disconnect(), null === (je = this.intersectionObserver) || void 0 === je || je.disconnect(), clearTimeout(this.measureTimeout)
        }
        readMeasure() {
          let ee = 1,
            Qe = 1,
            je = !1;
          if ("fixed" == this.position && this.manager.tooltipViews.length) {
            let {
              dom: ee
            } = this.manager.tooltipViews[0];
            if (he.safari) {
              let Qe = ee.getBoundingClientRect();
              je = Math.abs(Qe.top + 1e4) > 1 || Math.abs(Qe.left) > 1
            } else je = !!ee.offsetParent && ee.offsetParent != this.container.ownerDocument.body
          }
          if (je || "absolute" == this.position)
            if (this.parent) {
              let je = this.parent.getBoundingClientRect();
              je.width && je.height && (ee = je.width / this.parent.offsetWidth, Qe = je.height / this.parent.offsetHeight)
            } else({
              scaleX: ee,
              scaleY: Qe
            } = this.view.viewState);
          let le = this.view.scrollDOM.getBoundingClientRect(),
            Me = nj(this.view);
          return {
            visible: {
              left: le.left + Me.left,
              top: le.top + Me.top,
              right: le.right - Me.right,
              bottom: le.bottom - Me.bottom
            },
            parent: this.parent ? this.container.getBoundingClientRect() : this.view.dom.getBoundingClientRect(),
            pos: this.manager.tooltips.map(((ee, Qe) => {
              let je = this.manager.tooltipViews[Qe];
              return je.getCoords ? je.getCoords(ee.pos) : this.view.coordsAtPos(ee.pos)
            })),
            size: this.manager.tooltipViews.map((ee => {
              let {
                dom: Qe
              } = ee;
              return Qe.getBoundingClientRect()
            })),
            space: this.view.state.facet(Ua).tooltipSpace(this.view),
            scaleX: ee,
            scaleY: Qe,
            makeAbsolute: je
          }
        }
        writeMeasure(ee) {
          var Qe;
          if (ee.makeAbsolute) {
            this.madeAbsolute = !0, this.position = "absolute";
            for (let ee of this.manager.tooltipViews) ee.dom.style.position = "absolute"
          }
          let {
            visible: je,
            space: le,
            scaleX: Me,
            scaleY: ae
          } = ee, Re = [];
          for (let ne = 0; ne < this.manager.tooltips.length; ne++) {
            let Ye = this.manager.tooltips[ne],
              re = this.manager.tooltipViews[ne],
              {
                dom: oe
              } = re,
              Ke = ee.pos[ne],
              ie = ee.size[ne];
            if (!Ke || !1 !== Ye.clip && (Ke.bottom <= Math.max(je.top, le.top) || Ke.top >= Math.min(je.bottom, le.bottom) || Ke.right < Math.max(je.left, le.left) - .1 || Ke.left > Math.min(je.right, le.right) + .1)) {
              oe.style.top = za;
              continue
            }
            let Ae = Ye.arrow ? re.dom.querySelector(".cm-tooltip-arrow") : null,
              we = Ae ? 7 : 0,
              fe = ie.right - ie.left,
              Ne = null !== (Qe = qa.get(re)) && void 0 !== Qe ? Qe : ie.bottom - ie.top,
              Pe = re.offset || ya,
              me = this.view.textDirection == rQ.LTR,
              pe = ie.width > le.right - le.left ? me ? le.left : le.right - ie.width : me ? Math.max(le.left, Math.min(Ke.left - (Ae ? 14 : 0) + Pe.x, le.right - fe)) : Math.min(Math.max(le.left, Ke.left - fe + (Ae ? 14 : 0) - Pe.x), le.right - fe),
              ce = this.above[ne];
            !Ye.strictSide && (ce ? Ke.top - Ne - we - Pe.y < le.top : Ke.bottom + Ne + we + Pe.y > le.bottom) && ce == le.bottom - Ke.bottom > Ke.top - le.top && (ce = this.above[ne] = !ce);
            let ve = (ce ? Ke.top - le.top : le.bottom - Ke.bottom) - we;
            if (ve < Ne && !1 !== re.resize) {
              if (ve < this.view.defaultLineHeight) {
                oe.style.top = za;
                continue
              }
              qa.set(re, Ne), oe.style.height = (Ne = ve) / ae + "px"
            } else oe.style.height && (oe.style.height = "");
            let Se = ce ? Ke.top - Ne - we - Pe.y : Ke.bottom + we + Pe.y,
              he = pe + fe;
            if (!0 !== re.overlap)
              for (let ee of Re) ee.left < he && ee.right > pe && ee.top < Se + Ne && ee.bottom > Se && (Se = ce ? ee.top - Ne - 2 - we : ee.bottom + we + 2);
            if ("absolute" == this.position ? (oe.style.top = (Se - ee.parent.top) / ae + "px", Wa(oe, (pe - ee.parent.left) / Me)) : (oe.style.top = Se / ae + "px", Wa(oe, pe / Me)), Ae) {
              let ee = Ke.left + (me ? Pe.x : -Pe.x) - (pe + 14 - 7);
              Ae.style.left = ee / Me + "px"
            }!0 !== re.overlap && Re.push({
              left: pe,
              top: Se,
              right: he,
              bottom: Se + Ne
            }), oe.classList.toggle("cm-tooltip-above", ce), oe.classList.toggle("cm-tooltip-below", !ce), re.positioned && re.positioned(ee.space)
          }
        }
        maybeMeasure() {
          if (this.manager.tooltips.length && (this.view.inView && this.view.requestMeasure(this.measureReq), this.inView != this.view.inView && (this.inView = this.view.inView, !this.inView)))
            for (let ee of this.manager.tooltipViews) ee.dom.style.top = za
        }
      }, {
        eventObservers: {
          scroll() {
            this.maybeMeasure()
          }
        }
      });

    function Wa(ee, Qe) {
      let je = parseInt(ee.style.left, 10);
      (isNaN(je) || Math.abs(Qe - je) > 1) && (ee.style.left = Qe + "px")
    }
    const Ca = FM.baseTheme({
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
      ya = {
        x: 0,
        y: 0
      },
      Ia = le.u.define({
        enables: [Ja, Ca]
      }),
      Ha = le.u.define({
        combine: ee => ee.reduce(((ee, Qe) => ee.concat(Qe)), [])
      });
    class sa {
      static create(ee) {
        return new sa(ee)
      }
      constructor(ee) {
        this.view = ee, this.mounted = !1, this.dom = document.createElement("div"), this.dom.classList.add("cm-tooltip-hover"), this.manager = new La(ee, Ha, ((ee, Qe) => this.createHostedView(ee, Qe)), (ee => ee.dom.remove()))
      }
      createHostedView(ee, Qe) {
        let je = ee.create(this.view);
        return je.dom.classList.add("cm-tooltip-section"), this.dom.insertBefore(je.dom, Qe ? Qe.dom.nextSibling : this.dom.firstChild), this.mounted && je.mount && je.mount(this.view), je
      }
      mount(ee) {
        for (let Qe of this.manager.tooltipViews) Qe.mount && Qe.mount(ee);
        this.mounted = !0
      }
      positioned(ee) {
        for (let Qe of this.manager.tooltipViews) Qe.positioned && Qe.positioned(ee)
      }
      update(ee) {
        this.manager.update(ee)
      }
      destroy() {
        var ee;
        for (let Qe of this.manager.tooltipViews) null === (ee = Qe.destroy) || void 0 === ee || ee.call(Qe)
      }
      passProp(ee) {
        let Qe;
        for (let je of this.manager.tooltipViews) {
          let le = je[ee];
          if (void 0 !== le)
            if (void 0 === Qe) Qe = le;
            else if (Qe !== le) return
        }
        return Qe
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
    const ba = Ia.compute([Ha], (ee => {
      let Qe = ee.facet(Ha);
      return 0 === Qe.length ? null : {
        pos: Math.min(...Qe.map((ee => ee.pos))),
        end: Math.max(...Qe.map((ee => {
          var Qe;
          return null !== (Qe = ee.end) && void 0 !== Qe ? Qe : ee.pos
        }))),
        create: sa.create,
        above: Qe[0].above,
        arrow: Qe.some((ee => ee.arrow))
      }
    }));
    class da {
      constructor(ee, Qe, je, le, Me) {
        this.view = ee, this.source = Qe, this.field = je, this.setHover = le, this.hoverTime = Me, this.hoverTimeout = -1, this.restartTimeout = -1, this.pending = null, this.lastMove = {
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
          lastMove: Qe
        } = this, je = ee.docView.tile.nearest(Qe.target);
        if (!je) return;
        let le, Me = 1;
        if (je.isWidget()) le = je.posAtStart;
        else {
          if (le = ee.posAtCoords(Qe), null == le) return;
          let je = ee.coordsAtPos(le);
          if (!je || Qe.y < je.top || Qe.y > je.bottom || Qe.x < je.left - ee.defaultCharacterWidth || Qe.x > je.right + ee.defaultCharacterWidth) return;
          let ae = ee.bidiSpans(ee.state.doc.lineAt(le)).find((ee => ee.from <= le && ee.to >= le)),
            Re = ae && ae.dir == rQ.RTL ? -1 : 1;
          Me = Qe.x < je.left ? -Re : Re
        }
        let ae = this.source(ee, le, Me);
        if (null === ae || void 0 === ae ? void 0 : ae.then) {
          let Qe = this.pending = {
            pos: le
          };
          ae.then((je => {
            this.pending == Qe && (this.pending = null, !je || Array.isArray(je) && !je.length || ee.dispatch({
              effects: this.setHover.of(Array.isArray(je) ? je : [je])
            }))
          }), (Qe => OQ(ee.state, Qe, "hover tooltip")))
        } else !ae || Array.isArray(ae) && !ae.length || ee.dispatch({
          effects: this.setHover.of(Array.isArray(ae) ? ae : [ae])
        })
      }
      get tooltip() {
        let ee = this.view.plugin(Ja),
          Qe = ee ? ee.manager.tooltips.findIndex((ee => ee.create == sa.create)) : -1;
        return Qe > -1 ? ee.manager.tooltipViews[Qe] : null
      }
      mousemove(ee) {
        var Qe, je;
        this.lastMove = {
          x: ee.clientX,
          y: ee.clientY,
          target: ee.target,
          time: Date.now()
        }, this.hoverTimeout < 0 && (this.hoverTimeout = setTimeout(this.checkHover, this.hoverTime));
        let {
          active: le,
          tooltip: Me
        } = this;
        if (le.length && Me && ! function(ee, Qe) {
            let je, {
              left: le,
              right: Me,
              top: ae,
              bottom: Re
            } = ee.getBoundingClientRect();
            if (je = ee.querySelector(".cm-tooltip-arrow")) {
              let ee = je.getBoundingClientRect();
              ae = Math.min(ee.top, ae), Re = Math.max(ee.bottom, Re)
            }
            return Qe.clientX >= le - ka && Qe.clientX <= Me + ka && Qe.clientY >= ae - ka && Qe.clientY <= Re + ka
          }(Me.dom, ee) || this.pending) {
          let {
            pos: Me
          } = le[0] || this.pending, ae = null !== (je = null === (Qe = le[0]) || void 0 === Qe ? void 0 : Qe.end) && void 0 !== je ? je : Me;
          (Me == ae ? this.view.posAtCoords(this.lastMove) == Me : function(ee, Qe, je, le, Me) {
            let ae = ee.scrollDOM.getBoundingClientRect(),
              Re = ee.documentTop + ee.documentPadding.top + ee.contentHeight;
            if (ae.left > le || ae.right < le || ae.top > Me || Math.min(ae.bottom, Re) < Me) return !1;
            let ne = ee.posAtCoords({
              x: le,
              y: Me
            }, !1);
            return ne >= Qe && ne <= je
          }(this.view, Me, ae, ee.clientX, ee.clientY)) || (this.view.dispatch({
            effects: this.setHover.of([])
          }), this.pending = null)
        }
      }
      mouseleave(ee) {
        clearTimeout(this.hoverTimeout), this.hoverTimeout = -1;
        let {
          active: Qe
        } = this;
        if (Qe.length) {
          let {
            tooltip: Qe
          } = this;
          Qe && Qe.dom.contains(ee.relatedTarget) ? this.watchTooltipLeave(Qe.dom) : this.view.dispatch({
            effects: this.setHover.of([])
          })
        }
      }
      watchTooltipLeave(ee) {
        let Qe = je => {
          ee.removeEventListener("mouseleave", Qe), this.active.length && !this.view.dom.contains(je.relatedTarget) && this.view.dispatch({
            effects: this.setHover.of([])
          })
        };
        ee.addEventListener("mouseleave", Qe)
      }
      destroy() {
        clearTimeout(this.hoverTimeout), clearTimeout(this.restartTimeout), this.view.dom.removeEventListener("mouseleave", this.mouseleave), this.view.dom.removeEventListener("mousemove", this.mousemove)
      }
    }
    const ka = 4;

    function Oa(ee) {
      let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        je = le.K.define(),
        Me = le.L.define({
          create: () => [],
          update(ee, Me) {
            if (ee.length && (Qe.hideOnChange && (Me.docChanged || Me.selection) ? ee = [] : Qe.hideOn && (ee = ee.filter((ee => !Qe.hideOn(Me, ee)))), Me.docChanged)) {
              let Qe = [];
              for (let je of ee) {
                let ee = Me.changes.mapPos(je.pos, -1, le.v.TrackDel);
                if (null != ee) {
                  let le = Object.assign(Object.create(null), je);
                  le.pos = ee, null != le.end && (le.end = Me.changes.mapPos(le.end)), Qe.push(le)
                }
              }
              ee = Qe
            }
            for (let Qe of Me.effects) Qe.is(je) && (ee = Qe.value), Qe.is(xa) && (ee = []);
            return ee
          },
          provide: ee => Ha.from(ee)
        });
      return {
        active: Me,
        extension: [Me, VQ.define((le => new da(le, ee, Me, je, Qe.hoverTime || 300))), ba]
      }
    }

    function Xa(ee, Qe) {
      let je = ee.plugin(Ja);
      if (!je) return null;
      let le = je.manager.tooltips.indexOf(Qe);
      return le < 0 ? null : je.manager.tooltipViews[le]
    }
    const xa = le.K.define();
    const Ea = le.u.define({
      combine(ee) {
        let Qe, je;
        for (let le of ee) Qe = Qe || le.topContainer, je = je || le.bottomContainer;
        return {
          topContainer: Qe,
          bottomContainer: je
        }
      }
    });

    function Va(ee, Qe) {
      let je = ee.plugin(ua),
        le = je ? je.specs.indexOf(Qe) : -1;
      return le > -1 ? je.panels[le] : null
    }
    const ua = VQ.fromClass(class {
      constructor(ee) {
        this.input = ee.state.facet(eR), this.specs = this.input.filter((ee => ee)), this.panels = this.specs.map((Qe => Qe(ee)));
        let Qe = ee.state.facet(Ea);
        this.top = new Za(ee, !0, Qe.topContainer), this.bottom = new Za(ee, !1, Qe.bottomContainer), this.top.sync(this.panels.filter((ee => ee.top))), this.bottom.sync(this.panels.filter((ee => !ee.top)));
        for (let je of this.panels) je.dom.classList.add("cm-panel"), je.mount && je.mount()
      }
      update(ee) {
        let Qe = ee.state.facet(Ea);
        this.top.container != Qe.topContainer && (this.top.sync([]), this.top = new Za(ee.view, !0, Qe.topContainer)), this.bottom.container != Qe.bottomContainer && (this.bottom.sync([]), this.bottom = new Za(ee.view, !1, Qe.bottomContainer)), this.top.syncClasses(), this.bottom.syncClasses();
        let je = ee.state.facet(eR);
        if (je != this.input) {
          let Qe = je.filter((ee => ee)),
            le = [],
            Me = [],
            ae = [],
            Re = [];
          for (let je of Qe) {
            let Qe, ne = this.specs.indexOf(je);
            ne < 0 ? (Qe = je(ee.view), Re.push(Qe)) : (Qe = this.panels[ne], Qe.update && Qe.update(ee)), le.push(Qe), (Qe.top ? Me : ae).push(Qe)
          }
          this.specs = Qe, this.panels = le, this.top.sync(Me), this.bottom.sync(ae);
          for (let ee of Re) ee.dom.classList.add("cm-panel"), ee.mount && ee.mount()
        } else
          for (let le of this.panels) le.update && le.update(ee)
      }
      destroy() {
        this.top.sync([]), this.bottom.sync([])
      }
    }, {
      provide: ee => FM.scrollMargins.of((Qe => {
        let je = Qe.plugin(ee);
        return je && {
          top: je.top.scrollMargin(),
          bottom: je.bottom.scrollMargin()
        }
      }))
    });
    class Za {
      constructor(ee, Qe, je) {
        this.view = ee, this.top = Qe, this.container = je, this.dom = void 0, this.classes = "", this.panels = [], this.syncClasses()
      }
      sync(ee) {
        for (let Qe of this.panels) Qe.destroy && ee.indexOf(Qe) < 0 && Qe.destroy();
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
        for (let Qe of this.panels)
          if (Qe.dom.parentNode == this.dom) {
            for (; ee != Qe.dom;) ee = Da(ee);
            ee = ee.nextSibling
          } else this.dom.insertBefore(Qe.dom, ee);
        for (; ee;) ee = Da(ee)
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

    function Da(ee) {
      let Qe = ee.nextSibling;
      return ee.remove(), Qe
    }
    const eR = le.u.define({
      enables: ua
    });

    function QR(ee, Qe) {
      let je, Me = new Promise((ee => je = ee)),
        ae = ee => function(ee, Qe, je) {
          let le = Qe.content ? Qe.content(ee, (() => Re(null))) : null;
          if (!le) {
            if (le = (0, Ke.c)("form"), Qe.input) {
              let ee = (0, Ke.c)("input", Qe.input);
              /^(text|password|number|email|tel|url)$/.test(ee.type) && ee.classList.add("cm-textfield"), ee.name || (ee.name = "input"), le.appendChild((0, Ke.c)("label", (Qe.label || "") + ": ", ee))
            } else le.appendChild(document.createTextNode(Qe.label || ""));
            le.appendChild(document.createTextNode(" ")), le.appendChild((0, Ke.c)("button", {
              class: "cm-button",
              type: "submit"
            }, Qe.submitLabel || "OK"))
          }
          let Me = "FORM" == le.nodeName ? [le] : le.querySelectorAll("form");
          for (let ne = 0; ne < Me.length; ne++) {
            let ee = Me[ne];
            ee.addEventListener("keydown", (Qe => {
              27 == Qe.keyCode ? (Qe.preventDefault(), Re(null)) : 13 == Qe.keyCode && (Qe.preventDefault(), Re(ee))
            })), ee.addEventListener("submit", (Qe => {
              Qe.preventDefault(), Re(ee)
            }))
          }
          let ae = (0, Ke.c)("div", le, (0, Ke.c)("button", {
            onclick: () => Re(null),
            "aria-label": ee.state.phrase("close"),
            class: "cm-dialog-close",
            type: "button"
          }, ["\xd7"]));
          Qe.class && (ae.className = Qe.class);

          function Re(Qe) {
            ae.contains(ae.ownerDocument.activeElement) && ee.focus(), je(Qe)
          }
          return ae.classList.add("cm-dialog"), {
            dom: ae,
            top: Qe.top,
            mount: () => {
              if (Qe.focus) {
                let ee;
                ee = "string" == typeof Qe.focus ? le.querySelector(Qe.focus) : le.querySelector("input") || le.querySelector("button"), ee && "select" in ee ? ee.select() : ee && "focus" in ee && ee.focus()
              }
            }
          }
        }(ee, Qe, je);
      ee.state.field(jR, !1) ? ee.dispatch({
        effects: lR.of(ae)
      }) : ee.dispatch({
        effects: le.K.appendConfig.of(jR.init((() => [ae])))
      });
      let Re = MR.of(ae);
      return {
        close: Re,
        result: Me.then((Qe => ((ee.win.queueMicrotask || (Qe => ee.win.setTimeout(Qe, 10)))((() => {
          ee.state.field(jR).indexOf(ae) > -1 && ee.dispatch({
            effects: Re
          })
        })), Qe)))
      }
    }
    const jR = le.L.define({
        create: () => [],
        update(ee, Qe) {
          for (let je of Qe.effects) je.is(lR) ? ee = [je.value].concat(ee) : je.is(MR) && (ee = ee.filter((ee => ee != je.value)));
          return ee
        },
        provide: ee => eR.computeN([ee], (Qe => Qe.field(ee)))
      }),
      lR = le.K.define(),
      MR = le.K.define();
    class aR extends le.G {
      compare(ee) {
        return this == ee || this.constructor == ee.constructor && this.eq(ee)
      }
      eq(ee) {
        return !1
      }
      destroy(ee) {}
    }
    aR.prototype.elementClass = "", aR.prototype.toDOM = void 0, aR.prototype.mapMode = le.v.TrackBefore, aR.prototype.startSide = aR.prototype.endSide = -1, aR.prototype.point = !0;
    const RR = le.u.define(),
      nR = le.u.define(),
      YR = {
        class: "",
        renderEmptyElements: !1,
        elementStyle: "",
        markers: () => le.D.empty,
        lineMarker: () => null,
        widgetMarker: () => null,
        lineMarkerChange: null,
        initialSpacer: null,
        updateSpacer: null,
        domEventHandlers: {},
        side: "before"
      },
      rR = le.u.define();

    function oR(ee) {
      return [iR(), rR.of({
        ...YR,
        ...ee
      })]
    }
    const KR = le.u.define({
      combine: ee => ee.some((ee => ee))
    });

    function iR(ee) {
      let Qe = [AR];
      return ee && !1 === ee.fixed && Qe.push(KR.of(!0)), Qe
    }
    const AR = VQ.fromClass(class {
      constructor(ee) {
        this.view = ee, this.domAfter = null, this.prevViewport = ee.viewport, this.dom = document.createElement("div"), this.dom.className = "cm-gutters cm-gutters-before", this.dom.setAttribute("aria-hidden", "true"), this.dom.style.minHeight = this.view.contentHeight / this.view.scaleY + "px", this.gutters = ee.state.facet(rR).map((Qe => new PR(ee, Qe))), this.fixed = !ee.state.facet(KR);
        for (let Qe of this.gutters) "after" == Qe.config.side ? this.getDOMAfter().appendChild(Qe.dom) : this.dom.appendChild(Qe.dom);
        this.fixed && (this.dom.style.position = "sticky"), this.syncGutters(!1), ee.scrollDOM.insertBefore(this.dom, ee.contentDOM)
      }
      getDOMAfter() {
        return this.domAfter || (this.domAfter = document.createElement("div"), this.domAfter.className = "cm-gutters cm-gutters-after", this.domAfter.setAttribute("aria-hidden", "true"), this.domAfter.style.minHeight = this.view.contentHeight / this.view.scaleY + "px", this.domAfter.style.position = this.fixed ? "sticky" : "", this.view.scrollDOM.appendChild(this.domAfter)), this.domAfter
      }
      update(ee) {
        if (this.updateGutters(ee)) {
          let Qe = this.prevViewport,
            je = ee.view.viewport,
            le = Math.min(Qe.to, je.to) - Math.max(Qe.from, je.from);
          this.syncGutters(le < .8 * (je.to - je.from))
        }
        if (ee.geometryChanged) {
          let ee = this.view.contentHeight / this.view.scaleY + "px";
          this.dom.style.minHeight = ee, this.domAfter && (this.domAfter.style.minHeight = ee)
        }
        this.view.state.facet(KR) != !this.fixed && (this.fixed = !this.fixed, this.dom.style.position = this.fixed ? "sticky" : "", this.domAfter && (this.domAfter.style.position = this.fixed ? "sticky" : "")), this.prevViewport = ee.view.viewport
      }
      syncGutters(ee) {
        let Qe = this.dom.nextSibling;
        ee && (this.dom.remove(), this.domAfter && this.domAfter.remove());
        let je = le.D.iter(this.view.state.facet(RR), this.view.viewport.from),
          Me = [],
          ae = this.gutters.map((ee => new NR(ee, this.view.viewport, -this.view.documentPadding.top)));
        for (let le of this.view.viewportLineBlocks)
          if (Me.length && (Me = []), Array.isArray(le.type)) {
            let ee = !0;
            for (let Qe of le.type)
              if (Qe.type == Le.Text && ee) {
                fR(je, Me, Qe.from);
                for (let ee of ae) ee.line(this.view, Qe, Me);
                ee = !1
              } else if (Qe.widget)
              for (let ee of ae) ee.widget(this.view, Qe)
          } else if (le.type == Le.Text) {
          fR(je, Me, le.from);
          for (let ee of ae) ee.line(this.view, le, Me)
        } else if (le.widget)
          for (let ee of ae) ee.widget(this.view, le);
        for (let le of ae) le.finish();
        ee && (this.view.scrollDOM.insertBefore(this.dom, Qe), this.domAfter && this.view.scrollDOM.appendChild(this.domAfter))
      }
      updateGutters(ee) {
        let Qe = ee.startState.facet(rR),
          je = ee.state.facet(rR),
          Me = ee.docChanged || ee.heightChanged || ee.viewportChanged || !le.D.eq(ee.startState.facet(RR), ee.state.facet(RR), ee.view.viewport.from, ee.view.viewport.to);
        if (Qe == je)
          for (let le of this.gutters) le.update(ee) && (Me = !0);
        else {
          Me = !0;
          let le = [];
          for (let Me of je) {
            let je = Qe.indexOf(Me);
            je < 0 ? le.push(new PR(this.view, Me)) : (this.gutters[je].update(ee), le.push(this.gutters[je]))
          }
          for (let ee of this.gutters) ee.dom.remove(), le.indexOf(ee) < 0 && ee.destroy();
          for (let ee of le) "after" == ee.config.side ? this.getDOMAfter().appendChild(ee.dom) : this.dom.appendChild(ee.dom);
          this.gutters = le
        }
        return Me
      }
      destroy() {
        for (let ee of this.gutters) ee.destroy();
        this.dom.remove(), this.domAfter && this.domAfter.remove()
      }
    }, {
      provide: ee => FM.scrollMargins.of((Qe => {
        let je = Qe.plugin(ee);
        if (!je || 0 == je.gutters.length || !je.fixed) return null;
        let le = je.dom.offsetWidth * Qe.scaleX,
          Me = je.domAfter ? je.domAfter.offsetWidth * Qe.scaleX : 0;
        return Qe.textDirection == rQ.LTR ? {
          left: le,
          right: Me
        } : {
          right: le,
          left: Me
        }
      }))
    });

    function wR(ee) {
      return Array.isArray(ee) ? ee : [ee]
    }

    function fR(ee, Qe, je) {
      for (; ee.value && ee.from <= je;) ee.from == je && Qe.push(ee.value), ee.next()
    }
    class NR {
      constructor(ee, Qe, je) {
        this.gutter = ee, this.height = je, this.i = 0, this.cursor = le.D.iter(ee.markers, Qe.from)
      }
      addElement(ee, Qe, je) {
        let {
          gutter: le
        } = this, Me = (Qe.top - this.height) / ee.scaleY, ae = Qe.height / ee.scaleY;
        if (this.i == le.elements.length) {
          let Qe = new mR(ee, ae, Me, je);
          le.elements.push(Qe), le.dom.appendChild(Qe.dom)
        } else le.elements[this.i].update(ee, ae, Me, je);
        this.height = Qe.bottom, this.i++
      }
      line(ee, Qe, je) {
        let le = [];
        fR(this.cursor, le, Qe.from), je.length && (le = le.concat(je));
        let Me = this.gutter.config.lineMarker(ee, Qe, le);
        Me && le.unshift(Me);
        let ae = this.gutter;
        (0 != le.length || ae.config.renderEmptyElements) && this.addElement(ee, Qe, le)
      }
      widget(ee, Qe) {
        let je = this.gutter.config.widgetMarker(ee, Qe.widget, Qe),
          le = je ? [je] : null;
        for (let Me of ee.state.facet(nR)) {
          let je = Me(ee, Qe.widget, Qe);
          je && (le || (le = [])).push(je)
        }
        le && this.addElement(ee, Qe, le)
      }
      finish() {
        let ee = this.gutter;
        for (; ee.elements.length > this.i;) {
          let Qe = ee.elements.pop();
          ee.dom.removeChild(Qe.dom), Qe.destroy()
        }
      }
    }
    class PR {
      constructor(ee, Qe) {
        this.view = ee, this.config = Qe, this.elements = [], this.spacer = null, this.dom = document.createElement("div"), this.dom.className = "cm-gutter" + (this.config.class ? " " + this.config.class : "");
        for (let je in Qe.domEventHandlers) this.dom.addEventListener(je, (le => {
          let Me, ae = le.target;
          if (ae != this.dom && this.dom.contains(ae)) {
            for (; ae.parentNode != this.dom;) ae = ae.parentNode;
            let ee = ae.getBoundingClientRect();
            Me = (ee.top + ee.bottom) / 2
          } else Me = le.clientY;
          let Re = ee.lineBlockAtHeight(Me - ee.documentTop);
          Qe.domEventHandlers[je](ee, Re, le) && le.preventDefault()
        }));
        this.markers = wR(Qe.markers(ee)), Qe.initialSpacer && (this.spacer = new mR(ee, 0, 0, [Qe.initialSpacer(ee)]), this.dom.appendChild(this.spacer.dom), this.spacer.dom.style.cssText += "visibility: hidden; pointer-events: none")
      }
      update(ee) {
        let Qe = this.markers;
        if (this.markers = wR(this.config.markers(ee.view)), this.spacer && this.config.updateSpacer) {
          let Qe = this.config.updateSpacer(this.spacer.markers[0], ee);
          Qe != this.spacer.markers[0] && this.spacer.update(ee.view, 0, 0, [Qe])
        }
        let je = ee.view.viewport;
        return !le.D.eq(this.markers, Qe, je.from, je.to) || !!this.config.lineMarkerChange && this.config.lineMarkerChange(ee)
      }
      destroy() {
        for (let ee of this.elements) ee.destroy()
      }
    }
    class mR {
      constructor(ee, Qe, je, le) {
        this.height = -1, this.above = 0, this.markers = [], this.dom = document.createElement("div"), this.dom.className = "cm-gutterElement", this.update(ee, Qe, je, le)
      }
      update(ee, Qe, je, le) {
        this.height != Qe && (this.height = Qe, this.dom.style.height = Qe + "px"), this.above != je && (this.dom.style.marginTop = (this.above = je) ? je + "px" : ""),
          function(ee, Qe) {
            if (ee.length != Qe.length) return !1;
            for (let je = 0; je < ee.length; je++)
              if (!ee[je].compare(Qe[je])) return !1;
            return !0
          }(this.markers, le) || this.setMarkers(ee, le)
      }
      setMarkers(ee, Qe) {
        let je = "cm-gutterElement",
          le = this.dom.firstChild;
        for (let Me = 0, ae = 0;;) {
          let Re = ae,
            ne = Me < Qe.length ? Qe[Me++] : null,
            Ye = !1;
          if (ne) {
            let ee = ne.elementClass;
            ee && (je += " " + ee);
            for (let Qe = ae; Qe < this.markers.length; Qe++)
              if (this.markers[Qe].compare(ne)) {
                Re = Qe, Ye = !0;
                break
              }
          } else Re = this.markers.length;
          for (; ae < Re;) {
            let ee = this.markers[ae++];
            if (ee.toDOM) {
              ee.destroy(le);
              let Qe = le.nextSibling;
              le.remove(), le = Qe
            }
          }
          if (!ne) break;
          ne.toDOM && (Ye ? le = le.nextSibling : this.dom.insertBefore(ne.toDOM(ee), le)), Ye && ae++
        }
        this.dom.className = je, this.markers = Qe
      }
      destroy() {
        this.setMarkers(null, [])
      }
    }
    const pR = le.u.define(),
      cR = le.u.define(),
      vR = le.u.define({
        combine: ee => (0, le.X)(ee, {
          formatNumber: String,
          domEventHandlers: {}
        }, {
          domEventHandlers(ee, Qe) {
            let je = Object.assign({}, ee);
            for (let le in Qe) {
              let ee = je[le],
                Me = Qe[le];
              je[le] = ee ? (Qe, je, le) => ee(Qe, je, le) || Me(Qe, je, le) : Me
            }
            return je
          }
        })
      });
    class SR extends aR {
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

    function hR(ee, Qe) {
      return ee.state.facet(vR).formatNumber(Qe, ee.state)
    }
    const GR = rR.compute([vR], (ee => ({
      class: "cm-lineNumbers",
      renderEmptyElements: !1,
      markers: ee => ee.state.facet(pR),
      lineMarker: (ee, Qe, je) => je.some((ee => ee.toDOM)) ? null : new SR(hR(ee, ee.state.doc.lineAt(Qe.from).number)),
      widgetMarker: (ee, Qe, je) => {
        for (let le of ee.state.facet(cR)) {
          let Me = le(ee, Qe, je);
          if (Me) return Me
        }
        return null
      },
      lineMarkerChange: ee => ee.startState.facet(vR) != ee.state.facet(vR),
      initialSpacer: ee => new SR(hR(ee, gR(ee.state.doc.lines))),
      updateSpacer(ee, Qe) {
        let je = hR(Qe.view, gR(Qe.view.state.doc.lines));
        return je == ee.number ? ee : new SR(je)
      },
      domEventHandlers: ee.facet(vR).domEventHandlers,
      side: "before"
    })));

    function FR() {
      let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [vR.of(ee), iR(), GR]
    }

    function gR(ee) {
      let Qe = 9;
      for (; Qe < ee;) Qe = 10 * Qe + 9;
      return Qe
    }
    const tR = new class extends aR {
        constructor() {
          super(...arguments), this.elementClass = "cm-activeLineGutter"
        }
      },
      BR = RR.compute(["selection"], (ee => {
        let Qe = [],
          je = -1;
        for (let le of ee.selection.tN) {
          let Me = ee.doc.lineAt(le.head).from;
          Me > je && (je = Me, Qe.push(tR.range(Me)))
        }
        return le.D.of(Qe)
      }));

    function zR() {
      return BR
    }
  },
  56982: (ee, Qe, je) => {
    je.d(Qe, {
      A: () => we,
      e: () => le,
      g: () => Ae,
      k: () => Re,
      o: () => oe,
      s: () => re,
      t: () => Ue,
      u: () => Je,
      x: () => qe
    });
    const le = 1024;
    let Me = 0;
    class ae {
      constructor(ee, Qe) {
        this.from = ee, this.to = Qe
      }
    }
    class Re {
      constructor() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        this.id = Me++, this.perNode = !!ee.perNode, this.deserialize = ee.deserialize || (() => {
          throw new Error("This node type doesn't define a deserialize function")
        }), this.combine = ee.combine || null
      }
      add(ee) {
        if (this.perNode) throw new RangeError("Can't add per-node props to node types");
        return "function" != typeof ee && (ee = re.match(ee)), Qe => {
          let je = ee(Qe);
          return void 0 === je ? null : [this, je]
        }
      }
    }
    Re.closedBy = new Re({
      deserialize: ee => ee.split(" ")
    }), Re.openedBy = new Re({
      deserialize: ee => ee.split(" ")
    }), Re.group = new Re({
      deserialize: ee => ee.split(" ")
    }), Re.isolate = new Re({
      deserialize: ee => {
        if (ee && "rtl" != ee && "ltr" != ee && "auto" != ee) throw new RangeError("Invalid value for isolate: " + ee);
        return ee || "auto"
      }
    }), Re.contextHash = new Re({
      perNode: !0
    }), Re.lookAhead = new Re({
      perNode: !0
    }), Re.mounted = new Re({
      perNode: !0
    });
    class ne {
      constructor(ee, Qe, je) {
        let le = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        this.tree = ee, this.overlay = Qe, this.parser = je, this.bracketed = le
      }
      static get(ee) {
        return ee && ee.props && ee.props[Re.mounted.id]
      }
    }
    const Ye = Object.create(null);
    class re {
      constructor(ee, Qe, je) {
        let le = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        this.name = ee, this.props = Qe, this.id = je, this.flags = le
      }
      static define(ee) {
        let Qe = ee.props && ee.props.length ? Object.create(null) : Ye,
          je = (ee.top ? 1 : 0) | (ee.skipped ? 2 : 0) | (ee.error ? 4 : 0) | (null == ee.name ? 8 : 0),
          le = new re(ee.name || "", Qe, ee.id, je);
        if (ee.props)
          for (let Me of ee.props)
            if (Array.isArray(Me) || (Me = Me(le)), Me) {
              if (Me[0].perNode) throw new RangeError("Can't store a per-node prop on a node type");
              Qe[Me[0].id] = Me[1]
            } return le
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
          let Qe = this.prop(Re.group);
          return !!Qe && Qe.indexOf(ee) > -1
        }
        return this.id == ee
      }
      static match(ee) {
        let Qe = Object.create(null);
        for (let je in ee)
          for (let le of je.split(" ")) Qe[le] = ee[je];
        return ee => {
          for (let je = ee.prop(Re.group), le = -1; le < (je ? je.length : 0); le++) {
            let Me = Qe[le < 0 ? ee.name : je[le]];
            if (Me) return Me
          }
        }
      }
    }
    re.none = new re("", Object.create(null), 0, 8);
    class oe {
      constructor(ee) {
        this.types = ee;
        for (let Qe = 0; Qe < ee.length; Qe++)
          if (ee[Qe].id != Qe) throw new RangeError("Node type ids should correspond to array positions when creating a node set")
      }
      extend() {
        let ee = [];
        for (var Qe = arguments.length, je = new Array(Qe), le = 0; le < Qe; le++) je[le] = arguments[le];
        for (let Me of this.types) {
          let Qe = null;
          for (let ee of je) {
            let je = ee(Me);
            if (je) {
              Qe || (Qe = Object.assign({}, Me.props));
              let ee = je[1],
                le = je[0];
              le.combine && le.id in Qe && (ee = le.combine(Qe[le.id], ee)), Qe[le.id] = ee
            }
          }
          ee.push(Qe ? new re(Me.name, Qe, Me.id, Me.flags) : Me)
        }
        return new oe(ee)
      }
    }
    const Ke = new WeakMap,
      ie = new WeakMap;
    var Ae;
    ! function(ee) {
      ee[ee.ExcludeBuffers = 1] = "ExcludeBuffers", ee[ee.IncludeAnonymous = 2] = "IncludeAnonymous", ee[ee.IgnoreMounts = 4] = "IgnoreMounts", ee[ee.IgnoreOverlays = 8] = "IgnoreOverlays", ee[ee.EnterBracketed = 16] = "EnterBracketed"
    }(Ae || (Ae = {}));
    class we {
      constructor(ee, Qe, je, le, Me) {
        if (this.type = ee, this.children = Qe, this.positions = je, this.length = le, this.props = null, Me && Me.length) {
          this.props = Object.create(null);
          for (let [ee, Qe] of Me) this.props["number" == typeof ee ? ee : ee.id] = Qe
        }
      }
      toString() {
        let ee = ne.get(this);
        if (ee && !ee.overlay) return ee.tree.toString();
        let Qe = "";
        for (let je of this.children) {
          let ee = je.toString();
          ee && (Qe && (Qe += ","), Qe += ee)
        }
        return this.type.name ? (/\W/.test(this.type.name) && !this.type.isError ? JSON.stringify(this.type.name) : this.type.name) + (Qe.length ? "(" + Qe + ")" : "") : Qe
      }
      cursor() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return new te(this.topNode, ee)
      }
      cursorAt(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          je = Ke.get(this) || this.topNode,
          le = new te(je);
        return le.moveTo(ee, Qe), Ke.set(this, le._tree), le
      }
      get topNode() {
        return new ce(this, 0, 0, null)
      }
      resolve(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          je = me(Ke.get(this) || this.topNode, ee, Qe, !1);
        return Ke.set(this, je), je
      }
      resolveInner(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          je = me(ie.get(this) || this.topNode, ee, Qe, !0);
        return ie.set(this, je), je
      }
      resolveStack(ee) {
        return function(ee, Qe, je) {
          let le = ee.resolveInner(Qe, je),
            Me = null;
          for (let ae = le instanceof ce ? le : le.context.parent; ae; ae = ae.parent)
            if (ae.index < 0) {
              let ee = ae.parent;
              (Me || (Me = [le])).push(ee.resolve(Qe, je)), ae = ee
            } else {
              let ee = ne.get(ae.tree);
              if (ee && ee.overlay && ee.overlay[0].from <= Qe && ee.overlay[ee.overlay.length - 1].to >= Qe) {
                let Re = new ce(ee.tree, ee.overlay[0].from + ae.from, -1, ae);
                (Me || (Me = [le])).push(me(Re, Qe, je, !1))
              }
            } return Me ? Fe(Me) : le
        }(this, ee, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0)
      }
      iterate(ee) {
        let {
          enter: Qe,
          leave: je,
          from: le = 0,
          to: Me = this.length
        } = ee, ae = ee.mode || 0, Re = (ae & Ae.IncludeAnonymous) > 0;
        for (let ne = this.cursor(ae | Ae.IncludeAnonymous);;) {
          let ee = !1;
          if (ne.from <= Me && ne.to >= le && (!Re && ne.type.isAnonymous || !1 !== Qe(ne))) {
            if (ne.firstChild()) continue;
            ee = !0
          }
          for (; ee && je && (Re || !ne.type.isAnonymous) && je(ne), !ne.nextSibling();) {
            if (!ne.parent()) return;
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
          for (let Qe in this.props) ee.push([+Qe, this.props[Qe]]);
        return ee
      }
      balance() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        return this.children.length <= 8 ? this : Te(re.none, this.children, this.positions, 0, this.children.length, 0, this.length, ((ee, Qe, je) => new we(this.type, ee, Qe, je, this.propValues)), ee.makeTree || ((ee, Qe, je) => new we(re.none, ee, Qe, je)))
      }
      static build(ee) {
        return function(ee) {
          var Qe;
          let {
            buffer: je,
            nodeSet: Me,
            maxBufferLength: ae = le,
            reused: ne = [],
            minRepeatType: Ye = Me.types.length
          } = ee, re = Array.isArray(je) ? new fe(je, je.length) : je, oe = Me.types, Ke = 0, ie = 0;

          function Ae(ee, Qe, je, le, Re, we) {
            let {
              id: fe,
              start: he,
              end: Ge,
              size: Fe
            } = re, ge = ie, te = Ke;
            if (Fe < 0) {
              if (re.next(), -1 == Fe) {
                let Qe = ne[fe];
                return je.push(Qe), void le.push(he - ee)
              }
              if (-3 == Fe) return void(Ke = fe);
              if (-4 == Fe) return void(ie = fe);
              throw new RangeError(`Unrecognized record size: ${Fe}`)
            }
            let Be, ze, Le = oe[fe],
              Ue = he - ee;
            if (Ge - he <= ae && (ze = ve(re.pos - Qe, Re))) {
              let Qe = new Uint16Array(ze.size - ze.skip),
                je = re.pos - ze.size,
                le = Qe.length;
              for (; re.pos > je;) le = Se(ze.start, Qe, le);
              Be = new Ne(Qe, Ge - ze.start, Me), Ue = ze.start - ee
            } else {
              let ee = re.pos - Fe;
              re.next();
              let Qe = [],
                je = [],
                le = fe >= Ye ? fe : -1,
                Me = 0,
                Re = Ge;
              for (; re.pos > ee;) le >= 0 && re.id == le && re.size >= 0 ? (re.end <= Re - ae && (pe(Qe, je, he, Me, re.end, Re, le, ge, te), Me = Qe.length, Re = re.end), re.next()) : we > 2500 ? Pe(he, ee, Qe, je) : Ae(he, ee, Qe, je, le, we + 1);
              if (le >= 0 && Me > 0 && Me < Qe.length && pe(Qe, je, he, Me, he, Re, le, ge, te), Qe.reverse(), je.reverse(), le > -1 && Me > 0) {
                let ee = me(Le, te);
                Be = Te(Le, Qe, je, 0, Qe.length, 0, Ge - he, ee, ee)
              } else Be = ce(Le, Qe, je, Ge - he, ge - Ge, te)
            }
            je.push(Be), le.push(Ue)
          }

          function Pe(ee, Qe, je, le) {
            let Re = [],
              ne = 0,
              Ye = -1;
            for (; re.pos > Qe;) {
              let {
                id: ee,
                start: Qe,
                end: je,
                size: le
              } = re;
              if (le > 4) re.next();
              else {
                if (Ye > -1 && Qe < Ye) break;
                Ye < 0 && (Ye = je - ae), Re.push(ee, Qe, je), ne++, re.next()
              }
            }
            if (ne) {
              let Qe = new Uint16Array(4 * ne),
                ae = Re[Re.length - 2];
              for (let ee = Re.length - 3, je = 0; ee >= 0; ee -= 3) Qe[je++] = Re[ee], Qe[je++] = Re[ee + 1] - ae, Qe[je++] = Re[ee + 2] - ae, Qe[je++] = je;
              je.push(new Ne(Qe, Re[2] - ae, Me)), le.push(ae - ee)
            }
          }

          function me(ee, Qe) {
            return (je, le, Me) => {
              let ae, ne, Ye = 0,
                re = je.length - 1;
              if (re >= 0 && (ae = je[re]) instanceof we) {
                if (!re && ae.type == ee && ae.length == Me) return ae;
                (ne = ae.prop(Re.lookAhead)) && (Ye = le[re] + ae.length + ne)
              }
              return ce(ee, je, le, Me, Ye, Qe)
            }
          }

          function pe(ee, Qe, je, le, ae, Re, ne, Ye, re) {
            let oe = [],
              Ke = [];
            for (; ee.length > le;) oe.push(ee.pop()), Ke.push(Qe.pop() + je - ae);
            ee.push(ce(Me.types[ne], oe, Ke, Re - ae, Ye - Re, re)), Qe.push(ae - je)
          }

          function ce(ee, Qe, je, le, Me, ae, ne) {
            if (ae) {
              let ee = [Re.contextHash, ae];
              ne = ne ? [ee].concat(ne) : [ee]
            }
            if (Me > 25) {
              let ee = [Re.lookAhead, Me];
              ne = ne ? [ee].concat(ne) : [ee]
            }
            return new we(ee, Qe, je, le, ne)
          }

          function ve(ee, Qe) {
            let je = re.fork(),
              le = 0,
              Me = 0,
              Re = 0,
              ne = je.end - ae,
              oe = {
                size: 0,
                start: 0,
                skip: 0
              };
            ee: for (let ae = je.pos - ee; je.pos > ae;) {
              let ee = je.size;
              if (je.id == Qe && ee >= 0) {
                oe.size = le, oe.start = Me, oe.skip = Re, Re += 4, le += 4, je.next();
                continue
              }
              let re = je.pos - ee;
              if (ee < 0 || re < ae || je.start < ne) break;
              let Ke = je.id >= Ye ? 4 : 0,
                ie = je.start;
              for (je.next(); je.pos > re;) {
                if (je.size < 0) {
                  if (-3 != je.size && -4 != je.size) break ee;
                  Ke += 4
                } else je.id >= Ye && (Ke += 4);
                je.next()
              }
              Me = ie, le += ee, Re += Ke
            }
            return (Qe < 0 || le == ee) && (oe.size = le, oe.start = Me, oe.skip = Re), oe.size > 4 ? oe : void 0
          }

          function Se(ee, Qe, je) {
            let {
              id: le,
              start: Me,
              end: ae,
              size: Re
            } = re;
            if (re.next(), Re >= 0 && le < Ye) {
              let ne = je;
              if (Re > 4) {
                let le = re.pos - (Re - 4);
                for (; re.pos > le;) je = Se(ee, Qe, je)
              }
              Qe[--je] = ne, Qe[--je] = ae - ee, Qe[--je] = Me - ee, Qe[--je] = le
            } else - 3 == Re ? Ke = le : -4 == Re && (ie = le);
            return je
          }
          let he = [],
            Ge = [];
          for (; re.pos > 0;) Ae(ee.start || 0, ee.bufferStart || 0, he, Ge, -1, 0);
          let Fe = null !== (Qe = ee.length) && void 0 !== Qe ? Qe : he.length ? Ge[0] + he[0].length : 0;
          return new we(oe[ee.topID], he.reverse(), Ge.reverse(), Fe)
        }(ee)
      }
    }
    we.empty = new we(re.none, [], [], 0);
    class fe {
      constructor(ee, Qe) {
        this.buffer = ee, this.index = Qe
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
        return new fe(this.buffer, this.index)
      }
    }
    class Ne {
      constructor(ee, Qe, je) {
        this.buffer = ee, this.length = Qe, this.set = je
      }
      get type() {
        return re.none
      }
      toString() {
        let ee = [];
        for (let Qe = 0; Qe < this.buffer.length;) ee.push(this.childString(Qe)), Qe = this.buffer[Qe + 3];
        return ee.join(",")
      }
      childString(ee) {
        let Qe = this.buffer[ee],
          je = this.buffer[ee + 3],
          le = this.set.types[Qe],
          Me = le.name;
        if (/\W/.test(Me) && !le.isError && (Me = JSON.stringify(Me)), je == (ee += 4)) return Me;
        let ae = [];
        for (; ee < je;) ae.push(this.childString(ee)), ee = this.buffer[ee + 3];
        return Me + "(" + ae.join(",") + ")"
      }
      findChild(ee, Qe, je, le, Me) {
        let {
          buffer: ae
        } = this, Re = -1;
        for (let ne = ee; ne != Qe && !(Pe(Me, le, ae[ne + 1], ae[ne + 2]) && (Re = ne, je > 0)); ne = ae[ne + 3]);
        return Re
      }
      slice(ee, Qe, je) {
        let le = this.buffer,
          Me = new Uint16Array(Qe - ee),
          ae = 0;
        for (let Re = ee, ne = 0; Re < Qe;) {
          Me[ne++] = le[Re++], Me[ne++] = le[Re++] - je;
          let Qe = Me[ne++] = le[Re++] - je;
          Me[ne++] = le[Re++] - ee, ae = Math.max(ae, Qe)
        }
        return new Ne(Me, ae, this.set)
      }
    }

    function Pe(ee, Qe, je, le) {
      switch (ee) {
        case -2:
          return je < Qe;
        case -1:
          return le >= Qe && je < Qe;
        case 0:
          return je < Qe && le > Qe;
        case 1:
          return je <= Qe && le > Qe;
        case 2:
          return le > Qe;
        case 4:
          return !0
      }
    }

    function me(ee, Qe, je, le) {
      for (var Me; ee.from == ee.to || (je < 1 ? ee.from >= Qe : ee.from > Qe) || (je > -1 ? ee.to <= Qe : ee.to < Qe);) {
        let Qe = !le && ee instanceof ce && ee.index < 0 ? null : ee.parent;
        if (!Qe) return ee;
        ee = Qe
      }
      let ae = le ? 0 : Ae.IgnoreOverlays;
      if (le)
        for (let Re = ee, ne = Re.parent; ne; Re = ne, ne = Re.parent) Re instanceof ce && Re.index < 0 && (null === (Me = ne.enter(Qe, je, ae)) || void 0 === Me ? void 0 : Me.from) != Re.from && (ee = ne);
      for (;;) {
        let le = ee.enter(Qe, je, ae);
        if (!le) return ee;
        ee = le
      }
    }
    class pe {
      cursor() {
        return new te(this, arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0)
      }
      getChild(ee) {
        let Qe = ve(this, ee, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null);
        return Qe.length ? Qe[0] : null
      }
      getChildren(ee) {
        return ve(this, ee, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
      }
      resolve(ee) {
        return me(this, ee, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0, !1)
      }
      resolveInner(ee) {
        return me(this, ee, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0, !0)
      }
      matchContext(ee) {
        return Se(this.parent, ee)
      }
      enterUnfinishedNodesBefore(ee) {
        let Qe = this.childBefore(ee),
          je = this;
        for (; Qe;) {
          let ee = Qe.lastChild;
          if (!ee || ee.to != Qe.to) break;
          ee.type.isError && ee.from == ee.to ? (je = Qe, Qe = ee.prevSibling) : Qe = ee
        }
        return je
      }
      get node() {
        return this
      }
      get next() {
        return this.parent
      }
    }
    class ce extends pe {
      constructor(ee, Qe, je, le) {
        super(), this._tree = ee, this.from = Qe, this.index = je, this._parent = le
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
      nextChild(ee, Qe, je, le) {
        let Me = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
        for (let ae = this;;) {
          for (let {
              children: Re,
              positions: Ye
            } = ae._tree, re = Qe > 0 ? Re.length : -1; ee != re; ee += Qe) {
            let re, oe = Re[ee],
              Ke = Ye[ee] + ae.from;
            if (Me & Ae.EnterBracketed && oe instanceof we && (re = ne.get(oe)) && !re.overlay && re.bracketed && je >= Ke && je <= Ke + oe.length || Pe(le, je, Ke, Ke + oe.length))
              if (oe instanceof Ne) {
                if (Me & Ae.ExcludeBuffers) continue;
                let Re = oe.findChild(0, oe.buffer.length, Qe, je - Ke, le);
                if (Re > -1) return new Ge(new he(ae, oe, ee, Ke), null, Re)
              } else if (Me & Ae.IncludeAnonymous || !oe.type.isAnonymous || Be(oe)) {
              let Re;
              if (!(Me & Ae.IgnoreMounts) && (Re = ne.get(oe)) && !Re.overlay) return new ce(Re.tree, Ke, ee, ae);
              let Ye = new ce(oe, Ke, ee, ae);
              return Me & Ae.IncludeAnonymous || !Ye.type.isAnonymous ? Ye : Ye.nextChild(Qe < 0 ? oe.children.length - 1 : 0, Qe, je, le, Me)
            }
          }
          if (Me & Ae.IncludeAnonymous || !ae.type.isAnonymous) return null;
          if (ee = ae.index >= 0 ? ae.index + Qe : Qe < 0 ? -1 : ae._parent._tree.children.length, ae = ae._parent, !ae) return null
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
      enter(ee, Qe) {
        let je, le = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        if (!(le & Ae.IgnoreOverlays) && (je = ne.get(this._tree)) && je.overlay) {
          let Me = ee - this.from,
            ae = le & Ae.EnterBracketed && je.bracketed;
          for (let {
              from: ee,
              to: le
            }
            of je.overlay)
            if ((Qe > 0 || ae ? ee <= Me : ee < Me) && (Qe < 0 || ae ? le >= Me : le > Me)) return new ce(je.tree, je.overlay[0].from + this.from, -1, this)
        }
        return this.nextChild(0, 1, ee, Qe, le)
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

    function ve(ee, Qe, je, le) {
      let Me = ee.cursor(),
        ae = [];
      if (!Me.firstChild()) return ae;
      if (null != je)
        for (let Re = !1; !Re;)
          if (Re = Me.type.is(je), !Me.nextSibling()) return ae;
      for (;;) {
        if (null != le && Me.type.is(le)) return ae;
        if (Me.type.is(Qe) && ae.push(Me.node), !Me.nextSibling()) return null == le ? ae : []
      }
    }

    function Se(ee, Qe) {
      let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Qe.length - 1;
      for (let le = ee; je >= 0; le = le.parent) {
        if (!le) return !1;
        if (!le.type.isAnonymous) {
          if (Qe[je] && Qe[je] != le.name) return !1;
          je--
        }
      }
      return !0
    }
    class he {
      constructor(ee, Qe, je, le) {
        this.parent = ee, this.buffer = Qe, this.index = je, this.start = le
      }
    }
    class Ge extends pe {
      get name() {
        return this.type.name
      }
      get from() {
        return this.context.start + this.context.buffer.buffer[this.index + 1]
      }
      get to() {
        return this.context.start + this.context.buffer.buffer[this.index + 2]
      }
      constructor(ee, Qe, je) {
        super(), this.context = ee, this._parent = Qe, this.index = je, this.type = ee.buffer.set.types[ee.buffer.buffer[je]]
      }
      child(ee, Qe, je) {
        let {
          buffer: le
        } = this.context, Me = le.findChild(this.index + 4, le.buffer[this.index + 3], ee, Qe - this.context.start, je);
        return Me < 0 ? null : new Ge(this.context, this, Me)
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
      enter(ee, Qe) {
        if ((arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0) & Ae.ExcludeBuffers) return null;
        let {
          buffer: je
        } = this.context, le = je.findChild(this.index + 4, je.buffer[this.index + 3], Qe > 0 ? 1 : -1, ee - this.context.start, Qe);
        return le < 0 ? null : new Ge(this.context, this, le)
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
        } = this.context, Qe = ee.buffer[this.index + 3];
        return Qe < (this._parent ? ee.buffer[this._parent.index + 3] : ee.buffer.length) ? new Ge(this.context, this._parent, Qe) : this.externalSibling(1)
      }
      get prevSibling() {
        let {
          buffer: ee
        } = this.context, Qe = this._parent ? this._parent.index + 4 : 0;
        return this.index == Qe ? this.externalSibling(-1) : new Ge(this.context, this._parent, ee.findChild(Qe, this.index, -1, 0, 4))
      }
      get tree() {
        return null
      }
      toTree() {
        let ee = [],
          Qe = [],
          {
            buffer: je
          } = this.context,
          le = this.index + 4,
          Me = je.buffer[this.index + 3];
        if (Me > le) {
          let ae = je.buffer[this.index + 1];
          ee.push(je.slice(le, Me, ae)), Qe.push(0)
        }
        return new we(this.type, ee, Qe, this.to - this.from)
      }
      toString() {
        return this.context.buffer.childString(this.index)
      }
    }

    function Fe(ee) {
      if (!ee.length) return null;
      let Qe = 0,
        je = ee[0];
      for (let ae = 1; ae < ee.length; ae++) {
        let le = ee[ae];
        (le.from > je.from || le.to < je.to) && (je = le, Qe = ae)
      }
      let le = je instanceof ce && je.index < 0 ? null : je.parent,
        Me = ee.slice();
      return le ? Me[Qe] = le : Me.splice(Qe, 1), new ge(Me, je)
    }
    class ge {
      constructor(ee, Qe) {
        this.heads = ee, this.node = Qe
      }
      get next() {
        return Fe(this.heads)
      }
    }
    class te {
      get name() {
        return this.type.name
      }
      constructor(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (this.buffer = null, this.stack = [], this.index = 0, this.bufferNode = null, this.mode = Qe & ~Ae.EnterBracketed, ee instanceof ce) this.yieldNode(ee);
        else {
          this._tree = ee.context.parent, this.buffer = ee.context;
          for (let Qe = ee._parent; Qe; Qe = Qe._parent) this.stack.unshift(Qe.index);
          this.bufferNode = ee, this.yieldBuf(ee.index)
        }
      }
      yieldNode(ee) {
        return !!ee && (this._tree = ee, this.type = ee.type, this.from = ee.from, this.to = ee.to, !0)
      }
      yieldBuf(ee, Qe) {
        this.index = ee;
        let {
          start: je,
          buffer: le
        } = this.buffer;
        return this.type = Qe || le.set.types[le.buffer[ee]], this.from = je + le.buffer[ee + 1], this.to = je + le.buffer[ee + 2], !0
      }
      yield(ee) {
        return !!ee && (ee instanceof ce ? (this.buffer = null, this.yieldNode(ee)) : (this.buffer = ee.context, this.yieldBuf(ee.index, ee.type)))
      }
      toString() {
        return this.buffer ? this.buffer.buffer.childString(this.index) : this._tree.toString()
      }
      enterChild(ee, Qe, je) {
        if (!this.buffer) return this.yield(this._tree.nextChild(ee < 0 ? this._tree._tree.children.length - 1 : 0, ee, Qe, je, this.mode));
        let {
          buffer: le
        } = this.buffer, Me = le.findChild(this.index + 4, le.buffer[this.index + 3], ee, Qe - this.buffer.start, je);
        return !(Me < 0) && (this.stack.push(this.index), this.yieldBuf(Me))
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
      enter(ee, Qe) {
        let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.mode;
        return this.buffer ? !(je & Ae.ExcludeBuffers) && this.enterChild(1, ee, Qe) : this.yield(this._tree.enter(ee, Qe, je))
      }
      parent() {
        if (!this.buffer) return this.yieldNode(this.mode & Ae.IncludeAnonymous ? this._tree._parent : this._tree.parent);
        if (this.stack.length) return this.yieldBuf(this.stack.pop());
        let ee = this.mode & Ae.IncludeAnonymous ? this.buffer.parent : this.buffer.parent.nextSignificantParent();
        return this.buffer = null, this.yieldNode(ee)
      }
      sibling(ee) {
        if (!this.buffer) return !!this._tree._parent && this.yield(this._tree.index < 0 ? null : this._tree._parent.nextChild(this._tree.index + ee, ee, 0, 4, this.mode));
        let {
          buffer: Qe
        } = this.buffer, je = this.stack.length - 1;
        if (ee < 0) {
          let ee = je < 0 ? 0 : this.stack[je] + 4;
          if (this.index != ee) return this.yieldBuf(Qe.findChild(ee, this.index, -1, 0, 4))
        } else {
          let ee = Qe.buffer[this.index + 3];
          if (ee < (je < 0 ? Qe.buffer.length : Qe.buffer[this.stack[je] + 3])) return this.yieldBuf(ee)
        }
        return je < 0 && this.yield(this.buffer.parent.nextChild(this.buffer.index + ee, ee, 0, 4, this.mode))
      }
      nextSibling() {
        return this.sibling(1)
      }
      prevSibling() {
        return this.sibling(-1)
      }
      atLastNode(ee) {
        let Qe, je, {
          buffer: le
        } = this;
        if (le) {
          if (ee > 0) {
            if (this.index < le.buffer.buffer.length) return !1
          } else
            for (let ee = 0; ee < this.index; ee++)
              if (le.buffer.buffer[ee + 3] < this.index) return !1;
          ({
            index: Qe,
            parent: je
          } = le)
        } else({
          index: Qe,
          _parent: je
        } = this._tree);
        for (; je;
          ({
            index: Qe,
            _parent: je
          } = je))
          if (Qe > -1)
            for (let le = Qe + ee, Me = ee < 0 ? -1 : je._tree.children.length; le != Me; le += ee) {
              let ee = je._tree.children[le];
              if (this.mode & Ae.IncludeAnonymous || ee instanceof Ne || !ee.type.isAnonymous || Be(ee)) return !1
            }
        return !0
      }
      move(ee, Qe) {
        if (Qe && this.enterChild(ee, 0, 4)) return !0;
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
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        for (;
          (this.from == this.to || (Qe < 1 ? this.from >= ee : this.from > ee) || (Qe > -1 ? this.to <= ee : this.to < ee)) && this.parent(););
        for (; this.enterChild(1, ee, Qe););
        return this
      }
      get node() {
        if (!this.buffer) return this._tree;
        let ee = this.bufferNode,
          Qe = null,
          je = 0;
        if (ee && ee.context == this.buffer) ee: for (let le = this.index, Me = this.stack.length; Me >= 0;) {
          for (let ae = ee; ae; ae = ae._parent)
            if (ae.index == le) {
              if (le == this.index) return ae;
              Qe = ae, je = Me + 1;
              break ee
            } le = this.stack[--Me]
        }
        for (let le = je; le < this.stack.length; le++) Qe = new Ge(this.buffer, Qe, this.stack[le]);
        return this.bufferNode = new Ge(this.buffer, Qe, this.index)
      }
      get tree() {
        return this.buffer ? null : this._tree._tree
      }
      iterate(ee, Qe) {
        for (let je = 0;;) {
          let le = !1;
          if (this.type.isAnonymous || !1 !== ee(this)) {
            if (this.firstChild()) {
              je++;
              continue
            }
            this.type.isAnonymous || (le = !0)
          }
          for (;;) {
            if (le && Qe && Qe(this), le = this.type.isAnonymous, !je) return;
            if (this.nextSibling()) break;
            this.parent(), je--, le = !0
          }
        }
      }
      matchContext(ee) {
        if (!this.buffer) return Se(this.node.parent, ee);
        let {
          buffer: Qe
        } = this.buffer, {
          types: je
        } = Qe.set;
        for (let le = ee.length - 1, Me = this.stack.length - 1; le >= 0; Me--) {
          if (Me < 0) return Se(this._tree, ee, le);
          let ae = je[Qe.buffer[this.stack[Me]]];
          if (!ae.isAnonymous) {
            if (ee[le] && ee[le] != ae.name) return !1;
            le--
          }
        }
        return !0
      }
    }

    function Be(ee) {
      return ee.children.some((ee => ee instanceof Ne || !ee.type.isAnonymous || Be(ee)))
    }
    const ze = new WeakMap;

    function Le(ee, Qe) {
      if (!ee.isAnonymous || Qe instanceof Ne || Qe.type != ee) return 1;
      let je = ze.get(Qe);
      if (null == je) {
        je = 1;
        for (let le of Qe.children) {
          if (le.type != ee || !(le instanceof we)) {
            je = 1;
            break
          }
          je += Le(ee, le)
        }
        ze.set(Qe, je)
      }
      return je
    }

    function Te(ee, Qe, je, le, Me, ae, Re, ne, Ye) {
      let re = 0;
      for (let Ae = le; Ae < Me; Ae++) re += Le(ee, Qe[Ae]);
      let oe = Math.ceil(1.5 * re / 8),
        Ke = [],
        ie = [];
      return function Qe(je, le, Me, Re, ne) {
        for (let re = Me; re < Re;) {
          let Me = re,
            Ae = le[re],
            we = Le(ee, je[re]);
          for (re++; re < Re; re++) {
            let Qe = Le(ee, je[re]);
            if (we + Qe >= oe) break;
            we += Qe
          }
          if (re == Me + 1) {
            if (we > oe) {
              let ee = je[Me];
              Qe(ee.children, ee.positions, 0, ee.children.length, le[Me] + ne);
              continue
            }
            Ke.push(je[Me])
          } else {
            let Qe = le[re - 1] + je[re - 1].length - Ae;
            Ke.push(Te(ee, je, le, Me, re, Ae, Qe, null, Ye))
          }
          ie.push(Ae + ne - ae)
        }
      }(Qe, je, le, Me, 0), (ne || Ye)(Ke, ie, Re)
    }
    class Ue {
      constructor() {
        this.map = new WeakMap
      }
      setBuffer(ee, Qe, je) {
        let le = this.map.get(ee);
        le || this.map.set(ee, le = new Map), le.set(Qe, je)
      }
      getBuffer(ee, Qe) {
        let je = this.map.get(ee);
        return je && je.get(Qe)
      }
      set(ee, Qe) {
        ee instanceof Ge ? this.setBuffer(ee.context.buffer, ee.index, Qe) : ee instanceof ce && this.map.set(ee.tree, Qe)
      }
      get(ee) {
        return ee instanceof Ge ? this.getBuffer(ee.context.buffer, ee.index) : ee instanceof ce ? this.map.get(ee.tree) : void 0
      }
      cursorSet(ee, Qe) {
        ee.buffer ? this.setBuffer(ee.buffer.buffer, ee.index, Qe) : this.map.set(ee.tree, Qe)
      }
      cursorGet(ee) {
        return ee.buffer ? this.getBuffer(ee.buffer.buffer, ee.index) : this.map.get(ee.tree)
      }
    }
    class qe {
      constructor(ee, Qe, je, le) {
        let Me = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          ae = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        this.from = ee, this.to = Qe, this.tree = je, this.offset = le, this.open = (Me ? 1 : 0) | (ae ? 2 : 0)
      }
      get openStart() {
        return (1 & this.open) > 0
      }
      get openEnd() {
        return (2 & this.open) > 0
      }
      static addTree(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
          je = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          le = [new qe(0, ee.length, ee, 0, !1, je)];
        for (let Me of Qe) Me.to > ee.length && le.push(Me);
        return le
      }
      static applyChanges(ee, Qe) {
        let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 128;
        if (!Qe.length) return ee;
        let le = [],
          Me = 1,
          ae = ee.length ? ee[0] : null;
        for (let Re = 0, ne = 0, Ye = 0;; Re++) {
          let re = Re < Qe.length ? Qe[Re] : null,
            oe = re ? re.fromA : 1e9;
          if (oe - ne >= je)
            for (; ae && ae.from < oe;) {
              let Qe = ae;
              if (ne >= Qe.from || oe <= Qe.to || Ye) {
                let ee = Math.max(Qe.from, ne) - Ye,
                  je = Math.min(Qe.to, oe) - Ye;
                Qe = ee >= je ? null : new qe(ee, je, Qe.tree, Qe.offset + Ye, Re > 0, !!re)
              }
              if (Qe && le.push(Qe), ae.to > oe) break;
              ae = Me < ee.length ? ee[Me++] : null
            }
          if (!re) break;
          ne = re.toA, Ye = re.toA - re.toB
        }
        return le
      }
    }
    class Je {
      startParse(ee, Qe, je) {
        return "string" == typeof ee && (ee = new We(ee)), je = je ? je.length ? je.map((ee => new ae(ee.from, ee.to))) : [new ae(0, 0)] : [new ae(0, ee.length)], this.createParse(ee, Qe || [], je)
      }
      parse(ee, Qe, je) {
        let le = this.startParse(ee, Qe, je);
        for (;;) {
          let ee = le.advance();
          if (ee) return ee
        }
      }
    }
    class We {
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
      read(ee, Qe) {
        return this.string.slice(ee, Qe)
      }
    }
    new Re({
      perNode: !0
    })
  },
  56991: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => ie,
      g: () => Ye,
      j: () => Ke,
      k: () => ze
    });
    var le = je(56982);
    let Me = 0;
    class ae {
      constructor(ee, Qe, je, le) {
        this.name = ee, this.set = Qe, this.base = je, this.modified = le, this.id = Me++
      }
      toString() {
        let {
          name: ee
        } = this;
        for (let Qe of this.modified) Qe.name && (ee = `${Qe.name}(${ee})`);
        return ee
      }
      static define(ee, Qe) {
        let je = "string" == typeof ee ? ee : "?";
        if (ee instanceof ae && (Qe = ee), null === Qe || void 0 === Qe ? void 0 : Qe.base) throw new Error("Can not derive from a modified tag");
        let le = new ae(je, [], null, []);
        if (le.set.push(le), Qe)
          for (let Me of Qe.set) le.set.push(Me);
        return le
      }
      static defineModifier(ee) {
        let Qe = new ne(ee);
        return ee => ee.modified.indexOf(Qe) > -1 ? ee : ne.get(ee.base || ee, ee.modified.concat(Qe).sort(((ee, Qe) => ee.id - Qe.id)))
      }
    }
    let Re = 0;
    class ne {
      constructor(ee) {
        this.name = ee, this.instances = [], this.id = Re++
      }
      static get(ee, Qe) {
        if (!Qe.length) return ee;
        let je = Qe[0].instances.find((je => {
          return je.base == ee && (le = Qe, Me = je.modified, le.length == Me.length && le.every(((ee, Qe) => ee == Me[Qe])));
          var le, Me
        }));
        if (je) return je;
        let le = [],
          Me = new ae(ee.name, le, ee, Qe);
        for (let ae of Qe) ae.instances.push(Me);
        let Re = function(ee) {
          let Qe = [
            []
          ];
          for (let je = 0; je < ee.length; je++)
            for (let le = 0, Me = Qe.length; le < Me; le++) Qe.push(Qe[le].concat(ee[je]));
          return Qe.sort(((ee, Qe) => Qe.length - ee.length))
        }(Qe);
        for (let ae of ee.set)
          if (!ae.modified.length)
            for (let ee of Re) le.push(ne.get(ae, ee));
        return Me
      }
    }

    function Ye(ee) {
      let Qe = Object.create(null);
      for (let je in ee) {
        let le = ee[je];
        Array.isArray(le) || (le = [le]);
        for (let ee of je.split(" "))
          if (ee) {
            let je = [],
              Me = 2,
              ae = ee;
            for (let Qe = 0;;) {
              if ("..." == ae && Qe > 0 && Qe + 3 == ee.length) {
                Me = 1;
                break
              }
              let le = /^"(?:[^"\\]|\\.)*?"|[^\/!]+/.exec(ae);
              if (!le) throw new RangeError("Invalid path: " + ee);
              if (je.push("*" == le[0] ? "" : '"' == le[0][0] ? JSON.parse(le[0]) : le[0]), Qe += le[0].length, Qe == ee.length) break;
              let Re = ee[Qe++];
              if (Qe == ee.length && "!" == Re) {
                Me = 0;
                break
              }
              if ("/" != Re) throw new RangeError("Invalid path: " + ee);
              ae = ee.slice(Qe)
            }
            let Re = je.length - 1,
              ne = je[Re];
            if (!ne) throw new RangeError("Invalid path: " + ee);
            let Ye = new oe(le, Me, Re > 0 ? je.slice(0, Re) : null);
            Qe[ne] = Ye.sort(Qe[ne])
          }
      }
      return re.add(Qe)
    }
    const re = new le.k({
      combine(ee, Qe) {
        let je, le, Me;
        for (; ee || Qe;) {
          if (!ee || Qe && ee.depth >= Qe.depth ? (Me = Qe, Qe = Qe.next) : (Me = ee, ee = ee.next), je && je.mode == Me.mode && !Me.context && !je.context) continue;
          let ae = new oe(Me.tags, Me.mode, Me.context);
          je ? je.next = ae : le = ae, je = ae
        }
        return le
      }
    });
    class oe {
      constructor(ee, Qe, je, le) {
        this.tags = ee, this.mode = Qe, this.context = je, this.next = le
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

    function Ke(ee, Qe) {
      let je = Object.create(null);
      for (let ae of ee)
        if (Array.isArray(ae.tag))
          for (let ee of ae.tag) je[ee.id] = ae.class;
        else je[ae.tag.id] = ae.class;
      let {
        scope: le,
        all: Me = null
      } = Qe || {};
      return {
        style: ee => {
          let Qe = Me;
          for (let le of ee)
            for (let ee of le.set) {
              let le = je[ee.id];
              if (le) {
                Qe = Qe ? Qe + " " + le : le;
                break
              }
            }
          return Qe
        },
        scope: le
      }
    }

    function ie(ee, Qe, je) {
      let le = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        Me = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : ee.length,
        ae = new Ae(le, Array.isArray(Qe) ? Qe : [Qe], je);
      ae.highlightRange(ee.cursor(), le, Me, "", ae.highlighters), ae.flush(Me)
    }
    oe.empty = new oe([], 2, null);
    class Ae {
      constructor(ee, Qe, je) {
        this.at = ee, this.highlighters = Qe, this.span = je, this.class = ""
      }
      startSpan(ee, Qe) {
        Qe != this.class && (this.flush(ee), ee > this.at && (this.at = ee), this.class = Qe)
      }
      flush(ee) {
        ee > this.at && this.class && this.span(this.at, ee, this.class)
      }
      highlightRange(ee, Qe, je, Me, ae) {
        let {
          type: Re,
          from: ne,
          to: Ye
        } = ee;
        if (ne >= je || Ye <= Qe) return;
        Re.isTop && (ae = this.highlighters.filter((ee => !ee.scope || ee.scope(Re))));
        let Ke = Me,
          ie = function(ee) {
            let Qe = ee.type.prop(re);
            for (; Qe && Qe.context && !ee.matchContext(Qe.context);) Qe = Qe.next;
            return Qe || null
          }(ee) || oe.empty,
          Ae = function(ee, Qe) {
            let je = null;
            for (let le of ee) {
              let ee = le.style(Qe);
              ee && (je = je ? je + " " + ee : ee)
            }
            return je
          }(ae, ie.tags);
        if (Ae && (Ke && (Ke += " "), Ke += Ae, 1 == ie.mode && (Me += (Me ? " " : "") + Ae)), this.startSpan(Math.max(Qe, ne), Ke), ie.opaque) return;
        let we = ee.tree && ee.tree.prop(le.k.mounted);
        if (we && we.overlay) {
          let le = ee.node.enter(we.overlay[0].from + ne, 1),
            Re = this.highlighters.filter((ee => !ee.scope || ee.scope(we.tree.type))),
            re = ee.firstChild();
          for (let oe = 0, ie = ne;; oe++) {
            let Ae = oe < we.overlay.length ? we.overlay[oe] : null,
              fe = Ae ? Ae.from + ne : Ye,
              Ne = Math.max(Qe, ie),
              Pe = Math.min(je, fe);
            if (Ne < Pe && re)
              for (; ee.from < Pe && (this.highlightRange(ee, Ne, Pe, Me, ae), this.startSpan(Math.min(Pe, ee.to), Ke), !(ee.to >= fe) && ee.nextSibling()););
            if (!Ae || fe > je) break;
            ie = Ae.to + ne, ie > Qe && (this.highlightRange(le.cursor(), Math.max(Qe, Ae.from + ne), Math.min(je, ie), "", Re), this.startSpan(Math.min(je, ie), Ke))
          }
          re && ee.parent()
        } else if (ee.firstChild()) {
          we && (Me = "");
          do {
            if (!(ee.to <= Qe)) {
              if (ee.from >= je) break;
              this.highlightRange(ee, Qe, je, Me, ae), this.startSpan(Math.min(je, ee.to), Ke)
            }
          } while (ee.nextSibling());
          ee.parent()
        }
      }
    }
    const we = ae.define,
      fe = we(),
      Ne = we(),
      Pe = we(Ne),
      me = we(Ne),
      pe = we(),
      ce = we(pe),
      ve = we(pe),
      Se = we(),
      he = we(Se),
      Ge = we(),
      Fe = we(),
      ge = we(),
      te = we(ge),
      Be = we(),
      ze = {
        comment: fe,
        lineComment: we(fe),
        blockComment: we(fe),
        docComment: we(fe),
        name: Ne,
        variableName: we(Ne),
        typeName: Pe,
        tagName: we(Pe),
        propertyName: me,
        attributeName: we(me),
        className: we(Ne),
        labelName: we(Ne),
        namespace: we(Ne),
        macroName: we(Ne),
        literal: pe,
        string: ce,
        docString: we(ce),
        character: we(ce),
        attributeValue: we(ce),
        number: ve,
        integer: we(ve),
        float: we(ve),
        bool: we(pe),
        regexp: we(pe),
        escape: we(pe),
        color: we(pe),
        url: we(pe),
        keyword: Ge,
        self: we(Ge),
        null: we(Ge),
        atom: we(Ge),
        unit: we(Ge),
        modifier: we(Ge),
        operatorKeyword: we(Ge),
        controlKeyword: we(Ge),
        definitionKeyword: we(Ge),
        moduleKeyword: we(Ge),
        operator: Fe,
        derefOperator: we(Fe),
        arithmeticOperator: we(Fe),
        logicOperator: we(Fe),
        bitwiseOperator: we(Fe),
        compareOperator: we(Fe),
        updateOperator: we(Fe),
        definitionOperator: we(Fe),
        typeOperator: we(Fe),
        controlOperator: we(Fe),
        punctuation: ge,
        separator: we(ge),
        bracket: te,
        angleBracket: we(te),
        squareBracket: we(te),
        paren: we(te),
        brace: we(te),
        content: Se,
        heading: he,
        heading1: we(he),
        heading2: we(he),
        heading3: we(he),
        heading4: we(he),
        heading5: we(he),
        heading6: we(he),
        contentSeparator: we(Se),
        list: we(Se),
        quote: we(Se),
        emphasis: we(Se),
        strong: we(Se),
        link: we(Se),
        monospace: we(Se),
        strikethrough: we(Se),
        inserted: we(),
        deleted: we(),
        changed: we(),
        invalid: we(),
        meta: Be,
        documentMeta: we(Be),
        annotation: we(Be),
        processingInstruction: we(Be),
        definition: ae.defineModifier("definition"),
        constant: ae.defineModifier("constant"),
        function: ae.defineModifier("function"),
        standard: ae.defineModifier("standard"),
        local: ae.defineModifier("local"),
        special: ae.defineModifier("special")
      };
    for (let Le in ze) {
      let ee = ze[Le];
      ee instanceof ae && (ee.name = Le)
    }
    Ke([{
      tag: ze.link,
      class: "tok-link"
    }, {
      tag: ze.heading,
      class: "tok-heading"
    }, {
      tag: ze.emphasis,
      class: "tok-emphasis"
    }, {
      tag: ze.strong,
      class: "tok-strong"
    }, {
      tag: ze.keyword,
      class: "tok-keyword"
    }, {
      tag: ze.atom,
      class: "tok-atom"
    }, {
      tag: ze.bool,
      class: "tok-bool"
    }, {
      tag: ze.url,
      class: "tok-url"
    }, {
      tag: ze.labelName,
      class: "tok-labelName"
    }, {
      tag: ze.inserted,
      class: "tok-inserted"
    }, {
      tag: ze.deleted,
      class: "tok-deleted"
    }, {
      tag: ze.literal,
      class: "tok-literal"
    }, {
      tag: ze.string,
      class: "tok-string"
    }, {
      tag: ze.number,
      class: "tok-number"
    }, {
      tag: [ze.regexp, ze.escape, ze.special(ze.string)],
      class: "tok-string2"
    }, {
      tag: ze.variableName,
      class: "tok-variableName"
    }, {
      tag: ze.local(ze.variableName),
      class: "tok-variableName tok-local"
    }, {
      tag: ze.definition(ze.variableName),
      class: "tok-variableName tok-definition"
    }, {
      tag: ze.special(ze.variableName),
      class: "tok-variableName2"
    }, {
      tag: ze.definition(ze.propertyName),
      class: "tok-propertyName tok-definition"
    }, {
      tag: ze.typeName,
      class: "tok-typeName"
    }, {
      tag: ze.namespace,
      class: "tok-namespace"
    }, {
      tag: ze.className,
      class: "tok-className"
    }, {
      tag: ze.macroName,
      class: "tok-macroName"
    }, {
      tag: ze.propertyName,
      class: "tok-propertyName"
    }, {
      tag: ze.operator,
      class: "tok-operator"
    }, {
      tag: ze.comment,
      class: "tok-comment"
    }, {
      tag: ze.meta,
      class: "tok-meta"
    }, {
      tag: ze.invalid,
      class: "tok-invalid"
    }, {
      tag: ze.punctuation,
      class: "tok-punctuation"
    }])
  },
  57005: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => ne.m,
      f: () => Re.y,
      j: () => Re.K,
      m: () => Re.L,
      p: () => ne.u,
      q: () => hj,
      u: () => ne.V,
      v: () => ne.nb
    });
    var le = je(1665),
      Me = je(1663),
      ae = je(69),
      Re = je(56957),
      ne = je(56960),
      Ye = je(56977),
      re = je(56982);

    function oe(ee, Qe) {
      return je => {
        let {
          state: le,
          dispatch: Me
        } = je;
        if (le.readOnly) return !1;
        let ae = ee(Qe, le);
        return !!ae && (Me(le.update(ae)), !0)
      }
    }
    const Ke = oe(Pe, 0),
      ie = oe(Ne, 0),
      Ae = oe(((ee, Qe) => Ne(ee, Qe, function(ee) {
        let Qe = [];
        for (let je of ee.selection.tN) {
          let le = ee.doc.lineAt(je.from),
            Me = je.to <= le.to ? le : ee.doc.lineAt(je.to);
          Me.from > le.from && Me.from == je.to && (Me = je.to == le.to + 1 ? le : ee.doc.lineAt(je.to - 1));
          let ae = Qe.length - 1;
          ae >= 0 && Qe[ae].to > le.from ? Qe[ae].to = Me.to : Qe.push({
            from: le.from + /^\s*/.exec(le.text)[0].length,
            to: Me.to
          })
        }
        return Qe
      }(Qe))), 0);

    function we(ee, Qe) {
      let je = ee.languageDataAt("commentTokens", Qe, 1);
      return je.length ? je[0] : {}
    }
    const fe = 50;

    function Ne(ee, Qe) {
      let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Qe.selection.tN,
        le = je.map((ee => we(Qe, ee.from).block));
      if (!le.every((ee => ee))) return null;
      let Me = je.map(((ee, je) => function(ee, Qe, je, le) {
        let Me, ae, {
            open: Re,
            close: ne
          } = Qe,
          Ye = ee.sliceDoc(je - fe, je),
          re = ee.sliceDoc(le, le + fe),
          oe = /\s*$/.exec(Ye)[0].length,
          Ke = /^\s*/.exec(re)[0].length,
          ie = Ye.length - oe;
        if (Ye.slice(ie - Re.length, ie) == Re && re.slice(Ke, Ke + ne.length) == ne) return {
          open: {
            pos: je - oe,
            margin: oe && 1
          },
          close: {
            pos: le + Ke,
            margin: Ke && 1
          }
        };
        le - je <= 2 * fe ? Me = ae = ee.sliceDoc(je, le) : (Me = ee.sliceDoc(je, je + fe), ae = ee.sliceDoc(le - fe, le));
        let Ae = /^\s*/.exec(Me)[0].length,
          we = /\s*$/.exec(ae)[0].length,
          Ne = ae.length - we - ne.length;
        return Me.slice(Ae, Ae + Re.length) == Re && ae.slice(Ne, Ne + ne.length) == ne ? {
          open: {
            pos: je + Ae + Re.length,
            margin: /\s/.test(Me.charAt(Ae + Re.length)) ? 1 : 0
          },
          close: {
            pos: le - we - ne.length,
            margin: /\s/.test(ae.charAt(Ne - 1)) ? 1 : 0
          }
        } : null
      }(Qe, le[je], ee.from, ee.to)));
      if (2 != ee && !Me.every((ee => ee))) return {
        changes: Qe.changes(je.map(((ee, Qe) => Me[Qe] ? [] : [{
          from: ee.from,
          insert: le[Qe].open + " "
        }, {
          from: ee.to,
          insert: " " + le[Qe].close
        }])))
      };
      if (1 != ee && Me.some((ee => ee))) {
        let ee = [];
        for (let Qe, je = 0; je < Me.length; je++)
          if (Qe = Me[je]) {
            let Me = le[je],
              {
                open: ae,
                close: Re
              } = Qe;
            ee.push({
              from: ae.pos - Me.open.length,
              to: ae.pos + ae.margin
            }, {
              from: Re.pos - Re.margin,
              to: Re.pos + Me.close.length
            })
          } return {
          changes: ee
        }
      }
      return null
    }

    function Pe(ee, Qe) {
      let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Qe.selection.tN,
        le = [],
        Me = -1;
      ee: for (let {
          from: ae,
          to: Re
        }
        of je) {
        let ee, je = le.length,
          ne = 1e9;
        for (let Ye = ae; Ye <= Re;) {
          let je = Qe.doc.lineAt(Ye);
          if (void 0 == ee && (ee = we(Qe, je.from).line, !ee)) continue ee;
          if (je.from > Me && (ae == Re || Re > je.from)) {
            Me = je.from;
            let Qe = /^\s*/.exec(je.text)[0].length,
              ae = Qe == je.length,
              Re = je.text.slice(Qe, Qe + ee.length) == ee ? Qe : -1;
            Qe < je.text.length && Qe < ne && (ne = Qe), le.push({
              line: je,
              comment: Re,
              token: ee,
              indent: Qe,
              empty: ae,
              single: !1
            })
          }
          Ye = je.to + 1
        }
        if (ne < 1e9)
          for (let Qe = je; Qe < le.length; Qe++) le[Qe].indent < le[Qe].line.text.length && (le[Qe].indent = ne);
        le.length == je + 1 && (le[je].single = !0)
      }
      if (2 != ee && le.some((ee => ee.comment < 0 && (!ee.empty || ee.single)))) {
        let ee = [];
        for (let {
            line: Qe,
            token: Me,
            indent: ae,
            empty: Re,
            single: ne
          }
          of le) !ne && Re || ee.push({
          from: Qe.from + ae,
          insert: Me + " "
        });
        let je = Qe.changes(ee);
        return {
          changes: je,
          selection: Qe.selection.map(je, 1)
        }
      }
      if (1 != ee && le.some((ee => ee.comment >= 0))) {
        let ee = [];
        for (let {
            line: Qe,
            comment: je,
            token: Me
          }
          of le)
          if (je >= 0) {
            let le = Qe.from + je,
              ae = le + Me.length;
            " " == Qe.text[ae - Qe.from] && ae++, ee.push({
              from: le,
              to: ae
            })
          } return {
          changes: ee
        }
      }
      return null
    }
    const me = Re.e.define(),
      pe = Re.e.define(),
      ce = Re.u.define(),
      ve = Re.u.define({
        combine: ee => (0, Re.X)(ee, {
          minDepth: 100,
          newGroupDelay: 500,
          joinToEvent: (ee, Qe) => Qe
        }, {
          minDepth: Math.max,
          newGroupDelay: Math.min,
          joinToEvent: (ee, Qe) => (je, le) => ee(je, le) || Qe(je, le)
        })
      }),
      Se = Re.L.define({
        create: () => Ie.empty,
        update(ee, Qe) {
          let je = Qe.state.facet(ve),
            le = Qe.annotation(me);
          if (le) {
            let Me = Be.fromTransaction(Qe, le.selection),
              ae = le.side,
              Re = 0 == ae ? ee.undone : ee.done;
            return Re = Me ? ze(Re, Re.length, je.minDepth, Me) : qe(Re, Qe.startState.selection), new Ie(0 == ae ? le.rest : Re, 0 == ae ? Re : le.rest)
          }
          let Me = Qe.annotation(pe);
          if ("full" != Me && "before" != Me || (ee = ee.isolate()), !1 === Qe.annotation(Re.O.addToHistory)) return Qe.changes.empty ? ee : ee.addMapping(Qe.changes.desc);
          let ae = Be.fromTransaction(Qe),
            ne = Qe.annotation(Re.O.time),
            Ye = Qe.annotation(Re.O.userEvent);
          return ae ? ee = ee.addChanges(ae, ne, Ye, je, Qe) : Qe.selection && (ee = ee.addSelection(Qe.startState.selection, ne, Ye, je.newGroupDelay)), "full" != Me && "after" != Me || (ee = ee.isolate()), ee
        },
        toJSON: ee => ({
          done: ee.done.map((ee => ee.toJSON())),
          undone: ee.undone.map((ee => ee.toJSON()))
        }),
        fromJSON: ee => new Ie(ee.done.map(Be.fromJSON), ee.undone.map(Be.fromJSON))
      });

    function he(ee, Qe) {
      return function(je) {
        let {
          state: le,
          dispatch: Me
        } = je;
        if (!Qe && le.readOnly) return !1;
        let ae = le.field(Se, !1);
        if (!ae) return !1;
        let Re = ae.pop(ee, le, Qe);
        return !!Re && (Me(Re), !0)
      }
    }
    const Ge = he(0, !1),
      Fe = he(1, !1),
      ge = he(0, !0),
      te = he(1, !0);
    class Be {
      constructor(ee, Qe, je, le, Me) {
        this.changes = ee, this.effects = Qe, this.mapped = je, this.startSelection = le, this.selectionsAfter = Me
      }
      setSelAfter(ee) {
        return new Be(this.changes, this.effects, this.mapped, this.startSelection, ee)
      }
      toJSON() {
        var ee, Qe, je;
        return {
          changes: null === (ee = this.changes) || void 0 === ee ? void 0 : ee.toJSON(),
          mapped: null === (Qe = this.mapped) || void 0 === Qe ? void 0 : Qe.toJSON(),
          startSelection: null === (je = this.startSelection) || void 0 === je ? void 0 : je.toJSON(),
          selectionsAfter: this.selectionsAfter.map((ee => ee.toJSON()))
        }
      }
      static fromJSON(ee) {
        return new Be(ee.changes && Re.ChangeSet.fromJSON(ee.changes), [], ee.mapped && Re.i.fromJSON(ee.mapped), ee.startSelection && Re.m.fromJSON(ee.startSelection), ee.selectionsAfter.map(Re.m.fromJSON))
      }
      static fromTransaction(ee, Qe) {
        let je = Te;
        for (let le of ee.startState.facet(ce)) {
          let Qe = le(ee);
          Qe.length && (je = je.concat(Qe))
        }
        return !je.length && ee.changes.empty ? null : new Be(ee.changes.invert(ee.startState.doc), je, void 0, Qe || ee.startState.selection, Te)
      }
      static selection(ee) {
        return new Be(void 0, Te, void 0, void 0, ee)
      }
    }

    function ze(ee, Qe, je, le) {
      let Me = Qe + 1 > je + 20 ? Qe - je - 1 : 0,
        ae = ee.slice(Me, Qe);
      return ae.push(le), ae
    }

    function Le(ee, Qe) {
      return ee.length ? Qe.length ? ee.concat(Qe) : ee : Qe
    }
    const Te = [],
      Ue = 200;

    function qe(ee, Qe) {
      if (ee.length) {
        let je = ee[ee.length - 1],
          le = je.selectionsAfter.slice(Math.max(0, je.selectionsAfter.length - Ue));
        return le.length && le[le.length - 1].eq(Qe) ? ee : (le.push(Qe), ze(ee, ee.length - 1, 1e9, je.setSelAfter(le)))
      }
      return [Be.selection([Qe])]
    }

    function Je(ee) {
      let Qe = ee[ee.length - 1],
        je = ee.slice();
      return je[ee.length - 1] = Qe.setSelAfter(Qe.selectionsAfter.slice(0, Qe.selectionsAfter.length - 1)), je
    }

    function We(ee, Qe) {
      if (!ee.length) return ee;
      let je = ee.length,
        le = Te;
      for (; je;) {
        let Me = Ce(ee[je - 1], Qe, le);
        if (Me.changes && !Me.changes.empty || Me.effects.length) {
          let Qe = ee.slice(0, je);
          return Qe[je - 1] = Me, Qe
        }
        Qe = Me.mapped, je--, le = Me.selectionsAfter
      }
      return le.length ? [Be.selection(le)] : Te
    }

    function Ce(ee, Qe, je) {
      let le = Le(ee.selectionsAfter.length ? ee.selectionsAfter.map((ee => ee.map(Qe))) : Te, je);
      if (!ee.changes) return Be.selection(le);
      let Me = ee.changes.map(Qe),
        ae = Qe.mapDesc(ee.changes, !0),
        ne = ee.mapped ? ee.mapped.composeDesc(ae) : ae;
      return new Be(Me, Re.K.mapEffects(ee.effects, Qe), ne, ee.startSelection.map(ae), le)
    }
    const ye = /^(input\.type|delete)($|\.)/;
    class Ie {
      constructor(ee, Qe) {
        let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          le = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : void 0;
        this.done = ee, this.undone = Qe, this.prevTime = je, this.prevUserEvent = le
      }
      isolate() {
        return this.prevTime ? new Ie(this.done, this.undone) : this
      }
      addChanges(ee, Qe, je, le, Me) {
        let ae = this.done,
          ne = ae[ae.length - 1];
        return ae = ne && ne.changes && !ne.changes.empty && ee.changes && (!je || ye.test(je)) && (!ne.selectionsAfter.length && Qe - this.prevTime < le.newGroupDelay && le.joinToEvent(Me, function(ee, Qe) {
          let je = [],
            le = !1;
          return ee.iterChangedRanges(((ee, Qe) => je.push(ee, Qe))), Qe.iterChangedRanges(((ee, Qe, Me, ae) => {
            for (let Re = 0; Re < je.length;) {
              let ee = je[Re++],
                Qe = je[Re++];
              ae >= ee && Me <= Qe && (le = !0)
            }
          })), le
        }(ne.changes, ee.changes)) || "input.type.compose" == je) ? ze(ae, ae.length - 1, le.minDepth, new Be(ee.changes.compose(ne.changes), Le(Re.K.mapEffects(ee.effects, ne.changes), ne.effects), ne.mapped, ne.startSelection, Te)) : ze(ae, ae.length, le.minDepth, ee), new Ie(ae, Te, Qe, je)
      }
      addSelection(ee, Qe, je, le) {
        let Me = this.done.length ? this.done[this.done.length - 1].selectionsAfter : Te;
        return Me.length > 0 && Qe - this.prevTime < le && je == this.prevUserEvent && je && /^select($|\.)/.test(je) && (ae = Me[Me.length - 1], Re = ee, ae.tN.length == Re.tN.length && 0 === ae.tN.filter(((ee, Qe) => ee.empty != Re.tN[Qe].empty)).length) ? this : new Ie(qe(this.done, ee), this.undone, Qe, je);
        var ae, Re
      }
      addMapping(ee) {
        return new Ie(We(this.done, ee), We(this.undone, ee), this.prevTime, this.prevUserEvent)
      }
      pop(ee, Qe, je) {
        let le = 0 == ee ? this.done : this.undone;
        if (0 == le.length) return null;
        let Me = le[le.length - 1],
          ae = Me.selectionsAfter[0] || (Me.startSelection ? Me.startSelection.map(Me.changes.invertedDesc, 1) : Qe.selection);
        if (je && Me.selectionsAfter.length) return Qe.update({
          selection: Me.selectionsAfter[Me.selectionsAfter.length - 1],
          annotations: me.of({
            side: ee,
            rest: Je(le),
            selection: ae
          }),
          userEvent: 0 == ee ? "select.undo" : "select.redo",
          scrollIntoView: !0
        });
        if (Me.changes) {
          let je = 1 == le.length ? Te : le.slice(0, le.length - 1);
          return Me.mapped && (je = We(je, Me.mapped)), Qe.update({
            changes: Me.changes,
            selection: Me.startSelection,
            effects: Me.effects,
            annotations: me.of({
              side: ee,
              rest: je,
              selection: ae
            }),
            filter: !1,
            userEvent: 0 == ee ? "undo" : "redo",
            scrollIntoView: !0
          })
        }
        return null
      }
    }
    Ie.empty = new Ie(Te, Te);
    const He = [{
      key: "Mod-z",
      run: Ge,
      preventDefault: !0
    }, {
      key: "Mod-y",
      mac: "Mod-Shift-z",
      run: Fe,
      preventDefault: !0
    }, {
      linux: "Ctrl-Shift-z",
      run: Fe,
      preventDefault: !0
    }, {
      key: "Mod-u",
      run: ge,
      preventDefault: !0
    }, {
      key: "Alt-u",
      mac: "Mod-Shift-u",
      run: te,
      preventDefault: !0
    }];

    function se(ee, Qe) {
      return Re.m.create(ee.tN.map(Qe), ee.mainIndex)
    }

    function be(ee, Qe) {
      return ee.update({
        selection: Qe,
        scrollIntoView: !0,
        userEvent: "select"
      })
    }

    function de(ee, Qe) {
      let {
        state: je,
        dispatch: le
      } = ee, Me = se(je.selection, Qe);
      return !Me.eq(je.selection, !0) && (le(be(je, Me)), !0)
    }

    function ke(ee, Qe) {
      return Re.m.cursor(Qe ? ee.to : ee.from)
    }

    function Oe(ee, Qe) {
      return de(ee, (je => je.empty ? ee.moveByChar(je, Qe) : ke(je, Qe)))
    }

    function Xe(ee) {
      return ee.textDirectionAt(ee.state.selection.main.head) == ne.i.LTR
    }
    const xe = ee => Oe(ee, !Xe(ee)),
      Ee = ee => Oe(ee, Xe(ee));

    function Ve(ee, Qe) {
      return de(ee, (je => je.empty ? ee.moveByGroup(je, Qe) : ke(je, Qe)))
    }
    "undefined" != typeof Intl && Intl.Segmenter;

    function ue(ee, Qe, je) {
      if (Qe.type.prop(je)) return !0;
      let le = Qe.to - Qe.from;
      return le && (le > 2 || /[^\s,.;:]/.test(ee.sliceDoc(Qe.from, Qe.to))) || Qe.firstChild
    }

    function Ze(ee, Qe, je) {
      let le, Me, ae = (0, Ye.ib)(ee).resolveInner(Qe.head),
        ne = je ? re.k.closedBy : re.k.openedBy;
      for (let Re = Qe.head;;) {
        let Qe = je ? ae.childAfter(Re) : ae.childBefore(Re);
        if (!Qe) break;
        ue(ee, Qe, ne) ? ae = Qe : Re = je ? Qe.to : Qe.from
      }
      return Me = ae.type.prop(ne) && (le = je ? (0, Ye.W)(ee, ae.from, 1) : (0, Ye.W)(ee, ae.to, -1)) && le.matched ? je ? le.end.to : le.end.from : je ? ae.to : ae.from, Re.m.cursor(Me, je ? -1 : 1)
    }

    function De(ee, Qe) {
      return de(ee, (je => {
        if (!je.empty) return ke(je, Qe);
        let le = ee.moveVertically(je, Qe);
        return le.head != je.head ? le : ee.moveToLineBoundary(je, Qe)
      }))
    }
    const eQ = ee => De(ee, !1),
      QQ = ee => De(ee, !0);

    function jQ(ee) {
      let Qe, je = ee.scrollDOM.clientHeight < ee.scrollDOM.scrollHeight - 2,
        le = 0,
        Me = 0;
      if (je) {
        for (let Qe of ee.state.facet(ne.m.scrollMargins)) {
          let je = Qe(ee);
          (null === je || void 0 === je ? void 0 : je.top) && (le = Math.max(null === je || void 0 === je ? void 0 : je.top, le)), (null === je || void 0 === je ? void 0 : je.bottom) && (Me = Math.max(null === je || void 0 === je ? void 0 : je.bottom, Me))
        }
        Qe = ee.scrollDOM.clientHeight - le - Me
      } else Qe = (ee.dom.ownerDocument.defaultView || window).innerHeight;
      return {
        marginTop: le,
        marginBottom: Me,
        selfScroll: je,
        height: Math.max(ee.defaultLineHeight, Qe - 5)
      }
    }

    function lQ(ee, Qe) {
      let je, le = jQ(ee),
        {
          state: Me
        } = ee,
        ae = se(Me.selection, (je => je.empty ? ee.moveVertically(je, Qe, le.height) : ke(je, Qe)));
      if (ae.eq(Me.selection)) return !1;
      if (le.selfScroll) {
        let Qe = ee.coordsAtPos(Me.selection.main.head),
          Re = ee.scrollDOM.getBoundingClientRect(),
          Ye = Re.top + le.marginTop,
          re = Re.bottom - le.marginBottom;
        Qe && Qe.top > Ye && Qe.bottom < re && (je = ne.m.scrollIntoView(ae.main.head, {
          y: "start",
          yMargin: Qe.top - Ye
        }))
      }
      return ee.dispatch(be(Me, ae), {
        effects: je
      }), !0
    }
    const MQ = ee => lQ(ee, !1),
      aQ = ee => lQ(ee, !0);

    function RQ(ee, Qe, je) {
      let le = ee.lineBlockAt(Qe.head),
        Me = ee.moveToLineBoundary(Qe, je);
      if (Me.head == Qe.head && Me.head != (je ? le.to : le.from) && (Me = ee.moveToLineBoundary(Qe, je, !1)), !je && Me.head == le.from && le.length) {
        let je = /^\s*/.exec(ee.state.sliceDoc(le.from, Math.min(le.from + 100, le.to)))[0].length;
        je && Qe.head != le.from + je && (Me = Re.m.cursor(le.from + je))
      }
      return Me
    }

    function nQ(ee, Qe, je) {
      let le = !1,
        Me = se(ee.selection, (Qe => {
          let Me = (0, Ye.W)(ee, Qe.head, -1) || (0, Ye.W)(ee, Qe.head, 1) || Qe.head > 0 && (0, Ye.W)(ee, Qe.head - 1, 1) || Qe.head < ee.doc.length && (0, Ye.W)(ee, Qe.head + 1, -1);
          if (!Me || !Me.end) return Qe;
          le = !0;
          let ae = Me.start.from == Qe.head ? Me.end.to : Me.end.from;
          return je ? Re.m.range(Qe.anchor, ae) : Re.m.cursor(ae)
        }));
      return !!le && (Qe(be(ee, Me)), !0)
    }

    function YQ(ee, Qe) {
      let je = se(ee.state.selection, (ee => {
        let je = Qe(ee);
        return Re.m.range(ee.anchor, je.head, je.goalColumn, je.bidiLevel || void 0, je.assoc)
      }));
      return !je.eq(ee.state.selection) && (ee.dispatch(be(ee.state, je)), !0)
    }

    function rQ(ee, Qe) {
      return YQ(ee, (je => ee.moveByChar(je, Qe)))
    }
    const oQ = ee => rQ(ee, !Xe(ee)),
      KQ = ee => rQ(ee, Xe(ee));

    function iQ(ee, Qe) {
      return YQ(ee, (je => ee.moveByGroup(je, Qe)))
    }

    function AQ(ee, Qe) {
      return YQ(ee, (je => ee.moveVertically(je, Qe)))
    }
    const wQ = ee => AQ(ee, !1),
      fQ = ee => AQ(ee, !0);

    function NQ(ee, Qe) {
      return YQ(ee, (je => ee.moveVertically(je, Qe, jQ(ee).height)))
    }
    const PQ = ee => NQ(ee, !1),
      mQ = ee => NQ(ee, !0),
      pQ = ee => {
        let {
          state: Qe,
          dispatch: je
        } = ee;
        return je(be(Qe, {
          anchor: 0
        })), !0
      },
      cQ = ee => {
        let {
          state: Qe,
          dispatch: je
        } = ee;
        return je(be(Qe, {
          anchor: Qe.doc.length
        })), !0
      },
      vQ = ee => {
        let {
          state: Qe,
          dispatch: je
        } = ee;
        return je(be(Qe, {
          anchor: Qe.selection.main.anchor,
          head: 0
        })), !0
      },
      SQ = ee => {
        let {
          state: Qe,
          dispatch: je
        } = ee;
        return je(be(Qe, {
          anchor: Qe.selection.main.anchor,
          head: Qe.doc.length
        })), !0
      };

    function hQ(ee, Qe) {
      let {
        state: je
      } = ee, le = je.selection, Me = je.selection.tN.slice();
      for (let ae of je.selection.tN) {
        let le = je.doc.lineAt(ae.head);
        if (Qe ? le.to < ee.state.doc.length : le.from > 0)
          for (let je = ae;;) {
            let ae = ee.moveVertically(je, Qe);
            if (ae.head < le.from || ae.head > le.to) {
              Me.some((ee => ee.head == ae.head)) || Me.push(ae);
              break
            }
            if (ae.head == je.head) break;
            je = ae
          }
      }
      return Me.length != le.tN.length && (ee.dispatch(be(je, Re.m.create(Me, Me.length - 1))), !0)
    }

    function GQ(ee, Qe) {
      if (ee.state.readOnly) return !1;
      let je = "delete.selection",
        {
          state: le
        } = ee,
        Me = le.changeByRange((le => {
          let {
            from: Me,
            to: ae
          } = le;
          if (Me == ae) {
            let Re = Qe(le);
            Re < Me ? (je = "delete.backward", Re = FQ(ee, Re, !1)) : Re > Me && (je = "delete.forward", Re = FQ(ee, Re, !0)), Me = Math.min(Me, Re), ae = Math.max(ae, Re)
          } else Me = FQ(ee, Me, !1), ae = FQ(ee, ae, !0);
          return Me == ae ? {
            range: le
          } : {
            changes: {
              from: Me,
              to: ae
            },
            range: Re.m.cursor(Me, Me < le.head ? -1 : 1)
          }
        }));
      return !Me.changes.empty && (ee.dispatch(le.update(Me, {
        scrollIntoView: !0,
        userEvent: je,
        effects: "delete.selection" == je ? ne.m.announce.of(le.phrase("Selection deleted")) : void 0
      })), !0)
    }

    function FQ(ee, Qe, je) {
      if (ee instanceof ne.m)
        for (let le of ee.state.facet(ne.m.atomicRanges).map((Qe => Qe(ee)))) le.between(Qe, Qe, ((ee, le) => {
          ee < Qe && le > Qe && (Qe = je ? le : ee)
        }));
      return Qe
    }
    const gQ = (ee, Qe, je) => GQ(ee, (le => {
        let Me, ae, ne = le.from,
          {
            state: re
          } = ee,
          oe = re.doc.lineAt(ne);
        if (je && !Qe && ne > oe.from && ne < oe.from + 200 && !/[^ \t]/.test(Me = oe.text.slice(0, ne - oe.from))) {
          if ("\t" == Me[Me.length - 1]) return ne - 1;
          let ee = (0, Re.Z)(Me, re.tabSize) % (0, Ye.L)(re) || (0, Ye.L)(re);
          for (let Qe = 0; Qe < ee && " " == Me[Me.length - 1 - Qe]; Qe++) ne--;
          ae = ne
        } else ae = (0, Re._)(oe.text, ne - oe.from, Qe, Qe) + oe.from, ae == ne && oe.number != (Qe ? re.doc.lines : 1) ? ae += Qe ? 1 : -1 : !Qe && /[\ufe00-\ufe0f]/.test(oe.text.slice(ae - oe.from, ne - oe.from)) && (ae = (0, Re._)(oe.text, ae - oe.from, !1, !1) + oe.from);
        return ae
      })),
      tQ = ee => gQ(ee, !1, !0),
      BQ = ee => gQ(ee, !0, !1),
      zQ = (ee, Qe) => GQ(ee, (je => {
        let le = je.head,
          {
            state: Me
          } = ee,
          ae = Me.doc.lineAt(le),
          ne = Me.charCategorizer(le);
        for (let ee = null;;) {
          if (le == (Qe ? ae.to : ae.from)) {
            le == je.head && ae.number != (Qe ? Me.doc.lines : 1) && (le += Qe ? 1 : -1);
            break
          }
          let Ye = (0, Re._)(ae.text, le - ae.from, Qe) + ae.from,
            re = ae.text.slice(Math.min(le, Ye) - ae.from, Math.max(le, Ye) - ae.from),
            oe = ne(re);
          if (null != ee && oe != ee) break;
          " " == re && le == je.head || (ee = oe), le = Ye
        }
        return le
      })),
      LQ = ee => zQ(ee, !1);

    function TQ(ee) {
      let Qe = [],
        je = -1;
      for (let le of ee.selection.tN) {
        let Me = ee.doc.lineAt(le.from),
          ae = ee.doc.lineAt(le.to);
        if (le.empty || le.to != ae.from || (ae = ee.doc.lineAt(le.to - 1)), je >= Me.number) {
          let ee = Qe[Qe.length - 1];
          ee.to = ae.to, ee.tN.push(le)
        } else Qe.push({
          from: Me.from,
          to: ae.to,
          tN: [le]
        });
        je = ae.number + 1
      }
      return Qe
    }

    function UQ(ee, Qe, je) {
      if (ee.readOnly) return !1;
      let le = [],
        Me = [];
      for (let ae of TQ(ee)) {
        if (je ? ae.to == ee.doc.length : 0 == ae.from) continue;
        let Qe = ee.doc.lineAt(je ? ae.to + 1 : ae.from - 1),
          ne = Qe.length + 1;
        if (je) {
          le.push({
            from: ae.to,
            to: Qe.to
          }, {
            from: ae.from,
            insert: Qe.text + ee.lineBreak
          });
          for (let Qe of ae.tN) Me.push(Re.m.range(Math.min(ee.doc.length, Qe.anchor + ne), Math.min(ee.doc.length, Qe.head + ne)))
        } else {
          le.push({
            from: Qe.from,
            to: ae.from
          }, {
            from: ae.to,
            insert: ee.lineBreak + Qe.text
          });
          for (let ee of ae.tN) Me.push(Re.m.range(ee.anchor - ne, ee.head - ne))
        }
      }
      return !!le.length && (Qe(ee.update({
        changes: le,
        scrollIntoView: !0,
        selection: Re.m.create(Me, ee.selection.mainIndex),
        userEvent: "move.line"
      })), !0)
    }

    function qQ(ee, Qe, je) {
      if (ee.readOnly) return !1;
      let le = [];
      for (let ae of TQ(ee)) je ? le.push({
        from: ae.from,
        insert: ee.doc.slice(ae.from, ae.to) + ee.lineBreak
      }) : le.push({
        from: ae.to,
        insert: ee.lineBreak + ee.doc.slice(ae.from, ae.to)
      });
      let Me = ee.changes(le);
      return Qe(ee.update({
        changes: Me,
        selection: ee.selection.map(Me, je ? 1 : -1),
        scrollIntoView: !0,
        userEvent: "input.copyline"
      })), !0
    }
    const JQ = WQ(!1);

    function WQ(ee) {
      return Qe => {
        let {
          state: je,
          dispatch: le
        } = Qe;
        if (je.readOnly) return !1;
        let Me = je.changeByRange((Qe => {
          let {
            from: le,
            to: Me
          } = Qe, ae = je.doc.lineAt(le), ne = !ee && le == Me && function(ee, Qe) {
            if (/\(\)|\[\]|\{\}/.test(ee.sliceDoc(Qe - 1, Qe + 1))) return {
              from: Qe,
              to: Qe
            };
            let je, le = (0, Ye.ib)(ee).resolveInner(Qe),
              Me = le.childBefore(Qe),
              ae = le.childAfter(Qe);
            return Me && ae && Me.to <= Qe && ae.from >= Qe && (je = Me.type.prop(re.k.closedBy)) && je.indexOf(ae.name) > -1 && ee.doc.lineAt(Me.to).from == ee.doc.lineAt(ae.from).from && !/\S/.test(ee.sliceDoc(Me.to, ae.from)) ? {
              from: Me.to,
              to: ae.from
            } : null
          }(je, le);
          ee && (le = Me = (Me <= ae.to ? ae : je.doc.lineAt(Me)).to);
          let oe = new Ye.g(je, {
              simulateBreak: le,
              simulateDoubleBreak: !!ne
            }),
            Ke = (0, Ye.O)(oe, le);
          for (null == Ke && (Ke = (0, Re.Z)(/^\s*/.exec(je.doc.lineAt(le).text)[0], je.tabSize)); Me < ae.to && /\s/.test(ae.text[Me - ae.from]);) Me++;
          ne ? ({
            from: le,
            to: Me
          } = ne) : le > ae.from && le < ae.from + 100 && !/\S/.test(ae.text.slice(0, le)) && (le = ae.from);
          let ie = ["", (0, Ye.S)(je, Ke)];
          return ne && ie.push((0, Ye.S)(je, oe.lineIndent(ae.from, -1))), {
            changes: {
              from: le,
              to: Me,
              insert: Re.M.of(ie)
            },
            range: Re.m.cursor(le + 1 + ie[1].length)
          }
        }));
        return le(je.update(Me, {
          scrollIntoView: !0,
          userEvent: "input"
        })), !0
      }
    }

    function CQ(ee, Qe) {
      let je = -1;
      return ee.changeByRange((le => {
        let Me = [];
        for (let Re = le.from; Re <= le.to;) {
          let ae = ee.doc.lineAt(Re);
          ae.number > je && (le.empty || le.to > ae.from) && (Qe(ae, Me, le), je = ae.number), Re = ae.to + 1
        }
        let ae = ee.changes(Me);
        return {
          changes: Me,
          range: Re.m.range(ae.mapPos(le.anchor, 1), ae.mapPos(le.head, 1))
        }
      }))
    }
    const yQ = ee => {
        let {
          state: Qe,
          dispatch: je
        } = ee;
        return !Qe.readOnly && (je(Qe.update(CQ(Qe, ((ee, je) => {
          je.push({
            from: ee.from,
            insert: Qe.facet(Ye.T)
          })
        })), {
          userEvent: "input.indent"
        })), !0)
      },
      IQ = ee => {
        let {
          state: Qe,
          dispatch: je
        } = ee;
        return !Qe.readOnly && (je(Qe.update(CQ(Qe, ((ee, je) => {
          let le = /^\s*/.exec(ee.text)[0];
          if (!le) return;
          let Me = (0, Re.Z)(le, Qe.tabSize),
            ae = 0,
            ne = (0, Ye.S)(Qe, Math.max(0, Me - (0, Ye.L)(Qe)));
          for (; ae < le.length && ae < ne.length && le.charCodeAt(ae) == ne.charCodeAt(ae);) ae++;
          je.push({
            from: ee.from + ae,
            to: ee.from + le.length,
            insert: ne.slice(ae)
          })
        })), {
          userEvent: "delete.dedent"
        })), !0)
      },
      HQ = [{
        key: "Alt-ArrowLeft",
        mac: "Ctrl-ArrowLeft",
        run: ee => de(ee, (Qe => Ze(ee.state, Qe, !Xe(ee)))),
        shift: ee => YQ(ee, (Qe => Ze(ee.state, Qe, !Xe(ee))))
      }, {
        key: "Alt-ArrowRight",
        mac: "Ctrl-ArrowRight",
        run: ee => de(ee, (Qe => Ze(ee.state, Qe, Xe(ee)))),
        shift: ee => YQ(ee, (Qe => Ze(ee.state, Qe, Xe(ee))))
      }, {
        key: "Alt-ArrowUp",
        run: ee => {
          let {
            state: Qe,
            dispatch: je
          } = ee;
          return UQ(Qe, je, !1)
        }
      }, {
        key: "Shift-Alt-ArrowUp",
        run: ee => {
          let {
            state: Qe,
            dispatch: je
          } = ee;
          return qQ(Qe, je, !1)
        }
      }, {
        key: "Alt-ArrowDown",
        run: ee => {
          let {
            state: Qe,
            dispatch: je
          } = ee;
          return UQ(Qe, je, !0)
        }
      }, {
        key: "Shift-Alt-ArrowDown",
        run: ee => {
          let {
            state: Qe,
            dispatch: je
          } = ee;
          return qQ(Qe, je, !0)
        }
      }, {
        key: "Mod-Alt-ArrowUp",
        run: ee => hQ(ee, !1)
      }, {
        key: "Mod-Alt-ArrowDown",
        run: ee => hQ(ee, !0)
      }, {
        key: "Escape",
        run: ee => {
          let {
            state: Qe,
            dispatch: je
          } = ee, le = Qe.selection, Me = null;
          return le.tN.length > 1 ? Me = Re.m.create([le.main]) : le.main.empty || (Me = Re.m.create([Re.m.cursor(le.main.head)])), !!Me && (je(be(Qe, Me)), !0)
        }
      }, {
        key: "Mod-Enter",
        run: WQ(!0)
      }, {
        key: "Alt-l",
        mac: "Ctrl-l",
        run: ee => {
          let {
            state: Qe,
            dispatch: je
          } = ee, le = TQ(Qe).map((ee => {
            let {
              from: je,
              to: le
            } = ee;
            return Re.m.range(je, Math.min(le + 1, Qe.doc.length))
          }));
          return je(Qe.update({
            selection: Re.m.create(le),
            userEvent: "select"
          })), !0
        }
      }, {
        key: "Mod-i",
        run: ee => {
          let {
            state: Qe,
            dispatch: je
          } = ee, le = se(Qe.selection, (ee => {
            let je = (0, Ye.ib)(Qe),
              le = je.resolveStack(ee.from, 1);
            if (ee.empty) {
              let Qe = je.resolveStack(ee.from, -1);
              Qe.node.from >= le.node.from && Qe.node.to <= le.node.to && (le = Qe)
            }
            for (let Qe = le; Qe; Qe = Qe.next) {
              let {
                node: je
              } = Qe;
              if ((je.from < ee.from && je.to >= ee.to || je.to > ee.to && je.from <= ee.from) && Qe.next) return Re.m.range(je.to, je.from)
            }
            return ee
          }));
          return !le.eq(Qe.selection) && (je(be(Qe, le)), !0)
        },
        preventDefault: !0
      }, {
        key: "Mod-[",
        run: IQ
      }, {
        key: "Mod-]",
        run: yQ
      }, {
        key: "Mod-Alt-\\",
        run: ee => {
          let {
            state: Qe,
            dispatch: je
          } = ee;
          if (Qe.readOnly) return !1;
          let le = Object.create(null),
            Me = new Ye.g(Qe, {
              overrideIndentation: ee => {
                let Qe = le[ee];
                return null == Qe ? -1 : Qe
              }
            }),
            ae = CQ(Qe, ((ee, je, ae) => {
              let Re = (0, Ye.O)(Me, ee.from);
              if (null == Re) return;
              /\S/.test(ee.text) || (Re = 0);
              let ne = /^\s*/.exec(ee.text)[0],
                re = (0, Ye.S)(Qe, Re);
              (ne != re || ae.from < ee.from + ne.length) && (le[ee.from] = Re, je.push({
                from: ee.from,
                to: ee.from + ne.length,
                insert: re
              }))
            }));
          return ae.changes.empty || je(Qe.update(ae, {
            userEvent: "indent"
          })), !0
        }
      }, {
        key: "Shift-Mod-k",
        run: ee => {
          if (ee.state.readOnly) return !1;
          let {
            state: Qe
          } = ee, je = Qe.changes(TQ(Qe).map((ee => {
            let {
              from: je,
              to: le
            } = ee;
            return je > 0 ? je-- : le < Qe.doc.length && le++, {
              from: je,
              to: le
            }
          }))), le = se(Qe.selection, (Qe => {
            let je;
            if (ee.lineWrapping) {
              let le = ee.lineBlockAt(Qe.head),
                Me = ee.coordsAtPos(Qe.head, Qe.assoc || 1);
              Me && (je = le.bottom + ee.documentTop - Me.bottom + ee.defaultLineHeight / 2)
            }
            return ee.moveVertically(Qe, !0, je)
          })).map(je);
          return ee.dispatch({
            changes: je,
            selection: le,
            scrollIntoView: !0,
            userEvent: "delete.line"
          }), !0
        }
      }, {
        key: "Shift-Mod-\\",
        run: ee => {
          let {
            state: Qe,
            dispatch: je
          } = ee;
          return nQ(Qe, je, !1)
        }
      }, {
        key: "Mod-/",
        run: ee => {
          let {
            state: Qe
          } = ee, je = Qe.doc.lineAt(Qe.selection.main.from), le = we(ee.state, je.from);
          return le.line ? Ke(ee) : !!le.block && Ae(ee)
        }
      }, {
        key: "Alt-A",
        run: ie
      }, {
        key: "Ctrl-m",
        mac: "Shift-Alt-m",
        run: ee => (ee.setTabFocusMode(), !0)
      }].concat([{
        key: "ArrowLeft",
        run: xe,
        shift: oQ,
        preventDefault: !0
      }, {
        key: "Mod-ArrowLeft",
        mac: "Alt-ArrowLeft",
        run: ee => Ve(ee, !Xe(ee)),
        shift: ee => iQ(ee, !Xe(ee)),
        preventDefault: !0
      }, {
        mac: "Cmd-ArrowLeft",
        run: ee => de(ee, (Qe => RQ(ee, Qe, !Xe(ee)))),
        shift: ee => YQ(ee, (Qe => RQ(ee, Qe, !Xe(ee)))),
        preventDefault: !0
      }, {
        key: "ArrowRight",
        run: Ee,
        shift: KQ,
        preventDefault: !0
      }, {
        key: "Mod-ArrowRight",
        mac: "Alt-ArrowRight",
        run: ee => Ve(ee, Xe(ee)),
        shift: ee => iQ(ee, Xe(ee)),
        preventDefault: !0
      }, {
        mac: "Cmd-ArrowRight",
        run: ee => de(ee, (Qe => RQ(ee, Qe, Xe(ee)))),
        shift: ee => YQ(ee, (Qe => RQ(ee, Qe, Xe(ee)))),
        preventDefault: !0
      }, {
        key: "ArrowUp",
        run: eQ,
        shift: wQ,
        preventDefault: !0
      }, {
        mac: "Cmd-ArrowUp",
        run: pQ,
        shift: vQ
      }, {
        mac: "Ctrl-ArrowUp",
        run: MQ,
        shift: PQ
      }, {
        key: "ArrowDown",
        run: QQ,
        shift: fQ,
        preventDefault: !0
      }, {
        mac: "Cmd-ArrowDown",
        run: cQ,
        shift: SQ
      }, {
        mac: "Ctrl-ArrowDown",
        run: aQ,
        shift: mQ
      }, {
        key: "PageUp",
        run: MQ,
        shift: PQ
      }, {
        key: "PageDown",
        run: aQ,
        shift: mQ
      }, {
        key: "Home",
        run: ee => de(ee, (Qe => RQ(ee, Qe, !1))),
        shift: ee => YQ(ee, (Qe => RQ(ee, Qe, !1))),
        preventDefault: !0
      }, {
        key: "Mod-Home",
        run: pQ,
        shift: vQ
      }, {
        key: "End",
        run: ee => de(ee, (Qe => RQ(ee, Qe, !0))),
        shift: ee => YQ(ee, (Qe => RQ(ee, Qe, !0))),
        preventDefault: !0
      }, {
        key: "Mod-End",
        run: cQ,
        shift: SQ
      }, {
        key: "Enter",
        run: JQ,
        shift: JQ
      }, {
        key: "Mod-a",
        run: ee => {
          let {
            state: Qe,
            dispatch: je
          } = ee;
          return je(Qe.update({
            selection: {
              anchor: 0,
              head: Qe.doc.length
            },
            userEvent: "select"
          })), !0
        }
      }, {
        key: "Backspace",
        run: tQ,
        shift: tQ,
        preventDefault: !0
      }, {
        key: "Delete",
        run: BQ,
        preventDefault: !0
      }, {
        key: "Mod-Backspace",
        mac: "Alt-Backspace",
        run: LQ,
        preventDefault: !0
      }, {
        key: "Mod-Delete",
        mac: "Alt-Delete",
        run: ee => zQ(ee, !0),
        preventDefault: !0
      }, {
        mac: "Mod-Backspace",
        run: ee => GQ(ee, (Qe => {
          let je = ee.moveToLineBoundary(Qe, !1).head;
          return Qe.head > je ? je : Math.max(0, Qe.head - 1)
        })),
        preventDefault: !0
      }, {
        mac: "Mod-Delete",
        run: ee => GQ(ee, (Qe => {
          let je = ee.moveToLineBoundary(Qe, !0).head;
          return Qe.head < je ? je : Math.min(ee.state.doc.length, Qe.head + 1)
        })),
        preventDefault: !0
      }].concat([{
        key: "Ctrl-b",
        run: xe,
        shift: oQ,
        preventDefault: !0
      }, {
        key: "Ctrl-f",
        run: Ee,
        shift: KQ
      }, {
        key: "Ctrl-p",
        run: eQ,
        shift: wQ
      }, {
        key: "Ctrl-n",
        run: QQ,
        shift: fQ
      }, {
        key: "Ctrl-a",
        run: ee => de(ee, (Qe => Re.m.cursor(ee.lineBlockAt(Qe.head).from, 1))),
        shift: ee => YQ(ee, (Qe => Re.m.cursor(ee.lineBlockAt(Qe.head).from)))
      }, {
        key: "Ctrl-e",
        run: ee => de(ee, (Qe => Re.m.cursor(ee.lineBlockAt(Qe.head).to, -1))),
        shift: ee => YQ(ee, (Qe => Re.m.cursor(ee.lineBlockAt(Qe.head).to)))
      }, {
        key: "Ctrl-d",
        run: BQ
      }, {
        key: "Ctrl-h",
        run: tQ
      }, {
        key: "Ctrl-k",
        run: ee => GQ(ee, (Qe => {
          let je = ee.lineBlockAt(Qe.head).to;
          return Qe.head < je ? je : Math.min(ee.state.doc.length, Qe.head + 1)
        }))
      }, {
        key: "Ctrl-Alt-h",
        run: LQ
      }, {
        key: "Ctrl-o",
        run: ee => {
          let {
            state: Qe,
            dispatch: je
          } = ee;
          if (Qe.readOnly) return !1;
          let le = Qe.changeByRange((ee => ({
            changes: {
              from: ee.from,
              to: ee.to,
              insert: Re.M.of(["", ""])
            },
            range: Re.m.cursor(ee.from)
          })));
          return je(Qe.update(le, {
            scrollIntoView: !0,
            userEvent: "input"
          })), !0
        }
      }, {
        key: "Ctrl-t",
        run: ee => {
          let {
            state: Qe,
            dispatch: je
          } = ee;
          if (Qe.readOnly) return !1;
          let le = Qe.changeByRange((ee => {
            if (!ee.empty || 0 == ee.from || ee.from == Qe.doc.length) return {
              range: ee
            };
            let je = ee.from,
              le = Qe.doc.lineAt(je),
              Me = je == le.from ? je - 1 : (0, Re._)(le.text, je - le.from, !1) + le.from,
              ae = je == le.to ? je + 1 : (0, Re._)(le.text, je - le.from, !0) + le.from;
            return {
              changes: {
                from: Me,
                to: ae,
                insert: Qe.doc.slice(je, ae).append(Qe.doc.slice(Me, je))
              },
              range: Re.m.cursor(ae)
            }
          }));
          return !le.changes.empty && (je(Qe.update(le, {
            scrollIntoView: !0,
            userEvent: "move.character"
          })), !0)
        }
      }, {
        key: "Ctrl-v",
        run: aQ
      }].map((ee => ({
        mac: ee.key,
        run: ee.run,
        shift: ee.shift
      }))))),
      sQ = {
        key: "Tab",
        run: yQ,
        shift: IQ
      };
    var bQ = je(57012),
      dQ = je(56949),
      kQ = je(57016),
      OQ = function(ee) {
        void 0 === ee && (ee = {});
        var {
          crosshairCursor: Qe = !1
        } = ee, je = [];
        !1 !== ee.closeBracketsKeymap && (je = je.concat(dQ.e)), !1 !== ee.defaultKeymap && (je = je.concat(HQ)), !1 !== ee.searchKeymap && (je = je.concat(bQ.h)), !1 !== ee.historyKeymap && (je = je.concat(He)), !1 !== ee.foldKeymap && (je = je.concat(Ye.E)), !1 !== ee.completionKeymap && (je = je.concat(dQ.l)), !1 !== ee.lintKeymap && (je = je.concat(kQ.d));
        var le = [];
        return !1 !== ee.lineNumbers && le.push((0, ne.Z)()), !1 !== ee.highlightActiveLineGutter && le.push((0, ne.Q)()), !1 !== ee.highlightSpecialChars && le.push((0, ne.U)()), !1 !== ee.history && le.push(function() {
          let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return [Se, ve.of(ee), ne.m.domEventHandlers({
            beforeinput(ee, Qe) {
              let je = "historyUndo" == ee.inputType ? Ge : "historyRedo" == ee.inputType ? Fe : null;
              return !!je && (ee.preventDefault(), je(Qe))
            }
          })]
        }()), !1 !== ee.foldGutter && le.push((0, Ye.B)()), !1 !== ee.drawSelection && le.push((0, ne.B)()), !1 !== ee.dropCursor && le.push((0, ne.F)()), !1 !== ee.allowMultipleSelections && le.push(Re.q.allowMultipleSelections.of(!0)), !1 !== ee.indentOnInput && le.push((0, Ye.R)()), !1 !== ee.syntaxHighlighting && le.push((0, Ye.bb)(Ye.s, {
          fallback: !0
        })), !1 !== ee.bracketMatching && le.push((0, Ye.n)()), !1 !== ee.closeBrackets && le.push((0, dQ.g)()), !1 !== ee.autocompletion && le.push((0, dQ.c)()), !1 !== ee.rectangularSelection && le.push((0, ne.eb)()), !1 !== Qe && le.push((0, ne.A)()), !1 !== ee.highlightActiveLine && le.push((0, ne.R)()), !1 !== ee.highlightSelectionMatches && le.push((0, bQ.g)()), ee.tabSize && "number" === typeof ee.tabSize && le.push(Ye.T.of(" ".repeat(ee.tabSize))), le.concat([ne.Y.of(je.flat())]).filter(Boolean)
      },
      XQ = je(56991);
    const xQ = "#e5c07b",
      EQ = "#e06c75",
      VQ = "#56b6c2",
      uQ = "#ffffff",
      ZQ = "#abb2bf",
      DQ = "#7d8799",
      ej = "#61afef",
      Qj = "#98c379",
      jj = "#d19a66",
      lj = "#c678dd",
      Mj = "#21252b",
      aj = "#2c313a",
      Rj = "#282c34",
      nj = "#353a42",
      Yj = "#3E4451",
      rj = "#528bff",
      oj = ne.m.theme({
        "&": {
          color: ZQ,
          backgroundColor: Rj
        },
        ".cm-content": {
          caretColor: rj
        },
        ".cm-cursor, .cm-dropCursor": {
          borderLeftColor: rj
        },
        "&.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionBackground, .cm-selectionBackground, .cm-content ::selection": {
          backgroundColor: Yj
        },
        ".cm-panels": {
          backgroundColor: Mj,
          color: ZQ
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
          backgroundColor: Rj,
          color: DQ,
          border: "none"
        },
        ".cm-activeLineGutter": {
          backgroundColor: aj
        },
        ".cm-foldPlaceholder": {
          backgroundColor: "transparent",
          border: "none",
          color: "#ddd"
        },
        ".cm-tooltip": {
          border: "none",
          backgroundColor: nj
        },
        ".cm-tooltip .cm-tooltip-arrow:before": {
          borderTopColor: "transparent",
          borderBottomColor: "transparent"
        },
        ".cm-tooltip .cm-tooltip-arrow:after": {
          borderTopColor: nj,
          borderBottomColor: nj
        },
        ".cm-tooltip-autocomplete": {
          "& > ul > li[aria-selected]": {
            backgroundColor: aj,
            color: ZQ
          }
        }
      }, {
        dark: !0
      }),
      Kj = Ye.c.define([{
        tag: XQ.k.keyword,
        color: lj
      }, {
        tag: [XQ.k.name, XQ.k.deleted, XQ.k.character, XQ.k.propertyName, XQ.k.macroName],
        color: EQ
      }, {
        tag: [XQ.k.function(XQ.k.variableName), XQ.k.labelName],
        color: ej
      }, {
        tag: [XQ.k.color, XQ.k.constant(XQ.k.name), XQ.k.standard(XQ.k.name)],
        color: jj
      }, {
        tag: [XQ.k.definition(XQ.k.name), XQ.k.separator],
        color: ZQ
      }, {
        tag: [XQ.k.typeName, XQ.k.className, XQ.k.number, XQ.k.changed, XQ.k.annotation, XQ.k.modifier, XQ.k.self, XQ.k.namespace],
        color: xQ
      }, {
        tag: [XQ.k.operator, XQ.k.operatorKeyword, XQ.k.url, XQ.k.escape, XQ.k.regexp, XQ.k.link, XQ.k.special(XQ.k.string)],
        color: VQ
      }, {
        tag: [XQ.k.meta, XQ.k.comment],
        color: DQ
      }, {
        tag: XQ.k.strong,
        fontWeight: "bold"
      }, {
        tag: XQ.k.emphasis,
        fontStyle: "italic"
      }, {
        tag: XQ.k.strikethrough,
        textDecoration: "line-through"
      }, {
        tag: XQ.k.link,
        color: DQ,
        textDecoration: "underline"
      }, {
        tag: XQ.k.heading,
        fontWeight: "bold",
        color: EQ
      }, {
        tag: [XQ.k.atom, XQ.k.bool, XQ.k.special(XQ.k.variableName)],
        color: jj
      }, {
        tag: [XQ.k.processingInstruction, XQ.k.string, XQ.k.inserted],
        color: Qj
      }, {
        tag: XQ.k.invalid,
        color: uQ
      }]),
      ij = [oj, (0, Ye.bb)(Kj)];
    var Aj = ne.m.theme({
      "&": {
        backgroundColor: "#fff"
      }
    }, {
      dark: !1
    });
    class wj {
      constructor(ee, Qe) {
        this.timeLeftMS = void 0, this.timeoutMS = void 0, this.isCancelled = !1, this.isTimeExhausted = !1, this.callbacks = [], this.timeLeftMS = Qe, this.timeoutMS = Qe, this.callbacks.push(ee)
      }
      IK() {
        if (!this.isCancelled && !this.isTimeExhausted && (this.timeLeftMS--, this.timeLeftMS <= 0)) {
          this.isTimeExhausted = !0;
          var ee = this.callbacks.slice();
          this.callbacks.length = 0, ee.forEach((ee => {
            try {
              ee()
            } catch (Qe) {
              console.error("TimeoutLatch callback error:", Qe)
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
    class fj {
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
    var Nj = null,
      Pj = Re.e.define(),
      mj = [];

    function pj(ee) {
      var {
        value: Qe,
        selection: je,
        onChange: le,
        onStatistics: Me,
        onCreateEditor: Ye,
        onUpdate: re,
        extensions: oe = mj,
        autoFocus: Ke,
        theme: ie = "light",
        height: Ae = null,
        minHeight: we = null,
        maxHeight: fe = null,
        width: Ne = null,
        minWidth: Pe = null,
        maxWidth: me = null,
        placeholder: pe = "",
        editable: ce = !0,
        readOnly: ve = !1,
        indentWithTab: Se = !0,
        basicSetup: he = !0,
        root: Ge,
        initialState: Fe
      } = ee, [ge, te] = (0, ae.useState)(), [Be, ze] = (0, ae.useState)(), [Le, Te] = (0, ae.useState)(), Ue = (0, ae.useState)((() => ({
        current: null
      })))[0], qe = (0, ae.useState)((() => ({
        current: null
      })))[0], Je = ne.m.theme({
        "&": {
          height: Ae,
          minHeight: we,
          maxHeight: fe,
          width: Ne,
          minWidth: Pe,
          maxWidth: me
        },
        "& .cm-scroller": {
          height: "100% !important"
        }
      }), We = ne.m.updateListener.of((ee => {
        if (ee.docChanged && "function" === typeof le && !ee.transactions.some((ee => ee.annotation(Pj)))) {
          Ue.current ? Ue.current.reset() : (Ue.current = new wj((() => {
            if (qe.current) {
              var ee = qe.current;
              qe.current = null, ee()
            }
            Ue.current = null
          }), 200), ("undefined" === typeof window ? new fj : (Nj || (Nj = new fj), Nj)).add(Ue.current));
          var Qe = ee.state.doc.toString();
          le(Qe, ee)
        }
        Me && Me((ee => ({
          line: ee.state.doc.lineAt(ee.state.selection.main.from),
          lineCount: ee.state.doc.lines,
          lineBreak: ee.state.lineBreak,
          length: ee.state.doc.length,
          readOnly: ee.state.readOnly,
          tabSize: ee.state.tabSize,
          selection: ee.state.selection,
          selectionAsSingle: ee.state.selection.asSingle().main,
          tN: ee.state.selection.tN,
          selectionCode: ee.state.sliceDoc(ee.state.selection.main.from, ee.state.selection.main.to),
          selections: ee.state.selection.tN.map((Qe => ee.state.sliceDoc(Qe.from, Qe.to))),
          selectedText: ee.state.selection.tN.some((ee => !ee.empty))
        }))(ee))
      })), Ce = function(ee) {
        void 0 === ee && (ee = {});
        var {
          indentWithTab: Qe = !0,
          editable: je = !0,
          readOnly: le = !1,
          theme: Me = "light",
          placeholder: ae = "",
          basicSetup: Ye = !0
        } = ee, re = [];
        switch (Qe && re.unshift(ne.Y.of([sQ])), Ye && ("boolean" === typeof Ye ? re.unshift(OQ()) : re.unshift(OQ(Ye))), ae && re.unshift((0, ne.bb)(ae)), Me) {
          case "light":
            re.push(Aj);
            break;
          case "dark":
            re.push(ij);
            break;
          case "none":
            break;
          default:
            re.push(Me)
        }
        return !1 === je && re.push(ne.m.editable.of(!1)), le && re.push(Re.q.readOnly.of(!0)), [...re]
      }({
        theme: ie,
        editable: ce,
        readOnly: ve,
        placeholder: pe,
        indentWithTab: Se,
        basicSetup: he
      }), ye = [We, Je, ...Ce];
      return re && "function" === typeof re && ye.push(ne.m.updateListener.of(re)), ye = ye.concat(oe), (0, ae.useLayoutEffect)((() => {
        if (ge && !Le) {
          var ee = {
              doc: Qe,
              selection: je,
              extensions: ye
            },
            le = Fe ? Re.q.fromJSON(Fe.json, ee, Fe.fields) : Re.q.create(ee);
          if (Te(le), !Be) {
            var Me = new ne.m({
              state: le,
              parent: ge,
              root: Ge
            });
            ze(Me), Ye && Ye(Me, le)
          }
        }
        return () => {
          Be && (Te(void 0), ze(void 0))
        }
      }), [ge, Le]), (0, ae.useEffect)((() => {
        ee.container && te(ee.container)
      }), [ee.container]), (0, ae.useEffect)((() => () => {
        Be && (Be.destroy(), ze(void 0)), Ue.current && (Ue.current.cancel(), Ue.current = null)
      }), [Be]), (0, ae.useEffect)((() => {
        Ke && Be && Be.focus()
      }), [Ke, Be]), (0, ae.useEffect)((() => {
        Be && Be.dispatch({
          effects: Re.K.reconfigure.of(ye)
        })
      }), [ie, oe, Ae, we, fe, Ne, Pe, me, pe, ce, ve, Se, he, le, re]), (0, ae.useEffect)((() => {
        if (void 0 !== Qe) {
          var ee = Be ? Be.state.doc.toString() : "";
          if (Be && Qe !== ee) {
            var je = () => {
              Be && Qe !== Be.state.doc.toString() && Be.dispatch({
                changes: {
                  from: 0,
                  to: Be.state.doc.toString().length,
                  insert: Qe || ""
                },
                annotations: [Pj.of(!0)]
              })
            };
            Ue.current && !Ue.current.isDone ? qe.current = je : je()
          }
        }
      }), [Qe, Be]), {
        state: Le,
        setState: Te,
        view: Be,
        setView: ze,
        container: ge,
        setContainer: te
      }
    }
    var cj = je(1515),
      vj = ["className", "value", "selection", "extensions", "onChange", "onStatistics", "onCreateEditor", "onUpdate", "autoFocus", "theme", "height", "minHeight", "maxHeight", "width", "minWidth", "maxWidth", "basicSetup", "placeholder", "indentWithTab", "editable", "readOnly", "root", "initialState"],
      Sj = (0, ae.forwardRef)(((ee, Qe) => {
        var {
          className: je,
          value: Re = "",
          selection: ne,
          extensions: Ye = [],
          onChange: re,
          onStatistics: oe,
          onCreateEditor: Ke,
          onUpdate: ie,
          autoFocus: Ae,
          theme: we = "light",
          height: fe,
          minHeight: Ne,
          maxHeight: Pe,
          width: me,
          minWidth: pe,
          maxWidth: ce,
          basicSetup: ve,
          placeholder: Se,
          indentWithTab: he,
          editable: Ge,
          readOnly: Fe,
          root: ge,
          initialState: te
        } = ee, Be = (0, Me.b)(ee, vj), ze = (0, ae.useRef)(null), {
          state: Le,
          view: Te,
          container: Ue,
          setContainer: qe
        } = pj({
          root: ge,
          value: Re,
          autoFocus: Ae,
          theme: we,
          height: fe,
          minHeight: Ne,
          maxHeight: Pe,
          width: me,
          minWidth: pe,
          maxWidth: ce,
          basicSetup: ve,
          placeholder: Se,
          indentWithTab: he,
          editable: Ge,
          readOnly: Fe,
          selection: ne,
          onChange: re,
          onStatistics: oe,
          onCreateEditor: Ke,
          onUpdate: ie,
          extensions: Ye,
          initialState: te
        });
        (0, ae.useImperativeHandle)(Qe, (() => ({
          editor: ze.current,
          state: Le,
          view: Te
        })), [ze, Ue, Le, Te]);
        var Je = (0, ae.useCallback)((ee => {
          ze.current = ee, qe(ee)
        }), [qe]);
        if ("string" !== typeof Re) throw new Error("value must be typeof string but got " + typeof Re);
        var We = "string" === typeof we ? "cm-theme-" + we : "cm-theme";
        return (0, cj.jsx)("div", (0, le.d)({
          ref: Je,
          className: We + (je ? " " + je : "")
        }, Be))
      }));
    Sj.displayName = "CodeMirror";
    const hj = Sj
  },
  56971: (ee, Qe, je) => {
    function le() {
      var ee = arguments[0];
      "string" == typeof ee && (ee = document.createElement(ee));
      var Qe = 1,
        je = arguments[1];
      if (je && "object" == typeof je && null == je.nodeType && !Array.isArray(je)) {
        for (var le in je)
          if (Object.prototype.hasOwnProperty.call(je, le)) {
            var ae = je[le];
            "string" == typeof ae ? ee.setAttribute(le, ae) : null != ae && (ee[le] = ae)
          } Qe++
      }
      for (; Qe < arguments.length; Qe++) Me(ee, arguments[Qe]);
      return ee
    }

    function Me(ee, Qe) {
      if ("string" == typeof Qe) ee.appendChild(document.createTextNode(Qe));
      else if (null == Qe);
      else if (null != Qe.nodeType) ee.appendChild(Qe);
      else {
        if (!Array.isArray(Qe)) throw new RangeError("Unsupported child node: " + Qe);
        for (var je = 0; je < Qe.length; je++) Me(ee, Qe[je])
      }
    }
    je.d(Qe, {
      c: () => le
    })
  },
  56967: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => Re
    });
    const le = "undefined" == typeof Symbol ? "__\u037c" : Symbol.for("\u037c"),
      Me = "undefined" == typeof Symbol ? "__styleSet" + Math.floor(1e8 * Math.random()) : Symbol("styleSet"),
      ae = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : {};
    class Re {
      constructor(ee, Qe) {
        this.rules = [];
        let {
          finish: je
        } = Qe || {};

        function le(ee) {
          return /^@/.test(ee) ? [ee] : ee.split(/,\s*/)
        }

        function Me(ee, Qe, ae, Re) {
          let ne = [],
            Ye = /^@(\w+)\b/.exec(ee[0]),
            re = Ye && "keyframes" == Ye[1];
          if (Ye && null == Qe) return ae.push(ee[0] + ";");
          for (let je in Qe) {
            let Re = Qe[je];
            if (/&/.test(je)) Me(je.split(/,\s*/).map((Qe => ee.map((ee => Qe.replace(/&/, ee))))).reduce(((ee, Qe) => ee.concat(Qe))), Re, ae);
            else if (Re && "object" == typeof Re) {
              if (!Ye) throw new RangeError("The value of a property (" + je + ") should be a primitive value.");
              Me(le(je), Re, ne, re)
            } else null != Re && ne.push(je.replace(/_.*/, "").replace(/[A-Z]/g, (ee => "-" + ee.toLowerCase())) + ": " + Re + ";")
          }(ne.length || re) && ae.push((!je || Ye || Re ? ee : ee.map(je)).join(", ") + " {" + ne.join(" ") + "}")
        }
        for (let ae in ee) Me(le(ae), ee[ae], this.rules)
      }
      getRules() {
        return this.rules.join("\n")
      }
      static newName() {
        let ee = ae[le] || 1;
        return ae[le] = ee + 1, "\u037c" + ee.toString(36)
      }
      static mount(ee, Qe, je) {
        let le = ee[Me],
          ae = je && je.nonce;
        le ? ae && le.setNonce(ae) : le = new Ye(ee, ae), le.mount(Array.isArray(Qe) ? Qe : [Qe], ee)
      }
    }
    let ne = new Map;
    class Ye {
      constructor(ee, Qe) {
        let je = ee.ownerDocument || ee,
          le = je.defaultView;
        if (!ee.head && ee.adoptedStyleSheets && le.CSSStyleSheet) {
          let Qe = ne.get(je);
          if (Qe) return ee[Me] = Qe;
          this.sheet = new le.CSSStyleSheet, ne.set(je, this)
        } else this.styleTag = je.createElement("style"), Qe && this.styleTag.setAttribute("nonce", Qe);
        this.modules = [], ee[Me] = this
      }
      mount(ee, Qe) {
        let je = this.sheet,
          le = 0,
          Me = 0;
        for (let ae = 0; ae < ee.length; ae++) {
          let Qe = ee[ae],
            Re = this.modules.indexOf(Qe);
          if (Re < Me && Re > -1 && (this.modules.splice(Re, 1), Me--, Re = -1), -1 == Re) {
            if (this.modules.splice(Me++, 0, Qe), je)
              for (let ee = 0; ee < Qe.rules.length; ee++) je.insertRule(Qe.rules[ee], le++)
          } else {
            for (; Me < Re;) le += this.modules[Me++].rules.length;
            le += Qe.rules.length, Me++
          }
        }
        if (je) Qe.adoptedStyleSheets.indexOf(this.sheet) < 0 && (Qe.adoptedStyleSheets = [this.sheet, ...Qe.adoptedStyleSheets]);
        else {
          let ee = "";
          for (let Qe = 0; Qe < this.modules.length; Qe++) ee += this.modules[Qe].getRules() + "\n";
          this.styleTag.textContent = ee;
          let je = Qe.head || Qe;
          this.styleTag.parentNode != je && je.insertBefore(this.styleTag, je.firstChild)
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